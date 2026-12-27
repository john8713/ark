'use strict';
// 큰 싸움: 떨어지며 피하기, 류퍼트, 검은 용, 마신, 그리고 태초의 힘
const DARKC = '#8860b0';
// 떨어지면서 아래에서 솟는 마법을 좌우로 피한다. 맞아도 여기서 쓰러지지는 않는다
async function fallGame(ms) {
  const p = G.player, L = []; let t = 0, n = 500; hint(keyDo('move') + ' 좌우로 움직여 마법을 피하세요.', null); objective('류퍼트의 마법을 피하세요'); G.controls = true; flush(); const D = derive(); p.hp = D.hp;
  p.control = () => { }; const tk = p.tick; p.tick = function (dt) { this.at += dt; if (this.flash > 0) this.flash -= dt; if (this.inv > 0) this.inv -= dt; const k = dt / 16.7, ax = (inp.down.right ? 1 : 0) - (inp.down.left ? 1 : 0); this.vx = (this.vx || 0) + (ax * 2.9 - (this.vx || 0)) * Math.min(1, .16 * k); this.x = clamp(this.x + this.vx * k, 24, 296); if (ax) this.face = ax; this.set('heavy'); this.fix = 1; this.y = 84 + Math.sin(G.t / 90) * 3; if ((G.t / 60 | 0) !== this.lt9) { this.lt9 = G.t / 60 | 0; addFx('spark', this.x + rnd(-8, 8), 190, this.y + rnd(10, 40), { row: 2 }); } };
  const orb = (x, v, r, dx = 0) => { L.push({ x, y: -20, v, r, dx }); };
  fxp(230, ms + 900, function (g) { for (const o of L) { const X = Math.round(o.x - G.cam.x), Y = Math.round(190 - o.y); [['#3a2058', 1], ['#5c3884', .8], [DARKC, .55], ['#dcc8f0', .25]].forEach(([c, q]) => { const r = o.r * q; g.fillStyle = c; for (let y = -r; y < r; y += 2) { const w = Math.sqrt(r * r - y * y) | 0; g.fillRect(X - w, Math.round(Y + y), w * 2, 2); } }); g.fillStyle = '#5c3884'; for (let i = 1; i < 4; i++) g.fillRect(X - 2 + (i % 2), Y + o.r + i * 6, 3, 4); } });
  const id = RUN; await until(dt => {
    t += dt; const k = dt / 16.7, q = t / ms; if ((n -= dt) <= 0 && t < ms - 900) {
      const s = (t / 5200 | 0) % 3; if (s === 0) { orb(clamp(p.x + rnd(-16, 16), 30, 290), 2.5 + q, 11); n = 620 - q * 170; }
      else if (s === 1) { const gap = clamp(p.x + pick([-1, 1]) * rnd(50, 100), 50, 270); for (let x = 30; x < 300; x += 34) if (Math.abs(x - gap) > 32) orb(x, 2.1 + q * .6, 10); n = 1900 - q * 350; }
      else { const f = Math.random() < .5; for (let i = 0; i < 3; i++) orb((f ? 20 : 300) + (f ? 1 : -1) * i * 26, 2.3 + q * .5, 10, f ? 1.25 : -1.25); n = 900; }
      if (Math.random() < .6) AU.fx('flash');
    }
    for (const o of L) { o.y += o.v * k; o.x += o.dx * k; if (!o.h && Math.abs(o.x - p.x) < o.r + 5 && o.y > p.y - 6 && o.y < p.y + 30 && !(p.inv > 0)) { o.h = 1; p.hp = Math.max(D.hp * .25, p.hp - D.hp * .09); p.inv = 700; p.flash = 90; p.flashC = '#cc5444'; shake(3, 260); AU.fx('hurt'); haptic([20]); addFx('num', p.x, 190, p.y + 34, { s: Math.round(D.hp * .09), c: 'r' }); } }
    for (let i = L.length - 1; i >= 0; i--) if (L[i].y > 260) L.splice(i, 1); return t >= ms;
  }); chk(id); delete p.control; p.tick = tk; p.vx = 0; G.controls = false; objective(null); hint(null);
}
// 어둠의 마법: 체력이 줄수록 세 단계로 거세진다
function darkMind(N) {
  const M = mageMind({ c: 'dark', cir: 9, atk: N.atk, cd: [2900, 2000] }); let ph = 0, cube = 7000; return (dt, F, t) => {
    const f = F[0], P = G.player; if (!f || f.dead || P.st === 'dead') return; const hk = f.hp / f.mhp, q = hk < .34 ? 2 : hk < .67 ? 1 : 0;
    if (q > ph) { ph = q; f.s = 'cast'; f.tm = 1100; f.set('cast', 1); flash(120, '#5c3884'); shake(4, 700); AU.fx('dragon'); ring(f.x, f.z, 110, 38, 'dark', 700); G.scene.amb = ph === 2 ? '#6c5490' : '#8c7cb0'; if (Math.abs(P.x - f.x) < 90) P.kx = sgn(P.x - f.x || 1) * 6; const b = G.bounds; for (const [i, k] of (N.add[ph - 1] || []).entries()) { const [kk, , , o] = mob(k, 0, 0, .55); G.actors.push(new Foe(kk, clamp(P.x + (i % 2 ? 1 : -1) * (100 + i * 14), b[0] + 16, b[1] - 16), 166 + i * 18, o)); } f.cd *= .8; f.spd *= 1.12; cube = 2600; }
    if (ph && (cube -= dt) <= 0 && f.s === 'idle') { cube = ph === 2 ? 6200 : 8200; f.s = 'cast'; f.tm = 900; f.set('cast', 1); AU.fx('thud'); const x = P.x, z = P.z; zone(clamp(x, 60, 420), clamp(z, 168, 204), 58, 24, 1300, N.atk * 1.6, { hot: '#3a2058', snd: 'crash', line: 1 }); after_(P, 1500, () => { for (let i = 0; i < 4; i++) zone(clamp(x + [-96, 96, -40, 40][i], 16, 464), clamp(z + [0, 0, 32, -32][i], 154, 216), 22, 10, 520 + i * 90, N.atk, { hot: DARKC }); }); return; }
    M(dt);
  };
}
// 하늘에서 떨어지는 마신의 마법. 마신은 떠 있을 뿐, 칼이 닿지 않는다
function majStorm(atk) {
  let cd = 1200, last = -1; return (dt, F, t) => {
    const P = G.player; if (!P || P.st === 'dead' || (cd -= dt) > 0) return; const [a, b] = G.bounds, cx = x => clamp(x, a + 14, b - 14), hard = t > 16000; let k; do k = Math.random() * 5 | 0; while (k === last); last = k; const m = A('mj'); if (m) { m.flash = 200; m.flashC = '#dcc8f0'; } AU.fx('dragon'); const x = P.x, z = P.z, o = { hot: DARKC };
    if (k === 0) { cd = 2300; for (let i = 0; i < (hard ? 8 : 6); i++) after_(P, i * 250, () => zone(cx(P.x), P.z, 22, 10, 620, atk, o)); }
    else if (k === 1) { cd = 2700; const d = Math.random() < .5 ? 1 : -1, gz = pick([162, 186, 208]); for (let i = 0; i < 9; i++) for (const zz of [160, 184, 208]) if (Math.abs(zz - gz) > 14) zone(cx(x + d * (i * 44 - 176)), zz, 22, 11, 620 + i * 130, atk, o); }
    else if (k === 2) { cd = 2100; for (let i = 0; i < 7; i++) { const q = i / 7 * 6.283; zone(cx(x + Math.cos(q) * 78), clamp(z + Math.sin(q) * 29, 154, 216), 24, 11, 700, atk, o); } zone(cx(x), z, 34, 14, 1350, atk * 1.3, { ...o, snd: 'crash' }); }
    else if (k === 3) { cd = 2300; for (const [zz, w] of [[158, 0], [182, 480], [206, 960]]) for (let i = 0; i < 9; i++) zone(cx(x - 176 + i * 44), zz, 23, 11, 720 + w, atk, { ...o, line: 1 }); }
    else { cd = 1900; zone(cx(x), z, 74, 28, 1000, atk * 1.4, { ...o, hot: '#3a2058', snd: 'crash' }); if (hard) for (const s of [-1, 1]) zone(cx(x + s * 120), z, 34, 14, 1250, atk, o); }
    if (hard) cd *= .82;
  };
}
// 태초의 존재: 손을 뻗기만 해도 푸른빛이 앞을 쓸어 낸다
function firstHands() {
  let was = '', n = 0; return () => { const p = G.player; p.hp = Math.max(p.hp, derive().hp * .5); const on = /^(atk|heavy|jatk)/.test(p.st) ? p.st + (p.fi >= 1 ? 1 : 0) : ''; if (on && on !== was && /1$/.test(on) && p.fi >= 1) { n++; const big = /^heavy/.test(p.st), f = p.face, R = big ? 170 : 96; AU.fx('ice'); shake(big ? 4 : 2, big ? 420 : 160); for (let i = 0; i < (big ? 7 : 4); i++) frost(p.x + f * (18 + i * 24), p.z, 22, 13); ring(p.x + f * R * .5, p.z, R * .5, 20, 'ice', 300); for (const e of G.actors) if (e instanceof Foe && !e.dead && (e.x - p.x) * f > -24 && (e.x - p.x) * f < R + e.hr && Math.abs(e.z - p.z) < 34) { e.flash = 200; e.flashC = '#b4e4f4'; e.hurtBy(p, Math.ceil(e.mhp * (big ? 1 : .55) * (e.fh || 1)), { kb: f * 3, hv: 1 }); } } was = on; };
}
// 물결처럼 밀려오는 적: 앞 무리가 다 쓰러지면 다음 무리가 온다
function waves(W, gap = 700) {
  let i = 0, w = 0; return { more: () => i < W.length, tick: dt => { const F = G.foes; if (i >= W.length || F.some(f => !f.dead)) return; if ((w += dt) < gap) return; w = 0; for (const [k, x, z, q] of W[i++]) { const f = new Foe(k, x, z, q); G.actors.push(f); F.push(f); addFx('dust', x, z, 0); } AU.fx('screech'); } };
}
// 스물여덟째 장부터는 보통 적도 수가 늘고 단단해진다
function thicken(o) {
  if (H.spin || H.ch < 27 || o.boss || o.asis || !o.foes?.length) return o; const m = H.ch === 42 ? 1 : 0, F = o.foes.map(([k, x, z, q]) => [k, x, z, { ...(q || {}), hp: Math.round((q?.hp || FOE[k].hp) * 1.7), atk: Math.round((q?.atk || FOE[k].atk) * 1.3) }]), b = o.bounds;
  if (!m && !o.win) for (const [k, x, z, q] of F.filter(f => !f[3].id).slice(0, Math.ceil(F.length * .5))) F.push([k, b ? clamp(x + 26, b[0] + 14, b[1] - 14) : x + 30, clamp(z + (z > 188 ? -20 : 20), 156, 216), { ...q }]); return { ...o, foes: F };
}
