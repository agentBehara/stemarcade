// Exam Drill chapter: Haloalkanes and Haloarenes (AP Inter 2nd year chemistry / JEE Main). Original, generated from fact banks.
(function () {
  const hs = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 999983; return h; };
  const F = s => ({ h: s, k: 'c' + s, x: hs(s) + 0.5 });

  // SN1/SN2 sets: [mechanisms allowed, SN2 order (fast→slow) + traps, SN1 order + traps]
  const SN = [
    { 2: [['CH₃Br', 'CH₃CH₂Br', '(CH₃)₂CHBr', '(CH₃)₃CBr'], [2, 2, 0]], 1: [['(CH₃)₃CBr', '(CH₃)₂CHBr', 'CH₃CH₂Br', 'CH₃Br'], [2, 2, 1]] },
    { 2: [['CH₃Br', 'CH₃CH₂CH₂CH₂Br', 'CH₃CH₂CHBrCH₃', '(CH₃)₃CBr'], [2, 2, 0]], 1: [['(CH₃)₃CBr', 'CH₃CH₂CHBrCH₃', '(CH₃)₂CHCH₂Br', 'CH₃Br'], [2, 1, 1]] },
    { 2: [['CH₃CH₂I', 'CH₃CH₂Br', 'CH₃CH₂Cl', 'CH₃CH₂F'], [4, 4, 4]], 1: [['CH₃CH₂I', 'CH₃CH₂Br', 'CH₃CH₂Cl', 'CH₃CH₂F'], [4, 4, 4]] },
    { 2: [['CH₃I', 'CH₃Br', 'CH₃Cl', 'CH₃F'], [4, 4, 4]] },
    { 1: [['C₆H₅CH₂Cl', 'CH₃CH₂CH₂Cl', 'CH₃Cl', 'C₆H₅Cl'], [5, 1, 6]] },
    { 1: [['CH₂=CHCH₂Cl', 'CH₃CH₂CH₂Cl', 'CH₃Cl', 'CH₂=CHCl'], [5, 1, 6]] }];

  const CW = ['1° (primary)', '2° (secondary)', '3° (tertiary)', 'allylic', 'benzylic', 'vinylic', 'aryl'];
  const CL = {
    te: ['1° (ప్రాథమిక)', '2° (ద్వితీయ)', '3° (తృతీయ)', 'అల్లైలిక్', 'బెంజైలిక్', 'వినైలిక్', 'ఏరైల్'],
    ta: ['1° (முதல்நிலை)', '2° (இரண்டாம்நிலை)', '3° (மூன்றாம்நிலை)', 'அல்லைலிக்', 'பென்சைலிக்', 'வினைலிக்', 'அரைல்'],
    kn: ['1° (ಪ್ರಾಥಮಿಕ)', '2° (ದ್ವಿತೀಯ)', '3° (ತೃತೀಯ)', 'ಆಲೈಲಿಕ್', 'ಬೆಂಜೈಲಿಕ್', 'ವಿನೈಲಿಕ್', 'ಏರೈಲ್'],
    ml: ['1° (പ്രാഥമികം)', '2° (ദ്വിതീയം)', '3° (തൃതീയം)', 'അലൈലിക്', 'ബെൻസൈലിക്', 'വിനൈലിക്', 'ആരൈൽ'] };
  const CO = CW.map((en, i) => ({ L: { en, te: CL.te[i], ta: CL.ta[i], kn: CL.kn[i], ml: CL.ml[i] }, k: 'w-chalo-c' + i, x: i + 1 }));
  const CB = [['CH₃CH₂CH₂Br', 0], ['(CH₃)₂CHCH₂Cl', 0], ['CH₃CH₂CH₂CH₂I', 0], ['CH₃CH₂CHBrCH₃', 1], ['(CH₃)₂CHBr', 1], ['CH₃CHClCH₂CH₂CH₃', 1],
    ['(CH₃)₃CCl', 2], ['CH₃CH₂C(CH₃)₂Br', 2], ['CH₂=CHCH₂Br', 3], ['CH₃CH=CHCH₂Cl', 3], ['C₆H₅CH₂Cl', 4], ['C₆H₅CH₂Br', 4],
    ['CH₂=CHCl', 5], ['CH₃CH=CHBr', 5], ['C₆H₅Cl', 6], ['C₆H₅Br', 6], ['CH₃−C₆H₄−Cl', 6]];
  // distractors per class: [[class, trap]...]
  const CD = [[[1, 0], [2, 0], [3, 3]], [[0, 0], [2, 0], [4, 3]], [[0, 0], [1, 0], [3, 3]], [[5, 1], [4, 5], [2, 4]],
    [[6, 2], [3, 6], [2, 4]], [[3, 1], [6, 5], [0, 8]], [[4, 2], [5, 7], [1, 8]]];

  // Saytzeff: halide, major, minor, alcohol, alkane
  const SZ = [
    ['CH₃CH₂CHBrCH₃', 'CH₃CH=CHCH₃', 'CH₃CH₂CH=CH₂', 'CH₃CH₂CH(OH)CH₃', 'CH₃CH₂CH₂CH₃'],
    ['(CH₃)₂CBrCH₂CH₃', '(CH₃)₂C=CHCH₃', 'CH₂=C(CH₃)CH₂CH₃', '(CH₃)₂C(OH)CH₂CH₃', '(CH₃)₂CHCH₂CH₃'],
    ['CH₃CH₂CH₂CHBrCH₃', 'CH₃CH₂CH=CHCH₃', 'CH₃CH₂CH₂CH=CH₂', 'CH₃CH₂CH₂CH(OH)CH₃', 'CH₃(CH₂)₃CH₃'],
    ['(CH₃)₂CHCHBrCH₃', '(CH₃)₂C=CHCH₃', '(CH₃)₂CHCH=CH₂', '(CH₃)₂CHCH(OH)CH₃', '(CH₃)₂CHCH₂CH₃'],
    ['CH₃CH₂CBr(CH₃)CH₂CH₃', 'CH₃CH=C(CH₃)CH₂CH₃', 'CH₂=C(CH₂CH₃)₂', 'CH₃CH₂C(OH)(CH₃)CH₂CH₃', 'CH₃CH₂CH(CH₃)CH₂CH₃'],
    ['C₆H₅CH₂CHBrCH₃', 'C₆H₅CH=CHCH₃', 'C₆H₅CH₂CH=CH₂', 'C₆H₅CH₂CH(OH)CH₃', 'C₆H₅CH₂CH₂CH₃'],
    ['(CH₃)₂CBrCH(CH₃)₂', '(CH₃)₂C=C(CH₃)₂', 'CH₂=C(CH₃)CH(CH₃)₂', '(CH₃)₂C(OH)CH(CH₃)₂', '(CH₃)₂CHCH(CH₃)₂']];

  // chiral carbons: formula, answer, [[wrong, trap]...]
  const CH = [
    ['CH₃CHBrCH₂CH₃', 1, [[2, 2], [0, 3]]], ['CH₃CHClCH₂Cl', 1, [[2, 0], [0, 3]]], ['CH₃CHBrCHBrCH₃', 2, [[4, 2], [3, 4], [1, 3]]],
    ['CH₃CHClCHBrCH₃', 2, [[4, 2], [1, 3]]], ['CH₃CH(OH)COOH', 1, [[2, 2], [0, 3]]], ['CH₃CHClCH(CH₃)₂', 1, [[2, 1], [0, 3]]],
    ['(CH₃)₂CHCHBrCH₂CH₃', 1, [[2, 1], [0, 3]]], ['CH₃CH₂CH(CH₃)CH₂Cl', 1, [[0, 3], [2, 0]]], ['C₆H₅CHClCH₃', 1, [[2, 2], [0, 3]]],
    ['HOOCCH(OH)CH(OH)COOH', 2, [[4, 2], [3, 4], [1, 3]]], ['CH₃CHClCHClCH₂CH₃', 2, [[4, 2], [1, 3]]], ['CH₃CHClCH(CH₃)CH₂CH₃', 2, [[4, 2], [1, 3]]],
    ['CH₃CH₂CHClCH₂CH₂CH₃', 1, [[0, 3], [2, 2]]]];

  // reagents: [reagent, halide (X), product suffix, distractors [[kind, trap]]]; kinds: suffixes or RR / RH / ROR
  const RG = [
    ['KCN', 'Br', 'CN', [['NC', 0], ['OH', 2], ['COOH', 3]]],
    ['AgCN', 'Br', 'NC', [['CN', 0], ['OH', 2], ['NH₂', 3]]],
    ['KNO₂', 'Br', 'ONO', [['NO₂', 1], ['OH', 2], ['RR', 4]]],
    ['AgNO₂', 'Br', 'NO₂', [['ONO', 1], ['OH', 2], ['NH₂', 3]]],
    ['NaI / CH₃COCH₃', 'Cl', 'I', [['OH', 2], ['RR', 4], ['RH', 5]]],
    ['AgF', 'Br', 'F', [['OH', 2], ['RR', 4], ['RH', 5]]],
    ['Mg / (C₂H₅)₂O', 'Br', 'MgBr', [['RR', 4], ['RH', 6], ['OH', 2]]],
    ['C₂H₅ONa', 'Br', 'OC₂H₅', [['OH', 2], ['ROR', 7], ['RR', 4]]]];
  const RS = [{ R: 'CH₃', RR: 'CH₃CH₃', RH: 'CH₄', ROR: 'CH₃OCH₃' }, { R: 'CH₃CH₂', RR: 'CH₃CH₂CH₂CH₃', RH: 'CH₃CH₃', ROR: 'CH₃CH₂OCH₂CH₃' },
    { R: 'CH₃CH₂CH₂', RR: 'CH₃(CH₂)₄CH₃', RH: 'CH₃CH₂CH₃', ROR: 'CH₃CH₂CH₂OCH₂CH₂CH₃' }];

  // polyhalogen compounds: formula; trap i describes formula i
  const PH = ['CHCl₃', 'CHI₃', 'CCl₄', 'CCl₂F₂', '(ClC₆H₄)₂CHCCl₃', 'CH₂Cl₂'];

  DR.add('chalo', { subj: 'chemistry', name: { en: 'Haloalkanes and Haloarenes' }, sub: { en: 'SN1/SN2 order, classification, Saytzeff rule, chirality, KCN/AgCN-type reactions, polyhalogen compounds' } }, [
    { id: 'chalo1', type: 'mcq', make(r) {
        const s = r.pick(SN), m = r.pick(Object.keys(s)), [it, tr] = s[m];
        return { v: { m, ord: it.join(' > ') }, ans: F(it[0]), wr: [1, 2, 3].map(i => [F(it[i]), tr[i - 1]]) };
      },
      T: { en: { q: 'Which reacts fastest by the <b>S<sub>N</sub>{m}</b> mechanism?',
        s: 'S<sub>N</sub>{m} order: {ord}. Answer: {ans}.',
        t: ['S<sub>N</sub>2 needs back-side attack; the crowded 3° carbon reacts slowest and CH₃–X fastest.', 'S<sub>N</sub>1 goes through a carbocation; CH₃⁺ and 1° cations are the least stable, so they react slowest.', 'This lies in the middle of the order, not at the top.',
          'Branching next to the C–X carbon also crowds the back-side attack.', 'The weaker the C–X bond the faster the reaction: R–I > R–Br > R–Cl > R–F.', 'Allyl and benzyl carbocations are stabilised by resonance, so they form fastest.',
          'In aryl and vinyl halides the C–X bond has partial double-bond character; they hardly react.'] } } },

    { id: 'chalo2', type: 'mcq', make(r) {
        const [f, c] = r.pick(CB);
        return { v: { f }, ans: CO[c], wr: CD[c].map(([k, t]) => [CO[k], t]) };
      },
      T: { en: { q: 'Classify the halide <b>{f}</b>.',
        s: 'Look at the carbon carrying X: count the carbons joined to it (1°/2°/3°), and check whether it is next to a C=C (allylic) or benzene ring (benzylic), or is itself a C=C carbon (vinylic) or ring carbon (aryl). Answer: {ans}.',
        t: ['Look only at the carbon carrying the halogen and count the carbons joined to it.', 'Allylic: X on the sp³ carbon next to a C=C. Vinylic: X on a C=C carbon itself.', 'Benzylic: X on the sp³ carbon next to a benzene ring. Aryl: X on a ring carbon itself.',
          'Allylic and benzylic need a C=C or a benzene ring next to the C–X carbon; there is none here.', 'The C–X carbon is next to a C=C or a benzene ring, so the special name (allylic/benzylic) is used.', 'The C=C here is in an open chain, not a benzene ring.',
          'Next to a benzene ring the name is benzylic, not allylic.', 'X is on a benzene ring carbon, so it is aryl, not vinylic.', 'The 1°/2°/3° labels are for X on an sp³ carbon; here X is on an sp² carbon.'] } } },

    { id: 'chalo3', type: 'mcq', make(r) {
        const [f, M, m, A, H] = r.pick(SZ);
        return { v: { f }, ans: F(M), wr: [[F(m), 0], [F(A), 1], [F(H), 2]] };
      },
      T: { en: { q: '<b>{f}</b> is heated with alcoholic KOH. The major product is',
        s: 'Alcoholic KOH removes HBr (β-elimination). Saytzeff rule: H leaves from the β-carbon with fewer H atoms, giving the more substituted alkene: {ans}.',
        t: ['Saytzeff rule: the more substituted alkene is the major product, not the terminal one.', 'An alcohol forms with aqueous KOH (substitution); alcoholic KOH causes elimination.', 'Elimination removes HBr to make a C=C; no hydrogen is added.'] } } },

    { id: 'chalo4', type: 'num', make(r) {
        const [f, a, wr] = r.pick(CH);
        return { v: { f }, ans: a, wr: wr.slice() };
      },
      T: { en: { q: 'How many chiral carbon atoms (stereocentres) are there in <b>{f}</b>?',
        s: 'A chiral carbon is sp³ with four different groups attached. Check each carbon in turn. Answer: {ans}.',
        t: ['Not every carbon carrying a halogen is chiral; a chiral carbon needs four different groups.', 'A carbon with two identical groups (like two CH₃) is not chiral.', 'That is the maximum number of stereoisomers (2ⁿ), not the number of chiral carbons.',
          'Look again: a carbon with four different groups (H, a halogen/OH and two different chains) is chiral.', 'That is the number of stereoisomers (a meso form makes it 3), not the number of chiral carbons.'] } } },

    { id: 'chalo5', type: 'mcq', make(r) {
        const g = r.pick(RG), S = r.pick(g[0] === 'C₂H₅ONa' ? [RS[0], RS[2]] : RS);
        const P = k => F(k === 'RR' || k === 'RH' || k === 'ROR' ? S[k] : S.R + k);
        return { v: { rx: S.R + g[1], rg: g[0] }, ans: P(g[2]), wr: g[3].map(([k, t]) => [P(k), t]) };
      },
      T: { en: { q: 'What is the main organic product when <b>{rx}</b> reacts with <b>{rg}</b>?',
        s: '{rx} + {rg} → {ans}.',
        t: ['KCN is ionic and attacks through C (nitrile, R–CN); AgCN is covalent and attacks through N (isocyanide, R–NC).', 'KNO₂ attacks through O (alkyl nitrite, R–O–N=O); AgNO₂ attacks through N (nitroalkane, R–NO₂).', 'No water or OH⁻ is present, so no alcohol forms.',
          'That needs a further step (hydrolysis or reduction) after the substitution.', 'R–R comes from sodium metal (Wurtz reaction), not from this reagent.', 'This reagent only swaps the halogen; nothing supplies H to make R–H.',
          'R–H forms only when the Grignard reagent meets water.', 'The ether takes one alkyl group from the halide and the other from the alkoxide.'] } } },

    { id: 'chalo6', type: 'mcq', make(r) {
        const i = r.int(0, PH.length - 1), o = r.shuffle(PH.map((_, j) => j).filter(j => j !== i)).slice(0, 3);
        return { v: { qI: i }, ans: F(PH[i]), wr: o.map(j => [F(PH[j]), j]) };
      },
      T: { en: { w: { q: ['Which compound is slowly oxidised by air in light to poisonous phosgene, and so is kept in dark, closed bottles filled to the top?', 'Which compound is a yellow solid used as an antiseptic?', 'Which compound was used in fire extinguishers and is a solvent for oils and fats?',
          'Which compound is a freon used as a refrigerant that damages the ozone layer?', 'Which is the formula of DDT, the first chlorinated organic insecticide?', 'Which compound is used as a paint remover and as a propellant in aerosols?'] },
        q: '{q}',
        s: 'Answer: {ans}.',
        t: ['CHCl₃ (chloroform) is the one oxidised by air and light to phosgene, COCl₂.', 'CHI₃ (iodoform) is the yellow antiseptic solid.', 'CCl₄ is the fire-extinguisher liquid and solvent.',
          'CCl₂F₂ (freon-12) is the refrigerant that harms the ozone layer.', '(ClC₆H₄)₂CHCCl₃ is DDT, the insecticide.', 'CH₂Cl₂ (dichloromethane) is the paint remover and aerosol propellant.'] } } }
  ]);
})();
