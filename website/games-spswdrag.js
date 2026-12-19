/* ================= REAL WORLD · Sports · Swimming · Drag & Streamline (syllabus topic H190) =================
   A side view under water: streamlines bend around a gliding swimmer and their dashes flow past at the given speed,
   the student's force is a drag arrow, and a graph panel traces how drag or power grows with speed (shape only, no
   numbers on the force/power axis, so it never reads off an answer).
   Eight rounds: drag at 2 m/s, drag at 1 m/s, what doubling speed does, power at 2 m/s, the power ratio, drag in a
   tighter streamline, top speed for a given power, and why swimmers glide under water after a turn.
   Fictional swimmers and pools only. Placed in Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Swimming';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, NAVY = '#26324d', CAP = ORG;
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);

  /* ---- the water box: x0..x1, surface ys (wavy), bottom yb ---- */
  const waterBox = (ctx, x0, x1, ys, yb, wave = 2) => { const t = now(), g = ctx.createLinearGradient(0, ys, 0, yb); g.addColorStop(0, '#9ad6f3'); g.addColorStop(1, '#3f8fc8');
    ctx.fillStyle = '#eef3f9'; ctx.fillRect(x0, ys - 26, x1 - x0, 26);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, yb); for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, ys + wave * Math.sin(x * 0.05 - t * 1.6)); ctx.lineTo(x1, yb); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#9fb3c8'; ctx.lineWidth = 3; ctx.strokeRect(x0, ys - 26, x1 - x0, yb - ys + 26); };
  // streamlines around a body centred (cx, cy) of half-length a and half-height b; dashes drift past at spd px/s
  const stream = (ctx, x0, x1, cx, cy, a, b, spd, ytop, ybot, n = 10) => { const t = now(); ctx.save(); ctx.beginPath(); ctx.rect(x0, ytop, x1 - x0, ybot - ytop); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.setLineDash([16, 12]); ctx.lineDashOffset = t * spd;
    for (let i = 0; i < n; i++) { const y0 = ytop + 12 + i * (ybot - ytop - 24) / (n - 1) - cy, s = y0 >= 0 ? 1 : -1, ay = Math.abs(y0);
      ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const u = (x - cx) / (a * 1.15), bump = Math.max(0, b + 10 - ay) * Math.exp(-u * u) + b * 0.6 * Math.exp(-u * u) * Math.exp(-ay / (b * 2.2));
        const y = cy + y0 + s * bump; x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.setLineDash([]); ctx.restore(); };
  // a gliding swimmer, side view, facing right, arms together ahead; sy squeezes the body (tighter streamline)
  const glider = (ctx, cx, cy, s = 1, sy = 1, ph = 0) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s * sy);
    const k = 3 * Math.sin(ph * 2.4); line(ctx, -50, 0, -140, -2 + k, NAVY, 12); line(ctx, -50, 5, -140, 6 - k, '#3a4766', 12);
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.ellipse(0, 0, 62, 16, 0, 0, TAU); ctx.fill();
    line(ctx, 50, -5, 132, -4, '#3a4766', 9); line(ctx, 50, -1, 128, -1, NAVY, 9); circ(ctx, 72, -7, 13, CAP); ctx.restore(); };

  // a graph panel: x axis speed 0–3 m/s (labelled), y axis named only; curve y = k v^p scaled to the panel; a dot rides the curve
  const GX = 575, GY = 462, GW = 330, GH = 220;
  const graph = (ctx, p, ylab, curves, vmark) => { const t = now();
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, GX - 40, GY - GH - 24, GW + 60, GH + 72, 14); ctx.fill(); ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, GX, GY, GX + GW, GY, NAVY, 2.5); line(ctx, GX, GY, GX, GY - GH, NAVY, 2.5);
    for (let v = 0; v <= 3; v++) { const x = GX + v / 3 * GW; line(ctx, x, GY, x, GY + 6, NAVY, 2); txt(ctx, String(v), x, GY + 22, SOFT, 14, 'center'); }
    txt(ctx, 'v (m/s)', GX + GW, GY + 40, SOFT, 14, 'right'); txt(ctx, ylab, GX - 12, GY - GH + 6, SOFT, 16, 'right');
    curves.forEach(([k, col], j) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const v = i / 20, y = GY - Math.min(GH, k * Math.pow(v / 3, p) * GH); i ? ctx.lineTo(GX + v / 3 * GW, y) : ctx.moveTo(GX, y); } ctx.stroke();
      const v = 1.5 + 1.4 * Math.sin(t * 0.5 + j * 0.8), y = GY - Math.min(GH, k * Math.pow(v / 3, p) * GH); dot(ctx, GX + v / 3 * GW, y, col, 6); });
    if (vmark != null) { const x = GX + Math.max(0, Math.min(3, vmark)) / 3 * GW; ctx.setLineDash([6, 5]); line(ctx, x, GY, x, GY - GH, VIO, 2.5); ctx.setLineDash([]); } };
  // a column of the student's value on the right (scale lo..hi, labelled marks)
  const column = (ctx, v, lo, hi, marks, unit, x = 800, yt = 230, yb = 470, w = 64) => { const t = now(), f = Math.max(0, Math.min(1, (v - lo) / (hi - lo))), yv = yb - f * (yb - yt);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yt - 6, w, yb - yt + 12, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x + 3, yb + 3); ctx.lineTo(x + 3, yv);
      for (let xx = x + 3; xx <= x + w - 3; xx += 4) ctx.lineTo(xx, yv + 1.6 * Math.sin(xx * 0.18 + t * 2.2)); ctx.lineTo(x + w - 3, yb + 3); ctx.closePath(); ctx.fill(); }
    marks.forEach(m => { const y = yb - (m - lo) / (hi - lo) * (yb - yt); line(ctx, x - 8, y, x + 12, y, NAVY, 2); txt(ctx, String(m), x - 14, y + 5, SOFT, 14, 'right'); });
    line(ctx, x - 4, yv, x + w + 4, yv, VIO, 3); txt(ctx, unit, x + w / 2, yb + 34, SOFT, 15, 'center'); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size:s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- the flow scene: water x 34–510, surface 222, bottom 486; swimmer at (290, 350); 40 px of dash flow per (m/s) ---- */
  const FX0 = 34, FX1 = 510, FYS = 222, FYB = 486, SCX = 290, SCY = 352, PXS = 40;
  const flow = (ctx, v, sy = 1) => { const t = now(); waterBox(ctx, FX0, FX1, FYS, FYB); stream(ctx, FX0, FX1, SCX - 4, SCY, 140, 22 * sy, v * PXS, FYS + 8, FYB - 4, 11);
    glider(ctx, SCX, SCY, 1, sy, t * (1 + v)); };
  // the student's drag force: a red arrow pointing back (against the motion), 2.9 px per newton, drawn above the swimmer
  const dragArrow = (ctx, F) => { const L = Math.max(0, Math.min(150, F)) * 2.9; if (L > 2) arrow(ctx, 480, SCY - 62, 480 - L, SCY - 62, RED, 5); };

  // R1: 2 m/s; the student's drag arrow; drag–speed graph (shape only)
  const r1 = (ctx, v) => { data(ctx, 'v = 2 m/s    Cd = 0.3    A = 0.1 m²    ρ = 1000 kg/m³'); flow(ctx, 2); dragArrow(ctx, v); graph(ctx, 2, 'F', [[0.9, RED]], 2); };
  // R2: 1 m/s, slower flow
  const r2 = (ctx, v) => { data(ctx, 'v = 1 m/s    Cd = 0.3    A = 0.1 m²    ρ = 1000 kg/m³'); flow(ctx, 1); dragArrow(ctx, v); graph(ctx, 2, 'F', [[0.9, RED]], 1); };
  // R3: two lanes, the same swimmer at 1 m/s (top) and 2 m/s (bottom); no forces drawn
  const r3 = ctx => { const t = now(); waterBox(ctx, 34, 500, 222, 352); stream(ctx, 34, 500, 268, 290, 112, 15, 1 * PXS, 230, 350, 7); glider(ctx, 270, 290, 0.8, 1, t * 2);
    waterBox(ctx, 34, 500, 386, 500); stream(ctx, 34, 500, 268, 452, 112, 15, 2 * PXS, 392, 498, 7); glider(ctx, 270, 452, 0.8, 1, t * 3);
    txt(ctx, 'v = 1 m/s', 44, 214, NAVY, 16); txt(ctx, 'v = 2 m/s', 44, 378, NAVY, 16); };
  // R4: steady 2 m/s: thrust (green, forward) and drag (red, back) equal at a fixed drawing scale; power column for the student's value
  const r4 = (ctx, v) => { data(ctx, 'v = 2 m/s    F = ½ρv²CdA'); flow(ctx, 2); arrow(ctx, SCX + 140, SCY + 46, SCX + 230, SCY + 46, GRN, 5); arrow(ctx, SCX - 150, SCY + 46, SCX - 240, SCY + 46, RED, 5);
    column(ctx, v, 0, 300, [0, 100, 200, 300], 'W', 820); };
  // R5: the power–speed curve (shape only); one block for the power at 1 m/s and the student's number of blocks for 2 m/s
  const r5 = (ctx, v) => { const t = now(); data(ctx, 'P = F × v'); flow(ctx, 1.5); graph(ctx, 3, 'P', [[0.95, VIO]]);
    const n = Math.max(0, Math.min(16, Math.round(v))); ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, FX0 + 12, FYB - 74, 456, 62, 10); ctx.fill();
    txt(ctx, '1 m/s', FX0 + 26, FYB - 36, NAVY, 15); ctx.fillStyle = '#f2c14e'; U.rr(ctx, FX0 + 76, FYB - 56, 20, 26, 4); ctx.fill();
    txt(ctx, '2 m/s', FX0 + 120, FYB - 36, NAVY, 15);
    for (let i = 0; i < n; i++) { const pulse = 0.85 + 0.15 * Math.sin(t * 2 - i * 0.4); ctx.globalAlpha = pulse; ctx.fillStyle = '#f2c14e'; U.rr(ctx, FX0 + 170 + i * 18, FYB - 56, 14, 26, 4); ctx.fill(); }
    ctx.globalAlpha = 1; };
  // R6: tighter streamline (thinner body): streamlines hug the body; the student's drag arrow; two drag curves (shape only)
  const r6 = (ctx, v) => { data(ctx, 'v = 2 m/s    Cd = 0.3    A = 0.08 m²    ρ = 1000 kg/m³'); flow(ctx, 2, 0.8); dragArrow(ctx, v); graph(ctx, 2, 'F', [[0.9, '#c3c8d6'], [0.72, RED]], 2); };
  // R7: 120 W in the tighter streamline; the student's speed drives the flow and the dashed mark on the power curve
  const r7 = (ctx, v) => { const s = Math.max(0, Math.min(3, v)); data(ctx, 'P = 120 W    Cd = 0.3    A = 0.08 m²    ρ = 1000 kg/m³'); flow(ctx, s, 0.8); graph(ctx, 3, 'P', [[0.9, VIO]], s); };
  // R8: after a turn one swimmer glides 0.8 m down while another swims at the surface, piling up a bow wave
  const r8 = ctx => { const t = now(), x0 = 34, x1 = 500, ys = 250, yb = 486; waterBox(ctx, x0, x1, ys, yb, 0);
    // surface swimmer: a bow wave and wake travel with it (wave drawn over the water surface)
    const sx = 330; ctx.fillStyle = 'rgba(154,214,243,1)'; ctx.beginPath(); ctx.moveTo(x0, ys + 2);
    for (let x = x0; x <= x1; x += 5) { const d = x - sx, bow = 14 * Math.exp(-Math.pow((d - 120) / 26, 2)), wake = d < 80 ? 6 * Math.exp(d / 160) * Math.sin(d * 0.09 + t * 3) : 0; ctx.lineTo(x, ys - bow - wake); }
    ctx.lineTo(x1, ys + 2); ctx.closePath(); ctx.fill(); glider(ctx, sx, ys + 4, 0.7, 1, t * 3);
    stream(ctx, x0, x1, 270, 410, 100, 12, 2 * PXS, 330, 482, 6); glider(ctx, 272, 410, 0.7, 1, t * 1.2);
    for (let i = 0; i < 5; i++) { const q = (t * 0.4 + i / 5) % 1; circ(ctx, 380 + 8 * Math.sin(i * 1.9), 395 - q * 130, 2 + (i % 2), null, 'rgba(255,255,255,' + (0.8 * (1 - q)).toFixed(2) + ')', 1.5); } };

  /* ================= H190 · Drag & Streamline ================= */
  G('w-sport')('H190', 'spswdrag', '🏊‍♂️', 'Drag & Streamline', 'Drag Equation: F = ½ρv²CdA, power P = F × v',
    'Water pushes back on a moving swimmer with a <b>drag</b> force F = ½ × ρ × v² × Cd × A, where ρ is the water density, v the speed, <b>Cd</b> the drag coefficient (how smooth the shape is) and <b>A</b> the frontal area. A tight <b>streamline</b> with arms together over the head lowers A and Cd. The <b>power</b> a swimmer must supply to hold a steady speed is P = F × v. At a steady speed the forward thrust from arms and legs equals the drag. Because v is squared, drag grows much faster than speed. Waves at the surface add extra drag, so swimmers often stay under water for a few metres after each start and turn.',
    'F = ½ × ρ × v² × Cd × A      P = F × v = ½ × ρ × Cd × A × v³      steady speed: thrust = drag',
    'Square the speed before you multiply. Power is force × speed, so it grows with v³. For a speed from a power, divide 2P by ρ × Cd × A, then take the cube root.',
    'Hold your flat hand out of a moving car window (with an adult driving slowly), first edge-on, then palm-on, and feel how the area changes the push.',
    [ pic('Drag at 2 m/s', 'A swimmer moves at <b>2 m/s</b> through water of density <b>1000 kg/m³</b>, with <b>Cd = 0.3</b> and frontal area <b>A = 0.1 m²</b>. What is the drag force?', 60, [0, 150, 1, 'drag force (N)'],
        'F = ½ × 1000 × 2² × 0.3 × 0.1 = 500 × 4 × 0.03 = 60 N.', r1),
      pic('Drag at 1 m/s', 'The same swimmer slows to <b>1 m/s</b>. What is the drag force now?', 15, [0, 150, 1, 'drag force (N)'],
        'F = ½ × 1000 × 1² × 0.3 × 0.1 = 500 × 1 × 0.03 = 15 N, a quarter of the drag at 2 m/s.', r2),
      chp('Double the speed', 'If a swimmer <b>doubles</b> her speed, what happens to the drag force on her?', ['The drag doubles', 'The drag stays the same', 'The drag becomes 4 times as large', 'The drag becomes 8 times as large'], 3,
        'Drag depends on v². Doubling v multiplies v² by 2 × 2 = 4, as in 15 N at 1 m/s and 60 N at 2 m/s.', r3),
      pic('Power at 2 m/s', 'At <b>2 m/s</b> the drag is <b>60 N</b>. How much power must the swimmer supply to keep that speed?', 120, [0, 300, 5, 'swimming power (W)'],
        'P = F × v = 60 × 2 = 120 W.', r4),
      pic('The power ratio', 'At 1 m/s the drag is <b>15 N</b>, and at 2 m/s it is <b>60 N</b>. How many times more power does <b>2 m/s</b> need than <b>1 m/s</b>?', 8, [1, 16, 1, 'power ratio'],
        'P at 1 m/s = 15 × 1 = 15 W and P at 2 m/s = 60 × 2 = 120 W, so 120 ÷ 15 = 8 = 2³. Power grows with v³.', r5),
      pic('Tighter streamline', 'With arms squeezed together over her head, her frontal area falls to <b>A = 0.08 m²</b>. What is the drag at <b>2 m/s</b> now?', 48, [0, 150, 1, 'drag force (N)'],
        'F = ½ × 1000 × 2² × 0.3 × 0.08 = 500 × 4 × 0.024 = 48 N, 12 N less than before.', r6),
      pic('Top speed', 'She can supply <b>120 W</b> to beat the drag, with <b>Cd = 0.3</b> and <b>A = 0.08 m²</b>. What steady speed can she hold, to 2 decimal places?', 2.15, [1, 3, 0.01, 'swim speed (m/s)'],
        'P = ½ × 1000 × 0.3 × 0.08 × v³ = 12 × v³ = 120, so v³ = 240 ÷ 24 = 10 and v = ∛10 ≈ 2.15 m/s.', r7),
      chp('Glide under water', 'After each turn, swimmers often <b>glide under water</b> for a few metres before coming up. Why?', ['Water gets thinner the deeper they go', 'They avoid the surface wave drag', 'Gravity is weaker deep under the water', 'Breathing out bubbles pushes them forward'], 2,
        'At the surface a swimmer pushes up a bow wave and leaves a wake, and making waves costs energy. Gliding about 0.5 m or more below the surface avoids most of that wave drag.', r8) ]);
})();
