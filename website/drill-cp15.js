// Exam Drill chapter: Group 15 Elements (AP Inter 2nd year chemistry / JEE Main). Original problems, textbook facts.
(function () {
  const hx = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 1000003; return h + 1; };
  const F = h => ({ h, k: 'c' + h, x: hx(h) });
  const sx = (k, rest, ch) => (k === 1 ? 'x' : k + 'x') + ' + (' + DR.n(rest) + ') = ' + DR.n(ch);

  // oxidation states: formula, element, atoms of it, sum of the other atoms, charge
  const OX = [['N₂O', 'N', 2, -2, 0], ['NO', 'N', 1, -2, 0], ['N₂O₃', 'N', 2, -6, 0], ['NO₂', 'N', 1, -4, 0], ['N₂O₄', 'N', 2, -8, 0], ['N₂O₅', 'N', 2, -10, 0],
    ['HNO₃', 'N', 1, -5, 0], ['HNO₂', 'N', 1, -3, 0], ['NH₃', 'N', 1, 3, 0], ['N₂H₄', 'N', 2, 4, 0], ['NH₂OH', 'N', 1, 1, 0], ['NH₄⁺', 'N', 1, 4, 1],
    ['NO₃⁻', 'N', 1, -6, -1], ['NO₂⁻', 'N', 1, -4, -1], ['H₃PO₂', 'P', 1, -1, 0], ['H₃PO₃', 'P', 1, -3, 0], ['H₃PO₄', 'P', 1, -5, 0], ['H₄P₂O₇', 'P', 2, -10, 0],
    ['PH₃', 'P', 1, 3, 0], ['P₄O₆', 'P', 4, -12, 0], ['P₄O₁₀', 'P', 4, -20, 0], ['PCl₅', 'P', 1, -5, 0]];

  // hydride orders
  const A = 'NH₃ > PH₃ > AsH₃ > SbH₃', R = 'SbH₃ > AsH₃ > PH₃ > NH₃', B = 'SbH₃ > NH₃ > AsH₃ > PH₃';
  const HYD = [[A, [[R, 0], [B, 1], ['NH₃ > AsH₃ > PH₃ > SbH₃', 2]]], [A, [[R, 0], [B, 1], ['NH₃ > AsH₃ > PH₃ > SbH₃', 2]]], [A, [[R, 0], [B, 1], ['NH₃ > AsH₃ > PH₃ > SbH₃', 2]]],
    [R, [[A, 0], [B, 1], ['SbH₃ > PH₃ > AsH₃ > NH₃', 2]]], [B, [[R, 3], [A, 5], ['NH₃ > SbH₃ > AsH₃ > PH₃', 4]]]];

  // phosphorus oxoacids: formula, P–OH, P–H, P=O, P–O–P, structure
  const PA = [['H₃PO₂', 1, 2, 1, 0, 'H₂P(=O)OH'], ['H₃PO₃', 2, 1, 1, 0, 'HP(=O)(OH)₂'], ['H₃PO₄', 3, 0, 1, 0, 'P(=O)(OH)₃'],
    ['H₄P₂O₇', 4, 0, 2, 1, '(HO)₂P(=O)–O–P(=O)(OH)₂'], ['H₄P₂O₆', 4, 0, 2, 0, '(HO)₂P(=O)–P(=O)(OH)₂'], ['H₄P₂O₅', 2, 2, 2, 1, 'H(HO)P(=O)–O–P(=O)(OH)H']];
  const PL = ['P–OH', 'P–H', 'P=O', 'P–O–P'];

  // structure counts: answer, wrong [value, trap]  (w.ask order)
  const STR = [[6, [[4, 0], [12, 0], [3, 0]]], [6, [[12, 1]]], [12, [[6, 1]]], [6, [[12, 1], [10, 2], [4, 2]]], [4, [[10, 2], [6, 2]]],
    [60, [[109.5, 3], [90, 3], [120, 3]]], [2, [[3, 4], [1, 4]]], [1, [[3, 4], [2, 4]]], [16, [[10, 2], [12, 5]]]];

  // Haber process facts: answer, wrong [option, trap]
  const HAB = [['≈ 200 atm', [['1 atm', 0], ['2 bar', 1], ['0.2 atm', 0]]], ['≈ 700 K', [['298 K', 2], ['273 K', 2], ['1500 K', 3]]],
    ['iron oxide + K₂O, Al₂O₃', [['V₂O₅', 1], ['Pt–Rh gauze', 4], ['Ni', 5]]], ['−2', [['+2', 6], ['−1', 6], ['+4', 6]]],
    ['1 : 3', [['3 : 1', 7], ['1 : 1', 7], ['1 : 2', 7]]], ['−46.1', [['+46.1', 8], ['−92.2', 9], ['+92.2', 8]]]];

  // oxides of nitrogen: index into w.d descriptions
  const NOX = ['N₂O', 'NO', 'N₂O₃', 'NO₂', 'N₂O₅'];
  // property (w.pr order), answer index, oxides that must not be offered
  const NPR = [[2, []], [3, []], [4, [3]], [2, [3]], [1, []], [0, []], [0, []], [1, []], [2, []], [4, []]];

  DR.add('cp15', { subj: 'chemistry', name: { en: 'Group 15 Elements' }, sub: { en: 'Oxidation states, hydrides, oxides of nitrogen, phosphorus oxoacids, P₄ structures, Haber process' } }, [
    { id: 'cp151', type: 'num', make(r) {
        const [f, E, k, rest, ch] = r.pick(OX), x = (ch - rest) / k;
        const wr = [];
        if (x !== 0) wr.push([-x, 0]);
        if (k > 1) wr.push([x * k, 1]);
        if (x !== 5) wr.push([5, 2]);
        return { v: { f, E, k, work: sx(k, rest, ch) }, ans: x, wr };
      },
      T: { en: { q: 'Find the oxidation state of <b>{E}</b> in <b>{f}</b>.',
        s: 'Take H = +1, O = −2, Cl = −1 and the overall charge. With x for {E}: {work}, so x = {ans}.',
        t: ['Sign slip: solve {work} carefully.', 'That is the total for all {k} {E} atoms; divide by {k}.', 'Group 15 elements show states from −3 to +5; not every compound has the maximum +5.'] } } },

    { id: 'cp152', type: 'mcq', make(r) {
        const pI = r.int(0, HYD.length - 1), [a, w] = HYD[pI];
        return { v: { pI, whyI: pI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { p: ['basic strength', 'H–E–H bond angle', 'thermal stability', 'reducing character', 'boiling point'],
          why: ['Down the group the lone pair is spread over a bigger atom and is less available, so basic strength falls.', 'Small, electronegative N pulls the bond pairs close, so they repel more: 107.8° in NH₃ down to about 91.7° in SbH₃.', 'The E–H bond weakens as the atom gets bigger, so stability falls down the group.', 'The weaker the E–H bond, the more easily it gives up H, so reducing character rises down the group.', 'Boiling point rises with molar mass (PH₃, then AsH₃, then SbH₃); H-bonding lifts NH₃ above PH₃ and AsH₃ but not above SbH₃.'] },
        q: 'Correct order of <b>{p}</b>:',
        s: '{why} Order: {ans}.',
        t: ['That order runs the wrong way for this property.', 'That is the boiling-point order (H-bonding in NH₃, heavy SbH₃).', 'The trend runs smoothly down the group: N, P, As, Sb.', 'NH₃ is H-bonded, so it boils above PH₃ and AsH₃.', 'SbH₃ is much heavier, so it boils even above H-bonded NH₃.', 'That is the order of basic strength and stability, not boiling point.'] } } },

    { id: 'cp153', type: 'num', make(r) {
        const a = r.pick(PA), kI = r.int(0, 3), val = a.slice(1, 5), others = [0, 1, 2, 3].filter(i => i !== kI);
        const tH = +a[0][1].charCodeAt(0) - 0x2080;
        const wr = kI < 2 ? [[tH, kI]] : [];
        others.slice(0, 2).forEach((o, j) => wr.push([val[o], 2 + j]));
        return { v: { askI: kI, f: a[0], st: a[5], oh: a[1], ph: a[2], po: a[3], pop: a[4], o1: PL[others[0]], o2: PL[others[1]] }, ans: val[kI], wr };
      },
      T: { en: { w: { ask: ['Basicity of', 'Number of P–H bonds in', 'Number of P=O bonds in', 'Number of P–O–P links in'] },
        q: '{ask} <b>{f}</b>?',
        s: 'Structure of {f}: {st}. P–OH = {oh} (this is the basicity), P–H = {ph}, P=O = {po}, P–O–P = {pop}. Answer: {ans}.',
        t: ['Only H in P–OH groups ionises; H bonded directly to P does not.', 'Count only H atoms joined directly to P, not those in P–OH.', 'That is the number of {o1} bonds.', 'That is the number of {o2} bonds.'] } } },

    { id: 'cp154', type: 'num', make(r) {
        const askI = r.int(0, STR.length - 1), [a, w] = STR[askI];
        return { v: { askI }, ans: a, wr: w };
      },
      T: { en: { w: { ask: ['Number of P–P bonds in P₄', 'Number of P–O–P links in P₄O₆', 'Number of P–O bonds in P₄O₆', 'Number of P–O–P links in P₄O₁₀', 'Number of P=O bonds in P₄O₁₀', 'P–P–P bond angle in P₄ (in degrees)', 'Number of π bonds in N₂', 'Number of σ bonds in N₂', 'Total number of P–O bonds (single and double) in P₄O₁₀'] },
        q: '<b>{ask}</b>?',
        s: 'P₄ is a tetrahedron: 6 P–P edges, angle 60°. P₄O₆ puts one O on each edge: 6 P–O–P links, 12 P–O bonds. P₄O₁₀ adds one terminal P=O on each P: 4 P=O, 16 P–O bonds in all. N≡N has 1 σ and 2 π bonds. Answer: {ans}.',
        t: ['Count the edges of the P₄ tetrahedron: 6 (each P–P bond is shared by two P atoms).', 'Each bridging O makes two P–O bonds but only one P–O–P link.', 'Count bonds, not O atoms: only 4 O atoms are terminal (P=O); 6 O atoms bridge.', 'P₄ is a tetrahedron of atoms: each face is an equilateral triangle, so the angle is 60°.', 'A triple bond has one σ and two π bonds.', 'You left out the 4 terminal P=O bonds.'] } } },

    { id: 'cp155', type: 'mcq', make(r) {
        const askI = r.int(0, HAB.length - 1), [a, w] = HAB[askI];
        return { v: { askI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { ask: ['optimum pressure', 'optimum temperature', 'catalyst', 'Δn(gas)', 'mole ratio N₂ : H₂ fed', 'ΔH in kJ per mole of NH₃ formed'] },
        q: 'Haber process, N₂(g) + 3H₂(g) ⇌ 2NH₃(g): what is the <b>{ask}</b>?',
        s: 'N₂ + 3H₂ ⇌ 2NH₃ is exothermic (ΔH = −46.1 kJ per mol NH₃) with fewer gas moles (Δn = −2). So high pressure (≈ 200 atm) and a moderate ≈ 700 K are used, with iron oxide catalyst and K₂O, Al₂O₃ promoters. Answer: {ans}.',
        t: ['Products have fewer gas moles (2 vs 4), so high pressure raises the yield.', 'That belongs to the contact process for H₂SO₄ (V₂O₅, 2 bar).', 'Low temperature gives a good yield but the rate is far too slow.', 'The reaction is exothermic: very high temperature lowers the yield.', 'Pt–Rh gauze is the Ostwald process (NH₃ → NO).', 'Ni is the catalyst for hydrogenation of oils.', 'Δn = gas moles of products − reactants = 2 − 4 = −2.', 'From N₂ + 3H₂: one N₂ for every three H₂.', 'Forming NH₃ releases heat: ΔH is negative.', 'That is for 2 mol NH₃; per mole it is half.'] } } },

    { id: 'cp156', type: 'mcq', make(r) {
        const prI = r.int(0, NPR.length - 1), [ai, no] = NPR[prI];
        const ws = r.shuffle([0, 1, 2, 3, 4].filter(i => i !== ai && no.indexOf(i) < 0)).slice(0, 3);
        const v = { prI, dI: ai, f: NOX[ai] };
        ws.forEach((i, j) => { v['w' + j] = NOX[i]; v['d' + j + 'I'] = i; });
        return { v, ans: F(NOX[ai]), wr: ws.map((i, j) => [F(NOX[i]), j]) };
      },
      T: { en: { w: { pr: ['blue solid', 'brown gas', 'anhydride of HNO₃ (gives only HNO₃ with water)', 'anhydride of HNO₂', 'neutral oxide that is paramagnetic', 'neutral oxide that is diamagnetic', 'oxide with N in the +1 state', 'oxide with N in the +2 state', 'oxide with N in the +3 state', 'oxide with N in the +5 state'],
          d: ['neutral, colourless gas, diamagnetic, N +1', 'neutral, colourless gas, paramagnetic (odd electron), N +2', 'blue solid, acidic (anhydride of HNO₂), N +3', 'brown gas, acidic, paramagnetic, N +4', 'colourless solid, anhydride of HNO₃, N +5'],
          d0: ['neutral, colourless gas, diamagnetic, N +1', 'neutral, colourless gas, paramagnetic (odd electron), N +2', 'blue solid, acidic (anhydride of HNO₂), N +3', 'brown gas, acidic, paramagnetic, N +4', 'colourless solid, anhydride of HNO₃, N +5'],
          d1: ['neutral, colourless gas, diamagnetic, N +1', 'neutral, colourless gas, paramagnetic (odd electron), N +2', 'blue solid, acidic (anhydride of HNO₂), N +3', 'brown gas, acidic, paramagnetic, N +4', 'colourless solid, anhydride of HNO₃, N +5'],
          d2: ['neutral, colourless gas, diamagnetic, N +1', 'neutral, colourless gas, paramagnetic (odd electron), N +2', 'blue solid, acidic (anhydride of HNO₂), N +3', 'brown gas, acidic, paramagnetic, N +4', 'colourless solid, anhydride of HNO₃, N +5'] },
        q: 'Which oxide of nitrogen fits this: <b>{pr}</b>?',
        s: '{f}: {d}. Answer: {ans}.',
        t: ['{w0}: {d0}.', '{w1}: {d1}.', '{w2}: {d2}.'] } } }
  ]);
})();
