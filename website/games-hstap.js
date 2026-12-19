/* ================= HIGH SCHOOL · Real world · The automatic tap (syllabus topic H103) =================
   A touch-free tap and its low-voltage circuit: an IR reflective sensor (infrared LED + phototransistor) under the spout,
   a comparator against a potentiometer threshold, an NPN transistor switching a relay coil (with a flyback diode),
   and the relay switching a 12 V solenoid valve. A fixed 8-second demo cycle (hand in, water on, hand out, water off)
   drives the motion in every round; it never depends on the student's value.
   Eight rounds: divider threshold, comparator output with swapped inputs, base current, relay coil current, valve power,
   water saved, the flyback diode, and normally-closed vs normally-open valves. Mains wiring is never shown: the 12 V / 5 V
   come from a ready-made, safety-approved adapter. Placed in Real World → Chips & Electronics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · The Automatic Tap';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', PIPE = '#6d8fbf', WIRE = '#c8742c', SKIN = '#e2ad84', SLEEVE = '#5b7fc4';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const pipe = (ctx, pts, col = PIPE, lw = 8) => poly(ctx, pts, col, lw);
  // dots moving along a polyline: k dots, `sp` pixels per second, alpha a (0 = hidden)
  const dots = (ctx, pts, sp, col, k = 6, a = 1, R = 3.5) => { if (a < 0.02) return; const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    ctx.save(); ctx.globalAlpha = a; for (let j = 0; j < k; j++) { let s = ((now() * sp + j * L / k) % L + L) % L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const f = seg[i] ? s / seg[i] : 0; dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, R); } ctx.restore(); };
  // a part label with a thin leader line; long labels wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 716, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  /* ---- the fixed demo cycle (8 s): hand slides in, the sensor voltage rises past the threshold, the comparator output steps
     high, the relay pulls in and the valve opens; then the hand leaves and everything switches off. Starts mid-wash at t = 0. ---- */
  const PER = 8, TH = 3.0;
  const handAt = t => { const u = ((t + 1.5) % PER + PER) % PER; return u < 1 ? ease(u) : u < 4.5 ? 1 : u < 5.5 ? 1 - ease(u - 4.5) : 0; };
  const svAt = t => 1.2 + 2.6 * handAt(t);                      // sensor voltage, 1.2 V (no hand) to 3.8 V (hand)
  const demo = () => { const h = handAt(now()), sv = 1.2 + 2.6 * h; return { h, sv, out: sv > TH ? 1 : 0, on: ease((h - 0.62) / 0.14) }; };
  // a small scope: the last 8 s of a 0…1 signal of time, scrolling left (no numbers)
  const scope = (ctx, x, y, w, h, f, col = '#7fe0a0') => { const tt = now(); ctx.fillStyle = '#10233f'; U.rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 80; k++) { const px = x + 8 + k / 80 * (w - 16), py = y + h - 8 - (h - 16) * f(tt - 8 + k / 10); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
  const outAt = t => svAt(t) > TH ? 1 : 0, onAt = t => ease((handAt(t) - 0.62) / 0.14);

  /* ---- circuit symbols ---- */
  const resV = (ctx, x, y0, y1, col = INK) => { const a = y0 + (y1 - y0) * 0.22, b = y1 - (y1 - y0) * 0.22; line(ctx, x, y0, x, a, col, 3); line(ctx, x, b, x, y1, col, 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(x - 10, a, 20, b - a); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x - 10, a, 20, b - a); };
  const resH = (ctx, x0, x1, y, col = INK) => { const a = x0 + (x1 - x0) * 0.22, b = x1 - (x1 - x0) * 0.22; line(ctx, x0, y, a, y, col, 3); line(ctx, b, y, x1, y, col, 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(a, y - 10, b - a, 20); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(a, y - 10, b - a, 20); };
  // comparator: triangle from x to x + 84 around y; + input at y − 22, − input at y + 22, output at x + 84
  const comp = (ctx, x, y) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + 84, y); ctx.lineTo(x, y + 46); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); txt(ctx, '+', x + 12, y - 16, INK, 20, 'center'); txt(ctx, '−', x + 12, y + 29, INK, 22, 'center');
    return { p:[x, y - 22], n:[x, y + 22], o:[x + 84, y] }; };
  // NPN transistor in a circle: base from the left, collector up, emitter down (arrow pointing out)
  const npn = (ctx, x, y) => { circ(ctx, x, y, 24, '#fff', INK, 2.5); line(ctx, x - 8, y - 14, x - 8, y + 14, INK, 4); line(ctx, x - 30, y, x - 8, y, INK, 3);
    line(ctx, x - 8, y - 6, x + 10, y - 18, INK, 3); line(ctx, x + 10, y - 18, x + 10, y - 34, INK, 3);
    line(ctx, x - 8, y + 6, x + 10, y + 18, INK, 3); line(ctx, x + 10, y + 18, x + 10, y + 34, INK, 3); arrow(ctx, x - 2, y + 10, x + 9, y + 18, INK, 2);
    return { b:[x - 30, y], c:[x + 10, y - 34], e:[x + 10, y + 34] }; };
  // relay coil (bumps) with its iron core line beside it
  const coilV = (ctx, x, y0, y1, col = INK) => { const n = 5, s = (y1 - y0 - 16) / n; line(ctx, x, y0, x, y0 + 8, col, 3); line(ctx, x, y1 - 8, x, y1, col, 3);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < n; i++) ctx.arc(x, y0 + 8 + s * (i + 0.5), s / 2, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    line(ctx, x + s / 2 + 8, y0 + 6, x + s / 2 + 8, y1 - 6, DARK, 3); line(ctx, x + s / 2 + 13, y0 + 6, x + s / 2 + 13, y1 - 6, DARK, 3); };
  // diode pointing up (cathode bar at the top)
  const diodeV = (ctx, x, y0, y1, col = INK) => { const m = (y0 + y1) / 2; line(ctx, x, y0, x, m - 10, col, 3); line(ctx, x, m + 10, x, y1, col, 3);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, m - 10); ctx.lineTo(x - 12, m + 10); ctx.lineTo(x + 12, m + 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, x - 13, m - 10, x + 13, m - 10, col, 3); };
  // relay changeover contact: pivot (COM) at (x, y); blade swings up to the NO contact when on (0…1)
  const contact = (ctx, x, y, on) => { const a = -0.42 * on + 0.1 * (1 - on); dot(ctx, x, y, INK, 5); dot(ctx, x + 56, y - 22, INK, 5);
    line(ctx, x, y, x + 54 * Math.cos(a), y + 54 * Math.sin(a), INK, 3.5); return { com:[x, y], no:[x + 56, y - 22] }; };
  // a ready-made low-voltage adapter: closed box, output terminals only
  const supply = (ctx, x, y, w, h, s) => { ctx.fillStyle = '#eceff5'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    txt(ctx, s, x + w / 2, y + h / 2 + 7, INK, 20, 'center'); txt(ctx, '+', x + w - 10, y - 4, RED, 16, 'center'); txt(ctx, '−', x + 10, y - 4, INK, 18, 'center'); };

  /* ---- the IR reflective sensor head, the hand and the beam ---- */
  const head = (ctx, x, y, s = 1) => { ctx.fillStyle = '#2f3445'; U.rr(ctx, x - 22 * s, y - 8 * s, 44 * s, 16 * s, 5 * s); ctx.fill();
    circ(ctx, x - 10 * s, y + 2 * s, 5 * s, '#7a2a2a', '#c9cfdc', 1.2); circ(ctx, x + 10 * s, y + 2 * s, 5 * s, '#15171d', '#c9cfdc', 1.2); };
  const hand = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = SLEEVE; U.rr(ctx, -120, -15, 74, 30, 8); ctx.fill(); ctx.fillStyle = '#4a6aa8'; ctx.fillRect(-52, -16, 8, 32);
    ctx.fillStyle = SKIN; U.rr(ctx, -48, -12, 58, 26, 12); ctx.fill();
    for (let i = 0; i < 4; i++) { U.rr(ctx, 2, -11 + i * 6.4, 30 - Math.abs(i - 1.3) * 4, 6, 3); ctx.fill(); }
    ctx.save(); ctx.translate(-8, -10); ctx.rotate(-0.5); U.rr(ctx, 0, -4, 24, 8, 4); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#b9805f'; ctx.lineWidth = 1.2; U.rr(ctx, -48, -12, 58, 26, 12); ctx.stroke(); ctx.restore(); };
  // calm IR beam: dashes drift down from the LED, and back up from the hand while one is there (pulse about once a second)
  const beam = (ctx, x, y0, y1, refl) => { const t = now(), a = 0.35 + 0.2 * Math.sin(t * TAU * 0.9);
    ctx.save(); ctx.setLineDash([7, 7]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(214,60,60,' + a.toFixed(2) + ')'; ctx.lineDashOffset = -t * 26;
    [-14, -10, -6].forEach(d => { ctx.beginPath(); ctx.moveTo(x - 10, y0); ctx.lineTo(x - 10 + d, y1); ctx.stroke(); });
    if (refl > 0.02) { ctx.strokeStyle = 'rgba(214,60,60,' + (a * refl).toFixed(2) + ')'; ctx.lineDashOffset = t * 26;
      [6, 10].forEach(d => { ctx.beginPath(); ctx.moveTo(x + 10 + d, y1); ctx.lineTo(x + 10, y0); ctx.stroke(); }); }
    ctx.restore(); };

  /* ---- the basin and tap, local frame 240 × 380 (counter top y 250, nozzle (110, 70), sensor (150, 62), valve (200, 315)).
     S = { h, on } from the demo; o.q puts a '?' on the valve. Returns the valve's wire points in canvas coordinates. ---- */
  const sink = (ctx, ox, oy, S, o = {}) => { const t = now(); ctx.save(); ctx.translate(ox, oy);
    // wall tiles and counter
    ctx.fillStyle = '#f3f5fa'; ctx.fillRect(0, 0, 240, 250); ctx.strokeStyle = '#e1e5ee'; ctx.lineWidth = 1;
    for (let y = 40; y < 250; y += 40) line(ctx, 0, y, 240, y, '#e1e5ee', 1);
    ctx.fillStyle = '#d9dee8'; ctx.fillRect(0, 250, 240, 14); ctx.fillStyle = '#e9ecf2'; ctx.fillRect(0, 264, 240, 116);
    // basin bowl
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(30, 250); ctx.quadraticCurveTo(110, 330, 190, 250); ctx.closePath(); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.stroke();
    // supply pipe from below, the valve, up into the tap body
    pipe(ctx, [[200, 380], [200, 332]], PIPE, 10); pipe(ctx, [[200, 298], [200, 262]], PIPE, 10);
    ctx.fillStyle = '#8b93a6'; U.rr(ctx, 178, 296, 44, 38, 6); ctx.fill(); ctx.fillStyle = '#4b5263'; U.rr(ctx, 186, 280, 28, 18, 4); ctx.fill();
    if (o.q) txt(ctx, '?', 200, 322, '#fff', 20, 'center');
    if (S.on > 0.02) dots(ctx, [[200, 380], [200, 262]], 50, 'rgba(214,236,255,' + S.on.toFixed(2) + ')', 4, 1, 2.6);
    // tap body and spout
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 190, 40, 20, 212, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 100, 36, 110, 18, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#aab1c1'; ctx.fillRect(102, 54, 16, 10);
    head(ctx, 150, 60);
    // where the hand is: palm spans about x − 48 … x + 32 at y 150
    const hx = -90 + 210 * S.h, hy = 150 + 3 * Math.sin(t * 1.7);
    beam(ctx, 150, 66, hy - 12, S.h > 0.55 ? (S.h - 0.55) / 0.45 : 0);
    // water: a stream from the nozzle onto the hand (or the basin) while the valve is open
    if (S.on > 0.02) { const end = hx + 32 > 110 && hx - 48 < 110 ? hy - 12 : 292; ctx.save(); ctx.globalAlpha = S.on;
      ctx.fillStyle = 'rgba(120,175,235,.55)'; ctx.fillRect(104, 64, 12, end - 64); ctx.setLineDash([9, 8]); ctx.lineDashOffset = -t * 90; line(ctx, 110, 64, 110, end, '#e7f3ff', 3); ctx.setLineDash([]);
      if (end < 200) for (let k = 0; k < 3; k++) { const f = (t * 1.3 + k / 3) % 1; dot(ctx, 92 + k * 18, hy + 14 + f * 120, 'rgba(96,160,226,' + (0.8 - 0.6 * f).toFixed(2) + ')', 3); }
      ctx.restore(); }
    hand(ctx, hx, hy);
    ctx.restore(); return { a:[ox + 222, oy + 306], b:[ox + 222, oy + 324], head:[ox + 150, oy + 60] }; };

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
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the sink on the demo cycle, the potentiometer divider with a voltmeter on the wiper (needle = slider),
  // and a trace of the sensor voltage with the threshold line drawn at the slider value
  const r1 = (ctx, v) => { const S = demo(); sink(ctx, 20, 120, S); tag(ctx, 'IR reflective sensor', 192, 180, 232, 132, 'r', 200);
    const x = 330, yt = 150, yb = 480, w0 = 216, w1 = 412, yw = w0 + (w1 - w0) * 0.4;
    line(ctx, 300, yt, 500, yt, INK, 3); line(ctx, 300, yb, 500, yb, INK, 3); txt(ctx, '5 V', 296, yt + 6, INK, 18, 'right'); txt(ctx, '0 V', 296, yb + 6, INK, 18, 'right');
    line(ctx, x, yt, x, w0, INK, 3); line(ctx, x, w1, x, yb, INK, 3); ctx.fillStyle = '#fff'; ctx.fillRect(x - 12, w0, 24, w1 - w0); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x - 12, w0, 24, w1 - w0);
    arrow(ctx, x + 44, yw, x + 14, yw, INK, 3); txt(ctx, 'R₁ = 4 kΩ', x - 18, (w0 + yw) / 2 + 6, INK, 16, 'right'); txt(ctx, 'R₂ = 6 kΩ', x - 18, (yw + w1) / 2 + 6, INK, 16, 'right');
    tag(ctx, 'potentiometer', x + 12, w1 - 12, 352, 446, 'r', 110);
    // voltmeter from the wiper to 0 V
    const mx = 482, my = 330, R = 42; line(ctx, x + 44, yw, mx, yw, INK, 2); line(ctx, mx, yw, mx, my - R, INK, 2); line(ctx, mx, my + R, mx, yb, INK, 2);
    circ(ctx, mx, my, R, '#fff', INK, 3); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my + 10, 32, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    for (let k = 0; k <= 5; k++) { const an = Math.PI * 1.15 + k / 5 * Math.PI * 0.7; line(ctx, mx + 28 * Math.cos(an), my + 10 + 28 * Math.sin(an), mx + 35 * Math.cos(an), my + 10 + 35 * Math.sin(an), SOFT, 2); }
    const an = Math.PI * 1.15 + Math.max(0, Math.min(5, v)) / 5 * Math.PI * 0.7; line(ctx, mx, my + 10, mx + 33 * Math.cos(an), my + 10 + 33 * Math.sin(an), RED, 3); dot(ctx, mx, my + 10, INK, 4);
    txt(ctx, 'V', mx, my + 34, INK, 16, 'center');
    // trace of the sensor voltage over the last 8 s; the dashed line is the threshold set on the slider
    const sx = 540, sw = 380, sy0 = 250, sh = 180, Y = u => sy0 + sh - u / 5 * sh, tt = now();
    ctx.fillStyle = '#10233f'; U.rr(ctx, sx - 12, sy0 - 14, sw + 24, sh + 34, 10); ctx.fill();
    [0, 1, 2, 3, 4, 5].forEach(k => line(ctx, sx, Y(k), sx + sw, Y(k), 'rgba(255,255,255,0.12)', 1)); txt(ctx, '5 V', sx + 2, Y(5) + 14, '#c9d3e6', 12); txt(ctx, '0 V', sx + 2, Y(0) - 4, '#c9d3e6', 12);
    ctx.strokeStyle = '#7fe0a0'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 96; k++) { const px = sx + k / 96 * sw, py = Y(svAt(tt - 8 + k / 12)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    ctx.setLineDash([8, 6]); line(ctx, sx, Y(Math.max(0, Math.min(5, v))), sx + sw, Y(Math.max(0, Math.min(5, v))), '#ffd27f', 2.5); ctx.setLineDash([]);
    txt(ctx, T('sensor voltage'), sx, sy0 + sh + 46, '#2c7a4f', 15); txt(ctx, '- - ' + T('threshold'), sx + sw, sy0 + sh + 46, ORG, 15, 'right'); };

  // R2: inputs swapped: the sensor feeds the − input, the potentiometer's 3.0 V feeds the + input; the output is unknown
  const r2 = ctx => { const t = now(), hy = 262 + 4 * Math.sin(t * 1.4);
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 30, 126, 170, 22, 9); ctx.fill(); head(ctx, 110, 158, 1.6);
    beam(ctx, 110, 168, hy - 16, 1); hand(ctx, 120, hy, 1.15); tag(ctx, 'IR reflective sensor', 150, 158, 214, 130, 'r', 220);
    const c = comp(ctx, 320, 400), xp = 250, w0 = 196, w1 = 330, yw = w0 + (w1 - w0) * 0.4;
    line(ctx, xp, 150 + 30, xp, w0, INK, 3); line(ctx, xp, w1, xp, 360, INK, 3); txt(ctx, '5 V', xp, 172, INK, 16, 'center');
    ctx.fillStyle = '#fff'; ctx.fillRect(xp - 11, w0, 22, w1 - w0); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(xp - 11, w0, 22, w1 - w0); line(ctx, xp - 14, 360, xp + 14, 360, INK, 3);
    arrow(ctx, xp + 40, yw, xp + 13, yw, INK, 3); poly(ctx, [[xp + 40, yw], [290, yw], [290, c.p[1]], c.p]); tag(ctx, 'potentiometer', xp + 11, w0 + 20, 300, 214, 'r', 150);
    txt(ctx, '3.0 V', 298, 322, VIO, 17, 'left');
    // sensor cable round the left and under to the − input
    poly(ctx, [[86, 158], [46, 158], [46, 470], [290, 470], [290, c.n[1]], c.n], WIRE, 3); txt(ctx, '3.8 V', 170, 462, VIO, 17, 'center');
    tag(ctx, 'comparator', 360, 430, 360, 486, 'r', 140);
    line(ctx, c.o[0], c.o[1], 456, c.o[1], INK, 3); circ(ctx, 474, c.o[1], 18, '#fff', VIO, 2.5); txt(ctx, '?', 474, c.o[1] + 7, VIO, 20, 'center'); };

  // R3: comparator output (high) → ammeter → R_B → NPN base; the collector carries the relay coil current. Needle = slider
  const r3 = (ctx, v) => { const c = comp(ctx, 80, 300); line(ctx, 40, c.p[1], c.p[0], c.p[1], INK, 3); line(ctx, 40, c.n[1], c.n[0], c.n[1], INK, 3);
    tag(ctx, 'comparator', 110, 330, 70, 384, 'r', 140);
    const q = npn(ctx, 470, 300), yb = 470, yr = 130; line(ctx, c.o[0], 300, 210, 300, INK, 3); txt(ctx, '5 V', 186, 288, VIO, 18, 'center');
    // ammeter in the base lead
    const ax = 240; circ(ctx, ax, 300, 30, '#fff', INK, 3); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax, 308, 20, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    const an = Math.PI * 1.15 + Math.max(0, Math.min(10, v)) / 10 * Math.PI * 0.7; line(ctx, ax, 308, ax + 21 * Math.cos(an), 308 + 21 * Math.sin(an), RED, 3); dot(ctx, ax, 308, INK, 3); txt(ctx, 'mA', ax, 324, INK, 12, 'center');
    line(ctx, 270, 300, 300, 300, INK, 3); resH(ctx, 300, 420, 300); line(ctx, 420, 300, q.b[0], 300, INK, 3); txt(ctx, 'R_B = 1 kΩ', 360, 280, INK, 16, 'center');
    tag(ctx, 'NPN transistor', 494, 316, 540, 344, 'r', 140);
    // V_BE across base and emitter
    ctx.setLineDash([4, 4]); poly(ctx, [[q.b[0] + 4, 312], [q.b[0] + 4, 352], [q.e[0], 352]], VIO, 1.5); ctx.setLineDash([]); txt(ctx, 'V_BE = 0.7 V', q.b[0] - 6, 372, VIO, 15, 'right');
    // emitter to 0 V; collector up through the relay coil to +5 V, with the flyback diode beside it
    line(ctx, q.e[0], q.e[1], q.e[0], yb, INK, 3); line(ctx, 60, yb, 620, yb, INK, 3); txt(ctx, '0 V', 52, yb + 6, INK, 16, 'right');
    line(ctx, 420, yr, 620, yr, INK, 3); txt(ctx, '5 V', 412, yr + 6, INK, 16, 'right');
    line(ctx, q.c[0], q.c[1], q.c[0], 236, INK, 3); coilV(ctx, q.c[0], 150, 236); line(ctx, q.c[0], yr, q.c[0], 150, INK, 3);
    line(ctx, q.c[0], 244, 560, 244, INK, 3); line(ctx, q.c[0], 142, 560, 142, INK, 3); diodeV(ctx, 560, 142, 244); tag(ctx, 'relay', q.c[0] - 6, 196, 452, 200, 'l', 90);
    // current: base current along the base lead, collector current down through the coil (both steady: the output is high)
    dots(ctx, [[c.o[0], 300], [q.b[0], 300]], 40, ORG, 5);
    dots(ctx, [[q.c[0], yr], [q.c[0], 150], [q.c[0], 236], [q.c[0], q.c[1]], [q.c[0], q.e[1]], [q.c[0], yb]], 60, ORG, 7);
    data(ctx, ['V_out = 5 V', 'R_B = 1 kΩ', 'V_BE = 0.7 V'], 716, 250); };

  // R4: the relay opened up: coil on an iron core, hinged armature with a spring, contacts switching the valve;
  // the transistor below switches it on the demo cycle. Dot speed in the coil follows the slider
  const r4 = (ctx, v) => { const S = demo(), on = S.on, t = now(), cx = 300, y0 = 190, y1 = 380, iv = Math.max(0, Math.min(150, v));
    // iron yoke: core up the middle, a base plate, and a back leg up to the hinge
    ctx.fillStyle = '#8f96a6'; ctx.fillRect(cx - 14, y0 - 10, 28, y1 - y0 + 10); ctx.fillRect(cx - 14, y1, 150, 18); ctx.fillRect(cx + 118, y0 - 6, 18, y1 - y0 + 24);
    // flux loop (dashed, drifting) round core, plate, back leg and armature, strong while the coil is on
    ctx.save(); ctx.globalAlpha = 0.15 + 0.65 * on; ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = VIO; ctx.lineWidth = 2;
    U.rr(ctx, cx - 4, y0 - 2, 132, y1 - y0 + 12, 10); ctx.stroke(); ctx.restore();
    // coil windings
    ctx.fillStyle = WIRE; U.rr(ctx, cx - 40, y0 + 20, 80, y1 - y0 - 40, 8); ctx.fill();
    for (let y = y0 + 26; y < y1 - 22; y += 9) line(ctx, cx - 38, y, cx + 38, y + 4, '#9b5520', 2);
    txt(ctx, '70 Ω', cx, y1 - 60, '#fff', 18, 'center');
    // armature hinged on the back leg; its free end lifts (spring) when off and is pulled flat onto the core when on
    const hx = cx + 127, hy = y0 - 10, d = 0.14 * (1 - on), L = 190, ax = hx - L * Math.cos(d), ay = hy - L * Math.sin(d);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.PI + d); ctx.fillStyle = '#6f7789'; ctx.fillRect(0, -7, L, 14); ctx.restore(); dot(ctx, hx, hy, DARK, 6);
    const sx = cx + 70, sy = hy - Math.tan(d) * (hx - sx) - 7, sp = [[sx, sy]]; for (let k = 1; k <= 8; k++) sp.push([sx + (k % 2 ? 7 : -7), sy - k * (sy - 128) / 9]); sp.push([sx, 128]);
    poly(ctx, sp, '#7d8496', 2); ctx.fillStyle = DARK; ctx.fillRect(sx - 18, 120, 36, 8);
    // contacts: one on the armature tip, a fixed one under it; their wires go off to the valve circuit
    dot(ctx, ax + 4, ay + 9, '#d9b44a', 5); ctx.fillStyle = '#7d8496'; ctx.fillRect(ax, hy + 18, 8, 22); dot(ctx, ax + 4, hy + 16, '#d9b44a', 5);
    line(ctx, ax, hy + 30, 60, hy + 30, '#9aa1b2', 3); line(ctx, hx + 9, hy, 560, hy, '#9aa1b2', 3);
    tag(ctx, 'relay', cx + 90, hy - 4, 470, 236, 'r', 100); tag(ctx, 'coil', cx + 38, y0 + 130, 470, 320, 'r', 100);
    // electrical: 5 V into the coil, out through the transistor to 0 V
    poly(ctx, [[130, 470], [130, 250], [cx - 40, 250]], INK, 3); circ(ctx, 130, 476, 6, '#fff', INK, 2.5); txt(ctx, '5 V', 118, 482, INK, 18, 'right');
    const q = npn(ctx, 190, 430); poly(ctx, [[cx - 40, 320], [200, 320], q.c], INK, 3); line(ctx, q.e[0], q.e[1], q.e[0], 500, INK, 3); txt(ctx, '0 V', q.e[0] + 12, 506, INK, 16);
    line(ctx, 142, 430, q.b[0], 430, INK, 3); dot(ctx, 142, 430, INK, 4);
    dots(ctx, [[130, 470], [130, 250], [cx - 40, 250], [cx - 40, 320], [200, 320], q.c, q.e, [q.e[0], 500]], 10 + iv * 0.9, ORG, 8, on);
    txt(ctx, '5 V ÷ 70 Ω', 716, 250, VIO, 18); txt(ctx, T('comparator') + ': 20 mA', 716, 280, SOFT, 16); };

  // R5: the solenoid valve on the supply pipe, fed from the 12 V adapter through the relay contacts; the bar shows the slider's power
  const r5 = (ctx, v) => { const S = demo(), on = S.on, t = now();
    supply(ctx, 50, 150, 120, 60, '12 V'); const k = contact(ctx, 250, 190, on); tag(ctx, 'relay', 266, 196, 240, 236, 'r', 100);
    poly(ctx, [[160, 150], [160, 132], [214, 132], [214, k.com[1]], k.com], RED, 3); poly(ctx, [k.no, [346, k.no[1]], [346, 250], [380, 250], [380, 268]], RED, 3);
    poly(ctx, [[60, 150], [60, 118], [420, 118], [420, 268]], INK, 3); txt(ctx, '0.5 A', 430, 200, VIO, 18);
    scope(ctx, 480, 140, 180, 70, onAt, ORG);
    dots(ctx, [[160, 150], [160, 132], [214, 132], [214, k.com[1]], k.com, k.no, [346, k.no[1]], [346, 250], [380, 250], [380, 268]], 40, ORG, 7, on);
    // pipe with water flowing while the valve is open
    pipe(ctx, [[40, 400], [660, 400]], PIPE, 30); pipe(ctx, [[40, 400], [660, 400]], '#e7eef8', 22);
    ctx.fillStyle = 'rgba(96,160,226,.55)'; ctx.fillRect(40, 390, 300, 20); ctx.fillStyle = 'rgba(96,160,226,' + (0.15 + 0.4 * on).toFixed(2) + ')'; ctx.fillRect(460, 390, 200, 20);
    dots(ctx, [[460, 400], [660, 400]], 70, '#fff', 6, on, 3); dots(ctx, [[40, 400], [340, 400]], 70, '#fff', 8, on, 3);
    ctx.fillStyle = '#8b93a6'; U.rr(ctx, 330, 360, 140, 80, 12); ctx.fill(); ctx.fillStyle = '#4b5263'; U.rr(ctx, 350, 268, 100, 92, 10); ctx.fill();
    for (let y = 282; y < 350; y += 10) line(ctx, 358, y, 442, y + 3, '#6b7384', 2);
    tag(ctx, 'solenoid valve', 450, 300, 490, 330, 'r', 150);
    // power bar 0–20 W (the student's value)
    const bx = 790, by0 = 470, bh = 220, P = Math.max(0, Math.min(20, v)); ctx.fillStyle = '#fff'; U.rr(ctx, bx - 22, by0 - bh, 44, bh, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(232,116,60,.75)'; U.rr(ctx, bx - 18, by0 - 4 - (bh - 8) * P / 20, 36, (bh - 8) * P / 20, 6); if (P > 0.05) ctx.fill();
    [0, 5, 10, 15, 20].forEach(w => { const y = by0 - 4 - (bh - 8) * w / 20; line(ctx, bx + 22, y, bx + 30, y, INK, 2); txt(ctx, w + ' W', bx + 36, y + 5, SOFT, 14); }); };

  // R6: an ordinary tap runs the whole minute; the sensor tap runs only while the hand is under it (the first 20 s).
  // Both jugs fill on the loop (6 s on screen = 60 s); the third jug shows the slider's litres
  const jug = (ctx, x, y, w, h, f) => { ctx.fillStyle = 'rgba(96,160,226,.6)'; if (f > 0.005) ctx.fillRect(x + 3, y + h - (h - 4) * f - 2, w - 6, (h - 4) * f);
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.stroke(); };
  const dial = (ctx, x, y, R, u) => { circ(ctx, x, y, R, '#fff', DARK, 2.5); for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + k * TAU / 12; line(ctx, x + (R - 6) * Math.cos(a), y + (R - 6) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, k % 3 ? 1.5 : 2.5); }
    const a = -Math.PI / 2 + u * TAU; line(ctx, x, y, x + (R - 8) * Math.cos(a), y + (R - 8) * Math.sin(a), RED, 2.5); dot(ctx, x, y, DARK, 3); };
  const r6 = (ctx, v) => { const t = now(), L = 6, u = (((t + 5.4) % L) + L) % L / L, drain = u > 0.93 ? 1 - (u - 0.93) / 0.07 : 1;
    [[60, 'ordinary tap', 1], [330, 'sensor tap', 1 / 3]].forEach(([x, lab, run]) => { const open = u < run;
      ctx.fillStyle = '#c9cfdc'; U.rr(ctx, x + 110, 140, 18, 70, 6); ctx.fill(); U.rr(ctx, x + 40, 134, 88, 16, 7); ctx.fill(); ctx.fillStyle = '#aab1c1'; ctx.fillRect(x + 42, 150, 14, 8);
      if (run < 1) { head(ctx, x + 80, 156, 0.8); if (open) hand(ctx, x + 70, 236 + 2 * Math.sin(t * 2), 0.8); }
      if (open) { ctx.fillStyle = 'rgba(120,175,235,.55)'; ctx.fillRect(x + 43, 158, 12, run < 1 ? 66 : 170); ctx.setLineDash([9, 8]); ctx.lineDashOffset = -t * 90; line(ctx, x + 49, 158, x + 49, run < 1 ? 224 : 328, '#e7f3ff', 3); ctx.setLineDash([]);
        if (run < 1) for (let k = 0; k < 3; k++) { const f = (t * 1.3 + k / 3) % 1; dot(ctx, x + 30 + k * 18, 248 + f * 80, 'rgba(96,160,226,' + (0.8 - 0.6 * f).toFixed(2) + ')', 3); } }
      jug(ctx, x, 330, 110, 140, 0.9 * Math.min(u, run) * drain); dial(ctx, x + 190, 210, 34, u);
      txt(ctx, T(lab), x + 55, 500, INK, 16, 'center'); });
    // saved water (student's value) in a jug with a 0–10 L scale
    const jx = 760, jy = 236, jw = 90, jh = 220, f = Math.max(0, Math.min(10, v)) / 10; jug(ctx, jx, jy, jw, jh, f);
    for (let k = 0; k <= 10; k += 2) { const y = jy + jh - 2 - (jh - 4) * k / 10; line(ctx, jx + jw, y, jx + jw + 8, y, DARK, 2); txt(ctx, k + ' L', jx + jw + 12, y + 5, SOFT, 13); }
    txt(ctx, T('water saved'), jx + jw / 2, 500, VIO, 16, 'center'); };

  // R7: the coil with a diode across it, switched by the transistor on the demo cycle; current dots run while the coil is on
  const r7 = ctx => { const S = demo(), on = S.on, x = 210, yr = 140, yb = 470;
    line(ctx, 60, yr, 470, yr, INK, 3); txt(ctx, '+5 V', 56, yr + 6, RED, 17, 'right'); line(ctx, 60, yb, 470, yb, INK, 3); txt(ctx, '0 V', 56, yb + 6, INK, 17, 'right');
    line(ctx, x, yr, x, 168, INK, 3); coilV(ctx, x, 168, 300); const q = npn(ctx, x - 10, 368); line(ctx, x, 300, x, q.c[1], INK, 3); line(ctx, q.e[0], q.e[1], q.e[0], yb, INK, 3);
    line(ctx, x, 160, 300, 160, INK, 3); line(ctx, x, 308, 300, 308, INK, 3); diodeV(ctx, 300, 160, 308); dot(ctx, x, 160, INK, 5); dot(ctx, x, 308, INK, 5);
    tag(ctx, 'diode', 312, 234, 330, 230, 'r', 120); tag(ctx, 'coil', x - 12, 234, 140, 214, 'l', 70); tag(ctx, 'NPN transistor', q.e[0] + 20, 380, 250, 420, 'r', 150);
    // base drive from the comparator (shown as a small triangle) through R_B
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(30, 340); ctx.lineTo(72, 368); ctx.lineTo(30, 396); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    resH(ctx, 72, 170, 368); line(ctx, 170, 368, q.b[0], 368, INK, 3);
    scope(ctx, 26, 404, 150, 52, outAt);
    // relay contact beside the coil, linked to it, clicking on the demo cycle
    ctx.setLineDash([5, 5]); line(ctx, x + 40, 234, 398, 292 - 6 * on, SOFT, 2); ctx.setLineDash([]); contact(ctx, 370, 300, on); tag(ctx, 'relay', 398, 312, 420, 348, 'r', 80);
    // coil current in the main path only while the coil is on (shown fading out at switch-off)
    dots(ctx, [[x, yr], [x, 168], [x, 300], [x, q.c[1]], [q.e[0], q.e[1]], [q.e[0], yb]], 60, ORG, 7, on); };

  // R8: the basin on the demo cycle, with the valve type unknown ('?'), the 12 V adapter and the relay box
  const r8 = ctx => { const S = demo(), p = sink(ctx, 24, 120, S, { q:true }); tag(ctx, 'solenoid valve', 224, 410, 296, 496, 'r', 180);
    supply(ctx, 340, 370, 120, 56, '12 V'); ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 340, 230, 120, 62, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    const k = contact(ctx, 368, 272, S.on); line(ctx, 340, 262, 352, 262, INK, 3); poly(ctx, [[352, 262], [352, 272], k.com], INK, 3); poly(ctx, [k.no, [444, 250], [444, 262], [460, 262]], INK, 3);
    txt(ctx, T('relay'), 400, 222, '#4a4f63', 14, 'center');
    poly(ctx, [p.a, [300, p.a[1]], [300, 262], [340, 262]], RED, 3); poly(ctx, [[460, 262], [480, 262], [480, 350], [450, 350], [450, 370]], RED, 3);
    poly(ctx, [p.b, [320, p.b[1]], [320, 350], [350, 350], [350, 370]], INK, 3);
    tag(ctx, 'IR reflective sensor', p.head[0] + 22, p.head[1], 300, 150, 'r', 150); };

  /* ================= H103 · The automatic tap ================= */
  G('w-chip')('H103', 'hstap', '🚰', 'Automatic Tap Circuit', 'Sensor → Comparator → Transistor → Relay → Valve',
    'A touch-free tap is a chain of simple stages. An <b>IR reflective sensor</b> (an infrared LED beside a phototransistor) picks up light bounced back by a hand, so its output voltage rises. A <b>comparator</b> compares that voltage with a <b>threshold</b> from a potentiometer divider, V = V_s × R₂ ÷ (R₁ + R₂); its output is only <b>high</b> (when the + input is above the − input) or <b>low</b>. The output drives an <b>NPN transistor</b> through a base resistor, I_B = (V − 0.7) ÷ R_B, and the transistor switches the <b>relay</b> coil current, which a comparator pin could not supply. A <b>flyback diode</b> across the coil protects the transistor. The relay switches a 12 V <b>solenoid valve</b> (P = V × I); a <b>normally-closed</b> valve shuts by itself when the power goes. The 12 V and 5 V must come from a ready-made, safety-approved mains adapter fitted by a qualified person: students build and test only the low-voltage side.',
    'V_th = V_s × R₂ ÷ (R₁ + R₂)      output high when V₊ > V₋      I_B = (V_out − 0.7) ÷ R_B      I = V ÷ R      P = V × I      water = flow rate × time',
    'Divider: the bottom part of the track gets its share R₂ ÷ (R₁ + R₂) of the supply. Comparator: only ask whether the + input is above the − input. Base current: take the 0.7 V off before dividing by R_B. Change seconds into minutes (÷ 60) before using L/min.',
    'Point a phone camera at the front of a TV remote and press a button: the camera shows the invisible infrared LED flashing, the same kind of light a tap sensor sends out.',
    [ pic('Set the threshold', 'The comparator\'s threshold comes from a potentiometer across the <b>5 V</b> supply. Its wiper splits the track into <b>R₁ = 4 kΩ</b> above and <b>R₂ = 6 kΩ</b> below. Set the threshold voltage at the wiper.', 3, [0, 5, 0.1, 'threshold (V)'],
        'V = V_s × R₂ ÷ (R₁ + R₂) = 5 × 6 ÷ (4 + 6) = 5 × 0.6 = 3.0 V. Turning the knob changes the split, which makes the tap more or less sensitive.', r1),
      chp('Inputs swapped', 'A student wires the sensor to the comparator\'s <b>−</b> input and the <b>3.0 V</b> threshold to its <b>+</b> input. A hand is under the tap and the sensor gives <b>3.8 V</b>. What is the comparator output?', ['High (about 5 V)', 'Low (about 0 V)', '3.8 V, a copy of the input', '0.8 V, the difference'], 2,
        'The output is high only when + is above −. Here + is 3.0 V and − is 3.8 V, so the output is low (about 0 V): the tap would run with no hand and stop when a hand comes, so the inputs must be swapped back. A comparator never copies or scales its inputs; its output is only high or low.', r2),
      pic('Base current', 'When a hand is seen, the comparator output goes high to <b>5 V</b>. It feeds the base of the NPN transistor through <b>R_B = 1 kΩ</b>, and the base–emitter junction takes <b>0.7 V</b>. Set the base current in mA.', 4.3, [0, 10, 0.1, 'base current (mA)'],
        'I_B = (5 − 0.7) ÷ 1 kΩ = 4.3 V ÷ 1000 Ω = 0.0043 A = 4.3 mA. The 0.7 V across the junction is not across the resistor, so it is taken off first.', r3),
      pic('Relay coil current', 'The relay coil is rated <b>5 V</b> and has a resistance of <b>70 Ω</b>. A comparator pin can give only about <b>20 mA</b>. Set the coil current, to the nearest mA.', 71, [0, 150, 1, 'coil current (mA)'],
        'I = V ÷ R = 5 ÷ 70 ≈ 0.071 A = 71 mA, more than three times the 20 mA a comparator pin can give. So the transistor carries the coil current: its 4.3 mA base current switches about 71 mA, a gain of about 17.', r4),
      pic('Valve power', 'When the relay closes, the solenoid valve gets <b>12 V</b> and draws <b>0.5 A</b>. Set the power its coil uses.', 6, [0, 20, 0.5, 'power (W)'],
        'P = V × I = 12 × 0.5 = 6 W, about as much as a small LED bulb, and only for the seconds the water runs.', r5),
      pic('Water saved', 'An ordinary tap gives <b>6 L/min</b> and stays open for <b>60 s</b> while someone washes their hands. The sensor tap runs only while the hands are under it: <b>20 s</b>. Set the water saved, in litres.', 4, [0, 10, 0.5, 'water saved (L)'],
        'The tap is open 60 − 20 = 40 s less. 40 s = 40 ÷ 60 = 2/3 min, and 6 × 2/3 = 4 L saved (6 L used before, 2 L now).', r6),
      chp('Diode across the coil', 'A diode sits across the relay coil, pointing towards <b>+5 V</b>, so no current flows through it while the coil is on. What is it for?', ['Lets the coil run on AC', 'Makes the relay click on faster', 'Carries the coil\'s switch-off surge', 'Glows to show the relay is on'], 3,
        'When the transistor switches off, the coil\'s magnetic field collapses and the coil tries to keep its 71 mA flowing. With no path it makes a voltage spike big enough to destroy the transistor; the diode gives the current a loop to die away in. It is called a flyback diode.', r7),
      chp('Which valve?', 'A solenoid valve can be <b>normally open</b> (open with no power) or <b>normally closed</b> (shut with no power). The tap must never be left running in a power cut. Which valve should be fitted?', ['Normally open', 'Normally closed', 'Either: it makes no difference', 'Normally open, with a bigger supply'], 2,
        'A normally-closed valve needs its 12 V to open, so water flows only while the circuit holds it open; in a power cut its spring shuts it. It also uses power only for the seconds the tap runs.', r8) ]);
})();
