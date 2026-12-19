/* ================= HIGH SCHOOL · Real world · The washing machine (syllabus topic H73) =================
   A front-loading washing machine cut open: tap and inlet valve, detergent drawer, drum with holes inside the outer tub,
   heater under the tub, motor and belt, drain pump and hose, shock absorbers and door lock, with a strip of the five
   programme stages (fill, wash, rinse, spin, drain) and the current stage animated.
   Six rounds: heater energy Q = mcΔT, heating time t = Q ÷ P, spin acceleration a = ω²r in g, why water leaves the
   clothes in the spin, drain-pump flow rate, and why an unbalanced load shakes the machine. Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Home Machines · The Washing Machine';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', WATER = 'rgba(96,160,226,.55)', PIPE = '#6d8fbf';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const flow = (ctx, pts, col, lw, speed) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const pipe = (ctx, pts, col = PIPE, lw = 8) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // a part label with a thin leader line; side 'r' puts the text right of (lx, ly), 'l' left of it
  // long labels (in any language) wrap onto a second line so they stay inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 100) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', rows.length > 1 || r.length < 14 ? 14 : 13, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the machine, cut open, seen from the front ----
     cabinet x 110…390, y 115…455; tub centre (250, 265), tub radius 118, drum radius 96.
     stage: 0 fill, 1 wash, 2 rinse, 3 spin, 4 drain.  o.heat 0…1 (heater glow), o.pump 0…1 (pump speed),
     o.lump: all clothes bunched on one side (the tub then shakes), o.spin: drum speed on screen (rad/s). */
  const CX = 250, CY = 265, RT = 118, RD = 96;
  const level = (stage, t) => stage === 0 ? 0.06 + 0.34 * Math.min(1, (t % 6) / 5) : stage === 3 ? 0.05 : stage === 4 ? 0.4 - 0.36 * Math.min(1, (t % 6) / 5) : 0.4;
  const machine = (ctx, stage, o = {}) => { const t = now();
    const spin = stage === 3, w = spin ? (o.spin || 9) : (stage === 1 || stage === 2) ? 0.9 : stage === 0 ? 0.3 : 0;
    const ang = spin ? t * w : (stage === 1 || stage === 2) ? 1.4 * Math.sin(t * 0.9) : t * w;
    // shaking: the tub (and, a little, the cabinet) moves in a circle with the bunched load
    const sh = o.lump && spin ? 4 : 0, sx = sh * Math.cos(ang), sy = sh * Math.sin(ang), cx = CX + sx, cy = CY + sy, bx = sx * 0.3, by = sy * 0.3;
    ctx.save(); ctx.translate(bx, by);
    // tap on the wall and the inlet hose
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(38, 116, 10, 34); pipe(ctx, [[48, 124], [66, 124]], STEEL, 8); circ(ctx, 60, 116, 6, RED);
    pipe(ctx, [[66, 128], [84, 136], [112, 131]], PIPE, 6);
    // cabinet with control strip
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 110, 115, 280, 340, 14); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, 110, 150, 390, 150, '#c3c8d6', 2); circ(ctx, 360, 133, 11, '#e2e6ef', DARK, 2); line(ctx, 360, 133, 360 + 8 * Math.cos(-1 + stage * 0.6), 133 + 8 * Math.sin(-1 + stage * 0.6), DARK, 2);
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 290, 125, 50, 16, 4); ctx.fill();
    // inlet valve and detergent drawer, pipe down into the tub
    ctx.fillStyle = DARK; U.rr(ctx, 114, 123, 20, 17, 3); ctx.fill(); line(ctx, 118, 131, 130, 131, '#c0c6d4', 2);
    pipe(ctx, [[134, 131], [146, 131]], PIPE, 5);
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 146, 121, 62, 23, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 7; k++) dot(ctx, 156 + k * 7, 136 - (k % 2) * 4, '#7fa7d9', 2.2);
    pipe(ctx, [[196, 144], [198, 168]], PIPE, 6);
    if (stage === 0) { flow(ctx, [[66, 128], [84, 136], [112, 131]], '#d6ecff', 3, 30); flow(ctx, [[196, 144], [198, 168]], '#d6ecff', 3, 30); }
    // shock absorbers (bottom) from the tub to the cabinet floor
    [[cx - 36, cy + RT - 3, 195, 452], [cx + 36, cy + RT - 3, 305, 452]].forEach(([x0, y0, x1, y1]) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      line(ctx, x0, y0, mx, my, '#8a8fa8', 4); line(ctx, mx + (x0 - x1) * 0.12, my + (y0 - y1) * 0.12, x1, y1, '#3f4456', 9); });
    // outer tub
    circ(ctx, cx, cy, RT, '#dfe3ec', '#8c93a6', 5);
    // water in the tub
    const f = level(stage, t), wy = cy + RT - f * 2 * RT;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, RT - 3, 0, TAU); ctx.clip(); ctx.fillStyle = WATER; ctx.beginPath(); ctx.moveTo(cx - RT, cy + RT);
    for (let x = cx - RT; x <= cx + RT; x += 8) ctx.lineTo(x, wy + 2.5 * Math.sin(x * 0.08 + t * 3)); ctx.lineTo(cx + RT, cy + RT); ctx.closePath(); ctx.fill();
    // the heater element in the gap under the drum
    const hc = o.heat || 0, r = Math.round(120 + 135 * hc), g = Math.round(120 - 30 * hc), b = Math.round(130 - 100 * hc);
    if (hc > 0.02) { ctx.fillStyle = 'rgba(255,120,40,' + (0.12 + 0.3 * hc).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(cx, cy + RT - 10, 52, 10 + 6 * hc, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgb(' + r + ',' + g + ',' + b + ')'; ctx.lineWidth = 3.5; ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const x = cx - 40 + k * 8, y = cy + RT - (k % 2 ? 6 : 13); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    // water thrown out of the holes during the spin: each drop leaves along the tangent
    if (spin) for (let k = 0; k < 24; k += 2) { const a0 = ang + k * TAU / 24, p = (t * 2.2 + k * 0.618) % 1, hx = cx + RD * Math.cos(a0), hy = cy + RD * Math.sin(a0);
      for (let j = 0; j < 3; j++) { const q = Math.max(0, p - j * 0.12), d = q * 68; dot(ctx, hx - Math.sin(a0) * d, hy + Math.cos(a0) * d, 'rgba(70,140,220,' + (0.85 - j * 0.25) + ')', 2.6 - j * 0.5); } }
    ctx.restore();
    // drum pulley and belt behind the drum, motor below right
    const mx = 355, my = 428;
    ctx.setLineDash([5, 5]); circ(ctx, cx, cy, 34, null, '#7d8496', 2);
    const dx = mx - cx, dy = my - cy, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    line(ctx, cx + nx * 34, cy + ny * 34, mx + nx * 9, my + ny * 9, '#3f4456', 2.5); line(ctx, cx - nx * 34, cy - ny * 34, mx - nx * 9, my - ny * 9, '#3f4456', 2.5); ctx.setLineDash([]);
    // drum with holes, lifters and clothes
    circ(ctx, cx, cy, RD, 'rgba(255,255,255,.25)', '#7d8496', 6);
    for (let k = 0; k < 24; k++) { const a = ang + k * TAU / 24; circ(ctx, cx + RD * Math.cos(a), cy + RD * Math.sin(a), 2.6, '#dfe3ec'); }
    for (let k = 0; k < 3; k++) { const a = ang + k * TAU / 3 + 0.5; ctx.save(); ctx.translate(cx + (RD - 9) * Math.cos(a), cy + (RD - 9) * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = '#a7adbd'; U.rr(ctx, -9, -6, 18, 12, 4); ctx.fill(); ctx.restore(); }
    const cloth = ['#e86a6a', '#5fa8e0', '#f2c14e', '#7dc27a', '#b98ee0'];
    cloth.forEach((c, i) => { let a, rr; if (o.lump) { a = ang + (i - 2) * 0.16; rr = RD - 18 - (i % 2) * 14; }
      else if (spin) { a = ang + i * TAU / 5; rr = RD - 15; } else { a = Math.PI / 2 + (i - 2) * 0.42 + 0.25 * Math.sin(t * 1.3 + i) + (stage ? 0.35 * Math.sin(ang) : 0); rr = RD - 22 - (i % 2) * 12; }
      ctx.save(); ctx.translate(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = c; U.rr(ctx, -12, -15, 24, 30, 10); ctx.fill(); ctx.restore(); });
    circ(ctx, cx, cy, 7, DARK);
    // door lock on the front edge
    ctx.fillStyle = DARK; U.rr(ctx, 372, 250, 12, 26, 3); ctx.fill(); line(ctx, 366, 263, 372, 263, DARK, 4);
    // motor with its small pulley
    ctx.fillStyle = '#7d8496'; U.rr(ctx, mx - 24, my - 16, 40, 32, 6); ctx.fill(); circ(ctx, mx, my, 11, '#c9cfdc', DARK, 2);
    const ma = t * (spin ? 14 : stage === 1 || stage === 2 ? 3 : 0); line(ctx, mx, my, mx + 9 * Math.cos(ma), my + 9 * Math.sin(ma), DARK, 2);
    // drain pump with its impeller, and the drain hose looping up and over
    const px = 152, py = 432, pw = o.pump != null ? o.pump : stage === 4 ? 0.6 : 0;
    pipe(ctx, [[cx - 20, cy + RT], [px + 6, py - 12]], '#8a8fa8', 7);
    circ(ctx, px, py, 15, '#c9cfdc', DARK, 2.5); for (let k = 0; k < 4; k++) { const a = t * 10 * pw + k * TAU / 4; line(ctx, px, py, px + 11 * Math.cos(a), py + 11 * Math.sin(a), DARK, 2.5); }
    const hose = [[px - 15, py], [100, py], [96, 420], [96, 205], [86, 190], [74, 205], [74, 240]];
    pipe(ctx, hose, PIPE, 8); if (stage === 4) flow(ctx, hose, '#d6ecff', 3, 20 + 60 * pw);
    ctx.restore();
    return { ang, cx: cx + bx, cy: cy + by }; };

  /* ---- the five programme stages along the bottom; the current one is lit and animated ---- */
  const STAGES = ['fill', 'wash', 'rinse', 'spin', 'drain'];
  const strip = (ctx, cur) => { const t = now();
    STAGES.forEach((s, i) => { const x = 20 + i * 96, y = 464, on = i === cur;
      ctx.fillStyle = on ? '#e6efff' : '#fff'; U.rr(ctx, x, y, 88, 48, 10); ctx.fill(); ctx.strokeStyle = on ? BLU : '#c3c8d6'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      const ix = x + 44, iy = y + 16, R = 11; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, R, 0, TAU); ctx.clip();
      const lv = i === 0 ? (on ? (t % 3) / 3 : 0.6) : i === 4 ? (on ? 1 - (t % 3) / 3 : 0.1) : i === 3 ? 0.15 : 0.5;
      ctx.fillStyle = '#9cc6f0'; ctx.fillRect(ix - R, iy + R - lv * 2 * R, 2 * R, lv * 2 * R); ctx.restore();
      circ(ctx, ix, iy, R, null, on ? BLU : '#9aa0b5', 2);
      const a = on ? t * (i === 3 ? 10 : i === 1 || i === 2 ? 1.5 : 0) : 0; line(ctx, ix, iy, ix + R * Math.cos(a), iy + R * Math.sin(a), on ? BLU : '#9aa0b5', 2);
      if (i < 4) txt(ctx, '→', x + 92, y + 30, '#9aa0b5', 13, 'center');
      const lab = T(s); ctx.save(); ctx.font = '800 13px Nunito, "Noto Sans", sans-serif'; const wd = ctx.measureText(lab).width; ctx.restore();
      txt(ctx, lab, ix, y + 42, on ? BLU : SOFT, wd > 80 ? Math.max(10, Math.floor(13 * 80 / wd)) : 13, 'center'); }); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // a simple thermometer: start and target marks
  const thermo = (ctx, x, y) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, y - 170, 18, 170, 9); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, x, y + 6, 15, RED, DARK, 2);
    const Y = c => y - 10 - c * 2.6; ctx.fillStyle = RED; ctx.fillRect(x - 4, Y(20), 8, y - Y(20)); [0, 20, 40, 60].forEach(c => { line(ctx, x + 9, Y(c), x + 17, Y(c), DARK, 2); txt(ctx, c + ' °C', x + 22, Y(c) + 5, SOFT, 14); });
    ctx.setLineDash([5, 4]); line(ctx, x - 22, Y(40), x + 9, Y(40), ORG, 2); ctx.setLineDash([]); arrow(ctx, x - 26, Y(20) - 4, x - 26, Y(40) + 6, ORG, 2.5); };

  /* ---- round pictures ---- */
  // R1: filling with 10 L; the heater glows more as more energy is set
  const r1 = (ctx, v) => { machine(ctx, 0, { heat:Math.min(1, v / 1600) }); strip(ctx, 0);
    const yl = CY + RT - 0.4 * 2 * RT; ctx.setLineDash([6, 5]); line(ctx, CX + 70, yl, 408, yl, '#5b8fd0', 2); ctx.setLineDash([]); txt(ctx, '10 L', 412, yl + 5, '#3d74b8', 16);
    tag(ctx, 'water in', 60, 120, 30, 175, 'r'); tag(ctx, 'detergent', 200, 132, 412, 168, 'r'); tag(ctx, 'heater', CX + 38, CY + RT - 9, 412, 400, 'r');
    data(ctx, ['m = 10 L = 10 kg', 'c = 4200 J/kg°C']); thermo(ctx, 820, 430); };
  // R2: 840 kJ from a 2 kW heater; the clock face shades the time set on the slider
  const r2 = (ctx, v) => { machine(ctx, 1, { heat:1 }); strip(ctx, 1); tag(ctx, 'heater', CX + 38, CY + RT - 9, 412, 400, 'r');
    data(ctx, ['Q = 840 kJ', 'P = 2 kW = 2000 W']);
    const x = 800, y = 350, R = 82; circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, v) / 60 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 60; k += 5) { const a = a0 + k / 60 * TAU; line(ctx, x + (R - (k % 15 ? 8 : 14)) * Math.cos(a), y + (R - (k % 15 ? 8 : 14)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 15, 30, 45].forEach(k => { const a = a0 + k / 60 * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'min', x, y + R + 24, SOFT, 15, 'center'); };
  // R3: the spin; close-up of a sock on the drum wall with the inward acceleration arrow set by the slider
  const r3 = (ctx, v) => { machine(ctx, 3); strip(ctx, 3);
    tag(ctx, 'drum', CX + 66, CY - 70, 412, 168, 'r'); tag(ctx, 'door lock', 384, 262, 412, 262, 'r'); tag(ctx, 'motor', 372, 420, 412, 412, 'r'); tag(ctx, 'belt', 305, 352, 412, 352, 'r');
    data(ctx, ['1200 rpm', 'r = 0.25 m', 'π ≈ 3.14', 'g = 10 m/s²']);
    const x = 800, y = 370, R = 80, a = now() * 2.5; circ(ctx, x, y, R, null, '#7d8496', 5); dot(ctx, x, y, DARK, 4);
    const sx = x + (R - 10) * Math.cos(a), sy = y + (R - 10) * Math.sin(a); ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); ctx.fillStyle = '#5fa8e0'; U.rr(ctx, -8, -12, 16, 24, 7); ctx.fill(); ctx.restore();
    const L = Math.min(1, Math.max(0, v) / 800) * (R - 16); if (L > 3) arrow(ctx, sx, sy, sx - L * Math.cos(a), sy - L * Math.sin(a), RED, 3.5);
    txt(ctx, 'a = ω²r', x, y + R + 30, RED, 17, 'center'); };
  // R4: the spin, with drops leaving the holes
  const r4 = ctx => { machine(ctx, 3, { spin:7 }); strip(ctx, 3);
    tag(ctx, 'holes', CX + RD * Math.cos(-0.9), CY + RD * Math.sin(-0.9), 412, 168, 'r'); tag(ctx, 'tub', CX + RT * Math.cos(0.25), CY + RT * Math.sin(0.25), 412, 320, 'r'); };
  // R5: draining; the pump turns faster and the hose flow thickens as the flow rate is raised
  const r5 = (ctx, v) => { const p = Math.min(1, Math.max(0, v) / 40); machine(ctx, 4, { pump:p }); strip(ctx, 4);
    tag(ctx, 'drain pump', 138, 440, 88, 440, 'l', 84); tag(ctx, 'hose', 74, 232, 30, 290, 'r');
    data(ctx, ['V = 30 L', 't = 1.5 min']);
    const x = 800, y = 370, R = 58, t = now(); circ(ctx, x, y, R, '#e8ebf3', DARK, 4);
    for (let k = 0; k < 6; k++) { const a = t * 12 * p + k * TAU / 6; line(ctx, x + 10 * Math.cos(a), y + 10 * Math.sin(a), x + (R - 8) * Math.cos(a), y + (R - 8) * Math.sin(a), DARK, 4); } circ(ctx, x, y, 10, DARK);
    pipe(ctx, [[x + R - 6, y - 30], [x + 120, y - 30]], PIPE, 6 + 16 * p); if (p > 0.01) flow(ctx, [[x + R - 6, y - 30], [x + 120, y - 30]], '#d6ecff', 2 + 4 * p, 15 + 80 * p);
    txt(ctx, T('drain pump'), x, y + R + 30, SOFT, 15, 'center'); };
  // R6: all the towels bunched on one side; the tub shakes and the shock absorbers work
  const r6 = ctx => { const m = machine(ctx, 3, { lump:true, spin:6 }); strip(ctx, 3);
    const a = m.ang, fx = m.cx + (RD - 30) * Math.cos(a), fy = m.cy + (RD - 30) * Math.sin(a); arrow(ctx, fx, fy, m.cx + 18 * Math.cos(a), m.cy + 18 * Math.sin(a), RED, 3);
    tag(ctx, 'towels', fx, fy, 412, 168, 'r'); tag(ctx, 'shock absorber', 300, 440, 412, 424, 'r'); };

  /* ================= H73 · The washing machine ================= */
  G('w-tech')('H73', 'hslaundry', '🧺', 'Laundry Lab', 'Inside a Washing Machine: Q = mcΔT, a = ω²r',
    'A washing machine is a small physics lab. To warm the water the heater must supply <b>Q = mcΔT</b>: 1 L of water has a mass of 1 kg and needs 4200 J for every °C it warms. The heating time is <b>t = Q ÷ P</b>. In the spin the drum turns very fast, and its wall must push the clothes inward with a centripetal acceleration <b>a = ω²r</b>, where ω = 2π × (turns per second). At a hole nothing pushes the water inward, so it <b>carries on in a straight line</b> and leaves the clothes. A load bunched on one side needs a large force that keeps changing direction, so the machine shakes unless <b>shock absorbers</b> and a slower spin tame it. The drain pump\'s <b>flow rate</b> is volume ÷ time.',
    'Q = mcΔT      t = Q ÷ P      ω = 2π × (rpm ÷ 60)      a = ω²r      a in g = a ÷ 10      flow rate = V ÷ t',
    'Change litres into kilograms (1 L = 1 kg) and rpm into turns per second (÷ 60) before using the formulas. Divide an acceleration by 10 to give it in g.',
    'Spin a salad spinner with wet lettuce, then lift the lid: the water is on the outer wall. Watch drops leave a spinning wet umbrella outdoors: they fly off along the edge, not straight out from the centre.',
    [ pic('Warm the water', 'The machine fills with <b>10 L</b> of water at <b>20 °C</b>, and the wash needs it at <b>40 °C</b>. Water has <b>c = 4200 J/kg°C</b>, and 1 L has a mass of 1 kg. Set the energy the heater must give, in kJ.', 840, [0, 2000, 20, 'energy (kJ)'],
        'Q = mcΔT = 10 × 4200 × (40 − 20) = 10 × 4200 × 20 = 840 000 J = 840 kJ. Using 40 °C instead of the rise of 20 °C would give double the answer.', r1),
      pic('Heating time', 'The heater must give <b>840 kJ</b> to the water, and its power is <b>2 kW</b> (2000 J every second). How long does the heating take, in minutes?', 7, [0, 20, 0.5, 'time (min)'],
        't = Q ÷ P = 840 000 ÷ 2000 = 420 s, and 420 ÷ 60 = 7 minutes (ignoring the heat lost to the drum and the air).', r2),
      pic('Spin g-force', 'In the spin the drum turns at <b>1200 rpm</b> and its radius is <b>0.25 m</b>. Find the acceleration <b>a = ω²r</b> of the clothes on the drum wall and give it in <b>g</b> (g = 10 m/s², π ≈ 3.14), to the nearest 5.', 395, [0, 800, 5, 'acceleration (g)'],
        '1200 rpm ÷ 60 = 20 turns per second, so ω = 2π × 20 ≈ 125.6 rad/s. a = ω²r ≈ 125.6² × 0.25 ≈ 15 775 × 0.25 ≈ 3944 m/s², and 3944 ÷ 10 ≈ 394 g: about 395 g to the nearest 5.', r3),
      chp('Out through the holes', 'In the spin the clothes are pressed against the drum wall and water flies out through the <b>holes</b>. Why does the water leave the clothes?', ['A centrifugal force throws it outward', 'Nothing pushes it in: it moves straight', 'The heater boils it off the clothes', 'The pump sucks it out of the clothes'], 2,
        'The wall pushes the clothes inward, giving them the centripetal force to go round. At a hole nothing pushes the water inward, so it carries on in a straight line along the tangent and leaves. There is no outward force, only a missing inward one.', r4),
      pic('Drain pump', 'After the wash the drain pump empties <b>30 L</b> of water from the tub in <b>1.5 minutes</b>. Set its flow rate in litres per minute.', 20, [0, 60, 1, 'flow rate (L/min)'],
        'Flow rate = volume ÷ time = 30 ÷ 1.5 = 20 L/min, about a third of a litre every second.', r5),
      chp('Unbalanced load', 'All the wet towels bunch up on <b>one side</b> of the drum before the spin. Why does the machine shake, and what keeps the shaking in check?', ['Weak motor; fit a stronger motor', 'Hot water; wash colder', 'Off-centre load; dampers, slower spin', 'Door not shut; the door lock'], 3,
        'The bunched towels go round off centre, so the drum must pull them inward with a large force that keeps turning with the drum, and the whole tub is shaken in a circle. Shock absorbers soak up the motion, and the machine slows the spin or tumbles the load to spread it out.', r6) ]);
})();
