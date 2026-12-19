/* ================= HIGH SCHOOL · Real world · AI & Robotics · Clustering with k-means (syllabus topic H167) =================
   Data mining on a made-up corner shop's customers: each customer is a point (visits per month across, spend up,
   both scaled 0–10). k-means puts every point with its nearest centre, moves each centre to the mean of its points,
   and repeats; the "elbow" of the total-spread curve suggests how many clusters to use.
   Eight rounds (five sliders, three four-way choices). Motion: customer dots drifting gently, a magnifier wandering
   over the data, a dot travelling along the legs and the straight line between two customers, signals travelling
   from a customer to both centres at the same pace, values sliding down to the axes, a dot tracing the spread curve,
   a slowly turning share ring. No real shop or company names. Placed in AI & Robotics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Clustering';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = s => '800 ' + s + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const GREY = '#8a8fa8', GRID = '#e6e3f2', PANEL = '#b9aee0';
  // canvas words: keys carry a "w: " prefix so they never clash with the same English word used elsewhere on the site
  const W = k => { const s = T('w: ' + k); return s.indexOf('w: ') === 0 ? k : s; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, a, b, c, d, col, lw = 2, pat = [6, 5], off = 0) => { ctx.setLineDash(pat); ctx.lineDashOffset = off; line(ctx, a, b, c, d, col, lw); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const panel = (ctx, x, y, w, h, fill = 'rgba(255,255,255,.94)', stroke = PANEL) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); };
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitTxt = (ctx, s, x, y, maxW, col = INK, size = 18, align = 'left') => { let z = size; while (z > 10 && width(ctx, s, z) > maxW) z--; txt(ctx, s, x, y, col, z, align); };
  // a customer point (filled, white rim) and a cluster centre (a ringed cross)
  const pt = (ctx, x, y, col, R = 6) => { circ(ctx, x, y, R + 1.5, '#fff'); circ(ctx, x, y, R, col); };
  const centre = (ctx, x, y, col, R = 11) => { circ(ctx, x, y, R + 3, '#fff'); circ(ctx, x, y, R, null, col, 3.5); line(ctx, x - R + 3, y - R + 3, x + R - 3, y + R - 3, col, 3.5); line(ctx, x + R - 3, y - R + 3, x - R + 3, y + R - 3, col, 3.5); };
  // gentle drift of a point, a different slow loop for each index
  const bob = (i, t, a = 1.8) => [a * Math.sin(t * 1.1 + i * 1.7), a * Math.cos(t * 0.9 + i * 2.3)];

  /* ---- the customer chart: visits per month across (0–10), spend up (0–9), both scaled ---- */
  const X0 = 82, Y0 = 444, S = 36, NX = 10, NY = 9;
  const PX = x => X0 + x * S, PY = y => Y0 - y * S;
  const chart = ctx => { panel(ctx, 28, 110, 440, 400);
    for (let i = 0; i <= NX; i++) line(ctx, PX(i), PY(0), PX(i), PY(NY), GRID, 1);
    for (let j = 0; j <= NY; j++) line(ctx, PX(0), PY(j), PX(NX), PY(j), GRID, 1);
    line(ctx, PX(0), PY(0), PX(NX) + 6, PY(0), SOFT, 2.5); line(ctx, PX(0), PY(0), PX(0), PY(NY) - 6, SOFT, 2.5);
    for (let i = 0; i <= NX; i += 2) txt(ctx, String(i), PX(i), PY(0) + 19, SOFT, 13, 'center');
    for (let j = 0; j <= NY; j += 2) txt(ctx, String(j), PX(0) - 9, PY(j) + 5, SOFT, 13, 'right');
    fitTxt(ctx, W('visits per month'), PX(NX / 2), PY(0) + 40, 300, SOFT, 15, 'center');
    ctx.save(); ctx.translate(44, PY(NY / 2)); ctx.rotate(-Math.PI / 2); fitTxt(ctx, W('spend'), 0, 0, 240, SOFT, 15, 'center'); ctx.restore(); };

  /* ---- a made-up set of shop customers in three loose groups (fixed seeded positions, made once) ---- */
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(20261);
  const GROUPS = [[7.9, 2.0, 1.1, 0.8], [2.2, 6.9, 1.0, 1.0], [5.0, 4.4, 0.9, 0.8]];   // centre x, centre y, spread x, spread y
  const CUST = []; GROUPS.forEach(([gx, gy, sx, sy], g) => { for (let i = 0; i < 13; i++) { const u = rnd() + rnd() - 1, w = rnd() + rnd() - 1;
    CUST.push([clamp(gx + u * sx * 1.6, 0.4, 9.6), clamp(gy + w * sy * 1.6, 0.4, 8.6), g]); } });
  const GCOL = [ORG, BLU, GRN];
  const scatter = (ctx, coloured) => { const t = now(); CUST.forEach(([x, y, g], i) => { const [dx, dy] = bob(i, t); pt(ctx, PX(x) + dx, PY(y) + dy, coloured ? GCOL[g] : GREY, 5.5); }); };

  /* ---- four options in a column on the right; long text shrinks, then wraps onto two lines ---- */
  const fitBox = (ctx, s, x, yMid, maxW, col) => { ctx.save();
    for (let size = 20; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, yMid + size * 0.36, col, size); return; } }
    const ws = s.split(' '); let best = null;
    for (let size = 17; size >= 12 && !best; size--) { ctx.font = FONT(size);
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
        if (wa <= maxW && wb <= maxW && (!best || Math.max(wa, wb) < best.m)) best = { a, b, size, m:Math.max(wa, wb) }; } }
    ctx.restore();
    if (!best) { ctx.save(); ctx.font = FONT(12); const sc = maxW / Math.max(1, ctx.measureText(s).width); ctx.restore(); txt(ctx, s, x, yMid + 4, col, Math.max(9, Math.floor(12 * sc))); return; }
    txt(ctx, best.a, x, yMid - 3, col, best.size); txt(ctx, best.b, x, yMid + best.size + 1, col, best.size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 22); fitBox(ctx, T(o), 574, y + 37, 342, on ? '#fff' : INK); }); };
    return r; };

  /* ---- R1 (choice): every customer as a grey point, no groups marked; a magnifier wanders slowly over the data ---- */
  const r1 = ctx => { const t = now(); chart(ctx); scatter(ctx, false);
    const mx = PX(5 + 3.2 * Math.sin(t * 0.37)), my = PY(4.5 + 2.6 * Math.sin(t * 0.53 + 1.1));
    circ(ctx, mx, my, 34, 'rgba(123,92,255,.07)', VIO, 3); line(ctx, mx + 24, my + 24, mx + 44, my + 44, VIO, 6); };

  /* ---- R2: two customers; a dot runs along the across leg, the up leg, then back along the straight line.
          The slider sets a marker on a separate distance scale (it never draws on the chart) ---- */
  const P2 = [2, 3], Q2 = [5, 7];
  const r2 = (ctx, v) => { const t = now(); chart(ctx);
    const ax = PX(P2[0]), ay = PY(P2[1]), bx = PX(Q2[0]), by = PY(Q2[1]), cx = bx, cy = ay;
    ctx.fillStyle = 'rgba(123,92,255,.08)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(cx, cy); ctx.lineTo(bx, by); ctx.closePath(); ctx.fill();
    dash(ctx, ax, ay, cx, cy, ORG, 3); dash(ctx, cx, cy, bx, by, BLU, 3); line(ctx, ax, ay, bx, by, VIO, 3);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.strokeRect(cx - 12, cy - 12, 12, 12);
    txt(ctx, 'Δx', (ax + cx) / 2, cy + 24, ORG, 17, 'center'); txt(ctx, 'Δy', cx + 10, (cy + by) / 2 + 6, BLU, 17); txt(ctx, 'd', (ax + bx) / 2 - 16, (ay + by) / 2 - 4, VIO, 19, 'center');
    // the travelling dot: across (0–1), up (1–2), back along the straight line (2–3), a pause (3–3.5)
    const u = (t * 0.45) % 3.5; let px, py;
    if (u < 1) { px = ax + (cx - ax) * u; py = ay; } else if (u < 2) { px = cx; py = cy + (by - cy) * (u - 1); } else if (u < 3) { const k = u - 2; px = bx + (ax - bx) * k; py = by + (ay - by) * k; } else { px = ax; py = ay; }
    circ(ctx, px, py, 5, VIO);
    pt(ctx, ax, ay, GREY, 7); pt(ctx, bx, by, GREY, 7);
    txt(ctx, '(2, 3)', ax - 10, ay + 26, INK, 16, 'center'); txt(ctx, '(5, 7)', bx + 12, by - 12, INK, 16);
    // distance scale on the right: 0 to 10, the marker shows the slider value
    const L = 560, R = 900, y = 300, k = clamp(v, 0, 10) / 10; panel(ctx, 520, 220, 410, 130);
    line(ctx, L, y, R, y, SOFT, 3); for (let i = 0; i <= 10; i++) { line(ctx, L + (R - L) * i / 10, y - (i % 5 ? 6 : 10), L + (R - L) * i / 10, y + (i % 5 ? 6 : 10), SOFT, 2); if (i % 2 === 0) txt(ctx, String(i), L + (R - L) * i / 10, y + 30, SOFT, 14, 'center'); }
    ctx.fillStyle = VIO; ctx.beginPath(); const mx = L + (R - L) * k; ctx.moveTo(mx, y - 6); ctx.lineTo(mx - 10, y - 24); ctx.lineTo(mx + 10, y - 24); ctx.closePath(); ctx.fill(); txt(ctx, 'd', mx, y - 30, VIO, 17, 'center');
    panel(ctx, 520, 370, 410, 90, '#f6f3ff'); txt(ctx, 'd = √(Δx² + Δy²)', 725, 424, VIO, 24, 'center'); };

  /* ---- R3 (choice): one customer and two centres; signals leave the customer for both centres at the same pace ---- */
  const r3 = ctx => { const t = now(); chart(ctx);
    const p = [PX(4), PY(4)], a = [PX(2), PY(3)], b = [PX(8), PY(8)], off = -t * 12;
    dash(ctx, p[0], p[1], a[0], a[1], ORG, 2.5, [7, 6], off); dash(ctx, p[0], p[1], b[0], b[1], BLU, 2.5, [7, 6], off);
    for (let j = 0; j < 2; j++) { const k = (t * 0.3 + j * 0.5) % 1; circ(ctx, p[0] + (a[0] - p[0]) * k, p[1] + (a[1] - p[1]) * k, 4, ORG); circ(ctx, p[0] + (b[0] - p[0]) * k, p[1] + (b[1] - p[1]) * k, 4, BLU); }
    centre(ctx, a[0], a[1], ORG); centre(ctx, b[0], b[1], BLU); pt(ctx, p[0], p[1], GREY, 8);
    txt(ctx, 'A (2, 3)', a[0] - 4, a[1] + 34, ORG, 17, 'center'); txt(ctx, 'B (8, 8)', b[0] - 18, b[1] - 18, BLU, 17, 'center'); txt(ctx, '(4, 4)', p[0] - 12, p[1] - 14, INK, 16, 'right'); };

  /* ---- R4, R5: cluster A's three customers. The slider moves the new centre's line (x in R4, y in R5).
          A small dot slides from each customer down (R4) or across (R5) to the axis, showing the values being averaged ---- */
  const C3 = [[2, 2], [4, 6], [9, 7]];
  const meanPic = axis => (ctx, v) => { const t = now(); chart(ctx);
    ctx.fillStyle = 'rgba(232,140,60,.10)'; ctx.beginPath(); C3.forEach(([x, y], i) => i ? ctx.lineTo(PX(x), PY(y)) : ctx.moveTo(PX(x), PY(y))); ctx.closePath(); ctx.fill();
    C3.forEach(([x, y], i) => { const px = PX(x), py = PY(y), ex = axis === 'x' ? px : PX(0), ey = axis === 'x' ? PY(0) : py;
      dash(ctx, px, py, ex, ey, '#e8b48a', 1.5, [3, 5]); const k = (t * 0.35 + i / 3) % 1; circ(ctx, px + (ex - px) * k, py + (ey - py) * k, 3.5, ORG);
      circ(ctx, ex, ey, 4, ORG); });
    C3.forEach(([x, y], i) => { const [dx, dy] = bob(i, t, 1.2); pt(ctx, PX(x) + dx, PY(y) + dy, ORG, 7); const lf = x > 3; txt(ctx, '(' + x + ', ' + y + ')', PX(x) + (lf ? -12 : 12), PY(y) - 12, INK, 15, lf ? 'right' : 'left'); });
    // the slider's line: where the student puts the new centre (same colour at every value)
    if (axis === 'x') { const x = PX(clamp(v, 0, NX)); dash(ctx, x, PY(0), x, PY(NY), VIO, 3, [10, 6]); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x, PY(0) - 2); ctx.lineTo(x - 9, PY(0) + 14); ctx.lineTo(x + 9, PY(0) + 14); ctx.closePath(); ctx.fill(); }
    else { const y = PY(clamp(v, 0, NY)); dash(ctx, PX(0), y, PX(NX), y, VIO, 3, [10, 6]); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(PX(0) + 2, y); ctx.lineTo(PX(0) - 14, y - 9); ctx.lineTo(PX(0) - 14, y + 9); ctx.closePath(); ctx.fill(); }
    panel(ctx, 520, 230, 410, 110, '#f6f3ff'); txt(ctx, axis === 'x' ? 'x̄ = (x₁ + x₂ + x₃) ÷ 3' : 'ȳ = (y₁ + y₂ + y₃) ÷ 3', 725, 296, VIO, 24, 'center'); };
  const r4 = meanPic('x'), r5 = meanPic('y');

  /* ---- R6: total spread for k = 1 … 5; a dot traces the curve; the slider moves a guide to the chosen k ---- */
  const SP = [100, 40, 15, 12, 10];
  const r6 = (ctx, v) => { const t = now(); panel(ctx, 28, 110, 640, 400);
    const ox = 110, oy = 440, kx = k => ox + (k - 1) * 120 + 40, sy = s => oy - s * 2.9;
    for (let s = 0; s <= 100; s += 20) { line(ctx, ox, sy(s), ox + 540, sy(s), GRID, 1); txt(ctx, String(s), ox - 10, sy(s) + 5, SOFT, 13, 'right'); }
    line(ctx, ox, oy, ox + 540, oy, SOFT, 2.5); line(ctx, ox, oy, ox, sy(100) - 10, SOFT, 2.5);
    for (let k = 1; k <= 5; k++) txt(ctx, String(k), kx(k), oy + 22, SOFT, 15, 'center');
    fitTxt(ctx, W('number of clusters k'), ox + 270, oy + 50, 360, SOFT, 15, 'center');
    ctx.save(); ctx.translate(52, sy(50)); ctx.rotate(-Math.PI / 2); fitTxt(ctx, W('total spread'), 0, 0, 260, SOFT, 15, 'center'); ctx.restore();
    // guide line at the chosen k (same look for every k)
    const gx = kx(clamp(v, 1, 5)); dash(ctx, gx, oy, gx, sy(100) - 6, VIO, 3, [10, 6]); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(gx, oy - 2); ctx.lineTo(gx - 9, oy + 30); ctx.lineTo(gx + 9, oy + 30); ctx.closePath(); ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = BLU; ctx.lineWidth = 3.5; ctx.beginPath(); SP.forEach((s, i) => i ? ctx.lineTo(kx(i + 1), sy(s)) : ctx.moveTo(kx(i + 1), sy(s))); ctx.stroke();
    SP.forEach((s, i) => { pt(ctx, kx(i + 1), sy(s), BLU, 7); txt(ctx, String(s), kx(i + 1) + 10, sy(s) - 12, INK, 16); });
    // a dot that runs along the curve from k = 1 to k = 5 at a steady pace, then starts again
    const u = (t * 0.5) % 5; if (u < 4) { const i = Math.floor(u), f = u - i; circ(ctx, kx(i + 1) + 120 * f, sy(SP[i] + (SP[i + 1] - SP[i]) * f), 5, VIO); }
    // little sketch on the right: more clusters, each with its own centre
    panel(ctx, 690, 220, 240, 200, '#f6f3ff');
    const n = Math.round(clamp(v, 1, 5)); for (let i = 0; i < 18; i++) { const x = 720 + ((i * 53) % 180), y = 250 + ((i * 37) % 140); const [dx, dy] = bob(i, t, 1.5); pt(ctx, x + dx, y + dy, GREY, 4.5); }
    for (let i = 0; i < n; i++) { const a = i / n * TAU + t * 0.25; centre(ctx, 810 + 70 * Math.cos(a) * (n > 1 ? 1 : 0), 320 + 55 * Math.sin(a) * (n > 1 ? 1 : 0), [ORG, BLU, GRN, VIO, RED][i], 8); } };

  /* ---- R7: a share ring for the cluster (15 % of 12 000) that turns slowly; the slider fills a block of people, each = 100 ---- */
  const person = (ctx, x, y, col) => { circ(ctx, x, y - 9, 5.5, col); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 8, y + 9); ctx.quadraticCurveTo(x, y - 8, x + 8, y + 9); ctx.closePath(); ctx.fill(); };
  const r7 = (ctx, v) => { const t = now(); panel(ctx, 28, 110, 470, 400);
    const cx = 262, cy = 300, R = 120, a0 = -Math.PI / 2 + t * 0.15, f = 0.15;
    circ(ctx, cx, cy, R, null, '#e4e0f0', 44);
    ctx.strokeStyle = ORG; ctx.lineWidth = 44; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a0 + f * TAU); ctx.stroke();
    // customers drifting round the ring
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + t * 0.15 + 0.13; const inSlice = ((a - a0) % TAU + TAU) % TAU < f * TAU; circ(ctx, cx + R * Math.cos(a), cy + R * Math.sin(a), 3.2, inSlice ? '#fff' : '#b7b0cf'); }
    const am = a0 + f * TAU / 2; txt(ctx, '15 %', cx + (R + 46) * Math.cos(am), cy + (R + 46) * Math.sin(am) + 6, ORG, 20, 'center');
    txt(ctx, '12 000', cx, cy + 4, INK, 30, 'center'); txt(ctx, '100 %', cx, cy + 32, SOFT, 16, 'center');
    // the block of people set on the slider
    panel(ctx, 520, 210, 410, 290, '#fff');
    const n = Math.round(clamp(v, 0, 4000) / 100); for (let i = 0; i < 40; i++) { const c = i % 10, r = Math.floor(i / 10), x = 557 + c * 37, y = 252 + r * 52;
      if (i < n) { const b = 1.5 * Math.sin(t * 1.4 + i * 0.7); person(ctx, x, y + b, ORG); } else person(ctx, x, y, '#ece9f4'); }
    person(ctx, 560, 476, ORG); txt(ctx, '= 100', 576, 482, SOFT, 16); };

  /* ---- R8 (choice): the groups found; one group (often visits, small spend) is ringed with a slowly turning dashed loop ---- */
  const r8 = ctx => { const t = now(); chart(ctx); scatter(ctx, true);
    const [gx, gy] = GROUPS[0]; ctx.save(); ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 10; ctx.strokeStyle = VIO; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(PX(gx), PY(gy), 2.2 * S, 1.6 * S, 0, 0, TAU); ctx.stroke(); ctx.restore();
    circ(ctx, PX(gx) + 1.6 * S, PY(gy) - 1.9 * S, 17, '#fff', VIO, 3); txt(ctx, '?', PX(gx) + 1.6 * S, PY(gy) - 1.9 * S + 8, VIO, 22, 'center'); };

  /* ================= H167 · Clustering ================= */
  G('w-ai')('H167', 'hskmeans', '🧩', 'Cluster Finder', 'Finding Groups in Data: k-means Clustering, d = √(Δx² + Δy²)',
    '<b>Data mining</b> looks for useful patterns hidden in large sets of data. A shop can draw each customer as a point on a chart, for example visits per month across and spend up, after <b>scaling</b> both to a similar range so that neither one swamps the other. <b>k-means</b> then sorts the points into k groups, called clusters. First, k starting <b>centres</b> are placed. Next, every point joins the centre it is <b>closest</b> to, using the straight-line distance <b>d = √(Δx² + Δy²)</b> from Pythagoras. Then each centre moves to the <b>mean</b> of its own points: the average of their x values and the average of their y values. These two steps repeat until no point changes group. To choose k, the method is run for several values of k and the <b>total spread</b> of the points around their centres is recorded. The spread always shrinks as k grows, so people look for the <b>elbow</b>: the k after which extra clusters give only a small improvement.',
    'd = √((x₂ − x₁)² + (y₂ − y₁)²)      centre = (mean of x, mean of y)      mean = sum ÷ count      part = total × percent ÷ 100',
    'For a distance, square the two differences, add them, then take the square root. A new centre is an average: add the values and divide by how many there are. For the elbow, compare how much the spread drops at each step.',
    'Tip a bag of mixed buttons onto a table and push them into piles by eye. Then, for each pile, find its middle by averaging where the buttons are, and move any button that sits closer to another pile\'s middle. You have just run k-means by hand.',
    [ chp('Groups with no labels', 'The <b>Bluebell Corner Shop</b> (a made-up shop) has records of <b>12 000</b> customers: visits per month and spend. Nobody has marked which customers belong together, so the computer must find natural groups on its own. What kind of machine learning is this?', ['Supervised learning, e.g. a spam filter', 'Unsupervised learning, e.g. clustering', 'Reinforcement learning, e.g. a game bot', 'A fixed rule typed in by hand'], 2,
        'There are no labels or right answers to learn from, so the computer has to find groups by itself from how close the points are: clustering, a kind of unsupervised learning. Supervised learning needs labelled examples, and reinforcement learning needs rewards for actions.', r1),
      pic('How far apart?', 'Each customer is a point: <b>visits per month</b> across and <b>spend</b> up, both scaled from 0 to 10. k-means measures straight-line distance. How far apart are the customers at <b>(2, 3)</b> and <b>(5, 7)</b>?', 5, [0, 10, 0.5, 'distance between customers'],
        'Δx = 5 − 2 = 3 and Δy = 7 − 3 = 4, so d = √(3² + 4²) = √(9 + 16) = √25 = 5.', r2),
      chp('Nearest centre', 'A customer is at <b>(4, 4)</b>. The two cluster centres are <b>A (2, 3)</b> and <b>B (8, 8)</b>. k-means puts each point with its <b>nearest</b> centre. Which cluster does this customer join?', ['Cluster A', 'Cluster B', 'Both: it is the same distance from each', 'Neither: it starts a cluster of its own'], 1,
        'To A: √((4 − 2)² + (4 − 3)²) = √(4 + 1) = √5 ≈ 2.24. To B: √((8 − 4)² + (8 − 4)²) = √(16 + 16) = √32 ≈ 5.66. A is much nearer, so the customer joins cluster A.', r3),
      pic('Move the centre: x', 'Cluster A now holds three customers: <b>(2, 2)</b>, <b>(4, 6)</b> and <b>(9, 7)</b>. k-means moves the centre to the <b>mean</b> of its points. Set the new centre\'s <b>x</b>.', 5, [0, 10, 0.5, 'new centre x'],
        'The new x is the mean of the x values: (2 + 4 + 9) ÷ 3 = 15 ÷ 3 = 5. The far point at x = 9 pulls the centre towards it.', r4),
      pic('Move the centre: y', 'The same three customers: <b>(2, 2)</b>, <b>(4, 6)</b> and <b>(9, 7)</b>. Set the new centre\'s <b>y</b>, the mean of their y values.', 5, [0, 9, 0.5, 'new centre y'],
        'The new y is (2 + 6 + 7) ÷ 3 = 15 ÷ 3 = 5, so the centre moves to (5, 5). Every point is then checked again against the new centres, and the steps repeat until nothing changes.', r5),
      pic('Find the elbow', 'The shop runs k-means for k = 1 to 5 and records the <b>total spread</b> (how far the points lie from their centres): <b>100, 40, 15, 12, 10</b>. Spread always falls as k grows. At which k is the <b>elbow</b>, after which more clusters help only a little?', 3, [1, 5, 1, 'best number of clusters (k)'],
        'The spread drops by 100 − 40 = 60 from k = 1 to 2 and by 40 − 15 = 25 from k = 2 to 3, but then only by 15 − 12 = 3 and 12 − 10 = 2. The bend is at k = 3: more clusters barely help.', r6),
      pic('How big is the group?', 'The shop has <b>12 000</b> customers. One cluster, "frequent visitors with small baskets", holds <b>15 %</b> of them. How many customers is that?', 1800, [0, 4000, 100, 'customers in this cluster'],
        '15 % of 12 000 = 12 000 × 15 ÷ 100 = 120 × 15 = 1800 customers.', r7),
      chp('Use it with care', 'One cluster is customers who <b>visit often</b> but <b>spend little</b>. A manager says: "This proves they are short of money, and we can sell the list to other companies." What is the careful view?', ['It proves the reason why they spend little', 'Shows who is alike, not why; get consent', 'Clusters are just random, so ignore them', 'Selling is fine once the names are removed'], 2,
        'A cluster only shows that these customers behave alike in the numbers measured; it cannot tell why, so the shop would have to ask or study more. Customer data must be collected with consent, used only for the purpose people agreed to, and kept private. Removing names is not enough, because visit times and spending can still point to a person.', r8) ]);
})();
