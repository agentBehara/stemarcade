/* ================= HIGH SCHOOL · Physics · Grade 11 chapter: Kinetic Theory of Gases (syllabus topic H207) =================
   The Grade 11 chapter as NCERT and NGSS (matter and energy at the molecular scale) teach it: pressure from molecular
   impacts, PV = nRT, average kinetic energy (3/2)kT, rms speed √(3RT/M), degrees of freedom and Cp/Cv, the mean free path,
   and temperature as molecular motion.
   Eight rounds: where a gas's push comes from, moles in a cylinder, the average kinetic energy at 300 K, rms speed when T
   doubles, hydrogen against oxygen, γ for a diatomic gas, the mean free path after compression, and the temperature that
   doubles the kinetic energy.
   Animated: a gauge needle trembles, molecules bounce in boxes (their number follows the student's moles; their speed
   follows the student's ratio or temperature where that is the idea), dumbbell molecules spin, a piston slides.
   Nothing changes at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Physics · Grade 11 · Kinetic Theory';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tri = p => Math.abs(fr(p / 2) * 2 - 1);   // a bounce: goes 1 → 0 → 1 as p goes 0 → 1 → 2
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#f6f9ff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; ctx.stroke(); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- molecules in a box: seeded starts and directions, positions bounce off the walls; `phase` is time × speed ---- */
  const MOL = Array.from({ length:80 }, (_, i) => [seed(i + 1), seed(i + 101), 0.35 + 0.65 * seed(i + 201), seed(i + 301) * TAU]);
  const molecules = (ctx, x, y, w, h, n, phase, r = 5, col = '#4a78c2', dumb = false) => { for (let i = 0; i < Math.min(n, MOL.length); i++) { const [a, b, s, d] = MOL[i], px = x + r + (w - 2 * r) * tri(a * 2 + phase * s * Math.cos(d) * 0.9 / w * 100), py = y + r + (h - 2 * r) * tri(b * 2 + phase * s * Math.sin(d) * 0.9 / h * 100);
      if (dumb) { const ang = d + phase * 2.4 * s, dx = Math.cos(ang) * r * 1.3, dy = Math.sin(ang) * r * 1.3; line(ctx, px - dx, py - dy, px + dx, py + dy, '#7f8a9e', 2.5); circ(ctx, px - dx, py - dy, r, col); circ(ctx, px + dx, py + dy, r, col); }
      else circ(ctx, px, py, r, col); } };
  // phase accumulators so a speed that follows the slider changes smoothly
  const ACC = {}; const phase = (key, speed) => { const t = now(), a = ACC[key] || (ACC[key] = { t, p:0 }); let dt = t - a.t; if (dt < 0 || dt > 0.2) dt = 0; a.t = t; a.p += dt * speed; return a.p; };
  const box = (ctx, x, y, w, h) => { ctx.fillStyle = '#eef4fb'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h); };
  const thermo = (ctx, x, yb, h, f, col = RED) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, yb - h, 18, h, 9); ctx.fill(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, x, yb + 8, 15, col, '#7f8a9e', 2);
    ctx.fillStyle = col; ctx.fillRect(x - 4, yb - 4 - (h - 12) * cl(f, 0, 1), 8, 4 + (h - 12) * cl(f, 0, 1) + 6); };
  const gaugeBar = (ctx, x, yb, h, v, lo, hi, ticks) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 70, yb - h - 30, 160, h + 70, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, yb - h, 32, h, 10); ctx.fill(); const f = cl((v - lo) / (hi - lo), 0, 1);
    if (f > 0.004) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, yb - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, yb - h * f * k, 32, 4); }
    ticks.forEach(t => { const y = yb - h * (t - lo) / (hi - lo); line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- round pictures ---- */
  // R1: a sealed steel can with a pressure gauge, seen from outside; the needle trembles a little (no molecules drawn)
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now();
    const g = ctx.createLinearGradient(110, 0, 330, 0); g.addColorStop(0, '#8f9bab'); g.addColorStop(0.5, '#e8edf3'); g.addColorStop(1, '#7f8a9e'); ctx.fillStyle = g; U.rr(ctx, 110, 220, 220, 230, 30); ctx.fill();
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 3; ctx.stroke(); line(ctx, 220, 220, 220, 196, '#5d6475', 8); const gx = 220, gy = 168; circ(ctx, gx, gy, 40, '#fff', '#5d6475', 4);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.8 + 1.4 * i / 8); line(ctx, gx + 30 * Math.cos(a), gy + 30 * Math.sin(a), gx + 36 * Math.cos(a), gy + 36 * Math.sin(a), SOFT, 2); }
    const a = Math.PI * 1.75 + 0.03 * Math.sin(t * 9) + 0.02 * Math.sin(t * 13.7); line(ctx, gx, gy, gx + 28 * Math.cos(a), gy + 28 * Math.sin(a), RED, 3); circ(ctx, gx, gy, 4, INK);
    const k = fr(t / 3.5); ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#fff'; ctx.fillRect(118 + 196 * k, 230, 8, 210); ctx.restore(); };
  // R2: a cylinder of gas; the number of molecules follows the student's moles (12 per mole); they bounce at a steady pace
  const r2 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const x = 120, y = 236, w = 360, h = 220; box(ctx, x, y, w, h); ctx.fillStyle = '#5d6475'; ctx.fillRect(x - 6, y - 14, w + 12, 14);
    molecules(ctx, x + 2, y + 2, w - 4, h - 4, Math.round(cl(v, 0, 5) * 12), now() * 0.9); const sh = fr(now() / 3.5); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.fillRect(x + 6 + (w - 20) * sh, y + 4, 8, h - 8); ctx.restore(); given(ctx, ['P = 200 kPa', 'V = 0.0249 m³', 'T = 300 K', 'R = 8.3 J/(mol·K)'], 40, 150, 17); };
  // R3: a box of molecules at 300 K beside a thermometer; the student's kinetic energy fills a bar (its own scale)
  const r3 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); box(ctx, 80, 230, 300, 230); molecules(ctx, 82, 232, 296, 226, 30, now() * 1.1, 6, ORG); thermo(ctx, 440, 440, 190, 0.5);
    U.text(ctx, '300 K', 470, 350, { size:16, color:INK }); gaugeBar(ctx, 600, 450, 180, v, 0, 15, [0, 5, 10, 15]); U.text(ctx, '× 10⁻²¹ J', 600, 486, { size:13, color:SOFT, align:'center' });
    given(ctx, ['T = 300 K', 'k = 1.38 × 10⁻²³ J/K', 'KE = (3/2)kT'], 40, 150, 17); };
  // R4: one box of gas; its thermometer slowly rises from 300 K to 600 K and back (the given change); molecules move at a neutral pace
  const r4 = ctx => { panel(ctx, 24, 120, 476, 370); box(ctx, 70, 170, 300, 290); molecules(ctx, 72, 172, 296, 286, 26, now() * 1.0, 6, ORG);
    const f = 0.5 - 0.5 * Math.cos(now() * 0.7); thermo(ctx, 430, 440, 250, 0.3 + 0.5 * f); U.text(ctx, '600 K', 448, 230, { size:15, color:INK }); U.text(ctx, '300 K', 448, 380, { size:15, color:INK });
    line(ctx, 440, 237, 446, 237, SOFT, 2); line(ctx, 440, 373, 446, 373, SOFT, 2); };
  // R5: hydrogen (small) and oxygen (big) molecules in two boxes; oxygen at a fixed pace, hydrogen at the student's ratio times that pace
  const r5 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); box(ctx, 60, 236, 270, 230); box(ctx, 380, 236, 270, 230);
    molecules(ctx, 62, 238, 266, 226, 20, phase('h2', 0.35 * cl(v, 0, 10)), 4, '#8fb7ff'); molecules(ctx, 382, 238, 266, 226, 20, now() * 0.35, 9, RED);
    U.text(ctx, 'H₂', 195, 230, { size:18, color:INK, align:'center' }); U.text(ctx, 'O₂', 515, 230, { size:18, color:INK, align:'center' }); given(ctx, ['M(H₂) = 2 g/mol', 'M(O₂) = 32 g/mol', 'v ∝ √(1/M)'], 40, 150, 17); };
  // R6: dumbbell (diatomic) molecules fly and spin; the student's γ on a bar with its own scale
  const r6 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); box(ctx, 70, 230, 400, 230); molecules(ctx, 72, 232, 396, 226, 16, now() * 0.8, 6, BLU, true);
    gaugeBar(ctx, 600, 450, 180, v, 1, 2, [1, 1.2, 1.4, 1.6, 1.8, 2]); U.text(ctx, 'γ', 600, 486, { size:16, color:SOFT, align:'center' }); given(ctx, ['f = 5', 'Cv = (f/2)R', 'Cp = Cv + R'], 40, 150, 17); };
  // R7: a piston slowly squeezes the gas to half its volume and back (the given change), molecules bouncing inside
  const r7 = ctx => { panel(ctx, 24, 120, 476, 370); const f = 0.5 - 0.5 * Math.cos(now() * 0.5), x = 50, y = 180, h = 260, W = 360, w = W * (1 - 0.5 * f);
    ctx.fillStyle = '#eef4fb'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + W + 20, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + W + 20, y + h); ctx.stroke();
    molecules(ctx, x + 2, y + 2, w - 4, h - 4, 30, now() * 1.0, 6, ORG); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(x + w, y + 2, 14, h - 4); ctx.fillRect(x + w + 14, y + h / 2 - 6, 60, 12);
    line(ctx, x + W / 2, y + h + 14, x + W / 2, y + h + 26, SOFT, 2); line(ctx, x + W, y + h + 14, x + W, y + h + 26, SOFT, 2); U.text(ctx, 'V/2', x + W / 2, y + h + 44, { size:15, color:SOFT, align:'center' }); U.text(ctx, 'V', x + W, y + h + 44, { size:15, color:SOFT, align:'center' }); };
  // R8: the student's temperature (°C) on a thermometer; molecule speed ∝ √(T in kelvin) follows it
  const r8 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const Tk = cl(v, 0, 700) + 273; box(ctx, 80, 230, 360, 230); molecules(ctx, 82, 232, 356, 226, 30, phase('t8', 0.06 * Math.sqrt(Tk)), 6, ORG);
    const yb = 450, h = 220, Y = c => yb - h * c / 700; thermo(ctx, 560, yb, h, cl(v, 0, 700) / 700);
    [0, 100, 200, 300, 400, 500, 600, 700].forEach(c => { line(ctx, 572, Y(c), 580, Y(c), SOFT, 1.5); U.text(ctx, c + ' °C', 586, Y(c) + 5, { size:12, color:SOFT }); });
    given(ctx, ['27 °C', 'KE ∝ T (K)', 'T(K) = °C + 273'], 40, 150, 17); };

  /* ================= H207 · Kinetic Theory of Gases ================= */
  G('fluid')('H207', 'p11ktg', '🎈', 'Kinetic Theory of Gases', 'Kinetic Theory: PV = nRT, KE = (3/2)kT, v(rms) = √(3RT/M), γ = Cp/Cv and the Mean Free Path',
    'A gas is made of a huge number of tiny molecules moving at random. They move in straight lines between collisions, and the collisions are perfectly elastic. The space between molecules is much larger than the molecules themselves. Temperature is a measure of how fast the molecules move. For an ideal gas <b>PV = nRT</b>, with R = 8.3 J/(mol·K). The pressure on a wall comes from the change in momentum of the molecules striking it. The average kinetic energy of one molecule is <b>(3/2)kT</b>, which depends only on the absolute temperature, so the rms speed is <b>√(3RT/M)</b>. Each degree of freedom stores ½kT per molecule; a diatomic gas has f = 5, Cv = (5/2)R and Cp = Cv + R. The average distance a molecule travels between collisions is the mean free path, and it is shorter when the molecules are packed more closely.',
    'PV = nRT      KE(avg) = (3/2)kT      v(rms) = √(3RT ÷ M)      Cv = (f/2)R,  Cp = Cv + R,  γ = Cp ÷ Cv      λ ∝ 1 ÷ (number of molecules per volume)',
    'Always work in kelvin (add 273 to °C) and in SI units: Pa, m³ and kg/mol. Kinetic energy goes with T, speed goes with √T.',
    'Put a balloon in the fridge for half an hour, then let it warm up in the sun. Measure round it with a string each time: slower molecules hit the rubber less hard, so the balloon shrinks when cold.',
    [ chp('Where the push comes from', 'A sealed steel can holds air, and its gauge shows a steady pressure. In the kinetic theory, what causes the gas to push on the walls?',
        ['Molecules keep striking the walls and bouncing back', 'Molecules are pulled towards the walls and stick there', 'The gas is heavy and its weight rests on the walls', 'Molecules slowly grow bigger and squeeze the walls'], 1,
        'Each molecule that hits a wall and bounces back changes its momentum, so it pushes on the wall. Billions of such hits every second add up to a steady pressure.', r1),
      pic('Moles in a cylinder', 'A cylinder of volume <b>0.0249 m³</b> holds gas at <b>200 kPa</b> and <b>300 K</b>. Use <b>PV = nRT</b> with R = <b>8.3 J/(mol·K)</b>. How many moles of gas are inside?', 2, [0, 5, 0.1, 'amount of gas (mol)'],
        'n = PV ÷ RT = (200 000 × 0.0249) ÷ (8.3 × 300) = 4980 ÷ 2490 = 2 mol.', r2),
      pic('Average kinetic energy', 'Find the average kinetic energy of one gas molecule at <b>300 K</b>, using <b>KE = (3/2)kT</b> with k = <b>1.38 × 10⁻²³ J/K</b>. Give your answer in units of 10⁻²¹ J.', 6.2, [0, 15, 0.1, 'average KE (× 10⁻²¹ J)'],
        'KE = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J ≈ 6.2 × 10⁻²¹ J. Every gas at 300 K has this same average, whatever its molecules.', r3),
      chp('Twice as hot', 'A gas is heated from <b>300 K</b> to <b>600 K</b> in a closed container. What happens to the rms speed of its molecules?',
        ['√2 times, about 1.41 times as big', 'Twice as big, just like the temperature', 'Four times as big as it was before', 'It does not change, only the pressure does'], 1,
        'The average kinetic energy ½mv² is proportional to T, so doubling T doubles v². The speed grows by √2 ≈ 1.41, not by 2.', r4),
      pic('Hydrogen vs oxygen', 'Hydrogen (<b>M = 2 g/mol</b>) and oxygen (<b>M = 32 g/mol</b>) are at the same temperature. Since v(rms) = √(3RT/M), how many times faster are the hydrogen molecules on average?', 4, [0, 10, 0.5, 'speed ratio H₂ ÷ O₂'],
        'Ratio = √(M of O₂ ÷ M of H₂) = √(32 ÷ 2) = √16 = 4. Light molecules move much faster at the same temperature.', r5),
      pic('γ of a diatomic gas', 'A diatomic gas such as nitrogen has <b>f = 5</b> degrees of freedom at room temperature, so Cv = <b>(5/2)R</b>. Also <b>Cp = Cv + R</b>. What is γ = Cp ÷ Cv?', 1.4, [1, 2, 0.05, 'ratio γ = Cp ÷ Cv'],
        'Cp = (5/2)R + R = (7/2)R, so γ = (7/2) ÷ (5/2) = 7 ÷ 5 = 1.4.', r6),
      chp('Squeezed gas', 'A gas is slowly squeezed to <b>half</b> its volume while its temperature stays the same. What happens to the mean free path of its molecules?',
        ['It becomes half as long', 'It becomes twice as long', 'It stays exactly the same', 'It becomes four times as long'], 1,
        'The same molecules now share half the space, so there are twice as many per cubic metre. A molecule meets another twice as often, so the mean free path is halved.', r7),
      pic('Double the energy', 'A gas is at <b>27 °C</b>. To what temperature, in °C, must it be heated so that the average kinetic energy of its molecules is <b>doubled</b>?', 327, [0, 700, 1, 'temperature for double KE (°C)'],
        '27 °C = 300 K. KE ∝ T, so T must double to 600 K, and 600 − 273 = 327 °C (not 54 °C).', r8) ]);
})();
