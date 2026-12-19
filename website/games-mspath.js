/* ================= MIDDLE SCHOOL (grades 6–9) · Real world · AI & Robotics · Warehouse robots (syllabus topic H165) =================
   Small robots carry shelves across a warehouse floor marked out as a grid (columns 1–8, rows 1–6).
   Eight rounds: the shortest route with nothing in the way (across + up), why breadth-first search finds a shortest
   route, the shortest route round a wall of shelf racks (checked by the BFS below: 12 steps), trip time with a lift,
   battery hours = Wh ÷ W, a traffic rule for two robots heading for one square, fleet output = robots × rate,
   and robots needed = orders ÷ rate per robot.
   Animated: robot scanners turning, a breadth-first "ripple" spreading over the floor (only after the rounds it would
   give away), dashes flowing along a planned route, energy flowing from the battery, robots shuttling in their lanes,
   totes and order slips riding conveyors. Original drawings, no brands. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Warehouse Robots';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', FLOOR = '#eef1f7', GRIDL = '#cfd5e3';
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // fixed pseudo-random numbers
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const flow = (ctx, pts, col, lw, speed, dash = [10, 8]) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash(dash); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; ctx.lineCap = 'butt'; };
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // a word that shrinks to fit maxW (labels are translated and may be long)
  const fit = (ctx, s, x, y, maxW, col = INK, size = 15, align = 'left') => { const w = width(ctx, s, size); txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };

  /* ---- option boxes for the four-option rounds: picture on the left, options on the right ---- */
  const split2 = (ctx, s, size, maxW) => { const w = s.split(' '); if (w.length < 2) return null; let best = null;
    for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(width(ctx, a, size), width(ctx, b, size)); if (!best || m < best[2]) best = [a, b, m]; }
    return best; };
  const optText = (ctx, s, x, top, maxW, col) => { if (width(ctx, s, 19) <= maxW) { txt(ctx, s, x, top + 45, col, 19); return; }
    let size = 17, two = split2(ctx, s, size, maxW); while (two && two[2] > maxW && size > 12) { size--; two = split2(ctx, s, size, maxW); }
    if (!two) { const w = width(ctx, s, 19); txt(ctx, s, x, top + 45, col, Math.max(11, Math.floor(19 * maxW / w))); return; }
    txt(ctx, two[0], x, top + 33, col, size); txt(ctx, two[1], x, top + 33 + size + 4, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); optText(ctx, T(o), 572, y, 345, on ? '#fff' : INK); }); };
    return r; };

  /* ---- the warehouse floor: columns 1…8, rows 1…6 (row 1 at the bottom), squares of 50 px ---- */
  const COLS = 8, ROWS = 6, S = 50, X0 = 60, YB = 455;
  const cx = c => X0 + (c - 0.5) * S, cy = r => YB - (r - 0.5) * S;
  const START = [1, 1], GOAL = [6, 4];
  const RACKS = [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5]];          // the wall of shelf racks in rounds 3 and 4
  const key = (c, r) => c + ',' + r;
  // breadth-first search from the start: every open square gets its number of steps (used for the ripple in round 4)
  const bfs = walls => { const block = new Set(walls.map(([c, r]) => key(c, r))), d = {}, q = [START]; d[key(...START)] = 0;
    while (q.length) { const [c, r] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const nc = c + dc, nr = r + dr, k = key(nc, nr);
      if (nc < 1 || nr < 1 || nc > COLS || nr > ROWS || block.has(k) || k in d) return; d[k] = d[key(c, r)] + 1; q.push([nc, nr]); }); }
    return d; };
  const DIST = bfs(RACKS), DMAX = Math.max(...Object.values(DIST));
  // one shortest route round the racks: up the left side, along the top row, down to the shelf
  const ROUTE = [[1, 1], [1, 6], [6, 6], [6, 4]];
  window.MSPATH_CHECK = { bfs, RACKS, START, GOAL, ROUTE, COLS, ROWS };   // read by the test scripts only

  const floor = (ctx, racks = []) => { ctx.fillStyle = FLOOR; ctx.fillRect(X0, YB - ROWS * S, COLS * S, ROWS * S);
    ctx.strokeStyle = GRIDL; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let c = 0; c <= COLS; c++) { ctx.moveTo(X0 + c * S, YB); ctx.lineTo(X0 + c * S, YB - ROWS * S); }
    for (let r = 0; r <= ROWS; r++) { ctx.moveTo(X0, YB - r * S); ctx.lineTo(X0 + COLS * S, YB - r * S); } ctx.stroke();
    ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 3; ctx.strokeRect(X0, YB - ROWS * S, COLS * S, ROWS * S);
    for (let c = 1; c <= COLS; c++) txt(ctx, String(c), cx(c), YB + 20, SOFT, 14, 'center');
    for (let r = 1; r <= ROWS; r++) txt(ctx, String(r), X0 - 14, cy(r) + 5, SOFT, 14, 'center');
    racks.forEach(([c, r]) => rack(ctx, cx(c), cy(r))); };
  // a shelf rack seen from above: a dark frame with boxes on it
  const BOXC = ['#d9a066', '#c98d52', '#e0b37a'];
  const rack = (ctx, x, y) => { ctx.fillStyle = '#6b7184'; U.rr(ctx, x - 23, y - 23, 46, 46, 5); ctx.fill();
    for (let i = 0; i < 4; i++) { const bx = x - 19 + (i % 2) * 20, by = y - 19 + Math.floor(i / 2) * 20; ctx.fillStyle = BOXC[(i + Math.round(x + y)) % 3]; U.rr(ctx, bx, by, 18, 18, 3); ctx.fill(); line(ctx, bx + 3, by + 9, bx + 15, by + 9, 'rgba(0,0,0,.18)', 1.5); } };
  // the shelf the robot must fetch: a blue frame on four legs, with coloured totes
  const TOTES = ['#e86a6a', '#5fa8e0', '#f2c14e', '#7dc27a'];
  const shelf = (ctx, x, y, s = 1, lift = 0) => { ctx.save(); ctx.translate(x, y - lift); ctx.scale(s, s);
    if (lift > 0) { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-20, -20 + lift / s, 40, 40); }
    ctx.fillStyle = '#d6e6fb'; U.rr(ctx, -20, -20, 40, 40, 5); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 3.5; ctx.stroke();
    [[-20, -20], [20, -20], [-20, 20], [20, 20]].forEach(([a, b]) => { ctx.fillStyle = BLU; ctx.fillRect(a - 3, b - 3, 6, 6); });
    TOTES.forEach((c, i) => { ctx.fillStyle = c; U.rr(ctx, -15 + (i % 2) * 16, -15 + Math.floor(i / 2) * 16, 14, 14, 3); ctx.fill(); }); ctx.restore(); };
  // a robot seen from above: an orange body, two wheels, a scanner that turns and a status light that glows softly
  const robot = (ctx, x, y, s = 1, face = 0, ph = 0, body = ORG) => { const t = now(); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(face);
    ctx.fillStyle = '#3f4456'; U.rr(ctx, -17, -21, 34, 6, 3); ctx.fill(); U.rr(ctx, -17, 15, 34, 6, 3); ctx.fill();
    ctx.fillStyle = body; U.rr(ctx, -17, -17, 34, 34, 8); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffd9a8'; ctx.beginPath(); ctx.moveTo(17, -6); ctx.lineTo(11, 0); ctx.lineTo(17, 6); ctx.closePath(); ctx.fill();   // front marker
    circ(ctx, 0, 0, 8, '#2f3445'); const a = t * 2.2 + ph; line(ctx, 0, 0, 7 * Math.cos(a), 7 * Math.sin(a), '#9fe3ff', 2);
    ctx.fillStyle = 'rgba(159,227,255,' + (0.12 + 0.1 * Math.sin(t * 2.2 + ph)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 15, a - 0.35, a + 0.35); ctx.closePath(); ctx.fill();
    circ(ctx, -10, -10, 2.6, 'rgba(76,200,110,' + (0.6 + 0.4 * Math.sin(t * 1.6 + ph)).toFixed(3) + ')'); ctx.restore(); };
  // a small robot for the fleet pictures
  const mini = (ctx, x, y, s, ph, tote) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#3f4456'; ctx.fillRect(-10, -12, 20, 3); ctx.fillRect(-10, 9, 20, 3);
    ctx.fillStyle = ORG; U.rr(ctx, -10, -10, 20, 20, 5); ctx.fill(); if (tote) { ctx.fillStyle = tote; U.rr(ctx, -6, -6, 12, 12, 2); ctx.fill(); } else circ(ctx, 0, 0, 4, '#2f3445'); ctx.restore(); };
  // legend line above the floor (y ≈ 132): icons with translated words
  const legend = (ctx, items) => { let x = X0; items.forEach(([draw, k]) => { draw(x + 12, 132); const s = T(k); fit(ctx, s, x + 30, 138, 110, SOFT, 15); x += 30 + Math.min(110, width(ctx, s, 15)) + 22; }); };
  const L_ROBOT = ctx => [x => robot(ctx, x, 132, 0.5), 'robot'], L_SHELF = ctx => [x => shelf(ctx, x, 132, 0.5), 'shelf'], L_RACK = ctx => [x => { ctx.save(); ctx.translate(x, 132); ctx.scale(0.5, 0.5); rack(ctx, 0, 0); ctx.restore(); }, 'shelf rack'];
  // the start robot and the goal shelf on the floor
  const ends = ctx => { shelf(ctx, cx(GOAL[0]), cy(GOAL[1])); robot(ctx, cx(START[0]), cy(START[1]), 1, -Math.PI / 2); };
  // a meter of step squares for the route rounds: one square per step set on the slider (rows of 10, as many squares as the slider's top)
  const steps = (ctx, v, max) => { const n = Math.max(0, v);
    for (let i = 0; i < max; i++) { const x = 532 + (i % 10) * 31, y = 322 + Math.floor(i / 10) * 34, f = Math.max(0, Math.min(1, n - i));
      ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 1.5; U.rr(ctx, x, y, 25, 25, 5); ctx.stroke();
      if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,' + (0.25 + 0.55 * f).toFixed(2) + ')'; U.rr(ctx, x, y, 25 * f, 25, 5); ctx.fill(); } } };
  // the start and goal squares, written with icons
  const where = ctx => { robot(ctx, 548, 240, 0.7, -Math.PI / 2); txt(ctx, '(1, 1)', 572, 247, INK, 20); shelf(ctx, 548, 286, 0.7); txt(ctx, '(6, 4)', 572, 293, INK, 20); };

  /* ---- round pictures ---- */
  // R1: an empty floor; the scanners turn, nothing moves towards the shelf
  const r1 = (ctx, v) => { floor(ctx); ends(ctx); legend(ctx, [L_ROBOT(ctx), L_SHELF(ctx)]); where(ctx); steps(ctx, v, 20); txt(ctx, '↑ ↓ ← →', 690, 272, SOFT, 22); };
  // R2: the same floor with a question mark over the unknown route; only the scanner turns
  const r2 = ctx => { floor(ctx); ends(ctx); legend(ctx, [L_ROBOT(ctx), L_SHELF(ctx)]);
    const t = now(); ctx.setLineDash([4, 6]); ctx.strokeStyle = '#b7aee0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx(1) + 22, cy(1) - 10);
    ctx.quadraticCurveTo(cx(4), cy(4) + 30, cx(6) - 24, cy(4) + 8); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, '?', cx(3.6), cy(2.8) + 4 * Math.sin(t * 1.2), VIO, 40, 'center'); };
  // R3: the wall of racks; the scanners turn, nothing searches yet
  const r3 = (ctx, v) => { floor(ctx, RACKS); ends(ctx); legend(ctx, [L_ROBOT(ctx), L_SHELF(ctx), L_RACK(ctx)]); where(ctx); steps(ctx, v, 30); };
  // R4: the ripple of the breadth-first search spreads from the start square, and dashes flow along a shortest route
  const r4 = (ctx, v) => { const t = now(); floor(ctx, RACKS); const per = DMAX * 0.4 + 2.5, ph = (t % per) / 0.4;
    Object.keys(DIST).forEach(k => { const [c, r] = k.split(',').map(Number), d = DIST[k], a = Math.max(0, 1 - Math.abs(ph - d) / 1.5);
      ctx.fillStyle = 'rgba(123,92,255,' + (0.08 + 0.22 * a).toFixed(3) + ')'; ctx.fillRect(cx(c) - S / 2 + 2, cy(r) - S / 2 + 2, S - 4, S - 4); });
    const pts = ROUTE.map(([c, r]) => [cx(c), cy(r)]); flow(ctx, pts, 'rgba(123,92,255,.75)', 5, 24);
    ends(ctx); legend(ctx, [L_ROBOT(ctx), L_SHELF(ctx), L_RACK(ctx)]);
    ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(530, 220, 20, 20); txt(ctx, '= 1 m', 558, 236, VIO, 19); txt(ctx, 'v = 2 m/s', 530, 266, VIO, 19); txt(ctx, '↑ 3 s', 530, 296, VIO, 19);
    // a stopwatch: the shaded part is the time set on the slider (one turn = 20 s)
    const x = 800, y = 375, R = 88, a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(20, v)) / 20 * TAU;
    ctx.fillStyle = DARK; U.rr(ctx, x - 10, y - R - 16, 20, 12, 3); ctx.fill(); circ(ctx, x, y, R, '#fff', DARK, 4);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 5, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 20; k++) { const a = a0 + k / 20 * TAU, l = k % 5 ? 7 : 13; line(ctx, x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 5, 10, 15].forEach(k => { const a = a0 + k / 20 * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 16) * Math.cos(a1), y + (R - 16) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 's', x, y + R + 24, SOFT, 15, 'center'); };
  // R5: the robot on its charging dock; energy flows from the battery to the wheels at a steady rate
  const r5 = (ctx, v) => { const t = now();
    // charging dock on the wall
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(40, 150, 430, 10); ctx.fillStyle = DARK; U.rr(ctx, 60, 160, 90, 40, 6); ctx.fill(); ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.moveTo(108, 166); ctx.lineTo(96, 182); ctx.lineTo(106, 182); ctx.lineTo(100, 196); ctx.lineTo(116, 178); ctx.lineTo(106, 178); ctx.closePath(); ctx.fill();
    fit(ctx, T('charging dock'), 160, 188, 150, SOFT, 15);
    // the robot, drawn large, with its battery opened up
    const bx = 260, by = 330; ctx.save(); ctx.translate(bx, by); ctx.fillStyle = '#3f4456'; U.rr(ctx, -150, -125, 300, 22, 8); ctx.fill(); U.rr(ctx, -150, 103, 300, 22, 8); ctx.fill();
    ctx.fillStyle = ORG; U.rr(ctx, -150, -108, 300, 216, 26); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    // battery: full, it does not drain here
    ctx.fillStyle = '#fff'; U.rr(ctx, 140, 255, 150, 80, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = DARK; ctx.fillRect(290, 280, 10, 30);
    for (let k = 0; k < 5; k++) { ctx.fillStyle = GRN; U.rr(ctx, 148 + k * 28, 263, 22, 64, 4); ctx.fill(); }
    txt(ctx, '500 Wh', 215, 362, INK, 20, 'center');
    // motor at the wheel, and energy dots flowing along the wire from the battery to it
    circ(ctx, 360, 300, 26, '#c9cfdc', DARK, 3); for (let k = 0; k < 4; k++) { const a = t * 3 + k * TAU / 4; line(ctx, 360, 300, 360 + 20 * Math.cos(a), 300 + 20 * Math.sin(a), DARK, 3); }
    txt(ctx, '50 W', 360, 352, INK, 20, 'center');
    const wire = [[300, 295], [334, 295]]; line(ctx, 300, 295, 334, 295, '#3f4456', 4);
    for (let k = 0; k < 3; k++) { const p = (t * 0.8 + k / 3) % 1; dot(ctx, 300 + 34 * p, 295, '#f2c14e', 4); }
    // the wheel turning with the motor
    [[160, 214], [360, 214], [160, 446], [360, 446]].forEach(([x, y]) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#2f3445'; U.rr(ctx, -34, -10, 68, 20, 6); ctx.fill();
      for (let k = 0; k < 4; k++) { const q = ((t * 1.2 + k / 4) % 1) * 68 - 34; line(ctx, q, -8, q, 8, '#6b7184', 2); } ctx.restore(); });
    // a 24-hour dial: the shaded part is the time set on the slider
    const x = 800, y = 360, R = 92, a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(24, v)) / 24 * TAU;
    circ(ctx, x, y, R, '#fff', DARK, 4); ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 5, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 24; k++) { const a = a0 + k / 24 * TAU, l = k % 6 ? 7 : 13; line(ctx, x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 6, 12, 18].forEach(k => { const a = a0 + k / 24 * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 16) * Math.cos(a1), y + (R - 16) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'h', x, y + R + 24, SOFT, 15, 'center'); };
  // R6: two robots each plan to drive onto the same square; dashes flow along both plans, the robots only wait in place
  const r6 = ctx => { const t = now(); floor(ctx, [[2, 5], [3, 5], [6, 2], [7, 2]]);
    const X = [4, 3], gx = cx(X[0]), gy = cy(X[1]);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.strokeRect(gx - S / 2 + 3, gy - S / 2 + 3, S - 6, S - 6); ctx.setLineDash([]);
    txt(ctx, '?', gx, gy + 12, VIO, 32, 'center');
    flow(ctx, [[cx(2) + 20, cy(3)], [gx - 26, gy]], 'rgba(232,106,106,.8)', 5, 22); arrow(ctx, gx - 40, gy, gx - 26, gy, 'rgba(232,106,106,.9)', 4);
    flow(ctx, [[cx(4), cy(1) - 20], [gx, gy + 26]], 'rgba(95,168,224,.85)', 5, 22); arrow(ctx, gx, gy + 40, gx, gy + 26, 'rgba(95,168,224,.95)', 4);
    robot(ctx, cx(2), cy(3) + 1.5 * Math.sin(t * 1.4), 1, 0, 0, '#e86a6a'); robot(ctx, cx(4) + 1.5 * Math.sin(t * 1.4 + 1.5), cy(1), 1, -Math.PI / 2, 2, '#5fa8e0');
    shelf(ctx, cx(7), cy(5)); shelf(ctx, cx(4), cy(6)); legend(ctx, [L_ROBOT(ctx), L_SHELF(ctx), L_RACK(ctx)]); };
  // R7: 30 robots shuttle in their lanes; totes ride a conveyor into the packing station
  const LANES = Array.from({ length: 30 }, (_, i) => [i % 6, Math.floor(i / 6), seed(i + 3), seed(i + 41)]);
  const conveyor = (ctx, x0, x1, y, speed, items) => { const t = now(); ctx.fillStyle = '#c9cfdc'; ctx.fillRect(x0, y - 14, x1 - x0, 28); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x0, y - 14, x1 - x0, 28);
    for (let x = x0 + ((t * speed) % 20); x < x1; x += 20) line(ctx, x, y - 12, x, y + 12, '#aab0c0', 1.5);
    const gap = (x1 - x0) / items.length; items.forEach((c, i) => { const x = x0 + ((i * gap + t * speed) % (x1 - x0)); ctx.fillStyle = c; U.rr(ctx, x - 9, y - 9, 18, 18, 3); ctx.fill(); }); };
  const r7 = (ctx, v) => { const t = now(); ctx.fillStyle = FLOOR; ctx.fillRect(40, 150, 440, 260); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2; ctx.strokeRect(40, 150, 440, 260);
    LANES.forEach(([c, r, a, b], i) => { const y = 180 + r * 50; if (c === 0) line(ctx, 60, y, 460, y, GRIDL, 2);
      const x = 85 + c * 70 + 16 * Math.sin(t * (0.6 + 0.5 * a) + b * TAU); mini(ctx, x, y, 1, i, TOTES[i % 4]); });
    conveyor(ctx, 40, 400, 450, 30, TOTES.concat(TOTES, TOTES));
    ctx.fillStyle = '#7b6aa8'; U.rr(ctx, 400, 420, 80, 60, 8); ctx.fill(); fit(ctx, T('packing station'), 440, 500, 160, SOFT, 14, 'center');
    mini(ctx, 545, 238, 1.1, 0, TOTES[0]); txt(ctx, '× 30', 568, 245, INK, 20); txt(ctx, '20 / h', 650, 245, INK, 20);
    ctx.fillStyle = '#e86a6a'; U.rr(ctx, 628, 230, 16, 16, 3); ctx.fill();
    // a bar for the totes per hour set on the slider (scale 0 … 1000, a tick every 100)
    const x0 = 532, x1 = 912, y = 340, f = Math.max(0, Math.min(1, v / 1000)); ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 40, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.45)'; U.rr(ctx, x0, y, Math.max(12, (x1 - x0) * f), 40, 10); ctx.fill(); }
    for (let k = 1; k < 10; k++) { const x = x0 + (x1 - x0) * k / 10; line(ctx, x, y + 40, x, y + 48, DARK, 2); }
    txt(ctx, '0', x0, y + 68, SOFT, 15, 'center'); txt(ctx, '1000', x1, y + 68, SOFT, 15, 'center');
    for (let k = 0; k < Math.min(40, Math.round(f * 40)); k++) { ctx.fillStyle = TOTES[k % 4]; U.rr(ctx, x0 + 4 + k * 9.4, y + 92 - 0 * k, 8, 8, 2); ctx.fill(); } };
  // R8: order slips ride in on a conveyor; the dock shows as many robots as set on the slider
  const r8 = (ctx, v) => { const t = now();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 50, 160, 120, 90, 10); ctx.fill(); ctx.fillStyle = '#9fe3ff'; U.rr(ctx, 60, 170, 100, 70, 6); ctx.fill();
    for (let k = 0; k < 4; k++) { const y = 180 + k * 15; ctx.fillStyle = '#2f3445'; ctx.fillRect(68, y, 30 + ((k * 23) % 50), 6); }
    fit(ctx, T('new orders'), 110, 274, 150, SOFT, 15, 'center');
    txt(ctx, '900 / h', 200, 212, INK, 22); mini(ctx, 212, 250, 1, 0, null); txt(ctx, '20 / h', 232, 257, INK, 20);
    // order slips on the belt, moving at a steady rate
    const belt = [[110, 300], [110, 340], [470, 340]]; ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 26; ctx.lineJoin = 'round'; ctx.beginPath(); belt.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    const len = 40 + 360; for (let k = 0; k < 8; k++) { const d = (k * len / 8 + t * 40) % len, [x, y] = d < 40 ? [110, 300 + d] : [110 + (d - 40), 340];
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 8, y - 10, 16, 20); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(x - 8, y - 10, 16, 20); line(ctx, x - 4, y - 4, x + 4, y - 4, SOFT, 1.5); line(ctx, x - 4, y + 2, x + 4, y + 2, SOFT, 1.5); }
    // a row of shelves the robots will fetch
    for (let k = 0; k < 6; k++) shelf(ctx, 90 + k * 68, 420, 0.8);
    // the robot dock: one robot per slider unit, 10 to a row (100 places)
    ctx.fillStyle = FLOOR; U.rr(ctx, 520, 205, 410, 298, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    const n = Math.max(0, Math.min(100, v)), full = Math.floor(n + 1e-6);
    for (let i = 0; i < 100; i++) { const x = 542 + (i % 10) * 40, y = 224 + Math.floor(i / 10) * 29;
      if (i < full) mini(ctx, x, y, 0.8, i, null); else { ctx.strokeStyle = '#d5d9e4'; ctx.lineWidth = 1; ctx.strokeRect(x - 8, y - 8, 16, 16); } } };

  /* ================= H165 · Warehouse robots ================= */
  G('w-ai')('H165', 'mspath', '📦', 'Warehouse Robots', 'Shortest Routes on a Grid: Breadth-First Search',
    'Many warehouses use small robots that carry shelves of goods to the people who pack orders. The floor is marked out like a grid, and a robot moves one square at a time: up, down, left or right. With nothing in the way, the shortest route is the number of squares across plus the number of squares up or down. Time, energy and fleet size follow simple rules: <b>time = distance ÷ speed</b>, <b>hours = Wh ÷ W</b> and <b>fleet output = robots × rate</b>. When racks block the way, a computer uses <b>breadth-first search</b>: it marks every square 1 step from the start, then every square 2 steps away, and so on, like ripples spreading on a pond. The first time the ripple reaches the goal gives a <b>shortest route</b>. Many robots share one floor, so each square is <b>reserved</b> by one robot at a time and the others wait, like cars at a traffic signal.',
    'steps (nothing in the way) = squares across + squares up or down      time = distance ÷ speed + lift time      hours = Wh ÷ W      fleet output = robots × rate      robots = orders ÷ rate per robot',
    'Count the squares across and the squares up separately, then add. For time, divide distance by speed. For battery hours, divide watt-hours by watts.',
    'Draw a 6 × 6 grid on paper and shade a few squares as walls. Write 0 in the start square, 1 in each open square next to it, 2 in each open square next to those, and so on. The number that lands on your goal is the length of a shortest route.',
    [ pic('Straight to the shelf', 'A warehouse robot stands on square <b>(1, 1)</b>. Its shelf is on square <b>(6, 4)</b>. The robot moves one square at a time, only <b>up, down, left or right</b>, and nothing is in the way. Set the fewest steps it needs.', 8, [0, 20, 1, 'route length (steps)'],
        'It must go 6 − 1 = 5 squares across and 4 − 1 = 3 squares up. Each step does only one of these, so the shortest route is 5 + 3 = 8 steps.', r1),
      chp('Search ring by ring', 'A computer plans the robot\'s route with <b>breadth-first search</b>. This search always finds a <b>shortest</b> route, even when racks are in the way. How does it search?', ['It always heads straight toward the shelf', 'It tries random moves and keeps the best', 'Ring by ring: 1 step away, then 2, then 3…', 'It keeps one side on a wall and follows it'], 3,
        'It marks every square 1 step from the start, then every square 2 steps away, and so on. When it first reaches the shelf, all shorter distances have already been checked, so that route is a shortest one. Heading straight can get stuck behind a wall, and random moves or wall-following can give long routes.', r2),
      pic('A wall of racks', 'The floor has columns <b>1 to 8</b> and rows <b>1 to 6</b>. Now shelf racks block squares <b>(4, 1)</b> to <b>(4, 5)</b>. The robot still starts at <b>(1, 1)</b> and goes to <b>(6, 4)</b>, moving up, down, left or right. Set the length of the shortest route.', 12, [0, 30, 1, 'route length (steps)'],
        'The racks block column 4 everywhere except row 6. The robot goes up 5 squares to row 6, across 5 squares to column 6, then down 2 squares to row 4: 5 + 5 + 2 = 12 steps. A breadth-first search of the floor finds no shorter route.', r3),
      pic('Trip time', 'Each square is <b>1 m</b> wide, so the 12-step route is <b>12 m</b> long. The robot drives at <b>2 m/s</b>, then takes <b>3 s</b> to lift the shelf. Set the total time in seconds.', 9, [0, 20, 0.5, 'trip time (s)'],
        'Driving time = distance ÷ speed = 12 ÷ 2 = 6 s. Then add the lift: 6 + 3 = 9 s.', r4),
      pic('Battery life', 'The robot\'s battery stores <b>500 Wh</b> (watt-hours) of energy. While it works, the robot uses <b>50 W</b> of power. How many hours can it work before it must charge?', 10, [0, 24, 0.5, 'run time (h)'],
        'Hours = energy ÷ power = 500 Wh ÷ 50 W = 10 hours. A robot that used 100 W would last only 5 hours.', r5),
      chp('Who goes first?', 'Two robots plan to drive onto the <b>same square</b> at the same moment. What does a good traffic rule in the warehouse make them do?', ['Both speed up to get there first', 'One reserves the square; the other waits', 'Both stop until a worker comes', 'Both turn away at the same moment'], 2,
        'The control computer lets only one robot reserve a square at a time. The other robot waits a moment and then goes, like cars at a traffic signal. Speeding up or turning at the same moment could cause a crash, and calling a worker every time would stop the warehouse.', r6),
      pic('Fleet output', 'A warehouse runs <b>30</b> robots. Each robot brings <b>20</b> totes (boxes of goods) to the packing station every hour. How many totes per hour does the whole fleet bring?', 600, [0, 1000, 10, 'totes per hour'],
        'Fleet output = robots × rate = 30 × 20 = 600 totes per hour.', r7),
      pic('Busy season', 'In a busy season <b>900</b> orders arrive every hour. One robot can handle <b>20</b> orders per hour. How many robots are needed?', 45, [0, 100, 1, 'robots needed'],
        'Robots = orders ÷ rate per robot = 900 ÷ 20 = 45 robots. Check: 45 × 20 = 900 orders per hour.', r8) ]);
})();
