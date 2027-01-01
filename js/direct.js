'use strict';
// ───────── 연출: 대사, 카메라, 침묵, 전투 진행 ─────────
const WHO = { // 이름, 일러스트, 말소리 높이
  ark: ['아크', null, 420], zen: ['젠', 'zen', 250], lowen: ['로웬', 'lowen', 190], maria: ['마리아', 'maria', 400], rina: ['리나', 'rina', 560], levian: ['레비안', 'levian', 300], arin: ['아린', 'arin', 370], arint: ['아린', 'arint', 400], bernar: ['베르나르', 'bernar', 390], bernar0: ['베르나르', 'bernar0', 410], erian: ['에리안', 'erian', 380], hermann: ['헤르만', 'hermann', 180], edmond: ['에드몬드', 'edmond', 170], cassian: ['카시안', 'cassian', 230], selena: ['셀레나', 'selena', 320], roen: ['로엔', 'roen', 200], mira: ['미라', 'mira', 380], ellie: ['엘리', 'ellie', 600], lisette: ['리제트', 'lisette', 440], kairen: ['카이렌', 'kairen', 260], demon: ['마족', 'demon', 140], smith: ['대장장이', 'smith', 160], captain: ['중대장', 'captain', 240], veteran: ['늙은 백부장', 'veteran', 170], thug: ['덩치 큰 남자', 'thug', 160], thug2: ['흉터 난 남자', 'thug2', 210], clerk: ['접수 담당자', 'clerk', 360], guild: ['접수 직원', 'guild', 400], proctor: ['시험관', 'proctor', 220], old: ['노인', 'old', 170], merchant: ['상인', 'merchant', 200], examiner: ['시험관', 'examiner', 260], soldier: ['병사', 'soldier', 210], officer: ['행정관', 'officer', 230], girl: ['소녀', 'lisette', 440], boy: ['소년', 'kairen', 260], ruru: ['루루', 'ruru', 900], bandit: ['산적', 'bandit', 170], fighter: ['상대 소년', 'fighter', 330], wife: ['여인', 'mira', 380], nobleboy: ['금발 소년', 'erian', 380], villager: ['농부', 'villager', 210], oldwoman: ['마을 할머니', 'oldwoman', 330], farmer: ['농장주', 'farmer', 200], student: ['학생', 'student', 340], teacher: ['노교관', 'teacher', 170], tester: ['시험관', 'tester', 230], keeper: ['가게 주인', 'keeper', 190], clerkm: ['직원', 'clerkm', 330], child: ['아이', null, 600], stranger: ['낯선 소년', 'bernar0', 410], doctor: ['종업원', 'doctor', 370],
  gareth: ['가레스', 'gareth', 150], ivella: ['이벨라', 'ivella', 310], dorian: ['도리안', 'dorian', 200], aldric: ['알드릭', 'aldric', 160], teresia: ['테레시아', 'teresia', 390], heyden: ['헤이든', 'cadet', 240], seria: ['세리아', 'seria', 460], marquis: ['로젠하임 후작', 'marquis', 190], marchion: ['후작 부인', 'marchion', 380], zenr: ['젠', 'zenr', 250], terbior: ['테르비오르', 'terbior', 140], belkas: ['벨카스', 'belkas', 190], serin: ['세린', 'serin', 350], dobel: ['도벨', 'dobel', 270], rutger: ['루트거', 'rutger', 230], madman: ['살아 돌아온 병사', 'madman', 260], lion: ['리온', 'lion', 540], gaius: ['가이아스', 'gaius', 220], king: ['국왕', 'king', 160], marta: ['마르타', 'marta', 330], headman: ['헤르만 촌장', 'headman', 190], widow: ['토마스의 아내', 'widow', 360], phantom: ['리나의 목소리', 'phantom', 560], denas: ['데이나스', 'denas', 210], crow: ['검은 로브', 'crow', 180], kelt: ['켈테른', 'kelt', 170], selene: ['셀레네', 'selene', 420], stein: ['슈텐베르크', 'stein', 160], kayla: ['카일라', 'kayla', 330], bernar20: ['베르나르', 'bernar20', 350], lisette20: ['리제트', 'lisette20', 420], kairen20: ['카이렌', 'kairen20', 250], guard: ['근위병', 'guard', 210], steward: ['왕실 관리', 'steward', 220], judge: ['심판', 'judge', 230], knight: ['견습기사', 'knight', 220], gmage: ['마법사', 'gmage', 340], fisher: ['어부', 'fisher', 190], miner: ['광부', 'miner', 170], kid: ['아이', 'kid', 600], boss2: ['지파장', 'boss2', 180], voice: ['목소리', 'voice', 300] };
