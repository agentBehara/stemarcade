/* ================= HIGH SCHOOL · Real world · Civil & Water: pump cavitation (syllabus topic H77) =================
   A centrifugal pump lifting water from an open tank (or fed from a raised tank): foot valve, suction pipe with friction
   loss hₗ, impeller turning, small vapour bubbles born near the impeller eye and collapsing further out, a pressure-along-
   the-path graph that dips toward the vapour pressure at the eye, and NPSHₐ / NPSHᵣ bars.
   Eight rounds: what cavitation is, the pressure-head term (pₐₜₘ − pᵥ)/(ρg), NPSHₐ for a suction lift, the margin
   NPSHₐ − NPSHᵣ, the highest safe temperature, the greatest safe suction lift, a flooded suction, and which fix raises NPSHₐ.
   Uses g = 9.81 m/s² and pₐₜₘ = 101.3 kPa (stated in the text). Placed in Real World → Civil & Water.
   Motion rules: bubbles come from each round's stated conditions (a fixed level per round), never from the slider;
   pictures that follow the slider only draw the student's own value, never a mark the correct value would meet. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Pumps';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, WATER = '#9fd0f5', WALL = '#4a5670', STEEL = '#c9cfdc', DARK = '#5d6475';
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'butt'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const arrowTo = (ctx, x0, y0, x1, y1, col, lw = 2.5) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 9; line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a point at distance d along a polyline
  const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, e] = pts[i], L = Math.hypot(c - a, e - b); if (d <= L) return [a + (c - a) * d / L, b + (e - b) * d / L]; d -= L; } return pts[pts.length - 1]; };
  const plen = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  // white tracer dots carried along a pipe at sp px/s
  const tracers = (ctx, pts, sp, gap = 34, r = 3.2) => { const L = plen(pts), off = ((now() * sp) % gap + gap) % gap;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let d = off; d < L - 4; d += gap) { const [x, y] = at(pts, d); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } };
  const pipe = (ctx, pts, w = 18) => { poly(ctx, pts, WALL, w + 5); poly(ctx, pts, WATER, w - 3); };
  const G0 = 495, S = 30, PX = 420, PR = 48;   // ground line, px per metre, pump centre x, casing radius
  // seeded bubble table (fixed positions, no randomness per frame)
  const SEED = Array.from({ length:16 }, (_, i) => ({ a:(i * 2.399) % TAU, ph:(i * 0.618) % 1, r:2.6 + (i * 37 % 10) / 10 }));

  /* ---- the pump on its stand: casing, impeller turning clockwise, eye, discharge leaving tangentially at the top ---- */
  const pump = (ctx, py, o) => { const t = now(), w = 2.2, ang = t * w, x0 = PX, sp = o.sp;
    ctx.fillStyle = '#8a8fa8'; ctx.fillRect(x0 - 34, py + PR - 4, 68, G0 - py - PR + 4); ctx.fillStyle = '#6b7184'; ctx.fillRect(x0 - 50, G0 - 10, 100, 10);
    const dis = [[x0, py - PR + 9], [x0 + 46, py - PR + 9], [x0 + 46, 128], [o.dx || 540, 128]]; pipe(ctx, dis, 16); tracers(ctx, dis, sp * 1.4, 30, 2.8);
    circ(ctx, x0, py, PR + 4, '#dfe3ec', '#8c93a6', 5);
    ctx.save(); ctx.beginPath(); ctx.arc(x0, py, PR - 2, 0, TAU); ctx.clip(); ctx.fillStyle = WATER; ctx.fillRect(x0 - PR, py - PR, 2 * PR, 2 * PR);
    // backward-curved blades
    for (let k = 0; k < 6; k++) { const a = ang + k * TAU / 6; ctx.strokeStyle = DARK; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(x0 + 13 * Math.cos(a), py + 13 * Math.sin(a)); ctx.quadraticCurveTo(x0 + 30 * Math.cos(a - 0.25), py + 30 * Math.sin(a - 0.25), x0 + 42 * Math.cos(a - 0.75), py + 42 * Math.sin(a - 0.75)); ctx.stroke();
      if (o.pits) for (let j = 0; j < 3; j++) dot(ctx, x0 + (24 + j * 5) * Math.cos(a - 0.3 - j * 0.1), py + (24 + j * 5) * Math.sin(a - 0.3 - j * 0.1), '#3d3f4a', 1.6); }
    // vapour bubbles: born just outside the eye, carried round and outward, then shrinking to nothing where the pressure is higher
    const n = Math.round(16 * (o.bub || 0));
    for (let i = 0; i < n; i++) { const s = SEED[i], u = (t * 0.55 + s.ph) % 1, r = 15 + u * 24, a = ang + s.a - 0.25 * u, bx = x0 + r * Math.cos(a), by = py + r * Math.sin(a);
      if (u < 0.62) { const R = s.r * Math.min(1, u / 0.25) * (u < 0.4 ? 1 : 1 - (u - 0.4) / 0.22); if (R > 0.3) { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(bx, by, R, 0, TAU); ctx.fill(); ctx.strokeStyle = '#5b8fd0'; ctx.lineWidth = 1; ctx.stroke(); } }
      else if (u < 0.74) { const q = (u - 0.62) / 0.12; ctx.strokeStyle = 'rgba(93,100,117,' + (0.7 * (1 - q)).toFixed(2) + ')'; ctx.lineWidth = 1.2;
        for (let k = 0; k < 4; k++) { const b = k * TAU / 4 + 0.4; line(ctx, bx + 2 * Math.cos(b), by + 2 * Math.sin(b), bx + (2 + 4 * q) * Math.cos(b), by + (2 + 4 * q) * Math.sin(b), ctx.strokeStyle, 1.2); } } }
    ctx.restore();
    circ(ctx, x0, py, 12, '#cfe6fa', DARK, 2); circ(ctx, x0, py, 4, DARK);
    return { x:x0, y:py }; };

  /* ---- open tank with water, gentle ripples and the air pressing on the surface ---- */
  const tank = (ctx, x0, x1, top, bot, wy) => { const t = now(); ctx.fillStyle = WATER; ctx.beginPath(); ctx.moveTo(x0, bot);
    for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, wy + 1.8 * Math.sin(x * 0.07 + t * 2)); ctx.lineTo(x1, bot); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = WALL; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, bot); ctx.lineTo(x1, bot); ctx.lineTo(x1, top); ctx.stroke();
    [x0 + 40, (x0 + x1) / 2 + 26, x1 - 26].forEach((x, i) => { const b = 3 * Math.sin(t * 1.6 + i * 2); arrowTo(ctx, x, wy - 34 + b, x, wy - 6 + b, '#7d8bb0', 2.5); });
    txt(ctx, 'pₐₜₘ', x0 + 58, wy - 26, '#5a6890', 15); };
  // a thermometer standing in the tank; T = null shows '?'
  const thermo = (ctx, x, yb, temp) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 6, yb - 74, 12, 74, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); circ(ctx, x, yb + 4, 9, RED, DARK, 1.5);
    const f = temp == null ? 0.45 : temp / 100; ctx.fillStyle = RED; ctx.fillRect(x - 2.5, yb - 6 - 62 * f, 5, 62 * f + 6); txt(ctx, temp == null ? '?' : temp + ' °C', x, yb - 82, RED, 16, 'center'); };

  /* ---- the whole plant. o.lift: pump height above the water surface in m (negative = flooded suction);
     o.temp, o.hl (friction loss, sets the flow speed), o.bub (bubble level 0…1, fixed per round), o.dx (end of the discharge pipe) ---- */
  const plant = (ctx, o) => { const sp = 24 + 30 * Math.sqrt(o.hl || 1), oo = Object.assign({ sp }, o); line(ctx, 30, G0, o.dx ? o.dx : 545, G0, '#8a7a5a', 4);
    let wy, py, suc;
    if (o.lift >= 0) { wy = 432; py = wy - o.lift * S;
      tank(ctx, 50, 250, 396, G0, wy); suc = [[170, 470], [170, py], [PX - 20, py]]; pipe(ctx, suc); tracers(ctx, suc, sp);
      // foot valve: strainer box with a flap that the flow holds open
      ctx.fillStyle = '#7d8496'; U.rr(ctx, 156, 466, 28, 22, 4); ctx.fill(); for (let k = 0; k < 4; k++) line(ctx, 160 + k * 7, 470, 160 + k * 7, 485, '#c9cfdc', 2);
      const fa = 0.5 + 0.08 * Math.sin(now() * 3); line(ctx, 170 - 10, 466, 170 - 10 + 20 * Math.cos(-fa), 466 + 20 * Math.sin(-fa), DARK, 3); }
    else { py = 440; wy = py + o.lift * S; const top = wy - 44, bot = wy + 70;
      ctx.fillStyle = '#8a8fa8'; ctx.fillRect(70, bot, 10, G0 - bot); ctx.fillRect(220, bot, 10, G0 - bot);
      tank(ctx, 60, 240, top, bot, wy); suc = [[190, bot - 4], [190, py], [PX - 20, py]]; pipe(ctx, suc); tracers(ctx, suc, sp); }
    pump(ctx, py, oo);
    if (o.temp !== undefined) thermo(ctx, o.lift >= 0 ? 76 : 86, o.lift >= 0 ? 482 : wy + 52, o.temp);
    // height of the pump above (or below) the water surface
    if (o.z) { const xd = 318; ctx.setLineDash([5, 5]); line(ctx, o.lift >= 0 ? 250 : 240, wy, xd + 8, wy, SOFT, 1.5); line(ctx, xd - 8, py, PX - PR - 6, py, SOFT, 1.5); ctx.setLineDash([]);
      if (Math.abs(wy - py) > 14) { arrowTo(ctx, xd, (wy + py) / 2, xd, py + 2, GRN, 2); arrowTo(ctx, xd, (wy + py) / 2, xd, wy - 2, GRN, 2); }
      if (Math.abs(wy - py) > 14) txt(ctx, 'zₛ', xd - 8, (wy + py) / 2 + 6, GRN, 17, 'right'); }
    if (o.z && o.lift >= 0) txt(ctx, 'hₗ', 186, Math.min(wy - 8, (wy + py) / 2 + 6), ORG, 16); else if (o.z) txt(ctx, 'hₗ', 280, py + 34, ORG, 16, 'center');
    if (o.tags) { tagL(ctx, 'impeller eye', PX, py + 10, PX + 22, py + PR + 26); if (o.lift >= 0) tagL(ctx, 'foot valve', 184, 478, 262, 470); }
    return { wy, py }; };
  const tagL = (ctx, key, px, py, lx, ly) => { line(ctx, px, py, lx - 4, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3); txt(ctx, T(key), lx, ly, '#4a4f63', 14); };
  const data = (ctx, list, x = 40, y = 140) => list.forEach((s, i) => txt(ctx, s, x, y + i * 26, VIO, 18));

  /* ---- pressure along the path (absolute head, m): surface → foot valve → pump inlet → eye → impeller outlet → discharge.
     The inlet sits shown m above the vapour-pressure line, where shown is the student's own NPSHₐ (never a fixed target). ---- */
  const graph = (ctx, o, shown) => { const t = now(), X0 = 580, X1 = 762, Y0 = 462, top = 222, M = 16, s = (Y0 - top) / M, Y = h => Y0 - h * s, g = 9.81;
    ctx.fillStyle = '#fff'; U.rr(ctx, 558, 204, 214, 292, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, X0, Y0, X1, Y0, SOFT, 2); line(ctx, X0, Y0, X0, top - 6, SOFT, 2); txt(ctx, 'p (m)', X0 + 8, top - 2, SOFT, 14);
    for (let h = 0; h <= M; h += 4) { line(ctx, X0 - 5, Y(h), X0, Y(h), SOFT, 1.5); txt(ctx, String(h), X0 - 8, Y(h) + 5, SOFT, 12, 'right'); }
    txt(ctx, T('path') + ' →', (X0 + X1) / 2, Y0 + 24, SOFT, 13, 'center');
    const Hs = 101300 / (o.rho * g), Hv = o.pv * 1000 / (o.rho * g), Hin = Hv + Math.max(0, shown), He = Math.max(Hv, Hin - 1.1), Ho = Hin + 12;
    const P = [[0, Hs], [0.16, Hs], [0.58, Hin], [0.66, He], [0.84, Ho], [1, Ho - 0.6]], px = f => X0 + 6 + f * (X1 - X0 - 12);
    ctx.setLineDash([7, 5]); line(ctx, X0, Y(Hv), X1, Y(Hv), RED, 2); line(ctx, X0, Y(Hs), X0 + 70, Y(Hs), '#7d8bb0', 1.5); ctx.setLineDash([]);
    txt(ctx, 'pᵥ', X1 - 4, Y(Hv) + 18, RED, 15, 'right'); txt(ctx, 'pₐₜₘ', X0 + 4, Y(Hs) - 6, '#5a6890', 13);
    ctx.save(); ctx.beginPath(); ctx.rect(X0, top - 8, X1 - X0 + 4, Y0 - top + 8); ctx.clip();
    const pts = P.map(([f, h], i) => [px(f), Y(h + (i > 0 && i < P.length - 1 && i !== 3 ? 0.12 * Math.sin(t * 1.3 + i * 1.7) : 0))]);
    poly(ctx, pts, BLU, 3.5);
    // a parcel of water travelling along the curve
    const L = plen(pts), [mx, my] = at(pts, ((t / 5) % 1) * L); circ(ctx, mx, my, 6, ORG, '#fff', 2);
    ctx.restore();
    // bracket: NPSHₐ is the gap between the inlet pressure and pᵥ
    const bx = px(0.58) - 14; if (Hin - Hv > 0.3) { arrowTo(ctx, bx, (Y(Hin) + Y(Hv)) / 2, bx, Y(Hin) + 1, VIO, 2); arrowTo(ctx, bx, (Y(Hin) + Y(Hv)) / 2, bx, Y(Hv) - 1, VIO, 2); }
    const ly = Math.min(Y0 - 12, (Y(Hin) + Y(Hv)) / 2); ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, bx - 56, ly - 11, 48, 20, 6); ctx.fill(); txt(ctx, 'NPSHₐ', bx - 32, ly + 5, VIO, 13, 'center'); };

  /* ---- NPSH bars (m): NPSHₐ (the student's value, or '?') beside NPSHᵣ (given); o.band adds the safety margin on top ---- */
  const bars = (ctx, a, r, o = {}) => { const t = now(), X = 782, Y0 = 462, M = o.max || 12, s = 228 / M, Y = h => Y0 - Math.min(M, Math.max(0, h)) * s;
    ctx.fillStyle = '#fff'; U.rr(ctx, X, 204, 152, 292, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    for (let h = 0; h <= M; h += M > 10 ? 4 : 2) { line(ctx, X + 30, Y(h), X + 140, Y(h), '#eceaf5', 1); txt(ctx, String(h), X + 24, Y(h) + 5, SOFT, 12, 'right'); }
    line(ctx, X + 30, Y0, X + 142, Y0, SOFT, 2);
    const bar = (x, h, col) => { const yt = Y(h); ctx.fillStyle = col; ctx.fillRect(x, yt, 42, Y0 - yt);
      ctx.save(); ctx.beginPath(); ctx.rect(x, yt, 42, Y0 - yt); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 6;   // slow diagonal sheen
      const off = (t * 14) % 24; for (let k = -2; k < 14; k++) line(ctx, x - 10, Y0 - k * 24 - off, x + 52, Y0 - k * 24 - off - 40, ctx.strokeStyle, 6); ctx.restore(); };
    if (a == null) txt(ctx, '?', X + 61, Y0 - 40, BLU, 34, 'center'); else bar(X + 40, a, BLU);
    bar(X + 94, r, ORG);
    if (o.band) { const y1 = Y(r + o.band), y0 = Y(r); ctx.fillStyle = 'rgba(74,163,92,.25)'; ctx.fillRect(X + 94, y1, 42, y0 - y1); ctx.strokeStyle = GRN; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.strokeRect(X + 94, y1, 42, y0 - y1); ctx.setLineDash([]); }
    txt(ctx, 'NPSHₐ', X + 61, Y0 + 22, BLU, 13, 'center'); txt(ctx, 'NPSHᵣ', X + 115, Y0 + 22, ORG, 13, 'center'); txt(ctx, 'm', X + 24, 222, SOFT, 12, 'right'); };

  /* ---- a sealed water column (like a water barometer): air pressure holds up a column of height (pₐₜₘ − pᵥ)/(ρg),
     with only vapour above it. Its height is the student's own value. ---- */
  const column = (ctx, v) => { const t = now(), Y0 = 448, M = 12, s = 200 / M, x = 660, h = Math.max(0, Math.min(M, v)) * s;
    ctx.fillStyle = '#fff'; U.rr(ctx, 558, 204, 376, 292, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = WATER; ctx.fillRect(590, Y0 - 6, 150, 36); ctx.strokeStyle = WALL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(590, Y0 - 16); ctx.lineTo(590, Y0 + 30); ctx.lineTo(740, Y0 + 30); ctx.lineTo(740, Y0 - 16); ctx.stroke();
    ctx.fillStyle = '#f3f0ff'; ctx.fillRect(x - 13, Y0 - M * s - 12, 26, M * s + 30); ctx.fillStyle = WATER; ctx.fillRect(x - 13, Y0 - h, 26, h + 18);
    // vapour bubbles drifting in the space above the column
    for (let k = 0; k < 4; k++) { const u = (t * 0.25 + k / 4) % 1, top = Y0 - M * s - 8, yy = top + (1 - u) * Math.max(6, (Y0 - h) - top - 6); if (yy < Y0 - h - 4) circ(ctx, x - 6 + (k % 2) * 12, yy, 2.2, null, '#9aa3c0', 1.2); }
    ctx.strokeStyle = WALL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 15, Y0 + 18); ctx.lineTo(x - 15, Y0 - M * s - 14); ctx.lineTo(x + 15, Y0 - M * s - 14); ctx.lineTo(x + 15, Y0 + 18); ctx.stroke();
    for (let m = 0; m <= M; m += 2) { line(ctx, x + 16, Y0 - m * s, x + 24, Y0 - m * s, SOFT, 1.5); txt(ctx, m + ' m', x + 28, Y0 - m * s + 5, SOFT, 12); }
    txt(ctx, 'pᵥ', x - 22, Y0 - M * s + 4, RED, 16, 'right');
    [610, 720].forEach((ax, i) => { const b = 3 * Math.sin(t * 1.6 + i * 2); arrowTo(ctx, ax, Y0 - 40 + b, ax, Y0 - 10 + b, '#7d8bb0', 2.5); }); txt(ctx, 'pₐₜₘ', 600, Y0 - 46, '#5a6890', 14);
    if (h > 20) { arrowTo(ctx, x - 26, Y0 - h / 2, x - 26, Y0 - h + 1, VIO, 2); arrowTo(ctx, x - 26, Y0 - h / 2, x - 26, Y0 - 1, VIO, 2); }
    txt(ctx, '(pₐₜₘ − pᵥ) ÷ ρg', 846, 300, VIO, 15, 'center'); txt(ctx, '= ' + fmt(v) + ' m', 846, 326, VIO, 18, 'center'); };

  // four-option choice with the options in a column on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 395, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); ctx.save(); ctx.font = '800 20px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();   // shrink long options (any language) to fit the box
      U.text(ctx, 'ABCD'[i] + '   ' + s, 558, y + 45, { size:Math.max(12, Math.min(20, Math.floor(20 * 330 / w))), color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the pump at work, no bubbles drawn (they would act out the answer); a '?' at the eye
  const r1 = ctx => { const { py } = plant(ctx, { lift:3, temp:null, hl:0.8, bub:0, dx:505, tags:true });
    ctx.setLineDash([5, 4]); circ(ctx, PX, py, 22, null, RED, 2); ctx.setLineDash([]); line(ctx, PX - 16, py - 16, 330, 200, RED, 1.5);
    circ(ctx, 318, 188, 20, '#fff', RED, 2); txt(ctx, '?', 318, 196, RED, 22, 'center'); txt(ctx, 'p < pᵥ', 318, 160, RED, 17, 'center'); };
  // R2: 50 °C water; the column shows the student's pressure head
  const r2 = (ctx, v) => { plant(ctx, { lift:2, temp:50, hl:0.8, bub:0.3 }); data(ctx, ['pᵥ = 12.35 kPa', 'ρ = 988 kg/m³']); column(ctx, v); };
  // R3: 70 °C, suction lift 1.5 m, hₗ = 0.6 m; NPSHᵣ = 4.5 m
  const r3 = (ctx, v) => { plant(ctx, { lift:1.5, temp:70, hl:0.6, bub:0.5, z:true }); data(ctx, ['zₛ = −1.5 m', 'hₗ = 0.6 m']); graph(ctx, { rho:977.8, pv:31.2 }, v); bars(ctx, v, 4.5); };
  // R4: 20 °C, lift 4.0 m, hₗ = 1.3 m, NPSHᵣ = 3.6 m; the slider is the margin, so NPSHₐ = 3.6 + v
  const r4 = (ctx, v) => { plant(ctx, { lift:4, temp:20, hl:1.3, bub:0.12, z:true }); data(ctx, ['zₛ = −4.0 m', 'hₗ = 1.3 m']); graph(ctx, { rho:998, pv:2.34 }, 3.6 + v); bars(ctx, 3.6 + v, 3.6, { max:10 }); };
  // R5: which temperature? neutral picture: no bubbles, thermometer '?', the steam-table values in a card
  const r5 = ctx => { plant(ctx, { lift:2.5, temp:null, hl:1.0, bub:0, z:true, dx:505 });
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, 30, 106, 262, 132, 12); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, 'pᵥ', 140, 128, SOFT, 14, 'right'); txt(ctx, 'ρ', 250, 128, SOFT, 14, 'right');
    [['20 °C', '2.34 kPa', '998'], ['50 °C', '12.35 kPa', '988'], ['70 °C', '31.2 kPa', '977.8'], ['90 °C', '70.1 kPa', '965.3']].forEach(([a, b, c], i) => { const y = 152 + i * 24;
      txt(ctx, a, 44, y, RED, 16); txt(ctx, b, 172, y, INK, 16, 'right'); txt(ctx, c, 250, y, INK, 16, 'right'); txt(ctx, 'kg/m³', 254, y, SOFT, 11); }); };
  // R6: 20 °C; the pump rises with the slider (its height is the student's value); bubbles stay at the 20 °C level whatever the slider says
  const r6 = (ctx, v) => { plant(ctx, { lift:Math.max(0, Math.min(8, v)), temp:20, hl:1.1, bub:0.12, z:true }); data(ctx, ['hₗ = 1.1 m', 'NPSHᵣ = 3.5 m']);
    ctx.fillStyle = '#fff'; U.rr(ctx, 558, 204, 214, 292, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, 'NPSHₐ ≥', 665, 310, VIO, 20, 'center'); txt(ctx, 'NPSHᵣ + 0.5 m', 665, 342, VIO, 20, 'center');
    txt(ctx, 'zₛ = ' + (v > 0 ? '−' : '') + fmt(v) + ' m', 665, 410, GRN, 20, 'center'); bars(ctx, null, 3.5, { max:10, band:0.5 }); };
  // R7: flooded suction from a raised tank of 90 °C water
  const r7 = (ctx, v) => { plant(ctx, { lift:-4, temp:90, hl:0.9, bub:0.55, z:true }); data(ctx, ['zₛ = +4.0 m', 'hₗ = 0.9 m']); graph(ctx, { rho:965.3, pv:70.1 }, v); bars(ctx, v, 5.0); };
  // R8: the stated situation: a cavitating pump (many bubbles, pitted blades, noise rings); NPSHₐ below NPSHᵣ
  const r8 = ctx => { const { py } = plant(ctx, { lift:3, temp:50, hl:1.2, bub:1, pits:true, z:true, dx:505 }); const t = now();
    for (let k = 0; k < 3; k++) { const u = (t * 0.6 + k / 3) % 1, R = PR + 10 + u * 34; ctx.strokeStyle = 'rgba(214,69,69,' + (0.55 * (1 - u)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(PX, py, R, Math.PI * 0.95, Math.PI * 1.45); ctx.stroke(); }
    data(ctx, ['NPSHₐ < NPSHᵣ'], 40, 140); };

  /* ================= H77 · Pump cavitation: available against required NPSH ================= */
  G('w-civil')('H77', 'hspump', '💧', 'Pump Cavitation Check', 'Available vs Required NPSH',
    'A pump cannot pull water up: the air pressure on the tank pushes it in. The pressure head left at the pump inlet above the water\'s vapour pressure is the <b>available NPSH</b>: <b>NPSHₐ = (pₐₜₘ − pᵥ)/(ρg) + zₛ − hₗ</b>. Here zₛ is the height of the water surface above the pump (negative for a <b>suction lift</b> with the pump above the water, positive for a <b>flooded suction</b>), and hₗ is the friction loss in the suction pipe and foot valve. In the impeller eye the pressure drops further; if it falls below pᵥ the water boils into vapour bubbles even when it is cool, and the bubbles collapse violently where the pressure is higher: noise, vibration and <b>pitting</b>. This is <b>cavitation</b>. The maker gives each pump a <b>required NPSH</b> (NPSHᵣ); keep NPSHₐ above it with a margin of at least 0.5 m (or a ratio NPSHₐ ÷ NPSHᵣ of about 1.1–1.3). Hot water has a higher vapour pressure, so it leaves less NPSH. This game uses g = 9.81 m/s² and pₐₜₘ = 101.3 kPa.',
    'NPSHₐ = (pₐₜₘ − pᵥ) ÷ (ρg) + zₛ − hₗ      safe: NPSHₐ ≥ NPSHᵣ + 0.5 m      1 kPa = 1000 Pa      g = 9.81 m/s²',
    'Change kPa into Pa (× 1000) before dividing by ρg, and use g = 9.81 m/s² here, not 10. zₛ is negative when the pump sits above the water and positive when the water is above the pump.',
    'Heat a pan of water slowly and listen: before it boils, small vapour bubbles form on the hot bottom and collapse with a hiss as they rise into cooler water. A cavitating pump makes the same crackle when its bubbles collapse.',
    [ chp('What is cavitation?', 'Inside a pump the pressure at the <b>impeller eye</b> drops below the <b>vapour pressure</b> of the water, even though the water is cool. What happens next?',
        ['Nothing: cool water cannot boil', 'Vapour bubbles form, then collapse', 'Bubbles form and float out harmlessly', 'The water freezes onto the blades'], 2,
        'Below its vapour pressure water boils at any temperature, so vapour bubbles form at the eye. Carried into the higher-pressure zones of the impeller they collapse in a split second, and tiny jets hammer the metal: noise, vibration and pitting.', r1),
      pic('Pressure head', 'Water at <b>50 °C</b> has vapour pressure <b>pᵥ = 12.35 kPa</b> and density <b>ρ = 988 kg/m³</b>. With <b>pₐₜₘ = 101.3 kPa</b> and <b>g = 9.81 m/s²</b>, find the pressure head (pₐₜₘ − pᵥ)/(ρg), to the nearest 0.1 m.', 9.2, [0, 12, 0.1, 'pressure head (m)'],
        'pₐₜₘ − pᵥ = 101.3 − 12.35 = 88.95 kPa = 88 950 Pa, and ρg = 988 × 9.81 ≈ 9692 N/m³, so 88 950 ÷ 9692 ≈ 9.18 m ≈ 9.2 m. That is the most the air can lift 50 °C water before it boils.', r2),
      pic('Hot-water suction lift', 'A pump lifts water at <b>70 °C</b> (pᵥ = <b>31.2 kPa</b>, ρ = <b>977.8 kg/m³</b>) from an open tank. The pump sits <b>1.5 m</b> above the water (zₛ = −1.5 m) and the suction pipe loses <b>hₗ = 0.6 m</b>. With pₐₜₘ = 101.3 kPa and g = 9.81 m/s², find NPSHₐ to the nearest 0.1 m. The pump needs NPSHᵣ = 4.5 m.', 5.2, [0, 10, 0.1, 'available NPSH (m)'],
        '(101.3 − 31.2) kPa = 70 100 Pa and ρg = 977.8 × 9.81 ≈ 9592, so the pressure head is 70 100 ÷ 9592 ≈ 7.31 m. NPSHₐ = 7.31 − 1.5 − 0.6 = 5.21 ≈ 5.2 m, which is 0.7 m above NPSHᵣ = 4.5 m.', r3),
      pic('Safety margin', 'An irrigation pump lifts water at <b>20 °C</b> (pᵥ = <b>2.34 kPa</b>, ρ = <b>998 kg/m³</b>) from a canal <b>4.0 m</b> below it, with a friction loss of <b>1.3 m</b>. Its NPSHᵣ is <b>3.6 m</b>. With pₐₜₘ = 101.3 kPa and g = 9.81 m/s², find the margin NPSHₐ − NPSHᵣ to the nearest 0.1 m.', 1.2, [-2, 4, 0.1, 'margin (m)'],
        'Pressure head = (101.3 − 2.34) kPa ÷ (998 × 9.81) = 98 960 ÷ 9790 ≈ 10.11 m. NPSHₐ = 10.11 − 4.0 − 1.3 = 4.81 m, so the margin is 4.81 − 3.6 = 1.21 ≈ 1.2 m (a ratio of 4.81 ÷ 3.6 ≈ 1.34): safe.', r4),
      chp('Highest safe temperature', 'A pump sits <b>2.5 m</b> above the water in an open tank, the suction loss is <b>1.0 m</b> and NPSHᵣ = <b>3.0 m</b>. With the steam-table values shown (pₐₜₘ = 101.3 kPa, g = 9.81 m/s²), what is the <b>highest</b> of these water temperatures that still leaves a margin of at least <b>0.5 m</b>?',
        ['20 °C', '50 °C', '70 °C', '90 °C'], 3,
        'NPSHₐ = (pₐₜₘ − pᵥ)/(ρg) − 2.5 − 1.0. The pressure heads are 10.11, 9.18, 7.31 and 3.29 m, giving NPSHₐ = 6.61, 5.68, 3.81 and −0.21 m. At 70 °C the margin is 3.81 − 3.0 = 0.81 m; at 90 °C the water would boil in the pipe.', r5),
      pic('Highest pump position', 'A pump draws water at <b>20 °C</b> (pᵥ = 2.34 kPa, ρ = 998 kg/m³) with a friction loss of <b>1.1 m</b>. Its NPSHᵣ is <b>3.5 m</b> and the designer wants a margin of <b>0.5 m</b>. With pₐₜₘ = 101.3 kPa and g = 9.81 m/s², how high above the water can the pump sit, to 0.1 m?', 5.0, [0, 8, 0.1, 'suction lift (m)'],
        'The pressure head is 98 960 ÷ (998 × 9.81) ≈ 10.11 m. With the pump L metres above the water, NPSHₐ = 10.11 − L − 1.1 must be at least 3.5 + 0.5 = 4.0 m, so L ≤ 10.11 − 1.1 − 4.0 = 5.01 m: about 5.0 m.', r6),
      pic('Flooded suction', 'Hot water at <b>90 °C</b> (pᵥ = <b>70.1 kPa</b>, ρ = <b>965.3 kg/m³</b>) feeds a pump from a raised open tank whose surface is <b>4.0 m</b> above the pump (zₛ = +4.0 m). The suction loss is <b>0.9 m</b>. With pₐₜₘ = 101.3 kPa and g = 9.81 m/s², find NPSHₐ to the nearest 0.1 m. The pump needs NPSHᵣ = 5.0 m.', 6.4, [0, 12, 0.1, 'available NPSH (m)'],
        '(101.3 − 70.1) kPa = 31 200 Pa and ρg = 965.3 × 9.81 ≈ 9470, so the pressure head is only 31 200 ÷ 9470 ≈ 3.29 m. NPSHₐ = 3.29 + 4.0 − 0.9 = 6.39 ≈ 6.4 m, above 5.0 m. Without the raised tank it would be 3.29 − 0.9 = 2.39 m: cavitation.', r7),
      chp('Stop the cavitation', 'A pump lifting <b>50 °C</b> water from a sump crackles like gravel: its NPSHₐ is below its NPSHᵣ. Which change <b>raises NPSHₐ</b>?',
        ['Make the pump spin faster', 'Use a narrower suction pipe', 'Lower the pump nearer the water', 'Warm the water a little'], 3,
        'NPSHₐ = (pₐₜₘ − pᵥ)/(ρg) + zₛ − hₗ. Lowering the pump, say from 3 m to 1 m above the water, changes zₛ from −3 to −1 m and adds 2 m. A narrower pipe raises hₗ, warmer water raises pᵥ, and a faster pump raises hₗ and NPSHᵣ.', r8) ]);
})();
