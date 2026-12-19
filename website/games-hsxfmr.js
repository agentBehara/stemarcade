/* ================= HIGH SCHOOL · Physics · Transformer tests (syllabus topic H78) =================
   One 10 kVA, 2000/200 V single-phase transformer on the test bench, for grades 11–12 and first-year electrical engineering.
   A laminated core-type core with its alternating flux (arrowheads drifting round the core and reversing smoothly, slowed down),
   charges oscillating in the windings, test meters whose needles settle on the given readings, a rotating no-load phasor diagram,
   the equivalent circuit, cooling-oil convection in the tank and a lamp load.
   Eight rounds: E = 4.44 f N Φm solved for N, choosing a current transformer (CT), no-load current components,
   what the O.C. test measures, X_eq from the S.C. test, the load for maximum efficiency, voltage regulation and the polarity test.
   All motion is driven by the given data or by the slider's physical meaning, never by whether the answer is right.
   Placed in the Electricity & Magnetism section, right after Transformer Yard (hstrafo). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Electrical Engineering · Single-Phase Transformers';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, COPPER = '#c8742c', COIL = '#e3a15f', STEEL = '#5d6577', TANK = '#c3c8d4', IRON = '#7f8699', OIL = 'rgba(232,180,70,.30)', PORC = '#9a5434', CREAM = '#fbf4e2', WIRE = '#3a3a48';
  // the AC is shown slowed right down: one cycle every 2.5 s. The flux is cos(ph), so at time 0 it is at its peak (a complete picture).
  const phase = () => now() * TAU * 0.4;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const disc = (ctx, x, y, R, fill, stroke, lw = 2) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };

  // a needle settles on a fixed test reading: a small swing that dies away, repeated every 9 s (exactly on the reading at time 0)
  const settle = f => { const tau = now() % 9; return f + 0.05 * Math.exp(-1.3 * tau) * Math.sin(4.5 * tau); };
  // a meter dial; f = the given reading as a fraction of full scale (the scales carry no numbers; the reading is written beside the meter)
  const dial = (ctx, x, y, R, f, sym) => { disc(ctx, x, y, R, '#fff', INK, 2);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + 0.7 * i / 8); line(ctx, x + Math.cos(a) * R * 0.72, y + Math.sin(a) * R * 0.72, x + Math.cos(a) * R * 0.88, y + Math.sin(a) * R * 0.88, SOFT, 1); }
    const a = Math.PI * (1.15 + 0.7 * clamp(settle(f), 0, 1.04)); line(ctx, x, y + R * 0.25, x + Math.cos(a) * R * 0.85, y + R * 0.25 + Math.sin(a) * R * 0.85, RED, 2); dot(ctx, x, y + R * 0.25, INK, 2.5);
    txt(ctx, sym, x, y + R * 0.75, INK, Math.round(R * 0.5), 'center'); };
  const supply = (ctx, x, y, R) => { disc(ctx, x, y, R, '#fff', INK, 2); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 20; i++) { const u = i / 20, xx = x - R * 0.55 + u * R * 1.1, yy = y - R * 0.3 * Math.sin(u * TAU); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); };
  // charges along a wire path oscillating back and forth (AC); amp in px, proportional to the current shown
  const charges = (ctx, pts, amp, gap = 26, col = BLU) => { if (amp <= 0) return; const seg = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    const sh = amp * Math.sin(phase()), n = Math.floor(tot / gap);
    for (let k = 0; k < n; k++) { let d = ((k + 0.5) * gap + sh + tot) % tot, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]; const p = pts[i], q = pts[i + 1], u = seg[i] ? d / seg[i] : 0;
      dot(ctx, p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, col, 2.6); } };

  // a winding round a core limb: n turns drawn across a copper block; amp = how far its charges swing (0: no current)
  const winding = (ctx, cx, y0, y1, n, lw, amp) => { ctx.fillStyle = COIL; U.rr(ctx, cx - 35, y0, 70, y1 - y0, 6); ctx.fill();
    const k = Math.max(0, Math.round(n)); for (let i = 0; i < k; i++) { const y = y0 + (i + 0.5) * (y1 - y0) / k; line(ctx, cx - 35, y, cx + 35, y, COPPER, lw); }
    ctx.strokeStyle = '#9a5520'; ctx.lineWidth = 1.5; U.rr(ctx, cx - 35, y0, 70, y1 - y0, 6); ctx.stroke();
    if (amp > 0 && k > 0) { const sh = amp * Math.sin(phase()), step = Math.max(1, Math.ceil(k / 12));
      for (let i = 0; i < k; i += step) { const y = y0 + (i + 0.5) * (y1 - y0) / k; [-18, 6].forEach(dx => dot(ctx, cx + dx + sh, y, BLU, 2.3)); } } };
  const bushing = (ctx, x, base, sheds) => { for (let k = 0; k < sheds; k++) { const y = base - 6 - k * 12; ctx.fillStyle = PORC; ctx.beginPath(); ctx.ellipse(x, y, 9, 5, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 5, y - 6, 10, 8); }
    const top = base - sheds * 12 - 6; line(ctx, x, top + 4, x, top - 6, '#6b6f80', 3); dot(ctx, x, top - 7, '#6b6f80', 3); return top - 7; };

  /* ---- the transformer on the bench, in its own frame (about 440 × 340), core type ----
     o.np / o.ns: turns drawn on the HV (left) / LV (right) winding; o.ia / o.ib: charge swing in each winding;
     o.flux: flux strength 0…1; o.tank: in its oil tank with convection; o.open: 'hv' or 'lv' terminals shown open */
  const bench = (ctx, ox, oy, s, o = {}) => {
    const ph = phase(), fl = Math.cos(ph) * (o.flux == null ? 1 : o.flux), win = o.tank ? CREAM : '#fff';
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    if (o.tank) { ctx.fillStyle = TANK; U.rr(ctx, 10, 50, 420, 290, 12); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = CREAM; U.rr(ctx, 22, 62, 396, 266, 8); ctx.fill(); ctx.fillStyle = OIL; U.rr(ctx, 22, 62, 396, 266, 8); ctx.fill();
      // oil convection: warm oil rises up the middle past the windings, spreads under the lid, cools and sinks along the tank walls
      const loop = (xw) => [[220, 318], [220, 76], [xw, 76], [xw, 318], [220, 318]];
      [loop(36), loop(404)].forEach(pts => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
        for (let k = 0; k < 14; k++) { let d = (now() * 30 + k * tot / 14) % tot, i = 0; while (d > seg[i]) d -= seg[i++]; const p = pts[i], q = pts[i + 1], u = d / seg[i];
          dot(ctx, p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, '#9a6a12', 3.2); } }); }
    // laminated core: two limbs and two yokes round a window
    ctx.fillStyle = IRON; ctx.fillRect(70, 90, 300, 220); ctx.fillStyle = win; ctx.fillRect(120, 140, 200, 120); if (o.tank) { ctx.fillStyle = OIL; ctx.fillRect(120, 140, 200, 120); }
    ctx.strokeStyle = '#a3a9b9'; ctx.lineWidth = 1;
    for (let y = 96; y < 140; y += 6) { ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(370, y); ctx.moveTo(70, y + 170); ctx.lineTo(370, y + 170); ctx.stroke(); }
    for (let x = 76; x < 120; x += 6) { ctx.beginPath(); ctx.moveTo(x, 140); ctx.lineTo(x, 260); ctx.moveTo(x + 250, 140); ctx.lineTo(x + 250, 260); ctx.stroke(); }
    // the alternating flux round the core: a dashed loop, arrowheads drifting with it and reversing smoothly
    const a = Math.abs(fl), col = 'rgba(123,92,255,' + (0.25 + 0.7 * a).toFixed(2) + ')', dir = fl >= 0 ? 1 : -1, sh = 18 * Math.sin(ph) * (o.flux == null ? 1 : Math.min(1, o.flux * 3));
    ctx.strokeStyle = col; ctx.lineWidth = 1.5 + 3 * a; ctx.setLineDash([9, 6]); ctx.strokeRect(95, 115, 250, 170); ctx.setLineDash([]);
    if (a > 0.06) { const L = 8 + 16 * a; for (let k = 0; k < 3; k++) { const xt = 160 + k * 60 + sh, xb = 280 - k * 60 - sh;
      arrow(ctx, xt - dir * L / 2, 115, xt + dir * L / 2, 115, col, 2 + 2 * a); arrow(ctx, xb + dir * L / 2, 285, xb - dir * L / 2, 285, col, 2 + 2 * a); } }
    txt(ctx, 'Φ', 220, 210, VIO, 24, 'center');
    // HV winding (many turns of thin wire) on the left limb, LV winding (few thick turns) on the right
    winding(ctx, 95, 130, 270, o.np == null ? 20 : o.np, 1.5, o.ia || 0); winding(ctx, 345, 130, 270, o.ns == null ? 6 : o.ns, 3.5, o.ib || 0);
    if (o.tank) { ctx.fillStyle = STEEL; U.rr(ctx, 4, 40, 432, 12, 3); ctx.fill(); [80, 110].forEach(x => bushing(ctx, x, 40, 3)); [330, 360].forEach(x => bushing(ctx, x, 40, 2)); }
    else { [80, 110, 330, 360].forEach(x => { line(ctx, x, 130, x, 60, COPPER, 3); const op = (o.open === 'hv' && x < 200) || (o.open === 'lv' && x > 200); disc(ctx, x, 60, 5, op ? '#fff' : '#6b6f80', '#6b6f80', 2); }); }
    ctx.restore(); };
  const T2 = (ox, oy, s, x, y) => [ox + x * s, oy + y * s];   // a point of the bench frame in canvas coordinates

  const facts = (ctx, rows, x = 478, y = 132) => rows.forEach((s, i) => txt(ctx, s, x, y + i * 28, VIO, 20));
  const caption = (ctx, s, x, y, align = 'left') => txt(ctx, T(s), x, y, SOFT, 14, align);

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // a lamp: glow 0…1
  const lamp = (ctx, x, y, R, glow) => { if (glow > 0.01) { ctx.fillStyle = 'rgba(255,214,90,' + (0.35 * glow).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, R * 1.7, 0, 7); ctx.fill(); }
    disc(ctx, x, y, R, glow > 0.01 ? 'rgba(255,' + Math.round(236 - 30 * glow) + ',' + Math.round(200 - 150 * glow) + ',1)' : '#eef0f5', INK, 2);
    ctx.fillStyle = '#8a8f9e'; ctx.fillRect(x - R * 0.45, y + R * 0.85, R * 0.9, R * 0.5); };

  /* ---- round pictures ---- */
  // R1: the HV winding's drawn turns follow the slider (one line ≈ 50 turns); the flux graph and the voltmeter show the given data
  const r1 = (ctx, v) => { const ox = 10, oy = 140, s = 0.9;
    bench(ctx, ox, oy, s, { np:v / 50, ia:3, open:'lv' });
    caption(ctx, 'one drawn line ≈ 50 turns', 30, 450);
    facts(ctx, ['f = 50 Hz', 'Φm = 10 mWb']);
    // flux against time, with a cursor moving along it (the same slowed clock as the core)
    const gx = 450, gw = 230, gy = 330, h = 62, ph = phase(), cur = ((ph / TAU) % 2) / 2;
    line(ctx, gx, gy, gx + gw, gy, SOFT, 2); line(ctx, gx, gy - h - 12, gx, gy + h + 12, SOFT, 2); txt(ctx, 'Φ', gx + 10, gy - h - 18, VIO, 16); txt(ctx, 't', gx + gw + 4, gy + 18, SOFT, 15);
    line(ctx, gx - 4, gy - h, gx + gw, gy - h, '#e1e3ee', 1); txt(ctx, 'Φm', gx - 6, gy - h + 5, SOFT, 13, 'right');
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const yy = gy - h * Math.cos(i / 160 * 2 * TAU); i ? ctx.lineTo(gx + gw * i / 160, yy) : ctx.moveTo(gx, yy); } ctx.stroke();
    const cx = gx + gw * cur; line(ctx, cx, gy - h - 6, cx, gy + h + 6, '#c7cbe0', 1); dot(ctx, cx, gy - h * Math.cos(cur * 2 * TAU), RED, 5);
    // voltmeter on the HV winding: the required e.m.f. (given)
    dial(ctx, 815, 330, 72, 2220 / 3000, 'V'); txt(ctx, 'E = 2220 V', 815, 440, INK, 20, 'center'); };

  // R2: a switchboard busbar carrying a large current, a 5 A panel ammeter, and an unknown device "?" between them.
  // Charges swing in the busbar and in the meter loop; nothing shows what kind of transformer the box holds.
  const r2 = ctx => { const by = 200;
    ctx.fillStyle = '#e9ecf2'; U.rr(ctx, 20, 130, 480, 360, 14); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c98a3c'; ctx.fillRect(30, by - 12, 460, 24); ctx.strokeStyle = '#8f5a1e'; ctx.lineWidth = 2; ctx.strokeRect(30, by - 12, 460, 24);
    charges(ctx, [[34, by], [486, by]], 16, 22, '#fff3c4');
    txt(ctx, '1000 A', 60, by - 24, INK, 20);
    const m1 = [[230, by + 52], [230, 330], [215, 330], [215, 360]], m2 = [[290, by + 52], [290, 330], [305, 330], [305, 360]];
    poly(ctx, m1, WIRE, 2.5); poly(ctx, m2, WIRE, 2.5); poly(ctx, [[215, 360], [215, 410], [228, 410]], WIRE, 2.5); poly(ctx, [[305, 360], [305, 410], [292, 410]], WIRE, 2.5);
    charges(ctx, m1, 4, 18); charges(ctx, m2, 4, 18);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, 200, by - 34, 120, 86, 10); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, '?', 260, by + 22, VIO, 40, 'center');
    dial(ctx, 260, 410, 34, 0.8, 'A'); txt(ctx, '5 A', 312, 448, INK, 18); };

  // R3: the transformer on no load (LV open) and its no-load phasor diagram, turning slowly as phasors do
  const r3 = ctx => { const ox = 10, oy = 160, s = 0.7;
    bench(ctx, ox, oy, s, { ia:3, open:'lv' });
    const [h1x, h1y] = T2(ox, oy, s, 80, 60), [h2x] = T2(ox, oy, s, 110, 60);
    const w1 = [[h1x, h1y], [h1x, 182], [36, 182], [36, 140], [48, 140]], w2 = [[h2x, h1y], [h2x, 182], [122, 182], [122, 140], [110, 140]];
    poly(ctx, w1, WIRE, 2); poly(ctx, w2, WIRE, 2); charges(ctx, w1, 3, 18); charges(ctx, w2, 3, 18); supply(ctx, 79, 140, 30);
    txt(ctx, 'HV', T2(ox, oy, s, 95, 0)[0], 405, BLU, 16, 'center'); txt(ctx, 'LV', T2(ox, oy, s, 345, 0)[0], 405, ORG, 16, 'center');
    facts(ctx, ['I₀ = 2.5 A', 'cos φ₀ = 0.28']);
    // phasors (12 s per turn, anticlockwise): V₁, I₀ lagging by φ₀, I_c along V₁, I_m (and Φ) 90° behind V₁
    const cx = 660, cy = 350, th = now() * TAU / 12, c0 = 0.28, s0 = 0.96, LV = 140, LI = 130;
    const P = (L, a) => [cx + L * Math.cos(a), cy - L * Math.sin(a)];
    ctx.strokeStyle = '#e4e6ef'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, LI, 0, 7); ctx.stroke();
    const aV = th, aI = th - Math.acos(c0), aM = th - Math.PI / 2;
    const [vx, vy] = P(LV, aV), [ix, iy] = P(LI, aI), [cx2, cy2] = P(LI * c0, aV), [mx, my] = P(LI * s0, aM), [fx, fy] = P(LI * s0 * 0.62, aM);
    ctx.setLineDash([5, 5]); line(ctx, cx2, cy2, ix, iy, '#b9aee0', 2); line(ctx, mx, my, ix, iy, '#b9aee0', 2); ctx.setLineDash([]);
    arrow(ctx, cx, cy, vx, vy, INK, 3); arrow(ctx, cx, cy, mx, my, BLU, 3); arrow(ctx, cx, cy, cx2, cy2, GRN, 3.5); arrow(ctx, cx, cy, ix, iy, RED, 3.5);
    ctx.setLineDash([3, 4]); line(ctx, cx, cy, fx, fy, VIO, 5); ctx.setLineDash([]);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, 34, -aV, -aI); ctx.stroke();
    const lab = (s, L, a, col) => { const [x, y] = P(L, a); txt(ctx, s, x, y + 6, col, 17, 'center'); };
    lab('V₁', LV + 20, aV, INK); lab('I₀', LI + 18, aI + 0.12, RED); lab('I_m', LI * s0 + 18, aM - 0.22, BLU); lab('I_c', 34, aV + 0.95, GRN);
    lab('Φ', LI * s0 * 0.45, aM - 0.3, VIO); lab('φ₀', 58, (aV + aI) / 2, SOFT); dot(ctx, cx, cy, INK, 4); };

  /* the open-circuit and short-circuit test benches (drawn for trained staff with proper instruments) */
  // R4: O.C. test: supply on the LV side at rated voltage, HV open; needles settle on 200 V, 1.5 A, 75 W
  const ocRig = ctx => { const ox = 20, oy = 230, s = 0.62;
    bench(ctx, ox, oy, s, { ib:3, open:'hv' });
    const [ax, ay] = T2(ox, oy, s, 330, 60), [bx] = T2(ox, oy, s, 360, 60), [hx] = T2(ox, oy, s, 95, 60);
    const w = [[ax, ay], [ax, 170], [480, 170], [480, 460], [300, 460], [300, ay], [bx, ay]];
    poly(ctx, w, WIRE, 2.5); line(ctx, 420, 170, 420, 460, WIRE, 2); dot(ctx, 420, 170, WIRE, 3.5); dot(ctx, 420, 460, WIRE, 3.5);
    charges(ctx, w, 4);
    supply(ctx, 480, 300, 24); dial(ctx, 275, 170, 26, 1.5 / 2, 'A'); dial(ctx, 350, 170, 26, 75 / 100, 'W'); dial(ctx, 420, 315, 26, 200 / 250, 'V');
    txt(ctx, '1.5 A', 275, 216, INK, 16, 'center'); txt(ctx, '75 W', 350, 216, INK, 16, 'center'); txt(ctx, '200 V', 388, 320, INK, 16, 'right');
    caption(ctx, 'open', hx, 250, 'center');
    txt(ctx, 'HV', T2(ox, oy, s, 95, 0)[0], 448, BLU, 16, 'center'); txt(ctx, 'LV', T2(ox, oy, s, 345, 0)[0], 448, ORG, 16, 'center'); };
  // R5: S.C. test: LV shorted, reduced voltage on the HV side until rated current flows; needles settle on 100 V, 5 A, 300 W
  const scRig = ctx => { const ox = 240, oy = 230, s = 0.62;
    bench(ctx, ox, oy, s, { ia:4, ib:9, flux:0.2 });
    const [ax, ay] = T2(ox, oy, s, 110, 60), [bx] = T2(ox, oy, s, 80, 60), [l1] = T2(ox, oy, s, 330, 60), [l2] = T2(ox, oy, s, 360, 60);
    const w = [[ax, ay], [ax, 170], [34, 170], [34, 460], [250, 460], [250, ay], [bx, ay]];
    poly(ctx, w, WIRE, 2.5); line(ctx, 95, 170, 95, 460, WIRE, 2); dot(ctx, 95, 170, WIRE, 3.5); dot(ctx, 95, 460, WIRE, 3.5);
    charges(ctx, w, 10);
    poly(ctx, [[l1, ay], [l1, 245], [l2, 245], [l2, ay]], INK, 6); caption(ctx, 'shorted', (l1 + l2) / 2, 234, 'center');
    supply(ctx, 34, 300, 22); dial(ctx, 165, 170, 26, 5 / 6, 'A'); dial(ctx, 240, 170, 26, 300 / 400, 'W'); dial(ctx, 95, 315, 26, 100 / 150, 'V');
    txt(ctx, '5 A', 165, 216, INK, 16, 'center'); txt(ctx, '300 W', 240, 216, INK, 16, 'center'); txt(ctx, '100 V', 129, 320, INK, 16);
    txt(ctx, 'HV', T2(ox, oy, s, 95, 0)[0], 448, BLU, 16, 'center'); txt(ctx, 'LV', T2(ox, oy, s, 345, 0)[0], 448, ORG, 16, 'center'); };
  const r4 = ctx => ocRig(ctx);
  // R5 adds the equivalent circuit referred to the HV side: R_eq and X_eq in series, shorted at the far end.
  // The coil's loops follow the slider (more reactance, more loops); nothing in it marks a particular value.
  const r5 = (ctx, v) => { scRig(ctx);
    const x0 = 560, x1 = 900, yt = 290, yb = 440;
    const w = [[x0, 343], [x0, yt], [x1, yt], [x1, yb], [x0, yb], [x0, 387]];
    poly(ctx, [[x0, 343], [x0, yt], [620, yt]], WIRE, 2.5); poly(ctx, [[720, yt], [760, yt]], WIRE, 2.5); poly(ctx, [[880, yt], [x1, yt], [x1, yb], [x0, yb], [x0, 387]], WIRE, 2.5);
    charges(ctx, w, 10, 30);
    // R_eq: zigzag
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(620, yt); for (let i = 0; i < 8; i++) ctx.lineTo(626 + i * 12.5, yt + (i % 2 ? 11 : -11)); ctx.lineTo(720, yt); ctx.stroke();
    // X_eq: a row of loops
    const n = 2 + Math.round(clamp(v, 0, 30) / 5), bw = 120 / n; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(760, yt);
    for (let i = 0; i < n; i++) ctx.arc(760 + bw * (i + 0.5), yt, bw / 2, Math.PI, 0); ctx.stroke();
    supply(ctx, x0, 365, 22);
    txt(ctx, 'R_eq', 670, 248, INK, 17, 'center'); txt(ctx, 'X_eq', 820, 248, INK, 17, 'center');
    caption(ctx, 'equivalent circuit, referred to HV', 730, 480, 'center'); };

  // R6: the transformer in its tank feeds a board of ten 1 kVA lamps; the lamps lit and the charge swing follow the slider
  const r6 = (ctx, v) => { const ox = 10, oy = 132, s = 0.8, L = clamp(v, 0, 10);
    bench(ctx, ox, oy, s, { tank:true, ia:0.5 + 0.35 * L, ib:1 + 1.1 * L });
    facts(ctx, ['S = 10 kVA', 'P_i = 75 W', 'P_cu,fl = 300 W']);
    const [b1x, by] = T2(ox, oy, s, 330, -2), [b2x] = T2(ox, oy, s, 360, -2);
    line(ctx, b1x, by, b2x, by, WIRE, 3); const c = [[(b1x + b2x) / 2, by], [(b1x + b2x) / 2, 124], [440, 124], [440, 300], [490, 300]];
    ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 7; ctx.beginPath(); c.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); charges(ctx, c, 1.4 * L, 24, '#9fc2ff');
    ctx.fillStyle = '#f3f4f8'; U.rr(ctx, 490, 228, 430, 242, 14); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 10; k++) lamp(ctx, 545 + (k % 5) * 82, k < 5 ? 296 : 402, 20, clamp(L - k, 0, 1));
    caption(ctx, 'load: 1 kVA per lamp', 705, 496, 'center'); };

  // R7: the approximate (Kapp) phasor diagram at full load, 0.8 lagging: V₂, then I R_eq parallel to I, then I X_eq at right angles.
  // A dot runs head to tail along V₂ → I R_eq → I X_eq while another runs along V₁′: the same sum, two ways.
  const r7 = ctx => { bench(ctx, 150, 128, 0.45, { ia:3, ib:7 });
    caption(ctx, 'voltage drops drawn 8× larger', 30, 330);
    const O = [40, 380], V2 = [340, 380], A = [340 + 72 * 0.8, 380 + 72 * 0.6], B = [A[0] + 96 * 0.6, A[1] - 96 * 0.8], I = [40 + 160 * 0.8, 380 + 160 * 0.6];
    ctx.setLineDash([8, 6]); ctx.lineDashOffset = -now() * 14; line(ctx, O[0], O[1], I[0], I[1], RED, 2.5); ctx.setLineDash([]); ctx.lineDashOffset = 0; arrow(ctx, I[0] - 8, I[1] - 6, I[0], I[1], RED, 2.5);
    arrow(ctx, O[0], O[1], V2[0], V2[1], INK, 3.5); arrow(ctx, V2[0], V2[1], A[0], A[1], GRN, 3); arrow(ctx, A[0], A[1], B[0], B[1], BLU, 3); arrow(ctx, O[0], O[1], B[0], B[1], VIO, 3.5);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(O[0], O[1], 54, 0, Math.atan2(0.6, 0.8)); ctx.stroke();
    txt(ctx, 'φ', 104, 404, SOFT, 17, 'center'); txt(ctx, 'V₂', 250, 404, INK, 18, 'center'); txt(ctx, 'I', I[0] + 14, I[1] + 4, RED, 18, 'center');
    txt(ctx, 'I R_eq', 352, 446, GRN, 16, 'center'); txt(ctx, 'I X_eq', 444, 406, BLU, 16); txt(ctx, 'V₁′', 236, 352, VIO, 18, 'center');
    const u = (now() % 5) / 4, k = clamp(u, 0, 1), tot = 468; let d = k * tot, p;
    if (d <= 300) p = [O[0] + d, O[1]]; else if (d <= 372) { const f = (d - 300) / 72; p = [V2[0] + (A[0] - V2[0]) * f, V2[1] + (A[1] - V2[1]) * f]; } else { const f = (d - 372) / 96; p = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; }
    dot(ctx, p[0], p[1], ORG, 6); dot(ctx, O[0] + (B[0] - O[0]) * k, O[1] + (B[1] - O[1]) * k, VIO, 6); };

  // R8: polarity test: H1 linked to X1, 200 V on the HV winding, a voltmeter across H2 and X2 (needle settles on the given 180 V).
  // Only the HV side carries current (the voltmeter draws almost none), so only the HV winding's charges swing.
  const r8 = ctx => { const ox = 40, oy = 150, s = 0.92;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    const sup = [[110, 60], [110, 5], [20, 5], [20, 19]], sup2 = [[20, 51], [20, 72], [80, 72], [80, 60]];
    poly(ctx, [[110, 60], [110, 35], [330, 35], [330, 60]], WIRE, 3);
    poly(ctx, sup, WIRE, 2.5); poly(ctx, sup2, WIRE, 2.5); poly(ctx, [[20, 72], [20, 345], [400, 345], [400, 50], [360, 50], [360, 60]], WIRE, 2);
    dot(ctx, 20, 72, WIRE, 4); charges(ctx, sup, 3, 20); charges(ctx, sup2, 3, 20);
    ctx.restore();
    bench(ctx, ox, oy, s, { ia:3, flux:0.3 });
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    supply(ctx, 20, 35, 16); dial(ctx, 220, 345, 28, 180 / 250, 'V');
    txt(ctx, '200 V', 52, -2, INK, 17); txt(ctx, '180 V', 264, 352, INK, 18);
    txt(ctx, 'H2', 70, 64, BLU, 16, 'right'); txt(ctx, 'H1', 120, 64, BLU, 16); txt(ctx, 'X1', 320, 64, ORG, 16, 'right'); txt(ctx, 'X2', 370, 66, ORG, 16);
    ctx.restore(); };

  /* ================= H78 · Transformer Test Bench ================= */
  G('elec')('H78', 'hsxfmr', '🔌', 'Transformer Test Bench', 'Transformer tests: E = 4.44 f N Φm, O.C. and S.C. tests, η and regulation',
    'A transformer is built as a <b>core type</b> (windings on two limbs round one window) or a <b>shell type</b> (both windings on the central limb, the flux returning through two outer limbs). Special types include the <b>current transformer (CT)</b> that steps a large current down for a meter, the voltage transformer (VT), the autotransformer (one shared winding), the isolation transformer and the toroidal transformer. Its r.m.s. e.m.f. is <b>E = 4.44 f N Φm</b>, and its rating in <b>kVA</b> fixes the full-load current I = S ÷ V on each side. On no load the primary draws a small current I₀ that splits into a core-loss part <b>I_c = I₀ cos φ₀</b> in phase with V₁ and a magnetising part <b>I_m = I₀ sin φ₀</b> that sets up the flux. The <b>equivalent circuit</b> has winding resistances and leakage reactances (R₁, X₁, R₂′, X₂′) in series and the core branch (R_c, X_m) across the supply. The <b>open-circuit test</b> (rated voltage, no load) measures the <b>core loss</b>; the <b>short-circuit test</b> (rated current, low voltage) gives the <b>copper loss</b> and <b>R_eq = P ÷ I²</b>, <b>Z_eq = V ÷ I</b>, X_eq = √(Z_eq² − R_eq²). Efficiency at a fraction x of full load is η = x S cos φ ÷ (x S cos φ + P_i + x² P_cu,fl), highest when copper loss equals core loss, at <b>x = √(P_i ÷ P_cu,fl)</b>. Regulation ≈ ε_r cos φ + ε_x sin φ for a lagging load, and a <b>polarity test</b> shows whether the terminal markings are additive or subtractive.',
    'E = 4.44 f N Φm      I_fl = S ÷ V      I_c = I₀ cos φ₀,  I_m = I₀ sin φ₀      R_eq = P_sc ÷ I²,  Z_eq = V_sc ÷ I,  X_eq = √(Z_eq² − R_eq²)      η = x S cos φ ÷ (x S cos φ + P_i + x² P_cu,fl)      x_max η = √(P_i ÷ P_cu,fl)      reg ≈ ε_r cos φ + ε_x sin φ',
    'Write the given readings first. The O.C. test (rated voltage, no load) gives the core loss; the S.C. test (rated current, low voltage) gives the copper loss, R_eq = P ÷ I² and Z_eq = V ÷ I. Efficiency is highest where copper loss equals core loss.',
    'Read the label on a small transformer at home, such as a doorbell or charger transformer, and work out its full-load current from its VA and voltage ratings. Never open mains equipment: transformer tests are done only by trained staff with proper instruments.',
    [ pic('Turns from the EMF', 'A <b>50 Hz</b> transformer core carries a peak flux <b>Φm = 10 mWb</b>. How many turns does the high-voltage winding need to give <b>2220 V</b>? Use <b>E = 4.44 f N Φm</b>.', 1000, [0, 2000, 10, 'HV turns N'],
        'N = E ÷ (4.44 f Φm) = 2220 ÷ (4.44 × 50 × 0.01) = 2220 ÷ 2.22 = 1000 turns. Every turn carries 2.22 V, so a 222 V winding on the same core would need only 100 turns.', r1),
      chp('Which transformer?', 'A switchboard busbar carries up to <b>1000 A</b>. Its panel ammeter is a <b>5 A</b> meter. Which transformer lets it read the busbar current safely?', ['Autotransformer (Variac)', 'Current transformer (CT)', 'Voltage transformer (VT)', 'Isolation transformer'], 2,
        'A current transformer uses the busbar as a one-turn primary and about 200 secondary turns on a ring core, so the meter carries 1000 ÷ 200 = 5 A and is isolated from the busbar. A VT measures voltage, an autotransformer (Variac) adjusts voltage through one shared winding, and an isolation transformer gives a 1 : 1 voltage with separate windings.', r2),
      pic('No-load current', 'On no load the primary draws <b>I₀ = 2.5 A</b> at power factor <b>cos φ₀ = 0.28</b>. Set its magnetising component <b>I_m</b>.', 2.4, [0, 3, 0.05, 'magnetising current I_m (A)'],
        'sin φ₀ = √(1 − 0.28²) = 0.96, so I_m = I₀ sin φ₀ = 2.5 × 0.96 = 2.4 A. The core-loss component I_c = I₀ cos φ₀ = 2.5 × 0.28 = 0.7 A is in phase with V₁; I_m lags V₁ by 90° and sets up the flux.', r3),
      chp('Open-circuit test', 'Trained test staff leave the HV winding open and apply rated <b>200 V</b> to the LV winding. The meters read <b>200 V</b>, <b>1.5 A</b> and <b>75 W</b>. What does the wattmeter\'s <b>75 W</b> measure?', ['Full-load copper loss', 'Core (iron) loss', 'Power delivered to a load', 'Total losses at full load'], 2,
        'With the secondary open only the small no-load current flows, so the copper loss I₀²R is negligible. Rated voltage gives the normal working flux, so the 75 W is the core loss (hysteresis and eddy currents), which stays about the same at every load.', r4),
      pic('Short-circuit test', 'Now the LV winding is short-circuited and a reduced voltage on the HV side is raised until rated current flows. The meters read <b>100 V</b>, <b>5 A</b> and <b>300 W</b>. Set the equivalent leakage reactance <b>X_eq</b>, referred to the HV side.', 16, [0, 30, 0.5, 'leakage reactance X_eq (Ω)'],
        'R_eq = P ÷ I² = 300 ÷ 5² = 12 Ω and Z_eq = V ÷ I = 100 ÷ 5 = 20 Ω, so X_eq = √(Z_eq² − R_eq²) = √(400 − 144) = 16 Ω. Only 5 % of rated voltage is needed, so the flux and the core loss are tiny and the 300 W is the full-load copper loss.', r5),
      pic('Maximum efficiency', 'The same <b>10 kVA</b> transformer has core loss <b>75 W</b> (O.C. test) and full-load copper loss <b>300 W</b> (S.C. test). At what load, in kVA, is its efficiency highest?', 5, [0, 10, 0.1, 'load for highest η (kVA)'],
        'Efficiency peaks when copper loss = core loss: x² × 300 = 75, so x = √(75 ÷ 300) = 0.5, which is 0.5 × 10 = 5 kVA. At power factor 0.8 that gives η = 4000 ÷ (4000 + 75 + 75) ≈ 96.4 %.', r6),
      chp('Voltage regulation', 'From the S.C. test, the full-load resistance drop is <b>3 %</b> and the leakage reactance drop is <b>4 %</b> of rated voltage. Estimate the regulation at full load and power factor <b>0.8 lagging</b>.', ['5.0 %', '0 %', '4.8 %', '7.0 %'], 3,
        'Regulation ≈ ε_r cos φ + ε_x sin φ = 3 × 0.8 + 4 × 0.6 = 2.4 + 2.4 = 4.8 %. 5.0 % is the impedance drop √(3² + 4²) on its own, 7.0 % ignores the power factor, and 0 % uses the minus sign meant for a leading load.', r7),
      chp('Polarity test', 'A technician links <b>H1</b> to <b>X1</b> of a <b>2000/200 V</b> transformer and applies <b>200 V</b> to the HV winding. The voltmeter across <b>H2</b> and <b>X2</b> reads <b>180 V</b>. What does this show?', ['Additive polarity', 'Subtractive polarity', 'A short between the windings', 'The turns ratio is 9 : 1'], 2,
        'The LV winding gives 200 ÷ 10 = 20 V. The voltmeter reads 200 − 20 = 180 V, so the two voltages oppose: subtractive polarity, with H1 and X1 at the same polarity at every instant. Additive polarity would read 200 + 20 = 220 V.', r8) ]);
})();
