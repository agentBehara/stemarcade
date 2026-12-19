/* ================= HIGH SCHOOL · Physics · Radiation thickness gauge (syllabus topic H55) =================
   A paper mill checks the sheet's thickness with a radioactive source under it and a counter above it.
   Animated α, β and γ particles: α stops in the paper, β is partly absorbed, γ passes almost untouched.
   Six rounds: which source suits paper, reading a falling count, the calibration line, half-life of the source,
   why γ is no good for paper, and which source suits thick steel. Placed in the Modern Physics section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Nuclei · Radioactivity at Work';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const ACOL = '#d9473f', BCOL = '#3a64c8', GCOL = '#555a6e';
  const group = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  /* ---- pieces of the gauge ---- */
  // a sheet moving to the right; th = thickness in pixels; steel draws a grey plate
  const sheet = (ctx, x0, x1, y, th, steel) => { ctx.fillStyle = steel ? '#9aa1b2' : '#f6f1e4'; ctx.fillRect(x0, y - th / 2, x1 - x0, th); ctx.strokeStyle = steel ? '#5d6475' : '#c9bfa5'; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y - th / 2, x1 - x0, th);
    const off = (now() * 60) % 40; ctx.strokeStyle = steel ? '#7f8696' : '#e2d8bf'; ctx.lineWidth = 1; for (let x = x0 + off; x < x1; x += 40) { ctx.beginPath(); ctx.moveTo(x, y - th / 2 + 1); ctx.lineTo(x - 6, y + th / 2 - 1); ctx.stroke(); }
    const ax = x1 - 30; line(ctx, ax - 30, y - th / 2 - 10, ax, y - th / 2 - 10, SOFT, 2); ctx.fillStyle = SOFT; ctx.beginPath(); ctx.moveTo(ax + 6, y - th / 2 - 10); ctx.lineTo(ax - 2, y - th / 2 - 15); ctx.lineTo(ax - 2, y - th / 2 - 5); ctx.fill(); };
  // a shielded source holder with the trefoil sign
  const source = (ctx, x, y, label, col) => { ctx.fillStyle = '#3b3f4e'; U.rr(ctx, x - 30, y, 60, 34, 6); ctx.fill(); ctx.fillStyle = '#1f2230'; ctx.fillRect(x - 6, y - 4, 12, 8);
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x + 16, y + 17, 8, 0, 7); ctx.fill(); ctx.fillStyle = INK; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + 16, y + 17); ctx.arc(x + 16, y + 17, 7, k * 2.094 - 0.5, k * 2.094 + 0.5); ctx.fill(); }
    txt(ctx, label, x, y + 54, col, 16, 'center'); };
  // a counter box showing counts per second
  const counter = (ctx, x, y, n) => { ctx.fillStyle = '#e9ebf2'; U.rr(ctx, x - 52, y - 4, 104, 40, 8); ctx.fill(); ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#1d2433'; U.rr(ctx, x - 46, y + 2, 92, 28, 5); ctx.fill(); txt(ctx, group(n) + ' /s', x + 40, y + 22, '#6ef0b0', 14, 'right'); };
  // particles from a source at ys up towards a counter at yc through a sheet at yp (sheet thickness th px).
  // kind 'a' stops at the sheet; 'b' gets through with probability pass; 'g' gets through (pass) as wavy rays
  const rays = (ctx, x, ys, yp, yc, kind, pass, seed) => { const n = kind === 'g' ? 4 : 9, t = now();
    for (let i = 0; i < n; i++) { const ph = (t * (kind === 'a' ? 0.55 : 0.8) + hash(i + seed)) % 1, through = hash(i * 7 + seed + Math.floor(t * 0.8 + hash(i + seed))) < pass;
      const stop = kind === 'a' || !through ? yp + 4 : yc + 36, y = ys - ph * (ys - (kind === 'a' ? yp + 4 : yc + 36)), xx = x + (hash(i * 3 + seed) - 0.5) * 22;
      if (y < stop) continue;
      if (kind === 'g') { ctx.strokeStyle = GCOL; ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 0; k <= 18; k++) { const yy = y + k * 1.6; ctx.lineTo(xx + Math.sin(k * 1.2) * 4, yy); } ctx.stroke(); }
      else dot(ctx, xx, y, kind === 'a' ? ACOL : BCOL, kind === 'a' ? 5 : 3.2); } };
  // jittering count rates, like a real counter
  const jit = (base, k) => base ? base + Math.round((Math.sin(now() * 7.3 + k) + Math.sin(now() * 3.1 + 2 * k)) * base * 0.0006) : 0;
  // the close-up: three sources under one sheet; rates [α, β, γ]; pass [β, γ]
  const closeup = (ctx, x0, w, yp, th, rates, pass, steel) => { const xs = [x0 + w / 6, x0 + w / 2, x0 + 5 * w / 6], ys = yp + 110, yc = yp - 120;
    sheet(ctx, x0, x0 + w, yp, th, steel);
    rays(ctx, xs[0], ys, yp + th / 2, yc, 'a', 0, 1); rays(ctx, xs[1], ys, yp + th / 2, yc, 'b', pass[0], 2); rays(ctx, xs[2], ys, yp + th / 2, yc, 'g', pass[1], 3);
    xs.forEach((x, i) => { counter(ctx, x, yc, jit(rates[i], i)); source(ctx, x, ys, T(['α source', 'β source', 'γ source'][i]), [ACOL, BCOL, GCOL][i]); }); };
  // a small line graph of counts against time: data(u) for u in 0…1
  const chart = (ctx, x, y, w, h, lo, hi, data, col, ticks) => { line(ctx, x, y + h, x + w, y + h, SOFT, 2); line(ctx, x, y, x, y + h, SOFT, 2);
    ticks.forEach(v => { const yy = y + h - (v - lo) / (hi - lo) * h; line(ctx, x - 4, yy, x + w, yy, '#e1e3ee', 1); txt(ctx, group(v), x - 8, yy + 5, SOFT, 12, 'right'); });
    ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200, yy = y + h - (data(u) - lo) / (hi - lo) * h; i ? ctx.lineTo(x + u * w, yy) : ctx.moveTo(x, yy); } ctx.stroke(); };
  const caption = (ctx, s, x, y) => txt(ctx, T(s), x, y, SOFT, 14);

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: 0.1 mm copy paper over all three sources
  const r1 = ctx => { caption(ctx, 'copy paper, 0.1 mm thick', 20, 92); closeup(ctx, 20, 480, 300, 8, [0, 596000, 600150], [0.993, 0.9998]); };

  // R2: the β count over the last minute, with a dip
  const r2 = ctx => { closeup(ctx, 20, 480, 210, 8, [0, 596000, 600150], [0.993, 0.9998]);
    caption(ctx, 'β count rate, last minute', 30, 398);
    chart(ctx, 110, 410, 380, 86, 550000, 600000, u => 596000 - (u > 0.45 && u < 0.75 ? 36000 * Math.min(1, Math.min(u - 0.45, 0.75 - u) * 25) : 0) + Math.sin(u * 90) * 900, BCOL, [560000, 596000]); };

  // R3: calibration line: counts = 600 000 − 40 000 × thickness (mm); reading 592 000
  const r3 = (ctx, v) => { const x = 110, y = 120, w = 470, h = 300, C = t => 600000 - 40000 * t, X = t => x + t / 0.4 * w, Y = c => y + h - (c - 582000) / 20000 * h;
    caption(ctx, 'calibration: β count rate against paper thickness', 30, 95);
    line(ctx, x, y + h, x + w, y + h, SOFT, 2); line(ctx, x, y, x, y + h, SOFT, 2);
    [584000, 588000, 592000, 596000, 600000].forEach(c => { line(ctx, x - 4, Y(c), x + w, Y(c), '#e1e3ee', 1); txt(ctx, group(c), x - 8, Y(c) + 5, SOFT, 12, 'right'); });
    [0, 0.1, 0.2, 0.3, 0.4].forEach(t => txt(ctx, fmt(t), X(t), y + h + 20, SOFT, 13, 'center')); txt(ctx, T('thickness (mm)'), x + w, y + h + 40, SOFT, 13, 'right');
    line(ctx, X(0), Y(C(0)), X(0.4), Y(C(0.4)), BCOL, 3);
    ctx.setLineDash([7, 6]); line(ctx, x, Y(592000), x + w, Y(592000), ORG, 2); ctx.setLineDash([]); txt(ctx, T('reading') + ': 592 000 /s', x + w - 4, Y(592000) - 8, ORG, 14, 'right');
    const t = Math.max(0, Math.min(0.4, v)); ctx.setLineDash([4, 5]); line(ctx, X(t), y + h, X(t), Y(C(t)), VIO, 2); ctx.setLineDash([]); dot(ctx, X(t), Y(C(t)), VIO, 7);
    // the sheet edge-on at the chosen thickness (1 mm = 100 px)
    caption(ctx, 'sheet, edge on', 640, 250); sheet(ctx, 640, 920, 300, Math.max(1, t * 100)); };   // the paper runs through the mill at a steady speed

  // R4: the source decays with a half-life of 29 years; marker at the slider's year
  const r4 = (ctx, v) => { const x = 110, y = 130, w = 520, h = 300, X = yr => x + yr / 120 * w, Y = p => y + h - p * h, f = yr => Math.pow(0.5, yr / 29);
    caption(ctx, 'strontium-90 source, half-life 29 years', 30, 100);
    line(ctx, x, y + h, x + w, y + h, SOFT, 2); line(ctx, x, y, x, y + h, SOFT, 2);
    [0, 0.25, 0.5, 0.75, 1].forEach(p => { line(ctx, x - 4, Y(p), x + w, Y(p), '#e1e3ee', 1); txt(ctx, (p * 100) + ' %', x - 8, Y(p) + 5, SOFT, 12, 'right'); });
    [0, 29, 58, 87, 116].forEach(yr => txt(ctx, String(yr), X(yr), y + h + 20, SOFT, 13, 'center')); txt(ctx, T('years'), x + w, y + h + 40, SOFT, 13, 'right');
    ctx.strokeStyle = BCOL; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const yr = i / 200 * 120; i ? ctx.lineTo(X(yr), Y(f(yr))) : ctx.moveTo(X(yr), Y(f(yr))); } ctx.stroke();
    // a small ring rides down the curve at a steady pace, year 0 to 120, and starts again (it never pauses)
    { const u = (now() / 8) % 1, yy = u * 120; ctx.strokeStyle = BCOL; ctx.lineWidth = 2.5; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(yy), Y(f(yy)), 6, 0, 7); ctx.fill(); ctx.stroke(); }
    const yr = Math.max(0, Math.min(120, v)); ctx.setLineDash([4, 5]); line(ctx, X(yr), y + h, X(yr), Y(f(yr)), VIO, 2); ctx.setLineDash([]); dot(ctx, X(yr), Y(f(yr)), VIO, 7); };

  // R5: γ through thin and thick paper: the counts hardly differ
  const r5 = ctx => { caption(ctx, 'γ source under thin and thick paper', 20, 92);
    [[140, 6, 600150, '0.1 mm'], [380, 18, 600120, '0.3 mm']].forEach(([x, th, n, lab], i) => { ctx.save(); ctx.beginPath(); ctx.rect(x - 110, 100, 220, 380); ctx.clip(); sheet(ctx, x - 110, x + 110, 300, th); ctx.restore();
      rays(ctx, x, 410, 300 + th / 2, 180, 'g', 0.9998, 5 + i); counter(ctx, x, 180, jit(n, i)); source(ctx, x, 410, T('γ source'), GCOL); txt(ctx, lab, x, 280 - th, INK, 15, 'center'); }); };

  // R6: a 5 mm steel plate over the three sources
  const r6 = ctx => { caption(ctx, 'steel plate, 5 mm thick', 20, 92); closeup(ctx, 20, 480, 300, 26, [0, 0, 410000], [0, 0.68], true); };

  /* ================= H55 · Radiation thickness gauge ================= */
  G('modern')('H55', 'hsgauge', '📄', 'Paper Mill Gauge', 'Penetrating Power of α, β and γ Radiation',
    'α, β and γ radiation differ in how far they get through matter. <b>α particles</b> (helium nuclei) are stopped by a sheet of paper or a few cm of air. <b>β particles</b> (fast electrons) pass through paper but are stopped by a few mm of aluminium, and thicker paper absorbs <b>more of them</b>. <b>γ rays</b> pass through paper almost untouched and need thick lead or concrete. A thickness gauge needs radiation whose count changes noticeably with the thickness: <b>β for paper and plastic film</b>, <b>γ for thick steel</b>. The source must have a <b>long half-life</b> so its count rate stays steady; after n half-lives, the activity is (½)ⁿ of the start.',
    'α: stopped by paper      β: stopped by a few mm of aluminium      γ: reduced by thick lead or concrete      activity after n half-lives = (½)ⁿ × start',
    'Ask how much the count rate changes when the sheet gets a little thicker. If it drops to zero, or hardly changes at all, that source cannot measure thickness.',
    'Hold a sheet of paper over a phone torch, then two, then three. Less light gets through each time: β counters work the same way, counting how many particles get through.',
    [ chp('Pick the source', 'The mill makes copy paper about <b>0.1 mm</b> thick. Which source can check the thickness?', ['β source', 'α source', 'γ source', 'Any of them'], 1,
        'α is stopped completely by the paper, so its counter reads 0 whatever the thickness. γ hardly notices the paper. β is partly absorbed, so its count rate changes when the thickness changes.', r1),
      chp('Reading the record', 'For a few seconds the β count rate falls from <b>596 000</b> per second to about <b>560 000</b> per second. What happened?', ['The paper got thicker', 'The paper got thinner', 'The source suddenly lost half its atoms', 'The paper stopped moving'], 1,
        'A thicker sheet absorbs more β particles, so fewer reach the counter. Thinner paper would make the count rise; the source decays far too slowly to change in seconds.', r2),
      pic('Use the calibration', 'With no paper the β counter reads <b>600 000</b>/s, and each <b>0.1 mm</b> of paper lowers it by <b>4 000</b>/s. The reading is now <b>592 000</b>/s. Set the paper thickness.', 0.2, [0, 0.4, 0.01, 'thickness (mm)'],
        'The drop is 600 000 − 592 000 = 8 000 /s, which is 2 × 4 000, so the paper is 2 × 0.1 = 0.2 mm thick: twice as thick as it should be.', r3),
      pic('Half-life of the source', 'The gauge uses strontium-90, half-life <b>29 years</b>. The firm replaces it when its count rate is down to <b>a quarter</b>. After how many years?', 58, [0, 120, 1, 'years'],
        'A quarter is ½ × ½: two half-lives. 2 × 29 = 58 years. A long half-life keeps the count rate steady from day to day, so the gauge only sees changes in the paper.', r4),
      chp('Why not γ?', 'Why is a <b>γ source</b> no good for checking paper?', ['Count barely changes: γ passes through', 'Paper stops γ completely', 'Counters cannot detect γ', 'γ makes the paper radioactive'], 1,
        'Going from 0.1 mm to 0.3 mm of paper changes the γ count by only a few dozen out of 600 000: lost in the random scatter. A gauge needs a count that moves clearly with thickness.', r5),
      chp('Steel mill', 'A steel mill rolls plates about <b>5 mm</b> thick. Which source should its gauge use?', ['γ source', 'β source', 'α source', 'None: radiation cannot pass steel'], 1,
        '5 mm of steel stops α and β completely, so their counters read 0. γ is partly absorbed, so its count rate falls as the steel gets thicker: just right for a gauge.', r6) ]);
})();
