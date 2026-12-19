/* ================= MATHS · extra games covering the remaining chapter topics ================= */
/* A small factory for round-based "dial in the answer" games: each round has its own slider set-up,
   a check, an explanation and its own drawing. */
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
MA._defs = [];
// Study notes built from a game's own rounds, used when no hand-written notes exist
MA.autoStudy = () => { if (!window.STUDY) return; MA._defs.forEach(def => { const id = def.meta.id; if (STUDY[id]) return;
  const sent = strip(def.meta.learned).split(/(?<=[.!?])\s+/).filter(x => x.length > 12).slice(0, 4);
  const q = def.rounds.filter(r => r.ans != null && !r.ok).slice(0, 3).map(r => { const u = (((r.ctl && r.ctl.v && r.ctl.v.label) || '').match(/\(([^)]+)\)\s*$/) || [])[1] || '';
    return [strip(r.m), Math.round(r.ans * 1000) / 1000, u, strip(r.why || '')]; });
  STUDY[id] = { c: sent, f: strip(def.meta.formula).split(/\s{3,}/).filter(Boolean).map(x => [x, '']), v: [],
    ex: strip((def.rounds.find(r => r.why) || {}).why || ''), q,
    b: ['Where else in your town or home could this idea be at work?', 'What would go wrong in the real world if someone got this calculation wrong?'],
    w: (def.meta.uses || []).map(u => u[0]), k: def.tryIt || 'Find one real example of this at home, school or on the news and estimate the numbers yourself.' }; }); };
addEventListener('load', () => { try { MA.autoStudy(); } catch (e) {} });
// lesson videos (YouTube) and further reading links for these games
MA.video = (id, v) => { if (!v || !window.Tutorials) return; const yid = u => { const m = /(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/.exec(u || ''); return m ? 'watch?v=' + m[1] : null; };
  const a = yid(v[0]), b = yid(v[1]); if (a) Tutorials.list[id] = [a, b, v[2] || '']; };
MA.roundGame = def => {
  const R = def.rounds; MA._defs.push(def); if (def.diff) (window.GAME_DIFF = window.GAME_DIFF || {})[def.meta.id] = def.diff;
  if (def.read) def.meta.uses = (def.meta.uses || []).concat([['📖 Watch & read', def.read.map(([t, u]) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>').join(' · ')]]);
  if (def.video) (window.PENDING_VIDEOS = window.PENDING_VIDEOS || []).push([def.meta.id, def.video]);
  addGame(Object.assign({
    controls: def.controls || [{ id:'v', label:'answer', min:0, max:100, step:1, value:0, dec:2 }],
    buttons: [{ id:'go', label: def.btn || '✅ Check' }],
    round(s){ const r = R[s.data.r]; for (const id in (r.ctl || {})) MA.cfg(s, id, r.ctl[id]); (def.controls || []).forEach(c => s.show(c.id, !r.ctl || id_in(r.ctl, c.id)));
      const P = window.playOf ? playOf(def.meta.id, s.data.r) : { r:{} }; CH.mission('<b>' + (P.r.t || r.t) + ':</b> ' + (P.r.m || r.m)); s.say(P.h || def.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      const ok = r.ok ? r.ok(s.p) : Math.abs(s.p.v - r.ans) <= (r.tol != null ? r.tol : 1e-6);
      const P = window.playOf ? playOf(def.meta.id, s.data.r) : { r:{} };
      if (ok) { CH.next(s, this, R.length, r.win || 'Correct ✔'); if (r.why) s.say(P.r.why || r.why); }
      else { s.toast(r.miss ? r.miss(s.p) : 'Not yet'); s.say(r.help ? (P.r.help || r.help) : (P.h || def.hint)); } },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r]; s.readout(r.ro ? r.ro(s.p) : '<span class="k">' + (window.TL ? TL('Your answer:') : 'Your answer:') + '</span> <b>' + s.p.v + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r]; if (r.draw) r.draw(ctx, s.p, s); else MA.scene(ctx, s, def, r); CH.roundTag(ctx, s, R.length); }
  }, def.meta));
  function id_in(o, k){ return Object.prototype.hasOwnProperty.call(o, k); }
};
/* ---------- Algebra: piecewise functions, break-even, time-to-threshold ---------- */
MA.roundGame({
  meta:{ id:'threshold', cat:'m-alg', icon:'⏱️', title:'Threshold Planner', law:'Piecewise Functions, Break-even & Time-to-Threshold',
    chapter:'Maths · Algebra & Functions',
    learned:'<b>Piecewise functions</b> change rule at a threshold (tax bands, electricity tariffs, speed limits). <b>Break-even</b> is where two lines meet (cost = revenue). To find <b>when</b> an exponential reaches a level, undo the exponent with a <b>logarithm</b>: t = −ln(fraction)/k.',
    formula:'f(x) = { a₁x for x ≤ c; a₁c + a₂(x − c) for x > c }      break-even: F + vx = px → x = F/(p − v)      y = A(1 − e^(−t/τ)) → t = −τ·ln(1 − y/A)',
    uses:[['Data centres & utilities','Electricity is billed in tiered (piecewise) rates; operators plan load to stay under the expensive band.'],['Start-ups & factories','Every business plan has a break-even chart: how many units before profit starts.'],['Electronics & medical devices','Camera flashes and defibrillators charge as V = V₀(1 − e^(−t/RC)); engineers solve for the ready time.'],['Food safety & cars','Newton\'s law of cooling tells cooks and engineers when food or an engine reaches a safe temperature.']] },
  hint:'Piecewise: work band by band. Break-even: fixed cost ÷ profit per unit. Exponential threshold: isolate the exponential, then take ln of both sides.',
  controls:[{ id:'v', label:'answer', min:0, max:100, step:1, value:0, dec:2 }],
  rounds:[
    { t:'Data-centre power bill', m:'The tariff is <b>$0.10/kWh for the first 1000 kWh</b> and <b>$0.15/kWh above that</b>. The monthly budget is <b>$250</b>. What is the most energy you can use?', ans:2000,
      ctl:{ v:{ label:'energy used (kWh)', min:0, max:3000, step:50, value:0 } }, why:'First band costs $100. The remaining $150 buys 150 / 0.15 = 1000 kWh more → 2000 kWh.',
      ro:p => '<span class="k">Bill:</span> <b>$' + (p.v <= 1000 ? 0.1 * p.v : 100 + 0.15 * (p.v - 1000)).toFixed(2) + '</b> (budget $250)',
      draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 3000], [0, 400], { xl:'energy (kWh)', yl:'bill ($)', nx:6, ny:4 }); MA.curve(ctx, M, x => x <= 1000 ? 0.1 * x : 100 + 0.15 * (x - 1000), [0, 3000], '#3a6fd8', 4); MAMO.trace(ctx, M, x => x <= 1000 ? 0.1 * x : 100 + 0.15 * (x - 1000), [0, 3000], { per:6 });
        ctx.strokeStyle = '#c0392b'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(250)); ctx.lineTo(M.X(3000), M.Y(250)); ctx.stroke(); ctx.setLineDash([]); MA.dot(ctx, M.X(p.v), M.Y(p.v <= 1000 ? 0.1 * p.v : 100 + 0.15 * (p.v - 1000)), 9, '#e3772c'); U.text(ctx, 'budget $250', M.X(2950), M.Y(250) - 8, { align:'right', size:13, color:'#c0392b' }); } },
    { t:'3D-printing start-up', m:'A printer costs <b>$1200</b> up front. Each part costs <b>$3</b> in material and sells for <b>$7</b>. How many parts until you <b>break even</b>?', ans:300,
      ctl:{ v:{ label:'parts sold', min:0, max:600, step:10, value:0 } }, why:'Profit per part = 7 − 3 = $4. 1200 / 4 = 300 parts.',
      ro:p => '<span class="k">Cost:</span> $' + (1200 + 3 * p.v) + ' · <span class="k">Revenue:</span> $' + 7 * p.v,
      draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 600], [0, 4200], { xl:'parts', yl:'$', nx:6, ny:6 }); MA.curve(ctx, M, x => 1200 + 3 * x, [0, 600], '#e2463c', 3); MA.curve(ctx, M, x => 7 * x, [0, 600], '#2f8f6b', 3);
        for (let i = 0; i < 4; i++) MAMO.trace(ctx, M, x => 1200 + 3 * x, [0, 600], { per:7, ph:i / 4, col:'#e2463c', r:4 }); for (let i = 0; i < 5; i++) MAMO.trace(ctx, M, x => 7 * x, [0, 600], { per:9, ph:i / 5 + 0.1, col:'#2f8f6b', r:4, yr:[0, 4200] });
        U.text(ctx, 'cost', M.X(560), M.Y(1200 + 3 * 560) + 22, { size:14, color:'#e2463c' }); U.text(ctx, 'revenue', M.X(470), M.Y(7 * 470) - 10, { size:14, color:'#2f8f6b' }); ctx.strokeStyle = '#7b6aa8'; ctx.beginPath(); ctx.moveTo(M.X(p.v), M.Y(0)); ctx.lineTo(M.X(p.v), M.Y(4200)); ctx.stroke(); } },
    { t:'Camera-flash charge time', m:'A flash capacitor charges as <b>V = 12(1 − e^(−t/2))</b> volts (t in seconds). The flash is ready at <b>9 V</b>. When is it ready?', ans:2 * Math.log(4), tol:0.05,
      ctl:{ v:{ label:'time t (s)', min:0, max:8, step:0.05, value:0 } }, why:'9 = 12(1 − e^(−t/2)) → e^(−t/2) = 0.25 → t = −2 ln 0.25 = 2.77 s.',
      ro:p => '<span class="k">V(t):</span> <b>' + (12 * (1 - Math.exp(-p.v / 2))).toFixed(2) + ' V</b>',
      draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 8], [0, 13], { xl:'t (s)', yl:'V', nx:8 }); MA.curve(ctx, M, t => 12 * (1 - Math.exp(-t / 2)), [0, 8], '#3a6fd8', 4); MAMO.trace(ctx, M, t => 12 * (1 - Math.exp(-t / 2)), [0, 8], { per:6 });
        ctx.strokeStyle = '#2f8f6b'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(9)); ctx.lineTo(M.X(8), M.Y(9)); ctx.stroke(); ctx.setLineDash([]); MA.dot(ctx, M.X(p.v), M.Y(12 * (1 - Math.exp(-p.v / 2))), 9, '#e3772c'); } },
    { t:'Engine cool-down (Newton\'s law)', m:'Coolant at <b>90 °C</b> in a <b>20 °C</b> garage follows <b>T = 20 + 70e^(−0.1t)</b> (t in minutes). When does it reach <b>60 °C</b>?', ans:10 * Math.log(70 / 40), tol:0.05,
      ctl:{ v:{ label:'time t (min)', min:0, max:20, step:0.05, value:0 } }, why:'60 = 20 + 70e^(−0.1t) → e^(−0.1t) = 40/70 → t = 10 ln(1.75) = 5.60 min.',
      ro:p => '<span class="k">T(t):</span> <b>' + (20 + 70 * Math.exp(-0.1 * p.v)).toFixed(2) + ' °C</b>',
      draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 20], [0, 100], { xl:'t (min)', yl:'°C', nx:10 }); MA.curve(ctx, M, t => 20 + 70 * Math.exp(-0.1 * t), [0, 20], '#e3772c', 4); MAMO.trace(ctx, M, t => 20 + 70 * Math.exp(-0.1 * t), [0, 20], { per:6 });
        ctx.strokeStyle = '#2f8f6b'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(60)); ctx.lineTo(M.X(20), M.Y(60)); ctx.stroke(); ctx.setLineDash([]); MA.dot(ctx, M.X(p.v), M.Y(20 + 70 * Math.exp(-0.1 * p.v)), 9, '#3a6fd8'); } } ]
});

