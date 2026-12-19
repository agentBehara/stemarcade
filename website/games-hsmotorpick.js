/* ================= HIGH SCHOOL · Real world · Picking the right electric motor (syllabus topic H63) =================
   A workbench of small animated cutaways (stepper, servo, brushless outrunner, brushed DC, induction motor on a pump,
   universal motor in a mixer) and the jobs they do: a 3-D printer head, a drone, a robot arm joint, a water pump.
   Six rounds: which motor steps without a sensor, the step angle (360° ÷ 200), distance per step on a lead screw,
   which motor suits a drone, which holds an exact angle with feedback, and a pump motor's efficiency.
   Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Electric Motors · Picking the Right Motor';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', COPPER = '#c8742c', NRED = '#d9473f', SBLU = '#3a64c8', BENCH = '#d9c3a0';
  const disc = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 6) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } };
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  const qmark = (ctx, x, y, size = 22) => txt(ctx, '?', x, y + size * 0.35, VIO, size, 'center');

  /* ---- small cutaway icons (each fits about ±48 px round its centre) ---- */
  // stepper: toothed rotor clicking round one step at a time; the energised pole pair glows
  const stepperIcon = (ctx, x, y) => { const k = Math.floor(now() * 2.5);
    disc(ctx, x, y, 42, STEEL, DARK);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8, on = i % 4 === k % 4; ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.fillStyle = on ? ORG : COPPER; ctx.fillRect(-6, -38, 12, 14); ctx.fillStyle = '#7d8496'; ctx.fillRect(-4, -26, 8, 4); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(k * TAU / 24); ctx.fillStyle = '#c9cfdc'; ctx.beginPath();
    for (let i = 0; i < 24; i++) { const a0 = i * TAU / 24; ctx.lineTo(19 * Math.cos(a0), 19 * Math.sin(a0)); ctx.lineTo(19 * Math.cos(a0 + 0.13), 19 * Math.sin(a0 + 0.13)); ctx.lineTo(15 * Math.cos(a0 + 0.13), 15 * Math.sin(a0 + 0.13)); ctx.lineTo(15 * Math.cos(a0 + TAU / 24), 15 * Math.sin(a0 + TAU / 24)); }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1; ctx.stroke(); line(ctx, 0, 0, 0, -13, RED, 3); ctx.restore(); disc(ctx, x, y, 4, DARK); };
  // servo: a box whose arm swings to a set angle and holds it; a small dial reports the arm's angle back
  const servoAng = () => { const t = now() % 6, tg = [-0.7, 0.5, 0], i = Math.floor(t / 2), prev = tg[(i + 2) % 3]; return prev + (tg[i] - prev) * ease((t - i * 2) / 0.7); };
  const servoIcon = (ctx, x, y) => { const a = servoAng();
    box(ctx, x - 40, y - 14, 80, 46, '#4a4f5e', '#2c303a'); ctx.fillStyle = '#4a4f5e'; ctx.fillRect(x - 50, y - 6, 100, 8);
    disc(ctx, x - 14, y - 14, 10, '#fff', DARK); ctx.save(); ctx.translate(x - 14, y - 14); ctx.rotate(a); box(ctx, -5, -40, 10, 42, '#f3f4f8', DARK, 5); disc(ctx, 0, -34, 2.5, DARK); ctx.restore();
    // feedback dial
    disc(ctx, x + 20, y + 12, 12, '#fff', '#9aa1b2'); for (let i = -2; i <= 2; i++) { const b = -Math.PI / 2 + i * 0.5; line(ctx, x + 20 + 9 * Math.cos(b), y + 12 + 9 * Math.sin(b), x + 20 + 12 * Math.cos(b), y + 12 + 12 * Math.sin(b), SOFT, 1); }
    line(ctx, x + 20, y + 12, x + 20 + 10 * Math.sin(a), y + 12 - 10 * Math.cos(a), RED, 2); line(ctx, x + 6, y + 30, x + 34, y + 30, '#7b5cff', 2); };
  // brushless outrunner: magnet bell spinning round fixed copper coils, nothing touching
  const bldcIcon = (ctx, x, y) => { const a = now() * 9;
    disc(ctx, x, y, 42, '#3b3f4a'); ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    for (let i = 0; i < 12; i++) { ctx.strokeStyle = i % 2 ? SBLU : NRED; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 34, i * TAU / 12 + 0.05, (i + 1) * TAU / 12 - 0.05); ctx.stroke(); }
    ctx.restore(); disc(ctx, x, y, 30, '#e9ebf1');
    for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * TAU / 9); ctx.fillStyle = '#7d8496'; ctx.fillRect(-2, -27, 4, 20); ctx.fillStyle = COPPER; ctx.fillRect(-5, -24, 10, 11); ctx.restore(); }
    disc(ctx, x, y, 7, STEEL, DARK); };
  // brushed DC: can with two magnets and a turning armature; beside it the commutator with two brushes pressing on it
  const brushedIcon = (ctx, x, y) => { const a = now() * 5, cx = x - 12;
    disc(ctx, cx, y, 34, '#e9ebf1', DARK); ctx.strokeStyle = NRED; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(cx, y, 29, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke(); ctx.strokeStyle = SBLU; ctx.beginPath(); ctx.arc(cx, y, 29, -Math.PI * 0.3, Math.PI * 0.3); ctx.stroke();
    ctx.save(); ctx.translate(cx, y); ctx.rotate(a); for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.fillStyle = '#7d8496'; ctx.fillRect(-3, -21, 6, 21); ctx.fillStyle = COPPER; ctx.fillRect(-8, -21, 16, 7); } ctx.restore();
    const kx = x + 34; ctx.save(); ctx.translate(kx, y); ctx.rotate(a); for (let i = 0; i < 3; i++) { ctx.fillStyle = i % 2 ? '#d9a046' : '#b87a2e'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 10, i * TAU / 3 + 0.12, (i + 1) * TAU / 3 - 0.12); ctx.closePath(); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#2f323b'; ctx.fillRect(kx - 5, y - 26, 10, 15); ctx.fillRect(kx - 5, y + 11, 10, 15); line(ctx, kx, y - 34, kx, y - 26, SOFT, 2); line(ctx, kx, y + 26, kx, y + 34, SOFT, 2); };
  // induction motor driving a small pump: finned body, a window onto the turning cage bars, water climbing the pipe
  const inductionIcon = (ctx, x, y) => { const t = now();
    box(ctx, x - 48, y - 18, 56, 40, '#6f8fae', '#3f5a74', 5); for (let i = 0; i < 5; i++) line(ctx, x - 44 + i * 11, y - 18, x - 44 + i * 11, y + 22, '#3f5a74', 1);
    box(ctx, x - 36, y - 8, 30, 20, '#e9ebf1', DARK, 3); for (let k = 0; k < 5; k++) { const b = t * 6 + k * TAU / 5, xx = x - 21 + 13 * Math.sin(b); if (Math.cos(b) > 0) line(ctx, xx, y - 6, xx, y + 10, COPPER, 2); }
    ctx.fillStyle = '#3f5a74'; ctx.fillRect(x - 40, y + 22, 44, 8); line(ctx, x + 8, y + 2, x + 18, y + 2, DARK, 4);
    disc(ctx, x + 30, y + 4, 14, '#8fa3b8', '#3f5a74'); ctx.fillStyle = '#8fa3b8'; ctx.fillRect(x + 36, y - 40, 8, 40); ctx.strokeStyle = '#3f5a74'; ctx.lineWidth = 2; ctx.strokeRect(x + 36, y - 40, 8, 40);
    for (let k = 0; k < 3; k++) { const yy = y - ((t * 30 + k * 14) % 42); disc(ctx, x + 40, yy, 2.5, '#5aa9e6'); } };
  // universal motor in a mixer: head with a window onto the spinning armature, a beater whirling in the bowl
  const universalIcon = (ctx, x, y) => { const a = now() * 14;
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(x - 40, y + 30, 70, 10); ctx.fillRect(x + 18, y - 30, 12, 64); box(ctx, x - 40, y - 42, 74, 26, '#efe9dc', '#9a907c', 10);
    disc(ctx, x - 6, y - 29, 9, '#fff', DARK); ctx.save(); ctx.translate(x - 6, y - 29); ctx.rotate(a); for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); line(ctx, 0, 0, 0, -8, COPPER, 3); } ctx.restore();
    line(ctx, x - 18, y - 16, x - 18, y + 2, DARK, 3); const w = 12 * Math.cos(a * 0.5); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x - 18, y + 10, Math.abs(w) + 2, 10, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#b9c7d8'; ctx.beginPath(); ctx.moveTo(x - 40, y + 4); ctx.lineTo(x + 4, y + 4); ctx.lineTo(x - 4, y + 30); ctx.lineTo(x - 32, y + 30); ctx.closePath(); ctx.fill(); };
  const ICON = { 'Stepper motor':stepperIcon, 'Brushless DC (BLDC) motor':bldcIcon, 'Induction motor':inductionIcon, 'Universal motor':universalIcon,
    'Brushed DC motor':brushedIcon, 'Servo motor (motor + position feedback)':servoIcon, 'Stepper motor without feedback':stepperIcon };
  const SHORT = { 'Stepper motor':'stepper', 'Brushless DC (BLDC) motor':'BLDC', 'Induction motor':'induction', 'Universal motor':'universal',
    'Brushed DC motor':'brushed DC', 'Servo motor (motor + position feedback)':'servo', 'Stepper motor without feedback':'stepper' };
  // the workbench row of candidates, lettered like the options
  const bench = (ctx, opts) => { ctx.fillStyle = BENCH; ctx.fillRect(12, 352, 484, 156); ctx.fillStyle = '#b89a64'; ctx.fillRect(12, 500, 484, 8);
    opts.forEach((o, i) => { const cx = 72 + i * 120; ICON[o](ctx, cx, 418); txt(ctx, 'ABCD'[i], cx - 54, 372, VIO, 16); const s = T(SHORT[o]); txt(ctx, s, cx, 490, INK, s.length > 12 ? 12 : 14, 'center'); }); };

  /* ---- job scenes (upper left, y 115–340) ---- */
  // 3-D printer: the print head steps along its rail, laying a line of plastic; the motor is a hidden '?' box
  const printer = ctx => { const k = Math.floor(now() * 3) % 34, hx = 110 + k * 9;
    ctx.fillStyle = '#4a4f5e'; ctx.fillRect(70, 135, 12, 190); ctx.fillRect(420, 135, 12, 190); ctx.fillRect(70, 135, 362, 10); ctx.fillRect(70, 318, 362, 10);
    line(ctx, 82, 200, 420, 200, STEEL, 6); for (let i = 0; i < 38; i++) line(ctx, 106 + i * 9, 205, 106 + i * 9, 211, SOFT, 1);
    box(ctx, 82, 182, 34, 36, '#c9cfdc', DARK, 4); qmark(ctx, 99, 200, 20);
    box(ctx, hx - 16, 176, 32, 30, ORG, '#a85d14', 4); ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(hx - 6, 206); ctx.lineTo(hx + 6, 206); ctx.lineTo(hx, 216); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(100, 300, 300, 12); line(ctx, 110, 296, hx, 296, VIO, 5); line(ctx, hx, 216, hx, 294, '#7b5cff55', 2);
    txt(ctx, T('3-D printer'), 250, 162, INK, 15, 'center'); };
  // drone: four arms, a '?' motor at each end, spinning propellers, gentle hover
  const drone = ctx => { const t = now(), x = 250, y = 235 + 6 * Math.sin(t * 2);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const mx = x + sx * 120, my = y + sy * 40;
      line(ctx, x, y, mx, my, '#4a4f5e', 8); disc(ctx, mx, my, 16, '#c9cfdc', DARK); qmark(ctx, mx, my, 16);
      ctx.save(); ctx.translate(mx, my - 18); ctx.fillStyle = '#9aa1b255'; ctx.beginPath(); ctx.ellipse(0, 0, 58, 7, 0, 0, TAU); ctx.fill();
      const p = 58 * Math.cos(t * 40 + sx); ctx.strokeStyle = '#4a4f5e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-p, 0); ctx.lineTo(p, 0); ctx.stroke(); ctx.restore(); });
    box(ctx, x - 34, y - 20, 68, 40, '#3a64c8', '#2c4f9e', 10); disc(ctx, x, y + 26, 8, '#4a4f5e');
    txt(ctx, T('drone'), 60, 140, INK, 15); };
  // robot arm: the elbow joint ('?') swings the forearm to its set angle and holds it with a load in the gripper
  const robot = ctx => { const t = now() % 5, sx = 140, sy = 300, ex = 230, ey = 200, tgt = Math.PI / 3;
    const a = t < 1.6 ? ease(t / 1.6) * tgt : t < 4.2 ? tgt : tgt * (1 - ease((t - 4.2) / 0.8));
    ctx.fillStyle = '#4a4f5e'; ctx.fillRect(90, 316, 110, 18); box(ctx, sx - 22, sy - 20, 44, 36, '#6f7687', DARK, 6);
    line(ctx, sx, sy, ex, ey, ORG, 18); disc(ctx, sx, sy, 12, '#c9cfdc', DARK);
    ctx.setLineDash([6, 6]); line(ctx, ex, ey, ex + 190, ey, SOFT, 2); ctx.setLineDash([]); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 60, -tgt, 0); ctx.stroke();
    txt(ctx, '60°', ex + 80, ey - 12, VIO, 15);
    const fx = ex + 160 * Math.cos(-a), fy = ey + 160 * Math.sin(-a); line(ctx, ex, ey, fx, fy, ORG, 14);
    line(ctx, fx, fy, fx, fy + 30, DARK, 2); box(ctx, fx - 16, fy + 30, 32, 26, '#8a8fb5', '#5d6475', 3); txt(ctx, '2 kg', fx, fy + 48, '#fff', 12, 'center');
    disc(ctx, ex, ey, 22, '#c9cfdc', DARK); qmark(ctx, ex, ey, 22);
    txt(ctx, T('robot arm joint'), 30, 140, INK, 15); };

  const chp = (t, m, opts, k, why, scene) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { scene(ctx); bench(ctx, opts); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };
  const data = (ctx, list, x, y, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  /* ---- R2: a big stepper cutaway; the ring of marks is spaced by the slider's step angle and the pointer clicks round by it ---- */
  const r2 = (ctx, v) => { const x = 270, y = 320, st = Math.max(0.5, v), k = Math.floor(now() * 3), ang = (k * st) * Math.PI / 180;
    // ring of step marks, one every st degrees
    ctx.strokeStyle = '#8a8fb5'; ctx.lineWidth = 1; ctx.beginPath(); const n = Math.floor(360 / st + 1e-6);
    for (let i = 0; i < n; i++) { const b = i * st * Math.PI / 180 - Math.PI / 2; ctx.moveTo(x + 136 * Math.cos(b), y + 136 * Math.sin(b)); ctx.lineTo(x + 146 * Math.cos(b), y + 146 * Math.sin(b)); } ctx.stroke();
    // one step highlighted as a wedge from the pointer
    ctx.fillStyle = '#7b5cff40'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 150, ang - Math.PI / 2, ang - Math.PI / 2 + st * Math.PI / 180); ctx.closePath(); ctx.fill();
    // stator with 8 wound poles
    disc(ctx, x, y, 126, STEEL, DARK, 3); disc(ctx, x, y, 92, '#eef0f5');
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * TAU / 8); ctx.fillStyle = '#7d8496'; ctx.fillRect(-12, -118, 24, 64); ctx.fillStyle = i % 4 === k % 4 ? ORG : COPPER; ctx.fillRect(-20, -108, 40, 30); ctx.restore(); }
    // rotor with 50 small teeth, turning with the pointer
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#c9cfdc'; ctx.beginPath();
    for (let i = 0; i < 50; i++) { const a0 = i * TAU / 50, d = TAU / 100; ctx.lineTo(50 * Math.cos(a0), 50 * Math.sin(a0)); ctx.lineTo(50 * Math.cos(a0 + d), 50 * Math.sin(a0 + d)); ctx.lineTo(45 * Math.cos(a0 + d), 45 * Math.sin(a0 + d)); ctx.lineTo(45 * Math.cos(a0 + 2 * d), 45 * Math.sin(a0 + 2 * d)); }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1; ctx.stroke(); line(ctx, 0, 0, 0, -146, RED, 3); ctx.restore(); disc(ctx, x, y, 8, DARK);
    data(ctx, ['200 ' + T('steps per turn'), '1 ' + T('turn') + ' = 360°'], 560, 260); txt(ctx, T('one step'), 560, 330, '#7b5cff', 16); ctx.fillStyle = '#7b5cff40'; ctx.fillRect(660, 316, 30, 18); };

  /* ---- R3: the stepper turns a lead screw that carries the print head; a zoomed ruler shows the head's steps ---- */
  const r3 = (ctx, v) => { const k = Math.floor(now() * 4), sy = 250, hx = 360 + ((k * v * 40) % 180);
    // motor and screw
    box(ctx, 30, sy - 34, 70, 68, '#c9cfdc', DARK, 6); txt(ctx, T('stepper'), 65, sy + 56, INK, 14, 'center');
    ctx.fillStyle = '#b6bccb'; ctx.fillRect(100, sy - 9, 560, 18); const off = (k * 0.2) % 1;
    for (let i = 0; i < 28; i++) { const xx = 104 + (i + off) * 20; if (xx < 656) line(ctx, xx, sy - 9, xx + 10, sy + 9, DARK, 2); }
    // one turn of thread = 8 mm (bracket)
    line(ctx, 140, sy - 22, 220, sy - 22, VIO, 2); line(ctx, 140, sy - 28, 140, sy - 16, VIO, 2); line(ctx, 220, sy - 28, 220, sy - 16, VIO, 2); txt(ctx, '8 mm', 180, sy - 32, VIO, 15, 'center');
    // print head riding on the screw
    box(ctx, hx - 26, sy - 30, 52, 60, ORG, '#a85d14', 6); ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(hx - 7, sy + 30); ctx.lineTo(hx + 7, sy + 30); ctx.lineTo(hx, sy + 42); ctx.closePath(); ctx.fill();
    // zoomed ruler: 0 to 0.5 mm across 500 px; the nozzle mark jumps by the slider's distance each step
    const x0 = 80, W = 500, ry = 410; ctx.fillStyle = '#fff'; U.rr(ctx, x0 - 20, ry - 60, W + 40, 112, 12); ctx.fill(); ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, ry, x0 + W, ry, INK, 2); for (let i = 0; i <= 50; i++) { const xx = x0 + i * W / 50, L = i % 10 === 0 ? 14 : i % 5 === 0 ? 9 : 5; line(ctx, xx, ry, xx, ry + L, INK, 1); }
    txt(ctx, '0', x0, ry + 32, INK, 14, 'center'); txt(ctx, '0.5 mm', x0 + W, ry + 32, INK, 14, 'center'); txt(ctx, T('zoomed view of the head'), x0, ry - 36, SOFT, 14);
    const m = v > 0 ? Math.floor(0.5 / v + 1e-6) : 0, j = m ? k % (m + 1) : 0;
    for (let i = 0; i <= j; i++) disc(ctx, x0 + i * v * W / 0.5, ry - 8, 3, i === j ? ORG : '#e0b080');
    ctx.fillStyle = ORG; const px = x0 + j * v * W / 0.5; ctx.beginPath(); ctx.moveTo(px - 8, ry - 30); ctx.lineTo(px + 8, ry - 30); ctx.lineTo(px, ry - 14); ctx.closePath(); ctx.fill();
    data(ctx, ['200 ' + T('steps per turn'), '8 mm ' + T('per turn')], 700, 230); };

  /* ---- R6: an induction motor on a water pump; bars split the input power into useful output and heat ---- */
  const r6 = (ctx, v) => { const t = now(), e = Math.max(0, Math.min(100, v)) / 100;
    // motor body with fins and a fan cover, turning cage seen through a window
    box(ctx, 70, 170, 190, 110, '#6f8fae', '#3f5a74', 10); for (let i = 0; i < 9; i++) line(ctx, 84 + i * 20, 170, 84 + i * 20, 280, '#3f5a74', 1.5);
    box(ctx, 40, 186, 30, 78, '#4d6a86', '#3f5a74', 6); box(ctx, 110, 196, 110, 58, '#e9ebf1', DARK, 6);
    for (let kk = 0; kk < 8; kk++) { const b = t * 4 + kk * TAU / 8, xx = 165 + 48 * Math.sin(b); if (Math.cos(b) > 0) line(ctx, xx, 200, xx, 250, COPPER, 4); }
    ctx.fillStyle = '#3f5a74'; ctx.fillRect(80, 280, 170, 14); line(ctx, 260, 225, 300, 225, DARK, 8);
    // pump and pipe with water rising
    disc(ctx, 340, 230, 40, '#8fa3b8', '#3f5a74', 3); ctx.save(); ctx.translate(340, 230); ctx.rotate(t * 5); for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); line(ctx, 0, 0, 0, -30, '#3f5a74', 3); } ctx.restore();
    ctx.fillStyle = '#8fa3b8'; ctx.fillRect(362, 120, 22, 100); ctx.fillRect(384, 120, 90, 22); ctx.fillStyle = '#5aa9e6';
    for (let kk = 0; kk < 5; kk++) { const yy = 210 - ((t * 60 + kk * 20) % 90); disc(ctx, 373, yy, 4, '#5aa9e6'); }
    txt(ctx, T('pump'), 340, 300, INK, 14, 'center'); txt(ctx, T('induction motor'), 155, 160, INK, 14, 'center');
    // power bars: input fixed; output and heat follow the slider's efficiency
    const x0 = 210, W = 400; txt(ctx, T('electrical in'), x0 - 12, 360, INK, 15, 'right'); box(ctx, x0, 344, W, 24, BLU, null, 4); txt(ctx, '2.0 kW', x0 + W + 10, 362, BLU, 15);
    txt(ctx, T('mechanical out'), x0 - 12, 405, INK, 15, 'right'); if (e > 0) box(ctx, x0, 389, W * e, 24, GRN, null, 4);
    txt(ctx, T('heat'), x0 - 12, 450, INK, 15, 'right'); if (e < 1) box(ctx, x0 + W * e, 434, W * (1 - e), 24, RED, null, 4);
    line(ctx, x0, 336, x0, 466, SOFT, 1); line(ctx, x0 + W, 336, x0 + W, 466, SOFT, 1); };

  /* ================= H63 · Picking the right motor ================= */
  G('w-tech')('H63', 'hsmotorpick', '🔧', 'Motor Matchmaker', 'Types of Electric Motor and What Each Is Good For',
    'Every electric motor turns electrical energy into motion, but each type has its own strength. A <b>stepper</b> turns a fixed angle for each pulse (360° ÷ steps per turn), so a controller knows its position just by counting pulses: plotters, CNC machines, camera sliders. A <b>servo</b> is a motor plus <b>position feedback</b>, so it goes to an angle and holds it: model-car steering, camera gimbals. A <b>brushless DC (BLDC)</b> motor has no brushes rubbing, so it is light, efficient and long-lived: ceiling fans, computer fans, e-bikes. A <b>brushed DC</b> motor is cheap and simple, but its brushes wear: toys, car wipers. An <b>induction motor</b> runs on mains AC, is rugged and needs little care: pumps, compressors, washing machines. A <b>universal motor</b> runs on AC or DC and is very fast for its size: mixers, vacuum cleaners, drills. To compare motors use <b>efficiency = output power ÷ input power</b>.',
    'step angle = 360° ÷ steps per turn      distance per step = screw lead ÷ steps per turn      efficiency η = P_out ÷ P_in × 100 %',
    'For a choice, ask what the job needs most: exact steps without a sensor, an angle held with feedback, long life at high speed, or rugged mains power. For numbers, divide one turn (360° or the screw lead) by the steps per turn, and output power by input power.',
    'With an adult, open a broken printer or scanner. Turn the shaft of the motor that moved the head by hand: you can feel it click from step to step. A fan motor spins smoothly instead.',
    [ chp('Print in steps', 'A 3-D printer must move its print head in <b>exact, repeatable steps</b> and has <b>no position sensor</b>. Which motor fits the job?', ['Brushless DC (BLDC) motor', 'Stepper motor', 'Induction motor', 'Universal motor'], 2,
        'A stepper turns the same fixed angle for every pulse it is sent, so the printer knows where the head is just by counting pulses. The others spin smoothly and cannot tell their position without a sensor.', printer),
      pic('One step', 'A stepper motor makes <b>200 steps</b> in one full turn of <b>360°</b>. Set the angle of <b>one step</b>.', 1.8, [0.5, 10, 0.1, 'step angle (°)'],
        '360 ÷ 200 = 1.8° per step. Send the motor 50 pulses and it turns 50 × 1.8 = 90°, a quarter turn.', r2),
      pic('Steps to millimetres', 'The same <b>200-step</b> motor turns a lead screw that moves the print head <b>8 mm</b> per turn. Set how far the head moves in <b>one step</b>, in mm.', 0.04, [0, 0.2, 0.01, 'distance per step (mm)'],
        'Distance per step = 8 ÷ 200 = 0.04 mm, thinner than a hair. So 25 steps move the head just 1 mm, which is why printers can place plastic so precisely.', r3),
      chp('Drone motor', 'A drone motor must be <b>light</b>, <b>efficient</b> and spin very fast for hours with <b>no parts that rub and wear</b>. Which motor fits?', ['Brushed DC motor', 'Stepper motor', 'Brushless DC (BLDC) motor', 'Induction motor'], 3,
        'A BLDC motor switches its coils electronically, so no brushes rub on a commutator: little wear, little loss, and its light magnet bell spins thousands of times a minute. Brushes wear out; steppers and induction motors are heavy for their power.', drone),
      chp('Robot joint', 'A robot arm joint must turn to an <b>exact angle</b>, hold it under load and <b>check its own position</b>. Which motor fits?', ['Servo motor (motor + position feedback)', 'Stepper motor without feedback', 'Universal motor', 'Induction motor'], 1,
        'A servo measures its angle, compares it with the target and corrects any error, even when the load pushes back. A stepper without feedback can miss steps under load and never know it.', robot),
      pic('Pump efficiency', 'A water pump\'s induction motor takes in <b>2.0 kW</b> of electrical power and gives out <b>1.5 kW</b> of mechanical power. Set its efficiency.', 75, [0, 100, 1, 'efficiency (%)'],
        'Efficiency = output ÷ input = 1.5 ÷ 2.0 = 0.75 = 75 %. The other 0.5 kW becomes heat in the windings, the iron and the bearings.', r6) ]);
})();
