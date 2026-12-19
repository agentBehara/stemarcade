/* ================= HIGH SCHOOL · Physics: capacitors and capacitance (syllabus topic H24) =================
   Six rounds: parallel-plate gap, series pair (voltage split), parallel + series network, dielectric with the
   battery disconnected, stored energy from Q and C, charge sharing between two capacitors (energy lost).
   Plates, charges, batteries and networks are drawn on the canvas; canvas words go through T(). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Electrostatics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  /* ---- charging pulses: dots (electrons) drift along wire paths, fast at first, slowing as the capacitors fill; repeats every 5 s ---- */
  const CYC = 5, TAU_C = 0.8;
  const pulse = () => { const t = now(), p = t % CYC; return { d:30 * (1 - Math.exp(-p / TAU_C)), a:t > 0 ? Math.min(1, p / 0.3) * Math.min(1, (CYC - p) / 0.8) : 0 }; };
  // dots spaced sp along the polyline pts, shifted by off px in the direction of travel
  const pathDots = (ctx, pts, off, a, col = '#3a64c8', sp = 26) => { if (a <= 0.01) return; const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
    for (let s = ((off % sp) + sp) % sp + 4; s < L - 4; s += sp) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = (s - g[0]) / g[1];
      ctx.beginPath(); ctx.arc(g[2][0] + (g[3][0] - g[2][0]) * f, g[2][1] + (g[3][1] - g[2][1]) * f, 4, 0, 7); ctx.fill(); }
    ctx.restore(); };
  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- schematic symbols along a wire from (x1, y1) to (x2, y2) ---- */
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const BODY = {
    C: ctx => { line(ctx, -7, -22, -7, 22, INK, 4); line(ctx, 7, -22, 7, 22, INK, 4); return 7; },
    // cell: the long (+) plate is on the side of (x1, y1)
    B: ctx => { line(ctx, -6, -24, -6, 24, INK, 3); line(ctx, 6, -12, 6, 12, INK, 7); return 6; } };
  const comp = (ctx, kind, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(a); stroke(ctx);
    const s = BODY[kind](ctx); stroke(ctx); ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s, 0); ctx.lineTo(L / 2, 0); ctx.stroke(); ctx.restore(); };
  const wire = (ctx, pts) => { stroke(ctx); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const arrow = (ctx, x1, y, x2, col) => { line(ctx, x1, y, x2, y, col, 2); const s = x2 > x1 ? 1 : -1; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - 8 * s, y - 5); ctx.lineTo(x2 - 8 * s, y + 5); ctx.closePath(); ctx.fill(); };
  // two big plates seen edge-on: + on the left, − on the right; gap g in px between the inner faces
  const plates = (ctx, cx, cy, g, h, n, field = true) => { const W = 14, xl = cx - g / 2 - W, xr = cx + g / 2;
    if (field && g > 26) for (let i = 0; i < 5; i++) { const y = cy - h / 2 + (i + 0.5) * h / 5; arrow(ctx, cx - g / 2 + 4, y, cx + g / 2 - 4, '#b9a7f0');
      }
    if (field && g > 6 && now() > 0) for (let i = 0; i < 5; i++) { const y = cy - h / 2 + (i + 0.5) * h / 5 + 12; { const span = Math.max(2, g - 12), u = (now() * 0.5 + i * 0.37) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, u * 5, (1 - u) * 5); dot(ctx, cx - g / 2 + 6 + span * u, y, '#8b74e0', Math.min(4, g / 4)); ctx.restore(); } }
    ctx.fillStyle = '#e8574f'; ctx.fillRect(xl, cy - h / 2, W, h); ctx.fillStyle = '#4f7fe8'; ctx.fillRect(xr, cy - h / 2, W, h);
    for (let i = 0; i < n; i++) { const y = cy - h / 2 + (i + 0.5) * h / n + 5; U.text(ctx, '+', xl + W / 2, y, { align:'center', size:14, color:'#fff' }); U.text(ctx, '−', xr + W / 2, y, { align:'center', size:14, color:'#fff' }); }
    return [xl, xr + W]; };
  const dim = (ctx, x1, x2, y, s) => { line(ctx, x1, y - 8, x1, y + 8, SOFT, 2); line(ctx, x2, y - 8, x2, y + 8, SOFT, 2); if (x2 - x1 > 18) { arrow(ctx, (x1 + x2) / 2, y, x1 + 1, SOFT); arrow(ctx, (x1 + x2) / 2, y, x2 - 1, SOFT); } else line(ctx, x1, y, x2, y, SOFT, 2);
    U.text(ctx, s, (x1 + x2) / 2, y + 30, { align:'center', size:20, color:ORG }); };
  const bar = (ctx, x0, y, W, f, col) => { ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, W, 24, 12); ctx.fill(); if (f > 0.02) { ctx.fillStyle = col; U.rr(ctx, x0, y, W * Math.min(1, f), 24, 12); ctx.fill(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x0, y, W, 24, 12); ctx.stroke(); };

  /* ---- round pictures ---- */
  // 1: plates of area 0.1 m²; the gap follows the slider (mm)
  const gapPic = (ctx, d) => { const cx = 330, cy = 270, h = 240, g = d * 110;
    U.text(ctx, 'A = 0.1 m²', cx, cy - h / 2 - 22, { align:'center', size:20, color:INK }); plates(ctx, cx, cy, g, h, 8);
    dim(ctx, cx - g / 2, cx + g / 2, cy + h / 2 + 26, 'd = ' + fmt(d) + ' mm');
    U.text(ctx, 'C = ε₀A ÷ d', 810, 250, { align:'center', size:22, color:VIO }); U.text(ctx, 'ε₀ = 8.85 × 10⁻¹² F/m', 810, 284, { align:'center', size:16, color:SOFT });
    U.text(ctx, 'C = 1770 pF', 810, 330, { align:'center', size:20, color:ORG }); };
  // 2: 9 V cell with a 6 μF and a 3 μF capacitor in series
  const seriesPic = ctx => { const xl = 90, xr = 450, yt = 160, yb = 400, m = 270;
    comp(ctx, 'B', xl, yt, xl, yb); comp(ctx, 'C', xl, yt, m, yt); comp(ctx, 'C', m, yt, xr, yt); wire(ctx, [[xr, yt], [xr, yb], [xl, yb]]);
    U.text(ctx, '+', xl - 30, (yt + yb) / 2 - 12, { size:22, color:RED }); U.text(ctx, '9 V', xl + 34, (yt + yb) / 2 + 8, { size:22, color:INK });
    const c1 = (xl + m) / 2, c2 = (m + xr) / 2; U.text(ctx, '6 μF', c1, yt - 36, { align:'center', size:20, color:ORG }); U.text(ctx, '3 μF', c2, yt - 36, { align:'center', size:20, color:ORG });
    [c1, c2].forEach(c => { U.text(ctx, '+Q', c - 18, yt + 46, { align:'center', size:16, color:RED }); U.text(ctx, '−Q', c + 18, yt + 46, { align:'center', size:16, color:BLU }); });
    line(ctx, c2 - 16, yt + 62, c2 - 16, yt + 72, VIO, 2); line(ctx, c2 + 16, yt + 62, c2 + 16, yt + 72, VIO, 2); line(ctx, c2 - 16, yt + 72, c2 + 16, yt + 72, VIO, 2);
    U.text(ctx, 'V = ?', c2, yt + 102, { align:'center', size:22, color:VIO });
    const q = pulse(), mid = (yt + yb) / 2; [[[xl, mid + 26], [xl, yb], [xr, yb], [xr, yt], [c2 + 9, yt]], [[c2 - 9, yt], [c1 + 9, yt]], [[c1 - 9, yt], [xl, yt], [xl, mid - 26]]].forEach(P => pathDots(ctx, P, q.d * 3, q.a)); };
  // 3: (3 μF ∥ 9 μF) in series with 4 μF between A and B; the equivalent capacitor follows the slider
  const netPic = (ctx, v) => { const a = 70, j1 = 170, j2 = 390, b = 640, ym = 280, yt = 190, yb = 370;
    wire(ctx, [[a, ym], [j1, ym]]); wire(ctx, [[j1, yt], [j1, yb]]); comp(ctx, 'C', j1, yt, j2, yt); comp(ctx, 'C', j1, yb, j2, yb); wire(ctx, [[j2, yt], [j2, yb]]);
    comp(ctx, 'C', j2, ym, 600, ym); wire(ctx, [[600, ym], [b, ym]]); [[j1, ym], [j2, ym]].forEach(([x, y]) => dot(ctx, x, y, INK, 6));
    dot(ctx, a, ym, VIO, 9); dot(ctx, b, ym, VIO, 9); U.text(ctx, 'A', a, ym - 20, { align:'center', size:22, color:VIO }); U.text(ctx, 'B', b, ym - 20, { align:'center', size:22, color:VIO });
    U.text(ctx, '3 μF', (j1 + j2) / 2, yt - 32, { align:'center', size:20, color:ORG }); U.text(ctx, '9 μF', (j1 + j2) / 2, yb + 50, { align:'center', size:20, color:ORG }); U.text(ctx, '4 μF', (j2 + 600) / 2, ym - 32, { align:'center', size:20, color:ORG });
    const y = 470; dot(ctx, 190, y, VIO, 7); dot(ctx, 330, y, VIO, 7); comp(ctx, 'C', 190, y, 330, y); U.text(ctx, 'A', 168, y + 7, { align:'center', size:18, color:VIO }); U.text(ctx, 'B', 352, y + 7, { align:'center', size:18, color:VIO });
    U.text(ctx, '= ' + fmt(v) + ' μF', 380, y + 8, { size:22, color:VIO });
    const q = pulse(), cx = (j1 + j2) / 2;
    [[[b, ym], [502, ym]], [[488, ym], [j2, ym]], [[j1, ym], [a, ym]]].forEach(P => pathDots(ctx, P, q.d * 4, q.a));
    [[yt, 1], [yb, 3]].forEach(([yy, c]) => { pathDots(ctx, [[j2, ym], [j2, yy], [cx + 9, yy]], q.d * c, q.a); pathDots(ctx, [[cx - 9, yy], [j1, yy], [j1, ym]], q.d * c, q.a); }); };
  // 4: charged capacitor, battery switched off, glass slab filling the gap
  const slabPic = ctx => { const cx = 280, cy = 280, g = 110, h = 220, pl = cx - g / 2 - 7, pr = cx + g / 2 + 7;
    ctx.fillStyle = 'rgba(120,200,230,.45)'; ctx.fillRect(cx - g / 2, cy - h / 2 + 6, g, h - 12); ctx.strokeStyle = '#4aa3c8'; ctx.lineWidth = 2; ctx.strokeRect(cx - g / 2, cy - h / 2 + 6, g, h - 12);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { if (r === 2 || r === 3) continue; const x = cx - g / 2 + 20 + c * 35, y = cy - h / 2 + 26 + r * 34, th = 0.25 * Math.sin(now() * 2.2 + r * 1.7 + c * 2.9);
      ctx.save(); ctx.translate(x, y); ctx.rotate(th); ctx.fillStyle = 'rgba(79,127,232,.75)'; ctx.beginPath(); ctx.ellipse(-6, 0, 6, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(232,87,79,.75)'; ctx.beginPath(); ctx.ellipse(6, 0, 6, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
    plates(ctx, cx, cy, g, h, 7, false); U.text(ctx, 'K = 5', cx, cy + 8, { align:'center', size:20, color:INK });
    fit(ctx, T('glass slab'), cx, cy + h / 2 + 30, 200, { align:'center', size:18, color:'#2b7ea1' }); U.text(ctx, '10 μF', cx, cy - h / 2 - 14, { align:'center', size:20, color:ORG });
    wire(ctx, [[pl, cy - h / 2], [pl, 120], [90, 120], [90, 210]]); comp(ctx, 'B', 90, 210, 90, 330); wire(ctx, [[90, 330], [90, 450]]);
    wire(ctx, [[pr, cy + h / 2], [pr, 450], [150, 450]]); dot(ctx, 90, 450, INK, 6); dot(ctx, 150, 450, INK, 6); line(ctx, 90, 450, 140, 418, INK, 3);
    U.text(ctx, '+', 62, 252, { size:22, color:RED }); U.text(ctx, '20 V', 124, 278, { size:18, color:INK });
    fit(ctx, T('disconnected'), 120, 488, 220, { align:'center', size:18, color:RED });
    U.text(ctx, 'Q₀ = 200 μC', 360, 230, { size:18, color:RED }); U.text(ctx, 'V₀ = 20 V', 360, 262, { size:18, color:BLU }); };
  // 5: 50 μF capacitor holding 2 mC; the energy bar follows the slider (mJ)
  const energyPic = (ctx, v) => { const cx = 230, cy = 230, h = 200;
    const [x0, x1] = plates(ctx, cx, cy, 80, h, 7); wire(ctx, [[x0, cy], [x0 - 50, cy]]); wire(ctx, [[x1, cy], [x1 + 50, cy]]); dot(ctx, x0 - 50, cy, INK, 6); dot(ctx, x1 + 50, cy, INK, 6);
    U.text(ctx, '50 μF', cx, cy - h / 2 - 18, { align:'center', size:20, color:ORG }); U.text(ctx, 'Q = 2 mC', cx, cy + h / 2 + 32, { align:'center', size:20, color:RED });
    U.text(ctx, 'U = Q² ÷ 2C', 480, cy + 8, { size:22, color:VIO });
    const X = 80, W = 540, y = 404; bar(ctx, X, y, W, v / 100, ORG); fit(ctx, T('stored energy'), X, y - 12, 300, { size:16, color:SOFT });
    [0, 50, 100].forEach(n => U.text(ctx, n + ' mJ', X + W * n / 100, y + 48, { align:'center', size:14, color:SOFT })); };
  // 6: charged 6 μF joined to an empty 3 μF; energy bars before / after / lost follow the slider (μJ)
  const sharePic = (ctx, v) => { const x1 = 170, x2 = 430, yt = 110, yb = 270, cy = (yt + yb) / 2;
    comp(ctx, 'C', x1, yt, x1, yb); comp(ctx, 'C', x2, yt, x2, yb); wire(ctx, [[x1, yt], [270, yt]]); wire(ctx, [[330, yt], [x2, yt]]); wire(ctx, [[x1, yb], [x2, yb]]);
    dot(ctx, 270, yt, INK, 6); dot(ctx, 330, yt, INK, 6); line(ctx, 270, yt, 330, yt, GRN, 4);
    [-12, 0, 12].forEach(dx => { U.text(ctx, '+', x1 + dx, cy - 14, { align:'center', size:16, color:RED }); U.text(ctx, '−', x1 + dx, cy + 26, { align:'center', size:16, color:BLU }); });
    U.text(ctx, '6 μF', x1 - 40, cy - 4, { align:'right', size:20, color:ORG }); U.text(ctx, '12 V', x1 - 40, cy + 22, { align:'right', size:18, color:INK });
    U.text(ctx, '3 μF', x2 + 40, cy - 4, { size:20, color:ORG }); U.text(ctx, '0 V', x2 + 40, cy + 22, { size:18, color:INK });
    { const q = pulse(); pathDots(ctx, [[x2, cy - 9], [x2, yt], [x1, yt], [x1, cy - 9]], q.d * 3, q.a); pathDots(ctx, [[x1, cy + 9], [x1, yb], [x2, yb], [x2, cy + 9]], q.d * 3, q.a); }
    const X = 230, W = 380, rows = [['energy before', 432, BLU], ['energy after', 432 - v, GRN], ['energy lost', v, RED]];
    rows.forEach(([s, e, c], i) => { const y = 314 + i * 50; fit(ctx, T(s), 40, y + 19, 180, { size:17, color:INK }); bar(ctx, X, y, W, e / 432, c); U.text(ctx, fmt(e) + ' μJ', X + W + 12, y + 19, { size:17, color:c }); }); };

  /* ================= H24 · Capacitors and capacitance ================= */
  G('elec')('H24', 'hscap', '🔋', 'Capacitor Lab', 'Capacitance, Combinations & Stored Energy',
    'A <b>capacitor</b> is two conductors separated by an insulator. It stores charge Q = CV, and for parallel plates <b>C = ε₀A ÷ d</b>: bigger plates or a smaller gap give more capacitance. In <b>series</b> 1/C = 1/C₁ + 1/C₂ (same charge on each); in <b>parallel</b> C = C₁ + C₂ (same voltage). A <b>dielectric</b> multiplies C by K. The energy stored is <b>U = ½CV² = Q² ÷ 2C</b>, and when two capacitors share charge, the charge is conserved but some energy is always lost.',
    'C = Q ÷ V      C = ε₀A ÷ d  (× K with a dielectric)      series: 1/C = 1/C₁ + 1/C₂      parallel: C = C₁ + C₂      U = ½CV² = Q² ÷ 2C      sharing: V = (C₁V₁ + C₂V₂) ÷ (C₁ + C₂)',
    'Change μF to F and mm to m before using the formulas. Ask what stays fixed: with the battery connected V stays the same; with it disconnected Q stays the same. When capacitors share charge, use conservation of charge first, then work out the energies.',
    'With an adult, make a capacitor from two sheets of kitchen foil with a sheet of paper between them and measure it on a multimeter with a capacitance setting. Press a heavy book on top to make the gap smaller and watch the reading rise.',
    [ pic('Plate gap', 'Two metal plates, each of area <b>0.1 m²</b>, face each other in air (ε₀ = 8.85 × 10⁻¹² F/m). What <b>gap d</b> gives a capacitance of <b>1770 pF</b>?', 0.5, [0.1, 2, 0.1, 'gap d (mm)'],
        'C = ε₀A ÷ d, so d = ε₀A ÷ C = 8.85 × 10⁻¹² × 0.1 ÷ (1.77 × 10⁻⁹) = 5 × 10⁻⁴ m = 0.5 mm. Halving the gap to 0.25 mm would double C to 3540 pF.', gapPic),
      chp('Series split', 'A <b>6 μF</b> and a <b>3 μF</b> capacitor are joined in <b>series</b> across a <b>9 V</b> battery. What is the voltage across the <b>3 μF</b> capacitor?', ['3 V', '4.5 V', '9 V', '6 V'], 4,
        'In series both capacitors carry the same charge: C = 6 × 3 ÷ (6 + 3) = 2 μF, so Q = 2 × 9 = 18 μC and V = 18 ÷ 3 = 6 V across the 3 μF (and 3 V across the 6 μF). The smaller capacitor takes the larger voltage.', seriesPic),
      pic('Mixed network', 'A <b>3 μF</b> and a <b>9 μF</b> capacitor are in <b>parallel</b>, and that pair is in <b>series</b> with a <b>4 μF</b> capacitor. What is the total capacitance between A and B?', 3, [0, 20, 0.5, 'capacitance (μF)'],
        'Capacitors in parallel add: 3 + 9 = 12 μF. That 12 μF in series with 4 μF gives C = 12 × 4 ÷ (12 + 4) = 3 μF, less than either capacitor of the series pair.', netPic),
      chp('Slide in a slab', 'A <b>10 μF</b> capacitor is charged to <b>20 V</b>, then the battery is <b>disconnected</b>. A glass slab with <b>K = 5</b> is pushed in to fill the gap. What happens?', ['V stays 20 V, Q rises to 1000 μC', 'Q stays 200 μC, V falls to 4 V', 'Q stays 200 μC, V rises to 100 V', 'Q and V both stay the same'], 2,
        'With the battery disconnected the charge cannot leave, so Q = 10 × 20 = 200 μC stays. C rises to 5 × 10 = 50 μF, so V = 200 ÷ 50 = 4 V. If the battery were still connected, V would stay 20 V and Q would rise to 1000 μC.', slabPic),
      pic('Stored energy', 'A <b>50 μF</b> capacitor in a drone\'s motor controller holds a charge of <b>2 mC</b>. How much <b>energy</b> does it store?', 40, [0, 100, 1, 'energy (mJ)'],
        'U = Q² ÷ 2C = 0.002² ÷ (2 × 0.00005) = 0.04 J = 40 mJ. Check: V = Q ÷ C = 40 V and ½CV² = ½ × 0.00005 × 40² = 0.04 J.', energyPic),
      pic('Sharing charge', 'A <b>6 μF</b> capacitor charged to <b>12 V</b> is joined to an <b>uncharged 3 μF</b> capacitor. Charge flows until both reach a <b>common voltage</b>. How much <b>energy is lost</b>?', 144, [0, 432, 4, 'energy lost (μJ)'],
        'Charge is conserved: Q = 6 × 12 = 72 μC, so V = 72 ÷ (6 + 3) = 8 V. Energy before = ½ × 6 × 12² = 432 μJ, after = ½ × 9 × 8² = 288 μJ, so 144 μJ is lost as heat in the wires.', sharePic) ]);
})();
