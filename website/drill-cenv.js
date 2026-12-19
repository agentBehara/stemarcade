// Exam Drill chapter: Environmental Chemistry (AP Inter 1st year chemistry / JEE Main). Questions are generated from fact banks.
(function () {
  let nx = 1; const R = {};
  const f = h => R['f' + h] || (R['f' + h] = { h, k: 'cenv-' + h, x: nx++ });
  const wd = (k, L) => R['w' + k] || (R['w' + k] = { L, k: 'cenv-w-' + k, x: nx++ });

  // ---------- 1. greenhouse gases ----------
  const GH = ['CO₂', 'CH₄', 'N₂O', 'O₃', 'H₂O', 'CCl₂F₂ (CFC)'];
  const NG = ['N₂', 'O₂', 'Ar', 'He'];

  // ---------- 2. ozone depletion ----------
  const OZ = [
    { p: 'Which of these is a chlorofluorocarbon (freon) that damages the ozone layer?', a: 'CF₂Cl₂', wr: [['CH₄', 0], ['CO₂', 0], ['CF₄', 0]], ex: 'CFCs such as CF₂Cl₂ (freon-12) are very stable, reach the stratosphere and release Cl• in UV light.' },
    { p: 'UV light breaks CF₂Cl₂ in the stratosphere. Which radical starts the destruction of ozone?', a: 'Cl•', wr: [['F•', 1], ['ClO•', 2], ['O₂', 4]], ex: 'UV breaks the weaker C–Cl bond: CF₂Cl₂ → •CF₂Cl + Cl•.' },
    { p: 'Complete the step: Cl• + O₃ → ? + O₂', a: 'ClO•', wr: [['Cl₂', 10], ['Cl⁻', 8], ['ClONO₂', 5]], ex: 'Cl• takes one O atom from ozone: Cl• + O₃ → ClO• + O₂.' },
    { p: 'Complete the step: ClO• + O → ? + O₂', a: 'Cl•', wr: [['ClO₂', 3], ['O₃', 9], ['Cl₂', 3]], ex: 'ClO• + O → Cl• + O₂: Cl• is set free again, so the chain goes on.' },
    { p: 'Complete the step: ClO• + NO₂ → ?', a: 'ClONO₂', wr: [['HOCl', 6], ['Cl₂', 7], ['Cl•', 3]], ex: 'ClO• + NO₂ → ClONO₂ (chlorine nitrate), a store of chlorine.' },
    { p: 'On polar stratospheric clouds: ClONO₂ + HCl → ? + HNO₃', a: 'Cl₂', wr: [['HOCl', 6], ['ClO•', 2], ['Cl⁻', 8]], ex: 'In the Antarctic winter clouds: ClONO₂ + HCl → Cl₂ + HNO₃. Spring sunlight then splits Cl₂ → 2Cl•.' },
    { p: 'On polar stratospheric clouds: ClONO₂ + H₂O → ? + HNO₃', a: 'HOCl', wr: [['Cl₂', 7], ['ClO•', 2], ['Cl⁻', 8]], ex: 'ClONO₂ + H₂O → HOCl + HNO₃. Spring sunlight then splits HOCl → •OH + Cl•.' }
  ];

  // ---------- 3. acid rain ----------
  const AR = [
    { p: 'Which is the main acid formed from SO₂ in acid rain?', a: 'H₂SO₄', wr: [['HNO₃', 1], ['H₂CO₃', 2], ['H₂SO₃', 6]], ex: '2SO₂ + O₂ + 2H₂O → 2H₂SO₄.' },
    { p: 'Which is the main acid formed from NO₂ in acid rain?', a: 'HNO₃', wr: [['H₂SO₄', 0], ['H₂CO₃', 2], ['HNO₂', 7]], ex: '4NO₂ + O₂ + 2H₂O → 4HNO₃.' },
    { p: 'Which gas makes normal rain water slightly acidic (pH about 5.6)?', a: 'CO₂', wr: [['SO₂', 3], ['NO₂', 3], ['O₂', 4]], ex: 'CO₂ + H₂O ⇌ H₂CO₃, a weak acid, so normal rain has pH about 5.6.' },
    { p: 'Which pair of gases is mainly responsible for acid rain?', a: 'SO₂, NO₂', wr: [['CO₂, H₂O', 2], ['CO, CH₄', 5], ['N₂, O₂', 4]], ex: 'Oxides of sulphur and nitrogen from burning fuels form H₂SO₄ and HNO₃.' },
    { p: 'Rain is called acid rain when its pH is below:', a: '5.6', wr: [['7', 8], ['8', 9], ['3', 10]], ex: 'Normal rain has pH about 5.6; rain with pH below 5.6 is acid rain.' },
    { p: 'Acid rain containing H₂SO₄ attacks the marble (CaCO₃) of monuments. Which salt forms?', a: 'CaSO₄', wr: [['CaO', 11], ['Ca(OH)₂', 12], ['CaSO₃', 13]], ex: 'CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂, so the marble is slowly eaten away.' }
  ];

  // ---------- 4. water quality numbers ----------
  const PPM = ['< 5 ppm', '≥ 17 ppm', '10 ppm', '6 ppm', '1 ppm', '2 ppm', '50 ppm', '500 ppm', '50 ppb'];
  const PQ = ['What is the BOD of clean water?', 'What is the BOD of highly polluted water?', 'Up to what level can dissolved oxygen in cold water reach?',
    'Below what level of dissolved oxygen is the growth of fish inhibited?', 'Up to what level is fluoride (F⁻) in drinking water safe and good for teeth?',
    'Above what level of fluoride (F⁻) does brown mottling of teeth occur?', 'What is the maximum limit of nitrate in drinking water?',
    'Above what level does sulphate in drinking water have a laxative effect?', 'What is the upper limit of lead in drinking water?'];
  const PD = ['Clean water has a BOD of less than 5 ppm.', 'Highly polluted water has a BOD of 17 ppm or more.', 'Dissolved oxygen in cold water can reach up to 10 ppm.',
    'If dissolved oxygen falls below 6 ppm, fish growth is inhibited.', 'Fluoride up to 1 ppm is safe and protects teeth.', 'Fluoride above 2 ppm causes brown mottling of teeth.',
    'Nitrate in drinking water should not exceed 50 ppm (excess causes blue baby syndrome).', 'Sulphate above 500 ppm has a laxative effect.', 'The upper limit of lead in drinking water is about 50 ppb.'];
  const PG = [[0, 1], [2, 3], [4, 5], [6, 7, 8]];

  // ---------- 5. smog ----------
  const CS = [f('SO₂'), wd('smoke', { en: 'smoke (soot)', te: 'పొగ (మసి)', ta: 'புகை (கரி)', kn: 'ಹೊಗೆ (ಮಸಿ)', ml: 'പുക (കരി)' }), wd('fog', { en: 'fog', te: 'పొగమంచు', ta: 'மூடுபனி', kn: 'ಮಂಜು', ml: 'മൂടൽമഞ്ഞ്' })];
  const PS = ['O₃', 'NO₂', 'PAN', 'HCHO', 'CH₂=CHCHO'].map(f);

  // ---------- 6. green chemistry ----------
  const GP = [
    wd('waste', { en: 'prevention of waste', te: 'వ్యర్థాల నివారణ', ta: 'கழிவுத் தடுப்பு', kn: 'ತ್ಯಾಜ್ಯ ತಡೆಗಟ್ಟುವಿಕೆ', ml: 'മാലിന്യം തടയൽ' }),
    wd('atom', { en: 'atom economy', te: 'పరమాణు పొదుపు (ఆటమ్ ఎకానమీ)', ta: 'அணுச் சிக்கனம்', kn: 'ಪರಮಾಣು ಮಿತವ್ಯಯ', ml: 'ആറ്റം ഇക്കോണമി' }),
    wd('hazard', { en: 'less hazardous chemicals', te: 'తక్కువ ప్రమాదకర రసాయనాలు', ta: 'குறைந்த அபாய வேதிப்பொருள்கள்', kn: 'ಕಡಿಮೆ ಅಪಾಯಕಾರಿ ರಾಸಾಯನಿಕಗಳು', ml: 'അപകടം കുറഞ്ഞ രാസവസ്തുക്കൾ' }),
    wd('solvent', { en: 'safer solvents', te: 'సురక్షిత ద్రావణులు', ta: 'பாதுகாப்பான கரைப்பான்கள்', kn: 'ಸುರಕ್ಷಿತ ದ್ರಾವಕಗಳು', ml: 'സുരക്ഷിതമായ ലായകങ്ങൾ' }),
    wd('energy', { en: 'energy efficiency', te: 'శక్తి సామర్థ్యం', ta: 'ஆற்றல் திறன்', kn: 'ಶಕ್ತಿ ದಕ್ಷತೆ', ml: 'ഊർജക്ഷമത' }),
    wd('renew', { en: 'renewable feedstocks', te: 'పునరుత్పాదక ముడి పదార్థాలు', ta: 'புதுப்பிக்கத்தக்க மூலப்பொருள்கள்', kn: 'ನವೀಕರಿಸಬಹುದಾದ ಕಚ್ಚಾ ವಸ್ತುಗಳು', ml: 'പുനരുപയോഗ അസംസ്കൃത വസ്തുക്കൾ' }),
    wd('cat', { en: 'catalysis', te: 'ఉత్ప్రేరణం', ta: 'வினைவேக மாற்றம்', kn: 'ವೇಗವರ್ಧನೆ', ml: 'ഉൽപ്രേരണം' }),
    wd('degrade', { en: 'design for degradation', te: 'విఘటనకు అనువైన రూపకల్పన', ta: 'சிதைவுக்கேற்ற வடிவமைப்பு', kn: 'ವಿಘಟನೆಗೆ ತಕ್ಕ ವಿನ್ಯಾಸ', ml: 'വിഘടനത്തിനുള്ള രൂപകൽപ്പന' })
  ];
  const GS = [['Dry cleaning with liquid CO₂ instead of tetrachloroethene (Cl₂C=CCl₂)', 3], ['Carrying out reactions in water instead of organic solvents', 3],
    ['Bleaching paper with H₂O₂ instead of chlorine gas', 2], ['Choosing a reaction in which all atoms of the reactants end up in the product', 1],
    ['Running reactions at room temperature and pressure', 4], ['Using a selective catalyst instead of large amounts of reagents', 6],
    ['Making chemicals from plant material instead of petroleum', 5], ['Designing products that break down into harmless substances after use', 7],
    ['Planning a synthesis so that no waste forms, instead of treating waste later', 0]];
  const GD = ['Prevention of waste: it is better to avoid waste than to treat it later.', 'Atom economy: as many reactant atoms as possible should end up in the product.',
    'Less hazardous chemicals: use and make substances of little toxicity.', 'Safer solvents: avoid harmful solvents; use water or liquid CO₂.',
    'Energy efficiency: run reactions at room temperature and pressure.', 'Renewable feedstocks: use raw materials such as plant matter instead of petroleum.',
    'Catalysis: selective catalysts cut the reagents and energy needed.', 'Design for degradation: products should break down harmlessly after use.'];

  const bank = (B, r) => { const i = r.int(0, B.length - 1), e = B[i]; return { v: { pI: i, exI: i }, ans: f(e.a), wr: e.wr.map(([o, t]) => [f(o), t]) }; };

  const cenv = [
    { id: 'cenv1', type: 'mcq', make(r) {
        const not = r() < 0.4, A = not ? NG : GH, B = not ? GH : NG;
        return { v: { qI: not ? 1 : 0 }, ans: f(r.pick(A)), wr: r.shuffle(B).slice(0, 3).map(o => [f(o), not ? 1 : 0]) };
      },
      T: { en: { w: { q: ['Which of these is a <b>greenhouse gas</b>?', 'Which of these is <b>not</b> a greenhouse gas?'] },
        q: '{q}',
        s: 'Greenhouse gases absorb the infrared (heat) radiation given out by the Earth: CO₂, CH₄, N₂O, O₃, water vapour and CFCs. N₂, O₂, Ar and He do not. Answer: {ans}.',
        t: ['N₂, O₂, Ar and He do not absorb the infrared radiation from the Earth, so they are not greenhouse gases.', 'CO₂, CH₄, N₂O, O₃, water vapour and CFCs absorb infrared radiation: they are greenhouse gases.'] } } },

    { id: 'cenv2', type: 'mcq', make(r) { return bank(OZ, r); },
      T: { en: { w: { p: OZ.map(e => e.p), ex: OZ.map(e => e.ex) },
        q: '{p}',
        s: '{ex} Answer: {ans}.',
        t: ['It has no chlorine, so it cannot release Cl• radicals.', 'The C–F bond is much stronger than C–Cl, so UV releases Cl•, not F•.', 'ClO• is formed when Cl• attacks ozone: Cl• + O₃ → ClO• + O₂.',
          'Cl• is set free again: ClO• + O → Cl• + O₂, so one Cl• destroys many O₃ molecules.', 'O₂ is a product of ozone breakdown, not the radical that attacks O₃.', 'ClONO₂ (chlorine nitrate) forms from ClO• + NO₂.',
          'HOCl forms when chlorine nitrate meets water: ClONO₂ + H₂O → HOCl + HNO₃.', 'Cl₂ forms with HCl on cloud particles: ClONO₂ + HCl → Cl₂ + HNO₃.', 'No ions form in these steps; the chlorine species are neutral molecules or radicals.',
          'O₃ is destroyed, not formed, in this cycle.', 'Cl• takes only one O atom from O₃; no second Cl atom is involved.'] } } },

    { id: 'cenv3', type: 'mcq', make(r) { return bank(AR, r); },
      T: { en: { w: { p: AR.map(e => e.p), ex: AR.map(e => e.ex) },
        q: '{p}',
        s: '{ex} Answer: {ans}.',
        t: ['H₂SO₄ in acid rain comes from SO₂ (oxidised to SO₃, which dissolves in water).', 'HNO₃ in acid rain comes from oxides of nitrogen (NO₂).', 'CO₂ gives only the weak acid H₂CO₃; it keeps normal rain at about pH 5.6.',
          'SO₂ and NO₂ cause acid rain (pH below 5.6); normal rain is slightly acidic only because of CO₂.', 'N₂ and O₂ of air do not form acids in rain by themselves.', 'CO and CH₄ do not form acids in rain water.',
          'H₂SO₃ forms only at first; in air SO₂ is oxidised, so the main acid is H₂SO₄.', 'In air NO₂ is fully oxidised: 4NO₂ + O₂ + 2H₂O → 4HNO₃.', 'Pure water has pH 7, but even normal rain is acidic (about 5.6) because of dissolved CO₂.',
          'A pH above 7 is basic; acid rain has a low pH.', 'Acid rain is any rain below pH 5.6, not only very strongly acidic rain.', 'CaO forms only when CaCO₃ is strongly heated, not by an acid.',
          'An acid with a carbonate gives a salt, not a base: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂.', 'S in H₂SO₄ is +6, so the salt is the sulphate CaSO₄, not the sulphite.'] } } },

    { id: 'cenv4', type: 'mcq', make(r) {
        const i = r.int(0, PPM.length - 1), g = PG.find(x => x.includes(i));
        let w = r.shuffle(g.filter(j => j !== i));
        w = w.concat(r.shuffle(PPM.map((x, j) => j).filter(j => j !== i && !w.includes(j)))).slice(0, 3);
        return { v: { pI: i, dI: i }, ans: f(PPM[i]), wr: w.map(j => [f(PPM[j]), j]) };
      },
      T: { en: { w: { p: PQ, d: PD },
        q: '{p}',
        s: '{d}',
        t: PD } } },

    { id: 'cenv5', type: 'mcq', make(r) {
        const ph = r() < 0.6, A = ph ? PS : CS, B = ph ? CS : PS;
        return { v: { tyI: ph ? 1 : 0 }, ans: r.pick(A), wr: r.shuffle(B).slice(0, 3).map(o => [o, ph ? 1 : 0]) };
      },
      T: { en: { w: { ty: ['classical', 'photochemical'] },
        q: 'Which of these is a component of <b>{ty}</b> smog?',
        s: 'Classical smog = smoke + fog + SO₂ (cool, humid climate; a reducing mixture). Photochemical smog forms when sunlight acts on oxides of nitrogen and hydrocarbons: O₃, NO, NO₂, PAN, formaldehyde (HCHO), acrolein (CH₂=CHCHO) (warm, sunny, dry climate; an oxidising mixture). Answer: {ans}.',
        t: ['That belongs to photochemical smog (O₃, NO₂, PAN, HCHO, acrolein), formed by sunlight in warm, dry air.', 'That belongs to classical smog: smoke + fog + SO₂, formed in cool, humid air.'] } } },

    { id: 'cenv6', type: 'mcq', make(r) {
        const i = r.int(0, GS.length - 1), a = GS[i][1];
        const w = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(j => j !== a)).slice(0, 3);
        return { v: { pI: i, dI: a }, ans: GP[a], wr: w.map(j => [GP[j], j]) };
      },
      T: { en: { w: { p: GS.map(e => e[0]), d: GD },
        q: 'Which green chemistry principle does this follow: <b>{p}</b>?',
        s: '{d}',
        t: GD } } }
  ];
  DR.add('cenv', { subj: 'chemistry', name: { en: 'Environmental Chemistry' }, sub: { en: 'Greenhouse gases, ozone depletion, acid rain, BOD and water quality, smog, green chemistry' } }, cenv);
})();
