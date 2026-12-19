/* ================= HIGH SCHOOL · Physics · Oscillations & waves (syllabus topic H35) =================
   Guitar & Flute Lab: standing waves on strings and in pipes, and beats.
   Six rounds: wave speed on a string, tuning a string by its length, counting loops (harmonics),
   open pipe vs closed pipe, beats with a mystery tuning fork, the resonance tube.
   (Superposition, the Doppler effect and echoes are the "superposition", "doppler" and "echo" games.)
   Words drawn on the canvas go through TL(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch } = K2;
  const T = s => (window.TL ? TL(s) : s);
  const CH = 'High School Physics · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); };
  const dot = (ctx, x, y, col, R = 7) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); };
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const curve = (ctx, n, f, col, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = f(i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]); };
  // a standing wave with `loops` loops between x0 and x1 on the line y: dashed envelope, the moving string, nodes and antinodes
  const standing = (ctx, x0, x1, y, loops, amp, labels = true) => { const ph = Math.cos(now() * 5), sh = s => Math.sin(Math.PI * loops * s);
    curve(ctx, 160, s => [x0 + (x1 - x0) * s, y - amp * sh(s)], '#b9b2d6', 2, [5, 5]); curve(ctx, 160, s => [x0 + (x1 - x0) * s, y + amp * sh(s)], '#b9b2d6', 2, [5, 5]);
    curve(ctx, 160, s => [x0 + (x1 - x0) * s, y - amp * ph * sh(s)], ORG, 4);
    for (let k = 0; k <= loops; k++) { const X = x0 + (x1 - x0) * k / loops; dot(ctx, X, y, RED, 6); if (labels && loops <= 8) U.text(ctx, 'N', X, y + amp + 26, { align:'center', size:14, color:RED }); }
    if (labels && loops <= 8) for (let k = 0; k < loops; k++) { const X = x0 + (x1 - x0) * (k + 0.5) / loops; U.text(ctx, 'A', X, y - amp - 12, { align:'center', size:14, color:GRN }); } };
  const pulley = (ctx, x, y, w) => { ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y + 14, 14, 0, 7); ctx.stroke(); dot(ctx, x, y + 14, INK, 4);
    line(ctx, x + 14, y + 14, x + 14, y + 90, INK, 2); ctx.fillStyle = '#8a8fa3'; U.rr(ctx, x - 10, y + 90, 48, 44, 6); ctx.fill(); U.text(ctx, w, x + 14, y + 118, { align:'center', size:14, color:'#fff' }); };
  const fork = (ctx, x, y, col, lab, wax) => { ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; const wig = 2 * Math.sin(now() * 40);
    ctx.beginPath(); ctx.moveTo(x - 14 - wig, y); ctx.lineTo(x - 14, y + 70); ctx.quadraticCurveTo(x - 14, y + 88, x, y + 88); ctx.quadraticCurveTo(x + 14, y + 88, x + 14, y + 70); ctx.lineTo(x + 14 + wig, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + 88); ctx.lineTo(x, y + 128); ctx.stroke(); ctx.lineCap = 'butt';
    if (wax) { ctx.fillStyle = '#f2d16b'; ctx.beginPath(); ctx.ellipse(x + 16, y + 18, 8, 11, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); }
    U.text(ctx, lab, x, y + 154, { align:'center', size:18, color:col }); };

  // four options on the left half, a picture on the right half
  const choices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 40, y, 470, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 66, y + 42, { size: s.length > 32 ? 16 : 20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why); r._d = (ctx, v, rr, p) => { choices(ctx, opts, p.o); draw(ctx); }; return r; };

  /* round 1: a string over a pulley; a pulse runs along it at the speed on the slider */
  const r1 = (ctx, v) => { const x0 = 90, x1 = 600, y = 260; ctx.fillStyle = '#a8742a'; ctx.fillRect(x0 - 26, y - 40, 22, 120); line(ctx, x0 - 4, y - 40, x0 - 4, y + 80, INK, 2);
    const L = x1 - x0, s = v > 0 ? ((now() * v * 0.9) % L) : -1;
    const hb = s >= 0 ? 34 : 34 * 0.5 * (1 - Math.cos(now() * Math.PI)), sb = s >= 0 ? s : 30;
    curve(ctx, 220, q => { const X = x0 + L * q, d = X - x0 - sb; return [X, y - hb * Math.exp(-d * d / 500)]; }, '#5b6378', 3);
    pulley(ctx, x1, y, '64 N'); if (s >= 0) U.arrow(ctx, x0 + s + 26, y - 50, x0 + s + 76, y - 50, BLU, 4);
    U.text(ctx, 'T = 64 N', 560, 440, { size:18, color:INK }); U.text(ctx, 'μ = 0.4 g/m', 330, 330, { align:'center', size:18, color:INK });
    U.text(ctx, 'v = √(T/μ)', 330, 450, { align:'center', size:22, color:VIO }); };

  /* round 2: a guitar neck; the vibrating length follows the slider (7 px per cm) */
  const r2 = (ctx, v) => { const x0 = 90, y = 300, px = 7, x1 = x0 + v * px; ctx.fillStyle = '#c9925a'; U.rr(ctx, 70, y - 34, 620, 68, 10); ctx.fill();
    for (let i = 1; i < 12; i++) line(ctx, x0 + i * 48, y - 34, x0 + i * 48, y + 34, '#e7d3a8', 3);
    ctx.fillStyle = '#efe6d2'; ctx.fillRect(x0 - 8, y - 38, 8, 76); standing(ctx, x0, x1, y, 1, 26, false); dot(ctx, x0, y, RED, 6);
    ctx.fillStyle = VIO; U.rr(ctx, x1 - 9, y - 44, 18, 88, 8); ctx.fill(); line(ctx, x1, y, 690, y, '#8a8fa3', 2);
    line(ctx, x0, y + 70, x1, y + 70, INK, 2); line(ctx, x0, y + 60, x0, y + 80, INK, 2); line(ctx, x1, y + 60, x1, y + 80, INK, 2); U.text(ctx, 'L', (x0 + x1) / 2, y + 96, { align:'center', size:20, color:INK });
    U.text(ctx, 'v = 352 m/s', 110, 150, { size:20, color:INK }); U.text(ctx, T('target note') + ': A = 440 Hz', 110, 186, { size:20, color:GRN });
    U.text(ctx, 'f₁ = v/2L', 480, 470, { align:'center', size:22, color:VIO }); };

  /* round 3: a vibrator drives a 1.2 m string; the slider sets the number of loops */
  const r3 = (ctx, v) => { const x0 = 110, x1 = 620, y = 300, n = Math.max(1, Math.round(v));
    ctx.fillStyle = '#5b6378'; U.rr(ctx, 40, y - 30, 66, 60, 8); ctx.fill(); U.text(ctx, '400 Hz', 73, y + 52, { align:'center', size:15, color:INK }); U.text(ctx, T('vibrator'), 73, y - 40, { align:'center', size:14, color:SOFT });
    standing(ctx, x0, x1, y, n, 50); pulley(ctx, x1, y, ''); line(ctx, x0, y, x1, y, '#b9b2d6', 1);
    U.text(ctx, 'L = 1.2 m   v = 240 m/s', 365, 150, { align:'center', size:20, color:INK }); U.text(ctx, 'N = ' + T('node') + '   A = ' + T('antinode'), 365, 470, { align:'center', size:16, color:SOFT }); };

  /* round 4: an open flute and a tube closed at one end, with their air-column patterns (displacement) */
  const pipe = (ctx, x0, x1, y, closed, quarter, col) => { const h = 22; ctx.fillStyle = '#eef0fb'; ctx.fillRect(x0, y - h, x1 - x0, 2 * h); line(ctx, x0, y - h, x1, y - h, INK, 4); line(ctx, x0, y + h, x1, y + h, INK, 4);
    if (closed) { ctx.fillStyle = INK; ctx.fillRect(x1 - 4, y - h - 2, 10, 2 * h + 4); }
    const e = s => (quarter ? Math.cos(Math.PI * s / 2) : Math.cos(Math.PI * s)) * (h - 4);
    { const ph = Math.sin(now() * 4); for (let i = 0; i <= 24; i++) for (let j = -1; j <= 1; j++) { const s = (i + 0.5 * (j & 1)) / 24.5, X = x0 + (x1 - x0) * s + 9 * ph * e(s) / (h - 4); if (X > x0 + 2 && X < x1 - 2) dot(ctx, X, y + j * 11, '#9aa3c0', 2.6); } }
    curve(ctx, 100, s => [x0 + (x1 - x0) * s, y - e(s)], col, 3); curve(ctx, 100, s => [x0 + (x1 - x0) * s, y + e(s)], col, 3);
    U.text(ctx, 'A', x0 - 14, y + 5, { align:'center', size:15, color:GRN }); if (closed) U.text(ctx, 'N', x1 + 18, y + 5, { align:'center', size:15, color:RED });
    else { U.text(ctx, 'A', x1 + 14, y + 5, { align:'center', size:15, color:GRN }); U.text(ctx, 'N', (x0 + x1) / 2, y + h + 20, { align:'center', size:15, color:RED }); } };
  const r4 = ctx => { const x0 = 590, x1 = 900;
    U.text(ctx, T('flute: open at both ends'), 745, 128, { align:'center', size:16, color:INK }); pipe(ctx, x0, x1, 170, false, false, BLU);
    U.text(ctx, 'f₁ = v/2L = 500 Hz', 745, 242, { align:'center', size:15, color:BLU });
    U.text(ctx, T('bottle: closed at one end'), 745, 300, { align:'center', size:16, color:INK }); pipe(ctx, x0, x1, 342, true, true, ORG);
    U.text(ctx, 'f₁ = ?', 745, 400, { align:'center', size:15, color:ORG });
    line(ctx, x0, 440, x1, 440, INK, 2); line(ctx, x0, 430, x0, 450, INK, 2); line(ctx, x1, 430, x1, 450, INK, 2); U.text(ctx, 'L = 34 cm   v = 340 m/s', 745, 474, { align:'center', size:16, color:INK }); };

  /* round 5: two tuning forks and the beat envelope before and after the wax */
  const beats = (ctx, x0, x1, y, nb, col, lab) => { const W = x1 - x0, amp = 26, cyc = 60;
    curve(ctx, 200, s => [x0 + W * s, y - amp * Math.abs(Math.cos(Math.PI * nb * s))], '#b9b2d6', 2, [5, 4]); curve(ctx, 200, s => [x0 + W * s, y + amp * Math.abs(Math.cos(Math.PI * nb * s))], '#b9b2d6', 2, [5, 4]);
    curve(ctx, 480, s => [x0 + W * s, y - amp * Math.cos(Math.PI * nb * s) * Math.sin(2 * Math.PI * cyc * s)], col, 1.5);
    line(ctx, x0, y + amp + 8, x1, y + amp + 8, SOFT, 1); U.text(ctx, '0', x0, y + amp + 24, { align:'center', size:12, color:SOFT }); U.text(ctx, '1 s', x1, y + amp + 24, { align:'center', size:12, color:SOFT });
    U.text(ctx, lab, (x0 + x1) / 2, y - amp - 10, { align:'center', size:15, color:col }); };
  const r5 = ctx => { fork(ctx, 640, 96, BLU, '256 Hz', false); fork(ctx, 820, 96, ORG, '?', true); U.text(ctx, T('wax'), 862, 112, { size:14, color:'#a8742a' });
    beats(ctx, 560, 920, 330, 4, VIO, T('4 beats in 1 s')); beats(ctx, 560, 920, 440, 2, GRN, T('after wax: 2 beats in 1 s')); };

  /* round 6: resonance tube; the slider sets the air column (7 px per cm), the wave pattern for λ = 68 cm is drawn from the open top */
  const r6 = (ctx, v) => { const x0 = 300, x1 = 380, top = 168, px = 7, wy = top + v * px, bot = 492, cx = (x0 + x1) / 2;
    ctx.fillStyle = '#9fd0f5'; ctx.fillRect(x0, wy, x1 - x0, bot - wy); line(ctx, x0, top, x0, bot, INK, 4); line(ctx, x1, top, x1, bot, INK, 4); line(ctx, x0, bot, x1, bot, INK, 4);
    const e = d => 30 * Math.cos(2 * Math.PI * d / 68); // displacement envelope, d in cm below the top
    curve(ctx, 120, s => [cx - e(s * v), top + s * v * px], ORG, 3); curve(ctx, 120, s => [cx + e(s * v), top + s * v * px], ORG, 3);
    U.text(ctx, 'A', x1 + 18, top + 6, { size:15, color:GRN }); U.text(ctx, T('water'), x1 + 18, Math.min(bot - 6, wy + 26), { size:15, color:BLU });
    line(ctx, x0 - 30, top, x0 - 30, wy, INK, 2); line(ctx, x0 - 40, top, x0 - 20, top, INK, 2); line(ctx, x0 - 40, wy, x0 - 20, wy, INK, 2); U.text(ctx, 'L', x0 - 44, (top + wy) / 2 + 6, { align:'right', size:20, color:INK });
    fork(ctx, cx, 30, VIO, '', false); U.text(ctx, '500 Hz', cx + 34, 74, { size:16, color:VIO });
    U.text(ctx, 'v = 340 m/s', 520, 300, { size:20, color:INK }); U.text(ctx, T('first resonance') + ': L = λ/4', 520, 340, { size:18, color:VIO }); };

  /* ================= H35 · Standing waves, harmonics and beats ================= */
  G('osc')('H35', 'hswave', '🎸', 'Guitar & Flute Lab', 'Standing Waves, Harmonics & Beats',
    'A wave on a stretched string travels at <b>v = √(T/μ)</b>, where T is the tension and μ the mass per metre. Waves reflected from the two fixed ends add up to a <b>standing wave</b>, with <b>nodes</b> that never move and <b>antinodes</b> that swing the most. A string of length L holds n loops at <b>fₙ = nv/2L</b>, so its fundamental is f₁ = v/2L. A pipe open at both ends, like a flute, also gives f₁ = v/2L and every harmonic, but a pipe <b>closed at one end</b> gives f₁ = v/4L and <b>only odd harmonics</b>. Two notes of nearly equal frequency make <b>beats</b>: the loudness rises and falls |f₁ − f₂| times a second.',
    'v = √(T/μ)      fₙ = nv/2L (string, open pipe)      closed pipe: fₙ = nv/4L, n = 1, 3, 5 …      beats per second = |f₁ − f₂|      first resonance: L = λ/4',
    'Find the wave speed first, then λ = v/f. Each loop of a standing wave is half a wavelength; a pipe closed at one end starts with a quarter wavelength. The number of beats per second is the difference of the two frequencies.',
    'Pluck a stretched rubber band, then stretch it tighter and pluck it again. Blow across the top of an empty bottle, then pour in some water and blow again: the shorter air column gives a higher note.',
    [ pic('Speed on the string', 'A guitar string with mass per metre μ = <b>0.4 g/m</b> is pulled tight with a tension of <b>64 N</b>. Set the speed of the waves that run along it.', 400, [0, 600, 10, 'wave speed v (m/s)'],
        'μ = 0.4 g/m = 0.0004 kg/m, so v = √(T/μ) = √(64 ÷ 0.0004) = √160000 = 400 m/s. A tighter or lighter string carries waves faster.', r1),
      pic('Tune the A string', 'Waves travel at <b>352 m/s</b> on this guitar string. Press it at the right place so that the vibrating length L plays the note A, <b>440 Hz</b>, as its fundamental.', 40, [20, 80, 1, 'vibrating length L (cm)'],
        'f₁ = v/2L, so L = v ÷ (2 × f₁) = 352 ÷ (2 × 440) = 352 ÷ 880 = 0.4 m = 40 cm. A shorter length gives a higher note, so frets closer to the body play higher.', r2),
      pic('Count the loops', 'A string <b>1.2 m</b> long, with a wave speed of <b>240 m/s</b>, is shaken by a vibrator at <b>400 Hz</b>. How many loops does the standing wave show?', 4, [1, 8, 1, 'number of loops n'],
        'The fundamental is f₁ = v/2L = 240 ÷ 2.4 = 100 Hz and fₙ = n × f₁, so n = 400 ÷ 100 = 4 loops, with 5 nodes and 4 antinodes. Each loop is λ/2 = 0.3 m long.', r3),
      chp('Flute vs bottle', 'A flute is a tube <b>open at both ends</b>; a 34 cm flute plays a fundamental of 500 Hz. A tube of the same length <b>closed at one end</b> is like a bottle. Which list gives the <b>first three notes</b> it can play? Take v = 340 m/s.', ['500, 1000, 1500 Hz', '250, 500, 750 Hz', '250, 750, 1250 Hz', '125, 375, 625 Hz'], 3,
        'The closed end is a node and the open end an antinode, so f₁ = v/4L = 340 ÷ (4 × 0.34) = 250 Hz. Only odd harmonics fit: 250, 750, 1250 Hz. 500, 1000, 1500 Hz belongs to the open flute.', r4),
      chp('The mystery fork', 'A <b>256 Hz</b> tuning fork and an unmarked fork sound together and give <b>4 beats per second</b>. A blob of wax on the unmarked fork lowers its frequency, and the beats slow down to <b>2 per second</b>. What is the frequency of the unmarked fork?', ['252 Hz', '258 Hz', '260 Hz', '264 Hz'], 3,
        '4 beats per second means 256 ± 4, so 252 Hz or 260 Hz. Wax lowers it: 260 → 258 Hz gives 258 − 256 = 2 beats per second, as heard, while 252 Hz would move away from 256 and beat faster. So it is 260 Hz.', r5),
      pic('Resonance tube', 'A <b>500 Hz</b> tuning fork rings above a tube whose water level you can move. Sound travels at <b>340 m/s</b>. Set the length L of the air column for the <b>first resonance</b>, the first loud boom.', 17, [5, 45, 1, 'air column L (cm)'],
        'λ = v/f = 340 ÷ 500 = 0.68 m. The first resonance has a node at the water and an antinode at the open top, so L = λ/4 = 0.68 ÷ 4 = 0.17 m = 17 cm. The next one is at 3λ/4 = 51 cm.', r6) ]);
})();
