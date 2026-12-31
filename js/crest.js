'use strict';
// ───────── 로얄 실버크레스트: 무구를 전공한 사람 가운데 아주 드물게 선발관의 눈에 든다 ─────────
const CAS = (s, e) => ['cassian', s, e], GAR = (s, e) => ['gareth', s, e], IVE = (s, e) => ['ivella', s, e], DOR = (s, e) => ['dorian', s, e], ALD = (s, e) => ['aldric', s, e];
GEAR.zs = { k: 'armor', n: '실버크레스트의 제복', t: 4, price: 2600, drop: 2, def: 20, hp: 80, crit: 4, aspd: .04, ic: 'ar4' };
const crestOk = () => { const S = H.sp; return S.major === 'arms' && !S.sc_ && !S.scl && S.rk >= 4 && H.lv >= 35 && (S.scw || 0) <= (S.jd || 0); };
const crestP = () => .05 + Math.min(.05, (H.sp.sct || 0) * .025);
const lvK = () => 1.3 * degPow() * Math.max(1, 1 + (H.lv - 35) / 65 * 3.4), lvA = () => 1.2 * Math.max(1, 1 + (H.lv - 35) / 65 * 1.6);
{ // 의뢰를 마칠 때마다 낮은 확률로 선발관이 찾아온다
  const G0 = guildBoard; guildBoard = async () => {
    const jd = H.sp.jd || 0; await G0(); if ((H.sp.jd || 0) <= jd || !crestOk() || Math.random() >= crestP()) return; const S = H.sp; await wait(500);
    const p = G.player; await load_('cassian'); act('cs', 'cassian', clamp(p.x + 150, 40, G.scene.w - 20), p.z, { face: -1 }); await move('cs', p.x + 34, p.z, 1.2); p.face = 1;
    await talk([CAS('\ue000 하르벨. 맞나?'), me('네. 누구세요?'), CAS('카시안 로벨. 로얄 실버크레스트의 선발관이다. 보통은 스카우터라고 부르지.'), me('실버크레스트요?!', 'shock'), CAS('최근에 끝낸 의뢰를 전부 읽어 봤다. 강해서가 아니야. 물러날 때와 버틸 때를 알더군.'), async () => { AU.fx('paper'); await wait(400); }, '검은 봉투였다. 한가운데에 은빛 밀랍이 찍혀 있었다.', CAS('예비입단 선발평가다. 응시할 기회는 많지 않아. 붙는 사람은 더 적고.', 'smile')]);
    S.scl = 1; toast('검은 봉투', 'y'); toast('왕도에서 실버크레스트로 갈 수 있습니다', 'n'); AU.ui('level'); A('cs').goto = [G.scene.w + 30, p.z, 1.3]; saveGame();
  };
}
// 선발평가: 골렘 넷 → 교관 셋을 차례로 버티기 → 마지막 대련. 회복약도 쉬는 시간도 없다
async function crestTrial() {
  const S = H.sp; await talk([ALD('어서 오게. 알드릭 세르반일세.'), ALD('평가는 셋이네. 골렘 넷, 교관 셋, 그리고 마지막 대련. 중간에 쉴 수 없고, 약도 쓸 수 없지.'), ALD('다 통과해도 끝이 아니야. 교관 셋이 투표를 하네. 둘 이상이 손을 들어야 해.'), me('……떨어지면요?', 'close'), ALD('봉투를 돌려받네. 다시 받는 사람은 드물지.')]);
  if (await chooseOne('선발평가를 볼까요?\n회복약은 쓸 수 없고 생명력도 이어집니다.', ['평가를 본다', '다음에 한다'])) return; S.scx = 1; saveGame(); await fade(1, 400);
  const K = lvK(), Q = lvA(), t0 = G.t; let ok = true;
  await stage('arena', { hero: [100, 188], cast: [['al', 'aldric', 240, 148, {}], ['gr', 'gareth', 290, 150, { face: -1 }], ['iv', 'ivella', 330, 150, { face: -1 }], ['dr', 'dorian', 370, 150, { face: -1 }]], load: ['golem', 'teresia', 'sd4'], music: 'tension', h: { armed: true } }); await talk([GAR('골렘 넷. 네가 다 잡아야 한다. 시작!')]);
  const F = (o) => examFight({ bgm: 'boss', ...o });
  ok = await F({ foes: [['wgolem', 300, 166, { hp: Math.round(3600 * K), atk: Math.round(58 * Q), keep: 1 }], ['wgolem', 330, 208, { hp: Math.round(3600 * K), atk: Math.round(58 * Q), keep: 1 }], ['wgolem', 390, 176, { hp: Math.round(3600 * K), atk: Math.round(58 * Q), keep: 1 }], ['wgolem', 420, 204, { hp: Math.round(3600 * K), atk: Math.round(58 * Q), keep: 1 }]], goal: '골렘 넷을 모두 쓰러뜨리세요', at: [100, 188], maxAtk: 3 });
  if (ok) { for (const e of G.actors) if (e instanceof Foe) e.gone = 1; await talk([DOR('빠르네. 다음은 우리야. 한 명씩 간다. 원망은 하지 마.', 'smile')]); for (const k of ['gr', 'iv', 'dr']) A(k).gone = 1;
    ok = await F({ heal: 0, boss: '교관 가레스', foes: [['duel', 340, 188, { spr: 'gareth', wpn: 'two', hp: Math.round(11000 * K), atk: Math.round(92 * Q), guard: .28, spd: 1.35, cd: 400, wind: 330, combo: ['atk1', 'atk2', 'heavy'], poise: 200, qk: 'none', keep: 1, wlen: 24 }]], goal: '교관 가레스를 이기세요' }); }
  if (ok) { for (const e of G.actors) if (e instanceof Foe) e.gone = 1; await talk([IVE('마법 앞에서도 그 발이 나올까요?')]); const m = mageMind({ c: 'ice', atk: Math.round(78 * Q), cir: 6, cd: [2100, 1400] }); ok = await F({ heal: 0, boss: '교관 이벨라', foes: [['duel', 350, 188, { spr: 'ivella', wpn: 'st3', hp: Math.round(8600 * K), atk: Math.round(60 * Q), spd: 1.4, cd: 900, wind: 400, combo: ['atk1', 'atk2'], poise: 180, qk: 'none', keep: 1 }]], goal: '교관 이벨라를 이기세요', tick: m }); }
  if (ok) { for (const e of G.actors) if (e instanceof Foe) e.gone = 1; await talk([DOR('도망치는 것도 기술이야. 잘 봐.', 'smile')]); ok = await F({ heal: 0, boss: '교관 도리안', foes: [['duel', 350, 188, { spr: 'dorian', wpn: 'dual', hp: Math.round(9800 * K), atk: Math.round(76 * Q), guard: .34, spd: 2.1, cd: 220, wind: 240, combo: ['atk1', 'atk3', 'atk2', 'atk3'], poise: 130, qk: 'none', keep: 1 }]], goal: '교관 도리안을 이기세요' }); }
  G.player.armed = false; const hp = clamp(G.player.hp / derive().hp, 0, 1); AU.play('home'); await wait(500);
  if (!ok) { await talk([GAR('거기까지.'), ALD('여기까지 버틴 사람도 많지 않네. 오늘은 돌아가게.'), me('……네.', 'sad')]); return crestFail(); }
  for (const e of G.actors) if (e instanceof Foe) e.gone = 1; act('g2', 'gareth', 300, 176, { face: -1 }); act('i2', 'ivella', 336, 186, { face: -1 }); act('d2', 'dorian', 372, 178, { face: -1 }); await talk([ALD('평가는 끝났네. 교관들, 손을 들어 주게.')]);
  // 남은 체력이 많을수록 교관이 손을 들 확률이 오른다
  const v = .22 + hp * .38, V = [Math.random() < v, Math.random() < v, Math.random() < v], n = V.filter(Boolean).length; const L = [[GAR, '기본이 돼 있다. 찬성.', '아직 팔로만 휘두르는 버릇이 있다. 반대.'], [IVE, '주문을 끝까지 보고 움직였어요. 찬성.', '세 번이나 맞을 뻔했죠. 반대할게요.'], [DOR, '잘 피하네. 찬성!', '음, 난 좀 더 보고 싶어. 반대.']];
  for (let i = 0; i < 3; i++) { await talk([L[i][0](L[i][V[i] ? 1 : 2], V[i] ? 'smile' : 'n')]); addFx('num', [300, 336, 372][i], 180, 52, { s: V[i] ? '찬성' : '반대', c: V[i] ? 'n' : 'r', life: 1300 }); AU.ui(V[i] ? 'got' : 'no'); await wait(700); }
  if (n < 2) { await talk([ALD(`찬성 ${n}표. ……아쉽게 됐네.`), me('싸움은 다 이겼는데.', 'sad'), ALD('이기는 것만 봤다면 투표를 안 했겠지. 봉투가 다시 가기를 바라네.')]); return crestFail(); }
  S.scx = 0; S.scl = 0; S.sc_ = 1; G_().own.zs = 1; (H.charm ||= {}).glassh = 1; await talk([ALD(`찬성 ${n}표. 축하하네.`), async () => { AU.ui('level'); await wait(600); }, ALD('로얄 실버크레스트의 후보생으로 받아들이겠네. 이걸 목에 걸게.'), '작은 모래시계였다. 모래가 한 알씩 떨어지고 있었다.', ALD('5년일세. 그 안에 견습기사가 되지 못하면 여기를 떠나야 하네.'), me('5년…….', 'close'), DOR('오 년 안에 해낸 사람도 있어. 이름은…… 어라, 누구였더라?', 'shock'), GAR('……나도 생각이 안 나는군. 분명히 있었는데.', 'close'), me('있었을 거예요. 분명히.', 'smile')]);
  toast('로얄 실버크레스트 후보생', 'g'); toast(GEAR.zs.n, 'y'); toast(CHARM.glassh[0], 'y'); gainXp(6000 + H.lv * 120, 'quest'); await rest_(); saveGame(); await fade(1, 500); G.roamGo('crest');
}
async function crestFail() { const S = H.sp; S.scx = 0; S.scl = 0; S.sct = (S.sct || 0) + 1; S.scw = (S.jd || 0) + 3; toast('선발평가에 떨어졌습니다', 'r'); toast('의뢰를 계속하면 봉투가 다시 올 수 있습니다', 'n'); await rest_(); saveGame(); await fade(1, 400); G.roamGo('city'); }
const crestDrill = k => async () => {
  const S = H.sp; if ((S['sd_' + k] ?? -1) === (S.jd || 0)) return talk([{ gr: GAR('오늘 몫은 끝났다. 의뢰 하나 하고 와라.'), iv: IVE('쉬는 것도 훈련이에요. 다음 의뢰 뒤에 봐요.'), dr: DOR('또? 나 오늘은 도망칠래.', 'smile') }[k]]); const c = await chooseOne({ gr: '가레스와 대련할까요?\n무기 숙련과 근력이 오릅니다.', iv: '이벨라의 주문을 피하는 훈련을 할까요?\n마나 제어력과 지구력이 오릅니다.', dr: '도리안과 술래잡기를 할까요?\n민첩과 무기 숙련이 오릅니다.' }[k], ['훈련한다', '그만둔다']); if (c) return; S['sd_' + k] = S.jd || 0;
  const K = lvK(), Q = lvA(), P = { gr: { spr: 'gareth', wpn: 'two', hp: Math.round(6000 * K), atk: Math.round(56 * Q), guard: .3, spd: 1.3, combo: ['atk1', 'atk2', 'heavy'], wlen: 24 }, iv: { spr: 'ivella', wpn: 'st3', hp: Math.round(5200 * K), atk: Math.round(44 * Q), spd: 1.4, cd: 900, combo: ['atk1', 'atk2'] }, dr: { spr: 'dorian', wpn: 'dual', hp: Math.round(5200 * K), atk: Math.round(48 * Q), guard: .34, spd: 2.1, cd: 260, combo: ['atk1', 'atk3', 'atk2'] } }[k]; A(k).gone = 1;
  const ok = await examFight({ boss: { gr: '교관 가레스', iv: '교관 이벨라', dr: '교관 도리안' }[k], foes: [['duel', 420, 188, { poise: 140, qk: 'none', keep: 1, ...P }]], goal: '교관과 겨루세요', bgm: 'train', ...(k === 'iv' ? { tick: mageMind({ c: 'ice', atk: Math.round(58 * Q), cir: 5, cd: [2300, 1600] }) } : {}) }); G.player.armed = false; await rest_();
  await talk([{ gr: ok ? GAR('……좋아. 뼈는 붙는다. 자신감도 그렇고.') : GAR('뼈는 붙는다. 다시 와라.'), iv: ok ? IVE('이번엔 제가 졌네요. 기록해 둘게요.', 'smile') : IVE('주문이 끝나는 순간을 보세요. 시작하는 순간 말고.'), dr: ok ? DOR('잡혔다! 와, 빠르네.', 'happy') : DOR('나 잡으려면 십 년은 이르다!', 'smile') }[k]]); const m = ok ? 1 : .5; if (k !== 'iv') wxp(70 * m); train(...{ gr: ['STR', 30 * m], iv: ['MCT', 30 * m], dr: ['AGI', 30 * m] }[k]); train(k === 'iv' ? 'END' : 'VIT', 16 * m); gainXp(Math.round((300 + H.lv * 26) * m), 'quest'); saveGame(); G.roamGo('crest');
};
{
  const HB = hubBase; hubBase = q => {
    const o = HB(q); if (q.mini) return o; const S = H.sp; if (S.scx) { S.scx = 0; S.scl = 0; S.sct = (S.sct || 0) + 2; S.scw = S.jd || 0; toast('선발평가를 도중에 그만두어 불합격했습니다', 'r'); } const M = o.maps, s0 = M.city.spots; M.city.from = { ...M.city.from, crest: [560, 176, 1] };
    M.city.spots = () => [...s0(), ...(S.sc_ || S.scl ? [{ id: 'crestd', x: 562, z: 158, ic: 'silver', label: S.sc_ ? '로얄 실버크레스트로 들어간다' : '검은 봉투를 들고 실버크레스트로 간다', ...(S.sc_ ? { to: 'crest' } : { f: async () => { await fade(1, 300); await stage('hall', { hero: [150, 192], cast: [['al', 'aldric', 240, 184, { face: -1 }], ['cs', 'cassian', 300, 176, { face: -1 }]], music: 'tension' }); const rk = RUN; await crestTrial(); chk(rk); if (G.scene?.id === 'hall') G.roamGo('city'); } }) }] : [])];
    M.crest = { scene: 'train', name: '실버크레스트 훈련장', town: 1, hero: [40, 190, 1], music: 'train', load: ['gareth', 'ivella', 'dorian', 'two', 'st3', 'dual'], cast: () => [['gr', 'gareth', 230, 176, { face: -1 }], ['iv', 'ivella', 420, 172, { face: -1 }], ['dr', 'dorian', 540, 198, { face: -1 }], ['al', 'aldric', 130, 170, { face: 1 }], ['cd', 'cadet', 330, 212, { brain: BR.drill(1500) }]], npc: { gr: { label: '가레스 교관에게 말을 건다', f: crestDrill('gr') }, iv: { label: '이벨라 교관에게 말을 건다', f: crestDrill('iv') }, dr: { label: '도리안 교관에게 말을 건다', f: crestDrill('dr') }, al: { label: '이사장에게 말을 건다', f: async () => talk(S.kn ? [ALD('견습기사가 됐다지. 모래시계는 기념으로 갖고 있게.', 'smile')] : [ALD('준비가 되면 아카데미아의 헤르만에게 가게. 후보생은 추천장 없이 견습기사 시험을 볼 수 있네.')]) } }, spots: () => [{ x: 18, z: 190, label: '거리로 나간다', to: 'city' }] };
    { const c0 = M.crest.cast; M.crest.cast = () => [...c0(), ...mateCast(0)]; M.crest.npc.mate = M.city.npc.mate; } return o;
  };
  const L0 = spList; spList = r => { L0(r); const S = H.sp; if (S.major !== 'arms' || S.rk < 3 && !S.sc_) return; r.push({ hunt: { nm: '로얄 실버크레스트', ic: 'silver', sub: S.sc_ ? '후보생' : S.scl ? '검은 봉투' : '소문', d: S.sc_ ? '훈련장에서 의뢰를 하나 끝낼 때마다 교관과 한 번씩 훈련할 수 있습니다.' : S.scl ? '왕도의 실버크레스트에서 선발평가를 볼 수 있습니다. 매우 어렵습니다.' : 'B급, 레벨 35가 넘은 무구 전공자에게 아주 드물게 선발관이 찾아온다고 합니다. 의뢰를 마칠 때마다 확률이 있습니다.', g2: '', n: 0, c: 0, rw: '' }, s: S.sc_ ? 3 : 1 }); };
}
