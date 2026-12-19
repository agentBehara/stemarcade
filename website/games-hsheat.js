/* ================= HIGH SCHOOL · Grade 11 physics (syllabus topic H37) =================
   Thermal expansion and calorimetry: the gap between rail sections (ΔL = αLΔT), volume expansion (γ = 3α),
   the bimetallic strip, mixing hot and cold water, latent heat of melting ice and conduction through a wall (H = kAΔT/L).
   Six rounds (slider answer or four-way choice with a picture), placed in the Fluids & Heat section.
   The "why it matters / where it is used / scenario" lines come from topics-hsheat.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS } = K2;
  const CH = 'High School Physics · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // wavy heat shimmer rising from (x, y0) by up to h px, n wisps
  const haze = (ctx, x, y0, h, n = 3, w = 40) => { if (now() <= 0) return; for (let k = 0; k < n; k++) { const u = (now() * 0.35 + k / n) % 1, y = y0 - u * h, xs = x + (k - (n - 1) / 2) * w;
      ctx.strokeStyle = 'rgba(232,110,60,' + (0.55 * Math.min(1, u * 4) * (1 - u)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = y - j * 2.5; j ? ctx.lineTo(xs + 4 * Math.sin(j * 0.8 + now() * 3), yy) : ctx.moveTo(xs + 4 * Math.sin(now() * 3), yy); } ctx.stroke(); } };
  const STEEL = '#7c8595', DARK = '#4a5670', BRASS = '#d4a52c', WATER = '#9fd0f5', TEA = '#c98a4b', COPPER = '#c77d3a';
  // value badge on the right (x 700–920, y 90–186), for rounds with a picture
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
  // text that shrinks to fit a width
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 22; ctx.save(); for (; size > 12; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  // four-way choice with a picture on top (y < 320) and the options in a 2 × 2 grid below
  const chp = (t, m, opts, k, why, draw) => ({ t, m, why, k, opts, ok:p => p.o === k, miss:() => T('Not yet'), ctl:{ o:{ value:0 } },
    ro:p => '<span class="k">' + T('Your pick') + ':</span> <b>' + (p.o ? 'ABCD'[p.o - 1] : '—') + '</b>',
    _d:(ctx, v, r, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, x = 110 + (i % 2) * 380, y = 334 + Math.floor(i / 2) * 84;
      ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, x, y, 360, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      fit(ctx, 'ABCD'[i] + '   ' + T(o), x + 24, y + 42, 316, { size:22, color:on ? '#fff' : INK }); }); } });
  // a thermometer: bulb at (x, bot), tube up to top; t in °C on a scale lo–hi
  const therm = (ctx, x, top, bot, t, lo, hi, col = RED) => { const f = Math.max(0, Math.min(1, (t - lo) / (hi - lo))), y = bot - 14 - f * (bot - 14 - top - 8);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 8, top, 16, bot - top, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x - 4, y, 8, bot - y); ctx.beginPath(); ctx.arc(x, bot + 4, 12, 0, 7); ctx.fill(); ctx.strokeStyle = DARK; ctx.stroke(); };
  // a calorimeter: insulated jacket, copper cup, liquid up to level lvl (0–1), stirrer
  const calo = (ctx, cx, top, bot, w, lvl, col) => { ctx.fillStyle = '#e6dcc8'; U.rr(ctx, cx - w / 2 - 18, top - 4, w + 36, bot - top + 22, 12); ctx.fill(); ctx.strokeStyle = '#a08f6e'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(cx - w / 2, top, w, bot - top); const ly = bot - lvl * (bot - top - 10); ctx.fillStyle = col; ctx.fillRect(cx - w / 2, ly, w, bot - ly);
    ctx.strokeStyle = COPPER; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx - w / 2, bot); ctx.lineTo(cx + w / 2, bot); ctx.lineTo(cx + w / 2, top); ctx.stroke();
    line(ctx, cx - w / 2 + 16, top - 30, cx - w / 2 + 16, bot - 12, SOFT, 3); line(ctx, cx - w / 2 + 6, bot - 12, cx - w / 2 + 34, bot - 12, SOFT, 3); };

  /* R1: two rail sections side by side; the slider sets the width of the gap at the joint (6 px per mm) */
  const railSide = (ctx, x0, x1, y) => { ctx.fillStyle = STEEL; ctx.fillRect(x0, y, x1 - x0, 16); ctx.fillRect(x0, y + 16, x1 - x0, 6); ctx.fillStyle = '#5d6676'; ctx.fillRect(x0, y + 22, x1 - x0, 22); ctx.fillStyle = STEEL; ctx.fillRect(x0, y + 44, x1 - x0, 8);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x0, y, x1 - x0, 52); };
  const rails = (ctx, v) => { const y = 300, J = 380, g = Math.max(0, v) * 6;
    ctx.fillStyle = '#b8a47e'; ctx.fillRect(40, y + 52, 880, 40); for (let x = 60; x < 920; x += 70) { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x, y + 52, 40, 22); }
    railSide(ctx, 40, J, y); railSide(ctx, J + g, 920, y); haze(ctx, 200, y - 6, 50, 3, 70); haze(ctx, 640, y - 6, 50, 3, 70);
    // fishplate with bolts across the joint
    ctx.fillStyle = 'rgba(70,80,100,.35)'; ctx.fillRect(J - 90, y + 20, 180 + g, 26); [-60, -25].forEach(d => { [J + d, J + g - d].forEach(x => { ctx.fillStyle = DARK; ctx.beginPath(); ctx.arc(x, y + 33, 6, 0, 7); ctx.fill(); }); });
    // the gap, measured
    if (g > 0) { line(ctx, J, y - 40, J, y - 4, RED, 2); line(ctx, J + g, y - 40, J + g, y - 4, RED, 2); if (g > 16) { U.arrow(ctx, J + g / 2, y - 22, J + 2, y - 22, RED, 2); U.arrow(ctx, J + g / 2, y - 22, J + g - 2, y - 22, RED, 2); } }
    U.text(ctx, fmt(v) + ' mm', J + g / 2, y - 50, { align:'center', size:20, color:RED, bg:'rgba(255,255,255,.85)' });
    U.text(ctx, 'L = 25 m', 120, y + 125, { size:18, color:INK }); U.text(ctx, 'L = 25 m', 660, y + 125, { size:18, color:INK });
    U.text(ctx, 'α = 12 × 10⁻⁶ /°C', 60, 130, { size:20, color:INK }); U.text(ctx, '20 °C → 60 °C', 60, 165, { size:20, color:ORG }); U.text(ctx, '☀️', 420, 150, { size:48 }); };

  /* R2: a steel block (10 cm cube) heated; the dashed outline shows it a little bigger */
  const block = ctx => { const x = 250, y = 140, s = 120, d = 50;
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(x, y, s, s); ctx.fillStyle = '#b9c0cc'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d, y - d); ctx.lineTo(x + s + d, y - d); ctx.lineTo(x + s, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7c8595'; ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x + s + d, y - d); ctx.lineTo(x + s + d, y + s - d); ctx.lineTo(x + s, y + s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, s, s);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = i * 4 + j; ctx.fillStyle = 'rgba(60,70,90,.45)'; ctx.beginPath(); ctx.arc(x + 15 + i * 30 + 3 * Math.sin(now() * 6 + k * 1.7), y + 15 + j * 30 + 3 * Math.sin(now() * 5.2 + k * 2.3), 4, 0, 7); ctx.fill(); }
    ctx.setLineDash([7, 5]); ctx.strokeStyle = RED; ctx.strokeRect(x - 8, y - 8, s + 16, s + 16); ctx.beginPath(); ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + d - 8, y - d - 16); ctx.lineTo(x + s + d + 16, y - d - 16); ctx.lineTo(x + s + d + 16, y + s - d + 8); ctx.lineTo(x + s + 8, y + s + 8); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx, 'V = 1000 cm³', x + s / 2, y + s + 40, { align:'center', size:20, color:INK });
    U.text(ctx, '🔥', x - 90 + 2 * Math.sin(now() * 4), y + s - 10, { size:40 }); U.text(ctx, '🔥', x - 90 + 2 * Math.sin(now() * 4.6 + 1), y + s - 60, { size:32 });
    U.text(ctx, 'ΔT = 100 °C', 520, 150, { size:22, color:ORG }); U.text(ctx, 'α = 12 × 10⁻⁶ /°C', 520, 190, { size:20, color:INK }); U.text(ctx, 'ΔV = ?', 520, 235, { size:24, color:RED }); };

  /* R3: a straight bimetallic strip (brass on top, steel below), clamped at the left, with a flame under it */
  const strip = ctx => { const x0 = 170, x1 = 640, y = 170;
    ctx.fillStyle = DARK; ctx.fillRect(110, y - 40, 60, 100); ctx.fillStyle = '#6b7280'; ctx.fillRect(100, y + 60, 80, 20);
    ctx.fillStyle = BRASS; ctx.fillRect(x0, y, x1 - x0, 18); ctx.fillStyle = '#a7afbd'; ctx.fillRect(x0, y + 18, x1 - x0, 18); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x0, y, x1 - x0, 36); line(ctx, x0, y + 18, x1, y + 18, DARK, 1);
    for (let x = 220; x < x1; x += 90) { ctx.fillStyle = '#5b4a1c'; ctx.beginPath(); ctx.arc(x, y + 18, 4, 0, 7); ctx.fill(); }
    U.text(ctx, T('brass') + '  α = 19 × 10⁻⁶ /°C', x0 + 30, y - 14, { size:18, color:'#9a7410' }); U.text(ctx, T('steel') + '  α = 12 × 10⁻⁶ /°C', x0 + 30, y + 64, { size:18, color:DARK });
    haze(ctx, 400, y + 90, 40, 2, 22); haze(ctx, 520, y + 90, 40, 2, 22);
    U.text(ctx, '🔥', 380 + 2 * Math.sin(now() * 4), y + 130, { size:40 }); U.text(ctx, '🔥', 500 + 2 * Math.sin(now() * 4.6 + 1), y + 130, { size:40 }); U.text(ctx, '?', x1 + 24, y + 28, { size:34, color:RED }); };

  /* R4: hot tea and cold water poured into a calorimeter; the thermometer reads the slider; bars compare heat lost and gained */
  const mix = (ctx, v) => { const cx = 330, top = 230, bot = 440;
    // the two jugs
    [[80, 'm = 300 g', '80 °C', TEA, RED], [520, 'm = 100 g', '20 °C', WATER, BLU]].forEach(([x, m, t, c, tc]) => { ctx.fillStyle = c; ctx.fillRect(x + 6, 140, 68, 50); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(x, 110, 80, 82);
      U.text(ctx, m, x + 40, 98, { align:'center', size:17, color:INK }); U.text(ctx, t, x + 40, 222, { align:'center', size:18, color:tc }); });
    ctx.strokeStyle = TEA; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(162, 150); ctx.quadraticCurveTo(250, 150, 280, 250); ctx.stroke();
    ctx.strokeStyle = WATER; ctx.beginPath(); ctx.moveTo(518, 150); ctx.quadraticCurveTo(420, 150, 390, 250); ctx.stroke();
    if (now() > 0) for (let k = 0; k < 4; k++) { const u = (now() * 0.6 + k / 4) % 1, q = (a, b, c) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * c;
      ctx.fillStyle = '#fff6ea'; ctx.beginPath(); ctx.arc(q(162, 250, 280), q(150, 150, 250), 2.5, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(q(518, 420, 390), q(150, 150, 250), 2.5, 0, 7); ctx.fill(); }
    calo(ctx, cx, top, bot, 170, 0.75, '#d9a877'); therm(ctx, cx + 40, top - 70, bot - 20, v, 0, 100);
    U.text(ctx, 'T = ' + fmt(v) + ' °C', cx, bot + 50, { align:'center', size:20, color:RED, bg:'rgba(255,255,255,.85)' });
    // heat lost by the tea and gained by the cold water, in kJ (c = 4.2 J/g°C), 3 px per kJ
    const lost = 300 * 4.2 * (80 - v) / 1000, gain = 100 * 4.2 * (v - 20) / 1000, ok = Math.abs(lost - gain) < 0.01, X = 560;
    [[lost, '300 g:  −', RED, 260], [gain, '100 g:  +', BLU, 330]].forEach(([q, lab, c, y]) => { ctx.fillStyle = c; ctx.fillRect(X, y, Math.max(0, q) * 3, 26); U.text(ctx, lab + fmt(Math.round(q * 10) / 10) + ' kJ', X, y - 8, { size:16, color:c }); });
    U.text(ctx, '', X, 400, { size:20, color:SOFT }); };

  /* R5: 50 g of ice in a calorimeter with a heater; the ice melts as the slider adds heat, then the water warms up */
  const ice = (ctx, v) => { const cx = 330, top = 190, bot = 450, melt = 16.8, f = Math.min(1, Math.max(0, v) / melt), t = v <= melt ? 0 : Math.min(100, (v - melt) * 1000 / 210);
    calo(ctx, cx, top, bot, 220, 0.15 + 0.45 * f, WATER);
    const n = 6, s = 46 * Math.sqrt(1 - f); if (s > 2) for (let i = 0; i < n; i++) { const x = cx - 80 + (i % 3) * 62, y = bot - 70 - Math.floor(i / 3) * 56 - (1 - f) * 0; const b = 2 * Math.sin(now() * 1.6 + i * 1.9); ctx.fillStyle = 'rgba(230,246,255,.95)'; U.rr(ctx, x - s / 2 + 22, y - s / 2 + 22 + b, s, s, 6); ctx.fill(); ctx.strokeStyle = '#7fb4dc'; ctx.lineWidth = 2; ctx.stroke(); }
    // heater coil and its wires
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = cx + 50 + i * 1.5, y = bot - 30 + 8 * Math.sin(i * 0.9); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    if (now() > 0) for (let k = 0; k < 5; k++) { const u = (now() * 0.3 + k / 5) % 1, yy = bot - 40 - u * 120, xx = cx + 58 + k * 11 + 3 * Math.sin(now() * 2 + k); ctx.fillStyle = 'rgba(232,110,60,' + (0.5 * Math.min(1, u * 5) * (1 - u)) + ')'; ctx.beginPath(); ctx.arc(xx, yy, 3, 0, 7); ctx.fill(); }
    line(ctx, cx + 50, bot - 30, cx + 50, top - 40, DARK, 2); line(ctx, cx + 110, bot - 30, cx + 110, top - 40, DARK, 2);
    therm(ctx, cx - 30, top - 80, bot - 24, t, 0, 100);
    U.text(ctx, fmt(Math.round(t * 10) / 10) + ' °C', cx - 50, top - 92, { size:20, color:RED });
    U.text(ctx, 'm = 50 g', 520, 250, { size:20, color:INK }); U.text(ctx, 'L = 336 J/g', 520, 285, { size:18, color:SOFT }); U.text(ctx, 'c = 4.2 J/g°C', 520, 315, { size:18, color:SOFT });
    U.text(ctx, '🎯 20 °C', 520, 360, { size:20, color:GRN }); U.text(ctx, '🧊 → 💧  ' + Math.round(f * 100) + '%', 520, 400, { size:18, color:BLU }); };

  /* R6: a brick wall between a warm room and the cold outside; colour and the red line show the temperature falling across it */
  const wall = ctx => { const x0 = 400, x1 = 500, top = 80, bot = 300;
    ctx.fillStyle = '#fff1e6'; ctx.fillRect(100, top, x0 - 100, bot - top); ctx.fillStyle = '#e3f1fb'; ctx.fillRect(x1, top, 400, bot - top);
    const gr = ctx.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#e8573f'); gr.addColorStop(1, '#4a90d9'); ctx.fillStyle = gr; ctx.fillRect(x0, top, x1 - x0, bot - top);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; for (let y = top + 22, r = 0; y < bot; y += 22, r++) { line(ctx, x0, y, x1, y, 'rgba(255,255,255,.55)', 2); const xm = r % 2 ? x0 + 25 : x0 + 50; line(ctx, xm, y - 22, xm, y, 'rgba(255,255,255,.55)', 2); if (r % 2) line(ctx, xm + 50, y - 22, xm + 50, y, 'rgba(255,255,255,.55)', 2); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(x0, top, x1 - x0, bot - top);
    // temperature profile: 25 °C inside, falling linearly through the wall, 5 °C outside
    line(ctx, 130, 120, x0, 120, RED, 3); line(ctx, x0, 120, x1, 240, RED, 3); line(ctx, x1, 240, 680, 240, RED, 3);
    U.text(ctx, '25 °C', 150, 110, { size:20, color:RED }); U.text(ctx, '5 °C', 600, 230, { size:20, color:BLU });
    U.text(ctx, '🔥', 150, 200, { size:40 }); U.text(ctx, '❄️', 620, 200, { size:36 });
    for (let k = 0; k < 6; k++) { const xx = 140 + ((now() * 30 + k * 90) % 540), yy = xx < x0 ? 160 : xx > x1 ? 200 : 160 + 40 * (xx - x0) / (x1 - x0), a = Math.min(1, (xx - 140) / 40, (680 - xx) / 40);
      ctx.fillStyle = 'rgba(232,110,60,' + (0.8 * a) + ')'; ctx.beginPath(); ctx.arc(xx, yy, 5, 0, 7); ctx.fill(); }
    U.arrow(ctx, 330, 270, 590, 270, ORG, 5); U.text(ctx, 'H = ?', 600, 278, { size:22, color:ORG });
    line(ctx, x0, bot + 6, x1, bot + 6, INK, 2); U.text(ctx, '0.2 m', 450, bot + 26, { align:'center', size:16, color:INK });
    U.text(ctx, 'A = 10 m²   k = 0.6 W/m°C', 700, 120, { size:16, color:INK }); };

  /* ================= H37 · Thermal expansion and calorimetry ================= */
  G('fluid')('H37', 'hsheat', '🛤️', 'Rail Gap & Tea Mix', 'Thermal Expansion & Calorimetry',
    'Most solids expand when heated. A rod grows by <b>ΔL = αLΔT</b>; an area grows with β = 2α and a volume with γ = 3α. That is why rails and bridges have gaps, and why a <b>bimetallic strip</b> bends: the metal with the larger α becomes longer and ends up on the outside of the curve. When hot and cold bodies mix, <b>heat lost = heat gained</b>, with Q = mcΔT. Melting needs extra <b>latent heat</b> Q = mL with no change in temperature. Heat leaks through a wall by conduction at a rate <b>H = kAΔT/L</b>.',
    'ΔL = αLΔT      ΔA = 2αAΔT      ΔV = 3αVΔT      Q = mcΔT      Q = mL      H = kAΔT ÷ L',
    'Water: c = 4.2 J/g°C. Ice: L = 336 J/g. In a mixture, the heat lost by the hot part equals the heat gained by the cold part. For a volume use γ = 3α.',
    'Hold a tight metal jar lid under hot tap water for a minute. Why does it now open more easily?',
    [ pic('Rail gap', 'Steel rail sections are each <b>25 m</b> long and are laid at <b>20 °C</b>. On a summer afternoon the rails reach <b>60 °C</b>. How wide a gap must be left between sections so that they just touch? (α = 12 × 10⁻⁶ /°C)', 12, [0, 30, 1, 'gap (mm)'],
        'ΔL = αLΔT = 12 × 10⁻⁶ × 25 m × 40 °C = 0.012 m = 12 mm. With a smaller gap the rails push on each other and buckle.', rails),
      chp('Hot steel block', 'A steel block has a volume of <b>1000 cm³</b>. It is heated by <b>100 °C</b>. By how much does its volume increase? (α = 12 × 10⁻⁶ /°C)', ['1.2 cm³', '2.4 cm³', '3.6 cm³', '36 cm³'], 3,
        'For a volume γ = 3α = 36 × 10⁻⁶ /°C, so ΔV = 36 × 10⁻⁶ × 1000 × 100 = 3.6 cm³. Using α alone gives 1.2 cm³, the stretch in only one direction.', block),
      chp('Bimetallic strip', 'A straight strip is made of <b>brass</b> (α = 19 × 10⁻⁶ /°C) riveted to <b>steel</b> (α = 12 × 10⁻⁶ /°C). One end is clamped and the strip is heated. What happens?', ['Bends, brass outside', 'Bends, steel outside', 'Stays straight, longer', 'Stays straight, shorter'], 1,
        'Brass expands more than steel (19 against 12 × 10⁻⁶ per °C), so the brass layer becomes longer and the strip curves with the brass on the outside. Thermostats and fire alarms use this bend to open or close a contact.', strip),
      pic('Tea mix', 'A cup holds <b>300 g</b> of hot tea at <b>80 °C</b>. You pour in <b>100 g</b> of cold water at <b>20 °C</b> and stir. Treating tea as water and ignoring heat loss, what is the final temperature?', 65, [20, 100, 1, 'final temperature (°C)'],
        'Heat lost = heat gained: 300 × (80 − T) = 100 × (T − 20), so 400T = 24,000 + 2,000 and T = 65 °C. The c of water cancels because both liquids are water.', mix),
      pic('Melting ice', '<b>50 g</b> of ice at <b>0 °C</b> is in a calorimeter. How much heat is needed to melt it all and then warm the water to <b>20 °C</b>? (L = 336 J/g, c = 4.2 J/g°C)', 21, [0, 40, 1, 'heat (kJ)'],
        'Melting: Q = mL = 50 × 336 = 16,800 J. Warming: Q = mcΔT = 50 × 4.2 × 20 = 4,200 J. Total 21,000 J = 21 kJ; the temperature stays at 0 °C until all the ice has melted.', ice),
      chp('Heat through a wall', 'A brick wall is <b>0.2 m</b> thick with an area of <b>10 m²</b> and k = <b>0.6 W/m°C</b>. Inside the room it is <b>25 °C</b> and outside it is <b>5 °C</b>. At what rate does heat flow out through the wall?', ['24 W', '120 W', '600 W', '750 W'], 3,
        'H = kAΔT ÷ L = 0.6 × 10 × 20 ÷ 0.2 = 600 W. A wall twice as thick, or made of a material with half the k, would let only 300 W through.', wall) ]);
})();
