/* ================= HIGH SCHOOL · Chemistry: electrochemical cells and electrolysis (syllabus topic H27) =================
   Six rounds building a battery and then running one backwards: E°cell from reduction potentials, anode and electron
   flow, the Nernst equation, ΔG° = −nFE°, Faraday's law of electrolysis (copper plating) and Kohlrausch's law.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Electrochemistry';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const METAL = { Zn:'#9aa3b5', Cu:'#c46a2c', Ag:'#e4e7ee', Mg:'#c9ccd3', Pt:'#b8bcc6' };
  const SOL = { Zn:'rgba(190,215,240,.55)', Cu:'rgba(60,140,230,.55)', Ag:'rgba(200,220,240,.5)', Mg:'rgba(200,225,245,.5)' };
  const beaker = (ctx, x, y, w, h, fillTop, col) => { ctx.fillStyle = col; ctx.fillRect(x, fillTop, w, y + h - fillTop);
    ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 6, y); ctx.stroke(); };
  const rod = (ctx, x, y0, y1, m) => { ctx.fillStyle = METAL[m]; ctx.fillRect(x - 15, y0, 30, y1 - y0); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.strokeRect(x - 15, y0, 30, y1 - y0);
    U.text(ctx, m, x, y0 + 110, { align:'center', size:18, color:INK }); };
  // a dial voltmeter: needle over 0–3 V and a digital reading (v = null shows "?")
  const meter = (ctx, cx, cy, v, txt, max = 3) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 38, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 28, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    const f = v == null ? 0 : Math.max(0, Math.min(1, v / max)), a = Math.PI * (1.15 + 0.7 * f); line(ctx, cx, cy, cx + 27 * Math.cos(a), cy + 27 * Math.sin(a), RED, 3); dot(ctx, cx, cy, INK, 4);
    U.text(ctx, 'V', cx, cy + 26, { align:'center', size:16, color:INK });
    ctx.fillStyle = '#1f2a1f'; U.rr(ctx, cx - 46, cy + 46, 92, 30, 6); ctx.fill(); U.text(ctx, v == null ? '?' : txt, cx, cy + 68, { align:'center', size:18, color:'#7dff9a' }); };
  // moving dots along a polyline (electrons in the wire, or ions)
  const flow = (ctx, pts, col, n = 6, speed = 900) => { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
    const t0 = ((now() * 1000) % speed) / speed; for (let k = 0; k < n; k++) { let s = ((k + t0) / n) * L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = s / seg[i];
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, 5); } };
  /* galvanic cell: o = { L, R, cl, cr (concentration text), v (meter, null = ?), e (show electrons and signs) } */
  const cell = (ctx, o) => { const xl = 110, xr = 390, top = 230, wy = 140, mx = 250;
    beaker(ctx, 45, 290, 150, 175, 320, SOL[o.L]); beaker(ctx, 305, 290, 150, 175, 320, o.dim ? 'rgba(120,175,235,.35)' : SOL[o.R]);
    // dissolved ions wander about in both solutions
    for (let k = 0; k < 14; k++) { const bx = k < 7 ? 45 : 305, j = k % 7, x = bx + 18 + ((j * 53) % 120) + 7 * Math.sin(now() * 1.3 + k * 2.3), y = 345 + ((j * 37) % 105) + 6 * Math.sin(now() * 1.1 + k * 1.7);
      if (Math.abs(x - (k < 7 ? xl : xr)) > 22 && !(x > 150 && x < 192) && !(x > 308 && x < 350)) { ctx.fillStyle = j % 2 ? 'rgba(40,60,150,.45)' : 'rgba(200,90,40,.4)'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); } }
    // salt bridge
    ctx.strokeStyle = '#e8dfc0'; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(170, 420); ctx.lineTo(170, 262); ctx.lineTo(330, 262); ctx.lineTo(330, 420); ctx.stroke();
    ctx.strokeStyle = '#b9ad84'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(159, 420); ctx.lineTo(159, 251); ctx.lineTo(341, 251); ctx.lineTo(341, 420); ctx.moveTo(181, 420); ctx.lineTo(181, 273); ctx.lineTo(319, 273); ctx.lineTo(319, 420); ctx.stroke();
    U.text(ctx, T('salt bridge'), 250, 296, { align:'center', size:14, color:SOFT });
    rod(ctx, xl, top, 440, o.L); rod(ctx, xr, top, 440, o.R);
    // wire and meter
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xl, top); ctx.lineTo(xl, wy); ctx.lineTo(mx - 38, wy); ctx.moveTo(mx + 38, wy); ctx.lineTo(xr, wy); ctx.lineTo(xr, top); ctx.stroke();
    meter(ctx, mx, wy, o.mv ? (o.v == null ? null : o.v / 1000) : o.v, o.v == null ? '' : o.mv ? Math.round(o.v) + ' mV' : o.v.toFixed(2) + ' V');
    if (o.e) { flow(ctx, [[xl, top], [xl, wy], [mx - 40, wy]], BLU, 3); flow(ctx, [[mx + 40, wy], [xr, wy], [xr, top]], BLU, 3);
      U.arrow(ctx, 140, 112, 196, 112, BLU, 3); U.arrow(ctx, 304, 112, 360, 112, BLU, 3); U.text(ctx, 'e⁻', 168, 102, { align:'center', size:17, color:BLU }); U.text(ctx, 'e⁻', 332, 102, { align:'center', size:17, color:BLU });
      U.text(ctx, '−', xl - 34, 250, { align:'center', size:26, color:RED }); U.text(ctx, '+', xr + 34, 250, { align:'center', size:26, color:RED });
      U.text(ctx, T('anode'), xl, 486, { align:'center', size:15, color:SOFT }); U.text(ctx, T('cathode'), xr, 486, { align:'center', size:15, color:SOFT }); }
    else { U.text(ctx, '?', xl - 34, 250, { align:'center', size:26, color:ORG }); U.text(ctx, '?', xr + 34, 250, { align:'center', size:26, color:ORG }); U.text(ctx, 'e⁻ ?', mx, 88, { align:'center', size:18, color:ORG }); }
    U.text(ctx, o.cl, 120, 510, { align:'center', size:16, color:INK }); U.text(ctx, o.cr, 380, 510, { align:'center', size:16, color:INK }); };
  const info = (ctx, lines, y0 = 236) => lines.forEach(([s, c, z], i) => U.text(ctx, s, 520, y0 + i * 34, { size:z || 19, color:c || INK }));
  // table of standard reduction potentials, highlighting the two half-cells in use
  const table = (ctx, on) => { const rows = [['Ag⁺ + e⁻ → Ag', '+0.80', 'Ag'], ['Cu²⁺ + 2e⁻ → Cu', '+0.34', 'Cu'], ['Zn²⁺ + 2e⁻ → Zn', '−0.76', 'Zn'], ['Mg²⁺ + 2e⁻ → Mg', '−2.36', 'Mg']];
    U.text(ctx, 'E° (V)', 870, 232, { align:'center', size:16, color:SOFT });
    rows.forEach(([r, e, m], i) => { const y = 248 + i * 52, hl = on.includes(m); ctx.fillStyle = hl ? '#fff1d6' : '#fff'; U.rr(ctx, 520, y, 400, 42, 10); ctx.fill(); ctx.strokeStyle = hl ? ORG : '#c9c1e0'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, r, 536, y + 28, { size:18, color:INK }); U.text(ctx, e, 870, y + 28, { align:'center', size:19, color:hl ? ORG : SOFT }); }); };
  // electroplating bath: copper anode, spoon cathode, cell and ammeter; v = grams deposited so far
  const bath = (ctx, v) => { const f = Math.max(0, Math.min(1, v / 10));
    beaker(ctx, 50, 270, 400, 200, 300, SOL.Cu);
    ctx.fillStyle = METAL.Cu; const aw = 30 - 14 * f; ctx.fillRect(130 - aw / 2, 215, aw, 225); ctx.strokeStyle = '#7a4718'; ctx.lineWidth = 2; ctx.strokeRect(130 - aw / 2, 215, aw, 225);
    U.text(ctx, 'Cu', 130, 470 - 6, { align:'center', size:16, color:INK });
    // spoon: handle up, bowl down; copper coat grows with v
    const sx = 360; ctx.fillStyle = '#d7dbe2'; ctx.fillRect(sx - 5, 215, 10, 150); ctx.beginPath(); ctx.ellipse(sx, 400, 24, 40, 0, 0, 7); ctx.fill();
    if (v > 0) { ctx.strokeStyle = METAL.Cu; ctx.lineWidth = 1 + 7 * f; ctx.beginPath(); ctx.ellipse(sx, 400, 24, 40, 0, 0, 7); ctx.stroke(); ctx.strokeRect(sx - 5, 300, 10, 65); }
    ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(sx, 400, 24, 40, 0, 0, 7); ctx.stroke();
    // ions drifting from the anode to the spoon
    [330, 360, 395, 425].forEach((y, i) => flow(ctx, [[150, y], [330, y + (400 - y) * 0.3]], '#1f5fbf', 2, 1600 + i * 230));
    U.text(ctx, 'Cu²⁺', 245, 455, { align:'center', size:16, color:'#1f5fbf' }); U.text(ctx, 'CuSO₄', 410, 455, { align:'center', size:14, color:SOFT });
    // external circuit: cell (long plate +) to the anode, short plate (−) to the spoon via the ammeter
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 215); ctx.lineTo(130, 130); ctx.lineTo(214, 130); ctx.moveTo(232, 130); ctx.lineTo(282, 130); ctx.moveTo(338, 130); ctx.lineTo(360, 130); ctx.lineTo(360, 215); ctx.stroke();
    line(ctx, 214, 104, 214, 156, INK, 4); line(ctx, 232, 116, 232, 144, INK, 7);
    U.text(ctx, '+', 205, 96, { align:'center', size:20, color:RED }); U.text(ctx, '−', 242, 96, { align:'center', size:20, color:RED });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(310, 130, 28, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); U.text(ctx, 'A', 310, 138, { align:'center', size:22, color:INK });
    U.text(ctx, '5 A', 310, 186, { align:'center', size:18, color:VIO });
    U.text(ctx, T('anode') + ' (+)', 130, 508, { align:'center', size:15, color:SOFT }); U.text(ctx, T('cathode') + ' (−)', 360, 508, { align:'center', size:15, color:SOFT }); };
  // conductivity cell with two platinum plates and a meter
  const condCell = ctx => { beaker(ctx, 90, 260, 300, 200, 300, 'rgba(200,225,245,.55)');
    [190, 290].forEach(x => { ctx.fillStyle = METAL.Pt; ctx.fillRect(x - 6, 250, 12, 170); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.strokeRect(x - 6, 250, 12, 170); });
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(190, 250); ctx.lineTo(190, 150); ctx.lineTo(205, 150); ctx.moveTo(275, 150); ctx.lineTo(290, 150); ctx.lineTo(290, 250); ctx.stroke();
    ctx.fillStyle = '#fff'; U.rr(ctx, 205, 120, 70, 60, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); U.text(ctx, 'κ', 240, 160, { align:'center', size:26, color:VIO });
    [['H⁺', 120, 350], ['CH₃COO⁻', 205, 390], ['H⁺', 232, 450], ['CH₃COO⁻', 302, 430], ['H⁺', 130, 430]].forEach(([s, x, y], i) => { const a = s === 'H⁺' ? 9 : 3, w = s === 'H⁺' ? 1.6 : 0.9;
      U.text(ctx, s, x + a * Math.sin(now() * w + i * 2.1), y + a * 0.7 * Math.sin(now() * w * 1.3 + i * 1.3), { size:15, color:s === 'H⁺' ? BLU : ORG }); });
    U.text(ctx, 'CH₃COOH', 240, 496, { align:'center', size:18, color:INK }); U.text(ctx, T('conductivity cell'), 240, 104, { align:'center', size:14, color:SOFT }); };
  // two rows of bars: the ion values end to end, and the slider value
  const ionBars = (ctx, v) => { const x0 = 520, s = 380 / 450, y1 = 270, y2 = 360;
    ctx.fillStyle = BLU; ctx.fillRect(x0, y1, 349.8 * s, 40); ctx.fillStyle = ORG; ctx.fillRect(x0 + 349.8 * s, y1, 40.9 * s, 40);
    U.text(ctx, 'λ°(H⁺) = 349.8', x0 + 8, y1 + 27, { size:16, color:'#fff' }); U.text(ctx, 'λ°(CH₃COO⁻) = 40.9', x0 + 390, y1 - 10, { align:'right', size:15, color:ORG });
    ctx.fillStyle = VIO; ctx.fillRect(x0, y2, Math.max(0, Math.min(450, v)) * s, 40); U.text(ctx, 'Λ°m = ' + fmt(v), x0 + 8, y2 + 27, { size:16, color:'#fff' });
    line(ctx, x0, y2 + 60, x0 + 380, y2 + 60, SOFT, 2); [0, 100, 200, 300, 400].forEach(n => { line(ctx, x0 + n * s, y2 + 54, x0 + n * s, y2 + 66, SOFT, 2); U.text(ctx, String(n), x0 + n * s, y2 + 86, { align:'center', size:13, color:SOFT }); });
    U.text(ctx, 'S cm² mol⁻¹', x0 + 380, y2 + 108, { align:'right', size:14, color:SOFT }); };
  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ================= H27 · Electrochemical cells and electrolysis ================= */
  G('c-kin')('H27', 'hscell', '🔋', 'Battery Builder', 'Electrochemical Cells & Electrolysis',
    'A <b>galvanic cell</b> turns a redox reaction into electricity by splitting it into two half-cells joined by a wire and a <b>salt bridge</b>. Oxidation happens at the <b>anode</b> (−), reduction at the <b>cathode</b> (+), and electrons flow through the wire from anode to cathode. The half-cell with the higher standard reduction potential is the cathode, so <b>E°cell = E°cathode − E°anode</b>. Away from 1 M the voltage follows the <b>Nernst equation</b>, and a positive E°cell means ΔG° = −nFE° is negative: the reaction is spontaneous. Pushing current the other way drives <b>electrolysis</b>, where Faraday\'s law links the charge to the mass deposited. Ions also carry current through a solution, measured as molar conductivity.',
    'E°cell = E°cathode − E°anode      E = E° − (0.059 ÷ n) log Q      ΔG° = −nFE°      m = (I t M) ÷ (nF)      Λm = κ × 1000 ÷ c      Λ°m = λ°₊ + λ°₋',
    'An Ox, Red Cat: oxidation at the anode, reduction at the cathode. The more negative E° is the anode. F = 96500 C per mole of electrons, and n is the number of electrons in the half-equation.',
    'Push a zinc-coated (galvanised) nail and a copper coin into a lemon and connect them to a multimeter. Then try two lemons in series.',
    [ pic('Set the voltmeter', 'A cell joins a <b>zinc</b> half-cell to a <b>silver</b> half-cell, both at 1 M. Use the table of standard reduction potentials to set the voltmeter to the cell\'s <b>E°cell</b>.', 1.56, [0, 3, 0.01, 'cell voltage (V)'],
        'Silver has the higher reduction potential, so it is the cathode: E°cell = E°cathode − E°anode = 0.80 − (−0.76) = 1.56 V.',
        (ctx, v) => { cell(ctx, { L:'Zn', R:'Ag', cl:'1 M Zn²⁺', cr:'1 M Ag⁺', v, e:false }); table(ctx, ['Zn', 'Ag']); }),
      chp('Which way do electrons go?', 'A <b>magnesium</b> strip in Mg²⁺ solution is joined to a <b>copper</b> strip in Cu²⁺ solution. Which electrode is the <b>anode</b>, and which way do electrons flow in the wire?',
        ['Anode Cu; e⁻ from Cu to Mg', 'Anode Mg; e⁻ from Mg to Cu', 'Anode Mg; e⁻ from Cu to Mg', 'Anode Cu; e⁻ from Mg to Cu'], 2,
        'Mg (−2.36 V) has the lower reduction potential, so it is oxidised: Mg → Mg²⁺ + 2e⁻. Oxidation happens at the anode, and the electrons leave it through the wire to the copper cathode (+0.34 V).',
        ctx => cell(ctx, { L:'Mg', R:'Cu', cl:'Mg | Mg²⁺', cr:'Cu²⁺ | Cu', v:null, e:false })),
      pic('Nernst equation', 'A Daniell cell (E° = <b>1.10 V</b>) is made with <b>0.1 M</b> Zn²⁺ and only <b>0.001 M</b> Cu²⁺. Use E = E° − (0.059 ÷ n) log Q with n = 2 to set the voltmeter to the new voltage in millivolts.', 1041, [900, 1200, 1, 'cell voltage (mV)'],
        'Q = [Zn²⁺] ÷ [Cu²⁺] = 0.1 ÷ 0.001 = 100, so log Q = 2. E = 1.10 − (0.059 ÷ 2) × 2 = 1.10 − 0.059 = 1.041 V = 1041 mV. Less Cu²⁺ to reduce means a slightly lower voltage.',
        (ctx, v) => { cell(ctx, { L:'Zn', R:'Cu', cl:'0.1 M Zn²⁺', cr:'0.001 M Cu²⁺', v, mv:true, e:true, dim:true });
          info(ctx, [['E° = 1.10 V    n = 2', INK], ['Zn + Cu²⁺ → Zn²⁺ + Cu', SOFT], ['Q = [Zn²⁺] ÷ [Cu²⁺]', VIO], ['E = E° − (0.059 ÷ n) log Q', VIO]]); }),
      chp('Free energy', 'The Mg–Cu cell has <b>E°cell = 2.70 V</b> and moves <b>n = 2</b> electrons for each Mg atom. Using ΔG° = −nFE° with F = 96500 C/mol, what is ΔG°, and is the reaction spontaneous?',
        ['+521.1 kJ, not spontaneous', '−260.6 kJ, spontaneous', '−521.1 kJ, spontaneous', '−521.1 kJ, not spontaneous'], 3,
        'ΔG° = −2 × 96500 × 2.70 = −521,100 J = −521.1 kJ. A negative ΔG° (from a positive E°cell) means the reaction runs by itself, which is why the cell can push a current.',
        ctx => { cell(ctx, { L:'Mg', R:'Cu', cl:'1 M Mg²⁺', cr:'1 M Cu²⁺', v:2.7, e:true }); U.text(ctx, 'n = 2    F = 96500 C/mol', 250, 240, { align:'center', size:17, color:VIO }); }),
      pic('Copper plating', 'A spoon is copper-plated in CuSO₄ solution with a current of <b>5 A</b> for <b>3860 s</b>. Using m = (I t M) ÷ (nF) with M = 63.5 g/mol, n = 2 and F = 96500 C/mol, how much copper is deposited?', 6.35, [0, 10, 0.05, 'mass of copper (g)'],
        'Charge Q = I t = 5 × 3860 = 19,300 C, which is 19,300 ÷ 96500 = 0.2 mol of electrons. Cu²⁺ + 2e⁻ → Cu, so 0.1 mol of copper = 0.1 × 63.5 = 6.35 g.',
        (ctx, v) => { bath(ctx, v); info(ctx, [['I = 5 A    t = 3860 s', INK], ['Cu²⁺ + 2e⁻ → Cu', VIO], ['M(Cu) = 63.5 g/mol', SOFT], ['F = 96500 C/mol', SOFT]]); }),
      pic('Kohlrausch\'s law', 'Acetic acid is a weak acid, so its Λ°m cannot be found by extrapolating a graph. Use Kohlrausch\'s law with the ion values <b>λ°(H⁺) = 349.8</b> and <b>λ°(CH₃COO⁻) = 40.9 S cm² mol⁻¹</b> to find Λ°m of CH₃COOH.', 390.7, [300, 450, 0.1, 'molar conductivity'],
        'At infinite dilution each ion adds its own share, so Λ°m = λ°(H⁺) + λ°(CH₃COO⁻) = 349.8 + 40.9 = 390.7 S cm² mol⁻¹.',
        (ctx, v) => { condCell(ctx); ionBars(ctx, v); }) ]);
})();
