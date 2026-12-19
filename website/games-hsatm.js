/* ================= HIGH SCHOOL · Real world · Inside an ATM (syllabus topic H68) =================
   A cash machine cut open: screen and keypad, card reader, controller board, network module, receipt printer,
   note cassettes (₹100, ₹200, ₹500 and a reject bin), a belt to the dispenser slot, UPS batteries and the vault.
   Six rounds: how long the dispenser takes to count out a withdrawal, why notes are measured on the belt, the value of a full cassette,
   UPS backup time, which part asks the bank, and how often the machine must be refilled.
   Only how the machine works and the arithmetic inside it. Placed in Real World → Money. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Money & Machines · Inside an ATM';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const CASE = '#cfd5e2', CASED = '#6b7386', INSIDE = '#eef1f7', PCB = '#2f8a5b', NOTE = { 100:'#b9a6d9', 200:'#f2c46b', 500:'#b7c4a2' };
  // small part label; shrinks to fit maxW pixels so long translations do not run into each other
  const lab = (ctx, s, x, y, align = 'left', maxW = 110) => { const w = T(s); ctx.save(); ctx.font = '600 12px sans-serif'; const m = ctx.measureText(w).width; ctx.restore();
    txt(ctx, w, x, y, CASED, m > maxW ? Math.max(8, Math.floor(12 * maxW / m)) : 12, align); };

  /* ---- one bank note seen from above (w × h), coloured by its value ---- */
  const note = (ctx, x, y, w, h, val, a = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = NOTE[val] || '#d9dde6';
    ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.arc(0, 0, h * 0.28, 0, 7); ctx.stroke(); ctx.restore(); };

  /* ---- the ATM cut open; box x 50…470, y 118…502 ----
     o.flow: notes flutter along the belt; o.screen: text on the screen; o.beam: show the sensor beam brightly */
  const atm = (ctx, o = {}) => { const t = now();
    // cabinet and the open interior
    ctx.fillStyle = CASE; U.rr(ctx, 50, 118, 420, 384, 14); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = INSIDE; U.rr(ctx, 58, 126, 404, 368, 10); ctx.fill();
    // screen and keypad
    ctx.fillStyle = '#1d2b45'; U.rr(ctx, 66, 134, 118, 66, 6); ctx.fill(); ctx.fillStyle = '#2f6fd6'; U.rr(ctx, 72, 140, 106, 54, 4); ctx.fill();
    txt(ctx, o.screen || T('Welcome'), 125, 172, '#fff', o.screen && o.screen.length > 12 ? 11 : 14, 'center');
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { ctx.fillStyle = '#9aa1b2'; U.rr(ctx, 86 + c * 28, 207 + r * 11, 24, 8, 2); ctx.fill(); }
    lab(ctx, 'screen & keypad', 125, 266, 'center', 128);
    // card reader with a card half inside
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 200, 140, 72, 26, 4); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(208, 151, 56, 4);
    ctx.fillStyle = '#3a64c8'; U.rr(ctx, 218, 132 + Math.sin(t * 1.5) * 1.5, 36, 20, 3); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.fillRect(224, 138 + Math.sin(t * 1.5) * 1.5, 8, 6);
    lab(ctx, 'card reader', 236, 182, 'center', 96);
    // receipt printer: paper roll and a strip of paper
    ctx.fillStyle = '#9aa1b2'; U.rr(ctx, 200, 192, 72, 44, 5); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(222, 214, 14, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ccc'; ctx.beginPath(); ctx.arc(222, 214, 5, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(244, 200, 20, 30);
    for (let k = 0; k < 4; k++) line(ctx, 247, 206 + k * 6, 260, 206 + k * 6, '#bbb', 1);
    lab(ctx, 'receipt printer', 236, 250, 'center', 96);
    // controller board (green circuit board with chips)
    ctx.fillStyle = PCB; U.rr(ctx, 288, 134, 84, 62, 4); ctx.fill(); ctx.fillStyle = '#1b1f2a'; ctx.fillRect(300, 146, 26, 22); ctx.fillRect(334, 146, 14, 10); ctx.fillRect(334, 162, 26, 10);
    for (let k = 0; k < 6; k++) line(ctx, 296 + k * 12, 186, 296 + k * 12, 192, '#d4b24a', 2);
    lab(ctx, 'controller', 330, 210, 'center', 86);
    // network module with antenna
    ctx.fillStyle = '#4a5368'; U.rr(ctx, 386, 150, 66, 46, 5); ctx.fill(); line(ctx, 440, 150, 440, 132, '#4a5368', 3); dot(ctx, 440, 131, '#4a5368', 3);
    for (let k = 0; k < 3; k++) { ctx.fillStyle = '#8fd19e'; ctx.fillRect(394 + k * 14, 182, 8, 6); }
    lab(ctx, 'network module', 419, 210, 'center', 82);
    // dispenser slot at the front, joined to the belt
    ctx.fillStyle = '#1b1f2a'; U.rr(ctx, 300, 226, 150, 14, 4); ctx.fill(); lab(ctx, 'dispenser slot', 375, 254, 'center', 150);
    // the vault (thick dashed outline)
    ctx.strokeStyle = '#7a5c2e'; ctx.lineWidth = 4; ctx.setLineDash([10, 6]); ctx.strokeRect(64, 270, 392, 180); ctx.setLineDash([]); txt(ctx, T('vault'), 72, 290, '#7a5c2e', 13);
    // the belt: along the top of the cassettes, then up to the slot
    const by = 312; ctx.strokeStyle = '#3c4252'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(80, by); ctx.lineTo(440, by); ctx.lineTo(440, 242); ctx.stroke();
    ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(80, by); ctx.lineTo(440, by); ctx.lineTo(440, 242); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    [80, 440].forEach(x => { ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.arc(x, by, 7, 0, 7); ctx.fill(); });
    // the note sensor over the belt (light source above, detector below)
    ctx.fillStyle = '#c0563a'; U.rr(ctx, 384, by - 30, 26, 14, 3); ctx.fill(); ctx.fillStyle = '#5d6475'; U.rr(ctx, 384, by + 8, 26, 10, 3); ctx.fill();
    ctx.strokeStyle = o.beam ? 'rgba(255,120,80,.9)' : 'rgba(255,120,80,.45)'; ctx.lineWidth = o.beam ? 3 : 2; ctx.beginPath(); ctx.moveTo(397, by - 16); ctx.lineTo(397, by + 8); ctx.stroke();
    lab(ctx, 'sensor', 372, by - 22, 'right');
    // four cassettes: ₹100, ₹200, ₹500 and the reject bin
    [[100, '₹100'], [200, '₹200'], [500, '₹500'], [0, 'reject']].forEach(([v, s], i) => { const x = 78 + i * 94, y = 336;
      ctx.fillStyle = v ? '#dfe3ec' : '#f3dede'; U.rr(ctx, x, y, 82, 92, 6); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 2; ctx.stroke();
      const n = v ? 9 : 2; for (let k = 0; k < n; k++) { ctx.fillStyle = v ? NOTE[v] : '#d9dde6'; ctx.fillRect(x + 8, y + 84 - k * 6, 66, 4); }
      txt(ctx, v ? s : T(s), x + 41, y + 20, v ? INK : RED, 13, 'center');
      if (v) line(ctx, x + 41, y, x + 41, by + 4, '#3c4252', 2); });
    line(ctx, 78 + 3 * 94 + 41, 336, 397, by + 18, '#c0563a', 2);
    // UPS batteries at the bottom
    for (let k = 0; k < 3; k++) { const x = 78 + k * 90; ctx.fillStyle = '#3c4252'; U.rr(ctx, x, 460, 76, 32, 4); ctx.fill(); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x + 12, 455, 10, 5); ctx.fillRect(x + 54, 455, 10, 5);
      txt(ctx, '+', x + 17, 482, '#ffd23f', 14, 'center'); txt(ctx, '−', x + 59, 482, '#ffd23f', 14, 'center'); }
    lab(ctx, 'UPS batteries', 450, 482, 'right', 100);
    // notes fluttering along the belt to the slot
    if (o.flow) for (let k = 0, nk = o.flow === 1 ? 1 : 4; k < nk; k++) { const s = ((t * (nk === 1 ? 0.8 : 0.35) + k / nk) % 1), L1 = 360, L2 = 70, d = s * (L1 + L2), val = [500, 200, 500, 100][k];
      const x = d < L1 ? 80 + d : 440, y = d < L1 ? by - 7 : by - (d - L1) - 2, a = d < L1 ? Math.sin(t * 9 + k) * 0.12 : Math.PI / 2 + Math.sin(t * 9 + k) * 0.12;
      note(ctx, x, y, 34, 14, val, a); } };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };
  const data = (ctx, list, x = 520, y = 230, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  /* ---- round pictures ---- */
  // R1: ₹10,000 in ₹500 notes; notes come out one at a time and a stopwatch hand follows the slider (seconds)
  const r1 = (ctx, v) => { atm(ctx, { flow:1, screen:'₹10,000' }); data(ctx, ['₹500 ' + T('notes'), '8 ' + T('notes per second')], 520, 236);
    const cx = 770, cy = 380, R = 82, s = Math.max(0, Math.min(10, v)), a = s * Math.PI / 5;
    ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 12, cy - R - 22, 24, 14, 3); ctx.fill(); line(ctx, cx, cy - R - 8, cx, cy - R, '#5d6475', 6);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < 20; k++) { const b = k * Math.PI / 10, L = k % 2 ? 6 : 12; line(ctx, cx + (R - 4 - L) * Math.sin(b), cy - (R - 4 - L) * Math.cos(b), cx + (R - 4) * Math.sin(b), cy - (R - 4) * Math.cos(b), SOFT, 2); }
    for (let k = 0; k < 10; k++) { const b = k * Math.PI / 5; txt(ctx, String(k), cx + (R - 28) * Math.sin(b), cy - (R - 28) * Math.cos(b) + 5, SOFT, 13, 'center'); }
    if (s > 0) { ctx.fillStyle = 'rgba(58,100,200,.16)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 6, -Math.PI / 2, -Math.PI / 2 + a); ctx.closePath(); ctx.fill(); }
    line(ctx, cx, cy, cx + (R - 14) * Math.sin(a), cy - (R - 14) * Math.cos(a), RED, 3); dot(ctx, cx, cy, INK, 5); txt(ctx, T('seconds'), cx, cy + R + 22, SOFT, 13, 'center'); };
  // R2: notes run under the sensor
  const r2 = ctx => atm(ctx, { flow:2, beam:true });
  // R3: one ₹500 cassette drawn large on the right, its stack height set by the slider (lakh rupees)
  const r3 = (ctx, v) => { atm(ctx); const x = 560, y = 230, w = 300, h = 230; ctx.fillStyle = '#dfe3ec'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, '₹500 ' + T('cassette'), x + w / 2, y - 12, INK, 16, 'center');
    const f = Math.max(0, Math.min(1, v / 25)), sh = f * (h - 30); ctx.fillStyle = NOTE[500]; ctx.fillRect(x + 20, y + h - 12 - sh, w - 40, sh);
    for (let yy = y + h - 12; yy > y + h - 12 - sh; yy -= 8) line(ctx, x + 20, yy, x + w - 20, yy, 'rgba(0,0,0,.12)', 1); };
  // R4: UPS batteries, a clock face whose hand sweeps the slider's hours, and a time bar
  const r4 = (ctx, v) => { atm(ctx, { screen:T('Power cut') }); const cx = 640, cy = 330, R = 70, hr = Math.max(0, Math.min(8, v));
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line(ctx, cx + (R - 10) * Math.sin(a), cy - (R - 10) * Math.cos(a), cx + (R - 3) * Math.sin(a), cy - (R - 3) * Math.cos(a), SOFT, 2); }
    if (hr > 0) { ctx.fillStyle = 'rgba(58,100,200,.18)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, -Math.PI / 2, -Math.PI / 2 + hr * Math.PI / 6); ctx.closePath(); ctx.fill(); }
    const a = hr * Math.PI / 6; line(ctx, cx, cy, cx + (R - 18) * Math.sin(a), cy - (R - 18) * Math.cos(a), INK, 4); dot(ctx, cx, cy, INK, 5);
    data(ctx, ['1.2 kWh', '300 W'], 760, 310);
    line(ctx, 560, 455, 900, 455, SOFT, 2); for (let k = 0; k <= 8; k++) { line(ctx, 560 + k * 42.5, 450, 560 + k * 42.5, 460, SOFT, 2); txt(ctx, String(k), 560 + k * 42.5, 478, SOFT, 12, 'center'); }
    ctx.fillStyle = BLU; ctx.fillRect(560, 446, hr * 42.5, 8); txt(ctx, T('hours'), 900, 500, SOFT, 12, 'right'); };
  // R5: the machine waiting for an answer
  const r5 = ctx => atm(ctx, { screen:T('Please wait…') });
  // R6: a calendar row of 10 days; the slider shades the days until the next refill and parks the cash van
  const r6 = (ctx, v) => { atm(ctx); const n = Math.max(1, Math.min(10, Math.round(v)));
    data(ctx, [T('loaded') + ': ₹20 ' + T('lakh'), T('paid out') + ': ₹4 ' + T('lakh') + ' / ' + T('day')], 520, 240);
    for (let d = 1; d <= 10; d++) { const x = 520 + (d - 1) * 40, y = 340; ctx.fillStyle = d <= n ? 'rgba(58,100,200,.25)' : '#fff'; U.rr(ctx, x, y, 34, 40, 5); ctx.fill(); ctx.strokeStyle = CASED; ctx.lineWidth = 1.5; ctx.stroke(); txt(ctx, String(d), x + 17, y + 26, INK, 15, 'center'); }
    txt(ctx, T('day'), 520, 330, SOFT, 13);
    const vx = 520 + (n - 1) * 40 + 17; ctx.fillStyle = '#3a64c8'; U.rr(ctx, vx - 26, 404, 52, 26, 5); ctx.fill(); ctx.fillStyle = '#9ec5ff'; ctx.fillRect(vx + 10, 409, 12, 9);
    dot(ctx, vx - 14, 432, '#222', 6); dot(ctx, vx + 14, 432, '#222', 6); txt(ctx, T('refill'), vx, 460, BLU, 13, 'center'); };

  /* ================= H68 · Inside an ATM ================= */
  G('w-money')('H68', 'hsatm', '🏧', 'Inside an ATM', 'Cash Machines: Notes, Sensors, Power & Planning',
    'An ATM is a small computer guarding a safe. The <b>controller board</b> runs the screen, keypad, card reader and receipt printer, and the <b>network module</b> sends each request to the bank and waits for approval. Inside the <b>vault</b>, cassettes hold ₹100, ₹200 and ₹500 notes. The dispenser picks notes <b>one at a time</b> at a steady rate, so time = number of notes ÷ notes per second. A belt carries each note past <b>thickness and light sensors</b>; anything that looks like two notes stuck together goes to the <b>reject bin</b>, so the count stays exact. A <b>UPS</b> battery keeps it running in a power cut (time = energy ÷ power), and the bank plans refills: days = cash loaded ÷ cash paid out per day.',
    'notes = amount ÷ note value      time = notes ÷ picking rate      cash in a cassette = notes × note value      1 lakh = ₹1,00,000      backup time = energy ÷ power (kWh ÷ kW)      days between refills = cash loaded ÷ daily payout',
    'Count the notes first (amount ÷ note value), then divide by the picking rate. For power, change W to kW before dividing kWh by kW. For refills, divide the cash in the machine by the cash paid out each day.',
    'Time how long you take to count out 30 paper slips one by one and compare with a machine that picks 10 a second. Then check how long a phone power bank (Wh on the label) could run a 10 W lamp.',
    [ pic('Counting out', 'A customer withdraws <b>₹10,000</b> in <b>₹500</b> notes. The dispenser picks notes from the cassette at <b>8 notes per second</b>. How long does it take?', 2.5, [0, 10, 0.5, 'time (s)'],
        '₹10,000 ÷ ₹500 = 20 notes. Time = notes ÷ rate = 20 ÷ 8 = 2.5 seconds.', r1),
      chp('Watching the belt', 'Every note on the belt passes a <b>thickness sensor</b> and a <b>light beam</b> before it reaches the slot. What are they mainly checking for?', ['Two notes stuck together', 'The serial number of each note', 'How warm each note is', 'Whether the card is valid'], 1,
        'Two notes stuck together look twice as thick and block more light. The machine sends them to the reject bin, so the customer gets exactly the amount asked for.', r2),
      pic('A full cassette', 'One cassette holds <b>2,500</b> notes of <b>₹500</b>. How much cash is that, in <b>lakh</b> rupees? (1 lakh = ₹1,00,000)', 12.5, [0, 25, 0.5, 'cash (lakh ₹)'],
        '2,500 × ₹500 = ₹12,50,000. Dividing by ₹1,00,000 gives 12.5 lakh rupees in a single cassette.', r3),
      pic('Power cut', 'In a power cut the <b>UPS</b> batteries give <b>1.2 kWh</b> of usable energy, and the ATM uses <b>300 W</b>. How many hours can it keep working?', 4, [0, 8, 0.5, 'backup (hours)'],
        '300 W = 0.3 kW. Time = energy ÷ power = 1.2 kWh ÷ 0.3 kW = 4 hours.', r4),
      chp('Asking the bank', 'You type the amount and your PIN. Which part sends the request to <b>your bank</b> and waits for it to say yes or no?', ['The receipt printer', 'The network module', 'The cash dispenser', 'The card reader'], 2,
        'The network module carries the encrypted request to the bank\'s computer and brings back the approval. The card reader only reads the card, and the dispenser and printer act after the bank says yes.', r5),
      pic('When to refill', 'An ATM is loaded with <b>₹20 lakh</b> and pays out on average <b>₹4 lakh</b> a day. After how many days must the cash van refill it?', 5, [1, 10, 1, 'days'],
        'Days = cash loaded ÷ cash paid out per day = 20 ÷ 4 = 5 days. Banks refill a little earlier so the machine never runs empty.', r6) ]);
})();
