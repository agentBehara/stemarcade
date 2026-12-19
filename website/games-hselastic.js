/* ================= HIGH SCHOOL · Grade 11 physics (syllabus topic H36) =================
   Wire & Water Lab: elasticity of solids and liquids (stress, strain, Young's modulus, bulk modulus) and
   surface tension (excess pressure in drops and bubbles, capillary rise). Six rounds (slider answer or
   four-way choice with a picture), placed in the Fluids section. Topic notes come from topics-hselastic.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS } = K2;
  const CH = 'High School Physics · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const WATER = '#9fd0f5', DEEP = '#3d86c6', STEEL = '#6b7280', WOOD = '#a5794b', RUB = '#c0392b';

  /* ---- shared drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  const txt = (ctx, s, x, y, col = INK, size = 18, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // four-way choice with a picture on top and the options in a 2 × 2 grid below
  const chp = (t, m, opts, k, why, draw) => ({ t, m, why, k, opts, ok:p => p.o === k, miss:() => T('Not yet'), ctl:{ o:{ value:0 } },
    ro:p => '<span class="k">' + T('Your pick') + ':</span> <b>' + (p.o ? 'ABCD'[p.o - 1] : '—') + '</b>',
    _d:(ctx, v, r, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, x = 70 + (i % 2) * 420, y = 334 + Math.floor(i / 2) * 84;
      ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, x, y, 400, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      fit(ctx, 'ABCD'[i] + '   ' + T(o), x + 24, y + 42, 360, { size:20, color:on ? '#fff' : INK }); }); } });
  // a wooden ceiling beam with hatching
  const beam = (ctx, x0, x1, y) => { ctx.fillStyle = WOOD; ctx.fillRect(x0, y - 22, x1 - x0, 22); ctx.strokeStyle = '#6e4f2e'; ctx.lineWidth = 2; ctx.strokeRect(x0, y - 22, x1 - x0, 22);
    for (let x = x0 + 8; x < x1; x += 18) line(ctx, x, y - 22, x + 10, y - 32, '#6e4f2e', 2); };
  // a slotted weight with a label
  const weight = (ctx, cx, y, w, h, s) => { ctx.fillStyle = '#4b5563'; U.rr(ctx, cx - w / 2, y, w, h, 6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, s, cx, y + h / 2 + 6, '#fff', 16, 'center'); };
  // a horizontal meter bar from a to b with ticks; marks the value v and a target
  const meter = (ctx, x0, x1, y, a, b, step, v, target, unit) => { const X = n => x0 + (x1 - x0) * (Math.min(b, Math.max(a, n)) - a) / (b - a);
    ctx.fillStyle = '#eef1f6'; U.rr(ctx, x0, y - 10, x1 - x0, 20, 10); ctx.fill(); ctx.fillStyle = ORG; U.rr(ctx, x0, y - 10, Math.max(0, X(v) - x0), 20, 10); ctx.fill();
    for (let n = a; n <= b + 1e-9; n += step) { line(ctx, X(n), y + 12, X(n), y + 20, SOFT, 2); txt(ctx, fmt(n), X(n), y + 38, SOFT, 13, 'center'); }
    line(ctx, X(target), y - 18, X(target), y + 18, GRN, 3); txt(ctx, '🎯', X(target), y - 22, GRN, 16, 'center'); txt(ctx, unit, x1 + 10, y + 6, SOFT, 14); };

  /* R1: a lift hanging from its steel cable; σ × A from the slider is compared with the weight */
  const lift = (ctx, v) => { const cx = 200;
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(110, 70, 180, 400); ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = 4; ctx.strokeRect(110, 70, 180, 400);
    const dz = 14 * Math.sin(now() * 0.7);   // lift moves down by dz, counterweight up by dz
    ctx.fillStyle = '#cfd6e2'; ctx.beginPath(); ctx.arc(cx, 92, 18, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx, 92, 4, 0, 7); ctx.fill();
    { const a = -dz / 18; [0, 1, 2].forEach(k => { const b = a + k * 2.094; line(ctx, cx + 5 * Math.cos(b), 92 + 5 * Math.sin(b), cx + 16 * Math.cos(b), 92 + 16 * Math.sin(b), STEEL, 2); }); }
    line(ctx, cx + 18, 92, cx + 18, 280 + dz, STEEL, 4); line(ctx, cx - 18, 92, cx - 18, 150 - dz, STEEL, 4); weight(ctx, cx - 18, 150 - dz, 26, 60, '');
    ctx.fillStyle = '#f2c14e'; U.rr(ctx, cx - 48, 280 + dz, 132, 130, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); line(ctx, cx + 18, 280 + dz, cx + 18, 410 + dz, '#c99a2e', 2);
    txt(ctx, '🧍🧍', cx + 18, 380 + dz, INK, 34, 'center'); U.arrow(ctx, cx + 18, 414 + dz, cx + 18, 466 + dz, RED, 4); txt(ctx, 'W = 20,000 N', cx + 30, 462, RED, 16);
    line(ctx, 96, 92, 96, 280, SOFT, 2); txt(ctx, 'L = 40 m', 90, 190, SOFT, 15, 'right');
    // cable cross-section close-up
    ctx.setLineDash([5, 5]); line(ctx, cx + 22, 200, 352, 200, SOFT, 2); ctx.setLineDash([]);
    ctx.fillStyle = '#cfd6e2'; ctx.beginPath(); ctx.arc(390, 200, 36, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 7; i++) { const a = i * Math.PI / 3, r = i ? 18 : 0; ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.arc(390 + r * Math.cos(a), 200 + r * Math.sin(a), 9, 0, 7); ctx.fill(); }
    txt(ctx, 'A = 4 cm²', 390, 262, STEEL, 17, 'center'); txt(ctx, 'ΔL = 10 mm', 440, 108, SOFT, 16);
    const F = v * 400, ok = Math.abs(F - 20000) < 1e-6;
    txt(ctx, 'σ = F ÷ A', 450, 160, VIO, 20); txt(ctx, 'σ × A = ' + fmt(F) + ' N', 450, 205, ORG, 20); txt(ctx, F < 20000 ? '< W' : F > 20000 ? '> W' : '', 450, 240, ORG, 20);
    meter(ctx, 370, 860, 360, 0, 100, 20, v, 50, 'MPa'); };

  /* R2: Searle-style set-up: a reference wire with a scale and the test wire with a pointer; the pointer drops by the slider value */
  const searle = (ctx, v) => { beam(ctx, 80, 340, 112); const xr = 140, xt = 250, top = 112, y0 = 300, px = 30; // 30 px per mm
    line(ctx, xr, top, xr, 380, STEEL, 2); line(ctx, xt, top, xt, y0 + v * px, STEEL, 2);
    // main scale on the reference wire, mm marks
    ctx.fillStyle = '#fffbe6'; ctx.fillRect(xr + 6, 280, 44, 190); ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.strokeRect(xr + 6, 280, 44, 190);
    for (let mm = 0; mm <= 5; mm++) { const y = y0 + mm * px; line(ctx, xr + 30, y, xr + 50, y, INK, 2); txt(ctx, String(mm), xr + 26, y + 5, INK, 13, 'right'); }
    for (let h = 0.5; h < 5; h += 1) line(ctx, xr + 40, y0 + h * px, xr + 50, y0 + h * px, SOFT, 1);
    txt(ctx, 'mm', xr + 28, 290, SOFT, 12, 'center');
    const yp = y0 + v * px; ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(xr + 52, yp); ctx.lineTo(xt - 2, yp - 8); ctx.lineTo(xt - 2, yp + 8); ctx.closePath(); ctx.fill();
    ctx.setLineDash([4, 4]); line(ctx, xt, y0, xt + 60, y0, SOFT, 1); ctx.setLineDash([]);
    { const b = 2 * Math.sin(now() * 5); weight(ctx, xt, yp + 10 + b, 70, 46, '20 kg'); line(ctx, xt, yp, xt, yp + 10 + b, STEEL, 2); }
    line(ctx, xt + 54, top, xt + 54, y0, SOFT, 2); txt(ctx, 'L = 2 m', xt + 60, 200, SOFT, 15);
    const Y = v > 0 ? 4 / v : Infinity, ok = Math.abs(v - 2) < 1e-6;
    txt(ctx, 'A = 1 mm² = 10⁻⁶ m²', 380, 120, INK, 18); txt(ctx, 'F = mg = 200 N', 380, 152, INK, 18); txt(ctx, 'Y = F L ÷ (A ΔL)', 380, 222, VIO, 20);
    txt(ctx, 'ΔL = ' + fmt(v) + ' mm  →  Y = ' + (isFinite(Y) ? fmt(Y) + ' × 10¹¹ Pa' : '∞'), 380, 264, ORG, 19);
    txt(ctx, '🎯 ' + T('steel') + ': Y = 2 × 10¹¹ Pa', 380, 304, SOFT, 17); };

  /* R3: the same load on a steel wire and on a rubber cord of the same size */
  const samples = ctx => { const B0 = 116; beam(ctx, 90, 540, B0); const L0 = 110, y0 = B0 + L0;
    ctx.setLineDash([6, 6]); line(ctx, 100, y0, 530, y0, SOFT, 2); ctx.setLineDash([]); txt(ctx, 'L', 96, B0 + L0 / 2, SOFT, 16, 'right');
    // steel: stretches about 0.0005 %
    const bs = 0.6 * Math.sin(now() * 9), br = 4 * Math.sin(now() * 2.2);
    line(ctx, 210, B0, 210, y0 + 1 + bs, STEEL, 3); weight(ctx, 210, y0 + 1 + bs, 60, 36, '10 N'); fit(ctx, T('steel'), 198, B0 + 50, 100, { align:'right', size:18, color:STEEL });
    // rubber: stretches a lot
    ctx.strokeStyle = RUB; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(420, B0); ctx.lineTo(420, y0 + 46 + br); ctx.stroke(); weight(ctx, 420, y0 + 46 + br, 60, 36, '10 N'); fit(ctx, T('rubber'), 406, B0 + 50, 100, { align:'right', size:18, color:RUB });
    U.arrow(ctx, 470, y0, 470, y0 + 44, RUB, 3);
    // stress–strain sketch
    const ox = 640, oy = 286, w = 260, h = 190; line(ctx, ox, oy, ox + w, oy, INK, 2); line(ctx, ox, oy, ox, oy - h, INK, 2);
    txt(ctx, T('strain'), ox + w, oy + 22, SOFT, 15, 'right'); txt(ctx, T('stress'), ox - 6, oy - h - 8, SOFT, 15);
    line(ctx, ox, oy, ox + 40, oy - 180, STEEL, 4); line(ctx, ox, oy, ox + 240, oy - 40, RUB, 4);
    fit(ctx, T('steel'), ox + 48, oy - 160, 110, { size:15, color:STEEL }); fit(ctx, T('rubber'), ox + 200, oy - 52, 110, { size:15, color:RUB, align:'center' }); };

  /* R4: a thick steel pressure chamber squeezes a 1000 cm³ sample of water; the slider sets how far the level drops */
  const chamber = (ctx, v) => { const x0 = 120, x1 = 400, top = 120, bot = 470, px = 12; // 12 px per cm³ near the top of the sample
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(x0 - 26, top - 10, x1 - x0 + 52, bot - top + 36); ctx.fillStyle = '#eef1f6'; ctx.fillRect(x0, top, x1 - x0, bot - top);
    ctx.fillStyle = '#d7dce4'; ctx.fillRect(x0 + 4, top + 4, x1 - x0 - 8, 22); line(ctx, (x0 + x1) / 2, 60, (x0 + x1) / 2, top + 4, STEEL, 12); U.arrow(ctx, (x0 + x1) / 2 + 40, 62, (x0 + x1) / 2 + 40, top - 14, RED, 4);
    // graduated sample flask
    const fx = 200, fw = 120, yTop = 170, lvl = yTop + v * px; ctx.fillStyle = WATER; ctx.fillRect(fx, lvl, fw, bot - 10 - lvl);
    ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.strokeRect(fx, yTop - 20, fw, bot - 10 - yTop + 20);
    for (let c = 0; c <= 20; c += 5) { const y = yTop + c * px; line(ctx, fx + fw - 26, y, fx + fw, y, INK, 2); txt(ctx, fmt(1000 - c), fx - 8, y + 5, INK, 13, 'right'); }
    for (let k = 0; k < 18; k++) { const x = fx + 12 + ((k * 47) % (fw - 40)) + 4 * Math.sin(now() * 3.1 + k * 2.3), y = lvl + 14 + ((k * 71) % Math.max(10, bot - 34 - lvl)) + 4 * Math.sin(now() * 2.6 + k * 1.7); ctx.fillStyle = 'rgba(31,94,150,.45)'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
    line(ctx, fx, lvl, fx + fw, lvl, BLU, 3); txt(ctx, 'cm³', fx + fw + 8, yTop + 5, SOFT, 13);
    // gauge
    const gx = 520, gy = 140, gr = 52; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 4; ctx.stroke();
    for (let p = 0; p <= 20; p += 5) { const a = Math.PI * (0.75 + 1.5 * p / 20); line(ctx, gx + Math.cos(a) * (gr - 10), gy + Math.sin(a) * (gr - 10), gx + Math.cos(a) * gr, gy + Math.sin(a) * gr, INK, 2); }
    const a = Math.PI * (0.75 + 1.5 * 10 / 20); line(ctx, gx, gy, gx + Math.cos(a) * (gr - 12), gy + Math.sin(a) * (gr - 12), RED, 3); txt(ctx, 'MPa', gx, gy + 34, SOFT, 12, 'center');
    line(ctx, x1 + 26, gy, gx - gr, gy, STEEL, 6);
    txt(ctx, 'P = 10⁷ Pa  (🌊 1 km)', 440, 236, INK, 18); txt(ctx, 'B = 2 × 10⁹ Pa', 440, 268, INK, 18); txt(ctx, 'ΔV ÷ V = P ÷ B', 440, 306, VIO, 20);
    const P = 2 * v, ok = Math.abs(v - 5) < 1e-6;
    txt(ctx, 'ΔV = ' + fmt(v) + ' cm³  →  P = B × ΔV ÷ V = ' + fmt(P) + ' MPa', 440, 352, ORG, 17);
    txt(ctx, '🎯 10 MPa', 440, 384, SOFT, 17); };

  /* R5: a liquid drop (one surface) beside a soap bubble (two surfaces), same radius */
  const dropBubble = ctx => { const cy = 190, r = 90;
    const g = ctx.createRadialGradient(220, cy - 30, 10, 240, cy, r); g.addColorStop(0, '#d6ecff'); g.addColorStop(1, DEEP); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(240, cy, r, 0, 7); ctx.fill();
    ctx.strokeStyle = '#1f5e96'; ctx.lineWidth = 3; ctx.stroke(); line(ctx, 240, cy, 240 + r, cy, '#fff', 2); txt(ctx, 'r = 2 cm', 252, cy - 8, '#fff', 15);
    fit(ctx, T('drop') + ': 1 ' + T('surface'), 240, cy + r + 34, 260, { align:'center', size:17, color:DEEP });
    ['#e67ec4', '#7bc6e8'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(560, cy, r - i * 7, 0, 7); ctx.stroke(); });
    { const ph = now() * 0.8; ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(560, cy, r - 3.5, ph, ph + 1.2); ctx.stroke(); ctx.strokeStyle = '#8fe0a8'; ctx.beginPath(); ctx.arc(560, cy, r - 3.5, ph + 3.1, ph + 4.0); ctx.stroke(); ctx.restore(); }
    { const a = -2.1 + 0.25 * Math.sin(now() * 0.9); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(560 + 54 * Math.cos(a), cy + 54 * Math.sin(a), 20, 9, a + Math.PI / 2, 0, 7); ctx.fill(); }
    line(ctx, 560, cy, 560 + r, cy, SOFT, 2); txt(ctx, 'r = 2 cm', 572, cy - 8, SOFT, 15);
    fit(ctx, T('soap bubble') + ': 2 ' + T('surfaces'), 560, cy + r + 34, 280, { align:'center', size:17, color:'#b0569a' });
    txt(ctx, 'T = 0.03 N/m', 740, 120, INK, 18); txt(ctx, 'ΔP = ?', 740, 160, VIO, 22); };

  /* R6: capillary tubes standing in a dish of water; the slider sets the rise in the 0.2 mm tube */
  const capillary = (ctx, v) => { const S = 420, px = 20; // water surface in the dish, 20 px per cm
    ctx.fillStyle = WATER; ctx.fillRect(140, S, 400, 60); ctx.strokeStyle = DEEP; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(132, S - 20); ctx.lineTo(140, S + 60); ctx.lineTo(540, S + 60); ctx.lineTo(548, S - 20); ctx.stroke();
    for (let k = 0; k < 4; k++) { const x = 150 + ((now() * 25 + k * 100) % 380); if (Math.abs(x - 200) > 18 && Math.abs(x - 320) > 14 && Math.abs(x - 450) > 10) { ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 9, S + 12); ctx.quadraticCurveTo(x, S + 7, x + 9, S + 12); ctx.stroke(); } }
    // a cm scale behind the tubes
    for (let c = 0; c <= 15; c++) { const y = S - c * px; line(ctx, 96, y, c % 5 ? 104 : 112, y, SOFT, c % 5 ? 1 : 2); if (c % 5 === 0) txt(ctx, c + ' cm', 90, y + 5, SOFT, 13, 'right'); }
    const tube = (x, w, h, label, col, mark) => { const yt = S - Math.max(0, Math.min(16, h)) * px; ctx.fillStyle = WATER; ctx.fillRect(x - w / 2, yt, w, S + 40 - yt);
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, S - 340 + 20, w, 360); ctx.fillStyle = DEEP; ctx.beginPath(); ctx.ellipse(x, yt, w / 2, 3, 0, 0, 7); ctx.fill();
      txt(ctx, label, x, S - 330, col, 15, 'center'); if (mark) txt(ctx, fmt(h) + ' cm', x + w / 2 + 6, yt + 5, ORG, 15); };
    tube(200, 26, 1.8, '0.8 mm', SOFT, true); tube(320, 18, 3.6, '0.4 mm', SOFT, true); tube(450, 10, v, '0.2 mm', ORG, true);
    txt(ctx, 'h = 2T cos θ ÷ (r ρ g)', 580, 240, VIO, 18); txt(ctx, 'T = 0.072 N/m', 580, 274, INK, 17); txt(ctx, 'θ = 0°   ρ = 1000 kg/m³', 580, 304, INK, 17);
    const ok = Math.abs(v - 7.2) < 1e-6; txt(ctx, '🎯 r = 0.2 mm', 580, 340, SOFT, 17); };

  /* ================= H36 · Elasticity and surface tension ================= */
  G('fluid')('H36', 'hselastic', '🧵', 'Wire & Water Lab', 'Elasticity & Surface Tension',
    'A force spread over an area gives a <b>stress σ = F/A</b>, and the fractional stretch is the <b>strain ΔL/L</b>. Below the elastic limit stress ∝ strain (Hooke\'s law), and the constant is <b>Young\'s modulus Y = (F L)/(A ΔL)</b>. A material with a larger Y is <b>more elastic</b> in physics: it needs a bigger stress for the same strain, so steel (2 × 10¹¹ Pa) is far more elastic than rubber. Pulled too hard, a wire passes its elastic limit and finally snaps at its <b>breaking stress</b>. Liquids resist squeezing: the <b>bulk modulus B = P ÷ (ΔV/V)</b>. A liquid surface acts like a stretched skin with <b>surface tension T</b>: a drop has an excess pressure <b>2T/r</b>, a soap bubble, with two surfaces, <b>4T/r</b>, and water climbs a thin tube to <b>h = 2T cos θ/(r ρ g)</b>.',
    'σ = F ÷ A      strain = ΔL ÷ L      Y = F L ÷ (A ΔL)      ΔV ÷ V = P ÷ B      ΔP = 2T ÷ r (drop), 4T ÷ r (bubble)      h = 2T cos θ ÷ (r ρ g)',
    'Change everything to SI units first: 1 cm² = 10⁻⁴ m², 1 mm² = 10⁻⁶ m², 1 mm = 10⁻³ m. A bigger Y means a stiffer material. A bubble has two surfaces, and a thinner tube lifts water higher.',
    'Dip the end of a thin drinking straw and a wide straw into a glass of coloured water. In which straw does the water climb higher?',
    [ pic('Lift cable', 'A lift and its passengers weigh <b>20,000 N</b> and hang from a steel cable of cross-section <b>4 cm²</b>. What stress does the cable carry?', 50, [0, 100, 5, 'stress (MPa)'],
        'σ = F ÷ A = 20,000 ÷ 0.0004 = 50,000,000 Pa = 50 MPa. The 40 m cable stretches 10 mm, so the strain is 0.01 ÷ 40 = 0.00025.', lift),
      pic('Stretch the wire', 'A steel wire <b>2 m</b> long with cross-section <b>1 mm²</b> holds a <b>20 kg</b> mass. Steel has Young\'s modulus <b>Y = 2 × 10¹¹ Pa</b>. How much does the wire stretch?', 2, [0, 5, 0.1, 'extension (mm)'],
        'F = mg = 20 × 10 = 200 N, so ΔL = F L ÷ (A Y) = (200 × 2) ÷ (10⁻⁶ × 2 × 10¹¹) = 400 ÷ 200,000 = 0.002 m = 2 mm.', searle),
      chp('Steel or rubber?', 'A steel wire and a rubber cord of the same length and thickness each hold a <b>10 N</b> weight. The rubber stretches far more. Which material is more elastic in physics?', ['Rubber: it stretches more', 'Steel: it has the larger Y', 'Both: both spring back', 'Neither: Y depends on length'], 2,
        'More elastic means a bigger stress is needed for the same strain, so a larger Y. Steel has Y = 2 × 10¹¹ Pa and rubber only about 10⁷ Pa, so steel is about 20,000 times stiffer.', samples),
      pic('Deep-sea squeeze', 'A pressure chamber copies the ocean <b>1 km</b> down, where the water pressure is <b>10⁷ Pa</b>. Inside is a <b>1000 cm³</b> sample of water with bulk modulus <b>B = 2 × 10⁹ Pa</b>. By how much does its volume shrink?', 5, [0, 20, 1, 'shrink (cm³)'],
        'ΔV ÷ V = P ÷ B = 10⁷ ÷ (2 × 10⁹) = 0.005, so ΔV = 0.005 × 1000 = 5 cm³. That is only 0.5%: water is very hard to squeeze.', chamber),
      chp('Drop or bubble', 'A drop of soap solution and a soap bubble both have radius <b>2 cm</b>. The surface tension is <b>0.03 N/m</b>. What is the excess pressure inside the <b>bubble</b>?', ['1.5 Pa', '3 Pa', '6 Pa', '12 Pa'], 3,
        'A bubble has an inside and an outside surface, so ΔP = 4T ÷ r = 4 × 0.03 ÷ 0.02 = 6 Pa. The drop has one surface: 2T ÷ r = 3 Pa.', dropBubble),
      pic('Capillary rise', 'A glass tube of radius <b>0.2 mm</b> stands in a dish of water (T = <b>0.072 N/m</b>, contact angle <b>0°</b>). How high does the water climb in the tube?', 7.2, [0, 15, 0.1, 'rise h (cm)'],
        'h = 2T cos θ ÷ (r ρ g) = (2 × 0.072 × 1) ÷ (0.0002 × 1000 × 10) = 0.144 ÷ 2 = 0.072 m = 7.2 cm. Half the radius gives twice the rise.', capillary) ]);
})();
