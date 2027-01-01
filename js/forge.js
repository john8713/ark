'use strict';
// ───────── 대장간: 쇠를 달구고 튀어나온 곳을 두드려 모양을 잡는다 ─────────
// 두드린 자리는 2만큼 들어가고 양옆이 1씩 밀려난다. 그래서 튀어나온 곳부터 차례로 펴야 한다.
// 좋은 쇠일수록 길고, 빨리 식고, 알맞은 온도가 좁고, 마력 불꽃이 튄다
const FGD = [
  { n: 7, k: 9, cool: .042, edge: 1.2, lo: .42, hi: 1.05, q: .17, up: .5, coal: 4, sp: 0 },
  { n: 8, k: 15, cool: .062, edge: 1.35, lo: .5, hi: 1.02, q: .13, up: .58, coal: 5, sp: 0 },
  { n: 9, k: 21, cool: .08, edge: 1.5, lo: .55, hi: 1, q: .1, up: .66, coal: 5, sp: 1, st: 1150 },
  { n: 11, k: 29, cool: .095, edge: 1.6, lo: .58, hi: .99, q: .08, up: .76, coal: 6, sp: 1, st: 800 },
  { n: 12, k: 34, cool: .105, edge: 1.7, lo: .6, hi: .98, q: .07, up: .84, coal: 6, sp: 2, st: 800 }];
