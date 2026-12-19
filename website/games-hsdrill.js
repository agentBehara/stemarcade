/* ================= HIGH SCHOOL · Real world · Hand drill teardown (syllabus topic H114) =================
   A mains hand drill taken apart along its axis: bit, chuck, spindle and front bearing, gearbox, armature (rotor) inside
   the stator, commutator with two carbon brushes, cooling fan and rear bearing, with the pistol grip, trigger and cable.
   The parts slide apart and back together in a slow loop; the armature, commutator and fan spin, and the chuck and bit
   turn ten times slower, as the 10 : 1 gearbox makes them. A front view of the two-stage gearbox (10 → 25 teeth, then
   10 → 40 teeth: 2.5 × 4 = 10) meshes at the true ratio.
   Eight rounds: gear reduction 30 000 rpm → 3000 rpm, torque × 10 less 10 % losses, spindle power P = τω, cutting speed
   v = πdN, what the carbon brushes do, why the fan sits on the motor shaft, input current I = P ÷ V, and what the
   trigger controls. Placed in Real World → Technology. No mains repair steps: the notes say to unplug and never open it. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Power Tools · The Hand Drill';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', COPPER = '#c7793a', CU2 = '#e4a066', CARBON = '#3b3f4c', SHELL = '#8a8fa8';
  const FONT = sz => '800 ' + sz + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  // visual speeds (rad/s on screen): the armature turns once every 1.7 s, the spindle ten times slower (the true 10 : 1 ratio)
  const W_ARM = TAU * 0.6, W_SPIN = W_ARM / 10;
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 4, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // curved arrow round (x, y) from angle a0 through `span` radians (positive = clockwise on screen)
  const arcArrow = (ctx, x, y, R, a0, span, col, lw = 4) => { if (Math.abs(span) < 0.05) return; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, R, a0, a0 + span, span < 0); ctx.stroke();
    const a1 = a0 + span, ex = x + R * Math.cos(a1), ey = y + R * Math.sin(a1), d = Math.sign(span), tx = -Math.sin(a1) * d, ty = Math.cos(a1) * d, h = 13;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + tx * h * 0.7, ey + ty * h * 0.7); ctx.lineTo(ex - tx * h * 0.5 + Math.cos(a1) * h * 0.55, ey - ty * h * 0.5 + Math.sin(a1) * h * 0.55);
    ctx.lineTo(ex - tx * h * 0.5 - Math.cos(a1) * h * 0.55, ey - ty * h * 0.5 - Math.sin(a1) * h * 0.55); ctx.closePath(); ctx.fill(); };
  // a part label with a thin leader line; side 'r' puts the text right of (lx, ly), 'l' left of it; long labels wrap inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x, y, col = VIO, gap = 28) => list.forEach((s, i) => txt(ctx, s, x, y + i * gap, col, 19));

  /* ---- stripes on a turning cylinder seen side-on: n lines at angles phase + 2πk/n, drawn on the near half only ---- */
  const stripes = (ctx, x0, x1, r, n, phase, col, lw = 2) => { for (let k = 0; k < n; k++) { const th = phase + k * TAU / n, c = Math.cos(th); if (c < 0.08) continue;
    const y = r * Math.sin(th); ctx.globalAlpha = 0.35 + 0.65 * c; line(ctx, x0, y, x1, y, col, lw); } ctx.globalAlpha = 1; };
  // the twist drill bit, tip at x0, shank ending at x1: two helical flutes that drift as the bit turns
  const bit = (ctx, x0, x1, r, phase) => { ctx.fillStyle = '#b9bfcc'; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 9, -r); ctx.lineTo(x1, -r); ctx.lineTo(x1, r); ctx.lineTo(x0 + 9, r); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6f7688'; ctx.lineWidth = 1.5; ctx.stroke();
    for (let f = 0; f < 2; f++) { ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2.2; let on = false; ctx.beginPath();
      for (let x = x0 + 9; x <= x1 - 18; x += 2) { const th = phase + f * Math.PI + (x - x0) * 0.16, vis = Math.cos(th) > 0, y = r * Math.sin(th);
        if (vis) { on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } else on = false; } ctx.stroke(); } };

  /* ---- the drill seen from the side, housing removed; spindle axis on y = 0, chuck to the left ----
     drawn in local units around (X0, Y0) at scale s. o.ex: run the slow teardown loop (parts slide apart and back);
     o.wood: a wooden block on the bit tip with chips riding out along the flutes. Returns canvas points of the parts. */
  const explodeAt = t => { const u = (t % 10) / 10; return u < 0.15 ? 0 : u < 0.4 ? ease((u - 0.15) / 0.25) : u < 0.75 ? 1 : ease(1 - (u - 0.75) / 0.25); };
  const drill = (ctx, X0, Y0, s, o = {}) => { const t = now(), e = o.ex ? explodeAt(t) : 0, aA = t * W_ARM, aS = t * W_SPIN;
    const off = { bit:-48 * e, chuck:-32 * e, spin:-18 * e, gbox:-6 * e, arm:0, stat:30 * e, comm:12 * e, brush:24 * e, fan:26 * e, rear:38 * e };
    const P = (x, y) => [X0 + s * x, Y0 + s * y];
    ctx.save(); ctx.translate(X0, Y0); ctx.scale(s, s);
    // the housing outline (dashed) where the shell was, with the pistol grip
    ctx.setLineDash([7, 6]); ctx.strokeStyle = '#b4b9c8'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(-114, -22); ctx.lineTo(-104, -36); ctx.lineTo(-48, -40); ctx.lineTo(-40, -50); ctx.lineTo(120, -50); ctx.quadraticCurveTo(142, -50, 142, -24); ctx.lineTo(142, 26); ctx.quadraticCurveTo(142, 50, 112, 50);
    ctx.lineTo(104, 50); ctx.lineTo(84, 168); ctx.lineTo(26, 168); ctx.lineTo(40, 50); ctx.lineTo(-40, 50); ctx.lineTo(-48, 40); ctx.lineTo(-104, 36); ctx.lineTo(-114, 22); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    // mains cable out of the bottom of the grip
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(55, 168); ctx.quadraticCurveTo(50, 196, 20, 204); ctx.stroke();
    // trigger with its speed wheel, and the forward/reverse slide just above it
    ctx.save(); ctx.translate(36, 78); box(ctx, -12, -14, 14, 34, '#2f3445', null, 5); circ(ctx, -5, -20, 5, '#7d8496'); ctx.restore();
    box(ctx, 44, 54, 18, 8, '#7d8496', null, 3);
    // spindle shaft and front bearing
    ctx.save(); ctx.translate(off.spin, 0); box(ctx, -150, -6, 102, 12, '#aeb4c2', '#6f7688', 3, 1.5);
    box(ctx, -110, -17, 10, 34, '#dfe3ec', DARK, 3, 2); [-11, 11].forEach(y => circ(ctx, -105, y, 3.6, '#7d8496')); ctx.restore();
    // twist bit and the chuck that grips it
    ctx.save(); ctx.translate(off.bit, 0); bit(ctx, -258, -150, 5, aS); ctx.restore();
    ctx.save(); ctx.translate(off.chuck, 0); ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.moveTo(-162, -14); ctx.lineTo(-124, -23); ctx.lineTo(-124, 23); ctx.lineTo(-162, 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); stripes(ctx, -156, -130, 17, 10, aS, '#7d8496', 2); box(ctx, -168, -8, 7, 16, '#8f96a8', null, 2); ctx.restore();
    // gearbox casing (its gears are shown from the front in the inset pictures)
    ctx.save(); ctx.translate(off.gbox, 0); box(ctx, -100, -33, 52, 66, '#cfd4df', DARK, 6, 2.5); [[-92, -25], [-56, -25], [-92, 25], [-56, 25]].forEach(([x, y]) => circ(ctx, x, y, 3, '#8f96a8'));
    circ(ctx, -74, 0, 13, null, '#9aa1b2', 2); for (let k = 0; k < 10; k++) { const a = aA / 2.5 + k * TAU / 10; line(ctx, -74 + 13 * Math.cos(a), 13 * Math.sin(a), -74 + 17 * Math.cos(a), 17 * Math.sin(a), '#9aa1b2', 2); } ctx.restore();
    // armature shaft
    box(ctx, -48, -4.5, 176 + off.rear, 9, '#aeb4c2', '#6f7688', 3, 1.2);
    // stator halves with their field coils
    [-1, 1].forEach(d => { const y = d * (37 + off.stat); ctx.save(); ctx.translate(0, y); box(ctx, -46, -7, 112, 14, '#7d8496', DARK, 3, 1.5);
      box(ctx, -52, -5, 8, 10, COPPER, null, 2); box(ctx, 64, -5, 8, 10, COPPER, null, 2); ctx.restore(); });
    // armature: laminated core with copper windings turning
    box(ctx, -40, -26, 100, 52, '#a7adbd', DARK, 4, 2); stripes(ctx, -40, 60, 25, 8, aA, COPPER, 4); stripes(ctx, -40, 60, 25, 8, aA + 0.2, CU2, 1.5);
    ctx.fillStyle = COPPER; [-44, 64].forEach(x => { ctx.beginPath(); ctx.ellipse(x, 0, 5, 22, 0, 0, TAU); ctx.fill(); });
    // commutator (copper bars) and the two spring-loaded carbon brushes
    ctx.save(); ctx.translate(off.comm, 0); box(ctx, 66, -14, 20, 28, CU2, '#8a5a2b', 2, 1.5); stripes(ctx, 66, 86, 13.5, 12, aA, '#8a5a2b', 1.5);
    [-1, 1].forEach(d => { ctx.save(); ctx.translate(0, d * off.brush); const yb = d * 14; box(ctx, 70, d > 0 ? yb : yb - 15, 12, 15, CARBON, null, 2);
      box(ctx, 67, d > 0 ? yb + 15 : yb - 25, 18, 10, '#d8b65a', '#8a6d1f', 2, 1.2);
      ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k <= 6; k++) { const yy = yb + d * (25 + k * 2.2), xx = 76 + (k % 2 ? 4 : -4); k ? ctx.lineTo(xx, yy) : ctx.moveTo(76, yy); } ctx.stroke(); ctx.restore(); });
    ctx.restore();
    // cooling fan on the armature shaft
    ctx.save(); ctx.translate(off.fan, 0); box(ctx, 94, -30, 18, 60, 'rgba(220,226,238,.9)', '#7d8496', 4, 1.5); stripes(ctx, 94, 112, 28, 6, aA, '#5d6475', 3); circ(ctx, 103, 0, 7, '#7d8496'); ctx.restore();
    // rear bearing
    ctx.save(); ctx.translate(off.rear, 0); box(ctx, 118, -14, 11, 28, '#dfe3ec', DARK, 3, 2); [-8, 8].forEach(y => circ(ctx, 123.5, y, 3.2, '#7d8496')); ctx.restore();
    // a wooden block on the bit tip, with chips carried back along the flutes
    if (o.wood) { const wx = -262 + off.bit; ctx.fillStyle = '#d9b07a'; ctx.fillRect(wx - 46, -46, 50, 92); ctx.strokeStyle = '#a77b45'; ctx.lineWidth = 2; ctx.strokeRect(wx - 46, -46, 50, 92);
      for (let k = 0; k < 5; k++) line(ctx, wx - 42, -34 + k * 17, wx - 2, -30 + k * 17, '#c49762', 1.5);
      for (let k = 0; k < 6; k++) { const p = (t * 0.35 + k / 6) % 1, x = wx + 6 + p * 70, y = (k % 2 ? -1 : 1) * (6 + 10 * p) * (0.7 + 0.3 * Math.sin(t * 2 + k)); dot(ctx, x, y, '#c08a4c', 3.2 - 1.5 * p); } }
    ctx.restore();
    return { bit:P(-215 + off.bit, 0), chuck:P(-143 + off.chuck, -18), spindle:P(-117 + off.spin, 0), bearing:P(-105 + off.spin, -17), gearbox:P(-74 + off.gbox, -33),
      armature:P(10, -20), stator:P(10, -37 - off.stat - 7), comm:P(76 + off.comm, 13), brush:P(76 + off.comm, -22 - off.brush), fan:P(103 + off.fan, -30), rear:P(123 + off.rear, -14),
      trigger:P(30, 96), switch:P(53, 58), cable:P(30, 202) }; };

  /* ---- a gear seen from the front: z teeth, module m (pitch radius m·z/2), turned to angle th ---- */
  const gear = (ctx, x, y, z, m, th, fill, stroke) => { const r = m * z / 2, ro = r + m, ri = r - 1.25 * m, p = Math.PI / z; ctx.beginPath();
    for (let k = 0; k < z; k++) { const c = th + k * 2 * p; [[c - p, ri], [c - 0.55 * p, ri], [c - 0.32 * p, ro], [c + 0.32 * p, ro], [c + 0.55 * p, ri]].forEach(([a, R], j) => { const X = x + R * Math.cos(a), Y = y + R * Math.sin(a); (k || j) ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); circ(ctx, x, y, Math.max(3, m * 1.3), '#fff', stroke, 1.5); };
  /* the two-stage gearbox from the front: motor pinion (10) → gear (25), and on that shaft a pinion (10) → spindle gear (40).
     Teeth interleave at the contact line; turning speeds follow the tooth counts. Gear 2 sits at (cx, cy). */
  const M = 3, D2 = Math.PI / 180;
  const gearbox = (ctx, cx, cy, o = {}) => { const a = now() * W_ARM, b1 = -50 * D2, b2 = 250 * D2;
    const g1x = cx + 75 * Math.cos(b1), g1y = cy + 75 * Math.sin(b1), p1x = g1x + 52.5 * Math.cos(b2), p1y = g1y + 52.5 * Math.sin(b2);
    const beta = Math.atan2(g1y - p1y, g1x - p1x), beta2 = Math.atan2(cy - g1y, cx - g1x), r1 = -a * 10 / 25;
    // back plane: motor pinion and the first gear; front plane: the small pinion on that shaft and the spindle gear
    gear(ctx, g1x, g1y, 25, M, beta + Math.PI + Math.PI / 25 + r1, '#b8bfcd', DARK);
    gear(ctx, p1x, p1y, 10, M, beta + a, '#e2c26f', '#8a6d1f');
    gear(ctx, cx, cy, 40, M, beta2 + Math.PI + Math.PI / 40 - r1 * 10 / 40, '#dfe3ec', DARK);
    gear(ctx, g1x, g1y, 10, M, beta2 + r1, '#e2c26f', '#8a6d1f');
    // a mark on each wheel so the turning is easy to follow
    const sp = r1 * 10 / 40; dot(ctx, cx + 48 * Math.cos(-sp - 1), cy + 48 * Math.sin(-sp - 1), RED, 4); dot(ctx, p1x + 9 * Math.cos(a), p1y + 9 * Math.sin(a), RED, 3);
    return { g2:[cx, cy], g1:[g1x, g1y], p1:[p1x, p1y] }; };
  const panel = (ctx, x, y, w, h, cap) => { ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); if (cap) txt(ctx, cap, x + w / 2, y + h - 12, SOFT, 14, 'center'); };
  // a round meter: 0…max across 240°, needle at v
  const meter = (ctx, x, y, R, v, max, ticks, unit) => { circ(ctx, x, y, R, '#fff', DARK, 3); const A0 = 150 * D2, SP = 240 * D2, ang = q => A0 + SP * clamp(q / max, 0, 1);
    ticks.forEach(q => { const a = ang(q); line(ctx, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); txt(ctx, String(q), x + (R - 27) * Math.cos(a), y + (R - 27) * Math.sin(a) + 5, SOFT, 12, 'center'); });
    const a = ang(v); line(ctx, x, y, x + (R - 14) * Math.cos(a), y + (R - 14) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, unit, x, y + R * 0.55, SOFT, 15, 'center'); };

  /* ---- four answer boxes on the right; long text shrinks to 17px, then wraps onto two lines ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let size = 20; ctx.font = FONT(size); while (size > 17 && ctx.measureText(s).width > w) { size--; ctx.font = FONT(size); }
    if (ctx.measureText(s).width <= w) { ctx.restore(); txt(ctx, s, x, y + 44, col, size); return; }
    const ws = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { ctx.font = FONT(sz); for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
      if (m <= w && (!best || m < best.m)) best = { a, b, m, sz }; } }
    if (!best) { ctx.font = FONT(12); const h = Math.ceil(s.length / 2); best = { a:s.slice(0, h), b:s.slice(h), sz:12 }; }
    ctx.restore(); txt(ctx, best.a, x, y + 33, col, best.sz); txt(ctx, best.b, x, y + 33 + best.sz + 5, col, best.sz); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); optText(ctx, T(o), 572, y, 344, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the drill coming apart, the gearbox meshing, and a speed dial set by the slider
  const r1 = (ctx, v) => { const p = drill(ctx, 320, 250, 1, { ex:true });
    tag(ctx, 'chuck', ...p.chuck, 150, 150, 'r'); tag(ctx, 'gearbox', ...p.gearbox, 260, 140, 'r'); tag(ctx, 'armature', ...p.armature, 390, 140, 'r');
    data(ctx, ['N = 30 000 rpm', '10 : 1'], 40, 452);
    panel(ctx, 545, 200, 160, 290, T('gearbox')); gearbox(ctx, 612, 380);
    meter(ctx, 822, 330, 92, v, 6000, [0, 2000, 4000, 6000], 'rpm'); };
  // R2: torque in at the motor pinion (fixed arrow), torque out at the spindle gear (arrow set by the slider)
  const r2 = (ctx, v) => { const p = drill(ctx, 300, 250, 1); tag(ctx, 'gearbox', ...p.gearbox, 240, 140, 'r'); tag(ctx, 'spindle', ...p.spindle, 120, 330, 'r');
    data(ctx, ['τ = 0.15 N·m', '10 : 1', 'η = 90 %'], 40, 420);
    panel(ctx, 560, 196, 380, 304, T('gearbox')); const g = gearbox(ctx, 740, 380);
    arcArrow(ctx, g.p1[0], g.p1[1], 30, 2.6, 1.7, ORG, 4); txt(ctx, 'τ', g.p1[0] - 52, g.p1[1] + 6, ORG, 20);
    arcArrow(ctx, g.g2[0], g.g2[1], 82, 0.3, clamp(v / 3, 0, 1) * 4.6, RED, 5); txt(ctx, '?', g.g2[0] + 100, g.g2[1] + 40, RED, 20); };
  // R3: drilling a block of wood; a power bar set by the slider
  const r3 = (ctx, v) => { const p = drill(ctx, 340, 250, 1, { wood:true }); tag(ctx, 'spindle', ...p.spindle, 160, 140, 'r'); tag(ctx, 'bit', ...p.bit, 70, 345, 'r');
    data(ctx, ['τ = 1.35 N·m', 'N = 3000 rpm', 'π ≈ 3.14'], 40, 420);
    const x = 790, y0 = 470, Hh = 260, f = clamp(v / 1000, 0, 1); box(ctx, x - 30, y0 - Hh, 60, Hh, '#fff', DARK, 8, 2.5);
    ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x - 26, y0 - 4 - (Hh - 8) * f, 52, (Hh - 8) * f);
    [0, 250, 500, 750, 1000].forEach(q => { const y = y0 - 4 - (Hh - 8) * q / 1000; line(ctx, x + 30, y, x + 40, y, DARK, 2); txt(ctx, String(q), x + 46, y + 5, SOFT, 13); });
    txt(ctx, 'P (W)', x, y0 + 26, SOFT, 15, 'center');
    // the spindle turning: a dot circling slowly beside the bar, at the spindle's on-screen speed
    const a = now() * W_SPIN * 4; circ(ctx, 640, 300, 40, '#eef0f6', DARK, 2); dot(ctx, 640 + 30 * Math.cos(a), 300 + 30 * Math.sin(a), RED, 6); circ(ctx, 640, 300, 6, DARK);
    arcArrow(ctx, 640, 300, 52, -2.2, 1.3, ORG, 3); txt(ctx, 'ω', 640, 375, ORG, 20, 'center'); };
  // R4: the bit seen end-on (8 mm across), turning; the cutting-edge speed arrow is set by the slider
  const r4 = (ctx, v) => { const p = drill(ctx, 340, 250, 1, { wood:true }); tag(ctx, 'bit', ...p.bit, 70, 345, 'r'); tag(ctx, 'chuck', ...p.chuck, 200, 140, 'r');
    data(ctx, ['d = 8 mm', 'N = 3000 rpm', 'π ≈ 3.14'], 40, 420);
    const x = 790, y = 340, R = 80, a = -now() * W_SPIN * 3; circ(ctx, x, y, R + 6, '#eef0f6', '#c3c8d6', 2);
    // the bit's face: two cutting lips and two flutes, turning (seen from the tip, it turns anticlockwise)
    circ(ctx, x, y, R, '#c9cfdc', DARK, 3);
    for (let k = 0; k < 2; k++) { const b = a + k * Math.PI; ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R, b + 0.2, b + 1.2); ctx.closePath(); ctx.fill();
      line(ctx, x - 8 * Math.cos(b), y - 8 * Math.sin(b), x + R * Math.cos(b + 0.2), y + R * Math.sin(b + 0.2), '#3f4456', 3); }
    circ(ctx, x, y, 6, DARK); line(ctx, x - R, y + R + 22, x + R, y + R + 22, SOFT, 2); line(ctx, x - R, y + R + 15, x - R, y + R + 29, SOFT, 2); line(ctx, x + R, y + R + 15, x + R, y + R + 29, SOFT, 2); txt(ctx, 'd', x, y + R + 44, SOFT, 16, 'center');
    const ex = x + R * Math.cos(a + 0.2), ey = y + R * Math.sin(a + 0.2), L = clamp(v / 150, 0, 1) * 70; dot(ctx, ex, ey, RED, 6);
    if (L > 3) arrow(ctx, ex, ey, ex + L * Math.sin(a + 0.2), ey - L * Math.cos(a + 0.2), RED, 3.5); txt(ctx, 'v', x - R - 22, y - R + 4, RED, 20, 'center'); };
  // R5: close-up of the commutator and brushes, armature turning; springs press the brushes on
  const r5 = ctx => { const t = now(), aA = t * W_ARM, cx = 260, cy = 290;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(2.6, 2.6);
    box(ctx, -80, -4.5, 160, 9, '#aeb4c2', '#6f7688', 2, 0.8);
    box(ctx, -80, -26, 50, 52, '#a7adbd', DARK, 3, 1); stripes(ctx, -80, -30, 25, 8, aA, COPPER, 3); stripes(ctx, -80, -30, 25, 8, aA + 0.2, CU2, 1);
    for (let k = 0; k < 8; k++) { const th = aA + k * TAU / 8; if (Math.cos(th) < 0.08) continue; const y0 = 25 * Math.sin(th), y1 = 13 * Math.sin(th + 0.25);
      ctx.globalAlpha = 0.4 + 0.6 * Math.cos(th); ctx.strokeStyle = COPPER; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-30, y0); ctx.bezierCurveTo(-18, y0, -12, y1, -4, y1); ctx.stroke(); } ctx.globalAlpha = 1;
    box(ctx, -4, -14, 40, 28, CU2, '#8a5a2b', 2, 1); stripes(ctx, -4, 36, 13.5, 12, aA, '#8a5a2b', 1);
    [-1, 1].forEach(d => { const yb = d * 14; box(ctx, 8, d > 0 ? yb : yb - 16, 14, 16, CARBON, null, 1.5);
      box(ctx, 5, d > 0 ? yb + 16 : yb - 26, 20, 10, '#d8b65a', '#8a6d1f', 1.5, 0.8);
      ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const yy = yb + d * (17 + k * 1.1), xx = 15 + (k % 2 ? 3 : -3); k ? ctx.lineTo(xx, yy) : ctx.moveTo(15, yy); } ctx.stroke();
      ctx.strokeStyle = '#d0473c'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(22, yb + d * 21); ctx.quadraticCurveTo(48, yb + d * 30, 60, yb + d * 44); ctx.stroke(); });
    ctx.restore();
    tag(ctx, 'carbon brushes', cx + 2.6 * 15, cy + 2.6 * 20, 60, 440, 'r', 160); tag(ctx, 'commutator', cx + 2.6 * 30, cy - 2.6 * 4, 395, 262, 'r', 100);
    tag(ctx, 'armature', cx - 2.6 * 55, cy - 2.6 * 22, 60, 150, 'r'); };
  // R6: the teardown loop, with the fan seen from the back turning with the armature
  const r6 = ctx => { const p = drill(ctx, 270, 230, 0.82, { ex:true }); tag(ctx, 'cooling fan', ...p.fan, 410, 140, 'r', 90); tag(ctx, 'armature', ...p.armature, 230, 132, 'r'); tag(ctx, 'stator', ...p.stator, 120, 132, 'r');
    tag(ctx, 'bearings', ...p.rear, 430, 290, 'r', 80);
    const x = 425, y = 410, R = 52, a = now() * W_ARM; circ(ctx, x, y, R + 6, '#eef0f6', '#c3c8d6', 2);
    for (let k = 0; k < 8; k++) { const b = a + k * TAU / 8; ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(x + 10 * Math.cos(b), y + 10 * Math.sin(b)); ctx.lineTo(x + R * Math.cos(b - 0.12), y + R * Math.sin(b - 0.12));
      ctx.quadraticCurveTo(x + (R + 4) * Math.cos(b + 0.12), y + (R + 4) * Math.sin(b + 0.12), x + R * Math.cos(b + 0.32), y + R * Math.sin(b + 0.32)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.2; ctx.stroke(); }
    circ(ctx, x, y, 11, DARK); };
  // R7: plug and cable; an AC ammeter needle set by the slider; charges in the cable rock back and forth (amplitude ∝ current)
  const r7 = (ctx, v) => { const p = drill(ctx, 330, 210, 0.9), t = now();
    const cab = [[p.cable[0], p.cable[1]], [200, 420], [120, 440], [70, 440]];
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(p.cable[0], p.cable[1]); ctx.quadraticCurveTo(200, 440, 70, 440); ctx.stroke();
    box(ctx, 34, 424, 36, 32, '#2f3445', null, 6); line(ctx, 34, 432, 22, 432, '#d8b65a', 4); line(ctx, 34, 448, 22, 448, '#d8b65a', 4);
    const amp = clamp(v / 10, 0, 1) * 14; for (let k = 0; k < 7; k++) { const q = 0.1 + k * 0.12, s = Math.sin(t * TAU * 0.5) * amp / 220, u = clamp(q + s, 0, 1), m = 1 - u;
      const bx = m * m * p.cable[0] + 2 * m * u * 200 + u * u * 70, by = m * m * p.cable[1] + 2 * m * u * 440 + u * u * 440; dot(ctx, bx, by, '#ffd24a', 3); }
    box(ctx, 380, 380, 132, 64, '#f4f6fb', DARK, 8, 2); txt(ctx, '600 W', 446, 406, INK, 18, 'center'); txt(ctx, '230 V ~', 446, 432, INK, 18, 'center');
    tag(ctx, 'trigger', ...p.trigger, 160, 318, 'r');
    meter(ctx, 790, 340, 105, v, 10, [0, 2, 4, 6, 8, 10], 'A ~'); };
  // R8: the grip and trigger in the teardown loop; the motor keeps turning
  const r8 = ctx => { const p = drill(ctx, 270, 220, 0.82, { ex:true }); tag(ctx, 'trigger', ...p.trigger, 120, 420, 'r'); tag(ctx, 'armature', ...p.armature, 230, 132, 'r'); tag(ctx, 'gearbox', ...p.gearbox, 100, 132, 'r');
    tag(ctx, 'carbon brushes', ...p.brush, 370, 140, 'r', 90); };

  /* ================= H114 · Hand drill teardown ================= */
  G('w-tech')('H114', 'hsdrill', '🔩', 'Hand Drill Teardown', 'Inside a Power Drill: Gears, P = τω, v = πdN',
    'A mains drill is an electric motor driving a gearbox. Current enters the spinning <b>armature</b> through two <b>carbon brushes</b> that rub on the <b>commutator</b>, which flips the current in each coil every half turn so the turning force keeps one direction; the <b>stator</b> makes the magnetic field. The motor spins very fast with little torque, so a <b>gearbox</b> divides the speed by its ratio and multiplies the torque by the same ratio, less the friction losses. The power at the spindle is <b>P = τω</b> with ω = 2π × rpm ÷ 60, and the edge of the bit cuts at <b>v = πdN</b>. A <b>fan</b> on the armature shaft cools the motor whenever it runs, <b>bearings</b> keep the shafts turning smoothly, and the <b>trigger</b> sets the motor speed. Always wear eye protection, unplug the drill before changing a bit, and never open a mains drill: inside parts can carry mains voltage.',
    'N out = N in ÷ ratio      τ out = τ in × ratio × efficiency      ω = 2π × rpm ÷ 60      P = τω      v = πdN      I = P ÷ V',
    'A gearbox divides the speed by its ratio and multiplies the torque by it (then take off the losses). Change rpm into rad/s with ω = 2π × rpm ÷ 60, and millimetres into metres before using v = πdN.',
    'With an adult and the drill unplugged, find the rating plate and work out the current it takes, I = P ÷ V. Mark the chuck with tape and count its turns in 10 seconds while an adult runs the drill slowly, wearing eye protection: then turns per minute = count × 6.',
    [ pic('Gear down', 'The motor of a hand drill spins at <b>30 000 rpm</b>. A <b>10 : 1</b> gearbox drives the spindle and chuck. Set the spindle speed in rpm.', 3000, [0, 6000, 100, 'spindle speed (rpm)'],
        'A 10 : 1 gearbox turns the output once for every 10 turns of the motor, so N = 30 000 ÷ 10 = 3000 rpm. In this drill it works in two steps: 10 → 25 teeth (2.5 : 1), then 10 → 40 teeth (4 : 1), and 2.5 × 4 = 10.', r1),
      pic('Torque up', 'The motor gives a torque of <b>0.15 N·m</b> into the <b>10 : 1</b> gearbox, and the gears are <b>90 %</b> efficient. Set the torque at the spindle in N·m.', 1.35, [0, 3, 0.05, 'spindle torque (N·m)'],
        'An ideal gearbox multiplies the torque by its ratio: 0.15 × 10 = 1.5 N·m. Friction takes 10 %, so τ = 1.5 × 0.9 = 1.35 N·m. The speed goes down 10 times while the torque goes up almost 10 times.', r2),
      pic('Power at the spindle', 'While drilling, the spindle gives a torque of <b>1.35 N·m</b> at <b>3000 rpm</b>. Find the power at the spindle, <b>P = τω</b>, in watts (π ≈ 3.14), to the nearest watt.', 424, [0, 1000, 1, 'spindle power (W)'],
        'ω = 2π × 3000 ÷ 60 = 2 × 3.14 × 50 = 314 rad/s, so P = τω = 1.35 × 314 ≈ 424 W. That is about 71 % of the 600 W the drill takes from the socket; the rest becomes heat.', r3),
      pic('Cutting speed', 'An <b>8 mm</b> bit turns at <b>3000 rpm</b>. How fast does its outer cutting edge move, <b>v = πdN</b>, in metres per minute (π ≈ 3.14), to the nearest whole number?', 75, [0, 150, 1, 'cutting speed (m/min)'],
        'Change 8 mm into 0.008 m. v = πdN = 3.14 × 0.008 × 3000 ≈ 75.4 m per minute, so about 75 m/min (1.26 m/s). The centre of the bit hardly moves, which is why the edge does the cutting.', r4),
      chp('Carbon brushes', 'Two small <b>carbon brushes</b> are pressed by springs onto the <b>commutator</b> at the end of the armature. What do they do?', ['They sweep dust out of the motor', 'Carry current into the spinning armature', 'Make the magnetic field of the stator', 'Hold the armature centred, like bearings'], 2,
        'The armature spins, so its coils cannot be joined to fixed wires. The brushes slide on the commutator and carry the current into the coils, and the commutator flips the current every half turn. Carbon conducts, is slippery and wears away slowly, so worn brushes are a normal service part.', r5),
      chp('The cooling fan', 'The <b>cooling fan</b> sits on the armature shaft itself, not on a motor of its own. Why put it there?', ['To blow the dust out of the hole', 'To push the drill forward into the wall', 'To cool the chuck and the drill bit', 'It turns with the motor, cooling it as it runs'], 4,
        'About 30 % of the input power becomes heat in the windings, brushes and bearings. A fan on the same shaft turns whenever the motor turns and pulls air through the vents over the coils, with no extra motor or switch. If the drill is stalled the fan slows too, so a stalled drill overheats quickly.', r6),
      pic('Current from the socket', 'The rating plate says <b>600 W</b> and <b>230 V</b>. Set the current the drill takes from the socket at full power, <b>I = P ÷ V</b>, to one decimal place.', 2.6, [0, 10, 0.1, 'current (A)'],
        'I = P ÷ V = 600 ÷ 230 ≈ 2.6 A. An ordinary socket and a thin cable can carry this current easily.', r7),
      chp('The trigger', 'You squeeze the <b>trigger</b> of the drill a little, then all the way. What does the trigger control?', ['The gear ratio of the gearbox', 'The direction the chuck turns', 'The motor speed: press further, faster', 'The largest bit the chuck can hold'], 3,
        'The trigger is a variable-speed switch: an electronic circuit lets more of each mains cycle through to the motor the further you press, so the motor (and the chuck) turns faster. The gear ratio is fixed by the teeth, and the direction comes from the separate forward/reverse slide.', r8) ]);
})();
