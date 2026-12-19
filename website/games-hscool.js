/* ================= HIGH SCHOOL · Real world · Cooling plant: heat pumps and heat exchangers (syllabus topic H70) =================
   An animated refrigeration loop (compressor → condenser → expansion valve → evaporator) with refrigerant dots,
   red on the high-pressure side and blue on the low-pressure side, and a water-to-water heat exchanger with
   temperature profiles (counterflow, and a toggle picture of parallel flow).
   Six rounds: where the refrigerant takes in heat, heat carried by cooling water (Q = m c ΔT), the energy balance
   in an exchanger, why counterflow wins, the chiller's COP = Q/W, and sizing cooling in tons.
   Placed in Real World → Data Centres. c_water = 4200 J/kg°C. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Data Centres · Cooling Plant';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const HOT = '#d9473f', COLD = '#2f7fd8', HOTL = '#fbe2dd', COLDL = '#dcebfb', METAL = '#9aa1b2', DARK = '#4a5163', ELEC = '#d9a400', HEAT = '#e07a1f';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a wavy "heat" arrow from (x0, y0) to (x1, y1), rippling with time
  const wave = (ctx, x0, y0, x1, y1, col = HEAT, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), c = Math.cos(a), s = Math.sin(a), ph = now() * 7;
    if (L < 16) return; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
    for (let d = 0; d <= L - 12; d += 2) { const w = 4 * Math.sin(d / 6 - ph), px = x0 + c * d - s * w, py = y0 + s * d + c * w; d ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); arrow(ctx, x0 + c * (L - 14), y0 + s * (L - 14), x1, y1, col, lw); };
  // a server rack with blinking lights
  const rack = (ctx, x, y, w, h, k = 0) => { const t = now(); ctx.fillStyle = '#3b4252'; U.rr(ctx, x, y, w, h, 5); ctx.fill();
    const n = Math.floor((h - 12) / 16); for (let i = 0; i < n; i++) { const yy = y + 8 + i * 16; ctx.fillStyle = '#596173'; ctx.fillRect(x + 6, yy, w - 12, 11);
      const on = Math.sin(t * 5 + i * 1.7 + k * 2.3) > 0; ctx.fillStyle = on ? '#5fdc7a' : '#2e6b3b'; ctx.fillRect(x + w - 16, yy + 3, 5, 5); } };
  // a coil (heat-exchanger tubes) standing on a vertical pipe at x, from y to y + h
  const coil = (ctx, x, y, h, col, fill) => { ctx.fillStyle = fill; U.rr(ctx, x - 24, y, 48, h, 8); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); const n = 7; for (let i = 0; i <= n; i++) { const yy = y + 8 + i * (h - 16) / n, xx = i % 2 ? x + 14 : x - 14; i ? ctx.lineTo(xx, yy) : ctx.moveTo(x, y); ctx.lineTo(xx, yy); } ctx.lineTo(x, y + h); ctx.stroke(); };
  const fan = (ctx, x, y, R) => { const a0 = now() * 9; ctx.fillStyle = '#e9ecf2'; ctx.beginPath(); ctx.arc(x, y, R + 6, 0, 7); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#8a93a6'; for (let k = 0; k < 3; k++) { const a = a0 + k * 2.094; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * R * 0.5, y + Math.sin(a) * R * 0.5, R * 0.5, R * 0.2, a, 0, 7); ctx.fill(); }
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); };

  /* ---- the refrigeration loop ----
     A rectangle of pipe: evaporator on the left side (server-hall side), condenser on the right side (outside),
     compressor at the bottom middle, expansion valve at the top middle. The refrigerant goes
     compressor → right → up through the condenser → valve → down through the evaporator → compressor. */
  const loop = (ctx, x0, y0, w, h, o = {}) => { const t = now(), cx = x0 + w / 2, x1 = x0 + w, y1 = y0 + h;
    const pts = [[cx, y1], [x1, y1], [x1, y0], [cx, y0], [x0, y0], [x0, y1], [cx, y1]];
    const seg = (a, b, col) => { ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); pts.slice(a, b + 1).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
    seg(0, 3, '#e89a92'); seg(3, 6, '#93bde9');
    coil(ctx, x0, y0 + 45, h - 90, COLD, COLDL); coil(ctx, x1, y0 + 45, h - 90, HOT, HOTL);
    // refrigerant dots
    const L = 2 * (w + h), N = 26, lens = []; for (let i = 0; i < 6; i++) lens.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]));
    for (let i = 0; i < N; i++) { let s = (t * 55 + i * L / N) % L; const hot = s < w + h; let j = 0; while (j < 5 && s > lens[j]) { s -= lens[j]; j++; }
      const f = Math.min(1, s / lens[j]), px = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, py = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f; dot(ctx, px, py, hot ? HOT : COLD, 5); }
    // compressor
    ctx.fillStyle = METAL; U.rr(ctx, cx - 36, y1 - 28, 72, 56, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, y1, 14, t * 6, t * 6 + 4.5); ctx.stroke();
    // expansion valve: a bow-tie in the pipe
    ctx.fillStyle = '#cfd3dc'; ctx.beginPath(); ctx.moveTo(cx - 16, y0 - 13); ctx.lineTo(cx + 16, y0 + 13); ctx.lineTo(cx + 16, y0 - 13); ctx.lineTo(cx - 16, y0 + 13); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.stroke();
    line(ctx, cx, y0, cx, y0 - 22, DARK, 2); ctx.fillStyle = DARK; ctx.fillRect(cx - 9, y0 - 26, 18, 5);
    // condenser fan blowing out
    fan(ctx, x1 + 50, y0 + h / 2, 22);
    // labels
    txt(ctx, T('expansion valve'), cx, y0 - 34, INK, 15, 'center');
    txt(ctx, T('compressor'), cx, y1 + 48, INK, 15, 'center');
    txt(ctx, T('evaporator'), x0 + 32, y0 + h / 2 - 6, COLD, 15);
    txt(ctx, T('condenser'), x1 - 32, y0 + h / 2 + 22, HOT, 15, 'right');
    txt(ctx, T('high pressure'), x1 - 14, y0 + 30, HOT, 13, 'right');
    txt(ctx, T('low pressure'), x0 + 14, y0 + 30, COLD, 13);
    if (o.heat) { [-40, 0, 40].forEach(d => wave(ctx, x1 + 82, y0 + h / 2 + d, x1 + 82 + o.heat, y0 + h / 2 + d, HEAT, 3)); }
  };
  // the server hall beside the evaporator
  const hall = (ctx, x, y, n = 2) => { for (let k = 0; k < n; k++) rack(ctx, x + k * 38, y, 32, 140, k); };

  /* ---- the water-to-water heat exchanger ----
     (x, y): left end of the hot pipe; w: length. dirC = −1: cold water flows right→left (counterflow); +1: parallel. */
  const exch = (ctx, x, y, w, dirC) => { const t = now();
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, x - 10, y - 26, w + 20, 98, 14); ctx.fill(); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = HOTL; ctx.fillRect(x - 30, y - 14, w + 60, 28); ctx.strokeStyle = HOT; ctx.lineWidth = 2; ctx.strokeRect(x - 30, y - 14, w + 60, 28);
    ctx.fillStyle = COLDL; ctx.fillRect(x - 30, y + 30, w + 60, 28); ctx.strokeStyle = COLD; ctx.strokeRect(x - 30, y + 30, w + 60, 28);
    for (let i = 0; i < 14; i++) { const u = ((t * 0.25 + i / 14) % 1); dot(ctx, x - 20 + u * (w + 40), y, HOT, 5); const uc = dirC < 0 ? 1 - u : u; dot(ctx, x - 20 + uc * (w + 40), y + 44, COLD, 5); }
    arrow(ctx, x + w * 0.5 - 30, y - 34, x + w * 0.5 + 30, y - 34, HOT, 3);
    if (dirC < 0) arrow(ctx, x + w * 0.5 + 30, y + 80, x + w * 0.5 - 30, y + 80, COLD, 3); else arrow(ctx, x + w * 0.5 - 30, y + 80, x + w * 0.5 + 30, y + 80, COLD, 3); };
  // temperature-profile graph: box (x, y, w, h), temperatures tLo…tHi; curves are arrays of [u (0…1), T]
  const graph = (ctx, x, y, w, h, tLo, tHi, curves) => { line(ctx, x, y + h, x + w, y + h, SOFT, 2); line(ctx, x, y + h, x, y, SOFT, 2);
    txt(ctx, T('temperature'), x + 8, y + 4, SOFT, 13); txt(ctx, T('along the exchanger') + ' →', x + w, y + h + 20, SOFT, 13, 'right');
    const Y = v => y + h - (v - tLo) / (tHi - tLo) * h;
    curves.forEach(([pts, col]) => { ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([u, v], i) => { const px = x + u * w, py = Y(Math.max(tLo, Math.min(tHi, v))); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); });
    return Y; };
  const data = (ctx, list, x, y, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 17));

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the loop with its four parts named; no heat arrows (that is the question)
  const r1 = ctx => { hall(ctx, 18, 230); txt(ctx, T('server hall'), 52, 210, SOFT, 14, 'center'); loop(ctx, 140, 170, 240, 250); txt(ctx, T('outside'), 430, 240, SOFT, 14, 'center'); };
  // R2: cooling water runs under the racks and warms from 18 °C to 23 °C; the heat arrows grow with the slider
  const r2 = (ctx, v) => { const t = now(); ctx.fillStyle = '#f1f3f8'; U.rr(ctx, 30, 140, 520, 270, 14); ctx.fill(); txt(ctx, T('server hall'), 46, 166, SOFT, 15);
    [80, 220, 360].forEach((x, k) => { rack(ctx, x, 190, 110, 170, k); rack(ctx, x + 2, 190, 52, 170, k + 3); });
    ctx.fillStyle = COLDL; ctx.fillRect(20, 428, 640, 26); ctx.strokeStyle = COLD; ctx.lineWidth = 2; ctx.strokeRect(20, 428, 640, 26);
    for (let i = 0; i < 22; i++) { const u = (t * 0.12 + i / 22) % 1, c = u < 0.12 ? COLD : u > 0.82 ? HEAT : '#6d8fb8'; dot(ctx, 28 + u * 624, 441, c, 5); }
    arrow(ctx, 560, 476, 640, 476, COLD, 3); txt(ctx, '2 kg/s', 548, 482, COLD, 16, 'right');
    txt(ctx, '18 °C', 40, 420, COLD, 16); txt(ctx, '23 °C', 600, 420, HEAT, 16, 'center');
    const lw = 1.5 + v / 22, n = v <= 0 ? 0 : v < 35 ? 1 : v < 70 ? 2 : 3;
    [135, 275, 415].forEach(x => { for (let k = 0; k < n; k++) wave(ctx, x - 25 + k * 25, 366, x - 25 + k * 25, 424, HEAT, lw); });
    // a bar for the heat carried, following the slider
    const bh = Math.max(0, Math.min(100, v)) * 2; line(ctx, 730, 450, 870, 450, SOFT, 2); ctx.fillStyle = HEAT; ctx.fillRect(770, 450 - bh, 60, bh); txt(ctx, T('heat removed'), 800, 476, SOFT, 14, 'center');
    txt(ctx, 'c = 4200 J/kg°C', 590, 230, VIO, 16); };
  // R3: counterflow exchanger: hot side 35 → 30 °C, cold side enters at 15 °C and leaves at 15 + slider
  const r3 = (ctx, v) => { exch(ctx, 90, 180, 500, -1);
    txt(ctx, T('hot side'), 40, 150, HOT, 15); txt(ctx, T('cold side'), 40, 268, COLD, 15);
    txt(ctx, '35 °C', 52, 186, HOT, 14, 'right'); txt(ctx, '30 °C', 628, 186, HOT, 14);
    txt(ctx, '15 °C', 628, 230, COLD, 14); txt(ctx, fmt(15 + v) + ' °C', 52, 230, COLD, 14, 'right');
    const Y = graph(ctx, 90, 300, 500, 170, 10, 45, [[[[0, 35], [1, 30]], HOT], [[[1, 15], [0, 15 + v]], COLD]]);
    txt(ctx, '15', 82, Y(15) + 5, SOFT, 12, 'right'); txt(ctx, '35', 82, Y(35) + 5, SOFT, 12, 'right');
    data(ctx, [T('hot side gives') + ' 42 kW', T('cold flow') + ' 1 kg/s', 'c = 4200 J/kg°C'], 660, 260); };
  // R4: the same exchanger, toggling every 4 s between counterflow and parallel flow, with its profiles
  const r4 = ctx => { const mode = Math.floor(now() / 4) % 2;
    [[T('counterflow'), 30], [T('parallel flow'), 250]].forEach(([s, x], i) => { const on = mode === i; ctx.fillStyle = on ? VIO : '#fff'; U.rr(ctx, x, 120, 200, 34, 17); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, s, x + 100, 143, on ? '#fff' : VIO, 15, 'center'); });
    exch(ctx, 70, 210, 380, mode ? 1 : -1);
    const ex = (a, b, k) => Array.from({ length:21 }, (_, i) => { const u = i / 20; return [u, a + (b - a) * (1 - Math.exp(-k * u)) / (1 - Math.exp(-k))]; });
    const curves = mode ? [[ex(60, 42, 2.2), HOT], [ex(20, 38, 2.2), COLD]] : [[[[0, 60], [1, 30]], HOT], [[[0, 50], [1, 20]], COLD]];
    graph(ctx, 70, 320, 380, 150, 10, 70, curves);
    txt(ctx, T('hot side'), 460, 330, HOT, 13, 'right'); txt(ctx, T('cold side'), 460, 462, COLD, 13, 'right'); };
  // R5: the loop with its energy flows; bars: electricity (8 kW) and heat moved (COP × 8 kW, stacked in 8 kW blocks)
  const r5 = (ctx, v) => { hall(ctx, 14, 210); loop(ctx, 170, 170, 230, 230, { heat:56 });
    [-30, 10, 50].forEach(d => wave(ctx, 90, 285 + d, 142, 285 + d, COLD, 3)); txt(ctx, '36 kW', 116, 228, COLD, 15, 'center');
    txt(ctx, '44 kW', 512, 220, HEAT, 15);
    arrow(ctx, 160, 470, 238, 412, ELEC, 4); txt(ctx, '⚡ 8 kW', 150, 492, ELEC, 15, 'center');
    const B = 480, u = 34; line(ctx, 610, B, 900, B, SOFT, 2);
    ctx.fillStyle = ELEC; ctx.fillRect(640, B - u, 70, u); txt(ctx, T('electricity'), 675, B + 22, SOFT, 13, 'center');
    const q = Math.max(0, Math.min(8, v)); for (let k = 0; k < Math.ceil(q); k++) { const hh = Math.min(1, q - k) * u; ctx.fillStyle = k % 2 ? '#5b9be6' : COLD; ctx.fillRect(790, B - k * u - hh, 70, hh); }
    txt(ctx, T('heat moved'), 825, B + 22, SOFT, 13, 'center'); };
  // R6: a server room needing 70 kW; one block per ton of cooling, set by the slider
  const r6 = (ctx, v) => { ctx.fillStyle = '#f1f3f8'; U.rr(ctx, 30, 150, 300, 260, 14); ctx.fill(); txt(ctx, T('server room'), 46, 176, SOFT, 15);
    [60, 150, 240].forEach((x, k) => rack(ctx, x, 230, 60, 160, k)); [90, 180, 270].forEach(x => wave(ctx, x, 225, x, 188, HEAT, 3));
    txt(ctx, '70 kW', 180, 440, HEAT, 18, 'center'); txt(ctx, '1 ton ≈ 3.5 kW', 180, 476, VIO, 17, 'center');
    txt(ctx, T('each block = 1 ton of cooling'), 370, 220, SOFT, 14);
    const n = Math.max(0, Math.min(40, Math.round(v))); for (let i = 0; i < n; i++) { const c = i % 10, r = Math.floor(i / 10), x = 370 + c * 54, y = 236 + r * 58;
      ctx.fillStyle = COLDL; U.rr(ctx, x, y, 44, 44, 8); ctx.fill(); ctx.strokeStyle = COLD; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, '❄', x + 22, y + 30, COLD, 20, 'center'); } };

  /* ================= H70 · Cooling Plant ================= */
  G('w-dc')('H70', 'hscool', '❄️', 'Cooling Plant', 'Heat Pumps and Heat Exchangers: Q = m c ΔT, COP = Q/W',
    'A chiller is a heat pump. The <b>compressor</b> squeezes refrigerant vapour so it gets hot, the <b>condenser</b> dumps that heat outside, the <b>expansion valve</b> drops the pressure so the refrigerant turns very cold, and in the <b>evaporator</b> it boils and soaks up heat from the room. Water carries heat away at <b>Q = m c ΔT</b> every second (c = 4200 J/kg°C). In a heat exchanger the heat lost by the hot side equals the heat gained by the cold side, and <b>counterflow</b> passes the most heat. The <b>COP = Q/W</b> tells how many joules of heat a chiller moves for each joule of electricity, and cooling is also sold in <b>tons</b> (1 ton ≈ 3.5 kW).',
    'Q = m c ΔT (per second: kg/s × J/kg°C × °C = W)      heat lost by hot side = heat gained by cold side      COP = Q/W      1 ton of refrigeration ≈ 3.5 kW',
    'Heat per second = flow (kg/s) × 4200 × temperature change. In an exchanger the heat the hot side loses is the heat the cold side gains. COP = heat moved ÷ electricity used.',
    'Hold your hand near the back of a fridge or beside the outdoor unit of an air conditioner: warm air comes out. That is the heat taken from inside, plus the work done by the compressor.',
    [ chp('Round the loop', 'A chiller pumps refrigerant round a loop: compressor → condenser → expansion valve → evaporator → back. Where does the refrigerant <b>take in</b> heat?', ['The condenser (outdoor coil)', 'The evaporator (indoor coil)', 'The compressor', 'The expansion valve'], 2,
        'In the evaporator the cold, low-pressure refrigerant boils and absorbs heat from the room air or the server water. It gives that heat out later, in the condenser.', r1),
      pic('Cooling water', 'Cooling water flows under the server racks at <b>2 kg/s</b> and warms by <b>5 °C</b>. How much heat does it carry away each second? (c = 4200 J/kg°C)', 42, [0, 100, 1, 'heat removed (kW)'],
        'Q = m c ΔT = 2 × 4200 × 5 = 42 000 W = 42 kW. Every second the water takes 42 kJ of server heat to the plant room.', r2),
      pic('Heat exchanger', 'In the plant room the hall\'s warm water passes next to colder water in a heat exchanger. The hot side gives up <b>42 kW</b>. The cold water flows at <b>1 kg/s</b>. By how much does its temperature rise? (c = 4200 J/kg°C)', 10, [0, 30, 0.5, 'temperature rise (°C)'],
        'Heat lost by the hot side = heat gained by the cold side, so ΔT = 42 000 ÷ (1 × 4200) = 10 °C. Half the flow of the hot side means twice its temperature change.', r3),
      chp('Which way to flow?', 'A heat exchanger can run its two waters in <b>opposite</b> directions (counterflow) or the <b>same</b> direction (parallel flow). Why do engineers prefer counterflow?', ['It is cheaper to build', 'The water flows faster', 'More heat: cold can exit above hot exit', 'It needs no pump'], 3,
        'In counterflow the cold water leaves beside the hot inlet, so it can warm above the hot outlet and a temperature gap stays along the whole length. In parallel flow both outlets can only creep towards the same middle temperature, so less heat passes.', r4),
      pic('How good is the chiller?', 'A chiller takes <b>36 kW</b> of heat out of the server hall while its compressor uses <b>8 kW</b> of electrical power. Set its coefficient of performance, <b>COP = Q/W</b>.', 4.5, [0, 8, 0.1, 'COP (heat ÷ work)'],
        'COP = 36 ÷ 8 = 4.5: each kilowatt of electricity moves 4.5 kW of heat. The condenser dumps 36 + 8 = 44 kW outside, but only the 36 kW taken from the hall counts as Q.', r5),
      pic('Size it in tons', 'Cooling is often sold in <b>tons of refrigeration</b>: <b>1 ton ≈ 3.5 kW</b> (the cooling of melting a ton of ice in a day). A server room needs <b>70 kW</b> of cooling. How many tons is that?', 20, [0, 40, 1, 'cooling (tons)'],
        '70 ÷ 3.5 = 20 tons. A typical home air conditioner is about 2 to 3 tons.', r6) ]);
})();
