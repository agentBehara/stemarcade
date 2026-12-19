/* ================= HIGH SCHOOL · Real world · Career Case File: City Hall (syllabus topic H158) =================
   The student is the new city manager of the fictional city of Larkhaven. Money is in neutral "units". No parties,
   no elections, no real cities. Original drawings only: a budget pie, coin stacks, a skyline, a permit-office queue
   that runs on a demo clock (one turn of the clock = one demo hour), counter windows, a school of classrooms,
   a bus route and a park, and a city hall that shares its data.
   Numbers used:
     R1 0.40 × 50 = 20 million          R2 50 000 000 ÷ 250 000 = 200 per resident
     R3 30 × 1.03 = 30.9 million         R4 Little's law L = λW = 30 × 0.5 = 15 people
     R5 3 counters × 10 = 30 = arrivals (the line never shrinks) → 4 counters (40 > 30)
     R6 1200 × 1.05 = 1260 children ÷ 30 = 42 classes
     R7 bus 3 ÷ 2 = 1.5, park 1.2 ÷ 1 = 1.2 → bus route        R8 open data lets residents check decisions
   Motion never depends on whether the student's value is right: the queue in R4 does not advance (so it cannot time
   the wait), and the waiting crowd in R5 keeps the same size for every number of counters.
   Placed in Real World → Government & Elections. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Government & Elections · City Hall';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#3d3656', EDGE = '#cfc9e2', BLU = '#4a7fd0', ORA = '#e08a2c', TEAL = '#2f9e8f', GRN = '#5aa864', GOLD = '#e9b949';
  const TONES = ['#e9a46b', '#7fb3e0', '#9bd08a', '#d99ad6', '#f0cf6a', '#8fd3c8', '#c7a3e8', '#f2a3a3'];
  const DEMO_H = 60;   // one demo hour = one turn of the wall clock = 60 s
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const PH = Array.from({ length:240 }, (_, i) => mod(i * 2.39 + (i % 7) * 0.91, TAU));   // fixed phases for gentle bobbing
  const bob = (i, a = 1.6) => a * Math.sin(now() * 1.3 + PH[i % PH.length]);
  const fade = (k, a = 0.12, b = 0.85) => k < a ? k / a : k > b ? (1 - k) / (1 - b) : 1;

  // one resident token: a round head and rounded shoulders (no faces)
  const person = (ctx, x, y, s, col, alpha = 1) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y - s * 0.16, s * 0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, s * 0.3, s * 0.24, 0, Math.PI, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(61,54,86,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y - s * 0.16, s * 0.2, 0, TAU); ctx.stroke(); ctx.restore(); };
  const card = (ctx, x, y, w, h, fill = '#fbfaff') => { ctx.fillStyle = 'rgba(60,50,90,.10)'; U.rr(ctx, x + 3, y + 4, w, h, 12); ctx.fill();
    ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  const coin = (ctx, x, y, rx = 22, glow = 0) => { ctx.fillStyle = '#c99a2e'; ctx.beginPath(); ctx.ellipse(x, y + 3, rx, rx * 0.36, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.36, 0, 0, TAU); ctx.fill();
    if (glow > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (0.45 * glow).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.36, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#a77d1f'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.36, 0, 0, TAU); ctx.stroke(); };
  // the city hall: steps, columns, a triangular roof and a small flag-less dome
  const hall = (ctx, cx, base, s = 1) => { const w = 150 * s, h = 90 * s;
    ctx.fillStyle = '#e6e1f3'; ctx.fillRect(cx - w / 2 - 8 * s, base - 10 * s, w + 16 * s, 10 * s);
    ctx.fillStyle = '#f4f1fb'; ctx.fillRect(cx - w / 2, base - 10 * s - h, w, h); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(cx - w / 2, base - 10 * s - h, w, h);
    for (let i = 0; i < 5; i++) { const x = cx - w / 2 + 14 * s + i * (w - 28 * s) / 4; ctx.fillStyle = '#d9d3ec'; ctx.fillRect(x - 6 * s, base - 10 * s - h + 8 * s, 12 * s, h - 8 * s); }
    ctx.fillStyle = '#cfc6e8'; ctx.beginPath(); ctx.moveTo(cx - w / 2 - 12 * s, base - 10 * s - h); ctx.lineTo(cx, base - 10 * s - h - 40 * s); ctx.lineTo(cx + w / 2 + 12 * s, base - 10 * s - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b9b0d8'; ctx.beginPath(); ctx.arc(cx, base - 10 * s - h - 40 * s, 18 * s, Math.PI, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8f88a8'; U.rr(ctx, cx - 14 * s, base - 10 * s - 40 * s, 28 * s, 40 * s, 6 * s); ctx.fill(); };
  // a house with a door and a window
  const house = (ctx, x, base, w, col) => { ctx.fillStyle = col; ctx.fillRect(x, base - w * 0.7, w, w * 0.7); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, base - w * 0.7, w, w * 0.7);
    ctx.fillStyle = '#b06a4a'; ctx.beginPath(); ctx.moveTo(x - 6, base - w * 0.7); ctx.lineTo(x + w / 2, base - w * 1.12); ctx.lineTo(x + w + 6, base - w * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7a5a8a'; ctx.fillRect(x + w * 0.4, base - w * 0.36, w * 0.2, w * 0.36); ctx.fillStyle = '#fff6c9'; ctx.fillRect(x + w * 0.12, base - w * 0.56, w * 0.2, w * 0.18); };
  // the demo wall clock: one turn of the hand = one demo hour; the hand points up at time 0
  const clock = (ctx, cx, cy, R) => { const a = -Math.PI / 2 + TAU * mod(now(), DEMO_H) / DEMO_H;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 12; i++) { const b = i * TAU / 12; line(ctx, cx + Math.cos(b) * R * 0.78, cy + Math.sin(b) * R * 0.78, cx + Math.cos(b) * R * 0.92, cy + Math.sin(b) * R * 0.92, DARK, i % 3 ? 1.5 : 3); }
    line(ctx, cx, cy, cx + Math.cos(a) * R * 0.72, cy + Math.sin(a) * R * 0.72, BLU, 3.5); dot(ctx, cx, cy, DARK, 4); };
  // a 0–max strip filled to the slider value (the student's own value; no marks at any particular number)
  const strip = (ctx, x, y, w, v, max, col, label, step) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 34, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / max, 0, 1); if (f > 0) { ctx.save(); U.rr(ctx, x, y, w, 34, 8); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x, y, w * f, 34);
      const sx = x + mod(now() * 40, w * f + 60) - 30; const gr = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr; ctx.fillRect(x, y, w * f, 34); ctx.restore(); }
    for (let q = 0; q <= max + 1e-9; q += step) { const px = x + w * q / max; line(ctx, px, y + 34, px, y + 42, DARK, 2); txt(ctx, String(Math.round(q)), px, y + 60, SOFT, 13, 'center'); }
    if (label) word(ctx, label, x, y - 12, SOFT, 15, w); };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? '#3a6fd8' : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures (choice rounds keep to x < 500; the value badge sits at x 700–920, y 90–186) ---- */
  // R1: the budget pie (given shares) with a slow light sweep; coin stacks of the student's value on the right
  const SLICES = [[40, BLU, 'schools'], [25, ORA, 'roads and buses'], [20, TEAL, 'public safety'], [15, GRN, 'parks']];
  const r1 = (ctx, v) => { const cx = 210, cy = 318, R = 148, t = now(); let a0 = -Math.PI / 2;
    ctx.fillStyle = 'rgba(60,50,90,.10)'; ctx.beginPath(); ctx.arc(cx + 4, cy + 5, R, 0, TAU); ctx.fill();
    SLICES.forEach(([p, col]) => { const a1 = a0 + TAU * p / 100; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); const am = (a0 + a1) / 2; txt(ctx, p + ' %', cx + Math.cos(am) * R * 0.62, cy + Math.sin(am) * R * 0.62 + 7, '#fff', 20, 'center'); a0 = a1; });
    // a soft light wedge going round the pie every 8 s (the same for every slice)
    const s0 = -Math.PI / 2 + TAU * mod(t, 8) / 8; ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, s0, s0 + 0.35); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    SLICES.forEach(([, col, name], i) => { const y = 230 + i * 40; ctx.fillStyle = col; U.rr(ctx, 390, y - 15, 20, 20, 4); ctx.fill(); word(ctx, T(name), 418, y + 1, DARK, 15, 140); });
    // coin stacks: one coin = 1 million units, up to 5 stacks of 10
    const n = clamp(v, 0, 50), whole = Math.floor(n + 1e-9), part = n - whole;
    for (let i = 0; i < Math.ceil(n - 1e-9); i++) { const c = Math.floor(i / 10), k = i % 10, x = 612 + c * 66, y = 462 - k * 13;
      const glow = Math.max(0, Math.cos(t * 1.6 - i * 0.35)) ** 6; ctx.save(); if (i >= whole) ctx.globalAlpha = part; coin(ctx, x, y, 24, glow); ctx.restore(); }
    line(ctx, 572, 476, 920, 476, DARK, 2.5);
    coin(ctx, 590, 503, 12); word(ctx, T('1 coin = 1 million units'), 610, 509, SOFT, 15, 300); };
  // R2: a skyline with windows glowing softly and residents walking; a 0–500 strip of the student's value
  const TOWERS = [[50, 150], [118, 230], [196, 120], [262, 270], [340, 180], [418, 210]];
  const r2 = (ctx, v) => { const base = 452, t = now();
    TOWERS.forEach(([x, h], b) => { const w = 62; ctx.fillStyle = b % 2 ? '#d9d3ec' : '#cbd7ee'; ctx.fillRect(x, base - h, w, h); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, base - h, w, h);
      for (let r = 0; r < Math.floor((h - 16) / 26); r++) for (let c = 0; c < 3; c++) { const k = b * 40 + r * 3 + c, a = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.5 + PH[k % 240]));
        ctx.fillStyle = 'rgba(240,207,106,' + a.toFixed(3) + ')'; ctx.fillRect(x + 8 + c * 18, base - h + 12 + r * 26, 11, 14); } });
    line(ctx, 30, base, 500, base, DARK, 3); ctx.fillStyle = '#e6e1f3'; ctx.fillRect(30, base + 2, 470, 40);
    for (let i = 0; i < 9; i++) { const x = 30 + mod(i * 54 + t * 22 * (i % 2 ? 1 : -1), 470); person(ctx, x, base + 22 + bob(i, 1.2), 28, TONES[i % 8]); }
    strip(ctx, 540, 320, 370, v, 500, TEAL, T('units per resident'), 100); };
  // R3: houses send coins along a road to the city hall; bars for last year (given) and this year (the student's value)
  const HOUSES = [[44, '#f4d9c6'], [134, '#d6e6f5'], [224, '#e3f0d8']];
  const r3 = (ctx, v) => { const base = 452, t = now();
    HOUSES.forEach(([x, col]) => house(ctx, x, base, 62, col)); hall(ctx, 420, base, 0.8); line(ctx, 30, base, 520, base, DARK, 3);
    for (let i = 0; i < 6; i++) { const k = mod(t / 4 + i / 6, 1), hx = 75 + (i % 3) * 90, x = hx + (420 - hx) * k, y = base + 18 - Math.sin(k * Math.PI) * 30; ctx.save(); ctx.globalAlpha = fade(k); coin(ctx, x, y, 10); ctx.restore(); }
    // bar chart 0–40 (million units)
    const x0 = 580, x1 = 910, b0 = 452, sc = 5; ctx.fillStyle = '#fbfaff'; ctx.fillRect(x0, b0 - 210, x1 - x0, 210);
    for (let g = 0; g <= 40; g += 10) { const y = b0 - g * sc; line(ctx, x0, y, x1, y, g ? '#e4e0f0' : DARK, g ? 1.5 : 2.5); txt(ctx, String(g), x0 - 8, y + 5, SOFT, 12, 'right'); }
    [[30, '#a9bfe6', T('last year')], [clamp(v, 0, 40), BLU, T('this year')]].forEach(([val, col, name], i) => { const cx = 670 + i * 150, h = val * sc;
      ctx.fillStyle = col; U.rr(ctx, cx - 40, b0 - h, 80, Math.max(h, 0.01), 6); ctx.fill();
      if (h > 4) { ctx.save(); U.rr(ctx, cx - 40, b0 - h, 80, h, 6); ctx.clip(); const sy = b0 - mod(t * 30 + i * 60, h + 40) + 20; const gr = ctx.createLinearGradient(0, sy - 18, 0, sy + 18); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(cx - 40, b0 - h, 80, h); ctx.restore(); }
      word(ctx, name, cx, b0 + 24, DARK, 15, 140, 'center'); }); };
  // queue slots along a roped zig-zag line: 4 rows of 15, the front (slot 0) next to the counter
  const slot = k => { const r = Math.floor(k / 15), c = k % 15, x = r % 2 ? 150 + c * 44 : 766 - c * 44; return [x, 282 + r * 50]; };
  const office = ctx => { ctx.fillStyle = '#f6f3fc'; ctx.fillRect(30, 204, 900, 290); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.strokeRect(30, 204, 900, 290);
    ctx.fillStyle = '#8f88a8'; U.rr(ctx, 40, 394, 58, 96, 6); ctx.fill(); ctx.fillStyle = '#b9b0d8'; ctx.fillRect(48, 402, 42, 88); dot(ctx, 82, 446, DARK, 3); };
  // R4: the permit office: the student's number of people stand in the roped line; arrivals and departures at 30 per demo hour
  const r4 = (ctx, v) => { const t = now(), P = DEMO_H / 30; office(ctx); clock(ctx, 600, 150, 34);
    for (let r = 0; r < 4; r++) { const y = 282 + r * 50 + 22; line(ctx, 130, y, 790, y, '#c9bdf2', 2); dot(ctx, 130, y, DARK, 4); dot(ctx, 790, y, DARK, 4); }
    person(ctx, 886, 262 + bob(99, 1), 34, '#8f88a8'); ctx.fillStyle = '#d9d3ec'; U.rr(ctx, 850, 280, 66, 190, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(858, 292, 50, 8);
    const n = Math.round(clamp(v, 0, 60)); for (let i = 0; i < n; i++) { const [x, y] = slot(i); person(ctx, x, y + bob(i, 1.4), 34, TONES[i % 8]); }
    // one arrival walks from the door to the end of the line, one served person leaves the counter, each every P seconds
    const k = mod(t, P) / P, [ex, ey] = slot(Math.min(n, 59)); person(ctx, 69 + (ex - 69) * k, 462 + (ey - 462) * k, 34, TONES[5], fade(k, 0.12, 0.8));
    person(ctx, 818, 282 + 190 * k, 34, TONES[2], fade(k, 0.1, 0.75)); };
  // R5: counter windows (the student's number open) above a waiting crowd whose size never changes
  const CROWD = Array.from({ length:12 }, (_, i) => [290 + (i % 6) * 56 + (Math.floor(i / 6) % 2) * 28, 402 + Math.floor(i / 6) * 46]);
  const r5 = (ctx, v) => { const t = now(), P = DEMO_H / 30, S = DEMO_H / 10; office(ctx); clock(ctx, 600, 150, 34);
    const open = Math.round(clamp(v, 0, 8));
    for (let i = 0; i < 8; i++) { const x = 62 + i * 108, on = i < open;
      ctx.fillStyle = on ? '#fff6c9' : '#e6e1f3'; U.rr(ctx, x, 222, 90, 80, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
      if (on) person(ctx, x + 45, 262 + bob(i, 1), 34, '#8f88a8'); else for (let s = 0; s < 6; s++) line(ctx, x + 6, 232 + s * 12, x + 84, 232 + s * 12, '#b8b0d2', 2);
      ctx.fillStyle = '#cfc6e8'; ctx.fillRect(x - 4, 300, 98, 12);
      // each open counter calls one person from the crowd every S seconds (10 per demo hour), each on its own phase
      if (on) { const k = mod(t / S + i * 0.37, 1); person(ctx, x + 45 + 30 * (1 - k), 318 + 62 * (1 - k), 30, TONES[(i + 3) % 8], fade(k, 0.15, 0.8)); } }
    CROWD.forEach(([x, y], i) => person(ctx, x, y + bob(i, 1.6), 34, TONES[i % 8]));
    const k = mod(t, P) / P; person(ctx, 69 + (260 - 69) * k, 462 - 40 * k, 34, TONES[6], fade(k, 0.12, 0.8)); };
  // R6: a school of classroom slots (the student's number filled) and children walking along the path
  const r6 = (ctx, v) => { const t = now(), n = Math.round(clamp(v, 0, 60));
    ctx.fillStyle = '#e8b27a'; ctx.beginPath(); ctx.moveTo(44, 228); ctx.lineTo(350, 196); ctx.lineTo(656, 228); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f6f3fc'; ctx.fillRect(56, 228, 588, 252); ctx.strokeRect(56, 228, 588, 252);
    for (let i = 0; i < 60; i++) { const c = i % 10, r = Math.floor(i / 10), x = 66 + c * 57.6, y = 236 + r * 40;
      if (i < n) { ctx.fillStyle = '#fff'; ctx.fillRect(x, y, 50, 34); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, 50, 34); ctx.fillStyle = '#4d6a5a'; ctx.fillRect(x + 8, y + 5, 34, 9);
        for (let d = 0; d < 3; d++) dot(ctx, x + 12 + d * 13, y + 25, TONES[(i + d) % 8], 3.5); }
      else { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, 50, 34); ctx.setLineDash([]); } }
    line(ctx, 30, 494, 930, 494, '#d9d3ec', 14);
    for (let i = 0; i < 12; i++) { const x = mod(i * 78 + t * 26, 900) + 30; person(ctx, x, 488 + bob(i, 1), 22, TONES[i % 8]); }
    // legend: one class = 30 children (given in the mission)
    card(ctx, 680, 268, 240, 120); ctx.fillStyle = '#fff'; ctx.fillRect(700, 290, 50, 34); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(700, 290, 50, 34); ctx.fillStyle = '#4d6a5a'; ctx.fillRect(708, 295, 34, 9);
    for (let d = 0; d < 3; d++) dot(ctx, 712 + d * 13, 315, TONES[d], 3.5);
    word(ctx, T('1 class = 30 children'), 700, 360, DARK, 16, 200); };
  // R7: the bus route (a bus driving past its stops) and the park (trees swaying, ripples on a pond)
  const ROUTE = [[60, 250], [170, 200], [290, 240], [440, 180]];
  const along = k => { const seg = ROUTE.length - 1, s = clamp(k, 0, 1) * seg, i = Math.min(seg - 1, Math.floor(s)), f = s - i; const [a, b] = ROUTE[i], [c, d] = ROUTE[i + 1]; return [a + (c - a) * f, b + (d - b) * f, Math.atan2(d - b, c - a)]; };
  const r7 = ctx => { const t = now(); card(ctx, 30, 120, 470, 178); card(ctx, 30, 312, 470, 178);
    word(ctx, T('bus route'), 50, 148, DARK, 17, 300); word(ctx, T('new park'), 50, 340, DARK, 17, 300);
    ctx.strokeStyle = '#8f88a8'; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
    ROUTE.forEach(([x, y]) => { line(ctx, x, y - 12, x, y - 38, DARK, 2.5); ctx.fillStyle = BLU; U.rr(ctx, x - 9, y - 48, 18, 14, 3); ctx.fill(); });
    const [bx, by, ang] = along(mod(t / 9, 1)); ctx.save(); ctx.translate(bx, by); ctx.rotate(ang); ctx.fillStyle = GOLD; U.rr(ctx, -26, -13, 52, 26, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#cfe4f7'; for (let w = 0; w < 4; w++) ctx.fillRect(-20 + w * 11, -8, 8, 7); ctx.restore();
    ctx.fillStyle = '#e3f0d8'; U.rr(ctx, 46, 356, 438, 120, 10); ctx.fill();
    ctx.fillStyle = '#9fd0ee'; ctx.beginPath(); ctx.ellipse(350, 420, 70, 30, 0, 0, TAU); ctx.fill();
    for (let j = 0; j < 2; j++) { const k = mod(t / 3 + j / 2, 1); ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - k)).toFixed(3) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(350, 420, 8 + 50 * k, 4 + 20 * k, 0, 0, TAU); ctx.stroke(); }
    [[90, 440], [150, 410], [210, 450], [440, 440]].forEach(([x, y], i) => { const sw = 0.05 * Math.sin(t * 1.1 + i); ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-4, -4, 8, 24); ctx.rotate(sw);
      ctx.fillStyle = i % 2 ? '#5aa864' : '#6fbf73'; ctx.beginPath(); ctx.arc(0, -18, 22, 0, TAU); ctx.fill(); ctx.restore(); });
    person(ctx, 270, 455 + bob(1, 1.2), 26, TONES[3]); person(ctx, 296, 458 + bob(2, 1.2), 22, TONES[0]); };
  // R8: the city hall's data board, with data dots flowing out to the homes of residents
  const HOMES = [[60, '#f4d9c6'], [170, '#d6e6f5'], [300, '#e3f0d8'], [410, '#f6e3f2']];
  const r8 = ctx => { const t = now(); hall(ctx, 330, 300, 0.8);
    card(ctx, 40, 130, 190, 150); word(ctx, T('open data'), 60, 158, DARK, 16, 150);
    let a0 = -Math.PI / 2; SLICES.forEach(([p, col]) => { const a1 = a0 + TAU * p / 100; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(95, 222); ctx.arc(95, 222, 40, a0, a1); ctx.closePath(); ctx.fill(); a0 = a1; });
    [36, 50, 24, 42].forEach((h, i) => { ctx.fillStyle = [BLU, ORA, TEAL, GRN][i]; ctx.fillRect(150 + i * 16, 262 - h, 11, h); }); line(ctx, 146, 262, 216, 262, DARK, 2);
    line(ctx, 30, 470, 500, 470, DARK, 3);
    HOMES.forEach(([x, col], i) => { house(ctx, x, 470, 54, col);
      for (let j = 0; j < 3; j++) { const k = mod(t / 3.5 + j / 3 + i * 0.13, 1), sx = 330, sy = 300, tx = x + 27, ty = 396, mx = (sx + tx) / 2, my = 330;
        const px = (1 - k) * (1 - k) * sx + 2 * (1 - k) * k * mx + k * k * tx, py = (1 - k) * (1 - k) * sy + 2 * (1 - k) * k * my + k * k * ty;
        ctx.save(); ctx.globalAlpha = fade(k, 0.1, 0.85); dot(ctx, px, py, BLU, 5); ctx.restore(); } });
    for (let i = 0; i < 4; i++) person(ctx, 120 + i * 112, 486 + bob(i, 1.2), 24, TONES[(i * 3) % 8]); };

  /* ================= H158 · City Hall ================= */
  G('w-gov')('H158', 'cscity', '🏙️', 'City Hall', 'Running a City with Maths: Budgets, Queues and Cost–Benefit',
    'A city government turns the taxes people pay into everyday services: schools, buses, parks, safety and the offices where residents get permits. Each year the council approves one <b>budget</b>, and a <b>percentage</b> says what part of it goes to each service: part = total × percentage ÷ 100. Dividing a total by the number of residents gives a <b>per-resident</b> amount, which makes cities of different sizes easy to compare. When revenue grows by a percentage, new amount = old amount × (1 + rate). Waiting lines follow <b>Little\'s law</b>: the average number of people in line L equals the arrival rate λ times the average time each person waits W, so L = λ × W. A service with c counters that each serve μ people per hour keeps up only when c × μ is <b>greater than</b> the arrival rate; if the two are exactly equal, the line never shrinks, and every small burst of arrivals stays in the line for good. Planning ahead means growing today\'s numbers by the expected change and then dividing into whole classrooms, buses or staff, rounding up when there is a remainder. When money is limited, a <b>cost–benefit analysis</b> compares projects by the benefit–cost ratio = benefit ÷ cost: the higher the ratio, the more value each unit spent brings back, although values such as fairness and who is served also matter. Publishing budgets, waiting times and project scores as <b>open data</b> lets residents, journalists and researchers check decisions and suggest better ones. City managers, policy analysts and civil servants use exactly these tools every day.',
    'part = total × percentage ÷ 100      per resident = total ÷ number of residents      new = old × (1 + rate)      Little\'s law: L = λ × W      enough counters: c × μ > λ      classes = children ÷ class size (round up)      benefit–cost ratio = benefit ÷ cost',
    'A percentage of a total is total × percentage ÷ 100, and a rise of r % multiplies by (1 + r ÷ 100). For a line, people waiting = arrivals per hour × hours each person waits, and the counters together must serve more people per hour than arrive. To compare projects, divide each benefit by its cost.',
    'Stand near a line at your school canteen or a shop. Count how many people join it in 10 minutes and time how long a few people wait. Use L = λ × W to predict the average length of the line, then count the line a few times and compare. What would change if one more counter opened?',
    [ pic('Case file: the budget', '<b>Case file:</b> you are the new <b>city manager</b> of the fictional city of Larkhaven. The council has approved a yearly budget of <b>50</b> million units, and <b>40 %</b> of it goes to schools. How many million units do the schools get?', 20, [0, 50, 1, 'Schools budget (million units)'],
        'schools = 40 % of 50 = 0.40 × 50 = 20 million units. The other shares (25 %, 20 % and 15 %) split the remaining 30 million units.', r1),
      pic('Per resident', 'Larkhaven has <b>250 000</b> residents. If the whole budget of <b>50</b> million units is shared equally, how many units is that per resident?', 200, [0, 500, 10, 'Units per resident'],
        'per resident = 50 000 000 ÷ 250 000 = 200 units. Per-resident figures let a small town and a big city compare their spending fairly.', r2),
      pic('Next year\'s taxes', 'Last year the city collected <b>30</b> million units in taxes. This year tax revenue is expected to rise by <b>3 %</b>. How many million units will the city collect?', 30.9, [25, 35, 0.1, 'Tax revenue (million units)'],
        'new = 30 × (1 + 0.03) = 30 × 1.03 = 30.9 million units. The rise itself is 30 × 0.03 = 0.9 million units.', r3),
      pic('The permit-office line', 'At the permit office, <b>30</b> people arrive per hour, and each person spends <b>0.5</b> hour in line on average. Using Little\'s law, how many people are in the line on average?', 15, [0, 60, 1, 'People in line'],
        'Little\'s law: L = λ × W = 30 per hour × 0.5 hour = 15 people. Halving the wait would halve the line to 7.5 people on average.', r4),
      pic('Open enough counters', 'In the busy hour <b>30</b> people arrive per hour, and each open counter serves <b>10</b> people per hour. What is the smallest number of counters that lets the line shrink instead of growing without end?', 4, [1, 8, 1, 'Open counters'],
        '3 counters serve 3 × 10 = 30 people per hour, exactly as many as arrive, so the line never shrinks and every burst of arrivals stays for good. 4 counters serve 4 × 10 = 40 per hour, more than 30, so the line can be worked down.', r5),
      pic('Classrooms for next year', 'This year <b>1200</b> children started school. Next year\'s group is expected to be <b>5 %</b> larger. With <b>30</b> children per class, how many classes will the new group need?', 42, [30, 60, 1, 'Classes needed'],
        'children = 1200 × 1.05 = 1260; classes = 1260 ÷ 30 = 42. It divides exactly; with a remainder you would round up, because nobody can be left without a class.', r6),
      chp('Bus route or park?', 'The city can fund only one new project this year. A new bus route costs <b>2</b> million units and brings benefits worth <b>3</b> million units (time saved, fewer car trips). A new park costs <b>1</b> million units and brings benefits worth <b>1.2</b> million units. Using the benefit–cost ratio, which should the city choose?', ['The park, because it costs less', 'The bus route: more benefit per unit spent', 'The park: its benefit is greater than its cost', 'Neither: benefits are not real money'], 2,
        'bus route: 3 ÷ 2 = 1.5; park: 1.2 ÷ 1 = 1.2. Each unit spent on the bus route brings back more, and its net benefit is 3 − 2 = 1 million units against 1.2 − 1 = 0.2 million units. The park is still worthwhile, and residents who value green space or live far from the route may argue for it, so it could be funded in a later year.', r7),
      chp('The lesson: open data', 'City Hall now publishes its budget, the permit-office waiting times and its project scores online as <b>open data</b> that anyone can download. What is the main reason?', ['So the city no longer needs a budget', 'So residents can check the decisions', 'So staff can stop answering questions', 'So every project gets the same money'], 2,
        'Open data lets residents, journalists and researchers check how money is spent and how services perform, spot mistakes and suggest better plans. It does not replace the budget or the staff; it makes their work easier to trust and to improve.', r8) ]);
})();
