/* ================= HIGH SCHOOL · Maths · Grade 12 chapter: Linear Programming (syllabus topic H229) =================
   A bakery plans x batches of cakes and y batches of pies, and a diet mixes packs of two foods. Pictures: flour pouring
   into a mixing bowl, the feasible region on a graph with its boundary lines and a dot that walks round the boundary
   at a steady pace, the same region with its corner points labelled, the unbounded diet region with a light band
   sweeping across it, and two parallel limit lines with a dot wandering between the axes.
   Eight rounds: writing the flour constraint, the x-coordinate of the corner where x + y = 8 meets 2x + y = 12, where
   the best value of a linear objective lies, the largest profit 30x + 20y, the largest profit 30x + 30y (two corners
   tie), the lowest diet cost 5x + 4y over an unbounded region, why x + y has no maximum there, and an empty region.
   Motion never acts out an answer: the boundary dot moves at a constant speed and never stops at a corner, no
   objective line sweeps towards the best corner, the empty-region picture does not shade the half-planes, and the
   student's value appears only in the badge and on a gauge. */
(() => {
  const CH = 'High School Maths · Grade 12';
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, col = 'rgba(123,92,255,.07)') => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 16); ctx.fill(); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - h * 0.7 * Math.cos(a), y1 - h * 0.7 * Math.sin(a), col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.4), y1 - h * Math.sin(a - 0.4)); ctx.lineTo(x1 - h * Math.cos(a + 0.4), y1 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  /* ---- a vertical gauge on the right (x 834–900, y 208–488) showing only the slider value ---- */
  const gauge = (ctx, v, lo, hi, tick, unit = '') => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * (cl(q, lo, hi) - lo) / (hi - lo);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = lo; q <= hi + 1e-9; q += tick) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, fmt(Math.round(q * 100) / 100) + unit, x + 30, Y(q) + 5, SOFT, 13); }
    const b = Y(Math.max(lo, Math.min(0, hi))); ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Math.min(Y(v), b), 20, Math.abs(b - Y(v)));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };
  /* ---- choice rounds: a picture on the left, four boxes on the right; long answers shrink to 17 px, then wrap onto two rows ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };
  /* ---- a graph from 0 to 10 on both axes; origin (70, 470), 34 px per unit ---- */
  const S = 34, OX = 70, OY = 470, X = x => OX + x * S, Y = y => OY - y * S;
  const axes = (ctx, max = 10) => { ctx.strokeStyle = '#e1e4ee'; ctx.lineWidth = 1; for (let i = 1; i <= max; i++) { line(ctx, X(i), Y(0), X(i), Y(max), '#e1e4ee', 1); line(ctx, X(0), Y(i), X(max), Y(i), '#e1e4ee', 1); }
    arrow(ctx, X(0), Y(0), X(max) + 18, Y(0), INK, 2); arrow(ctx, X(0), Y(0), X(0), Y(max) - 12, INK, 2); txt(ctx, 'x', X(max) + 22, Y(0) + 6, INK, 17); txt(ctx, 'y', X(0) + 10, Y(max) - 2, INK, 17);
    for (let i = 2; i <= max; i += 2) { txt(ctx, String(i), X(i), Y(0) + 20, SOFT, 12, 'center'); txt(ctx, String(i), X(0) - 8, Y(i) + 4, SOFT, 12, 'right'); } txt(ctx, '0', X(0) - 8, Y(0) + 16, SOFT, 12, 'right'); };
  // the line ax + by = c drawn across the 0–10 box, with a label near one end
  const lim = (ctx, a, b, c, col, label, at = 0.15) => { const P = []; [[0, null], [10, null], [null, 0], [null, 10]].forEach(([x, y]) => { if (x != null && b) { const yy = (c - a * x) / b; if (yy >= -1e-9 && yy <= 10 + 1e-9) P.push([x, yy]); } if (y != null && a) { const xx = (c - b * y) / a; if (xx >= -1e-9 && xx <= 10 + 1e-9) P.push([xx, y]); } });
    if (P.length < 2) return; P.sort((p, q) => p[0] - q[0] || q[1] - p[1]); const [p, q] = [P[0], P[P.length - 1]]; line(ctx, X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), col, 3);
    if (label) { const lx = p[0] + (q[0] - p[0]) * at, ly = p[1] + (q[1] - p[1]) * at; txt(ctx, label, X(lx) + 10, Y(ly) - 8, col, 15); } };
  const region = (ctx, pts, col = 'rgba(76,175,106,.28)') => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.closePath(); ctx.fill(); };
  // a dot that walks round a closed path at a steady speed (complete picture at time 0: it sits at the first point)
  const walker = (ctx, pts, per = 10, col = ORG) => { const segs = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [p, q, Math.hypot(q[0] - p[0], q[1] - p[1])]; }), L = segs.reduce((s, g) => s + g[2], 0);
    let d = fr(now() / per) * L; for (const [p, q, l] of segs) { if (d <= l) { const k = l ? d / l : 0; circ(ctx, X(p[0] + (q[0] - p[0]) * k), Y(p[1] + (q[1] - p[1]) * k), 8, col, '#fff', 2); return; } d -= l; } };
  const corner = (ctx, x, y, dx = 8, dy = -10, align = 'left') => { circ(ctx, X(x), Y(y), 6, INK); txt(ctx, '(' + x + ', ' + y + ')', X(x) + dx, Y(y) + dy, INK, 14, align); };
  const BAKE = [[0, 0], [6, 0], [4, 4], [0, 8]], DIET = [[0, 10], [0, 9], [2, 3], [8, 0], [10, 0], [10, 10]];
  const bakery = (ctx, labels) => { axes(ctx); region(ctx, BAKE); lim(ctx, 1, 1, 8, BLU, 'x + y = 8', 0.05); lim(ctx, 2, 1, 12, RED, '2x + y = 12', 0.3);
    if (labels) { corner(ctx, 0, 0, 8, -10); corner(ctx, 6, 0, 6, -12); corner(ctx, 4, 4, 10, -6); corner(ctx, 0, 8, 10, 4); } walker(ctx, BAKE); };
  const diet = (ctx, labels, sheen) => { const t = now(); axes(ctx); region(ctx, DIET, 'rgba(61,127,214,.22)'); lim(ctx, 1, 2, 8, ORG, 'x + 2y = 8', 0.75); lim(ctx, 3, 1, 9, VIO, '3x + y = 9', 0.25);
    if (sheen) { ctx.save(); ctx.beginPath(); DIET.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.closePath(); ctx.clip(); const bx = X(0) + fr(t / 5) * 480 - 60, g = ctx.createLinearGradient(bx - 50, 0, bx + 50, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 50, Y(10), 100, 340); ctx.restore(); }
    if (labels) { corner(ctx, 0, 9, 10, 4); corner(ctx, 2, 3, -10, 18, 'right'); corner(ctx, 8, 0, 4, -12); } walker(ctx, [[0, 9], [2, 3], [8, 0], [2, 3]], 8); };

  /* ---- round pictures ---- */
  // R1: flour pours from a sack into a mixing bowl; two trays wait on the table
  const r1 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376);
    ctx.fillStyle = '#e8dcc4'; ctx.save(); ctx.translate(150, 210); ctx.rotate(0.5); U.rr(ctx, -50, -60, 100, 120, 18); ctx.fill(); ctx.strokeStyle = '#b8a77a'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 14; i++) { const s = fr(t * 0.7 + i / 14), x = 205 + 10 * Math.sin(i * 2.3) * s, y = 250 + s * 120; circ(ctx, x, y, 3, '#fff', '#d8ccb0', 1); }
    ctx.fillStyle = '#9fc5e8'; ctx.beginPath(); ctx.ellipse(220, 380, 90, 22, 0, 0, Math.PI); ctx.lineTo(130, 380); ctx.fill(); ctx.beginPath(); ctx.moveTo(130, 380); ctx.quadraticCurveTo(220, 470, 310, 380); ctx.fill();
    ctx.fillStyle = '#f5efe2'; ctx.beginPath(); ctx.ellipse(220, 380, 86, 18 + 2 * Math.sin(t), 0, 0, TAU); ctx.fill();
    [[360, 250, '#e0703a'], [360, 360, '#c98b4b']].forEach(([x, y, col], j) => { ctx.fillStyle = '#c3c8d6'; U.rr(ctx, x, y, 120, 70, 10); ctx.fill(); for (let i = 0; i < 3; i++) circ(ctx, x + 22 + i * 38, y + 35 + 2 * Math.sin(t * 2 + i + j), 15, col); });
    txt(ctx, '12 kg', 150, 216, '#7a6a4a', 18, 'center'); txt(ctx, 'x', 420, 240, INK, 20, 'center'); txt(ctx, 'y', 420, 350, INK, 20, 'center'); };
  const r2 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); bakery(ctx, false); gauge(ctx, v, 0, 8, 1); };
  const r3 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376); axes(ctx); region(ctx, BAKE); lim(ctx, 1, 1, 8, BLU, '', 0); lim(ctx, 2, 1, 12, RED, '', 0);
    const x = 2 + 1.4 * Math.sin(t * 0.7), y = 2.2 + 1.3 * Math.sin(t * 1.1 + 1); circ(ctx, X(x), Y(y), 8, ORG, '#fff', 2); };
  const r4 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); bakery(ctx, true); txt(ctx, 'Z = 30x + 20y', 520, 250, INK, 18, 'center'); gauge(ctx, v, 0, 300, 50); };
  const r5 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); bakery(ctx, true); txt(ctx, 'Z = 30x + 30y', 520, 250, INK, 18, 'center'); gauge(ctx, v, 0, 300, 50); };
  const r6 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); diet(ctx, true, false); txt(ctx, 'C = 5x + 4y', 560, 160, INK, 18, 'center'); gauge(ctx, v, 0, 50, 10); };
  const r7 = ctx => { panel(ctx, 30, 120, 470, 376); diet(ctx, false, true); };
  const r8 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376); axes(ctx); lim(ctx, 1, 1, 3, BLU, 'x + y = 3', 0.1); lim(ctx, 1, 1, 5, RED, 'x + y = 5', 0.1);
    const x = 4.5 + 3.5 * Math.sin(t * 0.37), y = 4.5 + 3.5 * Math.sin(t * 0.53 + 1); circ(ctx, X(x), Y(y), 8, ORG, '#fff', 2); };

  /* ================= H229 · Linear programming ================= */
  G('m-pre')('H229', 'm12lp', '🧁', 'Bakery Profit Planner', 'Linear Programming: Constraints, Feasible Region & Corner-Point Method',
    'A <b>linear programming</b> problem asks for the largest or smallest value of a linear <b>objective</b>, such as profit Z = px + qy. The variables must obey linear <b>constraints</b>: inequalities such as 2x + y ≤ 12, x ≥ 0 and y ≥ 0. Each constraint is a half-plane on the graph, bounded by the straight line you get by changing ≤ or ≥ into =. The points that obey every constraint at once form the <b>feasible region</b>. If the region is bounded, the best value is always at a <b>corner point</b>, so you find the corners by solving pairs of boundary equations and test the objective at each one. If two corners tie, every point on the edge between them is also best. An unbounded region may have no maximum or no minimum, and if the constraints contradict each other the region is empty and there is no solution.',
    'maximise or minimise Z = px + qy      subject to ax + by ≤ c (or ≥ c), x ≥ 0, y ≥ 0      corner-point method: evaluate Z at every vertex of the feasible region',
    'Turn each sentence into an inequality. Draw the boundary lines, shade where every inequality holds, find the corners by solving two equations at a time, and test Z at each corner.',
    'Plan a snack stall: pick two items, write a limit on money and one on time, and a profit for each item. Draw the feasible region on squared paper and find the best mix with the corner-point method.',
    [ chp('Write the constraint', 'A cake batch needs <b>2 kg</b> of flour and a pie batch needs <b>1 kg</b>. There are <b>12 kg</b> of flour. With x cake batches and y pie batches, which inequality is right?', ['x + 2y ≤ 12', 'x + y ≤ 12', '2x + y ≤ 12', '2x + y ≥ 12'], 3,
        'Flour used = 2x + 1y, and it cannot be more than the 12 kg there is: 2x + y ≤ 12.', r1),
      pic('Corner point', 'The oven allows <b>x + y ≤ 8</b> and the flour allows <b>2x + y ≤ 12</b>. At the corner where the two boundary lines meet, what is x?', 4, [0, 8, 1, 'x at the corner'],
        'Subtract the equations: (2x + y) − (x + y) = 12 − 8, so x = 4, and then y = 8 − 4 = 4. The corner is (4, 4).', r2),
      chp('Where is the best?', 'In a bounded feasible region, where does a linear objective such as <b>Z = 30x + 20y</b> reach its largest value?', ['At the centre of the region', 'At a corner point', 'Anywhere on the x-axis', 'Where x and y are equal'], 2,
        'The lines Z = constant are parallel. Moving them in the direction that raises Z, the last point of the region they touch is a corner (or a whole edge), so the best value is at a corner point.', r3),
      pic('Largest profit', 'Profit is <b>Z = 30x + 20y</b>. The corners of the feasible region are <b>(0, 0), (6, 0), (4, 4) and (0, 8)</b>. What is the largest profit?', 200, [0, 300, 10, 'largest profit'],
        'Z at the corners: 0, 30 × 6 = 180, 30 × 4 + 20 × 4 = 200, 20 × 8 = 160. The largest is 200, at (4, 4).', r4),
      pic('New prices', 'The profit changes to <b>Z = 30x + 30y</b> on the same region, with corners <b>(0, 0), (6, 0), (4, 4) and (0, 8)</b>. What is the largest profit now?', 240, [0, 300, 10, 'largest profit (new prices)'],
        'Z at the corners: 0, 180, 30 × 4 + 30 × 4 = 240 and 30 × 8 = 240. Two corners tie, so every point on the edge between (4, 4) and (0, 8) gives the maximum 240.', r5),
      pic('Cheapest diet', 'A diet uses x packs of food A and y packs of food B, with <b>x + 2y ≥ 8</b>, <b>3x + y ≥ 9</b>, x ≥ 0, y ≥ 0. The cost is <b>C = 5x + 4y</b>, and the corners are <b>(0, 9), (2, 3) and (8, 0)</b>. What is the lowest cost?', 22, [0, 50, 1, 'lowest cost'],
        'C at the corners: 5 × 0 + 4 × 9 = 36, 5 × 2 + 4 × 3 = 22, 5 × 8 + 4 × 0 = 40. The minimum is 22, at (2, 3).', r6),
      chp('No maximum', 'On the same diet region (<b>x + 2y ≥ 8</b>, <b>3x + y ≥ 9</b>, x ≥ 0, y ≥ 0), what happens if you try to <b>maximise</b> Z = x + y?', ['The maximum is at (2, 3)', 'The maximum is at (8, 0)', 'The maximum value is 9', 'There is no maximum'], 4,
        'The region is unbounded: x and y can grow as large as you like and still obey both constraints, so Z = x + y has no largest value. Only a minimum exists here.', r7),
      chp('Empty region', 'What is the feasible region for <b>x + y ≤ 3</b> and <b>x + y ≥ 5</b>, with x ≥ 0 and y ≥ 0?', ['It is a triangle', 'It is a single point', 'It is empty', 'It is an unbounded strip'], 3,
        'No point can have x + y at most 3 and at least 5 at the same time, so the feasible region is empty: the problem is infeasible and has no solution.', r8) ]);
})();
