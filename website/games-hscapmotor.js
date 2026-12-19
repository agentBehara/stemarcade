/* ================= HIGH SCHOOL · Physics · The capacitor-start motor (syllabus topic H160) =================
   A single-phase induction motor seen end-on (stator with main and auxiliary winding poles, squirrel-cage rotor,
   field arrow), a concept diagram of the two winding branches (no wiring steps, no terminals), a phasor diagram,
   a speed dial, a run-up graph with a centrifugal switch close-up, a capacitor on AC, and a fan / pump / motor sketch.
   Eight rounds: one winding gives a pulsating field, phase gap of the two currents, Ns = 120 f / P, rotor speed from slip,
   centrifugal-switch speed, Xc = 1 / (2πfC), capacitor-start vs capacitor-run, and a fault diagnosis (no repair steps:
   mains work and capacitor replacement are for a licensed electrician). Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Alternating Current · Single-Phase Induction Motor';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, COPPER = '#c8742c', AUX = '#3a7bd5', STEEL = '#9aa1b2', DARK = '#5d6475', WIRE = '#4a4f63';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a translated label that shrinks to fit maxW (any language)
  const lab = (ctx, key, x, y, col = '#4a4f63', size = 14, align = 'center', maxW = 140) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));

  /* ---- the motor seen end-on: stator ring, poles with coils, squirrel-cage rotor ----
     o.poles: [{a (radians, screen), col}]; o.rot: rotor angle; o.B: [bx, by] field (up is +by), drawn as an arrow;
     o.marks: [{a, s}] letters N/S placed on the bore at angle a (a rotating field pattern); o.cur: [{a, sgn}] current marks in coil sides */
  const CAGE = 16;
  const motor = (ctx, cx, cy, R, o = {}) => { const rb = R * 0.6, rr = rb - 8;
    circ(ctx, cx, cy, R, '#dfe3ec', '#8c93a6', 4);
    circ(ctx, cx, cy, rb + 4, '#f7f8fb');
    (o.poles || []).forEach(p => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(p.a);
      ctx.fillStyle = '#b9bfcc'; ctx.fillRect(rb + 4, -R * 0.13, R * 0.36, R * 0.26);                        // pole body
      ctx.fillStyle = '#a7adbd'; U.rr(ctx, rb + 2, -R * 0.2, 8, R * 0.4, 3); ctx.fill();                         // pole shoe
      ctx.fillStyle = p.col; U.rr(ctx, rb + 14, -R * 0.2, R * 0.2, R * 0.4, 5); ctx.fill();                       // coil
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; for (let k = 1; k < 4; k++) { const x = rb + 14 + k * R * 0.05; line(ctx, x, -R * 0.2, x, R * 0.2, 'rgba(0,0,0,.18)', 1); }
      ctx.restore(); });
    (o.cur || []).forEach(c => { const x = cx + (rb + 14 + R * 0.1) * Math.cos(c.a), y = cy + (rb + 14 + R * 0.1) * Math.sin(c.a); circ(ctx, x, y, 8, '#fff', INK, 1.5);
      if (Math.abs(c.sgn) < 0.15) return; if (c.sgn > 0) dot(ctx, x, y, INK, 3); else { line(ctx, x - 4, y - 4, x + 4, y + 4, INK, 2); line(ctx, x + 4, y - 4, x - 4, y + 4, INK, 2); } });
    // rotor: laminated drum with cage bars and shaft
    circ(ctx, cx, cy, rr, '#c9cfdc', DARK, 2);
    const ra = o.rot || 0;
    for (let k = 0; k < CAGE; k++) { const a = ra + k * TAU / CAGE; circ(ctx, cx + (rr - 9) * Math.cos(a), cy + (rr - 9) * Math.sin(a), 4.5, k === 0 ? RED : '#d9a35a'); }
    circ(ctx, cx, cy, rr * 0.28, '#e8ebf3', DARK, 2); circ(ctx, cx, cy, 6, DARK);
    (o.marks || []).forEach(m => { const x = cx + (rb - 2) * Math.cos(m.a), y = cy + (rb - 2) * Math.sin(m.a);
      circ(ctx, x, y, 12, m.s === 'N' ? '#d9473f' : '#3a64c8'); txt(ctx, m.s, x, y + 6, '#fff', 15, 'center'); });
    if (o.B) { const L = rr * 0.95, [bx, by] = o.B, m = Math.hypot(bx, by); if (m > 0.04) arrow(ctx, cx - bx * L * 0.35, cy + by * L * 0.35, cx + bx * L, cy - by * L, VIO, 6); } };
  // the two-winding layout: main poles top and bottom, auxiliary poles left and right
  const POLES2 = [{ a:-Math.PI / 2, col:COPPER }, { a:Math.PI / 2, col:COPPER }, { a:0, col:AUX }, { a:Math.PI, col:AUX }];

  /* ---- concept diagram of the two branches (no terminals, no wiring steps) ----
     main branch: a coil; auxiliary branch: capacitor, centrifugal switch and coil. Dashes slide to and fro (AC),
     the main branch lagging the supply by pm, the auxiliary branch leading it by pa (degrees, from the round's data). */
  const coil = (ctx, x, y0, y1, col) => { const n = 4, h = (y1 - y0) / n; ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x, y0);
    for (let k = 0; k < n; k++) ctx.arc(x, y0 + h * k + h / 2, h / 2, -Math.PI / 2, Math.PI / 2, false); ctx.stroke(); };
  const swing = (ctx, pts, col, ph, amp = 14) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.setLineDash([5, 9]); ctx.lineDashOffset = amp * Math.sin(now() * TAU * 0.5 + ph);
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const schem = (ctx, x0, y0, o = {}) => { const W = 250, Hh = 190, xs = x0 + 22, xm = x0 + 118, xa = x0 + 222, yt = y0, yb = y0 + Hh, ys = y0 + Hh / 2;
    ctx.strokeStyle = WIRE; ctx.lineWidth = 2.5; ctx.beginPath();
    const xe = o.mainOnly ? xm : xa; ctx.moveTo(xs, ys - 22); ctx.lineTo(xs, yt); ctx.lineTo(xe, yt); ctx.moveTo(xs, ys + 22); ctx.lineTo(xs, yb); ctx.lineTo(xe, yb);
    ctx.moveTo(xm, yt); ctx.lineTo(xm, yt + 50); ctx.moveTo(xm, yt + 140); ctx.lineTo(xm, yb);
    if (!o.mainOnly) { ctx.moveTo(xa, yt); ctx.lineTo(xa, yt + 34); ctx.moveTo(xa, yt + 44); ctx.lineTo(xa, yt + 68); ctx.moveTo(xa, yt + 92); ctx.lineTo(xa, yt + 112); ctx.moveTo(xa, yt + 172); ctx.lineTo(xa, yb); }
    ctx.stroke();
    // AC supply
    circ(ctx, xs, ys, 22, '#fff', WIRE, 2.5); ctx.strokeStyle = WIRE; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const x = xs - 12 + k * 1.2, y = ys - 6 * Math.sin(k / 20 * TAU); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    coil(ctx, xm, yt + 50, yt + 140, COPPER);
    if (!o.mainOnly) {
      line(ctx, xa - 16, yt + 34, xa + 16, yt + 34, INK, 4); line(ctx, xa - 16, yt + 44, xa + 16, yt + 44, INK, 4);               // capacitor
      dot(ctx, xa, yt + 68, WIRE, 4); dot(ctx, xa, yt + 92, WIRE, 4); line(ctx, xa, yt + 92, xa + 11, yt + 70, WIRE, 3);          // switch, closed (drawn as at start)
      coil(ctx, xa, yt + 112, yt + 172, AUX); }
    if (o.flow) { const pm = (o.pm || 0) * DEG, pa = (o.pa || 0) * DEG;
      swing(ctx, [[xm, yt], [xm, yt + 50]], '#e6a060', -pm); swing(ctx, [[xm, yt + 140], [xm, yb]], '#e6a060', -pm);
      if (!o.mainOnly) { swing(ctx, [[xa, yt], [xa, yt + 34]], '#7fb0ef', pa); swing(ctx, [[xa, yt + 172], [xa, yb]], '#7fb0ef', pa); } }
    return { xs, xm, xa, yt, yb, ys, W }; };

  /* ---- a speed dial: needle at v on a 0…max scale; ticks every step ---- */
  const dial = (ctx, x, y, R, v, max, stepT, unit = 'rpm', mark) => { const a0 = Math.PI * 0.8, span = Math.PI * 1.4, A = s => a0 + span * Math.max(0, Math.min(1, s / max));
    circ(ctx, x, y, R, '#fff', DARK, 3);
    for (let s = 0; s <= max + 1e-9; s += stepT / 2) { const a = A(s), big = Math.abs(s / stepT - Math.round(s / stepT)) < 1e-6; line(ctx, x + (R - (big ? 14 : 8)) * Math.cos(a), y + (R - (big ? 14 : 8)) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), DARK, 2);
      if (big) txt(ctx, String(s), x + (R - 32) * Math.cos(a), y + (R - 32) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    if (mark != null) { const a = A(mark); ctx.setLineDash([4, 4]); line(ctx, x + (R - 40) * Math.cos(a), y + (R - 40) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), ORG, 2); ctx.setLineDash([]); }
    const a = A(v); line(ctx, x, y, x + (R - 18) * Math.cos(a), y + (R - 18) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, unit, x, y + R * 0.55, SOFT, 14, 'center'); };

  /* ---- a caution sign with a short translated line ---- */
  const caution = (ctx, x, y, maxW = 260) => { ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x + 30, y + 22); ctx.lineTo(x - 30, y + 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3b3b3b'; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, '!', x, y + 16, '#3b3b3b', 26, 'center'); lab(ctx, 'can stay charged after switch-off', x + 40, y + 8, '#7a4b00', 15, 'left', maxW); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: only the main winding on AC. Neutral motion: the AC trace runs and the current marks in the coil sides reverse; no field arrow.
  const r1 = ctx => { const t = now(), s = Math.cos(t * TAU * 0.5);
    motor(ctx, 175, 300, 140, { poles:[POLES2[0], POLES2[1]], cur:[{ a:-Math.PI / 2 - 0.42, sgn:s }, { a:-Math.PI / 2 + 0.42, sgn:-s }, { a:Math.PI / 2 - 0.42, sgn:-s }, { a:Math.PI / 2 + 0.42, sgn:s }] });
    lab(ctx, 'main winding', 175, 132, COPPER, 15); lab(ctx, 'rotor', 175, 478, SOFT, 14);
    schem(ctx, 340, 170, { mainOnly:true, flow:true });
    lab(ctx, 'AC supply', 362, 388, SOFT, 14, 'center', 110);
    // a small AC trace with a moving dot
    const x0 = 340, y0 = 450, w = 150, h = 22; line(ctx, x0, y0, x0 + w, y0, '#c3c8d6', 1.5); ctx.strokeStyle = COPPER; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let k = 0; k <= 60; k++) { const x = x0 + w * k / 60, y = y0 - h * Math.sin(k / 60 * TAU * 2); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const u = (t * 0.5) % 2 / 2; dot(ctx, x0 + w * u, y0 - h * Math.sin(u * TAU * 2), RED, 5); };

  // R2: phasors from the given data; the field locus of the two windings for the phase gap set on the slider
  const r2 = (ctx, v) => { const t = now(), cx = 165, cy = 330, R = 115;
    line(ctx, cx - 20, cy, cx + R + 20, cy, '#c3c8d6', 1.5);
    arrow(ctx, cx, cy, cx + R, cy, DARK, 4); txt(ctx, 'V', cx + R + 8, cy + 6, DARK, 18);
    arrow(ctx, cx, cy, cx + R * 0.85 * Math.cos(30 * DEG), cy + R * 0.85 * Math.sin(30 * DEG), COPPER, 4);
    arrow(ctx, cx, cy, cx + R * 0.85 * Math.cos(50 * DEG), cy - R * 0.85 * Math.sin(50 * DEG), AUX, 4);
    lab(ctx, 'I main', cx + R * 0.85 * Math.cos(30 * DEG) + 6, cy + R * 0.85 * Math.sin(30 * DEG) + 22, COPPER, 15, 'left', 110);
    lab(ctx, 'I aux', cx + R * 0.85 * Math.cos(50 * DEG) + 4, cy - R * 0.85 * Math.sin(50 * DEG) - 10, AUX, 15, 'left', 110);
    ctx.strokeStyle = COPPER; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 44, 0, 30 * DEG); ctx.stroke(); txt(ctx, '30°', cx + 50, cy + 22, COPPER, 14);
    ctx.strokeStyle = AUX; ctx.beginPath(); ctx.arc(cx, cy, 58, -50 * DEG, 0); ctx.stroke(); txt(ctx, '50°', cx + 62, cy - 26, AUX, 14);
    schem(ctx, 345, 215, { flow:true, pm:30, pa:50 });
    lab(ctx, 'main winding', 463, 432, COPPER, 14, 'center', 120); lab(ctx, 'auxiliary winding', 567, 458, AUX, 14, 'center', 130); lab(ctx, 'capacitor', 595, 258, INK, 13, 'left', 90);
    // stator: the two windings' fields add; the arrow traces the locus for the phase gap on the slider
    const mx = 812, my = 375, MR = 104, ph = Math.max(0, Math.min(180, v)) * DEG, w = t * TAU * 0.35;
    motor(ctx, mx, my, MR, { poles:POLES2 });
    const L = (MR * 0.6 - 8) * 0.95; ctx.strokeStyle = 'rgba(123,92,255,.35)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
    for (let k = 0; k <= 48; k++) { const q = k / 48 * TAU, bx = Math.cos(q + ph), by = Math.cos(q); k ? ctx.lineTo(mx + bx * L, my - by * L) : ctx.moveTo(mx + bx * L, my - by * L); } ctx.stroke(); ctx.setLineDash([]);
    const bx = Math.cos(w + ph), by = Math.cos(w); arrow(ctx, mx, my, mx + bx * L, my - by * L, VIO, 5); dot(ctx, mx, my, VIO, 5); };

  // R3: four poles; the N-S pattern turns at a speed set by the slider (slowed down), the dial follows the slider
  const r3 = (ctx, v) => { const t = now(), cx = 230, cy = 315, R = 150, sp = Math.max(0, v) / 3600 * 0.5;  // turns per second on screen
    const fa = t * TAU * sp * 0.25 + 0.4;
    const ac = Math.cos(t * TAU * 0.5);   // AC in the coils (slowed down), the same for every slider value
    motor(ctx, cx, cy, R, { cur:[0, 1, 2, 3].flatMap(k => [-1, 1].map(d => ({ a:k * Math.PI / 2 + Math.PI / 4 + d * 0.38, sgn:(k % 2 ? -ac : ac) * d }))), poles:[0, 1, 2, 3].map(k => ({ a:k * Math.PI / 2 + Math.PI / 4, col:COPPER })), rot:fa * 0.96, marks:[0, 1, 2, 3].map(k => ({ a:fa + k * Math.PI / 2, s:k % 2 ? 'S' : 'N' })) });
    data(ctx, ['f = 50 Hz', 'P = 4'], 420, 250); lab(ctx, 'stator', cx, cy + R + 26, SOFT, 14);
    dial(ctx, 790, 375, 112, v, 3600, 1200); lab(ctx, 'animation slowed down', 470, 480, SOFT, 14, 'left', 200); };

  // R4: the field pattern turns steadily; the rotor (red bar) turns at the speed on the slider and falls behind or creeps ahead
  const r4 = (ctx, v) => { const t = now(), cx = 230, cy = 315, R = 150, wf = TAU * 0.12, fa = t * wf;
    const ra = t * wf * Math.max(0, v) / 1500;
    motor(ctx, cx, cy, R, { poles:[0, 1, 2, 3].map(k => ({ a:k * Math.PI / 2 + Math.PI / 4, col:COPPER })), rot:ra - Math.PI / 2, marks:[0, 1, 2, 3].map(k => ({ a:fa - Math.PI / 2 + k * Math.PI / 2, s:k % 2 ? 'S' : 'N' })) });
    data(ctx, ['Ns = 1500 rpm', 's = 4 %'], 420, 250); lab(ctx, 'rotor', cx, cy + R + 26, SOFT, 14);
    dial(ctx, 790, 375, 112, v, 1800, 600, 'rpm', 1500); txt(ctx, 'Ns', 790, 500, ORG, 15, 'center'); };

  // R5: run-up graph with a dashed line at the slider's speed, and the centrifugal switch weights spreading with speed
  const r5 = (ctx, v) => { const t = now(), gx = 60, gy = 460, gw = 400, gh = 290, NS = 1500, Y = s => gy - gh * s / 1800;
    line(ctx, gx, gy, gx + gw, gy, SOFT, 2); line(ctx, gx, gy, gx, gy - gh - 10, SOFT, 2);
    lab(ctx, 'speed', gx + 6, gy - gh - 14, SOFT, 14, 'left', 120); lab(ctx, 'time', gx + gw, gy + 22, SOFT, 14, 'right', 120);
    ctx.setLineDash([6, 5]); line(ctx, gx, Y(NS), gx + gw, Y(NS), ORG, 2); ctx.setLineDash([]); txt(ctx, 'Ns', gx - 8, Y(NS) + 5, ORG, 15, 'right');
    const run = u => NS * 0.96 * (1 - Math.exp(-Math.pow(u * 4.2, 1.6)));
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 80; k++) { const u = k / 80, x = gx + gw * u, y = Y(run(u)); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const u = (t / 6) % 1; dot(ctx, gx + gw * u, Y(run(u)), RED, 6);
    const vv = Math.max(0, Math.min(1800, v)); ctx.setLineDash([3, 5]); line(ctx, gx, Y(vv), gx + gw, Y(vv), VIO, 2.5); ctx.setLineDash([]);
    // centrifugal switch close-up: shaft, collar, two weights on hinged arms; spread follows the slider speed smoothly
    const sx = 700, sy = 360, se = 920, f = Math.min(1, vv / 1500), ang = (12 + 48 * f) * DEG, spin = t * TAU * 0.6 * f;
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(sx, sy - 9, se - sx, 18); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(sx, sy - 9, se - sx, 18);
    for (let k = 0; k < 6; k++) { const ph = ((spin / TAU * 6 + k) % 6) / 6, x = sx + 6 + ph * (se - sx - 12); line(ctx, x, sy - 8, x - 6, sy + 8, '#8a90a2', 2); }
    const hx = 770, L = 70, cxl = hx + L * Math.cos(ang) + 18;
    [-1, 1].forEach(sg => { const ex = hx + L * Math.cos(ang), ey = sy + sg * L * Math.sin(ang);
      line(ctx, hx, sy + sg * 10, ex, ey, DARK, 5); circ(ctx, ex, ey, 13, '#7d8496', DARK, 2); dot(ctx, hx, sy + sg * 10, INK, 4);
      // spring from the weight back to the shaft
      ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const q = k / 12, x = ex + (cxl - ex) * q + (k % 2 ? 4 : -4), y = ey + (sy + sg * 12 - ey) * q; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
    ctx.fillStyle = '#a7adbd'; U.rr(ctx, cxl, sy - 22, 22, 44, 5); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    lab(ctx, 'centrifugal switch', 810, 470, INK, 15, 'center', 220); };

  // R6: a capacitor on AC; its plates charge one way, then the other; the current swing grows as Xc on the slider falls
  const r6 = (ctx, v) => { const t = now(), q = Math.sin(t * TAU * 0.4), amp = Math.min(1, 12 / Math.max(2, v));
    const xs = 110, ys = 320, xc = 380, yt = 220, yb = 420;
    ctx.strokeStyle = WIRE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xs, ys - 26); ctx.lineTo(xs, yt); ctx.lineTo(xc, yt); ctx.lineTo(xc, ys - 46);
    ctx.moveTo(xc, ys + 46); ctx.lineTo(xc, yb); ctx.lineTo(xs, yb); ctx.lineTo(xs, ys + 26); ctx.stroke();
    circ(ctx, xs, ys, 26, '#fff', WIRE, 3); ctx.beginPath(); for (let k = 0; k <= 20; k++) { const x = xs - 14 + k * 1.4, y = ys - 7 * Math.sin(k / 20 * TAU); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    // plates
    ctx.fillStyle = '#6b7184'; ctx.fillRect(xc - 60, ys - 46, 120, 10); ctx.fillRect(xc - 60, ys + 36, 120, 10);
    for (let k = 0; k < 6; k++) { const x = xc - 50 + k * 20, a = Math.abs(q); ctx.globalAlpha = 0.25 + 0.75 * a;
      txt(ctx, q >= 0 ? '+' : '−', x, ys - 52, q >= 0 ? RED : BLU, 18, 'center'); txt(ctx, q >= 0 ? '−' : '+', x, ys + 66, q >= 0 ? BLU : RED, 18, 'center'); }
    ctx.globalAlpha = 1;
    // field lines between the plates, pointing from + to −
    for (let k = 0; k < 4; k++) { const x = xc - 39 + k * 26; if (Math.abs(q) > 0.15) arrow(ctx, x, q > 0 ? ys - 32 : ys + 32, x, q > 0 ? ys + 30 : ys - 30, 'rgba(123,92,255,' + (0.2 + 0.5 * Math.abs(q)).toFixed(2) + ')', 2); }
    // charges sliding to and fro in the wires: the bigger the current, the bigger the swing
    ctx.strokeStyle = '#e6a060'; ctx.lineWidth = 3; ctx.setLineDash([6, 12]); ctx.lineDashOffset = 30 * amp * Math.cos(t * TAU * 0.4); ctx.beginPath();
    ctx.moveTo(xs, ys - 26); ctx.lineTo(xs, yt); ctx.lineTo(xc, yt); ctx.lineTo(xc, ys - 46); ctx.moveTo(xc, ys + 46); ctx.lineTo(xc, yb); ctx.lineTo(xs, yb); ctx.lineTo(xs, ys + 26); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    lab(ctx, 'capacitor', xc + 72, ys + 6, INK, 15, 'left', 110); lab(ctx, 'AC supply', xs, yb + 30, SOFT, 14, 'center', 140);
    data(ctx, ['f = 50 Hz', 'C = 100 µF', '1 µF = 0.000001 F', 'π ≈ 3.14'], 560, 250);
    caution(ctx, 560, 440, 330); };

  // R7: a ceiling fan turning, and a pump whose piston works against a heavy load
  const r7 = ctx => { const t = now();
    // fan, seen from the side and a little above: blades as turning ellipse spokes
    ctx.fillStyle = '#fff'; U.rr(ctx, 30, 120, 470, 175, 16); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    const fx = 265, fy = 210; line(ctx, fx, 126, fx, fy - 14, DARK, 5); ctx.fillStyle = '#8c93a6'; U.rr(ctx, fx - 26, fy - 16, 52, 26, 10); ctx.fill();
    const fa = t * TAU * 0.3; for (let k = 0; k < 3; k++) { const a = fa + k * TAU / 3, ex = fx + 150 * Math.cos(a), ey = fy + 4 + 34 * Math.sin(a), back = Math.sin(a) < 0;
      ctx.strokeStyle = back ? '#b8bdca' : '#7d8496'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx, fy + 4); ctx.lineTo(ex, ey); ctx.stroke(); ctx.lineCap = 'butt'; }
    circ(ctx, fx, fy + 4, 14, '#5d6475'); lab(ctx, 'ceiling fan', 46, 282, INK, 16, 'left', 200);
    // pump: a motor drives a crank and piston that pushes water up a pipe
    ctx.fillStyle = '#fff'; U.rr(ctx, 30, 310, 470, 195, 16); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    const mx = 120, my = 420; ctx.fillStyle = '#7d8496'; U.rr(ctx, mx - 60, my - 38, 110, 76, 12); ctx.fill(); for (let k = 0; k < 5; k++) line(ctx, mx - 48 + k * 22, my - 38, mx - 48 + k * 22, my + 38, '#9aa1b2', 2);
    const ca = t * TAU * 0.4, wx = 240, wy = 420; line(ctx, mx + 50, my, wx, wy, DARK, 6); circ(ctx, wx, wy, 34, '#c9cfdc', DARK, 3);
    const px = wx + 24 * Math.cos(ca), py = wy + 24 * Math.sin(ca); dot(ctx, px, py, INK, 6);
    const pistonY = wy - 70 + 24 * Math.sin(ca); line(ctx, px, py, 330, pistonY + 14, DARK, 4);
    ctx.fillStyle = '#e8ebf3'; ctx.fillRect(312, 330, 56, 130); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(312, 330, 56, 130);
    ctx.fillStyle = 'rgba(96,160,226,.6)'; ctx.fillRect(314, 332, 52, Math.max(0, pistonY - 334)); ctx.fillStyle = '#6b7184'; ctx.fillRect(314, pistonY, 52, 14);
    ctx.strokeStyle = '#6d8fbf'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(340, 330); ctx.lineTo(340, 320); ctx.lineTo(440, 320); ctx.lineTo(440, 490); ctx.stroke();
    ctx.strokeStyle = '#d6ecff'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(340, 330); ctx.lineTo(340, 320); ctx.lineTo(440, 320); ctx.lineTo(440, 490); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    lab(ctx, 'pump or compressor', 46, 492, INK, 16, 'left', 250); };

  // R8: a motor that hums (sound arcs) and runs once its shaft is turned (curved arrow); a capacitor housing on top, not labelled or highlighted
  const r8 = ctx => { const t = now(), x0 = 90, y0 = 230, w = 260, h = 150;
    ctx.fillStyle = '#9aa1b2'; U.rr(ctx, x0, y0, w, h, 24); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 1; k < 10; k++) line(ctx, x0 + k * w / 10, y0 + 6, x0 + k * w / 10, y0 + h - 6, '#b8bdca', 3);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, x0 + w - 6, y0 + 20, 26, h - 40, 8); ctx.fill();                                // end shield
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(x0 + w + 20, y0 + h / 2 - 9, 80, 18); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x0 + w + 20, y0 + h / 2 - 9, 80, 18);   // shaft
    for (let k = 0; k < 3; k++) { const x = x0 + w + 32 + k * 23;   /* shaft at rest: the motor does not start */ line(ctx, x, y0 + h / 2 - 8, x - 5, y0 + h / 2 + 8, '#8a90a2', 2); }
    // feet
    ctx.fillStyle = '#6b7184'; ctx.fillRect(x0 + 30, y0 + h, 40, 18); ctx.fillRect(x0 + w - 70, y0 + h, 40, 18); ctx.fillRect(x0 - 10, y0 + h + 18, w + 20, 10);
    // capacitor housing on top
    ctx.fillStyle = '#5d6475'; U.rr(ctx, x0 + 90, y0 - 60, 70, 60, 10); ctx.fill(); ctx.fillStyle = '#7d8496'; U.rr(ctx, x0 + 96, y0 - 66, 58, 12, 5); ctx.fill();
    // turn arrow round the shaft end
    const ax = x0 + w + 100, ay = y0 + h / 2; ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ax, ay, 30, -2.2, 1.6); ctx.stroke();
    arrow(ctx, ax + 30 * Math.cos(1.3), ay + 30 * Math.sin(1.3), ax + 30 * Math.cos(1.7), ay + 30 * Math.sin(1.7), ORG, 3);
    // hum: sound arcs drifting out from the body (one gentle cycle per 1.5 s)
    for (let k = 0; k < 3; k++) { const p = ((t / 1.5) + k / 3) % 1, r = 20 + p * 46; ctx.strokeStyle = 'rgba(93,100,117,' + (0.75 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x0 - 6, y0 + h / 2, r, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke(); }
  };

  /* ================= H160 · The capacitor-start motor ================= */
  G('elec')('H160', 'hscapmotor', '⚙️', 'Capacitor-Start Motor', 'Single-Phase Motor: rotating field from a capacitor, Ns = 120 f / P',
    'A single-phase induction motor has a squirrel-cage <b>rotor</b> inside a <b>stator</b> that carries its windings. The field of an induction motor turns at the <b>synchronous speed Ns = 120 f / P</b>, where f is the supply frequency and P the number of poles. The rotor always turns a little slower than the field, by the <b>slip s = (Ns − N) ÷ Ns</b>, because only then do field lines cut its bars and drive currents in them. A capacitor in an AC circuit has a <b>reactance Xc = 1 / (2πfC)</b> and makes the current in its branch <b>lead</b> the voltage. One winding alone on AC makes a field that only <b>pulses</b> back and forth along one line: the motor hums but cannot start by itself. So a second, <b>auxiliary winding</b> is set 90° round the stator, and a capacitor shifts its current in phase; the two fields then add up to a <b>rotating field</b> that drags the rotor round. In a <b>capacitor-start</b> motor a <b>centrifugal switch</b> drops the auxiliary circuit out near running speed; in a <b>capacitor-run</b> motor, such as a ceiling fan, a smaller capacitor stays in all the time. In the US mains is 60 Hz, so a 4-pole motor\'s Ns is 1800 rpm instead of 1500 rpm. Mains work and capacitor replacement are jobs for a <b>licensed electrician</b>: a capacitor can hold a dangerous charge even after switch-off.',
    'Ns = 120 f ÷ P      N = Ns × (1 − s)      Xc = 1 ÷ (2πfC)      phase gap = lag + lead      1 µF = 10⁻⁶ F',
    'Ns = 120 × f ÷ P, where P is the number of poles. Rotor speed = Ns × (1 − s). Change µF into farads before using Xc = 1 / (2πfC).',
    'Watch a pedestal fan or a pump motor as it is switched on: it starts by itself, gets louder and settles at a steady speed a little below its synchronous speed. Never open a motor or its capacitor housing yourself: mains work and capacitor replacement are for a licensed electrician, and a capacitor can hold charge after switch-off.',
    [ chp('One winding only', 'A single-phase motor has only its <b>main winding</b> fed from the <b>AC</b> supply, and its rotor is at rest. What happens when it is switched on?', ['Field rotates: it starts at once', 'Steady field: it stays silent', 'Field only pulses: hums, will not start', 'It starts, but always backwards'], 3,
        'A single winding on AC makes a field that grows, shrinks and reverses along one line: a pulsating field. It pulls on the rotor equally both ways round, so there is no starting torque and the motor only hums. Given a turn, it would keep running that way.', r1),
      pic('Phase shift', 'The main winding\'s current <b>lags</b> the supply voltage by <b>30°</b>. The capacitor makes the auxiliary winding\'s current <b>lead</b> the voltage by <b>50°</b>. Set the <b>phase difference</b> between the two currents.', 80, [0, 180, 1, 'phase gap of currents (°)'],
        'One current is 30° behind the voltage and the other 50° ahead, so the gap between them is 30 + 50 = 80°. That is close to the ideal 90°, so the two windings, set 90° apart, make a nearly circular rotating field.', r2),
      pic('Synchronous speed', 'The motor runs on <b>50 Hz</b> mains and has <b>4 poles</b>. Set the speed of its rotating field, <b>Ns = 120 f / P</b>, in rpm.', 1500, [0, 3600, 50, 'synchronous speed Ns (rpm)'],
        'Ns = 120 × f ÷ P = 120 × 50 ÷ 4 = 6000 ÷ 4 = 1500 rpm. On the 60 Hz mains used in the US the same motor\'s field would turn at 1800 rpm.', r3),
      pic('Slip', 'The field turns at <b>Ns = 1500 rpm</b>, and the loaded rotor runs with a slip of <b>4 %</b>. Set the rotor\'s speed in rpm.', 1440, [0, 1800, 10, 'loaded rotor speed (rpm)'],
        'N = Ns × (1 − s) = 1500 × (1 − 0.04) = 1500 × 0.96 = 1440 rpm. The rotor must lag the field, or no field lines would cut its bars and no current would flow in them.', r4),
      pic('Switch-out speed', 'As the motor speeds up, a <b>centrifugal switch</b> drops the auxiliary circuit out. It opens at <b>75 %</b> of the synchronous speed of <b>1500 rpm</b>. Set the speed at which it opens.', 1125, [0, 1800, 25, 'switch-out speed (rpm)'],
        '75 % of 1500 = 0.75 × 1500 = 1125 rpm. Above this speed the main winding alone keeps the rotor turning, and the starting capacitor, built only for short use, is spared.', r5),
      pic('Capacitor reactance', 'The starting capacitor is <b>100 µF</b> on <b>50 Hz</b> mains. Set its reactance <b>Xc = 1 / (2πfC)</b> in ohms (π ≈ 3.14).', 31.8, [0, 100, 0.1, 'capacitive reactance Xc (Ω)'],
        'C = 100 µF = 0.0001 F. 2πfC = 2 × 3.14 × 50 × 0.0001 ≈ 0.0314, so Xc = 1 ÷ 0.0314 ≈ 31.8 Ω. Forgetting to change µF into farads gives a far too small answer.', r6),
      chp('Start or run?', 'A <b>ceiling fan</b> and a <b>pump</b> that must start against a heavy load both use single-phase motors with capacitors. Which type suits each?', ['Fan: capacitor-start; pump: capacitor-run', 'Fan: capacitor-run; pump: capacitor-start', 'Both: capacitor switched out at speed', 'Neither motor needs a capacitor'], 2,
        'A ceiling fan needs little starting torque but runs for hours, so a small capacitor stays in all the time (capacitor-run) for smooth, quiet running. A pump or compressor must start against a heavy load, so a large capacitor gives a high starting torque and is switched out near running speed (capacitor-start).', r7),
      chp('Hums, will not start', 'A pump motor <b>hums</b> but does not start. Once its shaft is given a turn, it <b>runs</b> normally. What has most likely failed?', ['Main winding is broken', 'Supply frequency is too high', 'Shaft bearings have seized', 'Start capacitor or auxiliary circuit'], 4,
        'The hum shows the main winding gets current, and running once turned shows the rotor and bearings are fine. What is missing is the rotating field for starting, so the starting capacitor or auxiliary circuit has failed. Finding and replacing it is a job for a licensed electrician: the capacitor can hold charge after switch-off.', r8) ]);
})();
