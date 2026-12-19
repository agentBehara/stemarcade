/* ================= Real World · Sports · Cricket: Overs & Run Rate (syllabus topic H197) =================
   A dark scoreboard for two fictional sides (codes RVK and HCO only), an over drawn as a ring of six ball slots,
   a ball-by-ball grid, a run-rate "worm" chart with the target line and a Manhattan chart of runs per over.
   Eight rounds: scoreboard overs as a decimal (14.3 overs = 14.5), balls bowled, the current run rate, the required
   rate, 33 balls in scoreboard notation, a batter's strike rate, a bowler's economy and runs needed per ball.
   Motion comes from the given data only: balls drop into their slots one by one, the worm and the bars grow over
   the innings in calm loops, a soft cursor sweeps up to the student's own value. The student's value is always
   drawn on its own scale (never on top of the given data), so nothing lines up or changes at the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Cricket';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word on the canvas (always through T), shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const panel = (ctx, x, y, w, h, fill = 'rgba(255,255,255,.92)') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke(); };
  // a red leather cricket ball with a seam
  const cball = (ctx, x, y, r = 7, spin = 0.5) => { circ(ctx, x, y, r, '#b8322a', '#7c1f19', 1.2); ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.strokeStyle = '#f3e3c8'; ctx.lineWidth = Math.max(1, r * 0.16); ctx.beginPath(); ctx.moveTo(-r * 0.92, -r * 0.18); ctx.lineTo(r * 0.92, -r * 0.18); ctx.moveTo(-r * 0.92, r * 0.18); ctx.lineTo(r * 0.92, r * 0.18); ctx.stroke(); ctx.restore(); };
  // a count that grows 0 → n in a loop and then holds; it is n at t = 0 (complete picture under reduced motion)
  const grow = (n, per, ph = 0) => { const u = fr(now() / per + ph); return u < 0.45 ? n : Math.min(n, Math.floor((u - 0.45) / 0.5 * (n + 1))); };
  // a fraction 0 → 1 in a loop, holding at 1 (1 at t = 0)
  const prog = (per, ph = 0) => { const u = fr(now() / per + ph); return u < 0.4 ? 1 : cl((u - 0.4) / 0.55, 0, 1); };

  /* ---- the scoreboard: rows of [word, value] in amber digits; a slow light sweep passes over it ---- */
  const board = (ctx, x, y, w, rows, head = 'RVK  v  HCO') => { const h = 52 + rows.length * 46;
    ctx.fillStyle = '#1f2a24'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = '#56645b'; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); U.rr(ctx, x, y, w, h, 12); ctx.clip(); const sx = x - 90 + (w + 180) * fr(now() / 7);
    const g = ctx.createLinearGradient(sx - 70, 0, sx + 70, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
    U.text(ctx, head, x + w / 2, y + 32, { size:19, color:'#e9f2ea', align:'center', font:'"Courier New", monospace' });
    rows.forEach(([key, val], i) => { const yy = y + 80 + i * 46; line(ctx, x + 12, yy - 30, x + w - 12, yy - 30, '#38473e', 1.5);
      word(ctx, key, x + 16, yy, '#a9cdb2', 16, 'left', w * 0.52); U.text(ctx, val, x + w - 16, yy + 2, { size:28, color:'#ffcf4a', align:'right', font:'"Courier New", monospace' }); });
    return h; };

  /* ---- one over: a ring of six ball slots; c balls shown bowled; runs (optional) written beside each ball ---- */
  const ring = (ctx, cx, cy, R, c, runs) => { circ(ctx, cx, cy, R, null, '#c9c2df', 2);
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * TAU / 6, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = i < c;
      circ(ctx, x, y, R * 0.3, on ? '#fff6ea' : '#f1eff6', on ? '#b8322a' : '#bfc3d1', 2); if (on) cball(ctx, x, y, R * 0.18, a);
      if (on && runs) txt(ctx, String(runs[i]), cx + R * 0.58 * Math.cos(a), cy + R * 0.58 * Math.sin(a) + 5, INK, Math.max(11, R * 0.24), 'center'); } };

  /* ---- a value bar for the student's own number: shaded to v, a soft cursor sweeps up to it ---- */
  const vbar = (ctx, v, x, y, w, max, ticks, key) => { word(ctx, key, x, y - 12, VIO, 14, 'left', w);
    ctx.fillStyle = '#eeeaf8'; U.rr(ctx, x, y, w, 22, 8); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.002) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, x, y, Math.max(8, w * f), 22, 8); ctx.fill();
      const k = fr(now() / 2.8), c = x + w * f * Math.min(1, k / 0.85); ctx.fillStyle = 'rgba(58,47,176,.45)'; ctx.fillRect(c - 2, y, 4, 22); }
    line(ctx, x + w * f, y - 4, x + w * f, y + 26, VIO, 3);
    ticks.forEach(q => { const tx = x + w * q / max; line(ctx, tx, y + 22, tx, y + 28, SOFT, 1.5); txt(ctx, fmt(q), tx, y + 42, SOFT, 12, 'center'); }); };

  /* ---- a chart frame: overs across, runs up; returns the two maps ---- */
  const chart = (ctx, x, y, w, h, xmax, ymax, xt, yt, ykey = 'runs') => { const X = o => x + w * o / xmax, Y = r => y + h - h * r / ymax;
    yt.forEach(q => { line(ctx, x, Y(q), x + w, Y(q), 'rgba(120,110,160,.15)', 1); txt(ctx, fmt(q), x - 8, Y(q) + 4, SOFT, 12, 'right'); });
    xt.forEach(q => { line(ctx, X(q), y + h, X(q), y + h + 6, SOFT, 1.5); txt(ctx, fmt(q), X(q), y + h + 20, SOFT, 12, 'center'); });
    line(ctx, x, y + h, x + w, y + h, INK, 2); line(ctx, x, y, x, y + h, INK, 2);
    word(ctx, 'overs', x + w, y + h + 36, SOFT, 13, 'right', 120); word(ctx, ykey, x + 6, y - 8, SOFT, 13, 'left', 160); return [X, Y]; };

  /* ---- the innings so far: runs in each of the 14 full overs, then 3 balls of the 15th (4, 0, 4) = 120 runs ---- */
  const OV = [5, 8, 6, 10, 7, 4, 9, 11, 6, 8, 12, 7, 9, 10], LAST = [4, 0, 4];
  const PTS = (() => { const p = [[0, 0]]; let r = 0; OV.forEach((o, i) => { r += o; p.push([i + 1, r]); }); LAST.forEach((b, i) => { r += b; p.push([14 + (i + 1) / 6, r]); }); return p; })();   // ends at [14.5, 120]
  // the worm drawn up to over position p (0 … 14.5), a ball at its head
  const worm = (ctx, X, Y, p) => { ctx.strokeStyle = '#2f6fb5'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); let hx = X(0), hy = Y(0);
    for (let i = 1; i < PTS.length; i++) { const [o0, r0] = PTS[i - 1], [o1, r1] = PTS[i]; if (p <= o0) break; const k = Math.min(1, (p - o0) / (o1 - o0)); hx = X(o0 + (o1 - o0) * k); hy = Y(r0 + (r1 - r0) * k); ctx.lineTo(hx, hy); }
    ctx.stroke(); cball(ctx, hx, hy, 6, now() * 3); };

  /* ---- a small top view of the pitch: the bowler runs in and bowls, the ball travels to the batter, on a loop ---- */
  const pitchTop = (ctx, x, y, w, h) => { ctx.fillStyle = '#6fb35f'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = '#4f8f45'; ctx.lineWidth = 2; ctx.stroke();
    const px0 = x + 50, px1 = x + w - 50, my = y + h / 2; ctx.fillStyle = '#d9c38f'; ctx.fillRect(px0 - 14, my - 20, px1 - px0 + 28, 40);
    [px0, px1].forEach(sx => { line(ctx, sx, my - 26, sx, my + 26, '#fff', 2); for (let k = -1; k <= 1; k++) circ(ctx, sx, my + k * 5, 2.2, '#8a5a2c'); });
    const u = fr(now() / 3 + 0.55), run = cl(u / 0.4, 0, 1), fl = cl((u - 0.4) / 0.3, 0, 1);
    const bx = px0 - 40 + 34 * run; circ(ctx, bx, my - 10, 7, '#2f6fb5'); circ(ctx, px1 + 10, my + 6, 7, '#c2492f');   // bowler, batter (seen from above)
    if (u >= 0.4 && u < 0.7) { for (let k = 6; k >= 1; k--) { const q = fl - k * 0.04; if (q < 0) continue; circ(ctx, px0 + (px1 - px0) * q, my - 6 + 10 * q, 2.2, 'rgba(255,255,255,' + (0.8 - k * 0.1).toFixed(2) + ')'); }
      cball(ctx, px0 + (px1 - px0) * fl, my - 6 + 10 * fl, 5, now() * 8); } };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  /* ---- round pictures: scoreboard on the left (x 30–320), the chart or over on the right (x 340–930, y 200–505) ---- */
  const BX = 30, BW = 290, RX = 340, RW = 590;
  // R1: the 14 finished overs as small rings and the 15th over as a big ring with 3 of its 6 balls; the student's overs on a number line
  const r1 = (ctx, v) => { board(ctx, BX, 200, BW, [['runs', '120/4'], ['overs', '14.3']]); panel(ctx, RX, 200, RW, 305);
    for (let i = 0; i < 14; i++) ring(ctx, RX + 44 + (i % 7) * 52, 250 + Math.floor(i / 7) * 58, 18, 6);
    ring(ctx, RX + 486, 282, 56, grow(3, 5));
    vbar(ctx, v, RX + 30, 420, RW - 60, 20, [0, 5, 10, 15, 20], 'overs as a decimal'); };
  // R2: every ball so far in a grid, one column per over (6 balls each), filling ball by ball in a loop
  const r2 = (ctx, v) => { board(ctx, BX, 200, BW, [['runs', '120/4'], ['overs', '14.3']]); panel(ctx, RX, 200, RW, 305); const c = grow(87, 11);
    for (let o = 0; o < 15; o++) for (let b = 0; b < 6; b++) { const k = o * 6 + b, x = RX + 34 + o * 37, y = 228 + b * 26;
      if (k < c) cball(ctx, x, y, 8, k); else circ(ctx, x, y, 8, '#f1eff6', '#c9c2df', 1.5); }
    vbar(ctx, v, RX + 30, 420, RW - 60, 120, [0, 30, 60, 90, 120], 'balls bowled'); };
  // R3: a Manhattan chart (runs in each over) growing over by over; the student's run rate as a dashed level across it
  const r3 = (ctx, v) => { board(ctx, BX, 200, BW, [['runs', '120/4'], ['overs', '14.3']]); panel(ctx, RX, 200, RW, 305);
    const [X, Y] = chart(ctx, RX + 50, 232, RW - 80, 210, 15, 15, [0, 5, 10, 15], [0, 5, 10, 15], 'runs in the over'), p = 14.5 * prog(9);
    OV.concat([8]).forEach((r, i) => { const wd = i < 14 ? 1 : 0.5, g = cl((p - i) / wd, 0, 1); if (g <= 0) return;
      ctx.fillStyle = i % 2 ? '#5d8fd0' : '#7aa7de'; ctx.fillRect(X(i) + 3, Y(r * g), X(i + wd) - X(i) - 6, Y(0) - Y(r * g)); });
    const lv = cl(v, 0, 15); ctx.setLineDash([9, 6]); line(ctx, X(0), Y(lv), X(14.5), Y(lv), VIO, 3); ctx.setLineDash([]); };
  // R4: the worm grows over the innings so far; the target line and the overs still to come; the student's rate on a bar
  const r4 = (ctx, v) => { board(ctx, BX, 200, BW, [['target', '181'], ['need', '61'], ['balls left', '33']]); panel(ctx, RX, 200, RW, 305);
    const [X, Y] = chart(ctx, RX + 50, 226, RW - 80, 150, 20, 200, [0, 5, 10, 15, 20], [0, 100, 200]);
    ctx.fillStyle = 'rgba(194,73,47,.08)'; ctx.fillRect(X(14.5), Y(200), X(20) - X(14.5), Y(0) - Y(200));
    ctx.setLineDash([8, 6]); line(ctx, X(0), Y(181), X(20), Y(181), '#c2492f', 2.5); ctx.setLineDash([]); word(ctx, 'target', X(0) + 8, Y(181) - 6, '#c2492f', 13, 'left', 120);
    worm(ctx, X, Y, 14.5 * prog(8));
    vbar(ctx, v, RX + 30, 450, RW - 60, 20, [0, 5, 10, 15, 20], 'required rate (runs per over)'); };
  // R5 (choice): 33 balls left, drawn in rows of 11 (not grouped in sixes), dropping in one by one
  const r5 = ctx => { board(ctx, BX, 110, 250, [['balls left', '33'], ['overs left', '?']]); panel(ctx, 30, 290, 470, 190); const c = grow(33, 8);
    for (let k = 0; k < 33; k++) { const x = 70 + (k % 11) * 39, y = 330 + Math.floor(k / 11) * 54; if (k < c) cball(ctx, x, y, 12, k * 0.7); else circ(ctx, x, y, 12, '#f1eff6', '#c9c2df', 1.5); }
    pitchTop(ctx, 300, 110, 200, 160); };
  // R6: the batter's 30 balls as tiles with the runs off each, turning over one by one; the student's strike rate on a bar
  const SR = [1, 0, 4, 1, 1, 0, 2, 6, 0, 1, 1, 4, 0, 1, 2, 1, 0, 4, 1, 1, 0, 6, 1, 2, 0, 1, 2, 0, 1, 1];   // 45 runs
  const r6 = (ctx, v) => { board(ctx, BX, 200, BW, [['runs', '45'], ['balls faced', '30']], 'RVK'); panel(ctx, RX, 200, RW, 305); const c = grow(30, 9);
    SR.forEach((r, k) => { const x = RX + 30 + (k % 10) * 54, y = 222 + Math.floor(k / 10) * 56, on = k < c;
      ctx.fillStyle = on ? (r >= 4 ? '#ffe3b3' : '#fff') : '#f1eff6'; U.rr(ctx, x, y, 46, 44, 8); ctx.fill(); ctx.strokeStyle = on ? '#b8322a' : '#c9c2df'; ctx.lineWidth = 1.5; ctx.stroke();
      if (on) txt(ctx, r ? String(r) : '•', x + 23, y + 30, r ? INK : SOFT, 20, 'center'); });
    vbar(ctx, v, RX + 30, 420, RW - 60, 300, [0, 50, 100, 150, 200, 250, 300], 'strike rate (runs per 100 balls)'); };
  // R7: the bowler's 4 overs as rings with the runs off each ball (7, 9, 6 and 10 runs); balls drop in one by one
  const BOWL = [[1, 0, 4, 1, 0, 1], [2, 1, 0, 4, 1, 1], [0, 1, 1, 0, 4, 0], [1, 6, 0, 1, 1, 1]];
  const r7 = (ctx, v) => { board(ctx, BX, 200, BW, [['overs bowled', '4'], ['runs conceded', '32']], 'HCO'); panel(ctx, RX, 200, RW, 305); const c = grow(24, 9);
    BOWL.forEach((o, i) => ring(ctx, RX + 78 + i * 145, 300, 56, cl(c - i * 6, 0, 6), o));
    vbar(ctx, v, RX + 30, 420, RW - 60, 15, [0, 3, 6, 9, 12, 15], 'economy (runs per over)'); };
  // R8: the last over: six empty slots, the bowler running in on a loop; the student's runs per ball on a bar
  const r8 = (ctx, v) => { board(ctx, BX, 200, BW, [['need', '12'], ['balls left', '6']]); panel(ctx, RX, 200, RW, 305);
    ring(ctx, RX + 100, 300, 58, 0); pitchTop(ctx, RX + 200, 222, 370, 160);
    vbar(ctx, v, RX + 30, 435, RW - 60, 6, [0, 1, 2, 3, 4, 5, 6], 'runs needed per ball'); };

  /* ================= H197 · Overs & Run Rate ================= */
  G('w-sport')('H197', 'spcrrate', '🏏', 'Overs & Run Rate', 'Overs Count in Sixes: Run Rate = Runs ÷ Overs',
    'An <b>over</b> is <b>6 balls</b>, so a cricket scoreboard counts overs in sixes: 12.3 overs means 12 overs and 3 balls, which is 12.5 overs when you do maths with it. The <b>run rate</b> is runs ÷ overs, with the overs written as a decimal. The <b>required rate</b> is the runs still needed ÷ the overs left. A batter\'s <b>strike rate</b> is runs per 100 balls, and a bowler\'s <b>economy</b> is runs given away per over. Mixing up scoreboard overs and decimal overs is the most common mistake.',
    'balls = full overs × 6 + extra balls      decimal overs = full overs + balls ÷ 6      run rate = runs ÷ overs      required rate = runs needed ÷ overs left      strike rate = runs ÷ balls × 100      economy = runs conceded ÷ overs',
    'Turn scoreboard overs into a decimal first: each ball is 1/6 of an over, so .2 means 2/6 ≈ 0.33 of an over. Then divide the runs by the overs.',
    'Follow the scoreboard of a school or club match. Every few overs, work out the run rate yourself, remembering that the number after the point counts balls out of 6.',
    [ pic('Overs in sixes', 'The scoreboard shows <b>14.3</b> overs. That means <b>14</b> full overs and <b>3</b> balls, because an over has <b>6</b> balls. Write 14.3 overs as a decimal number of overs for your maths.', 14.5, [0, 20, 0.1, 'overs as a decimal'],
        '3 balls are 3 ÷ 6 = 0.5 of an over, so 14.3 overs = 14 + 0.5 = 14.5 overs. The scoreboard\'s .3 counts balls, not tenths.', r1),
      pic('Count the balls', 'How many balls have been bowled in <b>14.3</b> overs?', 87, [0, 120, 1, 'balls bowled'],
        '14 full overs × 6 = 84 balls, plus 3 more: 84 + 3 = 87 balls.', r2),
      pic('Current run rate', 'The batting side has <b>120</b> runs after <b>14.3</b> overs (<b>14.5</b> overs as a decimal). Run rate = runs ÷ overs. What is the run rate, to one decimal place?', 8.3, [0, 15, 0.1, 'run rate (runs per over)'],
        '120 ÷ 14.5 ≈ 8.28, so about 8.3 runs an over. Dividing by 14.3 instead would give the wrong rate.', r3),
      pic('Required rate', 'Chasing a target of <b>181</b> in <b>20</b> overs, the team needs <b>61</b> more runs off the last <b>33</b> balls. How many runs an over do they need? Change the balls into overs first.', 11.1, [0, 20, 0.1, 'required rate (runs per over)'],
        '33 balls = 33 ÷ 6 = 5.5 overs. Required rate = 61 ÷ 5.5 ≈ 11.09, about 11.1 runs an over.', r4),
      chp('Scoreboard notation', 'How does a cricket scoreboard show <b>33</b> balls as overs?', ['5.5', '5.3', '6.3', '3.3'], 2,
        '33 = 5 × 6 + 3: five full overs and 3 balls, written 5.3. In maths it is 5.5 overs, but on a scoreboard 5.5 would mean 5 overs and 5 balls.', r5),
      pic('Strike rate', 'A batter scores <b>45</b> runs off <b>30</b> balls. Strike rate = runs ÷ balls × 100, the runs per 100 balls. What is the strike rate?', 150, [0, 300, 5, 'strike rate (runs per 100 balls)'],
        '45 ÷ 30 = 1.5 runs a ball, and 1.5 × 100 = 150 runs per 100 balls.', r6),
      pic('Economy rate', 'A bowler gives away <b>32</b> runs in <b>4</b> overs. Economy rate = runs conceded ÷ overs bowled. What is the economy rate?', 8, [0, 15, 0.1, 'economy (runs per over)'],
        '32 ÷ 4 = 8.0 runs an over. A lower economy rate is better for the bowling side.', r7),
      pic('The last over', 'The batting side needs <b>12</b> runs off the last <b>6</b> balls. On average, how many runs must they score off each ball?', 2, [0, 6, 0.1, 'runs needed per ball'],
        '12 ÷ 6 = 2.0 runs a ball. Over a whole over that is a rate of 2 × 6 = 12 runs an over.', r8) ]);
})();
