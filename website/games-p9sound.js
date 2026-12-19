/* ================= HIGH SCHOOL · Physics · Grade 9 chapter: Sound, Echo & Hearing (syllabus topic H205) =================
   The Grade 9 sound chapter as NCERT and NGSS (waves) teach it: sound as compressions and rarefactions, loudness and pitch,
   v = fλ, the audible range, the speed of sound in air, water and steel, echoes (2d = vt), the 0.1 s / 17 m rule and SONAR.
   Eight rounds: naming the crowded regions, comparing two sounds, a wavelength, which frequency we can hear, the speed in a
   steel rail, the distance to a cliff, the least distance for an echo, and the depth of the sea by SONAR.
   Animated: air particles shuffle back and forth beside a tuning fork, traces scroll, a speaker's compressions travel down a
   tube (spaced by the student's wavelength), a marker sweeps the frequency scale, pulses race along a rail and through the air,
   echo rings leave and come back, an ultrasound pulse goes down to the sea bed and returns. Timings come from the given data;
   nothing changes at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Physics · Grade 9 · Sound';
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
  const tape = (ctx, x, y, w, max, step, v, unit, lab = s => fmt(s)) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x, y - 14, w, 28); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x, y - 14, w, 28);
    for (let s = 0; s <= max + 1e-9; s += step) { const px = x + w * s / max; line(ctx, px, y - 14, px, y - 2, '#8a6d00', 2); U.text(ctx, lab(s) + (Math.abs(s - max) < 1e-9 ? ' ' + unit : ''), px, y + 30, { size:13, color:'#5a4a00', align:'center' }); }
    const L = w * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x, y - 12, L, 24); line(ctx, x + L, y - 22, x + L, y + 14, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x + L * sh, y - 12, 4, 24); } };
  const vtape = (ctx, x, yt, h, max, step, v, unit) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x - 14, yt, 28, h); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x - 14, yt, 28, h);
    for (let s = 0; s <= max + 1e-9; s += step) { const y = yt + h * s / max; line(ctx, x + 2, y, x + 14, y, '#8a6d00', 2); U.text(ctx, fmt(s) + (s === max ? ' ' + unit : ''), x + 20, y + 5, { size:13, color:'#5a4a00' }); }
    const L = h * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x - 12, yt, 24, L); line(ctx, x - 22, yt + L, x + 14, yt + L, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - 12, yt + L * sh, 24, 4); } };
  const person = (ctx, x, y, col = '#3d4152', arms = 0) => { ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x, y - 30); ctx.lineTo(x + 8, y); ctx.stroke();
    ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 62); ctx.stroke(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y - 56); ctx.lineTo(x + 14, y - 44 - arms); ctx.moveTo(x, y - 56); ctx.lineTo(x - 10, y - 40); ctx.stroke(); circ(ctx, x, y - 74, 10, '#a8714a'); ctx.lineCap = 'butt'; };
  // air particles in a band, each pushed along x by a travelling longitudinal wave: s(x,t) = A sin(2π(x/λ − t/P))
  // air particles on a loose grid in a band, each pushed along x by a travelling longitudinal wave s = A sin(2π(x/λ − t/P)); crowded bands are compressions
  const particles = (ctx, x0, y0, w, h, lam, P, A, gap = 11, rows = 8, col = 'rgba(58,90,160,.8)') => { const t = now(), n = Math.floor(w / gap); ctx.fillStyle = col;
    for (let i = 0; i <= n; i++) { const X = x0 + i * gap, ph = TAU * ((X - x0) / lam - t / P), dx = A * Math.sin(ph);
      for (let r = 0; r < rows; r++) { const j = i * 31 + r, jx = 2.5 * (seed(j) - 0.5), jy = 4 * (seed(j + 500) - 0.5); ctx.fillRect(X + dx + jx - 2.5, y0 + (r + 0.5) * h / rows + jy - 2.5, 5, 5); } } };
  const fork = (ctx, x, y, amp) => { const t = now(), d = amp * Math.sin(t * 9); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 14 - d, y - 70); ctx.lineTo(x - 14, y); ctx.quadraticCurveTo(x, y + 20, x + 14, y); ctx.lineTo(x + 14 + d, y - 70); ctx.stroke(); line(ctx, x, y + 12, x, y + 70, '#7f8a9e', 8); ctx.lineCap = 'butt'; };

  /* ---- round pictures ---- */
  // R1: a tuning fork; air particles beside it shuffle back and forth as a longitudinal wave travels away (crowded and spread regions form and move)
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); fork(ctx, 80, 300, 3); ctx.save(); U.rr(ctx, 120, 200, 360, 210, 12); ctx.clip(); ctx.fillStyle = '#eef4fb'; ctx.fillRect(120, 200, 360, 210);
    particles(ctx, 120, 200, 360, 210, 90, 2.2, 14, 11, 9); ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, 120, 200, 360, 210, 12); ctx.stroke(); arrow(ctx, 300, 440, 420, 440, SOFT, 2.5); };
  // R2: two oscilloscope traces scrolling: A (500 Hz, tall) and B (1000 Hz, half as tall), same time window
  const trace = (ctx, x, y, w, h, cyc, amp, col, lab) => { ctx.fillStyle = '#10241c'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = 'rgba(120,220,160,.18)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) line(ctx, x + i * w / 8, y + 4, x + i * w / 8, y + h - 4, 'rgba(120,220,160,.15)', 1); line(ctx, x + 4, y + h / 2, x + w - 4, y + h / 2, 'rgba(120,220,160,.3)', 1);
    const t = now(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200, yy = y + h / 2 - amp * Math.sin(TAU * (cyc * u - t * 0.4)); i ? ctx.lineTo(x + 8 + u * (w - 16), yy) : ctx.moveTo(x + 8 + u * (w - 16), yy); } ctx.stroke();
    U.text(ctx, lab, x + 14, y + 26, { size:20, color:'#e8fff0' }); };
  const r2 = ctx => { panel(ctx, 24, 120, 476, 370); trace(ctx, 44, 140, 436, 160, 2, 56, '#7ee0a0', 'A'); trace(ctx, 44, 312, 436, 160, 4, 28, '#ffd27a', 'B'); };
  // R3: a speaker sends compressions down a tube; the spacing is the student's wavelength (any value travels the same way)
  const r3 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const S = 240, lam = Math.max(12, cl(v, 0, 2) * S), x0 = 120, y0 = 270, w = 560, h = 120, t = now();
    ctx.fillStyle = '#3b3f4c'; U.rr(ctx, 50, 262, 50, 136, 10); ctx.fill(); const cone = 6 * Math.sin(t * 9); ctx.fillStyle = '#7f8a9e'; ctx.beginPath(); ctx.moveTo(100 + cone, 280); ctx.lineTo(116 + cone, 270); ctx.lineTo(116 + cone, 390); ctx.lineTo(100 + cone, 380); ctx.closePath(); ctx.fill();
    ctx.save(); U.rr(ctx, x0, y0, w, h, 14); ctx.clip(); ctx.fillStyle = '#eef4fb'; ctx.fillRect(x0, y0, w, h); particles(ctx, x0, y0, w, h, lam, 1.6, Math.min(14, lam * 0.16), 10, 6); ctx.restore();
    ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, x0, y0, w, h, 14); ctx.stroke();
    const s0 = fr(t / 1.6) * lam, c0 = x0 + lam * 0.25 + s0 - lam * Math.floor((s0 + lam * 0.25) / lam); let c1 = c0; while (c1 < x0 + 40) c1 += lam;
    if (c1 + lam < x0 + w) { const y = y0 + h + 22; line(ctx, c1, y - 8, c1, y + 8, VIO, 2); line(ctx, c1 + lam, y - 8, c1 + lam, y + 8, VIO, 2); line(ctx, c1, y, c1 + lam, y, VIO, 2); U.text(ctx, 'λ', c1 + lam / 2, y - 6, { size:18, color:VIO, align:'center' }); }
    given(ctx, ['f = 680 Hz', 'v = 340 m/s', 'v = fλ']); };
  // R4: the frequency scale (log), the human hearing band shaded, an ear; a marker sweeps evenly along the whole scale
  const r4 = ctx => { panel(ctx, 24, 120, 476, 370); const x0 = 60, x1 = 470, y = 330, L0 = 0, L1 = 7, X = f => x0 + (Math.log10(f) - L0) / (L1 - L0) * (x1 - x0);
    ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(X(20), y - 60, X(20000) - X(20), 72); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(X(20), y - 60, X(20000) - X(20), 72);
    line(ctx, x0, y, x1, y, INK, 3); [[1, '1 Hz'], [100, '100 Hz'], [10000, '10 kHz'], [1e6, '1 MHz']].forEach(([f, s]) => { line(ctx, X(f), y - 8, X(f), y + 8, INK, 2); U.text(ctx, s, X(f), y + 30, { size:13, color:SOFT, align:'center' }); });
    U.text(ctx, '20 Hz', X(20), y - 72, { size:14, color:VIO, align:'center' }); U.text(ctx, '20 kHz', X(20000), y - 72, { size:14, color:VIO, align:'center' });
    const ex = 120, ey = 200; ctx.strokeStyle = '#a8714a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ex, ey, 26, Math.PI * 1.1, Math.PI * 0.6); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex + 4, ey, 12, Math.PI * 1.2, Math.PI * 0.5); ctx.stroke();
    const u = 0.5 - 0.5 * Math.cos(now() * 0.6), mx = x0 + u * (x1 - x0); ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(mx, y - 4); ctx.lineTo(mx - 8, y - 20); ctx.lineTo(mx + 8, y - 20); ctx.closePath(); ctx.fill(); line(ctx, mx, y - 20, mx, y - 40, ORG, 3); };
  // R5: a 1020 m rail; a hammer knock at the left; one pulse runs along the steel, one through the air (the given 3 s and 0.2 s, scaled)
  const r5 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const x0 = 90, x1 = 640, t = now(), per = 6, u = fr(t / per + 0.05), ta = 3, ts = 0.2, sc = 1.6;
    ctx.fillStyle = '#8a6a45'; for (let x = x0; x < x1; x += 34) ctx.fillRect(x, 330, 22, 14); ctx.fillStyle = '#9aa3b2'; ctx.fillRect(x0 - 10, 320, x1 - x0 + 20, 10);
    person(ctx, 60, 330, '#3d4152', 8 * Math.sin(t * 3)); person(ctx, 672, 330);
    const tt = u * per / sc; const fa = cl(tt / ta, 0, 1), fs = cl(tt / ts, 0, 1);
    circ(ctx, x0 + (x1 - x0) * fs, 325, 7, '#f7c948', '#9c7a10', 2); ctx.save(); ctx.globalAlpha = 0.65; ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * fa, 270, 14, -1, 1); ctx.stroke(); ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * fa - 8, 270, 22, -0.8, 0.8); ctx.stroke(); ctx.restore();
    U.text(ctx, '1020 m', (x0 + x1) / 2, 372, { size:15, color:INK, align:'center' }); arrow(ctx, x0, 360, x1, 360, SOFT, 2); arrow(ctx, x1, 360, x0, 360, SOFT, 2);
    tape(ctx, 70, 440, 560, 8000, 2000, v, 'm/s'); given(ctx, ['1020 m', '3 s', '2.8 s']); };
  // R6: a girl claps facing a cliff; a sound ring goes out to the cliff and back (the given 1.2 s, slowed down); the student's distance on a tape
  const cliff = (ctx, x, top, bot) => { ctx.fillStyle = '#9b8463'; ctx.beginPath(); ctx.moveTo(x, bot); ctx.lineTo(x + 6, top + 30); ctx.lineTo(x + 30, top); ctx.lineTo(698, top); ctx.lineTo(698, bot); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7cb36a'; ctx.fillRect(x + 26, top - 8, 698 - x - 26, 10); };
  const echoRing = (ctx, x0, xw, y, u, col) => { const go = u < 0.5, f = go ? u / 0.5 : (u - 0.5) / 0.5, xr = go ? x0 + (xw - x0) * f : xw - (xw - x0) * f; ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = col; ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); if (go) ctx.arc(xr - k * 9, y, 16 + k * 6, -0.9, 0.9); else ctx.arc(xr + k * 9, y, 16 + k * 6, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke(); } ctx.restore(); };
  const r6 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const gy = 400, t = now(); ctx.fillStyle = '#cfe3c4'; ctx.fillRect(26, gy, 672, 94); cliff(ctx, 560, 230, gy);
    person(ctx, 90, gy, '#7b5cff', 6 * Math.sin(t * 4)); echoRing(ctx, 110, 556, gy - 60, fr(t / 3.6 + 0.1), BLU);
    tape(ctx, 70, 452, 460, 400, 100, v, 'm'); given(ctx, ['t = 1.2 s', 'v = 340 m/s', '2d = vt']); };
  // R7: a boy shouts at a wall; the sound goes and returns; a small timeline shows the 0.1 s that a sound lingers in the ear
  const r7 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const gy = 400, t = now(); ctx.fillStyle = '#e6edf5'; ctx.fillRect(26, gy, 672, 94);
    ctx.fillStyle = '#c4a77d'; ctx.fillRect(520, 222, 40, gy - 222); for (let r = 0; r < 9; r++) for (let c = 0; c < 2; c++) { ctx.strokeStyle = '#9b7e55'; ctx.lineWidth = 1.5; ctx.strokeRect(520 + c * 20 + (r % 2) * 10 - 10 * (r % 2) * c, 222 + r * 20, 20, 20); }
    person(ctx, 120, gy, '#3d4152', 4 * Math.sin(t * 3)); echoRing(ctx, 140, 516, gy - 70, fr(t / 3 + 0.2), ORG);
    tape(ctx, 70, 452, 440, 50, 10, v, 'm'); given(ctx, ['0.1 s', 'v = 340 m/s']); };
  // R8: a ship sends an ultrasound pulse to the sea bed and hears it return (the given 2 s, slowed); the student's depth on a vertical tape
  const r8 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const t = now(), sy = 250, by = 470;
    ctx.fillStyle = '#d6ecfa'; ctx.fillRect(26, 198, 672, sy - 198); const g = ctx.createLinearGradient(0, sy, 0, by); g.addColorStop(0, '#5aa0d0'); g.addColorStop(1, '#1f4f7a'); ctx.fillStyle = g; ctx.fillRect(26, sy, 672, by - sy);
    ctx.fillStyle = '#b89a6a'; ctx.beginPath(); ctx.moveTo(26, by); for (let x = 26; x <= 698; x += 20) ctx.lineTo(x, by - 8 - 6 * Math.sin(x / 40)); ctx.lineTo(698, 494); ctx.lineTo(26, 494); ctx.closePath(); ctx.fill();
    const bob = 2 * Math.sin(t * 1.2), shx = 230; ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(shx - 90, sy - 14 + bob); ctx.lineTo(shx + 90, sy - 14 + bob); ctx.lineTo(shx + 70, sy + 12 + bob); ctx.lineTo(shx - 70, sy + 12 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f4f4f4'; ctx.fillRect(shx - 40, sy - 44 + bob, 70, 30); ctx.fillStyle = '#3b3f4c'; ctx.fillRect(shx - 6, sy + 10 + bob, 12, 8);
    const u = fr(t / 4 + 0.1), go = u < 0.5, f = go ? u / 0.5 : (u - 0.5) / 0.5, py = go ? sy + 20 + (by - 30 - sy) * f : by - 10 - (by - 30 - sy) * f;
    ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = go ? '#ffe27a' : '#a8f0ff'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); if (go) ctx.arc(shx, py - k * 8, 14 + k * 6, 0.6, Math.PI - 0.6); else ctx.arc(shx, py + k * 8, 14 + k * 6, Math.PI + 0.6, TAU - 0.6); ctx.stroke(); } ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, 470, 206, 220, 284, 12); ctx.fill(); vtape(ctx, 540, 230, 230, 4000, 1000, v, 'm'); given(ctx, ['t = 2 s', 'v = 1500 m/s']); };

  /* ================= H205 · Sound: Echo & Hearing ================= */
  G('osc')('H205', 'p9sound', '🔊', 'Sound: Echo & Hearing', 'Sound Waves: v = fλ, Echo 2d = vt, the 17 m Rule, Audible Range and SONAR',
    'Sound is made by vibrating objects and needs a medium (a solid, liquid or gas) to travel. It travels as a longitudinal wave: the particles of the medium move back and forth along the direction the wave goes. Sound travels faster in solids than in liquids, and faster in liquids than in gases. The speed, frequency and wavelength are linked by <b>v = fλ</b>. A bigger amplitude means a louder sound; a higher frequency means a higher pitch. An echo is sound reflected from a surface; it travels there and back, so <b>2d = vt</b>. Our ear keeps a sound for about <b>0.1 s</b>, so the echo must come back at least 0.1 s later to be heard on its own. Humans hear about <b>20 Hz to 20 kHz</b>; above that is ultrasound, used in SONAR and medical scans.',
    'v = fλ      2d = v t      d(min) = v × 0.1 s ÷ 2      speed in air ≈ 340 m/s, water ≈ 1500 m/s, steel ≈ 5000 m/s      20 Hz ≤ f(audible) ≤ 20 kHz',
    'For an echo the sound goes there and back, so halve the total distance. Turn kHz into Hz (× 1000) before you divide.',
    'Stand about 50 m from a big wall with a friend. Clap and listen for the echo, then clap in time with the echoes and count claps in 10 s to estimate the speed of sound.',
    [ chp('Crowded air', 'A tuning fork vibrates and sends sound through the air. In the picture, some regions have the air particles crowded close together. What are these regions called?',
        ['Compressions', 'Rarefactions', 'Crests of the wave', 'Troughs of the wave'], 1,
        'Where particles crowd together the pressure is high: a compression. Where they spread apart is a rarefaction. Crests and troughs belong to transverse waves, like ripples.', r1),
      chp('Two sounds', 'Two sounds are shown on the same screen. Sound A has a frequency of <b>500 Hz</b> and a tall wave. Sound B has a frequency of <b>1000 Hz</b> and a wave half as tall. Which is true?',
        ['A is louder; B has the higher pitch', 'B is louder; A has the higher pitch', 'A is louder and has the higher pitch', 'Both have the same loudness and pitch'], 1,
        'Loudness depends on amplitude: A\'s wave is taller, so A is louder. Pitch depends on frequency: B vibrates 1000 times a second, twice as often as A, so B has the higher pitch.', r2),
      pic('Wavelength', 'A speaker plays a note of <b>680 Hz</b>. Sound travels in the air at <b>340 m/s</b>. Use <b>v = fλ</b>. What is the wavelength?', 0.5, [0, 2, 0.05, 'wavelength of the note (m)'],
        'λ = v ÷ f = 340 ÷ 680 = 0.5 m. That is the distance from one compression to the next.', r3),
      chp('Can you hear it?', 'Humans can hear sounds from about <b>20 Hz</b> to <b>20 kHz</b>. Which of these frequencies can a human hear?',
        ['2000 Hz', '10 Hz', '30 000 Hz', '2 000 000 Hz'], 1,
        '2000 Hz lies between 20 Hz and 20 000 Hz (20 kHz), so we hear it. 10 Hz is infrasound (too low); 30 000 Hz and 2 000 000 Hz are ultrasound (too high).', r4),
      pic('Knock on a rail', 'Someone knocks on a steel rail <b>1020 m</b> away. The sound through the air takes <b>3 s</b> to reach you. The sound through the rail arrives <b>2.8 s</b> earlier. What is the speed of sound in steel?', 5100, [0, 8000, 100, 'speed of sound in steel (m/s)'],
        'Time in steel = 3 − 2.8 = 0.2 s. Speed = 1020 ÷ 0.2 = 5100 m/s, about 15 times faster than in air (1020 ÷ 3 = 340 m/s).', r5),
      pic('Echo from a cliff', 'Ana claps her hands and hears the echo from a cliff <b>1.2 s</b> later. Sound travels at <b>340 m/s</b>. How far away is the cliff?', 204, [0, 400, 2, 'distance to the cliff (m)'],
        'The sound goes to the cliff and back: 2d = vt = 340 × 1.2 = 408 m, so d = 408 ÷ 2 = 204 m.', r6),
      pic('Least distance for an echo', 'Our ear keeps a sound for about <b>0.1 s</b>. To hear a clear echo, the reflected sound must return at least <b>0.1 s</b> after the shout. Sound travels at <b>340 m/s</b>. What is the least distance to the wall?', 17, [0, 50, 0.5, 'least distance to the wall (m)'],
        'In 0.1 s sound goes 340 × 0.1 = 34 m, there and back. So the wall must be at least 34 ÷ 2 = 17 m away.', r7),
      pic('SONAR depth', 'A ship\'s SONAR sends an ultrasound pulse straight down. The echo from the sea bed comes back <b>2 s</b> later. Sound travels in sea water at <b>1500 m/s</b>. How deep is the sea there?', 1500, [0, 4000, 50, 'depth of the sea (m)'],
        '2d = vt = 1500 × 2 = 3000 m, so d = 3000 ÷ 2 = 1500 m.', r8) ]);
})();
