'use strict';
// ───────── 화면: 도트 격자 320×240 을 정수 배로 확대한다 (640×480 = 2배) ─────────
const VW = 320, VH = 240;
const cvs = document.getElementById('screen'), dev = cvs.getContext('2d');
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
const [worldC, W] = mk(VW, VH);          // 게임 세계
const [litC, LIT] = mk(VW, VH);          // 조명
let [backC, B] = mk(VW, VH), [uiC, U] = mk(VW, VH); // 바깥 테두리 / UI
const view = { k: 2, sw: VW, sh: VH, gx: 0, gy: 0, rot: false, cw: 0, ch: 0, dpr: 1, touch: false };
// 저장은 localStorage와 IndexedDB 두 곳에 한다. 한쪽이 막히거나 지워져도 다른 쪽에서 되살린다
var RE = null; // 저장 지점까지 되짚는 중인지
var KV = { mem: {}, sum: {}, ls: true, db: null };
function load(k) { let s = null; try { s = localStorage.getItem(k); } catch (e) { KV.ls = false; } try { return JSON.parse(s ?? KV.mem[k] ?? null); } catch (e) { return null; } }
function store(k, v) { const s = JSON.stringify(v); KV.mem[k] = s; delete KV.sum[k]; try { localStorage.setItem(k, s); KV.ls = true; } catch (e) { KV.ls = false; try { localStorage.removeItem(k); } catch (_) { } } try { KV.db?.transaction('kv', 'readwrite').objectStore('kv').put(s, k); } catch (e) { KV.db = null; } }
const SAVES = ['ark.save', 'ark.s1', 'ark.s2', 'ark.s3', 'ark.p1', 'ark.p2', 'ark.p3'];
// 저장 칸에 보여 줄 요약. 화면을 그릴 때마다 전체 기록을 풀지 않도록 기억해 둔다
function slotInfo(k) { if (!(k in KV.sum)) { const s = load(k); KV.sum[k] = s?.h ? { d: s.d || 0, ch: s.h.ch, lv: s.h.lv, best: s.h.spin ? -1 : s.h.best || 0, done: s.h.done, spin: s.h.spin, rk: s.h.sp?.rk, nm: s.h.sp?.nm, wk: s.h.gear?.on?.w } : null; } return KV.sum[k]; }
const newest = () => SAVES.filter(slotInfo).sort((a, b) => slotInfo(b).d - slotInfo(a).d)[0];
const saveBlocked = () => !KV.ls && !KV.db;
const opt = Object.assign({ fill: 0, bgm: 7, sfx: 8, shake: 1, vib: 1, spd: 1 }, load('ark.opt') || {});
// 시작할 때 두 저장소를 맞춘다. 더 나중에 저장된 쪽이 이긴다
function syncSaves() {
  return new Promise(ok => {
    let end = 0; const fin = () => { if (!end) { end = 1; ok(); } }; setTimeout(fin, 1500); try { localStorage.setItem('ark.t', '1'); localStorage.removeItem('ark.t'); } catch (e) { KV.ls = false; }
    try {
      const r = indexedDB.open('ark', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onerror = fin; r.onsuccess = () => {
        const db = r.result, got = {}, t = db.transaction('kv').objectStore('kv'); let n = 0; const keys = [...SAVES, 'ark.opt']; for (const k of keys) { const q = t.get(k); q.onsuccess = q.onerror = () => { got[k] = q.result; if (++n < keys.length) return; if (end) { KV.db = db; return; } for (const k of keys) { const a = load(k), b = got[k] ? JSON.parse(got[k]) : null; if (b && (!a || (b.d || 0) > (a.d || 0))) { KV.mem[k] = got[k]; try { localStorage.setItem(k, got[k]); } catch (e) { KV.ls = false; } } KV.sum = {}; } KV.db = db; for (const k of keys) { const a = load(k); if (a) store(k, a); } const o = load('ark.opt'); if (o) Object.assign(opt, o); fin(); }; }
      };
    } catch (e) { fin(); }
  });
}
view.touch = matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search);
function resize() {
  const iw = innerWidth, ih = innerHeight; view.dpr = window.devicePixelRatio || 1;
  view.rot = view.touch && ih > iw;                         // 세로로 들어도 항상 가로 화면
  const w = view.rot ? ih : iw, h = view.rot ? iw : ih;
  view.cw = Math.round(w * view.dpr); view.ch = Math.round(h * view.dpr);
  cvs.width = view.cw; cvs.height = view.ch; cvs.style.width = w + 'px'; cvs.style.height = h + 'px';
  cvs.style.transform = view.rot ? `translate(${iw}px,0) rotate(90deg)` : 'none';
  const f = Math.min(view.cw / VW, view.ch / VH);
  view.k = opt.fill ? f : Math.max(1, Math.floor(f));
  view.sw = Math.max(VW, Math.ceil(view.cw / view.k)); view.sh = Math.max(VH, Math.ceil(view.ch / view.k));
  view.gx = (view.sw - VW) >> 1; view.gy = (view.sh - VH) >> 1;
  for (const c of [backC, uiC]) { c.width = view.sw; c.height = view.sh; }
  B.imageSmoothingEnabled = U.imageSmoothingEnabled = dev.imageSmoothingEnabled = false;
  view.dirty = true; layoutTouch();
}
// ───────── 이미지 ─────────
const IMG = {}, loading = {}; let GEN = 0;
function img(p) {
  if (IMG[p] && !IMG[p].bad) { IMG[p].gen = GEN; return Promise.resolve(IMG[p]); }
  return loading[p] || (loading[p] = new Promise(r => {
    const i = new Image(); let n = 0;
    i.onload = () => { i.gen = GEN; i.p = p; IMG[p] = i; delete loading[p]; r(i); };
    const url = 'assets/' + p + '?v=' + (FILEVER[p] || 0);
    const spare = Object.values(FONTDATA).find(f => f.img === p); // 글자 그림을 못 받으면 예비본
    i.onerror = () => { if (n++ < 3) setTimeout(() => { i.src = url + '&r=' + n; }, 400 * n); else if (spare && n < 5) i.src = spare.src; else { delete loading[p]; const [c] = mk(16, 16); c.bad = 1; r(IMG[p] ||= c); } };
    i.src = url;
  }));
}
const need = a => Promise.all(a.map(img));
// 지나온 곳의 그림은 비운다. 휴대폰은 메모리가 모자라면 게임을 통째로 닫아 버린다
function sweep() {
  GEN++; for (const [k, c] of variants) if (!c.keep) { c.width = c.height = 0; variants.delete(k); }
  const L = []; let sum = 0; for (const p in IMG) { const i = IMG[p]; if (!/^(mon|char|face|bg)\//.test(p) || /tiles|\/w_/.test(p)) continue; const b = i.width * i.height * 4; sum += b; if (GEN - (i.gen || 0) > 3) L.push([i.gen || 0, b, p]); }
  L.sort((a, b) => a[0] - b[0]); for (const [, b, p] of L) { if (sum < 7e7) break; sum -= b; delete IMG[p]; }
}
const variants = new Map();
function tinted(im, col) { // 단색 실루엣(피격 플래시 등)
  const key = im.src + col; let c = variants.get(key); if (c) return c;
  const [cv, g] = mk(im.width, im.height); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, im.width, im.height); cv.keep = im.width * im.height < 9e5 && /font/.test(im.p || ''); variants.set(key, cv); return cv;
}
// ───────── 글자 (비트맵 글꼴 이미지) ─────────
const FM = {}; for (const s in FONTDATA) { const f = FONTDATA[s], m = new Map(); [...f.chars].forEach((c, i) => m.set(c, i)); FM[s] = { f, m }; }
const COL = { w: '#f8f4ec', g: '#e4ac3c', y: '#f8dc74', d: '#9490a8', r: '#e88860', b: '#78bce4', k: '#120e1c', n: '#a8b860', br: '#5a3a30' };
// 스핀오프 주인공의 이름. 받침이 있으면 뒤에 붙은 조사도 바꾼다
const JOSA = { 는: '은', 가: '이', 를: '을', 와: '과', 야: '아', 냐: '이냐', 라: '이라', 랑: '이랑', 다: '이다' }, nmT = s => { s = String(s); if (!s.includes('\ue000')) return s; const n = H?.sp?.nm || '테오', c = n.charCodeAt(n.length - 1), b = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28; return s.replace(/\ue000([는가를와야냐라랑다](?![가-힣]))?/g, (_, j) => n + (j ? b ? JOSA[j] : j : '')); };
function textW(s, sz = 11) { s = nmT(s); const { f, m } = FM[sz]; let w = 0; for (const c of s) { const i = m.get(c); w += i === undefined ? 6 : f.adv[i]; } return w; }
function text(g, s, x, y, col = 'w', sz = 11, al = 0, sh = 1) {
  const { f, m } = FM[sz], im = IMG[f.img]; if (!im) return; s = nmT(s);
  if (al) x -= al === 1 ? textW(s, sz) >> 1 : textW(s, sz); x = Math.round(x); y = Math.round(y);
  const run = (c0, dx, dy) => { const t = tinted(im, c0); let q = x + dx; for (const c of s) { const i = m.get(c); if (i === undefined) { q += 6; continue; } g.drawImage(t, (i % f.cols) * f.w, (i / f.cols | 0) * f.h, f.w, f.h, q, y + dy, f.w, f.h); q += f.adv[i]; } };
  if (sh) { run(COL.k, 1, 1); run(COL.k, 0, 1); } run(COL[col] || col, 0, 0);
}
const fit = (s, w, sz = 11) => { s = nmT(s); if (textW(s, sz) <= w) return s; while (s && textW(s + '…', sz) > w) s = s.slice(0, -1); return s.trimEnd() + '…'; };
function wrap(s, w, sz = 11) {
  const out = []; for (const para of nmT(s).split('\n')) {
    let l = ''; for (const word of para.split(/(?<= )/)) {
      if (textW((l + word).trimEnd(), sz) <= w) { l += word; continue; }
      if (l.trim()) out.push(l.trimEnd()); l = '';
      for (const c of word) { if (textW(l + c, sz) > w) { out.push(l); l = ''; } l += c; }
    } out.push(l.trimEnd());
  } return out;
}
function spr(g, p, x, y) { const i = IMG[p]; if (i) g.drawImage(i, Math.round(x), Math.round(y)); }
function icon(g, n, x, y) { const i = UIDATA.icons.indexOf(n), im = IMG['ui/icons.png']; if (im && i >= 0) g.drawImage(im, (i % 8) * 16, (i >> 3) * 16, 16, 16, Math.round(x), Math.round(y), 16, 16); }
function nine(g, n, x, y, w, h) {
  const im = IMG['ui/' + n + '.png'], c = UIDATA.ui[n].nine; if (!im) return; const a = im.width, b = im.height; x |= 0; y |= 0; w |= 0; h |= 0;
  const px = (sx, sy, sw, sh, dx, dy, dw, dh) => { for (let j = 0; j < dh; j += sh) for (let i = 0; i < dw; i += sw) { const u = Math.min(sw, dw - i), v = Math.min(sh, dh - j); g.drawImage(im, sx, sy, u, v, dx + i, dy + j, u, v); } };
  px(c, c, a - 2 * c, b - 2 * c, x + c, y + c, w - 2 * c, h - 2 * c); px(c, 0, a - 2 * c, c, x + c, y, w - 2 * c, c); px(c, b - c, a - 2 * c, c, x + c, y + h - c, w - 2 * c, c);
  px(0, c, c, b - 2 * c, x, y + c, c, h - 2 * c); px(a - c, c, c, b - 2 * c, x + w - c, y + c, c, h - 2 * c);
  g.drawImage(im, 0, 0, c, c, x, y, c, c); g.drawImage(im, a - c, 0, c, c, x + w - c, y, c, c); g.drawImage(im, 0, b - c, c, c, x, y + h - c, c, c); g.drawImage(im, a - c, b - c, c, c, x + w - c, y + h - c, c, c);
}
// ───────── 입력: 120ms 버퍼 ─────────
const BUF = 120;
const inp = { down: {}, at: {}, tap: null, taps: [], ptr: new Map() };
const KEY = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'atk', KeyZ: 'atk', KeyS: 'heavy', KeyX: 'heavy', Space: 'jump', KeyD: 'dodge', KeyC: 'dodge', ShiftLeft: 'dodge', KeyW: 'guard', KeyV: 'guard', KeyE: 'skill', KeyB: 'skill', KeyQ: 'item', KeyR: 'sk2', KeyF: 'sk3', Escape: 'menu', KeyM: 'menu', Tab: 'menu', KeyT: 'quest', KeyO: 'quest', Enter: 'ok' };
function press(a) { if (!inp.down[a]) { inp.at[a] = performance.now(); } inp.down[a] = 1; }
function release(a) { inp.down[a] = 0; }
function hit(a, w = BUF) { if (inp.at[a] && performance.now() - inp.at[a] < w) { inp.at[a] = 0; return true; } return false; }
function peek(a) { return !!(inp.at[a] && performance.now() - inp.at[a] < BUF); }
function flush() { inp.at = {}; inp.taps.length = 0; inp.swipe = null; if (inp.ui) inp.ui.used = inp.ui.drag = 1; }
addEventListener('keydown', e => { const a = KEY[e.code]; if (e.code === 'KeyF' && !e.repeat && !(inSpin() && G.mode === 'game')) { fullscreen(true); return; } if (a) { e.preventDefault(); if (!e.repeat) press(a); view.keys = 1; } wake(); });
addEventListener('keyup', e => { const a = KEY[e.code]; if (a) release(a); });
addEventListener('blur', () => { inp.down = {}; inp.ptr.clear(); inp.ui = null; });
const TB = []; // 터치 버튼
// 카메라 구멍과 둥근 모서리를 피할 만큼의 여백(도트 단위): 왼쪽, 오른쪽, 아래
let safeEl = null;
function safeArea() {
  if (view.rot) return [0, 0, 0]; if (!safeEl) { safeEl = document.createElement('div'); safeEl.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:0 env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.appendChild(safeEl); }
  const c = getComputedStyle(safeEl), q = v => Math.ceil((parseFloat(v) || 0) * view.dpr / view.k), T = window.__inset; return T ? T.map(v => q(v)) : [q(c.paddingLeft), q(c.paddingRight), q(c.paddingBottom)];
}
function layoutTouch() {
  TB.length = 0; const s = view, R = s.sw, H = s.sh; const wide = (s.sw - VW) / 2;
  const [sl, sr, sb] = safeArea(), rx = Math.min(wide >= 120 ? R - 8 : R - 4, R - sr - 2), by = H - Math.max(H > 262 ? 14 : 6, sb);
  view.pad = { x: Math.max(wide >= 100 ? Math.max(4, (wide - 96) >> 1) : 4, sl ? sl + 2 : 0), y: by - 100, r: 48 };
  const add = (n, x, y, z) => TB.push({ n, x: x | 0, y: y | 0, z });
  add('atk', rx - 58, by - 58, 52); add('heavy', rx - 104, by - 44, 40); add('dodge', rx - 50, by - 104, 40); add('guard', rx - 96, by - 90, 40);
  add('jump', rx - 142, by - 38, 34); add('skill', rx - 136, by - 78, 34); if (inSpin()) { add('sk2', rx - 134, by - 114, 34); add('sk3', rx - 172, by - 72, 34); } add('item', rx - 84, by - 122, 28); add('menu', R - 34 - Math.max(0, sr - 4), 6, 28); add('quest', R - 66 - Math.max(0, sr - 4), 6, 28);
  // 설정에서 옮긴 만큼 자리를 바꾼다. 화면 크기가 달라져도 밖으로 나가지 않는다
  const M = opt.pad || {}, mv = (o, n, z) => { o.x0 = o.x; o.y0 = o.y; const q = M[n]; if (q) { o.x = clamp(o.x + q[0], 0, R - z) | 0; o.y = clamp(o.y + q[1], 0, H - z) | 0; } }; mv(view.pad, 'pad', 96); for (const b of TB) if (b.n !== 'menu' && b.n !== 'quest') mv(b, b.n, b.z);
}
function toArt(cx, cy) { let x = cx, y = cy; if (view.rot) { x = cy; y = innerWidth - cx; } return [x * view.dpr / view.k, y * view.dpr / view.k]; }
function ptrUpdate() {
  const want = {}; view.dir = 0;
  for (const p of inp.ptr.values()) {
    if (p.role === 'pad') { const dx = p.x - (view.pad.x + 48), dy = p.y - (view.pad.y + 48), d = Math.hypot(dx, dy); if (d > 9) { if (Math.abs(dx) > d * .38) want[dx < 0 ? 'left' : 'right'] = 1; if (Math.abs(dy) > d * .38) want[dy < 0 ? 'up' : 'down'] = 1; } }
    else if (p.role) want[p.role] = 1;
  }
  for (const a of ['left', 'right', 'up', 'down', 'atk', 'heavy', 'dodge', 'guard', 'jump', 'skill', 'sk2', 'sk3', 'item', 'menu', 'quest']) { if (want[a] && !inp.tdown?.[a]) press(a); if (!want[a] && inp.tdown?.[a]) release(a); } inp.tdown = want;
}
// 창이 떠 있는 동안에는 화면 전체가 창의 것이다. 뒤에 있는 방향 패드와 버튼은 눌리지 않는다
let SG = null, FGM = null, KBD = null, ASKT = null;
const modal = () => MENU.on || G.choice || G.dmenu || G.mode === 'title' || FGM || ASKT;
function uiMove(p) { if (!p.drag && Math.hypot(p.x - p.x0, p.y - p.y0) > 11) p.drag = 1; }
function uiUp(p, ok) { if (inp.ui === p) inp.ui = null; if (!ok || p.dn || !modal()) return; if (!p.drag) inp.taps.push([p.x0 - view.gx, p.y0 - view.gy]); else if (!p.used && !p.slide) { const dx = p.x - p.x0, dy = p.y - p.y0; if (Math.max(Math.abs(dx), Math.abs(dy)) > 22) inp.swipe = Math.abs(dy) > Math.abs(dx) ? [0, dy < 0 ? 1 : -1] : [dx < 0 ? 1 : -1, 0]; } }
// 화면을 그릴 때 누를 수 있는 자리를 함께 적어 둔다. 보이는 모양과 눌리는 자리가 항상 같다
let ZN = []; const hot = (x, y, w, h, f, drag) => { ZN.push({ x, y, w, h, f, drag }); const u = inp.ui; if (!u || u.drag) return false; const X = u.x - view.gx, Y = u.y - view.gy; return X >= x && X < x + w && Y >= y && Y < y + h; };
function zoneAt(x, y) { let b = null, bd = 6; for (let i = ZN.length - 1; i >= 0; i--) { const z = ZN[i], d = Math.max(z.x - x, x - z.x - z.w, z.y - y, y - z.y - z.h, 0); if (d === 0) return z; if (d < bd) { bd = d; b = z; } } return b; }
function btn(g, s, x, y, w, h, f, o = {}) { const p = !o.dis && hot(x, y, w, h, f); nine(g, p || o.on ? 'slot_on' : 'slot', x, y, w, h); text(g, s, x + w / 2, y + h / 2 - 6, o.dis ? 'd' : o.col || (p || o.on ? 'y' : 'w'), 9, 1); }
function pd(e) {
  e.preventDefault(); wake(); if (e.pointerType === 'touch') { if (!view.touch) { view.touch = true; resize(); } view.keys = 0; }
  const [x, y] = toArt(e.clientX, e.clientY); const p = { x, y, role: null };
  if (modal()) { Object.assign(p, { ui: 1, x0: x, y0: y, drag: 0 }); inp.ptr.set(e.pointerId, p); if (!MENU.on && FGM) { p.dn = 1; fgDown(x - view.gx, y - view.gy, p); } else if (!MENU.on && KBD && kbDown(x - view.gx, y - view.gy)) p.dn = 1; else if (!inp.ui) inp.ui = p; ptrUpdate(); return; }
  if (view.touch && G.controls && !view.keys) {
    let bd = 1e9; for (const b of TB) { const d = Math.hypot(x - b.x - b.z / 2, y - b.y - b.z / 2) - b.z / 2; if (d < 4 && d < bd) { bd = d; p.role = b.n; } }
    if (!p.role && (opt.pad?.pad ? Math.hypot(x - view.pad.x - 48, y - view.pad.y - 48) < 84 : x < view.pad.x + 124 && y > view.pad.y - 34)) p.role = 'pad';
  } else if (view.touch) for (const b of TB) if ((b.n === 'menu' || b.n === 'quest') && Math.hypot(x - b.x - 14, y - b.y - 14) < 17) p.role = b.n;
  inp.ptr.set(e.pointerId, p); if (!p.role) inp.taps.push([x - view.gx, y - view.gy]); ptrUpdate();
}
cvs.addEventListener('pointerdown', pd); cvs.addEventListener('pointermove', e => { const p = inp.ptr.get(e.pointerId); if (p) { [p.x, p.y] = toArt(e.clientX, e.clientY); if (p.ui) return uiMove(p); ptrUpdate(); } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { const p = inp.ptr.get(e.pointerId); if (!p) return; inp.ptr.delete(e.pointerId); if (p.ui) uiUp(p, n === 'pointerup'); ptrUpdate(); });
cvs.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
let padPrev = {}; function pollPad() {
  const g = (navigator.getGamepads ? [...navigator.getGamepads()] : []).find(Boolean); if (!g) return; if (g.buttons.some(b => b.pressed)) view.pad1 = 1; const b = i => g.buttons[i]?.pressed, s = { left: b(14) || g.axes[0] < -.4, right: b(15) || g.axes[0] > .4, up: b(12) || g.axes[1] < -.4, down: b(13) || g.axes[1] > .4, atk: b(2), heavy: b(3), jump: b(0), dodge: b(1), guard: b(4) || b(6), skill: b(5) || b(7), item: b(8), menu: b(9) };
  for (const a in s) { if (s[a] && !padPrev[a]) press(a); if (!s[a] && padPrev[a]) release(a); } padPrev = s;
}
let woke = 0; function wake() { AU.start(); if (view.touch && !woke) { woke = 1; fullscreen(); } }
function fullscreen(toggle) {
  const d = document, el = d.documentElement; try {
    if (d.fullscreenElement) { if (toggle) d.exitFullscreen(); return; }
    const p = (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el, { navigationUI: 'hide' });
    const lock = () => { try { screen.orientation?.lock?.('landscape')?.catch?.(() => { }); } catch (e) { } }; p?.then ? p.then(lock, () => { }) : lock();
  } catch (e) { }
}
// ───────── 도우미 ─────────
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], sgn = v => v < 0 ? -1 : 1;
const G = { t: 0, scene: null, actors: [], fx: [], props: [], player: null, cam: { x: 0, tx: null, zoom: 1, zx: 160, zy: 150 }, controls: false, shake: 0, shakeT: 0, stop: 0, fade: 1, fadeC: '#120e1c', amb: null, mode: 'boot' };
