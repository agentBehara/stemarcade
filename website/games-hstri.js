/* ================= HIGH SCHOOL · Maths · Properties of triangles (syllabus topic H38) =================
   Heron's formula, circumradius R = abc/4Δ, inradius r = Δ/s, ex-radius r₁ = Δ/(s − a), the half-angle formula
   tan(A/2) = r/(s − a), and the check r₁ + r₂ + r₃ − r = 4R. Six rounds (slider answer or four-way choice),
   placed in the Trigonometry section. Topic notes come from topics-hstri.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const FENCE = '#8a5a2b', FIELD = '#e3f4e8';
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'center') => U.text(ctx, s, x, y, { size, color:col, align });
  const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], lerp = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const ringPts = (c, R) => [0, 1, 2, 3, 4, 5, 6, 7].map(k => [c[0] + R * Math.cos(k * Math.PI / 4), c[1] + R * Math.sin(k * Math.PI / 4)]);
  // fit the points (in metres, y up) into the box [x0, y0, x1, y1] on the canvas, after turning them by rot (radians)
  const view = (pts, box, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot), R = p => [p[0] * c - p[1] * s, p[0] * s + p[1] * c], Q = pts.map(R);
    const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min((box[2] - box[0]) / (Mx - mx), (box[3] - box[1]) / (My - my)), ox = (box[0] + box[2]) / 2 - k * (mx + Mx) / 2, oy = (box[1] + box[3]) / 2 + k * (my + My) / 2;
    const P = p => { const q = R(p); return [ox + k * q[0], oy - k * q[1]]; }; P.k = k; return P; };
  const poly = (ctx, pts, fill, stroke, lw = 4) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const circ = (ctx, c, R, stroke, fill, lw = 3, dash) => { if (R <= 0.5) return; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.strokeStyle = stroke; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); };
  const dashed = (ctx, p, q, col, lw = 2) => { ctx.setLineDash([8, 7]); line(ctx, p[0], p[1], q[0], q[1], col, lw); ctx.setLineDash([]); };
  // a label beside the middle of side pq, pushed away from the point g (the centroid)
  const sideLab = (ctx, p, q, g, s, col = INK, off = 22, at = 0.5) => { const m = lerp(p, q, at), d = sub(q, p), L = Math.hypot(d[0], d[1]); let n = [-d[1] / L, d[0] / L]; if ((m[0] - g[0]) * n[0] + (m[1] - g[1]) * n[1] < 0) n = [-n[0], -n[1]];
    const o = off + Math.sign(off) * 16 * Math.abs(n[0]); txt(ctx, s, m[0] + n[0] * o, m[1] + n[1] * o + 6, col, 18); };
  // corner posts with their letters, pushed away from the centroid
  const posts = (ctx, V, names, g) => V.forEach((p, i) => { const d = sub(p, g), L = Math.hypot(d[0], d[1]) || 1; dot(ctx, p[0], p[1], FENCE, 8); txt(ctx, names[i], p[0] + d[0] / L * 24, p[1] + d[1] / L * 24 + 7, VIO, 20); });
  // motion: a surveyor walks the fence line at an even pace; ripples spread across a pond or fountain of radius R
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const walker = (ctx, V) => { const L = V.map((p, i) => Math.hypot(V[(i + 1) % 3][0] - p[0], V[(i + 1) % 3][1] - p[1])); let d = ((now() * 45) % (L[0] + L[1] + L[2])), i = 0;
    while (d > L[i]) d -= L[i++]; const p = lerp(V[i], V[(i + 1) % 3], d / L[i]); dot(ctx, p[0], p[1], '#fff', 9); dot(ctx, p[0], p[1], VIO, 6.5); };
  const ripples = (ctx, c, R) => { if (R < 6) return; for (let k = 0; k < 2; k++) { const q = (now() * 0.4 + k / 2) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - q)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c[0], c[1], R * q, 0, 7); ctx.stroke(); } };
  const cen = V => [(V[0][0] + V[1][0] + V[2][0]) / 3, (V[0][1] + V[1][1] + V[2][1]) / 3];
  const clip = (ctx, x1) => { ctx.save(); ctx.beginPath(); ctx.rect(0, 70, x1, 450); ctx.clip(); };
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { clip(ctx, 505); draw(ctx); ctx.restore(); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 548, y + 46, { size:22, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- the 13-14-15 plot: a = BC = 14, b = CA = 15, c = AB = 13, s = 21, Δ = 84 ---- */
  const A = [5, 12], B = [0, 0], C = [14, 0], I = [6, 4], IA = [8, -12], O = [7, 4.125];
  // the 7-15-20 paddock: BC = 20, CA = 15, AB = 7, Δ = 42, circumcentre below the long side
  const A2 = [5.6, 4.2], B2 = [0, 0], C2 = [20, 0], O2 = [10, -7.5];

  // R1: the plot; a green patch of area v (a copy of the triangle shrunk about its centroid) is sown inside
  const heron = (ctx, v) => { clip(ctx, 690); const P = view([A, B, C], [80, 100, 640, 480]), V = [A, B, C].map(P), g = cen(V), k = Math.sqrt(Math.max(0, v) / 84), kk = Math.min(k, 1.3);
    poly(ctx, V, FIELD); poly(ctx, V.map(p => lerp(g, p, kk)), 'rgba(47,143,107,.5)', GRN, 2);
    poly(ctx, V, null, FENCE, 5); posts(ctx, V, ['A', 'B', 'C'], g);
    walker(ctx, V); sideLab(ctx, V[0], V[1], g, '13 m', FENCE); sideLab(ctx, V[1], V[2], g, '14 m', FENCE); sideLab(ctx, V[2], V[0], g, '15 m', FENCE); ctx.restore(); };

  // R2: the paddock with three posts and a circular fence of radius v round the fixed circumcentre
  const circum = (ctx, v) => { clip(ctx, 690); const P = view([A2, B2, C2, ...ringPts(O2, 12.5)], [70, 90, 650, 500]), V = [A2, B2, C2].map(P), g = cen(V), o = P(O2), R = v * P.k;
    poly(ctx, V, FIELD, FENCE, 4); circ(ctx, o, R, BLU, null, 4, [10, 8]); dot(ctx, o[0], o[1], INK, 6); txt(ctx, 'O', o[0] - 18, o[1] + 6, INK, 18);
    if (R > 8) { const e = [o[0] + R * Math.cos(0.5), o[1] + R * Math.sin(0.5)]; line(ctx, o[0], o[1], e[0], e[1], BLU, 2); txt(ctx, 'R', (o[0] + e[0]) / 2 + 6, (o[1] + e[1]) / 2 - 8, BLU, 20); }
    walker(ctx, V); posts(ctx, V, ['A', 'B', 'C'], g); sideLab(ctx, V[0], V[1], g, '7 m', FENCE); sideLab(ctx, V[1], V[2], g, '20 m', FENCE, 26); sideLab(ctx, V[2], V[0], g, '15 m', FENCE); ctx.restore(); };

  // R3: a round fountain of radius v; its centre slides along the bisector of A, so it always touches AB and AC
  const incircle = (ctx, v) => { clip(ctx, 690); const P = view([A, B, C], [80, 100, 640, 480]), V = [A, B, C].map(P), g = cen(V), c = P(lerp(A, I, v / 4));
    poly(ctx, V, FIELD); dashed(ctx, V[0], P(lerp(B, C, 13 / 28)), SOFT); circ(ctx, c, v * P.k, BLU, 'rgba(58,111,216,.3)', 3); ripples(ctx, c, v * P.k); if (v > 0) dot(ctx, c[0], c[1], BLU, 5);
    poly(ctx, V, null, FENCE, 5); walker(ctx, V); posts(ctx, V, ['A', 'B', 'C'], g);
    sideLab(ctx, V[0], V[1], g, '13 m', FENCE); sideLab(ctx, V[1], V[2], g, '14 m', FENCE); sideLab(ctx, V[2], V[0], g, '15 m', FENCE); ctx.restore(); };

  // R4: road along BC, fences AB and AC extended; a pond of radius v outside, centre on the bisector of A
  const exD = sub(IA, A), exRot = -Math.atan2(exD[1], exD[0]);
  const excircle = (ctx, v) => { clip(ctx, 690); const eB = lerp(A, B, 26 / 13), eC = lerp(A, C, 26 / 15), P = view([A, B, C, eB, eC, ...ringPts(IA, 12)], [50, 95, 670, 495], exRot), V = [A, B, C].map(P), g = cen(V);
    const r0 = P(lerp(B, C, -0.35)), r1 = P(lerp(B, C, 1.35)); line(ctx, r0[0], r0[1], r1[0], r1[1], '#c9cdd8', 20); dashed(ctx, r0, r1, '#fff', 2);
    poly(ctx, V, FIELD); dashed(ctx, V[1], P(eB), FENCE, 3); dashed(ctx, V[2], P(eC), FENCE, 3);
    const c = P(lerp(A, IA, v / 12)); circ(ctx, c, v * P.k, BLU, 'rgba(58,111,216,.3)', 3); ripples(ctx, c, v * P.k); if (v > 0) dot(ctx, c[0], c[1], BLU, 5);
    poly(ctx, V, null, FENCE, 5); walker(ctx, V); posts(ctx, V, ['A', 'B', 'C'], g);
    sideLab(ctx, V[0], V[1], g, '13 m', FENCE); sideLab(ctx, V[1], V[2], g, '14 m', INK, -30); sideLab(ctx, V[2], V[0], g, '15 m', FENCE); ctx.restore(); };

  // R5: incircle of the plot, the two tangent lengths s − a from A, and the half-angle A/2
  const half = ctx => { const P = view([A, B, C], [60, 110, 480, 470]), V = [A, B, C].map(P), g = cen(V), i = P(I), tB = P(lerp(A, B, 7 / 13)), tC = P(lerp(A, C, 7 / 15));
    poly(ctx, V, FIELD); circ(ctx, i, 4 * P.k, BLU, 'rgba(58,111,216,.25)', 3); dashed(ctx, V[0], i, SOFT);
    line(ctx, V[0][0], V[0][1], tB[0], tB[1], ORG, 7); line(ctx, V[0][0], V[0][1], tC[0], tC[1], ORG, 7); line(ctx, i[0], i[1], tB[0], tB[1], BLU, 2); dot(ctx, i[0], i[1], BLU, 5);
    poly(ctx, V, null, FENCE, 4); dot(ctx, tB[0], tB[1], ORG, 6); dot(ctx, tC[0], tC[1], ORG, 6);
    const aB = Math.atan2(V[1][1] - V[0][1], V[1][0] - V[0][0]), aI = Math.atan2(i[1] - V[0][1], i[0] - V[0][0]); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(V[0][0], V[0][1], 46, aB, aI, aB > aI); ctx.stroke();
    txt(ctx, 'A/2', V[0][0] - 2, V[0][1] + 70, VIO, 17); txt(ctx, 'r = 4', (i[0] + tB[0]) / 2 - 22, (i[1] + tB[1]) / 2 + 22, BLU, 17);
    sideLab(ctx, V[0], tB, g, 's − a', ORG, 30); walker(ctx, V); posts(ctx, V, ['A', 'B', 'C'], g);
    txt(ctx, 'a = 14', (V[1][0] + V[2][0]) / 2, V[1][1] + 30, FENCE, 18); sideLab(ctx, V[2], V[0], g, 'b = 15', FENCE, 26, 0.25); };

  // R6: the plot with its circumcircle and incircle, and the four radii listed
  const check = ctx => { const P = view([A, B, C, ...ringPts(O, 8.125)], [70, 112, 470, 422]), V = [A, B, C].map(P), g = cen(V), o = P(O), i = P(I);
    circ(ctx, o, 8.125 * P.k, VIO, null, 3, [9, 7]); poly(ctx, V, FIELD, FENCE, 4); circ(ctx, i, 4 * P.k, BLU, 'rgba(58,111,216,.25)', 2); line(ctx, o[0], o[1], V[2][0], V[2][1], VIO, 2); dot(ctx, o[0], o[1], VIO, 5); txt(ctx, 'R = ?', (o[0] + V[2][0]) / 2 + 4, (o[1] + V[2][1]) / 2 + 30, VIO, 17);
    walker(ctx, V); posts(ctx, V, ['A', 'B', 'C'], g);
    txt(ctx, 'r₁ = 12   r₂ = 14   r₃ = 10.5   r = 4', 270, 456, INK, 18); txt(ctx, 'a = 14   b = 15   c = 13   s = 21', 270, 488, SOFT, 16); };

  /* ================= H38 · Properties of triangles ================= */
  G('m-trig')('H38', 'hstri', '📐', 'Land Surveyor', 'Properties of Triangles',
    'A triangle is fixed by its three sides, so everything about it can be found from a, b, c and the <b>semi-perimeter</b> s = (a + b + c)/2. <b>Heron\'s formula</b> gives the area Δ with no height or angle. The <b>circumcircle</b> passes through the three corners, R = abc/4Δ. The <b>incircle</b> touches all three sides from inside, r = Δ/s. Each <b>excircle</b> touches one side and the other two sides extended, r₁ = Δ/(s − a). Half-angles follow from the same numbers: tan(A/2) = r/(s − a).',
    's = (a + b + c)/2      Δ = √(s(s − a)(s − b)(s − c))      R = abc/4Δ      r = Δ/s      r₁ = Δ/(s − a)      tan(A/2) = r/(s − a) = √((s − b)(s − c)/(s(s − a)))      r₁ + r₂ + r₃ − r = 4R',
    'Start with s = (a + b + c)/2 and the area Δ. Each radius is then Δ divided by something: by s for the incircle, by s − a for the excircle opposite A. For the circle through the corners use R = abc/4Δ.',
    'Mark a triangle on the ground with three sticks and a string, measure its three sides and find the area with Heron\'s formula. Then measure one height and check with ½ × base × height.',
    [ pic('Plot area', 'A farmer\'s triangular plot has fences of <b>13 m</b>, <b>14 m</b> and <b>15 m</b>. Use <b>Heron\'s formula</b> to find its area and sow exactly that much grass.', 84, [0, 150, 1, 'area (m²)'],
        's = (13 + 14 + 15) ÷ 2 = 21, so Δ = √(21 × 8 × 7 × 6) = √7056 = 84 m². Only the three fence lengths are needed, no height.', heron),
      pic('Fence through the posts', 'A goat paddock has corner posts <b>7 m</b>, <b>15 m</b> and <b>20 m</b> apart, and its area is <b>42 m²</b>. A circular fence must pass through all three posts. Set its radius <b>R = abc/4Δ</b>.', 12.5, [0, 25, 0.5, 'circumradius R (m)'],
        'R = (7 × 15 × 20) ÷ (4 × 42) = 2100 ÷ 168 = 12.5 m. The corner between the 7 m and 15 m sides is obtuse, so the centre O lies outside the paddock.', circum),
      pic('Biggest fountain', 'Back on the <b>13 m, 14 m, 15 m</b> plot (area <b>84 m²</b>), the farmer wants the largest round fountain that fits inside and touches all three fences. Set its radius <b>r = Δ/s</b>.', 4, [0, 10, 0.5, 'inradius r (m)'],
        's = 21 m, so r = 84 ÷ 21 = 4 m. Its centre is where the three angle bisectors of the plot meet.', incircle),
      pic('Pond by the road', 'A road runs along side <b>BC = 14 m</b> of the same plot. A round pond outside the plot touches the road and the extended fences <b>AB</b> and <b>AC</b>. Set its radius <b>r₁ = Δ/(s − a)</b>.', 12, [0, 30, 0.5, 'ex-radius r₁ (m)'],
        's − a = 21 − 14 = 7, so r₁ = 84 ÷ 7 = 12 m. An excircle is always bigger than the incircle, because s − a is smaller than s.', excircle),
      chp('Half of angle A', 'To peg out the bisector of corner A, the surveyor needs <b>tan(A/2)</b>. The plot has <b>r = 4 m</b>, <b>s = 21 m</b> and <b>a = 14 m</b>. Which value is it?', ['4/21', '4/7', '7/4', '1/2'], 2,
        'tan(A/2) = r/(s − a) = 4 ÷ 7 = 4/7. Check: √((s − b)(s − c)/(s(s − a))) = √(6 × 8 ÷ (21 × 7)) = √(16/49) = 4/7. 1/2 is tan(C/2) = 4 ÷ 8.', half),
      chp('Check the circle', 'For the same plot (perimeter <b>42 m</b>, s = 21 m) the ex-radii are <b>r₁ = 12 m</b>, <b>r₂ = 14 m</b>, <b>r₃ = 10.5 m</b> and the inradius is <b>r = 4 m</b>. Use <b>r₁ + r₂ + r₃ − r = 4R</b>. What is the circumradius R?', ['32.5 m', '9.125 m', '8.125 m', '10.125 m'], 3,
        '12 + 14 + 10.5 − 4 = 32.5 = 4R, so R = 8.125 m. Check: abc/4Δ = (14 × 15 × 13) ÷ (4 × 84) = 2730 ÷ 336 = 8.125 m. 32.5 m forgets to divide by 4.', check) ]);
})();
