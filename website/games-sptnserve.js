/* ================= Real World · Sports · Tennis: Serve Over the Net (syllabus topic H192) =================
   Side view of a fictional court: the server on the left baseline, the net at 11.89 m, the target service box up to
   18.29 m (shaded), the far baseline at 23.77 m. Heights are drawn about three times taller than lengths so the 0.914 m net
   is easy to see (both axes carry metre marks). The serve is traced in slow motion with a dotted trail; the student's
   value appears as a time bar, a drop arrow, a height bar on the net post, a flag on the ground or an angle dial, with
   a faint ghost of the previous setting. Motion comes from the given data only: the flight fades out well before the
   net and before landing, so no round's answer is acted out; the choice rounds show only the toss and the hit.
   Eight rounds: time to the net, drop by then, height at the net, where a flat serve lands, why servers hit down
   with topspin, the angle of a straight serve, its height at the net, and why height helps. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Tennis';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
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
  // the given numbers as pills in the free space above the picture (left of the value badge)
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  // a faint ghost of the student's previous setting: remembered once a value has been held for a while (frames, not time)
  const GH = {}; const ghostOf = (key, v) => { const g = GH[key] || (GH[key] = { cur:v, held:0, prev:null });
    if (Math.abs(v - g.cur) > 1e-9) { if (g.held > 24) g.prev = g.cur; g.cur = v; g.held = 0; } else g.held++; return g.prev; };

  /* ---- a tennis ball with a turning seam ---- */
  const ball = (ctx, x, y, r = 7, spin = 0, a = 1) => { ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, '#d8ea3a', '#8f9a20', 1.2); ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.2, r / 5);
    ctx.beginPath(); ctx.arc(x - r * 1.1 * Math.cos(spin), y - r * 1.1 * Math.sin(spin), r * 0.8, spin - 0.9, spin + 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.1 * Math.cos(spin), y + r * 1.1 * Math.sin(spin), r * 0.8, spin + Math.PI - 0.9, spin + Math.PI + 0.9); ctx.stroke(); ctx.restore(); };

  /* ---- the court, side view: 21 px per metre along, 63 px per metre up (heights ×3) ---- */
  const BX = 100, GY = 462, PXM = 20, PYM = 63, X = m => BX + m * PXM, Y = h => GY - h * PYM;
  const NET = 11.89, SVC = 18.29, FAR = 23.77, NETH = 0.914;
  const CROWD = Array.from({ length:80 }, (_, i) => [30 + fr(Math.sin(i * 12.9898) * 43758.5) * 900, 214 + fr(Math.sin(i * 78.233) * 12345.6) * 30, ['#c95f4a', '#4a7cc9', '#e2b13c', '#5aa36b', '#8b6bc4'][i % 5]]);
  const court = (ctx, o = {}) => { ctx.save(); U.rr(ctx, 20, 196, 920, 304, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, 196, 0, 500); g.addColorStop(0, '#cfe8fb'); g.addColorStop(1, '#f1f8fd'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 304);
    ctx.fillStyle = '#9aa6b8'; ctx.fillRect(20, 204, 920, 44); CROWD.forEach(([x, y, c], i) => circ(ctx, x, y + 1.2 * Math.sin(now() * 1.3 + i), 3.2, c));
    ctx.fillStyle = '#3d7a52'; ctx.fillRect(20, 248, 920, 6);
    // height marks (metres) on the right
    for (let h = 0; h <= 3; h++) { line(ctx, 924, Y(h), 934, Y(h), '#6a7a90', 1.5); if (h) U.text(ctx, h + ' m', 920, Y(h) + 5, { size:12, color:'#4a5a70', align:'right' }); }
    ctx.fillStyle = '#5d9e6e'; ctx.fillRect(20, GY, 920, 40); ctx.fillStyle = '#3f6fb0'; ctx.fillRect(X(0), GY, X(FAR) - X(0), 8);   // court surface
    if (!o.nobox) { const k = 0.25 + 0.08 * Math.sin(now() * 1.6); ctx.fillStyle = 'rgba(255,214,74,' + k.toFixed(2) + ')'; ctx.fillRect(X(NET), GY - 3, X(SVC) - X(NET), 11); }
    [0, NET - 6.40, NET + 6.40, FAR].forEach(m => { ctx.fillStyle = '#fff'; ctx.fillRect(X(m) - 2, GY, 4, 8); });
    for (let m = 0; m <= 40; m += 5) { line(ctx, X(m), GY + 9, X(m), GY + 15, '#1f3d2a', 1.5); U.text(ctx, m + ' m', X(m), GY + 31, { size:12, color:'#1f3d2a', align:'center' }); }
    // the net seen from the side: post and a mesh band
    const nx = X(NET); ctx.fillStyle = '#2b2f3c'; ctx.fillRect(nx - 2, Y(1.07), 4, 1.07 * PYM); ctx.fillStyle = 'rgba(40,40,50,.35)'; ctx.fillRect(nx - 5, Y(NETH), 10, NETH * PYM);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; for (let y = Y(NETH) + 6; y < GY; y += 7) { ctx.beginPath(); ctx.moveTo(nx - 5, y); ctx.lineTo(nx + 5, y); ctx.stroke(); }
    ctx.fillStyle = '#fff'; ctx.fillRect(nx - 6, Y(NETH) - 2, 12, 4);
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 304, 16); ctx.stroke(); };
  // a dimension arrow along the ground (under the court) or up a post
  const dimH = (ctx, m0, m1, lab, y = GY - 14, col = '#2c3a55') => { arrow(ctx, (X(m0) + X(m1)) / 2, y, X(m0) + 1, y, col, 2); arrow(ctx, (X(m0) + X(m1)) / 2, y, X(m1) - 1, y, col, 2);
    U.text(ctx, lab, (X(m0) + X(m1)) / 2, y - 6, { size:14, color:col, align:'center', bg:'rgba(255,255,255,.85)' }); };
  const dimV = (ctx, m, h, lab, dx = -38, col = '#2c3a55') => { const x = X(m) + dx; arrow(ctx, x, (GY + Y(h)) / 2, x, Y(h) + 1, col, 2); arrow(ctx, x, (GY + Y(h)) / 2, x, GY - 1, col, 2);
    U.text(ctx, lab, x + (dx < 0 ? -6 : 6), (GY + Y(h)) / 2 + 5, { size:14, color:col, align:dx < 0 ? 'right' : 'left', bg:'rgba(255,255,255,.85)' }); };

  /* ---- the server (faces right): the racket meets the ball at contact height hc, 0.4 m in front of the baseline ---- */
  const ARM = 78;   // shoulder to racket face, px
  const server = (ctx, hc, th, col = '#2f6db5') => { const cx = X(0.4), cy = Y(hc), tc = -Math.PI / 2 + 0.25, sx = cx - ARM * Math.cos(tc), sy = cy - ARM * Math.sin(tc), fy = Math.max(GY, sy + 70);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const hip = [sx - 4, sy + 44];
    ctx.strokeStyle = '#3d4152'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(hip[0] - 12, fy); ctx.lineTo(hip[0] - 4, sy + 66); ctx.lineTo(hip[0], hip[1]); ctx.lineTo(hip[0] + 8, sy + 64); ctx.lineTo(hip[0] + 16, fy); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(sx, sy); ctx.stroke();
    circ(ctx, sx + 2, sy - 16, 9, '#c98f62'); ctx.fillStyle = '#fff'; ctx.fillRect(sx - 7, sy - 22, 18, 3);
    // free arm points up after the toss
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 14, sy - 22); ctx.lineTo(sx + 16, sy - 40); ctx.stroke();
    // racket arm at angle th
    const ex = sx + 34 * Math.cos(th), ey = sy + 34 * Math.sin(th), rx = sx + (ARM - 16) * Math.cos(th), ry = sy + (ARM - 16) * Math.sin(th);
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(rx, ry); ctx.stroke();
    ctx.save(); ctx.translate(sx + ARM * Math.cos(th), sy + ARM * Math.sin(th)); ctx.rotate(th); ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(-4, 0, 13, 9, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,80,80,.5)'; ctx.lineWidth = 1; for (let k = -6; k <= 6; k += 4) { ctx.beginPath(); ctx.moveTo(-15, k); ctx.lineTo(7, k); ctx.stroke(); } ctx.restore(); ctx.lineCap = 'butt';
    return [cx, cy]; };

  /* ---- one serve on a loop: the toss (1.4 s), the hit, the flight in slow motion (×8) fading out at tShow, a rest ----
     path(t) gives [metres along, metres up] at real time t after the hit. The loop starts mid-flight so time 0 shows the ball. */
  const SLOW = 8, TOSS = 1.4, REST = 0.8;
  const flat = (v, hc) => t => [0.4 + v * t, hc - 5 * t * t];
  const serve = (ctx, hc, path, tShow, o = {}) => { const F = tShow * SLOW, L = TOSS + F + REST, u = fr((now() + TOSS + 0.45 * F + (o.ph || 0)) / L) * L;
    const tc = -Math.PI / 2 + 0.25; let th;
    if (u < TOSS) { const k = u / TOSS; th = -Math.PI / 2 - 1.9 + 1.9 * ease(k / 0.95) + 0.25 * ease(k / 0.95); } else th = tc + 2.4 * ease((u - TOSS) / 0.7);
    const [cx, cy] = server(ctx, hc, th, o.col);
    if (u < TOSS) { const k = u / TOSS, top = cy - 46, y0 = cy + 70; const y = k < 0.55 ? y0 + (top - y0) * (1 - (1 - k / 0.55) ** 2) : top + (cy - top) * ((k - 0.55) / 0.45) ** 2; ball(ctx, cx + 6, y, 7, now() * 2); return -1; }
    const t = Math.min(tShow, (u - TOSS) / SLOW), a = t > 0.7 * tShow ? 1 - (t - 0.7 * tShow) / (0.3 * tShow) : 1; if (u - TOSS > F) return -1;
    for (let k = 9; k >= 1; k--) { const q = t - k * tShow / 22; if (q < 0) continue; const [m, h] = path(q); circ(ctx, X(m), Y(h), 2.4, 'rgba(60,60,90,' + ((0.55 - k * 0.05) * a).toFixed(2) + ')'); }
    const [m, h] = path(t); ball(ctx, X(m), Y(h), 7, now() * 9, a); if (o.vel) { ctx.save(); ctx.globalAlpha = a; o.vel(ctx, X(m), Y(h)); ctx.restore(); } return t; };
  const slowTag = ctx => { ctx.fillStyle = 'rgba(43,35,64,.72)'; U.rr(ctx, 600, 260, 160, 26, 13); ctx.fill(); const a = now() * 2;
    circ(ctx, 616, 273, 7, null, '#fff', 2); line(ctx, 616, 273, 616 + 5 * Math.sin(a), 273 - 5 * Math.cos(a), '#fff', 2); word(ctx, 'slow motion', 630, 279, '#fff', 13, 'left', 124); };
  const velArrow = (ctx, x, y) => { arrow(ctx, x + 10, y, x + 70, y, ORG, 3.5); U.text(ctx, '50 m/s', x + 40, y - 10, { size:13, color:ORG, align:'center' }); };

  /* ---- the student's time on a bar, 0 to 0.6 s ---- */
  const TX0 = 420, TX1 = 900, TMAX = 0.6, TX = t => TX0 + (TX1 - TX0) * t / TMAX;
  const timebar = (ctx, v, pv) => { const y = 226; ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, 300, 204, 630, 52, 12); ctx.fill(); ctx.strokeStyle = '#c9c2df'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, 'your time', 312, y + 6, VIO, 14, 'left', 100); ctx.fillStyle = '#eeeaf8'; U.rr(ctx, TX0, y - 9, TX1 - TX0, 18, 7); ctx.fill();
    if (pv != null) { ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.fillRect(TX(cl(pv, 0, TMAX)) - 1.5, y - 12, 3, 24); }
    const vv = cl(v, 0, TMAX); if (vv > 0.002) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, TX0, y - 9, TX(vv) - TX0, 18, 7); ctx.fill();
      const k = fr(now() / 2.6), c = TX0 + (TX(vv) - TX0) * ease(k / 0.85); ctx.fillStyle = 'rgba(58,47,176,.5)'; ctx.fillRect(c - 2, y - 9, 4, 18); }
    line(ctx, TX(vv), y - 13, TX(vv), y + 13, VIO, 3);
    for (let k = 0; k <= 12; k++) { const t = k * 0.05, x = TX(t); line(ctx, x, y + 9, x, y + (k % 2 ? 12 : 15), SOFT, 1.5); if (!(k % 2)) U.text(ctx, fmt(t), x, y + 26, { size:11, color:SOFT, align:'center' }); } };
  // the student's height as a bar on the net post (ghost = the previous setting)
  const netBar = (ctx, v, pv, key) => { const x = X(NET) + 14; if (pv != null) { ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.fillRect(x - 5, Y(cl(pv, 0, 3.5)), 10, cl(pv, 0, 3.5) * PYM); }
    const h = cl(v, 0, 3.5); ctx.fillStyle = 'rgba(123,92,255,.55)'; ctx.fillRect(x - 5, Y(h), 10, h * PYM); line(ctx, x - 12, Y(h), x + 12, Y(h), VIO, 3);
    const k = fr(now() / 2.4); if (h > 0.05) circ(ctx, x, GY - h * PYM * k, 3, 'rgba(255,255,255,.8)'); word(ctx, key, x + 16, Math.min(Y(h) + 5, GY - 12), VIO, 14, 'left', 150); };
  // a flag on the ground at the student's distance
  const flag = (ctx, v, pv) => { if (pv != null) { const gx = X(cl(pv, 0, 40)); line(ctx, gx, GY, gx, GY - 50, 'rgba(43,35,64,.3)', 2); ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.beginPath(); ctx.moveTo(gx, GY - 50); ctx.lineTo(gx + 22, GY - 43); ctx.lineTo(gx, GY - 36); ctx.closePath(); ctx.fill(); }
    const fx = X(cl(v, 0, 40)); line(ctx, X(0.4), GY - 3, fx, GY - 3, VIO, 4); line(ctx, fx, GY, fx, GY - 50, INK, 2.5);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(fx, GY - 50); ctx.lineTo(fx + 22 * (1 + 0.08 * Math.sin(now() * 3)), GY - 43); ctx.lineTo(fx, GY - 36); ctx.closePath(); ctx.fill(); };
  // the launch height as a dashed level line
  const level = (ctx, hc, m1) => { ctx.save(); ctx.setLineDash([6, 6]); line(ctx, X(0.4), Y(hc), X(m1), Y(hc), 'rgba(43,35,64,.5)', 2); ctx.restore(); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  // the court shrunk into the left half for the choice rounds (shows 0 to about 30 m)
  const mini = (ctx, y, s, f) => { ctx.save(); ctx.beginPath(); ctx.rect(14, y, 492, 304 * s); ctx.clip(); ctx.translate(14 - 20 * s, y - 196 * s); ctx.scale(s, s); f(); ctx.restore();
    ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 14, y, 492, 304 * s, 12); ctx.stroke(); };

  /* ---- an angle dial in true proportions (the court is stretched upward, so the angle is shown here) ---- */
  const dial = (ctx, v, pv) => { const x0 = 618, y0 = 320; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.93)'; U.rr(ctx, 590, 262, 336, 196, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    U.rr(ctx, 590, 262, 336, 196, 14); ctx.clip(); ctx.setLineDash([5, 6]); line(ctx, x0, y0, x0 + 290, y0, '#8a90a6', 2); ctx.setLineDash([]);
    for (let d = 5; d <= 25; d += 5) { const a = d * Math.PI / 180; line(ctx, x0 + 236 * Math.cos(a), y0 + 236 * Math.sin(a), x0 + 250 * Math.cos(a), y0 + 250 * Math.sin(a), SOFT, 1.5); U.text(ctx, d + '°', x0 + 268 * Math.cos(a), y0 + 268 * Math.sin(a) + 5, { size:12, color:SOFT, align:'center' }); }
    if (pv != null) { const a = cl(pv, 0, 30) * Math.PI / 180; line(ctx, x0, y0, x0 + 230 * Math.cos(a), y0 + 230 * Math.sin(a), 'rgba(123,92,255,.25)', 3); }
    const a = cl(v, 0, 30) * Math.PI / 180; arrow(ctx, x0, y0, x0 + 230 * Math.cos(a), y0 + 230 * Math.sin(a), VIO, 4);
    ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, y0, 70, 0, a); ctx.stroke();
    const k = fr(now() / 2.2); ball(ctx, x0 + 200 * k * Math.cos(a), y0 + 200 * k * Math.sin(a), 6, now() * 6, k < 0.85 ? 1 : (1 - k) / 0.15);
    ctx.fillStyle = '#d0453a'; ctx.beginPath(); ctx.ellipse(x0 - 6, y0, 7, 12, 0, 0, TAU); ctx.fill(); ctx.restore(); };

  /* ---- round pictures ---- */
  const HC = 2.8, FLAT = flat(50, HC);
  // R1: the flat serve at 50 m/s (fades out well before the net); the student's time on the bar
  const r1 = (ctx, v) => { court(ctx); serve(ctx, HC, FLAT, 0.15, { vel:velArrow }); dimH(ctx, 0, NET, '11.89 m (39 ft)'); timebar(ctx, v, ghostOf(1, v)); slowTag(ctx);
    given(ctx, ['v = 50 m/s (180 km/h)', 't = d ÷ v']); };
  // R2: the student's drop as an arrow down from the launch level, at the net
  const r2 = (ctx, v) => { court(ctx); level(ctx, HC, NET + 1.2); serve(ctx, HC, FLAT, 0.15); const x = X(NET) - 16, d = cl(v, 0, 2.8), pv = ghostOf(2, v);
    if (pv != null) line(ctx, x - 10, Y(HC - cl(pv, 0, 2.8)), x + 10, Y(HC - cl(pv, 0, 2.8)), 'rgba(123,92,255,.3)', 3);
    if (d > 0.02) arrow(ctx, x, Y(HC), x, Y(HC - d), VIO, 4); line(ctx, x - 12, Y(HC - d), x + 12, Y(HC - d), VIO, 2); word(ctx, 'drop by the net', x - 14, Y(HC) + 26, VIO, 14, 'right', 120); slowTag(ctx);
    given(ctx, ['t = 0.238 s', '½gt² = 5t²']); };
  // R3: the student's height at the net as a bar on the net post
  const r3 = (ctx, v) => { court(ctx); level(ctx, HC, NET + 1.2); serve(ctx, HC, FLAT, 0.15); netBar(ctx, v, ghostOf(3, v), 'height at the net'); dimV(ctx, 0.4, HC, '2.8 m'); slowTag(ctx);
    given(ctx, ['h = 2.8 m', '↓ 0.28 m']); };
  // R4: the flat serve fades out in mid-air; the student's landing distance is a flag on the ground
  const r4 = (ctx, v) => { court(ctx); serve(ctx, HC, FLAT, 0.32, { vel:velArrow }); dimH(ctx, 0, SVC, '18.29 m (60 ft)', GY - 70); flag(ctx, v, ghostOf(4, v)); slowTag(ctx);
    given(ctx, ['t = 0.748 s', 'v = 50 m/s']); };
  // R5: only the toss and the hit, with the 50 m/s level arrow (nothing lands)
  const r5 = ctx => mini(ctx, 150, 0.9, () => { court(ctx); serve(ctx, HC, FLAT, 0.08, { vel:velArrow }); dimV(ctx, 0.4, HC, '2.8 m'); });
  // R6: a straight serve aimed at the service line: the given sizes on the court, the student's angle on a true-scale dial
  const r6 = (ctx, v) => { court(ctx); serve(ctx, HC, t => [0.4 + 50 * t, HC - HC * 50 * t / (SVC - 0.4)], 0.07); dimV(ctx, 0.4, HC, '2.8 m'); dimH(ctx, 0.4, SVC, '18.29 m', GY - 14);
    const k = 0.5 + 0.5 * Math.sin(now() * 2); circ(ctx, X(SVC), GY - 2, 6 + 4 * k, null, ORG, 2.5); dial(ctx, v, ghostOf(6, v)); given(ctx, ['tan θ = h ÷ d']); };
  // R7: the same straight serve; the student's height at the net as a bar on the post
  const r7 = (ctx, v) => { court(ctx); serve(ctx, HC, t => [0.4 + 50 * t, HC - HC * 50 * t / (SVC - 0.4)], 0.07); dimV(ctx, 0.4, HC, '2.8 m');
    dimH(ctx, 0, NET, '11.89 m', GY - 44); dimH(ctx, 0, SVC, '18.29 m', GY - 14); const k = 0.5 + 0.5 * Math.sin(now() * 2); circ(ctx, X(SVC), GY - 2, 6 + 4 * k, null, ORG, 2.5);
    netBar(ctx, v, ghostOf(7, v), 'height at the net'); given(ctx, ['h = 2.8 × (1 − 11.89 ÷ 18.29)']); };
  // R8: a tall and a shorter server side by side, tossing in step (no paths are drawn)
  const r8 = ctx => { [[112, 3.0, 'A', '3.0 m'], [312, 2.5, 'B', '2.5 m']].forEach(([y, hc, n, lab]) => { mini(ctx, y, 0.62, () => { court(ctx); serve(ctx, hc, flat(50, hc), 0.05); dimV(ctx, 0.4, hc, ''); });
      U.text(ctx, n, 150, y + 62, { size:26, color:INK }); U.text(ctx, lab, 182, y + 62, { size:19, color:INK, bg:'rgba(255,255,255,.85)' }); }); };

  /* ================= H192 · Serve Over the Net ================= */
  G('w-sport')('H192', 'sptnserve', '🎾', 'Serve Over the Net', 'Projectile Motion: Clear the Net, Land in the Box',
    'A serve is a projectile with two limits: it must pass over the <b>0.914 m</b> net, <b>11.89 m</b> from the server, and land before the service line, <b>18.29 m</b> away. Sideways motion and falling are separate: the time to reach a point is <b>distance ÷ speed</b>, and in that time gravity pulls the ball down by <b>½gt²</b>. For a nearly straight path, <b>tan θ = height ÷ distance</b> gives the angle, and similar triangles give its height at any point along the way. Real serves are also slowed by air and bent by spin. A fast serve hit flat from about head height falls too little and flies long, so servers hit slightly downward and add topspin. A taller server can hit from higher and has more room above the net.',
    't = d ÷ v      drop = ½gt² = 5t² (g = 10 m/s²)      t(fall) = √(2h ÷ g)      tan θ = h ÷ d      height on a straight line: h × (1 − x ÷ d)',
    'Treat the across and down motions separately. Find the time from the distance and the speed, then the drop from ½gt². Ignore air drag and spin unless a round says otherwise.',
    'Roll a ball off a table at different speeds and mark where it lands. The time to fall is always the same, so a faster roll lands proportionally farther away.',
    [ pic('Time to the net', 'A serve leaves the racket at <b>50 m/s</b> (180 km/h, about 112 mph), almost level. The net is <b>11.89 m</b> (39 ft) away. How long does the ball take to reach the net?', 0.24, [0, 0.6, 0.01, 'time to the net (s)'],
        't = d ÷ v = 11.89 ÷ 50 ≈ 0.24 s: about a quarter of a second.', r1),
      pic('Drop by the net', 'More exactly, the ball reaches the net after <b>0.238 s</b>. With g = 10 m/s², how far does gravity pull it down in that time? Use drop = ½gt² = <b>5t²</b>.', 0.28, [0, 1, 0.01, 'drop by the net (m)'],
        'Drop = 5 × 0.238² = 5 × 0.0566 ≈ 0.28 m.', r2),
      pic('Height at the net', 'The ball is hit at <b>2.8 m</b> above the court and drops <b>0.28 m</b> on the way to the net. How high is it as it passes over the net?', 2.52, [0, 3.5, 0.01, 'height at the net (m)'],
        '2.8 − 0.28 = 2.52 m: far above the 0.914 m net.', r3),
      pic('Where does it land?', 'Hit level from <b>2.8 m</b>, the ball needs t = √(2 × 2.8 ÷ 10) ≈ <b>0.748 s</b> to fall to the court. Moving at <b>50 m/s</b>, how far from the server does it land (no air drag)?', 37.4, [0, 50, 0.1, 'landing distance (m)'],
        'd = v × t = 50 × 0.748 ≈ 37.4 m: past the far baseline at 23.77 m, and far beyond the service line at 18.29 m.', r4),
      chp('Flat serve?', 'A level serve at <b>50 m/s</b> from <b>2.8 m</b> would land about 37 m away, but the service line is only <b>18.29 m</b> away. What does this tell a server?', ['Too long: aim a little down, add topspin', 'It clips the net, so the server should aim upward', 'It lands in the box, so a level hit is just right', 'It lands short, so it should be hit with less speed'], 1,
        'At 50 m/s gravity has too little time to pull a level ball down by 2.8 m before 18.29 m. Servers aim slightly down, and topspin pulls the ball down faster.', r5),
      pic('Aim angle', 'Imagine a serve so fast that its path is almost straight, from <b>2.8 m</b> high to the service line <b>18.29 m</b> away. At what angle below the horizontal must it leave the racket?', 8.7, [0, 30, 0.1, 'angle below level (°)'],
        'tan θ = 2.8 ÷ 18.29 ≈ 0.153, so θ ≈ 8.7°: only a small downward angle.', r6),
      pic('Just over', 'On that straight path, how high is the ball when it passes the net, <b>11.89 m</b> out of <b>18.29 m</b>? Use height = 2.8 × (1 − 11.89 ÷ 18.29).', 0.98, [0, 3.5, 0.01, 'height on the line (m)'],
        '2.8 × (1 − 11.89 ÷ 18.29) = 2.8 × 0.35 ≈ 0.98 m: only about 7 cm above the 0.914 m net.', r7),
      chp('Tall servers', 'Server A hits from <b>3.0 m</b> high and server B from <b>2.5 m</b>. Why do taller servers have an advantage?', ['The ball weighs less when it is hit from high up', 'Gravity is weaker three metres above the court', 'More angles both clear the net and land in', 'The net is lower for players who are taller'], 3,
        'From higher up the straight line to the service line passes higher over the net, so a wider range of angles both clears the 0.914 m net and lands in the box.', r8) ]);
})();