/* ---------- Geometry: midpoint, clearance, dot-product cones, inscribed circles, packing ---------- */
(() => {
  const d = (a, b, x, y) => Math.hypot(a - x, b - y);
  const rings = (ctx, x, y, R, col) => { for (let i = 0; i < 3; i++) { const q = MAMO.fr(MAMO.now() / 2.4 + i / 3); if (MAMO.now() <= 0) continue; ctx.save(); ctx.globalAlpha = 0.6 * (1 - q); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 8 + q * R, 0, 7); ctx.stroke(); ctx.restore(); } };   /* radio waves spreading */
  const grid = (ctx, xr, yr) => MA.frame(ctx, { x:150, y:50, w:600, h:400 }, xr, yr, { xl:'x (m)', yl:'y (m)', nx:6, ny:4 });
  MA.roundGame({
    meta:{ id:'packer', cat:'m-geo', icon:'📦', title:'Clearance Packer', law:'Midpoint, Distance, Dot Product & Inscribed Circles',
      chapter:'Maths · Geometry & Spatial Reasoning',
      learned:'Layout engineers use coordinate geometry every day: the <b>midpoint</b> ((x₁+x₂)/2, (y₁+y₂)/2), the <b>distance formula</b> for clearances, the <b>dot product</b> a·b = |a||b|cos θ to test whether something is inside a sensor\'s cone, and <b>inscribed circles</b> to find the biggest part that fits a space.',
      formula:'M = ((x₁+x₂)/2, (y₁+y₂)/2)      d = √(Δx² + Δy²) ≥ clearance      cos θ = (a·b)/(|a||b|)      right triangle inradius r = (a + b − c)/2',
      uses:[['Data centres','Racks are placed with minimum clearances from heat sources and walls for airflow and safety.'],['Space & aeronautics','Radar and camera fields of view are cones; the dot product decides what a sensor can see.'],['Construction','Relay antennas, lights and supports are centred with midpoints; clearances are code requirements.'],['Manufacturing','The largest fan, pipe or bolt circle that fits a corner is an inscribed-circle problem.']] },
    hint:'Midpoint = average the x\'s and the y\'s. Clearance: d = √(Δx² + Δy²) must be at least the limit. Cone test: the angle between the sensor\'s direction and the target must be below the half-angle — use the dot product.',
    controls:[{ id:'x', label:'x', min:0, max:12, step:0.5, value:0, dec:1 }, { id:'y', label:'y', min:0, max:8, step:0.5, value:0, dec:1 }, { id:'v', label:'r', min:0, max:5, step:0.1, value:0, dec:1 }],
    btn:'📦 Place it',
    rounds:[
      { t:'Relay antenna', m:'Two radio towers stand at <b>(2, 3)</b> and <b>(10, 7)</b>. Put the relay exactly at their <b>midpoint</b>.', ctl:{ x:{ value:0 }, y:{ value:0 } }, ok:p => p.x === 6 && p.y === 5,
        why:'M = ((2+10)/2, (3+7)/2) = (6, 5).', ro:p => '<span class="k">Distance to tower A:</span> ' + d(p.x, p.y, 2, 3).toFixed(2) + ' m<br><span class="k">to tower B:</span> ' + d(p.x, p.y, 10, 7).toFixed(2) + ' m',
        draw:(ctx, p) => { const M = grid(ctx, [0, 12], [0, 8]); [[2, 3], [10, 7]].forEach(([a, b]) => { U.text(ctx, '🗼', M.X(a) - 12, M.Y(b) + 8, { size:24 }); rings(ctx, M.X(a), M.Y(b) - 14, 60, '#7b6aa8'); }); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#7b6aa8'; ctx.beginPath(); ctx.moveTo(M.X(2), M.Y(3)); ctx.lineTo(M.X(10), M.Y(7)); ctx.stroke(); ctx.setLineDash([]); MA.dot(ctx, M.X(p.x), M.Y(p.y), 10, '#e3772c'); } },
      { t:'Server rack in a hot room', m:'Place a rack centre at least <b>3 m from both heaters</b> at (3, 4) and (9, 4), and within <b>2.5 m of the cold-air vent</b> at (6, 7.5).', ctl:{ x:{ value:0 }, y:{ value:0 } },
        ok:p => d(p.x, p.y, 3, 4) >= 3 && d(p.x, p.y, 9, 4) >= 3 && d(p.x, p.y, 6, 7.5) <= 2.5, why:'Any point inside the vent circle but outside both heater circles works — that is a feasible region made of circles.',
        ro:p => '<span class="k">to heater 1:</span> ' + d(p.x, p.y, 3, 4).toFixed(2) + ' (≥ 3)<br><span class="k">to heater 2:</span> ' + d(p.x, p.y, 9, 4).toFixed(2) + ' (≥ 3)<br><span class="k">to vent:</span> ' + d(p.x, p.y, 6, 7.5).toFixed(2) + ' (≤ 2.5)',
        draw:(ctx, p) => { const M = grid(ctx, [0, 12], [0, 8]), S = 50; [[3, 4, 3, 'rgba(226,70,60,.18)'], [9, 4, 3, 'rgba(226,70,60,.18)'], [6, 7.5, 2.5, 'rgba(58,111,216,.15)']].forEach(([a, b, r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(M.X(a), M.Y(b), r * S, 0, 7); ctx.fill(); });
          [[3, 4], [9, 4]].forEach(([a, b]) => { for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4 + 0.3, q = MAMO.fr(MAMO.now() / 3 + i * 0.37); MAMO.blob(ctx, M.X(a) + Math.cos(ang) * q * 140, M.Y(b) + Math.sin(ang) * q * 140, 3, '#e2463c', MAMO.fade(q) * 0.8); } });
          for (let i = 0; i < 5; i++) { const q = MAMO.fr(MAMO.now() / 3 + i / 5); MAMO.blob(ctx, M.X(6) + (i - 2) * 22, M.Y(7.5) + 12 + q * 90, 3, '#3a6fd8', MAMO.fade(q) * 0.8); }
          U.text(ctx, '🔥', M.X(3) - 10, M.Y(4) + 8, { size:20 }); U.text(ctx, '🔥', M.X(9) - 10, M.Y(4) + 8, { size:20 }); U.text(ctx, '❄️', M.X(6) - 10, M.Y(7.5) + 8, { size:20 }); ctx.fillStyle = '#2b2340'; ctx.fillRect(M.X(p.x) - 10, M.Y(p.y) - 14, 20, 28); } },
      { t:'Radar field of view', m:'A radar at the origin points along <b>(4, 3)</b> and sees <b>±25°</b> around that direction, out to <b>10 km</b>. Park the drone where the radar can see it (use x, y in km).', ctl:{ x:{ value:0 }, y:{ value:6 } },
        ok:p => { const r = Math.hypot(p.x, p.y); if (!r || r > 10) return false; return (4 * p.x + 3 * p.y) / (5 * r) >= Math.cos(25 * Math.PI / 180); }, why:'cos θ = (4x + 3y)/(5·r) must be at least cos 25° = 0.906, and r ≤ 10 km.',
        ro:p => { const r = Math.hypot(p.x, p.y), c = r ? (4 * p.x + 3 * p.y) / (5 * r) : 0; return '<span class="k">dot product a·b:</span> ' + (4 * p.x + 3 * p.y).toFixed(1) + '<br><span class="k">angle off the beam:</span> <b>' + (Math.acos(U.clamp(c, -1, 1)) * 180 / Math.PI).toFixed(1) + '°</b><br><span class="k">range:</span> ' + r.toFixed(2) + ' km'; },
        draw:(ctx, p) => { const M = grid(ctx, [0, 12], [0, 8]), a0 = Math.atan2(3, 4), S = 50; ctx.fillStyle = 'rgba(47,143,107,.18)'; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.arc(M.X(0), M.Y(0), 10 * S, -a0 - 25 * Math.PI / 180, -a0 + 25 * Math.PI / 180); ctx.fill();
          U.arrow(ctx, M.X(0), M.Y(0), M.X(8), M.Y(6), '#2f8f6b', 3);
          { const b = -a0 + 25 * Math.PI / 180 * Math.sin(MAMO.now() * 1.3); ctx.strokeStyle = 'rgba(47,143,107,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.lineTo(M.X(0) + Math.cos(b) * 10 * S, M.Y(0) + Math.sin(b) * 10 * S); ctx.stroke(); }
          U.text(ctx, '🚁', M.X(p.x) - 12, M.Y(p.y) + 8, { size:24 }); } },
      { t:'Cooling fan in a corner bracket', m:'A right-triangle bracket has legs <b>6 cm</b> and <b>8 cm</b>. What is the radius of the <b>largest round fan</b> that fits inside (the inscribed circle)?', ctl:{ v:{ label:'fan radius r (cm)', min:0, max:5, step:0.1, value:0 } }, ok:p => Math.abs(p.v - 2) < 0.01,
        why:'Hypotenuse c = 10. For a right triangle r = (a + b − c)/2 = (6 + 8 − 10)/2 = 2 cm. (Also r = Area / semi-perimeter = 24/12.)', ro:p => '<span class="k">Fan radius:</span> <b>' + p.v + ' cm</b>',
        draw:(ctx, p) => { const S = 45, ox = 300, oy = 450; ctx.fillStyle = '#e9dcc7'; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 8 * S, oy); ctx.lineTo(ox, oy - 6 * S); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.stroke();
          ctx.strokeStyle = p.v > 2.001 ? '#c0392b' : '#3a6fd8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox + p.v * S, oy - p.v * S, p.v * S, 0, 7); ctx.stroke();
          { const cx = ox + p.v * S, cy = oy - p.v * S, L = Math.max(8, p.v * S * 0.85), a = MAMO.now() * 2.5; ctx.fillStyle = 'rgba(58,111,216,.35)'; for (let k = 0; k < 3; k++) { const b = a + k * 2.094; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, L, b, b + 0.6); ctx.closePath(); ctx.fill(); } MA.dot(ctx, cx, cy, 4, '#2b2340'); } U.text(ctx, '8 cm', ox + 4 * S, oy + 22, { align:'center', size:15 }); U.text(ctx, '6 cm', ox - 50, oy - 3 * S, { size:15 }); } },
      { t:'Heat-sink fins', m:'A heat sink base is <b>10 cm</b> wide. Each fin is <b>0.2 cm</b> thick and fins need a <b>0.6 cm air gap</b> between them. How many fins fit? (More fins = more surface area = better cooling.)', ctl:{ v:{ label:'number of fins', min:1, max:20, step:1, value:1 } }, ok:p => p.v === 13,
        why:'n fins need 0.2n + 0.6(n − 1) ≤ 10 → 0.8n ≤ 10.6 → n = 13. Each extra fin adds surface area for heat to escape.', miss:p => (0.2 * p.v + 0.6 * (p.v - 1) > 10 ? 'Too many — fins would be closer than 0.6 cm' : 'There is room for more fins'),
        ro:p => '<span class="k">Width used:</span> <b>' + (0.2 * p.v + 0.6 * (p.v - 1)).toFixed(1) + ' cm</b> of 10 cm',
        draw:(ctx, p) => { const S = 70, ox = 130; ctx.fillStyle = '#9aa3b5'; ctx.fillRect(ox, 400, 10 * S, 30); const w = 0.2 * p.v + 0.6 * (p.v - 1); for (let i = 0; i < p.v; i++) { ctx.fillStyle = w > 10 ? '#c0392b' : '#5b6378'; ctx.fillRect(ox + i * 0.8 * S, 160, 0.2 * S, 240); }
          for (let i = 0; i < 12; i++) { const q = MAMO.fr(MAMO.now() / 3.5 + i * 0.29), x = ox + 20 + i * 57 + 5 * Math.sin(q * 9 + i); MAMO.blob(ctx, x, 395 - q * 260, 3, '#e3772c', MAMO.fade(q) * 0.7); }   /* warm air rising off the base */
          U.text(ctx, '10 cm', ox + 5 * S, 460, { align:'center', size:15 }); } } ]
  });
})();

