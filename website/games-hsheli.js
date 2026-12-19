/* ================= HIGH SCHOOL · Real world · Helicopter rotor (syllabus topic H97) =================
   A generic light civil helicopter (bubble cabin, skids, tail boom, fin and tail rotor; no markings or text), seen from the
   side and from above. The main rotor turns slowly with a soft motion blur (no strobe), downwash streams down to the
   helipad and spreads out, the tail rotor turns, and the helicopter bobs gently in the hover. Civil helicopters only.
   Eight rounds: rotor thrust T = ṁΔv, blades as rotating wings (choice), hover T = mg, climb a = (T − mg) ÷ m,
   the forward part of a tilted thrust T sin θ, why a tail rotor (choice), the tail-rotor force F = τ ÷ r and the
   rotor power P = τω. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Aviation · Helicopter Rotor';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, BODY = '#f5f6fa', EDGE = '#5d6475', BAND = '#e0702c', GLASS = '#2f4a78', BLADE = '#3f4456';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 4) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 3) return; const h = Math.min(16, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.42), y1 - h * Math.sin(a - 0.42)); ctx.lineTo(x1 - h * Math.cos(a + 0.42), y1 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  const dash = (ctx, x0, y0, x1, y1, col = ORG, lw = 2) => { ctx.setLineDash([6, 5]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const bob = (k = 1) => 3 * Math.sin(now() * 1.1 * k);

  /* ---- sky panel; clouds drift by (vx, vy) px/s: right when flying left, down when climbing ---- */
  const CLOUDS = [[0.1, 0.12, 1], [0.45, 0.06, 0.8], [0.72, 0.22, 1.1], [0.3, 0.42, 0.7], [0.88, 0.5, 0.9]];
  const sky = (ctx, x0 = 20, y0 = 112, w = 660, h = 394, vx = 6, vy = 0) => { const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#cfe3fb'); g.addColorStop(1, '#eef5fe');
    ctx.save(); U.rr(ctx, x0, y0, w, h, 16); ctx.fillStyle = g; ctx.fill(); ctx.clip(); const t = now(), W = w + 160, Hh = h + 120;
    CLOUDS.forEach(([fx, fy, s]) => { const x = x0 - 80 + (((fx * W + t * vx * s) % W) + W) % W, y = y0 - 60 + (((fy * Hh + t * vy * s) % Hh) + Hh) % Hh; ctx.fillStyle = 'rgba(255,255,255,.85)';
      [[0, 0, 22], [22, -8, 18], [40, 2, 16], [-20, 4, 14]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); });
    ctx.restore(); };
  // a concrete helipad with a painted circle and H (drawn with lines, no text) on grass
  const pad = (ctx, cx, gy, x0 = 20, w = 660) => { ctx.save(); U.rr(ctx, x0, 112, w, 394, 16); ctx.clip();
    ctx.fillStyle = '#9cc98a'; ctx.fillRect(x0, gy, w, 506 - gy); ctx.fillStyle = '#b9bec9'; ctx.beginPath(); ctx.ellipse(cx, gy + 14, 170, 18, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#f7f7f2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, gy + 14, 120, 12, 0, 0, TAU); ctx.stroke();
    line(ctx, cx - 26, gy + 8, cx - 30, gy + 20, '#f7f7f2', 4); line(ctx, cx + 30, gy + 8, cx + 26, gy + 20, '#f7f7f2', 4); line(ctx, cx - 28, gy + 14, cx + 28, gy + 14, '#f7f7f2', 4); ctx.restore(); };

  /* ---- downwash: seeded streaks leaving the rotor downward; with a ground they spread out sideways along it ---- */
  const WASH = Array.from({ length: 46 }, (_, i) => [((i * 0.7548777 + 0.31) % 1) * 2 - 1, (i * 0.5698403 + 0.17) % 1]);
  const downwash = (ctx, cx, top, half, ground, o = {}) => { const t = now(), sp = o.speed || 0.55, lean = o.lean || 0;
    ctx.save(); U.rr(ctx, o.x0 || 20, 112, o.w || 660, 394, 16); ctx.clip();
    WASH.forEach(([u, ph]) => { const p = (t * sp + ph) % 1, depth = (ground || top + 240) - top; let x, y, dx = 0, dy = 1;
      const s = ground ? p * 1.35 : p;
      if (s < 1) { y = top + s * depth; x = cx + u * half * (0.92 + 0.08 * s) + lean * s * depth; }
      else { const q = s - 1, dir = u < 0 ? -1 : 1; y = ground - 4 - q * 10; x = cx + u * half + lean * depth + dir * q * 420; dx = dir; dy = -0.15; }
      const a = (ground ? (s < 1 ? 0.6 : 0.6 * (1 - (s - 1) / 0.35)) : 0.6 * (1 - 0.8 * p)); if (a <= 0.02) return;
      const n = Math.hypot(dx + lean, dy), ux = (dx + (s < 1 ? lean : 0)) / n, uy = dy / n;
      ctx.globalAlpha = a; line(ctx, x - ux * 14, y - uy * 14, x, y, '#5b86c4', 3); });
    ctx.globalAlpha = 1; ctx.restore(); };

  /* ---- blades with a soft motion blur: fading copies trail behind each blade (no strobing, slow turn) ---- */
  // side view: a blade at angle φ shows its tip at (R cos φ, e sin φ) from the hub
  const rotorSide = (ctx, R, e, ang, n = 4) => { ctx.fillStyle = 'rgba(70,80,100,.10)'; ctx.beginPath(); ctx.ellipse(0, 0, R, e, 0, 0, TAU); ctx.fill();
    for (let k = 0; k < n; k++) for (let j = 5; j >= 0; j--) { const f = ang + k * TAU / n - j * 0.1;
      ctx.globalAlpha = j ? 0.09 * (6 - j) / 5 : 1; line(ctx, 0, 0, R * Math.cos(f), e * Math.sin(f), BLADE, j ? 5 : 4); }
    ctx.globalAlpha = 1; dot(ctx, 0, 0, '#2f3445', 6); };
  // top view (or the tail rotor's disc seen side-on): a full disc; dir = +1 clockwise on screen, −1 anticlockwise
  const rotorDisc = (ctx, R, ang, n, dir, lw = 5) => { ctx.fillStyle = 'rgba(70,80,100,.10)'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    for (let k = 0; k < n; k++) for (let j = 5; j >= 0; j--) { const f = dir * ang + k * TAU / n - dir * j * 0.1;
      ctx.globalAlpha = j ? 0.09 * (6 - j) / 5 : 1; line(ctx, 0, 0, R * Math.cos(f), R * Math.sin(f), BLADE, lw); }
    ctx.globalAlpha = 1; dot(ctx, 0, 0, '#2f3445', Math.max(3, R * 0.06)); };

  /* ---- the helicopter, side view, nose to the left; (x, y) is its centre of gravity, tilt > 0 tips the nose down ---- */
  const HUB = 52;
  const heli = (ctx, x, y, s = 1, tilt = 0, o = {}) => { const t = now();
    ctx.save(); ctx.translate(x, y); ctx.rotate(-tilt); ctx.scale(s, s); ctx.lineJoin = 'round';
    // tail boom, stabiliser and fin
    ctx.fillStyle = '#e9ecf3'; ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(34, -24); ctx.lineTo(192, -16); ctx.lineTo(192, -7); ctx.lineTo(34, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d7dbe5'; ctx.fillRect(148, -12, 24, 5);
    ctx.fillStyle = BAND; ctx.beginPath(); ctx.moveTo(176, -15); ctx.lineTo(194, -54); ctx.lineTo(206, -54); ctx.lineTo(202, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // tail rotor (its disc faces us in this view)
    ctx.save(); ctx.translate(200, -30); rotorDisc(ctx, 21, t * 2.4, 2, 1, 3.5); ctx.restore();
    // skids
    [[-42, -48], [22, 28]].forEach(([a, b]) => line(ctx, a, 26, b, 46, EDGE, 3.5));
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-96, 38); ctx.quadraticCurveTo(-90, 47, -76, 47); ctx.lineTo(52, 47); ctx.stroke();
    // cabin with an orange band
    const cab = () => { ctx.beginPath(); ctx.moveTo(-80, 6); ctx.quadraticCurveTo(-80, -30, -40, -34); ctx.lineTo(18, -34); ctx.quadraticCurveTo(40, -32, 44, -12);
      ctx.lineTo(44, 14); ctx.quadraticCurveTo(40, 28, 18, 28); ctx.lineTo(-48, 28); ctx.quadraticCurveTo(-78, 26, -80, 6); ctx.closePath(); };
    cab(); ctx.fillStyle = BODY; ctx.fill(); ctx.save(); cab(); ctx.clip(); ctx.fillStyle = BAND; ctx.fillRect(-82, 9, 130, 8); ctx.restore(); cab(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.moveTo(-75, 2); ctx.quadraticCurveTo(-74, -26, -42, -30); ctx.lineTo(-30, -30); ctx.lineTo(-36, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7ea0d6'; U.rr(ctx, -28, -27, 30, 24, 5); ctx.fill(); line(ctx, 10, -26, 10, 22, '#c9cfdc', 2);
    // engine cowling and the mast up to the hub
    ctx.fillStyle = '#dfe3ec'; U.rr(ctx, -30, -45, 56, 13, 6); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#9aa1b2'; ctx.fillRect(22, -42, 8, 6);
    if (o.flow) { ctx.strokeStyle = 'rgba(224,112,44,.9)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 24; ctx.beginPath(); ctx.moveTo(22, -38); ctx.lineTo(4, -38); ctx.lineTo(0, -HUB + 4); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    line(ctx, 0, -44, 0, -HUB, '#4a4f63', 5);
    ctx.save(); ctx.translate(0, -HUB); rotorSide(ctx, 150, 7, t * 1.3); ctx.restore();
    ctx.restore(); };
  // where the hub is on screen for a helicopter drawn at (x, y), scale s, tilt
  const hubAt = (x, y, s, tilt = 0) => [x - HUB * s * Math.sin(tilt), y - HUB * s * Math.cos(tilt)];

  /* ---- the helicopter from above, nose to the left; main rotor turns anticlockwise on screen (seen from above) ---- */
  const TAIL = 200;
  const heliTop = (ctx, x, y, s = 1) => { const t = now();
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.fillStyle = '#e9ecf3'; ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, -8); ctx.lineTo(TAIL, -4); ctx.lineTo(TAIL, 4); ctx.lineTo(30, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d7dbe5'; ctx.fillRect(150, -20, 8, 40); ctx.strokeRect(150, -20, 8, 40);
    line(ctx, -60, -26, 40, -26, '#3f4456', 4); line(ctx, -60, 26, 40, 26, '#3f4456', 4);
    ctx.fillStyle = BODY; ctx.beginPath(); ctx.ellipse(-14, 0, 62, 24, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.ellipse(-50, 0, 22, 17, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.fill(); ctx.fillStyle = BAND; ctx.fillRect(TAIL - 14, -5, 14, 10);
    // tail rotor on the right-hand side of the boom: seen edge-on from above, its blades sweep to and fro along the boom
    const hl = 4 + 16 * Math.abs(Math.cos(t * 2.4)); ctx.fillStyle = 'rgba(70,80,100,.14)'; ctx.fillRect(TAIL - 20, 7, 40, 6); line(ctx, TAIL - hl, 10, TAIL + hl, 10, BLADE, 4); dot(ctx, TAIL, 10, '#2f3445', 3.5);
    ctx.save(); rotorDisc(ctx, 150, t * 1.3, 4, -1, 6); ctx.restore();
    ctx.restore(); };
  // a curved arrow around (cx, cy) from angle a0 to a1 (canvas angles)
  const arc = (ctx, cx, cy, r, a0, a1, col, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, a1 < a0); ctx.stroke();
    const d = a1 < a0 ? -1 : 1, ex = cx + r * Math.cos(a1), ey = cy + r * Math.sin(a1); arrow(ctx, ex - d * 6 * -Math.sin(a1), ey - d * 6 * Math.cos(a1), ex + d * 4 * -Math.sin(a1), ey + d * 4 * Math.cos(a1), col, lw); };
  // a dial gauge for slider values (scale ticks only, the needle follows the slider)
  const gauge = (ctx, v, max, unit, gx = 810, gy = 410, R = 64) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    const A = n => Math.PI * 0.75 + n / max * Math.PI * 1.5;
    for (let k = 0; k <= 4; k++) { const n = max * k / 4, q = A(n); line(ctx, gx + (R - 10) * Math.cos(q), gy + (R - 10) * Math.sin(q), gx + R * Math.cos(q), gy + R * Math.sin(q), EDGE, 2);
      txt(ctx, String(n), gx + (R - 25) * Math.cos(q), gy + (R - 25) * Math.sin(q) + 5, SOFT, 12, 'center'); }
    const q = A(clamp(v, 0, max)); line(ctx, gx, gy, gx + (R - 14) * Math.cos(q), gy + (R - 14) * Math.sin(q), VIO, 4); dot(ctx, gx, gy, VIO, 5); txt(ctx, unit, gx, gy + 36, SOFT, 14, 'center'); };

  /* ---- choice round: picture on the left, four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const wrap = (ctx, s, maxW) => { const rows = []; let cur = ''; s.split(' ').forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); return rows; };
  const fit = (ctx, s, maxW) => { ctx.save(); let out = null;
    for (let z = 20; z >= 17 && !out; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) out = { z, rows:[s] }; }
    for (let z = 18; z >= 10 && !out; z--) { ctx.font = FONT(z); const r = wrap(ctx, s, maxW); if (r.length <= 2 && r.every(x => ctx.measureText(x).width <= maxW)) out = { z, rows:r }; }
    if (!out) { ctx.font = FONT(10); out = { z:10, rows:wrap(ctx, s, maxW).slice(0, 2) }; } ctx.restore(); return out; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fit(ctx, T(o), 340), lh = f.z + 5, b0 = y + 37 - (f.rows.length - 1) * lh / 2 + f.z * 0.35;
      txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); f.rows.forEach((s, j) => txt(ctx, s, 574, b0 + j * lh, col, f.z)); }); };
    return r; };

  /* ---- a blade's cross-section (a small cambered wing) for the rotating-wing round ---- */
  const FOIL = (() => { const up = [], lo = [], N = 28;
    for (let i = 0; i <= N; i++) { const b = i / N * Math.PI, xc = (1 - Math.cos(b)) / 2;
      const yt = 0.6 * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1015 * xc ** 4);
      const yc = xc < 0.4 ? 0.04 / 0.16 * (0.8 * xc - xc * xc) : 0.04 / 0.36 * (0.2 + 0.8 * xc - xc * xc); up.push([xc, -(yc + yt)]); lo.push([xc, -(yc - yt)]); }
    return up.concat(lo.reverse()); })();
  const bladeFoil = (ctx, x, y, c, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath();
    FOIL.forEach(([u, v], i) => i ? ctx.lineTo(u * c, v * c) : ctx.moveTo(u * c, v * c)); ctx.closePath();
    ctx.fillStyle = '#8d96ab'; ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
  // air meeting the blade: lines bend round it and leave turned a little downward; every line moves at the same calm speed
  const OFF = [-60, -38, -18, 18, 38, 60];
  const airLines = (ctx, cx, cy, c, x0, x1) => { const t = now();
    OFF.forEach(d => { ctx.strokeStyle = '#6f95c9'; ctx.lineWidth = 2; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 50; ctx.beginPath();
      for (let x = x0; x <= x1; x += 8) { const u = (x - cx) / c, g = Math.exp(-((u / 0.45) ** 2)), k = 1 / (1 + Math.abs(d) / 50);
        const y = cy + d + (d < 0 ? -14 : -6) * g * k + 16 * k * Math.max(0, Math.tanh((u - 0.1) / 0.5)); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke(); }); ctx.setLineDash([]); ctx.lineDashOffset = 0; };

  /* ---------------- round pictures ---------------- */
  // R1: the trainer hovering over the pad; downwash streams down and spreads; the thrust arrow grows with the slider
  const r1 = (ctx, v) => { sky(ctx); const gy = 456; pad(ctx, 330, gy); const x = 330, y = 330 + bob(), s = 0.95, [hx, hy] = hubAt(x, y, s);
    downwash(ctx, hx, hy + 8, 128, gy); heli(ctx, x, y, s);
    const L = clamp(v, 0, 20) * 6.5; if (L > 3) { arrow(ctx, hx, hy - 6, hx, hy - 6 - L, GRN, 5); txt(ctx, 'T', hx + 14, hy - L + 8, GRN, 20); }
    data(ctx, ['ṁ = 300 kg/s', 'Δv = 20 m/s']); };
  // R2 (choice): the helicopter hovering above, a blade's cross-section below with the air flowing round it (neutral, equal speeds)
  const r2 = ctx => { sky(ctx, 20, 112, 480, 394); const x = 250, y = 196 + bob(), s = 0.62, [hx, hy] = hubAt(x, y, s);
    downwash(ctx, hx, hy + 6, 90, 0, { x0:20, w:480 }); heli(ctx, x, y, s);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, 40, 314, 440, 176, 14); ctx.fill();
    const c = 190, a = 6 * DEG + 0.6 * DEG * Math.sin(now() * 0.8), cx = 260, cy = 402; airLines(ctx, cx, cy, c, 52, 468); bladeFoil(ctx, cx - c / 2, cy - 4, c, a); };
  // R3: the four-seater in a steady hover; weight arrow from the centre of gravity; the thrust gauge follows the slider
  const r3 = (ctx, v) => { sky(ctx); const gy = 456; pad(ctx, 320, gy); const x = 320, y = 310 + bob(), s = 1, [hx, hy] = hubAt(x, y, s);
    downwash(ctx, hx, hy + 8, 135, gy); heli(ctx, x, y, s);
    arrow(ctx, x - 20, y + 4, x - 20, y + 96, RED, 5); txt(ctx, 'W', x - 6, y + 92, RED, 20);
    data(ctx, ['m = 1200 kg', 'g = 10 m/s²']); gauge(ctx, v, 30, 'kN'); txt(ctx, 'T', 810, 336, GRN, 20, 'center'); };
  // R4: climbing (clouds slide down past it); fixed T and W arrows to scale; the acceleration arrow follows the slider
  const r4 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 0, 22); const x = 300, y = 330 + bob(), s = 0.95, [hx, hy] = hubAt(x, y, s);
    downwash(ctx, hx, hy + 8, 128, 0); heli(ctx, x, y, s);
    arrow(ctx, hx, hy - 6, hx, hy - 6 - 15 * 7.5, GRN, 5); txt(ctx, 'T', hx + 14, hy - 100, GRN, 20);
    arrow(ctx, x - 20, y + 4, x - 20, y + 4 + 12 * 7.5, RED, 5); txt(ctx, 'W', x - 6, y + 90, RED, 20);
    const L = clamp(v, 0, 10) * 18; if (L > 3) { arrow(ctx, 560, 420, 560, 420 - L, ORG, 5); txt(ctx, 'a', 576, 420 - L + 14, ORG, 20); }
    data(ctx, ['m = 1200 kg', 'T = 15 kN', 'g = 10 m/s²']); };
  // R5: the air ambulance tilted 10° nose down, flying left (clouds drift right); the forward-force arrow in the inset follows the slider
  const r5 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 34, 0); const tilt = 10 * DEG, x = 340, y = 320 + bob(), s = 0.95, [hx, hy] = hubAt(x, y, s, tilt);
    downwash(ctx, hx, hy + 8, 128, 0, { lean:0.16 }); heli(ctx, x, y, s, tilt);
    const L = 20 * 6; dash(ctx, hx, hy - 6, hx, hy - 6 - L, '#8a8fa8', 2);
    arrow(ctx, hx - 6 * Math.sin(tilt), hy - 6 * Math.cos(tilt), hx - (L + 6) * Math.sin(tilt), hy - (L + 6) * Math.cos(tilt), GRN, 5); txt(ctx, 'T', hx - L * Math.sin(tilt) - 26, hy - L + 10, GRN, 20);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(hx, hy - 6, 70, -Math.PI / 2 - tilt, -Math.PI / 2); ctx.stroke(); txt(ctx, 'θ', hx + 6, hy - 84, ORG, 18);
    data(ctx, ['T = 20 kN', 'θ = 10°', 'sin 10° ≈ 0.17', 'cos 10° ≈ 0.98']);
    ctx.fillStyle = '#fff'; U.rr(ctx, 700, 360, 220, 110, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    const F = clamp(v, 0, 10) * 19; if (F > 3) arrow(ctx, 905, 425, 905 - F, 425, BLU, 5); dot(ctx, 905, 425, BLU, 5); txt(ctx, 'T_x', 905, 398, BLU, 18, 'right'); };
  // R6 (choice): the single-rotor helicopter from above with its tail rotor, and a twin-rotor helicopter whose rotors turn opposite ways
  const r6 = ctx => { sky(ctx, 20, 112, 480, 394, 0, 0); heliTop(ctx, 190, 252, 0.74);
    const t = now(), x = 262, y = 446; ctx.fillStyle = BODY; ctx.strokeStyle = EDGE; ctx.lineWidth = 2; U.rr(ctx, x - 100, y - 14, 200, 28, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.ellipse(x - 92, y, 10, 10, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
    [[-1, x - 82], [1, x + 82]].forEach(([d, cx]) => { ctx.save(); ctx.translate(cx, y); rotorDisc(ctx, 52, t * 1.3, 3, d, 4); ctx.restore(); }); };
  // R7: from above; the body's turning effect (curved red arrow) about the mast, the 6 m arm, and the tail-rotor force set by the slider
  const r7 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 0, 0); const x = 220, y = 300, s = 1; heliTop(ctx, x, y, s);
    arc(ctx, x, y, 46, -Math.PI * 0.85, -Math.PI * 0.15, RED, 3.5); U.text(ctx, 'τ', x, y - 58, { size:20, color:RED, align:'center', bg:'rgba(255,255,255,.85)' });
    const tx = x + TAIL * s, ty = y + 10; line(ctx, x, y + 170, x, y + 186, '#9aa0b5', 1.5); line(ctx, tx, y + 170, tx, y + 186, '#9aa0b5', 1.5); dash(ctx, x, y + 178, tx, y + 178, VIO, 2.5);
    txt(ctx, 'r = 6 m', (x + tx) / 2, y + 170, VIO, 18, 'center');
    const L = clamp(v, 0, 1500) * 0.12; if (L > 3) { arrow(ctx, tx, ty - 6, tx, ty - 6 - L, BLU, 5); txt(ctx, 'F', tx + 14, ty - L + 8, BLU, 20); }
    data(ctx, ['τ = 3000 N·m', 'r = 6 m']); };
  // R8: the trainer on the pad, rotor turning; power flows from the engine up the mast (fixed pace); the power gauge follows the slider
  const r8 = (ctx, v) => { sky(ctx); const gy = 440; pad(ctx, 320, gy); const x = 320, y = gy - 47, s = 1, [hx, hy] = hubAt(x, y, s);
    heli(ctx, x, y, s, 0, { flow:true });
    ctx.save(); ctx.translate(hx, hy); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 54, 12, 0, 0.2, Math.PI - 0.2); ctx.stroke();
    arrow(ctx, -50, 5, -54, -1, ORG, 3); ctx.restore(); txt(ctx, 'ω', hx + 58, hy + 22, ORG, 20);
    data(ctx, ['τ = 3000 N·m', 'ω = 30 rad/s']); gauge(ctx, v, 200, 'kW'); txt(ctx, 'P', 810, 336, VIO, 20, 'center'); };

  /* ================= H97 · Helicopter rotor ================= */
  G('w-transport')('H97', 'hsheli', '🚁', 'Helicopter Rotor', 'Rotor Flight: T = ṁΔv, T − mg = ma, F = τ ÷ r, P = τω',
    'A helicopter\'s main rotor is a set of <b>rotating wings</b>: each blade is curved and tilted, so the air above it is at <b>lower pressure</b> than the air below, and the rotor throws air downward. By Newton\'s third law the air pushes the rotor up with a thrust <b>T = ṁΔv</b> (mass of air per second × the speed given to it). In a steady <b>hover</b> the thrust equals the weight, <b>T = mg</b>; extra thrust makes it climb with <b>a = (T − mg) ÷ m</b>. To fly forward the pilot <b>tilts</b> the rotor: the thrust splits into a forward part <b>T sin θ</b> and an upward part <b>T cos θ</b>. The engine twists the rotor, so the rotor twists the body the other way; a <b>tail rotor</b> pushes sideways on a long arm to cancel it (<b>F × r = τ</b>), or two rotors turn in opposite directions. The engine\'s power is <b>P = τω</b>.',
    'T = ṁΔv      hover: T = mg      a = (T − mg) ÷ m      T_x = T sin θ,  T_y = T cos θ      tail rotor: F × r = τ      P = τω',
    'Thrust is the mass of air per second times the speed it is given. In a hover thrust equals weight; only the extra thrust accelerates the helicopter. Split a tilted thrust with sin θ (forward) and cos θ (up). Torque is force × arm, and power is torque × ω.',
    'Sit on a swivel chair with your feet off the floor and swing a heavy bag round in circles above your head: the chair slowly turns the other way. That is what a helicopter body would do without its tail rotor.',
    [ pic('Push the air down', 'A small two-seat trainer helicopter hovers. Its rotor takes <b>300 kg</b> of still air every second and pushes it down at <b>20 m/s</b>. The air pushes back up with the thrust <b>T = ṁΔv</b>. Set the thrust, in kN.', 6, [0, 20, 0.5, 'thrust (kN)'],
        'T = ṁΔv = 300 × 20 = 6000 N = 6 kN. By Newton\'s third law the rotor pushes the air down and the air pushes the rotor up just as hard.', r1),
      chp('Rotating wings', 'Each rotor blade has the cross-section of a small wing and meets the air at a slight angle as it whirls round. Why does a spinning blade feel an <b>upward</b> force?', ['It flings air outward, which pulls it up', 'Lower pressure above it, higher below', 'Higher pressure above presses it up', 'Spinning cancels the pull of gravity'], 2,
        'Each blade is a rotating wing: its curved, tilted shape turns the air downward, the air flows faster over the top, and the pressure above the blade is lower than below. That pressure difference over the blade area is the lift, the reaction to the downward push on the air.', r2),
      pic('Hover', 'A four-seat helicopter of mass <b>1200 kg</b> hovers still above a helipad (g = 10 m/s²). Set the rotor thrust it needs, in kN.', 12, [0, 30, 0.5, 'thrust (kN)'],
        'Hovering means no acceleration, so the thrust balances the weight: T = mg = 1200 × 10 = 12 000 N = 12 kN.', r3),
      pic('Climb', 'The same <b>1200 kg</b> helicopter raises its rotor thrust to <b>15 kN</b> (g = 10 m/s²). Set its upward acceleration <b>a = (T − mg) ÷ m</b>, in m/s².', 2.5, [0, 10, 0.5, 'acceleration (m/s²)'],
        'Weight mg = 1200 × 10 = 12 000 N, so the net upward force is 15 000 − 12 000 = 3000 N and a = 3000 ÷ 1200 = 2.5 m/s². Using the whole 15 kN would wrongly give 12.5 m/s².', r4),
      pic('Tilt to go forward', 'To fly forward, an air-ambulance helicopter tilts its rotor <b>10°</b> forward. The thrust is <b>20 kN</b>, with <b>sin 10° ≈ 0.17</b> and <b>cos 10° ≈ 0.98</b>. Set the forward part of the thrust <b>T_x = T sin θ</b>, in kN.', 3.4, [0, 10, 0.1, 'forward force T_x (kN)'],
        'T_x = T sin θ = 20 × 0.17 = 3.4 kN pushes it forward. The upward part is T_y = T cos θ = 20 × 0.98 = 19.6 kN, a little less than the full 20 kN, so the pilot adds some thrust to hold the height.', r5),
      chp('Why a tail rotor?', 'The engine turns the main rotor one way. Why does a helicopter with one main rotor need a <b>tail rotor</b>, while others use <b>two main rotors</b> turning in opposite directions?', ['To push the helicopter forward', 'To give extra lift at the tail', 'To cancel the torque that turns the body', 'To tip the nose up and down'], 3,
        'The engine twists the rotor one way, so by Newton\'s third law the rotor twists the body the other way. The tail rotor\'s sideways push on its long arm makes an equal and opposite torque; two rotors turning in opposite directions cancel each other\'s torque instead.', r6),
      pic('Tail-rotor push', 'The main rotor twists the trainer\'s body with a torque of <b>3000 N·m</b>. Its tail rotor is <b>6 m</b> from the main rotor shaft. Set the sideways force the tail rotor must make, <b>F = τ ÷ r</b>, in N.', 500, [0, 1500, 10, 'tail-rotor force (N)'],
        'For balance F × r = τ, so F = 3000 ÷ 6 = 500 N. A longer tail boom would need an even smaller force.', r7),
      pic('Rotor power', 'The trainer\'s engine turns the main rotor with a torque of <b>3000 N·m</b> at <b>ω = 30 rad/s</b>. Set the power it delivers, <b>P = τω</b>, in kW.', 90, [0, 200, 1, 'power (kW)'],
        'P = τω = 3000 × 30 = 90 000 W = 90 kW, about the power of a small car engine.', r8) ]);
})();
