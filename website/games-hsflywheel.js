/* ================= HIGH SCHOOL · Physics · Flywheel and springs (syllabus topic H116) =================
   A heavy flywheel on a stand with a crank pin near its top, held between two springs fixed to posts on the left and
   right. When it rocks, one spring stretches while the other is squeezed, and two small bars show the energy swapping
   between the wheel (½Iω²) and the springs (½kx²). Free-spinning wheels (solid disc or heavy rim) appear where the wheel
   is not on its springs. Display speeds are slowed and calm; rounds whose answer the motion would act out (the period)
   only sway gently.
   Eight rounds: energy of a disc flywheel ½Iω² with I = ½mr², rpm to rad/s, spring energy ½kx², spring energy passed to
   a rim wheel (find ω), the rocking period T = 2π√(I/κ), why a rim-heavy wheel stores more, friction losses over swings,
   and a use of flywheels. Placed in the Mechanics section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · System of Particles & Rotational Motion · Flywheels';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', EDGE = '#4a5063', IRON = '#7d8496', WOOD = '#c99a62';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- a flywheel at (x, y), radius R, turned by angle a.  kind 'disc': solid plate; 'rim': heavy rim on thin spokes ---- */
  const wheel = (ctx, x, y, R, a, kind = 'disc') => {
    if (kind === 'rim') {
      circ(ctx, x, y, R - 11, null, '#6b7184', 20); circ(ctx, x, y, R, null, EDGE, 2); circ(ctx, x, y, R - 22, null, EDGE, 2);
      for (let k = 0; k < 5; k++) { const b = a + k * TAU / 5; line(ctx, x + 14 * Math.cos(b), y + 14 * Math.sin(b), x + (R - 21) * Math.cos(b), y + (R - 21) * Math.sin(b), STEEL, 4); }
      for (let k = 0; k < 10; k++) { const b = a + k * TAU / 10 + 0.31; dot(ctx, x + (R - 11) * Math.cos(b), y + (R - 11) * Math.sin(b), '#9aa1b2', 2.5); }
    } else {
      circ(ctx, x, y, R, '#b9bfcc', EDGE, 3); circ(ctx, x, y, R * 0.72, null, '#a2a9b8', 2);
      for (let k = 0; k < 6; k++) { const b = a + k * TAU / 6 + 0.26; circ(ctx, x + R * 0.48 * Math.cos(b), y + R * 0.48 * Math.sin(b), 5, '#e3e6ee', '#8a90a2', 1.5); }
    }
    // an orange paint stripe shows the turning
    line(ctx, x + 18 * Math.cos(a), y + 18 * Math.sin(a), x + (R - 3) * Math.cos(a), y + (R - 3) * Math.sin(a), ORG, 5);
    circ(ctx, x, y, 15, '#e3e6ee', EDGE, 2.5); circ(ctx, x, y, 5, EDGE); };
  // a plain A-frame stand under the axle and the floor
  const stand = (ctx, x, y, w = 52, fy = 462) => { ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - w, fy); ctx.lineTo(x, y); ctx.lineTo(x + w, fy); ctx.stroke(); };
  const floor = (ctx, x0 = 16, x1 = 470, fy = 462) => { ctx.fillStyle = WOOD; U.rr(ctx, x0, fy, x1 - x0, 16, 5); ctx.fill(); ctx.strokeStyle = '#8f6a3c'; ctx.lineWidth = 2; ctx.stroke(); };
  // a coil spring drawn as a zigzag from (x0, y0) to (x1, y1)
  const spring = (ctx, x0, y0, x1, y1, n = 11, w = 11, col = '#3d74b8') => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, e = 12;
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ux * e, y0 + uy * e);
    for (let k = 1; k <= 2 * n; k++) { const s = e + (L - 2 * e) * (k - 0.5) / (2 * n), sg = k % 2 ? 1 : -1; ctx.lineTo(x0 + ux * s + nx * w * sg, y0 + uy * s + ny * w * sg); }
    ctx.lineTo(x1 - ux * e, y1 - uy * e); ctx.lineTo(x1, y1); ctx.stroke(); };

  /* ---- the rig: wheel centre (CX, CY), radius RW; crank pin at radius RP above the axle; springs to posts at x PL and PR ---- */
  const CX = 230, CY = 300, RW = 100, RP = 76, PL = 40, PR = 420, SY = CY - RP;
  const PER = 3.2, AMP = 0.5;                                    // display rocking: 3.2 s per swing cycle, ±0.5 rad
  const rig = (ctx, th, kind = 'rim') => { floor(ctx);
    [PL, PR].forEach(x => { ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x - 6, SY - 40, 12, 462 - SY + 40); ctx.fillStyle = DARK; U.rr(ctx, x - 10, SY - 44, 20, 10, 3); ctx.fill(); });
    stand(ctx, CX, CY); wheel(ctx, CX, CY, RW, th - Math.PI / 2, kind);
    const px = CX + RP * Math.sin(th), py = CY - RP * Math.cos(th);
    spring(ctx, PL + 6, SY, px - 6, py); spring(ctx, px + 6, py, PR - 6, SY);
    circ(ctx, px, py, 8, '#f2c14e', EDGE, 2.5); dot(ctx, PL + 6, SY, EDGE, 4); dot(ctx, PR - 6, SY, EDGE, 4); };
  // energy-swap bars beside the rig: wheel ½Iω² and springs ½kx², always summing to the same height
  const swapBars = (ctx, ke) => { const x0 = 442, y0 = 462, h = 150, w = 26;
    [[ke, VIO, '½Iω²'], [1 - ke, '#3d74b8', '½kx²']].forEach(([f, col, lab], i) => { const x = x0 + i * 44;
      ctx.fillStyle = '#fff'; U.rr(ctx, x, y0 - h, w, h, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke();
      const hh = clamp(f, 0, 1) * (h - 6); if (hh > 0.5) { ctx.fillStyle = col; U.rr(ctx, x + 3, y0 - 3 - hh, w - 6, hh, 4); ctx.fill(); }
      txt(ctx, lab, x + w / 2, y0 + 34, col, 13, 'center'); }); };
  // the rocking state at time t: angle and the wheel's share of the energy
  const rock = (t = now()) => { const ph = TAU * t / PER; return { th:AMP * Math.cos(ph), ke:Math.sin(ph) ** 2 }; };

  // a vertical energy meter that fills with the slider value
  const meter = (ctx, v, top, tick, x = 820, y0 = 470, hpx = 240, lab = 'J') => { const f = clamp(v / top, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y0 - hpx, 40, hpx, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0.005) { ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x + 4, y0 - 4 - f * (hpx - 8), 32, f * (hpx - 8), 5); ctx.fill(); }
    const nk = Math.round(top / tick); for (let k = 0; k <= nk; k++) { const y = y0 - 4 - k / nk * (hpx - 8); line(ctx, x + 40, y, x + 50, y, DARK, 2); txt(ctx, fmt(+(k * tick).toFixed(2)), x + 56, y + 5, SOFT, 14); }
    txt(ctx, lab, x + 20, y0 + 24, VIO, 16, 'center'); };

  // chp: a four-way choice with the picture on the left and option boxes on the right.
  // Long options shrink on one line down to 17 px, then wrap onto two lines (shrinking further only if they must).
  const fit = (ctx, s, maxW) => { const meas = (str, sz) => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(str).width; };
    for (let sz = 20; sz >= 17; sz--) if (meas(s, sz) <= maxW) return { size:sz, rows:[s] };
    const ws = s.split(' ');
    for (let sz = 17; sz >= 11; sz--) { let best = null;
      for (let k = 1; k < ws.length; k++) { const a = ws.slice(0, k).join(' '), b = ws.slice(k).join(' '), m = Math.max(meas(a, sz), meas(b, sz)); if (m <= maxW && (!best || m < best.m)) best = { m, rows:[a, b] }; }
      if (best) return { size:sz, rows:best.rows };
      if (ws.length < 2 && meas(s, sz) <= maxW) return { size:sz, rows:[s] }; }
    return { size:11, rows:ws.length > 1 ? [ws.slice(0, Math.ceil(ws.length / 2)).join(' '), ws.slice(Math.ceil(ws.length / 2)).join(' ')] : [s] }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      ctx.save(); const f = fit(ctx, T(o), 342); ctx.restore();
      if (f.rows.length === 1) U.text(ctx, f.rows[0], 572, y + 44, { size:f.size, color:col });
      else f.rows.forEach((s, j) => U.text(ctx, s, 572, y + 32 + j * (f.size + 5), { size:f.size, color:col })); }); };
    return r; };

  /* ---- round pictures ---- */
  const SPIN = 0.25;   // free wheels turn at a calm 1 turn every 4 s on screen
  // R1: a solid disc spinning on its stand; the meter fills with the energy set
  const r1 = (ctx, v) => { floor(ctx); stand(ctx, CX, CY); wheel(ctx, CX, CY, 130, now() * SPIN * TAU, 'disc');
    data(ctx, ['m = 20 kg', 'r = 0.3 m', 'ω = 50 rad/s', 'I = ½mr²']); meter(ctx, v, 3000, 500); };
  // R2: the wheel spinning; the slider winds a spiral of the angle turned in one second (v radians)
  const r2 = (ctx, v) => { floor(ctx); stand(ctx, CX, CY); wheel(ctx, CX, CY, 130, now() * SPIN * TAU, 'rim');
    data(ctx, ['300 rpm', 'π ≈ 3.14']);
    const x = 810, y = 350, a0 = -Math.PI / 2, A = clamp(v, 0, 60); circ(ctx, x, y, 4, DARK);
    for (let k = 0; k < 4; k++) { const b = k * Math.PI / 2; line(ctx, x + 10 * Math.cos(b), y + 10 * Math.sin(b), x + 104 * Math.cos(b), y + 104 * Math.sin(b), '#c9cdd9', 1.5); }
    if (A > 0.05) { ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= A; s += 0.05) { const rr = 14 + 8 * s / TAU, b = a0 + s; s ? ctx.lineTo(x + rr * Math.cos(b), y + rr * Math.sin(b)) : ctx.moveTo(x + rr * Math.cos(b), y + rr * Math.sin(b)); } ctx.stroke();
      const rr = 14 + 8 * A / TAU, b = a0 + A; dot(ctx, x + rr * Math.cos(b), y + rr * Math.sin(b), VIO, 6); }
    txt(ctx, '1 s', x, y + 130, SOFT, 15, 'center'); };
  // R3: the rig rocking, energy swapping; the meter fills with the energy set
  const r3 = (ctx, v) => { const s = rock(); rig(ctx, s.th); swapBars(ctx, s.ke);
    data(ctx, ['k = 2000 N/m', 'x = 0.15 m']); meter(ctx, v, 50, 10); };
  // R4: the rig rocking; the slider sets the length of the curved ω arrow round the wheel
  const r4 = (ctx, v) => { const s = rock(); rig(ctx, s.th); swapBars(ctx, s.ke);
    data(ctx, ['½kx² = 20 J', 'm = 2.5 kg', 'r = 0.2 m', 'I = mr²']);
    const L = clamp(v, 0, 50) / 50 * 1.1 * Math.PI, R = 128; if (L > 0.03) { ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(CX, CY, R, Math.PI, Math.PI - L, true); ctx.stroke();
      const e = Math.PI - L, ex = CX + R * Math.cos(e), ey = CY + R * Math.sin(e), tx = Math.sin(e), ty = -Math.cos(e); arrow(ctx, ex - tx * 6, ey - ty * 6, ex + tx * 10, ey + ty * 10, RED, 4); }
    txt(ctx, 'ω', CX - R - 22, CY + 6, RED, 20, 'center'); };
  // R5: neutral motion only (the true rocking would act out the period): the wheel held turned, swaying slightly;
  // the slider sets the hand of a stopwatch (0 … 6 s)
  const r5 = (ctx, v) => { const t = now(); rig(ctx, AMP * (0.92 + 0.08 * Math.cos(TAU * t / 2.6)), 'disc');
    data(ctx, ['I = 0.25 kg·m²', 'κ = 1 N·m/rad', 'π ≈ 3.14']);
    const x = 800, y = 372, R = 78; circ(ctx, x, y, R, '#fff', DARK, 3); ctx.fillStyle = DARK; U.rr(ctx, x - 10, y - R - 16, 20, 12, 3); ctx.fill();
    for (let k = 0; k < 30; k++) { const a = -Math.PI / 2 + k / 30 * TAU, big = k % 5 === 0; line(ctx, x + (R - (big ? 14 : 7)) * Math.cos(a), y + (R - (big ? 14 : 7)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, big ? 2.5 : 1.5); }
    for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + k / 6 * TAU; txt(ctx, String(k), x + (R - 27) * Math.cos(a), y + (R - 27) * Math.sin(a) + 6, SOFT, 15, 'center'); }
    const a = -Math.PI / 2 + clamp(v, 0, 6) / 6 * TAU; line(ctx, x, y, x + (R - 16) * Math.cos(a), y + (R - 16) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 5);
    txt(ctx, 's', x, y + R + 24, SOFT, 15, 'center'); };
  // R6: a solid disc and a rim-heavy wheel of the same mass and size, spinning together
  const r6 = ctx => { const a = now() * SPIN * TAU; floor(ctx);
    [[128, 'disc'], [360, 'rim']].forEach(([x, k]) => { stand(ctx, x, 290, 44); wheel(ctx, x, 290, 96, a, k); txt(ctx, 'm = 10 kg', x, 150, INK, 16, 'center'); txt(ctx, 'r = 0.5 m', x, 174, INK, 16, 'center'); }); };
  // R7: the rig rocking and dying away (each run of swings restarts with a push at the centre); bars: start 50 J and the slider value
  const R7C = 4 * PER;
  const r7 = (ctx, v) => { const u = ((now() % R7C) + R7C) % R7C; rig(ctx, AMP * 1.1 * Math.exp(-u / 7) * Math.sin(TAU * u / PER), 'rim');
    data(ctx, ['50 J', '20 %'], 530, 232);
    const x0 = 760, y0 = 462, hp = 220, S = hp / 60; line(ctx, x0 - 20, y0, x0 + 150, y0, DARK, 2); line(ctx, x0 - 20, y0, x0 - 20, y0 - hp, DARK, 2);
    [0, 20, 40, 60].forEach(e => { line(ctx, x0 - 26, y0 - e * S, x0 - 20, y0 - e * S, DARK, 2); txt(ctx, String(e), x0 - 30, y0 - e * S + 5, SOFT, 14, 'right'); });
    ctx.fillStyle = '#3d74b8'; U.rr(ctx, x0, y0 - 50 * S, 46, 50 * S, 5); ctx.fill();
    const h = clamp(v, 0, 60) * S; if (h > 0.5) { ctx.fillStyle = 'rgba(123,92,255,.6)'; U.rr(ctx, x0 + 80, y0 - h, 46, h, 5); ctx.fill(); }
    ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(x0 + 80, y0 - hp, 46, hp); ctx.setLineDash([]);
    txt(ctx, '0', x0 + 23, y0 + 24, SOFT, 15, 'center'); txt(ctx, '3', x0 + 103, y0 + 24, SOFT, 15, 'center'); txt(ctx, 'J', x0 - 30, y0 - hp - 10, SOFT, 14, 'right'); };
  // R8: a flywheel energy store: a heavy rim wheel spinning in a sealed case, on a vertical shaft with a motor-generator below
  const r8 = ctx => { const t = now(), x = 190, y = 240;
    ctx.fillStyle = '#eef1f6'; U.rr(ctx, x - 140, y - 118, 280, 236, 26); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 4; ctx.stroke();
    ctx.setLineDash([4, 6]); ctx.strokeStyle = '#a7adbd'; ctx.lineWidth = 1.5; U.rr(ctx, x - 128, y - 106, 256, 212, 20); ctx.stroke(); ctx.setLineDash([]);
    wheel(ctx, x, y, 96, t * SPIN * TAU, 'rim');
    line(ctx, x, y + 118, x, y + 148, EDGE, 8); ctx.fillStyle = IRON; U.rr(ctx, x - 46, y + 148, 92, 50, 10); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 4; k++) line(ctx, x - 32 + k * 21, y + 156, x - 32 + k * 21, y + 190, '#c9cfdc', 3);
    // a cable to a small bus
    const bx = 300, by = 390; ctx.strokeStyle = '#2f3445'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 46, y + 173); ctx.bezierCurveTo(x + 80, y + 173, bx - 40, by + 30, bx, by + 30); ctx.stroke();
    ctx.fillStyle = '#f2c14e'; U.rr(ctx, bx, by, 150, 56, 10); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#cfe3f7'; U.rr(ctx, bx + 12 + k * 34, by + 10, 26, 20, 4); ctx.fill(); }
    [bx + 32, bx + 118].forEach(wx => { circ(ctx, wx, by + 58, 13, '#3f4456'); const a = t * 1.2; line(ctx, wx, by + 58, wx + 9 * Math.cos(a), by + 58 + 9 * Math.sin(a), '#c9cfdc', 2); }); floor(ctx, 16, 470, 462); };

  /* ================= H116 · Flywheel and springs ================= */
  G('mech')('H116', 'hsflywheel', '🎡', 'Flywheel & Springs', 'Rotational Energy: KE = ½Iω², E = ½kx², T = 2π√(I/κ)',
    'A spinning flywheel stores <b>kinetic energy ½Iω²</b>. Its moment of inertia depends on where the mass sits: a solid disc has <b>I = ½mr²</b>, while a wheel with its mass in the rim has <b>I = mr²</b>, twice as much for the same mass and radius. A speed in rpm must first become <b>ω in rad/s</b>: ω = 2π × rpm ÷ 60. A spring stretched or squeezed by x stores <b>½kx²</b>. When a flywheel rocks between springs the energy swaps back and forth: at the ends of a swing it is all in the springs, in the middle it is all in the wheel, so <b>½Iω² = ½kx²</b>. Such a wheel rocks with period <b>T = 2π√(I/κ)</b>, where κ is the twisting stiffness, and friction takes a share of the energy on every swing until it stops.',
    'ω = 2π × rpm ÷ 60      KE = ½Iω²      disc: I = ½mr²      rim: I = mr²      spring: E = ½kx²      ½Iω² = ½kx²      T = 2π√(I/κ)',
    'Change rpm to rad/s first (× 2π ÷ 60). Work out I from the shape of the wheel before using ½Iω². When the springs hand their energy to the wheel, set ½Iω² equal to the spring energy and solve for ω.',
    'Hold a bicycle wheel by its axle, spin it, and try to stop it with a light touch on the tyre: the heavy rim keeps it going. Then hang a ruler from a rubber band, twist it, let go and time ten twists to find its period.',
    [ pic('Disc energy', 'A solid disc flywheel has mass <b>20 kg</b> and radius <b>0.3 m</b>, and spins at <b>ω = 50 rad/s</b>. With <b>I = ½mr²</b>, set the kinetic energy it stores.', 1125, [0, 3000, 25, 'energy (J)'],
        'I = ½mr² = ½ × 20 × 0.3² = ½ × 20 × 0.09 = 0.9 kg·m². KE = ½Iω² = ½ × 0.9 × 50² = 0.45 × 2500 = 1125 J.', r1),
      pic('rpm to rad/s', 'A flywheel turns at <b>300 rpm</b> (turns per minute). Set its angular speed <b>ω</b> in rad/s (π ≈ 3.14).', 31.4, [0, 60, 0.2, 'angular speed (rad/s)'],
        '300 rpm ÷ 60 = 5 turns every second, and each turn is 2π rad, so ω = 2π × 5 = 10π ≈ 10 × 3.14 = 31.4 rad/s.', r2),
      pic('Spring energy', 'The wheel rocks between two springs. Each spring has stiffness <b>k = 2000 N/m</b>, and at the end of a swing one spring is stretched by <b>0.15 m</b>. Set the energy that spring stores, <b>½kx²</b>.', 22.5, [0, 50, 0.5, 'energy (J)'],
        'E = ½kx² = ½ × 2000 × 0.15² = 1000 × 0.0225 = 22.5 J. Stretching it twice as far would store four times as much.', r3),
      pic('Springs to wheel', 'At the end of a swing the wheel is still for an instant and the springs hold <b>20 J</b>. The wheel is a rim of mass <b>2.5 kg</b> and radius <b>0.2 m</b> (I = mr²). In the middle of the swing the springs are relaxed. Set the wheel\'s <b>ω</b> there.', 20, [0, 50, 0.5, 'angular speed (rad/s)'],
        'I = mr² = 2.5 × 0.2² = 0.1 kg·m². All 20 J is now in the wheel: ½ × 0.1 × ω² = 20, so ω² = 400 and ω = 20 rad/s.', r4),
      pic('Rocking period', 'A flywheel with <b>I = 0.25 kg·m²</b> rocks between its springs, which give a twisting stiffness <b>κ = 1 N·m/rad</b>. Set the time of one full rock, <b>T = 2π√(I/κ)</b> (π ≈ 3.14).', 3.14, [0, 6, 0.02, 'period (s)'],
        'T = 2π√(I/κ) = 2π√(0.25 ÷ 1) = 2π × 0.5 = π ≈ 3.14 s. A heavier wheel or softer springs would give a longer period.', r5),
      chp('Rim or disc?', 'Two flywheels each have mass <b>10 kg</b> and radius <b>0.5 m</b> and spin at the <b>same speed</b>. One is a solid disc; the other has nearly all its mass in a heavy rim. Why does the rim wheel store more energy?', ['It is heavier than the disc', 'It spins faster at the same rpm', 'Its mass is farther out, so I is bigger', 'Its rim meets less air drag'], 3,
        'Disc: I = ½mr² = ½ × 10 × 0.5² = 1.25 kg·m². Rim: I = mr² = 10 × 0.5² = 2.5 kg·m², twice as much. At the same ω, ½Iω² is twice as big, because mass far from the axle moves faster (v = ωr).', r6),
      pic('Friction losses', 'The rocking wheel and springs start with <b>50 J</b>. Friction in the bearing takes <b>20 %</b> of the energy that is left on every swing. Set the energy left after <b>3 swings</b>.', 25.6, [0, 60, 0.2, 'energy (J)'],
        'Each swing keeps 80 %: 50 × 0.8 = 40 J, 40 × 0.8 = 32 J, 32 × 0.8 = 25.6 J. So 50 × 0.8³ = 25.6 J is left; the rest has become heat in the bearing and springs.', r7),
      chp('Flywheel at work', 'A city bus stops and starts all day. Engineers fit a heavy <b>flywheel</b> spinning in a sealed case. What does it do for the bus?', ['Makes the bus lighter, so it brakes sooner', 'Stores braking energy and gives it back', 'Turns the heat of the brakes into fuel', 'Stores electric charge in its spinning rim'], 2,
        'When the bus brakes, the flywheel is sped up and takes in the energy (½Iω² grows); when the bus pulls away, the flywheel slows and gives it back, so less fuel is burned. It adds mass, holds no charge and makes no fuel.', r8) ]);
})();
