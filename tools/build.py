"""產生加密資料。python tools/build.py <資料夾> <密碼> [輸出檔]"""
import base64
import datetime
import glob
import json
import os
import re
import sys

import openpyxl
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITER = 200_000
STATIONS = ["冷台", "熱台", "甜點"]


def is_checked(v):
    if v is True:
        return True
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        return v == 1
    if isinstance(v, str):
        return v.strip().upper() in ("TRUE", "V", "✓", "✔", "1", "是")
    return False


def read_selection(path):
    """回傳 [(ID, [(工作站, 分類), ...]), ...]"""
    wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
    ws = wb["配料分類"]
    rows = [list(r) for r in ws.iter_rows(values_only=True)]
    hdr_i = next(i for i, r in enumerate(rows) if r and str(r[0] or "").strip() == "ID")
    hdr = rows[hdr_i]
    grp = rows[hdr_i - 1] if hdr_i > 0 else [None] * len(hdr)
    # 合併儲存格只有第一格有值 → 往右延伸
    groups, cur = [], None
    for i in range(len(hdr)):
        g = grp[i] if i < len(grp) else None
        if g not in (None, ""):
            cur = str(g).strip()
        groups.append(cur)
    web_col = next(i for i, h in enumerate(hdr) if str(h or "").strip() == "上網站")
    cat_cols = []
    for i, h in enumerate(hdr):
        h = str(h or "").strip()
        if not h or h == "上網站":
            continue
        if "-" in h and h.split("-", 1)[0] in STATIONS:   # 新版欄名：冷台-醬汁
            g, s = h.split("-", 1)
            cat_cols.append((i, g, s))
        elif groups[i] in STATIONS:                        # 舊版：群組列＋欄名
            cat_cols.append((i, groups[i], h))
    out = []
    for r in rows[hdr_i + 1:]:
        if not r or not r[0]:
            continue
        pid = str(r[0]).strip().upper()
        if not re.fullmatch(r"PREP\d+", pid):
            continue
        if not is_checked(r[web_col] if web_col < len(r) else None):
            continue
        cats = [(g, s) for i, g, s in cat_cols if i < len(r) and is_checked(r[i])]
        out.append((pid, cats))
    return out


def num(v):
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v)
    try:
        return float(str(v).strip())
    except ValueError:
        return None


def tidy_steps(t):
    """去掉開頭的「（複製自…）」那行；PART 和「步驟」前面空一行。"""
    lines = t.replace("\r\n", "\n").split("\n")
    if lines and lines[0].startswith("（複製自"):
        lines = lines[1:]
        while lines and not lines[0].strip():
            lines = lines[1:]
    out = []
    for l in lines:
        if out and out[-1].strip() and re.match(r"\s*(PART\s*\d|步驟)", l):
            out.append("")
        out.append(l)
    return "\n".join(out).strip()


def parse_qty(s):
    """0.25、1/4、1 1/2 → 數字；看不懂回傳 None。"""
    s = s.strip()
    m = re.fullmatch(r"(\d+)\s+(\d+)\s*/\s*(\d+)", s)
    if m:
        return int(m.group(1)) + int(m.group(2)) / int(m.group(3))
    m = re.fullmatch(r"(\d+)\s*/\s*(\d+)", s)
    if m:
        return int(m.group(1)) / int(m.group(2))
    try:
        return float(s)
    except ValueError:
        return None


def apply_memo(it, memo):
    """配料檔「備註」欄：
       名稱            → 只換名稱
       名稱, 數量      → 換名稱和數量（單位用原本的）
       名稱, 數量, 單位 → 換名稱、數量、單位（數量跟著倍數換算）
       其他            → 整段當名稱"""
    parts = [p.strip() for p in re.split(r"[,，]", memo)]
    q = parse_qty(parts[1]) if len(parts) in (2, 3) and parts[0] else None
    it["orig"] = it["name"]
    if q is None:
        it["name"] = memo
        return
    it["name"] = parts[0]
    it["q"] = q
    it["qu"] = parts[2] if len(parts) == 3 and parts[2] else it["unit"]


