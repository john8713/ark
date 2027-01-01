'use strict';
const CD = CHARDATA, sheet = n => 'char/' + n + '.png';
const FXC = {}; // 이펙트
function addFx(k, x, z, y, o = {}) { const f = { x, z, y, t: 0, k, ...o, draw(g, cx) { FXD[k](g, this, cx); } }; f.life = o.life || { spark: 210, dust: 320, num: 760, text: 1500, icon: 900 }[k] || 400; if (k === 'num') { f.s = String(f.s); numRow(f); } G.fx.push(f); return f; }
// 잇달아 뜨는 숫자가 겹치지 않게 비어 있는 줄로 올린다
const numY = f => f.y + 26 * Math.min(1, f.t / f.life * 2.4), numRow = f => { const w = textW(f.s, f.big ? 11 : 9) / 2 + 2, L = G.fx.filter(q => q.k === 'num' && q.t < q.life - 60 && Math.abs(q.z - f.z) < 30 && Math.abs(q.x - f.x) < w + textW(q.s, q.big ? 11 : 9) / 2); for (let i = 0; i < 7; i++) { const c = L.find(q => { const y0 = f.z - f.y, y1 = q.z - numY(q), y2 = q.z - q.y; return y0 - 9 < Math.max(y1, y2) && y0 + 11 > y1 && (q.t < 330 || Math.abs(y0 - 26 - (y2 - 26)) < 11); }); if (!c) break; if (f.z - f.y - 48 < 78) break; f.y += 11; } };
const FXD = {
  spark(g, f, cx) { const im = IMG['fx/spark.png']; if (im) g.drawImage(im, Math.min(4, f.t / f.life * 5 | 0) * 32, (f.row || 0) * 32, 32, 32, Math.round(f.x - 16) - cx, Math.round(f.z - f.y - 16), 32, 32); },
  dust(g, f, cx) { const im = IMG['fx/dust.png']; if (im) g.drawImage(im, Math.min(4, f.t / f.life * 5 | 0) * 16, 0, 16, 16, Math.round(f.x - 8) - cx, Math.round(f.z - 13), 16, 16); },
  num(g, f, cx) { const p = f.t / f.life, y = f.z - f.y - 26 * Math.min(1, p * 2.4) + (p > .4 ? 0 : 0); text(g, f.s, f.x - cx, y, f.c || 'w', f.big ? 11 : 9, 1); },
  icon(g, f, cx) { icon(g, f.n, f.x - 8 - cx, f.z - f.y - 8 - Math.min(4, f.t / 40 | 0)); }
};
// 화면 흔들림: 처음에 가장 크고 점점 잦아든다. 휴대폰에서는 세기에 맞춰 진동도 준다
const shake = (n, ms = 130, buzz = 1) => { if (RE) return; ms *= n > 2 ? 1.35 : 1.15; if (n >= G.shake * (G.shakeT / (G.shakeM || 1)) || G.shakeT <= 0) { G.shake = clamp(n, 1, 4); G.shakeT = G.shakeM = ms; } if (buzz) haptic(ms >= 400 ? [70, 40, 55, 50, 35, 60, 20].slice(0, n > 2 ? 7 : 5) : n > 2 ? Math.min(70, 30 + ms / 8) : n > 1 ? 24 : 10); };
let hapT = 0; const haptic = p => {
  if (!opt.vib || RE || G.skip) return; const t = performance.now(), len = [].concat(p).reduce((a, b) => a + b, 0); if (t < hapT && len < 60) return; hapT = t + Math.max(70, len);
  if (view.touch) { try { if (navigator.vibrate) navigator.vibrate(p); else iosTap(len > 60 ? 3 : 1); } catch (e) { } }
  if (view.pad1) try { [...navigator.getGamepads()].find(g => g)?.vibrationActuator?.playEffect('dual-rumble', { duration: Math.min(500, len), strongMagnitude: Math.min(1, len / 120), weakMagnitude: Math.min(1, len / 60) })?.catch?.(() => { }); } catch (e) { }
};
// 아이폰 사파리는 진동 기능이 없어, 스위치를 건드릴 때 나는 가벼운 촉각을 빌려 쓴다 (되는 기종에서만)
let iosL = null; const iosTap = n => { if (!iosL) { iosL = document.createElement('label'); iosL.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none'; const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); iosL.append(i); document.body.append(iosL); } for (let k = 0; k < n; k++) setTimeout(() => iosL.click(), k * 90); };
const stop = ms => { G.stop = Math.max(G.stop, ms); };
// ───────── 공용 배우 ─────────
const SITS = /^(sit|floor)/;
class Actor {
  constructor(spr, x, z, o = {}) { Object.assign(this, { spr, x, z, y: 0, vx: 0, vz: 0, vy: 0, kx: 0, face: 1, anim: 'stand', at: 0, wpn: 'none', armed: false, flash: 0, sw: 20, speed: 1.1, hr: 7, ht: 24 }, o); this.mon = !!MONDATA[spr]; if (this.mon) { const m = MONDATA[spr]; this.sw = o.sw || m.w * .6; if (!o.anim) this.anim = 'idle'; } this.stepT = 0; }
  set(a, re) {
    if (SITS.test(this.anim) && !SITS.test(a)) { const c = this.seat; this.seat = null; if (c) c.by = null; if (this.z0 !== undefined) { this.zo = this.z0; this.z0 = undefined; } if (!RE && !G.skip && /stand|idle|walk|run/.test(a)) this.rise = [this.anim.startsWith('floor') ? 'floordn' : 'sitdn', 270]; }
    if (this.anim !== a || re) { this.anim = a; this.at = 0; this.fr = 0; } }
  // 무기별 동작은 따로 만든 시트에 있다. 그 시트가 없는 인물은 기본 동작으로 대신한다
  xok() { return !this.mon && !!CD.xan[this.anim] && !!CD.xmeta[this.spr] && !!IMG['char/x_' + this.spr + '.png']; }
  frames() { if (this.mon) return MONDATA[this.spr].anims[this.anim]; if (CD.anims[this.anim]) return CD.anims[this.anim]; if (CD.xmeta[this.spr]) img('char/x_' + this.spr + '.png'); return this.xok() ? CD.xan[this.anim] : CD.anims[/^heavy/.test(this.anim) ? 'heavy' : this.anim === 'guards' ? 'guard' : 'atk' + (this.anim.slice(-1) || 1)] || CD.anims.idle; }
  frame() { if (this.rise) { const R = CD.anims[this.rise[0]]; return R[0] + clamp(this.rise[1] / 90 | 0, 0, R[1] - 1); } const A = this.frames(); if (!A) return 0; if (this.fix !== undefined && this.fix !== null) return A[0] + Math.min(A[1] - 1, this.fix); const ms = { walk: 110, run: 78, idle: 210, stand: 340, sit: 620, floor: 620, sitdn: 95, floordn: 105, cast: 150, kneel: 400 }[this.anim] || 100; const i = this.at / ms * (this.anim === 'walk' || this.anim === 'run' ? (this.rate || 1) : 1) | 0; const loop = !/dn$|down|hurt|atk|heavy|dodge|guard|point/.test(this.anim); return A[0] + (loop ? i % A[1] : Math.min(i, A[1] - 1)); }
  tick(dt) {
    this.at += dt; if (this.flash > 0) this.flash -= dt; if (this.sitTick(dt)) return;
    if (this.brain && !G.freezeNPC) this.brain(dt);
    if (this.goto) this.stepTo(dt);
    if (/walk|run/.test(this.anim)) { this.stepT -= dt; if (this.stepT <= 0) { this.stepT = this.anim === 'run' ? 235 : 330; const scr = this.x - G.cam.x; if (scr > -10 && scr < 330) { if (this === G.player || this.loud) AU.step(ground(this.x, this.z)); if (this.anim === 'run') this.dust(-this.face * 5); } } }
  }
  // 앉는 중이거나 일어나는 중이면 그 동작이 끝날 때까지 다른 움직임을 미룬다
  sitTick(dt) {
    if (this.rise) { this.rise[1] -= dt; if (this.rise[1] <= 0) this.rise = null; return true; }
    if (/dn$/.test(this.anim) && this.at >= CD.anims[this.anim][1] * (this.anim === 'sitdn' ? 95 : 105)) { this.anim = this.anim === 'sitdn' ? 'sit' : 'floor'; this.at = 0; } return false;
  }
  // 가까이에 빈 의자가 있으면 의자에, 없으면 바닥에 앉는다. now: 이미 앉아 있는 채로 시작
  sitDown(now) {
    if (SITS.test(this.anim)) return; now = now || RE || G.skip; this.fix = this.fixed = null; this.rise = null;
    const c = G.props.filter(p => p.n === 'chair' && !p.by && Math.abs(p.x - this.x) < 34 && Math.abs(p.z - this.z) < 20).sort((a, b) => Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z))[0];
    const go = () => { if (c) { this.seat = c; c.by = this; this.z0 = this.zo; this.zo = 1; this.x = c.x; this.z = c.z; this.set(now ? 'sit' : 'sitdn', 1); if (c.dir) this.face = c.dir; } else this.set(now ? 'floor' : 'floordn', 1); if (now) this.at = Math.random() * 1200; };
    if (c && !now && Math.hypot(c.x - this.x, c.z - this.z) > 3) { c.by = this; this.walkTo(c.x, c.z, .8).then(() => { if (!SITS.test(this.anim)) go(); }); } else go();
  }
  dust(dx = 0) { if (/dirt|sand|ash|snow|cave|grass|forest/.test(ground(this.x, this.z))) addFx('dust', this.x + dx, this.z + 1, 0); }
  stepTo(dt) {
    const [tx, tz, sp, an] = this.goto, dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz), v = sp * dt / 16.7;
    if (d <= v) { this.x = tx; this.z = tz; this.goto = null; this.set(this.rest || (this.mon ? 'idle' : this.armed ? 'idle' : 'stand')); this.arrive?.(); this.arrive = null; return; }
    if (Math.abs(dx) > 2) this.face = sgn(dx); this.x += dx / d * v; this.z += dz / d * v; this.set(an || (this.mon ? 'walk' : sp > 1.5 ? 'run' : 'walk'));
  }
  walkTo(x, z = this.z, sp = .95, an) { this.arrive?.(); return new Promise(r => { this.goto = [x, z, sp, an]; this.arrive = r; }); }
  draw(g, cx) {
    const X = Math.round(this.x) - cx, Y = Math.round(this.z - this.y); if (X < -90 || X > 410) return; if (this.blink && (G.t / 50 | 0) % 2) return;
    if (this.mon) {
      const m = MONDATA[this.spr]; let im = IMG['mon/' + this.spr + '.png']; if (!im) { img('mon/' + this.spr + '.png'); return; } if (this.flash > 0) im = tinted(im, this.flashC || '#f8f4ec'); const f = this.frame(); g.drawImage(im, (f % m.cols) * m.w, ((f / m.cols | 0) + (this.face < 0 ? m.rows : 0)) * m.h, m.w, m.h, X - (m.w >> 1) + (this.ox || 0) * this.face, Y - m.h + (this.foot ?? 2), m.w, m.h);
    } else {
      const Z = CD.size[this.spr]; let im = IMG[sheet(this.spr)]; if (!im) { img(sheet(this.spr)); return; } const xk = this.xok(), f = this.frame(), mt = xk ? CD.xmeta[this.spr][f] : CD.meta[this.spr][f], L = this.face < 0, rw = xk ? CD.xrows : CD.rows; if (xk) im = IMG['char/x_' + this.spr + '.png']; if (this.flash > 0) im = tinted(im, this.flashC || '#f8f4ec');
      const bx = X - (Z >> 1), by = Y - (Z === 32 ? 30 : 22), wp = this.wpn, wn = this.kid ? 'stick' : WPN[wp]?.sp || wp, wi = wp !== 'none' && (IMG[`char/w_${wn}.png`] || void img(`char/w_${wn}.png`)), wk = WPN[wp]?.kind;
      const wd = (hx, hy, a) => { let k = Math.round(a / 15) % 24; if (L) k = (36 - k) % 24; g.drawImage(this.flash > 0 ? tinted(wi, this.flashC || '#f8f4ec') : wi, (k % 8) * 64, (k >> 3) * 64, 64, 64, X + Math.round(hx) * this.face - 32, Y + Math.round(hy) - 32, 64, 64); };
      const show = wi && !(mt[4] && !this.armed) && this.armed && this.anim !== 'down' && !(this.anim === 'dodge' && f - CD.anims.dodge[0] > 0 && f - CD.anims.dodge[0] < 3), back = wi && wk !== 'gaunt' && !this.armed && !this.noBack && !/lie|down|sit|floor/.test(this.anim) && !this.rise;
      if (this.aura) { const au = IMG['fx/aura.png']; if (au) g.drawImage(au, ((G.t / 90 | 0) % 4) * 48, 0, 48, 48, X - 24, Y - 38, 48, 48); }
      if (back) wd(3, -21, 128); if (show && !mt[3]) wd(mt[0], mt[1], mt[2]);
      g.drawImage(im, (f % CD.cols) * Z, ((f / CD.cols | 0) + (L ? rw : 0)) * Z, Z, Z, bx, by, Z, Z);
      if (show && mt[3]) wd(mt[0], mt[1], mt[2]);
      if (wk === 'gaunt' && show) wd(xk ? mt[5] : mt[0] - 5, xk ? mt[6] : mt[1] + 2, mt[2]);
      if (wk === 'bow' && show && xk && /b1$|yb$/.test(this.anim)) { const i = f - CD.xan[this.anim][0], hv = this.anim === 'heavyb', on = hv ? i < 2 : i > 0 && i < 3; if (on) { const y = Math.round(Y + mt[1]), x0 = X + Math.round(mt[5]) * this.face, x1 = X + Math.round(mt[0] + 6) * this.face; g.fillStyle = '#ecd4a4'; g.fillRect(Math.min(x0, x1), y, Math.abs(x1 - x0), 1); g.fillStyle = '#f8f4ec'; g.fillRect(x1 - (this.face < 0 ? 2 : 0), y - 1, 2, 3); } }
      const xs = xk && this.trail && CD.xslash[this.anim]; if (xs && show) { const i = f - CD.xan[this.anim][0], si = IMG[`fx/slashx_${wk === 'dagger' ? 11 : 16}.png`] || void img(`fx/slashx_${wk === 'dagger' ? 11 : 16}.png`), k = xs[0] + i; if (si) { g.save(); g.translate(X, 0); if (L) g.scale(-1, 1); g.drawImage(si, (k % 8) * 64, (k >> 3) * 64, 64, 64, -32, Y - 56, 64, 64); g.restore(); } }
      // 보조 손에 든 검이나 방패
      if (this.hero && show) { const o = offW(), oi = o && (IMG[`char/w_${GEAR[o].ic}.png`] || void img(`char/w_${GEAR[o].ic}.png`)); if (oi) { const shd = GEAR[o].k === 'shield', gd = shd && this.st === 'guard', hx = gd ? mt[0] + 2 : xk ? mt[5] - (shd ? 1 : 0) : mt[0] - 5, hy = gd ? mt[1] : xk ? mt[6] : mt[1] + 2, a = shd ? 0 : this.trail ? mt[2] + 40 : mt[2] + 18; let k = Math.round(a / 15) % 24; if (k < 0) k += 24; if (L) k = (36 - k) % 24; g.drawImage(this.flash > 0 ? tinted(oi, this.flashC || '#f8f4ec') : oi, (k % 8) * 64, (k >> 3) * 64, 64, 64, X + Math.round(hx) * this.face - 32, Y + Math.round(hy) - 32, 64, 64); } }
      if (wp === 'dual' && show) wd(mt[0] - 5, mt[1] + 1, mt[2] + 25);
      const sd = SLASHDATA[this.anim]; if (sd && show && this.trail) { const i = f - CD.anims[this.anim][0], w = WPN[wp] || {}, len = this.kid ? 11 : w.len || this.wlen || 16, si = IMG[`fx/slash_${this.kid ? 'wood' : this.slashC || w.slash || 'steel'}_${len}.png`], k = sd[0] + i; if (si) { g.save(); g.translate(X, 0); if (L) g.scale(-1, 1); g.drawImage(si, (k % 8) * 64, (k >> 3) * 64, 64, 64, -32, Y - 56, 64, 64); g.restore(); } }
    }
    if (this.mark) { const h = this.mon ? MONDATA[this.spr].h * .8 : CD.size[this.spr] + 4; icon(g, this.mark, X - 8, Y - h - 14 + (Math.sin(G.t / 200) * 1.4 | 0)); }
    if (this.bar && this.hp > 0 && this.hp < this.mhp) { const h = this.mon ? Math.min(60, MONDATA[this.spr].h) : 34; spr(g, 'ui/minibar.png', X - 14, Y - h - 4); const im = IMG['ui/minifill.png'], q = Math.ceil(26 * this.hp / this.mhp); if (im && q > 0) g.drawImage(im, 0, 0, q, 3, X - 13, Y - h - 3, q, 3); }
  }
}
// ───────── 공격 프레임 표: 판정(act)은 그림의 검격 프레임과 같은 칸에서만 살아 있다 ─────────
const MOVES = {
  atk1: { d: [46, 46, 54, 90], act: [1, 2], m: 1, sp: 4, kb: 1.1, hs: 50, step: 1.5, next: 'atk2', cancel: 3 },
  atk2: { d: [46, 46, 54, 96], act: [1, 2], m: 1.05, sp: 4, kb: 1.2, hs: 55, step: 1.5, next: 'atk3', cancel: 3 },
  atk3: { d: [50, 40, 54, 54, 120], act: [2, 3], m: 1.45, sp: 6, kb: 2.6, hs: 75, step: 2.8, next: null, cancel: 4 },
  // 한손검: 짧은 간격으로 고르게 벤다
  atkc1: { d: [40, 38, 44, 72], act: [1, 2], m: .84, sp: 3.4, kb: 1, hs: 42, step: 1.6, next: 'atk2', cancel: 3 },
  atkc2: { d: [40, 38, 44, 72], act: [1, 2], m: .88, sp: 3.4, kb: 1, hs: 42, step: 1.6, next: 'atk3', cancel: 3 },
  atkc3: { d: [46, 34, 44, 48, 104], act: [2, 3], m: 1.22, sp: 5, kb: 2.2, hs: 65, step: 2.8, next: null, cancel: 4 },
  heavyc: { an: 'heavy', d: [76, 76, 40, 54, 100, 104], act: [2, 3], m: 1.95, sp: 13, kb: 2.8, hs: 90, step: 2.8, hv: 1, cancel: 5 },
  // 단검: 한 방은 약하지만 멈추지 않고 이어진다
  atkd1: { d: [26, 26, 34, 44], act: [1, 2], m: .52, sp: 2.2, kb: .5, hs: 26, step: 1.7, next: 'atk2', cancel: 3 },
  atkd2: { d: [26, 26, 34, 44], act: [1, 2], m: .52, sp: 2.2, kb: .5, hs: 26, step: 1.4, next: 'atk3', cancel: 3 },
  atkd3: { d: [36, 26, 40, 40, 84], act: [2, 3], m: .86, sp: 3.4, kb: 1.4, hs: 44, step: 4, next: null, cancel: 4 },
  heavyd: { d: [60, 60, 40, 50, 80, 90], act: [2, 3], m: 1.6, sp: 11, kb: 1.6, hs: 70, step: 6.4, hv: 1, cancel: 4 },
  // 방패: 느리고 약한 대신 멀리 밀쳐 낸다
  atks1: { d: [56, 50, 58, 96], act: [1, 2], m: .78, sp: 4, kb: 2.2, hs: 60, step: 2, next: 'atk2', cancel: 3 },
  atks2: { d: [56, 50, 58, 100], act: [1, 2], m: .82, sp: 4, kb: 2.2, hs: 60, step: 1.8, next: 'atk3', cancel: 3 },
  atks3: { d: [66, 50, 56, 60, 130], act: [2, 3], m: 1.3, sp: 7, kb: 4, hs: 90, step: 4.2, next: null, cancel: 4 },
  heavys: { d: [100, 96, 46, 60, 130, 130], act: [2, 3], m: 2, sp: 15, kb: 3.6, hs: 110, step: 2.4, hv: 1, cancel: 5, stun: 700 },
  // 활: 당기는 시간이 길고, 화살은 떨어진 적에게 닿는다
  atkb1: { d: [90, 110, 110, 90, 90], act: [3, 3], m: 1.35, sp: 4.5, kb: .9, hs: 30, step: 0, next: 'atk1', cancel: 4, shoot: 1 },
  heavyb: { d: [120, 120, 60, 90, 110, 110], act: [2, 2], m: 1.9, sp: 14, kb: 2.4, hs: 60, step: 0, hv: 1, cancel: 4, shoot: 2 },
  // 건틀렛: 바짝 붙어 빠르게 두들기고 마지막에 올려친다
  atkg1: { d: [34, 30, 38, 52], act: [1, 2], m: .58, sp: 2.6, kb: .7, hs: 34, step: 1.9, next: 'atk2', cancel: 3 },
  atkg2: { d: [32, 30, 38, 52], act: [1, 2], m: .62, sp: 2.6, kb: .7, hs: 34, step: 1.9, next: 'atk3', cancel: 3 },
  atkg3: { d: [48, 40, 44, 56, 110], act: [2, 3], m: 1.3, sp: 5, kb: 1.2, hs: 85, step: 2.2, next: null, cancel: 4, up: 1 },
  heavyg: { d: [80, 80, 40, 60, 110, 110], act: [2, 3], m: 2.05, sp: 14, kb: 3.6, hs: 115, step: 4.4, hv: 1, cancel: 5 },
  // 지팡이: 휘두를 때마다 마력을 쏘아 보낸다
  atkm1: { an: 'atk1', d: [70, 60, 60, 80], act: [1, 1], m: .8, sp: 3, kb: .6, hs: 24, step: 0, next: 'atk2', cancel: 3, shoot: 3 },
  atkm2: { an: 'atk2', d: [70, 60, 60, 80], act: [1, 1], m: .8, sp: 3, kb: .6, hs: 24, step: 0, next: 'atk3', cancel: 3, shoot: 3 },
  atkm3: { an: 'atk3', d: [90, 60, 60, 60, 120], act: [2, 2], m: 1.3, sp: 5, kb: 1.4, hs: 40, step: 0, next: null, cancel: 4, shoot: 3 },
  heavym: { an: 'heavy', d: [110, 110, 60, 80, 110, 110], act: [2, 2], m: 2.1, sp: 14, kb: 2.6, hs: 70, step: 0, hv: 1, cancel: 4, shoot: 4 },
  heavy: { d: [90, 90, 44, 60, 120, 130], act: [2, 3], m: 2.3, sp: 16, kb: 3.4, hs: 105, step: 2.4, hv: 1, cancel: 5 },
  jatk: { d: [60, 50, 170], act: [1, 2], m: 1.2, sp: 5, kb: 1.6, hs: 60, air: 1, cancel: 9 }
};
// 회복약은 한 번 마시면 잠시 뒤에야 다시 마실 수 있다
let POTCD = 8000; const potWait = () => { const w = (G.potT || 0) - G.t; return w > 0 && w <= POTCD ? w : 0; };
// 무기 종류마다 쓰는 동작
const KMV = { sword: 'c', dagger: 'd', shield: 's', gaunt: 'g', bow: 'b', staff: 'm' };
// 양손에 든 무기는 한 박자 뒤에 한 번 더 벤다
function offCut(p, e, d0) { const o = GEAR[offW()], m = GEAR[effW()], k = .3 + .12 * Math.min(1.3, (o?.at || 8) / (m?.at || 10)); fxTimer(75, () => { if (G.player !== p || e.dead || e.gone || !G.controls) return; const d = Math.max(1, Math.round(d0 * k * rnd(.92, 1.08))); if (e.hurtBy(p, d, { kb: p.face * .3 }) === 'block') return; AU.swing('blade'); addFx('spark', e.x + rnd(-4, 4), e.z, (e.y || 0) + Math.min(14, (e.ht || 24) * .4), { row: 0 }); if (e.showNum !== 0) addFx('num', e.x + 8, e.z, (e.y || 0) + Math.min(60, e.ht || 24) + 2, { s: d, c: 'g' }); }); }
const fxTimer = (ms, f) => G.fx.push({ z: 0, t: 0, life: ms + 30, draw() { if (this.t >= ms && !this.did) { this.did = 1; f(); } } });
class Hero extends Actor {
  mv(n) { const k = this.lis ? 0 : KMV[WPN[this.wpn]?.kind]; if (!k) return n; if (n === 'heavy') return 'heavy' + k; if (/^atk[123]$/.test(n)) return k === 'b' ? 'atkb1' : 'atk' + k + n.slice(3); return n; }
  constructor(x, z, o = {}) { super(H.body, x, z, { wpn: effW(), kid: H.body === 'ark8', ...o }); gearLoad(); this.lis = /^lisette/.test(H.body); this.st = 'free'; const d = derive(); this.hp = d.hp; this.mp = d.mp; this.sp = d.sp; this.hero = 1; this.combo = 0; this.inv = 0; this.buff = 0; this.awake = 0; this.focus = 0; this.lagHp = 1; }
  refresh() { this.lis = /^lisette/.test(H.body); this.spr = H.body; this.wpn = effW(); gearLoad(); this.kid = H.body === 'ark8'; }
  go(st, an) { this.st = st; if (an) this.set(an, 1); this.ft = 0; this.fi = 0; this.hitSet = null; this.shot = 0; this.trail = false; }
  tick(dt) {
    const D = this.D = derive(), s = dt / 1000; this.at += dt; this.flash -= dt; this.inv -= dt; this.focus -= dt; if (this.buff > 0) { this.buff -= dt; if (this.buff <= 0) this.aura = this.awake > 0; } if (this.awake > 0) { this.awake -= dt; this.hp = Math.min(D.hp, this.hp + D.hp * .05 * s); if (this.awake <= 0) this.aura = this.buff > 0; }
    if (this.st !== 'dead') { this.hp = Math.min(D.hp, this.hp + D.hpr * s); this.mp = Math.min(D.mp, this.mp + D.mpr * s); if (!/atk|heavy|dodge|guard/.test(this.st)) this.sp = Math.min(D.sp, this.sp + D.spr * s); }
    if (G.controls) { this.rise = null; this.control(dt, D); } else { if (this.st !== 'free' && this.st !== 'dead' && this.st !== 'down') { this.go('free', this.armed ? 'idle' : 'stand'); this.y = 0; } this.fix = this.fixed ?? null; if (this.sitTick(dt)) return; if (this.goto) this.stepTo(dt); if (/walk|run/.test(this.anim)) { this.stepT -= dt; if (this.stepT <= 0) { this.stepT = this.anim === 'run' ? 235 : 340; AU.step(ground(this.x, this.z)); } } }
    H.time += s;
  }
  use(n) { if (this.sp < n * .5) return false; this.sp = Math.max(0, this.sp - n); train('END', n * .012); return true; }
  move(vx, vz, dt) { const k = dt / 16.7, b = G.bounds || [0, G.scene.w]; let nx = this.x + vx * k, nz = this.z + vz * k * .72; nx = clamp(nx, b[0] + 10, b[1] - 10); nz = clamp(nz, ZMIN, ZMAX); const q = solid(this.x, this.z); if (q || !solid(nx, this.z)) this.x = nx; if (q || !solid(this.x, nz)) this.z = nz; }
  control(dt, D) {
    const ax = (inp.down.right ? 1 : 0) - (inp.down.left ? 1 : 0), az = (inp.down.down ? 1 : 0) - (inp.down.up ? 1 : 0), fight = this.armed, P = G.perm || {}; this.fix = null;
    if (Math.abs(this.kx) > .05) { this.move(this.kx, 0, dt); this.kx *= Math.pow(.86, dt / 16.7); }
    if (hit('item') || !H.spin && hit('sk2')) this.potion(D);
    if (this.y > 0 || this.vy > 0) { this.y += this.vy * dt / 16.7; this.vy -= .26 * dt / 16.7; if (this.y <= 0) { this.y = 0; this.vy = 0; AU.fx('land'); this.dust(); if (this.st === 'jump' || this.st === 'jatk') this.go('free'); } }
    switch (this.st) {
      case 'free': {
        const dist = a => Math.abs(a.x - this.x) + Math.abs(a.z - this.z) * 1.4 - (a.kind === 'item' ? 12 : 0) + (a.fol ? 14 : 0); const near = this.near = hotNear(this) ? undefined : G.actors.filter(a => a.talk && Math.abs(a.x - this.x) < 26 && Math.abs(a.z - this.z) < 18).sort((a, b) => dist(a) - dist(b))[0];
        if (near && (peek('atk') || peek('ok'))) { flush(); near.talk(near); return; } if (peek('ok')) hit('ok');
        if (fight) {
          if (P.heavy !== 0 && know('heavy') && hit('heavy')) return this.startHeavy(D);
          if (hit('atk')) { if (this.ctx && this.ctx()) return; return this.startAtk('atk1', D); }
          if (H.spin) { if (P.skill !== 0) for (let i = 0; i < skN(); i++) if (hit(SKB[i]) && useSkill(this, i, D)) return; } else if (P.skill !== 0 && hit('skill')) return this.reinforce(D);
          if (P.guard !== 0 && know('guard') && inp.down.guard && this.sp > 4) { this.go('guard', 'guard'); this.gt = 0; hit('guard'); return; }
        }
        if (P.dodge !== 0 && know('dodge') && hit('dodge')) return this.startDodge(ax, az, D);
        if (P.jump !== 0 && hit('jump')) { this.vy = 3.9; this.y = .1; this.go('jump', 'jump'); AU.fx('jump'); return; }
        const v = 1.55 * D.mspd * (this.kid ? .86 : 1) * (this.slow || 1);
        if (ax || az) { const n = ax && az ? .78 : 1; this.move(ax * v * n, az * v * n, dt); if (ax) this.face = ax; this.rate = D.mspd; this.set(this.slow ? 'walk' : 'run'); this.stepT -= dt; if (this.stepT <= 0) { this.stepT = 235 / D.mspd; AU.step(ground(this.x, this.z)); this.dust(-this.face * 4); } } else { this.set(fight ? 'idle' : this.weak ? 'kneel' : 'stand'); this.stepT = 60; }
        break;
      }
      case 'jump': if (ax || az) { this.move(ax * 1.5 * D.mspd, az * 1.2, dt); if (ax) this.face = ax; } this.set('jump'); this.fix = this.vy > 0 ? 0 : 1; if (fight && hit('atk')) { this.go('jatk', 'jatk'); AU.swing(WPN[this.wpn].cls); } break;
      case 'atk1': case 'atk2': case 'atk3': case 'jatk': this.swing(dt, D); break;
      case 'charge': { this.ft += dt; this.fix = this.ft < 70 ? 0 : 1; const full = 620; if (this.ft > full && !this.chg) { this.chg = 1; AU.tone(990, .08, { v: .05 }); addFx('spark', this.x + this.face * -4, this.z, 38, { row: 0 }); } if (ax) this.face = ax; if ((!inp.down.heavy && this.ft > 110) || this.ft > 2400) { const mul = this.ft > full ? 1.45 : 1; G.onRelease?.(this.ft); { const a = this.mv('heavy'); this.go('heavy', MOVES[a].an || a); } this.fi = 2; this.mul = mul; if (mul > 1) borea(this, D); AU.swing(WPN[this.wpn].cls === 'wood' ? 'wood' : 'great'); } if (P.dodge !== 0 && hit('dodge')) this.startDodge(ax, az, D); break; }
      case 'heavy': this.swing(dt, D); break;
      case 'sk': skTick(this, dt, D); break;
      case 'lunge': this.lungeTick(dt, D); break;
      case 'dodge': { this.ft += dt; const T = 330, p = this.ft / T; this.fix = Math.min(3, p * 4 | 0); this.move(this.dx * 3.3 * (1 - p * .55) * D.mspd, this.dz * 3 * (1 - p * .55), dt); if (p >= 1) { this.dust(); this.go('free'); } break; }
      case 'guard': this.gt += dt; if (ax) this.face = ax; if (!inp.down.guard || this.sp <= 0) this.go('free'); else if (know('heavy') && hit('atk') && this.bind > 0) this.startAtk('atk3', D); this.bind -= dt; break;
      case 'hurt': this.ft += dt; this.fix = this.ft < 90 ? 0 : 1; if (this.ft > 240) this.go('free'); break;
      case 'down': this.ft += dt; this.fix = this.ft < 130 ? 0 : 1; if (this.ft > 640) { this.inv = 600; this.go('free'); } break;
      case 'dead': this.ft += dt; this.fix = this.ft < 200 ? 0 : 1; break;
    }
  }
  startAtk(n, D) { const a = this.mv(n), m = MOVES[a]; this.weakHit = !this.use(m.sp); this.go(n, m.an || a); this.mul = 1; }
  startHeavy(D) { if (this.lis) return this.lunge(D); if (this.sp < 10) { AU.ui('no'); this.spFlash = 300; return; } { const a = this.mv('heavy'); this.use(MOVES[a].sp); this.go('charge', MOVES[a].an || a); } this.chg = 0; }
  startDodge(ax, az, D) { if (this.sp < 8) { this.spFlash = 300; AU.ui('no'); return; } this.use(14 - Math.min(5, D.mspd * 2)); if (!ax && !az) ax = -this.face; const n = Math.hypot(ax, az); this.dx = ax / n; this.dz = az / n; if (ax) this.face = ax; this.go('dodge', 'dodge'); this.inv = Math.max(this.inv, 270); this.dodgeT = G.t; AU.fx('dodge'); this.dust(); train('AGI', .35); G.onDodge?.(); }
  reinforce(D) { if (this.lis) return this.ruru(D); if (!know('body')) return; const c = 10 * Math.max(.5, 1 - H.st.MCT * .012 - pf('mana') * .015); if (this.buff > 0) return; if (this.mp < c) { this.mpFlash = 300; AU.ui('no'); return; } this.mp -= c; this.buff = 8000 + pf('body') * 300; this.aura = 1; this.flash = 80; this.flashC = '#78bce4'; AU.fx('heal'); prof('body', 5); prof('mana', 4); train('MAG', 1.6); train('MCT', 2.2); }
  // ── 리제트의 기술 ──
  // 질풍 찌르기: 적 사이를 꿰뚫고 지나간다. 회피에 성공한 직후라면 세 번 찌른다
  lunge(D) { if (this.sp < 12) { AU.ui('no'); this.spFlash = 300; return; } this.use(14); const ax = (inp.down.right ? 1 : 0) - (inp.down.left ? 1 : 0); if (ax) this.face = ax; this.tri = this.focus > 0 ? 3 : 1; this.focus = 0; this.go('lunge', 'atk3'); this.hitSet = new Set(); this.shown = 0; this.inv = Math.max(this.inv, 330); AU.fx('dodge'); AU.swing('blade'); this.dust(); if (this.tri > 1) addFx('num', this.x, this.z, 40, { s: '연속 찌르기', c: 'b' }); }
  lungeTick(dt, D) {
    this.ft += dt; const t = this.ft, go = 70, end = 230; this.fix = t < go ? 0 : t < end ? 2 : 4; this.trail = t >= go && t < end + 40;
    if (t >= go && t < end) {
      this.move(this.face * 7.2, 0, dt); if ((this.shown += dt) > 34) { this.shown = 0; addFx('spark', this.x - this.face * 14, this.z, 16, { row: 2 }); }
      for (const e of [...G.actors]) { if (e === this || !(e instanceof Foe) || e.dead || this.hitSet.has(e)) continue; const dx = (e.x - this.x) * this.face; if (dx > -14 && dx < 26 + e.hr && Math.abs(e.z - this.z) < 15) { this.hitSet.add(e); const n = this.tri; for (let i = 0; i < n; i++) setTimeout(() => { if (G.player !== this || e.dead || !G.controls) return; const cr = Math.random() * 100 < D.crit + 15, d = Math.max(1, Math.round(D.atk * (n > 1 ? 1.35 : 1.9) * rnd(.94, 1.06) * (cr ? D.cdmg / 100 : 1) - (e.def || 0) * .5)); if (e.hurtBy(this, d, { kb: this.face * .7, hv: 1, cr }) === 'block') { AU.clang(); return; } AU.impact('blade', e.mat || 'flesh', 1); stop(48); shake(2, 100); addFx('spark', e.x, e.z, 12 + i * 5, { row: 2 }); addFx('num', e.x + rnd(-6, 6), e.z, Math.min(60, e.ht || 24) + 4 + i * 8, { s: d, c: cr ? 'y' : 'w', big: cr }); }, i * 85); } }
    }
    if (t > end + 60 && know('dodge') && hit('dodge')) { const ax = (inp.down.right ? 1 : 0) - (inp.down.left ? 1 : 0), az = (inp.down.down ? 1 : 0) - (inp.down.up ? 1 : 0); return this.startDodge(ax, az, D); } if (t > end + 150) this.go('free');
  }
  // 루루의 마력탄: 가까운 적 셋을 맞혀 잠깐 앞이 안 보이게 만든다
  ruru(D) {
    if ((this.ruT || 0) > G.t) { AU.ui('no'); return; } if (this.mp < 8) { this.mpFlash = 300; AU.ui('no'); return; } this.mp -= 8; this.ruT = G.t + 5000; AU.fx('squeak'); addFx('num', this.x, this.z, 44, { s: '캬!', c: 'y' });
    const es = G.actors.filter(e => e instanceof Foe && !e.dead && !e.gone && (!e.wild || e.hot || Math.abs(e.x - this.x) < 150)).sort((a, b) => Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z)).slice(0, 3); for (let i = 0; i < 3; i++) { const e = es[i % Math.max(1, es.length)]; G.fx.push(bolt(this, e, i, D)); }
  }
  potion(D) { if (G.perm?.item === 0 || H.pot <= 0 || this.hp >= D.hp || this.st === 'dead') { AU.ui('no'); return; } if (potWait() > 0) { AU.ui('no'); G.potFlash = 300; return; } G.potT = G.t + POTCD; H.pot--; this.hp = Math.min(D.hp, this.hp + D.hp * .45); addFx('num', this.x, this.z, 34, { s: '+' + Math.round(D.hp * .45), c: 'n' }); AU.fx('heal'); }
  swing(dt, D) {
    const n = this.st, m = MOVES[this.mv(n)]; this.ft += dt * D.aspd * (this.awake > 0 ? 1.2 : 1); if (this.fi === 0 && this.ft === 0) AU.swing(WPN[this.wpn].cls);
    if (this.ft >= m.d[this.fi]) { this.ft -= m.d[this.fi]; this.fi++; if (this.fi === m.act[0] && n !== 'heavy') AU.swing(WPN[this.wpn].cls); if (this.fi >= m.d.length) { if (n === 'jatk') { this.fi = m.d.length - 1; } else return this.go('free'); } }
    this.fix = this.fi; this.trail = this.fi >= m.act[0] && this.fi <= m.act[1] + 1; const on = this.fi >= m.act[0] && this.fi <= m.act[1];
    if (on && !m.air) { const e = this.hitSet?.size; if (!e) this.move(this.face * m.step, 0, dt); }
    if (m.air) this.move(this.face * 1.1, 0, dt);
    if (m.shoot) { if (on && !this.shot) { this.shot = 1; if (m.shoot > 2) { orbShot(this, D, m); this.kx = -this.face * .4; return; } const hv = m.shoot > 1; AU.swing('blade'); arrow(this, { v: hv ? 9 : 7, far: hv ? 300 : 230, pierce: hv, hv, hit: e => { this.mul2 = 1; this.strike(e, m, D); } }); this.kx = -this.face * (hv ? 1.6 : .5); } }
    else if (on) { this.hitSet ||= new Set(); const reach = (this.kid ? 24 : 12 + WPN[this.wpn].len), hv = m.hv; for (const e of [...G.actors, ...(G.targets || [])]) { if (e === this || !e.hurtBy || e.dead || this.hitSet.has(e)) continue; const dx = (e.x - this.x) * this.face; if (dx > -8 && dx < reach + e.hr && Math.abs(e.z - this.z) < 13 + (e.zr || 0) && this.y < (e.ht || 24) + (e.y || 0) && (e.y || 0) < 40) { this.hitSet.add(e); this.strike(e, m, D); } } }
    if (n !== 'jatk' && this.fi >= m.cancel || (this.fi >= m.act[1] && this.hitSet?.size && n !== 'heavy' && this.ft > 20)) { const ax = (inp.down.right ? 1 : 0) - (inp.down.left ? 1 : 0), az = (inp.down.down ? 1 : 0) - (inp.down.up ? 1 : 0), P = G.perm || {}; if (know('dodge') && P.dodge !== 0 && hit('dodge')) { if (ax) this.face = ax; return this.startDodge(ax, az, D); } if (know('heavy') && P.heavy !== 0 && hit('heavy')) { if (ax) this.face = ax; return this.startHeavy(D); } if (H.spin && P.skill !== 0) for (let i = 0; i < skN(); i++) if (hit(SKB[i], 300)) { if (ax) this.face = ax; if (useSkill(this, i, D)) return; } if (m.next && !G.noCombo && hit('atk')) { if (ax) this.face = ax; return this.startAtk(m.next, D); } if (this.fi >= m.cancel && (ax || az) && this.ft > 30) return this.go('free'); }
  }
  strike(e, m, D) {
    const cr = Math.random() * 100 < D.crit || this.focus > 0, w = WPN[this.wpn], bk = w.kind === 'dagger' && e.face && (e.x - this.x) * e.face > 0; let d = D.atk * m.m * (bk ? 1.5 : 1) * (this.mul || 1) * rnd(.92, 1.08) * (cr ? D.cdmg / 100 : 1) * (this.weakHit ? .6 : 1) * (isMage() ? MAGEHIT : 1); d = Math.max(1, Math.round(d - (e.def || 0) * .6)); this.focus = 0;
    const r = e.hurtBy(this, d, { kb: m.kb * this.face * (this.awake > 0 ? 1.5 : 1), hv: m.hv, cr, move: this.st, up: m.up, stun: m.stun }); if (bk && r !== 'block' && r !== 'miss' && this.st !== 'atk2') addFx('num', e.x, e.z, Math.min(60, e.ht || 24) + 18, { s: '급소', c: 'y' }); if (r === 'block') { AU.clang(); stop(50); shake(1, 80); addFx('spark', (this.x + e.x) / 2, e.z, 16, { row: 1 }); this.kx = -this.face * 1.4; return; } if (r === 'miss') return;
    AU.impact(w.cls, e.mat || 'flesh', m.hv); stop(m.hs + (cr ? 5 : 0)); shake(m.hv ? 3 : cr ? 2 : 1, m.hv ? 170 : 100); addFx('spark', e.x - this.face * 3, e.z, (e.y || 0) + Math.min(18, (e.ht || 24) * .55), { row: w.slash === 'ice' || this.awake > 0 ? 2 : 0 }); if (e.showNum !== 0) addFx('num', e.x + rnd(-4, 4), e.z, (e.y || 0) + Math.min(60, e.ht || 24) + 4, { s: d, c: cr ? 'y' : 'w', big: cr });
    if (isDual() && !m.shoot && !this.lis && !e.dead) offCut(this, e, d);
    train('STR', m.hv ? .5 : .22); prof('sword', .5); if (w.cls === 'great' || w.kind) prof('great', .7); if (heroArm() === 'one') prof('one', .7); if (H.spin) wxp(1);
  }
  hurtFrom(e, dmg, o = {}) {
    if (this.st === 'dead' || !G.controls) return 'miss'; const D = this.D || derive();
    if (this.wall > G.t) dmg *= .45; if (this.inv > 0) { if (this.st === 'dodge' && G.t - this.dodgeT < 190 && !this.pd) { this.pd = 1; setTimeout(() => this.pd = 0, 400); this.focus = 900; addFx('num', this.x, this.z, 36, { s: '회피', c: 'b' }); AU.tone(1320, .1, { type: 'sine', v: .09 }); train('AGI', 1.2); G.onEvade?.(e); } return 'miss'; }
    const front = (e.x - this.x) * this.face > -4;
    if (this.st === 'guard' && front && !o.unblock) {
      if (this.gt < 140 + pf('guard') * 4 + (offKind() === 'shield' ? 50 : 0)) { AU.parry(); stop(80); shake(2, 110, 0); haptic([14, 30, 26]); this.flash = 70; this.flashC = '#f8dc74'; addFx('spark', this.x + this.face * 12, this.z, 18, { row: 0 }); addFx('num', this.x, this.z, 36, { s: '받아치기', c: 'y' }); this.sp = Math.min(D.sp, this.sp + 12); this.focus = 900; this.bind = 700; e.stagger?.(know('bind') ? 1300 : 850); if (know('third') && this.wpn === 'azure') { frost(e.x, e.z, 26, 9); AU.fx('ice'); e.hurtBy?.(this, Math.round(dmg * 1.6 + D.atk * 1.1), { kb: this.face * 3, hv: 1 }); } prof('guard', 5); G.onParry?.(e); return 'parry'; }
      const sh = offKind() === 'shield', c = (8 + dmg * .5) * (sh ? .6 : isDual() ? 1.15 : 1); this.sp -= c * (1 - pf('guard') * .02); train('END', .4); AU.clang(); stop(45); shake(1, 90); this.kx = -this.face * 1.6; addFx('spark', this.x + this.face * 10, this.z, 16, { row: 1 }); prof('guard', 2); G.onGuard?.(e); if (this.sp <= 0) { this.sp = 0; this.go('hurt', 'hurt'); } this.hp -= Math.max(0, Math.round((dmg - D.def) * (offKind() === 'shield' ? .08 : .18))); if (this.hp <= 0) this.die(); return 'guard';
    }
    const k = o.magic ? D.res : D.def; let d = Math.max(1, Math.round(dmg * rnd(.92, 1.08) - k * .6)); if (this.awake > 0) d = Math.ceil(d * .35); this.hp -= d; train('VIT', .5 + d * .03); this.flash = 80; this.flashC = '#cc5444'; this.inv = this.awake > 0 ? 200 : 460; AU.fx('hurt'); stop(o.hv ? 90 : 55); shake(o.hv ? 3 : 2, 150); addFx('spark', this.x, this.z, 16, { row: 1 }); addFx('num', this.x, this.z, 32, { s: d, c: 'r' }); G.onHurt?.();
    if (this.hp <= 0) { this.die(); return 'hit'; } if (this.awake > 0 || (o.light && Math.random() < .6)) return 'hit';
    this.face = sgn(e.x - this.x); this.kx = -this.face * (o.hv ? 3.6 : 1.8); this.y = 0; this.vy = 0; if (o.hv) this.go('down', 'down'); else this.go('hurt', 'hurt');
    if (know('dragon') && !G.usedDragon && this.hp < D.hp * .28 && G.dragonOK) { G.usedDragon = 1; this.awaken(5200 + pf('dragon') * 300); } return 'hit';
  }
  awaken(ms) { this.awake = ms; this.aura = 1; this.flash = 110; this.flashC = '#78bce4'; AU.fx('dragon'); shake(2, 260); this.inv = 500; }
  die() { this.hp = 0; this.go('dead', 'down'); this.awake = 0; this.aura = 0; AU.fx('thud'); G.onDeath?.(); }
}
// 보레아스의 칙령: 이야기에서 깨우친 검식을 실제로 쓴다
function frost(x, z, rx, rz) { G.fx.push({ z: 143, t: 0, life: 900, draw(g, cx) { const k = this.t / 900; g.fillStyle = k < .15 ? '#f8f4ec' : k < .5 ? '#b4e4f4' : '#4c8cc4'; for (let j = -rz; j <= rz; j += 2) { const w = rx * Math.sqrt(1 - (j / (rz + 1)) ** 2) | 0; for (let i = -w + ((j & 2) ? 2 : 0); i < w; i += 5) if (((i * 7 + j * 13) & 15) / 16 > k - .1) g.fillRect(Math.round(x - cx) + i, z + j, 3, 1); } } }); for (let i = 0; i < 5; i++) addFx('spark', x + rnd(-rx, rx), z + rnd(-rz, rz), 6, { row: 2 }); }
function borea(p, D) {
  if (!know('first') || p.wpn !== 'azure') return; if (p.mp < 9) { p.mpFlash = 300; return; } p.mp -= 9; const two = know('second') && p.buff > 0; AU.fx('ice'); flash(40, '#b4e4f4'); shake(2, 200); prof('dragon', 1); train('MCT', .8);
  setTimeout(() => { if (G.player !== p || p.st === 'dead') return; if (two) frost(p.x, p.z, 96, 30); else for (let i = 0; i < 5; i++) frost(p.x + p.face * (26 + i * 30), p.z, 18, 5); for (const e of [...G.actors]) { if (e === p || !(e instanceof Foe) || e.dead) continue; const dx = (e.x - p.x) * p.face, dz = Math.abs(e.z - p.z); if (two ? Math.hypot(dx, dz * 2.4) < 100 + e.hr : dx > -6 && dx < 165 + e.hr && dz < 17) { const d = Math.round(D.atk * (two ? 1.7 : 1.9) * rnd(.94, 1.06)); if (e.hurtBy(p, d, { kb: p.face * 3, hv: 1 }) !== 'block') addFx('num', e.x, e.z, 34, { s: d, c: 'b' }); } } }, 90);
}
// 바닥에 먼저 표시가 뜨고, 잠시 뒤 터지는 공격
function zone(x, z, rx, rz, ms, dmg, o = {}) {
  G.fx.push({ z: 142, t: 0, life: ms + 240, id: 'zone', X: x, Z: z, rx, rz, draw(g, cx) { const on = this.t >= ms, k = Math.min(1, this.t / ms), c = on ? o.hot || '#8860b0' : (G.t / 90 | 0) % 2 ? '#a43438' : '#74202c'; g.fillStyle = c; for (let j = -rz; j <= rz; j++) { const w = o.line ? rx : rx * Math.sqrt(1 - (j / (rz + 1)) ** 2) | 0, X = Math.round(x - cx); if (on) { if ((j + this.t / 30 | 0) % 2) g.fillRect(X - w, z + j, w * 2, 1); } else { g.fillRect(X - w, z + j, 2, 1); g.fillRect(X + w - 2, z + j, 2, 1); if (Math.abs(j) === rz) g.fillRect(X - w, z + j, w * 2, 1); if ((j + rz) % 3 === 0) g.fillRect(X - w * k | 0, z + j, w * 2 * k | 0, 1); } }
    if (on && !this.did) { this.did = 1; shake(2, 160); AU.fx(o.snd || 'flash'); for (let i = 0; i < 4; i++) addFx('dust', x + rnd(-rx, rx) * .7, z + rnd(-rz, rz), 0); const p = G.player; if (G.controls && p) { const dx = (p.x - x) / (rx + 4), dz = (p.z - z) / (rz + 3); if (o.line ? Math.abs(dx) < 1 && Math.abs(dz) < 1 : dx * dx + dz * dz < 1) p.hurtFrom({ x: x + (p.x > x ? -1 : 1) }, dmg, { hv: 1, unblock: 1, magic: 1 }); } } } });
}
// ───────── 적 ─────────
const FOE = {
  rat: { spr: 'rat', hp: 52, poise: 36, atk: 7, spd: 1.25, reach: 11, wind: 260, act: 120, rec: 420, cd: 480, xp: 7, hr: 6, ht: 10, light: 1, leap: 1, snd: 'squeak' },
  wolf: { spr: 'wolf', hp: 96, poise: 40, atk: 14, spd: 1.55, reach: 26, wind: 380, act: 200, rec: 480, cd: 700, xp: 16, hr: 12, ht: 22, leap: 2.6, snd: 'growl' },
  boar: { spr: 'boar', hp: 1500, atk: 24, spd: .95, reach: 100, wind: 620, act: 620, rec: 820, cd: 650, xp: 44, hr: 15, ht: 24, charge: 3.6, hv: 1, poise: 60, snd: 'growl' },
  ape: { spr: 'ape', hp: 2200, atk: 30, spd: 1, reach: 30, wind: 520, act: 130, rec: 720, cd: 520, xp: 80, hr: 14, ht: 38, hv: 1, poise: 90, snd: 'roar' },
  crab: { spr: 'crab', hp: 460, atk: 22, spd: .7, reach: 28, wind: 520, act: 130, rec: 900, cd: 650, xp: 50, hr: 17, ht: 22, mat: 'shell', def: 14, poise: 80, shell: 1 },
  // 다른 무기를 쓰는 무리. qk: 퀘스트와 의뢰에서는 같은 무리로 센다
  archer: { spr: 'bandit', qk: 'bandit', hp: 110, atk: 11, spd: 1.05, reach: 200, wind: 620, act: 120, rec: 520, cd: 1100, xp: 19, wpn: 'bw1', mv: 'atkb1', shoot: 1, poise: 30 },
  cutter: { spr: 'thug', qk: 'bandit', hp: 120, atk: 8, spd: 1.55, reach: 20, wind: 260, act: 90, rec: 420, cd: 620, xp: 19, wpn: 'dg1', combo: ['atkd1', 'atkd2', 'atkd3'], poise: 34 },
  guarder: { spr: 'bandit2', qk: 'bandit', hp: 240, atk: 12, spd: .95, reach: 22, wind: 420, act: 120, rec: 560, cd: 760, xp: 26, wpn: 'sh1', combo: ['atks1', 'atks3'], guard: .42, poise: 70 },
  boxer: { spr: 'thug2', qk: 'bandit', hp: 170, atk: 9, spd: 1.35, reach: 20, wind: 280, act: 90, rec: 460, cd: 640, xp: 23, wpn: 'gl1', combo: ['atkg1', 'atkg2', 'atkg3'], poise: 48 },
  gobow: { spr: 'goblin', qk: 'goblin', hp: 90, atk: 8, spd: 1.15, reach: 180, wind: 600, act: 110, rec: 500, cd: 1200, xp: 15, wpn: 'bw1', mv: 'atkb1', shoot: 1, poise: 26 },
  crowbow: { spr: 'crow', qk: 'crow', hp: 480, atk: 40, spd: 1.15, reach: 200, wind: 580, act: 120, rec: 500, cd: 1150, xp: 70, wpn: 'bw2', mv: 'atkb1', shoot: 1, poise: 50 },
  crowdg: { spr: 'crow', qk: 'crow', hp: 540, atk: 34, spd: 1.6, reach: 22, wind: 260, act: 90, rec: 420, cd: 620, xp: 72, wpn: 'dg3', combo: ['atkd1', 'atkd2', 'atkd3'], poise: 60 },
  dollsh: { spr: 'doll', qk: 'doll', hp: 250, poise: 80, atk: 12, spd: .95, reach: 22, wind: 420, act: 120, rec: 540, cd: 740, xp: 26, wpn: 'sh2', combo: ['atks1', 'atks2'], guard: .4, mat: 'wood', drop: 'part' },
  goblin: { spr: 'goblin', hp: 130, poise: 42, atk: 9, spd: 1.15, reach: 20, wind: 320, act: 110, rec: 460, cd: 560, xp: 14, wpn: 'dagger', mv: 'atk1' },
  bandit: { spr: 'bandit', hp: 150, atk: 11, spd: 1.05, reach: 24, wind: 380, act: 110, rec: 480, cd: 620, xp: 17, wpn: 'iron', mv: 'atk1', poise: 48 },
  bandit2: { spr: 'bandit2', hp: 300, atk: 17, spd: .95, reach: 26, wind: 480, act: 120, rec: 560, cd: 620, xp: 34, wpn: 'club', mv: 'heavy', hv: 1, poise: 50 },
  dummy: { spr: 'dummy', hp: 60, atk: 0, spd: 0, reach: 0, xp: 2, mat: 'wood', idle: 1, poise: 999 },
  duel: { spr: 'fighter', hp: 900, atk: 19, spd: 1.25, reach: 27, wind: 320, act: 110, rec: 420, cd: 430, xp: 60, wpn: 'iron', combo: ['atk1', 'atk2'], guard: .28, poise: 60 },
  golem: { spr: 'golem', hp: 1300, atk: 46, spd: .8, reach: 30, wind: 560, act: 130, rec: 820, cd: 700, xp: 90, hr: 15, ht: 38, hv: 1, poise: 120, mat: 'shell', def: 22 },
  titan: { spr: 'titan', hp: 9000, atk: 62, spd: 1, reach: 46, wind: 640, act: 140, rec: 880, cd: 620, xp: 420, hr: 22, ht: 60, hv: 1, poise: 260, snd: 'roar', slam: 1 },
  dwolf: { spr: 'wolf', hp: 420, poise: 60, atk: 40, spd: 1.7, reach: 26, wind: 360, act: 200, rec: 460, cd: 640, xp: 46, hr: 12, ht: 22, leap: 2.8, snd: 'growl' },
  warlock: { spr: 'warlock', hp: 4600, atk: 52, spd: 1, reach: 24, wind: 420, act: 120, rec: 520, cd: 900, xp: 260, poise: 160, wpn: 'dagger', mv: 'atk1', cast: 1500 },
  crow: { spr: 'crow', hp: 620, atk: 48, spd: 1.2, reach: 22, wind: 360, act: 110, rec: 460, cd: 620, xp: 70, wpn: 'dagger', mv: 'atk1', poise: 70 },
  crowm: { spr: 'crow', hp: 480, atk: 44, spd: .8, reach: 18, wind: 400, act: 110, rec: 600, cd: 1200, xp: 80, wpn: 'stick', mv: 'atk1', poise: 50, cast: 2100, far: 1 },
  wraith: { spr: 'wraith', hp: 7000, atk: 60, spd: 1.35, reach: 28, wind: 400, act: 130, rec: 520, cd: 620, xp: 300, hr: 13, ht: 36, poise: 180, cast: 2600 },
  chimera: { spr: 'chimera', hp: 14000, atk: 70, spd: .95, reach: 44, wind: 620, act: 140, rec: 760, cd: 600, xp: 0, hr: 21, ht: 58, hv: 1, poise: 300, slam: 1 },
  thugx: { spr: 'thug2', hp: 520, atk: 40, spd: 1.1, reach: 24, wind: 380, act: 110, rec: 480, cd: 600, xp: 55, wpn: 'club', mv: 'atk1', poise: 60 },
  bigrat: { spr: 'rat', hp: 190, poise: 60, atk: 26, spd: 1.35, reach: 11, wind: 260, act: 120, rec: 420, cd: 480, xp: 26, hr: 6, ht: 10, light: 1, leap: 1, snd: 'squeak' },
  drake: { spr: 'drake', hp: 16000, atk: 74, spd: .55, reach: 92, wind: 760, act: 160, rec: 900, cd: 900, xp: 0, hr: 40, ht: 90, hv: 1, poise: 900, snd: 'roar', slam: 1, mat: 'shell', def: 20 },
  bcrab: { spr: 'crab', hp: 1000, atk: 44, spd: .75, reach: 28, wind: 520, act: 130, rec: 900, cd: 650, xp: 85, hr: 17, ht: 22, mat: 'shell', def: 20, poise: 100, shell: 1 }
};
class Foe extends Actor {
  constructor(k, x, z, o = {}) { const d = { ...FOE[k], ...o }; super(d.spr, x, z, { armed: true, face: -1, ...d }); this.k = k; if (H.spin && !this.idle && !o.even) { const n = k !== 'duel' && k !== 'dragon'; this.hp = Math.round(this.hp * (o.wild ? 1.05 : n ? 1.42 : 1.22) * (!o.wild && k !== 'dragon' ? isArms() && wkind() !== 'bow' ? /shield|gaunt/.test(wkind()) ? 1.1 : 1.25 : isMage() ? 1.35 : 1 : 1) * (k === 'dragon' ? dragK() : 1)); this.atk = Math.round(this.atk * (o.wild ? 1.12 : n ? 1.46 : k === 'dragon' ? 1.45 * dragA() : 1.32)); } else if (!H.spin && !this.idle && !o.even && !o.wild && k !== 'duel' && k !== 'dragon' && this.hp < 1400 && (REC[H.ch] || 1) > 3) { this.hp = Math.round(this.hp * 1.36); this.atk = Math.round(this.atk * 1.34); } this.mhp = this.hp; this.s = 'idle'; this.tm = rnd(200, 700); this.cdT = rnd(200, d.cd || 500); this.bar = d.bar ?? 1; this.po = 0; this.anim = 'idle'; this.hr = d.hr || 7; this.ang = rnd(0, 6.3); this.wpn = d.wpn || 'none'; }
  get stunned() { return this.s === 'stag'; }
  stagger(ms) { if (this.boss && !this.canStag) ms *= .8; this.s = 'stag'; this.tm = ms; this.set('hurt'); this.trail = false; this.kx = sgn(this.x - G.player.x) * 1.6; }
  hurtBy(p, d, o) {
    if (this.wild && !this.hot) rouse(this);
    if (this.onHit) { const r = this.onHit(p, d, o); if (r) return r; }
    const open = this.s === 'stag' || this.s === 'rec'; if (this.shell && !open && !o.hv && (p.x - this.x) * this.face > 0 && Math.random() < .8) return 'block';
    if (this.guard && !open && this.s !== 'act' && this.s !== 'wind' && Math.random() < this.guard) { this.set('guard'); this.s = 'grd'; this.tm = 320; return 'block'; }
    this.hp -= d; this.flash = 75; this.flashC = '#f8f4ec'; if (this.snd2) AU.fx(this.snd2); this.po += d * (o.hv ? 1.6 : 1); const P = this.poise || 0; this.kx = o.kb * (P > 50 ? .25 : P ? .55 : 1);
    if (this.hp <= 0) return this.die(p, o); if (this.idle) { this.set('hurt', 1); this.s = 'hurt'; this.tm = 160; return; }
    // 강공격을 잇달아 맞으면 밀리고 굳는 시간이 점점 짧아지고, 네 번째부터는 버틴다
    let hvk = 1; if (o.hv) { this.hvn = G.t - (this.hvT || -9999) < 1500 ? (this.hvn || 0) + 1 : 0; this.hvT = G.t; hvk = [1, .88, .74, .56][Math.min(3, this.hvn)]; this.kx *= hvk; if (this.hvn > 3 && this.s !== 'stag') { this.kx *= .5; if (this.s === 'idle' || this.s === 'rec') this.cdT = Math.min(this.cdT, 60); return; } }
    if (o.stun && this.s !== 'stag' && !(P > 180) && this.hvn < 2) { this.s = 'stag'; this.tm = o.stun; this.set('hurt', 1); this.trail = false; return; }
    if (this.s === 'stag') return; if (P && !o.hv && (this.s === 'wind' || this.s === 'act')) return; if (!P || this.po > P || o.hv) { this.po = 0; this.s = 'hurt'; this.tm = o.hv ? 350 * hvk : 240; if (o.hv) this.cdT = Math.min(this.cdT, 260); this.set('hurt', 1); this.trail = false; if (o.hv && !P) { this.vy = 2; this.y = .1; } else if (o.up && P < 90) { this.vy = 2.6; this.y = .1; } } else if (this.s === 'idle') this.cdT = Math.min(this.cdT, 300);
  }
  die(p, o) { this.hp = 0; this.dead = 1; this.s = 'dead'; this.tm = 900; this.set('down', 1); this.kx = (o?.kb || 1) * 1.3; this.trail = false; this.talk = null; if (this.mhp > 100) AU.fx('thud'); if (this.xp) { const n = killXp(this); addFx('num', this.x, this.z, (this.mon ? Math.min(50, this.ht || 24) : 40) + 12, { s: '경험치 +' + n, c: 'y', life: 1200 }); gainXp(n, 'kill'); } questKill(this.qk || FOE[this.k]?.qk || this.k); huntKill(FOE[this.k]?.qk || this.k); gearDrop(this); this.onDie?.(this); }
  tick(dt) {
    this.at += dt; this.flash -= dt; this.tm -= dt; const k = dt / 16.7, P = G.player; this.fix = null; if (this.goto) { this.stepTo(dt); return; }
    if (Math.abs(this.kx) > .05) { this.push(this.kx * k, 0); this.kx *= Math.pow(.86, k); } if (this.y > 0 || this.vy > 0) { this.y += this.vy * k; this.vy -= .26 * k; if (this.y <= 0) { this.y = 0; this.vy = 0; } }
    if (this.s === 'dead') { if (this.tm < 450) this.blink = 1; if (this.tm <= 0 && !this.keep) this.gone = 1; if (this.keep) this.blink = 0; return; }
    if (this.ai) return this.ai(dt, k, P); if (!P || P.st === 'dead' || !G.controls || G.stopAI) { if (this.s !== 'hurt' && this.s !== 'stag') { this.set('idle'); this.s = 'idle'; this.trail = false; return; } }
    if (this.wild && wildCalm(this, dt, k, P)) return; if (this.idle) { if (this.s === 'hurt' && this.tm <= 0) { this.s = 'idle'; this.set('idle'); } return; }
    if (this.cast && this.s === 'idle' && (this.castT = (this.castT ?? this.cast * .6) - dt) <= 0) { this.castT = this.cast * rnd(.8, 1.3); this.s = 'cast'; this.tm = 760; this.face = sgn(P.x - this.x); this.set(this.mon ? 'atk' : 'cast', 1); AU.fx('dragon'); const n = this.casts || 1; for (let i = 0; i < n; i++) zone(clamp(P.x + (i ? rnd(-70, 70) : 0), 20, G.scene.w - 20), clamp(P.z + (i ? rnd(-26, 26) : 0), 150, 218), 26, 10, 820 + i * 130, this.atk * .9, { hot: this.hot }); }
    this.think(dt, k, P);
  }
  push(dx, dz) { const b = G.bounds || [0, G.scene.w]; const nx = clamp(this.x + dx, b[0] + 8, b[1] - 8), nz = clamp(this.z + dz, ZMIN, ZMAX); if (!solid(nx, this.z, 4)) this.x = nx; else if (this.charge && this.s === 'act') { this.s = 'stag'; this.tm = 1200; this.set('hurt'); AU.fx('thud'); shake(2, 160); } if (!solid(this.x, nz, 4)) this.z = nz; }
  think(dt, k, P) {
    const tgt = this.tgt && !this.tgt.dead ? this.tgt : P, dx = tgt.x - this.x, dz = tgt.z - this.z, ad = Math.abs(dx); this.cdT -= dt;
    switch (this.s) {
      case 'idle': {
        this.face = sgn(dx); const busy = G.actors.filter(e => e !== this && (e.s === 'wind' || e.s === 'act') && !e.dead && !e.blocked).length, can = this.cdT <= 0 && busy < (G.maxAtk || 2);
        if (this.shoot) { if (can && ad < 200 && ad > 44 && Math.abs(dz) < 8) return this.begin(); } else if (can && ad < this.reach && Math.abs(dz) < 9 && (!this.charge || ad > 26)) return this.begin();
        if (this.charge && H.spin) { this.hug = ad < 30 && Math.abs(dz) < 14 ? (this.hug || 0) + dt : 0; if (this.hug > 800 && this.cdT <= 0) { this.hug = 0; this.s = 'cast'; this.tm = 700; this.set(this.mon ? 'atk' : 'heavy', 1); zone(this.x, this.z, 34, 13, 620, this.atk * .8, { hot: this.hot || '#b88c5c', snd: 'thud' }); return; } }
        let gx, gz; if (can) { const want = this.shoot ? 128 : this.far ? 92 : this.charge ? 74 : this.leap > 2 ? 44 : this.reach * .72; gx = tgt.x - this.face * want; const b = G.bounds || [0, G.scene.w]; if (gx < b[0] + 14 || gx > b[1] - 14) gx = tgt.x + this.face * want; gz = tgt.z; if (this.leap > 2 && ad < 56 && Math.abs(dz) < 9) return this.begin(); } else { this.ang += .008 * k * (this.x % 2 > 1 ? 1 : -1); gx = tgt.x + Math.cos(this.ang) * (62 + (this.hr * 2)); gz = tgt.z + Math.sin(this.ang) * 34; }
        gz = clamp(gz, ZMIN, ZMAX); let ex = gx - this.x, ez = gz - this.z; for (const e of G.actors) if (e !== this && e.mhp && !e.dead && Math.abs(e.x - this.x) < 13 && Math.abs(e.z - this.z) < 8) { ex += (this.x - e.x) * 2 + (this.x > e.x ? 6 : -6); ez += (this.z - e.z) * 2 + (this.z > e.z ? 3 : -3); }
        const d = Math.hypot(ex, ez); if (d > 5) { const v = this.spd * (can ? 1 : .6) * k; this.push(ex / d * v, ez / d * v * .75); this.set(this.mon ? 'walk' : can ? 'run' : 'walk'); this.rate = can ? 1.2 : .8; } else this.set('idle'); if (this.snd && Math.random() < .0011 * k) AU.fx(this.snd); break;
      }
      case 'wind': this.windPose(); if (this.tm <= 0) this.strikeNow(tgt); break;
      case 'act': this.actPose(dt, k, tgt); break;
      case 'rec': if (!this.mon) this.fix = this.frames()[1] - 1; else if (this.anim === 'atk') this.fix = 3; if (this.tm <= 0) { this.s = 'idle'; this.trail = false; this.cdT = this.cd * rnd(.7, 1.3); this.set('idle'); } break;
      case 'cast': this.fix = this.mon ? 1 : null; if (this.tm <= 0) { this.s = 'idle'; this.set('idle'); this.cdT = 400; } break;
      case 'grd': if (this.tm <= 0) { this.s = 'idle'; this.cdT = Math.min(this.cdT, 200); } break;
      case 'hurt': case 'stag': if (this.tm <= 0) { this.s = 'idle'; this.set('idle'); } break;
    }
  }
  begin() { this.s = 'wind'; this.tm = this.wind; const m = this.combo ? this.combo[this.ci = 0] : this.mv || 'atk'; this.set(this.mon ? 'atk' : m, 1); if (this.snd) AU.fx(this.snd); if (this.hv) addFx('icon', this.x, this.z, this.mon ? MONDATA[this.spr].h : 42, { n: 'bang', life: 480 }); this.warned = 0; }
  windPose() { this.fix = this.shoot ? this.tm < this.wind * .6 ? 2 : 1 : 0; if (this.tm < 90 && !this.warned) { this.warned = 1; this.flash = 60; this.flashC = '#f8dc74'; } }
  strikeNow(t) { this.s = 'act'; this.tm = this.act; this.did = 0; if (this.shoot) { this.did = 1; AU.swing('blade'); arrow(this, { v: 4.6, far: 240, foe: this.atk }); return; } this.face = this.charge ? this.face : sgn(t.x - this.x); if (this.leap) { this.kx = this.face * this.leap; if (this.leap > 2) { this.vy = 1.8; this.y = .1; } } else if (!this.charge) this.kx = this.face * 1.5; if (!this.mon) AU.swing(this.wpn === 'club' ? 'wood' : 'blade'); else AU.noise(.12, { f: 500, to: 1200, v: .15 }); }
  actPose(dt, k, t) {
    const el = 1 - this.tm / this.act; if (this.mon) this.fix = this.charge ? 1 + (G.t / 80 | 0) % 2 : 1 + Math.min(1, el * 2 | 0); else { const a = this.shoot ? [3, 3] : MOVES[this.anim]?.act || [1, 2]; this.fix = a[0] + (el > .5 ? 1 : 0); this.trail = true; }
    if (this.charge) { this.push(this.face * this.charge * k, 0); if (Math.random() < .3) this.dust(-this.face * 12); if (this.x < (G.bounds?.[0] || 0) + 14 || this.x > (G.bounds?.[1] || G.scene.w) - 14) this.tm = 0; }
    const hitR = this.charge ? 20 : this.leap ? this.hr + 12 : this.reach + 5; const dx = (t.x - this.x) * this.face; if (!this.did && dx > -10 && dx < hitR && Math.abs(t.z - this.z) < (this.hv ? 13 : 11)) { this.did = 1; const r = t.hurtFrom ? t.hurtFrom(this, this.atk, { hv: this.hv, light: this.light }) : 0; if (r === 'parry') return; this.onLand?.(r); }
    if (this.tm <= 0) { if (this.combo && ++this.ci < this.combo.length) { this.s = 'wind'; this.tm = 170; this.set(this.combo[this.ci], 1); this.trail = false; this.warned = 1; return; } this.s = 'rec'; this.tm = this.rec; if (this.hv && this.mon && !this.charge) { shake(1, 110); AU.fx('thud'); if (this.slam) zone(this.x + this.face * 62, this.z, 26, 10, 420, this.atk * .7, { hot: '#b88c5c', snd: 'thud' }); } }
  }
}
// 화살: 쏜 방향으로 곧게 날아가 처음 닿은 상대에게 맞는다. 모아 쏜 화살은 꿰뚫는다
function arrow(p, o) {
  const x0 = p.x + p.face * 14, z = p.z, fc = p.face, h = (p.y || 0) + (p.kid || p.spr === 'goblin' ? 12 : 19), hits = new Set(); G.fx.push({ x: x0, z, y: h, t: 0, life: 4000, draw(g, cx) {
    if (this.off) return; const d = this.t / 16.7 * o.v; this.x = x0 + fc * d; const X = Math.round(this.x) - cx, Y = Math.round(z - h); g.fillStyle = o.hv ? '#b4e4f4' : '#ecd4a4'; g.fillRect(X - (fc > 0 ? 9 : 0), Y, 10, 1); g.fillStyle = '#f8f4ec'; g.fillRect(X + (fc > 0 ? 0 : -1), Y - 1, 2, 3); g.fillStyle = o.foe ? '#a43438' : '#dcdce4'; g.fillRect(X - fc * 9 - (fc < 0 ? 0 : 1), Y - 1, 2, 3); if (o.hv) { g.fillStyle = '#4c8cc4'; g.fillRect(X - (fc > 0 ? 24 : -10), Y, 14, 1); }
    const b = G.bounds || [0, G.scene.w]; if (d > o.far || this.x < b[0] || this.x > b[1]) { this.off = 1; this.life = 0; return; } if (!G.controls) return;
    if (o.foe) { const q = G.player; if (q && Math.abs(q.x - this.x) < 9 && Math.abs(q.z - z) < 9 && q.y < 22) { const r = q.hurtFrom({ x: q.x - fc * 10, stagger() { }, hurtBy() { } }, o.foe, {}); if (r === 'miss') return; this.off = 1; this.life = 0; } return; }
    for (const e of [...G.actors, ...(G.targets || [])]) { if (e === p || !e.hurtBy || e.dead || hits.has(e) || e instanceof Hero) continue; const nr = (e.x - x0) * fc; if ((Math.abs(e.x - this.x) < e.hr + 5 || this.t < 40 && nr > -20 && nr < 0) && Math.abs(e.z - z) < 11 + (e.zr || 0) && (e.y || 0) < 30) { hits.add(e); o.hit(e); if (!o.pierce) { this.off = 1; this.life = 0; return; } } }
  } });
}
// 함께 싸우는 동료
// 마력탄 한 발
function bolt(p, e, i, D) {
  const x0 = p.x - p.face * 4, z0 = p.z, f = { x: x0, z: z0, t: 0, life: 420 + i * 70, dn: 0, draw(g, cx) {
    const k = clamp((this.t - i * 70) / 350, 0, 1); if (this.t < i * 70) return; const tx = e && !e.gone ? e.x : x0 + p.face * 130, tz = e && !e.gone ? e.z : z0; this.x = x0 + (tx - x0) * k; this.z = z0 + (tz - z0) * k; const X = Math.round(this.x - cx), Y = Math.round(this.z - 22 - Math.sin(k * Math.PI) * (14 + i * 6)); g.fillStyle = '#a43450'; g.fillRect(X - 4, Y - 3, 8, 6); g.fillRect(X - 3, Y - 4, 6, 8); g.fillStyle = '#f8b45c'; g.fillRect(X - 3, Y - 2, 6, 4); g.fillStyle = '#f8f4ec'; g.fillRect(X - 1, Y - 1, 3, 2);
    if (k >= 1 && !this.dn) { this.dn = 1; addFx('spark', this.x, this.z, 18, { row: 0 }); AU.fx('flash'); if (e && !e.dead && e.hurtBy && G.controls) { const d = Math.round(D.atk * .75 * rnd(.92, 1.08)); if (e.hurtBy(p, d, { kb: p.face * .4, hv: 1 }) !== 'block') { addFx('num', e.x, e.z, Math.min(60, e.ht || 24) + 6, { s: d, c: 'w' }); if (!e.dead && !(e.poise > 9000)) { const w = e.poise > 180 ? 900 : 1500; if (e.s !== 'stag') addFx('num', e.x, e.z, Math.min(60, e.ht || 24) + 18, { s: '앞이 안 보인다', c: 'd' }); e.s = 'stag'; e.tm = w; e.trail = false; } } } }
  } }; return f;
}
class Ally extends Actor {
  constructor(spr, x, z, o = {}) { super(spr, x, z, { armed: true, wpn: 'zen', slashC: 'steel', wlen: 20, dmg: 16, ...o }); this.s = 'idle'; this.cdT = 600; }
  tick(dt) {
    if (!G.controls) return super.tick(dt); this.at += dt; const k = dt / 16.7, P = G.player; this.cdT -= dt; this.fix = null; const e = this.pickFoe(dt);
    if (this.s === 'atk') { this.ft += dt; const m = MOVES[this.anim]; let t = this.ft, i = 0; while (i < m.d.length && t > m.d[i]) t -= m.d[i++]; if (i >= m.d.length) { this.s = 'idle'; this.trail = false; this.cdT = this.rest_ || 750; this.set('idle'); return; } this.fix = i; this.trail = i >= m.act[0]; if (i >= m.act[0] && !this.did && e) { this.did = 1; if (Math.abs(e.x - this.x) < e.hr + 40 && Math.abs(e.z - this.z) < 17) { if (/^lisette/.test(this.spr) && (this.sk = (this.sk || 0) + 1) % 4 === 0) { const f = this.face; this.x = clamp(e.x + f * 26, 12, (G.bounds?.[1] ?? G.scene.w) - 12); for (let i = 0; i < 5; i++) addFx('spark', e.x - f * (26 - i * 12), e.z, 16, { row: 2 }); e.hurtBy(this, this.dmg * 2, { kb: f, hv: 1 }); this.face = -f; } e.hurtBy(this, this.dmg, { kb: this.face * 2, hv: this.anim === 'heavy' }); AU.impact('blade', e.mat || 'flesh'); addFx('spark', e.x, e.z, 14, { row: 0 }); } } return; }
    if (e) this.chase(e, dt, k); else { this.vx = this.vz = 0; this.mv2 = 0; if (!this.eng) this.fol = 1; this.tag = 1; tagAlong(this, dt, 28, 0); }
  }
  // 한번 고른 적은 쉽게 바꾸지 않는다. 다른 동료가 이미 붙은 적은 조금 멀게 친다
  pickFoe(dt) {
    this.tgT = (this.tgT || 0) - dt; const ok = e => e instanceof Foe && !e.dead && !e.gone && !e.idle && (!e.wild || e.hot); let c = ok(this.tg) && G.actors.includes(this.tg) ? this.tg : null;
    if (c && (this.tgT > 0 || this.s === 'atk')) return c; this.tgT = 900;
    const cost = e => Math.hypot(e.x - this.x, (e.z - this.z) * 1.3) + 46 * G.actors.filter(a => a instanceof Ally && a !== this && a.tg === e).length - (e === c ? 55 : 0);
    const n = G.actors.filter(ok).sort((a, b) => cost(a) - cost(b))[0] || null; if (n !== this.tg) { this.sd = 0; this.wait2 = rnd(90, 260); } return this.tg = n;
  }
  // 적을 그대로 따라 하지 않고, 틈을 두고 있다가 벌어지면 부드럽게 다가간다
  chase(e, dt, k) {
    const b = G.bounds || [0, G.scene.w], lo = b[0] + 12, hi = b[1] - 12, near = e.hr + 17, ready = this.cdT <= 260, dx0 = this.x - e.x;
    if (!this.sd) this.sd = sgn(dx0) || 1; if (dx0 * this.sd < -18) { if ((this.sdT = (this.sdT || 0) + dt) > 420) { this.sd *= -1; this.sdT = 0; } } else this.sdT = 0;
    if (e.x + this.sd * near < lo) this.sd = 1; else if (e.x + this.sd * near > hi) this.sd = -1;
    const pal = G.actors.filter(a => a instanceof Ally && a.tg === e), n = pal.indexOf(this), off = pal.length > 1 ? (n % 2 ? 9 : -5) : 0;
    const tx = clamp(e.x + this.sd * (near + (ready ? 0 : 12)), lo, hi), tz = clamp(e.z + off, ZMIN, ZMAX), dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz);
    const inR = Math.abs(dx0) < near + 13 && Math.abs(dx0) > e.hr * .5 && Math.abs(e.z - this.z) < 14;
    if (inR && this.cdT <= 0) { this.vx = this.vz = 0; this.mv2 = 0; this.face = sgn(-dx0) || this.face; this.s = 'atk'; this.ft = 0; this.did = 0; this.set(pick(['atk1', 'atk2', 'atk3']), 1); AU.swing('blade'); return; }
    if (this.mv2) { if (d < 5 || inR && (ready || d < 16)) { this.mv2 = 0; this.wait2 = rnd(140, 340); } }
    else if (inR ? 0 : d > (ready ? 12 : 26) || Math.abs(dz) > 16) { this.wait2 = (this.wait2 ?? 0) - dt; if (this.wait2 <= 0) this.mv2 = 1; }
    const v = this.mv2 ? clamp(d / 16, .75, 2.3) : 0, q = 1 - Math.pow(.86, k); this.vx += ((d ? dx / d * v : 0) - this.vx) * q; this.vz += ((d ? dz / d * v * .85 : 0) - this.vz) * q;
    const sp = Math.hypot(this.vx, this.vz); if (sp > .12) { this.x = clamp(this.x + this.vx * k, lo - 6, hi + 6); this.z = clamp(this.z + this.vz * k, ZMIN, ZMAX); }
    this.anT = (this.anT || 0) - dt; const an = sp > (this.anim === 'run' ? 1.15 : 1.5) ? 'run' : sp > (this.anim === 'walk' ? .2 : .35) ? 'walk' : 'idle'; if (an !== this.anim && (this.anT <= 0 || !/run|walk|idle/.test(this.anim))) { this.set(an); this.anT = 180; }
    const f = sp > .9 && Math.abs(this.vx) > .6 ? sgn(this.vx) : sgn(e.x - this.x); this.fcT = (this.fcT || 0) - dt; if (f && f !== this.face && this.fcT <= 0) { this.face = f; this.fcT = 260; }
  }
}
// ───────── NPC 개별 행동 ─────────
const BR = {
  pace: (a, b, sp = .5, wait = 1400) => { let to = b, w = 0; return function (dt) { if (this.busy) return; if (this.goto) return; w -= dt; if (w > 0) { if (Math.random() < .004) this.face *= -1; return; } this.goto = [to, this.z, sp]; this.arrive = () => { w = wait * rnd(.6, 1.6); }; to = to === b ? a : b; }; },
  pass: (sp = .7) => function (dt) { if (this.goto) return; const w = G.scene.w; if (this.x < -20 || this.x > w + 20 || !this.on) { this.on = 1; this.z = this.z0 ??= this.z; this.goto = [this.face > 0 ? w + 24 : -24, this.z, sp * rnd(.85, 1.15)]; this.arrive = () => { this.face *= -1; this.x = this.face > 0 ? -22 : w + 22; this.on = 0; }; } },
  look: (ms = 2200) => { let t = rnd(0, ms); return function (dt) { t -= dt; if (t < 0) { this.face *= -1; t = ms * rnd(.5, 1.5); } }; },
  hammer: () => { let t = 0; return function (dt) { t += dt; const p = t % 1500; this.armed = true; this.set('heavy'); this.fix = p < 500 ? 1 : p < 560 ? 2 : p < 900 ? 3 : 0; if (p >= 560 && p - dt < 560) { const s = this.x - G.cam.x; if (s > 0 && s < 320) AU.fx('hammer'); addFx('spark', this.x + this.face * 16, this.z, 14, { row: 0 }); } }; },
  drill: (ms = 1500) => { let t = rnd(0, ms); return function (dt) { t += dt; const p = t % ms; this.armed = true; const m = MOVES.heavy.d; if (p < 720) { this.set('heavy'); this.fix = p < 420 ? 1 : p < 470 ? 2 : p < 540 ? 3 : 4; this.trail = p > 420 && p < 580; } else { this.set('idle'); this.fix = null; this.trail = false; } }; },
  spar: (o, lead) => { let t = 0; return function (dt) { t += dt; const p = (t + (lead ? 0 : 700)) % 1400; this.armed = true; if (p < 300) { this.set(lead ? 'atk1' : 'atk2'); this.fix = Math.min(3, p / 70 | 0); this.trail = p > 60; if (p >= 120 && p - dt < 120) { const s = this.x - G.cam.x; if (s > 0 && s < 320) AU.tone(rnd(420, 560), .05, { type: 'triangle', v: .05 }); } } else { this.set(p > 650 && p < 1050 ? 'guard' : 'idle'); this.fix = null; this.trail = false; } }; },
  play: (cx, r = 40) => { let t = 0; return function (dt) { t -= dt; if (this.goto) return; if (t < 0) { this.goto = [cx + rnd(-r, r), clamp(this.z + rnd(-14, 14), 150, 220), 1.6]; t = rnd(300, 1500); } }; },
  chat: () => { let t = rnd(0, 1500); return function (dt) { t -= dt; if (t < 0) { t = rnd(1500, 4200); if (Math.random() < .5) { this.set('point'); setTimeout(() => this.anim === 'point' && this.set('stand'), 500); } } }; },
  sweep: () => { let t = 0; return function (dt) { t += dt; this.x += Math.sin(t / 420) * .12; this.set((t / 420 | 0) % 2 ? 'walk' : 'stand'); }; }
};