/* ---------- Trigonometry: unit circle, radians, law of cosines, crank kinematics ---------- */
(() => {
  const piston = (r, L, th) => r * Math.cos(th) + Math.sqrt(L * L - r * r * Math.sin(th) ** 2);
  MA.roundGame({
    meta:{ id:'crank', cat:'m-trig', icon:'⚙️', title:'Engine Crank', law:'Unit Circle, Radians & the Law of Cosines',
      chapter:'Maths · Trigonometry & Periodic Functions',
      learned:'On the <b>unit circle</b> a point at angle θ is (cos θ, sin θ). <b>Radians</b> measure angle by arc length: s = rθ, and 2π rad = 360°. The <b>law of cosines</b> c² = a² + b² − 2ab cos C solves any triangle with two sides and the angle between them — exactly what links a crank, a connecting rod and a piston.',
      formula:'(x, y) = (r cos θ, r sin θ)      s = rθ      180° = π rad      c² = a² + b² − 2ab·cos C      piston x = r cos θ + √(L² − r² sin² θ)',
      uses:[['Automobiles','Engine designers use crank geometry to find piston position, speed and vibration at every angle.'],['Construction','Crane operators compute the distance between boom tips and loads with the law of cosines.'],['Robotics & manufacturing','Wheels, gears and robot joints convert between radians and arc length (s = rθ).'],['Space & navigation','Satellites and ships turn angles and distances into positions with the unit circle and triangle laws.']] },
    hint:'Unit circle: cos is the x-coordinate, sin is the y-coordinate. Arc length s = rθ only works in radians. Law of cosines: c² = a² + b² − 2ab cos C.',
    rounds:[
      { t:'Crank position', m:'On the unit circle, set the crank to the angle where <b>cos θ = −0.5</b> and <b>sin θ is positive</b>.', ctl:{ v:{ label:'crank angle θ (°)', min:0, max:360, step:5, value:0 } }, ans:120,
        why:'cos θ = −0.5 at 120° and 240°; sin is positive only at 120° (2π/3 rad).', ro:p => '<span class="k">cos θ:</span> ' + Math.cos(p.v * Math.PI / 180).toFixed(3) + ' · <span class="k">sin θ:</span> ' + Math.sin(p.v * Math.PI / 180).toFixed(3) + '<br><span class="k">in radians:</span> ' + (p.v * Math.PI / 180).toFixed(3),
        draw:(ctx, p) => { const cx = 480, cy = 260, R = 180, a = p.v * Math.PI / 180; ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - 220, cy); ctx.lineTo(cx + 220, cy); ctx.moveTo(cx, cy - 220); ctx.lineTo(cx, cy + 220); ctx.stroke();
          { const b = MAMO.now() * 2 * Math.PI / 8, gx = cx + R * Math.cos(b), gy = cy - R * Math.sin(b); if (MAMO.now() > 0) { MAMO.blob(ctx, gx, gy, 6, '#7b5cff', 0.7); MAMO.blob(ctx, gx, cy, 4, '#7b5cff', 0.5); } }   /* a point goes round anticlockwise; its shadow on the x-axis is cos θ */
          const x = cx + R * Math.cos(a), y = cy - R * Math.sin(a); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, cy); ctx.stroke(); ctx.setLineDash([]); U.arrow(ctx, cx, cy, x, y, '#3a6fd8', 5); MA.dot(ctx, x, y, 9, '#e2463c');
          U.text(ctx, '(cos θ, sin θ)', x + 14, y - 10, { size:14 }); } },
      { t:'Conveyor roller', m:'A conveyor roller of radius <b>0.3 m</b> turns through <b>10 radians</b>. How far does the belt move?', ctl:{ v:{ label:'belt distance (m)', min:0, max:10, step:0.1, value:0 } }, ans:3, tol:0.01,
        why:'s = rθ = 0.3 × 10 = 3 m. (10 rad ≈ 573°, about 1.6 turns.)', ro:p => '<span class="k">Your distance:</span> <b>' + p.v + ' m</b>',
        draw:(ctx, p) => { ctx.fillStyle = '#5b6378'; ctx.fillRect(100, 300, 760, 18); const cx = 220, cy = 240, R = 60, th = MAMO.now() * 0.8;
          ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let x = 100 + ((th * R) % 40); x < 860; x += 40) ctx.fillRect(x, 306, 14, 6);   // belt marks move R·θ
          ctx.strokeStyle = 'rgba(43,35,64,.5)'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { const b = -th + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(b), cy + R * Math.sin(b)); ctx.stroke(); } ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.strokeStyle = '#e3772c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R, 0, -Math.min(10, 2 * Math.PI) , true); ctx.stroke();
          U.text(ctx, '📦', 200 + p.v * 160, 296, { size:30 }); U.text(ctx, 'r = 0.3 m, θ = 10 rad', cx, cy + 110, { align:'center', size:15 }); } },
      { t:'Crane cables', m:'Two crane cables are <b>20 m</b> and <b>30 m</b> long and meet at the boom tip with a <b>50°</b> angle between them. How far apart are their ends? (Law of cosines.)', ctl:{ v:{ label:'distance (m)', min:0, max:50, step:0.1, value:0 } }, ans:Math.sqrt(1300 - 1200 * Math.cos(50 * Math.PI / 180)), tol:0.1,
        why:'c² = 20² + 30² − 2·20·30·cos 50° = 1300 − 771.3 = 528.7 → c = 23.0 m.', ro:p => '<span class="k">Your distance:</span> <b>' + p.v + ' m</b>',
        draw:(ctx, p) => { const O = [480, 80], S = 9, a1 = (90 - 25) * Math.PI / 180, a2 = (90 + 25) * Math.PI / 180, A = [O[0] + 20 * S * Math.cos(a1), O[1] + 20 * S * Math.sin(a1)], B = [O[0] + 30 * S * Math.cos(a2), O[1] + 30 * S * Math.sin(a2)];
          ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(O[0], O[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([6, 5]); ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([]);
          [A, B].forEach((P, i) => { const sw = 0.12 * Math.sin(MAMO.now() * 2.2 + i * 1.3), hx = P[0] + 30 * Math.sin(sw), hy = P[1] + 30 * Math.cos(sw); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(hx, hy); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy + 6, 6, -0.3, Math.PI + 0.9); ctx.stroke(); });
          U.text(ctx, '20 m', (A[0] + O[0]) / 2 + 10, (A[1] + O[1]) / 2, { size:15 }); U.text(ctx, '30 m', (B[0] + O[0]) / 2 - 50, (B[1] + O[1]) / 2, { size:15 }); U.text(ctx, '50°', O[0] - 12, O[1] + 40, { size:15 }); U.text(ctx, '? = ' + p.v + ' m', (A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 24, { align:'center', size:15, color:'#e3772c' }); } },
      { t:'Piston position', m:'An engine has crank radius <b>r = 5 cm</b> and connecting rod <b>L = 15 cm</b>. At crank angle <b>60°</b>, how far is the piston pin from the crank axle? x = r cos θ + √(L² − r² sin² θ).', ctl:{ v:{ label:'distance x (cm)', min:0, max:25, step:0.05, value:0 } }, ans:piston(5, 15, Math.PI / 3), tol:0.06,
        why:'x = 5 cos 60° + √(225 − 25 sin² 60°) = 2.5 + √206.25 = 2.5 + 14.36 = 16.86 cm.', ro:p => '<span class="k">Your x:</span> <b>' + p.v + ' cm</b>',
        draw:(ctx, p, s) => { const S = 16, cx = 220, cy = 270, th = s.t * 2, px = cx + piston(5, 15, th) * S, kx = cx + 5 * S * Math.cos(th), ky = cy - 5 * S * Math.sin(th);
          ctx.strokeStyle = '#ccd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 5 * S, 0, 7); ctx.stroke(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(kx, ky); ctx.lineTo(px, cy); ctx.stroke();
          ctx.fillStyle = '#9aa3b5'; ctx.fillRect(px - 10, cy - 40, 70, 80); MA.dot(ctx, cx, cy, 7, '#2b2340'); U.text(ctx, 'crank r = 5', cx - 40, cy + 110, { size:14 }); U.text(ctx, 'rod L = 15', cx + 160, cy + 110, { size:14 }); } } ]
  });
})();

