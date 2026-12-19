/* ================= HIGH SCHOOL · Modern physics · Four great equations (syllabus topic H104) =================
   Maxwell, Schrödinger, Einstein (field equations) and Dirac, at an understandable level. No portraits: only
   the physics is drawn. Eight rounds: Maxwell's speed of light c = 1/√(μ₀ε₀), ∇·B = 0 (no monopoles),
   Faraday's law (generators), hydrogen levels Eₙ = −13.6/n², the n = 3 → 2 photon, the Sun's Schwarzschild
   radius r = 2GM/c², Dirac's antimatter, and spin ½ (two electrons per orbital).
   Motion: an EM wave travelling with E ⟂ B, field lines with flowing arrows, a magnet moving in a coil,
   a shimmering electron cloud, an electron dropping and a photon leaving, a dimpled space-time grid with an
   orbit, a filled negative-energy sea jiggling, and spin arrows precessing. Nothing depends on whether the
   student's value is right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Modern Physics · Four Great Equations';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const DARK = '#4a4f63', EC = '#d9473f', BC = '#3a64c8', PALE = '#ece8fb';
  const fr = x => x - Math.floor(x);
  const seed = n => fr(Math.sin(n * 127.1 + 311.7) * 43758.5453);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hs = 14) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(hs, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a small arrow head at (x, y) pointing along angle a
  const head = (ctx, x, y, a, col, h = 9) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + h * Math.cos(a), y + h * Math.sin(a));
    ctx.lineTo(x - h * 0.7 * Math.cos(a - 0.6), y - h * 0.7 * Math.sin(a - 0.6)); ctx.lineTo(x - h * 0.7 * Math.cos(a + 0.6), y - h * 0.7 * Math.sin(a + 0.6)); ctx.closePath(); ctx.fill(); };
  // an equation card in the top-left corner (below the title)
  const card = (ctx, rows, x = 24, y = 122, w = 420) => { const h = 22 + rows.length * 32; ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    rows.forEach((s, i) => txt(ctx, s, x + 16, y + 38 + i * 32, i ? DARK : VIO, i ? 18 : 22)); };

  /* ---- choice rounds: picture on the left, four boxes on the right; long options shrink to 17px on one line, then wrap to two ---- */
  const optText = (ctx, s, x, y, maxW, col) => { ctx.save(); let size = 20;
    for (; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, y + 45, col, size); return; } }
    const ws = s.split(' '); let rows = [s, ''];
    for (size = 18; size >= 11; size--) { ctx.font = FONT(size); let a = '', i = 0;
      for (; i < ws.length; i++) { const c = a ? a + ' ' + ws[i] : ws[i]; if (a && ctx.measureText(c).width > maxW) break; a = c; }
      const b = ws.slice(i).join(' '); rows = [a, b]; if (ctx.measureText(a).width <= maxW && ctx.measureText(b).width <= maxW) break; }
    ctx.restore(); const g = size + 4; txt(ctx, rows[0], x, y + 37 - g / 2 + size / 2.6, col, size); txt(ctx, rows[1], x, y + 37 + g / 2 + size / 2.6, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 542, y + 45, col, 20); optText(ctx, T(o), 574, y, 340, col); }); };
    return r; };

  /* ================= R1: an electromagnetic wave, E ⟂ B, travelling to the right ================= */
  const emWave = (ctx, x0, x1, y, amp, lam, t) => { const ph = TAU * 0.45 * t, kk = TAU / lam, bx = -0.55, by = 0.42;
    // axis
    line(ctx, x0 - 10, y, x1 + 14, y, SOFT, 2); arrow(ctx, x1, y, x1 + 30, y, SOFT, 2.5);
    // B: field vectors drawn on the slanted (towards-the-viewer) axis
    ctx.globalAlpha = 0.85; for (let x = x0; x <= x1; x += 14) { const b = Math.sin(kk * (x - x0) - ph) * amp * 0.78; line(ctx, x, y, x + bx * b, y + by * b, 'rgba(58,100,200,.55)', 2); }
    ctx.strokeStyle = BC; ctx.lineWidth = 3; ctx.beginPath(); for (let x = x0; x <= x1; x += 4) { const b = Math.sin(kk * (x - x0) - ph) * amp * 0.78; x === x0 ? ctx.moveTo(x + bx * b, y + by * b) : ctx.lineTo(x + bx * b, y + by * b); } ctx.stroke();
    // E: vertical field vectors
    for (let x = x0; x <= x1; x += 14) { const e = Math.sin(kk * (x - x0) - ph) * amp; line(ctx, x, y, x, y - e, 'rgba(217,71,63,.5)', 2); }
    ctx.strokeStyle = EC; ctx.lineWidth = 3; ctx.beginPath(); for (let x = x0; x <= x1; x += 4) { const e = Math.sin(kk * (x - x0) - ph) * amp; x === x0 ? ctx.moveTo(x, y - e) : ctx.lineTo(x, y - e); } ctx.stroke();
    ctx.globalAlpha = 1; };
  const r1 = (ctx, v) => { const t = now();
    card(ctx, ['c = 1 / √(μ₀ε₀)', 'μ₀ = 4π × 10⁻⁷ T·m/A', 'ε₀ = 8.85 × 10⁻¹² F/m'], 24, 122, 330);
    emWave(ctx, 70, 860, 330, 72, 260, t);
    // little axis key: E up, B slanted, travel to the right
    const kx = 470, ky = 222; arrow(ctx, kx, ky, kx, ky - 46, EC, 3); txt(ctx, 'E', kx - 6, ky - 52, EC, 18, 'right'); arrow(ctx, kx, ky, kx - 30, ky + 23, BC, 3); txt(ctx, 'B', kx - 36, ky + 34, BC, 18, 'right');
    arrow(ctx, kx, ky, kx + 50, ky, SOFT, 3); txt(ctx, 'c', kx + 56, ky + 6, SOFT, 18);
    // speed scale: how far the wave would go in one second at the speed set on the slider
    const sx = 100, sy = 470, u = 110; line(ctx, sx, sy, sx + 5 * u, sy, DARK, 2);
    for (let k = 0; k <= 5; k++) { line(ctx, sx + k * u, sy - 7, sx + k * u, sy + 7, DARK, 2); txt(ctx, String(k), sx + k * u, sy + 28, SOFT, 15, 'center'); }
    txt(ctx, '× 10⁸ m/s', sx + 5 * u + 22, sy + 6, SOFT, 16);
    const L = clamp(v, 0, 5) * u; if (L > 2) { ctx.fillStyle = 'rgba(123,92,255,.25)'; U.rr(ctx, sx, sy - 9, L, 18, 6); ctx.fill(); arrow(ctx, sx, sy, sx + L, sy, VIO, 4); }
    if (L > 2) dot(ctx, sx + L * fr(t / 2), sy, ORG, 6); };

  /* ================= R2: E lines start on a charge; B lines are closed loops ================= */
  const MAG = { x:370, y:310, h:62 };
  const loopPt = (side, s, q) => { const h = MAG.h + 8 + 10 * s, a = 26 + 30 * s; // q in [0,1): 0–0.78 outside (N → S), then inside (S → N)
    if (q < 0.78) { const u = q / 0.78 * Math.PI; return [MAG.x + side * a * Math.sin(u) * 1.25, MAG.y - h * Math.cos(u)]; }
    const w = (q - 0.78) / 0.22; return [MAG.x + side * 5, MAG.y + h - 2 * h * w]; };
  const r2 = ctx => { const t = now();
    // a positive charge with E lines leaving it
    const cx = 130, cy = 310; txt(ctx, 'E', cx, 160, EC, 24, 'center');
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + 0.15, r0 = 24, r1 = 112; line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), 'rgba(217,71,63,.55)', 2);
      head(ctx, cx + (r1 - 4) * Math.cos(a), cy + (r1 - 4) * Math.sin(a), a, EC, 8);
      for (let j = 0; j < 2; j++) { const r = r0 + 6 + fr(t * 0.35 + j * 0.5 + k * 0.07) * (r1 - r0 - 14); dot(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), EC, 3.2); } }
    circ(ctx, cx, cy, 20, '#ffd9d4', EC, 3); txt(ctx, '+', cx, cy + 9, EC, 28, 'center');
    // a bar magnet with closed B loops (outside N → S, inside S → N)
    txt(ctx, 'B', MAG.x, 160, BC, 24, 'center');
    [-1, 1].forEach(side => [0, 1, 2].forEach(s => { ctx.strokeStyle = 'rgba(58,100,200,.5)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const [x, y] = loopPt(side, s, i / 60 * 0.78); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let j = 0; j < 3; j++) { const q = fr(t * 0.12 + j / 3 + s * 0.11 + (side > 0 ? 0.05 : 0)), [x, y] = loopPt(side, s, q), [x2, y2] = loopPt(side, s, Math.min(0.999, q + 0.01));
        if (q < 0.78) head(ctx, x, y, Math.atan2(y2 - y, x2 - x), BC, 8); else dot(ctx, x, y, '#bcd0ff', 3); } }));
    ctx.fillStyle = EC; U.rr(ctx, MAG.x - 18, MAG.y - MAG.h, 36, MAG.h, 4); ctx.fill(); ctx.fillStyle = BC; U.rr(ctx, MAG.x - 18, MAG.y, 36, MAG.h, 4); ctx.fill();
    txt(ctx, 'N', MAG.x, MAG.y - MAG.h / 2 + 8, '#fff', 20, 'center'); txt(ctx, 'S', MAG.x, MAG.y + MAG.h / 2 + 8, '#fff', 20, 'center');
    // the inside part of the loops, drawn over the magnet (S → N)
    [-1, 1].forEach(side => [0, 1, 2].forEach(s => { for (let j = 0; j < 3; j++) { const q = fr(t * 0.12 + j / 3 + s * 0.11 + (side > 0 ? 0.05 : 0)); if (q >= 0.78) { const [x, y] = loopPt(side, s, q); head(ctx, x, y, -Math.PI / 2, '#e8eeff', 6); } } }));
    line(ctx, 250, 170, 250, 470, '#e1e3ee', 2); };

  /* ================= R3: a magnet moving in and out of a coil; the meter swings ================= */
  const r3 = ctx => { const t = now(), w = TAU / 4, mx = 150 + 46 * Math.sin(w * t), vel = Math.cos(w * t), cy = 250;
    // field lines spreading from the magnet's N end
    for (let k = -2; k <= 2; k++) { ctx.strokeStyle = 'rgba(58,100,200,.35)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(mx + 40, cy + k * 8);
      ctx.bezierCurveTo(mx + 120, cy + k * 22, mx + 180, cy + k * 30, mx + 240, cy + k * 34); ctx.stroke(); }
    // coil (back halves, magnet, front halves)
    const c0 = 260, c1 = 400, n = 8, ry = 52, rx = 14;
    for (let i = 0; i < n; i++) { const x = c0 + i * (c1 - c0) / (n - 1); ctx.strokeStyle = '#a7652a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, cy, rx, ry, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); }
    ctx.fillStyle = BC; U.rr(ctx, mx - 70, cy - 16, 70, 32, 4); ctx.fill(); ctx.fillStyle = EC; U.rr(ctx, mx, cy - 16, 40, 32, 4); ctx.fill();
    txt(ctx, 'N', mx + 20, cy + 7, '#fff', 18, 'center'); txt(ctx, 'S', mx - 35, cy + 7, '#fff', 18, 'center');
    if (Math.abs(vel) > 0.2) arrow(ctx, mx - 30, cy - 34, mx - 30 + 44 * vel, cy - 34, DARK, 3, 11);
    for (let i = 0; i < n; i++) { const x = c0 + i * (c1 - c0) / (n - 1); ctx.strokeStyle = '#c8742c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, cy, rx, ry, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
    // wires down to a centre-zero meter
    const gx = 330, gy = 420;
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(c0, cy + ry); ctx.lineTo(c0, 420); ctx.lineTo(gx - 42, 420); ctx.moveTo(c1, cy + ry); ctx.lineTo(c1, 420); ctx.lineTo(gx + 42, 420); ctx.stroke();
    circ(ctx, gx, gy, 40, '#fff', INK, 2.5); for (let k = -2; k <= 2; k++) { const a = -Math.PI / 2 + k * 0.4; line(ctx, gx + 30 * Math.cos(a), gy + 30 * Math.sin(a), gx + 36 * Math.cos(a), gy + 36 * Math.sin(a), SOFT, 2); }
    const na = -Math.PI / 2 + 0.75 * vel; line(ctx, gx, gy + 8, gx + 32 * Math.cos(na), gy + 8 + 32 * Math.sin(na), EC, 3); dot(ctx, gx, gy + 8, INK, 4);
    // charges in the wire move back and forth with the induced current
    const sh = 12 * Math.sin(w * t); for (let k = 0; k < 4; k++) { dot(ctx, c0, 330 + k * 22 + sh, '#e3a13b', 4); dot(ctx, c1, 330 + k * 22 - sh, '#e3a13b', 4); }
    // the induced electric field circling the changing flux (its sense follows the motion)
    ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(217,71,63,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(330, cy, 110, 78, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    if (Math.abs(vel) > 0.08) [0.3, 1.9, 3.5, 5.0].forEach(a0 => { const a = a0 + 0.6 * Math.sin(w * t), x = 330 + 110 * Math.cos(a), y = cy + 78 * Math.sin(a), s = vel > 0 ? 1 : -1;
      head(ctx, x, y, Math.atan2(78 * Math.cos(a) * s, -110 * Math.sin(a) * s), EC, 7 + 3 * Math.abs(vel)); });
    txt(ctx, 'E', 450, 180, EC, 20); };

  /* ================= R4: the n = 2 electron cloud and an energy scale ================= */
  // fixed sample points of a 2s-like cloud: a small inner shell and a larger outer one
  const CLOUD = Array.from({ length:260 }, (_, i) => { const inner = i < 60, u = seed(i + 3), a = seed(i + 101) * TAU;
    const r = inner ? 8 + 26 * Math.sqrt(u) : 62 + 64 * Math.pow(u, 0.8); return [r * Math.cos(a), r * Math.sin(a), seed(i + 211) * TAU, 1 + seed(i + 307)]; });
  const cloud = (ctx, cx, cy, t, col = '123,92,255') => { CLOUD.forEach(([x, y, p, s]) => { const j = 2.6 * Math.sin(t * 1.7 * s + p), k = 2.6 * Math.cos(t * 1.3 * s + p * 1.3), al = 0.5 + 0.3 * Math.sin(t * 1.1 + p);
      ctx.fillStyle = 'rgba(' + col + ',' + al.toFixed(2) + ')'; ctx.fillRect(cx + x + j - 2, cy + y + k - 2, 4, 4); }); circ(ctx, cx, cy, 6, EC); };
  const r4 = (ctx, v) => { const t = now();
    card(ctx, ['Eₙ = −13.6 / n²  eV'], 24, 122, 290);
    cloud(ctx, 230, 345, t); ctx.setLineDash([4, 6]); circ(ctx, 230, 345, 47, null, 'rgba(123,92,255,.35)', 1.5); ctx.setLineDash([]);
    // energy axis: 0 eV at y 206, −14 eV at y 472 (19 px per eV)
    const ax = 600, Y = E => 206 - E * 19; line(ctx, ax, Y(0) - 10, ax, Y(-14) + 4, DARK, 2); txt(ctx, 'E (eV)', ax, Y(0) - 18, SOFT, 15, 'center');
    for (let e = 0; e >= -14; e -= 2) { line(ctx, ax - 6, Y(e), ax, Y(e), DARK, 2); txt(ctx, e ? '−' + (-e) : '0', ax - 10, Y(e) + 5, SOFT, 14, 'right'); }
    ctx.setLineDash([6, 5]); line(ctx, ax, Y(0), ax + 130, Y(0), SOFT, 2); ctx.setLineDash([]); txt(ctx, 'n = ∞', ax + 140, Y(0) + 5, SOFT, 16);
    line(ctx, ax, Y(-13.6), ax + 130, Y(-13.6), DARK, 3); txt(ctx, 'n = 1', ax + 140, Y(-13.6) + 5, DARK, 16);
    const yv = Y(clamp(v, -14, 0)); line(ctx, ax, yv, ax + 200, yv, VIO, 4); txt(ctx, 'n = 2', ax + 210, yv + 6, VIO, 18);
    // the electron in the cloud, a small dot wandering inside the outer shell
    const a = t * 0.9, rr = 90 + 18 * Math.sin(t * 1.3); dot(ctx, 230 + rr * Math.cos(a), 345 + rr * Math.sin(a) * 0.8, ORG, 5); };

  /* ================= R5: an electron drops from n = 3 to n = 2 and a photon leaves ================= */
  const r5 = (ctx, v) => { const t = now(), p = fr(t / 3.2 + 0.35);   // at time 0 the photon is already on its way
    card(ctx, ['Eₙ = −13.6 / n²  eV', 'ΔE = E₃ − E₂'], 24, 122, 290);
    const Y = E => 222 - E * 18, lv = [[1, -13.6], [2, -3.4], [3, -13.6 / 9], [4, -0.85]], x0 = 120, x1 = 330;
    ctx.setLineDash([6, 5]); line(ctx, x0, Y(0), x1, Y(0), SOFT, 1.5); ctx.setLineDash([]); txt(ctx, 'n = ∞', x0 - 10, Y(0) - 2, SOFT, 13, 'right');
    lv.forEach(([n, E]) => { line(ctx, x0, Y(E), x1, Y(E), n === 2 || n === 3 ? DARK : '#9aa0b5', n === 2 || n === 3 ? 3 : 2); txt(ctx, 'n = ' + n, x0 - 10, Y(E) + (n === 4 ? -2 : n === 3 ? 6 : 5), n === 2 || n === 3 ? DARK : SOFT, n === 4 ? 13 : 15, 'right'); });
    circ(ctx, 225, 470, 7, EC);
    // the electron: on n = 3, falls to n = 2, waits, then a fresh one appears on n = 3
    const ex = 225, y3 = Y(-13.6 / 9), y2 = Y(-3.4);
    if (p < 0.1) { const k = p / 0.1, y = y3 + (y2 - y3) * k * k * (3 - 2 * k); dot(ctx, ex, y, ORG, 7); }
    else if (p < 0.8) dot(ctx, ex, y2, ORG, 7);
    else { ctx.globalAlpha = Math.min(1, (p - 0.8) / 0.1); dot(ctx, ex, y3, ORG, 7); ctx.globalAlpha = 1; }
    arrow(ctx, ex + 22, y3, ex + 22, y2 - 2, 'rgba(227,119,44,.7)', 2, 8);
    // the photon: a wave packet; its wavelength on screen follows the slider (λ = hc/E), drawn in one neutral colour
    const lamNm = 1240 / Math.max(0.05, v), lamPx = clamp(lamNm * 0.075, 8, 170), pc = 380 + clamp((p - 0.05) / 0.95, 0, 1) * 430, py = 330;
    if (p > 0.05) { ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = pc - 90; x <= pc + 90; x += 2) { const env = Math.exp(-Math.pow((x - pc) / 45, 2)), y = py - 34 * env * Math.sin(TAU * (x - pc) / lamPx); x === pc - 90 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
      arrow(ctx, pc + 92, py, pc + 112, py, VIO, 2.5, 9); }
    txt(ctx, 'hf = ΔE', 380, 410, VIO, 20); txt(ctx, 'λ = hc / ΔE', 380, 440, SOFT, 16); };

  /* ================= R6: a dimpled space-time grid with an orbit; the Schwarzschild radius on a km scale ================= */
  const GX = 300, GY = 350, depth = r => 78 / (1 + Math.pow(r / 0.17, 2)); // world (X, Z) in [−1, 1]²
  const gp = (X, Z) => { const r = Math.hypot(X, Z); return [GX + X * 225 + Z * 36, GY + Z * 80 + depth(r)]; };
  const r6 = (ctx, v) => { const t = now();
    card(ctx, ['r = 2GM / c²', 'G = 6.67 × 10⁻¹¹ N·m²/kg²', 'M = 2 × 10³⁰ kg', 'c = 3 × 10⁸ m/s'], 24, 122, 330);
    ctx.strokeStyle = 'rgba(123,92,255,.45)'; ctx.lineWidth = 1.5;
    for (let i = 0; i <= 12; i++) { const a = -1 + i / 6; ctx.beginPath(); for (let j = 0; j <= 40; j++) { const b = -1 + j / 20, [x, y] = gp(a, b); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.beginPath(); for (let j = 0; j <= 40; j++) { const b = -1 + j / 20, [x, y] = gp(b, a); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    // the orbit (behind / in front of the star) and the star in the dimple
    const R = 0.62, ang = t * 0.7, orb = a => gp(R * Math.cos(a), R * Math.sin(a) * 0.9);
    ctx.setLineDash([5, 6]); ctx.strokeStyle = 'rgba(227,119,44,.55)'; ctx.lineWidth = 1.8; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const [x, y] = orb(k / 60 * TAU); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    const [px, py] = orb(ang), [sx, sy] = gp(0, 0), behind = Math.sin(ang) < 0;
    if (behind) circ(ctx, px, py - 8, 8, '#5fa8e0', '#2c6aa8', 2);
    circ(ctx, sx, sy - 14, 20, 'rgba(255,214,90,.35)'); circ(ctx, sx, sy - 14, 14, '#ffcf4a', '#e0a020', 2);
    if (!behind) circ(ctx, px, py - 8, 8, '#5fa8e0', '#2c6aa8', 2);
    // the horizon radius set on the slider, on a km scale (14 px per km)
    const cx = 760, cy = 360, s = 14, rr = clamp(v, 0, 10) * s;
    circ(ctx, cx, cy, rr, '#1d1f2b'); ctx.setLineDash([5, 4]); circ(ctx, cx, cy, rr, null, VIO, 2); ctx.setLineDash([]);
    // light skimming round just outside the horizon (at 1.5 r), whatever radius is set
    if (rr > 3 && rr * 1.5 < 135) for (let k = 0; k < 3; k++) { const a = t * 1.4 + k * TAU / 3; dot(ctx, cx + 1.5 * rr * Math.cos(a), cy + 1.5 * rr * Math.sin(a), '#ffcf4a', 3.5); }
    line(ctx, cx, cy, cx + 10 * s, cy, '#fff', 5); line(ctx, cx, cy, cx + 10 * s, cy, DARK, 2);
    for (let k = 0; k <= 10; k += 2) { line(ctx, cx + k * s, cy - 6, cx + k * s, cy + 6, DARK, 2); ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, cx + k * s - 10, cy + 10, 20, 19, 6); ctx.fill(); txt(ctx, String(k), cx + k * s, cy + 24, DARK, 14, 'center'); }
    txt(ctx, 'km', cx + 10 * s + 12, cy + 5, SOFT, 15); dot(ctx, cx, cy, VIO, 4); };

  /* ================= R7: Dirac's energy levels: positive energies above +mc², negative ones below −mc² ================= */
  const SEA = Array.from({ length:66 }, (_, i) => [118 + (i % 11) * 32 + (Math.floor(i / 11) % 2) * 16, 396 + Math.floor(i / 11) * 18, seed(i + 9) * TAU]);
  const r7 = ctx => { const t = now();
    card(ctx, ['iħ ∂ψ/∂t = (c α·p + β mc²) ψ'], 24, 122, 380);
    const ax = 86, top = 205, up = 290, zero = 336, dn = 382, bot = 484;
    arrow(ctx, ax, bot, ax, top - 10, DARK, 2.5); txt(ctx, 'E', ax - 14, top, DARK, 18, 'right');
    ctx.fillStyle = 'rgba(217,71,63,.08)'; ctx.fillRect(ax + 6, top, 400, up - top); ctx.fillStyle = 'rgba(58,100,200,.10)'; ctx.fillRect(ax + 6, dn, 400, bot - dn);
    line(ctx, ax, up, ax + 406, up, EC, 2.5); txt(ctx, '+mc²', ax - 8, up + 6, EC, 16, 'right');
    ctx.setLineDash([5, 6]); line(ctx, ax, zero, ax + 406, zero, SOFT, 1.5); ctx.setLineDash([]); txt(ctx, '0', ax - 8, zero + 5, SOFT, 15, 'right');
    line(ctx, ax, dn, ax + 406, dn, BC, 2.5); txt(ctx, '−mc²', ax - 8, dn + 6, BC, 16, 'right');
    // the negative-energy states, all filled, gently jiggling
    SEA.forEach(([x, y, p]) => { if (y > 474) return; dot(ctx, x + 2.2 * Math.sin(t * 1.6 + p), y + 1.8 * Math.cos(t * 1.3 + p), BC, 5); });
    // a few electrons with positive energy drifting across
    [[0, 230, 0.0], [1, 258, 0.37], [2, 240, 0.7]].forEach(([k, y, o]) => { const x = ax + 20 + fr(t * 0.08 + o) * 370; dot(ctx, x, y + 4 * Math.sin(t * 1.2 + k), EC, 6); });
    txt(ctx, 'e⁻', ax + 395, 226, EC, 16, 'right'); };

  /* ================= R8: electron spins precessing in a field; an orbital box waiting to be filled ================= */
  const SPINS = [[150, 210, 1], [260, 210, -1], [370, 210, -1], [150, 330, -1], [260, 330, 1], [370, 330, 1]];
  const r8 = ctx => { const t = now();
    arrow(ctx, 52, 470, 52, 170, '#8a8fa8', 3); txt(ctx, 'B', 62, 182, '#8a8fa8', 20);
    SPINS.forEach(([x, y, s], i) => { const ph = t * 1.3 * s + i * 1.1, cone = 0.5, L = 52;
      // the cone traced by the spin arrow
      const yc = y - s * L * Math.cos(cone), rx = L * Math.sin(cone);
      ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(123,92,255,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, yc, rx, rx * 0.3, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      const tx = x + rx * Math.cos(ph), ty = yc + rx * 0.3 * Math.sin(ph);
      circ(ctx, x, y, 15, 'rgba(95,168,224,.35)', '#2c6aa8', 2); txt(ctx, '−', x, y + 6, '#2c6aa8', 18, 'center');
      arrow(ctx, x, y, tx, ty, s > 0 ? ORG : VIO, 3.5, 12); });
    // one orbital, drawn as a box, still empty
    ctx.setLineDash([7, 5]); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; U.rr(ctx, 215, 412, 90, 64, 8); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, '?', 260, 455, VIO, 30, 'center'); txt(ctx, '1s', 315, 470, SOFT, 16); };

  /* ================= H104 · Four great equations ================= */
  G('modern')('H104', 'hsgreat', '🧮', 'Four Great Equations', 'Maxwell, Schrödinger, Einstein & Dirac: c = 1/√(μ₀ε₀), Eₙ = −13.6/n² eV, r = 2GM/c²',
    'Four equations reshaped physics. <b>Maxwell\'s equations</b> (1865) unite electricity and magnetism: ∇·E = ρ/ε₀ (electric field lines start on charges), <b>∇·B = 0</b> (no magnetic monopoles, so magnetic field lines are closed loops), <b>∇×E = −∂B/∂t</b> (a changing magnetic field makes an electric field: Faraday\'s law, behind every generator) and ∇×B = μ₀J + μ₀ε₀ ∂E/∂t. Together they predict waves travelling at <b>c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s</b>: light. <b>Schrödinger\'s equation</b> (1926) allows the hydrogen atom only the energies <b>Eₙ = −13.6/n² eV</b>, and a photon carries the difference between two levels. <b>Einstein\'s field equations</b> (1915) describe gravity as curved space-time; a mass squeezed inside <b>r = 2GM/c²</b> becomes a black hole. <b>Dirac\'s equation</b> (1928) joined quantum mechanics with relativity, explained the electron\'s <b>spin ½</b> (two states, so two electrons per orbital) and predicted <b>antimatter</b>.',
    'c = 1/√(μ₀ε₀)      ∇·B = 0      ∇×E = −∂B/∂t      Eₙ = −13.6/n² eV      hf = ΔE = E_upper − E_lower      r = 2GM/c²      spin ½ → 2 states → 2 electrons per orbital',
    'Handle powers of ten separately: multiply the front numbers and add the powers. For hydrogen, square n first, then divide 13.6 by it; a photon carries the difference between two levels.',
    'Move a magnet in and out of a coil joined to a sensitive meter: the needle kicks only while the magnet moves, which is Faraday\'s law at work. Then look at a street lamp or a gas-discharge tube through a diffraction-grating card: you see separate bright lines, because atoms have only certain energy levels.',
    [ pic('Maxwell predicts light', 'Maxwell\'s equations give waves of electric and magnetic field that travel at <b>c = 1/√(μ₀ε₀)</b>. Use <b>μ₀ = 4π × 10⁻⁷</b> T·m/A and <b>ε₀ = 8.85 × 10⁻¹²</b> F/m. Set the speed in units of 10⁸ m/s.', 3, [0, 5, 0.1, 'speed (× 10⁸ m/s)'],
        'μ₀ε₀ = 4π × 10⁻⁷ × 8.85 × 10⁻¹² ≈ 1.11 × 10⁻¹⁷ s²/m², and √(1.11 × 10⁻¹⁷) ≈ 3.34 × 10⁻⁹ s/m, so c ≈ 1 ÷ (3.34 × 10⁻⁹) ≈ 3.0 × 10⁸ m/s. That is the measured speed of light, so Maxwell concluded that light is an electromagnetic wave.', r1),
      chp('No magnetic monopoles', 'Cut a bar magnet in half and you get two smaller magnets, each with an N and an S pole: there is never a lone N pole. Which of <b>Maxwell\'s four equations</b> says this?', ['∇·E = ρ/ε₀', '∇×E = −∂B/∂t', '∇·B = 0', '∇×B = μ₀J + μ₀ε₀ ∂E/∂t'], 3,
        '∇·B = 0 says the magnetic field has no sources or sinks: every field line that leaves a region comes back into it, so the lines form closed loops and there are no magnetic charges. ∇·E = ρ/ε₀ is the electric version, where lines do start on charges.', r2),
      chp('Changing fields', 'A bike dynamo and every power-station generator work by <b>Faraday\'s law</b>, one of Maxwell\'s equations: <b>∇×E = −∂B/∂t</b>. What does it say?', ['A still magnet next to a coil drives a steady current', 'A changing magnetic field makes a circling electric field', 'Magnetic field lines start and end on magnetic charges', 'An electric field always points straight away from a charge'], 2,
        'A magnetic field that changes in time makes an electric field that circles round it. In a generator the magnet or the coil turns, so the flux keeps changing and this circling electric field pushes a current round the coil. A still magnet next to a still coil gives no current.', r3),
      pic('Hydrogen levels', 'Solving <b>Schrödinger\'s equation</b> for the hydrogen atom gives only certain energies: <b>Eₙ = −13.6/n² eV</b>. Set the energy of the level <b>n = 2</b>.', -3.4, [-14, 0, 0.1, 'energy E₂ (eV)'],
        'E₂ = −13.6 ÷ 2² = −13.6 ÷ 4 = −3.4 eV. The minus sign means the electron is bound: it needs 3.4 eV to escape from n = 2, compared with 13.6 eV from n = 1.', r4),
      pic('Red line of hydrogen', 'In hydrogen an electron drops from level <b>n = 3</b> to level <b>n = 2</b> and gives out one photon. Using <b>Eₙ = −13.6/n² eV</b>, set the photon\'s energy to 0.01 eV.', 1.89, [0, 5, 0.01, 'photon energy (eV)'],
        'E₃ = −13.6 ÷ 9 ≈ −1.51 eV and E₂ = −13.6 ÷ 4 = −3.40 eV, so the photon carries −1.51 − (−3.40) = 1.89 eV. Its wavelength is λ = 1240 ÷ 1.89 ≈ 656 nm: the red line in the hydrogen spectrum.', r5),
      pic('Black hole size', 'Einstein\'s field equations say that a mass M squeezed inside the <b>Schwarzschild radius r = 2GM/c²</b> traps even light: a black hole. For the Sun, <b>M = 2 × 10³⁰ kg</b>. Use <b>G = 6.67 × 10⁻¹¹</b> N·m²/kg² and <b>c = 3 × 10⁸ m/s</b>. Set r in km, to 0.1 km.', 3, [0, 10, 0.1, 'radius (km)'],
        'r = 2GM/c² = 2 × 6.67 × 10⁻¹¹ × 2 × 10³⁰ ÷ (3 × 10⁸)² = 2.668 × 10²⁰ ÷ (9 × 10¹⁶) ≈ 2960 m ≈ 3.0 km. The real Sun has a radius of about 7 × 10⁵ km, so it is far from being a black hole.', r6),
      chp('Dirac\'s surprise', '<b>Dirac\'s equation</b> (1928) joined quantum mechanics with special relativity for the electron. It also had solutions with <b>negative energy</b>. What did Dirac predict from them, a particle found in cosmic rays in 1932?', ['The proton: a heavier electron', 'The neutron: an electron with no charge', 'The photon: a particle of light', 'The positron: same mass, opposite charge'], 4,
        'Dirac predicted antimatter: an anti-electron with the same mass as the electron but a charge of +e. Anderson found this positron in cloud-chamber tracks in 1932. An electron and a positron that meet annihilate into photons with a total energy of 2mc².', r7),
      chp('Two spin states', 'Dirac\'s equation also explains the electron\'s <b>spin ½</b>: measured along any axis, its spin is only ever <b>up</b> or <b>down</b>. No two electrons in an atom can be in exactly the same state (Pauli). How many electrons can share one orbital?', ['2: one spin up, one spin down', '1: electrons never share', '4: two up and two down', '8: a full shell'], 1,
        'An orbital fixes the electron\'s other quantum numbers (n, l, m), so only the spin can differ: one up and one down, 2 electrons. That is why the shells hold 2, 8, 18 … electrons and why the periodic table has its shape.', r8) ]);
})();
