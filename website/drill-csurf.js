// Exam Drill chapter: Surface Chemistry (AP Inter 2nd year chemistry / JEE Main). Original problems, textbook facts.
(function () {
  const hx = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 1000003; return h + 1; };
  const F = h => ({ h, k: 'c' + h, x: hx(h) });
  const W = (k, x, en, te, ta, kn, ml) => ({ L: { en, te, ta, kn, ml }, k: 'w-' + k, x });

  // adsorption types
  const PHYS = W('phys', 1, 'physisorption', 'భౌతిక అధిశోషణం', 'இயற்பியல் பரப்புக் கவர்ச்சி', 'ಭೌತಿಕ ಅಧಿಶೋಷಣೆ', 'ഭൗതിക അധിശോഷണം');
  const CHEM = W('chem', 2, 'chemisorption', 'రసాయన అధిశోషణం', 'வேதிப் பரப்புக் கவர்ச்சி', 'ರಾಸಾಯನಿಕ ಅಧಿಶೋಷಣೆ', 'രാസ അധിശോഷണം');
  const BOTH = W('both', 3, 'both types equally', 'రెండు రకాలూ సమానంగా', 'இரு வகைகளும் சமமாக', 'ಎರಡೂ ವಿಧಗಳು ಸಮಾನವಾಗಿ', 'രണ്ടു തരവും ഒരുപോലെ');
  const ABS = W('abs', 4, 'absorption (not adsorption)', 'శోషణం (అధిశోషణం కాదు)', 'உட்கவர்தல் (பரப்புக் கவர்ச்சி அல்ல)', 'ಹೀರಿಕೆ (ಅಧಿಶೋಷಣೆ ಅಲ್ಲ)', 'ആഗിരണം (അധിശോഷണം അല്ല)');
  // 0 = physisorption feature, 1 = chemisorption feature (same order as w.f in every language)
  const FEAT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1];

  // states of matter, for dispersed phase / dispersion medium options
  const ST = [['solid', 'ఘనం', 'திண்மம்', 'ಘನ', 'ഖരം'], ['liquid', 'ద్రవం', 'நீர்மம்', 'ದ್ರವ', 'ദ്രാവകം'], ['gas', 'వాయువు', 'வாயு', 'ಅನಿಲ', 'വാതകം']];
  const LG = ['en', 'te', 'ta', 'kn', 'ml'];
  const PM = (p, m) => { const L = {}; LG.forEach((l, i) => { L[l] = ST[p][i] + ' / ' + ST[m][i]; }); return { L, k: 'w-pm' + p + m, x: 10 + 3 * p + m }; };
  // examples (w.ex order): [dispersed phase, medium]; 0 solid, 1 liquid, 2 gas
  const EX = [[1, 2], [1, 2], [0, 2], [1, 0], [1, 0], [1, 0], [2, 1], [2, 1], [2, 0], [2, 0], [0, 1], [0, 1]];

  // catalysis / emulsion words
  const HOMO = W('homo', 21, 'homogeneous catalysis', 'సజాతీయ ఉత్ప్రేరణం', 'ஒருபடித்தான வினைவேகமாற்றம்', 'ಏಕರೂಪ ವೇಗವರ್ಧನೆ', 'ഏകാത്മക ഉൽപ്രേരണം');
  const HETE = W('hete', 22, 'heterogeneous catalysis', 'విజాతీయ ఉత్ప్రేరణం', 'பலபடித்தான வினைவேகமாற்றம்', 'ಭಿನ್ನರೂಪ ವೇಗವರ್ಧನೆ', 'ഭിന്നാത്മക ഉൽപ്രേരണം');
  const ENZ = W('enz', 23, 'enzyme catalysis', 'ఎంజైమ్ ఉత్ప్రేరణం', 'நொதி வினைவேகமாற்றம்', 'ಕಿಣ್ವ ವೇಗವರ್ಧನೆ', 'എൻസൈം ഉൽപ്രേരണം');
  const AUTO = W('auto', 24, 'autocatalysis', 'స్వయం ఉత్ప్రేరణం', 'தன் வினைவேகமாற்றம்', 'ಸ್ವಯಂ ವೇಗವರ್ಧನೆ', 'സ്വയം ഉൽപ്രേരണം');
  const OW = W('ow', 25, 'oil in water (O/W)', 'నీటిలో నూనె (O/W)', 'நீரில் எண்ணெய் (O/W)', 'ನೀರಿನಲ್ಲಿ ಎಣ್ಣೆ (O/W)', 'ജലത്തിൽ എണ്ണ (O/W)');
  const WO = W('wo', 26, 'water in oil (W/O)', 'నూనెలో నీరు (W/O)', 'எண்ணெயில் நீர் (W/O)', 'ಎಣ್ಣೆಯಲ್ಲಿ ನೀರು (W/O)', 'എണ്ണയിൽ ജലം (W/O)');
  const FOAM = W('foam', 27, 'foam (gas in liquid)', 'నురుగు (ద్రవంలో వాయువు)', 'நுரை (நீர்மத்தில் வாயு)', 'ನೊರೆ (ದ್ರವದಲ್ಲಿ ಅನಿಲ)', 'പത (ദ്രാവകത്തിൽ വാതകം)');
  const AERO = W('aero', 28, 'aerosol (liquid in gas)', 'ఏరోసాల్ (వాయువులో ద్రవం)', 'காற்றுக் கூழ்மம் (வாயுவில் நீர்மம்)', 'ಏರೋಸಾಲ್ (ಅನಿಲದಲ್ಲಿ ದ್ರವ)', 'എയറോസോൾ (വാതകത്തിൽ ദ്രാവകം)');
  const CAT = [
    ['2SO₂(g) + O₂(g) —Pt(s)→ 2SO₃(g)', 1], ['N₂(g) + 3H₂(g) —Fe(s)→ 2NH₃(g)', 1], ['4NH₃(g) + 5O₂(g) —Pt(s)→ 4NO(g) + 6H₂O(g)', 1],
    ['C₂H₄(g) + H₂(g) —Ni(s)→ C₂H₆(g)', 1], ['2SO₂(g) + O₂(g) —NO(g)→ 2SO₃(g)', 0],
    ['CH₃COOCH₃(l) + H₂O(l) —HCl(l)→ CH₃COOH(aq) + CH₃OH(aq)', 0], ['C₁₂H₂₂O₁₁(aq) + H₂O(l) —H₂SO₄(aq)→ C₆H₁₂O₆(aq) + C₆H₁₂O₆(aq)', 0]];
  // emulsions (w.em index 1..3): milk O/W, vanishing cream O/W, cold cream W/O
  const EMU = [[1, 0], [2, 0], [3, 1]];

  DR.add('csurf', { subj: 'chemistry', name: { en: 'Surface Chemistry' }, sub: { en: 'Adsorption, Freundlich isotherm, coagulation, gold number, colloids, catalysis, emulsions' } }, [
    { id: 'csurf1', type: 'mcq', make(r) {
        const fI = r.int(0, FEAT.length - 1), c = FEAT[fI];
        return { v: { fI }, ans: c ? CHEM : PHYS, wr: [[c ? PHYS : CHEM, 0], [BOTH, 1], [ABS, 2]] };
      },
      T: { en: { w: { f: ['enthalpy of adsorption is low, about 20–40 kJ mol⁻¹', 'held by weak van der Waals forces', 'it is reversible', 'forms layers many molecules thick', 'decreases steadily as temperature rises', 'not specific: any gas is adsorbed to some extent', 'easily liquefiable gases are adsorbed more', 'needs no activation energy',
            'enthalpy of adsorption is high, about 80–240 kJ mol⁻¹', 'chemical bonds form with the surface', 'it is irreversible', 'forms a layer one molecule thick', 'highly specific', 'needs activation energy', 'first increases as temperature rises'] },
        q: 'An adsorption has this feature: <b>{f}</b>. Which type is it?',
        s: 'Physisorption: weak van der Waals forces, low enthalpy, reversible, multilayer, not specific. Chemisorption: chemical bonds, high enthalpy, specific, irreversible, single layer, needs activation energy. So: {ans}.',
        t: ['You swapped the two types: physisorption is weak and reversible; chemisorption is strong and specific.', 'This feature belongs to only one type: it is how the two types are told apart.', 'Absorption is uptake into the bulk; this is a surface process (adsorption).'] } } },

    { id: 'csurf2', type: 'num', make(r) {
        const [n, p] = r.pick([[2, 4], [2, 9], [2, 16], [2, 25], [3, 8], [3, 27], [4, 16]]);
        const [k, ic] = r.pick([[2, 0.3], [3, 0.48], [10, 1]]);
        const rt = Math.round(Math.pow(p, 1 / n));
        return { v: { sl: '1/' + n, ic: ic === 1 ? '1' : ic.toFixed(2), p, k, rt }, ans: k * rt, wr: [[k * p, 0], [Math.round(ic * rt * 100) / 100, 1], [k * Math.pow(p, n), 2]] };
      },
      T: { en: { q: 'For a gas on a solid, the graph of log(x/m) against log p is a straight line with slope <b>{sl}</b> and intercept <b>{ic}</b>. Find x/m (in g g⁻¹) at p = <b>{p} atm</b>. (log 2 = 0.30, log 3 = 0.48)',
        s: 'log(x/m) = log k + (1/n) log p. Intercept = log k = {ic}, so k = {k}. Slope = 1/n = {sl}. x/m = k p<sup>1/n</sup> = {k} × {p}<sup>{sl}</sup> = {k} × {rt} = {ans}.',
        t: ['You used x/m = k p; the slope {sl} is the power on p.', 'The intercept is log k, not k: take the antilog.', 'The power on p is 1/n = {sl}, not n.'] } } },

    { id: 'csurf3', type: 'mcq', make(r) {
        const neg = r() < .5, fI = r.int(0, 1);
        const sol = neg ? r.pick(['As₂S₃', 'Sb₂S₃']) : r.pick(['Fe(OH)₃', 'Al(OH)₃']);
        const best = neg ? r.pick(['AlCl₃', 'Al₂(SO₄)₃']) : r.pick(['K₃[Fe(CN)₆]', 'Na₃PO₄']);
        const opp = neg ? r.pick(['Na₃PO₄', 'K₃PO₄']) : 'AlCl₃';
        const di = neg ? r.pick(['BaCl₂', 'MgCl₂', 'CaCl₂']) : r.pick(['Na₂SO₄', 'K₂SO₄']);
        const mono = r.pick(['NaCl', 'KCl']);
        return { v: { sol, chI: neg ? 0 : 1, ionI: neg ? 0 : 1, fI, wo: opp, mono }, ans: F(best), wr: [[F(opp), 0], [F(di), 1], [F(mono), 2]] };
      },
      T: { en: { w: { ch: ['negatively charged', 'positively charged'], ion: ['cations', 'anions'], f: ['the greatest coagulating power', 'the smallest coagulating (flocculation) value'] },
        q: 'The <b>{sol}</b> sol is {ch}. Which electrolyte has <b>{f}</b> for it?',
        s: 'The sol is {ch}, so the {ion} of the electrolyte coagulate it. Hardy–Schulze rule: the higher the charge on that ion, the greater the coagulating power and the smaller the flocculation value. Answer: {ans}.',
        t: ['Only the ion opposite in charge to the sol coagulates it; {wo} has its high charge on the wrong ion.', 'Hardy–Schulze: a trivalent coagulating ion beats a divalent one.', '{mono} gives only a monovalent coagulating ion: weakest power, largest flocculation value.'] } } },

    { id: 'csurf4', type: 'mcq', make(r) {
        const B = [[0.005, 5], [0.008, 8], [0.02, 2], [0.04, 4], [0.06, 6], [0.15, 15], [0.25, 25], [0.3, 3], [0.7, 7]];
        const N = ['P', 'Q', 'R', 'S'];
        for (;;) {
          const vals = r.shuffle(B).slice(0, 4);
          const ord = f => N.map((n, i) => [n, f(vals[i])]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
          const inc = ord(v => v[0]), mis = ord(v => v[1]);
          const dec = r() < .5;
          const S = a => a.join(' > ');
          const ans = dec ? inc : inc.slice().reverse(), opp = ans.slice().reverse();
          const misA = dec ? mis : mis.slice().reverse(), misO = misA.slice().reverse();
          const all = [S(ans), S(opp), S(misA), S(misO)];
          if (new Set(all).size < 4) continue;
          const v = { dirI: dec ? 0 : 1, inc: inc.join(', ') };
          N.forEach((n, i) => { v[n] = String(vals[i][0]); });
          return { v, ans: F(all[0]), wr: [[F(all[1]), 0], [F(all[2]), 1], [F(all[3]), 1]] };
        }
      },
      T: { en: { w: { dir: ['decreasing', 'increasing'] },
        q: 'Gold numbers of four protective colloids: P = <b>{P}</b>, Q = <b>{Q}</b>, R = <b>{R}</b>, S = <b>{S}</b>. Arrange them in <b>{dir}</b> order of protective power.',
        s: 'The smaller the gold number, the less colloid is needed to protect the gold sol, so the greater the protective power. Gold numbers from smallest to largest: {inc}. In {dir} order of protective power: {ans}.',
        t: ['Reversed: a smaller gold number means a stronger protective colloid.', 'Compare decimals by place value: 0.005 is smaller than 0.04, although 5 is bigger than 4.'] } } },

    { id: 'csurf5', type: 'mcq', make(r) {
        const exI = r.int(0, EX.length - 1), [p, m] = EX[exI], o = 3 - p - m;
        return { v: { exI, phI: p, mdI: m }, ans: PM(p, m), wr: [[PM(m, p), 0], [PM(o, m), 1], [PM(p, o), 2]] };
      },
      T: { en: { w: { ex: ['fog', 'cloud', 'smoke', 'butter', 'cheese', 'jelly', 'whipped cream', 'soap lather', 'pumice stone', 'foam rubber', 'paint', 'gold sol'], ph: ['solid', 'liquid', 'gas'], md: ['solid', 'liquid', 'gas'] },
        q: 'In <b>{ex}</b>, what are the dispersed phase and the dispersion medium (phase / medium)?',
        s: 'In {ex}, {ph} is spread through {md}. Dispersed phase / dispersion medium = {ans}.',
        t: ['Swapped: the dispersed phase is the part spread out; the medium is the continuous part.', 'Wrong dispersed phase: in {ex} the spread-out part is {ph}.', 'Wrong dispersion medium: in {ex} the continuous part is {md}.'] } } },

    { id: 'csurf6', type: 'mcq', make(r) {
        if (r() < .65) {
          const [rx, het] = r.pick(CAT);
          return { v: { askI: 0, whyI: 0, rx, emI: 0 }, ans: het ? HETE : HOMO, wr: [[het ? HOMO : HETE, het ? 0 : 1], [ENZ, 2], [AUTO, 3]] };
        }
        const [emI, wo] = r.pick(EMU);
        return { v: { askI: 1, whyI: 1, rx: '', emI }, ans: wo ? WO : OW, wr: [[wo ? OW : WO, 4], [FOAM, 5], [AERO, 6]] };
      },
      T: { en: { w: { ask: ['Classify the catalysis', 'Classify the emulsion'], em: ['', 'milk', 'vanishing cream', 'cold cream'],
          why: ['Compare the phase of the catalyst (over the arrow) with the reactants: same phase → homogeneous; different phase → heterogeneous.', 'Milk and vanishing cream are oil drops in water (O/W); cold cream is water drops in oil (W/O).'] },
        q: '{ask}: <b>{rx}{em}</b>',
        s: '{why} Answer: {ans}.',
        t: ['Homogeneous needs the catalyst in the same phase as the reactants; check the phase labels.', 'Heterogeneous needs the catalyst in a different phase (often a solid) from the reactants.', 'Enzyme catalysis needs a biological catalyst (a protein); none is used here.', 'In autocatalysis a product of the reaction acts as catalyst; here the catalyst is added.',
          'O/W and W/O swapped: check which liquid forms the droplets.', 'A foam is gas in a liquid; an emulsion is a liquid in a liquid.', 'An aerosol is liquid in a gas; an emulsion is a liquid in a liquid.'] } } }
  ]);
})();