// 지도 위의 지점: 문, 게시판, 떨어진 물건
class Spot extends Actor {
  constructor(o) { super('spot', o.x, o.z, { ...o, noShadow: o.kind !== 'item', sw: 14 }); this.spot = 1; }
  set() { } tick(dt) { if (!this.clr) { this.clr = 1; if (this.kind === 'item') this.show(); } this.at += dt; }
  // 줍는 물건은 나무나 상자 같은 것 뒤에 가려지지 않게 자리를 옮긴다
  show() {
    const hid = (x, z) => (G.props || []).some(p => { const d = p.d || {}, w = d.w || 16, top = p.z - (d.ay ?? d.h ?? 16); return p.z > z - 3 && Math.abs(p.x - x) < w / 2 + 6 && top < z - 3; }), sol = (x, z) => (G.props || []).some(p => p.d?.sol && Math.abs(p.x - x) < p.d.sol + 9 && Math.abs(p.z - z) < 9);
    if (!hid(this.x, this.z)) return; const W = G.scene.w; let b = null, bd = 1e9; for (let dx = -96; dx <= 96; dx += 8) for (let z = 154; z <= 216; z += 6) { const x = this.x + dx, d = Math.abs(dx) + Math.abs(z - this.z); if (d < bd && x > 20 && x < W - 20 && !hid(x, z) && !sol(x, z)) { b = [x, z]; bd = d; } } if (b) [this.x, this.z] = b;
  }
  // 3초에 한 번, 모서리에서 작은 빛 하나가 잠깐 켜졌다 사라진다
  glint(g, x, y) { const t = (G.t + this.x * 37) % 3000; if (t > 480) return; const r = t < 110 || t > 370 ? 0 : t < 190 || t > 290 ? 1 : 2; g.globalAlpha = .75; g.fillStyle = '#fce4c8'; if (r) { g.globalAlpha = .4; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); g.globalAlpha = .85; } g.fillRect(x, y, 1, 1); g.globalAlpha = 1; }
  draw(g, cx) { const X = Math.round(this.x) - cx - 8, Y = Math.round(this.z); if (this.ic) { if (this.kind === 'item') { icon(g, this.ic, X, Y - 15); this.glint(g, X + 12, Y - 11); } else icon(g, this.ic, X, Y - 34 + (Math.sin(G.t / 260) * 1.6 | 0)); } if (this.mark && this.mark !== 'dots') icon(g, this.mark, X, Y - 52 + (Math.sin(G.t / 200) * 1.4 | 0)); }
}
