// Exam Drill chapter: Chemical Bonding and Molecular Structure (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const W = (k, x, L) => ({ L, k, x });
  const hs = s => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 1000003, 7);
  const fv = s => ({ h: s, k: 'm' + s, x: hs(s) });
  const HY = ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²'].map((h, i) => ({ h, k: 'hy' + i, x: 300 + i }));
  const SH = [
    W('w-lin', 401, { en: 'linear', te: 'రేఖీయ', ta: 'நேர்கோட்டு', kn: 'ರೇಖೀಯ', ml: 'രേഖീയം' }),
    W('w-tpl', 402, { en: 'trigonal planar', te: 'త్రికోణీయ సమతల', ta: 'முக்கோணத் தளம்', kn: 'ತ್ರಿಕೋನೀಯ ಸಮತಲ', ml: 'ത്രികോണ സമതലീയം' }),
    W('w-bent', 403, { en: 'bent (V-shaped)', te: 'వంగిన (V-ఆకారం)', ta: 'வளைந்த (V-வடிவம்)', kn: 'ಬಾಗಿದ (V-ಆಕಾರ)', ml: 'വളഞ്ഞത് (V ആകൃതി)' }),
    W('w-tet', 404, { en: 'tetrahedral', te: 'చతుర్ముఖీయ', ta: 'நான்முகி', kn: 'ಚತುಷ್ಫಲಕೀಯ', ml: 'ചതുഷ്ഫലകീയം' }),
    W('w-tpy', 405, { en: 'trigonal pyramidal', te: 'త్రికోణ పిరమిడ్', ta: 'முக்கோணப் பிரமிடு', kn: 'ತ್ರಿಕೋನೀಯ ಪಿರಮಿಡ್', ml: 'ത്രികോണ പിരമിഡീയം' }),
    W('w-tbp', 406, { en: 'trigonal bipyramidal', te: 'త్రికోణ ద్విపిరమిడ్', ta: 'முக்கோண இருபிரமிடு', kn: 'ತ್ರಿಕೋನೀಯ ದ್ವಿಪಿರಮಿಡ್', ml: 'ത്രികോണ ദ്വിപിരമിഡീയം' }),
    W('w-saw', 407, { en: 'see-saw', te: 'సీ-సా', ta: 'சீ-சா', kn: 'ಸೀ-ಸಾ', ml: 'സീ-സോ' }),
    W('w-tsh', 408, { en: 'T-shaped', te: 'T-ఆకారం', ta: 'T-வடிவம்', kn: 'T-ಆಕಾರ', ml: 'T ആകൃതി' }),
    W('w-spy', 409, { en: 'square pyramidal', te: 'చతురస్ర పిరమిడ్', ta: 'சதுரப் பிரமிடு', kn: 'ಚೌಕ ಪಿರಮಿಡ್', ml: 'സമചതുര പിരമിഡീയം' }),
    W('w-spl', 410, { en: 'square planar', te: 'చతురస్ర సమతల', ta: 'சதுரத் தளம்', kn: 'ಚೌಕ ಸಮತಲ', ml: 'സമചതുര സമതലീയം' }),
    W('w-oct', 411, { en: 'octahedral', te: 'అష్టముఖీయ', ta: 'எண்முகி', kn: 'ಅಷ್ಟಫಲಕೀಯ', ml: 'അഷ്ടഫലകീയം' })
  ];
  // shape index from [σ bond pairs][lone pairs]
  const SHP = { '2,0': 0, '3,0': 1, '2,1': 2, '4,0': 3, '3,1': 4, '2,2': 2, '5,0': 5, '4,1': 6, '3,2': 7, '2,3': 0, '6,0': 10, '5,1': 8, '4,2': 9 };
  const shp = (s, l) => SHP[s + ',' + l];
  // [formula, σ bonds on central atom, lone pairs on central atom, π bonds on central atom]
  const MOL = [['CO₂', 2, 0, 2], ['BeCl₂', 2, 0, 0], ['BF₃', 3, 0, 0], ['SO₂', 2, 1, 2], ['SO₃', 3, 0, 3], ['NO₃⁻', 3, 0, 1], ['CO₃²⁻', 3, 0, 1], ['NO₂⁻', 2, 1, 1],
    ['CH₄', 4, 0, 0], ['NH₄⁺', 4, 0, 0], ['SO₄²⁻', 4, 0, 2], ['NH₃', 3, 1, 0], ['H₃O⁺', 3, 1, 0], ['PCl₃', 3, 1, 0], ['H₂O', 2, 2, 0], ['PCl₅', 5, 0, 0], ['SF₄', 4, 1, 0],
    ['ClF₃', 3, 2, 0], ['XeF₂', 2, 3, 0], ['I₃⁻', 2, 3, 0], ['SF₆', 6, 0, 0], ['BrF₅', 5, 1, 0], ['XeF₄', 4, 2, 0], ['ICl₄⁻', 4, 2, 0], ['XeO₃', 3, 1, 3]];
  // σ/π: [formula, σ, π, bonds to H, number of multiple bonds]
  const PI = [['HC≡CH', 3, 2, 2, 1], ['H₂C=CH₂', 5, 1, 4, 1], ['CH₂=CH–CH=CH₂', 9, 2, 6, 2], ['CH≡C–CH=CH₂', 7, 3, 4, 2], ['CH₃–C≡N', 5, 2, 3, 1], ['CH₂=C=CH₂', 6, 2, 4, 2],
    ['HCOOH', 4, 1, 2, 1], ['CH₃COOH', 7, 1, 4, 1], ['(NC)₂C=C(CN)₂', 9, 9, 0, 5], ['CH₂=CH–C≡N', 6, 3, 3, 2], ['H–C≡N', 2, 2, 1, 1], ['CH₃CHO', 6, 1, 4, 1],
    ['CH₃–C≡C–CH₃', 9, 2, 6, 1], ['N≡N', 1, 2, 0, 1]];
  // formal charge: [structure with marked atom *, V, L (non-bonding e⁻), B (bonding e⁻)]
  const FC = [['O₃: O=O*–O', 6, 2, 6], ['O₃: O=O–O*', 6, 6, 2], ['NH₄⁺: N*', 5, 0, 8], ['NO₃⁻: O=N*(–O)–O', 5, 0, 8], ['CO: C*≡O', 4, 2, 6], ['CO: C≡O*', 6, 2, 6],
    ['BF₄⁻: B*', 3, 0, 8], ['H₃O⁺: O*', 6, 2, 6], ['N₃⁻: N=N*=N', 5, 0, 8], ['SO₄²⁻: (O=)₂S*(–O)₂', 6, 0, 12], ['NO₂⁻: O=N*–O', 5, 2, 6], ['CN⁻: C*≡N', 4, 2, 6], ['NH₂⁻: N*', 5, 4, 4]];
  // molecular orbitals
  const LV = [['σ1s', 1, 1], ['σ*1s', 1, -1], ['σ2s', 1, 1], ['σ*2s', 1, -1], ['π2p', 2, 1], ['σ2p', 1, 1], ['π*2p', 2, -1], ['σ*2p', 1, -1]];
  const SUP = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  const mo = (n, light) => {
    const lv = light ? LV : [LV[0], LV[1], LV[2], LV[3], LV[5], LV[4], LV[6], LV[7]];
    let e = n, nb = 0, na = 0, up = 0; const cfg = [];
    for (const [name, g, s] of lv) { if (e <= 0) break; const k = Math.min(e, 2 * g); e -= k; if (s > 0) nb += k; else na += k; up += k <= g ? k : 2 * g - k; cfg.push(name + SUP(k)); }
    return { nb, na, bo: (nb - na) / 2, up, cfg: cfg.join(' ') };
  };
  // [species, electrons, charge]
  const MOS = [['H₂⁺', 1, 1], ['H₂', 2, 0], ['He₂⁺', 3, 1], ['Li₂', 6, 0], ['B₂', 10, 0], ['C₂', 12, 0], ['N₂', 14, 0], ['N₂⁺', 13, 1], ['N₂⁻', 15, -1],
    ['O₂', 16, 0], ['O₂⁺', 15, 1], ['O₂⁻', 17, -1], ['O₂²⁻', 18, -2], ['F₂', 18, 0], ['NO', 15, 0], ['NO⁺', 14, 1], ['CO', 14, 0], ['CN⁻', 14, -1]];
  const NP = ['CO₂', 'BF₃', 'BCl₃', 'CH₄', 'CCl₄', 'PCl₅', 'SF₆', 'BeCl₂', 'XeF₄', 'XeF₂', 'SO₃', 'HC≡CH'];
  const PO = [['H₂O', 0], ['NH₃', 0], ['NF₃', 0], ['SO₂', 0], ['H₂S', 0], ['SF₄', 0], ['ClF₃', 0], ['PCl₃', 0], ['CHCl₃', 1], ['CH₂Cl₂', 1], ['CH₃Cl', 1], ['HCl', 2], ['HF', 2], ['CO', 2]];
  const BP = [
    ['H₂O', [['H₂S', 4], ['H₂Se', 4], ['H₂Te', 4]], 'b.p. (°C): H₂O 100, H₂Te −2, H₂Se −41, H₂S −60.'],
    ['HF', [['HCl', 4], ['HBr', 4], ['HI', 4]], 'b.p. (°C): HF 20, HI −35, HBr −67, HCl −85.'],
    ['C₂H₅OH', [['CH₃OCH₃', 5], ['CH₃CH₂CH₃', 5], ['CH₃Cl', 5]], 'b.p. (°C): C₂H₅OH 78, CH₃Cl −24, CH₃OCH₃ −24, CH₃CH₂CH₃ −42.'],
    ['H₂O', [['HF', 6], ['NH₃', 7], ['CH₄', 5]], 'b.p. (°C): H₂O 100, HF 20, NH₃ −33, CH₄ −161.'],
    ['NH₃', [['PH₃', 4], ['SiH₄', 4], ['CH₄', 5]], 'b.p. (°C): NH₃ −33, PH₃ −88, SiH₄ −112, CH₄ −161.'],
    ['p-O₂NC₆H₄OH', [['o-O₂NC₆H₄OH', 8], ['C₆H₅NO₂', 5], ['C₆H₆', 5]], 'b.p. (°C): p-O₂NC₆H₄OH ≈ 279, o-O₂NC₆H₄OH 216, C₆H₅NO₂ 211, C₆H₆ 80.']
  ];
  // bond angles: [species (largest angle first), angles, trap for swapping each neighbour pair, trap for full reversal]
  const ANG = [
    [['CH₄', 'NH₃', 'H₂O'], [109.5, 107, 104.5], [0, 0], 0],
    [['BF₃', 'CH₄', 'NH₃', 'H₂O'], [120, 109.5, 107, 104.5], [2, 0, 0], 2],
    [['CO₂', 'BF₃', 'CH₄', 'H₂O'], [180, 120, 109.5, 104.5], [2, 2, 0], 2],
    [['NH₄⁺', 'NH₃', 'NH₂⁻'], [109.5, 107, 104.5], [0, 0], 0],
    [['NH₃', 'PH₃', 'AsH₃'], [107, 93.6, 91.8], [1, 1], 1],
    [['H₂O', 'H₂S', 'H₂Se'], [104.5, 92.1, 91], [1, 1], 1],
    [['NH₃', 'H₂O', 'NF₃'], [107, 104.5, 102.3], [0, 3], 3],
    [['BeCl₂', 'BF₃', 'CH₄'], [180, 120, 109.5], [2, 2], 2],
    [['CH₄', 'H₂O', 'H₂S'], [109.5, 104.5, 92.1], [0, 1], 1]
  ];

  DR.add('cbond', { subj: 'chemistry', name: { en: 'Chemical Bonding and Molecular Structure' }, sub: { en: 'Hybridisation, VSEPR shapes, σ/π bonds, formal charge, MO theory, dipole moment, H-bonding' } }, [
    { id: 'cbond1', type: 'mcq', make(r) {
        const [f, sg, lp, pi] = r.pick(MOL), sn = sg + lp, h = sn - 2;
        const wr = [];
        if (lp) wr.push([HY[sg - 2], 0]);
        if (pi && sn + pi <= 6) wr.push([HY[sn + pi - 2], 1]);
        [1, -1, 2, -2, 3, -3].forEach(d => { if (HY[h + d]) wr.push([HY[h + d], 2]); });
        return { v: { f, sg, lp, sn, hy: HY[h].h }, ans: HY[h], wr };
      },
      T: { en: { q: 'What is the hybridisation of the central atom in <b>{f}</b>?',
        s: 'Central atom: {sg} σ bonds + {lp} lone pair(s) = {sn} electron pairs → {ans}.',
        t: ['Lone pairs on the central atom also need hybrid orbitals: count σ bonds + lone pairs.', 'π bonds do not use hybrid orbitals: count only σ bonds and lone pairs.', 'σ bonds + lone pairs = {sn}, so the hybridisation is {hy} (2 sp, 3 sp², 4 sp³, 5 sp³d, 6 sp³d²).'] } } },

    { id: 'cbond2', type: 'mcq', make(r) {
        const [f, sg, lp, pi] = r.pick(MOL), sn = sg + lp, a = shp(sg, lp);
        const wr = [];
        if (lp) { wr.push([SH[shp(sn, 0)], 0]); wr.push([SH[shp(sg, 0)], 1]); }
        if (sn === 5 && lp === 1) wr.push([SH[4], 2]);
        if (sn === 5 && lp === 3) wr.push([SH[2], 2]);
        if (!lp && shp(sg, 1) !== undefined) wr.push([SH[shp(sg, 1)], 3]);
        if (pi && shp(sn + pi, 0) !== undefined) wr.push([SH[shp(sn + pi, 0)], 4]);
        Object.keys(SHP).forEach(key => { const [s2, l2] = key.split(',').map(Number); if (s2 === sg && l2 !== lp) wr.push([SH[SHP[key]], 5]); });
        Object.keys(SHP).forEach(key => { const [s2, l2] = key.split(',').map(Number); if (s2 + l2 === sn) wr.push([SH[SHP[key]], 5]); });
        r.shuffle(SH).forEach(w => wr.push([w, 5]));
        return { v: { f, sg, lp, sn }, ans: SH[a], wr };
      },
      T: { en: { q: 'What is the shape of <b>{f}</b> according to VSEPR theory?',
        s: 'Central atom: {sg} bond pairs + {lp} lone pair(s) = {sn} electron pairs. The shape counts only the positions of atoms: {ans}.',
        t: ['That is the electron-pair geometry; the shape describes only the positions of the atoms, not the lone pairs.', 'You ignored the lone pairs on the central atom: they take positions too and change the shape.', 'In a trigonal bipyramid, lone pairs take the equatorial positions: 1 lone pair → see-saw, 2 → T-shaped, 3 → linear.', 'There is no lone pair on the central atom here, so the shape is the same as the electron-pair geometry.', 'π bonds do not change the shape: count only σ bond pairs and lone pairs.', '{f} has {sg} bond pairs and {lp} lone pair(s) on the central atom: {sn} electron pairs in all.'] } } },

    { id: 'cbond3', type: 'num', make(r) {
        const k = r.int(0, 2);
        if (k < 2) {
          const [f, sg, pi, nh, nm] = r.pick(PI);
          const wr = k === 0 ? [[sg + pi, 1], [sg - nh, 0], [sg - nm, 2]] : [[nm, 3], [pi + nm, 4]];
          return { v: { f, qqI: k, ruleI: 0, calc: 'σ = ' + sg + ', π = ' + pi }, ans: k ? pi : sg, wr };
        }
        const [f, V, L, B] = r.pick(FC), a = V - L - B / 2;
        return { v: { f, qqI: 2, ruleI: 1, calc: 'FC = ' + V + ' − ' + L + ' − ' + B + ' ⁄ 2 = ' + (a > 0 ? '+' : '') + DR.n(a) }, ans: a, wr: [[V - L - B, 5], [V - B / 2, 6], [-a, 7]] };
      },
      T: { en: { w: { qq: ['How many σ bonds are there in', 'How many π bonds are there in', 'What is the formal charge on the atom marked * in'], rule: ['Single bond = 1σ; double bond = 1σ + 1π; triple bond = 1σ + 2π.', 'Formal charge = V − L − B ⁄ 2 (V valence electrons, L non-bonding electrons, B bonding electrons).'] },
        q: '{qq} <b>{f}</b>?',
        s: '{rule} {calc}. Answer: {ans}.',
        t: ['Count the bonds to H too: every C–H or O–H bond is a σ bond.', 'A double bond has only one σ bond, and a triple bond also has only one σ bond.', 'Every single, double or triple bond contains exactly one σ bond.', 'A triple bond has two π bonds, not one.', 'A double bond is one σ + one π: only one of its two bonds is π.',
          'Only half of the bonding electrons belong to the atom: use B ⁄ 2.', 'Lone-pair (non-bonding) electrons belong fully to the atom: subtract L.', 'Formal charge = V − (electrons the atom owns), not the reverse: check the sign.'] } } },

    { id: 'cbond4', type: 'num', make(r) {
        const [sp, n, q] = r.pick(MOS), light = n <= 14, m = mo(n, light), k = r.int(0, 1);
        let wr;
        if (k === 0) {
          wr = [[2 * m.bo, 0]];
          if (q) { const nw = n + 2 * q; if (nw > 0) wr.push([mo(nw, light).bo, 1]); }
          if (n >= 4) wr.push([m.bo + 1, 2]);
        } else {
          wr = [];
          const o = mo(n, !light); if (o.up !== m.up) wr.push([o.up, 3]);
          if (m.up === 2) wr.push([0, 4]);
          if (q) { const nw = n + 2 * q; if (nw > 0) wr.push([mo(nw, light).up, 1]); }
          [1, 2, 0, 3].forEach(x => wr.push([x, 5]));
        }
        return { v: { sp, n, qqI: k, cfg: m.cfg, nb: m.nb, na: m.na, bo: DR.n(m.bo), up: m.up }, ans: k ? m.up : m.bo, wr };
      },
      T: { en: { w: { qq: ['bond order according to MO theory?', 'number of unpaired electrons according to MO theory?'] },
        q: '<b>{sp}</b>: {qq}',
        s: '{sp} has {n} electrons: {cfg}. Bond order = ({nb} − {na}) ⁄ 2 = {bo}; unpaired electrons = {up}. Answer: {ans}.',
        t: ['Bond order = (N<sub>b</sub> − N<sub>a</sub>) ⁄ 2: do not forget to halve.', 'A positive charge means one electron fewer, a negative charge one electron more.', 'Antibonding electrons (σ*1s, σ*2s) count too: they cancel the matching bonding electrons.', 'For B₂, C₂, N₂ (up to 14 electrons) π2p lies below σ2p; for O₂ and F₂ σ2p comes first.', "Hund's rule: the two π (or π*) orbitals have equal energy, so electrons enter them singly first.", 'Fill the MOs in order and count only electrons that are alone in an orbital: {cfg}.'] } } },

    { id: 'cbond5', type: 'mcq', make(r) {
        const k = r.int(0, 2);
        if (k === 2) {
          const [a, wr, d] = r.pick(BP);
          return { v: { qqI: 2, solI: 2, d: ' ' + d }, ans: fv(a), wr: wr.map(([s, t]) => [fv(s), t]) };
        }
        const np = r.shuffle(NP), po = r.shuffle(PO);
        if (k === 0) return { v: { qqI: 0, solI: 0, d: '' }, ans: fv(np[0]), wr: po.slice(0, 3).map(([s, t]) => [fv(s), t]) };
        return { v: { qqI: 1, solI: 1, d: '' }, ans: fv(po[0][0]), wr: np.slice(0, 3).map(s => [fv(s), 3]) };
      },
      T: { en: { w: { qq: ['Which of these has zero dipole moment?', 'Which of these has a non-zero dipole moment?', 'Which of these has the highest boiling point?'],
          sol: ['A symmetrical shape with identical outer atoms makes the bond dipoles cancel (μ = 0); the other three are polar.', 'An unsymmetrical shape (lone pairs on the central atom, or unlike atoms) leaves a net dipole; the other three are symmetrical (μ = 0).', 'Hydrogen bonds between molecules (H on N, O or F) raise the boiling point.'] },
        q: '{qq}',
        s: '{sol}{d} Answer: {ans}.',
        t: ['Lone pairs on the central atom make the shape unsymmetrical (bent, pyramidal, see-saw, T), so the bond dipoles do not cancel.', 'Different atoms around a tetrahedral carbon: the C–Cl and C–H dipoles do not cancel.', 'A molecule of two different atoms always has a dipole moment.', 'Symmetrical shape with identical outer atoms (linear, trigonal planar, tetrahedral, square planar, octahedral…): the bond dipoles cancel, μ = 0.',
          'Heavier molecules usually boil higher, but hydrogen bonding (H on N, O or F) outweighs mass here.', 'No H on N, O or F, so there is no hydrogen bonding between these molecules.', 'HF forms stronger H-bonds, but each H₂O can form up to four (two H + two lone pairs), so water boils higher.', 'NH₃ forms weaker H-bonds than H₂O, because N is less electronegative than O.', 'The ortho isomer forms an intramolecular H-bond, so its molecules are not linked to each other.'] } } },

    { id: 'cbond6', type: 'mcq', make(r) {
        const [s, a, pt, rt] = r.pick(ANG), idx = s.map((x, i) => i);
        const mk = o => ({ h: o.map(i => s[i]).join(' > '), k: 'a' + o.join(''), x: o.reduce((t, i) => t * 10 + i + 1, 0) });
        const wr = [[mk(idx.slice().reverse()), rt]];
        r.shuffle(pt.map((t, i) => i)).forEach(i => { const o = idx.slice(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; wr.push([mk(o), pt[i]]); });
        return { v: { d: s.map((x, i) => x + ' ' + a[i] + '°').join(', ') }, ans: mk(idx), wr };
      },
      T: { en: { q: 'Which is the correct order of bond angles?',
        s: 'Bond angles: {d}. So {ans}.',
        t: ['Lone pairs repel more than bond pairs (lp–lp > lp–bp > bp–bp): more lone pairs on the central atom → smaller angle.', 'Down a group the central atom is larger and less electronegative: bond pairs are farther apart, so the angle decreases.', 'Start from the hybridisation (sp 180°, sp² 120°, sp³ 109.5°), then lone pairs reduce the angle.', 'In NF₃ the bond pairs are pulled toward F, away from N, so they repel less: NF₃ has a smaller angle than NH₃.'] } } }
  ]);
})();
