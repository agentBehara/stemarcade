/* ================= HIGH SCHOOL · Real world · Career Case File: Fair Sensor (syllabus topic H156) =================
   The student is a biomedical engineer testing a fingertip pulse oximeter. All drawings are original: the finger is a
   plain outline (no skin colour), the clip, light source and detector are simple shapes, and the light is drawn in a
   neutral grey so no picture shows which colours are used or which way they are absorbed. Only fictional Group A and
   Group B appear in play; the real study is described in the topic notes.
   Eight rounds: which light the sensor uses, how oxygen-rich haemoglobin absorbs it, the error of one reading, the miss
   rates of Group A and Group B, how many times as likely a Group A reading was missed, the plan before approval, and the
   lesson for anyone who builds a sensor. Placed in Real World → Medicine. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Medicine · Case File: Fair Sensor';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, DARK = '#5d6475', EDGE = '#b9b3d6', LINK = '#8a8fa8', BEAM = '#a49ec0', CASE = '#e4e0f2', SCR = '#2f3446', WAVE = '#8fd3c8';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, r, fill, stroke, lw = 2, dash) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dashes that drift along a segment at one steady speed (neutral motion)
  const flowLine = (ctx, x0, y0, x1, y1, col, lw = 3, sp = 22) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now() * sp;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };
  const bob = (i, amp = 2.5) => amp * Math.sin(now() * 1.6 + i * 1.3);

  /* ---- the pulse wave (plethysmograph): blood volume in the fingertip rises with each beat; ~72 beats a minute ---- */
  const pulse = p => { p = ((p % 1) + 1) % 1; return Math.exp(-Math.pow((p - 0.22) / 0.08, 2)) + 0.38 * Math.exp(-Math.pow((p - 0.5) / 0.07, 2)); };
  const pleth = (ctx, x, y, w, h, col = WAVE) => { const t = now() * 1.2; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const u = i / 60, py = y + h - 4 - (h - 8) * pulse(u * 2 - t) / 1.05; i ? ctx.lineTo(x + u * w, py) : ctx.moveTo(x + u * w, py); } ctx.stroke(); };
  // a small monitor screen with the pulse wave and, if given, a number from the mission
  const screen = (ctx, x, y, w, h, num) => { box(ctx, x, y, w, h, 12, SCR, DARK, 3); box(ctx, x + 8, y + 8, w - 16, h - 16, 8, '#384055');
    const ww = num ? w * 0.52 : w - 28; pleth(ctx, x + 14, y + 14, ww, h - 28);
    if (num) { txt(ctx, num, x + w - 16, y + h / 2 + 10, '#f4f1ff', Math.round(h * 0.36), 'right'); } };

  /* ---- the fingertip clip: a plain finger outline between two jaws; light source on top, detector below ---- */
  // light dots travel from the source down through the finger to the detector at one steady speed (no colour)
  const probe = (ctx, cx, cy, s = 1, q = false) => { const t = now();
    // hinge and jaws
    line(ctx, cx - 64 * s, cy - 44 * s, cx - 64 * s, cy + 44 * s, DARK, 4 * s);
    box(ctx, cx - 70 * s, cy - 70 * s, 128 * s, 40 * s, 14 * s, CASE, DARK, 2.5);
    box(ctx, cx - 70 * s, cy + 30 * s, 128 * s, 40 * s, 14 * s, CASE, DARK, 2.5);
    // the finger: outline only, entering from the left, rounded tip, a nail line on top
    ctx.save(); ctx.beginPath(); const fx0 = cx - 160 * s, fx1 = cx + 34 * s, R = 24 * s;
    ctx.moveTo(fx0, cy - R); ctx.lineTo(fx1, cy - R); ctx.arc(fx1, cy, R, -Math.PI / 2, Math.PI / 2); ctx.lineTo(fx0, cy + R);
    ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 4 * s, cy - R); ctx.quadraticCurveTo(cx + 30 * s, cy - R - 2 * s, cx + 46 * s, cy - 12 * s); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx0 + 60 * s, cy - R + 6 * s); ctx.quadraticCurveTo(fx0 + 66 * s, cy, fx0 + 60 * s, cy + R - 6 * s); ctx.strokeStyle = '#c9c4dc'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    // light source (top) and detector (bottom), plain grey
    box(ctx, cx - 12 * s, cy - 34 * s, 24 * s, 9 * s, 3 * s, '#9a96ad', DARK, 1.5);
    box(ctx, cx - 12 * s, cy + 25 * s, 24 * s, 9 * s, 3 * s, '#6f6c80', DARK, 1.5);
    // light dots: same grey, same speed, in every picture
    for (let k = 0; k < 5; k++) { const f = ((t * 0.55 + k / 5) % 1 + 1) % 1, py = cy - 24 * s + f * 48 * s; dot(ctx, cx + (k % 2 ? 4 : -4) * s, py, BEAM, 3.2 * s); }
    if (q) txt(ctx, '?', cx + 26 * s, cy - 40 * s, SOFT, Math.round(18 * s), 'center'); };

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
  // R1: the clip on a fingertip, a monitor with the pulse wave; the light is grey and marked "?"
  const r1 = ctx => {
    screen(ctx, 40, 128, 230, 104);
    word(ctx, T('pulse wave'), 155, 256, SOFT, 14, 220, 'center');
    flowLine(ctx, 230, 232, 290, 280, LINK, 2.5, 10);
    probe(ctx, 300, 370, 1.25, true);
    word(ctx, T('light source'), 394, 300, INK, 15, 100); arrow(ctx, 400, 308, 322, 324, LINK, 2);
    word(ctx, T('detector'), 394, 452, INK, 15, 100); arrow(ctx, 400, 440, 322, 418, LINK, 2);
    word(ctx, T('fingertip'), 110, 432, SOFT, 14, 110); };

  // R2: two samples of blood (same colour on purpose) with haemoglobin molecules; both light beams go in, "?" comes out
  const HB = [[-34, -40], [22, -30], [-16, 6], [34, 18], [-30, 46], [12, 52]];
  const hb = (ctx, x, y, n, ph) => { const t = now(), a = t * 0.5 + ph;
    circ(ctx, x, y, 11, '#d47a86', '#9e4452', 2);
    for (let k = 0; k < 4; k++) { const q = a + k * TAU / 4, px = x + 16 * Math.cos(q), py = y + 16 * Math.sin(q);
      if (k < n) { circ(ctx, px - 2.5, py, 3.6, '#fff', '#3a7bd5', 2); circ(ctx, px + 2.5, py, 3.6, '#fff', '#3a7bd5', 2); }
      else circ(ctx, px, py, 2.6, null, '#c9c4dc', 1.5); } };
  const sample = (ctx, x, name, n, i) => { const t = now(), top = 196, h = 190;
    // beams in: labelled by name only, both drawn the same grey; light dots move down
    [['red', -26], ['infrared', 26]].forEach(([nm, dx], j) => { const bx = x + dx;
      flowLine(ctx, bx, 134, bx, top - 6, BEAM, 3, 26); arrow(ctx, bx, top - 22, bx, top - 4, BEAM, 3);
      word(ctx, T(nm), j ? bx + 10 : bx - 10, 158, SOFT, 13, 76, j ? 'left' : 'right'); });
    box(ctx, x - 62, top, 124, h, 16, '#f6e4e6', '#c9a2a8', 2.5);
    HB.forEach(([dx, dy], k) => hb(ctx, x + dx * 0.9 + 3 * Math.sin(t * 0.8 + k + i), top + 96 + dy * 1.15 + 3 * Math.cos(t * 0.7 + k * 1.7 + i), n, k * 0.9 + i));
    // what comes out is the question
    [-26, 26].forEach(dx => { line(ctx, x + dx, top + h + 4, x + dx, top + h + 30, '#d6d1ea', 3); txt(ctx, '?', x + dx, top + h + 54, SOFT, 20, 'center'); });
    word(ctx, T(name), x, 486, INK, 15, 210, 'center'); };
  const r2 = ctx => { sample(ctx, 130, 'oxygen-rich blood', 4, 0); sample(ctx, 380, 'oxygen-poor blood', 1, 2);
    circ(ctx, 232, 124, 3.6, '#fff', '#3a7bd5', 2); circ(ctx, 239, 124, 3.6, '#fff', '#3a7bd5', 2); word(ctx, '= O₂', 248, 130, SOFT, 14, 60); };

  // R3: the sensor reads 94, the blood test 86; a plain bar on the right grows with the slider (no reference marks)
  const r3 = (ctx, v) => { const t = now();
    screen(ctx, 40, 130, 220, 100, '94 %'); word(ctx, T('fingertip sensor'), 150, 252, INK, 15, 220, 'center');
    flowLine(ctx, 120, 230, 150, 318, LINK, 2.5, 10);
    probe(ctx, 205, 380, 0.95);
    // the blood-gas analyser: a sample tube with slowly rising bubbles and a screen
    box(ctx, 360, 196, 190, 250, 18, CASE, DARK, 2.5);
    box(ctx, 378, 214, 154, 64, 10, SCR, DARK, 2); txt(ctx, '86 %', 520, 258, '#f4f1ff', 28, 'right');
    box(ctx, 436, 300, 38, 118, 12, '#f6e4e6', '#9e4452', 2);
    for (let k = 0; k < 5; k++) { const f = ((t * 0.25 + k / 5) % 1 + 1) % 1; circ(ctx, 455 + 7 * Math.sin(k * 2.1 + t), 410 - f * 100, 3 + (k % 2), null, '#c9a2a8', 1.5); }
    word(ctx, T('blood test'), 455, 474, INK, 15, 200, 'center');
    // the gap bar
    const H = cl(v, 0, 20) * 12, x = 760, base = 486;
    box(ctx, x, 224, 90, 270, 12, 'rgba(255,255,255,.75)', EDGE, 2, [6, 5]);
    for (let k = 0; k <= 20; k++) line(ctx, x + 8, base - k * 12, x + (k % 5 ? 16 : 24), base - k * 12, '#d6d1ea', 2);
    if (H > 0) { box(ctx, x + 30, base - H, 44, H, 6, '#d9d2f5', VIO, 2); for (let k = 0; k < 3; k++) { const f = ((t * 0.4 + k / 3) % 1 + 1) % 1; if (H > 12) dot(ctx, x + 52, base - 6 - f * (H - 12), '#fff', 3); } } };

  // R4, R5: a 10 × 10 grid where each cell is 1 % of the group's readings; the slider fills cells; a scan line sweeps slowly
  const grid = (ctx, v, grp) => { const t = now(), X = 380, Y = 214, C = 27;
    box(ctx, 24, 130, 320, 370, 18, 'rgba(255,255,255,.85)', EDGE, 2);
    txt(ctx, T(grp), 184, 176, VIO, 26, 'center');
    probe(ctx, 214, 262, 0.62);
    word(ctx, T('readings 92–96 %'), 184, 352, SOFT, 15, 280, 'center');
    box(ctx, 46, 384, 22, 22, 4, '#cfc6f3', VIO, 2); word(ctx, T('missed low oxygen'), 78, 401, INK, 15, 250);
    box(ctx, 46, 422, 22, 22, 4, '#fff', '#d6d1ea', 2); word(ctx, T('other readings'), 78, 439, INK, 15, 250);
    box(ctx, 46, 462, 22, 22, 4, '#fff', '#d6d1ea', 2); word(ctx, '= 1 %', 78, 479, SOFT, 15, 200);
    const n = cl(v, 0, 100);
    for (let i = 0; i < 100; i++) { const cx = X + (i % 10) * C, cy = Y + Math.floor(i / 10) * C, f = cl(n - i, 0, 1);
      box(ctx, cx, cy, C - 4, C - 4, 4, '#fff', '#d6d1ea', 1.5);
      if (f > 0) { ctx.fillStyle = '#cfc6f3'; U.rr(ctx, cx, cy, (C - 4) * f, C - 4, 4); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 1.5; U.rr(ctx, cx, cy, (C - 4) * f, C - 4, 4); ctx.stroke(); } }
    const sx = X - 4 + (((t * 0.12) % 1 + 1) % 1) * (10 * C + 4); ctx.save(); ctx.globalAlpha = 0.35; line(ctx, sx, Y - 6, sx, Y + 10 * C + 2, '#7b6aa8', 3); ctx.restore(); };
  const r4 = (ctx, v) => grid(ctx, v, 'Group A');
  const r5 = (ctx, v) => grid(ctx, v, 'Group B');

  // R6: the two miss rates as bars (data from the mission) and a dial that turns with the slider (no numbers on it)
  const r6 = (ctx, v) => { const t = now(), base = 470, S = 18;
    line(ctx, 60, base, 380, base, DARK, 2.5);
    [['Group A', 11.75, 140], ['Group B', 3.56, 290]].forEach(([g, r, x], j) => { const h = r * S;
      box(ctx, x - 40, base - h, 80, h, 8, '#e4defa', VIO, 2.5);
      for (let k = 0; k < 4; k++) { const f = ((t * 0.3 + k / 4 + j * 0.13) % 1 + 1) % 1; if (h > 20) dot(ctx, x - 20 + k * 13, base - 8 - f * (h - 16), '#fff', 3); }
      txt(ctx, T(g), x, base + 30, INK, 17, 'center'); txt(ctx, String(r === 11.75 ? '11.7' : '3.6') + ' %', x, base - h - 12, SOFT, 16, 'center'); });
    word(ctx, T('missed low oxygen'), 220, 180, SOFT, 15, 300, 'center');
    // the dial
    const cx = 640, cy = 440, R = 150, a = Math.PI + cl(v, 0, 6) / 6 * Math.PI;
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2.5; ctx.stroke();
    for (let k = 0; k <= 12; k++) { const q = Math.PI + k / 12 * Math.PI, r0 = k % 2 ? R - 14 : R - 24; line(ctx, cx + r0 * Math.cos(q), cy + r0 * Math.sin(q), cx + (R - 4) * Math.cos(q), cy + (R - 4) * Math.sin(q), '#b9b3d6', 2); }
    line(ctx, cx, cy, cx + (R - 30) * Math.cos(a), cy + (R - 30) * Math.sin(a), VIO, 5); circ(ctx, cx, cy, 9, VIO);
    txt(ctx, '×', cx, cy - 30, SOFT, 26, 'center'); };

  // R7: a test bench: volunteers waiting (plain tokens, all the same colour), the clip, and a blank report sheet
  const token = (ctx, x, y, s = 1) => { circ(ctx, x, y - 22 * s, 10 * s, '#f1eefb', '#9a96ad', 2.5); box(ctx, x - 16 * s, y - 9 * s, 32 * s, 30 * s, 11 * s, '#c9c4dc'); };
  const r7 = ctx => { const t = now();
    word(ctx, T('volunteers'), 40, 140, SOFT, 15, 200);
    for (let k = 0; k < 5; k++) { const x = 60 + k * 50 + 4 * Math.sin(t * 0.6 + k); token(ctx, x, 190 + bob(k, 2), 0.95); }
    probe(ctx, 230, 316, 0.95); screen(ctx, 330, 250, 150, 80);
    // the report sheet with two columns of rows (no words)
    box(ctx, 290, 360, 190, 140, 10, '#fff', DARK, 2); box(ctx, 340, 352, 90, 16, 6, '#c9c4dc', DARK, 1.5);
    line(ctx, 385, 382, 385, 486, '#d6d1ea', 2);
    for (let k = 0; k < 5; k++) { const y = 392 + k * 20, w = 50 + 20 * Math.sin(k * 1.9); line(ctx, 302, y, 302 + w, y, '#b9b3d6', 3); line(ctx, 397, y, 397 + w * 0.9, y, '#b9b3d6', 3); }
    const k = Math.floor(((t * 0.35) % 5 + 5) % 5); ctx.save(); ctx.globalAlpha = 0.25; box(ctx, 296, 384 + k * 20, 178, 16, 4, '#9d8fd0'); ctx.restore();
    word(ctx, T('test report'), 140, 486, INK, 15, 200, 'center'); arrow(ctx, 210, 480, 282, 452, LINK, 2); };

  // R8: the engineering loop: design → test → report → improve, with dashes running round it
  const r8 = ctx => { const cx = 258, cy = 320, R = 128, N = [['design', -90], ['test', 0], ['report', 90], ['improve', 180]];
    for (let i = 0; i < 4; i++) { const a0 = (N[i][1] + 26) * Math.PI / 180, a1 = (N[(i + 1) % 4][1] - 26) * Math.PI / 180;
      ctx.save(); ctx.strokeStyle = '#9d8fd0'; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now() * 20; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); ctx.restore();
      arrow(ctx, cx + R * Math.cos(a1 - 0.2), cy + R * Math.sin(a1 - 0.2), cx + R * Math.cos(a1), cy + R * Math.sin(a1), '#9d8fd0', 3.5); }
    N.forEach(([w, d]) => { const a = d * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      box(ctx, x - 64, y - 20, 128, 40, 14, '#fff', '#7b6aa8', 2); word(ctx, T(w), x, y + 6, INK, 16, 116, 'center'); });
    screen(ctx, cx - 46, cy - 30, 92, 60); };

  /* ================= H156 · Career Case File: Fair Sensor ================= */
  G('w-med')('H156', 'cssensor', '🔦', 'Fair Sensor', 'Pulse Oximetry: Light Absorption, Measurement Error and Fair Testing',
    'A <b>pulse oximeter</b> clips onto a fingertip and estimates the <b>oxygen saturation</b> of the blood: the share of haemoglobin that is carrying oxygen. It shines light through the finger, and a <b>detector</b> on the other side measures how much gets through, beat by beat. Skin, bone and tissue absorb light too, so the device uses only the part of the signal that rises and falls with each pulse. Engineers check any sensor against a <b>reference measurement</b>, here an arterial blood test, and count how often the two disagree. The oximeter uses <b>red</b> and <b>infrared</b> light: <b>oxygen-rich</b> haemoglobin absorbs more infrared and lets more red through, while <b>oxygen-poor</b> haemoglobin absorbs more red, so the ratio of the two pulsing signals gives the reading. That ratio is turned into a percentage by a <b>calibration</b> made from tests on volunteers. Skin pigment (melanin) also absorbs some of the light, so a calibration built mostly on one kind of volunteer can be less accurate for others: a <b>measurement bias</b>. The <b>error</b> is the reading minus the true value, a <b>miss rate</b> is missed ÷ total × 100 %, and dividing one group\'s rate by another\'s shows how unequal they are. Fair testing means a wide range of volunteers and results <b>reported for each group</b>, so a gap is found before approval. Clinicians are aware of the issue, and checks and new designs continue.',
    'R = (pulsing red ÷ steady red) ÷ (pulsing infrared ÷ steady infrared) → reading      error = reading − true value      miss rate = missed ÷ total × 100 %      how many times as likely = rate A ÷ rate B',
    'Error = reading − true value. A miss rate is the missed readings ÷ all readings × 100 %, and "how many times as likely" divides one rate by the other. For the light rounds, think about what colour oxygen-rich blood looks like.',
    'In a dark room, hold a small torch against the pad of your fingertip and look at the glow on the other side: the colour that gets through is the light that blood and skin absorb least. Then list three everyday sensors (a thermometer, a step counter, face unlock) and, for each, write which kinds of people should be in its test group.',
    [ chp('Which light?', 'Case file: you are a <b>biomedical engineer</b> testing a new <b>pulse oximeter</b>, a clip that estimates how much of the blood\'s haemoglobin is carrying oxygen. A light source on one side shines through the fingertip, and a <b>detector</b> on the other side measures what gets through with every heartbeat. Which light does a pulse oximeter shine?', ['Red and infrared light', 'Ultraviolet and blue light', 'Ultrasound sound waves', 'Weak X-ray beams'], 1,
        'It shines red light (about 660 nm) and infrared light (about 940 nm): both pass through a fingertip, and oxygen-rich and oxygen-poor haemoglobin absorb them differently. Ultraviolet and blue light are absorbed in the outer skin, ultrasound is sound rather than light, and X-rays are not used in a fingertip clip.', r1),
      chp('Which way round?', 'Haemoglobin is the oxygen-carrying protein in red blood cells. The sensor compares how strongly the pulsing blood absorbs <b>red</b> and <b>infrared</b> light. Compared with <b>oxygen-poor</b> haemoglobin, what does <b>oxygen-rich</b> haemoglobin do?', ['Absorbs more red, passes infrared', 'Absorbs more infrared, passes red', 'Absorbs no light at all', 'Absorbs both colours equally'], 2,
        'Oxygen-rich haemoglobin absorbs more infrared and lets more red through, which is why it looks bright red; oxygen-poor haemoglobin absorbs more red. Because the two kinds differ in opposite ways, the ratio of the red signal to the infrared signal tells the sensor how much oxygen the blood carries.', r2),
      pic('One reading', 'You test the sensor on a volunteer. The fingertip sensor reads <b>94 %</b>, while an arterial <b>blood test</b>, the reference measurement, gives <b>86 %</b>. By how many percentage points does the sensor read too high?', 8, [0, 20, 1, 'reading too high (points)'],
        'Error = reading − true value = 94 − 86 = 8 points. A reading that is too high can hide a low oxygen level, so engineers count how often this happens.', r3),
      pic('Group A', 'You study readings between <b>92 %</b> and <b>96 %</b>; a true level below <b>88 %</b> behind such a reading is a <b>missed low oxygen</b> reading. In the fictional <b>Group A</b>, <b>88</b> of <b>749</b> readings in that range were missed. What percentage of Group A\'s readings were missed?', 11.7, [0, 20, 0.1, 'Group A missed (%)'],
        '88 ÷ 749 × 100 % ≈ 11.7 %, so about 12 in every 100 readings in that range hid a low oxygen level.', r4),
      pic('Group B', 'In the fictional <b>Group B</b>, the same check found <b>99</b> missed readings out of <b>2778</b> readings between 92 % and 96 %. What percentage of Group B\'s readings were missed?', 3.6, [0, 20, 0.1, 'Group B missed (%)'],
        '99 ÷ 2778 × 100 % ≈ 3.6 %, about 4 in every 100 readings. Group B had many more readings, so its rate is known more precisely.', r5),
      pic('How unequal?', 'The miss rates are <b>11.7 %</b> for Group A and <b>3.6 %</b> for Group B; to two decimals they are <b>11.75 %</b> and <b>3.56 %</b>. Using the two-decimal rates, how many times as likely was a Group A reading to be missed?', 3.3, [0, 6, 0.1, 'times as likely'],
        '11.75 ÷ 3.56 ≈ 3.3, so a Group A reading was about 3.3 times as likely to hide a low oxygen level (the one-decimal rates give 11.7 ÷ 3.6 = 3.25, almost the same).', r6),
      chp('Before approval', 'Your company will soon ask the regulator to approve the sensor. Most volunteers in its first tests were like those in Group B. What is the best plan <b>before approval</b>?', ['Test only on the engineering team', 'Average every volunteer into one score', 'Skip tests because the physics is known', 'Test diverse groups, report each'], 4,
        'Testing enough volunteers from every group and reporting the error for each group shows a gap before the sensor is widely used; one average would hide a gap like 11.7 % against 3.6 %. The other view: bigger, more varied trials cost more and take longer, which is why regulators set the number and range of volunteers in advance.', r7),
      chp('The lesson', 'After studies like this one, regulators asked for wider testing and engineers began new designs. What is the main lesson for anyone who builds a sensor that measures people?', ['Report accuracy for every group', 'One overall accuracy figure is enough', 'Light-based sensors can never be fair', 'Only test devices in bright rooms'], 1,
        'A sensor can be accurate on average and still be less accurate for some groups, so fair testing reports accuracy for every group, with enough volunteers in each. Light-based sensors still do useful work, and room lighting was not the cause; clinicians know about the issue and checks continue.', r8) ]);
})();
