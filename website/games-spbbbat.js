/* ================= Real World · Sports · Baseball: Sweet Spot Collision (syllabus topic H173) =================
   A slow-motion close-up of a bat meeting a ball, seen from above: the bat swings round the batter's hands, the ball
   comes in, squashes against the barrel and springs off, with before/after velocity arrows, and a force–time graph
   whose spike is drawn live during the contact.
   Eight rounds: momentum p = mv, impulse as the change in momentum, average force F = J ÷ Δt, why the sweet spot,
   the coefficient of restitution, exit speed from a bat-test rule, a faster swing, and bat speed vs pitch speed.
   The loop is the same for every slider value; slider-driven arrows and gauges have their own scale and never meet
   a target. The choice rounds use the same neutral swing. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Baseball';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 486) => { list.forEach(g => { ctx.save(); ctx.font = '800 19px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 34, 17); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 2, { size:19, color:VIO }); x += w + 12; }); };

  /* ---- the close-up: a bat swinging round the hands (pivot), contact point C on the sweet spot ---- */
  const P = { x:300, y:440 }, LB = 290, SS = 230, C = { x:P.x, y:P.y - SS }, R = 16;   // bat length, sweet-spot distance, ball radius
  const OUT = -0.16;   // outgoing direction (a rising line drive)
  // the loop on screen: 0–2 s ball in and bat swinging, 2–2.8 s contact, 2.8–4.6 s ball out, then a short hold
  const L = 5.4, T_IN = 2, T_C = 0.8, T_OUT = 1.8, U0 = 3.5;
  const phase = () => fr((now() + U0) / L) * L;
  const angleAt = u => { const a0 = Math.PI + 0.25, ac = Math.PI * 1.5, a1 = TAU - 0.35;   // swinging left → up (contact) → right
    if (u < T_IN) return a0 + (ac - a0) * ease(0.15 + 0.85 * u / T_IN) / ease(1);
    if (u < T_IN + T_C) return ac + 0.06 * (u - T_IN) / T_C;
    return ac + 0.06 + (a1 - ac - 0.06) * ease((u - T_IN - T_C) / (T_OUT + 0.6)); };
  const bat = (ctx, a) => { ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(a); const w = s => s < 0.45 ? 5 : s < 0.8 ? 5 + 8 * (s - 0.45) / 0.35 : 13;
    const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#e2b878'); g.addColorStop(0.5, '#c58e4e'); g.addColorStop(1, '#9c6a33'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, -w(0)); for (let k = 0; k <= 20; k++) { const s = k / 20; ctx.lineTo(s * LB, -w(s)); } ctx.arc(LB, 0, 13, -Math.PI / 2, Math.PI / 2);
    for (let k = 20; k >= 0; k--) { const s = k / 20; ctx.lineTo(s * LB, w(s)); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#7a5226'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#7a5226'; ctx.fillRect(-8, -7, 8, 14); ctx.restore();
    circ(ctx, P.x, P.y, 11, '#a8714a', '#6e4a2e', 2); circ(ctx, P.x + 14 * Math.cos(a), P.y + 14 * Math.sin(a), 10, '#a8714a', '#6e4a2e', 2); };
  // a big baseball, optionally squashed along the x axis
  const bigBall = (ctx, x, y, sx = 1, sy = 1, spin = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); circ(ctx, 0, 0, R, '#fbfbf6', '#9a9a90', 1.5);
    ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(-R * 1.25 * Math.cos(spin), -R * 1.25 * Math.sin(spin), R * 0.95, spin - 0.75, spin + 0.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(R * 1.25 * Math.cos(spin), R * 1.25 * Math.sin(spin), R * 0.95, spin + Math.PI - 0.75, spin + Math.PI + 0.75); ctx.stroke(); ctx.restore(); };
  const XIN = 660, XC = C.x + 13 + R;   // where the incoming ball starts, and its centre at first touch
  // where the ball is at loop time u; k is the squash (0 to 1 to 0 during contact)
  const ballAt = (u, vout = 1.25) => { if (u < T_IN) { const s = u / T_IN; return { x:XIN + (XC - XIN) * s, y:C.y, k:0, s, st:'in' }; }
    if (u < T_IN + T_C) { const q = (u - T_IN) / T_C; return { x:XC - 8 * Math.sin(Math.PI * q), y:C.y, k:Math.sin(Math.PI * q), q, st:'c' }; }
    const s = Math.min(1.25, (u - T_IN - T_C) / T_OUT * vout), d = (XIN - XC) * s; return { x:XC + d * Math.cos(OUT), y:C.y + d * Math.sin(OUT), k:0, s, st:'out' }; };
  // the whole close-up; o.vin, o.vout: given speeds for the arrows (m/s); o.vb: bat speed arrow; o.lab: show speed labels
  const scene = (ctx, o = {}) => { const VO = o.vout != null ? o.vout : 50, u = phase(), b = ballAt(u, VO / (o.vin || 40));
    ctx.fillStyle = 'rgba(255,255,255,.55)'; U.rr(ctx, 24, 120, 660, 330, 18); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); U.rr(ctx, 24, 120, 660, 330, 18); ctx.clip();
    // the swing arc and the ball's line, faint
    ctx.setLineDash([4, 8]); ctx.strokeStyle = 'rgba(122,82,38,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(P.x, P.y, SS, Math.PI + 0.25, TAU - 0.35); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,80,120,.35)'; line(ctx, XC, C.y, XIN + 30, C.y, 'rgba(80,80,120,.35)', 2); line(ctx, XC, C.y, XC + 420 * Math.cos(OUT), C.y + 420 * Math.sin(OUT), 'rgba(80,80,120,.35)', 2); ctx.setLineDash([]);
    bat(ctx, angleAt(u));
    // dotted trail behind a moving ball
    if (b.st !== 'c') for (let j = 1; j <= 6; j++) { const bb = ballAt(Math.max(0, u - j * 0.07), VO / (o.vin || 40)); if (bb.st === b.st) circ(ctx, bb.x, bb.y, 3, 'rgba(90,90,120,' + (0.5 - j * 0.07).toFixed(2) + ')'); }
    const spin = now() * (b.st === 'out' ? -7 : 4);
    if (b.st === 'c') bigBall(ctx, b.x, b.y, 1 - 0.42 * b.k, 1 + 0.2 * b.k, spin); else bigBall(ctx, b.x, b.y, 1, 1, spin);
    // velocity arrows: before (on the incoming ball or its ghost), after (on the outgoing ball)
    const sc = 2.2, vin = o.vin || 40, vout = VO;
    if (b.st === 'in') arrow(ctx, b.x - R - 4, b.y, b.x - R - 4 - vin * sc, b.y, BLU, 4);
    else { ctx.globalAlpha = 0.35; bigBall(ctx, 560, C.y, 1, 1, 0); ctx.globalAlpha = 1; arrow(ctx, 560 - R - 4, C.y, 560 - R - 4 - vin * sc, C.y, 'rgba(58,111,216,.55)', 4); }
    if (b.st === 'out') arrow(ctx, b.x + (R + 4) * Math.cos(OUT), b.y + (R + 4) * Math.sin(OUT), b.x + (R + 4 + vout * sc) * Math.cos(OUT), b.y + (R + 4 + vout * sc) * Math.sin(OUT), RED, 4);
    if (o.vb) { const a = angleAt(u), tx = -Math.sin(a), ty = Math.cos(a), sx = P.x + (SS - 34) * Math.cos(a), sy = P.y + (SS - 34) * Math.sin(a);   // the barrel's velocity: along the swing, drawn just below the contact point
      arrow(ctx, sx, sy, sx + o.vb * sc * tx, sy + o.vb * sc * ty, GRN, 4); }
    ctx.restore();
    if (o.lab) { U.text(ctx, vin + ' m/s', 560, C.y + 46, { size:16, color:BLU, align:'center', bg:'rgba(255,255,255,.85)' });
      if (o.vout) U.text(ctx, vout + ' m/s', 450, 158, { size:16, color:RED, align:'center', bg:'rgba(255,255,255,.85)' }); }
    slowTag(ctx); return { u, b }; };
  const slowTag = ctx => { ctx.fillStyle = 'rgba(43,35,64,.72)'; U.rr(ctx, 36, 132, 150, 26, 13); ctx.fill(); const a = now() * 2;
    circ(ctx, 52, 145, 7, null, '#fff', 2); line(ctx, 52, 145, 52 + 5 * Math.sin(a), 145 - 5 * Math.cos(a), '#fff', 2); word(ctx, 'slow motion', 66, 151, '#fff', 13, 'left', 114); };

  /* ---- the force–time graph: a spike drawn live during the contact (no force numbers: shape only) ---- */
  const GX = 712, GY = 410, GW = 200, GH = 170;
  const graph = (ctx, u) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 206, 230, 244, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, 'force on the ball', 815, 228, INK, 14, 'center', 210);
    arrow(ctx, GX, GY, GX + GW + 8, GY, SOFT, 2); arrow(ctx, GX, GY, GX, GY - GH - 6, SOFT, 2); txt(ctx, 'F', GX + 8, GY - GH + 6, SOFT, 15); txt(ctx, 't', GX + GW + 4, GY - 8, SOFT, 15);
    const t0 = GX + 40, tw = 120; [0, 0.5, 1].forEach(k => { line(ctx, t0 + k * tw, GY, t0 + k * tw, GY + 6, SOFT, 1.5); U.text(ctx, fmt(k), t0 + k * tw, GY + 22, { size:12, color:SOFT, align:'center' }); });
    U.text(ctx, 'ms', GX + GW, GY + 22, { size:12, color:SOFT, align:'right' });
    let q = u < T_IN ? 0 : u < T_IN + T_C ? (u - T_IN) / T_C : 1; const fade = u < T_IN ? 1 - u / T_IN * 0.75 : 1; if (u < T_IN) q = 1;   // the last spike fades while the next ball comes in
    ctx.save(); ctx.globalAlpha = fade; ctx.fillStyle = 'rgba(192,57,43,.15)'; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(t0, GY);
    const n = Math.max(1, Math.round(40 * q)); for (let k = 0; k <= n; k++) { const s = k / 40; ctx.lineTo(t0 + s * tw, GY - (GH - 24) * Math.pow(Math.sin(Math.PI * s), 1.6)); }
    ctx.stroke(); ctx.lineTo(t0 + n / 40 * tw, GY); ctx.closePath(); ctx.fill(); ctx.restore();
    if (u >= T_IN && u < T_IN + T_C) { const x = t0 + q * tw; ctx.setLineDash([4, 4]); line(ctx, x, GY, x, GY - GH, RED, 1.5); ctx.setLineDash([]); } };

  /* ---- four-option rounds: picture on the left, options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const mini = (ctx, f, s = 0.72) => { ctx.save(); ctx.translate(14 - 24 * s, 150 - 120 * s); ctx.scale(s, s); f(); ctx.restore(); };

  // a vertical gauge on the right (under the value badge) for a slider value, with its own scale
  const gauge = (ctx, v, max, ticks, key, col = VIO) => { const x = 790, y0 = 430, h = 180; ctx.fillStyle = '#fff'; U.rr(ctx, 720, 206, 210, 244, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 825, 228, INK, 14, 'center', 196); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = col; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * k, 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- round pictures ---- */
  // R1: the incoming ball; a momentum arrow (its own scale) grows with the chosen p
  const r1 = (ctx, v) => { const { b } = scene(ctx, { vin:40, lab:true }); graph(ctx, phase()); given(ctx, ['m = 0.145 kg', 'v = 40 m/s', 'p = mv']);
    const L1 = cl(v, 0, 12) * 30; if (L1 > 3) { arrow(ctx, 660, 418, 660 - L1, 418, VIO, 6); U.text(ctx, 'p', 668, 412, { size:18, color:VIO }); } };
  // R2: in at 40 m/s, out at 50 m/s; the impulse arrow on the ball (outward) grows with the chosen value
  const r2 = (ctx, v) => { const { u } = scene(ctx, { vin:40, vout:50, lab:true }); graph(ctx, u); given(ctx, ['m = 0.15 kg', '40 m/s → 50 m/s']);
    const L2 = cl(v, 0, 30) * 9; if (L2 > 3) { arrow(ctx, 400, 400, 400 + L2, 400, VIO, 6); U.text(ctx, 'J', 384, 406, { size:18, color:VIO, align:'right' }); } };
  // R3: the contact; the spike is drawn live; the chosen average force fills a gauge with its own scale
  const r3 = (ctx, v) => { scene(ctx, { vin:40, vout:50 }); gauge(ctx, v, 30000, [0, 10000, 20000, 30000], 'average force (N)', RED); given(ctx, ['J = 13.5 N·s', 'Δt = 0.001 s']); };
  // R4: the same swing with the sweet spot marked on the barrel
  const r4 = ctx => mini(ctx, () => { scene(ctx, { vin:40, vout:50 }); const a = angleAt(phase()); circ(ctx, P.x + SS * Math.cos(a), P.y + SS * Math.sin(a), 5, '#ffd24a', '#7a5226', 2);
    word(ctx, 'sweet spot', 60, 425, INK, 22, 'left', 200); arrow(ctx, 160, 400, P.x + (SS - 12) * Math.cos(a) - 8, P.y + (SS - 12) * Math.sin(a) + 8, INK, 2.5); });
  // R5: ball 40 m/s in, bat 30 m/s toward it; a drop-and-bounce inset shows what the chosen e means
  const r5 = (ctx, v) => { scene(ctx, { vin:40, vout:50, vb:30 }); given(ctx, ['40 m/s', '30 m/s', '35 m/s']);
    ctx.fillStyle = '#fff'; U.rr(ctx, 720, 206, 210, 244, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); word(ctx, 'drop test', 825, 228, INK, 14, 'center', 196);
    const e = cl(v, 0, 1), y0 = 420, hgt = 160, x = 800, u = fr(now() / 3.2) * 3.2; line(ctx, 740, y0 + 12, 910, y0 + 12, INK, 3); ctx.setLineDash([4, 5]); line(ctx, 750, y0 - hgt, 900, y0 - hgt, SOFT, 1.5); ctx.setLineDash([]);
    // fall from hgt, bounce up to e²·hgt and back (times scale with √height)
    const tf = 1, tb = Math.max(0.05, e) * 1, yb = u < tf ? y0 - hgt * (1 - (u / tf) ** 2) : u < tf + 2 * tb ? y0 - e * e * hgt * (1 - ((u - tf - tb) / tb) ** 2) : y0 - e * e * hgt * 0;
    ctx.setLineDash([4, 5]); line(ctx, 750, y0 - e * e * hgt, 900, y0 - e * e * hgt, VIO, 2); ctx.setLineDash([]); circ(ctx, x, Math.min(y0, yb), 10, '#fbfbf6', '#9a9a90', 1.5); };
  // R6 and R7: pitch arrow, bat arrow and an outgoing arrow that grows with the chosen exit speed
  const exitPic = vb => (ctx, v) => { const { u } = scene(ctx, { vin:40, vout:cl(v, 0, 80), vb, lab:false }); graph(ctx, u);
    given(ctx, [T('pitch speed') + ' 40 m/s', T('bat speed') + ' ' + vb + ' m/s']); };
  // R8: the swing with both speeds marked and a question for each
  const r8 = ctx => mini(ctx, () => { scene(ctx, { vin:40, vb:30, lab:true }); U.text(ctx, '+5 ?', 470, 270, { size:30, color:BLU, align:'center' }); U.text(ctx, '+5 ?', 230, 330, { size:30, color:GRN, align:'center' }); });

  /* ================= H173 · Sweet Spot Collision ================= */
  G('w-sport')('H173', 'spbbbat', '💥', 'Sweet Spot Collision', 'Momentum, Impulse & Restitution: J = Δp = FΔt',
    'Momentum <b>p = mv</b> is mass times velocity, and it has a direction. When the bat turns the ball around, the change in momentum is the <b>impulse</b>, J = Δp = F × Δt, so a very short contact means a very large average force. How bouncy a collision is, is measured by the <b>coefficient of restitution</b>, e = separation speed ÷ approach speed. A bat-and-ball contact lasts about a thousandth of a second, and the ball squashes and springs back in that time. Hitting on the <b>sweet spot</b> wastes little energy in bat vibration. Bat tests show that the batter\'s swing speed counts far more than the pitch speed for how fast the ball leaves the bat.',
    'p = mv      J = Δp = m(v₂ − v₁)      F = J ÷ Δt      e = separation speed ÷ approach speed      exit ≈ 0.2 × pitch + 1.2 × bat',
    'Pick one direction as positive. A ball that reverses changes its velocity by the in-speed plus the out-speed. Impulse = average force × contact time.',
    'Drop a tennis ball and a lump of modelling clay from the same height onto a hard floor. The bounce height divided by the drop height is e², so the clay has e close to 0.',
    [ pic('Ball momentum', 'A <b>0.145 kg</b> baseball flies toward the bat at <b>40 m/s</b>. Find its momentum <b>p = mv</b>.', 5.8, [0, 12, 0.1, 'momentum (kg·m/s)'],
        'p = mv = 0.145 × 40 = 5.8 kg·m/s, pointing toward the batter.', r1),
      pic('Turn it around', 'A <b>0.15 kg</b> ball arrives at <b>40 m/s</b> and leaves the bat at <b>50 m/s</b> the opposite way. Find the impulse from the bat (the change in momentum).', 13.5, [0, 30, 0.5, 'impulse (N·s)'],
        'Take the outgoing direction as positive: Δp = 0.15 × 50 − 0.15 × (−40) = 7.5 + 6 = 13.5 N·s. The speeds add because the ball reverses.', r2),
      pic('Contact force', 'That impulse of <b>13.5 N·s</b> is given in a contact lasting only <b>0.001 s</b>. What average force does the bat put on the ball?', 13500, [0, 30000, 500, 'average force (N)'],
        'F = J ÷ Δt = 13.5 ÷ 0.001 = 13 500 N, about the weight of a 1350 kg car, but only for a thousandth of a second.', r3),
      chp('The sweet spot', 'When a hitter strikes the ball on the <b>sweet spot</b> of the barrel, the hands feel almost nothing and the ball flies farther. Why?', ['Least vibration, so more energy to the ball', 'It is the heaviest and thickest part of the bat', 'It is the fastest-moving point of the bat', 'The ball stays in contact with the bat longer there'], 1,
        'At the sweet spot the bat hardly starts to vibrate, so little energy is wasted shaking the bat and the hands, and more goes back into the ball. The tip moves faster, but a hit there makes the bat ring.', r4),
      pic('Bounciness', 'In a lab test the ball comes in at <b>40 m/s</b> while the bat moves toward it at <b>30 m/s</b>. After the hit they move apart at <b>35 m/s</b>. Find e = separation speed ÷ approach speed.', 0.5, [0, 1, 0.05, 'restitution e'],
        'They move toward each other, so the approach speed is 40 + 30 = 70 m/s. e = 35 ÷ 70 = 0.5: half of the relative speed comes back.', r5),
      pic('Exit speed', 'A rule from bat tests: <b>exit speed ≈ 0.2 × pitch speed + 1.2 × bat speed</b>. The pitch comes at <b>40 m/s</b> and the bat moves at <b>30 m/s</b>. Find the exit speed.', 44, [0, 80, 1, 'exit speed (m/s)'],
        '0.2 × 40 + 1.2 × 30 = 8 + 36 = 44 m/s, about 158 km/h off the bat.', exitPic(30)),
      pic('Faster swing', 'The same <b>40 m/s</b> pitch, but now the batter swings at <b>35 m/s</b>. Use the same rule to find the new exit speed.', 50, [0, 80, 1, 'exit speed (m/s)'],
        '0.2 × 40 + 1.2 × 35 = 8 + 42 = 50 m/s: 6 m/s more from only 5 m/s more bat speed.', exitPic(35)),
      chp('Where to gain 5 m/s?', 'A coach can add <b>5 m/s</b> either to the bat speed or to the pitch speed. With <b>exit ≈ 0.2 × pitch + 1.2 × bat</b>, which raises the exit speed more?', ['5 m/s more bat speed', '5 m/s more pitch speed', 'Both add the same amount', 'Neither changes the exit speed'], 1,
        'Bat: 1.2 × 5 = 6 m/s more. Pitch: 0.2 × 5 = 1 m/s more. The batter\'s own swing counts six times as much.', r8) ]);
})();
