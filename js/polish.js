'use strict';
// ───────── 보스전 · 기술 · 강화 · 새 의뢰 · 의뢰 사이의 이야기 ─────────
// 싸울 때 안내는 주인공을 가리지 않게 위쪽에 띄운다
const hintTop = () => !!G.player?.armed && (!!G.boss || G.actors.some(e => e instanceof Foe && !e.dead && !e.idle && (!e.wild || e.hot))), hintY = h => { if (!hintTop()) return 233 - h; const wide = G.obj && textW(G.obj.s) > 160, k = skHudOn(); return G.count ? 84 : wide ? (k ? skN() > 3 ? 93 : 76 : 64) : k ? 76 : 48; };
// ── 본편 보스: h 체력, a 공격력, k 추가 공격의 종류, cd 쓰는 간격
const BOSSX = {
  '무예 명문가의 소년': [3, 1.35], '2학년 선배': [3.4, 1.35], '큰 송곳니 멧돼지': [3.6, 1.35, 'beast', 6200], '팔이 긴 유인원': [3.4, 1.35, 'beast', 5600], '로엔 바스크': [3, 1.4, 'blade', 6000],
  '산을 내려온 거인': [2.9, 1.16, 'beast', 6400], '눈이 검은 남자': [3.6, 1.4, 'caster', 5600], '본드래곤': [2.8, 1.12], '리제트25': [3.4, 1.35, 'blade', 5000], '얼굴을 훔친 망령': [3.6, 1.35, 'caster', 5200], '서른 개의 영혼': [3.4, 1.3, 'beast', 5600],
  '지파장 슈텐베르크': [3.8, 1.35, 'blade', 5000], '9서클 카일라': [1.5, 1], '리제트38': [3.8, 1.35, 'blade', 4600], '검은 드래곤': [3.2, 1.35]
};
function bossUp(o) {
  const [h, a, k, cd] = BOSSX[o.boss] || BOSSX[o.boss + H.ch] || [2.2, 1.35], foes = o.foes.map(([n, x, z, q]) => [n, x, z, { ...(q || {}), hp: Math.round((q?.hp || FOE[n].hp) * h), atk: Math.round((q?.atk || FOE[n].atk) * a * (H.ch < 12 || /거인|본드래곤/.test(o.boss) ? 1.14 : 1.36)) }]);
  if (!k) return { ...o, foes }; let m = null; const t0 = o.tick, s0 = o.setup; return { ...o, foes, setup: f => { m = bossMind(k, cd); s0?.(f); }, tick: (dt, F, t) => { t0?.(dt, F, t); (m ||= bossMind(k, cd))(dt); } };
}
// 큰 공격은 바닥에 먼저 보이고, 끝나면 잠깐 숨을 고른다. 그때가 기회다
const bossMind = (kind, gap) => { let cd = gap * .7, ph = 0, last = -1; return dt => {
  const f = G.foes?.[0], P = G.player; if (!f || f.dead || f.goto || !P || P.st === 'dead' || !G.controls || G.stopAI) return; const low = f.hp < f.mhp * .5;
  if (low && !ph) { ph = 1; f.cd *= .82; AU.fx(f.snd || 'roar'); shake(3, 420); ring(f.x, f.z, 90, 34, kind === 'caster' ? 'dark' : 'aura', 480); }
  if ((cd -= dt) > 0 || f.s !== 'idle') return; cd = low ? gap * .74 : gap; const b = G.bounds || [0, G.scene.w], X = x => clamp(x, b[0] + 12, b[1] - 12), Z = z => clamp(z, 154, 216), A_ = f.atk * .92, fc = f.face = sgn(P.x - f.x) || 1; let k = Math.random() * 2 | 0; if (k === last) k = 1 - k; last = k;
  const pose = (ms, an) => { f.s = 'cast'; f.tm = ms; f.trail = false; f.set(f.mon ? 'atk' : an, 1); }, rest = (ms, t) => after_(P, t, () => { if (f.dead || f.s === 'stag') return; f.s = 'rec'; f.tm = ms; f.trail = false; f.set(f.mon ? 'idle' : 'kneel'); addFx('icon', f.x, f.z, (f.mon ? Math.min(70, f.ht || 40) : 34) + 8, { n: 'sweat', life: 700 }); });
  if (kind === 'beast') {
    if (k) { pose(1500); AU.fx(f.snd || 'growl'); const x0 = f.x, z = Z(P.z); for (let i = 0; i < 7; i++) zone(X(x0 + fc * (30 + i * 34)), z, 22, 12, 760 + i * 70, A_, { hot: '#b88c5c', line: 1, snd: 'thud' }); rest(1300, 1480); } // 땅을 가르는 충격
    else { pose(1250); zone(f.x, f.z, 74, 26, 780, A_ * 1.1, { hot: '#b88c5c', snd: 'crash' }); if (low) after_(P, 700, () => { if (!f.dead) zone(X(P.x), Z(P.z), 34, 14, 620, A_ * .9, { hot: '#b88c5c', snd: 'thud' }); }); rest(1200, 1240); }
  } else if (kind === 'blade') {
    if (k) { pose(1000, 'heavy'); const x0 = f.x, z = Z(P.z), L = 6; for (let i = 0; i < L; i++) zone(X(x0 + fc * (28 + i * 34)), z, 20, 11, 660 + i * 24, A_, { hot: '#b4e4f4', line: 1 }); after_(P, 680, () => { if (f.dead) return; AU.swing('great'); f.x = X(x0 + fc * 176); f.z = z; for (let i = 0; i < 5; i++) addFx('spark', X(x0 + fc * (30 + i * 32)), z, 14, { row: 2 }); }); rest(900, 980); }
    else { pose(520, 'atk1'); AU.fx('dodge'); addFx('dust', f.x, f.z, 0); f.x = X(P.x - P.face * 40); f.z = Z(P.z); f.face = sgn(P.x - f.x) || 1; zone(P.x, P.z, 28, 12, 520, A_, { hot: '#b4e4f4' }); if (low) after_(P, 460, () => { if (!f.dead) zone(X(P.x), Z(P.z), 28, 12, 520, A_, { hot: '#b4e4f4' }); }); rest(900, low ? 1000 : 560); }
  } else if (k) { pose(1300, 'cast'); AU.fx('dragon'); const n = low ? 6 : 4; for (let i = 0; i < n; i++) after_(P, i * 260, () => { if (!f.dead) zone(X(P.x + rnd(-10, 10)), Z(P.z + rnd(-6, 6)), 26, 11, 640, A_ * .85, { hot: f.hot }); }); rest(1100, n * 260 + 300); } // 발밑을 쫓아오는 마법
  else { pose(1300, 'cast'); AU.fx('dragon'); const cx = P.x, cz = Z(P.z); for (let i = -4; i <= 4; i++) { zone(X(cx + i * 42), cz, 20, 9, 760 + Math.abs(i) * 60, A_ * .85, { hot: f.hot }); if (i && Math.abs(i) < 3) zone(cx, Z(cz + i * 17), 20, 8, 760 + Math.abs(i) * 60, A_ * .85, { hot: f.hot }); } rest(1100, 1280); }
}; };
// ── 무구 기술: 상대가 하나뿐이거나 두목이면 더 깊이 들어간다
const SOLO = { great: 2.1, sword: 1.35, dagger: 1.25, shield: 1.9, bow: 1.25, gaunt: 1.7 }, soloK = (p, e) => { if (!isArms()) return 1; const K = 1 + ((SOLO[wkind()] || 1) - 1) * Math.min(1, deg() / 6); if (e.k === 'dragon') return 1.15; if (e.boss || e === G.boss) return K; return G.actors.filter(q => q instanceof Foe && !q.dead && !q.gone && (!q.wild || q.hot) && Math.abs(q.x - p.x) < 260).length < 2 ? K : 1; };
// 둥지의 용은 어느 전공이든 레벨 100 무렵에 맞설 수 있게 맞춘다
const dragK = () => { const hub = CHAPTERS[H.ch]?.hub; if (isArms() && wkind() !== 'bow') return hub ? 1.42 : 1.12; return hub && !isEng() ? .76 : 1; }, dragA = () => CHAPTERS[H.ch]?.hub && (isMage() || wkind() === 'bow') ? .84 : 1;
// ───────── 장비 강화: 은화로 장비를 다섯 단계까지 다듬는다 ─────────
const upN = id => id && H.gear?.up?.[id] || 0, upK = id => 1 + upN(id) * .08, gName = id => GEAR[id].n + (upN(id) ? ' +' + upN(id) : ''), upCost = id => Math.round([60, 120, 240, 420][(GEAR[id].t || 1) - 1] * (1 + upN(id) * .7) / 5) * 5;
async function upShop() {
  for (; ;) {
    const E = G_().on, L = SLOTS.map(([s]) => E[s]).filter((id, i, a) => id && GEAR[id] && a.indexOf(id) === i).slice(0, 7); if (!L.length) return talk([['smith', '장비를 착용하고 와. 쓰는 물건이라야 손볼 맛이 나지.']]);
    const c = await chooseOne(`어떤 장비를 강화할까요? 은화 ${H.gold}`, [...L.map(id => upN(id) > 4 ? `${gName(id)} · 최고 단계` : `${gName(id)} · 은화 ${upCost(id)}`), '그만둔다']); if (c >= L.length) return; const id = L[c];
    if (upN(id) > 4) { AU.ui('no'); toast('더는 강화할 수 없습니다', 'd'); continue; } const v = upCost(id); if (H.gold < v) { AU.ui('no'); toast('은화가 부족합니다', 'r'); continue; }
    H.gold -= v; (G_().up ||= {})[id] = upN(id) + 1; for (let i = 0; i < 2; i++) { AU.fx('hammer'); await wait(260); } AU.ui('level'); toast(gName(id), 'y'); toast(`장비 능력치가 처음보다 ${upN(id) * 8}% 올랐습니다`, 'n'); const p = G.player; if (p) p.D = derive(); saveGame();
  }
}
{ const S0 = gearShop; gearShop = async () => { const c = await chooseOne(`“뭐가 필요해?”\n가진 은화 ${H.gold}`, ['장비를 사고판다', '장비를 강화한다', '그만둔다']); if (c === 0) return S0(); if (c === 1) return upShop(); }; }
// ───────── 새 의뢰: 현상수배 · 길 안내 ─────────
const WANT = [['외눈의 도르하', 'great', 'thug'], ['세 걸음 벨', 'dagger', 'rookie2'], ['방패 도둑 고르만', 'shield', 'candid'], ['쇠주먹 바르', 'gaunt', 'thug2'], ['웃는 라이', 'sword', 'fighter'], ['밤길의 세르그', 'great', 'bandit2'], ['붉은 두건 미케', 'sword', 'bandit'], ['그림자 놋', 'dagger', 'crow']];
const WCB = { great: ['atk1', 'atk2', 'heavy'], sword: ['atkc1', 'atkc2', 'atkc3'], dagger: ['atkd1', 'atkd2', 'atkd3'], shield: ['atks1', 'atks2', 'atks3'], gaunt: ['atkg1', 'atkg2', 'atkg3'] };
const wantJob = (R, f, E) => { const i = R() * WANT.length | 0, [n] = WANT[i]; return { t: 'want', k: i, f, c: 1, n: 0, nm: `수배: ${n}`, g: Math.round(95 * E.xp), x: Math.round(190 * E.xp), pt: 22, ic: 'bang', d: `${fName(f)}에 수배범 ‘${n}’${eul(n).replace('을', '이').replace('를', '가')} 숨어 있습니다. 싸움에 익숙한 사람이니 조심하세요.`, g2: '수배범을 잡으세요' }; };
const guideJob = (R, f, E, M, xp) => ({ t: 'guide', k: M.map(q => q[0]), f, c: 1, n: 0, nm: '길 안내', g: Math.round((42 + xp * 1.5) * E.xp), x: Math.round(xp * 6.5 * E.xp), pt: 18, ic: 'track', d: `${fName(f)}${eul(fName(f))} 지나가야 하는 사람이 있습니다. 반대쪽 끝까지 함께 걸으며 지켜 주세요.`, g2: '반대쪽 끝까지 데려다주세요' });
async function wantOn(j, w) {
  const [n, k, spr] = WANT[j.k], tier = Math.min(4, Math.max(1, spTier())), wp = GPRE[k] + tier; await load_(spr, wp); if (G.wild !== w || jobReady()) return; const at = G.player.x < w.w / 2 ? w.w * .62 : w.w * .38;
  const f = wildFoe({ d: ['duel', Math.round(at), 188, { spr, wpn: wp, hp: 760, atk: 13, guard: k === 'shield' ? .44 : .26, spd: k === 'dagger' ? 1.8 : 1.4, combo: WCB[k], poise: 90, xp: 70, qk: 'none', drop: null }] }); f.boss = 1; f.bar = 0; f.sight = 110; f.bn = n; w.wm = bossMindW(f); w.wf = f;
  f.onDie = () => { G.boss = null; AU.play(w.m.music); shake(2, 240); j.n = 1; (H.sp.wn ||= {})[j.k] = 1; jobStep(j); saveGame(); };
}
const bossMindW = f => { const m = bossMind('blade', 5600); return dt => { const F = G.foes; G.foes = [f]; try { m(dt); } finally { G.foes = F; } }; };
function wantTick(dt, j, w) { const f = w?.wf; if (f && f.hot && !f.dead && G.actors.includes(f)) w.wm(dt); }
async function guideOn(j, w) {
  const spr = ['merchant', 'caravan', 'refugeef', 'porter'][hashS(j.f + H.sp.jn) % 4]; await load_(spr); if (G.wild !== w || jobReady()) return; const p = G.player, d = p.x < w.w / 2 ? 1 : -1, x = clamp(p.x + d * 70, 60, w.w - 60); act('gd_p', spr, x, 178, { face: -d });
  const s = new Spot({ id: 'jb_g', x, z: 184, kind: 'see', label: '길 안내를 시작한다' }); s.wf = async a => { a.gone = 1; const q = A('gd_p'); if (!q) return; AU.ui('got'); addFx('num', q.x, q.z, 44, { s: '잘 부탁해요!', c: 'n', life: 1500 }); q.brain = follow(30, -4); w.gd = { d, x0: p.x, x1: d > 0 ? w.w - 110 : 110, i: 0, L: [] }; toast(d > 0 ? '오른쪽 끝까지 함께 가세요' : '왼쪽 끝까지 함께 가세요', 'y'); }; G.actors.push(s);
}
function guideTick(dt, j, w) {
  const g = w?.gd, p = G.player; if (!g || jobReady()) return; const live = g.L.filter(f => !f.dead && !f.gone); for (const f of live) f.hot = 1; const k = (p.x - g.x0) / (g.x1 - g.x0), q = A('gd_p'); if (p.st === 'dead') { w.gd = null; return; }
  if (g.i < 3 && k > [.22, .5, .78][g.i] && !live.length) { g.i++; const big = j.k.every(k => FOE[k].hp > 400), n = big ? 1 : Math.min(3, g.i + (H.sp.rk > 1 ? 1 : 0)); for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, f = wildFoe({ d: [pick(j.k), clamp(p.x + s * (130 + i * 14), 24, w.w - 24), clamp(166 + i * 16, 156, 214)] }); f.hx = p.x; f.hz = 188; f.hot = 1; f.cdT = 500 + i * 180; g.L.push(f); } AU.fx('growl'); toast('마물이 길을 막았습니다!', 'r'); if (q) addFx('num', q.x, q.z, 44, { s: '꺄악!', c: 'd' }); }
  else if (g.i >= 3 && k > .97 && !live.length) { w.gd = null; j.n = 1; if (q) { q.brain = null; q.fol = q.tag = 0; q.goto = [g.d > 0 ? w.w + 30 : -30, q.z, 1.3]; addFx('num', q.x, q.z, 44, { s: '고마워요!', c: 'n', life: 1500 }); } jobStep(j); }
}
// ───────── 의뢰 사이의 이야기: 의뢰를 끝낼수록 아버지와 친구들의 이야기가 이어진다 ─────────
const tf = (k, x, z, q = {}) => { const E = era(), b = { ...FOE[k], ...q }, r = H.sp.rk < 1 ? .8 : 1; return [k, x, z, { ...q, hp: Math.round(b.hp * E.hp * (isArms() ? 1.6 : isMage() ? 1.35 : 1.2) * r), atk: Math.round(b.atk * E.atk * (isMage() ? .9 : isEng() ? .78 : .98) * r), xp: Math.round(b.xp * E.xp) }]; };
const tEnd = async (k, o = {}) => { H.sp.ht = k; for (const q of o.bond || []) H.sp.bond[q] = (H.sp.bond[q] || 0) + 1; if (o.g) silver(Math.round(o.g * era().xp)); if (o.pot) { H.pot = Math.min(15, H.pot + o.pot); toast('회복약 +' + o.pot, 'n'); } gainXp(Math.round(o.x * era().xp), 'quest'); G.player.armed = false; saveGame(); await fade(1, 450); G.roamGo('guild'); };
const drv = (s, e) => ['cartman', s, e, { name: '늙은 마부' }]; WHO.cartman ||= ['마부', 'cartman', 170];
const HTALE = [
  { jd: 2, nm: '빵집은 맞은편인데', f: async () => {
    await talk([gld('마침 잘 왔다. 나디아 못 봤어? 빵 사러 보냈는데 세 시간째야.', 'sad'), me('……빵집은 바로 맞은편이잖아요.', 'shock'), gld('그러니까 말이야.', 'close')]); await fade(1, 350);
    await stage('ratalley', { hero: [40, 192], cast: [['nad', 'nadia18', 150, 186, { face: -1 }]], load: ['rat', 'dagger'], music: 'sneak', h: { armed: true } }); await explore({ armed: true, goal: '나디아에게 가세요', to: [118, 190] });
    await talk([nad('\ue000! 여기 빵집 아니지?', 'shock'), me('하수도 입구야.', 'close'), nad('어쩐지. 빵 냄새가 하나도 안 나더라.'), async () => { AU.fx('squeak'); await wait(600); }, nad('근데 빵은 내가 들고 있거든. 쟤네가 아까부터 계속 따라와.', 'sad')]);
    A('nad').gone = 1; mates(['nd', 'nadia18', 150, 176, 'dagger', Math.round(10 + derive().atk * .3)]); await fight({ foes: [tf('rat', 260, 168), tf('rat', 280, 206), tf('rat', 300, 186), tf('rat', 30, 208)], goal: '빵을 지키세요', bgm: 'battle', maxAtk: 3 });
    await fight({ foes: [tf('rat', 290, 188, { hp: 420, atk: 11, poise: 90 }), tf('rat', 260, 166), tf('rat', 30, 176), tf('rat', 30, 210)], goal: '제일 큰 쥐까지 쫓아내세요', bgm: 'battle', maxAtk: 3, heal: 0 }); p_off();
    await talk([nad('지켰다! 하나는 쥐가 갉아먹었지만.', 'happy'), me('……어느 게 갉아먹은 거야?', 'close'), nad('그건 나도 몰라.', 'smile'), async () => { await load_('cartman'); act('cm', 'cartman', -16, 196, {}); await move('cm', G.player.x - 44, 196, .9); }, drv('이봐, 젊은이. 아까 하르벨이라고 부르는 소리를 들은 것 같은데.'), me('네. 제가 \ue000 하르벨이에요.'), drv('역시. 재작년 겨울에 그 이름 앞으로 가는 편지를 실은 적이 있거든.'), me('편지요? 누가 보낸 건데요?', 'shock'), drv('북쪽에서 온 거였어. 그런데 그걸 가져가던 배달부가 눈 덮인 고개에서 소식이 끊겼지.', 'close'), me('……재작년이면, 아버지가 떠나고 한참 뒤예요.', 'shock'), nad('그럼 그때는 살아 계셨던 거잖아!', 'happy')]);
    await tEnd(1, { bond: ['nad'], pot: 2, x: 150, g: 20 }); } },
  { jd: 4, nm: '도망친 등불', f: async () => {
    await fade(1, 350); await stage('citynight', { hero: [60, 196], cast: [['fin', 'finley18', 130, 190, { face: -1 }]], load: ['doll', 'dollsh', 'sh2', 'ironbeast'], music: 'tension', h: { armed: true } });
    await talk([fin('\ue000! 잘 만났다. 걷는 등불이 도망갔어!', 'shock'), me('등불이 왜 도망을 가?'), fin('주인을 따라다니게 만들었잖아. 그런데 주인을 못 정했나 봐. 아무나 따라가더니…….', 'close'), fin('창고에 있던 훈련 인형까지 다 데리고 나갔어.', 'sad'), me('……인형이 등불을 따라간다고?', 'shock'), fin('응. 지금 시장에서 행진 중이야.', 'close')]);
    await fight({ foes: [tf('doll', 300, 168), tf('doll', 330, 206), tf('doll', 360, 186)], goal: '행진하는 인형을 멈추세요', bgm: 'battle', maxAtk: 3, bounds: [20, 480] });
    await talk([fin('잘했어! 아, 근데 하나 더 있다.'), me('뭐가.', 'close'), fin('주문받은 철제 호위병. 아직 시험도 안 해 봤는데.', 'sad'), async () => { AU.fx('roar'); shake(2, 500); await wait(600); }]);
    await fight({ boss: '고장 난 호위병', foes: [tf('ironbeast', 380, 188, { hp: 1150, atk: 20, poise: 150 }), tf('dollsh', 340, 166)], goal: '고장 난 호위병을 멈추세요', bgm: 'boss', maxAtk: 3, bounds: [20, 480], tick: (() => { const m = bossMind('beast', 6000); return dt => m(dt); })() }); p_off();
    await talk([fin('멈췄다……. 등불은 어디 갔지?'), async () => { await mark('ark', 'dots', 900); }, me('……내 뒤에 있는데. 아까부터.', 'close'), fin('너를 주인으로 정했나 봐!', 'happy'), me('나 등불 안 키워.', 'shock'), fin('가끔 밤길 비춰 줄 거야. 먹이는 기름 조금이면 돼.', 'smile')]);
    await tEnd(2, { bond: ['fin'], x: 210, g: 40 }); } },
  { jd: 6, nm: '술값 은화 서른 닢', f: async () => {
    await fade(1, 350); await stage('tavern', { hero: [70, 192], cast: [['br', 'bram', 150, 182, {}], ['t1', 'bandit2', 250, 184, { face: -1 }], ['t2', 'thug', 276, 198, { face: -1 }]], load: ['bram', 'axe', 'thug', 'thug2', 'club', 'bandit2', 'dg2'], music: 'city' });
    await talk([nm('bandit', '취한 모험가', 'bandit2')('하겐? 아, 용 잡겠다고 애 버리고 도망간 그 하겐?', 'happy'), async () => { await wait(700); }, me('……다시 말해 봐요.', 'angry'), nm('thug', '그 친구', 'thug')('어이쿠, 아들이 여기 있었네.'), brm('가게 안에서는 안 된다.', 'n'), me('조합장님!', 'angry'), brm('밖에서 해. 나도 갈 거니까.', 'angry')]); await fade(1, 300);
    await stage('citynight', { hero: [90, 192], music: 'battle', h: { armed: true } }); mates(['br', 'bram', 60, 180, 'axe', Math.round(16 + derive().atk * .55)]); await fight({ foes: [tf('bandit2', 280, 184, { hp: 420 }), tf('boxer', 300, 206), tf('cutter', 320, 166)], goal: '버릇을 고쳐 주세요', bgm: 'battle', maxAtk: 3, bounds: [20, 460] }); await fight({ foes: [tf('bandit2', 300, 190, { hp: 620, atk: 19, poise: 100 }), tf('guarder', 330, 168), tf('boxer', 330, 210), tf('cutter', 40, 206)], goal: '일행까지 모두 상대하세요', bgm: 'battle', maxAtk: 3, heal: 0, bounds: [20, 460] }); p_off(); A('br').armed = false; AU.play('night');
    await talk([brm('속은 좀 풀렸냐?'), me('아뇨. ……조금요.', 'close'), brm('하겐은 도망간 게 아니야. 도망칠 줄 아는 놈이었으면 내가 이 고생을 안 했지.'), brm('둘이 산에서 길을 잃은 적이 있거든. 내가 다리를 다쳤는데, 그놈이 사흘을 업고 내려왔어.'), brm('내려와서 한다는 말이 “네가 술값을 안 내서 못 버리고 왔다”였지.', 'smile'), me('……아빠답네요.', 'smile'), brm('그때부터 그놈이 나한테 술값을 미루기 시작했어. 지금은 은화 서른 닢이 밀려 있고.'), brm('빚 안 갚고 죽을 놈은 아니야. 그러니까 살아 있어.', 'close')]);
    await tEnd(3, { x: 300, g: 50, pot: 1 }); } },
  { jd: 8, nm: '눈 속의 편지 가방', f: async () => {
    await talk([gld('고개 너머 마을에서 연락이 왔어. 눈이 녹으면서 낡은 가방 하나가 보인대.'), gld('우편 표식이 찍힌 가방이래.', 'close'), me('……배달부 가방이에요.', 'shock')]); await fade(1, 350);
    await stage('snowwood', { hero: [70, 190], load: ['icewolf', FOE.wape.spr, 'nadia18', 'rohan18', 'dagger', 'gt2'], music: 'snow', h: { armed: true } }); { const d = derive().atk; mates(['nd', 'nadia18', 40, 206, 'dagger', Math.round(8 + d * .2)], ['rh', 'rohan18', 44, 174, 'gt2', Math.round(10 + d * .26)]); }
    await talk([nad('발자국이 많아. 늑대들이 가방 근처를 지키고 있나 봐.'), roh2('앞은 내가 볼게. 가방은 네가 찾아.', 'smile')]); await fight({ foes: [tf('icewolf', 300, 168), tf('icewolf', 330, 206), tf('icewolf', 360, 188), tf('icewolf', 400, 176)], goal: '눈늑대를 물리치세요', bgm: 'battle', maxAtk: 3, bounds: [20, 560] }); await explore({ armed: true, goal: '고개 위로 올라가세요', to: [640, 190] });
    await fight({ boss: '가방을 깔고 앉은 유인원', foes: [tf('wape', 860, 188, { hp: 1500, atk: 22, poise: 130 }), tf('icewolf', 820, 164), tf('icewolf', 820, 212)], goal: '유인원을 쓰러뜨리세요', bgm: 'boss', maxAtk: 3, bounds: [520, 1040], tick: (() => { const m = bossMind('beast', 5800); return dt => m(dt); })() }); p_off(); AU.play('sad');
    await talk([async () => { AU.fx('paper'); await wait(600); }, '가방 안에는 편지가 수십 통 들어 있었다.\n거의 다 번졌지만, 한 통은 겉봉이 멀쩡했다.', '‘로아 마을, \ue000 하르벨에게.’', async () => { await wait(1100); }, me('아빠 글씨야.', 'shock'), '‘\ue000야. 올해도 못 가겠다. 미안하다.\n나는 산 위에서 잘 지낸다. 여기서 봐야 할 놈이 있다.’', '‘밥은 두 그릇씩 먹어라. 무기는 매일 닦고.\n엄마 말 잘 들어라. 나는 못 그랬으니까.’', async () => { await wait(1300); }, me('……두 그릇씩 먹고 있어.', 'sad'), nad('산 위라고 했지? 어느 산인지만 알면 되는 거잖아.', 'sad'), roh2('검은 평야 너머에 산이 하나 있어. 꼭대기가 꺼진 산.', 'close'), me('가자. 등급부터 올리고.', 'angry')]);
    await tEnd(4, { bond: ['nad', 'roh'], x: 380, g: 40, pot: 2 }); } },
  { jd: 11, nm: '비번인 기사', f: async () => {
    await talk([roh2('오늘 비번이야. 시간 있으면 아카데미아로 와.'), me('왜?'), roh2('……몸 좀 풀게. 그냥 그래.', 'close')]); await fade(1, 350);
    await stage('arena', { hero: [120, 188], cast: [['roh', 'rohan18', 340, 188, { face: -1, wpn: 'gt2' }]], load: ['gt3'], music: 'train', h: { armed: true } });
    await talk([roh2('졸업하고 나서 한 번도 안 붙었잖아.'), me('기사단에서 맨날 훈련하는 사람이 이러면 반칙이지.', 'smile'), roh2('용 잡으러 다니는 놈이 할 말은 아니지.', 'smile')]); A('roh').gone = 1; G.lost = 0;
    await fight({ once: 1, boss: '로한 그레이', foes: [['duel', 340, 188, { spr: 'rohan18', wpn: 'gt3', hp: Math.round(1500 * era().hp * (isMage() ? 1.5 : isEng() ? 1.3 : 2)), atk: Math.round(17 * era().atk * (isMage() ? .8 : isEng() ? .84 : 1.02)), spd: 1.55, guard: .3, cd: 420, poise: 110, combo: ['atk1', 'atk2', 'atk3', 'heavy'], keep: 1, qk: 'none', xp: 160 }]], goal: '로한과 겨루세요', at: [120, 188], bgm: 'boss', maxAtk: 3, tick: (() => { const m = bossMind('blade', 5200); return dt => m(dt); })() }); const L = G.lost; G.lost = 0; if (L) { for (const f of G.foes) f.gone = 1; await stage('arena', { hero: [200, 190], cast: [['roh', 'rohan18', 240, 188, { face: -1, wpn: 'gt2' }]], music: 'night' }); } else { calmFoes(); p_off(); AU.play('night'); }
    await talk([L ? roh2('내가 이겼네. 처음이다, 이거.', 'smile') : roh2('……또 졌네. 이번엔 진짜 이길 줄 알았는데.', 'close'), me('무슨 일 있어?'), roh2('기사단은 명령이 있어야 움직여. 네가 그 산에 갈 때, 난 못 갈 수도 있어.', 'close'), roh2('그래서 미리 봐 두고 싶었어. 나 없어도 되나.'), me('안 돼.', 'angry'), roh2('……뭐?', 'shock'), me('너 없으면 누가 앞을 봐. 휴가를 내든 도망을 나오든 알아서 와.', 'smile'), roh2('……하. 부탁하는 태도가 뭐 그래.', 'smile'), roh2('알았어. 부르면 갈게.', 'smile')]);
    await tEnd(5, { bond: ['roh', 'roh'], x: 460, g: 60 }); } },
  { jd: 13, nm: '용이 운 밤', f: async () => {
    await fade(1, 350); await stage('citynight', { hero: [200, 196], cast: [['nad', 'nadia18', 236, 200, { face: -1 }], ['fin', 'finley18', 170, 204, {}]], load: ['hound', 'shade', 'bram', 'axe', 'rohan18', 'gt3', 'dagger'], music: 'night', h: { armed: true } });
    await talk([fin('오랜만에 셋이 꼬치 먹으니까 좋다. 로한만 있으면 딱인데.', 'happy'), nad('근무래. 오늘은 성문.'), async () => { AU.play(null); await wait(900); AU.fx('roar'); shake(3, 1800); await wait(1900); }, '멀리 동쪽에서 소리가 길게 울렸다.\n창문이 떨리고, 거리의 등불이 한꺼번에 흔들렸다.', fin('……방금 그거, 뭐야?', 'shock'), me('용이야.', 'angry'), me('열 살 때 들은 거랑 똑같아.', 'close'), nad('성문 쪽에서 종이 울려!', 'shock')]); await fade(1, 300);
    await stage('gate', { hero: [140, 190], music: 'battle', h: { armed: true } }); { const d = derive().atk; mates(['rh', 'rohan18', 180, 174, 'gt3', Math.round(10 + d * .24)], ['nd', 'nadia18', 110, 208, 'dagger', Math.round(8 + d * .18)]); }
    await talk([roh2('평야에서 마물이 떼로 몰려와! 전부 뭔가를 피해서 도망치는 거야!', 'angry'), me('문 닫힐 때까지만 버티자!', 'angry')]);
    await fight({ foes: [tf('hound', 380, 168), tf('hound', 400, 206), tf('hound', 430, 188), tf('hound', 460, 172)], goal: '성문을 지키세요 (1/3)', bgm: 'battle', maxAtk: 3 }); await fight({ foes: [tf('shade', 390, 170), tf('shade', 390, 208), tf('hound', 420, 188), tf('hound', 450, 200), tf('hound', 20, 180)], goal: '성문을 지키세요 (2/3)', bgm: 'battle', maxAtk: 3, heal: 0 });
    await talk([brm('비켜 봐라, 꼬맹이들!', 'angry'), async () => { mates(['br', 'bram', 60, 190, 'axe', Math.round(16 + derive().atk * .5)]); AU.fx('thud'); shake(2, 200); await wait(300); }, me('조합장님, 다리도 안 좋으시면서!', 'shock'), brm('오늘은 멀쩡해!', 'angry')]);
    await fight({ foes: [tf('hound', 440, 188, { hp: 620, atk: 21, poise: 120 }), tf('shade', 400, 166), tf('shade', 400, 212), tf('hound', 24, 176), tf('hound', 24, 206)], goal: '성문을 지키세요 (3/3)', bgm: 'battle', maxAtk: 3, heal: 0 }); p_off(); for (const k of ['rh', 'nd', 'br']) { const a = A(k); if (a) a.armed = false; } AU.play('home');
    await talk(['동이 틀 무렵에야 거리가 조용해졌다.\n다친 사람은 있었지만, 죽은 사람은 없었다.', brm('저 울음소리, 배고파서 우는 게 아니야. 아파서 우는 거다.', 'close'), me('다친 거네요.'), brm('그래. 그러니까 지금이 제일 위험하고, 지금밖에 없기도 하지.'), nad('그럼 우리, 이제 진짜 가는 거야?'), me('응. 준비되면 부를게. 다 같이 가자.', 'smile'), roh2('휴가 신청서 써 놔야겠네.', 'smile')]);
    await tEnd(6, { bond: ['nad', 'roh', 'fin'], x: 620, g: 120, pot: 3 }); } }
];
async function hubTale() { const S = H.sp; if (!H.spin || H.ch !== MAINN + 6 || S.slain?.black || S.job && jobReady()) return false; const i = S.ht || 0, T = HTALE[i]; if (!T || (S.jd || 0) < T.jd) return false; const id = RUN; await wait(300); chk(id); toast(`이야기 · ${T.nm}`, 'y'); await T.f(); return true; }
// 퀘스트 창에 지나온 이야기를 남긴다
{ const L0 = spList; spList = r => { L0(r); const S = H.sp, n = S.ht || 0; if (H.ch < MAINN + 6 || !n && (S.jd || 0) < 1) return; const nx = HTALE[n], end = H.ch > MAINN + 6 || S.slain?.black || !nx; r.push({ hunt: { nm: '의뢰 사이의 이야기', ic: 'quest', sub: n ? HTALE[n - 1].nm : '왕도의 모험가', d: end ? '왕도에서 보낸 날들이 수첩에 남아 있습니다.' : '의뢰를 끝내다 보면 친구들과 아버지의 이야기를 조금씩 듣게 됩니다.', g2: end ? '모두 지나갔습니다' : '의뢰를 계속하세요', n: n, c: end ? 0 : HTALE.length, rw: '' }, s: end ? 3 : 1 }); }; }
