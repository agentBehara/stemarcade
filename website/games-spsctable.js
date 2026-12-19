/* ================= HIGH SCHOOL · Real world · Sports: soccer, league table maths (syllabus topic H181) =================
   An animated league table of six fictional teams (lettered badges A–F; ours is A, outlined). Rows slide smoothly into
   their places as points or goal difference change, points bars grow, and a strip of our season's results (score
   cards coloured win / draw / loss) lights up match by match.
   Eight rounds: points from 7 W, 4 D, 3 L; goal difference 28 − 19; the fewest points needed to pass a leader who has
   finished; how ties on points are split; points per game 25 ÷ 14; a 38-game projection; the same record under the old
   2-points-a-win rule; and why a win is now worth 3.
   Motion rules: in rounds 1 and 2 our row shows the student's value and the table re-sorts around it; the other teams'
   totals are chosen so no row changes place at the right answer. Results cards light in turn at a fixed pace, fixture
   cards in round 3 cycle through every result, and the round-4 and round-8 tables reorder in fixed loops. The student's
   value in rounds 3 and 5–7 is drawn only on the gauge at the right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Soccer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const COL = { A:'#e8773f', B:'#3d7fd6', C:'#4caf6a', D:'#9b6ad6', E:'#e0b02c', F:'#d0566b' }, RES = { W:'#4caf6a', D:'#9aa1b2', L:'#e06060' };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(85,164,82,.12)'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); };
  const sgn = g => (g > 0 ? '+' : g < 0 ? '−' : '') + Math.abs(Math.round(g));

  /* ---- the table: rows {L, w, d, l, gd, p, pos (fractional place 0…5)}; ours is team A ---- */
  const RH = 46;
  const table = (ctx, rows, x, y, w, pmax = 45) => {
    const cW = x + 106, cD = x + 154, cL = x + 202, cG = x + 258, b0 = x + 302, b1 = x + w - 52;
    ctx.fillStyle = 'rgba(255,255,255,.95)'; U.rr(ctx, x, y, w, 34 + rows.length * RH + 8, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    if (rows[0].w != null) [[T('won'), cW], [T('drawn'), cD], [T('lost'), cL]].forEach(([s, cx]) => txt(ctx, s, cx, y + 24, SOFT, 12, 'center'));
    if (rows[0].gd != null) txt(ctx, T('goal diff.'), cG, y + 24, SOFT, 12, 'center');
    txt(ctx, T('pts'), x + w - 14, y + 24, SOFT, 12, 'right');
    rows.slice().sort((a, b) => (a.L === 'A') - (b.L === 'A')).forEach(r => { const yy = y + 34 + r.pos * RH, ours = r.L === 'A', mid = yy + RH / 2;
      if (ours) { ctx.fillStyle = 'rgba(232,119,63,.14)'; U.rr(ctx, x + 6, yy + 3, w - 12, RH - 6, 10); ctx.fill(); ctx.strokeStyle = COL.A; ctx.lineWidth = 2.5; ctx.stroke(); }
      else line(ctx, x + 12, yy + RH, x + w - 12, yy + RH, 'rgba(195,200,214,.6)', 1);
      txt(ctx, String(Math.round(r.pos) + 1), x + 22, mid + 6, SOFT, 15, 'center');
      circ(ctx, x + 58, mid, 15, COL[r.L]); txt(ctx, r.L, x + 58, mid + 6, '#fff', 15, 'center');
      [[r.w, cW], [r.d, cD], [r.l, cL]].forEach(([n, cx]) => txt(ctx, n == null ? '' : String(n), cx, mid + 6, INK, 16, 'center'));
      if (r.gd != null) txt(ctx, sgn(r.gd), cG, mid + 6, INK, 16, 'center');
      const bw = (b1 - b0) * cl(r.p, 0, pmax) / pmax; ctx.fillStyle = COL[r.L]; ctx.globalAlpha = 0.75; if (bw >= 1) { U.rr(ctx, b0, mid - 8, bw, 16, Math.min(6, bw / 2)); ctx.fill(); } ctx.globalAlpha = 1;
      txt(ctx, String(Math.round(r.p)), x + w - 14, mid + 6, INK, 17, 'right'); }); };
  // smooth places: key decides the order (higher first); our key may glide with the slider, so rows slide past each other
  const place = (rows, key) => { const sg = d => cl(d + 0.5, 0, 1), A = rows.find(r => r.L === 'A'), others = rows.filter(r => r !== A);
    A.pos = others.reduce((s, o) => s + sg(key(o) - key(A)), 0);
    others.forEach(o => { o.pos = others.filter(q => q !== o && key(q) > key(o)).length + (1 - sg(key(o) - key(A))); }); return rows; };

  /* ---- our season: 14 results (7 W, 4 D, 3 L; 28 scored, 19 conceded), lit one by one ---- */
  const SEASON = [['W', 3, 1], ['D', 1, 1], ['W', 2, 0], ['L', 1, 3], ['W', 4, 2], ['D', 2, 2], ['W', 1, 0], ['L', 2, 4], ['W', 3, 0], ['D', 0, 0], ['W', 2, 1], ['L', 2, 3], ['D', 1, 1], ['W', 4, 1]];
  const strip = (ctx, x, y, cw = 42, showPts = false) => { const t = now(), k = t > 0 ? Math.floor(t / 0.7) % 14 : -1, q = fr(t / 0.7);
    SEASON.forEach(([r, a, b], i) => { const on = i === k, lift = on ? 5 * Math.sin(Math.min(1, q * 2) * Math.PI / 2) : 0, xx = x + i * (cw + 3), yy = y - lift;
      ctx.fillStyle = on ? '#fff8dc' : '#fff'; U.rr(ctx, xx, yy, cw, 50, 8); ctx.fill(); ctx.strokeStyle = on ? ORG : '#c3c8d6'; ctx.lineWidth = on ? 2.5 : 1.5; ctx.stroke();
      ctx.fillStyle = RES[r]; U.rr(ctx, xx + 3, yy + 3, cw - 6, 9, 4); ctx.fill();
      txt(ctx, a + '–' + b, xx + cw / 2, yy + 32, INK, 13, 'center');
      if (showPts) txt(ctx, r === 'W' ? '3' : r === 'D' ? '1' : '0', xx + cw / 2, yy + 47, SOFT, 11, 'center'); }); };

  /* ---- a vertical gauge on the right; the bar and pointer show the slider value only ---- */
  const gauge = (ctx, v, max, tick, unit = '') => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * cl(q, 0, max) / max;
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max + 1e-9; q += tick) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, fmt(Math.round(q * 10) / 10) + unit, x + 30, Y(q) + 5, SOFT, 13); }
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Y(v), 20, y0 - Y(v));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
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

  /* ---- round pictures ---- */
  // R1: our points are the student's value; the others (29, 27, 22, 18, 13) never tie with 25 or its neighbours
  const r1 = (ctx, v) => { const rows = [{ L:'A', w:7, d:4, l:3, p:v }, { L:'B', w:9, d:2, l:3, p:29 }, { L:'C', w:8, d:3, l:3, p:27 }, { L:'D', w:6, d:4, l:4, p:22 }, { L:'E', w:5, d:3, l:6, p:18 }, { L:'F', w:3, d:4, l:7, p:13 }];
    table(ctx, place(rows, r => r.p), 30, 116, 630, 50); strip(ctx, 30, 446, 42); };
  // R2: our goal difference is the student's value; two others are also on 25 points (GD +12 and +4), so rows swap at 4/5 and 12/13
  const r2 = (ctx, v) => { const rows = [{ L:'A', w:7, d:4, l:3, gd:v, p:25 }, { L:'B', w:9, d:2, l:3, gd:14, p:29 }, { L:'C', w:7, d:4, l:3, gd:12, p:25 }, { L:'D', w:7, d:4, l:3, gd:4, p:25 }, { L:'E', w:6, d:2, l:6, gd:-3, p:20 }, { L:'F', w:3, d:4, l:7, gd:-11, p:13 }];
    table(ctx, place(rows, r => r.p * 100 + r.gd), 30, 116, 630, 50); strip(ctx, 30, 446, 42); };
  // R3: the leader has finished on 40; we are on 34 with three fixtures left, each card cycling through win, draw and loss
  const r3 = (ctx, v) => { const t = now(); panel(ctx, 26, 130, 650, 370);
    const bar = (y, L, p, col) => { circ(ctx, 70, y, 18, col); txt(ctx, L, 70, y + 6, '#fff', 17, 'center'); ctx.fillStyle = col; ctx.globalAlpha = 0.75; U.rr(ctx, 100, y - 14, p * 11, 28, 8); ctx.fill(); ctx.globalAlpha = 1; txt(ctx, String(p), 100 + p * 11 + 10, y + 7, INK, 20); };
    bar(190, 'B', 40, COL.B);
    // the leader's season is over: a chequered finish flag
    line(ctx, 590, 170, 590, 214, '#5d6475', 3); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { ctx.fillStyle = (i + j) % 2 ? '#2f3445' : '#fff'; ctx.fillRect(592 + i * 8, 170 + j * 7, 8, 7); }
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 1; ctx.strokeRect(592, 170, 32, 21);
    bar(270, 'A', 34, COL.A);
    // three fixtures left: each card turns through W (+3), D (+1), L (+0) at its own fixed pace
    const R = [['W', 3], ['D', 1], ['L', 0]];
    for (let i = 0; i < 3; i++) { const x = 160 + i * 140, y = 340, ph = t > 0 ? t / (1.6 + 0.35 * i) + i : i, k = Math.floor(ph) % 3, q = fr(ph), sq = t > 0 && q > 0.85 ? Math.abs(Math.cos((q - 0.85) / 0.15 * Math.PI)) : 1, [r, pts] = R[k];
      ctx.save(); ctx.translate(x + 55, y + 50); ctx.scale(1, sq); ctx.fillStyle = '#fff'; U.rr(ctx, -55, -50, 110, 100, 12); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = RES[r]; U.rr(ctx, -49, -44, 98, 16, 6); ctx.fill(); circ(ctx, -20, 2, 13, COL.A); txt(ctx, 'A', -20, 8, '#fff', 14, 'center'); circ(ctx, 20, 2, 13, '#b8bdcb');
      txt(ctx, '+' + pts, 0, 42, INK, 20, 'center'); ctx.restore(); }
    gauge(ctx, v, 9, 1); };
  // R4: two teams level on 25 points trade places in a slow loop; nothing settles which is higher
  const r4 = ctx => { const t = now(), s = ease(0.5 - 0.5 * Math.cos(t * TAU / 8));
    const rows = [{ L:'B', w:9, d:2, l:3, gd:14, p:29, pos:0 }, { L:'A', w:7, d:4, l:3, gd:9, p:25, pos:1 + s }, { L:'C', w:7, d:4, l:3, gd:4, p:25, pos:2 - s }, { L:'D', w:6, d:4, l:4, gd:2, p:22, pos:3 }, { L:'E', w:6, d:2, l:6, gd:-3, p:20, pos:4 }, { L:'F', w:3, d:4, l:7, gd:-11, p:13, pos:5 }];
    table(ctx, rows, 22, 116, 488, 50);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); U.rr(ctx, 16, 116 + 34 + RH - 4, 500, 2 * RH + 8, 12); ctx.stroke(); ctx.setLineDash([]); };
  // R5: the results strip with each match's points; the gauge shows the student's rate
  const r5 = (ctx, v) => { panel(ctx, 26, 130, 650, 370); strip(ctx, 34, 300, 42, true);
    txt(ctx, '25 ÷ 14', 340, 230, VIO, 26, 'center'); gauge(ctx, v, 3, 0.5); };
  // R6: a season of 38 match dots; 14 played, the rest to come; a marker walks along the season
  const r6 = (ctx, v) => { const t = now(), cur = t > 0 ? Math.floor(t / 0.35) % 38 : 13; panel(ctx, 26, 130, 650, 370);
    for (let i = 0; i < 38; i++) { const c = i % 10, r = Math.floor(i / 10), x = 80 + c * 58, y = 190 + r * 70, played = i < 14;
      circ(ctx, x, y, 18, played ? RES[SEASON[i][0]] : '#fff', '#9aa1b2', 2); if (i === cur) circ(ctx, x, y, 25, null, ORG, 3); }
    txt(ctx, '1.8 × 38', 340, 480, VIO, 22, 'center'); gauge(ctx, v, 120, 20); };
  // R7: the same record scored two ways; each result's tokens pulse in turn
  const r7 = (ctx, v) => { const t = now(), k = t > 0 ? Math.floor(t / 1.2) % 3 : -1; panel(ctx, 26, 130, 650, 370);
    [['W', 7, '3', '2'], ['D', 4, '1', '1'], ['L', 3, '0', '0']].forEach(([r, n, now3, old2], i) => { const y = 200 + i * 100, on = i === k;
      for (let j = 0; j < n; j++) circ(ctx, 70 + j * 36, y, 14 * (on ? 1 + 0.12 * Math.sin(fr(t / 1.2) * Math.PI) : 1), RES[r]);
      txt(ctx, '× ' + now3, 360, y + 7, SOFT, 20); line(ctx, 410, y - 14, 410, y + 14, '#c3c8d6', 2); txt(ctx, '× ' + old2, 440, y + 7, VIO, 22); });
    txt(ctx, '3-1-0', 375, 160, SOFT, 16, 'center'); txt(ctx, '2-1-0', 465, 160, VIO, 16, 'center'); gauge(ctx, v, 50, 10); };
  // R8: a table whose rows reorder through a fixed loop of four weeks of results
  const WEEKS = [[29, 25, 27, 22, 18, 13], [30, 28, 27, 23, 18, 16], [33, 29, 28, 23, 21, 16], [33, 32, 29, 24, 24, 17]];
  const r8 = ctx => { const t = now(), ph = t / 2.4, k = Math.floor(ph) % 4, q = t > 0 ? ease((fr(ph) - 0.5) * 2) : 0, a = WEEKS[k], b = WEEKS[(k + 1) % 4], Ls = ['B', 'A', 'C', 'D', 'E', 'F'];
    const P = Ls.map((L, i) => ({ L, p:a[i] + (b[i] - a[i]) * q })); const ord = arr => { const o = Ls.map((L, i) => [arr[i] - i * 0.001, i]).sort((x, y) => y[0] - x[0]); const pos = []; o.forEach(([, i], j) => pos[i] = j); return pos; };
    const pa = ord(a), pb = ord(b); P.forEach((r, i) => { r.pos = pa[i] + (pb[i] - pa[i]) * q; });
    table(ctx, P, 22, 116, 488, 40); };

  /* ================= H181 · League table maths ================= */
  G('w-sport')('H181', 'spsctable', '🏆', 'League Table Maths', 'Points, Goal Difference and Rates: points = 3W + D',
    'A league table ranks teams by <b>points</b>: usually 3 for a win, 1 for a draw and 0 for a loss, so points = 3 × wins + draws. <b>Goal difference</b> is goals scored minus goals conceded, and it can be negative. Teams level on points are usually split by goal difference. A rate such as <b>points per game</b> = points ÷ games played lets you compare teams that have played different numbers of games and predict a season total. "What do we need?" questions are <b>inequalities</b>: to finish above a team you need strictly more points than it can reach. The 3-points-for-a-win rule was brought in to make one win worth more than two draws, so teams attack instead of playing for a draw.',
    'points = 3 × W + 1 × D + 0 × L      GD = scored − conceded      points per game = points ÷ games      season total ≈ rate × games',
    'Multiply each kind of result by its points and add. Goal difference is scored minus conceded. For "what do we need", find the smallest number that beats the target, not one that only ties it.',
    'Make up a season for six friends\' teams (or use a local youth league) and build your own table with points, goal difference and points per game. Then re-rank it with 2 points for a win and see who moves.',
    [ pic('Counting points', 'A win is worth <b>3</b> points, a draw <b>1</b> and a loss <b>0</b>. Our team (A) has <b>7 wins, 4 draws and 3 losses</b>. How many points do we have?', 25, [0, 50, 1, 'our points'],
        '7 × 3 + 4 × 1 + 3 × 0 = 21 + 4 + 0 = 25 points.', r1),
      pic('Goal difference', 'This season we have scored <b>28</b> goals and conceded <b>19</b>. What is our goal difference?', 9, [-20, 20, 1, 'our goal difference'],
        'Goal difference = scored − conceded = 28 − 19 = +9.', r2),
      pic('Catching the leader', 'We have <b>34</b> points. The leader has <b>40</b> and has played all its games. We have <b>3</b> games left. What is the fewest extra points we need to finish <b>above</b> the leader?', 7, [0, 9, 1, 'points needed'],
        'We need more than 40, so at least 41 − 34 = 7 more points, for example two wins and a draw (3 + 3 + 1 = 7). 6 more points would only draw level.', r3),
      chp('Level on points', 'Two teams finish <b>level on points</b>. Under the usual league rule, which one is placed higher?', ['They play one extra match at once', 'The one with better goal difference', 'The name earlier in the alphabet', 'The team with more draws'], 2,
        'Most leagues split teams on the same points by goal difference: the team with the bigger goal difference goes higher (and if that is level too, goals scored).', r4),
      pic('Points per game', 'We have <b>25</b> points from <b>14</b> games. How many points per game is that, to the nearest 0.1?', 1.8, [0, 3, 0.1, 'points per game'],
        '25 ÷ 14 ≈ 1.79 ≈ 1.8 points per game.', r5),
      pic('Season forecast', 'At <b>1.8 points per game</b>, how many points would a team have after a full season of <b>38</b> games, to the nearest whole point?', 68, [0, 120, 1, 'season points'],
        '1.8 × 38 = 68.4 ≈ 68 points.', r6),
      pic('The old system', 'Long ago a win was worth only <b>2</b> points. With the same record of <b>7 wins, 4 draws and 3 losses</b>, how many points would we have had?', 18, [0, 50, 1, 'points (old system)'],
        '7 × 2 + 4 × 1 + 3 × 0 = 14 + 4 + 0 = 18 points, 7 fewer than the 25 under today\'s 3-1-0 system.', r7),
      chp('Why three?', 'Leagues once gave 2 points for a win. Why do most now give <b>3 points for a win</b> and still 1 for a draw?', ['It makes the sums easier to do', 'It rewards going for the win', 'It gives more points for draws', 'It stops any team from losing'], 2,
        'With 3 for a win, two draws (2 points) are worth less than a win and a loss (3 points), so teams gain more by attacking for a win than by playing safe for a draw.', r8) ]);
})();
