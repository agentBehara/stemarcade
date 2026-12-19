/* ================= Real World · Sports · Baseball: Home Run at Altitude (syllabus topic H174) =================
   Side view of a fictional ballpark: home plate on the left, distance marks along the ground, the outfield fence.
   A dashed path shows a flight with no air, a solid path the real flight with drag; air is drawn as jiggling dots
   that thin out at the high-altitude park. Close-ups show the ball with air streaming past and force arrows.
   Eight rounds: range with no drag, why real hits fall short, the drag force ½ρv²CdA, drag compared with weight,
   air density at altitude, drag at altitude, how much farther a hit carries, and the best launch angle with drag.
   Motion comes from given data only: the no-drag round shows only the launch (no landing), the altitude round
   flies the given sea-level hit, the angle round sweeps the whole range of angles evenly. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Baseball';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word on the canvas (always through T), shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const ball = (ctx, x, y, r = 7, spin = 0) => { circ(ctx, x, y, r, '#fbfbf6', '#9a9a90', 1.2); ctx.strokeStyle = '#d0453a'; ctx.lineWidth = Math.max(1.2, r / 7);
    ctx.beginPath(); ctx.arc(x - r * 1.25 * Math.cos(spin), y - r * 1.25 * Math.sin(spin), r * 0.95, spin - 0.75, spin + 0.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.25 * Math.cos(spin), y + r * 1.25 * Math.sin(spin), r * 0.95, spin + Math.PI - 0.75, spin + Math.PI + 0.75); ctx.stroke(); };
  // the given numbers as pills in the free space above the picture (left of the value badge)
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };

  /* ---- flight paths, computed once: [x, y] in metres at equal time steps ---- */
  const fly = (v, deg, k, target) => { const a = deg * Math.PI / 180, dt = 0.01; let x = 0, y = 0, vx = v * Math.cos(a), vy = v * Math.sin(a); const pts = [[0, 0]];
    while (y >= 0 && pts.length < 2000) { const s = Math.hypot(vx, vy); vx -= k * s * vx * dt; vy -= (10 + k * s * vy) * dt; x += vx * dt; y += vy * dt; pts.push([x, Math.max(0, y)]); }
    const f = target ? target / x : 1; return pts.map(([a, b]) => [a * f, b * f]); };
  const NODRAG = fly(40, 45, 0);            // lands at 160 m
  const REAL = fly(40, 45, 0.003, 120);     // the real hit of round 2 (about 120 m)
  const SEA = fly(40, 35, 0.003, 125);      // the 125 m hit of round 7

  /* ---- the ballpark: ground at GY, home plate at HX, 4 px per metre ---- */
  const HX = 70, GY = 468, PXM = 4, X = m => HX + m * PXM, Y = m => GY - m * PXM, FENCE = 115;
  const AIR = Array.from({ length:170 }, (_, i) => [fr(Math.sin(i * 12.9898) * 43758.5), fr(Math.sin(i * 78.233) * 12345.6), i * 1.7]);
  // air as dots in a box; n = how many of the pool to draw
  const air = (ctx, x, y, w, h, n, col = 'rgba(70,110,170,.45)', r = 2.4) => { const t = now(); for (let i = 0; i < Math.min(n, AIR.length); i++) { const [a, b, p] = AIR[i];
      circ(ctx, x + 4 + (w - 8) * a + 2.2 * Math.sin(t * 1.3 + p), y + 4 + (h - 8) * b + 2.2 * Math.cos(t * 1.1 + p * 1.3), r, col); } };
  const MOUNT = [[20, 330], [120, 250], [190, 300], [290, 222], [380, 292], [470, 238], [560, 300], [650, 226], [760, 296], [860, 246], [940, 300], [940, 360], [20, 360]];
  const park = (ctx, o = {}) => { ctx.save(); U.rr(ctx, 20, 196, 920, 304, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, 196, 0, 500); g.addColorStop(0, o.high ? '#d9e6f6' : '#cfe8fb'); g.addColorStop(1, '#f2f8fd'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 304);
    if (o.high) { ctx.fillStyle = '#b5c3d6'; ctx.beginPath(); MOUNT.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; [[290, 222], [650, 226]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(a - 22, b + 20); ctx.lineTo(a + 24, b + 20); ctx.closePath(); ctx.fill(); }); }
    if (!o.noair) air(ctx, 20, 196, 920, GY - 196, o.high ? 70 : 140);
    ctx.fillStyle = '#6fb35e'; ctx.fillRect(20, GY, 920, 40); ctx.fillStyle = '#c79a62'; ctx.fillRect(20, GY, 120, 8);
    ctx.fillStyle = '#2f6b3a'; ctx.fillRect(X(FENCE) - 3, Y(3), 8, 3 * PXM); ctx.fillStyle = '#e2b13c'; ctx.fillRect(X(FENCE) - 3, Y(3) - 3, 8, 3);   // the fence
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(HX - 10, GY); ctx.lineTo(HX + 10, GY); ctx.lineTo(HX + 7, GY + 5); ctx.lineTo(HX - 7, GY + 5); ctx.closePath(); ctx.fill();
    // distance marks every 20 m, labelled every 40 m
    for (let m = 0; m <= 200; m += 20) { line(ctx, X(m), GY + 2, X(m), GY + (m % 40 ? 8 : 12), '#2f5a2a', 2); if (!(m % 40)) U.text(ctx, m + ' m', X(m), GY + 28, { size:13, color:'#1f3d1c', align:'center' }); }
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 304, 16); ctx.stroke(); };
  const trace = (ctx, pts, col, dash, lw = 3, upto = 1) => { const n = Math.max(1, Math.floor((pts.length - 1) * upto)); ctx.save(); if (dash) ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); for (let i = 0; i <= n; i++) { const [a, b] = pts[i]; i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b)); } ctx.stroke(); ctx.restore(); };
  // a ball flying along pts on a loop, with a dotted trail; starts mid-flight so a still frame shows it
  const flight = (ctx, pts, o = {}) => { const n = pts.length - 1, F = n * 0.01 * 0.8, L = F + 0.9, u = fr((now() + 0.45 * F + (o.ph || 0)) / L) * L, s = Math.min(1, u / F), i = Math.round(s * n);
    for (let k = 8; k >= 1; k--) { const j = i - k * Math.round(n / 40); if (j < 0) continue; const [a, b] = pts[j]; circ(ctx, X(a), Y(b), 2.6, 'rgba(60,60,90,' + (0.55 - k * 0.055).toFixed(2) + ')'); }
    const [a, b] = pts[i]; ball(ctx, X(a), Y(b), 7, now() * 6); return [X(a), Y(b), s]; };
  // the student's distance as a flag on the ground
  const flag = (ctx, v) => { const fx = X(cl(v, 0, 210)); line(ctx, HX, GY - 3, fx, GY - 3, VIO, 4); line(ctx, fx, GY, fx, GY - 50, INK, 2.5);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(fx, GY - 50); ctx.lineTo(fx + 22 * (1 + 0.08 * Math.sin(now() * 3)), GY - 43); ctx.lineTo(fx, GY - 36); ctx.closePath(); ctx.fill(); };
  const batter = (ctx) => { const x = HX - 18, y = GY; ctx.strokeStyle = '#3d4152'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x, y - 24); ctx.lineTo(x + 8, y); ctx.stroke();
    ctx.strokeStyle = '#b5503a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 52); ctx.stroke(); circ(ctx, x, y - 62, 8, '#a8714a'); ctx.fillStyle = '#2b2f3c'; ctx.beginPath(); ctx.arc(x, y - 63, 9, Math.PI, TAU); ctx.fill();
    const a = -0.35 + 0.05 * Math.sin(now() * 1.5); ctx.strokeStyle = '#b07a3c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 4, y - 44); ctx.lineTo(x + 4 + 40 * Math.cos(a), y - 44 + 40 * Math.sin(a)); ctx.stroke(); ctx.lineCap = 'butt'; };

  /* ---- a close-up of the ball in flight: air streams past (the ball moves right through still air) ---- */
  const closeup = (ctx, x, y, w, h, n, o = {}) => { ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.clip(); const t = now(), cx = x + w * 0.5, cy = y + h * 0.52;
    for (let i = 0; i < Math.min(n, AIR.length); i++) { const [a, b, p] = AIR[i], px = x + fr(a - t * 0.22) * w, py = y + 6 + (h - 12) * b; circ(ctx, px, py, 2.6, 'rgba(70,110,170,.5)'); line(ctx, px + 4, py, px + 14, py, 'rgba(70,110,170,.25)', 1.5); }
    ball(ctx, cx, cy, 30, t * 3); ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 16); ctx.stroke(); return [cx, cy]; };

  /* ---- a vertical gauge on the right, with its own scale ---- */
  const gauge = (ctx, v, max, ticks, key, col = VIO) => { const x = 790, y0 = 470, h = 200; ctx.fillStyle = '#fff'; U.rr(ctx, 720, 206, 210, 294, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 825, 232, INK, 14, 'center', 196); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = col; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * k, 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  // the park shrunk into the left half for the choice rounds
  const mini = (ctx, f, s = 0.52) => { ctx.save(); ctx.translate(14 - 20 * s, 170 - 196 * s); ctx.scale(s, s); f(); ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: no air drawn; only the launch is shown (the ball rises along the first part of the path and fades), the velocity
  //     arrow with its 45° angle; the student's range is a flag on the ground
  const r1 = (ctx, v) => { park(ctx, { noair:true }); batter(ctx); const n = NODRAG.length - 1, F = 2.4, u = fr(now() / 3.2 + 0.3) * 3.2, s = Math.min(1, u / F), j = Math.round(s * 0.3 * n);
    ctx.save(); ctx.globalAlpha = s < 0.75 ? 1 : 1 - (s - 0.75) / 0.25; for (let k = 6; k >= 1; k--) { const q = j - k * 4; if (q < 0) continue; const [a, b] = NODRAG[q]; circ(ctx, X(a), Y(b), 2.5, 'rgba(60,60,90,.4)'); }
    const [a, b] = NODRAG[j]; ball(ctx, X(a), Y(b), 7, now() * 6); ctx.restore();
    arrow(ctx, HX, GY - 10, HX + 110 * Math.cos(-Math.PI / 4), GY - 10 + 110 * Math.sin(-Math.PI / 4), ORG, 4); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(HX, GY - 10, 46, -Math.PI / 4, 0); ctx.stroke();
    U.text(ctx, '45°', HX + 54, GY - 26, { size:16, color:ORG }); flag(ctx, v); given(ctx, ['v = 40 m/s', 'θ = 45°', 'g = 10 m/s²', 'R = v² sin 2θ ÷ g']); };
  // R2: both given paths (no air: dashed, real: solid); the ball flies the real one through the air dots
  const r2 = ctx => mini(ctx, () => { park(ctx); batter(ctx); trace(ctx, NODRAG, 'rgba(60,60,90,.55)', [8, 8], 3); trace(ctx, REAL, '#c0392b', null, 3.5); flight(ctx, REAL);
    U.text(ctx, '160 m ?', X(160), Y(8), { size:26, color:INK, align:'center', bg:'rgba(255,255,255,.85)' }); U.text(ctx, '120 m', X(120), Y(14), { size:26, color:'#c0392b', align:'center', bg:'rgba(255,255,255,.85)' }); });
  // R3: close-up: air streams past the ball; velocity arrow (given) and the student's drag arrow, 60 px per newton
  const r3 = (ctx, v) => { const [cx, cy] = closeup(ctx, 24, 196, 676, 300, 120); arrow(ctx, cx + 36, cy, cx + 156, cy, BLU, 5); U.text(ctx, 'v = 40 m/s', cx + 96, cy - 14, { size:16, color:BLU, align:'center' });
    const L = cl(v, 0, 4) * 60; if (L > 3) { arrow(ctx, cx - 36, cy, cx - 36 - L, cy, RED, 5); U.text(ctx, 'F', cx - 36 - L / 2, cy - 14, { size:18, color:RED, align:'center' }); }
    given(ctx, ['ρ = 1.2 kg/m³', 'Cd = 0.35', 'A = 0.0042 m²'], 40, 150, 18); U.text(ctx, 'F = ½ρv²CdA', 362, 476, { size:20, color:INK, align:'center', bg:'rgba(255,255,255,.85)' }); };
  // R4: the ball with its weight arrow; the student's ratio fills a gauge with its own scale
  const r4 = (ctx, v) => { const [cx, cy] = closeup(ctx, 24, 196, 676, 300, 120); arrow(ctx, cx, cy + 36, cx, cy + 120, GRN, 5); U.text(ctx, 'W', cx + 14, cy + 90, { size:18, color:GRN });
    arrow(ctx, cx + 36, cy, cx + 156, cy, BLU, 5); gauge(ctx, v, 3, [0, 1, 2, 3], 'drag ÷ weight'); given(ctx, ['m = 0.145 kg', 'g = 10 m/s²', 'F = 1.4 N']); };
  // R5: sea-level air beside the mountain park's air; the student's density sets how many dots fill the right box
  const r5 = (ctx, v) => { park(ctx, { high:true }); const bx = [[90, '0 m', 1.2], [520, '1600 m', cl(v, 0, 1.5)]];
    bx.forEach(([x, lab, rho], i) => { ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x, 236, 330, 200, 14); ctx.fill(); ctx.strokeStyle = i ? VIO : '#7f8a9e'; ctx.lineWidth = 2.5; ctx.stroke();
      air(ctx, x + 6, 262, 318, 168, Math.round(rho * 100), i ? 'rgba(123,92,255,.6)' : 'rgba(70,110,170,.6)', 3); U.text(ctx, lab, x + 165, 256, { size:17, color:INK, align:'center' }); });
    U.text(ctx, '1.2 kg/m³', 255, 462, { size:17, color:INK, align:'center', bg:'rgba(255,255,255,.85)' }); U.text(ctx, '83 %', 685, 462, { size:17, color:VIO, align:'center', bg:'rgba(255,255,255,.85)' });
    given(ctx, ['ρ = 1.2 kg/m³ × 83 %']); };
  // R6: two close-ups; sea level (drag 1.4 N given) and the mountain park (thinner air, the student's drag)
  const r6 = (ctx, v) => { [[24, 140, 1.4, '0 m'], [482, 117, cl(v, 0, 3), '1600 m']].forEach(([x, n, F, lab], i) => { const [cx, cy] = closeup(ctx, x, 196, 454, 300, n);
      arrow(ctx, cx + 34, cy, cx + 104, cy, BLU, 4); const L = F * 60; if (L > 3) arrow(ctx, cx - 34, cy, cx - 34 - L, cy, i ? VIO : RED, 5);
      U.text(ctx, lab, x + 20, 226, { size:17, color:INK, bg:'rgba(255,255,255,.85)' }); if (!i) U.text(ctx, '1.4 N', cx - 34 - L / 2, cy - 14, { size:16, color:RED, align:'center' }); });
    given(ctx, ['1.4 N', 'ρ: 1.2 → 1.0 kg/m³']); };
  // R7: the mountain park; the given 125 m sea-level hit flies; the student's distance is a flag
  const r7 = (ctx, v) => { park(ctx, { high:true }); batter(ctx); trace(ctx, SEA, 'rgba(192,57,43,.7)', [6, 6], 3); flight(ctx, SEA); flag(ctx, v); given(ctx, ['125 m', '+8 %']); };
  // R8: a fan of launch angles; a pointer sweeps evenly between 15° and 75° (no path is preferred)
  const r8 = ctx => mini(ctx, () => { park(ctx); batter(ctx); ctx.save(); U.rr(ctx, 20, 196, 920, 304, 16); ctx.clip(); [15, 30, 45, 60, 75].forEach(d => { const a = -d * Math.PI / 180; ctx.setLineDash([6, 8]); line(ctx, HX, GY - 10, HX + 225 * Math.cos(a), GY - 10 + 225 * Math.sin(a), 'rgba(60,60,90,.45)', 2.5); ctx.setLineDash([]);
      U.text(ctx, d + '°', HX + 248 * Math.cos(a), GY - 2 + 248 * Math.sin(a), { size:22, color:INK, align:'center', bg:'rgba(255,255,255,.8)' }); });
    const d = 45 + 30 * Math.sin(now() * 0.9), a = -d * Math.PI / 180; arrow(ctx, HX, GY - 10, HX + 200 * Math.cos(a), GY - 10 + 200 * Math.sin(a), ORG, 5); ctx.restore(); });

  /* ================= H174 · Home Run at Altitude ================= */
  G('w-sport')('H174', 'spbbhr', '🏔️', 'Home Run at Altitude', 'Projectiles with Drag: F = ½ρv²CdA',
    'Without air, a ball launched at speed v and angle θ would land at <b>R = v² sin 2θ ÷ g</b>. Air density ρ is the mass of one cubic metre of air, and it falls as you go higher because the air pressure falls. At the same temperature the density is proportional to the pressure. Air pushes back on a moving ball with a <b>drag force F = ½ρv²CdA</b>, where Cd is the drag coefficient and A the cross-section of the ball. Drag grows with the square of the speed, so for a hard-hit ball it is about as big as the ball\'s weight, and it shortens real flights a lot. In thinner air the drag is smaller, the ball keeps more speed and carries farther. Because drag hurts long, high flights most, the best launch angle is lower than 45°.',
    'R = v² sin 2θ ÷ g (no air)      F = ½ρv²CdA      W = mg      ρ(high) = ρ(sea level) × pressure ratio      F ∝ ρ',
    'Work in metres, seconds and kilograms. Drag is proportional to the air density, so thinner air means proportionally less drag.',
    'Drop a flat sheet of paper and a crumpled one from the same height. The flat one has a much bigger area A, so drag slows it far more.',
    [ pic('No air at all', 'Imagine a ball hit at <b>40 m/s</b> (144 km/h) at <b>45°</b> with no air. Use <b>R = v² sin 2θ ÷ g</b> with g = 10 m/s². How far does it carry?', 160, [0, 200, 5, 'range without air (m)'],
        'sin 90° = 1, so R = 40² ÷ 10 = 1600 ÷ 10 = 160 m (about 525 ft).', r1),
      chp('Falling short', 'The formula says <b>160 m</b>, but a real ball hit the same way lands near <b>120 m</b>. What is mainly missing from the formula?', ['Air drag on the ball', 'Gravity gets stronger high up in the air', 'The ball gets heavier during its flight', 'The Earth curves away under the ball'], 1,
        'The formula leaves out the air. Drag pushes against the motion the whole time, takes away speed and shortens the flight by about 40 m.', r2),
      pic('Drag force', 'Find the drag on the ball with <b>F = ½ρv²CdA</b>: air density ρ = <b>1.2 kg/m³</b>, v = <b>40 m/s</b>, Cd = <b>0.35</b>, A = <b>0.0042 m²</b>.', 1.4, [0, 4, 0.1, 'drag force (N)'],
        'F = 0.5 × 1.2 × 40² × 0.35 × 0.0042 = 0.5 × 1.2 × 1600 × 0.35 × 0.0042 ≈ 1.4 N.', r3),
      pic('Drag vs weight', 'The ball\'s mass is <b>0.145 kg</b> (g = 10 m/s²). The drag at 40 m/s is <b>1.4 N</b>. About how many times the weight is the drag?', 1, [0, 3, 0.1, 'drag ÷ weight'],
        'W = 0.145 × 10 = 1.45 N. Drag ÷ weight = 1.4 ÷ 1.45 ≈ 1.0: the air pushes about as hard as gravity pulls.', r4),
      pic('Thin mountain air', 'A ballpark stands at <b>1600 m</b> above sea level, where the air pressure is <b>83 %</b> of sea level. At sea level ρ = <b>1.2 kg/m³</b>. Estimate the air density there.', 1, [0, 1.5, 0.1, 'air density (kg/m³)'],
        'Density scales with pressure: 1.2 × 0.83 ≈ 1.0 kg/m³.', r5),
      pic('Drag up high', 'At sea level the drag was <b>1.4 N</b> with ρ = <b>1.2 kg/m³</b>. Drag is proportional to ρ. What is the drag at the same speed where ρ = <b>1.0 kg/m³</b>?', 1.2, [0, 3, 0.1, 'drag at altitude (N)'],
        'F = 1.4 × (1.0 ÷ 1.2) ≈ 1.17 ≈ 1.2 N, about one sixth less push from the air.', r6),
      pic('Extra carry', 'A hit that carries <b>125 m</b> at sea level carries about <b>8 %</b> farther in the mountain park. How far does it go there?', 135, [0, 200, 1, 'distance at altitude (m)'],
        '125 × 1.08 = 135 m (about 443 ft): 10 m more, often enough to clear the fence.', r7),
      chp('Best launch angle', 'Without air the longest hit leaves at <b>45°</b>. With air drag, which launch angle gives the longest real hits?', ['Lower than 45°, about 25–35°', 'Exactly 45°, the same as without air', 'Higher than 45°, about 55–60°', 'Straight up at 90°'], 1,
        'Drag takes the most speed from long, high flights, so the best angle drops below 45°; together with the lift from backspin, long hits usually leave at about 25–35°.', r8) ]);
})();
