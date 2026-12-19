/* ================= HIGH SCHOOL · Real world · Career Case File: Kidney Exchange Matchmaker (syllabus topic H144) =================
   The student is a transplant coordinator. People are drawn as simple tokens (a round head and a body coloured by ABO blood
   group, with the group's letter on a badge): no real people and no surgery imagery. All drawings are original.
   Pictures: red cells with their A / B markers, plasma with anti-A / anti-B antibodies, five donor → patient pair cards,
   a chain started by an altruistic donor through four pairs to a waiting-list patient, a three-way cycle with a clock,
   and the donor pool beside the waiting lines.
   Eight rounds: who a type O donor can give to, who a type AB patient can receive from, how many of five pairs are
   incompatible, which two pairs can swap, which pair can help the A→O pair, how many transplants a chain makes, why the
   operations in a cycle happen at the same time, and why type O patients wait longest. Placed in Real World → Medicine. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Medicine · Case File: Kidney Exchange';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, DARK = '#5d6475', EDGE = '#b9b3d6', LINK = '#8a8fa8';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  // blood-group colours: only to tell the groups apart (they say nothing about who matches whom)
  const COL = { A:'#3a7bd5', B:'#d9822b', AB:'#8a5cd6', O:'#2f9e6a', '':'#9aa0b5' };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a dashed link whose dashes drift along it at the same speed everywhere (neutral motion)
  const flowLine = (ctx, x0, y0, x1, y1, col, lw = 3, sp = 22) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now() * sp;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };
  const flowArrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0); flowLine(ctx, x0, y0, x1 - 12 * Math.cos(a), y1 - 12 * Math.sin(a), col, lw); arrow(ctx, x1 - 22 * Math.cos(a), y1 - 22 * Math.sin(a), x1, y1, col, lw); };
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const bob = (i, amp = 2.5) => amp * Math.sin(now() * 1.6 + i * 1.3);

  /* ---- a person token: round head and a body in the blood-group colour, the group's letter on a white badge ---- */
  const person = (ctx, x, y, type, s = 1, mark = null) => { const c = COL[type || ''];
    circ(ctx, x, y - 22 * s, 10 * s, '#f1eefb', c, 2.5);
    ctx.fillStyle = c; U.rr(ctx, x - 16 * s, y - 9 * s, 32 * s, 30 * s, 11 * s); ctx.fill();
    if (type) { circ(ctx, x, y + 6 * s, 10.5 * s, '#fff'); txt(ctx, type, x, y + 6 * s + (type.length > 1 ? 4.5 : 5.5) * s, c, Math.round((type.length > 1 ? 12 : 15) * s), 'center'); }
    if (mark === 'heart') heart(ctx, x + 17 * s, y - 28 * s, 7 * s, '#e0567a'); };
  const heart = (ctx, x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + r * 0.9);
    ctx.bezierCurveTo(x - r * 1.4, y - r * 0.1, x - r * 0.7, y - r * 1.2, x, y - r * 0.4); ctx.bezierCurveTo(x + r * 0.7, y - r * 1.2, x + r * 1.4, y - r * 0.1, x, y + r * 0.9); ctx.fill(); };
  // a kidney-bean icon (the shape only)
  const bean = (ctx, x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -10);
    ctx.bezierCurveTo(9, -14, 15, -5, 13, 4); ctx.bezierCurveTo(11, 13, 0, 14, -5, 8); ctx.bezierCurveTo(-1, 4, -1, -2, -5, -6); ctx.bezierCurveTo(-4, -9, -3, -9, 0, -10); ctx.closePath(); ctx.fill(); ctx.restore(); };

  /* ---- markers and antibodies ---- */
  const tri = (ctx, x, y, r, a, col) => { ctx.fillStyle = col; ctx.beginPath(); for (let k = 0; k < 3; k++) { const q = a + k * TAU / 3; k ? ctx.lineTo(x + r * Math.cos(q), y + r * Math.sin(q)) : ctx.moveTo(x + r * Math.cos(q), y + r * Math.sin(q)); } ctx.closePath(); ctx.fill(); };
  const sq = (ctx, x, y, r, a, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.fillRect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5); ctx.restore(); };
  const MA_ = '#3a7bd5', MB_ = '#d9822b';
  // a red cell (a pale disc with a dimple) with markers round its rim; the rim turns slowly
  const cell = (ctx, x, y, R, hasA, hasB, ph) => { const t = now();
    circ(ctx, x, y, R, '#f19a9a', '#c45a5a', 3); circ(ctx, x, y, R * 0.45, '#e98585');
    const n = 8, a0 = ph + t * 0.35; for (let k = 0; k < n; k++) { const a = a0 + k * TAU / n, px = x + (R + 7) * Math.cos(a), py = y + (R + 7) * Math.sin(a);
      if (hasA && hasB) { if (k % 2) tri(ctx, px, py, 7, a, MA_); else sq(ctx, px, py, 6, a, MB_); }
      else if (hasA) tri(ctx, px, py, 7, a, MA_); else if (hasB) sq(ctx, px, py, 6, a, MB_); } };
  // an antibody: a small Y whose two arms end in the notch that fits one marker shape
  const yab = (ctx, x, y, a, kind, s = 1) => { const col = kind === 'A' ? MA_ : MB_; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, 0); ctx.lineTo(-8, -9); ctx.moveTo(0, 0); ctx.lineTo(8, -9); ctx.stroke();
    // the notches: a V for anti-A (fits a triangle), a little cup for anti-B (fits a square)
    [-8, 8].forEach(dx => { ctx.beginPath(); if (kind === 'A') { ctx.moveTo(dx - 4, -14); ctx.lineTo(dx, -9); ctx.lineTo(dx + 4, -14); } else { ctx.moveTo(dx - 4, -14); ctx.lineTo(dx - 4, -9); ctx.lineTo(dx + 4, -9); ctx.lineTo(dx + 4, -14); } ctx.stroke(); });
    ctx.restore(); };

  /* ---- five donor → patient pair cards (rounds 3–5) ---- */
  const PAIRS = [['A', 'B'], ['B', 'A'], ['O', 'A'], ['A', 'O'], ['B', 'AB']];
  const PN = () => [T('Pair 1'), T('Pair 2'), T('Pair 3'), T('Pair 4'), T('Pair 5')];
  const pairCards = (ctx, x0 = 24, w = 470, hi = -1) => { const names = PN(), t = now();
    word(ctx, T('donor'), x0 + 190, 122, SOFT, 15, 120, 'center'); word(ctx, T('patient'), x0 + 380, 122, SOFT, 15, 120, 'center');
    PAIRS.forEach(([d, p], i) => { const y = 134 + i * 74, on = i === hi;
      ctx.fillStyle = on ? '#efeaff' : 'rgba(255,255,255,.88)'; U.rr(ctx, x0, y, w, 64, 14); ctx.fill(); ctx.strokeStyle = on ? VIO : EDGE; ctx.lineWidth = on ? 3 : 2; ctx.stroke();
      word(ctx, names[i], x0 + 16, y + 38, INK, 17, 104);
      const dx = x0 + 190, px = x0 + 380, cy = y + 34;
      flowLine(ctx, dx + 26, cy - 4, px - 26, cy - 4, LINK, 2.5);
      txt(ctx, '?', (dx + px) / 2, cy - 10 + 2 * Math.sin(t * 1.4 + i), SOFT, 16, 'center');
      person(ctx, dx, cy + bob(i, 1.5), d, 0.82); person(ctx, px, cy + bob(i + 2, 1.5), p, 0.82); }); };

  /* ---- option boxes on the right that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: red cells of the four groups with their markers, a type O donor in front
  const r1 = ctx => { const G4 = [['A', 1, 0], ['B', 0, 1], ['AB', 1, 1], ['O', 0, 0]];
    word(ctx, T('red blood cells'), 260, 128, SOFT, 15, 300, 'center');
    G4.forEach(([g, a, b], i) => { const x = 82 + i * 118, y = 200; cell(ctx, x, y, 30, a, b, i * 0.7); txt(ctx, g, x, y + 66, COL[g], 22, 'center'); });
    // legend
    tri(ctx, 60, 318, 8, -Math.PI / 2, MA_); word(ctx, T('A marker'), 76, 324, INK, 15, 160);
    sq(ctx, 270, 318, 7, 0, MB_); word(ctx, T('B marker'), 286, 324, INK, 15, 160);
    // the donor waiting to be matched, and four patients
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, 24, 352, 470, 150, 16); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    person(ctx, 86, 440 + bob(0), 'O', 1.1, 'heart'); word(ctx, T('donor'), 86, 490, SOFT, 15, 110, 'center');
    ['A', 'B', 'AB', 'O'].forEach((g, i) => { const x = 210 + i * 76; person(ctx, x, 440 + bob(i + 1), g, 0.95); });
    word(ctx, T('patients'), 324, 490, SOFT, 15, 260, 'center'); line(ctx, 140, 430, 168, 430, LINK, 2); txt(ctx, '?', 154, 422, SOFT, 18, 'center'); };
  // R2: plasma of the four groups with the antibodies each one makes; a type AB patient in front
  const ABS = { A:['B'], B:['A'], AB:[], O:['A', 'B'] };
  const r2 = ctx => { const t = now();
    word(ctx, T('antibodies in the blood'), 260, 128, SOFT, 15, 300, 'center');
    ['A', 'B', 'AB', 'O'].forEach((g, i) => { const x = 82 + i * 118, y = 205;
      ctx.fillStyle = '#fbf1d8'; U.rr(ctx, x - 50, y - 58, 100, 116, 16); ctx.fill(); ctx.strokeStyle = '#e0c98f'; ctx.lineWidth = 2; ctx.stroke();
      const list = ABS[g]; for (let k = 0; k < 4; k++) list.forEach((kind, j) => { const n = list.length, q = k * n + j, ph = q * 1.7 + i;
        const px = x - 28 + ((q * 37) % 58) + 4 * Math.sin(t * 0.8 + ph), py = y - 34 + Math.floor(q * 68 / (4 * n)) + 4 * Math.cos(t * 0.7 + ph);
        yab(ctx, px, py, 0.5 * Math.sin(t * 0.6 + ph), kind, 0.9); });
      txt(ctx, g, x, y + 86, COL[g], 22, 'center'); });
    yab(ctx, 70, 330, 0, 'A'); word(ctx, T('anti-A'), 88, 336, INK, 15, 150);
    yab(ctx, 270, 330, 0, 'B'); word(ctx, T('anti-B'), 288, 336, INK, 15, 150);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, 24, 362, 470, 140, 16); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    ['O', 'A', 'B', 'AB'].forEach((g, i) => { const x = 66 + i * 76; person(ctx, x, 444 + bob(i), g, 0.95); });
    word(ctx, T('donors'), 180, 492, SOFT, 15, 260, 'center');
    line(ctx, 344, 434, 380, 434, LINK, 2); txt(ctx, '?', 362, 426, SOFT, 18, 'center');
    person(ctx, 430, 444 + bob(5), 'AB', 1.1); word(ctx, T('patient'), 430, 492, SOFT, 15, 110, 'center'); };
  // R3: the five pairs; the tray on the right fills with as many cards as the slider says
  const r3 = (ctx, v) => { pairCards(ctx); const n = Math.max(0, Math.min(5, Math.round(v)));
    ctx.fillStyle = 'rgba(255,255,255,.7)'; U.rr(ctx, 600, 228, 300, 270, 18); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 5; i++) { const y = 244 + i * 50, on = i < n;
      ctx.fillStyle = on ? '#e9e4fb' : 'rgba(0,0,0,0)'; U.rr(ctx, 620, y, 260, 40, 10); ctx.fill(); ctx.strokeStyle = on ? '#9d8fd0' : '#ddd8ee'; ctx.lineWidth = 2; ctx.stroke();
      if (on) { person(ctx, 680, y + 26, '', 0.5); person(ctx, 820, y + 26, '', 0.5); flowLine(ctx, 696, y + 22, 804, y + 22, '#b3aad6', 2); } } };
  // R4 and R5: the same five pairs (R5 picks out pair 4, the pair named in the mission)
  const r4 = ctx => pairCards(ctx);
  const r5 = ctx => pairCards(ctx, 24, 470, 3);
  // R6: an altruistic O donor starts a chain through four pairs to a patient on the waiting list
  const CHAIN = [['A', 'O'], ['B', 'A'], ['A', 'B'], ['B', 'A']];   // [donor, patient] of each waiting pair
  const r6 = (ctx, v) => { const names = PN(), XS = [230, 390, 550, 710], PY = 300, DY = 412;
    word(ctx, T('patient'), 20, PY + 6, SOFT, 14, 64); word(ctx, T('donor'), 20, DY + 6, SOFT, 14, 64);
    CHAIN.forEach(([d, p], i) => { const x = XS[i];
      ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x - 56, 214, 112, 244, 16); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
      word(ctx, names[i], x, 240, INK, 16, 100, 'center'); line(ctx, x, PY + 30, x, DY - 40, '#d6d1ea', 2);
      person(ctx, x, PY + bob(i, 1.5), p, 0.9); person(ctx, x, DY + bob(i + 3, 1.5), d, 0.9); });
    // the altruistic donor and the waiting-list patient
    person(ctx, 120, DY + bob(7, 1.5), 'O', 1, 'heart'); word(ctx, T('altruistic donor'), 120, 462, SOFT, 14, 130, 'center');
    ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, 812, 214, 120, 132, 16); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    word(ctx, T('waiting list'), 872, 240, INK, 15, 108, 'center'); person(ctx, 872, PY + bob(9, 1.5), 'B', 0.9);
    // the arrows: each donor gives to the next patient
    const from = [[120, DY]].concat(XS.map(x => [x, DY])), to = XS.map(x => [x, PY]).concat([[872, PY]]);
    to.forEach(([x1, y1], i) => { const [x0, y0] = from[i]; flowArrow(ctx, x0 + 20, y0 - 14, x1 - 22, y1 + 8, '#7b6aa8', 3); });
    // the tray along the bottom: one bean per transplant set on the slider
    const n = Math.max(0, Math.min(10, Math.round(v)));
    for (let k = 0; k < 10; k++) { const x = 300 + k * 40, y = 496; if (k < n) bean(ctx, x, y, 0.9, '#c4566a'); else circ(ctx, x + 3, y + 1, 9, null, '#ddd8ee', 2); } };
  // R7: a three-way cycle of pairs (tokens without letters); the dashes run round the cycle and a clock ticks in the middle
  const r7 = ctx => { const t = now(), names = PN(), P = [[260, 196], [112, 424], [408, 424]];
    P.forEach(([x, y], i) => { ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x - 78, y - 58, 156, 92, 14); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
      word(ctx, names[i], x, y - 38, INK, 15, 140, 'center'); person(ctx, x - 36, y + 10 + bob(i, 1.5), '', 0.8); person(ctx, x + 36, y + 10 + bob(i + 2, 1.5), '', 0.8, 'heart'); });
    heart(ctx, 40, 128, 8, '#e0567a'); word(ctx, '= ' + T('donor'), 54, 134, SOFT, 14, 180);
    // the cycle: donor of pair 1 → patient of pair 2 → … → back to pair 1, drawn card to card
    flowArrow(ctx, 214, 244, 134, 362, '#7b6aa8', 3); flowArrow(ctx, 194, 424, 326, 424, '#7b6aa8', 3); flowArrow(ctx, 386, 362, 306, 244, '#7b6aa8', 3);
    // the clock
    const cx = 260, cy = 330; circ(ctx, cx, cy, 34, '#fff', DARK, 3); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, cx + 28 * Math.cos(a), cy + 28 * Math.sin(a), cx + 32 * Math.cos(a), cy + 32 * Math.sin(a), DARK, 2); }
    const am = -Math.PI / 2 + t * 0.6, ah = -Math.PI / 2 + t * 0.05 + 1; line(ctx, cx, cy, cx + 24 * Math.cos(am), cy + 24 * Math.sin(am), DARK, 2.5); line(ctx, cx, cy, cx + 15 * Math.cos(ah), cy + 15 * Math.sin(ah), DARK, 3.5); dot(ctx, cx, cy, DARK, 4); };
  // R8: the donor pool (more O and A than B and AB, as in many countries) and the four waiting lines
  const POOL = ['O', 'A', 'O', 'A', 'O', 'B', 'A', 'O', 'AB', 'A'], LINES = [['A', 3], ['B', 3], ['AB', 1], ['O', 6]];
  const r8 = ctx => { const t = now();
    word(ctx, T('donors'), 30, 132, SOFT, 15, 200);
    POOL.forEach((g, i) => person(ctx, 50 + i * 46, 186 + bob(i, 2), g, 0.72));
    word(ctx, T('waiting patients'), 30, 252, SOFT, 15, 300);
    LINES.forEach(([g, n], j) => { const y = 296 + j * 56; ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, 24, y - 22, 470, 48, 12); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, g, 52, y + 9, COL[g], 20, 'center');
      for (let k = 0; k < n; k++) { const x = 104 + k * 56 + 3 * Math.sin(t * 1.2 + k + j); person(ctx, x, y + 6, g, 0.55); } }); };

  /* ================= H144 · Career Case File: Kidney Exchange Matchmaker ================= */
  G('w-med')('H144', 'cskidney', '🫘', 'Kidney Exchange Matchmaker', 'Kidney Exchange: Blood-Group Matching, Swaps and Chains',
    'Many people who need a new kidney have a relative or friend who is willing to give one, but the two often do not match. A <b>kidney exchange</b> lets such pairs swap donors with other pairs, so that each patient gets a kidney that suits them. An <b>altruistic donor</b>, who gives to a stranger, can start a <b>chain</b> in which each pair\'s donor gives to the next pair\'s patient. Real matching checks the <b>ABO blood group</b> first and then <b>tissue antibodies</b> (a crossmatch), so blood group alone never settles a match. Red cells of group A carry an A marker, group B a B marker, AB both and O neither, and a patient\'s antibodies attack any marker their own blood lacks. So an <b>O</b> donor can give to every group, an <b>AB</b> patient can receive from every group, an A donor gives to A and AB, and a B donor gives to B and AB. In a <b>cycle</b> of swaps all the operations happen at once, so no donor can back out after their own patient has been helped. A chain makes one more transplant than the number of pairs it passes through. Type O patients wait longest, because they can take only O kidneys while O kidneys suit everyone.',
    'O → O, A, B, AB      A → A, AB      B → B, AB      AB → AB      chain through n pairs: n + 1 transplants',
    'A kidney suits a patient by blood group when the donor\'s red cells carry no marker that the patient\'s own blood lacks. Check every donor → patient arrow with that rule. In a chain, count the arrows: each arrow is one transplant.',
    'Make 12 paper cards: 6 donors and 6 patients, each with a blood group (A, B, AB or O). Pair them up at random, mark the pairs that cannot match, then look for two-way swaps. Add one extra O donor card and see how long a chain it can start.',
    [ chp('Universal donor?', 'Case file: you are the <b>transplant coordinator</b> of a kidney exchange. Kidneys are matched first by <b>ABO blood group</b>; the picture shows the markers on the red cells of each group, and a patient\'s body attacks any marker that their own blood lacks. A donor has type <b>O</b>. Which patients can receive this kidney by blood group?', ['Only type O patients', 'Types A and B only', 'All four blood types', 'Only type AB patients'], 3,
        'Type O red cells carry neither the A nor the B marker, so no patient\'s antibodies find anything to attack: an O kidney suits O, A, B and AB patients. That is why type O donors are called universal donors (tissue antibodies are still checked).', r1),
      chp('Universal patient?', 'Each blood group makes <b>antibodies</b> against the markers it lacks, as the picture shows. A patient has type <b>AB</b>. Which donors can give this patient a kidney by blood group?', ['All four blood types', 'Only type AB donors', 'Only type O donors', 'Types A and B only'], 1,
        'AB blood carries both markers, so it makes neither anti-A nor anti-B antibodies, and nothing in an O, A, B or AB kidney is attacked. AB patients can receive from every group, but AB donors can give only to AB patients.', r2),
      pic('Who cannot match?', 'Five patients each came with a willing donor. The pairs are <b>A→B</b>, <b>B→A</b>, <b>O→A</b>, <b>A→O</b> and <b>B→AB</b> (donor → patient). How many pairs are <b>incompatible</b> by blood group, so the donor cannot give to their own patient?', 3, [0, 5, 1, 'incompatible pairs'],
        'A→B no (B blood has anti-A), B→A no (A blood has anti-B), O→A yes (O suits everyone), A→O no (O blood has both antibodies), B→AB yes (AB accepts all). That makes 3 incompatible pairs: pairs 1, 2 and 4.', r3),
      chp('A two-way swap', 'In a <b>two-way swap</b>, two pairs exchange donors: each donor gives to the <b>other</b> pair\'s patient. Which two pairs can swap so that <b>both</b> patients get a kidney that matches by blood group?', ['Pairs 1 and 4', 'Pairs 1 and 2', 'Pairs 2 and 5', 'Pairs 2 and 4'], 2,
        'Pair 1 is A→B and pair 2 is B→A. Swapped, the A donor of pair 1 gives to the A patient of pair 2, and the B donor of pair 2 gives to the B patient of pair 1: both match. With pair 4 an A or B kidney would go to an O patient, and with pair 5 the A patient of pair 2 would get a B kidney.', r4),
      chp('Help for pair 4', 'The patient of pair 4 has type <b>O</b> and can take only an O kidney, but the donor has type A. Which pair should swap donors with pair 4, so that <b>both</b> patients in the swap get a kidney that matches by blood group?', ['Pair 1', 'Pair 2', 'Pair 5', 'Pair 3'], 4,
        'Only pair 3 has an O donor. Its O kidney goes to the O patient of pair 4, and the A donor of pair 4 gives to the A patient of pair 3, who still gets a match. A pair that could match on its own can join a swap and open the only way to a match for someone else.', r5),
      pic('Start a chain', 'An <b>altruistic donor</b> with type <b>O</b> gives a kidney to a stranger and starts a <b>chain</b> through the <b>4</b> waiting pairs in the picture: each pair\'s donor gives to the next patient, and the last donor gives to a patient on the <b>waiting list</b>. How many transplants does the chain make?', 5, [0, 10, 1, 'transplants in the chain'],
        'Count the arrows: the altruistic donor gives to pair 1, pairs 1, 2 and 3 each give to the next pair, and pair 4 gives to the waiting-list patient: 1 + 3 + 1 = 5 transplants, one more than the 4 pairs.', r6),
      chp('All at once', 'You plan a <b>three-way cycle</b>: the donor of pair 1 gives to the patient of pair 2, pair 2 gives to pair 3, and pair 3 gives back to pair 1. The <b>6</b> operations are booked for the <b>same time</b>, which needs many teams on one day. Why do coordinators insist on that?', ['Kidneys spoil within minutes', 'So no donor can back out later', 'Blood types change during the day', 'One team must do every operation'], 2,
        'Donors may change their minds; if one patient were helped first, that patient\'s donor could back out and leave a pair that has already given a kidney with nothing. The other view is that so many teams at once is hard to arrange, which is why cycles stay at 2 or 3 pairs, while chains from an altruistic donor can be spread over weeks: a kidney stays usable for hours, and a broken chain leaves no pair worse off.', r7),
      chp('Who waits longest?', 'Exchange programs find that patients with type <b>O</b> blood wait the longest for a match. What is the main reason?', ['Type O is the rarest blood group', 'O kidneys fail sooner after transplant', 'Only O fits them; O fits everyone', 'O patients are always more ill'], 3,
        'An O patient can take only an O kidney, but an O kidney suits every group, so many O kidneys go to A, B and AB patients too. Type O is in fact the most common group. The lesson: compatible pairs and altruistic O donors who join an exchange shorten the wait for O patients.', r8) ]);
})();
