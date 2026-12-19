// Exam Drill chapter: Solid State (AP Inter 2nd year chemistry / JEE Main). Original problems.
(function () {
  const SB = '₀₁₂₃₄₅₆₇₈₉';
  const sb = n => String(n).split('').map(d => SB[+d]).join('');
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  // formula A_aB_b from two counts (may be fractions); reduced to whole numbers
  const fo = (a, b) => {
    let p = Math.round(a * 24), q = Math.round(b * 24); const g = DR.gcd(p, q); p /= g; q /= g;
    const h = 'A' + (p > 1 ? sb(p) : '') + 'B' + (q > 1 ? sb(q) : '');
    return { h, k: 'fo' + p + ':' + q, x: p * 1000 + q };
  };
  const ok3 = (ans, wr) => new Set([ans.k].concat(wr.map(w => w[0].k))).size === 4;

  // csol6 word options: defects, magnetic types, packing numbers
  const W = [
    { en: 'Schottky defect', te: 'షాట్కీ లోపం', ta: 'ஷாட்கி குறைபாடு', kn: 'ಶಾಟ್ಕಿ ದೋಷ', ml: 'ഷോട്ട്കി ന്യൂനത' },
    { en: 'Frenkel defect', te: 'ఫ్రెంకెల్ లోపం', ta: 'பிரெங்கல் குறைபாடு', kn: 'ಫ್ರೆಂಕೆಲ್ ದೋಷ', ml: 'ഫ്രങ്കൽ ന്യൂനത' },
    { en: 'metal excess defect', te: 'లోహ ఆధిక్య లోపం', ta: 'உலோக மிகைக் குறைபாடு', kn: 'ಲೋಹ ಆಧಿಕ್ಯ ದೋಷ', ml: 'ലോഹ ആധിക്യ ന്യൂനത' },
    { en: 'metal deficiency defect', te: 'లోహ న్యూనతా లోపం', ta: 'உலோகக் குறைவுக் குறைபாடு', kn: 'ಲೋಹ ಕೊರತೆ ದೋಷ', ml: 'ലോഹ അപര്യാപ്തത ന്യൂനത' },
    { en: 'ferromagnetic', te: 'ఫెర్రో అయస్కాంతత్వం', ta: 'ஃபெர்ரோ காந்தத் தன்மை', kn: 'ಫೆರೋ ಕಾಂತೀಯತೆ', ml: 'ഫെറോ കാന്തികത' },
    { en: 'paramagnetic', te: 'పారా అయస్కాంతత్వం', ta: 'பாரா காந்தத் தன்மை', kn: 'ಪ್ಯಾರಾ ಕಾಂತೀಯತೆ', ml: 'പാരാ കാന്തികത' },
    { en: 'diamagnetic', te: 'డయా అయస్కాంతత్వం', ta: 'டயா காந்தத் தன்மை', kn: 'ಡಯಾ ಕಾಂತೀಯತೆ', ml: 'ഡയാ കാന്തികത' },
    { en: 'antiferromagnetic', te: 'యాంటీఫెర్రో అయస్కాంతత్వం', ta: 'ஆன்டிஃபெர்ரோ காந்தத் தன்மை', kn: 'ಆಂಟಿಫೆರೋ ಕಾಂತೀಯತೆ', ml: 'ആന്റിഫെറോ കാന്തികത' },
    { en: 'ferrimagnetic', te: 'ఫెర్రి అయస్కాంతత్వం', ta: 'ஃபெர்ரி காந்தத் தன்மை', kn: 'ಫೆರಿ ಕಾಂತೀಯತೆ', ml: 'ഫെറി കാന്തികത' }
  ].concat(['52.4%', '68%', '74%', '26%', '32%', '47.6%'].map(p => ({ en: p, te: p, ta: p, kn: p, ml: p })));
  const WO = i => ({ L: W[i], k: 'ss-w' + i, x: i });
  const GROUP = [[0, 1, 2, 3], [4, 5, 6, 7, 8], [9, 10, 11, 12, 13, 14]];
  // fact i -> answer word index (fact texts live in T.w.f)
  const FACT = [0, 1, 0, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

  DR.add('csol', { subj: 'chemistry', name: { en: 'Solid State' }, sub: { en: 'Unit cells, density, radius and edge, voids, radius ratio, defects, magnetism' } }, [
    { id: 'csol1', type: 'mcq', make(r) {
        // positions: corners, face centres, body centre, edge centres, corners+body, corners+faces, edges+body
        const SET = [['c'], ['f'], ['b'], ['e'], ['c', 'b'], ['c', 'f'], ['e', 'b']];
        const P = [1, 3, 1, 3, 2, 4, 4], FULL = [8, 6, 1, 12, 9, 14, 13], MIX = [1, 1.5, 1, 6, 2, 2.5, 7];
        for (;;) {
          const a = r.int(0, 6), b = r.int(0, 3);
          if (SET[a].some(s => SET[b].includes(s))) continue;
          const ans = fo(P[a], P[b]);
          const wr = [[fo(FULL[a], FULL[b]), 0], [fo(P[b], P[a]), 1], [fo(MIX[a], MIX[b]), 2]];
          if (!ok3(ans, wr)) continue;
          return { v: { paI: a, pbI: b, na: DR.n(P[a]), nb: DR.n(P[b]) }, ans, wr };
        }
      },
      T: { en: { w: { pa: ['corners', 'face centres', 'body centre', 'edge centres', 'corners and the body centre', 'corners and the face centres', 'edge centres and the body centre'], pb: ['corners', 'face centres', 'body centre', 'edge centres'] },
        q: 'In a cubic unit cell, atoms A occupy the <b>{pa}</b> and atoms B occupy the <b>{pb}</b>. The formula of the compound is',
        s: 'Share of each site: corner 1/8 (8 corners → 1), face centre 1/2 (6 → 3), edge centre 1/4 (12 → 3), body centre 1. A = {na}, B = {nb}, so the formula is {ans}.',
        t: ['You counted every atom as whole. Corner atoms count 1/8, face 1/2, edge 1/4.', 'Subscripts swapped: count A and B separately and keep them in order.', 'Shares mixed up: a face-centre atom is shared by 2 cells (1/2), an edge-centre atom by 4 cells (1/4).'] } } },

    { id: 'csol2', type: 'mcq', unit: 'g cm⁻³', make(r) {
        const A = [[300, '3 × 10⁻⁸', '2.7 × 10⁻²³', 2.7e-23], [400, '4 × 10⁻⁸', '6.4 × 10⁻²³', 6.4e-23], [500, '5 × 10⁻⁸', '1.25 × 10⁻²²', 1.25e-22]];
        for (;;) {
          const L = r.int(0, 1), Z = [2, 4][L], [a, acm, a3s, a3] = r.pick(A), M = r.int(20, 210);
          const d = z => z * M / (a3 * 6.022e23);
          const ans = d(Z);
          if (ans < 1.5 || ans > 25) continue;
          return { v: { latI: L, a, M, Z, acm, a3: a3s }, ans, wr: [[d([9, 14][L]), 0], [d([4, 2][L]), 1], [d(1), 2]] };
        }
      },
      T: { en: { w: { lat: ['body-centred cubic (bcc)', 'face-centred cubic (fcc)'] },
        q: 'A metal (molar mass <b>{M} g mol⁻¹</b>) has a <b>{lat}</b> unit cell with edge <b>{a} pm</b>. Its density (in g cm⁻³) is about (Nₐ = 6.022 × 10²³ mol⁻¹)',
        s: 'Z = {Z}. a = {acm} cm, a³ = {a3} cm³. ρ = Z·M ⁄ (a³·Nₐ) = {Z} × {M} ⁄ ({a3} × 6.022 × 10²³) ≈ {ans} g cm⁻³.',
        t: ['You counted corner and face atoms as whole atoms. Z is 2 for bcc and 4 for fcc.', 'Wrong Z: bcc has 2 atoms per cell, fcc has 4.', 'You left out Z. The cell holds Z atoms, so mass = Z·M ⁄ Nₐ.'] } } },

    { id: 'csol3', type: 'mcq', make(r) {
        const a = r.pick([280, 320, 360, 400, 440, 480, 500, 520]);
        const val = (c, rad) => ({ h: DR.n(c) + rad, k: 'rd' + c + rad, x: c * (rad === '√3' ? Math.sqrt(3) : rad === '√2' ? Math.sqrt(2) : 1) });
        const REL = [val(a / 2, ''), val(a / 4, '√3'), val(a / 4, '√2')];
        const HALF = [val(a / 4, ''), val(a / 2, '√3'), val(a / 2, '√2')];
        const L = r.int(0, 2), o = [0, 1, 2].filter(i => i !== L);
        return { v: { latI: L, a }, ans: REL[L], wr: [[REL[o[0]], 0], [REL[o[1]], 0], [HALF[L], 1]] };
      },
      T: { en: { w: { lat: ['simple cubic', 'body-centred cubic (bcc)', 'face-centred cubic (fcc)'] },
        q: 'A metal crystallises in a <b>{lat}</b> lattice with edge length <b>{a} pm</b>. The radius of the atom (in pm) is',
        s: 'Atoms touch along the edge in simple cubic (2r = a), along the body diagonal in bcc (4r = √3 a) and along the face diagonal in fcc (4r = √2 a). For this lattice with a = {a} pm, r = {ans} pm.',
        t: ['Wrong lattice relation: sc 2r = a, bcc 4r = √3 a, fcc 4r = √2 a.', 'Factor of 2 slip: along a diagonal there are 4 radii (4r), along a simple cubic edge 2 radii (2r).'] } } },

    { id: 'csol4', type: 'mcq', make(r) {
        const F = [[1, 3, 0], [2, 3, 0], [1, 4, 0], [3, 4, 0], [1, 8, 1], [1, 3, 1], [2, 3, 1], [3, 8, 1], [3, 4, 1]];
        for (;;) {
          const [n, d, V] = r.pick(F), vv = V + 1, ov = 2 - V;
          const ans = fo(n * vv / d, 1);
          const wr = [[fo(n * ov / d, 1), 0], [fo(1, n * vv / d), 1], [fo(vv, 1), 2]];
          if (!ok3(ans, wr)) continue;
          return { v: { f: n + '/' + d, vdI: V, vn: V ? '2N' : 'N', na: (() => { const g = DR.gcd(n * vv, d); return d / g === 1 ? String(n * vv / g) : (n * vv / g) + '/' + (d / g); })() }, ans, wr };
        }
      },
      T: { en: { w: { vd: ['octahedral', 'tetrahedral'] },
        q: 'Ions B form a ccp (fcc) lattice and ions A occupy <b>{f}</b> of the <b>{vd}</b> voids. The formula of the compound is',
        s: 'For N ions of B there are N octahedral and 2N tetrahedral voids. A = {f} × {vn} = {na} N. A : B = {na} : 1, so the formula is {ans}.',
        t: ['Void count swapped: N ions in ccp give N octahedral and 2N tetrahedral voids.', 'Subscripts swapped: B forms the lattice, A sits in the voids.', 'You filled all the voids. Only {f} of them are occupied.'] } } },

    { id: 'csol5', type: 'mcq', make(r) {
        const R = [[3, 0.155, 0.225], [4, 0.225, 0.414], [6, 0.414, 0.732], [8, 0.732, 1]];
        for (;;) {
          const i = r.int(0, 3), [cn, lo, hi] = R[i], rm = r.int(12, 22) * 10;
          const rp = Math.round(rm * (lo + 0.02 + r() * (hi - lo - 0.04)));
          const q = rp / rm;
          if (q < lo + 0.012 || q > hi - 0.012 || rp >= rm) continue;
          return { v: { rp, rm, rr: q.toFixed(3), lo: String(lo), hi: String(hi) }, ans: cn, wr: R.filter((x, j) => j !== i).map(x => [x[0], R.indexOf(x)]) };
        }
      },
      T: { en: { q: 'In an ionic solid the cation radius is <b>{rp} pm</b> and the anion radius is <b>{rm} pm</b>. The coordination number of the cation is expected to be',
        s: 'r⁺ ⁄ r⁻ = {rp} ⁄ {rm} = {rr}. This lies between {lo} and {hi}, so the coordination number is {ans}.',
        t: ['CN 3 (triangular) needs r⁺/r⁻ between 0.155 and 0.225.', 'CN 4 (tetrahedral void) needs r⁺/r⁻ between 0.225 and 0.414.', 'CN 6 (octahedral void) needs r⁺/r⁻ between 0.414 and 0.732.', 'CN 8 (cubic, like CsCl) needs r⁺/r⁻ between 0.732 and 1.'] } } },

    { id: 'csol6', type: 'mcq', make(r) {
        const f = r.int(0, FACT.length - 1), a = FACT[f], g = GROUP.find(x => x.includes(a));
        const others = r.shuffle(g.filter(i => i !== a)).slice(0, 3);
        return { v: { fI: f, glI: a }, ans: WO(a), wr: others.map(i => [WO(i), i]) };
      },
      T: { en: { w: {
          f: ['Which defect is this: equal numbers of cations and anions are missing from their lattice sites, so the density of the crystal decreases?',
            'Which defect is this: the smaller ion (usually the cation) leaves its lattice site and sits in an interstitial site, so the density does not change?',
            'NaCl, KCl and CsCl, whose cations and anions are of almost the same size, mainly show which defect?',
            'ZnS and AgCl, in which the cation is much smaller than the anion, mainly show which defect?',
            'NaCl crystals heated in sodium vapour turn yellow because electrons occupy anion vacancies (F-centres). This is which defect?',
            'Zinc oxide turns yellow on heating: it loses oxygen and the extra Zn²⁺ ions move to interstitial sites. This is which defect?',
            'Ferrous oxide has the composition Fe₀.₉₅O because some Fe²⁺ sites are vacant (some Fe³⁺ is present). This is which defect?',
            'Fe, Co, Ni and CrO₂ are strongly attracted by a magnetic field and can be made permanent magnets. They are',
            'O₂, Cu²⁺ and Fe³⁺ are weakly attracted by a magnetic field because they have unpaired electrons. They are',
            'H₂O, NaCl and C₆H₆ are weakly repelled by a magnetic field because all their electrons are paired. They are',
            'In MnO the magnetic moments of the domains point in opposite directions and cancel completely. MnO is',
            'In Fe₃O₄ (magnetite) the domains point in opposite directions in unequal numbers, leaving a small net moment. Fe₃O₄ is',
            'The packing efficiency of a simple cubic lattice is',
            'The packing efficiency of a body-centred cubic (bcc) lattice is',
            'The packing efficiency of ccp (fcc) and hcp lattices is',
            'The percentage of empty space in a ccp (fcc) lattice is',
            'The percentage of empty space in a bcc lattice is',
            'The percentage of empty space in a simple cubic lattice is'],
          gl: null },
        q: '{f}', s: '{gl} So the answer is {ans}.', t: null } } }
  ]);

  // shared glossary: one line per word option, used as trap texts and solution
  const GL = ['Schottky defect: equal numbers of cations and anions are missing; density decreases; shown by NaCl, KCl, CsCl.',
    'Frenkel defect: the smaller ion moves to an interstitial site; density unchanged; shown by ZnS, AgCl.',
    'Metal excess defect: anion vacancies hold electrons (F-centres) or extra cations sit in interstitial sites, e.g. NaCl in Na vapour, heated ZnO.',
    'Metal deficiency defect: some cation sites are empty and nearby cations take a higher charge, e.g. Fe₀.₉₅O.',
    'Ferromagnetic: domains line up in one direction; strongly attracted; permanent magnets (Fe, Co, Ni, CrO₂).',
    'Paramagnetic: unpaired electrons; weakly attracted; no permanent magnetism (O₂, Cu²⁺, Fe³⁺).',
    'Diamagnetic: all electrons paired; weakly repelled (H₂O, NaCl, C₆H₆).',
    'Antiferromagnetic: equal domains point opposite ways; net moment zero (MnO).',
    'Ferrimagnetic: opposite domains in unequal numbers; small net moment (Fe₃O₄, ferrites).',
    '52.4% is the packing efficiency of simple cubic.', '68% is the packing efficiency of bcc.', '74% is the packing efficiency of ccp (fcc) and hcp.',
    '26% is the empty space in ccp (fcc).', '32% is the empty space in bcc.', '47.6% is the empty space in simple cubic.'];
  const t6 = DR.ch.csol.tpls[5].T.en; t6.t = GL; t6.w.gl = GL;
  DR.csolWords = W;
})();
