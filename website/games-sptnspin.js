/* ================= Real World · Sports · Tennis: Topspin Dip (syllabus topic H193) =================
   Close-ups of a spinning tennis ball with air streaming past (the ball moves right through still air, so in the
   picture the air flows left), a curved arrow for the spin, and force arrows; a side view of a fictional court with
   a dotted straight line, the dashed no-spin path and a ball flying with a dotted trail.
   Eight rounds: which way the Magnus force points for topspin, its size ½ρv²CA, the weight, the downward
   acceleration, how far the ball dips below its straight line in 0.5 s, why topspin lets players swing harder,
   the acceleration with backspin, and what a slice does after the bounce.
   Motion comes from given data only. The direction round shows symmetric airflow and no force arrow; the dip round
   flies the ball only at the start (it fades before 0.5 s); the slice round fades the ball before it lands. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Tennis';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const GH = {}; const ghostOf = (key, v) => { const g = GH[key] || (GH[key] = { cur:v, held:0, prev:null });
    if (Math.abs(v - g.cur) > 1e-9) { if (g.held > 24) g.prev = g.cur; g.cur = v; g.held = 0; } else g.held++; return g.prev; };

  /* ---- a tennis ball; spin turns the seam (clockwise on screen = topspin for a ball moving right) ---- */
  const ball = (ctx, x, y, r = 7, spin = 0, a = 1) => { ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, '#d8ea3a', '#8f9a20', Math.max(1.2, r / 25)); ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.2, r / 6);
    ctx.beginPath(); ctx.arc(x - r * 1.1 * Math.cos(spin), y - r * 1.1 * Math.sin(spin), r * 0.8, spin - 0.9, spin + 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.1 * Math.cos(spin), y + r * 1.1 * Math.sin(spin), r * 0.8, spin + Math.PI - 0.9, spin + Math.PI + 0.9); ctx.stroke();
    if (r > 20) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.35, r * 0.45, 0, TAU); ctx.fill(); } ctx.restore(); };
  // a curved spin arrow around a ball: dir = +1 clockwise (topspin), −1 anticlockwise (backspin)
  const spinArrow = (ctx, x, y, r, dir, col = ORG) => { const a0 = -Math.PI / 2 - 1.1, a1 = -Math.PI / 2 + 1.1, R = r + 16; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, R, a0, a1); ctx.stroke();
    const e = dir > 0 ? a1 : a0, tx = -Math.sin(e) * dir, ty = Math.cos(e) * dir, px = x + R * Math.cos(e), py = y + R * Math.sin(e);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(px + tx * 12, py + ty * 12); ctx.lineTo(px - tx * 2 + Math.cos(e) * 8, py - ty * 2 + Math.sin(e) * 8); ctx.lineTo(px - tx * 2 - Math.cos(e) * 8, py - ty * 2 - Math.sin(e) * 8); ctx.closePath(); ctx.fill(); };

  /* ---- close-up: air streams leftward past the ball; lines bend round it; tilt = how much the wake is turned (+ = up) ---- */
  const LINES = [-150, -116, -86, -60, -36, 36, 60, 86, 112, 150];
  // streamlines of air flowing round a round ball (ψ = y(1 − R²/r²) = y0), solved once per layout and cached;
  // behind the ball (x < 0) the wake is turned by tilt (+ = up)
  const SL = {}; const stream = (bw, R, tilt) => { const key = bw + '|' + R + '|' + tilt; if (SL[key]) return SL[key]; const Re = R + 8, half = bw * 0.55, out = [];
    LINES.forEach(y0 => { const s = Math.sign(y0), a = Math.abs(y0), ys = [];
      for (let x = half; x >= -half; x -= 4) { let lo = Math.sqrt(Math.max(0, Re * Re - x * x)) + 0.01, hi = a + Re;
        for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (m * (1 - Re * Re / (x * x + m * m)) < a) lo = m; else hi = m; }
        ys.push(s * (lo + hi) / 2 - (x < 0 ? tilt * sm(-x / 220) * Math.exp(-a / 140) : 0)); }
      out.push(ys); }); return (SL[key] = { half, out }); };
  const closeup = (ctx, bx, by, bw, bh, o = {}) => { const R = o.R || 52, cx = o.cx || bx + bw * 0.5, cy = o.cy || by + bh * 0.48, t = now(), tilt = o.tilt || 0, S = stream(bw, R, tilt);
    ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, bx, by, bw, bh, 16); ctx.fill(); ctx.clip();
    S.out.forEach((ys, j) => { ctx.strokeStyle = 'rgba(70,110,170,.28)'; ctx.lineWidth = 2; ctx.beginPath(); ys.forEach((y, i) => { const x = cx + S.half - i * 4; i ? ctx.lineTo(x, cy + y) : ctx.moveTo(x, cy + y); }); ctx.stroke();
      for (let k = 0; k < 4; k++) { const f = fr(k / 4 + t * 0.18 + j * 0.13) * (ys.length - 1), i = Math.floor(f), y = ys[i] + (ys[Math.min(i + 1, ys.length - 1)] - ys[i]) * (f - i); circ(ctx, cx + S.half - f * 4, cy + y, 3, 'rgba(70,110,170,.6)'); } });
    ball(ctx, cx, cy, R, (o.dir || 0) * t * 2.2); if (o.dir) spinArrow(ctx, cx, cy, R, o.dir);
    ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, bx, by, bw, bh, 16); ctx.stroke();
    // the ball's velocity (it moves right)
    arrow(ctx, cx + R + 24, cy, cx + R + 104, cy, BLU, 4); U.text(ctx, o.vlab || 'v', cx + R + 64, cy - 12, { size:15, color:BLU, align:'center' }); return [cx, cy, R]; };

  /* ---- a vertical gauge on the right with its own scale ---- */
  const gauge = (ctx, v, pv, max, ticks, key, mark) => { const x = 790, y0 = 466, h = 210; ctx.fillStyle = '#fff'; U.rr(ctx, 716, 200, 214, 298, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 823, 228, INK, 14, 'center', 200); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    if (mark) { const y = y0 - h * mark[0] / max; ctx.save(); ctx.setLineDash([5, 5]); line(ctx, x - 24, y, x + 24, y, '#2c3a55', 2); ctx.restore(); U.text(ctx, mark[1], x - 28, y + 5, { size:14, color:'#2c3a55', align:'right' }); }
    if (pv != null) { const y = y0 - h * cl(pv / max, 0, 1); line(ctx, x - 20, y, x + 20, y, 'rgba(123,92,255,.35)', 4); }
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * (1 - k), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- side view of the court: 36 px per metre along, 60 px per metre up ---- */
  const BX = 96, GY = 466, PXM = 36, PYM = 54, X = m => BX + m * PXM, Y = h => GY - h * PYM, NET = 11.89;
  const CROWD = Array.from({ length:70 }, (_, i) => [30 + fr(Math.sin(i * 12.9898) * 43758.5) * 900, 214 + fr(Math.sin(i * 78.233) * 12345.6) * 26, ['#c95f4a', '#4a7cc9', '#e2b13c', '#5aa36b', '#8b6bc4'][i % 5]]);
  const court = ctx => { ctx.save(); U.rr(ctx, 20, 196, 920, 304, 16); ctx.clip(); const g = ctx.createLinearGradient(0, 196, 0, 500); g.addColorStop(0, '#cfe8fb'); g.addColorStop(1, '#f1f8fd'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 304);
    ctx.fillStyle = '#9aa6b8'; ctx.fillRect(20, 204, 920, 40); CROWD.forEach(([x, y, c], i) => circ(ctx, x, y + 1.2 * Math.sin(now() * 1.3 + i), 3.2, c)); ctx.fillStyle = '#3d7a52'; ctx.fillRect(20, 244, 920, 6);
    ctx.fillStyle = '#5d9e6e'; ctx.fillRect(20, GY, 920, 40); ctx.fillStyle = '#b8643c'; ctx.fillRect(X(0), GY, X(23.77) - X(0), 8);
    for (let m = 0; m <= 22; m += 2) { line(ctx, X(m), GY + 9, X(m), GY + 14, '#1f3d2a', 1.5); if (!(m % 4)) U.text(ctx, m + ' m', X(m), GY + 29, { size:12, color:'#1f3d2a', align:'center' }); }
    for (let h = 1; h <= 4; h++) { line(ctx, 924, Y(h), 934, Y(h), '#6a7a90', 1.5); U.text(ctx, h + ' m', 920, Y(h) + 5, { size:12, color:'#4a5a70', align:'right' }); }
    const nx = X(NET); ctx.fillStyle = '#2b2f3c'; ctx.fillRect(nx - 2, Y(1.07), 4, 1.07 * PYM); ctx.fillStyle = 'rgba(40,40,50,.35)'; ctx.fillRect(nx - 5, Y(0.914), 10, 0.914 * PYM); ctx.fillStyle = '#fff'; ctx.fillRect(nx - 6, Y(0.914) - 2, 12, 4);
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 304, 16); ctx.stroke(); };
  // a player at the baseline finishing a low-to-high swing; ph = swing phase 0..1
  const player = (ctx, x, ph, col = '#2f6db5') => { const y = GY, sx = x, sy = y - 92; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#3d4152'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x - 6, y - 26); ctx.lineTo(x - 2, y - 48); ctx.lineTo(x + 8, y - 26); ctx.lineTo(x + 18, y); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x - 2, y - 48); ctx.lineTo(sx, sy); ctx.stroke(); circ(ctx, sx + 2, sy - 16, 9, '#c98f62');
    const a = 2.3 - 3.4 * sm(ph), ex = sx + 26 * Math.cos(a), ey = sy + 26 * Math.sin(a), rx = sx + 52 * Math.cos(a), ry = sy + 52 * Math.sin(a);
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(rx, ry); ctx.stroke();
    ctx.save(); ctx.translate(rx + 12 * Math.cos(a), ry + 12 * Math.sin(a)); ctx.rotate(a); ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 13, 9, 0, 0, TAU); ctx.stroke(); ctx.restore(); ctx.lineCap = 'butt'; };

  /* ---- the dip round's paths: launch at 30 m/s, 10° up, from 1 m; time in seconds ---- */
  const V = 30, TH = 10 * Math.PI / 180, H0 = 1, X0 = 0.5;
  const pLine = t => [X0 + V * Math.cos(TH) * t, H0 + V * Math.sin(TH) * t], pGrav = t => { const [m, h] = pLine(t); return [m, h - 5 * t * t]; }, pTop = t => { const [m, h] = pLine(t); return [m, h - 9.1 * t * t]; };
  const curve = (ctx, f, t1, col, dash, lw = 2.5) => { ctx.save(); if (dash) ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const [m, h] = f(t1 * k / 40); k ? ctx.lineTo(X(m), Y(h)) : ctx.moveTo(X(m), Y(h)); } ctx.stroke(); ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: topspin close-up; airflow drawn symmetric, no force arrow (the direction is the question)
  const r1 = ctx => { closeup(ctx, 20, 120, 486, 380, { dir:1, R:58 }); };
  // R2: airflow with the wake turned up; the student's Magnus force as an arrow down (100 px per newton)
  const r2 = (ctx, v) => { const [cx, cy, R] = closeup(ctx, 24, 196, 676, 304, { dir:1, tilt:34, cy:300 }), pv = ghostOf(2, v);
    if (pv != null) line(ctx, cx - 18, cy + R + cl(pv, 0, 1.5) * 100, cx + 18, cy + R + cl(pv, 0, 1.5) * 100, 'rgba(123,92,255,.35)', 4);
    const L = cl(v, 0, 1.5) * 100; if (L > 3) { arrow(ctx, cx, cy + R, cx, cy + R + L, VIO, 5); U.text(ctx, 'F', cx + 14, cy + R + L / 2 + 6, { size:18, color:VIO }); }
    given(ctx, ['ρ = 1.2 kg/m³', 'v = 30 m/s', 'C = 0.25', 'A = 0.0035 m²'], 32, 150, 17); U.text(ctx, 'F = ½ρv²CA', 140, 484, { size:19, color:INK, align:'center', bg:'rgba(255,255,255,.85)' }); };
  // R3: the given Magnus force (0.47 N) and the student's weight, side by side under the ball
  const r3 = (ctx, v) => { const [cx, cy, R] = closeup(ctx, 24, 196, 676, 304, { dir:1, tilt:34, cy:300 }), pv = ghostOf(3, v);
    arrow(ctx, cx - 22, cy + R - 6, cx - 22, cy + R - 6 + 47, RED, 5); U.text(ctx, '0.47 N', cx - 34, cy + R + 22, { size:15, color:RED, align:'right' });
    if (pv != null) line(ctx, cx + 6, cy + R - 6 + cl(pv, 0, 1.5) * 100, cx + 38, cy + R - 6 + cl(pv, 0, 1.5) * 100, 'rgba(123,92,255,.35)', 4);
    const L = cl(v, 0, 1.5) * 100; if (L > 3) { arrow(ctx, cx + 22, cy + R - 6, cx + 22, cy + R - 6 + L, VIO, 5); U.text(ctx, 'W', cx + 36, cy + R + L / 2, { size:18, color:VIO }); }
    given(ctx, ['m = 57 g = 0.057 kg', 'g = 10 m/s²']); };
  // R4: both given forces on the ball; the student's acceleration in a gauge (g marked)
  const r4 = (ctx, v) => { const [cx, cy, R] = closeup(ctx, 24, 196, 676, 304, { dir:1, tilt:34, cy:300 });
    arrow(ctx, cx - 22, cy + R - 6, cx - 22, cy + R - 6 + 47, RED, 5); U.text(ctx, '0.47 N', cx - 34, cy + R + 22, { size:15, color:RED, align:'right' });
    arrow(ctx, cx + 22, cy + R - 6, cx + 22, cy + R - 6 + 57, GRN, 5); U.text(ctx, '0.57 N', cx + 34, cy + R + 26, { size:15, color:GRN });
    gauge(ctx, v, ghostOf(4, v), 30, [0, 10, 20, 30], 'downward acceleration', [10, 'g']); given(ctx, ['m = 0.057 kg', 'a = F ÷ m']); };
  // R5: the court; dotted straight line, dashed no-spin path (given); the ball flies the start only and fades;
  //     the student's dip below the line at t = 0.5 s
  const r5 = (ctx, v) => { court(ctx); const F = 0.22, L = 0.9 + F * 8 + 0.8, u = fr((now() + 0.9 + 0.4 * F * 8) / L) * L; player(ctx, X(0) - 12, cl(u / 1.0, 0, 1));
    curve(ctx, pLine, 0.56, 'rgba(43,35,64,.5)', [2, 7], 3); curve(ctx, pGrav, 0.56, 'rgba(43,35,64,.6)', [9, 7], 2.5);
    const [lm, lh] = pLine(0.5), [gm, gh] = pGrav(0.5); circ(ctx, X(lm), Y(lh), 4, '#2c3a55'); circ(ctx, X(gm), Y(gh), 4, '#2c3a55');
    U.text(ctx, '1.25 m', X(gm) + 10, (Y(lh) + Y(gh)) / 2 + 5, { size:14, color:'#2c3a55', bg:'rgba(255,255,255,.8)' }); line(ctx, X(gm) + 4, Y(lh), X(gm) + 4, Y(gh), 'rgba(44,58,85,.5)', 2);
    word(ctx, 'straight line', X(pLine(0.56)[0]) + 6, Y(pLine(0.56)[1]) + 4, '#2c3a55', 13, 'left', 130); word(ctx, 'no spin', X(pGrav(0.56)[0]) + 6, Y(pGrav(0.56)[1]) + 4, '#2c3a55', 13, 'left', 130);
    const pv = ghostOf(5, v), x = X(lm) - 16; if (pv != null) line(ctx, x - 10, Y(lh - cl(pv, 0, 5)), x + 10, Y(lh - cl(pv, 0, 5)), 'rgba(123,92,255,.35)', 4);
    const d = cl(v, 0, 5); if (d > 0.03) arrow(ctx, x, Y(lh), x, Y(lh - d), VIO, 4); line(ctx, x - 12, Y(lh - d), x + 12, Y(lh - d), VIO, 2.5);
    if (u > 0.9 && u < 0.9 + F * 8) { const t = (u - 0.9) / 8, a = t > 0.7 * F ? 1 - (t - 0.7 * F) / (0.3 * F) : 1;
      for (let k = 7; k >= 1; k--) { const q = t - k * 0.012; if (q < 0) continue; const [m, h] = pTop(q); circ(ctx, X(m), Y(h), 2.4, 'rgba(60,60,90,' + ((0.5 - k * 0.05) * a).toFixed(2) + ')'); }
      const [m, h] = pTop(t); ball(ctx, X(m), Y(h), 8, now() * 9, a); }
    given(ctx, ['a = 18.2 m/s²', 't = 0.5 s', '½at²']); };
  // R6: close-up of a low-to-high swing brushing up the back of the ball (no paths)
  const r6 = ctx => { ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, 20, 120, 486, 380, 16); ctx.fill(); ctx.clip(); const cx = 300, cy = 310, R = 56, k = fr(now() / 2.4);
    for (let j = 0; j < 7; j++) { const yy = 150 + j * 52; line(ctx, 20, yy, 506, yy, 'rgba(70,110,170,.12)', 2); }
    const ry = 470 - 330 * sm(k / 0.8), rx = cx - R - 26, a = k < 0.9 ? 1 : (1 - k) / 0.1; ctx.save(); ctx.globalAlpha = a; ctx.translate(rx, ry); ctx.rotate(-0.35);
    ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 14, 62, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(80,80,80,.45)'; ctx.lineWidth = 1.5; for (let s = -48; s <= 48; s += 12) { ctx.beginPath(); ctx.moveTo(-12, s); ctx.lineTo(12, s); ctx.stroke(); }
    ctx.strokeStyle = '#333'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(0, 130); ctx.stroke(); ctx.restore();
    ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, 20, 120, 486, 380, 16); ctx.stroke();
    ball(ctx, cx, cy, R, now() * 2.2); spinArrow(ctx, cx, cy, R, 1); arrow(ctx, rx - 40, 450, rx - 40, 220, 'rgba(43,35,64,.45)', 4); };
  // R7: backspin close-up: the given lift (up) and weight (down); the student's acceleration in a gauge
  const r7 = (ctx, v) => { const [cx, cy, R] = closeup(ctx, 24, 196, 676, 304, { dir:-1, tilt:-30, cy:318 });
    arrow(ctx, cx - 22, cy - R + 6, cx - 22, cy - R + 6 - 45, BLU, 5); U.text(ctx, '0.3 N', cx - 34, cy - R - 16, { size:15, color:BLU, align:'right' });
    arrow(ctx, cx + 22, cy + R - 6, cx + 22, cy + R - 6 + 85, GRN, 5); U.text(ctx, '0.57 N', cx + 34, cy + R + 40, { size:15, color:GRN });
    gauge(ctx, v, ghostOf(7, v), 15, [0, 5, 10, 15], 'downward acceleration', [10, 'g']); given(ctx, ['m = 0.057 kg', 'a = F ÷ m']); };
  // R8: a sliced ball comes down toward the court with backspin; it fades before it lands
  const r8 = ctx => { ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, 20, 120, 486, 380, 16); ctx.fill(); ctx.clip(); ctx.fillStyle = '#5d9e6e'; ctx.fillRect(20, 440, 486, 60); ctx.fillStyle = '#b8643c'; ctx.fillRect(20, 440, 486, 10);
    const k = fr(now() / 3 + 0.35), x = 40 + 380 * k, y = 190 + 200 * k * k * 0.6 + 60 * k, a = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.25;
    for (let j = 6; j >= 1; j--) { const q = k - j * 0.035; if (q < 0) continue; circ(ctx, 40 + 380 * q, 190 + 200 * q * q * 0.6 + 60 * q, 3, 'rgba(60,60,90,' + ((0.5 - j * 0.06) * Math.max(0, a)).toFixed(2) + ')'); }
    if (a > 0) { ball(ctx, x, y, 26, -now() * 3, a); ctx.save(); ctx.globalAlpha = a; spinArrow(ctx, x, y, 26, -1); ctx.restore(); }
    ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, 20, 120, 486, 380, 16); ctx.stroke(); };

  /* ================= H193 · Topspin Dip ================= */
  G('w-sport')('H193', 'sptnspin', '🌀', 'Topspin Dip', 'The Magnus Effect: Spin Bends the Path',
    'A spinning ball drags a thin layer of air round with it. On one side the ball\'s surface moves against the oncoming air and on the other side with it, so the pressures differ and the air pushes the ball sideways: the <b>Magnus force</b>, about <b>F = ½ρv²CA</b>, where C depends on the spin. Added to the weight it changes the <b>net force</b>, and so the acceleration <b>a = F ÷ m</b> and the curve of the path. How far a ball strays from its straight line in a time t is <b>½at²</b>. The Magnus force points toward the side where the ball\'s surface moves with the airflow. Topspin and backspin change how a shot dips, floats and bounces.',
    'F = ½ρv²CA      W = mg      a = F(net) ÷ m      drop below the straight line = ½at²',
    'Draw the forces first. Add forces that point the same way and subtract opposite ones, then divide by the mass.',
    'Tape two paper cups together at their bases, wrap an elastic band round the middle and launch them with a flick so they spin backward. They float up and curve: the Magnus effect.',
    [ chp('Which way?', 'A player hits a <b>topspin</b> forehand: the top of the ball turns forward, in the direction it travels. Which way does the Magnus force from the air push the ball?', ['Up, away from the court', 'Down, toward the court', 'Forward, speeding it up', 'Backward, slowing it down'], 2,
        'The top of the ball moves against the oncoming air and the bottom moves with it. The air flows faster under the ball, the pressure there is lower, and the air is thrown upward behind the ball, so the ball is pushed down.', r1),
      pic('Spin force', 'Find the Magnus force with <b>F = ½ρv²CA</b>: air density ρ = <b>1.2 kg/m³</b>, speed v = <b>30 m/s</b>, spin coefficient C = <b>0.25</b>, ball cross-section A = <b>0.0035 m²</b>.', 0.47, [0, 1.5, 0.01, 'Magnus force (N)'],
        'F = 0.5 × 1.2 × 30² × 0.25 × 0.0035 = 0.5 × 1.2 × 900 × 0.25 × 0.0035 ≈ 0.47 N.', r2),
      pic('Weight', 'A tennis ball has a mass of <b>57 g</b> (0.057 kg). What is its weight, with g = 10 m/s²?', 0.57, [0, 1.5, 0.01, 'weight of the ball (N)'],
        'W = m × g = 0.057 × 10 = 0.57 N: the spin force is almost as big as the weight.', r3),
      pic('Extra pull down', 'On the topspin ball both forces point down: <b>0.47 N</b> from the spin and <b>0.57 N</b> of weight. The mass is <b>0.057 kg</b>. What is the downward acceleration (ignore drag)?', 18.2, [0, 30, 0.1, 'acceleration with topspin (m/s²)'],
        'a = (0.47 + 0.57) ÷ 0.057 = 1.04 ÷ 0.057 ≈ 18.2 m/s²: almost twice g.', r4),
      pic('The dip', 'The ball crosses the court in about <b>0.5 s</b>. With a steady downward acceleration of <b>18.2 m/s²</b>, how far below its straight-line path does it fall in that time? Use ½at².', 2.3, [0, 5, 0.1, 'fall below the line (m)'],
        '½ × 18.2 × 0.5² = 9.1 × 0.25 ≈ 2.3 m, compared with ½ × 10 × 0.5² = 1.25 m for gravity alone.', r5),
      chp('Swing harder', 'Strong players brush up the back of the ball for heavy topspin. Why does this let them swing harder and still land the ball in the court?', ['Spin makes the ball lighter while it is in the air', 'Topspin slows the ball down a lot during its flight', 'The extra downward force makes it dip in', 'Topspin makes the net count as lower than it is'], 3,
        'With about 18 m/s² pulling down instead of 10 m/s², a fast ball curves down much sooner, so it can pass high over the net and still drop inside the baseline.', r6),
      pic('Backspin float', 'A <b>backspin</b> (slice) shot gets an upward Magnus force of <b>0.3 N</b>. The weight is <b>0.57 N</b> and the mass <b>0.057 kg</b>. What is the downward acceleration?', 4.7, [0, 15, 0.1, 'acceleration with backspin (m/s²)'],
        'Net force down = 0.57 − 0.3 = 0.27 N, so a = 0.27 ÷ 0.057 ≈ 4.7 m/s²: less than half of g, so the ball floats.', r7),
      chp('After the bounce', 'A sliced ball still has <b>backspin</b> when it lands. What does it usually do after the bounce?', ['Kicks up high, like a topspin ball', 'Stays low and skids through', 'Bounces higher than it fell from', 'Turns sharply to one side'], 2,
        'The floating slice comes in at a flat angle, and its spinning underside slides along the court instead of gripping it, so the ball skids on and stays low.', r8) ]);
})();
