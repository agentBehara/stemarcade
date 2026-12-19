// Exam Drill chapter: Hydrocarbons (AP Inter 1st year chemistry / JEE Main). Original, generated from fact banks.
(function () {
  const hs = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 999983; return h; };
  const F = s => ({ h: s, k: 'c' + s, x: hs(s) + 0.5 });

  // alkene, Markovnikov product, anti-Markovnikov product, X2 adduct, alkane (X = halogen)
  const ADD = [
    ['CH₃CH=CH₂', 'CH₃CHXCH₃', 'CH₃CH₂CH₂X', 'CH₃CHXCH₂X', 'CH₃CH₂CH₃'],
    ['(CH₃)₂C=CH₂', '(CH₃)₃CX', '(CH₃)₂CHCH₂X', '(CH₃)₂CXCH₂X', '(CH₃)₂CHCH₃'],
    ['CH₃CH₂CH=CH₂', 'CH₃CH₂CHXCH₃', 'CH₃CH₂CH₂CH₂X', 'CH₃CH₂CHXCH₂X', 'CH₃CH₂CH₂CH₃'],
    ['(CH₃)₂C=CHCH₃', '(CH₃)₂CXCH₂CH₃', '(CH₃)₂CHCHXCH₃', '(CH₃)₂CXCHXCH₃', '(CH₃)₂CHCH₂CH₃'],
    ['C₆H₅CH=CH₂', 'C₆H₅CHXCH₃', 'C₆H₅CH₂CH₂X', 'C₆H₅CHXCH₂X', 'C₆H₅CH₂CH₃'],
    ['CH₂=C(CH₃)CH₂CH₃', '(CH₃)₂CXCH₂CH₃', 'XCH₂CH(CH₃)CH₂CH₃', 'XCH₂CX(CH₃)CH₂CH₃', '(CH₃)₂CHCH₂CH₃'],
    ['CH₃CH₂CH₂CH=CH₂', 'CH₃CH₂CH₂CHXCH₃', 'CH₃CH₂CH₂CH₂CH₂X', 'CH₃CH₂CH₂CHXCH₂X', 'CH₃CH₂CH₂CH₂CH₃']];

  // ozonolysis (O3 then Zn/H2O): alkene, carbons, answer, [[wrong, trap]...]
  const OZ = [
    ['CH₃CH=CHCH₃', 4, '2 CH₃CHO', [['2 CH₃COOH', 0], ['CH₃CH₂CHO + HCHO', 1], ['CH₃COCH₃ + HCHO', 2]]],
    ['CH₃CH=CH₂', 3, 'CH₃CHO + HCHO', [['CH₃COOH + HCOOH', 0], ['CH₃COCH₃', 2], ['2 CH₃CHO', 3]]],
    ['(CH₃)₂C=CH₂', 4, 'CH₃COCH₃ + HCHO', [['CH₃COCH₃ + HCOOH', 0], ['CH₃COCH₃ + CH₃CHO', 3], ['CH₃CH₂CHO + HCHO', 2]]],
    ['(CH₃)₂C=CHCH₃', 5, 'CH₃COCH₃ + CH₃CHO', [['CH₃COCH₃ + CH₃COOH', 0], ['CH₃CH₂CHO + CH₃CHO', 2], ['CH₃COCH₃ + HCHO', 3]]],
    ['(CH₃)₂C=C(CH₃)₂', 6, '2 CH₃COCH₃', [['2 CH₃CH₂CHO', 2], ['CH₃COCH₃ + CH₃CHO', 3], ['CH₃COCH₃ + HCHO', 3]]],
    ['CH₃CH₂CH=CH₂', 4, 'CH₃CH₂CHO + HCHO', [['CH₃CH₂COOH + HCOOH', 0], ['2 CH₃CHO', 1], ['CH₃COCH₃ + HCHO', 2]]],
    ['CH₃CH₂CH=CHCH₃', 5, 'CH₃CH₂CHO + CH₃CHO', [['CH₃CH₂COOH + CH₃COOH', 0], ['2 CH₃CHO', 3], ['CH₃COCH₃ + CH₃CHO', 2]]],
    ['C₆H₅CH=CH₂', 8, 'C₆H₅CHO + HCHO', [['C₆H₅COOH + HCOOH', 0], ['C₆H₅COCH₃', 2], ['C₆H₅CHO + CH₃CHO', 3]]],
    ['CH₂=CH₂', 2, '2 HCHO', [['2 HCOOH', 0], ['CH₃CHO', 1], ['HCHO', 3]]],
    ['CH₂=CHCH=CH₂', 4, '2 HCHO + OHC−CHO', [['2 HCOOH + HOOC−COOH', 0], ['2 CH₃CHO', 1], ['HCHO + CH₂=CHCHO', 4]]],
    ['(CH₃)₂C=CHCH₂CH₃', 6, 'CH₃COCH₃ + CH₃CH₂CHO', [['CH₃COCH₃ + CH₃CH₂COOH', 0], ['2 CH₃CH₂CHO', 2], ['CH₃COCH₃ + CH₃CHO', 3]]]];

  // geometrical isomers: formula, answer, stereo C=C count, all C=C count, symmetric ends
  const GEO = [
    ['CH₃CH=CHCH₃', 2, 1, 1, 0], ['CH₃CH=CHCH₂CH₃', 2, 1, 1, 0], ['ClCH=CHCl', 2, 1, 1, 0], ['CH₃CH=CHCl', 2, 1, 1, 0],
    ['C₆H₅CH=CHC₆H₅', 2, 1, 1, 0], ['HOOCCH=CHCOOH', 2, 1, 1, 0], ['CH₃CH=CHCH=CHCH₃', 3, 2, 2, 1],
    ['CH₃CH=CHCH=CHCH₂CH₃', 4, 2, 2, 0], ['CH₃CH=CHCH=CH₂', 2, 1, 2, 0], ['CH₃CH=CHCH=CHCH=CHCH₃', 6, 3, 3, 1],
    ['CH₃CH=CHCH=CHCH=CH₂', 4, 2, 3, 0], ['CH₃CH=CHCH=C(CH₃)₂', 2, 1, 2, 0]];
  // ethane conformations: kind index (1..4), answer, [[wrong, trap]...]
  const CONF = [[1, 60, [[0, 4], [180, 6], [120, 5]]], [2, 0, [[60, 3], [120, 5], [180, 3]]],
    [3, 60, [[120, 5], [180, 5], [360, 5]]], [4, 3, [[6, 7], [1, 7], [2, 7]]]];

  const TERM = ['HC≡CH', 'CH₃C≡CH', 'CH₃CH₂C≡CH', 'C₆H₅C≡CH', '(CH₃)₂CHC≡CH'];
  const INT = ['CH₃C≡CCH₃', 'CH₃C≡CCH₂CH₃', 'C₆H₅C≡CCH₃', 'CH₃CH₂C≡CCH₂CH₃'];
  const ENE = ['CH₃CH=CH₂', 'CH₂=CH₂', 'CH₃CH=CHCH₃'], ANE = ['CH₃CH₃', 'CH₃CH₂CH₃', 'CH₄'];
  const ARO = ['C₆H₆', 'C₅H₅⁻', 'C₇H₇⁺', 'C₃H₃⁺'];
  const NARO = [['C₅H₅⁺', 3], ['C₇H₇⁻', 3], ['C₃H₃⁻', 3], ['C₄H₄', 3], ['C₅H₆', 4], ['C₈H₈', 5]];

  // Wurtz / Kolbe / soda lime
  const WZ = [['CH₃I', 1, 'CH₃CH₃', 'I'], ['CH₃CH₂Br', 2, 'CH₃CH₂CH₂CH₃', 'Br'], ['CH₃CH₂I', 2, 'CH₃CH₂CH₂CH₃', 'I'], ['CH₃CH₂CH₂Br', 3, 'CH₃(CH₂)₄CH₃', 'Br'],
    ['(CH₃)₂CHBr', 3, '(CH₃)₂CHCH(CH₃)₂', 'Br'], ['CH₃CH₂CH₂CH₂Br', 4, 'CH₃(CH₂)₆CH₃', 'Br']];
  const KO = [['CH₃COONa', 2, 'CH₃CH₃', 'CH₄'], ['CH₃CH₂COONa', 3, 'CH₃CH₂CH₂CH₃', 'CH₃CH₃'], ['CH₃CH₂CH₂COONa', 4, 'CH₃(CH₂)₄CH₃', 'CH₃CH₂CH₃'],
    ['(CH₃)₂CHCOONa', 4, '(CH₃)₂CHCH(CH₃)₂', 'CH₃CH₂CH₃'], ['CH₃(CH₂)₃COONa', 5, 'CH₃(CH₂)₆CH₃', 'CH₃(CH₂)₂CH₃']];

  // directing groups: [group, category 0 = o/p activating, 1 = o/p deactivating (halogen), 2 = meta deactivating]
  const GRP = [['−OH', 0], ['−NH₂', 0], ['−OCH₃', 0], ['−CH₃', 0], ['−NHCOCH₃', 0], ['−C₂H₅', 0],
    ['−Cl', 1], ['−Br', 1], ['−I', 1], ['−F', 1],
    ['−NO₂', 2], ['−CHO', 2], ['−COOH', 2], ['−CN', 2], ['−SO₃H', 2], ['−COCH₃', 2], ['−COOCH₃', 2]];
  const DW = [
    { L: { en: 'ortho/para directing, activating', te: 'ఆర్థో/పారా నిర్దేశకం, సక్రియకారి', ta: 'ஆர்த்தோ/பாரா வழிநடத்தும், கிளர்வூட்டும்', kn: 'ಆರ್ಥೋ/ಪ್ಯಾರಾ ನಿರ್ದೇಶಕ, ಸಕ್ರಿಯಗೊಳಿಸುವ', ml: 'ഓർത്തോ/പാരാ നിർദ്ദേശകം, സജീവമാക്കുന്നത്' }, k: 'w-chc-opa', x: 1 },
    { L: { en: 'ortho/para directing, deactivating', te: 'ఆర్థో/పారా నిర్దేశకం, నిష్క్రియకారి', ta: 'ஆர்த்தோ/பாரா வழிநடத்தும், செயலிழக்கச் செய்யும்', kn: 'ಆರ್ಥೋ/ಪ್ಯಾರಾ ನಿರ್ದೇಶಕ, ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವ', ml: 'ഓർത്തോ/പാരാ നിർദ്ദേശകം, നിർജ്ജീവമാക്കുന്നത്' }, k: 'w-chc-opd', x: 2 },
    { L: { en: 'meta directing, deactivating', te: 'మెటా నిర్దేశకం, నిష్క్రియకారి', ta: 'மெட்டா வழிநடத்தும், செயலிழக்கச் செய்யும்', kn: 'ಮೆಟಾ ನಿರ್ದೇಶಕ, ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವ', ml: 'മെറ്റാ നിർദ്ദേശകം, നിർജ്ജീവമാക്കുന്നത്' }, k: 'w-chc-md', x: 3 },
    { L: { en: 'meta directing, activating', te: 'మెటా నిర్దేశకం, సక్రియకారి', ta: 'மெட்டா வழிநடத்தும், கிளர்வூட்டும்', kn: 'ಮೆಟಾ ನಿರ್ದೇಶಕ, ಸಕ್ರಿಯಗೊಳಿಸುವ', ml: 'മെറ്റാ നിർദ്ദേശകം, സജീവമാക്കുന്നത്' }, k: 'w-chc-ma', x: 4 }];

  DR.add('chc', { subj: 'chemistry', name: { en: 'Hydrocarbons' }, sub: { en: 'Markovnikov rule, ozonolysis, isomers and conformations, acidity of alkynes, aromaticity, Wurtz/Kolbe, directing groups' } }, [
    { id: 'chc1', type: 'mcq', make(r) {
        const [a, M, A, D, H] = r.pick(ADD), X = r.pick(['Br', 'Br', 'Cl', 'I']), per = r() < (X === 'Br' ? .5 : .35);
        const s = t => t.replace(/X/g, X), anti = per && X === 'Br';
        return { v: { a, X, perI: per ? 1 : 0, ruleI: anti ? 1 : 0 }, ans: F(s(anti ? A : M)),
          wr: [[F(s(anti ? M : A)), anti ? 0 : (per ? 2 : 1)], [F(s(D)), 3], [F(H), 4]] };
      },
      T: { en: { w: { per: ['', ' in the presence of a peroxide'], rule: ['Markovnikov addition: H goes to the C=C carbon with more H atoms (more stable carbocation)', 'peroxide effect (free-radical, anti-Markovnikov): Br goes to the C=C carbon with more H atoms'] },
        q: 'The major product of <b>{a}</b> + <b>H{X}</b>{per} is',
        s: '{rule}. Product: {ans}.',
        t: ['With HBr and a peroxide the addition is anti-Markovnikov (free radical): Br goes to the carbon with more H.', 'Without a peroxide, H adds to the carbon that already has more H (Markovnikov rule).', 'The peroxide effect works only with HBr; HCl and HI still follow Markovnikov\'s rule.',
          'That is the product of adding {X}₂, not H{X}.', 'That alkane needs H₂/Ni; H{X} adds H and {X}.'] } } },

    { id: 'chc2', type: 'mcq', make(r) {
        const [a, n, ans, wr] = r.pick(OZ);
        return { v: { a, n }, ans: F(ans), wr: wr.map(([s, t]) => [F(s), t]) };
      },
      T: { en: { q: 'Ozonolysis of <b>{a}</b> (O₃, then Zn/H₂O) gives',
        s: 'Cut each C=C and put =O on both carbons. A carbon with two alkyl groups gives a ketone, one with H gives an aldehyde (=CH₂ gives HCHO). Products: {ans}.',
        t: ['With Zn/H₂O (reductive work-up) the carbonyl compounds are not oxidised to acids.', 'Ozone cuts only the C=C bond; the carbon chain on each side stays whole.', 'A C=C carbon with two alkyl groups gives a ketone; one with an H gives an aldehyde.',
          'Count the carbons: the products together must have all {n} carbons of the alkene.', 'Ozone cuts both C=C bonds.'] } } },

    { id: 'chc3', type: 'num', make(r) {
        if (r() < .65) {
          const [f, a, ns, nc, sym] = r.pick(GEO), wr = [];
          if (sym) wr.push([2 ** ns, 0]);
          if (nc > ns) wr.push([2 ** nc, 1]);
          wr.push([ns, 2]);
          if (a === 2 && ns === 1) wr.push([4, 0]);
          return { v: { f, preI: 0, postI: 0 }, ans: a, wr };
        }
        const [k, a, wr] = r.pick(CONF);
        return { v: { f: 'CH₃−CH₃', preI: k, postI: k }, ans: a, wr: wr.slice() };
      },
      T: { en: { w: { pre: ['Total number of geometrical (cis/trans) isomers of ', 'In the staggered conformation of ', 'In the eclipsed conformation of ', 'In ', 'In '],
          post: ['?', ', the smallest dihedral angle (in degrees) between an H on one carbon and an H on the other is', ', the smallest dihedral angle (in degrees) between an H on one carbon and an H on the other is', ', the least rotation (in degrees) about the C–C bond that turns a staggered form into an eclipsed form is', ', how many staggered forms are met in one full 360° rotation about the C–C bond?'] },
        q: '{pre}<b>{f}</b>{post}',
        s: 'Each C=C with two different groups on each carbon can be cis or trans; identical end groups make some forms the same. In ethane the H atoms on one carbon are 120° apart: staggered (60° to the nearest H) and eclipsed (0°) forms alternate every 60°. Answer: {ans}.',
        t: ['The two ends are the same, so cis–trans and trans–cis are one molecule; 2ⁿ overcounts.', 'A C=C with two identical groups on one carbon (like =CH₂) cannot show cis/trans.', 'You counted double bonds, not isomers; each stereo C=C gives a cis and a trans form.',
          'In the eclipsed form the back H atoms lie right behind the front ones: dihedral angle 0°.', 'In the staggered form each back H sits midway between two front H atoms: 60° to the nearest.', 'The H atoms on each carbon are 120° apart, so staggered and eclipsed forms are only 60° apart.',
          'That is the angle to the farthest (anti) H atom, not the nearest one.', 'Staggered forms come every 120° (3 in a full turn); the eclipsed forms lie between them.'] } } },

    { id: 'chc4', type: 'mcq', make(r) {
        const m = r.int(0, 3);
        if (m < 3) return { v: { pI: m, exI: 0 }, ans: F(r.pick(TERM)), wr: [[F(r.pick(INT)), 0], [F(r.pick(ENE)), 1], [F(r.pick(ANE)), 2]] };
        const w = r.shuffle(NARO).slice(0, 3);
        return { v: { pI: 3, exI: 1 }, ans: F(r.pick(ARO)), wr: w.map(([s, t]) => [F(s), t]) };
      },
      T: { en: { w: { p: ['has the most acidic hydrogen?', 'reacts with sodamide (Na⁺NH₂⁻) to form a sodium salt?', 'gives a white precipitate with ammoniacal AgNO₃?', 'is aromatic? (All are cyclic species.)'],
          ex: ['Only H on a triple-bonded carbon (≡C–H, sp, 50% s-character) is acidic enough', 'Aromatic = cyclic, planar, fully conjugated, with 4n + 2 π electrons (2, 6, 10 …)'] },
        q: 'Which of these {p}',
        s: '{ex}. Answer: {ans}.',
        t: ['No H is on a triple-bonded carbon here: only a terminal ≡C–H is acidic.', 'sp² C–H (33% s-character) is much less acidic than sp C–H (50% s-character).', 'sp³ C–H (25% s-character) is the least acidic.',
          'It has 4n π electrons (4 or 8), not 4n + 2, so it is not aromatic.', 'One ring carbon is sp³ (CH₂), so the ring is not fully conjugated: not aromatic.', 'Cyclooctatetraene (8 π electrons) is tub-shaped, not planar: not aromatic.'] } } },

    { id: 'chc5', type: 'num', make(r) {
        const m = r.int(0, 2);
        if (m === 0) { const [f, n, p, X] = r.pick(WZ); return { v: { f, rI: 0, eq: '2 ' + f + ' + 2 Na → ' + p + ' + 2 Na' + X }, ans: 2 * n, wr: [[n, 0]] }; }
        const [f, c, p, h] = r.pick(KO);
        if (m === 1) return { v: { f, rI: 1, eq: '2 ' + f + ' + 2 H₂O → ' + p + ' + 2 CO₂ + H₂ + 2 NaOH' }, ans: 2 * (c - 1), wr: [[2 * c, 1], [c - 1, 0], [c, 1]] };
        return { v: { f, rI: 2, eq: f + ' + NaOH → ' + h + ' + Na₂CO₃' }, ans: c - 1, wr: [[c, 1], [2 * (c - 1), 2], [2 * c, 1]] };
      },
      T: { en: { w: { r: ['Wurtz reaction (Na, dry ether)', 'Kolbe electrolysis (its aqueous solution is electrolysed)', 'heating with soda lime (NaOH + CaO)'] },
        q: '<b>{f}</b> undergoes {r}. How many carbon atoms are in the hydrocarbon formed?',
        s: '{eq}. Answer: {ans}.',
        t: ['Two alkyl groups join (R–R), so the carbon count of R is doubled.', 'The –COONa carbon leaves as CO₂ (or Na₂CO₃); it is not in the hydrocarbon.', 'Soda lime only removes CO₂ (R–COONa → R–H); joining of two R groups happens in Kolbe electrolysis.'] } } },

    { id: 'chc6', type: 'mcq', make(r) {
        const [g, c] = r.pick(GRP);
        const wr = c === 0 ? [[DW[1], 3], [DW[2], 0], [DW[3], 4]] : c === 1 ? [[DW[0], 2], [DW[2], 0], [DW[3], 4]] : [[DW[0], 1], [DW[1], 1], [DW[3], 4]];
        return { v: { g, exI: c }, ans: DW[c], wr };
      },
      T: { en: { w: { ex: ['It pushes electrons into the ring (+R or +I), so ortho and para positions get richer and the ring is activated', 'A halogen pulls electrons by −I (deactivates) but its lone pairs (+R) still direct ortho/para', 'It pulls electrons out of the ring (−R, −I); ortho and para lose the most, so attack goes to meta'] },
        q: 'In electrophilic substitution of <b>C₆H₅{g}</b>, the group <b>{g}</b> is',
        s: '{ex}. Answer: {ans}.',
        t: ['Groups with a lone pair on the atom joined to the ring (and alkyl groups) direct ortho/para.', 'Groups whose ring-joined atom has a multiple bond to an electronegative atom pull electrons out and direct meta.', 'Halogens are the exception: strong −I deactivates the ring, but their lone pairs direct ortho/para.',
          'This group gives electrons to the ring (+R or +I), so it activates it.', 'Meta-directing groups always deactivate the ring.'] } } }
  ]);
})();
