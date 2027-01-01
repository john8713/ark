'use strict';
// ───────── 더 많은 장비: 가벼운 갈래, 나라별 물건, 두목의 전용 장비 ─────────
const G4 = Object.fromEntries(Object.entries(GPRE).map(([k, p]) => [k, GEAR[p + 4]])), WLEN = { great: 21, sword: 17, dagger: 10, shield: 7, bow: 8, gaunt: 5, staff: 16 };
const gput = (id, g) => { for (const s in g) if (typeof g[s] === 'number' && !['aspd', 'mspd', 'hpr', 't', 'price'].includes(s)) g[s] = Math.round(g[s]); GEAR[id] = g; if (GKW.includes(g.k)) WPN[id] = { n: g.n, atk: g.at, kind: g.k, icon: g.ic, sp: g.ic, slash: 'steel', cls: g.k === 'great' ? 'great' : /shield|gaunt|bow|staff/.test(g.k) ? 'wood' : 'blade', len: WLEN[g.k] }; };
// 바탕 능력치에 배수를 곱한다. 속도는 천천히 오르게 한다
const gmul = (b, at, m) => { const r = {}; for (const s in GSTAT) if (b[s]) r[s] = s === 'at' ? b.at * at : s === 'aspd' || s === 'mspd' ? +(b[s] * (1 + (m - 1) * .45)).toFixed(2) : s === 'hpr' ? +(b.hpr * m).toFixed(1) : b[s] * m; return r; }, gplus = (a, b, m = 1) => { for (const s in b) a[s] = +((a[s] || 0) + b[s] * (s === 'aspd' || s === 'mspd' ? 1 : m)).toFixed(2); return a; };
{ // 왕국 상점의 다른 갈래: 같은 단계의 물건보다 바탕은 조금 낮고, 대신 다른 능력이 붙는다
  const V = { 2: ['d', { great: '늑대 사냥꾼의 대검', sword: '해적의 곡도', dagger: '도적의 비수', shield: '못 박은 방패', bow: '척후병의 활', gaunt: '싸움꾼의 손등', staff: '떡갈나무 지팡이', helm: '징 박은 투구', armor: '용병의 흉갑', robe: '떠돌이의 로브', glove: '궁수의 장갑', boots: '전령의 신발', cloak: '사냥꾼의 망토' }], 3: ['e', { great: '붉은 구리 대검', sword: '결투가의 세검', dagger: '구리 쌍칼', shield: '사자 문양 방패', bow: '구리 테 장궁', gaunt: '대장장이의 권갑', staff: '붉은 돌 지팡이', helm: '투기장 투구', armor: '구리 비늘 갑옷', robe: '연금술사의 로브', glove: '세공사의 장갑', boots: '산악병의 장화', cloak: '붉은 여우 망토' }], 4: ['f', { great: '숲지기의 대검', sword: '근위대의 장검', dagger: '그림자 숲의 칼', shield: '이끼 낀 탑 방패', bow: '사슴뿔 대궁', gaunt: '바위 부수개', staff: '세계수 가지', helm: '근위대의 투구', armor: '숲지기의 갑옷', robe: '현자의 로브', glove: '매잡이의 장갑', boots: '숲길 장화', cloak: '안개빛 망토' }] };
  const B = { great: { cdmg: 8, hp: 16 }, sword: { crit: 3, aspd: .03 }, dagger: { crit: 3, mspd: .03 }, shield: { hp: 24, res: 4 }, bow: { crit: 3, cdmg: 6 }, gaunt: { aspd: .04, sp: 8 }, staff: { MCT: 3, crit: 2 }, helm: { res: 4, sp: 6 }, armor: { res: 5, sp: 8 }, robe: { hp: 24, res: 4 }, glove: { hp: 14, cdmg: 6 }, boots: { hp: 14, res: 3 }, cloak: { def: 3, hp: 16 } };
  for (const t in V) for (const k in V[t][1]) { const b = GEAR[GPRE[k] + t]; gput('v' + t + GPRE[k], { k, n: V[t][1][k], t: +t, drop: 0, price: Math.round(b.price * 1.08 / 5) * 5, ...gplus(gmul(b, .95, .8), B[k], t * .5), ic: GPRE[k] + V[t][0] }); }
}
// 나라마다 모든 종류를 하나씩 갖춘다. 뒤에 있는 나라일수록 좋다
const FARG = {
  pardia: { c: '5', at: 1.12, m: 1.3, pr: 1.9, b: { sp: 8, crit: 1 }, n: { great: '난파선의 닻칼', sword: '산호 장검', dagger: '물고기 뼈 단검', shield: '거북 등딱지', bow: '고래 힘줄 활', gaunt: '집게발 권갑', staff: '조개 지팡이', helm: '선장의 투구', armor: '산호 비늘 갑옷', robe: '물결무늬 로브', glove: '어부의 장갑', boots: '갯바위 장화', cloak: '돛천 망토' } },
  serania: { c: '6', at: 1.27, m: 1.65, pr: 4, b: { mp: 14, res: 4 }, n: { great: '마력 절단검', sword: '수정 장검', bow: null, dagger: null, staff: null, shield: '마력 장막 방패', gaunt: '수정 건틀렛', helm: '연구원의 머리띠', armor: '마도 합금 갑옷', robe: null, glove: '마나 회로 장갑', boots: null, cloak: '별가루 망토' } },
  agnasia: { c: '7', at: 1.42, m: 2, pr: 7, b: { hp: 22, def: 2 }, n: { great: null, sword: null, dagger: '성유 바른 단검', shield: null, bow: '종탑지기의 활', gaunt: null, staff: '새벽 기도의 지팡이', helm: null, armor: null, robe: '백금 사제복', glove: '성기사의 장갑', boots: '순례자의 장화', cloak: null } }
};
for (const r in FARG) { const F = FARG[r]; FGEAR[r] ||= []; for (const [id, g] of FGEAR[r]) GEAR[id].ic = GPRE[g.k] + F.c, WPN[id] && (WPN[id].icon = WPN[id].sp = GEAR[id].ic); for (const k in F.n) if (F.n[k]) { const id = 'f' + F.c + GPRE[k], b = G4[k]; gput(id, { k, n: F.n[k], t: 4, drop: 2, price: Math.round(b.price * F.pr / 10) * 10, ...gplus(gmul(b, F.at, F.m), F.b), ic: GPRE[k] + F.c }); FGEAR[r].push([id, GEAR[id]]); } }
const FARSHOP = () => H.spin && G.roam && FGEAR[realmHere()] ? FGEAR[realmHere()].map(q => q[0]) : null;
async function gearTalk() { for (; ;) { const c = await chooseOne('“멀리서 오셨네요. 천천히 보세요.”', ['장비를 본다', '회복약과 재료', '그만둔다']); if (c === 2) return; if (c === 0) await gearShop(); else await farShop(); } }
// ── 두목의 전용 장비: [종류, 이름, 그림 색, 특기]
const BGEAR = {
  road: ['great', '산적왕의 도살검', '9', { cdmg: 14 }], westwood: ['gaunt', '큰 곰의 앞발', '8', { cdmg: 16, hp: 30 }], lakeside: ['cloak', '늙은 두꺼비 가죽', 'a', { hp: 50, hpr: .8 }], oldfort: ['shield', '요새 골렘의 문짝', '8', { def: 8, hp: 40 }], pit: ['dagger', '어미 거미의 독니', '9', { crit: 7 }], drains: ['boots', '왕쥐의 도둑 신발', '8', { mspd: .05, crit: 4 }], snowwood: ['helm', '설원 유인원의 두개골', 'b', { res: 12, cdmg: 10 }],
  dunes: ['bow', '큰 전갈의 꼬리활', '8', { crit: 6, cdmg: 10 }], plain: ['great', '오우거의 몽둥이칼', '8', { hp: 60 }], ernel: ['staff', '병든 고목의 심장가지', 'a', { mp: 24, MAG: 6 }], ernelw: ['bow', '은빛 사슴뿔 활', 'b', { mspd: .05, crit: 5 }], hills: ['armor', '산울림 뼈갑옷', '8', { hp: 90 }], blackland: ['robe', '땅벌레의 비단 로브', 'c', { mp: 26, res: 8 }], ashen: ['sword', '첨탑 석상의 검', 'c', { crit: 6, hp: 40 }],
  crystals: ['glove', '주인 잃은 철손', 'b', { aspd: .05 }], under: ['helm', '시험기 24호의 머리', 'b', { MCT: 8, crit: 4 }], westedge: ['armor', '숲지기 곰의 털갑옷', 'a', { hpr: 1 }], outpost: ['shield', '명령 잃은 방벽', 'c', { def: 9 }], islewood: ['gaunt', '섬곰의 발톱', 'a', { crit: 6 }], bog: ['boots', '왕도마뱀 가죽 장화', 'a', { sp: 20 }], bluff: ['cloak', '큰 새의 깃 망토', 'b', { mspd: .06 }],
  islewd: ['gaunt', '섬곰의 발톱', 'a', { crit: 6, aspd: .04 }], islebog: ['boots', '왕도마뱀 가죽 장화', 'a', { sp: 22, res: 8 }], islecl: ['cloak', '큰 새의 깃 망토', 'b', { mspd: .06, crit: 4 }], shoals: ['sword', '바다뱀의 등뼈검', 'b', { crit: 7, cdmg: 12 }],
  manafield: ['great', '수정 거인의 팔', 'b', { cdmg: 18, mp: 20 }], mistbog: ['dagger', '늪 뱀의 송곳니', 'a', { crit: 8, hpr: 1 }], oldgrave: ['staff', '꺼지지 않는 촛대', '9', { MAG: 9, mp: 30 }], drowned: ['glove', '파수꾼의 자동 손', 'c', { aspd: .07, MCT: 8 }],
  pilgrim: ['cloak', '흰 갈기 망토', '8', { hp: 80, mspd: .06 }], ruinabbey: ['armor', '이름 없는 갑옷', 'c', { def: 10, hp: 90 }], tombs: ['robe', '묘소의 그림자 옷', 'c', { MAG: 12, res: 14 }], archive: ['helm', '파수상의 돌 왕관', '9', { hp: 120, crit: 8 }]
};
const bossLv = f => FIELD[f]?.lv || ({ hills: 30, ernel: 30, ernelw: 30, blackland: 33, ashen: 33, outpost: 33, plain: 28, dunes: 27, oldfort: 27 }[f] || 24);
for (const f in BGEAR) { const [k, n, c, b] = BGEAR[f], L = bossLv(f), far = !!FIELD[f]?.lv, at = far ? 1.24 + (L - 34) / 60 * .42 : 1.04 + (L - 24) / 9 * .08, m = far ? 1.6 + (L - 34) / 60 * 1.1 : 1.15 + (L - 24) / 9 * .2; gput('u_' + f, { k, n, t: 4, drop: 2, uq: 1, price: Math.round((far ? 900 + (L - 34) * 45 : 420 + (L - 24) * 20) / 10) * 10, ...gplus(gmul(G4[k], at, m), b), ic: GPRE[k] + c }); }
// 낮은 확률로 떨어뜨린다. 못 얻을 때마다 아주 조금씩 오른다
const uqP = f => .07 + Math.min(.08, (H.uqn?.[f] || 0) * .01);
function beastGear(key, f) {
  const id = 'u_' + key; if (H.spin) (H.sp.bt ||= {})[key] = H.sp.jd || 0; if (!GEAR[id] || gearTier() < 3) return; if (G_().own[id]) return; const m = H.uqn ||= {}; if (Math.random() > uqP(key)) { m[key] = (m[key] || 0) + 1; return; }
  G_().own[id] = 1; const g = GEAR[id]; AU.ui('level'); flash(80, '#f8dc74'); addFx('icon', f.x, f.z, 34, { n: g.ic, life: 2600 }); toast('전용 장비를 얻었습니다!', 'y'); toast(g.n, 'g'); toast('장비창에서 착용할 수 있습니다', 'n');
}
// 스핀오프에서는 의뢰를 두 개 끝낼 때마다 두목이 돌아온다
function beastBack(key) { if (!H.spin) return; const b = H.sp.bt?.[key], k = 'b_' + key + '_' + H.ch; if (H.got?.[k] && (H.sp.jd || 0) - (b ?? -9) >= 2) delete H.got[k]; }
// ───────── 온 세상에 흩어진 드래곤의 흔적 ─────────
// 한 번에 흔적 하나만 쫓을 수 있다. 어느 지역인지는 수첩의 글로 짐작해야 하고, 가짜 흔적도 섞여 있다
Object.assign(NEST.green, { at: 'islebog', x: 760, where: '파르디아 남쪽 습지' }); Object.assign(NEST.ice, { at: 'ruinabbey', x: 720, where: '신성제국의 무너진 수도원' }); Object.assign(NEST.sand, { x: 1040 });
const NTR = {
  green: [[['ernel', 'hills', 'westwood'], '한쪽으로 쓰러진 나무', '왕국 어딘가에 나무가 한쪽으로만 쓰러진 숲이 있다고 합니다.'], [['lakeside', 'ernel'], '물에 뜬 초록 비늘', '비늘은 물가로 흘러갔을 것입니다.'], [['islewd', 'islecl'], '배보다 큰 그림자 이야기', '초록 용이 남쪽 바다를 건넜다고 합니다. 섬의 숲이나 절벽을 찾아보세요.'], [['manafield', 'mistbog'], '독에 시든 풀밭', '세르아니아에서 풀이 하룻밤 사이에 시들었다는 소문이 있습니다.'], [['shoals', 'islecl'], '소금에 전 발톱 자국', '용이 다시 섬으로 돌아갔습니다. 바닷가 쪽입니다.'], [['islewd', 'islebog'], '이끼가 자란 허물', '용은 섬의 축축한 곳에서 허물을 벗습니다.'], [['islebog', 'islewd'], '따뜻한 진흙', '둥지가 가깝습니다. 섬의 숲이나 습지에서 온기가 남은 땅을 찾아보세요.']],
  sand: [[['dunes', 'road'], '김이 오르는 숨구멍', '낮에는 모래 밑에서 잔다고 합니다. 왕도 남쪽부터 살펴보세요.'], [['pit', 'oldfort'], '유리처럼 녹은 벽', '땅속을 헤엄치듯 다닌다고 합니다. 지하나 무너진 곳을 살펴보세요.'], [['shoals', 'islecl'], '반쯤 묻힌 고래 뼈', '파르디아 바닷가에서 땅이 꺼졌다고 합니다.'], [['manafield', 'oldgrave'], '통째로 뒤집힌 땅', '세르아니아의 들판이나 묘지가 하룻밤 사이에 뒤집혔습니다.'], [['pilgrim', 'ruinabbey'], '가라앉은 석상', '신성제국 순례자들이 땅울림을 느꼈다고 합니다.'], [['blackland', 'oldfort'], '굴의 다른 쪽 입구', '굴은 왕국으로 이어져 있습니다. 메마른 땅을 찾아보세요.'], [['dunes', 'blackland'], '뜨거운 모래', '둥지가 가깝습니다. 뜨거운 모래가 솟는 곳을 찾아보세요.']],
  ice: [[['snowwood', 'hills'], '얼어붙은 큰 발자국', '왕국의 높은 곳에서 여름에도 눈이 녹지 않는다고 합니다.'], [['oldfort', 'snowwood'], '통째로 언 갑옷', '예전에 용과 싸운 병사들이 있었습니다.'], [['manafield', 'oldgrave'], '푸른 서리가 낀 수정', '용은 찬바람을 타고 세르아니아로 갔습니다.'], [['mistbog', 'drowned'], '얼어 버린 물웅덩이', '연방의 물가가 한꺼번에 얼었다고 합니다.'], [['pilgrim', 'ruinabbey'], '얼음에 갇힌 종', '신성제국의 산에서 종소리가 멎었습니다.'], [['tombs', 'archive'], '얼음 용을 적은 기록', '대성당 지하에 옛 기록이 남아 있다고 합니다.'], [['ruinabbey', 'pilgrim'], '푸른빛이 새는 틈', '둥지가 가깝습니다. 산을 등진 곳에서 푸른빛을 찾아보세요.']],
  black: [[['blackland', 'hills'], '아버지가 새긴 표시', '‘그놈은 북쪽에서 와서 동쪽으로 갔다.’ 북쪽 산이나 검은 땅에 표시가 있을 것입니다.'], [['snowwood', 'oldfort'], '눈 위에 굳은 검은 피', '다친 용이 피를 흘리며 북쪽을 지나갔습니다.'], [['ernel', 'westwood'], '검게 탄 나무', '숲에서 쉬어 간 흔적이 있을지도 모릅니다.'], [['ashen', 'blackland'], '낡은 모닥불 자리', '아버지는 용을 뒤쫓아 동쪽 끝까지 갔습니다.'], [['blackland', 'ashen'], '아직 마르지 않은 피', '둥지가 가깝습니다. 핏자국을 따라가세요.']]
};
const nstep = k => (H.sp.nest[k] || []).length, nseed = () => H.sp.ns ||= 1 + (Math.random() * 1e6 | 0), nestNow = k => { const i = nstep(k), T = NTR[k][i]; if (nestOpen(k) || !T) return null; return { i, T, f: T[0][hashS('n' + nseed() + k + i) % T[0].length], wait: k !== 'black' && H.sp.nj?.[k] !== undefined && (H.sp.jd || 0) <= H.sp.nj[k] }; };
const nestTip = k => { const q = nestNow(k); return !q ? '' : q.wait ? '흔적이 끊겼습니다. 의뢰를 하나 더 끝내면 새 소문을 들을 수 있습니다.' : q.T[2]; };
function traceSpots(k, id, r) {
  const q = nestNow(k); if (!q || q.wait || !q.T[0].includes(id)) return; const W = SCN[FIELD[id].s].w, S = H.sp, R = n => hashS('t' + nseed() + k + q.i + id + n) % 1000 / 1000, D = S.dc ||= {}, real = q.f === id, n = real ? 2 : 2, hit_ = real ? hashS('h' + nseed() + k + q.i) % n : -1;
  for (let j = 0; j < n; j++) { const key = k + q.i + id + j; if (D[key]) continue; r.push({ id: 'cl_' + key, x: Math.round(220 + (W - 420) * (j + .15 + R(j) * .7) / n), z: Math.round(156 + R(j + 5) * 54), kind: 'item', ic: 'track', label: '흔적을 살펴본다', f: async a => { a.gone = 1; if (j !== hit_) { D[key] = 1; AU.ui('no'); await talk([[`가까이서 보니 멧돼지가 판 자국이었다.`, '바람에 쓰러진 자리였다. 용은 아니다.', '오래된 모닥불 자국이었다.', '큰 새의 깃털이었다. 용은 아니다.'][hashS(key) % 4]]); return saveGame(); } await traceGot(k, q); } }); }
}
async function traceGot(k, q) {
  const S = H.sp, N = NEST[k]; AU.ui('up'); (S.nest[k] ||= []).push(q.i); (S.nj ||= {})[k] = S.jd || 0; const c = nstep(k), all = NTR[k].length; await talk([`${q.T[1]}.\n아버지의 수첩에 옮겨 적었다.`, ...(k === 'black' && q.i === 0 ? [['me', '……아빠 글씨다. 여기까지 왔었구나.', 'shock']] : [])]); toast(`${N.hid}의 흔적 ${c}/${all}`, 'b');
  if (c >= all) { toast('둥지를 찾아냈습니다!', 'y'); AU.ui('level'); await talk([['me', `이어졌다. 둥지는 ${N.where}야.`]]); } else if (k === 'black') toast('다음 흔적은 수첩에 적혀 있습니다', 'n'); else toast('의뢰를 끝내면 다음 소문이 들려옵니다', 'n'); saveGame();
  if (c % 2 === 0 && G.wild) { AU.fx('growl'); const p = G.player, w = G.wild; for (const s of [-1, 1]) { const m = w.W.mons[0][0], f = wildFoe({ d: [m, clamp(p.x + s * 90, 20, G.scene.w - 20), clamp(p.z + s * 14, 154, 216), { hp: FOE[m].hp * 1.8 }] }); f.onDie = () => { }; rouse(f); } }
}
// 다친 검은 용: 움직일 때마다 피가 떨어지고, 가끔 상처 때문에 주저앉는다
const woundTick = N => { let c = 0, k = 9000; return (dt, F, t) => { N(dt, F, t); const f = F[0]; if (!f || f.dead) return; if ((c -= dt) <= 0) { c = 380; const x = f.x + rnd(-14, 14), z = f.z + rnd(-3, 5); fxp(143, 2600, function (g, cx) { g.fillStyle = this.t > 1900 && (this.t / 90 | 0) % 2 ? '#3c1420' : '#6c1c30'; g.fillRect(Math.round(x - cx), z | 0, 5, 2); g.fillRect(Math.round(x - cx) + 1, (z | 0) - 1, 3, 1); }); } if ((k -= dt) <= 0 && f.s === 'idle' && !f.fly && !f.hide) { k = 15000; f.s = 'stag'; f.tm = 1700; f.set('hurt', 1); AU.fx('growl'); addFx('num', f.x, f.z, 92, { s: '상처가 벌어졌다!', c: 'y', life: 1200 }); } }; };
// ───────── 승급 시험: 사람과의 일대일은 진짜 시험이다 ─────────
const duelMind = r => { let cd = 3600, ph = 0; return dt => {
  const f = G.foes[0], P = G.player; if (!f || f.dead || P.st === 'dead') return; const low = f.hp < f.mhp * .5; if (low && !ph) { ph = 1; f.spd *= 1.22; f.cd *= .7; f.aura = 1; f.guard = Math.min(.5, (f.guard || 0) + .1); AU.fx('roar'); shake(3, 400); addFx('num', f.x, f.z, 50, { s: r > 4 ? '진심' : '이제부터다', c: 'r', life: 1300 }); }
  if ((cd -= dt) > 0 || f.s !== 'idle') return; cd = low ? 2600 : 3900; const A = f.atk * 1.15, k = Math.random() * 3 | 0, fc = f.face = sgn(P.x - f.x) || 1, hot = '#f8dc74', cx = x => clamp(x, 16, 464), cz = z => clamp(z, 154, 216);
  if (k === 0) { f.s = 'cast'; f.tm = 1050; f.set('heavy', 1); const x0 = f.x, z = P.z; for (let i = 0; i < 6; i++) zone(cx(x0 + fc * (30 + i * 36)), z, 21, 12, 620 + i * 26, A, { hot, line: 1 }); after_(P, 640, () => { if (f.dead) return; AU.swing('great'); f.x = cx(x0 + fc * 170); f.z = z; }); }
  else if (k === 1) { f.s = 'cast'; f.tm = 900; f.set('heavy', 1); zone(f.x, f.z, 62, 24, 640, A * 1.2, { hot, snd: 'crash' }); if (low) after_(P, 620, () => { if (!f.dead) zone(cx(P.x), cz(P.z), 40, 16, 560, A, { hot }); }); }
  else { f.s = 'cast'; f.tm = 420; AU.fx('dodge'); f.x = cx(P.x - P.face * 40); f.z = cz(P.z); f.face = sgn(P.x - f.x) || 1; f.set('atk1', 1); zone(P.x, P.z, 26, 12, 430, A, { hot }); }
}; };
// 일대일 시험의 상대 체력: 전공마다 한 번에 몰아치는 힘이 달라서 걸리는 시간이 비슷해지도록 맞춘다 (D→C, B→A, A→S)
const RKH = { great: [1.6, .95, .7], sword: [1.7, 1.05, .85], dagger: [1.7, 1.1, .85], shield: [1.3, .78, .55], gaunt: [1.6, 1, .78], bow: [1.5, .85, .52], magic: [2.1, 2.2, 1.6], eng: [2.2, 1.08, .74] };
async function rankFight(X) {
  const S = H.sp, solo = X.f.length === 1, melee = S.major === 'arms' && wkind() !== 'bow', lv = 1 + Math.max(0, H.lv - (17 + S.rk * 2.6)) * .018;
  const hpM = (melee ? 2.9 : 1.8) * degPow() * (solo ? RKH[S.major === 'arms' ? wkind() : S.major === 'eng' ? 'eng' : 'magic']?.[[0, 0, 0, 0, 1, 2][S.rk]] ?? 1 : 1.25) * lv, atM = 1.25 * (solo ? [0, 0, 1.3, 0, 1.12, 1.02][S.rk] : 1.2) * (1 + (lv - 1) * .7); if (solo) await talk([['bram', X.boss === '조합장 브람' ? '약은 못 쓴다. 나도 안 쓸 거니까 공평하지?' : '일대일이다. 약은 못 쓴다.', 'n']]);
  G.lost = 0; await fight({ once: 1, perm: { item: 0 }, boss: X.boss, foes: X.f.map(([k, x, z, q]) => { const o = { ...(q || {}), hp: Math.round((q?.hp || FOE[k].hp) * hpM), atk: Math.round((q?.atk || FOE[k].atk) * atM) }; if (solo) Object.assign(o, { cd: (q.cd || 480) * .72, wind: (q.wind || 340) * .86, spd: (q.spd || 1.35) * 1.12, guard: (q.guard || .3) + .06, poise: S.major === 'arms' ? (q.poise || 90) * 1.6 : 240 }); return [k, x, z, o]; }), goal: '승급 시험을 통과하세요', at: [120, 188], bgm: 'boss', maxAtk: 3, tick: solo ? duelMind(S.rk) : null });
  if (!G.lost) { for (const f of G.foes) if (f.keep) { f.dead = 0; f.hp = 1; f.ai = () => { }; f.trail = false; f.armed = false; f.set('kneel'); } return true; }
  G.player.armed = false; AU.play('home'); toast('승급 시험에 떨어졌습니다', 'r'); await talk([['bram', solo ? '거기까지. 공격이 끝나는 순간을 봐라. 그때만 비어 있어.' : '거기까지. 몸부터 추스르고 다시 와.', 'n']]); await rest_(); saveGame(); await fade(1, 300); G.roamGo('guild'); return false;
}
// 모은 전용 장비를 퀘스트 창에서 볼 수 있다
{ const L0 = spList; spList = r => { L0(r); if (H.sp.rk < 1) return; const K = Object.keys(BGEAR).filter(f => !/^(plain|ernelw|crystals|under|westedge|outpost|islewood|bog|bluff)$/.test(f)), n = K.filter(f => G_().own['u_' + f]).length; r.push({ hunt: { nm: '두목의 전용 장비', ic: 'gt9', sub: '수집', d: '지역마다 있는 두목이 낮은 확률로 떨어뜨립니다. 상점 물건보다 좋습니다. 의뢰를 두 개 끝낼 때마다 두목이 돌아옵니다.', g2: n >= K.length ? '모두 모았습니다' : '두목을 쓰러뜨리세요', n, c: K.length, rw: '' }, s: n >= K.length ? 3 : 1 }); }; }
// ───────── 6서클부터는 시험이 없다. 스스로 깨닫는다 (조건은 게임 안에서 알려 주지 않는다) ─────────
const kcOf = () => H.sp.kc ?? (H.sp.jd || 0) * 6, HOMEF = JF.map(q => q[0]), FARF = Object.keys(FIELD).filter(f => FIELD[f].lv), sawAll = L => L.every(f => H.sp.vs?.[f]), drakes = () => Object.keys(H.sp.slain || {}).filter(k => H.sp.slain[k]).length;
const AWAKE = {
  6: [() => kcOf() >= 400, ['셀 수 없이 많은 마물과 싸웠다.\n언제부터인가 주문을 외우지 않고 있었다.', '손을 들기도 전에 마나가 먼저 움직였다.']],
  7: [() => sawAll(HOMEF), ['왕국의 끝에서 끝까지 걸었다.\n숲도 눈밭도 모래도, 흐르는 마나는 하나였다.', '밖에서 끌어올 필요가 없었다. 처음부터 이어져 있었으니까.']],
  8: [() => (drakes() >= 2 || lfEnds() >= 1) && kcOf() >= 1000, ['용의 숨결을 몇 번이나 맞고도 살아남았다.\n눈을 감으면 아직도 그 열기가 보인다.', '용은 마법을 쓰는 게 아니었다. 그냥 숨을 쉬는 거였다.']],
  9: [() => sawAll([...HOMEF, ...FARF]) && Object.keys(H.sp.bt || {}).length >= 20, ['갈 수 있는 곳은 전부 가 봤다.\n그런데도 하늘은 조금도 가까워지지 않았다.', '……아. 올라가는 게 아니었구나.']],
  10: [() => (drakes() >= 4 || lfEnds() >= 3) && kcOf() >= 2500, ['네 마리의 용이 남긴 비늘이 수첩 사이에서 희미하게 빛났다.', '열 번째 고리는 새로 만드는 게 아니었다.\n아홉 개를 전부 놓아주자, 저절로 생겼다.']]
};
let awT = 0;
function awakeTick(dt) {
  if ((awT += dt) < 900) return; awT = 0; const S = H.sp, p = G.player; if (!H.spin || !G.roam || !G.controls || G.busyTalk || MENU.on || G.boss || !p || p.st !== 'free') return; const mg = S.major === 'magic'; if (mg ? !S.el || S.cir < 5 || S.cir >= cirTop() : deg() < 5) return;
  if (G.actors.some(e => e instanceof Foe && !e.dead && !e.idle && Math.abs(e.x - p.x) < 260)) return; if (!mg) return degAwake(); const A_ = AWAKE[S.cir + 1]; if (A_ && A_[0]()) awaken(S.cir + 1, A_[1]).catch(e => { if (!(e instanceof Abort)) throw e; });
}
async function awaken(n, L) {
  const S = H.sp, id = RUN, p = G.player; G.stopAI = true; G.player.inv = 9000; await talk([me('…….', 'close'), ...L, async () => { S.cir = n; S.cxp = 0; p.set('cast'); castCir(p, n, elem(), 2400); AU.fx('dragon'); AU.ui('level'); shake(3, 900); column_(p.x, p.z, 14, 100, elem(), 1500); await wait(2300); p.set('stand'); }, CIRT[n][0].replace('탑의 유리창이 덜덜 떨렸다', '발밑의 돌이 덜덜 떨렸다').replace('탑 전체가', '땅 전체가')]);
  chk(id); G.stopAI = false; if (G.roam) G.controls = true; p.go('free', 'idle'); p.inv = 1500; toast(`${n}서클 · ${CIRN(n)}`, 'b'); const q = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10'].find(r => skOf(r)?.cir === n); if (q) skGot(q); saveGame();
}
{ const u0 = wildTick; wildTick = (dt, ...a) => { const r = u0(dt, ...a); awakeTick(dt); return r; }; }
// ───────── 6서클부터는 마나가 늘 몸을 감돌고, 8서클부터는 발밑에 마법진이 떠 있다 ─────────
{
  const d0 = Hero.prototype.draw, on = p => H?.spin && H.sp.major === 'magic' && H.sp.el && H.sp.cir >= 6 && !p.hide && p.st !== 'dead';
  // 마나 알갱이: 뒤쪽(b=1)은 몸보다 먼저, 앞쪽은 몸 위에 그린다. 꼬리가 짧게 따라온다
  const motes = (g, X, Y, c, C, b) => { const n = 7 + (c - 6) * 2; for (let i = 0; i < n; i++) for (let q = 0; q < 10; q++) { const s = i % 2 ? -1 : 1, a = i / n * 6.283 + s * (G.t - q * 38) / (720 + i % 3 * 130), k = Math.sin(a); if (k < 0 !== !!b) continue; const r = 15 + i % 3 * 3, y = Y - 4 - (i * 11 % 27) - Math.sin(G.t / 640 + i * 1.7) * 4 + k * 4; g.globalAlpha = 1 - q * .09; g.fillStyle = C[q === 0 ? 0 : q < 5 ? 1 : 2]; const z = q < 2 && i % 2 === 0 ? 2 : 1; g.fillRect(Math.round(X + Math.cos(a) * r), Math.round(y), z, z); } g.globalAlpha = 1; };
  const seal = (g, X, Y, c, C) => {
    const R = 23 + (c - 8) * 3, put = (x, y, w = 1) => g.fillRect(Math.round(X + x), Math.round(Y + y * .36), w, 1), T = G.t; g.globalAlpha = .62 + Math.sin(T / 520) * .14;
    g.fillStyle = C[1]; for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283; put(Math.cos(a) * R, Math.sin(a) * R, 2); } g.fillStyle = C[2]; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; put(Math.cos(a) * (R - 6), Math.sin(a) * (R - 6), 1); }
    g.fillStyle = C[0]; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + T / 1900; put(Math.cos(a) * (R - 3), Math.sin(a) * (R - 3), i % 3 ? 1 : 3); }
    const star = (m, sp, col) => { g.fillStyle = col; for (let i = 0; i < m; i++) { const a = i / m * 6.283 + T / sp, b = a + 6.283 * (m === 5 ? 2 : 1) / m; for (let j = 0; j < 12; j++) { const t = j / 12; put((Math.cos(a) * (1 - t) + Math.cos(b) * t) * (R - 6), (Math.sin(a) * (1 - t) + Math.sin(b) * t) * (R - 6)); } } };
    star(3, 2600, C[1]); star(3, -2600, C[1]); if (c >= 9) star(4, 3400, C[2]); if (c >= 10) { g.fillStyle = C[0]; for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283 - T / 2400; if (i % 8 < 5) put(Math.cos(a) * (R + 4), Math.sin(a) * (R + 4)); } } g.globalAlpha = 1;
  };
  Hero.prototype.draw = function (g, cx) { if (!on(this)) return d0.call(this, g, cx); const c = H.sp.cir, C = ECOL[elem()], X = Math.round(this.x) - cx, Y = this.z - (this.y || 0); if (c >= 8) seal(g, X, this.z, c, C); motes(g, X, Y, c, C, 1); d0.call(this, g, cx); motes(g, X, Y, c, C, 0); };
}
