/* ================= HIGH SCHOOL · Real world · Career Case File: Single Point of Failure (syllabus topic H143) =================
   The student is a safety engineer reviewing designs. Original, fictional drawings only: a block diagram of a delivery
   drone's power and control parts, a lift with its machine room, the side of a made-up aircraft nose with small angle
   sensor vanes, three sensor dials feeding a voter, a truth table, and a sketch of a sensor-to-cockpit signal chain.
   No crash imagery, no airline or maker branding, no real people. Aircraft are only ever shown level or nose-up.
   Eight rounds: the drone's single point of failure, the lift's, two and three independent sensors (1 in 10ⁿ),
   a 2-out-of-3 vote, the voting truth table, what to do when two sensors disagree, and why warnings and training matter.
   Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Single Point of Failure';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#5d6475', BOXF = '#f4f6fb', BOXS = '#8a90a6', WIRE = '#c47a2c', SIG = '#5b8fd0', BODY = '#eef0f6', BODYS = '#7d8496';
  const SUP = { '0':'⁰', '1':'¹', '2':'²', '3':'³', '4':'⁴', '5':'⁵', '6':'⁶', '7':'⁷', '8':'⁸', '9':'⁹', '-':'⁻' };
  const pow10 = n => '10' + String(n).split('').map(c => SUP[c] || c).join('');
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // dots travelling along a polyline at a steady speed (px/s), spaced `gap` apart
  const stream = (ctx, pts, col, sp = 50, gap = 34, R = 3.2) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    if (L < 1) return; for (let s = (now() * sp) % gap; s < L; s += gap) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], k = (s - g[0]) / g[1];
      dot(ctx, g[2][0] + (g[3][0] - g[2][0]) * k, g[2][1] + (g[3][1] - g[2][1]) * k, col, R); } };
  // a translated word shrunk (down to 11 px) to fit maxW, or wrapped onto two lines when it has spaces
  const word = (ctx, s, x, y, col = '#4a4f63', size = 14, maxW = 110, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width;
    if (w <= maxW) { ctx.restore(); txt(ctx, s, x, y, col, size, align); return; }
    const ws = s.split(' '); let pick = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
    ctx.restore();
    if (pick && pick[2] * 13 / size <= maxW * 1.05) { const n = Math.max(11, Math.min(13, Math.floor(13 * maxW / pick[2] * size / 13))); txt(ctx, pick[0], x, y - 7, col, n, align); txt(ctx, pick[1], x, y + n - 3, col, n, align); return; }
    txt(ctx, s, x, y, col, Math.max(10, Math.floor(size * maxW / w)), align); };
  // a part label with a thin leader line from the part (px, py) to the text at (lx, ly)
  const tag = (ctx, key, px, py, lx, ly, align = 'left', maxW = 110) => { line(ctx, px, py, lx + (align === 'left' ? -4 : align === 'right' ? 4 : 0), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3); word(ctx, T(key), lx, ly, '#4a4f63', 14, maxW, align); };
  // a plain part box: every part is drawn in the same neutral style, so no part stands out
  const box = (ctx, x, y, w, h, key, icon) => { ctx.fillStyle = BOXF; U.rr(ctx, x, y, w, h, 9); ctx.fill(); ctx.strokeStyle = BOXS; ctx.lineWidth = 2; ctx.stroke();
    if (icon) icon(ctx, x + 18, y + h / 2); if (key) word(ctx, T(key), x + (icon ? 34 : w / 2), y + h / 2 + 5, '#4a4f63', 13, w - (icon ? 40 : 10), icon ? 'left' : 'center'); };
  const batIcon = (ctx, x, y) => { ctx.strokeStyle = DARK; ctx.lineWidth = 2; U.rr(ctx, x - 9, y - 6, 16, 12, 2); ctx.stroke(); ctx.fillStyle = DARK; ctx.fillRect(x + 7, y - 3, 3, 6); };
  const chipIcon = (ctx, x, y) => { ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x - 7, y - 7, 14, 14); for (let k = -1; k <= 1; k++) { line(ctx, x - 11, y + k * 4, x - 7, y + k * 4, DARK, 1.5); line(ctx, x + 7, y + k * 4, x + 11, y + k * 4, DARK, 1.5); } };
  const satIcon = (ctx, x, y) => { circ(ctx, x, y + 3, 3, DARK); ctx.strokeStyle = DARK; ctx.lineWidth = 1.8; [7, 12].forEach(r => { ctx.beginPath(); ctx.arc(x, y + 3, r, -2.4, -0.7); ctx.stroke(); }); };
  const camIcon = (ctx, x, y) => { ctx.fillStyle = DARK; U.rr(ctx, x - 9, y - 6, 18, 12, 3); ctx.fill(); circ(ctx, x, y, 4, '#dfe3ec'); };
  const plugIcon = (ctx, x, y) => { ctx.strokeStyle = DARK; ctx.lineWidth = 2; U.rr(ctx, x - 7, y - 7, 14, 14, 3); ctx.stroke(); line(ctx, x - 3, y - 11, x - 3, y - 7, DARK, 2); line(ctx, x + 3, y - 11, x + 3, y - 7, DARK, 2); };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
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

  /* ---- shared drawings ---- */
  // airflow: faint streaks moving from the nose towards the tail (the aircraft flies to the left)
  const airflow = (ctx, x0, x1, ys, sp = 70) => { ctx.save(); ctx.strokeStyle = 'rgba(91,143,208,.35)'; ctx.lineWidth = 2; ctx.setLineDash([26, 22]); ctx.lineDashOffset = -now() * sp;
    ys.forEach(y => { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }); ctx.restore(); };
  // a small angle-sensor vane on a pivot: it lines up with the local airflow and sways a little in gusts
  const vane = (ctx, x, y, ph = 0, sc = 1) => { const a = 0.08 * Math.sin(now() * 1.3 + ph) + 0.05 * Math.sin(now() * 2.1 + ph * 2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(sc, sc); ctx.fillStyle = '#c9cfdc'; ctx.strokeStyle = DARK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(30, -9); ctx.lineTo(34, 0); ctx.lineTo(30, 9); ctx.lineTo(-4, 3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    circ(ctx, x, y, 6 * sc, '#dfe3ec', DARK, 2); };
  // the side of a made-up aircraft nose, pointing left; returns points where vanes sit
  const nose = (ctx, x0, yc, x1, hh, nV) => { ctx.fillStyle = BODY; ctx.strokeStyle = BODYS; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x0, yc + hh * 0.25); ctx.bezierCurveTo(x0, yc - hh * 0.55, x0 + 90, yc - hh, x0 + 190, yc - hh); ctx.lineTo(x1, yc - hh); ctx.lineTo(x1, yc + hh);
    ctx.lineTo(x0 + 150, yc + hh); ctx.bezierCurveTo(x0 + 60, yc + hh, x0, yc + hh * 0.8, x0, yc + hh * 0.25); ctx.closePath(); ctx.fill(); ctx.stroke();
    // cockpit windows and a row of cabin windows
    ctx.fillStyle = '#9fb6d6'; ctx.beginPath(); ctx.moveTo(x0 + 58, yc - hh * 0.42); ctx.quadraticCurveTo(x0 + 80, yc - hh * 0.74, x0 + 130, yc - hh * 0.8); ctx.lineTo(x0 + 150, yc - hh * 0.8); ctx.lineTo(x0 + 150, yc - hh * 0.46); ctx.closePath(); ctx.fill();
    line(ctx, x0 + 104, yc - hh * 0.78, x0 + 104, yc - hh * 0.45, BODY, 3);
    for (let x = x0 + 230; x < x1 - 20; x += 36) { ctx.fillStyle = '#b8c8e0'; U.rr(ctx, x, yc - hh * 0.5, 14, 20, 6); ctx.fill(); }
    line(ctx, x0 + 172, yc - hh + 6, x0 + 172, yc + hh - 4, '#c3c8d6', 2);
    const P = []; for (let i = 0; i < nV; i++) P.push([x0 + 120 + i * 34, yc + hh * 0.15 + i * 26]); return P; };
  // a computer box
  const comp = (ctx, x, y, w = 110, h = 46, key = 'computer') => box(ctx, x, y, w, h, key, chipIcon);
  // a half-round dial 0–50° with a needle; `jit` adds a tiny sensor jiggle (the same for every dial)
  const dial = (ctx, x, y, R, val, name, ph = 0) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let d = 0; d <= 50; d += 5) { const a = Math.PI + d / 50 * Math.PI, r0 = R - (d % 25 ? 7 : 12); line(ctx, x + r0 * Math.cos(a), y + r0 * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), DARK, d % 25 ? 1.5 : 2.5); }
    [0, 25, 50].forEach(d => { const a = Math.PI + d / 50 * Math.PI; txt(ctx, String(d), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 12, 'center'); });
    const j = val + 0.35 * Math.sin(now() * 2.3 + ph) + 0.2 * Math.sin(now() * 3.7 + ph * 1.7), a = Math.PI + clamp(j, 0, 50) / 50 * Math.PI;
    line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), RED, 3); circ(ctx, x, y, 5, DARK);
    txt(ctx, name + ':  ' + val + '°', x, y + 24, INK, 16, 'center'); };

  /* ---- R1: a delivery drone's power and control parts as a block diagram ---- */
  const MOT = [[332, 166], [462, 166], [332, 304], [462, 304]], HUB = [397, 235];
  const r1 = ctx => { const t = now();
    // the drone frame: arms from the centre to four motors
    MOT.forEach(([x, y]) => line(ctx, HUB[0], HUB[1], x, y, '#b5bac8', 9));
    ctx.fillStyle = '#e4e7ef'; U.rr(ctx, HUB[0] - 34, HUB[1] - 32, 68, 64, 14); ctx.fill(); ctx.strokeStyle = BODYS; ctx.lineWidth = 2; ctx.stroke();
    // power: two battery packs → the connector → a wire to each motor
    box(ctx, 30, 132, 148, 44, 'battery pack', batIcon); box(ctx, 30, 192, 148, 44, 'battery pack', batIcon);
    box(ctx, 198, 206, 112, 50, 'power connector', plugIcon);
    const inA = [[178, 154], [188, 154], [188, 222], [198, 222]], inB = [[178, 214], [184, 214], [184, 240], [198, 240]];
    const outs = MOT.map(([x, y]) => [[310, 231], [x + (x < HUB[0] ? 0 : -16), y + (y < HUB[1] ? 14 : -14)]]);
    [inA, inB, ...outs].forEach(p => { poly(ctx, p, WIRE, 3); stream(ctx, p, '#f2a541', 45, 30, 3); });
    // motors with spinning propellers
    MOT.forEach(([x, y], i) => { circ(ctx, x, y, 15, '#c9cfdc', DARK, 2.5); const a = t * (i % 2 ? -9 : 9) + i;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(93,100,117,.45)'; ctx.beginPath(); ctx.ellipse(0, 0, 36, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); circ(ctx, x, y, 4, DARK); });
    tag(ctx, 'motors', 476, 316, 440, 368, 'left', 66);
    // control: each GPS receiver feeds its own flight computer, and each computer has its own line to the frame
    box(ctx, 30, 300, 112, 44, 'GPS', satIcon); box(ctx, 30, 362, 112, 44, 'GPS', satIcon);
    box(ctx, 164, 300, 150, 44, 'flight computer', chipIcon); box(ctx, 164, 362, 150, 44, 'flight computer', chipIcon);
    const c1 = [[314, 322], [384, 322], [384, 267]], c2 = [[314, 384], [410, 384], [410, 267]], g1 = [[142, 322], [164, 322]], g2 = [[142, 384], [164, 384]];
    [c1, c2, g1, g2].forEach(p => { ctx.setLineDash([5, 5]); poly(ctx, p, SIG, 2); ctx.setLineDash([]); stream(ctx, p, SIG, 35, 26, 2.6); });
    box(ctx, 30, 430, 148, 44, 'camera', camIcon);
    // a soft key for the two kinds of line
    line(ctx, 214, 446, 244, 446, WIRE, 3); word(ctx, T('power'), 252, 451, SOFT, 13, 110);
    ctx.setLineDash([5, 5]); line(ctx, 214, 470, 244, 470, SIG, 2); ctx.setLineDash([]); word(ctx, T('signals'), 252, 475, SOFT, 13, 110); };

  /* ---- R2: a lift; the car hangs on four ropes over a drive wheel, a brake on the motor shaft, two controllers ---- */
  const r2 = ctx => { const t = now();
    const y = 290 + 60 * Math.sin(t * 0.45), cw = 410 - (y - 290);   // car top y; the counterweight moves the other way
    // machine room
    ctx.fillStyle = '#f1f2f7'; ctx.fillRect(100, 118, 300, 92); ctx.strokeStyle = BOXS; ctx.lineWidth = 2; ctx.strokeRect(100, 118, 300, 92);
    // shaft walls
    line(ctx, 110, 210, 110, 505, '#b5bac8', 4); line(ctx, 290, 210, 290, 505, '#b5bac8', 4);
    // drive wheel, turning with the ropes
    const SX = 215, SY = 160, SR = 40, ang = (y - 290) / SR;
    circ(ctx, SX, SY, SR, '#dfe3ec', DARK, 3); for (let k = 0; k < 6; k++) { const a = ang + k * TAU / 6; line(ctx, SX, SY, SX + (SR - 4) * Math.cos(a), SY + (SR - 4) * Math.sin(a), '#a3a9b8', 2.5); } circ(ctx, SX, SY, 6, DARK);
    // shaft to the motor, with the brake drum and its two shoes
    line(ctx, SX, SY, 330, SY, DARK, 5); circ(ctx, 282, SY, 14, '#c9cfdc', DARK, 2);
    ctx.fillStyle = '#8a90a6'; U.rr(ctx, 270, SY - 26, 24, 9, 3); ctx.fill(); U.rr(ctx, 270, SY + 17, 24, 9, 3); ctx.fill();
    line(ctx, 282, SY - 26, 282, 124, DARK, 2); line(ctx, 282, SY + 26, 282, 204, DARK, 2);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 318, SY - 22, 56, 44, 8); ctx.fill(); circ(ctx, 346, SY, 8, '#c9cfdc');
    line(ctx, 346, SY, 346 + 6 * Math.cos(ang * 3), SY + 6 * Math.sin(ang * 3), DARK, 2);
    // two controllers under the machine room, each with its own line up to the motor
    [[298, 1], [350, 2]].forEach(([x], i) => { const yy = 226; ctx.fillStyle = BOXF; U.rr(ctx, x, yy, 46, 32, 7); ctx.fill(); ctx.strokeStyle = BOXS; ctx.lineWidth = 2; ctx.stroke(); chipIcon(ctx, x + 23, yy + 16);
      const p = [[x + 23, yy], [x + 23, 190], [334 + i * 26, 190], [334 + i * 26, SY + 22]]; ctx.setLineDash([5, 5]); poly(ctx, p, SIG, 2); ctx.setLineDash([]); stream(ctx, p, SIG, 28, 22, 2.3); });
    // four ropes to the car, four to the counterweight
    for (let k = 0; k < 4; k++) line(ctx, SX - SR + 6 + k * 5, SY, SX - SR + 6 + k * 5, y, '#4a4f63', 1.8);
    for (let k = 0; k < 4; k++) line(ctx, SX + SR - 21 + k * 5, SY, SX + SR - 21 + k * 5, cw, '#4a4f63', 1.8);
    // counterweight
    ctx.fillStyle = '#9aa1b2'; U.rr(ctx, SX + SR - 28, cw, 34, 70, 4); ctx.fill(); for (let k = 1; k < 5; k++) line(ctx, SX + SR - 28, cw + k * 14, SX + SR + 6, cw + k * 14, '#7d8496', 1.5);
    // the car with its doors, two door sensors and a ceiling light
    const cx0 = 120, cwid = 110, ch0 = 112;
    ctx.fillStyle = '#fbfbfe'; U.rr(ctx, cx0, y, cwid, ch0, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, cx0 + cwid / 2, y + 14, cx0 + cwid / 2, y + ch0 - 4, '#b5bac8', 2); ctx.strokeStyle = '#b5bac8'; ctx.lineWidth = 2; ctx.strokeRect(cx0 + 12, y + 14, cwid - 24, ch0 - 18);
    ctx.fillStyle = '#f6e7a8'; U.rr(ctx, cx0 + cwid / 2 - 14, y + 4, 28, 7, 3); ctx.fill(); ctx.strokeStyle = '#b9a24a'; ctx.lineWidth = 1.5; ctx.stroke();
    circ(ctx, cx0 + 14, y + 60, 4, '#5d6475'); circ(ctx, cx0 + cwid - 14, y + 60, 4, '#5d6475');
    line(ctx, cx0 + 18, y + 60, cx0 + cwid - 18, y + 60, 'rgba(214,69,61,.25)', 1.5);
    // labels
    tag(ctx, 'drive wheel', SX - 22, SY - 30, 20, 150, 'left', 74); tag(ctx, 'steel ropes', SX - SR + 13, 250, 20, 270, 'left', 84);
    tag(ctx, 'door sensor', cx0 + 14, y + 60, 20, 380, 'left', 84);
    tag(ctx, 'brake', 294, 130, 410, 134, 'left', 100); tag(ctx, 'motor', 374, 160, 410, 172, 'left', 100); tag(ctx, 'controller', 396, 244, 410, 250, 'left', 100);
    tag(ctx, 'ceiling light', cx0 + cwid / 2, y + 7, 410, 306, 'left', 100); tag(ctx, 'door sensor', cx0 + cwid - 14, y + 60, 410, 370, 'left', 100);
    tag(ctx, 'counterweight', SX + SR - 11, cw + 60, 410, 440, 'left', 100); };

  /* ---- R3, R4: independent sensors on a made-up aircraft nose, and a scale of 1 in 10ⁿ set by the slider ---- */
  const ladder = (ctx, v, x0 = 70, x1 = 890, y = 470) => { const X = n => x0 + (x1 - x0) * n / 16;
    ctx.fillStyle = 'rgba(123,92,255,.12)'; U.rr(ctx, x0 - 10, y - 26, x1 - x0 + 20, 36, 10); ctx.fill();
    line(ctx, x0, y, x1, y, DARK, 3); for (let n = 0; n <= 16; n++) { line(ctx, X(n), y - (n % 4 ? 5 : 10), X(n), y + (n % 4 ? 5 : 10), DARK, 2); if (n % 4 === 0) txt(ctx, n ? pow10(-n) : '1', X(n), y + 32, SOFT, 15, 'center'); }
    const xv = X(clamp(v, 0, 16)); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(xv, y - 6); ctx.lineTo(xv - 9, y - 22); ctx.lineTo(xv + 9, y - 22); ctx.closePath(); ctx.fill();
    txt(ctx, pow10(-Math.round(v)), clamp(xv, x0 + 20, x1 - 20), y - 30, VIO, 18, 'center'); };
  const sensors = (ctx, v, n) => { airflow(ctx, 20, 680, [196, 404, 432]);
    const P = nose(ctx, 40, 300, 680, 84, n);
    P.forEach(([x, y], i) => { vane(ctx, x, y, i * 1.9); txt(ctx, 'ABC'[i], x - 12, y + 6, INK, 15, 'right'); });
    // each sensor has its own wire to the computer
    const C = [540, 258];
    P.forEach(([x, y], i) => { const path = [[x, y], [x, 296 + i * 14], [C[0], 296 + i * 14]]; poly(ctx, path, SIG, 2); stream(ctx, path, SIG, 40, 30, 2.5); });
    comp(ctx, C[0], 270, 120, 100);
    // each sensor's chance of a wrong reading, beside it
    P.forEach(([x, y], i) => { const lx = 300 + i * 120, ly = 160; ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, lx - 8, ly - 21, 108, 30, 8); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 1.5; ctx.stroke();
      txt(ctx, 'ABC'[i] + ':  ' + pow10(-4), lx + 46, ly, VIO, 17, 'center'); });
    tag(ctx, 'angle sensor', P[0][0] + 24, P[0][1] - 4, 90, 170, 'left', 170);
    ladder(ctx, v); };
  const r3 = (ctx, v) => sensors(ctx, v, 2);
  const r4 = (ctx, v) => sensors(ctx, v, 3);

  /* ---- R5: three dials feed a voter; its output sets the angle drawn on a small aircraft outline ---- */
  const plane = (ctx, x, y, L, deg) => { ctx.save(); ctx.translate(x, y); ctx.rotate(deg * Math.PI / 180);
    ctx.fillStyle = BODY; ctx.strokeStyle = BODYS; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-L / 2, 4); ctx.quadraticCurveTo(-L / 2, -14, -L / 2 + 30, -14); ctx.lineTo(L / 2 - 20, -14); ctx.lineTo(L / 2, -46); ctx.lineTo(L / 2 + 10, -46); ctx.lineTo(L / 2 + 4, 6); ctx.lineTo(-L / 2 + 24, 14); ctx.quadraticCurveTo(-L / 2, 14, -L / 2, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.ellipse(-6, 4, 52, 7, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.setLineDash([6, 5]); line(ctx, -L / 2 - 30, 0, L / 2 + 30, 0, VIO, 2); ctx.setLineDash([]); ctx.restore(); };
  const r5 = (ctx, v) => { const rd = [12, 40, 12];
    rd.forEach((d, i) => { const x = 95 + i * 150; dial(ctx, x, 210, 58, d, 'ABC'[i], i * 2.1);
      const path = [[x, 236], [x, 300], [300 - 40 + i * 40, 300], [300 - 40 + i * 40, 330]]; poly(ctx, path, SIG, 2); stream(ctx, path, SIG, 40, 28, 2.5); });
    box(ctx, 220, 330, 160, 50, 'voter', chipIcon);
    const out = [[380, 355], [520, 355]]; poly(ctx, out, VIO, 3); stream(ctx, out, VIO, 40, 28, 3);
    // the angle the computer will use, drawn between the oncoming air and the aircraft's axis
    airflow(ctx, 520, 940, [250, 300, 420, 470], 80);
    const px = 730, py = 362, a = clamp(v, 0, 50); plane(ctx, px, py, 280, a);
    ctx.setLineDash([4, 6]); line(ctx, px - 170, py, px + 170, py, '#8aa9d4', 2); ctx.setLineDash([]);
    if (a > 0.5) { ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, 120, Math.PI, Math.PI + a * Math.PI / 180); ctx.stroke(); }
    word(ctx, T('voted angle'), 730, 500, SOFT, 15, 300, 'center'); };

  /* ---- R6: the truth table for "act if at least 2 of 3 say yes"; a bar of 8 shows the slider's count ---- */
  const r6 = (ctx, v) => { const t = now(), X = [90, 160, 230], XA = 320, Y0 = 168, RH = 36;
    ctx.fillStyle = '#fff'; U.rr(ctx, 50, 124, 330, Y0 + 8 * RH - 110, 12); ctx.fill(); ctx.strokeStyle = BOXS; ctx.lineWidth = 2; ctx.stroke();
    // a soft reading band that steps down the rows, one row a second, the same for every row
    const row = Math.floor(t) % 8, f = t % 1; ctx.fillStyle = 'rgba(91,143,208,' + (0.16 * Math.sin(Math.PI * Math.min(1, f * 1.2))).toFixed(3) + ')'; ctx.fillRect(54, Y0 + row * RH - 2, 322, RH);
    ['A', 'B', 'C'].forEach((h, i) => txt(ctx, h, X[i], 152, INK, 20, 'center')); word(ctx, T('act?'), XA, 152, INK, 18, 90, 'center');
    line(ctx, 54, 162, 376, 162, BOXS, 2); line(ctx, 270, 130, 270, Y0 + 8 * RH - 4, BOXS, 2);
    for (let r = 0; r < 8; r++) { const y = Y0 + r * RH + 23; [4, 2, 1].forEach((b, i) => txt(ctx, (r & b) ? '1' : '0', X[i], y, (r & b) ? BLU : SOFT, 20, 'center')); txt(ctx, '?', XA, y, SOFT, 20, 'center');
      if (r) line(ctx, 58, Y0 + r * RH - 2, 372, Y0 + r * RH - 2, '#e1e4ec', 1); }
    txt(ctx, '1 = ' + T('yes') + '     0 = ' + T('no'), 215, 488, SOFT, 15, 'center');
    // the sensors: three small vanes feeding the voting rule
    [0, 1, 2].forEach(i => { vane(ctx, 440, 260 + i * 46, i * 1.7); txt(ctx, 'ABC'[i], 425, 266 + i * 46, INK, 16, 'right'); poly(ctx, [[476, 260 + i * 46], [520, 260 + i * 46], [520, 306], [540, 306]], SIG, 2); });
    stream(ctx, [[476, 306], [540, 306]], SIG, 30, 22, 2.4);
    // a bar of 8 cells for the count
    const bx = 560, by = 284, cwd = 44; for (let k = 0; k < 8; k++) { ctx.fillStyle = '#fff'; U.rr(ctx, bx + k * cwd, by, cwd - 6, 44, 7); ctx.fill(); ctx.strokeStyle = BOXS; ctx.lineWidth = 2; ctx.stroke();
      const fill = clamp(v - k, 0, 1); if (fill > 0) { ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, bx + k * cwd + 3, by + 3, (cwd - 12) * fill, 38, 5); ctx.fill(); } }
    word(ctx, T('rows that say act'), bx + 4 * cwd - 3, by + 76, SOFT, 15, 340, 'center'); };

  /* ---- R7: two sensors, two very different readings ---- */
  const r7 = ctx => { airflow(ctx, 20, 505, [128, 300], 70);
    const P = nose(ctx, 30, 214, 505, 70, 2); P.forEach(([x, y], i) => { vane(ctx, x, y, i * 2.3); txt(ctx, 'AB'[i], x - 12, y + 6, INK, 15, 'right'); });
    [[5, 100], [25, 410]].forEach(([d, x], i) => { const yy = 318 + i * 10, path = [[P[i][0], P[i][1]], [P[i][0], yy], [x, yy], [x, 362]]; poly(ctx, path, SIG, 2); stream(ctx, path, SIG, 40, 28, 2.5);
      dial(ctx, x, 420, 56, d, 'AB'[i], i * 2.4); });
    comp(ctx, 196, 398, 118, 46);
    [[[156, 420], [196, 420]], [[354, 420], [314, 420]]].forEach(p => { poly(ctx, p, SIG, 2); stream(ctx, p, SIG, 30, 20, 2.3); });
    tag(ctx, 'angle sensor', P[1][0] + 30, P[1][1] + 2, 250, 160, 'left', 150); };

  /* ---- R8: the signal chain from the sensors to the computer, the tail and the cockpit display ---- */
  const r8 = ctx => { const t = now(); airflow(ctx, 20, 505, [150, 330], 60);
    // a made-up aircraft outline, level
    ctx.fillStyle = BODY; ctx.strokeStyle = BODYS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 252); ctx.quadraticCurveTo(44, 214, 96, 212); ctx.lineTo(420, 212); ctx.lineTo(470, 160); ctx.lineTo(492, 160); ctx.lineTo(482, 230);
    ctx.lineTo(470, 262); ctx.lineTo(96, 268); ctx.quadraticCurveTo(44, 268, 40, 252); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.ellipse(250, 250, 80, 9, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(458, 222, 34, 6, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9fb6d6'; ctx.beginPath(); ctx.moveTo(62, 230); ctx.lineTo(78, 220); ctx.lineTo(98, 220); ctx.lineTo(96, 232); ctx.closePath(); ctx.fill();
    for (let x = 130; x < 400; x += 26) { ctx.fillStyle = '#b8c8e0'; U.rr(ctx, x, 224, 10, 13, 4); ctx.fill(); }
    vane(ctx, 72, 252, 0, 0.55); vane(ctx, 88, 260, 2, 0.55);
    // the chain: sensors → computer → tail control, and computer → cockpit display
    const toC = [[86, 256], [86, 292], [230, 292]], toT = [[290, 292], [458, 292], [458, 230]], toD = [[230, 312], [130, 312], [130, 362]];
    box(ctx, 230, 280, 60, 26, null, null); chipIcon(ctx, 260, 293);
    [toC, toT, toD].forEach(p => { ctx.setLineDash([5, 5]); poly(ctx, p, SIG, 2); ctx.setLineDash([]); stream(ctx, p, SIG, 38, 28, 2.6); });
    // the cockpit display panel, with two small gauges and an alert strip (unlit)
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 60, 362, 300, 120, 12); ctx.fill();
    [[118, 440], [218, 440]].forEach(([x, y], i) => { ctx.fillStyle = '#454b5e'; ctx.beginPath(); ctx.arc(x, y, 36, Math.PI, TAU); ctx.closePath(); ctx.fill();
      const a = Math.PI * (1.35 + 0.04 * Math.sin(t * 1.4 + i * 2)); line(ctx, x, y, x + 30 * Math.cos(a), y + 30 * Math.sin(a), '#e8ebf3', 2.5); });
    ctx.strokeStyle = '#c99a3c'; ctx.lineWidth = 2; U.rr(ctx, 270, 384, 74, 26, 6); ctx.stroke();
    ctx.fillStyle = '#3c4256'; U.rr(ctx, 270, 424, 74, 40, 6); ctx.fill(); for (let k = 0; k < 3; k++) line(ctx, 278, 434 + k * 10, 334 - k * 10, 434 + k * 10, '#8a90a6', 2);
    tag(ctx, 'angle sensors', 80, 258, 40, 160, 'left', 120); tag(ctx, 'computer', 260, 280, 240, 140, 'left', 120); tag(ctx, 'tail control', 470, 218, 380, 122, 'left', 120);
    tag(ctx, 'cockpit display', 360, 420, 380, 470, 'left', 120); };

  /* ================= H143 · Single point of failure ================= */
  G('w-transport')('H143', 'csfailsafe', '🛡️', 'Single Point of Failure', 'Find the Weak Link: P(all fail) = P₁ × P₂ × …, then Vote 2 out of 3',
    'A single point of failure is one part whose failure alone brings down a whole system, however many other parts are doubled up. Safety engineers hunt for them by tracing every path that power, signals and loads take, and asking of each part: if this one fails, what still works? The cure is <b>redundancy</b>: independent backups, so that the system fails only if all of them fail together. For independent parts the chances multiply, <b>P(all fail) = P₁ × P₂ × …</b>, so when each chance is written as 1 in 10ⁿ you simply add the exponents. The backups must really be independent: two sensors hit by the same bird, or running the same faulty software, can fail together. With three sensors a computer can also <b>vote</b>, using the reading that at least two of them back up (the middle one), so a single wild reading is outvoted. With only two sensors that disagree it cannot tell which is wrong, so the safe design stops acting automatically and warns the crew. In the real case of the Boeing 737 MAX, the MCAS system at first acted on a single angle-of-attack sensor, and faulty readings from it triggered the system in two crashes, in 2018 and 2019; the fix compares both sensors and acts only if they agree. Hardware is not the whole answer: clear warnings and training let people recognise a fault and stop it.',
    'P(all fail) = P₁ × P₂ × …      10⁻ᵃ × 10⁻ᵇ = 10⁻⁽ᵃ⁺ᵇ⁾      2-out-of-3 vote = the middle (median) reading      act if at least 2 of 3 say yes',
    'Trace every path from the source to the job: a part that all the paths pass through, with no second path around it, is a single point of failure. For independent parts multiply the chances; with powers of ten, add the exponents. To vote 2 out of 3, sort the readings and take the middle one.',
    'Read the same room temperature on three different thermometers or weather apps: are they exactly equal? Take the middle value and notice that one odd reading no longer matters. Then look at an old string of fairy lights wired in series: if one bulb works loose, the whole string goes dark. That bulb is a single point of failure.',
    [ chp('Case file: the drone', '<b>Case file:</b> you are the <b>safety engineer</b> checking a delivery-drone design before it may fly over homes. Trace how power and signals reach the <b>four motors</b> in the diagram. Which of these parts is a <b>single point of failure</b>, one whose failure alone would bring the drone down?', ['One battery pack', 'One flight computer', 'The camera', 'The power connector'], 4,
        'Each battery pack and each flight computer has a twin that can take over, and if the camera fails the drone can still fly home. But the power from both batteries reaches all four motors through the one connector, so if it fails every motor stops at once. The fix is a second, separate power path.', r1),
      chp('The lift', 'Next file: a lift for a hospital. Study the machine room and the car in the diagram. Which of these parts is a <b>single point of failure</b> for keeping the car from falling?', ['One steel rope', 'One door sensor', 'The ceiling light', 'The motor brake'], 4,
        'Any one of the four ropes could hold the car alone, and each door sensor has a twin; the light is single, but the car stays safe without it. The one brake on the motor shaft is all that holds the car still, with no backup, so a real lift adds a second brake and safety gear that grips the rails.', r2),
      pic('Two sensors', 'An aircraft\'s <b>angle sensor</b> (a small vane on the nose) gives a wrong reading on about <b>1 in 10 000</b> flights, a chance of <b>10⁻⁴</b>. A second, <b>independent</b> sensor is added. The chance that <b>both</b> are wrong on the same flight is 1 in 10ⁿ. Set <b>n</b>.', 8, [0, 16, 1, 'exponent n (1 in 10ⁿ)'],
        'Independent chances multiply: 10⁻⁴ × 10⁻⁴ = 10⁻⁸, because the exponents add, 4 + 4 = 8. That is about 1 flight in 100 000 000, but only if nothing (the same bird strike, the same software bug) can make both fail together.', r3),
      pic('Three sensors', 'A third independent angle sensor is added, again wrong on about <b>1 in 10 000</b> flights. All <b>three</b> must be wrong on the same flight to fool the system. The chance is 1 in 10ⁿ. Set <b>n</b>.', 12, [0, 16, 1, 'exponent n (1 in 10ⁿ)'],
        '10⁻⁴ × 10⁻⁴ × 10⁻⁴ = 10⁻¹², because 4 + 4 + 4 = 12: one flight in a million million. Each extra independent sensor makes a total failure another 10 000 times less likely.', r4),
      pic('Two out of three', 'The computer now <b>votes</b>: it uses the reading that at least <b>2 of the 3</b> sensors back up, which is the middle (median) reading. Sensor A reads <b>12°</b>, sensor B reads <b>40°</b> and sensor C reads <b>12°</b>. Set the voted angle.', 12, [0, 50, 1, 'voted angle (°)'],
        'Sorted, the readings are 12°, 12°, 40°, and the middle one is 12°. Two sensors agree, so the faulty 40° is outvoted. An average, (12 + 40 + 12) ÷ 3 = 64 ÷ 3 ≈ 21°, would have let the one bad sensor drag the value far off.', r5),
      pic('The voting rule', 'The rule is: <b>act</b> only if <b>at least 2 of the 3</b> sensors say yes. The truth table lists all <b>8</b> combinations of yes (1) and no (0) for sensors A, B and C. In how many rows does the rule say act?', 4, [0, 8, 1, 'rows that say act'],
        'The rows with two or three yeses are 011, 101, 110 and 111, so 4 of the 8 rows say act. Three rows have one yes and one row has none: 4 + 3 + 1 = 8.', r6),
      chp('They disagree', 'On a test flight an aircraft has only <b>two</b> angle sensors. One reads <b>5°</b> and the other <b>25°</b>. An automatic system that pushes the nose down uses this angle. What should the design do?', ['Trust the higher reading and act', 'Use their average and act', 'Switch it off and warn the pilots', 'Trust the lower reading and act'], 3,
        'With only two sensors that disagree, the computer cannot tell which one is wrong, and acting on a wrong angle is the danger. So the safe design stops the automatic action and warns the crew, who can check other instruments. Some argue that automation should keep helping in a busy moment; the way to have both is three sensors and a vote.', r7),
      chp('The lesson', 'After the review the design compares <b>two</b> sensors and shows a disagree alert. Why do clear <b>warnings</b> and pilot <b>training</b> matter as much as the extra hardware?', ['Extra hardware can then be removed', 'They make sensor faults impossible', 'Crews must spot and stop a fault', 'Pilots can then skip their checklists'], 3,
        'Hardware can still fail in ways nobody predicted, so the last line of defence is a crew that gets a clear alert, knows what the system does and has practised switching it off. In the real case, pilot manuals at first did not describe MCAS; the return to service added training on it.', r8) ]);
})();
