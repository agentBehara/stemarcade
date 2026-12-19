/* ================= MIDDLE SCHOOL · Life Science · Bones, Joints & Movement (syllabus topic H216, Grade 6) =================
   The skeleton holds us up and guards soft organs; joints let bones move, muscles pull them in pairs, and other
   animals move in their own ways.
   Eight rounds: the joint that lets an arm swing in a full circle, how far the elbow swings, which muscle bends the
   arm, ribs that join the breastbone, why skull joints do not move, how far an owl's head turns, how many stretches
   an earthworm needs, and why bird bones are hollow.
   Animated: arm circles at the shoulder, an elbow bending and straightening, the ribcage rising and falling with each
   breath, signals flickering inside a skull, an owl turning its head, an earthworm crawling, a bird flapping.
   The student's value goes on its own dial or bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 6 · Bones & Joints';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a translated word that must fit a width: the font shrinks for long translations
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  // a label on a soft white pill
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  // given values as chips under the round title
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- the student's value: a dial for degrees, a bar for counts (right side, under the value badge) ---- */
  const dial = (ctx, v, key) => { const cx = 825, cy = 382, R = 74; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    circ(ctx, cx, cy, R, '#f4f1ff', '#b9aee0', 2); const a = cl(v, 0, 360) / 360 * TAU;
    if (a > 0.01) { ctx.fillStyle = 'rgba(123,92,255,.32)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + a); ctx.closePath(); ctx.fill();
      const s = -Math.PI / 2 + a * fr(now() / 3); line(ctx, cx, cy, cx + R * Math.cos(s), cy + R * Math.sin(s), 'rgba(255,255,255,.75)', 2);
      line(ctx, cx, cy, cx + R * Math.cos(-Math.PI / 2 + a), cy + R * Math.sin(-Math.PI / 2 + a), VIO, 3); }
    line(ctx, cx, cy, cx, cy - R, INK, 2);
    for (let d = 0; d < 360; d += 30) { const q = d / 360 * TAU - Math.PI / 2; line(ctx, cx + (R - 8) * Math.cos(q), cy + (R - 8) * Math.sin(q), cx + R * Math.cos(q), cy + R * Math.sin(q), SOFT, 2); }
    [[0, 0, -1], [90, 1, 0], [180, 0, 1], [270, -1, 0]].forEach(([d, dx, dy]) => U.text(ctx, d + '°', cx + dx * (R + 18), cy + dy * (R + 14) + 5, { size:13, color:SOFT, align:'center' }));
    circ(ctx, cx, cy, 4, INK); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- drawing kit ---- */
  const SKIN = '#f2c7a5', SKIN_D = '#d9a27c', BONE = '#f4efe2', BONE_D = '#c9bfa5', MUS = '#d9796f', MUS_D = '#b85a52', SHIRT = '#5a7bd8', SOIL = '#8a6542', SOIL_D = '#6d4e31';
  const bone = (ctx, x0, y0, x1, y1, w, knob = 1.35) => { ctx.save(); ctx.lineCap = 'round'; line(ctx, x0, y0, x1, y1, BONE_D, w + 4); line(ctx, x0, y0, x1, y1, BONE, w); ctx.restore();
    [[x0, y0], [x1, y1]].forEach(([x, y]) => circ(ctx, x, y, w * 0.5 * knob, BONE, BONE_D, 2)); };
  // a muscle drawn as a lens between two points, thickness th
  const muscle = (ctx, x0, y0, x1, y1, th, side, col = MUS) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx + nx * th * side * 2, my + ny * th * side * 2, x1, y1); ctx.quadraticCurveTo(mx + nx * th * side * 0.3, my + ny * th * side * 0.3, x0, y0); ctx.fill();
    ctx.strokeStyle = MUS_D; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; for (let k = 1; k < 4; k++) { const f = k / 4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx + nx * th * side * (0.3 + 1.6 * f), my + ny * th * side * (0.3 + 1.6 * f), x1, y1); ctx.stroke(); } };

  /* R1: a person doing arm circles: the right arm turns a full circle about the shoulder */
  const r1 = ctx => { const t = now(), cx = 250, sy = 250, a = t * 1.4 + 0.6;
    ctx.fillStyle = '#eef4ff'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    ctx.setLineDash([5, 7]); circ(ctx, cx + 52, sy, 112, null, 'rgba(90,123,216,.35)', 2); ctx.setLineDash([]);
    line(ctx, cx - 22, 400, cx - 30, 490, '#3b4a6b', 16); line(ctx, cx + 22, 400, cx + 30, 490, '#3b4a6b', 16);
    ctx.fillStyle = SHIRT; U.rr(ctx, cx - 52, 236, 104, 170, 26); ctx.fill();
    line(ctx, cx - 50, 254, cx - 92, 352, SKIN_D, 15); circ(ctx, cx - 94, 358, 10, SKIN);
    circ(ctx, cx, 196, 34, SKIN); ctx.fillStyle = '#3b2b22'; ctx.beginPath(); ctx.arc(cx, 190, 35, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    circ(ctx, cx - 11, 198, 3, INK); circ(ctx, cx + 11, 198, 3, INK); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, 206, 9, 0.3, Math.PI - 0.3); ctx.stroke();
    const ex = cx + 52 + 110 * Math.cos(a), ey = sy + 110 * Math.sin(a);
    for (let k = 1; k <= 5; k++) { const b = a - k * 0.12; circ(ctx, cx + 52 + 110 * Math.cos(b), sy + 110 * Math.sin(b), 9 - k, 'rgba(242,199,165,' + (0.5 - k * 0.08) + ')'); }
    ctx.save(); ctx.lineCap = 'round'; line(ctx, cx + 50, sy, ex, ey, SKIN_D, 16); ctx.restore(); circ(ctx, ex, ey, 11, SKIN);
    circ(ctx, cx + 52, sy, 13, SHIRT); };

  /* R2/R3: a side view of the arm: shoulder at (sx, sy), upper arm to the right, the forearm at elbow angle th (degrees) */
  const arm = (ctx, sx, sy, th, opts = {}) => { const L1 = 200, L2 = 185, ex = sx + L1, ey = sy, q = Math.PI - th * Math.PI / 180, hx = ex + L2 * Math.cos(q), hy = ey - L2 * Math.sin(q);
    ctx.fillStyle = 'rgba(242,199,165,.45)'; ctx.strokeStyle = SKIN_D; ctx.lineWidth = 2; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = 0.55; line(ctx, sx, sy, ex, ey, SKIN, 70); line(ctx, ex, ey, hx, hy, SKIN, 54); ctx.restore();
    bone(ctx, sx, sy, ex, ey, 16); bone(ctx, ex, ey, hx, hy, 12);
    // biceps on top (shoulder to just past the elbow on the forearm), triceps underneath (shoulder to the back of the elbow)
    const bx = ex + 30 * Math.cos(q), by = ey - 30 * Math.sin(q);
    muscle(ctx, sx + 22, sy - 12, bx, by - 6, 13, -1); muscle(ctx, sx + 18, sy + 12, ex - 6, ey + 12, 13, 1, '#cf6d63');
    circ(ctx, hx, hy, 22, SKIN, SKIN_D, 2);
    if (opts.labels) { tag(ctx, T('biceps'), sx + 100, sy - 62, 130, MUS_D, 15); tag(ctx, T('triceps'), sx + 95, sy + 80, 130, MUS_D, 15); }
    return { ex, ey, hx, hy }; };
  const protractor = (ctx, ex, ey) => { ctx.strokeStyle = 'rgba(123,92,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 120, Math.PI, TAU); ctx.stroke();
    for (let d = 0; d <= 180; d += 15) { const q = Math.PI - d * Math.PI / 180, r0 = d % 45 ? 112 : 104; line(ctx, ex + r0 * Math.cos(q), ey - r0 * Math.sin(q), ex + 120 * Math.cos(q), ey - 120 * Math.sin(q), 'rgba(123,92,255,.5)', 2); } };
  // the elbow bends from straight (180°) to fully bent (35°) and back, in a 6 s loop
  const bend = () => 107.5 + 72.5 * Math.cos(TAU * now() / 6 + 1.3);
  const r2 = (ctx, v) => { given(ctx, ['180°', '35°']); const th = bend(), sx = 70, sy = 400;
    ctx.save(); ctx.fillStyle = '#fbf8f2'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.restore();
    protractor(ctx, sx + 200, sy); const p = arm(ctx, sx, sy, th);
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.ex, p.ey, 46, Math.PI, Math.PI + (180 - th) * Math.PI / 180, false); ctx.stroke();
    dial(ctx, v, T('forearm swing (°)')); };
  const r3 = ctx => { const th = 120 + 45 * Math.cos(TAU * now() / 5 + 1), sx = 50, sy = 380;
    ctx.fillStyle = '#fbf8f2'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); arm(ctx, sx, sy, th, { labels:true }); };

  /* R4: the ribcage from the front: 12 pairs of ribs on the spine, 7 pairs on the breastbone, 3 pairs by cartilage, 2 floating pairs */
  const ribcage = (ctx, cx, top, br) => { const sc = 1 + 0.045 * br, lift = -4 * br;
    for (let i = 0; i < 17; i++) { const y = top - 30 + i * 21; ctx.fillStyle = i % 2 ? '#e6dcc4' : '#efe6d0'; U.rr(ctx, cx - 11, y, 22, 17, 5); ctx.fill(); }
    for (let i = 0; i < 12; i++) { const y = top + i * 21 + lift * (1 - i / 14), w = (70 + Math.min(i, 6) * 14 - Math.max(0, i - 8) * 10) * sc, drop = 34 + i * 3;
      [-1, 1].forEach(s => { ctx.strokeStyle = BONE_D; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath();
        if (i < 10) { const ex = cx + s * 22, ey = i < 7 ? top + 8 + i * 22 : top + 150 + (i - 7) * 10; ctx.moveTo(cx + s * 12, y); ctx.bezierCurveTo(cx + s * w * 1.1, y - 16, cx + s * w * 1.05, y + drop, ex + s * (i < 7 ? 0 : 30), ey + drop * 0.6); }
        else { ctx.moveTo(cx + s * 12, y); ctx.quadraticCurveTo(cx + s * w * 0.95, y - 6, cx + s * w * 0.95, y + 30); }
        ctx.stroke(); ctx.strokeStyle = BONE; ctx.lineWidth = 6; ctx.stroke();
        if (i >= 7 && i < 10) { const ex = cx + s * 22, ey = top + 150 + (i - 7) * 10; ctx.strokeStyle = 'rgba(160,200,230,.95)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex + s * 30, ey + drop * 0.6); ctx.lineTo(ex + s * 4, top + 150); ctx.stroke(); } }); }
    ctx.fillStyle = BONE; ctx.strokeStyle = BONE_D; ctx.lineWidth = 2; U.rr(ctx, cx - 14, top - 6, 28, 170, 10); ctx.fill(); ctx.stroke(); };
  const r4 = (ctx, v) => { given(ctx, [T('12 pairs of ribs'), T('2 floating pairs')]); const br = 0.5 - 0.5 * Math.cos(TAU * now() / 4.5);
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.save(); U.rr(ctx, 30, 196, 670, 312, 18); ctx.clip(); ribcage(ctx, 300, 236, br); ctx.restore();
    tag(ctx, T('breastbone'), 300, 432, 150, INK, 14); gauge(ctx, v, 30, [0, 10, 20, 30], T('ribs on the breastbone')); };

  /* R5: the skull from the side: plates meet at wavy joints; small signals flicker along paths in the brain */
  const SIG = Array.from({ length:14 }, (_, i) => [fr(Math.sin(i * 91.7) * 4375.5), fr(Math.sin(i * 37.3) * 2971.1), fr(Math.sin(i * 13.1) * 917.3)]);
  const r5 = ctx => { const t = now(), cx = 270, cy = 280;
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    // the skull seen from the side, facing left: a big dome, the face, and the lower jaw on its own hinge
    const dome = () => { ctx.beginPath(); ctx.moveTo(cx - 150, cy + 30); ctx.bezierCurveTo(cx - 170, cy - 120, cx + 40, cy - 170, cx + 150, cy - 60); ctx.bezierCurveTo(cx + 190, cy + 10, cx + 150, cy + 100, cx + 90, cy + 110);
      ctx.lineTo(cx - 10, cy + 110); ctx.lineTo(cx - 60, cy + 150); ctx.lineTo(cx - 130, cy + 150); ctx.lineTo(cx - 160, cy + 100); ctx.closePath(); };
    dome(); ctx.fillStyle = BONE; ctx.fill(); ctx.strokeStyle = BONE_D; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = BONE; ctx.beginPath(); ctx.moveTo(cx - 140, cy + 160); ctx.lineTo(cx - 40, cy + 162); ctx.lineTo(cx + 30, cy + 120); ctx.lineTo(cx + 44, cy + 150); ctx.lineTo(cx - 30, cy + 200); ctx.lineTo(cx - 130, cy + 200); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 6; k++) { ctx.fillStyle = '#fffdf6'; U.rr(ctx, cx - 140 + k * 16, cy + 146, 12, 16, 3); ctx.fill(); ctx.strokeStyle = BONE_D; ctx.lineWidth = 1.5; ctx.stroke(); }
    ell(ctx, cx - 100, cy + 30, 30, 26, 0, '#5b5246'); ctx.fillStyle = '#5b5246'; ctx.beginPath(); ctx.moveTo(cx - 160, cy + 80); ctx.lineTo(cx - 140, cy + 70); ctx.lineTo(cx - 144, cy + 104); ctx.fill();
    circ(ctx, cx + 60, cy + 70, 9, '#5b5246');
    // a cut-away window in the dome shows the soft brain, with small signals moving along it
    ctx.save(); ell(ctx, cx + 20, cy - 40, 110, 70, -0.15); ctx.clip();
    ctx.fillStyle = '#f6c3cb'; ctx.fillRect(cx - 100, cy - 120, 240, 170);
    ctx.strokeStyle = 'rgba(196,110,128,.75)'; ctx.lineWidth = 3; for (let k = 0; k < 6; k++) { ctx.beginPath(); for (let x = -100; x <= 140; x += 6) { const y = cy - 100 + k * 26 + 7 * Math.sin(x * 0.09 + k * 1.7); x === -100 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y); } ctx.stroke(); }
    SIG.forEach(([a, b, c], i) => { const q = fr(t / (2.5 + c * 2) + a), x = cx - 90 + 220 * q, y = cy - 100 + 130 * b + 8 * Math.sin(q * 6 + i); circ(ctx, x, y, 3.5, 'rgba(123,92,255,' + (0.35 + 0.4 * Math.sin(Math.PI * q)).toFixed(2) + ')'); });
    ctx.restore(); ell(ctx, cx + 20, cy - 40, 110, 70, -0.15, null, BONE_D, 4);
    // wavy fixed joints (sutures) between the skull plates
    ctx.strokeStyle = '#8c7d5c'; ctx.lineWidth = 3; [[cx - 70, cy - 112, cx - 90, cy + 20], [cx + 120, cy - 96, cx + 110, cy + 60]].forEach(([x0, y0, x1, y1]) => {
      ctx.beginPath(); for (let k = 0; k <= 14; k++) { const f = k / 14, x = x0 + (x1 - x0) * f + (k % 2 ? 5 : -5), y = y0 + (y1 - y0) * f; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); };

  /* R6: an owl seen from above turns its head slowly from one side to the other */
  const owl = (ctx, cx, cy, a) => { ell(ctx, cx, cy + 40, 86, 60, 0, '#8a6a4a'); for (let k = 0; k < 9; k++) ell(ctx, cx - 60 + k * 15, cy + 54 + (k % 2) * 6, 9, 14, 0, '#755838');
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); circ(ctx, 0, 0, 58, '#a9845f', '#755838', 3); ell(ctx, -24, -22, 22, 20, 0, '#f2e5cc'); ell(ctx, 24, -22, 22, 20, 0, '#f2e5cc');
    circ(ctx, -24, -26, 11, '#f0b429'); circ(ctx, 24, -26, 11, '#f0b429'); circ(ctx, -24, -28, 5, INK); circ(ctx, 24, -28, 5, INK);
    ctx.fillStyle = '#e0a23a'; ctx.beginPath(); ctx.moveTo(-7, -44); ctx.lineTo(7, -44); ctx.lineTo(0, -64); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#755838'; ctx.beginPath(); ctx.moveTo(-40, -42); ctx.lineTo(-30, -66); ctx.lineTo(-20, -46); ctx.fill(); ctx.beginPath(); ctx.moveTo(40, -42); ctx.lineTo(30, -66); ctx.lineTo(20, -46); ctx.fill(); ctx.restore(); };
  const r6 = (ctx, v) => { given(ctx, ['135° ↺', '135° ↻']); const t = now(), a = 135 * Math.PI / 180 * Math.sin(TAU * t / 8);
    ctx.fillStyle = '#eaf2e4'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.strokeStyle = '#7e6a4e'; ctx.lineWidth = 12; ctx.lineCap = 'round'; line(ctx, 120, 470, 580, 470, '#7e6a4e', 12);
    owl(ctx, 350, 340, a); dial(ctx, v, T('total head turn (°)')); };

  /* R7: an earthworm crawls along a ruler: the front stretches 2 cm ahead, then the back pulls up (a 2 s cycle) */
  const R0 = 70, PX = 19;   // ruler start (x px) and pixels per cm
  const worm = (ctx, x0, y, t) => { const c = fr(t / 2), stretch = c < 0.5 ? ease(c / 0.5) : 1, pull = c < 0.5 ? 0 : ease((c - 0.5) / 0.5), n = 22, base = 9 * PX;
    const tail = x0 + 2 * PX * pull, head = x0 + base + 2 * PX * stretch, len = head - tail;
    for (let i = 0; i < n; i++) { const f = i / (n - 1), x = tail + f * len, th = 9 + 3 * Math.sin(Math.PI * f) * (1 - 0.25 * (len - base) / (2 * PX)); circ(ctx, x, y - th, th, i === 15 ? '#c2586a' : (i % 2 ? '#d98a8f' : '#e29aa0'), '#b56a72', 1.2); }
    for (let i = 1; i < n - 1; i += 2) { const x = tail + i / (n - 1) * len; line(ctx, x - 3, y + 1, x - 7, y + 5, '#6b3a3f', 1.5); }
    circ(ctx, head + 2, y - 9, 2.5, '#6b3a3f'); };
  const r7 = (ctx, v) => { given(ctx, [T('2 cm each stretch'), T('path 30 cm')]); const t = now(), cyc = 5, k = Math.floor(fr(t / (2 * cyc)) * cyc), x0 = R0 + 4 + k * 2 * PX, y = 400, f = fr(t / (2 * cyc)) * cyc;
    ctx.fillStyle = '#dcebd3'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.fillStyle = SOIL; ctx.fillRect(30, y, 670, 108); ctx.fillStyle = SOIL_D;
    for (let i = 0; i < 40; i++) { const px = 40 + fr(Math.sin(i * 77.7) * 999) * 650, py = y + 10 + fr(Math.sin(i * 31.3) * 777) * 90; ell(ctx, px, py, 5, 2, 0, SOIL_D); }
    ctx.save(); ctx.globalAlpha = f > cyc - 0.4 ? (cyc - f) / 0.4 : f < 0.3 ? 0.4 + 2 * f : 1; worm(ctx, x0, y, t); ctx.restore();
    ctx.fillStyle = '#f7e7a8'; ctx.fillRect(R0 - 10, y + 22, 30 * PX + 20, 34); ctx.strokeStyle = '#b39a4a'; ctx.lineWidth = 2; ctx.strokeRect(R0 - 10, y + 22, 30 * PX + 20, 34);
    for (let c = 0; c <= 30; c++) { const x = R0 + c * PX; line(ctx, x, y + 22, x, y + 22 + (c % 5 ? 8 : 15), '#6b5a20', 1.5); if (c % 5 === 0) U.text(ctx, String(c), x, y + 51, { size:12, color:'#6b5a20', align:'center' }); }
    gauge(ctx, v, 40, [0, 10, 20, 30, 40], T('stretches')); };

  /* R8: a bird flaps across the sky; beside it a cut-open wing bone shows thin struts inside a hollow tube */
  const bird = (ctx, x, y, fl) => { const w = Math.sin(fl);
    ctx.fillStyle = '#4a6fa5'; ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.quadraticCurveTo(x - 60, y - 70 * w, x - 110, y - 50 * w + 10); ctx.quadraticCurveTo(x - 60, y - 20 * w + 8, x - 6, y + 8); ctx.fill();
    ell(ctx, x, y + 4, 44, 16, 0, '#3d5f93'); circ(ctx, x + 40, y - 6, 12, '#3d5f93'); circ(ctx, x + 44, y - 9, 2.5, '#fff');
    ctx.fillStyle = '#e0a23a'; ctx.beginPath(); ctx.moveTo(x + 51, y - 8); ctx.lineTo(x + 66, y - 4); ctx.lineTo(x + 51, y - 1); ctx.fill();
    ctx.fillStyle = '#3d5f93'; ctx.beginPath(); ctx.moveTo(x - 40, y + 2); ctx.lineTo(x - 64, y - 8); ctx.lineTo(x - 64, y + 16); ctx.fill();
    ctx.fillStyle = '#5b82bb'; ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.quadraticCurveTo(x - 30, y - 60 * w, x - 80, y - 46 * w + 6); ctx.quadraticCurveTo(x - 40, y - 16 * w + 6, x + 10, y + 6); ctx.fill(); };
  const r8 = ctx => { const t = now();
    const g = ctx.createLinearGradient(0, 112, 0, 508); g.addColorStop(0, '#cfe6fb'); g.addColorStop(1, '#f2f8ff'); ctx.fillStyle = g; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    [[110, 160], [380, 190]].forEach(([x, y], i) => { const dx = 10 * Math.sin(t * 0.3 + i); ell(ctx, x + dx, y, 40, 13, 0, 'rgba(255,255,255,.9)'); ell(ctx, x + dx + 24, y - 8, 26, 12, 0, 'rgba(255,255,255,.9)'); });
    ctx.save(); ctx.translate(270, 255 + 10 * Math.sin(t * 1.1)); ctx.scale(1.6, 1.6); bird(ctx, 0, 0, t * 4 + 1); ctx.restore();
    const bx = 90, by = 420, L = 330; ctx.fillStyle = BONE; ctx.strokeStyle = BONE_D; ctx.lineWidth = 3; U.rr(ctx, bx, by - 30, L, 60, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f9f4e8'; U.rr(ctx, bx + 12, by - 20, L - 24, 40, 20); ctx.fill();
    ctx.strokeStyle = BONE_D; ctx.lineWidth = 3; for (let k = 0; k < 10; k++) { const x = bx + 30 + k * 30; ctx.beginPath(); ctx.moveTo(x, by - 20); ctx.lineTo(x + 15, by + 20); ctx.moveTo(x + 15, by + 20); ctx.lineTo(x + 30, by - 20); ctx.stroke(); }
    for (let k = 0; k < 5; k++) { const q = fr(t / 4 + k / 5), x = bx + 20 + q * (L - 40); circ(ctx, x, by + 6 * Math.sin(q * 20 + k), 2.5, 'rgba(120,170,230,.7)'); } };

  /* ================= H216 · Bones, Joints & Movement ================= */
  G('ms-life')('H216', 'b6joints', '🦴', 'Bones, Joints & Movement', 'Skeleton & Movement: joints, muscle pairs and how animals move',
    'Our <b>skeleton</b> holds the body up and gives it shape. Bones meet at <b>joints</b>, and <b>muscles</b> pull on the bones to move them. Animals without a skeleton like ours still move: an earthworm stretches and shortens its body and grips the soil with tiny bristles, and a snail glides on one muscular foot. A fish bends its body and tail from side to side to swim. A <b>ball-and-socket</b> joint moves in all directions, a <b>hinge</b> joint moves back and forth like a door, a <b>pivot</b> joint lets one bone turn on another, a <b>gliding</b> joint lets flat bones slide a little, and a <b>fixed</b> joint does not move. Muscles can only <b>pull</b>, never push, so they work in <b>pairs</b>: one pulls a bone one way and its partner pulls it back. The <b>skull</b> guards the brain and the <b>ribcage</b> guards the heart and lungs. A bird flaps strong wings on light bones.',
    'swing angle = straight angle − bent angle      total turn = turn left + turn right      pairs × 2 = single bones      steps = distance ÷ step length',
    'A straight arm makes 180°. For a total turn, add the turn to each side. One pair means 2. To count steps, divide the distance by the length of one step.',
    'Put your hand on the front of your upper arm and bend your elbow slowly. Then put it on the back of your arm and straighten it. Which side gets hard each time?',
    [ chp('Arm circles', 'In a warm-up you swing your arm round in a <b>full circle</b> at the <b>shoulder</b>. Which kind of joint lets the shoulder do this?', ['Hinge joint, like the knee', 'Ball-and-socket joint', 'Pivot joint, like the neck', 'Fixed joint, like the skull'], 2,
        'The top of the arm bone is a round ball that sits in a cup (socket) in the shoulder blade, so it can turn in every direction and go all the way round. A hinge only goes back and forth.', r1),
      pic('Elbow swing', 'A straight arm makes <b>180°</b> at the elbow. Bent as far as it goes, the angle is <b>35°</b>. Through how many degrees does the forearm swing?', 145, [0, 180, 5, 'forearm swing (°)'],
        'Swing = 180° − 35° = 145°. The elbow is a hinge joint, so the forearm swings back and forth in one direction only, like a door.', r2),
      chp('Bend the elbow', 'Muscles can only <b>pull</b>. When you <b>bend</b> your elbow to lift a cup, which muscle gets shorter and pulls?', ['The triceps, at the back of the arm', 'The biceps, at the front of the arm', 'Both muscles pull at the same time', 'No muscle: the bone moves itself'], 2,
        'The biceps shortens and pulls the forearm up while the triceps relaxes. To straighten the arm the triceps pulls and the biceps relaxes. One pulls, the partner pulls back: a muscle pair.', r3),
      pic('Count the ribs', 'Your ribcage has <b>12 pairs</b> of ribs. All of them join the backbone, but <b>2 pairs</b> are "floating": they do not reach the breastbone at the front. How many single ribs reach the breastbone?', 20, [0, 30, 1, 'ribs on the breastbone'],
        '12 − 2 = 10 pairs reach the front, and 10 pairs × 2 = 20 ribs. Together with the breastbone and backbone they make a cage that guards the heart and lungs and rises and falls as you breathe.', r4),
      chp('Fixed joints', 'The bones of your <b>skull</b> meet at wavy joints that <b>cannot move</b>. Why is that useful?', ['They let the head turn left and right', 'They form a hard case for the brain', 'They help the jaw open wide to chew', 'They let the skull bend when we nod'], 2,
        'The skull joints are fixed: the plates lock together into one strong case that protects the soft brain. Turning the head happens at a pivot joint in the neck, and chewing at the jaw joint.', r5),
      pic('Owl lookout', 'An owl cannot move its eyes, so it turns its whole head on a pivot joint in its neck. It can turn <b>135°</b> to the left and <b>135°</b> to the right. What is the total turn from one side to the other?', 270, [0, 360, 5, 'total head turn (°)'],
        'Total = 135° + 135° = 270°, three quarters of a full circle. Your own neck also has a pivot joint, but you can turn only about 80° each way, about 160° in total.', r6),
      pic('Earthworm crawl', 'An earthworm has no bones. Each <b>stretch</b> of its muscles moves it <b>2 cm</b> forward, while tiny bristles grip the soil. How many stretches does it need to cross a <b>30 cm</b> path?', 15, [0, 40, 1, 'stretches'],
        'Stretches = 30 cm ÷ 2 cm = 15. Rings of muscle make the body long and thin, then long muscles make it short and fat, and the bristles stop it slipping back.', r7),
      chp('Light bones', 'Many bird bones are <b>hollow</b>, with thin struts inside like a bridge. How does this help a bird?', ['Hollow bones store extra food to eat', 'Air inside keeps the bird warm at night', 'Light, strong bones make flying easier', 'They let the wings bend in every direction'], 3,
        'A hollow bone with struts is light but still strong, so the bird has less weight to lift. Its big chest muscles pull the wings down for each flap.', r8) ]);
})();
