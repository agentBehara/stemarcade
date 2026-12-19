/* ================= HIGH SCHOOL · Chemistry · The solid state (syllabus topic H29) =================
   Atoms shared by unit cells and the formula they give, the radius–edge relation in bcc, the density
   ρ = ZM/(a³Nₐ), packing efficiency, tetrahedral voids in ccp, and the radius ratio that sets the coordination number.
   Six rounds (slider answer or four-way choice), placed in the Chemical Bonding section. Topic notes come from topics-hscrystal.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 12 · The Solid State';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // thermal vibration of the k-th particle about its lattice site (px)
  const jig = (k, A = 2.2) => [A * Math.sin(now() * 5.2 + k * 1.7), A * Math.sin(now() * 4.4 + k * 2.9)];
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 548, y + 46, { size:22, color:on ? '#fff' : INK }); }); };
    return r; };
  // a shaded sphere (atom or ion)
  const ball = (ctx, x, y, R, col, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R);
    g.addColorStop(0, '#fff'); g.addColorStop(0.35, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.globalAlpha = Math.min(1, alpha + 0.2); ctx.strokeStyle = 'rgba(40,30,80,.55)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); };
  // oblique projection of a unit cube: (x, y, z) in 0…1, y runs into the page
  const P = (ox, oy, s) => (x, y, z) => [ox + x * s + y * s * 0.45, oy - z * s - y * s * 0.32];
  const EDGES = [[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[1,0,0,1,1,0],[1,0,0,1,0,1],[0,1,0,1,1,0],[0,1,0,0,1,1],[0,0,1,1,0,1],[0,0,1,0,1,1],[1,1,0,1,1,1],[1,0,1,1,1,1],[0,1,1,1,1,1]];
  const frame = (ctx, p) => EDGES.forEach(e => { const back = (e[1] === 1 && e[4] === 1 && e[0] === 0 && e[3] === 0) || (e[1] === 1 && e[4] === 1 && e[2] === 0 && e[5] === 0) || (e[0] === 0 && e[3] === 0 && e[2] === 0 && e[5] === 0 && e[1] !== e[4]);
    const [a, b] = p(e[0], e[1], e[2]), [c, d] = p(e[3], e[4], e[5]); ctx.setLineDash(back ? [6, 6] : []); line(ctx, a, b, c, d, back ? '#a89cc8' : '#5b4a8a', back ? 2 : 3); ctx.setLineDash([]); });
  const CORNERS = []; for (let i = 0; i < 8; i++) CORNERS.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
  const FACES = [[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]];
  // draw a list of [x, y, z, R, colour, alpha] atoms back to front
  const atoms = (ctx, p, list) => list.map((a, k) => [...a, k]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).forEach(([x, y, z, R, c, al, k]) => { const [X, Y] = p(x, y, z), [dx, dy] = jig(k); ball(ctx, X + dx, Y + dy, R, c, al); });

  // R1: A at the corners, B at the face centres
  const cornerFace = ctx => { const p = P(110, 400, 230); frame(ctx, p);
    atoms(ctx, p, [...CORNERS.map(c => [...c, 17, BLU, 1]), ...FACES.map(f => [...f, 15, ORG, 0.92])]);
    ball(ctx, 70, 470, 11, BLU); txt(ctx, T('A at the 8 corners'), 88, 476, BLU, 17); ball(ctx, 300, 470, 11, ORG); txt(ctx, T('B at the 6 face centres'), 318, 476, ORG, 17);
  };

  // R2: the diagonal plane of a bcc cell (a × √2a); the slider sets r, the atoms touch along the body diagonal at r = √3a/4
  const bccPlane = (ctx, v) => { const a = 400, k = 0.6, h = a * k, w = a * Math.SQRT2 * k, x0 = 120, y0 = 110, r = v * k, need = Math.sqrt(3) * a / 4, gap = v < need - 1, clash = v > need + 1;
    ctx.fillStyle = '#f4f1ff'; ctx.fillRect(x0, y0, w, h); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    [[x0, y0], [x0 + w, y0], [x0, y0 + h], [x0 + w, y0 + h]].forEach(([x, y]) => ball(ctx, x, y, r, BLU, 0.85)); ball(ctx, x0 + w / 2, y0 + h / 2, r, ORG, 0.85); ctx.restore();
    ctx.strokeStyle = '#5b4a8a'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, w, h); line(ctx, x0, y0 + h, x0 + w, y0, clash ? RED : gap ? SOFT : GRN, 2);
    if (now() > 0) { const u = (1 - Math.cos(now() * Math.PI * 2 / 5)) / 2; dot(ctx, x0 + w * u, y0 + h - h * u, VIO, 5); }
    txt(ctx, 'a = 400 pm', x0 - 12, y0 + h / 2 + 6, INK, 17, 'right'); txt(ctx, '√2 a', x0 + w / 2, y0 + h + 28, INK, 17, 'center'); txt(ctx, '√3 a = 4r', x0 + w + 14, y0 + 24, VIO, 18);
    txt(ctx, T(clash ? 'atoms overlap!' : gap ? 'gap along the diagonal' : 'atoms just touch'), x0 + w / 2, 440, clash ? RED : gap ? ORG : GRN, 22, 'center');
    txt(ctx, T('bcc: corner + body-centre atoms'), x0 + w / 2, 80, SOFT, 16, 'center'); };

  // R3: an fcc cell and a density scale with some real metals; the slider moves the marker
  const density = (ctx, v) => { const p = P(70, 330, 150); frame(ctx, p); atoms(ctx, p, [...CORNERS.map(c => [...c, 12, BLU, 1]), ...FACES.map(f => [...f, 12, BLU, 0.9])]);
    txt(ctx, 'Z = 4      a = 400 pm', 330, 330, INK, 18);
    txt(ctx, 'ρ = Z M / (a³ Nₐ)', 330, 230, VIO, 22); txt(ctx, 'M = 72 g/mol', 330, 265, INK, 17); txt(ctx, 'Nₐ = 6 × 10²³', 330, 292, INK, 17);
    const X = d => 60 + d / 20 * 840, y = 430; line(ctx, X(0), y, X(20), y, '#5b4a8a', 3);
    for (let d = 0; d <= 20; d += 5) { line(ctx, X(d), y - 6, X(d), y + 6, '#5b4a8a', 2); txt(ctx, String(d), X(d), y + 24, SOFT, 14, 'center'); }
    [['Al', 2.7], ['Fe', 7.9], ['Cu', 8.9], ['Ag', 10.5], ['Au', 19.3]].forEach(([n, d], i) => { dot(ctx, X(d), y, '#9aa3b8', 6); txt(ctx, n + ' ' + d, X(d), y + (i % 2 ? 66 : 46), SOFT, 14, 'center'); });
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(X(v), y - 4); ctx.lineTo(X(v) - 10, y - 58); ctx.lineTo(X(v) + 10, y - 58); ctx.closePath(); ctx.fill();
    txt(ctx, fmt(v) + ' g/cm³', X(v), y - 66, ORG, 17, 'center'); };

  // R4: a bcc cell drawn with large overlapping spheres
  const bccCell = ctx => { const p = P(80, 400, 225); frame(ctx, p); atoms(ctx, p, [...CORNERS.map(c => [...c, 34, BLU, 0.8]), [0.5, 0.5, 0.5, 46, ORG, 0.9]]);
    txt(ctx, T('sodium: bcc'), 60, 482, VIO, 20); txt(ctx, 'Z = 2      √3 a = 4r', 250, 482, INK, 18); };

  // R5: an fcc cell with its 8 tetrahedral voids; the slider lights that many
  const VOIDS = []; for (let i = 0; i < 8; i++) VOIDS.push([(i & 1) ? 0.75 : 0.25, ((i >> 1) & 1) ? 0.75 : 0.25, ((i >> 2) & 1) ? 0.75 : 0.25]);
  const voids = (ctx, v) => { const p = P(100, 410, 232); frame(ctx, p); const lit = Math.min(8, Math.round(v));
    const order = VOIDS.map((q, i) => [q, i]).sort((a, b) => a[0][2] - b[0][2] || a[0][1] - b[0][1] || a[0][0] - b[0][0]);
    atoms(ctx, p, [...CORNERS.map(c => [...c, 14, BLU, 0.95]), ...FACES.map(f => [...f, 14, BLU, 0.8]), ...order.map(([q], j) => [...q, 9, j < lit ? GRN : '#e3e0ee', j < lit ? 1 : 0.7])]);
    ball(ctx, 60, 476, 9, BLU); txt(ctx, T('Cu atom'), 76, 482, BLU, 16); ball(ctx, 210, 476, 8, GRN); txt(ctx, T('tetrahedral void'), 226, 482, GRN, 16);
    txt(ctx, 'N = 4', 810, 250, VIO, 22, 'center'); if (v > 8) txt(ctx, T('only 8 fit in one cell!'), 810, 290, RED, 20, 'center'); };

  // R6: Na⁺ and Cl⁻ drawn to scale and the radius-ratio line with its limits
  const ratio = ctx => { const s = 0.42, [a1, b1] = jig(0, 2), [a2, b2] = jig(1, 2.5); ball(ctx, 150 + a1, 200 + b1, 181 * s, '#7fc79a'); ball(ctx, 330 + a2, 200 + b2, 102 * s, '#b08cf0');
    txt(ctx, 'Cl⁻', 150 + a1, 207 + b1, INK, 22, 'center'); txt(ctx, '181 pm', 150, 305, SOFT, 16, 'center'); txt(ctx, 'Na⁺', 330 + a2, 207 + b2, INK, 20, 'center'); txt(ctx, '102 pm', 330, 305, SOFT, 16, 'center');
    const X = q => 50 + q * 420, y = 420; line(ctx, X(0), y, X(1), y, '#5b4a8a', 3);
    [0, 0.225, 0.414, 0.732, 1].forEach(q => { line(ctx, X(q), y - 10, X(q), y + 10, '#5b4a8a', 2); txt(ctx, String(q), X(q), y + 32, SOFT, 14, 'center'); });
    const q = 102 / 181; ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(X(q), y - 6); ctx.lineTo(X(q) - 9, y - 40); ctx.lineTo(X(q) + 9, y - 40); ctx.closePath(); ctx.fill();
    txt(ctx, 'r₊/r₋ = ?', X(q), y - 50, ORG, 18, 'center'); };

  /* ================= H29 · The solid state ================= */
  G('c-bond')('H29', 'hscrystal', '💎', 'Crystal Packer', 'The Solid State: Unit Cells & Packing',
    'A crystal is one small box, the <b>unit cell</b>, repeated in every direction. An atom at a <b>corner</b> is shared by 8 cells (⅛ each), one on a <b>face</b> by 2 cells (½) and one in the <b>body</b> belongs to one cell, so a cell holds Z = 1 (simple cubic), 2 (bcc) or 4 (fcc) atoms. Atoms touch along the edge in simple cubic (a = 2r), along the body diagonal in bcc (√3 a = 4r) and along the face diagonal in fcc (a = 2√2 r). The density is <b>ρ = Z M / (a³ Nₐ)</b>, and the atoms fill 52.4%, 68% and 74% of the space. N close-packed atoms leave <b>N octahedral and 2N tetrahedral voids</b>, and the <b>radius ratio</b> r₊/r₋ decides which hole an ion fits in.',
    'corner ⅛, face ½, body 1      Z: sc 1, bcc 2, fcc 4      bcc: √3 a = 4r      fcc: a = 2√2 r      ρ = Z M / (a³ Nₐ)      octahedral voids = N, tetrahedral = 2N      r₊/r₋: 0.225–0.414 → 4, 0.414–0.732 → 6, above 0.732 → 8',
    'Count each atom by the share that lies inside the cell: corner ⅛, face ½, body 1. Change pm to cm (1 pm = 10⁻¹⁰ cm) before using ρ = Z M / (a³ Nₐ).',
    'Stack marbles or oranges in layers. Each ball in the second layer sits in a dip of the first: look for the small dips (tetrahedral holes) and the larger ones (octahedral holes).',
    [ chp('Corners and faces', 'In a cubic crystal, atoms of <b>A</b> sit at the <b>corners</b> and atoms of <b>B</b> at the <b>face centres</b> of the unit cell. What is the formula of the compound?', ['AB₃', 'A₄B₃', 'AB', 'A₃B'], 1,
        'Each of the 8 corners is shared by 8 cells: 8 × ⅛ = 1 A. Each of the 6 faces is shared by 2 cells: 6 × ½ = 3 B. So the formula is AB₃; A₄B₃ forgets the sharing.', cornerFace),
      pic('Body diagonal', 'A metal crystallises in a <b>bcc</b> lattice with edge <b>a = 400 pm</b>. Its atoms touch along the body diagonal, so <b>√3 a = 4r</b>. Set the atomic radius r (√3 ≈ 1.73).', 173, [100, 250, 1, 'radius r (pm)'],
        '4r = √3 a = 1.73 × 400 = 692 pm, so r = 692 ÷ 4 = 173 pm. Along a face diagonal the atoms of bcc do not touch.', bccPlane),
      pic('Weigh a unit cell', 'A metal of molar mass <b>72 g/mol</b> forms an <b>fcc</b> lattice (Z = 4) with edge <b>a = 400 pm = 4 × 10⁻⁸ cm</b>. Take Nₐ = 6 × 10²³ per mol. Set its density <b>ρ = Z M / (a³ Nₐ)</b>.', 7.5, [0, 20, 0.5, 'density (g/cm³)'],
        'a³ = 64 × 10⁻²⁴ cm³, so a³Nₐ = 64 × 10⁻²⁴ × 6 × 10²³ = 38.4 cm³. ρ = 4 × 72 ÷ 38.4 = 288 ÷ 38.4 = 7.5 g/cm³, close to iron.', density),
      chp('How full is the box?', 'Sodium has a <b>bcc</b> structure: 2 atoms per cell, touching along the body diagonal. What <b>percentage</b> of the cell volume do the atoms fill?', ['52.4%', '68%', '74%', '32%'], 2,
        'With √3 a = 4r, the volume of 2 spheres divided by a³ is √3π/8 ≈ 0.68, so 68% is filled. 52.4% is simple cubic, 74% is fcc or hcp, and 32% is the empty space in bcc.', bccCell),
      pic('Hidden holes', 'Copper is <b>ccp (fcc)</b> with <b>4</b> atoms per unit cell. A close-packed set of N atoms has N octahedral and <b>2N</b> tetrahedral voids. Set the number of <b>tetrahedral voids</b> in one unit cell.', 8, [0, 16, 1, 'tetrahedral voids'],
        '2N = 2 × 4 = 8, one at the centre of each of the 8 small cubes inside the cell. The 4 octahedral voids are at the body centre and the 12 edge centres (1 + 12 × ¼ = 4).', voids),
      chp('Ion in the hole', 'In rock salt, r(Na⁺) = <b>102 pm</b> and r(Cl⁻) = <b>181 pm</b>. Work out the radius ratio r₊/r₋. What is the <b>coordination number</b> and shape around each Na⁺?', ['3 · triangular', '4 · tetrahedral', '6 · octahedral', '8 · cubic'], 3,
        '102 ÷ 181 ≈ 0.56, which lies between 0.414 and 0.732, so each Na⁺ is surrounded by 6 Cl⁻ at the corners of an octahedron. Below 0.414 it would be 4 (tetrahedral); above 0.732 it would be 8 (cubic, as in CsCl).', ratio) ]);
})();
