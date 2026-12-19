/* ================= HIGH SCHOOL · Real world · The hydrogen fuel cell (syllabus topic H123) =================
   An original cut-away of one PEM fuel cell: hydrogen flow channel, porous anode, membrane, porous cathode, air channel,
   end plates, an outside wire through a lamp, and a small pump that sends unused hydrogen back to the inlet.
   Eight rounds: what carries the charge across the membrane (choice), where the water forms (choice), electrons per H₂,
   current from the hydrogen used (I = n × 96 500), stack voltage of cells in series, stack power P = VI, efficiency,
   and why the unused hydrogen is recirculated (choice). The two concept rounds come first and show a plain picture
   (no ions crossing, no water drops), so no round's picture gives away their answers; from round 3 on the full motion
   runs: H₂ entering, H⁺ crossing, e⁻ round the wire, O₂ entering, water leaving. Placed in Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · The Hydrogen Fuel Cell';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', PLATE = '#a9afbf', PIPE = '#7d8fae', H2C = '#4f8fe0', O2C = '#e0705a', ION = '#e8902a', ELC = '#2f6fd6', WAT = '#3f9bd6';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  // a translated word on the canvas, shrunk until it fits maxW
  const lab = (ctx, key, x, y, align = 'center', maxW = 110, col = '#4a4f63', size = 15) => { const s = T(key); txt(ctx, s, x, y, col, fitSize(ctx, s, maxW, size, 10), align); };
  const pipe = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const flow = (ctx, pts, col, lw, speed) => { ctx.save(); ctx.setLineDash([7, 8]); ctx.lineDashOffset = -now() * speed; pipe(ctx, pts, col, lw); ctx.restore(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // polyline measured once: point at a fraction of its length
  const route = pts => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    return f => { let d = clamp(f, 0, 1) * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const q = seg[i] ? Math.min(1, d / seg[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; } d -= seg[i]; } }; };
  const mol = (ctx, x, y, col, a = 0) => { const dx = 3.6 * Math.cos(a), dy = 3.6 * Math.sin(a); circ(ctx, x - dx, y - dy, 4.4, col); circ(ctx, x + dx, y + dy, 4.4, col); };

  /* ---- the cell, cut open and seen from the side ----
     end plate 95–110 | hydrogen channel 110–160 | anode 160–208 | membrane 210–250 | cathode 252–300 | air channel 300–350 | end plate 350–365
     cell from y 200 to 420; the wire runs over the top through the lamp at (230, 140). */
  const Y0 = 200, Y1 = 420;
  const PORES = []; for (let i = 0; i < 44; i++) PORES.push([fr(Math.sin(i * 12.9898) * 43758.5453), fr(Math.sin(i * 78.233) * 12543.123)]);
  const WIRE = route([[184, 330], [184, 140], [276, 140], [276, 330]]);
  const LOOP = [[110, 405], [40, 405], [40, 215]];
  const OUT = route([[322, 300], [322, 405], [505, 405]]);
  // o.full: show the reactions (H⁺ crossing, e⁻ in the wire, water drops); o.esp: electron speed; o.glow: lamp brightness 0…1; o.hi: frame round a part
  const cell = (ctx, o = {}) => { const t = now(), full = !!o.full, glow = o.glow != null ? o.glow : 0.7;
    // hydrogen supply from the left, joined by the recirculation loop; the pump turns
    pipe(ctx, [[18, 215], [110, 215]], PIPE, 9); flow(ctx, [[18, 215], [110, 215]], '#dce9fb', 3, 22);
    pipe(ctx, LOOP, PIPE, 7); flow(ctx, LOOP, '#dce9fb', 2.5, 16);
    circ(ctx, 40, 320, 16, '#e8ebf3', DARK, 2.5); for (let k = 0; k < 4; k++) { const a = t * 3 + k * TAU / 4; line(ctx, 40, 320, 40 + 12 * Math.cos(a), 320 + 12 * Math.sin(a), DARK, 2.5); } circ(ctx, 40, 320, 3.5, DARK);
    // air in at the top right, exhaust out at the bottom right
    pipe(ctx, [[505, 215], [365, 215]], PIPE, 9); flow(ctx, [[505, 215], [365, 215]], '#fde3dc', 3, 22);
    pipe(ctx, [[365, 405], [505, 405]], PIPE, 9); flow(ctx, [[365, 405], [505, 405]], '#eef2f8', 3, 22);
    // end plates and the two gas channels
    ctx.fillStyle = PLATE; ctx.fillRect(95, Y0, 15, Y1 - Y0); ctx.fillRect(350, Y0, 15, Y1 - Y0);
    ctx.fillStyle = '#e3effc'; ctx.fillRect(110, Y0, 50, Y1 - Y0); ctx.fillStyle = '#fdeeea'; ctx.fillRect(300, Y0, 50, Y1 - Y0);
    // porous electrodes with seeded pores
    [[160, '#7c8191'], [252, '#7c8191']].forEach(([x, c]) => { ctx.fillStyle = c; ctx.fillRect(x, Y0, 48, Y1 - Y0); PORES.forEach(([u, w]) => circ(ctx, x + 4 + u * 40, Y0 + 6 + w * (Y1 - Y0 - 12), 2.2, '#a4a9b8')); });
    // thin catalyst layers and the membrane between them
    ctx.fillStyle = '#2d3140'; ctx.fillRect(207, Y0, 3, Y1 - Y0); ctx.fillRect(250, Y0, 3, Y1 - Y0);
    ctx.fillStyle = '#f2e3ad'; ctx.fillRect(210, Y0, 40, Y1 - Y0);
    ctx.strokeStyle = 'rgba(176,150,80,.45)'; ctx.lineWidth = 1.5; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let y = Y0; y <= Y1; y += 10) { const x = 220 + k * 10 + 2 * Math.sin(y * 0.09 + k); y === Y0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(95, Y0, 270, Y1 - Y0);
    // hydrogen molecules flow down their channel, oxygen molecules down theirs (fixed demo speed)
    for (let k = 0; k < 6; k++) { const f = fr(k / 6 + t / 5); mol(ctx, 135 + 8 * Math.sin(k * 2.1 + f * 6), Y0 + 14 + f * (Y1 - Y0 - 28), H2C, 0.6 * Math.sin(k + f * 5)); }
    for (let k = 0; k < 6; k++) { const f = fr(k / 6 + 0.08 + t / 5); mol(ctx, 325 + 8 * Math.sin(k * 1.7 + f * 6), Y0 + 14 + f * (Y1 - Y0 - 28), O2C, 0.6 * Math.cos(k + f * 5)); }
    if (full) {
      // H⁺ ions leave the anode catalyst and cross the membrane to the cathode
      for (let k = 0; k < 7; k++) { const f = fr(k * 0.41 + t / 3.2), x = 166 + f * 128, y = Y0 + 24 + k * 29 + 4 * Math.sin(f * 7 + k);
        ctx.save(); ctx.globalAlpha = Math.min(1, Math.sin(Math.PI * f) * 2.2); circ(ctx, x, y, 5.5, ION); line(ctx, x - 3, y, x + 3, y, '#fff', 1.6); line(ctx, x, y - 3, x, y + 3, '#fff', 1.6); ctx.restore(); }
      // water drops form at the cathode and leave with the air
      for (let k = 0; k < 5; k++) { const p = OUT(fr(k / 5 + t / 6)); ctx.fillStyle = WAT; ctx.beginPath(); ctx.arc(p[0], p[1] + 1, 4.2, 0, Math.PI); ctx.lineTo(p[0], p[1] - 7); ctx.closePath(); ctx.fill(); }
    }
    // the outside circuit: anode (−) up, through the lamp, down to the cathode (+)
    pipe(ctx, [[184, Y0], [184, 140], [276, 140], [276, Y0]], '#3a3f50', 4);
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(178, Y0 - 6, 12, 8); ctx.fillRect(270, Y0 - 6, 12, 8);
    txt(ctx, '−', 166, 190, INK, 22, 'center'); txt(ctx, '+', 294, 190, INK, 22, 'center');
    if (full) { const sp = o.esp != null ? o.esp : 0.12; for (let k = 0; k < 12; k++) { const p = WIRE(fr(k / 12 + t * sp)); circ(ctx, p[0], p[1], 3.6, ELC); } }
    ctx.fillStyle = 'rgba(255,214,90,' + (0.12 + 0.5 * glow).toFixed(2) + ')'; circ(ctx, 230, 140, 17 + 14 * glow, ctx.fillStyle);
    circ(ctx, 230, 140, 15, '#fff8dc', INK, 2.5); line(ctx, 220, 130, 240, 150, INK, 2); line(ctx, 240, 130, 220, 150, INK, 2);
    // part labels
    lab(ctx, 'lamp', 266, 127, 'left', 90);
    lab(ctx, 'hydrogen in', 14, 199, 'left', 135); lab(ctx, 'air in', 372, 203, 'left', 130);
    lab(ctx, full ? 'air and water out' : 'air out', 372, 432, 'left', 140);
    line(ctx, 40, 338, 40, 446, '#8a8fa8', 1.5); lab(ctx, 'pump', 40, 464, 'center', 76);
    lab(ctx, 'anode', 184, 446, 'center', 92); lab(ctx, 'cathode', 276, 446, 'center', 92);
    line(ctx, 230, Y1, 230, 464, '#8a8fa8', 1.5); lab(ctx, 'membrane', 230, 482, 'center', 150);
    if (o.hi) { const [x, y, w, h] = o.hi; ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; U.rr(ctx, x, y, w, h, 12); ctx.stroke(); ctx.restore(); } };

  /* ---- slider rounds: given data under the badge, and a plain panel that follows the slider ---- */
  const data = (ctx, list) => list.forEach((s, i) => txt(ctx, s, 532, 232 + i * 32, VIO, 19));
  const dial = (ctx, x, y, R, v, max, marks, unit) => { const a0 = Math.PI * 1.1, a1 = Math.PI * 1.9, A = u => a0 + (a1 - a0) * clamp(u / max, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - R - 18, y - R - 14, 2 * R + 36, R + 58, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y + 20, R, a0, a1); ctx.stroke();
    marks.forEach(m => { const a = A(m); line(ctx, x + (R - 8) * Math.cos(a), y + 20 + (R - 8) * Math.sin(a), x + R * Math.cos(a), y + 20 + R * Math.sin(a), DARK, 2);
      txt(ctx, String(m), x + (R + 4) * Math.cos(a), y + 20 + (R + 4) * Math.sin(a) - 4, SOFT, 13, 'center'); });
    const a = A(v); line(ctx, x, y + 20, x + (R - 12) * Math.cos(a), y + 20 + (R - 12) * Math.sin(a), RED, 3); circ(ctx, x, y + 20, 5, DARK); txt(ctx, unit, x, y + 40, SOFT, 16, 'center'); };

  // R3: ten empty places; the slider fills them with moles of electrons
  const r3 = (ctx, v) => { cell(ctx, { full:true }); data(ctx, ['H₂ → 2H⁺ + 2e⁻', 'n(H₂) = 2 mol']); const n = clamp(Math.round(v), 0, 10), t = now();
    for (let i = 0; i < 10; i++) { const x = 580 + (i % 5) * 78, y = 372 + Math.floor(i / 5) * 78;
      if (i < n) { const b = 3 * Math.sin(t * 2 + i * 0.9); circ(ctx, x, y + b, 24, ELC); txt(ctx, 'e⁻', x, y + b + 7, '#fff', 19, 'center'); }
      else { ctx.save(); ctx.setLineDash([4, 4]); circ(ctx, x, y, 24, null, '#b3b8c8', 2); ctx.restore(); } }
    txt(ctx, 'mol', 916, 500, SOFT, 15, 'right'); };
  // R4: an ammeter follows the slider, and the electrons in the wire run faster for a bigger current
  const r4 = (ctx, v) => { cell(ctx, { full:true, esp:0.03 + clamp(v, 0, 400) / 1600 }); data(ctx, ['H₂: 0.001 mol/s', 'F = 96 500 C/mol']); dial(ctx, 735, 410, 80, v, 400, [0, 100, 200, 300, 400], 'A'); };
  // R5: a short stack of cells (drawn, not counted) and a voltmeter that follows the slider
  const r5 = (ctx, v) => { cell(ctx, { full:true }); data(ctx, ['V_cell = 0.7 V', 'N = 100']);
    for (let i = 0; i < 16; i++) { const x = 548 + i * 9; ctx.fillStyle = i % 2 ? '#7c8191' : '#f2e3ad'; ctx.fillRect(x, 352, 8, 120); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(546, 350, 148, 124); ctx.fillStyle = PLATE; ctx.fillRect(538, 344, 8, 136); ctx.fillRect(694, 344, 8, 136);
    flow(ctx, [[548, 340], [690, 340]], H2C, 3, 18); flow(ctx, [[690, 484], [548, 484]], O2C, 3, 18);
    dial(ctx, 830, 400, 70, v, 150, [0, 50, 100, 150], 'V'); };
  // R6: a power bar follows the slider, and the lamp glows brighter for more power
  const r6 = (ctx, v) => { const f = clamp(v / 30, 0, 1); cell(ctx, { full:true, glow:0.15 + 0.85 * f }); data(ctx, ['V = 70 V', 'I = 200 A']);
    const x0 = 560, x1 = 900, y = 400; ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 40, 10); ctx.fill();
    if (f > 0.004) { ctx.fillStyle = 'rgba(123,92,255,.5)'; U.rr(ctx, x0, y, Math.max(12, (x1 - x0) * f), 40, 10); ctx.fill(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; U.rr(ctx, x0, y, x1 - x0, 40, 10); ctx.stroke();
    [0, 10, 20, 30].forEach(m => { const x = x0 + (x1 - x0) * m / 30; line(ctx, x, y + 40, x, y + 50, DARK, 2); txt(ctx, String(m), x, y + 68, SOFT, 14, 'center'); }); txt(ctx, 'kW', x1, y - 10, SOFT, 16, 'right'); };
  // R7: an energy-flow band: hydrogen energy in, split into electricity (slider share) and heat (the rest); dots flow along both
  const r7 = (ctx, v) => { cell(ctx, { full:true }); data(ctx, ['P_in = 28 kW', 'P_out = 14 kW']); const f = clamp(v / 100, 0, 1), t = now();
    const xa = 540, xb = 640, xe = 900, top = 330, Hh = 96, he = Hh * f, hh = Hh - he;
    ctx.fillStyle = 'rgba(79,143,224,.28)'; ctx.fillRect(xa, top, xb - xa, Hh);
    if (he > 0.5) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.beginPath(); ctx.moveTo(xb, top); ctx.lineTo(xe - 16, top); ctx.lineTo(xe, top + he / 2); ctx.lineTo(xe - 16, top + he); ctx.lineTo(xb, top + he); ctx.closePath(); ctx.fill(); }
    if (hh > 0.5) { ctx.fillStyle = 'rgba(232,144,42,.35)'; ctx.beginPath(); ctx.moveTo(xb, top + he); ctx.bezierCurveTo(xb + 70, top + he, xb + 70 + hh, top + he + 10, xb + 70 + hh, 490);
      ctx.lineTo(xb + 70 + hh / 2, 504); ctx.lineTo(xb + 70, 490); ctx.bezierCurveTo(xb + 70, top + Hh + 10, xb + 60, top + Hh, xb, top + Hh); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(xa, top, xb - xa, Hh);
    for (let k = 0; k < 5; k++) { const p = fr(k / 5 + t / 4); circ(ctx, xa + 6 + p * (xb - xa - 12), top + Hh * (0.2 + 0.6 * fr(k * 0.618)), 3.5, H2C); }
    if (he > 6) for (let k = 0; k < 6; k++) { const p = fr(k / 6 + t / 4); circ(ctx, xb + p * (xe - xb - 24), top + he * (0.25 + 0.5 * fr(k * 0.618)), 3.5, VIO); }
    if (hh > 6) for (let k = 0; k < 4; k++) { const p = fr(k / 4 + t / 4), yy = top + Hh + 8 + p * (480 - top - Hh); circ(ctx, xb + 70 + hh * (0.25 + 0.5 * fr(k * 0.618)), yy, 3.5, ORG); }
    lab(ctx, 'electricity', xe, top - 8, 'right', 200, VIO); lab(ctx, 'heat', xb + 80 + hh, 470, 'left', 150, ORG); };
  const r1 = ctx => cell(ctx, { hi:[200, 190, 60, 240] });
  const r2 = ctx => cell(ctx);
  const r8 = ctx => cell(ctx, { full:true, hi:[10, 207, 82, 218] });

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H123 · The hydrogen fuel cell ================= */
  G('w-energy')('H123', 'hsfuelcell', '🔋', 'Hydrogen Fuel Cell', 'Hydrogen Fuel Cell: H₂ → 2H⁺ + 2e⁻, I = n × 96 500, P = V × I',
    'A <b>PEM fuel cell</b> turns hydrogen and oxygen straight into electricity, and its only product is water. At the <b>anode</b> a catalyst splits each hydrogen molecule: <b>H₂ → 2H⁺ + 2e⁻</b>. The thin <b>proton exchange membrane</b> lets only the H⁺ ions through, so the electrons must go round the <b>outside circuit</b>, through the load: that flow is the current. At the <b>cathode</b> the ions, the electrons and oxygen from the air meet and form water: O₂ + 4H⁺ + 4e⁻ → 2H₂O. One mole of electrons carries <b>96 500 C</b>, so the current is <b>I = (moles of electrons per second) × 96 500</b>. One cell gives only about 0.7 V under load, so many cells are stacked <b>in series</b> and their voltages add. The power is <b>P = V × I</b>, and the efficiency is electric power ÷ hydrogen energy; the rest becomes heat. Hydrogen that passes through without reacting is pumped back to the inlet, so no fuel is wasted.',
    'H₂ → 2H⁺ + 2e⁻      O₂ + 4H⁺ + 4e⁻ → 2H₂O      I = (mol e⁻ per s) × 96 500      V_stack = N × V_cell      P = V × I      η = P_out ÷ P_in',
    'Count the electrons first: each H₂ gives 2. Current is charge per second, and 1 mol of electrons carries 96 500 C. Cells in series add their voltages.',
    'Ask a teacher to show the electrolysis of water with a little baking soda: bubbles of hydrogen appear at one electrode and oxygen at the other, the fuel cell reaction run backwards. Look up a hydrogen bus or train and find the power of its fuel cell stack in kW.',
    [ chp('Across the membrane', 'Hydrogen reacts at the <b>anode</b> and oxygen at the <b>cathode</b>, with a thin plastic <b>membrane</b> between them. Which particles carry the electric charge through the membrane?',
        ['Electrons, taking a short cut', 'Hydrogen molecules (H₂)', 'Hydrogen ions (H⁺, protons)', 'Water molecules (H₂O)'], 3,
        'At the anode H₂ → 2H⁺ + 2e⁻. The membrane lets only the H⁺ ions (protons) through and blocks the electrons, so they must go round the outside wire through the lamp: that flow is the useful current. H₂ and H₂O carry no charge.', r1),
      chp('Where water forms', 'The cell\'s only product is <b>water</b>. Where in the cell does the water form?',
        ['At the anode, where H₂ comes in', 'At the cathode, with the oxygen', 'Inside the membrane, half-way', 'In the hydrogen recirculation loop'], 2,
        'H⁺ ions arrive through the membrane and electrons arrive through the wire at the cathode, where they meet oxygen: O₂ + 4H⁺ + 4e⁻ → 2H₂O. The water leaves with the air from the cathode side.', r2),
      pic('Electrons per H₂', 'At the anode each hydrogen molecule splits: <b>H₂ → 2H⁺ + 2e⁻</b>. How many moles of electrons does <b>2 mol</b> of H₂ release?', 4, [0, 10, 1, 'electrons (mol)'],
        'Each H₂ gives 2 electrons, so 1 mol of H₂ gives 2 mol of e⁻, and 2 mol of H₂ gives 2 × 2 = 4 mol of e⁻.', r3),
      pic('Current from hydrogen', 'One cell uses <b>0.001 mol</b> of H₂ every second, and each H₂ gives <b>2 electrons</b>. One mole of electrons carries <b>96 500 C</b>. What current does the cell give, in amperes?', 193, [0, 400, 1, 'cell current (A)'],
        'Electrons per second = 0.001 × 2 = 0.002 mol/s. Current = charge per second = 0.002 × 96 500 = 193 C/s = 193 A.', r4),
      pic('Stack voltage', 'Under load each cell gives about <b>0.7 V</b>. A stack has <b>100 cells</b> connected in series. Set the voltage of the whole stack.', 70, [0, 150, 1, 'stack voltage (V)'],
        'In series the cell voltages add: 100 × 0.7 V = 70 V. One cell alone is far too weak to drive a motor, so cells are stacked.', r5),
      pic('Stack power', 'The stack gives <b>70 V</b> while a current of <b>200 A</b> flows through the load. Set its electric power in kW.', 14, [0, 30, 0.5, 'stack power (kW)'],
        'P = V × I = 70 × 200 = 14 000 W = 14 kW.', r6),
      pic('Efficiency', 'The hydrogen used each second holds <b>28 kW</b> of chemical energy, and the stack delivers <b>14 kW</b> of electric power. Set its efficiency in %.', 50, [0, 100, 1, 'stack efficiency (%)'],
        'η = P_out ÷ P_in = 14 ÷ 28 = 0.50 = 50 %. The other 28 − 14 = 14 kW becomes heat, which the cooling system carries away (or uses to warm a building).', r7),
      chp('Send it round again', 'Not all the hydrogen reacts on one pass through the anode. A small <b>pump</b> sends the hydrogen that comes out back to the inlet. Why?',
        ['To cool the stack with cold gas', 'Each H₂ must pass twice to split', 'To turn it into oxygen for the cathode', 'It is unused fuel; none is wasted'], 4,
        'The hydrogen that leaves the anode has not reacted, so it is still fuel. The pump mixes it with fresh hydrogen at the inlet, so nearly all of it reacts in the end instead of being thrown away.', r8) ]);
})();
