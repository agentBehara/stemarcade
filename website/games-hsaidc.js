/* ================= HIGH SCHOOL · Real world · AI training cluster (syllabus topic H170) =================
   A fictional AI model trained on a fictional site: the work of training (about 6 × parameters × tokens operations),
   a hall of accelerator racks on a network, the power line and cooling plant, and the energy of one run.
   Eight rounds: training work, training time from the cluster's useful speed, site power with the PUE, energy of one run,
   the same energy in homes' yearly use, why dense racks are water-cooled, the useful fraction of a training step,
   and a fair statement about a much bigger cluster (AGI and ASI are ideas, not existing systems).
   Placed in Real World → Data Centres. No company or product names. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Data Centres · AI Training Cluster';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#3b4252', TRAY = '#596173', LED = '#5fdc7a', LEDOFF = '#2e6b3b', ELEC = '#d9a400',
    COLD = '#2f7fd8', HOT = '#d9473f', COLDL = '#dcebfb', HEAT = '#e07a1f', METAL = '#9aa1b2', LINK = '#c9cede';
  const frac = x => x - Math.floor(x);
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const path = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // dots travelling along a polyline at `speed` px/s, `gap` px apart
  const dotsAlong = (ctx, pts, speed, gap, col, R = 4) => { const lens = []; let L = 0; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); lens.push(l); L += l; }
    const off = (now() * speed) % gap; for (let s0 = off; s0 < L; s0 += gap) { let s = s0, j = 0; while (j < lens.length - 1 && s > lens[j]) { s -= lens[j]; j++; }
      const f = lens[j] ? Math.min(1, s / lens[j]) : 0; dot(ctx, pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f, col, R); } };
  // text that shrinks to stay within maxW (labels are longer in some languages)
  const fit = (ctx, s, x, y, col, size, align, maxW) => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const data = (ctx, list, x = 700, y = 226, col = VIO) => list.forEach((s, i) => fit(ctx, s, x, y + i * 28, col, 17, 'left', 235));
  // a rack of accelerator trays; each tray light is on for `duty` of its cycle (cycles of about 1.6 s, staggered)
  const rack = (ctx, x, y, w, h, k = 0, duty = 0.5) => { const t = now(); ctx.fillStyle = DARK; U.rr(ctx, x, y, w, h, 5); ctx.fill();
    const n = Math.floor((h - 12) / 18); for (let i = 0; i < n; i++) { const yy = y + 8 + i * 18; ctx.fillStyle = TRAY; ctx.fillRect(x + 5, yy, w - 10, 13);
      const on = frac(t / 1.6 + i * 0.618 + k * 0.371) < duty; ctx.fillStyle = on ? LED : LEDOFF; ctx.fillRect(x + w - 13, yy + 4, 5, 5); } };
  const fan = (ctx, x, y, R, spd = 6) => { const a0 = now() * spd; circ(ctx, x, y, R + 5, '#e9ecf2', DARK, 2);
    ctx.fillStyle = '#8a93a6'; for (let k = 0; k < 3; k++) { const a = a0 + k * TAU / 3; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * R * 0.5, y + Math.sin(a) * R * 0.5, R * 0.5, R * 0.2, a, 0, TAU); ctx.fill(); }
    circ(ctx, x, y, 4, DARK); };
  const house = (ctx, x, y, lit, k) => { const t = now(); ctx.fillStyle = lit ? '#fff4d6' : '#eef0f5'; ctx.fillRect(x, y, 34, 26); ctx.strokeStyle = lit ? '#b98a2a' : '#b6bccb'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 34, 26);
    ctx.fillStyle = lit ? '#c9643a' : '#c9cede'; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 17, y - 18); ctx.lineTo(x + 38, y); ctx.closePath(); ctx.fill();
    const g = lit ? 0.75 + 0.25 * Math.sin(t * 1.3 + k * 1.9) : 0; ctx.fillStyle = lit ? 'rgba(242,193,78,' + g.toFixed(2) + ')' : '#d5d9e3'; ctx.fillRect(x + 6, y + 7, 9, 9); ctx.fillRect(x + 20, y + 7, 9, 9); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures (picture area x 20…680, value badge at x 700…920, y 90…186, notes under it) ---- */
  // R1: tokens stream from the data into the model; signals run forward, then corrections run backward; one block per 10²² operations set
  const NET = [[320, [190, 235, 280, 325]], [400, [168, 213, 258, 303, 348]], [480, [190, 235, 280, 325]]];
  const TOKC = [VIO, ORG, BLU, GRN, '#c264b5'];
  const r1 = (ctx, v) => { const t = now();
    // the training data: a stack of pages
    for (let k = 2; k >= 0; k--) { const x = 46 + k * 8, y = 200 - k * 8; ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 92, 120, 6); ctx.fill(); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.stroke();
      if (!k) for (let i = 0; i < 6; i++) line(ctx, x + 12, y + 20 + i * 16, x + 80 - (i % 3) * 14, y + 20 + i * 16, '#c3c8d6', 3); }
    fit(ctx, T('training data'), 100, 350, INK, 15, 'center', 150); fit(ctx, '10¹² ' + T('tokens'), 100, 374, VIO, 16, 'center', 150);
    // tokens flowing into the model
    ctx.save(); ctx.beginPath(); ctx.rect(150, 240, 150, 50); ctx.clip();
    for (let i = 0; i < 5; i++) { const x = 150 + frac(t * 0.3 + i / 5) * 160 - 14; ctx.fillStyle = TOKC[i]; U.rr(ctx, x, 256, 24, 16, 5); ctx.fill(); } ctx.restore();
    arrow(ctx, 270, 296, 300, 296, SOFT, 2);
    // the model: three layers of nodes, every link a parameter
    ctx.fillStyle = '#f5f3ff'; U.rr(ctx, 298, 150, 204, 222, 18); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    const per = 3.2, ph = frac(t / per), fwd = ph < 0.5, q = fwd ? ph * 2 : (ph - 0.5) * 2;
    for (let l = 0; l < 2; l++) { const [xa, ya] = NET[l], [xb, yb] = NET[l + 1];
      ya.forEach(y0 => yb.forEach(y1 => { line(ctx, xa, y0, xb, y1, LINK, 1.5);
        const u = fwd ? (q * 2 - l) : ((1 - q) * 2 - l); if (u >= 0 && u <= 1) dot(ctx, xa + (xb - xa) * u, y0 + (y1 - y0) * u, fwd ? VIO : ORG, 3); })); }
    NET.forEach(([x, ys]) => ys.forEach(y => circ(ctx, x, y, 10, '#fff', '#7b6aa8', 2.5)));
    fit(ctx, T('AI model'), 400, 396, INK, 15, 'center', 200); fit(ctx, '10¹⁰ ' + T('parameters'), 400, 420, VIO, 16, 'center', 220);
    // forward and backward legend
    arrow(ctx, 60, 440, 100, 440, VIO, 3); fit(ctx, T('forward pass') + '  × 2', 110, 446, VIO, 15, 'left', 420);
    arrow(ctx, 100, 466, 60, 466, ORG, 3); fit(ctx, T('backward pass') + '  × 4', 110, 472, ORG, 15, 'left', 420);
    // the work set on the slider: one block per 10²² operations
    const n = Math.max(0, Math.min(20, v)); line(ctx, 556, 472, 664, 472, SOFT, 2);
    for (let i = 0; i < Math.ceil(n); i++) { const hh = Math.min(1, n - i) * 14.5; ctx.fillStyle = i % 2 ? '#9d86ff' : VIO; ctx.fillRect(570, 470 - i * 16.5 - hh, 80, hh); }
    data(ctx, ['N = 10¹⁰', 'D = 10¹²', 'C ≈ 6 × N × D']); ctx.fillStyle = VIO; ctx.fillRect(700, 296, 16, 13); txt(ctx, '= 10²²', 724, 310, SOFT, 16); };

  // R2: ten racks (100 chips each) on a network; tray lights busy 40 % of the time; the slider sets the time on a ruler in hours
  const r2 = (ctx, v) => { const t = now();
    path(ctx, [[52, 140], [500, 140]], '#8a93a6', 4); ctx.strokeStyle = '#d6ecff'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(52, 140); ctx.lineTo(500, 140); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 500, 128, 70, 24, 5); ctx.fill(); for (let i = 0; i < 6; i++) dot(ctx, 510 + i * 10, 140, frac(t * 0.8 + i * 0.37) < 0.5 ? LED : LEDOFF, 2.5);
    for (let k = 0; k < 10; k++) { const x = 34 + k * 46; line(ctx, x + 18, 140, x + 18, 160, '#8a93a6', 2); rack(ctx, x, 160, 38, 210, k, 0.4); }
    fit(ctx, T('accelerator racks'), 260, 396, SOFT, 15, 'center', 440);
    // the time ruler, 0 to 100 hours
    const X = h => 50 + h * 5.8, y = 438; line(ctx, X(0), y, X(100), y, SOFT, 2);
    for (let h = 0; h <= 100; h += 10) { line(ctx, X(h), y, X(h), y + (h % 20 ? 6 : 10), SOFT, 2); if (!(h % 20)) txt(ctx, String(h), X(h), y + 28, SOFT, 14, 'center'); }
    txt(ctx, 'h', X(100) + 14, y + 5, SOFT, 15);
    const vv = Math.max(0, Math.min(100, v)); ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.fillRect(X(0), y - 16, X(vv) - X(0), 14);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(X(vv), y - 2); ctx.lineTo(X(vv) - 8, y - 18); ctx.lineTo(X(vv) + 8, y - 18); ctx.closePath(); ctx.fill();
    data(ctx, ['C = 6 × 10²²', '1000 ' + T('chips'), '10¹⁵ op/s ' + T('per chip'), '40 % ' + T('useful')]); };

  // R3: the power line feeds the racks and the cooling plant; the dots run faster as more power is set
  const r3 = (ctx, v) => { const vv = Math.max(0, Math.min(3000, v)), spd = 12 + vv / 25;
    // pylon
    path(ctx, [[46, 380], [70, 170], [94, 380]], '#7d8496', 4); path(ctx, [[52, 300], [88, 300]], '#7d8496', 3); path(ctx, [[58, 240], [82, 240]], '#7d8496', 3); path(ctx, [[40, 196], [100, 196]], '#7d8496', 4);
    fit(ctx, T('grid supply'), 70, 410, SOFT, 14, 'center', 120);
    // transformer
    ctx.fillStyle = METAL; U.rr(ctx, 140, 250, 56, 70, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); for (let i = 0; i < 4; i++) line(ctx, 148, 262 + i * 14, 188, 262 + i * 14, DARK, 2);
    const wireIn = [[100, 196], [168, 196], [168, 250]], toRacks = [[196, 285], [250, 285], [250, 190], [560, 190]], toCool = [[196, 300], [250, 300], [250, 418], [520, 418]];
    [wireIn, toRacks, toCool].forEach(p => { path(ctx, p, '#5d6475', 5); dotsAlong(ctx, p, spd, 26, ELEC, 3.5); });
    for (let k = 0; k < 6; k++) { const x = 280 + k * 46; line(ctx, x + 18, 190, x + 18, 210, '#5d6475', 2); rack(ctx, x, 210, 38, 160, k, 0.6); }
    fit(ctx, T('accelerator racks'), 410, 392, SOFT, 15, 'center', 260);
    // cooling plant with its fans
    ctx.fillStyle = '#e9ecf2'; U.rr(ctx, 520, 386, 140, 66, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); fan(ctx, 556, 419, 19); fan(ctx, 622, 419, 19);
    fit(ctx, T('cooling plant'), 590, 472, SOFT, 15, 'center', 170);
    data(ctx, ['1000 × 1 kW', 'PUE = 1.2'], 700, 222);
    // bars: the computers' power (given) and the site power set on the slider
    const B = 450, Y = p => B - p / 3000 * 150; line(ctx, 740, B, 920, B, SOFT, 2);
    [0, 1000, 2000, 3000].forEach(p => { line(ctx, 736, Y(p), 742, Y(p), SOFT, 2); txt(ctx, String(p), 732, Y(p) + 5, SOFT, 12, 'right'); });
    ctx.fillStyle = '#5b9be6'; ctx.fillRect(758, Y(1000), 60, B - Y(1000)); ctx.fillStyle = ELEC; ctx.fillRect(846, Y(vv), 60, B - Y(vv));
    fit(ctx, T('computers'), 788, B + 20, SOFT, 13, 'center', 84); fit(ctx, T('whole site'), 876, B + 20, SOFT, 13, 'center', 84); txt(ctx, 'kW', 732, Y(3000) - 12, SOFT, 12, 'right'); };

  // R4: power against time; the shaded area is the energy; a light sweeps through it; the slider fills an energy tank
  const r4 = (ctx, v) => { const t = now(), ox = 90, oy = 418, X = h => ox + h * 10.6, Y = p => oy - p * 178;
    line(ctx, ox, oy, X(52), oy, SOFT, 2); line(ctx, ox, oy, ox, Y(1.6), SOFT, 2);
    for (let h = 0; h <= 50; h += 10) { line(ctx, X(h), oy, X(h), oy + 6, SOFT, 2); txt(ctx, String(h), X(h), oy + 24, SOFT, 13, 'center'); }
    [0.5, 1, 1.5].forEach(p => { line(ctx, ox - 6, Y(p), ox, Y(p), SOFT, 2); txt(ctx, String(p), ox - 10, Y(p) + 5, SOFT, 13, 'right'); });
    fit(ctx, T('power (MW)'), ox + 8, Y(1.6) - 4, SOFT, 14, 'left', 300); fit(ctx, T('time (h)'), X(52), oy + 44, SOFT, 14, 'right', 200);
    const x1 = X(41.7), yp = Y(1.2); ctx.fillStyle = 'rgba(224,122,31,.22)'; ctx.fillRect(ox, yp, x1 - ox, oy - yp);
    const sx = ox + frac(t / 6) * (x1 - ox); ctx.fillStyle = 'rgba(224,122,31,.25)'; ctx.fillRect(Math.max(ox, sx - 30), yp, Math.min(30, sx - ox), oy - yp);
    line(ctx, ox, yp, x1, yp, HEAT, 4); ctx.setLineDash([5, 5]); line(ctx, x1, yp, x1, oy, HEAT, 2); ctx.setLineDash([]);
    dot(ctx, sx, yp, HEAT, 6);
    txt(ctx, '1.2 MW', x1 + 12, yp + 6, HEAT, 16); txt(ctx, '41.7 h', x1 - 8, oy - 10, HEAT, 15, 'right');
    txt(ctx, 'E = P × t', (ox + x1) / 2, (yp + oy) / 2 + 6, HEAT, 20, 'center');
    // the energy tank, 0 to 150 MWh
    const B = 456, top = 232, Ye = e => B - e / 150 * (B - top), vv = Math.max(0, Math.min(150, v));
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 790, top - 6, 90, B - top + 12, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = ELEC; ctx.fillRect(796, Ye(vv), 78, B - Ye(vv));
    for (let e = 0; e <= 150; e += 30) { line(ctx, 778, Ye(e), 790, Ye(e), SOFT, 2); txt(ctx, String(e), 772, Ye(e) + 5, SOFT, 12, 'right'); }
    txt(ctx, 'MWh', 772, top - 16, SOFT, 13, 'right'); };

  // R5: the run's energy shared out to homes: the slider lights one home after another
  const r5 = (ctx, v) => { const n = Math.max(0, Math.min(20, v));
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 30, 196, 140, 170, 12); ctx.fill(); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 3; k++) rack(ctx, 44 + k * 40, 214, 32, 124, k, 0.5);
    fit(ctx, T('training site'), 100, 390, SOFT, 15, 'center', 150); txt(ctx, '50 MWh', 100, 416, ELEC, 18, 'center');
    const wire = [[170, 300], [196, 300], [196, 440], [660, 440]]; path(ctx, wire, '#5d6475', 4); dotsAlong(ctx, wire, 40, 30, ELEC, 3.5);
    for (let i = 0; i < 20; i++) { const r = Math.floor(i / 10), c = i % 10, x = 222 + c * 44, y = 240 + r * 110; line(ctx, x + 17, y + 26, x + 17, 440, '#c3c8d6', 1.5); house(ctx, x, y, i + 0.5 < n, i); }
    // key: one home for a year
    house(ctx, 712, 238, true, 0); txt(ctx, '≈ 10 MWh', 760, 254, ELEC, 17); fit(ctx, T('per home per year'), 712, 290, SOFT, 14, 'left', 225); };

  // R6: a liquid-cooled rack: cool water up the supply pipe, through a cold plate on every tray, warm water back up
  const r6 = ctx => { const t = now();
    ctx.fillStyle = DARK; U.rr(ctx, 60, 140, 150, 326, 8); ctx.fill();
    const SUP = 232, RET = 256, ys = []; for (let i = 0; i < 8; i++) ys.push(158 + i * 38);
    path(ctx, [[SUP, 150], [SUP, 452]], COLD, 7); path(ctx, [[RET, 150], [RET, 452]], HOT, 7);
    ys.forEach((y, i) => { ctx.fillStyle = TRAY; ctx.fillRect(68, y, 134, 28); ctx.fillStyle = '#8fb8e8'; ctx.fillRect(96, y + 6, 56, 16); ctx.strokeStyle = COLD; ctx.lineWidth = 1.5; ctx.strokeRect(96, y + 6, 56, 16);
      ctx.fillStyle = frac(t / 1.6 + i * 0.618) < 0.6 ? LED : LEDOFF; ctx.fillRect(186, y + 11, 5, 5);
      path(ctx, [[SUP, y + 10], [152, y + 10]], '#7fb0ea', 3); path(ctx, [[152, y + 18], [RET, y + 18]], '#ec9d95', 3);
      const u = frac(t * 0.5 + i * 0.13); dot(ctx, SUP - u * (SUP - 152), y + 10, COLD, 2.5); dot(ctx, 152 + u * (RET - 152), y + 18, HOT, 2.5); });
    dotsAlong(ctx, [[SUP, 452], [SUP, 150]], 35, 22, '#d6ecff', 3); dotsAlong(ctx, [[RET, 452], [RET, 150]], 35, 22, '#ffe0dc', 3);
    // pipes to the heat exchanger (CDU) and on to the plant
    const supIn = [[350, 380], [350, 462], [SUP, 462], [SUP, 452]], retOut = [[RET, 150], [RET, 126], [470, 126], [470, 330], [440, 330]];
    path(ctx, supIn, COLD, 7); path(ctx, retOut, HOT, 7);
    ctx.fillStyle = '#e9ecf2'; U.rr(ctx, 320, 280, 120, 100, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = METAL; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 8; i++) { const x = 336 + i * 11, y = i % 2 ? 364 : 296; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    dotsAlong(ctx, supIn, 35, 22, '#d6ecff', 3); dotsAlong(ctx, retOut, 35, 22, '#ffe0dc', 3);
    fit(ctx, T('heat exchanger'), 380, 270, SOFT, 13, 'center', 130);
    fit(ctx, T('cold plates'), 290, 214, COLD, 14, 'left', 170); arrow(ctx, 286, 220, 160, 268, '#8fb8e8', 2);
    txt(ctx, '100 kW', 135, 132, HEAT, 18, 'center');
    // a little air still moves through the rack too
    for (let k = 0; k < 3; k++) { const y = 200 + k * 100, x = 30 + frac(t * 0.4 + k * 0.33) * 22; arrow(ctx, x, y, x + 18, y, '#b6bccb', 2); }
    fit(ctx, T('cool water in'), 360, 440, COLD, 13, 'left', 150); fit(ctx, T('warm water out'), 282, 116, HOT, 13, 'left', 225); };

  // R7: four of the chips: they compute for 0.8 of each step, then share results through the switch for 0.2; a playhead runs along the timeline
  const CHX = [70, 190, 310, 430], SWX = 290, SWY = 308, PER = 2.5;
  const r7 = (ctx, v) => { const t = now(), ph = frac(t / PER), comp = ph < 0.8, sq = comp ? 0 : (ph - 0.8) / 0.2;
    CHX.forEach((x, i) => { const cx = x + 40; path(ctx, [[cx, 240], [cx, 290], [SWX, 290]], '#8a93a6', 3);
      if (!comp) { const go = [[cx, 240], [cx, 290], [SWX, 290], [SWX, SWY]], back = go.slice().reverse(); const pts = sq < 0.5 ? go : back, u = sq < 0.5 ? sq * 2 : (sq - 0.5) * 2;
        let L = 0; const ls = []; for (let j = 0; j < 3; j++) { const l = Math.hypot(pts[j + 1][0] - pts[j][0], pts[j + 1][1] - pts[j][1]); ls.push(l); L += l; }
        let s = u * L, j = 0; while (j < 2 && s > ls[j]) { s -= ls[j]; j++; } const f = ls[j] ? s / ls[j] : 0; dot(ctx, pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f, ORG, 6); }
      ctx.fillStyle = '#4a5163'; U.rr(ctx, x, 160, 80, 80, 8); ctx.fill(); ctx.fillStyle = '#6b7488'; ctx.fillRect(x + 12, 172, 56, 56);
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const on = comp && frac(t * 1.1 + a * 0.23 + b * 0.41 + i * 0.17) < 0.6; ctx.fillStyle = on ? '#b3a3ff' : '#7c8499'; ctx.fillRect(x + 15 + a * 13, 175 + b * 13, 10, 10); } });
    ctx.fillStyle = '#5d6475'; U.rr(ctx, SWX - 50, SWY - 2, 100, 30, 6); ctx.fill(); for (let i = 0; i < 6; i++) dot(ctx, SWX - 36 + i * 14, SWY + 13, comp ? LEDOFF : LED, 3);
    fit(ctx, T('network switch'), SWX, SWY + 48, SOFT, 14, 'center', 200);
    // the timeline: four steps, each 0.8 s computing then 0.2 s sharing
    const x0 = 60, W = 560, sw = W / 4, y = 392;
    for (let k = 0; k < 4; k++) { ctx.fillStyle = VIO; ctx.fillRect(x0 + k * sw, y, sw * 0.8, 26); ctx.fillStyle = ORG; ctx.fillRect(x0 + k * sw + sw * 0.8, y, sw * 0.2, 26); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y, W, 26);
    const hx = x0 + frac(t / (4 * PER)) * W; line(ctx, hx, y - 8, hx, y + 34, INK, 3);
    ctx.fillStyle = VIO; ctx.fillRect(x0, 440, 16, 14); fit(ctx, T('computing') + ' 0.8 s', x0 + 24, 453, VIO, 15, 'left', 270);
    ctx.fillStyle = ORG; ctx.fillRect(x0 + 300, 440, 16, 14); fit(ctx, T('sharing results') + ' 0.2 s', x0 + 324, 453, ORG, 15, 'left', 290);
    // a pie for the share set on the slider
    const vv = Math.max(0, Math.min(100, v)), px = 810, py = 340, R = 74; circ(ctx, px, py, R, '#eceaf6');
    if (vv > 0) { ctx.fillStyle = 'rgba(123,92,255,.55)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R, -Math.PI / 2, -Math.PI / 2 + vv / 100 * TAU); ctx.closePath(); ctx.fill(); }
    circ(ctx, px, py, R, null, DARK, 2); };

  // R8: today's cluster as a small square, and the planned one 1000 times its area, drawn to scale
  const S0 = 11, S1 = S0 * Math.sqrt(1000), BX = 70, BY = 136;
  const r8 = ctx => { const t = now();
    ctx.strokeStyle = '#e4e1f3'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 1; k * S0 < S1; k++) { ctx.moveTo(BX + k * S0, BY); ctx.lineTo(BX + k * S0, BY + S1); ctx.moveTo(BX, BY + k * S0); ctx.lineTo(BX + S1, BY + k * S0); } ctx.stroke();
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 12; ctx.strokeRect(BX, BY, S1, S1); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = DARK; ctx.fillRect(BX, BY + S1 - S0, S0, S0); dot(ctx, BX + S0 / 2, BY + S1 - S0 / 2, frac(t / 1.6) < 0.5 ? LED : LEDOFF, 2.2);
    arrow(ctx, BX + 90, BY + S1 - 60, BX + S0 + 4, BY + S1 - S0 / 2 - 4, INK, 2); fit(ctx, T('this cluster'), BX + 94, BY + S1 - 62, INK, 15, 'left', 240);
    fit(ctx, T('planned cluster') + '  × 1000', BX + S1 / 2, BY + 40, VIO, 17, 'center', 330); };

  /* ================= H170 · AI training cluster ================= */
  G('w-dc')('H170', 'hsaidc', '🏭', 'AI Training Cluster', 'Training Compute: C ≈ 6 × N × D, Energy = Power × Time',
    'Training an AI model means nudging its <b>parameters</b> (the numbers inside it) again and again until it predicts its training data well. A rule of thumb for the work is <b>C ≈ 6 × N × D</b> operations for N parameters and D tokens: about 2 per parameter per token to run the model forward, and about 4 to work out the corrections. The training time is the work divided by the cluster\'s <b>useful speed</b>: chips × operations per second per chip × the fraction of time spent on useful maths. The site\'s power is the computers\' power times the <b>PUE</b>, which adds cooling and other overhead, and <b>energy = power × time</b>. Dense racks need cooling that can carry a great deal of heat, and fast networks stop the chips from waiting for each other. People also debate what much bigger clusters might lead to, such as <b>AGI</b> (AI as capable as people at most tasks) and <b>ASI</b> (beyond people).',
    'C ≈ 6 × N × D      useful speed = chips × speed per chip × useful fraction      time = C ÷ useful speed      site power = PUE × computer power      energy = power × time      useful fraction = computing ÷ (computing + waiting)',
    'Multiply powers of ten by adding their exponents and divide by subtracting them. Change seconds into hours by dividing by 3600, and remember 1 MW = 1000 kW.',
    'Find the power in watts on the label of a laptop charger. Multiply by the hours it is used in a day to get its energy in Wh, then work out how many such days would add up to the energy of one training run in this game.',
    [ pic('Count the work', 'A fictional AI model has <b>10¹⁰ parameters</b> and is trained on <b>10¹² tokens</b> (pieces of words). Training takes about <b>6 operations</b> per parameter per token. Set the total work, in units of 10²² operations.', 6, [0, 20, 1, 'operations (× 10²²)'],
        '6 × 10¹⁰ × 10¹² = 6 × 10²² operations: about 2 per parameter per token for the forward pass and about 4 for the backward pass that works out the corrections. Powers of ten add: 10 + 12 = 22.', r1),
      pic('How long to train?', 'The run needs <b>6 × 10²² operations</b>. The cluster has <b>1000 chips</b>, each able to do <b>10¹⁵ operations per second</b>, but only <b>40 %</b> of that is useful work (the rest is spent waiting for data and the network). How many hours does training take?', 41.7, [0, 100, 0.1, 'training time (h)'],
        'Useful speed = 1000 × 10¹⁵ × 0.4 = 4 × 10¹⁷ op/s. Time = 6 × 10²² ÷ (4 × 10¹⁷) = 1.5 × 10⁵ s = 150 000 s, and 150 000 ÷ 3600 ≈ 41.7 hours, a little under two days.', r2),
      pic('Power for the site', 'Each of the <b>1000 chips</b>, with its share of the server, draws <b>1 kW</b>. Cooling, power conversion and lighting add more: the site\'s <b>PUE</b> (total power ÷ computer power) is <b>1.2</b>. Set the power the whole site draws, in kW.', 1200, [0, 3000, 50, 'site power (kW)'],
        'Computer power = 1000 × 1 kW = 1000 kW. Site power = PUE × computer power = 1.2 × 1000 = 1200 kW = 1.2 MW. The extra 200 kW goes mostly to cooling.', r3),
      pic('Energy for one run', 'The site draws <b>1.2 MW</b> for the whole training run of about <b>41.7 hours</b>. How much energy does one run use, in MWh?', 50, [0, 150, 1, 'energy (MWh)'],
        'Energy = power × time = 1.2 MW × 41.7 h ≈ 50 MWh (exactly 1.2 × 150 000 ÷ 3600 = 50). On the graph it is the area of the rectangle under the power line.', r4),
      pic('Homes for a year', 'A typical home uses about <b>10 MWh</b> of electricity in a year. One training run used <b>50 MWh</b>. For how many homes is that a whole year\'s electricity?', 5, [0, 20, 1, 'homes for a year'],
        '50 ÷ 10 = 5 homes for a year. A model is usually trained many times while it is developed, and answering millions of users afterwards uses energy too.', r5),
      chp('Cool the dense racks', 'New AI racks can draw <b>100 kW</b> or more each, far more than an ordinary server rack. Many are cooled by water pumped through <b>cold plates</b> on the chips instead of by air alone. Why?', ['Fans would be too noisy', 'Water carries far more heat per litre', 'Water makes the chips use less power', 'Air would make the chips rust'], 2,
        '1 L of water (1 kg, c = 4200 J/kg°C) takes in 4200 J for each °C it warms, while 1 L of air (about 1.2 g, c ≈ 1000 J/kg°C) takes only about 1.2 J. That is about 3500 times more, so a thin pipe of water can carry heat that would need a gale of air.', r6),
      pic('Waiting on the network', 'In each training step every chip computes for <b>0.8 s</b>, then waits <b>0.2 s</b> while all the chips share their results over the network. What percentage of the time is useful computing?', 80, [0, 100, 1, 'useful time (%)'],
        'Useful fraction = 0.8 ÷ (0.8 + 0.2) = 0.8 ÷ 1 = 0.8 = 80 %. Faster networks, and sharing results while the next step is already computing, push it higher.', r7),
      chp('A 1000× bigger cluster?', 'A team plans a cluster <b>1000 times</b> bigger than this one. Some say it will create <b>AGI</b> (AI as capable as people at most tasks) or even <b>ASI</b> (beyond people). Which statement is fair?', ['It will surely create AGI', 'More compute cannot change anything', 'Likely more capable, but AGI is not certain', 'ASI already exists today'], 3,
        'So far, more compute and data have usually made models more capable, but AGI and ASI are ideas, not existing systems, and experts disagree about whether and when they could be built. That is why new models are tested for risks before release. A site 1000 times this one would also draw about 1000 × 1.2 MW = 1200 MW at today\'s efficiency.', r8) ]);
})();
