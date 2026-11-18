/* STEM Arcade — theme switcher (Neon / Basic) + neon graphics layer:
   animated starfield, upgraded scene backdrops, glowing arrows, particles, confetti, screen shake, vignette.
   In Basic mode none of this runs and the original look is kept exactly. */
window.Theme = (() => {
  let neon = true;
  try { neon = (localStorage.getItem('pa_theme') || 'neon') === 'neon'; } catch(e){}
  const NAMES = { en:['Neon','Basic'], es:['Neón','Básico'], hi:['नियॉन','सरल'], te:['నియాన్','సాధారణ'], ta:['நியான்','எளிய'], gu:['નિયોન','સરળ'], kn:['ನಿಯಾನ್','ಸರಳ'], ml:['നിയോൺ','ലളിതം'] };
  const label = () => { const n = NAMES[(typeof LANG!=='undefined'&&LANG)||'en'] || NAMES.en; return '🎨 ' + (neon ? n[0] : n[1]); };

  /* ---------- particles (canvas coordinates 960x520) ---------- */
  const parts = [];
  function emit(x, y, o = {}) {
    if (!neon) return;
    const n = o.n || 12;
    for (let i = 0; i < n && parts.length < 900; i++) {
      const a = o.angle != null ? o.angle + (Math.random() - .5) * (o.spread || 1) : Math.random() * Math.PI * 2;
      const sp = (o.speed || 120) * (0.4 + Math.random() * 0.8);
      const cols = o.colors || [o.color || '#3df5ff'];
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: (o.life || 0.8) * (0.6 + Math.random() * 0.7),
        size: (o.size || 3) * (0.6 + Math.random() * 0.8), col: cols[(Math.random() * cols.length) | 0], g: o.gravity || 0,
        drag: o.drag == null ? 1.5 : o.drag, shape: o.shape || 'dot', rot: Math.random() * 6, vr: (Math.random() - .5) * 10, glow: o.glow !== false });
    }
  }
  function confetti() {
    const cols = ['#3df5ff', '#ff4fd8', '#ffd166', '#22f5c1', '#8b5cff', '#ffffff'];
    for (let i = 0; i < 4; i++) setTimeout(() => emit(120 + Math.random() * 720, 60 + Math.random() * 120, { n: 50, colors: cols, speed: 260, life: 1.6, gravity: 260, drag: 0.8, shape: 'rect', size: 5 }), i * 180);
    emit(480, 260, { n: 90, colors: cols, speed: 420, life: 1.4, gravity: 200, drag: 1.2, size: 3.5 });
  }
  function drawParts(ctx, dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life += dt; if (p.life >= p.max) { parts.splice(i, 1); continue; }
      const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy = p.vy * k + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const a = 1 - p.life / p.max;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = p.col;
      if (p.glow && p.shape !== 'smoke') { ctx.globalAlpha = a * .25; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.6, 0, 7); ctx.fill(); ctx.globalAlpha = a; }
      if (p.shape === 'rect') { ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size); }
      else if (p.shape === 'smoke') { ctx.shadowBlur = 0; ctx.globalAlpha = a * 0.35; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 + p.life * 3), 0, 7); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.5 + a * 0.5), 0, 7); ctx.fill(); }
      ctx.restore();
    }
  }

  /* ---------- upgraded backdrops (wrap the shared helpers) ---------- */
  const orig = { sky: U.sky, space: U.space, lab: U.lab, board: U.board, arrow: U.arrow };
  const W_ = 960, H_ = 520;
  const nebula = Array.from({ length: 5 }, (_, i) => ({ x: Math.random() * W_, y: Math.random() * H_, r: 160 + Math.random() * 220, c: ['255,79,216', '61,245,255', '139,92,255', '34,245,193', '255,140,90'][i] }));
  const deep = Array.from({ length: 90 }, () => [Math.random() * W_, Math.random() * H_, Math.random() * 1.2 + .2]);
  let shoot = null, starLayer = null;
  U.space = (ctx, t) => {
    if (!neon) return orig.space(ctx, t);
    const g = ctx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, '#04061a'); g.addColorStop(1, '#120c38'); ctx.fillStyle = g; ctx.fillRect(0, 0, W_, H_);
    nebula.forEach((n, i) => { if (!n.g) { n.g = ctx.createRadialGradient(0, 0, 0, 0, 0, n.r); n.g.addColorStop(0, 'rgba(' + n.c + ',.16)'); n.g.addColorStop(1, 'rgba(' + n.c + ',0)'); } const x = n.x + Math.sin(t * .05 + i) * 30; ctx.save(); ctx.translate(x, n.y); ctx.fillStyle = n.g; ctx.fillRect(-n.r, -n.r, 2 * n.r, 2 * n.r); ctx.restore(); });
    ctx.fillStyle = 'rgba(200,210,255,.5)'; deep.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc((x - t * 4 * r) % W_ + (x - t * 4 * r < 0 ? W_ : 0), y, r * .7, 0, 7); ctx.fill(); });
    if (!starLayer) { starLayer = document.createElement('canvas'); starLayer.width = W_; starLayer.height = H_; const sc = starLayer.getContext('2d'); sc.fillStyle = '#fff'; STARS.forEach(([x, y, r]) => { sc.globalAlpha = .75; sc.shadowColor = '#bfe9ff'; sc.shadowBlur = r > 1.2 ? 6 : 0; sc.beginPath(); sc.arc(x, y, r, 0, 7); sc.fill(); }); }
    ctx.drawImage(starLayer, 0, 0);
    ctx.fillStyle = '#fff'; for (let i = 0; i < STARS.length; i += 6) { const [x, y, r, p] = STARS[i]; ctx.globalAlpha = .6 * Math.abs(Math.sin(t * .8 + p)); ctx.beginPath(); ctx.arc(x, y, r * 1.3, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (!shoot && Math.random() < .004) shoot = { x: Math.random() * W_ * .7, y: Math.random() * 150, l: 0 };
    if (shoot) { shoot.l += .02; const x = shoot.x + shoot.l * 500, y = shoot.y + shoot.l * 180, gr = ctx.createLinearGradient(x - 90, y - 32, x, y); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,.9)'); ctx.strokeStyle = gr; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 90, y - 32); ctx.lineTo(x, y); ctx.stroke(); if (shoot.l > 1) shoot = null; }
  };
  U.sky = (ctx, top = '#7cc8ff', bot = '#d9f1ff') => {
    if (!neon) return orig.sky(ctx, top, bot);
    const g = ctx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, shade(top, -0.25)); g.addColorStop(.55, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W_, H_);
    const sun = ctx.createRadialGradient(820, 70, 10, 820, 70, 420); sun.addColorStop(0, 'rgba(255,250,220,.75)'); sun.addColorStop(.25, 'rgba(255,230,180,.25)'); sun.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = sun; ctx.fillRect(0, 0, W_, H_);
    ctx.save(); ctx.globalAlpha = .07; ctx.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(820, 70); ctx.lineTo(820 - 900, 70 + i * 120 - 100); ctx.lineTo(820 - 900, 70 + i * 120 - 40); ctx.closePath(); ctx.fill(); } ctx.restore();
    const t = performance.now() / 1000; ctx.fillStyle = 'rgba(255,255,255,.55)';
    [[180, 90, 1], [520, 60, 1.4], [760, 140, .8]].forEach(([x, y, s], i) => { const cx = (x + t * 6 * s) % (W_ + 200) - 100; ctx.beginPath(); ctx.ellipse(cx, y, 70 * s, 18 * s, 0, 0, 7); ctx.ellipse(cx + 30 * s, y - 12 * s, 40 * s, 18 * s, 0, 0, 7); ctx.fill(); });
  };
  U.lab = ctx => {
    if (!neon) return orig.lab(ctx);
    const g = ctx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, '#eef2ff'); g.addColorStop(1, '#d9def5'); ctx.fillStyle = g; ctx.fillRect(0, 0, W_, H_);
    const spot = ctx.createRadialGradient(480, 120, 20, 480, 160, 560); spot.addColorStop(0, 'rgba(255,255,255,.9)'); spot.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = spot; ctx.fillRect(0, 0, W_, H_);
    ctx.strokeStyle = 'rgba(80,110,220,.10)'; ctx.lineWidth = 1; for (let x = 0; x < W_; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H_); ctx.stroke(); } for (let y = 0; y < H_; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W_, y); ctx.stroke(); }
    ctx.fillStyle = 'rgba(70,80,140,.08)'; ctx.fillRect(0, H_ - 40, W_, 40);
  };
  const traces = Array.from({ length: 26 }, () => { const y = 20 + Math.random() * 480, x = Math.random() * 900; return [[x, y], [x + 40 + Math.random() * 120, y], [x + 80 + Math.random() * 140, y + (Math.random() < .5 ? -1 : 1) * (20 + Math.random() * 40)]]; });
  U.board = ctx => {
    if (!neon) return orig.board(ctx);
    const g = ctx.createLinearGradient(0, 0, W_, H_); g.addColorStop(0, '#061a1a'); g.addColorStop(1, '#0b1238'); ctx.fillStyle = g; ctx.fillRect(0, 0, W_, H_);
    const t = performance.now() / 1000;
    traces.forEach((tr, i) => { ctx.strokeStyle = 'rgba(34,245,193,.16)'; ctx.lineWidth = 2; ctx.beginPath(); tr.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
      ctx.fillStyle = 'rgba(34,245,193,.35)'; ctx.beginPath(); ctx.arc(tr[2][0], tr[2][1], 3, 0, 7); ctx.fill();
      const f = (t * .25 + i * .13) % 1, a = tr[0], b = tr[1]; const px = a[0] + (b[0] - a[0]) * f; ctx.fillStyle = 'rgba(61,245,255,.18)'; ctx.beginPath(); ctx.arc(px, a[1], 6, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,250,255,.95)'; ctx.beginPath(); ctx.arc(px, a[1], 2, 0, 7); ctx.fill(); });
  };
  U.arrow = (ctx, x1, y1, x2, y2, color, w = 3, lbl) => {
    if (!neon) return orig.arrow(ctx, x1, y1, x2, y2, color, w, lbl);
    ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 12; orig.arrow(ctx, x1, y1, x2, y2, color, w + .5, null); ctx.restore();
    if (lbl) orig.arrow(ctx, x2, y2, x2, y2, color, 0, lbl), U.text(ctx, lbl, x2 + Math.cos(Math.atan2(y2 - y1, x2 - x1)) * 10 + (Math.abs(Math.cos(Math.atan2(y2 - y1, x2 - x1))) < .3 ? 8 : 0), y2 + Math.sin(Math.atan2(y2 - y1, x2 - x1)) * 14 + 4, { color, size: 13, align: Math.cos(Math.atan2(y2 - y1, x2 - x1)) < -.3 ? 'right' : 'left', bg: 'rgba(255,255,255,.75)' });
  };
  function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; r = Math.round(r * (1 + f)); g = Math.round(g * (1 + f)); b = Math.round(b * (1 + f)); return 'rgb(' + [r, g, b].map(v => Math.max(0, Math.min(255, v))).join(',') + ')'; }

  /* ---------- per-frame post effects ---------- */
  let vig = null, sheen = null;
  function post(ctx, dt) {
    if (!neon) { parts.length = 0; return; }
    drawParts(ctx, dt);
    if (!vig) { vig = ctx.createRadialGradient(480, 260, 220, 480, 260, 620); vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(5,8,30,.38)'); }
    ctx.fillStyle = vig; ctx.fillRect(0, 0, W_, H_);
    if (!sheen) { sheen = ctx.createLinearGradient(0, 0, 0, 90); sheen.addColorStop(0, 'rgba(255,255,255,.07)'); sheen.addColorStop(1, 'rgba(255,255,255,0)'); } ctx.fillStyle = sheen; ctx.fillRect(0, 0, W_, 90);
  }
  function onToast(good) {
    if (!neon) return;
    if (good) emit(480, 220, { n: 40, colors: ['#22f5c1', '#3df5ff', '#ffffff'], speed: 260, life: .9, size: 3 });
    else if (good !== null) { emit(480, 220, { n: 26, colors: ['#ff4f6d', '#ff9a3d'], speed: 300, life: .7, shape: 'rect', size: 3 }); const st = document.querySelector('.stage'); if (st) { st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); } }
  }
  const onWin = () => { if (neon) confetti(); };

  /* ---------- page background starfield ---------- */
  let bg = null, bgRAF = 0;
  function startBg() {
    if (bg) return; bg = document.createElement('div'); bg.id = 'bgfx'; document.body.prepend(bg);
    const draw = () => { const w = Math.min(1600, innerWidth), h = Math.min(1100, innerHeight), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
      for (let i = 0, n = Math.round(w * h / 7000); i < n; i++) { const z = Math.random() * .8 + .2; x.globalAlpha = .25 + .6 * z * Math.random(); x.fillStyle = z > .85 ? '#bfefff' : '#fff'; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, z * 1.4, 0, 7); x.fill(); }
      bg.style.backgroundImage = 'url(' + c.toDataURL() + ')'; bg.style.backgroundSize = w + 'px ' + h + 'px'; bg.style.setProperty('--bgh', h + 'px'); };
    draw(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 300); });
  }
  function stopBg() { if (!bg) return; cancelAnimationFrame(bgRAF); bg.remove(); bg = null; }

  /* ---------- logo + hero chips + card spotlight ---------- */
  const ATOM = '<svg class="logo-atom" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#3df5ff"/><stop offset="1" stop-color="#ff4fd8"/></linearGradient></defs><g fill="none" stroke="url(#lg)" stroke-width="4"><ellipse cx="50" cy="50" rx="44" ry="16"><animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="9s" repeatCount="indefinite"/></ellipse><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"><animateTransform attributeName="transform" type="rotate" from="60 50 50" to="420 50 50" dur="12s" repeatCount="indefinite"/></ellipse><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(120 50 50)"><animateTransform attributeName="transform" type="rotate" from="120 50 50" to="480 50 50" dur="15s" repeatCount="indefinite"/></ellipse></g><circle cx="50" cy="50" r="9" fill="#fff"/></svg>';
  function decorate() {
    const h = document.getElementById('hTitle'); if (!h) return;
    const txt = h.innerHTML.replace(/^<svg[\s\S]*?<\/svg>\s*/, '').replace(/^⚛️\s*/, '');
    h.innerHTML = (neon ? ATOM : '⚛️ ') + txt;
    let chips = document.getElementById('heroStats');
    if (neon && !chips) { chips = document.createElement('div'); chips.id = 'heroStats'; chips.className = 'hero-stats'; document.getElementById('hSub').after(chips); }
    if (chips) { chips.style.display = neon ? 'flex' : 'none'; chips.innerHTML = '<span>⚛️ '+GAMES.length+'</span><span>🌐 8</span><span>🏆 ★ ★ ★</span><span>🎵 ♪</span>'; }
  }
  document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.gcard'); if (!c || !neon) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });

  /* ---------- switching ---------- */
  function apply() {
    const link = document.getElementById('themeNeon'); if (link) link.disabled = !neon;
    document.documentElement.classList.toggle('neon', neon);
    neon ? startBg() : stopBg();
    const b = document.getElementById('themeBtn'); if (b) b.textContent = label();
    const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = neon ? '#060a1c' : '#fdf6e9';
    vig = null; decorate();
  }
  function toggle() { neon = !neon; try { localStorage.setItem('pa_theme', neon ? 'neon' : 'basic'); } catch(e){} apply(); }
  function boot() { const b = document.getElementById('themeBtn'); if (b) b.onclick = toggle; apply(); }
  return { boot, apply, toggle, emit, confetti, post, onToast, onWin, decorate, get neon() { return neon; } };
})();
