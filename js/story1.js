'use strict';
// 제1부 나무검과 푸른 흔적 — 1장 ~ 6장
async function stage(id, o = {}) {
  const run = RUN; const spr = new Set([H.body, H.wpn, ...(H.body === 'ark8' ? ['stick'] : [])]); for (const c of o.cast || []) { spr.add(c[1]); if (c[4]?.wpn) spr.add(c[4].wpn); } for (const l of o.load || []) spr.add(l);
  await Promise.all([setScene(id, o.opt || {}), load_(...spr)]); chk(run); if (o.hero) hero(o.hero[0], o.hero[1], { face: o.face || 1, ...(o.h || {}) }); for (const c of o.cast || []) act(c[0], c[1], c[2], c[3], c[4] || {}); if (o.cam !== undefined) G.cam.tx = o.cam; snapCam(); G.hud = 0; if (o.music !== undefined) AU.play(o.music); for (const k of o.sit || []) A(k).sitDown(1); if (o.open !== 0) await fade(0, 550);
}
const calm = p => p.st === 'free' || (p.st !== 'charge' && p.fi >= 3);
const wear = (body, wpn) => { img(sheet(body)); H.body = body; if (wpn) H.wpn = wpn; G.player?.refresh(); };
CHAPTERS.push({
  name: '앞에 서는 사람', part: ['제1부', '나무검과 푸른 흔적'], scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('yard', { hero: [230, 186], face: 1, cast: [['lowen', 'lowen', 70, 176]], music: null, h: { armed: true } });
      await place('리엔 마을'); await caption('여섯 살 때, 마을을 지나던 기사를 보았다.\n위험한 순간, 그 기사는 누구보다 먼저 앞으로 나섰다.', 3600); await caption('아크는 그날부터 매일 목검을 잡았고,\n이제 여덟 살이 되었다.', 3200); AU.play('village');
      for (const n of ['하나…….', '둘…….', '셋……!']) { await swingShow('ark', 'heavy', { snd: 'wood', k: .8 }); await wait(160); if (n.includes('셋')) break; }
      await move('lowen', 178, 184, .8); facing('ark', 'lowen');
      await talk([['lowen', '아크.'], ['ark', '응?'], ['lowen', '기사가 그렇게 되고 싶니?'], ['ark', '응.', 'smile'], ['lowen', '왜?'], ['ark', '누가 위험할 때 앞에 나서 주는 사람. 나도 그런 사람이 되고 싶어.'], ['ark', '왕립 아카데미아에 들어가면 기사가 될 수 있대!', 'happy'], ['lowen', '왕도에 있는 학교 말이구나. 거긴 열세 살은 돼야 시험을 볼 수 있어.'], async () => { await mark('lowen', 'dots', 1100); }, ['lowen', '검은 팔로만 휘두르는 게 아니야.\n발이 먼저 나가고, 허리가 돌고, 팔은 마지막에 따라가는 거지.'], ['ark', '……어? 아빠 검 쓸 줄 알아?', 'shock'], ['lowen', '전쟁터에서 안 죽을 만큼만 배웠지.\n그래도 기초 정도는 가르쳐 줄 수 있어.', 'smile']]);
      learn('heavy'); learn('dodge'); await move('lowen', 150, 186); facing('lowen', 'ark'); const p = G.player;
      let moved = 0; await explore({ armed: true, goal: '아버지에게 기초를 배운다', hint: keyName('move') + ': 움직인다', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0 }, done: () => { if (inp.down.left || inp.down.right || inp.down.up || inp.down.down) moved += 16; return moved > 1100; } });
      await say('lowen', '좋아. 이제 한번 휘둘러 봐. 끊지 말고 세 번 이어서.'); endTalk();
      let c = 0, pr = ''; await explore({ armed: true, goal: '세 번 이어서 벤다', hint: keyName('atk') + ': 공격을 세 번 잇는다', btn: 'atk', perm: { heavy: 0, dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'atk3') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await say('lowen', '다음은 상단베기야. 검을 머리 위로 들었다가 그대로 내려쳐.'); endTalk();
      c = 0; await explore({ armed: true, goal: '상단베기를 두 번 한다', hint: keyName('heavy') + ': 상단베기', btn: 'heavy', perm: { dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'heavy') c++; pr = p.st; } return c >= 2 && calm(p); } });
      await say('lowen', '맞고 넘어지는 것보다 피하는 게 낫지. 옆으로 굴러 봐.'); endTalk();
      c = 0; await explore({ armed: true, goal: '몸을 피한다', hint: keyName('dodge') + ': 회피', btn: 'dodge', done: () => { if (p.st !== pr) { if (p.st === 'dodge') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await talk([['lowen', '정말로 왕립 아카데미아에 가고 싶으면, 매일 연습해야 한다.', 'smile'], ['ark', '응!', 'happy']]);
      prof('sword', 6); await caption('아크에게 첫 번째 검술 스승이 생긴 날이었다.', 2400);
    },
    async () => {
      await stage('yard', { hero: [226, 176], music: 'village', load: ['spark'], h: { armed: true } }); const p = G.player, oak = G.props.find(q => q.n === 'oak');
      await caption('아버지에게 기초를 배우고 며칠 뒤', 1800); await talk(['오늘 아크는 나무를 만 번 치기로 했다.', ['ark', '백 번은 매일 하고, 천 번도 해 봤으니까.'], ['ark', '만 번쯤 치면 훨씬 더 강해지겠지?', 'smile']]);
      let n = 0; const L = [[397, '삼백……구십칠.'], [2300, '이천……삼백…….'], [5120, '오천……백……스물…….'], [7001, '칠천……하나.']]; let li = 0; G.count = ['친 횟수', '0'];
      G.targets = [{ x: oak.x, z: oak.z + 2, hr: 13, zr: 14, ht: 60, mat: 'wood', showNum: 0, hurtBy(a, d, o) { n += o.hv ? 730 : 260 + (Math.random() * 60 | 0); if (li < L.length && n >= L[li][0]) { n = Math.max(n, L[li][0]); addFx('num', p.x, p.z, 44, { s: L[li][1], c: 'y', life: 1500 }); li++; } G.count[1] = Math.min(n, 9999).toLocaleString('en-US'); prof('sword', .8); train('END', .3); for (let i = 0; i < 2; i++) addFx('dust', oak.x - 12 + rnd(-4, 4), oak.z, 20); if (n > 5000) { G.scene.amb = 'dusk'; } } }];
      await explore({ armed: true, goal: '참나무를 친다', hint: keyName('atk') + ' 와 ' + keyName('heavy') + '로 나무를 친다', done: () => n >= 9990 && calm(p) }); G.count = null; G.targets = null;
      AU.play(null); G.scene.amb = 'dusk'; pose('ark', 'kneel'); await wait(900); zoom(2, p); await wait(700);
      await talk([['ark', '나도 언젠가는…….', 'close'], ['ark', '꼭…….'], ['ark', '기사가 될 거야.', 'smile']]); await caption('정말 만 번을 채웠는지는 아무도 모른다.\n커다란 참나무에는 작은 흠집 하나가 남았다.', 3600); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '왕도의 빛', scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('village', { hero: [330, 188], cast: [['lowen', 'lowen', 366, 182, { face: -1 }], ['maria', 'maria', 404, 178, { face: -1 }], ['rina', 'rina', 390, 194, { face: -1 }], ['v1', 'villager', 150, 170, { brain: BR.pace(110, 200, .4) }]], opt: { props: [['cart', 470, 184]] }, music: 'village' });
      await talk([['lowen', '아크, 며칠 뒤에 왕도에 다녀와야겠다.'], ['ark', '왕도? 진짜 왕도?', 'shock'], ['lowen', '왕도가 두 개라도 있니? 추수한 곡식도 팔고, 군대에 있을 때 친구한테 전해 줄 물건도 있거든.', 'smile'], ['ark', '왕도면 기사들도 있겠네? 왕립 아카데미아도 있고!', 'happy'], ['rina', '오빠만 가? 나도 갈래!', 'angry'], ['maria', '그럼 이번엔 다 같이 가요. 아이들도 한 번쯤은 봐야죠.', 'smile'], ['ark', '우와! 몇 밤 자면 가?', 'happy']]);
      await bridge('그날 밤, 아크는 설레서 거의 잠을 이루지 못했다.', '가족을 태운 마차는 흙길을 며칠이나 달렸다.\n그리고 언덕을 하나 넘자, 거대한 성벽이 나타났다.');
    },
    async () => {
      wear('ark8', 'wood'); const w = (s, x, z, f, sp) => [null, s, x, z, { face: f, brain: BR.pass(sp) }];
      await stage('city', { hero: [40, 190], cast: [['lowen', 'lowen', 64, 182], ['maria', 'maria', 22, 198], ['rina', 'rina', 12, 188], ['mage', 'mage', 372, 160, { face: -1 }], ['keeper', 'smith', 246, 152, { brain: BR.look(3200) }], ['dwarf', 'dwarf', 620, 154, { brain: BR.pace(590, 640, .5, 900) }], ['kid1', 'ellie', 350, 176, { brain: BR.play(358, 22) }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }], w('villager', 700, 214, -1), w('villagerf', 300, 222, 1, .6), w('noble', 500, 206, -1, .9)], music: 'city' });
      await caption('왕도, 레온하르트', 1800);
      await talk([['ark', '우와……. 여기가 왕도야?', 'shock'], ['lowen', '그래.'], ['ark', '아빠! 저건 뭐야?', 'happy'], ['lowen', '분수야.'], ['ark', '분수가 저렇게 커?'], ['lowen', '왕도잖아.'], ['ark', '저 사람 갑옷 입었다! 저 사람도! 저기는 뭐야? 저건?', 'happy'], ['lowen', '숨 좀 쉬면서 물어봐라.'], '아버지가 상인과 이야기하는 사이, 아크는 혼자 구경에 나섰다.']); for (const k of ['lowen', 'maria', 'rina']) A(k).gone = 1;
      const nf = { noface: 1, name: '아이' }, once = (k, first, id, t) => { const g = giver(id, t); return async x => { if (!H.know['m_' + k]) { H.know['m_' + k] = 1; await talk(first); } await g(x); }; };
      await roam({ start: 'city', quests: ['doll', 'lamp'], story: { map: 'city', spot: [772, 186], label: '골목 쪽으로 더 가 본다', goal: '왕도를 구경한다' }, maps: { city: { scene: 'city', name: '왕도 큰길', hero: [60, 190, 1], music: 'city', cast: () => [['mage', 'mage', 372, 160, { face: -1 }], ['keeper', 'smith', 246, 152, { brain: BR.look(3200) }], ['dwarf', 'dwarf', 620, 154, { brain: BR.pace(590, 640, .5, 900) }], ['kid1', 'ellie', 470, 200, { face: -1 }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }], w('villager', 700, 214, -1), w('villagerf', 300, 222, 1, .6), w('noble', 500, 210, -1, .9)],
        npc: {
          kid1: { label: '우는 아이에게 말을 건다', mark: () => qMark('doll'), f: giver('doll', { ask: [['child', '흑……. 내 인형…….', 'n', nf], ['ark', '왜 울어? 인형 잃어버렸어?'], ['child', '뛰어놀다가 떨어뜨렸는데 못 찾겠어…….', 'n', nf]], yes: [['ark', '울지 마. 내가 찾아올게!', 'smile'], ['child', '분수랑 과일 파는 데 근처에서 놀았어.', 'n', nf]], no: [['ark', '미안, 조금 이따가 다시 올게.', 'sad']], wait: [['child', '빨간 모자를 쓴 인형이야…….', 'n', nf]], done: [['ark', '이거 맞지?', 'smile'], ['child', '맞아! 고마워, 오빠! 오빠 기사님 같다!', 'n', nf], ['ark', '……헤헤. 아직은 아니야.', 'happy']], after: [['child', '이제 꼭 안고 다닐 거야!', 'n', nf]] }) },
          keeper: { mark: () => qMark('lamp'), f: once('k', [['keeper', '꼬마야, 비싼 거니까 만지면 안 된다.', 'n'], ['ark', '이게 뭐예요?'], ['keeper', '마도등이라고, 마석으로 불을 켜는 등이야.'], ['ark', '그럼 마법이에요?', 'shock'], ['keeper', '비슷한 거지.']], 'lamp', { ask: [['keeper', '그렇게 궁금하면 심부름 하나 해 볼래? 저쪽 대장간 앞에 있는 드워프한테 이 받침만 전해 주면 돼.']], yes: [['ark', '네! 금방 갔다 올게요!', 'happy']], wait: [['keeper', '오른쪽 길로 쭉 가면 망치를 멘 드워프가 있을 거야.']], done: [['keeper', '벌써 다녀왔어? 다리가 빠르구나.', 'smile'], ['keeper', '자, 켜지는 걸 보여 주마. 이 작은 돌이 불을 품고 있는 거야.'], ['ark', '우와…….', 'shock']], after: [['keeper', '또 놀러 오너라.', 'smile']] }) },
          dwarf: { mark: () => qs('lamp') === 1 ? 'bang' : null, f: async () => { if (qs('lamp') === 1) { await talk([['ark', '저기, 마도등 가게 아저씨가 이거 전해 달래요.'], '드워프는 받침을 이리저리 돌려 보더니 고개를 끄덕였다.', ['ark', '진짜 드워프다…….', 'shock']]); qAdd('lamp'); } else await talk([['ark', '저 사람, 드워프인가?'], '커다란 망치를 멘 키 작은 남자가 쇠를 고르고 있다.']); } },
          mage: { f: async () => talk(['남자가 손짓하자 물방울들이 빙글빙글 돌더니, 작은 새가 되어 날아올랐다.', ['ark', '마법이다…….', 'shock']]) }, m1: { f: async () => talk([['merchant', '남부 포도주 있어요! 세 병에 은화 하나!', 'smile'], ['ark', '……아빠한테 하나 사 달라고 할걸.', 'sad'], '아크의 주머니에는 동전 한 닢 없었다.']) }
        }, spots: () => qs('doll') === 1 ? [{ x: 336, z: 176, kind: 'see', label: '노점 밑을 들여다본다', f: () => talk(['과일 상자뿐이다.']) }, item('doll', 0, 'doll', 648, 172, '인형을 줍는다', [['ark', '찾았다! 통 뒤에 굴러가 있었네.', 'happy']]), { x: 392, z: 196, kind: 'see', label: '분수 주변을 살핀다', f: () => talk(['물방울만 튄다. 인형은 없다.', ['ark', '더 오른쪽으로 굴러갔나?']]) }] : [] } } });
      await bridge('구경에 정신이 팔린 사이, 해가 기울기 시작했다.', '돌아가려고 접어든 길은 처음 보는 좁은 골목이었다.');
    },
    async () => {
      await stage('alley', { hero: [30, 188], cast: [['thug', 'thug', -30, 184], ['thug2', 'thug2', -46, 200, { wpn: 'dagger', noBack: 1 }]], music: 'tension', load: ['zen'] });
      await move('ark', 170, 188, .8); await talk([['ark', '……어? 아까 이 길이 아니었나?', 'sad']]); facing('ark', -1); await move('thug', 96, 186, .8); move('thug2', 74, 198, .8);
      await talk([['thug', '꼬마야, 혼자 왔니?'], ['ark', '네.'], ['thug', '길을 잃었나 보네. 아저씨가 아빠한테 데려다줄까?'], ['ark', '괜찮아요. 혼자 갈 수 있어요.'], async () => { await move('thug', 156, 188, 1.6); AU.fx('land'); }, ['ark', '이거 놔!', 'angry'], ['thug', '이 꼬맹이가!', 'angry']]);
      const p = G.player; let t = 0; A('thug').gone = A('thug2').gone = 1; G.actors = G.actors.filter(a => !a.gone);
      await fight({ foes: [['bandit', 110, 186, { spr: 'thug', wpn: 'none', hp: 999, atk: 7, spd: .95, reach: 17, cd: 900, wind: 480, bar: 0, id: 'thug', xp: 0, mv: 'point', onHit: () => 'miss' }], ['bandit', 60, 200, { spr: 'thug2', wpn: 'none', hp: 999, atk: 6, spd: 1.05, reach: 17, cd: 1200, wind: 460, bar: 0, id: 'thug2', xp: 0, mv: 'point', onHit: () => 'miss' }]], maxAtk: 1, goal: '붙잡히지 않게 피한다', hint: keyName('dodge') + ': 회피', btn: 'dodge', perm: { heavy: 0, jump: 0 }, at: [190, 186], bgm: 'tension', setup: () => { p.armed = false; }, tick: () => { p.armed = false; }, win: (f, q) => q > 14500 });
      for (const f of G.foes) { f.goto = null; f.fix = null; f.trail = false; } G.stopAI = true; p.posed = 1; const a = A('thug'); await move('thug', p.x - 14, p.z, 2); facing('ark', 'thug'); AU.play(null); await talk([['ark', '아빠!', 'shock']]);
      flash(60); AU.fx('dodge'); const zx = clamp(p.x + 18, 60, 290); act('zen', 'zen', zx, p.z + 2, { wpn: 'zen', face: -1 }); shake(1, 120); await wait(900);
      await talk([['thug', '넌 뭐야? 저리 안 꺼져?', 'angry'], async () => { pose('zen', 'point'); AU.tone(1900, .3, { type: 'sine', v: .06 }); await wait(700); }, ['thug2', '야, 야……. 저, 저거…….', 'shock'], ['zen', '그 손 놔.'], async () => { await move('thug', a.x - 16, a.z, 1.2); }, ['zen', '당장 꺼져.'], ['thug', '죄, 죄송합니다! 몰라봤습니다!', 'shock']]);
      pose('zen', 'stand'); move('thug2', -40, 200, 2.2); await move('thug', -40, 190, 2.2); AU.play('village'); facing('ark', 'zen'); await wait(400);
      await talk([['zen', '다친 데는?'], ['ark', '없어. 근데 너 진짜 빠르다!'], ['zen', '……너?'], ['zen', '방금 내가 보여 준 게 뭔지 몰라?'], ['ark', '예쁜 배지?'], ['zen', '……그래. 배지 맞아.', 'smile'], ['ark', '나도 기사 될 거야. 매일 목검도 휘두르고, 얼마 전엔 나무를 만 번이나 쳤어!', 'happy'], ['zen', '왜 그렇게까지 하면서 기사가 되고 싶은데?'], ['ark', '그냥, 되고 싶으니까. 검 연습하는 것도 재밌고.', 'smile'], async () => { await wait(700); }, ['zen', '재밌는 녀석이네.', 'smile'], async () => { AU.ui('got'); give('token'); toast('젠의 증표', 'y'); await wait(700); }, ['zen', '내 증표야. 또 곤란한 일이 생기면 경비대에 보여 줘.'], ['ark', '넌 이름이 뭐야?'], ['zen', '젠.'], ['ark', '난 아크야. 젠, 다음에 만나면 검 가르쳐 줘!', 'smile'], ['zen', '싫어.'], ['ark', '왜!', 'angry'], ['zen', '바쁘거든. ……큰길까지는 데려다줄 테니까 따라와.']]);
      await move('zen', 340, 180, .9); await talk([['ark', '……진짜 기사 같다.', 'smile']]); gainXp(20); await bridge('젠 덕분에 아크는 무사히 가족을 다시 만났다.', '이틀 뒤, 볼일을 마친 가족은 마을로 돌아가려고 남문으로 향했다.');
    },
    async () => {
      await stage('gate', { hero: [92, 190], cam: 160, cast: [['lowen', 'lowen', 70, 180], ['rina', 'rina', 50, 192], ['zen', 'zen', 206, 184, { wpn: 'zen' }], ['captain', 'captain', 250, 184, { face: -1, wpn: 'iron' }], ['veteran', 'veteran', 198, 164, { face: 1 }], ['s1', 'soldier', 282, 168, { face: -1 }], ['s2', 'soldier', 296, 184, { face: -1 }], ['s3', 'soldier', 284, 204, { face: -1 }]], music: 'tension' }); await place('왕도 남문');
      await talk([['rina', '오빠, 저기 군인 아저씨들 싸워.'], ['ark', '어? 저 사람…… 젠이다!', 'shock']]); await talk([['captain', '백부장 주제에 지휘관 명령에 토를 달길래, 분수를 알라고 했을 뿐이다.', 'angry'], ['zen', '‘평민 주제에’라는 말도 하셨죠.'], ['captain', '난 이 성문을 맡은 중대장이다. 내 부대 일에 자네가 끼어들 권한은 없을 텐데.'], ['zen', '저분은 북부 전선에서 삼십 년을 싸우셨습니다. 당신이 검 쥐는 법도 모를 때부터요.'], ['captain', '나는 칼데론 남작가의 장남이다!', 'angry'], ['zen', '그래서요?'], async () => { await mark('s2', 'sweat', 900); }, ['zen', '아까 어떤 건의를 하셨습니까?'], ['veteran', '요즘 아이들이 자꾸 사라져서, 검문을 강화해야 한다고 말씀드렸습니다.'], ['captain', '확실한 증거도 없는데 상단을 전부 뒤질 수는 없잖나.'], async () => { AU.play(null); await wait(800); }, ['zen', '그저께도 뒷골목에서 아이 하나가 끌려갈 뻔했습니다. 제가 직접 봤습니다.', 'angry'], ['ark', '(……내 얘기다.)', 'shock'], ['zen', '당신이 그렇게 미루는 동안 아이들이 팔려 갈 수도 있습니다!', 'angry'], ['zen', '지휘관이면, 병사들이 믿고 따를 수 있게 행동하십시오.'], async () => { await mark('captain', 'dots', 1300); }, ['captain', '……오늘부터 동문과 남문의 검문을 강화한다.']]);
      for (const k of ['s1', 's2', 's3']) move(k, 500, A(k).z, 1.1); await move('captain', 500, 184, 1.2); move('veteran', 500, 170, .7); AU.play('village'); cam(92); facing('ark', 1);
      await talk([['ark', '젠!', 'happy'], async () => { await move('zen', 122, 188, 1); }, ['zen', '……또 너냐.'], ['ark', '너 견습기사였어? 그거 엄청 높은 거야?'], ['zen', '그것도 모르고 그렇게 말을 놨냐.', 'smile'], ['ark', '나 다음에 왕도 오면 진짜로 검 가르쳐 줘!', 'smile'], ['zen', '아버지한테 배워.'], ['zen', '열세 살까지 검을 놓지 않으면, 그때 생각해 볼게.']]);
      await move('zen', 200, 180, .9); await caption('기사가 되기 전에 견습기사라는 길이 있었다.\n여덟 살 아크에게 새로운 목표가 생겼다.', 3000); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '많이 말고 제대로', scenes: [
    async () => {
      await bridge('왕도에서 돌아온 지 두 달이 지났다.', '‘열세 살까지 검을 놓지 않으면, 그때 생각해 볼게.’\n아크에게 젠의 그 말은 약속이나 다름없었다.');
      wear('ark8', 'wood'); await stage('yard', { hero: [250, 182], cast: [['zen', 'zen', -20, 186, { wpn: 'zen' }]], music: 'village', h: { armed: true } });
      await swingShow('ark', 'heavy', { snd: 'wood' }); await move('zen', 180, 188, .9); facing('ark', 'zen');
      await talk([['ark', '젠! 진짜 젠이잖아!', 'happy'], ['zen', '지나가던 길이야.'], ['ark', '왕도에서 여기까지?'], ['zen', '왕도에서 너를 끌고 가려던 놈들 있지? 그 패거리가 이 근처로 도망쳤거든. 그걸 쫓고 있어.'], ['zen', '네 검이나 한번 보자.'], async () => { facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen'); await wait(500); }, ['zen', '엉망이네.'], ['ark', '……잘한 거 하나도 없어?', 'shock'], ['zen', '하나도 없어. 왜, 실망했어? 그만둘래?'], ['ark', '아니. 못하면 다시 하면 되잖아.'], async () => { await mark('zen', 'dots', 900); }, ['zen', '이 근처에 일주일쯤 있을 거야. 그동안 가르쳐 줄게.'], ['zen', '나무 만 번 치기 같은 건 이제 하지 마. 틀린 자세를 만 번 연습하면, 그 틀린 자세가 몸에 배는 거야.'], ['zen', '많이 하지 말고, 제대로 해.', 'n', { slow: 1 }]]);
      AU.play('train'); const p = G.player, z = A('zen'); await move('zen', 208, 184); facing('zen', 1); await move('ark', 262, 186); facing('ark', -1);
      // 첫째 날: 서기
      await talk([['zen', '서는 것부터 배우자. 내가 됐다고 할 때까지 가만히 서 있어.'], ['ark', '검은 언제 휘둘러?'], ['zen', '똑바로 설 수 있게 되면.']]);
      for (let ok = 0; !ok;) { let t = 0, mv = 0; G.count = ['버틴 시간', '0']; await explore({ armed: true, goal: '움직이지 않고 선다', hint: '아무것도 누르지 않는다', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0, skill: 0 }, done: () => { t += 16.7; if (t > 400 && (p.st !== 'free' || p.anim === 'run')) mv = 1; G.count[1] = (t / 1000 | 0) + ' / 6'; return mv || t > 6300; }, keep: v => v === undefined ? mv : (mv = v) }); G.count = null; if (mv) { await talk([['zen', '움직였어. 다시.'], ['ark', '으…….', 'sad']]); p.x = 262; p.z = 186; facing('ark', -1); } else ok = 1; }
      await caption('그날은 거의 하루 종일 서 있기만 했다.', 2000);
      // 내려베기: 타이밍
      await talk([['zen', '힘으로 내리찍지 마. 어깨에 힘을 빼고, 검이 제일 높이 올라갔을 때 내려.']]);
      let good = 0, tot = 0; G.count = ['정확한 내려베기', '0 / 5']; 
      G.onRelease = ft => { const v = clamp(ft / 900, 0, 1); const ok = v > .69 && v < .85; tot++; if (ok) { good++; prof('sword', 2); addFx('num', p.x, p.z, 44, { s: '좋아', c: 'y' }); AU.ui('up'); } else addFx('num', p.x, p.z, 44, { s: v <= .69 ? '빨라' : '늦었어', c: 'd' }); G.count[1] = good + ' / 5'; };
      await explore({ armed: true, goal: '금색 자리에서 놓는다', hint: keyName('heavy') + ': 누르고 있다가 놓는다', btn: 'heavy', perm: { dodge: 0, jump: 0 }, tick: () => { G.gauge = p.st === 'charge' ? { v: clamp(p.ft / 900, 0, 1) } : null; p.sp = Math.max(p.sp, 40); }, done: () => good >= 5 && calm(p) }); G.onRelease = null; G.gauge = null; G.count = null;
      await talk([['zen', '대충 천 번 하는 것보다 정확하게 백 번 하는 게 나아.']]);
      // 막기
      learn('guard'); await move('zen', p.x < 210 ? p.x + 44 : p.x - 44, p.z, 1.2); facing('zen', 'ark');
      await talk([['zen', '이번엔 막아 봐. 검만 보지 말고 상대를 봐.'], ['zen', '어디로 움직일지는 발을 보면 제일 먼저 알 수 있어.']]);
      let bl = 0; z.gone = 1; G.count = ['막거나 피한 횟수', '0 / 5'];
      await fight({ foes: [['duel', z.x, p.z, { id: 'zen', spr: 'zen', wpn: 'stick', hp: 999, atk: 5, spd: 1.2, reach: 25, cd: 900, wind: 560, act: 120, rec: 500, combo: null, mv: 'atk1', guard: 0, bar: 0, xp: 0, slashC: 'wood', wlen: 11, light: 1, stay: 1, onHit: (q) => { const f = A('zen'); if (f.s === 'stag') { addFx('num', f.x, f.z, 42, { s: '흥.', c: 'd' }); return 'block'; } f.kx = -f.face * 2.4; addFx('num', f.x, f.z, 42, { s: '느려', c: 'd' }); return 'miss'; } }]], goal: '젠의 나뭇가지를 막는다', hint: keyName('guard') + ': 방어', btn: 'guard', bgm: 'train', setup: () => { const f = () => { bl++; G.count[1] = bl + ' / 5'; }; G.onGuard = f; G.onParry = f; G.onEvade = f; }, win: () => bl >= 5, reset: () => { bl = 0; G.count[1] = '0 / 5'; } });
      G.count = null; const zf = A('zen'); zf.goto = null; zf.set('stand'); zf.armed = false; zf.fix = null; facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['ark', '막았다!', 'happy'], ['zen', '한 번 막았다고 끝난 줄 알아?', 'smile'], ['ark', '젠은 별로 안 움직이는 것 같은데, 왜 한 번도 못 맞히지?'], ['zen', '네가 내 검만 보고 있으니까.']]); gainXp(26);
    },
    async () => {
      await stage('yard', { hero: [244, 186], cast: [['zen', 'zen', 202, 184, { wpn: 'zen' }]], music: 'village', h: { armed: true } }); facing('ark', 'zen');
      await caption('일곱째 날', 1400); facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen');
      await talk([['zen', '이제 됐어.'], ['ark', '나 잘했어?', 'smile'], ['zen', '아니. 이제 겨우 시작할 준비가 된 거야.'], ['zen', '손에서 피가 날 때까지 휘두르는 게 노력은 아니야. 몸이 망가지면 기사는커녕 검도 못 잡아.'], ['zen', '남는 시간엔 공부해. 글도 제대로 못 읽는다며.'], ['ark', '벌써 가?', 'sad'], ['zen', '할 일이 있어. 다음에 봤을 때 자세가 다시 엉망이면, 그땐 안 가르쳐 준다.'], ['ark', '다음에 만나면 깜짝 놀랄걸! 아카데미아에도 꼭 들어갈 거야!', 'happy']]);
      await move('zen', -30, 184, .85); await wait(500); AU.play(null); await talk([['ark', '많이 말고, 제대로.', 'n', { slow: 1 }]]); await fade(1, 700);
      // 다섯 해
      for (const [b, a, t] of [['ark8', '#b8d0f0', '비가 오는 날에는 헛간에서 연습했다.'], ['ark8', '#e8f0ff', '눈이 오는 겨울에도 하루에 백 번, 정확하게 휘둘렀다.']]) { wear(b, 'wood'); G.player.armed = true; G.player.fixed = null; G.scene.amb = a; G.scene.snow = a === '#e8f0ff'; for (const q of G.props) q.z = q.z; if (b === 'ark13') AU.play('academy'); await fade(0, 500); await swingShow('ark', 'heavy', { snd: 'wood' }); await caption(t, 2100); await fade(1, 400); }
      gainXp(200); prof('sword', 40);
    }]
});
CHAPTERS.push({
  name: '2471번', scenes: [
    async () => {
      await bridge('입학시험까지 열흘.\n리엔 마을에서 왕도까지는 마차로도 며칠이 걸린다.', '온 가족이 함께 갈 만큼의 돈은 없었다.\n이번에는 아크 혼자 떠나야 한다.');
      wear('ark13', 'wood'); await stage('village', { hero: [380, 186], cast: [['maria', 'maria', 344, 180], ['rina', 'rina', 330, 194], ['lowen', 'lowen', 566, 180, { face: -1 }], ['v1', 'villager', 150, 170, { brain: BR.pace(110, 200, .4) }], ['v2', 'villagerf', 470, 166, { brain: BR.look() }], ['v3', 'villager', 60, 206, { brain: BR.sweep() }]], opt: { props: [['cart', 604, 184]] }, music: 'village' }); facing('ark', 'maria');
      await talk([['maria', '모르는 사람이 주는 거 먹지 말고, 골목길에 혼자 들어가지 말고.'], ['ark', '엄마, 그건 여덟 살 때 얘기잖아.'], ['maria', '지금도 겨우 열세 살이야. 왕도 애들이 옷 가지고 뭐라고 해도 신경 쓰지 말고.', 'smile'], async () => { give('bread'); }, ['maria', '이것도 가져가.'], '나무를 깎아 만든 작은 펜던트였다.\n아크가 어릴 때부터 집 안에 걸려 있던 것이었다.', ['ark', '엄마 거잖아.'], ['maria', '이제 네가 가져. 그냥, 그러고 싶어서.', 'smile'], ['rina', '떨어지면 놀릴 거야.'], ['ark', '응원부터 해 줘야 하는 거 아니야?'], ['rina', '……그래도 진짜 붙었으면 좋겠어.', 'smile']]);
      await explore({ goal: '마을 입구의 마차로 간다', to: [548, 184], talk: { v2: async () => talk([['oldwoman', '왕도에 간다며? 몸조심해서 다녀와.', 'smile', { name: '마을 아주머니', face: 'woman' }]]) } }); facing('ark', 'lowen');
      await talk([['lowen', '받아라. 비상금이다.'], ['ark', '아빠도 돈 없잖아.'], ['lowen', '……애가 못 하는 말이 없네. 넣어 둬.', 'close'], ['lowen', '그리고, 떨어져도 괜찮다.'], ['ark', '시험 보러 가는데 왜 그런 말을 해?'], ['lowen', '네가 떨어진다고 실망할 사람은 우리 집에 없다는 얘기야.'], ['lowen', '넌 할 만큼 했어. 결과가 어떻든 집으로 돌아와.', 'smile'], ['ark', '……응. 다녀오겠습니다!', 'smile']]); await bridge('며칠 뒤, 아크는 5년 만에 다시 왕도에 도착했다.', '여덟 살 때는 담장 밖에서 구경만 했던 아카데미아.\n이번에는 지원자로 그 문 앞에 섰다.');
    },
    async () => {
      const st = (x, z, f, s = 'student', b) => [null, s, x, z, { face: f, brain: b || BR.chat() }];
      await stage('acad', { hero: [40, 196], cast: [['clerk', 'villagerf', 236, 158], ['erian', 'erian', 200, 188, { face: 1 }], ['maid', 'villagerf', 178, 178, { face: 1 }], ['n1', 'noble', 330, 172, { face: -1, brain: BR.chat() }], ['n2', 'studentg', 352, 178, { face: -1, brain: BR.look() }], st(400, 206, -1, 'noble', BR.pace(380, 450, .5)), st(110, 172, 1, 'villager', BR.look())], opt: { props: [['desk', 236, 164], ['carr', 420, 160], ['carr', 76, 158]] }, music: 'academy' });
      await caption('아르벨 왕립 아카데미아 — 입학시험 접수처', 2200); await explore({ goal: '접수처로 간다', to: [176, 194] }); facing('erian', 'ark');
      await talk([['nobleboy', '너도 시험 보러 왔어?'], ['ark', '응.'], ['nobleboy', '요즘은 평민도 많이 받나 보네. 목검을 들고 왔잖아.'], async () => { await mark('ark', 'dots', 800); await move('erian', 300, 200, 1); await move('ark', 222, 182); facing('ark', 'clerk'); }, ['clerk', '정식으로 검을 배운 적은 있니?'], ['ark', '제대로 배운 건 일주일이에요. 그 뒤로 5년 동안은 혼자 연습했습니다.'], ['clerk', '일주일? 누구한테 배웠는데?'], ['ark', '젠이요. 성은…… 아르카디스였던 것 같아요.'], async () => { AU.play(null); await wait(700); }, ['clerk', '견습기사 젠 아르카디스 님 말이니?', 'shock'], ['nobleboy', '견습기사가 뭐 하러 시골 평민을 가르쳐?'], ['ark', '그냥 와서 가르쳐 줬어.'], async () => { AU.play('academy'); give('badge'); AU.ui('got'); toast('지원번호 2471번', 'y'); }, ['clerk', '지원번호 2471번. 실기시험 무기는 여기서 빌려줄 거야.']]); await fade(1, 500);
      await caption('사흘 뒤, 시험이 시작됐다.', 1900); await caption('필기시험은 간신히 통과했다. 1차 합격자 중 꼴찌였다.', 2300); await caption('신체 능력은 평균, 마나 적성은 하위권이었다.', 2200); await caption('이제 믿을 건 검술뿐이었다.', 2200);
    },
    async () => {
      wear('ark13', 'iron'); await stage('train', { hero: [200, 188], cast: [['hermann', 'hermann', 320, 160], ['ex', 'examiner', 260, 158], ['s1', 'student', 90, 160, { wpn: 'iron', brain: BR.spar(0, 1) }], ['s2', 'fighter', 120, 160, { wpn: 'iron', face: -1, brain: BR.spar(0, 0) }], ['s3', 'studentg', 440, 162, { face: -1, brain: BR.look() }], ['s4', 'noble', 468, 164, { face: -1, brain: BR.chat() }], ['s5', 'student', 560, 170, { wpn: 'iron', brain: BR.drill(1700) }]], load: ['erian'], music: 'academy' }); await place('입학시험 마지막 날 — 실기 시험장');
      act('erian', 'erian', 300, 188, { wpn: 'iron', face: -1 });
      await talk([['examiner', '마지막은 실전 대응 평가다. 두 명씩 짝을 지어 대련한다.'], ['erian', '시골에서 5년 동안 혼자 연습했다며? 어느 정도인지 한번 보자.'], async () => { AU.play(null); await wait(500); }, ['hermann', '시작!']]);
      A('erian').gone = 1; let won = 0, stg = 0; const p = G.player;
      await fight({ boss: '에리안 벨트하임', foes: [['duel', 300, 188, { id: 'erian', spr: 'erian', wpn: 'iron', hp: 100, atk: 12, spd: 1.35, reach: 30, wind: 400, act: 130, rec: 950, cd: 900, combo: ['atk1', 'atk2'], guard: 0, bar: 0, xp: 40, poise: 999, onHit(q, d, o) { const open = this.s === 'rec' || this.s === 'stag'; if (open && o.hv) { won = 1; return; } if (open) { addFx('num', this.x, this.z, 42, { s: '얕아', c: 'd' }); this.hp = Math.max(40, this.hp - 6); return 'block'; } return 'block'; } }]], goal: '두 번째 베기까지 피하고 상단베기', hint: '검이 아니라 발을 본다. 중심이 쏠리는 순간 ' + keyName('heavy'), at: [200, 188], bounds: [110, 430], music: 'battle', setup: () => AU.play('battle'), win: () => won });
      AU.play(null); const e = A('erian') || G.foes[0]; e.hp = 0; e.keep = 1; e.goto = null; e.s = 'x'; e.ai = () => { }; e.trail = false; e.set('kneel'); e.fix = null; G.slow = .4; shake(3, 200); await wait(700); G.slow = 1;
      await talk([['hermann', '그만!'], async () => { await wait(900); }, ['erian', '……방금 그거 뭐야? 무슨 기술이야?', 'shock'], ['ark', '상단베기인데.'], ['erian', '그건 나도 알아! 그 전에 뭘 한 거냐고!', 'angry'], ['ark', '그냥 배운 대로 움직였어.'], async () => { AU.play('academy'); await cam(A('hermann')); }, ['examiner', '운이 좋았던 걸까요?'], ['hermann', '아니. 저 애는 자기가 할 수 있는 것만 정확하게 했어.'], ['hermann', '실전에서 두 번째 기회가 있을 것 같나?']]); camFree();
      await caption('그 한 번의 베기에는\n5년 동안 하루도 거르지 않은 시간이 담겨 있었다.', 3200); prof('sword', 14);
    }]
});
CHAPTERS.push({
  name: '입학의 값', scenes: [
    async () => {
      await bridge('시험이 끝나고 며칠 뒤, 합격자 명단이 붙었다.', '2471번, 아크 레이든.\n이름이 있었다. 정말로 있었다.');
      wear('ark13', 'wood'); await stage('office', { hero: [150, 186], cast: [['clerkm', 'villagerf', 200, 160, { face: -1 }]], music: 'academy' }); await place('합격자 안내소');
      await talk([['clerkm', '무예과정 합격이네. 입학 등록은 다음 달 3일까지야.'], ['ark', '네!', 'happy'], ['clerkm', '그리고 이건 입학금이랑 1학기 수업료.'], async () => { AU.play(null); await mark('ark', 'dots', 1200); }, ['ark', '……혹시 조금씩 나눠서 내면 안 돼요?', 'shock'], ['clerkm', '등록금은 한 번에 내는 게 원칙이야. 집에 가서 부모님이랑 상의해 보렴.'], ['ark', '…….', 'sad']]);
    },
    async () => {
      await stage('tavern', { sit: ['ark'], hero: [144, 184], face: 1, cast: [['b1', 'villager', 58, 176, { brain: BR.chat() }], ['b2', 'dwarf', 86, 174, { face: -1, brain: BR.chat() }], ['b3', 'merchant', 268, 200, { brain: BR.look() }]], load: ['zen'], music: 'sad' }); pose('ark', 'sit'); await caption('그날 저녁, 왕도의 작은 식당', 1900);
      await talk([['ark', '아빠한테 말하면 어떻게든 구해 주려고 하겠지. 근데 그러면…….', 'sad'], async () => { AU.fx('door'); act('zen', 'zen', 330, 186, { face: -1, wpn: 'zen' }); await move('zen', 206, 186, .9); facing('zen', 'ark'); }, ['zen', '합격한 사람 표정이 왜 그래?']]); A('ark').fixed = null; G.player.set('stand'); AU.play('village');
      await talk([['ark', '젠! 내가 여기 있는 건 어떻게 알았어?', 'happy'], ['zen', '합격자 명단에서 네 이름을 봤거든. 제일 싼 식당부터 찾아다녔지.'], ['zen', '내가 가르쳐 준 건 계속했어?'], ['ark', '응. 5년 동안 하루도 안 빼먹고.', 'smile'], ['zen', '다른 검술은?'], ['ark', '몰라. 가르쳐 줄 사람이 없었어.'], ['zen', '바보 같은 놈.', 'smile'], ['ark', '왜 욕을 해?', 'angry'], ['zen', '칭찬이야.'], ['zen', '그래서, 붙었는데 왜 그렇게 죽을상이야?'], ['ark', '……우리 집은 이 돈 못 내. 나 때문에 리나까지 힘들어질 거야.', 'sad'], ['ark', '그냥 포기하는 게 맞겠지?', 'sad'], ['zen', '겨우 그 정도 마음이었어?'], ['ark', '아니야! 진짜 가고 싶단 말이야!', 'angry'], ['zen', '그럼 포기한다는 말을 왜 해.'], async () => { await mark('ark', 'dots', 1100); }, ['zen', '5년 전에 내가 한 말 기억나? 열세 살까지 검을 놓지 않으면 그때 생각해 보겠다고 했잖아.'], ['zen', '이번엔 내가 약속 지킬 차례야. 내일 아침에 같이 아카데미아로 가자.']]);
    },
    async () => {
      await stage('office', { hero: [112, 188], cast: [['zen', 'zen', 142, 180, { wpn: 'zen' }], ['officer', 'officer', 204, 160, { face: -1 }]], load: ['edmond'], music: 'academy' }); await caption('다음 날 아침, 왕립 아카데미아 행정실', 1900);
      await talk([['officer', '젠 님, 앉으시죠. 죄송하지만 입학 장학금은 심사가 이미 끝났습니다.'], ['zen', '장학금 얘기하러 온 거 아닙니다. 등록금은 제가 내겠습니다.'], ['ark', '내 등록금을 왜 네가 내?', 'shock'], ['zen', '네가 못 내니까 내가 내지.'], async () => { AU.fx('door'); act('edmond', 'edmond', -20, 196, {}); await move('edmond', 80, 196, .8); facing('ark', 'edmond'); facing('zen', 'edmond'); }, '왕립 아카데미아의 이사장, 에드몬드였다.', ['edmond', '이 학생이 그 학생입니까? 상단베기 하나로 벨트하임가 아이를 이겼다면서요.', 'smile'], ['ark', '나 아직 받겠다고 안 했어. 그렇게 큰돈을 어떻게 받아.', 'sad']]); facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['zen', '솔직히 난 네가 기사가 될 거라고 생각 안 했어. 지금도 잘 모르겠고.'], ['zen', '재능이 특별한 것도 아니고, 몸이 뛰어난 것도 아니잖아.'], ['ark', '그만 좀 말하면 안 돼?', 'angry'], ['zen', '그래도 네가 어디까지 가는지는 보고 싶어.', 'smile'], ['ark', '……나중에 돈 벌어서 갚아도 돼?'], ['zen', '대신 중간에 그만두지 마. 재능이 없어서, 남들보다 느려서, 너보다 센 사람이 많아서.'], ['zen', '그런 이유로 먼저 포기하지는 마.'], ['ark', '그건 원래 안 할 건데.', 'smile'], ['zen', '그러니까 내주는 거야.'], ['edmond', '그럼 입학 절차는 제가 직접 마무리하겠습니다. 환영합니다, 아크 레이든 군.', 'smile'], ['ark', '……감사합니다! 고마워, 젠!', 'happy']]); gainXp(30);
    }]
});
CHAPTERS.push({
  name: '동굴의 청룡', scenes: [
    async () => {
      await bridge('입학까지는 아직 네 달이 남아 있었다.', '마을에 합격 소식을 편지로 알린 아크는\n왕도에 남아 젠을 따라다니기로 마음먹었다.');
      wear('ark13', 'wood'); H.pot = Math.max(H.pot, 2); await stage('city', { hero: [380, 194], cast: [['zen', 'zen', 414, 186, { wpn: 'zen', face: -1 }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }]], music: 'city' });
      await talk([['ark', '입학할 때까지 나도 같이 다닐래.'], ['zen', '안 돼. 놀러 다니는 게 아니라 의뢰를 받고 가는 거야.'], ['ark', '짐도 들고 밥도 할게.'], ['zen', '밥할 줄은 알아?'], ['ark', '아니.'], ['zen', '그럼 더 안 되지.'], '아크는 사흘 내내 졸랐다.', ['zen', '……알았어. 대신 조건이 있어. 위험하다고 하면 바로 물러날 것. 혼자 움직이지 말 것.'], ['zen', '내가 없을 때는 싸움에 끼어들지 말 것. 그리고 내 말은 무조건 들을 것.'], ['ark', '응! 다 지킬게!', 'happy'], ['zen', '이번에 갈 곳은 북서쪽 산이야. 내일 떠날 테니까 필요한 것부터 사 와.']]); if (!qs('trip')) qStart('trip');
      const buy = (k, i, l) => async () => { if (qs('trip') === 1 && !H.q.trip.got.includes(i)) { await talk(l[0]); qAdd('trip', 1, i); } else await talk(l[1]); }, need = i => () => qs('trip') === 1 && !H.q.trip.got.includes(i) ? 'bang' : null;
      const kp = giver('drain', { ask: [['soldier', '거기 목검 든 꼬마. 뒷골목 쪽으로는 가지 마라. 하수도에서 쥐 마물이 기어 나온다.'], ['ark', '쥐 마물이요? 제가 잡아 볼까요?'], ['soldier', '……정말? 우리도 손이 모자라긴 한데.']], yes: [['soldier', '큰길 왼쪽 끝이 뒷골목이다. 위험하면 바로 도망쳐 나와.']], wait: [['soldier', '큰길 왼쪽 끝이 뒷골목이다. 여섯 마리만 줄어도 숨통이 트이겠어.']], done: [['soldier', '정말로 다 잡았어? 목검으로?', 'shock'], ['ark', '기본만 제대로 하면 된다고 배웠거든요.', 'smile'], ['soldier', '누군지 몰라도 잘 가르쳤네. 이건 약값이다.', 'smile']], after: [['soldier', '덕분에 골목이 조용해졌다.', 'smile']] });
      await roam({ start: 'city', quests: ['drain', 'report'], story: { map: 'city', npc: 'zen', label: '젠에게 말을 건다', goal: '젠과 함께 떠난다', todo: '여행 준비물을 산다', need: () => qs('trip') === 3, wait: [], ask: '젠과 함께 북서쪽 산으로 떠날까?' }, maps: {
        city: { scene: 'city', name: '왕도 큰길', hero: [390, 194, 1], from: { rat: [40, 190, 1], gate: [760, 190, -1] }, music: 'city', cast: () => [['zen', 'zen', 424, 200, { wpn: 'zen', face: -1 }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['bk', 'villagerf', 330, 154, { brain: BR.look(2600) }], ['keeper', 'smith', 246, 152, { brain: BR.look(3200) }], ['g1', 'soldier', 96, 160, { brain: BR.look(3000) }], ['p1', 'villager', 640, 212, { face: -1, brain: BR.pass(.7) }], ['p2', 'noble', 520, 206, { face: 1, brain: BR.pass(.85) }]],
          npc: {
            zen: { mark: () => qs('trip') === 2 ? 'q_done' : qs('report') === 1 ? 'bang' : null, f: async () => { if (qs('report') === 1) { await talk([['ark', '젠, 남문에 있는 백부장 할아버지가 이거 전해 달래.'], ['zen', '……광산에서 사람들이 또 사라졌다고? 우리가 갈 산 근처잖아.'], ['zen', '잘 가져왔어. 이걸로 어디부터 봐야 할지 알겠다.', 'smile']]); qAdd('report'); qDone('report'); return; } if (qs('trip') === 1) return talk([['zen', '밧줄, 빵, 등불. 상인하고 빵집, 마도등 가게를 돌면 다 살 수 있어.']]); if (qs('trip') === 2) { await talk([['ark', '다 사 왔어!', 'happy'], ['zen', '빠뜨린 건 없네. 짐은 네가 들기로 했지?', 'smile']]); qDone('trip'); return; } return 'next'; } },
            m1: { mark: need(0), f: buy('m', 0, [[['ark', '튼튼한 밧줄 하나 주세요.'], ['merchant', '산에 가니? 그럼 이걸로 가져가. 어른 셋이 매달려도 안 끊어져.', 'smile']], [['merchant', '남부 포도주 있어요! ……넌 몇 년 더 있다가 오고.', 'smile']]]) },
            bk: { label: '빵집 아주머니에게 말을 건다', mark: need(1), f: buy('b', 1, [[['ark', '오래 두고 먹을 수 있는 빵 있어요?'], ['doctor', '말린 빵이 있지. 한창 클 나이니까 두 개 더 넣어 줄게.', 'smile', { name: '빵집 아주머니' }], ['ark', '감사합니다!', 'happy']], [['doctor', '조심해서 다녀오렴.', 'smile', { name: '빵집 아주머니' }]]]) },
            keeper: { mark: need(2), f: buy('k', 2, [[['ark', '들고 다니는 작은 마도등 하나 주세요.'], ['keeper', '너, 몇 년 전에 와서 이게 마법이냐고 묻던 꼬마 아니냐?'], ['ark', '기억하세요?', 'shock'], ['keeper', '그렇게 눈을 반짝이는 손님은 드물거든. 싸게 주마.', 'smile']], [['keeper', '불은 밤에만 켜. 마석이 금방 닳는다.']]]) },
            g1: { mark: () => qMark('drain'), f: kp } }, spots: () => [{ x: 16, z: 190, label: '뒷골목 하수도로 간다', to: 'rat', lock: () => qs('drain') ? null : '쥐 마물이 나온다며 경비병이 길을 막고 있다.' }, { x: 786, z: 190, label: '남문으로 간다', to: 'gate' }] },
        rat: { scene: 'ratalley', name: '뒷골목 하수도', hero: [40, 190, 1], load: ['rat'], goal: '쥐 마물을 잡는다', maxAtk: 2, music: 'sneak', obj: '왔던 길로 돌아간다', foes: () => [['rat', 170, 160], ['rat', 210, 200], ['rat', 250, 176]], spots: () => [{ x: 18, z: 190, label: '큰길로 돌아간다', to: 'city' }, { x: 296, z: 190, label: '더 안쪽으로 들어간다', to: 'rat' }] },
        gate: { scene: 'gate', name: '왕도 남문', hero: [40, 190, 1], music: 'city', cast: () => [['veteran', 'veteran', 210, 172, { face: -1 }], ['s1', 'soldier', 150, 156, {}], ['s2', 'soldier', 290, 156, { face: -1 }], ['t', 'merchant', 380, 196, { brain: BR.chat(), face: -1 }]], npc: { veteran: { mark: () => qMark('report'), f: giver('report', { ask: [['veteran', '그 검은 증표…… 젠 님 것이구나. 5년 전 여기서 젠 님을 부르던 꼬마가 너였지.'], ['ark', '그때 싸우던 할아버지!', 'shock'], ['veteran', '허허. 그날 이후로 검문이 엄해져서, 끌려갈 뻔한 아이를 여럿 찾아냈단다.', 'smile'], ['veteran', '그런데 요즘은 북서쪽 광산에서 어른들이 사라지고 있어. 젠 님께 이 보고서를 전해 줄 수 있겠니?']], yes: [['ark', '네, 지금 바로 전할게요.']], wait: [['veteran', '젠 님은 큰길에 계실 거다.']], done: [], after: [['veteran', '젠 님 곁에서 많이 배우거라.', 'smile']] }) }, s1: { f: async () => talk([['soldier', '짐을 확인하겠습니다. ……네, 통과하세요.', 'n', { face: 'cartguard' }]]) } }, spots: () => [{ x: 16, z: 190, label: '큰길로 돌아간다', to: 'city' }] } } });
    },
    async () => {
      await bridge('그 뒤로도 두 사람은 왕도 근처의 마을과 숲,\n폐허를 오가며 의뢰를 해결했다.', '그리고 마침내, 광부들이 사라졌다는\n북서쪽 산맥에 도착했다.');
      wear('ark13', 'wood'); H.pot = Math.max(H.pot, 2); await stage('mountain', { hero: [50, 192], cast: [['zen', 'zen', 84, 186, { wpn: 'zen', face: -1 }]], music: 'cave' });
      await talk([['ark', '왜 검은 안 가르쳐 줘?'], ['zen', '안 죽는 법부터 배워야지.'], ['zen', '……쉿. 발자국이 너무 많아. 광부들 신발이 아니야.'], async () => { AU.play('battle'); }, ['bandit', '거기 둘. 짐 내려놓고 가.', 'angry']]); const z = A('zen'); z.gone = 1; G.actors = G.actors.filter(a => !a.gone); await load_('bandit', 'bandit2', 'club', 'zen');
      let al; await fight({ foes: [['bandit', 300, 176, { hp: 110, atk: 10 }], ['bandit', 330, 206, { hp: 110, atk: 10 }], ['bandit2', 360, 190, { hp: 190, atk: 14 }]], maxAtk: 1, goal: '젠의 뒤에서 버틴다', hint: '젠이 앞에 선다. 무리하지 않는다', at: [70, 190], bgm: 'battle', setup: () => { G.actors = G.actors.filter(a => a.id !== 'zen'); al = new Ally('zen', 110, 186, { id: 'zen', dmg: 17 }); G.actors.push(al); for (const f of G.foes) f.tgt = Math.random() < .7 ? al : null; al.hurtFrom = (e) => { e.stagger?.(700); AU.clang(); addFx('spark', al.x + al.face * 10, al.z, 16, { row: 1 }); return 'parry'; }; } });
      al.set('stand'); al.armed = false; AU.play('cave'); facing('ark', 'zen'); await talk([['ark', '방금 어떻게 한 거야? 한 번에 넘어뜨렸잖아.', 'happy'], ['zen', '봤으면 됐어. 붙잡혀 있던 사람들부터 풀어 주자.'], '사라진 광부들은 모두 산적에게 붙잡혀 있었다.\n젠은 그들을 마을로 돌려보냈다.', async () => { AU.fx('thud'); await wait(500); }, ['zen', '비가 쏟아지네. 산을 내려가긴 틀렸다. 오늘은 저 동굴에서 자자.']]); gainXp(30);
    },
    async () => {
      G.boss = null; await stage('cave', { sit: ['zen'], hero: [160, 190], cast: [['zen', 'zen', 246, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: null }); pose('zen', 'sit'); pose('ark', 'down', 1); G.player.lamp = 0; await wait(900); await caption('한밤중', 1300); pose('ark', 'sit'); await wait(700); G.player.fixed = null; G.player.set('stand'); G.player.lamp = .7;
      await talk([['ark', '……화장실. 젠은 자고 있네.', 'close'], ['ark', '멀리만 안 가면 괜찮겠지.']]); await explore({ goal: '동굴 안쪽을 살핀다', to: [462, 184] });
      await talk([['ark', '여기가 괜찮겠다.'], async () => { AU.fx('land'); shake(2, 200); await wait(200); }, ['ark', '우왓!', 'shock']]); AU.fx('crash'); shake(3, 500); await fade(1, 160); await wait(900);
    },
    async () => {
      await stage('icecave', { hero: [30, 190], opt: { props: [['dragon', 470, 196]] }, music: 'cave' }); G.player.lamp = .5; pose('ark', 'down', 1); await wait(1000); G.player.fixed = null; G.player.set('stand');
      await talk([['ark', '……마석인가? 차가워.'], ['ark', '여긴 어디지…….']]); await explore({ goal: '빛을 따라간다', to: [300, 192] }); AU.play(null); G.cam.tx = 440; G.cam.sp = .0016; await wait(2200);
      await talk([['ark', '……용?', 'shock', { slow: 1 }], ['ark', '……죽은 건가?', 'shock', { slow: 1 }]]);
      for (let i = 0; i < 3; i++) { AU.fx('heart'); shake(1, 90); await wait(950 - i * 160); } const p = G.player; const orb = { x: 452, z: 190, y: 30 }; G.fx.push({ x: orb.x, z: 230, y: 0, t: 0, life: 4200, draw(g, cx) { const q = Math.min(1, this.t / 3600), x = 452 + (p.x - 452) * q * q, y = 160 - Math.sin(q * 3) * 26 + (p.z - 14 - 160) * q; g.fillStyle = '#78bce4'; const r = 2 + (G.t / 120 | 0) % 2; g.fillRect(Math.round(x - cx - r), Math.round(y - 1), r * 2 + 1, 3); g.fillRect(Math.round(x - cx - 1), Math.round(y - r), 3, r * 2 + 1); g.fillStyle = '#e8fafc'; g.fillRect(Math.round(x - cx - 1), Math.round(y - 1), 2, 2); } });
      cam(p, .002); await wait(1300); await talk([['ark', '잠깐, 오지 마!', 'shock']]); move('ark', p.x - 40, p.z, .9).then(() => { }, () => { }); await wait(1500);
      await talk([['ark', '젠!', 'shock']]); flash(120, '#b4e4f4'); AU.fx('dragon'); AU.fx('ice'); shake(3, 700); p.aura = 1; pose('ark', 'hurt', 1); await wait(500); pose('ark', 'down', 1); await wait(1200); await fade(1, 900); await caption('낮고 깊은, 아주 오래된 목소리가 들렸다.\n아크는 그 말을 알아들을 수 없었다.', 3400);
    },
    async () => {
      await stage('cave', { sit: ['zen'], hero: [160, 190], cast: [['zen', 'zen', 236, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: 'tension' }); pose('zen', 'sit'); await caption('눈을 떴을 때, 아크는 다시 모닥불 옆에 누워 있었다.', 2400); await talk([['ark', '……꿈?'], async () => { AU.tone(1319, .6, { type: 'sine', v: .05 }); G.player.aura = 1; await wait(1100); G.player.aura = 0; }, '오른손등에 푸른 용의 문양이 새겨져 있었다.', ['ark', '……젠.', 'shock'], async () => { A('zen').fixed = null; A('zen').set('stand'); AU.swing('blade'); }, ['zen', '왜?'], ['ark', '이것 좀 봐.'], async () => { await move('zen', 186, 190); }, ['zen', '혼자 돌아다니지 말라고 했잖아!', 'angry'], ['ark', '화장실 가려던 거였어!', 'angry'], ['zen', '드래곤과 얽힌 사람은 다 끝이 안 좋았어. 그건 누구나 아는 얘기야.'], ['zen', '사람들은 모르는 걸 무서워해. 널 고치겠다는 사람도, 연구하겠다는 사람도 나올 거야.'], ['zen', '기사라고 다 좋은 사람은 아니야. 강해서 기사가 된 거지, 착해서 된 게 아니거든.'], ['ark', '그럼 누구한테 말해야 돼?', 'sad'], ['zen', '남들 앞에서는 절대 쓰지 마. 뭔가 이상하다 싶으면 나한테 먼저 말하고.'], ['ark', '……근데 좀 멋있긴 하다.', 'smile'], ['zen', '지금 그런 말이 나와?'], async () => { AU.play(null); await wait(700); }, ['zen', '네 인생은 네 거야. 누가 뺏으려고 해도.', 'n', { slow: 1 }]]); prof('dragon', 17); gainXp(26);
    }]
});
