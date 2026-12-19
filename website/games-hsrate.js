/* ================= HIGH SCHOOL · Chemistry: chemical kinetics (syllabus topic H28) =================
   Reaction Clock: six rounds on rate laws, measured with a flask, a stopwatch and a live concentration–time graph.
   Order from initial rates, units of k, first-order half-life, first-order time for 90% reaction,
   zero-order half-life, and the "rate doubles every 10 °C" rule. (Collision theory itself is the game "collision".)
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Kinetics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const GLASS = '#7b6aa8', LIQ = [123, 62, 200];
  // conical flask; frac = how much reactant is left (sets the colour), hot = bubbling
  const flask = (ctx, cx, base, frac, o = {}) => { const top = base - 250, nw = 22, bw = 92, sh = base - 150;
    const path = () => { ctx.beginPath(); ctx.moveTo(cx - nw, top); ctx.lineTo(cx - nw, sh); ctx.lineTo(cx - bw, base - 12); ctx.quadraticCurveTo(cx - bw, base, cx - bw + 12, base); ctx.lineTo(cx + bw - 12, base); ctx.quadraticCurveTo(cx + bw, base, cx + bw, base - 12); ctx.lineTo(cx + nw, sh); ctx.lineTo(cx + nw, top); };
    ctx.save(); path(); ctx.clip(); const lv = base - 105; frac = Math.max(0, Math.min(1, frac));
    ctx.fillStyle = 'rgba(' + LIQ.join(',') + ',' + (0.08 + 0.8 * frac).toFixed(3) + ')'; ctx.fillRect(cx - bw, lv, 2 * bw, base - lv);
    const n = o.hot ? 14 : 6, t = (ANIM_NOW() * 1000 / 1000); ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < n; i++) { const ph = (t * (o.hot ? 0.9 : 0.35) + i / n) % 1, x = cx + Math.sin(i * 2.4) * (bw - 30) * (1 - ph * 0.6); ctx.beginPath(); ctx.arc(x, base - 8 - ph * (base - lv - 10), 3 + (i % 3), 0, 7); ctx.fill(); }
    ctx.restore(); path(); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.stroke(); line(ctx, cx - nw - 6, top, cx + nw + 6, top, GLASS, 4);
    for (let k = 1; k <= 3; k++) line(ctx, cx - 40 + k * 4, base - 40 * k, cx - 22 + k * 4, base - 40 * k, GLASS, 1.5);
    if (o.label) U.text(ctx, o.label, cx, base + 26, { align:'center', size:17, color:INK }); };
  // stopwatch showing time t on a dial that goes round once in `per` (same units as t)
  const watch = (ctx, cx, cy, R, t, per, unit) => { ctx.fillStyle = '#9aa3b2'; ctx.fillRect(cx - 10, cy - R - 20, 20, 14); ctx.fillRect(cx - 16, cy - R - 26, 32, 8);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(ctx, cx + (R - 6) * Math.sin(a), cy - (R - 6) * Math.cos(a), cx + (R - (i % 3 ? 12 : 18)) * Math.sin(a), cy - (R - (i % 3 ? 12 : 18)) * Math.cos(a), SOFT, i % 3 ? 1.5 : 3); }
    const a = 2 * Math.PI * ((t % per) / per); ctx.fillStyle = 'rgba(227,119,44,.18)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, -Math.PI / 2, -Math.PI / 2 + a); ctx.closePath(); ctx.fill();
    line(ctx, cx, cy, cx + (R - 16) * Math.sin(a), cy - (R - 16) * Math.cos(a), ORG, 4); dot(ctx, cx, cy, INK, 5);
    U.text(ctx, fmt(t) + ' ' + unit, cx, cy + R + 30, { align:'center', size:20, color:INK, bg:'rgba(255,255,255,.85)' }); };
  // graph box below the badge: x X0..X1, y Y0..Y1; curves [f, colour]; returns the mapping
  const graph = (ctx, X0, X1, Y0, Y1, xl, yl, curves, xt, yt) => { const L = 615, R = 925, Tp = 225, B = 455, X = x => L + (x - X0) / (X1 - X0) * (R - L), Y = y => B - (y - Y0) / (Y1 - Y0) * (B - Tp);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, L - 50, Tp - 30, R - L + 70, B - Tp + 78, 12); ctx.fill();
    line(ctx, L, B, R + 5, B, INK, 2); line(ctx, L, B, L, Tp - 8, INK, 2);
    xt.forEach(x => { line(ctx, X(x), B, X(x), B + 6, INK, 2); U.text(ctx, fmt(x), X(x), B + 22, { align:'center', size:13, color:SOFT }); });
    yt.forEach(y => { line(ctx, L - 6, Y(y), L, Y(y), INK, 2); U.text(ctx, fmt(y), L - 9, Y(y) + 5, { align:'right', size:13, color:SOFT }); });
    U.text(ctx, xl, R, B + 42, { align:'right', size:14, color:INK }); U.text(ctx, yl, L - 44, Tp - 12, { size:14, color:INK });
    curves.forEach(([f, c, w]) => { ctx.strokeStyle = c; ctx.lineWidth = w || 3; ctx.beginPath(); let on = false;
      for (let i = 0; i <= 160; i++) { const x = X0 + (X1 - X0) * i / 160, y = f(x); if (!(y >= Y0 - 1e-9 && y <= Y1 + 1e-9)) { on = false; continue; } on ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); on = true; } ctx.stroke(); });
    return { X, Y, L, R, Tp, B }; };
  const dash = (ctx, a, b, c, d, col) => { ctx.setLineDash([6, 5]); line(ctx, a, b, c, d, col, 2); ctx.setLineDash([]); };
  const info = (ctx, lines, x = 290, y = 112) => lines.forEach(([s, c, sz], i) => U.text(ctx, s, x, y + i * 28, { size:sz || 18, color:c || INK }));
  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ---- round pictures ---- */
  // 1 · initial rates: rate = k[A]^n through experiment 1; at n = 2 it also passes experiment 2
  const rates = (ctx, v) => { flask(ctx, 150, 470, 0.75); watch(ctx, 420, 360, 70, 0, 60, 's');
    U.text(ctx, '#', 300, 122, { size:16, color:SOFT }); U.text(ctx, '[A] (M)', 340, 122, { size:16, color:SOFT }); U.text(ctx, T('rate') + ' (10⁻³ M/s)', 450, 122, { size:16, color:SOFT });
    line(ctx, 292, 132, 600, 132, SOFT, 1.5);
    [['1', '0.10', '2.0', BLU], ['2', '0.20', '8.0', ORG]].forEach(([n, a, r, c], i) => { const y = 160 + i * 30; U.text(ctx, n, 300, y, { size:18, color:c }); U.text(ctx, a, 348, y, { size:18, color:c }); U.text(ctx, r, 480, y, { size:18, color:c }); });
    U.text(ctx, T('rate') + ' = k[A]ⁿ,  n = ' + fmt(v), 300, 238, { size:18, color:VIO });
    const g = graph(ctx, 0, 0.25, 0, 14, '[A] (M)', T('rate'), [[x => 2 * Math.pow(x / 0.1, v), VIO]], [0, 0.1, 0.2], [0, 2, 8, 14]);
    dot(ctx, g.X(0.1), g.Y(2), BLU, 8); dot(ctx, g.X(0.2), g.Y(8), ORG, 8);
    const hit = Math.abs(2 * Math.pow(2, v) - 8) < 1e-6;  };
  // 2 · units of k
  const units = ctx => { flask(ctx, 140, 470, 0.6); watch(ctx, 360, 380, 58, 12, 60, 's');
    info(ctx, [[T('rate') + ' = k[A]²', VIO, 24], [T('rate') + ':  M s⁻¹', INK], ['[A]²:  M²', INK], ['k = ' + T('rate') + ' ÷ [A]²', SOFT]], 250, 140); };
  // 3 · first-order decay: 80 g, t½ = 10 min, read off at 40 min
  const halves = (ctx, v) => { flask(ctx, 150, 470, v / 80); watch(ctx, 420, 360, 66, 40, 60, 'min');
    info(ctx, [['k = 0.0693 min⁻¹', INK], ['t½ = 0.693 ÷ k', SOFT], ['80 g → ? g', ORG]]);
    const g = graph(ctx, 0, 60, 0, 80, 'min', 'g', [[t => 80 * Math.pow(0.5, t / 10), VIO]], [0, 10, 20, 30, 40, 50, 60], [0, 20, 40, 60, 80]);
    dash(ctx, g.X(40), g.B, g.X(40), g.Tp, SOFT); line(ctx, g.L, g.Y(v), g.R, g.Y(v), ORG, 3); dot(ctx, g.X(40), g.Y(v), ORG, 7);
     };
  // 4 · first order: time for 90% reaction with k = 0.02303 min⁻¹
  const ninety = (ctx, v) => { const left = 100 * Math.pow(10, -v / 100); flask(ctx, 150, 470, left / 100); watch(ctx, 420, 360, 66, v, 200, 'min');
    info(ctx, [['k = 0.02303 min⁻¹', INK], ['log 10 = 1', SOFT], [T('left') + ': ' + fmt(left) + ' %', VIO]]);
    const g = graph(ctx, 0, 200, 0, 100, 'min', '%', [[t => 100 * Math.pow(10, -t / 100), VIO]], [0, 50, 100, 150, 200], [0, 10, 50, 100]);
    dash(ctx, g.L, g.Y(10), g.R, g.Y(10), GRN); U.text(ctx, '10 %', g.R - 40, g.Y(10) - 8, { size:13, color:GRN });
    line(ctx, g.X(v), g.B, g.X(v), g.Tp, ORG, 2); dot(ctx, g.X(v), g.Y(left), ORG, 7); };
  // 5 · zero order: [A]₀ = 0.50 M, k = 0.010 M/min, straight line
  const zero = (ctx, v) => { const a = Math.max(0, 0.5 - 0.01 * v); flask(ctx, 150, 470, a / 0.5); watch(ctx, 420, 360, 66, v, 60, 'min');
    info(ctx, [['[A]₀ = 0.50 M', INK], ['k = 0.010 M/min', INK], ['[A] = ' + fmt(a) + ' M', VIO]]);
    const g = graph(ctx, 0, 60, 0, 0.5, 'min', '[A] (M)', [[t => 0.5 - 0.01 * t, VIO]], [0, 10, 20, 30, 40, 50, 60], [0, 0.25, 0.5]);
    dash(ctx, g.L, g.Y(0.25), g.R, g.Y(0.25), GRN); line(ctx, g.X(v), g.B, g.X(v), g.Tp, ORG, 2); dot(ctx, g.X(v), g.Y(a), ORG, 7); };
  // 6 · warming the flask: rate doubles every 10 °C
  const warm = ctx => { flask(ctx, 110, 460, 0.6, { label:'25 °C' }); flask(ctx, 370, 460, 0.6, { hot:true, label:'65 °C' });
    [[110, '×1'], [370, '× ?']].forEach(([x, s]) => U.text(ctx, s, x, 168, { align:'center', size:24, color:x > 200 ? ORG : BLU }));
    // thermometer
    const tx = 240, ty0 = 160, ty1 = 420; ctx.fillStyle = '#fff'; U.rr(ctx, tx - 9, ty0, 18, ty1 - ty0, 9); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = RED; ctx.fillRect(tx - 4, ty0 + 40, 8, ty1 - ty0 - 40); ctx.beginPath(); ctx.arc(tx, ty1 + 10, 15, 0, 7); ctx.fill();
    [25, 35, 45, 55, 65].forEach((c, i) => { const y = ty1 - 30 - i * 50; line(ctx, tx + 9, y, tx + 18, y, INK, 2); U.text(ctx, String(c), tx + 22, y + 5, { size:13, color:SOFT }); });
    U.text(ctx, '+10 °C → ×2', 240, 120, { align:'center', size:20, color:VIO }); };

  /* ================= H28 · Chemical kinetics ================= */
  G('c-kin')('H28', 'hsrate', '⏱️', 'Reaction Clock', 'Rate Laws, Half-Life & Temperature',
    'The <b>rate law</b> rate = k[A]ⁿ links the rate to concentration; the <b>order</b> n is found by experiment, for example from initial rates: if doubling [A] multiplies the rate by 2ⁿ, the order is n. The units of the <b>rate constant</b> k depend on the order: M s⁻¹ (zero), s⁻¹ (first), M⁻¹ s⁻¹ (second). For a <b>first-order</b> reaction the half-life t½ = 0.693/k does not depend on how much you start with, so each half-life halves what is left, and the time to react x% is t = (2.303/k) log(100/(100 − x)). For a <b>zero-order</b> reaction [A] falls in a straight line and t½ = [A]₀/2k. Raising the temperature speeds a reaction up (Arrhenius); a common rule of thumb is that the rate roughly doubles for every 10 °C rise.',
    'rate = k[A]ⁿ      first order: t½ = 0.693 ÷ k,  t = (2.303 ÷ k) log([A]₀ ÷ [A])      zero order: [A] = [A]₀ − kt,  t½ = [A]₀ ÷ 2k      rate × 2 per 10 °C',
    'Compare two experiments: rate ratio = (concentration ratio)ⁿ. For first order, count half-lives: after n of them, (½)ⁿ is left. Zero order means a straight-line graph.',
    'Drop a fizzy tablet into cold water and another into warm water, and time each one with a stopwatch until the fizzing stops.',
    [ pic('Order from initial rates', 'Experiment 1: [A] = <b>0.10 M</b>, initial rate <b>2.0 × 10⁻³ M/s</b>. Experiment 2: [A] = <b>0.20 M</b>, initial rate <b>8.0 × 10⁻³ M/s</b>. Set the order n of the reaction with respect to A so the curve passes through both points.', 2, [0, 3, 1, 'order n'],
        'Doubling [A] multiplies the rate by 8.0 ÷ 2.0 = 4 = 2², so the order is 2 and rate = k[A]².', rates),
      chp('Units of k', 'A reaction is <b>second order</b>: rate = k[A]². The rate is measured in <b>M s⁻¹</b> (M = mol/L). What are the units of the rate constant <b>k</b>?', ['M s⁻¹', 's⁻¹', 'M⁻¹ s⁻¹', 'M⁻² s⁻¹'], 3,
        'k = rate ÷ [A]² = (M s⁻¹) ÷ M² = M⁻¹ s⁻¹. M s⁻¹ is the unit for zero order and s⁻¹ is the unit for first order.', units),
      pic('Half-lives', 'A first-order decomposition has k = <b>0.0693 min⁻¹</b>. The flask starts with <b>80 g</b> of the reactant. How many grams are left after <b>40 min</b>?', 5, [0, 80, 1, 'mass left (g)'],
        't½ = 0.693 ÷ 0.0693 = 10 min, so 40 min is 4 half-lives: 80 → 40 → 20 → 10 → 5 g.', halves),
      pic('90% done', 'A first-order reaction has k = <b>0.02303 min⁻¹</b>. Run the stopwatch to the time when <b>90%</b> of the reactant has reacted. Use t = (2.303 ÷ k) log(100 ÷ (100 − x)) and log 10 = 1.', 100, [0, 200, 5, 'time (min)'],
        'When 90% has reacted, 10% is left: t = (2.303 ÷ 0.02303) × log(100 ÷ 10) = 100 × 1 = 100 min.', ninety),
      pic('Zero-order half-life', 'A zero-order reaction on a catalyst surface starts at [A]₀ = <b>0.50 M</b> with k = <b>0.010 M/min</b>. Run the stopwatch to its half-life.', 25, [0, 60, 1, 'half-life (min)'],
        't½ = [A]₀ ÷ 2k = 0.50 ÷ (2 × 0.010) = 25 min. The line falls by 0.010 M every minute, and 0.25 M is gone after 25 min.', zero),
      chp('Warm it up', 'The rate of a reaction <b>doubles for every 10 °C</b> rise. The flask is warmed from <b>25 °C</b> to <b>65 °C</b>. By what factor does the rate increase?', ['4×', '8×', '16×', '80×'], 3,
        '65 − 25 = 40 °C is four 10 °C steps, so the rate doubles four times: 2⁴ = 2 × 2 × 2 × 2 = 16. Four steps is not ×4, because each step multiplies.', warm) ]);
})();
