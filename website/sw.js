// Offline cache for STEM Arcade. Bump VERSION on every deploy.
const VERSION='pa-v11';
const CORE=[ "./", "./app-env.js", "./audio.js", "./classroom-config.js", "./classroom-core.js", "./classroom-db.js", "./classroom-student.js", "./classroom-teacher.js", "./games-electric.js", "./games-em2.js", "./games-fluids.js", "./games-heat2.js", "./games-mech2.js", "./games-mechanics.js", "./games-modern.js", "./games-optics2.js", "./games-osc.js", "./games-waves.js", "./i18n-cats.js", "./i18n-score.js", "./i18n-timer.js", "./icon-192.png", "./icon-512.png", "./icon.svg", "./index.html", "./lang-es.js", "./lang-gu.js", "./lang-hi.js", "./lang-kn.js", "./lang-ml.js", "./lang-ta.js", "./lang-te.js", "./manifest.webmanifest", "./my-videos.js", "./player.html", "./privacy.html", "./question-bank.js", "./school-vault.js", "./score.js", "./study-elec.js", "./study-heat.js", "./study-mech.js", "./study-wave.js", "./study.js", "./support.html", "./theme-neon.css", "./theme.js", "./timer.js", "./tutorials.js" ];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET' || r.destination==='audio' || r.headers.has('range') || /\/music\//.test(r.url)) return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // stale-while-revalidate for our own files
    e.respondWith(caches.open(VERSION).then(c=>c.match(r).then(hit=>{
      const net=fetch(r).then(res=>{ if(res.ok) c.put(r,res.clone()); return res; }).catch(()=>hit);
      return hit||net;
    })));
  } else if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.open(VERSION+'-fonts').then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{ c.put(r,res.clone()); return res; }))));
  }
});
