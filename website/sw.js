// Offline cache for STEM Arcade. VERSION is set by the release script on every deploy.
// How updates reach students: the browser re-checks this file on every visit (it is never cached). When VERSION changes,
// the new version downloads in the background (only changed files cost data), takes over, and the page reloads itself
// (app-boot.js) at a moment that does not interrupt a game. Every file a page uses comes from one version, never a mix.
const VERSION='pa-2.0.4';
const CORE=["./", "./drill.html", "./teach.html", "./teach.js", "./teach-i18n.js", "./teach/index.js", "./teach/grades.js", "./game-teach.js", "./game-fold.js", "./home-hero.js", "./teach/curric-earth.js", "./teach/ap-order.js", "./law-index.js", "./classroom-config.js", "./polish.css", "./icon-192.png", "./icon-512.png", "./icon.svg", "./index.html", "./manifest.webmanifest", "./my-videos.js", "./player.html", "./player-lang.js", "./player-main.js", "./privacy.html", "./support.html", "./theme-neon.css", "./tutorials.js", "./tutorials-more.js", "./tutorials-ms.js", "./tutorials-hs.js", "./bundle-index-1-82c099b2a8.js", "./bundle-index-2-4e7377a6bd.js", "./bundle-index-3-f1aed2ce6b.js", "./bundle-index-4-10b42839f1.js", "./bundle-index-5-7ea545ab2f.js", "./bundle-index-6-42aab48968.js", "./bundle-index-7-9b309ba932.js", "./bundle-drill-1-e206875fd0.js", "./bundle-drill-2-e5053bd499.js", "./bundle-drill-3-cf13c63a20.js"];
// per-language translation files: not downloaded up front, cached the first time a student uses that language;
// Teacher Board topic files, word lists and chapter data (teach/t-<id>.js, teach/kw-*.js, teach/chapters*.js …): cached the first time a teacher opens them
const LAZY=/\/[\w-]+-(es|hi|te|ta|kn|gu|ml)2?\.js$|\/teach\/[\w-]+\.js$/;
const FONTS='pa-fonts';
self.addEventListener('install',e=>{ e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  // 'no-cache' = ask the server about every file: unchanged files answer "not modified" from the browser's copy, changed ones download
  await c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})));
  // keep the student's language working offline: fetch the new copies of the language files the old version had cached
  try{ for(const k of await caches.keys()){ if(k===VERSION||k===FONTS) continue; const urls=(await (await caches.open(k)).keys()).map(r=>r.url).filter(u=>LAZY.test(new URL(u).pathname));
    await Promise.all(urls.map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{}))); } }catch(err){}
  await self.skipWaiting(); })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k!==VERSION&&k!==FONTS);
  await Promise.all(old.map(k=>caches.delete(k))); await self.clients.claim();
  // tabs opened by v67 or older have no "reload on update" code: refresh the ones in the background now (safe, nobody is looking);
  // a tab in use gets the new version the next time it is opened
  if(old.some(k=>{ const m=/^pa-v(\d+)$/.exec(k); return m&&+m[1]<=67; })) for(const w of await self.clients.matchAll({type:'window'})) if(w.visibilityState==='hidden') try{ w.navigate(w.url); }catch(err){}
})()); });
// which cached copy answers a page address (the host uses clean URLs: /drill.html is served as /drill, /school is the home page)
const pageKeys=p=>{ const b=p.replace(/\.html$/,''); return (b==='/'||b==='/index'||b==='/school')?['./','./index.html']:['.'+b,'.'+b+'.html']; };
const firstHit=async(c,keys)=>{ for(const k of keys){ const h=await c.match(k,{ignoreSearch:true}); if(h) return h; } return null; };
// a copy saved after a redirect cannot answer a page visit as it is: give it a fresh response with the same content
const clean=res=>res&&res.redirected?res.blob().then(b=>new Response(b,{status:res.status,statusText:res.statusText,headers:res.headers})):res;
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET' || r.destination==='audio' || r.headers.has('range') || /\/(music|audio)\//.test(r.url)) return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // same version for everything: the page and its scripts come from this version's cache; network only for files it does not have
    e.respondWith(caches.open(VERSION).then(async c=>{
      const hit=r.mode==='navigate' ? await firstHit(c,pageKeys(u.pathname)) : await c.match(r,{ignoreSearch:true});
      if(hit) return clean(hit);
      try{ const res=await fetch(r); if(res.ok&&res.type==='basic'&&r.mode!=='navigate') c.put(r,res.clone()); return res; }
      catch(err){ return (r.mode==='navigate' && await clean(await firstHit(c,['./','./index.html']))) || Response.error(); }
    }));
  } else if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{ if(res.ok||res.type==='opaque') c.put(r,res.clone()); return res; }))));
  }
});
