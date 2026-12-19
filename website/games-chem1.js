/* ================= CHEMISTRY · shared helpers ================= */
window.CH = (() => {
  const SYM = ['', 'H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
  const NAME = ['', 'hydrogen','helium','lithium','beryllium','boron','carbon','nitrogen','oxygen','fluorine','neon','sodium','magnesium','aluminium','silicon','phosphorus','sulfur','chlorine','argon','potassium','calcium'];
  const SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻' };
  const SUB = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
  const sup = x => String(x).split('').map(c => SUP[c] || c).join('');
  const sub = x => String(x).split('').map(c => SUB[c] || c).join('');
  const charge = q => q === 0 ? '' : (Math.abs(q) === 1 ? '' : Math.abs(q)) + (q > 0 ? '+' : '−');
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  // rounds: each game keeps s.data.r (round index) and s.data.wait (seconds until the next round)
  const mission = h => { const el = document.getElementById('gMission'); if (el) el.innerHTML = h; };
  function next(s, g, total, msg) {
    s.toast(msg || 'Correct! ✔', true);
    if (s.data.r + 1 >= total) { s.win(); return; }
    s.data.wait = 1.3;
  }
  function tick(s, dt, g) { const d = s.data; if (d.wait > 0) { d.wait -= dt; if (d.wait <= 0) { d.wait = 0; d.r++; g.round(s); } } }
  const roundTag = (ctx, s, total) => U.text(ctx, (window.TL ? TL('Round') : 'Round') + ' ' + Math.min(s.data.r + 1, total) + ' / ' + total, W - 16, 26, { align: 'right', size: 15, color: '#5b4b8a', bg: 'rgba(255,255,255,.85)' });
  function atom(ctx, x, y, r, label, fill, txt) {
    ctx.fillStyle = fill || '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    U.text(ctx, label, x, y + r * 0.32, { align: 'center', size: Math.round(r * 0.9), color: txt || '#2b2340' });
  }
  const COL = { H:'#ffffff', C:'#4a4a4a', N:'#3a6fd8', O:'#e2463c', F:'#7ed957', Cl:'#3fbf5a', Br:'#a0522d', S:'#f2c230', P:'#f08c2c', B:'#f7a6a6', Be:'#c2ff00', Si:'#d9b38c', Xe:'#5fb3d9', Na:'#a26bff', Mg:'#56c26b', Al:'#b9b9c9' };
  return { SYM, NAME, sup, sub, charge, gcd, mission, next, tick, roundTag, atom, COL };
})();

/* ================= CHAPTER 1 · Atomic structure & the periodic table ================= */

/* Subatomic particles & isotopes — Atom Forge */
(() => {
  const STABLE = { 1:[0,1],2:[1,2],3:[3,4],4:[5],5:[5,6],6:[6,7],7:[7,8],8:[8,9,10],9:[10],10:[10,11,12],11:[12],12:[12,13,14],13:[14],14:[14,15,16],15:[16],16:[16,17,18,20],17:[18,20],18:[18,20,22],19:[20,22],20:[20,22,23,24,26] };
  const R = [
    { p:6, n:[6], e:6, m:'Build a neutral <b>carbon-12</b> atom — the atom every living thing is built on.' },
    { p:6, n:[8], e:6, m:'Build <b>carbon-14</b>, the radioactive isotope archaeologists use to date bones and wood. (Same element — what changes?)' },
    { p:8, n:[8], e:10, m:'Build the <b>oxide ion O²⁻</b> from oxygen-16. Ions form by gaining or losing <b>electrons</b> only.' },
    { p:11, n:[12], e:10, m:'Build a <b>sodium ion Na⁺</b> from sodium-23 — the ion your nerves use to send signals.' },
    { p:17, n:null, e:17, m:'Build <b>any stable neutral isotope of chlorine</b>. Too many or too few neutrons and the nucleus turns radioactive ☢.' },
    { p:20, n:[20], e:18, m:'Build a <b>calcium ion Ca²⁺</b> from calcium-40 — the ion that makes your bones hard.' },
  ];
  const stable = (p, n) => (STABLE[p] || []).includes(n);
  addGame({
    id:'isotope', cat:'c-atom', icon:'⚛️', title:'Atom Forge', law:'Subatomic Particles & Isotopes',
    chapter:'Chemistry Grade 9–10 · Atomic Structure',
    mission:R[0].m,
    hint:'Protons (p) decide <b>which element</b> it is. Mass number A = p + n. Charge = p − e. Isotopes = same protons, different neutrons.',
    learned:'<b>Atomic number Z</b> (protons) is the identity of an element. <b>Neutrons</b> add mass but not charge — atoms of one element with different neutron numbers are <b>isotopes</b>. Some neutron counts make the nucleus unstable, so it decays (radioactivity). <b>Ions</b> come from gaining or losing <b>electrons</b>, never protons.',
    formula:'A = Z + N      charge = p − e      Average atomic mass = Σ (isotope mass × fractional abundance)',
    uses:[['Archaeology & geology','Carbon-14 dating uses the decay of an isotope to measure ages up to ~50,000 years.'],['Medicine','PET scanners and cancer therapy use radioactive isotopes (F-18, I-131, Co-60).'],['Nuclear power','Reactors need U-235, not U-238 — enrichment separates isotopes by mass.'],['Forensics & food safety','Mass spectrometers read isotope ratios to trace where food, drugs or explosives came from.']],
    controls:[{id:'p',label:'Protons (+)',min:1,max:20,step:1,value:1},{id:'n',label:'Neutrons (0)',min:0,max:24,step:1,value:0},{id:'e',label:'Electrons (−)',min:0,max:20,step:1,value:1}],
    buttons:[{id:'go',label:'🔨 Forge atom'}],
    round(s){ CH.mission(R[s.data.r].m); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0, shake:0 }; this.round(s); },
    action(s, id){
      if (id !== 'go' || s.done || s.data.wait) return; s.attempt();
      const t = R[s.data.r], { p, n, e } = s.p, el = CH.SYM[p];
      if (p !== t.p) { s.toast('Wrong element!'); s.say(p + ' protons make <b>' + CH.NAME[p] + '</b>. The target needs <b>' + t.p + '</b> protons — the proton number <i>is</i> the element.'); return; }
      if (t.n && !t.n.includes(n)) { s.toast('Wrong isotope'); s.say('Mass number A = p + n = ' + p + ' + ' + n + ' = <b>' + (p + n) + '</b>. You need A = ' + (t.p + t.n[0]) + ', so n = ' + t.n[0] + '.'); return; }
      if (!t.n && !stable(p, n)) { s.data.shake = 1; s.toast('☢ Radioactive nucleus!'); s.say(el + '-' + (p + n) + ' is unstable. Chlorine\'s stable isotopes are Cl-35 and Cl-37 (18 or 20 neutrons). Its average atomic mass, 35.45, is mostly Cl-35.'); return; }
      if (e !== t.e) { const q = p - e, want = t.p - t.e; s.toast('Wrong charge'); s.say('Charge = p − e = ' + p + ' − ' + e + ' = <b>' + (q > 0 ? '+' : '') + q + '</b>. You need ' + (want === 0 ? 'a neutral atom (charge 0)' : 'charge ' + (want > 0 ? '+' : '') + want) + '. Change electrons, not protons.'); return; }
      CH.next(s, this, R.length, el + '-' + (p + n) + ' forged! ✔');
    },
    update(s, dt){ CH.tick(s, dt, this); s.data.shake = Math.max(0, s.data.shake - dt);
      const { p, n, e } = s.p, q = p - e, A = p + n;
      s.readout('<span class="k">Element (from p):</span> <b>' + CH.NAME[p] + ' (' + CH.SYM[p] + ')</b><br><span class="k">Mass number A = p + n:</span> ' + A + '<br><span class="k">Charge = p − e:</span> ' + (q > 0 ? '+' : '') + q + '<br><span class="k">Symbol:</span> <b>' + CH.sup(A) + CH.SYM[p] + CH.sup(CH.charge(q).replace('−','-')) + '</b><br><span class="k">Nucleus:</span> ' + (stable(p, n) ? '✅ stable' : '☢ radioactive / unstable')); },
    draw(ctx, s){
      U.lab(ctx); const { p, n, e } = s.p, cx = 330, cy = 270, sh = s.data.shake ? Math.sin(s.t * 80) * 6 * s.data.shake : (stable(p, n) ? 0 : Math.sin(s.t * 40) * 1.5);
      // electron shells 2, 8, 8, 2
      const caps = [2, 8, 8, 2]; let left = e;
      caps.forEach((c, i) => { const r = 70 + i * 52; ctx.strokeStyle = 'rgba(58,111,216,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        const k = Math.min(c, left); left -= k; for (let j = 0; j < k; j++) { const a = j / c * Math.PI * 2 + s.t * (0.8 - i * 0.15); ctx.fillStyle = '#3a6fd8'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 6, 0, 7); ctx.fill(); } });
      // nucleus
      const tot = p + n; let pc = 0; for (let i = 0; i < tot; i++) { const a = i * 2.399, rr = 5.5 * Math.sqrt(i); const isP = pc < p && (pc * tot <= i * p); if (isP) pc++;
        ctx.fillStyle = isP ? '#e2463c' : '#9aa3b5'; ctx.beginPath(); ctx.arc(cx + sh + Math.cos(a) * rr, cy + Math.sin(a) * rr, 6, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.stroke(); }
      if (!stable(p, n)) U.text(ctx, '☢', cx + 40, cy - 40, { size: 26, color: '#e3772c' });
      // card
      const A = p + n, q = p - e; ctx.fillStyle = '#fff'; U.rr(ctx, 640, 120, 250, 250, 18); ctx.fill(); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 3; ctx.stroke();
      U.text(ctx, String(A), 670, 175, { size: 30, color: '#5b6378' }); U.text(ctx, String(p), 670, 330, { size: 30, color: '#5b6378' });
      U.text(ctx, CH.SYM[p], 765, 290, { align: 'center', size: 110, color: '#2b2340' });
      if (q) U.text(ctx, CH.charge(q), 860, 175, { align: 'right', size: 30, color: q > 0 ? '#e2463c' : '#3a6fd8' });
      U.text(ctx, CH.NAME[p] + '-' + A, 765, 360, { align: 'center', size: 16, color: '#5b6378' });
      U.text(ctx, '● proton   ● neutron   ● electron', 40, 500, { size: 13, color: '#5b6378' });
      CH.roundTag(ctx, s, R.length);
    }
  });
})();

/* Electron configuration — Electron Hotel (Aufbau, Hund, Pauli) */
(() => {
  const SH = ['1s','2s','2p','3s','3p','4s','3d','4p'], ORB = [1,1,3,1,3,1,5,3];
  const R = [ { Z:8, el:'oxygen (O)', core:0 }, { Z:15, el:'phosphorus (P)', core:10 }, { Z:19, el:'potassium (K)', core:10 }, { Z:26, el:'iron (Fe)', core:18 } ];
  const CORE = { 10:'[Ne]', 18:'[Ar]' };
  const empty = () => ORB.map(k => Array.from({ length:k }, () => [0, 0]));
  const count = occ => occ.flat().reduce((a, o) => a + o[0] + o[1], 0);
  const cnt = o => o.reduce((a, x) => a + x[0] + x[1], 0);
  const config = occ => occ.map((o, i) => cnt(o) ? SH[i] + CH.sup(cnt(o)) : '').filter(Boolean).join(' ');
  const unpaired = occ => occ.flat().filter(o => o[0] + o[1] === 1).length;
  addGame({
    id:'aufbau', cat:'c-atom', icon:'🏨', title:'Electron Hotel', law:'Electron Configuration: Aufbau, Hund & Pauli',
    chapter:'Chemistry Grade 9–10 · Atomic Structure',
    mission:'', hint:'Three hotel rules: <b>Aufbau</b> — fill the lowest-energy floor first (4s comes before 3d!). <b>Pauli</b> — max 2 guests per room, with opposite spins. <b>Hund</b> — on a floor with several rooms, give everyone their own room (spin ↑) before anyone shares.',
    learned:'Electrons fill orbitals in order of energy: 1s 2s 2p 3s 3p <b>4s 3d</b> 4p (Aufbau). Each orbital holds at most two electrons with opposite spins (Pauli exclusion). Equal-energy orbitals are filled singly with parallel spins first (Hund\'s rule) — that is why oxygen and iron have unpaired electrons and are attracted to magnets.',
    formula:'Order: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p      max electrons per subshell: s 2 · p 6 · d 10 · f 14',
    uses:[['MRI & magnets','Unpaired electrons (Hund\'s rule) make iron, cobalt and gadolinium magnetic — used in motors and MRI contrast agents.'],['Lasers & LEDs','Electrons jumping between orbitals give the exact colours of LEDs, lasers and fireworks.'],['Batteries','Lithium\'s single 2s electron is easy to give away — the reason lithium-ion batteries work.'],['Semiconductors','Silicon\'s 3s² 3p² outer electrons explain why it can be "doped" to make computer chips.']],
    controls:[{id:'sh',label:'Floor (subshell)',options:SH,value:0},{id:'sp',label:'Spin',options:['↑ spin up','↓ spin down'],value:0}],
    buttons:[{id:'put',label:'🛎 Check in electron'},{id:'core',label:'⏩ Fill noble-gas core',sec:true},{id:'out',label:'↶ Undo',sec:true}],
    round(s){ const t = R[s.data.r]; s.data.occ = empty(); s.data.hist = [];
      CH.mission('Check in all <b>' + t.Z + ' electrons</b> of <b>' + t.el + '</b>. Choose a floor and a spin, then press <b>Check in</b>.' + (t.core ? ' You may skip the inner ' + CORE[t.core] + ' core with ⏩.' : ''));
      s.show('core', !!t.core); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){
      const d = s.data, t = R[d.r]; if (s.done || d.wait) return;
      if (id === 'out') { const h = d.hist.pop(); if (h) { if (h === 'core') d.occ = empty(); else d.occ[h[0]][h[1]][h[2]] = 0; } return; }
      if (id === 'core') { if (count(d.occ)) { s.toast('Empty the hotel first (Undo) to fill the core', null); return; }
        let left = t.core; SH.forEach((_, i) => { d.occ[i].forEach(o => { if (left > 0) { o[0] = 1; left--; } }); d.occ[i].forEach(o => { if (left > 0) { o[1] = 1; left--; } }); }); d.hist = ['core']; return; }
      if (id !== 'put') return; s.attempt();
      if (count(d.occ) >= t.Z) { s.toast('Hotel full!', null); return; }
      const i = s.p.sh, up = s.p.sp === 0, occ = d.occ, first = occ.findIndex(o => cnt(o) < o.length * 2);
      if (cnt(occ[i]) === occ[i].length * 2) { s.toast('Pauli: floor ' + SH[i] + ' is full'); s.say('Each orbital (room) holds at most 2 electrons, so ' + SH[i] + ' holds ' + occ[i].length * 2 + '. Go to the next floor up in energy.'); return; }
      if (i !== first) { s.toast('Aufbau: fill ' + SH[first] + ' first'); s.say('Electrons always take the <b>lowest-energy</b> free room. ' + SH[first] + ' is lower than ' + SH[i] + (SH[i] === '3d' && SH[first] === '4s' ? ' — yes, 4s fills before 3d!' : '') + '.'); return; }
      const emptyRoom = occ[i].findIndex(o => !o[0]);
      if (emptyRoom >= 0) { if (!up) { s.toast("Hund's rule: spin ↑ into an empty room"); s.say('While there is an empty room on this floor, the electron takes it alone with spin ↑ (parallel spins). Pair up only when every room has one electron.'); return; }
        occ[i][emptyRoom][0] = 1; d.hist.push([i, emptyRoom, 0]); }
      else { const half = occ[i].findIndex(o => !o[1]); if (up) { s.toast('Pauli: opposite spin needed'); s.say('Two electrons sharing a room (orbital) must have <b>opposite spins</b> — choose ↓.'); return; }
        occ[i][half][1] = 1; d.hist.push([i, half, 1]); }
      Music.sfx('click');
      if (count(occ) === t.Z) CH.next(s, this, R.length, t.el.split(' ')[0] + ': ' + (t.core ? CORE[t.core] + ' …' : config(occ)) + ' ✔');
    },
    update(s, dt){ CH.tick(s, dt, this); const d = s.data, t = R[d.r];
      s.readout('<span class="k">Electrons placed:</span> <b>' + count(d.occ) + ' / ' + t.Z + '</b><br><span class="k">Configuration:</span> ' + (config(d.occ) || '—') + '<br><span class="k">Unpaired electrons:</span> ' + unpaired(d.occ) + (unpaired(d.occ) ? ' (attracted to a magnet)' : '')); },
    draw(ctx, s){
      U.lab(ctx); const d = s.data, tA = ANIM_NOW(); U.text(ctx, '⬆ energy', 22, 40, { size: 14, color: '#5b6378' });
      ctx.strokeStyle = 'rgba(91,99,120,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(44, 488); ctx.lineTo(44, 62); ctx.stroke();
      for (let k = 0; k < 6; k++) { const u = (k / 6 + tA * 0.12) % 1; ctx.fillStyle = 'rgba(58,111,216,' + (0.25 + 0.5 * Math.sin(u * Math.PI)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(44, 488 - u * 426, 4, 0, 7); ctx.fill(); }
      const Y = [470, 405, 360, 300, 255, 200, 165, 110];
      SH.forEach((n, i) => { const k = ORB[i], x0 = 150 + (n[1] === 's' ? 0 : n[1] === 'p' ? 0 : 0), y = Y[i];
        ctx.fillStyle = i === s.p.sh ? 'rgba(58,111,216,.12)' : 'rgba(0,0,0,.04)'; U.rr(ctx, 70, y - 30, 820, 50, 10); ctx.fill();
        U.text(ctx, n, 100, y + 2, { size: 22, color: i === s.p.sh ? '#3a6fd8' : '#2b2340' });
        for (let j = 0; j < k; j++) { const x = x0 + j * 70; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x, y - 24, 58, 40, 6); ctx.fill(); ctx.stroke();
          const o = d.occ[i][j], bob = 2.5 * Math.sin(tA * 2.6 + i * 1.7 + j * 0.9); if (o[0]) U.text(ctx, '↑', x + 18, y + 8 - bob, { size: 28, color: '#e2463c', align: 'center' }); if (o[1]) U.text(ctx, '↓', x + 40, y + 8 + bob, { size: 28, color: '#3a6fd8', align: 'center' }); } });
      U.text(ctx, 'Note: 4s sits BELOW 3d in energy', 560, 190, { size: 14, color: '#e3772c' });
      CH.roundTag(ctx, s, R.length);
    }
  });
})();

/* Periodic trends — Element Top Trumps */
(() => {
  // covalent radius (pm, Cordero 2008) · Pauling electronegativity (0 = noble gas, forms almost no bonds) · 1st ionization energy (kJ/mol)
  const E = { H:[1,1,31,2.20,1312],He:[18,1,28,0,2372],Li:[1,2,128,0.98,520],N:[15,2,71,3.04,1402],F:[17,2,57,3.98,1681],Na:[1,3,166,0.93,496],Mg:[2,3,141,1.31,738],S:[16,3,105,2.58,1000],Cl:[17,3,102,3.16,1251],K:[1,4,203,0.82,419],Ca:[2,4,176,1.00,590],I:[17,5,139,2.66,1008],Cs:[1,6,244,0.79,376] };
  const B = [['Cs','F'],['F','Na'],['K','S'],['Cl','Mg'],['N','Li'],['I','F'],['He','Ca'],['Mg','Cs'],['Li','Cs']];
  const ST = ['Atomic radius','Electronegativity','1st ionization energy'], UN = [' pm','',' kJ/mol'];
  const val = (el, k) => E[el][2 + k];
  addGame({
    id:'trends', cat:'c-atom', icon:'🃏', title:'Element Top Trumps', law:'Periodic Trends',
    chapter:'Chemistry Grade 9–10 · The Periodic Table',
    mission:'Win <b>5 battles</b>. You can see your card\'s stats, but the rival card only shows <b>where it sits</b> on the periodic table. Pick the stat your element should win using the trends.',
    hint:'Across a period (→): more protons pull electrons closer — radius ↓, electronegativity ↑, ionization energy ↑. Down a group (↓): more shells — radius ↑, electronegativity ↓, ionization energy ↓.',
    learned:'<b>Periodic trends</b> come from two things: nuclear charge (pulls electrons in) and the number of shells (pushes them out, shields them). Fluorine is the most electronegative element; caesium is huge and gives away its electron easily; helium holds its electrons tightest of all.',
    formula:'→ across a period: radius ↓ · electronegativity ↑ · ionization energy ↑      ↓ down a group: radius ↑ · electronegativity ↓ · ionization energy ↓',
    uses:[['Battery design','Engineers pick lithium and sodium (low ionization energy) for anodes because they give up electrons easily.'],['Drug design','Electronegativity predicts which bonds are polar — it decides whether a medicine dissolves in blood or fat.'],['Semiconductors','Atom size and electronegativity decide which dopants (B, P, As) fit in a silicon crystal.'],['Corrosion engineering','Metals with low ionization energy (Na, K, Mg) corrode fastest — used as "sacrificial" anodes on ships.']],
    controls:[{id:'st',label:'Stat to play',options:ST,value:0}],
    buttons:[{id:'go',label:'⚔️ Play this stat'}],
    init(s){ s.data = { i:0, wins:0, reveal:0, last:null }; CH.mission(this.mission); },
    action(s, id){ const d = s.data; if (id !== 'go' || s.done || d.reveal > 0) return; s.attempt();
      const [me, op] = B[d.i % B.length], k = s.p.st, a = val(me, k), b = val(op, k);
      d.last = { me, op, k, win: a > b }; d.reveal = 2.2;
      if (a > b) { d.wins++; s.toast(me + ' wins on ' + ST[k].toLowerCase() + '! (' + d.wins + '/5)', true); s.say(me + ' ' + a + UN[k] + ' beats ' + op + ' ' + b + UN[k] + '. ' + this.why(me, op, k)); if (d.wins >= 5) s.win(); }
      else { s.toast(op + ' wins this battle'); s.say(me + ' ' + (a || '—') + UN[k] + ' loses to ' + op + ' ' + b + UN[k] + '. ' + this.why(op, me, k)); } },
    why(w, l, k){ const [gw, pw] = E[w], [gl, pl] = E[l];
      const dir = [pw > pl ? 'it is further DOWN (more shells)' : gw < gl ? 'it is further LEFT (weaker pull on electrons)' : 'position',
        gw > gl ? 'it is further RIGHT (more protons, same shells)' : pw < pl ? 'it is further UP (electrons closer to the nucleus)' : 'position',
        gw > gl ? 'it is further RIGHT (electrons held more tightly)' : pw < pl ? 'it is further UP (outer electron closer to the nucleus)' : 'position'][k];
      return 'Trend: ' + w + ' wins because ' + dir + '.' + (k === 1 && (w === 'He' || l === 'He') ? ' (Noble gases barely bond, so they score 0 for electronegativity.)' : ''); },
    update(s, dt){ const d = s.data; if (d.reveal > 0) { d.reveal -= dt; if (d.reveal <= 0) { d.reveal = 0; d.i++; } }
      const [me, op] = B[d.i % B.length]; s.readout('<span class="k">Battles won:</span> <b>' + d.wins + ' / 5</b><br><span class="k">Your card:</span> ' + me + ' (group ' + E[me][0] + ', period ' + E[me][1] + ')<br><span class="k">Rival:</span> ' + op + ' (group ' + E[op][0] + ', period ' + E[op][1] + ')'); },
    card(ctx, x, el, show, hl){ ctx.fillStyle = '#fff'; U.rr(ctx, x, 70, 230, 300, 18); ctx.fill(); ctx.strokeStyle = hl || '#7b6aa8'; ctx.lineWidth = 4; ctx.stroke();
      U.text(ctx, el, x + 115, 165, { align:'center', size:70, color:'#2b2340' }); U.text(ctx, 'Group ' + E[el][0] + ' · Period ' + E[el][1], x + 115, 200, { align:'center', size:14, color:'#5b6378' });
      ST.forEach((n, k) => { U.text(ctx, n, x + 18, 245 + k * 40, { size:14, color:'#5b6378' }); U.text(ctx, show ? (val(el, k) || '0 (noble gas)') + (val(el, k) ? UN[k] : '') : '?', x + 212, 245 + k * 40, { align:'right', size:16, color:'#2b2340' }); }); },
    draw(ctx, s){ U.lab(ctx); const d = s.data, [me, op] = d.reveal ? [d.last.me, d.last.op] : B[d.i % B.length];
      const hl = d.reveal ? (d.last.win ? '#2f8f6b' : '#c0392b') : null;
      this.card(ctx, 60, me, true, hl); this.card(ctx, 330, op, !!d.reveal, null); U.text(ctx, 'VS', 315, 230, { align:'center', size:22, color:'#e3772c' });
      // mini periodic table
      const ox = 600, oy = 90, c = 18; for (let p = 1; p <= 6; p++) for (let g = 1; g <= 18; g++) { if (p === 1 && g > 1 && g < 18) continue; if (p <= 3 && g > 2 && g < 13) continue; ctx.fillStyle = 'rgba(123,106,168,.18)'; ctx.fillRect(ox + (g - 1) * c, oy + (p - 1) * c, c - 2, c - 2); }
      [[me,'#3a6fd8'],[op,'#e3772c']].forEach(([el, col]) => { ctx.fillStyle = col; ctx.fillRect(ox + (E[el][0] - 1) * c, oy + (E[el][1] - 1) * c, c - 2, c - 2); });
      U.text(ctx, 'you', ox, oy + 135, { size:13, color:'#3a6fd8' }); U.text(ctx, 'rival', ox + 40, oy + 135, { size:13, color:'#e3772c' });
      U.arrow(ctx, ox, oy + 170, ox + 300, oy + 170, '#2f8f6b', 3); U.text(ctx, 'EN ↑  IE ↑  radius ↓', ox + 150, oy + 195, { align:'center', size:13, color:'#2f8f6b' });
      U.arrow(ctx, ox + 330, oy, ox + 330, oy + 110, '#c0392b', 3); U.text(ctx, 'radius ↑', ox + 340, oy + 60, { size:13, color:'#c0392b' });
      const tA = ANIM_NOW(); for (let k = 0; k < 4; k++) { const u = (k / 4 + tA * 0.18) % 1; ctx.fillStyle = '#2f8f6b'; ctx.beginPath(); ctx.arc(ox + 8 + u * 276, oy + 170, 4.5, 0, 7); ctx.fill();
        const v = (k / 4 + tA * 0.25) % 1; ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(ox + 330, oy + 6 + v * 92, 2.5 + v * 4, 0, 7); ctx.fill(); }
      U.text(ctx, 'Wins: ' + d.wins + ' / 5', 60, 420, { size:22, color:'#2b2340' }); }
  });
})();

/* ================= CHAPTER 2 · Chemical bonding & nomenclature ================= */

/* Ionic bonding — Charge Snap (criss-cross) */
(() => {
  const R = [ ['Na','+1','Cl','−1','sodium chloride','table salt'], ['Mg','+2','Cl','−1','magnesium chloride','de-icing roads'], ['Al','+3','O','−2','aluminium oxide','sandpaper & sapphire'],
              ['Ca','+2','PO4','−3','calcium phosphate','bones & teeth'], ['NH4','+1','SO4','−2','ammonium sulfate','farm fertiliser'], ['Fe','+3','OH','−1','iron(III) hydroxide','rust'] ];
  const POLY = { PO4:'PO₄', NH4:'NH₄', SO4:'SO₄', OH:'OH' };
  const ion = (x, q) => (POLY[x] || x) + CH.sup((Math.abs(+q.replace('−','-')) === 1 ? '' : Math.abs(+q.replace('−','-'))) + (q[0] === '+' ? '+' : '-'));
  const part = (x, n) => n === 1 ? (POLY[x] || x) : (POLY[x] ? '(' + POLY[x] + ')' : x) + CH.sub(n);
  const qn = q => +q.replace('−', '-');
  addGame({
    id:'ionic', cat:'c-bond', icon:'🧩', title:'Charge Snap', law:'Ionic Bonding: the Criss-Cross Method',
    chapter:'Chemistry Grade 9–10 · Chemical Bonding & Nomenclature',
    mission:'', hint:'Total positive charge must cancel total negative charge. Criss-cross: the size of each ion\'s charge becomes the other ion\'s subscript — then reduce to the simplest ratio.',
    learned:'In an <b>ionic compound</b> metal cations and non-metal anions attract until the total charge is <b>zero</b>. The criss-cross trick swaps charge numbers into subscripts (Al³⁺ + O²⁻ → Al₂O₃). Polyatomic ions like PO₄³⁻ stay together in brackets. Name: cation first, then the anion (-ide, -ate).',
    formula:'(number of cations × cation charge) + (number of anions × anion charge) = 0      Al³⁺ O²⁻ → Al₂O₃',
    uses:[['Food & medicine','Oral rehydration salts and IV drips are exact mixes of Na⁺, K⁺ and Cl⁻ ions.'],['Agriculture','Fertiliser factories make ammonium sulfate and calcium phosphate by matching ion charges.'],['Construction','Cement and plaster are calcium compounds; their formulas set how much water they need to harden.'],['Water treatment','Plants add Al³⁺ or Fe³⁺ salts to clump dirt so it settles out of drinking water.']],
    controls:[{id:'c',label:'Cations',min:1,max:4,step:1,value:1},{id:'a',label:'Anions',min:1,max:4,step:1,value:1}],
    buttons:[{id:'go',label:'🧲 Snap together'}],
    round(s){ const t = R[s.data.r]; CH.mission('Snap <b>' + ion(t[0], t[1]) + '</b> and <b>' + ion(t[2], t[3]) + '</b> into a neutral compound — <b>' + t[4] + '</b> (' + t[5] + '). Use the fewest ions possible.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const t = R[s.data.r], { c, a } = s.p, tot = c * qn(t[1]) + a * qn(t[3]);
      if (tot !== 0) { s.toast('Charge is ' + (tot > 0 ? '+' : '') + tot + ', not zero'); s.say(c + ' × (' + t[1] + ') + ' + a + ' × (' + t[3] + ') = <b>' + tot + '</b>. ' + (tot > 0 ? 'Too positive — add anions.' : 'Too negative — add cations.')); return; }
      if (CH.gcd(c, a) > 1) { s.toast('Neutral — but not the simplest ratio'); s.say(c + ' : ' + a + ' can be divided by ' + CH.gcd(c, a) + '. Ionic formulas always use the lowest whole-number ratio.'); return; }
      CH.next(s, this, R.length, part(t[0], c) + part(t[2], a) + ' = ' + t[4] + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const t = R[s.data.r], { c, a } = s.p, pos = c * qn(t[1]), neg = a * qn(t[3]);
      s.readout('<span class="k">Positive charge:</span> ' + c + ' × ' + t[1] + ' = <b>+' + pos + '</b><br><span class="k">Negative charge:</span> ' + a + ' × ' + t[3] + ' = <b>' + neg + '</b><br><span class="k">Total:</span> <b>' + (pos + neg) + '</b> ' + '' + '<br><span class="k">Formula:</span> <b>' + part(t[0], c) + part(t[2], a) + '</b>'); },
    draw(ctx, s){ U.lab(ctx); const t = R[s.data.r], { c, a } = s.p, qc = qn(t[1]), qa = -qn(t[3]), pull = 9 * (0.5 - 0.5 * Math.cos(ANIM_NOW() * 1.8));
      for (let i = 0; i < c; i++) { const x = 90 + pull, y = 70 + i * 105; ctx.fillStyle = '#ffd5cf'; U.rr(ctx, x, y, 170, 80, 14); ctx.fill(); ctx.strokeStyle = '#e2463c'; ctx.lineWidth = 3; ctx.stroke();
        for (let k = 0; k < qc; k++) { ctx.fillStyle = '#e2463c'; ctx.beginPath(); ctx.arc(x + 170, y + 18 + k * 22, 9, -Math.PI / 2, Math.PI / 2); ctx.fill(); }
        U.text(ctx, ion(t[0], t[1]), x + 80, y + 50, { align:'center', size:26, color:'#2b2340' }); }
      for (let i = 0; i < a; i++) { const x = 520 - pull, y = 70 + i * 105; ctx.fillStyle = '#d4e3ff'; U.rr(ctx, x, y, 170, 80, 14); ctx.fill(); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 3; ctx.stroke();
        for (let k = 0; k < qa; k++) { ctx.fillStyle = '#f4efe6'; ctx.beginPath(); ctx.arc(x, y + 18 + k * 22, 9, -Math.PI / 2, Math.PI / 2, true); ctx.fill(); }
        U.text(ctx, ion(t[2], t[3]), x + 90, y + 50, { align:'center', size:26, color:'#2b2340' }); }
      const tot = c * qc - a * qa, mx = 820, my = 270; ctx.fillStyle = '#fff'; U.rr(ctx, mx - 70, 90, 140, 360, 16); ctx.fill();
      U.text(ctx, 'net charge', mx, 120, { align:'center', size:14, color:'#5b6378' }); ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(mx - 8, 140, 16, 290);
      const yy = my - U.clamp(tot, -8, 8) * 17; ctx.fillStyle = tot === 0 ? '#2f8f6b' : tot > 0 ? '#e2463c' : '#3a6fd8'; ctx.beginPath(); ctx.arc(mx, yy, 16, 0, 7); ctx.fill();
      U.text(ctx, (tot > 0 ? '+' : '') + tot, mx, yy + 6, { align:'center', size:16, color:'#fff' }); U.text(ctx, '0 —', mx - 40, my + 5, { size:13, color:'#2f8f6b' });
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* Covalent bonding & Lewis structures — Octet Bond Cards */
(() => {
  const VAL = { H:1, C:4, N:5, O:6, Cl:7 };
  const R = [ { n:'Cl₂', a:['Cl','Cl'], use:'disinfecting swimming pools' }, { n:'O₂', a:['O','O'], use:'the oxygen you breathe' }, { n:'N₂', a:['N','N'], use:'78% of air — very hard to break' },
              { n:'HCN', a:['H','C','N'], use:'used to make nylon and acrylic' }, { n:'CO₂', a:['O','C','O'], use:'fizzy drinks and fire extinguishers' } ];
  const ORD = ['single —','double =','triple ≡'];
  function analyse(m, orders){
    const nA = m.a.length, bsum = Array(nA).fill(0); orders.forEach((o, i) => { bsum[i] += o; bsum[i + 1] += o; });
    const V = m.a.reduce((x, e) => x + VAL[e], 0), left = V - 2 * orders.reduce((x, y) => x + y, 0);
    const need = m.a.map((e, i) => (e === 'H' ? 2 : 8) - 2 * bsum[i]), totalNeed = need.reduce((x, y) => x + y, 0);
    const fc = m.a.map((e, i) => VAL[e] - need[i] - bsum[i]);
    return { V, left, need, totalNeed, bsum, fc };
  }
  addGame({
    id:'lewis', cat:'c-bond', icon:'🃏', title:'Octet Bond Cards', law:'Covalent Bonding & Lewis Structures',
    chapter:'Chemistry Grade 9–10 · Chemical Bonding',
    mission:'', hint:'Count all valence electrons first. Each bond card uses 2 electrons. Every atom must end with 8 electrons around it (H needs only 2). If you run out of electrons, share more with a double or triple bond.',
    learned:'Non-metal atoms <b>share</b> electron pairs (covalent bonds) to reach a full outer shell — the <b>octet rule</b> (duet for hydrogen). When there are not enough electrons for everyone, atoms share 2 or 3 pairs: double and triple bonds. N₂\'s triple bond is so strong that nitrogen gas hardly reacts.',
    formula:'Total valence electrons = Σ group electrons      electrons around each atom = 2 × (bonds) + lone-pair electrons = 8 (H: 2)      formal charge = valence − lone electrons − bonds',
    uses:[['Fertiliser industry','Breaking N₂\'s triple bond needs 450 °C and 200 atm in the Haber process — 1–2% of the world\'s energy.'],['Pharmaceuticals','Drug chemists draw Lewis structures to see which atoms will react inside the body.'],['Plastics','Polyethylene is made by opening the C=C double bonds of ethene and chaining them.'],['Climate science','CO₂\'s two C=O double bonds vibrate and absorb infrared — the greenhouse effect.']],
    controls:[{id:'b1',label:'Bond 1',options:ORD,value:0},{id:'b2',label:'Bond 2',options:ORD,value:0}],
    buttons:[{id:'go',label:'🃏 Lay bond cards'}],
    round(s){ const m = R[s.data.r]; s.show('b2', m.a.length > 2); s.setVal('b1', 0); s.setVal('b2', 0);
      CH.mission('Draw the Lewis structure of <b>' + m.n + '</b> (' + m.use + '). Choose a bond card for each link so that <b>every atom gets a full shell</b> using exactly the valence electrons available.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    orders(s){ const m = R[s.data.r]; return m.a.length > 2 ? [s.p.b1 + 1, s.p.b2 + 1] : [s.p.b1 + 1]; },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const m = R[s.data.r], A = analyse(m, this.orders(s));
      const over = A.need.findIndex(x => x < 0);
      if (over >= 0) { s.toast(m.a[over] + ' has more than a full shell'); s.say(m.a[over] + ' would have ' + (2 * A.bsum[over]) + ' bonding electrons — more than ' + (m.a[over] === 'H' ? 2 : 8) + '. Use fewer bonds on it.'); return; }
      if (A.totalNeed > A.left) { s.toast('Not enough electrons for full octets'); s.say('Valence electrons: ' + A.V + '. After bonds, ' + A.left + ' are left, but the atoms still need ' + A.totalNeed + ' to fill their shells. Share more: try a double or triple bond.'); return; }
      if (A.totalNeed < A.left) { s.toast('Electrons left over'); s.say(A.left - A.totalNeed + ' electrons have nowhere to go — some atom would pass 8. Use fewer multiple bonds.'); return; }
      if (A.fc.some(x => x)) { s.toast('Octets OK — but charges are unbalanced', null); s.say('Every atom has 8, but the formal charges are ' + A.fc.map((f, i) => m.a[i] + (f > 0 ? '+' : '') + f).join(', ') + '. The best Lewis structure has formal charges of 0 — share electrons more evenly.'); return; }
      CH.next(s, this, R.length, m.n + ' — every atom has a full shell ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const m = R[s.data.r], A = analyse(m, this.orders(s));
      s.readout('<span class="k">Valence electrons:</span> ' + m.a.map(e => e + ' ' + VAL[e]).join(' + ') + ' = <b>' + A.V + '</b><br><span class="k">Used in bonds:</span> ' + (A.V - A.left) + ' · <span class="k">left for lone pairs:</span> ' + A.left + '<br><span class="k">Still needed for full shells:</span> <b>' + Math.max(0, A.totalNeed) + '</b> ' + (A.totalNeed === A.left ? '✅' : '❌')); },
    draw(ctx, s){ U.lab(ctx); const m = R[s.data.r], o = this.orders(s), A = analyse(m, o), n = m.a.length, gap = 220, x0 = W / 2 - gap * (n - 1) / 2, y = 250;
      // lone pairs: shared out as the electrons available allow
      let left = Math.max(0, A.left); const lp = A.need.map(x => { const k = Math.max(0, Math.min(x, left)); left -= k; return k / 2; });
      const tA = ANIM_NOW();
      o.forEach((k, i) => { for (let j = 0; j < k; j++) { const off = (j - (k - 1) / 2) * 12, xa = x0 + i * gap + 44, xb = x0 + (i + 1) * gap - 44, xm = (xa + xb) / 2, sw = Math.sin(tA * 1.7 + i * 1.3 + j * 2.1) * ((xb - xa) / 2 - 12);
        ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xa, y + off); ctx.lineTo(xb, y + off); ctx.stroke();
        ctx.fillStyle = '#3a6fd8'; [xm - 14 + sw, xm + 14 - sw].forEach(ex => { ctx.beginPath(); ctx.arc(U.clamp(ex, xa + 6, xb - 6), y + off, 3.5, 0, 7); ctx.fill(); }); } });
      m.a.forEach((e, i) => { const x = x0 + i * gap; CH.atom(ctx, x, y, 40, e, CH.COL[e] || '#ddd', e === 'C' ? '#fff' : '#2b2340');
        const spots = [[0,-62],[0,62],[i === 0 ? -62 : 62, 0],[i === 0 ? 62 : -62, 0]].filter(([dx]) => !(n > 1 && ((i > 0 && dx < 0) || (i < n - 1 && dx > 0))));
        for (let k = 0; k < lp[i] && k < spots.length; k++) { const [dx, dy] = spots[k], jg = 2 * Math.sin(tA * 2.2 + i * 2 + k * 1.4); ctx.fillStyle = '#3a6fd8'; [-7, 7].forEach(t => { ctx.beginPath(); ctx.arc(x + dx + (dy ? t : jg * Math.sign(dx)), y + dy + (dx ? t : jg * Math.sign(dy)), 5, 0, 7); ctx.fill(); }); }
        const tot = 2 * A.bsum[i] + 2 * lp[i], full = tot === (e === 'H' ? 2 : 8);
        U.text(ctx, tot + ' e⁻ ' + (full ? '✅' : ''), x, y + 110, { align:'center', size:16, color: full ? '#2f8f6b' : '#c0392b' }); });
      U.text(ctx, 'Each line = 1 shared pair (2 electrons) · blue dots = lone pairs', W / 2, 470, { align:'center', size:14, color:'#5b6378' });
      CH.roundTag(ctx, s, R.length); }
  });
})();

/* VSEPR — Repulsion Builder */
(() => {
  const SHAPES = ['linear','bent','trigonal planar','trigonal pyramidal','tetrahedral','trigonal bipyramidal','see-saw','T-shaped','octahedral','square pyramidal','square planar'];
  const TABLE = { '2,0':['linear',180], '3,0':['trigonal planar',120], '2,1':['bent','<120'], '4,0':['tetrahedral',109.5], '3,1':['trigonal pyramidal',107], '2,2':['bent',104.5],
    '5,0':['trigonal bipyramidal','90 & 120'], '4,1':['see-saw','<90 & <120'], '3,2':['T-shaped','<90'], '2,3':['linear',180], '6,0':['octahedral',90], '5,1':['square pyramidal','<90'], '4,2':['square planar',90] };
  const R = [ { f:'CO₂', bp:2, lp:0, c:'C', o:'O', note:'double bonds count as ONE electron domain' }, { f:'BF₃', bp:3, lp:0, c:'B', o:'F' }, { f:'CH₄', bp:4, lp:0, c:'C', o:'H' },
              { f:'NH₃', bp:3, lp:1, c:'N', o:'H' }, { f:'H₂O', bp:2, lp:2, c:'O', o:'H' }, { f:'SF₆', bp:6, lp:0, c:'S', o:'F' } ];
  const s3 = 1 / Math.sqrt(3);
  const DIRS = { 1:[[1,0,0]], 2:[[1,0,0],[-1,0,0]], 3:[[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]], 4:[[s3,s3,s3],[s3,-s3,-s3],[-s3,s3,-s3],[-s3,-s3,s3]],
    5:[[0,1,0],[0,-1,0],[1,0,0],[-0.5,0,0.866],[-0.5,0,-0.866]], 6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]] };
  // which positions lone pairs take (index into DIRS[n])
  const LP = { 3:[0], 4:[0,1], 5:[2,3,4], 6:[4,5] };
  addGame({
    id:'vsepr', cat:'c-bond', icon:'🎈', title:'Repulsion Builder', law:'VSEPR Theory (Molecular Geometry)',
    chapter:'Chemistry Grade 10–11 · Chemical Bonding',
    mission:'', hint:'Count electron domains around the central atom: each bonded atom = 1 domain (single, double or triple), each lone pair = 1 domain. Domains push as far apart as possible. Lone pairs are invisible in the shape but they squeeze the bonds closer.',
    learned:'<b>VSEPR</b> (Valence Shell Electron Pair Repulsion): electron domains around a central atom spread out to minimise repulsion. 2 → linear (180°), 3 → trigonal planar (120°), 4 → tetrahedral (109.5°), 5 → trigonal bipyramidal, 6 → octahedral. Lone pairs repel more strongly, so NH₃ (107°) and H₂O (104.5°) are squeezed — and water is <b>bent</b>, which makes it polar.',
    formula:'domains = bonded atoms + lone pairs on the central atom      2 linear 180° · 3 trigonal planar 120° · 4 tetrahedral 109.5° · 5 trigonal bipyramidal 90°/120° · 6 octahedral 90°',
    uses:[['Drug design','Medicines work like a key in a lock — the 3D shape VSEPR predicts decides whether a drug fits its target protein.'],['Water & life','Water\'s bent shape makes it polar, so it dissolves salts and sugars — and ice floats.'],['Semiconductors','Silicon\'s tetrahedral bonding sets the crystal structure of every computer chip.'],['Materials & refrigerants','SF₆\'s symmetric octahedral shape makes it a superb insulating gas in high-voltage switchgear.']],
    controls:[{id:'bp',label:'Bonded atoms (domains)',min:1,max:6,step:1,value:1},{id:'lp',label:'Lone pairs on centre',min:0,max:3,step:1,value:0},{id:'sh',label:'Molecular shape',options:SHAPES,value:0}],
    buttons:[{id:'go',label:'🎈 Build shape'}],
    round(s){ const m = R[s.data.r]; CH.mission('Build the 3D shape of <b>' + m.f + '</b>. Set the electron domains on the central <b>' + m.c + '</b> atom, then name the shape.'); s.say(this.hint); },
    init(s){ s.data = { r:0, wait:0 }; this.round(s); },
    action(s, id){ if (id !== 'go' || s.done || s.data.wait) return; s.attempt(); const m = R[s.data.r], { bp, lp, sh } = s.p;
      if (bp !== m.bp) { s.toast('Count the bonded atoms again'); s.say(m.f + ' has <b>' + m.bp + '</b> atoms bonded to ' + m.c + '.' + (m.note ? ' Remember: ' + m.note + '.' : '')); return; }
      if (lp !== m.lp) { s.toast('Lone pairs are wrong'); s.say(m.c + ' has ' + ({C:4,B:3,N:5,O:6,S:6}[m.c]) + ' valence electrons. Electrons not used in bonds sit as lone pairs: here that gives <b>' + m.lp + '</b>.' + (m.c === 'B' ? ' Boron is happy with only 6 electrons.' : '')); return; }
      const want = TABLE[bp + ',' + lp][0]; if (SHAPES[sh] !== want) { s.toast('Domains right — wrong shape name'); s.say(bp + ' bonds + ' + lp + ' lone pair' + (lp === 1 ? '' : 's') + ' = ' + (bp + lp) + ' domains. The atoms (not the lone pairs) form a <b>' + want + '</b> shape.'); return; }
      CH.next(s, this, R.length, m.f + ' is ' + want + ' ✔'); },
    update(s, dt){ CH.tick(s, dt, this); const { bp, lp } = s.p, t = TABLE[bp + ',' + lp];
      s.readout('<span class="k">Electron domains:</span> ' + bp + ' + ' + lp + ' = <b>' + (bp + lp) + '</b><br><span class="k">Molecular shape:</span> <b>' + (t ? t[0] : bp + lp > 6 ? 'too many domains' : '—') + '</b><br><span class="k">Bond angle:</span> ' + (t ? t[1] + '°' : '—')); },
    draw(ctx, s){ U.space(ctx, s.t); const m = R[s.data.r], { bp, lp } = s.p, n = bp + lp; if (n > 6 || !DIRS[n]) { U.text(ctx, 'More than 6 domains — not in this game', W / 2, H / 2, { align:'center', size:20, color:'#fff' }); return; }
      const dirs = DIRS[n], lpIdx = lp ? (LP[n] || []).slice(0, lp) : [], cx = 420, cy = 270, Rr = 150, a = s.t * 0.6, tl = 0.35;
      const pts = dirs.map((d, i) => { let [x, y, z] = d; const X = x * Math.cos(a) + z * Math.sin(a), Z = -x * Math.sin(a) + z * Math.cos(a); const Y = y * Math.cos(tl) - Z * Math.sin(tl), Z2 = y * Math.sin(tl) + Z * Math.cos(tl); return { x: cx + X * Rr, y: cy - Y * Rr, z: Z2, lp: lpIdx.includes(i) }; });
      const ordered = pts.slice().sort((p, q) => p.z - q.z); let drewC = false;
      const centre = () => { CH.atom(ctx, cx, cy, 34, m.c, CH.COL[m.c] || '#ddd', m.c === 'C' ? '#fff' : '#2b2340'); drewC = true; };
      ordered.forEach(p => { if (!drewC && p.z > 0) centre();
        if (p.lp) { ctx.fillStyle = 'rgba(255,209,102,.45)'; ctx.beginPath(); ctx.ellipse((cx + p.x) / 2 + (p.x - cx) * 0.15, (cy + p.y) / 2 + (p.y - cy) * 0.15, 46, 26, Math.atan2(p.y - cy, p.x - cx), 0, 7); ctx.fill(); U.text(ctx, '••', (cx + p.x) / 2 + (p.x - cx) * 0.15, (cy + p.y) / 2 + (p.y - cy) * 0.15 + 6, { align:'center', size:18, color:'#7a5a00' }); }
        else { ctx.strokeStyle = '#ccd'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke(); CH.atom(ctx, p.x, p.y, 22 + p.z * 4, m.o, CH.COL[m.o] || '#eee'); } });
      if (!drewC) centre();
      const t = TABLE[bp + ',' + lp]; U.text(ctx, t ? t[0] : '', 760, 120, { align:'center', size:22, color:'#ffd166' }); U.text(ctx, t ? 'angle ' + t[1] + '°' : '', 760, 150, { align:'center', size:16, color:'#cfe' });
      U.text(ctx, 'yellow clouds = lone pairs', 760, 470, { align:'center', size:13, color:'#ccd' }); CH.roundTag(ctx, s, R.length); }
  });
})();
