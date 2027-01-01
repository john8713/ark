'use strict';
// 제1부 나무검과 푸른 흔적 — 1장 ~ 6장
async function stage(id, o = {}) {
  const run = RUN; const spr = new Set([H.body, H.wpn, ...(H.body === 'ark8' ? ['stick'] : [])]); for (const c of o.cast || []) { spr.add(c[1]); if (c[4]?.wpn) spr.add(c[4].wpn); } for (const l of o.load || []) spr.add(l);
  await Promise.all([setScene(id, o.opt || {}), load_(...spr)]); chk(run); if (o.hero) hero(o.hero[0], o.hero[1], { face: o.face || 1, ...(o.h || {}) }); for (const c of o.cast || []) act(c[0], c[1], c[2], c[3], c[4] || {}); if (o.cam !== undefined) G.cam.tx = o.cam; snapCam(); G.hud = 0; if (o.music !== undefined) AU.play(o.music); for (const k of o.sit || []) A(k).sitDown(1); if (o.open !== 0) await fade(0, 550);
}
const p_off = () => { const p = G.player; p.armed = false; p.go('free', 'stand'); };
const calm = p => p.st === 'free' || (p.st !== 'charge' && p.fi >= 3);
const wear = (body, wpn) => { img(sheet(body)); H.body = body; if (wpn) H.wpn = wpn; if (oneArm(body) && H.gear?.on?.o) delete H.gear.on.o; offFix(); G.player?.refresh(); }; // 외팔일 때는 보조 손에 아무것도 들지 못한다
CHAPTERS.push({
  name: '앞에 서는 사람', part: ['제1부', '나무검과 푸른 흔적'], scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('yard', { hero: [230, 186], face: 1, cast: [['lowen', 'lowen', 70, 176]], music: null, h: { armed: true } });
      await place('리엔 마을'); await caption('여섯 살 때, 아크는 마을을 지나던 기사를 보았다.\n다들 뒷걸음질 칠 때, 그 기사만 앞으로 나섰다.', 3600); await caption('그날부터 하루도 빠짐없이 목검을 휘둘렀고,\n아크는 여덟 살이 되었다.', 3200); AU.play('village');
      for (const n of ['하나…….', '둘…….', '셋……!']) { await swingShow('ark', 'heavy', { snd: 'wood', k: .8 }); await wait(160); if (n.includes('셋')) break; }
      await move('lowen', 178, 184, .8); facing('ark', 'lowen');
      await talk([['lowen', '아크.'], ['ark', '응?'], ['lowen', '기사가 그렇게 되고 싶어?'], ['ark', '응.', 'smile'], ['lowen', '왜?'], ['ark', '멋있잖아. 다들 무서워서 가만히 있는데 혼자 앞으로 나갔어. 나도 그렇게 될 거야.'], ['ark', '왕립 아카데미아 들어가면 기사 될 수 있대!', 'happy'], ['lowen', '아, 왕도에 있는 학교? 거긴 열세 살은 돼야 시험 볼 수 있다던데.'], async () => { await mark('lowen', 'dots', 1100); }, ['lowen', '근데 너, 팔로만 휘두르고 있다.\n발 먼저, 그다음에 허리. 팔은 맨 나중이야.'], ['ark', '……어? 아빠 검 쓸 줄 알아?', 'shock'], ['lowen', '군대에 있을 때 안 죽으려고 배웠지.\n기초 정도는 가르쳐 줄게.', 'smile']]);
      learn('heavy'); learn('dodge'); await move('lowen', 150, 186); facing('lowen', 'ark'); const p = G.player;
      let moved = 0; await explore({ armed: true, goal: '아버지에게 기초를 배우세요', hint: keyDo('move') + ' 누르면 움직일 수 있습니다.', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0 }, done: () => { if (inp.down.left || inp.down.right || inp.down.up || inp.down.down) moved += 16; return moved > 1100; } });
      await say('lowen', '좋아, 한번 휘둘러 봐. 끊지 말고 세 번.'); endTalk();
      let c = 0, pr = ''; await explore({ armed: true, goal: '세 번 이어서 베세요', hint: keyDo('atk') + ' 세 번 이어서 누르면 연속으로 공격합니다.', btn: 'atk', perm: { heavy: 0, dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'atk3') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await say('lowen', '이번엔 상단베기. 머리 위로 들었다가 그대로 내려쳐.'); endTalk();
      c = 0; await explore({ armed: true, goal: '상단베기를 두 번 하세요', hint: keyDo('heavy') + ' 누르면 상단베기를 합니다.', btn: 'heavy', perm: { dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'heavy') c++; pr = p.st; } return c >= 2 && calm(p); } });
      await say('lowen', '막는 것보다 안 맞는 게 낫지. 옆으로 굴러 봐.'); endTalk();
      c = 0; await explore({ armed: true, goal: '몸을 피하세요', hint: keyDo('dodge') + ' 누르면 공격을 피할 수 있습니다.', btn: 'dodge', done: () => { if (p.st !== pr) { if (p.st === 'dodge') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await talk([['lowen', '아카데미아 가고 싶으면 매일 해야 돼. 할 수 있겠어?', 'smile'], ['ark', '응!', 'happy']]);
      // 배운 날 밤, 마당에서 처음으로 진짜 상대를 만난다
      await fade(1, 500); await stage('yard', { hero: [96, 190], cast: [['rina', 'rina', 66, 196, {}]], load: ['rat'], opt: { amb: '#a09cd0', props: [['crate', 300, 158], ['barrel', 326, 160]] }, music: 'sneak', h: { armed: true } }); await caption('그날 밤, 집 앞마당', 1500);
      await talk([['rina', '오빠, 보리 통에서 자꾸 소리 나.', 'shock'], ['ark', '쥐야. 보리 훔쳐 먹으러 왔나 봐.'], ['rina', '아빠 부를까?'], ['ark', '아니야. 내가 할게. 오늘 배웠거든!', 'happy']]);
      const rt = { hp: 84, atk: 5, xp: 3 }; await fight({ foes: [['rat', 236, 172, rt], ['rat', 262, 204, rt], ['rat', 292, 186, rt]], goal: '쥐를 쫓아내세요', hint: '가까이 다가가 ' + keyDo('atk') + ' 누르세요.', btn: 'atk', bgm: 'sneak' });
      await talk([['rina', '더 나왔어! 저건 엄청 커!', 'shock'], ['ark', '발 먼저, 그다음에 허리…….', 'close']]);
      await fight({ foes: [['rat', 276, 188, { hp: 330, atk: 8, poise: 70, xp: 9 }], ['rat', 236, 168, rt], ['rat', 236, 208, rt], ['rat', 320, 172, rt]], goal: '커다란 쥐까지 쫓아내세요', hint: '쥐가 움츠리면 곧 뛰어듭니다. ' + keyDo('dodge') + ' 눌러 피하세요.', btn: 'dodge', heal: 0, bgm: 'sneak' }); p_off();
      await talk([async () => { AU.fx('door'); act('lowen', 'lowen', 24, 184, {}); await move('lowen', 130, 184, 1.3); }, ['lowen', '이게 무슨 소리야? ……이걸 네가 다 잡았어?', 'shock'], ['rina', '오빠가 발 먼저, 발 먼저 하면서 잡았어!', 'happy'], ['ark', '배운 대로 했어.', 'smile'], ['lowen', '……내일은 조금 더 가르쳐 줘야겠네.', 'smile']]);
      prof('sword', 6); gainXp(8); await caption('아크에게 첫 번째 검술 스승이 생긴 날이었다.', 2400);
    },
    async () => {
      await stage('yard', { hero: [226, 176], music: 'village', load: ['spark'], h: { armed: true } }); const p = G.player, oak = G.props.find(q => q.n === 'oak');
      await caption('아버지에게 기초를 배우고 며칠 뒤', 1800); await talk(['오늘 아크는 나무를 만 번 치기로 했다.', ['ark', '백 번은 맨날 하고, 천 번도 해 봤으니까.'], ['ark', '만 번 하면 엄청 세지겠지?', 'smile']]);
      let n = 0; const L = [[397, '삼백……구십칠.'], [2300, '이천……삼백…….'], [5120, '오천……백……스물…….'], [7001, '칠천……하나.']]; let li = 0; G.count = ['친 횟수', '0'];
      G.targets = [{ x: oak.x, z: oak.z + 2, hr: 13, zr: 14, ht: 60, mat: 'wood', showNum: 0, hurtBy(a, d, o) { n += o.hv ? 730 : 260 + (Math.random() * 60 | 0); if (li < L.length && n >= L[li][0]) { n = Math.max(n, L[li][0]); addFx('num', p.x, p.z, 44, { s: L[li][1], c: 'y', life: 1500 }); li++; } G.count[1] = Math.min(n, 9999).toLocaleString('en-US'); prof('sword', .8); train('END', .3); for (let i = 0; i < 2; i++) addFx('dust', oak.x - 12 + rnd(-4, 4), oak.z, 20); if (n > 5000) { G.scene.amb = 'dusk'; } } }];
      await explore({ armed: true, goal: '참나무를 치세요', hint: keyName('atk') + (view.touch && !view.keys ? '과 ' : ' 키와 ') + keyDo('heavy') + ' 눌러 나무를 치세요.', done: () => n >= 9990 && calm(p) }); G.count = null; G.targets = null;
      AU.play(null); G.scene.amb = 'dusk'; pose('ark', 'kneel'); await wait(900); zoom(2, p); await wait(700);
      await talk([['ark', '나도 언젠가는…….', 'close'], ['ark', '꼭…….'], ['ark', '기사가 될 거야.', 'smile']]); await caption('정말 만 번을 채웠는지는 아무도 모른다.\n커다란 참나무에는 작은 흠집 하나가 남았다.', 3600); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '왕도의 빛', scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('village', { hero: [330, 188], cast: [['lowen', 'lowen', 366, 182, { face: -1 }], ['maria', 'maria', 404, 178, { face: -1 }], ['rina', 'rina', 390, 194, { face: -1 }], ['v1', 'villager', 150, 170, { brain: BR.pace(110, 200, .4) }]], opt: { props: [['cart', 470, 184]] }, music: 'village' });
      await talk([['lowen', '아크, 며칠 있다가 왕도에 좀 다녀와야겠다.'], ['ark', '왕도? 진짜 왕도?', 'shock'], ['lowen', '그럼 가짜 왕도도 있냐. 곡식도 팔아야 되고, 군대 동기한테 전해 줄 것도 있어서.', 'smile'], ['ark', '그럼 기사도 있겠네? 아카데미아도 있고!', 'happy'], ['rina', '오빠만 가? 나도 갈래!', 'angry'], ['maria', '이참에 다 같이 가요. 애들도 한번 보여 주고.', 'smile'], ['ark', '우와! 몇 밤 자면 가?', 'happy']]);
      await bridge('그날 밤, 아크는 설레서 거의 못 잤다.', '가족을 태운 마차는 흙길을 며칠이나 달렸다.\n그리고 언덕을 하나 넘자, 거대한 성벽이 나타났다.');
    },
    async () => {
      wear('ark8', 'wood'); const w = (s, x, z, f, sp) => [null, s, x, z, { face: f, brain: BR.pass(sp) }];
      await stage('city', { hero: [40, 190], cast: [['lowen', 'lowen', 64, 182], ['maria', 'maria', 22, 198], ['rina', 'rina', 12, 188], ['mage', 'mage', 372, 160, { face: -1 }], ['keeper', 'keeper', 246, 152, { brain: BR.look(3200) }], ['dwarf', 'dwarf', 620, 154, { brain: BR.pace(590, 640, .5, 900) }], ['kid1', 'ellie', 350, 176, { brain: BR.play(358, 22) }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }], w('villager', 700, 214, -1), w('villagerf', 300, 222, 1, .6), w('noble', 500, 206, -1, .9)], music: 'city' });
      await caption('왕도, 레온하르트', 1800);
      await talk([['ark', '우와……. 여기가 왕도야?', 'shock'], ['lowen', '그래.'], ['ark', '아빠! 저건 뭐야?', 'happy'], ['lowen', '분수야.'], ['ark', '분수가 저렇게 커?'], ['lowen', '왕도잖아.'], ['ark', '저 사람 갑옷 입었다! 저 사람도! 어, 저건 뭐야? 저건?', 'happy'], ['lowen', '숨 좀 쉬고 물어봐라.'], '아버지가 상인과 이야기하는 사이, 아크는 혼자 구경에 나섰다.']); for (const k of ['lowen', 'maria', 'rina']) A(k).gone = 1;
      const nf = { noface: 1, name: '아이' }, once = (k, first, id, t) => { const g = giver(id, t); return async x => { if (!H.know['m_' + k]) { H.know['m_' + k] = 1; await talk(first); } await g(x); }; };
      await roam({ start: 'city', quests: ['doll', 'lamp'], story: { map: 'city', spot: [772, 186], label: '골목 쪽으로 더 가 본다', goal: '왕도를 구경하세요' }, maps: { city: { scene: 'city', name: '왕도 큰길', hero: [60, 190, 1], music: 'city', cast: () => [['mage', 'mage', 372, 160, { face: -1 }], ['keeper', 'keeper', 246, 152, { brain: BR.look(3200) }], ['dwarf', 'dwarf', 620, 154, { brain: BR.pace(590, 640, .5, 900) }], ['kid1', 'ellie', 470, 200, { face: -1 }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }], w('villager', 700, 214, -1), w('villagerf', 300, 222, 1, .6), w('noble', 500, 210, -1, .9)],
        npc: {
          kid1: { label: '우는 아이에게 말을 건다', mark: () => qMark('doll'), f: giver('doll', { ask: [['child', '흑……. 내 인형…….', 'n', nf], ['ark', '왜 울어? 인형 잃어버렸어?'], ['child', '뛰어놀다가 떨어뜨렸는데 없어졌어…….', 'n', nf]], yes: [['ark', '울지 마. 내가 찾아올게!', 'smile'], ['child', '분수랑 과일 파는 데 있잖아. 거기서 놀았어.', 'n', nf]], no: [['ark', '미안, 이따 다시 올게!', 'sad']], wait: [['child', '빨간 모자 쓴 인형이야…….', 'n', nf]], done: [['ark', '이거 맞지?', 'smile'], ['child', '맞아! 고마워, 오빠! 오빠 기사님 같다!', 'n', nf], ['ark', '……헤헤. 아직은 아니야.', 'happy']], after: [['child', '이제 맨날 안고 다닐 거야!', 'n', nf]] }) },
          keeper: { mark: () => qMark('lamp'), f: once('k', [['keeper', '꼬마야, 그거 비싼 거야. 만지지 마라.', 'n'], ['ark', '이게 뭐예요?'], ['keeper', '마도등. 마석으로 불 켜는 거야.'], ['ark', '그럼 마법이에요?', 'shock'], ['keeper', '뭐, 비슷하지.']], 'lamp', { ask: [['keeper', '그렇게 신기하면 심부름 하나 할래? 저쪽 대장간에 드워프 있거든. 이 받침만 갖다주면 돼.']], yes: [['ark', '네! 금방 갔다 올게요!', 'happy']], wait: [['keeper', '오른쪽으로 쭉 가면 망치 멘 드워프 있어.']], done: [['keeper', '벌써 갔다 왔어? 발 빠르네.', 'smile'], ['keeper', '자, 켜는 거 보여 줄게. 이 작은 돌에서 불이 나오는 거야.'], ['ark', '우와…….', 'shock']], after: [['keeper', '또 놀러 와라.', 'smile']] }) },
          dwarf: { mark: () => qs('lamp') === 1 ? 'bang' : null, f: async () => { if (qs('lamp') === 1) { await talk([['ark', '저기요, 마도등 가게 아저씨가 이거 갖다주래요.'], '드워프는 받침을 이리저리 돌려 보더니 고개를 끄덕였다.', ['ark', '진짜 드워프다…….', 'shock']]); qAdd('lamp'); } else await talk([['ark', '저 사람, 드워프 맞지?'], '커다란 망치를 멘 키 작은 남자가 쇠를 고르고 있다.']); } },
          mage: { f: async () => talk(['남자가 손짓하자 물방울들이 빙글빙글 돌더니, 작은 새가 되어 날아올랐다.', ['ark', '마법이다…….', 'shock']]) }, m1: { f: async () => talk([['merchant', '남부 포도주 있어요! 세 병에 은화 하나!', 'smile'], ['ark', '……아빠한테 하나 사 달라고 할걸.', 'sad'], '아크의 주머니에는 동전 한 닢 없었다.']) }
        }, spots: () => qs('doll') === 1 ? [{ x: 336, z: 176, kind: 'see', label: '노점 밑을 들여다본다', f: () => talk(['과일 상자뿐이다.']) }, item('doll', 0, 'doll', 648, 172, '인형을 줍는다', [['ark', '찾았다! 통 뒤에 있었네.', 'happy']]), { x: 392, z: 196, kind: 'see', label: '분수 주변을 살핀다', f: () => talk(['물방울만 튄다. 인형은 없다.', ['ark', '더 오른쪽으로 굴러갔나?']]) }] : [] } } });
      await bridge('구경에 정신이 팔린 사이, 해가 기울기 시작했다.', '돌아가려고 접어든 길은 처음 보는 좁은 골목이었다.');
    },
    async () => {
      await stage('alley', { hero: [30, 188], cast: [['thug', 'thug', -30, 184], ['thug2', 'thug2', -46, 200, { wpn: 'dagger', noBack: 1 }]], music: 'tension', load: ['zen'] });
      await move('ark', 170, 188, .8); await talk([['ark', '……어? 아까 이 길이 아니었나?', 'sad']]); facing('ark', -1); await move('thug', 96, 186, .8); move('thug2', 74, 198, .8);
      await talk([['thug', '꼬마야, 혼자 왔니?'], ['ark', '네.'], ['thug', '길 잃었구나. 아저씨가 아빠한테 데려다줄까?'], ['ark', '괜찮아요. 혼자 갈 수 있어요.'], async () => { await move('thug', 156, 188, 1.6); AU.fx('land'); }, ['ark', '이거 놔!', 'angry'], ['thug', '이 꼬맹이가!', 'angry']]);
      const p = G.player; let t = 0; A('thug').gone = A('thug2').gone = 1; G.actors = G.actors.filter(a => !a.gone);
      await fight({ foes: [['bandit', 110, 186, { spr: 'thug', wpn: 'none', hp: 999, atk: 7, spd: .95, reach: 17, cd: 900, wind: 480, bar: 0, id: 'thug', xp: 0, mv: 'point', onHit: () => 'miss' }], ['bandit', 60, 200, { spr: 'thug2', wpn: 'none', hp: 999, atk: 6, spd: 1.05, reach: 17, cd: 1200, wind: 460, bar: 0, id: 'thug2', xp: 0, mv: 'point', onHit: () => 'miss' }]], maxAtk: 1, goal: '붙잡히지 않게 피하세요', hint: keyDo('dodge') + ' 누르면 공격을 피할 수 있습니다.', btn: 'dodge', perm: { heavy: 0, jump: 0 }, at: [190, 186], bgm: 'tension', setup: () => { p.armed = false; }, tick: () => { p.armed = false; }, win: (f, q) => q > 14500 });
      for (const f of G.foes) { f.goto = null; f.fix = null; f.trail = false; } G.stopAI = true; p.posed = 1; const a = A('thug'); await move('thug', p.x - 14, p.z, 2); facing('ark', 'thug'); AU.play(null); await talk([['ark', '아빠!', 'shock']]);
      flash(60); AU.fx('dodge'); const zx = clamp(p.x + 18, 60, 290); act('zen', 'zen', zx, p.z + 2, { wpn: 'zen', face: -1 }); shake(1, 120); await wait(900);
      await talk([['thug', '뭐야, 넌? 저리 안 꺼져?', 'angry'], async () => { pose('zen', 'point'); AU.tone(1900, .3, { type: 'sine', v: .06 }); await wait(700); }, ['thug2', '야, 야……. 저, 저거…….', 'shock'], ['zen', '그 손 놔.'], async () => { await move('thug', a.x - 16, a.z, 1.2); }, ['zen', '꺼져.'], ['thug', '죄, 죄송합니다! 몰라뵀습니다!', 'shock']]);
      pose('zen', 'stand'); move('thug2', -40, 200, 2.2); await move('thug', -40, 190, 2.2); AU.play('village'); facing('ark', 'zen'); await wait(400);
      await talk([['zen', '다친 데는?'], ['ark', '없어. 근데 너 되게 빠르다!'], ['zen', '……너?'], ['zen', '방금 내가 보여 준 거, 뭔지 몰라?'], ['ark', '예쁜 배지?'], ['zen', '……그래. 배지라고 하자.', 'smile'], ['ark', '나도 기사 될 거야. 맨날 목검 휘두르고, 저번엔 나무도 만 번 쳤어!', 'happy'], ['zen', '만 번? 뭐 하러 그렇게까지 해.'], ['ark', '그냥, 되고 싶으니까. 재밌기도 하고.', 'smile'], async () => { await wait(700); }, ['zen', '웃기는 녀석이네.', 'smile'], async () => { AU.ui('got'); give('token'); toast('젠의 증표', 'y'); await wait(700); }, ['zen', '내 증표야. 또 이런 일 생기면 경비대에 보여 줘.'], ['ark', '넌 이름이 뭐야?'], ['zen', '젠.'], ['ark', '난 아크. 젠, 다음에 만나면 검 가르쳐 줘!', 'smile'], ['zen', '싫어.'], ['ark', '왜!', 'angry'], ['zen', '바빠. ……큰길까지는 데려다줄게. 따라와.']]);
      await move('zen', 340, 180, .9); await talk([['ark', '……진짜 기사 같다.', 'smile']]); gainXp(20); await bridge('젠 덕분에 아크는 무사히 가족을 다시 만났다.', '이틀 뒤, 볼일을 마친 가족은 마을로 돌아가려고 남문으로 향했다.');
    },
    async () => {
      await stage('gate', { hero: [92, 190], cam: 160, cast: [['lowen', 'lowen', 70, 180], ['rina', 'rina', 50, 192], ['zen', 'zen', 206, 184, { wpn: 'zen' }], ['captain', 'captain', 250, 184, { face: -1, wpn: 'iron' }], ['veteran', 'veteran', 198, 164, { face: 1 }], ['s1', 'soldier', 282, 168, { face: -1 }], ['s2', 'soldier', 296, 184, { face: -1 }], ['s3', 'soldier', 284, 204, { face: -1 }]], music: 'tension' }); await place('왕도 남문');
      await talk([['rina', '오빠, 저기 군인 아저씨들 싸워.'], ['ark', '어? 저 사람…… 젠이다!', 'shock']]); await talk([['captain', '백부장 주제에 지휘관한테 토를 달길래, 분수를 알라고 한 것뿐이다.', 'angry'], ['zen', '‘평민 주제에’라고도 하셨죠.'], ['captain', '이 성문 책임자는 나야. 견습기사가 남의 부대 일에 왜 끼어드나?'], ['zen', '저분은 북부 전선에서 삼십 년을 싸우셨습니다. 당신이 검 잡기도 전부터요.'], ['captain', '나는 칼데론 남작가의 장남이다!', 'angry'], ['zen', '그래서요?'], async () => { await mark('s2', 'sweat', 900); }, ['zen', '무슨 건의를 하셨습니까?'], ['veteran', '요즘 애들이 자꾸 없어져서…… 검문을 좀 더 하자고 했습니다.'], ['captain', '증거도 없이 상단을 전부 뒤지란 말인가?'], async () => { AU.play(null); await wait(800); }, ['zen', '그저께도 뒷골목에서 애 하나가 끌려갈 뻔했습니다. 제가 직접 봤고요.', 'angry'], ['ark', '(……내 얘기다.)', 'shock'], ['zen', '이렇게 미루는 사이에 애들이 팔려 갈 수도 있습니다!', 'angry'], ['zen', '지휘관이면 지휘관답게 하십시오. 그래야 병사들도 따르죠.'], async () => { await mark('captain', 'dots', 1300); }, ['captain', '……오늘부터 동문과 남문의 검문을 강화한다.']]);
      for (const k of ['s1', 's2', 's3']) move(k, 500, A(k).z, 1.1); await move('captain', 500, 184, 1.2); move('veteran', 500, 170, .7); AU.play('village'); cam(92); facing('ark', 1);
      await talk([['ark', '젠!', 'happy'], async () => { await move('zen', 122, 188, 1); }, ['zen', '……또 너냐.'], ['ark', '너 견습기사야? 그거 엄청 높은 거지?'], ['zen', '그것도 모르고 계속 반말했냐.', 'smile'], ['ark', '다음에 왕도 오면 진짜 검 가르쳐 줘!', 'smile'], ['zen', '아버지한테 배워.'], ['zen', '열세 살 때까지 안 그만두면, 그때 생각해 볼게.']]);
      await move('zen', 200, 180, .9); await caption('기사가 되기 전에 견습기사가 있다는 걸 그날 알았다.\n여덟 살 아크에게 새 목표가 생겼다.', 3000); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '많이 말고 제대로', scenes: [
    async () => {
      await bridge('왕도에서 돌아온 지 두 달이 지났다.', '‘열세 살 때까지 안 그만두면, 그때 생각해 볼게.’\n아크는 그 말을 약속으로 알아들었다.');
      wear('ark8', 'wood'); await stage('yard', { hero: [250, 182], cast: [['zen', 'zen', -20, 186, { wpn: 'zen' }]], music: 'village', h: { armed: true } });
      await swingShow('ark', 'heavy', { snd: 'wood' }); await move('zen', 180, 188, .9); facing('ark', 'zen');
      await talk([['ark', '젠! 진짜 젠이다!', 'happy'], ['zen', '지나가던 길이야.'], ['ark', '왕도에서 여기까지?'], ['zen', '너 끌고 가려던 놈들 있지? 그 패거리가 이쪽으로 도망쳤거든. 잡으러 왔어.'], ['zen', '검이나 한번 휘둘러 봐.'], async () => { facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen'); await wait(500); }, ['zen', '엉망이네.'], ['ark', '……하나도 못했어?', 'shock'], ['zen', '어, 하나도. 왜, 실망했어? 그만둘래?'], ['ark', '아니. 못하면 다시 하면 되지.'], async () => { await mark('zen', 'dots', 900); }, ['zen', '일주일쯤 이 근처에 있을 거야. 그동안 봐줄게.'], ['zen', '나무 만 번 치는 거, 이제 하지 마. 틀린 자세로 만 번 하면 틀린 게 몸에 배.'], ['zen', '많이 말고, 제대로 해.', 'n', { slow: 1 }]]);
      AU.play('train'); const p = G.player, z = A('zen'); await move('zen', 208, 184); facing('zen', 1); await move('ark', 262, 186); facing('ark', -1);
      // 첫째 날: 서기
      await talk([['zen', '서는 것부터 하자. 됐다고 할 때까지 가만히 서 있어.'], ['ark', '검은 언제 휘둘러?'], ['zen', '똑바로 서면.']]);
      for (let ok = 0; !ok;) { let t = 0, mv = 0; G.count = ['버틴 시간', '0']; await explore({ armed: true, goal: '움직이지 말고 서 계세요', hint: '아무 버튼도 누르지 말고 기다리세요.', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0, skill: 0 }, done: () => { t += 16.7; if (t > 400 && (p.st !== 'free' || p.anim === 'run')) mv = 1; G.count[1] = (t / 1000 | 0) + ' / 6'; return mv || t > 6300; }, keep: v => v === undefined ? mv : (mv = v) }); G.count = null; if (mv) { await talk([['zen', '움직였다. 다시.'], ['ark', '으…….', 'sad']]); p.x = 262; p.z = 186; facing('ark', -1); } else ok = 1; }
      await caption('그날은 거의 하루 종일 서 있기만 했다.', 2000);
      // 내려베기: 타이밍
      await talk([['zen', '힘으로 찍지 마. 어깨 힘 빼고, 제일 높이 올라갔을 때 내려.']]);
      let good = 0, tot = 0; G.count = ['정확한 내려베기', '0 / 5']; 
      G.onRelease = ft => { const v = clamp(ft / 900, 0, 1); const ok = v > .69 && v < .85; tot++; if (ok) { good++; prof('sword', 2); addFx('num', p.x, p.z, 44, { s: '좋아', c: 'y' }); AU.ui('up'); } else addFx('num', p.x, p.z, 44, { s: v <= .69 ? '빨라' : '늦었어', c: 'd' }); G.count[1] = good + ' / 5'; };
      await explore({ armed: true, goal: '금색 자리에서 놓으세요', hint: keyDo('heavy') + ' 길게 눌렀다가 떼면 힘을 모아 칩니다.', btn: 'heavy', perm: { dodge: 0, jump: 0 }, tick: () => { G.gauge = p.st === 'charge' ? { v: clamp(p.ft / 900, 0, 1) } : null; p.sp = Math.max(p.sp, 40); }, done: () => good >= 5 && calm(p) }); G.onRelease = null; G.gauge = null; G.count = null;
      await talk([['zen', '대충 천 번 할 바엔 제대로 백 번 해.']]);
      // 막기
      learn('guard'); await move('zen', p.x < 210 ? p.x + 44 : p.x - 44, p.z, 1.2); facing('zen', 'ark');
      await talk([['zen', '이번엔 막아 봐. 검 말고 사람을 봐.'], ['zen', '발을 보면 어디로 갈지 보여.']]);
      let bl = 0; z.gone = 1; G.count = ['막거나 피한 횟수', '0 / 5'];
      await fight({ foes: [['duel', z.x, p.z, { id: 'zen', spr: 'zen', wpn: 'stick', hp: 999, atk: 5, spd: 1.2, reach: 25, cd: 900, wind: 560, act: 120, rec: 500, combo: null, mv: 'atk1', guard: 0, bar: 0, xp: 0, slashC: 'wood', wlen: 11, light: 1, stay: 1, onHit: (q) => { const f = A('zen'); if (f.s === 'stag') { addFx('num', f.x, f.z, 42, { s: '흥.', c: 'd' }); return 'block'; } f.kx = -f.face * 2.4; addFx('num', f.x, f.z, 42, { s: '느려', c: 'd' }); return 'miss'; } }]], goal: '젠의 나뭇가지를 막으세요', hint: keyDo('guard') + ' 누르고 있으면 공격을 막을 수 있습니다.', btn: 'guard', bgm: 'train', setup: () => { const f = () => { bl++; G.count[1] = bl + ' / 5'; }; G.onGuard = f; G.onParry = f; G.onEvade = f; }, win: () => bl >= 5, reset: () => { bl = 0; G.count[1] = '0 / 5'; } });
      G.count = null; const zf = A('zen'); zf.goto = null; zf.set('stand'); zf.armed = false; zf.fix = null; facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['ark', '막았다!', 'happy'], ['zen', '한 번 막았다고 좋아하긴. 계속 간다.', 'smile'], ['ark', '젠은 별로 움직이지도 않는데, 왜 한 번도 안 맞지?'], ['zen', '네가 내 검만 보니까 그렇지.']]); gainXp(26);
    },
    async () => {
      await stage('yard', { hero: [244, 186], cast: [['zen', 'zen', 202, 184, { wpn: 'zen' }]], music: 'village', h: { armed: true } }); facing('ark', 'zen');
      await caption('일곱째 날', 1400); facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen');
      await talk([['zen', '이제 됐다.'], ['ark', '나 잘했어?', 'smile'], ['zen', '아니. 이제 겨우 시작할 준비가 된 거야.'], ['zen', '손에서 피 날 때까지 휘두르지 마. 몸 망가지면 기사고 뭐고 없어.'], ['zen', '남는 시간엔 공부 좀 하고. 글도 잘 못 읽는다며.'], ['ark', '벌써 가?', 'sad'], ['zen', '일이 있어서. 다음에 봤을 때 자세 또 엉망이면 안 가르쳐 준다.'], ['ark', '다음에 보면 깜짝 놀랄걸! 아카데미아도 꼭 붙을 거야!', 'happy']]);
      await move('zen', -30, 184, .85); await wait(500); AU.play(null); await talk([['ark', '많이 말고, 제대로.', 'n', { slow: 1 }]]); await fade(1, 700);
      // 다섯 해
      for (const [b, a, t] of [['ark8', '#b8d0f0', '비가 오는 날에는 헛간에서 연습했다.'], ['ark8', '#e8f0ff', '눈이 오는 겨울에도 하루에 백 번, 정확하게 휘둘렀다.']]) { wear(b, 'wood'); G.player.armed = true; G.player.fixed = null; G.scene.amb = a; G.scene.snow = a === '#e8f0ff'; for (const q of G.props) q.z = q.z; if (b === 'ark13') AU.play('academy'); await fade(0, 500); await swingShow('ark', 'heavy', { snd: 'wood' }); await caption(t, 2100); await fade(1, 400); }
      // 열한 살 겨울: 아버지와 나란히 서는 첫 싸움
      wear('ark8', 'wood'); await stage('village', { hero: [250, 190], load: ['wolf', 'lowen', 'iron'], opt: { amb: 'night' }, music: 'tension', h: { armed: true } }); G.scene.snow = true; mates(['lowen', 'lowen', 222, 178, 'iron', 9]); await caption('열한 살 겨울밤', 1500);
      await talk([async () => { AU.fx('growl'); await wait(700); }, ['lowen', '늑대다. 굶어서 여기까지 내려왔나 보네.'], ['lowen', '넌 집에 들어가 있어.'], ['ark', '리나랑 엄마는 들어갔어. 나는 아빠 옆에 있을래.'], ['lowen', '……떨어지지 마라.', 'close']]);
      const wf = { hp: 150, atk: 9, xp: 12 }; await fight({ foes: [['wolf', 400, 172, wf], ['wolf', 430, 206, wf]], goal: '늑대를 쫓아내세요', hint: '늑대는 낮게 움츠렸다가 뛰어듭니다. 그때 옆으로 피하세요.', bounds: [120, 540], bgm: 'tension', maxAtk: 1 });
      await talk([['ark', '도망갔어?'], async () => { AU.fx('growl'); await wait(500); }, ['lowen', '아니. 아직 더 있다.', 'angry']]);
      await fight({ foes: [['wolf', 440, 190, { ...wf, hp: 380, atk: 11, poise: 70 }], ['wolf', 410, 166, wf], ['wolf', 410, 212, wf], ['wolf', 470, 178, wf]], goal: '남은 늑대를 쫓아내세요', bounds: [120, 540], bgm: 'tension', maxAtk: 2 }); p_off(); A('lowen').armed = false; AU.play('village');
      await talk([['ark', '아빠, 봤어? 나 안 도망쳤어!', 'happy'], ['lowen', '봤다. ……근데 손은 왜 그렇게 떨어?', 'smile'], ['ark', '추워서.', 'close'], ['lowen', '그래. 춥지.', 'smile']]); await fade(1, 500);
      gainXp(200); prof('sword', 40);
    }]
});
CHAPTERS.push({
  name: '2471번', scenes: [
    async () => {
      await bridge('입학시험까지 열흘.\n리엔 마을에서 왕도까지는 마차로도 며칠이 걸린다.', '온 가족이 함께 갈 만큼의 돈은 없었다.\n이번에는 아크 혼자 떠나야 한다.');
      wear('ark13', 'wood'); await stage('village', { hero: [380, 186], cast: [['maria', 'maria', 344, 180], ['rina', 'rina', 330, 194], ['lowen', 'lowen', 566, 180, { face: -1 }], ['v1', 'villager', 150, 170, { brain: BR.pace(110, 200, .4) }], ['v2', 'woman', 470, 166, { brain: BR.look() }], ['v3', 'villager', 60, 206, { brain: BR.sweep() }]], opt: { props: [['cart', 604, 184]] }, music: 'village' }); facing('ark', 'maria');
      await talk([['maria', '모르는 사람이 주는 거 먹지 말고, 골목에 혼자 들어가지 말고.'], ['ark', '엄마, 그건 여덟 살 때 얘기잖아.'], ['maria', '지금도 열세 살밖에 안 됐거든? 왕도 애들이 옷 가지고 뭐라 해도 신경 쓰지 마.', 'smile'], async () => { give('bread'); }, ['maria', '아, 이것도 가져가.'], '나무를 깎아 만든 작은 펜던트였다.\n아크가 어릴 때부터 집 안에 걸려 있던 것이었다.', ['ark', '엄마 거잖아.'], ['maria', '이제 네 거야. 그냥, 주고 싶어서.', 'smile'], ['rina', '떨어지면 놀릴 거야.'], ['ark', '응원부터 해 줘야 되는 거 아니야?'], ['rina', '……그래도 진짜 붙었으면 좋겠다.', 'smile']]);
      await explore({ goal: '마을 입구의 마차로 가세요', to: [548, 184], talk: { v2: async () => talk([['oldwoman', '왕도 간다며? 몸조심하고.', 'smile', { name: '마을 아주머니', face: 'woman' }]]) } }); facing('ark', 'lowen');
      await talk([['lowen', '받아. 비상금이다.'], ['ark', '아빠도 돈 없잖아.'], ['lowen', '……애가 못 하는 말이 없네. 넣어 둬.', 'close'], ['lowen', '그리고, 떨어져도 괜찮아.'], ['ark', '시험 보러 가는 사람한테 그런 말을 왜 해?'], ['lowen', '떨어져도 우리 집에 너 뭐라 할 사람 없다고.'], ['lowen', '할 만큼 했잖아. 끝나면 집으로 와.', 'smile'], ['ark', '……응. 다녀오겠습니다!', 'smile']]); await bridge('며칠 뒤, 아크는 5년 만에 다시 왕도에 도착했다.', '여덟 살 때는 담장 밖에서 구경만 했던 아카데미아.\n이번에는 지원자로 그 문 앞에 섰다.');
    },
    async () => {
      const st = (x, z, f, s = 'student', b) => [null, s, x, z, { face: f, brain: b || BR.chat() }];
      await stage('acad', { hero: [40, 196], cast: [['clerk', 'clerk', 236, 158], ['erian', 'erian', 200, 188, { face: 1 }], ['maid', 'villagerf', 178, 178, { face: 1 }], ['n1', 'noble', 330, 172, { face: -1, brain: BR.chat() }], ['n2', 'studentg', 352, 178, { face: -1, brain: BR.look() }], st(400, 206, -1, 'noble', BR.pace(380, 450, .5)), st(110, 172, 1, 'villager', BR.look())], opt: { props: [['desk', 236, 164], ['carr', 420, 160], ['carr', 76, 158]] }, music: 'academy' });
      await caption('아르벨 왕립 아카데미아 — 입학시험 접수처', 2200); await explore({ goal: '접수처로 가세요', to: [176, 194] }); facing('erian', 'ark');
      await talk([['nobleboy', '너도 시험 보러 왔어?'], ['ark', '응.'], ['nobleboy', '요즘은 평민도 많이 받나 보네. 목검 들고 온 애도 있고.'], async () => { await mark('ark', 'dots', 800); await move('erian', 300, 200, 1); await move('ark', 222, 182); facing('ark', 'clerk'); }, ['clerk', '검은 정식으로 배웠니?'], ['ark', '제대로 배운 건 일주일이요. 그 뒤로 5년은 혼자 했어요.'], ['clerk', '일주일? 누구한테?'], ['ark', '젠이요. 성이…… 아르카디스였나?'], async () => { AU.play(null); await wait(700); }, ['clerk', '견습기사 젠 아르카디스 님?', 'shock'], ['nobleboy', '견습기사가 뭐 하러 시골 평민을 가르쳐?'], ['ark', '몰라. 그냥 와서 가르쳐 줬는데.'], async () => { AU.play('academy'); give('badge'); AU.ui('got'); toast('지원번호 2471번', 'y'); }, ['clerk', '지원번호 2471번. 실기 때 쓸 무기는 여기서 빌려줄 거야.']]); await fade(1, 500);
      await caption('사흘 뒤, 시험이 시작됐다.', 1900); await caption('필기시험은 간신히 통과했다. 1차 합격자 중 꼴찌였다.', 2300); await caption('신체 능력은 평균, 마나 적성은 하위권이었다.', 2200); await caption('남은 건 검술뿐이었다.', 2200);
    },
    async () => {
      wear('ark13', 'iron'); await stage('train', { hero: [200, 188], cast: [['hermann', 'hermann', 320, 160], ['ex', 'examiner', 260, 158], ['s1', 'student', 90, 160, { wpn: 'iron', brain: BR.spar(0, 1) }], ['s2', 'fighter', 120, 160, { wpn: 'iron', face: -1, brain: BR.spar(0, 0) }], ['s3', 'studentg', 440, 162, { face: -1, brain: BR.look() }], ['s4', 'noble', 468, 164, { face: -1, brain: BR.chat() }], ['s5', 'student', 560, 170, { wpn: 'iron', brain: BR.drill(1700) }]], load: ['erian', 'doll', 'sh2'], music: 'academy' }); await place('입학시험 마지막 날 — 실기 시험장');
      await talk([['examiner', '다음, 2471번. 인형부터다. 전부 멈추면 통과.'], ['ark', '네!']]);
      await fight({ foes: [['doll', 300, 168, { hp: 150, atk: 8, xp: 8 }], ['doll', 330, 206, { hp: 150, atk: 8, xp: 8 }], ['doll', 380, 188, { hp: 150, atk: 8, xp: 8 }]], goal: '훈련 인형 세 기를 멈추세요', at: [200, 188], bounds: [110, 470], maxAtk: 2, bgm: 'battle' }); await talk([['examiner', '……빠르네. 세 기 더 내보내.'], ['ark', '더 있어요?', 'shock']]); await fight({ foes: [['dollsh', 380, 188, { hp: 210, atk: 9, xp: 12 }], ['doll', 350, 166, { hp: 150, atk: 8, xp: 8 }], ['doll', 350, 210, { hp: 150, atk: 8, xp: 8 }]], goal: '방패 든 인형까지 멈추세요', hint: '방패로 막으면 상단베기로 무너뜨리세요.', bounds: [110, 470], maxAtk: 2, heal: 0, bgm: 'battle' }); p_off(); AU.play('academy');
      await talk([['examiner', '……통과. 숨도 별로 안 찼네.'], ['ark', '(이게 진짜 왕도 시험이구나.)', 'smile']]); G.player.x = 200; G.player.z = 188;
      act('erian', 'erian', 300, 188, { wpn: 'iron', face: -1 });
      await talk([['examiner', '마지막은 대련이다. 두 명씩 짝지어 나온다.'], ['erian', '시골에서 5년 동안 혼자 했다며? 얼마나 하나 보자.'], async () => { AU.play(null); await wait(500); }, ['hermann', '시작!']]);
      A('erian').gone = 1; let won = 0, stg = 0; const p = G.player;
      await fight({ boss: '에리안 벨트하임', foes: [['duel', 300, 188, { id: 'erian', spr: 'erian', wpn: 'iron', hp: 100, atk: 12, spd: 1.35, reach: 30, wind: 400, act: 130, rec: 950, cd: 900, combo: ['atk1', 'atk2'], guard: 0, bar: 0, xp: 40, poise: 999, onHit(q, d, o) { const open = this.s === 'rec' || this.s === 'stag'; if (open && o.hv) { won = 1; return; } if (open) { addFx('num', this.x, this.z, 42, { s: '얕아', c: 'd' }); this.hp = Math.max(40, this.hp - 6); return 'block'; } return 'block'; } }]], goal: '두 번째 베기까지 피하고 상단베기', hint: '검이 아니라 발을 보세요. 중심이 쏠리는 순간 ' + keyDo('heavy') + ' 누르세요.', at: [200, 188], bounds: [110, 430], music: 'battle', setup: () => AU.play('battle'), win: () => won });
      AU.play(null); const e = A('erian') || G.foes[0]; e.hp = 0; e.keep = 1; e.goto = null; e.s = 'x'; e.ai = () => { }; e.trail = false; e.set('kneel'); e.fix = null; G.slow = .4; shake(3, 200); await wait(700); G.slow = 1;
      await talk([['hermann', '그만!'], async () => { await wait(900); }, ['erian', '……방금 그거 뭐야? 무슨 기술이야?', 'shock'], ['ark', '상단베기인데.'], ['erian', '그건 나도 알아! 그 전에 뭘 했냐고!', 'angry'], ['ark', '그냥, 배운 대로 움직였는데.'], async () => { AU.play('academy'); await cam(A('hermann')); }, ['examiner', '운이 좋았던 걸까요?'], ['hermann', '아니. 할 줄 아는 게 저거 하나야. 그걸 제대로 한 거고.'], ['hermann', '실전이었으면 저쪽 애는 이미 죽었어.']]); camFree();
      await caption('5년 동안 하루도 안 쉬고 휘두른,\n그 한 번이었다.', 3200); prof('sword', 14);
    }]
});
CHAPTERS.push({
  name: '입학의 값', scenes: [
    async () => {
      await bridge('시험이 끝나고 며칠 뒤, 합격자 명단이 붙었다.', '2471번, 아크 레이든.\n이름이 있었다. 정말로 있었다.');
      wear('ark13', 'wood'); await stage('office', { hero: [150, 186], cast: [['clerkm', 'clerkm', 200, 160, { face: -1 }]], music: 'academy' }); await place('합격자 안내소');
      await talk([['clerkm', '무예과정 합격이네. 등록은 다음 달 3일까지야.'], ['ark', '네!', 'happy'], ['clerkm', '그리고 이건 입학금이랑 1학기 수업료.'], async () => { AU.play(null); await mark('ark', 'dots', 1200); }, ['ark', '……저기, 조금씩 나눠서 내면 안 돼요?', 'shock'], ['clerkm', '등록금은 한 번에 내는 게 원칙이라서. 집에 가서 부모님이랑 얘기해 보렴.'], ['ark', '…….', 'sad']]);
    },
    async () => {
      await stage('tavern', { sit: ['ark'], hero: [144, 184], face: 1, cast: [['b1', 'villager', 58, 176, { brain: BR.chat() }], ['b2', 'dwarf', 86, 174, { face: -1, brain: BR.chat() }], ['b3', 'merchant', 268, 200, { brain: BR.look() }]], load: ['zen'], music: 'sad' }); pose('ark', 'sit'); await caption('그날 저녁, 왕도의 작은 식당', 1900);
      await talk([['ark', '아빠한테 말하면 어떻게든 구해 오겠지. 근데 그러면…….', 'sad'], async () => { AU.fx('door'); act('zen', 'zen', 330, 186, { face: -1, wpn: 'zen' }); await move('zen', 206, 186, .9); facing('zen', 'ark'); }, ['zen', '붙은 애 표정이 왜 그래?']]); A('ark').fixed = null; G.player.set('stand'); AU.play('village');
      await talk([['ark', '젠! 나 여기 있는 거 어떻게 알았어?', 'happy'], ['zen', '합격자 명단에 네 이름 있더라. 제일 싼 식당부터 뒤졌지.'], ['zen', '가르쳐 준 건 계속했어?'], ['ark', '응. 5년 동안 하루도 안 빼먹고.', 'smile'], ['zen', '다른 검술은?'], ['ark', '몰라. 가르쳐 줄 사람이 없었어.'], ['zen', '바보 같은 놈.', 'smile'], ['ark', '왜 욕을 해?', 'angry'], ['zen', '칭찬이야.'], ['zen', '그래서, 붙었는데 왜 죽을상이야?'], ['ark', '……우리 집은 이 돈 못 내. 나 때문에 리나까지 힘들어져.', 'sad'], ['ark', '그냥 포기하는 게 맞겠지?', 'sad'], ['zen', '가기 싫어졌어?'], ['ark', '아니야! 진짜 가고 싶단 말이야!', 'angry'], ['zen', '그럼 포기한다는 소리를 왜 해.'], async () => { await mark('ark', 'dots', 1100); }, ['zen', '5년 전에 내가 한 말 기억나? 열세 살 때까지 안 그만두면 생각해 보겠다고 한 거.'], ['zen', '넌 했으니까, 이제 내 차례지. 내일 아침에 같이 가자.']]);
      await talk([['zen', '그 전에. 다 먹었으면 나와.'], ['ark', '지금? 밤인데?', 'shock'], ['zen', '5년 동안 뭘 했는지 봐야지.', 'smile']]); await fade(1, 400);
      wear('ark13', 'wood'); await stage('citynight', { hero: [120, 190], load: ['zen', 'stick'], music: 'train', h: { armed: true } }); act('zen', 'zen', 190, 188, { face: -1, wpn: 'stick', armed: true });
      await talk([['zen', '내 옷깃이라도 스치면 네가 잘한 거야. 다섯 번만 스쳐 봐.'], ['zen', '아무 때나 휘두르지 말고. 누구든 공격이 끝난 직후에는 비어 있어.']]);
      { let n = 0; A('zen').gone = 1; G.count = ['스친 횟수', '0 / 5']; await fight({ foes: [['duel', 190, 188, { id: 'zen', spr: 'zen', wpn: 'stick', wlen: 11, slashC: 'wood', hp: 999, atk: 9, spd: 1.3, reach: 26, wind: 460, act: 120, rec: 820, cd: 620, combo: ['atk1', 'atk2'], guard: 0, bar: 0, xp: 0, light: 1, stay: 1, poise: 1e9, onHit() { if (this.s === 'rec' && !this.tc) { this.tc = 1; n++; G.count[1] = n + ' / 5'; addFx('num', this.x, this.z, 42, { s: ['스쳤다', '좋아', '제법인데', '또', '……하'][Math.min(4, n - 1)], c: 'y' }); AU.ui('up'); prof('sword', 3); this.kx = -this.face * 3; return 'miss'; } if (this.s !== 'rec') this.tc = 0; this.kx = -this.face * 2; if (G.t - (this.ty || 0) > 500) { this.ty = G.t; addFx('num', this.x, this.z, 42, { s: pick(['느려', '아직', '급해']), c: 'd' }); } return 'miss'; } }]], goal: '젠을 다섯 번 스치세요', hint: '젠이 나뭇가지를 다 휘두른 직후를 노리세요.', bounds: [20, 300], bgm: 'train', tick: (dt, F) => { const p = G.player; p.hp = Math.max(p.hp, derive().hp * .2); if (F[0].s !== 'rec') F[0].tc = 0; }, win: () => n >= 5, reset: () => { n = 0; G.count[1] = '0 / 5'; } }); G.count = null; }
      { const z = A('zen'); z.ai = () => { }; z.goto = null; z.trail = false; z.fix = null; z.armed = false; z.set('stand'); } p_off(); facing('zen', 'ark'); facing('ark', 'zen'); AU.play('home');
      await talk([['zen', '……다섯 번.'], ['ark', '됐다! 봤지? 봤지?', 'happy'], ['zen', '봤어. 5년 전엔 발도 못 떼더니.', 'smile'], ['ark', '진짜로 맨날 했다니까.', 'smile'], ['zen', '그래. 이제 알겠다.', 'close']]); gainXp(20);
    },
    async () => {
      await stage('office', { hero: [112, 188], cast: [['zen', 'zen', 142, 180, { wpn: 'zen' }], ['officer', 'officer', 204, 160, { face: -1 }]], load: ['edmond'], music: 'academy' }); await caption('다음 날 아침, 왕립 아카데미아 행정실', 1900);
      await talk([['officer', '젠 님, 앉으시죠. 죄송하지만 장학금 심사는 이미 끝났습니다.'], ['zen', '장학금 때문에 온 거 아닙니다. 얘 등록금, 제가 내겠습니다.'], ['ark', '내 등록금을 왜 네가 내?', 'shock'], ['zen', '네가 못 내니까.'], async () => { AU.fx('door'); act('edmond', 'edmond', -20, 196, {}); await move('edmond', 80, 196, .8); facing('ark', 'edmond'); facing('zen', 'edmond'); }, '왕립 아카데미아의 이사장, 에드몬드였다.', ['edmond', '이 학생이 그 학생입니까? 상단베기 하나로 벨트하임가 도련님을 이겼다던데요.', 'smile'], ['ark', '나 아직 받는다고 안 했어. 그 큰돈을 어떻게 받아.', 'sad']]); facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['zen', '솔직히 네가 기사 될 거라고는 생각 안 했어. 지금도 잘 모르겠고.'], ['zen', '재능이 엄청난 것도 아니고, 몸이 좋은 것도 아니잖아.'], ['ark', '그만 좀 하면 안 돼?', 'angry'], ['zen', '근데 어디까지 가는지는 좀 보고 싶더라.', 'smile'], ['ark', '……나중에 돈 벌어서 갚아도 돼?'], ['zen', '대신 중간에 그만두지 마. 재능이 없네, 남들보다 느리네, 센 애가 많네.'], ['zen', '그런 핑계로 그만두면 가만 안 둬.'], ['ark', '그건 원래 안 할 건데.', 'smile'], ['zen', '그러니까 내주는 거야.'], ['edmond', '그럼 나머지 절차는 제가 처리하겠습니다. 환영합니다, 아크 레이든 군.', 'smile'], ['ark', '……감사합니다! 고마워, 젠!', 'happy']]); gainXp(30);
    }]
});
CHAPTERS.push({
  name: '동굴의 청룡', scenes: [
    async () => {
      await bridge('입학까지는 아직 네 달이 남아 있었다.', '마을에 합격 소식을 편지로 알린 아크는\n왕도에 남아 젠을 따라다니기로 마음먹었다.');
      wear('ark13', 'wood'); H.pot = Math.max(H.pot, 2); await stage('city', { hero: [380, 194], cast: [['zen', 'zen', 414, 186, { wpn: 'zen', face: -1 }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }]], music: 'city' });
      await talk([['ark', '입학할 때까지 나도 같이 다닐래.'], ['zen', '안 돼. 놀러 다니는 거 아니야. 일하러 가는 거지.'], ['ark', '짐도 들고 밥도 할게.'], ['zen', '밥할 줄은 알아?'], ['ark', '아니.'], ['zen', '그럼 더 안 되지.'], '아크는 사흘 내내 졸랐다.', ['zen', '……알았어. 대신 조건이 있어. 위험하다고 하면 바로 뒤로 빠져. 혼자 돌아다니지 말고.'], ['zen', '나 없을 때 싸움에 끼지 말고. 내 말 무조건 들어.'], ['ark', '응! 다 지킬게!', 'happy'], ['zen', '이번엔 북서쪽 산이야. 내일 나갈 거니까 필요한 것부터 사 와.']]); if (!qs('trip')) qStart('trip');
      const buy = (k, i, l) => async () => { if (qs('trip') === 1 && !H.q.trip.got.includes(i)) { await talk(l[0]); qAdd('trip', 1, i); } else await talk(l[1]); }, need = i => () => qs('trip') === 1 && !H.q.trip.got.includes(i) ? 'bang' : null;
      const kp = giver('drain', { ask: [['soldier', '거기 목검 든 꼬마. 뒷골목 쪽으로 가지 마라. 하수도에서 쥐 마물 나온다.'], ['ark', '쥐 마물이요? 제가 잡아 볼까요?'], ['soldier', '……네가? 뭐, 우리도 손이 모자라긴 한데.']], yes: [['soldier', '큰길 왼쪽 끝이 뒷골목이다. 안 되겠다 싶으면 바로 뛰어나와.']], wait: [['soldier', '큰길 왼쪽 끝이 뒷골목이다. 여섯 마리만 줄어도 살 만하겠는데.']], done: [['soldier', '진짜 다 잡았어? 목검으로?', 'shock'], ['ark', '기본만 제대로 하면 된댔거든요.', 'smile'], ['soldier', '누군지 몰라도 잘 가르쳤네. 자, 약값이다.', 'smile']], after: [['soldier', '덕분에 골목이 조용하다.', 'smile']] });
      await roam({ start: 'city', quests: ['drain', 'report'], story: { map: 'city', npc: 'zen', label: '젠에게 말을 건다', goal: '젠과 함께 떠나세요', todo: '여행 준비물을 산다', need: () => qs('trip') === 3, wait: [], ask: '젠과 함께 북서쪽 산으로 떠날까요?' }, maps: {
        city: { scene: 'city', name: '왕도 큰길', hero: [390, 194, 1], from: { rat: [40, 190, 1], gate: [760, 190, -1] }, music: 'city', cast: () => [['zen', 'zen', 424, 200, { wpn: 'zen', face: -1 }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['bk', 'doctor', 330, 154, { brain: BR.look(2600) }], ['keeper', 'keeper', 246, 152, { brain: BR.look(3200) }], ['g1', 'soldier', 96, 160, { brain: BR.look(3000) }], ['p1', 'villager', 640, 212, { face: -1, brain: BR.pass(.7) }], ['p2', 'noble', 520, 206, { face: 1, brain: BR.pass(.85) }]],
          npc: {
            zen: { mark: () => qs('trip') === 2 ? 'q_done' : qs('report') === 1 ? 'bang' : null, f: async () => { if (qs('report') === 1) { await talk([['ark', '젠, 남문 백부장 할아버지가 이거 전해 달래.'], ['zen', '……광산에서 사람이 또 없어졌다고? 우리 갈 산 근처잖아.'], ['zen', '잘 가져왔어. 어디부터 볼지 알겠다.', 'smile']]); qAdd('report'); qDone('report'); return; } if (qs('trip') === 1) return talk([['zen', '밧줄, 빵, 등불. 상인하고 빵집, 마도등 가게만 돌면 돼.']]); if (qs('trip') === 2) { await talk([['ark', '다 사 왔어!', 'happy'], ['zen', '빠뜨린 건 없네. 짐은 네가 드는 거다?', 'smile']]); qDone('trip'); return; } return 'next'; } },
            m1: { mark: need(0), f: buy('m', 0, [[['ark', '튼튼한 밧줄 하나 주세요.'], ['merchant', '산에 가니? 그럼 이거 가져가. 어른 셋이 매달려도 안 끊어져.', 'smile']], [['merchant', '남부 포도주 있어요! ……넌 몇 년 더 있다 오고.', 'smile']]]) },
            bk: { label: '빵집 아주머니에게 말을 건다', mark: need(1), f: buy('b', 1, [[['ark', '오래 두고 먹을 수 있는 빵 있어요?'], ['doctor', '말린 빵 있지. 한창 클 때니까 두 개 더 넣어 줄게.', 'smile', { name: '빵집 아주머니' }], ['ark', '감사합니다!', 'happy']], [['doctor', '조심해서 다녀와.', 'smile', { name: '빵집 아주머니' }]]]) },
            keeper: { mark: need(2), f: buy('k', 2, [[['ark', '들고 다니는 작은 마도등 하나 주세요.'], ['keeper', '어, 너 몇 년 전에 이게 마법이냐고 묻던 꼬마 아니냐?'], ['ark', '기억하세요?', 'shock'], ['keeper', '그렇게 좋아하는 손님이 흔하진 않거든. 싸게 줄게.', 'smile']], [['keeper', '밤에만 켜라. 마석 금방 닳는다.']]]) },
            g1: { mark: () => qMark('drain'), f: kp } }, spots: () => [{ x: 16, z: 190, label: '뒷골목 하수도로 간다', to: 'rat', lock: () => qs('drain') ? null : '쥐 마물이 나온다며 경비병이 길을 막고 있다.' }, { x: 786, z: 190, label: '남문으로 간다', to: 'gate' }] },
        rat: { scene: 'ratalley', name: '뒷골목 하수도', hero: [40, 190, 1], load: ['rat'], goal: '쥐 마물을 잡으세요', maxAtk: 2, music: 'sneak', obj: '왔던 길로 돌아가세요', foes: () => [['rat', 170, 160], ['rat', 210, 200], ['rat', 250, 176]], spots: () => [{ x: 18, z: 190, label: '큰길로 돌아간다', to: 'city' }, { x: 296, z: 190, label: '더 안쪽으로 들어간다', to: 'rat' }] },
        gate: { scene: 'gate', name: '왕도 남문', hero: [40, 190, 1], music: 'city', cast: () => [['veteran', 'veteran', 210, 172, { face: -1 }], ['s1', 'cartguard', 150, 156, {}], ['s2', 'soldier', 290, 156, { face: -1 }], ['t', 'merchant', 380, 196, { brain: BR.chat(), face: -1 }]], npc: { veteran: { mark: () => qMark('report'), f: giver('report', { ask: [['veteran', '그 증표…… 젠 님 거구나. 5년 전에 여기서 젠 님 부르던 꼬마, 너지?'], ['ark', '그때 그 할아버지!', 'shock'], ['veteran', '허허. 그날 뒤로 검문이 세져서, 끌려가던 애들을 여럿 찾았단다.', 'smile'], ['veteran', '근데 요새는 북서쪽 광산에서 어른들이 없어져. 이 보고서 좀 젠 님한테 전해 줄래?']], yes: [['ark', '네, 바로 갖다줄게요.']], wait: [['veteran', '젠 님은 큰길에 계실 거다.']], done: [], after: [['veteran', '젠 님한테 많이 배워라.', 'smile']] }) }, s1: { f: async () => talk([['soldier', '짐을 확인하겠습니다. ……네, 통과하세요.', 'n', { face: 'cartguard' }]]) } }, spots: () => [{ x: 16, z: 190, label: '큰길로 돌아간다', to: 'city' }] } } });
    },
    async () => {
      await bridge('그 뒤로도 두 사람은 왕도 근처의 마을과 숲,\n폐허를 오가며 의뢰를 해결했다.', '그리고 마침내, 광부들이 사라졌다는\n북서쪽 산맥에 도착했다.');
      wear('ark13', 'wood'); H.pot = Math.max(H.pot, 2); await stage('mountain', { hero: [50, 192], cast: [['zen', 'zen', 84, 186, { wpn: 'zen', face: -1 }]], music: 'cave' });
      await talk([['ark', '검은 왜 안 가르쳐 줘?'], ['zen', '안 죽는 것부터 배워야지.'], ['zen', '……쉿. 발자국이 너무 많아. 광부들 신발도 아니고.'], async () => { AU.play('battle'); }, ['bandit', '거기 둘. 짐 놓고 가.', 'angry']]); const z = A('zen'); z.gone = 1; G.actors = G.actors.filter(a => !a.gone); await load_('bandit', 'bandit2', 'club', 'zen');
      let al; await fight({ foes: [['bandit', 300, 176, { hp: 110, atk: 10 }], ['bandit', 330, 206, { hp: 110, atk: 10 }], ['bandit2', 360, 190, { hp: 190, atk: 14 }]], maxAtk: 1, goal: '젠의 뒤에서 버티세요', hint: '젠이 앞에서 싸워 줍니다. 무리하지 말고 뒤에서 버티세요.', at: [70, 190], bgm: 'battle', setup: () => { G.actors = G.actors.filter(a => a.id !== 'zen'); al = new Ally('zen', 110, 186, { id: 'zen', dmg: 17 }); G.actors.push(al); for (const f of G.foes) f.tgt = Math.random() < .7 ? al : null; al.hurtFrom = (e) => { e.stagger?.(700); AU.clang(); addFx('spark', al.x + al.face * 10, al.z, 16, { row: 1 }); return 'parry'; }; } });
      al.set('stand'); al.armed = false; AU.play('cave'); facing('ark', 'zen'); await talk([['ark', '방금 어떻게 한 거야? 한 번에 넘어뜨렸잖아.', 'happy'], ['zen', '봤으면 됐어. 잡혀 있는 사람들부터 풀어 주자.'], '사라진 광부들은 모두 산적에게 붙잡혀 있었다.\n젠은 그들을 마을로 돌려보냈다.', async () => { AU.fx('thud'); await wait(500); }, ['zen', '비 쏟아지네. 오늘 내려가긴 글렀다. 저기 동굴에서 자자.']]); gainXp(30);
    },
    async () => {
      G.boss = null; await stage('cave', { sit: ['zen'], hero: [160, 190], cast: [['zen', 'zen', 246, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: null }); pose('zen', 'sit'); pose('ark', 'down', 1); G.player.lamp = 0; await wait(900); await caption('한밤중', 1300); pose('ark', 'sit'); await wait(700); G.player.fixed = null; G.player.set('stand'); G.player.lamp = .7;
      await talk([['ark', '……화장실. 젠은 자네.', 'close'], ['ark', '멀리만 안 가면 괜찮겠지.']]); await explore({ goal: '동굴 안쪽을 살피세요', to: [462, 184] });
      await talk([['ark', '여기 괜찮다.'], async () => { AU.fx('land'); shake(2, 200); await wait(200); }, ['ark', '우왓!', 'shock']]); AU.fx('crash'); shake(3, 500); await fade(1, 160); await wait(900);
    },
    async () => {
      await stage('icecave', { hero: [30, 190], opt: { props: [['dragon', 470, 196]] }, music: 'cave' }); G.player.lamp = .5; pose('ark', 'down', 1); await wait(1000); G.player.fixed = null; G.player.set('stand');
      await talk([['ark', '……마석인가? 차가워.'], ['ark', '여기 어디지…….']]); await explore({ goal: '빛을 따라가세요', to: [300, 192] }); AU.play(null); G.cam.tx = 440; G.cam.sp = .0016; await wait(2200);
      await talk([['ark', '……용?', 'shock', { slow: 1 }], ['ark', '……죽은 건가?', 'shock', { slow: 1 }]]);
      for (let i = 0; i < 3; i++) { AU.fx('heart'); shake(1, 90); await wait(950 - i * 160); } const p = G.player; const orb = { x: 452, z: 190, y: 30 }; G.fx.push({ x: orb.x, z: 230, y: 0, t: 0, life: 4200, draw(g, cx) { const q = Math.min(1, this.t / 3600), x = 452 + (p.x - 452) * q * q, y = 160 - Math.sin(q * 3) * 26 + (p.z - 14 - 160) * q; g.fillStyle = '#78bce4'; const r = 2 + (G.t / 120 | 0) % 2; g.fillRect(Math.round(x - cx - r), Math.round(y - 1), r * 2 + 1, 3); g.fillRect(Math.round(x - cx - 1), Math.round(y - r), 3, r * 2 + 1); g.fillStyle = '#e8fafc'; g.fillRect(Math.round(x - cx - 1), Math.round(y - 1), 2, 2); } });
      cam(p, .002); await wait(1300); await talk([['ark', '잠깐, 오지 마!', 'shock']]); move('ark', p.x - 40, p.z, .9).then(() => { }, () => { }); await wait(1500);
      await talk([['ark', '젠!', 'shock']]); flash(120, '#b4e4f4'); AU.fx('dragon'); AU.fx('ice'); shake(3, 700); p.aura = 1; pose('ark', 'hurt', 1); await wait(500); pose('ark', 'down', 1); await wait(1200); await fade(1, 900); await caption('낮고 깊은, 아주 오래된 목소리가 들렸다.\n아크는 그 말을 알아들을 수 없었다.', 3400);
    },
    async () => {
      await stage('cave', { sit: ['zen'], hero: [160, 190], cast: [['zen', 'zen', 236, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: 'tension' }); pose('zen', 'sit'); await caption('눈을 떴을 때, 아크는 다시 모닥불 옆에 누워 있었다.', 2400); await talk([['ark', '……꿈?'], async () => { AU.tone(1319, .6, { type: 'sine', v: .05 }); G.player.aura = 1; await wait(1100); G.player.aura = 0; }, '오른손등에 푸른 용의 문양이 새겨져 있었다.', ['ark', '……젠.', 'shock'], async () => { A('zen').fixed = null; A('zen').set('stand'); AU.swing('blade'); }, ['zen', '왜?'], ['ark', '이것 좀 봐.'], async () => { await move('zen', 186, 190); }, ['zen', '혼자 돌아다니지 말라고 했잖아!', 'angry'], ['ark', '화장실 가려던 거였어!', 'angry'], ['zen', '드래곤이랑 엮여서 잘된 사람 없어. 다 아는 얘기야.'], ['zen', '사람들은 모르는 걸 무서워해. 고쳐 주겠다, 연구하겠다 하면서 달려들 거야.'], ['zen', '기사라고 다 믿지 마. 세니까 기사가 된 거지, 착해서 된 거 아니야.'], ['ark', '그럼 누구한테 말해야 돼?', 'sad'], ['zen', '남들 앞에서는 절대 쓰지 마. 뭐 이상하다 싶으면 나한테 먼저 말하고.'], ['ark', '……근데 좀 멋있긴 하다.', 'smile'], ['zen', '지금 그런 말이 나와?'], async () => { AU.play(null); await wait(700); }, ['zen', '이건 네 거야. 누가 뭐라고 하든, 넘겨주지 마.', 'n', { slow: 1 }]]); prof('dragon', 17); gainXp(26);
    }]
});