/* ---------- Statistics: median, standard deviation, regression, margin of error ---------- */
(() => {
  const LAT = [12, 15, 11, 40, 13, 14, 16, 12, 13, 90, 14], BAT = [8, 10, 12, 10, 10], FU = [[50, 5.0], [70, 6.0], [90, 7.1], [110, 8.0]];
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const barHop = (ctx, n, dt) => { const w = 700 / n; MAMO.hop(ctx, Array.from({ length:n }, (_, i) => [140 + i * w + w * 0.35, 458]), dt, '#7b5cff', 6, 14); };   /* a counter steps along the bars */
  const bars = (ctx, a, max, col) => { const w = 700 / a.length; a.forEach((v, i) => { ctx.fillStyle = col; ctx.fillRect(140 + i * w, 440 - v / max * 340, w * 0.7, v / max * 340); U.text(ctx, '' + v, 140 + i * w + w * 0.35, 432 - v / max * 340, { align:'center', size:13 }); }); };
  MA.roundGame({
    meta:{ id:'datadesk', cat:'m-stat', icon:'📊', title:'Data Desk', law:'Mean, Median, Standard Deviation, Regression & Margin of Error',
      chapter:'Maths · Statistics, Probability & Data',
      learned:'The <b>median</b> resists outliers that drag the mean. The <b>standard deviation</b> measures spread. A <b>least-squares regression line</b> summarises a trend and lets you predict (but correlation is not causation). A survey\'s <b>margin of error</b> ≈ 1.96·√(p(1−p)/n) gives a 95% confidence interval.',
      formula:'x̄ = Σx/n      σ = √(Σ(x − x̄)²/n)      slope b = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²      ME = 1.96·√(p(1 − p)/n)',
      uses:[['Data centres','Engineers report median and 99th-percentile latency because a few slow requests ruin the mean.'],['Batteries & cars','Manufacturers quote average battery life ± standard deviation; regression predicts fuel use from speed.'],['Medicine','Clinical trials report results with 95% confidence intervals and margins of error.'],['Elections & business','Polls and market surveys always state a margin of error that depends on sample size.']] },
    hint:'Median: sort, take the middle value. σ: average squared distance from the mean, then square-root. Regression slope: Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)². Margin of error shrinks with √n.',
    rounds:[
      { t:'Server latency', m:'Response times (ms): <b>' + LAT.join(', ') + '</b>. Two requests were stuck. What is the <b>median</b> latency (the typical user experience)?', ctl:{ v:{ label:'median (ms)', min:0, max:100, step:0.5, value:0 } }, ans:14,
        why:'Sorted: 11 12 12 13 13 14 14 15 16 40 90 → the 6th of 11 values is 14 ms. The mean (22.7 ms) is pulled up by the two outliers.', ro:p => '<span class="k">Mean:</span> ' + mean(LAT).toFixed(1) + ' ms (dragged by outliers)<br><span class="k">Your median:</span> <b>' + p.v + '</b>',
        draw:(ctx, p) => { bars(ctx, LAT.slice().sort((a, b) => a - b), 100, '#3a6fd8'); barHop(ctx, LAT.length, 0.55); ctx.strokeStyle = '#e3772c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 440 - p.v / 100 * 340); ctx.lineTo(850, 440 - p.v / 100 * 340); ctx.stroke(); U.text(ctx, 'sorted latencies (ms)', 490, 480, { align:'center', size:14 }); } },
      { t:'Battery life spread', m:'Five phone batteries lasted <b>' + BAT.join(', ') + '</b> hours. What is the <b>population standard deviation σ</b>?', ctl:{ v:{ label:'σ (hours)', min:0, max:4, step:0.01, value:0 } }, ans:Math.sqrt(1.6), tol:0.02,
        why:'Mean = 10. Squared deviations: 4, 0, 4, 0, 0 → average 1.6 → σ = √1.6 = 1.26 h.', ro:p => '<span class="k">Mean:</span> 10 h<br><span class="k">Your σ:</span> <b>' + p.v + '</b>',
        draw:(ctx, p) => { bars(ctx, BAT, 14, '#2f8f6b'); barHop(ctx, BAT.length, 0.8); const y = v => 440 - v / 14 * 340; ctx.fillStyle = 'rgba(227,119,44,.18)'; ctx.fillRect(130, y(10 + p.v), 720, y(10 - p.v) - y(10 + p.v)); ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(130, y(10)); ctx.lineTo(850, y(10)); ctx.stroke(); U.text(ctx, 'mean ± σ band', 860, y(10) + 5, { align:'right', size:13, color:'#e3772c' }); } },
      { t:'Fuel use vs speed (regression)', m:'Test drive: <b>' + FU.map(([x, y]) => '(' + x + ' km/h, ' + y + ' L)').join(', ') + '</b>. Find the <b>least-squares slope</b> (litres per km/h).', ctl:{ v:{ label:'slope b', min:0, max:0.1, step:0.0005, value:0 } }, ans:101 / 2000, tol:0.001,
        why:'x̄ = 80, ȳ = 6.525. Σ(x−x̄)(y−ȳ) = 101, Σ(x−x̄)² = 2000 → b = 0.0505 L per km/h. Prediction at 130 km/h ≈ 6.525 + 0.0505 × 50 = 9.05 L.', ro:p => '<span class="k">Line:</span> y = 6.525 + ' + p.v + '(x − 80)<br><span class="k">Predicts at 130 km/h:</span> ' + (6.525 + p.v * 50).toFixed(2) + ' L',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [40, 140], [3, 10], { xl:'speed (km/h)', yl:'fuel (L/100 km)' }); FU.forEach(([x, y]) => MA.dot(ctx, M.X(x), M.Y(y), 8, '#e2463c')); MA.curve(ctx, M, x => 6.525 + p.v * (x - 80), [40, 140], '#3a6fd8', 3); MAMO.trace(ctx, M, x => 6.525 + p.v * (x - 80), [40, 140], { per:5, col:'#3a6fd8', yr:[3, 10] }); } },
      { t:'Driver survey', m:'<b>400</b> drivers were surveyed; <b>60%</b> want self-driving buses. What is the <b>95% margin of error</b>, in percentage points?', ctl:{ v:{ label:'margin of error (± %)', min:0, max:15, step:0.1, value:0 } }, ans:196 * Math.sqrt(0.24 / 400), tol:0.1,
        why:'ME = 1.96·√(0.6 × 0.4 / 400) = 1.96 × 0.0245 = 0.048 → ±4.8 points, so the true support is likely 55.2%–64.8%.', ro:p => '<span class="k">Interval:</span> ' + (60 - p.v).toFixed(1) + '% to ' + (60 + p.v).toFixed(1) + '%',
        draw:(ctx, p) => { ctx.fillStyle = '#d4e3ff'; ctx.fillRect(140, 250, 700, 30); const X = v => 140 + v / 100 * 700;
          for (let i = 0; i < 10; i++) MAMO.blob(ctx, 140 + MAMO.fr(i * 0.618) * 700, 340 + 30 * MAMO.fr(MAMO.now() / 2.5 + i * 0.37), 3.5, '#7b6aa8', MAMO.fade(MAMO.fr(MAMO.now() / 2.5 + i * 0.37)) * 0.7);   /* survey answers dropping in all along the scale */
          ctx.fillStyle = '#3a6fd8'; ctx.fillRect(X(60 - p.v), 240, X(60 + p.v) - X(60 - p.v), 50); MA.dot(ctx, X(60), 265, 9, '#e2463c');
          for (let v = 0; v <= 100; v += 10) U.text(ctx, v + '%', X(v), 320, { align:'center', size:13 }); U.text(ctx, '95% confidence interval', X(60), 225, { align:'center', size:15 }); } } ]
  });
})();

