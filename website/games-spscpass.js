/* ================= HIGH SCHOOL · Real world · Sports: soccer, the through ball (syllabus topic H180) =================
   A top-down view of a pitch drawn to scale (12 px per metre), attacking to the right. A passer (orange shirt) plays
   balls to a teammate; runners leave fading trails and show dashed ghost paths ahead; velocity arrows grow and shrink
   with speed; a defender (blue shirt) shows a reach cone towards the passing lane.
   Eight rounds: how far to lead a runner (v × t), the time of a pass (d ÷ v), the length of a diagonal pass
   (Pythagoras), the speed a pass needs, the direction of the pass (atan), how far a slowing ball rolls
   (d = ut − ½at²), whether a defender can cut out a pass, and the gap in a chase (relative speed).
   Motion rules: all motion comes from the round's data on one fixed clock, or (rounds 1 and 4) shows the student's own
   value. Loops are cut at fixed times that are not the asked moment (the runner in round 1 runs for 3.5 s, the chase in
   round 8 lasts 2.5 s, the slowing ball in round 6 rolls for 3.5 s), so nothing stops at the answer. In round 7 the
   defender jogs on the spot and the ball waits at the passer's feet, so the picture does not act out the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Soccer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, DARK = '#2f3445', fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const S = 12, OWN = '#e8773f', OPP = '#3d7fd6';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 700, y = 222, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));
  const pill = (ctx, s, x, y, col = '#24405e') => U.text(ctx, s, x, y, { size:15, color:col, align:'center', bg:'rgba(255,255,255,.9)' });
  const dim = (ctx, x0, y0, x1, y1, lab) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; arrow(ctx, mx, my, x0, y0, '#24405e', 2); arrow(ctx, mx, my, x1, y1, '#24405e', 2); pill(ctx, lab, mx, my + 6); };
  const dashed = (ctx, x0, y0, x1, y1, col, lw = 2, flow = 0) => { ctx.save(); ctx.setLineDash([9, 7]); ctx.lineDashOffset = -flow; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };

  /* ---- the pitch from above: mown bands across the attacking direction (not one per metre, so they are no ruler) ---- */
  const pitch = (ctx, xr = 660) => { ctx.save(); ctx.beginPath(); ctx.rect(14, 112, xr - 14, 396); ctx.clip();
    for (let i = 0; i * 47 < xr; i++) { ctx.fillStyle = i % 2 ? '#5dae59' : '#55a452'; ctx.fillRect(14 + i * 47, 112, 47, 396); }
    line(ctx, 14, 122, xr, 122, 'rgba(255,255,255,.9)', 3);   // the touchline at the top
    ctx.restore(); };
  // a ball seen from above with a turning panel pattern
  const ball = (ctx, x, y, r = 7, spin = 0) => { circ(ctx, x, y, r, '#ffffff', DARK, 1.5); for (let k = 0; k < 3; k++) { const a = spin + k * TAU / 3; circ(ctx, x + r * 0.45 * Math.cos(a), y + r * 0.45 * Math.sin(a), r * 0.28, DARK); } };
  // a player seen from above, facing angle ang (radians on screen), legs stepping with phase ph (0 = standing)
  const player = (ctx, x, y, ang, col, ph = 0, alpha = 1) => { const st = Math.sin(ph * TAU);
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = '#2b2f3d'; U.rr(ctx, -10 + 2 * st, -6 - 6 * st, 7, 13, 3.5); ctx.fill(); U.rr(ctx, 3 - 2 * st, -6 + 6 * st, 7, 13, 3.5); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 2, 15, 8, 0, 0, TAU); ctx.fill();
    circ(ctx, -16, 2 + 4 * st, 4, '#c98b5e'); circ(ctx, 16, 2 - 4 * st, 4, '#c98b5e'); circ(ctx, 0, 2, 6.5, '#3b2a20');
    ctx.restore(); };
  // the passer at (x, y) facing ang, tapping the ball from foot to foot (ball just in front)
  const passer = (ctx, x, y, ang, withBall = true) => { const t = now(), tap = Math.sin(t * TAU / 1.4);
    player(ctx, x, y, ang, OWN, 0);
    if (withBall) ball(ctx, x + 18 * Math.cos(ang) - 5 * tap * Math.sin(ang), y + 18 * Math.sin(ang) + 5 * tap * Math.cos(ang), 7, t * 1.5); };

  /* ---- gauges on the right: they show the student's value only ---- */
  const ruler = (ctx, v, max, unit = 'm') => { const x0 = 716, x1 = 916, y = 350, X = q => x0 + (x1 - x0) * cl(q, 0, max) / max, step = max > 20 ? 5 : 1;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x0 - 14, y - 34, x1 - x0 + 40, 82, 12); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, y, x1, y, '#5d6475', 3); for (let q = 0; q <= max; q += step) { const bigT = q % (step === 1 ? 5 : 10) === 0; line(ctx, X(q), y, X(q), y + (bigT ? 13 : 7), '#5d6475', 2); if (bigT) txt(ctx, String(q), X(q), y + 30, SOFT, 13, 'center'); }
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x0, y - 12, X(v) - x0, 10);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(X(v), y - 2); ctx.lineTo(X(v) - 8, y - 18); ctx.lineTo(X(v) + 8, y - 18); ctx.closePath(); ctx.fill();
    txt(ctx, unit, x1 + 16, y + 6, SOFT, 13, 'center'); };
  const stopwatch = (ctx, v, max) => { const cx = 815, cy = 390, R = 88, A = q => -Math.PI / 2 + TAU * cl(q, 0, max) / max;
    ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 10, cy - R - 26, 20, 16, 4); ctx.fill(); circ(ctx, cx, cy, R + 8, 'rgba(255,255,255,.95)', '#5d6475', 4);
    ctx.fillStyle = 'rgba(123,92,255,.2)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, A(0), A(v)); ctx.closePath(); ctx.fill();
    for (let k = 0; k < Math.round(max / 0.1); k++) { const q = k * 0.1, a = A(q), b5 = k % 5 === 0, L = b5 ? 12 : 6; line(ctx, cx + (R - L) * Math.cos(a), cy + (R - L) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), '#5d6475', b5 ? 2.5 : 1.2);
      if (k % 10 === 0) txt(ctx, fmt(q), cx + (R - 28) * Math.cos(a), cy + (R - 28) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = A(v); line(ctx, cx, cy, cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), VIO, 3.5); circ(ctx, cx, cy, 6, VIO); txt(ctx, 's', cx, cy + 34, SOFT, 15, 'center'); };
  const speedDial = (ctx, v, max) => { const cx = 815, cy = 430, R = 100, A = q => Math.PI + Math.PI * cl(q, 0, max) / max;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(cx, cy, R + 12, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max; q += 5) { const a = A(q), L = q % 10 ? 7 : 13; line(ctx, cx + (R + 10 - L) * Math.cos(a), cy + (R + 10 - L) * Math.sin(a), cx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a), '#5d6475', 2);
      if (q % 10 === 0) txt(ctx, String(q), cx + (R - 18) * Math.cos(a), cy + (R - 18) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = A(v); line(ctx, cx, cy, cx + (R - 6) * Math.cos(a), cy + (R - 6) * Math.sin(a), VIO, 4); circ(ctx, cx, cy, 7, VIO); txt(ctx, 'm/s', cx, cy + 30, SOFT, 15, 'center'); };
  const protractor = (ctx, v, max) => { const px = 712, py = 486, R = 170, A = a => -cl(a, 0, max) * DEG;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R + 8, 0, A(max) - 0.02, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R - 4, 0, A(v), true); ctx.closePath(); ctx.fill();
    line(ctx, px, py, px + (R - 4) * Math.cos(A(v)), py + (R - 4) * Math.sin(A(v)), VIO, 3.5);
    for (let a = 0; a <= max + 1e-9; a += 5) { const c = Math.cos(A(a)), s = Math.sin(A(a)), L = a % 10 ? 8 : 14; line(ctx, px + (R + 8 - L) * c, py + (R + 8 - L) * s, px + (R + 8) * c, py + (R + 8) * s, '#5d6475', 2);
      if (a % 30 === 0) txt(ctx, a + '°', px + (R + 24) * c, py + (R + 24) * s + 5, SOFT, 13, 'center'); }
    dot(ctx, px, py, VIO, 5); };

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

  /* ---- a rolling ball along a straight path: d(t) in metres from (x0, y0) along angle a; a trail of earlier positions ---- */
  const rollBall = (ctx, x0, y0, a, d, dPrev, spin) => { const c = Math.cos(a), s = Math.sin(a);
    dPrev.forEach((q, j) => { if (q > 0.3 && q < d) circ(ctx, x0 + q * S * c, y0 + q * S * s, 6, 'rgba(255,255,255,' + (0.45 - j * 0.1).toFixed(2) + ')'); });
    ball(ctx, x0 + d * S * c, y0 + d * S * s, 7, spin); };

  /* ---- round pictures ---- */
  // R1: the teammate sprints up the wing at 6 m/s for 3.5 s, then the run starts again; the student's aim point is marked
  const R1 = { px:90, py:440, lane:200, rx:170 };
  const r1 = (ctx, v) => { const t = now(), per = 4.2, q = fr(t / per) * per, run = Math.min(q, 3.5), fade = q > 3.5 ? 1 - (q - 3.5) / 0.7 : 1, rx = R1.rx + 6 * S * run;
    pitch(ctx); dashed(ctx, R1.rx, R1.lane, 650, R1.lane, 'rgba(255,255,255,.7)', 2, t * 6 * S);   // the runner's ghost path ahead
    for (let j = 1; j <= 4; j++) { const r0 = run - j * 0.22; if (r0 > 0) player(ctx, R1.rx + 6 * S * r0, R1.lane, 0, OWN, 0, 0.12 * (5 - j) * fade); }
    player(ctx, rx, R1.lane, 0, OWN, q < 3.5 && t > 0 ? q * 2.6 : 0, fade); arrow(ctx, rx + 20, R1.lane - 26, rx + 20 + 6 * 9, R1.lane - 26, '#24405e', 3); pill(ctx, '6 m/s', rx + 46, R1.lane - 38);
    // the student's aim: a marker on the runner's path, v metres ahead of where the run starts, and the pass line to it
    const ax = R1.rx + cl(v, 0, 40) * S; dashed(ctx, R1.px + 16, R1.py - 12, ax, R1.lane, 'rgba(123,92,255,.9)', 2.5, 0);
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; [[-1, -1], [1, -1]].forEach(([a, b]) => line(ctx, ax - 8 * a, R1.lane - 8 * b + 0, ax + 8 * a, R1.lane + 8 * b, VIO, 3));
    passer(ctx, R1.px, R1.py, Math.atan2(R1.lane - R1.py, ax - R1.px));
    data(ctx, ['v = 6 m/s', 't = 2 s']); ruler(ctx, v, 30); };

  // R2 and R4: a straight 30 m pass to a teammate; R2 rolls at the given 20 m/s, R4 at the student's speed (slow motion ×3)
  const straight = (ctx, speed) => { const t = now(), x0 = 90, y0 = 330, L = 30, M = 3, fl = speed > 0.5 ? M * L / speed : Infinity, per = Math.min(fl, 9) + 1.4, q = fr(t / per) * per;
    pitch(ctx); dim(ctx, x0 + 18, y0 + 50, x0 + 18 + L * S, y0 + 50, '30 m');
    const d = fl === Infinity ? 0 : cl(q / M * speed, 0, L), dp = [1, 2, 3, 4].map(j => cl((q - j * 0.12) / M * speed, 0, L));
    player(ctx, x0 + 18 + L * S + 20, y0, Math.PI, OWN, t * 0.8);                     // the teammate jogs on the spot, facing the ball
    if (fl === Infinity) { passer(ctx, x0, y0, 0); return; }                          // no speed yet: the ball stays at the passer's feet
    player(ctx, x0, y0, 0, OWN, 0);
    if (d < L - 0.01) { rollBall(ctx, x0 + 18, y0, 0, d, dp, t * speed * 0.6); if (d > 0.2) arrow(ctx, x0 + 18 + d * S + 12, y0 - 18, x0 + 18 + d * S + 12 + speed * 2.4, y0 - 18, '#24405e', 3); }
    else ball(ctx, x0 + 18 + L * S, y0, 7, 0); };
  const r2 = (ctx, v) => { straight(ctx, 20); data(ctx, ['d = 30 m', 'v = 20 m/s']); stopwatch(ctx, v, 4); };
  const r4 = (ctx, v) => { straight(ctx, v); data(ctx, ['d = 30 m', 't = 2 s']); speedDial(ctx, v, 30); };

  // R3 and R5: the diagonal pass 24 m forward and 18 m across; the ball rolls along it at 15 m/s in slow motion ×2
  const diag = (ctx, showAngle) => { const t = now(), x0 = 100, y0 = 450, fx = x0 + 24 * S, fy = y0 - 18 * S, a = Math.atan2(fy - y0, fx - x0), M = 2, fl = M * 30 / 15, per = fl + 1.2, q = fr(t / per) * per;
    pitch(ctx);
    dashed(ctx, x0, y0, fx, y0, 'rgba(36,64,94,.75)', 2); dashed(ctx, fx, y0, fx, fy, 'rgba(36,64,94,.75)', 2);
    ctx.strokeStyle = 'rgba(36,64,94,.75)'; ctx.lineWidth = 2; ctx.strokeRect(fx - 12, y0 - 12, 12, 12);   // the right angle
    pill(ctx, '24 m', (x0 + fx) / 2, y0 + 26); pill(ctx, '18 m', fx + 34, (y0 + fy) / 2 + 5);
    arrow(ctx, x0, y0, fx - 10 * Math.cos(a), fy - 10 * Math.sin(a), 'rgba(255,255,255,.85)', 3);   // the pass vector
    if (showAngle) { ctx.strokeStyle = '#24405e'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x0, y0, 54, a, 0); ctx.stroke(); }
    player(ctx, fx + 16, fy - 10, Math.PI * 0.75, OWN, t > 0 ? t * 0.8 : 0);   // the teammate jogs on the spot at the target
    player(ctx, x0 - 14, y0 + 10, a, OWN, 0);
    const d = cl(q / M * 15, 0, 30), dp = [1, 2, 3, 4].map(j => cl((q - j * 0.12) / M * 15, 0, 30));
    rollBall(ctx, x0, y0, a, d, dp, t * 9); };
  const r3 = (ctx, v) => { diag(ctx, false); ruler(ctx, v, 40); };
  const r5 = (ctx, v) => { diag(ctx, true); protractor(ctx, v, 90); };

  // R6: the ball leaves at 15 m/s and slows by 2 m/s²; it rolls for 3.5 s (slow motion ×2) with a shrinking velocity arrow
  // and ghost balls every 0.5 s; then the loop starts again
  const r6 = (ctx, v) => { const t = now(), x0 = 70, y0 = 300, u = 15, a = 2, M = 2, T6 = 3.5, per = M * T6 + 1.2, q = fr(t / per) * per, tt = Math.min(q / M, T6);
    const dd = s => u * s - 0.5 * a * s * s; pitch(ctx); player(ctx, x0 - 18, y0, 0, OWN, 0);
    for (let k = 1; k * 0.5 < tt; k++) circ(ctx, x0 + dd(k * 0.5) * S, y0, 7, 'rgba(255,255,255,.45)', 'rgba(47,52,69,.35)', 1.5);   // strobe: equal times, shrinking gaps
    const x = x0 + dd(tt) * S, sp = u - a * tt; ball(ctx, x, y0, 7, dd(tt) * 0.9);
    arrow(ctx, x, y0 - 22, x + sp * 5, y0 - 22, '#24405e', 3);
    data(ctx, ['u = 15 m/s', 'a = 2 m/s²', 't = 2 s']); ruler(ctx, v, 40); };

  // R7: the defender jogs on the spot 5 m from the lane, reach cone towards the lane; the ball waits at the passer's feet
  const r7 = ctx => { const t = now(), lane = 400, x0 = 70, dx = 300, dy = lane - 5 * S;
    pitch(ctx, 512); dashed(ctx, x0 + 20, lane, 490, lane, 'rgba(255,255,255,.85)', 3, t * 20);   // the passing lane, flowing towards the teammate
    ctx.fillStyle = 'rgba(61,127,214,.22)'; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.arc(dx, dy, 5 * S, Math.PI / 2 - 0.7, Math.PI / 2 + 0.7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(61,127,214,.6)'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, dx + 40, dy, dx + 40, lane, '#24405e', 1.5); dim(ctx, dx + 40, dy, dx + 40, lane, '5 m');
    player(ctx, dx, dy, Math.PI / 2, OPP, t > 0 ? t * 1.6 : 0); pill(ctx, '7 m/s', dx - 4, dy - 30);
    player(ctx, 470, lane - 26, Math.PI, OWN, t > 0 ? t * 0.8 : 0);
    passer(ctx, x0, lane, 0); };

  // R8: the winger (8 m/s) and the chasing defender (7 m/s, 3 m behind) run for 2.5 s, then the chase starts again
  const r8 = (ctx, v) => { const t = now(), y0 = 300, x0 = 150, per = 3.2, q = fr(t / per) * per, s = Math.min(q, 2.5), fade = q > 2.5 ? 1 - (q - 2.5) / 0.7 : 1;
    pitch(ctx); dashed(ctx, x0 - 3 * S, y0 + 40, 650, y0 + 40, 'rgba(255,255,255,.55)', 2, t * 40);
    // the start positions, faint, with the 3 m head start
    player(ctx, x0, y0 - 18, 0, OWN, 0, 0.25); player(ctx, x0 - 3 * S, y0 + 18, 0, OPP, 0, 0.25); dim(ctx, x0 - 3 * S, y0 + 62, x0, y0 + 62, '3 m');
    const wx = x0 + 8 * s * S, dxp = x0 - 3 * S + 7 * s * S, ph = t > 0 && q < 2.5 ? q * 2.8 : 0;
    player(ctx, wx, y0 - 18, 0, OWN, ph, fade); player(ctx, dxp, y0 + 18, 0, OPP, ph, fade);
    if (fade > 0.5) { arrow(ctx, wx + 18, y0 - 44, wx + 18 + 8 * 7, y0 - 44, OWN, 3); arrow(ctx, dxp + 18, y0 + 44 + 0, dxp + 18 + 7 * 7, y0 + 44, OPP, 3); }
    // a legend by shirt colour: no words needed
    [[OWN, '8 m/s'], [OPP, '7 m/s']].forEach(([c, s2], i) => { circ(ctx, 712, 216 + i * 30, 9, c); txt(ctx, s2, 728, 222 + i * 30, VIO, 18); }); data(ctx, ['t = 4 s'], 700, 282); ruler(ctx, v, 20); };

  /* ================= H180 · Through ball ================= */
  G('w-sport')('H180', 'spscpass', '🎯', 'Through Ball', 'Leading a Moving Target: Vectors and Relative Velocity',
    'A good pass is aimed at where a teammate <b>will be</b>, not where the teammate is now. A runner at speed v covers <b>v × t</b> metres while the ball travels, so the pass must lead the runner by that much. The ball\'s own trip takes <b>t = d ÷ v</b>. A pass that goes forward and across at the same time is a <b>vector</b>: its length comes from Pythagoras, √(forward² + across²), and its direction from tan(angle) = across ÷ forward. On grass a rolling ball slows at a steady rate a, so in time t it covers <b>d = u t − ½ a t²</b>. To judge a chase, use <b>relative speed</b>: the gap between two runners changes by the difference of their speeds every second. A defender can cut out a pass only by reaching the lane before the ball, so compare how far the defender can run in the ball\'s time with the distance to the lane.',
    'lead = v × t      t = d ÷ v      length = √(f² + a²)      tan(angle) = a ÷ f      d = u t − ½ a t²      gap = start gap + (v₁ − v₂) × t',
    'Distance = speed × time, and time = distance ÷ speed. For a diagonal pass use Pythagoras for the length and tan for the angle. For a chase, subtract the speeds first.',
    'In a park, roll a ball to a friend who is walking across in front of you. Aim at your friend first, then aim ahead and count how many steps ahead works best. Then time a roll over 10 m and work out the ball\'s speed.',
    [ pic('Leading the runner', 'Your teammate sprints straight up the wing at <b>6 m/s</b>. Your pass will take <b>2 s</b> to reach the wing. How far ahead of the teammate must you aim, so that the ball and the runner arrive together?', 12, [0, 30, 1, 'lead distance (m)'],
        'In 2 s the runner covers distance = speed × time = 6 × 2 = 12 m, so aim 12 m ahead of where the runner is now.', r1),
      pic('Pass time', 'A firm pass rolls <b>30 m</b> to a teammate at a steady <b>20 m/s</b>. How long does it take, to the nearest 0.1 s?', 1.5, [0, 4, 0.1, 'pass time (s)'],
        't = d ÷ v = 30 ÷ 20 = 1.5 s.', r2),
      pic('Diagonal pass', 'The target spot is <b>24 m</b> forward and <b>18 m</b> across from the passer. How long is the pass in a straight line?', 30, [0, 40, 1, 'pass length (m)'],
        'Forward and across are at right angles, so use Pythagoras: √(24² + 18²) = √(576 + 324) = √900 = 30 m.', r3),
      pic('Pass speed', 'A <b>30 m</b> pass must reach a teammate in <b>2 s</b>, before a defender gets there. What steady speed does the ball need?', 15, [0, 30, 1, 'pass speed (m/s)'],
        'v = d ÷ t = 30 ÷ 2 = 15 m/s.', r4),
      pic('Pass direction', 'The same pass goes <b>24 m</b> forward and <b>18 m</b> across. What angle does it make with the straight-forward direction, to the nearest 0.1°?', 36.9, [0, 90, 0.1, 'angle from forward (°)'],
        'tan(angle) = across ÷ forward = 18 ÷ 24 = 0.75, so the angle = atan(0.75) ≈ 36.87 ≈ 36.9°.', r5),
      pic('Slowing ball', 'The grass slows a rolling ball. It leaves the foot at <b>15 m/s</b> and slows down at <b>2 m/s²</b>. How far does it roll in the first <b>2 s</b>?', 26, [0, 40, 1, 'distance rolled (m)'],
        'd = u × t − ½ × a × t² = 15 × 2 − ½ × 2 × 2² = 30 − 4 = 26 m. By then its speed has fallen to 15 − 2 × 2 = 11 m/s.', r6),
      chp('Through the gap?', 'A defender stands <b>5 m</b> from the passing lane and can sprint at <b>7 m/s</b>. The ball passes the defender\'s spot <b>0.6 s</b> after the kick. Does the pass get through?', ['Cut out: the defender covers 7 m', 'Through: the defender covers 4.2 m', 'Cut out: the defender covers 11.7 m', 'Through: the defender covers 0.6 m'], 2,
        'In 0.6 s the defender covers 7 × 0.6 = 4.2 m, less than the 5 m to the lane, so the ball is past before the defender can reach it.', r7),
      pic('Winning the race', 'A winger runs at <b>8 m/s</b>. A defender chases at <b>7 m/s</b>, starting <b>3 m</b> behind. How big is the gap after <b>4 s</b>?', 7, [0, 20, 1, 'gap (m)'],
        'The winger gains 8 − 7 = 1 m every second (the relative speed). After 4 s the gap is 3 + 1 × 4 = 7 m.', r8) ]);
})();
