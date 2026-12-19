/* ================= CHAPTER 5 · Thermochemistry, kinetics & equilibrium ================= */

/* Collision theory & reaction rates — Collision Casino */
(() => {
  const SA = [1, 4, 16], SAN = ['lump','granules','powder'];
  const rel = p => { const Ea = (p.cat ? 40000 : 50000); return p.c * SA[p.sa] * Math.exp(-Ea / 8.314 * (1 / p.T - 1 / 300)) * Math.exp(-(Ea - 50000) / (8.314 * 300)); };
  const R = [ { m:'Speed the reaction up to at least <b>20×</b> the starting rate (300 K, lump, 1 M, no catalyst).', ok:r => r >= 20 },
              { m:'Enzyme factory: the mixture is heat-sensitive, so keep <b>T ≤ 310 K</b> — but still reach at least <b>100×</b> the starting rate.', ok:(r, p) => r >= 100 && p.T <= 310 },
              { m:'Safety zone: a reactor that runs too fast overheats. Hit a rate between <b>30× and 60×</b>.', ok:r => r >= 30 && r <= 60 } ];
  addGame({
    id:'collision', cat:'c-kin', icon:'🎰', title:'Collision Casino', law:'Collision Theory & Reaction Rates',
    chapter:'Chemistry Grade 11–12 · Kinetics',
    mission:'', hint:'Particles react only if they collide hard enough to beat the activation energy Eₐ. Hotter → more collisions AND far more of them are energetic enough. Powder → more surface to hit. Higher concentration → more crowded. A catalyst lowers Eₐ.',
    learned:'<b>Collision theory</b>: rate depends on how often particles collide and what fraction have energy ≥ Eₐ. Raising temperature by ~10 K roughly doubles many rates (the Maxwell–Boltzmann tail grows fast). Surface area and concentration increase collision frequency; a <b>catalyst</b> gives a lower-energy path. The Arrhenius equation puts this into numbers.',
    formula:'k = A · e^(−Eₐ / RT)      rate = k [A]      R = 8.314 J/(mol·K)      rate₂/rate₁ = e^{(Eₐ/R)(1/T₁ − 1/T₂)}',
    uses:[['Catalytic converters','Platinum catalysts in car exhausts turn CO and NOx into CO₂ and N₂ in milliseconds.'],['Food safety','Fridges slow the reactions of bacteria; cooking speeds them up — both are collision theory.'],['Industrial safety','Flour and coal dust explode because powder has a huge surface area — mills control dust and sparks.'],['Medicine','Enzymes are biological catalysts; fever and drug shelf-life both follow rate laws.']],
    controls:[{id:'T',label:'Temperature',min:280,max:400,step:5,value:300,unit:' K'},{id:'sa',label:'Surface area',options:SAN,value:0},{id:'c',label:'Concentration',min:0.5,max:2,step:0.25,value:1,unit:' M'},{id:'cat',label:'Catalyst',options:['none','added'],value:0}],
    buttons:[{id:'go',label:'🎰 Run reaction'}],
    round(s){ CH.mission(R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0, P:Array.from({ length:40 }, () => ({ x:Math.random() * 560 + 60, y:Math.random() * 360 + 120, a:Math.random() * 7 })), fl:[] }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = rel(s.p), t = R[s.data.r];
      if (t.ok(r, s.p)) { CH.next(s, this, R.length, 'Rate ' + r.toFixed(0) + '× ✔'); return; }
      s.toast('Rate ' + (r < 10 ? r.toFixed(1) : r.toFixed(0)) + '× — not in the target');
      s.say(s.data.r === 1 && s.p.T > 310 ? 'Too hot — the enzymes would be destroyed. Use the catalyst and surface area instead of heat.' : r > 60 && s.data.r === 2 ? 'Too fast — the reactor would overheat. Back off one factor.' : 'Combine factors: each 10 K roughly doubles the rate, powder is 16× a lump, the catalyst is ≈55×.'); },
    update(s, dt){ CH.tick(s, dt, this); const d = s.data, sp = 60 * Math.sqrt(s.p.T / 300), frac = Math.exp(-(s.p.cat ? 40000 : 50000) / (8.314 * s.p.T)) * 1e7;
      d.P.forEach(p => { p.x += Math.cos(p.a) * sp * dt; p.y += Math.sin(p.a) * sp * dt; if (p.x < 60 || p.x > 620) p.a = Math.PI - p.a; if (p.y < 120 || p.y > 480) p.a = -p.a; p.x = U.clamp(p.x, 60, 620); p.y = U.clamp(p.y, 120, 480); });
      if (Math.random() < rel(s.p) * dt * 0.08) d.fl.push({ x:Math.random() * 540 + 70, y:Math.random() * 340 + 130, t:0.6 });
      d.fl.forEach(f => f.t -= dt); d.fl = d.fl.filter(f => f.t > 0);
      const r = rel(s.p); s.readout('<span class="k">Relative rate:</span> <b>' + (r < 10 ? r.toFixed(1) : r.toFixed(0)) + '×</b><br><span class="k">Eₐ:</span> ' + (s.p.cat ? '40' : '50') + ' kJ/mol' + (s.p.cat ? ' (catalyst path)' : '') + '<br><span class="k">Surface factor:</span> ' + SA[s.p.sa] + '× · <span class="k">conc. factor:</span> ' + s.p.c + '×'); },
    draw(ctx, s){ U.space(ctx, s.t); const d = s.data; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.strokeRect(50, 110, 580, 380);
      const n = Math.round(10 * s.p.c); d.P.slice(0, 10 + n * 2).forEach((p, i) => { ctx.fillStyle = i % 2 ? '#3df5ff' : '#ff9f43'; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, 7); ctx.fill(); });
      ctx.fillStyle = '#c9b49a'; const k = [1, 4, 16][s.p.sa]; for (let i = 0; i < k; i++) { const sz = 80 / Math.sqrt(k); ctx.fillRect(70 + (i % 4) * 26, 420 - Math.floor(i / 4) * 22, sz * 0.6, sz * 0.5); }
      d.fl.forEach(f => U.text(ctx, '💥', f.x, f.y, { size:20 }));
      // Maxwell-Boltzmann
      const gx = 660, gy = 430, gw = 270, gh = 260, Ea = s.p.cat ? 40 : 50; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
      const f = (E, T) => { const kT = 8.314e-3 * T * 3; return Math.sqrt(E) * Math.exp(-E / kT); }; ctx.beginPath(); for (let E = 0; E <= 70; E += 0.5) { const x = gx + E / 70 * gw, y = gy - f(E, s.p.T) * 70; E ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = 'rgba(255,79,109,.45)'; ctx.beginPath(); ctx.moveTo(gx + Ea / 70 * gw, gy); for (let E = Ea; E <= 70; E += 0.5) ctx.lineTo(gx + E / 70 * gw, gy - f(E, s.p.T) * 70); ctx.lineTo(gx + gw, gy); ctx.fill();
      ctx.strokeStyle = '#ff4f6d'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(gx + Ea / 70 * gw, gy); ctx.lineTo(gx + Ea / 70 * gw, gy - gh + 20); ctx.stroke(); ctx.setLineDash([]);
      U.text(ctx, 'Eₐ', gx + Ea / 70 * gw + 4, gy - gh + 30, { size:14, color:'#ff9aa8' }); U.text(ctx, 'particle energy →', gx + gw / 2, gy + 22, { align:'center', size:12, color:'#ccd' }); U.text(ctx, 'red = can react', gx + gw / 2, gy - gh + 4, { align:'center', size:12, color:'#ff9aa8' });
      U.text(ctx, s.p.T + ' K', 340, 90, { align:'center', size:18, color:'#fff' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Le Chatelier's principle — Equilibrium Seesaw */
(() => {
  const SYS = { h:['N₂ + 3H₂ ⇌ 2NH₃','ΔH = −92 kJ (exothermic) · 4 gas moles → 2'], n:['2NO₂ (brown) ⇌ N₂O₄ (colourless)','ΔH = −57 kJ · 2 gas moles → 1'], f:['Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (blood red)','in water'] };
  const ST = [ ['h','Add more N₂',0,'Extra reactant is used up by making more product.'], ['h','Remove NH₃ as it forms',0,'Taking product away pulls the reaction forward — exactly what ammonia plants do.'],
    ['h','Raise the temperature',1,'The forward reaction is exothermic, so adding heat favours the endothermic (reverse) direction. K gets smaller.'], ['h','Increase the pressure (squeeze)',0,'Higher pressure favours the side with fewer gas moles (2 NH₃ vs 4 reactant moles).'],
    ['h','Add an iron catalyst',2,'A catalyst speeds up both directions equally — equilibrium is reached faster but does not move.'], ['n','Cool the flask in ice',0,'Removing heat favours the exothermic direction → more colourless N₂O₄, the gas gets paler.'],
    ['n','Let the gas expand (lower pressure)',1,'Lower pressure favours the side with more gas moles (2 NO₂) → the gas turns browner.'], ['f','Add more SCN⁻ ions',0,'More reactant → more red FeSCN²⁺. The solution darkens.'],
    ['h','Add argon gas at constant volume',2,'An inert gas at constant volume changes no partial pressures, so nothing shifts.'], ['f','Add Ag⁺ (removes SCN⁻ as a precipitate)',1,'Removing a reactant makes the system shift left to replace it — the red fades.'] ];
  const OPT = ['shift right → (more products)','shift left ← (more reactants)','no shift'];
  addGame({
    id:'lechatelier', cat:'c-kin', icon:'⚖️', title:'Equilibrium Seesaw', law:"Le Chatelier's Principle",
    chapter:'Chemistry Grade 11–12 · Chemical Equilibrium',
    mission:'A rival keeps stressing your equilibrium. Predict how the system <b>shifts to undo each stress</b>. Survive <b>8 stresses</b>.',
    hint:'The system pushes back against whatever you do: add something → it uses it up; remove something → it makes more; heat → it absorbs heat (goes the endothermic way); squeeze → fewer gas molecules. A catalyst never shifts it.',
    learned:'<b>Le Chatelier\'s principle</b>: if a system at equilibrium is disturbed, it shifts to partly undo the disturbance. Concentration and pressure changes shift the position but not K; only <b>temperature</b> changes the value of K. Catalysts and inert gases at constant volume cause no shift.',
    formula:'K = [products]^coeff / [reactants]^coeff      Q < K → shifts right      Q > K → shifts left      only temperature changes K',
    uses:[['Fertiliser (Haber process)','Plants run at 200 atm and remove NH₃ continuously to push N₂ + 3H₂ ⇌ 2NH₃ to the right.'],['Your blood','CO₂ + H₂O ⇌ H⁺ + HCO₃⁻ — breathing faster removes CO₂ and raises blood pH; doctors use this in emergencies.'],['Fizzy drinks','Opening a can lowers pressure, so CO₂(aq) ⇌ CO₂(g) shifts and bubbles form.'],['Ocean science','Extra atmospheric CO₂ shifts carbonate equilibria and makes oceans more acidic, dissolving coral.']],
    controls:[{id:'o',label:'Your prediction',options:OPT,value:0}],
    buttons:[{id:'go',label:'🔮 Predict shift'}],
    init(s){ s.data = { i:0, ok:0, tilt:0, want:0, order:ST.map((_, i) => i).sort(() => Math.random() - 0.5) }; },
    cur(s){ return ST[s.data.order[s.data.i % ST.length]]; },
    action(s, id){ const d = s.data; if (id !== 'go' || s.done) return; s.attempt(); const c = this.cur(s);
      if (s.p.o === c[2]) { d.ok++; d.want = c[2] === 0 ? 1 : c[2] === 1 ? -1 : 0; s.toast(OPT[c[2]].split(' (')[0] + ' ✔ (' + d.ok + '/8)', true); s.say(c[3]); d.i++; if (d.ok >= 8) s.win(); }
      else { s.toast('The system does not ' + OPT[s.p.o].split(' (')[0]); s.say('Ask: what did the stress add or remove, and which direction uses it up or replaces it? ' + SYS[c[0]][1] + '.'); } },
    update(s, dt){ const d = s.data; d.tilt += (d.want * 0.25 - d.tilt) * dt * 3; d.want *= Math.pow(0.4, dt); const c = this.cur(s);
      s.readout('<span class="k">System:</span> <b>' + SYS[c[0]][0] + '</b><br>' + SYS[c[0]][1] + '<br><span class="k">Survived:</span> ' + d.ok + ' / 8'); },
    draw(ctx, s){ U.lab(ctx); const c = this.cur(s), sys = SYS[c[0]];
      U.text(ctx, sys[0], W / 2, 70, { align:'center', size:30 }); U.text(ctx, sys[1], W / 2, 100, { align:'center', size:15, color:'#5b6378' });
      ctx.fillStyle = '#fff'; U.rr(ctx, 230, 130, 500, 60, 16); ctx.fill(); ctx.strokeStyle = '#e3772c'; ctx.lineWidth = 3; ctx.stroke(); U.text(ctx, '⚡ Stress: ' + c[1], W / 2, 168, { align:'center', size:20, color:'#c0392b' });
      ctx.save(); ctx.translate(W / 2, 360); ctx.rotate(-s.data.tilt); ctx.fillStyle = '#7b6aa8'; ctx.fillRect(-300, -8, 600, 16);
      U.text(ctx, 'reactants', -230, -24, { align:'center', size:18 }); U.text(ctx, 'products', 230, -24, { align:'center', size:18 });
      const tA = ANIM_NOW(); for (let k = 0; k < 4; k++) { const u = (k / 4 + tA * 0.16) % 1, fade = Math.sin(u * Math.PI);
        ctx.fillStyle = 'rgba(227,119,44,' + (0.9 * fade).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(-150 + 300 * u, -50 - 70 * Math.sin(u * Math.PI), 7, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(123,106,168,' + (0.9 * fade).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(150 - 300 * u, -50 - 34 * Math.sin(u * Math.PI), 7, 0, 7); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = '#5b4b8a'; ctx.beginPath(); ctx.moveTo(W / 2, 360); ctx.lineTo(W / 2 - 40, 440); ctx.lineTo(W / 2 + 40, 440); ctx.fill();
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i < s.data.ok ? '#2f8f6b' : 'rgba(0,0,0,.12)'; ctx.beginPath(); ctx.arc(W / 2 - 140 + i * 40, 485, 11, 0, 7); ctx.fill(); } }
  });
})();

/* Enthalpy & Hess's law — Enthalpy Pathfinder */
(() => {
  const MUL = [-2, -1, -0.5, 0, 0.5, 1, 2], ML = ['×(−2) flip ×2','×(−1) flip','×(−½) flip ×½','skip','×½','×1','×2'];
  const R = [
    { name:'C + ½O₂ → CO', t:{ C:-1, O2:-0.5, CO:1 }, dH:-110.5, why:'carbon monoxide — the poison from faulty heaters',
      st:[['C + O₂ → CO₂', { C:-1, O2:-1, CO2:1 }, -393.5], ['CO + ½O₂ → CO₂', { CO:-1, O2:-0.5, CO2:1 }, -283.0]] },
    { name:'C + 2H₂ → CH₄', t:{ C:-1, H2:-2, CH4:1 }, dH:-74.8, why:'methane (natural gas) from its elements',
      st:[['C + O₂ → CO₂', { C:-1, O2:-1, CO2:1 }, -393.5], ['H₂ + ½O₂ → H₂O', { H2:-1, O2:-0.5, H2O:1 }, -285.8], ['CH₄ + 2O₂ → CO₂ + 2H₂O', { CH4:-1, O2:-2, CO2:1, H2O:2 }, -890.3]] },
    { name:'2C + H₂ → C₂H₂', t:{ C:-2, H2:-1, C2H2:1 }, dH:226.8, why:'acetylene for welding torches — an endothermic compound',
      st:[['C + O₂ → CO₂', { C:-1, O2:-1, CO2:1 }, -393.5], ['H₂ + ½O₂ → H₂O', { H2:-1, O2:-0.5, H2O:1 }, -285.8], ['C₂H₂ + 5/2 O₂ → 2CO₂ + H₂O', { C2H2:-1, O2:-2.5, CO2:2, H2O:1 }, -1299.6]] },
  ];
  const NM = { C:'C', O2:'O₂', CO:'CO', CO2:'CO₂', H2:'H₂', H2O:'H₂O', CH4:'CH₄', C2H2:'C₂H₂' };
  function sum(r, m){ const tot = {}; let dH = 0; r.st.forEach((st, i) => { const k = MUL[m[i]]; for (const x in st[1]) tot[x] = (tot[x] || 0) + st[1][x] * k; dH += st[2] * k; }); return { tot, dH }; }
  const fmt = tot => { const L = [], Rr = []; for (const x in tot) { const v = Math.round(tot[x] * 100) / 100; if (!v) continue; const c = Math.abs(v) === 1 ? '' : (Math.abs(v) === 0.5 ? '½' : Math.abs(v)); (v < 0 ? L : Rr).push(c + NM[x]); } return (L.join(' + ') || '∅') + ' → ' + (Rr.join(' + ') || '∅'); };
  addGame({
    id:'hess', cat:'c-kin', icon:'🧭', title:'Enthalpy Pathfinder', law:"Enthalpy & Hess's Law",
    chapter:'Chemistry Grade 11–12 · Thermochemistry',
    mission:'', hint:'You can\'t measure the target reaction directly, so build it from steps you know. Flip a step → change the sign of its ΔH. Multiply a step → multiply its ΔH. Species that appear on both sides cancel. Match the target exactly.',
    learned:'<b>Hess\'s law</b>: enthalpy is a state function, so the total ΔH depends only on the start and end, not the path. Reverse an equation and ΔH changes sign; scale it and ΔH scales too. This lets chemists find ΔH for reactions that are impossible to measure, like making methane straight from carbon and hydrogen.',
    formula:'ΔH(target) = Σ (multiplier × ΔH(step))      reverse → −ΔH      ×n → n·ΔH',
    uses:[['Fuel engineering','Energy content of petrol, jet fuel and hydrogen is calculated with Hess\'s law to design engines and rockets.'],['Food labels','Calorie values come from combustion enthalpies of fats, sugars and proteins.'],['Power plants','Engineers compute heat released per tonne of coal or gas to size boilers and turbines.'],['Climate & materials','Energy needed to make cement, steel or ammonia (and the CO₂ released) is found by combining known reaction steps.']],
    controls:[{id:'m0',label:'Step 1',options:ML,value:3},{id:'m1',label:'Step 2',options:ML,value:3},{id:'m2',label:'Step 3',options:ML,value:3}],
    buttons:[{id:'go',label:'🧭 Combine steps'}],
    round(s){ const r = R[s.data.r]; [0,1,2].forEach(i => { s.show('m' + i, i < r.st.length); s.setVal('m' + i, 3); });
      document.querySelectorAll('#controls .ctl').forEach((el, i) => { if (r.st[i]) el.querySelector('label span').textContent = 'Step ' + (i + 1) + ': ' + r.st[i][0] + ' (ΔH ' + r.st[i][2] + ')'; });
      CH.mission('Find ΔH for <b>' + r.name + '</b> — ' + r.why + '. Combine the known steps (flip or scale them) until they add up to the target.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    m(s){ return R[s.data.r].st.map((_, i) => s.p['m' + i]); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], { tot, dH } = sum(r, this.m(s));
      const keys = new Set(Object.keys(tot).concat(Object.keys(r.t))), bad = [...keys].filter(k => Math.abs((tot[k] || 0) - (r.t[k] || 0)) > 1e-9);
      if (bad.length) { s.toast('Path does not reach the target'); s.say('Your steps add up to <b>' + fmt(tot) + '</b>. Leftover or missing: ' + bad.map(k => NM[k]).join(', ') + '. Flip the step that has the target product on the wrong side.'); return; }
      CH.next(s, this, R.length, 'ΔH = ' + dH.toFixed(1) + ' kJ ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], { tot, dH } = sum(r, this.m(s));
      s.readout('<span class="k">Target:</span> <b>' + r.name + '</b><br><span class="k">Your path adds to:</span> ' + fmt(tot) + '<br><span class="k">ΔH of your path:</span> <b>' + dH.toFixed(1) + ' kJ</b>'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], m = this.m(s), { dH } = sum(r, m);
      U.text(ctx, 'Target: ' + r.name, W / 2, 50, { align:'center', size:26 });
      let y = 250, x = 120; const sc = 0.12, pts = [[80, 250], [160, 250]]; ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.stroke(); U.text(ctx, 'start', x, y + 20, { align:'center', size:13 });
      r.st.forEach((st, i) => { const k = MUL[m[i]]; if (!k) return; const d = st[2] * k, nx = x + 180, ny = y - d * sc;
        U.arrow(ctx, x + 40, y, nx - 40, ny, d < 0 ? '#2f8f6b' : '#e2463c', 3); ctx.beginPath(); ctx.moveTo(nx - 40, ny); ctx.lineTo(nx + 40, ny); ctx.stroke();
        U.text(ctx, ML[m[i]].split(' ')[0] + ' step ' + (i + 1), (x + nx) / 2, (y + ny) / 2 - 10, { align:'center', size:13, color:'#5b6378' }); U.text(ctx, (d > 0 ? '+' : '') + d.toFixed(1), (x + nx) / 2, (y + ny) / 2 + 12, { align:'center', size:13, color: d < 0 ? '#2f8f6b' : '#e2463c' });
        pts.push([nx - 40, ny], [nx + 40, ny]); x = nx; y = ny; });
      { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
        let q = ((ANIM_NOW() * 0.2) % 1) * L, i = 0; while (i < seg.length - 1 && q > seg[i]) { q -= seg[i]; i++; } const f = seg[i] ? q / seg[i] : 0;
        ctx.fillStyle = '#e3772c'; ctx.beginPath(); ctx.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f - 7, 7, 0, 7); ctx.fill(); }
      U.text(ctx, 'ΔH total = ' + dH.toFixed(1) + ' kJ', 760, 470, { align:'center', size:22, color: dH < 0 ? '#2f8f6b' : '#e2463c' });
      U.text(ctx, '↓ green = releases heat (exothermic) · ↑ red = absorbs heat', W / 2, 505, { align:'center', size:13, color:'#5b6378' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 6 · Electrochemistry & organic chemistry ================= */

/* Redox & the activity series — Metal Displacement Duel */
(() => {
  const SERIES = ['K','Na','Ca','Mg','Al','Zn','Fe','Pb','H','Cu','Ag','Au'], Q = { K:1, Na:1, Ca:2, Mg:2, Al:3, Zn:2, Fe:2, Pb:2, H:1, Cu:2, Ag:1, Au:3 };
  const METALS = ['K','Na','Ca','Mg','Al','Zn','Fe','Pb','Cu','Ag','Au'];
  const SOL = [['CuSO₄','Cu'],['AgNO₃','Ag'],['FeSO₄','Fe'],['MgSO₄','Mg'],['Pb(NO₃)₂','Pb'],['ZnSO₄','Zn'],['dilute HCl','H']];
  const rank = x => SERIES.indexOf(x), WATER = ['K','Na','Ca'];
  const R = [ { m:'Recover <b>silver</b> from used photo-lab <b>AgNO₃</b> solution. Pick a metal to dip in.', ok:(mt, so) => so === 1 && rank(mt) < rank('Ag') && !WATER.includes(mt), fix:1 },
              { m:'Store a <b>zinc</b> bucket\'s contents safely: pick a solution that will <b>NOT</b> corrode zinc.', ok:(mt, so) => mt === 'Zn' && rank(SOL[so][1]) < rank('Zn'), fixM:'Zn' },
              { m:'Make <b>hydrogen gas</b> for a weather balloon: pick a metal that fizzes in <b>dilute HCl</b> (safely).', ok:(mt, so) => so === 6 && rank(mt) < rank('H') && !WATER.includes(mt), fix:6 },
              { m:'Copper pipes carry <b>CuSO₄</b> waste. Pick a metal that would <b>not</b> react at all.', ok:(mt, so) => so === 0 && rank(mt) > rank('Cu'), fix:0 },
              { m:'Galvanising: zinc coats steel to protect it. Show that <b>zinc displaces iron</b> from FeSO₄.', ok:(mt, so) => mt === 'Zn' && so === 2, fixM:'Zn' } ];
  function eqn(mt, ion){ const a = Q[mt], b = Q[ion], g = CH.gcd(a, b), nm = b / g, ni = a / g;
    const io = x => x === 'H' ? 'H⁺' : x + CH.sup((Q[x] > 1 ? Q[x] : '') + '+');
    return { ox:mt + ' → ' + io(mt) + ' + ' + (a > 1 ? a : '') + 'e⁻', red:io(ion) + ' + ' + (b > 1 ? b : '') + 'e⁻ → ' + (ion === 'H' ? '½H₂' : ion), net:(nm > 1 ? nm : '') + mt + ' + ' + (ni > 1 ? ni : '') + io(ion) + ' → ' + (nm > 1 ? nm : '') + io(mt) + ' + ' + (ion === 'H' ? (ni > 1 ? ni / 2 === 1 ? '' : ni / 2 : '½') + 'H₂' : (ni > 1 ? ni : '') + ion) }; }
  addGame({
    id:'redox', cat:'c-org', icon:'🥊', title:'Metal Displacement Duel', law:'Redox & the Activity Series',
    chapter:'Chemistry Grade 12 · Electrochemistry',
    mission:'', hint:'A metal higher in the activity series gives its electrons to the ions of a lower metal and pushes it out of solution. OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons). K, Na and Ca are too reactive — they attack the water itself.',
    learned:'In a <b>redox</b> reaction one species is <b>oxidised</b> (loses electrons) and another <b>reduced</b> (gains them). The <b>activity series</b> ranks metals by how easily they lose electrons: a more active metal displaces a less active one from its compound, and metals above hydrogen release H₂ from acids. This is the basis of batteries, corrosion and metal extraction.',
    formula:'K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au      Oxidation: M → Mⁿ⁺ + ne⁻      Reduction: Nⁿ⁺ + ne⁻ → N',
    uses:[['Batteries','A battery is a displacement reaction split in two: Zn (anode) gives electrons through your phone to MnO₂ or Cu²⁺.'],['Corrosion protection','Ships and pipelines carry blocks of Mg or Zn that corrode instead of the steel (sacrificial protection).'],['Mining & recycling','Scrap iron recovers copper from mine waste water; zinc recovers gold in the cyanide process.'],['Electroplating','Chrome bumpers, gold jewellery and circuit boards are coated by forcing redox reactions with electricity.']],
    controls:[{id:'mt',label:'Metal strip',options:METALS,value:6},{id:'so',label:'Solution',options:SOL.map(x => x[0]),value:0}],
    buttons:[{id:'go',label:'🥊 Dip & duel'}],
    round(s){ CH.mission(R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0, react:0, last:null }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const mt = METALS[s.p.mt], so = s.p.so, ion = SOL[so][1], r = R[s.data.r];
      const reacts = rank(mt) < rank(ion), violent = WATER.includes(mt); s.data.last = { mt, ion, reacts, violent }; s.data.react = 2;
      if (r.ok(mt, so)) { const e = eqn(mt, ion); CH.next(s, this, R.length, reacts ? mt + ' displaces ' + (ion === 'H' ? 'hydrogen' : ion) + ' ✔' : 'No reaction — ' + mt + ' is below ' + ion + ' ✔'); if (reacts) s.say('Oxidation: <b>' + e.ox + '</b><br>Reduction: <b>' + e.red + '</b><br>Overall: <b>' + e.net + '</b>'); return; }
      if (r.fix != null && so !== r.fix) { s.toast('This mission needs ' + SOL[r.fix][0]); return; }
      if (r.fixM && mt !== r.fixM) { s.toast('This mission is about ' + r.fixM); return; }
      if (violent) { s.toast(mt + ' explodes with the water! 💥'); s.say(mt + ' is so reactive it reacts with water itself (making ' + mt + 'OH and H₂) — useless and dangerous here.'); return; }
      s.toast(reacts ? mt + ' reacts — not what we want' : 'No reaction: ' + mt + ' is below ' + (ion === 'H' ? 'hydrogen' : ion)); s.say('Find ' + mt + ' and ' + (ion === 'H' ? 'H' : ion) + ' in the series: ' + SERIES.join(' > ') + '. The one further LEFT gives away electrons.'); },
    update(s, dt){ CH.tick(s, dt, this); s.data.react = Math.max(0, s.data.react - dt); const mt = METALS[s.p.mt], ion = SOL[s.p.so][1];
      s.readout('<span class="k">Metal:</span> ' + mt + ' (rank ' + (rank(mt) + 1) + ') · <span class="k">ion:</span> ' + (ion === 'H' ? 'H⁺' : ion) + ' (rank ' + (rank(ion) + 1) + ')<br><span class="k">Prediction:</span> <b>' + (WATER.includes(mt) ? 'reacts with the water itself!' : rank(mt) < rank(ion) ? 'displacement happens' : 'no reaction') + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const mt = METALS[s.p.mt], ion = SOL[s.p.so][1], d = s.data;
      SERIES.forEach((x, i) => { const on = x === mt || x === ion; ctx.fillStyle = x === mt ? '#3a6fd8' : x === ion ? '#e3772c' : 'rgba(123,106,168,.18)'; U.rr(ctx, 40 + i * 74, 40, 66, 50, 10); ctx.fill(); U.text(ctx, x, 73 + i * 74, 74, { align:'center', size:20, color: on ? '#fff' : '#2b2340' }); });
      U.arrow(ctx, 60, 110, 880, 110, '#5b6378', 2); U.text(ctx, 'more reactive (loses e⁻ easily)                                     less reactive', 60, 130, { size:13, color:'#5b6378' });
      const bx = 330, by = 190; ctx.fillStyle = ion === 'Cu' ? 'rgba(60,140,230,.5)' : 'rgba(170,210,255,.35)'; ctx.fillRect(bx, by + 60, 300, 230);
      ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 290); ctx.lineTo(bx + 300, by + 290); ctx.lineTo(bx + 300, by); ctx.stroke();
      const tA = ANIM_NOW(); for (let i = 0; i < 18; i++) { let ix = bx + 14 + ((i * 59) % 272) + 8 * Math.sin(tA * (0.6 + (i % 4) * 0.15) + i * 1.9); if (ix > bx + 122 && ix < bx + 178) ix += ix < bx + 150 ? -56 : 56;
        ctx.fillStyle = 'rgba(58,111,216,.55)'; ctx.beginPath(); ctx.arc(ix, by + 78 + ((i * 37) % 196) + 8 * Math.cos(tA * (0.5 + (i % 3) * 0.2) + i * 2.7), 4, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#9aa3b5'; ctx.fillRect(bx + 130, by - 20, 40, 260);
      if (d.react && d.last && d.last.reacts) { ctx.fillStyle = d.last.ion === 'Cu' ? '#c46a2c' : d.last.ion === 'Ag' ? '#dfe3ea' : '#7a7a7a'; if (d.last.ion !== 'H') for (let i = 0; i < 30; i++) ctx.fillRect(bx + 126 + (i % 2) * 40, by + 80 + i * 6, 8, 5);
        if (d.last.ion === 'H' || d.last.violent) for (let i = 0; i < 14; i++) { ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(bx + 150 + Math.sin(i * 3 + s.t * 5) * 20, by + 240 - ((s.t * 120 + i * 20) % 200), 5, 0, 7); ctx.stroke(); } }
      U.text(ctx, mt + ' strip in ' + SOL[s.p.so][0], bx + 150, by + 320, { align:'center', size:18 }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Functional groups & nomenclature — Carbon Chain Dominoes */
(() => {
  const STEM = ['', 'meth','eth','prop','but','pent','hex'];
  const GR = ['alkane (C–C only)','alkene (C=C)','alcohol (–OH)','aldehyde (–CHO)','ketone (C=O inside)','carboxylic acid (–COOH)','methyl ester (–COOCH₃)'];
  function name(n, g){ const st = STEM[n];
    if (g === 0) return st + 'ane'; if (g === 1) return n < 2 ? null : n <= 3 ? st + 'ene' : st + '-1-ene';
    if (g === 2) return n <= 2 ? st + 'anol' : st + 'an-1-ol'; if (g === 3) return st + 'anal'; if (g === 4) return n < 3 ? null : n <= 4 ? st + 'anone' : st + 'an-2-one';
    if (g === 5) return st + 'anoic acid'; if (g === 6) return 'methyl ' + st + 'anoate'; }
  function formula(n, g){ const f = [[n, 2 * n + 2, 0], [n, 2 * n, 0], [n, 2 * n + 2, 1], [n, 2 * n, 1], [n, 2 * n, 1], [n, 2 * n, 2], [n + 1, 2 * n + 2, 2]][g];
    return 'C' + (f[0] > 1 ? CH.sub(f[0]) : '') + 'H' + CH.sub(f[1]) + (f[2] ? 'O' + (f[2] > 1 ? CH.sub(f[2]) : '') : ''); }
  const fixName = (x) => x.replace('but-1-ene','but-1-ene');
  const R = [ [3,0,'bottled gas for barbecues'], [2,2,'hand sanitiser and fuel'], [2,5,'vinegar'], [3,4,'nail-polish remover'], [4,1,'raw material for synthetic rubber'], [1,3,'formalin, used to preserve specimens'], [2,6,'pear-drop flavouring and glue solvent'] ];
  addGame({
    id:'organic', cat:'c-org', icon:'🁢', title:'Carbon Chain Dominoes', law:'Functional Groups & IUPAC Nomenclature',
    chapter:'Chemistry Grade 12 · Organic Chemistry',
    mission:'', hint:'Name = <b>stem</b> (number of carbons: meth 1, eth 2, prop 3, but 4, pent 5, hex 6) + <b>ending</b> (functional group): -ane, -ene, -ol, -al, -one, -oic acid, -oate. The functional group decides how the molecule reacts.',
    learned:'Organic molecules are carbon chains with <b>functional groups</b> attached. The IUPAC name tells you both: the stem counts the carbons in the main chain, the suffix names the group (-ol alcohol, -al aldehyde, -one ketone, -oic acid, -oate ester), and numbers give its position. Same carbons + different group = completely different properties (ethane is a gas, ethanol a drink, ethanoic acid vinegar).',
    formula:'alkane CₙH₂ₙ₊₂ · alkene CₙH₂ₙ · alcohol CₙH₂ₙ₊₁OH · aldehyde/ketone CₙH₂ₙO · acid CₙH₂ₙO₂ · ester R–COO–R′',
    uses:[['Pharmaceuticals','Aspirin is an ester and a carboxylic acid; chemists change functional groups to make drugs safer.'],['Fuels','Propane, butane and octane (alkanes) fuel stoves, lighters and cars; ethanol is blended into petrol.'],['Food & perfume','Esters give fruit their smell — food flavour chemists build them on purpose.'],['Plastics & rubber','Alkenes like ethene and butadiene are polymerised into polythene and tyre rubber.']],
    controls:[{id:'n',label:'Carbons in chain',min:1,max:6,step:1,value:1},{id:'g',label:'Functional group tile',options:GR,value:0}],
    buttons:[{id:'go',label:'🁢 Place tiles'}],
    round(s){ const r = R[s.data.r]; CH.mission('Build <b>' + name(r[0], r[1]) + '</b> — ' + r[2] + '. Choose the chain length and the functional group tile.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], { n, g } = s.p, nm = name(n, g);
      if (!nm) { s.toast('That molecule cannot exist'); s.say(g === 1 ? 'A C=C double bond needs at least 2 carbons.' : 'A ketone needs its C=O inside the chain, so at least 3 carbons.'); return; }
      if (n !== r[0]) { s.toast('You built ' + nm); s.say('Count the stem: <b>' + name(r[0], r[1]).replace('methyl ','').slice(0, STEM[r[0]].length) + '</b> means ' + r[0] + ' carbon' + (r[0] > 1 ? 's' : '') + '.'); return; }
      if (g !== r[1]) { s.toast('You built ' + nm); s.say('Right chain — wrong ending. Match the suffix of <b>' + name(r[0], r[1]) + '</b> to a functional group.'); return; }
      CH.next(s, this, R.length, nm + ' = ' + formula(n, g) + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const { n, g } = s.p, nm = name(n, g);
      s.readout('<span class="k">Your molecule:</span> <b>' + (nm || 'impossible') + '</b><br><span class="k">Molecular formula:</span> ' + (nm ? formula(n, g) : '—') + '<br><span class="k">Group:</span> ' + GR[g]); },
    draw(ctx, s){ U.lab(ctx); const { n, g } = s.p, nm = name(n, g), x0 = 160, y = 260, gap = 90;
      const tA = ANIM_NOW(), vy = i => 3 * Math.sin(tA * 3 + i * 1.3);
      for (let i = 0; i < n; i++) { const x = x0 + i * gap; ctx.fillStyle = '#fff'; U.rr(ctx, x - 36, y - 60, 72, 120, 10); ctx.fill(); ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.stroke(); }
      for (let i = 0; i < n; i++) { const x = x0 + i * gap; const dbl = g === 1 && i === 0, ket = g === 4 && i === 1 && n >= 3;
        U.text(ctx, ket ? 'C=O' : dbl ? '=' : 'H', x, y + 38, { align:'center', size:16, color: ket ? '#e2463c' : '#5b6378' }); if (i < n - 1) { ctx.strokeStyle = dbl ? '#e3772c' : '#2b2340'; ctx.lineWidth = dbl ? 6 : 3; ctx.beginPath(); ctx.moveTo(x + 18, y - 28 + vy(i)); ctx.lineTo(x + gap - 18, y - 28 + vy(i + 1)); ctx.stroke(); } }
      for (let i = 0; i < n; i++) CH.atom(ctx, x0 + i * gap, y - 28 + vy(i), 18, 'C', '#4a4a4a', '#fff');
      const tag = ['', '', 'OH', 'CHO', '', 'COOH', 'COOCH₃'][g]; if (tag) { const x = x0 + n * gap; ctx.fillStyle = '#ffd5cf'; U.rr(ctx, x - 36, y - 60, 110, 120, 10); ctx.fill(); ctx.strokeStyle = '#e2463c'; ctx.lineWidth = 3; ctx.stroke(); U.text(ctx, '–' + tag, x + 18, y - 18, { align:'center', size:22, color:'#c0392b' }); }
      U.text(ctx, nm || 'impossible molecule', W / 2, 420, { align:'center', size:34, color: nm ? '#2b2340' : '#c0392b' }); if (nm) U.text(ctx, formula(n, g), W / 2, 460, { align:'center', size:20, color:'#5b6378' }); CH.roundTag(ctx, s, R.length); }
  });
})();
