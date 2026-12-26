'use strict';
// 제1부 나무검과 푸른 흔적 — 1장 ~ 6장
async function stage(id, o = {}) {
  const run = RUN; const spr = new Set([H.body, H.wpn, ...(H.body === 'ark8' ? ['stick'] : [])]); for (const c of o.cast || []) { spr.add(c[1]); if (c[4]?.wpn) spr.add(c[4].wpn); } for (const l of o.load || []) spr.add(l);
  await Promise.all([setScene(id, o.opt || {}), load_(...spr)]); chk(run); if (o.hero) hero(o.hero[0], o.hero[1], { face: o.face || 1, ...(o.h || {}) }); for (const c of o.cast || []) act(c[0], c[1], c[2], c[3], c[4] || {}); if (o.cam !== undefined) G.cam.tx = o.cam; snapCam(); G.hud = 0; if (o.music !== undefined) AU.play(o.music); if (o.open !== 0) await fade(0, 550);
}
const calm = p => p.st === 'free' || (p.st !== 'charge' && p.fi >= 3);
const wear = (body, wpn) => { img(sheet(body)); H.body = body; if (wpn) H.wpn = wpn; G.player?.refresh(); };
CHAPTERS.push({
  name: '앞에 서는 사람', part: ['제1부', '나무검과 푸른 흔적'], scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('yard', { hero: [230, 186], face: 1, cast: [['lowen', 'lowen', 70, 176]], music: null, h: { armed: true } });
      await caption('기사를 처음 본 것은 여섯 살 때였다.\n그날부터 아크는 매일 목검을 잡았다.', 3400); AU.play('village');
      for (const n of ['하나…….', '둘…….', '셋……!']) { await swingShow('ark', 'heavy', { snd: 'wood', k: .8 }); await wait(160); if (n.includes('셋')) break; }
      await move('lowen', 178, 184, .8); facing('ark', 'lowen');
      await talk([['lowen', '아크.'], ['ark', '응?'], ['lowen', '그렇게까지 기사가 되고 싶으냐?'], ['ark', '응.', 'smile'], ['lowen', '왜?'], ['ark', '……누군가 위험할 때 앞으로 나가는 사람이 되고 싶어.'], async () => { await mark('lowen', 'dots', 1100); }, ['lowen', '검은 팔로 휘두르는 게 아니다.\n발부터 움직이고, 허리를 돌리고, 마지막에 팔이 따라오는 거다.'], ['ark', '……아빠 검 잘하잖아?', 'shock'], ['lowen', '전장에서 안 죽을 만큼 배웠을 뿐이지.\n기초 정도는 가르쳐주마.', 'smile']]);
      learn('heavy'); learn('dodge'); await move('lowen', 150, 186); facing('lowen', 'ark'); const p = G.player;
      let moved = 0; await explore({ armed: true, goal: '아버지에게 기초를 배운다', hint: keyName('move') + ': 움직인다', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0 }, done: () => { if (inp.down.left || inp.down.right || inp.down.up || inp.down.down) moved += 16; return moved > 1100; } });
      await say('lowen', '좋아. 이번엔 휘둘러 봐라. 세 번을 끊지 말고 이어서.'); endTalk();
      let c = 0, pr = ''; await explore({ armed: true, goal: '세 번 이어서 벤다', hint: keyName('atk') + ': 공격을 세 번 잇는다', btn: 'atk', perm: { heavy: 0, dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'atk3') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await say('lowen', '이제 상단베기다. 검을 머리 위로 들고, 그대로 내려친다.'); endTalk();
      c = 0; await explore({ armed: true, goal: '상단베기를 두 번 한다', hint: keyName('heavy') + ': 상단베기', btn: 'heavy', perm: { dodge: 0, jump: 0 }, done: () => { if (p.st !== pr) { if (p.st === 'heavy') c++; pr = p.st; } return c >= 2 && calm(p); } });
      await say('lowen', '넘어지는 것보다 비키는 게 낫다. 옆으로 굴러 봐.'); endTalk();
      c = 0; await explore({ armed: true, goal: '몸을 피한다', hint: keyName('dodge') + ': 회피', btn: 'dodge', done: () => { if (p.st !== pr) { if (p.st === 'dodge') c++; pr = p.st; } return c >= 1 && calm(p); } });
      await talk([['lowen', '그래도 네가 정말 왕립 아카데미아에 갈 생각이라면…… 매일 해라.', 'smile'], ['ark', '응!', 'happy']]);
      prof('sword', 6); await caption('아크에게 처음으로 검술 스승이 생겼다.', 2400);
    },
    async () => {
      await stage('yard', { hero: [226, 176], music: 'village', load: ['spark'], h: { armed: true } }); const p = G.player, oak = G.props.find(q => q.n === 'oak');
      await talk(['아크는 오늘, 나무를 만 번 치기로 정했다.', ['ark', '백 번은 매일 하고 있고, 천 번도 해봤으니까.'], ['ark', '그럼 만 번쯤 해야 더 강해지겠지?', 'smile']]);
      let n = 0; const L = [[397, '삼백……구십칠.'], [2300, '이천……삼백…….'], [5120, '오천……백……스물…….'], [7001, '칠천……하나.']]; let li = 0; G.count = ['친 횟수', '0'];
      G.targets = [{ x: oak.x, z: oak.z + 2, hr: 13, zr: 14, ht: 60, mat: 'wood', showNum: 0, hurtBy(a, d, o) { n += o.hv ? 730 : 260 + (Math.random() * 60 | 0); if (li < L.length && n >= L[li][0]) { n = Math.max(n, L[li][0]); addFx('num', p.x, p.z, 44, { s: L[li][1], c: 'y', life: 1500 }); li++; } G.count[1] = Math.min(n, 9999).toLocaleString('en-US'); prof('sword', .8); train('END', .3); for (let i = 0; i < 2; i++) addFx('dust', oak.x - 12 + rnd(-4, 4), oak.z, 20); if (n > 5000) { G.scene.amb = 'dusk'; } } }];
      await explore({ armed: true, goal: '참나무를 친다', hint: keyName('atk') + ' 와 ' + keyName('heavy') + '로 나무를 친다', done: () => n >= 9990 && calm(p) }); G.count = null; G.targets = null;
      AU.play(null); G.scene.amb = 'dusk'; pose('ark', 'kneel'); await wait(900); zoom(2, p); await wait(700);
      await talk([['ark', '언젠가는…….', 'close'], ['ark', '기사가…….'], ['ark', '될 거야.', 'smile']]); await caption('정말 만 번을 채웠는지는 아무도 모른다.\n거대한 참나무에는 조그마한 상처 하나가 남았다.', 3600); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '왕도의 빛', scenes: [
    async () => {
      wear('ark8', 'wood'); const w = (s, x, z, f, sp) => [null, s, x, z, { face: f, brain: BR.pass(sp) }];
      await stage('city', { hero: [40, 190], cast: [['lowen', 'lowen', 64, 182], ['maria', 'maria', 22, 198], ['rina', 'rina', 12, 188], ['mage', 'mage', 372, 160, { face: -1 }], ['keeper', 'smith', 246, 152, { brain: BR.look(3200) }], ['dwarf', 'dwarf', 620, 154, { brain: BR.pace(590, 640, .5, 900) }], ['kid1', 'ellie', 350, 176, { brain: BR.play(358, 22) }], ['m1', 'merchant', 166, 152, { brain: BR.chat() }], ['g1', 'soldier', 560, 156, { brain: BR.pace(480, 560, .45, 2600) }], w('villager', 700, 214, -1), w('villagerf', 300, 222, 1, .6), w('noble', 500, 206, -1, .9)], music: 'city' });
      await caption('왕도, 레온하르트', 1800);
      await talk([['ark', '저게…… 왕도야?', 'shock'], ['lowen', '그래.'], ['ark', '아빠! 저건 뭐야?', 'happy'], ['lowen', '분수.'], ['ark', '저렇게 큰 게?'], ['lowen', '왕도니까.'], ['ark', '저 사람 갑옷 입었어! 저 사람도! 저기는? 저건?', 'happy'], ['lowen', '숨은 쉬면서 물어봐라.'], '아버지가 상인과 이야기하는 사이, 아크는 자리를 빠져나왔다.']); for (const k of ['lowen', 'maria', 'rina']) A(k).gone = 1;
      let seen = 0; const s = {}; const once = (k, a) => async () => { await talk(a); if (!s[k]) { s[k] = 1; seen++; } };
      await explore({ goal: '왕도를 구경한다', hint: keyName('talk') + ': 말하기', to: [770, 186], talk: { keeper: once('k', [['keeper', '꼬마야, 그거 비싸니까 만지지 마라.', 'n'], ['ark', '이거 뭐야?'], ['keeper', '마도등이다. 마석으로 불을 밝히는 물건이지.'], ['ark', '마법이야?', 'shock'], ['keeper', '비슷한 거다. 자, 구경했으면 가라.']]), mage: once('m', ['물방울들이 남자의 손짓을 따라 빙글빙글 돌다가, 작은 새가 되어 날았다.', ['ark', '마법이다…….', 'shock']]), dwarf: once('d', [['ark', '드워프인가?'], '거대한 망치를 든 작은 사람이 대장간으로 들어갔다.']), m1: once('s', [['merchant', '남부 포도주! 세 병에 은화 하나!', 'smile'], ['ark', '……아빠한테 하나만 사달라고 할걸.', 'sad'], '동전은 없었다.']) } });
      await talk([['ark', '……어? 저쪽인가?']]);
    },
    async () => {
      await stage('alley', { hero: [30, 188], cast: [['thug', 'thug', -30, 184], ['thug2', 'thug2', -46, 200, { wpn: 'dagger', noBack: 1 }]], music: 'tension', load: ['zen'] });
      await move('ark', 170, 188, .8); await wait(500); facing('ark', -1); await move('thug', 96, 186, .8); move('thug2', 74, 198, .8);
      await talk([['thug', '꼬마야. 혼자냐?'], ['ark', '응.'], ['thug', '그럼 아저씨가 아빠한테 데려다줄까?'], ['ark', '괜찮아. 나 혼자 갈 수 있어.'], async () => { await move('thug', 156, 188, 1.6); AU.fx('land'); }, ['ark', '놔!', 'angry'], ['thug', '이 꼬맹이가!', 'angry']]);
      const p = G.player; let t = 0; A('thug').gone = A('thug2').gone = 1; G.actors = G.actors.filter(a => !a.gone);
      await fight({ foes: [['bandit', 110, 186, { spr: 'thug', wpn: 'none', hp: 999, atk: 7, spd: .95, reach: 17, cd: 900, wind: 480, bar: 0, id: 'thug', xp: 0, mv: 'point', onHit: () => 'miss' }], ['bandit', 60, 200, { spr: 'thug2', wpn: 'none', hp: 999, atk: 6, spd: 1.05, reach: 17, cd: 1200, wind: 460, bar: 0, id: 'thug2', xp: 0, mv: 'point', onHit: () => 'miss' }]], maxAtk: 1, goal: '붙잡히지 않게 피한다', hint: keyName('dodge') + ': 회피', btn: 'dodge', perm: { heavy: 0, jump: 0 }, at: [190, 186], bgm: 'tension', setup: () => { p.armed = false; }, tick: () => { p.armed = false; }, win: (f, q) => q > 14500 });
      for (const f of G.foes) { f.goto = null; f.fix = null; f.trail = false; } G.stopAI = true; p.posed = 1; const a = A('thug'); await move('thug', p.x - 14, p.z, 2); facing('ark', 'thug'); AU.play(null); await talk([['ark', '아빠!', 'shock']]);
      flash(60); AU.fx('dodge'); const zx = clamp(p.x + 18, 60, 290); act('zen', 'zen', zx, p.z + 2, { wpn: 'zen', face: -1 }); shake(1, 120); await wait(900);
      await talk([['thug', '뭐야? 꺼져.', 'angry'], async () => { pose('zen', 'point'); AU.tone(1900, .3, { type: 'sine', v: .06 }); await wait(700); }, ['thug2', '이, 이런…….', 'shock'], ['zen', '손.'], async () => { await move('thug', a.x - 16, a.z, 1.2); }, ['zen', '돌아가거라.'], ['thug', '모, 몰랐습니다!', 'shock']]);
      pose('zen', 'stand'); move('thug2', -40, 200, 2.2); await move('thug', -40, 190, 2.2); AU.play('village'); facing('ark', 'zen'); await wait(400);
      await talk([['zen', '다친 곳은?'], ['ark', '없어. 근데 너 엄청 빠르다.'], ['zen', '……너?'], ['zen', '방금 내가 보여준 게 뭔지 모르느냐?'], ['ark', '예쁜 뱃지?'], ['zen', '……그래. 뱃지다.', 'smile'], ['ark', '나도 기사 될 거야. 매일 목검 휘둘러. 얼마 전에는 나무 만 번 쳤어.', 'happy'], ['zen', '왜 그렇게까지 해서 기사가 되고 싶지?'], ['ark', '되고 싶으니까. 검 연습도 재밌고.', 'smile'], async () => { await wait(700); }, ['zen', '재미있는 녀석이군.', 'smile'], async () => { AU.ui('got'); give('token'); toast('젠의 증표', 'y'); await wait(700); }, ['zen', '내 증표다. 또 곤란한 일이 생기면 경비대에 보여줘.'], ['ark', '너 이름이 뭔데?'], ['zen', '젠.'], ['ark', '난 아크. 젠, 다음에 만나면 검 가르쳐줘.', 'smile'], ['zen', '싫다.'], ['ark', '왜!', 'angry'], ['zen', '나는 바쁘다.']]);
      await move('zen', 340, 180, .9); await talk([['ark', '……그래도 기사 같아.']]); gainXp(20);
    },
    async () => {
      await stage('gate', { hero: [92, 190], cam: 160, cast: [['lowen', 'lowen', 70, 180], ['rina', 'rina', 50, 192], ['zen', 'zen', 206, 184, { wpn: 'zen' }], ['captain', 'captain', 250, 184, { face: -1, wpn: 'iron' }], ['veteran', 'veteran', 198, 164, { face: 1 }], ['s1', 'soldier', 282, 168, { face: -1 }], ['s2', 'soldier', 296, 184, { face: -1 }], ['s3', 'soldier', 284, 204, { face: -1 }]], music: 'tension' });
      await talk([['captain', '백부장 따위가 지휘관의 명령에 토를 달기에, 분수를 알라고 했을 뿐이다.', 'angry'], ['zen', '‘평민 따위가’라고도 했지요.'], ['captain', '나는 이 성문의 중대장이다. 내 부대의 일에 간섭할 권한이 없다는 것도 알 텐데.'], ['zen', '저 사람은 북부 전선에서 삼십 년을 복무했고, 당신이 검을 제대로 잡지도 못하던 시절에 이미 수십 번 전장에 나갔습니다.'], ['captain', '나는 칼데론 남작가의 장남이다!', 'angry'], ['zen', '그걸 왜 저한테 말합니까?'], async () => { await mark('s2', 'sweat', 900); }, ['zen', '아까 무엇을 건의하셨습니까?'], ['veteran', '최근 실종된 아이들이 늘었기에 검문을 강화해야 한다고 말씀드렸습니다.'], ['captain', '확실한 증거도 없는 보고에 모든 상단을 검사할 수는 없다.'], async () => { AU.play(null); await wait(800); }, ['zen', '당신의 판단 하나 때문에 아이들이 팔려나갈 수도 있습니다!', 'angry'], ['zen', '지휘관이라면 병사들에게 존경받을 행동을 하십시오.'], async () => { await mark('captain', 'dots', 1300); }, ['captain', '……오늘부터 동문과 남문의 검문을 강화한다.']]);
      for (const k of ['s1', 's2', 's3']) move(k, 500, A(k).z, 1.1); await move('captain', 500, 184, 1.2); move('veteran', 500, 170, .7); AU.play('village'); cam(92); facing('ark', 1);
      await talk([['ark', '젠!', 'happy'], async () => { await move('zen', 122, 188, 1); }, ['zen', '……너였냐.'], ['ark', '너 견습기사야? 견습기사는 되게 높은 거야?'], ['zen', '너 그것도 모르면서.', 'smile'], ['ark', '나 다음에 왕도 오면 진짜 검 가르쳐줘!', 'smile'], ['zen', '네 아버지한테 배워.'], ['zen', '열세 살까지 계속 검을 잡고 있다면, 그때 생각해보지.']]);
      await move('zen', 200, 180, .9); await caption('견습기사라는 길이 있다는 것.\n여덟 살 아크에게 새로운 목표가 생겼다.', 3000); gainXp(20);
    }]
});
CHAPTERS.push({
  name: '엄청 말고 제대로', scenes: [
    async () => {
      wear('ark8', 'wood'); await stage('yard', { hero: [250, 182], cast: [['zen', 'zen', -20, 186, { wpn: 'zen' }]], music: 'village', h: { armed: true } });
      await swingShow('ark', 'heavy', { snd: 'wood' }); await move('zen', 180, 188, .9); facing('ark', 'zen');
      await talk([['ark', '젠! 진짜 젠이잖아!', 'happy'], ['zen', '지나가다가.'], ['ark', '왕도에서 여기까지?'], ['zen', '한번 해봐. 네 검.'], async () => { facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen'); await wait(500); }, ['zen', '엉망이다.'], ['ark', '……하나도?', 'shock'], ['zen', '하나도. 실망했냐? 그만둘래?'], ['ark', '아니. 못하면 다시 하면 되잖아.'], async () => { await mark('zen', 'dots', 900); }, ['zen', '내가 이 근처에 일주일 정도 머문다. 그동안 가르쳐주지.'], ['zen', '나무 만 번 치기 같은 멍청한 짓은 금지. 틀린 동작을 만 번 몸에 새기는 거다.'], ['zen', '엄청 말고. 제대로.', 'n', { slow: 1 }]]);
      AU.play('train'); const p = G.player, z = A('zen'); await move('zen', 208, 184); facing('zen', 1); await move('ark', 262, 186); facing('ark', -1);
      // 첫째 날: 서기
      await talk([['zen', '먼저 서는 것부터다. 내가 그만하라고 할 때까지.'], ['ark', '검은 언제 휘둘러?'], ['zen', '네가 똑바로 설 수 있게 되면.']]);
      for (let ok = 0; !ok;) { let t = 0, mv = 0; G.count = ['버틴 시간', '0']; await explore({ armed: true, goal: '움직이지 않고 선다', hint: '아무 것도 누르지 않는다', perm: { heavy: 0, dodge: 0, jump: 0, guard: 0, skill: 0 }, done: () => { t += 16.7; if (t > 400 && (p.st !== 'free' || p.anim === 'run')) mv = 1; G.count[1] = (t / 1000 | 0) + ' / 6'; return mv || t > 6300; } }); G.count = null; if (mv) { await talk([['zen', '움직였다. 다시.'], ['ark', '으…….', 'sad']]); p.x = 262; p.z = 186; facing('ark', -1); } else ok = 1; }
      await caption('그날 훈련의 대부분은 그냥 서 있는 것이었다.', 2000);
      // 내려베기: 타이밍
      await talk([['zen', '검을 억지로 내리찍지 마. 어깨 힘을 빼고, 검이 가장 높을 때 놓아라.']]);
      let good = 0, tot = 0; G.count = ['정확한 내려베기', '0 / 5']; 
      G.onRelease = ft => { const v = clamp(ft / 900, 0, 1); const ok = v > .69 && v < .85; tot++; if (ok) { good++; prof('sword', 2); addFx('num', p.x, p.z, 44, { s: '좋다', c: 'y' }); AU.ui('up'); } else addFx('num', p.x, p.z, 44, { s: v <= .69 ? '빠르다' : '늦었다', c: 'd' }); G.count[1] = good + ' / 5'; };
      await explore({ armed: true, goal: '금색 자리에서 놓는다', hint: keyName('heavy') + ': 누르고 있다가 놓는다', btn: 'heavy', perm: { dodge: 0, jump: 0 }, tick: () => { G.gauge = p.st === 'charge' ? { v: clamp(p.ft / 900, 0, 1) } : null; p.sp = Math.max(p.sp, 40); }, done: () => good >= 5 && calm(p) }); G.onRelease = null; G.gauge = null; G.count = null;
      await talk([['zen', '천 번 엉망으로 하는 것보다 백 번 정확하게 하는 게 낫다.']]);
      // 막기
      learn('guard'); await move('zen', p.x < 210 ? p.x + 44 : p.x - 44, p.z, 1.2); facing('zen', 'ark');
      await talk([['zen', '이번에는 막아라. 검만 보지 말고, 사람을 봐.'], ['zen', '사람이 어디로 움직일지 가장 먼저 알려주는 게 발이다.']]);
      let bl = 0; z.gone = 1; G.count = ['막거나 피한 횟수', '0 / 5'];
      await fight({ foes: [['duel', z.x, p.z, { id: 'zen', spr: 'zen', wpn: 'stick', hp: 999, atk: 5, spd: 1.2, reach: 25, cd: 900, wind: 560, act: 120, rec: 500, combo: null, mv: 'atk1', guard: 0, bar: 0, xp: 0, slashC: 'wood', wlen: 11, light: 1, stay: 1, onHit: (q) => { const f = A('zen'); if (f.s === 'stag') { addFx('num', f.x, f.z, 42, { s: '흥.', c: 'd' }); return 'block'; } f.kx = -f.face * 2.4; addFx('num', f.x, f.z, 42, { s: '느리다', c: 'd' }); return 'miss'; } }]], goal: '젠의 나뭇가지를 막는다', hint: keyName('guard') + ': 방어', btn: 'guard', bgm: 'train', setup: () => { const f = () => { bl++; G.count[1] = bl + ' / 5'; }; G.onGuard = f; G.onParry = f; G.onEvade = f; }, win: () => bl >= 5, reset: () => { bl = 0; G.count[1] = '0 / 5'; } });
      G.count = null; const zf = A('zen'); zf.goto = null; zf.set('stand'); zf.armed = false; zf.fix = null; facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['ark', '막았다!', 'happy'], ['zen', '하나 막았다고 끝난 줄 알았냐.', 'smile'], ['ark', '젠, 너 안 움직이는 것 같은데 왜 못 맞히지?'], ['zen', '네가 검만 보고 있기 때문이다.']]); gainXp(26);
    },
    async () => {
      await stage('yard', { hero: [244, 186], cast: [['zen', 'zen', 202, 184, { wpn: 'zen' }]], music: 'village', h: { armed: true } }); facing('ark', 'zen');
      await caption('일곱째 날', 1400); facing('ark', 1); await swingShow('ark', 'heavy', { snd: 'wood' }); facing('ark', 'zen');
      await talk([['zen', '됐어.'], ['ark', '잘했어?', 'smile'], ['zen', '아니. 이제 겨우 시작할 수 있게 된 거다.'], ['zen', '손에서 피가 날 때까지 검 휘두르는 게 노력이라고 착각하지 마. 몸을 망가뜨리면 기사는커녕 검도 못 잡는다.'], ['zen', '나머지 시간엔 공부해. 글도 제대로 못 읽는다며.'], ['ark', '벌써 가?', 'sad'], ['zen', '할 일이 있다. 다음에 다시 만났을 때, 처음처럼 돌아가 있으면 다시는 안 가르친다.'], ['ark', '다음에 만날 때는 나 엄청 잘해져 있을 거야! 아카데미아에도 들어갈 거야!', 'happy']]);
      await move('zen', -30, 184, .85); await wait(500); AU.play(null); await talk([['ark', '엄청 말고. 제대로.', 'n', { slow: 1 }]]); await fade(1, 700);
      // 다섯 해
      for (const [b, a, t] of [['ark8', '#b8d0f0', '비가 오는 날에는 헛간에서.'], ['ark8', '#e8f0ff', '눈이 오는 겨울에도. 하루 백 번, 정확하게.'], ['ark13', null, '그렇게 다섯 해가 지났다.']]) { wear(b, 'wood'); G.player.armed = true; G.player.fixed = null; G.scene.amb = a; G.scene.snow = a === '#e8f0ff'; for (const q of G.props) q.z = q.z; if (b === 'ark13') AU.play('academy'); await fade(0, 500); await swingShow('ark', 'heavy', { snd: 'wood' }); await caption(t, 2100); await fade(1, 400); }
      for (let i = 0; i < 4; i++) gainXp(xpNeed(H.lv) * .8); prof('sword', 40);
    }]
});
CHAPTERS.push({
  name: '2471번', scenes: [
    async () => {
      wear('ark13', 'wood'); await stage('village', { hero: [380, 186], cast: [['maria', 'maria', 344, 180], ['rina', 'rina', 330, 194], ['lowen', 'lowen', 566, 180, { face: -1 }], ['v1', 'villager', 150, 170, { brain: BR.pace(110, 200, .4) }], ['v2', 'villagerf', 470, 166, { brain: BR.look() }], ['v3', 'villager', 60, 206, { brain: BR.sweep() }]], opt: { props: [['cart', 604, 184]] }, music: 'village' }); facing('ark', 'maria');
      await talk([['maria', '모르는 사람이 주는 음식은 먹지 말고. 골목길 혼자 들어가지 말고.'], ['ark', '그때는 여덟 살이었잖아.'], ['maria', '지금도 열세 살이다. 왕도 애들이 네 옷 보고 뭐라고 해도 신경 쓰지 마.', 'smile'], async () => { give('bread'); }, ['rina', '떨어지면 놀릴 거야.'], ['ark', '응원부터 해야 하는 거 아니야?'], ['rina', '……그래도 진짜 붙었으면 좋겠다.', 'smile']]);
      await explore({ goal: '마을 입구의 마차로 간다', to: [548, 184], talk: { v2: async () => talk([['oldwoman', '왕도에 간다며? 몸조심하고.', 'smile', { name: '마을 아주머니' }]]) } }); facing('ark', 'lowen');
      await talk([['lowen', '시험에서 떨어져도 괜찮다.'], ['ark', '근데 왜 그런 말을 해?'], ['lowen', '네가 떨어져도 우리가 실망할 거라고 생각하지 말라고.'], ['lowen', '넌 여기서 할 수 있는 만큼 했다. 결과가 어떻든, 집으로 돌아와.', 'smile'], ['ark', '……응.', 'smile']]);
    },
    async () => {
      const st = (x, z, f, s = 'student', b) => [null, s, x, z, { face: f, brain: b || BR.chat() }];
      await stage('acad', { hero: [40, 196], cast: [['clerk', 'villagerf', 236, 158], ['erian', 'erian', 200, 188, { face: 1 }], ['maid', 'villagerf', 178, 178, { face: 1 }], ['n1', 'noble', 330, 172, { face: -1, brain: BR.chat() }], ['n2', 'studentg', 352, 178, { face: -1, brain: BR.look() }], st(400, 206, -1, 'noble', BR.pace(380, 450, .5)), st(110, 172, 1, 'villager', BR.look())], opt: { props: [['desk', 236, 164], ['carr', 420, 160], ['carr', 76, 158]] }, music: 'academy' });
      await caption('아르벨 왕립 아카데미아 — 입학시험 접수처', 2200); await explore({ goal: '접수처로 간다', to: [176, 194] }); facing('erian', 'ark');
      await talk([['nobleboy', '너도 시험 보러 왔어?'], ['ark', '응.'], ['nobleboy', '평민도 정말 많이 받네. 목검을 들고 왔잖아.'], async () => { await mark('ark', 'dots', 800); await move('erian', 300, 200, 1); await move('ark', 222, 182); facing('ark', 'clerk'); }, ['clerk', '정식으로 배운 경력은?'], ['ark', '제대로 배운 건 일주일이에요. 그 뒤로는 혼자 오 년 동안 연습했습니다.'], ['clerk', '일주일? 누구한테.'], ['ark', '젠이요. 아르카디스……였던 것 같습니다.'], async () => { AU.play(null); await wait(700); }, ['clerk', '견습기사 젠 아르카디스 말이냐?', 'shock'], ['nobleboy', '견습기사가 시골 평민을 왜 가르쳐?'], ['ark', '그냥 와서 가르쳐줬어.'], async () => { AU.play('academy'); give('badge'); AU.ui('got'); toast('지원번호 2471번', 'y'); }, ['clerk', '지원번호 2471번. 실기시험용 무기는 아카데미아에서 제공한다.']]); await fade(1, 500);
      await caption('기초학문, 간신히 통과. 1차 합격자 중 마지막.', 2300); await caption('신체능력, 평균. 마나 적성, 하.', 2200); await caption('남은 것은 검술뿐이었다.', 2200);
    },
    async () => {
      wear('ark13', 'iron'); await stage('train', { hero: [200, 188], cast: [['hermann', 'hermann', 320, 160], ['ex', 'examiner', 260, 158], ['s1', 'student', 90, 160, { wpn: 'iron', brain: BR.spar(0, 1) }], ['s2', 'fighter', 120, 160, { wpn: 'iron', face: -1, brain: BR.spar(0, 0) }], ['s3', 'studentg', 440, 162, { face: -1, brain: BR.look() }], ['s4', 'noble', 468, 164, { face: -1, brain: BR.chat() }], ['s5', 'student', 560, 170, { wpn: 'iron', brain: BR.drill(1700) }]], load: ['erian'], music: 'academy' });
      act('erian', 'erian', 300, 188, { wpn: 'iron', face: -1 });
      await talk([['examiner', '마지막은 실전 대응 평가다. 두 명씩 짝을 지어 대련한다.'], ['erian', '시골에서 오 년 동안 검을 휘둘렀다고 했지? 어느 정도인지 보자.'], async () => { AU.play(null); await wait(500); }, ['hermann', '시작!']]);
      A('erian').gone = 1; let won = 0, stg = 0; const p = G.player;
      await fight({ boss: '에리안 벨트하임', foes: [['duel', 300, 188, { id: 'erian', spr: 'erian', wpn: 'iron', hp: 100, atk: 12, spd: 1.35, reach: 30, wind: 400, act: 130, rec: 950, cd: 900, combo: ['atk1', 'atk2'], guard: 0, bar: 0, xp: 40, poise: 999, onHit(q, d, o) { const open = this.s === 'rec' || this.s === 'stag'; if (open && o.hv) { won = 1; return; } if (open) { addFx('num', this.x, this.z, 42, { s: '얕다', c: 'd' }); this.hp = Math.max(40, this.hp - 6); return 'block'; } return 'block'; } }]], goal: '두 번째 베기까지 피하고 상단베기', hint: '검이 아니라 발을 본다. 중심이 쏠린 순간 ' + keyName('heavy'), at: [200, 188], bounds: [110, 430], music: 'battle', setup: () => AU.play('battle'), win: () => won });
      AU.play(null); const e = A('erian') || G.foes[0]; e.hp = 0; e.keep = 1; e.goto = null; e.s = 'x'; e.ai = () => { }; e.trail = false; e.set('kneel'); e.fix = null; G.slow = .4; shake(3, 200); await wait(700); G.slow = 1;
      await talk([['hermann', '그만!'], async () => { await wait(900); }, ['erian', '……뭐야? 네가 쓴 기술.', 'shock'], ['ark', '상단베기.'], ['erian', '그건 알아! 그 전에 뭘 했냐고!', 'angry'], ['ark', '그냥 배운 대로 움직였어.'], async () => { AU.play('academy'); await cam(A('hermann')); }, ['examiner', '우연입니까?'], ['hermann', '아닐세. 자기가 할 수 있는 것만 했다.'], ['hermann', '실전에서는 두 번째 기회가 있다고 생각하나?']]); camFree();
      await caption('그 일격에는 다섯 해 동안 단 하루도 놓지 않고\n반복한 시간이 들어 있었다.', 3200); prof('sword', 14);
    }]
});
CHAPTERS.push({
  name: '입학의 값', scenes: [
    async () => {
      wear('ark13', 'wood'); await stage('office', { hero: [150, 186], cast: [['clerkm', 'villagerf', 200, 160, { face: -1 }]], music: 'academy' });
      await talk([['clerkm', '무예과정 합격. 입학 등록은 다음 달 3일까지다.'], ['ark', '네!', 'happy'], ['clerkm', '다음은 입학금과 1학기 수업료.'], async () => { AU.play(null); await mark('ark', 'dots', 1200); }, ['ark', '……조금씩 내면 안 돼요?', 'shock'], ['clerkm', '원칙적으로 등록금은 선납이다. 집에 가서 보호자와 상의해라.'], ['ark', '…….', 'sad']]);
    },
    async () => {
      await stage('tavern', { hero: [144, 184], face: 1, cast: [['b1', 'villager', 58, 176, { brain: BR.chat() }], ['b2', 'dwarf', 86, 174, { face: -1, brain: BR.chat() }], ['b3', 'merchant', 268, 200, { brain: BR.look() }]], load: ['zen'], music: 'sad' }); pose('ark', 'sit');
      await talk([['ark', '아빠한테 말하면 어떻게든 해주려고 할 거야. 근데 그러면…….', 'sad'], async () => { AU.fx('door'); act('zen', 'zen', 330, 186, { face: -1, wpn: 'zen' }); await move('zen', 206, 186, .9); facing('zen', 'ark'); }, ['zen', '그게 합격한 사람 표정이냐?']]); A('ark').fixed = null; G.player.set('stand'); AU.play('village');
      await talk([['ark', '젠!', 'happy'], ['zen', '내가 가르쳐준 건?'], ['ark', '계속했어. 매일. 다섯 해 동안.', 'smile'], ['zen', '다른 검식은?'], ['ark', '몰라. 가르쳐줄 사람이 없었으니까.'], ['zen', '멍청한 놈.', 'smile'], ['ark', '왜 욕해?', 'angry'], ['zen', '칭찬이다.'], ['zen', '그래서. 붙었는데 왜 죽을상이었지?'], ['ark', '……우리 집은 이 돈 못 내. 나 때문에 리나도 힘들어질 거고.', 'sad'], ['ark', '그냥 포기하는 게 맞을까?', 'sad'], ['zen', '그 정도밖에 안 되나.'], ['ark', '진짜 엄청 가고 싶다고!', 'angry'], ['zen', '그럼 왜 포기한다는 말을 하지?'], async () => { await mark('ark', 'dots', 1100); }, ['zen', '내가 다섯 해 전에 했던 말 기억나냐? 열세 살까지 검을 잡고 있으면 다시 생각해보겠다고 했지.'], ['zen', '이번에는 내가 약속을 지키지. 내일 아침, 나랑 아카데미아에 간다.']]);
    },
    async () => {
      await stage('office', { hero: [112, 188], cast: [['zen', 'zen', 142, 180, { wpn: 'zen' }], ['officer', 'officer', 204, 160, { face: -1 }]], load: ['edmond'], music: 'academy' });
      await talk([['officer', '젠 님. 앉으십시오. 입학 장학금은 이미 심사가 종료되었습니다.'], ['zen', '장학금을 달라는 게 아닙니다. 내가 지불하겠습니다.'], ['ark', '내 돈을 왜 네가 내?', 'shock'], ['zen', '네 돈이 아니니까 내가 내지.'], async () => { AU.fx('door'); act('edmond', 'edmond', -20, 196, {}); await move('edmond', 80, 196, .8); facing('ark', 'edmond'); facing('zen', 'edmond'); }, ['edmond', '이 아이가 그분입니까? 기본 상단베기 하나로 벨트하임가의 아이를 이겼다지요.', 'smile'], ['ark', '저 아직 된다고 안 했는데요. 그렇게 큰돈을 어떻게 받아.', 'sad']]); facing('zen', 'ark'); facing('ark', 'zen');
      await talk([['zen', '나는 네가 기사가 될 수 있을 거라고 생각하지 않았다. 솔직히 지금도 모르겠다.'], ['zen', '재능이 특별한 것도 아니고, 몸이 뛰어난 것도 아니고.'], ['ark', '그만 말해도 되지 않아?', 'angry'], ['zen', '그래도 네가 어디까지 가는지는 보고 싶다.', 'smile'], ['ark', '……나중에 돈 생기면 갚아도 돼?'], ['zen', '중간에 그만두지 마. 재능이 없다는 이유로. 남보다 느리다는 이유로. 누군가 너보다 훨씬 강하다는 이유로.'], ['zen', '그런 이유로 네가 먼저 포기하지 마라.'], ['ark', '그건 원래 안 할 건데.', 'smile'], ['zen', '그러니까 내가 돈을 내는 거다.']]); gainXp(30);
    }]
});
CHAPTERS.push({
  name: '동굴의 청룡', scenes: [
    async () => {
      wear('ark13', 'wood'); H.pot = Math.max(H.pot, 2); await stage('mountain', { hero: [50, 192], cast: [['zen', 'zen', 84, 186, { wpn: 'zen', face: -1 }]], music: 'cave' });
      await talk([['ark', '나도 따라갈래.'], ['zen', '안 돼.'], ['ark', '짐도 들게. 밥도 할게.'], ['zen', '할 줄 아냐?'], ['ark', '아니.'], ['zen', '그럼 더 안 돼.'], '사흘을 졸랐다.']); await caption('왕도 북서쪽의 오래된 산맥.\n광산에서 사람들이 사라졌다는 보고가 있었다.', 3000);
      await talk([['ark', '왜 검은 안 가르쳐줘?'], ['zen', '검보다 안 죽는 법이 먼저니까.'], ['zen', '위험하다고 하면 즉시 물러나. 전투에는 끼어들지 마.'], async () => { AU.play('battle'); }, ['bandit', '거기 둘, 짐 내려놔.', 'angry']]); const z = A('zen'); z.gone = 1; G.actors = G.actors.filter(a => !a.gone); await load_('bandit', 'bandit2', 'club', 'zen');
      let al; await fight({ foes: [['bandit', 300, 176, { hp: 110, atk: 10 }], ['bandit', 330, 206, { hp: 110, atk: 10 }], ['bandit2', 360, 190, { hp: 190, atk: 14 }]], maxAtk: 1, goal: '젠의 뒤에서 버틴다', hint: '젠이 앞에 선다. 무리하지 않는다', at: [70, 190], bgm: 'battle', setup: () => { G.actors = G.actors.filter(a => a.id !== 'zen'); al = new Ally('zen', 110, 186, { id: 'zen', dmg: 17 }); G.actors.push(al); for (const f of G.foes) f.tgt = Math.random() < .7 ? al : null; al.hurtFrom = (e) => { e.stagger?.(700); AU.clang(); addFx('spark', al.x + al.face * 10, al.z, 16, { row: 1 }); return 'parry'; }; } });
      al.set('stand'); al.armed = false; AU.play('cave'); facing('ark', 'zen'); await talk([['ark', '방금 어떻게 한 번에 넘어뜨린 거야?', 'happy'], ['zen', '비가 온다. 여기서 밤을 보내야겠다.']]); gainXp(10);
    },
    async () => {
      G.boss = null; await stage('cave', { hero: [160, 190], cast: [['zen', 'zen', 246, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: null }); pose('zen', 'sit'); pose('ark', 'down', 1); G.player.lamp = 0; await wait(900); await caption('한밤중', 1300); pose('ark', 'sit'); await wait(700); G.player.fixed = null; G.player.set('stand'); G.player.lamp = .7;
      await talk([['ark', '……멀리 안 가면 괜찮겠지.', 'close']]); await explore({ goal: '동굴 안쪽을 살핀다', to: [462, 184] });
      await talk([['ark', '여기 괜찮겠네.'], async () => { AU.fx('land'); shake(2, 200); await wait(200); }, ['ark', '우왓!', 'shock']]); AU.fx('crash'); shake(3, 500); await fade(1, 160); await wait(900);
    },
    async () => {
      await stage('icecave', { hero: [30, 190], opt: { props: [['dragon', 470, 196]] }, music: 'cave' }); G.player.lamp = .5; pose('ark', 'down', 1); await wait(1000); G.player.fixed = null; G.player.set('stand');
      await talk([['ark', '……마석? 차가워.'], ['ark', '여긴 뭐지…….']]); await explore({ goal: '빛을 따라간다', to: [300, 192] }); AU.play(null); G.cam.tx = 440; G.cam.sp = .0016; await wait(2200);
      await talk([['ark', '……용?', 'shock', { slow: 1 }], ['ark', '……죽은 거지?', 'shock', { slow: 1 }]]);
      for (let i = 0; i < 3; i++) { AU.fx('heart'); shake(1, 90); await wait(950 - i * 160); } const p = G.player; const orb = { x: 452, z: 190, y: 30 }; G.fx.push({ x: orb.x, z: 230, y: 0, t: 0, life: 4200, draw(g, cx) { const q = Math.min(1, this.t / 3600), x = 452 + (p.x - 452) * q * q, y = 160 - Math.sin(q * 3) * 26 + (p.z - 14 - 160) * q; g.fillStyle = '#78bce4'; const r = 2 + (G.t / 120 | 0) % 2; g.fillRect(Math.round(x - cx - r), Math.round(y - 1), r * 2 + 1, 3); g.fillRect(Math.round(x - cx - 1), Math.round(y - r), 3, r * 2 + 1); g.fillStyle = '#e8fafc'; g.fillRect(Math.round(x - cx - 1), Math.round(y - 1), 2, 2); } });
      cam(p, .002); await wait(1300); await talk([['ark', '잠깐. 오지 마.', 'shock']]); move('ark', p.x - 40, p.z, .9).then(() => { }, () => { }); await wait(1500);
      await talk([['ark', '젠!', 'shock']]); flash(120, '#b4e4f4'); AU.fx('dragon'); AU.fx('ice'); shake(3, 700); p.aura = 1; pose('ark', 'hurt', 1); await wait(500); pose('ark', 'down', 1); await wait(1200); await fade(1, 900); await caption('낮고, 깊고, 아주 오래된 무언가가 말했다.\n아크는 그것을 이해할 수 없었다.', 3400);
    },
    async () => {
      await stage('cave', { hero: [160, 190], cast: [['zen', 'zen', 236, 184, { face: -1, wpn: 'zen', noBack: 1 }]], music: 'tension' }); pose('zen', 'sit'); await talk([['ark', '……꿈?'], async () => { AU.tone(1319, .6, { type: 'sine', v: .05 }); G.player.aura = 1; await wait(1100); G.player.aura = 0; }, ['ark', '……젠.', 'shock'], async () => { A('zen').fixed = null; A('zen').set('stand'); AU.swing('blade'); }, ['zen', '왜.'], ['ark', '이거 봐.'], async () => { await move('zen', 186, 190); }, ['zen', '혼자 움직이지 말라고 했지!', 'angry'], ['ark', '화장실 가려고 한 건데!', 'angry'], ['zen', '드래곤과 얽힌 사람의 끝은 결코 좋지 못하다. 그것 하나는 모두가 안다.'], ['zen', '이해할 수 없으니까, 누군가는 너를 치료하려 하고 누군가는 연구하려고 할 거다.'], ['zen', '좋은 사람이 아닌 기사는 얼마든지 있어. 기사라는 건 강함의 경지지, 인격 시험을 통과한 게 아니다.'], ['ark', '그럼 누구한테 말해?', 'sad'], ['zen', '사람 앞에서 쓰지도 말고, 무슨 느낌이 있으면 나한테 먼저 말해.'], ['ark', '……근데 멋있긴 하네.', 'smile'], ['zen', '상황 파악 좀 해.'], async () => { AU.play(null); await wait(700); }, ['zen', '네 인생은 네 거다. 누가 뺏으려고 하든.', 'n', { slow: 1 }]]); prof('dragon', 17); gainXp(26);
    }]
});
