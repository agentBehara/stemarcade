/* ================= HIGH SCHOOL · Real world · AI & Robotics · Reinforcement learning (syllabus topic H169) =================
   A small robot learns its way through a simulated grid maze by trial, reward and penalty. Original drawings, no brands.
   Eight rounds: what reinforcement learning learns from, the return of one episode (+10 at the goal, −1 a step),
   a discounted reward γⁿ × R, one Q-value update Q ← Q + α(target − Q), the expected random moves of an ε-greedy rule,
   why a learner explores at all, a reward that gets "hacked", and simulator practice time = episodes ÷ rate.
   Motion comes from each round's given data (the robot driving its episode, a spinner turning at a steady speed,
   simulated episodes looping, the robot circling the bonus star as the mission describes); the student's value only
   sets a bar, a marker or a count of shaded cells, in neutral colours, and nothing marks the right value.
   The "why explore" round (R6) shows only the known route and the unvisited squares, never a better route. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Robot Learns by Reward';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a4f63', FLOOR = '#eef1f7', GRIDL = '#cfd5e3', TEAL = '#2fa79a', WALL = '#6b7184', FOG = '#c9ced9';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dashes flowing along a polyline (a planned or known route)
  const flow = (ctx, pts, col, lw, speed, dash = [10, 8]) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash(dash); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; ctx.lineCap = 'butt'; };
  // a point a fraction k (0…1) of the way along a polyline, by length
  const along = (pts, k) => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let d = clamp(k, 0, 1) * L, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const f = seg[i] ? d / seg[i] : 0;
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0])]; };
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };

  /* ---- option boxes for the four-option rounds: picture on the left (x < 500), options on the right ---- */
  const split2 = (ctx, s, size) => { const w = s.split(' '); if (w.length < 2) return null; let best = null;
    for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(width(ctx, a, size), width(ctx, b, size)); if (!best || m < best[2]) best = [a, b, m]; }
    return best; };
  const optText = (ctx, s, x, top, maxW, col) => { if (width(ctx, s, 19) <= maxW) { txt(ctx, s, x, top + 45, col, 19); return; }
    let size = 17, two = split2(ctx, s, size); while (two && two[2] > maxW && size > 12) { size--; two = split2(ctx, s, size); }
    if (!two) { const w = width(ctx, s, 19); txt(ctx, s, x, top + 45, col, Math.max(11, Math.floor(19 * maxW / w))); return; }
    txt(ctx, two[0], x, top + 33, col, size); txt(ctx, two[1], x, top + 33 + size + 4, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); optText(ctx, T(o), 572, y, 345, on ? '#fff' : INK); }); };
    return r; };

  /* ---- the simulated maze: a grid of squares (column c = 1… from the left, row r = 1… from the bottom) ---- */
  const grid = (X0, YB, S, cols, rows) => ({ X0, YB, S, cols, rows, x:c => X0 + (c - 0.5) * S, y:r => YB - (r - 0.5) * S });
  const key = (c, r) => c + ',' + r;
  // a wall block: a dark square with brick lines
  const block = (ctx, x, y, S) => { ctx.fillStyle = WALL; U.rr(ctx, x - S / 2 + 2, y - S / 2 + 2, S - 4, S - 4, 5); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let k = 1; k < 3; k++) { const yy = y - S / 2 + 2 + k * (S - 4) / 3; ctx.moveTo(x - S / 2 + 4, yy); ctx.lineTo(x + S / 2 - 4, yy); }
    ctx.moveTo(x, y - S / 2 + 4); ctx.lineTo(x, y - S / 2 + 2 + (S - 4) / 3); ctx.moveTo(x - S / 4, y - S / 2 + 2 + (S - 4) / 3); ctx.lineTo(x - S / 4, y + S / 2 - 2 - (S - 4) / 3);
    ctx.moveTo(x + S / 4, y - S / 2 + 2 + (S - 4) / 3); ctx.lineTo(x + S / 4, y + S / 2 - 2 - (S - 4) / 3); ctx.moveTo(x, y + S / 2 - 2 - (S - 4) / 3); ctx.lineTo(x, y + S / 2 - 4); ctx.stroke(); };
  // an unvisited square: grey cover with a faint question mark drifting slowly
  const fogCell = (ctx, x, y, S, i) => { ctx.fillStyle = FOG; ctx.fillRect(x - S / 2 + 1, y - S / 2 + 1, S - 2, S - 2);
    const t = now(); txt(ctx, '?', x + 4 * Math.sin(t * 0.7 + i * 1.7), y + 8 + 3 * Math.cos(t * 0.6 + i * 2.3), 'rgba(90,96,118,.45)', 22, 'center'); };
  const maze = (ctx, M, walls = [], fog = null) => { const { X0, YB, S, cols, rows } = M;
    ctx.fillStyle = FLOOR; ctx.fillRect(X0, YB - rows * S, cols * S, rows * S);
    if (fog) { let i = 0; for (let c = 1; c <= cols; c++) for (let r = 1; r <= rows; r++) if (fog.has(key(c, r))) fogCell(ctx, M.x(c), M.y(r), S, i++); }
    ctx.strokeStyle = GRIDL; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let c = 0; c <= cols; c++) { ctx.moveTo(X0 + c * S, YB); ctx.lineTo(X0 + c * S, YB - rows * S); }
    for (let r = 0; r <= rows; r++) { ctx.moveTo(X0, YB - r * S); ctx.lineTo(X0 + cols * S, YB - r * S); } ctx.stroke();
    walls.forEach(([c, r]) => block(ctx, M.x(c), M.y(r), S));
    ctx.strokeStyle = '#8a90a3'; ctx.lineWidth = 3; ctx.strokeRect(X0, YB - rows * S, cols * S, rows * S); };
  // the robot seen from above: a teal body, two wheels, a front light bar and a little scanner that turns
  const robot = (ctx, x, y, s = 1, face = 0, ph = 0) => { const t = now(); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(face);
    ctx.fillStyle = '#3f4456'; U.rr(ctx, -15, -20, 30, 6, 3); ctx.fill(); U.rr(ctx, -15, 14, 30, 6, 3); ctx.fill();
    ctx.fillStyle = TEAL; U.rr(ctx, -16, -16, 32, 32, 10); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#d8fff8'; U.rr(ctx, 9, -9, 5, 18, 2); ctx.fill();
    circ(ctx, -2, 0, 7, '#24303f'); const a = t * 2 + ph; line(ctx, -2, 0, -2 + 6 * Math.cos(a), 6 * Math.sin(a), '#9fe3ff', 2);
    circ(ctx, -10, -10, 2.4, 'rgba(255,214,90,' + (0.6 + 0.4 * Math.sin(t * 1.5 + ph)).toFixed(3) + ')'); ctx.restore(); };
  // the goal: a chequered flag on a pole, the cloth waving gently
  const flag = (ctx, x, y, s = 1) => { const t = now(); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    line(ctx, -10, 20, -10, -22, DARK, 3); circ(ctx, -10, 21, 4, DARK);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const w = 2.2 * Math.sin(t * 2.4 - i * 0.9);
      ctx.fillStyle = (i + j) % 2 ? '#fff' : '#2f3445'; ctx.beginPath(); ctx.moveTo(-9 + i * 6, -22 + j * 6 + w); ctx.lineTo(-3 + i * 6, -22 + j * 6 + 2.2 * Math.sin(t * 2.4 - (i + 1) * 0.9));
      ctx.lineTo(-3 + i * 6, -16 + j * 6 + 2.2 * Math.sin(t * 2.4 - (i + 1) * 0.9)); ctx.lineTo(-9 + i * 6, -16 + j * 6 + w); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = '#2f3445'; ctx.lineWidth = 1; ctx.strokeRect(-9, -22, 24, 18); ctx.restore(); };
  // a reward chip: a coloured disc with a number on it (given data only)
  const chip = (ctx, x, y, s, col, R = 15, size = 14) => { circ(ctx, x, y, R, col, 'rgba(0,0,0,.2)', 1.5); txt(ctx, s, x, y + size * 0.36, '#fff', size, 'center'); };
  // a star (bonus) with a given opacity
  const star = (ctx, x, y, R, col, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.45 : R, q = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + r * Math.cos(q), y + r * Math.sin(q)); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); };
  // a horizontal number line for the slider value (scale a…b), with the student's value as a shaded bar from 0 and a marker
  const nline = (ctx, v, a, b, x0, x1, y, every, labelEvery) => { const X = n => x0 + (n - a) / (b - a) * (x1 - x0), vv = clamp(v, a, b), z = clamp(0, a, b);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.fillRect(Math.min(X(z), X(vv)), y - 14, Math.abs(X(vv) - X(z)), 14);
    line(ctx, x0, y, x1, y, DARK, 3);
    for (let n = a; n <= b + 1e-9; n += every) { const big = Math.abs(n / labelEvery - Math.round(n / labelEvery)) < 1e-9; line(ctx, X(n), y - (big ? 9 : 5), X(n), y + (big ? 9 : 5), DARK, big ? 2 : 1.2);
      if (big) txt(ctx, fmt(n), X(n), y + 30, SOFT, 14, 'center'); }
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(X(vv), y - 16); ctx.lineTo(X(vv) - 10, y - 34); ctx.lineTo(X(vv) + 10, y - 34); ctx.closePath(); ctx.fill(); };

  /* ---- the main maze (rounds 1–3): 7 × 5 squares; start (1, 1); goal (5, 3) ---- */
  const M = grid(50, 455, 56, 7, 5);
  const WALLS = [[2, 2], [3, 2], [4, 2], [4, 4], [4, 5], [6, 3], [6, 4], [2, 4]];
  const GOAL = [5, 3];
  const PATH6 = [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [5, 2], [5, 3]];     // the episode of round 2: 6 steps
  const P = cells => cells.map(([c, r]) => [M.x(c), M.y(r)]);
  // a robot driving cell by cell along a list of cells, one step every `dt` seconds, pausing `hold` seconds at the end
  const drive = (ctx, G2, cells, dt, hold, s = 1) => { const n = cells.length - 1, per = n * dt + hold, t = now() % per, k = Math.min(n, t / dt), i = Math.min(n - 1, Math.floor(k)), f = k - i;
    const [c0, r0] = cells[i], [c1, r1] = cells[i + 1], e = f * f * (3 - 2 * f), c = c0 + (c1 - c0) * e, r = r0 + (r1 - r0) * e;
    robot(ctx, G2.x(c), G2.y(r), s, Math.atan2(-(r1 - r0), c1 - c0)); };

  // R1: the robot tries moves on its own: forward, a bump against a wall, back, up the side (no numbers, no rewards shown)
  const TRY = [[1, 1], [2, 1], [3, 1], [3, 1.3], [3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [1.3, 3], [1, 3], [1, 2], [1, 1]];
  const r1 = ctx => { const t = now(); maze(ctx, M, WALLS); flag(ctx, M.x(GOAL[0]) + 3, M.y(GOAL[1]) + 2);
    drive(ctx, M, TRY, 0.8, 0.8); const per = (TRY.length - 1) * 0.8 + 0.8, k = Math.min(TRY.length - 1, (t % per) / 0.8), i = Math.min(TRY.length - 2, Math.floor(k)), f = k - i, e = f * f * (3 - 2 * f);
    const c = TRY[i][0] + (TRY[i + 1][0] - TRY[i][0]) * e, r = TRY[i][1] + (TRY[i + 1][1] - TRY[i][1]) * e;
    txt(ctx, '?', M.x(c), M.y(r) - 30 + 3 * Math.sin(t * 1.6), VIO, 24, 'center'); };

  // R2: the episode: the robot drives the 6-step route; each step square carries a −1 tag; the goal carries +10.
  // Right: a number line −10 … 20 with the student's total.
  const r2 = (ctx, v) => { maze(ctx, M, WALLS); flow(ctx, P(PATH6), 'rgba(123,92,255,.55)', 4, 20);
    PATH6.slice(1).forEach(([c, r]) => chip(ctx, M.x(c) + 16, M.y(r) + 16, '−1', '#d9605a', 11, 11));
    flag(ctx, M.x(GOAL[0]) - 4, M.y(GOAL[1]) + 4); chip(ctx, M.x(GOAL[0]) + 16, M.y(GOAL[1]) - 16, '+10', '#3a9a5b', 15, 13);
    drive(ctx, M, PATH6, 0.75, 1.5, 0.85);
    // legend: the two kinds of reward
    chip(ctx, 560, 248, '+10', '#3a9a5b', 17, 14); flag(ctx, 604, 254, 0.9); chip(ctx, 700, 248, '−1', '#d9605a', 14, 13); robot(ctx, 742, 248, 0.6);
    arrow(ctx, 760, 248, 790, 248, SOFT, 2);
    nline(ctx, v, -10, 20, 548, 908, 372, 1, 5); };

  // R3: two steps from the goal; a soft ring carries the goal's reward back along the route at a steady pace.
  // Right: bars on a 0 … 10 scale: the goal's reward (given) and the value now (student's slider).
  const r3 = (ctx, v) => { const t = now(); maze(ctx, M, WALLS); const pts = P([[5, 3], [5, 2], [5, 1]]);
    flow(ctx, pts.slice().reverse(), 'rgba(123,92,255,.55)', 4, 20); flag(ctx, M.x(5) + 3, M.y(3) + 2); robot(ctx, M.x(5), M.y(1), 0.85, -Math.PI / 2);
    const k = (t % 3) / 3, [px, py] = along(pts, k); circ(ctx, px, py, 12, null, 'rgba(58,154,91,' + (0.7 * Math.sin(Math.PI * k)).toFixed(3) + ')', 3);
    txt(ctx, 'γ = 0.9', M.x(6.3), M.y(2) + 6, VIO, 20, 'left');
    // bars
    const y0 = 455, Hs = 22, xs = [640, 800];
    for (let n = 0; n <= 10; n++) { line(ctx, 590, y0 - n * Hs, 880, y0 - n * Hs, n % 5 ? '#e7e3f5' : '#cfc8ea', n % 5 ? 1 : 2); if (n % 5 === 0) txt(ctx, String(n), 578, y0 - n * Hs + 5, SOFT, 14, 'right'); }
    ctx.fillStyle = 'rgba(58,154,91,.6)'; U.rr(ctx, xs[0] - 30, y0 - 10 * Hs, 60, 10 * Hs, 6); ctx.fill();
    const h = clamp(v, 0, 10) * Hs; if (h > 0) { ctx.fillStyle = 'rgba(123,92,255,.45)'; U.rr(ctx, xs[1] - 30, y0 - h, 60, h, Math.min(6, h / 2)); ctx.fill(); }
    ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(xs[1] - 30, y0 - 10 * Hs, 60, 10 * Hs);
    flag(ctx, xs[0] + 4, y0 + 34, 0.8); robot(ctx, xs[1], y0 + 30, 0.65, -Math.PI / 2); };

  // R4: one square of the Q table, split into four actions; the robot tries "right" and moves to the next square.
  // Right: a number line 0 … 10 with the old Q (4), the target (8) and the student's new Q.
  const tri = (ctx, cx, cy, h, d, fill) => { const pts = { u:[[-h, -h], [h, -h]], d:[[-h, h], [h, h]], l:[[-h, -h], [-h, h]], r:[[h, -h], [h, h]] }[d];
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(cx, cy); pts.forEach(([a, b]) => ctx.lineTo(cx + a, cy + b)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); };
  const r4 = (ctx, v) => { const t = now(), cx = 140, cy = 310, h = 78;
    // the Q table entry for this square: four actions, one triangle each
    ctx.fillStyle = '#fff'; ctx.fillRect(cx - h, cy - h, 2 * h, 2 * h);
    tri(ctx, cx, cy, h, 'u', '#e4e8f1'); tri(ctx, cx, cy, h, 'd', '#e4e8f1'); tri(ctx, cx, cy, h, 'l', '#e4e8f1'); tri(ctx, cx, cy, h, 'r', '#ddd5fb');
    ctx.strokeStyle = '#8a90a3'; ctx.lineWidth = 2.5; ctx.strokeRect(cx - h, cy - h, 2 * h, 2 * h);
    txt(ctx, '3', cx, cy - 38, SOFT, 18, 'center'); txt(ctx, '1', cx, cy + 52, SOFT, 18, 'center'); txt(ctx, '2', cx - 46, cy + 7, SOFT, 18, 'center'); txt(ctx, '4', cx + 46, cy + 7, VIO, 20, 'center');
    arrow(ctx, cx + 22, cy + 24, cx + 62, cy + 24, 'rgba(123,92,255,.7)', 2.5);
    txt(ctx, 'Q', cx - h, cy - h - 12, INK, 22, 'left');
    // the maze floor: the robot tries "right" again and again, moving into the next square, where the target chip waits
    const fx = 290, fy = 270, s2 = 84; ctx.fillStyle = FLOOR; ctx.fillRect(fx, fy, 2 * s2, s2); ctx.strokeStyle = '#8a90a3'; ctx.lineWidth = 3; ctx.strokeRect(fx, fy, 2 * s2, s2); line(ctx, fx + s2, fy, fx + s2, fy + s2, GRIDL, 2);
    const k = (t % 3.2) / 3.2, f = clamp((k - 0.15) / 0.5, 0, 1), e = f * f * (3 - 2 * f);
    chip(ctx, fx + 1.5 * s2, fy - 26, '8', '#3a9a5b', 16, 16); robot(ctx, fx + s2 / 2 + s2 * e, fy + s2 / 2, 0.95, 0);
    txt(ctx, 'α = 0.5', 290, 420, VIO, 22, 'left');
    // number line
    const x0 = 548, x1 = 908, y = 372, X = n => x0 + n / 10 * (x1 - x0);
    nline(ctx, v, 0, 10, x0, x1, y, 0.5, 2);
    // old Q and the target, as given data, below the line
    ctx.fillStyle = SOFT; ctx.beginPath(); ctx.moveTo(X(4), y + 44); ctx.lineTo(X(4) - 8, y + 58); ctx.lineTo(X(4) + 8, y + 58); ctx.closePath(); ctx.fill(); txt(ctx, 'Q', X(4), y + 78, SOFT, 16, 'center');
    chip(ctx, X(8), y + 62, '8', '#3a9a5b', 12, 13);
    const vv = clamp(v, 0, 10); if (Math.abs(vv - 4) > 0.05) arrow(ctx, X(4), y - 52, X(vv), y - 52, 'rgba(123,92,255,.8)', 3); };

  // R5: an ε-greedy spinner: a thin slice means "pick a random action", the rest means "use the best action".
  // The pointer turns at a steady speed. Right: 200 small squares, one per move; the slider shades that many.
  const r5 = (ctx, v) => { const t = now(), cx = 160, cy = 320, R = 110, a0 = -Math.PI / 2;
    circ(ctx, cx, cy, R, '#e3f3e7', DARK, 3);
    ctx.fillStyle = 'rgba(123,92,255,.55)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 2, a0, a0 + 0.1 * TAU); ctx.closePath(); ctx.fill();
    const am = a0 + 0.05 * TAU; txt(ctx, '?', cx + 0.72 * R * Math.cos(am), cy + 0.72 * R * Math.sin(am) + 8, '#fff', 22, 'center');
    star(ctx, cx - 36, cy + 34, 18, '#3a9a5b');
    const pa = a0 + t * TAU / 5; arrow(ctx, cx, cy, cx + (R - 14) * Math.cos(pa), cy + (R - 14) * Math.sin(pa), DARK, 5); circ(ctx, cx, cy, 8, DARK);
    txt(ctx, 'ε = 0.1', 40, 190, VIO, 20, 'left');
    // the robot on a square with its four possible moves: the best one bold, the others thin
    const rx = 400, ry = 320; ctx.fillStyle = FLOOR; ctx.fillRect(rx - 40, ry - 40, 80, 80); ctx.strokeStyle = GRIDL; ctx.lineWidth = 2; ctx.strokeRect(rx - 40, ry - 40, 80, 80);
    arrow(ctx, rx, ry - 30, rx, ry - 92, '#3a9a5b', 6); star(ctx, rx + 22, ry - 82, 10, '#3a9a5b');
    [[0, 1], [1, 0], [-1, 0]].forEach(([a, b]) => { ctx.setLineDash([5, 5]); arrow(ctx, rx + 30 * a, ry + 30 * b, rx + 78 * a, ry + 78 * b, '#9aa1b2', 2.5); ctx.setLineDash([]); });
    robot(ctx, rx, ry, 0.9, -Math.PI / 2);
    // 200 moves, 20 to a row
    const n = clamp(v, 0, 200);
    for (let i = 0; i < 200; i++) { const x = 548 + (i % 20) * 18.4, y = 222 + Math.floor(i / 20) * 24, f = clamp(n - i, 0, 1);
      ctx.strokeStyle = '#cfc8ea'; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, 14, 18); if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.6)'; ctx.fillRect(x, y, 14 * f, 18); } }
    txt(ctx, '200', 728, 485, SOFT, 15, 'center'); };

  // R6: the robot drives the route it already knows (round the edge); squares it has never visited are greyed over.
  const M6 = grid(44, 455, 56, 7, 5);
  const KNOWN = [[1, 1], [1, 5], [7, 5], [7, 1]];
  const KNOWN_CELLS = (() => { const out = []; for (let r = 1; r <= 5; r++) out.push([1, r]); for (let c = 2; c <= 7; c++) out.push([c, 5]); for (let r = 4; r >= 1; r--) out.push([7, r]); return out; })();
  const FOG6 = (() => { const s = new Set(); for (let c = 2; c <= 6; c++) for (let r = 1; r <= 4; r++) s.add(key(c, r)); return s; })();
  const r6 = ctx => { maze(ctx, M6, [], FOG6); flow(ctx, KNOWN.map(([c, r]) => [M6.x(c), M6.y(r)]), 'rgba(123,92,255,.6)', 4, 20);
    flag(ctx, M6.x(7) + 3, M6.y(1) + 2); drive(ctx, M6, KNOWN_CELLS, 0.5, 1.2, 0.85); };

  // R7: a track from the start line to a finish flag; the robot circles through a bonus star that fades and comes back.
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#e9edf4'; U.rr(ctx, 40, 160, 450, 300, 30); ctx.fill(); ctx.strokeStyle = '#8a90a3'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#dfe4ee'; U.rr(ctx, 110, 230, 310, 160, 24); ctx.fill();
    // intended route: from the start line round the track to the finish (faint, dashed, still)
    ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(90,96,118,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(75, 420); ctx.lineTo(75, 200); ctx.lineTo(455, 200); ctx.lineTo(455, 400); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#2f3445'; ctx.fillRect(48 + i * 14, 432, 14, 8); }
    flag(ctx, 458, 425, 1.1);
    // the loop and the star on it
    const ox = 150, oy = 310, R = 52, sx = ox - R, sy = oy; const a = t * TAU / 4;     // clockwise on screen, 4 s a lap; at time 0 the robot is opposite the star
    const since = ((a - Math.PI) % TAU + TAU) % TAU / TAU;                                     // fraction of a lap since the robot passed the star
    star(ctx, sx, sy, 14, '#f2b32e', clamp(since * 2.2, 0.15, 1));
    ctx.setLineDash([4, 6]); circ(ctx, ox, oy, R, null, 'rgba(47,167,154,.45)', 2); ctx.setLineDash([]);
    robot(ctx, ox + R * Math.cos(a), oy + R * Math.sin(a), 0.75, a + Math.PI / 2); };

  // R8: a simulator screen running twelve practice mazes, each episode looping; right: a time bar 0 … 500 min.
  const MINI = Array.from({ length: 12 }, (_, i) => i);
  const MPATHS = [[[0, 2], [0, 0], [3, 0], [3, 1]], [[0, 0], [2, 0], [2, 2], [3, 2]], [[0, 2], [1, 2], [1, 0], [3, 0]], [[0, 1], [3, 1], [3, 0]]];
  const r8 = (ctx, v) => { const t = now();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 36, 160, 456, 300, 16); ctx.fill(); ctx.fillStyle = '#1f2433'; U.rr(ctx, 48, 172, 432, 276, 10); ctx.fill();
    MINI.forEach(i => { const gx = 60 + (i % 4) * 105, gy = 184 + Math.floor(i / 4) * 88, s = 22;
      ctx.fillStyle = '#e8ecf4'; ctx.fillRect(gx, gy, 4 * s, 3 * s);
      ctx.strokeStyle = '#c3c9d6'; ctx.lineWidth = 1; ctx.beginPath(); for (let c = 1; c < 4; c++) { ctx.moveTo(gx + c * s, gy); ctx.lineTo(gx + c * s, gy + 3 * s); } for (let r = 1; r < 3; r++) { ctx.moveTo(gx, gy + r * s); ctx.lineTo(gx + 4 * s, gy + r * s); } ctx.stroke();
      const pth = MPATHS[i % 4].map(([c, r]) => [gx + (c + 0.5) * s, gy + (r + 0.5) * s]), end = pth[pth.length - 1];
      ctx.fillStyle = '#3a9a5b'; ctx.fillRect(end[0] - 7, end[1] - 7, 14, 14);
      const per = 2.4 + 0.3 * (i % 3), k = ((t + i * 0.37) % per) / (per - 0.4), [x, y] = along(pth, k); dot(ctx, x, y, TEAL, 6); });
    txt(ctx, '50 / min', 64, 490, INK, 20, 'left'); txt(ctx, '10 000', 300, 490, INK, 20, 'left'); flag(ctx, 280, 486, 0.6);
    // time bar
    const x0 = 548, x1 = 908, y = 330, f = clamp(v / 500, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 44, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.45)'; U.rr(ctx, x0, y, Math.max(12, (x1 - x0) * f), 44, 10); ctx.fill(); }
    for (let k = 0; k <= 10; k++) { const x = x0 + (x1 - x0) * k / 10; line(ctx, x, y + 44, x, y + (k % 2 ? 50 : 56), DARK, 2); if (k % 2 === 0) txt(ctx, String(k * 50), x, y + 78, SOFT, 14, 'center'); }
    txt(ctx, 'min', x1, y + 102, SOFT, 15, 'center'); };

  /* ================= H169 · Reinforcement learning ================= */
  G('w-ai')('H169', 'hsrl', '🏁', 'Robot Learns by Reward', 'Reinforcement Learning: Return, Discount and Value Updates',
    'In <b>reinforcement learning</b> a program called an <b>agent</b>, here a small robot in a simulated grid maze, acts in an <b>environment</b>. On each step it sees its <b>state</b> (which square it is on), picks an <b>action</b> (up, down, left or right) and gets back a number called a <b>reward</b>, which can be positive or negative. One run from the start until the robot stops is an <b>episode</b>, and the sum of all its rewards is the <b>return</b>. Rewards that arrive later are often counted a little less: with a <b>discount factor γ</b> between 0 and 1, a reward n steps away is worth γⁿ times as much now. The robot keeps a table of <b>Q values</b>, its estimates of how good each action is on each square, and moves an estimate a fraction α (the <b>learning rate</b>) of the way toward a fresh estimate called the <b>target</b>. An <b>ε-greedy</b> rule picks a random action a fraction ε of the time (<b>exploring</b>) and otherwise the action with the highest Q value (<b>exploiting</b>). Learning takes thousands of episodes, so robots usually practise in a <b>simulator</b> first. The same method trains game-playing programs and helps robots learn to walk and grasp.',
    'return = sum of all rewards in an episode      value now = γⁿ × reward n steps later      Q ← Q + α(target − Q)      random moves ≈ ε × moves      time = episodes ÷ episodes per minute',
    'Add every reward in the episode, penalties included. For a discount, multiply by γ once for every step of waiting. For an update, move Q a fraction α of the way to the target.',
    'Play a simple game you have never played before without reading the rules, and keep score. After each try, write down what you did and what score you got. Notice how you start repeating what scored well, and how often you still try something new.',
    [ chp('Learning without answers', 'A small robot is learning to get through a maze in a simulator. Nobody tells it which move is right on each square. In <b>reinforcement learning</b>, what does the robot learn from?', ['A labelled right move for every square', 'The rewards and penalties its own moves earn', 'A finished map of the maze from a designer', 'Groups of squares that look alike'], 2,
        'It tries moves, and the simulator answers with numbers: a reward for reaching the goal and small penalties for wasted steps. Over many tries it learns which moves pay off. Learning from labelled right answers is supervised learning, and finding groups in data is clustering.', r1),
      pic('Score an episode', 'The simulator gives <b>+10</b> when the robot reaches the goal and <b>−1</b> for every step it takes. In this episode the robot reaches the goal in <b>6</b> steps. What is the total reward (the return) for the episode?', 4, [-10, 20, 1, 'total reward'],
        'The steps cost 6 × (−1) = −6. Adding the goal reward gives −6 + 10 = 4. A shorter route would score more, so the −1 per step pushes the robot toward short routes.', r2),
      pic('A reward that waits', 'The robot is <b>2</b> steps from the goal, which pays <b>10</b>. The discount factor is <b>γ = 0.9</b> per step, so a reward that comes later counts a little less. What is that reward worth to the robot now?', 8.1, [0, 10, 0.1, 'value now'],
        'Each step of waiting multiplies by 0.9: 10 × 0.9 × 0.9 = 10 × 0.81 = 8.1. Discounting makes the robot prefer rewards that come sooner.', r3),
      pic('Update the table', 'The robot\'s Q table says that moving <b>right</b> from this square is worth <b>Q = 4</b>. After trying the move, its fresh estimate (the target) is <b>8</b>. The learning rate is <b>α = 0.5</b>, and the rule is Q ← Q + α(target − Q). What is the new Q value?', 6, [0, 10, 0.5, 'new Q value'],
        'Q ← 4 + 0.5 × (8 − 4) = 4 + 0.5 × 4 = 4 + 2 = 6. The estimate moves halfway toward the target instead of jumping all the way, so one lucky or unlucky try does not wipe out what it learned before.', r4),
      pic('Exploring on purpose', 'The robot uses an <b>ε-greedy</b> rule with <b>ε = 0.1</b>: on each move it picks a random action with probability 0.1, and otherwise the best action it knows. About how many of its next <b>200</b> moves will be random?', 20, [0, 100, 1, 'random moves'],
        'Expected random moves = ε × moves = 0.1 × 200 = 20. The other 180 moves use the best action it knows so far.', r5),
      chp('Why explore?', 'The robot already knows a route to the goal that works (dashed). It has <b>never visited</b> the grey squares. Why does a good learner still make some <b>random</b> moves?', ['Random moves always score more points', 'It forgets its route unless it moves randomly', 'It may find a better route than the one it knows', 'The discount factor forces it to'], 3,
        'If it only ever uses the route it knows, it never learns what lies in the squares it has not tried, and a shorter route there would stay unknown. Exploring costs a few points now but can pay off in every later episode. Many learners explore a lot at first and less later.', r6),
      chp('A loophole in the reward', 'Designers give a racing robot <b>points</b> for driving through bonus stars, hoping it will learn to finish the track fast. Instead it drives in <b>circles</b> through one star that keeps coming back, and never finishes. What went wrong?', ['It has not explored the track enough yet', 'Its learning rate α is too small', 'Its wheels are too slow to reach the finish', 'The reward did not match the real goal'], 4,
        'The robot did exactly what the reward paid for: circling scores more points than finishing. This is called reward hacking. Designers must test what a reward really encourages, for example by rewarding finishing and checking the learned behaviour before trusting it.', r7),
      pic('Practice time', 'The simulator runs <b>50</b> practice episodes a minute. The robot needs <b>10 000</b> episodes to learn the maze well. How many minutes of simulator time is that?', 200, [0, 500, 10, 'training time (min)'],
        'Time = episodes ÷ rate = 10 000 ÷ 50 = 200 minutes, about 3 hours 20 minutes. A real robot managing one episode a minute would need about a week of nonstop practice, which is why practice in a simulator comes first.', r8) ]);
})();