Object.assign(WHO, { eliana: ['엘리아나', 'eliana', 390], elfg: ['수호단 엘프', 'elfg', 420], elder: ['엘프 장로', 'elder', 170], rupert: ['류퍼트', 'rupert', 180], fairy: ['요정', 'fairy', 680], majin: ['마신', 'majin', 200], lisettew: ['리제트', 'lisettew', 430], arkb: ['푸른 존재', 'arkb', 150], refugee: ['피난민', 'refugee', 200], refugeef: ['피난민', 'refugeef', 360] });
const ARKF = () => ({ arkw: 'arkw', arkb: 'arkb', lion: 'lion', ark8: 'ark8', ark13: 'ark13', ark13v: 'ark13', ark13s: 'ark13s', ark13o: 'ark13s', ark14: 'ark14', ark15: 'ark15', ark16: 'ark16', arksuit: 'arksuit', ark18: 'ark18', ark20: 'ark20', lisette20: 'ark20', teo10: 'teo10', teo14: 'teo14', teo18: 'teo18', teom: 'teo18' })[H.body];
const EXI = { n: 0, smile: 1, angry: 2, sad: 3, shock: 4, close: 5, happy: 6 };
const CHAPTERS = []; let RUN = 0; class Abort extends Error { }
const waits = []; const chk = id => { if (id !== RUN) throw new Abort(); };
function wait(ms) { const id = RUN; if (G.skip) return Promise.resolve().then(() => chk(id)); return new Promise((r, j) => waits.push({ t: ms, r, j, id })); }
function until(fn) { const id = RUN; if (RE) return Promise.resolve().then(() => chk(id)); return new Promise((r, j) => waits.push({ fn, r, j, id })); }
function runWaits(dt) { for (let i = waits.length - 1; i >= 0; i--) { const w = waits[i]; if (w.id !== RUN) { waits.splice(i, 1); w.j(new Abort()); continue; } if (w.fn ? w.fn(dt) : ((w.t -= dt) <= 0 || G.skip)) { waits.splice(i, 1); w.r(); } } }
const DLG = { on: 0, L: null, R: null };
async function faces(...n) { await need(n.map(x => 'face/' + (WHO[x]?.[1] || (x === 'ark' ? ARKF() : x)) + '.png')); }
async function say(who, s, ex = 'n', o = {}) {
  const id = RUN; const w = WHO[who], f = o.face || w[1] || ARKF(), me = who === 'ark' || who === 'me', side = o.side || (me ? 'L' : 'R'); if (G.skip) { if (RE) DLG[side] = o.noface ? null : { f, ex: EXI[ex] ?? 0, t: 999 }; await 0; chk(id); bdone(); return; } if (!o.noface) await img('face/' + f + '.png'); chk(id);
  const slot = o.noface ? null : { f, ex: EXI[ex] ?? 0, t: 0 }; if (slot && DLG[side]?.f === f) slot.t = DLG[side].t; DLG[side] = slot;
  Object.assign(DLG, { on: 1, name: o.name || w[0], side, lines: wrap(s, 280), n: 0, len: 0, pitch: w[2] * (o.low ? .8 : 1), narr: 0, sp: o.slow ? 62 : 26, done: 0 }); DLG.len = DLG.lines.join('').length; const a = G.actors.find(a => a.id === who) || (me && G.player); DLG.a = a; await adv(id); bdone();
}
// 정해 둔 줄바꿈이 화면 폭보다 길면 이어 붙여 다시 나눈다
const narr = s => { const l = wrap(s, 280); return l.length > s.split('\n').length ? wrap(s.replace(/\n/g, ' '), 280) : l; };
async function nar(s, o = {}) { const id = RUN; if (G.skip) { await 0; chk(id); bdone(); return; } Object.assign(DLG, { on: 1, name: null, side: null, lines: narr(s), n: 0, narr: 1, pitch: 0, sp: o.slow ? 60 : 28, done: 0, center: 1 }); DLG.len = DLG.lines.join('').length; await adv(id); bdone(); }
async function adv(id) { hit('atk'); hit('ok'); inp.taps.length = 0; let guard = 90; await until(dt => { guard -= dt; if (G.skip) return true; const c = guard < 0 && (hit('atk') || hit('ok') || hit('jump') || inp.taps.length); if (c) { inp.taps.length = 0; if (DLG.n < DLG.len) { DLG.n = DLG.len; return false; } AU.ui('move'); return true; } return false; }); chk(id); DLG.on = 0; }
function endTalk() { DLG.on = 0; DLG.L = DLG.R = null; }
async function talk(lines) { G.busyTalk = 1; for (const l of lines) { if (typeof l === 'function') { DLG.on = 0; await l(); } else if (typeof l === 'string') await nar(l); else await say(...l); } endTalk(); G.busyTalk = 0; }
async function fade(to, ms = 450, c) { const id = RUN; if (c) G.fadeC = c; else if (to > 0) G.fadeC = '#120e1c'; const a = G.fade; if (G.skip) { G.fade = to; return; } let t = 0; await until(dt => { t += dt; const p = Math.min(1, t / ms); G.fade = a + (to - a) * (Math.round(p * 8) / 8); return p >= 1; }); G.fade = to; chk(id); }
function flash(ms = 90, c = '#f8f4ec') { G.flashT = ms; G.flashCol = c; }
async function card(no, title, part) { const id = RUN; endTalk(); G.fade = 1; G.fadeC = '#120e1c'; if (G.skip) return; G.card = { no, title, part, t: 0 }; AU.play(null); await wait(part ? 3300 : 2700); G.card = null; chk(id); }
// 장면과 장면 사이를 잇는 해설. 어두운 화면에서 눌러 넘긴다.
async function bridge(...ls) { const id = RUN; while (ls.length && G.skip) { ls.shift(); await 0; chk(id); bdone(); } if (!ls.length) return; endTalk(); if (G.fade < 1) await fade(1, 400); G.fadeC = '#120e1c'; G.bridge = 1; for (const l of ls) await nar(l); G.bridge = 0; endTalk(); chk(id); }
const place = (s, ms = 1700) => caption(s, ms);
async function caption(s, ms = 2600) { if (G.skip) return; G.caption = { l: wrap(s, 264), t: 0, ms }; await wait(ms); G.caption = null; }
const act = (id, spr, x, z, o = {}) => { const a = new Actor(spr, x, z, { id, ...o }); if (o.brain) a.brain = o.brain; G.actors.push(a); return a; };
const hero = (x, z, o = {}) => { const p = new Hero(x, z, o); p.id = 'ark'; G.player = p; G.actors.push(p); return p; };
const A = id => id === 'ark' || id === 'me' ? G.player : G.actors.find(a => a.id === id);
const PRE = new Set(); // 무대에 올리기 전에 그림을 불러온다
async function load_(...n) { const f = []; for (const x of n) { if (MONDATA[x]) f.push('mon/' + x + '.png'); else if (CD.meta[x]) f.push(sheet(x)); else if ((WPN[x] && x !== 'none') || /dagger|club|zen|levian|rapier|dual|spear|gsword|axe|curved|flame|stein/.test(x)) f.push('char/w_' + (WPN[x]?.sp || x) + '.png'); if (CD.xmeta[x]) f.push('char/x_' + x + '.png'); if (WPN[x]?.kind) f.push('fx/slashx_11.png', 'fx/slashx_16.png'); } await need(f); }
async function cam(x, sp = .0028) { G.cam.tx = x; G.cam.sp = sp; if (G.skip) { snapCam(); return; } const w = G.scene.w; const tx = () => clamp((typeof x === 'object' && x ? x.x : x) - VW / 2, 0, w - VW); await until(() => Math.abs(G.cam.x - tx()) < 2); }
const camFree = () => { G.cam.tx = null; G.cam.sp = .0055; };
function zoom(n, a) { G.cam.zoom = n; G.cam.zt = a || null; }
const move = async (a, x, z, sp, an) => { a = typeof a === 'string' ? A(a) : a; if (!a) return; if (G.skip) { a.x = x; if (z) a.z = z; a.goto = null; await wait(0); return; } const id = RUN; await Promise.race([a.walkTo(x, z, sp, an), until(() => G.skip)]); if (G.skip) { a.x = x; if (z) a.z = z; a.goto = null; } chk(id); };
const facing = (a, d) => { a = typeof a === 'string' ? A(a) : a; a.face = typeof d === 'number' ? d : sgn((typeof d === 'string' ? A(d) : d).x - a.x); };
const pose = (a, n, fix = null) => { a = typeof a === 'string' ? A(a) : a; if (n === 'sit') { a.sitDown(); a.posed = true; return; } a.set(n, 1); a.fix = fix; a.fixed = fix; a.posed = n !== 'stand' && n !== 'idle'; };
const mark = async (a, n, ms = 800) => { a = typeof a === 'string' ? A(a) : a; a.mark = n; await wait(ms); a.mark = null; };
async function swingShow(a, mv = 'atk1', o = {}) { a = typeof a === 'string' ? A(a) : a; a.armed = true; const m = MOVES[mv]; a.set(mv, 1); if (G.skip) { a.set('idle'); a.fix = null; return; } for (let i = 0; i < m.d.length; i++) { a.fix = a.fixed = i; a.trail = i >= m.act[0]; if (i === m.act[0]) AU.swing(o.snd || 'blade'); if (i === m.act[1]) o.hit?.(); await wait(m.d[i] * (o.k || 1)); } a.trail = false; a.fix = a.fixed = null; if (!o.hold) a.set('idle'); }
const keyDo = a => (view.touch && !view.keys) ? keyName(a) + '을' : a === 'move' ? '방향키를' : keyName(a) + ' 키를'; // 안내 문장에 넣는 단추 이름
const keyName = a => (view.touch && !view.keys) ? ({ atk: '공격 버튼', heavy: '강공격 버튼', dodge: '회피 버튼', jump: '점프 버튼', guard: H.spin && isMage() ? '4번 기술 버튼' : '방어 버튼', skill: H.spin ? '1번 기술 버튼' : '강화 버튼', sk2: '2번 기술 버튼', sk3: '3번 기술 버튼', item: '물약 버튼', quest: '두루마리 버튼', move: '방향 버튼', talk: '말풍선 버튼' })[a] : ({ atk: 'A', heavy: 'S', dodge: 'D', jump: 'Space', guard: 'W', skill: 'E', sk2: 'R', sk3: 'F', item: 'Q', quest: 'T', move: '방향키', talk: 'A' })[a];
function objective(s) { G.obj = s ? { s, t: 0 } : null; }
function hint(s, btn) { G.hint = s ? { s, btn } : null; }
function bindTalk(a, f, o = {}) {
  if (!a.spot) a.mark = a.mark || 'dots'; a.talk = async () => { const p = G.player; if (!p) return; G.controls = false; const bf = a.face; a.busy = 1; const gt = a.goto; a.goto = null; a.set('stand'); facing(a, p); facing(p, a); p.set(p.armed ? 'idle' : 'stand'); a.mark = null; const keep = f(a); await (Array.isArray(keep) ? talk(keep) : keep); a.busy = 0; if (gt) a.goto = gt; a.face = bf; if (!G.exDone) { o.after?.(); G.controls = true; flush(); } };
}
// 자유 이동. to 에 닿거나 done() 이 참이면 끝난다.
const explore = (o = {}) => beat('explore', lv => explore0({ ...o, lv: lv || o.lv }), async L => { const p = G.player; endTalk(); p.posed = false; p.fixed = null; p.armed = !!o.armed; p.go('free', p.armed ? 'idle' : 'stand'); setBody(p, L.p); if (L.a !== undefined) G.scene.amb = L.a; o.keep?.(L.v); G.goal = null; G.actors = G.actors.filter(a => !a.gone); }, () => ({ p: body(G.player), a: G.scene.amb, v: o.keep?.() }));
async function explore0(o = {}) {
  const id = RUN; endTalk(); const p = G.player; G.skip = false; p.posed = false; p.fixed = null; p.armed = !!o.armed; p.go('free', p.armed ? 'idle' : 'stand'); camFree(); if (o.lv) { setBody(p, o.lv.p); snapCam(); } if (o.goal) objective(o.goal); if (o.hint) { hint(o.hint, o.btn); G.hint.ms = o.hintMs; } G.goal = o.to ? { x: o.to[0], z: o.to[1] } : null; G.perm = o.perm || null; flush(); G.controls = true; saveGame();
  G.exDone = false; if (o.talk) for (const k in o.talk) { const a = A(k); if (a) bindTalk(a, o.talk[k], o); }
  G.exDone = false; o.after?.(); await until(dt => { o.tick?.(dt); if (!G.controls) return !!G.exDone; if (o.done?.() || G.exDone) return true; if (o.to && Math.abs(p.x - o.to[0]) < 14 && (!o.to[1] || Math.abs(p.z - o.to[1]) < 26)) return true; return false; });
  chk(id); G.exDone = false; G.controls = false; G.goal = null; objective(null); hint(null); for (const a of G.actors) { a.talk = null; if (a.mark === 'dots') a.mark = null; } p.set(p.armed ? 'idle' : 'stand');
}
// 전투. 쓰러지면 그 전투의 처음부터 다시 시작한다.
const fight = o => beat('fight', lv => fight0({ ...o, lv: lv || o.lv }), async L => {
  const p = G.player; endTalk(); for (const e of G.actors) if (e instanceof Foe && !e.stay) e.gone = 1; G.actors = G.actors.filter(a => !a.gone); await load_(...(o.foes || []).flatMap(([k, , , q]) => [q?.spr || FOE[k].spr, q?.wpn || FOE[k].wpn].filter(Boolean)));
  p.posed = false; p.fixed = null; p.armed = true; p.y = 0; p.go('free', 'idle'); const foes = (o.foes || []).map(([k, x, z, q]) => { const f = new Foe(k, x, z, { ...(o.all || {}), ...(q || {}) }); G.actors.push(f); return f; }); G.foes = foes; o.setup?.(foes);
  G.foes.forEach((f, i) => { const q = L.f?.[i]; if (q) { [f.x, f.z, f.face, f.hp, f.dead] = q; if (q[5]) f.gone = 1; } else { f.dead = 1; f.gone = 1; } }); G.actors = G.actors.filter(a => !a.gone); endFight(p); setBody(p, L.p); if (L.p) p.hp = L.p[3];
}, () => ({ p: body(G.player), f: G.foes.map(foeState) }));
const endFight = p => { G.stopAI = false; G.controls = false; G.boss = null; G.bounds = null; G.onDeath = null; G.perm = null; G.onParry = G.onGuard = G.onEvade = G.onDodge = G.onHurt = null; objective(null); hint(null); p.trail = false; p.y = 0; p.set('idle'); p.buff = 0; if (!p.awake) p.aura = 0; };
async function fight0(o) {
  if (!H.spin && o.boss && o.foes) o = bossUp(o);
  o = thicken(o);
  const id = RUN; endTalk(); const p = G.player;
  // 적의 그림을 다 받은 뒤에 싸움을 시작한다
  await load_(...(o.foes || []).flatMap(([k, , , q]) => [q?.spr || FOE[k].spr, q?.wpn || FOE[k].wpn].filter(Boolean))); chk(id);
  let dn = 0; // 같은 싸움에서 두 번 넘게 쓰러지면 상대가 조금씩 약해진다
  for (; ;) {
    for (const e of G.actors) if (e instanceof Foe && !e.stay) e.gone = 1; G.actors = G.actors.filter(a => !a.gone); G.usedDragon = 0; G.dragonOK = 1; G.maxAtk = o.maxAtk || 2; const D = derive(); if (o.heal !== 0 || p.st === 'dead') { p.hp = D.hp; p.mp = D.mp; } p.sp = D.sp; p.posed = false; p.fixed = null; p.armed = true; p.y = 0; p.go('free', 'idle'); p.inv = 700; if (o.at) { p.x = o.at[0]; p.z = o.at[1]; }
    const foes = (o.foes || []).map(([k, x, z, q]) => { const f = new Foe(k, x, z, { ...(o.all || {}), ...(q || {}) }); if (dn > 1) { f.atk = Math.round(f.atk * Math.max(.5, 1 - (dn - 1) * .14)); f.hp = f.mhp = Math.round(f.hp * Math.max(.65, 1 - (dn - 1) * .09)); } G.actors.push(f); return f; }); G.foes = foes; G.boss = o.boss ? foes[0] : null; G.bossName = o.boss; if (o.boss) foes[0].bar = 0; o.setup?.(foes); if (o.lv?.f) foes.forEach((f, i) => { const q = o.lv.f[i]; if (!q) return; [f.x, f.z, f.face, f.hp] = q; if (q[4]) { f.dead = 1; f.hp = 0; f.gone = 1; } }); if (o.lv) { setBody(p, o.lv.p); snapCam(); o.lv = null; } if (BT) { BT.foes = foes; BT.fn = foes.length; } G.perm = o.perm || null; objective(o.goal || null); if (o.hint) hint(o.hint, o.btn); camFree(); G.bounds = o.bounds || null; let dead = 0; G.onDeath = () => { dead = 1; }; G.skip = false; flush(); G.controls = true; let t = 0, clr = 0;
    await until(dt => { t += dt; if (dead) return true; o.tick?.(dt, foes, t); if (o.win) return o.win(foes, t); if (foes.every(f => f.dead) && !(o.more && o.more(t))) { clr += dt; return clr > 420; } return false; }); chk(id);
    if (!dead) { G.stopAI = false; break; } if (o.once) { G.lost = 1; AU.play(null); await wait(1200); await fade(1, 400); G.fx = []; for (const f of G.foes) f.gone = 1; p.go('free', 'idle'); p.hp = Math.max(1, derive().hp * .3); fade(0, 500).catch(() => { }); break; } dn++; AU.play(null); await wait(1100); const c = await deathMenu(); chk(id); if (c === 1) { toTitle(); throw new Abort(); } await fade(1, 250); G.fx = []; o.reset?.(); if (o.at) snapCam(); if (o.music || o.bgm) AU.play(o.music || o.bgm); setTimeout(() => fade(0, 250).catch(() => { }), 60);
  }
  endFight(p); if (BT) BT.foes = null;
}
async function deathMenu() { G.dmenu = { i: 0 }; let r = -1; await until(() => { const m = G.dmenu; if (hit('up') || hit('down')) { m.i ^= 1; AU.ui('move'); } for (const [x, y] of inp.taps.splice(0)) for (let i = 0; i < 2; i++) if (x > 80 && x < 240 && y > 126 + i * 28 && y < 154 + i * 28) { m.i = i; r = i; } if (hit('atk') || hit('ok')) r = m.i; return r >= 0; }); AU.ui('ok'); G.dmenu = null; return r; }
// 고를 것이 많으면 칸을 좁혀 한 화면에 담는다
const chY = n => n <= 4 ? [110, 28] : [240 - n * 25 - 8, 25];
const chooseOne = (q, opts) => beat('choice', () => choose0(q, opts), async L => L.v ?? 0, v => ({ v }));
async function choose0(q, opts) { const id = RUN; G.skip = false; endTalk(); G.choice = { q, opts, i: 0 }; flush(); let r = -1; await until(() => { const m = G.choice, n = opts.length; if (hit('up')) { m.i = (m.i + n - 1) % n; AU.ui('move'); } if (hit('down')) { m.i = (m.i + 1) % n; AU.ui('move'); } for (const [x, y] of inp.taps.splice(0)) for (let i = 0, [Y, P] = chY(n); i < n; i++) if (x > 44 && x < 276 && y >= Y - 2 + i * P && y < Y - 2 + P + i * P) r = m.i = i; { const u = inp.ui; if (u && !u.drag) { const i = Math.floor((u.y - view.gy - chY(n)[0] + 2) / chY(n)[1]), X = u.x - view.gx; if (i >= 0 && i < n && X > 44 && X < 276) m.i = i; } } if (hit('atk') || hit('ok')) r = m.i; return r >= 0; }); AU.ui('ok'); G.choice = null; chk(id); return r; }
// ───────── 화면 위 UI (전부 이미지) ─────────
function bar(g, n, x, y, w, h, v) { const im = IMG['ui/bar_' + n + '.png']; const q = Math.round(w * clamp(v, 0, 1)); if (!im || q <= 0) return; for (let i = 0; i < q; i += 8) g.drawImage(im, 0, 0, Math.min(8, q - i), h === 5 ? 5 : 3, x + i, y, Math.min(8, q - i), h); }
// 보스 머리 위의 별. 나무나 다른 마물에 가리지 않게 화면 맨 앞에 그린다
const TOPS = {};
function headTop(e) { // 그림의 빈 윗부분을 뺀 실제 머리 높이
  if (!e.mon) return CD.size[e.spr] || 32; const k = e.spr; if (TOPS[k]) return TOPS[k]; const m = MONDATA[k], im = IMG['mon/' + k + '.png']; if (!im) return m.h; const [c, x] = mk(m.w, m.h), f = m.anims.idle?.[0] || 0; x.drawImage(im, (f % m.cols) * m.w, (f / m.cols | 0) * m.h, m.w, m.h, 0, 0, m.w, m.h); let y = 0; try { const d = x.getImageData(0, 0, m.w, m.h).data; for (; y < m.h; y++) { let n = 0; for (let i = 0; i < m.w; i++) if (d[(y * m.w + i) * 4 + 3] > 60) n++; if (n > 2) break; } } catch (e) { y = 0; } return TOPS[k] = m.h - y;
}
const isBoss = e => e.boss || e === G.boss && !(G.foes?.filter(f => f.keep).length > 1);
function bossStars(g) {
  const im = IMG['ui/star.png']; if (!im || !G.controls || MENU.on) return;
  for (const e of G.actors) { if (!(e instanceof Foe) || e.dead || e.gone || e.hp <= 0 || !isBoss(e)) continue; const X = Math.round(e.x) - Math.round(G.cam.x); if (X < -20 || X > 340) continue; const y = Math.max(46, Math.round(e.z - e.y) - headTop(e) - 17) + Math.round(Math.sin(G.t / 260) * 1.5); g.drawImage(im, G.t % 1500 < 160 ? 13 : 0, 0, 13, 13, X - 6, y, 13, 13); }
}
function drawUI(dt) {
  const g = U, p = G.player; g.clearRect(0, 0, view.sw, view.sh); g.save(); g.translate(view.gx, view.gy);
  if (p && G.controls && (p.armed || SG?.cl) && !G.dmenu && !G.noHud) {
    const D = p.D || derive(); spr(g, 'ui/hud.png', 4, 4); p.lagHp += (p.hp / D.hp - p.lagHp) * Math.min(1, dt * .004); if (p.hp / D.hp > p.lagHp) p.lagHp = p.hp / D.hp; bar(g, 'lag', 41, 14, 87, 5, p.lagHp); bar(g, 'hp', 41, 14, 87, 5, p.hp / D.hp); bar(g, 'mp', 41, 25, 73, 3, p.mp / D.mp); bar(g, 'sp', 41, 34, 73, 3, p.sp / D.sp);
    if (p.spFlash > 0) { p.spFlash -= dt; if ((G.t / 50 | 0) % 2) bar(g, 'lag', 41, 34, 73, 3, 1); } if (p.mpFlash > 0) { p.mpFlash -= dt; if ((G.t / 50 | 0) % 2) bar(g, 'lag', 41, 25, 73, 3, 1); }
    const wi = WPN[effW()].icon; if (wi) icon(g, wi, 16, 13); text(g, H.lv, 24, 29, 'g', 9, 1); if (H.pot) { const pw = potWait(); if (pw) g.globalAlpha = .4; icon(g, 'hp', 118, 24); g.globalAlpha = 1; if (pw) { const h = Math.round(16 * (1 - pw / POTCD)); g.save(); g.beginPath(); g.rect(118, 40 - h, 16, h); g.clip(); icon(g, 'hp', 118, 24); g.restore(); text(g, Math.ceil(pw / 1000) + '초', 133, 31, G.potFlash > 0 ? 'r' : 'd', 9); } else text(g, H.pot, 133, 31, 'w', 9); if (G.potFlash > 0) G.potFlash -= 16; } spr(g, 'ui/xpbar.png', 40, 41); bar(g, 'xp', 41, 42, 74, 3, H.xp / xpNeed(H.lv));
  }
  bossStars(g);
  drawStrip(g); if (H.spin) skHud(g);
  if (G.boss && G.controls) { const b = G.boss; if (p && p.z > 196) g.globalAlpha = .5; spr(g, 'ui/bossbar.png', 58, 222); b.lag = b.lag === undefined ? 1 : b.lag + (b.hp / b.mhp - b.lag) * Math.min(1, dt * .004); bar(g, 'lag', 66, 227, 188, 5, b.lag); bar(g, 'boss', 66, 227, 188, 5, b.hp / b.mhp); text(g, G.bossName, 160, 208, 'w', 11, 1); g.globalAlpha = 1; }
  if (G.timer !== null && G.timer !== undefined) { spr(g, 'ui/timer.png', 248, 4); const s = Math.max(0, G.timer), m = s / 60 | 0, q = s % 60 | 0; text(g, String(m).padStart(2, '0') + ':' + String(q).padStart(2, '0'), 280, 8, s < 61 ? 'r' : 'w', 11, 1); }
  if (G.obj && G.controls) { G.obj.t += dt; const w = textW(G.obj.s), arm = p?.armed || SG?.cl, y = G.timer != null ? 27 : arm && w > 160 ? skHudOn() && skN() > 3 ? 73 : 44 : 6, X = arm ? 312 - w / 2 : 160; if (G.obj.t > 0) { spr(g, 'ui/ribbon.png', Math.min(X - 100, 120), y); if (w > 120) { g.globalAlpha = .5; g.fillStyle = '#120e1c'; g.fillRect(Math.round(X - w / 2) - 6, y + 1, w + 12, 14); g.globalAlpha = 1; } text(g, G.obj.s, X, y, 'y', 11, 1); } }
  const nr = G.controls && p && p.near; if (nr) { const s = (view.touch && !view.keys ? '' : keyName('atk') + ': ') + (nr.label || '말을 건다'), w = textW(s); const ny = G.boss ? 184 : 212; nine(g, 'slot_on', 160 - w / 2 - 10, ny, w + 20, 21); text(g, s, 160, ny + 2, 'w', 11, 1); }
  if (G.hint && G.controls) G.hint.t = (G.hint.t || 0) + dt; if (G.hint?.ms && G.hint.t > G.hint.ms) G.hint = null;
  if (G.hint && G.controls && !nr && !(G.boss && !G.hint.btn && G.hint.t > 7000)) { const L = wrap(G.hint.s, 280), w = Math.max(...L.map(l => textW(l))), h = L.length * 15 + 6, y = hintY(h); nine(g, 'slot', 160 - w / 2 - 10, y, w + 20, h); L.forEach((l, i) => text(g, l, 160, y + 2 + i * 15, 'w', 11, 1)); }
  if (G.gauge) { const q = G.gauge; spr(g, 'ui/gauge.png', 98, 120); spr(g, 'ui/needle.png', 98 + q.v * 118 - 1, 114); }
  if (G.count) { const y = SG?.cl ? 158 : 44; nine(g, 'win', 116, y, 88, 36); text(g, G.count[0], 160, y + 5, 'd', 9, 1); text(g, G.count[1], 160, y + 17, 'y', 11, 1); }
  const TY = G.count ? 84 : skHudOn() ? G.obj && G.controls && skN() > 3 && textW(G.obj.s) > 160 && G.timer == null ? 92 : 74 : G.obj && G.controls && p?.armed && G.timer == null && textW(G.obj.s) > 160 ? 64 : 52; const TH = G.hint && G.controls && !nr && hintTop() ? 40 : 0; if (!G.choice && !G.dmenu && !G.caption && !G.card && !DLG.on && !DLG.L && !DLG.R) toasts.forEach((t, i) => { t.t += dt; const x = t.t < 160 ? 4 - (1 - t.t / 160) * 60 | 0 : 4; { g.globalAlpha = .5; g.fillStyle = '#120e1c'; g.fillRect(Math.round(x), TY + TH + i * 15 + 1, textW(t.s) + 8, 14); g.globalAlpha = 1; } text(g, t.s, x + 4, TY + TH + i * 15, t.c, 11); }); while (toasts.length && toasts[0].t > 2400) toasts.shift();
  if (DLG.on) {
    spr(g, 'ui/dialog.png', 8, 168); DLG.acc = (DLG.acc || 0) + dt; while (DLG.acc > DLG.sp && DLG.n < DLG.len) { DLG.acc -= DLG.sp; DLG.n++; const c = DLG.lines.join('')[DLG.n - 1]; if (/[.…?!,]/.test(c)) DLG.acc -= DLG.sp * 4; else if (DLG.pitch && DLG.n % 2 && c !== ' ') AU.talk(DLG.pitch); } if (DLG.n >= DLG.len) DLG.acc = 0;
    let n = DLG.n; const y0 = DLG.narr ? 202 - DLG.lines.length * 8 : 180; DLG.lines.slice(0, 3).forEach((l, i) => { const s = l.slice(0, Math.max(0, n)); n -= l.length; if (DLG.narr) text(g, s, 160 - (textW(l) >> 1), y0 + i * 16, 'w'); else text(g, s, 20, y0 + i * 16, 'w'); });
    if (DLG.name) { const w = Math.max(60, textW(DLG.name) + 26), x = DLG.side === 'L' ? 14 : 306 - w; const im = IMG['ui/name.png']; if (im) { g.drawImage(im, 0, 0, 12, 20, x, 155, 12, 20); for (let i = 12; i < w - 12; i++) g.drawImage(im, 20, 0, 1, 20, x + i, 155, 1, 20); g.drawImage(im, 80, 0, 12, 20, x + w - 12, 155, 12, 20); } text(g, DLG.name, x + (w + 1) / 2, 156, 'y', 11, 1); }
    if (DLG.n >= DLG.len) icon(g, 'down', 290, 217 + ((G.t / 260 | 0) % 2));
  }
  if (G.caption) { const c = G.caption; c.t += dt; if (c.t > 160) { const w = Math.max(...c.l.map(l => textW(l))) + 28, h = c.l.length * 17 + 12, y = 100 - (h >> 1); nine(g, 'win', 160 - (w >> 1), y, w, h); c.l.forEach((l, i) => text(g, l, 160, y + 6 + i * 17, 'w', 11, 1)); } }
  if (G.choice) { const c = G.choice; g.globalAlpha = .55; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; const [cy, cp] = chY(c.opts.length); { const L = wrap(c.q, 292); L.forEach((l, i) => text(g, l, 160, cy - 10 - L.length * 16 + i * 16, 'w', 11, 1)); } c.opts.forEach((o, i) => { nine(g, i === c.i ? 'slot_on' : 'slot', 60, cy + i * cp, 200, 24); text(g, o, 160, cy + 3 + i * cp, i === c.i ? 'y' : 'w', 11, 1); }); }
  if (G.dmenu) { g.globalAlpha = .7; g.fillStyle = '#120e1c'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; text(g, '쓰러졌다', 160, 80, 'r', 11, 1); spr(g, 'ui/rule.png', 100, 100);['다시 일어선다', '타이틀로'].forEach((s, i) => { nine(g, i === G.dmenu.i ? 'slot_on' : 'slot', 96, 128 + i * 28, 128, 24); text(g, s, 160, 131 + i * 28, i === G.dmenu.i ? 'y' : 'w', 11, 1); }); }
  g.restore();
}
function drawTouch() {
  if ((FGM || ASKT) && !MENU.on) return;
  if (!view.touch || view.keys) return; const g = U, show = G.controls && !MENU.on; const d = inp.tdown || {}; const p = G.player;
  if (G.scene && !MENU.on && G.mode === 'game') for (const n of ['menu', 'quest']) { const M = TB.find(b => b.n === n), im = IMG[`ui/btn_${n}.png`]; if (n === 'quest' && G.timer != null) continue; if (im) g.drawImage(im, d[n] ? 28 : 0, 0, 28, 28, M.x, M.y, 28, 28); if (n === 'quest' && questReady()) icon(g, 'q_done', M.x + 14, M.y + 14); }
  if (!show) return; g.globalAlpha = padAlpha(); spr(g, 'ui/dpad.png', view.pad.x, view.pad.y); for (const [k, n] of [['up', 'u'], ['down', 'd'], ['left', 'l'], ['right', 'r']]) if (d[k]) spr(g, `ui/dpad_${n}.png`, view.pad.x, view.pad.y);
  for (const b of TB) { if (b.n === 'menu' || b.n === 'quest' || H.spin && /^sk/.test(b.n)) continue; const ar = p?.armed; if (b.n === 'atk') { const n = p?.near || !ar ? 'talk' : 'atk'; if (!ar && !p?.near) g.globalAlpha = .5; g.drawImage(IMG[`ui/btn_${n}.png`], d.atk ? 52 : 0, 0, 52, 52, b.x, b.y, 52, 52); g.globalAlpha = padAlpha(); } else { if (!ar && b.n !== 'dodge' && b.n !== 'jump') continue; if (b.n === 'heavy' && !know('heavy') && !p?.lis || b.n === 'dodge' && !know('dodge') || b.n === 'guard' && !know('guard') || b.n === 'skill' && !know('body') && !p?.lis || b.n === 'item' && !H.pot) continue; if (G.perm && G.perm[b.n] === 0) continue; const hl = G.hint?.btn === b.n && (G.t / 220 | 0) % 2; g.drawImage(IMG[`ui/btn_${b.n}.png`], d[b.n] || hl ? b.z : 0, 0, b.z, b.z, b.x, b.y, b.z, b.z); if (b.n === 'item') { const pw = potWait(); if (pw) coolBtn(g, b, pw / POTCD, Math.ceil(pw / 1000)); else text(g, H.pot, b.x + 20, b.y + 17, 'w', 9); } if (b.n === 'skill' && p?.lis && p.ruT > G.t) coolBtn(g, b, (p.ruT - G.t) / 5000, Math.ceil((p.ruT - G.t) / 1000)); } if (b.n === 'atk' && G.hint?.btn === 'atk' && (G.t / 220 | 0) % 2) g.drawImage(IMG['ui/btn_atk.png'], 52, 0, 52, 52, b.x, b.y, 52, 52); }
  if (H.spin) skTouch(g, d); g.globalAlpha = 1;
}
// 다시 쓸 때까지 남은 만큼 버튼을 어둡게 덮는다
function coolBtn(g, b, k, s) { const a = g.globalAlpha; g.save(); g.beginPath(); g.arc(b.x + b.z / 2, b.y + b.z / 2, b.z / 2 - 2, 0, 7); g.clip(); g.globalAlpha = .62; g.fillStyle = '#120e1c'; const h = Math.ceil(b.z * k); g.fillRect(b.x, b.y + b.z - h, b.z, h); g.restore(); g.globalAlpha = 1; text(g, s, b.x + b.z / 2, b.y + b.z / 2 - 6, 'w', 9, 1); g.globalAlpha = a; }
// 대화 인물: 필드와 같은 도트 격자(1칸 = 1도트)에 맞춰 그리고, 그 장소의 빛을 함께 받는다
const FW = 132, FH = 152, dim = new Map();
function cell(f, ex, dm) {
  const amb = AMB[G.scene?.amb] || G.scene?.amb || '', k = [f, ex, dm, amb].join('|'); let c = dim.get(k); if (c) return c; const im = IMG['face/' + f + '.png']; if (!im) { img('face/' + f + '.png'); return null; }
  let g;[c, g] = mk(FW, FH); g.drawImage(im, ex * FW, 0, FW, FH, 0, 0, FW, FH); g.globalCompositeOperation = 'source-atop';
  if (amb) { g.globalCompositeOperation = 'multiply'; g.globalAlpha = .42; g.fillStyle = amb; g.fillRect(0, 0, FW, FH); } if (dm) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .5; g.fillStyle = '#120e1c'; g.fillRect(0, 0, FW, FH); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(im, ex * FW, 0, FW, FH, 0, 0, FW, FH); dim.set(k, c); if (dim.size > 32) dim.delete(dim.keys().next().value); return c;
}
function drawFaces(dt) {
  if (!DLG.on || DLG.narr && !DLG.L && !DLG.R) return; const k = view.k; dev.save(); dev.beginPath(); dev.rect(view.gx * k, view.gy * k, VW * k, VH * k); dev.clip(); dev.imageSmoothingEnabled = false;
  for (const s of ['L', 'R']) {
    const q = DLG[s]; if (!q) continue; q.t += dt; q.et = q.ep === q.ex ? (q.et || 0) + dt : 0; q.ep = q.ex; const on = DLG.side === s, c = cell(q.f, q.ex, on ? 0 : 1); if (!c) continue; const p = Math.min(1, q.t / 180), e = 1 - (1 - p) * (1 - p);
    const hop = on && q.ex === 4 && q.et < 170 ? Math.round(Math.sin(q.et / 170 * Math.PI) * 4) : 0, x = Math.round(s === 'L' ? 2 - (1 - e) * 40 : 318 - FW + (1 - e) * 40), y = 170 - FH + 2 + (on ? 0 : 4) - hop; dev.globalAlpha = Math.ceil(p * 4) / 4;
    dev.save(); dev.translate((view.gx + x) * k, (view.gy + y) * k); if (s === 'R') { dev.translate(FW * k, 0); dev.scale(-1, 1); } dev.drawImage(c, 0, 0, FW * k, FH * k); dev.restore();
  }
  dev.restore(); dev.imageSmoothingEnabled = false;
}

