// Exam Drill chapter: Aldehydes, Ketones and Carboxylic Acids (AP Inter 2nd year chemistry / JEE Main). Fact banks, fresh picks each time.
(function () {
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const F = h => ({ h, k: 'c' + h, x: hash(h) });
  const wr3 = list => list.map(([h, t]) => [F(h), t]);

  // nucleophilic addition: chains, most reactive first; [formula, aldehyde?]
  const NA = [
    [['HCHO', 1], ['CH₃CHO', 1], ['CH₃CH₂CHO', 1], ['CH₃COCH₃', 0], ['CH₃COCH₂CH₃', 0]],
    [['p-O₂NC₆H₄CHO', 1], ['C₆H₅CHO', 1], ['p-CH₃C₆H₄CHO', 1], ['C₆H₅COCH₃', 0]],
    [['CH₃CHO', 1], ['CH₃COCH₃', 0], ['CH₃COC(CH₃)₃', 0], ['(CH₃)₃CCOC(CH₃)₃', 0]]];
  const NOA = ['HCHO', 'C₆H₅CHO', '(CH₃)₃CCHO', 'p-ClC₆H₄CHO']; // aldehydes without α-H
  const ALA = ['CH₃CHO', 'CH₃CH₂CHO', '(CH₃)₂CHCHO', 'C₆H₅CH₂CHO', 'CH₃COCH₃', 'C₆H₅COCH₃', 'CH₃COCH₂CH₃']; // with α-H
  const ALI = ['CH₃CHO', 'CH₃CH₂CHO', 'HCHO', '(CH₃)₂CHCHO'], ARO = ['C₆H₅CHO', 'p-CH₃C₆H₄CHO'],
    KET = ['CH₃COCH₃', 'C₆H₅COCH₃', 'CH₃COCH₂CH₃', 'C₆H₅COC₆H₅'], OTH = ['CH₃COOH', 'CH₃CH₂OH', 'CH₃OCH₃'];
  // reductions: substrate, C count, alkane, alcohol, alkane one C short, alcohol one C short, hydrazone, acid (aldehydes only)
  const RD = [
    ['CH₃COCH₃', 3, 'CH₃CH₂CH₃', 'CH₃CH(OH)CH₃', 'CH₃CH₃', 'CH₃CH₂OH', '(CH₃)₂C=NNH₂', ''],
    ['C₆H₅COCH₃', 8, 'C₆H₅CH₂CH₃', 'C₆H₅CH(OH)CH₃', 'C₆H₅CH₃', 'C₆H₅CH₂OH', 'C₆H₅C(CH₃)=NNH₂', ''],
    ['CH₃CH₂CHO', 3, 'CH₃CH₂CH₃', 'CH₃CH₂CH₂OH', 'CH₃CH₃', 'CH₃CH₂OH', 'CH₃CH₂CH=NNH₂', 'CH₃CH₂COOH'],
    ['C₆H₅CHO', 7, 'C₆H₅CH₃', 'C₆H₅CH₂OH', 'C₆H₆', 'C₆H₅OH', 'C₆H₅CH=NNH₂', 'C₆H₅COOH'],
    ['CH₃COCH₂CH₃', 4, 'CH₃CH₂CH₂CH₃', 'CH₃CH(OH)CH₂CH₃', 'CH₃CH₂CH₃', 'CH₃CH(OH)CH₃', 'CH₃C(=NNH₂)CH₂CH₃', ''],
    ['CH₃CHO', 2, 'CH₃CH₃', 'CH₃CH₂OH', 'CH₄', 'CH₃OH', 'CH₃CH=NNH₂', 'CH₃COOH']];
  const RG = [['Zn–Hg, HCl', 0], ['(i) NH₂NH₂ (ii) KOH / HOCH₂CH₂OH, Δ', 1], ['NaBH₄', 2], ['(i) LiAlH₄ (ii) H₂O', 2]];
  // acid strength chains, strongest first
  const AC = [['F₃CCOOH', 'h'], ['Cl₃CCOOH', 'h'], ['Cl₂CHCOOH', 'h'], ['FCH₂COOH', 'h'], ['ClCH₂COOH', 'h'], ['HCOOH', 'p'], ['C₆H₅COOH', 'b'], ['CH₃COOH', 'p'], ['CH₃CH₂COOH', 'p']];
  const AB = ['CH₃CH₂CH(Cl)COOH', 'CH₃CH(Cl)CH₂COOH', 'ClCH₂CH₂CH₂COOH', 'CH₃CH₂CH₂COOH'];
  // HVZ, soda-lime, Grignard + CO₂: [substrate, reagent, why, C count, answer, wrongs]
  const HV = [
    ['CH₃CH₂COOH', '(i) Cl₂ / P (ii) H₂O', 0, 3, 'CH₃CH(Cl)COOH', [['ClCH₂CH₂COOH', 0], ['CH₃CH₂COCl', 1], ['CH₃CH₂Cl', 2]]],
    ['CH₃CH₂CH₂COOH', '(i) Br₂ / P (ii) H₂O', 0, 4, 'CH₃CH₂CH(Br)COOH', [['CH₃CH(Br)CH₂COOH', 0], ['CH₃CH₂CH₂COBr', 1], ['CH₃CH₂CH₂Br', 2]]],
    ['CH₃COOH', '(i) Cl₂ / P (ii) H₂O', 0, 2, 'ClCH₂COOH', [['CH₃COCl', 1], ['CH₃Cl', 2], ['ClCH₂CH₂COOH', 2]]],
    ['C₆H₅CH₂COOH', '(i) Br₂ / P (ii) H₂O', 0, 8, 'C₆H₅CH(Br)COOH', [['p-BrC₆H₄CH₂COOH', 0], ['C₆H₅CH₂COBr', 1], ['C₆H₅CH₂Br', 2]]],
    ['(CH₃)₂CHCOOH', '(i) Cl₂ / P (ii) H₂O', 0, 4, '(CH₃)₂C(Cl)COOH', [['ClCH₂CH(CH₃)COOH', 0], ['(CH₃)₂CHCOCl', 1], ['(CH₃)₂CHCl', 2]]],
    ['CH₃CH₂COONa', 'NaOH + CaO, Δ', 1, 2, 'CH₃CH₃', [['CH₃CH₂CH₃', 2], ['CH₄', 2], ['CH₃CH₂COOH', 3]]],
    ['C₆H₅COONa', 'NaOH + CaO, Δ', 1, 6, 'C₆H₆', [['C₆H₅CH₃', 2], ['C₆H₅OH', 3], ['C₆H₅COOH', 3]]],
    ['CH₃CH₂MgBr', '(i) CO₂ (ii) H₃O⁺', 2, 3, 'CH₃CH₂COOH', [['CH₃COOH', 2], ['CH₃CH₂CH₂COOH', 2], ['CH₃CH₂OH', 3]]],
    ['C₆H₅MgBr', '(i) CO₂ (ii) H₃O⁺', 2, 7, 'C₆H₅COOH', [['C₆H₅CH₂COOH', 2], ['C₆H₅OH', 3], ['C₆H₆', 3]]]];

  DR.add('ccarb', { subj: 'chemistry', name: { en: 'Aldehydes, Ketones and Carboxylic Acids' }, sub: { en: 'Nucleophilic addition order, Cannizzaro and aldol, Tollens and Fehling tests, Clemmensen and Wolff–Kishner, acid strength, HVZ' } }, [
    { id: 'ccarb1', type: 'mcq', make(r) {
        const ch = r.int(0, 2), C = NA[ch], idx = r.shuffle(C.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b), e = r.int(0, 1);
        const ai = e ? idx[3] : idx[0], a = C[ai];
        const trap = w => (w[1] !== a[1] ? 0 : ch === 1 ? 2 : 1);
        return { v: { extI: e, ord: idx.map(i => C[i][0]).join(' > ') }, ans: F(a[0]), wr: idx.filter(i => i !== ai).map(i => [F(C[i][0]), trap(C[i])]) };
      },
      T: { en: { w: { ext: ['most', 'least'] },
        q: 'Which of these is the <b>{ext}</b> reactive towards nucleophilic addition (for example, with HCN)?',
        s: 'Alkyl groups release electrons (+I) and crowd the C=O carbon, so reactivity falls: aldehydes > ketones, and smaller groups > bulkier ones. On a benzene ring, –NO₂ raises and –CH₃ lowers reactivity. Order: {ord}. Answer: {ans}.',
        t: ['Ketones have two electron-releasing groups and more crowding than aldehydes, so aldehydes are more reactive.', 'More or bulkier alkyl groups (+I effect, steric hindrance) lower the reactivity of the C=O group.', '–NO₂ withdraws electrons and makes the C=O carbon more positive (more reactive); –CH₃ does the opposite.'] } } },

    { id: 'ccarb2', type: 'mcq', make(r) {
        if (r() < 0.5) { const w = r.shuffle(ALA).slice(0, 2);
          return { v: { rxI: 0 }, ans: F(r.pick(NOA)), wr: [[F(w[0]), 0], [F(w[1]), 0], [F('C₆H₅COC₆H₅'), 1]] }; }
        const w = r.shuffle(NOA).slice(0, 2);
        return { v: { rxI: 1 }, ans: F(r.pick(ALA)), wr: [[F(w[0]), 2], [F(w[1]), 2], [F('C₆H₅COC₆H₅'), 2]] };
      },
      T: { en: { w: { rx: ['the Cannizzaro reaction (concentrated NaOH)', 'aldol condensation (dilute NaOH)'] },
        q: 'Which of these undergoes <b>{rx}</b>?',
        s: 'Aldol needs at least one α-hydrogen (an H on the carbon next to C=O). The Cannizzaro reaction is given by aldehydes with no α-hydrogen. So {ans} undergoes {rx}.',
        t: ['It has an α-hydrogen, so with alkali it gives aldol condensation, not the Cannizzaro reaction.', 'Ketones do not give the Cannizzaro reaction; it needs an aldehyde without α-hydrogen.', 'It has no α-hydrogen, so it cannot form the carbanion (enolate) needed for aldol condensation.'] } } },

    { id: 'ccarb3', type: 'mcq', make(r) {
        if (r() < 0.5) { const k = r.shuffle(KET).slice(0, 2);
          return { v: { tsI: 0 }, ans: F(r.pick(ALI.concat(ARO))), wr: [[F(k[0]), 0], [F(k[1]), 0], [F(r.pick(OTH)), 2]] }; }
        return { v: { tsI: 1 }, ans: F(r.pick(ALI)), wr: [[F(r.pick(ARO)), 1], [F(r.pick(KET)), 0], [F(r.pick(OTH)), 2]] };
      },
      T: { en: { w: { ts: ["Tollens' test (silver mirror)", "Fehling's test (red-brown precipitate)"] },
        q: 'Which of these gives a positive <b>{ts}</b>?',
        s: "Tollens' reagent is reduced by all aldehydes, aliphatic and aromatic. Fehling's solution is reduced by aliphatic aldehydes only. Ketones give neither. Answer: {ans}.",
        t: ['Ketones are not oxidised by mild oxidising agents, so they give neither test.', "Aromatic aldehydes give Tollens' test but do not reduce Fehling's solution.", 'These mild reagents oxidise the –CHO group; alcohols, ethers and acetic acid do not respond.'] } } },

    { id: 'ccarb4', type: 'mcq', make(r) {
        const [s, n, alk, alc, sh, sha, hyd, acid] = r.pick(RD), [rg, k] = r.pick(RG);
        let ans, wr;
        if (k === 0) { ans = alk; wr = [[alc, 0], [sh, 2], [sha, 2]]; }
        else if (k === 1) { ans = alk; wr = [[alc, 0], [hyd, 1], [sh, 2]]; }
        else { ans = alc; wr = [[alk, 3], [sha, 2], acid ? [acid, 4] : [sh, 2]]; }
        return { v: { sub: s, rg, n, whyI: k }, ans: F(ans), wr: wr3(wr) };
      },
      T: { en: { w: { why: ['Clemmensen reduction (Zn–Hg, HCl) changes C=O into CH₂.', 'Wolff–Kishner reduction: the hydrazone loses N₂ on heating with KOH, so C=O becomes CH₂.', 'Metal hydrides add H⁻ to C=O: aldehydes give 1° alcohols and ketones give 2° alcohols.'] },
        q: 'What is the main product when <b>{sub}</b> is treated with <b>{rg}</b>?',
        s: '{why} {sub} has {n} C atoms and so does the product: {ans}.',
        t: ['Clemmensen and Wolff–Kishner reduce C=O completely to CH₂, not to an alcohol.', 'The hydrazone is only an intermediate; heating with KOH removes N₂ to give the alkane.', 'Reduction keeps every carbon: the product must have {n} C atoms, like {sub}.', 'NaBH₄ and LiAlH₄ stop at the alcohol; C=O → CH₂ needs Clemmensen or Wolff–Kishner.', 'That is an oxidation product; this reagent is a reducing agent.'] } } },

    { id: 'ccarb5', type: 'mcq', make(r) {
        const e = r.int(0, 1);
        if (r() < 0.35) {
          const o = r.shuffle(AB), a = e ? AB[3] : AB[0];
          return { v: { extI: e, ord: AB.join(' > ') }, ans: F(a), wr: o.filter(x => x !== a).map(x => [F(x), 1]) };
        }
        const idx = r.shuffle(AC.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b), ai = e ? idx[3] : idx[0], a = AC[ai];
        const trap = w => (a[1] === 'h' || w[1] === 'h' ? 0 : a[1] === 'b' || w[1] === 'b' ? 3 : 2);
        return { v: { extI: e, ord: idx.map(i => AC[i][0]).join(' > ') }, ans: F(a[0]), wr: idx.filter(i => i !== ai).map(i => [F(AC[i][0]), trap(AC[i])]) };
      },
      T: { en: { w: { ext: ['strongest', 'weakest'] },
        q: 'Among these, which is the <b>{ext}</b> acid?',
        s: 'Electron-withdrawing groups stabilise the carboxylate ion and raise acidity; electron-releasing alkyl groups lower it. Acidity: {ord}. Answer: {ans}.',
        t: ['Halogens withdraw electrons (–I): more halogens, or a more electronegative one (F > Cl), give a stronger acid.', 'The –I effect weakens with distance: Cl nearer to –COOH gives a stronger acid.', 'Alkyl groups release electrons (+I) and weaken the acid: HCOOH > CH₃COOH > CH₃CH₂COOH.', 'Benzoic acid is stronger than acetic acid but weaker than formic acid.'] } } },

    { id: 'ccarb6', type: 'mcq', make(r) {
        const [s, rg, y, n, a, w] = r.pick(HV);
        return { v: { sub: s, rg, whyI: y, n }, ans: F(a), wr: wr3(w) };
      },
      T: { en: { w: { why: ['Hell–Volhard–Zelinsky (HVZ) reaction: X₂ with red phosphorus replaces one α-hydrogen of the acid by halogen.', 'Decarboxylation: heating a sodium carboxylate with soda-lime (NaOH + CaO) gives an alkane with one carbon fewer.', 'R–MgX adds to CO₂; after H₃O⁺ the acid RCOOH has one carbon more than R.'] },
        q: 'What is the main organic product when <b>{sub}</b> reacts with <b>{rg}</b>?',
        s: '{why} Product ({n} C atoms): {ans}.',
        t: ['X₂ / P (HVZ) puts the halogen on the α-carbon, next to –COOH; not on another carbon or on the ring.', 'The acyl halide is only an intermediate; after H₂O the α-halo acid is obtained.', 'Check the carbon count: the product has {n} C atoms.', 'Know the reagent: soda-lime swaps –COONa for H; R–MgX with CO₂ adds a –COOH group.'] } } }
  ]);
})();
