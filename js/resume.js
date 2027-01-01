'use strict';
// ───────── 실시간 저장: 장면 안의 어디까지 왔는지 기억했다가 그 자리에서 이어 간다 ─────────
// 장면은 대사·이동·전투·선택이 차례로 이어진 것이므로, 지나온 개수를 세어 둔다.
// 불러올 때는 장면을 화면 없이 빠르게 되짚은 뒤, 저장된 상태를 덮어쓰고 이어서 진행한다.
let BT = null, PEND = null;
const hs = () => { const { snap, ...r } = H; return JSON.stringify(r); };
const hput = s => { const sn = H.snap, pd = H.pad; for (const k in H) if (k !== 'snap') delete H[k]; Object.assign(H, JSON.parse(s)); H.snap = sn; H.pad = pd; H.cv = 9; mkReg(); G.player?.refresh(); };
const body = p => p && [p.x, p.z, p.face, p.hp, p.mp, p.sp].map(v => Math.round(v * 10) / 10);
const setBody = (p, b) => { if (!p || !b) return; const D = derive();[p.x, p.z, p.face] = b; p.hp = Math.min(D.hp, Math.max(b[3], D.hp * .35)); p.mp = Math.min(D.mp, b[4]); p.sp = Math.min(D.sp, b[5]); };
const foeState = f => [f.x, f.z, f.face, f.hp, f.dead ? 1 : 0, G.actors.includes(f) && !f.gone ? 0 : 1].map(v => Math.round(v * 10) / 10);
function btStart(r) {
  BT = { ch: H.ch, sc: H.sc, h0: r ? r.h0 : hs(), n: 0, log: r ? r.log : {}, depth: 0, cur: null, lv: null }; BT.hb = BT.h0; G.rs = null;
  if (r) { hput(r.h0); if (r.n) { RE = { to: r.n, r, t: performance.now() }; G.skip = true; const re = RE; setTimeout(() => { if (RE === re && G.mode === 'game') { hput(re.r.h0); RE = null; startGame(); } }, 25000); } else { BT.lv = r.lv; } }
}
function reEnd() { const r = RE.r; RE = null; BT.hb = r.hb; hput(r.hb); BT.lv = r.lv; G.skip = false; G.veil = 1; G.fade = Math.min(1, G.fade); for (const s of ['L', 'R']) if (DLG[s]) img('face/' + DLG[s].f + '.png'); const w = AU.want; AU.cur = undefined; AU.play(w); }
function bdone(v) { const b = BT; if (!b || b.depth) return; if (v !== undefined && !RE) b.log[b.n] = v; b.n++; if (RE) { if (b.n >= RE.to) reEnd(); } else { b.hb = hs(); if (!G.skip) saveGame(); } }
// 지금 진행 중인 조작 구간의 상태
const liveState = () => { const b = BT, p = G.player; if (!b.cur) return null; const F = b.foes; return { n: b.n, h: hs(), p: body(p), m: G.rs, f: F && F.length === b.fn && G.foes === F ? F.map(foeState) : null }; };
function resumeData() { const b = BT; if (!b || G.mode !== 'game' || b.ch !== H.ch || b.sc !== H.sc) return null; return { ch: b.ch, sc: b.sc, h0: b.h0, hb: b.hb, n: b.n, log: b.log, lv: liveState() }; }
// 조작 구간 하나. run: 실제로 진행, redo: 이미 지나온 구간의 결과만 재현
async function beat(kind, run, redo, end) {
  const b = BT, id = RUN; if (!b || b.depth) return run(null);
  if (RE) { const L = b.log[b.n] || {}; let v; b.depth++; try { v = await redo(L); } finally { b.depth--; } chk(id); if (L.h) hput(L.h); bdone(); return v; }
  const lv = b.lv && b.lv.n === b.n ? b.lv : null; b.lv = null; if (lv && kind !== 'choice') hput(lv.h); b.cur = kind; b.foes = null; b.depth++; let v;
  try { v = await run(lv); } finally { b.depth--; b.cur = null; b.foes = null; if (BT === b) G.rs = null; } chk(id); bdone({ h: hs(), ...end(v) }); return v;
}
function autoSave(dt) { if (RE || G.mode !== 'game' || !G.controls || !BT) return; G.saveT = (G.saveT || 0) + dt; if (G.saveT > 1500) { G.saveT = 0; saveGame(); } }