def read_prep(path):
    wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
    rows = [list(r) for r in wb["成本"].iter_rows(values_only=True)]
    hdr = next((r for r in rows if "編號 ID" in r), [])
    def after(lbl):
        if lbl in hdr:
            i = hdr.index(lbl)
            return hdr[i + 1] if i + 1 < len(hdr) else None
    def label_row(prefix):
        return next((r for r in rows if any(isinstance(x, str) and x.strip().startswith(prefix) for x in r)), None)
    start = next(i for i, r in enumerate(rows) if "Ingredients" in r) + 1
    end = next((i for i, r in enumerate(rows) if any(isinstance(x, str) and x.startswith("材料總重量") for x in r)), len(rows))
    memo_hdr = next((r for r in rows[:start] if "備註" in r), None)
    memo_col = memo_hdr.index("備註") if memo_hdr else None
    items = []
    for r in rows[start:end]:
        iid, name, amt, unit = (r + [None] * 5)[1:5]
        g = num(amt)
        if not name and g is None:
            continue
        it = {
            "id": str(iid).strip() if iid else "",
            "name": str(name).strip() if name else "",
            "g": g,
            "unit": str(unit).strip() if unit else "g",
        }
        memo = r[memo_col] if memo_col is not None and memo_col < len(r) else None
        if memo not in (None, ""):
            apply_memo(it, str(memo).strip())
        items.append(it)
    def first_num(prefix):
        r = label_row(prefix)
        if not r:
            return None
        ns = [num(x) for x in r if num(x) is not None]
        return ns[0] if ns else None
    steps = ""
    if "食譜" in wb.sheetnames:
        parts = []
        for r in wb["食譜"].iter_rows(values_only=True):
            for v in r:
                if v not in (None, ""):
                    parts.append(str(v).strip())
        steps = tidy_steps("\n\n".join(parts))
    return {
        "id": str(after("編號 ID") or "").strip(),
        "name": str(after("名稱") or "").strip(),
        "items": items,
        "total": first_num("材料總重量"),
        "yield": first_num("成品總重量"),
        "steps": steps,
    }


def read_display_names(path):
    """配料分類表的「食材顯示名稱」分頁：「要調整」打勾的列，原本名稱 → 網站上顯示的名稱。"""
    try:
        wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
        if "食材顯示名稱" not in wb.sheetnames:
            return {}
        rows = list(wb["食材顯示名稱"].iter_rows(values_only=True))
    except Exception as e:
        print("食材顯示名稱讀取失敗", e, file=sys.stderr)
        return {}
    m = {}
    for r in rows[1:]:
        r = list(r) + [None] * 3
        if r[0] and r[1] and is_checked(r[2]):
            m[str(r[0]).strip()] = str(r[1]).strip()
    return m


def build(root):
    sel = read_selection(os.path.join(root, "配料分類表.xlsx"))
    names = read_display_names(os.path.join(root, "配料分類表.xlsx"))
    recipes, missing = [], []
    for pid, cats in sel:
        fs = glob.glob(os.path.join(root, "配料", pid + "_*.xlsx"))
        if not fs:
            missing.append(pid)
            continue
        try:
            p = read_prep(fs[0])
        except Exception as e:  # 單一檔案壞掉不影響其他
            print("讀取失敗", fs[0], e, file=sys.stderr)
            missing.append(pid)
            continue
        stem = os.path.basename(fs[0]).rsplit(".", 1)[0]
        p["id"] = pid
        p["name"] = p["name"] or stem.split("_", 1)[-1]
        p["cats"] = [list(c) for c in cats]
        for it in p["items"]:
            if "orig" not in it and it["name"] in names:  # 備註優先，沒有備註才用顯示名稱對照
                it["orig"], it["name"] = it["name"], names[it["name"]]
        recipes.append(p)
    recipes.sort(key=lambda r: int(r["id"][4:]))
    tz = datetime.timezone(datetime.timedelta(hours=8))
    return {
        "updated": datetime.datetime.now(tz).strftime("%Y-%m-%d %H:%M"),
        "stations": {
            "冷台": ["香料粉", "配料", "醬汁", "風味油"],
            "熱台": ["大醬", "配料", "醬汁", "風味油"],
            "甜點": ["甜點"],
        },
        "recipes": recipes,
        "missing": missing,
    }


