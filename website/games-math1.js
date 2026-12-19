/* ================= MATHS · shared helpers ================= */
window.MA = (() => {
  // reconfigure a slider for the current round (label, range, step, value)
  function cfg(s, id, o){ const inp = document.getElementById('ctl_' + id); if (!inp) return; const box = inp.closest('.ctl');
    if (o.label != null) box.querySelector('label span').textContent = o.label; if (o.min != null) inp.min = o.min; if (o.max != null) inp.max = o.max; if (o.step != null) inp.step = o.step;
    if (o.value != null) s.setVal(id, o.value); }
  // chart frame: returns mappers
  function frame(ctx, b, xr, yr, o = {}){ const X = v => b.x + (v - xr[0]) / (xr[1] - xr[0]) * b.w, Y = v => b.y + b.h - (v - yr[0]) / (yr[1] - yr[0]) * b.h;
    ctx.fillStyle = o.bg || 'rgba(255,255,255,.9)'; U.rr(ctx, b.x - 50, b.y - 20, b.w + 70, b.h + 60, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.lineWidth = 1; const nx = o.nx || 5, ny = o.ny || 5;
    for (let i = 0; i <= nx; i++) { const v = xr[0] + (xr[1] - xr[0]) * i / nx, x = X(v); ctx.beginPath(); ctx.moveTo(x, b.y); ctx.lineTo(x, b.y + b.h); ctx.stroke(); U.text(ctx, +v.toFixed(2) + '', x, b.y + b.h + 18, { align:'center', size:12, color:'#5b6378' }); }
    for (let i = 0; i <= ny; i++) { const v = yr[0] + (yr[1] - yr[0]) * i / ny, y = Y(v); ctx.beginPath(); ctx.moveTo(b.x, y); ctx.lineTo(b.x + b.w, y); ctx.stroke(); U.text(ctx, +v.toFixed(2) + '', b.x - 8, y + 4, { align:'right', size:12, color:'#5b6378' }); }
    ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + b.h); ctx.lineTo(b.x + b.w, b.y + b.h); ctx.stroke();
    if (o.xl) U.text(ctx, o.xl, b.x + b.w, b.y + b.h + 36, { align:'right', size:13, color:'#2b2340' }); if (o.yl) U.text(ctx, o.yl, b.x - 44, b.y - 6, { size:13, color:'#2b2340' });
    return { X, Y }; }
  function curve(ctx, M, f, xr, col, w = 3, dash){ ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); let st = false;
    for (let i = 0; i <= 200; i++) { const x = xr[0] + (xr[1] - xr[0]) * i / 200, y = f(x); if (!isFinite(y)) { st = false; continue; } st ? ctx.lineTo(M.X(x), M.Y(y)) : ctx.moveTo(M.X(x), M.Y(y)); st = true; } ctx.stroke(); ctx.setLineDash([]); }
  const dot = (ctx, x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  // deterministic pseudo-random numbers (same data for every student)
  const rng = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  return { cfg, frame, curve, dot, rng };
})();

/* ---- motion helpers for the maths pictures (MA above is unchanged). Every helper draws nothing extra at time 0,
   so a still frame (reduced motion) is the complete picture. Nothing here knows or marks an answer. ---- */
window.MAMO = (() => {
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0), fr = x => x - Math.floor(x);
  const fade = u => Math.max(0, Math.min(1, u / 0.06, (1 - u) / 0.06));            // soft in/out so each loop restarts unseen
  const blob = (ctx, x, y, r, col, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
  // a dot that travels along y = f(x) at a steady x-speed, once every `per` s, with a short fading trail; skips undefined or off-frame parts
  const trace = (ctx, M, f, xr, o = {}) => { const per = o.per || 4, col = o.col || '#7b5cff', r = o.r || 6, yr = o.yr, u0 = fr(now() / per + (o.ph || 0));
    if (now() <= 0) return; if (yr) { let a = null, b = null; for (let i = 0; i <= 120; i++) { const x = xr[0] + (xr[1] - xr[0]) * i / 120, y = f(x); if (isFinite(y) && y >= yr[0] && y <= yr[1]) { if (a == null) a = x; b = x; } }
      if (a == null) return; xr = [a, b]; }   // travel only over the part of the curve that is on the plot
    for (let k = 3; k >= 0; k--) { const u = u0 - k * 0.012; if (u < 0) continue; const x = xr[0] + (xr[1] - xr[0]) * u, y = f(x);
      if (!isFinite(y) || (yr && (y < yr[0] || y > yr[1]))) continue; blob(ctx, M.X(x), M.Y(y), r * (1 - k * 0.18), col, fade(u0) * (k ? 0.25 : 1)); } };
  // n dots streaming evenly from (x0, y0) to (x1, y1), one pass every `per` s
  const stream = (ctx, x0, y0, x1, y1, n, per, col, r = 4, ph = 0) => { for (let i = 0; i < n; i++) { const u = fr(now() / per + i / n + ph); blob(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, r, col, fade(u)); } };
  // a token that hops from point to point with fixed timing (dt s per hop), looping through the list
  const hop = (ctx, pts, dt, col = '#7b5cff', r = 7, lift = 26) => { const t = now() / dt, n = pts.length; if (n < 2 || t <= 0) return; const i = Math.floor(t) % n, j = (i + 1) % n, u = fr(t);
    if (j === 0) { blob(ctx, pts[0][0], pts[0][1], r, col, Math.min(1, u * 3)); return; }
    const e = u < 0.3 ? 0 : (u - 0.3) / 0.7, s = e * e * (3 - 2 * e), x = pts[i][0] + (pts[j][0] - pts[i][0]) * s, y = pts[i][1] + (pts[j][1] - pts[i][1]) * s - lift * 4 * s * (1 - s); blob(ctx, x, y, r, col); };
  // a vertical reading cursor that sweeps the plot from left to right
  const scan = (ctx, x0, x1, y0, y1, per = 5, col = 'rgba(123,92,255,.35)') => { const u = fr(now() / per), x = x0 + (x1 - x0) * u; ctx.save(); ctx.globalAlpha *= fade(u); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.restore(); return { u, x, a:fade(u) }; };
  return { now, fr, fade, blob, trace, stream, hop, scan };
})();

