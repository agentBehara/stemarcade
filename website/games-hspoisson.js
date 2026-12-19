/* ================= HIGH SCHOOL · Maths: random variables, binomial and Poisson distributions (syllabus topic H44) =================
   Six rounds at a call centre: find k so a probability table sums to 1, the mean E(X) as a balance point,
   the variance Σx²p − μ², binomial mean np and variance npq, Poisson P(X = 0) and P(X = 2) with m = 2.
   Probability bar charts follow the slider; a call-centre counter shows calls arriving at random.
   Canvas words go through T(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Grade 12';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- motion: the shared clock, and outcomes that drop one at a time into their bars (a fixed, seeded random sequence) ---- */
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const sample = (ps, n, seed) => { const tot = ps.reduce((a, b) => a + b, 0), out = []; let z = seed;
    for (let i = 0; i < n; i++) { z = (z * 1103515245 + 12345) % 2147483648; let u = z / 2147483648 * tot, k = 0; while (k < ps.length - 1 && u >= ps[k]) u -= ps[k++]; out.push(k); } return out; };
  // seq: outcomes in order; cx(k), top(k): where the bar for outcome k stands; one token falls every 1.1 s
  const drops = (ctx, seq, cx, top, col, y0 = 112) => { const P = 1.1, i = Math.floor(now() / P), f = (now() / P) % 1, k = seq[i % seq.length], y = y0 + (top(k) - 8 - y0) * f * f;
    ctx.globalAlpha = f > 0.9 ? (1 - f) * 10 : 1; dot(ctx, cx(k), y, '#fff', 8); dot(ctx, cx(k), y, col, 6); ctx.globalAlpha = 1; };

  /* ---- a probability bar chart: values x0, x0+1, … with probabilities ps ---- */
  // o: L, R (pixel span), B (baseline), Hpx (pixels for ymax), ymax, ticks (y labels), col, ask (index drawn as "?"), cap (x caption)
  const bars = (ctx, ps, o) => { const n = ps.length, L = o.L, R = o.R, B = o.B, step = (R - L) / n, bw = Math.min(70, step * 0.7), Y = p => B - Math.min(p, o.ymax * 1.08) / o.ymax * o.Hpx;
    (o.ticks || []).forEach(t => { line(ctx, L - 6, Y(t), R, Y(t), '#e4def5', 1); U.text(ctx, fmt(t), L - 12, Y(t) + 5, { align:'right', size:13, color:SOFT }); });
    line(ctx, L - 6, B, R, B, INK, 2); line(ctx, L - 6, B, L - 6, B - o.Hpx - 10, SOFT, 2);
    ps.forEach((p, i) => { const cx = L + step * (i + 0.5), lab = (o.x0 || 0) + i;
      if (i === o.ask) { ctx.setLineDash([6, 5]); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.strokeRect(cx - bw / 2, B - o.Hpx * 0.55, bw, o.Hpx * 0.55); ctx.setLineDash([]); U.text(ctx, '?', cx, B - o.Hpx * 0.55 - 12, { align:'center', size:30, color:ORG }); }
      else if (p > 0) { ctx.fillStyle = o.col || BLU; ctx.fillRect(cx - bw / 2, Y(p), bw, B - Y(p)); if (p > o.ymax * 1.08) U.text(ctx, '▲', cx, Y(p) - 6, { align:'center', size:16, color:RED }); }
      if (!o.every || lab % o.every === 0) U.text(ctx, String(lab), cx, B + 22, { align:'center', size:o.every ? 13 : 17, color:INK }); });
    if (o.cap) fit(ctx, T(o.cap), (L + R) / 2, B + 48, R - L, { align:'center', size:15, color:SOFT });
    if (o.drops) drops(ctx, o.drops, i => L + step * (i + 0.5), i => Y(ps[i]), o.dcol || VIO); };

  /* ---- round pictures ---- */
  // 1: callers on hold; P = k, 2k, 4k, 3k; the bars and the total follow k
  const FAC = [1, 2, 4, 3], SEQ1 = sample(FAC, 40, 7);
  const hold = (ctx, k) => { bars(ctx, FAC.map(f => f * k), { L:110, R:620, B:430, Hpx:300, ymax:0.8, ticks:[0, 0.2, 0.4, 0.6, 0.8], col:BLU, cap:'callers on hold', drops:SEQ1 });
    const sum = 10 * k, ok = Math.abs(sum - 1) < 1e-6; panel(ctx, 700, 214, 220, 250);
    FAC.forEach((f, i) => U.text(ctx, 'P(' + i + ') = ' + (f > 1 ? f : '') + 'k = ' + fmt(f * k), 720, 252 + i * 38, { size:17, color:INK }));
    line(ctx, 716, 392, 904, 392, '#c9bff0', 2); U.text(ctx, 'ΣP = 10k = ' + fmt(sum), 720, 422, { size:18, color:VIO });
    };

  // 2: calls handled in 10 minutes; the chart sits on a beam that balances on a pivot at the slider value
  const P2 = [0.2, 0.3, 0.4, 0.1], X2 = x => 150 + x * 150, SEQ2 = sample(P2, 40, 11);
  const beam = (ctx, v) => { const By = 380, px = X2(v), tq = P2.reduce((s, p, x) => s + (x - v) * p, 0), a = Math.max(-0.22, Math.min(0.22, tq * 0.35)) + 0.025 * Math.sin(now() * 2.5), ok = Math.abs(tq) < 1e-6;
    ctx.save(); ctx.translate(px, By); ctx.rotate(a); ctx.translate(-px, -By);
    line(ctx, X2(0) - 55, By, X2(3) + 55, By, INK, 6);
    P2.forEach((p, x) => { const h = p * 500; ctx.fillStyle = BLU; ctx.fillRect(X2(x) - 34, By - 3 - h, 68, h); U.text(ctx, fmt(p), X2(x), By - h - 12, { align:'center', size:17, color:BLU }); U.text(ctx, String(x), X2(x), By + 28, { align:'center', size:18, color:INK }); });
    ctx.restore();
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(px, By + 4); ctx.lineTo(px - 22, By + 44); ctx.lineTo(px + 22, By + 44); ctx.closePath(); ctx.fill(); line(ctx, 60, By + 46, 660, By + 46, SOFT, 2);
    fit(ctx, T('calls handled in 10 minutes'), 360, By + 80, 520, { align:'center', size:15, color:SOFT });
    panel(ctx, 700, 230, 220, 110); fit(ctx, T(tq > 0 ? 'tips right' : 'tips left'), 810, 278, 200, { align:'center', size:20, color:INK });
    };

  // 3: same table; a band μ ± σ (σ = √ slider) over the chart, and a table of x, p, x²
  const spread = (ctx, v) => { const B = 400, mu = 1.4, sg = Math.sqrt(Math.max(0, v)), xa = X2(mu - sg), xb = X2(mu + sg);
    ctx.fillStyle = 'rgba(227,119,44,.18)'; ctx.fillRect(xa, 110, xb - xa, B - 110);
    P2.forEach((p, x) => { const h = p * 500; ctx.fillStyle = BLU; ctx.fillRect(X2(x) - 34, B - h, 68, h); U.text(ctx, fmt(p), X2(x), B - h - 10, { align:'center', size:16, color:BLU }); U.text(ctx, String(x), X2(x), B + 24, { align:'center', size:18, color:INK }); });
    drops(ctx, SEQ2, X2, x => B - P2[x] * 500, VIO, 140);
    line(ctx, 60, B, 660, B, INK, 2); ctx.setLineDash([7, 6]); line(ctx, X2(mu), 100, X2(mu), B, VIO, 3); ctx.setLineDash([]); U.text(ctx, 'μ = 1.4', X2(mu) + 8, 104, { size:16, color:VIO });
    if (sg > 0.01) { line(ctx, xa, 440, xb, 440, ORG, 3); [xa, xb].forEach(x => line(ctx, x, 430, x, 450, ORG, 3)); U.text(ctx, 'σ = √Var = ' + fmt(sg), (xa + xb) / 2, 474, { align:'center', size:16, color:ORG }); }
    panel(ctx, 700, 214, 220, 220); ['x', 'p', 'x²'].forEach((hd, j) => U.text(ctx, hd, 745 + j * 65, 246, { align:'center', size:18, color:VIO }));
    line(ctx, 716, 258, 904, 258, '#c9bff0', 2); P2.forEach((p, x) => [x, fmt(p), x * x].forEach((c, j) => U.text(ctx, String(c), 745 + j * 65, 288 + x * 36, { align:'center', size:17, color:INK }))); };

  // 4: binomial B(100, 0.2): sales in a day
  const BIN = (() => { const n = 100, p = 0.2, q = 0.8, out = [Math.pow(q, n)]; for (let k = 0; k < 40; k++) out.push(out[k] * (n - k) / (k + 1) * p / q); return out; })();
  const SEQ4 = sample(BIN, 40, 5);
  const binom = ctx => { U.text(ctx, 'n = 100      p = 0.2      q = 1 − p = 0.8', 280, 104, { align:'center', size:18, color:VIO });
    bars(ctx, BIN, { L:80, R:500, B:420, Hpx:260, ymax:0.1, ticks:[0, 0.05, 0.1], col:GRN, every:10, cap:'sales in a day', drops:SEQ4, dcol:ORG }); };

  // 5, 6: call-centre counter (calls arrive at random, 2 per minute on average) above a Poisson chart with m = 2
  const PAT = [2, 3, 0, 1, 2, 4, 2, 1, 3, 2], CYC = 4000;
  const arrive = (i, j, n) => Math.min(0.95, Math.max(0.04, (j + 0.5 + 0.35 * Math.sin(i * 7.3 + j * 2.9)) / n));
  const counter = ctx => { const t = now() * 1000, i = Math.floor(t / CYC) % PAT.length, f = (t % CYC) / CYC, n = PAT[i], times = Array.from({ length:n }, (_, j) => arrive(i, j, n)), got = times.filter(a => a <= f).length;
    panel(ctx, 40, 82, 480, 158); U.text(ctx, '🎧', 64, 150, { size:40 });
    ctx.strokeStyle = '#e4def5'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(170, 136, 32, 0, 7); ctx.stroke(); ctx.strokeStyle = BLU; ctx.beginPath(); ctx.arc(170, 136, 32, -Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI); ctx.stroke();
    U.text(ctx, String(Math.floor(f * 60)) + ' s', 170, 142, { align:'center', size:15, color:INK });
    ctx.fillStyle = '#20203a'; U.rr(ctx, 230, 100, 90, 72, 12); ctx.fill(); U.text(ctx, String(got), 275, 155, { align:'center', size:44, color:got ? '#7dffb0' : '#ff8a7a' });
    fit(ctx, T('calls this minute'), 400, 130, 150, { align:'center', size:15, color:SOFT });
    times.forEach(a => { const d = f - a; if (d >= 0 && d < 0.18) U.text(ctx, '📞', 330 + (1 - d / 0.18) * 160, 166, { size:24 }); });
    // the last ten finished minutes
    for (let k = 0; k < 10; k++) { const c = PAT[(i - 10 + k + 10 * PAT.length) % PAT.length], x = 64 + k * 44; ctx.fillStyle = c ? '#eef2ff' : '#ffe9d6'; U.rr(ctx, x - 17, 188, 34, 34, 8); ctx.fill(); U.text(ctx, String(c), x, 212, { align:'center', size:17, color:c ? BLU : ORG }); } };
  const POI = [0, 1, 2, 3, 4, 5, 6].map((k, _, a) => Math.exp(-2) * Math.pow(2, k) / [1, 1, 2, 6, 24, 120, 720][k]);
  const poisson = ask => ctx => { counter(ctx); bars(ctx, POI, { L:80, R:500, B:430, Hpx:170, ymax:0.3, ticks:[0, 0.1, 0.2, 0.3], col:BLU, ask, cap:'calls in one minute' }); };

  /* ================= H44 · Random variables, binomial and Poisson distributions ================= */
  G('m-stat')('H44', 'hspoisson', '📞', 'Call Centre Odds', 'Random Variables, Binomial & Poisson Distributions',
    'A <b>random variable</b> X gives a number to each outcome. Its probabilities must add up to <b>1</b>. The <b>mean</b> is E(X) = Σ x·p and the <b>variance</b> is Var(X) = Σ x²·p − μ². A <b>binomial</b> B(n, p) counts successes in n independent trials: mean np, variance npq with q = 1 − p. A <b>Poisson</b> distribution counts random events in a fixed time when they happen at an average rate m: P(X = r) = e⁻ᵐ mʳ ÷ r!, and its mean and variance are both m.',
    'ΣP = 1      E(X) = Σ x·p      Var(X) = Σ x²·p − μ²      binomial: μ = np,  σ² = npq      Poisson: P(X = r) = e⁻ᵐ mʳ ÷ r!,  μ = σ² = m',
    'Write the table of x and P(X = x) first. For the variance square each x before multiplying by p, then subtract μ². For Poisson, put r into e⁻ᵐ mʳ ÷ r! and remember that 0! = 1.',
    'Count the cars that pass your window in each of twenty one-minute periods. Find the mean, then compare the share of minutes with no cars with e⁻ᵐ.',
    [ pic('Make it add to 1', 'When a supervisor checks the queue, the number of <b>callers on hold</b> X is 0, 1, 2 or 3, with probabilities <b>k, 2k, 4k and 3k</b>. Find the value of <b>k</b>.', 0.1, [0, 0.2, 0.01, 'value of k'],
        'All the probabilities must add up to 1: k + 2k + 4k + 3k = 10k = 1, so k = 0.1. Then P(X = 2) = 4k = 0.4 is the most likely queue.', hold),
      pic('Balance point', 'An agent handles X calls in 10 minutes, with P(X = 0, 1, 2, 3) = <b>0.2, 0.3, 0.4 and 0.1</b>. Move the pivot to the <b>mean</b> E(X), where the chart balances.', 1.4, [0, 3, 0.1, 'mean E(X)'],
        'E(X) = Σ x·p = 0 × 0.2 + 1 × 0.3 + 2 × 0.4 + 3 × 0.1 = 0.3 + 0.8 + 0.3 = 1.4 calls. The mean is the balance point of the chart.', beam),
      pic('How spread out?', 'For the same agent, P(X = 0, 1, 2, 3) = <b>0.2, 0.3, 0.4 and 0.1</b> and the mean is <b>μ = 1.4</b>. Find the <b>variance</b> Var(X) = Σ x²·p − μ².', 0.84, [0, 2, 0.02, 'variance Var(X)'],
        'Σ x²·p = 0 × 0.2 + 1 × 0.3 + 4 × 0.4 + 9 × 0.1 = 2.8, so Var(X) = 2.8 − 1.4² = 2.8 − 1.96 = 0.84 and σ ≈ 0.92.', spread),
      chp('Sales calls', 'A sales line makes <b>100</b> calls a day, and each call ends in a sale with probability <b>0.2</b>, independently. The number of sales X is binomial. What are its <b>mean</b> and <b>variance</b>?', ['μ = 20, σ² = 4', 'μ = 80, σ² = 16', 'μ = 20, σ² = 16', 'μ = 20, σ² = 20'], 3,
        'μ = np = 100 × 0.2 = 20 sales and σ² = npq = 100 × 0.2 × 0.8 = 16. The standard deviation is √16 = 4, not the variance.', binom),
      chp('A quiet minute', 'Calls reach a helpline at random, on average <b>m = 2</b> per minute, so the number of calls in a minute is Poisson. Using <b>e⁻² ≈ 0.135</b>, what is the chance of a minute with <b>no calls</b>?', ['≈ 0.27', '≈ 0.135', '≈ 0.5', '≈ 0.865'], 2,
        'P(X = 0) = e⁻² × 2⁰ ÷ 0! = e⁻² ≈ 0.135, so about 1 minute in 7 has no calls. 1 − 0.135 = 0.865 is the chance of at least one call.', poisson(0)),
      chp('Exactly two calls', 'The same helpline gets <b>m = 2</b> calls per minute on average, and <b>e⁻² ≈ 0.135</b>. What is <b>P(X = 2)</b>, the chance of exactly 2 calls in a minute?', ['≈ 0.54', '≈ 0.068', '≈ 0.135', '≈ 0.27'], 4,
        'P(X = 2) = e⁻² × 2² ÷ 2! = 0.135 × 4 ÷ 2 ≈ 0.27. For a Poisson distribution the mean and the variance are both m = 2.', poisson(2)) ]);
})();
