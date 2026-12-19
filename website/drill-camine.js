// Exam Drill chapter: Amines and other Nitrogen Compounds (AP Inter 2nd year chemistry / JEE Main). Fact banks, fresh picks each time.
(function () {
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const F = h => ({ h, k: 'c' + h, x: hash(h) });
  const wr3 = list => list.map(([h, t]) => [F(h), t]);

  // word options for the Hinsberg test
  const HW = [
    { L: { en: 'Forms a sulphonamide that dissolves in alkali', te: 'క్షారంలో కరిగే సల్ఫోనమైడ్ ఏర్పడుతుంది', ta: 'காரத்தில் கரையும் சல்போனமைடு உருவாகும்', kn: 'ಕ್ಷಾರದಲ್ಲಿ ಕರಗುವ ಸಲ್ಫೋನಮೈಡ್ ಉಂಟಾಗುತ್ತದೆ', ml: 'ആൽക്കലിയിൽ ലയിക്കുന്ന സൾഫോണമൈഡ് ഉണ്ടാകുന്നു' }, k: 'w-hsol', x: 1 },
    { L: { en: 'Forms a sulphonamide that does not dissolve in alkali', te: 'క్షారంలో కరగని సల్ఫోనమైడ్ ఏర్పడుతుంది', ta: 'காரத்தில் கரையாத சல்போனமைடு உருவாகும்', kn: 'ಕ್ಷಾರದಲ್ಲಿ ಕರಗದ ಸಲ್ಫೋನಮೈಡ್ ಉಂಟಾಗುತ್ತದೆ', ml: 'ആൽക്കലിയിൽ ലയിക്കാത്ത സൾഫോണമൈഡ് ഉണ്ടാകുന്നു' }, k: 'w-hins', x: 2 },
    { L: { en: 'Does not react', te: 'చర్య జరపదు', ta: 'வினைபுரியாது', kn: 'ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ', ml: 'പ്രവർത്തിക്കുന്നില്ല' }, k: 'w-hno', x: 3 },
    { L: { en: 'Gives off nitrogen gas', te: 'నైట్రోజన్ వాయువు విడుదల అవుతుంది', ta: 'நைட்ரஜன் வாயு வெளியேறும்', kn: 'ನೈಟ್ರೋಜನ್ ಅನಿಲ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ', ml: 'നൈട്രജൻ വാതകം പുറത്തുവരുന്നു' }, k: 'w-hn2', x: 4 }];

  const AM = [
    ['CH₃NH₂', 'CH₃CH₂NH₂', 'C₆H₅NH₂', '(CH₃)₃CNH₂', '(CH₃)₂CHNH₂', 'C₆H₅CH₂NH₂'],
    ['(CH₃)₂NH', 'CH₃NHCH₂CH₃', 'C₆H₅NHCH₃', '(C₂H₅)₂NH'],
    ['(CH₃)₃N', '(C₂H₅)₃N', 'C₆H₅N(CH₃)₂', '(CH₃)₂NCH₂CH₃'],
    ['(CH₃)₄N⁺Cl⁻', '(C₂H₅)₄N⁺I⁻', 'C₆H₅N(CH₃)₃⁺Br⁻']];
  // basicity series, strongest base first: [list, phase word, why word, trap rule]
  const BS = [
    [['(CH₃)₂NH', 'CH₃NH₂', '(CH₃)₃N', 'NH₃'], 0, 0],
    [['(C₂H₅)₂NH', '(C₂H₅)₃N', 'C₂H₅NH₂', 'NH₃'], 0, 0],
    [['(CH₃)₃N', '(CH₃)₂NH', 'CH₃NH₂', 'NH₃'], 1, 1],
    [['NH₃', 'p-CH₃C₆H₄NH₂', 'C₆H₅NH₂', 'p-O₂NC₆H₄NH₂'], 0, 2]];
  const HIN = [['CH₃NH₂', 'CH₃CH₂NH₂', 'C₆H₅NH₂', '(CH₃)₂CHNH₂', 'C₆H₅CH₂NH₂'], ['(CH₃)₂NH', '(C₂H₅)₂NH', 'C₆H₅NHCH₃', 'CH₃NHCH₂CH₃'], ['(CH₃)₃N', '(C₂H₅)₃N', 'C₆H₅N(CH₃)₂']];
  // Hoffmann bromamide: amide, C in amide, amine, same-C amine, nitrile, acid
  const HO = [
    ['CH₃CONH₂', 2, 'CH₃NH₂', 'CH₃CH₂NH₂', 'CH₃CN', 'CH₃COOH'],
    ['CH₃CH₂CONH₂', 3, 'CH₃CH₂NH₂', 'CH₃CH₂CH₂NH₂', 'CH₃CH₂CN', 'CH₃CH₂COOH'],
    ['C₆H₅CONH₂', 7, 'C₆H₅NH₂', 'C₆H₅CH₂NH₂', 'C₆H₅CN', 'C₆H₅COOH'],
    ['CH₃CH₂CH₂CONH₂', 4, 'CH₃CH₂CH₂NH₂', 'CH₃CH₂CH₂CH₂NH₂', 'CH₃CH₂CH₂CN', 'CH₃CH₂CH₂COOH'],
    ['(CH₃)₂CHCONH₂', 4, '(CH₃)₂CHNH₂', '(CH₃)₂CHCH₂NH₂', '(CH₃)₂CHCN', '(CH₃)₂CHCOOH'],
    ['C₆H₅CH₂CONH₂', 8, 'C₆H₅CH₂NH₂', 'C₆H₅CH₂CH₂NH₂', 'C₆H₅CH₂CN', 'C₆H₅CH₂COOH']];
  const GOOD = ['CH₃NH₂', 'CH₃CH₂NH₂', 'CH₃CH₂CH₂NH₂', 'C₆H₅CH₂NH₂', 'CH₃CH₂CH₂CH₂NH₂'];
  const BAD = [['C₆H₅NH₂', 'p-CH₃C₆H₄NH₂', 'p-ClC₆H₄NH₂'], ['(CH₃)₂NH', '(C₂H₅)₂NH', 'CH₃NHCH₂CH₃'], ['(CH₃)₃N', '(C₂H₅)₃N']];
  // diazonium and cyanide/isocyanide: [substrate, reagent, why, answer, wrongs]
  const DZ = 'C₆H₅N₂⁺Cl⁻';
  const DN = [
    [DZ, 'CuCl / HCl', 0, 'C₆H₅Cl', [['C₆H₅OH', 0], ['C₆H₆', 0], ['C₆H₅I', 0]]],
    [DZ, 'CuBr / HBr', 0, 'C₆H₅Br', [['C₆H₅Cl', 0], ['C₆H₅OH', 0], ['C₆H₆', 0]]],
    [DZ, 'CuCN / KCN', 0, 'C₆H₅CN', [['C₆H₅NC', 2], ['C₆H₅Cl', 0], ['C₆H₅OH', 0]]],
    [DZ, 'KI', 0, 'C₆H₅I', [['C₆H₅Cl', 0], ['C₆H₅OH', 0], ['C₆H₆', 0]]],
    [DZ, 'H₂O, Δ', 0, 'C₆H₅OH', [['C₆H₆', 0], ['C₆H₅Cl', 0], ['C₆H₅NH₂', 0]]],
    [DZ, 'H₃PO₂ + H₂O', 0, 'C₆H₆', [['C₆H₅OH', 0], ['C₆H₅NH₂', 0], ['C₆H₅Cl', 0]]],
    [DZ, '(i) HBF₄ (ii) Δ', 0, 'C₆H₅F', [['C₆H₅OH', 0], ['C₆H₅Cl', 0], ['C₆H₆', 0]]],
    [DZ, 'C₆H₅OH, OH⁻', 1, 'p-HOC₆H₄N=NC₆H₅', [['C₆H₅OC₆H₅', 1], ['m-HOC₆H₄N=NC₆H₅', 1], ['p-HOC₆H₄C₆H₅', 1]]],
    [DZ, 'C₆H₅NH₂, H⁺', 1, 'p-H₂NC₆H₄N=NC₆H₅', [['C₆H₅NHC₆H₅', 1], ['m-H₂NC₆H₄N=NC₆H₅', 1], ['p-H₂NC₆H₄C₆H₅', 1]]],
    ['CH₃CH₂Br', 'KCN', 2, 'CH₃CH₂CN', [['CH₃CH₂NC', 3], ['CH₃CH₂CH₂NH₂', 4], ['CH₃CH₂NHCH₃', 4]]],
    ['CH₃CH₂Br', 'AgCN', 2, 'CH₃CH₂NC', [['CH₃CH₂CN', 3], ['CH₃CH₂NHCH₃', 4], ['CH₃CH₂CH₂NH₂', 4]]],
    ['C₆H₅NH₂', 'CHCl₃ + KOH (C₂H₅OH), Δ', 2, 'C₆H₅NC', [['C₆H₅CN', 2], ['C₆H₅NHCH₃', 5], ['C₆H₅Cl', 5]]],
    ['CH₃NH₂', 'CHCl₃ + KOH (C₂H₅OH), Δ', 2, 'CH₃NC', [['CH₃CN', 2], ['CH₃NHCH₃', 5], ['CH₃Cl', 5]]],
    ['CH₃CN', 'H₂ / Ni', 2, 'CH₃CH₂NH₂', [['CH₃NHCH₃', 4], ['CH₃NH₂', 4], ['CH₃COOH', 6]]],
    ['CH₃NC', 'H₂ / Ni', 2, 'CH₃NHCH₃', [['CH₃CH₂NH₂', 4], ['CH₃NH₂', 4], ['CH₃CONH₂', 6]]]];

  DR.add('camine', { subj: 'chemistry', name: { en: 'Amines and other Nitrogen Compounds' }, sub: { en: '1°/2°/3° amines, basicity order, Hinsberg test, Hoffmann bromamide, Gabriel synthesis, diazonium salts, cyanides and isocyanides' } }, [
    { id: 'camine1', type: 'mcq', make(r) {
        const c = r.int(0, 2);
        return { v: { clsI: c }, ans: F(r.pick(AM[c])), wr: [0, 1, 2, 3].filter(i => i !== c).map(i => [F(r.pick(AM[i])), i]) };
      },
      T: { en: { w: { cls: ['primary (1°)', 'secondary (2°)', 'tertiary (3°)'] },
        q: 'Which of these is a <b>{cls}</b> amine?',
        s: 'Count the alkyl or aryl groups on the nitrogen (not on carbon): one → 1°, two → 2°, three → 3°; four, with a positive charge → quaternary ammonium salt. {ans} is the {cls} amine.',
        t: ['That one is 1°: N carries only one alkyl/aryl group (a branched group still counts as one).', 'That one is 2°: N carries two alkyl/aryl groups.', 'That one is 3°: N carries three alkyl/aryl groups and no H.', 'That is a quaternary ammonium salt: four groups on N and no lone pair; it is not an amine.'] } } },

    { id: 'camine2', type: 'mcq', make(r) {
        const si = r.int(0, 3), [L, ph, y] = BS[si], e = r.int(0, 1), o = r.shuffle(L), a = e ? L[3] : L[0];
        const trap = w => si === 3 ? (w === 'NH₃' || a === 'NH₃' ? 3 : 4) : si;
        return { v: { extI: e, phI: ph, whyI: y, ord: L.join(' > ') }, ans: F(a), wr: o.filter(x => x !== a).map(x => [F(x), trap(x)]) };
      },
      T: { en: { w: { ext: ['strongest', 'weakest'], ph: ['aqueous solution', 'the gas phase'], why: ['In water, the +I effect, H-bonding (solvation) of the ammonium ion and crowding together decide the order.', 'In the gas phase there is no solvation, so only the +I effect counts: more alkyl groups, stronger base.', 'In aryl amines the N lone pair is delocalised into the ring; –CH₃ raises and –NO₂ lowers the basicity.'] },
        q: 'Which is the <b>{ext}</b> base in <b>{ph}</b>?',
        s: '{why} Order: {ord}. Answer: {ans}.',
        t: ['In water the order for methylamines is 2° > 1° > 3° > NH₃: solvation matters, not just the +I effect.', 'In water the order for ethylamines is 2° > 3° > 1° > NH₃.', 'In the gas phase only the +I effect counts: 3° > 2° > 1° > NH₃.', 'Aryl amines are weaker bases than NH₃: the N lone pair is delocalised into the benzene ring.', '–CH₃ releases electrons and raises basicity; –NO₂ withdraws them and lowers it.'] } } },

    { id: 'camine3', type: 'mcq', make(r) {
        const c = r.int(0, 2);
        return { v: { am: r.pick(HIN[c]), clsI: c }, ans: HW[c], wr: [0, 1, 2, 3].filter(i => i !== c).map(i => [HW[i], i]) };
      },
      T: { en: { w: { cls: ['a 1° amine', 'a 2° amine', 'a 3° amine'] },
        q: 'What happens when <b>{am}</b> is treated with Hinsberg reagent (C₆H₅SO₂Cl)?',
        s: '1° amine → RNHSO₂C₆H₅ (acidic N–H left, dissolves in alkali); 2° amine → R₂NSO₂C₆H₅ (no N–H, insoluble in alkali); 3° amine → no H on N, no reaction. {am} is {cls}, so: {ans}.',
        t: ['An alkali-soluble product needs an acidic H left on the N of the sulphonamide; only 1° amines give that.', 'An alkali-insoluble sulphonamide is the result for 2° amines (no H left on N).', 'Only 3° amines (no H on N) fail to react with C₆H₅SO₂Cl.', 'Nitrogen gas comes from 1° aliphatic amines with nitrous acid (HNO₂), not with Hinsberg reagent.'] } } },

    { id: 'camine4', type: 'mcq', make(r) {
        const [s, n, a, same, cn, acid] = r.pick(HO);
        return { v: { sub: s, n, m: n - 1 }, ans: F(a), wr: [[F(same), 0], [F(cn), 1], [F(acid), 2]] };
      },
      T: { en: { q: 'What is the main product when <b>{sub}</b> is warmed with <b>Br₂ + NaOH</b>?',
        s: 'Hoffmann bromamide degradation: RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O. The C=O carbon is lost, so {n} C → {m} C: {ans}.',
        t: ['Hoffmann bromamide removes one carbon; an amine with the same carbon count comes from LiAlH₄ reduction of the amide.', 'The nitrile comes from dehydration of the amide (P₂O₅), not from Br₂ + NaOH.', 'That is the hydrolysis product of the amide; Br₂ + NaOH gives an amine.'] } } },

    { id: 'camine5', type: 'mcq', make(r) {
        if (r() < 0.6) {
          return { v: { qqI: 0 }, ans: F(r.pick(GOOD)), wr: [[F(r.pick(BAD[0])), 1], [F(r.pick(BAD[1])), 0], [F(r.pick(BAD[2])), 0]] };
        }
        const b = r.int(0, 2), g = r.shuffle(GOOD).slice(0, 3);
        return { v: { qqI: 1 }, ans: F(r.pick(BAD[b])), wr: g.map(x => [F(x), 2]) };
      },
      T: { en: { w: { qq: ['Which amine CAN be prepared by Gabriel phthalimide synthesis?', 'Which amine CANNOT be prepared by Gabriel phthalimide synthesis?'] },
        q: '{qq}',
        s: 'Gabriel synthesis: potassium phthalimide + R–X (SN2) → N-alkylphthalimide; hydrolysis → R–NH₂. It gives only 1° alkyl amines: no 2° or 3° amines, and aryl halides do not undergo this substitution. Answer: {ans}.',
        t: ['Gabriel synthesis gives only 1° amines; 2° and 3° amines cannot be made this way.', 'Aryl amines like aniline cannot be made: aryl halides do not undergo SN2 with the phthalimide anion.', 'This 1° alkyl amine is made easily: its alkyl halide reacts with potassium phthalimide, then hydrolysis.'] } } },

    { id: 'camine6', type: 'mcq', make(r) {
        const [s, rg, y, a, w] = r.pick(DN);
        return { v: { sub: s, rg, whyI: y }, ans: F(a), wr: wr3(w) };
      },
      T: { en: { w: { why: ['The diazonium group leaves as N₂ and is replaced by the group the reagent supplies: CuCl → Cl, CuBr → Br, CuCN → CN, KI → I, H₂O → OH, H₃PO₂ → H, HBF₄ then heat → F.', 'Coupling: the diazonium ion attacks the para position of phenol (alkaline) or aniline (mildly acidic); –N=N– is kept, giving a coloured azo dye.', 'KCN gives cyanides R–C≡N and AgCN gives isocyanides R–N≡C; 1° amines with CHCl₃/KOH give isocyanides; reduction: R–CN → RCH₂NH₂ (1°), R–NC → RNHCH₃ (2°).'] },
        q: 'What is the main organic product when <b>{sub}</b> reacts with <b>{rg}</b>?',
        s: '{why} Product: {ans}.',
        t: ['Match the reagent: N₂ leaves and the group supplied by that reagent takes its place.', 'In coupling N₂ is not lost: the –N=N– link joins the para position of the phenol or aniline ring.', 'Cyanide is R–C≡N (bonded through C); isocyanide is R–N≡C (bonded through N).', 'KCN (ionic) attacks through C and gives the cyanide; AgCN (covalent) attacks through N and gives the isocyanide.', 'Reduction: cyanides give 1° amines (RCH₂NH₂); isocyanides give 2° amines (RNHCH₃).', 'Carbylamine reaction: a 1° amine with CHCl₃ and KOH gives the isocyanide R–N≡C.', 'H₂/Ni reduces the C≡N or N≡C group; it does not hydrolyse it to an acid or amide.'] } } }
  ]);
})();
