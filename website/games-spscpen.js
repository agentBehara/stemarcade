/* ================= HIGH SCHOOL · Real world · Sports: soccer, penalty reaction (syllabus topic H178) =================
   The keeper's-eye view from the middle of the goal line: the posts and crossbar frame the picture, the pitch runs away
   in perspective to the penalty spot 11 m out, and a fictional striker runs up and strikes. The ball flies at the
   round's speed in slow motion (7× slower than real), growing as it comes closer, with a countdown ring that empties
   during the flight. In some rounds the keeper's reaction and dive are shown in the same slow motion: the gloves wait
   for the reaction time, then follow a dashed dive arc drawn bit by bit.
   Eight rounds: km/h → m/s, flight time t = d ÷ v at 25 m/s, keeper time = reaction + dive, why keepers must guess,
   flight time at 30 m/s, a scoring rate as a percentage, the chance of a save when the keeper guesses, and why
   strikers aim for the high corners.
   Motion rules: every speed and time in the animation comes from the round's data with one fixed slow-motion factor; the
   student's value is drawn only on the gauge at the right (speed dial, stopwatch or percentage bar). No numbers or timers
   are drawn on the moving scene. In round 7 the probability tree lights each path in turn for the same time. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Soccer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#2f3445', fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 700, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  /* ---- the keeper's-eye view: horizon y HY, focal length F px, keeper's eyes 1.7 m above the grass ---- */
  const HY = 168, F = 420, EYE = 1.7, M = 7;   // M: slow-motion factor (the scene runs 7 times slower than real time)
  const P = (cx, X, Y, z) => [cx + F * X / z, HY + F * (EYE - Y) / z];
  // a ball seen in perspective, with a turning panel pattern
  const ball = (ctx, x, y, r, spin) => { circ(ctx, x, y, r, '#ffffff', DARK, Math.max(1, r * 0.08));
    if (r > 3) for (let k = 0; k < 3; k++) { const a = spin + k * TAU / 3; circ(ctx, x + r * 0.5 * Math.cos(a), y + r * 0.5 * Math.sin(a), r * 0.26, DARK); } };
  // a generic striker silhouette of height h px standing at foot point (x, y); step 0…1 runs the legs; kick 0…1 swings the right leg
  const striker = (ctx, x, y, h, step, kick) => { const u = h / 10, sw = Math.sin(step * TAU) * 0.6;
    ctx.strokeStyle = '#1f3b70'; ctx.lineWidth = Math.max(2, u * 1.1); ctx.lineCap = 'round';
    const hip = [x, y - 4.6 * u], kneeL = [x - 0.6 * u + sw * 1.4 * u, y - 2.4 * u], kneeR = [x + 0.6 * u - sw * 1.4 * u - kick * 1.6 * u, y - 2.4 * u + kick * 0.6 * u];
    [[kneeL, [kneeL[0] - sw * 0.6 * u, y]], [kneeR, [kneeR[0] + sw * 0.6 * u - kick * 1.8 * u, y - kick * 1.4 * u]]].forEach(([k, f]) => { ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(k[0], k[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); });
    ctx.strokeStyle = '#e8533f'; ctx.lineWidth = Math.max(3, u * 2.4); ctx.beginPath(); ctx.moveTo(x, y - 4.6 * u); ctx.lineTo(x, y - 7.6 * u); ctx.stroke();   // shirt
    ctx.strokeStyle = '#c98b5e'; ctx.lineWidth = Math.max(1.5, u * 0.8); ctx.beginPath(); ctx.moveTo(x - 1.8 * u - sw * u, y - 5.2 * u); ctx.lineTo(x, y - 7.2 * u); ctx.lineTo(x + 1.8 * u + sw * u, y - 5.2 * u); ctx.stroke();
    ctx.lineCap = 'butt'; circ(ctx, x, y - 8.6 * u, 1.05 * u, '#3b2a20'); };
  // a glove (the keeper's own hand, seen from behind)
  const glove = (ctx, x, y, s, flip) => { ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
    ctx.fillStyle = '#f2b233'; U.rr(ctx, -16, -18, 32, 30, 10); ctx.fill(); ctx.strokeStyle = '#a8761a'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#f2b233'; U.rr(ctx, -15 + k * 8, -34, 7, 20, 3.5); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#f2b233'; U.rr(ctx, 12, -12, 14, 8, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2f3445'; ctx.fillRect(-16, 10, 32, 8); ctx.restore(); };

  // timing of one slow-motion loop for a given ball speed v (m/s) and keeper time (s, 0 = no dive shown)
  const timing = (v, kt) => { const run = 1.4, fl = M * 11 / v, dv = kt ? M * kt : 0, end = run + Math.max(fl, dv); return { run, fl, end, per: end + 1.3 }; };
  // the whole view. o.v ball speed; o.kt keeper total time; o.react reaction part; o.tx, o.ty target corner (m); o.ball false hides the kick
  const scene = (ctx, o) => { const xr = o.xr || 660, cx = (14 + xr) / 2, t = now(), v = o.v || 25, tm = timing(v, o.kt || 0), tt = fr(t / tm.per) * tm.per;
    ctx.save(); ctx.beginPath(); ctx.rect(14, 112, xr - 14, 396); ctx.clip();
    // stands with a calm crowd, then the pitch in perspective
    ctx.fillStyle = '#4c5677'; ctx.fillRect(14, 112, xr - 14, HY - 112); ctx.fillStyle = '#3d4664'; ctx.fillRect(14, HY - 14, xr - 14, 14);
    const CC = ['#e8b04a', '#d9d4e8', '#7fb0e0', '#e86a6a', '#9ad08a'];
    for (let i = 0; i < 70; i++) { const x = 18 + ((i * 37) % (xr - 30)), y = 124 + (i * 13) % 26 + 1.5 * Math.sin(t * 1.2 + i * 0.9); circ(ctx, x, y, 3, CC[i % 5]); }
    for (let k = 0; k < 16; k++) { const z0 = 1.2 * Math.pow(1.28, k), z1 = z0 * 1.28, y0 = HY + F * EYE / z1, y1 = Math.min(520, HY + F * EYE / z0); ctx.fillStyle = k % 2 ? '#5dae59' : '#55a452'; ctx.fillRect(14, y0, xr - 14, y1 - y0 + 1); }
    ctx.fillStyle = '#55a452'; ctx.fillRect(14, HY, xr - 14, 3);
    // lines: six-yard line (5.5 m) and penalty-area line (16.5 m), their sides, the spot at 11 m
    const gl = (X0, z0, X1, z1) => { const a = P(cx, X0, 0, z0), b = P(cx, X1, 0, z1); line(ctx, a[0], a[1], b[0], b[1], 'rgba(255,255,255,.9)', 2.5); };
    gl(-9.16, 5.5, 9.16, 5.5); gl(-9.16, 0.6, -9.16, 5.5); gl(9.16, 0.6, 9.16, 5.5); gl(-20.16, 16.5, 20.16, 16.5); gl(-20.16, 1.2, -20.16, 16.5); gl(20.16, 1.2, 20.16, 16.5);
    const sp = P(cx, 0, 0, 11); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(sp[0], sp[1], 4, 1.6, 0, 0, TAU); ctx.fill();
    // the striker: runs in from behind-left, strikes at the end of the run-up, then stands
    const ph = tt / tm.run, zS = 11.6 + 2.6 * (1 - ease(Math.min(1, ph))), XS = -0.5 - 2.2 * (1 - ease(Math.min(1, ph))), [fx, fy] = P(cx, XS, 0, zS), hpx = F * 1.75 / zS;
    const kick = ph < 0.85 ? 0 : ph < 1.15 ? Math.sin((ph - 0.85) / 0.3 * Math.PI) : 0;
    if (o.ball !== false) striker(ctx, fx, fy, hpx, ph < 1 ? ph * 3 : 0, kick); else striker(ctx, sp[0] - 14, fy, F * 1.75 / 12.4, 0, 0);
    // the ball: still on the spot, then flying towards the target corner, growing as it comes
    let flightLeft = 1;
    if (o.ball !== false) { const s = cl((tt - tm.run) / tm.fl, 0, 1); flightLeft = 1 - s;
      const bp = s => { const z = 11 * (1 - 0.9 * s); return P(cx, o.tx * 0.9 * s, 0.11 + (o.ty - 0.11) * 0.9 * s, z).concat([F * 0.11 / z]); };
      if (tt < tm.run + tm.fl) { const [bx, by, br] = bp(s);
        // faint trail of earlier positions
        for (let j = 1; j <= 4; j++) { const s2 = s - j * 0.035; if (s2 <= 0) break; const [qx, qy, qr] = bp(s2); circ(ctx, qx, qy, qr, 'rgba(255,255,255,' + (0.35 - j * 0.07).toFixed(2) + ')'); }
        ball(ctx, bx, by, br, t * 5); } }
    // the keeper's gloves: bounce on the toes, or wait for the reaction time and then follow the dive arc
    const gy = 468 + 4 * Math.sin(t * TAU / 1.1);
    if (o.kt) { const react = o.react || 0.2, dt = tt - tm.run, a0 = [cx - 120, 470], a1 = [70, 380], mid = [(a0[0] + a1[0]) / 2 - 10, Math.min(a0[1], a1[1]) - 60];
      const q = dt <= react * M ? 0 : cl((dt - react * M) / ((o.kt - react) * M), 0, 1), qe = q;
      const pt = s => [(1 - s) * (1 - s) * a0[0] + 2 * (1 - s) * s * mid[0] + s * s * a1[0], (1 - s) * (1 - s) * a0[1] + 2 * (1 - s) * s * mid[1] + s * s * a1[1]];
      ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const [x, y] = pt(k / 24); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
      if (qe > 0) { ctx.strokeStyle = '#f2b233'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const [x, y] = pt(k / 24 * qe); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      const [gx, gy2] = pt(qe); glove(ctx, gx, qe ? gy2 : gy, 1.1, false); glove(ctx, cx + 120 - qe * 60, gy + qe * 20, 1.1, true);
      // the reaction: a small ring round the left glove while the keeper's brain is still catching up
      if (dt > 0 && dt <= react * M) circ(ctx, gx, gy - 8, 26 + 6 * (dt / (react * M)), null, 'rgba(255,255,255,.7)', 2); }
    else if (o.gloves !== false) { glove(ctx, cx - 120, gy, 1.1, false); glove(ctx, cx + 120, gy, 1.1, true); }
    // posts and crossbar frame the view (the keeper stands in the middle of the goal line)
    ctx.fillStyle = '#f4f6fb'; ctx.fillRect(14, 112, 14, 396); ctx.fillRect(xr - 14, 112, 14, 396); ctx.fillRect(14, 112, xr - 14, 12);
    ctx.strokeStyle = 'rgba(47,52,69,.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(14, 112, xr - 14, 396);
    // the countdown ring: full before the kick, empties during the flight
    if (o.ball !== false) { const rx = xr - 52, ry = 160; circ(ctx, rx, ry, 22, 'rgba(255,255,255,.85)', '#5d6475', 2);
      if (flightLeft > 0.002) { ctx.fillStyle = 'rgba(232,83,63,.75)'; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.arc(rx, ry, 18, -Math.PI / 2, -Math.PI / 2 + TAU * flightLeft); ctx.closePath(); ctx.fill(); }
      ball(ctx, rx, ry, 6, 0); }
    if (o.over) o.over(ctx, cx, xr);
    ctx.restore(); };

  /* ---- gauges on the right: they show the student's value only ---- */
  const speedDial = (ctx, v, max) => { const cx = 815, cy = 410, R = 100, A = q => Math.PI + Math.PI * cl(q, 0, max) / max;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(cx, cy, R + 12, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max; q += 5) { const a = A(q), L = q % 10 ? 7 : 13; line(ctx, cx + (R + 10 - L) * Math.cos(a), cy + (R + 10 - L) * Math.sin(a), cx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a), '#5d6475', 2);
      if (q % 10 === 0) txt(ctx, String(q), cx + (R - 18) * Math.cos(a), cy + (R - 18) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = A(v); line(ctx, cx, cy, cx + (R - 6) * Math.cos(a), cy + (R - 6) * Math.sin(a), VIO, 4); circ(ctx, cx, cy, 7, VIO); txt(ctx, 'm/s', cx, cy + 30, SOFT, 15, 'center'); };
  const stopwatch = (ctx, v, max) => { const cx = 815, cy = 380, R = 92, A = q => -Math.PI / 2 + TAU * cl(q, 0, max) / max;
    ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 10, cy - R - 26, 20, 16, 4); ctx.fill(); circ(ctx, cx, cy, R + 8, 'rgba(255,255,255,.95)', '#5d6475', 4);
    ctx.fillStyle = 'rgba(123,92,255,.2)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, A(0), A(v)); ctx.closePath(); ctx.fill();
    for (let k = 0; k < Math.round(max / 0.1); k++) { const q = k * 0.1, a = A(q), big5 = k % 5 === 0, L = big5 ? 12 : 6; line(ctx, cx + (R - L) * Math.cos(a), cy + (R - L) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), '#5d6475', big5 ? 2.5 : 1.5);
      if (big5) txt(ctx, fmt(q), cx + (R - 28) * Math.cos(a), cy + (R - 28) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = A(v); line(ctx, cx, cy, cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), VIO, 3.5); circ(ctx, cx, cy, 6, VIO); txt(ctx, 's', cx, cy + 34, SOFT, 15, 'center'); };
  const pctBar = (ctx, v) => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * cl(q, 0, 100) / 100;
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= 100; q += 25) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, q + '%', x + 30, Y(q) + 5, SOFT, 13); }
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Y(v), 20, y0 - Y(v));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  /* ---- 40 kicks of one season: 30 goals (ball in the net) and 10 saves or misses (glove), in a fixed order ---- */
  const SEASON = (() => { const a = []; let s = 7; for (let i = 0; i < 40; i++) { s = (s * 37 + 11) % 101; a.push(s); } const idx = a.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]).slice(0, 10).map(p => p[1]); return a.map((_, i) => !idx.includes(i)); })();
  const seasonGrid = ctx => { const t = now(), cur = Math.floor(t / 0.6) % 40;
    for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), x = 40 + c * 72, y = 170 + r * 64, on = i === cur && t > 0;
      ctx.fillStyle = on ? '#fff8dc' : 'rgba(255,255,255,.92)'; U.rr(ctx, x, y, 62, 52, 8); ctx.fill(); ctx.strokeStyle = on ? ORG : '#c3c8d6'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      // a tiny goal frame
      ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 10, y + 44); ctx.lineTo(x + 10, y + 14); ctx.lineTo(x + 52, y + 14); ctx.lineTo(x + 52, y + 44); ctx.stroke();
      ctx.strokeStyle = 'rgba(93,100,117,.3)'; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) line(ctx, x + 10 + k * 8.4, y + 14, x + 10 + k * 8.4, y + 44, 'rgba(93,100,117,.3)', 1);
      const b = on ? 2 * Math.sin(t * TAU / 0.6 * 0.5) : 0;
      if (SEASON[i]) ball(ctx, x + 22 + (i % 3) * 9, y + 32 + b, 7, i); else glove(ctx, x + 31, y + 36 + b, 0.42, i % 2 === 0); } };

  /* ---- the probability tree for round 7: kick → right side ½ / wrong side ½; right side → save ½ / beaten ½ ---- */
  const tree = ctx => { const t = now(), N = [[80, 330], [260, 230], [260, 430], [450, 170], [450, 290]], E = [[0, 1], [0, 2], [1, 3], [1, 4]];
    const paths = [[0, 2], [0, 1, 3], [0, 1, 4]], leaf = [2, 3, 4], cyc = 2.4, pi = Math.floor(t / cyc) % 3, q = fr(t / cyc);
    E.forEach(([a, b]) => line(ctx, N[a][0], N[a][1], N[b][0], N[b][1], '#9aa1b2', 4));
    // the lit path for this kick: a glow runs from the kick to one outcome
    const pth = paths[pi], segs = pth.length - 1, sp = Math.min(1, q / 0.7) * segs;
    for (let s = 0; s < segs; s++) { const f = cl(sp - s, 0, 1); if (f <= 0) break; const [x0, y0] = N[pth[s]], [x1, y1] = N[pth[s + 1]]; line(ctx, x0, y0, x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, ORG, 6); }
    E.forEach(([a, b]) => U.text(ctx, '½', (N[a][0] + N[b][0]) / 2, (N[a][1] + N[b][1]) / 2 - 8, { size:20, color:'#24405e', align:'center', bg:'rgba(255,255,255,.9)' }));
    // nodes: the kick, the keeper's guess (glove on the right or wrong side), the outcomes
    circ(ctx, N[0][0], N[0][1], 26, '#fff', '#5d6475', 2.5); ball(ctx, N[0][0], N[0][1], 12, t * 2);
    const dive = (x, y, side) => { circ(ctx, x, y, 28, '#fff', '#5d6475', 2.5); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.strokeRect(x - 18, y - 10, 36, 22); glove(ctx, x + side * 11, y + 4, 0.32, side < 0); ball(ctx, x - 11, y + 4, 4.5, 0); };
    dive(N[1][0], N[1][1], -1); dive(N[2][0], N[2][1], 1);
    circ(ctx, N[3][0], N[3][1], 28, '#fff', '#5d6475', 2.5); glove(ctx, N[3][0], N[3][1] + 8, 0.5, false); ball(ctx, N[3][0] + 2, N[3][1] - 8, 6, 0);
    { const [x, y] = N[4]; circ(ctx, x, y, 28, '#fff', '#5d6475', 2.5); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.strokeRect(x - 18, y - 10, 36, 22); ball(ctx, x - 6, y + 2, 7, 0); }
    const lf = N[leaf[pi]]; circ(ctx, lf[0], lf[1], 32 + 3 * Math.sin(q * Math.PI), null, 'rgba(232,140,40,' + (q > 0.7 ? 0.8 : 0).toFixed(2) + ')', 3); };

  /* ---- round pictures ---- */
  const tag = (ctx, s, x, y) => U.text(ctx, s, x, y, { size:15, color:'#24405e', align:'center', bg:'rgba(255,255,255,.9)' });
  const r1 = (ctx, v) => { scene(ctx, { v:25, tx:-2.6, ty:0.6 }); data(ctx, ['v = 90 km/h', '1 km = 1000 m', '1 h = 3600 s'], 700, 222); speedDial(ctx, v, 60); };
  const r2 = (ctx, v) => { scene(ctx, { v:25, tx:2.4, ty:1.6, over:(c, cx) => tag(c, '11 m', cx + 56, 240) }); stopwatch(ctx, v, 1.5); };
  const r3 = (ctx, v) => { scene(ctx, { v:25, tx:-2.6, ty:0.9, kt:0.8, react:0.2 }); stopwatch(ctx, v, 2); };
  const r4 = ctx => scene(ctx, { xr:512, v:25, tx:-2.6, ty:0.9, kt:0.8, react:0.2 });
  const r5 = (ctx, v) => { scene(ctx, { v:30, tx:2.5, ty:0.4, over:(c, cx) => tag(c, '11 m', cx + 56, 240) }); stopwatch(ctx, v, 1.5); };
  const r6 = (ctx, v) => { ctx.fillStyle = 'rgba(85,164,82,.18)'; U.rr(ctx, 26, 156, 600, 342, 16); ctx.fill(); seasonGrid(ctx); pctBar(ctx, v); };
  const r7 = (ctx, v) => { ctx.fillStyle = 'rgba(85,164,82,.14)'; U.rr(ctx, 26, 130, 520, 370, 16); ctx.fill(); tree(ctx); pctBar(ctx, v); };
  // R8: no kick; the gloves wait in the middle and dive arcs to the four corners are drawn in turn, all at the same pace
  const r8 = ctx => { const xr = 512, cx = (14 + xr) / 2; scene(ctx, { xr, ball:false, gloves:false, over:(c) => { const t = now(), corners = [[-3.4, 2.2], [3.4, 2.2], [-3.4, 0.25], [3.4, 0.25]], k = Math.floor(t / 2.2) % 4, q = ease(fr(t / 2.2) / 0.8);
      const a0 = [cx, 360 + 4 * Math.sin(t * TAU / 1.1)], tg = corners.map(([X, Y]) => [cx + Math.sign(X) * (cx - 44), Y > 1 ? 140 : 480]);
      tg.forEach(([x, y], i) => { ctx.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(a0[0], a0[1]); c.quadraticCurveTo((a0[0] + x) / 2, Math.min(a0[1], y) - 30, x, y); c.stroke(); ctx.setLineDash([]); circ(c, x, y, 13, null, 'rgba(255,255,255,.8)', 2.5); });
      const [x, y] = tg[k], mx = (a0[0] + x) / 2, my = Math.min(a0[1], y) - 30, b = (s, p0, p1, p2) => (1 - s) * (1 - s) * p0 + 2 * (1 - s) * s * p1 + s * s * p2;
      c.strokeStyle = '#f2b233'; c.lineWidth = 4; c.beginPath(); for (let j = 0; j <= 20; j++) { const s = j / 20 * q, px = b(s, a0[0], mx, x), py = b(s, a0[1], my, y); j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
      glove(c, b(q, a0[0], mx, x), b(q, a0[1], my, y), 0.8, x < cx); } }); };

  /* ================= H178 · Penalty reaction ================= */
  G('w-sport')('H178', 'spscpen', '⚽', 'Penalty Reaction', 'Time, Speed and Chance in a Penalty: t = d ÷ v',
    'A penalty is taken from a spot <b>11 m</b> from the goal line. The time the ball takes to arrive is <b>t = d ÷ v</b>, with the speed in metres per second: to change km/h into m/s, multiply by 1000 and divide by 3600 (that is, divide by 3.6). A keeper needs a <b>reaction time</b> to see the kick and start moving, and then a <b>dive time</b> to reach the ball; the two add up. Comparing the keeper\'s total time with the ball\'s flight time shows who wins the race. Rates are written as <b>percentages</b>: part ÷ whole × 100. When two things must both happen, such as guessing the right side and then making the save, their chances <b>multiply</b>. Strikers weigh the same chances: a shot that is hard to reach is also easier to send wide or over.',
    't = d ÷ v      km/h ÷ 3.6 = m/s      keeper time = reaction + dive      % = part ÷ whole × 100      P(A and B) = P(A) × P(B)',
    'Change km/h to m/s first (÷ 3.6), then divide the distance by the speed. Percentages: part ÷ whole × 100. Chances of two steps in a row multiply.',
    'Ask a friend to drop a ruler between your open fingers without warning and catch it: the distance it falls tells your reaction time (about 0.2 s if it falls 20 cm). Then time how long a ball rolled at walking pace takes to cover 11 m.',
    [ pic('Ball speed', 'A striker hits a penalty at <b>90 km/h</b>. What is that speed in metres per second?', 25, [0, 60, 1, 'ball speed (m/s)'],
        '90 km/h = 90 × 1000 m ÷ 3600 s = 90 000 ÷ 3600 = 25 m/s (the same as 90 ÷ 3.6).', r1),
      pic('Flight time', 'The ball travels the <b>11 m</b> from the spot to the goal line at <b>25 m/s</b>. How long does it take, to the nearest 0.01 s?', 0.44, [0, 1.5, 0.01, 'ball flight time (s)'],
        't = d ÷ v = 11 ÷ 25 = 0.44 s, less than half a second.', r2),
      pic('Keeper\'s time', 'A keeper needs <b>0.2 s</b> to react to the kick and then <b>0.6 s</b> to dive to a low corner. How long does the keeper need in total?', 0.8, [0, 2, 0.1, 'keeper time (s)'],
        'Keeper time = reaction + dive = 0.2 + 0.6 = 0.8 s.', r3),
      chp('Too fast to react', 'The ball reaches the line in <b>0.44 s</b>, but the keeper needs <b>0.8 s</b> to react and dive. What must a keeper do to have a chance?', ['Wait for the ball, then react quickly', 'Pick a side early from the run-up', 'Stand still in the middle every time', 'Dive only once the ball is halfway'], 2,
        '0.8 s is longer than 0.44 s, so a keeper who waits to see the ball is always too late. Keepers read the run-up and the hips and pick a side as the ball is struck; a guess is the only way to arrive in time.', r4),
      pic('A harder strike', 'Another penalty is struck at <b>30 m/s</b>. How long does it take to cover the <b>11 m</b>, to the nearest 0.01 s?', 0.37, [0, 1.5, 0.01, 'ball flight time (s)'],
        't = 11 ÷ 30 ≈ 0.367 ≈ 0.37 s: 0.07 s less than at 25 m/s.', r5),
      pic('Scoring rate', 'In one season a club\'s players take <b>40</b> penalties and score <b>30</b> of them. What percentage do they score?', 75, [0, 100, 1, 'penalties scored (%)'],
        '30 ÷ 40 = 0.75, and 0.75 × 100 = 75%. The other 10 penalties, 25%, are saved or missed.', r6),
      pic('Guess and save', 'A keeper dives the <b>right way half the time</b>, and saves <b>half</b> of the shots when the guess is right. A wrong guess never saves. What percentage of penalties does the keeper save?', 25, [0, 100, 1, 'penalties saved (%)'],
        'Both must happen: right side (½) and then the save (½). ½ × ½ = ¼ = 25% of penalties saved.', r7),
      chp('High corners', 'Coaches tell strikers to aim for the <b>top corners</b>. Why there, and what is the catch?', ['Balls kicked high always fly faster', 'The longest dive, but easy to miss', 'High shots can never go over the bar', 'The keeper may not jump for the ball'], 2,
        'The top corners are the farthest points from the keeper\'s hands, and reaching them needs a dive both sideways and upward against gravity, so it takes the longest and saves there are rare. But the target is near the frame, so a small error sends the ball wide or over the bar.', r8) ]);
})();
