/* ================= HIGH SCHOOL · Algebra: partial fractions (syllabus topic H42) =================
   Six rounds on a "fraction splitter" machine: one big fraction drops in, the cover-up trick runs inside,
   and simple pieces come out. Two linear factors (A and B), three linear factors, a repeated factor,
   an improper fraction (divide first) and an irreducible quadratic factor.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Algebra';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const tw = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const GRN2 = '#1e9e63', PIPE = '#c9bdf2';
  // a gear of radius R turned by angle a
  const gear = (ctx, x, y, R, a, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const r = i % 2 ? R : R * 0.74, t0 = i * Math.PI / 8, t1 = (i + 1) * Math.PI / 8; ctx.lineTo(r * Math.cos(t0), r * Math.sin(t0)); ctx.lineTo(r * Math.cos(t1), r * Math.sin(t1)); }
    ctx.closePath(); ctx.fill(); ctx.fillStyle = '#efeaff'; ctx.beginPath(); ctx.arc(0, 0, R * 0.3, 0, 7); ctx.fill(); ctx.restore(); };
  // dots running along a polyline (fraction "material" moving through the pipes)
  const flow = (ctx, pts, col, n = 3, speed = 1400) => { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
    const t0 = ((ANIM_NOW() * 1000) % speed) / speed; for (let k = 0; k < n; k++) { let s = ((k + t0) / n) * L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? s / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, 5); } };
  const pipe = (ctx, pts) => { ctx.strokeStyle = PIPE; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); flow(ctx, pts, VIO); };
  /* a stacked fraction centred at x with its bar at y; bot is a list of [text, colour] factors, cover = index of a covered factor */
  const frac = (ctx, x, y, top, bot, size, cover = -1, topCol = INK) => {
    const ws = bot.map(([s]) => tw(ctx, s, size)), wb = ws.reduce((a, b) => a + b, 0), w = Math.max(tw(ctx, top, size), wb) + 16;
    U.text(ctx, top, x, y - 10, { align:'center', size, color:topCol }); line(ctx, x - w / 2, y, x + w / 2, y, INK, 3);
    let bx = x - wb / 2; bot.forEach(([s, c], i) => { U.text(ctx, s, bx, y + size + 6, { size, color:c });
      if (i === cover) { ctx.fillStyle = '#ffc44d'; U.rr(ctx, bx - 4, y + 6, ws[i] + 8, size + 10, 6); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
        U.text(ctx, '✋', bx + ws[i] / 2, y + size + 2, { align:'center', size:size - 2 }); }
      bx += ws[i]; }); };
  /* the whole machine. o = { top, bot, cover, lines:[[text, colour, size]], pieces:[[tag, top, bot:[text, colour], state]], wide } ; state: ask / know / unk */
  const splitter = (ctx, o, val) => {
    const X0 = o.wide ? 40 : 20, X1 = 460, cx = (X0 + X1) / 2;
    // input card
    ctx.fillStyle = '#fff'; U.rr(ctx, X0, 86, X1 - X0, 106, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    frac(ctx, cx, 136, o.top, o.bot, 24, o.cover);
    // funnel into the machine
    ctx.fillStyle = '#d9d0f7'; ctx.beginPath(); ctx.moveTo(cx - 60, 192); ctx.lineTo(cx + 60, 192); ctx.lineTo(cx + 24, 222); ctx.lineTo(cx - 24, 222); ctx.closePath(); ctx.fill();
    // machine body with gears and the cover-up steps
    const MY = 222, MH = o.wide ? 128 : 122; ctx.fillStyle = '#efeaff'; U.rr(ctx, X0, MY, X1 - X0, MH, 18); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.stroke();
    const a = (ANIM_NOW() * 1000 / 700); gear(ctx, X0 + 34, MY + 38, 20, a, '#a58cf5'); gear(ctx, X0 + 52, MY + 80, 16, -a * 1.25 + 0.3, '#c4b3fa');
    (typeof o.lines === 'function' ? o.lines() : o.lines).forEach(([s, c, z], i) => U.text(ctx, s, X0 + 84, MY + 36 + i * 36, { size:z || 19, color:c || INK }));
    // output pieces
    const P = o.pieces, n = P.length;
    const card = (x, y, w, h, [tag, top, bot, st]) => { const ask = st === 'ask';
      ctx.fillStyle = ask ? '#fff1d6' : st === 'know' ? '#e5f7ee' : '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = ask ? ORG : st === 'know' ? GRN2 : '#c9c1e0'; ctx.lineWidth = ask ? 4 : 2; ctx.stroke();
      const sz = n === 3 ? 18 : 21, fx = x + w / 2 + (tag && o.wide ? 14 : 0);
      if (tag && o.wide) U.text(ctx, tag, x + 22, y + h / 2 + 8, { size:20, color:SOFT });
      if (bot) frac(ctx, fx, y + h / 2 + (n === 3 ? 2 : -4), top, [bot], sz, -1, ask ? ORG : st === 'know' ? GRN2 : INK);
      else U.text(ctx, top, fx, y + h / 2 + 8, { align:'center', size:sz + 3, color:ask ? ORG : INK }); };
    const show = p => [p[0], p[1] == null ? val : p[1], p[2], p[3]];
    if (o.wide) { const h = n === 3 ? 74 : 84, ys = n === 3 ? [256, 356, 456] : [272, 418], px = 560, pw = 340;
      pipe(ctx, [[X1, MY + 64], [510, MY + 64]]); pipe(ctx, [[510, ys[0]], [510, ys[n - 1]]]); ys.forEach(y => pipe(ctx, [[510, y], [px, y]]));
      ys.forEach((y, i) => { card(px, y - h / 2, pw, h, show(P[i])); if (i) U.text(ctx, '+', px + pw / 2, (ys[i - 1] + y) / 2 + 9, { align:'center', size:26, color:VIO }); }); }
    else { const gap = 26, w = (X1 - X0 - gap * (n - 1)) / n, y = 392, h = 96, bot = MY + MH;
      for (let i = 0; i < n; i++) { const x = X0 + i * (w + gap); pipe(ctx, [[x + w / 2, bot], [x + w / 2, y]]); card(x, y, w, h, show(P[i])); if (i) U.text(ctx, '+', x - gap / 2, y + h / 2 + 9, { align:'center', size:24, color:VIO }); } }
    if (o.foot) U.text(ctx, o.foot, o.wide ? 40 : 20, 512, { size:15, color:SOFT }); };
  // cover-up steps shown inside the machine: which factor, which x, what is left (not yet worked out)
  const steps = (fac, x, rest) => () => [['✋ ' + T('cover') + ':  ' + fac, ORG], ['x = ' + x + '   →   ' + T('what is left') + ':', INK, 18], [rest, VIO, 20]];
  // a four-way choice with the machine on the left; the chosen option goes into the asked piece
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, o) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { splitter(ctx, o, p.o ? opts[p.o - 1] : '?'); pchoices(ctx, opts, p.o); } });
  const spic = (t, m, ans, c, why, o) => pic(t, m, ans, c, why, (ctx, v) => splitter(ctx, Object.assign({ wide:true }, o), fmt(v)));

  const F1 = { top:'5x + 1', bot:[['(x + 1)', BLU], ['(x − 1)', ORG]] };
  const F3 = { top:'2x² − 10x + 6', bot:[['(x − 1)', BLU], ['(x − 2)', ORG], ['(x + 1)', GRN2]] };

  /* ================= H42 · Partial fractions ================= */
  G('m-alg')('H42', 'hspf', '🧩', 'Fraction Splitter', 'Partial Fractions',
    'A fraction whose bottom is a product of factors can be <b>split into partial fractions</b>: one simple piece for each factor. A linear factor (x − a) gets a piece A/(x − a), and the <b>cover-up trick</b> finds A at once: cover (x − a) in the original fraction and put x = a into what is left. A repeated factor (x − a)² needs two pieces, A/(x − a) + B/(x − a)², and a quadratic factor that cannot be factorised, such as x² + 1, gets a piece (Ax + B)/(x² + 1). If the degree of the top is not lower than the degree of the bottom, <b>divide first</b> and split only the proper fraction that is left.',
    'over (x − a): cover (x − a), put x = a      (x − a)² → A/(x − a) + B/(x − a)²      x² + 1 → (Ax + B)/(x² + 1)      degree of top ≥ degree of bottom → divide first',
    'Find the x that makes the factor zero, cover that factor, and put this x into everything that is left. Before you start, check that the top has a lower degree than the bottom.',
    'Add 2/(x + 1) + 3/(x − 1) back into one fraction and check that you get (5x + 1)/((x + 1)(x − 1)).',
    [ spic('Cover up for A', 'Split <b>(5x + 1) ÷ ((x + 1)(x − 1))</b> into A/(x + 1) + B/(x − 1). Cover the factor <b>(x + 1)</b> and put <b>x = −1</b> into what is left. What is <b>A</b>?', 2, [-6, 6, 1, 'A'],
        'Covering (x + 1) leaves (5x + 1) ÷ (x − 1). At x = −1 this is (−5 + 1) ÷ (−1 − 1) = −4 ÷ −2 = 2, so A = 2.',
        Object.assign({ cover:0, lines:steps('(x + 1)', '−1', '(5x + 1) ÷ (x − 1)'), pieces:[['A', null, ['x + 1', BLU], 'ask'], ['B', 'B', ['x − 1', ORG], 'unk']] }, F1)),
      spic('Cover up for B', 'Now find <b>B</b> in the same split. Cover <b>(x − 1)</b> and put <b>x = 1</b> into what is left.', 3, [-6, 6, 1, 'B'],
        'Covering (x − 1) leaves (5x + 1) ÷ (x + 1). At x = 1 this is 6 ÷ 2 = 3, so B = 3. Check: 2(x − 1) + 3(x + 1) = 5x + 1.',
        Object.assign({ cover:1, lines:steps('(x − 1)', '1', '(5x + 1) ÷ (x + 1)'), pieces:[['A', '2', ['x + 1', BLU], 'know'], ['B', null, ['x − 1', ORG], 'ask']] }, F1)),
      spic('Three pieces', 'The machine splits <b>(2x² − 10x + 6) ÷ ((x − 1)(x − 2)(x + 1))</b> into A/(x − 1) + B/(x − 2) + C/(x + 1). Use the cover-up trick to find <b>B</b>.', -2, [-6, 6, 1, 'B'],
        'Cover (x − 2) and put x = 2 into the rest: (8 − 20 + 6) ÷ ((2 − 1)(2 + 1)) = −6 ÷ 3 = −2. In the same way A = 1 and C = 3.',
        Object.assign({ cover:1, lines:steps('(x − 2)', '2', '(2x² − 10x + 6) ÷ ((x − 1)(x + 1))'), pieces:[['A', 'A', ['x − 1', BLU], 'unk'], ['B', null, ['x − 2', ORG], 'ask'], ['C', 'C', ['x + 1', GRN2], 'unk']] }, F3)),
      chp('Repeated factor', 'Split <b>1 ÷ ((x − 1)²(x + 2))</b> into A/(x − 1) + B/(x − 1)² + C/(x + 2). Cover <b>(x − 1)²</b> and put <b>x = 1</b>. What is <b>B</b>, the number over (x − 1)²?',
        ['1/3', '1/9', '−1/9', '3'], 1,
        'Covering (x − 1)² leaves 1 ÷ (x + 2), which is 1/3 at x = 1. The trick only gives the top power: C = 1/9 comes from x = −2, and A = −1/9 needs one more step, because A + C = 0.',
        { top:'1', bot:[['(x − 1)²', ORG], ['(x + 2)', BLU]], cover:0, lines:steps('(x − 1)²', '1', '1 ÷ (x + 2)'), pieces:[['', 'A', ['x − 1', ORG], 'unk'], ['', null, ['(x − 1)²', ORG], 'ask'], ['', 'C', ['x + 2', BLU], 'unk']] }),
      chp('Divide first', 'The fraction <b>(x³ + 2x² + 1) ÷ ((x − 1)(x + 1))</b> has a top of degree 3 and a bottom of degree 2, so it is improper. Divide first: what is the <b>polynomial part</b>?',
        ['x', 'x + 2', 'x − 2', 'x + 3'], 2,
        'The bottom is x² − 1, and x³ + 2x² + 1 = (x + 2)(x² − 1) + (x + 3). So the polynomial part is x + 2, and the proper fraction left over is (x + 3) ÷ (x² − 1).',
        { top:'x³ + 2x² + 1', bot:[['(x − 1)', BLU], ['(x + 1)', ORG]], lines:() => [[T('degree') + ':  3 ≥ 2', INK, 18], ['→  ' + T('divide first'), ORG], ['(x³ + 2x² + 1) ÷ (x² − 1)', VIO, 20]], pieces:[['', null, null, 'ask'], ['', 'R(x)', ['(x − 1)(x + 1)', INK], 'unk']] }),
      spic('Quadratic factor', 'x² + 1 cannot be factorised, so it gets a piece (Ax + B)/(x² + 1). Split <b>(5x² − x + 2) ÷ ((x² + 1)(x − 1))</b> into (Ax + B)/(x² + 1) + C/(x − 1). Find <b>C</b>.', 3, [-6, 6, 1, 'C'],
        'Cover (x − 1) and put x = 1: (5 − 1 + 2) ÷ (1 + 1) = 6 ÷ 2 = 3, so C = 3. Comparing the rest gives A = 2 and B = 1.',
        { top:'5x² − x + 2', bot:[['(x² + 1)', GRN2], ['(x − 1)', ORG]], cover:1, lines:steps('(x − 1)', '1', '(5x² − x + 2) ÷ (x² + 1)'), pieces:[['', 'Ax + B', ['x² + 1', GRN2], 'unk'], ['C', null, ['x − 1', ORG], 'ask']] }) ]);
})();
