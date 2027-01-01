'use strict';
// ───────── 타이틀과 수첩(메뉴) ─────────
const MENU = { on: 0, tab: 0, i: 0 };
// 누른 자리에 있는 것을 고른다. 창 밖을 누르면 false
function tapZones() { let miss = 0; for (const [x, y] of inp.taps.splice(0)) { const z = zoneAt(x, y); if (z) z.f(x, y); else if (x < -6 || x > 326 || y < -6 || y > 246) miss = 1; } const u = inp.ui; if (u && !u.used) { const z = zoneAt(u.x0 - view.gx, u.y0 - view.gy); if (z?.drag) { u.slide = 1; z.f(u.x - view.gx, u.y - view.gy, 1); } } return !miss; }
const tabN = t => t === 1 && H.spin ? '기술' : TABS[t], heroN = () => H.spin ? '\ue000 하르벨' : '아크 레이든';
const TABS = ['상태', '숙련도', '퀘스트', '소지품', '조작', '저장', '설정', '장비'], TORD = [0, 7, 3, 1, 2, 4, 5, 6];
function openMenu(tab) { if (MENU.on || G.mode !== 'game' || G.dmenu || G.choice) return; MENU.on = 1; if (tab !== undefined) MENU.tab = tab; MENU.i = 0; MENU.sv = 0; MENU.pad = 0; MENU.gc = 0; MENU.shop = 0; AU.ui('open'); flush(); }
function closeMenu() { MENU.on = 0; AU.ui('no'); flush(); store('ark.opt', opt); }
// ── 저장 칸
// 스핀오프는 따로 세 칸을 쓴다. 시작할 때 고른 칸에 자동으로 저장된다
const slotK = i => H.spin && G.mode === 'game' ? 'ark.p' + (i || H.slot || 1) : SAVES[i];
const SLOTN = ['자동 저장', '저장 1', '저장 2', '저장 3'];
const when = d => { const t = new Date(d), z = n => String(n).padStart(2, '0'); return `${t.getMonth() + 1}월 ${t.getDate()}일 ${z(t.getHours())}:${z(t.getMinutes())}`; };
function drawSlot(g, i, x, y, w, on) { const p = slotInfo(slotK(i)), cu = H.spin && G.mode === 'game' && i === H.slot; nine(g, on ? 'slot_on' : 'slot', x, y, w, 36); text(g, SLOTN[i], x + 16, y + (p ? 5 : 10), on ? 'y' : 'd'); if (!p) { text(g, '저장된 기록이 없습니다', x + 80, y + 10, 'd'); return; } if (cu) { text(g, '지금 쓰는 칸', x + 80, y + 10, 'd'); return; } text(g, fit(`${chNo(p.ch)} ${CHAPTERS[p.ch]?.name || ''}`, w - 92), x + 80, y + 5, 'w'); text(g, when(p.d), x + 80, y + 20, 'd', 9); text(g, 'Lv ' + p.lv, x + w - 16, y + 19, 'y', 9, 2); }
function drawAsk(g, a, b, yes, no, c, o) { ZN = []; nine(g, 'win', 40, 92, 240, 96); text(g, fit(a, 220), 160, 104, 'w', 11, 1); text(g, fit(b, 220), 160, 121, 'w', 11, 1);[yes, no].forEach((s, i) => { const p = o && hot(50 + i * 112, 146, 108, 32, () => { o.pickd = i; }); nine(g, p || c === i ? 'slot_on' : 'slot', 52 + i * 110, 148, 106, 28); text(g, s, 105 + i * 110, 154, p || c === i ? 'y' : 'w', 11, 1); }); }
// 예/아니오. 고르면 0/1, 아직이면 -1
function askTick(o) { let r = -1; if (hit('left') || hit('right') || hit('up') || hit('down')) { o.ci ^= 1; AU.ui('move'); } tapZones(); if (o.pickd >= 0) r = o.pickd; o.pickd = -1; if (hit('atk') || hit('ok')) r = o.ci; if (hit('menu') || hit('dodge')) r = 1; return r; }
function putSlot(i) { saveGame(); if (H.spin) { const o = H.slot; H.slot = i; saveGame(); H.slot = o; } else saveGame(SAVES[i]); try { navigator.storage?.persist?.()?.catch(() => { }); } catch (e) { } if (saveBlocked()) { AU.ui('no'); MENU.msg = '브라우저가 저장을 막고 있습니다'; } else { AU.ui('got'); MENU.msg = SLOTN[i] + ' 칸에 저장했습니다'; } MENU.mt = G.t; }
function saveTick(m) {
  if (m.sv) { const r = askTick(m); if (r === 0) putSlot(m.sv); else if (r === 1) AU.ui('no'); if (r >= 0) m.sv = 0; return true; }
  let go = m.act || 0; m.act = 0; m.i = clamp(m.i, 0, 2); if (hit('up')) { m.i = (m.i + 2) % 3; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % 3; AU.ui('move'); } if (hit('atk') || hit('ok')) go = m.i + 1;
  if (go) { if (H.spin && go === H.slot) { putSlot(go); return true; } if (slotInfo(slotK(go))) { m.sv = go; m.ci = 1; AU.ui('move'); } else putSlot(go); return true; }
}
const OPTS = [['배경음', () => opt.bgm, d => { opt.bgm = clamp(opt.bgm + d, 0, 10); AU.vol(); }], ['효과음', () => opt.sfx, d => { opt.sfx = clamp(opt.sfx + d, 0, 10); AU.vol(); }], ['화면 흔들림', () => opt.shake ? '켬' : '끔', () => { opt.shake ^= 1; }], ['진동', () => opt.vib ? '켬' : '끔', () => { opt.vib ^= 1; haptic(30); }], ['화면 크기', () => opt.fill ? '꽉 채움' : '정수 배율', () => { opt.fill ^= 1; resize(); }], ['조작패드 위치 · 투명도', () => '', null, () => { MENU.pad = 1; MENU.pk = MENU.pg = null; MENU.po = JSON.stringify([opt.pad || null, opt.pt ?? null]); }, 1], ['이 장면 넘기기', () => '', null, () => { closeMenu(); if (!G.controls) G.skip = true; else toast('전투나 이동 중에는 장면을 넘길 수 없습니다', 'd'); }], ['타이틀로', () => '', null, () => { closeMenu(); toTitle(); }]];
const optL = () => OPTS.filter(o => !o[4] || view.touch && !view.keys);
const tabGo = (m, t) => { m.tab = t; m.i = 0; m.gc = 0; m.act = 0; AU.ui('move'); };
// 창 안에서 쪽을 넘긴다
function pageBy(m, d) {
  if (m.shop || m.tab === 7) { const L = m.shop ? shopList(shk()[m.sk]) : slotList(SLOTS[m.gs || 0][0]), n = Math.ceil(L.length / GPG); if (n < 2) return; const p = m.gc ? Math.floor(m.i / GPG) : 0; m.gc = 1; m.i = ((p + d + n) % n) * GPG; AU.ui('move'); }
  else if (m.tab === 1 && H.spin) { m.i = m.i < 3 ? 3 : 0; AU.ui('move'); }
  else if (m.tab === 2) { const L = questList(), n = Math.ceil(L.length / QPG); if (n < 2) return; m.i = ((Math.floor(m.i / QPG) + d + n) % n) * QPG; AU.ui('move'); }
  else if (m.tab === 3) { const n = bagPages(); if (n < 2) return; m.i = (m.i + d + n) % n; AU.ui('move'); }
}
const bagPages = () => Math.max(1, Math.ceil((Object.keys(MAT).filter(k => H.mat?.[k]).length + Object.keys(CHARM).filter(k => H.charm?.[k]).length + H.items.filter(k => k !== 'black' || H.wpn === 'black').length) / 7));
function pager(g, m, p, n, x, y) { if (n < 2) return; btn(g, '이전', x, y, 32, 26, () => pageBy(m, -1)); text(g, `${p + 1}/${n}`, x + 47, y + 7, 'y', 9, 1); btn(g, '다음', x + 62, y, 32, 26, () => pageBy(m, 1)); }
function menuTick() {
  const m = MENU, sw = inp.swipe; inp.swipe = null; if (m.pad) return padTick(m); if (m.shop) { if (sw && !m.ask) pageBy(m, sw[1] || sw[0]); return shopTick(m); } if (m.tab === 5 && m.sv) return saveTick(m);
  const go = d => tabGo(m, TORD[(TORD.indexOf(m.tab) + d + 8) % 8]); if (hit('menu') || (!(m.tab === 7 && m.gc) && hit('dodge'))) return closeMenu(); if (hit('quest')) { if (m.tab === 2) return closeMenu(); tabGo(m, 2); }
  if (sw) { if (sw[1]) pageBy(m, sw[1]); else go(sw[0]); } if (!tapZones()) return closeMenu(); if (!MENU.on || m.shop) return; const setT = m.tab === 6, qT = m.tab === 2, QL = qT ? questList() : null;
  if (m.tab === 5 && saveTick(m)) return; if (m.tab === 7 && gearTick(m)) return; if (m.tab === 1 && H.spin && skillTick(m)) return;
  if (setT) { if (hit('up')) { m.i = (m.i + optL().length - 1) % optL().length; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % optL().length; AU.ui('move'); } const o = optL()[m.i] || optL()[m.i = 0]; if (o[2]) { if (hit('left')) { o[2](-1); AU.ui('move'); } if (hit('right') || hit('atk') || hit('ok')) { o[2](1); AU.ui('move'); } } else { if (hit('atk') || hit('ok')) { AU.ui('ok'); return o[3](); } if (hit('left')) go(-1); if (hit('right')) go(1); } } else if (qT) { const n = QL.length; if (hit('up')) { m.i = (m.i + n - 1) % n; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % n; AU.ui('move'); } if (hit('left')) go(-1); if (hit('right')) go(1); } else { if (hit('left')) go(-1); if (hit('right')) go(1); if (m.tab === 3) { if (hit('up')) pageBy(m, -1); if (hit('down')) pageBy(m, 1); } }
  if (hit('heavy')) go(1);
}
const closeBtn = (g, f) => { const p = hot(286, 0, 34, 30, f); nine(g, p ? 'slot_on' : 'slot', 288, 6, 26, 24); text(g, '×', 301, 10, p ? 'y' : 'w', 11, 1); };
// ── 조작패드 옮기기: 실제 화면 위에서 손가락으로 끌어다 놓는다
const PT0 = 60, padPt = () => opt.pt ?? PT0, padAlpha = () => 1 - padPt() / 100; // 처음 투명도 60%
const padObj = () => [['pad', view.pad, 96], ...TB.filter(b => b.n !== 'menu' && b.n !== 'quest' && !(b.n === 'heavy' && H.spin && isMage())).map(b => [b.n, b, b.z])];
const PBX = [60, 4, 200, 74], padEnd = (m, ok) => { if (!ok) { const [a, b] = JSON.parse(m.po); opt.pad = a; opt.pt = b; } H.pad = { p: opt.pad || null, t: opt.pt ?? null }; saveGame(); layoutTouch(); m.pad = 0; m.pk = null; store('ark.opt', opt); AU.ui(ok ? 'ok' : 'no'); flush(); };
function padTick(m) {
  if (hit('menu') || hit('dodge')) return padEnd(m, 0); if (hit('ok')) return padEnd(m, 1); const u = inp.ui;
  if (u && !u.pe) { u.pe = 1; const x = u.x0, y = u.y0, X = x - view.gx, Y = y - view.gy; if (!(X >= PBX[0] && X < PBX[0] + PBX[2] && Y >= PBX[1] && Y < PBX[1] + PBX[3])) { let b = null, bd = 6; for (const [n, o, z] of padObj()) { const d = Math.hypot(x - o.x - z / 2, y - o.y - z / 2) - z / 2; if (d < bd) { bd = d; b = n; } } u.used = u.drag = 1; if (b) { m.pk = b; const L = padObj().filter(q => q[0] === b || m.pg && b !== 'pad' && q[0] !== 'pad'); u.pm = L.map(([n, o, z]) => [n, o.x, o.y, o.x0, o.y0, z]); AU.ui('move'); haptic(8); } } }
  if (u?.pm) { let dx = u.x - u.x0, dy = u.y - u.y0; for (const [, x, y, , , z] of u.pm) { dx = clamp(dx, -x, view.sw - z - x); dy = clamp(dy, -y, view.sh - z - y); } if (dx || dy) { opt.pad = { ...(opt.pad || {}) }; for (const [n, x, y, a, b] of u.pm) opt.pad[n] = [Math.round(x + dx - a), Math.round(y + dy - b)]; layoutTouch(); } }
  if (!u) m.pk = null; tapZones();
}
function drawPad(g, m) {
  ZN = []; g.globalAlpha = padAlpha(); spr(g, 'ui/dpad.png', view.pad.x, view.pad.y);
  for (const b of TB) { if (b.n === 'heavy' && H.spin && isMage()) continue; const i = H.spin ? SKB.indexOf(b.n) : -1, sk = i >= 0 && (i < 3 || isMage()), ic = sk ? b.z > 34 ? 'blank40' : 'blank' : b.n, on = m.pk === b.n; g.drawImage(IMG[`ui/btn_${ic}.png`], on ? b.z : 0, 0, b.z, b.z, b.x, b.y, b.z, b.z); if (sk) text(g, i + 1, b.x + b.z / 2, b.y + b.z / 2 - 7, 'w', 11, 1); }
  g.globalAlpha = 1; g.save(); g.translate(view.gx, view.gy); const [x, y, w, h] = PBX; nine(g, 'win', x, y, w, h); text(g, '버튼을 끌어서 옮기세요', x + w / 2, y + 7, 'y', 9, 1);
  const v = padPt(); text(g, '투명도', x + 12, y + 25, 'w', 9); hot(x + 46, y + 20, 116, 20, X => { const q = clamp(Math.round((X - x - 50) / 6) * 5, 0, 90); if (q !== v) { opt.pt = q; AU.ui('move'); } }, 1); for (let q = 0; q < 18; q++) { g.fillStyle = q < v / 5 ? '#e4ac3c' : '#3e3654'; g.fillRect(x + 50 + q * 6, y + 26, 5, 8); } text(g, v + '%', x + w - 10, y + 25, 'w', 9, 2);
  btn(g, m.pg ? '묶어서' : '하나씩', x + 8, y + 44, 46, 22, () => { m.pg ^= 1; AU.ui('move'); }, { on: m.pg }); btn(g, '처음대로', x + 56, y + 44, 50, 22, () => { opt.pad = null; opt.pt = null; layoutTouch(); AU.ui('move'); }); btn(g, '취소', x + 108, y + 44, 40, 22, () => padEnd(m, 0)); btn(g, '저장', x + 150, y + 44, 42, 22, () => padEnd(m, 1), { col: 'y' }); g.restore();
}
function drawMenu() {
  const g = U, m = MENU; if (m.pad) return drawPad(g, m); g.save(); g.translate(view.gx, view.gy); g.globalAlpha = .72; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; ZN = []; if (m.shop) { drawShop(g, m); g.restore(); return; } nine(g, 'win', 6, 28, 308, 206);
  { let x = 6; for (const t of TORD) { const w = TABS[t].length > 2 ? 41 : 31, p = hot(x, 2, w, 28, () => { if (m.tab !== t) tabGo(m, t); }); nine(g, 'slot', x, 6, w - 1, 24); if (t === m.tab || p) { g.fillStyle = '#28487c'; g.fillRect(x + 3, 9, w - 7, 18); } text(g, tabN(t), x + w / 2 - .5, 12, t === m.tab ? 'y' : p ? 'w' : 'd', 9, 1); x += w; } closeBtn(g, closeMenu); }
  const D = derive(), P = G.player;
  if (m.tab === 0) {
    text(g, heroN(), 20, 42, 'y'); text(g, 'Lv ' + H.lv, 104, 42, 'w'); const x2 = xpNeed(H.lv); spr(g, 'ui/minibar.png', 150, 47); const im = IMG['ui/minifill.png'], q = 26 * H.xp / x2 | 0; if (q) g.drawImage(im, 0, 0, q, 3, 151, 48, q, 3); text(g, H.xp + '/' + x2, 184, 43, 'd', 9); if (H.spin) text(g, spClass(), 302, 42, 'b', spClass().length > 5 ? 9 : 11, 2);
    Object.keys(ST).forEach((k, i) => { const y = 66 + i * 26; icon(g, k, 18, y - 1); text(g, ST[k][0], 38, y - 5, 'w'); text(g, H.st[k] + (gBonus(k) ? `+${gBonus(k)}` : ''), 142, y - 5, 'y', 11, 2); text(g, ST[k][1], 38, y + 10, 'd', 9); });
    const r = [['생명력', `${Math.round(P?.hp ?? D.hp)}/${D.hp}`], ['마나', `${Math.round(P?.mp ?? D.mp)}/${D.mp}`], ['스태미나', D.sp], ['물리 공격력', Math.round(D.atk)], ['마법 공격력', Math.round(D.mat)], ['물리 방어력', Math.round(D.def)], ['마법 저항력', Math.round(D.res)], ['공격 속도', Math.round(D.aspd * 100) + '%'], ['이동 속도', Math.round(D.mspd * 100) + '%'], ['치명타 확률', Math.round(D.crit) + '%'], ['치명타 피해', Math.round(D.cdmg) + '%'], ['초당 회복', `${D.hpr.toFixed(1)} / ${D.mpr.toFixed(1)} / ${D.spr.toFixed(0)}`]]; r.forEach(([a, b], i) => { text(g, a, 170, 62 + i * 13.6, 'd', 9); text(g, b, 302, 62 + i * 13.6, 'w', 9, 2); });
  } else if (m.tab === 1 && H.spin) { drawSkills(g, m); }
  else if (m.tab === 1) { Object.keys(PF).forEach((k, i) => { const y = 42 + i * 26, p = H.pf[k], lk = p[0] === 0 && p[1] === 0; icon(g, lk ? 'lock' : PF[k][2], 18, y + 2); text(g, lk ? '—' : PF[k][0], 40, y, lk ? 'd' : 'w'); text(g, lk ? '아직 배우지 못한 기술입니다' : PF[k][1], 40, y + 13, 'd', 9); if (!lk) { text(g, p[0], 246, y + 3, 'y', 11, 2); spr(g, 'ui/minibar.png', 256, y + 8); const q = 26 * p[1] / pNeed(p[0]) | 0; if (q) g.drawImage(IMG['ui/minifill.png'], 0, 0, q, 3, 257, y + 9, q, 3); } }); }
  else if (m.tab === 2) drawQuests(g, m);
  else if (m.tab === 7) drawGear(g, m);
  else if (m.tab === 3) {
    const w = WPN[effW()]; if (w.icon) icon(g, w.icon, 18, 40); text(g, fit(w.n, 104), 40, 36, 'y'); text(g, '무기 공격력 ' + w.atk, 40, 51, 'd', 9); icon(g, 'hp', 148, 40); text(g, '회복약 ' + H.pot, 166, 42, 'w'); icon(g, 'coin', 222, 40); text(g, fit('은화 ' + H.gold, 62), 240, 42, 'w');
    const M = Object.keys(MAT).filter(k => H.mat?.[k]), C = Object.keys(CHARM).filter(k => H.charm?.[k]), it = H.items.filter(k => k !== 'black' || H.wpn === 'black').slice().reverse(), R = [...M.map(k => [MICON(k), `${MAT[k][0]} ${H.mat[k]}`, '상인에게 가져가면 팔 수 있습니다']), ...C.map(k => [CHARM[k][2], CHARM[k][0], CHARM[k][1]]), ...it.map(k => [/^form/.test(k) ? 'form' : k, ITEM[k][0], ITEM[k][1]])], n = Math.max(1, Math.ceil(R.length / 7)); m.i = clamp(m.i, 0, n - 1);
    R.slice(m.i * 7, m.i * 7 + 7).forEach(([ic, a, b], i) => { const y = 64 + i * 19; icon(g, ic, 18, y); text(g, a, 40, y + 2, 'w'); text(g, b, 302, y + 4, 'd', 9, 2); }); if (!R.length) text(g, '아직 가진 물건이 없습니다', 160, 120, 'd', 11, 1); pager(g, m, m.i, n, 113, 202);
  }
  else if (m.tab === 4) { const t = view.touch && !view.keys; const r = [['move', '이동'], ['atk', '공격 · 말하기 (연속 3타)'], G.player?.lis ? ['heavy', '질풍 찌르기 (회피 직후엔 세 번)'] : know('heavy') && ['heavy', '상단베기 (길게 누르면 더 세게)'], know('dodge') && ['dodge', '회피'], ['jump', '점프'], know('guard') && ['guard', '방어 (맞는 순간 누르면 받아치기)'], H.spin ? ['skill', isMage() ? '마법 1 · 2 · 3 · 4' : '기술 1 · 2 · 3'] : G.player?.lis ? ['skill', '루루의 마력탄 (마나 소모)'] : know('body') && ['skill', '신체 강화 (마나 소모)'], ['item', `회복약 (한 번 마시면 ${POTCD / 1000}초 뒤에)`], ['quest', '퀘스트 창']].filter(Boolean); r.forEach(([k, s], i) => { const y = 42 + i * 21; nine(g, 'slot', 18, y - 4, 74, 21); text(g, keyName(k).replace(' 버튼', ''), 55, y - 2, 'y', 11, 1); text(g, s, 102, y - 2, 'w'); }); }
  else if (m.tab === 5) { for (let i = 0; i < 4; i++) { if (i) hot(18, 40 + i * 40, 284, 38, () => { m.i = i - 1; m.act = i; }); drawSlot(g, i, 18, 40 + i * 40, 284, i && m.i === i - 1); } text(g, m.msg && G.t - m.mt < 4000 ? m.msg : saveBlocked() ? '브라우저가 저장을 막고 있습니다' : '불러오면 저장한 장면의 처음부터 이어집니다', 160, 207, m.msg && G.t - m.mt < 4000 ? 'y' : 'd', 9, 1); if (m.sv) drawAsk(g, SLOTN[m.sv] + ' 칸에 기록이 있습니다.', '지금 기록으로 덮어쓸까요?', '덮어쓴다', '그만둔다', m.ci, m); }
  else optL().forEach(([n, v, d, act], i, L) => { const st = L.length > 7 ? 23 : 26, y = (st < 26 ? 43 : 46) + i * st, num = typeof v() === 'number'; hot(24, y - 1, 272, st, (x, _, sl) => { if (!sl) m.i = i; if (act) { if (sl) return; AU.ui('ok'); act(); } else if (num) { if (x < 176) return; const q = clamp(Math.round((x - 188) / 8), 0, 10); if (q !== v()) { d(q - v()); m.i = i; AU.ui('move'); } } else { d(1); AU.ui('move'); } }, num); nine(g, i === m.i ? 'slot_on' : 'slot', 24, y, 272, st - 2); text(g, n, 40, y + (st < 26 ? 2 : 3), i === m.i ? 'y' : 'w'); const s = v(); if (typeof s === 'number') { for (let q = 0; q < 10; q++) { g.fillStyle = q < s ? '#e4ac3c' : '#3e3654'; g.fillRect(190 + q * 8, y + (st < 26 ? 7 : 8), 6, 8); } } else if (s) text(g, s, 268, y + (st < 26 ? 2 : 3), 'w', 11, 2); });
  g.restore();
}
// ── 타이틀
const TT = { i: 0, t: 0, conf: 0, nm: null };
function toTitle() { RUN++; liveMark(0); BT = null; RE = null; G.veil = 0; G.controls = false; G.skip = false; endTalk(); G.card = G.caption = G.choice = G.dmenu = G.gauge = G.count = null; G.roam = null; G.bridge = 0; G.timer = null; G.boss = null; G.obj = G.hint = null; G.bounds = null; G.scene = null; G.actors = []; G.player = null; G.fx = []; G.cam.zoom = 1; G.gray = 0; toasts.length = 0; G.mode = 'title'; G.fade = 1; G.fadeC = '#120e1c'; TT.t = 0; TT.i = 0; TT.sel = TT.ld = TT.conf = TT.sp = 0; TT.roll = null; nameOff(); AU.play('title'); flush(); G.titleFade = 1; need(['bg/far_night.png']); }
function titleItems() { const s = newest(), r = []; if (s) r.push(['이어하기', 'cont'], ['불러오기', 'load']); r.push(['스핀오프', 'spin', cleared() ? 0 : 1]); r.push(['처음부터', 'new']); if (SAVES.some(k => slotInfo(k)?.best > 0)) r.push(['장 선택', 'sel']); return r; }
// 알림창: 스핀오프가 잠겨 있을 때와 처음 열렸을 때
const TNOTE = { lock: ['아직 열리지 않았습니다', '스핀오프 ‘길 위의 아이’는 본편 ‘기억되지 않는 이름’을 끝까지 클리어하면 시작할 수 있습니다.', '본편을 먼저 즐겨 주세요.'], open: ['스핀오프가 열렸습니다!', '‘길 위의 아이’는 이름 모를 기사가 구해 준 소년, 테오 하르벨의 이야기입니다. 졸업한 뒤에는 대장장이, 왕궁 관리, 상인, 한 나라의 왕까지 원하는 삶을 골라 살아갈 수 있습니다.', '저장 칸은 본편과 별도로 세 칸입니다. 타이틀의 스핀오프에서 시작하세요.'] };
function noteTick() { tapZones(); if (hit('atk') || hit('ok') || hit('menu') || hit('dodge')) TT.nk = 1; if (TT.nk && TT.t > 700) { if (TT.nt === 'open') { opt.spn = 1; store('ark.opt', opt); } TT.nt = null; AU.ui('ok'); } TT.nk = 0; }
function drawNote(g) { const [a, b, c] = TNOTE[TT.nt], L = wrap(b, 232), M = wrap(c, 232), h = 78 + (L.length + M.length) * 15, y = 120 - (h >> 1); ZN = []; g.globalAlpha = .7; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; nine(g, 'win', 28, y, 264, h); icon(g, TT.nt === 'lock' ? 'lock' : 'map', 152, y + 8); text(g, a, 160, y + 27, 'y', 11, 1); L.forEach((s, i) => text(g, s, 160, y + 45 + i * 15, 'w', 11, 1)); M.forEach((s, i) => text(g, s, 160, y + 48 + (L.length + i) * 15, 'b', 11, 1)); btn(g, '확인', 120, y + h - 27, 80, 22, () => { TT.nk = 1; }, { on: 1 }); }
const cleared = () => SAVES.some(k => slotInfo(k)?.done >= MAINN || slotInfo(k)?.spin);
// ── 스핀오프: 칸을 고르고, 타고난 능력을 정한 뒤 시작한다
// ── 이름 정하기: 보이지 않는 입력칸을 이름표 그림 위에 겹쳐 두고, 글자는 그림 글꼴로 그린다
let NMI = null; const nmClean = s => [...s.normalize('NFC')].filter(c => /[가-힣A-Za-z0-9]/.test(c) && FM[11].m.has(c)).slice(0, 6).join('');
function nameOn(max = 6, sp = 0) {
  TT.nm = ''; TT.ri = 0; TT.act = 0; if (view.touch) { KBD = kbNew(max, sp); return; } if (!NMI) { const e = NMI = document.createElement('input'); Object.assign(e, { type: 'text', maxLength: 8, autocomplete: 'off', spellcheck: false, enterKeyHint: 'done' }); e.setAttribute('autocapitalize', 'off'); e.setAttribute('aria-label', '이름'); e.style.cssText = 'position:fixed;z-index:9;opacity:.01;border:0;padding:0;margin:0;background:transparent;color:transparent;caret-color:transparent;font-size:16px;outline:none;touch-action:auto;-webkit-user-select:text;user-select:text;transform-origin:0 0';
    for (const n of ['keydown', 'keyup']) e.addEventListener(n, v => { v.stopPropagation(); if (n === 'keydown' && !v.isComposing) { if (v.key === 'Enter') { e.blur(); TT.act = 1; } if (v.key === 'Escape') TT.act = 2; } }); e.addEventListener('input', () => { TT.nm = e.value; }); e.addEventListener('blur', () => scrollTo(0, 0)); }
  NMI.value = ''; document.body.appendChild(NMI); namePos(); NMI.focus();
}
function nameOff() { TT.nm = null; KBD = null; if (NMI) { NMI.blur(); NMI.remove(); } }
function namePos() { if (KBD) return; const q = view.k / view.dpr, x = (view.gx + 80) * q, y = (view.gy + 70) * q, s = NMI.style; s.width = 160 * q + 'px'; s.height = 30 * q + 'px'; if (view.rot) { s.left = innerWidth - y + 'px'; s.top = x + 'px'; s.transform = 'rotate(90deg)'; } else { s.left = x + 'px'; s.top = y + 'px'; s.transform = 'none'; } }
function nameTick() {
  tapZones(); namePos(); if (!view.touch && document.hasFocus() && document.activeElement !== NMI) NMI.focus(); if (hit('left') || hit('right')) { TT.ri ^= 1; AU.ui('move'); } let g = TT.act; TT.act = 0; if (hit('ok') || !KBD && hit('atk')) g = TT.ri + 1; if (hit('menu') || !KBD && hit('dodge')) g = 2;
  if (g === 1) { TT.nm = nmClean(TT.nm); AU.ui('level'); spinStart(TT.si); } else if (g === 2) { nameOff(); AU.ui('no'); }
}
function drawName(g) {
  if (KBD) { ZN = []; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); drawKbd(g, '이름을 정하세요', '테오'); btn(g, '뒤로', 6, 26, 32, 24, () => { TT.act = 2; }); return; }
  const s = nmClean(TT.nm), on = document.activeElement === NMI; nine(g, 'win', 40, 36, 240, 98); text(g, '이름을 정하세요', 160, 46, 'g', 11, 1); nine(g, on ? 'slot_on' : 'slot', 80, 70, 160, 30); text(g, s || '테오', 160, 77, s ? 'w' : 'd', 11, 1); if (on && (TT.t / 450 | 0) % 2) { g.fillStyle = '#f8dc74'; g.fillRect(162 + (textW(s || '') >> 1), 77, 1, 14); } text(g, on ? '한글이나 영어로 여섯 글자까지' : '이름 칸을 누르면 바꿀 수 있습니다', 160, 108, 'd', 9, 1);
  btn(g, '이 이름으로 시작한다', 60, 144, 136, 28, () => { TT.act = 1; }, { on: TT.ri === 0 }); btn(g, '뒤로', 202, 144, 58, 28, () => { TT.act = 2; }, { on: TT.ri === 1 });
}
const PSL = ['ark.p1', 'ark.p2', 'ark.p3'];
function spinStart(i) { H = spinHero(); H.slot = i + 1; H.st = { ...TT.roll }; H.sp.nm = TT.nm.trim() || '테오'; nameOff(); TT.sp = 0; TT.roll = null; startGame(); }
function spinPick(i) { TT.si = i; if (slotInfo(PSL[i])) { TT.conf = 2; TT.ci = 0; AU.ui('ok'); } else { TT.roll = rollStat(); TT.ri = 0; AU.ui('ok'); } }
function spinTick() {
  if (TT.roll && TT.nm !== null) return nameTick();
  if (TT.roll) { tapZones(); if (hit('left') || hit('right') || hit('up') || hit('down')) { TT.ri ^= 1; AU.ui('move'); } if (hit('menu') || hit('dodge')) { TT.roll = null; AU.ui('no'); return; } let g = TT.act; TT.act = 0; if (hit('atk') || hit('ok')) g = TT.ri + 1; if (g === 1) { AU.ui('ok'); nameOn(); } else if (g === 2) { TT.roll = rollStat(); TT.ri = 1; AU.ui('up'); } else if (g === 3) { TT.roll = null; AU.ui('no'); } return; }
  tapZones(); if (hit('up')) { TT.si = (TT.si + 2) % 3; AU.ui('move'); } if (hit('down')) { TT.si = (TT.si + 1) % 3; AU.ui('move'); } if (hit('menu') || hit('dodge')) TT.act = 9; let g = TT.act; TT.act = 0; if (hit('atk') || hit('ok')) g = TT.si + 1; if (g === 9) { TT.sp = 0; AU.ui('no'); } else if (g) spinPick(g - 1);
}
function drawSpin(g) {
  ZN = []; g.globalAlpha = .84; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; text(g, '스핀오프 · 길 위의 아이', 160, 14, 'y', 11, 1);
  if (TT.roll && TT.nm !== null) return drawName(g);
  if (TT.roll) { nine(g, 'win', 40, 36, 240, 160); text(g, '타고난 능력', 160, 44, 'g', 11, 1); Object.keys(ST).forEach((k, i) => { const y = 66 + i * 20, v = TT.roll[k], [a, b] = SPR[k]; icon(g, k, 56, y - 2); text(g, ST[k][0], 78, y, 'w'); for (let q = 0; q < b; q++) { g.fillStyle = q < v ? v >= b - 1 ? '#f8dc74' : '#78bce4' : '#3e3654'; g.fillRect(156 + q * 8, y + 4, 6, 7); } text(g, v, 262, y, v >= b - 1 ? 'y' : 'w', 11, 2); }); btn(g, '이 아이로 시작한다', 40, 204, 118, 28, () => { TT.act = 1; }, { on: TT.ri === 0 }); btn(g, '다시 정한다', 162, 204, 72, 28, () => { TT.act = 2; }, { on: TT.ri === 1 }); btn(g, '뒤로', 238, 204, 42, 28, () => { TT.act = 3; }); return; }
  text(g, '저장할 칸을 고르세요', 160, 32, 'd', 9, 1); PSL.forEach((k, i) => { const y = 50 + i * 48, p = slotInfo(k), z = hot(18, y - 1, 284, 47, () => { TT.si = i; TT.act = i + 1; }); nine(g, TT.si === i || z ? 'slot_on' : 'slot', 18, y, 284, 44); text(g, '칸 ' + (i + 1), 34, y + 14, TT.si === i ? 'y' : 'd'); if (!p) { text(g, '새로 시작한다', 84, y + 14, 'w'); return; } const ic = GEAR[p.wk]?.ic; if (ic) icon(g, ic, 268, y + 6); text(g, fit(`${chNo(p.ch)} ${CHAPTERS[p.ch]?.name || ''}`, 176), 84, y + 7, 'w'); text(g, `${p.nm || '테오'} · ${when(p.d)}`, 84, y + 24, 'd', 9); text(g, `Lv ${p.lv} · ${RKN[p.rk || 0]}급`, 286, y + 24, 'y', 9, 2); }); btn(g, '돌아가기', 110, 202, 100, 28, () => { TT.act = 9; });
}
const bestSave = () => SAVES.filter(k => slotInfo(k) && !slotInfo(k).spin).sort((a, b) => slotInfo(b).best - slotInfo(a).best || slotInfo(b).d - slotInfo(a).d)[0];
function titleTick(dt) {
  if (inp.swipe) { if (TT.sel) { const n = (slotInfo(bestSave())?.best || 0) + 1, q = Math.floor(TT.c / 6) + (inp.swipe[1] || inp.swipe[0]); if (q >= 0 && q * 6 < n) { TT.c = q * 6; AU.ui('move'); } } inp.swipe = null; }
  TT.t += dt; G.fade = Math.max(0, 1 - TT.t / 900); if (TT.t < 500) { flush(); return; }
  if (TT.ld) {
    let go = -1; if (hit('up')) { TT.li = (TT.li + 3) % 4; AU.ui('move'); } if (hit('down')) { TT.li = (TT.li + 1) % 4; AU.ui('move'); } for (const [x, y] of inp.taps.splice(0)) { const i = Math.floor((y - 38) / 40); if (i >= 0 && i < 4 && x > 18 && x < 302) go = TT.li = i; else if (y > 202) { TT.ld = 0; AU.ui('no'); return; } }
    if (hit('menu') || hit('dodge')) { TT.ld = 0; AU.ui('no'); return; } if (hit('atk') || hit('ok')) go = TT.li; if (go >= 0) { if (!slotInfo(SAVES[go])) return AU.ui('no'); AU.ui('ok'); loadGame(SAVES[go]); startGame(); } return;
  }
  if (TT.sel) { const best = slotInfo(bestSave())?.best || 0; const n = best + 1; const pg = 6; if (hit('up')) { TT.c = (TT.c + n - 1) % n; AU.ui('move'); } if (hit('down')) { TT.c = (TT.c + 1) % n; AU.ui('move'); } const p0 = Math.floor(TT.c / pg) * pg; let go = -1; for (const [x, y] of inp.taps.splice(0)) { for (let i = 0; i < pg; i++) if (p0 + i < n && x > 50 && x < 270 && y >= 38 + i * 27 && y < 65 + i * 27) go = p0 + i; if (y > 203) { if (x < 112 && p0 > 0) { TT.c = p0 - pg; AU.ui('move'); } else if (x > 208 && p0 + pg < n) { TT.c = p0 + pg; AU.ui('move'); } else if (x >= 112 && x <= 208) { TT.sel = 0; AU.ui('no'); return; } } if (y < 34) { TT.sel = 0; AU.ui('no'); return; } } if (hit('menu') || hit('dodge')) { TT.sel = 0; AU.ui('no'); return; } if (hit('atk') || hit('ok')) go = TT.c; if (go >= 0) { AU.ui('ok'); loadGame(bestSave()); PEND = null; const sn = H.snap?.[go]; if (sn) { const b = H.best, s = H.snap; const o = JSON.parse(sn); delete o.pad; Object.assign(H, o); H.q = o.q || {}; H.v = 3; H.best = b; H.snap = s; H.cv = 5; } H.ch = go; H.sc = 0; startGame(); } return; }
  if (TT.conf > 1) { const r = askTick(TT); if (r < 0) return; if (TT.conf === 2) { if (r === 0) { TT.conf = TT.sp = 0; loadGame(PSL[TT.si]); H.slot = TT.si + 1; startGame(); } else { TT.conf = 3; TT.ci = 1; AU.ui('move'); } } else { TT.conf = 0; if (r === 0) { TT.roll = rollStat(); TT.ri = 0; AU.ui('ok'); } else AU.ui('no'); } return; }
  if (!TT.nt && !TT.sp && !TT.conf && !opt.spn && cleared()) TT.nt = 'open'; if (TT.nt) return noteTick(); if (TT.sp) return spinTick();
  if (TT.conf) { const r = askTick(TT); if (r === 0) { AU.ui('ok'); H = newHero(); startGame(); } if (r >= 0) TT.conf = 0; return; }
  const it = titleItems(), n = it.length, TP = n > 4 ? 20 : 25; TT.i = Math.min(TT.i, n - 1); if (hit('up')) { TT.i = (TT.i + n - 1) % n; AU.ui('move'); } if (hit('down')) { TT.i = (TT.i + 1) % n; AU.ui('move'); } let go = -1; for (const [x, y] of inp.taps.splice(0)) for (let i = 0; i < n; i++) if (x > 80 && x < 240 && y >= 135 + i * TP && y < 135 + TP + i * TP) go = TT.i = i; if (hit('atk') || hit('ok')) go = TT.i;
  if (go >= 0) { AU.ui('ok'); const k = it[go][1]; if (k === 'cont') { loadGame(newest()); startGame(); } else if (k === 'spin' && it[go][2]) { TT.nt = 'lock'; AU.ui('no'); } else if (k === 'spin') { TT.sp = 1; TT.roll = null; TT.act = 0; TT.si = Math.max(0, PSL.indexOf(PSL.filter(slotInfo).sort((a, b) => slotInfo(b).d - slotInfo(a).d)[0])); } else if (k === 'load') { TT.ld = 1; TT.li = Math.min(3, Math.max(0, SAVES.indexOf(newest()))); } else if (k === 'new') { if (slotInfo('ark.save')) { TT.conf = 1; TT.ci = 1; } else { H = newHero(); startGame(); } } else { TT.sel = 1; TT.c = slotInfo(bestSave())?.ch || 0; } }
}
function drawTitle() {
  const w = W; w.fillStyle = '#18204c'; w.fillRect(0, 0, VW, VH); const f = IMG['bg/far_night.png']; if (f) { const o = (TT.t / 60 | 0) % 480; w.drawImage(f, 0, 0, 480, 100, -o, 108, 480, 132); w.fillStyle = '#120e1c'; w.fillRect(0, 0, 320, 112); w.drawImage(f, 0, 0, 480, 132, -o, 108, 480, 132); if (480 - o < VW) w.drawImage(f, 480 - o, 108); }
  for (let i = 0; i < 70; i++) { const x = (i * 97) % 320, y = (i * 53) % 112; if ((i * 7 + (TT.t / 300 | 0)) % 11) { w.fillStyle = i % 5 ? '#544c6c' : '#b4e4f4'; w.fillRect(x, y, 1, 1); } }
  spr(w, 'ui/emblem.png', 40, -44); spr(w, 'ui/sword.png', 145, -88); const L = UIDATA.ui.logo; spr(w, 'ui/logo.png', 160 - L.w / 2, 28); const s = UIDATA.ui.subtitle; spr(w, 'ui/subtitle.png', 160 - s.w / 2, 98); spr(w, 'ui/rule.png', 100, 124);
}
function drawTitleUI() {
  const g = U; g.clearRect(0, 0, view.sw, view.sh); g.save(); g.translate(view.gx, view.gy);
  if (TT.ld) { g.globalAlpha = .8; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; text(g, '불러오기', 160, 16, 'y', 11, 1); for (let i = 0; i < 4; i++) drawSlot(g, i, 18, 40 + i * 40, 284, TT.li === i); nine(g, 'slot', 110, 205, 100, 26); text(g, '돌아가기', 160, 210, 'g', 11, 1); }
  else if (TT.sel) { g.globalAlpha = .8; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; const n = (slotInfo(bestSave())?.best || 0) + 1, p0 = Math.floor(TT.c / 6) * 6; text(g, '장 선택', 160, 14, 'y', 11, 1); for (let i = 0; i < 6 && p0 + i < n; i++) { const c = CHAPTERS[p0 + i], on = p0 + i === TT.c; nine(g, on ? 'slot_on' : 'slot', 50, 40 + i * 27, 220, 24); text(g, chNo(p0 + i), 65, 43 + i * 27, on ? 'y' : 'd'); text(g, fit(c.name, 144), 112, 43 + i * 27, 'w'); } if (p0 > 0) { nine(g, 'slot', 50, 206, 60, 26); text(g, '이전', 80, 211, 'w', 11, 1); } if (p0 + 6 < n) { nine(g, 'slot', 210, 206, 60, 26); text(g, '다음', 240, 211, 'w', 11, 1); } nine(g, 'slot', 114, 206, 92, 26); text(g, '돌아가기', 160, 211, 'g', 11, 1); }
  else if (TT.sp) { drawSpin(g); if (TT.conf > 1) { g.globalAlpha = .6; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; const p = slotInfo(PSL[TT.si]); if (TT.conf === 2) drawAsk(g, `칸 ${TT.si + 1} · Lv ${p?.lv}`, '이어서 할까요, 처음부터 할까요?', '이어서 한다', '처음부터', TT.ci, TT); else drawAsk(g, `칸 ${TT.si + 1}의 기록이 사라집니다.`, '정말 처음부터 시작할까요?', '시작한다', '그만둔다', TT.ci, TT); } }
  else if (TT.conf) drawAsk(g, '자동 저장은 새 이야기로 바뀝니다.', '저장 1~3은 그대로 남습니다.', '시작한다', '그만둔다', TT.ci, TT);
  else titleItems().forEach(([s, , lk], i, L) => { const TP = L.length > 4 ? 20 : 25; nine(g, TT.i === i ? 'slot_on' : 'slot', 92, 136 + i * TP, 136, Math.min(24, TP)); text(g, s, 160, (TP < 25 ? 137 : 139) + i * TP, lk ? 'd' : TT.i === i ? 'y' : 'w', 11, 1); if (lk) icon(g, 'lock', 98, (TP < 25 ? 137 : 140) + i * TP); });
  if (TT.nt) drawNote(g); if (saveBlocked() && !TT.sel && !TT.ld && !TT.conf) text(g, '이 브라우저에서는 기록이 저장되지 않습니다', 160, 6, 'y', 9, 1);
  g.restore();
}
