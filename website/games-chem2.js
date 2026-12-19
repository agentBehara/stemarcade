/* ================= CHAPTER 3 · Stoichiometry & chemical reactions ================= */

/* Balancing equations — Atom Inventory */
(() => {
  const R = [
    { sp:[['H₂',{H:2}],['O₂',{O:2}]], pr:[['H₂O',{H:2,O:1}]], k:[2,1,2], use:'rocket engines and fuel cells' },
    { sp:[['N₂',{N:2}],['H₂',{H:2}]], pr:[['NH₃',{N:1,H:3}]], k:[1,3,2], use:'the Haber process that feeds half the world' },
    { sp:[['CH₄',{C:1,H:4}],['O₂',{O:2}]], pr:[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]], k:[1,2,1,2], use:'a gas stove burning natural gas' },
    { sp:[['Al',{Al:1}],['O₂',{O:2}]], pr:[['Al₂O₃',{Al:2,O:3}]], k:[4,3,2], use:'the invisible layer that stops aluminium rusting' },
    { sp:[['C₃H₈',{C:3,H:8}],['O₂',{O:2}]], pr:[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]], k:[1,5,3,4], use:'a propane barbecue' },
    { sp:[['Fe₂O₃',{Fe:2,O:3}],['CO',{C:1,O:1}]], pr:[['Fe',{Fe:1}],['CO₂',{C:1,O:2}]], k:[1,3,2,3], use:'a blast furnace making iron' },
  ];
  const all = r => r.sp.concat(r.pr);
  function inv(r, k){ const L = {}, Rt = {}; r.sp.forEach(([, f], i) => { for (const e in f) L[e] = (L[e] || 0) + f[e] * k[i]; });
    r.pr.forEach(([, f], i) => { for (const e in f) Rt[e] = (Rt[e] || 0) + f[e] * k[r.sp.length + i]; }); return { L, R: Rt, els: Object.keys(Object.assign({}, L, Rt)) }; }
  addGame({
    id:'balance', cat:'c-stoich', icon:'⚖️', title:'Atom Inventory', law:'Balancing Equations (Conservation of Mass)',
    chapter:'Chemistry Grade 10–11 · Stoichiometry',
    mission:'', hint:'Atoms are never created or destroyed — only rearranged. Change only the big numbers in front (coefficients), never the small subscripts. Balance the element that appears in the fewest places first; leave O₂ or H₂ for last.',
    learned:'<b>Conservation of mass</b> (Lavoisier, 1789): the atoms on the reactant side must exactly match the atoms on the product side. Coefficients count molecules; subscripts are fixed by each substance\'s formula. Balanced equations are the recipe that lets chemists calculate every quantity in a reaction.',
    formula:'Σ atoms of each element (reactants) = Σ atoms of each element (products)      coefficient × subscript = atoms',
    uses:[['Rocket & car engines','Engineers balance fuel + oxygen equations to set the exact air-fuel ratio (14.7 : 1 for petrol).'],['Steel plants','Blast-furnace operators calculate tonnes of coke needed per tonne of iron ore from Fe₂O₃ + 3CO → 2Fe + 3CO₂.'],['Pharmaceutical manufacturing','Batch recipes for medicines are scaled up from balanced equations so no expensive reagent is wasted.'],['Climate accounting','Carbon footprints come from balanced combustion equations: 1 kg of propane makes 3 kg of CO₂.']],
    controls:[{id:'k0',label:'Coefficient 1',min:1,max:12,step:1,value:1},{id:'k1',label:'Coefficient 2',min:1,max:12,step:1,value:1},{id:'k2',label:'Coefficient 3',min:1,max:12,step:1,value:1},{id:'k3',label:'Coefficient 4',min:1,max:12,step:1,value:1}],
    buttons:[{id:'go',label:'⚖️ Check balance'}],
    round(s){ const r = R[s.data.r], n = all(r).length; for (let i = 0; i < 4; i++) { s.show('k' + i, i < n); s.setVal('k' + i, 1); }
      document.querySelectorAll('#controls .ctl').forEach((el, i) => { const sp = all(r)[i]; if (sp) el.querySelector('label span').textContent = 'Coefficient of ' + sp[0]; });
      CH.mission('Balance the reaction in <b>' + r.use + '</b>. Set a coefficient for each substance so every atom is accounted for — using the <b>smallest whole numbers</b>.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    k(s){ return [0,1,2,3].slice(0, all(R[s.data.r]).length).map(i => s.p['k' + i]); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], k = this.k(s), I = inv(r, k);
      const bad = I.els.filter(e => I.L[e] !== I.R[e]);
      if (bad.length) { s.toast('Not balanced: ' + bad.join(', ')); s.say(bad.map(e => e + ': ' + (I.L[e] || 0) + ' on the left vs ' + (I.R[e] || 0) + ' on the right').join(' · ') + '. Adjust a coefficient on the side with fewer atoms.'); return; }
      const g = k.reduce((a, b) => CH.gcd(a, b)); if (g > 1) { s.toast('Balanced — but not the smallest numbers'); s.say('All coefficients can be divided by ' + g + '. Chemists always use the lowest whole-number ratio.'); return; }
      CH.next(s, this, R.length, 'Balanced! Every atom accounted for ✔'); },
    eq(s){ const r = R[s.data.r], k = this.k(s), f = (list, off) => list.map(([n], i) => (k[off + i] > 1 ? k[off + i] : '') + n).join(' + '); return f(r.sp, 0) + '  →  ' + f(r.pr, r.sp.length); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], I = inv(r, this.k(s));
      s.readout('<b>' + this.eq(s) + '</b><br>' + I.els.map(e => '<span class="k">' + e + ':</span> ' + (I.L[e] || 0) + ' → ' + (I.R[e] || 0) + ' ' + (I.L[e] === I.R[e] ? '✅' : '❌')).join('<br>')); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], I = inv(r, this.k(s));
      U.text(ctx, this.eq(s), W / 2, 80, { align:'center', size:34, color:'#2b2340' });
      const n = I.els.length, bw = 560 / n; I.els.forEach((e, i) => { const x = 200 + i * bw, l = I.L[e] || 0, rr = I.R[e] || 0, sc = 230 / Math.max(12, l, rr);
        ctx.fillStyle = '#e2463c'; ctx.fillRect(x, 430 - l * sc, bw * 0.32, l * sc); ctx.fillStyle = '#3a6fd8'; ctx.fillRect(x + bw * 0.36, 430 - rr * sc, bw * 0.32, rr * sc);
        const tA = ANIM_NOW(), rad = Math.min(6, sc * 0.36); ctx.fillStyle = 'rgba(255,255,255,.75)';
        [[x, l], [x + bw * 0.36, rr]].forEach(([bx, nA], side) => { for (let m = 0; m < nA; m++) { const ph = m * 1.9 + i * 0.7 + side * 2.3;
          ctx.beginPath(); ctx.arc(bx + bw * 0.16 + Math.sin(tA * 2.4 + ph) * Math.min(4, bw * 0.08), 430 - (m + 0.5) * sc + Math.cos(tA * 2.1 + ph) * Math.min(1.5, sc * 0.12), rad, 0, 7); ctx.fill(); } });
        U.text(ctx, e, x + bw * 0.34, 462, { align:'center', size:20, color: l === rr ? '#2f8f6b' : '#c0392b' }); U.text(ctx, l + '', x + bw * 0.16, 425 - l * sc, { align:'center', size:14 }); U.text(ctx, rr + '', x + bw * 0.52, 425 - rr * sc, { align:'center', size:14 }); });
      U.text(ctx, '■ reactant atoms   ■ product atoms', W / 2, 500, { align:'center', size:14, color:'#5b6378' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Types of reactions — Reaction Sorter */
(() => {
  const TYPES = ['synthesis','decomposition','single replacement','double replacement','combustion'];
  const PAT = ['A + B → AB','AB → A + B','A + BC → AC + B','AB + CD → AD + CB','fuel + O₂ → CO₂ + H₂O'];
  const DECK = [ ['2Mg + O₂ → 2MgO',0,'a camera flash / sparkler'], ['2H₂O₂ → 2H₂O + O₂',1,'hydrogen peroxide cleaning a cut'], ['Zn + 2HCl → ZnCl₂ + H₂',2,'zinc in acid making hydrogen'],
    ['AgNO₃ + NaCl → AgCl + NaNO₃',3,'testing water for salt'], ['CH₄ + 2O₂ → CO₂ + 2H₂O',4,'a gas stove'], ['CaCO₃ → CaO + CO₂',1,'making lime for cement'],
    ['Fe + CuSO₄ → FeSO₄ + Cu',2,'an iron nail turning copper-coloured'], ['N₂ + 3H₂ → 2NH₃',0,'fertiliser factory'], ['HCl + NaOH → NaCl + H₂O',3,'antacid neutralising stomach acid'], ['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',4,'ethanol fuel burning'] ];
  addGame({
    id:'rxntype', cat:'c-stoich', icon:'🗂️', title:'Reaction Sorter', law:'Types of Chemical Reactions',
    chapter:'Chemistry Grade 10–11 · Chemical Reactions',
    mission:'Sort <b>8 reactions</b> into their type as fast as you can. Look for the pattern: how many reactants, how many products, and who swapped partners?',
    hint:'One product from two reactants → synthesis. One reactant splits → decomposition. An element kicks another out of a compound → single replacement. Two compounds swap partners → double replacement. Something burns in O₂ making CO₂ + H₂O → combustion.',
    learned:'Most reactions follow five patterns: <b>synthesis</b> (A + B → AB), <b>decomposition</b> (AB → A + B), <b>single replacement</b> (A + BC → AC + B), <b>double replacement</b> (AB + CD → AD + CB — including acid–base neutralisation and precipitation) and <b>combustion</b> (fuel + O₂ → CO₂ + H₂O). Spotting the pattern lets you predict products.',
    formula:'A+B→AB · AB→A+B · A+BC→AC+B · AB+CD→AD+CB · CₓHᵧ + O₂ → CO₂ + H₂O',
    uses:[['Fire safety','Firefighters remove one part of the combustion pattern — fuel, oxygen or heat — to stop a fire.'],['Mining & metal recycling','Single replacement recovers copper and gold from solutions (iron scrap displaces copper).'],['Water labs','Double replacement (AgNO₃ + Cl⁻ → AgCl) is the standard test for salt in drinking water.'],['Airbags','A fast decomposition reaction releases nitrogen gas to inflate an airbag in 30 ms.']],
    controls:[{id:'t',label:'Reaction type',options:TYPES,value:0}],
    buttons:[{id:'go',label:'🗂️ Sort it'}],
    init(s){ const order = DECK.map((_, i) => i).sort(() => Math.random() - 0.5); s.data = { order, i:0, ok:0, streak:0, best:0, t0:s.t, flash:0 }; },
    action(s, id){ const d = s.data; if (id !== 'go' || s.done) return; s.attempt(); const c = DECK[d.order[d.i % DECK.length]];
      if (s.p.t === c[1]) { d.ok++; d.streak++; d.best = Math.max(d.best, d.streak); d.i++; d.flash = 0.5; s.toast(TYPES[c[1]] + ' ✔ (' + d.ok + '/8)', true); s.say('Pattern: <b>' + PAT[c[1]] + '</b> — ' + c[2] + '.'); if (d.ok >= 8) s.win(); }
      else { d.streak = 0; s.toast('Not ' + TYPES[s.p.t]); s.say('Check the pattern: ' + TYPES[s.p.t] + ' looks like <b>' + PAT[s.p.t] + '</b>. Does this equation match that shape?'); } },
    dance(ctx, k, cx, cy){ const tA = ANIM_NOW(), u = 0.5 - 0.5 * Math.cos(tA * Math.PI / 2), arc = Math.sin(u * Math.PI) * 9, lerp = (a, b) => a + (b - a) * u;
      const ball = (x, y, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx + x, cy + y, 6.5, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.stroke(); };
      const A = '#e2463c', B = '#f2c230', C = '#3fbf5a', D = '#a26bff';
      if (k === 0) { const g = lerp(30, 7); ball(-g, 0, A); ball(g, 0, B); }
      else if (k === 1) { const g = lerp(7, 30); ball(-g, 0, A); ball(g, 0, B); }
      else if (k === 2) { ball(lerp(-34, 4), -arc, A); ball(lerp(4, -34), arc, B); ball(17, 0, C); }
      else if (k === 3) { ball(-40, 0, A); ball(lerp(-27, 40), -arc, B); ball(27, 0, C); ball(lerp(40, -27), arc, D); }
      else { const fl = 1 + 0.15 * Math.sin(tA * 5); ctx.fillStyle = 'rgba(227,119,44,.85)'; ctx.beginPath(); ctx.moveTo(cx - 9, cy + 8); ctx.quadraticCurveTo(cx - 10, cy - 6 * fl, cx, cy - 14 * fl); ctx.quadraticCurveTo(cx + 10, cy - 6 * fl, cx + 9, cy + 8); ctx.closePath(); ctx.fill();
        for (let j = 0; j < 3; j++) { const v = (j / 3 + tA * 0.35) % 1; ctx.fillStyle = 'rgba(120,120,140,' + (0.7 * (1 - v)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(cx + 20 + j * 8, cy + 6 - v * 18, 3.5, 0, 7); ctx.fill(); } } },
    update(s, dt){ const d = s.data; d.flash = Math.max(0, d.flash - dt); s.readout('<span class="k">Sorted:</span> <b>' + d.ok + ' / 8</b><br><span class="k">Streak:</span> ' + d.streak + ' (best ' + d.best + ')<br><span class="k">Time:</span> ' + (s.t - d.t0).toFixed(0) + ' s'); },
    draw(ctx, s){ U.lab(ctx); const d = s.data, c = DECK[d.order[d.i % DECK.length]];
      ctx.fillStyle = d.flash ? '#d9f7e6' : '#fff'; U.rr(ctx, 120, 60, 720, 150, 22); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 3; ctx.stroke();
      U.text(ctx, c[0], W / 2, 145, { align:'center', size:38, color:'#2b2340' }); U.text(ctx, c[2], W / 2, 190, { align:'center', size:15, color:'#5b6378' });
      TYPES.forEach((t, i) => { const x = 40 + i * 182, on = s.p.t === i; ctx.fillStyle = on ? '#3a6fd8' : 'rgba(255,255,255,.85)'; U.rr(ctx, x, 270, 170, 140, 16); ctx.fill();
        U.text(ctx, t, x + 85, 310, { align:'center', size:16, color: on ? '#fff' : '#2b2340' }); U.text(ctx, PAT[i], x + 85, 360, { align:'center', size:14, color: on ? '#e8efff' : '#5b6378' }); this.dance(ctx, i, x + 85, 388); });
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i < d.ok ? '#2f8f6b' : 'rgba(0,0,0,.12)'; ctx.beginPath(); ctx.arc(W / 2 - 140 + i * 40, 460, 12, 0, 7); ctx.fill(); } }
  });
})();

/* Limiting reactants & percent yield — Molecule Bakery */
(() => {
  const R = [
    { eq:'2H₂ + O₂ → 2H₂O', a:'H₂', b:'O₂', have:'10 molecules of H₂ and 7 molecules of O₂', lim:0, P:10, u:'molecules of H₂O', max:20, step:1, story:'Make water for a space station.', na:10, nb:7 },
    { eq:'N₂ + 3H₂ → 2NH₃', a:'N₂', b:'H₂', have:'3.0 mol N₂ and 6.0 mol H₂', lim:1, P:4, u:'mol NH₃', max:12, step:0.5, story:'Run the fertiliser factory.', na:6, nb:12 },
    { eq:'N₂ + 3H₂ → 2NH₃', a:'N₂', b:'H₂', have:'28 g N₂ and 9 g H₂ (N = 14, H = 1 g/mol)', lim:0, P:34, u:'g NH₃', max:100, step:0.5, story:'Now the factory buys by mass.', na:4, nb:18 },
    { eq:'N₂ + 3H₂ → 2NH₃', a:'N₂', b:'H₂', have:'the same batch — the theory says 34 g NH₃, but only 25.5 g came out', Y:75, story:'Quality check: what was the percent yield?', na:4, nb:18 },
    { eq:'2Al + 3Cl₂ → 2AlCl₃', a:'Al', b:'Cl₂', have:'54 g Al and 142 g Cl₂ (Al = 27, Cl = 35.5 g/mol)', lim:1, P:178, u:'g AlCl₃', max:300, step:0.5, story:'Make a catalyst for a plastics plant.', na:8, nb:8 },
  ];
  addGame({
    id:'limiting', cat:'c-stoich', icon:'🧁', title:'Molecule Bakery', law:'Limiting Reactants & Percent Yield',
    chapter:'Chemistry Grade 10–11 · Stoichiometry',
    mission:'', hint:'Like baking: 2 eggs per cake and 1 cup of flour per cake — whichever runs out first limits the cakes. Convert everything to moles, divide by the coefficient, and the smallest answer is the limiting reactant. Percent yield = actual ÷ theoretical × 100.',
    learned:'The <b>limiting reactant</b> is used up first and decides the maximum (<b>theoretical</b>) amount of product; the other reactant is in excess. Work in <b>moles</b>: n = mass ÷ molar mass, then use the coefficient ratio. Real factories never get 100% — <b>percent yield</b> = actual ÷ theoretical × 100%.',
    formula:'n = m / M      moles of product = (moles of limiting reactant) × (product coeff ÷ reactant coeff)      % yield = actual / theoretical × 100',
    uses:[['Pharmaceutical plants','The expensive ingredient is made the limiting reactant so none of it is wasted; cheap reagents are added in excess.'],['Food production','Bakeries and breweries scale recipes exactly like limiting-reactant problems.'],['Car exhaust','Catalytic converters are designed using the ratio of fuel to oxygen — too little O₂ makes poisonous CO.'],['Factory profit','A 1% gain in percent yield at an ammonia plant is worth millions of dollars a year.']],
    controls:[{id:'lim',label:'Limiting reactant',options:['first reactant','second reactant'],value:0},{id:'P',label:'Maximum product',min:0,max:300,step:0.5,value:0},{id:'Y',label:'Percent yield',min:0,max:100,step:1,value:50,unit:' %'}],
    buttons:[{id:'go',label:'🧁 Bake'}],
    round(s){ const r = R[s.data.r], yr = r.Y != null; s.show('lim', !yr); s.show('P', !yr); s.show('Y', yr);
      const inp = document.getElementById('ctl_P'); if (inp && !yr) { inp.max = r.max; inp.step = r.step; } s.setVal('P', 0);
      document.querySelectorAll('#controls .ctl').forEach(el => { if (el.dataset.id === 'P') el.querySelector('label span').textContent = 'Maximum product (' + (r.u || '') + ')'; });
      CH.mission(r.story + ' <b>' + r.eq + '</b>. You have ' + r.have + '. ' + (yr ? 'Set the <b>percent yield</b>.' : 'Pick the <b>limiting reactant</b> and the <b>maximum product</b>.')); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0, anim:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r];
      if (r.Y != null) { if (s.p.Y !== r.Y) { s.toast('Not quite'); s.say('% yield = actual ÷ theoretical × 100 = 25.5 ÷ 34 × 100. Work it out!'); return; } s.data.anim = 1; CH.next(s, this, R.length, '75% yield ✔'); return; }
      if (s.p.lim !== r.lim) { s.toast(r[s.p.lim ? 'b' : 'a'] + ' is not the one that runs out'); s.say('Divide the moles of each reactant by its coefficient in <b>' + r.eq + '</b>. The <b>smaller</b> result runs out first.'); return; }
      if (Math.abs(s.p.P - r.P) > Math.max(0.5, r.P * 0.01)) { s.toast(s.p.P > r.P ? 'Too much — you ran out of ' + r[r.lim ? 'b' : 'a'] : 'You can make more than that'); s.say('Use only the limiting reactant: its moles × (product coefficient ÷ its coefficient)' + (r.u.startsWith('g') ? ', then × molar mass of the product.' : '.')); return; }
      s.data.anim = 1; CH.next(s, this, R.length, r.P + ' ' + r.u + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); s.data.anim = Math.max(0, s.data.anim - dt * 0.5); const r = R[s.data.r];
      s.readout('<span class="k">Reaction:</span> <b>' + r.eq + '</b><br><span class="k">Stock:</span> ' + r.have + (r.Y != null ? '<br><span class="k">Your yield:</span> ' + s.p.Y + ' %' : '<br><span class="k">Your answer:</span> ' + r[s.p.lim ? 'b' : 'a'] + ' limits · ' + s.p.P + ' ' + r.u)); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r];
      const tA = ANIM_NOW(), pile = (x, n, col, lab) => { for (let i = 0; i < n; i++) { const px = x + (i % 4) * 34 + 2 * Math.sin(tA * 2.7 + i * 1.9 + x), py = 380 - Math.floor(i / 4) * 34 + 2 * Math.cos(tA * 2.3 + i * 1.3 + x); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, 14, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px + 12, py, 14, 0, 7); ctx.fill(); }
        U.text(ctx, lab, x + 55, 430, { align:'center', size:18 }); };
      pile(70, r.na, '#f4f4f4', r.a); pile(260, r.nb, '#e2463c', r.b);
      ctx.fillStyle = '#c9b49a'; U.rr(ctx, 430, 250, 180, 170, 14); ctx.fill(); U.text(ctx, '🏭 oven', 520, 300, { align:'center', size:20 });
      U.text(ctx, r.eq, 520, 350, { align:'center', size:16 }); U.arrow(ctx, 400, 330, 425, 330, '#7b6aa8', 4); U.arrow(ctx, 615, 330, 660, 330, '#7b6aa8', 4);
      for (let k = 0; k < 3; k++) { const v = (k / 3 + tA * 0.3) % 1; ctx.fillStyle = 'rgba(160,140,120,' + (0.6 * Math.sin(v * Math.PI)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(470 + k * 50, 262 - v * 40, 5, 0, 7); ctx.fill(); }
      const made = s.data.anim ? Math.round((1 - s.data.anim) * 12) : 0; for (let i = 0; i < made; i++) U.text(ctx, '🧁', 680 + (i % 4) * 46, 380 - Math.floor(i / 4) * 46, { size:32 });
      U.text(ctx, r.story, W / 2, 60, { align:'center', size:20, color:'#5b4b8a' }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* ================= CHAPTER 4 · Solutions, acids & bases ================= */

/* Solubility rules — Precipitate Minefield */
(() => {
  const CAT = ['Na⁺','NH₄⁺','Ag⁺','Pb²⁺','Ba²⁺','Cu²⁺','Mg²⁺'], AN = ['NO₃⁻','Cl⁻','SO₄²⁻','CO₃²⁻','OH⁻'];
  // P = precipitate (insoluble), S = soluble, s = slightly soluble
  const T = [ 'SSSSS', 'SSSSS', 'SPsPP', 'SPPPP', 'SSPPS', 'SSSPP', 'SSSPP' ];
  const st = (c, a) => T[c][a];
  const R = [
    { m:'Make a <b>clear</b> silver solution for a photography lab.', ok:(c, a) => c === 2 && st(c, a) === 'S', need:'Use Ag⁺, and pick the one anion that keeps it dissolved.' },
    { m:'Wastewater contains poisonous <b>Ba²⁺</b>. Add an anion that makes it <b>sink</b> as a solid you can filter out.', ok:(c, a) => c === 4 && st(c, a) === 'P', need:'Use Ba²⁺ and find an anion it forms a precipitate with.' },
    { m:'Water lab test: which <b>cation</b> makes a white precipitate with <b>Cl⁻</b>? (Proves salt is in the water.)', ok:(c, a) => a === 1 && st(c, a) === 'P', need:'Keep Cl⁻ and find a cation whose chloride is insoluble.' },
    { m:'Make a <b>clear</b> copper solution for electroplating (any clear one).', ok:(c, a) => c === 5 && st(c, a) === 'S', need:'Use Cu²⁺ with an anion that keeps it dissolved.' },
    { m:'Hard water: precipitate the <b>Mg²⁺</b> ions out so soap lathers again.', ok:(c, a) => c === 6 && st(c, a) === 'P', need:'Use Mg²⁺ with an anion that makes it insoluble.' },
    { m:'Trap round! Find the only mix with <b>Pb²⁺</b> that stays <b>clear</b>.', ok:(c, a) => c === 3 && st(c, a) === 'S', need:'Lead forms precipitates with almost everything…' },
  ];
  addGame({
    id:'solubility', cat:'c-sol', icon:'💣', title:'Precipitate Minefield', law:'Solubility Rules',
    chapter:'Chemistry Grade 10–11 · Solutions',
    mission:'', hint:'All nitrates and all Na⁺, K⁺, NH₄⁺ salts dissolve. Chlorides dissolve except Ag⁺ and Pb²⁺. Sulfates dissolve except Ba²⁺ and Pb²⁺ (Ag⁺ slightly). Carbonates and hydroxides are insoluble except with Group 1 and NH₄⁺ (Ba(OH)₂ also dissolves).',
    learned:'When two solutions are mixed, a cation and anion that form an <b>insoluble</b> compound snap together into a solid <b>precipitate</b>. The solubility rules let you predict which mixes stay clear and which go cloudy — the basis of water testing, removing toxic metals and making pigments.',
    formula:'Net ionic equation: Ag⁺(aq) + Cl⁻(aq) → AgCl(s)      Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)',
    uses:[['Water treatment','Plants remove toxic lead, barium and phosphate by adding ions that precipitate them.'],['Medical imaging','Patients drink insoluble BaSO₄ before an X-ray — it is safe because it never dissolves.'],['Kidney stones','Calcium oxalate and phosphate precipitating in urine is a solubility problem doctors treat with diet and pH.'],['Paint & pigments','Many pigments (chrome yellow, Prussian blue) are made by precipitation.']],
    controls:[{id:'c',label:'Cation',options:CAT,value:0},{id:'a',label:'Anion',options:AN,value:0}],
    buttons:[{id:'go',label:'🧪 Mix'}],
    round(s){ CH.mission(R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0, seen:{}, pour:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const { c, a } = s.p, k = st(c, a), r = R[s.data.r]; s.data.seen[c + ',' + a] = 1; s.data.pour = 1;
      const what = k === 'P' ? 'a precipitate forms 💥' : k === 's' ? 'it is only slightly soluble — some solid forms' : 'it stays clear 💧';
      if (r.ok(c, a)) { CH.next(s, this, R.length, CAT[c] + ' + ' + AN[a] + ': ' + what); return; }
      s.toast(CAT[c] + ' + ' + AN[a] + ': ' + what); s.say(r.need); },
    update(s, dt){ CH.tick(s, dt, this); s.data.pour = Math.max(0, s.data.pour - dt * 0.6); const { c, a } = s.p, k = st(c, a);
      s.readout('<span class="k">Mix:</span> <b>' + CAT[c] + ' + ' + AN[a] + '</b><br><span class="k">Explored cells:</span> ' + Object.keys(s.data.seen).length + ' / 35'); },
    draw(ctx, s){ U.lab(ctx); const x0 = 140, y0 = 80, cw = 96, chh = 52;
      AN.forEach((a, j) => U.text(ctx, a, x0 + j * cw + cw / 2, y0 - 12, { align:'center', size:17 }));
      CAT.forEach((c, i) => { U.text(ctx, c, x0 - 14, y0 + i * chh + 33, { align:'right', size:17 });
        AN.forEach((a, j) => { const seen = s.data.seen[i + ',' + j], k = st(i, j), sel = s.p.c === i && s.p.a === j;
          ctx.fillStyle = !seen ? 'rgba(123,106,168,.15)' : k === 'P' ? '#f6c9c2' : k === 's' ? '#f6e7c2' : '#cdeee0'; U.rr(ctx, x0 + j * cw + 3, y0 + i * chh + 3, cw - 6, chh - 6, 8); ctx.fill();
          if (sel) { ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 4; ctx.stroke(); }
          if (seen) U.text(ctx, k === 'P' ? '💥 ppt' : k === 's' ? '~ slight' : '💧 clear', x0 + j * cw + cw / 2, y0 + i * chh + 33, { align:'center', size:14 }); }); });
      // beaker
      const bx = 720, by = 170, k = st(s.p.c, s.p.a); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 230); ctx.lineTo(bx + 170, by + 230); ctx.lineTo(bx + 170, by); ctx.stroke();
      ctx.fillStyle = s.p.c === 5 ? 'rgba(80,160,255,.45)' : 'rgba(150,200,255,.35)'; ctx.fillRect(bx + 3, by + 70, 164, 157);
      const tA = ANIM_NOW(); for (let i = 0; i < 16; i++) { const ix = bx + 14 + ((i * 53) % 142) + 7 * Math.sin(tA * (0.7 + (i % 5) * 0.13) + i * 2.1), iy = by + 84 + ((i * 31) % 120) + 7 * Math.cos(tA * (0.6 + (i % 4) * 0.15) + i * 1.3);
        ctx.fillStyle = i % 2 ? 'rgba(226,70,60,.6)' : 'rgba(58,111,216,.6)'; ctx.beginPath(); ctx.arc(ix, iy, i % 2 ? 3.5 : 4.5, 0, 7); ctx.fill(); }
      const seen = s.data.seen[s.p.c + ',' + s.p.a]; if (seen && k !== 'S') { ctx.fillStyle = s.p.c === 5 ? '#4f8fd8' : s.p.c === 2 && s.p.a === 4 ? '#5a4632' : '#f8f8f8'; for (let i = 0; i < (k === 's' ? 20 : 70); i++) { ctx.beginPath(); ctx.arc(bx + 12 + (i * 37) % 150, by + 222 - (i * 13) % 30, 4, 0, 7); ctx.fill(); } }
      U.text(ctx, CAT[s.p.c] + ' + ' + AN[s.p.a], bx + 85, by + 270, { align:'center', size:18 }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* pH scale & neutralisation — pH Tug-of-War */
(() => {
  const DROPS = [1, 10, 100, 1000];            // hundredths of a mL: 0.01, 0.1, 1, 10 mL
  const R = [ { lo:2.5, hi:3.0, m:'Make the water as acidic as <b>orange juice</b>: pH between <b>2.5 and 3.0</b>.' },
              { lo:6.0, hi:8.0, m:'Now <b>neutralise</b> it so it is safe to pour away: pH <b>6.0 – 8.0</b>. Careful — near neutral, one drop changes everything!' },
              { lo:11.5, hi:12.0, m:'Tug-of-war! Make a cleaning solution of pH <b>11.5 – 12.0</b> while a rival keeps squirting <b>acid</b> in every few seconds.', rival:1 } ];
  function pH(d){ const na = 0.1 * d.va / 100 / 1000, nb = 0.1 * d.vb / 100 / 1000, V = (100 + (d.va + d.vb) / 100) / 1000, c = (na - nb) / V; const h = (c + Math.sqrt(c * c + 4e-14)) / 2; return -Math.log10(h); }
  const colour = p => { const st = [[0,'#e4302b'],[3,'#f37021'],[5,'#f6c21d'],[7,'#3fae49'],[9,'#1f7fc1'],[11,'#3b3b98'],[14,'#6a2c91']]; for (let i = 1; i < st.length; i++) if (p <= st[i][0]) return st[i - 1][1]; return st[st.length - 1][1]; };
  addGame({
    id:'phwar', cat:'c-sol', icon:'🪢', title:'pH Tug-of-War', law:'pH Scale & Neutralisation',
    chapter:'Chemistry Grade 10–11 · Acids & Bases',
    mission:'', hint:'Acid adds H⁺, base adds OH⁻; they cancel: H⁺ + OH⁻ → H₂O. pH = −log[H⁺], so every pH unit is a factor of 10. Start with big drops, then switch to tiny drops near the target.',
    learned:'The <b>pH scale</b> is logarithmic: pH = −log₁₀[H⁺]. pH 3 is <b>10 times</b> more acidic than pH 4. In <b>neutralisation</b> H⁺ + OH⁻ → H₂O; at the equivalence point of a strong acid and strong base the pH jumps very steeply through 7 — that is why titrations go drop by drop with an indicator.',
    formula:'pH = −log₁₀[H⁺]      pOH = −log₁₀[OH⁻]      pH + pOH = 14      H⁺ + OH⁻ → H₂O',
    uses:[['Swimming pools','Pool chemicals keep pH at 7.2–7.8; outside that range chlorine stops working and eyes sting.'],['Medicine','Blood must stay at pH 7.35–7.45; ICU monitors and IV fluids correct acidosis.'],['Agriculture','Farmers lime acidic soil — most crops grow best at pH 6–7.'],['Industry & wastewater','Factories must neutralise effluent to pH 6–9 before discharge by law.']],
    controls:[{id:'d',label:'Drop size',options:['0.01 mL','0.1 mL','1 mL','10 mL'],value:2}],
    buttons:[{id:'acid',label:'🍋 + Acid (H⁺)',sec:true},{id:'base',label:'🧼 + Base (OH⁻)',sec:true},{id:'lock',label:'🔒 Lock in'},{id:'empty',label:'↺ Fresh water',sec:true}],
    round(s){ CH.mission(R[s.data.r].m + ' <small>(0.10 M HCl and 0.10 M NaOH into 100 mL of water)</small>'); s.say(this.hint); s.data.rt = 3; },
    init(s){ s.data = { r:0, wait:0, va:0, vb:0, rt:3, splash:0 }; this.round(s); },
    action(s, id){ const d = s.data; if (s.done || d.wait) return;
      if (id === 'acid') { d.va += DROPS[s.p.d]; d.splash = 0.4; Music.sfx('click'); }
      if (id === 'base') { d.vb += DROPS[s.p.d]; d.splash = 0.4; Music.sfx('click'); }
      if (id === 'empty') { d.va = 0; d.vb = 0; }
      if (id === 'lock') { s.attempt(); const p = pH(d), r = R[d.r];
        if (p >= r.lo && p <= r.hi) CH.next(s, this, R.length, 'pH ' + p.toFixed(2) + ' — in the zone ✔');
        else { s.toast('pH ' + p.toFixed(2) + ' is outside ' + r.lo + '–' + r.hi); s.say(p < r.lo ? 'Too acidic — add base (OH⁻).' : 'Too basic — add acid (H⁺).' + (d.r === 1 ? ' Near pH 7 use the 0.01 mL drop: the amounts of acid and base must be almost exactly equal.' : '')); } } },
    update(s, dt){ CH.tick(s, dt, this); const d = s.data; d.splash = Math.max(0, d.splash - dt);
      if (R[d.r].rival && !d.wait && !s.done) { d.rt -= dt; if (d.rt <= 0) { d.rt = 3.5; d.va += 100; d.splash = 0.4; s.toast('Rival squirts 1 mL of acid!', null); } }
      const p = pH(d); s.readout('<span class="k">Acid added:</span> ' + (d.va / 100).toFixed(2) + ' mL · <span class="k">base:</span> ' + (d.vb / 100).toFixed(2) + ' mL<br><span class="k">pH = −log[H⁺]:</span> <b>' + p.toFixed(2) + '</b><br><span class="k">[H⁺]:</span> ' + Math.pow(10, -p).toExponential(2) + ' mol/L'); },
    draw(ctx, s){ U.lab(ctx); const d = s.data, p = pH(d), r = R[d.r];
      // pH bar
      for (let i = 0; i <= 140; i++) { ctx.fillStyle = colour(i / 10); ctx.fillRect(80 + i * 5.7, 60, 6, 34); }
      ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fillRect(80 + r.lo * 57, 54, (r.hi - r.lo) * 57, 46); ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 2; ctx.strokeRect(80 + r.lo * 57, 54, (r.hi - r.lo) * 57, 46);
      for (let i = 0; i <= 14; i += 1) U.text(ctx, '' + i, 80 + i * 57, 116, { align:'center', size:13 });
      const px = 80 + U.clamp(p, 0, 14) * 57; ctx.fillStyle = '#2b2340'; ctx.beginPath(); ctx.moveTo(px, 50); ctx.lineTo(px - 9, 34); ctx.lineTo(px + 9, 34); ctx.fill();
      // beaker
      const bx = 380, by = 170; ctx.fillStyle = colour(p); ctx.globalAlpha = 0.75; ctx.fillRect(bx, by + 60 - Math.min(40, (d.va + d.vb) / 300), 200, 230 + Math.min(40, (d.va + d.vb) / 300) - 60); ctx.globalAlpha = 1;
      const tA = ANIM_NOW(), fH = 1 / (1 + Math.pow(10, (p - 7) / 3));
      for (let i = 0; i < 24; i++) { const ix = bx + 14 + ((i * 47) % 172) + 6 * Math.sin(tA * (0.8 + (i % 5) * 0.12) + i * 1.7), iy = by + 74 + ((i * 29) % 140) + 6 * Math.cos(tA * (0.7 + (i % 3) * 0.17) + i * 2.3), hp = ((i * 7) % 24 + 0.5) / 24 < fH;
        ctx.fillStyle = hp ? 'rgba(192,57,43,.85)' : 'rgba(58,111,216,.85)'; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ix, iy, hp ? 4 : 5.5, 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 230); ctx.lineTo(bx + 200, by + 230); ctx.lineTo(bx + 200, by); ctx.stroke();
      U.text(ctx, 'pH ' + p.toFixed(2), bx + 100, by + 160, { align:'center', size:34, color:'#fff' });
      // tug of war rope
      U.text(ctx, '🍋 H⁺', 150, 330, { align:'center', size:26 }); U.text(ctx, 'OH⁻ 🧼', 810, 330, { align:'center', size:26 });
      ctx.strokeStyle = '#a07a4a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(190, 360); ctx.quadraticCurveTo(480, 360 + 4 * Math.sin(tA * 1.9), 770, 360); ctx.stroke(); ctx.fillStyle = '#e2463c'; ctx.fillRect(480 + (p - 7) * 20 - 5, 345, 10, 30);
      if (d.splash) U.text(ctx, '💧', bx + 100, by - 10 + d.splash * 30, { align:'center', size:30 }); CH.roundTag(ctx, s, R.length); }
  });
})();

/* Molarity & dilution — Potion Lab */
(() => {
  const R = [ { M1:2.0, M2:0.50, V2:100, m:'Brew <b>100 mL of 0.50 M</b> copper sulfate potion from a <b>2.0 M</b> stock.' },
              { M1:1.0, M2:0.40, V2:250, m:'Brew <b>250 mL of 0.40 M</b> saline from a <b>1.0 M</b> stock.' },
              { M1:6.0, M2:1.5, V2:50, m:'Brew <b>50 mL of 1.5 M</b> acid from concentrated <b>6.0 M</b> lab acid. (Always add acid to water!)' },
              { M1:0.80, M2:0.12, V2:100, m:'Brew <b>100 mL of 0.12 M</b> fertiliser feed from a <b>0.80 M</b> stock.' } ];
  const FL = [50, 100, 250];
  addGame({
    id:'dilution', cat:'c-sol', icon:'⚗️', title:'Potion Lab', law:'Molarity & Dilution (M₁V₁ = M₂V₂)',
    chapter:'Chemistry Grade 10–11 · Solutions',
    mission:'', hint:'Adding water does not change the number of moles of solute: M₁V₁ = M₂V₂. So the stock volume you need is V₁ = M₂V₂ ÷ M₁. Then top up with water to the flask\'s mark.',
    learned:'<b>Molarity</b> M = moles of solute ÷ litres of solution. Diluting only adds solvent, so the moles stay the same: <b>M₁V₁ = M₂V₂</b>. Pipette V₁ of stock into a volumetric flask and fill to the mark — the exact method used in every hospital pharmacy and lab.',
    formula:'M = n / V      M₁V₁ = M₂V₂      V₁ = M₂V₂ / M₁',
    uses:[['Hospital pharmacy','Nurses and pharmacists dilute stock drugs to exact doses — an error of 10× can be fatal.'],['Medical labs','Blood tests use precise dilutions of samples and reagents for calibration curves.'],['Farming & gardening','Fertiliser and pesticide concentrates are diluted by M₁V₁ = M₂V₂ before spraying.'],['Manufacturing','Soft drinks, cleaning products and paints are mixed from concentrates to a set strength.']],
    controls:[{id:'V1',label:'Stock volume V₁',min:0,max:150,step:0.5,value:0,unit:' mL'},{id:'f',label:'Flask (final volume V₂)',options:FL.map(v => v + ' mL'),value:1}],
    buttons:[{id:'go',label:'⚗️ Brew'}],
    round(s){ CH.mission(R[s.data.r].m); s.say(this.hint); s.setVal('V1', 0); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const r = R[s.data.r], V2 = FL[s.p.f], V1 = s.p.V1, M2 = r.M1 * V1 / V2;
      if (V2 !== r.V2) { s.toast('Wrong flask size'); s.say('You need ' + r.V2 + ' mL of potion, so use the ' + r.V2 + ' mL flask.'); return; }
      if (V1 > V2) { s.toast('Stock overflows the flask!'); return; }
      if (Math.abs(M2 - r.M2) > r.M2 * 0.01) { s.toast('Concentration ' + M2.toFixed(3) + ' M — target ' + r.M2 + ' M'); s.say('M₂ = M₁V₁ ÷ V₂ = ' + r.M1 + ' × ' + V1 + ' ÷ ' + V2 + ' = ' + M2.toFixed(3) + ' M. ' + (M2 > r.M2 ? 'Too strong — use less stock.' : 'Too weak — use more stock.')); return; }
      CH.next(s, this, R.length, V1 + ' mL stock + ' + (V2 - V1) + ' mL water ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const r = R[s.data.r], V2 = FL[s.p.f], M2 = r.M1 * s.p.V1 / V2;
      s.readout('<span class="k">Moles of solute = M₁V₁:</span> ' + r.M1 + ' × ' + (s.p.V1 / 1000).toFixed(4) + ' L = <b>' + (r.M1 * s.p.V1 / 1000).toFixed(4) + ' mol</b><br><span class="k">New concentration M₂ = M₁V₁/V₂:</span> <b>' + M2.toFixed(3) + ' M</b><br><span class="k">Water to add:</span> ' + Math.max(0, V2 - s.p.V1) + ' mL'); },
    draw(ctx, s){ U.lab(ctx); const r = R[s.data.r], V2 = FL[s.p.f], M2 = r.M1 * s.p.V1 / V2, a = U.clamp(M2 / 2.2, 0.05, 0.95);
      ctx.fillStyle = 'rgba(40,110,220,' + U.clamp(r.M1 / 6, 0.4, 0.95) + ')'; ctx.fillRect(110, 200, 120, 200); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.strokeRect(110, 170, 120, 230);
      const tA = ANIM_NOW(), nS = Math.min(36, Math.round(r.M1 * 6)); ctx.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 0; i < nS; i++) { ctx.beginPath(); ctx.arc(122 + ((i * 37) % 96) + 4 * Math.sin(tA * 1.7 + i * 2.3), 214 + ((i * 53) % 172) + 4 * Math.cos(tA * 1.5 + i * 1.1), 3.5, 0, 7); ctx.fill(); }
      U.text(ctx, 'stock', 170, 430, { align:'center', size:16 }); U.text(ctx, r.M1 + ' M', 170, 300, { align:'center', size:24, color:'#fff' });
      U.arrow(ctx, 250, 250, 420, 250, '#7b6aa8', 4, s.p.V1 + ' mL');
      const fx = 600, fy = 410, sc = V2 === 250 ? 1.25 : V2 === 100 ? 1 : 0.8; ctx.save(); ctx.translate(fx, fy); ctx.scale(sc, sc);
      ctx.beginPath(); ctx.moveTo(-18, -260); ctx.lineTo(-18, -150); ctx.arc(0, -70, 85, -Math.PI / 2 - 0.22, Math.PI * 1.5 + 0.22, false); ctx.lineTo(18, -260); ctx.closePath();
      ctx.fillStyle = 'rgba(40,110,220,' + a + ')'; ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24, -215); ctx.lineTo(24, -215); ctx.stroke();
      const nF = Math.min(45, Math.round(r.M1 * s.p.V1 * 0.3)); ctx.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 0; i < nF; i++) { const ang = i * 2.399 + 0.35 * Math.sin(tA * 0.5 + i), rr = 72 * Math.sqrt((i + 0.5) / nF) + 4 * Math.sin(tA * 1.3 + i * 1.7); ctx.beginPath(); ctx.arc(Math.cos(ang) * rr, -70 + Math.sin(ang) * rr, 3.5 / sc, 0, 7); ctx.fill(); }
      ctx.restore();
      U.text(ctx, V2 + ' mL flask', fx, 455, { align:'center', size:16 }); U.text(ctx, M2.toFixed(3) + ' M', fx, fy - 60, { align:'center', size:24, color:'#fff' });
      U.text(ctx, 'target ' + r.M2 + ' M', 820, 120, { align:'center', size:20, color:'#2f8f6b' }); CH.roundTag(ctx, s, R.length); }
  });
})();
