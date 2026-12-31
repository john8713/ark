'use strict';
// ───────── 넓은 세계: 들판의 마물, 채집, 보물상자, 사냥 의뢰, 떠돌이 상인 ─────────
const KN = { rat: '쥐 마물', wolf: '늑대 마물', hog: '멧돼지 마물', goblin: '고블린', bandit: '산적', bandit2: '덩치 산적', spider: '거미 마물', bat: '박쥐 마물', toad: '두꺼비 마물', lizard: '도마뱀 마물', bear: '곰 마물', icewolf: '눈늑대', scorpion: '전갈 마물', ironbeast: '철제 마수', doll: '무장 인형', raptor: '절벽 날짐승', ogre: '오우거', wcrab: '게 마물', wape: '유인원 마물', wgolem: '골렘', stag: '사슴 마물', treant: '고목 마물', moth: '나방 마물', hound: '검은 사냥개', shade: '그림자 마물', gargoyle: '석상 날짐승', worm: '땅벌레 마물' };
Object.assign(FOE, {
  hog: { spr: 'boar', hp: 260, atk: 15, spd: .95, reach: 92, wind: 620, act: 520, rec: 900, cd: 1000, xp: 24, hr: 15, ht: 24, charge: 3.1, hv: 1, poise: 70, snd: 'growl', drop: 'hide' },
  spider: { spr: 'spider', hp: 120, poise: 44, atk: 12, spd: 1.2, reach: 27, wind: 340, act: 120, rec: 460, cd: 640, xp: 16, hr: 12, ht: 16, leap: 1.4, drop: 'fang', snd: 'squeak' },
  bat: { spr: 'bat', hp: 62, atk: 9, spd: 1.65, reach: 16, wind: 300, act: 130, rec: 380, cd: 720, xp: 10, hr: 8, ht: 26, light: 1, leap: 1.8, snd: 'squeak', drop: 'fang' },
  toad: { spr: 'toad', hp: 170, poise: 52, atk: 12, spd: .9, reach: 32, wind: 420, act: 130, rec: 620, cd: 760, xp: 18, hr: 12, ht: 20, leap: 1.2, drop: 'hide' },
  lizard: { spr: 'lizard', hp: 180, poise: 52, atk: 14, spd: 1.15, reach: 28, wind: 360, act: 120, rec: 520, cd: 640, xp: 20, hr: 14, ht: 14, drop: 'hide', def: 3 },
  bear: { spr: 'bear', hp: 620, poise: 110, atk: 23, spd: 1.05, reach: 34, wind: 560, act: 140, rec: 760, cd: 620, xp: 60, hr: 16, ht: 32, hv: 1, snd: 'roar', drop: 'hide' },
  icewolf: { spr: 'icewolf', hp: 112, poise: 44, atk: 14, spd: 1.65, reach: 26, wind: 370, act: 200, rec: 470, cd: 660, xp: 18, hr: 12, ht: 24, leap: 2.7, snd: 'growl', drop: 'fang' },
  scorpion: { spr: 'scorpion', hp: 190, poise: 60, atk: 16, spd: 1, reach: 32, wind: 430, act: 120, rec: 640, cd: 660, xp: 24, hr: 16, ht: 18, mat: 'shell', def: 5, drop: 'shell' },
  ironbeast: { spr: 'ironbeast', hp: 560, poise: 120, atk: 22, spd: 1.1, reach: 36, wind: 540, act: 140, rec: 780, cd: 640, xp: 56, hr: 16, ht: 32, hv: 1, mat: 'shell', def: 9, drop: 'part' },
  doll: { spr: 'doll', hp: 210, poise: 56, atk: 13, spd: 1.05, reach: 25, wind: 380, act: 110, rec: 500, cd: 600, xp: 22, wpn: 'iron', mv: 'atk1', combo: ['atk1', 'atk2'], guard: .16, mat: 'wood', drop: 'part' },
  raptor: { spr: 'raptor', hp: 190, poise: 50, atk: 16, spd: 1.75, reach: 30, wind: 420, act: 210, rec: 520, cd: 900, xp: 25, hr: 13, ht: 34, leap: 2.9, drop: 'feather', snd: 'screech' },
  ogre: { spr: 'ogre', hp: 1500, poise: 220, atk: 28, spd: .85, reach: 58, wind: 680, act: 150, rec: 900, cd: 720, xp: 130, hr: 22, ht: 60, hv: 1, slam: 1, snd: 'roar', drop: 'mcore' },
  wcrab: { spr: 'crab', hp: 260, atk: 15, spd: .7, reach: 28, wind: 520, act: 130, rec: 900, cd: 700, xp: 28, hr: 17, ht: 22, mat: 'shell', def: 6, poise: 80, shell: 1, qk: 'crab', drop: 'shell' },
  wape: { spr: 'ape', hp: 760, atk: 23, spd: 1, reach: 30, wind: 540, act: 130, rec: 760, cd: 580, xp: 66, hr: 14, ht: 38, hv: 1, poise: 110, snd: 'roar', drop: 'mcore' },
  stag: { spr: 'stag', hp: 230, poise: 60, atk: 16, spd: 1.35, reach: 90, wind: 560, act: 430, rec: 760, cd: 980, xp: 26, hr: 14, ht: 34, charge: 3.6, hv: 1, drop: 'hide' },
  treant: { spr: 'treant', hp: 1300, poise: 210, atk: 26, spd: .7, reach: 46, wind: 720, act: 150, rec: 950, cd: 760, xp: 110, hr: 19, ht: 56, hv: 1, slam: 1, mat: 'wood', drop: 'mush' },
  moth: { spr: 'moth', hp: 90, atk: 11, spd: 1.3, reach: 18, wind: 360, act: 130, rec: 420, cd: 900, xp: 16, hr: 9, ht: 28, light: 1, leap: 1.6, cast: 4200, hot: '#7cc4b0', drop: 'herb' },
  hound: { spr: 'hound', hp: 150, poise: 50, atk: 17, spd: 1.8, reach: 26, wind: 340, act: 200, rec: 440, cd: 580, xp: 24, hr: 12, ht: 24, leap: 2.8, snd: 'growl', drop: 'fang' },
  shade: { spr: 'shade', hp: 190, poise: 50, atk: 15, spd: 1, reach: 26, wind: 440, act: 130, rec: 560, cd: 700, xp: 26, hr: 12, ht: 28, cast: 3600, hot: '#a43450', drop: 'mcore' },
  gargoyle: { spr: 'gargoyle', hp: 230, poise: 70, atk: 18, spd: 1.6, reach: 30, wind: 440, act: 210, rec: 560, cd: 860, xp: 30, hr: 13, ht: 34, leap: 2.8, mat: 'shell', def: 6, snd: 'screech', drop: 'ore' },
  worm: { spr: 'worm', hp: 320, poise: 90, atk: 21, spd: .6, reach: 38, wind: 560, act: 140, rec: 780, cd: 640, xp: 36, hr: 14, ht: 30, hv: 1, drop: 'shell' },
  wgolem: { spr: 'golem', hp: 720, atk: 23, spd: .75, reach: 30, wind: 580, act: 130, rec: 880, cd: 760, xp: 66, hr: 15, ht: 38, hv: 1, poise: 130, mat: 'shell', def: 9, drop: 'mcore' }
});
const MAT = { herb: ['약초', 3], mush: ['버섯', 3], hide: ['가죽', 5], fang: ['송곳니', 5], shell: ['껍데기', 6], feather: ['깃털', 6], ore: ['광석', 7], part: ['부품', 9], mcore: ['마물의 핵', 18] };
const MICON = k => k === 'mcore' ? 'core' : k === 'part' ? 'gear' : k;
// 지니고 있기만 해도 힘이 되는 부적
const CHARM = { boots: ['가죽 각반', '스태미나 +12', 'hide', { sp: 12 }, 45], pouch: ['약초 주머니', '초당 생명력 회복 +0.6', 'herb', { hpr: .6 }, 60], coin: ['행운의 은화', '치명타 확률 +2%', 'coin', { crit: 2 }, 80], claw: ['곰 발톱', '물리 공격력 +4%', 'paw', { atkm: .04 }], scale: ['두꺼운 비늘', '물리 방어력 +3', 'shell', { def: 3 }], plume: ['날짐승의 꽁지깃', '이동속도 +4%', 'feather', { mspd: .04 }], sting: ['전갈의 독침', '치명타 피해 +15%', 'fang', { cdmg: 15 }], frostc: ['얼어붙은 송곳니', '최대 마나 +14', 'stone', { mp: 14 }], horn: ['오우거의 뿔', '최대 생명력 +50', 'fang', { hp: 50 }], cog: ['멈춘 태엽', '스태미나 +16', 'gear', { sp: 16 }], silk: ['거미줄 매듭', '공격속도 +3%', 'charm', { aspd: .03 }], moss: ['이끼 낀 조약돌', '마법 저항력 +4', 'ore', { res: 4 }], leaf: ['에르넬의 잎사귀', '초당 마나 회복 +0.8', 'herb', { mpr: .8 }], antler: ['은빛 뿔 조각', '이동속도 +3%', 'fang', { mspd: .03 }], ember: ['붉은 수정 조각', '물리 공격력 +5%', 'stone', { atkm: .05 }], wing: ['깨진 돌날개', '물리 방어력 +5', 'ore', { def: 5 }], tooth: ['땅벌레의 이빨', '치명타 확률 +3%', 'fang', { crit: 3 }], bark: ['고목의 껍질', '최대 생명력 +60', 'log', { hp: 60 }] };
function charmUp(d) { const C = H.charm; if (!C) return d; for (const k in C) { const e = CHARM[k]?.[3]; for (const s in e) if (s === 'atkm') d.atk *= 1 + e[s]; else d[s] += e[s]; } return d; }
const addMat = (k, n = 1) => { (H.mat ||= {})[k] = (H.mat[k] || 0) + n; if (H.spin) spMat(); toast(`${MAT[k][0]} +${n}`, 'n'); }, silver = n => { H.gold += n; toast(`은화 +${n}`, 'y'); };
const addCharm = k => { (H.charm ||= {}); if (H.charm[k]) { silver(30 + (REC[H.ch] || 1) * 2); return; } H.charm[k] = 1; toast(CHARM[k][0], 'y'); toast(CHARM[k][1], 'n'); };
const ro = s => { const c = s.charCodeAt(s.length - 1) - 0xac00, b = c >= 0 ? c % 28 : 0; return s + (b && b !== 8 ? '으로' : '로'); };
const iga = s => { const c = s.charCodeAt(s.length - 1) - 0xac00; return s + (c >= 0 && c % 28 ? '이' : '가'); };
const hashS = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; }, rng = n => () => (n = n * 16807 % 2147483647) / 2147483647;
// 장이 나아갈수록 마물도 강해진다
const era = (L = recLv()) => { if (H.spin && L >= 34) { const q = (L - 34) / 66; return { hp: 7.4 * (1 + q * 1.05), atk: 5.9 * (1 + q * 1.4), xp: 3.2 * (1 + q * 4.2) }; } const f = (L - 6) / 16; if (H.spin) return { hp: Math.max(.45, .95 + f * 2.8), atk: Math.max(.5, 1.1 + f * 1.95), xp: Math.max(.35, .6 + f * 1.5) }; return { hp: Math.max(.45, 1.1 + f * 3.6), atk: Math.max(.5, 1.12 + f * 2), xp: Math.max(.35, .6 + f * 1.5) }; };
// ── 지역: 마물과 수, 두목, 채집물, 보물상자
const FIELD = {
  road: { n: '왕도 남쪽 큰길', s: 'road', mu: 'field', mons: [['hog', 3], ['goblin', 4], ['gobow', 1], ['bandit', 2], ['archer', 1], ['cutter', 1]], beast: ['bandit2', '큰길의 산적 두목', 1240, { hp: 1100, atk: 20, xp: 90, poise: 120 }, 'coin'], get: ['herb', 'herb', 'mush'], chest: [560, 1430], camp: 330, shop: 210 },
  westwood: { n: '왕도 서쪽 숲', s: 'westwood', mu: 'field', mons: [['wolf', 5], ['spider', 6], ['goblin', 2], ['gobow', 1], ['hog', 1]], beast: ['bear', '숲의 큰 곰', 1500, { hp: 1500, atk: 25, xp: 110 }, 'claw'], get: ['mush', 'mush', 'herb'], chest: [700, 1760], camp: 980 },
  lakeside: { n: '숲속 호숫가', s: 'lakeside', mu: 'field', mons: [['toad', 6], ['lizard', 3]], beast: ['toad', '늙은 두꺼비', 1010, { hp: 1250, atk: 17, xp: 90, poise: 120, cd: 480 }, 'moss'], get: ['herb', 'herb', 'mush'], chest: [860], camp: 300 },
  oldfort: { n: '무너진 요새 터', s: 'oldfort', mu: 'tension', mons: [['doll', 4], ['dollsh', 1], ['bat', 4], ['guarder', 1], ['archer', 1]], beast: ['wgolem', '요새를 지키는 골렘', 1020, { hp: 1500, atk: 25, xp: 120 }, 'scale'], get: ['ore', 'herb'], chest: [600, 1160] },
  pit: { n: '버려진 갱도', s: 'pit', mu: 'cave', lamp: 1.2, mons: [['bat', 6], ['spider', 5], ['rat', 4]], beast: ['spider', '갱도의 어미 거미', 1060, { hp: 1350, atk: 18, xp: 100, poise: 130, cd: 460 }, 'silk'], get: ['ore', 'ore', 'ore', 'mush'], chest: [640, 1190] },
  drains: { n: '왕도 하수도', s: 'drains', mu: 'sneak', lamp: 1, mons: [['rat', 8], ['bat', 3], ['toad', 2]], beast: ['rat', '하수도의 왕쥐', 760, { hp: 900, atk: 13, xp: 70, poise: 90, cd: 320 }, 'boots'], get: ['mush', 'mush'], chest: [880] },
  snowwood: { n: '눈 덮인 고개', s: 'snowwood', mu: 'snow', mons: [['icewolf', 7], ['bear', 1]], beast: ['wape', '눈보라 속의 유인원', 1100, { hp: 1700, atk: 25, xp: 120 }, 'frostc'], get: ['ore', 'herb'], chest: [520, 1330], camp: 260 },
  islewood: { n: '파르디아 서쪽 숲', s: 'islewood', mu: 'island', mons: [['goblin', 4], ['gobow', 1], ['spider', 4], ['hog', 3]], beast: ['bear', '숲속의 곰 마물', 1240, { hp: 1500, atk: 24, xp: 110 }, 'claw'], get: ['herb', 'mush'], chest: [620, 1450], camp: 300 },
  bog: { n: '파르디아 남쪽 습지', s: 'bog', mu: 'tension', mons: [['lizard', 6], ['toad', 5]], beast: ['lizard', '늪의 왕도마뱀', 1130, { hp: 1450, atk: 21, xp: 110, poise: 130 }, 'scale'], get: ['herb', 'herb', 'mush'], chest: [700, 1330] },
  bluff: { n: '파르디아 동쪽 절벽', s: 'bluff', mu: 'island', mons: [['raptor', 6], ['wcrab', 2]], beast: ['raptor', '절벽의 우두머리 새', 1000, { hp: 1300, atk: 22, xp: 110, poise: 120, cd: 640 }, 'plume'], get: ['ore', 'herb'], chest: [1170] },
  dunes: { n: '남쪽 사막', s: 'dunes', mu: 'desert', mons: [['scorpion', 7], ['lizard', 3], ['boxer', 1], ['archer', 1], ['cutter', 1]], beast: ['scorpion', '모래 밑의 큰 전갈', 1180, { hp: 1500, atk: 23, xp: 120, poise: 140 }, 'sting'], get: ['ore', 'ore'], chest: [660, 1480], camp: 340, shop: 220 },
  crystals: { n: '수정 들판', s: 'crystals', mu: 'night', mons: [['wgolem', 2], ['bat', 4], ['ironbeast', 3]], beast: ['ironbeast', '주인 잃은 철제 마수', 1120, { hp: 1700, atk: 25, xp: 130 }, 'cog'], get: ['ore', 'ore', 'herb'], chest: [560, 1320] },
  under: { n: '지하 훈련 구역', s: 'under', mu: 'train', mons: [['doll', 5], ['dollsh', 2], ['ironbeast', 2]], beast: ['ironbeast', '시험용 철제 마수', 1060, { hp: 1500, atk: 23, xp: 120 }, 'cog'], get: [], chest: [1190] },
  plain: { n: '서부 평야', s: 'road', mu: 'field', mons: [['hog', 3], ['goblin', 4], ['gobow', 2], ['wolf', 4], ['raptor', 2]], beast: ['ogre', '평야를 떠도는 오우거', 1220, { hp: 1900, atk: 28, xp: 150 }, 'horn'], get: ['herb', 'mush'], chest: [560, 1420], camp: 330, shop: 210 },
  ernel: { n: '에르넬 대삼림', s: 'ernel', mu: 'ernel', mons: [['stag', 5], ['moth', 6], ['spider', 4]], beast: ['treant', '병든 고목', 1460, { hp: 1900, atk: 28, xp: 160 }, 'bark'], get: ['herb', 'mush', 'herb'], chest: [700, 1760], camp: 1000 },
  ernelw: { n: '에르넬의 물길', s: 'ernelw', mu: 'ernel', mons: [['lizard', 4], ['toad', 3], ['moth', 5], ['stag', 2]], beast: ['stag', '은빛 뿔을 가진 사슴', 1180, { hp: 1700, atk: 24, xp: 150, poise: 160 }, 'antler'], get: ['herb', 'mush'], chest: [640, 1480], camp: 320 },
  westedge: { n: '숲 가장자리', s: 'westedge', mu: 'field', mons: [['wolf', 5], ['hog', 3], ['stag', 3], ['moth', 2]], beast: ['bear', '숲 가장자리의 큰 곰', 1200, { hp: 1800, atk: 27, xp: 150 }, 'claw'], get: ['herb', 'mush'], chest: [720, 1440], camp: 380 },
  blackland: { n: '검게 물든 평야', s: 'blackland', mu: 'dread', mons: [['hound', 7], ['shade', 4], ['worm', 3]], beast: ['worm', '땅을 삼키는 벌레', 1480, { hp: 1900, atk: 27, xp: 160, poise: 170 }, 'tooth'], get: ['ore', 'herb'], chest: [640, 1740], camp: 960 },
  ashen: { n: '재의 숲', s: 'ashen', mu: 'dread', mons: [['shade', 5], ['gargoyle', 5], ['hound', 3]], beast: ['gargoyle', '첨탑에서 내려온 석상', 1180, { hp: 1700, atk: 25, xp: 160, poise: 150 }, 'wing'], get: ['ore', 'mush'], chest: [620, 1460], camp: 320 },
  outpost: { n: '버려진 전초기지', s: 'outpost', mu: 'tension', mons: [['doll', 3], ['dollsh', 2], ['ironbeast', 2], ['shade', 3], ['hound', 2]], beast: ['ironbeast', '명령을 잃은 철제 마수', 1000, { hp: 2000, atk: 28, xp: 170 }, 'ember'], get: ['ore', 'ore'], chest: [540, 1160] },
  hills: { n: '산등성이 숲길', s: 'westwood', mu: 'field', mons: [['ogre', 1], ['wolf', 5], ['raptor', 3], ['hog', 2]], beast: ['ogre', '산을 울리는 오우거', 1500, { hp: 2500, atk: 30, xp: 200 }, 'horn'], get: ['herb', 'mush'], chest: [760, 1740], camp: 300 }
};
// 한 지역을 자유 행동 지도로 만든다. L: { l: 왼쪽 길, r: 오른쪽 길, m: [[x, 가는 곳, 이름]], ... }
function fieldMap(o, id, L) {
  const F = { ...FIELD[L.as || id], ...L }, sc = SCN[F.s], w = sc.w, nm = k => o.maps[k]?.name || L.names?.[k] || FIELD[k]?.n || k, from = {}, ex = [], safe = [60, w - 60];
  if (L.l) { from[L.l] = [48, 190, 1]; ex.push({ x: 18, z: 190, to: L.l }); } if (L.r) { from[L.r] = [w - 48, 190, -1]; ex.push({ x: w - 18, z: 190, to: L.r }); } for (const [x, to, lb] of L.m || []) { from[to] = [x, 164, 1]; ex.push({ x, z: 150, to, label: lb }); safe.push(x); }
  const hasSign = (sc.props || []).some(q => q[0] === 'sign'), props = id !== o.start && !hasSign ? [['sign', 84, 150]] : [], far = L.r && w > 700 ? w - 84 : 0, key = id, camp = F.camp, shp = F.shop; if (camp) { props.push(['tent', camp + 40, 150], ['campfire', camp - 6, 156]); safe.push(camp); } if (shp) { props.push(['cart', shp + 34, 152]); safe.push(shp); } for (const q of F.safe || []) safe.push(q);
  if (far) props.push(['sign', far, 150]);
  const cast0 = L.cast, spots0 = L.spots;
  return {
    scene: F.s, name: F.n, hero: L.hero || [48, 190, 1], from, music: F.mu, obj: L.obj, opt: { ...(L.opt || {}), clear: [84, far], props: [...props, ...(L.opt?.props || [])] }, realm: F.realm, wild: { key, lv: F.lv, mons: F.mons, beast: F.beast, get: F.get, chest: F.chest, safe, lamp: F.lamp, core: L.core, allies: L.allies }, load: L.load || [],
    cast: () => [...(shp ? [['peddler', 'merchant', shp, 160, { brain: BR.look(3000) }]] : []), ...(cast0 ? cast0() : [])], npc: { ...(shp ? { peddler: { label: '떠돌이 상인에게 말을 건다', f: shop } } : {}), ...(L.npc || {}) },
    spots: () => [...ex.filter(e => !e.lock).map(e => ({ ...e, label: e.label || ro(nm(e.to)) + ' 갑니다' })), ...(camp ? [{ id: 'camp', x: camp - 6, z: 164, kind: 'see', label: '모닥불 옆에서 쉰다', f: rest }] : []), { id: 'signp', x: 84, z: 158, kind: 'see', label: '이정표를 본다', f: signpost }, ...(far ? [{ id: 'signq', x: far, z: 158, kind: 'see', label: '이정표를 본다', f: signpost }] : []), ...(spots0 ? spots0() : [])]
  };
}
// 이야기 속 장소에 들판을 이어 붙인다
function wildify(o) {
  const W = o.wild; if (!W || o._w) return o; o._w = 1; o.maps = { ...o.maps }; o.quests = [...(o.quests || []), ...(W.quests || [])];
  for (const id in W.net) o.maps[id] = fieldMap(o, id, W.net[id]);
  for (const e of W.exits || []) { const m = o.maps[e.map], s0 = m.spots, lb = e.label || ro(o.maps[e.to].name) + ' 갑니다'; m.from = { ...(m.from || {}), [e.to]: e.at || [e.x < 200 ? e.x + 28 : e.x > SCN[m.scene].w - 200 ? e.x - 28 : e.x, e.z || 186, e.x < 200 ? 1 : -1] }; m.spots = () => { const r = (s0?.() || []).filter(Boolean); if (e.when && !e.when()) return r; if (e.pick) { for (const s of r) if (s.pick) { const p = s.pick; s.pick = () => [...p(), [o.maps[e.to].name, e.to]]; } return r; } return [...r, { x: e.x, z: e.z || 190, label: lb, to: e.to, lock: e.lock }]; }; }
  // 이정표가 서 있는 곳이라면 어디서든 읽을 수 있어야 한다
  for (const k in o.maps) { const m = o.maps[k], sg = SCN[m.scene]?.props?.find(q => q[0] === 'sign'), hid = (m.opt?.hide || []).includes('sign'); if (!sg || hid) continue; const s0 = m.spots; m.spots = () => { const r = (s0?.() || []).filter(Boolean); return r.some(s => s.id === 'signp') ? r : [...r, { id: 'signp', x: sg[1], z: 158, kind: 'see', label: '이정표를 본다', f: signpost }]; }; }
  // 들판으로 나가는 거점에도 길목에 이정표를 세운다 (실내 제외)
  { const m = o.maps[o.start], sc = SCN[m.scene]; if (m && !m.wild) {
    const out = !['indoor', 'dark', 'cave'].includes(m.opt?.amb || sc.amb) && !(sc.props || []).some(q => q[0] === 'sign') && sc.w >= 420, e = (W.exits || []).find(q => q.map === o.start), x0 = e ? e.x : 60; let c = [], sp = []; try { c = (m.cast?.() || []).map(q => q[2]); } catch (_) { } try { sp = (m.spots?.() || []).filter(Boolean).map(q => q.x); } catch (_) { }
    const busy = [...(sc.props || []), ...(m.opt?.props || [])].filter(q => q[2] < 184).flatMap(q => /fountain|stall|house|tent|cart|tree/.test(q[0]) ? [q[1] - 22, q[1], q[1] + 22] : [q[1]]).concat(c, sp, (W.hunt && W.hunt[0] === o.start) ? [W.hunt[1]] : [], [m.hero?.[0] || 0], (o.story?.map === o.start && o.story.spot) ? [o.story.spot[0]] : []), ok = (x, r = 28) => x > 40 && x < sc.w - 40 && busy.every(b => Math.abs(b - x) > r), find = (d0, r) => { for (let d = d0; d < sc.w; d += 6) for (const s of [1, -1]) if (ok(x0 + d * s, r)) return x0 + d * s; return 0; };
    const X = out ? find(34) : 0; if (X) busy.push(X); let Y = 0; if (!/westhome|^mountain/.test(m.scene)) for (const r of [36, 30, 25, 20]) if (!Y) Y = find(50, r);
    if (Y && !H.got?.gearTip) { (H.got ||= {}).gearTip = 1; setTimeout(() => { if (G.roam) toast('장비 상점에서 무기와 방어구를 팝니다', 'y'); }, 3500); }
    if (Y) { const c0 = m.cast; m.cast = () => [...(c0?.() || []), ['gearsm', 'smith', Y, 158, { brain: BR.look(3200), wpn: 'club', noBack: 1 }]]; m.npc = { ...(m.npc || {}), gearsm: { label: '장비 상점을 둘러본다', f: gearShop } }; m.opt = { ...(m.opt || {}), props: [...(m.opt?.props || []), ['rack', Y, 146]] }; }
    if (X) { m.opt = { ...(m.opt || {}), props: [...(m.opt?.props || []), ['sign', X, 150]] }; const s0 = m.spots; m.spots = () => [...(s0?.() || []).filter(Boolean), { id: 'signp', x: X, z: 158, kind: 'see', label: '이정표를 본다', f: signpost }]; }
  } }
  if (W.hunt) { const [k, x, z] = W.hunt, m = o.maps[k], s0 = m.spots; m.opt = { ...(m.opt || {}), props: [...(m.opt?.props || []), ['board', x, z - 12]] }; m.spots = () => [...(s0?.() || []).filter(Boolean), { id: 'hunt', x, z, kind: 'see', label: '사냥 의뢰판을 본다', mark: huntReady() ? 'q_done' : null, f: huntBoard }]; }
  for (const k in W.add || {}) { const a = W.add[k], m = o.maps[k]; if (a.cast) { const c = m.cast; m.cast = () => [...(c?.() || []), ...a.cast()]; } if (a.npc) m.npc = { ...(m.npc || {}), ...a.npc }; if (a.spots) { const s = m.spots; m.spots = () => [...(s?.() || []).filter(Boolean), ...a.spots()]; } if (a.load) m.load = [...(m.load || []), ...a.load]; }
  return o;
}
// ── 들판에서 쉬기, 이정표, 상인
const rest = async () => { await fade(1, 350); const p = G.player, D = derive(); p.hp = D.hp; p.mp = D.mp; p.sp = D.sp; wildFill(); AU.fx('heal'); await wait(500); await fade(0, 450); toast('푹 쉬어 기운을 되찾았습니다', 'n'); saveGame(); };
async function signpost() { const o = G.roam, sn = G.rs.seen, l = Object.keys(o.maps).filter(k => sn[k] && k !== G.rl && (o.maps[k].realm || '') === (o.maps[G.rl].realm || '') && (o.maps[k].wild || k === o.start || o.maps[k].town)).slice(0, 6); if (!l.length) return talk(['이정표에 근처 지명이 적혀 있다.\n가 본 곳이라면 여기서 바로 길을 잡을 수 있다.']); const c = await chooseOne('어디로 갈까요?', [...l.map(k => o.maps[k].name), '그만둔다']); if (c < l.length) G.roamGo(l[c]); }
async function shop() {
  for (; ;) {
    const M = H.mat || {}, v = Math.round(Object.keys(M).reduce((a, k) => a + M[k] * MAT[k][1], 0) * (1 + (REC[H.ch] || 1) * .05)), pr = 5 + (REC[H.ch] || 1), ch = Object.keys(CHARM).find(k => CHARM[k][4] && !H.charm?.[k]), L = [[`회복약을 산다 (은화 ${pr})`, 'pot'], ['장비를 둘러봅니다', 'gear'], v && [`모은 재료를 판다 (은화 ${v})`, 'sell'], ch && [`${CHARM[ch][0]}을 산다 (은화 ${CHARM[ch][4]})`.replace(/(각반|주머니|은화)을/, (m, a) => a + (a === '각반' ? '을' : '를')), 'charm'], ['그만둔다', 'x']].filter(Boolean);
    const c = L[await chooseOne(`“필요한 거 있으면 골라 보게.”\n가진 은화 ${H.gold} · 회복약 ${H.pot}`, L.map(q => q[0]))][1]; if (c === 'x') return; if (c === 'gear') { await gearShop(); continue; } const pay = n => { if (H.gold < n) { AU.ui('no'); toast('은화가 부족합니다', 'r'); return 0; } H.gold -= n; AU.ui('got'); return 1; };
    if (c === 'pot') { if (H.pot >= 15) { AU.ui('no'); toast('가방이 가득 차서 더 들 수 없습니다', 'd'); } else if (pay(pr)) { H.pot++; toast('회복약 +1', 'n'); } } else if (c === 'sell') { H.mat = {}; AU.ui('got'); silver(v); } else if (pay(CHARM[ch][4])) addCharm(ch); saveGame();
  }
}
// ── 사냥 의뢰: 몇 번이고 새로 받을 수 있다
const huntReady = () => H.hunt && H.hunt.n >= H.hunt.c;
function huntPay() { const h = H.hunt; H.hunt = null; H.hn = (H.hn || 0) + 1; toast('사냥 의뢰 완료', 'g'); AU.ui('got'); silver(h.g); gainXp(h.x, 'quest'); saveGame(); }
function huntKill(k) { if (H.spin) return spKill(k); const h = H.hunt; if (!h || h.k !== k || h.n >= h.c) return; h.n++; toast(`${KN[k]} 사냥 ${h.n}/${h.c}`, 'n'); if (h.n >= h.c) { toast('의뢰판으로 돌아가면 보상을 받을 수 있습니다', 'y'); AU.ui('up'); } }
async function huntBoard(a) {
  if (huntReady()) { huntPay(); if (a) a.mark = null; return; } if (H.hunt) { const c = await chooseOne(`맡은 사냥: ${KN[H.hunt.k]} ${H.hunt.n}/${H.hunt.c}\n장소: ${H.hunt.f}`, ['계속 맡는다', '의뢰를 물린다']); if (c === 1) H.hunt = null; return; }
  const o = G.roam, R = rng(hashS('h' + H.ch + (H.hn || 0))), all = []; for (const id in o.maps) for (const [k, n] of o.maps[id].wild?.mons || []) if (n > 1 && KN[k]) all.push([k, o.maps[id].name]); const L = []; while (L.length < 3 && all.length) { const [k, f] = all.splice(R() * all.length | 0, 1)[0]; if (L.some(q => q.k === k)) continue; const E = era(), n = FOE[k].hp > 400 ? 2 : FOE[k].hp > 200 ? 4 : 6; L.push({ k, f, c: n, n: 0, g: Math.round((8 + FOE[k].xp * n * .22) * E.xp), x: Math.round(FOE[k].xp * n * .8 * E.xp) }); }
  const c = await chooseOne('어떤 사냥을 맡을까요?', [...L.map(q => `${KN[q.k]} ${q.c}마리 · 은화 ${q.g}`), '그만둔다']); if (c >= L.length) return; H.hunt = L[c]; AU.ui('got'); toast(`${L[c].f}에 나타난다고 합니다`, 'y'); saveGame();
}
// ── 들판 채우기
function wildFoe(s) { const E = era(), [k, x, z, q] = s.d, b = { ...FOE[k], ...(q || {}) }; if (H.spin && /^(hills|snowwood)$/.test(G.wild?.W?.key)) { E.hp *= .7; E.atk *= .72; } else if (!H.spin && H.ch > 26) { E.hp *= 1.3; E.atk *= 1.25; } const f = new Foe(k, x, z, { ...(q || {}), hp: Math.round(b.hp * E.hp), atk: Math.round(b.atk * E.atk), xp: Math.round(b.xp * E.xp), wild: 1, hx: x, hz: z, face: Math.random() < .5 ? 1 : -1 }); f.po = 0; f.poise = Math.round((b.poise || 40) * E.hp); f.wt = rnd(200, 2600); s.f = f; s.t = 0; f.slot = s; f.onDie = wildDie; G.actors.push(f); return f; }
// 승급 모험의 두목은 보통 때보다 세다
function wildBoss() { const w = G.wild, B = w.W.beast, j = H.spin && H.sp.job, up = j?.up && j.t === 'beast' && j.k === w.W.key, q = up ? { ...B[3], hp: Math.round(B[3].hp * 1.7), atk: Math.round(B[3].atk * 1.2) } : B[3], s = { d: [B[0], B[2], 188, q], boss: 1 }; w.S.push(s); const f = wildFoe(s); f.boss = 1; f.bar = 0; f.sight = 96; f.bn = B[1]; f.up = up; }
async function upBeast(k) { const w = G.wild; if (w?.W.key !== k) return; const o = w.S.find(s => s.boss && s.f && !s.f.dead && !s.f.gone); if (o) { o.f.gone = 1; o.f.dead = 1; if (G.boss === o.f) G.boss = null; } w.S.splice(0, w.S.length, ...w.S.filter(s => !s.boss)); const B = w.W.beast; await load_(FOE[B[0]].spr, ...(FOE[B[0]].wpn ? [FOE[B[0]].wpn] : [])); if (G.wild === w) wildBoss(); }
async function wildOn(m, key) {
  const id = RUN, W = m.wild, w = SCN[m.scene].w, sp = new Set(); for (const [k] of W.mons) { sp.add(FOE[k].spr); if (FOE[k].wpn) sp.add(FOE[k].wpn); } const B = W.beast, bk = 'b_' + W.key + '_' + H.ch, bon = B && !H.got?.[bk]; if (bon) { sp.add(FOE[B[0]].spr); if (FOE[B[0]].wpn) sp.add(FOE[B[0]].wpn); } for (const a of W.allies?.() || []) { sp.add(a[1]); if (a[4]) sp.add(a[4]); }
  await Promise.all([load_(...sp), need(['bg/p_chest.png', 'bg/p_chest_o.png'])]); chk(id); const R = rng(hashS(W.key + H.ch)), S = [], X = [], free = x => x > 190 && x < w - 150 && !W.safe.some(q => Math.abs(q - x) < 120) && !(bon && Math.abs(B[2] - x) < 110);
  const grp = []; for (const [k, n] of W.mons) for (let i = 0; i < n;) { const g = Math.min(n - i, FOE[k].hp > 400 ? 1 : 1 + (R() * 2.6 | 0)); grp.push([k, g]); i += g; } grp.sort(() => R() - .5); const step = (w - 340) / grp.length; grp.forEach(([k, g], i) => { let x = 200 + step * (i + .2 + R() * .6); for (let t = 0; t < 40 && !free(x); t++) x = 190 + R() * (w - 340); for (let j = 0; j < g; j++) S.push({ d: [k, Math.round(x + j * 34 - 10), Math.round(158 + R() * 56)] }); });
  G.wild = { m, W, S, w, bk, bon }; G.usedDragon = 0; G.dragonOK = 1; G.maxAtk = (REC[H.ch] || 1) > 12 ? 3 : 2; for (const s of S) wildFoe(s); if (bon) wildBoss();
  for (const [i, x] of (W.chest || []).entries()) { const k = `c_${W.key}_${i}_${H.ch}`, on = H.got?.[k], z = 150, pr = { n: on ? 'chest_o' : 'chest', x, z, d: PROPDATA[on ? 'chest_o' : 'chest'] }; G.props.push(pr); if (!on) { const s = new Spot({ id: 'chest' + i, x, z: 160, kind: 'see', label: '상자를 연다' }); s.pr = pr; s.k = k; s.i = i; s.wf = openChest; G.actors.push(s); } }
  const g = W.get || []; for (let i = 0; g.length && i < 6; i++) { let x = 0; for (let t = 0; t < 30 && !(x && !S.some(s => Math.abs(s.d[1] - x) < 26)); t++) x = rnd(170, w - 120); const k = pick(g), s = new Spot({ id: 'get' + i, x: Math.round(x), z: Math.round(rnd(152, 220)), kind: 'item', ic: MICON(k), label: { herb: '약초를 캡니다', mush: '버섯을 땁니다', ore: '광석을 캡니다' }[k] }); s.mk = k; s.wf = gather; G.actors.push(s); }
  if (H.spin) await jobOn(W.key); for (const a of W.allies?.() || []) { const q = G.rs?.at; if (q) { a[2] = clamp(q[0] + (q[0] > w / 2 ? 26 : -26), 14, w - 14); a[3] = clamp(q[1] + 10, 154, 216); } mates(a); } if (W.lamp && G.player) G.player.lamp = W.lamp;
}
const gather = async a => { a.gone = 1; AU.fx(a.mk === 'ore' ? 'hammer' : 'paper'); addMat(a.mk, a.mk === 'ore' ? 1 : 1 + (Math.random() < .35)); }, openChest = async a => { a.gone = 1; (H.got ||= {})[a.k] = 1; a.pr.n = 'chest_o'; a.pr.d = PROPDATA.chest_o; AU.fx('door'); AU.ui('got'); const R = rng(hashS(a.k)), L = REC[H.ch] || 1; R(); silver(8 + (recLv() || L) + (R() * 10 | 0)); if (a.i) addMat(pick(['mcore', 'ore', 'part']), 1 + (R() * 2 | 0)); else { H.pot++; toast('회복약 +1', 'n'); } saveGame(); };
function wildBind(O) { if (G.wild) G.wild.O = O; for (const a of G.actors) if (a.wf) bindTalk(a, a.wf, O); }
// 쉬고 나면 마물도 돌아온다
function wildFill() { const w = G.wild; if (!w) return; for (const s of w.S) if (!s.boss) { if (s.f && !s.f.dead) { s.f.hot = 0; s.f.hp = s.f.mhp; } else wildFoe(s); } }
function wildDie(f) {
  const s = f.slot, w = G.wild; s.t = G.t; if (f.k === 'bandit' || f.k === 'bandit2') silver(3 + (Math.random() * 4 | 0) + (recLv() / 4 | 0)); else if (f.drop && Math.random() < (f.hp0 || f.mhp > 900 ? 1 : .5)) addMat(f.drop);
  if (w?.W.core) { const v = w.W.core(f); if (v) { const c = G.count = ['개체값', String(v)]; AU.fx('beep'); setTimeout(() => { if (G.count === c) G.count = null; }, 1700); if (v > (H.core | 0)) H.core = v; } }
  if (s.boss) { spBeast(w); G.boss = null; (H.got ||= {})[w.bk] = 1; shake(2, 260); AU.play(w.m.music); addMat('mcore', 2); silver(20 + recLv() * 2); addCharm(w.W.beast[4]); saveGame(); }
}
const rouse = f => { if (f.hot || f.dead) return; f.hot = 1; f.po = 0; f.cdT = rnd(260, 720); addFx('icon', f.x, f.z, (f.mon ? Math.min(MONDATA[f.spr].h, 60) : 34) + 6, { n: 'bang', life: 520 }); if (f.snd) AU.fx(f.snd); if (f.boss) { G.boss = f; f.lag = 1; G.bossName = f.bn; AU.play('boss'); } for (const e of G.actors) if (e.wild && !e.hot && !e.boss && !f.boss && e.k === f.k && Math.abs(e.x - f.x) < 64) rouse(e); };
// 아직 싸움이 시작되지 않은 마물은 제 자리 근처를 어슬렁거린다
function wildCalm(f, dt, k, P) {
  const d = Math.hypot(P.x - f.x, (P.z - f.z) * 1.3); if (f.hot) { if (f.s === 'idle' && (d > 230 || Math.abs(f.x - f.hx) > (f.boss ? 420 : 320))) { f.hot = 0; f.wx = [f.hx, f.hz]; f.wt = 4000; f.trail = false; if (f.boss) { G.boss = null; AU.play(G.wild?.m.music); } } return !f.hot; }
  if (f.s !== 'idle') return false; if (P.inv <= 0 && P.st !== 'dead' && d < (f.sight || 74)) { rouse(f); return false; }
  f.wt -= dt; if (f.wt <= 0) { f.wt = rnd(1100, 3600); f.wx = Math.random() < .5 ? null : [f.hx + rnd(-44, 44), clamp(f.hz + rnd(-22, 22), ZMIN + 4, ZMAX - 4)]; } if (f.wx) { const dx = f.wx[0] - f.x, dz = f.wx[1] - f.z, q = Math.hypot(dx, dz); if (q < 3) { f.wx = null; f.set('idle'); } else { const v = f.spd * .42 * k; if (Math.abs(dx) > 2) f.face = sgn(dx); f.push(dx / q * v, dz / q * v); f.set('walk'); f.rate = .6; } } else f.set('idle'); return true;
}
function wildTick(dt) { const w = G.wild, p = G.player; if (!w || !p) return; if (H.spin) jobTick(dt); if (qs('feet') === 1 && !G.onGuard) dodgeCount('feet'); for (const s of w.S) if (!s.boss && s.f.dead && s.t && G.t - s.t > 45000 && Math.abs(s.d[1] - p.x) > 260) wildFoe(s); }
const hotNear = p => G.wild && G.actors.some(e => e.wild && e.hot && !e.dead && Math.abs(e.x - p.x) < 58 && Math.abs(e.z - p.z) < 30);
// 화면 위쪽의 좁은 길 그림: 흰색 나, 노란색 나가는 길, 파란색 사람, 붉은색 덤벼드는 마물
function drawStrip(g) { const w = G.wild; if (!w || !G.controls || G.dmenu) return; const X = 230, Y = view.touch && !view.keys && view.gx < 40 ? 38 : 26, f = x => X + 2 + Math.round(clamp(x / w.w, 0, 1) * 76); spr(g, 'ui/strip.png', X, Y); for (const a of G.actors) { const n = a.wild ? (a.hot && !a.dead ? 'foe' : null) : a.pr ? 'box' : a.spot ? (a.ic === 'door' ? 'ex' : null) : a.talk ? 'npc' : null; if (n) spr(g, `ui/pip_${n}.png`, f(a.x), Y + 2); } spr(g, 'ui/pip_me.png', f(G.player.x), Y + 2); }