/* ---------- Precalculus: state-transition matrices, limits, singularities, parametric paths ---------- */
(() => {
  const step = ([a, b]) => [0.9 * a + 0.3 * b, 0.1 * a + 0.7 * b];
  MA.roundGame({
    meta:{ id:'markov', cat:'m-pre', icon:'🔀', title:'Load Balancer', law:'State-Transition Matrices, Limits & Parametric Paths',
      chapter:'Maths · Precalculus & Discrete Modelling',
      learned:'A <b>state-transition matrix</b> moves a population between states each step: xₙ₊₁ = P·xₙ. Repeated steps approach a <b>steady state</b> — a <b>limit</b>. Models also have <b>asymptotes</b> (values they approach but never reach) and <b>singularities</b> (where a formula divides by zero and blows up). <b>Parametric equations</b> (x(t), y(t)) track motion through time.',
      formula:'xₙ₊₁ = P·xₙ      steady state: πP = π      lim_{t→∞} at/(t + b) = a      singularity where the denominator = 0      (x(t), y(t))',
      uses:[['Data centres & networks','Load balancers and web traffic are modelled as Markov chains to predict how many users each server gets.'],['Medicine','Infusion levels approach a limit; dosing models must avoid singular (division-by-zero) regions.'],['Electronics','Circuit formulas like I = V/(R − R₀) blow up near a singularity — engineers keep well away.'],['Space & aeronautics','Rocket, drone and satellite paths are parametric curves x(t), y(t), z(t).']] },
    hint:'Matrix step: new A = 0.9·A + 0.3·B. Steady state: inflow = outflow. A limit: what the value gets close to as t grows. A singularity: where the denominator is zero. Parametric: find t first, then plug into x(t).',
    rounds:[
      { t:'Two-step traffic', m:'Each minute <b>90%</b> of users on server A stay and 10% move to B; <b>30%</b> of B\'s users move to A. Start with <b>1000 on A</b>, 0 on B. How many are on A after <b>2 minutes</b>?', ctl:{ v:{ label:'users on A after 2 steps', min:0, max:1000, step:10, value:0 } }, ans:840,
        why:'Step 1: A = 900, B = 100. Step 2: A = 0.9×900 + 0.3×100 = 840.', ro:p => { const s1 = step([1000, 0]), s2 = step(s1); return '<span class="k">After 1 step:</span> A ' + s1[0] + ', B ' + s1[1] + '<br><span class="k">Your answer:</span> <b>' + p.v + '</b>'; },
        draw:(ctx, p, s) => { [[250, 'A', '#3a6fd8'], [650, 'B', '#e3772c']].forEach(([x, n, c]) => { ctx.fillStyle = c; U.rr(ctx, x - 90, 170, 180, 140, 16); ctx.fill(); U.text(ctx, 'Server ' + n, x, 250, { align:'center', size:24, color:'#fff' }); });
          U.arrow(ctx, 360, 210, 540, 210, '#5b6378', 3, '10%'); U.arrow(ctx, 540, 280, 360, 280, '#5b6378', 3);
          MAMO.stream(ctx, 370, 224, 520, 224, 3, 3, '#3a6fd8', 4); MAMO.stream(ctx, 530, 266, 380, 266, 3, 3, '#e3772c', 4);   /* users moving each minute */
          U.text(ctx, '30%', 450, 305, { align:'center', size:14 }); U.text(ctx, 'P = [[0.9, 0.3], [0.1, 0.7]]', 450, 400, { align:'center', size:18 }); } },
      { t:'Long-run share', m:'With the same matrix, what <b>percentage</b> of users end up on server A in the long run (the steady state)?', ctl:{ v:{ label:'share on A (%)', min:0, max:100, step:1, value:0 } }, ans:75,
        why:'In steady state the flows balance: 0.1·A = 0.3·B and A + B = 100% → A = 75%.', ro:p => { let x = [1000, 0]; for (let i = 0; i < 30; i++) x = step(x); return '<span class="k">After 30 steps:</span> A ≈ ' + (x[0] / 10).toFixed(1) + '%'; },
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 20], [0, 100], { xl:'minute', yl:'% on A', nx:10 }); let x = [1000, 0]; ctx.fillStyle = '#3a6fd8'; const pts = []; for (let i = 0; i <= 20; i++) { MA.dot(ctx, M.X(i), M.Y(x[0] / 10), 6, '#3a6fd8'); pts.push([M.X(i), M.Y(x[0] / 10) - 12]); x = step(x); } MAMO.hop(ctx, pts, 0.45, '#7b5cff', 6, 18);
          ctx.strokeStyle = '#e3772c'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(p.v)); ctx.lineTo(M.X(20), M.Y(p.v)); ctx.stroke(); ctx.setLineDash([]); } },
      { t:'Infusion limit', m:'A drug level follows <b>C(t) = 50t / (t + 5)</b> mg/L. What value does C approach as <b>t → ∞</b> (the horizontal asymptote)?', ctl:{ v:{ label:'limit (mg/L)', min:0, max:100, step:1, value:0 } }, ans:50,
        why:'Divide top and bottom by t: 50 / (1 + 5/t) → 50 as t → ∞. It gets ever closer but never reaches 50.', ro:p => '<span class="k">C(100):</span> ' + (5000 / 105).toFixed(2) + ' · <span class="k">C(1000):</span> ' + (50000 / 1005).toFixed(2),
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 100], [0, 60], { xl:'t (h)', yl:'C' }); MA.curve(ctx, M, t => 50 * t / (t + 5), [0, 100], '#3a6fd8', 4); MAMO.trace(ctx, M, t => 50 * t / (t + 5), [0, 100], { per:6 }); ctx.strokeStyle = '#e3772c'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(Math.min(p.v, 60))); ctx.lineTo(M.X(100), M.Y(Math.min(p.v, 60))); ctx.stroke(); ctx.setLineDash([]); } },
      { t:'Sensor circuit singularity', m:'A sensor\'s current is modelled by <b>I = 12 / (R − 4)</b> amps. At what resistance <b>R</b> does the model blow up (division by zero)? Engineers must keep well away from it.', ctl:{ v:{ label:'resistance R (Ω)', min:0, max:10, step:0.5, value:0 } }, ans:4,
        why:'The denominator R − 4 = 0 at R = 4 Ω: a vertical asymptote. Near it, tiny changes in R make the current shoot to ±∞.', ro:p => '<span class="k">I at your R:</span> ' + (p.v === 4 ? '∞ (undefined)' : (12 / (p.v - 4)).toFixed(2) + ' A'),
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 10], [-30, 30], { xl:'R (Ω)', yl:'I (A)' }); ctx.save(); ctx.beginPath(); ctx.rect(110, 60, 760, 380); ctx.clip(); MA.curve(ctx, M, r => 12 / (r - 4), [0, 3.98], '#3a6fd8', 3); MA.curve(ctx, M, r => 12 / (r - 4), [4.02, 10], '#3a6fd8', 3); MAMO.trace(ctx, M, r => 12 / (r - 4), [0, 10], { per:6, yr:[-30, 30] }); ctx.restore();
          ctx.strokeStyle = '#e3772c'; ctx.beginPath(); ctx.moveTo(M.X(p.v), M.Y(-30)); ctx.lineTo(M.X(p.v), M.Y(30)); ctx.stroke(); } },
      { t:'Drone landing spot', m:'A delivery drone follows <b>x(t) = 4t</b>, <b>y(t) = 20t − 5t²</b> (metres, seconds). Where does it land (y = 0 again)? Give x.', ctl:{ v:{ label:'landing x (m)', min:0, max:30, step:0.5, value:0 } }, ans:16,
        why:'y = 0 → t(20 − 5t) = 0 → t = 4 s. Then x = 4 × 4 = 16 m.', ro:p => '<span class="k">Your landing x:</span> <b>' + p.v + ' m</b>',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 24], [0, 24], { xl:'x (m)', yl:'y (m)', nx:6, ny:4 }); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 3; ctx.beginPath(); for (let t = 0; t <= 4; t += 0.05) { const x = 4 * t, y = 20 * t - 5 * t * t; t ? ctx.lineTo(M.X(x), M.Y(y)) : ctx.moveTo(M.X(x), M.Y(y)); } ctx.stroke(); MAMO.trace(ctx, M, x => 5 * x - 5 * x * x / 16, [0, 16], { per:4, col:'#3a6fd8' }); U.text(ctx, '📦', M.X(p.v) - 12, M.Y(0) - 4, { size:24 }); } } ]
  });
})();

