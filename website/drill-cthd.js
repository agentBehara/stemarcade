// Exam Drill chapter: Chemical Thermodynamics (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = x => Math.round(x * 100) / 100;
  const pick3 = (ans, cand) => { // first 3 candidates whose rounded value differs from the answer and from each other
    const seen = new Set([Math.round(ans * 100)]), out = [];
    cand.forEach(([x, t]) => { const k = Math.round(x * 100); if (isFinite(x) && !seen.has(k) && out.length < 3) { seen.add(k); out.push([rd(x), t]); } });
    return out;
  };

  // cthd1: [equation, Δn(gas), Δn(all species), heat sign (−1 released), typical |ΔH| in kJ]
  const DU = [
    ['CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)', -2, 0, -1, 890],
    ['2H₂(g) + O₂(g) → 2H₂O(l)', -3, -1, -1, 572],
    ['C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)', -1, 1, -1, 1367],
    ['C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l)', -3, 1, -1, 2220],
    ['C₂H₂(g) + 5⁄2 O₂(g) → 2CO₂(g) + H₂O(l)', -1.5, -0.5, -1, 1300],
    ['C₆H₆(l) + 15⁄2 O₂(g) → 6CO₂(g) + 3H₂O(l)', -1.5, 0.5, -1, 3268],
    ['C(s) + 2H₂(g) → CH₄(g)', -1, -2, -1, 75],
    ['NH₄Cl(s) → NH₃(g) + HCl(g)', 2, 1, 1, 176],
    ['H₂O(l) → H₂O(g)', 1, 0, 1, 44]
  ];

  // cthd2: Hess's law sets: data [equation, typical ΔH], coefficients, target
  const HS = [
    [[['C(s) + O₂(g) → CO₂(g)', -393], ['CO(g) + ½O₂(g) → CO₂(g)', -283]], [1, -1], 'C(s) + ½O₂(g) → CO(g)'],
    [[['C(s) + O₂(g) → CO₂(g)', -393], ['H₂(g) + ½O₂(g) → H₂O(l)', -286], ['CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)', -890]], [1, 2, -1], 'C(s) + 2H₂(g) → CH₄(g)'],
    [[['S(s) + O₂(g) → SO₂(g)', -297], ['2SO₂(g) + O₂(g) → 2SO₃(g)', -198]], [1, 0.5], 'S(s) + 3⁄2 O₂(g) → SO₃(g)'],
    [[['N₂(g) + O₂(g) → 2NO(g)', 180], ['2NO(g) + O₂(g) → 2NO₂(g)', -114]], [0.5, 0.5], '½N₂(g) + O₂(g) → NO₂(g)'],
    [[['C₂H₄(g) + 3O₂(g) → 2CO₂(g) + 2H₂O(l)', -1411], ['H₂(g) + ½O₂(g) → H₂O(l)', -286], ['C₂H₆(g) + 7⁄2 O₂(g) → 2CO₂(g) + 3H₂O(l)', -1560]], [1, 1, -1], 'C₂H₄(g) + H₂(g) → C₂H₆(g)'],
    [[['C(s) + O₂(g) → CO₂(g)', -393], ['H₂(g) + ½O₂(g) → H₂O(l)', -286], ['C₂H₂(g) + 5⁄2 O₂(g) → 2CO₂(g) + H₂O(l)', -1300]], [2, 1, -1], '2C(s) + H₂(g) → C₂H₂(g)']
  ];

  // cthd3: bond enthalpies (kJ mol⁻¹) and reactions [equation, reactants, products], species = [coef, [[bond, count]...]]
  const BE = { 'H–H': 436, 'Cl–Cl': 242, 'H–Cl': 431, 'N≡N': 946, 'N–H': 391, 'O=O': 498, 'O–H': 463, 'C=C': 614, 'C–C': 347, 'C–H': 414, 'C=O': 804, 'C–Cl': 330, 'Br–Br': 193, 'H–Br': 366 };
  const BR = [
    ['H₂ + Cl₂ → 2HCl', [[1, [['H–H', 1]]], [1, [['Cl–Cl', 1]]]], [[2, [['H–Cl', 1]]]]],
    ['N₂ + 3H₂ → 2NH₃', [[1, [['N≡N', 1]]], [3, [['H–H', 1]]]], [[2, [['N–H', 3]]]]],
    ['2H₂ + O₂ → 2H₂O', [[2, [['H–H', 1]]], [1, [['O=O', 1]]]], [[2, [['O–H', 2]]]]],
    ['C₂H₄ + H₂ → C₂H₆', [[1, [['C=C', 1], ['C–H', 4]]], [1, [['H–H', 1]]]], [[1, [['C–C', 1], ['C–H', 6]]]]],
    ['CH₄ + 2O₂ → CO₂ + 2H₂O', [[1, [['C–H', 4]]], [2, [['O=O', 1]]]], [[1, [['C=O', 2]]], [2, [['O–H', 2]]]]],
    ['CH₄ + Cl₂ → CH₃Cl + HCl', [[1, [['C–H', 4]]], [1, [['Cl–Cl', 1]]]], [[1, [['C–H', 3], ['C–Cl', 1]]], [1, [['H–Cl', 1]]]]],
    ['H₂ + Br₂ → 2HBr', [[1, [['H–H', 1]]], [1, [['Br–Br', 1]]]], [[2, [['H–Br', 1]]]]],
    ['C₂H₄ + Cl₂ → C₂H₄Cl₂', [[1, [['C=C', 1], ['C–H', 4]]], [1, [['Cl–Cl', 1]]]], [[1, [['C–C', 1], ['C–H', 4], ['C–Cl', 2]]]]]
  ];

  // cthd6: properties [key, extensive?, molar/specific?, en, te, ta, kn, ml]
  const PR = [
    ['mass', 1, 0, 'mass', 'ద్రవ్యరాశి', 'நிறை', 'ರಾಶಿ', 'മാസ്'],
    ['vol', 1, 0, 'volume', 'ఘనపరిమాణం', 'கனஅளவு', 'ಗಾತ್ರ', 'വ്യാപ്തം'],
    ['ie', 1, 0, 'internal energy', 'అంతర్గత శక్తి', 'அக ஆற்றல்', 'ಆಂತರಿಕ ಶಕ್ತಿ', 'ആന്തരികോർജം'],
    ['enth', 1, 0, 'enthalpy', 'ఎంథాల్పీ', 'என்தால்பி', 'ಎಂಥಾಲ್ಪಿ', 'എൻഥാൽപി'],
    ['entr', 1, 0, 'entropy', 'ఎంట్రోపీ', 'என்ட்ரோபி', 'ಎಂಟ್ರೋಪಿ', 'എൻട്രോപി'],
    ['hc', 1, 0, 'heat capacity', 'ఉష్ణ సామర్థ్యం', 'வெப்ப ஏற்புத்திறன்', 'ಉಷ್ಣ ಧಾರಕತೆ', 'താപധാരിത'],
    ['gibbs', 1, 0, 'Gibbs energy', 'గిబ్స్ శక్తి', 'கிப்ஸ் ஆற்றல்', 'ಗಿಬ್ಸ್ ಶಕ್ತಿ', 'ഗിബ്സ് ഊർജം'],
    ['nmol', 1, 0, 'number of moles', 'మోల్‌ల సంఖ్య', 'மோல்களின் எண்ணிக்கை', 'ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ', 'മോളുകളുടെ എണ്ണം'],
    ['temp', 0, 0, 'temperature', 'ఉష్ణోగ్రత', 'வெப்பநிலை', 'ತಾಪ', 'താപനില'],
    ['pres', 0, 0, 'pressure', 'పీడనం', 'அழுத்தம்', 'ಒತ್ತಡ', 'മർദം'],
    ['dens', 0, 0, 'density', 'సాంద్రత', 'அடர்த்தி', 'ಸಾಂದ್ರತೆ', 'സാന്ദ്രത'],
    ['bp', 0, 0, 'boiling point', 'బాష్పీభవన స్థానం', 'கொதிநிலை', 'ಕುದಿಬಿಂದು', 'തിളനില'],
    ['visc', 0, 0, 'viscosity', 'స్నిగ్ధత', 'பாகுநிலை', 'ಸ್ನಿಗ್ಧತೆ', 'വിസ്കോസിറ്റി'],
    ['st', 0, 0, 'surface tension', 'తలతన్యత', 'பரப்பு இழுவிசை', 'ಮೇಲ್ಮೈ ಸೆಳೆತ', 'പ്രതലബലം'],
    ['ri', 0, 0, 'refractive index', 'వక్రీభవన గుణకం', 'ஒளிவிலகல் எண்', 'ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ', 'അപവർത്തനാങ്കം'],
    ['mhc', 0, 1, 'molar heat capacity', 'మోలార్ ఉష్ణ సామర్థ్యం', 'மோலார் வெப்ப ஏற்புத்திறன்', 'ಮೋಲಾರ್ ಉಷ್ಣ ಧಾರಕತೆ', 'മോളാർ താപധാരിത'],
    ['sh', 0, 1, 'specific heat', 'విశిష్టోష్ణం', 'தன் வெப்ப ஏற்புத்திறன்', 'ವಿಶಿಷ್ಟೋಷ್ಣ', 'വിശിഷ്ട താപധാരിത'],
    ['mv', 0, 1, 'molar volume', 'మోలార్ ఘనపరిమాణం', 'மோலார் கனஅளவு', 'ಮೋಲಾರ್ ಗಾತ್ರ', 'മോളാർ വ്യാപ്തം']
  ];
  const word = (p, i) => ({ L: { en: p[3], te: p[4], ta: p[5], kn: p[6], ml: p[7] }, k: 'w-' + p[0], x: i + 1 });

  DR.add('cthd', { subj: 'chemistry', name: { en: 'Chemical Thermodynamics' }, sub: { en: 'First law, ΔH and ΔU, Hess\'s law, bond enthalpy, ΔG and K, properties' } }, [
    { id: 'cthd1', type: 'mcq', unit: 'kJ', make(r) {
        const [eq, dn, dall, sg, H0] = r.pick(DU), q = H0 + r.int(-8, 8), qs = sg * q, RT = 8.314 * 300 / 1000;
        const ans = rd(qs - dn * RT);
        const wr = pick3(ans, [[qs + dn * RT, 0], [-qs - dn * RT, 1], [qs - dall * RT, 2], [qs - dn * RT * 1000, 3]]);
        return { v: { eq, q, hqI: sg < 0 ? 0 : 1, qs: DR.n(qs), dn: DR.n(dn), w: DR.n(-dn * RT) }, ans, wr };
      },
      T: { en: { w: { hq: ['releases', 'absorbs'] }, q: 'At 300 K and constant pressure, the reaction {eq} <b>{hq}</b> <b>{q} kJ</b> of heat. Find ΔU (in kJ). R = 8.314 J mol⁻¹ K⁻¹.',
        s: 'At constant pressure q = ΔH = {qs} kJ. Δn<sub>g</sub> = {dn} (gases only). Work done on the system w = −Δn<sub>g</sub>RT = {w} kJ (RT = 2.494 kJ). ΔU = q + w = {ans} kJ.',
        t: ['Sign of w: work done on the system at constant pressure is w = −Δn<sub>g</sub>RT (so ΔU = ΔH − Δn<sub>g</sub>RT).', 'Sign of q: heat released by the system is negative, heat absorbed is positive.', 'Count only gas moles in Δn<sub>g</sub>; leave out liquids and solids.', 'RT must be in kJ: 8.314 × 300 J = 2.494 kJ.'] } } },

    { id: 'cthd2', type: 'num', unit: 'kJ', make(r) {
        const [data, c, tg] = r.pick(HS);
        const d = data.map(([, h]) => h + 2 * r.int(-3, 3));
        const sum = f => d.reduce((s, x, i) => s + f(c[i]) * x, 0);
        const ans = sum(x => x);
        const wr = pick3(ans, [[sum(x => Math.abs(x)), 0], [sum(x => Math.sign(x)), 1], [-ans, 2], [sum(() => 1), 3], [d[0], 4]]);
        const list = data.map(([e], i) => '(' + (i + 1) + ') ' + e + ', ΔH = ' + DR.n(d[i]) + ' kJ').join('; ');
        const comb = c.map((x, i) => (i === 0 ? (x < 0 ? '−' : '') : (x < 0 ? ' − ' : ' + ')) + (Math.abs(x) === 1 ? '' : (Math.abs(x) === 0.5 ? '½' : Math.abs(x)) + '×') + '(' + (i + 1) + ')').join('');
        return { v: { list, tg, comb }, ans, wr };
      },
      T: { en: { q: 'Given: {list}. Find ΔH (in kJ) for <b>{tg}</b>.',
        s: 'Arrange the given equations to add up to the target: target = {comb}. Do the same to the ΔH values: ΔH = {ans} kJ.',
        t: ['When a reaction is reversed, the sign of its ΔH must change.', 'When an equation is multiplied by a number, its ΔH is multiplied by the same number.', 'Overall sign error: check which side each substance is on in the target.', 'Just adding all the given ΔH values does not give the target reaction.', 'You need to combine all the given reactions, not use just one.'] } } },

    { id: 'cthd3', type: 'num', unit: 'kJ', make(r) {
        const [eq, R, P] = r.pick(BR);
        const be = {}; Object.keys(BE).forEach(k => { be[k] = BE[k] + 2 * r.int(-3, 3); });
        const tot = (side, fc, fn) => side.reduce((s, [c, bonds]) => s + fc(c) * bonds.reduce((t, [b, n]) => t + fn(n) * be[b], 0), 0);
        const id = x => x, one = () => 1;
        const br = tot(R, id, id), fm = tot(P, id, id), ans = br - fm;
        const wr = pick3(ans, [[-ans, 0], [tot(R, one, id) - tot(P, one, id), 1], [tot(R, id, one) - tot(P, id, one), 2], [br, 3]]);
        const used = [];
        R.concat(P).forEach(([, bonds]) => bonds.forEach(([b]) => { if (used.indexOf(b) < 0) used.push(b); }));
        return { v: { eq, list: used.map(b => b + ' ' + be[b]).join(', '), br, fm }, ans, wr };
      },
      T: { en: { q: 'Bond enthalpies (kJ mol⁻¹): {list}. Find ΔH (in kJ) for <b>{eq}</b> (all gases).',
        s: 'ΔH = Σ(bonds broken) − Σ(bonds formed), counting every bond in every molecule. Bonds broken = {br} kJ, bonds formed = {fm} kJ. ΔH = {br} − {fm} = {ans} kJ.',
        t: ['Reversed: ΔH = bonds broken − bonds formed (breaking bonds needs energy).', 'Multiply by the number of molecules in the balanced equation.', 'Count all bonds of each kind in a molecule, not just one.', 'Forming bonds releases energy: subtract the bonds formed.'] } } },

    { id: 'cthd4', type: 'num', unit: 'K', make(r) {
        for (;;) {
          const S = r.pick([80, 100, 120, 125, 150, 160, 200, 250]), T = 50 * r.int(6, 30), H = T * S / 1000;
          if (!ok2(H) || H === 0) continue;
          const neg = r() < 0.5, sg = neg ? -1 : 1;
          return { v: { H: DR.n(sg * H), S: DR.n(sg * S), dirI: neg ? 1 : 0 }, ans: T, wr: [[rd(T / 1000), 0], [T - 273, 1], [T + 273, 2]] };
        }
      },
      T: { en: { w: { dir: ['above', 'below'] }, q: 'For a reaction, ΔH = <b>{H} kJ mol⁻¹</b> and ΔS = <b>{S} J K⁻¹ mol⁻¹</b>. It is spontaneous only <b>{dir}</b> a certain temperature. Find that temperature (in K).',
        s: 'At the turning point ΔG = ΔH − TΔS = 0, so T = ΔH ⁄ ΔS = ({H} × 1000 J) ⁄ ({S} J K⁻¹) = {ans} K. The reaction is spontaneous {dir} this temperature.',
        t: ['Convert ΔH to joules (× 1000) before dividing by ΔS in J K⁻¹.', 'The answer is already in kelvin; do not subtract 273.', 'ΔH ⁄ ΔS already gives kelvin; do not add 273.'] } } },

    { id: 'cthd5', type: 'num', make(r) {
        for (;;) {
          const S = r.pick([-150, -100, -50, 50, 100, 150, 200]), n = r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
          const H = rd(-5.7 * n + 0.298 * S), G = rd(H - 0.298 * S);
          if (Math.abs(G + 5.7 * n) > 1e-6) continue;
          return { v: { H: DR.n(H), S: DR.n(S), G: DR.n(G) }, ans: n, wr: [[rd(-(H - 298 * S) / 5.7), 0], [-n, 1], [rd(-(H + 0.298 * S) / 5.7), 2]] };
        }
      },
      T: { en: { q: 'For a reaction at 298 K, ΔH° = <b>{H} kJ mol⁻¹</b> and ΔS° = <b>{S} J K⁻¹ mol⁻¹</b>. Find log K. Take 2.303RT = 5.7 kJ mol⁻¹.',
        s: 'ΔG° = ΔH° − TΔS° = {H} − 298 × ({S} ⁄ 1000) = {G} kJ mol⁻¹. ΔG° = −2.303RT log K, so log K = −({G}) ⁄ 5.7 = {ans}.',
        t: ['Convert ΔS° to kJ K⁻¹ (÷ 1000) before using it with ΔH° in kJ.', 'Sign error: log K = −ΔG° ⁄ 2.303RT, so a negative ΔG° gives a positive log K.', 'ΔG° = ΔH° − TΔS° (minus, not plus).'] } } },

    { id: 'cthd6', type: 'mcq', make(r) {
        const kI = r.int(0, 1), wantExt = kI === 1;
        const good = PR.filter(p => !!p[1] === wantExt), bad = PR.filter(p => !!p[1] !== wantExt);
        const a = r.pick(good), w3 = r.shuffle(bad).slice(0, 3);
        const idx = p => PR.indexOf(p);
        return { v: { kI }, ans: word(a, idx(a)), wr: w3.map(p => [word(p, idx(p)), p[1] ? 0 : (p[2] ? 2 : 1)]) };
      },
      T: { en: { w: { k: ['an intensive', 'an extensive'] }, q: 'Which of these is <b>{k}</b> property?',
        s: 'An extensive property depends on the amount of matter (mass, volume, U, H, S, G, heat capacity). An intensive property does not (temperature, pressure, density, molar and specific quantities). Answer: {ans}.',
        t: ['That property grows with the amount of matter, so it is extensive.', 'That property does not depend on the amount of matter, so it is intensive.', 'Molar and specific quantities (per mole or per gram) are intensive, even though the plain quantity is extensive.'] } } }
  ]);
})();
