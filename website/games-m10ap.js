/* ================= HIGH SCHOOL · Maths · Grade 10 chapter: Arithmetic Progressions (syllabus topic H227) =================
   Equal steps everywhere. Pictures: a ball hopping down a staircase of equal steps, a taxi driving past kilometre posts,
   a theatre whose rows of seats widen by two (first rows drawn, a spotlight sweeping), a frog making the first hops of
   7, 13, 19, … towards a flag at 127, twelve savings jars that rise week by week with coins dropping in, a row of term
   boxes with the 3rd and 7th filled, and balloons carrying odd numbers.
   Eight rounds: which list is an AP, a taxi fare as the 10th term, seats in row 15, all seats in 15 rows, which term is
   127, total savings in 12 weeks, d from the 3rd and 7th terms, and the sum of the first n odd numbers.
   Motion never acts out an answer: the taxi has no meter, the frog makes only the three given hops, the jars show
   each week's amount but never a running total, and the student's value is shown on a gauge with its own scale. */
(() => {
  const CH = 'High School Maths · Grade 10';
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
  /* ---- round pictures ---- */
  // R1: a ball hopping down a staircase of equal steps
  const r1 = ctx => { const t = now(), n = 6, x0 = 70, y0 = 170, w = 66, h = 46; panel(ctx, 30, 120, 470, 376);
    ctx.fillStyle = '#d8c3a5'; ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 0; i < n; i++) { ctx.lineTo(x0 + (i + 1) * w, y0 + i * h); ctx.lineTo(x0 + (i + 1) * w, y0 + (i + 1) * h); } ctx.lineTo(x0, y0 + n * h); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 2; ctx.stroke();
    const N = n - 1, u = fr(t / (0.8 * N)) * N, k = Math.floor(u), q = u - k; circ(ctx, x0 + (k + 0.5 + q) * w, y0 + (k + q) * h - 11 - 34 * Math.sin(Math.PI * q), 11, ORG, '#fff', 2); };
  // R2: a taxi drives along a road past kilometre posts 1 to 10; there is no meter
  const r2 = (ctx, v) => { const t = now(), X = k => 70 + (k - 1) * 64; panel(ctx, 30, 120, 640, 376);
    ctx.fillStyle = '#cfd5e0'; ctx.fillRect(40, 330, 620, 60); ctx.save(); ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 30; line(ctx, 40, 360, 660, 360, '#fff', 3); ctx.restore();
    for (let k = 1; k <= 10; k++) { ctx.fillStyle = '#fff'; U.rr(ctx, X(k) - 15, 270, 30, 30, 6); ctx.fill(); ctx.strokeStyle = GRN; ctx.lineWidth = 2; ctx.stroke(); line(ctx, X(k), 300, X(k), 330, '#5d6475', 3); txt(ctx, String(k), X(k), 291, INK, 15, 'center'); }
    const x = 60 + fr(t / 9) * 600; ctx.fillStyle = '#f2c230'; U.rr(ctx, x - 30, 334, 60, 20, 6); ctx.fill(); U.rr(ctx, x - 18, 322, 32, 14, 5); ctx.fill(); ctx.fillStyle = '#dff0ff'; ctx.fillRect(x - 12, 325, 22, 9);
    [x - 18, x + 18].forEach(cx => circ(ctx, cx, 356, 7, INK));
    txt(ctx, '40', X(1), 240, VIO, 18, 'center'); [2, 3, 4].forEach(k => { ctx.strokeStyle = 'rgba(58,47,176,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(k - 1) + 8, 262); ctx.quadraticCurveTo(X(k) - 32, 222, X(k) - 8, 262); ctx.stroke(); txt(ctx, '+12', X(k) - 32, 228, SOFT, 15, 'center'); });
    gauge(ctx, v, 0, 250, 50); };
  // R3 / R4: a theatre; the first rows of seats widen by two each row; a spotlight sweeps across
  const theatre = ctx => { const t = now(); panel(ctx, 30, 120, 640, 376, 'rgba(60,40,90,.12)');
    ctx.fillStyle = '#7a2f3a'; U.rr(ctx, 160, 132, 380, 40, 8); ctx.fill(); txt(ctx, '★', 350, 160, '#f2c230', 22, 'center');
    for (let r = 0; r < 6; r++) { const n = 20 + 2 * r, y = 200 + r * 36, gap = 14 + r * 0.6, x0 = 350 - (n - 1) * gap / 2;
      for (let i = 0; i < n; i++) { ctx.fillStyle = r === 0 ? '#e0703a' : '#b04a5a'; U.rr(ctx, x0 + i * gap - 5, y - 6, 10, 12, 3); ctx.fill(); }
      txt(ctx, String(r + 1), 52, y + 5, SOFT, 13); }
    txt(ctx, '⋮', 350, 430, SOFT, 26, 'center'); txt(ctx, '15', 52, 472, SOFT, 13);
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#b04a5a'; ctx.lineWidth = 2; U.rr(ctx, 80, 456, 540, 24, 8); ctx.stroke(); ctx.restore(); txt(ctx, '?', 350, 474, '#b04a5a', 18, 'center');
    const sx = 350 + 240 * Math.sin(t * 0.5); const g = ctx.createRadialGradient(sx, 300, 10, sx, 300, 120); g.addColorStop(0, 'rgba(255,240,180,.45)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(40, 180, 620, 300); };
  const r3 = (ctx, v) => { theatre(ctx); gauge(ctx, v, 0, 80, 10); };
  const r4 = (ctx, v) => { theatre(ctx); gauge(ctx, v, 0, 1000, 100); };
  // R5: a frog makes the three given hops 7 → 13 → 19 again and again; a flag stands at 127 far along the line
  const r5 = (ctx, v) => { const t = now(), X = n => 80 + (n - 7) / 120 * 560, y = 360; panel(ctx, 30, 120, 640, 376);
    line(ctx, 60, y, 660, y, INK, 3); [7, 13, 19, 25].forEach(n => { line(ctx, X(n), y - 8, X(n), y + 8, INK, 2); txt(ctx, String(n), X(n), y + 28, n === 25 ? SOFT : INK, 14, 'center'); });
    txt(ctx, '…', X(70), y + 28, SOFT, 18, 'center'); line(ctx, X(127), y - 8, X(127), y + 8, INK, 2); txt(ctx, '127', X(127), y + 28, INK, 15, 'center');
    line(ctx, X(127), y - 8, X(127), y - 80, INK, 3); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(X(127), y - 80); ctx.lineTo(X(127) + 30 + 3 * Math.sin(t * 3), y - 70); ctx.lineTo(X(127), y - 60); ctx.closePath(); ctx.fill();
    const u = t > 0 ? fr(t / 3.6) * 3 : 0, k = Math.floor(u), s = u - k, from = 7 + 6 * Math.min(k, 2), to = k < 2 ? from + 6 : 7, fx = k < 2 ? X(from) + (X(to) - X(from)) * s : X(19), fy = k < 2 ? y - 12 - 40 * Math.sin(Math.PI * s) : y - 12;
    for (let i = 0; i < 2; i++) { ctx.strokeStyle = 'rgba(76,175,106,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(7 + 6 * i), y - 10); ctx.quadraticCurveTo((X(7 + 6 * i) + X(13 + 6 * i)) / 2, y - 80, X(13 + 6 * i), y - 10); ctx.stroke(); txt(ctx, '+6', (X(7 + 6 * i) + X(13 + 6 * i)) / 2, y - 62, GRN, 14, 'center'); }
    ctx.fillStyle = '#4caf6a'; ctx.beginPath(); ctx.ellipse(fx, fy, 13, 9, 0, 0, TAU); ctx.fill(); circ(ctx, fx + 8, fy - 7, 4, '#4caf6a'); circ(ctx, fx + 9, fy - 8, 1.6, INK);
    gauge(ctx, v, 0, 40, 5); };
  // R6: twelve savings jars, each 25 higher than the last, with coins dropping into them in turn
  const r6 = (ctx, v) => { const t = now(); panel(ctx, 30, 120, 640, 376);
    for (let w = 0; w < 12; w++) { const amt = 100 + 25 * w, h = amt / 375 * 240, x = 56 + w * 50, y = 460;
      ctx.fillStyle = 'rgba(200,225,245,.6)'; U.rr(ctx, x, y - 250, 40, 250, 8); ctx.fill(); ctx.strokeStyle = '#8fa8c8'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#f2c230'; U.rr(ctx, x + 4, y - h, 32, h - 2, 5); ctx.fill(); txt(ctx, String(w + 1), x + 20, y + 22, SOFT, 13, 'center');
      const s = fr(t / 2.4 + w / 12); if (t > 0) { ctx.globalAlpha = s < 0.8 ? 1 : (1 - s) * 5; circ(ctx, x + 20, y - 250 + (250 - h) * Math.min(1, s / 0.8) * Math.min(1, s / 0.8), 7, '#f2c230', '#a8742a', 2); ctx.globalAlpha = 1; } }
    txt(ctx, '100', 76, 196, VIO, 15, 'center'); txt(ctx, '+25', 126, 196, SOFT, 14, 'center'); gauge(ctx, v, 0, 5000, 1000); };
  // R7: eight term boxes; the 3rd (16) and 7th (36) are filled; a soft highlight walks along the row
  const r7 = (ctx, v) => { const t = now(), k = fr(t / 6) * 8; panel(ctx, 30, 120, 640, 376);
    for (let i = 0; i < 8; i++) { const x = 60 + i * 74, y = 260, on = Math.abs(k - i - 0.5) < 0.5;
      ctx.fillStyle = (i === 2 || i === 6) ? '#fff4d6' : '#fff'; U.rr(ctx, x, y, 62, 62, 10); ctx.fill(); ctx.strokeStyle = on && t > 0 ? ORG : '#8fa8c8'; ctx.lineWidth = on && t > 0 ? 3 : 2; ctx.stroke();
      txt(ctx, i === 2 ? '16' : i === 6 ? '36' : '?', x + 31, y + 40, i === 2 || i === 6 ? INK : '#b8bdcb', 22, 'center'); txt(ctx, 'a' + ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈'][i], x + 31, y + 88, SOFT, 15, 'center'); }
    for (let i = 0; i < 7; i++) { const a = 60 + i * 74 + 31, b = a + 74; ctx.strokeStyle = 'rgba(58,47,176,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a + 6, 252); ctx.quadraticCurveTo((a + b) / 2, 214, b - 6, 252); ctx.stroke(); txt(ctx, '+d', (a + b) / 2, 222, VIO, 15, 'center'); }
    gauge(ctx, v, 0, 20, 2); };
  // R8: balloons carrying odd numbers float up and drift
  const r8 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376, 'rgba(80,160,220,.1)');
    [1, 3, 5, 7, 9, 11].forEach((n, i) => { const x = 80 + i * 70 + 10 * Math.sin(t * 0.8 + i), y = 330 - 30 * Math.sin(t * 0.6 + i * 1.3) - (i % 2) * 40, col = ['#e0703a', '#3d7fd6', '#4caf6a', '#9b6ad6', '#e0b02c', '#d0566b'][i];
      ctx.strokeStyle = '#8a8f9c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y + 30); ctx.quadraticCurveTo(x + 8, y + 70, x, y + 110); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, 26, 31, 0, 0, TAU); ctx.fill(); txt(ctx, String(n), x, y + 7, '#fff', 20, 'center'); });
    txt(ctx, '1 + 3 + 5 + … = ?', 265, 470, INK, 20, 'center'); };

  /* ================= H227 · Arithmetic progressions ================= */
  G('m-alg')('H227', 'm10ap', '🎭', 'Theatre Seats & Savings', 'Arithmetic Progressions: aₙ = a + (n − 1)d, Sₙ = n/2 [2a + (n − 1)d]',
    'An <b>arithmetic progression</b> (AP) is a list in which you add the same number every time: the <b>common difference</b> d. If the first term is a, the terms are a, a + d, a + 2d, …, so the n-th term is <b>aₙ = a + (n − 1)d</b>. The sum of the first n terms is <b>Sₙ = n/2 [2a + (n − 1)d]</b>, which is the same as n/2 × (first term + last term). The trick is to pair the first and last terms, the second and second-last, and so on: every pair has the same sum. To find which term has a given value, solve a + (n − 1)d = value for n; n must be a whole number. Steady growth such as fares, seat rows and regular savings follows an AP.',
    'aₙ = a + (n − 1)d      Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)      d = aₙ − aₙ₋₁',
    'Find a and d first. For a term, add d one time fewer than the term number. For a total, use n/2 × (first + last).',
    'Look for an AP around you: seats in a stadium, steps on a staircase, a monthly fee that rises by a fixed amount. Write the first five terms and work out the 20th term and the total of the first 20.',
    [ chp('Spot the AP', 'Which list is an <b>arithmetic progression</b>?', ['2, 4, 8, 16, …', '3, 7, 11, 15, …', '1, 4, 9, 16, …', '5, 10, 20, 25, …'], 2,
        '3, 7, 11, 15 goes up by the same amount, 4, every time. 2, 4, 8, 16 doubles; 1, 4, 9, 16 are square numbers; 5, 10, 20, 25 adds 5, then 10, then 5.', r1),
      pic('Taxi fare', 'A taxi charges <b>40</b> for the first km and <b>12</b> for each extra km, so the fares for 1, 2, 3, … km form an AP. What is the fare for <b>10 km</b>?', 148, [0, 250, 1, 'fare for 10 km'],
        'a = 40, d = 12, n = 10: a₁₀ = 40 + (10 − 1) × 12 = 40 + 108 = 148.', r2),
      pic('Row 15', 'A theatre has <b>20</b> seats in the first row, and each row has <b>2</b> more seats than the row in front. How many seats are in row <b>15</b>?', 48, [0, 80, 1, 'seats in row 15'],
        'a₁₅ = 20 + (15 − 1) × 2 = 20 + 28 = 48 seats.', r3),
      pic('Whole theatre', 'The same theatre has <b>15</b> rows (first row <b>20</b> seats, <b>2</b> more in each row). How many seats are there in all?', 510, [0, 1000, 10, 'seats in all 15 rows'],
        'S₁₅ = 15/2 × [2 × 20 + (15 − 1) × 2] = 15/2 × 68 = 510 seats.', r4),
      pic('Which term?', 'Which term of the AP <b>7, 13, 19, …</b> is <b>127</b>?', 21, [1, 40, 1, 'term number n'],
        '7 + (n − 1) × 6 = 127, so (n − 1) × 6 = 120, n − 1 = 20 and n = 21.', r5),
      pic('Weekly savings', 'Mira saves <b>100</b> in week 1, and each week she saves <b>25</b> more than the week before. How much has she saved in total after <b>12 weeks</b>?', 2850, [0, 5000, 25, 'total saved in 12 weeks'],
        'S₁₂ = 12/2 × [2 × 100 + (12 − 1) × 25] = 6 × (200 + 275) = 6 × 475 = 2850.', r6),
      pic('Two terms known', 'In an AP the <b>3rd</b> term is <b>16</b> and the <b>7th</b> term is <b>36</b>. What is the common difference?', 5, [0, 20, 1, 'common difference d'],
        'From the 3rd to the 7th term is 4 steps of d: 4d = 36 − 16 = 20, so d = 5.', r7),
      chp('Odd numbers', 'What is the sum of the first <b>n</b> odd numbers, 1 + 3 + 5 + … ?', ['n²', '2n', 'n(n + 1)', '2n − 1'], 1,
        'The odd numbers are an AP with a = 1 and d = 2: Sₙ = n/2 [2 × 1 + (n − 1) × 2] = n/2 × 2n = n².', r8) ]);
})();