/* ---------- Calculus: differential equations, related rates, inflection, net vs total distance ---------- */
(() => {
  const logi = t => 1000 / (1 + 99 * Math.exp(-0.5 * t));
  MA.roundGame({
    meta:{ id:'diffeq', cat:'m-calc', icon:'🧫', title:'Growth & Cooling Lab', law:'Differential Equations, Related Rates & Inflection Points',
      chapter:'Maths · Calculus (AP / Grade 12)',
      learned:'A <b>differential equation</b> says how fast something changes based on its current value: dy/dt = ky gives exponential growth; dy/dt = k(M − y) gives cooling or charging towards M. <b>Related rates</b> link the speeds of connected quantities with the chain rule. An <b>inflection point</b> is where growth is fastest (f″ = 0). Integrating |v| gives <b>total distance</b>; integrating v gives <b>displacement</b>.',
      formula:'dy/dt = ky → y = y₀e^(kt)      dT/dt = −k(T − Tₐ) → T = Tₐ + (T₀ − Tₐ)e^(−kt)      dV/dt = 4πr²·dr/dt      logistic inflection at P = M/2      distance = ∫|v| dt',
      uses:[['Medicine & biology','Bacteria, viruses and tumours are modelled with dy/dt = ky and logistic curves to plan treatment.'],['Data centres & thermodynamics','Cooling of servers and buildings follows dT/dt = −k(T − Tₐ).'],['Medical devices','Balloon catheters and ventilators link radius, pressure and volume with related rates.'],['Automobiles & space','Trip computers and spacecraft integrate velocity: distance travelled vs final displacement.']] },
    hint:'dy/dt = ky: the quantity multiplies by e^k each unit of time (doubling time = ln 2 / k). Related rates: differentiate the formula with respect to time. Logistic curves grow fastest at half their maximum. Distance: split the time where v changes sign.',
    rounds:[
      { t:'Bacteria culture', m:'Bacteria obey <b>dN/dt = kN</b> and double every <b>20 minutes</b>. Starting with <b>100</b>, how many are there after <b>1 hour</b>?', ctl:{ v:{ label:'bacteria after 60 min', min:0, max:2000, step:10, value:0 } }, ans:800,
        why:'k = ln 2 / 20. N = 100·e^(60k) = 100 × 2³ = 800.', ro:p => '<span class="k">' + (window.TL ? TL('Your answer:') : 'Your answer:') + '</span> <b>' + p.v + '</b>',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 60], [0, 1000], { xl:'t (min)', yl:'N', nx:6 }); MA.curve(ctx, M, t => 100 * Math.pow(2, t / 20), [0, 60], '#2f8f6b', 4); MAMO.trace(ctx, M, t => 100 * Math.pow(2, t / 20), [0, 60], { per:6 }); MA.dot(ctx, M.X(60), M.Y(Math.min(p.v, 1000)), 9, '#e3772c'); } },
      { t:'Server cool-down', m:'A server heats to <b>90 °C</b> in a <b>20 °C</b> room and cools by <b>dT/dt = −0.1(T − 20)</b> (per minute). What is T after <b>10 minutes</b>?', ctl:{ v:{ label:'T after 10 min (°C)', min:20, max:90, step:0.05, value:20 } }, ans:20 + 70 * Math.exp(-1), tol:0.06,
        why:'Solution: T = 20 + 70e^(−0.1t). At t = 10: 20 + 70e^(−1) = 45.75 °C.', ro:p => '<span class="k">Your T:</span> <b>' + p.v + ' °C</b>',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 30], [0, 100], { xl:'t (min)', yl:'T (°C)', nx:6 }); MA.curve(ctx, M, t => 20 + 70 * Math.exp(-0.1 * t), [0, 30], '#e3772c', 4); MAMO.trace(ctx, M, t => 20 + 70 * Math.exp(-0.1 * t), [0, 30], { per:6 }); MA.dot(ctx, M.X(10), M.Y(p.v), 9, '#3a6fd8'); } },
      { t:'Balloon catheter (related rates)', m:'A spherical balloon catheter\'s radius grows at <b>2 mm/s</b>. How fast is its volume growing when the radius is <b>10 mm</b>? (V = 4/3 πr³)', ctl:{ v:{ label:'dV/dt (mm³/s)', min:0, max:5000, step:5, value:0 } }, ans:4 * Math.PI * 100 * 2, tol:15,
        why:'dV/dt = 4πr²·dr/dt = 4π × 100 × 2 = 2513 mm³/s.', ro:p => '<span class="k">Your dV/dt:</span> <b>' + p.v + '</b>',
        draw:(ctx, p, s) => { const r = 60 + 30 * (0.5 + 0.5 * Math.sin(s.t * 1.5)); ctx.fillStyle = 'rgba(226,70,60,.3)'; ctx.beginPath(); ctx.arc(480, 260, r * 1.6, 0, 7); ctx.fill(); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3; ctx.stroke(); U.arrow(ctx, 480, 260, 480 + r * 1.6, 260, '#2b2340', 3, 'r'); U.text(ctx, 'dr/dt = 2 mm/s', 480, 470, { align:'center', size:16 }); } },
      { t:'App adoption peak growth', m:'Users of a new hospital app follow the logistic curve <b>P(t) = 1000 / (1 + 99e^(−0.5t))</b> (t in weeks). When is growth <b>fastest</b> (the inflection point)?', ctl:{ v:{ label:'time t (weeks)', min:0, max:20, step:0.05, value:0 } }, ans:Math.log(99) / 0.5, tol:0.1,
        why:'A logistic curve grows fastest at half its maximum: 500 = 1000/(1 + 99e^(−0.5t)) → e^(0.5t) = 99 → t = 2 ln 99 = 9.19 weeks.', ro:p => '<span class="k">P(t):</span> ' + logi(p.v).toFixed(0) + ' · <span class="k">growth rate P′:</span> ' + ((logi(p.v + 0.01) - logi(p.v - 0.01)) / 0.02).toFixed(1) + ' per week',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 20], [0, 1100], { xl:'weeks', yl:'users', nx:10 }); MA.curve(ctx, M, logi, [0, 20], '#3a6fd8', 4); MAMO.trace(ctx, M, logi, [0, 20], { per:7 }); MA.curve(ctx, M, t => (logi(t + 0.01) - logi(t - 0.01)) / 0.02 * 4, [0, 20], 'rgba(227,119,44,.7)', 2, [5, 4]); MA.dot(ctx, M.X(p.v), M.Y(logi(p.v)), 9, '#e2463c'); U.text(ctx, '- - growth rate (scaled)', 760, 90, { size:13, color:'#e3772c' }); } },
      { t:'Delivery robot trip', m:'A warehouse robot moves with velocity <b>v(t) = 6 − 2t</b> m/s for <b>0 ≤ t ≤ 5</b> s (negative = reversing). What <b>total distance</b> does it travel?', ctl:{ v:{ label:'total distance (m)', min:0, max:30, step:0.5, value:0 } }, ans:13,
        why:'v = 0 at t = 3. Forward: ∫₀³(6 − 2t)dt = 9 m. Back: |∫₃⁵(6 − 2t)dt| = 4 m. Total distance 13 m; displacement only 9 − 4 = 5 m.', ro:p => '<span class="k">Your distance:</span> <b>' + p.v + ' m</b> · <span class="k">displacement:</span> ∫v dt = 5 m',
        draw:(ctx, p) => { const M = MA.frame(ctx, { x:110, y:60, w:760, h:380 }, [0, 5], [-5, 7], { xl:'t (s)', yl:'v (m/s)', nx:5, ny:6 }); ctx.fillStyle = 'rgba(47,143,107,.3)'; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.lineTo(M.X(0), M.Y(6)); ctx.lineTo(M.X(3), M.Y(0)); ctx.fill(); ctx.fillStyle = 'rgba(226,70,60,.3)'; ctx.beginPath(); ctx.moveTo(M.X(3), M.Y(0)); ctx.lineTo(M.X(5), M.Y(-4)); ctx.lineTo(M.X(5), M.Y(0)); ctx.fill();
          MA.curve(ctx, M, t => 6 - 2 * t, [0, 5], '#2b2340', 3); MAMO.trace(ctx, M, t => 6 - 2 * t, [0, 5], { per:5 }); ctx.strokeStyle = '#5b6378'; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.lineTo(M.X(5), M.Y(0)); ctx.stroke(); U.text(ctx, 'forward 9 m', M.X(1), M.Y(1.5), { size:14, color:'#2f8f6b' }); U.text(ctx, 'reverse 4 m', M.X(4), M.Y(-1.5), { size:14, color:'#c0392b' }); } } ]
  });
})();