# ---------- 網站上的做法修改（GitHub Issues 加密留言）----------
EDIT_REPO = "gaiaflowcontact-ai/gaiaflow-recipes"
EDIT_TITLE = "notes"


def norm_steps(t):
    return "\n".join(x.strip() for x in str(t or "").replace("\r", "").split("\n") if x.strip())


def hash_steps(t):
    import hashlib
    return hashlib.sha256(norm_steps(t).encode("utf-8")).hexdigest()[:16]


def read_web_edits(token, password):
    """讀出網站上送出的所有做法修改（解密後）。沒有 token 或讀取失敗就回傳空清單。"""
    import urllib.request
    if not token:
        return []
    def get(path):
        req = urllib.request.Request("https://api.github.com/repos/" + EDIT_REPO + path,
                                     headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json",
                                              "User-Agent": "gaiaflow-recipes"})
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read())
    try:
        issue = next((i for i in get("/issues?state=open&per_page=100") if i.get("title") == EDIT_TITLE and "pull_request" not in i), None)
        if not issue:
            return []
        key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=b"gaiaflow-edits-v1", iterations=100000).derive(password.encode("utf-8"))
        out = []
        for page in range(1, 50):
            lst = get(f"/issues/{issue['number']}/comments?per_page=100&page={page}")
            for c in lst:
                m = re.match(r"^gfe1:([^.]+)\.(\S+)$", (c.get("body") or "").strip())
                if not m:
                    continue
                try:
                    e = json.loads(AESGCM(key).decrypt(base64.b64decode(m.group(1)), base64.b64decode(m.group(2)), None))
                    if e.get("id"):
                        out.append(e)
                except Exception:
                    pass
            if len(lst) < 100:
                break
        return out
    except Exception as e:
        print("讀取網站修改失敗", e, file=sys.stderr)
        return []


def pending_edits(recipes, edits):
    """跟網頁同一套規則：編輯時的 Excel 版本跟現在一樣、且最新一筆跟 Excel 不同 → 待寫回。"""
    out = []
    for r in recipes:
        h = hash_steps(r["steps"])
        mine = sorted((e for e in edits if e.get("id") == r["id"] and e.get("base") == h), key=lambda e: str(e.get("t")))
        if mine and norm_steps(mine[-1]["text"]) != norm_steps(r["steps"]):
            last = mine[-1]
            out.append({"id": r["id"], "name": r["name"], "by": last.get("name", ""), "t": last.get("t"), "text": last["text"], "excel": r["steps"]})
    return out


def encrypt(obj, password):
    salt, iv = os.urandom(16), os.urandom(12)
    key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(password.encode("utf-8"))
    ct = AESGCM(key).encrypt(iv, json.dumps(obj, ensure_ascii=False).encode("utf-8"), None)
    b64 = lambda b: base64.b64encode(b).decode()
    return {"v": 1, "iter": ITER, "salt": b64(salt), "iv": b64(iv), "ct": b64(ct)}


if __name__ == "__main__":
    root, password = sys.argv[1], sys.argv[2]
    out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(__file__), "..", "data", "recipes.enc.json")
    data = build(root)
    token = os.environ.get("EDIT_TOKEN", "").strip()
    if token:
        data["edit"] = {"repo": EDIT_REPO, "token": token}
        data["pending"] = pending_edits(data["recipes"], read_web_edits(token, password))
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    with open(out, "w") as f:
        json.dump(encrypt(data, password), f)
    n_steps = sum(1 for r in data["recipes"] if r["steps"])
    print(f"{len(data['recipes'])} 個配料（{n_steps} 個有做法），缺檔：{data['missing'] or '無'}"
          + (f"，網站修改待寫回 {len(data.get('pending', []))} 筆" if "edit" in data else "，編輯功能未開通"))
