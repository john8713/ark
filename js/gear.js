'use strict';
// ───────── 장비: 무기 여섯 종류와 방어구 다섯 종류 ─────────
// k 종류, t 등급, at 공격력, 그 밖은 능력치. drop: 상점에 없고 마물이 아주 드물게 떨어뜨린다
const GK = { great: '양손검', sword: '한손검', dagger: '단검', shield: '방패', bow: '활', gaunt: '건틀렛', helm: '투구', armor: '갑옷', glove: '장갑', boots: '신발', cloak: '망토' };
const GKW = ['great', 'sword', 'dagger', 'shield', 'bow', 'gaunt'], GKA = ['helm', 'armor', 'glove', 'boots', 'cloak'], GPRE = { great: 'gt', sword: 'sd', dagger: 'dg', shield: 'sh', bow: 'bw', gaunt: 'gl', helm: 'hl', armor: 'ar', glove: 'gv', boots: 'bo', cloak: 'ck' };
const GINFO = { great: '느리지만 한 방이 무겁다', sword: '빠르고 고른 연속 베기', dagger: '아주 빠르다. 등을 찌르면 급소', shield: '방어가 단단하고 적을 밀쳐 낸다', bow: '멀리서 쏜다. 모으면 꿰뚫는다', gaunt: '숨 돌릴 틈 없이 두들긴다', helm: '생명력', armor: '물리 방어력', glove: '치명타와 공격 속도', boots: '이동 속도와 스태미나', cloak: '마법 저항력과 회복' };
const GEAR = {};
{
  const add = (k, rows) => rows.forEach(([n, price, s, drop], i) => { const t = s.t || i + 1; GEAR[(drop ? 'x' : '') + GPRE[k] + (drop ? '' : t)] = { k, n, price: Math.round(price * [1, .9, .75, .65][t - 1] / 5) * 5, t, drop: drop || 0, ...s, ic: GPRE[k] + t }; });
  add('great', [['무쇠 양손검', 60, { at: 13 }], ['왕국군 양손검', 170, { at: 24 }], ['청강 대검', 330, { at: 31 }], ['황혼의 대검', 580, { at: 38 }], ['오우거의 뼈칼', 400, { t: 3, at: 34, cdmg: 10 }, 1]]);
  add('sword', [['훈련용 장검', 45, { at: 11 }], ['기병도', 150, { at: 21 }], ['청강 장검', 300, { at: 28 }], ['금빛 장검', 540, { at: 34 }], ['이름 없는 기사의 검', 380, { t: 3, at: 30, crit: 4 }, 1]]);
  add('dagger', [['사냥칼', 35, { at: 8 }], ['쌍날 단검', 130, { at: 18 }], ['독니 단검', 270, { at: 22 }], ['새벽의 단검', 500, { at: 27 }], ['늑대 송곳니', 340, { t: 2, at: 19, crit: 5 }, 1]]);
  add('shield', [['나무 방패', 40, { at: 8, def: 3 }], ['철제 방패', 150, { at: 18, def: 6 }], ['청강 방패', 300, { at: 22, def: 9 }], ['수호기사의 방패', 540, { at: 27, def: 13 }], ['골렘의 껍질', 360, { t: 3, at: 23, def: 12 }, 1]]);
  add('bow', [['사냥활', 50, { at: 9 }], ['뿔활', 160, { at: 19 }], ['엘프의 장궁', 320, { at: 24 }], ['별빛 활', 560, { at: 30 }], ['고목의 활', 390, { t: 3, at: 26, crit: 4 }, 1]]);
  add('gaunt', [['가죽 권갑', 40, { at: 8 }], ['강철 건틀렛', 150, { at: 17 }], ['청강 건틀렛', 300, { at: 23 }], ['거인의 건틀렛', 540, { at: 29 }], ['곰 발톱 권갑', 350, { t: 2, at: 20, cdmg: 12 }, 1]]);
  add('helm', [['가죽 모자', 25, { hp: 12, def: 1 }], ['철제 투구', 90, { hp: 26, def: 2 }], ['청강 투구', 190, { hp: 44, def: 3 }], ['기사의 투구', 340, { hp: 66, def: 5 }], ['뿔 달린 투구', 240, { t: 3, hp: 52, def: 3, crit: 2 }, 1]]);
  add('armor', [['가죽 갑옷', 45, { def: 3 }], ['사슬 갑옷', 140, { def: 6, hp: 10 }], ['청강 갑옷', 290, { def: 10, hp: 20 }], ['기사의 갑옷', 520, { def: 14, hp: 34 }], ['비늘 갑옷', 360, { t: 3, def: 11, hp: 24, res: 4 }, 1]]);
  add('glove', [['가죽 장갑', 25, { crit: 2 }], ['철제 장갑', 90, { crit: 3, def: 1 }], ['청강 장갑', 190, { crit: 4, def: 2, aspd: .03 }], ['기사의 장갑', 340, { crit: 6, def: 3, aspd: .05 }], ['검투사의 장갑', 240, { t: 2, crit: 5, cdmg: 8 }, 1]]);
  add('boots', [['가죽 신발', 25, { sp: 8, mspd: .02 }], ['행군화', 90, { sp: 14, mspd: .03 }], ['청강 각반', 190, { sp: 20, mspd: .04, def: 1 }], ['기사의 장화', 340, { sp: 28, mspd: .06, def: 2 }], ['바람 신발', 260, { t: 3, sp: 18, mspd: .09 }, 1]]);
  add('cloak', [['여행자의 망토', 25, { res: 3, hpr: .2 }], ['두꺼운 망토', 90, { res: 5, hpr: .4 }], ['마도사의 망토', 190, { res: 9, mp: 10 }], ['은실 망토', 340, { res: 13, mp: 16, hpr: .6 }], ['밤그림자 망토', 250, { t: 3, res: 8, crit: 3, mspd: .03 }, 1]]);
}
const GSTAT = { at: ['무기 공격력', 0], hp: ['생명력', 0], mp: ['마나', 0], sp: ['스태미나', 0], def: ['물리 방어', 0], res: ['마법 저항', 0], crit: ['치명타', '%'], cdmg: ['치명타 피해', '%'], aspd: ['공격 속도', 1], mspd: ['이동 속도', 1], hpr: ['초당 회복', 0] };
const gtxt = (s, v) => (v > 0 ? '+' : v < 0 ? '−' : '') + (GSTAT[s][1] === 1 ? Math.round(Math.abs(v) * 100) + '%' : (Number.isInteger(v) ? Math.abs(v) : Math.abs(v).toFixed(1)) + (GSTAT[s][1] || ''));
for (const id in GEAR) { const g = GEAR[id]; if (GKW.includes(g.k)) WPN[id] = { n: g.n, atk: g.at, kind: g.k, icon: g.ic, sp: g.ic, slash: 'steel', cls: g.k === 'great' ? 'great' : g.k === 'shield' || g.k === 'gaunt' || g.k === 'bow' ? 'wood' : 'blade', len: { great: 20, sword: 16, dagger: 9, shield: 7, bow: 8, gaunt: 5 }[g.k] }; }
// 적이 드는 무기 모양도 같은 표를 쓴다
const G_ = () => (H.gear ||= { own: {}, on: {} });
const gearTier = () => H.ch < 13 ? 1 : H.ch < 20 ? 2 : H.ch < 28 ? 3 : 4;
const oneArm = b => /^ark(13o|13v|14)$/.test(b), arkBody = b => /^ark(13o|13v|14|15|16|18|20|w)$/.test(b);
const canWear = id => { const g = GEAR[id]; return !g || !GKW.includes(g.k) || !(oneArm(H.body) && /great|bow|gaunt/.test(g.k)); };
// 지금 실제로 손에 드는 무기. 이야기에서 맨손이거나 다른 인물로 싸울 때는 그대로 둔다
const effW = () => { const w = H.gear?.on.w; return H.wpn === 'none' || !w || !WPN[w] || !arkBody(H.body) || !canWear(w) || G.azLock ? H.wpn : w; };
const kindOf = w => WPN[w]?.kind || (WPN[w]?.cls === 'great' ? 'great' : null);
function gearUp(d) {
  const E = H.gear?.on; if (!E || !/^ark/.test(H.body)) return d; const L = [...GKA.map(k => E[k]), effW() === E.w ? E.w : null];
  for (const id of L) { const g = GEAR[id]; if (!g) continue; for (const s in GSTAT) if (s !== 'at' && g[s]) d[s] += g[s]; }
  const k = WPN[effW()]?.kind; if (k === 'dagger') { d.crit += 10; d.mspd += .04; } if (k === 'gaunt') d.aspd += .04; return d;
}
// ── 아주르가 꼭 필요한 장면
const azOn = () => effW() === 'azure';
const azScene = f => { if (!f) return false; if (f.az === undefined) { const s = f.toString(); f.az = !/roam\(/.test(s) && /boss: |Form ·|awaken|앱솔루트|pressTo|초식|묘청석|아주르/.test(s) && !/wear\('ark(8|13|14|15)/.test(s); f.azw = (s.match(/wear\('ark\w*', '(\w+)'\)/) || [])[1]; } return f.az && (f.azw || H.wpn) === 'azure'; };
const nextScene = () => CHAPTERS[H.ch]?.scenes[H.sc + 1] || CHAPTERS[H.ch + 1]?.scenes[0];
const azNeed = f => azScene(f) && !!H.gear?.on.w && WPN[H.gear.on.w];
async function azGate(f) {
  while (azNeed(f)) {
    AU.ui('no'); const c = await choose0('이 앞에서는 아주르가 꼭 필요하다.\n아주르를 착용하자.', ['아주르를 착용한다', '장비창을 연다']);
    if (c === 0) { equip('w', null); AU.ui('got'); toast('아주르를 착용했다', 'b'); } else { openMenu(7); MENU.gs = 0; await until(() => !MENU.on); if (azNeed(f)) toast('아주르를 착용해야 이야기를 진행할 수 있다', 'r'); }
  }
}
// ── 착용과 획득
function equip(slot, id) {
  const E = G_().on; if (slot === 'w' && G.azLock) { AU.ui('no'); toast('지금은 아주르를 놓을 수 없다', 'r'); return false; } if (id && !canWear(id)) { AU.ui('no'); toast('한 팔로는 다룰 수 없다', 'r'); return false; }
  if (id) E[slot] = id; else delete E[slot]; const p = G.player; if (p && !p.lis) { const D0 = p.D?.hp || derive().hp; if (H.wpn !== 'none' && p.wpn !== 'none') { p.wpn = effW(); if (p.st && p.st !== 'free' && p.st !== 'dead') p.go('free'); } const D = derive(); p.D = D; p.hp = clamp(p.hp + Math.max(0, D.hp - D0), 1, D.hp); p.mp = Math.min(p.mp, D.mp); p.sp = Math.min(p.sp, D.sp); }
  gearLoad(); saveGame(); return true;
}
function gearLoad() { const w = effW(); if (WPN[w]?.kind) { if (CD.xmeta[H.body]) img('char/x_' + H.body + '.png'); img(`char/w_${WPN[w].sp}.png`); img('fx/slashx_11.png'); img('fx/slashx_16.png'); } }
const slotOf = id => GKW.includes(GEAR[id].k) ? 'w' : GEAR[id].k;
function gearDrop(f) {
  if (!f.xp || f.k === 'dummy' || H.ch < 5) return; const boss = f.boss || f.beast || (f.mhp || 0) > 1400, R = Math.random(); if (R > (boss ? .03 : .006)) return;
  const t = gearTier(), L = Object.keys(GEAR).filter(k => !G_().own[k] && (GEAR[k].drop ? GEAR[k].t <= t + 1 && (boss || Math.random() < .35) : GEAR[k].t === t || GEAR[k].t === t - 1)); if (!L.length) { silver(40 + t * 20); return; }
  const id = pick(L), g = GEAR[id]; G_().own[id] = 1; AU.ui('level'); addFx('icon', f.x, f.z, 30, { n: g.ic, life: 1800 }); toast(`장비 발견! ${g.n}`, 'y'); toast(`${GK[g.k]} · 수첩의 장비창에서 착용한다`, 'n'); saveGame();
}
// ── 장비창과 상점
const SLOTS = [['w', '무기'], ...GKA.map(k => [k, GK[k]])];
const slotList = s => [null, ...Object.keys(GEAR).filter(k => G_().own[k] && slotOf(k) === s)];
const baseName = s => s === 'w' ? (H.wpn === 'none' ? '맨손' : WPN[H.wpn].n) : '벗는다';
const deltas = (slot, id) => { const E = G_().on, a = GEAR[E[slot]] || {}, b = GEAR[id] || {}, r = []; for (const s in GSTAT) { const x = s === 'at' && slot === 'w' ? (GEAR[E.w]?.at ?? WPN[H.wpn].atk) : a[s] || 0, y = s === 'at' && slot === 'w' ? (b.at ?? WPN[H.wpn].atk) : b[s] || 0, v = +(y - x).toFixed(2); if (v) r.push([s, v]); } return r; };
function statLine(g, id, x, y) { const q = GEAR[id]; let X = x; for (const s in GSTAT) if (q[s]) { const t = `${GSTAT[s][0]} ${gtxt(s, q[s]).replace('+', s === 'at' ? '' : '+')}`; text(g, t, X, y, 'w', 9); X += t.length * 8 + 6; } }
function gearTick(m) { // 장비창
  m.gs = clamp(m.gs || 0, 0, 5); const S = SLOTS[m.gs][0], L = slotList(S), pg = 6; let use = -1;
  if (m.tap) { const [x, y] = m.tap; m.tap = null; if (x < 134) { const i = Math.floor((y - 40) / 28); if (i >= 0 && i < 6) { m.gs = i; m.gc = 0; m.i = 0; AU.ui('move'); } } else { const i = Math.floor(m.i / pg) * pg + Math.floor((y - 40) / 20); if (y < 160 && L[i] !== undefined) { if (m.gc && m.i === i) use = i; m.gc = 1; m.i = i; AU.ui('move'); if (use < 0) use = -1; } else if (y > 160 && m.gc) use = m.i; } if (use < 0) return true; }
  if (!m.gc) { if (hit('up')) { m.gs = (m.gs + 5) % 6; AU.ui('move'); } if (hit('down')) { m.gs = (m.gs + 1) % 6; AU.ui('move'); } if (hit('atk') || hit('ok')) { m.gc = 1; m.i = Math.max(0, L.indexOf(G_().on[S] || null)); AU.ui('ok'); } return false; }
  if (hit('up')) { m.i = (m.i + L.length - 1) % L.length; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % L.length; AU.ui('move'); } if (hit('left') || hit('dodge')) { m.gc = 0; AU.ui('no'); return true; } hit('right'); if (hit('atk') || hit('ok')) use = m.i;
  if (use >= 0 && equip(S, L[use])) AU.ui('got'); return true;
}
function gearRow(g, id, slot, x, y, w, on, worn, right) { nine(g, on ? 'slot_on' : 'slot', x, y, w, 19); const q = GEAR[id]; if (q) icon(g, q.ic, x + 4, y + 1); else if (slot === 'w' && WPN[H.wpn]?.icon) icon(g, WPN[H.wpn].icon, x + 4, y + 1); text(g, q ? q.n : baseName(slot), x + 24, y + 4, worn ? 'y' : 'w', 9); if (right) text(g, right, x + w - 8, y + 4, worn ? 'y' : 'd', 9, 2); }
function gearInfo(g, id, slot, y) {
  const q = GEAR[id]; if (q) { text(g, `${GK[q.k]} · ${GINFO[q.k]}`, 142, y, 'd', 9); statLine(g, id, 142, y + 13); } else text(g, slot === 'w' ? (H.wpn === 'azure' ? '아크만 다룰 수 있는 검. 보레아스의 검식을 쓴다' : '이야기에서 받은 무기') : '아무것도 착용하지 않는다', 142, y, 'd', 9);
  const D = deltas(slot, id); let X = 142; for (const [s, v] of D) { const t = GSTAT[s][0] + ' ' + gtxt(s, v); text(g, t, X, y + 26, v > 0 ? 'b' : 'r', 9); X += t.length * 8 + 6; if (X > 270) break; }
  if (slot === 'w' && q && know('first')) text(g, '아크 전용 검식은 쓸 수 없다', 142, y + 39, 'r', 9); else if (q && !canWear(id)) text(g, '한 팔로는 다룰 수 없다', 142, y + 39, 'r', 9);
}
function drawGear(g, m) {
  const E = G_().on; m.gs = clamp(m.gs || 0, 0, 5); SLOTS.forEach(([s, n], i) => { const y = 40 + i * 28; nine(g, i === m.gs ? 'slot_on' : 'slot', 12, y, 122, 26); const q = GEAR[E[s]]; if (q) icon(g, q.ic, 17, y + 5); else if (s === 'w' && WPN[H.wpn]?.icon) icon(g, WPN[H.wpn].icon, 17, y + 5); text(g, n, 37, y + 1, i === m.gs ? 'y' : 'd', 9); text(g, q ? q.n : s === 'w' ? baseName('w') : '없음', 37, y + 14, q || s === 'w' ? 'w' : 'd', 9); });
  const S = SLOTS[m.gs][0], L = slotList(S), pg = 6, p0 = m.gc ? Math.floor(m.i / pg) * pg : 0; L.slice(p0, p0 + pg).forEach((id, i) => gearRow(g, id, S, 138, 40 + i * 20, 168, m.gc && m.i === p0 + i, (E[S] || null) === id, (E[S] || null) === id ? '착용 중' : '')); if (L.length > pg) text(g, `${p0 / pg + 1}/${Math.ceil(L.length / pg)}`, 300, 212, 'y', 9, 2);
  gearInfo(g, m.gc ? L[m.i] : E[S] || null, S, 166); text(g, m.gc ? `${keyName('atk').replace(' 버튼', '')}: 착용한다` : `${keyName('atk').replace(' 버튼', '')}: 고른다`, 20, 212, 'd', 9);
}
// 상점: 왼쪽에 종류, 오른쪽에 물건
const SHOP = { on: 0 }; const SHK = [...GKW, ...GKA, 'sell'];
const shopList = k => k === 'sell' ? Object.keys(GEAR).filter(i => G_().own[i] && !Object.values(G_().on).includes(i)) : Object.keys(GEAR).filter(i => GEAR[i].k === k && !GEAR[i].drop && GEAR[i].t <= gearTier());
async function gearShop() { MENU.on = 1; Object.assign(MENU, { shop: 1, sk: 0, gc: 0, i: 0, ask: 0, tap: null }); AU.ui('open'); flush(); for (const im of ['ui/icons.png']) img(im); await until(() => !MENU.on); MENU.shop = 0; }
function shopTick(m) {
  const close = () => { m.on = 0; m.shop = 0; AU.ui('no'); flush(); saveGame(); }, k = SHK[m.sk], L = shopList(k); let go = -1; if (hit('menu')) return close();
  if (m.ask) { const r = askTick(m); if (r === 0) { const id = m.ask, q = GEAR[id]; if (k === 'sell') { delete G_().own[id]; silver(Math.floor(q.price / 3)); AU.ui('got'); m.i = 0; } else { H.gold -= q.price; G_().own[id] = 1; AU.ui('got'); toast(`${q.n}`, 'y'); if (canWear(id) && !G_().on[slotOf(id)] && slotOf(id) !== 'w') equip(slotOf(id), id); } saveGame(); } if (r >= 0) m.ask = 0; return; }
  for (const [x, y] of inp.taps.splice(0)) { if (x > 284 && y < 34) return close(); if (x < 92) { const i = Math.floor((y - 36) / 16); if (i >= 0 && i < SHK.length) { m.sk = i; m.gc = 0; m.i = 0; AU.ui('move'); return; } } else { const i = Math.floor(m.i / 5) * 5 + Math.floor((y - 40) / 22); if (y < 150 && L[i]) { if (m.gc && m.i === i) go = i; m.gc = 1; m.i = i; AU.ui('move'); } else if (y > 150 && m.gc && L[m.i]) go = m.i; } }
  if (!m.gc) { if (hit('dodge')) return close(); if (hit('up')) { m.sk = (m.sk + SHK.length - 1) % SHK.length; AU.ui('move'); } if (hit('down')) { m.sk = (m.sk + 1) % SHK.length; AU.ui('move'); } hit('left'); if (hit('atk') || hit('ok') || hit('right')) { if (L.length) { m.gc = 1; m.i = 0; AU.ui('ok'); } else AU.ui('no'); } return; }
  if (hit('left') || hit('dodge')) { m.gc = 0; AU.ui('no'); return; } hit('right'); if (L.length) { if (hit('up')) { m.i = (m.i + L.length - 1) % L.length; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % L.length; AU.ui('move'); } if (hit('atk') || hit('ok')) go = m.i; } else m.gc = 0;
  if (go >= 0) { const id = L[go]; if (k !== 'sell' && G_().own[id]) { AU.ui('no'); toast('이미 가지고 있다', 'd'); } else if (k !== 'sell' && H.gold < GEAR[id].price) { AU.ui('no'); toast('은화가 모자라다', 'r'); } else { m.ask = id; m.ci = 0; AU.ui('ok'); } }
}
function drawShop(g, m) {
  nine(g, 'win', 6, 28, 308, 206); nine(g, 'slot', 8, 8, 120, 24); text(g, '장비 상점', 68, 12, 'y', 11, 1); icon(g, 'coin', 218, 11); text(g, '은화 ' + H.gold, 238, 13, 'w', 9); text(g, '×', 304, 13, 'w');
  SHK.forEach((k, i) => { const y = 36 + i * 16; if (i === m.sk) nine(g, 'slot_on', 12, y, 80, 17); text(g, k === 'sell' ? '장비 팔기' : GK[k], 22, y + 3, i === m.sk ? 'y' : 'w', 9); });
  const k = SHK[m.sk], L = shopList(k), p0 = Math.floor(m.i / 5) * 5; if (!L.length) text(g, k === 'sell' ? '팔 수 있는 장비가 없다' : '들여놓은 물건이 없다', 202, 90, 'd', 9, 1);
  L.slice(p0, p0 + 5).forEach((id, i) => { const y = 40 + i * 22, q = GEAR[id], own = G_().own[id] && k !== 'sell', on = m.gc && m.i === p0 + i; nine(g, on ? 'slot_on' : 'slot', 98, y, 208, 21); icon(g, q.ic, 102, y + 2); text(g, q.n, 123, y + 5, own ? 'd' : 'w', 9); text(g, own ? '가지고 있음' : '은화 ' + (k === 'sell' ? Math.floor(q.price / 3) : q.price), 298, y + 5, own ? 'd' : H.gold < q.price && k !== 'sell' ? 'r' : 'y', 9, 2); });
  if (L.length > 5) text(g, `${p0 / 5 + 1}/${Math.ceil(L.length / 5)}`, 300, 150, 'y', 9, 2); const id = L[m.gc ? m.i : 0]; if (id) { g.save(); g.translate(-40, 0); gearInfo(g, id, slotOf(id), 162); g.restore(); } else if (k !== 'sell') text(g, GINFO[k], 102, 162, 'd', 9);
  text(g, `${keyName('atk').replace(' 버튼', '')}: ${k === 'sell' ? '판다' : '산다'}   ${keyName('dodge').replace(' 버튼', '')}: 돌아간다`, 102, 215, 'd', 9);
  if (m.ask) { const q = GEAR[m.ask]; drawAsk(g, q.n, k === 'sell' ? `은화 ${Math.floor(q.price / 3)}에 팔까?` : `은화 ${q.price}에 살까?`, k === 'sell' ? '판다' : '산다', '그만둔다', m.ci); }
}
