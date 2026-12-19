/* ================= HIGH SCHOOL · Physics · Electromagnetic waves (syllabus topic H49) =================
   Spectrum Explorer: the electromagnetic spectrum as one band, from radio waves to gamma rays.
   Six rounds: wavelength of an FM station (c = fλ), putting the spectrum in order, which wave each device uses,
   photon energy of an LED (E = 1240/λ), the magnetic field of a radio wave (E₀ = cB₀), displacement current in a capacitor gap.
   Wi-Fi bands and the inverse-square law ("wifi"), EUV lithography ("euv") and the prism ("prism") are other games, so they are not repeated.
   Words drawn on the canvas go through T(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Grade 12';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const curve = (ctx, n, f, col, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = f(i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); };
  // text that shrinks (and if needed wraps onto two lines) to fit the width w
  const fit = (ctx, s, x, y, w, max, col, align = 'left') => { const width = z => { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(s).width; };
    for (let z = max; z >= 14; z--) if (width(z) <= w) { U.text(ctx, s, x, y, { size:z, color:col, align }); return; }
    const words = s.split(' '); let best = [s, ''], gap = 1e9;
    for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '), d = Math.abs(a.length - b.length); if (d < gap) { gap = d; best = [a, b]; } }
    const w2 = z => { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; return Math.max(ctx.measureText(best[0]).width, ctx.measureText(best[1]).width); };
    let z = Math.min(max, 17); while (z > 10 && w2(z) > w) z--;
    U.text(ctx, best[0], x, y - z * 0.62, { size:z, color:col, align }); U.text(ctx, best[1], x, y + z * 0.62, { size:z, color:col, align }); };
  // four options on the right half, the picture on the left half
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 440, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 508, y + 41, { size:20, color: on ? '#fff' : VIO }); fit(ctx, T(o), 536, y + 39, 384, 20, on ? '#fff' : INK); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  // colour of visible light of wavelength nm (grey outside 380–750 nm)
  const hue = nm => { if (nm < 380 || nm > 750) return '#8a8fa3'; let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    const k = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (750 - nm) / 50 : 1, c = q => Math.round(255 * Math.pow(q * k, 0.8));
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')'; };

  // the spectrum band: long wavelengths on the left (1 km) to short on the right (1 pm), on a log scale
  const BANDS = [['radio', 3, -0.52, '#d9d4f0'], ['microwave', -0.52, -3, '#cfe3f5'], ['infrared', -3, -6.155, '#f3d3c4'], ['visible', -6.155, -6.398, null],
    ['UV', -6.398, -8, '#e2d1f2'], ['X-rays', -8, -11, '#d6e6dc'], ['gamma', -11, -12, '#ece3c8']];
  const lx = (x0, x1, lam) => x0 + (x1 - x0) * (3 - Math.log10(lam)) / 15;
  const band = (ctx, x0, x1, y, h, labels = true) => { BANDS.forEach(([n, a, b, col]) => { const xa = x0 + (x1 - x0) * (3 - a) / 15, xb = x0 + (x1 - x0) * (3 - b) / 15;
      if (col) { ctx.fillStyle = col; ctx.fillRect(xa, y, xb - xa, h); } else { const gr = ctx.createLinearGradient(xa, 0, xb, 0); [700, 620, 580, 530, 470, 420].forEach((nm, i) => gr.addColorStop(i / 5, hue(nm))); ctx.fillStyle = gr; ctx.fillRect(xa, y, xb - xa, h); }
      if (labels) { if (n === 'visible') U.text(ctx, T(n), (xa + xb) / 2, y - 8, { align:'center', size:13, color:INK }); else fit(ctx, T(n), (xa + xb) / 2, y + h / 2 + 5, xb - xa - 6, 15, INK, 'center'); } });
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.strokeRect(x0, y, x1 - x0, h);
    [[3, '1 km'], [0, '1 m'], [-3, '1 mm'], [-6, '1 μm'], [-9, '1 nm'], [-12, '1 pm']].forEach(([e, s]) => { const x = x0 + (x1 - x0) * (3 - e) / 15; line(ctx, x, y + h, x, y + h + 8, SOFT, 2); U.text(ctx, s, x, y + h + 24, { align:'center', size:12, color:SOFT }); }); };
  const marker = (ctx, x, y, h, col = VIO) => { line(ctx, x, y - 6, x, y + h + 6, col, 3); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 9, y - 18); ctx.lineTo(x + 9, y - 18); ctx.lineTo(x, y - 6); ctx.fill(); };
  const sine = (ctx, x0, x1, y, amp, lamPx, col, lw = 3, ph = 0) => curve(ctx, Math.max(60, Math.round((x1 - x0) / 3)), s => [x0 + (x1 - x0) * s, y - amp * Math.sin(2 * Math.PI * ((x1 - x0) * s / lamPx) - ph)], col, lw);

  /* round 1: an FM mast sends out a wave whose wavelength follows the slider (54 px per metre) */
  const r1 = (ctx, v) => { const x0 = 120, px = 54, y = 250, lp = v * px;
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 340); ctx.lineTo(84, 170); ctx.lineTo(108, 340); ctx.moveTo(68, 285); ctx.lineTo(100, 285); ctx.moveTo(75, 230); ctx.lineTo(93, 230); ctx.stroke(); dot(ctx, 84, 166, RED, 6);
    [16, 28].forEach(R => { ctx.strokeStyle = '#b9b2d6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(84, 166, R, -0.9, 0.9); ctx.stroke(); });
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 150, 560, 200); ctx.clip(); sine(ctx, x0, 680, y, 46, lp, BLU, 3, now() * 4); ctx.restore();
    if (lp <= 560) { line(ctx, x0, 186, x0 + lp, 186, VIO, 2); line(ctx, x0, 178, x0, 194, VIO, 2); line(ctx, x0 + lp, 178, x0 + lp, 194, VIO, 2); U.text(ctx, 'λ', x0 + lp / 2, 178, { align:'center', size:20, color:VIO }); }
    line(ctx, x0, 330, 680, 330, INK, 2); for (let m = 0; m * px <= 560; m++) { line(ctx, x0 + m * px, 322, x0 + m * px, 338, INK, 2); U.text(ctx, String(m), x0 + m * px, 356, { align:'center', size:13, color:SOFT }); }
    U.text(ctx, 'm', 690, 356, { size:13, color:SOFT });
    U.text(ctx, 'f = 100 MHz', 130, 118, { size:20, color:INK }); U.text(ctx, 'c = 3 × 10⁸ m/s', 330, 118, { size:20, color:INK });
    band(ctx, 40, 920, 412, 34); marker(ctx, lx(40, 920, v), 412, 34); };

  /* round 2: seven kinds of wave on cards, mixed up, and an empty band to fill */
  const r2 = ctx => { const cards = ['UV', 'radio', 'gamma', 'infrared', 'X-rays', 'visible', 'microwave'], pos = [[40, 130], [190, 130], [340, 130], [40, 210], [190, 210], [340, 210], [190, 290]];
    const t = now();
    // every card bobs gently by the same amount, with phases that do not follow the spectrum order
    cards.forEach((n, i) => { const [x, y0] = pos[i], y = y0 + 3 * Math.sin(t * 1.4 + [0.3, 2.1, 4.4, 1.2, 5.3, 3.4, 0.8][i]); ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 136, 58, 12); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); fit(ctx, T(n), x + 68, y + 35, 124, 18, INK, 'center'); });
    const y = 400; for (let i = 0; i < 7; i++) { ctx.strokeStyle = '#b9b2d6'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); U.rr(ctx, 40 + i * 61, y, 54, 40, 8); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, '?', 67 + i * 61, y + 27, { align:'center', size:18, color:SOFT }); }
    U.arrow(ctx, 250, 470, 50, 470, ORG, 3); U.arrow(ctx, 250, 470, 450, 470, ORG, 3); fit(ctx, T('longer wavelength'), 150, 494, 190, 14, ORG, 'center'); fit(ctx, T('shorter wavelength'), 350, 494, 190, 14, ORG, 'center'); };

  /* round 3: four devices, numbered 1–4, each giving out the same plain grey rays */
  // the dashes march outward at the same speed for every device
  const rays = (ctx, x, y, dir) => [-0.4, 0, 0.4].forEach(a => { const c = Math.cos(dir + a), s = Math.sin(dir + a); ctx.setLineDash([5, 5]); ctx.lineDashOffset = -(now() * 12) % 10; line(ctx, x + 8 * c, y + 8 * s, x + 34 * c, y + 34 * s, '#8a8fa3', 2); ctx.setLineDash([]); ctx.lineDashOffset = 0; });
  const tag = (ctx, n, x, y, name) => { dot(ctx, x, y, VIO, 14); U.text(ctx, String(n), x, y + 6, { align:'center', size:16, color:'#fff' }); fit(ctx, T(name), x + 110, y + 6, 190, 15, INK, 'center'); };
  const r3 = ctx => { // 1 TV remote
    tag(ctx, 1, 40, 112, 'TV remote'); ctx.fillStyle = '#4b5263'; U.rr(ctx, 90, 180, 50, 110, 12); ctx.fill(); [[105, 210], [125, 210], [105, 235], [125, 235], [105, 260], [125, 260]].forEach(([a, b]) => dot(ctx, a, b, '#c9cdd8', 5)); dot(ctx, 115, 188, '#e05a4f', 4); rays(ctx, 115, 178, -Math.PI / 2 + 0.5);
    // 2 baggage scanner
    tag(ctx, 2, 250, 112, 'baggage scanner'); ctx.fillStyle = '#8a8fa3'; U.rr(ctx, 290, 150, 150, 100, 10); ctx.fill(); ctx.fillStyle = '#2b2f3a'; ctx.fillRect(310, 190, 110, 60); ctx.fillStyle = '#c9925a'; U.rr(ctx, 335, 210, 60, 36, 6); ctx.fill();
    line(ctx, 270, 252, 460, 252, INK, 4); rays(ctx, 365, 160, Math.PI / 2);
    // 3 germicidal lamp over a glass of water
    tag(ctx, 3, 40, 312, 'germicidal lamp'); ctx.fillStyle = '#5b6378'; ctx.fillRect(70, 346, 120, 12); ctx.fillStyle = '#eef0fb'; U.rr(ctx, 78, 358, 104, 12, 6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    rays(ctx, 105, 372, Math.PI / 2); rays(ctx, 155, 372, Math.PI / 2); ctx.fillStyle = '#9fd0f5'; ctx.fillRect(108, 430, 44, 40); line(ctx, 104, 410, 110, 472, INK, 2); line(ctx, 156, 410, 150, 472, INK, 2); line(ctx, 110, 472, 150, 472, INK, 2);
    // 4 microwave oven
    tag(ctx, 4, 250, 312, 'microwave oven'); ctx.fillStyle = '#d7dbe5'; U.rr(ctx, 280, 350, 170, 110, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#2b2f3a'; U.rr(ctx, 294, 364, 106, 82, 6); ctx.fill();
    ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(425, 384, 9, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(425, 418, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#f0b27a'; ctx.beginPath(); ctx.ellipse(347, 430, 34, 9, 0, 0, 7); ctx.fill(); };

  /* round 4: an LED gives out 620 nm light; the slider sets a photon energy, drawn as a gap on an energy scale with the light that energy would give */
  const r4 = (ctx, v) => { const led = hue(620);
    ctx.fillStyle = led; ctx.beginPath(); ctx.arc(110, 200, 30, Math.PI, 0); ctx.lineTo(140, 250); ctx.lineTo(80, 250); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); line(ctx, 96, 250, 96, 300, INK, 3); line(ctx, 124, 250, 124, 290, INK, 3);
    U.text(ctx, 'LED', 110, 326, { align:'center', size:16, color:INK }); U.text(ctx, 'λ = 620 nm', 110, 130, { align:'center', size:20, color:INK });
    ctx.save(); ctx.beginPath(); ctx.rect(160, 150, 460, 120); ctx.clip(); sine(ctx, 160, 620, 210, 34, 620 / 5, led, 4, now() * 4); ctx.restore();
    // visible strip 380–750 nm with the LED wavelength marked
    const sx = nm => 60 + (nm - 380) * 560 / 370; for (let nm = 380; nm < 750; nm += 2) { ctx.fillStyle = hue(nm); ctx.fillRect(sx(nm), 410, 560 / 185 + 0.6, 30); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.strokeRect(60, 410, 560, 30); [400, 500, 600, 700].forEach(nm => { line(ctx, sx(nm), 440, sx(nm), 448, SOFT, 2); U.text(ctx, nm + ' nm', sx(nm), 464, { align:'center', size:12, color:SOFT }); });
    marker(ctx, sx(620), 410, 30, INK);
    // energy scale 0–4 eV under the badge: the photon of energy v and its colour
    const ex = 740, ey = 470, s = 60, top = ey - v * s; line(ctx, ex, ey, ex, ey - 4 * s - 8, INK, 2);
    for (let e = 0; e <= 4; e++) { line(ctx, ex - 6, ey - e * s, ex, ey - e * s, INK, 2); U.text(ctx, e + ' eV', ex - 10, ey - e * s + 4, { align:'right', size:12, color:SOFT }); }
    line(ctx, ex + 20, ey, ex + 160, ey, INK, 4); line(ctx, ex + 20, top, ex + 160, top, INK, 4);
    const pc = hue(1240 / v); U.arrow(ctx, ex + 50, top + 4, ex + 50, ey - 6, VIO, 3);
    if (ey - top > 30) curve(ctx, 80, q => [ex + 80 + 70 * q, (top + ey) / 2 - 12 * Math.sin(q * 2 * Math.PI * (2 + v))], pc, 3);
    U.text(ctx, 'E', ex + 168, (top + ey) / 2 + 6, { size:18, color:VIO }); };

  /* round 5: an electromagnetic wave travelling to the right: E up and down, B at right angles (drawn in perspective, 2 px per nT) */
  const r5 = (ctx, v) => { const x0 = 220, x1 = 660, y = 290, lp = 220, ph = now() * 3, E = 110, B = v * 2.5, ux = -0.8, uy = 0.6;
    line(ctx, x0, y, x1 + 10, y, INK, 2); U.arrow(ctx, x1 - 10, y, x1 + 30, y, INK, 3); U.text(ctx, 'c', x1 + 36, y + 6, { size:18, color:INK });
    line(ctx, x0, y, x0, y - 140, SOFT, 1.5); line(ctx, x0, y, x0 + 150 * ux, y + 150 * uy, SOFT, 1.5);
    const sv = q => Math.sin(2 * Math.PI * (x1 - x0) * q / lp - ph);
    for (let q = 0; q <= 1.0001; q += 1 / 24) { const X = x0 + (x1 - x0) * q, s = sv(q); line(ctx, X, y, X, y - E * s, 'rgba(70,120,220,.35)', 1.5); line(ctx, X, y, X + B * s * ux, y + B * s * uy, 'rgba(227,119,44,.35)', 1.5); }
    curve(ctx, 200, q => [x0 + (x1 - x0) * q, y - E * sv(q)], BLU, 3); curve(ctx, 200, q => { const s = sv(q); return [x0 + (x1 - x0) * q + B * s * ux, y + B * s * uy]; }, ORG, 3);
    U.text(ctx, 'E', x0 + 8, y - 146, { size:22, color:BLU }); U.text(ctx, 'B', x0 + 150 * ux - 22, y + 150 * uy + 6, { size:22, color:ORG });
    U.text(ctx, 'E₀ = 12 V/m', 60, 118, { size:20, color:BLU }); U.text(ctx, 'c = 3 × 10⁸ m/s', 260, 118, { size:20, color:INK });
    const sx = 620, sy = 430; line(ctx, sx, sy, sx + 50 * ux, sy + 50 * uy, ORG, 4); U.text(ctx, T('scale') + ': 20 nT', sx + 14, sy + 26, { size:14, color:ORG }); };

  /* round 6: a charging capacitor, the current in the wires, the growing field in the gap and a loop around the gap */
  const r6 = ctx => { const y = 290, pa = 210, pb = 270, t = (now() * 0.5) % 1;
    line(ctx, 30, y, pa, y, INK, 4); line(ctx, pb, y, 450, y, INK, 4); ctx.fillStyle = '#5b6378'; ctx.fillRect(pa - 8, y - 90, 8, 180); ctx.fillRect(pb, y - 90, 8, 180);
    U.text(ctx, '+', pa - 22, y - 70, { align:'center', size:22, color:RED }); U.text(ctx, '−', pb + 24, y - 70, { align:'center', size:22, color:BLU });
    U.arrow(ctx, 60, y - 18, 140, y - 18, RED, 3); U.arrow(ctx, 340, y - 18, 420, y - 18, RED, 3); U.text(ctx, 'I = 2 A', 100, y - 30, { align:'center', size:18, color:RED }); U.text(ctx, 'I = 2 A', 380, y - 30, { align:'center', size:18, color:RED });
    const a = 0.35 + 0.6 * t; for (let k = -3; k <= 3; k++) U.arrow(ctx, pa + 4, y + k * 24, pb - 6, y + k * 24, 'rgba(123,92,255,' + a.toFixed(2) + ')', 2);
    U.text(ctx, 'E', pb + 26, y + 56, { align:'center', size:18, color:VIO });
    ctx.strokeStyle = GRN; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.ellipse((pa + pb) / 2, y, 24, 130, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    U.arrow(ctx, (pa + pb) / 2 - 4, y - 130, (pa + pb) / 2 + 10, y - 130, GRN, 3); U.arrow(ctx, (pa + pb) / 2 + 4, y + 130, (pa + pb) / 2 - 10, y + 130, GRN, 3); U.text(ctx, 'B', (pa + pb) / 2 + 30, y + 146, { size:18, color:GRN });
    U.text(ctx, 'I_d = ε₀ dΦ_E/dt = ?', 240, 470, { align:'center', size:20, color:VIO }); };

  /* ================= H49 · Electromagnetic waves and the spectrum ================= */
  G('wave')('H49', 'hsemspec', '📡', 'Spectrum Explorer', 'Electromagnetic Waves: c = fλ, the Spectrum, Photon Energy and E₀ = cB₀',
    'Radio waves, light and X-rays are all <b>electromagnetic waves</b>: electric and magnetic fields at right angles that keep each other going and travel through vacuum at <b>c = 3 × 10⁸ m/s</b>, with <b>c = fλ</b>. From long to short wavelength (low to high frequency), <b>spectrum</b> runs from radio waves, kilometres to millimetres long, to gamma rays far smaller than an atom; visible light is only the narrow strip from about 400 to 700 nm. Each photon carries <b>E = hf</b>, so E (eV) ≈ 1240/λ (nm). The field peaks obey <b>E₀ = cB₀</b>, and Maxwell\'s <b>displacement current</b> ε₀ dΦ_E/dt lets a changing electric field make a magnetic field, which is what lets these waves exist.',
    'c = fλ      E = hf = hc/λ      E (eV) ≈ 1240/λ (nm)      E₀ = c B₀      I_d = ε₀ dΦ_E/dt      c = 3 × 10⁸ m/s',
    'Turn MHz into Hz before using λ = c/f. A long wavelength means a low frequency and a low photon energy. For B₀, divide E₀ by 3 × 10⁸ and turn tesla into nanotesla (1 nT = 10⁻⁹ T).',
    'Point a TV remote at a phone camera and press a button: the camera sees the infrared flash that your eyes cannot. Then look up the frequency of your favourite FM station and work out its wavelength.',
    [ pic('FM wavelength', 'An FM radio station broadcasts at <b>100 MHz</b>. Radio waves travel at the speed of light, <b>c = 3 × 10⁸ m/s</b>. Set the wavelength of its waves.', 3, [0.5, 10, 0.5, 'wavelength λ (m)'],
        '100 MHz = 1 × 10⁸ Hz, so λ = c/f = 3 × 10⁸ ÷ 1 × 10⁸ = 3 m. That is why FM aerials are around a metre long, a fraction of the wavelength.', r1),
      chp('Line up the spectrum', 'Seven kinds of electromagnetic wave are mixed up. Which list puts them in order from the <b>longest wavelength</b> to the <b>shortest</b>?',
        ['gamma > X-ray > UV > visible > infrared > microwave > radio', 'radio > infrared > microwave > visible > UV > X-ray > gamma', 'radio > microwave > infrared > visible > UV > X-ray > gamma', 'microwave > radio > infrared > visible > X-ray > UV > gamma'], 3,
        'Wavelength falls from radio waves (metres and more) through microwaves, infrared, visible light (400–700 nm), UV and X-rays down to gamma rays (below about 10 pm). Frequency rises in the same order because f = c/λ, so list A runs the wrong way: from the shortest wavelength (highest frequency) to the longest.', r2),
      chp('Waves at work', 'Each device in the picture uses one kind of electromagnetic wave. Which list names the waves used by <b>1</b> the TV remote, <b>2</b> the airport baggage scanner, <b>3</b> the germicidal lamp and <b>4</b> the microwave oven, in that order?',
        ['radio waves, X-rays, ultraviolet, microwaves', 'infrared, ultraviolet, X-rays, microwaves', 'microwaves, X-rays, ultraviolet, infrared', 'infrared, X-rays, ultraviolet, microwaves'], 4,
        'A TV remote flashes infrared that the eye cannot see; X-rays pass through a bag but are stopped by metal and dense objects; UV near 254 nm breaks the DNA of germs; microwaves about 12 cm long shake the water molecules in food, and radar uses microwaves too.', r3),
      pic('Photon energy', 'A red-orange LED gives out light of wavelength <b>620 nm</b>. Use E = hf = hc/λ, or the shortcut <b>E (eV) = 1240 / λ (nm)</b>, and set the energy of one photon.', 2, [0.5, 4, 0.1, 'photon energy E (eV)'],
        'E = 1240 ÷ 620 = 2.0 eV, about 3.2 × 10⁻¹⁹ J. Blue light near 413 nm gives 3.0 eV, so a shorter wavelength means more energy in each photon.', r4),
      pic('Field partners', 'In a radio wave the electric field swings up to <b>E₀ = 12 V/m</b>. The magnetic field swings with it, at right angles. Using <b>E₀ = c B₀</b>, set the peak magnetic field B₀ in nanotesla.', 40, [0, 100, 2, 'magnetic field B₀ (nT)'],
        'B₀ = E₀/c = 12 ÷ (3 × 10⁸) = 4 × 10⁻⁸ T = 40 nT. The magnetic field is tiny in tesla, yet it carries just as much energy as the electric field.', r5),
      chp('Current in the gap', 'A capacitor is being charged by a steady current of <b>2 A</b> in its wires. No charge crosses the gap between the plates, but the electric field there keeps growing. What is the <b>displacement current</b> I_d = ε₀ dΦ_E/dt in the gap?',
        ['0 A', '1 A', '2 A', '4 A'], 3,
        'The charge on the plates grows at 2 A, so the electric flux grows at the same rate and ε₀ dΦ_E/dt = 2 A. Maxwell\'s displacement current carries the current on across the gap, so the gap is circled by a magnetic field just like the wire.', r6) ]);
})();
