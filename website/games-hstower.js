/* ================= HIGH SCHOOL · Maths · Tower Builder (syllabus topic H66) =================
   The maths of a lattice steel transmission tower: its height from an angle of elevation (h = d tan θ), cross-arms
   at equal steps (an arithmetic progression and its sum), a diagonal bracing member (Pythagoras), the area of a
   triangular mesh guard and the volume of a pyramid-shaped concrete footing.
   Six rounds (five sliders, one four-way choice). Placed in Trigonometry. Topic notes come from topics-hstower.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 10–11 · Heights & Distances, Sequences, Pythagoras · Transmission Towers';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const dash = (ctx, a, b, c, d, col = SOFT, lw = 2, off = 0) => { ctx.save(); ctx.setLineDash([6, 6]); ctx.lineDashOffset = off; line(ctx, a, b, c, d, col, lw); ctx.restore(); };
  const tag = (ctx, s, x, y, col = INK, size = 16, align = 'center') => { ctx.font = `600 ${size}px system-ui, sans-serif`; const w = ctx.measureText(s).width + 12, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w + 6 : x - 6;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x0, y - size - 2, w, size + 10, 6); ctx.fill(); txt(ctx, s, x, y, col, size, align); };
  const STEEL = '#6b7385', BRACE = '#9aa3b5', INS = '#5f93c4', WIRE = '#3b3f4e', GRASS = '#cfe6b4', GRASSD = '#a9cf8a', CONC = '#b8b4ac', CONCD = '#8f8a80';
  const clip = (ctx, x1) => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x1, 520); ctx.clip(); };

  const field = (ctx, gy, x0 = 0, x1 = 960) => { ctx.fillStyle = GRASS; ctx.fillRect(x0, gy, x1 - x0, 515 - gy); line(ctx, x0, gy, x1, gy, GRASSD, 3);
    ctx.strokeStyle = GRASSD; ctx.lineWidth = 1.5; const t = now(); for (let x = x0 + 14; x < x1; x += 37) { const y = gy + 12 + (x * 7 % 23), sw = 2 * Math.sin(t * 1.6 + x * 0.05); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3 + sw, y - 7); ctx.moveTo(x, y); ctx.lineTo(x + 3 + sw, y - 7); ctx.stroke(); } };

  // a sagging, gently swaying wire from (x0, y0) to (x1, y1)
  const wire = (ctx, x0, y0, x1, y1, sag, ph = 0) => { const t = now(), s = sag * (1 + 0.12 * Math.sin(t * 1.3 + ph)), sw = 3 * Math.sin(t * 0.9 + ph);
    ctx.strokeStyle = WIRE; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + sw, (y0 + y1) / 2 + 2 * s, x1, y1); ctx.stroke(); };
  // an insulator string hanging from (x, y), length L pixels; returns the bottom point
  const insulator = (ctx, x, y, L) => { line(ctx, x, y, x, y + L, '#55607a', 1.5); const n = Math.max(3, Math.round(L / 6));
    ctx.fillStyle = INS; for (let k = 1; k < n; k++) { ctx.beginPath(); ctx.ellipse(x, y + L * k / n, Math.max(3, L / 7), 2.4, 0, 0, 7); ctx.fill(); } return [x, y + L]; };

  /* ---- a lattice tower: base centre bx on the ground gy, s pixels per metre ----
     legs splay from half-width wb at the ground to wt at the waist hw, straight up to H − 4, then a peak.
     o.arms: heights of cross-arms (both sides); o.hiPanel: index of a panel whose diagonal glows;
     o.wl / o.wr: x where the wires end on the left / right (no wires if undefined). */
  const tower = (ctx, bx, gy, s, o = {}) => { const Ht = o.H || 44, hw = 28, wb = 4, wt = 1.5, pk = Ht - 4, X = m => bx + m * s, Y = h => gy - h * s;
    const w = h => h <= hw ? wb + (wt - wb) * h / hw : h <= pk ? wt : wt * (Ht - h) / 4;
    const lv = []; for (let h = 0; h <= pk + 0.01; h += 4) lv.push(h);
    // bracing first (thin), then legs (thick)
    for (let i = 0; i + 1 < lv.length; i++) { const a = lv[i], b = lv[i + 1];
      line(ctx, X(-w(a)), Y(a), X(w(b)), Y(b), BRACE, 1.5); line(ctx, X(w(a)), Y(a), X(-w(b)), Y(b), BRACE, 1.5); line(ctx, X(-w(b)), Y(b), X(w(b)), Y(b), BRACE, 2); }
    line(ctx, X(-w(pk)), Y(pk), X(0), Y(Ht), BRACE, 1.5); line(ctx, X(w(pk)), Y(pk), X(0), Y(Ht), BRACE, 1.5);
    if (o.hiPanel != null) { const a = lv[o.hiPanel], b = lv[o.hiPanel + 1], p = 0.55 + 0.45 * Math.sin(now() * 4);
      ctx.fillStyle = 'rgba(240,140,40,.12)'; ctx.beginPath(); ctx.moveTo(X(-w(a)), Y(a)); ctx.lineTo(X(w(a)), Y(a)); ctx.lineTo(X(w(b)), Y(b)); ctx.lineTo(X(-w(b)), Y(b)); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = p; line(ctx, X(-w(a)), Y(a), X(w(b)), Y(b), ORG, 4); ctx.globalAlpha = 1; }
    [-1, 1].forEach(sg => { ctx.strokeStyle = STEEL; ctx.lineWidth = Math.max(2.5, s * 0.45); ctx.beginPath(); ctx.moveTo(X(sg * wb), Y(0)); ctx.lineTo(X(sg * wt), Y(hw)); ctx.lineTo(X(sg * wt), Y(pk)); ctx.lineTo(X(0), Y(Ht)); ctx.stroke();
      ctx.fillStyle = CONCD; ctx.fillRect(X(sg * wb) - 7, gy - 3, 14, 7); });
    // cross-arms with insulator strings and wires
    const La = o.armLen || 5; (o.arms || []).forEach((h, i) => [-1, 1].forEach(sg => { const x0 = X(sg * w(h)), xt = X(sg * (w(h) + La)), y0 = Y(h), yu = Y(h + 1.6);
      line(ctx, x0, y0, xt, y0, STEEL, 2.5); line(ctx, x0, yu, xt, y0, STEEL, 2.5); for (let k = 1; k < 3; k++) { const xm = x0 + (xt - x0) * k / 3; line(ctx, xm, y0, xm, y0 - (y0 - yu) * (1 - k / 3), BRACE, 1.2); }
      const [px, py] = insulator(ctx, xt - sg * 3, y0, Math.max(10, 2.2 * s));
      const xe = sg < 0 ? o.wl : o.wr; if (xe != null) wire(ctx, px, py, xe, py + 6, Math.min(30, Math.abs(xe - px) * 0.08), i + sg); }));
    if (o.wl != null && o.earth !== false) wire(ctx, X(0), Y(Ht), o.wl, Y(Ht) + 6, 10, 7);
    if (o.wr != null && o.earth !== false) wire(ctx, X(0), Y(Ht), o.wr, Y(Ht) + 6, 10, 8);
    return { X, Y, w, lv }; };

  // a surveyor with a theodolite on a tripod at x on the ground gy
  const surveyor = (ctx, x, gy) => { [[-12, 0], [0, 4], [12, 0]].forEach(([dx]) => line(ctx, x, gy - 26, x + dx, gy, '#7a5a3a', 2.5));
    ctx.fillStyle = '#e6b43c'; U.rr(ctx, x - 9, gy - 38, 18, 13, 3); ctx.fill(); ctx.fillStyle = '#3a3f55'; ctx.fillRect(x - 3, gy - 44, 14, 6);
    const px = x - 34; ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(px, gy - 58, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#f29b2b'; ctx.beginPath(); ctx.arc(px, gy - 62, 9, Math.PI, 0); ctx.fill();
    line(ctx, px, gy - 50, px, gy - 22, '#e05a47', 6); line(ctx, px, gy - 22, px - 6, gy, '#3a4a6a', 4); line(ctx, px, gy - 22, px + 6, gy, '#3a4a6a', 4); line(ctx, px, gy - 44, x - 10, gy - 36, '#e05a47', 3); };

  // chp: a four-way choice with the picture in the left area (x 0–505) and option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { clip(ctx, 505); draw(ctx); ctx.restore(); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the surveyor 40 m from the base sights the top at 45°; the slider fills a separate height gauge (its own scale)
  const r1 = (ctx, v) => { const gy = 460, s = 8, bx = 520, sx = 200; field(ctx, gy);
    tower(ctx, bx, gy, s, { H:40, arms:[24, 28, 32], wl:120, wr:690 });
    surveyor(ctx, sx, gy);
    const ty = gy - 40 * s, t = now(); ctx.save(); ctx.setLineDash([10, 7]); ctx.lineDashOffset = -t * 30; line(ctx, sx, gy - 4, bx, ty, RED, 2.5); ctx.restore();
    const u = (t * 0.35) % 1; dot(ctx, sx + (bx - sx) * u, gy - 4 + (ty - gy + 4) * u, RED, 5);
    ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, gy - 4, 56, -Math.PI / 4, 0); ctx.stroke(); txt(ctx, '45°', sx + 62, gy - 20, RED, 17);
    line(ctx, sx, gy + 20, bx, gy + 20, VIO, 2); [sx, bx].forEach(x => line(ctx, x, gy + 13, x, gy + 27, VIO, 2)); tag(ctx, 'd = 40 m', (sx + bx) / 2, gy + 44, VIO, 16);
    tag(ctx, 'h = ?', bx + 46, ty + 10, VIO, 17, 'left');
    // gauge: 0–60 m in 270 px
    const gx = 64, g0 = 450, k = 4.5, hv = Math.max(0, Math.min(60, v));
    ctx.fillStyle = '#fff'; U.rr(ctx, gx, g0 - 60 * k - 6, 26, 60 * k + 12, 8); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = BLU; U.rr(ctx, gx + 5, g0 - hv * k, 16, hv * k, 4); ctx.fill();
    for (let m = 0; m <= 60; m += 10) { line(ctx, gx + 26, g0 - m * k, gx + 34, g0 - m * k, INK, 1.5); txt(ctx, String(m), gx + 38, g0 - m * k + 5, SOFT, 12); }
    txt(ctx, T('tower height h'), 22, g0 + 44, BLU, 15); };

  // R2: arms n = 1 (18 m) and n = 2 (22 m) are in place; the slider hoists the 4th arm up the tower
  const r2 = (ctx, v) => { const gy = 470, s = 8, bx = 360; field(ctx, gy);
    const P = tower(ctx, bx, gy, s, { H:44, arms:[18, 22], wl:0, wr:690 });
    const h = Math.max(0, Math.min(42, v)), y = P.Y(h), x0 = P.X(P.w(h)), xt = P.X(P.w(h) + 5);
    // gin pole at the top and the lifting rope
    line(ctx, P.X(0), P.Y(44), P.X(3), P.Y(48), ORG, 3); line(ctx, P.X(3), P.Y(48), xt - 6, y - 14, '#8a6a3a', 1.5);
    ctx.save(); ctx.translate(Math.sin(now() * 2) * 1.5, 0); line(ctx, x0 + 4, y, xt, y, ORG, 3.5); line(ctx, x0 + 4, y - 13, xt, y, ORG, 3.5); line(ctx, x0 + 4, y, x0 + 4, y - 13, ORG, 3); ctx.restore();
    tag(ctx, 'n = 4', xt + 16, y + 6, ORG, 16, 'left');
    [[18, 'n = 1'], [22, 'n = 2']].forEach(([hh, n]) => tag(ctx, n, P.X(P.w(hh) + 5) + 16, P.Y(hh) - 8, VIO, 15, 'left'));
    const bxr = 150; line(ctx, bxr, gy, bxr, P.Y(18), VIO, 2); [gy, P.Y(18)].forEach(yy => line(ctx, bxr - 7, yy, bxr + 7, yy, VIO, 2)); dash(ctx, bxr, P.Y(18), P.X(-P.w(18) - 5), P.Y(18), '#c9b8ff', 1.5);
    tag(ctx, '18 m', bxr - 12, (gy + P.Y(18)) / 2 + 6, VIO, 16, 'right');
    const bx2 = 110; line(ctx, bx2, P.Y(18), bx2, P.Y(22), GRN, 2); [P.Y(18), P.Y(22)].forEach(yy => line(ctx, bx2 - 6, yy, bx2 + 6, yy, GRN, 2)); dash(ctx, bx2, P.Y(22), P.X(-P.w(22) - 5), P.Y(22), '#bfe3cf', 1.5);
    tag(ctx, '4 m', bx2 - 10, P.Y(20) + 6, GRN, 15, 'right'); };

  // R3: the bottom six panels with their bolt counts (the first three given)
  const r3 = ctx => { const gy = 470, s = 8.2, bx = 260, t = now(); field(ctx, gy, 0, 505);
    const P = tower(ctx, bx, gy, s, { H:44, arms:[28, 32, 36], wl:0, wr:505 });
    const cnt = ['50', '46', '42', '?', '?', '?'];
    for (let i = 0; i < 6; i++) { const a = P.lv[i], b = P.lv[i + 1], ym = P.Y((a + b) / 2), on = Math.floor(t * 1.2) % 6 === i;
      ctx.fillStyle = i % 2 ? 'rgba(123,92,255,.10)' : 'rgba(58,111,216,.10)'; ctx.beginPath(); ctx.moveTo(P.X(-P.w(a)), P.Y(a)); ctx.lineTo(P.X(P.w(a)), P.Y(a)); ctx.lineTo(P.X(P.w(b)), P.Y(b)); ctx.lineTo(P.X(-P.w(b)), P.Y(b)); ctx.closePath(); ctx.fill();
      [-1, 1].forEach(sg => [a, b].forEach(h => dot(ctx, P.X(sg * P.w(h)), P.Y(h), on ? ORG : INK, on ? 4.5 : 3)));
      tag(ctx, cnt[i], P.X(-P.w(a)) - 40, ym + 6, i < 3 ? VIO : SOFT, 16, 'center');
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(P.X(P.w(a)) + 34, ym, 11, 0, 7); ctx.fill(); ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.stroke(); txt(ctx, String(i + 1), P.X(P.w(a)) + 34, ym + 5, SOFT, 13, 'center'); }
    txt(ctx, T('bolts per panel'), 16, 500, VIO, 15); };

  // R4: one 3 m × 4 m panel of the straight upper body, zoomed; the slider sets a steel bar on the cutting bench
  const r4 = (ctx, v) => { const gy = 480, s = 6, bx = 600; field(ctx, gy);
    const P = tower(ctx, bx, gy, s, { H:44, arms:[30, 34, 38], wl:470, wr:960, hiPanel:8 });
    const a = P.lv[8], b = P.lv[9], zx = 150, zy = 120, k = 64, W = 3 * k, Hh = 4 * k;
    dash(ctx, P.X(-P.w(b)), P.Y(b), zx + W, zy, '#d7cdf5', 1.5); dash(ctx, P.X(-P.w(a)), P.Y(a), zx + W, zy + Hh, '#d7cdf5', 1.5);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(zx - 8, zy - 8, W + 16, Hh + 16);
    ctx.strokeStyle = STEEL; ctx.lineWidth = 6; ctx.strokeRect(zx, zy, W, Hh);
    const p = 0.8 + 0.2 * Math.sin(now() * 4); ctx.globalAlpha = p; line(ctx, zx, zy + Hh, zx + W, zy, ORG, 7); ctx.globalAlpha = 1;
    [[zx, zy], [zx + W, zy], [zx, zy + Hh], [zx + W, zy + Hh]].forEach(([x, y]) => dot(ctx, x, y, INK, 4));
    tag(ctx, '3 m', zx + W / 2, zy + Hh + 30, VIO, 16); tag(ctx, '4 m', zx - 16, zy + Hh / 2 + 6, VIO, 16, 'right'); tag(ctx, 'L = ?', zx + W / 2 + 18, zy + Hh / 2 - 4, ORG, 17, 'left');
    // cutting bench: 0–10 m at 36 px per metre
    const x0 = 40, y0 = 455, q = 36, L = Math.max(0, Math.min(10, v));
    ctx.fillStyle = '#c9a678'; ctx.fillRect(x0 - 6, y0 + 8, 10 * q + 12, 8); ctx.fillStyle = '#a7845a'; ctx.fillRect(x0, y0 + 16, 6, 18); ctx.fillRect(x0 + 10 * q - 6, y0 + 16, 6, 18);
    for (let m = 0; m <= 10; m++) line(ctx, x0 + m * q, y0 + 8, x0 + m * q, y0 + (m % 5 ? 12 : 16), INK, 1);
    ctx.fillStyle = ORG; ctx.fillRect(x0, y0 - 4, L * q, 10); ctx.strokeStyle = '#b4651f'; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y0 - 4, L * q, 10);
    txt(ctx, T('steel bar'), x0, y0 - 14, ORG, 15); };

  // R5: the bottom of the tower with a triangular mesh guard; the slider sets a square sheet of mesh (same scale)
  const meshFill = (ctx, path, step = 10) => { ctx.save(); path(); ctx.clip(); ctx.strokeStyle = 'rgba(70,80,100,.45)'; ctx.lineWidth = 1; for (let d = -600; d < 600; d += step) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + 520, 520); ctx.moveTo(d + 520, 0); ctx.lineTo(d, 520); ctx.stroke(); } ctx.restore(); };
  const r5 = (ctx, v) => { const gy = 460, s = 30, bx = 220; field(ctx, gy);
    const X = m => bx + m * s, Y = h => gy - h * s, w = h => 4 - 2.5 * h / 28, top = 10.2;
    for (let h = 0; h < top - 2; h += 4) { const b = Math.min(h + 4, top); line(ctx, X(-w(h)), Y(h), X(w(b)), Y(b), BRACE, 2); line(ctx, X(w(h)), Y(h), X(-w(b)), Y(b), BRACE, 2); if (h) line(ctx, X(-w(h)), Y(h), X(w(h)), Y(h), BRACE, 2.5); }
    [-1, 1].forEach(sg => { line(ctx, X(sg * 4), Y(0), X(sg * w(top)), Y(top), STEEL, 9); ctx.fillStyle = CONCD; ctx.fillRect(X(sg * 4) - 14, gy - 4, 28, 9); });
    const tri = () => { ctx.beginPath(); ctx.moveTo(X(-3), Y(0)); ctx.lineTo(X(3), Y(0)); ctx.lineTo(X(0), Y(8)); ctx.closePath(); };
    ctx.fillStyle = 'rgba(58,111,216,.12)'; tri(); ctx.fill(); meshFill(ctx, tri); ctx.strokeStyle = BLU; ctx.lineWidth = 3; tri(); ctx.stroke();
    dash(ctx, X(0), Y(8), X(0), Y(0), VIO, 2); tag(ctx, '8 m', X(0) + 10, Y(4), VIO, 16, 'left');
    line(ctx, X(-3), gy + 18, X(3), gy + 18, VIO, 2); [X(-3), X(3)].forEach(x => line(ctx, x, gy + 11, x, gy + 25, VIO, 2)); tag(ctx, '6 m', X(0), gy + 44, VIO, 16);
    // the mesh sheet, a square of area v at the same scale
    const side = Math.sqrt(Math.max(0, Math.min(60, v))) * s, x0 = 420, y0 = gy - 4;
    if (side > 1) { const sq = () => { ctx.beginPath(); ctx.rect(x0, y0 - side, side, side); };
      ctx.fillStyle = 'rgba(58,111,216,.12)'; sq(); ctx.fill(); meshFill(ctx, sq); ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; sq(); ctx.stroke(); }
    txt(ctx, T('mesh sheet'), x0, gy + 34, BLU, 15); };

  // R6: a square-pyramid footing under a tower leg, and a box mould with the same base and height filling with concrete
  const prism = (ctx, x, yb, W, D, Hh, col, alpha = 1) => { // box drawn in oblique view: front face + top + right side
    ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.fillRect(x, yb - Hh, W, Hh);
    ctx.beginPath(); ctx.moveTo(x, yb - Hh); ctx.lineTo(x + D, yb - Hh - D * 0.55); ctx.lineTo(x + W + D, yb - Hh - D * 0.55); ctx.lineTo(x + W, yb - Hh); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + W, yb); ctx.lineTo(x + W + D, yb - D * 0.55); ctx.lineTo(x + W + D, yb - Hh - D * 0.55); ctx.lineTo(x + W, yb - Hh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; };
  const r6 = (ctx, v) => { const gy = 470, k = 100, W = 2 * k, D = 70, Hh = 1.5 * k, dy = D * 0.55; field(ctx, gy);
    // footing (pyramid): base square in oblique view, apex above the centre of the base
    const x0 = 70, A = [x0, gy], B = [x0 + W, gy], C = [x0 + W + D, gy - dy], cx = x0 + (W + D) / 2, cy = gy - dy / 2, ap = [cx, cy - Hh];
    ctx.fillStyle = CONC; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(ap[0], ap[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = CONCD; ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(ap[0], ap[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6f6a60'; ctx.lineWidth = 1.5; [[A, B], [B, C], [A, ap], [B, ap], [C, ap]].forEach(([p, q]) => line(ctx, p[0], p[1], q[0], q[1], '#6f6a60', 1.5));
    dash(ctx, A[0], A[1], x0 + D, gy - dy, '#9a958b', 1.2); dash(ctx, x0 + D, gy - dy, C[0], C[1], '#9a958b', 1.2); dash(ctx, x0 + D, gy - dy, ap[0], ap[1], '#9a958b', 1.2);
    // tower leg stub coming out of the apex
    line(ctx, ap[0], ap[1] + 6, ap[0] + 14, ap[1] - 80, STEEL, 8); line(ctx, ap[0] + 4, ap[1] - 20, ap[0] + 16, ap[1] - 22, BRACE, 3); line(ctx, ap[0] + 9, ap[1] - 50, ap[0] + 21, ap[1] - 52, BRACE, 3);
    dash(ctx, cx, cy, ap[0], ap[1], VIO, 2); tag(ctx, '1.5 m', cx - 12, cy - Hh / 2 + 4, VIO, 15, 'right'); tag(ctx, '4 m²', x0 + W / 2, gy + 30, VIO, 16);
    txt(ctx, T('footing'), x0, gy - Hh - 30, INK, 16);
    // box mould with the same base and height; concrete level = v / 4 m
    const mx = 400, lvl = Math.max(0, Math.min(6, v)) / 4 * k;
    if (lvl > 0.5) prism(ctx, mx, gy, W, D, lvl, CONC);
    if (lvl > 0.5) { ctx.fillStyle = CONCD; ctx.beginPath(); ctx.moveTo(mx + W, gy); ctx.lineTo(mx + W + D, gy - dy); ctx.lineTo(mx + W + D, gy - dy - lvl); ctx.lineTo(mx + W, gy - lvl); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.strokeRect(mx, gy - Hh, W, Hh);
    [[mx, gy - Hh], [mx + W, gy - Hh], [mx + W, gy]].forEach(([x, y]) => line(ctx, x, y, x + D, y - dy, '#7b6aa8', 2)); line(ctx, mx + D, gy - Hh - dy, mx + W + D, gy - Hh - dy, '#7b6aa8', 2); line(ctx, mx + W + D, gy - dy, mx + W + D, gy - Hh - dy, '#7b6aa8', 2);
    tag(ctx, '4 m²', mx + W / 2, gy + 30, VIO, 16); tag(ctx, '1.5 m', mx + W + D + 10, gy - dy - Hh / 2, VIO, 15, 'left');
    txt(ctx, T('box mould'), mx, gy - Hh - dy - 14, INK, 16);
    // concrete chute pouring while there is concrete to pour
    const cxs = mx + W / 2 + 20; line(ctx, cxs + 70, gy - Hh - dy - 70, cxs, gy - Hh - dy - 30, '#8a7f9e', 7);
    { const t = now(); ctx.fillStyle = CONCD; for (let i = 0; i < 6; i++) { const u = (t * 1.4 + i / 6) % 1, yy = gy - Hh - dy - 26 + u * (Hh + dy + 26 - lvl - 6); ctx.beginPath(); ctx.arc(cxs + Math.sin(i * 2.1) * 3, yy, 3.5, 0, 7); ctx.fill(); } } };

  /* ================= H66 · Tower Builder ================= */
  G('m-trig')('H66', 'hstower', '🗼', 'Tower Builder', 'Maths of a Transmission Tower: h = d tan θ, aₙ = a + (n − 1)d, L = √(x² + y²)',
    'A surveyor can find the height of a tall tower without climbing it. Standing a distance <b>d</b> from the base and measuring the <b>angle of elevation θ</b> to the top, the height is <b>h = d tan θ</b> (tan 30° ≈ 0.577, tan 45° = 1, tan 60° ≈ 1.732). Cross-arms fixed at equal steps form an <b>arithmetic progression</b>: the nth one is at <b>aₙ = a + (n − 1)d</b>, and n terms add up to <b>Sₙ = n/2 [2a + (n − 1)d]</b>. Each rectangular panel of the lattice is braced by a diagonal member, the hypotenuse of a right triangle, so <b>L = √(x² + y²)</b>. A triangular face has area <b>½ × base × height</b>, and a concrete footing shaped like a pyramid holds <b>V = ⅓ × base area × height</b>, one third of a box with the same base and height.',
    'h = d tan θ      aₙ = a + (n − 1)d      Sₙ = n/2 [2a + (n − 1)d]      L = √(x² + y²)      A = ½ × b × h      V = ⅓ × A × h',
    'Height from an angle: multiply the distance by tan θ. The nth term of an AP is the first term plus (n − 1) steps. Add up an AP with Sₙ = n/2 [2a + (n − 1)d]. A diagonal is the hypotenuse of a right triangle. A pyramid holds one third of the box with the same base and height.',
    'Make a clinometer from a protractor, a drinking straw and a thread with a small weight. Stand 10 m from a flagpole or a tall tree, sight its top through the straw and read the angle of elevation. Multiply 10 by tan of that angle, add your eye height, and you have its height.',
    [ pic('Height by angle', 'A surveyor stands <b>40 m</b> from the base of a transmission tower and sights its top at an angle of elevation of <b>45°</b> (take the instrument at ground level). Set the tower\'s height <b>h</b>.', 40, [0, 60, 1, 'height h (m)'],
        'h = d tan θ = 40 × tan 45° = 40 × 1 = 40 m. At 45° the rise equals the run, so the tower is exactly as tall as the surveyor is far away.', r1),
      pic('The fourth cross-arm', 'The crew fixes cross-arms at equal steps: the lowest (<b>n = 1</b>) at <b>18 m</b>, and each next one <b>4 m</b> higher. Hoist the <b>4th</b> arm to its height.', 30, [0, 44, 1, 'height of arm 4 (m)'],
        'The heights form an AP with a = 18 and d = 4: a₄ = 18 + (4 − 1) × 4 = 18 + 12 = 30 m. A common slip is 18 + 4 × 4 = 34 m, which counts one step too many.', r2),
      chp('Bolts for six panels', 'Going up the tower each panel needs fewer bolts: the bottom panel needs <b>50</b>, the next <b>46</b>, then <b>42</b>, and so on. How many bolts do the bottom <b>6</b> panels need altogether?', ['300', '228', '240', '180'], 3,
        'The counts form an AP with a = 50, d = −4 and n = 6: S₆ = 6/2 × [2 × 50 + 5 × (−4)] = 3 × 80 = 240. 300 ignores the decrease, 228 uses 6 steps instead of 5, and 180 is just 6 times the top panel\'s count.', r3),
      pic('The diagonal member', 'A panel of the tower\'s straight upper body is <b>3 m</b> wide and <b>4 m</b> tall and is braced corner to corner by a diagonal member. Cut the steel bar to the length <b>L</b> of that diagonal.', 5, [0, 10, 0.1, 'length L (m)'],
        'Width, height and diagonal make a right triangle: L = √(3² + 4²) = √(9 + 16) = √25 = 5 m. Adding the sides, 3 + 4 = 7 m, would give a bar that is far too long.', r4),
      pic('Mesh for the guard', 'At the foot of the tower an anti-climb guard fills a triangle between the legs: base <b>6 m</b> along the ground and apex <b>8 m</b> up. Set the area of steel mesh needed.', 24, [0, 60, 1, 'mesh area (m²)'],
        'A = ½ × base × height = ½ × 6 × 8 = 24 m². Forgetting the ½ gives 48 m², the area of the whole rectangle around the triangle.', r5),
      pic('Concrete for a footing', 'Each leg stands on a concrete footing shaped like a square pyramid with base area <b>4 m²</b> and height <b>1.5 m</b>. Set the volume of concrete needed.', 2, [0, 6, 0.1, 'concrete (m³)'],
        'V = ⅓ × base area × height = ⅓ × 4 × 1.5 = 2 m³. A box with the same base and height holds 4 × 1.5 = 6 m³, three times as much.', r6) ]);
})();
