/* ================= HIGH SCHOOL · Real world · Career Case File: Surgery Lab (syllabus topic H157) =================
   The student is a surgical resident training in a simulation lab. Clean, original diagrams only: surgical scissors
   cutting a foam training pad, a box trainer with a keyhole port in its lid, a robot console linked to a robot arm over
   a training pad, two tremor traces, a plain body outline beside a measuring cylinder, two training pads (open vs
   keyhole marking) and a lab dish with a stopwatch. No blood, wounds, people, gore or drug doses; no medical advice.
   Eight rounds: blade force of scissors (lever), which way a keyhole tip moves, how far it moves, robot motion scaling,
   tremor scaling, an approximate adult blood volume, keyhole vs open trade-offs, and doubling bacteria (why instruments
   are sterilised). Real World → Medicine. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Medicine · Case File: Surgery Lab';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (x, m) => ((x % m) + m) % m;
  const DARK = '#5d6475', STEEL = '#8b93a8', STEEL2 = '#c3c9d6', EDGE = '#d4cfe6', PAD = '#cfe8d6', PADE = '#8fbf9f', FORCE = '#d0622f', MOVE = '#7b5cff', HANDC = '#3a7bd5';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const panel = (ctx, x, y, w, h, r = 14, fill = 'rgba(255,255,255,.88)') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 12) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.7); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a dimension line with end ticks and a label in the middle (the label is data given in the mission)
  const dim = (ctx, x0, y0, x1, y1, s, side = -1) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * 7, ny = Math.cos(a) * 7;
    line(ctx, x0, y0, x1, y1, SOFT, 1.6); line(ctx, x0 - nx, y0 - ny, x0 + nx, y0 + ny, SOFT, 1.6); line(ctx, x1 - nx, y1 - ny, x1 + nx, y1 + ny, SOFT, 1.6);
    const mx = (x0 + x1) / 2 - Math.sin(a) * 16 * side, my = (y0 + y1) / 2 + Math.cos(a) * 16 * side; txt(ctx, s, mx, my + 5, INK, 15, 'center'); };
  // a dashed link whose dashes drift along it at one calm speed (neutral motion)
  const flowLine = (ctx, x0, y0, x1, y1, col, lw = 3, sp = 22) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now() * sp;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };
  // a foam training pad (rounded slab with a few pore dots)
  const pad = (ctx, x, y, w, h) => { ctx.fillStyle = PAD; U.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.strokeStyle = PADE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(80,140,100,.25)'; for (let k = 0; k < Math.floor(w / 14); k++) { const px = x + 8 + mod(k * 37, w - 16), py = y + 6 + mod(k * 23, Math.max(4, h - 12)); ctx.beginPath(); ctx.arc(px, py, 1.8, 0, TAU); ctx.fill(); } };
  // fixed seeded points (no Math.random in a draw)
  const SEED = Array.from({ length: 40 }, (_, i) => [mod(Math.sin(i * 12.9898) * 43758.5453, 1), mod(Math.sin(i * 78.233) * 12543.123, 1), i * 0.9]);

  /* ---- R1: surgical scissors (side view) cutting a training pad; the blades open and close gently ---- */
  const SC = { px:360, py:300, cm:30 };   // pivot, 30 px per cm: grip 8 cm left, cut point 2 cm right
  // one piece of the scissors in the pivot's own frame: blade from the pivot to +165 px, shank and finger ring behind it
  const scissorsPiece = (ctx, th) => { const { px, py } = SC; ctx.save(); ctx.translate(px, py); ctx.rotate(th);
    ctx.fillStyle = STEEL2; ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(165, 0); ctx.lineTo(-6, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, -6, 0, -216, 0, STEEL, 7); circ(ctx, -240, 0, 24, null, STEEL, 7); ctx.restore(); };
  const r1 = (ctx, v) => { const t = now(), a = 0.13 + 0.035 * Math.sin(t * 1.3), { px, py, cm } = SC, cx = px + 2 * cm;
    // the pad lies between the blades at the cut point
    pad(ctx, cx - 26, py - 12, 120, 24);
    // the piece tilted by +a has its handle up-left; the other is its mirror image
    scissorsPiece(ctx, a); scissorsPiece(ctx, -a); circ(ctx, px, py, 8, '#fff', DARK, 3); dot(ctx, px, py, DARK, 3);
    word(ctx, T('pivot point'), px, py + 46, SOFT, 15, 120, 'center'); word(ctx, T('training pad'), cx + 34, py - 24, SOFT, 15, 160, 'center');
    // the squeeze on the upper handle (10 N, given) and the blade force set on the slider (1.8 px per newton)
    const gx = px - 240 * Math.cos(a), gy = py - 240 * Math.sin(a) - 24; arrow(ctx, gx, gy - 46, gx, gy - 4, HANDC, 4);
    txt(ctx, '10 N', gx + 14, gy - 26, HANDC, 16);
    const F = clamp(v, 0, 80) * 1.8; if (F > 2) arrow(ctx, cx, py + 22 + F, cx, py + 20, FORCE, 4);
    // the distances along the handles and blades (given data): 8 cm to the grip, 2 cm to the cut point
    const hx = px - 8 * cm; dim(ctx, hx, 482, px, 482, '8 cm', -1); dim(ctx, px, 482, cx, 482, '2 cm', -1);
    line(ctx, hx, py - 240 * Math.sin(a) + 26, hx, 488, '#d6d1ea', 1.4); line(ctx, px, py + 54, px, 488, '#d6d1ea', 1.4); };

  /* ---- a box trainer: a closed box with a keyhole port in its lid and a camera port; slow drifting dots inside ---- */
  const boxTrainer = (ctx, x, y, w, h, portX) => { const t = now();
    ctx.fillStyle = '#eef1f7'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#dde2ec'; ctx.fillRect(x + 3, y + 3, w - 6, 14);
    pad(ctx, x + 30, y + h - 42, w - 60, 26);
    // slow drifting dots (the gas inside a real trainer is only suggested; same motion for every value)
    ctx.save(); ctx.beginPath(); ctx.rect(x + 6, y + 20, w - 12, h - 66); ctx.clip(); ctx.fillStyle = 'rgba(123,92,255,.16)';
    SEED.slice(0, 18).forEach(([a, b, p]) => { const px = x + 10 + mod(a * (w - 20) + t * 9 * (0.6 + b), w - 20), py = y + 26 + b * (h - 80) + 6 * Math.sin(t * 0.8 + p); ctx.beginPath(); ctx.arc(px, py, 4, 0, TAU); ctx.fill(); });
    ctx.restore();
    // the port in the lid
    ctx.fillStyle = '#4b5670'; U.rr(ctx, portX - 16, y - 7, 32, 14, 5); ctx.fill(); circ(ctx, portX, y, 5, '#fff');
    return y; };
  // a straight keyhole instrument: grip (outside), shaft through the port, small jaws at the tip
  const instrument = (ctx, x0, y0, x1, y1, grip = true) => { const a = Math.atan2(y1 - y0, x1 - x0);
    line(ctx, x0, y0, x1, y1, STEEL, 6); line(ctx, x0, y0, x1, y1, STEEL2, 2);
    // jaws
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(14, -6); ctx.lineTo(14, -1); ctx.lineTo(0, 0); ctx.moveTo(0, 0); ctx.lineTo(14, 1); ctx.lineTo(14, 6); ctx.lineTo(0, 4); ctx.fill(); ctx.restore();
    if (grip) { ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); ctx.fillStyle = '#6a7390'; U.rr(ctx, -34, -10, 38, 20, 7); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); circ(ctx, -42, 12, 9, null, '#6a7390', 4); ctx.restore(); } };
  // R2: the trainer, a tilted instrument, the hand's push to the right, and a ? at the tip
  const r2 = ctx => { const t = now();
    panel(ctx, 24, 104, 476, 400);
    const lidY = boxTrainer(ctx, 60, 280, 404, 200, 262); word(ctx, T('training box'), 78, lidY + 40, SOFT, 15, 150);
    // a camera through a second port, its light cone sweeping slowly over the pad (neutral)
    const camX = 400, sw = 0.12 * Math.sin(t * 0.5); line(ctx, camX + 18, lidY - 52, camX - 30, lidY + 70, '#4b5670', 7); circ(ctx, camX - 30, lidY + 70, 6, '#4b5670'); ctx.fillStyle = '#4b5670'; U.rr(ctx, camX - 16, lidY - 7, 32, 14, 5); ctx.fill();
    ctx.save(); ctx.fillStyle = 'rgba(255,214,102,.22)'; ctx.beginPath(); ctx.moveTo(camX - 30, lidY + 70); const ca = 1.95 + sw; ctx.lineTo(camX - 30 + 150 * Math.cos(ca - 0.28), lidY + 70 + 150 * Math.sin(ca - 0.28)); ctx.lineTo(camX - 30 + 150 * Math.cos(ca + 0.28), lidY + 70 + 150 * Math.sin(ca + 0.28)); ctx.closePath(); ctx.fill(); ctx.restore();
    // the instrument through the port at (262, lidY): tilted a little, handle up-left, tip down-right
    const ang = 1.33, Lout = 110, Lin = 150, hx = 262 - Lout * Math.cos(ang), hy = lidY - Lout * Math.sin(ang), tx = 262 + Lin * Math.cos(ang), ty = lidY + Lin * Math.sin(ang);
    instrument(ctx, hx, hy, tx, ty); circ(ctx, 262, lidY, 9, null, MOVE, 2.5);
    word(ctx, T('port (pivot)'), 290, lidY - 16, MOVE, 14, 150);
    // the hand's push (given): an arrow to the right at the grip
    arrow(ctx, hx + 10, hy - 26, hx + 80, hy - 26, HANDC, 4); word(ctx, T('your hand'), hx - 30, hy - 20, HANDC, 15, 150, 'right');
    txt(ctx, '?', tx + 36, ty + 2 + 2 * Math.sin(t * 1.4), SOFT, 26, 'center'); word(ctx, T('instrument tip'), tx - 22, ty + 4, SOFT, 14, 130, 'right'); };
  // R3: the instrument upright through the port (9 px per cm): 20 cm outside, 10 cm inside; hand moves 4 cm (given),
  // the tip arrow shows the slider value
  const r3 = (ctx, v) => { const X = 380, lidY = 320, cm = 9;
    boxTrainer(ctx, 170, lidY, 420, 160, X);
    instrument(ctx, X, lidY - 20 * cm, X, lidY + 10 * cm); circ(ctx, X, lidY, 9, null, MOVE, 2.5);
    word(ctx, T('port (pivot)'), X + 26, lidY - 12, MOVE, 14, 150);
    dim(ctx, X - 70, lidY - 20 * cm, X - 70, lidY, '', 1); dim(ctx, X - 70, lidY, X - 70, lidY + 10 * cm, '', 1);
    txt(ctx, '20 cm', X - 82, lidY - 10 * cm + 5, INK, 15, 'right'); txt(ctx, '10 cm', X - 82, lidY + 5 * cm + 5, INK, 15, 'right');
    // hand movement (given) and the tip movement on the slider, both at 9 px per cm
    const hy = lidY - 20 * cm - 4; arrow(ctx, X + 20, hy, X + 20 + 4 * cm, hy, HANDC, 4); txt(ctx, '4 cm', X + 20 + 4 * cm + 10, hy + 6, HANDC, 15);
    word(ctx, T('your hand'), X + 20, hy - 14, HANDC, 15, 150);
    const d = clamp(v, 0, 8) * cm, ty = lidY + 10 * cm + 2; if (d > 1) arrow(ctx, X - 2, ty, X - 2 - d, ty, MOVE, 4); else dot(ctx, X, ty, MOVE, 4);
    word(ctx, T('instrument tip'), X + 22, ty + 6, MOVE, 15, 160); };

  /* ---- R4 and R5: the robot console and the robot arm ---- */
  const console_ = (ctx, x, y, t) => { ctx.fillStyle = '#e4e8f1'; U.rr(ctx, x, y, 200, 170, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    // viewer with a slow scan line
    ctx.fillStyle = '#2d3550'; U.rr(ctx, x + 30, y + 16, 140, 50, 10); ctx.fill(); const sy = y + 20 + mod(t * 14, 42); line(ctx, x + 36, sy, x + 164, sy, 'rgba(160,190,255,.45)', 2);
    ctx.fillStyle = '#fff'; U.rr(ctx, x + 64, y + 84, 72, 30, 8); ctx.fill(); ctx.strokeStyle = MOVE; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, '5 : 1', x + 100, y + 105, MOVE, 17, 'center'); };
  const robotArm = (ctx, bx, by, tipX, tipY, t) => { // base on the floor, two links down to the tip over the pad
    ctx.fillStyle = '#c9cfdb'; U.rr(ctx, bx - 28, by - 14, 56, 30, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const jx = bx, jy = by - 150, kx = tipX + 50, ky = tipY - 120;
    line(ctx, bx, by - 14, jx, jy, '#9aa3b8', 14); line(ctx, jx, jy, kx, ky, '#9aa3b8', 12); circ(ctx, jx, jy, 11, '#fff', DARK, 2.5); circ(ctx, kx, ky, 9, '#fff', DARK, 2.5);
    circ(ctx, jx, jy, 4, 0.5 + 0.5 * Math.sin(t * 1.5) > 0.5 ? '#7fd1a0' : '#b8e6c8');
    instrument(ctx, kx, ky, tipX, tipY, false); };
  const r4 = (ctx, v) => { const t = now();
    console_(ctx, 40, 150, t);
    // the hand controller below the console: a grip with the hand's 5 cm movement (12 px per cm)
    const gx = 110, gy = 380; ctx.fillStyle = '#6a7390'; U.rr(ctx, gx - 16, gy - 12, 32, 24, 8); ctx.fill(); line(ctx, gx, gy + 12, gx, gy + 50, DARK, 4); ctx.fillStyle = '#c9cfdb'; U.rr(ctx, gx - 40, gy + 48, 80, 14, 5); ctx.fill();
    arrow(ctx, gx - 30, gy - 30, gx - 30 + 5 * 12, gy - 30, HANDC, 4); txt(ctx, '5 cm', gx + 40, gy - 24, HANDC, 15);
    word(ctx, T('surgeon console'), 140, 140, SOFT, 15, 200, 'center');
    // the data link (neutral moving dashes)
    flowLine(ctx, 240, 250, 400, 250, '#b3aad6', 3); flowLine(ctx, 400, 250, 400, 430, '#b3aad6', 3);
    // robot arm over a training pad; the tip arrow is the slider value (12 px per cm)
    pad(ctx, 490, 440, 200, 26); robotArm(ctx, 450, 440, 560, 420, t);
    word(ctx, T('robot arm'), 450, 486, SOFT, 15, 120, 'center');
    const d = clamp(v, 0, 10) * 12; if (d > 1) arrow(ctx, 566, 404, 566 + d, 404, MOVE, 4); else dot(ctx, 566, 404, MOVE, 4); };
  // R5: two traces scrolling at the same speed: the hand's tremor (1 mm amplitude, given) and the tip's shake (slider)
  const trace = (ctx, x, y, w, h, ampPx, col, ph) => { const t = now();
    ctx.fillStyle = '#fbfbfe'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    const cy = y + h / 2; line(ctx, x + 10, cy, x + w - 10, cy, '#e3e0ef', 1.5);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
    for (let px = x + 10; px <= x + w - 10; px += 3) { const s = (px - x) * 0.09 - t * 2.2 + ph; const yy = cy - ampPx * (0.8 * Math.sin(s) + 0.2 * Math.sin(2.3 * s + 1)); px === x + 10 ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy); }
    ctx.stroke(); ctx.restore(); };
  const r5 = (ctx, v) => { const A = 30;   // 30 px per mm, the same scale for both traces
    word(ctx, T('your hand'), 40, 140, HANDC, 15, 200); trace(ctx, 40, 150, 560, 130, A, HANDC, 0);
    dim(ctx, 620, 215, 620, 215 - A, '', -1); txt(ctx, '1 mm', 634, 206, INK, 15);
    ctx.fillStyle = '#fff'; U.rr(ctx, 270, 292, 100, 34, 9); ctx.fill(); ctx.strokeStyle = MOVE; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, '5 : 1', 320, 315, MOVE, 17, 'center');
    arrow(ctx, 230, 286, 230, 336, '#b3aad6', 3); arrow(ctx, 410, 286, 410, 336, '#b3aad6', 3);
    word(ctx, T('instrument tip'), 40, 352, MOVE, 15, 200); trace(ctx, 40, 362, 560, 130, clamp(v, 0, 2) * A, MOVE, 0); };

  /* ---- R6: a plain body outline on a scale and a measuring cylinder ---- */
  const body = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#e7e3f3'; ctx.strokeStyle = '#9d95bd'; ctx.lineWidth = 2.5 / s;
    ctx.beginPath(); ctx.arc(0, -150, 22, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, -120); ctx.quadraticCurveTo(-46, -118, -52, -96); ctx.lineTo(-64, -20); ctx.lineTo(-50, -16); ctx.lineTo(-36, -80); ctx.lineTo(-34, -10);
    ctx.lineTo(-30, 90); ctx.lineTo(-10, 90); ctx.lineTo(-4, 0); ctx.lineTo(4, 0); ctx.lineTo(10, 90); ctx.lineTo(30, 90); ctx.lineTo(34, -10); ctx.lineTo(36, -80); ctx.lineTo(50, -16);
    ctx.lineTo(64, -20); ctx.lineTo(52, -96); ctx.quadraticCurveTo(46, -118, 30, -120); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
  const r6 = (ctx, v) => { const t = now();
    // the outline stands on a scale that reads the given 60 kg
    body(ctx, 150, 330, 1 + 0.012 * Math.sin(t * 1.2)); ctx.fillStyle = '#c9cfdb'; U.rr(ctx, 80, 424, 140, 22, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2d3550'; U.rr(ctx, 118, 450, 64, 26, 6); ctx.fill(); txt(ctx, '60 kg', 150, 469, '#bfe3ff', 15, 'center');
    // key: 1 kg → about 70 mL (given)
    panel(ctx, 260, 150, 170, 70, 12); ctx.fillStyle = '#c9cfdb'; ctx.fillRect(276, 172, 26, 26); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(276, 172, 26, 26);
    txt(ctx, '1 kg', 289, 214, SOFT, 12, 'center'); arrow(ctx, 310, 185, 338, 185, SOFT, 2.5, 9); txt(ctx, '≈ 70 mL', 384, 191, INK, 15, 'center');
    // the measuring cylinder: 0 to 8000 mL over 300 px; the liquid level is the slider value; the surface ripples gently
    const x = 500, w = 90, yb = 470, H = 300, lvl = clamp(v, 0, 8000) / 8000 * H;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(x, yb - H - 14, w, H + 14);
    if (lvl > 0.5) { ctx.fillStyle = '#c6b6ef'; ctx.beginPath(); ctx.moveTo(x, yb); for (let px = x; px <= x + w; px += 3) ctx.lineTo(px, yb - lvl + 2.2 * Math.sin((px - x) * 0.12 + t * 2) * Math.min(1, lvl / 10)); ctx.lineTo(x + w, yb); ctx.closePath(); ctx.fill(); }
    // a soft reflection gliding slowly down the glass (the same for every value)
    const gy = yb - H + mod(t * 40, H + 40) - 30; ctx.save(); ctx.beginPath(); ctx.rect(x, yb - H - 14, w, H + 14); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x + 10, gy, 10, 46); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, yb - H - 14); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yb - H - 14); ctx.stroke();
    line(ctx, x - 16, yb + 2, x + w + 16, yb + 2, DARK, 5);
    for (let k = 0; k <= 16; k++) { const yy = yb - k * H / 16, major = k % 2 === 0; line(ctx, x + w, yy, x + w - (major ? 22 : 12), yy, DARK, major ? 2 : 1.3); if (major && k) txt(ctx, String(k * 500), x + w + 10, yy + 5, SOFT, 13); }
    txt(ctx, 'mL', x + w + 10, yb - H - 18, SOFT, 13); };

  /* ---- option boxes on the right that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- R7: two training pads: one long marked line (open) and three small port rings (keyhole); a slow clock ---- */
  const r7 = ctx => { const t = now();
    panel(ctx, 24, 104, 476, 400);
    [[60, T('open surgery')], [280, T('keyhole surgery')]].forEach(([x, s], i) => { word(ctx, s, x + 90, 138, INK, 17, 170, 'center'); pad(ctx, x, 156, 180, 220); });
    // open: one long dashed marking line on the pad, a marker pen gliding along beside it
    ctx.save(); ctx.strokeStyle = '#6a7390'; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.moveTo(150, 180); ctx.lineTo(150, 352); ctx.stroke(); ctx.restore();
    const my = 250 + 60 * Math.sin(t * 0.6); line(ctx, 162, my - 2, 196, my - 40, '#6a7390', 6); circ(ctx, 160, my, 3, DARK);
    // keyhole: three small port rings and instrument shafts (gently bobbing)
    [[330, 210], [410, 210], [370, 320]].forEach(([x, y], i) => { circ(ctx, x, y, 9, '#fff', '#4b5670', 4); const b = 3 * Math.sin(t * 1.2 + i * 2); line(ctx, x, y - 6 + b, x + (i === 2 ? 0 : (i ? 22 : -22)), y - 50 + b, STEEL, 5); });
    // a training clock under the pads
    const cx = 262, cy = 444; circ(ctx, cx, cy, 34, '#fff', DARK, 3); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, cx + 27 * Math.cos(a), cy + 27 * Math.sin(a), cx + 31 * Math.cos(a), cy + 31 * Math.sin(a), DARK, 2); }
    const am = -Math.PI / 2 + t * 0.5, ah = -Math.PI / 2 + t * 0.04 + 1; line(ctx, cx, cy, cx + 23 * Math.cos(am), cy + 23 * Math.sin(am), DARK, 2.5); line(ctx, cx, cy, cx + 14 * Math.cos(ah), cy + 14 * Math.sin(ah), DARK, 3.5); dot(ctx, cx, cy, DARK, 4); };

  /* ---- R8: a lab dish whose dots are the slider value, a stopwatch for the given 2 hours, a sterile tray ---- */
  const GA = Math.PI * (3 - Math.sqrt(5));
  const r8 = (ctx, v) => { const t = now(), cx = 420, cy = 320, R = 150, n = Math.round(clamp(v, 0, 150));
    circ(ctx, cx, cy, R + 10, '#f4f6fb', DARK, 3); circ(ctx, cx, cy, R, '#fbf6e4', '#d8cfa8', 2);
    for (let i = 0; i < n; i++) { const r = (R - 12) * Math.sqrt((i + 0.5) / 150), a = i * GA, j = 1.5 * Math.sin(t * 1.1 + i * 0.7);
      circ(ctx, cx + r * Math.cos(a) + j, cy + r * Math.sin(a) + 1.5 * Math.cos(t * 0.9 + i), 5.5, '#8fc59c', '#5f9a6d', 1.5); }
    // stopwatch: one slow turn of the hand stands for the 2 hours in the mission
    const sx = 130, sy = 260; circ(ctx, sx, sy, 62, '#fff', DARK, 4); ctx.fillStyle = DARK; U.rr(ctx, sx - 10, sy - 80, 20, 14, 4); ctx.fill();
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, sx + 52 * Math.cos(a), sy + 52 * Math.sin(a), sx + 58 * Math.cos(a), sy + 58 * Math.sin(a), DARK, 2); }
    const a = -Math.PI / 2 + mod(t * 0.35, TAU); line(ctx, sx, sy, sx + 46 * Math.cos(a), sy + 46 * Math.sin(a), FORCE, 3); dot(ctx, sx, sy, DARK, 5);
    txt(ctx, '2 h', sx, sy + 92, INK, 18, 'center');
    // a covered sterile tray
    ctx.fillStyle = '#dfe7f3'; U.rr(ctx, 60, 400, 150, 60, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#b9d3ee'; U.rr(ctx, 70, 392, 130, 16, 6); ctx.fill(); ctx.stroke(); };

  /* ================= H157 · Career Case File: Surgery Lab ================= */
  G('w-med')('H157', 'cssurgery', '🩺', 'Surgery Lab', 'Lever: F₁ × d₁ = F₂ × d₂;  Keyhole pivot: tip move = hand move × inside ÷ outside',
    'Surgery is a team job that rests on physics and biology as much as on skill. Residents practise for many hours in simulation labs, on foam training pads and box trainers, long before they work with patients. Many instruments are machines built around a pivot, where forces and movements trade off against each other according to the distance from that pivot. Robots, cameras and sterile routines add further rules that the whole team must understand. Scissors are a first-class lever: the squeeze on the handles times its distance from the pivot equals the cutting force times the blade distance, so cutting close to the pivot gives a bigger force. In <b>keyhole</b> (laparoscopic) surgery a long instrument passes through a small port in the body wall, which acts as a pivot: the tip moves opposite to the hand, scaled by the inside length ÷ the outside length. A surgical robot divides each hand movement by a set <b>motion scaling</b> ratio, which also shrinks the hand\'s natural tremor, and it keeps the tip moving the same way as the hand. Teams estimate an adult\'s blood volume roughly as about 70 mL per kilogram of body mass, only as an approximate figure. Bacteria that double every 20 minutes grow exponentially, which is why instruments are sterilised.',
    'scissors: F_hand × d_hand = F_blade × d_blade      keyhole tip move = hand move × (inside ÷ outside), opposite way      robot: tip = hand ÷ scaling      blood volume ≈ 70 mL/kg × mass      N = N₀ × 2^(t ÷ doubling time)',
    'For a lever, multiply each force by its distance from the pivot: the two products are equal. For a keyhole instrument, the ends move in opposite directions and in proportion to their distances from the port. For a robot, divide the hand movement by the scaling number. For doubling, count how many doubling times fit into the time given.',
    'Open a pair of kitchen scissors and cut a strip of card, first near the tips of the blades and then close to the pivot. Where is it easier? Then push a pencil through a hole in a cardboard box lid and move the top end to the right: which way does the bottom end go?',
    [ pic('Case file: the scissors lever', '<b>Case file:</b> you are a <b>surgical resident</b> in a simulation lab, practising on foam training pads. Surgical scissors are a <b>first-class lever</b> with the pivot between the handles and the blades. Your hand squeezes the handles with <b>10 N</b> at <b>8 cm</b> from the pivot, and the blades cut the pad <b>2 cm</b> from the pivot. What force do the blades press on the pad?', 40, [0, 80, 5, 'force at the blades (N)'],
        'Moments balance about the pivot: 10 N × 8 cm = F × 2 cm, so F = 80 ÷ 2 = 40 N. Cutting close to the pivot turns a gentle squeeze into a force 4 times larger.', r1),
      chp('Keyhole: which way?', 'In <b>keyhole</b> surgery a long straight instrument passes through a small port, and the port acts as a <b>pivot</b>. In the box trainer you move the handle outside the box to the <b>right</b>. Which way does the tip inside the box move?', ['Tip moves right', 'Tip stays still', 'Tip moves left', 'Tip moves up'], 3,
        'The shaft is a rigid rod turning about the port, so its two ends move in opposite directions: handle right, tip left. Residents practise for hours on box trainers to get used to this mirror effect.', r2),
      pic('Keyhole: how far?', 'The instrument has <b>20 cm</b> of shaft outside the port and <b>10 cm</b> inside. You move the handle <b>4 cm</b> sideways. How far does the tip move?', 2, [0, 8, 0.5, 'tip movement (cm)'],
        'Both ends turn through the same small angle, so each moves in proportion to its distance from the pivot: tip = 4 cm × 10 ÷ 20 = 2 cm, the opposite way. A short inside length makes the tip move less than the hand, which helps precision.', r3),
      pic('Robot motion scaling', 'At the <b>robot console</b> the surgeon\'s hand controls drive the instruments through a computer. With <b>5 : 1</b> motion scaling, every hand movement is divided by 5. You move the controller <b>5 cm</b>. How far does the instrument tip move?', 1, [0, 10, 0.5, 'robot tip movement (cm)'],
        'tip movement = 5 cm ÷ 5 = 1 cm. Large, comfortable hand movements become small, precise movements at the tip, and the robot keeps the tip moving the same way as the hand.', r4),
      pic('Steadier than a hand', 'Every hand has a tiny natural <b>tremor</b>. Yours makes the controller shake by about <b>1 mm</b>. With the same <b>5 : 1</b> scaling, how big is the shake at the instrument tip, in millimetres?', 0.2, [0, 2, 0.1, 'tip shake (mm)'],
        '1 mm ÷ 5 = 0.2 mm. Scaling shrinks the tremor along with every other movement, and robot systems also filter out fast shaking, so the tip is steadier than a hand alone.', r5),
      pic('Blood volume estimate', 'Before a long operation in your case file, the team makes a rough estimate of the <b>blood volume</b>. A common approximate figure for adults is about <b>70 mL</b> per kilogram of body mass. Estimate it for an adult of <b>60 kg</b>, in millilitres.', 4200, [0, 8000, 100, 'blood volume (mL)'],
        '60 kg × 70 mL per kg = 4200 mL, about 4.2 litres. It is only an approximate adult figure: real values vary with age, body build and health, so the team treats it as a starting estimate.', r6),
      chp('Keyhole or open?', 'Your team compares <b>keyhole</b> (laparoscopic) surgery with <b>open</b> surgery for a routine operation. Which summary is fair?', ['Larger cuts and faster recovery', 'Smaller cuts, more training needed', 'Smaller cuts, no extra training', 'Same cuts, but no camera needed'], 2,
        'Keyhole surgery uses a few small ports instead of one long opening, so patients usually recover faster, but it needs special training, a camera and a longer setup. The other view: open surgery is still chosen when the area is large or complex, when the surgeon must see or feel more, or in some emergencies.', r7),
      pic('Lesson: why sterile?', 'The lesson behind every sterile routine: in warm, ideal conditions some bacteria can <b>double</b> every <b>20 minutes</b>. If <b>1</b> bacterium lands on an unsterile instrument, how many could there be after <b>2 hours</b>?', 64, [0, 150, 1, 'bacteria after 2 hours'],
        '2 hours = 120 minutes = 6 doublings of 20 minutes, so 1 × 2⁶ = 64. Growth that keeps doubling soon becomes huge, which is why instruments are sterilised and operating-room nurses guard the sterile field.', r8) ]);
})();
