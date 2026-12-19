// Exam Drill chapter: Group 14 Elements, the Carbon family (AP Inter 1st year chemistry / JEE Main). Questions are generated from fact banks.
(function () {
  let nx = 1; const R = {};
  const f = h => R['f' + h] || (R['f' + h] = { h, k: 'cb14-' + h, x: nx++ });
  const wd = (k, L) => R['w' + k] || (R['w' + k] = { L, k: 'cb14-w-' + k, x: nx++ });

  // ---------- 1. hybridisation ----------
  // [central atom, species (index into SPN), electron domains]
  const SPN = ['diamond', 'graphite', 'fullerene C₆₀', 'CO₂', 'CO', 'CO₃²⁻', 'SiO₂ (quartz)', 'SiCl₄', 'SiO₄⁴⁻', '[SiF₆]²⁻', 'SiC (carborundum)', '(CH₃)₂SiCl₂', 'HCN'];
  const HY = [['C', 0, 4], ['C', 1, 3], ['C', 2, 3], ['C', 3, 2], ['C', 4, 2], ['C', 5, 3], ['Si', 6, 4], ['Si', 7, 4], ['Si', 8, 4], ['Si', 9, 6], ['Si', 10, 4], ['Si', 11, 4], ['C', 12, 2]];
  const HL = ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²'].map(h => f(h));

  // ---------- 2. oxides ----------
  const OXF = ['CO', 'CO₂', 'SiO₂', 'PbO₂'];
  const OXP = [['forms a stable complex with haemoglobin, so it is very poisonous', 0], ['is used in solid form as "dry ice"', 1], ['is a neutral oxide', 0],
    ['is used as a reducing agent in the extraction of iron', 0], ['acts as a ligand in metal carbonyls such as Ni(CO)₄', 0], ['turns lime water milky', 1],
    ['is taken in by green plants for photosynthesis', 1], ['is a three-dimensional network solid (as in quartz)', 2], ['is a strong oxidising agent', 3], ['is amphoteric', 3]];
  const OXD = ['CO: neutral, very poisonous gas; a good reducing agent and a ligand (metal carbonyls).', 'CO₂: acidic gas; turns lime water milky, solid form is dry ice, used in photosynthesis.',
    'SiO₂: acidic, giant covalent 3-D network solid (quartz, sand).', 'PbO₂: amphoteric and a strong oxidising agent, since Pb⁴⁺ readily becomes the more stable Pb²⁺.'];

  // ---------- 3, 4. silicates and silicones ----------
  const ST = ['ortho', 'pyro', 'cyclic', 'single-chain', 'sheet (two-dimensional)', 'three-dimensional'];
  const SN = [0, 1, 2, 2, 3, 4];
  const SU = ['SiO₄⁴⁻', 'Si₂O₇⁶⁻', '(SiO₃)ₙ²ⁿ⁻', '(SiO₃)ₙ²ⁿ⁻', '(Si₂O₅)ₙ²ⁿ⁻', 'SiO₂'];
  const SEX = ['Orthosilicates have separate SiO₄⁴⁻ units: no O is shared.', 'In pyrosilicates two tetrahedra share one O: Si₂O₇⁶⁻.', 'In cyclic silicates each tetrahedron shares 2 O: (SiO₃)ₙ²ⁿ⁻.',
    'In single chains each tetrahedron shares 2 O: (SiO₃)ₙ²ⁿ⁻.', 'In sheets each tetrahedron shares 3 O: (Si₂O₅)ₙ²ⁿ⁻.', 'In three-dimensional silicates (quartz, feldspar, zeolites) all 4 O are shared: SiO₂.'];
  const SIL = ['(CH₃)₃SiCl', '(CH₃)₂SiCl₂', 'CH₃SiCl₃', 'SiCl₄'];
  const SILQ = ['Hydrolysis of which chlorosilane, followed by condensation, gives <b>long straight-chain</b> silicones?', 'Which chlorosilane is used to <b>block the ends</b> of silicone chains?', 'Hydrolysis of which chlorosilane gives <b>cross-linked</b> silicones?'];
  const SILX = ['(CH₃)₂SiCl₂ has 2 Cl: hydrolysis gives (CH₃)₂Si(OH)₂, which condenses into long chains.', '(CH₃)₃SiCl has only 1 Cl (one OH after hydrolysis), so it caps the chain end.', 'CH₃SiCl₃ has 3 Cl (three OH), so it joins chains into a cross-linked network.'];

  // ---------- 5. trends ----------
  const TRD = [
    { p: 'strongest tendency for catenation', sp: ['C', 'Si', 'Ge', 'Sn'], a: 0, wr: [[3, 0], [2, 1], [1, 2]], tr: 'C–C bonds are very strong, so catenation is C ≫ Si > Ge ≈ Sn; Pb shows almost none.', rv: 'Reversed: Sn shows very little catenation; it decreases down the group.', sx: 'Si catenates far less than C: Si–Si bonds are much weaker than C–C bonds.' },
    { p: 'weakest tendency for catenation', sp: ['Si', 'Ge', 'Sn', 'Pb'], a: 3, wr: [[0, 0], [1, 1], [2, 1]], tr: 'C–C bonds are very strong, so catenation is C ≫ Si > Ge ≈ Sn; Pb shows almost none.', rv: 'Reversed: Si catenates the most among these.', sx: '' },
    { p: 'most stable +2 oxidation state', sp: ['Si', 'Ge', 'Sn', 'Pb'], a: 3, wr: [[0, 0], [1, 1], [2, 2]], tr: 'Inert pair effect: down the group the ns² pair takes less part in bonding, so +2 becomes more stable. Pb²⁺ is more stable than Pb⁴⁺.', rv: 'Reversed: Si is almost always +4.', sx: 'Sn²⁺ exists, but it is a reducing agent (it changes to Sn⁴⁺); +2 is most stable for Pb.' },
    { p: 'most stable +4 oxidation state', sp: ['Si', 'Ge', 'Sn', 'Pb'], a: 0, wr: [[3, 0], [1, 1], [2, 1]], tr: 'Stability of +4 decreases down the group (inert pair effect). Si(IV) is very stable, while Pb(IV) compounds are oxidising agents.', rv: 'Reversed: for Pb, +2 is more stable than +4.', sx: '' },
    { p: 'strongest oxidising power', sp: ['CO₂', 'SiO₂', 'SnO₂', 'PbO₂'], a: 3, wr: [[0, 0], [1, 1], [2, 2]], tr: 'Pb(IV) readily changes to the more stable Pb(II) (inert pair effect), so PbO₂ is a strong oxidising agent.', rv: 'Reversed: +4 is the stable state of carbon, so CO₂ is not an oxidising agent here.', sx: 'For tin, +4 is more stable than +2, so SnO₂ is not a good oxidising agent.' },
    { p: 'greatest ability to form pπ–pπ multiple bonds', sp: ['C', 'Si', 'Ge', 'Sn'], a: 0, wr: [[3, 0], [2, 1], [1, 2]], tr: 'Only small C forms strong pπ–pπ bonds (C=C, C≡C, C=O); larger atoms give poor sideways overlap.', rv: 'Reversed: Sn is the largest here, with the poorest sideways overlap.', sx: 'Si is too large for good pπ–pπ overlap: SiO₂ has only Si–O single bonds, unlike O=C=O.' }
  ];

  // ---------- 6. allotropes and materials ----------
  const MAT = [
    wd('diamond', { en: 'diamond', te: 'వజ్రం', ta: 'வைரம்', kn: 'ವಜ್ರ', ml: 'വജ്രം' }),
    wd('graphite', { en: 'graphite', te: 'గ్రాఫైట్', ta: 'கிராஃபைட்', kn: 'ಗ್ರಾಫೈಟ್', ml: 'ഗ്രാഫൈറ്റ്' }),
    wd('fullerene', { en: 'fullerene (C₆₀)', te: 'ఫుల్లరీన్ (C₆₀)', ta: 'ஃபுல்லரீன் (C₆₀)', kn: 'ಫುಲ್ಲರೀನ್ (C₆₀)', ml: 'ഫുള്ളറീൻ (C₆₀)' }),
    wd('zeolite', { en: 'zeolites', te: 'జియోలైట్లు', ta: 'ஜியோலைட்டுகள்', kn: 'ಜಿಯೋಲೈಟ್‌ಗಳು', ml: 'സിയോലൈറ്റുകൾ' }),
    wd('silicone', { en: 'silicones', te: 'సిలికోన్‌లు', ta: 'சிலிகோன்கள்', kn: 'ಸಿಲಿಕೋನ್‌ಗಳು', ml: 'സിലിക്കോണുകൾ' }),
    wd('quartz', { en: 'quartz (SiO₂)', te: 'క్వార్ట్జ్ (SiO₂)', ta: 'குவார்ட்ஸ் (SiO₂)', kn: 'ಕ್ವಾರ್ಟ್ಜ್ (SiO₂)', ml: 'ക്വാർട്സ് (SiO₂)' })
  ];
  const MP = [['conducts electricity well', 1], ['is the hardest natural substance, used to sharpen hard tools', 0], ['is used as a dry lubricant in machines running hot', 1],
    ['is made of cage-shaped molecules like a soccer ball', 2], ['(as ZSM-5) converts alcohols directly into gasoline', 3], ['is used to soften hard water by ion exchange', 3],
    ['is water-repellent and used in sealants and electrical insulators', 4], ['is used as a piezoelectric material', 5], ['is a carbon allotrope in which each C is sp³-bonded to 4 other C atoms', 0],
    ['is used for electrodes in batteries and industrial electrolysis', 1]];
  const MD = ['Diamond: each C is sp³-bonded in a rigid 3-D network; hardest natural substance, does not conduct.', 'Graphite: layers of sp² carbon with free electrons; conducts, layers slip (lubricant), used for electrodes.',
    'Fullerene C₆₀: cage-shaped (soccer-ball) molecules of sp² carbon.', 'Zeolites: porous aluminosilicates; ZSM-5 is a catalyst, hydrated zeolites are ion exchangers for hard water.',
    'Silicones: (R₂SiO)ₙ polymers; water-repellent, heat-stable, used in sealants and insulators.', 'Quartz: crystalline SiO₂ network; used as a piezoelectric material.'];

  const cb14 = [
    { id: 'cb141', type: 'mcq', make(r) {
        const [c, s, n] = r.pick(HY), a = n - 2;
        const w = a === 4 ? [1, 2, 3] : r.shuffle([0, 1, 2, 3, 4].filter(j => j !== a)).slice(0, 3);
        return { v: { c, spI: s, n }, ans: HL[a], wr: w.map(j => [HL[j], j]) };
      },
      T: { en: { w: { sp: SPN },
        q: 'What is the hybridisation of <b>{c}</b> in <b>{sp}</b>?',
        s: 'Count electron domains around {c}: σ bonds + lone pairs (π bonds do not count). {c} in {sp} has {n} → {ans}.',
        t: ['sp means 2 electron domains (σ bonds + lone pairs); {c} here has {n}.', 'sp² means 3 electron domains; {c} here has {n}.', 'sp³ means 4 electron domains; {c} here has {n}.', 'sp³d means 5 electron domains; {c} here has {n}.', 'sp³d² means 6 electron domains; {c} here has {n}.'] } } },

    { id: 'cb142', type: 'mcq', make(r) {
        const i = r.int(0, OXP.length - 1), a = OXP[i][1];
        return { v: { pI: i, dI: a }, ans: f(OXF[a]), wr: [0, 1, 2, 3].filter(j => j !== a).map(j => [f(OXF[j]), j]) };
      },
      T: { en: { w: { p: OXP.map(e => e[0]), d: OXD },
        q: 'Which of these oxides <b>{p}</b>?',
        s: '{d} Answer: {ans}.',
        t: OXD } } },

    { id: 'cb143', type: 'num', make(r) {
        const i = r.int(0, ST.length - 1), a = SN[i];
        const vals = r.shuffle([0, 1, 2, 3, 4].filter(x => x !== a)).slice(0, 3);
        const nm = x => x === 2 ? r.pick([2, 3]) : SN.indexOf(x);
        const ws = vals.map(nm);
        return { v: { tyI: i, exI: i, t0I: ws[0], t1I: ws[1], t2I: ws[2] }, ans: a, wr: vals.map((x, k) => [x, k]) };
      },
      T: { en: { w: { ty: ST, ex: SEX, t0: ST, t1: ST, t2: ST },
        q: 'In <b>{ty}</b> silicates, how many O atoms of each SiO₄⁴⁻ tetrahedron are shared with other tetrahedra?',
        s: '{ex} Shared O per tetrahedron = {ans}.',
        t: ['That number is for {t0} silicates.', 'That number is for {t1} silicates.', 'That number is for {t2} silicates.'] } } },

    { id: 'cb144', type: 'mcq', make(r) {
        if (r() < 0.6) {
          const i = r.int(0, ST.length - 1), U = [0, 1, 3, 4, 5];
          const w = r.shuffle(U.filter(j => SU[j] !== SU[i])).slice(0, 3);
          return { v: { pI: i, exI: i, s0I: w[0], s1I: w[1], s2I: w[2] }, ans: f(SU[i]), wr: w.map((j, k) => [f(SU[j]), k]) };
        }
        const i = r.int(0, 2), a = [1, 0, 2][i];
        return { v: { pI: ST.length + i, exI: ST.length + i, s0I: 0, s1I: 0, s2I: 0 }, ans: f(SIL[a]), wr: [0, 1, 2, 3].filter(j => j !== a).map(j => [f(SIL[j]), 3 + j]) };
      },
      T: { en: { w: { p: ST.map(t => 'What is the repeating unit of <b>' + t + '</b> silicates?').concat(SILQ), ex: SEX.concat(SILX), s0: ST, s1: ST, s2: ST },
        q: '{p}',
        s: '{ex} Answer: {ans}.',
        t: ['That is the unit of {s0} silicates.', 'That is the unit of {s1} silicates.', 'That is the unit of {s2} silicates.',
          '(CH₃)₃SiCl has only one Cl: it only caps (ends) a chain.', '(CH₃)₂SiCl₂ has two Cl: it gives long straight chains.', 'CH₃SiCl₃ has three Cl: it gives cross-linked silicones.', 'SiCl₄ has no Si–C bond; its hydrolysis gives silica, not a silicone.'] } } },

    { id: 'cb145', type: 'mcq', make(r) {
        const i = r.int(0, TRD.length - 1), e = TRD[i];
        return { v: { pI: i, trI: i, rvI: i, sxI: i }, ans: f(e.sp[e.a]), wr: e.wr.map(([j, t]) => [f(e.sp[j]), t]) };
      },
      T: { en: { w: { p: TRD.map(e => e.p), tr: TRD.map(e => e.tr), rv: TRD.map(e => e.rv), sx: TRD.map(e => e.sx) },
        q: 'Which of these has the <b>{p}</b>?',
        s: '{tr} Answer: {ans}.',
        t: ['{rv}', 'A middle member is not the extreme here; check the order in the solution.', '{sx}'] } } },

    { id: 'cb146', type: 'mcq', make(r) {
        const i = r.int(0, MP.length - 1), a = MP[i][1];
        const w = r.shuffle([0, 1, 2, 3, 4, 5].filter(j => j !== a)).slice(0, 3);
        return { v: { pI: i, dI: a }, ans: MAT[a], wr: w.map(j => [MAT[j], j]) };
      },
      T: { en: { w: { p: MP.map(e => e[0]), d: MD },
        q: 'Which of these <b>{p}</b>?',
        s: '{d}',
        t: MD } } }
  ];
  DR.add('cb14', { subj: 'chemistry', name: { en: 'Group 14: Carbon Family' }, sub: { en: 'Allotropes, CO and CO₂, silicates, silicones, zeolites, catenation, inert pair effect' } }, cb14);
})();
