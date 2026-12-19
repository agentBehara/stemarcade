// Exam Drill chapter: Coordination Compounds (AP Inter 2nd year chemistry / JEE Main). Questions are generated from fact banks.
(function () {
  const N = DR.n;
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const L5 = a => ({ en: a[0], te: a[1], ta: a[2], kn: a[3], ml: a[4] });
  const FW = o => ({ q0: o.q0, q1: o.q1, ss: o.ss, X: [''].concat(o.X || []), d0: o.D, d1: o.D, d2: o.D, dA: o.D });
  // fact template: items are strings (same in every language) or [en, te, ta, kn, ml]; mode(r) -> { a, w: [3 wrong], x: subject index }
  function FT(id, items, modes, en) {
    const lab = i => (typeof items[i] === 'string' ? V(items[i]) : { L: L5(items[i]), k: id + 'w' + i, x: i + 1 });
    return { id, type: 'mcq', make(r) {
        const m = r.int(0, modes.length - 1), g = modes[m](r);
        return { v: { q0I: m, q1I: m, ssI: m, XI: g.x === undefined ? 0 : g.x + 1, dAI: g.a, d0I: g.w[0], d1I: g.w[1], d2I: g.w[2] }, ans: lab(g.a), wr: g.w.map((i, j) => [lab(i), j]) };
      }, T: { en: { q: '{q0}<b>{X}</b>{q1}', s: '{ss} {dA}', t: ['{d0}', '{d1}', '{d2}'], w: FW(en) } } };
  }
  const sg = x => (x > 0 ? '+' + x : N(x));

  // complexes: formula, metal, Z, oxidation number, CN, number of ligands, complex-ion charge, total ligand charge, counter ions
  const CX = [['K₄[Fe(CN)₆]', 'Fe', 26, 2, 6, 6, -4, -6, 4], ['K₃[Fe(CN)₆]', 'Fe', 26, 3, 6, 6, -3, -6, 3], ['[Co(NH₃)₆]Cl₃', 'Co', 27, 3, 6, 6, 3, 0, 3],
    ['[Co(NH₃)₅Cl]Cl₂', 'Co', 27, 3, 6, 6, 2, -1, 2], ['[Co(NH₃)₄Cl₂]Cl', 'Co', 27, 3, 6, 6, 1, -2, 1], ['K₂[PtCl₆]', 'Pt', 78, 4, 6, 6, -2, -6, 2],
    ['[Pt(NH₃)₂Cl₂]', 'Pt', 78, 2, 4, 4, 0, -2, 0], ['[Ni(CO)₄]', 'Ni', 28, 0, 4, 4, 0, 0, 0], ['[Fe(CO)₅]', 'Fe', 26, 0, 5, 5, 0, 0, 0],
    ['K₃[Co(C₂O₄)₃]', 'Co', 27, 3, 6, 3, -3, -6, 3], ['[Cu(NH₃)₄]SO₄', 'Cu', 29, 2, 4, 4, 2, 0, 1], ['[Cr(H₂O)₆]Cl₃', 'Cr', 24, 3, 6, 6, 3, 0, 3],
    ['K₂[Ni(CN)₄]', 'Ni', 28, 2, 4, 4, -2, -4, 2], ['[Co(en)₃]Cl₃', 'Co', 27, 3, 6, 3, 3, 0, 3], ['[Ag(NH₃)₂]Cl', 'Ag', 47, 1, 2, 2, 1, 0, 1],
    ['K₂[HgI₄]', 'Hg', 80, 2, 4, 4, -2, -4, 2], ['[Ni(en)₃]Cl₂', 'Ni', 28, 2, 6, 3, 2, 0, 2], ['K₃[Fe(C₂O₄)₃]', 'Fe', 26, 3, 6, 3, -3, -6, 3], ['[Cr(CO)₆]', 'Cr', 24, 0, 6, 6, 0, 0, 0]];

  // Werner: formula, bracket formula, NH₃ count, Cl inside, Cl outside, total Cl
  const WE = [['CoCl₃·6NH₃', '[Co(NH₃)₆]Cl₃', 6, 0, 3, 3], ['CoCl₃·5NH₃', '[Co(NH₃)₅Cl]Cl₂', 5, 1, 2, 3], ['CoCl₃·4NH₃', '[Co(NH₃)₄Cl₂]Cl', 4, 2, 1, 3],
    ['PtCl₄·6NH₃', '[Pt(NH₃)₆]Cl₄', 6, 0, 4, 4], ['PtCl₄·5NH₃', '[Pt(NH₃)₅Cl]Cl₃', 5, 1, 3, 4], ['PtCl₄·4NH₃', '[Pt(NH₃)₄Cl₂]Cl₂', 4, 2, 2, 4], ['PtCl₄·3NH₃', '[Pt(NH₃)₃Cl₃]Cl', 3, 3, 1, 4]];

  // isomers: formula, type, geometry (0 octahedral, 1 square planar), geometrical isomers, all stereoisomers
  const IS = [['[Pt(NH₃)₂Cl₂]', 'MA₂B₂', 1, 2, 2], ['[Pt(NH₃)₂ClBr]', 'MA₂BC', 1, 2, 2], ['[Pt(NH₃)(py)ClBr]', 'MABCD', 1, 3, 3], ['[Co(NH₃)₄Cl₂]⁺', 'MA₄B₂', 0, 2, 2],
    ['[Co(NH₃)₄(H₂O)Cl]²⁺', 'MA₄BC', 0, 2, 2], ['[Co(NH₃)₃(NO₂)₃]', 'MA₃B₃', 0, 2, 2], ['[CoCl₂(en)₂]⁺', 'M(AA)₂B₂', 0, 2, 3], ['[Co(NH₃)₂(H₂O)₂Cl₂]⁺', 'MA₂B₂C₂', 0, 5, 6],
    ['[Co(en)₃]³⁺', 'M(AA)₃', 0, 0, 2], ['[Cr(C₂O₄)₃]³⁻', 'M(AA)₃', 0, 0, 2]];

  // crystal field: formula, metal, Z, oxidation number, d count, field type (0 strong oct, 1 weak oct, 2 octahedral either way, 3 square planar, 4 tetrahedral), filling, unpaired
  const CF = [['[Fe(CN)₆]⁴⁻', 'Fe', 26, 2, 6, 0, 't₂g⁶ e_g⁰', 0], ['[Fe(CN)₆]³⁻', 'Fe', 26, 3, 5, 0, 't₂g⁵ e_g⁰', 1], ['[Fe(H₂O)₆]²⁺', 'Fe', 26, 2, 6, 1, 't₂g⁴ e_g²', 4],
    ['[Fe(H₂O)₆]³⁺', 'Fe', 26, 3, 5, 1, 't₂g³ e_g²', 5], ['[CoF₆]³⁻', 'Co', 27, 3, 6, 1, 't₂g⁴ e_g²', 4], ['[Co(NH₃)₆]³⁺', 'Co', 27, 3, 6, 0, 't₂g⁶ e_g⁰', 0],
    ['[Co(C₂O₄)₃]³⁻', 'Co', 27, 3, 6, 0, 't₂g⁶ e_g⁰', 0], ['[Mn(CN)₆]³⁻', 'Mn', 25, 3, 4, 0, 't₂g⁴ e_g⁰', 2], ['[Mn(H₂O)₆]²⁺', 'Mn', 25, 2, 5, 1, 't₂g³ e_g²', 5],
    ['[Cr(NH₃)₆]³⁺', 'Cr', 24, 3, 3, 2, 't₂g³ e_g⁰', 3], ['[Ni(NH₃)₆]²⁺', 'Ni', 28, 2, 8, 2, 't₂g⁶ e_g²', 2], ['[Ti(H₂O)₆]³⁺', 'Ti', 22, 3, 1, 2, 't₂g¹ e_g⁰', 1],
    ['[Ni(CN)₄]²⁻', 'Ni', 28, 2, 8, 3, '↑↓ ↑↓ ↑↓ ↑↓', 0], ['[NiCl₄]²⁻', 'Ni', 28, 2, 8, 4, 'e⁴ t₂⁴', 2], ['[CoCl₄]²⁻', 'Co', 27, 2, 7, 4, 'e⁴ t₂³', 3]];
  const hs = d => (d <= 5 ? d : 10 - d);
  const ls = d => (d <= 3 ? d : d <= 6 ? 6 - d : d === 7 ? 1 : d === 8 ? 2 : d === 9 ? 1 : 0);
  const mu = n => Math.round(Math.sqrt(n * (n + 2)) * 100) / 100;

  // ligand names: formula, IUPAC name, three classic confusions
  const LG = [['NH₃', 'ammine', [1, 2, 17]], ['NH₂⁻', 'amido', [0, 3, 9]], ['H₂O', 'aqua', [3, 4, 0]], ['OH⁻', 'hydroxido', [2, 4, 1]], ['O²⁻', 'oxido', [3, 2, 6]],
    ['CO', 'carbonyl', [6, 12, 11]], ['CO₃²⁻', 'carbonato', [5, 12, 15]], ['CN⁻', 'cyanido', [14, 13, 5]], ['Cl⁻', 'chlorido', [18, 3, 7]], ['M–NO₂', 'nitrito-N', [10, 15, 11]],
    ['M–ONO', 'nitrito-O', [9, 15, 11]], ['NO', 'nitrosyl', [9, 15, 5]], ['C₂O₄²⁻', 'oxalato', [6, 5, 16]], ['M–SCN', 'thiocyanato-S', [14, 7, 16]], ['M–NCS', 'thiocyanato-N', [13, 7, 9]],
    ['NO₃⁻', 'nitrato', [9, 10, 16]], ['SO₄²⁻', 'sulfato', [6, 15, 13]], ['H₂N–CH₂–CH₂–NH₂', 'ethane-1,2-diamine', [0, 1, 12]], ['F⁻', 'fluorido', [8, 3, 4]]];

  // metal carbonyls (subjects) and word options
  const CO = ['[Ni(CO)₄]', '[Fe(CO)₅]', '[Cr(CO)₆]', '[Mo(CO)₆]'], COSH = [0, 2, 3, 3];
  const CI = [
    ['tetrahedral', 'చతుర్ముఖీయ', 'நான்முகி', 'ಚತುರ್ಮುಖಿ', 'ചതുഷ്ഫലകീയം'],
    ['square planar', 'సమతల చతురస్రాకార', 'சதுரத்தளம்', 'ಚೌಕ ಸಮತಲ', 'സമചതുര തലീയം'],
    ['trigonal bipyramidal', 'త్రికోణీయ ద్విపిరమిడ్', 'முக்கோண இருபிரமிடு', 'ತ್ರಿಕೋನೀಯ ದ್ವಿಪಿರಮಿಡ್', 'ത്രികോണ ദ്വിപിരമിഡ്'],
    ['octahedral', 'అష్టముఖీయ', 'எண்முகி', 'ಅಷ್ಟಮುಖಿ', 'അഷ്ടഫലകീയം'],
    ['σ donation from CO and π back-donation from the metal', 'CO నుండి σ దానం, లోహం నుండి π ప్రతిదానం', 'CO இலிருந்து σ வழங்கல், உலோகத்திலிருந்து π பின்வழங்கல்', 'CO ಯಿಂದ σ ದಾನ ಮತ್ತು ಲೋಹದಿಂದ π ಹಿಂದಾನ', 'CO യിൽ നിന്ന് σ ദാനവും ലോഹത്തിൽ നിന്ന് π പ്രതിദാനവും'],
    ['σ donation from CO only', 'CO నుండి σ దానం మాత్రమే', 'CO இலிருந்து σ வழங்கல் மட்டும்', 'CO ಯಿಂದ σ ದಾನ ಮಾತ್ರ', 'CO യിൽ നിന്നുള്ള σ ദാനം മാത്രം'],
    ['ionic attraction between M⁺ and CO⁻', 'M⁺, CO⁻ మధ్య అయానిక ఆకర్షణ', 'M⁺, CO⁻ இடையே அயனிக் கவர்ச்சி', 'M⁺ ಮತ್ತು CO⁻ ನಡುವಿನ ಅಯಾನಿಕ ಆಕರ್ಷಣೆ', 'M⁺, CO⁻ എന്നിവ തമ്മിലുള്ള അയോണിക ആകർഷണം'],
    ['π donation from CO to the metal only', 'CO నుండి లోహానికి π దానం మాత్రమే', 'CO இலிருந்து உலோகத்துக்கு π வழங்கல் மட்டும்', 'CO ಯಿಂದ ಲೋಹಕ್ಕೆ π ದಾನ ಮಾತ್ರ', 'CO യിൽ നിന്ന് ലോഹത്തിലേക്ക് π ദാനം മാത്രം'],
    ['longer (weaker)', 'పొడవైనది (బలహీనం)', 'நீளமானது (வலுக்குறைந்தது)', 'ಉದ್ದವಾದುದು (ದುರ್ಬಲ)', 'നീളം കൂടിയത് (ദുർബലം)'],
    ['shorter (stronger)', 'పొట్టిది (బలమైనది)', 'குட்டையானது (வலுவானது)', 'ಚಿಕ್ಕದು (ಬಲವಾದುದು)', 'നീളം കുറഞ്ഞത് (ശക്തം)'],
    ['exactly the same', 'పూర్తిగా అదే', 'சரியாக அதே', 'ಸಂಪೂರ್ಣ ಅದೇ', 'കൃത്യമായി അതുതന്നെ'],
    ['broken (CO splits into C and O)', 'విరిగిపోతుంది (CO, C మరియు O గా విడిపోతుంది)', 'உடைகிறது (CO, C ஆகவும் O ஆகவும் பிரிகிறது)', 'ಮುರಿಯುತ್ತದೆ (CO, C ಮತ್ತು O ಆಗಿ ಒಡೆಯುತ್ತದೆ)', 'മുറിയുന്നു (CO, C യും O യും ആയി പിരിയുന്നു)']];
  const CD = ['Tetrahedral: 4 ligands, sp³, e.g. [Ni(CO)₄].', 'Square planar: 4 ligands with dsp², e.g. [Ni(CN)₄]²⁻; [Ni(CO)₄] is not square planar.', 'Trigonal bipyramidal: 5 ligands, e.g. [Fe(CO)₅].', 'Octahedral: 6 ligands, e.g. [Cr(CO)₆].',
    'Synergic bonding: CO donates its carbon lone pair (σ), and the metal donates d electrons back into the empty π* orbital of CO (π).', 'σ donation alone cannot explain the strong M–C bond; π back-donation from the metal also strengthens it.',
    'The metal is in the zero oxidation state; there are no ions to attract each other.', 'The π bond forms from filled metal d orbitals into empty CO π*, not from CO to the metal.',
    'Back-donation puts electrons into the antibonding π* orbital of CO, lowering the C–O bond order, so the bond becomes longer.', 'Electrons enter the antibonding π* orbital of CO, so the C–O bond weakens; it does not get stronger.',
    'Back-donation into π* does change the C–O bond: it becomes slightly longer.', 'CO stays whole as a ligand; the C–O bond only weakens a little.'];
  const pk = (r, pool, not) => r.shuffle(pool.filter(i => i !== not)).slice(0, 3);

  DR.add('ccoord', { subj: 'chemistry', name: { en: 'Coordination Compounds' }, sub: { en: 'Oxidation number, coordination number, EAN, Werner complexes, isomers, crystal field theory, ligand names, metal carbonyls' } }, [
    { id: 'ccoord1', type: 'num', make(r) {
        const [f, M, Z, os, cn, nl, cc, lc, ci] = r.pick(CX), m = r.int(0, 2), ean = Z - os + 2 * cn;
        const W = [[[cc, 0], [-lc, 1], [cn, 2]], [[nl, 0], [os, 1], [cn + ci, 2]], [[Z + os + 2 * cn, 0], [Z - os + cn, 1], [Z + 2 * cn, 2]]][m];
        return { v: { f, M, Z, os, cn, ean, cc: sg(cc), lc: sg(lc), whatI: m, taI: m, tbI: m, tcI: m }, ans: [os, cn, ean][m], wr: W };
      },
      T: { en: { w: { what: ['oxidation number', 'coordination number', 'effective atomic number (EAN)'],
          ta: ['You forgot the charges on the anionic ligands (CN⁻, Cl⁻, C₂O₄²⁻ …).', 'A bidentate ligand (en, C₂O₄²⁻) bonds through two donor atoms: count donor atoms, not ligands.', 'Subtract the oxidation number (electrons lost); do not add it.'],
          tb: ['The ions outside the bracket also balance the charge; the complex ion itself is not neutral.', 'That is the oxidation number, not the coordination number.', 'Each donor atom gives 2 electrons, not 1.'],
          tc: ['That is the coordination number, not the oxidation number.', 'Ions outside the square bracket are not bonded to the metal.', 'You forgot to remove the electrons lost in forming the metal ion.'] },
        q: 'Find the {what} of the central metal in <b>{f}</b>. (Z of {M} = {Z})',
        s: 'Complex ion charge = {cc}; ligands carry {lc} in all, so x = {cc} − ({lc}) = {os}. Donor atoms bonded to {M}: {cn}. EAN = Z − x + 2 × CN = {Z} − {os} + 2 × {cn} = {ean}. Answer: {ans}.',
        t: ['{ta}', '{tb}', '{tc}'] } } },

    { id: 'ccoord2', type: 'num', make(r) {
        const [f, b, a, ci, k, tot] = r.pick(WE), m = r.int(0, 1);
        const W = m ? [[k, 0], [tot + 1, 1], [2, 2]] : [[tot, 0], [k + 1, 1], [ci, 2]];
        return { v: { f, b, a, ci, k, ions: k + 1, askI: m, taI: m, tbI: m, tcI: m }, ans: m ? k + 1 : k, wr: W };
      },
      T: { en: { w: { ask: ['How many moles of AgCl are precipitated by excess AgNO₃?', 'How many ions does one formula unit give in solution?'],
          ta: ['Only Cl⁻ outside the square bracket reacts with AgNO₃; Cl bonded to the metal does not.', 'You forgot the complex ion itself; it is also an ion.'],
          tb: ['That is the number of ions; count only the free Cl⁻.', 'Cl bonded to the metal does not ionise.'],
          tc: ['Those are the Cl atoms bonded to the metal; they do not precipitate.', 'Count each free Cl⁻ as a separate ion.'] },
        q: 'One mole of <b>{f}</b> is dissolved in water. The metal has coordination number 6 and every NH₃ is a ligand. {ask}',
        s: 'CN 6 = {a} NH₃ + {ci} Cl inside the sphere: {b}. Free Cl⁻ = {k}, so AgCl = {k} mol; ions = {k} Cl⁻ + 1 complex ion = {ions}. Answer: {ans}.',
        t: ['{ta}', '{tb}', '{tc}'] } } },

    { id: 'ccoord3', type: 'num', make(r) {
        let e, m; do { e = r.pick(IS); m = r.int(0, 1); } while (m === 0 && e[3] === 0);
        const [f, ty, geo, g, st] = e;
        const W = m ? [[g, 0], [st + 1, 1], [st - 1, 2]] : [[st, 0], [g + 1, 1], [g - 1, 2]];
        return { v: { f, ty, g, st, geoI: geo, whatI: m, taI: m, tbI: m, tcI: m }, ans: m ? st : g, wr: W };
      },
      T: { en: { w: { geo: ['octahedral', 'square planar'], what: ['geometrical isomers', 'stereoisomers (geometrical + optical)'],
          ta: ['Optical isomers are not geometrical isomers; count only the cis/trans (fac/mer) forms.', 'Count the mirror-image forms too: a chiral isomer counts twice.'],
          tb: ['A rotated or flipped copy of the same arrangement is not a new isomer.', 'A form with a plane of symmetry (such as trans) has no separate mirror image.'],
          tc: ['List every distinct relative position of the ligands; you missed one.', 'List every distinct arrangement and its mirror image; you missed one.'] },
        q: 'How many {what} does the {geo} complex <b>{f}</b> have?',
        s: '{f} is of type {ty}: geometrical isomers = {g}; all stereoisomers (with optical) = {st}. Answer: {ans}.',
        t: ['{ta}', '{tb}', '{tc}'] } } },

    { id: 'ccoord4', type: 'mcq', make(r) {
        const [f, M, Z, os, d, fld, conf, n] = r.pick(CF), m = r.int(0, 1);
        const alt = fld === 0 ? hs(d) : fld === 1 ? ls(d) : fld === 3 ? 2 : -1;
        const d2 = d + 1 <= 10 ? d + 1 : d - 1, n2 = fld === 0 ? ls(d2) : fld === 3 ? 0 : hs(d2);
        const cand = [[alt, 0], [d, 1], [n2, 2]], seen = new Set([n]), wr = [];
        cand.forEach(([x, t]) => { if (x >= 0 && !seen.has(x)) { seen.add(x); wr.push([x, t]); } });
        for (let x = 0; wr.length < 3; x++) if (!seen.has(x)) { seen.add(x); wr.push([x, -1]); }
        const val = x => (m ? mu(x) : x);
        return { v: { f, M, Z, os, d, conf, n, mu: mu(n), whatI: m, fsI: fld, tfI: fld }, ans: val(n), wr: wr.map(([x, t]) => [val(x), t]) };
      },
      T: { en: { w: { what: ['the number of unpaired electrons', 'the spin-only magnetic moment (in BM)'],
          fs: ['Strong-field ligand, so electrons pair in t₂g (low spin):', 'Weak-field ligand, so electrons stay unpaired (high spin):', 'Octahedral; for this d count the result is the same with any ligand:', 'Square planar (dsp²), all eight d electrons paired:', 'Tetrahedral; Δt is small, so it is high spin:'],
          tf: ['This is a strong-field complex: electrons pair in t₂g first (low spin).', 'This is a weak-field complex (Δo smaller than pairing energy): electrons stay unpaired (high spin).', 'For this d count the spin does not depend on the ligand.', 'Square planar d⁸ (dsp²): all eight electrons are paired.', 'Tetrahedral splitting is small, so the complex is always high spin.'] },
        q: 'Find {what} for <b>{f}</b>. (Z of {M} = {Z})',
        s: '{M} is +{os}, so 3d<sup>{d}</sup>. {fs} {conf}, n = {n}; μ = √(n(n + 2)) = {mu} BM. Answer: {ans}.',
        t: ['{tf}', 'Not every d electron is unpaired; fill the split d orbitals first.', 'Check the oxidation state first: {M} is +{os}, so it has {d} d electrons.'] } } },

    { id: 'ccoord5', type: 'mcq', make(r) {
        const i = r.int(0, LG.length - 1), [L, nm, cf] = LG[i], w = r.shuffle(cf);
        return { v: { L, o0: LG[w[0]][1], o1: LG[w[1]][1], o2: LG[w[2]][1], f0: LG[w[0]][0], f1: LG[w[1]][0], f2: LG[w[2]][0] }, ans: V(nm), wr: w.map((j, k) => [V(LG[j][1]), k]) };
      },
      T: { en: { q: 'In a complex, the IUPAC name of the ligand <b>{L}</b> is',
        s: 'Anionic ligands end in -o (chlorido, cyanido, oxalato); neutral ones have special names (aqua, ammine, carbonyl, nitrosyl). {L}: {ans}.',
        t: ['{o0} is the name of {f0}.', '{o1} is the name of {f1}.', '{o2} is the name of {f2}.'] } } },

    FT('ccoord6', CI, [
      r => { const c = r.int(0, 3); return { a: COSH[c], w: [0, 1, 2, 3].filter(i => i !== COSH[c]), x: c }; },
      r => ({ a: 4, w: [5, 6, 7], x: r.int(0, 3) }),
      r => ({ a: 8, w: [9, 10, 11], x: r.int(0, 3) })
    ], { q0: ['What is the shape of ', 'In ', 'Compared with free CO, the C–O bond in '], q1: ['?', ', the metal–carbon bond is formed by', ' is'],
      ss: ['Count the CO ligands: 4 → tetrahedral, 5 → trigonal bipyramidal, 6 → octahedral.', '', ''], X: CO, D: CD })
  ]);
})();