const FSH = { great: [1, 1, 3, 3, 3, 3, 3, 2], sword: [1, 1, 3, 2, 2, 2, 2, 1], dagger: [1, 1, 3, 2, 2, 1], shield: [2, 3, 4, 4, 4, 3, 2], bow: [1, 2, 2, 1, 1, 2, 2, 1], gaunt: [2, 3, 3, 2, 3, 3, 2], staff: [1, 1, 1, 1, 1, 3, 4, 3], helm: [2, 3, 4, 4, 4, 3, 2], armor: [2, 4, 3, 3, 3, 3, 4, 2], robe: [2, 3, 3, 3, 4, 4], glove: [2, 2, 3, 3, 2], boots: [2, 2, 3, 4, 4, 3], cloak: [2, 2, 3, 3, 4] };
function forgeBar(k, D) { // 완성된 모양에서 거꾸로 되짚어 만든다. 반드시 맞출 수 있다
  const P = FSH[k] || FSH.sword, t = Array.from({ length: D.n }, (_, i) => P[Math.floor((i + .5) / D.n * P.length)]); let h; for (let a = 0; a < 30; a++) { h = [...t]; let n = 0; for (let g = 0; g < 900 && n < D.k; g++) { const i = Math.random() * D.n | 0; if (h[i] > 5 || i && h[i - 1] < 2 || i < D.n - 1 && h[i + 1] < 2) continue; h[i] += 2; if (i) h[i - 1]--; if (i < D.n - 1) h[i + 1]--; n++; } if (n >= D.k * .7) break; } return { t, h };
}
const fgErr = f => f.h.reduce((a, v, i) => a + Math.abs(v - f.t[i]), 0), fgShape = f => Math.max(0, 1 - fgErr(f) / (f.D.n * .9)), fgAvg = f => f.q.reduce((a, b) => a + b, 0) / f.D.n, fgX = (f, i) => 190 - f.D.n * f.w / 2 + (i + .5) * f.w;
const fgCol = v => v > 1 ? ['#fcfcf0', '#fcfcf0', '#f8e8a0'] : v > .86 ? ['#fcf4c0', '#f8dc74', '#f0a848'] : v > .7 ? ['#f8dc74', '#f8a848', '#d8702c'] : v > .55 ? ['#f8a848', '#e4702c', '#a8442c'] : v > .4 ? ['#d8603c', '#a83838', '#6c2030'] : v > .22 ? ['#98404c', '#6c2c3c', '#40202c'] : ['#9a98b4', '#6a6886', '#3e3654'];
function fgStrike(f, i) {
  if (f.end || f.fire || f.hit > 0 || i < 0 || i >= f.D.n) return; f.i = i; f.hit = 210; f.struck = 0;
}
function fgLand(f) {
  const i = f.i, x = fgX(f, i), bad = f.q[i] < f.D.lo ? 'cold' : f.sp.some(s => s.i === i && s.t > 160) ? 'spark' : f.h[i] < 1 ? 'thin' : null; shake(1, 80);
  if (bad) return fgCrack(f, i, { cold: '쇠가 식었습니다', spark: '마력이 튀었습니다', thin: '너무 얇습니다' }[bad]);
  AU.fx('hammer'); f.h[i] = Math.max(0, f.h[i] - 2); if (i) f.h[i - 1]++; if (i < f.D.n - 1) f.h[i + 1]++; f.q[i] = Math.max(0, f.q[i] - .012); f.n++; for (let k = 0; k < 9; k++) f.pt.push({ x: x + rnd(-4, 4), y: 134 + rnd(-6, 6), vx: rnd(-2.2, 2.2), vy: rnd(-2.6, -.4), t: rnd(220, 460), c: pick(['#fcf4c0', '#f8dc74', '#f0903c']) });
}
function fgCrack(f, i, s) { f.cr++; f.ck.push([i, rnd(-.6, .6)]); f.msg = s; f.mt = 1500; AU.ui('no'); AU.fx('thud'); for (let k = 0; k < 6; k++) f.pt.push({ x: fgX(f, i), y: 134, vx: rnd(-1.6, 1.6), vy: rnd(-2, 0), t: 380, c: '#8c8ca0' }); if (f.cr >= 3) { f.end = 'broke'; f.et = 1100; } }
const fgQuench = f => { if (f.end || f.fire || f.hit > 0) return; f.end = 'quench'; f.et = 1300; f.qs = Math.max(0, 1 - Math.max(0, Math.abs(fgAvg(f) - .76) - f.D.q) / .3); AU.fx('ice'); };
async function actForge(hard = 0, kind = 'sword') {
  const id = RUN, D = FGD[clamp(hard, 0, 4)], { t, h } = forgeBar(kind, D); endTalk(); await need(['bg/forge.png', 'bg/forgehammer.png']); chk(id);
  const f = { D, t, h, k: kind, w: Math.min(20, Math.floor(184 / D.n)), q: Array(D.n).fill(0), i: D.n >> 1, hit: 0, cr: 0, ck: [], coal: D.coal, fire: 0, sl: 0, burn: 0, n: 0, pt: [], sp: [], ns: 1600, t0: 0, mt: 0 }; f.e0 = fgErr(f) || 1; G.player && (G.player.armed = false); flush(); inp.ptr.clear(); inp.ui = null; FGM = f; objective(null); hint(null);
  try { await until(dt => {
    f.t0 += dt; f.mt -= dt; for (const p of f.pt) { p.x += p.vx * dt / 16.7; p.y += p.vy * dt / 16.7; p.vy += .14 * dt / 16.7; p.t -= dt; } f.pt = f.pt.filter(p => p.t > 0); if (f.end) { f.et -= dt; if (f.end === 'quench' && Math.random() < .5) f.pt.push({ x: 297 + rnd(-14, 14), y: 180, vx: rnd(-.3, .3), vy: -1.4, t: 600, c: pick(['#dce8f0', '#a8b8cc']), up: 1 }); return f.et <= 0; }
    if (f.hit > 0) { f.hit -= dt; if (!f.struck && f.hit < 130) { f.struck = 1; fgLand(f); if (f.end) return false; } }
    // 화로: 누르고 있는 동안 달아오른다. 끝은 늦게 달고 먼저 식는다
    const hold = inp.down.heavy || [...inp.ptr.values()].some(p => p.fg === 'fire'); if (hold && !f.fire && f.hit <= 0 && !f.lock) { if (f.coal > 0) { f.coal--; f.fire = 1; f.burn = 0; AU.fx('flash'); } else { f.msg = '숯이 다 떨어졌습니다'; f.mt = 1200; AU.ui('no'); } f.lock = 1; } if (!hold) { f.lock = 0; if (f.fire) { f.fire = 0; AU.ui('move'); } }
    f.sl += ((f.fire ? 1 : 0) - f.sl) * Math.min(1, dt / 90); const a = fgAvg(f); for (let i = 0; i < D.n; i++) { const e = Math.abs(i - (D.n - 1) / 2) / ((D.n - 1) / 2); if (f.fire) f.q[i] += D.up * (1 + (a - f.q[i]) * 2.4 - e * .1) * dt / 1000; else f.q[i] = Math.max(0, f.q[i] - D.cool * (1 + (D.edge - 1) * e * e) * dt / 1000); }
    if (f.fire && Math.max(...f.q) > D.hi + .07) { f.burn += dt; if (f.burn > 260) { f.burn = -500; fgCrack(f, f.q.indexOf(Math.max(...f.q)), '너무 달궜습니다'); } }
    if (D.sp && !f.fire && a > .2) { for (const s of f.sp) { s.t += dt; if (s.t > D.st) { s.t = 0; s.i = clamp(s.i + pick([-2, -1, 1, 2]), 0, D.n - 1); } } if ((f.ns -= dt) < 0 && f.sp.length < D.sp) { f.sp.push({ i: Math.random() * D.n | 0, t: 0 }); f.ns = 1500; } }
    if (!f.fire) { if (hit('left')) { f.i = (f.i + D.n - 1) % D.n; AU.ui('move'); } if (hit('right')) { f.i = (f.i + 1) % D.n; AU.ui('move'); } if (hit('atk') || hit('ok')) fgStrike(f, f.i); if (hit('dodge')) fgQuench(f); } return false;
  }); } finally { FGM = null; flush(); inp.ptr.clear(); } chk(id); if (f.end === 'broke') return 0; return clamp(fgShape(f) * .7 + f.qs * .3 - f.cr * .1, .02, 1);
}
// 누르는 순간 바로 두드린다
function fgDown(x, y, p) { const f = FGM; if (x < 92 && y > 36 && y < 200 || x < 104 && y > 204) { p.fg = 'fire'; return; } if (x > 262 && y > 172 || x > 216 && y > 204) return fgQuench(f); if (y > 84 && y < 182) { const i = Math.round((x - fgX(f, 0)) / f.w); if (i >= 0 && i < f.D.n) fgStrike(f, i); } }
function drawForge(g) {
  const f = FGM, D = f.D, im = IMG['bg/forge.png'], hm = IMG['bg/forgehammer.png']; g.clearRect(0, 0, view.sw, view.sh); g.save(); g.translate(view.gx, view.gy); g.beginPath(); g.rect(0, 0, 320, 240); g.clip(); if (im) g.drawImage(im, 0, 0, 320, 240);
  // 화로 불빛
  const fl = f.fire ? .34 : .14; g.globalAlpha = fl + .05 * Math.sin(f.t0 / 90); g.fillStyle = '#f0903c'; for (let y = 88; y < 158; y += 2) { const w = 30 * Math.sin((y - 84) / 74 * 3.14) | 0; g.fillRect(40 - w, y, w * 2, 1); } g.globalAlpha = 1;
  const sx = -150 * f.sl, qk = f.end === 'quench' ? Math.min(1, (1300 - f.et) / 380) : 0, dx = Math.round(sx + qk * 108), dy = Math.round(qk * 60 + (f.sl > .05 ? 6 * f.sl : 0)), cy = 134 + dy, U_ = 4;
  if (!qk) { g.globalAlpha = .35; g.fillStyle = '#120e1c'; for (let i = 0; i < D.n; i++) { const H_ = Math.max(.5, f.h[i]) * U_, x = Math.round(fgX(f, i) - f.w / 2) + dx; g.fillRect(x + 2, cy - H_ + 4, f.w, H_ * 2); } g.globalAlpha = 1; }
  if (qk < 1) {
    for (let i = 0; i < D.n; i++) { const H_ = Math.round(Math.max(.5, f.h[i]) * U_), x = Math.round(fgX(f, i) - f.w / 2) + dx, C_ = fgCol(f.q[i] + (f.fire && f.q[i] > D.hi && (f.t0 / 70 | 0) % 2 ? .2 : 0)); g.fillStyle = '#120e1c'; g.fillRect(x - 1, cy - H_ - 1, f.w + 2, H_ * 2 + 2); }
    for (let i = 0; i < D.n; i++) { const H_ = Math.round(Math.max(.5, f.h[i]) * U_), x = Math.round(fgX(f, i) - f.w / 2) + dx, C_ = fgCol(f.q[i]); g.fillStyle = C_[1]; g.fillRect(x, cy - H_, f.w, H_ * 2); g.fillStyle = C_[0]; g.fillRect(x, cy - H_, f.w, 2); g.fillRect(x + 2, cy - H_ + 3, 1, Math.max(0, H_ - 4)); g.fillStyle = C_[2]; g.fillRect(x, cy + H_ - 3, f.w, 3); }
    for (const [i, o] of f.ck) { const x = Math.round(fgX(f, i)) + dx, y = Math.round(cy + o * 5); g.fillStyle = '#120e1c'; for (const [a, b] of [[-5, -3], [-3, -2], [-2, 0], [0, 1], [1, -1], [3, 0], [5, 2]]) g.fillRect(x + a, y + b, 2, 2); }
    for (const s of f.sp) if (!f.fire && f.sl < .1) { const x = Math.round(fgX(f, s.i)), on = s.t > 160, H_ = f.h[s.i] * U_ + 5; g.fillStyle = on ? (f.t0 / 60 | 0) % 2 ? '#d8b4f8' : '#8860b0' : '#5c3884'; for (let k = -3; k < 4; k++) { g.fillRect(x + (k * 7 + (f.t0 / 50 | 0) * 3) % 11 - 5, Math.round(cy + k * H_ / 4), 3, 2); } g.fillStyle = '#f8f4ec'; g.fillRect(x - 1, cy - H_ - 4, 3, 3); }
  }
  // 만들 모양
  if (f.sl < .3 && !qk) { const on = (f.t0 / 400 | 0) % 2; for (let i = 0; i < D.n; i++) { const H_ = f.t[i] * U_, x = Math.round(fgX(f, i) - f.w / 2); g.fillStyle = f.h[i] === f.t[i] ? '#a8e060' : '#f8f4ec'; for (let k = 0; k < f.w; k += 4) { g.fillRect(x + k, 134 - H_ - 1, 2, 1); g.fillRect(x + k, 134 + H_, 2, 1); } const a = i ? f.t[i - 1] * U_ : 0, lo = Math.min(a, H_), hi = Math.max(a, H_); for (let k = lo; k < hi; k += 3) { g.fillRect(x, 134 - k - 1, 1, 1); g.fillRect(x, 134 + k, 1, 1); } if (i === D.n - 1) for (let k = 0; k < H_; k += 3) { g.fillRect(x + f.w, 134 - k, 1, 1); g.fillRect(x + f.w, 134 + k, 1, 1); } } }
  // 망치
  if (!f.fire && !f.end && hm) { const x = Math.round(fgX(f, f.i)), k = f.hit > 0 ? f.hit > 130 ? (210 - f.hit) / 80 : f.hit / 130 : 0, y = Math.round(134 - f.h[f.i] * U_ - 36 - (f.hit <= 0 ? 2 * Math.sin(f.t0 / 260) : 0) + k * (f.h[f.i] * U_ + 12)); g.drawImage(hm, x - 17, y, 44, 52); }
  for (const p of f.pt) { g.fillStyle = p.c; const s = p.up ? 3 : 2; g.fillRect(p.x | 0, p.y | 0, s, s); }
  // 남은 것
  nine(g, 'slot', 96, 4, 128, 22); text(g, `모양 ${Math.max(0, Math.round((1 - fgErr(f) / f.e0) * 100))}%`, 160, 9, fgErr(f) ? 'w' : 'g', 11, 1); for (let i = 0; i < D.coal; i++) { g.fillStyle = '#120e1c'; g.fillRect(8 + i * 11, 9, 10, 10); g.fillStyle = i < f.coal ? '#5c5470' : '#2a2430'; g.fillRect(9 + i * 11, 10, 8, 8); if (i < f.coal) { g.fillStyle = '#e4702c'; g.fillRect(11 + i * 11, 14, 4, 2); } } for (let i = 0; i < 3; i++) { g.fillStyle = '#120e1c'; g.fillRect(278 + i * 13, 8, 12, 12); g.fillStyle = i < f.cr ? '#c83848' : '#565470'; g.fillRect(279 + i * 13, 9, 10, 10); if (i < f.cr) { g.fillStyle = '#120e1c'; for (const [a, b] of [[4, 0], [5, 2], [3, 4], [5, 6], [4, 8]]) g.fillRect(279 + i * 13 + a, 9 + b, 2, 2); } }
  const kb = !view.touch || view.keys, ok = !fgErr(f), cold = !f.fire && Math.max(...f.q) < D.lo; nine(g, f.fire || cold && f.coal ? 'slot_on' : 'slot', 4, 208, 98, 28); text(g, kb ? '달구기 (S 누르기)' : '꾹 눌러 달구기', 53, 216, cold ? 'y' : 'w', 9, 1); nine(g, ok ? 'slot_on' : 'slot', 218, 208, 98, 28); text(g, kb ? '담금질 (D)' : '담금질', 267, 216, ok ? 'y' : 'w', 9, 1);
  const m = f.mt > 0 ? f.msg : f.end === 'broke' ? '쇠가 부러졌습니다' : null; if (m) { const w = textW(m) + 24; nine(g, 'slot', 160 - w / 2, 60, w, 24); text(g, m, 160, 66, 'r', 11, 1); } g.restore();
}
{ const D0 = drawUI; drawUI = dt => { if (FGM) return drawForge(U); D0(dt); }; }
