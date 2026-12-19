/* ================= HIGH SCHOOL · Physics · AC generator (syllabus topic H54) =================
   A coil turning in a magnetic field: an animated generator (slip rings or split ring, lamp, ammeter),
   the same coil seen along the axle, and the e.m.f.-time graph drawn in step with the turning coil.
   Six rounds: where the e.m.f. peaks, frequency from rpm, peak e.m.f. = NBAω, doubling the speed,
   r.m.s. from peak, and slip rings vs a split ring. Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Electromagnetic Induction · AC Generator';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, COPPER = '#c8742c', BRASS = '#d9b44a', NRED = '#d9473f', SBLU = '#3a64c8';
  // the coil turns at a steady, watchable 0.5 turns per second on screen
  const angle = () => now() * TAU * 0.5;

  /* ---- the generator, drawn in its own frame (about 500 × 330) with an oblique 3-D view ---- */
  // x: across the poles (N left, S right), y: up, z: along the axle (negative z comes towards the viewer, down-left)
  const P = (x, y, z) => [x + z * 0.5, -y - z * 0.3];
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x0, x1, y0, y1, z0, z1, front, top, side) => {
    poly(ctx, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top, '#00000033', 1);
    poly(ctx, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], side, '#00000033', 1);
    poly(ctx, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], front, '#00000033', 1); };
  const L3 = (ctx, a, b, col, lw = 2, dash) => { const p = P(...a), q = P(...b); if (dash) ctx.setLineDash(dash); line(ctx, p[0], p[1], q[0], q[1], col, lw); ctx.setLineDash([]); };
  const disc = (ctx, x, y, R, fill, stroke) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } };
  // th: angle of the coil's normal from the field; split: split-ring commutator instead of slip rings
  const machine = (ctx, ox, oy, s, th, split) => {
    const e = split ? Math.abs(Math.sin(th)) : Math.sin(th);
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // base board
    poly(ctx, [[-175, -82, -175], [175, -82, -175], [175, -82, 95], [-175, -82, 95]], '#e8d6b0', '#b89a64', 2);
    poly(ctx, [[-175, -82, -175], [175, -82, -175], [175, -94, -175], [-175, -94, -175]], '#c9b086', '#b89a64', 1);
    // magnets
    box(ctx, -160, -100, -82, 72, -70, 70, NRED, '#e98078', '#b5372f'); box(ctx, 100, 160, -82, 72, -70, 70, SBLU, '#7f9ee6', '#2c4f9e');
    const nf = P(-130, 0, -70), sf = P(130, 0, -70); txt(ctx, 'N', nf[0], nf[1] + 8, '#fff', 26, 'center'); txt(ctx, 'S', sf[0], sf[1] + 8, '#fff', 26, 'center');
    // field lines from N to S
    [-45, 0, 45].forEach(y => [-40, 30].forEach(z => L3(ctx, [-100, y, z], [100, y, z], '#8a8fb5', 1.5, [6, 6])));
    // the coil: a rectangle whose long sides run along the axle, turned by th
    const px = -Math.sin(th), py = Math.cos(th), w = 62, z0 = -55, z1 = 55;
    const A = [px * w, py * w], B = [-px * w, -py * w];
    poly(ctx, [[A[0], A[1], z0], [A[0], A[1], z1], [B[0], B[1], z1], [B[0], B[1], z0]], 'rgba(200,116,44,.18)', COPPER, 5);
    // axle with slip rings (or a split ring) and brushes at the front
    L3(ctx, [0, 0, 80], [0, 0, -150], '#6b6f80', 6);
    const ring = (z, col, half) => { const c = P(0, 0, z); if (half == null) { disc(ctx, c[0], c[1], 20, col, '#8a6d1c'); disc(ctx, c[0], c[1], 6, '#6b6f80'); return; }
      // a split ring: two half rings that turn with the coil (screen angle is −th, since screen y points down)
      [0, 1].forEach(k => { ctx.fillStyle = k ? '#e9c86a' : '#b8902c'; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], 22, -th + k * Math.PI + 0.12, -th + (k + 1) * Math.PI - 0.12); ctx.closePath(); ctx.fill(); });
      disc(ctx, c[0], c[1], 7, '#6b6f80'); };
    const zr = split ? [-118] : [-100, -135];
    zr.forEach((z, i) => ring(z, i ? '#e9c86a' : BRASS, split ? 1 : null));
    L3(ctx, [A[0], A[1], z0], [0, 0, zr[0]], COPPER, 2); L3(ctx, [B[0], B[1], z0], [0, 0, zr[zr.length - 1]], COPPER, 2);
    // brushes press on the rings from below; for a split ring they touch it from left and right
    const br = split ? [[-26, -118, -34, -118], [26, -118, 34, -118]] : [[0, -100, 0, -100], [0, -135, 0, -135]];
    const bp = br.map(([dx, z]) => { const c = P(0, 0, z); return split ? [c[0] + dx, c[1]] : [c[0], c[1] + 24]; });
    bp.forEach(([x, y]) => { ctx.fillStyle = '#3a3a48'; U.rr(ctx, x - 7, y - 4, 14, 18, 3); ctx.fill(); });
    // the outside circuit: down from the brushes to a lamp and an ammeter
    const yb = 205, lx = 175, ax = -40;
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(bp[0][0], bp[0][1] + 14); ctx.lineTo(bp[0][0], 160); ctx.lineTo(lx, 160); ctx.lineTo(lx, yb - 22);
    ctx.moveTo(lx, yb + 22); ctx.lineTo(lx, 245); ctx.lineTo(ax + 26, 245);
    ctx.moveTo(ax - 26, 245); ctx.lineTo(-170, 245); ctx.lineTo(-170, 175); ctx.lineTo(bp[1][0], 175); ctx.lineTo(bp[1][0], bp[1][1] + 14); ctx.stroke();
    // lamp: brightness follows the size of the e.m.f.
    const g = Math.abs(e); ctx.fillStyle = 'rgba(255,214,90,' + (0.15 + 0.6 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(lx, yb, 22 + 16 * g, 0, 7); ctx.fill();
    disc(ctx, lx, yb, 20, '#fff8dc', INK); line(ctx, lx - 13, yb - 13, lx + 13, yb + 13, INK, 2); line(ctx, lx + 13, yb - 13, lx - 13, yb + 13, INK, 2);
    txt(ctx, T('lamp'), lx + 30, yb + 8, SOFT, 22);
    // centre-zero ammeter: the needle swings both ways for AC
    disc(ctx, ax, 245, 26, '#fff', INK); const a = -Math.PI / 2 + e * 0.9; line(ctx, ax, 252, ax + 22 * Math.cos(a), 252 + 22 * Math.sin(a), RED, 2.5); dot(ctx, ax, 252, INK, 3);
    txt(ctx, 'A', ax, 290, INK, 20, 'center');
    ctx.restore();
    return e; };

  /* ---- the same coil seen along the axle ---- */
  const side = (ctx, x, y, R, th) => {
    ctx.fillStyle = NRED; U.rr(ctx, x - R - 46, y - R, 30, 2 * R, 4); ctx.fill(); ctx.fillStyle = SBLU; U.rr(ctx, x + R + 16, y - R, 30, 2 * R, 4); ctx.fill();
    txt(ctx, 'N', x - R - 31, y + 7, '#fff', 18, 'center'); txt(ctx, 'S', x + R + 31, y + 7, '#fff', 18, 'center');
    [-0.6, 0, 0.6].forEach(k => line(ctx, x - R - 14, y + k * R, x + R + 14, y + k * R, '#b0b4cc', 1.5));
    ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const px = -Math.sin(th), py = Math.cos(th), ax = x + px * R, ay = y - py * R, bx = x - px * R, by = y + py * R;
    line(ctx, ax, ay, bx, by, COPPER, 5); dot(ctx, x, y, INK, 4);
    // current direction in each long side: dot = out of the screen, cross = into it
    const mark = (cx, cy, out) => { disc(ctx, cx, cy, 9, '#fff', INK); if (out) dot(ctx, cx, cy, INK, 3); else { line(ctx, cx - 5, cy - 5, cx + 5, cy + 5, INK, 2); line(ctx, cx + 5, cy - 5, cx - 5, cy + 5, INK, 2); } };
    const sn = Math.sin(th); if (Math.abs(sn) > 0.12) { mark(ax, ay, sn > 0); mark(bx, by, sn < 0); } else { dot(ctx, ax, ay, COPPER, 7); dot(ctx, bx, by, COPPER, 7); } };

  /* ---- an e.m.f.-time graph; f(u) gives the value (−1…1) at u turns; cur draws the moving dot at u = cur ---- */
  const graph = (ctx, x, y, w, h, turns, f, o = {}) => {
    line(ctx, x, y, x + w, y, SOFT, 2); line(ctx, x, y - h - 8, x, y + h + 8, SOFT, 2);
    txt(ctx, o.yl || 'e', x + 8, y - h + 2, SOFT, 15); txt(ctx, o.xl || 't', x + w + 4, y + 18, SOFT, 15);
    (o.ticks || []).forEach(([v, s]) => { const yy = y - v * h; line(ctx, x - 5, yy, x + w, yy, '#e1e3ee', 1); txt(ctx, s, x - 8, yy + 5, SOFT, 13, 'right'); });
    line(ctx, x, y, x + w, y, SOFT, 2);
    ctx.strokeStyle = o.col || VIO; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const u = turns * i / 240, yy = y - f(u) * h * (o.amp == null ? 1 : o.amp); i ? ctx.lineTo(x + w * i / 240, yy) : ctx.moveTo(x, yy); } ctx.stroke();
    if (o.cur != null) { const u = o.cur % turns, cx = x + w * u / turns; ctx.strokeStyle = '#c7cbe0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, y - h - 6); ctx.lineTo(cx, y + h + 6); ctx.stroke(); dot(ctx, cx, y - f(u) * h * (o.amp == null ? 1 : o.amp), RED, 6); } };
  const sinU = u => Math.sin(u * TAU), absU = u => Math.abs(Math.sin(u * TAU));
  const caption = (ctx, s, x, y) => txt(ctx, T(s), x, y, SOFT, 14);
  // the turning coil, its end view and its graph together, sized for the left half (choice rounds)
  const trio = (ctx, split) => { const th = angle(), u = th / TAU;
    machine(ctx, 250, 135, 0.62, th, split);
    caption(ctx, 'looking along the axle', 20, 352); side(ctx, 110, 430, 52, th);
    caption(ctx, 'e.m.f. against time', 250, 352); graph(ctx, 262, 430, 220, 52, 2, split ? absU : sinU, { cur:u }); };

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: where is the e.m.f. largest? The whole machine turning, with end view and graph
  const r1 = ctx => trio(ctx, false);

  // R2: 1500 rpm; the graph shows 0.2 s of the AC at the frequency set on the slider
  const r2 = (ctx, v) => { const th = angle(); machine(ctx, 235, 150, 0.66, th, false);
    txt(ctx, '1500 rpm', 470, 70, VIO, 26); caption(ctx, 'animation slowed down', 470, 96);
    caption(ctx, 'e.m.f. against time', 400, 360); graph(ctx, 410, 440, 490, 56, Math.max(v, 0) * 0.2 || 0.0001, sinU, { xl:'t (s)', yl:'e' });
    txt(ctx, '0', 410, 516, SOFT, 13, 'center'); txt(ctx, '0.1', 655, 516, SOFT, 13, 'center'); txt(ctx, '0.2', 900, 516, SOFT, 13, 'center');
    side(ctx, 140, 440, 46, th); };

  // R3: peak e.m.f. = NBAω; the graph's peak follows the slider, on a ±100 V scale
  const r3 = (ctx, v) => { const th = angle(); machine(ctx, 235, 150, 0.66, th, false);
    ['N = 100 ' + T('turns'), 'B = 0.2 T', 'A = 0.05 m²', 'ω = 50 rad/s'].forEach((s, i) => txt(ctx, s, 470, 60 + i * 30, VIO, 20));
    caption(ctx, 'e.m.f. against time', 420, 300);
    graph(ctx, 440, 410, 460, 90, 2, sinU, { amp:Math.min(v, 100) / 100, cur:th / TAU, yl:'e (V)', ticks:[[1, '100'], [0.5, '50'], [-0.5, '−50'], [-1, '−100']] });
    side(ctx, 140, 440, 46, th); };

  // R4: the speed doubles; the old graph, and an empty one to imagine
  const r4 = ctx => { const th = angle(); machine(ctx, 250, 130, 0.6, th, false);
    caption(ctx, 'before: 600 rpm', 30, 330); graph(ctx, 40, 410, 200, 52, 2, sinU, { ticks:[[1, 'e₀'], [-1, '−e₀']] });
    caption(ctx, 'after: 1200 rpm', 280, 330); line(ctx, 290, 410, 490, 410, SOFT, 2); line(ctx, 290, 350, 290, 470, SOFT, 2); txt(ctx, '?', 390, 400, VIO, 40, 'center');
    txt(ctx, 't', 494, 428, SOFT, 15); txt(ctx, 't', 244, 428, SOFT, 15); };

  // R5: the peak is 141 V; the dashed lines show the r.m.s. value set on the slider
  const r5 = (ctx, v) => { const th = angle(); machine(ctx, 235, 150, 0.66, th, false);
    caption(ctx, 'e.m.f. against time', 420, 260); const x = 440, y = 400, h = 100, s = h / 160;
    graph(ctx, x, y, 440, h, 2, sinU, { amp:141.4 / 160, cur:th / TAU, yl:'e (V)', ticks:[[141.4 / 160, '141'], [-141.4 / 160, '−141']] });
    ctx.setLineDash([8, 6]); line(ctx, x, y - v * s, x + 440, y - v * s, GRN, 2); line(ctx, x, y + v * s, x + 440, y + v * s, GRN, 2); ctx.setLineDash([]);
    txt(ctx, 'V_rms', x + 446, y - v * s + 5, GRN, 15); side(ctx, 140, 440, 46, th); };

  // R6: a split ring; graphs P and Q to choose from
  const r6 = ctx => { const th = angle(), u = th / TAU; machine(ctx, 250, 135, 0.62, th, true);
    caption(ctx, 'split ring', 405, 84);
    txt(ctx, 'P', 30, 370, VIO, 22); graph(ctx, 60, 430, 170, 48, 2, sinU, {});
    txt(ctx, 'Q', 270, 370, VIO, 22); graph(ctx, 300, 430, 170, 48, 2, absU, {}); };

  /* ================= H54 · AC generator ================= */
  G('elec')('H54', 'hsgen', '⚡', 'Generator Lab', 'AC Generator: e = NBAω sin ωt',
    'A coil turning in a magnetic field has a <b>changing flux</b> Φ = NBA cos ωt through it, so an e.m.f. is induced: <b>e = NBAω sin ωt</b>. The e.m.f. is <b>largest when the coil\'s plane is parallel to the field</b> (its sides cut the field lines fastest) and <b>zero when the plane faces the poles</b> (flux is largest but not changing). The output repeats once per turn, so <b>f = turns per second</b>, and its <b>peak e₀ = NBAω</b> grows with turns, field, area and speed. <b>Slip rings</b> pass this alternating e.m.f. out unchanged (an alternator); a <b>split ring</b> flips the connections every half turn, giving a one-way, bumpy output (a DC dynamo). For a sine wave, <b>V_rms = V₀/√2</b>.',
    'Φ = NBA cos ωt      e = NBAω sin ωt      e₀ = NBAω      ω = 2πf      f = rpm ÷ 60      V_rms = V₀/√2 ≈ 0.707 V₀',
    'Turn rpm into turns per second by dividing by 60: that is the frequency. For the peak, multiply N, B, A and ω. The e.m.f. is biggest when the flux is changing fastest, not when the flux is biggest.',
    'Spin a bicycle wheel with a dynamo light: pedal faster and the lamp gets brighter, because e₀ = NBAω grows with ω.',
    [ chp('Biggest push', 'Watch the coil and the graph. At which position is the induced <b>e.m.f. largest</b>?', ['Coil plane parallel to the field', 'Coil plane facing the poles', 'When the flux through it is largest', 'The same at every position'], 1,
        'The e.m.f. is NBAω sin ωt, largest when the coil\'s plane lies along the field: its long sides then cut the field lines fastest. Facing the poles, the flux is largest but not changing, so e = 0.', r1),
      pic('Mains frequency', 'A generator coil turns at <b>1500</b> rpm. Each turn makes one full cycle of AC. Set the <b>frequency</b> of its output in Hz.', 25, [0, 60, 1, 'frequency (Hz)'],
        '1500 turns per minute ÷ 60 = 25 turns per second, and one turn gives one cycle, so f = 25 Hz. A 2-pole generator needs 3000 rpm for 50 Hz mains.', r2),
      pic('Peak e.m.f.', 'A coil has <b>100</b> turns of area <b>0.05 m²</b> and turns at <b>ω = 50 rad/s</b> in a field of <b>0.2 T</b>. Set the peak e.m.f. <b>e₀ = NBAω</b>.', 50, [0, 100, 1, 'peak e.m.f. (V)'],
        'e₀ = NBAω = 100 × 0.2 × 0.05 × 50 = 50 V. The output then swings between +50 V and −50 V twice in every turn.', r3),
      chp('Double the speed', 'The coil\'s speed goes from <b>600</b> rpm to <b>1200</b> rpm. What happens to the output?', ['Peak e.m.f. and frequency both double', 'Peak e.m.f. doubles, frequency stays the same', 'Frequency doubles, peak e.m.f. stays the same', 'Both stay the same'], 1,
        'Twice the rpm means twice the turns per second (frequency × 2) and twice ω, so e₀ = NBAω doubles too. The graph gets both taller and squeezed.', r4),
      pic('Root mean square', 'The output\'s peak is <b>141 V</b>. Set its <b>r.m.s.</b> value <b>V_rms = V₀/√2</b>: the steady DC voltage that would heat a lamp equally.', 100, [0, 160, 1, 'r.m.s. voltage (V)'],
        'V_rms = 141 ÷ 1.41 ≈ 100 V. The voltage is only at its peak for an instant, so the heating effect is that of 100 V DC. Likewise 230 V mains peaks at about 325 V.', r5),
      chp('Split ring', 'The slip rings are swapped for a <b>split-ring commutator</b> that flips the coil\'s connections every half turn. Which output do you get?', ['Graph Q: a DC dynamo', 'Graph P: still AC', 'Graph Q: an electric motor', 'A flat line, like a battery'], 1,
        'Each time the e.m.f. in the coil reverses, the split ring swaps the brushes, so the outside current always flows one way: bumpy DC, graph Q. That is a DC dynamo, not a steady battery.', r6) ]);
})();
