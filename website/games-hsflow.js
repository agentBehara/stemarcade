/* ================= HIGH SCHOOL · Grade 11 physics (syllabus topic H21) =================
   Fluid flow: pressure at depth, continuity (A₁v₁ = A₂v₂), volume flow rate, the Venturi meter and Torricelli's law.
   Six rounds (slider answer or four-way choice with a picture), placed in the Fluids section.
   The "why it matters / where it is used / scenario" lines come from topics-hsflow.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS } = K2;
  const CH = 'High School Physics · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const WATER = '#9fd0f5', WALL = '#4a5670';
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // tracer particles carried along a straight stretch of pipe from xa to xb at speed sp (px/s), rows at the given y values
  const tracers = (ctx, xa, xb, ys, sp, gap = 40, fade = false) => ys.forEach((y, j) => { for (let x = xa + (((now() * sp + j * gap * 0.5) % gap) + gap) % gap; x < xb; x += gap) {
    ctx.fillStyle = 'rgba(255,255,255,' + (fade ? 0.85 * Math.min(1, (xb - x) / 40) : 0.85) + ')'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); } });
  // value badge on the right, for rounds with a picture
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
  const arrow = (ctx, x, y, len, col = ORG, lw = 5) => { if (len > 3) U.arrow(ctx, x, y, x + len, y, col, lw); };
  // four-way choice with a picture on top and the options in a 2 × 2 grid below
  const chp = (t, m, opts, k, why, draw) => ({ t, m, why, k, opts, ok:p => p.o === k, miss:() => T('Not yet'), ctl:{ o:{ value:0 } },
    ro:p => '<span class="k">' + T('Your pick') + ':</span> <b>' + (p.o ? 'ABCD'[p.o - 1] : '—') + '</b>',
    _d:(ctx, v, r, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, x = 110 + (i % 2) * 380, y = 330 + Math.floor(i / 2) * 84;
      ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, x, y, 360, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '   ' + T(o), x + 28, y + 42, { size:22, color:on ? '#fff' : INK }); }); } });
  // a horizontal pipe: pts = [[x, half-height], ...] around the centre line cy, filled with water
  const pipe = (ctx, cy, pts) => { ctx.fillStyle = WATER; ctx.beginPath(); pts.forEach(([x, h]) => ctx.lineTo(x, cy - h)); for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0], cy + pts[i][1]); ctx.closePath(); ctx.fill();
    [-1, 1].forEach(s => { ctx.strokeStyle = WALL; ctx.lineWidth = 5; ctx.beginPath(); pts.forEach(([x, h]) => ctx.lineTo(x, cy + s * h)); ctx.stroke(); }); };
  // an open tank with water up to level y
  const tank = (ctx, x0, x1, top, bot, lvl) => { ctx.fillStyle = WATER; ctx.fillRect(x0, Math.max(top, lvl), x1 - x0, bot - Math.max(top, lvl));
    ctx.strokeStyle = WALL; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, bot); ctx.lineTo(x1, bot); ctx.lineTo(x1, top); ctx.stroke(); };

  /* R1: a diver 12 m down in a lake; the orange line marks the depth where the pressure equals the slider value */
  const diver = (ctx, v) => { const L = 90, R = 610, S = 140, B = 470, px = 20; // 20 px per metre, 16 m deep
    ctx.fillStyle = '#e8f4ff'; ctx.fillRect(L, 90, R - L, S - 90); ctx.fillStyle = WATER; ctx.fillRect(L, S, R - L, B - S); line(ctx, L, S, R, S, BLU, 3);
    for (let d = 0; d <= 16; d += 4) { line(ctx, L - 10, S + d * px, L, S + d * px, SOFT, 2); U.text(ctx, d + ' m', L - 14, S + d * px + 5, { align:'right', size:14, color:SOFT }); }
    U.text(ctx, 'P₀ = 100 kPa', 130, 125, { size:18, color:INK }); U.text(ctx, '🤿', 400, S + 12 * px + 14, { align:'center', size:40 });
    if (now() > 0) for (let k = 0; k < 5; k++) { const u = (now() * 0.18 + k / 5) % 1, y = S + 12 * px - 26 - u * (12 * px - 34), x = 420 + 6 * Math.sin(now() * 2 + k * 1.9); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 3 + 3 * u, 0, 7); ctx.stroke(); }
    line(ctx, 330, S, 330, S + 12 * px, GRN, 2); U.text(ctx, 'h = 12 m', 320, S + 6 * px, { align:'right', size:18, color:GRN });
    const d = (v - 100) / 10, y = S + Math.max(-1, Math.min(16.5, d)) * px; ctx.setLineDash([10, 7]); line(ctx, L, y, R, y, ORG, 3); ctx.setLineDash([]);
    U.text(ctx, 'P = ' + fmt(v) + ' kPa', R - 8, y - 8, { align:'right', size:18, color:ORG });
    // pressure gauge
    const gx = 810, gy = 330, gr = 80; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill(); ctx.strokeStyle = WALL; ctx.lineWidth = 4; ctx.stroke();
    for (let p = 0; p <= 400; p += 100) { const a = Math.PI * (0.75 + 1.5 * p / 400); line(ctx, gx + Math.cos(a) * (gr - 14), gy + Math.sin(a) * (gr - 14), gx + Math.cos(a) * gr, gy + Math.sin(a) * gr, INK, 2);
      U.text(ctx, String(p), gx + Math.cos(a) * (gr - 30), gy + Math.sin(a) * (gr - 30) + 5, { align:'center', size:12, color:SOFT }); }
    const a = Math.PI * (0.75 + 1.5 * Math.min(400, v) / 400); line(ctx, gx, gy, gx + Math.cos(a) * (gr - 18), gy + Math.sin(a) * (gr - 18), RED, 4); U.text(ctx, 'kPa', gx, gy + 50, { align:'center', size:14, color:SOFT }); };

  /* R2: a pipe narrowing from 12 cm² to 4 cm²; arrow lengths show the speeds */
  const narrow = (ctx, v) => { const cy = 290, s = 20; pipe(ctx, cy, [[60, 90], [320, 90], [400, 30], [670, 30]]);
    tracers(ctx, 64, 318, [cy - 60, cy + 60], 2 * 15, 56, true); /* no tracers in the narrow part: their speed is the answer */
    arrow(ctx, 150, cy, 2 * s); arrow(ctx, 440, cy, Math.min(12, v) * s);
    U.text(ctx, 'A₁ = 12 cm²', 80, cy - 110, { size:18, color:INK }); U.text(ctx, 'v₁ = 2 m/s', 80, cy + 125, { size:18, color:ORG });
    U.text(ctx, 'A₂ = 4 cm²', 430, cy - 50, { size:18, color:INK }); U.text(ctx, 'v₂ = ' + fmt(v) + ' m/s', 430, cy + 62, { size:18, color:ORG });
    const ok = Math.abs(4 * v - 24) < 0.01; U.text(ctx, 'A₁v₁ = 12 × 2 = 24      A₂v₂ = 4 × ' + fmt(v) + ' = ' + fmt(4 * v), 360, 470, { align:'center', size:20, color:SOFT }); };

  /* R3: a hose (d = 2 cm) with a nozzle (d = 1 cm) */
  const hose = ctx => { const cy = 200; pipe(ctx, cy, [[110, 60], [470, 60], [560, 30], [760, 30]]); tracers(ctx, 114, 466, [cy - 36, cy + 36], 1.5 * 15, 56, true); arrow(ctx, 200, cy, 45); U.text(ctx, '?', 650, cy + 9, { align:'center', size:28, color:RED });
    U.text(ctx, 'd = 2 cm    v = 1.5 m/s', 130, cy - 76, { size:18, color:INK }); U.text(ctx, 'd = 1 cm', 580, cy - 44, { size:18, color:INK });
    line(ctx, 95, cy - 60, 95, cy + 60, GRN, 2); line(ctx, 775, cy - 30, 775, cy + 30, GRN, 2); };

  /* R4: a pipe pours 5 L/s into a 1200 L tank; the level shows how full it is after the slider time */
  const fillTank = (ctx, v) => { const top = 230, bot = 470, x0 = 330, x1 = 620, f = 5 * v / 1200, lvl = bot - Math.min(1, f) * (bot - top);
    pipe(ctx, 170, [[60, 22], [380, 22]]); arrow(ctx, 120, 170, 50); U.text(ctx, 'A = 20 cm²    v = 2.5 m/s', 70, 132, { size:18, color:INK });
    tracers(ctx, 64, 380, [170], 2.5 * 15, 50, true);
    ctx.fillStyle = WATER; ctx.fillRect(386, 160, 18, lvl - 160); tank(ctx, x0, x1, top, bot, lvl);
    if (now() > 0) for (let k = 0; k < 5; k++) { const u = (now() * 0.9 + k / 5) % 1, y = 192 + u * (lvl - 196); if (y < lvl - 4) { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(395, y, 3, 5, 0, 0, 7); ctx.fill(); } }
    if (f > 1.001) { ctx.fillStyle = WATER; ctx.fillRect(x1, top - 4, 30, bot - top + 4); U.text(ctx, '⚠', 660, 300, { size:34, color:RED }); }
    ctx.setLineDash([8, 6]); line(ctx, x0 - 10, top + 2, x1 + 10, top + 2, GRN, 2); ctx.setLineDash([]); U.text(ctx, '1200 L', x0 - 16, top + 8, { align:'right', size:18, color:GRN });
    U.text(ctx, String(Math.round(Math.min(1200, 5 * v))) + ' L', (x0 + x1) / 2, Math.min(bot - 12, lvl + 30), { align:'center', size:20, color:VIO });
    U.text(ctx, 't = ' + fmt(v) + ' s', 820, 300, { align:'center', size:22, color:INK }); };

  /* R5: Venturi meter with two manometer tubes */
  const venturi = ctx => { const cy = 230; pipe(ctx, cy, [[80, 50], [290, 50], [380, 22], [500, 22], [590, 50], [820, 50]]);
    tracers(ctx, 84, 286, [cy - 32, cy + 32], 2 * 15, 50, true); tracers(ctx, 384, 496, [cy - 10, cy + 10], 4 * 15, 50, true); tracers(ctx, 600, 816, [cy - 32, cy + 32], 2 * 15, 50, true);
    [[190, 92, 'v₁ = 2 m/s'], [440, 172, 'v₂ = 4 m/s']].forEach(([x, top, lab], i) => { const yt = cy - (i ? 22 : 50); ctx.fillStyle = WATER; ctx.fillRect(x - 9, top, 18, yt - top + 2);
      line(ctx, x - 11, 70, x - 11, yt, WALL, 3); line(ctx, x + 11, 70, x + 11, yt, WALL, 3); line(ctx, x - 9, top, x + 9, top, BLU, 3); arrow(ctx, x - 30, cy, i ? 60 : 30, ORG, 4); U.text(ctx, lab, x, cy + (i ? 52 : 72), { align:'center', size:18, color:ORG }); });
    ctx.setLineDash([6, 5]); line(ctx, 201, 92, 520, 92, SOFT, 2); line(ctx, 451, 172, 520, 172, SOFT, 2); ctx.setLineDash([]);
    U.arrow(ctx, 510, 132, 510, 94, RED, 2); U.arrow(ctx, 510, 132, 510, 170, RED, 2); U.text(ctx, 'Δh = ?', 524, 138, { size:20, color:RED }); };

  /* R6: Torricelli: hole 5 m below the surface and 5 m above the ground; the jet must land in the bucket 10 m away */
  const leak = (ctx, v) => { const px = 30, G0 = 470, x0 = 120, x1 = 290, hy = G0 - 5 * px, sy = G0 - 10 * px; line(ctx, 40, G0, 940, G0, '#8a7a5a', 4);
    tank(ctx, x0, x1, sy - 20, G0, sy);
    for (let k = 0; k < 2; k++) { const x = x0 + 18 + ((now() * 18 + k * 70) % (x1 - x0 - 36)); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 9, sy + 8); ctx.quadraticCurveTo(x, sy + 3, x + 9, sy + 8); ctx.stroke(); }
    line(ctx, x1 - 70, sy, x1 - 70, hy, GRN, 2); U.text(ctx, 'h = 5 m', x1 - 78, (sy + hy) / 2 + 6, { align:'right', size:18, color:GRN });
    line(ctx, x1 + 40, hy, x1 + 40, G0, SOFT, 2); U.text(ctx, '5 m', x1 + 48, (hy + G0) / 2 + 6, { size:16, color:SOFT });
    U.text(ctx, '🪣', x1 + 10 * px, G0 - 4, { align:'center', size:40 }); U.text(ctx, '10 m', x1 + 5 * px, G0 + 28, { align:'center', size:16, color:SOFT }); line(ctx, x1, G0 + 10, x1 + 10 * px, G0 + 10, SOFT, 1);
    if (v > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x1, 60, 940 - x1, G0 - 60); ctx.clip(); ctx.strokeStyle = BLU; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      for (let t = 0; t <= 1.2; t += 0.01) ctx.lineTo(x1 + v * t * px, hy + 5 * t * t * px); ctx.stroke();
      if (now() > 0) for (let k = 0; k < 6; k++) { const t = ((now() * 0.5 + k / 6) % 1) * 1.2; ctx.fillStyle = '#e6f4ff'; ctx.beginPath(); ctx.arc(x1 + v * t * px, hy + 5 * t * t * px, 3.5, 0, 7); ctx.fill(); }
      ctx.restore(); }
    const ok = Math.abs(v - 10) < 0.01;  };

  /* ================= H21 · Fluid flow: continuity, Venturi and Torricelli ================= */
  G('fluid')('H21', 'hsflow', '🚰', 'Pipe Flow', 'Continuity, Venturi & Torricelli',
    'Pressure grows with depth: <b>P = P₀ + ρgh</b>. In a steady flow the same volume passes every section each second, so <b>A₁v₁ = A₂v₂</b>: water speeds up where a pipe narrows, and since A ∝ d², speed ∝ 1/d². The volume flow rate is <b>Q = Av</b>. By Bernoulli, faster water has lower pressure, so a <b>Venturi meter</b> shows a pressure drop ½ρ(v₂² − v₁²) in its throat. Water leaving a hole at depth h moves at <b>v = √(2gh)</b> (Torricelli).',
    'P = P₀ + ρgh      A₁v₁ = A₂v₂      Q = Av      ΔP = ½ρ(v₂² − v₁²) = ρgΔh      v = √(2gh)',
    'Keep A × v the same all along the pipe. From diameters, square the ratio. 1 cm² = 0.0001 m² and 1 m³ = 1000 L.',
    'Partly cover the end of a running garden hose with your thumb and watch how much faster and farther the water shoots.',
    [ pic('Diver\'s pressure', 'A diver swims <b>12 m</b> below the surface of a lake. Air pressure at the surface is <b>100 kPa</b> and water has density <b>1000 kg/m³</b>. What is the total pressure on the diver?', 220, [100, 400, 10, 'pressure (kPa)'], 'P = P₀ + ρgh = 100 kPa + 1000 × 10 × 12 Pa = 100 kPa + 120 kPa = 220 kPa.', diver),
      pic('Narrow section', 'Water flows at <b>2 m/s</b> through a pipe of cross-section <b>12 cm²</b>. The pipe narrows to <b>4 cm²</b>. How fast does the water move in the narrow part?', 6, [0, 12, 0.5, 'speed (m/s)'], 'A₁v₁ = A₂v₂, so v₂ = 12 × 2 ÷ 4 = 6 m/s. The same volume passes each second, so a section 3 times smaller needs water 3 times faster.', narrow),
      chp('Garden nozzle', 'Water flows through a garden hose of diameter <b>2 cm</b> at <b>1.5 m/s</b>. A nozzle of diameter <b>1 cm</b> is fitted to the end. How fast does the water move in the nozzle?', ['0.375 m/s', '1.5 m/s', '3 m/s', '6 m/s'], 4, 'Area ∝ d², so half the diameter gives a quarter of the area and 4 times the speed: 1.5 × 4 = 6 m/s.', hose),
      pic('Fill the tank', 'A pipe of cross-section <b>20 cm²</b> carries water at <b>2.5 m/s</b> into an empty tank that holds <b>1200 L</b>. How long does the tank take to fill?', 240, [0, 600, 20, 'time (s)'], 'Q = Av = 0.002 m² × 2.5 m/s = 0.005 m³/s = 5 L/s, so t = 1200 ÷ 5 = 240 s (4 minutes).', fillTank),
      chp('Venturi meter', 'Water flows at <b>2 m/s</b> in the wide part of a Venturi meter and at <b>4 m/s</b> in its narrow throat. What is the difference in height of the water in the two manometer tubes?', ['20 cm', '60 cm', '80 cm', '120 cm'], 2, 'ΔP = ½ρ(v₂² − v₁²) = ½ × 1000 × (16 − 4) = 6000 Pa, and Δh = ΔP ÷ ρg = 6000 ÷ 10000 = 0.6 m = 60 cm.', venturi),
      pic('Leaking tank', 'A tank has a small hole <b>5 m</b> below the water surface. How fast does the water shoot out of the hole? The right speed lands the jet in the bucket.', 10, [0, 20, 1, 'speed (m/s)'], 'Torricelli: v = √(2gh) = √(2 × 10 × 5) = √100 = 10 m/s, the same speed a stone gains falling 5 m.', leak) ]);
})();
