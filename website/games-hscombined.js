/* ================= HIGH SCHOOL · Real world · The combined cycle plant (syllabus topic H121) =================
   A gas turbine (compressor, combustor, turbine, generator) whose hot exhaust runs through a heat recovery boiler,
   making steam for a second, steam turbine with its own generator, condenser and feed pump; the cooled gas leaves
   by the chimney. A parcel of gas travels the gas path while its temperature graph is drawn below; both generators turn.
   Eight rounds: gas turbine efficiency, heat left in the exhaust, overall efficiency, steam cycle efficiency,
   exhaust cooling in the boiler, fuel saved (choice), why a condenser (choice), why the chimney gas stays warm (choice).
   All motion runs on the fixed demo data, never on the slider value being right. Placed in Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · The Combined Cycle Plant';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', METAL = '#9aa1b2', STEAMC = '#e0705a', WATERC = '#3f86d6', COOL = '#2aa198', GOLD = '#e8a316';
  const fr = x => x - Math.floor(x);
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(11, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const pipe = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };

  /* ---- polylines measured once: point at a fraction of the length ---- */
  const route = pts => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const at = f => { let d = Math.max(0, Math.min(1, f)) * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const q = seg[i] ? Math.min(1, d / seg[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q, i, q]; } d -= seg[i]; } };
    const fAt = i => { let d = 0; for (let k = 0; k < i; k++) d += seg[k]; return d / L; };
    return { pts, at, fAt, L }; };
  const dots = (ctx, R, n, per, colAt, r = 3.2) => { const t = now(); for (let k = 0; k < n; k++) { const f = fr(k / n + t / per), p = R.at(f); dot(ctx, p[0], p[1], colAt(f), r); } };

  /* ---- the gas path and its temperatures (fixed demo data) ---- */
  // air in → compressor → combustor → turbine → duct → heat recovery boiler → chimney
  const GAS = route([[66, 75], [90, 75], [150, 75], [195, 75], [255, 75], [290, 80], [440, 80], [457, 80], [457, 4]]);
  const GT_T = [20, 20, 400, 1300, 600, 600, 100, 100, 90];
  const tempAt = f => { const p = GAS.at(f), i = p[2]; return GT_T[i] + (GT_T[i + 1] - GT_T[i]) * p[3]; };
  const mix = (a, b, f) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * f)).join(',') + ')';
  const tcol = c => c < 500 ? mix([90, 140, 220], [240, 190, 60], Math.max(0, (c - 20) / 480)) : mix([240, 190, 60], [215, 60, 40], Math.min(1, (c - 500) / 800));
  // steam–water loop: condenser → pump → economiser → drum → superheater → steam turbine → condenser
  const LOOP = route([[245, 262], [380, 262], [485, 262], [485, 140], [410, 140], [410, 40], [370, 16], [322, 16], [316, 40], [316, 128], [316, 195], [252, 195], [210, 195], [210, 242], [225, 262], [245, 262]]);
  const DRUM_F = LOOP.fAt(6);
  const loopCol = f => f < DRUM_F ? WATERC : f < LOOP.fAt(13) ? STEAMC : '#8fb6e6';
  const ELEC1 = route([[35, 98], [35, 150]]), ELEC2 = route([[98, 195], [58, 195]]), FUEL = route([[172, 12], [172, 52]]);

  // a part label with a thin leader line (no leader when px is null); long labels wrap inside maxW
  const tag = (ctx, key, px, py, lx, ly, align = 'left', maxW = 110) => { if (px != null) { line(ctx, px, py, lx + (align === 'left' ? -3 : align === 'right' ? 3 : 0), ly - 4, '#8a8fa8', 1.2); dot(ctx, px, py, '#8a8fa8', 2.5); }
    const s = T(key); ctx.save(); ctx.font = '800 13px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 14, '#4a4f63', 13, align)); };

  // blades as a dashed row that drifts, so the row reads as turning
  const blades = (ctx, x, y0, y1, ph, col) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([5, 4]); ctx.lineDashOffset = -ph; line(ctx, x, y0 + 2, x, y1 - 2, col, 3); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const genr = (ctx, x, y, w, h, ang) => { ctx.fillStyle = '#7d8496'; U.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const cx = x + w / 2, cy = y + h / 2; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, TAU); ctx.fillStyle = '#c9cfdc'; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.fillStyle = '#c8742c'; U.rr(ctx, -12, -4, 24, 8, 3); ctx.fill(); ctx.restore(); dot(ctx, cx, cy, DARK, 3); };
  const hilite = (ctx, x, y, w, h) => { ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = '#8c7ac9'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.restore(); };

  /* ---- the whole plant, drawn in its own frame (about 490 × 275) placed at (ox, oy) ---- */
  const OX = 15, OY = 124;
  const plant = (ctx, o = {}) => { const t = now(), spin = t * TAU * 0.6, ph = t * 30;
    ctx.save(); ctx.translate(OX, OY);
    // electricity leaving both generators
    pipe(ctx, ELEC1.pts, '#c9a24a', 3); pipe(ctx, ELEC2.pts, '#c9a24a', 3); arrow(ctx, 35, 140, 35, 156, GOLD, 3); arrow(ctx, 66, 195, 52, 195, GOLD, 3);
    dots(ctx, ELEC1, 3, 1.6, () => GOLD, 3); dots(ctx, ELEC2, 3, 1.6, () => GOLD, 3);
    // gas turbine: generator, shaft, compressor, combustor, turbine
    genr(ctx, 8, 52, 54, 46, spin); line(ctx, 62, 75, 92, 75, DARK, 5);
    arrow(ctx, 66, 50, 90, 50, '#7aa2d8', 3); arrow(ctx, 66, 100, 90, 100, '#7aa2d8', 3);
    poly(ctx, [[90, 40], [150, 57], [150, 93], [90, 110]], '#d6dff0', DARK, 2);
    poly(ctx, [[195, 57], [255, 35], [255, 115], [195, 93]], '#e4dcd6', DARK, 2);
    ctx.fillStyle = '#f6d7b8'; U.rr(ctx, 150, 52, 45, 46, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const fl = 1 + 0.12 * Math.sin(t * TAU * 0.8); ctx.fillStyle = 'rgba(240,120,40,.85)'; ctx.beginPath(); ctx.ellipse(170, 75, 15 * fl, 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,90,.9)'; ctx.beginPath(); ctx.ellipse(167, 75, 8 * fl, 5, 0, 0, TAU); ctx.fill();
    pipe(ctx, FUEL.pts, '#a0835a', 5); dots(ctx, FUEL, 3, 1.5, () => '#6b4f2a', 2.6);
    [100, 112, 124, 136].forEach((x, i) => { const h = 35 - (x - 90) * 17 / 60; blades(ctx, x, 75 - h, 75 + h, ph + i * 2, '#6f7f9e'); });
    [205, 219, 233, 246].forEach((x, i) => { const h = 18 + (x - 195) * 22 / 60; blades(ctx, x, 75 - h, 75 + h, ph + i * 2, '#8d7f78'); });
    U.text(ctx, 'GT', 226, 81, { size:13, color:'#5a4c45', align:'center', bg:'rgba(255,255,255,.85)' });
    // duct, heat recovery boiler with its gas fill (hot on the left, cooler on the right), chimney
    const gr = ctx.createLinearGradient(255, 0, 470, 0); gr.addColorStop(0, 'rgba(240,150,70,.55)'); gr.addColorStop(0.2, 'rgba(240,150,70,.5)'); gr.addColorStop(0.9, 'rgba(200,205,220,.45)');
    poly(ctx, [[255, 35], [290, 30], [290, 130], [255, 115]], gr, DARK, 2);
    ctx.fillStyle = gr; ctx.fillRect(290, 30, 150, 100); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(290, 30, 150, 100);
    ctx.fillStyle = 'rgba(205,210,222,.55)'; ctx.fillRect(442, 4, 30, 126); ctx.strokeStyle = DARK; ctx.strokeRect(442, 4, 30, 126);
    for (let k = 0; k < 3; k++) { const q = fr(t / 4 + k / 3); ctx.fillStyle = 'rgba(170,175,190,' + (0.45 * (1 - q)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(457 + 6 * Math.sin(k * 2 + q * 3), 2 - q * 6, 5 + q * 5, 0, TAU); ctx.fill(); }
    // tube banks: superheater (hot end), evaporator under the drum, economiser (cool end)
    [[316, '#c4553f'], [350, '#8a6fa8'], [410, '#3f78c0']].forEach(([x, c]) => { for (let y = 40; y <= 122; y += 10) { dot(ctx, x - 5, y, c, 3); dot(ctx, x + 5, y + 5, c, 3); } });
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 318, 8, 50, 17, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(96,160,226,.6)'; ctx.fillRect(321, 17, 44, 6);
    line(ctx, 345, 25, 345, 32, DARK, 3);
    // steam turbine with its generator, condenser and the feed pump
    pipe(ctx, [[316, 128], [316, 195], [252, 195]], '#c98a7d', 6);
    pipe(ctx, [[245, 262], [485, 262], [485, 140], [410, 140], [410, 130]], '#7fa6d6', 6);
    poly(ctx, [[175, 160], [250, 180], [250, 210], [175, 230]], '#e9e2dc', DARK, 2);
    [186, 200, 214, 228, 242].forEach((x, i) => { const h = 35 - (x - 175) * 20 / 75; blades(ctx, x, 195 - h, 195 + h, ph * 0.8 + i * 2, '#8d7f78'); });
    U.text(ctx, 'ST', 207, 201, { size:13, color:'#5a4c45', align:'center', bg:'rgba(255,255,255,.85)' });
    line(ctx, 152, 195, 175, 195, DARK, 5); genr(ctx, 98, 172, 54, 46, spin * 0.9 + 1);
    ctx.fillStyle = '#e3eaf3'; U.rr(ctx, 175, 238, 70, 34, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, 210, 230, 210, 238, DARK, 6);
    [248, 262].forEach((y, i) => { ctx.strokeStyle = COOL; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.lineDashOffset = (i ? 1 : -1) * t * 18; line(ctx, 160, y, 241, y, COOL, 3); ctx.setLineDash([]); ctx.lineDashOffset = 0; });
    arrow(ctx, 158, 248, 176, 248, COOL, 2.5); arrow(ctx, 176, 262, 158, 262, COOL, 2.5);
    const px = 380, py = 262; ctx.beginPath(); ctx.arc(px, py, 10, 0, TAU); ctx.fillStyle = '#c9cfdc'; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 3; k++) { const a = t * 6 + k * TAU / 3; line(ctx, px, py, px + 8 * Math.cos(a), py + 8 * Math.sin(a), DARK, 2); }
    dots(ctx, LOOP, 26, 9, loopCol, 3);
    // gas flowing along its path, coloured by its temperature, and the tracked parcel
    dots(ctx, GAS, 16, 6, f => tcol(tempAt(f)), 3.4);
    const sp = fr(0.55 + t / 9), P = GAS.at(sp); ctx.beginPath(); ctx.arc(P[0], P[1], 7, 0, TAU); ctx.fillStyle = tcol(tempAt(sp)); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = DARK; ctx.lineWidth = 1.2; ctx.stroke();
    // labels
    tag(ctx, 'air', null, 0, 64, 40); tag(ctx, 'fuel', null, 0, 180, 16); tag(ctx, 'compressor', 118, 104, 92, 132, 'left', 90);
    tag(ctx, 'heat recovery boiler', 365, 128, 336, 162, 'left', 128); tag(ctx, 'chimney', null, 0, 438, 14, 'right', 50);
    tag(ctx, 'condenser', 238, 268, 252, 250, 'left', 110); tag(ctx, 'cooling water', null, 0, 154, 250, 'right', 90);
    tag(ctx, 'generator', null, 0, 125, 166, 'center', 100);
    if (o.hi) hilite(ctx, ...o.hi);
    ctx.restore();
    graph(ctx, sp); };

  /* ---- gas temperature along the path, drawn up to the parcel (the whole curve stays faint) ---- */
  const GX0 = 70, GX1 = 495, GYB = 500, GYT = 420, GTOP = 1400;
  const gX = f => GX0 + (GX1 - GX0) * f, gY = c => GYB - (GYB - GYT) * c / GTOP;
  const BANDS = [[1, 2, '#d6dff0'], [2, 3, '#f6d7b8'], [3, 4, '#e4dcd6'], [5, 6, '#f3c9a8'], [7, 8, '#cdd2de']];
  const graph = (ctx, sp) => { ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, 15, 404, 490, 114, 10); ctx.fill();
    line(ctx, GX0, GYB, GX1, GYB, SOFT, 2); line(ctx, GX0, GYB, GX0, GYT - 6, SOFT, 2);
    [0, 500, 1000].forEach(c => { line(ctx, GX0 - 5, gY(c), GX0, gY(c), SOFT, 2); txt(ctx, String(c), GX0 - 8, gY(c) + 4, SOFT, 12, 'right'); });
    BANDS.forEach(([a, b, c]) => { ctx.fillStyle = c; ctx.fillRect(gX(GAS.fAt(a)), GYB + 3, gX(GAS.fAt(b)) - gX(GAS.fAt(a)), 8); });
    txt(ctx, T('gas temperature') + ' (°C)', GX1, 416, SOFT, 13, 'right');
    const curve = (f1, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(gX(0), gY(GT_T[0]));
      for (let i = 1; i < GAS.pts.length; i++) { const fi = GAS.fAt(i); if (fi >= f1) { ctx.lineTo(gX(f1), gY(tempAt(f1))); break; } ctx.lineTo(gX(fi), gY(GT_T[i])); } ctx.stroke(); };
    curve(1, 'rgba(123,92,255,.25)', 2); curve(sp, VIO, 3.5);
    ctx.beginPath(); ctx.arc(gX(sp), gY(tempAt(sp)), 5.5, 0, TAU); ctx.fillStyle = tcol(tempAt(sp)); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); };

  /* ---- slider rounds: the given data on the right and a plain meter that follows the slider ---- */
  const data = (ctx, list) => list.forEach((s, i) => txt(ctx, s, 712, 236 + i * 34, VIO, 19));
  const meter = (ctx, v, max, marks, unit) => { const x = 590, y0 = 130, y1 = 470, f = Math.max(0, Math.min(1, v / max)), Y = m => y1 - (y1 - y0) * m / max;
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y0, 40, y1 - y0, 8); ctx.fill();
    if (f > 0.004) { ctx.fillStyle = 'rgba(123,92,255,.5)'; U.rr(ctx, x, y1 - (y1 - y0) * f, 40, Math.max(8, (y1 - y0) * f), 8); ctx.fill(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; U.rr(ctx, x, y0, 40, y1 - y0, 8); ctx.stroke();
    marks.forEach(m => { line(ctx, x - 8, Y(m), x, Y(m), DARK, 2); txt(ctx, String(m), x - 12, Y(m) + 5, SOFT, 14, 'right'); }); txt(ctx, unit, x + 20, y1 + 26, SOFT, 16, 'center'); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ---- round pictures ---- */
  const HI_GT = [84, 30, 178, 90], HI_ST = [92, 150, 400, 128], HI_HRSG = [284, 24, 162, 112], HI_COND = [168, 232, 84, 46], HI_CHIM = [436, -2, 42, 136];
  const r1 = (ctx, v) => { plant(ctx, { hi:HI_GT }); meter(ctx, v, 100, [0, 25, 50, 75, 100], '%'); data(ctx, ['Q_in = 100 MW', 'P_GT = 40 MW']); };
  const r2 = (ctx, v) => { plant(ctx, { hi:HI_HRSG }); meter(ctx, v, 100, [0, 25, 50, 75, 100], 'MW'); data(ctx, ['Q_in = 100 MW', 'P_GT = 40 MW']); };
  const r3 = (ctx, v) => { plant(ctx); meter(ctx, v, 100, [0, 25, 50, 75, 100], '%'); data(ctx, ['Q_in = 100 MW', 'P_GT = 40 MW', 'P_ST = 20 MW']); };
  const r4 = (ctx, v) => { plant(ctx, { hi:HI_ST }); meter(ctx, v, 100, [0, 25, 50, 75, 100], '%'); data(ctx, ['Q_ex = 60 MW', 'P_ST = 20 MW']); };
  const r5 = (ctx, v) => { plant(ctx, { hi:HI_HRSG }); meter(ctx, v, 800, [0, 200, 400, 600, 800], '°C'); data(ctx, ['T_in = 600 °C', 'T_out = 100 °C']); };
  const r6 = ctx => plant(ctx);
  const r7 = ctx => plant(ctx, { hi:HI_COND });
  const r8 = ctx => plant(ctx, { hi:HI_CHIM });

  /* ================= H121 · The combined cycle plant ================= */
  G('w-energy')('H121', 'hscombined', '🏭', 'Combined Cycle Plant', 'Combined Cycle: η = (P_GT + P_ST) ÷ Q_in',
    'A <b>gas turbine</b> sucks in air, squeezes it in a compressor, burns fuel in it and lets the very hot gas spin a turbine that drives a generator. Its <b>efficiency</b> is η = electric power out ÷ fuel heat in, and on its own it is only about 40 %: most of the energy leaves in the exhaust, still at about 600 °C. Energy is conserved, so the exhaust carries roughly <b>fuel heat − electric power</b>. A <b>combined cycle</b> plant does not waste it: a <b>heat recovery boiler</b> uses the exhaust to boil water, and the steam drives a second, <b>steam turbine</b> with its own generator. Both run on the same fuel, so the overall efficiency is <b>(P_GT + P_ST) ÷ Q_in</b>, about 60 %. A <b>condenser</b> turns the used steam back into water at very low pressure, so the steam does more work and the water goes round again. The gas leaves the chimney still warm, about 100 °C, so that acidic droplets do not form and because cooler gas cannot boil water usefully.',
    'η = P_out ÷ Q_in      Q_exhaust ≈ Q_in − P_GT      η_overall = (P_GT + P_ST) ÷ Q_in      η_steam = P_ST ÷ Q_exhaust      Q_fuel = P ÷ η      ΔT = T_in − T_out',
    'Efficiency = useful power out ÷ power in; multiply by 100 for a percentage. Energy is conserved: whatever does not become electricity leaves as heat. Always check which input a ratio uses: the fuel heat or the exhaust heat.',
    'Feel the warm air blowing from the outdoor unit of an air conditioner or the back of a fridge: that is waste heat. Look up a power station near you and find out whether it burns coal or gas, whether it is combined cycle, and its efficiency.',
    [ pic('Gas turbine efficiency', 'The gas turbine burns fuel that releases <b>100 MW</b> of heat, and its generator gives <b>40 MW</b> of electric power. Set its efficiency in %.', 40, [0, 100, 1, 'efficiency (%)'],
        'η = P_out ÷ Q_in = 40 MW ÷ 100 MW = 0.40 = 40 %.', r1),
      pic('Heat in the exhaust', 'The gas turbine takes in <b>100 MW</b> of fuel heat and gives <b>40 MW</b> of electricity. About how much heat leaves in its hot exhaust gas, in MW? Ignore small losses.', 60, [0, 100, 1, 'exhaust heat (MW)'],
        'Energy is conserved: 100 MW − 40 MW = 60 MW leaves in the hot exhaust (ignoring the small losses from the casing and bearings).', r2),
      pic('Overall efficiency', 'The exhaust heat boils water, and the <b>steam turbine</b> gives another <b>20 MW</b>. With the gas turbine\'s <b>40 MW</b>, both run on the same <b>100 MW</b> of fuel heat. Set the overall efficiency of the plant, in %.', 60, [0, 100, 1, 'overall efficiency (%)'],
        'Total electric power = 40 + 20 = 60 MW from the same 100 MW of fuel heat, so η = 60 ÷ 100 = 0.60 = 60 %.', r3),
      pic('Steam cycle efficiency', 'The steam cycle receives <b>60 MW</b> of exhaust heat and makes <b>20 MW</b> of electricity. Set its efficiency, to the nearest whole %.', 33, [0, 100, 1, 'steam cycle efficiency (%)'],
        'η_steam = 20 MW ÷ 60 MW ≈ 0.33 ≈ 33 %. It is lower than the gas turbine\'s 40 % because its heat arrives at a much lower temperature.', r4),
      pic('Cooling the exhaust', 'The exhaust gas enters the heat recovery boiler at <b>600 °C</b> and leaves for the chimney at <b>100 °C</b>. By how many °C does the boiler cool it?', 500, [0, 800, 10, 'temperature drop (°C)'],
        'ΔT = 600 − 100 = 500 °C. The boiler takes this heat from the gas to heat the water, boil it and superheat the steam.', r5),
      chp('Fuel saved', 'To make <b>60 MW</b> of electricity the combined plant burns <b>100 MW</b> of fuel heat. A plant that is only <b>40 %</b> efficient would need more fuel for the same <b>60 MW</b>. How much less fuel does the combined plant burn?',
        ['20 % less: 60 % minus 40 %', 'A third less: 100 MW, not 150 MW', '40 % less: 60 MW, not 100 MW', '60 % less: it is 60 % efficient'], 2,
        'The 40 % plant needs 60 ÷ 0.40 = 150 MW of fuel heat; the combined plant needs 100 MW. It saves 150 − 100 = 50 MW, and 50 ÷ 150 = 1/3: a third less fuel, and a third less CO₂.', r6),
      chp('Why a condenser?', 'After the steam turbine the steam goes into a <b>condenser</b>, cooled by cold water, where it turns back into liquid water. Why does the plant need it?',
        ['It cools the turbine so the blades do not melt', 'It stores spare steam for when demand is high', 'Low pressure after it: more work; water reused', 'It cleans the smoke before the chimney'], 3,
        'Condensing the steam makes a very low pressure after the turbine, so the steam expands further and does more work on the blades. The condensed water is pure, and the pump sends it back to the boiler, so the same water goes round and round.', r7),
      chp('Warm chimney gas', 'The gas leaves the chimney at about <b>100 °C</b>, not at room temperature. Why is it not cooled further in the boiler?',
        ['Cooler gas would slow down the gas turbine', 'The boiler tubes would freeze in cold gas', 'Heat cannot leave a gas below 100 °C', 'Acid droplets would form; too cool to boil water'], 4,
        'Burning fuel makes water vapour and some acidic gases. Cooled too far, the vapour condenses into acidic droplets that eat away the tubes and the chimney. And gas near 100 °C is too cool to boil water usefully, so more tubes would cost a lot for very little steam.', r8) ]);
})();
