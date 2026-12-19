/* ================= MIDDLE SCHOOL · Maths · Grade 8 chapter: Factorisation & Identities (syllabus topic H225) =================
   Area models and algebra tiles. Pictures: x² tiles and x bars bobbing, a 23 × 23 square split into a², ab, ab, b²
   that breathes apart and together, a 100 × 100 square with 1-wide strips sliding off, the a² − b² rearrangement
   (a strip swings round to make an (a + b) by (a − b) rectangle), a square with a corner square cut out, a 2 × 2 grid
   of xy, 5x, 3y and 15, loose tiles for x² + 10x + 25, and a square plot with a pond and a swimming duck.
   Eight rounds: the common factor of 12x² + 18x, 23² by (a + b)², 99² by (a − b)², 103 × 97 by a² − b², which is
   x² − 49, a grouped expression at x = 7, y = 15, which is x² + 10x + 25, and land area 65² − 35².
   Motion never acts out an answer: pieces move in fixed loops that are the same for every slider value, no running
   total is drawn, and the student's value appears only in the badge. */
(() => {
  const CH = 'Middle School Maths · Grade 8';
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
  const C = { sq:'#7fb2e6', bar:'#8fd19e', one:'#f3c86a', cut:'#f2a0a0', edge:'#4a5a7a' };
  // a labelled rectangle
  const box = (ctx, x, y, w, h, fill, label, size = 22) => { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.edge; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); if (label && w > 18 && h > 18) txt(ctx, label, x + w / 2, y + h / 2 + size * 0.36, INK, size, 'center'); };
  const brace = (ctx, x0, y0, x1, y1, s, col = SOFT) => { line(ctx, x0, y0, x1, y1, col, 2); txt(ctx, s, (x0 + x1) / 2 + (y0 === y1 ? 0 : -10), (y0 + y1) / 2 + (y0 === y1 ? -8 : 5), col, 16, y0 === y1 ? 'center' : 'right'); };
  const breathe = (per = 4) => 0.5 - 0.5 * Math.cos(now() * TAU / per);

  /* ---- round pictures ---- */
  // R1: twelve x² tiles and eighteen x bars, bobbing in a travelling wave
  const r1 = ctx => { const t = now(); panel(ctx, 30, 120, 640, 376);
    for (let i = 0; i < 12; i++) { const x = 60 + (i % 6) * 52, y = 150 + Math.floor(i / 6) * 56 + 3 * Math.sin(t * 2 - i * 0.5); box(ctx, x, y, 44, 44, C.sq, 'x²', 15); }
    for (let i = 0; i < 18; i++) { const x = 400 + (i % 3) * 82, y = 150 + Math.floor(i / 3) * 24 + 2 * Math.sin(t * 2 - i * 0.4); box(ctx, x, y, 72, 16, C.bar); }
    txt(ctx, '12 × x²', 210, 300, INK, 20, 'center'); txt(ctx, '18 × x', 520, 316, INK, 20, 'center');
    txt(ctx, '12x² + 18x', 340, 420, VIO, 30, 'center'); };
  // R2: a 23 × 23 square as a² + ab + ab + b², the four pieces breathing apart and back
  const r2 = ctx => { const e = 12 * breathe(4), x0 = 150, y0 = 142, A = 290, B = 44; panel(ctx, 30, 120, 640, 376);
    box(ctx, x0, y0, A, A, C.sq, 'a²', 28); box(ctx, x0 + A + e, y0, B, A, C.bar, 'ab', 18); box(ctx, x0, y0 + A + e, A, B, C.bar, 'ab', 18); box(ctx, x0 + A + e, y0 + A + e, B, B, C.one, 'b²', 16);
    brace(ctx, x0, y0 - 10, x0 + A, y0 - 10, 'a = 20'); brace(ctx, x0 + A + e, y0 - 10, x0 + A + e + B, y0 - 10, '3');
    brace(ctx, x0 - 10, y0, x0 - 10, y0 + A, '20'); brace(ctx, x0 - 10, y0 + A + e, x0 - 10, y0 + A + e + B, 'b = 3'); };
  // R3: (a − b)²: a 100 × 100 square; strips 1 wide (drawn wider) slide off the right and the bottom and back; the corner overlap is shaded
  const r3 = ctx => { const e = 26 * breathe(5), x0 = 140, y0 = 140, A = 320, B = 34; panel(ctx, 30, 120, 640, 376);
    box(ctx, x0, y0, A - B, A - B, C.sq, '(a − b)²', 26);
    ctx.globalAlpha = 0.85; box(ctx, x0 + A - B + e, y0, B, A, C.cut); box(ctx, x0, y0 + A - B + e, A, B, C.cut); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(160,60,60,.35)'; ctx.fillRect(x0 + A - B + e, y0 + A - B + e, B, B);
    brace(ctx, x0, y0 - 10, x0 + A, y0 - 10, 'a = 100'); brace(ctx, x0 + A + e + 14, y0 + A - B + e, x0 + A + e + 14, y0 + A + e, '');
    txt(ctx, 'b = 1', x0 + A + e + 22, y0 + A - B / 2 + e + 5, SOFT, 16); };
  // R4: a² − b²: a square with a corner cut out; the right-hand strip swings down to make an (a + b) by (a − b) rectangle, then back
  const r4 = ctx => { const t = now(), x0 = 140, y0 = 140, A = 260, B = 70, k = ease((breathe(6) - 0.15) / 0.7); panel(ctx, 30, 120, 640, 376);
    ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 12; ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2; ctx.strokeRect(x0 + A - B, y0, B, B); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    box(ctx, x0, y0, A - B, A, C.sq, '', 20);
    const c1 = [x0 + A - B + B / 2, y0 + B + (A - B) / 2], c2 = [x0 + (A - B) / 2, y0 + A + B / 2], cx = c1[0] + (c2[0] - c1[0]) * k, cy = c1[1] + (c2[1] - c1[1]) * k;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2 * k); box(ctx, -B / 2, -(A - B) / 2, B, A - B, C.bar); ctx.restore();
    brace(ctx, x0, y0 - 10, x0 + A, y0 - 10, 'a'); brace(ctx, x0 + A - B, y0 + B + 14 - 14, x0 + A, y0 + B + 14 - 14, ''); txt(ctx, 'b', x0 + A - B / 2, y0 + B / 2 + 6, SOFT, 18, 'center');
    txt(ctx, 'a² − b²', 560, 250, INK, 26, 'center'); txt(ctx, '(a + b)(a − b)', 560, 300, VIO, 24, 'center'); txt(ctx, '103 × 97', 560, 380, INK, 24, 'center'); };
  // R5: a big square with a smaller corner square cut away, the cut edge shimmering
  const r5 = ctx => { const t = now(), x0 = 90, y0 = 150, A = 320, B = 150; panel(ctx, 30, 120, 470, 376);
    ctx.fillStyle = C.sq; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + A - B, y0); ctx.lineTo(x0 + A - B, y0 + B); ctx.lineTo(x0 + A, y0 + B); ctx.lineTo(x0 + A, y0 + A); ctx.lineTo(x0, y0 + A); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.edge; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.setLineDash([8, 6]); ctx.lineDashOffset = -t * 12; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.strokeRect(x0 + A - B, y0, B, B); ctx.restore();
    txt(ctx, 'x²', x0 + (A - B) / 2, y0 + A / 2 + 30, INK, 30, 'center'); txt(ctx, '49', x0 + A - B / 2, y0 + B / 2 + 8, RED, 24, 'center');
    brace(ctx, x0, y0 + A + 16, x0 + A, y0 + A + 16, ''); txt(ctx, 'x', x0 + A / 2, y0 + A + 36, SOFT, 18, 'center'); txt(ctx, '7', x0 + A - B / 2, y0 - 8, RED, 16, 'center'); };
  // R6: xy + 5x + 3y + 15 as a 2 × 2 grid of rectangles, breathing apart and together
  const r6 = ctx => { const e = 14 * breathe(4.5), x0 = 130, y0 = 150, X = 230, Y = 200, P = 70, Q = 90; panel(ctx, 30, 120, 640, 376);
    box(ctx, x0, y0, X, Y, C.sq, 'xy', 26); box(ctx, x0 + X + e, y0, P, Y, C.bar, '3y', 20); box(ctx, x0, y0 + Y + e, X, Q, C.bar, '5x', 20); box(ctx, x0 + X + e, y0 + Y + e, P, Q, C.one, '15', 20);
    brace(ctx, x0, y0 - 10, x0 + X, y0 - 10, 'x'); brace(ctx, x0 + X + e, y0 - 10, x0 + X + e + P, y0 - 10, '3'); brace(ctx, x0 - 10, y0, x0 - 10, y0 + Y, 'y'); brace(ctx, x0 - 10, y0 + Y + e, x0 - 10, y0 + Y + e + Q, '5'); };
  // R7: one x² tile, ten x bars and twenty-five unit tiles, drifting loosely
  const r7 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376);
    box(ctx, 60 + 4 * Math.sin(t), 150 + 4 * Math.cos(t * 0.8), 110, 110, C.sq, 'x²', 26);
    for (let i = 0; i < 10; i++) box(ctx, 200 + (i % 2) * 140 + 3 * Math.sin(t * 1.3 + i), 150 + Math.floor(i / 2) * 32 + 2 * Math.cos(t + i), 120, 20, C.bar);
    for (let i = 0; i < 25; i++) box(ctx, 80 + (i % 5) * 34 + 2 * Math.sin(t * 1.7 + i), 320 + Math.floor(i / 5) * 32 + 2 * Math.cos(t * 1.4 + i), 24, 24, C.one);
    txt(ctx, 'x² + 10x + 25', 380, 420, VIO, 22, 'center'); };
  // R8: a square plot of grass with a square pond; a duck paddles round the pond, ripples spread
  const r8 = ctx => { const t = now(), x0 = 140, y0 = 140, A = 330, B = 178, px = x0 + (A - B) / 2, py = y0 + (A - B) / 2; panel(ctx, 30, 120, 640, 376);
    ctx.fillStyle = '#a9d98a'; ctx.fillRect(x0, y0, A, A); ctx.strokeStyle = '#5e8c3a'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, A, A);
    ctx.fillStyle = '#8cc8ef'; ctx.fillRect(px, py, B, B); ctx.strokeStyle = '#3f7fb0'; ctx.strokeRect(px, py, B, B);
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, B, B); ctx.clip(); for (let i = 0; i < 3; i++) { const r = fr(t / 3 + i / 3) * 90; circ(ctx, px + B / 2, py + B / 2, r, null, 'rgba(255,255,255,' + (0.6 * (1 - r / 90)).toFixed(2) + ')', 2); } ctx.restore();
    const a = t * 0.5, dx = px + B / 2 + 55 * Math.cos(a), dy = py + B / 2 + 55 * Math.sin(a); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(dx, dy, 14, 9, a + Math.PI / 2, 0, TAU); ctx.fill(); circ(ctx, dx + 10 * Math.cos(a + Math.PI / 2), dy + 10 * Math.sin(a + Math.PI / 2), 6, '#2e7d32');
    brace(ctx, x0, y0 - 10, x0 + A, y0 - 10, '65 m'); brace(ctx, px, py + B + 14, px + B, py + B + 14, ''); txt(ctx, '35 m', px + B / 2, py + B + 34, '#2f4f6f', 16, 'center'); };

  /* ================= H225 · Factorisation & identities ================= */
  G('ms-alg')('H225', 'm8factor', '🧱', 'Algebra Tile Workshop', 'Factorisation & Algebraic Identities',
    '<b>Factorising</b> means writing an expression as a product, the reverse of expanding. First take out the <b>common factor</b>: the HCF of the numbers and of the letters. Three <b>identities</b> are true for every a and b: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b² and a² − b² = (a + b)(a − b). Each one can be seen as an area: cut a square into pieces, or move a strip to make a rectangle. With four terms, try <b>grouping</b> them in pairs that share a factor. The identities also make mental arithmetic quick when a number is close to a round number.',
    '(a + b)² = a² + 2ab + b²      (a − b)² = a² − 2ab + b²      a² − b² = (a + b)(a − b)      ax + ay = a(x + y)',
    'Look for a common factor first. Then see if the expression matches one of the three identities. For mental sums, split a number into a round number plus or minus a small one.',
    'Cut a square of paper, then cut a smaller square from one corner. Rearrange the two leftover pieces into one rectangle and measure it to check a² − b² = (a + b)(a − b).',
    [ pic('Common factor', 'Factorise <b>12x² + 18x</b> as <b>?x(2x + 3)</b>. What number goes in front?', 6, [1, 12, 1, 'number taken out'],
        'The HCF of 12 and 18 is 6, and both terms contain x, so 12x² + 18x = 6x(2x + 3).', r1),
      pic('Square of 23', 'Use <b>(a + b)² = a² + 2ab + b²</b> with <b>a = 20</b> and <b>b = 3</b> to find <b>23²</b>.', 529, [400, 700, 1, 'square of 23'],
        '23² = 20² + 2 × 20 × 3 + 3² = 400 + 120 + 9 = 529.', r2),
      pic('Square of 99', 'Use <b>(a − b)² = a² − 2ab + b²</b> with <b>a = 100</b> and <b>b = 1</b> to find <b>99²</b>.', 9801, [9500, 10000, 1, 'square of 99'],
        '99² = 100² − 2 × 100 × 1 + 1² = 10000 − 200 + 1 = 9801.', r3),
      pic('Near a hundred', 'Use <b>(a + b)(a − b) = a² − b²</b> to find <b>103 × 97</b>.', 9991, [9900, 10100, 1, 'product of 103 and 97'],
        '103 × 97 = (100 + 3)(100 − 3) = 100² − 3² = 10000 − 9 = 9991.', r4),
      chp('Difference of squares', 'Which expression is equal to <b>x² − 49</b>?', ['(x − 7)²', '(x + 7)(x − 7)', '(x − 49)(x + 1)', '(x + 7)²'], 2,
        'x² − 49 = x² − 7², and a² − b² = (a + b)(a − b), so x² − 49 = (x + 7)(x − 7). The squares (x − 7)² and (x + 7)² both have an x term.', r5),
      pic('Grouping', 'By grouping, <b>xy + 5x + 3y + 15 = (x + 3)(y + 5)</b>. Find its value when <b>x = 7</b> and <b>y = 15</b>.', 200, [0, 400, 5, 'value of the expression'],
        'xy + 5x + 3y + 15 = x(y + 5) + 3(y + 5) = (x + 3)(y + 5) = (7 + 3)(15 + 5) = 10 × 20 = 200.', r6),
      chp('Perfect square', 'Which is the factorised form of <b>x² + 10x + 25</b>?', ['(x + 5)²', '(x + 25)(x + 1)', '(x + 10)(x + 5)', '(x − 5)²'], 1,
        'x² + 10x + 25 = x² + 2 × x × 5 + 5², which matches (a + b)² with a = x and b = 5, so it is (x + 5)².', r7),
      pic('Pond in a plot', 'A square plot of side <b>65 m</b> has a square pond of side <b>35 m</b>. Use <b>a² − b² = (a + b)(a − b)</b> to find the land area <b>without</b> the pond.', 3000, [0, 5000, 50, 'land area (m²)'],
        '65² − 35² = (65 + 35)(65 − 35) = 100 × 30 = 3000 m².', r8) ]);
})();
