'use strict';
// ───────── 게임 화면 안의 키보드: 휴대폰을 어떻게 들어도 게임과 같은 방향으로 나온다 ─────────
const KBJ = { L: 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V: 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', T: ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ' };
const KBV = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' }, KBT = { ㄱㅅ: 'ㄳ', ㄴㅈ: 'ㄵ', ㄴㅎ: 'ㄶ', ㄹㄱ: 'ㄺ', ㄹㅁ: 'ㄻ', ㄹㅂ: 'ㄼ', ㄹㅅ: 'ㄽ', ㄹㅌ: 'ㄾ', ㄹㅍ: 'ㄿ', ㄹㅎ: 'ㅀ', ㅂㅅ: 'ㅄ' };
const kbSplit = (M, c) => Object.keys(M).find(k => M[k] === c);
const KBR = { ko: ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'], en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], no: ['1234567890'] }, KBS = { ㅂ: 'ㅃ', ㅈ: 'ㅉ', ㄷ: 'ㄸ', ㄱ: 'ㄲ', ㅅ: 'ㅆ', ㅐ: 'ㅒ', ㅔ: 'ㅖ' };
const kbCur = k => k.L && k.V ? String.fromCharCode(0xac00 + (KBJ.L.indexOf(k.L) * 21 + KBJ.V.indexOf(k.V)) * 28 + (k.T ? KBJ.T.indexOf(k.T) : 0)) : k.L || k.V || '', kbText = k => k.s + kbCur(k);
// 글자 그림에 없는 글자는 입력하지 않는다
const kbHas = k => !(k.L && k.V) || FM[11].m.has(kbCur(k));
const kbNew = (max, sp) => ({ s: '', L: '', V: '', T: '', m: 'ko', sh: 0, max, sp, pr: null, pt: 0 });
function kbDone(k) { k.s = kbText(k); k.L = k.V = k.T = ''; }
function kbType(k, c) {
  const o = { ...k }; if (/[ㄱ-ㅎ]/.test(c)) {
    if (k.L && k.V) { const t = k.T ? KBT[k.T + c] : KBJ.T.includes(c) ? c : 0; if (t && kbHas({ ...k, T: t })) k.T = t; else { kbDone(k); k.L = c; } } else { if (k.L || k.V) kbDone(k); k.L = c; }
  } else if (/[ㅏ-ㅣ]/.test(c)) {
    if (k.T) { const d = kbSplit(KBT, k.T), n = d ? d[1] : k.T; k.T = d ? d[0] : ''; kbDone(k); k.L = n; k.V = c; } else if (k.V) { const v = KBV[k.V + c]; if (v) k.V = v; else { kbDone(k); k.V = c; } } else k.V = c;
  } else { kbDone(k); k.s += c; }
  if ([...kbText(k)].length > k.max || !kbHas(k)) { Object.assign(k, o); AU.ui('no'); return; } AU.ui('move');
}
function kbBack(k) { AU.ui('move'); if (k.T) k.T = kbSplit(KBT, k.T)?.[0] || ''; else if (k.V) k.V = kbSplit(KBV, k.V)?.[0] || ''; else if (k.L) k.L = ''; else k.s = [...k.s].slice(0, -1).join(''); }
// 글자판. 반환: 누를 수 있는 자리 목록
function kbKeys(k) {
  const R = [], Y = 112, H_ = 30, add = (x, y, w, c, l, o) => R.push({ x, y, w, h: H_, c, l, ...o }), rows = [...(k.m === 'no' ? ['1234567890'] : KBR[k.m])]; if (k.m === 'no') rows.push('', '');
  rows.forEach((r, j) => { const L = [...r], n = L.length, x0 = j === 2 ? 50 : 160 - n * 15.5; L.forEach((c, i) => { const q = k.sh ? k.m === 'en' ? c.toUpperCase() : KBS[c] || c : c; add(x0 + i * 31, Y + j * 32, 30, q, q); }); });
  if (k.m !== 'no') add(5, Y + 64, 42, 'shift', k.m === 'en' ? '대문자' : '쌍자음', { on: k.sh, sm: 1 }); add(269, Y + 64, 46, 'back', '지우기', { sm: 1 });
  add(5, Y + 96, 58, 'lang', k.m === 'ko' ? '영어' : '한글', { sm: 1 }); add(66, Y + 96, 46, 'num', k.m === 'no' ? '글자' : '숫자', { sm: 1 }); if (k.sp) add(115, Y + 96, 96, ' ', '띄어쓰기', { sm: 1 }); add(k.sp ? 214 : 115, Y + 96, k.sp ? 101 : 200, 'ok', '이 이름으로 한다', { sm: 1, hi: 1 }); return R;
}
function kbDown(x, y) { // 누르는 순간 바로 입력된다
  const k = KBD; let b = null, bd = 9; for (const q of kbKeys(k)) { const d = Math.max(q.x - x, x - q.x - q.w, q.y - y, y - q.y - q.h, 0); if (d < bd) { bd = d; b = q; } } if (!b) return false; k.pr = b.c; k.pt = 140;
  if (b.c === 'shift') { k.sh ^= 1; AU.ui('move'); } else if (b.c === 'back') kbBack(k); else if (b.c === 'lang') { kbDone(k); k.m = k.m === 'ko' ? 'en' : 'ko'; k.sh = 0; AU.ui('move'); } else if (b.c === 'num') { kbDone(k); k.m = k.m === 'no' ? 'ko' : 'no'; k.sh = 0; AU.ui('move'); } else if (b.c === 'ok') TT.act = 1; else { kbType(k, b.c); if (k.sh && k.m === 'ko') k.sh = 0; } TT.nm = kbText(k); return true;
}
function drawKbd(g, title, ph, back) {
  const k = KBD, s = kbText(k); if (k.pt > 0) k.pt -= 16; nine(g, 'win', 40, 22, 240, 82); text(g, title, 160, 32, 'g', 11, 1); nine(g, 'slot_on', 80, 52, 160, 30); text(g, s || ph, 160, 59, s ? 'w' : 'd', 11, 1); if ((performance.now() / 450 | 0) % 2) { g.fillStyle = '#f8dc74'; g.fillRect(162 + (textW(s) >> 1), 59, 1, 14); } text(g, `${k.max}글자까지`, 160, 86, 'd', 9, 1); if (back) text(g, back, 262, 30, 'd', 9, 1);
  for (const b of kbKeys(k)) { const on = k.pt > 0 && k.pr === b.c || b.on || b.hi; nine(g, on ? 'slot_on' : 'slot', Math.round(b.x), b.y, b.w, b.h); text(g, b.l, b.x + b.w / 2, b.y + (b.sm ? 9 : 7), on ? 'y' : 'w', b.sm ? 9 : 11, 1); }
}
