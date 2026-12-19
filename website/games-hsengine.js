/* ================= HIGH SCHOOL · Real world · Inside a car engine (syllabus topic H101) =================
   An inline four-cylinder petrol engine, cut open from the side: camshaft with lobes, rocker arms, valves and springs,
   spark plugs, cylinder head and block, pistons with rings, connecting rods, crankshaft, flywheel with its ring gear,
   timing chain, oil pump and oil pan. The pistons follow the true slider-crank geometry with firing order 1-3-4-2,
   the cams turn at half crank speed and open each valve once per cycle, and a soft glow marks each spark.
   Eight rounds: the order of the four strokes, displacement, compression ratio, camshaft speed, power strokes per
   second, which part turns linear motion into rotation, the job of the piston rings, and power P = τω.
   Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · The Car Engine';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180;
  const METAL = '#b9bfcc', DARK = '#4b5163', HEAD = '#c7cfdd', BLOCK = '#d5dbe6', BORE = '#f2f4f8', OIL = 'rgba(196,150,40,.55)';
  const FONT = n => '800 ' + n + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const rect = (ctx, x, y, w, h, fill, stroke, lw = 2, rad = 0) => { ctx.beginPath(); if (rad) U.rr(ctx, x, y, w, h, rad); else ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a part label with a thin leader line; long labels (in any language) wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 118) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const big1 = rows.length === 1 && ctx.measureText(rows[0]).width > maxW; ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', big1 ? 12 : 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x, y, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- crank and cycle timing ----
     The crankshaft turns at a calm 0.5 turns per second on screen (it stands for whatever rpm the round gives).
     Crank angle θ; cylinder i has its crank pin at θ + THROW[i] and is at phase φ = θ − PH[i] (degrees, 0…720)
     of its four-stroke cycle: 0–180 power, 180–360 exhaust, 360–540 intake, 540–720 compression.
     Firing order 1-3-4-2, one power stroke every 180°. */
  const THROW = [0, Math.PI, Math.PI, 0], PH = [0, 540, 180, 360];
  const crankAng = () => now() * Math.PI;
  const phase = (th, i) => { const d = th / DEG - PH[i]; return ((d % 720) + 720) % 720; };
  const wrap = d => ((d + 360) % 720 + 720) % 720 - 360;          // −360…360
  const lift = (phi, centre) => { const d = wrap(phi - centre); return Math.abs(d) < 90 ? Math.cos(d * DEG) : 0; };   // 0…1
  const EXH = 270, INT = 450;                                       // centre of each valve's opening, in crank degrees

  /* ---- the engine, cut open from the side ----
     cylinders at x = 150, 238, 326, 414 (bore 64), head y 198…240, crank axis y = 400, crank radius 30, rod 90.
     Flywheel at the left end (58, 400); timing chain at the right end (cam sprocket (478, 168), crank sprocket (478, 400)).
     o.cover: rocker cover, head and timing cover drawn closed (no valves, cams or chain seen) and no gas or spark;
     o.gas:   colour the gas in each cylinder by its stroke and show the spark. */
  const CXS = [150, 238, 326, 414], CY = 400, RC = 30, LR = 90, CAMY = 168, HT = 198, HB = 240, FX = 58, TX = 478;
  const pinY = a => CY - (RC * Math.cos(a) + Math.sqrt(LR * LR - RC * RC * Math.sin(a) * Math.sin(a)));
  // the cam lobe outline (cached): base circle 8, nose up to 7 more
  const LOBE = (() => { const p = []; for (let k = 0; k < 48; k++) { const b = k / 48 * TAU, d = Math.abs(((b + Math.PI) % TAU) - Math.PI); p.push([b, 8 + (d < Math.PI / 4 ? 7 * Math.cos(2 * d) : 0)]); } return p; })();
  const cam = (ctx, x, y, nose) => { ctx.beginPath(); LOBE.forEach(([b, r], k) => { const px = x + r * Math.cos(nose + b), py = y + r * Math.sin(nose + b); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath();
    ctx.fillStyle = '#9aa3b6'; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); circ(ctx, x, y, 2.5, DARK); };
  const gear = (ctx, x, y, r, n, a, fill, tooth = 4) => { ctx.beginPath(); for (let k = 0; k < n * 2; k++) { const b = a + k * Math.PI / n, rr = k % 2 ? r : r + tooth;
      const b0 = b - Math.PI / n * 0.5, b1 = b + Math.PI / n * 0.5; ctx.lineTo(x + rr * Math.cos(b0), y + rr * Math.sin(b0)); ctx.lineTo(x + rr * Math.cos(b1), y + rr * Math.sin(b1)); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); };
  const gasCol = phi => phi < 180 ? 'rgba(255,140,50,' + (0.6 - 0.45 * phi / 180).toFixed(3) + ')'
    : phi < 360 ? 'rgba(140,140,150,' + (0.4 - 0.25 * (phi - 180) / 180).toFixed(3) + ')'
    : phi < 540 ? 'rgba(130,190,255,' + (0.15 + 0.15 * (phi - 360) / 180).toFixed(3) + ')'
    : 'rgba(90,140,235,' + (0.3 + 0.3 * (phi - 540) / 180).toFixed(3) + ')';

  const engine = (ctx, o = {}) => { const th = crankAng(), cover = !!o.cover, gas = !!o.gas && !cover, out = { piston:[], pin:[] };
    // oil pan with the oil in it (gentle slosh)
    ctx.beginPath(); ctx.moveTo(118, 440); ctx.lineTo(448, 440); ctx.lineTo(440, 490); ctx.lineTo(126, 490); ctx.closePath(); ctx.fillStyle = '#e3e6ee'; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.moveTo(118, 440); ctx.lineTo(448, 440); ctx.lineTo(440, 490); ctx.lineTo(126, 490); ctx.closePath(); ctx.clip();
    ctx.fillStyle = OIL; ctx.beginPath(); ctx.moveTo(110, 495); for (let x = 110; x <= 456; x += 10) ctx.lineTo(x, 470 + 2 * Math.sin(x * 0.05 + now() * 1.6)); ctx.lineTo(456, 495); ctx.closePath(); ctx.fill(); ctx.restore();
    // oil pump: two meshing gears turned by the crank, with its pick-up pipe in the oil
    line(ctx, 410, 452, 410, 482, DARK, 3); gear(ctx, 410, 452, 7, 8, th, '#aeb5c4', 3); gear(ctx, 427, 452, 7, 8, -th + Math.PI / 8, '#aeb5c4', 3);
    // crankcase and block
    rect(ctx, 108, 372, 348, 68, '#e9ecf2', DARK, 2.5);
    rect(ctx, 108, HB, 348, 132, BLOCK, DARK, 2.5);
    CXS.forEach(cx => { rect(ctx, cx - 32, HB, 64, 132, BORE); line(ctx, cx - 32, HB, cx - 32, 372, '#8b93a6', 2); line(ctx, cx + 32, HB, cx + 32, 372, '#8b93a6', 2); });
    // crankshaft main line from the flywheel to the timing sprocket
    line(ctx, FX, CY, TX, CY, '#7d8496', 6);
    // flywheel with its ring gear (starter teeth) at the left end
    gear(ctx, FX, CY, 40, 30, th, '#c9cfdc', 4); circ(ctx, FX, CY, 32, '#dfe3ec', DARK, 2);
    for (let k = 0; k < 6; k++) { const a = th + k * TAU / 6; circ(ctx, FX + 20 * Math.cos(a), CY + 20 * Math.sin(a), 4, '#aeb5c4'); } circ(ctx, FX, CY, 7, DARK);
    // each cylinder: gas, piston with rings, connecting rod, crank web and pin
    CXS.forEach((cx, i) => { const a = th + THROW[i], phi = phase(th, i), py = pinY(a), top = py - 26, px = cx + RC * Math.sin(a), pyc = CY - RC * Math.cos(a);
      out.piston.push(top); out.pin.push([px, pyc]);
      if (gas) { ctx.fillStyle = gasCol(phi); ctx.fillRect(cx - 31, HB, 62, top - HB); }
      // crank web (counterweight opposite the pin)
      ctx.fillStyle = '#9aa3b6'; ctx.beginPath(); ctx.arc(cx, CY, 22, a + Math.PI / 2 + 0.5, a + Math.PI * 1.5 - 0.5); ctx.lineTo(cx, CY); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(cx, CY); ctx.rotate(a); rect(ctx, -9, -RC - 8, 18, RC + 8, '#aab2c2', DARK, 1.5, 6); ctx.restore();
      // connecting rod
      ctx.strokeStyle = '#6f7789'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, pyc); ctx.lineTo(cx, py); ctx.stroke(); ctx.lineCap = 'butt';
      circ(ctx, px, pyc, 6, '#d9dde6', DARK, 1.5);
      // piston: crown, two compression rings and an oil ring, skirt
      rect(ctx, cx - 30, top, 60, 40, '#c3c9d6', DARK, 2, 3); [6, 12, 18].forEach((dy, k) => line(ctx, cx - 30, top + dy, cx + 30, top + dy, k < 2 ? '#3f4456' : '#6c7387', 2.5));
      circ(ctx, cx, py, 5, '#eef0f5', DARK, 1.5); });
    // cylinder head
    rect(ctx, 108, HT, 348, HB - HT, HEAD, DARK, 2.5);
    CXS.forEach((cx, i) => { const phi = phase(th, i);
      // combustion chamber roof
      ctx.fillStyle = gas ? gasCol(phi) : BORE; ctx.beginPath(); ctx.moveTo(cx - 31, HB); ctx.quadraticCurveTo(cx, HB - 22, cx + 31, HB); ctx.closePath(); ctx.fill();
      if (!cover) [[cx - 15, INT, -1], [cx + 15, EXH, 1]].forEach(([vx, c, sd]) => { const L = 7 * lift(phi, c);
        // valve port, stem, head, spring and retainer
        ctx.fillStyle = '#e7ebf2'; ctx.fillRect(vx - 6, 202, 12, 34);
        line(ctx, vx, 182 + L, vx, HB - 3 + L, '#5c6376', 3);
        ctx.fillStyle = '#5c6376'; ctx.beginPath(); ctx.moveTo(vx - 3, HB - 6 + L); ctx.lineTo(vx + 3, HB - 6 + L); ctx.lineTo(vx + 10, HB + L); ctx.lineTo(vx - 10, HB + L); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#3d8a5f'; ctx.lineWidth = 1.6; ctx.beginPath(); const s0 = 196 + L, s1 = 226, n = 6;
        for (let k = 0; k <= n * 2; k++) { const yy = s0 + (s1 - s0) * k / (n * 2), xx = vx + (k % 2 ? 6 : -6); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
        line(ctx, vx - 8, 195 + L, vx + 8, 195 + L, DARK, 2.5); });
      // spark plug: ceramic top, hex, body, electrode; a soft glow at the spark (once per cycle per cylinder)
      rect(ctx, cx - 4, 184, 8, 16, '#f5f2ea', DARK, 1.2, 3); rect(ctx, cx - 6, 200, 12, 7, '#8c93a6', DARK, 1); rect(ctx, cx - 3, 207, 6, 30, '#a5acbb');
      line(ctx, cx, 237, cx, 243, DARK, 2);
      if (gas) { const d = wrap(phi), g = d > -12 && d < 60 ? Math.sin((d + 12) / 72 * Math.PI) : 0;
        if (g > 0.02) { ctx.fillStyle = 'rgba(255,214,90,' + (0.75 * g).toFixed(3) + ')'; circ(ctx, cx, 245, 4 + 9 * g, ctx.fillStyle); circ(ctx, cx, 245, 3, 'rgba(255,255,255,' + (0.9 * g).toFixed(3) + ')'); } } });
    // valve train above the head: rocker arms pressed by the cam lobes, camshaft along the top
    if (!cover) { rect(ctx, 108, 146, 348, 52, 'rgba(235,238,245,.6)', '#8b93a6', 1.5, 8);
      line(ctx, 118, CAMY, TX, CAMY, '#7d8496', 4);
      CXS.forEach((cx, i) => { const phi = phase(th, i);
        [[cx - 15, INT, -1], [cx + 15, EXH, 1]].forEach(([vx, c, sd]) => { const L = 7 * lift(phi, c), pvx = vx + sd * 16;
          // rocker arm: pivot on the outside; the cam lobe presses it down right above the valve stem
          ctx.strokeStyle = '#7a8296'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pvx, 179); ctx.lineTo(vx - sd * 6, 179 + L * 22 / 16); ctx.stroke(); ctx.lineCap = 'butt';
          circ(ctx, pvx, 179, 3.5, '#8c93a6', DARK, 1.2);
          cam(ctx, vx, CAMY, Math.PI / 2 + wrap(phi - c) * DEG / 2); }); }); }
    else { rect(ctx, 108, 146, 348, 52, '#b6bfd0', DARK, 2.5, 8); for (let k = 0; k < 4; k++) circ(ctx, 150 + k * 88, 172, 4, '#8c93a6');
      CXS.forEach(cx => rect(ctx, cx - 4, 184, 8, 14, '#f5f2ea', DARK, 1.2, 3)); }
    // timing chain at the right end: crank sprocket and cam sprocket (twice the teeth), chain moving at crank speed
    if (!cover) { const R1 = 12, R2 = 24;
      gear(ctx, TX, CAMY, R2, 24, th / 2, '#c9cfdc', 3); circ(ctx, TX, CAMY, 5, DARK);
      gear(ctx, TX, CY, R1, 12, th, '#c9cfdc', 3); circ(ctx, TX, CY, 4, DARK);
      ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 3; ctx.setLineDash([5, 3]); ctx.lineDashOffset = -th * (R1 + 2); ctx.beginPath();
      ctx.moveTo(TX + R2 + 2, CAMY); ctx.lineTo(TX + R1 + 2, CY); ctx.arc(TX, CY, R1 + 2, 0, Math.PI); ctx.lineTo(TX - R2 - 2, CAMY); ctx.arc(TX, CAMY, R2 + 2, Math.PI, TAU); ctx.stroke();
      ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    else { rect(ctx, TX - 30, 136, 60, 284, '#b6bfd0', DARK, 2.5, 14); circ(ctx, TX, CY, 9, '#8c93a6', DARK, 1.5); ctx.save(); ctx.translate(TX, CY); ctx.rotate(th); line(ctx, -7, 0, 7, 0, DARK, 2); ctx.restore(); }
    return out; };

  /* ---- a dial gauge driven by the slider (no mark at any particular value) ---- */
  const gauge = (ctx, x, y, R, v, max, step) => { circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = Math.PI * 0.75, span = Math.PI * 1.5;
    for (let k = 0; k <= max; k += step) { const a = a0 + span * k / max, big1 = k % (step * 5) === 0;
      line(ctx, x + (R - (big1 ? 14 : 8)) * Math.cos(a), y + (R - (big1 ? 14 : 8)) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), DARK, big1 ? 2.5 : 1.5);
      if (big1) txt(ctx, String(k), x + (R - 26) * Math.cos(a), y + (R - 26) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = a0 + span * Math.max(0, Math.min(1, v / max)); line(ctx, x, y, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), VIO, 4); circ(ctx, x, y, 6, VIO); };

  /* ---- four-option rounds: the picture on the left, the options on the right.
     Long options shrink to fit on one line (20 px down to 17 px), then wrap onto two lines. ---- */
  const fitLines = (ctx, s, maxW) => { ctx.save(); let res = null;
    for (let n = 20; n >= 17 && !res; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= maxW) res = { n, rows:[s] }; }
    if (!res) { const ws = s.split(' '); let best = null;
      for (let n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
        for (let k = 1; k < ws.length; k++) { const a = ws.slice(0, k).join(' '), b = ws.slice(k).join(' '), w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
          if (!pick || w < pick.w) pick = { w, rows:[a, b] }; }
        if (pick && (pick.w <= maxW || n === 11)) best = { n, rows:pick.rows };
        if (!pick && n === 11) best = { n, rows:[s] }; }
      res = best || { n:17, rows:[s] }; }
    ctx.restore(); return res; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitLines(ctx, T(o), 340); txt(ctx, 'ABCD'[i], 540, y + 44, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.n); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 33 + j * (f.n + 5), col, f.n)); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the engine running with its covers on (valves, cams and sparks hidden, so the stroke order is not acted out)
  const r1 = ctx => { engine(ctx, { cover:true }); };
  // R2: the engine with the top-end parts named; a measuring jug fills to the displacement set on the slider
  const r2 = (ctx, v) => { const e = engine(ctx, { gas:true });
    tag(ctx, 'camshaft', 452, CAMY, 528, 128); tag(ctx, 'rocker arm', 437, 189, 528, 170); tag(ctx, 'valve spring', 429, 214, 528, 212); tag(ctx, 'spark plug', 414, 190, 528, 254);
    tag(ctx, 'cylinder head', 450, 228, 528, 296); tag(ctx, 'timing chain', TX + 18, 290, 528, 338); tag(ctx, 'cylinder block', 450, 355, 528, 380); tag(ctx, 'piston', 438, e.piston[3] + 20, 528, 422);
    data(ctx, ['d = 8 cm', 'L = 10 cm', 'n = 4', 'π ≈ 3.14'], 690, 236);
    const x = 840, y0 = 470, h = 200, w = 70, f = Math.max(0, Math.min(1, v / 4000));
    ctx.fillStyle = 'rgba(96,160,226,.45)'; ctx.fillRect(x, y0 - h * f, w, h * f);
    if (f > 0) { ctx.strokeStyle = 'rgba(60,120,200,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let xx = x; xx <= x + w; xx += 5) ctx.lineTo(xx, y0 - h * f + 1.5 * Math.sin(xx * 0.2 + now() * 2)); ctx.stroke(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 4, y0 - h - 12); ctx.lineTo(x, y0); ctx.lineTo(x + w, y0); ctx.lineTo(x + w + 4, y0 - h - 12); ctx.stroke();
    for (let k = 1; k <= 8; k++) line(ctx, x, y0 - h * k / 8, x + (k % 2 ? 10 : 20), y0 - h * k / 8, DARK, 1.5); txt(ctx, 'cc', x + w / 2, y0 + 22, SOFT, 15, 'center'); };
  // R3: one cylinder drawn to scale (50 cc above the piston at the top, 450 cc swept); the gauge follows the slider
  const r3 = (ctx, v) => { engine(ctx, { gas:true });
    const x = 560, w = 90, yH = 232, yT = yH + 22, yB = yT + 198, a = crankAng(), u = (1 - Math.cos(a)) / 2, top = yT + (yB - yT) * u;
    rect(ctx, x - 8, yH - 18, w + 16, 18, HEAD, DARK, 2); ctx.fillStyle = 'rgba(90,140,235,.25)'; ctx.fillRect(x, yH, w, top - yH);
    line(ctx, x, yH, x, yB + 50, DARK, 3); line(ctx, x + w, yH, x + w, yB + 50, DARK, 3);
    rect(ctx, x + 2, top, w - 4, 44, '#c3c9d6', DARK, 2, 3); [7, 14, 21].forEach(dy => line(ctx, x + 2, top + dy, x + w - 2, top + dy, '#3f4456', 2));
    ctx.setLineDash([5, 4]); line(ctx, x - 14, yT, x + w + 14, yT, ORG, 2); line(ctx, x - 14, yB, x + w + 14, yB, ORG, 2); ctx.setLineDash([]);
    const br = (y1, y2, s) => { line(ctx, x + w + 22, y1, x + w + 22, y2, ORG, 2); line(ctx, x + w + 17, y1, x + w + 27, y1, ORG, 2); line(ctx, x + w + 17, y2, x + w + 27, y2, ORG, 2); txt(ctx, s, x + w + 32, (y1 + y2) / 2 + 6, ORG, 17); };
    br(yH, yT, 'V_c = 50 cc'); br(yT, yB, 'V_s = 450 cc');
    gauge(ctx, 862, 412, 64, v, 25, 1); };
  // R4: the timing drive close up; the crank pointer turns at the given speed, the cam pointer at the speed set on the slider
  const r4 = (ctx, v) => { engine(ctx, { cover:true }); const th = crankAng(), x = 610, yc = 262, yk = 430, R2 = 56, R1 = 28;
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + R2 + 3, yc); ctx.lineTo(x + R1 + 3, yk); ctx.arc(x, yk, R1 + 3, 0, Math.PI); ctx.lineTo(x - R2 - 3, yc); ctx.arc(x, yc, R2 + 3, Math.PI, TAU); ctx.stroke();
    circ(ctx, x, yc, R2, '#dfe3ec', DARK, 3); circ(ctx, x, yk, R1, '#dfe3ec', DARK, 3);
    const ac = th * Math.max(0, v) / 3000; arrow(ctx, x, yc, x + (R2 - 8) * Math.cos(ac - Math.PI / 2), yc + (R2 - 8) * Math.sin(ac - Math.PI / 2), VIO, 4); circ(ctx, x, yc, 6, VIO);
    arrow(ctx, x, yk, x + (R1 - 6) * Math.cos(th - Math.PI / 2), yk + (R1 - 6) * Math.sin(th - Math.PI / 2), ORG, 4); circ(ctx, x, yk, 5, ORG);
    tag(ctx, 'camshaft', x + R2 + 4, yc + 30, 700, 300); tag(ctx, 'crankshaft', x + R1 + 4, yk + 6, 700, 440);
    data(ctx, ['3000 rpm'], 700, 470, ORG); };
  // R5: the engine firing; pulses on a 0.1 s time strip, as many as the slider value gives in 0.1 s
  const r5 = (ctx, v) => { const e = engine(ctx, { gas:true });
    tag(ctx, 'connecting rod', 414 + 10, (e.piston[3] + 26 + e.pin[3][1]) / 2 + 8, 528, 300); tag(ctx, 'crankshaft', 446, CY, 528, 350);
    tag(ctx, 'oil pump', 432, 458, 528, 412); tag(ctx, 'oil pan', 440, 482, 528, 462);
    data(ctx, ['n = 4', '3000 rpm'], 700, 236);
    const x0 = 690, x1 = 920, y = 400, t = now(); line(ctx, x0, y, x1, y, DARK, 2); line(ctx, x0, y - 40, x0, y + 8, DARK, 2); line(ctx, x1, y - 40, x1, y + 8, DARK, 2);
    txt(ctx, '0.1 s', (x0 + x1) / 2, y + 30, SOFT, 16, 'center');
    const n = Math.max(0, v) * 0.1; if (n > 0) { const sp = (x1 - x0) / n, off = (t * 24) % sp; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 1, y - 44, x1 - x0 - 2, 50); ctx.clip();
      for (let xx = x0 + off; xx < x1; xx += sp) { ctx.fillStyle = 'rgba(255,150,50,.85)'; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx - 4, y - 18); ctx.lineTo(xx, y - 32); ctx.lineTo(xx + 4, y - 18); ctx.closePath(); ctx.fill(); } ctx.restore(); } };
  // R6: the engine running, nothing named
  const r6 = ctx => { engine(ctx, { gas:true }); };
  // R7: one piston close up, moving in its cylinder (no gas or oil shown, so the rings' job is not acted out)
  const r7 = ctx => { const a = crankAng(), x = 270, Cy = 478, rc = 40, lr = 150, py = Cy - (rc * Math.cos(a) + Math.sqrt(lr * lr - rc * rc * Math.sin(a) ** 2)), top = py - 72;
    rect(ctx, 150, 118, 240, 28, HEAD, DARK, 2.5); [[225, -1], [315, 1]].forEach(([vx]) => { line(ctx, vx, 118, vx, 143, '#5c6376', 4); ctx.fillStyle = '#5c6376'; ctx.beginPath(); ctx.moveTo(vx - 5, 140); ctx.lineTo(vx + 5, 140); ctx.lineTo(vx + 18, 146); ctx.lineTo(vx - 18, 146); ctx.closePath(); ctx.fill(); });
    rect(ctx, 264, 104, 12, 26, '#f5f2ea', DARK, 1.2, 3); rect(ctx, 266, 130, 8, 14, '#a5acbb');
    rect(ctx, 150, 146, 18, 300, BLOCK, DARK, 2); rect(ctx, 372, 146, 18, 300, BLOCK, DARK, 2); rect(ctx, 168, 146, 204, 300, BORE);
    // piston with ring grooves: two compression rings and a slotted oil ring
    rect(ctx, 171, top, 198, 116, '#c3c9d6', DARK, 2.5, 6);
    [[12, '#3f4456'], [28, '#3f4456'], [46, '#6c7387']].forEach(([dy, c], k) => { rect(ctx, 168, top + dy, 204, 8, c);
      if (k === 2) for (let s = 0; s < 9; s++) rect(ctx, 180 + s * 21, top + dy + 2, 9, 4, '#c3c9d6'); });
    circ(ctx, x, py, 13, '#eef0f5', DARK, 2);
    const px = x + rc * Math.sin(a), pyc = Cy - rc * Math.cos(a);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 960, 520); ctx.clip(); ctx.fillStyle = '#9aa3b6'; ctx.beginPath(); ctx.arc(x, Cy, 34, a + Math.PI / 2 + 0.4, a + Math.PI * 1.5 - 0.4); ctx.lineTo(x, Cy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6f7789'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, pyc); ctx.lineTo(x, py); ctx.stroke(); ctx.lineCap = 'butt'; circ(ctx, px, pyc, 9, '#d9dde6', DARK, 2); circ(ctx, x, py, 7, '#eef0f5', DARK, 1.5); ctx.restore();
    tag(ctx, 'cylinder wall', 390, 170, 404, 168); tag(ctx, 'piston rings', 372, top + 32, 404, 236); tag(ctx, 'piston', 330, top + 80, 404, 312, 'r', 100); tag(ctx, 'connecting rod', 290, (py + pyc) / 2, 404, 400, 'r', 100); };
  // R8: the engine and its flywheel close up, turning; a power meter fills to the slider value
  const r8 = (ctx, v) => { engine(ctx, { gas:true }); const th = crankAng(), x = 618, y = 372;
    gear(ctx, x, y, 72, 48, th, '#c9cfdc', 6); circ(ctx, x, y, 62, '#dfe3ec', DARK, 2);
    for (let k = 0; k < 6; k++) { const a = th + k * TAU / 6; circ(ctx, x + 38 * Math.cos(a), y + 38 * Math.sin(a), 8, '#aeb5c4'); } circ(ctx, x, y, 14, DARK);
    ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x, y, 90, -Math.PI * 0.95, -Math.PI * 0.3); ctx.stroke();
    { const a = -Math.PI * 0.3, ex = x + 90 * Math.cos(a), ey = y + 90 * Math.sin(a); arrow(ctx, ex - 14 * Math.cos(a - Math.PI / 2), ey - 14 * Math.sin(a - Math.PI / 2), ex + 4 * Math.cos(a + Math.PI / 2), ey + 4 * Math.sin(a + Math.PI / 2), RED, 3.5); }
    txt(ctx, 'τ', x - 82, y - 62, RED, 20, 'center');
    tag(ctx, 'flywheel', x - 30, y + 40, 548, 494); tag(ctx, 'ring gear', x + 52, y + 52, 700, 494);
    data(ctx, ['τ = 150 N·m', '3000 rpm', 'π ≈ 3.14'], 716, 232);
    const mx = 880, my0 = 478, mh = 230, f = Math.max(0, Math.min(1, v / 100)); rect(ctx, mx, my0 - mh, 34, mh, '#fff', DARK, 2.5, 6);
    ctx.fillStyle = 'rgba(123,92,255,.55)'; ctx.fillRect(mx + 3, my0 - mh * f, 28, mh * f - 2); for (let k = 1; k < 10; k++) line(ctx, mx, my0 - mh * k / 10, mx + (k % 5 ? 8 : 14), my0 - mh * k / 10, DARK, 1.5);
    txt(ctx, 'kW', mx + 17, my0 + 22, SOFT, 15, 'center'); };

  /* ================= H101 · Inside a car engine ================= */
  G('w-transport')('H101', 'hsengine', '🔧', 'Inside a Car Engine', 'The Four-Stroke Engine: V = (π/4)d² × L × n, P = τω',
    'A petrol engine turns the energy of burning fuel into rotation. In each cylinder the piston goes through <b>four strokes</b>: intake, compression, power and exhaust, which take <b>two turns</b> of the crankshaft. The camshaft, driven by the timing chain at <b>half</b> the crank speed, opens each valve once per cycle through the rocker arms, and the valve springs close them again. The <b>connecting rods and crankshaft</b> turn the pistons\' up-and-down motion into rotation, and the heavy flywheel smooths it out between power strokes. The piston rings seal in the gas and scrape oil off the cylinder walls, and the oil pump sends oil from the oil pan to the bearings. Engine size is the volume swept by all the pistons, <b>V = (π/4)d² × L × n</b>; the compression ratio is <b>(V_s + V_c) ÷ V_c</b>; and the power is <b>P = τω</b>.',
    'V = (π/4)d² × L × n      CR = (V_s + V_c) ÷ V_c      cam rpm = crank rpm ÷ 2      power strokes per second = (rpm ÷ 60) ÷ 2 × n      P = τω,  ω = 2π × (rpm ÷ 60)',
    'Change rpm into turns per second by dividing by 60. One four-stroke cycle takes 2 turns of the crankshaft. 1 cc = 1 cm³ and 1000 cc = 1 L.',
    'With an adult, open the bonnet of a car whose engine is off and cold. Find the oil dipstick and check the oil level, then find the spark-plug leads or coils and the timing cover at the side of the engine. Look up the car\'s engine size in cc and its number of cylinders.',
    [ chp('The four strokes', 'Each cylinder of a four-stroke petrol engine repeats four strokes, starting with the <b>intake</b> stroke. In what <b>order</b> do they come?', ['Intake, power, compression, exhaust', 'Compression, intake, power, exhaust', 'Intake, compression, power, exhaust', 'Intake, compression, exhaust, power'], 3,
        'Intake: the piston moves down and air and fuel come in. Compression: both valves are shut and the piston squeezes the mixture. Power: the spark lights it and the hot gas pushes the piston down. Exhaust: the piston pushes the burnt gas out. 4 strokes × 180° = 720°, so one cycle takes 2 turns of the crankshaft.', r1),
      pic('Engine size', 'Each cylinder has a <b>bore</b> d = <b>8 cm</b> and a <b>stroke</b> L = <b>10 cm</b>, and there are n = <b>4</b> cylinders. Find the displacement V = (π/4)d² × L × n in cc, to the nearest 10 (π ≈ 3.14).', 2010, [0, 4000, 10, 'displacement (cc)'],
        'One cylinder: (π/4) × 8² × 10 = 0.785 × 64 × 10 ≈ 502 cc. Four cylinders: 4 × 502 ≈ 2010 cc, which is about 2.0 L.', r2),
      pic('Compression ratio', 'As the piston moves from the bottom to the top it sweeps <b>450 cc</b> (V_s), and <b>50 cc</b> of space is left above it at the top (V_c). Find the compression ratio (V_s + V_c) ÷ V_c.', 10, [1, 20, 0.5, 'compression ratio (: 1)'],
        '(450 + 50) ÷ 50 = 500 ÷ 50 = 10, so the mixture is squeezed into a tenth of its volume: a 10 : 1 compression ratio. A higher ratio gets more work from the same fuel, until the mixture starts to knock.', r3),
      pic('Camshaft speed', 'The crankshaft turns at <b>3000 rpm</b>. Each valve must open <b>once</b> in every four-stroke cycle. How fast does the camshaft turn, in rpm?', 1500, [0, 6000, 100, 'camshaft speed (rpm)'],
        'One cycle (4 strokes) takes 2 turns of the crankshaft, and each cam opens its valve once per cycle, so the camshaft turns once for every 2 crankshaft turns: 3000 ÷ 2 = 1500 rpm. That is why the cam sprocket has twice as many teeth as the crank sprocket.', r4),
      pic('Power strokes', 'A <b>4-cylinder</b> four-stroke engine runs at <b>3000 rpm</b>. How many <b>power strokes</b> happen each second, counting all the cylinders?', 100, [0, 400, 5, 'power strokes per second'],
        '3000 ÷ 60 = 50 turns per second. Each cylinder fires once every 2 turns, so it makes 50 ÷ 2 = 25 power strokes per second, and 4 × 25 = 100 per second. The cylinders take turns, one power stroke every half turn.', r5),
      chp('Up-down to round', 'The pistons only move <b>up and down</b>, but the wheels need <b>rotation</b>. Which part turns the pistons\' straight-line motion into rotation?', ['Camshaft', 'Crankshaft', 'Timing chain', 'Flywheel'], 2,
        'Each connecting rod pushes on an offset crank pin, like a cyclist\'s leg on a pedal, and that turns the crankshaft. The camshaft and timing chain are driven by the crankshaft, and the flywheel only smooths the turning between power strokes.', r6),
      chp('Piston rings', 'Each piston carries <b>rings</b> in grooves around its side, pressing outward on the cylinder wall. What is their job?', ['Cushion the piston at the top', 'Carry the spark to the fuel', 'Cool the fuel before it burns', 'Seal the gas and scrape oil off the wall'], 4,
        'The top compression rings press on the cylinder wall so the hot gas cannot leak past the piston, and the lower oil ring scrapes extra oil off the wall so it is not burned. Worn rings let gas escape and make the engine burn oil.', r7),
      pic('Engine power', 'At <b>3000 rpm</b> the engine gives a torque of <b>150 N·m</b>. Find its power P = τω in kW, where ω = 2π × (rpm ÷ 60). Use π ≈ 3.14.', 47.1, [0, 100, 0.1, 'power (kW)'],
        'ω = 2 × 3.14 × (3000 ÷ 60) = 6.28 × 50 = 314 rad/s. P = τω = 150 × 314 = 47 100 W ≈ 47.1 kW.', r8) ]);
})();
