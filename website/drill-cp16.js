// Exam Drill chapter: Group 16 Elements (AP Inter 2nd year chemistry / JEE Main). Original problems, textbook facts.
(function () {
  const hx = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 1000003; return h + 1; };
  const F = h => ({ h, k: 'c' + h, x: hx(h) });
  const sx = (k, rest, ch) => (k === 1 ? 'x' : k + 'x') + ' + (' + DR.n(rest) + ') = ' + DR.n(ch);

  // oxidation states: formula, element, atoms of it, sum of the other atoms, charge, sum if every O were −2 (peroxides), F-compound
  const OX = [['H₂SO₄', 'S', 1, -6, 0], ['H₂SO₃', 'S', 1, -4, 0], ['SO₂', 'S', 1, -4, 0], ['SO₃', 'S', 1, -6, 0], ['H₂S', 'S', 1, 2, 0], ['H₂S₂O₇', 'S', 2, -12, 0],
    ['SF₆', 'S', 1, -6, 0], ['SF₄', 'S', 1, -4, 0], ['SO₄²⁻', 'S', 1, -8, -2], ['SO₃²⁻', 'S', 1, -6, -2], ['Na₂S₂O₃', 'S', 2, -4, 0], ['Na₂S₄O₆', 'S', 4, -10, 0],
    ['H₂S₂O₈', 'S', 2, -12, 0, -14], ['H₂SO₅', 'S', 1, -6, 0, -8], ['OF₂', 'O', 1, -2, 0, null, 1], ['O₂F₂', 'O', 2, -2, 0, null, 1], ['H₂O₂', 'O', 2, 2, 0], ['KO₂', 'O', 2, 1, 0]];

  // hydride orders
  const A = 'H₂O > H₂S > H₂Se > H₂Te', R = 'H₂Te > H₂Se > H₂S > H₂O', B = 'H₂O > H₂Te > H₂Se > H₂S';
  const HYD = [[R, [[A, 0], [B, 1], ['H₂Te > H₂S > H₂Se > H₂O', 2]]], [A, [[R, 0], [B, 1], ['H₂O > H₂Se > H₂S > H₂Te', 2]]], [A, [[R, 0], [B, 1], ['H₂O > H₂Se > H₂S > H₂Te', 2]]],
    [R, [[A, 0], [B, 1], ['H₂Te > H₂S > H₂Se > H₂O', 2]]], [B, [[R, 3], [A, 5], ['H₂Te > H₂O > H₂Se > H₂S', 4]]]];

  // ozone facts: answer, wrong [option, trap]
  const OZ = [['117°', [['104.5°', 0], ['120°', 1], ['180°', 2]]], ['sp²', [['sp³', 3], ['sp', 2], ['sp³d', 3]]],
    ['128 pm, 128 pm', [['121 pm, 148 pm', 4], ['148 pm, 148 pm', 5], ['121 pm, 121 pm', 5]]], ['0', [['−2', 6], ['−1', 6], ['+2', 6]]],
    ['PbSO₄', [['PbO', 7], ['PbO₂', 7], ['PbSO₃', 7]]], ['I₂', [['KIO₃', 8], ['HI', 8], ['KO₂', 8]]], ['6', [['4', 9], ['5', 9], ['8', 9]]]];

  // sulphur allotropes
  const SA = [['369 K', [['393 K', 0], ['385.8 K', 1], ['298 K', 3]]], ['S₈', [['S₆', 4], ['S₂', 5], ['S', 6]]], ['8', [['7', 7], ['16', 8], ['4', 8]]],
    ['107°', [['120°', 9], ['135°', 9], ['90°', 9]]], ['393 K', [['369 K', 2], ['385.8 K', 1], ['298 K', 2]]], ['16', [['8', 10], ['24', 10], ['0', 10]]]];

  // sulphur oxoacids: formula, [S–O–S, S–S, S=O, S–OH, O–O], structure
  const SO = [['H₂SO₃', [0, 0, 1, 2, 0], 'O=S(OH)₂'], ['H₂SO₄', [0, 0, 2, 2, 0], '(HO)₂S(=O)₂'], ['H₂S₂O₇', [1, 0, 4, 2, 0], 'HO–S(=O)₂–O–S(=O)₂–OH'],
    ['H₂S₂O₈', [0, 0, 4, 2, 1], 'HO–S(=O)₂–O–O–S(=O)₂–OH'], ['H₂SO₅', [0, 0, 2, 1, 1], 'HO–O–S(=O)₂–OH'], ['H₂S₂O₆', [0, 1, 4, 2, 0], 'HO–S(=O)₂–S(=O)₂–OH'],
    ['H₂S₂O₅', [0, 1, 3, 2, 0], 'HO–S(=O)–S(=O)₂–OH']];
  const SL = ['S–O–S', 'S–S', 'S=O', 'S–OH', 'O–O'];

  // contact process
  const CP = [['V₂O₅', [['iron oxide + K₂O, Al₂O₃', 0], ['Pt–Rh gauze', 1], ['Ni', 2]]], ['2 bar', [['200 atm', 0], ['1000 atm', 3], ['0.01 bar', 4]]],
    ['720 K', [['298 K', 5], ['373 K', 5], ['1300 K', 6]]], ['H₂S₂O₇', [['H₂SO₃', 7], ['H₂S₂O₈', 8], ['H₂SO₅', 8]]],
    ['−196.6', [['+196.6', 9], ['−98.3', 10], ['+98.3', 9]]], ['−1', [['+1', 11], ['−3', 11], ['−2', 11]]], ['+4 → +6', [['+6 → +4', 12], ['+2 → +4', 13], ['0 → +6', 13]]]];

  DR.add('cp16', { subj: 'chemistry', name: { en: 'Group 16 Elements' }, sub: { en: 'Oxidation states, hydrides, ozone, sulphur allotropes, oxoacids of sulphur, contact process' } }, [
    { id: 'cp161', type: 'num', make(r) {
        const [f, E, k, rest, ch, naive, fl] = r.pick(OX), x = (ch - rest) / k;
        const wr = [];
        if (x !== 0) wr.push([-x, fl ? 3 : 0]);
        if (k > 1) wr.push([x * k, 2]);
        if (naive !== undefined && naive !== null) wr.push([(ch - naive) / k, 1]);
        return { v: { f, E, k, work: sx(k, rest, ch) }, ans: x, wr };
      },
      T: { en: { q: 'Find the oxidation state of <b>{E}</b> in <b>{f}</b>.',
        s: 'Take H, Na, K = +1, F = −1, O = −2 (but −1 in a peroxide O–O link) and the overall charge. With x for {E}: {work}, so x = {ans}.',
        t: ['Sign slip: solve {work} carefully.', 'The two O atoms of the O–O (peroxide) link are −1 each, not −2.', 'That is the total for all {k} {E} atoms; divide by {k}.', 'F is more electronegative than O, so O is positive in its fluorides.'] } } },

    { id: 'cp162', type: 'mcq', make(r) {
        const pI = r.int(0, HYD.length - 1), [a, w] = HYD[pI];
        return { v: { pI, whyI: pI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { p: ['acidic strength', 'thermal stability', 'H–E–H bond angle', 'reducing character', 'boiling point'],
          why: ['The H–E bond gets weaker down the group, so H⁺ is lost more easily: acidic strength rises.', 'The H–E bond gets weaker as the atom gets bigger, so thermal stability falls down the group.', 'Small, electronegative O holds the bond pairs close, so they repel more: 104.5° in H₂O, about 92° in H₂S, about 90° in H₂Te.', 'The weaker the H–E bond, the more easily it gives up H, so reducing character rises down the group.', 'H₂O boils highest because of strong H-bonding; for the rest, boiling point rises with molar mass.'] },
        q: 'Correct order of <b>{p}</b>:',
        s: '{why} Order: {ans}.',
        t: ['That order runs the wrong way for this property.', 'That is the boiling-point order (H-bonding in H₂O).', 'The trend runs smoothly down the group: O, S, Se, Te.', 'H₂O is strongly H-bonded, so it boils far above the others.', 'H₂O (373 K) boils above H₂Te (about 271 K) because of H-bonding.', 'That is the order of stability and bond angle, not boiling point.'] } } },

    { id: 'cp163', type: 'mcq', make(r) {
        const askI = r.int(0, OZ.length - 1), [a, w] = OZ[askI];
        return { v: { askI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { ask: ['O–O–O bond angle in O₃', 'hybridisation of the central O in O₃', 'two O–O bond lengths in O₃', 'oxidation state of O in O₃', 'missing product: 4O₃ + PbS → ? + 4O₂', 'missing product: 2KI + H₂O + O₃ → 2KOH + ? + O₂', 'total number of lone pairs in O₃'] },
        q: 'Ozone: what is the <b>{ask}</b>?',
        s: 'O₃ is bent: the central O is sp² with one lone pair, angle 117°. Resonance makes both O–O bonds 128 pm (between O=O 121 pm and O–O 148 pm). Lone pairs: 1 + 3 + 2 = 6. O₃ is a strong oxidant: PbS → PbSO₄, I⁻ → I₂. Answer: {ans}.',
        t: ['104.5° is the H–O–H angle in water.', 'The lone pair on the central O squeezes the angle below 120°.', 'O₃ is bent, not linear: the central O has a lone pair.', 'Central O: 2 σ bonds + 1 lone pair = 3 pairs → sp².', 'Resonance makes both O–O bonds equal.', '128 pm lies between a double (121 pm) and a single (148 pm) O–O bond.', 'O₃ is an element: oxidation state 0.', 'O₃ oxidises sulphide fully to sulphate.', 'O₃ oxidises I⁻ to I₂ (used to test for ozone).', 'Count lone pairs on all three O atoms: 1 + 3 + 2 = 6.'] } } },

    { id: 'cp164', type: 'mcq', make(r) {
        const askI = r.int(0, SA.length - 1), [a, w] = SA[askI];
        return { v: { askI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { ask: ['transition temperature of rhombic ⇌ monoclinic sulphur', 'molecular formula of rhombic and monoclinic sulphur', 'number of S–S bonds in one S₈ molecule', 'S–S–S bond angle in the S₈ ring', 'melting point of monoclinic sulphur', 'total number of lone pairs in one S₈ molecule'] },
        q: 'Sulphur: what is the <b>{ask}</b>?',
        s: 'Rhombic (α) sulphur is stable below 369 K and melts at 385.8 K; monoclinic (β) is stable above 369 K and melts at 393 K. Both are S₈: a puckered crown ring with 8 S–S bonds, angle about 107°, and 2 lone pairs on each S. Answer: {ans}.',
        t: ['393 K is the melting point of monoclinic sulphur.', '385.8 K is the melting point of rhombic sulphur.', '369 K is the transition temperature, not a melting point.', 'Rhombic sulphur is stable at room temperature; it changes only above 369 K.', 'Cyclo-S₆ is a different form; rhombic and monoclinic are both S₈.', 'S₂ exists only in the vapour at high temperature.', 'Sulphur is molecular, not single atoms.', 'In a ring, the number of bonds equals the number of atoms.', 'Each S–S bond is shared by two S atoms: do not double count.', 'The S₈ ring is a puckered crown, not flat, so the angle is about 107°.', 'Each S in S₈ has 2 lone pairs: 8 × 2 = 16.'] } } },

    { id: 'cp165', type: 'num', make(r) {
        for (;;) {
          const [f, c, st] = r.pick(SO), b = r.int(0, 4);
          if (c[b] === 0 && r() < .7) continue;
          const others = r.shuffle([0, 1, 2, 3, 4].filter(i => i !== b)).slice(0, 3);
          const v = { f, st, b: SL[b] };
          others.forEach((o, j) => { v['o' + j] = SL[o]; });
          return { v, ans: c[b], wr: others.map((o, j) => [c[o], j]) };
        }
      },
      T: { en: { q: 'Number of <b>{b}</b> bonds in <b>{f}</b>?',
        s: 'Structure of {f}: {st}. Count the {b} bonds: {ans}.',
        t: ['That is the number of {o0} bonds.', 'That is the number of {o1} bonds.', 'That is the number of {o2} bonds.'] } } },

    { id: 'cp166', type: 'mcq', make(r) {
        const askI = r.int(0, CP.length - 1), [a, w] = CP[askI];
        return { v: { askI }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { ask: ['catalyst', 'pressure used', 'temperature used', 'product when SO₃ is absorbed in concentrated H₂SO₄', 'ΔH in kJ for 2SO₂ + O₂ → 2SO₃', 'Δn(gas) for 2SO₂ + O₂ → 2SO₃', 'change in the oxidation state of S when SO₂ → SO₃'] },
        q: 'Contact process for H₂SO₄: what is the <b>{ask}</b>?',
        s: '2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ, Δn = −1, S goes from +4 to +6. Conditions: V₂O₅ catalyst, 720 K, 2 bar. SO₃ is absorbed in concentrated H₂SO₄ to give oleum H₂S₂O₇, which is diluted to H₂SO₄. Answer: {ans}.',
        t: ['That belongs to the Haber process for NH₃.', 'Pt–Rh gauze is the Ostwald process (NH₃ → NO).', 'Ni is the catalyst for hydrogenation of oils.', 'Very high pressure adds little yield and is not worth the cost here.', 'Too low a pressure lowers the yield (3 gas moles → 2).', 'At low temperature the rate is far too slow.', 'The reaction is exothermic: very high temperature lowers the yield.', 'S stays +6; H₂SO₃ has S in +4.', 'That acid has an O–O (peroxide) link; oleum has an S–O–S link.', 'The oxidation of SO₂ releases heat: ΔH is negative.', 'That is per mole of SO₃; the equation forms 2 mol.', 'Δn = gas moles of products − reactants = 2 − 3 = −1.', 'SO₂ is oxidised, so the oxidation state rises.', 'S is +4 in SO₂ and +6 in SO₃.'] } } }
  ]);
})();
