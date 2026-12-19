/* ================= Real World · Sports · Tennis: Bounce & Court Surface (syllabus topic H195) =================
   Side views of a ball bouncing with a dotted trail, a height ruler, the court surface as a strip (hard court, clay,
   grass), and speed arrows before and after the bounce. The student's value is a gauge, a dashed height line, a speed
   arrow or an energy bar, with a faint ghost of the previous setting.
   Eight rounds: e from the standard drop test, the bounce height h₂ = e²h₁, the speed after a bounce, the speed kept
   along clay and grass, why clay plays slow, the share of vertical energy kept (e²), and why balls are changed.
   Motion comes from given data only: the drop test shows the two given heights; in rounds that ask for a height,
   speed or energy after the bounce the rebound fades out low; the clay and grass rounds use the same rebound so
   neither acts out the clay question; the choice rounds show textures and a cut-open ball with moving gas. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Tennis';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const GH = {}; const ghostOf = (key, v) => { const g = GH[key] || (GH[key] = { cur:v, held:0, prev:null });
    if (Math.abs(v - g.cur) > 1e-9) { if (g.held > 24) g.prev = g.cur; g.cur = v; g.held = 0; } else g.held++; return g.prev; };
  // a tennis ball; sq = squash at impact (0..1)
  const ball = (ctx, x, y, r = 10, spin = 0, a = 1, sq = 0) => { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1 + 0.25 * sq, 1 - 0.3 * sq); circ(ctx, 0, 0, r, '#d8ea3a', '#8f9a20', 1.2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.2, r / 6); ctx.beginPath(); ctx.arc(-r * 1.1 * Math.cos(spin), -r * 1.1 * Math.sin(spin), r * 0.8, spin - 0.9, spin + 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 1.1 * Math.cos(spin), r * 1.1 * Math.sin(spin), r * 0.8, spin + Math.PI - 0.9, spin + Math.PI + 0.9); ctx.stroke(); ctx.restore(); };

  /* ---- surfaces ---- */
  const SURF = { hard:['#3f6fb0', '#5a86c4'], clay:['#b8643c', '#cf7d52'], grass:['#4f9a4a', '#6cb565'] };
  const strip = (ctx, x, y, w, h, kind) => { const [a, b] = SURF[kind]; ctx.fillStyle = a; ctx.fillRect(x, y, w, h); const t = now();
    if (kind === 'grass') for (let i = 0; i < w; i += 7) { const sw = 2 * Math.sin(t * 1.4 + i * 0.09); line(ctx, x + i, y + 4, x + i + sw, y - 5, b, 2); }
    else if (kind === 'clay') for (let i = 0; i < w / 9; i++) { const px = x + fr(Math.sin(i * 12.99) * 437.5) * w, py = y + 3 + fr(Math.sin(i * 78.2) * 123.4) * (h - 6); circ(ctx, px + 0.8 * Math.sin(t * 2 + i), py, 1.6, b); }
    else { ctx.fillStyle = b; ctx.fillRect(x, y, w, 3); }
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, 2); };

  /* ---- the drop-test stage: ruler on the left, ground at GY, 100 px per metre ---- */
  const GY = 470, PYM = 92, Y = h => GY - h * PYM, BXs = 330;
  const stage = (ctx, kind = 'hard') => { ctx.save(); U.rr(ctx, 20, 196, 680, 304, 16); ctx.clip(); const g = ctx.createLinearGradient(0, 196, 0, 500); g.addColorStop(0, '#eef4fb'); g.addColorStop(1, '#f8fbfe'); ctx.fillStyle = g; ctx.fillRect(20, 196, 680, 304);
    ctx.fillStyle = '#e1d6bd'; U.rr(ctx, 60, Y(2.8), 34, 2.8 * PYM, 6); ctx.fill(); for (let k = 0; k <= 28; k++) { const y = Y(k / 10); line(ctx, 60, y, 60 + (k % 5 ? 10 : 18), y, '#6b5b3a', 1.5); if (!(k % 5)) U.text(ctx, fmt(k / 10), 100, y + 5, { size:12, color:'#4a3e28' }); }
    U.text(ctx, 'm', 66, Y(2.8) - 6, { size:12, color:'#4a3e28' }); strip(ctx, 20, GY, 680, 30, kind); ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 680, 304, 16); ctx.stroke(); };
  const level = (ctx, h, lab, col = '#2c3a55', x1 = 640) => { ctx.save(); ctx.setLineDash([6, 6]); line(ctx, 100, Y(h), x1, Y(h), col, 2); ctx.restore(); if (lab) U.text(ctx, lab, x1 - 4, Y(h) - 7, { size:15, color:col, align:'right', bg:'rgba(255,255,255,.85)' }); };
  /* one drop on a loop: falls from h1, bounces with restitution e (up to e²h1, then e⁴h1); fade = height above which the
     rebound fades out (so a bounce height that is being asked for is never shown); returns nothing */
  const drop = (ctx, x, h1, e, fade, ph = 0) => { const t1 = Math.sqrt(h1 / 5), v1 = 10 * t1, up = [e * v1, e * e * v1], seg = [t1, 2 * up[0] / 10, 2 * up[1] / 10], tot = fade != null ? seg[0] + seg[1] * 0.12 : seg[0] + seg[1] + seg[2] + 0.6, SL = 1.6;   // a fading drop starts again straight away
    const u = fr((now() / SL + 0.45 * t1 + ph) / tot) * tot; let h, a = 1, sq = 0;
    if (u < seg[0]) h = h1 - 5 * u * u; else if (u < seg[0] + seg[1]) { const s = u - seg[0]; h = up[0] * s - 5 * s * s; } else if (u < seg[0] + seg[1] + seg[2]) { const s = u - seg[0] - seg[1]; h = up[1] * s - 5 * s * s; } else h = 0;
    if (u >= seg[0] && fade != null) a = h > fade ? 0 : 1 - cl(h / fade, 0, 1);
    if (Math.abs(u - seg[0]) < 0.03 || Math.abs(u - seg[0] - seg[1]) < 0.03) sq = 0.6;
    for (let k = 6; k >= 1; k--) { const q = u - k * 0.05; if (q < 0 || (fade != null && q >= seg[0])) continue; let hh; if (q < seg[0]) hh = h1 - 5 * q * q; else if (q < seg[0] + seg[1]) { const s = q - seg[0]; hh = up[0] * s - 5 * s * s; } else continue;
      circ(ctx, x, Y(hh) - 11, 2.5, 'rgba(60,60,90,' + (0.5 - k * 0.06).toFixed(2) + ')'); }
    if (a > 0.01) ball(ctx, x, Y(Math.max(0, h)) - 11 + 3 * sq, 11, now() * 3, a, sq); };

  /* ---- gauge on the right (x 716–930) ---- */
  const gauge = (ctx, v, pv, max, ticks, key, pct) => { const x = 790, y0 = 466, h = 210; ctx.fillStyle = '#fff'; U.rr(ctx, 716, 196, 214, 304, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 823, 226, INK, 14, 'center', 200); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    if (pv != null) { const y = y0 - h * cl(pv / max, 0, 1); line(ctx, x - 20, y, x + 20, y, 'rgba(123,92,255,.35)', 4); }
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * (1 - k), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t) + (pct ? ' %' : ''), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- skid scene: a low ball comes in, bounces at BXk and leaves; speeds along the court as arrows (8 px per m/s) ---- */
  const BXk = 360, SY = 440;
  const skid = (ctx, kind, vAfter, pv) => { ctx.save(); U.rr(ctx, 20, 196, 920, 304, 16); ctx.clip(); const g = ctx.createLinearGradient(0, 196, 0, 500); g.addColorStop(0, '#eef4fb'); g.addColorStop(1, '#f8fbfe'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 304);
    strip(ctx, 20, SY, 920, 60, kind); const T0 = 2.2, T1 = 2.6, L = T0 + T1 + 0.4, u = fr(now() / L + 0.3) * L, vin = 30 * 8 / 2.2, vout = cl(vAfter, 0, 40) * 8 / 2.2;   // pixels per second of slow motion
    const path = s => s < T0 ? [BXk - vin * (T0 - s), SY - 11 - 120 * (1 - s / T0) * (0.5 + 0.5 * (1 - s / T0))] : [BXk + vout * (s - T0), SY - 11 - 160 * (s - T0) / T1 * (1.6 - (s - T0) / T1)];
    for (let k = 7; k >= 1; k--) { const q = u - k * 0.08; if (q < 0 || q > T0 + T1) continue; const [x, y] = path(q); circ(ctx, x, y, 2.4, 'rgba(60,60,90,' + (0.5 - k * 0.06).toFixed(2) + ')'); }
    if (u < T0 + T1) { const [x, y] = path(u); ball(ctx, x, y, 11, now() * 4, 1, Math.abs(u - T0) < 0.06 ? 0.6 : 0); }
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 304, 16); ctx.stroke();
    // speed arrows along the court: before (given) and after (the student's)
    arrow(ctx, BXk - 260, 250, BXk - 260 + 240, 250, BLU, 5); U.text(ctx, '30 m/s', BXk - 140, 238, { size:16, color:BLU, align:'center' });
    if (pv != null) line(ctx, BXk + 40 + cl(pv, 0, 40) * 8, 266, BXk + 40 + cl(pv, 0, 40) * 8, 290, 'rgba(123,92,255,.35)', 4);
    if (vAfter > 0.2) arrow(ctx, BXk + 40, 278, BXk + 40 + cl(vAfter, 0, 40) * 8, 278, VIO, 5);
    circ(ctx, BXk, SY, 5, '#fff', '#2c3a55', 2); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the standard drop test: both given heights as dashed lines; the ball drops and bounces (e from the data)
  const E1 = Math.sqrt(1.40 / 2.54);
  const r1 = (ctx, v) => { stage(ctx, 'hard'); level(ctx, 2.54, '2.54 m (100 in)'); level(ctx, 1.40, '1.40 m (55 in)'); drop(ctx, BXs, 2.54, E1); gauge(ctx, v, ghostOf(1, v), 1, [0, 0.25, 0.5, 0.75, 1], 'e'); given(ctx, ['e = √(h₂ ÷ h₁)']); };
  // R2: dropped from 2 m with e = 0.8; the rebound fades out low; the student's height is a dashed line with a ghost
  const r2 = (ctx, v) => { stage(ctx, 'hard'); level(ctx, 2, '2 m'); const pv = ghostOf(2, v); if (pv != null) level(ctx, cl(pv, 0, 2.7), '', 'rgba(123,92,255,.3)', 560);
    const h = cl(v, 0, 2.7); level(ctx, h, '', VIO, 560); circ(ctx, 580, Y(h), 7, VIO); word(ctx, 'bounce height', 594, Y(h) + 5, VIO, 14, 'left', 100); drop(ctx, BXs, 2, 0.8, 0.35);
    given(ctx, ['e = 0.8', 'h₂ = e² × h₁']); };
  // R3: velocity arrows at the moment of impact: 8 m/s down (given) and the student's speed up (20 px per m/s)
  const r3 = (ctx, v) => { stage(ctx, 'hard'); drop(ctx, 250, 2.6, 0.75, 0.35); const x = 480, pv = ghostOf(3, v);
    arrow(ctx, x, GY - 200, x, GY - 40, BLU, 5); U.text(ctx, '8 m/s', x - 12, GY - 120, { size:16, color:BLU, align:'right' }); ball(ctx, x + 50, GY - 14, 13, 0, 1, 0.6);
    if (pv != null) line(ctx, x + 88, GY - 40 - cl(pv, 0, 12) * 20, x + 112, GY - 40 - cl(pv, 0, 12) * 20, 'rgba(123,92,255,.35)', 4);
    if (v > 0.1) arrow(ctx, x + 100, GY - 40, x + 100, GY - 40 - cl(v, 0, 12) * 20, VIO, 5); given(ctx, ['e = 0.75']); };
  // R4/R5: skidding on clay and on grass (same rebound in both); the student's speed sets the arrow and the exit speed
  const r4 = (ctx, v) => { skid(ctx, 'clay', v, ghostOf(4, v)); word(ctx, 'clay', 40, 486, '#fff', 16, 'left', 200); given(ctx, ['30 m/s (108 km/h, 67 mph)', '70 %']); };
  const r5 = (ctx, v) => { skid(ctx, 'grass', v, ghostOf(5, v)); word(ctx, 'grass', 40, 486, '#fff', 16, 'left', 200); given(ctx, ['30 m/s', '85 %']); };
  // R6: the three surfaces close up: grass sways, clay grains shift, the hard court shines (no ball)
  const r6 = ctx => { ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, 20, 120, 486, 380, 16); ctx.fill(); ctx.clip();
    [['clay', 150], ['grass', 268], ['hard', 386]].forEach(([k, y]) => { strip(ctx, 20, y, 486, 90, k); if (k === 'hard') { const s = fr(now() / 4) * 600 - 60; ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(s, y); ctx.lineTo(s + 50, y); ctx.lineTo(s + 10, y + 90); ctx.lineTo(s - 40, y + 90); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, 36, y + 28, 150, 34, 10); ctx.fill(); word(ctx, k === 'hard' ? 'hard court' : k, 50, y + 51, INK, 17, 'left', 126); });
    ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, 20, 120, 486, 380, 16); ctx.stroke(); };
  // R7: energy bars before and after (the student's share); a drop whose rebound fades out low
  const r7 = (ctx, v) => { stage(ctx, 'hard'); drop(ctx, 250, 2.4, 0.75, 0.35); const pv = ghostOf(7, v), base = 462, H = 220;
    [['before', 100, BLU, 420], ['after', cl(v, 0, 100), VIO, 560]].forEach(([w, p, c, x], i) => { ctx.fillStyle = '#efeaff'; U.rr(ctx, x, base - H, 70, H, 10); ctx.fill();
      if (p > 0.5) { ctx.fillStyle = c; U.rr(ctx, x, base - H * p / 100, 70, H * p / 100, 10); ctx.fill(); const k = fr(now() / 2.4 + i * 0.5); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x, base - H * p / 100 * (1 - k), 70, 4); }
      word(ctx, w, x + 35, base - H - 10, c, 15, 'center', 130); });
    if (pv != null) line(ctx, 552, base - H * cl(pv, 0, 100) / 100, 638, base - H * cl(pv, 0, 100) / 100, 'rgba(123,92,255,.35)', 4); U.text(ctx, '100 %', 455, base - H + 22, { size:14, color:'#fff', align:'center' });
    given(ctx, ['e = 0.75', 'KE = ½mv²']); };
  // R8: a cut-open ball: the gas inside jiggles; the felt fluff sways (the same in every frame of the loop)
  const GAS = Array.from({ length:46 }, (_, i) => [fr(Math.sin(i * 12.9898) * 43758.5), fr(Math.sin(i * 78.233) * 12345.6), i * 1.9]);
  const r8 = ctx => { ctx.save(); ctx.fillStyle = '#f4f9ff'; U.rr(ctx, 20, 120, 486, 380, 16); ctx.fill(); ctx.clip(); const cx = 263, cy = 310, R = 140, t = now();
    for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, sw = 3 * Math.sin(t * 1.5 + i); line(ctx, cx + (R + 4) * Math.cos(a), cy + (R + 4) * Math.sin(a), cx + (R + 12 + sw) * Math.cos(a + 0.03), cy + (R + 12 + sw) * Math.sin(a + 0.03), '#c6d94a', 3); }
    circ(ctx, cx, cy, R, '#d8ea3a'); circ(ctx, cx, cy, R - 16, '#6d5a3e'); circ(ctx, cx, cy, R - 24, '#fdfcf4');
    GAS.forEach(([a, b, p]) => { const r = (R - 36) * Math.sqrt(a), th = b * TAU, x = cx + r * Math.cos(th) + 6 * Math.sin(t * 2.3 + p), y = cy + r * Math.sin(th) + 6 * Math.cos(t * 2.1 + p * 1.3); circ(ctx, x, y, 4.5, 'rgba(70,110,170,.7)'); });
    ctx.restore(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; U.rr(ctx, 20, 120, 486, 380, 16); ctx.stroke(); };

  /* ================= H195 · Bounce & Court Surface ================= */
  G('w-sport')('H195', 'sptnbounce', '🟫', 'Bounce & Court Surface', 'Coefficient of Restitution and Friction',
    'When a ball bounces, the speed straight up afterwards is a fraction <b>e</b> of the speed straight down before: <b>e is the coefficient of restitution</b>. Motion straight up and down and motion along the court are treated separately. Because a bounce height depends on v², the heights follow <b>h₂ = e² × h₁</b>, and the share of the vertical kinetic energy kept is also e². A share of speed that is kept works as a multiplier: keeping 70 % means multiplying by 0.70. Along the court, friction during the bounce takes away part of the forward speed: grippy surfaces such as clay take more, smooth ones such as grass take less. A ball that loses pressure bounces less, so its e falls.',
    'e = v(after) ÷ v(before) = √(h₂ ÷ h₁)      h₂ = e² × h₁      energy kept = e²      v(along, after) = share kept × v(along, before)',
    'Square e to go from speeds to heights or energies; take the square root to go back. A percentage kept is a multiplier: 70 % means × 0.70.',
    'Drop a tennis ball from 1 m next to a wall and film the bounce on a phone. Read the bounce height on a tape measure and work out e = √(h₂ ÷ 1).',
    [ pic('Drop test', 'In a standard test a tennis ball is dropped from <b>2.54 m</b> (100 in) onto concrete and bounces back to <b>1.40 m</b> (55 in). Find the coefficient of restitution <b>e = √(h₂ ÷ h₁)</b>.', 0.74, [0, 1, 0.01, 'coefficient of restitution e'],
        '1.40 ÷ 2.54 ≈ 0.551, and √0.551 ≈ 0.74.', r1),
      pic('How high?', 'A ball with <b>e = 0.8</b> is dropped from <b>2 m</b>. Using <b>h₂ = e² × h₁</b>, how high does it bounce?', 1.28, [0, 2.5, 0.01, 'bounce height (m)'],
        'h₂ = 0.8² × 2 = 0.64 × 2 = 1.28 m.', r2),
      pic('Speed after', 'A ball hits the court at <b>8 m/s</b> straight down. With <b>e = 0.75</b>, how fast does it leave the court going up?', 6, [0, 12, 0.1, 'speed after the bounce (m/s)'],
        'v = e × 8 = 0.75 × 8 = 6 m/s: the speed after the bounce is e times the speed before.', r3),
      pic('Clay', 'A low ball reaches a <b>clay</b> court moving <b>30 m/s</b> (108 km/h) along the court. The gritty clay leaves it only <b>70 %</b> of that speed. How fast is it moving along the court after the bounce?', 21, [0, 40, 0.5, 'speed after clay (m/s)'],
        '30 × 0.70 = 21 m/s (about 76 km/h).', r4),
      pic('Grass', 'On <b>grass</b> the same <b>30 m/s</b> ball keeps <b>85 %</b> of its speed along the court. How fast is it after the bounce?', 25.5, [0, 40, 0.5, 'speed after grass (m/s)'],
        '30 × 0.85 = 25.5 m/s: 4.5 m/s faster than on clay, so the opponent has less time.', r5),
      chp('Slow court', 'Players call clay a <b>slow</b> court. What makes it slow?', ['The clay court is longer than grass or hard courts', 'More friction slows it; it bounces higher', 'The ball gets heavier from all the clay dust on it', 'The air just above a clay court is much thicker'], 2,
        'Gritty clay takes away more speed along the court (70 % kept instead of 85 % on grass) and throws the ball up more steeply, so it arrives later and higher and the opponent has more time.', r6),
      pic('Energy kept', 'With <b>e = 0.75</b> the speed straight up after a bounce is 0.75 of the speed before, and kinetic energy depends on <b>v²</b>. What percentage of the vertical kinetic energy is kept?', 56, [0, 100, 1, 'energy kept (%)'],
        '0.75² = 0.5625 ≈ 56 %: the other 44 % turns into heat and sound as the ball squashes.', r7),
      chp('New balls', 'In long matches the balls are swapped for new ones every few games. Why?', ['New balls are smaller, so they travel much faster', 'Old balls lose pressure and bounce less', 'Players simply prefer a brighter, newer colour', 'Old balls grow heavier with every single hit'], 2,
        'Each hit squashes the ball; over time gas leaks out and the felt wears, so the pressure inside drops, e gets smaller and the ball bounces lower and plays differently.', r8) ]);
})();