/* ================= CHAPTER 1 · Algebra & functions ================= */

/* Curve matching — Sensor Curve Match */
(() => {
  const R = [
    { t:'Medical thermometer calibration', f:(x, a, b) => a * x + b, eq:'V = m·T + b', A:0.05, B:0.40, xr:[0, 50], yr:[0, 3],
      pts:[[20, 1.40], [40, 2.40]], xl:'temperature T (°C)', yl:'sensor voltage V', a:{ label:'slope m (V per °C)', min:0, max:0.1, step:0.005 }, b:{ label:'intercept b (V)', min:0, max:2, step:0.05 },
      m:'A thermometer chip outputs <b>1.40 V at 20 °C</b> and <b>2.40 V at 40 °C</b>. Fit the straight calibration line <b>V = mT + b</b> so the device can turn voltage into temperature.' },
    { t:'Car braking distance', f:(x, a, b) => a * x * x + b * x, eq:'d = a·v² + b·v', A:0.075, B:0.7, xr:[0, 40], yr:[0, 160],
      pts:[[10, 14.5], [30, 88.5]], xl:'speed v (m/s)', yl:'stopping distance d (m)', a:{ label:'braking term a', min:0, max:0.2, step:0.005 }, b:{ label:'reaction time b (s)', min:0, max:2, step:0.05 },
      m:'Crash tests: a car stops in <b>14.5 m from 10 m/s</b> and <b>88.5 m from 30 m/s</b>. Find <b>a</b> and <b>b</b> in <b>d = av² + bv</b> (two equations, two unknowns!).' },
    { t:'Defibrillator capacitor', f:(x, a, b) => a * Math.exp(-b * x), eq:'V = V₀·e^(−kt)', A:12, B:0.5, xr:[0, 8], yr:[0, 14],
      pts:[[0, 12], [2, 4.41]], xl:'time t (ms)', yl:'voltage V (kV)', a:{ label:'starting voltage V₀ (kV)', min:0, max:20, step:0.5 }, b:{ label:'decay rate k (per ms)', min:0, max:2, step:0.05 },
      m:'A defibrillator capacitor starts at <b>12 kV</b> and has fallen to <b>4.41 kV after 2 ms</b>. Fit <b>V = V₀e^(−kt)</b> so doctors know how long the shock lasts. (Hint: 4.41/12 = e^(−2k).)' },
    { t:'Data-centre fan noise', f:(x, a, b) => a * Math.log10(x) + b, eq:'L = A·log₁₀(n) + C', A:10, B:40, xr:[1, 100], yr:[30, 70],
      pts:[[1, 40], [10, 50], [100, 60]], xl:'number of fans n', yl:'noise L (dB)', a:{ label:'A (dB per ×10)', min:0, max:30, step:1 }, b:{ label:'C (dB for one fan)', min:0, max:80, step:1 },
      m:'One server fan makes <b>40 dB</b>; ten fans make <b>50 dB</b>; a hundred make <b>60 dB</b>. Fit the logarithmic law <b>L = A·log₁₀(n) + C</b> to predict a whole hall\'s noise.' } ];
  addGame({
    id:'curvematch', cat:'m-alg', icon:'📈', title:'Sensor Curve Match', law:'Linear, Quadratic, Exponential & Log Functions',
    chapter:'Maths · Algebra & Functions',
    mission:'', hint:'Plug each data point into the equation. Two points give two equations — solve them for the two unknowns. For e^(−kt) take ln of both sides; for log₁₀, each ×10 in n adds the same amount A.',
    learned:'Real devices follow simple function families: <b>linear</b> (constant rate — sensor calibration), <b>quadratic</b> (braking distance grows with v²), <b>exponential</b> (capacitors, cooling, population, interest) and <b>logarithmic</b> (decibels, Richter, pH — each ×10 adds a fixed step). Fitting the parameters from measured points is what engineers call <b>calibration</b>.',
    formula:'y = mx + b      y = ax² + bx + c      y = a·e^(kx)  ⇔  ln y = ln a + kx      y = A·log₁₀x + C',
    uses:[['Medical devices','Every thermometer, glucose meter and pulse oximeter is calibrated with a fitted line or curve.'],['Automotive safety','Highway codes and self-driving cars use d = av² + bv to set safe following distances.'],['Electronics','Camera flashes, defibrillators and timing circuits use the exponential RC decay V = V₀e^(−t/RC).'],['Data centres & acoustics','Noise (dB), signal strength (dBm) and earthquake magnitude are logarithmic scales.']],
    controls:[{id:'a',label:'a',min:0,max:1,step:0.005,value:0,dec:3},{id:'b',label:'b',min:0,max:1,step:0.05,value:0,dec:2}],
    buttons:[{id:'go',label:'🎯 Lock fit'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'a', Object.assign({ value:r.a.min }, r.a)); MA.cfg(s, 'b', Object.assign({ value:r.b.min }, r.b)); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      const err = Math.max(...r.pts.map(([x, y]) => Math.abs(r.f(x, s.p.a, s.p.b) - y) / Math.max(1, Math.abs(y))));
      if (err <= 0.02) CH.next(s, this, R.length, 'Calibrated! ' + r.eq + ' ✔'); else { s.toast('Curve misses the data by ' + (err * 100).toFixed(0) + '%'); s.say(this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r]; s.readout('<span class="k">Model:</span> <b>' + r.eq + '</b><br>' + r.pts.map(([x, y]) => '<span class="k">at ' + x + ':</span> data ' + y + ' · yours ' + r.f(x, s.p.a, s.p.b).toFixed(2)).join('<br>')); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, r.xr, r.yr, { xl:r.xl, yl:r.yl });
      MA.curve(ctx, M, x => r.f(x, r.A, r.B), r.xr, 'rgba(47,143,107,.35)', 10);
      MA.curve(ctx, M, x => U.clamp(r.f(x, s.p.a, s.p.b), r.yr[0] - 1e3, r.yr[1] + 1e3), r.xr, '#3a6fd8', 3);
      { const c = MAMO.scan(ctx, 110, 870, 60, 440, 5), x = r.xr[0] + (r.xr[1] - r.xr[0]) * c.u, y = r.f(x, s.p.a, s.p.b);   /* a reading cursor sweeps the domain and rides your curve */
        if (isFinite(y) && y >= r.yr[0] && y <= r.yr[1]) MAMO.blob(ctx, c.x, M.Y(y), 6, '#3a6fd8', c.a); }
      r.pts.forEach(([x, y]) => { MA.dot(ctx, M.X(x), M.Y(y), 8, '#e2463c'); U.text(ctx, '(' + x + ', ' + y + ')', M.X(x) + 10, M.Y(y) - 10, { size:13, color:'#c0392b' }); });
      U.text(ctx, r.t, 120, 40, { size:18, color:'#5b4b8a' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Systems of inequalities & optimisation — Safety Envelope */
(() => {
  const R = [
    { t:'Data-centre rack plan', xn:'CPU servers', yn:'GPU servers', max:40, c:[[0.5, 1.5, 30, 'power (kW)'], [1, 2, 44, 'cooling units'], [1, 1, 36, 'rack slots']], obj:[3, 7, 'max', 'compute (TFLOPS)'],
      m:'Fill the hall with CPU servers (x) and GPU servers (y). Power: 0.5x + 1.5y ≤ 30 kW · Cooling: x + 2y ≤ 44 · Slots: x + y ≤ 36. <b>Maximise compute 3x + 7y</b>.' },
    { t:'Bridge load planning', xn:'gravel trucks', yn:'steel trucks', max:16, c:[[8, 12, 120, 'weight (t)'], [10, 5, 110, 'volume (m³)']], obj:[400, 500, 'max', 'revenue ($)'],
      m:'Send gravel trucks (x) and steel trucks (y) over a bridge. Weight limit: 8x + 12y ≤ 120 t · Barge volume: 10x + 5y ≤ 110 m³. <b>Maximise revenue 400x + 500y</b>.' },
    { t:'Hospital IV nutrition', xn:'bags of mix A', yn:'bags of mix B', max:16, c:[[2, 1, 10, 'glucose', 'ge'], [1, 3, 15, 'protein', 'ge']], obj:[4, 3, 'min', 'cost ($)'],
      m:'A patient needs at least 10 units of glucose (2x + y ≥ 10) and 15 of protein (x + 3y ≥ 15). Mix A costs $4, mix B $3. <b>Minimise cost 4x + 3y</b>.' } ];
  const ok = (r, x, y) => r.c.every(c => c[4] === 'ge' ? c[0] * x + c[1] * y >= c[2] : c[0] * x + c[1] * y <= c[2]);
  const val = (r, x, y) => r.obj[0] * x + r.obj[1] * y;
  function best(r){ let b = null; for (let x = 0; x <= r.max; x++) for (let y = 0; y <= r.max; y++) if (ok(r, x, y)) { const v = val(r, x, y); if (b == null || (r.obj[2] === 'max' ? v > b : v < b)) b = v; } return b; }
  addGame({
    id:'envelope', cat:'m-alg', icon:'🛡️', title:'Safety Envelope', law:'Systems of Inequalities & Linear Optimisation',
    chapter:'Maths · Algebra & Functions',
    mission:'', hint:'Each limit is a straight line; the safe region is where ALL limits hold. The best plan is always at a <b>corner (vertex)</b> of the safe region — find where two limit lines cross by solving them simultaneously.',
    learned:'A set of linear inequalities carves out a <b>feasible region</b> (a polygon). When you want the most profit or the least cost, the optimum always sits on a <b>vertex</b> where two constraint lines meet — this is <b>linear programming</b>, used to plan everything from airline crews to power grids.',
    formula:'a₁x + b₁y ≤ c₁, a₂x + b₂y ≤ c₂, x, y ≥ 0      optimum of px + qy is at a vertex: solve a₁x + b₁y = c₁ and a₂x + b₂y = c₂',
    uses:[['Data centres','Operators choose server mixes that fit power, cooling and floor limits while maximising compute.'],['Construction & logistics','Load limits on bridges, cranes and trucks are inequality envelopes engineers must stay inside.'],['Hospitals','Dietitians and pharmacists find the cheapest mix that meets every nutrient minimum.'],['Airlines & energy grids','Crew rosters, fuel loads and power dispatch are solved with linear programming every day.']],
    controls:[{id:'x',label:'x',min:0,max:40,step:1,value:0},{id:'y',label:'y',min:0,max:40,step:1,value:0}],
    buttons:[{id:'go',label:'🚀 Deploy plan'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'x', { label:'x = ' + r.xn, max:r.max, value:0 }); MA.cfg(s, 'y', { label:'y = ' + r.yn, max:r.max, value:0 }); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], { x, y } = s.p;
      if (!ok(r, x, y)) { const bad = r.c.filter(c => c[4] === 'ge' ? c[0] * x + c[1] * y < c[2] : c[0] * x + c[1] * y > c[2]); s.toast('Outside the envelope: ' + bad.map(c => c[3]).join(', ')); s.say('That plan breaks ' + bad.map(c => c[3] + ' (' + (c[0] * x + c[1] * y) + (c[4] === 'ge' ? ' < ' : ' > ') + c[2] + ')').join(' and ') + '.'); return; }
      const v = val(r, x, y), b = best(r); if (v !== b) { s.toast('Safe — but not optimal (' + v + ' vs best possible)'); s.say('You are inside the envelope. Slide along an edge toward the corner that ' + (r.obj[2] === 'max' ? 'increases' : 'decreases') + ' ' + r.obj[3] + '.'); return; }
      CH.next(s, this, R.length, 'Optimal plan: ' + r.obj[3] + ' = ' + v + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], { x, y } = s.p;
      s.readout(r.c.map(c => '<span class="k">' + c[3] + ':</span> ' + (c[0] * x + c[1] * y) + (c[4] === 'ge' ? ' ≥ ' : ' ≤ ') + c[2] + ' ' + (ok({ c:[c] }, x, y) ? '✅' : '❌')).join('<br>') + '<br><span class="k">' + r.obj[3] + ':</span> <b>' + val(r, x, y) + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], M = MA.frame(ctx, { x:110, y:50, w:420, h:400 }, [0, r.max], [0, r.max], { xl:r.xn + ' (x)', yl:r.yn + ' (y)', nx:4, ny:4 });
      for (let x = 0; x <= r.max; x++) for (let y = 0; y <= r.max; y++) if (ok(r, x, y)) { ctx.fillStyle = 'rgba(47,143,107,.25)'; ctx.fillRect(M.X(x) - 4, M.Y(y) - 4, 8, 8); }
      const cols = ['#e2463c', '#3a6fd8', '#e3772c']; r.c.forEach((c, i) => { MA.curve(ctx, M, x => (c[2] - c[0] * x) / c[1], [0, r.max], cols[i], 2); U.text(ctx, c[3], 560, 90 + i * 26, { size:14, color:cols[i] }); });
      r.c.forEach((c, i) => MAMO.trace(ctx, M, x => (c[2] - c[0] * x) / c[1], [0, r.max], { per:6, ph:i / r.c.length, col:cols[i], r:5, yr:[0, r.max] }));   /* a dot runs along each limit line */
      ctx.save(); ctx.beginPath(); ctx.rect(110, 50, 420, 400); ctx.clip(); const v = val(r, s.p.x, s.p.y); MA.curve(ctx, M, x => (v - r.obj[0] * x) / r.obj[1], [0, r.max], '#7b6aa8', 2, [6, 5]); ctx.restore();
      MA.dot(ctx, M.X(s.p.x), M.Y(s.p.y), 9, ok(r, s.p.x, s.p.y) ? '#2f8f6b' : '#c0392b');
      U.text(ctx, '— — ' + r.obj[3] + ' level line', 560, 180, { size:14, color:'#7b6aa8' }); U.text(ctx, 'green dots = safe plans', 560, 206, { size:14, color:'#2f8f6b' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 2 · Geometry & spatial reasoning ================= */

/* Coordinate geometry & conics — Laser Bounce */
(() => {
  const R = [
    { t:'Security laser', m:'A laser at <b>A(2, 6)</b> must bounce off the floor mirror (y = 0) and hit the sensor at <b>B(14, 3)</b>. Where on the floor should it hit? (Reflect B to B′(14, −3) and draw a straight line.)', ans:10, ctl:{ label:'hit point x on the floor', min:0, max:16, step:0.5, value:4 } },
    { t:'Satellite dish', m:'A dish has the shape <b>y = x²/20</b>. Parallel signals from a satellite reflect to one point — the <b>focus</b>. Put the receiver there. (For y = x²/(4f), the focus is at height f.)', ans:5, ctl:{ label:'receiver height above the vertex', min:0, max:12, step:0.5, value:1 } },
    { t:'Kidney-stone lithotripter', m:'Shock waves start at one focus of an elliptical reflector <b>x²/100 + y²/36 = 1</b> and all meet at the other focus. Place the patient\'s kidney stone at that focus (c² = a² − b²).', ans:8, ctl:{ label:'stone position x', min:0, max:10, step:0.5, value:3 } },
    { t:'Telescope secondary mirror', m:'A Cassegrain telescope\'s small mirror is a <b>hyperbola x²/9 − y²/16 = 1</b>. Light aimed at one focus reflects to the other. Put the camera at the right-hand focus. (For a hyperbola c² = a² <b>+</b> b².)', ans:5, ctl:{ label:'camera position x', min:0, max:10, step:0.5, value:1 } } ];
  addGame({
    id:'raypath', cat:'m-geo', icon:'🔦', title:'Laser Bounce', law:'Coordinate Geometry, Reflection & Conic Sections',
    chapter:'Maths · Geometry & Spatial Reasoning',
    mission:'', hint:'Reflection: angle in = angle out, so reflect the target across the mirror and aim straight at the image. Parabola y = x²/(4f): every parallel ray passes through the focus (0, f). Ellipse x²/a² + y²/b² = 1: a ray from one focus always reflects to the other, at x = ±√(a² − b²). Hyperbola x²/a² − y²/b² = 1: foci at ±√(a² + b²).',
    learned:'Geometry turns light into straight-line algebra: the <b>image method</b> solves any mirror bounce. <b>Conic sections</b> have magic reflecting properties — a <b>parabola</b> sends parallel rays to its focus (dishes, headlights, solar cookers) and an <b>ellipse</b> sends rays from one focus to the other (lithotripters, whispering galleries), and a <b>hyperbola</b> redirects rays aimed at one focus to the other (telescopes, GPS-style navigation).',
    formula:'slope m = (y₂ − y₁)/(x₂ − x₁)      parabola y = x²/(4f), focus (0, f)      ellipse x²/a² + y²/b² = 1, foci (±c, 0), c² = a² − b²',
    uses:[['Space & communications','Satellite dishes, radio telescopes and Mars-rover antennas put the receiver at the parabola\'s focus.'],['Medical devices','Lithotripters shatter kidney stones with shock waves focused by an ellipse — no surgery needed.'],['Cars & lighting','Headlights put the bulb at the focus so the beam leaves parallel.'],['Security & construction','Laser alignment tools and tripwire sensors use reflection geometry and coordinate slopes.']],
    controls:[{id:'x',label:'x',min:0,max:16,step:0.5,value:4,dec:1}],
    buttons:[{id:'go',label:'🔦 Fire'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'x', r.ctl); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      if (Math.abs(s.p.x - r.ans) < 0.01) CH.next(s, this, R.length, 'Direct hit! ✔'); else { s.toast('Missed the target'); s.say(this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], x = s.p.x;
      s.readout(s.data.r === 0 ? '<span class="k">Incoming slope:</span> ' + (-6 / (x - 2)).toFixed(2) + '<br><span class="k">Needed (to B′):</span> slope A→B′ = −9/12 = −0.75' : s.data.r === 1 ? '<span class="k">Receiver at:</span> (0, ' + x + ')<br><span class="k">Dish:</span> y = x²/20 = x²/(4·5)' : s.data.r === 2 ? '<span class="k">Stone at:</span> (' + x + ', 0)<br><span class="k">a = 10, b = 6:</span> c = √(100 − 36)' : '<span class="k">Camera at:</span> (' + x + ', 0)<br><span class="k">a = 3, b = 4:</span> c = √(9 + 16)'); },
    draw(ctx, s){ U.space(ctx, s.t); const r = R[s.data.r], x = s.p.x, hit = Math.abs(x - r.ans) < 0.01;
      if (s.data.r === 0) { const S = 50, X = v => 80 + v * S, Y = v => 440 - v * S; ctx.fillStyle = '#9fd3ff'; ctx.fillRect(60, 440, 840, 8);
        MA.dot(ctx, X(2), Y(6), 10, '#ff4f6d'); U.text(ctx, 'A(2,6)', X(2) - 20, Y(6) - 16, { size:14, color:'#fff' }); MA.dot(ctx, X(14), Y(3), 12, '#7ed957'); U.text(ctx, 'B(14,3)', X(14) + 14, Y(3), { size:14, color:'#fff' });
        ctx.strokeStyle = '#ff4f6d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(2), Y(6)); ctx.lineTo(X(x), Y(0)); const dx = x - 2, k = 14; ctx.lineTo(X(x + dx / 6 * k * 0.5), Y(6 / 6 * k * 0.5)); ctx.stroke();
        ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(X(x), Y(0)); ctx.lineTo(X(14), Y(-3) > 500 ? 500 : Y(-1.2)); ctx.stroke(); ctx.setLineDash([]); }
      else if (s.data.r === 1) { const S = 26, cx = W / 2, by = 440, X = v => cx + v * S, Y = v => by - v * S; ctx.strokeStyle = '#ccd'; ctx.lineWidth = 5; ctx.beginPath(); for (let v = -14; v <= 14; v += 0.25) { const y = v * v / 20; v === -14 ? ctx.moveTo(X(v), Y(y)) : ctx.lineTo(X(v), Y(y)); } ctx.stroke();
        [-12, -8, -4, 4, 8, 12].forEach(v => { const y = v * v / 20; ctx.strokeStyle = 'rgba(255,209,102,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(v), 20); ctx.lineTo(X(v), Y(y)); ctx.lineTo(X(0), Y(5)); ctx.stroke(); });
        ctx.fillStyle = hit ? '#7ed957' : '#ff4f6d'; ctx.fillRect(X(0) - 12, Y(x) - 8, 24, 16); U.text(ctx, 'receiver', X(0) + 18, Y(x) + 5, { size:13, color:'#fff' }); }
      else if (s.data.r === 3) { const S = 32, cx = W / 2, cy = 270, X = v => cx + v * S, Y = v => cy - v * S; ctx.strokeStyle = '#ccd'; ctx.lineWidth = 5; ctx.beginPath(); for (let u = -1.6; u <= 1.6; u += 0.05) { const px = 3 * Math.cosh(u), py = 4 * Math.sinh(u); u === -1.6 ? ctx.moveTo(X(-px), Y(py)) : ctx.lineTo(X(-px), Y(py)); } ctx.stroke();
        for (let k = -3; k <= 3; k++) { if (!k) continue; const u = k * 0.4, px = -3 * Math.cosh(u), py = 4 * Math.sinh(u); ctx.strokeStyle = 'rgba(255,209,102,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(px - 6), Y(py + (py) * 0.9)); ctx.lineTo(X(px), Y(py)); ctx.lineTo(X(5), Y(0)); ctx.stroke(); }
        MA.dot(ctx, X(-5), Y(0), 7, 'rgba(255,255,255,.5)'); U.text(ctx, 'focus', X(-5) - 20, Y(0) + 24, { size:13, color:'#ccd' }); MA.dot(ctx, X(x), Y(0), 10, hit ? '#7ed957' : '#ff4f6d'); U.text(ctx, '📷 camera', X(x) - 30, Y(0) + 30, { size:14, color:'#fff' }); }
      else { const S = 34, cx = W / 2, cy = 270, X = v => cx + v * S, Y = v => cy - v * S; ctx.strokeStyle = '#ccd'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(cx, cy, 10 * S, 6 * S, 0, 0, 7); ctx.stroke();
        for (let k = 0; k < 10; k++) { const a = 0.4 + k * 0.6, px = 10 * Math.cos(a), py = 6 * Math.sin(a); ctx.strokeStyle = 'rgba(61,245,255,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(-8), Y(0)); ctx.lineTo(X(px), Y(py)); ctx.lineTo(X(8), Y(0)); ctx.stroke(); }
        MA.dot(ctx, X(-8), Y(0), 10, '#ffd166'); U.text(ctx, 'shock source', X(-8) - 40, Y(0) + 28, { size:13, color:'#ffd166' }); MA.dot(ctx, X(x), Y(0), 10, hit ? '#7ed957' : '#ff4f6d'); U.text(ctx, 'stone', X(x) - 16, Y(0) + 28, { size:13, color:'#fff' }); }
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* Pythagoras, similar triangles, distance & volume — Site Surveyor */
(() => {
  const R = [
    { t:'Roof rafter', m:'A house is <b>8 m</b> wide and the roof peak rises <b>3 m</b> above the walls. How long is each rafter? (Pythagoras on half the span.)', ans:5, u:'m', ctl:{ label:'rafter length (m)', min:0, max:10, step:0.1, value:0 } },
    { t:'Tower height by shadow', m:'A <b>2 m</b> survey pole casts a <b>1.5 m</b> shadow. At the same time a tower\'s shadow is <b>24 m</b>. How tall is the tower? (Similar triangles.)', ans:32, u:'m', ctl:{ label:'tower height (m)', min:0, max:60, step:0.5, value:0 } },
    { t:'Cable between sensors', m:'Two earthquake sensors sit at <b>(2, 3)</b> and <b>(8, 11)</b> on the site map (km). What length of fibre cable joins them in a straight line?', ans:10, u:'km', ctl:{ label:'cable length (km)', min:0, max:20, step:0.1, value:0 } },
    { t:'Concrete order', m:'The foundation needs <b>6 cylindrical piers</b>, radius <b>0.4 m</b>, depth <b>3 m</b>. Order enough concrete — but no more than 5% extra (concrete is expensive!).', ans:9.05, tol:0.05, u:'m³', ctl:{ label:'concrete to order (m³)', min:0, max:20, step:0.1, value:0 } } ];
  addGame({
    id:'surveyor', cat:'m-geo', icon:'📏', title:'Site Surveyor', law:'Pythagoras, Similar Triangles, Distance & Volume',
    chapter:'Maths · Geometry & Spatial Reasoning',
    mission:'', hint:'Right triangle: c² = a² + b². Similar triangles: matching sides are in the same ratio. Distance between points: √((x₂−x₁)² + (y₂−y₁)²). Cylinder volume: πr²h.',
    learned:'Construction runs on a few geometry tools: <b>Pythagoras</b> for diagonals and rafters, <b>similar triangles</b> for measuring heights you cannot reach, the <b>distance formula</b> on site maps, and <b>volume formulas</b> to order exactly the right amount of material.',
    formula:'a² + b² = c²      h₁/s₁ = h₂/s₂      d = √((x₂−x₁)² + (y₂−y₁)²)      V(cylinder) = πr²h',
    uses:[['Construction','Carpenters check square corners with 3-4-5 triangles and cut rafters to Pythagoras lengths.'],['Surveying & earth science','Surveyors and geologists map sites with coordinates and measure heights with similar triangles.'],['Civil engineering','Concrete, asphalt and earthwork orders are volume calculations worth millions.'],['Networks & telecoms','Cable runs between sensors, towers and server racks are planned with the distance formula.']],
    controls:[{id:'v',label:'answer',min:0,max:20,step:0.1,value:0,dec:2}],
    buttons:[{id:'go',label:'📏 Submit measurement'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'v', r.ctl); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], v = s.p.v;
      if (r.tol ? (v >= r.ans - 1e-9 && v <= r.ans * 1.05) : Math.abs(v - r.ans) < 0.051) CH.next(s, this, R.length, v + ' ' + r.u + ' ✔');
      else { s.toast(r.tol && v < r.ans ? 'Not enough concrete — the pour would stop halfway!' : r.tol ? 'Too much — over 5% waste' : 'Measurement is off'); s.say(this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); s.readout('<span class="k">Your measurement:</span> <b>' + s.p.v + ' ' + R[s.data.r].u + '</b>'); },
    draw(ctx, s){ U.sky(ctx); const i = s.data.r; ctx.fillStyle = '#7cb342'; ctx.fillRect(0, 430, W, 90);
      if (i === 0) { ctx.fillStyle = '#e9dcc7'; ctx.fillRect(280, 280, 400, 150); ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(280, 280); ctx.lineTo(480, 170); ctx.lineTo(680, 280); ctx.fill();
        U.text(ctx, '8 m', 480, 470, { align:'center', size:16 }); U.text(ctx, '3 m', 492, 235, { size:16 }); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#2b2340'; ctx.beginPath(); ctx.moveTo(480, 170); ctx.lineTo(480, 280); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'rafter = ' + s.p.v + ' m ?', 330, 210, { size:16 }); }
      if (i === 1) { ctx.fillStyle = '#5b6378'; ctx.fillRect(160, 330, 8, 100); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(168, 430); ctx.lineTo(243, 430); ctx.lineTo(168, 330); ctx.fill(); U.text(ctx, '2 m', 120, 385, { size:15 }); U.text(ctx, '1.5 m', 190, 455, { size:15 });
        const h = U.clamp(s.p.v, 0, 60) * 5.5; ctx.fillStyle = '#7b6aa8'; ctx.fillRect(470, 430 - h, 50, h); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(520, 430); ctx.lineTo(520 + 24 * 13.2, 430); ctx.lineTo(520, 430 - 32 * 5.5); ctx.fill(); U.text(ctx, '24 m shadow', 650, 455, { size:15 }); U.text(ctx, s.p.v + ' m ?', 430, 400 - h, { size:16 }); }
      if (i === 2) { const M = MA.frame(ctx, { x:280, y:60, w:420, h:330 }, [0, 12], [0, 12], { xl:'km', yl:'km', nx:6, ny:6 }); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(M.X(2), M.Y(3)); ctx.lineTo(M.X(8), M.Y(11)); ctx.stroke();
        ctx.setLineDash([5, 4]); ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(M.X(2), M.Y(3)); ctx.lineTo(M.X(8), M.Y(3)); ctx.lineTo(M.X(8), M.Y(11)); ctx.stroke(); ctx.setLineDash([]);
        MA.dot(ctx, M.X(2), M.Y(3), 8, '#e2463c'); MA.dot(ctx, M.X(8), M.Y(11), 8, '#e2463c'); U.text(ctx, 'Δx = 6', M.X(5), M.Y(3) + 20, { align:'center', size:14, color:'#e3772c' }); U.text(ctx, 'Δy = 8', M.X(8) + 8, M.Y(7), { size:14, color:'#e3772c' }); }
      if (i === 3) { for (let k = 0; k < 6; k++) { const x = 150 + k * 120; ctx.fillStyle = '#b9b9c9'; ctx.fillRect(x, 300, 40, 160); ctx.beginPath(); ctx.ellipse(x + 20, 300, 20, 6, 0, 0, 7); ctx.fill(); }
        U.text(ctx, 'r = 0.4 m · depth 3 m · 6 piers', W / 2, 270, { align:'center', size:18 }); const need = 9.05, frac = U.clamp(s.p.v / need, 0, 1.3); ctx.fillStyle = frac >= 1 ? '#2f8f6b' : '#e3772c'; ctx.fillRect(300, 120, 360 * Math.min(frac, 1.3) / 1.3, 30); ctx.strokeStyle = '#2b2340'; ctx.strokeRect(300, 120, 360, 30); U.text(ctx, 'ordered vs needed', 480, 110, { align:'center', size:14 }); }
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 3 · Trigonometry & periodic functions ================= */

/* Sinusoids — Wave Phase Lock */
(() => {
  const R = [ { t:'Power-grid sync', mode:'match', A:2, B:1, C:0, D:0, m:'A generator must join the grid. Match the grid\'s AC wave exactly — same <b>amplitude</b> and <b>frequency</b> — or the breaker trips.' },
              { t:'Heart monitor', mode:'match', A:1.5, B:2, C:90, D:0, m:'Lock onto a patient\'s pulse wave. It is shifted in time: find the <b>phase shift C</b> as well.' },
              { t:'Noise-cancelling headphones', mode:'cancel', A:2.5, B:1.5, C:60, D:0, m:'Cancel the engine drone: make an <b>anti-wave</b> so that wave + anti-wave = 0 everywhere. (Same A and B — phase moved by 180°.)' },
              { t:'Sensor with DC bias', mode:'match', A:1, B:3, C:180, D:1.5, m:'A vibration sensor sits on a <b>1.5 V</b> bias. Match amplitude, frequency, phase <b>and</b> vertical offset D.' } ];
  const f = (x, A, B, C, D) => A * Math.sin(B * x - C * Math.PI / 180) + D;
  addGame({
    id:'phaselock', cat:'m-trig', icon:'〰️', title:'Wave Phase Lock', law:'Sinusoids: y = A·sin(Bx − C) + D',
    chapter:'Maths · Trigonometry & Periodic Functions',
    mission:'', hint:'A = half the height from trough to peak. B = how many cycles fit in 2π (period = 2π/B). C shifts the wave right. D lifts the whole wave. To cancel a wave, flip it: shift C by 180°.',
    learned:'Every periodic signal can be described by <b>y = A sin(Bx − C) + D</b>: amplitude A, angular frequency B (period 2π/B), phase shift C and offset D. Adding two waves 180° apart cancels them (destructive interference) — the maths inside noise-cancelling headphones and grid synchronisation.',
    formula:'y = A·sin(Bx − C) + D      period T = 2π / B      sin(θ + 180°) = −sin θ',
    uses:[['Power grids','Generators must match grid voltage, frequency (50/60 Hz) and phase before connecting — or equipment is damaged.'],['Audio engineering','Noise-cancelling headphones and studio mixers add phase-inverted waves.'],['Medical devices','ECG and pulse oximeters fit sinusoid models to heartbeats to measure rate and detect arrhythmias.'],['Data centres & electronics','Clock signals, radio and Wi-Fi are sine waves locked by phase-locked loops (PLLs).']],
    controls:[{id:'A',label:'Amplitude A',min:0,max:3,step:0.5,value:1},{id:'B',label:'Frequency B',min:0.5,max:4,step:0.5,value:1},{id:'C',label:'Phase shift C',min:0,max:345,step:15,value:0,unit:'°'},{id:'D',label:'Offset D',min:-2,max:2,step:0.5,value:0}],
    buttons:[{id:'go',label:'🔒 Lock phase'}],
    round(s){ CH.mission('<b>' + R[s.data.r].t + ':</b> ' + R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    err(s){ const r = R[s.data.r]; let e = 0; for (let i = 0; i <= 200; i++) { const x = i / 200 * 4 * Math.PI, a = f(x, r.A, r.B, r.C, r.D), b = f(x, s.p.A, s.p.B, s.p.C, s.p.D); e = Math.max(e, Math.abs(r.mode === 'cancel' ? a + b : a - b)); } return e; },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const e = this.err(s), r = R[s.data.r];
      if (e < 0.05) CH.next(s, this, R.length, r.mode === 'cancel' ? 'Silence! Perfect cancellation ✔' : 'Phase locked ✔');
      else { s.toast('Off by up to ' + e.toFixed(2)); s.say(r.mode === 'cancel' ? 'The blue sum should be a flat line. Same A and B as the drone, with C moved by 180°.' : 'Compare peaks: height → A, spacing → B, sideways shift → C, middle line → D.'); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r]; s.readout('<span class="k">Your wave:</span> y = ' + s.p.A + '·sin(' + s.p.B + 'x − ' + s.p.C + '°) ' + (s.p.D >= 0 ? '+ ' : '− ') + Math.abs(s.p.D) + '<br><span class="k">Period 2π/B:</span> ' + (2 * Math.PI / s.p.B).toFixed(2) + '<br><span class="k">Max mismatch:</span> ' + this.err(s).toFixed(2)); },
    draw(ctx, s){ U.board(ctx); const r = R[s.data.r], M = { X:x => 60 + x / (4 * Math.PI) * 860, Y:y => 260 - y * 55 }, sh = s.t * 0.8;
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(60, 260); ctx.lineTo(920, 260); ctx.stroke();
      MA.curve(ctx, M, x => f(x + sh, r.A, r.B, r.C, r.D), [0, 4 * Math.PI], '#ffd166', 4); MA.curve(ctx, M, x => f(x + sh, s.p.A, s.p.B, s.p.C, s.p.D), [0, 4 * Math.PI], '#ff6b9a', 3, [8, 5]);
      if (r.mode === 'cancel') MA.curve(ctx, M, x => f(x + sh, r.A, r.B, r.C, r.D) + f(x + sh, s.p.A, s.p.B, s.p.C, s.p.D), [0, 4 * Math.PI], '#3df5ff', 3);
      U.text(ctx, '— target', 70, 40, { size:15, color:'#ffd166' }); U.text(ctx, '- - yours', 180, 40, { size:15, color:'#ff6b9a' }); if (r.mode === 'cancel') U.text(ctx, '— sum (make it flat)', 290, 40, { size:15, color:'#3df5ff' });
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* Vectors, components & law of sines — Crosswind Pilot */
(() => {
  const R = [
    { t:'Rescue drone', m:'A drone must fly to a stranded hiker <b>6 km east and 8 km north</b>. Set its compass bearing (degrees east of north) and distance.', a:{ label:'bearing (° east of north)', min:0, max:90, step:0.5, value:0 }, d:{ label:'distance (km)', min:0, max:20, step:0.5, value:0 },
      ok:(a, d) => Math.abs(a - 36.87) <= 0.5 && Math.abs(d - 10) < 0.01, why:'tan θ = east/north = 6/8 → θ = 36.87°; distance = √(6² + 8²) = 10 km.' },
    { t:'Crosswind landing', m:'A plane flies at <b>200 km/h</b>. A <b>40 km/h</b> wind blows from the west (pushing east). Which heading (degrees <b>west</b> of north) keeps its track due north to the runway?', a:{ label:'heading (° west of north)', min:0, max:45, step:0.5, value:0 }, d:null,
      ok:a => Math.abs(a - 11.54) <= 0.5, why:'The plane\'s west component must cancel the wind: 200·sin θ = 40 → θ = sin⁻¹(0.2) = 11.5°.' },
    { t:'Signal triangulation', m:'Two radio stations <b>10 km apart</b> hear a distress beacon. Station A sees it at <b>60°</b> from the baseline, station B at <b>70°</b>. How far is the beacon from A? (Law of sines.)', a:{ label:'distance from A (km)', min:0, max:20, step:0.1, value:0 }, d:null,
      ok:a => Math.abs(a - 12.27) <= 0.06, why:'Third angle = 180 − 60 − 70 = 50°. AP / sin 70° = 10 / sin 50° → AP = 12.27 km.' } ];
  addGame({
    id:'vectornav', cat:'m-trig', icon:'🧭', title:'Crosswind Pilot', law:'Vectors, Components & the Law of Sines',
    chapter:'Maths · Trigonometry & Periodic Functions',
    mission:'', hint:'Split every vector into x and y parts: x = r·sin θ (east), y = r·cos θ (north) for bearings. To cancel drift, your sideways component must equal the wind. Any triangle: a/sin A = b/sin B = c/sin C.',
    learned:'<b>Vectors</b> have size and direction; trigonometry splits them into <b>components</b> (r cos θ, r sin θ) which add like ordinary numbers. Pilots, sailors and drones correct for wind and current this way. The <b>law of sines</b> finds unknown distances from two angles — how GPS, radar and earthquake centres are located.',
    formula:'x = r·cos θ, y = r·sin θ      r = √(x² + y²), θ = tan⁻¹(y/x)      a / sin A = b / sin B = c / sin C',
    uses:[['Aviation & space','Pilots compute wind-correction angles; spacecraft split thrust into pitch/yaw components.'],['Earth science','Seismologists triangulate an earthquake\'s epicentre from three stations.'],['Construction','Crane operators resolve cable tension into vertical and horizontal parts to avoid tipping.'],['Emergency services','Search-and-rescue teams locate beacons and phones by triangulating radio bearings.']],
    controls:[{id:'a',label:'angle',min:0,max:90,step:0.5,value:0,dec:1},{id:'d',label:'distance',min:0,max:20,step:0.5,value:0,dec:1}],
    buttons:[{id:'go',label:'✈️ Launch'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'a', r.a); s.show('d', !!r.d); if (r.d) MA.cfg(s, 'd', r.d); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      if (r.ok(s.p.a, s.p.d)) { CH.next(s, this, R.length, 'On target ✔'); s.say(r.why); } else { s.toast('Off course'); s.say(this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], a = s.p.a * Math.PI / 180;
      s.readout(s.data.r === 0 ? '<span class="k">East:</span> ' + (s.p.d * Math.sin(a)).toFixed(2) + ' km · <span class="k">North:</span> ' + (s.p.d * Math.cos(a)).toFixed(2) + ' km' : s.data.r === 1 ? '<span class="k">Plane west component:</span> 200·sin θ = ' + (200 * Math.sin(a)).toFixed(1) + ' km/h<br><span class="k">Wind east:</span> 40 km/h<br><span class="k">Drift:</span> ' + (40 - 200 * Math.sin(a)).toFixed(1) + ' km/h east' : '<span class="k">Third angle:</span> 50°<br><span class="k">Your AP:</span> ' + s.p.a + ' km'); },
    draw(ctx, s){ U.sky(ctx, '#9fd3ff', '#eaf6ff'); const i = s.data.r, a = s.p.a * Math.PI / 180;
      if (i === 0) { const S = 30, ox = 300, oy = 440; MA.dot(ctx, ox, oy, 8, '#2b2340'); U.text(ctx, 'base', ox - 16, oy + 24, { size:14 }); U.text(ctx, '🧍 hiker', ox + 6 * S, oy - 8 * S - 10, { size:16 });
        MA.dot(ctx, ox + 6 * S, oy - 8 * S, 8, '#e2463c'); U.arrow(ctx, ox, oy, ox + s.p.d * Math.sin(a) * S, oy - s.p.d * Math.cos(a) * S, '#3a6fd8', 4, '🚁');
        ctx.setLineDash([5, 4]); ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 6 * S, oy); ctx.lineTo(ox + 6 * S, oy - 8 * S); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'N ↑', 60, 60, { size:20 }); }
      if (i === 1) { const ox = 480, oy = 440, k = 1.4; U.arrow(ctx, ox, oy, ox - 200 * Math.sin(a) * k, oy - 200 * Math.cos(a) * k, '#3a6fd8', 4, 'air 200');
        U.arrow(ctx, ox - 200 * Math.sin(a) * k, oy - 200 * Math.cos(a) * k, ox - 200 * Math.sin(a) * k + 40 * k, oy - 200 * Math.cos(a) * k, '#e3772c', 4, 'wind 40');
        const gx = ox - 200 * Math.sin(a) * k + 40 * k, gy = oy - 200 * Math.cos(a) * k; U.arrow(ctx, ox, oy, gx, gy, '#2f8f6b', 4, 'ground track'); ctx.fillStyle = '#5b6378'; ctx.fillRect(ox - 12, 40, 24, 120); U.text(ctx, 'runway', ox + 20, 100, { size:14 }); }
      if (i === 2) { const A = [200, 420], B = [200 + 10 * 45, 420], ang = 60 * Math.PI / 180, P = [A[0] + 12.27 * 45 * Math.cos(ang), A[1] - 12.27 * 45 * Math.sin(ang)];
        ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(P[0], P[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([]);
        U.arrow(ctx, A[0], A[1], A[0] + s.p.a * 45 * Math.cos(ang), A[1] - s.p.a * 45 * Math.sin(ang), '#3a6fd8', 4); U.text(ctx, '📡 A', A[0] - 30, A[1] + 30, { size:16 }); U.text(ctx, '📡 B', B[0], B[1] + 30, { size:16 }); U.text(ctx, '🆘', P[0] - 10, P[1], { size:22 });
        U.text(ctx, '60°', A[0] + 30, A[1] - 10, { size:14 }); U.text(ctx, '70°', B[0] - 50, B[1] - 10, { size:14 }); U.text(ctx, '10 km', (A[0] + B[0]) / 2, A[1] + 26, { align:'center', size:14 }); }
      CH.roundTag(ctx, s, R.length); }
  });
})();
