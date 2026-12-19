/* ================= CHAPTER 4 · Statistics, probability & data ================= */

/* Expected value, redundancy, Bayes & tail risk — Risk Desk */
(() => {
  const R = [
    { t:'Data-centre drive maintenance', q:'Which plan has the <b>lowest expected cost</b>?', o:['A · Replace the drive array now: $5,000 for sure','B · Wait: 20% chance it fails, costing $30,000','C · Buy a $1,500 warranty that pays half of a failure'], a:2,
      why:'E[A] = $5,000. E[B] = 0.2 × 30,000 = $6,000. E[C] = 1,500 + 0.2 × 15,000 = $4,500 ← lowest.' },
    { t:'Rocket sensor redundancy', q:'Each sensor costs $1M and fails with probability 0.1; if all sensors fail the $100M mission is lost. Minimise <b>cost + expected loss</b>.', o:['A · 1 sensor','B · 2 sensors in parallel','C · 3 sensors in parallel'], a:1,
      why:'Loss = cost + P(all fail) × 100M: A = 1 + 0.1×100 = $11M · B = 2 + 0.01×100 = $3M · C = 3 + 0.001×100 = $3.1M. Two sensors is the sweet spot.' },
    { t:'Medical test (Bayes)', q:'A disease affects <b>1%</b> of people. The test catches 99% of cases but gives a false positive 5% of the time. A patient tests positive. What is the chance they really have it?', o:['A · about 99%','B · about 95%','C · about 50%','D · about 17%'], a:3,
      why:'P(+) = 0.01×0.99 + 0.99×0.05 = 0.0594. P(disease | +) = 0.0099 / 0.0594 ≈ 16.7%. Most positives are false alarms when a disease is rare — so doctors re-test.' },
    { t:'Bridge cable supplier (tail risk)', q:'Cable strength must be ≥ 35 MPa for 99.7% of cables (μ − 3σ ≥ 35). Which supplier?', o:['A · mean 50 MPa, std dev 5','B · mean 55 MPa, std dev 10'], a:0,
      why:'A: 50 − 3×5 = 35 ✓. B: 55 − 3×10 = 25 ✗. B is stronger on average but too variable — its weak tail could drop a bridge.' } ];
  addGame({
    id:'riskev', cat:'m-stat', icon:'🎲', title:'Risk Desk', law:'Expected Value, Probability & Bayes\' Theorem',
    chapter:'Maths · Statistics & Probability',
    mission:'', hint:'Expected value = Σ (probability × outcome). Independent backups all fail with probability pⁿ. Bayes: P(A|B) = P(B|A)·P(A) / P(B). Don\'t only look at the average — check the bad tail (μ − 3σ).',
    learned:'<b>Expected value</b> weighs each outcome by its probability, so you can compare risky choices fairly. Independent <b>redundancy</b> multiplies small failure chances together. <b>Bayes\' theorem</b> updates a probability with new evidence — and shows why a positive test for a rare disease is often a false alarm. Engineers also check the <b>tail</b>, not just the mean.',
    formula:'E[X] = Σ pᵢ·xᵢ      P(all n fail) = pⁿ      P(A|B) = P(B|A)·P(A) / P(B)      99.7% of a normal distribution lies within μ ± 3σ',
    uses:[['Data centres','Operators compare maintenance plans by expected downtime cost and keep spare drives using failure probabilities.'],['Space & aviation','Rockets and aircraft fly 2–4 redundant computers so the chance all fail is tiny (pⁿ).'],['Medicine','Doctors use Bayes to interpret screening tests and decide on follow-up tests.'],['Construction','Engineers design to the weak tail of material strength (μ − 3σ), not the average.']],
    controls:[{id:'o',label:'Your choice',options:['Option A','Option B','Option C','Option D'],value:0}],
    buttons:[{id:'go',label:'🎲 Decide'}],
    round(s){ const r = R[s.data.r]; CH.mission('<b>' + r.t + ':</b> ' + r.q); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      if (s.p.o >= r.o.length) { s.toast('Pick one of the listed options', null); return; }
      if (s.p.o === r.a) { CH.next(s, this, R.length, 'Smart decision ✔'); s.say(r.why); } else { s.toast('Not the best choice'); s.say('Work out the expected value (or probability) of every option before deciding. ' + this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); s.readout('<span class="k">Chosen:</span> <b>' + (R[s.data.r].o[s.p.o] || '—') + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r]; U.text(ctx, r.t, W / 2, 60, { align:'center', size:26, color:'#5b4b8a' });
      { const cx = 62, cy = 270, Rr = 38, a = MAMO.now() * 1.2, C = ['#3a6fd8', '#e3772c', '#2f8f6b', '#7b6aa8', '#e2463c'];   /* a plain chance spinner turns in the margin (five equal sectors, no numbers; it never stops) */
        for (let k = 0; k < 5; k++) { ctx.fillStyle = C[k]; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, Rr, a + k * 1.2566, a + (k + 1) * 1.2566); ctx.closePath(); ctx.fill(); } ctx.globalAlpha = 1;
        ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, 7); ctx.stroke(); ctx.fillStyle = '#2b2340'; ctx.beginPath(); ctx.moveTo(cx, cy - Rr - 10); ctx.lineTo(cx - 7, cy - Rr - 22); ctx.lineTo(cx + 7, cy - Rr - 22); ctx.fill(); MA.dot(ctx, cx, cy, 4, '#2b2340'); }
      r.o.forEach((o, i) => { const on = s.p.o === i; ctx.fillStyle = on ? '#3a6fd8' : '#fff'; U.rr(ctx, 120, 100 + i * 90, 720, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
        U.text(ctx, o, 145, 145 + i * 90, { size:19, color: on ? '#fff' : '#2b2340' }); }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* z-scores & control limits — Anomaly Hunter */
(() => {
  function data(seed, n, faults){ const r = MA.rng(seed), z = []; for (let i = 0; i < n; i++) { const u = Math.max(1e-9, r()), v = r(); z.push(U.clamp(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v), -3.2, 3.2)); }
    faults.forEach(([i, f]) => z[i] = f); return z; }
  const R = [ { t:'Server-rack temperature', mu:50, sd:2, u:'°C', z:data(7, 200, [[40, 4.6], [95, -4.9], [140, 5.4], [181, 6.1]]), F:[40, 95, 140, 181], maxFA:2,
                m:'Rack temperatures are normally <b>μ = 50 °C, σ = 2 °C</b>. Four real cooling faults are hidden in the stream. Set the alarm threshold <b>k</b> (alarm if |z| > k) to catch <b>all 4</b> with at most <b>2 false alarms</b>.' },
              { t:'Bridge strain gauge', mu:300, sd:12, u:'µε', z:data(21, 300, [[60, 3.5], [170, -3.6], [260, 3.45]]), F:[60, 170, 260], maxFA:4,
                m:'Subtle cracks give readings only about <b>3.5σ</b> away. Catch <b>all 3</b> with at most <b>4 false alarms</b> — too tight and inspectors get alarm fatigue.' },
              { t:'One reading by hand', calc:true, m:'A pacemaker battery normally reads <b>μ = 2.80 V, σ = 0.05 V</b>. Today it reads <b>2.65 V</b>. What is its z-score size |z|? (Doctors replace it if |z| ≥ 3.)', ans:3 } ];
  const count = (r, k) => { let caught = 0, fa = 0; r.z.forEach((z, i) => { if (Math.abs(z) > k) { if (r.F.includes(i)) caught++; else fa++; } }); return { caught, fa }; };
  addGame({
    id:'anomaly', cat:'m-stat', icon:'🚨', title:'Anomaly Hunter', law:'z-scores, Normal Distribution & Control Limits',
    chapter:'Maths · Statistics & Probability',
    mission:'', hint:'z = (x − μ) / σ tells how many standard deviations a reading is from normal. About 95% of normal readings lie within ±2σ and 99.7% within ±3σ. A low threshold catches more faults but raises false alarms; a high one misses faults.',
    learned:'A <b>z-score</b> standardises any reading: z = (x − μ)/σ. Control charts draw <b>control limits</b> at μ ± kσ. Every threshold trades <b>false positives</b> (Type I errors — alarm fatigue) against <b>false negatives</b> (Type II errors — missed faults). k ≈ 3 is the classic quality-control choice.',
    formula:'z = (x − μ) / σ      control limits μ ± kσ      P(|z| > 2) ≈ 4.6% · P(|z| > 3) ≈ 0.27%',
    uses:[['Data centres','Monitoring tools flag servers whose temperature, latency or error rate drift beyond μ ± 3σ.'],['Medical devices','ICU monitors set alarm limits to catch real emergencies without constant false alarms.'],['Manufacturing','Six Sigma quality control stops a production line when parts drift past control limits.'],['Earth science & infrastructure','Seismic and bridge-strain sensors separate real events from background noise with z-scores.']],
    controls:[{id:'k',label:'Alarm threshold k (σ)',min:1,max:7,step:0.1,value:2,dec:1}],
    buttons:[{id:'go',label:'🚨 Arm alarms'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'k', r.calc ? { label:'your |z|', min:0, max:6, step:0.1, value:0 } : { label:'Alarm threshold k (σ)', min:1, max:7, step:0.1, value:2 }); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      if (r.calc) { if (Math.abs(s.p.k - r.ans) < 0.05) { CH.next(s, this, R.length, '|z| = 3.0 → replace the battery ✔'); s.say('z = (2.65 − 2.80) / 0.05 = −3.0.'); } else { s.toast('Not quite'); s.say('z = (x − μ)/σ = (2.65 − 2.80) / 0.05.'); } return; }
      const c = count(r, s.p.k); if (c.caught < r.F.length) { s.toast('Missed ' + (r.F.length - c.caught) + ' real fault(s)!'); s.say('Your threshold is too high — a fault slipped under the limit. Lower k.'); return; }
      if (c.fa > r.maxFA) { s.toast(c.fa + ' false alarms — too many'); s.say('Too sensitive: ordinary noise is triggering alarms. Raise k.'); return; }
      CH.next(s, this, R.length, 'All faults caught, ' + c.fa + ' false alarm' + (c.fa === 1 ? '' : 's') + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r]; if (r.calc) { s.readout('<span class="k">Your |z|:</span> <b>' + s.p.k + '</b>'); return; } const c = count(r, s.p.k);
      s.readout('<span class="k">Limits μ ± kσ:</span> ' + (r.mu - s.p.k * r.sd).toFixed(1) + ' to ' + (r.mu + s.p.k * r.sd).toFixed(1) + ' ' + r.u + '<br><span class="k">Faults caught:</span> <b>' + c.caught + ' / ' + r.F.length + '</b><br><span class="k">False alarms:</span> <b>' + c.fa + '</b> (max ' + r.maxFA + ')'); },
    draw(ctx, s){ U.board(ctx); const r = R[s.data.r];
      if (r.calc) { const M = { X:x => 120 + (x + 4) / 8 * 720, Y:y => 420 - y * 700 }; MA.curve(ctx, M, x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), [-4, 4], '#ffd166', 4);
        U.arrow(ctx, M.X(-3), 470, M.X(-3), 430, '#ff6b9a', 3); U.text(ctx, '2.65 V', M.X(-3), 495, { align:'center', size:15, color:'#ff6b9a' }); U.text(ctx, 'μ = 2.80 V', M.X(0), 495, { align:'center', size:15, color:'#fff' }); CH.roundTag(ctx, s, R.length); return; }
      const n = r.z.length, X = i => 50 + i / n * 860, Y = z => 260 - z * 32, k = s.p.k;
      ctx.fillStyle = 'rgba(126,217,87,.12)'; ctx.fillRect(50, Y(k), 860, Y(-k) - Y(k)); ctx.strokeStyle = '#ff6b9a'; ctx.setLineDash([6, 5]); ctx.lineWidth = 2; [k, -k].forEach(v => { ctx.beginPath(); ctx.moveTo(50, Y(v)); ctx.lineTo(910, Y(v)); ctx.stroke(); }); ctx.setLineDash([]);
      U.text(ctx, 'μ + ' + k + 'σ', 912, Y(k) - 4, { align:'right', size:13, color:'#ff9aa8' }); U.text(ctx, 'μ − ' + k + 'σ', 912, Y(-k) + 16, { align:'right', size:13, color:'#ff9aa8' });
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); r.z.forEach((z, i) => i ? ctx.lineTo(X(i), Y(z)) : ctx.moveTo(X(i), Y(z))); ctx.stroke();
      r.z.forEach((z, i) => { const out = Math.abs(z) > k, f = r.F.includes(i); if (out || f) { MA.dot(ctx, X(i), Y(z), f ? 7 : 5, f ? (out ? '#7ed957' : '#ff4f6d') : '#ffd166'); } });
      U.text(ctx, '● caught fault   ● missed fault   ● false alarm', 50, 500, { size:13, color:'#ccd' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 5 · Precalculus & discrete modelling ================= */

/* Recursive sequences & steady state — Step Simulator */
(() => {
  const R = [
    { t:'Drug dosing', m:'Each dose, half the drug leaves the body: <b>Cₙ₊₁ = 0.5·Cₙ + d</b>, starting at 0. Choose the dose <b>d</b> so the level settles at <b>20 mg/L</b> after 12 doses without ever passing the <b>25 mg/L</b> toxic limit.', x0:0, steps:12, f:(x, u) => 0.5 * x + u, ctl:{ label:'dose d (mg/L per dose)', min:0, max:20, step:0.5, value:0 },
      ok:(xs, u) => Math.abs(xs[xs.length - 1] - 20) <= 0.5 && Math.max(...xs) <= 25, lim:[0, 30], band:[19.5, 20.5], cap:25, why:'Steady state: C* = 0.5C* + d → C* = d / 0.5 = 2d, so d = 10.' },
    { t:'Server queue', m:'600 jobs are waiting and <b>120 new jobs</b> arrive each tick: <b>Qₙ₊₁ = Qₙ + 120 − s</b>. Pick the <b>smallest</b> service rate s that empties the queue within <b>10 ticks</b> (bigger servers cost more).', x0:600, steps:10, f:(x, u) => Math.max(0, x + 120 - u), ctl:{ label:'service rate s (jobs/tick)', min:100, max:300, step:10, value:100 },
      ok:(xs, u) => xs[xs.length - 1] === 0 && u <= 180, lim:[0, 1200], band:[0, 0], why:'The queue shrinks by (s − 120) each tick: 10(s − 120) ≥ 600 → s ≥ 180.' },
    { t:'Engine cool-down', m:'Coolant at 90 °C cools each minute by <b>Tₙ₊₁ = 25 + 0.8(Tₙ − 25)</b>. After how many minutes is it first <b>below 30 °C</b> so a mechanic can safely open the cap?', x0:90, steps:30, f:x => 25 + 0.8 * (x - 25), ctl:{ label:'minutes n', min:0, max:30, step:1, value:0 }, count:true,
      ok:(xs, u) => u === 12, lim:[0, 100], band:[0, 30], why:'Tₙ − 25 = 65·0.8ⁿ < 5 → 0.8ⁿ < 0.077 → n > log(0.077)/log(0.8) = 11.5, so n = 12.' } ];
  const run = (r, u) => { const xs = [r.x0]; for (let i = 0; i < r.steps; i++) xs.push(r.f(xs[i], u)); return xs; };
  addGame({
    id:'recursion', cat:'m-pre', icon:'🔁', title:'Step Simulator', law:'Recursive Sequences, Series & Steady State',
    chapter:'Maths · Precalculus & Discrete Modelling',
    mission:'', hint:'A rule xₙ₊₁ = a·xₙ + b settles at the steady state x* where x* = a·x* + b → x* = b / (1 − a) (when |a| < 1). A constant change each step is arithmetic; a constant ratio is geometric.',
    learned:'Many systems update in steps: <b>xₙ₊₁ = f(xₙ)</b>. Arithmetic sequences add a constant, geometric ones multiply by a ratio. If 0 < a < 1 the sequence xₙ₊₁ = a·xₙ + b converges to the <b>steady state</b> b / (1 − a) — the limit as n → ∞. Doctors, network engineers and mechanics all predict the future this way.',
    formula:'arithmetic: xₙ = x₀ + nd      geometric: xₙ = x₀·rⁿ      xₙ₊₁ = a·xₙ + b → x* = b / (1 − a)',
    uses:[['Medicine','Pharmacists design dosing schedules so drug levels reach a steady state below the toxic limit.'],['Data centres','Queue models (Qₙ₊₁ = Qₙ + arrivals − service) size servers so websites don\'t crash.'],['Automobiles','Engine and battery simulators update temperature and charge step by step.'],['Finance & loans','Savings with interest and loan repayments are geometric sequences and series.']],
    controls:[{id:'u',label:'control',min:0,max:20,step:0.5,value:0,dec:1}],
    buttons:[{id:'go',label:'▶ Run simulation'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'u', r.ctl); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], xs = run(r, s.p.u);
      if (r.ok(xs, s.p.u)) { CH.next(s, this, R.length, 'System under control ✔'); s.say(r.why); return; }
      if (r.cap && Math.max(...xs) > r.cap) { s.toast('Over the toxic limit!'); s.say('The level settles at 2d — keep 2d at 20.'); return; }
      s.toast(r.count ? 'T after ' + s.p.u + ' min = ' + xs[s.p.u].toFixed(1) + ' °C' : 'Target missed'); s.say(r.count ? (xs[s.p.u] >= 30 ? 'Still too hot — wait longer.' : 'It was already below 30 °C earlier — find the FIRST minute.') : r.t === 'Server queue' && xs[xs.length - 1] === 0 ? 'Queue cleared — but a smaller (cheaper) server would also do it.' : this.hint); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], xs = run(r, s.p.u), last = r.count ? xs[s.p.u] : xs[xs.length - 1];
      s.readout('<span class="k">' + (r.count ? 'Value after n steps' : 'Final value') + ':</span> <b>' + last.toFixed(2) + '</b><br><span class="k">Highest value:</span> ' + Math.max(...xs).toFixed(2)); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], xs = run(r, s.p.u), n = xs.length, M = MA.frame(ctx, { x:100, y:60, w:780, h:380 }, [0, n - 1], r.lim, { xl:'step n', yl:r.t, nx:Math.min(10, n - 1) });
      if (r.band[1] > r.band[0]) { ctx.fillStyle = 'rgba(47,143,107,.15)'; ctx.fillRect(M.X(0), M.Y(r.band[1]), 780, M.Y(r.band[0]) - M.Y(r.band[1])); }
      if (r.cap) { ctx.strokeStyle = '#c0392b'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(r.cap)); ctx.lineTo(M.X(n - 1), M.Y(r.cap)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'toxic limit', M.X(n - 1) - 4, M.Y(r.cap) - 6, { align:'right', size:13, color:'#c0392b' }); }
      xs.forEach((x, i) => { const hl = r.count && i === s.p.u; ctx.fillStyle = hl ? '#e3772c' : '#3a6fd8'; const bw = 760 / n * 0.6; ctx.fillRect(M.X(i) - bw / 2, M.Y(U.clamp(x, r.lim[0], r.lim[1])), bw, M.Y(r.lim[0]) - M.Y(U.clamp(x, r.lim[0], r.lim[1]))); });
      MAMO.hop(ctx, xs.map((x, i) => [M.X(i), M.Y(U.clamp(x, r.lim[0], r.lim[1])) - 10]), 0.6, '#7b5cff', 7, 22);   /* xₙ → xₙ₊₁: one step of the rule per hop */
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* Matrices & linear transformations — Frame Rotator */
(() => {
  const SHAPE = [[0, 0], [3, 0], [3, 0.6], [4, 0], [3, -0.6], [3, 0], [0, 0], [0, 1.6], [0.8, 1.6]];
  const R = [ { t:'Solar panel', T:[90, 1, 0], m:'Turn the satellite\'s solar panel (arrow) to face the Sun: rotate it to the gold outline.' },
              { t:'Camera zoom', T:[60, 1.5, 0], m:'An image-processing chip must <b>rotate and scale</b> the picture to match the gold outline.' },
              { t:'Mirror image', T:[0, 1, 1], m:'A medical scanner shows the image mirrored. Undo it: match the gold outline (hint: a reflection has determinant −1).' },
              { t:'Robot arm', T:[135, 2, 0], m:'Move the robot arm\'s gripper frame to the gold target: rotation <i>and</i> extension.' } ];
  const mat = (th, k, mi) => { const c = Math.cos(th * Math.PI / 180) * k, s = Math.sin(th * Math.PI / 180) * k, m = mi ? -1 : 1; return [[c * m, -s], [s * m, c]]; };
  const app = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  addGame({
    id:'matrix', cat:'m-pre', icon:'🔄', title:'Frame Rotator', law:'Matrices & Linear Transformations',
    chapter:'Maths · Precalculus & Discrete Modelling',
    mission:'', hint:'A 2×2 matrix moves every point: rotation by θ is [[cos θ, −sin θ], [sin θ, cos θ]]; multiplying by k scales; flipping the x column mirrors. Watch where the tip of the arrow (4, 0) goes — that is the first column of the matrix.',
    learned:'Matrices are machines that transform coordinates. The <b>columns</b> of a 2×2 matrix are where the unit vectors land. Rotation, scaling and reflection matrices can be multiplied to chain moves; the <b>determinant</b> tells the area scale (k²) and whether the shape was mirrored (negative).',
    formula:'R(θ) = [[cos θ, −sin θ],[sin θ, cos θ]]      (x′, y′) = M·(x, y)      det M = ad − bc',
    uses:[['Space & aeronautics','Spacecraft and drones convert sensor readings between body and Earth frames with rotation matrices.'],['Computer graphics & games','Every 3D game rotates, scales and projects millions of points per frame with matrices.'],['Robotics & manufacturing','Robot arms chain one matrix per joint to place a gripper precisely.'],['Medical imaging','CT and MRI scanners rotate and re-slice images with transformation matrices.']],
    controls:[{id:'th',label:'Rotation θ',min:0,max:345,step:15,value:0,unit:'°'},{id:'k',label:'Scale k',min:0.5,max:3,step:0.5,value:1},{id:'mi',label:'Mirror',options:['no mirror','mirror (flip x)'],value:0}],
    buttons:[{id:'go',label:'🔄 Apply matrix'}],
    round(s){ CH.mission('<b>' + R[s.data.r].t + ':</b> ' + R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const t = R[s.data.r].T, A = mat(t[0], t[1], t[2]), B = mat(s.p.th, s.p.k, s.p.mi);
      const e = Math.max(...[0, 1].flatMap(i => [0, 1].map(j => Math.abs(A[i][j] - B[i][j])))); if (e < 1e-6) CH.next(s, this, R.length, 'Aligned ✔'); else { s.toast('Not aligned yet'); s.say(this.hint); } },
    update(s, dt){ CH.tick(s, dt, this); const M = mat(s.p.th, s.p.k, s.p.mi), f = v => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(2);
      s.readout('<span class="k">Matrix M:</span><br>[ ' + f(M[0][0]) + '  ' + f(M[0][1]) + ' ]<br>[ ' + f(M[1][0]) + '  ' + f(M[1][1]) + ' ]<br><span class="k">det M:</span> ' + f(M[0][0] * M[1][1] - M[0][1] * M[1][0])); },
    draw(ctx, s){ U.space(ctx, s.t); const S = 48, cx = 480, cy = 270, P = ([x, y]) => [cx + x * S, cy - y * S];
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(cx + i * S, 0); ctx.lineTo(cx + i * S, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, cy + i * S); ctx.lineTo(W, cy + i * S); ctx.stroke(); }
      const draw = (M, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); SHAPE.forEach((p, i) => { const [x, y] = P(app(M, p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); };
      const t = R[s.data.r].T; draw(mat(t[0], t[1], t[2]), 'rgba(255,209,102,.7)', 9); draw([[1, 0], [0, 1]], 'rgba(255,255,255,.25)', 2); draw(mat(s.p.th, s.p.k, s.p.mi), '#3df5ff', 4);
      U.text(ctx, 'gold = target · cyan = your transform · faint = original', 20, 500, { size:13, color:'#ccd' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 6 · Calculus ================= */

/* Rates & accumulation — Flow Controller (real time) */
(() => {
  const FLOW = { t:0, ph:0 };   // drawing-only phase for the flowing drops in the rate gauge
  const R = [
    { t:'IV infusion pump', m:'Deliver <b>500 mL</b> of saline over <b>4 hours</b> (accumulated volume = ∫ rate dt). Adjust the drip rate live. Max 200 mL/h.', dur:4, spd:0.25, u:{ label:'drip rate (mL/h)', min:0, max:200, step:5, value:0 }, x0:0, v0:0,
      step:(d, u, dt) => { d.x += u * dt; }, done:d => d.t >= 4, ok:d => Math.abs(d.x - 500) <= 10, why:'∫ rate dt = area under the rate graph: 125 mL/h × 4 h = 500 mL.', yl:'volume (mL)', yr:[0, 800], tgt:[490, 510] },
    { t:'Server-room cooling', m:'Heat raises the room by 0.5 °C/min; cooling power u removes 0.05·u °C/min: <b>dT/dt = 0.5 − 0.05u</b>. For 20 minutes keep <b>18 °C ≤ T ≤ 27 °C</b> and use at most <b>220</b> units of energy (∫u dt).', dur:20, spd:1, u:{ label:'cooling power u', min:0, max:20, step:0.5, value:0 }, x0:24, v0:0,
      step:(d, u, dt) => { d.x += (0.5 - 0.05 * u) * dt; d.e += u * dt; d.lo = Math.min(d.lo, d.x); d.hi = Math.max(d.hi, d.x); }, done:d => d.t >= 20, ok:d => d.lo >= 18 && d.hi <= 27 && d.e <= 220, why:'dT/dt = 0 when u = 10, holding T steady for 200 units of energy. Slightly less cooling lets T drift up but stay under 27 °C.', yl:'temperature (°C)', yr:[15, 35], tgt:[18, 27] },
    { t:'Self-driving car stop', m:'A car at <b>20 m/s</b> must stop <b>at the line, 95–100 m ahead</b>. You control acceleration a (negative = brake). Distance = ∫v dt, speed = ∫a dt.', dur:14, spd:1, u:{ label:'acceleration a (m/s²)', min:-5, max:3, step:0.5, value:0 }, x0:0, v0:20,
      step:(d, a, dt) => { if (d.v <= 0 && a <= 0) { d.v = 0; return; } let nv = d.v + a * dt; if (nv < 0) { const ts = d.v / -a; d.x += d.v * ts / 2; d.v = 0; return; } d.x += (d.v + nv) / 2 * dt; d.v = nv; },
      done:d => d.t >= 14 || (d.v === 0 && d.t > 1), ok:d => d.v === 0 && d.x >= 95 && d.x <= 100.5, why:'Constant braking: v² = 2ad → a = 20² / (2 × 100) = 2 m/s². Stops in t = v/a = 10 s.', yl:'distance (m)', yr:[0, 160], tgt:[95, 100] } ];
  addGame({
    id:'ratecontrol', cat:'m-calc', icon:'🚰', title:'Flow Controller', law:'Rates of Change & Accumulation (Integrals)',
    chapter:'Maths · Calculus (AP / Grade 12)',
    mission:'', hint:'You control a RATE; the gauge shows the ACCUMULATED total = area under your rate graph. Plan first: total needed ÷ time = average rate. Then adjust live.',
    learned:'A <b>derivative</b> is a rate (dV/dt, dT/dt, dv/dt) and an <b>integral</b> adds a rate up over time — the area under its graph. Infusion pumps, thermostats and cruise control are all "rate → accumulation" systems; the Fundamental Theorem of Calculus links the two.',
    formula:'accumulated = ∫ₐᵇ rate(t) dt      v = dx/dt, a = dv/dt      x = ∫ v dt      dT/dt = heating − cooling',
    uses:[['Medical devices','Infusion pumps integrate the flow rate so the total dose is exact.'],['Data centres','Cooling controllers balance dT/dt = heat − cooling and track energy ∫P dt for the power bill.'],['Automobiles','Adaptive cruise control and automatic braking integrate acceleration to stop at the right spot.'],['Space & aeronautics','Rocket guidance integrates thrust → velocity → position every millisecond.']],
    controls:[{id:'u',label:'rate',min:0,max:200,step:5,value:0}],
    buttons:[{id:'go',label:'▶ Start'},{id:'rs',label:'↺ Restart',sec:true}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'u', r.u); this.reset(s); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    reset(s){ const r = R[s.data.r]; Object.assign(s.data, { run:0, t:0, x:r.x0, v:r.v0, e:0, lo:r.x0, hi:r.x0, hist:[] }); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ const d = s.data; if (s.done || d.wait) return; if (id === 'rs') this.reset(s); if (id === 'go' && !d.run) { if (d.t > 0) this.reset(s); s.attempt(); d.run = 1; } },
    update(s, dt){ CH.tick(s, dt, this); const d = s.data, r = R[d.r];
      if (d.run) { const h = dt * r.spd; r.step(d, s.p.u, h); d.t += h; d.hist.push([d.t, s.p.u, d.x]);
        if (r.done(d)) { d.run = 0; if (r.ok(d)) { CH.next(s, this, R.length, 'Perfect control ✔'); s.say(r.why); } else { s.toast('Target missed'); s.say(d.r === 1 ? 'Check: lowest ' + d.lo.toFixed(1) + ' °C, highest ' + d.hi.toFixed(1) + ' °C, energy ' + d.e.toFixed(0) + '. ' + r.why.split('.')[0] + '.' : 'Ended at ' + d.x.toFixed(1) + (d.r === 0 ? ' mL' : ' m') + '. Plan the average rate first, then press ▶ Start again.'); } } }
      s.readout('<span class="k">Time:</span> ' + d.t.toFixed(2) + ' / ' + r.dur + (d.r === 0 ? ' h' : d.r === 1 ? ' min' : ' s') + '<br><span class="k">' + r.yl + ':</span> <b>' + d.x.toFixed(1) + '</b>' + (d.r === 1 ? '<br><span class="k">Energy used ∫u dt:</span> ' + d.e.toFixed(0) + ' / 220' : d.r === 2 ? '<br><span class="k">Speed:</span> ' + d.v.toFixed(1) + ' m/s' : '')); },
    draw(ctx, s){ U.lab(ctx); const d = s.data, r = R[d.r], M = MA.frame(ctx, { x:100, y:60, w:560, h:380 }, [0, r.dur], r.yr, { xl:'time', yl:r.yl });
      ctx.fillStyle = 'rgba(47,143,107,.15)'; ctx.fillRect(M.X(0), M.Y(r.tgt[1]), 560, Math.max(3, M.Y(r.tgt[0]) - M.Y(r.tgt[1])));
      ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(r.x0)); d.hist.forEach(([t, , x]) => ctx.lineTo(M.X(t), M.Y(U.clamp(x, r.yr[0], r.yr[1])))); ctx.stroke();
      // rate gauge
      ctx.fillStyle = '#fff'; U.rr(ctx, 720, 60, 200, 380, 16); ctx.fill(); U.text(ctx, 'your rate', 820, 90, { align:'center', size:15 }); const u = s.p.u, mn = r.u.min, mx = r.u.max, fr = (u - mn) / (mx - mn);
      ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(800, 110, 40, 300); ctx.fillStyle = u < 0 ? '#e2463c' : '#3a6fd8'; ctx.fillRect(800, 410 - fr * 300, 40, fr * 300); U.text(ctx, '' + u, 820, 432, { align:'center', size:18 });
      { const t = MAMO.now(), top = 410 - fr * 300; ctx.save(); ctx.beginPath(); ctx.rect(800, 110, 40, 300); ctx.clip(); ctx.fillStyle = u < 0 ? '#e2463c' : '#3a6fd8'; ctx.beginPath(); ctx.moveTo(800, top + 6);   /* the surface ripples */
        for (let x = 0; x <= 40; x += 4) ctx.lineTo(800 + x, top - 3 * Math.sin(x / 7 + t * 3)); ctx.lineTo(840, top + 6); ctx.fill(); ctx.restore();
        const dt = Math.max(0, Math.min(0.1, t - (FLOW.t || t))); FLOW.t = t; FLOW.ph += dt * Math.max(0, u - mn) / (mx - mn) * 1.2;   // phase advances at a speed ∝ your rate
        if (d.r < 2 && u > 0) for (let i = 0; i < 3; i++) { const q = MAMO.fr(FLOW.ph + i / 3); MAMO.blob(ctx, 776, 130 + q * 270, d.r ? 3.5 : 4.5, d.r ? '#9fd3ff' : '#3a6fd8', MAMO.fade(q)); } }   /* IV drops / cold air */
      if (d.r === 2) { ctx.fillStyle = '#5b6378'; ctx.fillRect(100, 470, 560, 8); ctx.fillStyle = '#c0392b'; ctx.fillRect(100 + 560 * 100 / 160 - 2, 460, 4, 28); U.text(ctx, '🚗', 100 + 560 * U.clamp(d.x, 0, 160) / 160 - 16, 474, { size:26 }); }
      if (!d.run && !d.t) U.text(ctx, 'Press ▶ Start, then steer the rate live', 380, 250, { align:'center', size:20, color:'#5b4b8a' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Optimisation & derivatives — Peak Finder */
(() => {
  const R = [ { t:'Open-top box', f:x => x * (30 - 2 * x) ** 2, xr:[0, 15], opt:5, tol:0.01, type:'max', yl:'volume (cm³)', m:'Cut squares of side <b>x</b> from the corners of a <b>30 × 30 cm</b> sheet and fold up the sides. Choose x for the <b>biggest volume</b> V = x(30 − 2x)².', ctl:{ label:'cut size x (cm)', min:0, max:15, step:0.5, value:1 } },
              { t:'Drink can design', f:r => 2 * Math.PI * r * r + 2000 / r, xr:[2, 10], opt:Math.cbrt(500 / Math.PI), tol:0.06, type:'min', yl:'metal area (cm²)', m:'A can must hold <b>1000 cm³</b>. Its metal area is S = 2πr² + 2000/r. Pick the radius that uses the <b>least metal</b>.', ctl:{ label:'radius r (cm)', min:2, max:10, step:0.05, value:2 } },
              { t:'Payload release', f:t => 30 * t - 4.9 * t * t, xr:[0, 6], opt:30 / 9.8, tol:0.05, type:'max', yl:'height (m)', m:'A rescue flare\'s height is h(t) = 30t − 4.9t². Release the parachute exactly at the <b>peak</b>, when the vertical speed h′(t) = 0.', ctl:{ label:'release time t (s)', min:0, max:6, step:0.05, value:0 } },
              { t:'Medicine peak', f:t => 20 * (Math.exp(-0.2 * t) - Math.exp(-t)), xr:[0, 8], opt:Math.log(5) / 0.8, tol:0.05, type:'max', yl:'concentration (mg/L)', m:'After a tablet, the blood level is C(t) = 20(e^(−0.2t) − e^(−t)). Nurses take a blood sample at the <b>peak</b>. When is it? (Set C′(t) = 0.)', ctl:{ label:'sample time t (h)', min:0, max:8, step:0.05, value:0 } } ];
  const der = (f, x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
  addGame({
    id:'optimize', cat:'m-calc', icon:'⛰️', title:'Peak Finder', law:'Derivatives & Optimisation',
    chapter:'Maths · Calculus (AP / Grade 12)',
    mission:'', hint:'At a maximum or minimum the curve is momentarily flat: the derivative (slope of the tangent) is 0. Watch the tangent line and the slope readout — slide until the slope is zero, then check which side it changes sign.',
    learned:'The <b>derivative</b> f′(x) is the slope of the tangent line. At a peak or valley f′(x) = 0; the <b>second derivative</b> (or a sign change of f′) tells max from min. This one idea designs boxes and cans with the least material, times rocket burns and finds when a drug peaks in the blood.',
    formula:'f′(x) = lim (f(x+h) − f(x))/h      optimum where f′(x) = 0      f″(x) < 0 → maximum · f″(x) > 0 → minimum',
    uses:[['Manufacturing & packaging','Can, bottle and box makers minimise material for a given volume — billions of units a year.'],['Space & aeronautics','Mission planners find peak altitude, best launch angles and fuel-optimal burns with derivatives.'],['Medicine','Pharmacologists find the time of peak drug concentration (Tmax) to schedule doses and tests.'],['Energy & data centres','Engineers find the cooling setting that minimises total power cost.']],
    controls:[{id:'x',label:'x',min:0,max:15,step:0.5,value:1,dec:2}],
    buttons:[{id:'go',label:'⛰️ Choose this point'}],
    round(s){ const r = R[s.data.r]; MA.cfg(s, 'x', r.ctl); CH.mission('<b>' + r.t + ':</b> ' + r.m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], x = s.p.x;
      if (Math.abs(x - r.opt) <= r.tol) CH.next(s, this, R.length, (r.type === 'max' ? 'Maximum' : 'Minimum') + ' found at ' + x + ' ✔');
      else { const d = der(r.f, x); s.toast('Slope here is ' + d.toFixed(2) + ', not 0'); s.say(d > 0 === (r.type === 'max') ? 'The slope is ' + (d > 0 ? 'positive' : 'negative') + ' — the ' + (r.type === 'max' ? 'peak' : 'valley') + ' is further RIGHT.' : 'You went past it — the ' + (r.type === 'max' ? 'peak' : 'valley') + ' is further LEFT.'); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], x = s.p.x; s.readout('<span class="k">f(x):</span> <b>' + r.f(x).toFixed(2) + '</b><br><span class="k">slope f′(x):</span> <b>' + der(r.f, x).toFixed(3) + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], ys = Array.from({ length:101 }, (_, i) => r.f(r.xr[0] + (r.xr[1] - r.xr[0]) * i / 100)), lo = Math.min(0, ...ys), hi = Math.max(...ys) * 1.1;
      const yr = r.type === 'min' ? [Math.min(...ys) * 0.8, Math.min(Math.max(...ys), Math.min(...ys) * 3)] : [lo, hi], M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, r.xr, yr, { xl:r.ctl.label, yl:r.yl });
      ctx.save(); ctx.beginPath(); ctx.rect(110, 60, 760, 380); ctx.clip(); MA.curve(ctx, M, r.f, r.xr, '#3a6fd8', 4); MAMO.trace(ctx, M, r.f, r.xr, { per:6, col:'#7b5cff', r:5 });   /* a point rides the curve at a steady x-speed */
      const x = s.p.x, y = r.f(x), d = der(r.f, x), dx = (r.xr[1] - r.xr[0]) * 0.15; ctx.strokeStyle = '#e3772c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(M.X(x - dx), M.Y(y - d * dx)); ctx.lineTo(M.X(x + dx), M.Y(y + d * dx)); ctx.stroke(); ctx.restore();
      MA.dot(ctx, M.X(x), M.Y(y), 8, '#e2463c'); U.text(ctx, 'tangent slope ' + d.toFixed(2), M.X(x) + 12, M.Y(y) - 14, { size:14, color:'#e3772c' }); CH.roundTag(ctx, s, R.length); }
  });
})();
