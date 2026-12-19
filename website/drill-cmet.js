// Exam Drill chapter: General Principles of Metallurgy (AP Inter 2nd year chemistry / JEE Main). Original problems, textbook facts.
(function () {
  const hx = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 1000003; return h + 1; };
  const F = h => ({ h, k: 'c' + h, x: hx(h) });
  const W = (k, x, en, te, ta, kn, ml) => ({ L: { en, te, ta, kn, ml }, k: 'w-' + k, x });

  // ores (same order as w.ore): formula, wrong options [formula, trap]
  // traps: 0 another ore of the same metal, 1 ore of a different metal, 2 formula leaves part of the ore out
  const ORE = [
    ['Al₂O₃·2H₂O', [['Na₃AlF₆', 0], ['Al₂O₃', 2], ['Fe₂O₃', 1]]],
    ['Fe₂O₃', [['Fe₃O₄', 0], ['FeCO₃', 0], ['Cu₂O', 1]]],
    ['Fe₃O₄', [['Fe₂O₃', 0], ['FeCO₃', 0], ['ZnO', 1]]],
    ['HgS', [['PbS', 1], ['ZnS', 1], ['Cu₂S', 1]]],
    ['PbS', [['ZnS', 1], ['HgS', 1], ['Cu₂S', 1]]],
    ['ZnS', [['ZnCO₃', 0], ['ZnO', 0], ['PbS', 1]]],
    ['CuFeS₂', [['Cu₂S', 0], ['FeS₂', 1], ['CuS', 2]]],
    ['Na₃AlF₆', [['Al₂O₃·2H₂O', 0], ['CaF₂', 1], ['AlF₃', 2]]],
    ['ZnCO₃', [['ZnS', 0], ['ZnO', 0], ['FeCO₃', 1]]],
    ['FeCO₃', [['Fe₂O₃', 0], ['Fe₃O₄', 0], ['ZnCO₃', 1]]],
    ['CuCO₃·Cu(OH)₂', [['Cu₂S', 0], ['Cu₂O', 0], ['ZnCO₃', 1]]],
    ['Cu₂S', [['CuFeS₂', 0], ['Cu₂O', 0], ['PbS', 1]]]];

  // concentration methods
  const FROTH = W('froth', 1, 'froth flotation', 'నురుగు ప్లవన పద్ధతి', 'நுரை மிதப்பு முறை', 'ನೊರೆ ತೇಲುವಿಕೆ ವಿಧಾನ', 'പത പ്ലവന രീതി');
  const LEACH = W('leach', 2, 'leaching', 'నిక్షాళనం (లీచింగ్)', 'கசிவு முறை (லீச்சிங்)', 'ಸೋಸುವಿಕೆ (ಲೀಚಿಂಗ್)', 'ലീച്ചിംഗ്');
  const MAG = W('mag', 3, 'magnetic separation', 'అయస్కాంత వేర్పాటు', 'காந்தப் பிரிப்பு முறை', 'ಕಾಂತೀಯ ಬೇರ್ಪಡಿಕೆ', 'കാന്തിക വേർതിരിക്കൽ');
  const HYD = W('hyd', 4, 'hydraulic washing (gravity separation)', 'జల ప్రక్షాళనం (గురుత్వ వేర్పాటు)', 'நீர்வழிக் கழுவுதல் (ஈர்ப்புப் பிரிப்பு)', 'ಜಲ ತೊಳೆಯುವಿಕೆ (ಗುರುತ್ವ ಬೇರ್ಪಡಿಕೆ)', 'ഹൈഡ്രോളിക് കഴുകൽ (ഗുരുത്വ വേർതിരിക്കൽ)');
  const SULF = ['PbS', 'ZnS', 'CuFeS₂', 'HgS', 'Cu₂S'];

  // heating steps
  const ROAST = W('roast', 11, 'roasting', 'భర్జనం', 'வறுத்தல் (ரோஸ்டிங்)', 'ಹುರಿಯುವಿಕೆ (ರೋಸ್ಟಿಂಗ್)', 'റോസ്റ്റിംഗ്');
  const CALC = W('calc', 12, 'calcination', 'భస్మీకరణం', 'சுண்ணமாக்கல் (கால்சினேஷன்)', 'ಭಸ್ಮೀಕರಣ (ಕ್ಯಾಲ್ಸಿನೇಷನ್)', 'ഭസ്മീകരണം (കാൽസിനേഷൻ)');
  const SMELT = W('smelt', 13, 'smelting', 'ప్రగలనం', 'உருக்குதல் (ஸ்மெல்டிங்)', 'ಕರಗಿಸುವಿಕೆ (ಸ್ಮೆಲ್ಟಿಂಗ್)', 'ഉരുക്കൽ (സ്മെൽറ്റിംഗ്)');
  const HEAT = [['ZnCO₃ —Δ→ ZnO + CO₂', 0], ['CaCO₃·MgCO₃ —Δ→ CaO + MgO + 2CO₂', 0], ['Fe₂O₃·xH₂O —Δ→ Fe₂O₃ + xH₂O', 0], ['CaCO₃ —Δ→ CaO + CO₂', 0], ['Al₂O₃·xH₂O —Δ→ Al₂O₃ + xH₂O', 0],
    ['2ZnS + 3O₂ —Δ→ 2ZnO + 2SO₂', 1], ['2PbS + 3O₂ —Δ→ 2PbO + 2SO₂', 1], ['2Cu₂S + 3O₂ —Δ→ 2Cu₂O + 2SO₂', 1], ['4FeS₂ + 11O₂ —Δ→ 2Fe₂O₃ + 8SO₂', 1]];

  // refining methods (index = trap index)
  const RM = [W('mond', 21, 'Mond process', 'మాండ్ పద్ధతి', 'மாண்ட் முறை', 'ಮಾಂಡ್ ವಿಧಾನ', 'മോണ്ട് പ്രക്രിയ'),
    W('vanarkel', 22, 'van Arkel method', 'వాన్ ఆర్కెల్ పద్ధతి', 'வான் ஆர்கல் முறை', 'ವ್ಯಾನ್ ಆರ್ಕೆಲ್ ವಿಧಾನ', 'വാൻ ആർക്കൽ രീതി'),
    W('zone', 23, 'zone refining', 'మండల శోధనం (జోన్ రిఫైనింగ్)', 'புலத் தூய்மையாக்கல் (ஜோன் ரிஃபைனிங்)', 'ವಲಯ ಶುದ್ಧೀಕರಣ (ಜೋನ್ ರಿಫೈನಿಂಗ್)', 'സോൺ റിഫൈനിംഗ്'),
    W('dist', 24, 'distillation', 'స్వేదనం', 'காய்ச்சி வடித்தல்', 'ಆಸವನ', 'സ്വേദനം'),
    W('liq', 25, 'liquation', 'ద్రవీభవన వేర్పాటు (లిక్వేషన్)', 'உருக்கிப் பிரித்தல் (லிக்வேஷன்)', 'ದ್ರವೀಕರಣ ಬೇರ್ಪಡಿಕೆ (ಲಿಕ್ವೇಷನ್)', 'ലിക്വേഷൻ'),
    W('elec', 26, 'electrolytic refining', 'విద్యుద్విశ్లేషణ శోధనం', 'மின்னாற்பகுப்புத் தூய்மையாக்கல்', 'ವಿದ್ಯುದ್ವಿಭಜನೆ ಶುದ್ಧೀಕರಣ', 'വൈദ്യുതവിശ്ലേഷണ ശുദ്ധീകരണം')];
  // metal, method, methods not to offer (could also apply)
  const REF = [['Ni', 0, [5]], ['Ti', 1, []], ['Zr', 1, []], ['Si', 2, []], ['Ge', 2, []], ['Ga', 2, []], ['In', 2, []], ['Hg', 3, []], ['Sn', 4, [5]], ['Cu', 5, []]];

  DR.add('cmet', { subj: 'chemistry', name: { en: 'General Principles of Metallurgy' }, sub: { en: 'Ores, concentration, roasting and calcination, Ellingham diagram, electrolysis, refining' } }, [
    { id: 'cmet1', type: 'mcq', make(r) {
        const oreI = r.int(0, ORE.length - 1), [f, w] = ORE[oreI];
        return { v: { oreI }, ans: F(f), wr: w.map(([x, t]) => [F(x), t]) };
      },
      T: { en: { w: { ore: ['bauxite', 'haematite', 'magnetite', 'cinnabar', 'galena', 'zinc blende', 'copper pyrites', 'cryolite', 'calamine', 'siderite', 'malachite', 'copper glance'] },
        q: 'What is the formula of the ore <b>{ore}</b>?',
        s: 'The ore {ore} is {ans}.',
        t: ['That is another ore of the same metal.', 'That is an ore of a different metal.', 'That formula leaves out part of the ore (water of hydration or a second metal).'] } } },

    { id: 'cmet2', type: 'mcq', make(r) {
        if (r() < .5) { // ore -> method
          const k = r.int(0, 6), f = k < 5 ? SULF[k] : (k === 5 ? 'Al₂O₃·2H₂O' : 'Fe₃O₄');
          const ans = k < 5 ? FROTH : (k === 5 ? LEACH : MAG);
          const wr = [[FROTH, 0], [LEACH, 1], [MAG, 2], [HYD, 3]].filter(([o]) => o !== ans);
          return { v: { askI: 0, f, mI: 0 }, ans, wr };
        }
        const m = r.int(1, 3); // method -> ore
        const s = r.pick(SULF);
        if (m === 1) return { v: { askI: 1, f: '', mI: 1 }, ans: F(s), wr: [[F('Al₂O₃·2H₂O'), 1], [F('Fe₃O₄'), 2], [F(r.pick(['ZnCO₃', 'Fe₂O₃', 'Cu₂O'])), 4]] };
        if (m === 2) return { v: { askI: 1, f: '', mI: 2 }, ans: F('Al₂O₃·2H₂O'), wr: [[F(s), 0], [F('Fe₃O₄'), 2], [F('Fe₂O₃'), 5]] };
        return { v: { askI: 1, f: '', mI: 3 }, ans: F('Fe₃O₄'), wr: [[F(s), 0], [F('Al₂O₃·2H₂O'), 1], [F(r.pick(['ZnCO₃', 'Cu₂O'])), 6]] };
      },
      T: { en: { w: { ask: ['Method used to concentrate the ore', 'Ore concentrated by'], m: ['', 'froth flotation', 'leaching with NaOH', 'magnetic separation'] },
        q: '{ask}: <b>{f}{m}</b>',
        s: 'Sulphide ores (PbS, ZnS, CuFeS₂, HgS, Cu₂S) → froth flotation; bauxite → leaching with NaOH; magnetite Fe₃O₄ → magnetic separation. Answer: {ans}.',
        t: ['Sulphide ores are concentrated by froth flotation.', 'Leaching with NaOH is the method for bauxite.', 'Magnetic separation is the method for magnetite (Fe₃O₄).', 'Hydraulic washing is not the usual method for this ore.',
          'Froth flotation suits sulphide ores, not oxides or carbonates.', 'Fe₂O₃ does not dissolve in NaOH; it is the impurity left behind when bauxite is leached.', 'That ore is not magnetic.'] } } },

    { id: 'cmet3', type: 'mcq', make(r) {
        const [eq, ro] = r.pick(HEAT);
        return { v: { eq }, ans: ro ? ROAST : CALC, wr: [[ro ? CALC : ROAST, ro ? 1 : 0], [SMELT, 2], [LEACH, 3]] };
      },
      T: { en: { q: 'Name this step: <b>{eq}</b>',
        s: 'Roasting: a sulphide ore is heated in excess air and SO₂ is given off. Calcination: a carbonate or hydrated ore is heated in little or no air and CO₂ or H₂O is given off. Answer: {ans}.',
        t: ['Roasting heats a sulphide ore in excess air; here no O₂ is used.', 'Calcination drives off CO₂ or H₂O without air; here O₂ reacts with a sulphide.', 'Smelting reduces the oxide to the metal; no metal is formed here.', 'Leaching dissolves the ore in a solution; there is no solution here.'] } } },

    { id: 'cmet4', type: 'num', unit: 'kJ', make(r) {
        for (;;) {
          const a = 50 * r.int(8, 22), b = 50 * r.int(8, 22);
          if (a === b || b === 2 * a) continue;
          return { v: { T: r.pick([1000, 1200, 1500, 1673]), A: DR.n(-a), B: DR.n(-b), feI: a > b ? 0 : 1 }, ans: b - a, wr: [[a - b, 0], [-(a + b), 1], [-a, 2]] };
        }
      },
      T: { en: { w: { fe: ['Negative, so X can reduce YO at this temperature: in the diagram the lower line reduces the oxide of the line above it.', 'Positive, so X cannot reduce YO at this temperature: the XO line lies above the YO line.'] },
        q: 'From an Ellingham diagram at <b>{T} K</b>: 2X + O₂ → 2XO, ΔG° = <b>{A} kJ</b>; 2Y + O₂ → 2YO, ΔG° = <b>{B} kJ</b>. Find ΔG° (in kJ) for 2X + 2YO → 2XO + 2Y.',
        s: 'Required reaction = (2X + O₂ → 2XO) − (2Y + O₂ → 2YO). ΔG° = ({A}) − ({B}) = {ans} kJ. {fe}',
        t: ['You subtracted the wrong way: take (forming XO) − (forming YO).', 'Decomposing YO reverses its ΔG°: subtract it, do not add.', 'You used only one ΔG°; the reduction couples both reactions.'] } } },

    { id: 'cmet5', type: 'num', unit: 'g', make(r) {
        const al = r() < .5, f = al ? r.pick([0.5, 1, 2, 3, 4, 6]) : r.pick([1, 2, 3, 4]);
        const n = al ? 3 : 2, M = al ? 27 : 63.5, m = M / n;
        return { v: { pI: al ? 0 : 1, M: al ? 'Al' : 'Cu', Q: f * 96500, f: DR.n(f), n, Mm: DR.n(M) }, ans: f * m, wr: [[f * M, 0], [m, f === 1 ? 0 : 1], [f * M * n, 2]] };
      },
      T: { en: { w: { p: ['In the Hall–Héroult process (Al³⁺ + 3e⁻ → Al)', 'In electrolytic refining of copper (Cu²⁺ + 2e⁻ → Cu)'] },
        q: '{p}, a charge of <b>{Q} C</b> is passed. Find the mass of {M} deposited at the cathode (in g). F = 96500 C mol⁻¹; Al = 27, Cu = 63.5.',
        s: 'Moles of electrons = {Q} ⁄ 96500 = {f}. Each {M} needs {n} electrons, so moles of {M} = {f} ⁄ {n}. Mass = ({f} ⁄ {n}) × {Mm} = {ans} g.',
        t: ['Each ion needs {n} electrons: divide the moles of electrons by {n}.', 'That is the mass for 1 faraday; multiply by the {f} faradays passed.', 'Multiply by M ⁄ n, not by M × n.'] } } },

    { id: 'cmet6', type: 'mcq', make(r) {
        const [m, k, no] = r.pick(REF);
        const others = r.shuffle([0, 1, 2, 3, 4, 5].filter(i => i !== k && no.indexOf(i) < 0)).slice(0, 3);
        return { v: { m }, ans: RM[k], wr: others.map(i => [RM[i], i]) };
      },
      T: { en: { q: 'Which method is used to refine <b>{m}</b>?',
        s: 'Mond process → Ni; van Arkel → Zr, Ti; zone refining → Si, Ge, Ga, In; distillation → Zn, Hg; liquation → Sn; electrolytic refining → Cu. For {m}: {ans}.',
        t: ['The Mond process is for nickel: Ni forms volatile Ni(CO)₄.', 'The van Arkel method is for Zr and Ti: they form volatile iodides.', 'Zone refining is for very pure semiconductors: Si, Ge, Ga, In.', 'Distillation is for low-boiling metals such as Zn and Hg.', 'Liquation is for low-melting metals such as Sn.', 'Electrolytic refining is the usual method for copper.'] } } }
  ]);
})();
