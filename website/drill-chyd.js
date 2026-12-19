// Exam Drill chapter: Hydrogen and its Compounds (AP Inter 1st year chemistry / JEE Main). Original problems; facts at textbook level.
(function () {
  const r2 = x => Math.round(x * 100) / 100;
  const W = (en, te, ta, kn, ml, k, x) => ({ L: { en, te, ta, kn, ml }, k, x });
  const HY = [
    W('ionic (saline) hydride', 'అయానిక (లవణీయ) హైడ్రైడ్', 'அயனி (உப்பு வகை) ஹைட்ரைடு', 'ಅಯಾನಿಕ (ಲವಣೀಯ) ಹೈಡ್ರೈಡ್', 'അയോണിക (ലവണ) ഹൈഡ്രൈഡ്', 'w-hion', 1),
    W('electron-deficient covalent hydride', 'ఎలక్ట్రాన్ లోపం గల సమయోజనీయ హైడ్రైడ్', 'எலக்ட்ரான் பற்றாக்குறை சகப்பிணைப்பு ஹைட்ரைடு', 'ಎಲೆಕ್ಟ್ರಾನ್ ಕೊರತೆಯ ಸಹವೇಲೆನ್ಸೀಯ ಹೈಡ್ರೈಡ್', 'ഇലക്ട്രോൺ കുറവുള്ള സഹസംയോജക ഹൈഡ്രൈഡ്', 'w-hdef', 2),
    W('electron-precise covalent hydride', 'ఎలక్ట్రాన్ కచ్చితమైన సమయోజనీయ హైడ్రైడ్', 'எலக்ட்ரான் துல்லிய சகப்பிணைப்பு ஹைட்ரைடு', 'ಎಲೆಕ್ಟ್ರಾನ್ ನಿಖರ ಸಹವೇಲೆನ್ಸೀಯ ಹೈಡ್ರೈಡ್', 'ഇലക്ട്രോൺ കൃത്യ സഹസംയോജക ഹൈഡ്രൈഡ്', 'w-hpre', 3),
    W('electron-rich covalent hydride', 'ఎలక్ట్రాన్ సమృద్ధ సమయోజనీయ హైడ్రైడ్', 'எலக்ட்ரான் மிகை சகப்பிணைப்பு ஹைட்ரைடு', 'ಎಲೆಕ್ಟ್ರಾನ್ ಸಮೃದ್ಧ ಸಹವೇಲೆನ್ಸೀಯ ಹೈಡ್ರೈಡ್', 'ഇലക്ട്രോൺ സമ്പുഷ്ട സഹസംയോജക ഹൈഡ്രൈഡ്', 'w-hric', 4),
    W('metallic (interstitial) hydride', 'లోహ (అంతరాళ) హైడ్రైడ్', 'உலோக (இடைச்செருகல்) ஹைட்ரைடு', 'ಲೋಹೀಯ (ಅಂತರಾಳ) ಹೈಡ್ರೈಡ್', 'ലോഹ (ഇടയിട) ഹൈഡ്രൈഡ്', 'w-hmet', 5)];
  const deg = a => ({ h: a + '°', k: 'd' + a, x: a });
  const pm = a => ({ h: a + ' pm', k: 'p' + a, x: a });
  const hyb = i => ({ h: ['sp', 'sp²', 'sp³', 'sp³d'][i], k: 'hy' + i, x: 10 + i });
  const ox = (h, x) => ({ h, k: 'o' + x, x });
  const fo = (s, i) => ({ h: s, k: 'f-' + s, x: 100 + i });

  DR.add('chyd', { subj: 'chemistry', name: { en: 'Hydrogen and its Compounds' }, sub: { en: 'Isotopes, hydrides, hardness of water, volume strength of H₂O₂, structures, uses' } }, [
    { id: 'chyd1', type: 'num', make(r) {
        // [formula, mass numbers of the H atoms, oxygen atoms]
        const B = [['D₂O', [2, 2], 1], ['HDO', [1, 2], 1], ['T₂O', [3, 3], 1], ['HTO', [1, 3], 1], ['DTO', [2, 3], 1], ['D₂O₂', [2, 2], 2], ['T₂O₂', [3, 3], 2]];
        for (;;) {
          const [X, h, o] = r.pick(B), mode = r.int(0, 1), sA = h[0] + h[1], same = h[0] === h[1];
          if (mode === 0) {
            const ans = sA - 2 + 8 * o; if (ans === 0) continue;
            const wr = [[sA + 8 * o, 0]]; if (o) wr.push([sA - 2, 1]); if (same) wr.push([h[0] - 1 + 8 * o, 2]); else wr.push([2 * (h[1] - 1) + 8 * o, 7]); wr.push([2 + 8 * o, 6]);
            return { v: { X, qI: 0, how: 'n = (' + (h[0] - 1) + ' + ' + (h[1] - 1) + ')' + (o === 2 ? ' + 8 + 8' : ' + 8') }, ans, wr };
          }
          const ans = sA + 16 * o, wr = [[2 + 16 * o, 3]]; if (same) wr.push([h[0] + 16 * o, 4]); if (!same) wr.push([2 * h[1] + 16 * o, 7]); if (o) wr.push([sA + 8 * o, 5]); wr.push([sA - 2 + 8 * o, 6]);
          return { v: { X, qI: 1, how: 'M = ' + h[0] + ' + ' + h[1] + (o === 2 ? ' + 16 + 16' : ' + 16') }, ans, wr };
        }
      },
      T: { en: { w: { q: ['the total number of neutrons in one molecule', 'the molar mass (g mol⁻¹)'] },
        q: 'Find {q} of <b>{X}</b>. Protium ¹H, deuterium ²H (D), tritium ³H (T); oxygen is ¹⁶O.',
        s: 'Protium has 0 neutrons, deuterium 1, tritium 2; ¹⁶O has 8 neutrons and mass 16. {how} = {ans}.',
        t: ['Neutrons = mass number − 1 for each hydrogen isotope; you used the mass numbers.', 'Do not forget the 8 neutrons of each oxygen atom.', 'There are two hydrogen atoms; count both.', 'D and T are heavier than ordinary H: use mass 2 for D and 3 for T.', 'There are two hydrogen atoms; add both masses.', 'The mass of each oxygen is 16; 8 is its atomic number.', 'That counts something else (protons or neutrons); re-read what is asked.', 'The two hydrogens are different isotopes; count each one separately.'] } } },

    { id: 'chyd2', type: 'mcq', make(r) {
        const B = [['NaH', 0], ['LiH', 0], ['KH', 0], ['CaH₂', 0], ['B₂H₆', 1], ['CH₄', 2], ['SiH₄', 2], ['GeH₄', 2],
          ['NH₃', 3], ['H₂O', 3], ['HF', 3], ['PH₃', 3], ['H₂S', 3], ['PdH₀.₆', 4], ['LaH₂.₈₇', 4], ['TiH₁.₅', 4]];
        const [X, c] = r.pick(B), o = r.shuffle([0, 1, 2, 3, 4].filter(i => i !== c)).slice(0, 3);
        return { v: { X }, ans: HY[c], wr: o.map(i => [HY[i], i]) };
      },
      T: { en: { q: 'The hydride <b>{X}</b> is best classified as',
        s: 'Ionic: most s-block metals. Electron-deficient: group 13 (B₂H₆). Electron-precise: group 14 (CH₄). Electron-rich: groups 15–17 (NH₃, H₂O, HF). Metallic: d- and f-block, often non-stoichiometric. So {X}: {ans}.',
        t: ['Ionic hydrides are formed by s-block metals; {X} is not one.', 'Electron-deficient hydrides are formed by group 13 elements (like B₂H₆); {X} is not one.', 'Electron-precise hydrides are formed by group 14 elements (like CH₄); {X} is not one.', 'Electron-rich hydrides have lone pairs (groups 15–17); {X} is not one.', 'Metallic hydrides are formed by d- and f-block metals and are often non-stoichiometric; {X} is not one.'] } } },

    { id: 'chyd3', type: 'num', make(r) {
        const T = [['Ca(HCO₃)₂', 162], ['Mg(HCO₃)₂', 146]], P = [['CaCl₂', 111], ['MgCl₂', 95], ['CaSO₄', 136], ['MgSO₄', 120]];
        const [S1, M1] = r.pick(T), [S2, M2] = r.pick(P), H1 = r.pick([50, 100, 150, 200]), H2 = r.pick([50, 100, 150, 200]), V = r.pick([1, 2, 5]), kind = r.int(0, 2);
        const c1 = H1 * M1 / 100, c2 = H2 * M2 / 100;
        const ans = [H1 + H2, H1, H2][kind], raw = [c1 + c2, c1, c2][kind];
        const wr = [[raw, 0], [kind === 0 ? H1 : H1 + H2, 1]];
        if (V > 1) wr.push([ans * V, 2]);
        wr.push([r2([c1 * M1 + c2 * M2, c1 * M1, c2 * M2][kind] / 100), 3]);
        if (kind === 2) wr.push([H1, 1]);
        return { v: { V, S1, S2, M1, M2, m1: DR.n(c1 * V), m2: DR.n(c2 * V), c1: DR.n(c1), c2: DR.n(c2), H1, H2, kI: kind }, ans, wr };
      },
      T: { en: { w: { k: ['total', 'temporary', 'permanent'] },
        q: '<b>{V} L</b> of water contains <b>{m1} mg {S1}</b> and <b>{m2} mg {S2}</b>. Find its <b>{k}</b> hardness in ppm of CaCO₃. Molar masses: {S1} = {M1}, {S2} = {M2}, CaCO₃ = 100.',
        s: 'Per litre: {c1} mg {S1}, {c2} mg {S2}. As CaCO₃: {c1} × 100 ⁄ {M1} = {H1} ppm (bicarbonate → temporary); {c2} × 100 ⁄ {M2} = {H2} ppm (permanent). So the {k} hardness = {ans} ppm.',
        t: ['Convert each salt to its CaCO₃ equivalent: multiply by 100 ⁄ M.', 'Temporary hardness comes from bicarbonates only, permanent from chlorides and sulphates; total is the sum.', 'ppm is mg per litre: divide by the {V} L volume.', 'Multiply by 100 ⁄ M, not by M ⁄ 100.'] } } },

    { id: 'chyd4', type: 'num', make(r) {
        const mode = r.int(0, 2);
        if (mode === 0) { const M = r.pick([0.5, 1, 1.5, 2, 2.5, 3]);
          return { v: { gI: 0, wI: 0, gv: M + ' M', how: 'VS = 11.2 × M = 11.2 × ' + M }, ans: r2(11.2 * M), wr: [[r2(22.4 * M), 0], [r2(5.6 * M), 1], [r2(M / 11.2), 2]] }; }
        const VS = r.pick([5.6, 11.2, 16.8, 22.4, 28, 33.6]), M = r2(VS / 11.2);
        if (mode === 1) return { v: { gI: 1, wI: 1, gv: VS, how: 'M = VS ⁄ 11.2 = ' + VS + ' ⁄ 11.2' }, ans: M, wr: [[r2(VS / 22.4), 0], [r2(VS / 5.6), 1], [r2(VS * 11.2), 2]] };
        return { v: { gI: 1, wI: 2, gv: VS, how: 'M = ' + VS + ' ⁄ 11.2 = ' + DR.n(M) + ' M → ' + DR.n(M) + ' × 34 = ' + DR.n(M * 34) + ' g L⁻¹ → ÷ 10' }, ans: r2(M * 3.4), wr: [[r2(M * 34), 3], [M, 4], [r2(VS / 22.4 * 3.4), 0]] };
      },
      T: { en: { w: { g: ['molarity', 'volume strength'], w: ['volume strength', 'molarity (M)', 'strength in % (w/v)'] },
        q: 'An H₂O₂ solution has {g} <b>{gv}</b>. Find its {w}. (2H₂O₂ → 2H₂O + O₂; 1 mol O₂ = 22.4 L at STP; H₂O₂ = 34 g mol⁻¹.)',
        s: '1 mol H₂O₂ gives ½ mol O₂ = 11.2 L at STP, so volume strength (VS) = 11.2 × M. {how} = {ans}.',
        t: ['Two H₂O₂ give one O₂, so 1 mol H₂O₂ gives 11.2 L of O₂, not 22.4 L.', '5.6 goes with normality (volume strength = 5.6 × N); for molarity use 11.2.', 'Formula upside down: volume strength = 11.2 × M.', '% (w/v) is grams in 100 mL: divide grams per litre by 10.', 'Molarity is not a percentage; multiply by 34 g mol⁻¹ first.'] } } },

    { id: 'chyd5', type: 'mcq', make(r) {
        const B = [
          [deg(111.5), [[deg(90.2), 0], [deg(104.5), 1], [deg(109.5), 2]]],
          [deg(90.2), [[deg(111.5), 0], [deg(104.5), 1], [deg(109.5), 2]]],
          [deg(104.5), [[deg(109.5), 2], [deg(111.5), 1], [deg(107), 3]]],
          [pm(147.5), [[pm(145.8), 0], [pm(121), 4], [pm(95.7), 1]]],
          [pm(95.7), [[pm(147.5), 1], [pm(276), 5], [pm(74), 6]]],
          [deg(94.8), [[deg(101.9), 0], [deg(111.5), 11], [deg(104.5), 1]]],
          [ox('−1', -1), [[ox('−2', -2), 7], [ox('+1', 1), 8], [ox('−½', -0.5), 9]]],
          [hyb(2), [[hyb(1), 10], [hyb(0), 10], [hyb(3), 10]]],
          [hyb(2), [[hyb(1), 10], [hyb(0), 10], [hyb(3), 10]]],
          [{ h: '2', k: 'lp2', x: 2 }, [[{ h: '1', k: 'lp1', x: 1 }, 12], [{ h: '0', k: 'lp0', x: 0 }, 12], [{ h: '3', k: 'lp3', x: 3 }, 12]]],
          [{ h: '4', k: 'cn4', x: 4 }, [[{ h: '2', k: 'cn2', x: 2 }, 13], [{ h: '6', k: 'cn6', x: 6 }, 14], [{ h: '3', k: 'cn3', x: 3 }, 13]]]];
        const i = r.int(0, B.length - 1);
        return { v: { qI: i }, ans: B[i][0], wr: B[i][1] };
      },
      T: { en: { w: { q: ['The dihedral angle of H₂O₂ in the gas phase is', 'The dihedral angle of H₂O₂ in the solid phase is', 'The H–O–H bond angle in a water molecule (gas) is', 'The O–O bond length in H₂O₂ (gas phase) is', 'The O–H bond length in a water molecule (gas) is', 'The O–O–H bond angle in H₂O₂ (gas phase) is', 'The oxidation state of oxygen in H₂O₂ is', 'The hybridisation of oxygen in H₂O₂ is', 'The hybridisation of oxygen in H₂O is', 'The number of lone pairs on the oxygen atom of H₂O is', 'In ice, the number of oxygen atoms around each oxygen atom (tetrahedral arrangement) is'] },
        q: '{q}',
        s: 'H₂O₂ has an open-book (non-planar) structure: gas phase dihedral 111.5°, O–O 147.5 pm, O–O–H 94.8°; solid phase dihedral 90.2°, O–O 145.8 pm. Water is bent: H–O–H 104.5°, O–H 95.7 pm; O is sp³ with 2 lone pairs. Answer: {ans}.',
        t: ['You mixed up the gas-phase and solid-phase values of H₂O₂.', 'That value belongs to the other molecule (H₂O vs H₂O₂).', '109.5° is only the ideal tetrahedral angle, not this measured value.', '107° is the bond angle in NH₃, not in H₂O.', '121 pm is the O=O double bond in O₂; the O–O single bond is longer.', '276 pm is the O···O distance between neighbours in ice.', '74 pm is the H–H bond length in H₂.', 'O is −2 in most compounds, but −1 in peroxides.', 'H is +1, so O in H₂O₂ must be negative.', '−½ is the oxidation state of O in superoxides like KO₂.', 'Count the lone pairs too: 2 σ bonds + 2 lone pairs = 4 pairs, so sp³.', 'That is the dihedral angle, not the O–O–H bond angle.', 'O has 6 valence electrons; 2 are used in bonds, leaving 2 lone pairs.', 'Each O has 2 covalent H and 2 hydrogen-bonded H, giving 4 O neighbours in a tetrahedron.', 'The hexagonal rings in ice are not the number of neighbours; each O has 4 O neighbours.'] } } },

    { id: 'chyd6', type: 'mcq', make(r) {
        const S = [fo('D₂O', 0), fo('H₂O₂', 1), fo('H₂', 2), fo('Na₆P₆O₁₈ (Calgon)', 3), fo('Ca(OH)₂', 4)];
        const U = [0, 0, 1, 1, 1, 2, 2, 2, 3, 4];
        const u = r.int(0, U.length - 1), c = U[u], o = r.shuffle([0, 1, 2, 3, 4].filter(i => i !== c)).slice(0, 3);
        return { v: { uI: u }, ans: S[c], wr: o.map(i => [S[i], i]) };
      },
      T: { en: { w: { u: ['as a moderator in nuclear reactors', 'as a tracer to study reaction mechanisms (exchange reactions)', 'for bleaching textiles, paper pulp and hair', 'to restore the white colour of old lead paintings (PbS → PbSO₄)', 'as a mild antiseptic (perhydrol)', 'as rocket fuel (in liquid form)', 'to hydrogenate vegetable oils into vanaspati fat', 'to make ammonia by the Haber process', 'to remove permanent hardness of water', 'to remove temporary hardness of water (Clark\'s method)'] },
        q: 'Which substance is used {u}?',
        s: 'D₂O: moderator, tracer. H₂O₂: bleaching, antiseptic, restoring old paintings. H₂: rocket fuel, vanaspati, NH₃. Calgon: permanent hardness. Ca(OH)₂: temporary hardness. Answer: {ans}.',
        t: ['D₂O (heavy water) is used as a moderator in nuclear reactors and as a tracer, not for this.', 'H₂O₂ is used for bleaching, as a mild antiseptic and to restore old paintings, not for this.', 'H₂ is used as rocket fuel, for vanaspati and for making NH₃, not for this.', 'Calgon is used to remove permanent hardness of water, not for this.', 'Ca(OH)₂ (slaked lime) removes temporary hardness (Clark\'s method), not for this.'] } } }
  ]);
})();
