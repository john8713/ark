'use strict';
// ───────── 화면: 도트 격자 320×240 을 정수 배로 확대한다 (640×480 = 2배) ─────────
const VW = 320, VH = 240;
const cvs = document.getElementById('screen'), dev = cvs.getContext('2d');
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
const [worldC, W] = mk(VW, VH);          // 게임 세계
const [litC, LIT] = mk(VW, VH);          // 조명
let [backC, B] = mk(VW, VH), [uiC, U] = mk(VW, VH); // 바깥 테두리 / UI
const view = { k: 2, sw: VW, sh: VH, gx: 0, gy: 0, rot: false, cw: 0, ch: 0, dpr: 1, touch: false };
const opt = Object.assign({ fill: 0, bgm: 7, sfx: 8, shake: 1, spd: 1 }, load('ark.opt') || {});
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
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
const IMG = {}, loading = {};
function img(p) {
  if (IMG[p]) return Promise.resolve(IMG[p]);
  return loading[p] || (loading[p] = new Promise(r => {
    const i = new Image(); let n = 0;
    i.onload = () => { IMG[p] = i; delete loading[p]; r(i); };
    const url = 'assets/' + p + '?v=' + (FILEVER[p] || 0);
    const spare = Object.values(FONTDATA).find(f => f.img === p); // 글자 그림을 못 받으면 예비본
    i.onerror = () => { if (n++ < 3) setTimeout(() => { i.src = url + '&r=' + n; }, 400 * n); else if (spare && n < 5) i.src = spare.src; else { delete loading[p]; r(null); } };
    i.src = url;
  }));
}
const need = a => Promise.all(a.map(img));
const variants = new Map();
function tinted(im, col) { // 단색 실루엣(피격 플래시 등)
  const key = im.src + col; let c = variants.get(key); if (c) return c;
  const [cv, g] = mk(im.width, im.height); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, im.width, im.height); variants.set(key, cv); return cv;
}
// ───────── 글자 (비트맵 글꼴 이미지) ─────────
const FM = {}; for (const s in FONTDATA) { const f = FONTDATA[s], m = new Map(); [...f.chars].forEach((c, i) => m.set(c, i)); FM[s] = { f, m }; }
const COL = { w: '#f8f4ec', g: '#e4ac3c', y: '#f8dc74', d: '#9490a8', r: '#e88860', b: '#78bce4', k: '#120e1c', n: '#a8b860', br: '#5a3a30' };
function textW(s, sz = 11) { const { f, m } = FM[sz]; let w = 0; for (const c of s) { const i = m.get(c); w += i === undefined ? 6 : f.adv[i]; } return w; }
function text(g, s, x, y, col = 'w', sz = 11, al = 0, sh = 1) {
  const { f, m } = FM[sz], im = IMG[f.img]; if (!im) return; s = String(s);
  if (al) x -= al === 1 ? textW(s, sz) >> 1 : textW(s, sz); x = Math.round(x); y = Math.round(y);
  const run = (c0, dx, dy) => { const t = tinted(im, c0); let q = x + dx; for (const c of s) { const i = m.get(c); if (i === undefined) { q += 6; continue; } g.drawImage(t, (i % f.cols) * f.w, (i / f.cols | 0) * f.h, f.w, f.h, q, y + dy, f.w, f.h); q += f.adv[i]; } };
  if (sh) { run(COL.k, 1, 1); run(COL.k, 0, 1); } run(COL[col] || col, 0, 0);
}
function wrap(s, w, sz = 11) {
  const out = []; for (const para of s.split('\n')) {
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
const KEY = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down', KeyJ: 'atk', KeyZ: 'atk', KeyK: 'heavy', KeyX: 'heavy', Space: 'jump', KeyL: 'dodge', KeyC: 'dodge', ShiftLeft: 'dodge', KeyI: 'guard', KeyV: 'guard', KeyU: 'skill', KeyB: 'skill', KeyQ: 'item', KeyR: 'item', Escape: 'menu', KeyM: 'menu', Tab: 'menu', KeyT: 'quest', KeyO: 'quest', Enter: 'ok' };
function press(a) { if (!inp.down[a]) { inp.at[a] = performance.now(); } inp.down[a] = 1; }
function release(a) { inp.down[a] = 0; }
function hit(a, w = BUF) { if (inp.at[a] && performance.now() - inp.at[a] < w) { inp.at[a] = 0; return true; } return false; }
function peek(a) { return !!(inp.at[a] && performance.now() - inp.at[a] < BUF); }
function flush() { inp.at = {}; inp.taps.length = 0; }
addEventListener('keydown', e => { const a = KEY[e.code]; if (e.code === 'KeyF' && !e.repeat) { fullscreen(true); return; } if (a) { e.preventDefault(); if (!e.repeat) press(a); view.keys = 1; } wake(); });
addEventListener('keyup', e => { const a = KEY[e.code]; if (a) release(a); });
addEventListener('blur', () => { inp.down = {}; inp.ptr.clear(); });
const TB = []; // 터치 버튼
function layoutTouch() {
  TB.length = 0; const s = view, R = s.sw, H = s.sh; const wide = (s.sw - VW) / 2;
  const rx = wide >= 120 ? R - 8 : R - 4, by = H - (H > 262 ? 14 : 6);
  view.pad = { x: wide >= 100 ? Math.max(4, (wide - 96) >> 1) : 4, y: by - 100, r: 48 };
  const add = (n, x, y, z) => TB.push({ n, x: x | 0, y: y | 0, z });
  add('atk', rx - 58, by - 58, 52); add('heavy', rx - 104, by - 44, 40); add('dodge', rx - 50, by - 104, 40); add('guard', rx - 96, by - 90, 40);
  add('jump', rx - 142, by - 38, 34); add('skill', rx - 136, by - 78, 34); add('item', rx - 84, by - 122, 28); add('menu', R - 34, 6, 28); add('quest', R - 66, 6, 28);
}
function toArt(cx, cy) { let x = cx, y = cy; if (view.rot) { x = cy; y = innerWidth - cx; } return [x * view.dpr / view.k, y * view.dpr / view.k]; }
function ptrUpdate() {
  const want = {}; view.dir = 0;
  for (const p of inp.ptr.values()) {
    if (p.role === 'pad') { const dx = p.x - (view.pad.x + 48), dy = p.y - (view.pad.y + 48), d = Math.hypot(dx, dy); if (d > 9) { if (Math.abs(dx) > d * .38) want[dx < 0 ? 'left' : 'right'] = 1; if (Math.abs(dy) > d * .38) want[dy < 0 ? 'up' : 'down'] = 1; } }
    else if (p.role) want[p.role] = 1;
  }
  for (const a of ['left', 'right', 'up', 'down', 'atk', 'heavy', 'dodge', 'guard', 'jump', 'skill', 'item', 'menu', 'quest']) { if (want[a] && !inp.tdown?.[a]) press(a); if (!want[a] && inp.tdown?.[a]) release(a); } inp.tdown = want;
}
function pd(e) {
  e.preventDefault(); wake(); if (e.pointerType === 'touch') { if (!view.touch) { view.touch = true; resize(); } view.keys = 0; }
  const [x, y] = toArt(e.clientX, e.clientY); const p = { x, y, role: null };
  if (view.touch && G.controls && !view.keys) {
    for (const b of TB) if (Math.hypot(x - b.x - b.z / 2, y - b.y - b.z / 2) < b.z / 2 + 4) { p.role = b.n; break; }
    if (!p.role && x < view.pad.x + 124 && y > view.pad.y - 34) p.role = 'pad';
  } else if (view.touch) for (const b of TB) if ((b.n === 'menu' || b.n === 'quest') && Math.hypot(x - b.x - 14, y - b.y - 14) < 17) p.role = b.n;
  inp.ptr.set(e.pointerId, p); if (!p.role) inp.taps.push([x - view.gx, y - view.gy]); ptrUpdate();
}
cvs.addEventListener('pointerdown', pd); cvs.addEventListener('pointermove', e => { const p = inp.ptr.get(e.pointerId); if (p) { [p.x, p.y] = toArt(e.clientX, e.clientY); ptrUpdate(); } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (inp.ptr.delete(e.pointerId)) ptrUpdate(); });
cvs.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
let padPrev = {}; function pollPad() {
  const g = (navigator.getGamepads ? [...navigator.getGamepads()] : []).find(Boolean); if (!g) return; const b = i => g.buttons[i]?.pressed, s = { left: b(14) || g.axes[0] < -.4, right: b(15) || g.axes[0] > .4, up: b(12) || g.axes[1] < -.4, down: b(13) || g.axes[1] > .4, atk: b(2), heavy: b(3), jump: b(0), dodge: b(1), guard: b(4) || b(6), skill: b(5) || b(7), item: b(8), menu: b(9) };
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
