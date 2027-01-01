'use strict';
// ───────── 능력치 6종 · 전투 스탯 · 숙련도 7종 ─────────
const ST = { STR: ['근력', '물리 공격력, 무기 사용'], AGI: ['민첩', '이동·공격 속도, 회피'], VIT: ['체질', '최대 생명력, 물리 방어력'], END: ['지구력', '최대 스태미나, 전투 지속'], MAG: ['마력', '최대 마나, 마법 공격력'], MCT: ['마나 제어력', '마나 효율, 강화 기술'] };
const PF = { sword: ['검술', '목검 훈련과 실전', 'p_sword'], great: ['대검술', '양손검·대검 사용', 'p_great'], one: ['외팔 검술', '외팔로 하는 훈련과 실전', 'p_one'], mana: ['마나 운용', '마나 사용과 제어', 'p_mana'], body: ['신체 강화', '신체 강화 기술 사용', 'p_body'], guard: ['방어술', '막기와 받아치기 성공', 'p_guard'], dragon: ['용의 힘', '이야기 진행', 'p_dragon'] };
// 나이에 따른 시작값. 아크는 신체는 평균, 마나 적성은 낮은 아이다.
const BASE = { STR: 5, AGI: 5, VIT: 5, END: 7, MAG: 2, MCT: 2 };
const GROW = { STR: .9, AGI: .7, VIT: .9, END: 1.1, MAG: .3, MCT: .45 }; // 레벨업 자동 성장
const WPN = { none: { n: '맨손', atk: 0, len: 8, cls: 'wood', icon: null }, wood: { n: '목검', atk: 2, len: 16, cls: 'wood', slash: 'wood', icon: 'wood' }, iron: { n: '훈련용 철검', atk: 6, len: 16, cls: 'blade', slash: 'steel', icon: 'iron' }, black: { n: '흑철검', atk: 11, len: 16, cls: 'blade', slash: 'steel', icon: 'black' }, two: { n: '양손검', atk: 18, len: 20, cls: 'great', slash: 'steel', icon: 'two' }, crack: { n: '금이 간 양손검', atk: 17, len: 20, cls: 'great', slash: 'steel', icon: 'two' }, rapier: { n: '리제트의 레이피어', atk: 40, len: 20, cls: 'blade', slash: 'steel', icon: 'iron' }, azure: { n: '아주르', atk: 32, len: 23, cls: 'great', slash: 'ice', icon: 'azure' } };
const newHero = () => ({ lv: 1, xp: 0, st: { ...BASE }, sx: { STR: 0, AGI: 0, VIT: 0, END: 0, MAG: 0, MCT: 0 }, pf: { sword: [1, 0], great: [0, 0], one: [0, 0], mana: [0, 0], body: [0, 0], guard: [0, 0], dragon: [0, 0] }, body: 'ark8', wpn: 'wood', pot: 0, mpot: 0, gold: 0, know: {}, items: [], ch: 0, sc: 0, best: 0, time: 0, q: {}, v: 3, cv: 9, mat: {}, charm: {}, got: {} });
let H = newHero();
const pf = k => H.pf[k][0];
const know = k => !!H.know[k] && !((k === 'guard' || k === 'heavy') && isMage()); // 마법사는 막지도 세로로 베지도 못한다
function derive() {
  const s = H.st, L = H.lv - 1, w = WPN[effW()], arm = heroArm(), gw = w.cls === 'great';
  const wm = 1 + pf('sword') * .02 + (gw ? pf('great') * .035 : w.kind ? pf('great') * .03 : 0) + (arm === 'one' ? pf('one') * .03 : 0), body = G.player?.buff > 0 ? 1.25 + pf('body') * .02 : 1, dr = G.player?.awake ? 1.5 + pf('dragon') * .05 : 1;
  return spinUp(gearUp(charmUp({
    hp: Math.round(56 + s.VIT * 8 + L * (isMage() ? 2 : isEng() ? 3 : 5)), mp: Math.round(8 + s.MAG * 4 + L), sp: Math.round(64 + s.END * 4 + L),
    atk: (4 + s.STR * 1.3 + w.atk * upK(effW())) * wm * (arm === 'one' ? .88 : 1) * body * dr, mat: 2 + s.MAG * 1.6 + pf('mana'), def: s.VIT * .7 + L * .4 + pf('guard') * .4, res: s.MAG * .4 + s.MCT * .7,
    aspd: Math.min(1.6, (1 + (s.AGI - 5) * .008) * (gw ? .93 : 1) * (body > 1 ? 1.12 : 1) * (dr > 1 ? 1.25 : 1)), mspd: Math.min(1.5, (1 + (s.AGI - 5) * .006) * (body > 1 ? 1.1 : 1) * (dr > 1 ? 1.3 : 1)),
    crit: 3 + s.AGI * .4 + pf('sword') * .3, cdmg: 150 + s.STR * .8, hpr: .15 + s.VIT * .02, mpr: .35 + s.MCT * .05 + pf('mana') * .03, spr: 16 + s.END * .35
  })));
}
const heroArm = () => ({ ark13o: 'one', ark13v: 'one', ark14: 'one', ark15: 'metal' })[H.body] || 'full';
const xpNeed = l => H.spin && l > 50 ? Math.round(7220 + (l - 50) * 130) : Math.round(20 + l * 14 + l * l * 2.6), sNeed = v => 9 + v * 2.4, pNeed = v => 16 + v * 11;
// 경험치는 세 갈래로 얻는다: 이야기 진행 · 퀘스트 · 몬스터 처치
const REC = [1, 2, 3, 4, 5, 6, 7, 7, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 16, 17, 17, 18, 20, 20, 22, 23, 23, 25, 26, 27, 28, 28, 29, 29, 30, 30, 31, 32, 33, 35, 36, 36, 36, 36, 36]; // 장별 권장 레벨
const chNo = i => CHAPTERS[i]?.tag || `제${i + 1}장`;
const recLv = () => H.spin && G.wild?.W?.lv || REC[H.ch] || 1;
const killXp = f => { const d = H.lv - recLv(), far = G.wild?.W?.lv; return Math.max(1, Math.round(f.xp * clamp(1.15 - Math.max(0, d) * (far ? .06 : f.wild ? .24 : .14), f.wild ? .06 : .15, 1.15))); }; // 권장 레벨을 넘길수록 조금씩 줄어든다
function gainXp(n, src = 'story') { if (!H.spin && H.lv > (REC[H.ch] || 1) + 1) n *= .45; n = Math.max(1, Math.round(n)); if (src !== 'kill' && G.mode === 'game') toast((src === 'quest' ? '퀘스트 경험치 +' : '이야기 경험치 +') + n, src === 'quest' ? 'y' : 'w'); H.xp += n; let up = 0; while (H.lv < (H.spin ? 120 : 40) && H.xp >= xpNeed(H.lv)) { H.xp -= xpNeed(H.lv); H.lv++; up++; for (const k in GROW) { H.fr = H.fr || {}; H.fr[k] = (H.fr[k] || 0) + (H.grow || GROW)[k]; const w = Math.floor(H.fr[k]); H.st[k] += w; H.fr[k] -= w; } } if (up) { const p = G.player; if (p) { const d = derive(); p.hp = d.hp; p.mp = d.mp; } toast('레벨 ' + H.lv + (/[2459]$/.test(H.lv) ? '가' : '이') + ' 되었습니다!', 'g'); AU.ui('level'); } }
// 행동 기반 성장: 때리면 근력, 피하면 민첩, 버티면 체질, 지치면 지구력, 마나를 쓰면 마력·제어력
function train(k, n) { if (!H.st[k]) return; H.sx[k] += n; if (H.sx[k] >= sNeed(H.st[k])) { H.sx[k] = 0; H.st[k]++; toast(ST[k][0] + ' +1', 'n'); AU.ui('up'); } }
function prof(k, n) { const p = H.pf[k]; p[1] += n; if (p[1] >= pNeed(p[0]) && p[0] < 20) { p[1] = 0; p[0]++; toast(PF[k][0] + ' ' + p[0], 'b'); AU.ui('up'); } }
function learn(k, n) { if (H.know[k]) return; H.know[k] = 1; }
function give(id) { if (!H.items.includes(id)) H.items.push(id); }
const ITEM = { token: ['젠의 증표', '검은 금속. 한쪽에 작은 검 문양이 있습니다.'], badge: ['지원번호 2471번', '왕립 아카데미아 입학시험 나무패.'], bread: ['말린 빵', '어머니가 싸 주신 마지막 빵.'], black: ['흑철검', '흑철로 만든 얇은 한손검. 무겁지만 단단합니다.'], arm: ['마도의수', '베르나르가 만든 왼팔. 아크만 쓸 수 있습니다.'], core: ['마물의 핵 45', '파르디아에서 얻은 개체값 45의 핵.'], letter: ['검은 봉투', '로얄 실버크레스트 예비입단 선발평가.'], azure: ['아주르', '푸른색을 뜻하는 옛말.'], flyer: ['실종자 전단지', '로엔 바스크. 36세. 모험가.'], glass: ['모래시계 목걸이', '후보생에게 주어진 시간, 5년.'], crest: ['견습기사 문장', '로얄 실버크레스트의 은빛 문장.'], ring: ['붉은 금빛 반지', '리온이 준 반지. 가끔 따뜻해집니다.'], form: ['앱솔루트 오서리티', '상단베기를 끝까지 모아 내려칩니다.'], form2: ['글레이셜 호라이즌', '신체 강화 중에 1식을 쓰면 발동합니다.'], form3: ['소브린즈 사일런스', '받아치면 상대의 힘을 되돌립니다.'] };
// 장면이 늘어나기 전의 저장을 새 장면 번호로 옮긴다
const SCMAP = { 0: [0, 2], 5: [0, 2, 3, 4, 5], 11: [0, 1, 2, 4], 12: [0, 1, 3, 4], 19: [1, 3, 4] };
const toasts = []; function toast(s, c = 'w') { if (RE) return; toasts.push({ s, c, t: 0 }); if (toasts.length > 4) toasts.shift(); }
function saveGame(k = H.spin ? 'ark.p' + (H.slot || 1) : 'ark.save') { if (RE) return; if (G.mode === 'game' && /^ark\.(p|save)/.test(k)) liveMark(k); store(k, { h: H, d: Date.now(), r: resumeData() }); }
// 조작키 배치와 투명도는 저장마다 따로 둔다. 새로 시작하면 언제나 처음 배치다
if (opt.pad0 === undefined) { opt.pad0 = { p: opt.pad || null, t: opt.pt ?? null }; store('ark.opt', opt); }
function padLoad() { H.pad ||= { p: null, t: null }; opt.pad = H.pad.p; opt.pt = H.pad.t; store('ark.opt', opt); layoutTouch(); }
function loadGame(k = 'ark.save') { const s = load(k); if (s?.h) { const n = newHero(); H = Object.assign(n, s.h); H.pad ||= { ...opt.pad0 }; H.pf = Object.assign(newHero().pf, s.h.pf); H.q = H.q || {}; if (s.h.v !== 3) { H.sc = 0; H.v = 3; } const dn = H.done === 1 ? 17 : H.done | 0; PEND = s.r ? { h: H, r: s.r } : null; if (s.h.cv === 2 || s.h.cv === 3) { if (s.h.cv === 2 && H.ch === 31 && H.sc === 3 || [7, 8, 12, 18, 31, 36].includes(H.ch)) PEND = null; H.cv = 4; } else if (!(s.h.cv > 3)) { H.sc = (SCMAP[H.ch] || [])[H.sc] ?? H.sc; PEND = null; H.cv = 4; if (H.done >= MAINN) { H.ch = MAINN - 1; H.sc = CHAPTERS[H.ch].scenes.length - 1; } } if (H.cv === 4) { if ([7, 10, 11].includes(H.ch)) { if (H.sc > 0) H.sc++; PEND = null; } H.cv = 5; } if (H.cv === 5) { if (!H.spin && [6, 7, 16, 17, 25, 30, 37, 39, 40].includes(H.ch)) PEND = null; H.cv = 6; } if (H.cv === 6) { if (!H.spin && [18, 40].includes(H.ch)) PEND = null; H.cv = 7; } if (H.cv === 7) { if (H.spin && H.ch === MAINN + 7) PEND = null; H.cv = 8; } if (H.cv === 8) { if (!H.spin && [0, 2, 3, 4, 26].includes(H.ch)) PEND = null; H.cv = 9; } if (dn && dn < MAINN && !H.spin) { H.ch = dn; H.sc = 0; H.done = 0; H.best = Math.max(H.best, dn); } return true; } return false; }
