/* ================= HIGH SCHOOL · Real world · Civil & Water: tank nitrogen blanketing (syllabus topic H108) =================
   A fixed-roof crude-oil storage tank with a slight N₂ pressure kept above the oil so that air (oxygen) cannot get in:
   N₂ cylinder bank, pressure regulator, flow-control valve, flowmeter (rotameter), blanket valve on the roof, pressure
   transmitter (PT) and pressure-vacuum relief valve (PVRV), with the transfer pump at the foot of the tank.
   Eight rounds: gauge vs absolute pressure, the N₂ flow that replaces the oil pumped out, the N₂ mass from pV = nRT,
   why oxygen must be kept out, when the PVRV opens, tank breathing V₂ = V₁T₂/T₁, the order of the set points, and the
   transmitter's 4–20 mA signal. Placed in Real World → Roads, Tunnels & Buildings (civil and water).
   Motion rules: the oil level, N₂ flow, venting and the sun follow fixed demo loops from each round's given situation,
   never from whether the slider is right; slider-driven parts only draw the student's own value. In the PVRV and
   set-point rounds the PVRV stays shut so the picture never acts out the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Tank Blanketing';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), STEEL = '#9aa1b2', DARK = '#5d6475', PIPE = '#6d8fbf', N2C = '#3d74b8', OIL = '#4a3526', HC = '#e08a3c';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const pipe = (ctx, pts, col = PIPE, lw = 7) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const flow = (ctx, pts, col, lw, speed) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  // a part label with a thin leader line; side 'r' puts the text right of (lx, ly), 'l' left of it; long labels wrap inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 100, mid = false) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    const y0 = mid ? ly - (rows.length - 1) * 8 : ly; rows.forEach((r, i) => txt(ctx, r, lx, y0 + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 525, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the tank farm corner, x 14…515, y 115…470 ----
     tank shell x 200…460, y 228…452, cone roof peak (330, 198). N₂ riser x 130, top line y 150, blanket valve (246, 182).
     o.level: oil fraction 0…1 of the shell; o.n2: N₂ flowing in 0…1; o.vent: PVRV venting 0…1; o.pump: pump running −1…1
     (+ pumping out, − filling); o.flowV: flowmeter float 0…1 (slider rounds may set it); o.jig: molecule speed;
     o.evap: vapour rising from the oil. */
  const TX0 = 200, TX1 = 460, TY0 = 228, TY1 = 452, PX = 330, PY = 198, RX = 130, LY = 150, BVX = 246, BVY = 182, VX = 425;
  const roofY = x => TY0 - (TY0 - PY) * (1 - Math.abs(x - PX) / (PX - TX0));
  // fixed seeded molecules in the vapour space: [x fraction, y fraction, phase, kind]
  const MOL = Array.from({ length:30 }, (_, i) => [fr(i * 0.6180339 + 0.07), fr(i * 0.4142136 + 0.21), i * 1.7, i % 6 === 2 ? 'hc' : 'n2']);
  // the pump-out / fill loop: 16 s; the oil falls for the first half (N₂ in), then rises (the PVRV vents)
  const cycle = () => { const th = TAU * now() / 16, c = Math.cos(th); return { level:0.47 - 0.15 * Math.sin(th), n2:Math.max(0, c), vent:Math.max(0, -c), pump:c }; };
  const tank = (ctx, o = {}) => { const t = now(), lev = o.level != null ? o.level : 0.5, ly = TY1 - lev * (TY1 - TY0), n2 = o.n2 || 0, vent = o.vent || 0, jig = o.jig || 1;
    // ground
    ctx.fillStyle = '#e9e4d8'; ctx.fillRect(14, 452, 500, 10); line(ctx, 14, 452, 514, 452, '#b9b2a0', 2);
    // N₂ cylinder bank and header
    for (let k = 0; k < 3; k++) { const x = 30 + k * 28; ctx.fillStyle = '#7fa3d6'; U.rr(ctx, x - 11, 318, 22, 132, 9); ctx.fill(); ctx.strokeStyle = '#3d5f94'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = DARK; ctx.fillRect(x - 4, 306, 8, 12); line(ctx, x, 306, x, 300, DARK, 3); }
    pipe(ctx, [[30, 300], [RX, 300]], STEEL, 6);
    // riser, top line and drop to the roof
    const route = [[RX, 300], [RX, LY], [BVX, LY], [BVX, roofY(BVX)]]; pipe(ctx, route, PIPE, 7);
    if (n2 > 0.02) flow(ctx, route, 'rgba(214,236,255,' + (0.35 + 0.65 * n2).toFixed(2) + ')', 3, 10 + 40 * n2);
    // pressure regulator (spring dome over a body) at y 272
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, RX - 12, 264, 24, 18, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#e1b84a'; ctx.beginPath(); ctx.arc(RX + 12, 273, 11, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.stroke();
    // flow-control valve (bow-tie with a hand wheel) at y 226
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(RX - 10, 214); ctx.lineTo(RX + 10, 214); ctx.lineTo(RX - 10, 238); ctx.lineTo(RX + 10, 238); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, RX + 10, 226, RX + 22, 226, DARK, 2); circ(ctx, RX + 26, 226, 5, null, DARK, 2);
    // rotameter: glass tube with a float that rides higher at higher flow
    const fv = o.flowV != null ? o.flowV : n2; ctx.fillStyle = 'rgba(230,242,255,.95)'; U.rr(ctx, RX - 8, 160, 16, 42, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 4; k++) line(ctx, RX - 8, 167 + k * 10, RX - 3, 167 + k * 10, '#8a8fa8', 1);
    const fy = 196 - 30 * Math.min(1, fv) + (fv > 0.02 ? 1.2 * Math.sin(t * 5) : 0); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(RX - 5, fy - 4); ctx.lineTo(RX + 5, fy - 4); ctx.lineTo(RX, fy + 4); ctx.closePath(); ctx.fill();
    // tank shell, roof and insulation bands
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(TX0, TY0, TX1 - TX0, TY1 - TY0);
    ctx.fillStyle = '#dfe3ec'; ctx.beginPath(); ctx.moveTo(TX0 - 4, TY0); ctx.lineTo(PX, PY); ctx.lineTo(TX1 + 4, TY0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    // oil with a gently moving surface
    ctx.fillStyle = OIL; ctx.beginPath(); ctx.moveTo(TX0, TY1); for (let x = TX0; x <= TX1; x += 10) ctx.lineTo(x, ly + 2 * Math.sin(x * 0.05 + t * 1.6)); ctx.lineTo(TX1, TY1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8a6a4c'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = TX0; x <= TX1; x += 10) { const y = ly + 2 * Math.sin(x * 0.05 + t * 1.6); x === TX0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    // molecules in the vapour space (N₂ pairs and a few hydrocarbon vapour molecules)
    const y0 = TY0 + 8, y1 = ly - 9;
    if (y1 > y0) MOL.forEach(([fx, fyy, ph, kind]) => { const x = TX0 + 12 + fx * (TX1 - TX0 - 24) + 6 * Math.sin(t * 1.3 * jig + ph), y = y0 + fyy * (y1 - y0) + 5 * Math.cos(t * 1.1 * jig + ph * 1.3);
      if (kind === 'n2') { const a = t * 0.9 * jig + ph; dot(ctx, x - 3 * Math.cos(a), y - 3 * Math.sin(a), N2C, 3.4); dot(ctx, x + 3 * Math.cos(a), y + 3 * Math.sin(a), N2C, 3.4); }
      else dot(ctx, x, y, HC, 4.5); });
    // vapour leaving the oil surface (always a little; more where o.evap)
    const ev = o.evap || 0.4; for (let k = 0; k < 6; k++) { const p = fr(t * 0.25 + k / 6), x = TX0 + 30 + k * 40 + 6 * Math.sin(t + k), y = ly - 6 - p * Math.max(0, ly - TY0 - 20) * 0.5;
      ctx.globalAlpha = ev * (1 - p); dot(ctx, x, y, HC, 3.5); } ctx.globalAlpha = 1;
    // shell outline on top
    ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.strokeRect(TX0, TY0, TX1 - TX0, TY1 - TY0);
    // N₂ entering through the roof nozzle
    if (n2 > 0.02) flow(ctx, [[BVX, roofY(BVX)], [BVX, roofY(BVX) + 22]], 'rgba(61,116,184,' + (0.3 + 0.6 * n2).toFixed(2) + ')', 3, 30 * n2 + 6);
    // blanket valve (body with a pilot dome), stem lifts when N₂ is let in
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(BVX - 11, BVY - 11); ctx.lineTo(BVX - 11, BVY + 11); ctx.lineTo(BVX + 11, BVY - 11); ctx.lineTo(BVX + 11, BVY + 11); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, BVX + 11, BVY, BVX + 24 + 3 * n2, BVY, DARK, 3); ctx.fillStyle = '#e1b84a'; ctx.beginPath(); ctx.arc(BVX + 30 + 3 * n2, BVY, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    // pressure transmitter on the roof peak
    line(ctx, PX, PY, PX, PY - 14, DARK, 4); circ(ctx, PX, PY - 24, 12, '#f4f6fb', DARK, 2.5); txt(ctx, 'PT', PX, PY - 19, DARK, 12, 'center');
    // PVRV: housing on a nozzle, weighted pressure pallet under a hood, vacuum pallet on the side port
    const vy = roofY(VX), L = 9 * vent; ctx.fillStyle = '#c9cfdc'; ctx.fillRect(VX - 7, vy - 14, 14, 14); ctx.fillStyle = '#d7dce7'; U.rr(ctx, VX - 20, vy - 34, 40, 22, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#a7adbd'; U.rr(ctx, VX - 24, vy - 52, 48, 10, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.stroke();                 // weather hood
    ctx.fillStyle = '#5d6475'; ctx.fillRect(VX - 14, vy - 38 - L, 28, 5); line(ctx, VX, vy - 38 - L, VX, vy - 44 - L, DARK, 3);       // pressure pallet
    ctx.fillStyle = '#d7dce7'; ctx.fillRect(VX + 20, vy - 30, 12, 12); ctx.strokeRect(VX + 20, vy - 30, 12, 12); ctx.fillStyle = '#5d6475'; ctx.fillRect(VX + 32, vy - 30, 4, 12); // vacuum port, shut
    if (vent > 0.02) for (let k = 0; k < 5; k++) { const p = fr(t * 0.6 + k / 5), side = k % 2 ? 1 : -1; ctx.globalAlpha = vent * (1 - p) * 0.8;
      circ(ctx, VX + side * (22 + 26 * p), vy - 46 - 30 * p, 4 + 5 * p, 'rgba(150,170,200,.9)'); } ctx.globalAlpha = 1;
    // outlet nozzle, line and transfer pump
    const pm = o.pump || 0; pipe(ctx, [[TX1, 438], [500, 438], [500, 452]], STEEL, 7); if (Math.abs(pm) > 0.02) flow(ctx, pm > 0 ? [[TX1 - 4, 438], [478, 438]] : [[478, 438], [TX1 - 4, 438]], 'rgba(200,160,120,.9)', 3, 30 * Math.abs(pm));
    circ(ctx, 490, 438, 13, '#c9cfdc', DARK, 2.5); const pa = t * 6 * pm; for (let k = 0; k < 4; k++) { const a = pa + k * TAU / 4; line(ctx, 490, 438, 490 + 9 * Math.cos(a), 438 + 9 * Math.sin(a), DARK, 2); }
    return { ly }; };

  // labels used by several rounds
  const L_RISER = ctx => { tag(ctx, 'flowmeter', RX - 8, 180, 112, 178, 'l', 104, true); tag(ctx, 'flow-control valve', RX - 10, 226, 112, 228, 'l', 104, true); tag(ctx, 'pressure regulator', RX - 12, 273, 112, 286, 'l', 104, true); };
  const L_SUPPLY = ctx => tag(ctx, 'N₂ supply', 58, 450, 40, 490, 'r', 140);
  const L_BV = ctx => tag(ctx, 'blanket valve', BVX - 4, BVY - 10, 236, 128, 'l', 150);
  const L_PT = ctx => tag(ctx, 'pressure transmitter', PX + 10, PY - 30, 352, 126, 'r', 100);
  const L_PVRV = ctx => tag(ctx, 'PVRV', VX + 22, roofY(VX) - 48, 470, 176, 'r', 44);
  const L_PUMP = ctx => { const s = T('transfer pump'); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); txt(ctx, s, Math.min(490, 510 - w / 2), 486, '#4a4f63', 14, 'center'); line(ctx, 490, 452, 490, 470, '#8a8fa8', 1.5); };
  const inTank = (ctx, key, y, col = '#f3e6d8') => txt(ctx, T(key), (TX0 + TX1) / 2, y, col, 15, 'center');

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let a = '', rows = [];
      // split at the word break that best balances the two rows
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r), pen = /[,;:]$/.test(words[i - 1]) && m <= TXTW ? -1000 : 0; if (m + pen < bw) { bw = m + pen; bi = i; } }
      if (bi > 0) bw = Math.max(ctx.measureText(words.slice(0, bi).join(' ')).width, ctx.measureText(words.slice(bi).join(' ')).width);
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: an absolute-pressure scale; the pointer follows the slider, the dashed line is the given air pressure
  const r1 = (ctx, v) => { tank(ctx, { level:0.5, n2:0.35 + 0.15 * Math.sin(now() * 0.8) }); L_PT(ctx); L_BV(ctx);
    data(ctx, ['pₐₜₘ = 101.3 kPa', 'p(gauge) = 1.5 kPa']);
    const x = 840, Y = p => 470 - (p - 95) / 15 * 240; ctx.fillStyle = '#fff'; U.rr(ctx, x - 14, 222, 28, 256, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let p = 95; p <= 110; p++) { const big5 = p % 5 === 0; line(ctx, x + 14, Y(p), x + (big5 ? 26 : 20), Y(p), DARK, big5 ? 2 : 1); if (big5) txt(ctx, String(p), x + 30, Y(p) + 5, SOFT, 14); }
    ctx.setLineDash([6, 5]); line(ctx, x - 70, Y(101.3), x + 14, Y(101.3), '#3d74b8', 2); ctx.setLineDash([]); txt(ctx, 'pₐₜₘ', x - 72, Y(101.3) - 6, '#3d74b8', 15, 'right');
    const yv = Y(Math.max(95, Math.min(110, v))); ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(x - 10, yv, 20, 474 - yv);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 16, yv); ctx.lineTo(x - 30, yv - 8); ctx.lineTo(x - 30, yv + 8); ctx.closePath(); ctx.fill(); txt(ctx, 'kPa', x, 500, SOFT, 14, 'center'); };
  // R2: pumping out; the flowmeter float and the N₂ stream follow the slider, the oil leaves at the given rate
  const r2 = (ctx, v) => { const c = cycle(), q = Math.max(0, Math.min(1, v / 600)); tank(ctx, { level:c.level, n2:c.n2 > 0.02 ? q * c.n2 : 0, vent:c.vent, pump:c.pump, flowV:q });
    L_RISER(ctx); L_BV(ctx); L_PUMP(ctx); data(ctx, ['Q(oil) = 5 m³/min', '1 h = 60 min']);
    // an enlarged flowmeter tube showing the student's flow
    const x = 830, y0 = 250, y1 = 470; ctx.fillStyle = 'rgba(230,242,255,.95)'; U.rr(ctx, x - 22, y0, 44, y1 - y0, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let k = 0; k <= 6; k++) { const y = y1 - 14 - k * (y1 - y0 - 28) / 6; line(ctx, x + 22, y, x + 32, y, DARK, 2); txt(ctx, String(k * 100), x + 36, y + 5, SOFT, 13); }
    const fy = y1 - 14 - q * (y1 - y0 - 28) + (q > 0 ? 2 * Math.sin(now() * 4) : 0); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x - 14, fy - 8); ctx.lineTo(x + 14, fy - 8); ctx.lineTo(x, fy + 10); ctx.closePath(); ctx.fill();
    txt(ctx, 'm³/h', x, 496, SOFT, 14, 'center'); };
  // R3: the N₂ the slider amount fills: one cylinder for every 50 kg
  const r3 = (ctx, v) => { const c = cycle(); tank(ctx, c); L_SUPPLY(ctx);
    data(ctx, ['p = 102.8 kPa', 'V = 300 m³', 'T = 27 °C', 'R = 8.31 J/(mol·K)', 'M(N₂) = 28 g/mol']);
    const n = Math.max(0, Math.min(16, v / 50)); for (let k = 0; k < 16; k++) { const x = 545 + (k % 8) * 46, y = 400 + Math.floor(k / 8) * 50, f = Math.max(0, Math.min(1, n - k));
      ctx.strokeStyle = '#3d5f94'; ctx.lineWidth = 1.5; U.rr(ctx, x - 9, y, 18, 42, 7); ctx.stroke(); if (f > 0) { ctx.save(); U.rr(ctx, x - 9, y, 18, 42, 7); ctx.clip(); ctx.fillStyle = '#7fa3d6'; ctx.fillRect(x - 9, y + 42 * (1 - f), 18, 42 * f); ctx.restore(); } }
    txt(ctx, '1 = 50 kg', 900, 392, SOFT, 14, 'right'); };
  // R4: the vapour space, N₂ pairs and hydrocarbon vapour rising from the oil
  const r4 = ctx => { tank(ctx, { level:0.45, evap:0.9 }); inTank(ctx, 'crude oil', 420); U.text(ctx, T('vapour space'), PX, TY0 + 24, { size:15, color:'#4a4f63', align:'center', bg:'rgba(255,255,255,.88)' }); L_BV(ctx); };
  // R5: all the parts named; the PVRV stays shut (no hint of when it opens)
  const r5 = ctx => { tank(ctx, { level:0.5 }); L_RISER(ctx); L_SUPPLY(ctx); L_BV(ctx); L_PT(ctx); L_PVRV(ctx); L_PUMP(ctx); };
  // R6: the sun warms the tank and cools again; the gas breathes out through the PVRV, then N₂ comes back in
  const r6 = ctx => { const t = now(), th = TAU * t / 12, w = 0.5 - 0.5 * Math.cos(th), s = Math.sin(th);
    tank(ctx, { level:0.5, vent:Math.max(0, s), n2:Math.max(0, -s), jig:1 + 0.6 * w }); L_PVRV(ctx); L_BV(ctx);
    const sx = 565, sy = 150; ctx.fillStyle = 'rgba(255,200,60,' + (0.12 + 0.3 * w).toFixed(2) + ')'; circ(ctx, sx, sy, 26 + 6 * w, ctx.fillStyle);
    for (let k = 0; k < 10; k++) { const a = t * 0.3 + k * TAU / 10; line(ctx, sx + 20 * Math.cos(a), sy + 20 * Math.sin(a), sx + (28 + 6 * w) * Math.cos(a), sy + (28 + 6 * w) * Math.sin(a), '#f0a020', 2.5); }
    circ(ctx, sx, sy, 15, '#f6c24a', '#e09a20', 2);
    data(ctx, ['V₁ = 2000 m³', 'T₁ = 27 °C', 'T₂ = 42 °C']);
    // a thermometer swinging between the two given temperatures
    const x = 880, yb = 470, Yc = c => yb - 24 - (c - 20) * 7; ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, Yc(50) - 10, 18, yb - Yc(50) + 4, 9); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x, yb, 14, RED, DARK, 2); const tc = 27 + 15 * w; ctx.fillStyle = RED; ctx.fillRect(x - 4, Yc(tc), 8, yb - Yc(tc));
    [27, 42].forEach(c => { line(ctx, x - 22, Yc(c), x - 9, Yc(c), DARK, 2); txt(ctx, c + ' °C', x - 26, Yc(c) + 5, SOFT, 14, 'right'); }); };
  // R7: the parts whose set points are being chosen; the PVRV stays shut, the oil level steady
  const r7 = ctx => { tank(ctx, { level:0.55 }); L_BV(ctx); L_PVRV(ctx); L_PT(ctx); L_RISER(ctx); };
  // R8: the 4–20 mA loop: current dots run faster for a larger current (the student's value)
  const r8 = (ctx, v) => { tank(ctx, { level:0.5 }); L_PT(ctx);
    data(ctx, ['−1 … +7 kPa → 4 … 20 mA', 'p = 1.5 kPa']);
    const ax = 580, ay = 380, bx = 830, by = 380, I = Math.max(0, Math.min(20, v));
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax + 30, ay - 14); ctx.lineTo(bx - 60, by - 14); ctx.stroke(); ctx.strokeStyle = '#2b2f3a'; ctx.beginPath(); ctx.moveTo(ax + 30, ay + 14); ctx.lineTo(bx - 60, by + 14); ctx.stroke();
    const sp = I * 0.06; for (let k = 0; k < 6; k++) { const f1 = fr(now() * sp + k / 6); dot(ctx, ax + 30 + f1 * (bx - ax - 90), ay - 14, '#f4c542', 4); dot(ctx, bx - 60 - f1 * (bx - ax - 90), by + 14, '#f4c542', 4); }
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, ax - 34, ay - 34, 64, 68, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, 'PT', ax - 2, ay + 7, DARK, 20, 'center');
    // the control-room meter, 4…20 mA, needle on the student's current
    const R = 62, A = mA => Math.PI * (1.1 + 0.8 * (Math.max(4, Math.min(20, mA)) - 4) / 16); ctx.fillStyle = '#fff'; U.rr(ctx, bx - 60, by - 70, 130, 110, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx + 5, by + 25, R, A(4), A(20)); ctx.stroke();
    [4, 8, 12, 16, 20].forEach(m => { const a = A(m); line(ctx, bx + 5 + (R - 8) * Math.cos(a), by + 25 + (R - 8) * Math.sin(a), bx + 5 + R * Math.cos(a), by + 25 + R * Math.sin(a), DARK, 2); txt(ctx, String(m), bx + 5 + (R - 20) * Math.cos(a), by + 30 + (R - 20) * Math.sin(a), SOFT, 12, 'center'); });
    const a = A(I); line(ctx, bx + 5, by + 25, bx + 5 + (R - 6) * Math.cos(a), by + 25 + (R - 6) * Math.sin(a), VIO, 3.5); dot(ctx, bx + 5, by + 25, VIO, 5); txt(ctx, 'mA', bx + 5, by + 60, SOFT, 13, 'center'); };

  /* ================= H108 · Tank nitrogen blanketing ================= */
  G('w-civil')('H108', 'hsblanket', '🛢️', 'Tank Nitrogen Blanketing', 'Gas Laws on a Storage Tank: pV = nRT, V₂ = V₁T₂ ÷ T₁',
    'A crude-oil tank <b>breathes</b>: when oil is pumped out, or the gas inside cools, something must fill the space, and if that is air, oxygen gets in. A <b>nitrogen blanket</b> keeps a slight N₂ pressure over the oil, a few kPa <b>gauge</b> (above the air outside); absolute pressure = gauge pressure + atmospheric pressure. The <b>pressure regulator</b> drops the supply pressure, the <b>flow-control valve</b> and <b>flowmeter</b> set and show the flow, and the <b>blanket valve</b> lets N₂ in whenever the tank pressure falls below its set point. The N₂ needed equals the <b>volume of oil removed</b>, and <b>pV = nRT</b> (absolute pressure, kelvin) turns that volume into moles and kilograms. On a hot day the gas expands as <b>V₂ = V₁T₂ ÷ T₁</b> and must vent. The <b>PVRV</b> guards the thin roof both ways, so the set points must be in order inside the roof\'s limits, and the <b>pressure transmitter</b> reports the pressure as a <b>4–20 mA</b> signal.',
    'p(abs) = p(gauge) + pₐₜₘ      N₂ in = oil out (by volume)      pV = nRT,  m = nM      V₂ = V₁T₂ ÷ T₁ (T in K)      I = 4 + 16 × (p − p_min) ÷ (p_max − p_min)',
    'Use absolute pressure and kelvin (K = °C + 273) in the gas laws. A 4–20 mA signal has 16 mA of span: find what fraction of the range the pressure is, then add that share of 16 mA to 4 mA.',
    'Hold a finger over the tip of an empty syringe and pull the plunger: the space you make must be filled by something, and you feel the vacuum pull. Stretch a balloon over the neck of an empty bottle and warm the bottle in your hands: the air expands, just as a tank breathes out on a sunny day.',
    [ pic('Gauge or absolute?', 'The blanket regulator holds the vapour space at <b>1.5 kPa gauge</b>, that is 1.5 kPa above the air outside. The air pressure is <b>101.3 kPa</b>. What is the <b>absolute pressure</b> of the N₂ in the tank?', 102.8, [95, 110, 0.1, 'absolute pressure (kPa)'],
        'Absolute pressure = gauge pressure + atmospheric pressure = 1.5 + 101.3 = 102.8 kPa. A gauge reads zero at atmospheric pressure, so it shows only the 1.5 kPa extra.', r1),
      pic('Fill the space', 'A transfer pump draws crude oil out of the tank at <b>5 m³ per minute</b>. To keep the pressure steady, N₂ must fill every cubic metre the oil leaves. What N₂ flow must the blanket valve let in, in <b>m³/h</b> at the blanket pressure?', 300, [0, 600, 10, 'N₂ flow (m³/h)'],
        'The N₂ replaces the oil volume for volume: 5 m³/min × 60 min/h = 300 m³/h. With less N₂ the pressure would fall toward a vacuum and air could be drawn in.', r2),
      pic('How much nitrogen?', 'In one hour of pumping, <b>300 m³</b> of N₂ enters at <b>102.8 kPa</b> absolute and <b>27 °C</b>. Using <b>pV = nRT</b> with R = 8.31 J/(mol·K) and N₂ = 28 g/mol, find the mass of N₂ used, to the nearest 10 kg.', 350, [0, 800, 10, 'N₂ mass (kg)'],
        'T = 27 + 273 = 300 K. n = pV ÷ RT = 102 800 × 300 ÷ (8.31 × 300) ≈ 12 371 mol, and m = 12 371 × 0.028 ≈ 346 kg, about 350 kg. Using the gauge pressure of 1.5 kPa would give only about 5 kg.', r3),
      chp('Keep the oxygen out', 'Crude-oil vapour fills the space above the oil, and a single spark could set off a vapour mixture inside its <b>flammable range</b>. Why does the N₂ blanket make this space safe?', ['N₂ cools the oil so no vapour forms', 'N₂ reacts with the vapour and destroys it', 'Too little O₂ is left for the vapour to burn', 'The extra pressure stops sparks forming'], 3,
        'A fire needs fuel, oxygen and a spark. Hydrocarbon vapour burns only between about 1 % and 8 % in air, and only when there is more than about 11 % oxygen. The N₂ keeps the oxygen far below that, so no mixture above the oil can burn, whatever the amount of vapour.', r4),
      chp('Relief valve', 'The <b>PVRV</b> (pressure-vacuum relief valve) on the roof is the last line of defence if the blanket system fails. When does it open?', ['Only when the pressure is too high', 'Only when there is too much vacuum', 'Whenever N₂ flows into the tank', 'On too much pressure or too much vacuum'], 4,
        'One pallet lifts to vent gas when the pressure rises above its pressure setting (a stuck regulator, a hot day, fast filling); another lets air in when a vacuum forms (fast pumping out with the N₂ supply lost). Either way the thin roof is saved from bursting or being sucked in.', r5),
      pic('Tank breathing', 'On a sunny afternoon the <b>2000 m³</b> of gas above the oil warms from <b>27 °C</b> to <b>42 °C</b>, while its pressure is held steady. Using <b>V₂ = V₁T₂ ÷ T₁</b>, how much gas must leave through the vent, in m³?', 100, [0, 300, 5, 'gas vented (m³)'],
        'Use kelvin: T₁ = 300 K and T₂ = 315 K. V₂ = 2000 × 315 ÷ 300 = 2100 m³, so 2100 − 2000 = 100 m³ must leave. At night the gas cools again and the blanket valve lets N₂ back in.', r6),
      chp('Set points in order', 'The roof can take at most <b>+5 kPa</b> and <b>−1 kPa</b> gauge. The blanket valve adds N₂ below its set point; the PVRV vents above its pressure setting and lets air in below its vacuum setting. Which settings are safe?', ['N₂ in 4, vent 3.5, air in −0.5 kPa', 'N₂ in 1.5, vent 3.5, air in −0.5 kPa', 'N₂ in 1.5, vent 6, air in −0.5 kPa', 'N₂ in 1.5, vent 3.5, air in −2 kPa'], 2,
        'The order must be: roof limit −1 < air in −0.5 < blanket 1.5 < vent 3.5 < roof limit +5 kPa. With N₂ in at 4 the N₂ blows straight out of the vent; venting at 6 bursts the roof first; letting air in only at −2 lets the roof be sucked in first.', r7),
      pic('4–20 mA signal', 'The pressure transmitter is ranged <b>−1 to +7 kPa</b> gauge and sends <b>4 mA</b> at the bottom of the range and <b>20 mA</b> at the top. The tank sits at its <b>1.5 kPa</b> blanket pressure. What current does the transmitter send?', 9, [4, 20, 0.1, 'current (mA)'],
        'The span is 7 − (−1) = 8 kPa, and 1.5 kPa is 1.5 − (−1) = 2.5 kPa up the range: 2.5 ÷ 8 = 0.3125 of it. I = 4 + 16 × 0.3125 = 4 + 5 = 9 mA. A cut wire reads 0 mA, which is why the signal starts at 4 mA.', r8) ]);
})();
