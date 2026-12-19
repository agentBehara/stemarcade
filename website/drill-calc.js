// Exam Drill chapter: Alcohols, Phenols and Ethers (AP Inter 2nd year chemistry / JEE Main). Fact banks, fresh picks each time.
(function () {
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const F = h => ({ h, k: 'c' + h, x: hash(h) });
  const pickN = (r, a, n) => r.shuffle(a).slice(0, n);

  // alcohol classes (1°, 2°, 3°) and phenols
  const CL = [
    ['CH₃CH₂OH', 'CH₃CH₂CH₂OH', '(CH₃)₂CHCH₂OH', 'C₆H₅CH₂OH', '(CH₃)₃CCH₂OH', 'CH₂=CHCH₂OH'],
    ['(CH₃)₂CHOH', 'CH₃CH(OH)CH₂CH₃', 'C₆H₅CH(OH)CH₃', 'CH₃CH(OH)CH(CH₃)₂'],
    ['(CH₃)₃COH', '(CH₃)₂C(OH)CH₂CH₃', 'C₆H₅C(CH₃)₂OH', '(C₂H₅)₃COH'],
    ['C₆H₅OH', 'o-CH₃C₆H₄OH', 'p-ClC₆H₄OH', 'p-O₂NC₆H₄OH']];
  // for Lucas test: plain alkyl alcohols only (benzyl/allyl react fast)
  const LU = [['CH₃CH₂OH', 'CH₃CH₂CH₂OH', '(CH₃)₂CHCH₂OH', 'CH₃CH₂CH₂CH₂OH'],
    ['(CH₃)₂CHOH', 'CH₃CH(OH)CH₂CH₃', 'CH₃CH(OH)CH₂CH₂CH₃'],
    ['(CH₃)₃COH', '(CH₃)₂C(OH)CH₂CH₃', '(C₂H₅)₃COH']];
  // acidity ladder (approx. pKa), strongest first; tag used to choose the trap
  const PH = [['2,4,6-(NO₂)₃C₆H₂OH', 0.4, 'n'], ['2,4-(NO₂)₂C₆H₃OH', 4.0, 'n'], ['p-O₂NC₆H₄OH', 7.1, 'pn'], ['m-O₂NC₆H₄OH', 8.4, 'mn'],
    ['p-ClC₆H₄OH', 9.4, 'cl'], ['C₆H₅OH', 10.0, 'ph'], ['p-CH₃C₆H₄OH', 10.3, 'me'], ['CH₃CH₂OH', 16, 'al']];
  // dehydration / oxidation: [substrate, reagent, conc word index, why index, answer, wrongs]
  const OX = [
    ['CH₃CH₂OH', 'H₂SO₄, 443 K', 1, 0, 'CH₂=CH₂', [['C₂H₅OC₂H₅', 0], ['CH₃CHO', 5], ['CH₃COOH', 5]]],
    ['CH₃CH₂OH', 'H₂SO₄, 413 K', 1, 1, 'C₂H₅OC₂H₅', [['CH₂=CH₂', 0], ['CH₃CHO', 5], ['CH₃COOH', 5]]],
    ['CH₃CH(OH)CH₂CH₃', 'H₃PO₄ (85%), 440 K', 0, 0, 'CH₃CH=CHCH₃', [['CH₂=CHCH₂CH₃', 2], ['CH₃COCH₂CH₃', 5], ['CH₃CH₂CH₂CHO', 5]]],
    ['(CH₃)₃COH', 'H₃PO₄ (20%), 358 K', 0, 0, '(CH₃)₂C=CH₂', [['(CH₃)₂CHCHO', 5], ['(CH₃)₂CHCOOH', 5], ['CH₃COCH₃', 5]]],
    ['CH₃CH₂CH₂OH', 'PCC', 0, 2, 'CH₃CH₂CHO', [['CH₃CH₂COOH', 1], ['CH₃COCH₃', 6], ['CH₃CH=CH₂', 7]]],
    ['CH₃CH₂CH₂OH', 'KMnO₄ / H⁺', 0, 2, 'CH₃CH₂COOH', [['CH₃CH₂CHO', 1], ['CH₃COCH₃', 6], ['CH₃CH=CH₂', 7]]],
    ['(CH₃)₂CHOH', 'CrO₃', 0, 2, 'CH₃COCH₃', [['CH₃CH₂CHO', 3], ['CH₃CH₂COOH', 3], ['CH₃CH=CH₂', 7]]],
    ['(CH₃)₂CHOH', 'Cu, 573 K', 0, 2, 'CH₃COCH₃', [['CH₃CH=CH₂', 7], ['CH₃CH₂CHO', 3], ['CH₃CH₂COOH', 3]]],
    ['(CH₃)₃COH', 'Cu, 573 K', 0, 2, '(CH₃)₂C=CH₂', [['(CH₃)₂CHCHO', 4], ['(CH₃)₂CHCOOH', 4], ['CH₃COCH₃', 4]]],
    ['CH₃CH₂OH', 'Cu, 573 K', 0, 2, 'CH₃CHO', [['CH₃COOH', 1], ['CH₂=CH₂', 7], ['C₂H₅OC₂H₅', 7]]]];
  // phenol reactions: [substrate, reagent, conc word (0 none, 1 conc, 2 dilute), why, answer, wrongs]
  const PR = [
    ['C₆H₅OH', '(i) CHCl₃, NaOH (ii) H⁺', 0, 0, 'o-HOC₆H₄CHO', [['o-HOC₆H₄COOH', 0], ['m-HOC₆H₄CHO', 1], ['C₆H₅CHO', 2]]],
    ['C₆H₅ONa', '(i) CO₂, 400 K, 4–7 atm (ii) H⁺', 0, 1, 'o-HOC₆H₄COOH', [['o-HOC₆H₄CHO', 0], ['m-HOC₆H₄COOH', 1], ['C₆H₅COOH', 2]]],
    ['C₆H₅OH', 'Br₂(aq)', 0, 2, '2,4,6-Br₃C₆H₂OH', [['p-BrC₆H₄OH', 3], ['m-BrC₆H₄OH', 1], ['C₆H₅Br', 2]]],
    ['C₆H₅OH', 'Br₂ / CS₂, 273 K', 0, 2, 'o-BrC₆H₄OH + p-BrC₆H₄OH', [['2,4,6-Br₃C₆H₂OH', 3], ['m-BrC₆H₄OH', 1], ['C₆H₅Br', 2]]],
    ['C₆H₅OH', 'HNO₃, 298 K', 2, 2, 'o-O₂NC₆H₄OH + p-O₂NC₆H₄OH', [['2,4,6-(NO₂)₃C₆H₂OH', 3], ['m-O₂NC₆H₄OH', 1], ['C₆H₅NO₂', 2]]],
    ['C₆H₅OH', 'HNO₃', 1, 2, '2,4,6-(NO₂)₃C₆H₂OH', [['o-O₂NC₆H₄OH + p-O₂NC₆H₄OH', 3], ['m-O₂NC₆H₄OH', 1], ['C₆H₅NO₂', 2]]]];
  // Williamson: [ether, answer, wrongs]; HI cleavage: [ether, why, answer, wrongs]
  const WI = [
    ['(CH₃)₃COCH₃', '(CH₃)₃CONa + CH₃Br', [['(CH₃)₃CBr + CH₃ONa', 0], ['(CH₃)₃COH + CH₃OH', 1], ['(CH₃)₃CBr + CH₃Br', 1]]],
    ['C₆H₅OCH₃', 'C₆H₅ONa + CH₃I', [['C₆H₅I + CH₃ONa', 0], ['C₆H₅OH + CH₃OH', 1], ['C₆H₅ONa + CH₃ONa', 1]]],
    ['C₆H₅OCH₂CH₃', 'C₆H₅ONa + CH₃CH₂Br', [['C₆H₅Br + CH₃CH₂ONa', 0], ['C₆H₅OH + CH₃CH₂OH', 1], ['C₆H₅Br + CH₃CH₂Br', 1]]],
    ['(CH₃)₃COCH₂CH₃', '(CH₃)₃CONa + CH₃CH₂Br', [['(CH₃)₃CBr + CH₃CH₂ONa', 0], ['(CH₃)₃COH + CH₃CH₂OH', 1], ['(CH₃)₃CONa + CH₃CH₂ONa', 1]]],
    ['(CH₃)₂CHOCH₃', '(CH₃)₂CHONa + CH₃Br', [['(CH₃)₂CHBr + CH₃ONa', 0], ['(CH₃)₂CHOH + CH₃OH', 1], ['(CH₃)₂CHBr + CH₃Br', 1]]]];
  const HI = [
    ['CH₃OCH₂CH₃', 3, 'CH₃I + CH₃CH₂OH', [['CH₃OH + CH₃CH₂I', 2], ['CH₃I + CH₃CH₂I', 3], ['CH₃OH + CH₃CH₂OH', 4]]],
    ['CH₃OCH(CH₃)₂', 3, 'CH₃I + (CH₃)₂CHOH', [['CH₃OH + (CH₃)₂CHI', 2], ['CH₃I + (CH₃)₂CHI', 3], ['CH₃OH + (CH₃)₂CHOH', 4]]],
    ['(CH₃)₃COCH₃', 1, '(CH₃)₃CI + CH₃OH', [['(CH₃)₃COH + CH₃I', 2], ['(CH₃)₃CI + CH₃I', 3], ['(CH₃)₃COH + CH₃OH', 4]]],
    ['C₆H₅OCH₃', 2, 'C₆H₅OH + CH₃I', [['C₆H₅I + CH₃OH', 2], ['C₆H₅I + CH₃I', 3], ['C₆H₅OH + CH₃OH', 4]]],
    ['C₆H₅OCH₂CH₃', 2, 'C₆H₅OH + CH₃CH₂I', [['C₆H₅I + CH₃CH₂OH', 2], ['C₆H₅I + CH₃CH₂I', 3], ['C₆H₅OH + CH₃CH₂OH', 4]]]];
  const wr3 = list => list.map(([h, t]) => [F(h), t]);

  DR.add('calc', { subj: 'chemistry', name: { en: 'Alcohols, Phenols and Ethers' }, sub: { en: 'Classification, Lucas test, acidity of phenols, dehydration and oxidation, Reimer–Tiemann and Kolbe, Williamson synthesis, HI cleavage' } }, [
    { id: 'calc1', type: 'mcq', make(r) {
        const c = r.int(0, 2);
        return { v: { clsI: c }, ans: F(r.pick(CL[c])), wr: [0, 1, 2, 3].filter(i => i !== c).map(i => [F(r.pick(CL[i])), i]) };
      },
      T: { en: { w: { cls: ['primary (1°)', 'secondary (2°)', 'tertiary (3°)'] },
        q: 'Which of these is a <b>{cls}</b> alcohol?',
        s: 'Find the carbon that carries –OH and count the carbons bonded to it: one → 1°, two → 2°, three → 3°. –OH directly on a benzene ring → phenol. {ans} is the {cls} alcohol.',
        t: ['That one is 1°: the C carrying –OH is bonded to only one other carbon (count only those, not all CH₃ groups).', 'That one is 2°: the C carrying –OH is bonded to two other carbons.', 'That one is 3°: the C carrying –OH is bonded to three other carbons.', 'That is a phenol: –OH sits directly on the benzene ring.'] } } },

    { id: 'calc2', type: 'mcq', make(r) {
        const al = [0, 1, 2].map(i => r.pick(LU[i])), lt = r.shuffle(['P', 'Q', 'R']); // lt[i] = letter of class i
        const by = {}; lt.forEach((L, i) => { by[L] = al[i]; });
        const o = (a, b, c) => F(lt[a] + ' > ' + lt[b] + ' > ' + lt[c]);
        return { v: { pa: by.P, pb: by.Q, pc: by.R }, ans: o(2, 1, 0), wr: [[o(0, 1, 2), 0], [o(1, 2, 0), 1], [o(2, 0, 1), 2]] };
      },
      T: { en: { q: 'Arrange in decreasing rate of reaction with Lucas reagent (HCl + ZnCl₂): P = <b>{pa}</b>, Q = <b>{pb}</b>, R = <b>{pc}</b>.',
        s: 'Lucas reagent reacts through a carbocation, so the most stable carbocation reacts fastest: 3° (turbidity at once) > 2° (turbidity in about 5 min) > 1° (no turbidity at room temperature). Order: {ans}.',
        t: ['Reversed: 1° alcohols react slowest with Lucas reagent because a 1° carbocation is the least stable.', 'A 3° carbocation is more stable than a 2° one, so the 3° alcohol reacts faster than the 2°.', 'The 1° alcohol is the slowest of all, not in the middle.'] } } },

    { id: 'calc3', type: 'mcq', make(r) {
        const set = pickN(r, PH, 4), e = r.int(0, 1), srt = set.slice().sort((a, b) => a[1] - b[1]);
        const a = e ? srt[3] : srt[0];
        const trap = w => { const s = [a[2], w[2]]; if (s.includes('al')) return 3; if (s.includes('me')) return 2; if (s.includes('pn') && s.includes('mn')) return 1; return 0; };
        return { v: { extI: e, ord: srt.map(x => x[0]).join(' > ') }, ans: F(a[0]), wr: set.filter(x => x !== a).map(x => [F(x[0]), trap(x)]) };
      },
      T: { en: { w: { ext: ['strongest', 'weakest'] },
        q: 'Among these, which is the <b>{ext}</b> acid?',
        s: 'Electron-withdrawing groups (–NO₂, –Cl), most of all at ortho/para positions, stabilise the phenoxide ion and raise acidity; –CH₃ lowers it; alcohols are weaker acids than phenols. Acidity: {ord}. Answer: {ans}.',
        t: ['Electron-withdrawing groups stabilise the phenoxide ion: more of them, at ortho/para positions, give a stronger acid.', '–NO₂ at meta acts only by the –I effect; at para it also withdraws by resonance, so p-nitrophenol is more acidic than m-nitrophenol.', '–CH₃ is electron-releasing: it destabilises the phenoxide ion, so p-cresol is a weaker acid than phenol.', 'The ethoxide ion has no resonance stabilisation, so ethanol is a much weaker acid than any phenol.'] } } },

    { id: 'calc4', type: 'mcq', make(r) {
        const [s, rg, c, y, a, w] = r.pick(OX);
        return { v: { sub: s, rg, cwI: c, whyI: y }, ans: F(a), wr: wr3(w) };
      },
      T: { en: { w: { cw: ['', 'concentrated '], why: ['Acid with heat removes water from one alcohol molecule: an alkene forms (the more substituted alkene is major).', 'At 413 K with excess alcohol, two alcohol molecules lose one water molecule: an ether forms.', 'Oxidation: 1° alcohol → aldehyde (PCC, Cu/573 K) → carboxylic acid (KMnO₄); 2° → ketone; 3° with Cu/573 K → alkene.'] },
        q: 'What is the main organic product when <b>{sub}</b> is treated with <b>{cw}{rg}</b>?',
        s: '{why} Product: {ans}.',
        t: ['Temperature decides: at 413 K (excess alcohol) the ether forms; at 443 K the alkene forms.', 'PCC and Cu/573 K stop at the aldehyde; strong oxidants like KMnO₄ go on to the carboxylic acid.', 'Saytzeff rule: the more substituted alkene is the major product.', 'A 2° alcohol is oxidised to a ketone, not to an aldehyde or acid.', 'A 3° alcohol has no H on the C–OH carbon; with Cu at 573 K it loses water and gives an alkene.', 'Acid with heat only removes water (alkene or ether); it does not oxidise the alcohol.', 'A 1° alcohol is oxidised at the end carbon: aldehyde, then acid, never a ketone.', 'This reagent oxidises the alcohol; it does not remove water to give an alkene or ether.'] } } },

    { id: 'calc5', type: 'mcq', make(r) {
        const [s, rg, c, y, a, w] = r.pick(PR);
        return { v: { sub: s, rg, cwI: c, whyI: y }, ans: F(a), wr: wr3(w) };
      },
      T: { en: { w: { cw: ['', 'concentrated ', 'dilute '], why: ['Reimer–Tiemann reaction: CHCl₃ with NaOH puts a –CHO group at the ortho position of phenol.', 'Kolbe reaction: CO₂ attacks the phenoxide ion at the ortho position; acidification gives salicylic acid.', '–OH strongly activates the ring at ortho/para positions. Mild conditions give mono-substitution; bromine water or concentrated HNO₃ substitute all three ortho/para positions.'] },
        q: 'What is the main product when <b>{sub}</b> reacts with <b>{cw}{rg}</b>?',
        s: '{why} Product: {ans}.',
        t: ['Reimer–Tiemann (CHCl₃/NaOH) gives –CHO; Kolbe (CO₂) gives –COOH. You mixed them up.', '–OH (and –O⁻) directs to ortho/para positions; the meta product does not form.', 'The –OH group stays on the ring; the new group enters the ring.', 'Reagent strength matters: dilute HNO₃ or Br₂ in CS₂ gives mono-substitution; concentrated HNO₃ or bromine water substitutes all ortho/para positions.'] } } },

    { id: 'calc6', type: 'mcq', make(r) {
        if (r() < 0.5) { const [e, a, w] = r.pick(WI); return { v: { eth: e, taskI: 0, whyI: 0 }, ans: F(a), wr: wr3(w) }; }
        const [e, y, a, w] = r.pick(HI);
        return { v: { eth: e, taskI: 1, whyI: y }, ans: F(a), wr: wr3(w) };
      },
      T: { en: { w: { task: ['Best pair of reactants to make this ether by Williamson synthesis', 'Products when this ether is heated with one mole of HI'],
          why: ['Williamson synthesis is SN2: an alkoxide or phenoxide attacks a methyl or 1° alkyl halide.', 'With a 3° alkyl group the C–O bond breaks by SN1 (stable 3° carbocation), so iodide goes to the 3° carbon.', 'The aryl C–O bond has partial double-bond character and does not break, so phenol and an alkyl iodide form.', 'By SN2, I⁻ attacks the less hindered (smaller) alkyl group, which becomes the alkyl iodide.'] },
        q: '{task}: <b>{eth}</b>',
        s: '{why} Answer: {ans}.',
        t: ['The halide must be methyl or 1°: with 2°/3° alkyl halides the alkoxide causes elimination (alkene), and aryl halides do not react.', 'Williamson synthesis needs one alkoxide (or phenoxide) and one alkyl halide; two alcohols, two halides or two alkoxides will not do.', '{why}', 'With one mole of HI only one C–O bond breaks: one iodide and one alcohol (or phenol) form.', 'HI supplies I⁻ as the nucleophile, so one product must be an iodide.'] } } }
  ]);
})();
