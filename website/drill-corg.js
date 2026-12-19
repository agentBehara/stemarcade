// Exam Drill chapter: Organic Chemistry – Basic Principles (AP Inter 1st year chemistry / JEE Main). Original, generated from fact banks.
(function () {
  const hs = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 999983; return h; };
  const F = s => ({ h: s, k: 'c' + s, x: hs(s) + 0.5 });
  const fm = x => String(Math.round(x * 1e6) / 1e6);
  const HY = ['sp³', 'sp²', 'sp'];

  // [formula, sp3, sp2, sp, pi bonds]
  const HYB = [
    ['CH₂=CH−CH₃', 1, 2, 0, 1], ['CH≡C−CH₃', 1, 0, 2, 2], ['CH₂=C=CH₂', 0, 2, 1, 2], ['CH₃CHO', 1, 1, 0, 1],
    ['CH₂=CH−C≡N', 0, 2, 1, 3], ['CH₃−C≡N', 1, 0, 1, 2], ['CH₂=CH−CH=CH₂', 0, 4, 0, 2], ['HC≡C−CH=CH₂', 0, 2, 2, 3],
    ['CH₃COCH₃', 2, 1, 0, 1], ['C₆H₅−CH₃', 1, 6, 0, 3], ['HC≡C−CH₂−CH=CH−CH₃', 2, 2, 2, 3], ['CH₃−CH=C=CH₂', 1, 2, 1, 2],
    ['C₆H₅−C≡CH', 0, 6, 2, 5], ['CH₂=CH−CHO', 0, 3, 0, 2], ['CH₃COOH', 1, 1, 0, 1], ['CH₃−CH₂−C≡CH', 2, 0, 2, 2]];

  // [formula, sigma, pi, H atoms, double bonds, triple bonds]
  const SP = [
    ['CH₂=CH₂', 5, 1, 4, 1, 0], ['HC≡CH', 3, 2, 2, 0, 1], ['CH₂=CH−CH=CH₂', 9, 2, 6, 2, 0], ['CH₂=CH−C≡N', 6, 3, 3, 1, 1],
    ['HC≡C−C≡CH', 5, 4, 2, 0, 2], ['C₆H₆ (benzene)', 12, 3, 6, 3, 0], ['CH₃−CH=CH₂', 8, 1, 6, 1, 0], ['CH₃−C≡CH', 6, 2, 4, 0, 1],
    ['CH₂=C=CH₂', 6, 2, 4, 2, 0], ['CH₃CHO', 6, 1, 4, 1, 0], ['CH₃COOH', 7, 1, 4, 1, 0], ['HCOOH', 4, 1, 2, 1, 0],
    ['CH₂=CH−CHO', 7, 2, 4, 2, 0], ['HC≡C−CH=CH₂', 7, 3, 4, 1, 1], ['CH₃−C≡N', 5, 2, 3, 0, 1], ['C₆H₅−CH=CH₂', 16, 4, 8, 4, 0],
    ['(NC)₂C=C(CN)₂', 9, 9, 0, 1, 4]];

  // IUPAC: [formula, parent chain, total C, carbons in the written line, asks: [askIndex, position, [[wrong, trap]...]]]
  // ask words: 1 methyl, 2 C=C, 3 C≡C, 4 OH, 5 Cl, 6 C=O
  const IU = [
    ['CH₃CH₂CH(CH₃)CH₃', 4, 5, 4, [[1, 2, [[3, 2]]]]],
    ['CH₃CH(CH₃)CH₂CH₂CH₃', 5, 6, 5, [[1, 2, [[4, 2]]]]],
    ['CH₃CH₂CH(CH₃)CH₂CH₂CH₃', 6, 7, 6, [[1, 3, [[4, 2]]]]],
    ['CH₃CH(C₂H₅)CH₂CH₂CH₃', 6, 7, 5, [[1, 3, [[4, 2], [2, 1]]]]],
    ['CH₃CH₂CH₂CH(CH₃)CH₂OH', 5, 6, 5, [[4, 1, [[5, 2]]], [1, 2, [[4, 2]]]]],
    ['CH₃CH(OH)CH₂CH₂CH₃', 5, 5, 5, [[4, 2, [[4, 2]]]]],
    ['CH₃CH₂COCH₂CH₂CH₃', 6, 6, 6, [[6, 3, [[4, 2]]]]],
    ['CH₃CH=CHCH₂CH₂CH₃', 6, 6, 6, [[2, 2, [[4, 2], [3, 4]]]]],
    ['CH₂=CHCH(CH₃)CH₃', 4, 5, 4, [[2, 1, [[3, 2], [2, 4]]], [1, 3, [[2, 3]]]]],
    ['CH₃C≡CCH₂CH₃', 5, 5, 5, [[3, 2, [[3, 2]]]]],
    ['CH₃CH(Cl)CH₂CH₃', 4, 4, 4, [[5, 2, [[3, 2]]]]],
    ['CH₃CH(CH₃)CH₂COOH', 4, 5, 4, [[1, 3, [[2, 5]]]]],
    ['CH₃CH(CH₃)CH₂CHO', 4, 5, 4, [[1, 3, [[2, 5]]]]],
    ['CH₃CH₂CH(CH₂CH₃)CH₂CH₂CH₃', 6, 8, 6, []],
    ['CH₃CH(CH₃)CH(CH₃)CH₂CH₃', 5, 7, 5, []],
    ['CH₃CH₂CH(CH₃)CH(C₂H₅)CH₃', 6, 8, 5, []]];

  // isomers: [formula, class word, answer, [[wrong, trap]...]]
  const ISO = [
    ['C₄H₁₀', 0, 2, [[1, 0], [3, 3]]], ['C₅H₁₂', 0, 3, [[2, 0], [4, 3]]], ['C₆H₁₄', 0, 5, [[4, 0], [6, 3], [3, 0]]],
    ['C₄H₁₀O', 1, 7, [[4, 2], [8, 1], [6, 0]]], ['C₄H₁₀O', 2, 4, [[5, 1], [3, 0], [7, 4]]], ['C₄H₁₀O', 3, 3, [[2, 0], [7, 4], [4, 3]]],
    ['C₃H₈O', 1, 3, [[2, 2], [4, 3]]], ['C₂H₆O', 1, 2, [[1, 2], [3, 3]]],
    ['C₄H₉Cl', 4, 4, [[5, 1], [3, 0], [2, 0]]], ['C₃H₇Cl', 4, 2, [[1, 0], [3, 3]]], ['C₅H₁₁Cl', 4, 8, [[11, 1], [7, 0], [9, 3]]],
    ['C₃H₆Cl₂', 4, 4, [[3, 0], [5, 1]]], ['C₂H₄Cl₂', 4, 2, [[1, 0], [3, 3]]],
    ['C₄H₈', 5, 3, [[4, 1], [2, 0], [5, 5]]], ['C₅H₁₀', 5, 5, [[6, 1], [4, 0], [10, 5]]],
    ['C₄H₆', 6, 2, [[1, 0], [3, 3]]], ['C₅H₈', 6, 3, [[2, 0], [4, 3]]],
    ['C₈H₁₀', 7, 4, [[3, 0], [5, 3]]], ['C₃H₉N', 8, 4, [[2, 6], [3, 0]]],
    ['C₅H₁₀O', 9, 7, [[6, 0], [8, 1], [4, 4]]], ['C₄H₈O₂', 10, 4, [[3, 0], [6, 4]]]];

  // stability / acidity / +I sets: [property word, items best→worst, traps for items 2..4]
  const ORD = [
    [0, ['(CH₃)₃C⁺', '(CH₃)₂CH⁺', 'CH₃CH₂⁺', 'CH₃⁺'], [4, 4, 0]],
    [0, ['(CH₃)₃C•', '(CH₃)₂CH•', 'CH₃CH₂•', 'CH₃•'], [4, 4, 0]],
    [0, ['CH₃⁻', 'CH₃CH₂⁻', '(CH₃)₂CH⁻', '(CH₃)₃C⁻'], [4, 4, 1]],
    [0, ['CH₂=CHCH₂⁺', 'CH₃CH₂CH₂⁺', 'CH₃CH₂⁺', 'CH₃⁺'], [2, 4, 0]],
    [0, ['C₆H₅CH₂⁺', 'CH₃CH₂CH₂⁺', 'CH₃CH₂⁺', 'CH₃⁺'], [2, 4, 0]],
    [1, ['FCH₂COOH', 'ClCH₂COOH', 'BrCH₂COOH', 'CH₃COOH'], [6, 6, 3]],
    [1, ['Cl₃CCOOH', 'Cl₂CHCOOH', 'ClCH₂COOH', 'CH₃COOH'], [5, 5, 3]],
    [1, ['CH₃CH₂CHClCOOH', 'CH₃CHClCH₂COOH', 'ClCH₂CH₂CH₂COOH', 'CH₃CH₂CH₂COOH'], [8, 8, 3]],
    [2, ['(CH₃)₃C−', '(CH₃)₂CH−', 'CH₃CH₂−', 'CH₃−'], [4, 4, 7]]];

  DR.add('corg', { subj: 'chemistry', name: { en: 'Organic Chemistry – Basic Principles' }, sub: { en: 'Hybridisation, σ/π bonds, IUPAC numbering, isomers, electronic effects, estimation of elements' } }, [
    { id: 'corg1', type: 'num', make(r) {
        const e = r.pick(HYB), have = [0, 1, 2].filter(i => e[1 + i] > 0), h = r.pick(have);
        const od = [0, 1, 2].filter(i => i !== h && e[1 + i] !== e[1 + h]), oth = od.length ? r.pick(od) : (h + 1) % 3;
        const n = e[1] + e[2] + e[3];
        return { v: { f: e[0], hy: HY[h], oth: HY[oth], n3: e[1], n2: e[2], n1: e[3] }, ans: e[1 + h],
          wr: [[n, 0], [e[1 + oth], 1], [e[4], 2]] };
      },
      T: { en: { q: 'How many carbon atoms are <b>{hy}</b> hybridised in <b>{f}</b>?',
        s: 'Only single bonds → sp³; one double bond → sp²; a triple bond or two double bonds → sp. Here sp³ = {n3}, sp² = {n2}, sp = {n1}. Answer: {ans}.',
        t: ['You counted every carbon. Single bonds only → sp³; one double bond → sp²; a triple bond or two double bonds → sp.', 'That is the number of {oth} carbons.', 'That is the number of π bonds, not the number of carbon atoms.'] } } },

    { id: 'corg2', type: 'num', make(r) {
        const [f, s, p, nH, d, tr] = r.pick(SP), sig = r() < .5;
        if (sig) return { v: { f, b: 'σ', s, p }, ans: s, wr: [[s + p, 0], [s - nH, 1], [p, 2]] };
        return { v: { f, b: 'π', s, p }, ans: p, wr: [[d + tr, 3], [s, 4], [2 * d + 3 * tr, 5]] };
      },
      T: { en: { q: 'How many <b>{b}</b> bonds are there in <b>{f}</b>?',
        s: 'Every single bond is σ. A double bond = 1 σ + 1 π; a triple bond = 1 σ + 2 π. Count: σ = {s}, π = {p}. Answer: {ans}.',
        t: ['Only one bond of a double or triple bond is σ; the others are π.', 'You forgot the bonds to hydrogen; every C–H and O–H bond is a σ bond.', 'That is the number of π bonds; the question asks for σ bonds.',
          'A triple bond has two π bonds, not one.', 'That is the number of σ bonds; the question asks for π bonds.', 'One bond of every double or triple bond is σ; only the rest are π.'] } } },

    { id: 'corg3', type: 'num', make(r) {
        for (;;) {
          const [f, ch, tot, wl, asks] = r.pick(IU);
          if (!asks.length || r() < .4) {
            const wr = [[tot, 0]]; if (wl !== ch) wr.push([wl, 1]);
            return { v: { f, askI: 0 }, ans: ch, wr };
          }
          const [a, pos, wr] = r.pick(asks);
          return { v: { f, askI: a }, ans: pos, wr: wr.slice() };
        }
      },
      T: { en: { w: { ask: ['how many carbon atoms are in the parent (longest) chain?', 'what is the position number of the methyl group in its IUPAC name?', 'what is the position number of the C=C double bond in its IUPAC name?', 'what is the position number of the C≡C triple bond in its IUPAC name?', 'what is the position number of the –OH group in its IUPAC name?', 'what is the position number of the Cl atom in its IUPAC name?', 'what is the position number of the C=O group in its IUPAC name?'] },
        q: 'For <b>{f}</b>, {ask}',
        s: 'Pick the longest chain that holds the functional group, then number from the end that gives the functional group (then the multiple bond, then substituents) the lowest number. Answer: {ans}.',
        t: ['You counted all carbons; branch carbons are not part of the parent chain.', 'The longest chain need not be the one written in a straight line; follow it through the branch.', 'You numbered from the wrong end; the lowest locant rule decides the direction.',
          'The functional group or multiple bond gets the lowest number first, then the substituents.', 'A multiple bond is numbered by its lower-numbered carbon only.', 'The carbon of –COOH or –CHO is itself C-1.'] } } },

    { id: 'corg4', type: 'num', make(r) {
        const [f, c, a, wr] = r.pick(ISO);
        return { v: { f, clsI: c }, ans: a, wr: wr.slice() };
      },
      T: { en: { w: { cls: ['alkanes', 'alcohols and ethers', 'alcohols', 'ethers', 'haloalkanes', 'open-chain alkenes, cis/trans not counted', 'alkynes', 'aromatic compounds with a benzene ring', 'amines', 'aldehydes and ketones', 'esters'] },
        q: 'How many structural isomers of <b>{f}</b> are possible? (Count only: {cls}.)',
        s: 'Draw every carbon skeleton (straight and branched), then every position of the group, and drop repeats. Answer: {ans}.',
        t: ['You missed some: try every chain length, branch and position of the group.', 'You also counted stereoisomers (cis/trans or mirror images); structural isomers differ in how atoms are joined.', 'Ethers (C–O–C) have the same formula as alcohols; count them too.',
          'Some structures were counted twice: the same chain numbered from the other end is not a new compound.', 'Count only the class asked for; you included another class.', 'Rings (cycloalkanes) are not alkenes; count only open-chain alkenes.', 'Secondary and tertiary amines (no –NH₂) count too.'] } } },

    { id: 'corg5', type: 'mcq', make(r) {
        const [p, it, tr] = r.pick(ORD);
        return { v: { pI: p, ord: it.join(' > ') }, ans: F(it[0]), wr: [1, 2, 3].map(i => [F(it[i]), tr[i - 1]]) };
      },
      T: { en: { w: { p: ['is the most stable', 'is the strongest acid', 'has the strongest +I (electron-releasing) effect'] },
        q: 'Which of these {p}?',
        s: 'Order: {ord}. Answer: {ans}.',
        t: ['Order reversed: alkyl groups (+I, hyperconjugation) stabilise carbocations and free radicals, so CH₃ is the least stable.', 'Carbanions follow the opposite order: alkyl groups push more charge onto the carbon, so the 3° carbanion is the least stable.', 'Resonance with the C=C or the benzene ring spreads the + charge; that beats extra alkyl groups here.',
          'With no electron-withdrawing group (alkyl groups are +I) this is the weakest acid here.', 'This lies in the middle of the order, not at the top.', 'Each extra Cl adds to the −I effect; more Cl atoms make a stronger acid.',
          'F is the most electronegative halogen, so it has the strongest −I effect.', '+I effect grows with more alkyl groups: (CH₃)₃C− > (CH₃)₂CH− > CH₃CH₂− > CH₃−.', 'The −I effect fades with distance; Cl nearest to –COOH gives the strongest acid.'] } } },

    { id: 'corg6', type: 'num', unit: '%', make(r) {
        const W = [0.2, 0.25, 0.4, 0.5], ok = p => p > 5 && p < 70 && Math.abs(p * 100 - Math.round(p * 100)) < 1e-6;
        const R2 = x => Math.round(x * 100) / 100;
        for (;;) {
          const m = r.int(0, 3), w = r.pick(W);
          if (m === 0) { // Dumas
            const k = r.int(1, 5), V = fm(22.4 * k), n = fm(k / 1000), mN = fm(28 * k / 1000), p = 28 * k / 10 / w;
            if (!ok(p)) continue;
            return { v: { w: fm(w), methI: 0, labI: 0, el: 'N', res: '<b>' + V + ' mL</b> N₂ (STP; 1 mol = 22400 mL; N = 14)',
              sol: 'n(N₂) = ' + V + ' ⁄ 22400 = ' + n + ' mol; m(N) = ' + n + ' × 28 = ' + mN + ' g; % N = ' + mN + ' ⁄ ' + fm(w) + ' × 100' },
              ans: p, wr: [[p / 2, 0], [R2(28 * k / 10), 1]] };
          }
          if (m === 1) { // Kjeldahl
            const M = r.pick([0.1, 0.2, 0.5, 1]), V = r.int(5, 40), mm = 2 * M * V, p = 1.4 * mm / w;
            if (!ok(p)) continue;
            const n = fm(mm / 1000), mN = fm(14 * mm / 1000);
            return { v: { w: fm(w), methI: 1, labI: 1, el: 'N', res: '<b>' + V + ' mL</b>, <b>' + fm(M) + ' M</b> H₂SO₄ (N = 14)',
              sol: 'n(NH₃) = 2 × ' + fm(M) + ' × ' + V + ' ⁄ 1000 = ' + n + ' mol; m(N) = ' + n + ' × 14 = ' + mN + ' g; % N = ' + mN + ' ⁄ ' + fm(w) + ' × 100' },
              ans: p, wr: [[p / 2, 2], [R2(p * 17 / 14), 3], [R2(1.4 * mm), 1]].filter(a => a[0] < 100) };
          }
          const S = m === 3, k = r.int(1, 4);
          const [X, A, P, Mp] = S ? ['S', 32, 'BaSO₄', 233] : r.pick([['Cl', 35.5, 'AgCl', 143.5], ['Br', 80, 'AgBr', 188]]);
          const p = k * A / 10 / w; if (!ok(p)) continue;
          const mp = fm(k * Mp / 1000), n = fm(k / 1000), mX = fm(k * A / 1000);
          return { v: { w: fm(w), methI: 2, labI: 2, el: X, res: '<b>' + mp + ' g</b> ' + P + ' (' + P + ' = ' + Mp + ', ' + X + ' = ' + A + ')',
            sol: 'n(' + P + ') = ' + mp + ' ⁄ ' + Mp + ' = ' + n + ' mol; m(' + X + ') = ' + n + ' × ' + A + ' = ' + mX + ' g; % ' + X + ' = ' + mX + ' ⁄ ' + fm(w) + ' × 100' },
            ans: p, wr: [[R2(k * Mp / 10 / w), 4], [R2(k * (S ? 96 : 108) / 10 / w), S ? 6 : 5], [R2(k * A / 10), 1]].filter(a => a[0] < 100) };
        }
      },
      T: { en: { w: { meth: ['Dumas method', 'Kjeldahl method', 'Carius method'], lab: ['Nitrogen gas collected:', 'Acid neutralised by the NH₃ formed:', 'Precipitate formed:'] },
        q: '<b>{w} g</b> of an organic compound was analysed by the {meth}. {lab} {res}. Find the percentage of {el}.',
        s: '{sol} = {ans}%.',
        t: ['N₂ has molar mass 28 (two N atoms), not 14.', 'You forgot to divide by the mass of the compound.', 'H₂SO₄ is dibasic: 1 mol of it neutralises 2 mol of NH₃.', 'Use 14 g of N per mol of NH₃, not 17 g (the whole NH₃).',
          'Only the {el} part of the precipitate counts, not its whole mass.', 'That is the silver part of the precipitate, not the halogen.', 'Only S (32) counts, not the whole SO₄ (96).'] } } }
  ]);
})();
