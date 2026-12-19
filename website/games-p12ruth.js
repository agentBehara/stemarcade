/* ================= HIGH SCHOOL · Physics · Grade 12 chapter: Rutherford Scattering (syllabus topic H208) =================
   The Grade 12 atoms chapter as NCERT and NGSS/AP teach it: the gold-foil experiment, what most, few and very few alpha
   particles did, the tiny nucleus inside a mostly empty atom (10⁻¹⁵ m against 10⁻¹⁰ m), the distance of closest approach
   from ½mv² = k(Ze)(2e)/r, the impact parameter, why Thomson's model failed, and Bohr's fix.
   Eight rounds: the result of the experiment, how many bounce back in a long run, what "most pass straight through" means,
   the size of an atom if its nucleus were a marble, the closest approach of a 5 MeV alpha, which alpha turns the most,
   why the plum-pudding model failed, and what Bohr changed.
   Animated: alpha particles fly from the source towards the foil (their fate after the foil is never shown), a microscope
   sweeps round the screen, atoms jiggle, an alpha comes in head-on and turns back, alphas come in along three lines and fade
   before the nucleus, an electron circles. Nothing changes at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Physics · Grade 12 · Atoms';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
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

  /* ---- shared drawings ---- */
  const ALPHA = '#e0662a', NUC = '#c0392b';
  const alpha = (ctx, x, y, a = 1) => { ctx.save(); ctx.globalAlpha = a; circ(ctx, x, y, 6, ALPHA, '#fff', 1.5); ctx.restore(); };
  // a beam of alpha particles from x0 to x1 (fading in the last part, so nothing after the target is shown)
  const beam = (ctx, x0, x1, y, n = 7, per = 1.6, spread = 8) => { const t = now(); for (let k = 0; k < n; k++) { const f = fr(t / per + k / n), x = x0 + (x1 - x0) * f; alpha(ctx, x, y + spread * (seed(k + 9) - 0.5) * 2, Math.min(1, (1 - f) / 0.2)); } };
  const tape = (ctx, x, y, w, max, step, v, unit) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x, y - 14, w, 28); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x, y - 14, w, 28);
    for (let s = 0; s <= max + 1e-9; s += step) { const px = x + w * s / max; line(ctx, px, y - 14, px, y - 2, '#8a6d00', 2); U.text(ctx, fmt(s) + (Math.abs(s - max) < 1e-9 ? ' ' + unit : ''), px, y + 30, { size:13, color:'#5a4a00', align:'center' }); }
    const L = w * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x, y - 12, L, 24); line(ctx, x + L, y - 22, x + L, y + 14, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x + L * sh, y - 12, 4, 24); } };
  const gaugeBar = (ctx, x, yb, h, v, max, ticks) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 70, yb - h - 30, 170, h + 60, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, yb - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.004) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, yb - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, yb - h * f * k, 32, 4); }
    ticks.forEach(t => { const y = yb - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const source = (ctx, x, y) => { ctx.fillStyle = '#5d6475'; U.rr(ctx, x - 34, y - 26, 60, 52, 8); ctx.fill(); ctx.fillStyle = '#2b2f3c'; ctx.fillRect(x + 20, y - 5, 12, 10); circ(ctx, x - 6, y, 9, '#9bd36a'); };
  const foil = (ctx, x, y, h) => { const g = ctx.createLinearGradient(x - 3, 0, x + 3, 0); g.addColorStop(0, '#b8860b'); g.addColorStop(0.5, '#ffe28a'); g.addColorStop(1, '#b8860b'); ctx.fillStyle = g; ctx.fillRect(x - 3, y - h / 2, 6, h); };

  /* ---- round pictures ---- */
  // R1: the apparatus from above: source, beam, foil, a round screen; the microscope moves slowly round the screen (the beam stops at the foil)
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); const cx = 300, cy = 305, R = 150, t = now();
    ctx.save(); ctx.setLineDash([4, 6]); circ(ctx, cx, cy, R, null, 'rgba(46,160,90,.7)', 6); ctx.restore(); source(ctx, 90, cy); beam(ctx, 124, cx - 4, cy, 7, 1.8, 6); foil(ctx, cx, cy, 70);
    const a = Math.PI * (0.25 + 1.5 * (0.5 - 0.5 * Math.cos(t * 0.35))), mx = cx + (R + 10) * Math.cos(a), my = cy + (R + 10) * Math.sin(a);
    ctx.save(); ctx.translate(mx, my); ctx.rotate(a); ctx.fillStyle = '#3b3f4c'; U.rr(ctx, -6, -9, 40, 18, 5); ctx.fill(); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(34, -6, 10, 12); ctx.restore(); };
  // R2: the beam on the foil, a backward detector beside the source glowing gently; the student's count on a bar (its own scale)
  const r2 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const cy = 350; source(ctx, 90, cy); beam(ctx, 124, 376, cy, 8, 1.6, 8); foil(ctx, 380, cy, 120);
    const g = 0.35 + 0.2 * Math.sin(now() * 1.3); ctx.save(); ctx.globalAlpha = g; circ(ctx, 120, 262, 26, '#9be3b0'); ctx.restore(); ctx.strokeStyle = '#2e9f5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(120, 262, 22, 0, TAU); ctx.stroke();
    gaugeBar(ctx, 590, 450, 200, v, 1000, [0, 250, 500, 750, 1000]); given(ctx, ['1 : 8000', '2 000 000 α']); };
  // R3: a close-up of the foil: rows of atoms (only their outer boundaries), jiggling; the beam arrives and fades at the foil's face
  const r3 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(); beam(ctx, 40, 236, 305, 6, 1.5, 70);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const x = 270 + c * 52 + (r % 2) * 26 + 2 * Math.sin(t * 2 + r + c * 1.7), y = 175 + r * 52 + 2 * Math.cos(t * 1.7 + c + r * 1.3); ctx.save(); ctx.globalAlpha = 0.55; circ(ctx, x, y, 25, 'rgba(255,214,120,.25)', '#c9a227', 1.5); ctx.restore(); } };
  // R4: a marble-sized nucleus in the middle of a field; a dashed circle (not to scale) for the atom's edge; the student's answer on a km tape
  const r4 = (ctx, v) => { panel(ctx, 24, 196, 676, 300, '#eef6ea'); const cx = 300, cy = 330, t = now();
    ctx.save(); ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 10; circ(ctx, cx, cy, 110, null, 'rgba(58,47,176,.6)', 2.5); ctx.restore(); circ(ctx, cx, cy, 6, NUC, '#fff', 1.5);
    for (let k = 0; k < 3; k++) { const a = t * (0.3 + 0.1 * k) + k * 2, r = 50 + 28 * k; circ(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), 3, BLU); }
    arrow(ctx, cx, cy, cx + 108, cy, VIO, 2); U.text(ctx, '?', cx + 56, cy - 10, { size:18, color:VIO, align:'center' }); tape(ctx, 70, 460, 560, 5, 1, v, 'km');
    given(ctx, [T('atom') + ' ≈ 10⁻¹⁰ m', T('nucleus') + ' ≈ 10⁻¹⁵ m', T('nucleus') + ' → 1 cm']); };
  // R5: a head-on alpha slows as it nears the gold nucleus and turns back (given energy; no scale shown); the student's distance on an fm tape
  const r5 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const ny = 320, nx = 560, x0 = 80, xt = 430, t = now(), u = fr(t / 4 + 0.1), s = Math.sin(Math.PI * u), x = x0 + (xt - x0) * Math.sqrt(s);
    circ(ctx, nx, ny, 26, NUC, '#fff', 2); U.text(ctx, '+79e', nx, ny + 6, { size:15, color:'#fff', align:'center' }); line(ctx, x0, ny, nx - 30, ny, 'rgba(93,100,117,.35)', 1.5);
    alpha(ctx, x, ny); arrow(ctx, x + (u < 0.5 ? 10 : -10), ny - 16, x + (u < 0.5 ? 40 : -40) * (1 - s * 0.85), ny - 16, ALPHA, 2.5); U.text(ctx, '+2e', x, ny + 26, { size:13, color:ALPHA, align:'center' });
    tape(ctx, 70, 452, 560, 100, 20, v, 'fm'); given(ctx, ['KE = 5 MeV', 'Z = 79', 'ke² = 1.44 MeV·fm', 'r = k(Ze)(2e) ÷ KE'], 40, 150, 16); };
  // R6: three alphas come in along parallel lines at different distances b from the nucleus and fade before they reach it
  const r6 = ctx => { panel(ctx, 24, 120, 476, 370); const nx = 400, ny = 330, t = now(); circ(ctx, nx, ny, 12, NUC, '#fff', 2); line(ctx, 40, ny, 480, ny, 'rgba(93,100,117,.3)', 1);
    [[1, 18], [2, 70], [3, 140]].forEach(([n, b], i) => { const y = ny - b; ctx.save(); ctx.setLineDash([5, 6]); line(ctx, 60, y, 300, y, 'rgba(224,102,42,.55)', 2); ctx.restore();
      for (let k = 0; k < 2; k++) { const f = fr(t / 2.4 + k / 2 + i * 0.13); alpha(ctx, 60 + 250 * f, y, Math.min(1, (1 - f) / 0.25)); } U.text(ctx, String(n), 42, y + 6, { size:18, color:INK, align:'center' }); });
    line(ctx, nx + 30, ny, nx + 30, ny - 140, SOFT, 1.5); [18, 70, 140].forEach(b => line(ctx, nx + 24, ny - b, nx + 36, ny - b, SOFT, 1.5)); U.text(ctx, 'b', nx + 46, ny - 70, { size:18, color:SOFT }); };
  // R7: Thomson's model: a sphere of spread-out positive charge with electrons dotted in it; a beam approaches and fades at its edge
  const r7 = ctx => { panel(ctx, 24, 120, 476, 370); const cx = 330, cy = 305, t = now(); const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 120); g.addColorStop(0, 'rgba(240,140,140,.55)'); g.addColorStop(1, 'rgba(240,140,140,.25)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(192,57,43,.5)'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = seed(i + 30) * TAU, r = 95 * Math.sqrt(seed(i + 60)), x = cx + r * Math.cos(a) + 2 * Math.sin(t * 1.5 + i), y = cy + r * Math.sin(a) + 2 * Math.cos(t * 1.3 + i); circ(ctx, x, y, 7, BLU); line(ctx, x - 3, y, x + 3, y, '#fff', 1.5); }
    beam(ctx, 40, 205, cy, 5, 1.6, 50); };
  // R8: an atom with a nucleus and one electron going round a single orbit
  const r8 = ctx => { panel(ctx, 24, 120, 476, 370); const cx = 262, cy = 305, t = now(); circ(ctx, cx, cy, 120, null, 'rgba(74,120,194,.45)', 2); circ(ctx, cx, cy, 14, NUC, '#fff', 2);
    const a = t * 1.2; circ(ctx, cx + 120 * Math.cos(a), cy + 120 * Math.sin(a), 9, BLU, '#fff', 2); };

  /* ================= H208 · Rutherford Scattering ================= */
  G('modern')('H208', 'p12ruth', '🥇', 'Rutherford Scattering', 'Rutherford\'s Gold-Foil Experiment: the Nuclear Atom, Closest Approach ½mv² = k(Ze)(2e)/r, and Bohr\'s Fix',
    'Alpha particles are helium nuclei with a charge of +2e. In 1909 Geiger and Marsden fired a narrow beam of them at a very thin gold foil. A screen around the foil flashed wherever an alpha particle landed, so they could count how many went in each direction. Rutherford explained the results in 1911. Most alpha particles went straight through, a few were turned through small angles, and about 1 in 8000 bounced back by more than 90°. So almost all the mass and all the positive charge of an atom sit in a tiny <b>nucleus</b> about 10⁻¹⁵ m across, while the atom is about 10⁻¹⁰ m across and mostly empty. A head-on alpha stops where its kinetic energy has all turned into electric potential energy: <b>½mv² = k(Ze)(2e)/r₀</b>. The smaller the impact parameter b, the larger the angle of scattering. Thomson\'s model spread the positive charge through the whole atom, so it could never turn an alpha back. Rutherford\'s orbiting electrons should radiate and spiral in, so <b>Bohr</b> proposed that electrons stay only in certain orbits without radiating.',
    'r₀ = k(Ze)(2e) ÷ KE      ke² = 1.44 MeV·fm      1 fm = 10⁻¹⁵ m      atom ÷ nucleus ≈ 10⁻¹⁰ ÷ 10⁻¹⁵ = 10⁵      θ grows as b shrinks',
    'Keep energies in MeV and distances in fm, using ke² = 1.44 MeV·fm. A ratio of powers of ten: subtract the exponents.',
    'Roll marbles at a hidden, heavy round object under a sheet of card. From where the marbles come out, guess its size and place, just as Rutherford did with alpha particles.',
    [ chp('Gold-foil result', 'Geiger and Marsden fired alpha particles at a very thin gold foil and counted where they landed on the screen around it. What did they find?',
        ['Most passed straight; very few bounced back', 'Almost all bounced straight back off the foil', 'All were spread out evenly by small angles', 'None got through, the foil stopped them all'], 1,
        'Most alphas went straight through or were turned only slightly, but about 1 in 8000 bounced back by more than 90°. Rutherford said it was as if a shell had bounced off tissue paper.', r1),
      pic('How many bounce back?', 'About <b>1 in 8000</b> alpha particles bounced back by more than 90°. In a long run of <b>2 000 000</b> alpha particles, about how many bounce back?', 250, [0, 1000, 10, 'alphas bounced back'],
        '2 000 000 ÷ 8000 = 250. Even in a big run only a handful come back, so the target they hit must be tiny.', r2),
      chp('Straight through', 'Most alpha particles passed straight through the gold foil, which is thousands of atoms thick. What does this tell us about the atom?',
        ['The atom is mostly empty space', 'Gold atoms are soft and squashy', 'Alpha particles are too small to hit atoms', 'The foil was full of tiny holes'], 1,
        'An alpha passes thousands of atoms without being turned, so nearly all the space in an atom is empty. The mass and positive charge must be packed into a tiny nucleus.', r3),
      pic('Marble-sized nucleus', 'An atom is about <b>10⁻¹⁰ m</b> across and its nucleus about <b>10⁻¹⁵ m</b>. If the nucleus were a marble <b>1 cm</b> across, how wide would the atom be, in kilometres?', 1, [0, 5, 0.1, 'atom if nucleus = 1 cm (km)'],
        'The atom is 10⁻¹⁰ ÷ 10⁻¹⁵ = 10⁵ times wider. 1 cm × 10⁵ = 100 000 cm = 1000 m = 1 km: a marble in the middle of a field 1 km wide.', r4),
      pic('Closest approach', 'A <b>5 MeV</b> alpha particle (charge 2e) heads straight at a gold nucleus (Z = <b>79</b>). It stops where ½mv² = k(Ze)(2e)/r₀. Using ke² = <b>1.44 MeV·fm</b>, find r₀ in femtometres.', 45.5, [0, 100, 0.5, 'closest approach (fm)'],
        'r₀ = 2 × 79 × 1.44 ÷ 5 = 227.52 ÷ 5 ≈ 45.5 fm. The nucleus must be smaller than this. Doubling the energy would halve r₀.', r5),
      chp('Which turns the most?', 'Three alpha particles with the same energy travel along parallel lines towards a gold nucleus. Their impact parameters b (sideways distances from the nucleus\'s line) are different. Which is scattered through the largest angle?',
        ['Alpha 1, aimed closest to the nucleus', 'Alpha 3, aimed farthest from the nucleus', 'All three turn by the same angle', 'Alpha 2, the one in the middle'], 1,
        'The closer an alpha comes to the nucleus, the stronger the push it feels, so the smallest impact parameter gives the largest scattering angle. b = 0 (head-on) sends it straight back.', r6),
      chp('Thomson\'s model fails', 'In Thomson\'s "plum pudding" model the atom is a ball of positive charge with electrons dotted through it. Why could it not explain the alphas that bounced back?',
        ['Its spread-out charge was too weak', 'It had no electrons to stop the alphas', 'Its atoms were too tightly packed', 'It put all its charge in a tiny nucleus'], 1,
        'With the positive charge spread through the whole atom, the electric push on an alpha is never strong enough to turn it back. Only a tiny, dense nucleus gives such a strong push.', r7),
      chp('Bohr\'s fix', 'In Rutherford\'s atom, an electron circling the nucleus should give out light, lose energy and spiral into the nucleus, so atoms could not last. What did Bohr propose?',
        ['Electrons keep to allowed orbits, no radiation', 'Electrons sit still, right on top of the nucleus', 'The nucleus spins to hold the electrons out', 'Electrons are spread out like a pudding'], 1,
        'Bohr said electrons can stay only in certain allowed orbits, where they do not radiate. Light is given out only when an electron jumps from one allowed orbit to a lower one.', r8) ]);
})();
