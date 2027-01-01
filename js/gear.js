'use strict';
// ───────── 장비: 무기 여섯 종류와 방어구 다섯 종류 ─────────
// k 종류, t 등급, at 공격력, 그 밖은 능력치. drop: 상점에 없고 마물이 아주 드물게 떨어뜨린다
const GK = { great: '양손검', sword: '한손검', dagger: '단검', shield: '방패', bow: '활', gaunt: '건틀렛', staff: '지팡이', helm: '투구', armor: '갑옷', robe: '로브', glove: '장갑', boots: '신발', cloak: '망토' };
const GKW = ['great', 'sword', 'dagger', 'shield', 'bow', 'gaunt', 'staff'], GKA = ['helm', 'armor', 'glove', 'boots', 'cloak'], GPRE = { great: 'gt', sword: 'sd', dagger: 'dg', shield: 'sh', bow: 'bw', gaunt: 'gl', staff: 'st', helm: 'hl', armor: 'ar', robe: 'rb', glove: 'gv', boots: 'bo', cloak: 'ck' };
const GINFO = { great: '느리지만 한 방이 강력합니다', sword: '빠르게 이어서 벱니다', dagger: '아주 빠릅니다. 등이 급소입니다', shield: '방어가 단단하고 적을 밀쳐 냅니다', bow: '멀리서 쏩니다. 모으면 꿰뚫습니다', gaunt: '쉴 틈 없이 빠르게 때립니다', staff: '마력을 쏩니다. 마법이 강해집니다', helm: '생명력', armor: '물리 방어력', robe: '방어력은 낮지만 마력이 오릅니다', glove: '치명타와 공격 속도', boots: '이동 속도와 스태미나', cloak: '마법 저항력과 회복' };
const GEAR = {};
{
  const add = (k, rows) => rows.forEach(([n, price, s, drop], i) => { const t = s.t || i + 1; GEAR[(drop ? 'x' : '') + GPRE[k] + (drop ? '' : t)] = { k, n, price: Math.round(price * [1, .9, .8, .95][t - 1] / 5) * 5, t, drop: drop || 0, ...s, ic: GPRE[k] + t }; });
  add('great', [['무쇠 양손검', 60, { at: 13 }], ['왕국군 양손검', 170, { at: 24 }], ['청강 대검', 330, { at: 31 }], ['황혼의 대검', 580, { at: 38 }], ['오우거의 뼈칼', 400, { t: 3, at: 34, cdmg: 10 }, 1]]);
  add('sword', [['훈련용 장검', 45, { at: 11 }], ['기병도', 150, { at: 21 }], ['청강 장검', 300, { at: 28 }], ['금빛 장검', 540, { at: 34 }], ['이름 없는 기사의 검', 380, { t: 3, at: 30, crit: 4 }, 1]]);
  add('dagger', [['사냥칼', 35, { at: 8 }], ['쌍날 단검', 130, { at: 18 }], ['독니 단검', 270, { at: 22 }], ['새벽의 단검', 500, { at: 27 }], ['늑대 송곳니', 340, { t: 2, at: 19, crit: 5 }, 1]]);
  add('shield', [['나무 방패', 40, { at: 8, def: 3 }], ['철제 방패', 150, { at: 18, def: 6 }], ['청강 방패', 300, { at: 22, def: 9 }], ['수호기사의 방패', 540, { at: 27, def: 13 }], ['골렘의 껍질', 360, { t: 3, at: 23, def: 12 }, 1]]);
  add('bow', [['사냥활', 50, { at: 9 }], ['뿔활', 160, { at: 19 }], ['엘프의 장궁', 320, { at: 24 }], ['별빛 활', 560, { at: 30 }], ['고목의 활', 390, { t: 3, at: 26, crit: 4 }, 1]]);
  add('gaunt', [['가죽 권갑', 40, { at: 8 }], ['강철 건틀렛', 150, { at: 17 }], ['청강 건틀렛', 300, { at: 23 }], ['거인의 건틀렛', 540, { at: 29 }], ['곰 발톱 권갑', 350, { t: 2, at: 20, cdmg: 12 }, 1]]);
  add('staff', [['견습 마법사의 지팡이', 45, { at: 9 }], ['푸른 수정 지팡이', 155, { at: 19, mp: 10 }], ['달빛 지팡이', 320, { at: 25, mp: 18 }], ['대마도사의 지팡이', 570, { at: 32, mp: 28 }]]);
  add('helm', [['가죽 모자', 25, { hp: 12, def: 1 }], ['철제 투구', 90, { hp: 26, def: 2 }], ['청강 투구', 190, { hp: 44, def: 3 }], ['기사의 투구', 340, { hp: 66, def: 5 }], ['뿔 달린 투구', 240, { t: 3, hp: 52, def: 3, crit: 2 }, 1]]);
  add('armor', [['가죽 갑옷', 45, { def: 3 }], ['사슬 갑옷', 140, { def: 6, hp: 10 }], ['청강 갑옷', 290, { def: 10, hp: 20 }], ['기사의 갑옷', 520, { def: 14, hp: 34 }], ['비늘 갑옷', 360, { t: 3, def: 11, hp: 24, res: 4 }, 1]]);
  add('robe', [['견습생의 로브', 40, { def: 1, MAG: 2, MCT: 1 }], ['마법사의 로브', 135, { def: 2, MAG: 4, MCT: 3 }], ['달무늬 로브', 280, { def: 4, MAG: 7, MCT: 5 }], ['대마도사의 로브', 510, { def: 6, MAG: 10, MCT: 8 }], ['별지기의 로브', 370, { t: 3, def: 4, MAG: 6, MCT: 8 }, 1]]);
  add('glove', [['가죽 장갑', 25, { crit: 2 }], ['철제 장갑', 90, { crit: 3, def: 1 }], ['청강 장갑', 190, { crit: 4, def: 2, aspd: .03 }], ['기사의 장갑', 340, { crit: 6, def: 3, aspd: .05 }], ['검투사의 장갑', 240, { t: 2, crit: 5, cdmg: 8 }, 1]]);
  add('boots', [['가죽 신발', 25, { sp: 8, mspd: .02 }], ['행군화', 90, { sp: 14, mspd: .03 }], ['청강 각반', 190, { sp: 20, mspd: .04, def: 1 }], ['기사의 장화', 340, { sp: 28, mspd: .06, def: 2 }], ['바람 신발', 260, { t: 3, sp: 18, mspd: .09 }, 1]]);
  add('cloak', [['여행자의 망토', 25, { res: 3, hpr: .2 }], ['두꺼운 망토', 90, { res: 5, hpr: .4 }], ['마도사의 망토', 190, { res: 9, mp: 10 }], ['은실 망토', 340, { res: 13, mp: 16, hpr: .6 }], ['밤그림자 망토', 250, { t: 3, res: 8, crit: 3, mspd: .03 }, 1]]);
}
const GSTAT = { at: ['무기 공격력', 0], hp: ['생명력', 0], mp: ['마나', 0], sp: ['스태미나', 0], def: ['물리 방어', 0], MAG: ['마력', 0], MCT: ['마나 제어력', 0], res: ['마법 저항', 0], crit: ['치명타', '%'], cdmg: ['치명타 피해', '%'], aspd: ['공격 속도', 1], mspd: ['이동 속도', 1], hpr: ['초당 회복', 0] };
const gtxt = (s, v) => (v > 0 ? '+' : v < 0 ? '−' : '') + (GSTAT[s][1] === 1 ? Math.round(Math.abs(v) * 100) + '%' : (Number.isInteger(v) ? Math.abs(v) : Math.abs(v).toFixed(1)) + (GSTAT[s][1] || ''));
for (const id in GEAR) { const g = GEAR[id]; if (GKW.includes(g.k)) WPN[id] = { n: g.n, atk: g.at, kind: g.k, icon: g.ic, sp: g.ic, slash: 'steel', cls: g.k === 'great' ? 'great' : g.k === 'shield' || g.k === 'gaunt' || g.k === 'bow' || g.k === 'staff' ? 'wood' : 'blade', len: { great: 20, sword: 16, dagger: 9, shield: 7, bow: 8, gaunt: 5, staff: 16 }[g.k] }; }
// 적이 드는 무기 모양도 같은 표를 쓴다
const G_ = () => (H.gear ||= { own: {}, on: {} });
const gearTier = () => H.spin ? spTier() : H.ch < 13 ? 1 : H.ch < 20 ? 2 : H.ch < 28 ? 3 : 4;
const oneArm = b => /^ark(13o|13v|14)$/.test(b), arkBody = b => /^ark(13o|13v|14|15|16|18|20|w)$|^teo/.test(b);
const canWear = id => { const g = GEAR[id]; return !g || !GKW.includes(g.k) || !(oneArm(H.body) && /great|bow|gaunt/.test(g.k)) && !(g.k === 'shield' && isMage()); };
const noWear = id => isMage() && GEAR[id]?.k === 'shield' ? '마법사는 방패를 쓸 수 없습니다' : '한 팔로는 들 수 없는 무기입니다';
// 지금 실제로 손에 드는 무기. 이야기에서 맨손이거나 다른 인물로 싸울 때는 그대로 둔다
const effW = () => { const w = H.gear?.on.w; return H.wpn === 'none' || !w || !WPN[w] || !arkBody(H.body) || !canWear(w) || G.azLock ? H.wpn : w; };
// 보조 손: 한손검과 단검은 다른 손에 검이나 단검, 방패를 하나 더 들 수 있다
const DUALK = ['sword', 'dagger'], OFFK = ['sword', 'dagger', 'shield'], offOk = () => DUALK.includes(GEAR[effW()]?.k) && !oneArm(H.body) && !/^lisette/.test(H.body);
const offW = () => { const o = H.gear?.on.o; return o && GEAR[o] && offOk() && canWear(o) ? o : null; }, offKind = () => GEAR[offW()]?.k || null, isDual = () => DUALK.includes(offKind());
const wornN = id => Object.values(G_().on).filter(q => q === id).length, ownMax = id => DUALK.includes(GEAR[id].k) ? 2 : 1, ownFull = id => (G_().own[id] | 0) >= ownMax(id);
const kindOf = w => WPN[w]?.kind || (WPN[w]?.cls === 'great' ? 'great' : null);
function gearUp(d) {
  const E = H.gear?.on; if (!E || !/^(ark|teo)/.test(H.body)) return d; const L = [...GKA.map(k => E[k]), effW() === E.w ? E.w : null, offW()];
  for (const id of L) { const g = GEAR[id]; if (!g) continue; for (const s in GSTAT) if (s !== 'at' && g[s] && d[s] !== undefined) d[s] += g[s] * upK(id); if (g.MAG) { const v = g.MAG * upK(id); d.mp += v * 4; d.mat += v * 1.6; d.res += v * .4; } if (g.MCT) { const v = g.MCT * upK(id); d.res += v * .7; d.mpr += v * .05; } }
  const k = WPN[effW()]?.kind; if (k === 'dagger') { d.crit += 10; d.mspd += .04; } if (k === 'gaunt') d.aspd += .04; if (isDual()) d.aspd += .05; return d;
}
// ── 아주르가 꼭 필요한 장면
const azOn = () => effW() === 'azure';
const azScene = f => { if (!f) return false; if (f.az === undefined) { const s = f.toString(); f.az = !/roam\(/.test(s) && /boss: |Form ·|awaken|앱솔루트|pressTo|초식|묘청석|아주르/.test(s) && !/wear\('ark(8|13|14|15)/.test(s); f.azw = (s.match(/wear\('ark\w*', '(\w+)'\)/) || [])[1]; } return f.az && (f.azw || H.wpn) === 'azure'; };
const nextScene = () => CHAPTERS[H.ch]?.scenes[H.sc + 1] || CHAPTERS[H.ch + 1]?.scenes[0];
const azNeed = f => azScene(f) && !!H.gear?.on.w && WPN[H.gear.on.w];
async function azGate(f) {
  while (azNeed(f)) {
    AU.ui('no'); const c = await choose0('이 앞에서는 아주르가 꼭 필요합니다.\n아주르를 착용하세요.', ['아주르를 착용한다', '장비창을 연다']);
    if (c === 0) { equip('w', null); AU.ui('got'); toast('아주르를 착용했습니다', 'b'); } else { openMenu(7); MENU.gs = 0; await until(() => !MENU.on); if (azNeed(f)) toast('아주르를 착용해야 이야기를 이어 갈 수 있습니다', 'r'); }
  }
}
// ── 착용과 획득
function equip(slot, id) {
  const E = G_().on; if (slot === 'w' && G.azLock) { AU.ui('no'); toast('지금은 아주르를 놓을 수 없습니다', 'r'); return false; } if (id && !canWear(id)) { AU.ui('no'); toast(noWear(id), 'r'); return false; }
  if (slot === 'o' && oneArm(H.body)) { delete E.o; AU.ui('no'); toast('지금은 한 팔이라 보조 손을 쓸 수 없습니다', 'r'); return false; } if (id && slot === 'o' && !offOk()) { AU.ui('no'); return false; } if (id && (slot === 'w' || slot === 'o')) { const z = slot === 'w' ? 'o' : 'w'; if (E[z] === id && (G_().own[id] | 0) < 2) { if (z === 'w') { AU.ui('no'); toast('같은 무기를 양손에 들려면 두 자루가 필요합니다', 'r'); return false; } delete E.o; } }
  if (id) E[slot] = id; else delete E[slot]; if (slot === 'w' && offFix()) toast(kindOf(effW()) ? '양손 무기를 들어서 보조 손 장비가 해제되었습니다' : '보조 손 장비가 해제되었습니다', 'n'); const p = G.player; if (p && !p.lis) { const D0 = p.D?.hp || derive().hp; if (H.wpn !== 'none' && p.wpn !== 'none') { p.wpn = effW(); if (p.st && p.st !== 'free' && p.st !== 'dead') p.go('free'); } const D = derive(); p.D = D; p.hp = clamp(p.hp + Math.max(0, D.hp - D0), 1, D.hp); p.mp = Math.min(p.mp, D.mp); p.sp = Math.min(p.sp, D.sp); }
  gearLoad(); saveGame(); return true;
}
// 주 손이 한손검이나 단검이 아니면 보조 손에는 아무것도 남기지 않는다
function offFix() { const E = H.gear?.on; if (!E?.o || DUALK.includes(GEAR[E.w]?.k)) return false; delete E.o; return true; }
function gearLoad() { const w = effW(); if (WPN[w]?.kind) { if (CD.xmeta[H.body]) img('char/x_' + H.body + '.png'); img(`char/w_${WPN[w].sp}.png`); img('fx/slashx_11.png'); img('fx/slashx_16.png'); } const o = offW(); if (o) img(`char/w_${GEAR[o].ic}.png`); }
const slotOf = id => GKW.includes(GEAR[id].k) ? 'w' : GEAR[id].k === 'robe' ? 'armor' : GEAR[id].k, gBonus = s => { const E = H.gear?.on; return E && /^(ark|teo)/.test(H.body) ? GKA.reduce((n, k) => n + (GEAR[E[k]]?.[s] || 0), 0) : 0; };
function gearDrop(f) {
  if (!f.xp || f.k === 'dummy' || H.ch < 5) return; const boss = f.boss || f.beast || (f.mhp || 0) > 1400, R = Math.random(); if (R > (boss ? .03 : .006)) return;
  const t = gearTier(), L = Object.keys(GEAR).filter(k => !G_().own[k] && GEAR[k].drop !== 2 && (H.spin || GEAR[k].k !== 'staff') && (GEAR[k].drop ? GEAR[k].t <= t + 1 && (boss || Math.random() < .35) : GEAR[k].t === t || GEAR[k].t === t - 1)); if (!L.length) { silver(40 + t * 20); return; }
  const id = pick(L), g = GEAR[id]; G_().own[id] = 1; AU.ui('level'); addFx('icon', f.x, f.z, 30, { n: g.ic, life: 1800 }); toast(`장비 발견! ${g.n}`, 'y'); toast(`새 ${GK[g.k]} · 장비창에서 착용할 수 있습니다`, 'n'); saveGame();
}
// ── 장비창과 상점
const SLOTS = [['w', '무기'], ['o', '보조 손'], ...GKA.map(k => [k, k === 'armor' ? '갑옷 · 로브' : GK[k]])];
const slotList = s => s === 'o' ? [null, ...(offOk() ? Object.keys(GEAR).filter(k => G_().own[k] && OFFK.includes(GEAR[k].k) && (effW() !== k || (G_().own[k] | 0) > 1)) : [])] : [null, ...Object.keys(GEAR).filter(k => G_().own[k] && slotOf(k) === s)];
const baseName = s => s === 'w' ? (H.wpn === 'none' ? '맨손' : WPN[H.wpn].n) : '벗는다';
const deltas = (slot, id) => { const E = G_().on, a = GEAR[E[slot]] || {}, b = GEAR[id] || {}, r = []; for (const s in GSTAT) { const x = s === 'at' && slot === 'w' ? (GEAR[E.w]?.at ?? WPN[H.wpn].atk) : a[s] || 0, y = s === 'at' && slot === 'w' ? (b.at ?? WPN[H.wpn].atk) : b[s] || 0, v = +(y - x).toFixed(2); if (v) r.push([s, v]); } return r; };
const GPG = 4, GSN = { at: '공격력', hp: '생명력', mp: '마나', sp: '스태미나', def: '방어력', MAG: '마력', MCT: '마나 제어', res: '저항력', crit: '치명타', cdmg: '치명 피해', aspd: '공속', mspd: '이속', hpr: '회복' };
const gkey = (k, s) => `${view.touch && !view.keys ? '' : keyName(k) + '  '}${s}`;
function gearTick(m) { // 장비창
  m.gs = clamp(m.gs || 0, 0, 6); const S = SLOTS[m.gs][0], L = slotList(S); let use = m.act ? m.i : -1; m.act = 0; m.i = clamp(m.i, 0, L.length - 1);
  if (use < 0 && !m.gc) { if (hit('up')) { m.gs = (m.gs + 6) % 7; AU.ui('move'); } if (hit('down')) { m.gs = (m.gs + 1) % 7; AU.ui('move'); } if (hit('atk') || hit('ok')) { m.gc = 1; m.i = Math.max(0, L.indexOf(G_().on[S] || null)); AU.ui('ok'); } return false; }
  if (use < 0) { if (hit('up')) { m.i = (m.i + L.length - 1) % L.length; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % L.length; AU.ui('move'); } if (hit('left') || hit('dodge')) { m.gc = 0; AU.ui('no'); return true; } hit('right'); if (hit('atk') || hit('ok')) use = m.i; }
  if (use >= 0 && equip(S, L[use])) AU.ui('got'); return true;
}
// 물건 한 칸
function gearRow(g, id, slot, x, y, w, on, col, right, f) { const p = hot(x, y - 1, w, 27, f); nine(g, on || p ? 'slot_on' : 'slot', x, y, w, 25); const q = GEAR[id], ic = q ? q.ic : slot === 'w' && WPN[H.wpn]?.icon; if (ic) icon(g, ic, x + 9, y + 4); const rw = right ? textW(right, 9) + 8 : 0; text(g, fit(q ? gName(id) : baseName(slot), w - 46 - rw, 9), x + 29, y + 6, col, 9); if (right) text(g, right, x + w - 13, y + 6, col, 9, 2); }
// 고른 물건의 설명과, 지금 낀 것과 견준 능력치. 두 칸씩 나눠 적는다
function gearInfo(g, id, slot, x, y, w) {
  const q = GEAR[id], E = G_().on, cur = GEAR[E[slot]] || {}, base = WPN[H.wpn]?.atk || 0, val = (o, s) => { const k = o === q ? upK(id) : upK(E[slot]), v = s === 'at' && slot === 'w' ? o.at ?? base : o[s] || 0; return k > 1 ? +(v * k).toFixed(GSTAT[s][1] === 1 ? 3 : 1) : v; };
  const bad = slot === 'w' && G.azLock && id !== (E.w || null) ? '지금은 아주르를 놓을 수 없습니다' : q && !canWear(id) ? noWear(id) : slot === 'w' && q && know('first') ? '아크 전용 검식은 쓸 수 없습니다' : '';
  text(g, fit(bad || (q ? slot === 'o' ? q.k === 'shield' ? '막을 때 피해가 더 줄어듭니다' : '공격할 때마다 한 번 더 벱니다' : GKW.includes(q.k) || q.k === 'robe' ? GINFO[q.k] : q.n : slot === 'w' ? H.wpn === 'azure' ? '보레아스 검식을 쓰는 검' : ({ wood: '손에 익은 가벼운 목검', iron: '훈련 때 쓰는 철검', black: '무겁지만 단단한 한손검', two: '두 손으로 쥐는 큰 검', crack: '날에 금이 간 양손검' })[H.wpn] || '맨손으로 싸웁니다' : slot === 'o' ? offOk() ? '한 손으로만 싸웁니다' : oneArm(H.body) ? '지금은 한 팔이라 비워 둡니다' : '한손검이나 단검이 필요합니다' : '아무것도 착용하지 않습니다'), w, 9), x, y, bad ? 'r' : 'd', 9);
  const L = []; for (const s in GSTAT) { const a = val(cur, s), b = val(q || {}, s); if (a || b) L.push([s, b, +(b - a).toFixed(2)]); }
  L.slice(0, 6).forEach(([s, b, d], i) => { const X = x + (i % 2) * (w / 2), Y = y + 13 + (i >> 1) * 12, f = v => GSTAT[s][1] === 1 ? Math.round(v * 100) + '%' : (Number.isInteger(v) ? v : v.toFixed(1)) + (GSTAT[s][1] || ''); text(g, GSN[s], X, Y, 'd', 9); let X2 = X + textW(GSN[s], 9) + 4; text(g, f(b), X2, Y, 'w', 9); X2 += textW(f(b), 9) + 4; if (d) { g.fillStyle = COL[d > 0 ? 'b' : 'r']; for (let r = 0; r < 4; r++) g.fillRect(X2 + (d > 0 ? 3 - r : r), Y + 4 + r, d > 0 ? r * 2 + 1 : 7 - r * 2, 1); if (L.length === 1) text(g, f(Math.abs(d)), X2 + 10, Y, d > 0 ? 'b' : 'r', 9); } });
}
function drawGear(g, m) {
  const E = G_().on, no1 = oneArm(H.body); if (no1) delete E.o; m.gs = clamp(m.gs || 0, 0, 6); SLOTS.forEach(([s, n], i) => { const y = 35 + i * 28, p = hot(10, y, 124, 28, () => { if (m.gs !== i || m.gc) { m.gs = i; m.gc = 0; m.i = 0; AU.ui('move'); } }); nine(g, i === m.gs || p ? 'slot_on' : 'slot', 12, y, 120, 28); const q = GEAR[E[s]], ic = q ? q.ic : s === 'w' && WPN[H.wpn]?.icon; if (ic) icon(g, ic, 21, y + 6); text(g, fit(q ? gName(E[s]) : s === 'w' ? baseName('w') : s === 'o' && no1 ? '보조 손 사용 불가' : n + ' 없음', 84, 9), 41, y + 7, i === m.gs ? 'y' : q || s === 'w' ? 'w' : 'd', 9); });
  const S = SLOTS[m.gs][0], L = slotList(S), now = E[S] || null, at = clamp(m.gc ? m.i : L.indexOf(now), 0, L.length - 1), p0 = Math.floor(at / GPG) * GPG; L.slice(p0, p0 + GPG).forEach((id, i) => gearRow(g, id, S, 138, 38 + i * 27, 168, m.gc && at === p0 + i, now === id ? 'y' : 'w', now === id ? '착용 중' : '', () => { m.gc = 1; m.i = p0 + i; AU.ui('move'); }));
  gearInfo(g, L[at], S, 142, 148, 160); pager(g, m, p0 / GPG, Math.ceil(L.length / GPG), 138, 202); const same = L[at] === now, no = !canWear(L[at]) || S === 'w' && G.azLock || S === 'o' && no1; btn(g, same ? '착용 중' : gkey('atk', m.gc ? L[at] ? '착용한다' : S === 'w' ? '바꿔 든다' : '벗는다' : '고른다'), 236, 202, 70, 26, () => { if (m.gc) m.act = 1; }, { dis: same || no });
}
// 상점: 왼쪽에 종류, 오른쪽에 물건
const shk = () => [...GKW.filter(k => H.spin || k !== 'staff'), ...GKA.flatMap(k => k === 'armor' ? ['armor', 'robe'] : [k]), 'sell'];
const shopList = k => k !== 'sell' && FARSHOP() ? FARSHOP().filter(i => GEAR[i].k === k) : k === 'sell' ? Object.keys(GEAR).filter(i => (G_().own[i] | 0) > wornN(i)) : Object.keys(GEAR).filter(i => GEAR[i].k === k && !GEAR[i].drop && GEAR[i].t <= gearTier());
async function gearShop() { MENU.on = 1; Object.assign(MENU, { shop: 1, sk: 0, gc: 0, i: 0, ask: 0, act: 0, pickd: -1 }); AU.ui('open'); flush(); img('ui/icons.png'); await until(() => !MENU.on); MENU.shop = 0; }
function shopClose() { MENU.on = 0; MENU.shop = 0; AU.ui('no'); flush(); saveGame(); }
function shopTick(m) {
  const SHK = shk(), k = SHK[m.sk]; let L = shopList(k), go = -1; if (hit('menu')) return shopClose();
  if (m.ask) { const r = askTick(m); if (r === 0) { const id = m.ask, q = GEAR[id]; if (k === 'sell') { if (--G_().own[id] < 1) delete G_().own[id]; silver(Math.floor(q.price / 3)); AU.ui('got'); m.i = 0; m.gc = 0; } else { H.gold -= q.price; G_().own[id] = (G_().own[id] | 0) + 1; AU.ui('got'); toast(`${q.n}`, 'y'); if (canWear(id) && !G_().on[slotOf(id)] && slotOf(id) !== 'w') equip(slotOf(id), id); } saveGame(); } if (r >= 0) m.ask = 0; return; }
  if (!tapZones()) return shopClose(); if (!m.on) return; if (m.act) { go = m.i; m.act = 0; }
  if (go < 0 && !m.gc) { if (hit('dodge')) return shopClose(); const mv = d => { m.sk = (m.sk + d + SHK.length) % SHK.length; m.i = 0; AU.ui('move'); }; if (hit('up')) mv(-2); if (hit('down')) mv(2); if (hit('left')) mv(-1); if (hit('right')) { if (m.sk % 2) { if (L.length) { m.gc = 1; m.i = 0; AU.ui('ok'); } } else mv(1); } if (hit('atk') || hit('ok')) { if (L.length) { m.gc = 1; m.i = 0; AU.ui('ok'); } else AU.ui('no'); } return; }
  if (go < 0) { if (hit('left') || hit('dodge')) { m.gc = 0; AU.ui('no'); return; } hit('right'); if (L.length) { if (hit('up')) { m.i = (m.i + L.length - 1) % L.length; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % L.length; AU.ui('move'); } if (hit('atk') || hit('ok')) go = m.i; } else m.gc = 0; }
  L = shopList(shk()[m.sk]); if (go >= 0 && L[go]) { const id = L[go]; if (SHK[m.sk] !== 'sell' && ownFull(id)) { AU.ui('no'); } else if (SHK[m.sk] !== 'sell' && H.gold < GEAR[id].price) { AU.ui('no'); m.poor = G.t; } else { m.ask = id; m.ci = 0; AU.ui('ok'); } }
}
function drawShop(g, m) {
  nine(g, 'win', 6, 28, 308, 206); nine(g, 'slot', 8, 6, 100, 24); text(g, '장비 상점', 58, 9, 'y', 11, 1); icon(g, 'coin', 196, 10); text(g, fit('은화 ' + H.gold, 68, 9), 214, 12, m.poor && G.t - m.poor < 900 ? 'r' : 'w', 9); closeBtn(g, shopClose);
  const SHK = shk(), sh = 28; SHK.forEach((k, i) => { const x = 11 + (i % 2) * 44, y = 36 + (i >> 1) * sh, on = i === m.sk, p = hot(x, y, 44, sh, () => { m.sk = i; m.gc = 0; m.i = 0; AU.ui('move'); }); nine(g, 'slot', x, y, 43, sh - 2); if (on || p) { g.fillStyle = '#28487c'; g.fillRect(x + 3, y + 3, 37, sh - 8); } text(g, k === 'sell' ? '팔기' : GK[k], x + 21.5, y + sh / 2 - 7, on ? 'y' : 'w', 9, 1); });
  const k = SHK[m.sk], L = shopList(k), at = clamp(m.gc ? m.i : 0, 0, Math.max(0, L.length - 1)), p0 = Math.floor(at / GPG) * GPG, sell = k === 'sell'; if (!L.length) text(g, sell ? '팔 수 있는 장비가 없습니다' : '들여놓은 물건이 없습니다', 204, 88, 'd', 9, 1);
  L.slice(p0, p0 + GPG).forEach((id, i) => { const q = GEAR[id], own = ownFull(id) && !sell; gearRow(g, id, slotOf(id), 102, 38 + i * 27, 204, m.gc && at === p0 + i, own ? 'd' : H.gold < q.price && !sell ? 'r' : 'w', own ? '가지고 있음' : '은화 ' + (sell ? Math.floor(q.price / 3) : q.price), () => { m.gc = 1; m.i = p0 + i; AU.ui('move'); }); });
  const id = L[at]; if (id) gearInfo(g, id, slotOf(id), 108, 148, 190); pager(g, m, p0 / GPG, Math.ceil(L.length / GPG), 102, 202);
  if (id) { const own = ownFull(id) && !sell; btn(g, own ? '가지고 있음' : gkey('atk', m.gc ? sell ? '판다' : '산다' : '고른다'), 226, 202, 80, 26, () => { if (m.gc) m.act = 1; else { m.gc = 1; m.i = at; m.act = 1; } }, { dis: own }); }
  if (m.ask) { const q = GEAR[m.ask]; drawAsk(g, q.n, sell ? `은화 ${Math.floor(q.price / 3)}에 팔까요?` : `은화 ${q.price}에 살까요?`, sell ? '판다' : '산다', '그만둔다', m.ci, m); }
}
