/* ================= Real World · Sports · Baseball: Pitch Clock Reaction (syllabus topic H172) =================
   Side view from the mound to home plate: a generic pitcher, batter and catcher (fictional, no team marks), the ball
   flying in slow motion with a dotted trail, a time bar under the field where the student's chosen time is shaded.
   Eight rounds: km/h → m/s, flight time t = d ÷ v, mph → km/h, the batter's decision window, why a change-up fools
   batters, the change-up's flight time, distance travelled during the reaction time, and which of two pitches
   arrives first. Motion comes from the given speeds only; no timer shows the real flight time, nothing stops or
   lines up at an answer, and the two-pitch round uses neutral wind-up motion instead of a race. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Baseball';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word on the canvas (always through T), shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };

  /* ---- a baseball with turning seams ---- */
  const ball = (ctx, x, y, r = 8, spin = 0) => { circ(ctx, x, y, r, '#fbfbf6', '#9a9a90', 1.2); ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(x - r * 1.25 * Math.cos(spin), y - r * 1.25 * Math.sin(spin), r * 0.95, spin - 0.75, spin + 0.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.25 * Math.cos(spin), y + r * 1.25 * Math.sin(spin), r * 0.95, spin + Math.PI - 0.75, spin + Math.PI + 0.75); ctx.stroke(); };

  /* ---- generic players: simple silhouettes, feet at (x, y) ---- */
  const limb = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const SH = { px:112, py:288 };   // pitcher's throwing shoulder
  // the pitcher faces right; phi = direction of the throwing arm (0 = forward, π/2 = down, π = back, 3π/2 = up)
  const pitcher = (ctx, x, y, phi, col, held) => { const hx = x + 2, hy = y - 44, sx = x + 4, sy = y - 82;
    limb(ctx, [[x - 14, y], [x - 6, y - 22], [hx, hy]], '#3d4152', 7); limb(ctx, [[x + 20, y], [x + 10, y - 22], [hx, hy]], '#3d4152', 7);
    limb(ctx, [[hx, hy], [sx, sy]], col, 15); limb(ctx, [[sx, sy + 4], [sx + 18, sy + 18], [sx + 24, sy + 6]], col, 6); circ(ctx, sx + 26, sy + 4, 6, '#8a5a2c');
    circ(ctx, sx + 2, sy - 13, 9, '#c98f62'); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx + 2, sy - 15, 9.5, Math.PI, TAU); ctx.fill(); ctx.fillRect(sx + 2, sy - 17, 13, 4);
    const ex = sx + 17 * Math.cos(phi - 0.35), ey = sy + 17 * Math.sin(phi - 0.35), wx = sx + 32 * Math.cos(phi), wy = sy + 32 * Math.sin(phi);
    limb(ctx, [[sx, sy], [ex, ey], [wx, wy]], col, 6); circ(ctx, wx, wy, 3.5, '#c98f62'); if (held) ball(ctx, wx + 3 * Math.cos(phi), wy + 3 * Math.sin(phi), 6, now() * 2);
    return [wx, wy]; };
  // the batter faces left, bat held up behind the head; a gentle sway
  const batter = (ctx, x, y, col) => { const b = 1.5 * Math.sin(now() * 1.7), hx = x, hy = y - 44, sx = x + b, sy = y - 82;
    limb(ctx, [[x - 18, y], [x - 10, y - 22], [hx, hy]], '#3d4152', 7); limb(ctx, [[x + 16, y], [x + 10, y - 22], [hx, hy]], '#3d4152', 7);
    limb(ctx, [[hx, hy], [sx, sy]], col, 15); circ(ctx, sx - 2, sy - 13, 9, '#a8714a');
    ctx.fillStyle = '#2b2f3c'; ctx.beginPath(); ctx.arc(sx - 2, sy - 14, 10.5, Math.PI, TAU); ctx.fill(); ctx.fillRect(sx - 14, sy - 16, 8, 4);
    const gx = sx + 10, gy = sy + 4; limb(ctx, [[sx, sy], [sx + 8, sy + 16], [gx, gy]], col, 6);
    const ba = -1.25 + 0.06 * Math.sin(now() * 1.7); limb(ctx, [[gx, gy], [gx + 46 * Math.cos(ba), gy + 46 * Math.sin(ba)]], '#b07a3c', 6); limb(ctx, [[gx + 30 * Math.cos(ba), gy + 30 * Math.sin(ba)], [gx + 50 * Math.cos(ba), gy + 50 * Math.sin(ba)]], '#b07a3c', 8); };
  const catcher = (ctx, x, y) => { limb(ctx, [[x + 14, y], [x + 4, y - 18], [x + 18, y - 30]], '#3d4152', 7); limb(ctx, [[x + 18, y - 30], [x + 12, y - 56]], '#6b6f80', 15);
    circ(ctx, x + 8, y - 68, 9, '#a8714a'); ctx.strokeStyle = '#2b2f3c'; ctx.lineWidth = 2; ctx.strokeRect(x - 1, y - 74, 7, 12); circ(ctx, x - 4, y - 46, 9, '#8a5a2c'); };

  /* ---- the field: side view, mound on the left, home plate on the right ---- */
  const PX = 850, PY = 332, GY = 382;   // ball over the plate, ground line
  const REL = (() => { const sx = SH.px, sy = SH.py, a = -0.6; return [sx + 32 * Math.cos(a), sy + 32 * Math.sin(a)]; })();
  const PXM = (PX - REL[0]) / 18;     // pixels per metre along the pitch
  const CROWD = Array.from({ length:70 }, (_, i) => [30 + fr(Math.sin(i * 12.9898) * 43758.5) * 900, 214 + fr(Math.sin(i * 78.233) * 12345.6) * 26, ['#c95f4a', '#4a7cc9', '#e2b13c', '#5aa36b', '#8b6bc4'][i % 5]]);
  const field = ctx => { ctx.save(); U.rr(ctx, 20, 196, 920, 232, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, 196, 0, 428); g.addColorStop(0, '#cfe8fb'); g.addColorStop(0.3, '#eaf5fd'); g.addColorStop(0.31, '#7fbf6a'); g.addColorStop(1, '#4f9a4a'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 232);
    ctx.fillStyle = '#8d9aae'; ctx.fillRect(20, 206, 920, 40); CROWD.forEach(([x, y, c], i) => circ(ctx, x, y + 1.2 * Math.sin(now() * 1.3 + i), 3.2, c));
    ctx.fillStyle = '#2f6b3a'; ctx.fillRect(20, 246, 920, 8);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.04)'; ctx.fillRect(20 + i * 104, 254, 104, 174); }
    ctx.fillStyle = '#c79a62'; ctx.fillRect(20, GY, 920, 46);
    ctx.fillStyle = '#c79a62'; ctx.beginPath(); ctx.moveTo(30, GY + 1); ctx.quadraticCurveTo(112, GY - 30, 200, GY + 1); ctx.fill();   // the mound
    ctx.fillStyle = '#fff'; ctx.fillRect(96, GY - 16, 26, 4);   // rubber
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(PX - 16, GY); ctx.lineTo(PX + 16, GY); ctx.lineTo(PX + 12, GY + 5); ctx.lineTo(PX - 12, GY + 5); ctx.closePath(); ctx.fill();   // home plate
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 232, 16); ctx.stroke(); };
  // the 18 m between release and plate, drawn under the ground line
  const span = (ctx, x0 = REL[0], lab = '18 m') => { const y = GY + 26; line(ctx, x0, GY + 8, x0, y + 6, '#5d4a30', 1.5); line(ctx, PX, GY + 8, PX, y + 6, '#5d4a30', 1.5);
    arrow(ctx, (x0 + PX) / 2, y, x0 + 2, y, '#5d4a30', 2); arrow(ctx, (x0 + PX) / 2, y, PX - 2, y, '#5d4a30', 2); U.text(ctx, lab, (x0 + PX) / 2, y - 5, { size:15, color:'#3f3220', align:'center', bg:'rgba(255,255,255,.8)' }); };

  /* ---- one pitch on a loop: wind-up 1 s, flight in slow motion (×6), ball in the glove 0.5 s ---- */
  const SLOW = 6, WIND = 1.0, REST = 0.5;
  const path = (s, x0 = REL[0], y0 = REL[1]) => [x0 + (PX - x0) * s, y0 + (PY - y0) * (0.3 * s + 0.7 * s * s)];
  // tf: real flight time from the given speed; the loop starts mid-flight at time 0 so a still frame shows the ball and its trail
  const pitchLoop = (ctx, tf, o = {}) => { const x0 = o.x0 != null ? o.x0 : REL[0], y0 = REL[1], F = tf * SLOW, L = WIND + F + REST, u = fr((now() + WIND + 0.55 * F + (o.ph || 0)) / L) * L;
    let phi, held = false, s = -1;
    if (u < WIND) { const k = ease(u / WIND); phi = Math.PI / 2 + 0.3 + (TAU - 0.6 - Math.PI / 2 - 0.3) * k; held = true; }
    else { s = Math.min(1, (u - WIND) / F); phi = TAU - 0.6 + 1.9 * ease((u - WIND) / 0.5); }
    const dx = x0 - REL[0]; pitcher(ctx, SH.px - 4 + dx, GY - 12, phi, o.col || '#2f6db5', held);
    if (o.ghost) { ctx.setLineDash([3, 7]); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const [a, b] = path(k / 30, x0, y0); k ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } ctx.stroke(); ctx.setLineDash([]); }
    if (s >= 0) { for (let k = 8; k >= 1; k--) { const q = s - k * 0.03; if (q < 0) continue; const [a, b] = path(q, x0, y0); circ(ctx, a, b, 2.6, 'rgba(255,255,255,' + (0.9 - k * 0.09).toFixed(2) + ')'); }
      const [bx, by] = path(s, x0, y0); ball(ctx, bx, by, 8, now() * 9); if (o.vel) o.vel(ctx, bx, by); }
    return s; };
  const slowTag = ctx => { ctx.fillStyle = 'rgba(43,35,64,.72)'; U.rr(ctx, 30, 206, 150, 26, 13); ctx.fill(); const a = now() * 2;
    circ(ctx, 46, 219, 7, null, '#fff', 2); line(ctx, 46, 219, 46 + 5 * Math.sin(a), 219 - 5 * Math.cos(a), '#fff', 2); word(ctx, 'slow motion', 60, 225, '#fff', 13, 'left', 114); };
  const scene = (ctx, tf, o = {}) => { field(ctx); catcher(ctx, PX + 46, GY); batter(ctx, PX + 22, GY, '#b5503a'); const s = pitchLoop(ctx, tf, o); slowTag(ctx); return s; };

  /* ---- the time bar: 0 to 0.8 s under the field; the student's time is shaded and a soft cursor runs up to it ---- */
  const TX0 = 150, TX1 = 850, TMAX = 0.8, TX = t => TX0 + (TX1 - TX0) * t / TMAX;
  const timebar = (ctx, v, o = {}) => { ctx.fillStyle = '#fff'; U.rr(ctx, 20, 436, 920, 74, 14); ctx.fill(); ctx.strokeStyle = '#c9c2df'; ctx.lineWidth = 2; ctx.stroke();
    const y = o.y || 462; word(ctx, o.row || 'your time', 32, y + 6, VIO, 14, 'left', 110);
    ctx.fillStyle = '#eeeaf8'; U.rr(ctx, TX0, y - 11, TX1 - TX0, 22, 8); ctx.fill();
    const vv = cl(v, 0, TMAX); if (vv > 0.002) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, TX0, y - 11, TX(vv) - TX0, 22, 8); ctx.fill();
      const k = fr(now() / 2.6), c = TX0 + (TX(vv) - TX0) * ease(k / 0.85); ctx.fillStyle = 'rgba(58,47,176,.5)'; ctx.fillRect(c - 2, y - 11, 4, 22); }
    line(ctx, TX(vv), y - 15, TX(vv), y + 15, VIO, 3);
    for (let k = 0; k <= 16; k++) { const t = k * 0.05, x = TX(t); line(ctx, x, y + 11, x, y + (k % 2 ? 15 : 19), SOFT, 1.5); if (!(k % 2)) U.text(ctx, fmt(t), x, y + 30, { size:12, color:SOFT, align:'center' }); }
    U.text(ctx, 's', TX1 + 16, y + 30, { size:12, color:SOFT }); };

  /* ---- a four-option round: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  // the whole field scene shrunk into the left half for the choice rounds
  const mini = (ctx, x, y, s, f) => { ctx.save(); ctx.translate(x - 20 * s, y - 196 * s); ctx.scale(s, s); f(); ctx.restore(); };
  // a radar sign on the back wall
  const radar = (ctx, s, x = 470, y = 222) => { ctx.fillStyle = '#20242f'; U.rr(ctx, x - 78, y - 26, 156, 44, 8); ctx.fill(); ctx.strokeStyle = '#596075'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, s, x, y + 8, { size:24, color:'#ffcf4a', align:'center', font:'"Courier New", monospace' }); };
  const velArrow = (scale, col = ORG) => v => (ctx, bx, by) => { const L = cl(v, 0, 400) * scale; if (L > 4) arrow(ctx, bx + 9, by, bx + 9 + L, by, col, 3.5); };

  // the given numbers as pills in the free space above the field (left of the value badge)
  const given = (ctx, list, x = 40, y = 150) => { list.forEach(g => { ctx.save(); ctx.font = '800 20px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 28; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 14, y + 3, { size:20, color:VIO }); x += w + 14; }); };

  /* ---- round pictures ---- */
  // R1: the radar reads 144 km/h; the ball's velocity arrow grows with the m/s chosen
  const r1 = (ctx, v) => { scene(ctx, 18 / 40, { vel:velArrow(2.2)(v) }); radar(ctx, '144 km/h'); span(ctx); given(ctx, ['1 m/s = 3.6 km/h']); };
  // R2: 18 m at 40 m/s; the student's time is shaded on the time bar
  const r2 = (ctx, v) => { scene(ctx, 18 / 40, { ghost:true }); span(ctx); given(ctx, ['d = 18 m', 'v = 40 m/s', 't = d ÷ v']); timebar(ctx, v); };
  // R3: a radar gun reading in mph; the arrow grows with the km/h chosen
  const r3 = (ctx, v) => { scene(ctx, 18 / 40, { vel:velArrow(0.6)(v) }); radar(ctx, '90 mph'); span(ctx); given(ctx, ['1 mile ≈ 1.6 km']); };
  // R4: flight 0.45 s (given) on the time bar with a cursor in step with the ball; the swing's 0.15 s as a separate block
  const r4 = (ctx, v) => { const tf = 0.45, s = scene(ctx, tf, { ghost:true }); span(ctx); timebar(ctx, v, { y:477, row:'decide by' });
    const y = 449; word(ctx, 'ball in flight', 32, y + 5, ORG, 14, 'left', 110); ctx.fillStyle = 'rgba(227,119,44,.3)'; U.rr(ctx, TX0, y - 8, TX(tf) - TX0, 16, 6); ctx.fill();
    if (s >= 0) { const c = TX(tf * s); line(ctx, c, y - 10, c, y + 10, ORG, 3); }
    const bx = 600; word(ctx, 'swing', bx - 8, 276, '#fff', 15, 'right', 100); ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, bx, 262, TX(0.15) - TX0, 18, 6); ctx.fill(); U.text(ctx, '0.15 s', bx + (TX(0.15) - TX0) / 2, 276, { size:13, color:INK, align:'center' }); };
  // R5: the change-up leaves with the same arm action; the fastball's path as a dotted ghost
  const r5 = ctx => mini(ctx, 14, 196, 0.53, () => { scene(ctx, 0.6, { ghost:true }); span(ctx); });
  // R6: 18 m at 30 m/s
  const r6 = (ctx, v) => { scene(ctx, 0.6, { ghost:true }); span(ctx); given(ctx, ['d = 18 m', 'v = 30 m/s']); timebar(ctx, v); };
  // R7: the student's distance as a flag on the ground; an eye-ring on the batter for the reaction time
  const r7 = (ctx, v) => { scene(ctx, 0.45); span(ctx); given(ctx, ['t = 0.25 s', 'v = 40 m/s']);
    const fx = REL[0] + cl(v, 0, 18) * PXM; line(ctx, REL[0], GY - 4, fx, GY - 4, VIO, 4); line(ctx, fx, GY, fx, GY - 46, INK, 2.5);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(fx, GY - 46); ctx.lineTo(fx + 22 * (1 + 0.08 * Math.sin(now() * 3)), GY - 39); ctx.lineTo(fx, GY - 32); ctx.closePath(); ctx.fill();
    const ex = PX + 14, ey = GY - 96, k = fr(now() / 2); ctx.strokeStyle = 'rgba(58,47,176,' + (0.6 * (1 - k)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 10 + 18 * k, 0, TAU); ctx.stroke();
    word(ctx, 'reaction time', ex - 34, ey - 14, '#fff', 14, 'right', 150); };
  // R8: two lanes, pitcher B one metre closer; both wind up in step and hold the ball (no race is shown)
  const lane = (ctx, x0) => { field(ctx); catcher(ctx, PX + 46, GY); batter(ctx, PX + 22, GY, '#b5503a');
    const u = fr(now() / 3), phi = Math.PI / 2 + 0.3 + (Math.PI * 1.1) * Math.sin(Math.PI * u) ** 2, dx = x0 - REL[0];
    pitcher(ctx, SH.px - 4 + dx, GY - 12, phi, '#2f6db5', true);
    ctx.setLineDash([3, 7]); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const [a, b] = path(k / 30, x0); k ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } ctx.stroke(); ctx.setLineDash([]); };
  const r8 = ctx => { [[REL[0], 120, 'A', '40 m/s · 18 m'], [REL[0] + PXM, 300, 'B', '36 m/s · 17 m']].forEach(([x0, y, n, s]) => {
      mini(ctx, 26, y, 0.5, () => { lane(ctx, x0); span(ctx, x0, n === 'A' ? '18 m' : '17 m'); }); U.text(ctx, n, 40, y + 34, { size:26, color:INK }); U.text(ctx, s, 270, y + 34, { size:17, color:INK, align:'center', bg:'rgba(255,255,255,.85)' }); }); };

  /* ================= H172 · Pitch Clock Reaction ================= */
  G('w-sport')('H172', 'spbbpitch', '⚾', 'Pitch Clock Reaction', 'Time = Distance ÷ Speed: the Batter\'s Split Second',
    'A pitched ball covers the distance to home plate in well under a second. <b>Time = distance ÷ speed</b>, so a faster pitch or a shorter distance leaves the batter less time. Speeds are often given in km/h or mph: divide km/h by <b>3.6</b> to get m/s, and multiply miles by about <b>1.6</b> to get kilometres. A batter needs part of that time just to <b>react</b> and part to <b>swing</b>, so the decision has to come early. A slower pitch thrown with the same arm action upsets that timing.',
    'v (m/s) = v (km/h) ÷ 3.6      km/h ≈ mph × 1.6      t = d ÷ v      d = v × t      decide by = flight time − swing time',
    'Time = distance ÷ speed, and distance = speed × time. Turn km/h into m/s (÷ 3.6) before you use metres and seconds together.',
    'Ask a friend to drop a ruler between your open fingers without warning, and catch it. If it falls 20 cm before you grab it, your reaction time is about 0.2 s.',
    [ pic('Radar reading', 'The radar board shows a fastball at <b>144 km/h</b>. Physics formulas need metres per second. Convert the speed to m/s (1 m/s = 3.6 km/h).', 40, [0, 80, 1, 'pitch speed (m/s)'],
        '144 ÷ 3.6 = 40 m/s. Every second the ball would cover 40 m, more than twice the distance to the plate.', r1),
      pic('Mound to plate', 'The ball leaves the pitcher\'s hand <b>18 m</b> (about 60 ft) from home plate at <b>40 m/s</b>. How long does it take to reach the plate? Use time = distance ÷ speed.', 0.45, [0, 0.8, 0.05, 'flight time (s)'],
        't = d ÷ v = 18 ÷ 40 = 0.45 s: less than half a second from the hand to the plate.', r2),
      pic('Miles per hour', 'A scout\'s radar gun reads <b>90 mph</b>. Using <b>1 mile ≈ 1.6 km</b>, what is that speed in km/h?', 144, [0, 200, 1, 'pitch speed (km/h)'],
        '90 × 1.6 = 144 km/h, the same fastball as on the radar board (40 m/s).', r3),
      pic('Decision window', 'The pitch takes <b>0.45 s</b> to arrive and a full swing takes <b>0.15 s</b>. By what time after the release must the batter decide to swing, so the bat meets the ball at the plate?', 0.3, [0, 0.6, 0.05, 'decision time (s)'],
        '0.45 − 0.15 = 0.30 s. The batter has less than a third of a second to judge the speed and height before starting the swing.', r4),
      chp('The change-up', 'A <b>change-up</b> looks like a fastball as it leaves the hand, but it is thrown more slowly. Why does it fool batters so often?', ['It curves sharply away from the swinging bat', 'The swing comes before the ball', 'Slower balls are much harder for batters to see', 'It speeds up again just before the plate'], 2,
        'The arm action looks the same, so the batter starts the swing on fastball timing. The slower ball arrives later than expected, and the bat has already gone past.', r5),
      pic('Change-up timing', 'A change-up travels the same <b>18 m</b> at <b>30 m/s</b>. How long does it take to reach the plate?', 0.6, [0, 0.8, 0.05, 'change-up time (s)'],
        't = 18 ÷ 30 = 0.6 s. That is 0.15 s later than a 40 m/s fastball: the time of a whole swing.', r6),
      pic('Reaction distance', 'A batter needs <b>0.25 s</b> just to see the pitch and react. How far does a <b>40 m/s</b> pitch travel in that time?', 10, [0, 18, 0.5, 'distance travelled (m)'],
        'd = v × t = 40 × 0.25 = 10 m. More than half of the 18 m has gone before the batter has even reacted.', r7),
      chp('Which arrives first?', 'Pitcher A throws at <b>40 m/s</b> from <b>18 m</b>. Pitcher B, with a longer stride, releases at <b>17 m</b> but throws at <b>36 m/s</b>. Which pitch reaches the plate first?', ['Pitch A, the faster one', 'Pitch B, the closer one', 'They arrive at the same moment', 'You need the mass of the ball'], 1,
        'A: 18 ÷ 40 = 0.45 s. B: 17 ÷ 36 ≈ 0.47 s. The extra speed matters more than the 1 m shorter distance, so pitch A arrives about 0.02 s sooner.', r8) ]);
})();
