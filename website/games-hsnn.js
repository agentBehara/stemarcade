/* ================= HIGH SCHOOL · Maths · Neural networks (syllabus topic H111) =================
   The maths inside a neural network: a perceptron's weighted sum, ReLU and sigmoid, mean squared error,
   one gradient-descent step on a loss curve, the output size of a convolution, the parameters of a dense layer,
   which network family suits which data, and what dropout is for.
   Eight rounds (six sliders, two four-way choices). Motion: signals flowing along connections, weights glowing,
   a fixed demo ball stepping down a loss curve, a convolution window gliding over an image, dropout switching
   hidden neurons off and on. No canvas words except maths symbols. Placed in Maths → Calculus (m-calc). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Grade 12 · Neural Networks';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = s => '800 ' + s + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const POS = '#e8833a', NEG = '#3d7fd9', WIRE = '#c9c3e3', CELL = '#eef0f7';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a signal: a small dot travelling along a segment, k = 0…1 loops with the clock
  const pulse = (ctx, x0, y0, x1, y1, k, col, R = 4.5) => { k = ((k % 1) + 1) % 1; dot(ctx, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, col, R); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#d6d0ee'; ctx.lineWidth = 2; ctx.stroke(); };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---- four options in a column on the right; long text shrinks to 17px on one line, then wraps onto two lines ---- */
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

  /* ---- R1: a perceptron; signals flow from the inputs into Σ, the step function on the right shows the output for the z set on the slider ---- */
  const r1 = (ctx, v) => { const t = now(), nx = 380, ny = 300, X = [[96, 175], [96, 300], [96, 425]], xs = ['x₁ = 2', 'x₂ = 1', 'x₃ = 3'], ws = [0.5, -1, 1], wl = ['w₁ = 0.5', 'w₂ = −1', 'w₃ = 1'];
    X.forEach(([x, y], i) => { const col = ws[i] > 0 ? POS : NEG; line(ctx, x + 30, y, nx - 46, ny, col, 1.5 + 2.5 * Math.abs(ws[i]));
      for (let j = 0; j < 2; j++) pulse(ctx, x + 30, y, nx - 46, ny, t * 0.45 + j * 0.5 + i * 0.17, col, 3 + 2 * Math.abs(ws[i]));
      circ(ctx, x, y, 30, '#fff', INK, 2.5); txt(ctx, xs[i], x, y + 50, INK, 16, 'center');
      const k = 0.42, mx = x + 30 + (nx - 46 - x - 30) * k, my = y + (ny - y) * k; U.text(ctx, wl[i], mx, my + 6, { size:17, color:col, align:'center', bg:'rgba(255,255,255,.92)' }); });
    // bias comes in from below
    line(ctx, nx, 470, nx, ny + 46, '#9a91c4', 2.5); pulse(ctx, nx, 470, nx, ny + 46, t * 0.45, '#9a91c4', 4); txt(ctx, 'b = −1.5', nx + 12, 470, '#7d74aa', 17);
    circ(ctx, nx, ny, 46, '#f3efff', VIO, 3); txt(ctx, 'Σ', nx, ny + 12, VIO, 34, 'center');
    // Σ → the step function
    arrow(ctx, nx + 48, ny, 500, ny, VIO, 3); pulse(ctx, nx + 48, ny, 494, ny, t * 0.45 + 0.3, VIO, 4.5); txt(ctx, 'z', 462, ny - 12, VIO, 18, 'center');
    const gx = 505, gy = 210, gw = 200, gh = 170; panel(ctx, gx, gy, gw, gh); const ZX = z => gx + 16 + (z + 5) / 10 * (gw - 32), YY = o => gy + gh - 34 - o * (gh - 74);
    line(ctx, gx + 12, YY(0), gx + gw - 10, YY(0), SOFT, 1.5); line(ctx, ZX(0), gy + 12, ZX(0), gy + gh - 22, SOFT, 1.5);
    ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ZX(-5), YY(0)); ctx.lineTo(ZX(0), YY(0)); ctx.moveTo(ZX(0), YY(1)); ctx.lineTo(ZX(5), YY(1)); ctx.stroke();
    circ(ctx, ZX(0), YY(1), 4, GRN); circ(ctx, ZX(0), YY(0), 4, '#fff', GRN, 2);
    txt(ctx, '0', ZX(0), gy + gh - 8, SOFT, 13, 'center'); txt(ctx, '1', ZX(0) - 8, YY(1) + 5, SOFT, 13, 'right'); txt(ctx, 'z', gx + gw - 14, YY(0) - 8, SOFT, 14, 'center');
    const z = clamp(v, -5, 5), o = z >= 0 ? 1 : 0; ctx.setLineDash([5, 4]); line(ctx, ZX(z), gy + 14, ZX(z), gy + gh - 24, '#9a91c4', 2); ctx.setLineDash([]); circ(ctx, ZX(z), YY(o), 7, VIO);
    // output wire
    arrow(ctx, gx + gw / 2, gy + gh, gx + gw / 2, 460, INK, 2.5); circ(ctx, gx + gw / 2, 478, 16, '#fff', INK, 2.5); txt(ctx, 'y', gx + gw / 2, 484, INK, 17, 'center');
    data(ctx, ['z = w·x + b', 'y = 1 (z ≥ 0)', 'y = 0 (z < 0)'], 740, 250, VIO); };

  /* ---- R2: three neurons, each with its activation graph; their outputs flow into Σ; the bar on the right shows the sum set on the slider ---- */
  const relu = z => Math.max(0, z), sig = z => 1 / (1 + Math.exp(-z));
  const r2 = (ctx, v) => { const t = now(), rows = [[175, 3, 'ReLU', relu, 'z = 3'], [300, -2, 'ReLU', relu, 'z = −2'], [425, 0, 'σ', sig, 'z = 0']], sx = 600, sy = 300;
    rows.forEach(([y, z, name, f, lab], i) => { txt(ctx, lab, 40, y + 6, INK, 18);
      line(ctx, 112, y, 196, y, WIRE, 3); pulse(ctx, 112, y, 196, y, t * 0.5 + i * 0.3, VIO, 4);
      // the activation graph, with a mark on the z axis at the given z
      const gx = 200, gy = y - 52, gw = 200, gh = 104; panel(ctx, gx, gy, gw, gh);
      const z0 = f === sig ? -6 : -4, z1 = -z0, o0 = f === sig ? 0 : -1, o1 = f === sig ? 1 : 4;
      const ZX = q => gx + 14 + (q - z0) / (z1 - z0) * (gw - 28), OY = q => gy + gh - 14 - (q - o0) / (o1 - o0) * (gh - 28);
      line(ctx, gx + 10, OY(0), gx + gw - 10, OY(0), SOFT, 1.5); line(ctx, ZX(0), gy + 8, ZX(0), gy + gh - 8, SOFT, 1.5);
      if (f === sig) { ctx.setLineDash([3, 4]); line(ctx, gx + 10, OY(1), gx + gw - 10, OY(1), '#c9c3e3', 1.5); ctx.setLineDash([]); }
      ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const q = z0 + (z1 - z0) * k / 60, px = ZX(q), py = OY(f(q)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
      ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(ZX(z), OY(0) + 2); ctx.lineTo(ZX(z) - 6, OY(0) + 12); ctx.lineTo(ZX(z) + 6, OY(0) + 12); ctx.closePath(); ctx.fill();
      txt(ctx, name, gx + 10, gy + 22, GRN, 16);
      // output wire into Σ
      line(ctx, gx + gw, y, sx - 40, sy, WIRE, 3); pulse(ctx, gx + gw, y, sx - 40, sy, t * 0.5 + i * 0.3 + 0.5, VIO, 4); });
    circ(ctx, sx, sy, 40, '#f3efff', VIO, 3); txt(ctx, 'Σ', sx, sy + 11, VIO, 30, 'center'); arrow(ctx, sx + 42, sy, 728, sy, VIO, 3);
    // the sum gauge (−2 … 5)
    const bx = 760, top = 214, bot = 484, Y = q => bot - (q + 2) / 7 * (bot - top); ctx.fillStyle = '#fff'; U.rr(ctx, bx, top, 46, bot - top, 10); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const q = clamp(v, -2, 5); ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(bx + 4, Math.min(Y(q), Y(0)), 38, Math.abs(Y(q) - Y(0)));
    for (let k = -2; k <= 5; k++) { line(ctx, bx + 46, Y(k), bx + 54, Y(k), SOFT, 2); txt(ctx, k < 0 ? '−' + (-k) : String(k), bx + 60, Y(k) + 5, SOFT, 13); }
    line(ctx, bx, Y(0), bx + 46, Y(0), INK, 2); line(ctx, bx - 6, Y(q), bx + 52, Y(q), VIO, 3); };

  /* ---- R3: four data points; true values y, predictions ŷ, the error between them and its square; the square on the right has the area set on the slider ---- */
  const YT = [3, 5, 2, 4], YP = [2, 5, 4, 3];
  const r3 = (ctx, v) => { const t = now(), ox = 80, oy = 455, s = 50, X = i => 140 + i * 130, Y = q => oy - q * s;
    line(ctx, ox, oy, 640, oy, SOFT, 2); line(ctx, ox, oy, ox, 120, SOFT, 2);
    for (let k = 1; k <= 6; k++) { line(ctx, ox - 5, Y(k), ox, Y(k), SOFT, 2); txt(ctx, String(k), ox - 10, Y(k) + 5, SOFT, 13, 'right'); }
    // a soft highlight steps from point to point (2 s each)
    const hi = Math.floor(t / 2) % 4, fade = 0.5 - 0.5 * Math.cos(TAU * ((t / 2) % 1));
    ctx.fillStyle = 'rgba(123,92,255,' + (0.05 + 0.1 * fade).toFixed(3) + ')'; U.rr(ctx, X(hi) - 42, 120, 104, oy - 120, 12); ctx.fill();
    YT.forEach((y, i) => { const p = YP[i], e = y - p, x = X(i);
      if (e) { const a = Math.abs(e) * s; ctx.fillStyle = 'rgba(217,71,63,.13)'; ctx.fillRect(x + 4, Y(Math.max(y, p)), a, a); ctx.strokeStyle = 'rgba(217,71,63,.55)'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 4, Y(Math.max(y, p)), a, a);
        ctx.setLineDash([5, 4]); line(ctx, x, Y(y), x, Y(p), RED, 2.5); ctx.setLineDash([]); }
      circ(ctx, x, Y(y), 8, GRN); circ(ctx, x, Y(p), 8, '#fff', ORG, 3);
      if (p === y) txt(ctx, String(y), x - 14, Y(y) + 5, INK, 15, 'right'); else { txt(ctx, String(y), x - 14, Y(y) + 5, GRN, 15, 'right'); txt(ctx, String(p), x - 14, Y(p) + 5, ORG, 15, 'right'); } });
    // legend
    circ(ctx, 470, 136, 7, GRN); txt(ctx, 'y', 484, 142, GRN, 18); circ(ctx, 530, 136, 7, '#fff', ORG, 3); txt(ctx, 'ŷ', 544, 142, ORG, 18); line(ctx, 584, 136, 604, 136, RED, 2.5); txt(ctx, 'y − ŷ', 610, 142, RED, 16);
    // the mean square: area v in the same units as the error squares
    const a = Math.sqrt(clamp(v, 0, 5)) * s, cx = 810, cy = 360; txt(ctx, 'MSE', cx, 236, VIO, 18, 'center');
    if (a > 0.5) { ctx.fillStyle = 'rgba(123,92,255,.2)'; ctx.fillRect(cx - a / 2, cy - a / 2, a, a); ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.strokeRect(cx - a / 2, cy - a / 2, a, a); } };

  /* ---- R4: the loss curve L = w²; the weight at w = 2 with its tangent (slope 4); the slider sets the new weight.
     A fixed demo ball on the other side of the valley keeps stepping downhill (w ← 0.7w each step) and starts again. ---- */
  const r4 = (ctx, v) => { const t = now(), ox = 340, oy = 460, sx = 90, sy = 34, X = w => ox + w * sx, Y = L => oy - L * sy;
    line(ctx, 50, oy, 650, oy, SOFT, 2); line(ctx, ox, oy + 6, ox, 140, SOFT, 2); txt(ctx, 'w', 654, oy + 6, SOFT, 17); txt(ctx, 'L', ox + 10, 150, SOFT, 17);
    for (let k = -3; k <= 3; k++) { line(ctx, X(k), oy, X(k), oy + 6, SOFT, 2); txt(ctx, k < 0 ? '−' + (-k) : String(k), X(k), oy + 24, SOFT, 13, 'center'); }
    ctx.strokeStyle = BLU; ctx.lineWidth = 3.5; ctx.beginPath(); for (let k = 0; k <= 80; k++) { const w = -3.1 + 6.2 * k / 80, px = X(w), py = Y(w * w); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    // the demo ball: starts at w = −2.8, each step multiplies w by 0.7 (1.2 s per step, 6 steps, then starts over)
    const per = 1.2, n = Math.floor(t / per) % 6, f = (t / per) % 1, wa = -2.8 * Math.pow(0.7, n), wb = wa * 0.7, e = f < 0.6 ? 0.5 - 0.5 * Math.cos(Math.PI * f / 0.6) : 1, wd = wa + (wb - wa) * e;
    circ(ctx, X(wd), Y(wd * wd) - 9, 9, 'rgba(240,160,60,.85)', '#b8741e', 2);
    // current weight and its tangent
    const w0 = 2, L0 = 4; ctx.setLineDash([6, 5]); line(ctx, X(w0 - 0.7), Y(L0 - 2.8), X(w0 + 0.35), Y(L0 + 1.4), RED, 2.5); ctx.setLineDash([]);
    ctx.setLineDash([3, 4]); line(ctx, X(w0), Y(L0), X(w0), oy, '#e2a3a0', 1.5); ctx.setLineDash([]); circ(ctx, X(w0), Y(L0), 9, RED);
    // the new weight from the slider
    const w1 = clamp(v, -3, 3); ctx.setLineDash([3, 4]); line(ctx, X(w1), Y(w1 * w1), X(w1), oy, '#a99be0', 2); ctx.setLineDash([]); circ(ctx, X(w1), Y(w1 * w1), 8, '#fff', VIO, 3);
    if (Math.abs(w1 - w0) > 0.05) arrow(ctx, X(w0), oy - 14, X(w1), oy - 14, VIO, 2.5);
    data(ctx, ['w = 2', '∂L/∂w = 4', 'η = 0.1', 'w ← w − η·∂L/∂w'], 712, 236, VIO); };

  /* ---- R5: a 32 × 32 image with a padding ring, a 4 × 4 window gliding over it; the output grid has the width set on the slider ---- */
  const r5 = (ctx, v) => { const t = now(), c = 8, n = 34, gx = 40, gy = 160, S = n * c;
    ctx.fillStyle = '#e3e5ee'; ctx.fillRect(gx, gy, S, S); ctx.fillStyle = '#fbfbfe'; ctx.fillRect(gx + c, gy + c, S - 2 * c, S - 2 * c);
    // a soft picture on the image: a ring and a bar (fixed)
    ctx.save(); ctx.beginPath(); ctx.rect(gx + c, gy + c, S - 2 * c, S - 2 * c); ctx.clip(); ctx.strokeStyle = 'rgba(80,90,130,.35)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(gx + 120, gy + 130, 62, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(80,90,130,.3)'; ctx.fillRect(gx + 190, gy + 40, 26, 190); ctx.restore();
    ctx.strokeStyle = 'rgba(120,128,160,.35)'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k <= n; k++) { ctx.moveTo(gx + k * c, gy); ctx.lineTo(gx + k * c, gy + S); ctx.moveTo(gx, gy + k * c); ctx.lineTo(gx + S, gy + k * c); } ctx.stroke();
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.strokeRect(gx, gy, S, S); ctx.strokeStyle = INK; ctx.strokeRect(gx + c, gy + c, S - 2 * c, S - 2 * c);
    txt(ctx, '32 × 32', gx + S / 2, gy - 12, INK, 17, 'center');
    // the window glides smoothly (a neutral scan, not stride by stride)
    const W = 4 * c, u = 0.5 - 0.5 * Math.cos(TAU * t / 5), w = 0.5 - 0.5 * Math.cos(TAU * t / 17), wx = gx + u * (S - W), wy = gy + w * (S - W);
    ctx.fillStyle = 'rgba(232,131,58,.22)'; ctx.fillRect(wx, wy, W, W); ctx.strokeStyle = POS; ctx.lineWidth = 3; ctx.strokeRect(wx, wy, W, W);
    // the output grid: v × v cells in a fixed 200 px square
    const m = Math.max(1, Math.round(clamp(v, 0, 40))), ox = 420, oy = 210, OS = 200, cs = OS / m;
    ctx.fillStyle = '#fbfbfe'; ctx.fillRect(ox, oy, OS, OS);
    if (v >= 0.5) { ctx.strokeStyle = 'rgba(123,92,255,.45)'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k <= m; k++) { ctx.moveTo(ox + k * cs, oy); ctx.lineTo(ox + k * cs, oy + OS); ctx.moveTo(ox, oy + k * cs); ctx.lineTo(ox + OS, oy + k * cs); } ctx.stroke();
      const px = ox + u * (OS - cs), py = oy + w * (OS - cs); ctx.fillStyle = 'rgba(232,131,58,.45)'; ctx.fillRect(px, py, cs, cs);
      ctx.setLineDash([4, 5]); line(ctx, wx + W, wy, px, py, '#e8b088', 1.5); line(ctx, wx + W, wy + W, px, py + cs, '#e8b088', 1.5); ctx.setLineDash([]); }
    ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.strokeRect(ox, oy, OS, OS); txt(ctx, '? × ?', ox + OS / 2, oy - 12, VIO, 17, 'center');
    data(ctx, ['n = 32', 'k = 4', 'p = 1', 's = 2', '(n − k + 2p)/s + 1'], 712, 236, VIO); };

  /* ---- R6: a dense layer, 64 inputs (12 drawn) fully joined to 10 outputs; weights glow softly, signals flow; the gauge on the right shows the count set on the slider ---- */
  const IN = Array.from({ length:12 }, (_, i) => 128 + i * 29), OUT = Array.from({ length:10 }, (_, i) => 150 + i * 32);
  const PH = Array.from({ length:120 }, (_, i) => ((i * 37) % 101) / 101 * TAU), SG = Array.from({ length:120 }, (_, i) => (i * 53) % 7 < 3 ? 1 : -1);
  const r6 = (ctx, v) => { const t = now(), x0 = 110, x1 = 470;
    IN.forEach((ya, i) => OUT.forEach((yb, j) => { const k = i * 10 + j, g = 0.5 + 0.5 * Math.sin(t * 1.1 + PH[k]);
      ctx.strokeStyle = (SG[k] > 0 ? 'rgba(232,131,58,' : 'rgba(61,127,217,') + (0.1 + 0.3 * g).toFixed(3) + ')'; ctx.lineWidth = 1 + 1.2 * g; ctx.beginPath(); ctx.moveTo(x0 + 11, ya); ctx.lineTo(x1 - 11, yb); ctx.stroke(); }));
    for (let q = 0; q < 8; q++) { const i = (q * 5) % 12, j = (q * 3) % 10; pulse(ctx, x0 + 11, IN[i], x1 - 11, OUT[j], t * 0.35 + q / 8, VIO, 3.5); }
    IN.forEach(y => circ(ctx, x0, y, 10, '#fff', INK, 2)); OUT.forEach(y => circ(ctx, x1, y, 11, '#f3efff', VIO, 2.5));
    txt(ctx, '⋮', x0, 482, INK, 20, 'center'); txt(ctx, '64', x0, 510, INK, 18, 'center'); txt(ctx, '10', x1, 510, VIO, 18, 'center');
    // one bias per output neuron
    OUT.forEach(y => { line(ctx, x1 + 12, y, x1 + 40, y, '#9a91c4', 2); ctx.fillStyle = '#fff'; U.rr(ctx, x1 + 40, y - 9, 22, 18, 4); ctx.fill(); ctx.strokeStyle = '#9a91c4'; ctx.lineWidth = 1.5; ctx.stroke(); txt(ctx, 'b', x1 + 51, y + 5, '#7d74aa', 13, 'center'); });
    txt(ctx, 'z = Wx + b', 560, 130, VIO, 18);
    // the parameter gauge (0 … 1000)
    const bx = 760, top = 214, bot = 484, Y = q => bot - q / 1000 * (bot - top); ctx.fillStyle = '#fff'; U.rr(ctx, bx, top, 46, bot - top, 10); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const q = clamp(v, 0, 1000); ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(bx + 4, Y(q), 38, bot - Y(q) - 3);
    for (let k = 0; k <= 1000; k += 250) { line(ctx, bx + 46, Y(k), bx + 54, Y(k), SOFT, 2); txt(ctx, String(k), bx + 60, Y(k) + 5, SOFT, 13); } };

  /* ---- R7: the three kinds of data, each moving the way it arrives (no network drawn, so no option is pointed to) ---- */
  // finger rays: start point, angle from vertical, bone lengths (metacarpal, then phalanges)
  const HAND = [[244, 326, -0.75, [16, 14, 11]], [252, 324, -0.2, [24, 15, 10, 8]], [261, 323, -0.04, [25, 17, 11, 8]], [270, 324, 0.12, [24, 16, 10, 8]], [278, 327, 0.3, [21, 12, 8, 7]]];
  const r7 = ctx => { const t = now();
    // hourly heart-rate readings scrolling in time
    panel(ctx, 24, 104, 470, 124); ctx.save(); ctx.beginPath(); ctx.rect(30, 110, 458, 112); ctx.clip();
    ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let x = 30; x <= 488; x += 3) { const u = (x - 30) / 40 + t * 0.6, ph = u % 1, beat = ph < 0.08 ? Math.sin(ph / 0.08 * Math.PI) * 38 : ph < 0.14 ? -Math.sin((ph - 0.08) / 0.06 * Math.PI) * 12 : 0; const y = 172 - beat + 4 * Math.sin(u * 0.7); x === 30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke(); ctx.restore(); txt(ctx, '♥', 46, 132, RED, 20, 'center');
    // an X-ray picture of a hand (soft bones on a dark film), breathing gently in brightness
    panel(ctx, 24, 240, 470, 124); const b = 0.72 + 0.12 * Math.sin(t * 1.2);
    ctx.fillStyle = '#20263a'; U.rr(ctx, 170, 248, 180, 108, 8); ctx.fill(); const bone = 'rgba(230,236,255,' + b.toFixed(3) + ')'; ctx.lineCap = 'round';
    line(ctx, 252, 352, 252, 330, bone, 9); line(ctx, 270, 352, 270, 330, bone, 9);
    HAND.forEach(([x0, y0, a, segs], i) => { let x = x0, y = y0; segs.forEach((L, j) => { const x1 = x + Math.sin(a) * L, y1 = y - Math.cos(a) * L; line(ctx, x, y, x1, y1, bone, j ? 5 : 6); x = x1 + Math.sin(a) * 3; y = y1 - Math.cos(a) * 3; }); });
    ctx.lineCap = 'butt';
    // a written note, its words appearing one by one
    panel(ctx, 24, 376, 470, 124); const WD = [[60, 70], [140, 46], [196, 90], [296, 54], [360, 84], [60, 110], [180, 62], [252, 96], [358, 40]], shown = Math.floor((t / 0.5) % 14);
    WD.forEach(([x, w], i) => { const row = i < 5 ? 0 : 1, on = t === 0 || i < shown; ctx.fillStyle = on ? 'rgba(80,90,130,.55)' : 'rgba(80,90,130,.12)'; U.rr(ctx, x, 410 + row * 40, w, 14, 7); ctx.fill(); }); };

  /* ---- R8: a small network in training; dropout switches a different set of hidden neurons off every 1.5 s, signals pass only through the rest ---- */
  const L8 = [[70, [180, 260, 340, 420]], [200, [150, 214, 278, 342, 406, 470]], [330, [150, 214, 278, 342, 406, 470]], [450, [260, 360]]];
  const DROP = [[1, 4, 9], [0, 3, 8, 11], [2, 5, 7], [1, 3, 6, 10], [0, 4, 8], [2, 5, 9, 11]];
  const r8 = ctx => { const t = now(), st = Math.floor(t / 1.5) % DROP.length, f = (t / 1.5) % 1, prev = DROP[(st + DROP.length - 1) % DROP.length], cur = DROP[st];
    // off-ness of hidden neuron h (0…11) fades in over 0.3 s, so nothing blinks
    const off = h => { const a = cur.includes(h) ? 1 : 0, b = prev.includes(h) ? 1 : 0, k = t === 0 ? 1 : Math.min(1, f / 0.2); return b + (a - b) * k; };
    const hid = (l, i) => l === 1 ? i : l === 2 ? 6 + i : -1, liveOf = (l, i) => { const h = hid(l, i); return h < 0 ? 1 : 1 - off(h); };
    for (let l = 0; l < 3; l++) { const [xa, A] = L8[l], [xb, B] = L8[l + 1];
      A.forEach((ya, i) => B.forEach((yb, j) => { const a = Math.min(liveOf(l, i), liveOf(l + 1, j)); ctx.strokeStyle = 'rgba(123,92,255,' + (0.06 + 0.3 * a).toFixed(3) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xa + 13, ya); ctx.lineTo(xb - 13, yb); ctx.stroke();
        if (a > 0.95 && (i + j + l) % 3 === 0) pulse(ctx, xa + 13, ya, xb - 13, yb, t * 0.6 + (i * 0.13 + j * 0.29 + l * 0.41), VIO, 3.5); })); }
    L8.forEach(([x, Y], l) => Y.forEach((y, i) => { const a = liveOf(l, i), fill = l === 3 ? '#f3efff' : '#fff';
      circ(ctx, x, y, 13, fill, 'rgba(43,35,64,' + (0.25 + 0.75 * a).toFixed(3) + ')', 2.5);
      if (a < 0.98) { ctx.fillStyle = 'rgba(200,200,215,' + (0.85 * (1 - a)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill();
        const r = 7 * (1 - a); line(ctx, x - r, y - r, x + r, y + r, 'rgba(217,71,63,' + (1 - a).toFixed(3) + ')', 2.5); line(ctx, x + r, y - r, x - r, y + r, 'rgba(217,71,63,' + (1 - a).toFixed(3) + ')', 2.5); } })); };

  /* ================= H111 · Neural networks ================= */
  G('m-calc')('H111', 'hsnn', '🧠', 'Neural Network Lab', 'Neural Networks: z = w·x + b, Loss & Gradient Descent',
    'A neuron adds up its inputs, each times a <b>weight</b>, plus a <b>bias</b>: <b>z = w·x + b</b>. An <b>activation function</b> then shapes the result: a step gives 0 or 1, <b>ReLU(z) = max(0, z)</b> cuts negatives to 0, and the <b>sigmoid σ(z) = 1/(1 + e⁻ᶻ)</b> squeezes z into 0…1 with σ(0) = 0.5. Training measures how wrong the network is with a <b>loss</b> such as the mean squared error, then moves every weight a small step <b>against the slope of the loss</b>: <b>w ← w − η·∂L/∂w</b> (gradient descent, η = learning rate). A dense layer has inputs × outputs weights plus one bias per output. <b>CNNs</b> slide small filters over images, giving an output (n − k + 2p)/s + 1 wide; <b>RNNs/LSTMs</b> carry memory through time series; <b>transformers</b> use attention on text. <b>Dropout</b> switches random neurons off while training so the network cannot overfit.',
    'z = w·x + b      ReLU(z) = max(0, z)      σ(z) = 1/(1 + e⁻ᶻ)      MSE = mean of (y − ŷ)²      w ← w − η·∂L/∂w      out = (n − k + 2p)/s + 1      parameters = inputs × outputs + outputs',
    'Multiply each input by its own weight, then add them up and add the bias. For gradient descent, subtract the learning rate times the slope. For a dense layer, do not forget one bias per output neuron.',
    'Open a free neural-network playground in your browser, train a tiny network on two clusters of dots, and watch the loss fall as the weights change. Try a learning rate that is too large: the loss jumps around instead of going down.',
    [ pic('Perceptron', 'A perceptron has inputs <b>x = (2, 1, 3)</b>, weights <b>w = (0.5, −1, 1)</b> and bias <b>b = −1.5</b>. Set its weighted sum <b>z = w·x + b</b>. Its step output is 1 when z ≥ 0 and 0 otherwise.', 1.5, [-5, 5, 0.5, 'weighted sum z'],
        'z = 0.5 × 2 + (−1) × 1 + 1 × 3 + (−1.5) = 1 − 1 + 3 − 1.5 = 1.5. Since z ≥ 0, the step output is 1: the perceptron fires.', r1),
      pic('ReLU and sigmoid', 'Two ReLU neurons receive <b>z = 3</b> and <b>z = −2</b>, and a sigmoid neuron receives <b>z = 0</b>. With <b>ReLU(z) = max(0, z)</b> and <b>σ(z) = 1/(1 + e⁻ᶻ)</b>, set the sum of the three outputs.', 3.5, [-2, 5, 0.5, 'sum of outputs'],
        'ReLU(3) = 3, ReLU(−2) = 0 because negatives are cut to 0, and σ(0) = 1/(1 + 1) = 0.5. Sum = 3 + 0 + 0.5 = 3.5.', r2),
      pic('Mean squared error', 'A model predicts <b>ŷ = 2, 5, 4, 3</b> for four data points whose true values are <b>y = 3, 5, 2, 4</b>. Set the mean squared error, the average of <b>(y − ŷ)²</b>.', 1.5, [0, 5, 0.25, 'mean squared error'],
        'Errors: 3 − 2 = 1, 5 − 5 = 0, 2 − 4 = −2, 4 − 3 = 1. Squares: 1, 0, 4, 1, sum 6. MSE = 6 ÷ 4 = 1.5. Squaring makes the miss of 2 count four times as much as a miss of 1.', r3),
      pic('Gradient descent step', 'A weight is at <b>w = 2</b>, the slope of the loss there is <b>∂L/∂w = 4</b> and the learning rate is <b>η = 0.1</b>. Set the new weight after one step <b>w ← w − η·∂L/∂w</b>.', 1.6, [0, 3, 0.1, 'new weight w'],
        'w ← 2 − 0.1 × 4 = 2 − 0.4 = 1.6. The step goes against the slope, downhill to a lower loss; adding instead would give 2.4 and climb uphill.', r4),
      pic('Convolution output', 'A <b>32 × 32</b> image passes through a convolution with a <b>4 × 4</b> filter, padding <b>p = 1</b> and stride <b>s = 2</b>. Set the width of the output, <b>(n − k + 2p)/s + 1</b>.', 16, [0, 40, 1, 'output width'],
        '(32 − 4 + 2 × 1)/2 + 1 = 30/2 + 1 = 15 + 1 = 16, so the output is 16 × 16. With no padding and stride 1, a 28 × 28 image and a 5 × 5 filter give 28 − 5 + 1 = 24.', r5),
      pic('Dense layer', 'A dense layer joins <b>64</b> inputs to <b>10</b> output neurons. Every input has its own weight to every output, and each output has one bias. Set the number of trainable parameters.', 650, [0, 1000, 10, 'parameters'],
        'Weights: 64 × 10 = 640. Biases: one per output, 10. Parameters = 640 + 10 = 650. Forgetting the biases gives 640.', r6),
      chp('The right network', 'A hospital wants AI for three tasks: <b>hourly heart-rate readings</b>, <b>X-ray images</b> and <b>doctors\' written notes</b>. Which network family suits each?', ['Readings: CNN · X-rays: LSTM · notes: transformer', 'Readings: LSTM · X-rays: CNN · notes: transformer', 'Readings: transformer · X-rays: LSTM · notes: CNN', 'One small dense network suits all three'], 2,
        'An RNN/LSTM carries a memory along a sequence in time, a CNN slides small filters over an image to find edges and shapes, and a transformer uses attention to link words anywhere in a text. Transformers now also handle long series and images well.', r7),
      chp('Dropout', 'While a network trains, <b>dropout</b> switches off a different random set of hidden neurons at every step; for testing all neurons are used again. What is dropout for?', ['Faster training by skipping data', 'Removing wrong examples from the data', 'Less overfitting: no neuron can be relied on', 'A smaller finished network'], 3,
        'With random neurons missing, the network cannot lean on a few neurons that memorise the training data, so it learns spread-out features that also work on new data: less overfitting. At test time every neuron works again.', r8) ]);
})();
