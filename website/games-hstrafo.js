/* ================= HIGH SCHOOL · Physics · Transformers (syllabus topic H64) =================
   A distribution transformer cut open: laminated iron core, primary and secondary copper windings,
   the alternating flux drawn as a loop through the core that grows and reverses with a sine,
   oil in the tank, radiator fins, conservator, Buchholz relay, bushings, tap changer and live meters.
   Eight rounds: the Buchholz relay, turns ratio, current ratio, efficiency, why oil and fins,
   E = 4.44 f N Φm, three-phase power and the line current of a pole transformer.
   Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Alternating Current · Transformers';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, COPPER = '#c8742c', COIL = '#e3a15f', STEEL = '#5d6577', TANK = '#c3c8d4', IRON = '#7f8699', OIL = 'rgba(232,180,70,.30)', PORC = '#9a5434';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const disc = (ctx, x, y, R, fill, stroke, lw = 2) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // the AC is shown slowed down: one cycle every 2 s on screen
  const phase = () => now() * TAU * 0.5;

  // a meter dial; f = needle position 0…1 across the scale (an AC meter reads a steady r.m.s. value)
  const dial = (ctx, x, y, R, f, sym) => { disc(ctx, x, y, R, '#fff', INK, 2);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + 0.7 * i / 8); line(ctx, x + Math.cos(a) * R * 0.72, y + Math.sin(a) * R * 0.72, x + Math.cos(a) * R * 0.88, y + Math.sin(a) * R * 0.88, SOFT, 1); }
    const a = Math.PI * (1.15 + 0.7 * Math.max(0, Math.min(1.04, f))); line(ctx, x, y + R * 0.25, x + Math.cos(a) * R * 0.85, y + R * 0.25 + Math.sin(a) * R * 0.85, RED, 2); dot(ctx, x, y + R * 0.25, INK, 2.5);
    txt(ctx, sym, x, y + R * 0.75, INK, Math.round(R * 0.5), 'center'); };

  // a winding wrapped round a core limb: a copper block with n turns drawn across it
  const winding = (ctx, cx, y0, y1, n, lw) => { ctx.fillStyle = COIL; U.rr(ctx, cx - 27, y0, 54, y1 - y0, 6); ctx.fill();
    const k = Math.max(1, n); for (let i = 0; i < k; i++) { const y = y0 + (i + 0.5) * (y1 - y0) / k; line(ctx, cx - 27, y, cx + 27, y, COPPER, lw); }
    ctx.strokeStyle = '#9a5520'; ctx.lineWidth = 1.5; U.rr(ctx, cx - 27, y0, 54, y1 - y0, 6); ctx.stroke(); };
  const bushing = (ctx, x, base, sheds) => { for (let k = 0; k < sheds; k++) { const y = base - 6 - k * 12; ctx.fillStyle = PORC; ctx.beginPath(); ctx.ellipse(x, y, 9, 5, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 5, y - 6, 10, 8); }
    const top = base - sheds * 12 - 6; line(ctx, x, top + 4, x, top - 6, '#6b6f80', 3); dot(ctx, x, top - 7, '#6b6f80', 3); return top - 7; };
  const callout = (ctx, s, tx, ty, px, py, align = 'left') => { line(ctx, px, py, tx + (align === 'right' ? 4 : align === 'center' ? 0 : -4), ty - 5, SOFT, 1); dot(ctx, px, py, SOFT, 2.5); txt(ctx, T(s), tx, ty, INK, 14, align); };

  /* ---- the transformer, drawn in its own frame (about 460 × 415) ----
     o.ns: turns drawn on the secondary; o.np: on the primary; o.m: meter needles {pv, pa, sv, sa}; o.lab: parts to name;
     o.hi: part to highlight; o.flow: oil circulation; o.flux: flux loop strength 0…1 */
  const yard = (ctx, ox, oy, s, o = {}) => {
    const ph = phase(), fl = Math.sin(ph) * (o.flux == null ? 1 : o.flux), m = Object.assign({ pv:0.72, pa:0.35, sv:0.6, sa:0.7 }, o.m || {});
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // concrete plinth and the conservator's support leg
    ctx.fillStyle = '#d9d4c7'; U.rr(ctx, 20, 330, 425, 16, 4); ctx.fill(); line(ctx, 434, 60, 434, 332, STEEL, 5);
    // radiator: top and bottom headers with a row of flat fins
    line(ctx, 330, 150, 428, 150, STEEL, 9); line(ctx, 330, 308, 428, 308, STEEL, 9);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#9aa2b4' : '#8790a4'; ctx.fillRect(354 + i * 10, 144, 7, 170); }
    // tank, cut open at the front to show the oil and the core
    ctx.fillStyle = TANK; U.rr(ctx, 50, 118, 290, 212, 10); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#fbf4e2'; U.rr(ctx, 64, 132, 262, 184, 8); ctx.fill(); ctx.fillStyle = OIL; U.rr(ctx, 64, 132, 262, 184, 8); ctx.fill();
    ctx.strokeStyle = '#a7aec0'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); U.rr(ctx, 64, 132, 262, 184, 8); ctx.stroke(); ctx.setLineDash([]);
    // laminated iron core: two limbs and two yokes around a window
    ctx.fillStyle = IRON; ctx.fillRect(96, 156, 198, 150); ctx.fillStyle = '#fbf4e2'; ctx.fillRect(126, 186, 138, 90); ctx.fillStyle = OIL; ctx.fillRect(126, 186, 138, 90);
    ctx.strokeStyle = '#a3a9b9'; ctx.lineWidth = 1;
    for (let y = 160; y < 186; y += 5) { ctx.beginPath(); ctx.moveTo(96, y); ctx.lineTo(294, y); ctx.moveTo(96, y + 120); ctx.lineTo(294, y + 120); ctx.stroke(); }
    for (let x = 100; x < 126; x += 5) { ctx.beginPath(); ctx.moveTo(x, 186); ctx.lineTo(x, 276); ctx.moveTo(x + 168, 186); ctx.lineTo(x + 168, 276); ctx.stroke(); }
    // primary (high voltage, many turns of thin wire) on the left limb, secondary (low voltage, few thick turns) on the right
    winding(ctx, 111, 190, 272, o.np == null ? 22 : o.np, 1.5); winding(ctx, 279, 190, 272, o.ns == null ? 7 : o.ns, 3.5);
    // the alternating flux: a loop through the core that grows, shrinks and reverses
    const a = Math.abs(fl), dir = fl >= 0 ? 1 : -1, col = 'rgba(123,92,255,' + (0.2 + 0.75 * a).toFixed(2) + ')';
    ctx.strokeStyle = col; ctx.lineWidth = 1.5 + 3.5 * a; ctx.setLineDash([9, 6]); ctx.strokeRect(111, 171, 168, 120); ctx.setLineDash([]);
    if (a > 0.08) { const L = 8 + 16 * a; [[195, 171, dir, 0], [279, 231, 0, dir], [195, 291, -dir, 0], [111, 231, 0, -dir]].forEach(([x, y, dx, dy]) => arrow(ctx, x - dx * L / 2, y - dy * L / 2, x + dx * L / 2, y + dy * L / 2, col, 2 + 2 * a)); }
    txt(ctx, 'Φ', 195, 238, VIO, 22, 'center');
    // oil circulating: up the hot middle, across the top, down the radiator fins, back along the bottom
    if (o.flow) { const pts = [[74, 312], [74, 142], [340, 142], [392, 152], [392, 306], [340, 314], [74, 314]], seg = [];
      let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
      for (let k = 0; k < 18; k++) { let d = ((now() * 40 + k * tot / 18) % tot), i = 0; while (d > seg[i]) d -= seg[i++]; const p = pts[i], q = pts[i + 1], u = d / seg[i];
        dot(ctx, p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, '#9a6a12', 3.5); } }
    // lid, bushings, conservator with its pipe and Buchholz relay, tap changer
    ctx.fillStyle = STEEL; U.rr(ctx, 44, 108, 302, 12, 3); ctx.fill();
    [95, 140, 185].forEach(x => bushing(ctx, x, 108, 5)); [238, 264, 290].forEach(x => bushing(ctx, x, 108, 2));
    line(ctx, 330, 108, 330, 60, STEEL, 6); ctx.fillStyle = '#4a5163'; U.rr(ctx, 319, 74, 22, 22, 3); ctx.fill(); disc(ctx, 330, 85, 5, '#d8dce6');
    ctx.fillStyle = '#b3bac9'; U.rr(ctx, 304, 24, 138, 38, 18); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = OIL; ctx.fillRect(316, 44, 112, 14); disc(ctx, 428, 43, 6, '#fff', STEEL, 1.5);
    ctx.fillStyle = '#4a5163'; U.rr(ctx, 26, 192, 26, 46, 4); ctx.fill(); disc(ctx, 39, 215, 9, '#d8dce6'); line(ctx, 39, 215, 45, 208, INK, 2);
    // meters: primary (V, A) and secondary (V, A)
    dial(ctx, 92, 378, 20, m.pv, 'V'); dial(ctx, 140, 378, 20, m.pa, 'A'); dial(ctx, 254, 378, 20, m.sv, 'V'); dial(ctx, 302, 378, 20, m.sa, 'A');
    txt(ctx, T('primary'), 116, 414, BLU, 14, 'center'); txt(ctx, T('secondary'), 278, 414, ORG, 14, 'center');
    // names of parts
    const L = o.lab || [];
    if (L.includes('bushings')) callout(ctx, 'bushings', 14, 36, 95, 46);
    if (L.includes('conservator')) callout(ctx, 'conservator', 296, 18, 340, 30, 'right');
    if (L.includes('fins')) callout(ctx, 'radiator fins', 360, 364, 386, 318);
    if (L.includes('oil')) callout(ctx, 'oil', 70, 150, 82, 160);
    if (L.includes('core')) callout(ctx, 'iron core', 160, 150, 160, 160, 'center');
    if (o.hi === 'buchholz') { const r = 20 + 4 * Math.sin(now() * 5); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(330, 85, r, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx, '?', 362, 108, RED, 28, 'center'); }
    ctx.restore(); };

  // a list of given quantities at the top of the right half (slider rounds), clear of the value badge
  const facts = (ctx, rows, x = 478, y = 132) => rows.forEach((s, i) => txt(ctx, s, x, y + i * 28, VIO, 20));
  const caption = (ctx, s, x, y, align = 'left') => txt(ctx, T(s), x, y, SOFT, 14, align);

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the Buchholz relay flashes on the pipe to the conservator
  const r1 = ctx => yard(ctx, 22, 92, 0.95, { hi:'buchholz', lab:['bushings', 'conservator', 'fins', 'oil'] });

  // R2: secondary turns follow the slider (one drawn line ≈ 5 turns); the secondary voltmeter follows Vs
  const r2 = (ctx, v) => { yard(ctx, 10, 92, 0.95, { ns:Math.round(v / 5), m:{ sv:v / 100, sa:v / 100 }, lab:['bushings'] });
    facts(ctx, ['Vp = 11 kV', 'Np = 1100 ' + T('turns'), 'Vs = 400 V']);
    caption(ctx, 'one drawn line ≈ 5 turns', 478, 230); caption(ctx, 'secondary voltmeter', 815, 252, 'center'); dial(ctx, 815, 340, 70, v / 100, 'V'); };

  // R3: the primary ammeter follows the slider; bars compare the power in with the power out (ideal transformer)
  const r3 = (ctx, v) => { yard(ctx, 10, 92, 0.95, { m:{ pa:v / 8, sa:0.8 } });
    facts(ctx, ['Vp = 11 kV', 'Vs = 400 V', 'Is = 110 A']);
    caption(ctx, 'primary ammeter', 560, 252, 'center'); dial(ctx, 560, 335, 62, v / 8, 'A');
    const bx = 690, w = 240, sc = w / 90000; caption(ctx, 'power in', bx, 252); caption(ctx, 'power out', bx, 352);
    ctx.fillStyle = '#eceef5'; ctx.fillRect(bx, 262, w, 30); ctx.fillRect(bx, 362, w, 30);
    ctx.fillStyle = BLU; ctx.fillRect(bx, 262, Math.min(w, 11000 * v * sc), 30); ctx.fillStyle = ORG; ctx.fillRect(bx, 362, 400 * 110 * sc, 30);
    caption(ctx, 'Vp × Ip', bx + w, 312, 'right'); caption(ctx, 'Vs × Is', bx + w, 412, 'right'); };

  // R4: an energy-flow picture: input splits into output and losses as the slider sets the efficiency
  const r4 = (ctx, v) => { yard(ctx, 10, 92, 0.95, { lab:['core'] });
    facts(ctx, [T('input') + ' = 100 kW', T('output') + ' = 95 kW']);
    const x0 = 480, y0 = 300, W = 90, out = W * Math.max(0, Math.min(100, v)) / 100, loss = W - out;
    ctx.fillStyle = 'rgba(58,100,200,.75)'; ctx.fillRect(x0, y0 - W / 2, 150, W);
    ctx.fillStyle = 'rgba(46,160,90,.8)'; ctx.beginPath(); ctx.moveTo(x0 + 150, y0 - W / 2); ctx.lineTo(880, y0 - W / 2); ctx.lineTo(880, y0 - W / 2 - 14); ctx.lineTo(930, y0 - W / 2 + out / 2); ctx.lineTo(880, y0 - W / 2 + out + 14); ctx.lineTo(880, y0 - W / 2 + out); ctx.lineTo(x0 + 150, y0 - W / 2 + out); ctx.closePath(); ctx.fill();
    if (loss > 0.5) { ctx.fillStyle = 'rgba(217,71,63,.75)'; ctx.beginPath(); ctx.moveTo(x0 + 150, y0 + W / 2 - loss); ctx.quadraticCurveTo(x0 + 220 + loss, y0 + W / 2 - loss, x0 + 220 + loss, y0 + W / 2 + 60); ctx.lineTo(x0 + 220 + loss + 10, y0 + W / 2 + 60); ctx.lineTo(x0 + 220 + loss / 2, y0 + W / 2 + 90); ctx.lineTo(x0 + 220 - 10, y0 + W / 2 + 60); ctx.lineTo(x0 + 220, y0 + W / 2 + 60); ctx.quadraticCurveTo(x0 + 220, y0 + W / 2, x0 + 150, y0 + W / 2); ctx.closePath(); ctx.fill(); }
    caption(ctx, 'input', x0, y0 - W / 2 - 10); caption(ctx, 'output', 880, y0 - W / 2 - 22, 'right'); caption(ctx, 'losses: copper + iron', x0 + 260, y0 + W / 2 + 80); };

  // R5: the oil circulates between the windings and the radiator fins
  const r5 = ctx => yard(ctx, 22, 92, 0.95, { flow:true, lab:['oil', 'fins', 'conservator'] });

  // R6: one winding of N = 100 turns; graphs of the flux and of the induced e.m.f. (peak = √2 × the r.m.s. set)
  const r6 = (ctx, v) => { const ph = phase(); yard(ctx, 10, 92, 0.95, {});
    facts(ctx, ['f = 50 Hz', 'N = 100 ' + T('turns'), 'Φm = 0.02 Wb']);
    const gx = 480, gw = 450, cur = ((ph / TAU) % 2) / 2;
    const gr = (y, h, f, lab, col, ticks) => { line(ctx, gx, y, gx + gw, y, SOFT, 2); line(ctx, gx, y - h - 8, gx, y + h + 8, SOFT, 2); txt(ctx, lab, gx + 8, y - h - 2, SOFT, 15); txt(ctx, 't', gx + gw + 4, y + 18, SOFT, 15);
      ticks.forEach(([u, s]) => { line(ctx, gx - 4, y - u * h, gx + gw, y - u * h, '#e1e3ee', 1); txt(ctx, s, gx - 6, y - u * h + 5, SOFT, 12, 'right'); }); line(ctx, gx, y, gx + gw, y, SOFT, 2);
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 240; i++) { const yy = y - f(i / 240) * h; i ? ctx.lineTo(gx + gw * i / 240, yy) : ctx.moveTo(gx, yy); } ctx.stroke();
      const cx = gx + gw * cur; line(ctx, cx, y - h - 6, cx, y + h + 6, '#c7cbe0', 1); dot(ctx, cx, y - f(cur) * h, RED, 5); };
    gr(262, 40, u => Math.sin(u * 2 * TAU), 'Φ (Wb)', VIO, [[1, '0.02'], [-1, '−0.02']]);
    const amp = Math.min(1.05, v * Math.SQRT2 / 1200);
    gr(410, 78, u => amp * Math.cos(u * 2 * TAU), 'e (V)', ORG, [[1000 / 1200, '1000'], [-1000 / 1200, '−1000']]); };

  // R7: three-phase supply from the secondary to a workshop; a bar shows the power set on the slider
  const r7 = (ctx, v) => { const ph = phase(); yard(ctx, 10, 92, 0.95, {});
    facts(ctx, ['V_L = 400 V', 'I_L = 100 A', 'cos φ = 0.8']);
    const gx = 480, gw = 300, gy = 290, h = 40, cols = [RED, '#c9a227', BLU];
    line(ctx, gx, gy, gx + gw, gy, SOFT, 2); caption(ctx, 'three phases, 120° apart', gx, gy - h - 12);
    cols.forEach((c, k) => { ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const yy = gy - h * Math.sin(i / 200 * 2 * TAU - k * TAU / 3); i ? ctx.lineTo(gx + gw * i / 200, yy) : ctx.moveTo(gx, yy); } ctx.stroke(); });
    // workshop with a motor turning
    const wx = 850, wy = 300; ctx.fillStyle = '#e8e2d2'; ctx.beginPath(); ctx.moveTo(wx - 60, wy + 60); ctx.lineTo(wx - 60, wy - 10); ctx.lineTo(wx, wy - 50); ctx.lineTo(wx + 60, wy - 10); ctx.lineTo(wx + 60, wy + 60); ctx.closePath(); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.stroke();
    disc(ctx, wx, wy + 18, 26, '#fff', INK); const sp = ph * (0.2 + v / 60); for (let k = 0; k < 3; k++) { const a = sp + k * TAU / 3; line(ctx, wx, wy + 18, wx + 22 * Math.cos(a), wy + 18 + 22 * Math.sin(a), INK, 3); } dot(ctx, wx, wy + 18, INK, 4);
    caption(ctx, 'workshop', wx, wy + 82, 'center');
    const bx = 480, bw = 300, by = 390; caption(ctx, 'power delivered', bx, by - 10); ctx.fillStyle = '#eceef5'; ctx.fillRect(bx, by, bw, 30); ctx.fillStyle = GRN; ctx.fillRect(bx, by, bw * Math.min(1, v / 100), 30);
    [0, 25, 50, 75, 100].forEach(k => line(ctx, bx + bw * k / 100, by + 30, bx + bw * k / 100, by + 38, SOFT, 1.5));
    txt(ctx, '0', bx, by + 54, SOFT, 12, 'center'); txt(ctx, '100 kW', bx + bw, by + 54, SOFT, 12, 'center'); };

  // R8: a three-phase pole-mounted transformer feeding shops
  const r8 = ctx => { const ph = phase(), px = 230;
    ctx.fillStyle = '#8a6a4a'; ctx.fillRect(px - 8, 130, 16, 370); ctx.fillStyle = '#6b6f80'; ctx.fillRect(px - 120, 140, 240, 10);
    [-100, 0, 100].forEach(dx => { ctx.fillStyle = PORC; ctx.fillRect(px + dx - 5, 126, 10, 14); });
    line(ctx, 0, 128, 480, 120, '#3a3a48', 2); line(ctx, 0, 124, 480, 118, '#3a3a48', 2); line(ctx, 0, 132, 480, 124, '#3a3a48', 2);
    // can
    ctx.fillStyle = '#9aa2b4'; U.rr(ctx, px + 14, 220, 92, 120, 10); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = STEEL; ctx.fillRect(px + 8, 214, 104, 10);
    for (let i = 0; i < 4; i++) line(ctx, px + 24 + i * 22, 236, px + 24 + i * 22, 330, '#b9c0cf', 3);
    [px + 36, px + 60, px + 84].forEach((x, k) => { bushing(ctx, x, 214, 2); const tx = [px - 100, px, px + 100][k]; ctx.strokeStyle = '#3a3a48'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, 180); ctx.quadraticCurveTo((x + tx) / 2, 150, tx, 128); ctx.stroke(); });
    // LV cables down to the shops
    [0, 1, 2, 3].forEach(k => { ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 110, 300 + k * 6); ctx.quadraticCurveTo(px + 160, 330 + k * 6, px + 200, 410 + k * 4); ctx.stroke(); });
    ctx.fillStyle = '#e8e2d2'; ctx.fillRect(px + 160, 410, 110, 80); ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(px + 160, 410, 110, 80);
    ctx.fillStyle = '#b6d4f0'; ctx.fillRect(px + 176, 430, 30, 24); ctx.fillRect(px + 224, 430, 30, 24); caption(ctx, 'shops', px + 215, 478, 'center');
    // a moving current arrow on one HV lead
    const a = Math.sin(ph); arrow(ctx, px - 60 - 14 * a, 112, px - 60 + 14 * a, 112, RED, 2.5); txt(ctx, 'I = ?', px - 60, 102, RED, 18, 'center');
    txt(ctx, '75 kVA', px + 60, 290, INK, 18, 'center');
    txt(ctx, '13.8 kV', 40, 158, BLU, 18); caption(ctx, 'three-phase line', 40, 178);
    txt(ctx, '208 V', px + 54, 400, ORG, 18); };

  /* ================= H64 · Transformers ================= */
  G('elec')('H64', 'hstrafo', '🔌', 'Transformer Yard', 'Transformers: Vs/Vp = Ns/Np, P = √3 V I cos φ',
    'A transformer has two coils on one <b>laminated iron core</b>. AC in the primary makes an <b>alternating flux</b> in the core, and that changing flux induces an e.m.f. in every turn of both coils, so <b>Vs/Vp = Ns/Np</b>: fewer secondary turns step the voltage down. In an ideal transformer <b>power in = power out</b>, so <b>Vp Ip = Vs Is</b>: the low-voltage side carries the large current. Real transformers lose a little power as heat in the copper (I²R) and the iron (eddy currents, hysteresis), so <b>efficiency η = output ÷ input</b> is a little under 100 %. The r.m.s. e.m.f. of a winding is <b>E = 4.44 f N Φm</b>. Distribution transformers are <b>three-phase</b>: <b>P = √3 V_L I_L cos φ</b>, and the apparent power S = √3 V_L I_L (in kVA) sets the rating. The tank is filled with oil and fitted with radiator fins, a conservator, a Buchholz relay, bushings and a tap changer.',
    'Vs/Vp = Ns/Np      Vp Ip = Vs Is (ideal)      η = P_out ÷ P_in × 100 %      E = 4.44 f N Φm      P = √3 V_L I_L cos φ      S = √3 V_L I_L',
    'Volts per turn is the same on both coils, so turns and voltages scale together. Power in equals power out, so the current goes the other way. For three-phase, remember the √3 in both the power and the line current.',
    'Look at a pole or pad transformer in your street (from a safe distance): find the tall high-voltage bushings, the short low-voltage ones and the cooling fins.',
    [ chp('Name that part', 'The flashing box on the pipe up to the conservator is a <b>Buchholz relay</b>. What is its job?', ['Changes the number of turns in use', 'Senses fault gas and trips the supply', 'Pumps the oil round to the fins', 'Steps the voltage down a second time'], 2,
        'A fault inside the tank, such as a spark between turns, breaks down some oil into gas. The gas rises up the pipe into the Buchholz relay, moves its float and trips the breaker before the fault grows. Changing the turns in use is the tap changer\'s job.', r1),
      pic('Step down', 'The primary has <b>1100</b> turns on the <b>11 kV</b> line. How many <b>secondary turns</b> give <b>400 V</b>?', 40, [0, 100, 1, 'secondary turns'],
        'Ns = Np × Vs ÷ Vp = 1100 × 400 ÷ 11 000 = 40 turns. Both coils share the same flux, so each turn has the same 10 V across it.', r2),
      pic('Current ratio', 'The <b>400 V</b> secondary supplies <b>110 A</b>. Treat the transformer as ideal. Set the <b>primary current</b> on the <b>11 kV</b> side.', 4, [0, 8, 0.1, 'primary current (A)'],
        'Power in = power out: Vp Ip = Vs Is, so Ip = 400 × 110 ÷ 11 000 = 4 A. Stepping the voltage down steps the current up, so the thin primary wire carries far less current.', r3),
      pic('Efficiency', 'The transformer takes <b>100 kW</b> in and delivers <b>95 kW</b> to the load. Set its <b>efficiency</b>.', 95, [50, 100, 1, 'efficiency (%)'],
        'η = output ÷ input × 100 % = 95 ÷ 100 × 100 % = 95 %. The missing 5 kW is lost in the copper windings (I²R) and in the iron core (eddy currents and hysteresis).', r4),
      chp('Oil and fins', 'Why is the tank full of <b>oil</b> and fitted with <b>radiator fins</b>?', ['To carry away heat from the losses', 'To raise the output voltage', 'To store energy for the evening peak', 'To keep the iron core magnetised'], 1,
        'The copper and iron losses heat the windings. Warm oil rises, flows into the fins, gives its heat to the air, sinks and returns to the bottom of the tank. The oil also insulates the windings.', r5),
      pic('Volts per turn', 'A winding of <b>100 turns</b> sits on a core whose flux peaks at <b>Φm = 0.02 Wb</b>, alternating at <b>50 Hz</b>. Set its r.m.s. e.m.f. <b>E = 4.44 f N Φm</b>.', 444, [0, 800, 2, 'r.m.s. e.m.f. (V)'],
        'E = 4.44 × 50 × 100 × 0.02 = 444 V. The 4.44 is 2π ÷ √2: the peak e.m.f. 2π f N Φm ≈ 628 V divided by √2 gives the r.m.s. value.', r6),
      pic('Three-phase power', 'The secondary feeds a workshop at line voltage <b>400 V</b> and line current <b>100 A</b>, with power factor <b>0.8</b>. Set the power <b>P = √3 V_L I_L cos φ</b> to the nearest 0.2 kW.', 55.4, [0, 100, 0.2, 'power (kW)'],
        'P = 1.732 × 400 × 100 × 0.8 ≈ 55 426 W ≈ 55.4 kW. The √3 comes from adding three currents that peak at different times, 120° apart.', r7),
      chp('Pole transformer', 'A <b>75 kVA</b> three-phase pole transformer is fed from a <b>13.8 kV</b> line and supplies shops at <b>208 V</b>. At full load, what current flows in each <b>high-voltage</b> line?', ['5.4 A', '9.4 A', '3.1 A', '208 A'], 3,
        'I = S ÷ (√3 V) = 75 000 ÷ (1.732 × 13 800) ≈ 3.1 A. Forgetting the √3 gives 5.4 A, multiplying by it gives 9.4 A, and 208 A is the current on the 208 V side.', r8) ]);
})();
