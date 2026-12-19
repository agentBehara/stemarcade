/* ================= HIGH SCHOOL · Physics: alternating current and LCR circuits (syllabus topic H23) =================
   Six rounds: rms from peak, inductive reactance, capacitive reactance, impedance and current,
   resonance (tune a radio to a station), power factor and average power.
   Canvas words go through TL(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Electricity';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- schematic symbols along the wire from (x1, y1) to (x2, y2) ---- */
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const BODY = {
    R: ctx => { ctx.beginPath(); ctx.moveTo(-30, 0); for (let i = 0; i < 6; i++) ctx.lineTo(-25 + i * 10, i % 2 ? 10 : -10); ctx.lineTo(30, 0); ctx.stroke(); return 30; },
    C: ctx => { line(ctx, -7, -22, -7, 22, INK, 4); line(ctx, 7, -22, 7, 22, INK, 4); return 7; },
    // variable capacitor: plates with a slanted arrow
    VC: ctx => { BODY.C(ctx); line(ctx, -24, 24, 22, -24, ORG, 3); ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(26, -28); ctx.lineTo(12, -22); ctx.lineTo(20, -12); ctx.closePath(); ctx.fill(); stroke(ctx); return 7; },
    L: ctx => { ctx.beginPath(); for (let i = 0; i < 4; i++) ctx.arc(-22.5 + i * 15, 0, 7.5, Math.PI, 0); ctx.stroke(); return 30; },
    // AC source: circle with one sine cycle inside
    AC: ctx => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill(); ctx.stroke(); ctx.save(); ctx.rotate(-Math.PI / 2); ctx.beginPath(); for (let t = -16; t <= 16; t++) ctx.lineTo(t, -9 * Math.sin(t / 16 * Math.PI)); ctx.stroke(); ctx.restore(); return 26; },
    A: ctx => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill(); ctx.stroke(); return 22; } };
  const comp = (ctx, kind, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(a); stroke(ctx);
    const s = BODY[kind](ctx); stroke(ctx); ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s, 0); ctx.lineTo(L / 2, 0); ctx.stroke(); ctx.restore(); };
  const wire = (ctx, pts) => { stroke(ctx); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const dash = (ctx, a, b, c, d, col) => { ctx.setLineDash([7, 6]); line(ctx, a, b, c, d, col, 2); ctx.setLineDash([]); };
  const arrow = (ctx, x1, y1, x2, y2, col, lw = 4) => { line(ctx, x1, y1, x2, y2, col, lw); const a = Math.atan2(y2 - y1, x2 - x1); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 14 * Math.cos(a - 0.4), y2 - 14 * Math.sin(a - 0.4)); ctx.lineTo(x2 - 14 * Math.cos(a + 0.4), y2 - 14 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.stroke(); };
  // horizontal meter bar with a moving needle
  const meter = (ctx, x0, y, W, max, v, ticks, unit, title, col) => { ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, W, 26, 13); ctx.fill(); const g = Math.max(0, Math.min(1, v / max));
    if (g > 0.02) { ctx.fillStyle = col; U.rr(ctx, x0, y, W * g, 26, 13); ctx.fill(); } ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x0, y, W, 26, 13); ctx.stroke();
    fit(ctx, T(title), x0, y - 10, W, { size:16, color:SOFT }); ticks.forEach(n => U.text(ctx, fmt(n) + ' ' + unit, x0 + W * n / max, y + 48, { align:'center', size:14, color:SOFT })); };

  /* ---- motion: the shared clock (stays 0 for reduced motion) ---- */
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  // charges in a closed loop of wire (corner points pts) drifting back and forth with the alternating current;
  // no dots are drawn inside the components (gaps: [x, y, radius]); slowed down so the eye can follow it
  const acFlow = (ctx, pts, gaps, amp = 12) => { const sh = amp * Math.sin(now() * 2 * Math.PI * 0.5), gap = 26; let acc = 0; ctx.fillStyle = '#3a64c8';
    for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) continue;
      for (let d = (((sh - acc) % gap) + gap) % gap; d < L; d += gap) { const x = x1 + (x2 - x1) * d / L, y = y1 + (y2 - y1) * d / L;
        if (gaps.some(([gx, gy, r]) => Math.hypot(x - gx, y - gy) < r)) continue; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill(); }
      acc += L; } };

  /* ---- round pictures ---- */
  // 1: mains voltage wave with the 311 V peak marked
  const mainsWave = ctx => { const ox = 70, oy = 300, W = 430, A = 150;
    line(ctx, ox, oy, ox + W + 10, oy, SOFT, 2); line(ctx, ox, oy + A + 30, ox, oy - A - 30, SOFT, 2); U.text(ctx, 'V', ox - 8, oy - A - 40, { size:20, color:SOFT }); fit(ctx, T('time'), ox + W / 8, oy + 28, 100, { align:'center', size:16, color:SOFT });
    stroke(ctx, BLU, 4); ctx.beginPath(); for (let x = 0; x <= W; x += 2) ctx.lineTo(ox + x, oy - A * Math.sin(x / W * 4 * Math.PI)); ctx.stroke();
    dash(ctx, ox, oy - A, ox + W, oy - A, RED); U.text(ctx, 'V₀ = 311 V', ox + 6, oy - A - 12, { size:18, color:RED }); dash(ctx, ox, oy + A, ox + W, oy + A, RED); U.text(ctx, '−311 V', ox + 6, oy + A + 24, { size:16, color:RED });
    const r = A / Math.SQRT2; dash(ctx, ox, oy - r, ox + W, oy - r, GRN); U.text(ctx, 'V_rms = ?', ox + W * 3 / 8, oy - r - 10, { align:'center', size:18, color:GRN });
    U.text(ctx, '50 Hz', ox + W - 60, oy - A - 40, { size:16, color:SOFT });
    const q = (now() / 4) % 1; dot(ctx, ox + q * W, oy - A * Math.sin(q * 4 * Math.PI), ORG, 7); };
  // 2: coil on 50 Hz mains, a reactance meter that follows the slider
  const coil = (ctx, v) => { const xl = 110, xr = 450, yt = 140, yb = 320;
    comp(ctx, 'AC', xl, yb, xl, yt); comp(ctx, 'L', xl, yt, xr, yt); wire(ctx, [[xr, yt], [xr, yb], [xl, yb]]); acFlow(ctx, [[xl, yt], [xr, yt], [xr, yb], [xl, yb]], [[xl, (yt + yb) / 2, 34], [(xl + xr) / 2, yt, 40]]);
    U.text(ctx, '50 Hz', xl - 92, (yt + yb) / 2 + 6, { size:18, color:BLU }); U.text(ctx, 'L = 0.5 H', (xl + xr) / 2, yt - 26, { align:'center', size:20, color:ORG });
    U.text(ctx, 'X_L = 2πfL', (xl + xr) / 2, yt + 70, { align:'center', size:20, color:INK }); U.text(ctx, 'π ≈ 3.14', (xl + xr) / 2, yt + 100, { align:'center', size:16, color:SOFT });
    // concept sketch: X_L rises in a straight line with f
    const gx = 520, gy = 330; line(ctx, gx, gy, gx + 140, gy, SOFT, 2); line(ctx, gx, gy, gx, gy - 140, SOFT, 2); line(ctx, gx, gy, gx + 130, gy - 120, ORG, 3);
    U.text(ctx, 'f', gx + 146, gy + 6, { size:16, color:SOFT }); U.text(ctx, 'X_L', gx - 10, gy - 150, { size:16, color:SOFT });
    meter(ctx, 80, 410, 560, 400, v, [0, 100, 200, 300, 400], 'Ω', 'inductive reactance', ORG); };
  // 3: capacitor on a 1 kHz supply, with a sketch of X_C against f
  const capCircuit = ctx => { const xl = 90, xr = 430, yt = 150, yb = 330;
    comp(ctx, 'AC', xl, yb, xl, yt); comp(ctx, 'C', xl, yt, xr, yt); wire(ctx, [[xr, yt], [xr, yb], [xl, yb]]); acFlow(ctx, [[xl, yt], [xr, yt], [xr, yb], [xl, yb]], [[xl, (yt + yb) / 2, 34], [(xl + xr) / 2, yt, 14]]);
    U.text(ctx, '1 kHz', xl - 34, (yt + yb) / 2 + 6, { align:'right', size:18, color:BLU }); U.text(ctx, 'C = 1 μF', (xl + xr) / 2, yt - 34, { align:'center', size:20, color:ORG });
    U.text(ctx, 'X_C = 1 ÷ (2πfC)', (xl + xr) / 2, yt + 80, { align:'center', size:20, color:INK });
    const gx = 120, gy = 480; line(ctx, gx, gy, gx + 300, gy, SOFT, 2); line(ctx, gx, gy, gx, gy - 110, SOFT, 2); stroke(ctx, ORG, 3); ctx.beginPath();
    for (let f = 0.12; f <= 1; f += 0.02) ctx.lineTo(gx + f * 290, gy - 12 / f); ctx.stroke(); U.text(ctx, 'f', gx + 306, gy + 6, { size:16, color:SOFT }); U.text(ctx, 'X_C', gx - 12, gy - 118, { size:16, color:SOFT }); };
  // series LCR circuit used in rounds 4 and 6
  const lcr = (ctx, x0, y0, I) => { const xl = x0, xr = x0 + 360, yt = y0, yb = y0 + 200;
    comp(ctx, 'AC', xl, yb, xl, yt); comp(ctx, 'R', xl, yt, xl + 120, yt); comp(ctx, 'L', xl + 120, yt, xl + 240, yt); comp(ctx, 'C', xl + 240, yt, xr, yt);
    comp(ctx, 'A', xr, yt, xr, yb); wire(ctx, [[xr, yb], [xl, yb]]);
    acFlow(ctx, [[xl, yt], [xr, yt], [xr, yb], [xl, yb]], [[xl, (yt + yb) / 2, 34], [xl + 60, yt, 36], [xl + 180, yt, 36], [xl + 300, yt, 14], [xr, (yt + yb) / 2, 30]]); U.text(ctx, 'A', xr, (yt + yb) / 2 + 8, { align:'center', size:22, color:INK });
    U.text(ctx, '220 V', xl - 90, (yt + yb) / 2 - 4, { size:18, color:BLU }); U.text(ctx, '50 Hz', xl - 90, (yt + yb) / 2 + 20, { size:16, color:SOFT });
    U.text(ctx, 'R = 66 Ω', xl + 60, yt - 28, { align:'center', size:17, color:INK }); U.text(ctx, 'X_L = 150 Ω', xl + 180, yt + 44, { align:'center', size:17, color:ORG }); U.text(ctx, 'X_C = 62 Ω', xl + 300, yt - 30, { align:'center', size:17, color:BLU });
    if (I != null) U.text(ctx, 'I = ' + fmt(I) + ' A', xr + 32, (yt + yb) / 2 + 8, { size:20, color:VIO }); };
  // 4: circuit plus impedance (phasor) triangle
  const imped = (ctx, v) => { lcr(ctx, 120, 130, v);
    const px = 160, py = 470, s = 1.4; panel(ctx, 60, 360, 620, 140);
    arrow(ctx, px, py, px + 66 * s * 1.6, py, INK); U.text(ctx, 'R = 66 Ω', px + 40, py + 0 - 10, { size:16, color:INK });
    arrow(ctx, px + 66 * s * 1.6, py, px + 66 * s * 1.6, py - 88 * s * 0.8, ORG); U.text(ctx, 'X_L − X_C', px + 66 * s * 1.6 + 12, py - 50, { size:16, color:ORG });
    arrow(ctx, px, py, px + 66 * s * 1.6, py - 88 * s * 0.8, VIO); U.text(ctx, 'Z = ?', px + 30, py - 60, { size:18, color:VIO });
    fit(ctx, T('impedance triangle'), 420, 400, 240, { size:18, color:VIO }); U.text(ctx, 'Z = √(R² + (X_L − X_C)²)', 420, 432, { size:16, color:INK }); U.text(ctx, 'I = V ÷ Z', 420, 462, { size:16, color:INK }); };
  // 5: radio tuner: antenna, coil and variable capacitor, plus a tuning dial that follows the slider
  const radio = (ctx, v) => { const xl = 140, xr = 380, yt = 175, yb = 315;
    line(ctx, xl, yt, xl, yt - 70, INK, 3); [0, 1, 2].forEach(i => line(ctx, xl - 18 + i * 18, yt - 90, xl, yt - 70, INK, 2)); fit(ctx, T('antenna'), xl + 16, yt - 66, 120, { size:15, color:SOFT });
    wire(ctx, [[xl, yt], [xr, yt]]); comp(ctx, 'L', xl, yt, xl, yb); comp(ctx, 'VC', xr, yt, xr, yb); wire(ctx, [[xl, yb], [xr, yb]]); dot(ctx, xl, yt, INK, 5);
    acFlow(ctx, [[xl, yt], [xr, yt], [xr, yb], [xl, yb]], [[xl, (yt + yb) / 2, 36], [xr, (yt + yb) / 2, 14]], 8);
    U.text(ctx, 'L = 250 μH', xl - 126, (yt + yb) / 2 + 6, { size:18, color:ORG }); U.text(ctx, 'C = 100 pF', xr + 34, (yt + yb) / 2 + 6, { size:18, color:BLU });
    U.text(ctx, 'f = 1 ÷ (2π√(LC))', 460, 150, { size:18, color:INK }); U.text(ctx, 'π² ≈ 10', 460, 180, { size:16, color:SOFT });
    // dial
    const x0 = 70, W = 580, y = 360, f0 = 500, f1 = 1700; ctx.fillStyle = '#3b2f5c'; U.rr(ctx, x0 - 20, y - 20, W + 40, 120, 18); ctx.fill();
    ctx.fillStyle = '#fff6d8'; U.rr(ctx, x0 - 6, y - 6, W + 12, 92, 10); ctx.fill();
    for (let f = f0; f <= f1; f += 50) { const x = x0 + (f - f0) / (f1 - f0) * W, big100 = f % 100 === 0; line(ctx, x, y + 2, x, y + (big100 ? 24 : 14), INK, big100 ? 2 : 1); if (f % 200 === 0) U.text(ctx, String(f), x, y + 46, { align:'center', size:14, color:INK }); }
    U.text(ctx, 'kHz', x0 + W - 4, y + 76, { align:'right', size:14, color:SOFT }); fit(ctx, T('tuning dial'), x0, y + 76, 200, { size:14, color:SOFT });
    const nx = x0 + (Math.max(f0, Math.min(f1, v)) - f0) / (f1 - f0) * W; line(ctx, nx, y - 4, nx, y + 82, RED, 4);
    U.text(ctx, '📻', 560, 320, { size:50 }); };
  // 6: voltage and current waves out of step by φ, and a power meter that follows the slider
  const power = (ctx, v) => { const ox = 70, oy = 230, W = 560, phi = Math.acos(0.6);
    line(ctx, ox, oy, ox + W + 10, oy, SOFT, 2); line(ctx, ox, oy - 110, ox, oy + 110, SOFT, 2); fit(ctx, T('time'), ox + W + 20, oy + 6, 54, { size:15, color:SOFT });
    const t0 = now() * Math.PI * 0.8, wave = (A, sh, col) => { stroke(ctx, col, 4); ctx.beginPath(); for (let x = 0; x <= W; x += 2) ctx.lineTo(ox + x, oy - A * Math.sin(x / W * 4 * Math.PI - sh - t0)); ctx.stroke(); };
    wave(95, 0, BLU); wave(60, phi, ORG);
    fit(ctx, T('voltage'), ox + 10, oy - 120, 120, { size:16, color:BLU }); fit(ctx, T('current'), ox + 150, oy - 120, 120, { size:16, color:ORG });
    U.text(ctx, 'cos φ = R ÷ Z', ox + 300, oy - 120, { size:16, color:INK });
    U.text(ctx, '220 V · 2 A · R = 66 Ω · Z = 110 Ω', ox + W / 2, 380, { align:'center', size:18, color:INK });
    meter(ctx, 80, 430, 560, 500, v, [0, 100, 200, 300, 400, 500], 'W', 'average power', GRN); };

  /* ================= H23 · Alternating current and LCR circuits ================= */
  G('elec')('H23', 'hslcr', '📻', 'Radio Tuner', 'Alternating Current & LCR Circuits',
    'An <b>alternating</b> voltage swings like a sine wave: v = V₀ sin(2πft). Its <b>rms value</b> V₀ ÷ √2 is the steady voltage that would heat a resistor equally. A coil opposes AC with <b>inductive reactance</b> X_L = 2πfL, which grows with frequency; a capacitor with <b>capacitive reactance</b> X_C = 1 ÷ (2πfC), which falls with frequency. In a series LCR circuit they combine into the <b>impedance</b> Z. When X_L = X_C the circuit is at <b>resonance</b>: Z = R and the current is largest, which is how a radio picks one station. Only the resistor uses up energy, so the average power carries a <b>power factor</b> cos φ = R ÷ Z.',
    'V_rms = V₀ ÷ √2      X_L = 2πfL      X_C = 1 ÷ (2πfC)      Z = √(R² + (X_L − X_C)²)      I = V ÷ Z      f₀ = 1 ÷ (2π√(LC))      P = V_rms I_rms cos φ,  cos φ = R ÷ Z',
    'Change μF, pF and μH to F and H before you put numbers in. Find X_L and X_C first, subtract them, then use the impedance triangle (R across, X_L − X_C up, Z along the slope).',
    'Turn the tuning knob of an old AM radio slowly: each station clicks in only at one point, where the coil and the tuning capacitor resonate at that station\'s frequency.',
    [ chp('Mains rms', 'Household mains swings between <b>+311 V</b> and <b>−311 V</b>. What is its <b>rms voltage</b>, the value written on the meter?', ['220 V', '311 V', '440 V', '155.5 V'], 1,
        'V_rms = V₀ ÷ √2 = 311 ÷ 1.414 ≈ 220 V. Multiplying by √2 instead gives 440 V, and halving the peak gives 155.5 V, which is the wrong average.', mainsWave),
      pic('Coil reactance', 'A coil of <b>0.5 H</b> is connected to <b>50 Hz</b> mains. What is its <b>inductive reactance</b>? (Use π ≈ 3.14.)', 157, [0, 400, 1, 'inductive reactance (Ω)'],
        'X_L = 2πfL = 2 × 3.14 × 50 × 0.5 = 157 Ω. Doubling the frequency would double X_L to 314 Ω.', coil),
      chp('Capacitor reactance', 'A <b>1 μF</b> capacitor is connected to a <b>1 kHz</b> supply. What is its <b>capacitive reactance</b>?', ['≈ 159 Ω', '≈ 0.0063 Ω', '1000 Ω', '≈ 0.16 Ω'], 1,
        'X_C = 1 ÷ (2πfC) = 1 ÷ (2 × 3.14 × 1000 × 0.000001) ≈ 159 Ω. Forgetting to divide gives 0.0063 Ω, and leaving out 2π gives 1000 Ω.', capCircuit),
      pic('Impedance and current', 'A series circuit on <b>220 V</b> has R = <b>66 Ω</b>, X_L = <b>150 Ω</b> and X_C = <b>62 Ω</b>. What <b>current</b> flows?', 2, [0, 5, 0.1, 'current (A)'],
        'X_L − X_C = 150 − 62 = 88 Ω, so Z = √(66² + 88²) = √12100 = 110 Ω. I = V ÷ Z = 220 ÷ 110 = 2 A.', imped),
      pic('Tune the radio', 'A radio\'s tuning circuit has a <b>250 μH</b> coil and a <b>100 pF</b> capacitor. Which <b>frequency</b> does it pick up? (Use π² ≈ 10.)', 1000, [500, 1700, 20, 'frequency (kHz)'],
        'LC = 0.00025 × 0.0000000001 = 2.5 × 10⁻¹⁴, so 4π²LC = 40 × 2.5 × 10⁻¹⁴ = 10⁻¹². f = 1 ÷ √(10⁻¹²) = 1000000 Hz = 1000 kHz. At this frequency X_L = X_C and the station comes in loudest.', radio),
      pic('Power factor', 'The circuit of round 4 (<b>220 V</b>, <b>2 A</b>, R = <b>66 Ω</b>, Z = <b>110 Ω</b>). What <b>average power</b> does it use?', 264, [0, 500, 2, 'average power (W)'],
        'cos φ = R ÷ Z = 66 ÷ 110 = 0.6, so P = V_rms I_rms cos φ = 220 × 2 × 0.6 = 264 W. The same as I²R = 2² × 66 = 264 W; 220 × 2 = 440 W would ignore the phase lag.', power) ]);
})();
