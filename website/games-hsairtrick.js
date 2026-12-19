/* ================= HIGH SCHOOL · Physics · Fluids · Floating Ball & Fire Whirl (syllabus topic H83) =================
   Two famous demonstrations about moving air.
   Rounds 1–5: a ping-pong ball floating in an upward air jet: Bernoulli's pressure drop ½ρv², why the ball stays centred,
   lift = weight, why it stays in a tilted jet (Coanda effect, kept simple) and the jet's flow rate Q = A × v.
   Rounds 6–8: a fire whirl as scientists and firefighters understand it (nature, supervised museum demonstrations):
   the inflowing air spins up because v × r stays constant, why the flame grows tall and thin, and why hot air rises (ρ ∝ 1 ÷ T).
   No build instructions and no fuel details anywhere. Placed in Physics → Fluids. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Fluids · Moving Air';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', STEEL = '#9aa1b2', AIR = '#5b9ad8';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, size));
  const fr = x => x - Math.floor(x);

  /* ---------- scene A: a blower with an upward air jet and a floating ball ----------
     Drawn in the jet's own frame: the nozzle mouth is at (0, 0) and the jet runs toward −y.
     o.x, o.y: nozzle mouth on screen; o.tilt: lean of the jet from upright (rad, + leans right);
     o.H: ball height above the mouth (px); o.off: ball centre's sideways offset from the jet axis (px, + to local right);
     o.sp: speed of the air particles on screen (px/s, from the round's given air speed); o.arrows: still-air pressure arrows. */
  const RB = 24, JL = 250, LINES = [-25, -15, -5, 5, 15, 25];
  const halfW = y => 28 + 0.09 * Math.max(0, -y);                         // the jet spreads slowly as it rises
  const sx = (x0, y, bx, by) => { const xs = x0 * halfW(y) / 28, d = xs - bx, g = Math.exp(-Math.pow((y - by) / (RB * 1.25), 2)), s = Math.tanh(d / 4),
    out = Math.max(Math.abs(d), RB + 7); return bx + s * (Math.abs(d) + (out - Math.abs(d)) * g); };   // a streamline bending round the ball
  const jet = (ctx, o) => { const t = now(), H0 = o.H || 150, sp = o.sp || 90;
    const bob = 3 * Math.sin(t * TAU * 0.45), sway = 2 * Math.sin(t * TAU * 0.31 + 1), bx = (o.off || 0) + sway + (o.drift ? o.drift(t) : 0), by = -H0 + bob;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.tilt || 0);
    // the blower: a nozzle tube on a body with a turning fan
    ctx.fillStyle = '#dfe3ec'; ctx.fillRect(-30, 0, 60, 34); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(-30, 0, 60, 34);
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(-34, -4, 68, 8);
    ctx.fillStyle = '#eef0f6'; U.rr(ctx, -62, 34, 124, 64, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    circ(ctx, 0, 66, 25, '#fff', DARK, 2.5); const fa = t * sp * 0.05;
    for (let k = 0; k < 3; k++) { const a = fa + k * TAU / 3; ctx.fillStyle = '#8fa7c9'; ctx.beginPath(); ctx.ellipse(11 * Math.cos(a), 66 + 11 * Math.sin(a), 11, 5, a, 0, TAU); ctx.fill(); }
    circ(ctx, 0, 66, 4, DARK);
    // the jet: a faint band that fades with height
    const gr = ctx.createLinearGradient(0, 0, 0, -JL); gr.addColorStop(0, 'rgba(120,180,240,.30)'); gr.addColorStop(1, 'rgba(120,180,240,0)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(-halfW(-JL), -JL); ctx.lineTo(halfW(-JL), -JL); ctx.lineTo(28, 0); ctx.closePath(); ctx.fill();
    // streamlines bending round the ball, with air particles carried along them
    LINES.forEach(x0 => { ctx.strokeStyle = 'rgba(70,130,200,.45)'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let y = 0; y >= -JL; y -= 6) { const x = sx(x0, y, bx, by); y ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
    const gap = 46; LINES.forEach((x0, j) => { for (let k = 0; k < Math.ceil(JL / gap) + 1; k++) { const y = -(fr((t * sp + j * 17) / gap) * gap + k * gap); if (y < -JL) continue;
      const a = 0.9 * Math.min(1, (JL + y) / 70); dot(ctx, sx(x0, y, bx, by), y, 'rgba(40,110,200,' + a.toFixed(2) + ')', 3.2); } });
    // still-air pressure arrows pointing in toward the jet
    if (o.arrows) [-1, 1].forEach(s => [by - 40, by + 40, by + 100].forEach((yy, i) => { const L = 22 + 3 * Math.sin(t * TAU * 0.4 + i), x1 = s * (halfW(yy) + 6);
      arrow(ctx, x1 + s * (L + 14), yy, x1, yy, ORG, 3); }));
    // the ball, slowly spinning (a seam line turns)
    const R = RB; const bg = ctx.createRadialGradient(bx - 8, by - 9, 3, bx, by, R); bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#f2b27a');
    circ(ctx, bx, by, R, null, null); ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = '#c47a3a'; ctx.lineWidth = 2; ctx.stroke();
    const sa = t * 1.6; ctx.strokeStyle = 'rgba(180,110,50,.55)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(bx, by, R * 0.85, R * 0.85 * Math.abs(Math.cos(sa)) + 1, 0, 0, TAU); ctx.stroke();
    const p = ctx.getTransform(); ctx.restore();
    // where the ball is on screen (for labels and force arrows)
    return { bx:p.a * bx + p.c * by + p.e, by:p.b * bx + p.d * by + p.f, R }; };

  /* ---------- scene B: a fire whirl, side view ----------
     o.cx, o.gy: centre of the ground ellipse; o.h: column height (px); inflow particles spiral in on the ground,
     the flame column sways gently (flicker below 2 Hz) and bright bands wind round it as it turns. */
  const GRX = 150, GRY = 0.3, R0 = 150, RI = 16, CK = 2.4;       // ground ellipse, outer and inner particle radius, spiral tightness
  const SEED = Array.from({ length:36 }, (_, i) => [fr(Math.floor(i / 6) / 6 + (i % 6) * 0.137 + 0.05), (i % 6) * TAU / 6 + 0.5 * fr(i * 0.381)]);   // six arms, particles spread along each
  // a particle spiralling inward: r² falls steadily (constant inflow) and θ grows as CK·ln(R0/r), so v_t ∝ 1/r
  const spiral = (u, a0, Ro = R0, Ri = RI) => { const r = Math.sqrt(Ro * Ro - (Ro * Ro - Ri * Ri) * u); return [r, a0 + CK * Math.log(Ro / r)]; };
  // faint guide paths: the six spiral arms the particles follow (unit radius scale, cached once)
  const ARMS = Array.from({ length:6 }, (_, j) => Array.from({ length:31 }, (_, k) => spiral(k / 30, j * TAU / 6 + 0.25)));
  const guides = (ctx, x, y, sc, sy, Ro) => { ctx.strokeStyle = 'rgba(91,154,216,.22)'; ctx.lineWidth = 2;
    ARMS.forEach(arm => { ctx.beginPath(); arm.forEach(([r, th], k) => { const rr = r * Ro / R0, px = x + rr * sc * Math.cos(th), py = y + rr * sc * sy * Math.sin(th); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); }); };
  const whirl = (ctx, o) => { const t = now(), cx = o.cx, gy = o.gy, h = o.h || 290;
    // ground and a plain round hearth plate
    ctx.fillStyle = '#e9e2d6'; ctx.beginPath(); ctx.ellipse(cx, gy, GRX + 20, (GRX + 20) * GRY, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#c9bfae'; ctx.lineWidth = 2; ctx.stroke();
    guides(ctx, cx, gy, 1, GRY, R0); ctx.fillStyle = '#6b6f7d'; ctx.beginPath(); ctx.ellipse(cx, gy, 30, 30 * GRY, 0, 0, TAU); ctx.fill();
    // inflow particles behind the column (back half of the ground)
    const parts = SEED.map(([ph, a0]) => { const u = fr(t / 9 + ph), [r, th] = spiral(u, a0); return [cx + r * Math.cos(th), gy + GRY * r * Math.sin(th), Math.sin(th), Math.min(1, u * 6, (1 - u) * 6)]; });
    const drawParts = front => parts.forEach(([x, y, s, a]) => { if ((s > 0) === front) dot(ctx, x, y, 'rgba(60,120,200,' + (0.85 * a).toFixed(2) + ')', 3.4); });
    drawParts(false);
    // the flame column: three layers, swaying slowly
    const N = 24, cxy = k => { const f = k / N; return cx + 14 * Math.pow(f, 1.4) * Math.sin(t * TAU * 0.22 + 2.2 * f) + 5 * f * Math.sin(t * TAU * 0.5 + 4 * f); };
    const layer = (wk, hk, col) => { ctx.fillStyle = col; ctx.beginPath();
      for (let k = 0; k <= N; k++) { const f = k / N, w = wk * (1 - 0.72 * f) * (1 + 0.07 * Math.sin(t * TAU * 1.3 + 9 * f)) * (f > 0.85 ? Math.sqrt((1 - f) / 0.15) : 1); ctx.lineTo(cxy(k) - w, gy - 6 - f * h * hk); }
      for (let k = N; k >= 0; k--) { const f = k / N, w = wk * (1 - 0.72 * f) * (1 + 0.07 * Math.sin(t * TAU * 1.1 + 7 * f + 1)) * (f > 0.85 ? Math.sqrt((1 - f) / 0.15) : 1); ctx.lineTo(cxy(k) + w, gy - 6 - f * h * hk); }
      ctx.closePath(); ctx.fill(); };
    const glow = ctx.createRadialGradient(cx, gy - h * 0.4, 10, cx, gy - h * 0.4, h * 0.6); glow.addColorStop(0, 'rgba(255,170,60,.22)'); glow.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.fillStyle = glow; ctx.fillRect(cx - h * 0.6, gy - h - 10, h * 1.2, h + 10);
    layer(30, 1, 'rgba(230,80,40,.85)'); layer(21, 0.93, 'rgba(250,150,40,.9)'); layer(10, 0.8, 'rgba(255,225,120,.95)');
    // bright bands winding round the turning column (front half only), moving up as the hot gas rises
    for (let b = 0; b < 5; b++) for (let k = 2; k < N - 2; k++) { const f = k / N, th = t * 2.2 + b * TAU / 5 - f * 5; if (Math.sin(th) <= 0) continue;
      const w = 30 * (1 - 0.72 * f) * 0.85; dot(ctx, cxy(k) + w * Math.cos(th), gy - 6 - f * h, 'rgba(255,245,200,' + (0.55 * Math.sin(th)).toFixed(2) + ')', 2.4); }
    drawParts(true); };

  /* ---------- top view of the inflow: rings at r = 40 cm and r = 10 cm (3 px per cm) ---------- */
  const topView = (ctx, cx, cy, v) => { const t = now(), S = 3;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, cx - 140, cy - 152, 280, 300, 16); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, T('top view'), cx - 128, cy - 130, SOFT, 14);
    ctx.setLineDash([6, 6]); circ(ctx, cx, cy, 40 * S, null, '#9aa0b5', 2); circ(ctx, cx, cy, 10 * S, null, '#9aa0b5', 2); ctx.setLineDash([]);
    guides(ctx, cx, cy, 1, 1, 132);
    const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, 16); core.addColorStop(0, 'rgba(255,220,120,1)'); core.addColorStop(1, 'rgba(240,110,40,.2)'); circ(ctx, cx, cy, 16, null, null); ctx.fillStyle = core; ctx.fill();
    SEED.forEach(([ph, a0]) => { const u = fr(t / 9 + ph), [r, th] = spiral(u, a0, 132, 12), a = Math.min(1, u * 6, (1 - u) * 6);
      dot(ctx, cx + r * Math.cos(th), cy + r * Math.sin(th), 'rgba(60,120,200,' + (0.85 * a).toFixed(2) + ')', 3.2); });
    // speed arrows along the direction of the swirl (θ grows, i.e. clockwise on screen) (24 px per m/s): the given 0.5 m/s outside, the student's value inside
    const ka = 24, A1 = -Math.PI / 2, x1 = cx + 40 * S * Math.cos(A1), y1 = cy + 40 * S * Math.sin(A1), x2 = cx, y2 = cy + 10 * S;
    arrow(ctx, x1, y1, x1 + 0.5 * ka, y1, GRN, 3.5); txt(ctx, '0.5 m/s', x1 + 0.5 * ka + 8, y1 - 4, GRN, 15);
    const L = Math.max(0, v) * ka; if (L > 2) arrow(ctx, x2, y2, x2 - L, y2, RED, 4); dot(ctx, x2, y2, RED, 4);
    txt(ctx, '40 cm', cx + 40 * S * 0.71 + 4, cy + 40 * S * 0.71 + 14, SOFT, 14); txt(ctx, '10 cm', cx - 30, cy - 10 * S - 6, SOFT, 14, 'right'); };

  const wid = (ctx, s, size) => { ctx.save(); ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; for (; size > 12; size--) if (wid(ctx, s, size) <= maxW) break; U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      // fit the option in one line, or in two balanced lines when it is long (some languages run longer)
      if (wid(ctx, s, 15) <= 350) fit(ctx, s, 568, y + 45, 350, { size:20, color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let k = 1; k < w.length; k++) { const m = Math.max(wid(ctx, w.slice(0, k).join(' '), 15), wid(ctx, w.slice(k).join(' '), 15)); if (m < bw) { bw = m; best = k; } }
        fit(ctx, w.slice(0, best).join(' '), 568, y + 33, 350, { size:17, color:col }); fit(ctx, w.slice(best).join(' '), 568, y + 58, 350, { size:17, color:col }); } }); };
    return r; };

  /* ---------- round pictures ---------- */
  // R1: the jet at 20 m/s; a U-tube gauge tapped into the jet shows the pressure drop set on the slider
  const r1 = (ctx, v) => { const b = jet(ctx, { x:220, y:372, H:150, sp:120, arrows:true });
    txt(ctx, T('still air'), 64, 250, ORG, 15); data(ctx, ['v = 20 m/s', 'ρ = 1.2 kg/m³'], 420, 236);
    // tapping tube from the jet's side at ball level to the gauge's left arm; the right arm is open to the still air
    const gx = 560, gb = 450, top = 300, hgt = Math.min(1, Math.max(0, v) / 600) * 110, wl = gb - 70 - hgt / 2, wr = gb - 70 + hgt / 2;
    ctx.strokeStyle = STEEL; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(220 + 34, b.by + 60); ctx.lineTo(gx - 22, b.by + 60); ctx.lineTo(gx - 22, top); ctx.stroke();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx - 30, top); ctx.lineTo(gx - 30, gb); ctx.arc(gx, gb, 30, Math.PI, 0, true); ctx.lineTo(gx + 30, top - 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - 14, top); ctx.lineTo(gx - 14, gb); ctx.arc(gx, gb, 14, Math.PI, 0, true); ctx.lineTo(gx + 14, top - 30); ctx.stroke();
    ctx.fillStyle = 'rgba(90,150,225,.75)'; ctx.fillRect(gx - 28, wl, 12, gb - wl); ctx.fillRect(gx + 16, wr, 12, gb - wr);
    ctx.beginPath(); ctx.arc(gx, gb, 22, 0, Math.PI); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(90,150,225,.75)'; ctx.stroke();
    ctx.setLineDash([4, 4]); line(ctx, gx - 40, wl, gx + 44, wl, SOFT, 1.5); line(ctx, gx - 40, wr, gx + 44, wr, SOFT, 1.5); ctx.setLineDash([]);
    if (hgt > 4) { arrow(ctx, gx + 52, wr, gx + 52, wl + 2, VIO, 2.5); txt(ctx, 'Δp', gx + 60, (wl + wr) / 2 + 6, VIO, 17); }
    // a few faint air dots drifting at the open arm's mouth
    const a = now(); for (let k = 0; k < 3; k++) dot(ctx, gx + 22 + 6 * Math.sin(a * 1.4 + k * 2), top - 40 - k * 10, 'rgba(90,150,225,.35)', 2.5); };
  // R2: the ball has drifted to the right of the jet; streamlines crowd past its left side
  const r2 = ctx => { jet(ctx, { x:250, y:380, H:160, sp:100, off:14, drift:t => 3 * Math.sin(t * TAU * 0.2) });
    txt(ctx, T('still air'), 360, 222, ORG, 15); txt(ctx, T('air jet'), 140, 170, AIR, 15, 'right'); };
  // R3: hovering ball; up and down forces on it, and a force dial set by the slider
  const r3 = (ctx, v) => { const b = jet(ctx, { x:220, y:372, H:150, sp:90 });
    arrow(ctx, b.bx, b.by - b.R - 2, b.bx, b.by - b.R - 58, GRN, 4); txt(ctx, 'F', b.bx + 10, b.by - b.R - 40, GRN, 18);
    arrow(ctx, b.bx, b.by + b.R + 2, b.bx, b.by + b.R + 58, RED, 4); txt(ctx, 'mg', b.bx + 10, b.by + b.R + 48, RED, 18);
    data(ctx, ['m = 2.7 g', 'g = 10 m/s²'], 400, 236);
    const x = 560, y = 420, R = 100, a0 = Math.PI, a = a0 + Math.min(1, Math.max(0, v) / 60) * Math.PI;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= 12; k++) { const q = a0 + k / 12 * Math.PI; line(ctx, x + (R - (k % 3 ? 10 : 18)) * Math.cos(q), y + (R - (k % 3 ? 10 : 18)) * Math.sin(q), x + R * Math.cos(q), y + R * Math.sin(q), DARK, 2); }
    line(ctx, x, y, x + (R - 22) * Math.cos(a), y + (R - 22) * Math.sin(a), GRN, 4); dot(ctx, x, y, GRN, 6); txt(ctx, 'F', x, y + 26, GRN, 17, 'center'); };
  // R4: the jet tilted 25°; the ball hangs a little below the centre line and the stream curves round it
  const r4 = ctx => { jet(ctx, { x:190, y:390, tilt:25 * Math.PI / 180, H:165, sp:100, off:10 });
    ctx.setLineDash([5, 6]); line(ctx, 190, 390, 190, 140, '#b9aee0', 2); ctx.setLineDash([]);
    ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(190, 390, 70, -Math.PI / 2, -Math.PI / 2 + 25 * Math.PI / 180); ctx.stroke(); txt(ctx, '25°', 172, 300, VIO, 16, 'right');
    txt(ctx, T('still air'), 330, 320, ORG, 15); };
  // R5: the jet leaves a 4 cm tube at 10 m/s; the end view of the tube and a bag filling at the flow rate set on the slider
  const r5 = (ctx, v) => { jet(ctx, { x:200, y:372, H:150, sp:60 });
    data(ctx, ['d = 4 cm', 'v = 10 m/s', 'π ≈ 3.14'], 360, 236);
    const ex = 410, ey = 400; circ(ctx, ex, ey, 46, 'rgba(120,180,240,.35)', DARK, 4); line(ctx, ex - 46, ey, ex + 46, ey, VIO, 2); txt(ctx, 'd', ex, ey - 8, VIO, 16, 'center');
    const t = now(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + 0.4, rr = 26; circ(ctx, ex + rr * Math.cos(a), ey + rr * Math.sin(a), 3 + 2 * fr(t * 1.2 + k / 6), 'rgba(40,110,200,.5)'); }
    // a collecting bag: it fills and empties in a loop at a speed set by the slider (bigger flow → faster filling)
    const q = Math.max(0, v), x = 520, y = 230, W = 150, Hb = 210, lv = q > 0 ? fr(0.2 + t * q / 60) : 0.2;
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y, W, Hb, 18); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); U.rr(ctx, x, y, W, Hb, 18); ctx.clip(); ctx.fillStyle = 'rgba(120,180,240,.45)'; ctx.fillRect(x, y + Hb * (1 - lv), W, Hb * lv);
    for (let k = 0; k < 10; k++) dot(ctx, x + 12 + fr(k * 0.37) * (W - 24), y + Hb * (1 - lv) + 8 + fr(k * 0.61 + t * 0.3) * Math.max(0, Hb * lv - 16), 'rgba(40,110,200,.45)', 2.5); ctx.restore();
    const wq = 2 + Math.min(1, q / 30) * 16; ctx.strokeStyle = 'rgba(90,150,225,.55)'; ctx.lineWidth = wq; ctx.beginPath(); ctx.moveTo(458, 400); ctx.lineTo(495, 400); ctx.lineTo(495, y + 30); ctx.lineTo(x, y + 30); ctx.stroke();
    if (q > 0) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.lineDashOffset = -t * (10 + 4 * q); ctx.beginPath(); ctx.moveTo(458, 400); ctx.lineTo(495, 400); ctx.lineTo(495, y + 30); ctx.lineTo(x, y + 30); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    txt(ctx, 'Q', x + W / 2, y + Hb + 26, VIO, 18, 'center'); };
  // R6: a fire whirl (side view) and the top view of its inflow with the speed arrows
  const r6 = (ctx, v) => { whirl(ctx, { cx:200, gy:440, h:290 }); topView(ctx, 560, 330, v); txt(ctx, T('air drawn in'), 60, 500, AIR, 15); };
  // R7: the whirl's tall thin flame next to labels for the inflow and the rising hot gas
  const r7 = ctx => { whirl(ctx, { cx:250, gy:440, h:300 }); txt(ctx, T('air drawn in'), 30, 500, AIR, 15); txt(ctx, T('hot gas rises'), 300, 160, ORG, 15); };
  // R8: the whirl and two equal boxes of air: cool (300 K) and hot (600 K); the hot box holds as many dots as the density set on the slider
  const DOTS = Array.from({ length:60 }, (_, i) => [fr(0.5 + i * 0.7548777), fr(0.5 + i * 0.5698403), i * 1.7]);   // evenly spread (low-discrepancy) seats
  const box = (ctx, x, y, n, jig, col, lab) => { const W = 130, Hb = 150, t = now();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y, W, Hb, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let i = 0; i < n && i < DOTS.length; i++) { const [a, b, p] = DOTS[i]; dot(ctx, x + 10 + a * (W - 20) + jig * Math.sin(t * 2.1 * (1 + jig / 6) + p), y + 10 + b * (Hb - 20) + jig * Math.cos(t * 1.7 * (1 + jig / 6) + p * 1.3), col, 4); }
    txt(ctx, lab, x + W / 2, y + Hb + 24, INK, 17, 'center'); };
  const r8 = (ctx, v) => { whirl(ctx, { cx:180, gy:440, h:290 }); txt(ctx, T('hot gas rises'), 230, 160, ORG, 15);
    box(ctx, 400, 240, 24, 2, BLU, '300 K'); box(ctx, 556, 240, Math.round(Math.max(0, v) * 20), 5, ORG, '600 K'); txt(ctx, '1.2 kg/m³', 465, 228, BLU, 15, 'center'); txt(ctx, 'ρ = ?', 621, 228, ORG, 15, 'center'); };

  /* ================= H83 · Floating ball and fire whirl ================= */
  G('fluid')('H83', 'hsairtrick', '🌪️', 'Floating Ball & Fire Whirl', 'Bernoulli & Spinning Air: Δp = ½ρv², v × r = constant',
    'Moving air has <b>lower pressure</b> than still air: by Bernoulli the drop is <b>Δp = ½ρv²</b>. A light ball in an upward air jet hovers when the air\'s push equals its <b>weight mg</b>. It stays centred because the still air outside, at higher pressure, pushes it back into the fast stream; the stream also <b>curves round the ball</b> (the Coanda effect), so it even works on a tilted jet. The jet carries a <b>flow rate Q = A × v</b>. In a fire whirl, hot gas is less dense (<b>ρ ∝ 1 ÷ T</b> at constant pressure), so it rises and draws air in. The incoming air spins faster as it moves inward because <b>v × r stays constant</b> (angular momentum), and the spinning column keeps the flame tall and thin. Fire whirls are studied by scientists and firefighters; they are never something to make yourself.',
    'Δp = ½ρv²      W = mg      Q = A × v,  A = πr²      v₁r₁ = v₂r₂      ρ₁T₁ = ρ₂T₂ (same pressure)',
    'Bernoulli: Δp = ½ρv². Hovering means the upward push equals the weight W = mg. Flow rate Q = A × v with A = πr². In a spinning inflow v × r stays the same. At constant pressure ρ ∝ 1 ÷ T, with T in kelvin.',
    'Point a hair dryer straight up on its cool setting and float a ping-pong ball in the stream; tilt it slowly and watch the ball stay in. Sit on a spinning office chair with books held at arm\'s length, then pull them in: you speed up, like the air spiralling into a whirl.',
    [ pic('Low pressure in the jet', 'A fan blows a jet of air straight up at <b>v = 20 m/s</b>, and a ping-pong ball floats in it. Air has <b>ρ = 1.2 kg/m³</b>. By Bernoulli, the pressure in the jet is lower than in the still air around it by <b>Δp = ½ρv²</b>. Set Δp in pascals.', 240, [0, 600, 10, 'pressure drop (Pa)'],
        'Δp = ½ρv² = ½ × 1.2 × 20² = 0.6 × 400 = 240 Pa. Forgetting the ½ would give 480 Pa. This is tiny next to the 100 000 Pa of the atmosphere, but enough to steer a light ball.', r1),
      chp('Back to the centre', 'The ball drifts a little to the <b>right</b> of the jet. Now the fast stream flows past its <b>left</b> side, while only still air touches its right side. What brings it back to the centre?',
        ['Gravity pulls it back to the middle', 'Still air pushes it into the low-pressure jet', 'The jet blows it further out', 'Its spin keeps it steady like a top'], 2,
        'The fast air on the inner (left) side has lower pressure than the still air on the outer (right) side. The higher pressure outside pushes the ball back into the jet, so it stays centred. Gravity acts straight down and cannot pull it sideways.', r2),
      pic('Hovering', 'The ball has a mass of <b>2.7 g</b> and hovers without rising or falling, so the air must push it up with a force equal to its weight <b>W = mg</b> (g = 10 m/s²). Set this upward force in millinewtons (1 N = 1000 mN).', 27, [0, 60, 1, 'upward force (mN)'],
        'm = 2.7 g = 0.0027 kg, so W = mg = 0.0027 × 10 = 0.027 N = 27 mN. With equal forces up and down the net force is zero, so the ball stays where it is.', r3),
      chp('Tilt the jet', 'Tilt the fan so the jet leans about <b>25°</b> from upright. The ball still hangs in the stream, a little below its centre line. Why does it not fall out?',
        ['The ball is too light to feel gravity', 'The jet still blows straight up', 'Static charge sticks it to the air', 'Stream curves round it: low pressure holds it'], 4,
        'The fast stream follows the curved surface of the ball and bends round it (the Coanda effect). Bending the air needs lower pressure next to the ball on the jet side, so the higher pressure of the still air pushes the ball into the stream. Tilt too far and the weight wins: the ball drops out.', r4),
      pic('Air flow rate', 'The air leaves a round tube of diameter <b>4 cm</b> at <b>10 m/s</b>. The flow rate is <b>Q = A × v</b> with A = πr². Using π ≈ 3.14, find Q in litres per second (1 m³ = 1000 L), to one decimal place.', 12.6, [0, 30, 0.1, 'flow rate (L/s)'],
        'r = 2 cm = 0.02 m, so A = 3.14 × 0.02² = 3.14 × 0.0004 = 0.001256 m². Q = A × v = 0.001256 × 10 = 0.01256 m³/s ≈ 12.6 L/s. Using the diameter instead of the radius would give 4 times too much.', r5),
      pic('Spin-up of a fire whirl', 'Scientists and firefighters study <b>fire whirls</b>: rising hot gas draws air in, the air starts to spin, and as it moves inward <b>v × r</b> stays the same. Air circles at <b>0.5 m/s</b> at <b>r = 40 cm</b>. How fast does it move at <b>r = 10 cm</b>? (Fire whirls are dangerous: see one only as a teacher or science-museum demonstration.)', 2, [0, 5, 0.1, 'speed (m/s)'],
        'v₁r₁ = v₂r₂, so 0.5 × 40 = v₂ × 10 and v₂ = 20 ÷ 10 = 2 m/s. A quarter of the radius gives four times the speed, just as a skater spins faster with the arms pulled in.', r6),
      chp('Tall and thin', 'In a fire whirl the flame becomes much <b>taller and thinner</b> than an ordinary fire of the same size. Why?',
        ['Spin holds hot gas together and draws in air', 'The spinning wind brings extra fuel', 'Spinning gas weighs nothing, so it floats', 'The spin cools the flame so it stretches'], 1,
        'The spinning column resists mixing with the cool air around it, so the hot gas stays in a narrow core instead of spreading out. The strong inflow at the bottom feeds more air (oxygen) to the burning, so the flame burns harder and the hot gas rises much higher.', r7),
      pic('Why hot air rises', 'Air at <b>300 K</b> has a density of <b>1.2 kg/m³</b>. Near the flame it is heated to <b>600 K</b> at the same pressure, and at constant pressure <b>ρ ∝ 1 ÷ T</b>. Set the density of the hot air.', 0.6, [0, 2.4, 0.05, 'density (kg/m³)'],
        'Doubling the temperature from 300 K to 600 K halves the density: ρ = 1.2 × 300 ÷ 600 = 0.6 kg/m³. The lighter hot air is pushed up by the denser cool air around it (buoyancy), and this updraft drives the fire whirl.', r8) ]);
})();
