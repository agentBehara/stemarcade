/* ================= HIGH SCHOOL BIOLOGY · Grade 12 · DNA to Protein (syllabus topic H222) =================
   DNA's two strands pair A–T and G–C; replication keeps one old strand in each copy; a gene is transcribed into
   mRNA and the mRNA is read three bases at a time into a chain of amino acids.
   Eight rounds: the partner strand of a short sequence, hydrogen bonds in a stretch of DNA, what each copy holds
   after replication, hybrid DNA after three generations, the mRNA made from a template, amino acids from an mRNA
   of 912 bases, reading a codon table, and why losing one base is so harmful.
   Animated: a ladder that twists with empty partner slots, rungs with their bonds shimmering, loose nucleotides
   drifting round a turning helix, bands glowing in centrifuge tubes, a polymerase sliding along a template while a
   blank strand grows, a ribosome walking along mRNA as a bead chain grows, a ribosome on a short message.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Biology · Grade 12 · DNA to Protein';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const seed = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);
  const BASE = { A:'#e0574f', T:'#e8b13c', G:'#3f9a5a', C:'#4a78d0', U:'#b061c8' }, BACK = '#6b6b85';
  const baseBox = (ctx, x, y, b, w = 30, h = 34) => { ctx.fillStyle = BASE[b] || '#ccc'; U.rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.fill(); U.text(ctx, b, x, y + 7, { size:18, color:'#fff', align:'center' }); };
  const slot = (ctx, x, y, w = 30, h = 34) => { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#9a98b8'; ctx.lineWidth = 2; U.rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.stroke(); ctx.setLineDash([]); };

  /* R1: a ladder: one strand's bases shown, the partner strand's slots empty; the ladder twists gently */
  const SEQ1 = 'ATGCCA';
  const r1 = ctx => { const t = now(), x0 = 110, dx = 58, yT = 250, yB = 400;
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    const tw = k => Math.cos(t * 0.8 + k * 0.6);
    ctx.strokeStyle = BACK; ctx.lineWidth = 6; ctx.beginPath(); for (let k = 0; k < SEQ1.length; k++) { const x = x0 + k * dx, y = yT - 14 - 8 * tw(k); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.beginPath(); for (let k = 0; k < SEQ1.length; k++) { const x = x0 + k * dx, y = yB + 14 + 8 * tw(k); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    for (let k = 0; k < SEQ1.length; k++) { const x = x0 + k * dx, a = yT - 8 * tw(k), b = yB + 8 * tw(k); line(ctx, x, a + 20, x, b - 20, 'rgba(120,120,150,.35)', 3); baseBox(ctx, x, a + 2, SEQ1[k]); slot(ctx, x, b - 2); }
    U.text(ctx, '5′', x0 - 44, yT + 6, { size:18, color:INK }); U.text(ctx, '3′', x0 + 5 * dx + 26, yT + 6, { size:18, color:INK });
    U.text(ctx, '3′', x0 - 44, yB + 6, { size:18, color:INK }); U.text(ctx, '5′', x0 + 5 * dx + 26, yB + 6, { size:18, color:INK }); };

  /* R2: a stretch of the ladder, A–T rungs with 2 bonds and G–C rungs with 3; the bonds shimmer */
  const PAIRS = 'ATGCGCATGC'.split('');
  const COMP = { A:'T', T:'A', G:'C', C:'G' };
  const r2 = (ctx, v) => { given(ctx, ['100 bp', '40 A–T', '60 G–C']); const t = now(), x0 = 80, dx = 58, yT = 270, yB = 430;
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    line(ctx, x0 - 30, yT - 22, x0 + 9 * dx + 30, yT - 22, BACK, 6); line(ctx, x0 - 30, yB + 22, x0 + 9 * dx + 30, yB + 22, BACK, 6);
    PAIRS.forEach((b, k) => { const x = x0 + k * dx, n = (b === 'A' || b === 'T') ? 2 : 3; baseBox(ctx, x, yT, b, 28, 30); baseBox(ctx, x, yB, COMP[b], 28, 30);
      for (let j = 0; j < n; j++) { const xx = x - (n - 1) * 5 + j * 10, a = 0.45 + 0.35 * Math.sin(t * 1.5 + k + j); ctx.setLineDash([5, 5]); line(ctx, xx, yT + 18, xx, yB - 18, 'rgba(90,90,140,' + a.toFixed(2) + ')', 2.5); ctx.setLineDash([]); } });
    gauge(ctx, v, 400, [0, 100, 200, 300, 400], T('hydrogen bonds')); };

  /* R3: a double helix turning slowly; loose nucleotides drift nearby (raw material, not yet joined) */
  const helix = (ctx, cx, cy, L, amp, t) => { for (let i = 0; i <= 24; i++) { const x = cx - L / 2 + i * L / 24, a = i * 0.55 + t, y1 = cy + amp * Math.sin(a), y2 = cy - amp * Math.sin(a), front = Math.cos(a) > 0;
      line(ctx, x, y1, x, y2, 'rgba(120,120,150,.45)', 3); circ(ctx, x, y1, 6, front ? '#4a78d0' : '#8aa6e0'); circ(ctx, x, y2, 6, front ? '#8aa6e0' : '#4a78d0'); } };
  const r3 = ctx => { const t = now(); ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    helix(ctx, 265, 300, 380, 50, t * 0.8);
    for (let k = 0; k < 12; k++) { const b = 'ATGC'[k % 4], x = 70 + seed(k) * 390 + 12 * Math.sin(t * 0.5 + k), y = 400 + seed(k + 20) * 90 + 8 * Math.cos(t * 0.4 + k); ctx.save(); ctx.globalAlpha = 0.85; baseBox(ctx, x, y, b, 22, 24); ctx.restore(); circ(ctx, x, y - 16, 4, BACK); } };

  /* R4: centrifuge tubes for generation 0 (heavy band) and 1 (hybrid band), and an empty tube for generation 3 */
  const tube = (ctx, x, y, h, bands, t, lab) => { ctx.fillStyle = 'rgba(230,236,246,.9)'; ctx.fillRect(x - 22, y, 44, h); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 22, y + h); ctx.quadraticCurveTo(x, y + h + 26, x + 22, y + h); ctx.lineTo(x + 22, y); ctx.stroke();
    bands.forEach(f => { const yy = y + h * f, a = 0.6 + 0.3 * Math.sin(t * 1.2 + f * 9); ctx.fillStyle = 'rgba(110,80,200,' + a.toFixed(2) + ')'; ctx.fillRect(x - 20, yy - 5, 40, 10); });
    U.text(ctx, lab, x, y + h + 50, { size:16, color:INK, align:'center' }); };
  const r4 = (ctx, v) => { given(ctx, ['¹⁵N → ¹⁴N', T('generation') + ' 3']); const t = now();
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    tube(ctx, 140, 226, 210, [0.82], t, '0'); tube(ctx, 300, 226, 210, [0.62], t, '1'); tube(ctx, 460, 226, 210, [], t, '3');
    [[0.82, T('heavy')], [0.62, T('hybrid')], [0.42, T('light')]].forEach(([f, s]) => { const y = 226 + 210 * f; ctx.setLineDash([3, 5]); line(ctx, 175, y, 570, y, 'rgba(120,120,160,.35)', 1.5); ctx.setLineDash([]); word(ctx, s, 580, y + 5, SOFT, 13, 'left', 110); });
    gauge(ctx, v, 100, [0, 25, 50, 75, 100], T('hybrid molecules (%)')); };

  /* R5: the template strand with an enzyme sliding along it; a strand of blank beads grows behind it, then the loop restarts */
  const TEMPL = 'TACGGATTC';
  const r5 = ctx => { const t = now(), x0 = 70, dx = 46, y = 380, q = fr(t / 8), n = Math.floor(q * (TEMPL.length + 1));
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    line(ctx, x0 - 20, y + 22, x0 + 8 * dx + 20, y + 22, BACK, 6);
    for (let k = 0; k < TEMPL.length; k++) baseBox(ctx, x0 + k * dx, y, TEMPL[k], 30, 32);
    U.text(ctx, '3′', x0 - 46, y + 8, { size:18, color:INK }); U.text(ctx, '5′', x0 + 8 * dx + 24, y + 8, { size:18, color:INK });
    for (let k = 0; k < Math.min(n, TEMPL.length); k++) { circ(ctx, x0 + k * dx, y - 48, 13, '#d8c8ef', '#8a6bc0', 2); if (k) line(ctx, x0 + (k - 1) * dx + 13, y - 48, x0 + k * dx - 13, y - 48, '#8a6bc0', 3); }
    const ex = x0 + Math.min(TEMPL.length - 0.5, q * (TEMPL.length + 1)) * dx; ctx.fillStyle = 'rgba(255,170,80,.55)'; U.rr(ctx, ex - 36, y - 80, 72, 120, 30); ctx.fill(); ctx.strokeStyle = '#d07a2a'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, T('template strand'), 265, y + 66, SOFT, 15, 'center', 300); };

  /* R6: a ribosome walks along an mRNA; a chain of amino-acid beads grows from it (one bead per codon), then the loop restarts */
  const r6 = (ctx, v) => { given(ctx, ['912 ' + T('bases'), 'AUG … UAA']); const t = now(), y = 420, q = fr(t / 10);
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    line(ctx, 50, y, 680, y, '#b061c8', 5); for (let x = 56; x < 680; x += 14) line(ctx, x, y, x, y - 10, 'rgba(176,97,200,.6)', 2);
    const rx = 80 + q * 560; ell(ctx, rx, y - 30, 46, 26, 0, 'rgba(120,170,120,.85)', '#4f8a4a', 2); ell(ctx, rx, y + 6, 52, 18, 0, 'rgba(100,150,100,.85)', '#4f8a4a', 2);
    const nb = Math.floor(q * 14); for (let k = 0; k < nb; k++) { const a = k * 0.5 - t * 0.2; circ(ctx, rx - 10 - k * 12 + 4 * Math.sin(a), y - 70 - k * 8 + 5 * Math.cos(a * 1.3), 7, ['#e0574f', '#3f9a5a', '#4a78d0', '#e8b13c'][k % 4], '#fff', 1); }
    gauge(ctx, v, 400, [0, 100, 200, 300, 400], T('amino acids')); };

  /* R7: a small codon table beside a short mRNA; a ribosome moves along the message */
  const TABLE = [['AUG', 'Met'], ['GCU', 'Ala'], ['GGU', 'Gly'], ['UGG', 'Trp'], ['CUG', 'Leu'], ['UAC', 'Tyr'], ['CGA', 'Arg'], ['ACC', 'Thr'], ['UAA', '—']];
  const MSG = ['AUG', 'GCU', 'UGG', 'UAA'];
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    panel(ctx, 45, 130, 205, 360); word(ctx, T('codon'), 65, 160, SOFT, 14, 'left', 56); word(ctx, T('amino acid'), 128, 160, SOFT, 14, 'left', 112);
    TABLE.forEach(([c, a], i) => { const y = 192 + i * 34; U.text(ctx, c, 65, y, { size:17, color:'#8a4aa8' }); word(ctx, a === '—' ? T('stop') : a, 128, y, INK, 17, 'left', 112); if (c === 'AUG') word(ctx, '(' + T('start') + ')', 170, y, SOFT, 12, 'left', 72); });
    const y = 330, x0 = 280, w = 50; MSG.forEach((c, i) => { ctx.fillStyle = '#efe4f6'; U.rr(ctx, x0 + i * w, y - 18, w - 6, 36, 8); ctx.fill(); U.text(ctx, c, x0 + i * w + (w - 6) / 2, y + 6, { size:16, color:'#8a4aa8', align:'center' }); });
    U.text(ctx, '5′', x0 - 26, y + 6, { size:16, color:INK }); U.text(ctx, '3′', x0 + 4 * w + 2, y + 6, { size:16, color:INK });
    const q = fr(t / 8), rx = x0 + 20 + q * (4 * w - 40); ell(ctx, rx, y - 36, 36, 20, 0, 'rgba(120,170,120,.75)', '#4f8a4a', 2); ell(ctx, rx, y + 30, 40, 14, 0, 'rgba(100,150,100,.75)', '#4f8a4a', 2); };

  /* R8: a ribosome reads an mRNA codon by codon, boxes marking each group of three */
  const SEQ8 = 'AUGGCUCAUGGAUCUUAA';
  const r8 = ctx => { const t = now(), y = 330, x0 = 60, dx = 23;
    ctx.fillStyle = '#f3f2fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    for (let i = 0; i < SEQ8.length; i++) { const x = x0 + i * dx; U.text(ctx, SEQ8[i], x, y + 7, { size:19, color:'#8a4aa8', align:'center' }); }
    for (let c = 0; c < 6; c++) { ctx.strokeStyle = 'rgba(138,74,168,.45)'; ctx.lineWidth = 2; U.rr(ctx, x0 - 10 + c * 3 * dx, y - 18, 3 * dx - 2, 36, 8); ctx.stroke(); }
    const q = fr(t / 9), c = Math.min(5, Math.floor(q * 6)), rx = x0 + 1 * dx + c * 3 * dx; ell(ctx, rx, y - 40, 44, 24, 0, 'rgba(120,170,120,.7)', '#4f8a4a', 2); ell(ctx, rx, y + 34, 50, 16, 0, 'rgba(100,150,100,.7)', '#4f8a4a', 2);
    for (let k = 0; k < c; k++) circ(ctx, rx - 30 - k * 16, y - 86 + 4 * Math.sin(t + k), 7, ['#e0574f', '#3f9a5a', '#4a78d0', '#e8b13c'][k % 4], '#fff', 1); };

  /* ================= H222 · DNA to Protein ================= */
  G('b-hs')('H222', 'b12dna', '🧬', 'DNA to Protein', 'Central dogma: DNA → mRNA → protein, read in codons of three bases',
    '<b>DNA</b> is a double helix: two strands of nucleotides whose bases pair across the middle, <b>A with T</b> (2 hydrogen bonds) and <b>G with C</b> (3 hydrogen bonds). The two strands run in opposite directions, one 5′ to 3′ and the other 3′ to 5′. Because of the pairing rule, the amounts of A and T in DNA are equal, and so are the amounts of G and C (Chargaff\'s rule). A gene is a stretch of DNA that carries the code for one protein. In <b>replication</b> the strands unzip and each one acts as a template for a new partner, so each copy keeps one old strand: replication is <b>semi-conservative</b>, as the Meselson–Stahl experiment with heavy and light nitrogen showed. In <b>transcription</b> RNA polymerase reads the template strand and builds <b>mRNA</b>, using U (uracil) in place of T. In <b>translation</b> ribosomes read the mRNA in <b>codons</b> of three bases from the start codon AUG; each codon calls for one amino acid, and a stop codon (UAA, UAG or UGA) ends the chain without adding one. There are 4 × 4 × 4 = 64 codons for 20 amino acids. A <b>substitution</b> mutation changes one codon at most, but adding or deleting one base shifts the <b>reading frame</b> of everything after it.',
    'A–T: 2 H bonds   G–C: 3 H bonds      codons = bases ÷ 3      amino acids = codons − 1 (stop)      DNA T → RNA U',
    'Pair each base with its partner and remember that RNA uses U instead of T. Count bonds pair by pair. For a protein, divide the bases by 3, then remember the stop codon adds no amino acid.',
    'Make a paper ladder: write a short DNA strand on one side, fill in the partner strand, then cut it down the middle and rebuild two new ladders from the halves.',
    [ chp('Partner strand', 'One strand of a DNA molecule reads <b>5′-ATGCCA-3′</b>. Which sequence is its partner strand, written from 3′ to 5′?', ['3′ U A C G G U 5′', '3′ T A C G G T 5′', '3′ A T G C C A 5′', '3′ G C A T T G 5′'], 2,
        'A pairs with T and G pairs with C, so A T G C C A pairs with T A C G G T, running 3′ to 5′. U appears only in RNA, never in DNA.', r1),
      pic('Hydrogen bonds', 'A <b>100</b> base-pair stretch of DNA has <b>40 A–T</b> pairs and <b>60 G–C</b> pairs. Each A–T pair is held by <b>2</b> hydrogen bonds and each G–C pair by <b>3</b>. How many hydrogen bonds hold the stretch together?', 260, [0, 400, 5, 'hydrogen bonds'],
        'Bonds = 40 × 2 + 60 × 3 = 80 + 180 = 260. DNA rich in G–C pairs holds together more tightly and needs more heat to separate.', r2),
      chp('Copies of DNA', 'A DNA molecule is copied once. What does <b>each</b> of the two new molecules contain?', ['Two new strands, the old pair kept whole', 'One old strand and one new strand', 'Two old strands, rebuilt in place', 'Old and new bits mixed in each strand'], 2,
        'The helix unzips and each old strand is a template for a new partner, so every new molecule has one old and one new strand. This is semi-conservative replication.', r3),
      pic('Heavy and light', 'Bacteria grown on heavy nitrogen (<b>¹⁵N</b>) have heavy DNA. They are moved to light nitrogen (<b>¹⁴N</b>) and divide once each generation. After 1 generation all DNA is hybrid (half heavy, half light). After <b>3</b> generations, what percentage of DNA molecules are hybrid?', 25, [0, 100, 5, 'hybrid molecules (%)'],
        'The 2 old heavy strands are never lost; each sits in one hybrid molecule. After 3 generations there are 2³ = 8 molecules, so 2 ÷ 8 = 25 % are hybrid and the other 75 % are all light.', r4),
      chp('Write the message', 'RNA polymerase reads the template strand <b>3′-TACGGATTC-5′</b>. Which mRNA does it make, written 5′ to 3′?', ['5′ A T G C C T A A G 3′', '5′ U A C G G A U U C 3′', '5′ A U G C C U A A G 3′', '5′ C U U A G G C A U 3′'], 3,
        'Each base pairs with the template: T → A, A → U, C → G, G → C, so the mRNA is A U G C C U A A G. It starts with AUG, the start codon, and RNA has U where DNA would have T.', r5),
      pic('Count the protein', 'An mRNA\'s coding part runs from the start codon AUG to the stop codon UAA, <b>912</b> bases in all (the stop codon included). How many amino acids are in the protein it codes for?', 303, [0, 400, 1, 'amino acids'],
        '912 ÷ 3 = 304 codons. The stop codon adds no amino acid, so the protein has 304 − 1 = 303 amino acids.', r6),
      chp('Read the table', 'Use the codon table to translate the mRNA <b>AUG GCU UGG UAA</b>.', ['Met – Gly – Trp, then stop', 'Tyr – Arg – Thr, then stop', 'Met – Ala – Trp, then stop', 'Met – Ala – Trp – Leu, then stop'], 3,
        'AUG = Met (start), GCU = Ala, UGG = Trp, and UAA is a stop codon, so the chain is Met – Ala – Trp. Reading the DNA partner bases instead (UAC, CGA, ACC) gives the wrong chain.', r7),
      chp('One base lost', 'Near the start of a gene, <b>one base is deleted</b>. Why does this usually damage the protein far more than swapping one base for another?', ['It removes just one amino acid', 'It shifts every codon after it', 'It turns that DNA into RNA', 'It makes the gene be copied twice'], 2,
        'Codons are read in threes from the start. Losing one base shifts the reading frame, so every codon after it is read wrongly and a stop codon often appears early. A swap changes one codon at most, and sometimes none.', r8) ]);
})();
