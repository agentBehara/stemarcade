/* ================= HIGH SCHOOL · Chemistry: solutions and colligative properties (syllabus topic H30) =================
   Six rounds in an antifreeze lab: molality, Raoult's law (relative lowering of vapour pressure), boiling-point elevation,
   freezing-point depression in a car radiator, osmotic pressure of a glucose drip and the van 't Hoff factor.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Solutions';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const WATER = 'rgba(120,180,240,.45)', SYRUP = 'rgba(226,160,60,.5)', DRIP = 'rgba(235,150,170,.45)';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const fr = t => { const s = Math.sin(t * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
  const beaker = (ctx, x, y, w, h, fillTop, col) => { ctx.fillStyle = col; ctx.fillRect(x, fillTop, w, y + h - fillTop);
    ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 6, y); ctx.stroke(); };
  // n particles scattered (always in the same places) inside a box; jig makes them jiggle
  const dots = (ctx, x, y, w, h, n, col, R = 5, seed = 1, jig = 0) => { const t = now() / 0.3;
    for (let i = 0; i < n; i++) dot(ctx, x + R + (w - 2 * R) * fr(i + seed * 101) + jig * Math.sin(t + i * 1.7), y + R + (h - 2 * R) * fr(i + seed * 101 + 0.5) + jig * Math.cos(t * 1.3 + i), col, R); };
  // a thermometer: tube from y0 down to the bulb at y1, scale lo..hi, reading t (null shows "?")
  const thermo = (ctx, x, y0, y1, lo, hi, t, ticks) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 10, y0 - 8, 20, y1 - y0 + 8, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x, y1 + 8, 17, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
    const yy = s => y1 - 14 - (y1 - y0 - 24) * clamp((s - lo) / (hi - lo)), top = t == null ? (y0 + y1) / 2 : yy(t);
    ctx.fillStyle = RED; ctx.fillRect(x - 4, top, 8, y1 + 4 - top);
    (ticks || []).forEach(s => { line(ctx, x + 10, yy(s), x + 20, yy(s), SOFT, 2); U.text(ctx, String(s).replace('-', '−'), x + 24, yy(s) + 5, { size:13, color:SOFT }); }); };
  // a dial gauge over lo..hi with a digital reading (v = null shows "?")
  const gauge = (ctx, cx, cy, R, lo, hi, v, unit, ticks) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    const ang = s => Math.PI * (0.75 + 1.5 * clamp((s - lo) / (hi - lo)));
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R - 10, ang(lo), ang(hi)); ctx.stroke();
    ticks.forEach(s => { const a = ang(s); line(ctx, cx + (R - 10) * Math.cos(a), cy + (R - 10) * Math.sin(a), cx + (R - 18) * Math.cos(a), cy + (R - 18) * Math.sin(a), SOFT, 2);
      if (s === lo || s === hi) U.text(ctx, String(s), cx + (R + 4) * Math.cos(a), cy + (R + 4) * Math.sin(a) + 6, { align:s === lo ? 'right' : 'left', size:12, color:SOFT }); });
    const a = ang(v == null ? lo : v); line(ctx, cx, cy, cx + (R - 14) * Math.cos(a), cy + (R - 14) * Math.sin(a), RED, 3); dot(ctx, cx, cy, INK, 4);
    ctx.fillStyle = '#1f2a1f'; U.rr(ctx, cx - 46, cy + R + 4, 92, 26, 5); ctx.fill(); U.text(ctx, v == null ? '?' : fmt(v) + ' ' + unit, cx, cy + R + 23, { align:'center', size:15, color:'#7dff9a' }); };
  const info = (ctx, lines, y0 = 236) => lines.forEach(([s, c, z], i) => U.text(ctx, s, 520, y0 + i * 36, { size:z || 19, color:c || INK }));
  // a hot plate with a glowing top
  const hotplate = (ctx, x, y, w) => { ctx.fillStyle = '#5b6378'; U.rr(ctx, x, y, w, 34, 8); ctx.fill(); ctx.fillStyle = '#ff7a3c'; ctx.fillRect(x + 14, y + 2, w - 28, 6);
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(x + w - 24, y + 20, 6, 0, 7); ctx.fill(); };
  const bubbles = (ctx, x, y, w, h, n) => { const t = now() / 0.9; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    for (let i = 0; i < n; i++) { const f = (t + fr(i)) % 1; ctx.beginPath(); ctx.arc(x + 10 + (w - 20) * fr(i + 3), y + h - f * h, 3 + 3 * f, 0, 7); ctx.stroke(); } };

  // round 1: a beaker of water on a balance, a dish of glucose; more particles for a larger molality
  const r1 = (ctx, v) => { beaker(ctx, 60, 250, 260, 196, 290, WATER); dots(ctx, 64, 296, 252, 146, Math.round(clamp(v, 0, 2) * 25), ORG, 6, 1, 2);
    ctx.fillStyle = '#3d4456'; U.rr(ctx, 40, 450, 300, 44, 8); ctx.fill(); ctx.fillStyle = '#1f2a1f'; U.rr(ctx, 130, 458, 120, 28, 5); ctx.fill();
    U.text(ctx, '250 g', 190, 479, { align:'center', size:18, color:'#7dff9a' }); U.text(ctx, T('water'), 190, 512, { align:'center', size:15, color:SOFT });
    ctx.fillStyle = '#e9e4d6'; ctx.beginPath(); ctx.ellipse(420, 236, 52, 14, 0, 0, 7); ctx.fill(); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff6e8'; ctx.beginPath(); ctx.moveTo(384, 232); ctx.quadraticCurveTo(420, 190, 456, 232); ctx.fill(); ctx.strokeStyle = '#d8c7a6'; ctx.stroke();
    U.text(ctx, '18 g', 420, 280, { align:'center', size:18, color:INK }); U.text(ctx, T('glucose'), 420, 302, { align:'center', size:15, color:SOFT });
    U.arrow(ctx, 380, 210, 300, 236, ORG, 3);
    if (now() > 0) for (let k = 0; k < 4; k++) { const u = (now() * 0.4 + k / 4) % 1, a = Math.min(1, u * 6, (1 - u) * 6), x = u < 0.6 ? 372 - 72 * u / 0.6 : 300 - 6 * (u - 0.6), y = u < 0.6 ? 200 + 26 * u / 0.6 : 226 + 160 * ((u - 0.6) / 0.4) ** 2;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#c9b07a'; ctx.lineWidth = 1.5; ctx.fillRect(x - 4, y - 4, 8, 8); ctx.strokeRect(x - 4, y - 4, 8, 8); ctx.restore(); } };
  // round 2: pure water and a sucrose solution in closed flasks, each with a vapour-pressure gauge
  const flask = (ctx, x, col, nVap, nSol, p, lab) => { const w = 180, cx = x + w / 2;
    beaker(ctx, x, 240, w, 200, 340, col); ctx.fillStyle = '#cfd4de'; ctx.fillRect(x - 6, 232, w + 12, 10); line(ctx, cx, 232, cx, 204, INK, 4);
    dots(ctx, x + 4, 246, w - 8, 86, nVap, BLU, 4, x, 4); if (nSol) dots(ctx, x + 4, 346, w - 8, 90, nSol, ORG, 6, x + 7, 1);
    gauge(ctx, cx, 130, 46, 0, 800, p, 'mmHg', [0, 400, 800]); U.text(ctx, lab, cx, 472, { align:'center', size:15, color:SOFT }); };
  const r2 = (ctx, v) => { flask(ctx, 40, WATER, 19, 0, 760, T('pure water')); flask(ctx, 270, SYRUP, Math.round(clamp(v, 0, 800) / 40), 8, v, T('sucrose solution'));
    info(ctx, [['T = 100 °C    p° = 760 mmHg', INK], ['38 mol ' + T('water') + ' + 2 mol ' + T('sucrose'), INK, 17], ['p = x(solvent) × p°', VIO], ['(p° − p) ÷ p° = x(solute)', VIO]]); };
  // round 3: syrup boiling on a hot plate with a thermometer
  const r3 = ctx => { beaker(ctx, 80, 250, 240, 168, 284, SYRUP); bubbles(ctx, 84, 284, 200, 130, 12); hotplate(ctx, 60, 420, 280);
    thermo(ctx, 270, 110, 360, 90, 110, null, []); U.text(ctx, '? °C', 300, 140, { size:22, color:ORG });
    U.text(ctx, '342 g ' + T('sucrose') + ' + 500 g ' + T('water'), 200, 486, { align:'center', size:16, color:INK });
    U.text(ctx, 'Kb = 0.52 K kg/mol    M = 342 g/mol', 200, 80, { align:'center', size:16, color:VIO }); };
  // round 4: a car radiator being topped up with ethylene glycol, and a thermometer at the winter low
  const r4 = (ctx, v) => { const f = clamp(v / 5000), col = 'rgba(' + Math.round(120 - 60 * f) + ',' + Math.round(180 + 30 * f) + ',' + Math.round(240 - 150 * f) + ',.75)';
    ctx.fillStyle = '#3d4456'; U.rr(ctx, 40, 196, 280, 36, 8); ctx.fill(); U.rr(ctx, 40, 420, 280, 30, 8); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(56, 232, 248, 188); for (let x = 64; x < 304; x += 14) line(ctx, x, 232, x, 420, '#6b7280', 2);
    for (let x = 71, k = 0; x < 300; x += 28, k++) for (let j = 0; j < 3; j++) { const y = 236 + ((now() * 40 + j * 62 + k * 23) % 180); dot(ctx, x, y, 'rgba(255,255,255,.7)', 3); }
    ctx.fillStyle = '#9aa3b5'; ctx.fillRect(238, 176, 28, 22); U.text(ctx, '5 kg ' + T('water'), 180, 480, { align:'center', size:16, color:INK });
    // glycol jug pouring into the filler neck
    ctx.save(); ctx.translate(305, 128); ctx.rotate(-0.6); ctx.fillStyle = 'rgba(60,200,110,.85)'; U.rr(ctx, -30, -40, 60, 80, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    if (v > 0) { ctx.strokeStyle = 'rgba(60,200,110,.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(262, 140); ctx.quadraticCurveTo(254, 160, 252, 178); ctx.stroke(); }
    U.text(ctx, 'C₂H₆O₂', 350, 104, { size:15, color:GRN });
    thermo(ctx, 410, 160, 420, -30, 20, -18.6, [20, 0, -20]); U.text(ctx, '−18.6 °C', 410, 470, { align:'center', size:18, color:BLU }); U.text(ctx, T('winter night'), 410, 494, { align:'center', size:14, color:SOFT });
    info(ctx, [['Kf = 1.86 K kg/mol', INK], ['M(C₂H₆O₂) = 62 g/mol', INK], ['ΔTf = Kf × m', VIO], ['m = mol ÷ kg', VIO]]); };
  // round 5: osmosis U-tube; pure water left, glucose drip right, membrane in between; a piston pushes on the solution
  const r5 = (ctx, v) => { const yl = 300, yr = 236;
    ctx.fillStyle = WATER; ctx.fillRect(90, yl, 60, 380 - yl); ctx.fillRect(90, 380, 130, 60);
    ctx.fillStyle = DRIP; ctx.fillRect(290, yr, 60, 380 - yr); ctx.fillRect(220, 380, 130, 60);
    ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(90, 170); ctx.lineTo(90, 440); ctx.lineTo(350, 440); ctx.lineTo(350, 170);
    ctx.moveTo(150, 170); ctx.lineTo(150, 380); ctx.lineTo(290, 380); ctx.lineTo(290, 170); ctx.stroke();
    ctx.strokeStyle = GRN; ctx.lineWidth = 4; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(220, 380); ctx.lineTo(220, 440); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx, T('membrane'), 220, 466, { align:'center', size:14, color:GRN });
    const t = (now() % 1.5) / 1.5; [392, 410, 428].forEach((y, i) => dot(ctx, 180 + 80 * ((t + i / 3) % 1), y, BLU, 4));
    dots(ctx, 226, 386, 120, 50, 5, ORG, 5, 3); dots(ctx, 294, yr + 6, 52, 380 - yr - 10, 5, ORG, 5, 4);
    ctx.fillStyle = '#9aa3b5'; ctx.fillRect(292, yr - 16, 56, 14); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(320, yr - 16); ctx.lineTo(320, 136); ctx.lineTo(386, 136); ctx.stroke();
    gauge(ctx, 432, 136, 46, 0, 15, v, 'atm', [0, 5, 10, 15]);
    U.text(ctx, T('pure water'), 120, 496, { align:'center', size:14, color:SOFT }); U.text(ctx, T('glucose drip'), 320, 496, { align:'center', size:14, color:SOFT });
    ctx.fillStyle = '#d64545'; ctx.beginPath(); ctx.ellipse(430, 320, 34, 22, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b03030'; ctx.beginPath(); ctx.ellipse(430, 320, 14, 8, 0, 0, 7); ctx.fill();
    U.text(ctx, T('red blood cell'), 430, 366, { align:'center', size:13, color:SOFT });
    info(ctx, [['C = 0.30 mol/L', INK], ['T = 37 °C = 310 K', INK], ['R = 0.082 L atm/(mol K)', SOFT], ['π = C R T', VIO]]); };
  // round 6: three 0.10 m solutions showing the particles each formula unit gives
  const r6 = ctx => { const B = [[30, 'C₆H₁₂O₆', [[ORG, 6, 7]]], [175, 'NaCl', [[BLU, 6, 5], [GRN, 6, 7]]], [320, 'CaCl₂', [[RED, 6, 6], [GRN, 12, 7]]]];
    B.forEach(([x, f, parts], j) => { beaker(ctx, x, 250, 120, 160, 280, WATER); parts.forEach(([c, n, R], k) => dots(ctx, x + 4, 284, 112, 122, n, c, R, j * 7 + k * 3 + 2, 1.5));
      U.text(ctx, 'i = ?', x + 60, 236, { align:'center', size:18, color:ORG }); U.text(ctx, f, x + 60, 444, { align:'center', size:18, color:INK }); U.text(ctx, '0.10 m', x + 60, 470, { align:'center', size:15, color:SOFT }); });
    [[ORG, T('glucose')], [BLU, 'Na⁺'], [RED, 'Ca²⁺'], [GRN, 'Cl⁻']].forEach(([c, s], i) => { dot(ctx, 40 + i * 118, 160, c, 7); U.text(ctx, s, 52 + i * 118, 166, { size:15, color:INK }); });
    U.text(ctx, 'Kf = 1.86 K kg/mol', 240, 110, { align:'center', size:17, color:VIO }); };
  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ================= H30 · Solutions and colligative properties ================= */
  G('c-sol')('H30', 'hscolli', '🧊', 'Antifreeze Lab', 'Solutions & Colligative Properties',
    'A <b>colligative property</b> depends only on how many solute particles are dissolved, not on what they are. Concentration for these is measured as <b>molality</b>, m = moles of solute ÷ kg of solvent, which does not change with temperature. A non-volatile solute lowers the solvent\'s vapour pressure (<b>Raoult\'s law</b>: the relative lowering equals the mole fraction of solute), so the solution boils higher (<b>ΔTb = Kb·m</b>) and freezes lower (<b>ΔTf = Kf·m</b>) — the reason antifreeze protects a car radiator. Across a semipermeable membrane water moves into the more concentrated side, and the pressure needed to stop it is the <b>osmotic pressure π = CRT</b>, which is why drips must be isotonic with blood. Salts split into ions, so the <b>van \'t Hoff factor i</b> multiplies every effect.',
    'm = n ÷ kg of solvent      (p° − p) ÷ p° = x(solute)      ΔTb = i Kb m      ΔTf = i Kf m      π = i C R T',
    'Count particles, not grams: change grams to moles first, and divide by the kilograms of solvent (not of solution). For water Kb = 0.52 and Kf = 1.86 K kg/mol. For salts, multiply by i, the number of ions per formula unit.',
    'Put two cups of water in the freezer, one with two spoons of salt stirred in. Check every 30 minutes: the salty cup freezes later, and its ice is slushy.',
    [ pic('Mix a solution', 'You dissolve <b>18 g</b> of glucose (M = 180 g/mol) in <b>250 g</b> of water. Set the slider to the <b>molality</b> of the solution.', 0.4, [0, 2, 0.05, 'molality (mol/kg)'],
        'Moles of glucose = 18 ÷ 180 = 0.1 mol, and the solvent is 250 g = 0.25 kg. Molality = 0.1 ÷ 0.25 = 0.4 mol/kg.',
        (ctx, v) => { r1(ctx, v); info(ctx, [['M(' + T('glucose') + ') = 180 g/mol', INK], ['250 g = 0.25 kg', INK], ['n = ' + T('mass') + ' ÷ M', VIO], ['m = n ÷ kg', VIO]]); }),
      pic('Vapour pressure gauge', 'At 100 °C pure water has a vapour pressure of <b>760 mmHg</b>. You dissolve <b>2 mol</b> of sucrose in <b>38 mol</b> of water. Use Raoult\'s law to set the gauge to the vapour pressure of the solution.', 722, [600, 800, 1, 'vapour pressure (mmHg)'],
        'Mole fraction of solute = 2 ÷ (2 + 38) = 0.05, so the relative lowering (p° − p) ÷ p° = 0.05. Then p = 760 × (1 − 0.05) = 760 × 0.95 = 722 mmHg: fewer water molecules at the surface can escape.',
        r2),
      chp('Boiling syrup', 'A cook dissolves <b>342 g</b> of sucrose (M = 342 g/mol) in <b>500 g</b> of water. With <b>Kb = 0.52 K kg/mol</b>, at what temperature does the syrup start to boil?',
        ['100.52 °C', '98.96 °C', '101.04 °C', '103.72 °C'], 3,
        'Moles = 342 ÷ 342 = 1 mol in 0.5 kg of water, so m = 2 mol/kg. ΔTb = Kb·m = 0.52 × 2 = 1.04 K, so the syrup boils at 100 + 1.04 = 101.04 °C. A dissolved solute always raises the boiling point.',
        r3),
      pic('Antifreeze for a radiator', 'A car radiator holds <b>5 kg</b> of water. To keep it from freezing on a <b>−18.6 °C</b> winter night, how much ethylene glycol (M = 62 g/mol) must you add? Use <b>Kf = 1.86 K kg/mol</b>.', 3100, [0, 5000, 50, 'ethylene glycol (g)'],
        'ΔTf = 18.6 K, so m = 18.6 ÷ 1.86 = 10 mol/kg. For 5 kg of water that is 10 × 5 = 50 mol, and 50 × 62 = 3100 g of glycol.',
        r4),
      pic('Osmosis and drips', 'A hospital drip contains <b>0.30 mol/L</b> of glucose at body temperature, <b>310 K</b>. Use π = CRT with R = 0.082 L atm/(mol K) to set the gauge to the pressure needed to stop osmosis.', 7.6, [0, 15, 0.1, 'osmotic pressure (atm)'],
        'π = CRT = 0.30 × 0.082 × 310 = 7.626 ≈ 7.6 atm, about the same as blood. Because the drip is isotonic, water moves equally both ways across red-cell membranes, so the cells neither swell and burst nor shrivel.',
        r5),
      chp('Van \'t Hoff factor', 'To de-ice a path you compare <b>0.10 m</b> solutions of glucose, NaCl and CaCl₂ (Kf = 1.86 K kg/mol). Using <b>ΔTf = i·Kf·m</b> with full dissociation, which solution freezes at the lowest temperature?',
        ['NaCl, at −0.372 °C', 'CaCl₂, at −0.558 °C', 'glucose, at −0.186 °C', 'CaCl₂, at −0.372 °C'], 2,
        'Glucose does not ionise (i = 1), NaCl gives Na⁺ + Cl⁻ (i = 2) and CaCl₂ gives Ca²⁺ + 2Cl⁻ (i = 3). ΔTf = 3 × 1.86 × 0.10 = 0.558 K, so CaCl₂ freezes lowest, at −0.558 °C, which makes it the stronger de-icer.',
        r6) ]);
})();
