/* ================= HIGH SCHOOL BIOLOGY · Grade 9 · Plant & Animal Tissues (syllabus topic H219) =================
   A tissue is a group of similar cells doing one job. Plants have growing (meristematic) and permanent tissues;
   animals have epithelial, connective, muscle and nervous tissue.
   Eight rounds: the tissue at a root tip, real size of a cheek cell from a magnified image, length of an onion cell
   from the field of view, what phloem carries, which muscle never tires, red cells per white cell, why nerve
   cells are long, and stomata in the field of view.
   Animated: a root pushing through soil with waving root hairs, cheek cells drifting under the microscope, light
   shimmering on onion cells, a stem section with pulsing bundles, heart muscle contracting, blood cells drifting,
   a neuron's branches swaying, stomata slowly opening and closing.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Biology · Grade 9 · Tissues';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const seed = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);
  const field = (ctx, cx, cy, R, draw, bg = '#fbfdf6') => { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, R); g.addColorStop(0, bg); g.addColorStop(1, '#dde6d0'); ctx.fillStyle = g; ctx.fill(); ctx.clip(); draw(); ctx.restore(); circ(ctx, cx, cy, R, null, '#3d3d50', 10); circ(ctx, cx, cy, R + 6, null, '#6b6b80', 3); };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };

  /* R1: a root grows down through the soil; near the tip, a zoom shows small boxy cells packed tight behind the root cap */
  const r1 = ctx => { const t = now();
    ctx.fillStyle = '#cfe6fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); ctx.save(); U.rr(ctx, 30, 112, 470, 396, 18); ctx.clip();
    ctx.fillStyle = '#8a6542'; ctx.fillRect(30, 180, 470, 330); for (let k = 0; k < 50; k++) ell(ctx, 40 + seed(k) * 450, 190 + seed(k + 50) * 310, 6 + 4 * seed(k + 5), 4, seed(k + 9) * 3, '#77563a');
    line(ctx, 140, 180, 140, 140, '#3f7a3c', 6); ell(ctx, 120, 136, 22, 9, -0.4 + 0.05 * Math.sin(t), '#4f9a4a'); ell(ctx, 160, 132, 22, 9, 0.4 + 0.05 * Math.sin(t + 1), '#4f9a4a');
    const tip = 440 + 6 * Math.sin(t * 0.4); ctx.fillStyle = '#efe3c4'; ctx.beginPath(); ctx.moveTo(132, 180); ctx.lineTo(148, 180); ctx.quadraticCurveTo(150, tip - 30, 140, tip); ctx.quadraticCurveTo(130, tip - 30, 132, 180); ctx.fill();
    for (let k = 0; k < 14; k++) { const y = 220 + k * 12, s = k % 2 ? 1 : -1, w = 3 * Math.sin(t * 1.2 + k); line(ctx, 140 + s * 7, y, 140 + s * (26 + 6 * seed(k)), y + 6 + w, 'rgba(239,227,196,.9)', 1.5); }
    ctx.restore();
    const zx = 360, zy = 330, R = 120; line(ctx, 150, tip - 20, zx - R * 0.8, zy + 30, '#6b5fa0', 2);
    field(ctx, zx, zy, R, () => { ctx.fillStyle = '#f3ead2'; ctx.fillRect(zx - R, zy - R, 2 * R, 2 * R);
      const top = zy - R, cw = 22; for (let r = 0; r < 9; r++) for (let c = -4; c <= 4; c++) { const y = top + r * 22, x = zx + c * cw - cw / 2, h = 22 + r * 2;
        if (r > 6 && Math.abs(c) > 7 - r) continue; ctx.fillStyle = r < 4 ? '#e8d9b5' : '#efe0bd'; ctx.strokeStyle = '#a8946a'; ctx.lineWidth = 1.5; ctx.fillRect(x, y, cw, 20); ctx.strokeRect(x, y, cw, 20); circ(ctx, x + cw / 2, y + 10, 5 + 0.6 * Math.sin(t + r + c), 'rgba(110,90,170,.75)'); void h; }
      ctx.fillStyle = 'rgba(200,170,120,.85)'; ctx.beginPath(); ctx.moveTo(zx - 90, zy + 80); ctx.quadraticCurveTo(zx, zy + 150, zx + 90, zy + 80); ctx.quadraticCurveTo(zx, zy + 110, zx - 90, zy + 80); ctx.fill(); }, '#f3ead2'); };

  /* R2: cheek cells under the microscope: flat, many-sided cells with a nucleus, drifting slowly */
  const CHEEK = Array.from({ length:9 }, (_, i) => { const n = 7, a0 = seed(i) * TAU; return { x: (seed(i + 10) - 0.5) * 220, y: (seed(i + 20) - 0.5) * 220, r: 44 + 12 * seed(i + 30), pts: Array.from({ length:n }, (_, k) => [Math.cos(a0 + k / n * TAU), Math.sin(a0 + k / n * TAU), 0.8 + 0.3 * seed(i * 7 + k)]) }; });
  const r2 = (ctx, v) => { given(ctx, ['400×', T('image') + ' 24 mm']); const t = now();
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    field(ctx, 300, 352, 140, () => { CHEEK.forEach((c, i) => { const x = 300 + c.x + 8 * Math.sin(t * 0.3 + i), y = 352 + c.y + 6 * Math.cos(t * 0.25 + i * 2);
      poly(ctx, c.pts.map(([dx, dy, f]) => [x + dx * c.r * f, y + dy * c.r * f]), 'rgba(190,200,240,.55)', '#7f86b8', 2); circ(ctx, x + 4, y - 2, 7, 'rgba(90,70,160,.75)'); }); }, '#f7f8ff');
    gauge(ctx, v, 100, [0, 25, 50, 75, 100], T('real width (µm)')); };

  /* R3: onion skin cells, long bricks in rows across the field of view; light shimmers slowly across them */
  const r3 = (ctx, v) => { given(ctx, [T('field of view') + ' 2000 µm', T('8 cells end to end')]); const t = now(), cx = 300, cy = 352, R = 140, cw = 2 * R / 8;
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    field(ctx, cx, cy, R, () => { for (let r = -4; r <= 4; r++) { const y = cy + r * 34 - 17, off = (r % 2) * cw / 2; for (let c = -1; c <= 8; c++) { const x = cx - R + c * cw - off;
        ctx.fillStyle = 'rgba(240,215,230,.7)'; ctx.strokeStyle = '#a8789a'; ctx.lineWidth = 2; U.rr(ctx, x + 1, y + 1, cw - 2, 32, 4); ctx.fill(); ctx.stroke(); circ(ctx, x + cw * (0.3 + 0.4 * seed(r * 20 + c + 50)), y + 16, 4, 'rgba(120,60,110,.7)'); } }
      const sx = cx - R + fr(t / 6) * 2.6 * R - 0.3 * R; const g = ctx.createLinearGradient(sx - 40, 0, sx + 40, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 40, cy - R, 80, 2 * R); });
    U.arrow(ctx, cx - R + 10, cy + R + 22, cx + R - 10, cy + R + 22, SOFT, 2); U.arrow(ctx, cx + R - 10, cy + R + 22, cx - R + 10, cy + R + 22, SOFT, 2);
    gauge(ctx, v, 500, [0, 100, 200, 300, 400, 500], T('length of one cell (µm)')); };

  /* R4: a young stem cut across: a ring of bundles, each with xylem inside and phloem outside; the bundles glow gently in turn */
  const r4 = ctx => { const t = now(), cx = 265, cy = 320, R = 170;
    ctx.fillStyle = '#eef6e9'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    circ(ctx, cx, cy, R, '#cfe8b8', '#5c8f3e', 4); circ(ctx, cx, cy, R - 10, '#e3f2d4');
    for (let k = 0; k < 40; k++) { const a = seed(k) * TAU, r = Math.sqrt(seed(k + 40)) * (R - 30); circ(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), 9, null, 'rgba(120,160,90,.35)', 1.5); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, bx = cx + 112 * Math.cos(a), by = cy + 112 * Math.sin(a), glow = 0.5 + 0.5 * Math.sin(t * 1.2 - k * 0.8);
      ctx.save(); ctx.translate(bx, by); ctx.rotate(a); ell(ctx, 0, 0, 30, 20, 0, 'rgba(255,255,255,' + (0.25 + 0.25 * glow).toFixed(2) + ')');
      ell(ctx, 10, 0, 12, 16, 0, '#9cc37a', '#5c8f3e', 1.5); for (let j = 0; j < 3; j++) circ(ctx, 12, -8 + j * 8, 2.5, '#5c8f3e');
      ell(ctx, -10, 0, 12, 16, 0, '#e7d6a2', '#a8874a', 1.5); for (let j = 0; j < 3; j++) circ(ctx, -12, -9 + j * 9, 4.5, '#fff', '#a8874a', 2);
      ctx.restore(); }
    tag(ctx, T('xylem'), cx, cy + 6, 140, '#a8874a', 15); tag(ctx, T('phloem'), cx + 150, 150, 140, '#3f7a3c', 15); line(ctx, cx + 150, 156, cx + 88, cy - 88, '#3f7a3c', 1.5); line(ctx, cx, cy - 10, cx + 72, cy - 72, '#a8874a', 1.5); };

  /* R5: heart-muscle cells: striped, branched, joined end to end, contracting together with each beat */
  const r5 = ctx => { const t = now(), beat = Math.pow(0.5 - 0.5 * Math.cos(TAU * t / 1.2), 2), sq = 1 - 0.05 * beat;
    ctx.fillStyle = '#fbeff0'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); ctx.save(); U.rr(ctx, 30, 112, 470, 396, 18); ctx.clip();
    ctx.translate(265, 310); ctx.scale(sq, 1);
    const fib = (x0, y0, x1, y1, w) => { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
      ctx.fillStyle = '#d97c7c'; U.rr(ctx, 0, -w / 2, L, w, w / 2); ctx.fill(); ctx.strokeStyle = '#b05a5a'; ctx.lineWidth = 2; ctx.stroke();
      for (let s = 6; s < L - 4; s += 7) line(ctx, s, -w / 2 + 3, s, w / 2 - 3, 'rgba(140,50,50,.45)', 1.5); circ(ctx, L / 2, 0, 5, 'rgba(90,60,140,.8)'); ctx.restore(); };
    [[-260, -120, -80, -110], [-80, -110, 90, -130], [90, -130, 260, -100], [-80, -110, -10, -20], [-260, -10, -10, -20], [-10, -20, 160, 0], [160, 0, 260, 20], [90, -130, 160, 0],
     [-260, 100, -60, 90], [-60, 90, 120, 110], [120, 110, 260, 90], [-10, -20, -60, 90], [160, 0, 120, 110]].forEach(([a, b, c, d]) => fib(a, b, c, d, 26));
    [[-80, -110], [90, -130], [-10, -20], [160, 0], [-60, 90], [120, 110]].forEach(([x, y]) => { ctx.fillStyle = '#7a2f3a'; ctx.fillRect(x - 3, y - 14, 6, 28); });
    ctx.restore(); };

  /* R6: a blood smear: many red discs, a few white cells with purple nuclei and tiny platelets, all drifting */
  const r6 = (ctx, v) => { given(ctx, [T('red cells') + ': 5,000,000 / µL', T('white cells') + ': 8,000 / µL']); const t = now();
    ctx.fillStyle = '#f6f0f3'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    field(ctx, 300, 352, 140, () => { for (let k = 0; k < 60; k++) { const x = 160 + seed(k) * 280 + 10 * Math.sin(t * 0.3 + k), y = 212 + seed(k + 60) * 280 + 8 * Math.cos(t * 0.25 + k); circ(ctx, x, y, 15, '#e57373', '#c55050', 1.5); circ(ctx, x, y, 6, 'rgba(255,220,220,.6)'); }
      [[250, 300], [360, 410]].forEach(([x, y], i) => { const dx = 6 * Math.sin(t * 0.4 + i); circ(ctx, x + dx, y, 22, '#efe7f7', '#9a86c4', 2); [[-7, -4], [5, -6], [2, 7]].forEach(([a, b]) => circ(ctx, x + dx + a, y + b, 7, '#6a4fa8')); });
      for (let k = 0; k < 8; k++) circ(ctx, 170 + seed(k + 300) * 260, 230 + seed(k + 320) * 240, 3, '#b48ad0'); }, '#fff4f6');
    gauge(ctx, v, 1000, [0, 250, 500, 750, 1000], T('red cells per white cell')); };

  /* R7: a nerve cell: a body with branching dendrites, a long axon wrapped in myelin, and branching endings; the branches sway */
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#f2f0fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    const cx = 110, cy = 300;
    for (let k = 0; k < 7; k++) { const a = Math.PI * 0.55 + k / 6 * Math.PI * 0.9 + 0.04 * Math.sin(t + k), L = 50 + 20 * seed(k); const ex = cx + L * Math.cos(a), ey = cy + L * Math.sin(a);
      line(ctx, cx, cy, ex, ey, '#8f7ac7', 5); for (let j = -1; j <= 1; j += 2) line(ctx, ex, ey, ex + 22 * Math.cos(a + j * 0.5 + 0.06 * Math.sin(t * 1.3 + k)), ey + 22 * Math.sin(a + j * 0.5), '#8f7ac7', 2.5); }
    circ(ctx, cx, cy, 30, '#b9a6ee', '#7b62c4', 3); circ(ctx, cx - 4, cy - 2, 10, '#5b3fa8');
    const ax0 = cx + 30, ax1 = 430; line(ctx, ax0, cy, ax1, cy + 10 * Math.sin(t * 0.5), '#8f7ac7', 5);
    for (let k = 0; k < 7; k++) { const x = ax0 + 20 + k * 40, y = cy + 10 * Math.sin(t * 0.5) * (x - ax0) / (ax1 - ax0); ctx.fillStyle = '#f5e6b3'; ctx.strokeStyle = '#c8a95a'; ctx.lineWidth = 1.5; U.rr(ctx, x, y - 9, 34, 18, 9); ctx.fill(); ctx.stroke(); }
    const ey = cy + 10 * Math.sin(t * 0.5); for (let k = -2; k <= 2; k++) { const a = k * 0.35 + 0.05 * Math.sin(t * 1.1 + k), ex = ax1 + 40 * Math.cos(a), yy = ey + 40 * Math.sin(a); line(ctx, ax1, ey, ex, yy, '#8f7ac7', 2.5); circ(ctx, ex, yy, 5, '#b9a6ee'); } };

  /* R8: the underside of a leaf: wavy epidermis cells with stomata whose guard cells slowly open and close */
  const STOM = (() => { const out = []; let k = 0; while (out.length < 12 && k < 500) { const a = seed(k + 600) * TAU, r = Math.sqrt(seed(k + 700)) * 115, x = 300 + r * Math.cos(a), y = 352 + r * Math.sin(a); if (out.every(([px, py]) => Math.hypot(px - x, py - y) > 58)) out.push([x, y, seed(k + 800) * 2]); k++; } return out; })();
  const r8 = (ctx, v) => { given(ctx, ['300 ' + T('stomata per mm²'), T('field of view') + ' 0.5 mm²']); const t = now();
    ctx.fillStyle = '#eef6e9'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    field(ctx, 300, 352, 140, () => { ctx.strokeStyle = 'rgba(92,143,62,.6)'; ctx.lineWidth = 2;
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x0 = 160 + c * 32, y0 = 212 + r * 32; ctx.beginPath(); ctx.moveTo(x0, y0); for (let k = 1; k <= 8; k++) ctx.lineTo(x0 + k * 4, y0 + 3 * Math.sin(k * 1.6 + r + c)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0, y0); for (let k = 1; k <= 8; k++) ctx.lineTo(x0 + 3 * Math.sin(k * 1.6 + r * 2 + c), y0 + k * 4); ctx.stroke(); }
      STOM.forEach(([x, y, ph]) => { const o = 2 + 3 * (0.5 + 0.5 * Math.sin(t * 0.6 + ph)); [-1, 1].forEach(s => { ell(ctx, x + s * (6 + o / 2), y, 6, 15, 0, '#7fb85a', '#4f8a32', 1.5); circ(ctx, x + s * (6 + o / 2), y - 4, 1.6, '#2f6b22'); circ(ctx, x + s * (6 + o / 2), y + 4, 1.6, '#2f6b22'); }); ell(ctx, x, y, o / 2, 11, 0, '#3a4a30'); }); }, '#f3faec');
    gauge(ctx, v, 300, [0, 50, 100, 150, 200, 250, 300], T('stomata in view')); };

  /* ================= H219 · Plant & Animal Tissues ================= */
  G('b-hs')('H219', 'b9tissue', '🔬', 'Plant & Animal Tissues', 'Tissues: groups of similar cells that share one job',
    'A <b>tissue</b> is a group of similar cells that work together to do one job; tissues make up organs, and organs make up organ systems. Cells are measured in <b>micrometres</b> (1 mm = 1000 µm). Under a microscope, real size = image size ÷ magnification, and the width of the field of view lets you estimate how long a cell is. Each kind of tissue has cells shaped for its job. Plants have <b>meristematic</b> tissue, where cells keep dividing, at the tips of roots and shoots and in a ring inside the stem, and <b>permanent</b> tissues whose cells have stopped dividing: protective epidermis and cork, packing parenchyma, and the transport tissues <b>xylem</b> (water and minerals, upwards) and <b>phloem</b> (food from the leaves, up and down). Animals have four kinds: <b>epithelial</b> tissue covers and lines surfaces; <b>connective</b> tissue such as bone, cartilage, fat and blood joins and supports; <b>muscle</b> tissue contracts (striated muscle under our control, smooth muscle in organ walls, and cardiac muscle in the heart); and <b>nervous</b> tissue carries electrical signals along long, thin cells called neurons.',
    'real size = image size ÷ magnification      1 mm = 1000 µm      cell length ≈ field of view ÷ cells across      count = density × area',
    'Change mm to µm (× 1000) before or after dividing by the magnification. For the field of view, divide its width by the number of cells across. For a count, multiply the number per mm² by the area seen.',
    'Peel the thin skin from inside a piece of onion, lay it flat on a glass slide with a drop of water and look at it under a school microscope. Count how many cells fit across the view.',
    [ chp('Growing tip', 'A bean root keeps getting <b>longer</b> all season, adding new cells just behind its tip. Which tissue is at work there?', ['Apical meristem, with cells that keep dividing', 'Xylem, which carries water up to the leaves', 'Cork, made of dead cells that protect', 'Phloem, which brings food down to the root'], 1,
        'The apical meristem at the tip has small, thin-walled cells with large nuclei that divide again and again. The new cells behind it grow longer and later become permanent tissues such as xylem and phloem.', r1),
      pic('Real size', 'You look at cheek cells at <b>400×</b> magnification. The image of one cell is <b>24 mm</b> wide. What is the cell\'s real width in micrometres (µm)?', 60, [0, 100, 1, 'real width (µm)'],
        'Real size = 24 mm ÷ 400 = 0.06 mm, and 0.06 × 1000 = 60 µm. Cheek cells are flat squamous epithelium, like tiles lining the mouth.', r2),
      pic('Onion cells', 'The field of view of a microscope is <b>2000 µm</b> wide. Across it you count <b>8 onion skin cells</b> lying end to end. About how long is one cell?', 250, [0, 500, 5, 'length of one cell (µm)'],
        'Length ≈ 2000 µm ÷ 8 = 250 µm, that is a quarter of a millimetre. Onion skin is a protective epidermis of tightly packed cells with no gaps between them.', r3),
      chp('Food pipes', 'In a stem, <b>xylem</b> carries water and minerals up from the roots. What does <b>phloem</b> carry?', ['Water from the roots, only upwards', 'Food made in the leaves, up and down', 'Air from the leaves down to the roots', 'Minerals from the soil, only downwards'], 2,
        'Phloem carries sugars and other food made in the leaves to every part that needs it, up to flowers and fruits and down to roots and storage organs. Xylem moves water and minerals upwards only.', r4),
      chp('Never tired', 'A muscle tissue has <b>striped, branched</b> cells joined end to end, and it contracts all through life without getting tired. Which muscle is it?', ['Skeletal muscle in the arm', 'Smooth muscle in the gut wall', 'Cardiac muscle in the heart', 'Nervous tissue in the brain'], 3,
        'Cardiac muscle is striated like skeletal muscle, but its cells branch and join at special discs so the whole heart beats together. It works involuntarily, about 100,000 times a day.', r5),
      pic('Blood is a tissue', 'Blood is a connective tissue. A sample has about <b>5,000,000</b> red cells and <b>8,000</b> white cells in each microlitre. How many red cells are there for every white cell?', 625, [0, 1000, 5, 'red cells per white cell'],
        '5,000,000 ÷ 8,000 = 625 red cells for every white cell. Red cells carry oxygen, white cells fight infection, and platelets help blood to clot, all floating in liquid plasma.', r6),
      chp('Long cells', 'Some <b>nerve cells</b> run from the bottom of the spine to the toes, over <b>1 m</b> long. Why is it useful for a neuron to be so long and thin?', ['It stores more fat to give energy', 'It holds the bones of the leg together', 'It carries signals fast over long distances', 'It carries oxygen from the lungs to the toes'], 3,
        'A neuron passes an electrical signal along its axon. One long cell, wrapped in fatty myelin, sends the message in a few hundredths of a second, much faster than handing it from cell to cell.', r7),
      pic('Leaf pores', 'The lower epidermis of a leaf has about <b>300 stomata</b> in each mm². The field of view of your microscope covers <b>0.5 mm²</b>. About how many stomata should you see?', 150, [0, 300, 5, 'stomata in view'],
        'Count ≈ 300 × 0.5 = 150 stomata. Each stoma is a pore between two guard cells, which open it to let carbon dioxide in and close it to save water.', r8) ]);
})();
