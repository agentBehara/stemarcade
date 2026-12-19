/* ================= HIGH SCHOOL · Physics: semiconductor electronics (syllabus topic H26) =================
   Six rounds: choose the dopant for p-type silicon, bridge-rectifier output frequency, truth table of a small
   gate network, two NAND gates acting as one gate, transistor current gain, Zener regulator series resistor.
   Gate symbols, wires with 0/1 lights, waveforms and a transistor are drawn on the canvas.
   Canvas words go through T(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Semiconductor Electronics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // small arrowheads (conventional current, or a signal) spaced sp along the polyline pts, shifted off px along it
  const chev = (ctx, pts, off, col = '#fff', sp = 34, sz = 5) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    ctx.fillStyle = col; for (let s = ((off % sp) + sp) % sp + 6; s < L - 6; s += sp) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = (s - g[0]) / g[1], a = Math.atan2(g[3][1] - g[2][1], g[3][0] - g[2][0]);
      const x = g[2][0] + (g[3][0] - g[2][0]) * f, y = g[2][1] + (g[3][1] - g[2][1]) * f, c = Math.cos(a), n = Math.sin(a); ctx.beginPath(); ctx.moveTo(x + sz * c, y + sz * n); ctx.lineTo(x - sz * c - sz * n, y - sz * n + sz * c); ctx.lineTo(x - sz * c + sz * n, y - sz * n - sz * c); ctx.closePath(); ctx.fill(); } };
  /* ---- wires and schematic parts ---- */
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const arrowHead = (ctx, x, y, a, s = 8) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(a - 0.45), y - s * Math.sin(a - 0.45)); ctx.lineTo(x - s * Math.cos(a + 0.45), y - s * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const wire = (ctx, pts, col = INK, lw = 3) => { stroke(ctx, col, lw); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const BODY = {
    R: ctx => { ctx.beginPath(); ctx.moveTo(-30, 0); for (let i = 0; i < 6; i++) ctx.lineTo(-25 + i * 10, i % 2 ? 10 : -10); ctx.lineTo(30, 0); ctx.stroke(); return 30; },
    D: ctx => { ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-14, 16); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill(); line(ctx, 14, -16, 14, 16, INK, 4); return 14; },
    Z: ctx => { BODY.D(ctx); line(ctx, 14, -16, 7, -23, INK, 4); line(ctx, 14, 16, 21, 23, INK, 4); return 14; },
    // cell: the long (+) plate is on the side of (x1, y1)
    B: ctx => { line(ctx, -6, -24, -6, 24, INK, 3); line(ctx, 6, -12, 6, 12, INK, 7); return 6; } };
  const comp = (ctx, kind, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(a); stroke(ctx);
    const s = BODY[kind](ctx); stroke(ctx); ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s, 0); ctx.lineTo(L / 2, 0); ctx.stroke(); ctx.restore(); };

  /* ---- logic: a lit wire is green, an unlit one grey; a lamp shows 0 or 1 ---- */
  const LIT = '#22a861', DIM = '#a9a3bd';
  const lw = (ctx, pts, b) => { wire(ctx, pts, b ? LIT : DIM, 4); if (b && now() > 0) { ctx.save(); ctx.lineWidth = 1; chev(ctx, pts, now() * 30, 'rgba(255,255,255,.9)', 30, 3.5); ctx.restore(); } };
  const lamp = (ctx, x, y, b) => { if (b) { ctx.fillStyle = 'rgba(255,210,60,.45)'; ctx.beginPath(); ctx.arc(x, y, 19, 0, 7); ctx.fill(); }
    ctx.fillStyle = b ? '#ffd23c' : '#e4e0ef'; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); stroke(ctx, b ? '#c79400' : '#8f88a8', 2); ctx.stroke();
    U.text(ctx, b ? '1' : '0', x, y + 6, { align:'center', size:15, color:INK }); };
  // gate centred at (x, y); returns the output point. Inputs sit at y − 12 and y + 12 (one input at y for NOT).
  const gate = (ctx, kind, x, y) => { stroke(ctx, INK, 3); ctx.fillStyle = '#fff'; ctx.beginPath(); let ox = x + 30;
    if (kind === 'AND' || kind === 'NAND') { ctx.moveTo(x - 30, y - 25); ctx.lineTo(x + 5, y - 25); ctx.arc(x + 5, y, 25, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x - 30, y + 25); ctx.closePath(); }
    else if (kind === 'OR' || kind === 'NOR') { ctx.moveTo(x - 32, y - 25); ctx.quadraticCurveTo(x + 8, y - 25, x + 30, y); ctx.quadraticCurveTo(x + 8, y + 25, x - 32, y + 25); ctx.quadraticCurveTo(x - 18, y, x - 32, y - 25); }
    else { ctx.moveTo(x - 24, y - 22); ctx.lineTo(x + 18, y); ctx.lineTo(x - 24, y + 22); ctx.closePath(); ox = x + 18; }
    ctx.fill(); ctx.stroke();
    if (kind[0] === 'N') { ctx.beginPath(); ctx.arc(ox + 6, y, 6, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ox += 12; }
    U.text(ctx, kind, x - (kind === 'NOT' ? 8 : 4), y + 5, { align:'center', size:kind.length > 3 ? 11 : 13, color:VIO }); return ox; };

  /* ---- round pictures ---- */
  // 1: silicon lattice with one unknown impurity site, and a valence-electron key
  const lattice = ctx => { const X0 = 80, Y0 = 106, s = 86, at = (i, j) => [X0 + i * s, Y0 + j * s];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const [x, y] = at(i, j), q = i === 2 && j === 1;
      if (i < 4) { const qq = q || (i === 1 && j === 1); [-5, 5].forEach(d => line(ctx, x + 22, y + d, x + s - 22, y + d, qq ? ORG : '#b9b0d6', 2)); [0.38, 0.62].forEach((f, m) => dot(ctx, x + s * f + 3 * Math.sin(now() * 3 + i * 1.3 + j * 2.1 + m * 2.4), y, qq ? ORG : BLU, 4)); }
      if (j < 2) { const qq = (i === 2 && (j === 0 || j === 1)); [-5, 5].forEach(d => line(ctx, x + d, y + 22, x + d, y + s - 22, qq ? ORG : '#b9b0d6', 2)); [0.38, 0.62].forEach((f, m) => dot(ctx, x, y + s * f + 3 * Math.sin(now() * 3.3 + i * 1.7 + j * 1.1 + m * 2.4), qq ? ORG : BLU, 4)); } }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const [x, y] = at(i, j), q = i === 2 && j === 1;
      ctx.fillStyle = q ? '#fff1dc' : '#efeaff'; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill(); stroke(ctx, q ? ORG : VIO, 3); ctx.stroke();
      U.text(ctx, q ? '?' : 'Si', x, y + 7, { align:'center', size:q ? 24 : 17, color:q ? ORG : VIO }); }
    fit(ctx, T('silicon crystal'), 264, 336, 360, { align:'center', size:16, color:SOFT });
    ctx.fillStyle = '#fff'; U.rr(ctx, 40, 352, 450, 136, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    fit(ctx, T('valence electrons'), 265, 382, 420, { align:'center', size:17, color:VIO });
    [['B, Al', 3], ['Si, Ge', 4], ['P, As', 5]].forEach(([s2, n], k) => { const cx = 115 + k * 150;
      U.text(ctx, s2, cx, 418, { align:'center', size:18, color:INK });
      for (let e = 0; e < n; e++) dot(ctx, cx - (n - 1) * 9 + e * 18, 444, BLU, 6); U.text(ctx, String(n), cx, 476, { align:'center', size:18, color:ORG }); }); };

  // 2: bridge rectifier with input and output waveforms; output pulses follow the slider
  const bridge = (ctx, f) => { const cx = 175, cy = 300, r = 82, T0 = [cx, cy - r], RT = [cx + r, cy], BT = [cx, cy + r], LF = [cx - r, cy];
    stroke(ctx); ctx.beginPath(); ctx.arc(48, cy, 22, 0, 7); ctx.stroke(); ctx.beginPath(); for (let t = -14; t <= 14; t++) ctx.lineTo(48 + t, cy - 9 * Math.sin(t / 14 * Math.PI)); ctx.stroke();
    U.text(ctx, '50', 70, cy + 44, { align:'center', size:14, color:BLU }); U.text(ctx, 'Hz', 70, cy + 62, { align:'center', size:14, color:BLU });
    wire(ctx, [[48, cy - 22], [48, cy - r - 30], [cx, cy - r - 30], T0]); wire(ctx, [[48, cy + 22], [48, cy + r + 24], [LF[0] - 9, cy + r + 24]]); stroke(ctx); ctx.beginPath(); ctx.arc(LF[0], cy + r + 24, 9, Math.PI, 0); ctx.stroke(); wire(ctx, [[LF[0] + 9, cy + r + 24], [cx, cy + r + 24], BT]);
    comp(ctx, 'D', ...T0, ...RT); comp(ctx, 'D', ...BT, ...RT); comp(ctx, 'D', ...LF, ...T0); comp(ctx, 'D', ...LF, ...BT);
    wire(ctx, [RT, [310, cy]]); comp(ctx, 'R', 310, cy, 310, 456); wire(ctx, [LF, [LF[0], 456], [310, 456]]);
    [T0, RT, BT, LF].forEach(([x, y]) => dot(ctx, x, y, INK, 5));
    U.text(ctx, '+', RT[0] + 12, cy - 12, { size:20, color:RED }); U.text(ctx, '−', LF[0] - 22, cy - 12, { size:20, color:BLU });
    fit(ctx, T('load'), 330, 392, 70, { size:16, color:SOFT });
    // waveforms
    const x0 = 390, W = 520, ms = 40, X = t => x0 + W * t / ms;
    for (let t = 0; t <= ms; t += 10) { ctx.strokeStyle = '#ddd6f3'; ctx.lineWidth = 1; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(X(t), 214); ctx.lineTo(X(t), 448); ctx.stroke(); ctx.setLineDash([]);
      U.text(ctx, t + ' ms', X(t), 472, { align:'center', size:13, color:SOFT }); }
    const yi = 262, yo = 440; line(ctx, x0, yi, x0 + W, yi, SOFT, 1); line(ctx, x0, yo, x0 + W, yo, SOFT, 1);
    const tau = now() * 4; stroke(ctx, BLU, 3); ctx.beginPath(); for (let t = 0; t <= ms; t += 0.25) { const y = yi - 34 * Math.sin(2 * Math.PI * 50 * (t + tau) / 1000); t ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); } ctx.stroke();
    stroke(ctx, ORG, 3); ctx.beginPath(); for (let t = 0; t <= ms; t += 0.1) { const y = yo - 72 * Math.abs(Math.sin(Math.PI * f * (t + tau) / 1000)); t ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); } ctx.stroke();
    fit(ctx, T('input'), x0, 214, 250, { size:16, color:BLU }); fit(ctx, T('output'), x0, 352, 250, { size:16, color:ORG });
    const n = f * ms / 1000; fit(ctx, T('pulses in 40 ms') + ': ' + fmt(n), x0 + W, 352, 300, { align:'right', size:16, color:VIO }); };

  // 3: OR and NAND feeding AND; lights show the example row A = 1, B = 1; truth table below
  const network = ctx => { const A = 1, B = 1, o = A | B, n = 1 - (A & B), y = o & n;
    lw(ctx, [[60, 108], [200, 108]], A); lw(ctx, [[110, 108], [110, 218], [200, 218]], A);
    lw(ctx, [[60, 242], [200, 242]], B); lw(ctx, [[145, 242], [145, 132], [198, 132]], B);
    dot(ctx, 110, 108, LIT, 6); dot(ctx, 145, 242, LIT, 6);
    lw(ctx, [[262, 120], [325, 120], [325, 163], [372, 163]], o); lw(ctx, [[270, 230], [340, 230], [340, 187], [372, 187]], n); lw(ctx, [[432, 175], [492, 175]], y);
    gate(ctx, 'OR', 230, 120); gate(ctx, 'NAND', 230, 230); gate(ctx, 'AND', 400, 175);
    U.text(ctx, 'A', 34, 115, { align:'center', size:22, color:INK }); U.text(ctx, 'B', 34, 249, { align:'center', size:22, color:INK }); U.text(ctx, 'Y', 498, 214, { align:'center', size:22, color:INK });
    lamp(ctx, 78, 108, A); lamp(ctx, 78, 242, B); lamp(ctx, 296, 120, o); lamp(ctx, 296, 230, n); lamp(ctx, 494, 175, y);
    fit(ctx, T('Example') + ': A = 1, B = 1', 265, 292, 460, { align:'center', size:17, color:VIO });
    const tx = 150, ty = 310, cw = 76, rh = 36; ctx.fillStyle = '#fff'; U.rr(ctx, tx, ty, cw * 3, rh * 5, 12); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, tx, ty + rh, tx + cw * 3, ty + rh, '#c9bff0', 2); line(ctx, tx + cw * 2, ty, tx + cw * 2, ty + rh * 5, '#c9bff0', 2);
    ['A', 'B', 'Y'].forEach((h, c) => U.text(ctx, h, tx + cw * (c + 0.5), ty + 25, { align:'center', size:18, color:VIO }));
    [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([a, b], k) => { const yy = ty + rh * (k + 1) + 25; U.text(ctx, String(a), tx + cw * 0.5, yy, { align:'center', size:18, color:INK }); U.text(ctx, String(b), tx + cw * 1.5, yy, { align:'center', size:18, color:INK });
      U.text(ctx, k === 3 ? '0' : '?', tx + cw * 2.5, yy, { align:'center', size:18, color:k === 3 ? GRN : ORG }); }); };

  // 4: NAND followed by a NAND with tied inputs; lights show A = 1, B = 0; a small table for the tied gate
  const nandPair = ctx => { const A = 1, B = 0, x = 1 - (A & B), y = 1 - x;
    lw(ctx, [[60, 118], [120, 118], [120, 168], [170, 168]], A); lw(ctx, [[60, 242], [120, 242], [120, 192], [170, 192]], B);
    lw(ctx, [[242, 180], [330, 180]], x); lw(ctx, [[330, 180], [330, 168], [370, 168]], x); lw(ctx, [[330, 180], [330, 192], [370, 192]], x); dot(ctx, 330, 180, x ? LIT : DIM, 6);
    lw(ctx, [[442, 180], [494, 180]], y);
    gate(ctx, 'NAND', 200, 180); gate(ctx, 'NAND', 400, 180);
    U.text(ctx, 'A', 34, 125, { align:'center', size:22, color:INK }); U.text(ctx, 'B', 34, 249, { align:'center', size:22, color:INK }); U.text(ctx, 'X', 290, 160, { align:'center', size:18, color:INK }); U.text(ctx, 'Y', 498, 220, { align:'center', size:22, color:INK });
    lamp(ctx, 82, 118, A); lamp(ctx, 82, 242, B); lamp(ctx, 290, 180, x); lamp(ctx, 494, 180, y);
    fit(ctx, T('Example') + ': A = 1, B = 0', 265, 292, 460, { align:'center', size:17, color:VIO });
    fit(ctx, T('inputs tied together'), 400, 236, 220, { align:'center', size:14, color:SOFT });
    const tx = 190, ty = 318, cw = 80, rh = 40; ctx.fillStyle = '#fff'; U.rr(ctx, tx, ty, cw * 2, rh * 3, 12); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, tx, ty + rh, tx + cw * 2, ty + rh, '#c9bff0', 2); line(ctx, tx + cw, ty, tx + cw, ty + rh * 3, '#c9bff0', 2);
    ['X', 'Y'].forEach((h, c) => U.text(ctx, h, tx + cw * (c + 0.5), ty + 27, { align:'center', size:18, color:VIO }));
    [[0, 1], [1, 0]].forEach(([a, b], k) => { const yy = ty + rh * (k + 1) + 27; U.text(ctx, String(a), tx + cw * 0.5, yy, { align:'center', size:18, color:INK }); U.text(ctx, String(b), tx + cw * 1.5, yy, { align:'center', size:18, color:GRN }); });
    fit(ctx, T('second gate alone'), 270, 470, 300, { align:'center', size:14, color:SOFT }); };

  // 5: npn transistor; the collector current and the current check follow the slider
  const npn = (ctx, x, y) => { stroke(ctx); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fill(); ctx.stroke(); line(ctx, x - 10, y - 20, x - 10, y + 20, INK, 4); line(ctx, x - 56, y, x - 10, y);
    line(ctx, x - 10, y - 8, x + 14, y - 26); line(ctx, x + 14, y - 26, x + 14, y - 52); line(ctx, x - 10, y + 8, x + 14, y + 26); line(ctx, x + 14, y + 26, x + 14, y + 52);
    ctx.fillStyle = INK; arrowHead(ctx, x + 14, y + 26, Math.atan2(18, 24), 12); };
  const transistor = (ctx, beta) => { const x = 250, y = 300, IB = 0.05, IC = beta * IB, IE = 5.05;
    const cur = (pts, amps, col, ax, ay, ang) => { wire(ctx, pts, col, 2 + Math.min(9, amps * 1.6)); ctx.fillStyle = INK; arrowHead(ctx, ax, ay, ang, 20); };
    cur([[x + 14, 120], [x + 14, y - 52]], IC, ORG, x + 14, 205, Math.PI / 2); cur([[x + 14, y + 52], [x + 14, 480]], IE, BLU, x + 14, 445, Math.PI / 2);
    cur([[90, y], [x - 56, y]], 0.3, GRN, 150, y, 0);
    chev(ctx, [[x + 14, 120], [x + 14, y - 52]], now() * 6 * IC, 'rgba(255,255,255,.9)', 40, 3.5); chev(ctx, [[x + 14, y + 52], [x + 14, 480]], now() * 6 * IE, 'rgba(255,255,255,.9)', 40, 3.5); chev(ctx, [[90, y], [x - 56, y]], now() * 6 * IB, 'rgba(255,255,255,.9)', 40, 2.5);
    npn(ctx, x, y);
    fit(ctx, T('collector'), x + 34, 140, 160, { size:16, color:SOFT }); fit(ctx, T('base'), 80, y - 16, 110, { size:16, color:SOFT }); fit(ctx, T('emitter'), x + 34, 470, 160, { size:16, color:SOFT });
    U.text(ctx, 'I_B = 50 μA', 80, y + 34, { size:18, color:GRN }); U.text(ctx, 'I_E = 5.05 mA', x + 34, 420, { size:18, color:BLU });
    U.text(ctx, 'I_C = β × I_B = ' + fmt(IC) + ' mA', x + 34, 186, { size:18, color:ORG });
    const px = 560, py = 236, ok = Math.abs(beta - 100) < 0.01; ctx.fillStyle = '#fff'; U.rr(ctx, px, py, 370, 168, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'I_E = I_B + I_C', px + 185, py + 36, { align:'center', size:19, color:VIO });
    U.text(ctx, '0.05 + ' + fmt(IC) + ' = ' + fmt(IB + IC) + ' mA', px + 185, py + 82, { align:'center', size:21, color:INK });
    U.text(ctx, (IB + IC < IE - 1e-9 ? '< 5.05 mA' : IB + IC > IE + 1e-9 ? '> 5.05 mA' : ''), px + 185, py + 130, { align:'center', size:21, color:INK }); };

  // 6: Zener regulator; the currents follow the series resistor on the slider
  const zener = (ctx, R) => { const xl = 90, xz = 390, xr = 540, yt = 170, yb = 410, I = 3000 / R, IZ = I - 20;
    comp(ctx, 'B', xl, yt, xl, yb); wire(ctx, [[xl, yt], [140, yt]]); comp(ctx, 'R', 140, yt, 330, yt); wire(ctx, [[330, yt], [xr, yt], [xr, yt + 40]]);
    comp(ctx, 'Z', xz, yb, xz, yt); comp(ctx, 'R', xr, yt + 40, xr, yb - 40); wire(ctx, [[xr, yb - 40], [xr, yb], [xl, yb]]); dot(ctx, xz, yt, INK, 6); dot(ctx, xz, yb, INK, 6);
    { const k = 1.6, Iz = Math.max(0, IZ), Il = Math.min(20, I); chev(ctx, [[xl, (yt + yb) / 2 - 26], [xl, yt], [204, yt]], now() * k * I, '#3a64c8'); chev(ctx, [[266, yt], [xz, yt]], now() * k * I, '#3a64c8');
      chev(ctx, [[xz, yt], [xr, yt], [xr, yt + 40]], now() * k * Il, '#3a64c8'); chev(ctx, [[xr, yb - 40], [xr, yb], [xz, yb]], now() * k * Il, '#3a64c8'); chev(ctx, [[xz, yb], [xl, yb], [xl, (yt + yb) / 2 + 26]], now() * k * I, '#3a64c8');
      if (Iz > 0) { chev(ctx, [[xz, yt], [xz, yt + 70]], now() * k * Iz, '#3a64c8'); chev(ctx, [[xz, yb - 70], [xz, yb]], now() * k * Iz, '#3a64c8'); } }
    U.text(ctx, '+', xl - 30, yt + 92, { size:22, color:RED }); U.text(ctx, '9 V', xl - 76, (yt + yb) / 2 + 8, { size:20, color:INK });
    U.text(ctx, 'R = ' + fmt(R) + ' Ω', 235, yt - 26, { align:'center', size:20, color:ORG });
    U.text(ctx, 'V_Z = 6 V', xz + 26, (yt + yb) / 2 + 40, { size:17, color:VIO }); fit(ctx, T('Zener'), xz + 26, (yt + yb) / 2 + 14, 110, { size:16, color:SOFT });
    fit(ctx, T('load'), xr + 22, (yt + yb) / 2 - 4, 90, { size:16, color:SOFT }); U.text(ctx, '20 mA', xr + 22, (yt + yb) / 2 + 20, { size:17, color:BLU });
    const px = 650, py = 224, ok = Math.abs(R - 100) < 0.01; ctx.fillStyle = '#fff'; U.rr(ctx, px, py, 280, 196, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'I = 3 V ÷ R', px + 140, py + 34, { align:'center', size:18, color:VIO }); U.text(ctx, '= ' + fmt(I) + ' mA', px + 140, py + 66, { align:'center', size:20, color:INK });
    U.text(ctx, 'I_Z = I − 20 mA', px + 140, py + 108, { align:'center', size:18, color:VIO }); U.text(ctx, '= ' + fmt(IZ) + ' mA', px + 140, py + 140, { align:'center', size:20, color:IZ < 0 ? RED : INK });
    const msg = ok ? '' : IZ <= 0 ? T('Zener stops regulating') : IZ > 10 ? T('Zener wastes current') : T('too little Zener current');
    fit(ctx, msg, px + 140, py + 178, 260, { align:'center', size:15, color:INK }); };

  /* ================= H26 · Semiconductor electronics ================= */
  G('modern')('H26', 'hsgates', '🔀', 'Logic & Rectifier Lab', 'Semiconductors, Rectifiers, Transistors & Logic Gates',
    'Pure (<b>intrinsic</b>) silicon has equal numbers of free electrons and holes. <b>Doping</b> it with a group-15 atom such as phosphorus or arsenic gives <b>n-type</b> (extra electrons); a group-13 atom such as boron or aluminium gives <b>p-type</b> (holes). A p–n junction conducts one way, so diodes build <b>rectifiers</b>: half-wave output pulses at the mains frequency, full-wave at twice it. In a <b>transistor</b> a small base current controls a large collector current, and a reverse-biased <b>Zener diode</b> holds a steady voltage. <b>Logic gates</b> work with 0s and 1s; NAND and NOR are <b>universal</b>: every other gate can be built from them.',
    'half-wave: f_out = f      full-wave: f_out = 2f      β = I_C ÷ I_B      I_E = I_B + I_C      Zener: R = (V_s − V_Z) ÷ (I_L + I_Z)      NAND = NOT (A · B)',
    'For doping, count valence electrons: 5 gives n-type, 3 gives p-type. In a gate network, work out each gate\'s output for one input row at a time and write it on the wire. Put μA and mA in the same unit before dividing.',
    'With an adult, look at the label of a phone charger: the input is AC at 50 or 60 Hz and the output is DC. Inside, four diodes in a bridge turn the alternating current into pulses that all go the same way.',
    [ chp('Make it p-type', 'A chip maker wants <b>p-type</b> silicon, where <b>holes</b> are the majority carriers. Which impurity should be added to the pure (intrinsic) silicon?', ['Phosphorus (group 15)', 'Boron (group 13)', 'Arsenic (group 15)', 'Germanium (group 14)'], 2,
        'Boron has only 3 valence electrons, so one of its 4 bonds with silicon is short of an electron: a hole. Phosphorus and arsenic have 5 and give a spare electron (n-type); germanium has 4 like silicon, so nothing changes.', lattice),
      pic('Bridge rectifier', 'A charger feeds <b>50 Hz</b> mains into a <b>bridge (full-wave) rectifier</b>. How many output pulses come out each second, that is, what is the <b>output frequency</b>?', 100, [0, 200, 10, 'output frequency (Hz)'],
        'Each 20 ms input cycle has two halves, and the bridge turns both into positive pulses, so the output is 2 × 50 = 100 Hz. A half-wave rectifier keeps only one half of each cycle, so its output stays at 50 Hz.', bridge),
      chp('Trace the network', 'Inputs <b>A</b> and <b>B</b> feed an <b>OR</b> gate and a <b>NAND</b> gate, and both outputs go into an <b>AND</b> gate. What is the <b>Y column</b> of the truth table, read from top to bottom?', ['0110', '1110', '1000', '0100'], 1,
        'For 00 the OR gives 0, so Y = 0. For 01 and 10 both the OR and the NAND give 1, so Y = 1. For 11 the NAND gives 0, so Y = 0. The column 0110 is the XOR gate.', network),
      chp('Two NAND gates', 'A <b>NAND</b> gate\'s output X feeds a second <b>NAND</b> gate whose two inputs are <b>tied together</b>. Which <b>single gate</b> does the pair act as?', ['AND gate', 'OR gate', 'NAND gate', 'NOR gate'], 1,
        'With its inputs tied, the second NAND gives NOT (X · X) = NOT X, so it is a NOT gate. It inverts the first NAND\'s output back again, leaving A · B: an AND gate.', nandPair),
      pic('Transistor gain', 'In an <b>npn</b> transistor the <b>emitter current</b> is <b>5.05 mA</b> and the <b>base current</b> is <b>50 μA</b>. What is its current gain <b>β = I_C ÷ I_B</b>?', 100, [0, 300, 10, 'current gain β'],
        'I_C = I_E − I_B = 5.05 − 0.05 = 5 mA. β = I_C ÷ I_B = 5 mA ÷ 0.05 mA = 100, so a tiny base current controls a collector current 100 times larger.', transistor),
      pic('Zener regulator', 'A <b>9 V</b> supply feeds a <b>6 V</b> Zener diode through a series resistor. The load takes <b>20 mA</b> and the Zener needs <b>10 mA</b> to keep regulating. What <b>series resistor</b> is needed?', 100, [20, 500, 10, 'series resistor (Ω)'],
        'The resistor drops 9 − 6 = 3 V and carries the load and Zener currents together: 20 + 10 = 30 mA. R = 3 ÷ 0.03 = 100 Ω.', zener) ]);
})();
