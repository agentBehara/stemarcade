/* ================= HIGH SCHOOL · Physics: nuclei (syllabus topic H48) =================
   Six rounds: ratio of nuclear radii, mass defect of helium-4, its binding energy, the most tightly bound
   nucleus from a binding-energy-per-nucleon curve, an α then β⁻ decay chain, energy from one fission.
   Nucleons are drawn as shaded spheres; there is a BE-per-nucleon curve, the Sun and a reactor.
   Canvas words go through T(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Nuclei';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  const card = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- nucleons: shaded spheres; protons red, neutrons blue ---- */
  const PC = '#e0525a', NC = '#5b7fd6';
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const ball = (ctx, x, y, r, col) => { const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, col); g.addColorStop(1, '#2b2350');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  // n nucleons (z of them protons) packed into a disc of radius R; outer ones drawn first so the middle looks nearest
  const nucleus = (ctx, cx, cy, R, n, z) => { const pts = [], r = Math.min(R * 0.98, n === 1 ? R : 1.08 * R / Math.sqrt(n)), Rin = Math.max(0, R - r);
    const t = now(), jg = r * 0.07; for (let i = 0; i < n; i++) { const d = n === 1 ? 0 : Rin * Math.sqrt((i + 0.5) / n), a = i * 2.39996; pts.push([cx + d * Math.cos(a) + jg * Math.sin(t * 4.1 + i * 1.7), cy + d * Math.sin(a) + jg * Math.sin(t * 3.7 + i * 2.9), d]); }
    const isP = i => (i * 37 + 11) % n < z;   // spread the protons through the nucleus
    pts.map((p, i) => [p, i]).sort((a, b) => b[0][2] - a[0][2]).forEach(([p, i]) => ball(ctx, p[0], p[1], r, isP(i) ? PC : NC)); };
  const key = (ctx, x, y) => { ball(ctx, x, y, 9, PC); fit(ctx, T('proton'), x + 16, y + 6, 110, { size:15, color:SOFT }); ball(ctx, x + 140, y, 9, NC); fit(ctx, T('neutron'), x + 156, y + 6, 110, { size:15, color:SOFT }); };
  const arrow = (ctx, x1, y1, x2, y2, col = INK, lw = 3) => { line(ctx, x1, y1, x2, y2, col, lw); const a = Math.atan2(y2 - y1, x2 - x1), s = 12; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - s * Math.cos(a - 0.45), y2 - s * Math.sin(a - 0.45)); ctx.lineTo(x2 - s * Math.cos(a + 0.45), y2 - s * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };

  /* ---- round pictures ---- */
  // 1: two nuclei made of spheres, drawn the same size on purpose, with the radius rule
  const sizes = ctx => { nucleus(ctx, 140, 220, 82, 27, 13); nucleus(ctx, 390, 220, 82, 64, 30);
    fit(ctx, T('aluminium-27'), 140, 336, 220, { align:'center', size:19, color:INK }); fit(ctx, T('zinc-64'), 390, 336, 220, { align:'center', size:19, color:INK });
    U.text(ctx, 'A = 27', 140, 362, { align:'center', size:17, color:VIO }); U.text(ctx, 'A = 64', 390, 362, { align:'center', size:17, color:VIO });
    fit(ctx, T('drawings not to scale'), 265, 120, 440, { align:'center', size:15, color:SOFT });
    card(ctx, 60, 380, 410, 80); U.text(ctx, 'R = R₀ A^(1/3)', 265, 414, { align:'center', size:22, color:VIO }); U.text(ctx, 'R₀ ≈ 1.2 fm', 265, 446, { align:'center', size:17, color:SOFT });
    key(ctx, 160, 486); };

  // 2: free protons and neutrons with their masses, the bound helium-4 nucleus, and a "missing mass" block that follows the slider
  const defect = (ctx, v) => { const fr = [[80, 150, PC], [170, 150, PC], [80, 245, NC], [170, 245, NC]];
    fr.forEach(([x, y, c]) => ball(ctx, x, y, 26, c));
    U.text(ctx, '1.007 u', 125, 112, { align:'center', size:16, color:PC }); U.text(ctx, '1.009 u', 125, 296, { align:'center', size:16, color:NC });
    fit(ctx, T('separate nucleons'), 125, 322, 220, { align:'center', size:16, color:SOFT });
    arrow(ctx, 240, 200, 370, 200, INK, 4); fit(ctx, T('bind'), 305, 186, 120, { align:'center', size:16, color:SOFT });
    // energy given off when they bind: glow grows with the missing mass
    const glow = 10 + v * 900; ctx.fillStyle = 'rgba(255,190,60,.28)'; ctx.beginPath(); ctx.arc(470, 200, Math.min(130, 42 + glow * 0.5), 0, 7); ctx.fill();
    nucleus(ctx, 470, 200, 42, 4, 2); U.text(ctx, 'M = 4.002 u', 470, 276, { align:'center', size:17, color:INK }); fit(ctx, T('helium-4 nucleus'), 470, 302, 200, { align:'center', size:16, color:SOFT });
    card(ctx, 40, 344, 640, 140);
    U.text(ctx, 'Z m_p + N m_n = 2 × 1.007 + 2 × 1.009', 64, 380, { size:19, color:INK });
    U.text(ctx, 'M = 4.002 u', 64, 414, { size:19, color:INK });
    fit(ctx, T('missing mass') + ' Δm = ' + v.toFixed(3) + ' u', 64, 456, 330, { size:19, color:ORG });
    ctx.fillStyle = ORG; const w = Math.max(2, v * 1300); U.rr(ctx, 410, 440, Math.min(250, w), 24, 6); ctx.fill(); };

  // 3: the Sun turns hydrogen into helium; the energy bar follows the slider
  const sun = (ctx, v) => { const cx = 170, cy = 300, R = 118;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + now() * 0.15; line(ctx, cx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a), cx + (R + 40) * Math.cos(a), cy + (R + 40) * Math.sin(a), '#f4a623', 5); }
    const g = ctx.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R); g.addColorStop(0, '#fff6c0'); g.addColorStop(0.6, '#ffc93c'); g.addColorStop(1, '#f08a24'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    nucleus(ctx, cx, cy, 36, 4, 2); fit(ctx, T('helium-4 forms in the core'), cx, cy + R + 66, 300, { align:'center', size:16, color:SOFT });
    card(ctx, 340, 210, 230, 130); U.text(ctx, 'Δm = 0.030 u', 455, 252, { align:'center', size:20, color:INK }); U.text(ctx, '1 u → 931 MeV', 455, 292, { align:'center', size:19, color:VIO });
    fit(ctx, T('helium-4'), 455, 324, 200, { align:'center', size:15, color:SOFT });
    // bar: 0–60 MeV
    const bx = 620, by = 480, H0 = 260, h = H0 * v / 60; ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.strokeRect(bx, by - H0, 60, H0);
    ctx.fillStyle = ORG; ctx.fillRect(bx, by - h, 60, h); for (let e = 0; e <= 60; e += 20) { line(ctx, bx - 8, by - H0 * e / 60, bx, by - H0 * e / 60, SOFT, 2); U.text(ctx, String(e), bx - 12, by - H0 * e / 60 + 5, { align:'right', size:13, color:SOFT }); }
    fit(ctx, T('binding energy (MeV)'), bx + 30, by - H0 - 14, 200, { align:'center', size:14, color:SOFT });
    card(ctx, 720, 300, 210, 110); fit(ctx, T('per nucleon'), 825, 336, 190, { align:'center', size:16, color:SOFT });
    U.text(ctx, fmt(v) + ' ÷ 4 = ' + fmt(v / 4), 825, 378, { align:'center', size:20, color:INK }); U.text(ctx, 'MeV', 825, 402, { align:'center', size:14, color:SOFT }); };

  // 4: binding energy per nucleon against A, with a table of total binding energies
  const BEA = [[1, 0], [2, 1.11], [3, 2.6], [4, 7.07], [6, 5.33], [7, 5.6], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [62, 8.79], [90, 8.71], [120, 8.51], [150, 8.3], [180, 8.05], [208, 7.87], [238, 7.57]];
  const curve = ctx => { const x0 = 92, y0 = 300, W = 400, Hh = 190, X = a => x0 + W * a / 240, Y = e => y0 - Hh * e / 10;
    line(ctx, x0, y0, x0 + W + 10, y0, SOFT, 2); line(ctx, x0, y0, x0, y0 - Hh - 10, SOFT, 2);
    for (let a = 0; a <= 240; a += 60) { line(ctx, X(a), y0, X(a), y0 + 6, SOFT, 2); U.text(ctx, String(a), X(a), y0 + 22, { align:'center', size:13, color:SOFT }); }
    for (let e = 0; e <= 10; e += 2) { line(ctx, x0 - 6, Y(e), x0, Y(e), SOFT, 2); U.text(ctx, String(e), x0 - 10, Y(e) + 5, { align:'right', size:13, color:SOFT });
      if (e) { ctx.strokeStyle = '#e6e0f6'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, Y(e)); ctx.lineTo(x0 + W, Y(e)); ctx.stroke(); } }
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); BEA.forEach(([a, e], i) => i ? ctx.lineTo(X(a), Y(e)) : ctx.moveTo(X(a), Y(e))); ctx.stroke();
    fit(ctx, T('mass number A'), x0 + W / 2, y0 + 44, 300, { align:'center', size:15, color:SOFT });
    ctx.save(); ctx.translate(34, y0 - Hh / 2); ctx.rotate(-Math.PI / 2); fit(ctx, T('BE per nucleon (MeV)'), 0, 0, 220, { align:'center', size:14, color:SOFT }); ctx.restore();
    fit(ctx, T('fusion'), X(40), Y(3.3), 90, { align:'center', size:15, color:ORG }); arrow(ctx, X(18), Y(2.4), X(62), Y(2.4), ORG, 2);
    fit(ctx, T('fission'), X(200), Y(5.6), 110, { align:'center', size:15, color:ORG }); arrow(ctx, X(236), Y(4.8), X(150), Y(4.8), ORG, 2);
    { const q = (now() * 0.5) % 1; ctx.globalAlpha = Math.min(1, 5 * (1 - q)); dot(ctx, X(18) + q * (X(56) - X(18)), Y(2.4), ORG, 4.5); dot(ctx, X(236) - q * (X(236) - X(156)), Y(4.8), ORG, 4.5); ctx.globalAlpha = 1; }
    const tx = 60, ty = 362; card(ctx, tx, ty, 430, 136);
    U.text(ctx, T('nucleus'), tx + 75, ty + 26, { align:'center', size:15, color:VIO }); U.text(ctx, 'A', tx + 210, ty + 26, { align:'center', size:15, color:VIO }); fit(ctx, T('total BE (MeV)'), tx + 350, ty + 26, 150, { align:'center', size:15, color:VIO });
    [['He-4', 4, 28], ['O-16', 16, 128], ['Fe-56', 56, 492], ['U-238', 238, 1802]].forEach(([n, a, e], k) => { const y = ty + 52 + k * 24;
      U.text(ctx, n, tx + 75, y, { align:'center', size:16, color:INK }); U.text(ctx, String(a), tx + 210, y, { align:'center', size:16, color:INK }); U.text(ctx, String(e), tx + 350, y, { align:'center', size:16, color:INK }); }); };

  // 5: α then β⁻ decay; the final nucleus and a Z number line follow the slider
  const SYM = { 84:'Po', 85:'At', 86:'Rn', 87:'Fr', 88:'Ra', 89:'Ac', 90:'Th', 91:'Pa', 92:'U', 93:'Np', 94:'Pu', 95:'Am', 96:'Cm' };
  const chain = (ctx, v) => { const y = 230;
    nucleus(ctx, 100, y, 56, 30, 12); U.text(ctx, '²³⁸U', 100, y + 88, { align:'center', size:20, color:INK }); U.text(ctx, 'Z = 92', 100, y + 112, { align:'center', size:16, color:VIO });
    arrow(ctx, 168, y, 262, y, INK, 3); U.text(ctx, 'α', 215, y - 18, { align:'center', size:22, color:ORG }); nucleus(ctx, 215, y - 62, 15, 4, 2);
    nucleus(ctx, 330, y, 55, 30, 12); U.text(ctx, '?', 330, y + 88, { align:'center', size:22, color:ORG }); fit(ctx, T('daughter'), 330, y + 112, 140, { align:'center', size:15, color:SOFT });
    arrow(ctx, 396, y, 490, y, INK, 3); U.text(ctx, 'β⁻', 443, y - 18, { align:'center', size:22, color:ORG }); ball(ctx, 443, y - 54, 7, '#f2c14e'); U.text(ctx, 'e⁻', 458, y - 48, { size:14, color:SOFT });
    nucleus(ctx, 560, y, 55, 30, 12); const s = SYM[v] || '';
    U.text(ctx, (s ? s + ' ' : '') + '(Z = ' + fmt(v) + ')', 560, y + 88, { align:'center', size:20, color:INK }); fit(ctx, T('final nucleus'), 560, y + 112, 160, { align:'center', size:15, color:SOFT });
    // Z number line
    const x0 = 90, x1 = 870, Xz = z => x0 + (x1 - x0) * (z - 84) / 12, yl = 420; line(ctx, x0 - 10, yl, x1 + 10, yl, SOFT, 2);
    for (let z = 84; z <= 96; z++) { line(ctx, Xz(z), yl - 6, Xz(z), yl + 6, SOFT, 2); U.text(ctx, String(z), Xz(z), yl + 26, { align:'center', size:14, color:SOFT }); U.text(ctx, SYM[z], Xz(z), yl + 46, { align:'center', size:13, color:SOFT }); }
    fit(ctx, T('atomic number Z'), (x0 + x1) / 2, yl + 72, 300, { align:'center', size:14, color:SOFT });
    dot(ctx, Xz(92), yl, VIO, 9); fit(ctx, T('start'), Xz(92), yl - 16, 90, { align:'center', size:14, color:VIO });
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(Xz(v), yl - 8); ctx.lineTo(Xz(v) - 9, yl - 26); ctx.lineTo(Xz(v) + 9, yl - 26); ctx.closePath(); ctx.fill(); };

  // 6: a reactor core and one fission; the energy bar follows the slider
  const reactor = (ctx, v) => { const vx = 40, vy = 110, vw = 220, vh = 360;
    ctx.fillStyle = '#dfe6f2'; U.rr(ctx, vx, vy, vw, vh, 40); ctx.fill(); ctx.strokeStyle = '#6b7690'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgba(80,150,230,.35)'; U.rr(ctx, vx + 14, vy + 70, vw - 28, vh - 84, 28); ctx.fill();
    for (let i = 0; i < 5; i++) { const x = vx + 36 + i * 38; ctx.fillStyle = '#7d8aa6'; ctx.fillRect(x, vy + 110, 14, 200); ctx.fillStyle = '#f0b35a'; ctx.fillRect(x + 2, vy + 120, 10, 180); }
    for (let i = 0; i < 4; i++) { const x = vx + 55 + i * 38; ctx.fillStyle = '#4a4560'; ctx.fillRect(x, vy + 10, 8, 150); }
    fit(ctx, T('reactor core'), vx + vw / 2, vy + vh + 26, 220, { align:'center', size:15, color:SOFT });
    fit(ctx, T('fuel rods'), vx + vw / 2, vy + vh - 26, 180, { align:'center', size:14, color:INK });
    fit(ctx, T('control rods'), vx + vw / 2, vy - 8, 220, { align:'center', size:14, color:INK });
    // one fission
    const y = 220, q = (now() * 0.6) % 1; arrow(ctx, 312, y, 350, y, INK, 2); ball(ctx, 284 + 50 * q, y, 9, NC); nucleus(ctx, 400, y, 44, 30, 12); fit(ctx, T('uranium-235'), 400, y + 70, 150, { align:'center', size:15, color:SOFT });
    arrow(ctx, 450, y, 500, y, INK, 3);
    nucleus(ctx, 560, y - 50, 32, 18, 7); nucleus(ctx, 560, y + 54, 28, 14, 6);
    fit(ctx, T('barium'), 600, y - 66, 100, { size:14, color:SOFT }); fit(ctx, T('krypton'), 596, y + 62, 100, { size:14, color:SOFT });
    [[640, y - 14, -0.4], [668, y + 6, 0], [646, y + 30, 0.5]].forEach(([x, yy, a]) => ball(ctx, x + 22 * q * Math.cos(a), yy + 22 * q * Math.sin(a), 8, NC)); fit(ctx, '3 n', 678, y + 34, 50, { size:14, color:NC });
    card(ctx, 290, 312, 400, 70); U.text(ctx, T('before') + ': 236.05 u', 310, 342, { size:17, color:INK }); U.text(ctx, T('after') + ': 235.85 u', 310, 370, { size:17, color:INK });
    U.text(ctx, '1 u = 931 MeV', 680, 360, { align:'right', size:15, color:VIO });
    // energy bar 0–400 MeV
    const bx = 290, by = 420, W = 620, w = W * v / 400; ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, W, 30); ctx.fillStyle = ORG; ctx.fillRect(bx, by, w, 30);
    for (let e = 0; e <= 400; e += 100) { line(ctx, bx + W * e / 400, by + 30, bx + W * e / 400, by + 38, SOFT, 2); U.text(ctx, String(e), bx + W * e / 400, by + 54, { align:'center', size:13, color:SOFT }); }
    fit(ctx, T('energy released (MeV)'), bx + W, by - 10, 300, { align:'right', size:14, color:SOFT }); };

  /* ================= H48 · Nuclei ================= */
  G('modern')('H48', 'hsnuke', '☢️', 'Nuclear Energy Lab', 'Nuclei: Size, Binding Energy, Fission & Fusion',
    'A nucleus is a tight ball of protons and neutrons (<b>nucleons</b>). Its radius grows as <b>R = R₀A^(1/3)</b>, so every nucleus has about the same density. A nucleus has less mass than its separate nucleons; this <b>mass defect</b> Δm, turned into energy by E = Δm c² (1 u = 931 MeV), is the <b>binding energy</b>. <b>Binding energy per nucleon</b> is highest near iron-56, so splitting a heavy nucleus (<b>fission</b>) and joining light nuclei (<b>fusion</b>) both release energy. In <b>α decay</b> A falls by 4 and Z by 2; in <b>β⁻ decay</b> Z rises by 1 and A stays the same.',
    'R = R₀A^(1/3), R₀ ≈ 1.2 fm      Δm = Z m_p + N m_n − M      BE = Δm × 931 MeV per u      BE per nucleon = BE ÷ A      α decay: A − 4, Z − 2      β⁻ decay: Z + 1',
    'Keep masses in u to three decimals until the last step, then multiply by 931 to get MeV. To compare how tightly nuclei are bound, divide the binding energy by A. In a decay chain, track A and Z separately.',
    'Look up how much fuel a large nuclear power station uses in a year and how much coal a coal station of the same power burns. The nuclear plant needs tens of tonnes of fuel instead of millions of tonnes of coal, because one fission releases millions of times more energy than burning one carbon atom.',
    [ chp('Nuclear sizes', 'The radius of a nucleus grows as <b>R = R₀A^(1/3)</b>. What is the ratio of the radius of a <b>zinc-64</b> nucleus to that of an <b>aluminium-27</b> nucleus?', ['4 : 3', '64 : 27', '16 : 9', '1 : 1'], 1,
        'R grows as the cube root of A: ∛64 = 4 and ∛27 = 3, so the radii are in the ratio 4 : 3. The ratio 64 : 27 belongs to the volumes, because every nucleus has about the same density.', sizes),
      pic('Missing mass', 'Helium-4 has <b>2 protons</b> and <b>2 neutrons</b>, with m_p = <b>1.007 u</b>, m_n = <b>1.009 u</b> and nucleus mass M = <b>4.002 u</b>. Find the <b>mass defect</b> Δm = Z m_p + N m_n − M.', 0.03, [0, 0.2, 0.01, 'mass defect Δm (u)'],
        'The separate nucleons have 2 × 1.007 + 2 × 1.009 = 2.014 + 2.018 = 4.032 u. Δm = 4.032 − 4.002 = 0.030 u: the bound nucleus is lighter than its parts.', defect),
      pic('Energy of the Sun', 'In the core of the Sun, nucleons end up bound in helium-4 with a mass defect of <b>Δm = 0.030 u</b>. Using <b>1 u = 931 MeV</b>, what is the <b>binding energy</b> of helium-4, to the nearest MeV?', 28, [0, 60, 1, 'binding energy (MeV)'],
        'BE = Δm × 931 = 0.030 × 931 = 27.93 ≈ 28 MeV. That is about 7 MeV for each of the 4 nucleons, millions of times more than the energy of a chemical bond.', sun),
      chp('Most tightly bound', 'Total binding energies: <b>He-4</b> 28 MeV, <b>O-16</b> 128 MeV, <b>Fe-56</b> 492 MeV, <b>U-238</b> 1802 MeV. Which nucleus has the <b>largest binding energy per nucleon</b>, so it is the most stable?', ['Helium-4', 'Oxygen-16', 'Iron-56', 'Uranium-238'], 3,
        'Divide by A: 28 ÷ 4 = 7.0, 128 ÷ 16 = 8.0, 492 ÷ 56 ≈ 8.8 and 1802 ÷ 238 ≈ 7.6 MeV. Iron-56 sits near the peak of the curve; uranium has the most binding energy in total but less per nucleon.', curve),
      pic('Decay chain', 'A <b>uranium-238</b> nucleus (Z = 92) emits an <b>α particle</b>, and the new nucleus then emits a <b>β⁻ particle</b>. What is the <b>atomic number Z</b> of the final nucleus?', 91, [84, 96, 1, 'atomic number Z'],
        'The α particle takes away 2 protons and 2 neutrons: A = 238 − 4 = 234 and Z = 92 − 2 = 90 (thorium). In β⁻ decay a neutron turns into a proton, so A stays 234 and Z = 90 + 1 = 91 (protactinium).', chain),
      pic('Splitting uranium', 'In a reactor, a neutron splits a <b>uranium-235</b> nucleus into barium, krypton and <b>3 neutrons</b>. Total mass: <b>236.05 u</b> before and <b>235.85 u</b> after. How much <b>energy</b> is released, to the nearest MeV?', 186, [0, 400, 1, 'energy released (MeV)'],
        'Mass lost = 236.05 − 235.85 = 0.20 u. E = 0.20 × 931 = 186.2 ≈ 186 MeV for one fission; in the reactor this becomes heat that boils water to drive a turbine.', reactor) ]);
})();
