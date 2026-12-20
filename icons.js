// 配料小圖案：依材料自動挑 1～3 個可愛小食材組成一張圖（全部是程式畫的原創圖）
(function () {
  const F = (cx, cy, ink, blush) =>
    `<circle cx="${cx - 4.5}" cy="${cy}" r="1.5" fill="${ink}"/><circle cx="${cx + 4.5}" cy="${cy}" r="1.5" fill="${ink}"/>` +
    `<path d="M${cx - 2.3} ${cy + 3.4}q2.3 1.8 4.6 0" stroke="${ink}" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
    (blush ? `<circle cx="${cx - 8}" cy="${cy + 3}" r="1.8" fill="${blush}" opacity=".8"/><circle cx="${cx + 8}" cy="${cy + 3}" r="1.8" fill="${blush}" opacity=".8"/>` : "");
  const leaf = (c1, c2, ink) => `<path d="M24 42V22" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/><path d="M24 25c-10 0-14-8-12-15 8 0 12 6 12 15zM24 22c9-1 13-9 11-16-8 1-11 7-11 16z" fill="${c1}"/><path d="M24 34c-6 0-9-4-9-8 5 0 9 3 9 8z" fill="${c2}"/>`;
  const C = {
    番茄: () => `<circle cx="24" cy="27" r="15" fill="#E8574A"/><path d="M17 13l7 5 7-5-3 6h-8z" fill="#5f9a3a"/>` + F(24, 27, "#5a1a14", "#f59a8f"),
    甜椒: () => `<path d="M12 22c0-6 5-9 12-9s12 3 12 9c0 10-4 20-12 20S12 32 12 22z" fill="#d9412f"/><path d="M24 13c0-3 1-6 4-7" stroke="#5f9a3a" stroke-width="3" stroke-linecap="round" fill="none"/>` + F(24, 26, "#4a120c", "#f08a7c"),
    辣椒: () => `<path d="M14 16c10 0 22 6 24 22-8-10-16-10-24-14z" fill="#d1352b"/><path d="M14 16c-2-3-1-6 2-8" stroke="#5f9a3a" stroke-width="2.6" stroke-linecap="round" fill="none"/>` + F(26, 24, "#4a120c"),
    紅蘿蔔: () => `<path d="M17 16h14l-6 28h-2z" fill="#F08A2C"/><path d="M20 16c-3-5-2-9 1-10M24 16V5M28 16c3-5 2-9-1-10" stroke="#5f9a3a" stroke-width="2.4" stroke-linecap="round" fill="none"/>` + F(24, 23, "#5a2a08"),
    白蘿蔔: () => `<path d="M24 12c6 0 10 6 10 13 0 9-5 15-10 17-5-2-10-8-10-17 0-7 4-13 10-13z" fill="#fbf7ee" stroke="#d8d0c0"/><path d="M20 12c-2-4 0-7 2-8M24 11V3M28 12c2-4 0-7-2-8" stroke="#6fae4a" stroke-width="2.2" stroke-linecap="round" fill="none"/>` + F(24, 25, "#4a463e", "#f6c2c2"),
    九層塔: () => leaf("#5fae4a", "#4f9a3c", "#3f7a32") + F(23, 18, "#1f3d16"),
    香菜: () => leaf("#7cbf5a", "#93cf6c", "#4f8a3a") + F(23, 18, "#234018"),
    葉子: () => leaf("#8cc66a", "#74b354", "#4f8a3a") + F(23, 18, "#234018"),
    紫蘇: () => leaf("#8a4a8a", "#a35fa3", "#5f9a3a") + F(23, 18, "#fff"),
    瓜子: () => `<path d="M24 8c7 6 9 20 0 34-9-14-7-28 0-34z" fill="#4a4540"/><path d="M24 12c4 6 5 17 0 26" stroke="#d8d2c4" stroke-width="2" fill="none"/>` + F(21, 26, "#f6f1e6"),
    酪梨: () => `<path d="M24 6c8 0 13 10 13 21s-6 16-13 16-13-5-13-16S16 6 24 6z" fill="#5d8a32"/><path d="M24 11c6 0 9 8 9 16s-4 12-9 12-9-4-9-12 3-16 9-16z" fill="#cfe39a"/><circle cx="24" cy="31" r="5.5" fill="#8a5a2b"/>` + F(24, 21, "#2c3d12"),
    檸檬: () => `<ellipse cx="24" cy="26" rx="16" ry="12" fill="#F5D547"/><path d="M8 26l-3-1M40 26l3-1" stroke="#e0bb2a" stroke-width="3" stroke-linecap="round"/>` + F(24, 25, "#5a4a08", "#f3b37a"),
    柳橙: () => `<circle cx="24" cy="27" r="15" fill="#F39A2B"/><path d="M24 12c3-4 7-5 10-4-2 4-6 5-10 4z" fill="#5f9a3a"/><circle cx="17" cy="22" r=".9" fill="#d97f18"/><circle cx="31" cy="33" r=".9" fill="#d97f18"/>` + F(24, 27, "#5a2e08", "#f8c17a"),
    香菇: () => `<path d="M7 24c0-9 8-15 17-15s17 6 17 15z" fill="#8a5a3a"/><circle cx="16" cy="17" r="2" fill="#c49a72"/><circle cx="29" cy="15" r="1.6" fill="#c49a72"/><rect x="18" y="24" width="12" height="16" rx="5" fill="#f1e3c8"/>` + F(24, 30, "#5a3a1c"),
    金針菇: () => [14, 20, 26, 32].map((x, i) => `<path d="M${x + 1} 42c0-10 ${i < 2 ? -1 : 1}-18 ${i < 2 ? -2 : 2}-24" stroke="#f3ead2" stroke-width="3.2" stroke-linecap="round" fill="none"/><ellipse cx="${x + 1 + (i < 2 ? -2 : 2)}" cy="16" rx="3.4" ry="2.6" fill="#e9dcbc"/>`).join("") + F(24, 30, "#6b5a3a"),
    覆盆莓: () => `<path d="M20 11l4 3 4-3" stroke="#5f9a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + [[18, 18], [24, 16], [30, 18], [15, 24], [21, 23], [27, 23], [33, 24], [18, 30], [24, 30], [30, 30], [24, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#d63a63"/>`).join("") + F(24, 25, "#5a0f24"),
    洛神花: () => { let s = ""; for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180, x = 24 + 9 * Math.sin(a), y = 25 - 9 * Math.cos(a); s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="9" transform="rotate(${i * 72} ${x} ${y})" fill="#b8204a"/>`; } return s + `<circle cx="24" cy="25" r="8" fill="#e05a7e"/>` + F(24, 25, "#4a0a1c"); },
    櫻桃: () => `<path d="M17 30C19 18 24 10 31 7M31 30c-1-10-1-17 0-23" stroke="#5f9a3a" stroke-width="2" fill="none"/><circle cx="16" cy="32" r="9" fill="#c8243a"/><circle cx="32" cy="32" r="9" fill="#d9334a"/>` + F(32, 32, "#4a0a14"),
    芭樂: () => `<circle cx="24" cy="26" r="15" fill="#a9cf6a"/><circle cx="24" cy="26" r="10" fill="#f39aa3"/><path d="M24 11c1-3 3-5 6-5" stroke="#5f9a3a" stroke-width="2.4" stroke-linecap="round" fill="none"/>` + F(24, 25, "#5a1a20"),
    蘋果: () => `<path d="M24 15c-4-3-14-2-14 10 0 9 6 17 11 17 1.5 0 2-1 3-1s1.5 1 3 1c5 0 11-8 11-17 0-12-10-13-14-10z" fill="#d9413a"/><path d="M24 15c0-4 1-7 3-9" stroke="#6b4a2a" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M26 10c3-3 6-3 8-2-2 3-5 4-8 2z" fill="#5f9a3a"/>` + F(24, 27, "#4a120c", "#f59a8f"),
    鷹嘴豆: () => `<path d="M24 10c9 0 15 7 15 15 0 9-7 15-15 15S9 34 9 25c0-5 3-7 6-8 2-5 5-7 9-7z" fill="#E9C98A"/><path d="M15 17c3 1 4 4 3 7" stroke="#c9a462" stroke-width="1.6" fill="none"/>` + F(25, 26, "#5a4418", "#f3b37a"),
    扁豆: () => [[16, 30], [32, 30], [24, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#7a8a3a"/>`).join("") + F(24, 21, "#f3ead2"),
    黑扁豆: () => [[16, 30], [32, 30], [24, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#3d3a36"/>`).join("") + F(24, 21, "#f3ead2"),
    芝麻醬: () => `<rect x="12" y="15" width="24" height="27" rx="6" fill="#B98A55"/><rect x="11" y="10" width="26" height="7" rx="3" fill="#6b4a2a"/>` + F(24, 28, "#3d2410"),
    芝麻: () => [[17, 20, -20], [31, 20, 20], [24, 32, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="9" transform="rotate(${r} ${x} ${y})" fill="#f3e7c9" stroke="#d9c79a"/>`).join("") + F(24, 32, "#6b5a3a"),
    花生: () => `<path d="M16 20c0-7 4-12 8-12s8 5 8 12c0 3-2 5-2 8 0 4 3 7 3 11 0 3-4 5-9 5s-9-2-9-5c0-4 3-7 3-11 0-3-2-5-2-8z" fill="#D9A86C"/><path d="M19 22c2 1 8 1 10 0M19 34c2 1 8 1 10 0" stroke="#b9854a" stroke-width="1.4" fill="none"/>` + F(24, 16, "#4a2e12"),
    巧克力: () => `<rect x="11" y="10" width="26" height="32" rx="4" fill="#6b3f22"/><path d="M11 21h26M11 32h26M24 10v32" stroke="#4e2c16" stroke-width="1.6"/>` + F(24, 26, "#f3e3cc"),
    南瓜: () => `<ellipse cx="24" cy="28" rx="17" ry="13" fill="#F4A259"/><path d="M15 18c3 6 3 14 0 21M33 18c-3 6-3 14 0 21M24 15v26" stroke="#d9823a" stroke-width="1.6" fill="none"/><path d="M24 16c0-4 2-7 5-8" stroke="#6b8f3a" stroke-width="2.6" stroke-linecap="round" fill="none"/>` + F(24, 28, "#5a3a1c"),
    椰子: () => `<circle cx="24" cy="26" r="15" fill="#7a5233"/><circle cx="20" cy="16" r="1.6" fill="#4e3320"/><circle cx="26" cy="15" r="1.6" fill="#4e3320"/>` + F(24, 28, "#f3e3cc"),
    腰果: () => `<path d="M14 16c-3 8 0 20 10 24 8 3 14-2 14-8-6 2-12-2-12-10 0-4 2-7 3-9-6-2-12-1-15 3z" fill="#EFD7A8"/>` + F(22, 25, "#6b4a20", "#f3b37a"),
    燕麥: () => `<path d="M24 42V12" stroke="#b9923a" stroke-width="2.2"/>` + [14, 21, 28].map(y => `<ellipse cx="18" cy="${y}" rx="4" ry="6.5" transform="rotate(-30 18 ${y})" fill="#E6C47A"/><ellipse cx="30" cy="${y}" rx="4" ry="6.5" transform="rotate(30 30 ${y})" fill="#E6C47A"/>`).join("") + F(24, 36, "#6b4a20"),
    杏仁: () => `<path d="M24 7c9 6 12 16 9 25-2 7-7 10-9 10s-7-3-9-10c-3-9 0-19 9-25z" fill="#C98A4B"/>` + F(24, 27, "#3d2410", "#e9a36a"),
    核桃: () => `<circle cx="24" cy="26" r="15" fill="#b07a45"/><path d="M24 11v30M14 18c4 3 4 6 0 9M34 18c-4 3-4 6 0 9M15 32c3 1 5 3 5 6M33 32c-3 1-5 3-5 6" stroke="#8a5a2e" stroke-width="1.6" fill="none"/>` + F(24, 26, "#3d2410"),
    蔥: () => `<rect x="20" y="22" width="8" height="20" rx="4" fill="#f4f0e2"/><path d="M21 24C18 14 16 9 15 5M24 23V4M27 24c3-10 5-15 6-19" stroke="#5fae4a" stroke-width="4" stroke-linecap="round" fill="none"/>` + F(24, 33, "#4a463e"),
    大蒜: () => `<path d="M24 8c2 4 3 6 6 9 5 4 8 8 8 13 0 7-6 12-14 12s-14-5-14-12c0-5 3-9 8-13 3-3 4-5 6-9z" fill="#f6f1e4" stroke="#ddd3bd"/><path d="M24 18v22M17 24c1 6 2 11 4 16M31 24c-1 6-2 11-4 16" stroke="#e6dcc6" stroke-width="1.4" fill="none"/>` + F(24, 30, "#5a5040", "#f3c4b0"),
    薑: () => `<path d="M10 30c0-6 5-8 9-7 1-5 5-8 9-6 4-3 10 0 10 5 4 2 4 9-1 11-3 5-10 6-14 3-5 2-13 0-13-6z" fill="#E2B872"/>` + F(24, 29, "#5a3a12", "#f0a97a"),
    豆腐: () => `<rect x="10" y="14" width="28" height="26" rx="5" fill="#fbf8ef" stroke="#ddd5c2"/><path d="M10 20h28" stroke="#ece4d0"/>` + F(24, 29, "#5a5040", "#f6c2c2"),
    黃瓜: () => `<path d="M12 34c-2-6 8-22 20-24 6-1 8 4 6 9-4 9-16 21-22 19-2 0-3-2-4-4z" fill="#5e9a3a"/><circle cx="22" cy="20" r="1" fill="#a9d68a"/><circle cx="30" cy="22" r="1" fill="#a9d68a"/><circle cx="18" cy="30" r="1" fill="#a9d68a"/>` + F(24, 25, "#f0f7e6"),
    茄子: () => `<path d="M30 12c6 3 8 10 4 18-4 9-12 14-18 11s-6-11 0-18c3-4 5-7 6-10 2-2 5-3 8-1z" fill="#6a3a8a"/><path d="M28 12c2-3 5-5 8-5M24 13c3-1 6 0 8 2" stroke="#5f9a3a" stroke-width="2.6" stroke-linecap="round" fill="none"/>` + F(23, 28, "#fff"),
    米: () => [[18, 20, -25], [30, 20, 25], [17, 32, 15], [31, 32, -15], [24, 26, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="8" transform="rotate(${r} ${x} ${y})" fill="#fbf8ef" stroke="#e2dac6"/>`).join("") + F(24, 26, "#6b6050"),
    醬油瓶: () => `<path d="M19 8h10v7l4 6v17a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V21l4-6z" fill="#4a2e1e"/><rect x="18" y="5" width="12" height="5" rx="2" fill="#c8243a"/><rect x="17" y="25" width="14" height="9" rx="2" fill="#f3e3cc"/>` + F(24, 29, "#4a2e1e"),
    油瓶: () => `<path d="M20 8h8v6l4 6v18a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V20l4-6z" fill="#E9C46A"/><rect x="19" y="5" width="10" height="5" rx="2" fill="#5f9a3a"/>` + F(24, 30, "#5a4410"),
    醬料罐: () => `<rect x="12" y="15" width="24" height="27" rx="6" fill="#d9774a"/><rect x="11" y="10" width="26" height="7" rx="3" fill="#e9d3a6"/>` + F(24, 28, "#fff"),
    果醬罐: () => `<rect x="12" y="15" width="24" height="27" rx="6" fill="#C8486A"/><rect x="11" y="10" width="26" height="7" rx="3" fill="#e9d3a6"/>` + F(24, 28, "#fff"),
    餅乾: () => `<circle cx="24" cy="25" r="16" fill="#C98A4B"/><circle cx="17" cy="19" r="2" fill="#7a4a1e"/><circle cx="31" cy="20" r="2" fill="#7a4a1e"/><circle cx="29" cy="33" r="2" fill="#7a4a1e"/>` + F(24, 26, "#3d2410"),
  };
  // 關鍵字 → 角色（由上往下比對，先對到先用；順序有意義，例如「南瓜籽」要先對到瓜子）
  const MAP = [
    ["瓜子", ["葵瓜子", "南瓜籽", "亞麻仁籽", "南瓜子"]],
    ["芝麻醬", ["芝麻醬"]], ["花生", ["花生"]], ["醬油瓶", ["醬油"]],
    ["番茄", ["番茄"]], ["甜椒", ["甜椒"]], ["辣椒", ["辣椒", "燈籠椒", "二荊條"]],
    ["紅蘿蔔", ["紅蘿蔔"]], ["白蘿蔔", ["蘿蔔"]],
    ["九層塔", ["九層塔"]], ["香菜", ["香菜"]], ["紫蘇", ["紫蘇"]],
    ["葉子", ["巴西里", "檸檬葉", "刺蔥", "芥藍", "香茅"]],
    ["酪梨", ["酪梨"]], ["檸檬", ["檸檬", "柚子"]], ["柳橙", ["柳橙", "橙", "陳皮", "橘"]],
    ["金針菇", ["金針菇"]], ["香菇", ["香菇", "花菇", "杏鮑菇", "蘑菇", "洋菇", "菇"]],
    ["覆盆莓", ["覆盆莓", "莓"]], ["洛神花", ["洛神"]], ["櫻桃", ["櫻桃"]], ["芭樂", ["芭樂"]], ["蘋果", ["蘋果"]],
    ["鷹嘴豆", ["鷹嘴豆", "Hummus", "hummus"]], ["黑扁豆", ["黑扁豆"]], ["扁豆", ["扁豆"]],
    ["芝麻", ["芝麻"]], ["巧克力", ["巧克力", "可可"]], ["南瓜", ["南瓜"]],
    ["椰子", ["椰奶", "椰漿", "椰子", "椰"]], ["腰果", ["腰果"]], ["燕麥", ["燕麥"]],
    ["杏仁", ["杏仁"]], ["核桃", ["核桃", "胡桃", "夏威夷豆"]],
    ["蔥", ["蔥"]], ["大蒜", ["蒜"]], ["薑", ["薑"]],
    ["豆腐", ["豆腐"]], ["黃瓜", ["黃瓜"]], ["茄子", ["茄子"]],
    ["米", ["米香", "米麴", "糙米", "米穀", "糯米"]],
  ];
  // 材料裡太常見、不當主角的（配料名稱裡有提到的話照樣會用）
  const SKIP = /^水$|糖|鹽|醋|胡椒|醬油|小蘇打|泡打|葵花油|橄欖油|椰子油|沙拉油|麻油|^油$/;
  function charOf(text) {
    if (!text) return null;
    for (const [c, kws] of MAP) if (kws.some(k => text.includes(k))) return c;
    return null;
  }
  const cache = {};
  function charsFor(r, depth = 0) {
    if (cache[r.id]) return cache[r.id];
    const out = [];
    const add = c => { if (c && !out.includes(c)) out.push(c); };
    add(charOf(r.name));                                   // 名稱裡的食材當主角
    const items = r.items.slice().sort((a, b) => (b.g || 0) - (a.g || 0));
    for (const it of items) {
      if (out.length >= 3) break;
      const nm = it.orig || it.name || "";
      const sub = depth < 2 && DATA.recipes.find(x => x !== r && (x.name === nm || x.name === it.name));
      if (sub) { charsFor(sub, depth + 1).slice(0, 1).forEach(add); continue; }  // 用到其他配料 → 借它的主角
      if (SKIP.test(nm) && !(r.name.includes("醬油") && nm.includes("醬油"))) continue;
      add(charOf(nm) || charOf(it.name));
    }
    if (/油$/.test(r.name) && !r.name.includes("醬油")) { out.splice(1, 0, "油瓶"); }   // 油類配料：主角＋油瓶
    if (!out.length) {
      const cat = (r.cats || []).map(c => c[1]).join(",");
      add(/果醬/.test(r.name) ? "果醬罐" : /餅乾|蛋糕|布朗尼|脆|甜點/.test(r.name) || /甜點/.test((r.cats || []).map(c => c[0]).join(",")) ? "餅乾"
        : /油/.test(r.name) || /風味油/.test(cat) ? "油瓶" : "醬料罐");
    }
    return (cache[r.id] = out.slice(0, 3));
  }
  function iconSVG(r) {
    const cs = charsFor(r);
    const P = { 1: [[8, 8, 1]], 2: [[16, 12, .85], [0, 4, .78]], 3: [[11, 18, .72], [0, 2, .62], [24, 2, .62]] }[cs.length];
    // 主角（第一個）最後畫，放在最前面
    const g = cs.map((c, i) => [c, P[i]]).reverse().map(([c, [x, y, s]]) => `<g transform="translate(${x} ${y}) scale(${s})">${C[c]()}</g>`).join("");
    return `<svg class="ricon" viewBox="0 0 64 64" aria-hidden="true">${g}</svg>`;
  }
  window.recipeIcon = iconSVG;
  window.recipeIconChars = charsFor;
})();
