/* ================= HIGH SCHOOL · Physics · Electromagnetic waves and Maxwell's laws in words (syllabus topic H59) =================
   Light Wave Builder: a travelling electromagnetic wave drawn in oblique 3-D, with the electric field E (red, up and down)
   and the magnetic field B (blue, in and out of the page) swinging in step, and a small E, B, c triad.
   Six rounds: direction of travel from E × B, reading λ off a frozen snapshot, f = c/λ, B₀ = E₀/c,
   naming Faraday's law from plain words, and Maxwell's addition (a changing E field makes a B field).
   Spectrum Explorer (hsemspec) covers the spectrum, photon energy and a 100 MHz FM wave, so those are not repeated here.
   Words drawn on the canvas go through T(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Electromagnetic Waves · Maxwell\'s Equations in Words';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const TAU = Math.PI * 2, ER = '#d9473f', BB = '#2f62d0', ERa = 'rgba(217,71,58,.45)', BBa = 'rgba(47,98,208,.45)';
  const caption = (ctx, s, x, y, col = SOFT, size = 14, align = 'left') => txt(ctx, T(s), x, y, col, size, align);

  /* ---- oblique 3-D: x along the axis (right), y up, z out of the page (drawn slanting down-left) ---- */
  const P = (ox, oy, X, Y, Z) => [ox + X - 0.4 * Z, oy - Y + 0.4 * Z];
  // a wave along the axis from ox to ox + len; field value cos(2π s/lam − ph): ph growing with time moves the wave to the right (+x)
  const wave3d = (ctx, o) => { const { ox, oy, len, lam, ph, Ea, Ba } = o, f = s => Math.cos(TAU * s / lam - ph);
    // the faint plane in which B swings, and the axis of travel
    ctx.fillStyle = 'rgba(47,98,208,.06)'; ctx.beginPath(); [[0, -Ba], [len, -Ba], [len, Ba], [0, Ba]].forEach(([s, z], i) => { const p = P(ox, oy, s, 0, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
    const ac = o.axis || INK; line(ctx, ox, oy, ox + len, oy, ac, 2); U.arrow(ctx, ox + len - 4, oy, ox + len + 34, oy, ac, 3);
    const n = Math.round(len / (lam / 8));
    for (let i = 0; i <= n; i++) { const s = len * i / n, v = f(s), pe = P(ox, oy, s, Ea * v, 0), pb = P(ox, oy, s, 0, Ba * v);
      line(ctx, ox + s, oy, pe[0], pe[1], ERa, 2); line(ctx, ox + s, oy, pb[0], pb[1], BBa, 2); }
    const curve = (col, g) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 240; i++) { const s = len * i / 240, p = g(s, f(s)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); };
    curve(ER, (s, v) => P(ox, oy, s, Ea * v, 0)); curve(BB, (s, v) => P(ox, oy, s, 0, Ba * v)); };
  // the small axis triad: E up, B out of the page, c along the axis
  const triad = (ctx, x, y) => { const b = P(x, y, 0, 0, 52);
    U.arrow(ctx, x, y, x, y - 50, ER, 3); U.arrow(ctx, x, y, b[0], b[1], BB, 3); U.arrow(ctx, x, y, x + 52, y, INK, 3); dot(ctx, x, y, INK, 3);
    const q = (now() * 0.6) % 1; ctx.globalAlpha = Math.min(1, 4 * (1 - q)); dot(ctx, x + 8 + q * 36, y, '#f2b632', 4.5); ctx.globalAlpha = 1;
    txt(ctx, 'E', x - 6, y - 56, ER, 17, 'right'); txt(ctx, 'B', b[0] - 8, b[1] + 6, BB, 17, 'right'); txt(ctx, 'c', x + 58, y + 6, INK, 17);
    caption(ctx, 'B: out of the page', x - 34, y + 50, BB, 13); };

  // chp: a four-way choice with the picture on the left (x 0–500) and the option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = 'ABCD'[i] + '   ' + T(o); let z = 20; while (z > 12) { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= 372) break; z--; }
      U.text(ctx, s, 540, y + 45, { size:z, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- B into / out of the page symbols ---- */
  const into = (ctx, x, y, R, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); const d = R * 0.6; line(ctx, x - d, y - d, x + d, y + d, col, 2); line(ctx, x + d, y - d, x - d, y + d, col, 2); };
  const outof = (ctx, x, y, R, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); dot(ctx, x, y, col, Math.max(2, R * 0.3)); };

  /* R1: a flat, frozen snapshot: E up and down in the page, B shown at each point as into (⊗) or out of (⊙) the page */
  const r1 = ctx => { const x0 = 40, x1 = 470, y = 270, lam = 200, A = 80, f = s => Math.cos(TAU * (s - 30) / lam);
    line(ctx, x0, y, x1, y, INK, 2);
    for (let s = 0; s <= x1 - x0 + 0.1; s += lam / 8) { const v = f(s); if (Math.abs(v) > 0.05) U.arrow(ctx, x0 + s, y, x0 + s, y - A * v, ER, 2); }
    ctx.strokeStyle = ER; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const s = (x1 - x0) * i / 200; i ? ctx.lineTo(x0 + s, y - A * f(s)) : ctx.moveTo(x0, y - A * f(0)); } ctx.stroke();
    txt(ctx, 'E', x0 + 30 + 12, y - A - 8, ER, 22);
    // B at the same points, in a row underneath (same x positions)
    const yb = 395; txt(ctx, 'B', x0 - 22, yb + 7, BB, 20, 'center');
    for (let s = 0; s <= x1 - x0 + 0.1; s += lam / 8) { const v = f(s), R = 3 + 5 * Math.abs(v); if (Math.abs(v) < 0.05) { dot(ctx, x0 + s, yb, '#b9c3e0', 3); continue; } (v > 0 ? into : outof)(ctx, x0 + s, yb, R, BB); }
    // the legend and the unknown direction
    into(ctx, 60, 460, 10, BB); caption(ctx, 'into the page', 78, 466, INK, 15); outof(ctx, 270, 460, 10, BB); caption(ctx, 'out of the page', 288, 466, INK, 15);
    const gr = 8 * Math.sin(now() * 2.4); U.arrow(ctx, 230, 150, 120 - gr, 150, VIO, 3); U.arrow(ctx, 270, 150, 380 + gr, 150, VIO, 3); txt(ctx, '?', 250, 160, VIO, 30, 'center');
    caption(ctx, 'snapshot: frozen in time', 470, 500, SOFT, 13, 'right'); };

  /* R2: a frozen snapshot over a metre ruler (90 px per metre); the slider stretches the bracket, the wave stays the same (λ = 2.5 m) */
  const PXM = 90;
  const r2 = (ctx, v) => { const ox = 80, oy = 290, len = 6 * PXM;
    wave3d(ctx, { ox, oy, len, lam: 2.5 * PXM, ph: 0, Ea: 85, Ba: 70 });
    // ruler
    const ry = 420; line(ctx, ox, ry, ox + len, ry, INK, 2);
    for (let k = 0; k <= 12; k++) { const x = ox + k * PXM / 2, whole = k % 2 === 0; line(ctx, x, ry, x, ry - (whole ? 14 : 8), INK, 2); if (whole) txt(ctx, String(k / 2), x, ry + 20, SOFT, 14, 'center'); }
    for (let k = 0; k < 60; k++) { const x = ox + k * PXM / 10; line(ctx, x, ry, x, ry - 4, SOFT, 1); }
    txt(ctx, 'm', ox + len + 16, ry + 20, SOFT, 14);
    // the measuring bracket from the 0 mark, with guide lines down to the ruler
    const bx = ox + v * PXM, by = 175; ctx.setLineDash([5, 5]); line(ctx, ox, by, ox, ry, '#9a8fd0', 1.5); line(ctx, bx, by, bx, ry, '#9a8fd0', 1.5); ctx.setLineDash([]);
    line(ctx, ox, by, bx, by, VIO, 3); line(ctx, ox, by - 10, ox, by + 10, VIO, 3); line(ctx, bx, by - 10, bx, by + 10, VIO, 3); txt(ctx, 'λ', (ox + bx) / 2, by - 10, VIO, 20, 'center');
    triad(ctx, 790, 300); caption(ctx, 'snapshot: frozen in time', ox, 480, SOFT, 14); };

  /* R3: the wave travelling (λ = 2.5 m stated), and a radio tuner whose needle follows the slider (0–300 MHz) */
  const r3 = (ctx, v) => { const ox = 60, oy = 270;
    wave3d(ctx, { ox, oy, len: 585, lam: 2.5 * 52, ph: now() * 2.2, Ea: 70, Ba: 45 });
    txt(ctx, 'λ = 2.5 m', 70, 150, INK, 20); txt(ctx, 'c = 3 × 10⁸ m/s', 250, 150, INK, 20); caption(ctx, 'animation slowed down', 70, 180, SOFT, 13);
    triad(ctx, 790, 300);
    // tuner
    const tx = 90, tw = 780, ty = 420; ctx.fillStyle = '#2b2f3a'; U.rr(ctx, tx - 30, ty - 40, tw + 60, 98, 14); ctx.fill();
    ctx.fillStyle = '#f6efd8'; U.rr(ctx, tx - 14, ty - 28, tw + 28, 56, 8); ctx.fill();
    for (let m = 0; m <= 300; m += 10) { const x = tx + tw * m / 300, big5 = m % 50 === 0; line(ctx, x, ty - 22, x, ty - 22 + (big5 ? 16 : 8), INK, big5 ? 2 : 1); if (big5) txt(ctx, String(m), x, ty + 16, INK, 13, 'center'); }
    const nx = tx + tw * Math.max(0, Math.min(300, v)) / 300; line(ctx, nx, ty - 30, nx, ty + 30, '#d9473f', 3);
    caption(ctx, 'radio tuner', tx - 14, ty + 50, '#e7e9f2', 13); txt(ctx, 'MHz', tx + tw + 14, ty + 50, '#e7e9f2', 13, 'right'); };

  /* R4: E₀ = 6 V/m fixed (15 px per V/m); the B curve's height follows the slider (25 px per 10⁻⁸ T), with scale bars */
  const r4 = (ctx, v) => { const ox = 140, oy = 280;
    wave3d(ctx, { ox, oy, len: 500, lam: 200, ph: now() * 2.2, Ea: 6 * 15, Ba: Math.max(0, v) * 25 });
    txt(ctx, 'E₀ = 6 V/m', 60, 150, ER, 20); txt(ctx, 'c = 3 × 10⁸ m/s', 250, 150, INK, 20);
    triad(ctx, 790, 300);
    // scale bars
    const sx = 70, sy = 470; line(ctx, sx, sy, sx, sy - 30, ER, 4); txt(ctx, T('scale') + ': 2 V/m', sx + 12, sy - 8, ER, 14);
    const q = P(300, sy - 10, 0, 0, 25); line(ctx, 300, sy - 10, q[0], q[1], BB, 4); txt(ctx, T('scale') + ': 1 × 10⁻⁸ T', 312, sy, BB, 14); };

  /* R5: a magnet moving in and out of a wire loop; dashed loops of induced electric field whose sense flips with the motion */
  const r5 = ctx => { const t = now(), u = Math.sin(t * 2.2), vel = Math.cos(t * 2.2), cx = 330, cy = 300;
    // magnet on the axis, N end facing the loop
    const mx = 150 + 50 * u; ctx.fillStyle = '#d9473f'; U.rr(ctx, mx, cy - 22, 70, 44, 5); ctx.fill(); ctx.fillStyle = '#3a64c8'; U.rr(ctx, mx - 70, cy - 22, 70, 44, 5); ctx.fill();
    txt(ctx, 'N', mx + 35, cy + 8, '#fff', 22, 'center'); txt(ctx, 'S', mx - 35, cy + 8, '#fff', 22, 'center');
    U.arrow(ctx, mx - 30, cy + 46, mx + 40, cy + 46, SOFT, 2); U.arrow(ctx, mx + 40, cy + 46, mx - 30, cy + 46, SOFT, 2); caption(ctx, 'moving magnet', mx + 5, cy + 72, SOFT, 14, 'center');
    // the wire loop and a small lamp that glows with the speed of the magnet
    ctx.strokeStyle = '#c8742c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(cx, cy, 34, 96, 0, 0, 7); ctx.stroke();
    const g = Math.abs(vel); ctx.fillStyle = 'rgba(255,214,90,' + (0.1 + 0.6 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(cx, cy - 96, 14 + 12 * g, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff8dc'; ctx.beginPath(); ctx.arc(cx, cy - 96, 11, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // induced electric field loops around the axis
    [[60, 150], [84, 200]].forEach(([rx, ry], i) => { const ex = cx + 60 + i * 50; ctx.strokeStyle = 'rgba(123,92,255,' + (0.25 + 0.6 * g).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.setLineDash([7, 6]);
      ctx.beginPath(); ctx.ellipse(ex, cy, rx * 0.4, ry * 0.75, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      if (g > 0.2) { const d = vel > 0 ? 1 : -1; U.arrow(ctx, ex - 8 * d, cy - ry * 0.75, ex + 8 * d, cy - ry * 0.75, VIO, 2); U.arrow(ctx, ex + 8 * d, cy + ry * 0.75, ex - 8 * d, cy + ry * 0.75, VIO, 2); } });
    line(ctx, 40, cy, 490, cy, '#c9cbe0', 1);
    caption(ctx, 'induced electric field', 480, 470, VIO, 15, 'right'); };

  /* R6: a light wave far out in empty space, far from the aerial that sent it */
  const stars = [[40, 150], [120, 190], [215, 215], [300, 205], [430, 200], [470, 230], [60, 330], [180, 420], [330, 440], [450, 390], [250, 250], [90, 250], [390, 300]];
  const r6 = ctx => { ctx.fillStyle = '#141a33'; U.rr(ctx, 20, 120, 470, 380, 16); ctx.fill();
    stars.forEach(([x, y], i) => dot(ctx, x, y, '#e8ecff', 1 + (i % 3) * 0.6));
    // a tiny aerial far away on the left
    line(ctx, 46, 470, 46, 418, '#aab2d8', 2); line(ctx, 36, 470, 56, 470, '#aab2d8', 2); dot(ctx, 46, 416, '#aab2d8', 3); caption(ctx, 'aerial', 62, 474, '#aab2d8', 12);
    ctx.save(); ctx.beginPath(); ctx.rect(20, 120, 470, 380); ctx.clip();
    ctx.globalAlpha = 0.95; wave3d(ctx, { ox: 90, oy: 300, len: 330, lam: 120, ph: now() * 2.2, Ea: 70, Ba: 40, axis: '#aab2d8' }); ctx.globalAlpha = 1; ctx.restore();
    caption(ctx, 'empty space, far from the aerial', 470, 140 + 8, '#e8ecff', 14, 'right'); };

  /* ================= H59 · Light wave builder ================= */
  G('wave')('H59', 'hslight', '〰️', 'Light Wave Builder', 'Electromagnetic Waves: E ⊥ B ⊥ v, c = fλ, E₀/B₀ = c',
    'Light, radio waves and X-rays are all <b>electromagnetic waves</b>: an electric field <b>E</b> and a magnetic field <b>B</b> that swing <b>in step</b>, at right angles to each other and to the direction of travel, so <b>E ⊥ B ⊥ v</b> and the wave moves along <b>E × B</b>. In vacuum every such wave travels at <b>c = 3 × 10⁸ m/s</b>, with <b>c = fλ</b>, and the peak fields obey <b>E₀/B₀ = c</b>. Maxwell\'s four laws in plain words: charges make electric fields (<b>Gauss\'s law</b>); there are no single magnetic poles (<b>Gauss\'s law for magnetism</b>); a changing magnetic field makes an electric field (<b>Faraday\'s law</b>); and currents <b>and changing electric fields</b> make magnetic fields (<b>Ampère–Maxwell law</b>). Maxwell\'s addition, the <b>displacement current</b>, lets each changing field create the other, so the wave keeps itself going through empty space.',
    'v along E × B      E ⊥ B ⊥ v      c = fλ      f = c/λ      E₀/B₀ = c      c = 3 × 10⁸ m/s',
    'Point the fingers of your right hand along E and curl them towards B: your thumb shows the direction of travel. Measure λ from one crest to the next. For f and B₀, divide by c = 3 × 10⁸ m/s and keep track of the powers of ten.',
    'Hold two pencils at right angles, one for E pointing up and one for B pointing at you, and use your right hand to find where the wave goes. Then work out the wavelength of a 2.4 GHz Wi-Fi signal (12.5 cm).',
    [ chp('Which way?', 'At this instant the electric field <b>E</b> points <b>up</b> where the magnetic field <b>B</b> points <b>into the page</b>. Which way is the wave travelling?',
        ['To the right', 'To the left', 'Straight up, along E', 'Into the page, along B'], 2,
        'The wave travels along E × B. Fingers up (E), curl them into the page (B): the thumb points left. Where E points down, B points out of the page, and E × B points left again.', r1),
      pic('Read the wavelength', 'This is a frozen snapshot of a radio wave above a metre ruler. Stretch the bracket from one crest to the next and set the <b>wavelength λ</b>.', 2.5, [0.5, 6, 0.25, 'wavelength λ (m)'],
        'The crests sit at 0 m, 2.5 m and 5 m on the ruler, so λ = 2.5 m. Any two matching points, such as two troughs, are also one wavelength apart.', r2),
      pic('Find the frequency', 'The radio wave has <b>λ = 2.5 m</b> and travels at <b>c = 3 × 10⁸ m/s</b>. Using <b>f = c/λ</b>, tune the radio to its frequency in MHz.', 120, [0, 300, 5, 'frequency f (MHz)'],
        'f = c/λ = 3 × 10⁸ ÷ 2.5 = 1.2 × 10⁸ Hz = 120 MHz, in the VHF band used by aircraft radios.', r3),
      pic('Magnetic partner', 'In this wave the electric field swings up to <b>E₀ = 6 V/m</b>. Using <b>E₀/B₀ = c</b>, set the peak magnetic field B₀ in units of 10⁻⁸ T.', 2, [0, 8, 0.5, 'peak field B₀ (× 10⁻⁸ T)'],
        'B₀ = E₀/c = 6 ÷ (3 × 10⁸) = 2 × 10⁻⁸ T. The two fields rise and fall together; B looks tiny in tesla, yet it carries just as much energy as E.', r4),
      chp('Name the law', 'Maxwell\'s equations can be said in plain words. Which law says: <b>a changing magnetic field makes an electric field</b>?',
        ['Gauss\'s law for electricity', 'Gauss\'s law for magnetism', 'Faraday\'s law', 'Ampère–Maxwell law'], 3,
        'That is Faraday\'s law of induction: the moving magnet makes an electric field that pushes current round the loop, as in a generator. Gauss\'s law links electric fields to charges, and Gauss\'s law for magnetism says there are no single magnetic poles.', r5),
      chp('Maxwell\'s missing piece', 'A light wave crosses empty space, far from the aerial that sent it. Which idea did <b>Maxwell add</b> to the older laws that makes such a wave possible?',
        ['Electric charges make electric fields', 'Magnets always have two poles', 'Electric currents make magnetic fields', 'A changing E field also makes a B field'], 4,
        'Maxwell\'s displacement current: a changing electric field also makes a magnetic field. With Faraday\'s law, each changing field makes the other, so the wave carries itself along at c = 3 × 10⁸ m/s. The other three ideas were known before him.', r6) ]);
})();
