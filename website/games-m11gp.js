/* ================= HIGH SCHOOL · Maths · Grade 11 chapter: Geometric Sequences & Series (syllabus topic H228) =================
   Multiply by the same ratio each step. Pictures: bacteria in a dish splitting in a fixed loop, a scooter with its value
   bar for year 0 and dashed bars for later years, a message tree whose first three levels pulse, a ball whose bounces
   shrink by 2/3, an hourglass, a 4 by 16 rectangle beside a number line with the student's point, a balance rocking,
   and a pendulum whose swings shrink by 0.9.
   Eight rounds: bacteria after 6 doublings, a scooter's value after 2 years at r = 3/4, a message reaching 6 levels
   (S₆ with r = 3), the total distance of a bouncing ball, which series has a finite sum, the geometric mean of 4 and
   16, AM against GM, and the total distance of a pendulum (S∞ = 30/(1 − 0.9)).
   Motion never acts out an answer: the bacteria loop restarts long before 6 doublings, later scooter values are blank,
   the tree shows three levels only, the bounce and swing loops restart without a running total, and the student's value
   appears only in the badge, a gauge or a point on a number line. */
(() => {
  const CH = 'High School Maths · Grade 11';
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
  // R1: a dish of bacteria; cells split in a 4-step loop (1 → 2 → 4 → 8), then the loop restarts
  const CELLS = Array.from({ length:8 }, (_, i) => [Math.cos(i * 2.4) * (40 + 18 * (i % 3)), Math.sin(i * 2.4) * (40 + 18 * (i % 3))]);
  const r1 = (ctx, v) => { const t = now(), cx = 330, cy = 310, ph = t > 0 ? fr(t / 8) * 4 : 3.99, k = Math.floor(ph), s = ph - k; panel(ctx, 30, 120, 640, 376);
    circ(ctx, cx, cy, 160, 'rgba(240,230,200,.6)', '#b8a77a', 4); circ(ctx, cx, cy, 148, null, 'rgba(184,167,122,.5)', 2);
    const n = Math.pow(2, k); for (let i = 0; i < Math.min(8, 2 * n); i++) { const parent = i % n, grow = i < n ? 1 : ease((s - 0.5) * 2.5), [ax, ay] = CELLS[parent], [bx, by] = CELLS[i];
      if (i >= n && grow <= 0) continue; const x = cx + ax + (bx - ax) * grow, y = cy + ay + (by - ay) * grow, wob = 1 + 0.05 * Math.sin(t * 3 + i);
      ctx.fillStyle = 'rgba(76,175,106,.85)'; ctx.beginPath(); ctx.ellipse(x, y, 16 * wob, 10 * wob, i, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2f7a46'; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, x, y, 3, '#2f7a46'); }
    txt(ctx, '× 2', cx, cy + 190, VIO, 22, 'center'); gauge(ctx, v, 0, 64000, 16000); };
  // R2: a scooter rides along; the value bar for year 0 is drawn, years 1 and 2 are dashed and blank
  const r2 = (ctx, v) => { const t = now(); panel(ctx, 30, 120, 640, 376);
    const X = i => 120 + i * 150, base = 450, H = 230; ctx.fillStyle = '#7fb2e6'; ctx.fillRect(X(0) - 40, base - H, 80, H); txt(ctx, '80000', X(0), base - H - 10, INK, 17, 'center');
    [1, 2].forEach(i => { ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#8fa8c8'; ctx.lineWidth = 2; ctx.strokeRect(X(i) - 40, base - H, 80, H); ctx.restore(); txt(ctx, '?', X(i), base - H / 2, '#b8bdcb', 30, 'center'); txt(ctx, '× 3/4', (X(i - 1) + X(i)) / 2, base - H - 30, VIO, 16, 'center'); });
    [0, 1, 2].forEach(i => txt(ctx, String(i), X(i), base + 24, SOFT, 15, 'center')); line(ctx, 60, base, 470, base, INK, 2);
    const x = 500 + 60 * Math.sin(t * 0.6), y = 300; ctx.fillStyle = '#e0703a'; U.rr(ctx, x - 40, y - 14, 70, 22, 8); ctx.fill(); line(ctx, x + 26, y - 14, x + 36, y - 42, '#5d6475', 4); line(ctx, x + 28, y - 42, x + 46, y - 42, '#5d6475', 4);
    [x - 28, x + 34].forEach(cx => { circ(ctx, cx, y + 16, 14, INK); const a = t * 5; line(ctx, cx - 10 * Math.cos(a), y + 16 - 10 * Math.sin(a), cx + 10 * Math.cos(a), y + 16 + 10 * Math.sin(a), '#ccc', 2); });
    gauge(ctx, v, 0, 80000, 20000); };
  // R3: a message tree; levels 1, 3 and 9 are drawn and a pulse runs down every branch; deeper levels are "…"
  const r3 = (ctx, v) => { const t = now(), L = [[{ x:340, y:160 }], [], []]; panel(ctx, 30, 120, 640, 376);
    for (let i = 0; i < 3; i++) L[1].push({ x:160 + i * 180, y:270 }); for (let i = 0; i < 9; i++) L[2].push({ x:76 + i * 66, y:380 });
    const s = fr(t / 2.2); [[0, 1], [1, 2]].forEach(([a, b], lev) => L[b].forEach((n, j) => { const p = L[a][a === 0 ? 0 : Math.floor(j / 3)]; line(ctx, p.x, p.y, n.x, n.y, '#c3c8d6', 2);
      const q = cl((s - lev * 0.5) * 2, 0, 1); if (t > 0 && q > 0 && q < 1) circ(ctx, p.x + (n.x - p.x) * q, p.y + (n.y - p.y) * q, 5, ORG); }));
    L.forEach((lv, k) => lv.forEach(n => { circ(ctx, n.x, n.y, k === 0 ? 18 : 15, ['#3d7fd6', '#9b6ad6', '#4caf6a'][k]); txt(ctx, '✉', n.x, n.y + 6, '#fff', k === 0 ? 16 : 13, 'center'); }));
    txt(ctx, '⋮', 340, 450, SOFT, 26, 'center'); [['1', 160], ['3', 270], ['9', 380]].forEach(([s, y]) => txt(ctx, s, 640, y + 6, VIO, 18, 'right')); gauge(ctx, v, 0, 800, 100); };
  // R4: a ball dropped from 9 m bounces to 2/3 of each height; the loop restarts after a few bounces
  const r4 = (ctx, v) => { const t = now(), y0 = 460, Y = h => y0 - h * 30, x0 = 140; panel(ctx, 30, 120, 640, 376);
    line(ctx, 90, Y(0), 640, Y(0), INK, 3); for (let h = 0; h <= 9; h += 3) { line(ctx, 90, Y(h), 100, Y(h), SOFT, 2); txt(ctx, h + ' m', 84, Y(h) + 5, SOFT, 13, 'right'); }
    // flight times scale with √h; the loop is drop + 5 bounces, then a pause
    const hs = [9, 6, 4, 8 / 3, 16 / 9, 32 / 27], seg = [Math.sqrt(9)]; for (let i = 1; i < hs.length; i++) seg.push(2 * Math.sqrt(hs[i])); const tot = seg.reduce((a, b) => a + b, 0) + 2;
    let u = t > 0 ? fr(t / (tot * 0.35)) * tot : 0, h = 9, x = x0, i = 0, acc = 0;
    for (i = 0; i < seg.length && u > seg[i]; i++) { u -= seg[i]; acc += i ? 70 * Math.sqrt(hs[i] / 9) : 0; }
    if (i >= seg.length) { h = 0; x = x0 + acc + 30; } else if (i === 0) { const q = u / seg[0]; h = 9 * (1 - q * q); x = x0; } else { const q = u / seg[i], H = hs[i]; h = H * (1 - (2 * q - 1) * (2 * q - 1)); x = x0 + acc + 70 * Math.sqrt(H / 9) * q; }
    ctx.save(); ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 10; line(ctx, 110, Y(9), 640, Y(9), '#b8bdcb', 2); ctx.restore(); circ(ctx, x, Y(h) - 14, 14, ORG, '#fff', 2); gauge(ctx, v, 0, 80, 10); };
  // R5: an hourglass with sand trickling down
  const r5 = ctx => { const t = now(), cx = 265, f = fr(t / 12); panel(ctx, 30, 120, 470, 376);
    ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 4; line(ctx, cx - 110, 150, cx + 110, 150, '#8a6a44', 8); line(ctx, cx - 110, 470, cx + 110, 470, '#8a6a44', 8);
    ctx.beginPath(); ctx.moveTo(cx - 90, 158); ctx.lineTo(cx - 8, 308); ctx.lineTo(cx - 90, 462); ctx.moveTo(cx + 90, 158); ctx.lineTo(cx + 8, 308); ctx.lineTo(cx + 90, 462); ctx.strokeStyle = '#7fb2e6'; ctx.lineWidth = 3; ctx.stroke();
    const top = 140 * (1 - f) + 10, bot = 140 * f + 10; ctx.fillStyle = '#e8c27a';
    ctx.beginPath(); ctx.moveTo(cx - 8 - (82 * top / 150), 308 - top); ctx.lineTo(cx + 8 + (82 * top / 150), 308 - top); ctx.lineTo(cx + 6, 304); ctx.lineTo(cx - 6, 304); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 88, 460); ctx.lineTo(cx + 88, 460); ctx.lineTo(cx, 460 - bot); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 6; i++) circ(ctx, cx, 310 + fr(t * 1.2 + i / 6) * (150 - bot), 2, '#c9a050'); };
  // R6: a 4 by 16 rectangle with a light band, and a number line with 4, 16 and the student's point
  const r6 = (ctx, v) => { const t = now(), s = 14; panel(ctx, 30, 120, 640, 376);
    const x0 = 110, y0 = 160; ctx.fillStyle = '#7fb2e6'; ctx.fillRect(x0, y0, 16 * s * 2, 4 * s * 2); ctx.strokeStyle = C_EDGE; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, 32 * s, 8 * s);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, 32 * s, 8 * s); ctx.clip(); const bx = x0 + fr(t / 4) * (32 * s + 120) - 60, g = ctx.createLinearGradient(bx - 40, 0, bx + 40, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 40, y0, 80, 8 * s); ctx.restore();
    txt(ctx, '16', x0 + 16 * s, y0 - 10, SOFT, 16, 'center'); txt(ctx, '4', x0 - 12, y0 + 4 * s + 6, SOFT, 16, 'right');
    const X = n => 80 + n / 20 * 560, y = 400; line(ctx, 70, y, 650, y, INK, 3); for (let n = 0; n <= 20; n += 2) { line(ctx, X(n), y - 6, X(n), y + 6, INK, 2); txt(ctx, String(n), X(n), y + 26, SOFT, 13, 'center'); }
    [4, 16].forEach(n => circ(ctx, X(n), y, 8, ORG)); const xv = X(cl(v, 0, 20)); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(xv, y - 10); ctx.lineTo(xv - 10, y - 28); ctx.lineTo(xv + 10, y - 28); ctx.closePath(); ctx.fill(); };
  const C_EDGE = '#4a5a7a';
  // R7: a balance rocking gently from side to side
  const r7 = ctx => { const t = now(), a = 0.12 * Math.sin(t * 1.1), cx = 265, cy = 230; panel(ctx, 30, 120, 470, 376);
    ctx.fillStyle = '#8a6a44'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 40, 460); ctx.lineTo(cx + 40, 460); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); line(ctx, -170, 0, 170, 0, '#5d6475', 8); ctx.restore(); circ(ctx, cx, cy, 10, '#5d6475');
    [-1, 1].forEach(sd => { const px = cx + sd * 160 * Math.cos(a), py = cy + sd * 160 * Math.sin(a); line(ctx, px, py, px - 40, py + 90, '#8a8f9c', 2); line(ctx, px, py, px + 40, py + 90, '#8a8f9c', 2);
      ctx.fillStyle = '#c9d1dc'; ctx.beginPath(); ctx.ellipse(px, py + 92, 52, 12, 0, 0, TAU); ctx.fill(); txt(ctx, T(sd < 0 ? 'AM' : 'GM'), px, py + 80, INK, 18, 'center'); }); };
  // R8: a pendulum whose swings shrink by 0.9 each time; the loop restarts after a while
  const r8 = (ctx, v) => { const t = now(), cx = 330, cy = 150, Lp = 260, per = 1.6, u = t > 0 ? fr(t / (per * 12)) * 12 : 0, n = Math.floor(u), A0 = 0.55;
    panel(ctx, 30, 120, 640, 376); line(ctx, cx - 70, cy, cx + 70, cy, '#8a6a44', 8);
    const amp = A0 * Math.pow(0.9, n), ang = amp * Math.cos(Math.PI * (u - n)) * (n % 2 ? -1 : 1);
    ctx.save(); ctx.setLineDash([5, 6]); ctx.strokeStyle = '#c3b8e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, Lp, Math.PI / 2 - A0, Math.PI / 2 + A0); ctx.stroke(); ctx.restore();
    const bx = cx + Lp * Math.sin(ang), by = cy + Lp * Math.cos(ang); line(ctx, cx, cy, bx, by, '#5d6475', 3); circ(ctx, bx, by, 18, ORG, '#fff', 2); circ(ctx, cx, cy, 6, INK);
    txt(ctx, '30 cm', cx - Lp * Math.sin(A0) - 10, cy + Lp * Math.cos(A0) + 30, SOFT, 15, 'center'); txt(ctx, '× 0.9', cx, cy + Lp + 60, VIO, 18, 'center'); gauge(ctx, v, 0, 500, 100); };

  /* ================= H228 · Geometric sequences and series ================= */
  G('m-pre')('H228', 'm11gp', '🏀', 'Grow, Bounce & Shrink', 'Geometric Sequences & Series: aₙ = arⁿ⁻¹, Sₙ = a(rⁿ − 1)/(r − 1), S∞ = a/(1 − r)',
    'A <b>geometric progression</b> (GP) multiplies by the same number every time: the <b>common ratio</b> r. Its n-th term is <b>aₙ = arⁿ⁻¹</b>, and the sum of its first n terms is <b>Sₙ = a(rⁿ − 1)/(r − 1)</b> when r ≠ 1. If −1 < r < 1 the terms shrink so fast that the sum of all of them is finite: <b>S∞ = a/(1 − r)</b>. Growth with r > 1 models bacteria, compound interest and chain messages, and decay with 0 < r < 1 models depreciation, bounces and medicine leaving the body. The <b>geometric mean</b> of two positive numbers a and b is √(ab); it is never larger than their arithmetic mean (a + b)/2, and the two are equal only when a = b.',
    'aₙ = arⁿ⁻¹      Sₙ = a(rⁿ − 1)/(r − 1)      S∞ = a/(1 − r) when |r| < 1      GM = √(ab) ≤ AM = (a + b)/2',
    'Find a and r = (any term) ÷ (the term before). Count how many times you multiply by r. For a sum that never ends, check |r| < 1 first, then use a/(1 − r).',
    'Fold a sheet of paper in half again and again and count the layers: 1, 2, 4, 8, … How many layers would 10 folds make? Then drop a ball, measure two bounce heights and estimate its ratio r.',
    [ pic('Doubling bacteria', '<b>500</b> bacteria double every hour, so the counts 500, 1000, 2000, … form a GP. How many bacteria are there after <b>6 hours</b>?', 32000, [0, 64000, 500, 'bacteria after 6 hours'],
        'In 6 hours the count doubles 6 times: 500 × 2⁶ = 500 × 64 = 32000. This is the 7th term, a₇ = ar⁶.', r1),
      pic('Falling value', 'A scooter worth <b>80000</b> loses <b>1/4</b> of its value every year. What is it worth after <b>2 years</b>?', 45000, [0, 80000, 1000, 'value after 2 years'],
        'Each year it keeps 3/4 of its value, so r = 3/4: 80000 × (3/4)² = 80000 × 9/16 = 45000.', r2),
      pic('Message chain', 'One person sends a message to <b>3</b> friends, each of them sends it to <b>3</b> new friends, and so on. Counting the first person, 1 + 3 + 9 + … has <b>6</b> terms. How many people get the message?', 364, [0, 800, 1, 'people reached'],
        'Sₙ = a(rⁿ − 1)/(r − 1) with a = 1, r = 3, n = 6: (3⁶ − 1)/(3 − 1) = 728/2 = 364.', r3),
      pic('Bouncing ball', 'A ball is dropped from <b>9 m</b>. Each bounce goes up to <b>2/3</b> of the height before. What total distance, up and down, does it travel before it stops?', 45, [0, 80, 1, 'total bounce distance (m)'],
        'Down 9 m, then each bounce goes up and down: 2 × (6 + 4 + 8/3 + …) = 2 × 6/(1 − 2/3) = 2 × 18 = 36. Total = 9 + 36 = 45 m.', r4),
      chp('Finite sum?', 'Which never-ending geometric series adds up to a <b>finite</b> total?', ['1 + 2 + 4 + 8 + …', '8 + 4 + 2 + 1 + …', '3 + 3 + 3 + 3 + …', '1 − 1 + 1 − 1 + …'], 2,
        'An infinite GP has a sum only when −1 < r < 1. For 8 + 4 + 2 + 1 + …, r = 1/2 and the sum is 8/(1 − 1/2) = 16. The others have r = 2, r = 1 and r = −1.', r5),
      pic('Geometric mean', 'Put one number between <b>4</b> and <b>16</b> so that the three numbers form a GP. What is it?', 8, [0, 20, 1, 'geometric mean'],
        'G = √(4 × 16) = √64 = 8. Check: 4, 8, 16 has common ratio 2.', r6),
      chp('AM and GM', 'For two <b>different</b> positive numbers, how do their arithmetic mean (AM) and geometric mean (GM) compare?', ['AM is always greater than GM', 'GM is always greater than AM', 'The two are always equal', 'It depends on the numbers'], 1,
        'AM − GM = (a + b)/2 − √(ab) = (√a − √b)²/2, which is positive when a ≠ b. For 4 and 16: AM = 10 and GM = 8.', r7),
      pic('Swinging pendulum', 'A pendulum swings <b>30 cm</b> on its first swing, and each swing is <b>0.9</b> times as long as the one before. What total distance does it swing in the end?', 300, [0, 500, 10, 'total swing (cm)'],
        'S∞ = a/(1 − r) = 30/(1 − 0.9) = 30/0.1 = 300 cm.', r8) ]);
})();