// ───────── 다른 인물로 싸우기 · 줍고 살펴보기 ─────────
// 리제트로 싸우는 동안만 몸과 무기를 바꾼다. 끝나면 원래대로 돌려놓는다
async function asLisette(body, x, z, f) {
  const saved = [H.body, H.wpn], old = G.player; G.actors = G.actors.filter(a => a !== old); H.body = body; H.wpn = 'rapier'; const p = hero(x, z, { armed: true }); p.slashC = 'steel'; snapCam();
  try { await f(p); } finally { [H.body, H.wpn] = saved; }
}
// 기술을 한 번씩 써 볼 때까지 버튼을 알려 준다
function lisHints() { let a = 0, b = 0, last = ''; return () => { const p = G.player; if (p.st === 'lunge') a = 1; if (p.ruT > G.t) b = 1; const w = !a ? 'heavy' : !b ? 'skill' : 'dodge'; if (w === last) return; last = w; if (a && b) { hint('회피한 직후에 질풍 찌르기를 쓰면 세 번 연속으로 찌릅니다.', 'dodge'); setTimeout(() => { if (G.hint?.btn === 'dodge') hint(null); }, 6000); } else hint(a ? keyDo('skill') + ' 누르면 루루가 마력탄을 쏘아 적의 앞을 가립니다.' : keyDo('heavy') + ' 누르면 질풍 찌르기로 적을 꿰뚫고 지나갑니다.', w); }; }
// 흩어진 것을 차례로 살펴보거나 줍는다. L: [[x, z, 이름표, 대사 또는 함수], ...]
async function lookAll(goal, L, o = {}) {
  const T = {}, seen = L.map(() => 0), sp = L.map((q, i) => { const a = new Spot({ id: 'la' + i, x: q[0], z: q[1], label: q[2], ...(o.ic ? { ic: o.ic, kind: 'item' } : { kind: 'see' }) }); G.actors.push(a); T['la' + i] = async w => { w.gone = 1; if (o.ic) AU.ui('up'); if (typeof q[3] === 'function') await q[3](); else if (q[3]) await talk(q[3]); seen[i] = 1; if (o.count) toast(`${o.count} ${seen.filter(Boolean).length}/${L.length}`, 'n'); }; return a; });
  await explore({ goal, talk: T, done: () => seen.every(Boolean), tick: () => { const i = seen.indexOf(0); G.goal = i < 0 ? null : { x: L[i][0], z: L[i][1] }; } }); for (const a of sp) a.gone = 1;
}
