'use strict';
// ───────── 퀘스트: 0 아직 / 1 진행 중 / 2 보고할 차례 / 3 완료 / 4 지나감 ─────────
const QUEST = {
  // 2장 · 왕도, 여덟 살
  doll: { n: '잃어버린 인형', ar: '왕도 큰길', who: '울고 있는 아이', d: '큰길에서 놀다가 인형을 떨어뜨렸다고 한다. 분수대와 노점 근처를 찾아보자.', g: '인형을 찾는다', c: 1, xp: 20 },
  lamp: { n: '드워프에게 심부름', ar: '왕도 큰길', who: '마도등 가게 주인', d: '마도등에 들어갈 마석 받침을 드워프 대장장이에게 전해 달라고 한다.', g: '드워프에게 전한다', c: 1, xp: 18 },
  // 6장 · 왕도, 열세 살
  trip: { n: '여행 짐 꾸리기', ar: '왕도 큰길', who: '젠', main: 1, d: '젠을 따라가려면 짐부터 챙겨야 한다. 상인에게 밧줄을, 빵집 아주머니에게 빵을, 마도등 가게에서 등불을 사 오자.', g: '준비물을 산다', c: 3, xp: 30, pot: 1 },
  drain: { n: '하수도의 쥐 떼', ar: '왕도 뒷골목', who: '경비병', d: '뒷골목 하수도에 쥐 마물이 불어나 사람들이 지나다니지 못한다.', g: '쥐 마물을 잡는다', c: 6, kill: ['rat'], xp: 55, pot: 1 },
  report: { n: '백부장의 보고서', ar: '왕도 남문', who: '늙은 백부장', d: '북서쪽 광산에서 사람들이 사라지고 있다는 보고서다. 백부장이 젠에게 전해 달라고 했다.', g: '젠에게 전한다', c: 1, xp: 45 },
  // 10장 · 모험가 길드
  sewer: { n: '하수도 청소', ar: '모험가 길드', who: '길드 접수 직원', main: 1, d: 'F급 의뢰. 왕도 하수도에 들끓는 쥐 마물을 치운다.', g: '쥐 마물을 잡는다', c: 12, kill: ['rat'], xp: 40, pot: 1 },
  goblin: { n: '숲길의 고블린', ar: '모험가 길드', who: '길드 접수 직원', main: 1, d: '왕도 밖 숲길에서 고블린과 산적이 짐마차를 습격한다. 숲길을 끝까지 정리한다.', g: '숲길의 무리를 몰아낸다', c: 8, kill: ['goblin', 'bandit'], xp: 60, pot: 1 },
  herb: { n: '상처에 듣는 약초', ar: '모험가 길드', who: '약초상', d: '농장 뒷산에서 자라는 흰 꽃 약초가 필요하다고 한다.', g: '약초를 캔다', c: 5, xp: 75, pot: 2 },
  wolf: { n: '농장을 노리는 늑대', ar: '모험가 길드', who: '의뢰 게시판', d: '왕도 외곽 농장에 늑대 마물이 내려와 가축을 물어 간다. 농장 뒷산을 살펴보자.', g: '늑대 마물을 잡는다', c: 5, kill: ['wolf'], xp: 85 },
  roen: { n: '로엔과 멧돼지', ar: '모험가 길드', who: '로엔', d: '혼자 잡기에는 벅찬 멧돼지 마물이 있다며 로엔이 함께 가자고 했다. 숲 안쪽으로 간다.', g: '로엔과 함께 멧돼지를 잡는다', c: 1, kill: ['boar'], xp: 110, pot: 1 },
  // 11장 · 아카데미아
  parts: { n: '굴러간 톱니바퀴', ar: '아카데미아 교정', who: '베르나르', d: '베르나르의 발명품이 또 터졌다. 교정 여기저기로 튄 부품을 주워 주자.', g: '부품을 줍는다', c: 4, xp: 90 },
  rematch: { n: '에리안의 재대결', ar: '아카데미아 교정', who: '에리안', d: '입학시험에서 겨뤘던 에리안이 다시 한번 붙자고 한다. 훈련장에서 기다리고 있다.', g: '에리안과 겨룬다', c: 1, xp: 130 },
  garden: { n: '실습장의 불청객', ar: '아카데미아 교정', who: '약초학 학생', d: '뒷산 약초 실습장에 고블린이 숨어들었다. 교수님께 말하기 전에 쫓아내 달라고 한다.', g: '고블린을 쫓아낸다', c: 5, kill: ['goblin'], xp: 100, pot: 1 },
  // 13장 · 파르디아
  cargo: { n: '떠내려간 보급품', ar: '파르디아 해변', who: '뱃사람', d: '파도에 보급 자루가 쓸려 갔다. 해변을 돌며 주워 오자.', g: '보급 자루를 줍는다', c: 4, xp: 110, pot: 1 },
  crab: { n: '모래톱의 집게발', ar: '파르디아 해변', who: '겁먹은 학생', d: '북쪽 모래톱에 게 마물이 버티고 있어 물을 길으러 갈 수 없다고 한다.', g: '게 마물을 잡는다', c: 3, kill: ['crab'], xp: 140, pot: 1 },
  // 15장 · 겨울의 왕도
  parcel: { n: '눈길에 쏟아진 짐', ar: '눈 내리는 왕도', who: '짐꾼', d: '짐마차가 미끄러져 소포가 길에 흩어졌다. 눈에 파묻히기 전에 주워야 한다.', g: '소포를 줍는다', c: 5, xp: 160 },
  snowwolf: { n: '겨울 숲의 늑대', ar: '모험가 길드', who: '길드 접수 직원', d: '먹이가 떨어진 늑대 마물이 왕도 근처까지 내려왔다. 오랜만에 길드 일을 돕기로 했다.', g: '늑대 마물을 잡는다', c: 7, kill: ['wolf'], xp: 210, pot: 1 },
  raid: { n: '눈길의 산적', ar: '눈 내리는 왕도', who: '경비병', d: '겨울 장사꾼을 노리는 산적들이 숲길에 숨어 있다. 경비대만으로는 손이 모자란다.', g: '산적을 물리친다', c: 6, kill: ['bandit', 'bandit2'], xp: 230, pot: 1 }
};
// 지금까지의 상황. 앞으로 일어날 일은 적지 않는다.
const STORY = [
  ['리엔 마을 · 여덟 살', '여섯 살 때 본 기사를 동경해 매일 목검을 휘두른다. 제대로 가르쳐 준 사람은 아직 없다.', '검을 연습한다'],
  ['왕도 레온하르트 · 여덟 살', '아버지를 따라 온 가족이 왕도에 왔다. 아크에게는 처음 보는 것투성이다.', '왕도를 둘러본다'],
  ['리엔 마을 · 여덟 살', '왕도에서 견습기사 젠에게 도움을 받았다. 열세 살까지 검을 놓지 않으면 가르쳐 주는 걸 생각해 보겠다고 했다.', '매일 검을 휘두른다'],
  ['왕도 레온하르트 · 열세 살', '젠에게 배운 기본을 5년 동안 지켰다. 이제 혼자서 왕립 아카데미아 입학시험을 치른다.', '입학시험을 치른다'],
  ['왕도 레온하르트 · 열세 살', '상단베기 한 번으로 에리안을 이겼다. 시험은 모두 끝났고, 합격자 명단이 붙었다.', '입학 절차를 밟는다'],
  ['왕도와 북서쪽 산 · 열세 살', '젠이 등록금을 내 주어 입학할 수 있게 됐다. 입학까지 남은 네 달 동안 젠을 따라다니기로 했다.', '젠과 의뢰를 떠난다'],
  ['산길 · 열세 살', '동굴 깊은 곳에서 죽은 용을 보았다. 그 뒤로 오른손등에 푸른 용의 문양이 생겼다. 젠과 둘만의 비밀이다.', '왕도로 돌아간다'],
  ['왕립 아카데미아 · 열세 살', '기사 레비안에게 왼팔을 잃었다. 그래도 포기하지 않고 한 손으로 다시 검을 배우며 입학했다.', '수업을 따라간다'],
  ['리엔 마을 · 열세 살', '부모님이 돌아가시고 젠도 사라졌다. 아카데미아를 그만두고 동생 리나와 둘이 산다.', '리나와 지낸다'],
  ['모험가 길드 · 열세 살', '리나마저 잃고 마을을 떠났다. 용의 힘으로 겨우 살아남아 왕도에서 F급 모험가가 됐다.', '의뢰를 하며 살아간다'],
  ['왕립 아카데미아 · 열네 살', '베르나르의 말에 다시 꿈을 꾸게 됐다. 이번에는 최우수 장학생으로 아카데미아에 돌아왔다.', '아카데미아에서 지낸다'],
  ['왕립 아카데미아 · 열다섯 살', '베르나르가 만든 마도의수 덕분에 두 손으로 검을 잡는다. 견습기사 아린의 특별수업이 열린다.', '아린의 검술을 본다'],
  ['파르디아 섬 · 열여섯 살', '아린에게 검을 배우며, 젠이 사라지기 전 무언가를 쫓고 있었다는 말을 들었다. 이제 졸업시험이다.', '졸업시험을 치른다'],
  ['파르디아 섬 · 열여섯 살', '섬의 동굴에서 개체값 2381의 마족과 마주쳤다. 마족은 아크에게서 용의 냄새가 난다고 했다.', '마족과 맞선다'],
  ['겨울의 왕도 · 열여섯 살', '용의 힘으로 마족을 쓰러뜨렸고 왼팔이 돌아왔다. 견습기사를 길러 내는 로얄 실버크레스트에서 초대장을 보냈다.', '선발평가를 준비한다'],
  ['지하 시험장 · 열여섯 살', '새 검 ‘아주르’를 들고 선발평가를 보러 간다. 열 명 중 두세 명만 남는 곳이다.', '선발평가를 치른다'],
  ['겨울의 왕도 · 열여섯 살', '선발평가에서 살아남았다. 마지막 상대는 로엔이었다. 아크는 그를 베었다.', '왕도의 거리를 걷는다']
];
const qs = id => H.q[id]?.s | 0, qn = id => H.q[id]?.n | 0;
function qStart(id) { H.q[id] = { s: 1, n: 0, got: [] }; toast('퀘스트 시작: ' + QUEST[id].n, 'y'); AU.ui('got'); saveGame(); }
function qAdd(id, n = 1, key) { const q = H.q[id]; if (!q || q.s !== 1) return; if (key !== undefined) { if (q.got.includes(key)) return; q.got.push(key); } q.n = Math.min(QUEST[id].c, q.n + n); if (QUEST[id].c > 1) toast(`${QUEST[id].n} ${q.n}/${QUEST[id].c}`, 'n'); if (q.n >= QUEST[id].c) { q.s = 2; toast('목표 달성: ' + QUEST[id].n, 'y'); AU.ui('up'); } saveGame(); }
function qDone(id) { const q = H.q[id]; if (!q || q.s === 3) return; q.s = 3; const d = QUEST[id]; toast('퀘스트 완료: ' + d.n, 'g'); AU.ui('got'); gainXp(d.xp, 'quest'); if (d.pot) { H.pot += d.pot; toast('회복약 +' + d.pot, 'n'); } saveGame(); }
function questKill(k) { for (const id in H.q) if (H.q[id].s === 1 && QUEST[id]?.kill?.includes(k)) qAdd(id); }
const questReady = () => { for (const k in H.q) if (H.q[k].s === 2) return true; return false; };
// ── 퀘스트 창
function questList() { const r = [{ story: 1, s: 1 }]; for (const w of [[1, 2], [3], [4]]) for (const id in QUEST) if (w.includes(qs(id))) r.push({ id, s: qs(id) }); return r; }
function drawQuests(g, m) {
  const L = questList(); m.i = Math.min(m.i, L.length - 1); const p0 = Math.floor(m.i / 8) * 8;
  L.slice(p0, p0 + 8).forEach((e, i) => { const on = p0 + i === m.i, y = 40 + i * 22; nine(g, on ? 'slot_on' : 'slot', 12, y, 120, 21); icon(g, e.story ? 'menu' : e.s === 3 ? 'q_done' : e.s === 2 ? 'bang' : e.s === 4 ? 'lock' : 'quest', 15, y + 2); text(g, e.story ? '지금까지의 이야기' : QUEST[e.id].n, 33, y + 6, on ? 'y' : e.s >= 3 ? 'd' : 'w', 9); });
  if (L.length > 8) text(g, `${p0 / 8 + 1}/${Math.ceil(L.length / 8)} ▼`.replace('▼', '쪽'), 72, 218, 'd', 9, 1);
  const e = L[m.i], X = 142; let y = 42; const para = (s, c = 'w', max = 9) => { for (const l of wrap(s, 160).slice(0, max)) { text(g, l, X, y, c); y += 15; } };
  if (e.story) { const st = STORY[H.ch], c = CHAPTERS[H.ch]; text(g, `제${H.ch + 1}장 ${c.name}`, X, y, 'y'); y += 16; text(g, st[0], X, y, 'd', 9); y += 16; para(st[1]); y += 5; text(g, '지금 할 일', X, y, 'g', 9); y += 13; para(G.obj?.s || st[2], 'y', 3); if (L.length === 1) { y = 196; text(g, '느낌표가 뜬 사람에게 말을 걸면', X, y, 'd', 9); text(g, '퀘스트를 받을 수 있다.', X, y + 12, 'd', 9); } return; }
  const q = QUEST[e.id], st = H.q[e.id]; text(g, q.n, X, y, 'y'); y += 16; text(g, `${q.ar} · ${q.who}`, X, y, 'd', 9); y += 16; para(q.d, 'w', 6); y += 5; text(g, '목표', X, y, 'g', 9); y += 13; text(g, e.s === 2 ? q.who + '에게 알린다' : q.g, X, y, e.s >= 3 ? 'd' : 'y'); if (q.c > 1) text(g, `${st.n}/${q.c}`, 302, y, st.n >= q.c ? 'n' : 'w', 11, 2); y += 20;
  text(g, '보상', X, y, 'g', 9); y += 13; text(g, `경험치 ${q.xp}` + (q.pot ? ` · 회복약 ${q.pot}` : ''), X, y, 'w'); text(g, ['', '진행 중', '보고할 차례', '완료', '기한이 지났다'][e.s], 302, 218, e.s === 3 ? 'n' : e.s === 4 ? 'd' : 'y', 9, 2);
}
// ───────── 자유 행동: 여러 곳을 오가며 사람을 만나고 퀘스트를 한다 ─────────
// 퀘스트를 주는 사람의 대화
const giver = (id, t) => async a => {
  const s = qs(id), q = QUEST[id]; if (s === 0) { await talk(t.ask); if (q.main) { qStart(id); if (t.yes) await talk(t.yes); return; } const c = await chooseOne(`‘${q.n}’ 퀘스트를 맡을까?`, ['맡는다', '다음에 한다']); if (c === 0) { qStart(id); await talk(t.yes || [['ark', '제가 해 볼게요.']]); } else if (t.no) await talk(t.no); return; }
  if (s === 1) return talk(t.wait); if (s === 2) { await talk(t.done); qDone(id); return; } return talk(t.after || t.wait);
};
const qMark = id => { const s = qs(id); return s === 0 ? 'bang' : s === 2 ? 'q_done' : null; };
const item = (id, key, ic, x, z, label, after) => qs(id) === 1 && !H.q[id].got.includes(key) && { x, z, kind: 'item', ic, label, f: async a => { a.gone = 1; AU.ui('up'); qAdd(id, 1, key); if (after) await talk(after); } };
async function roam(o) {
  const id = RUN; let cur = o.start, from = null; G.roam = o; const seen = {};
  for (; ;) {
    const m = o.maps[cur], sp = (from && m.from?.[from]) || m.hero; if (G.fade < 1) await fade(1, 280); await stage(m.scene, { hero: [sp[0], sp[1]], face: sp[2] || 1, cast: m.cast?.() || [], load: m.load || [], opt: m.opt || {}, open: 0, music: m.foes ? 'battle' : m.music }); G.gray = m.gray || 0; chk(id); fade(0, 380).catch(() => { });
    if (m.name && !seen[cur]) { seen[cur] = 1; toast(m.name, 'w'); }
    if (m.foes) { await fight({ foes: m.foes(), goal: m.goal, at: [sp[0], sp[1]], bgm: 'battle', maxAtk: m.maxAtk || 2, setup: m.setup, hint: m.fhint }); AU.play(m.music || 'city'); if (m.cleared) await m.cleared(); if (m.then) { from = cur; cur = m.then; continue; } }
    let go = null; const T = {}, N = m.npc || {}; const leave = async (st, a) => {
      if (st.need && !st.need()) return talk(st.wait); const act_ = Object.keys(QUEST).filter(k => qs(k) === 1 || qs(k) === 2), late = act_.filter(k => (o.quests || []).includes(k));
      if (late.length) { const c = await chooseOne(`아직 끝내지 않은 퀘스트가 ${late.length}개 있다.\n지금 넘어가면 다시 할 수 없다. 이야기를 진행할까?`, ['이야기를 진행한다', '조금 더 둘러본다']); if (c) return; } else if (st.ask) { const c = await chooseOne(st.ask, ['그래', '조금 더 둘러본다']); if (c) return; }
      if (st.talk) await talk(st.talk); go = '*'; G.exDone = true;
    };
    const O = { after: null }, add = (k, x) => { const s = new Spot({ id: k, ...x }); s.f = null; G.actors.push(s); T[k] = x.f; return s; }; G.roamGo = k => { go = k; G.exDone = true; };
    const visit = x => async a => { const no = x.lock?.(); if (no) return talk([].concat(no)); if (x.pick) { const l = x.pick().filter(q => q[2] !== false), c = await chooseOne('어디로 갈까?', [...l.map(q => q[0]), '그만둔다']); if (c >= l.length) return; G.roamGo(l[c][1]); } else G.roamGo(x.to); };
    const sync = live => { for (const x of (m.spots?.() || []).filter(Boolean)) { const k = x.id || 'sp_' + x.x + '_' + x.z; if (A(k)) continue; const s = add(k, { ic: x.kind === 'see' ? null : 'door', ...x, f: x.f || visit(x) }); if (live) bindTalk(s, T[k], O); } }; sync(0);
    const S = o.story, here = S.map === cur; if (here && S.spot) add('story', { ic: 'door', label: S.label, x: S.spot[0], z: S.spot[1], f: a => leave(S, a) });
    for (const k in N) { const n = N[k]; T[k] = n.f; const a = A(k); if (a) a.label = n.label || '말을 건다'; }
    if (here && S.npc) { const f0 = T[S.npc]; T[S.npc] = async a => { if (f0) { const r = await f0(a); if (r !== 'next') return; } await leave(S, a); }; A(S.npc).label = S.label || '말을 건다'; }
    const after = () => { if ((o.quests || []).some(k => qs(k) > 0)) hint(null); for (const k in N) { const a = A(k); if (a) a.mark = N[k].mark ? N[k].mark() : null; } G.actors = G.actors.filter(a => !(a.spot && a.gone)); sync(1); if (here) { const ok = !S.need || S.need(); const p = S.spot || (A(S.npc) && [A(S.npc).x, A(S.npc).z]); G.goal = ok && p ? { x: p[0], z: p[1] } : null; if (ok && S.npc && A(S.npc) && !A(S.npc).mark) A(S.npc).mark = 'talk'; objective(ok ? S.goal : S.todo || S.goal); } else { G.goal = null; objective(m.obj || '둘러본다'); } if (G.obj) G.obj.t = 1; };
    O.after = after; await explore({ armed: !!m.foes, talk: T, after, hint: seen.h ? null : '느낌표가 뜬 사람은 퀘스트를 준다', music: m.music }); seen.h = 1; endTalk(); if (go === '*') break; from = cur === go ? null : cur; cur = go;
  }
  for (const k of o.quests || []) if (qs(k) === 1 || qs(k) === 2) H.q[k].s = 4; G.roam = null; saveGame(); await fade(1, 350);
}
