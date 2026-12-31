'use strict';
async function startGame() {
  const id = ++RUN; let re = PEND && PEND.h === H && PEND.r.ch === H.ch && PEND.r.sc === H.sc ? PEND.r : null; PEND = null; RE = null; BT = null; G.mode = 'game'; G.scene = null; AU.play(null); G.fade = 1;
  try {
    POTCD = H.spin ? 11000 : 8000; layoutTouch(); offFix(); if (H.spin) { spSync(); if (H.ch < MAINN) H.ch = MAINN; } for (; H.ch < (H.spin ? CHAPTERS.length : MAINN); H.ch++, H.sc = 0) {
      const c = CHAPTERS[H.ch]; if (H.sc === 0 && !re) { H.best = Math.max(H.best, H.ch); for (const k in H.q) if (H.q[k].s === 1 || H.q[k].s === 2) H.q[k].s = 4; const { snap, ...rest } = H; H.snap = H.snap || {}; H.snap[H.ch] = JSON.stringify(rest); saveGame(); await card(chNo(H.ch), c.name, c.part); }
      for (; H.sc < c.scenes.length; H.sc++) { if (!re) toast(saveBlocked() ? '저장하지 못했다' : '자동 저장', 'd'); G.skip = false; endTalk(); G.usedDragon = 0; G.roam = null; if (!re) { G.azLock = 0; await azGate(c.scenes[H.sc]); } G.azLock = azScene(c.scenes[H.sc]) ? 1 : 0; btStart(re); if (!re) saveGame(); re = null;
        try { await c.scenes[H.sc](); chk(id); if (RE) reEnd(); } catch (e) { if (!RE || e instanceof Abort) throw e; console.error('resume', e); hput(RE.r.h0); RE = null; H.sc--; continue; }
        endTalk(); if (G.fade < 1) await fade(1, 350); }
    }
    if (H.spin) { H.ch = CHAPTERS.length - 1; H.sc = 0; saveGame(); return toTitle(); } H.ch = MAINN - 1; H.sc = CHAPTERS[H.ch].scenes.length - 1; H.done = MAINN; BT = null; saveGame(); await ending();
  } catch (e) { if (!(e instanceof Abort)) { console.error(e); window.__err = (window.__err || '') + (e.stack || e); if (id === RUN) rescue(); } }
}
// 뜻밖의 문제가 생기면 타이틀로 내보내지 않고 방금 저장된 자리에서 다시 잇는다
let RSC = []; function rescue() {
  const n = performance.now(), k = H.spin ? 'ark.p' + (H.slot || 1) : 'ark.save'; RSC = RSC.filter(t => n - t < 60000); RSC.push(n); if (RSC.length > 3 || !slotInfo(k)) return toTitle();
  loadGame(k); if (RSC.length > 1) PEND = null; startGame(); setTimeout(() => toast('방금 있던 자리에서 다시 시작합니다', 'y'), 1200);
}
const liveMark = v => { try { v ? sessionStorage.setItem('ark.live', v) : sessionStorage.removeItem('ark.live'); } catch (e) { } };
async function ending() { G.fade = 1; G.scene = null; G.actors = []; G.player = null; G.roam = null; G.wild = null; if (!H.end) { H.end = 1; opt.spn = 0; saveGame(); AU.play('home'); await wait(900); await caption('아크 레이든\n기억되지 않는 이름', 4200); await caption('원작 소설 ‘기억되지 않는 이름’', 3000); await caption('끝', 3600); await caption('이어하기를 고르면\n서쪽 집에서 자유롭게 돌아다닐 수 있습니다.', 3600); } toTitle(); }
let last = 0, acc = 0; const STEP = 1000 / 60;
function update(dt) {
  G.t += dt; autoSave(dt); pollPad(); if (G.mode === 'title') { titleTick(dt); return; }
  if (MENU.on) { menuTick(); return; } if (hit('menu')) { openMenu(); return; } if (hit('quest')) { openMenu(2); return; }
  if (G.stop > 0) { G.stop -= dt; return; } if (G.shakeT > 0) { G.shakeT -= dt; if (G.shakeT <= 0) G.shake = 0; } if (G.flashT > 0) G.flashT -= dt;
  if (G.busyTalk && G.controls) G.controls = false; const slow = G.slow || 1; const d = dt * slow;
  for (const a of G.actors) a.tick(d); G.actors = G.actors.filter(a => !a.gone); for (const f of G.fx) f.t += d; G.fx = G.fx.filter(f => f.t < f.life); camUpdate(dt); runWaits(dt);
}
function render(dt) {
  if (G.mode === 'title') { drawTitle(); drawTitleUI(); } else { drawWorld(); if (MENU.on) { U.clearRect(0, 0, view.sw, view.sh); drawMenu(); } else drawUI(dt); }
  drawTouch(); if (view.dirty) { view.dirty = false; const g = B; g.fillStyle = '#120e1c'; g.fillRect(0, 0, view.sw, view.sh); const s = IMG['ui/side.png']; if (s) for (let y = 0; y < view.sh; y += 32) for (let x = 0; x < view.sw; x += 32) g.drawImage(s, x, y); const p = IMG['ui/pillar.png'], b = IMG['ui/beam.png']; if (view.gx > 0 && p) for (let y = 0; y < view.sh; y += 16) { g.drawImage(p, view.gx - 8, y); g.drawImage(p, view.gx + VW, y); } if (view.gy > 0 && b) for (let x = view.gx - 8; x < view.gx + VW + 8; x += 16) { g.drawImage(b, x, view.gy - 8); g.drawImage(b, x, view.gy + VH); } }
  const k = view.k, w = Math.round(VW * k), h = Math.round(VH * k), x = Math.round(view.gx * k), y = Math.round(view.gy * k); dev.imageSmoothingEnabled = false; dev.globalAlpha = 1; if (view.gx || view.gy) dev.drawImage(backC, 0, 0, Math.round(view.sw * k), Math.round(view.sh * k));
  if (G.cam.zoom > 1) { const z = G.cam.zoom, zw = VW / z, zh = VH / z, t = G.cam.zt, cx = t ? t.x - G.cam.x : 160, cy = (t ? t.z - t.y - 18 : 150) - (G.cam.oy || 0) + (DLG.on ? 26 : 0); dev.drawImage(worldC, clamp(Math.round(cx - zw / 2), 0, VW - zw), clamp(Math.round(cy - zh / 2), 0, VH - zh), zw, zh, x, y, w, h); } else dev.drawImage(worldC, x, y, w, h);
  if (G.gray) { dev.globalCompositeOperation = 'saturation'; dev.globalAlpha = G.gray; dev.fillStyle = '#808080'; dev.fillRect(x, y, w, h); dev.globalCompositeOperation = 'source-over'; dev.globalAlpha = 1; }
  if (G.fade > 0) { dev.globalAlpha = G.fade; dev.fillStyle = G.fadeC; dev.fillRect(x, y, w, h); dev.globalAlpha = 1; } if (G.flashT > 0) { dev.globalAlpha = .6; dev.fillStyle = G.flashCol; dev.fillRect(x, y, w, h); dev.globalAlpha = 1; }
  if (RE || G.veil > 0) { dev.globalAlpha = RE ? 1 : G.veil; dev.fillStyle = '#120e1c'; dev.fillRect(x, y, w, h); dev.globalAlpha = 1; if (!RE) G.veil -= dt / 500; }
  if (G.card) drawCard(dt); if (!MENU.on && G.mode !== 'title') drawFaces(dt); dev.drawImage(uiC, 0, 0, Math.round(view.sw * k), Math.round(view.sh * k));
}
function drawCard(dt) { const c = G.card; c.t += dt; const g = U; g.save(); g.translate(view.gx, view.gy); if (c.t > 200) { spr(g, 'ui/emblem.png', 40, 0); if (c.part) { text(g, c.part[0], 160, 60, 'g', 11, 1); text(g, c.part[1], 160, 76, 'w', 11, 1); } text(g, c.no, 160, 104, 'd', 11, 1); text(g, c.title, 160, 122, 'y', 11, 1); if (c.t > 500) spr(g, 'ui/rule.png', 100, 142); } g.restore(); }
function loop(t) { requestAnimationFrame(loop); let dt = Math.min(100, t - last); last = t; acc += dt * (window.__fast || 1); let n = 0; while (acc >= STEP && n < 5 * (window.__fast || 1)) { update(STEP); acc -= STEP; n++; } if (acc > STEP * 5) acc = 0; render(dt); }
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250)); document.addEventListener('visibilitychange', () => { if (AU.ctx) document.hidden ? AU.ctx.suspend() : AU.ctx.resume(); if (document.hidden && G.mode === 'game' && G.controls && !window.__fast) openMenu(); });
for (const e of ['pagehide', 'visibilitychange']) addEventListener(e, () => { if (G.mode === 'game' && (e === 'pagehide' || document.hidden)) saveGame(); if (e === 'pagehide') liveMark(0); }, true);
(async () => {
  resize(); const ui = Object.keys(UIDATA.ui).map(n => 'ui/' + n + '.png'); await need([...ui, FONTDATA[11].img, FONTDATA[9].img, 'bg/far_night.png']); need(['spark', 'dust', 'shadow', 'light', 'aura', 'slash_wood_11', 'slash_wood_16', 'slash_steel_16', 'slash_steel_20', 'slash_steel_23', 'slash_ice_23', 'slash_ice_16', 'slash_dark_16'].map(n => 'fx/' + n + '.png')); need(Object.keys(WEAPS()).map(n => `char/w_${n}.png`));
  need(['ark8', 'ark13', 'ark13s', 'ark13o', 'ark13v', 'ark14', 'ark15', 'ark16', 'ark18', 'ark20'].map(sheet)); await syncSaves(); loadGame(newest()); let lv = null; try { lv = sessionStorage.getItem('ark.live'); } catch (e) { } toTitle(); if (lv && slotInfo(lv)) { liveMark(0); loadGame(lv); startGame(); } view.dirty = true; requestAnimationFrame(t => { last = t; loop(t); });
})();
function WEAPS() { const o = {}; for (const n of ['wood', 'iron', 'black', 'two', 'azure', 'rapier', 'dual', 'dagger', 'club', 'spear', 'gspear', 'gsword', 'axe', 'curved', 'flame', 'stein', 'zen', 'levian', 'crack', 'stick']) o[n] = 1; return o; }
