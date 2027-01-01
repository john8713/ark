'use strict';
// ───────── 퀘스트: 0 아직 / 1 진행 중 / 2 보고할 차례 / 3 완료 / 4 지나감 ─────────
const QUEST = {
  // 2장 · 왕도, 여덟 살
  doll: { n: '잃어버린 인형', ar: '왕도 큰길', who: '울고 있는 아이', d: '큰길에서 놀다가 인형을 떨어뜨렸다고 합니다. 분수대와 노점 근처를 찾아보세요.', g: '인형을 찾으세요', c: 1, xp: 20 },
  lamp: { n: '드워프에게 심부름', ar: '왕도 큰길', who: '마도등 가게 주인', d: '마도등에 들어갈 마석 받침을 드워프 대장장이에게 전해 달라고 합니다.', g: '드워프에게 전하세요', c: 1, xp: 18 },
  // 6장 · 왕도, 열세 살
  trip: { n: '여행 짐 꾸리기', ar: '왕도 큰길', who: '젠', main: 1, d: '젠을 따라가려면 짐부터 챙겨야 합니다. 상인에게 밧줄, 빵집에서 빵, 마도등 가게에서 등불을 사 오세요.', g: '준비물을 사세요', c: 3, xp: 30, pot: 1 },
  drain: { n: '하수도의 쥐 떼', ar: '왕도 뒷골목', who: '경비병', d: '뒷골목 하수도에 쥐 마물이 불어나 사람들이 지나다니지 못합니다.', g: '쥐 마물을 잡으세요', c: 6, kill: ['rat'], xp: 55, pot: 1 },
  report: { n: '백부장의 보고서', ar: '왕도 남문', who: '늙은 백부장', d: '북서쪽 광산에서 사람들이 사라지고 있다는 보고서입니다. 백부장이 젠에게 전해 달라고 했습니다.', g: '젠에게 전하세요', c: 1, xp: 45 },
  // 10장 · 모험가 길드
  sewer: { n: '하수도 청소', ar: '모험가 길드', who: '길드 접수 직원', main: 1, d: 'F급 의뢰입니다. 왕도 하수도에 들끓는 쥐 마물을 치우세요.', g: '쥐 마물을 잡으세요', c: 12, kill: ['rat'], xp: 40, pot: 1 },
  goblin: { n: '숲길의 고블린', ar: '모험가 길드', who: '길드 접수 직원', main: 1, d: '왕도 밖 숲길에서 고블린과 산적이 짐마차를 습격합니다. 숲길을 끝까지 정리하세요.', g: '숲길의 무리를 몰아내세요', c: 8, kill: ['goblin', 'bandit'], xp: 60, pot: 1 },
  herb: { n: '상처에 듣는 약초', ar: '모험가 길드', who: '약초상', d: '농장 뒷산에서 자라는 흰 꽃 약초가 필요하다고 합니다.', g: '약초를 캐세요', c: 5, xp: 75, pot: 2 },
  wolf: { n: '농장을 노리는 늑대', ar: '모험가 길드', who: '의뢰 게시판', d: '왕도 외곽 농장에 늑대 마물이 내려와 가축을 물어 갑니다. 농장 뒷산을 살펴보세요.', g: '늑대 마물을 잡으세요', c: 5, kill: ['wolf'], xp: 85 },
  roen: { n: '로엔과 멧돼지', ar: '모험가 길드', who: '로엔', d: '혼자 잡기엔 벅찬 멧돼지 마물이 있다며 로엔이 같이 가자고 했습니다. 숲 안쪽으로 가세요.', g: '로엔과 함께 멧돼지를 잡으세요', c: 1, kill: ['boar'], xp: 110, pot: 1 },
  // 11장 · 아카데미아
  parts: { n: '굴러간 톱니바퀴', ar: '아카데미아 교정', who: '베르나르', d: '베르나르의 발명품이 또 터졌습니다. 교정 여기저기로 튄 부품을 주워 주세요.', g: '부품을 주우세요', c: 4, xp: 90 },
  rematch: { n: '에리안의 재대결', ar: '아카데미아 교정', who: '에리안', d: '입학시험에서 겨뤘던 에리안이 다시 한번 붙자고 합니다. 훈련장에서 기다리고 있습니다.', g: '에리안과 겨루세요', c: 1, xp: 130 },
  garden: { n: '실습장의 불청객', ar: '아카데미아 교정', who: '약초학 학생', d: '뒷산 약초 실습장에 고블린이 들어왔습니다. 교수님이 알기 전에 쫓아내 달라고 합니다.', g: '고블린을 쫓아내세요', c: 5, kill: ['goblin'], xp: 100, pot: 1 },
  // 13장 · 파르디아
  cargo: { n: '떠내려간 보급품', ar: '파르디아 해변', who: '뱃사람', d: '파도에 보급 자루가 쓸려 갔습니다. 해변을 돌며 주워 오세요.', g: '보급 자루를 주우세요', c: 4, xp: 110, pot: 1 },
  crab: { n: '모래톱의 집게발', ar: '파르디아 해변', who: '겁먹은 학생', d: '북쪽 모래톱에 게 마물이 버티고 있어서 물을 못 뜬다고 합니다.', g: '게 마물을 잡으세요', c: 3, kill: ['crab'], xp: 140, pot: 1 },
  // 15장 · 겨울의 왕도
  parcel: { n: '눈길에 쏟아진 짐', ar: '눈 내리는 왕도', who: '짐꾼', d: '짐마차가 미끄러져 소포가 길에 흩어졌습니다. 눈에 파묻히기 전에 주워야 합니다.', g: '소포를 주우세요', c: 5, xp: 160 },
  snowwolf: { n: '겨울 숲의 늑대', ar: '모험가 길드', who: '길드 접수 직원', d: '먹이가 떨어진 늑대 마물이 왕도 근처까지 내려왔습니다. 오랜만에 길드 일을 돕기로 했습니다.', g: '늑대 마물을 잡으세요', c: 7, kill: ['wolf'], xp: 210, pot: 1 },
  raid: { n: '눈길의 산적', ar: '눈 내리는 왕도', who: '경비병', d: '겨울 장사꾼을 노리는 산적들이 숲길에 숨어 있습니다. 경비대만으로는 손이 모자랍니다.', g: '산적을 물리치세요', c: 6, kill: ['bandit', 'bandit2'], xp: 230, pot: 1 },
  // 19장 · 실버크레스트
  woodsword: { n: '부러진 목검', ar: '실버크레스트 훈련장', who: '테레시아', d: '대련에서 부러진 목검이 훈련장 곳곳에 굴러다닙니다. 가레스 교관이 밟기 전에 치우세요.', g: '부러진 목검을 주우세요', c: 5, xp: 220, pot: 1 },
  chair: { n: '도망치는 의자', ar: '아카데미아 작업실', who: '베르나르', d: '부르면 오라고 만든 의자가 도망만 다닙니다. 작업실 안에서 붙잡으세요.', g: '의자를 붙잡으세요', c: 3, xp: 240 },
  // 22장 · 2년의 여행
  net: { n: '찢어진 그물', ar: '서쪽 어촌', who: '어부', d: '게 마물이 그물을 모조리 찢어 놓았습니다. 갯바위에 자리 잡은 놈들을 몰아내세요.', g: '게 마물을 잡으세요', c: 3, kill: ['bcrab'], xp: 330, pot: 1 },
  mine: { n: '불 꺼진 갱도', ar: '산속 광산 마을', who: '광부', d: '쥐 떼가 등불을 갉아먹어 아무도 갱도에 들어가지 못합니다.', g: '쥐 떼를 쫓아내세요', c: 8, kill: ['bigrat'], xp: 330, pot: 1 },
  grain: { n: '봄을 위한 씨앗', ar: '무너진 변경 마을', who: '마을 사람', d: '산사태로 창고가 무너졌습니다. 흙더미에서 씨앗 자루를 끌어내세요.', g: '씨앗 자루를 찾으세요', c: 5, xp: 320 },
  // 24장 · 하르덴
  amulet: { n: '아빠가 두고 간 짐', ar: '하르덴', who: '울먹이는 아이', d: '숲으로 간 병사의 짐이 바람에 흩어졌습니다. 아이 대신 모아 주세요.', g: '흩어진 물건을 주우세요', c: 4, xp: 380 },
  patrol: { n: '성벽 밖의 늑대', ar: '하르덴', who: '경비병', d: '병력이 비어 성벽 밖 늑대 마물을 막을 사람이 없다고 합니다.', g: '늑대 마물을 쫓아내세요', c: 6, kill: ['dwolf'], xp: 440, pot: 2 },
  // 26장 · 왕도 시장
  snacks: { n: '용의 군것질', ar: '왕도 시장', who: '리온', d: '리온이 시장의 먹을 것을 하나씩 다 가져오라고 합니다. 안 가져오면 무슨 일이 생길지 모릅니다.', g: '간식을 사세요', c: 4, xp: 400 },
  gang: { n: '뒷골목 패거리', ar: '왕도 시장', who: '옷 가게 주인', d: '패거리가 가게마다 돈을 뜯어 갑니다. 분수 뒤쪽 골목에 모여 있다고 합니다.', g: '패거리를 혼내 주세요', c: 4, kill: ['thugx'], xp: 480, pot: 1 },
  // 27장 · 리엔
  graves: { n: '언덕 위의 돌무덤', ar: '리엔 마을', who: '마르타', d: '다들 무서워서 무덤을 돌보지 못했습니다. 굴러 나온 돌을 다시 올려 두세요.', g: '무덤의 돌을 주우세요', c: 4, xp: 500, pot: 1 },
  // 29장 · 에테르나
  shards: { n: '밟으면 터지는 수정', ar: '에테르나', who: '당황한 마법사', d: '부유등이 깨져 수정 조각이 거리에 흩어졌습니다. 누가 밟기 전에 주워야 합니다.', g: '수정 조각을 주우세요', c: 5, xp: 540, pot: 1 },
  labgolem: { n: '말 안 듣는 골렘', ar: '에테르나', who: '노마법사', d: '마법을 튕겨 내는 골렘 두 기가 실험실에서 날뜁니다. 검으로 멈추는 수밖에 없습니다.', g: '골렘을 멈추세요', c: 2, kill: ['golem'], xp: 620, pot: 1 },
  // 31장 · 왕도의 하루
  bouquet: { n: '날아간 꽃다발', ar: '왕도 시장', who: '꽃집 할머니', d: '바람에 꽃다발이 풀려 꽃이 날아갔습니다. 세리아가 함께 줍겠다고 나섰습니다.', g: '꽃을 주우세요', c: 5, xp: 560 },
  rookie: { n: '제자리걸음', ar: '왕도 시장', who: '어린 후보생', d: '실버크레스트 2년 차 후보생이 한 수 가르쳐 달라고 합니다. 예전의 아크를 보는 것 같습니다.', g: '후보생의 검을 받아 주세요', c: 1, xp: 640, kill: ['rookie'] }
};
// 지금까지의 상황. 앞으로 일어날 일은 적지 않는다.
const STORY = [
  ['리엔 마을 · 여덟 살', '여섯 살 때 본 기사처럼 되고 싶어 매일 목검을 휘두른다. 제대로 가르쳐 준 사람은 아직 없다.', '검을 연습하세요'],
  ['왕도 레온하르트 · 여덟 살', '아버지를 따라 온 가족이 왕도에 왔다. 아크에게는 처음 보는 것투성이다.', '왕도를 둘러보세요'],
  ['리엔 마을 · 여덟 살', '왕도에서 견습기사 젠에게 도움을 받았다. 열세 살 때까지 검을 안 그만두면 가르쳐 주는 걸 생각해 보겠다고 했다.', '매일 검을 휘두르세요'],
  ['왕도 레온하르트 · 열세 살', '젠에게 배운 기본을 5년 동안 지켰다. 이제 혼자서 왕립 아카데미아 입학시험을 치른다.', '입학시험을 치르세요'],
  ['왕도 레온하르트 · 열세 살', '상단베기 한 번으로 에리안을 이겼다. 시험은 모두 끝났고, 합격자 명단이 붙었다.', '입학 절차를 밟으세요'],
  ['왕도와 북서쪽 산 · 열세 살', '젠이 등록금을 내 주어 입학할 수 있게 됐다. 입학까지 남은 네 달 동안 젠을 따라다니기로 했다.', '젠과 의뢰를 떠나세요'],
  ['산길 · 열세 살', '동굴 깊은 곳에서 죽은 용을 보았다. 그 뒤로 오른손등에 푸른 용의 문양이 생겼다. 젠과 둘만의 비밀이다.', '왕도로 돌아가세요'],
  ['왕립 아카데미아 · 열세 살', '기사 레비안에게 왼팔을 잃었다. 그래도 포기하지 않고 한 손으로 다시 검을 배우며 입학했다.', '수업을 따라가세요'],
  ['리엔 마을 · 열세 살', '부모님이 돌아가시고 젠도 사라졌다. 아카데미아를 그만두고 동생 리나와 둘이 산다.', '리나와 지내세요'],
  ['모험가 길드 · 열세 살', '리나마저 잃고 마을을 떠났다. 용의 힘으로 겨우 살아남아 왕도에서 F급 모험가가 됐다.', '의뢰를 하며 살아가세요'],
  ['왕립 아카데미아 · 열네 살', '베르나르의 말에 다시 꿈을 꾸게 됐다. 이번에는 최우수 장학생으로 아카데미아에 돌아왔다.', '아카데미아에서 지내세요'],
  ['왕립 아카데미아 · 열다섯 살', '베르나르가 만든 마도의수 덕분에 두 손으로 검을 잡는다. 견습기사 아린의 특별수업이 열린다.', '아린의 검술을 보세요'],
  ['파르디아 섬 · 열여섯 살', '아린에게 검을 배우며, 젠이 사라지기 전 무언가를 쫓고 있었다는 말을 들었다. 이제 졸업시험이다.', '졸업시험을 치르세요'],
  ['파르디아 섬 · 열여섯 살', '섬의 동굴에서 개체값 2381의 마족과 마주쳤다. 마족은 아크에게서 용의 냄새가 난다고 했다.', '마족과 맞서세요'],
  ['겨울의 왕도 · 열여섯 살', '용의 힘으로 마족을 쓰러뜨렸고 왼팔이 돌아왔다. 견습기사를 길러 내는 로얄 실버크레스트에서 초대장을 보냈다.', '선발평가를 준비하세요'],
  ['지하 시험장 · 열여섯 살', '새 검 ‘아주르’를 들고 선발평가를 보러 간다. 열 명 중 두세 명만 남는 곳이다.', '선발평가를 치르세요'],
  ['겨울의 왕도 · 열여섯 살', '선발평가에서 살아남았다. 마지막 상대는 로엔이었다. 아크는 그를 베었다.', '왕도의 거리를 걸으세요'],
  ['왕궁 · 열여섯 살', '리제트, 카이렌과 함께 로얄 실버크레스트의 후보생이 됐다. 왕궁에서 환영회가 열린다.', '환영회에 가세요'],
  ['실버크레스트 · 열여섯 살', '모래시계를 받았다. 5년 안에 견습기사가 되지 못하면 떠나야 한다. 훈련이 시작됐다.', '훈련을 견디세요'],
  ['실버크레스트 · 열여덟 살', '리제트가 여섯 달 만에 견습기사가 됐다. 아크는 셋 중 가장 느리다.', '훈련을 계속하세요'],
  ['왕도 · 열여덟 살', '젠이 돌아왔다. 검으로 뭘 하고 싶은지 물었는데, 아크는 대답하지 못했다.', '이유를 생각하세요'],
  ['왕국 곳곳 · 열여덟~스무 살', '미라를 찾아가 로엔의 마지막을 말했다. 검을 드는 이유를 찾으러 왕도를 떠난다.', '여행을 하세요'],
  ['왕도 · 스무 살', '한 번의 시험으로 견습기사가 됐다. 레비안에게 직접 이유를 묻고, 용의 힘이 뭔지 알아내고 싶다.', '친구들을 만나세요'],
  ['로스타인 · 스무 살', '베르나르는 국왕의 숨은 아들, 세리아는 왕녀였다. 견습기사로서 첫 임무를 기다린다.', '첫 임무에 나가세요'],
  ['검은 평야 · 스무 살', '흑마법으로 되살아난 본드래곤에게 세린과 도벨을 잃었다. 용의 힘이 다시 커지고 있다.', '본드래곤에 맞서세요'],
  ['왕도 · 스무 살', '붉은 용이 본드래곤을 없앴다. 용의 힘은 불행을 먹고 자란다고 했다. 기사 가이아스를 만났다.', '왕도로 돌아오세요'],
  ['리엔 마을 · 스무 살', '붉은 용 리온이 숙소에 눌러앉았다. 두 번째 임무의 장소는 아크의 고향이다.', '실종 사건을 조사하세요'],
  ['왕도 · 스무 살', '리엔의 실종자들은 돌아오지 못했다. 누군가 일부러 불행을 모으고 있다.', '배후를 쫓으세요'],
  ['마도연방 · 스무 살', '마신을 불러내려는 300년 된 조직, 크로우즈와 부딪쳤다. 다음 단서는 외국에 있다.', '세르아니아를 조사하세요'],
  ['에테르나 외곽 · 스무 살', '마법사 셀레네가 리온의 제자가 됐다. 레비안이 뒤를 따르고 있다. 단서는 폐공동묘지에 있다.', '폐공동묘지를 조사하세요'],
  ['왕도 · 스무 살', '지파장 슈텐베르크를 물리쳤고, 레비안에게서 이유의 일부를 들었다. 며칠 쉬라는 명을 받았다.', '왕도에서 쉬세요'],
  ['벨로른 수도원 · 스무 살', '젠과 아린이 결혼했고, 세리아와는 가까워졌다. 리제트와 함께하는 임무가 내려왔다.', '수도원을 조사하세요']
];
const qs = id => H.q[id]?.s | 0, qn = id => H.q[id]?.n | 0;
function qStart(id) { H.q[id] = { s: 1, n: 0, got: [] }; toast('퀘스트 시작: ' + QUEST[id].n, 'y'); AU.ui('got'); saveGame(); }
function qAdd(id, n = 1, key) { const q = H.q[id]; if (!q || q.s !== 1) return; if (key !== undefined) { if (q.got.includes(key)) return; q.got.push(key); } q.n = Math.min(QUEST[id].c, q.n + n); if (QUEST[id].c > 1) toast(`${QUEST[id].n} ${q.n}/${QUEST[id].c}`, 'n'); if (q.n >= QUEST[id].c) { q.s = 2; toast('목표 달성: ' + QUEST[id].n, 'y'); AU.ui('up'); if (G.controls) G.roamAfter?.(); } saveGame(); }
function qDone(id) { const q = H.q[id]; if (!q || q.s === 3) return; q.s = 3; const d = QUEST[id]; toast('퀘스트 완료: ' + d.n, 'g'); AU.ui('got'); gainXp(d.xp, 'quest'); if (d.pot) { H.pot += d.pot; toast('회복약 +' + d.pot, 'n'); } saveGame(); }
function questKill(k) { for (const id in H.q) if (H.q[id].s === 1 && QUEST[id]?.kill?.includes(k)) qAdd(id); }
const questReady = () => { for (const k in H.q) if (H.q[k].s === 2) return true; return false; };
// ── 퀘스트 창
function questList() { const r = [{ story: 1, s: 1 }]; if (H.spin) spList(r); else if (H.hunt) r.push({ hunt: H.hunt, s: huntReady() ? 2 : 1 }); for (const w of [[1, 2], [3], [4]]) for (const id in QUEST) if (w.includes(qs(id))) r.push({ id, s: qs(id) }); return r; }
const QPG = 6;
function drawQuests(g, m) {
  const L = questList(); m.i = clamp(m.i, 0, L.length - 1); const p0 = Math.floor(m.i / QPG) * QPG;
  L.slice(p0, p0 + QPG).forEach((e, i) => { const on = p0 + i === m.i, y = 38 + i * 27, p = hot(10, y, 130, 27, () => { m.i = p0 + i; AU.ui('move'); }); nine(g, on || p ? 'slot_on' : 'slot', 12, y, 126, 25); icon(g, e.story ? 'menu' : e.hunt ? e.hunt.ic || 'paw' : e.s === 3 ? 'q_done' : e.s === 2 ? 'bang' : e.s === 4 ? 'lock' : 'quest', 20, y + 4); text(g, fit(e.story ? '지금까지의 이야기' : e.hunt ? e.hunt.nm || KN[e.hunt.k] + ' 사냥' : QUEST[e.id].n, 91, 9), 38, y + 6, on ? 'y' : e.s >= 3 ? 'd' : 'w', 9); });
  pager(g, m, p0 / QPG, Math.ceil(L.length / QPG), 28, 202);
  const e = L[m.i], X = 146; let y = 40; const head = s => text(g, textW(s) > 158 ? fit(s, 158, 9) : s, X, textW(s) > 158 ? y + 2 : y, 'y', textW(s) > 158 ? 9 : 11), para = (s, c = 'w', max = 9) => { for (const l of wrap(s, 156).slice(0, max)) { text(g, l, X, y, c); y += 15; } };
  if (e.story) { const st = STORY[H.ch], c = CHAPTERS[H.ch]; head(`${chNo(H.ch)} ${c.name}`); y += 16; text(g, st[0], X, y, 'd', 9); y += 16; para(st[1]); y += 5; text(g, '지금 할 일', X, y, 'g', 9); y += 13; para(G.obj?.s || (/살아가세요$|찾아보세요$|둘러보세요$/.test(st[2]) ? '정해진 일은 없습니다.' : st[2]), 'y', 3); if (L.length === 1) { y = 184; ['느낌표가 떠 있는 사람에게', '말을 걸면 퀘스트를', '받을 수 있습니다.'].forEach((t, i) => text(g, t, X, y + i * 12, 'd', 9)); } return; }
  if (e.hunt?.nm) { const h = e.hunt; head(h.nm); y += 16; text(g, h.sub, X, y, 'd', 9); y += 16; para(h.d); if (h.g2) { y += 5; text(g, '목표', X, y, 'g', 9); y += 13; const rt = h.c ? `${Math.min(h.n, h.c)}/${h.c}` : ''; text(g, fit(e.s === 2 ? h.g3 || '조합으로 돌아가세요' : h.g2, 150 - textW(rt)), X, y, 'y'); if (rt) text(g, rt, 302, y, e.s === 2 ? 'n' : 'w', 11, 2); y += 20; } if (h.rw) { text(g, '보상', X, y, 'g', 9); y += 13; text(g, fit(h.rw, 158, 9), X, y, 'w', 9); } return; }
  if (e.hunt) { const h = e.hunt; text(g, KN[h.k] + ' 사냥', X, y, 'y'); y += 16; text(g, '사냥 의뢰판', X, y, 'd', 9); y += 16; para(`${h.f}에 ${iga(KN[h.k])} 늘어났습니다. 수를 줄여 달라는 의뢰입니다.`); y += 5; text(g, '목표', X, y, 'g', 9); y += 13; text(g, e.s === 2 ? '의뢰판으로 돌아가세요' : '마물을 잡으세요', X, y, 'y'); text(g, `${h.n}/${h.c}`, 302, y, e.s === 2 ? 'n' : 'w', 11, 2); y += 20; text(g, '보상', X, y, 'g', 9); y += 13; text(g, `은화 ${h.g} · 경험치 ${h.x}`, X, y, 'w'); return; }
  const q = QUEST[e.id], st = H.q[e.id]; head(q.n); y += 16; text(g, fit(`${q.ar} · ${q.who}`, 158, 9), X, y, 'd', 9); y += 16; para(q.d, 'w', 6); y += 5; text(g, '목표', X, y, 'g', 9); y += 13; { const cn = q.c > 1 && e.s !== 2, t = e.s === 2 ? q.who + '에게 알리세요' : q.g; text(g, fit(t, cn ? 118 : 158), X, y, e.s >= 3 ? 'd' : 'y'); } if (q.c > 1 && e.s !== 2) text(g, `${st.n}/${q.c}`, 302, y, st.n >= q.c ? 'n' : 'w', 11, 2); y += 20;
  text(g, '보상', X, y, 'g', 9); y += 13; text(g, `경험치 ${q.xp}` + (q.pot ? ` · 회복약 ${q.pot}` : ''), X, y, 'w'); text(g, ['', '진행 중', '보고할 차례', '완료', '기한이 지났습니다'][e.s], 302, 218, e.s === 3 ? 'n' : e.s === 4 ? 'd' : 'y', 9, 2);
}
// ───────── 자유 행동: 여러 곳을 오가며 사람을 만나고 퀘스트를 한다 ─────────
// 퀘스트를 주는 사람의 대화
const giver = (id, t) => async a => {
  const s = qs(id), q = QUEST[id]; if (s === 0) { await talk(t.ask); if (q.main) { qStart(id); if (t.yes) await talk(t.yes); return; } const c = await chooseOne(`‘${q.n}’ 퀘스트를 맡을까요?`, ['맡는다', '다음에 한다']); if (c === 0) { qStart(id); await talk(t.yes || [['ark', '제가 해 볼게요.']]); if (q.past && H.got?.[q.past + '_' + H.ch]) { await talk(t.past); qAdd(id); } } else if (t.no) await talk(t.no); return; }
  if (s === 1) return talk(t.wait); if (s === 2) { await talk(t.done); qDone(id); return; } return talk(t.after || t.wait);
};
const qMark = id => { const s = qs(id); return s === 0 ? 'bang' : s === 2 ? 'q_done' : null; };
const item = (id, key, ic, x, z, label, after) => qs(id) === 1 && !H.q[id].got.includes(key) && { x, z, kind: 'item', ic, label, f: async a => { a.gone = 1; AU.ui('up'); qAdd(id, 1, key); if (after) await talk(after); } };
// 하나 마나 한 말은 화면에 띄우지 않는다
const idleObj = (s, side) => !s || /(둘러보세요|찾아보세요)$/.test(s) || side && /돌아가세요$/.test(s) ? null : s;
const roam = o => (o = wildify(o), beat('roam', lv => roam0(o, lv), async L => { const m = o.maps[L.m?.cur || o.start]; await stage(m.scene, { hero: [L.p?.[0] ?? m.hero[0], L.p?.[1] ?? m.hero[1]], cast: m.cast?.() || [], opt: m.opt || {}, open: 0 }); G.roam = null; G.fade = 1; }, () => ({ p: body(G.player), m: { cur: G.rl } })));
async function roam0(o, lv) {
  const id = RUN; let cur = o.start, from = null, carry = null; G.roam = o; const seen = {}; if (lv?.m && o.maps[lv.m.cur]) { cur = lv.m.cur; from = lv.m.from; Object.assign(seen, lv.m.seen); } else lv = null;
  for (; ;) {
    const m = o.maps[cur], sp = lv?.p ? lv.p : (from && m.from?.[from]) || m.hero, L = lv, clr = !!(lv && lv.m.clr); lv = null; G.rl = cur; G.rs = { cur, from, seen, clr, at: [sp[0], sp[1]] }; if (G.fade < 1) await fade(1, 280); await stage(m.scene, { hero: [sp[0], sp[1]], face: sp[2] || 1, cast: m.cast?.() || [], load: m.load || [], opt: m.opt || {}, open: 0, music: m.foes && !clr ? 'battle' : m.music }); G.gray = m.gray || 0; chk(id); const wd = !!m.wild; let died = 0; if (wd) { await wildOn(m, cur); if (carry && !L) { const p = G.player; [p.hp, p.mp, p.sp] = carry; } if (L) { setBody(G.player, L.p); const a = A('mate'); if (a) { a.x = clamp(L.p[0] - 26, 14, G.scene.w - 14); a.z = L.p[1]; } } G.onDeath = () => { died = G.t; }; } carry = null; fade(0, 380).catch(() => { });
    if (m.name && !seen[cur]) { seen[cur] = 1; toast(m.name, 'w'); }
    if (m.foes && !clr) { G.rs.clr = false; await fight({ lv: L, foes: m.foes(), goal: m.goal, at: [sp[0], sp[1]], bgm: 'battle', maxAtk: m.maxAtk || 2, setup: m.setup, hint: m.fhint }); AU.play(m.music || 'city'); if (m.cleared) await m.cleared(); G.rs.clr = true; if (m.then) { from = cur; cur = m.then; continue; } }
    let go = null; const T = {}, N = m.npc || {}; const leave = async (st, a) => {
      if (st.need && !st.need()) return talk(st.wait || []); if (azNeed(nextScene())) { AU.ui('no'); toast('장비창에서 바꿔 착용할 수 있습니다', 'n'); return talk(['다음 이야기에서는 아주르가 꼭 필요합니다.\n아주르를 착용하고 다시 와 주세요.']); } const act_ = Object.keys(QUEST).filter(k => qs(k) === 1 || qs(k) === 2), late = act_.filter(k => (o.quests || []).includes(k));
      if (late.length) { const c = await chooseOne(`아직 끝내지 않은 퀘스트가 ${late.length}개 있습니다.\n지금 넘어가면 다시 할 수 없습니다. 이야기를 진행할까요?`, ['이야기를 진행한다', '조금 더 둘러본다']); if (c) return; } else if (st.ask) { const c = await chooseOne(st.ask, ['네', '조금 더 둘러본다']); if (c) return; }
      if (st.talk) await talk(st.talk); go = '*'; G.exDone = true;
    };
    const O = { after: null }, add = (k, x) => { const s = new Spot({ id: k, ...x }); s.f = null; G.actors.push(s); T[k] = x.f; return s; }; G.roamGo = k => { go = k; G.exDone = true; };
    const visit = x => async a => { const no = x.lock?.(); if (no) return talk([].concat(no)); if (x.pick) { const l = x.pick().filter(q => q[2] !== false), c = await chooseOne('어디로 갈까요?', [...l.map(q => q[0]), '그만둔다']); if (c >= l.length) return; G.roamGo(l[c][1]); } else G.roamGo(x.to); };
    const sync = live => { for (const x of (m.spots?.() || []).filter(Boolean)) { const k = x.id || 'sp_' + x.x + '_' + x.z; if (A(k)) continue; const s = add(k, { ic: x.kind === 'see' ? null : 'door', ...x, f: x.f || visit(x) }); if (live) bindTalk(s, T[k], O); } }; sync(0);
    const S = o.story, here = S.map === cur; if (here && S.spot) add('story', { ic: 'door', label: S.label, x: S.spot[0], z: S.spot[1], f: a => leave(S, a) });
    for (const k in N) { const n = N[k]; T[k] = n.f; const a = A(k); if (a) a.label = n.label || '말을 건다'; }
    if (here && S.npc) { const f0 = T[S.npc]; T[S.npc] = async a => { if (f0) { const r = await f0(a); if (r !== 'next') return; } await leave(S, a); }; if (A(S.npc)) A(S.npc).label = S.label || '말을 건다'; }
    const after = () => { if ((o.quests || []).some(k => qs(k) > 0)) hint(null); for (const k in N) { const a = A(k); if (a) a.mark = N[k].mark ? N[k].mark() : null; } G.actors = G.actors.filter(a => !(a.spot && a.gone)); sync(1); if (here) { const ok = !S.need || S.need(); const p = S.spot || (A(S.npc) && [A(S.npc).x, A(S.npc).z]); G.goal = ok && p ? { x: p[0], z: p[1] } : null; if (ok && S.npc && A(S.npc) && !A(S.npc).mark) A(S.npc).mark = 'talk'; objective(idleObj(ok ? S.goal : S.todo ?? S.goal)); } else { G.goal = null; objective(idleObj(m.obj, 1)); } if (G.obj) G.obj.t = 1; };
    O.after = after; G.roamAfter = after; if (wd) wildBind(O); await explore({ armed: !!m.foes || wd, talk: T, tick: wd ? wildTick : null, done: wd ? () => died && G.t - died > 1100 : null, after, hint: seen.h || H.got?.qtip ? null : ((H.got ||= {}).qtip = 1, '느낌표가 떠 있는 사람에게 말을 걸면 퀘스트를 받을 수 있습니다.'), hintMs: 6000, music: m.music }); seen.h = 1; endTalk(); G.roamAfter = null; if (wd) { const p = G.player; G.onDeath = G.onGuard = G.onEvade = G.onParry = null; G.boss = null; if (died) { p.go('dead', 'down'); AU.play(null); const c = await deathMenu(); chk(id); if (c === 1) { toTitle(); throw new Abort(); } if (H.hunt) saveGame(); continue; } carry = [p.hp, p.mp, p.sp]; } if (go === '*') break; from = cur === go ? null : cur; cur = go;
  }
  for (const k of o.quests || []) if (qs(k) === 1 || qs(k) === 2) H.q[k].s = 4; if (huntReady()) huntPay(); H.hunt = null; G.roam = null; G.wild = null; saveGame(); await fade(1, 350);
}
