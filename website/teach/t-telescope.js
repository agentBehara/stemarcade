// Optical Instruments (telescope, microscope, magnifier) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='telescope', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const DN=25;   // least distance of distinct vision (cm)
const kind=p=>p.inst==='🔬'?'m':p.inst==='🔍'?'g':'t';   // any unknown choice is read as a telescope
const N='(\\d+(?:\\.\\d+)?)';
const CM=new RegExp(N+'\\s*(cm(?![a-z])|centim\\S*|centím\\S*|सेंटीमीटर|सेमी|సెంటీమీటర్|సెం\\.మీ|சென்டிமீட்டர்|செ\\.மீ|ಸೆಂಟಿಮೀಟರ್|ಸೆಂ\\.ಮೀ|mm(?![a-z])|millim\\S*|milím\\S*|मिलीमीटर|मिमी|మిల్లీమీటర్|మి\\.మీ|மில்லிமீட்டர்|மி\\.மீ|ಮಿಲಿಮೀಟರ್|ಮಿ\\.ಮೀ)','g');
function lensAt(c,x,y,h,col){ c.save(); c.fillStyle='rgba(144,202,249,0.45)'; c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); c.ellipse(x,y,9,h,0,0,7); c.fill(); c.stroke(); c.restore(); }
function seg(c,pts,col,w,t,dash){ c.save(); c.strokeStyle=col; c.lineWidth=w||2.5; if(dash) c.setLineDash([7,6]); else if(t!=null){ c.setLineDash([16,8]); c.lineDashOffset=-t*40; }
  c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++) c.lineTo(pts[i][0],pts[i][1]); c.stroke(); c.restore(); }
function decor(c,W,H,ex,t){
  c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle';
  if(ex.id==='tele'){ sky(c,W,H,'#060a1e','#101a3a'); c.fillStyle='#fff'; for(let i=0;i<40;i++){ c.globalAlpha=0.4+0.6*Math.abs(Math.sin(i*1.7+t)); c.fillRect((i*197)%W,(i*83)%200+10,2,2); } c.globalAlpha=1; c.fillText('🔭',915,500); }
  else if(ex.id==='micro'){ sky(c,W,H,'#e8eef4','#cfd8dc'); c.fillStyle='#8d6e63'; c.fillRect(0,470,W,70); c.fillText('🔬',915,500); }
  else if(ex.id==='reader'){ sky(c,W,H,'#3e2f22','#5a4532'); c.fillStyle='#795548'; c.fillRect(0,470,W,70); c.fillText('📖',915,500); }
  else { sky(c,W,H); c.fillStyle='#43a047'; c.fillRect(0,470,W,70); c.fillStyle='#fff'; c.fillRect(0,478,W,3); c.fillText('🏏',915,500); } }
TB.topic({
id:ID, subj:'phy', ord:10.2, short:"M = fₒ ÷ fₑ",
hint:[],
route:[{re:"telescop|binocular|magnifying power|angular magnification|optical instrument|tube length|compound microscope|telescopio|prism[aá]ticos|binocular|poder de aumento|(eyepiece|objective)[^.]*focal|focal[^.]*(eyepiece|objective)|(ocular|objetivo)[^.]*focal|focal[^.]*(ocular|objetivo)", kw:'tb', s:14}],
formula:'🔭 M = fₒ ÷ fₑ · 🔬 M = (L ÷ fₒ)(D ÷ fₑ) · 🔍 M = 1 + D ÷ f',
params:{ inst:{l:'p.inst',choice:['🔭','🔬','🔍']}, fo:{l:'p.fo',u:'cm',min:0.2,max:200,step:0.1}, fe:{l:'p.fe',u:'cm',min:0.5,max:25,step:0.1}, L:{l:'p.L',u:'cm',min:5,max:30,step:0.5} },
examples:[
  {id:'micro',set:{inst:'🔬',fo:0.5,fe:2.5,L:16}},
  {id:'tele',set:{inst:'🔭',fo:100,fe:2,L:16}},
  {id:'reader',set:{inst:'🔍',fo:10,fe:5,L:16}},
  {id:'binocular',set:{inst:'🔭',fo:15,fe:1.5,L:16}}
],
calc(p){ const k=kind(p), Mo=p.L/p.fo, Me=DN/p.fe, M=k==='t'?p.fo/p.fe:k==='m'?Mo*Me:1+DN/p.fe; return {k,M,Mo,Me,len:p.fo+p.fe}; },
vals(p,r,ex){ const v=[[tx('v.inst'),tx('i.'+r.k)]];
  if(r.k==='g') v.push([tx('v.f'),fmt(p.fe)+' cm'],['D',DN+' cm']);
  else v.push([tx('v.fo'),fmt(p.fo)+' cm'],[tx('v.fe'),fmt(p.fe)+' cm']);
  if(r.k==='m') v.push([tx('v.L'),fmt(p.L)+' cm'],[tx('v.Mo'),fmt(r.Mo)+'×'],[tx('v.Me'),fmt(r.Me)+'×']);
  if(r.k==='t') v.push([tx('v.len'),fmt(r.len)+' cm']);
  v.push([tx('v.M'),fmt(r.M)+'×']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const fo=fmt(p.fo), fe=fmt(p.fe), L=fmt(p.L), M=fmt(r.M), pr=s=>+String(s).replace(/,/g,''), eq=(x,s)=>Math.abs(x-pr(s))<=Math.abs(pr(s))*1e-9+1e-9?'=':'≈', out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the instrument are filled in with {placeholders}.
  out.push(S('ex_'+(['micro','tele','reader','binocular'].includes(ex.id)?ex.id:'tele'))+' '+S('inst',{i:tx('i.'+r.k)}));
  out.push(S('focal'));
  if(r.k==='t'){
    out.push(S(ex.id==='binocular'?'tBino':'tTele',{fo,fe,eq:eq(p.fo/p.fe,M),M}));
    out.push(S('tube',{fo,fe,len:fmt(r.len)})+' '+(r.M<1?S('tBack'):S(ex.id==='binocular'?'tFold':'tMoon',{M})));
    out.push(S('sun'));
  } else if(r.k==='m'){
    out.push(S('mObj',{fo,L,eq:eq(p.L/p.fo,fmt(r.Mo)),mo:fmt(r.Mo)}));
    out.push(S('mEye',{fe,eq:eq(25/p.fe,fmt(r.Me)),me:fmt(r.Me),mo:fmt(r.Mo),eq2:eq(pr(fmt(r.Mo))*pr(fmt(r.Me)),M),M}));
    if(ex.id==='micro') out.push(S('mLab'));
  } else {
    out.push(S('gMag',{fe,eq:eq(1+25/p.fe,M),M}));
    out.push(S('gShort'));
  }
  out.push(S(r.k==='t'?'tryT':r.k==='m'?'tryM':'tryG'));
  return out; },
talk(p,r,ex){ const v={fo:fmt(p.fo),fe:fmt(p.fe),L:fmt(p.L),M:fmt(r.M),Mo:fmt(r.Mo),Me:fmt(r.Me),len:fmt(r.len)};
  return [tx('t1'+r.k,v), tx('t2'+r.k), tx('t3'+r.k), tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, tt=done?null:t, cy=290, ink=THEME.ink, rc=ex.id==='micro'?'#e65100':ex.id==='binocular'?THEME.gold:'#ffd54f', k=r.k;
  decor(c,W,H,ex,done?0:t);
  const dark=ex.id==='tele'||ex.id==='reader', axc=dark?'rgba(255,255,255,0.35)':ex.id==='micro'?'rgba(0,0,0,0.35)':THEME.muted;
  seg(c,[[30,cy],[930,cy]],axc,1.5,null,true);
  const lo=dark?'#bbdefb':ex.id==='micro'?'#1565c0':THEME.vel;
  if(k==='t'){
    let foP=p.fo*600/(p.fo+p.fe), feP=p.fe*600/(p.fo+p.fe); if(feP<26){ feP=26; foP=Math.min(foP,574); } if(foP<26){ foP=26; feP=Math.min(feP,574); }
    const xo=170, xi=xo+foP, xe=xi+feP, a=clamp(Math.atan(Math.tan(32*Math.PI/180)/Math.max(r.M,0.05)),0.006,0.2), sa=Math.tan(a), yi=cy+foP*sa;
    const m2=(cy-yi)/feP;
    [-40,0,40].forEach(h=>{ const y0=cy+h, ye=yi+(yi-y0)/foP*feP, xEnd=Math.min(940,xe+220);
      seg(c,[[40,y0-(xo-40)*sa],[xo,y0],[xi,yi],[xe,ye],[xEnd,ye+m2*(xEnd-xe)]],rc,2.5,tt); });
    lensAt(c,xo,cy,70,lo); lensAt(c,xe,cy,36,lo);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(xi,yi,5,0,7); c.fill();
    label(c,tx('c.obj')+' fₒ = '+fmt(p.fo)+' cm',xo,cy+110,ink,15); label(c,tx('c.eye')+' fₑ = '+fmt(p.fe)+' cm',xe,cy+145,ink,15);
    label(c,'α',xo-60,cy-58,THEME.vel,16); label(c,'β ≈ '+fmt(r.M)+' × α',Math.min(xe+120,880),cy-90,THEME.gold,16);
    seg(c,[[xo,cy+178],[xe,cy+178]],THEME.muted,2); label(c,'fₒ + fₑ = '+fmt(r.len)+' cm',(xo+xe)/2,cy+200,THEME.muted,14);
  } else if(k==='m'){
    const u=p.fo*(p.fo+p.L)/p.L, v=p.fo+p.L, sc=600/(u+v+p.fe);
    let uP=Math.max(u*sc,24), vP=Math.max(v*sc,80), feP=Math.max(p.fe*sc,26); const tot=uP+vP+feP; if(tot>640){ const s=640/tot; uP*=s; vP*=s; feP*=s; }
    const xob=150, xo=xob+uP, xi=xo+vP, xe=xi+feP, fP=uP*vP/(uP+vP), ho=clamp(Math.min(140,feP*1.2)*uP/vP,3,40), hi=ho*vP/uP;
    arrow(c,xob,cy,xob,cy-ho,THEME.good,null,4);
    seg(c,[[xob,cy-ho],[xo,cy-ho],[xi,cy+hi]],rc,2.5,tt); seg(c,[[xob,cy-ho],[xi,cy+hi]],rc,2.5,tt);
    const m2=-hi/feP; [-30,0,30].forEach(h=>{ const ye=cy+h, xEnd=Math.min(940,xe+180); seg(c,[[xi,cy+hi],[xe,ye],[xEnd,ye+m2*(xEnd-xe)]],rc,2.5,tt); });
    arrow(c,xi,cy,xi,cy+Math.min(hi,200),THEME.force,null,4);
    lensAt(c,xo,cy,38,lo); lensAt(c,xe,cy,40,lo);
    c.fillStyle=THEME.muted; c.beginPath(); c.arc(xo+fP,cy,4,0,7); c.fill();
    label(c,tx('c.obj')+' fₒ = '+fmt(p.fo)+' cm',xo,cy-130,ink,15); label(c,tx('c.eye')+' fₑ = '+fmt(p.fe)+' cm',xe,cy-165,ink,15);
    label(c,tx('c.img')+' ×'+fmt(r.Mo),xi,Math.min(cy+Math.min(hi,200)+24,500),THEME.force,15);
    label(c,'L = '+fmt(p.L)+' cm',(xo+xi)/2,515,THEME.muted,14);
  } else {
    const DP=380, fP=clamp(p.fe*DP/DN,14,380), uP=DP*fP/(DP+fP), Mp=DP/uP, xl=620, ho=clamp(200/Mp,4,34), hi=ho*Mp;
    arrow(c,xl-uP,cy,xl-uP,cy-ho,THEME.good,null,4);
    seg(c,[[xl-DP,cy-hi],[xl,cy-ho]],rc,2,null,true); seg(c,[[xl-DP,cy-hi],[xl-uP,cy-ho]],rc,2,null,true);
    seg(c,[[xl-uP,cy-ho],[xl,cy-ho],[Math.min(940,xl+fP*3),cy-ho+ho*3]],rc,2.5,tt);
    seg(c,[[xl-uP,cy-ho],[xl,cy],[Math.min(940,xl+300),cy+ho/uP*300]],rc,2.5,tt);
    arrow(c,xl-DP,cy,xl-DP,cy-hi,THEME.force,null,4); label(c,tx('c.vimg')+' ×'+fmt(r.M),xl-DP,Math.max(cy-hi-24,40),THEME.force,15);
    lensAt(c,xl,cy,70,lo); c.fillStyle=THEME.muted; c.beginPath(); c.arc(xl+fP,cy,4,0,7); c.fill(); c.beginPath(); c.arc(xl-fP,cy,4,0,7); c.fill();
    label(c,'f = '+fmt(p.fe)+' cm',xl,cy+100,ink,15);
    seg(c,[[xl-DP,cy+140],[xl,cy+140]],THEME.muted,2); label(c,'D = 25 cm',xl-DP/2,cy+160,THEME.muted,14);
    c.save(); c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('👁️',xl+70,cy); c.restore();
  }
  const lines=k==='t'?['fₒ = '+fmt(p.fo)+' cm','fₑ = '+fmt(p.fe)+' cm','M = fₒ ÷ fₑ = '+fmt(r.M)+'×']
    :k==='m'?['Mₒ = L ÷ fₒ = '+fmt(r.Mo)+'×','Mₑ = D ÷ fₑ = '+fmt(r.Me)+'×','M = Mₒ × Mₑ = '+fmt(r.M)+'×']:['f = '+fmt(p.fe)+' cm','M = 1 + D ÷ f = '+fmt(r.M)+'×'];
  readout(c,lines,14,10);
},
problems(p,r,ex){
  const k=r.k, cur={from:true,q:tx('q1'+k,{fo:fmt(p.fo),fe:fmt(p.fe),L:fmt(p.L)}),
    steps:k==='t'?['M = fₒ ÷ fₑ',`M = ${fmt(p.fo)} ÷ ${fmt(p.fe)}`]:k==='m'?['M = (L ÷ fₒ) × (D ÷ fₑ)',`M = (${fmt(p.L)} ÷ ${fmt(p.fo)}) × (25 ÷ ${fmt(p.fe)}) = ${fmt(r.Mo)} × ${fmt(r.Me)}`]:['M = 1 + D ÷ f',`M = 1 + 25 ÷ ${fmt(p.fe)}`],
    ans:`M = ${fmt(r.M)}×`};
  const fo2=pick([60,80,100,120,150]), fe2=pick([2,2.5,4,5]);
  const q2={q:tx('q2',{fo:fo2,fe:fe2}),steps:[`M = fₒ ÷ fₑ = ${fo2} ÷ ${fe2}`,`L = fₒ + fₑ = ${fo2} + ${fe2}`],ans:`M = ${fmt(fo2/fe2)}×, L = ${fmt(fo2+fe2)} cm`};
  const fo3=pick([0.5,1,2]), fe3=pick([2.5,5]), L3=pick([15,16,20]);
  const q3={q:tx('q3',{fo:fo3,fe:fe3,L:L3}),steps:[`Mₒ = L ÷ fₒ = ${L3} ÷ ${fo3} = ${fmt(L3/fo3)}`,`Mₑ = D ÷ fₑ = 25 ÷ ${fe3} = ${fmt(25/fe3)}`,'M = Mₒ × Mₑ'],ans:`M = ${fmt(L3/fo3*25/fe3)}×`};
  const f4=pick([2.5,5,10,12.5,25]);
  const q4={q:tx('q4',{f:f4}),steps:['M = 1 + D ÷ f',`M = 1 + 25 ÷ ${f4}`],ans:`M = ${fmt(1+25/f4)}×`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{}; let m, k=null;
  if(x.has(q,K.it||[])) k='t'; else if(x.has(q,K.im||[])) k='m'; else if(x.has(q,K.ig||[])) k='g';
  if(k) setP('inst',k==='t'?'🔭':k==='m'?'🔬':'🔍',tx('i.'+k));
  const kk=k||kind(x.p), items=[];
  CM.lastIndex=0; while((m=CM.exec(q))){ const v=+m[1]*(/^(cm|cent|सें|से|సెం|செ|ಸೆಂ)/.test(m[2])?1:0.1); items.push({v,at:m.index}); const n=nums.find(n=>n.kind!=='used'&&n.v===+m[1]); if(n) n.kind='used'; }
  x.byKind('length').forEach(n=>{ items.push({v:n.v*n.f*100,at:n.at+1}); n.kind='used'; });
  if(!items.length) return; items.sort((a,b)=>a.at-b.at);
  const pos=list=>{ const a=[]; (list||[]).forEach(w=>{ let i=q.indexOf(w); while(i>=0){ a.push(i); i=q.indexOf(w,i+1); } }); return a; };
  const near=(it,ps)=>ps.length?Math.min(...ps.map(a=>a<=it.at?it.at-a:(a-it.at)*4)):1e9;   // a word just before the number counts most
  const P={fo:pos(K.wo),fe:pos(K.we),L:pos(K.wl)}, got={};
  if(kk==='g'){ setP('fe',items[0].v,'f = '+fmt(items[0].v)+' cm'); return; }
  items.forEach(it=>{ let best=null, bd=40; ['fo','fe','L'].forEach(key=>{ const d=near(it,P[key]); if(d<bd&&!got[key]){ bd=d; best=key; } }); if(best){ got[best]=it; it.used=true; } });
  const rest=items.filter(it=>!it.used).sort((a,b)=>b.v-a.v);
  ['fo','fe'].forEach(key=>{ if(!got[key]&&rest.length) got[key]=kk==='m'&&key==='fo'?rest.pop():rest.shift(); });
  if(kk==='m'&&!got.L&&rest.length) got.L=rest.shift();
  ['fo','fe','L'].forEach(key=>{ if(got[key]) setP(key,got[key].v); });
},
tests:[
  ["en","compound microscope in the school lab: objective focal length 0.5 cm, eyepiece focal length 2.5 cm, tube length 16 cm","micro",{"inst":"🔬","fo":0.5,"fe":2.5,"L":16}],
  ["en","astronomical telescope with objective of focal length 100 cm and eyepiece 2 cm: magnifying power?","tele",{"inst":"🔭","fo":100,"fe":2}],
  ["en","reading magnifier for grandma's newspaper, focal length 5 cm: magnifying power?","reader",{"inst":"🔍","fe":5}],
  ["en","binoculars at a cricket match: objective 15 cm, eyepiece 1.5 cm","binocular",{"inst":"🔭","fo":15,"fe":1.5}],
  ["es","telescopio astronómico: objetivo de 100 cm de focal y ocular de 2 cm","tele",{"inst":"🔭","fo":100,"fe":2}],
  ["es","prismáticos en un partido: objetivo 15 cm, ocular 1.5 cm","binocular",{"inst":"🔭","fo":15,"fe":1.5}],
  ["hi","संयुक्त सूक्ष्मदर्शी: अभिदृश्यक की फोकस दूरी 0.5 cm, नेत्रिका 2.5 cm, नली की लंबाई 16 cm","micro",{"inst":"🔬","fo":0.5,"fe":2.5,"L":16}],
  ["hi","दूरदर्शक: अभिदृश्यक 100 cm, नेत्रिका 2 cm, आवर्धन क्षमता","tele",{"inst":"🔭","fo":100,"fe":2}],
  ["te","సంయుక్త సూక్ష్మదర్శిని: వస్తు కటకం 0.5 cm, నేత్ర కటకం 2.5 cm, గొట్టం పొడవు 16 cm","micro",{"inst":"🔬","fo":0.5,"fe":2.5,"L":16}],
  ["te","చదవడానికి భూతద్దం, నాభ్యంతరం 5 cm, ఆవర్ధన సామర్థ్యం","reader",{"inst":"🔍","fe":5}],
  ["ta","வானியல் தொலைநோக்கி: பொருளருகு வில்லை 100 cm, கண்ணருகு வில்லை 2 cm","tele",{"inst":"🔭","fo":100,"fe":2}],
  ["ta","கிரிக்கெட் போட்டியில் இருவிழி நோக்கி: பொருளருகு வில்லை 15 cm, கண்ணருகு வில்லை 1.5 cm","binocular",{"inst":"🔭","fo":15,"fe":1.5}],
  ["kn","ಓದುವ ಭೂತಗನ್ನಡಿ, ನಾಭಿದೂರ 5 cm, ವರ್ಧನ ಸಾಮರ್ಥ್ಯ","reader",{"inst":"🔍","fe":5}],
  ["kn","ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ: ವಸ್ತು ಮಸೂರ 0.5 cm, ನೇತ್ರ ಮಸೂರ 2.5 cm, ಕೊಳವೆಯ ಉದ್ದ 16 cm","micro",{"inst":"🔬","fo":0.5,"fe":2.5,"L":16}]
],
i18n:{
 en:{
   "sw.ex_micro":"A school microscope shows tiny cells on a glass slide.","sw.ex_tele":"An astronomer looks at the Moon through a telescope.","sw.ex_reader":"A grandparent reads small print with a magnifying glass.","sw.ex_binocular":"A fan watches a cricket match through binoculars.","sw.inst":"A <b>{i}</b> makes things look bigger by making them fill more of what your eye sees.","sw.focal":"Each lens has a <b>focal length</b>: the distance at which it brings light to a point. A short focal length means a strong, very curved lens.","sw.tTele":"A telescope has a big front lens ({fo} cm focal length) and a small eyepiece ({fe} cm). It magnifies front ÷ eyepiece = {fo} ÷ {fe} {eq} <b>{M} times</b>.","sw.tBino":"Each side of the binoculars is a small telescope: a big front lens ({fo} cm focal length) and a small eyepiece ({fe} cm). It magnifies front ÷ eyepiece = {fo} ÷ {fe} {eq} <b>{M} times</b>.","sw.tube":"The tube must be about {fo} + {fe} = <b>{len} cm</b> long.","sw.tBack":"With a front lens shorter than the eyepiece, things look <b>smaller</b>: a backwards telescope.","sw.tFold":"Binoculars fold this path with prisms, so they stay short. The players look {M} times bigger.","sw.tMoon":"It cannot make a star bigger, but the Moon looks {M} times wider.","sw.sun":"<b>Never</b> point a telescope or binoculars at the Sun: the focused sunlight can blind you in a moment.","sw.mObj":"The lens near the slide ({fo} cm) magnifies first: tube length ÷ focal length = {L} ÷ {fo} {eq} {mo} times.","sw.mEye":"The eyepiece ({fe} cm) magnifies again: 25 ÷ {fe} {eq} {me} times (25 cm is the normal reading distance). Together: {mo} × {me} {eq2} <b>{M} times</b>.","sw.mLab":"In the lab, start with the weakest lens and focus by moving the lens away from the slide, so it never hits the glass.","sw.gMag":"A magnifier is one lens held close to the eye. It magnifies 1 + 25 ÷ {fe} {eq} <b>{M} times</b> (25 cm is the normal reading distance).","sw.gShort":"A shorter focal length makes it stronger, but then it must be held very close to the page.","sw.tryT":"Try it: make the eyepiece focal length smaller and watch the magnification grow.","sw.tryM":"Try it: make the objective focal length smaller and watch the magnification jump.","sw.tryG":"Try it: make the focal length smaller and watch the magnification grow.",
  "name":"Optical Instruments (telescope, microscope, magnifier)",
  "fsub":"telescope M = fₒ ÷ fₑ (tube ≈ fₒ + fₑ) · compound microscope M = (L ÷ fₒ)(D ÷ fₑ) · magnifier M = 1 + D ÷ f, with D = 25 cm",
  "idea":"Optical instruments make things look bigger by making them fill a bigger angle at the eye. A telescope pairs a long-focus objective with a short eyepiece; a microscope uses two short lenses; a magnifier is one convex lens held close to the eye.",
  "p.inst":"instrument (🔭 telescope · 🔬 microscope · 🔍 magnifier)","p.fo":"objective focal length fₒ","p.fe":"eyepiece (or magnifier) focal length fₑ","p.L":"tube length L (microscope)",
  "ex.micro":"🔬 School compound microscope","ex.tele":"🔭 Astronomer's telescope","ex.reader":"🔍 Reading magnifier at home","ex.binocular":"🏏 Binoculars at a cricket match",
  "v.inst":"instrument","v.f":"lens focal length","v.fo":"objective focal length","v.fe":"eyepiece focal length","v.L":"tube length","v.Mo":"objective magnifies","v.Me":"eyepiece magnifies","v.len":"tube length ≈ fₒ + fₑ","v.M":"magnifying power M",
  "i.t":"telescope","i.m":"compound microscope","i.g":"magnifier",
  "t1t":"Objective {fo} cm, eyepiece {fe} cm: M = fₒ ÷ fₑ = {M}×. The tube is about fₒ + fₑ = {len} cm long.",
  "t1m":"The objective ({fo} cm) makes a real, enlarged image ({Mo}×); the eyepiece ({fe} cm) magnifies that image again ({Me}×). Together: {M}×.",
  "t1g":"A {fe} cm lens held near the eye, with the image at 25 cm: M = 1 + D ÷ f = {M}×.",
  "t2t":"A telescope cannot make a star bigger: it widens the angle that far things fill at your eye. A long objective and a short eyepiece give a big M.",
  "t2m":"Both microscope lenses have short focal lengths: a shorter objective or a longer tube makes the first image bigger.",
  "t2g":"The shorter the focal length, the stronger the magnifier, but a very strong lens must be held very close to the object.",
  "t3t":"Ask: why do big telescopes have very wide objective lenses or mirrors? (They collect more light, so faint stars show and fine detail is sharper.)",
  "t3m":"Ask: why does the image in a school microscope look upside down? (The objective makes a real, inverted image; the eyepiece only enlarges it.)",
  "t3g":"Ask: where must the object be for a magnifier to work? (Inside its focal length: then the image is virtual, upright and bigger.)",
  "t4.micro":"In the lab, start with the lowest-power objective and focus by moving the tube away from the slide, so the lens never hits the glass.",
  "t4.tele":"Safety: never point a telescope or binoculars at the Sun. The focused sunlight can blind in a moment.",
  "t4.reader":"Reading magnifiers of 2× to 6× help older readers with small print; a 6× lens has f ≈ 5 cm.",
  "t4.binocular":"8×42 or 10×50 binoculars: the first number is M, the second the objective width in mm. Prisms fold the light path so they are short and show the image upright.",
  "q1t":"On the board: a telescope with fₒ = {fo} cm and fₑ = {fe} cm. What is its magnifying power?",
  "q1m":"On the board: a microscope with fₒ = {fo} cm, fₑ = {fe} cm and tube length {L} cm. What is its magnifying power (D = 25 cm)?",
  "q1g":"On the board: a magnifier of focal length {fe} cm, image at 25 cm. What is its magnifying power?",
  "q2":"A telescope has an objective of focal length {fo} cm and an eyepiece of {fe} cm. Find its magnifying power and its length in normal use.",
  "q3":"A compound microscope has fₒ = {fo} cm, fₑ = {fe} cm and tube length {L} cm. Find its magnifying power (D = 25 cm).",
  "q4":"A magnifying glass has focal length {f} cm. What is its magnifying power when the image is at 25 cm?",
  "c.obj":"objective","c.eye":"eyepiece","c.img":"image","c.vimg":"image seen"
 },
 es:{
   "sw.ex_micro":"Un microscopio escolar muestra células diminutas en un portaobjetos de vidrio.","sw.ex_tele":"Una astrónoma mira la Luna con un telescopio.","sw.ex_reader":"Un abuelo lee letra pequeña con una lupa.","sw.ex_binocular":"Una aficionada ve un partido de críquet con prismáticos.","sw.inst":"Un instrumento como este (<b>{i}</b>) hace que las cosas parezcan más grandes porque ocupan más de lo que ve tu ojo.","sw.focal":"Cada lente tiene una <b>distancia focal</b>: la distancia a la que junta la luz en un punto. Una distancia focal corta significa una lente potente y muy curvada.","sw.tTele":"Un telescopio tiene una lente delantera grande ({fo} cm de distancia focal) y un ocular pequeño ({fe} cm). Aumenta delantera ÷ ocular = {fo} ÷ {fe} {eq} <b>{M} veces</b>.","sw.tBino":"Cada lado de los prismáticos es un pequeño telescopio: tiene una lente delantera grande ({fo} cm de distancia focal) y un ocular pequeño ({fe} cm). Aumenta delantera ÷ ocular = {fo} ÷ {fe} {eq} <b>{M} veces</b>.","sw.tube":"El tubo debe medir unos {fo} + {fe} = <b>{len} cm</b>.","sw.tBack":"Con una lente delantera más corta que el ocular, las cosas se ven <b>más pequeñas</b>: un telescopio al revés.","sw.tFold":"Los prismáticos doblan este camino con prismas, así que siguen siendo cortos. Los jugadores se ven {M} veces más grandes.","sw.tMoon":"No puede hacer más grande una estrella, pero la Luna se ve {M} veces más ancha.","sw.sun":"<b>Nunca</b> apuntes un telescopio o unos prismáticos al Sol: la luz del sol concentrada puede dejarte ciego en un instante.","sw.mObj":"La lente cercana al portaobjetos ({fo} cm) aumenta primero: longitud del tubo ÷ distancia focal = {L} ÷ {fo} {eq} {mo} veces.","sw.mEye":"El ocular ({fe} cm) vuelve a aumentar: 25 ÷ {fe} {eq} {me} veces (25 cm es la distancia normal de lectura). En total: {mo} × {me} {eq2} <b>{M} veces</b>.","sw.mLab":"En el laboratorio, empieza con la lente más débil y enfoca alejando la lente del portaobjetos, para que nunca choque con el vidrio.","sw.gMag":"Una lupa es una sola lente que se sostiene cerca del ojo. Aumenta 1 + 25 ÷ {fe} {eq} <b>{M} veces</b> (25 cm es la distancia normal de lectura).","sw.gShort":"Una distancia focal más corta la hace más potente, pero entonces hay que sostenerla muy cerca de la página.","sw.tryT":"Pruébalo: haz más pequeña la distancia focal del ocular y mira cómo crece el aumento.","sw.tryM":"Pruébalo: haz más pequeña la distancia focal del objetivo y mira cómo salta el aumento.","sw.tryG":"Pruébalo: haz más pequeña la distancia focal y mira cómo crece el aumento.",
  "name":"Instrumentos ópticos (telescopio, microscopio, lupa)",
  "fsub":"telescopio M = fₒ ÷ fₑ (tubo ≈ fₒ + fₑ) · microscopio compuesto M = (L ÷ fₒ)(D ÷ fₑ) · lupa M = 1 + D ÷ f, con D = 25 cm",
  "idea":"Los instrumentos ópticos hacen que las cosas se vean más grandes porque ocupan un ángulo mayor en el ojo. El telescopio une un objetivo de focal larga con un ocular corto; el microscopio usa dos lentes cortas; la lupa es una lente convexa cerca del ojo.",
  "p.inst":"instrumento (🔭 telescopio · 🔬 microscopio · 🔍 lupa)","p.fo":"focal del objetivo fₒ","p.fe":"focal del ocular (o lupa) fₑ","p.L":"longitud del tubo L (microscopio)",
  "ex.micro":"🔬 Microscopio compuesto escolar","ex.tele":"🔭 Telescopio de astrónomo","ex.reader":"🔍 Lupa de lectura en casa","ex.binocular":"🏏 Prismáticos en un partido de críquet",
  "v.inst":"instrumento","v.f":"focal de la lente","v.fo":"focal del objetivo","v.fe":"focal del ocular","v.L":"longitud del tubo","v.Mo":"aumento del objetivo","v.Me":"aumento del ocular","v.len":"tubo ≈ fₒ + fₑ","v.M":"aumento M",
  "i.t":"telescopio","i.m":"microscopio compuesto","i.g":"lupa",
  "t1t":"Objetivo de {fo} cm, ocular de {fe} cm: M = fₒ ÷ fₑ = {M}×. El tubo mide unos fₒ + fₑ = {len} cm.",
  "t1m":"El objetivo ({fo} cm) forma una imagen real y ampliada ({Mo}×); el ocular ({fe} cm) la vuelve a ampliar ({Me}×). En total: {M}×.",
  "t1g":"Una lente de {fe} cm cerca del ojo, con la imagen a 25 cm: M = 1 + D ÷ f = {M}×.",
  "t2t":"Un telescopio no agranda la estrella: amplía el ángulo que ocupa en el ojo. Un objetivo largo y un ocular corto dan una M grande.",
  "t2m":"Las dos lentes del microscopio tienen focal corta: un objetivo más corto o un tubo más largo agrandan la primera imagen.",
  "t2g":"Cuanto más corta la focal, más aumenta la lupa, pero una lente muy potente debe estar muy cerca del objeto.",
  "t3t":"Pregunta: ¿por qué los grandes telescopios tienen objetivos o espejos tan anchos? (Recogen más luz: se ven estrellas débiles y más detalle.)",
  "t3m":"Pregunta: ¿por qué la imagen del microscopio escolar sale invertida? (El objetivo forma una imagen real e invertida; el ocular solo la amplía.)",
  "t3g":"Pregunta: ¿dónde debe estar el objeto para que la lupa funcione? (Dentro de su distancia focal: la imagen es virtual, derecha y mayor.)",
  "t4.micro":"En el laboratorio, empieza con el objetivo de menor aumento y enfoca alejando el tubo de la muestra, para que la lente nunca golpee el vidrio.",
  "t4.tele":"Seguridad: nunca apuntes un telescopio ni unos prismáticos al Sol. La luz concentrada puede dejar ciego en un instante.",
  "t4.reader":"Las lupas de lectura de 2× a 6× ayudan a las personas mayores con la letra pequeña; una de 6× tiene f ≈ 5 cm.",
  "t4.binocular":"Prismáticos 8×42 o 10×50: el primer número es M y el segundo el ancho del objetivo en mm. Los prismas pliegan el camino de la luz, así son cortos y la imagen sale derecha.",
  "q1t":"En la pizarra: un telescopio con fₒ = {fo} cm y fₑ = {fe} cm. ¿Cuál es su aumento?",
  "q1m":"En la pizarra: un microscopio con fₒ = {fo} cm, fₑ = {fe} cm y tubo de {L} cm. ¿Cuál es su aumento (D = 25 cm)?",
  "q1g":"En la pizarra: una lupa de focal {fe} cm, con la imagen a 25 cm. ¿Cuál es su aumento?",
  "q2":"Un telescopio tiene un objetivo de focal {fo} cm y un ocular de {fe} cm. Halla su aumento y su longitud en uso normal.",
  "q3":"Un microscopio compuesto tiene fₒ = {fo} cm, fₑ = {fe} cm y un tubo de {L} cm. Halla su aumento (D = 25 cm).",
  "q4":"Una lupa tiene focal {f} cm. ¿Cuál es su aumento con la imagen a 25 cm?",
  "c.obj":"objetivo","c.eye":"ocular","c.img":"imagen","c.vimg":"imagen vista"
 },
 hi:{
   "sw.ex_micro":"स्कूल का सूक्ष्मदर्शी काँच की स्लाइड पर नन्ही कोशिकाएँ दिखाता है।","sw.ex_tele":"एक खगोलविद दूरबीन से चाँद देखती है।","sw.ex_reader":"दादा-दादी आवर्धक लेंस से छोटे अक्षर पढ़ते हैं।","sw.ex_binocular":"एक प्रशंसक दूरबीन (बाइनोक्युलर) से क्रिकेट मैच देखता है।","sw.inst":"<b>{i}</b> चीज़ों को इस तरह बड़ा दिखाता है कि वे तुम्हारी आँख के दृश्य का ज़्यादा भाग भर दें।","sw.focal":"हर लेंस की एक <b>फोकस दूरी</b> होती है: वह दूरी जिस पर वह प्रकाश को एक बिंदु पर लाता है। छोटी फोकस दूरी मतलब शक्तिशाली, बहुत वक्र लेंस।","sw.tTele":"दूरबीन में एक बड़ा अगला लेंस ({fo} cm फोकस दूरी) और एक छोटी नेत्रिका ({fe} cm) होती है। यह अगला ÷ नेत्रिका = {fo} ÷ {fe} {eq} <b>{M} गुना</b> आवर्धन करता है।","sw.tBino":"बाइनोक्युलर का हर भाग एक छोटी दूरबीन है: इसमें एक बड़ा अगला लेंस ({fo} cm फोकस दूरी) और एक छोटी नेत्रिका ({fe} cm) होती है। यह अगला ÷ नेत्रिका = {fo} ÷ {fe} {eq} <b>{M} गुना</b> आवर्धन करता है।","sw.tube":"नली लगभग {fo} + {fe} = <b>{len} cm</b> लंबी होनी चाहिए।","sw.tBack":"अगले लेंस की फोकस दूरी नेत्रिका से छोटी हो तो चीज़ें <b>छोटी</b> दिखती हैं: उलटी दूरबीन।","sw.tFold":"बाइनोक्युलर प्रिज़्म से इस पथ को मोड़ते हैं, इसलिए छोटे रहते हैं। खिलाड़ी {M} गुना बड़े दिखते हैं।","sw.tMoon":"यह किसी तारे को बड़ा नहीं कर सकती, पर चाँद {M} गुना चौड़ा दिखता है।","sw.sun":"दूरबीन या बाइनोक्युलर को सूरज की ओर <b>कभी</b> मत करो: केंद्रित धूप पल भर में अंधा कर सकती है।","sw.mObj":"स्लाइड के पास का लेंस ({fo} cm) पहले आवर्धन करता है: नली की लंबाई ÷ फोकस दूरी = {L} ÷ {fo} {eq} {mo} गुना।","sw.mEye":"नेत्रिका ({fe} cm) फिर आवर्धन करती है: 25 ÷ {fe} {eq} {me} गुना (25 cm पढ़ने की सामान्य दूरी है)। कुल मिलाकर: {mo} × {me} {eq2} <b>{M} गुना</b>।","sw.mLab":"प्रयोगशाला में सबसे कमज़ोर लेंस से शुरू करो और लेंस को स्लाइड से दूर ले जाकर फोकस करो, ताकि वह काँच से कभी न टकराए।","sw.gMag":"आवर्धक लेंस आँख के पास पकड़ा गया एक लेंस है। यह 1 + 25 ÷ {fe} {eq} <b>{M} गुना</b> आवर्धन करता है (25 cm पढ़ने की सामान्य दूरी है)।","sw.gShort":"छोटी फोकस दूरी इसे शक्तिशाली बनाती है, पर तब इसे पन्ने के बहुत पास पकड़ना पड़ता है।","sw.tryT":"करके देखो: नेत्रिका की फोकस दूरी घटाओ और आवर्धन को बढ़ते देखो।","sw.tryM":"करके देखो: अभिदृश्यक की फोकस दूरी घटाओ और आवर्धन को उछलते देखो।","sw.tryG":"करके देखो: फोकस दूरी घटाओ और आवर्धन को बढ़ते देखो।",
  "name":"प्रकाशिक यंत्र (दूरदर्शक, सूक्ष्मदर्शी, आवर्धक लेंस)",
  "fsub":"दूरदर्शक M = fₒ ÷ fₑ (नली ≈ fₒ + fₑ) · संयुक्त सूक्ष्मदर्शी M = (L ÷ fₒ)(D ÷ fₑ) · आवर्धक लेंस M = 1 + D ÷ f, जहाँ D = 25 cm",
  "idea":"प्रकाशिक यंत्र वस्तु को आँख पर बड़े कोण में दिखाकर बड़ा दिखाते हैं। दूरदर्शक में लंबी फोकस दूरी का अभिदृश्यक और छोटी नेत्रिका होती है; सूक्ष्मदर्शी में दोनों लेंस छोटी फोकस दूरी के होते हैं; आवर्धक लेंस आँख के पास रखा एक उत्तल लेंस है।",
  "p.inst":"यंत्र (🔭 दूरदर्शक · 🔬 सूक्ष्मदर्शी · 🔍 आवर्धक)","p.fo":"अभिदृश्यक फोकस दूरी fₒ","p.fe":"नेत्रिका (या आवर्धक) फोकस दूरी fₑ","p.L":"नली की लंबाई L (सूक्ष्मदर्शी)",
  "ex.micro":"🔬 स्कूल का संयुक्त सूक्ष्मदर्शी","ex.tele":"🔭 खगोलविद का दूरदर्शक","ex.reader":"🔍 घर पर पढ़ने का आवर्धक लेंस","ex.binocular":"🏏 क्रिकेट मैच में द्विनेत्री",
  "v.inst":"यंत्र","v.f":"लेंस की फोकस दूरी","v.fo":"अभिदृश्यक फोकस दूरी","v.fe":"नेत्रिका फोकस दूरी","v.L":"नली की लंबाई","v.Mo":"अभिदृश्यक आवर्धन","v.Me":"नेत्रिका आवर्धन","v.len":"नली ≈ fₒ + fₑ","v.M":"आवर्धन क्षमता M",
  "i.t":"दूरदर्शक","i.m":"संयुक्त सूक्ष्मदर्शी","i.g":"आवर्धक लेंस",
  "t1t":"अभिदृश्यक {fo} cm, नेत्रिका {fe} cm: M = fₒ ÷ fₑ = {M}×। नली लगभग fₒ + fₑ = {len} cm लंबी है।",
  "t1m":"अभिदृश्यक ({fo} cm) वास्तविक, बड़ा प्रतिबिंब बनाता है ({Mo}×); नेत्रिका ({fe} cm) उसे फिर बड़ा करती है ({Me}×)। कुल: {M}×।",
  "t1g":"आँख के पास रखा {fe} cm का लेंस, प्रतिबिंब 25 cm पर: M = 1 + D ÷ f = {M}×।",
  "t2t":"दूरदर्शक तारे को बड़ा नहीं करता: वह दूर की वस्तु का आँख पर बनने वाला कोण बढ़ाता है। लंबा अभिदृश्यक और छोटी नेत्रिका बड़ा M देते हैं।",
  "t2m":"सूक्ष्मदर्शी के दोनों लेंसों की फोकस दूरी छोटी होती है: छोटा अभिदृश्यक या लंबी नली पहला प्रतिबिंब बड़ा करते हैं।",
  "t2g":"फोकस दूरी जितनी छोटी, आवर्धक उतना शक्तिशाली; पर बहुत शक्तिशाली लेंस को वस्तु के बहुत पास रखना पड़ता है।",
  "t3t":"पूछिए: बड़े दूरदर्शकों के अभिदृश्यक लेंस या दर्पण बहुत चौड़े क्यों होते हैं? (वे अधिक प्रकाश इकट्ठा करते हैं, इसलिए धुँधले तारे दिखते हैं और बारीकियाँ साफ़ होती हैं।)",
  "t3m":"पूछिए: स्कूल के सूक्ष्मदर्शी में प्रतिबिंब उल्टा क्यों दिखता है? (अभिदृश्यक वास्तविक, उल्टा प्रतिबिंब बनाता है; नेत्रिका केवल उसे बड़ा करती है।)",
  "t3g":"पूछिए: आवर्धक लेंस काम करे, इसके लिए वस्तु कहाँ होनी चाहिए? (फोकस दूरी के भीतर: तब प्रतिबिंब आभासी, सीधा और बड़ा होता है।)",
  "t4.micro":"प्रयोगशाला में सबसे कम आवर्धन वाले अभिदृश्यक से शुरू करें और नली को स्लाइड से दूर ले जाते हुए फोकस करें, ताकि लेंस काँच से न टकराए।",
  "t4.tele":"सुरक्षा: दूरदर्शक या दूरबीन को कभी सूर्य की ओर न करें। केंद्रित धूप पल भर में अंधा कर सकती है।",
  "t4.reader":"2× से 6× के आवर्धक लेंस बुज़ुर्गों को छोटे अक्षर पढ़ने में मदद करते हैं; 6× लेंस की फोकस दूरी लगभग 5 cm होती है।",
  "t4.binocular":"8×42 या 10×50 द्विनेत्री: पहली संख्या M है, दूसरी अभिदृश्यक की चौड़ाई मिमी में। प्रिज़्म प्रकाश का पथ मोड़ते हैं, इसलिए यंत्र छोटा रहता है और प्रतिबिंब सीधा दिखता है।",
  "q1t":"बोर्ड पर: fₒ = {fo} cm और fₑ = {fe} cm वाला दूरदर्शक। उसकी आवर्धन क्षमता कितनी है?",
  "q1m":"बोर्ड पर: fₒ = {fo} cm, fₑ = {fe} cm और नली {L} cm वाला सूक्ष्मदर्शी। उसकी आवर्धन क्षमता कितनी है (D = 25 cm)?",
  "q1g":"बोर्ड पर: {fe} cm फोकस दूरी का आवर्धक लेंस, प्रतिबिंब 25 cm पर। उसकी आवर्धन क्षमता कितनी है?",
  "q2":"एक दूरदर्शक के अभिदृश्यक की फोकस दूरी {fo} cm और नेत्रिका की {fe} cm है। उसकी आवर्धन क्षमता और सामान्य समायोजन में लंबाई ज्ञात कीजिए।",
  "q3":"एक संयुक्त सूक्ष्मदर्शी में fₒ = {fo} cm, fₑ = {fe} cm और नली {L} cm है। आवर्धन क्षमता ज्ञात कीजिए (D = 25 cm)।",
  "q4":"एक आवर्धक लेंस की फोकस दूरी {f} cm है। प्रतिबिंब 25 cm पर हो तो उसकी आवर्धन क्षमता कितनी है?",
  "c.obj":"अभिदृश्यक","c.eye":"नेत्रिका","c.img":"प्रतिबिंब","c.vimg":"दिखने वाला प्रतिबिंब"
 },
 te:{
   "sw.ex_micro":"బడి సూక్ష్మదర్శిని గాజు స్లైడుపై చిన్న కణాలను చూపిస్తుంది.","sw.ex_tele":"ఒక ఖగోళ శాస్త్రవేత్త దూరదర్శినితో చంద్రుణ్ణి చూస్తుంది.","sw.ex_reader":"తాతయ్య భూతద్దంతో చిన్న అక్షరాలు చదువుతారు.","sw.ex_binocular":"ఒక అభిమాని బైనాక్యులర్‌తో క్రికెట్ మ్యాచ్ చూస్తాడు.","sw.inst":"<b>{i}</b> వస్తువులు నీ కంటి దృశ్యంలో ఎక్కువ భాగం నిండేలా చేసి వాటిని పెద్దగా చూపిస్తుంది.","sw.focal":"ప్రతి కటకానికి ఒక <b>నాభ్యంతరం</b> ఉంటుంది: అది కాంతిని ఒక బిందువుకు చేర్చే దూరం. చిన్న నాభ్యంతరం అంటే బలమైన, బాగా వంగిన కటకం.","sw.tTele":"దూరదర్శినిలో ఒక పెద్ద ముందు కటకం ({fo} cm నాభ్యంతరం), ఒక చిన్న నేత్ర కటకం ({fe} cm) ఉంటాయి. ఇది ముందు ÷ నేత్ర = {fo} ÷ {fe} {eq} <b>{M} రెట్లు</b> పెద్దదిగా చూపిస్తుంది.","sw.tBino":"బైనాక్యులర్ ప్రతి వైపు ఒక చిన్న దూరదర్శిని: అందులో ఒక పెద్ద ముందు కటకం ({fo} cm నాభ్యంతరం), ఒక చిన్న నేత్ర కటకం ({fe} cm) ఉంటాయి. ఇది ముందు ÷ నేత్ర = {fo} ÷ {fe} {eq} <b>{M} రెట్లు</b> పెద్దదిగా చూపిస్తుంది.","sw.tube":"గొట్టం సుమారు {fo} + {fe} = <b>{len} cm</b> పొడవు ఉండాలి.","sw.tBack":"ముందు కటకం నేత్ర కటకం కంటే చిన్నదైతే వస్తువులు <b>చిన్నగా</b> కనిపిస్తాయి: తిరగబడిన దూరదర్శిని.","sw.tFold":"బైనాక్యులర్ పట్టకాలతో ఈ మార్గాన్ని మడుస్తుంది, కాబట్టి అది చిన్నదిగానే ఉంటుంది. ఆటగాళ్లు {M} రెట్లు పెద్దగా కనిపిస్తారు.","sw.tMoon":"ఇది నక్షత్రాన్ని పెద్దది చేయలేదు, కానీ చంద్రుడు {M} రెట్లు వెడల్పుగా కనిపిస్తాడు.","sw.sun":"దూరదర్శినిని గానీ బైనాక్యులర్‌ను గానీ సూర్యుడి వైపు <b>ఎప్పుడూ</b> తిప్పకు: కేంద్రీకృతమైన సూర్యకాంతి క్షణంలో చూపు పోగొట్టగలదు.","sw.mObj":"స్లైడు దగ్గరి కటకం ({fo} cm) మొదట పెద్దది చేస్తుంది: గొట్టం పొడవు ÷ నాభ్యంతరం = {L} ÷ {fo} {eq} {mo} రెట్లు.","sw.mEye":"నేత్ర కటకం ({fe} cm) మళ్లీ పెద్దది చేస్తుంది: 25 ÷ {fe} {eq} {me} రెట్లు (25 cm సాధారణ చదివే దూరం). మొత్తం: {mo} × {me} {eq2} <b>{M} రెట్లు</b>.","sw.mLab":"ప్రయోగశాలలో అతి బలహీనమైన కటకంతో మొదలుపెట్టి, కటకాన్ని స్లైడు నుంచి దూరంగా జరుపుతూ ఫోకస్ చేయి, అది గాజును ఎప్పుడూ తాకకుండా.","sw.gMag":"భూతద్దం కంటికి దగ్గరగా పట్టుకునే ఒకే కటకం. ఇది 1 + 25 ÷ {fe} {eq} <b>{M} రెట్లు</b> పెద్దది చేస్తుంది (25 cm సాధారణ చదివే దూరం).","sw.gShort":"చిన్న నాభ్యంతరం దీన్ని బలంగా చేస్తుంది, కానీ అప్పుడు దీన్ని పేజీకి చాలా దగ్గరగా పట్టుకోవాలి.","sw.tryT":"ప్రయత్నించు: నేత్ర కటకం నాభ్యంతరాన్ని తగ్గించి, ఆవర్ధనం పెరగడం చూడు.","sw.tryM":"ప్రయత్నించు: వస్తు కటకం నాభ్యంతరాన్ని తగ్గించి, ఆవర్ధనం ఎగరడం చూడు.","sw.tryG":"ప్రయత్నించు: నాభ్యంతరాన్ని తగ్గించి, ఆవర్ధనం పెరగడం చూడు.",
  "name":"దృశా పరికరాలు (దూరదర్శిని, సూక్ష్మదర్శిని, భూతద్దం)",
  "fsub":"దూరదర్శిని M = fₒ ÷ fₑ (గొట్టం ≈ fₒ + fₑ) · సంయుక్త సూక్ష్మదర్శిని M = (L ÷ fₒ)(D ÷ fₑ) · భూతద్దం M = 1 + D ÷ f, ఇక్కడ D = 25 cm",
  "idea":"దృశా పరికరాలు వస్తువు కంటి వద్ద పెద్ద కోణాన్ని ఆక్రమించేలా చేసి పెద్దగా చూపిస్తాయి. దూరదర్శినిలో ఎక్కువ నాభ్యంతరం గల వస్తు కటకం, చిన్న నేత్ర కటకం ఉంటాయి; సూక్ష్మదర్శినిలో రెండూ చిన్న నాభ్యంతరాలే; భూతద్దం కంటి దగ్గర పట్టుకునే ఒక కుంభాకార కటకం.",
  "p.inst":"పరికరం (🔭 దూరదర్శిని · 🔬 సూక్ష్మదర్శిని · 🔍 భూతద్దం)","p.fo":"వస్తు కటకం నాభ్యంతరం fₒ","p.fe":"నేత్ర కటకం (లేదా భూతద్దం) నాభ్యంతరం fₑ","p.L":"గొట్టం పొడవు L (సూక్ష్మదర్శిని)",
  "ex.micro":"🔬 పాఠశాల సంయుక్త సూక్ష్మదర్శిని","ex.tele":"🔭 ఖగోళ శాస్త్రవేత్త దూరదర్శిని","ex.reader":"🔍 ఇంట్లో చదవడానికి భూతద్దం","ex.binocular":"🏏 క్రికెట్ మ్యాచ్‌లో బైనాక్యులర్స్",
  "v.inst":"పరికరం","v.f":"కటకం నాభ్యంతరం","v.fo":"వస్తు కటకం నాభ్యంతరం","v.fe":"నేత్ర కటకం నాభ్యంతరం","v.L":"గొట్టం పొడవు","v.Mo":"వస్తు కటకం ఆవర్ధనం","v.Me":"నేత్ర కటకం ఆవర్ధనం","v.len":"గొట్టం ≈ fₒ + fₑ","v.M":"ఆవర్ధన సామర్థ్యం M",
  "i.t":"దూరదర్శిని","i.m":"సంయుక్త సూక్ష్మదర్శిని","i.g":"భూతద్దం",
  "t1t":"వస్తు కటకం {fo} cm, నేత్ర కటకం {fe} cm: M = fₒ ÷ fₑ = {M}×. గొట్టం పొడవు సుమారు fₒ + fₑ = {len} cm.",
  "t1m":"వస్తు కటకం ({fo} cm) నిజమైన, పెద్ద ప్రతిబింబాన్ని ఏర్పరుస్తుంది ({Mo}×); నేత్ర కటకం ({fe} cm) దాన్ని మళ్ళీ పెద్దది చేస్తుంది ({Me}×). మొత్తం: {M}×.",
  "t1g":"కంటి దగ్గర పట్టుకున్న {fe} cm కటకం, ప్రతిబింబం 25 cm వద్ద: M = 1 + D ÷ f = {M}×.",
  "t2t":"దూరదర్శిని నక్షత్రాన్ని పెద్దది చేయదు: దూరపు వస్తువు కంటి వద్ద చేసే కోణాన్ని పెంచుతుంది. పొడవైన వస్తు కటకం, చిన్న నేత్ర కటకం పెద్ద M ఇస్తాయి.",
  "t2m":"సూక్ష్మదర్శినిలోని రెండు కటకాల నాభ్యంతరాలూ చిన్నవి: చిన్న వస్తు కటకం లేదా పొడవైన గొట్టం మొదటి ప్రతిబింబాన్ని పెద్దది చేస్తాయి.",
  "t2g":"నాభ్యంతరం ఎంత తక్కువైతే భూతద్దం అంత శక్తిమంతం; కానీ చాలా శక్తిమంతమైన కటకాన్ని వస్తువుకు చాలా దగ్గరగా పట్టుకోవాలి.",
  "t3t":"అడగండి: పెద్ద దూరదర్శినుల వస్తు కటకాలు లేదా దర్పణాలు ఎందుకు చాలా వెడల్పుగా ఉంటాయి? (ఎక్కువ కాంతిని సేకరిస్తాయి, కాబట్టి మసక నక్షత్రాలు కనిపిస్తాయి, సూక్ష్మ వివరాలు స్పష్టమవుతాయి.)",
  "t3m":"అడగండి: పాఠశాల సూక్ష్మదర్శినిలో ప్రతిబింబం ఎందుకు తలకిందులుగా కనిపిస్తుంది? (వస్తు కటకం నిజమైన, తలకిందుల ప్రతిబింబాన్ని ఏర్పరుస్తుంది; నేత్ర కటకం దాన్ని పెద్దది మాత్రమే చేస్తుంది.)",
  "t3g":"అడగండి: భూతద్దం పనిచేయాలంటే వస్తువు ఎక్కడ ఉండాలి? (నాభ్యంతరం లోపల: అప్పుడు ప్రతిబింబం మిథ్యా, నిటారు, పెద్దది.)",
  "t4.micro":"ప్రయోగశాలలో అతి తక్కువ ఆవర్ధనం గల వస్తు కటకంతో మొదలుపెట్టి, గొట్టాన్ని స్లైడ్ నుంచి పైకి జరుపుతూ ఫోకస్ చేయండి; అప్పుడు కటకం గాజుకు తగలదు.",
  "t4.tele":"భద్రత: దూరదర్శినిని లేదా బైనాక్యులర్స్‌ను ఎప్పుడూ సూర్యుడి వైపు తిప్పకండి. కేంద్రీకరించిన సూర్యకాంతి క్షణంలో చూపు పోగొట్టగలదు.",
  "t4.reader":"2× నుంచి 6× భూతద్దాలు పెద్దవారికి చిన్న అక్షరాలు చదవడంలో సహాయపడతాయి; 6× కటకం నాభ్యంతరం సుమారు 5 cm.",
  "t4.binocular":"8×42 లేదా 10×50 బైనాక్యులర్స్: మొదటి సంఖ్య M, రెండోది వస్తు కటకం వెడల్పు మి.మీ.లో. పట్టకాలు కాంతి మార్గాన్ని మడిచి పరికరాన్ని చిన్నదిగా ఉంచుతాయి, ప్రతిబింబాన్ని నిటారుగా చూపుతాయి.",
  "q1t":"బోర్డుపై: fₒ = {fo} cm, fₑ = {fe} cm గల దూరదర్శిని. దాని ఆవర్ధన సామర్థ్యం ఎంత?",
  "q1m":"బోర్డుపై: fₒ = {fo} cm, fₑ = {fe} cm, గొట్టం {L} cm గల సూక్ష్మదర్శిని. దాని ఆవర్ధన సామర్థ్యం ఎంత (D = 25 cm)?",
  "q1g":"బోర్డుపై: {fe} cm నాభ్యంతరం గల భూతద్దం, ప్రతిబింబం 25 cm వద్ద. దాని ఆవర్ధన సామర్థ్యం ఎంత?",
  "q2":"ఒక దూరదర్శిని వస్తు కటకం నాభ్యంతరం {fo} cm, నేత్ర కటకం నాభ్యంతరం {fe} cm. దాని ఆవర్ధన సామర్థ్యం, సాధారణ వాడకంలో పొడవు కనుగొనండి.",
  "q3":"ఒక సంయుక్త సూక్ష్మదర్శినిలో fₒ = {fo} cm, fₑ = {fe} cm, గొట్టం {L} cm. ఆవర్ధన సామర్థ్యం కనుగొనండి (D = 25 cm).",
  "q4":"ఒక భూతద్దం నాభ్యంతరం {f} cm. ప్రతిబింబం 25 cm వద్ద ఉంటే దాని ఆవర్ధన సామర్థ్యం ఎంత?",
  "c.obj":"వస్తు కటకం","c.eye":"నేత్ర కటకం","c.img":"ప్రతిబింబం","c.vimg":"కనిపించే ప్రతిబింబం"
 },
 ta:{
   "sw.ex_micro":"பள்ளி நுண்ணோக்கி கண்ணாடித் தகட்டில் உள்ள சிறு செல்களைக் காட்டுகிறது.","sw.ex_tele":"ஒரு வானியலாளர் தொலைநோக்கியின் வழியே நிலவைப் பார்க்கிறார்.","sw.ex_reader":"தாத்தா உருப்பெருக்கியால் சிறிய எழுத்துகளைப் படிக்கிறார்.","sw.ex_binocular":"ஒரு ரசிகர் இருகண் தொலைநோக்கியால் கிரிக்கெட் போட்டியைப் பார்க்கிறார்.","sw.inst":"<b>{i}</b> பொருள்கள் உன் கண் பார்க்கும் காட்சியில் அதிக பகுதியை நிரப்பும்படி செய்து அவற்றைப் பெரிதாகக் காட்டுகிறது.","sw.focal":"ஒவ்வொரு வில்லைக்கும் ஒரு <b>குவியத் தொலைவு</b> உண்டு: அது ஒளியை ஒரு புள்ளிக்குக் கொண்டுவரும் தொலைவு. குறுகிய குவியத் தொலைவு என்றால் வலுவான, மிகவும் வளைந்த வில்லை.","sw.tTele":"ஒரு தொலைநோக்கியில் ஒரு பெரிய முன் வில்லையும் ({fo} cm குவியத் தொலைவு) ஒரு சிறிய கண்ணருகு வில்லையும் ({fe} cm) உண்டு. இது முன் ÷ கண்ணருகு = {fo} ÷ {fe} {eq} <b>{M} மடங்கு</b> பெரிதாக்குகிறது.","sw.tBino":"இருகண் தொலைநோக்கியின் ஒவ்வொரு பக்கமும் ஒரு சிறு தொலைநோக்கி: அதில் ஒரு பெரிய முன் வில்லையும் ({fo} cm குவியத் தொலைவு) ஒரு சிறிய கண்ணருகு வில்லையும் ({fe} cm) உண்டு. இது முன் ÷ கண்ணருகு = {fo} ÷ {fe} {eq} <b>{M} மடங்கு</b> பெரிதாக்குகிறது.","sw.tube":"குழாய் சுமார் {fo} + {fe} = <b>{len} cm</b> நீளம் இருக்க வேண்டும்.","sw.tBack":"முன் வில்லை கண்ணருகு வில்லையை விடக் குறுகியதாக இருந்தால் பொருள்கள் <b>சிறியதாகத்</b> தெரிகின்றன: தலைகீழ்த் தொலைநோக்கி.","sw.tFold":"இருகண் தொலைநோக்கி முப்பட்டகங்களால் இந்தப் பாதையை மடிக்கிறது, எனவே அது குட்டையாகவே இருக்கிறது. வீரர்கள் {M} மடங்கு பெரிதாகத் தெரிகின்றனர்.","sw.tMoon":"இது ஒரு விண்மீனைப் பெரிதாக்க முடியாது, ஆனால் நிலவு {M} மடங்கு அகலமாகத் தெரிகிறது.","sw.sun":"தொலைநோக்கியையோ இருகண் தொலைநோக்கியையோ சூரியனை நோக்கி <b>ஒருபோதும்</b> திருப்பாதே: குவிந்த சூரிய ஒளி நொடியில் பார்வையைப் பறிக்கும்.","sw.mObj":"கண்ணாடித் தகட்டின் அருகே உள்ள வில்லை ({fo} cm) முதலில் பெரிதாக்குகிறது: குழாய் நீளம் ÷ குவியத் தொலைவு = {L} ÷ {fo} {eq} {mo} மடங்கு.","sw.mEye":"கண்ணருகு வில்லை ({fe} cm) மீண்டும் பெரிதாக்குகிறது: 25 ÷ {fe} {eq} {me} மடங்கு (25 cm என்பது இயல்பான படிக்கும் தொலைவு). மொத்தம்: {mo} × {me} {eq2} <b>{M} மடங்கு</b>.","sw.mLab":"ஆய்வகத்தில் மிக வலுக்குறைந்த வில்லையுடன் தொடங்கி, வில்லையைக் கண்ணாடித் தகட்டிலிருந்து விலக்கிக் குவியப்படுத்து, அது கண்ணாடியில் ஒருபோதும் இடிக்காதபடி.","sw.gMag":"உருப்பெருக்கி என்பது கண்ணுக்கு அருகே பிடிக்கும் ஒரே வில்லை. இது 1 + 25 ÷ {fe} {eq} <b>{M} மடங்கு</b> பெரிதாக்குகிறது (25 cm என்பது இயல்பான படிக்கும் தொலைவு).","sw.gShort":"குறுகிய குவியத் தொலைவு இதை வலுவாக்குகிறது, ஆனால் அப்போது இதைப் பக்கத்துக்கு மிக அருகில் பிடிக்க வேண்டும்.","sw.tryT":"செய்து பார்: கண்ணருகு வில்லையின் குவியத் தொலைவைக் குறைத்து, உருப்பெருக்கம் வளர்வதைப் பார்.","sw.tryM":"செய்து பார்: பொருளருகு வில்லையின் குவியத் தொலைவைக் குறைத்து, உருப்பெருக்கம் தாவுவதைப் பார்.","sw.tryG":"செய்து பார்: குவியத் தொலைவைக் குறைத்து, உருப்பெருக்கம் வளர்வதைப் பார்.",
  "name":"ஒளியியல் கருவிகள் (தொலைநோக்கி, நுண்ணோக்கி, உருப்பெருக்கி)",
  "fsub":"தொலைநோக்கி M = fₒ ÷ fₑ (குழாய் ≈ fₒ + fₑ) · கூட்டு நுண்ணோக்கி M = (L ÷ fₒ)(D ÷ fₑ) · உருப்பெருக்கி M = 1 + D ÷ f; D = 25 cm",
  "idea":"ஒளியியல் கருவிகள் பொருள் கண்ணில் பெரிய கோணத்தை அடைக்கும்படி செய்து அதைப் பெரிதாகக் காட்டுகின்றன. தொலைநோக்கியில் நீண்ட குவியத் தொலைவுள்ள பொருளருகு வில்லையும் குறுகிய கண்ணருகு வில்லையும் உள்ளன; நுண்ணோக்கியில் இரண்டும் குறுகியவை; உருப்பெருக்கி கண்ணருகே பிடிக்கும் ஒரு குவி வில்லை.",
  "p.inst":"கருவி (🔭 தொலைநோக்கி · 🔬 நுண்ணோக்கி · 🔍 உருப்பெருக்கி)","p.fo":"பொருளருகு வில்லை குவியத் தொலைவு fₒ","p.fe":"கண்ணருகு வில்லை (அல்லது உருப்பெருக்கி) குவியத் தொலைவு fₑ","p.L":"குழாய் நீளம் L (நுண்ணோக்கி)",
  "ex.micro":"🔬 பள்ளிக் கூட்டு நுண்ணோக்கி","ex.tele":"🔭 வானியலாளரின் தொலைநோக்கி","ex.reader":"🔍 வீட்டில் படிக்க உருப்பெருக்கி","ex.binocular":"🏏 கிரிக்கெட் போட்டியில் இருவிழி நோக்கி",
  "v.inst":"கருவி","v.f":"வில்லையின் குவியத் தொலைவு","v.fo":"பொருளருகு குவியத் தொலைவு","v.fe":"கண்ணருகு குவியத் தொலைவு","v.L":"குழாய் நீளம்","v.Mo":"பொருளருகு உருப்பெருக்கம்","v.Me":"கண்ணருகு உருப்பெருக்கம்","v.len":"குழாய் ≈ fₒ + fₑ","v.M":"உருப்பெருக்குத் திறன் M",
  "i.t":"தொலைநோக்கி","i.m":"கூட்டு நுண்ணோக்கி","i.g":"உருப்பெருக்கி",
  "t1t":"பொருளருகு வில்லை {fo} cm, கண்ணருகு வில்லை {fe} cm: M = fₒ ÷ fₑ = {M}×. குழாய் சுமார் fₒ + fₑ = {len} cm நீளம்.",
  "t1m":"பொருளருகு வில்லை ({fo} cm) மெய்யான, பெரிதாக்கப்பட்ட பிம்பத்தை உருவாக்குகிறது ({Mo}×); கண்ணருகு வில்லை ({fe} cm) அதை மீண்டும் பெரிதாக்குகிறது ({Me}×). மொத்தம்: {M}×.",
  "t1g":"கண்ணருகே பிடித்த {fe} cm வில்லை, பிம்பம் 25 cm இல்: M = 1 + D ÷ f = {M}×.",
  "t2t":"தொலைநோக்கி விண்மீனைப் பெரிதாக்குவதில்லை: தொலைவுப் பொருள் கண்ணில் அடைக்கும் கோணத்தை அகலமாக்குகிறது. நீண்ட பொருளருகு வில்லையும் குறுகிய கண்ணருகு வில்லையும் பெரிய M தருகின்றன.",
  "t2m":"நுண்ணோக்கியின் இரு வில்லைகளுக்கும் குறுகிய குவியத் தொலைவு: குறுகிய பொருளருகு வில்லையோ நீண்ட குழாயோ முதல் பிம்பத்தைப் பெரிதாக்குகின்றன.",
  "t2g":"குவியத் தொலைவு குறைந்தால் உருப்பெருக்கி வலுவாகிறது; ஆனால் மிக வலுவான வில்லையைப் பொருளுக்கு மிக அருகில் பிடிக்க வேண்டும்.",
  "t3t":"கேளுங்கள்: பெரிய தொலைநோக்கிகளின் வில்லைகள் அல்லது ஆடிகள் ஏன் மிக அகலமாக உள்ளன? (அதிக ஒளியைச் சேகரிக்கின்றன; மங்கிய விண்மீன்கள் தெரிகின்றன, நுண்ணிய விவரம் தெளிவாகிறது.)",
  "t3m":"கேளுங்கள்: பள்ளி நுண்ணோக்கியில் பிம்பம் ஏன் தலைகீழாகத் தெரிகிறது? (பொருளருகு வில்லை மெய்யான, தலைகீழ் பிம்பத்தை உருவாக்குகிறது; கண்ணருகு வில்லை அதைப் பெரிதாக்க மட்டுமே செய்கிறது.)",
  "t3g":"கேளுங்கள்: உருப்பெருக்கி வேலை செய்யப் பொருள் எங்கே இருக்க வேண்டும்? (குவியத் தொலைவுக்குள்: அப்போது பிம்பம் மாய, நேரான, பெரிய பிம்பம்.)",
  "t4.micro":"ஆய்வகத்தில் மிகக் குறைந்த உருப்பெருக்கப் பொருளருகு வில்லையுடன் தொடங்கி, குழாயை நழுவத்திலிருந்து மேலே நகர்த்தியபடி குவியப்படுத்துங்கள்; அப்போது வில்லை கண்ணாடியில் மோதாது.",
  "t4.tele":"பாதுகாப்பு: தொலைநோக்கியையோ இருவிழி நோக்கியையோ ஒருபோதும் சூரியனை நோக்கித் திருப்பாதீர்கள். குவிந்த சூரிய ஒளி ஒரு நொடியில் பார்வையைப் பறிக்கும்.",
  "t4.reader":"2× முதல் 6× உருப்பெருக்கிகள் முதியோர் சிறிய எழுத்துகளைப் படிக்க உதவுகின்றன; 6× வில்லையின் குவியத் தொலைவு சுமார் 5 cm.",
  "t4.binocular":"8×42 அல்லது 10×50 இருவிழி நோக்கி: முதல் எண் M, இரண்டாவது பொருளருகு வில்லையின் அகலம் மி.மீ.இல். முப்பட்டகங்கள் ஒளிப் பாதையை மடித்துக் கருவியைச் சிறிதாக்கி, பிம்பத்தை நேராகக் காட்டுகின்றன.",
  "q1t":"பலகையில்: fₒ = {fo} cm, fₑ = {fe} cm கொண்ட தொலைநோக்கி. அதன் உருப்பெருக்குத் திறன் என்ன?",
  "q1m":"பலகையில்: fₒ = {fo} cm, fₑ = {fe} cm, குழாய் {L} cm கொண்ட நுண்ணோக்கி. அதன் உருப்பெருக்குத் திறன் என்ன (D = 25 cm)?",
  "q1g":"பலகையில்: {fe} cm குவியத் தொலைவு உருப்பெருக்கி, பிம்பம் 25 cm இல். அதன் உருப்பெருக்குத் திறன் என்ன?",
  "q2":"ஒரு தொலைநோக்கியின் பொருளருகு வில்லை குவியத் தொலைவு {fo} cm, கண்ணருகு வில்லை {fe} cm. அதன் உருப்பெருக்குத் திறனையும் இயல்பு நிலை நீளத்தையும் காண்க.",
  "q3":"ஒரு கூட்டு நுண்ணோக்கியில் fₒ = {fo} cm, fₑ = {fe} cm, குழாய் {L} cm. உருப்பெருக்குத் திறனைக் காண்க (D = 25 cm).",
  "q4":"ஒரு உருப்பெருக்கியின் குவியத் தொலைவு {f} cm. பிம்பம் 25 cm இல் இருந்தால் அதன் உருப்பெருக்குத் திறன் என்ன?",
  "c.obj":"பொருளருகு வில்லை","c.eye":"கண்ணருகு வில்லை","c.img":"பிம்பம்","c.vimg":"தெரியும் பிம்பம்"
 },
 kn:{
   "sw.ex_micro":"ಶಾಲೆಯ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಗಾಜಿನ ಸ್ಲೈಡ್ ಮೇಲಿನ ಪುಟ್ಟ ಕೋಶಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.ex_tele":"ಒಬ್ಬ ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞೆ ದೂರದರ್ಶಕದಿಂದ ಚಂದ್ರನನ್ನು ನೋಡುತ್ತಾಳೆ.","sw.ex_reader":"ಅಜ್ಜ ಭೂತಗನ್ನಡಿಯಿಂದ ಸಣ್ಣ ಅಕ್ಷರಗಳನ್ನು ಓದುತ್ತಾರೆ.","sw.ex_binocular":"ಒಬ್ಬ ಅಭಿಮಾನಿ ಬೈನಾಕ್ಯುಲರ್‌ನಿಂದ ಕ್ರಿಕೆಟ್ ಪಂದ್ಯ ನೋಡುತ್ತಾನೆ.","sw.inst":"<b>{i}</b> ವಸ್ತುಗಳು ನಿನ್ನ ಕಣ್ಣು ನೋಡುವ ದೃಶ್ಯದ ಹೆಚ್ಚು ಭಾಗ ತುಂಬುವಂತೆ ಮಾಡಿ ಅವನ್ನು ದೊಡ್ಡದಾಗಿ ತೋರಿಸುತ್ತದೆ.","sw.focal":"ಪ್ರತಿ ಮಸೂರಕ್ಕೂ ಒಂದು <b>ನಾಭಿದೂರ</b> ಇದೆ: ಅದು ಬೆಳಕನ್ನು ಒಂದು ಬಿಂದುವಿಗೆ ತರುವ ದೂರ. ಕಡಿಮೆ ನಾಭಿದೂರ ಎಂದರೆ ಬಲವಾದ, ತುಂಬಾ ಬಾಗಿದ ಮಸೂರ.","sw.tTele":"ದೂರದರ್ಶಕದಲ್ಲಿ ಒಂದು ದೊಡ್ಡ ಮುಂಭಾಗದ ಮಸೂರ ({fo} cm ನಾಭಿದೂರ) ಮತ್ತು ಒಂದು ಸಣ್ಣ ನೇತ್ರ ಮಸೂರ ({fe} cm) ಇರುತ್ತವೆ. ಇದು ಮುಂಭಾಗ ÷ ನೇತ್ರ = {fo} ÷ {fe} {eq} <b>{M} ಪಟ್ಟು</b> ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ.","sw.tBino":"ಬೈನಾಕ್ಯುಲರ್‌ನ ಪ್ರತಿ ಬದಿಯೂ ಒಂದು ಸಣ್ಣ ದೂರದರ್ಶಕ: ಅದರಲ್ಲಿ ಒಂದು ದೊಡ್ಡ ಮುಂಭಾಗದ ಮಸೂರ ({fo} cm ನಾಭಿದೂರ) ಮತ್ತು ಒಂದು ಸಣ್ಣ ನೇತ್ರ ಮಸೂರ ({fe} cm) ಇರುತ್ತವೆ. ಇದು ಮುಂಭಾಗ ÷ ನೇತ್ರ = {fo} ÷ {fe} {eq} <b>{M} ಪಟ್ಟು</b> ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ.","sw.tube":"ಕೊಳವೆ ಸುಮಾರು {fo} + {fe} = <b>{len} cm</b> ಉದ್ದ ಇರಬೇಕು.","sw.tBack":"ಮುಂಭಾಗದ ಮಸೂರ ನೇತ್ರ ಮಸೂರಕ್ಕಿಂತ ಚಿಕ್ಕದಾದರೆ ವಸ್ತುಗಳು <b>ಚಿಕ್ಕದಾಗಿ</b> ಕಾಣುತ್ತವೆ: ತಿರುಗುಮುರುಗಾದ ದೂರದರ್ಶಕ.","sw.tFold":"ಬೈನಾಕ್ಯುಲರ್ ಪಟ್ಟಕಗಳಿಂದ ಈ ಹಾದಿಯನ್ನು ಮಡಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಚಿಕ್ಕದಾಗಿಯೇ ಇರುತ್ತದೆ. ಆಟಗಾರರು {M} ಪಟ್ಟು ದೊಡ್ಡದಾಗಿ ಕಾಣುತ್ತಾರೆ.","sw.tMoon":"ಇದು ನಕ್ಷತ್ರವನ್ನು ದೊಡ್ಡದಾಗಿಸಲಾರದು, ಆದರೆ ಚಂದ್ರ {M} ಪಟ್ಟು ಅಗಲವಾಗಿ ಕಾಣುತ್ತಾನೆ.","sw.sun":"ದೂರದರ್ಶಕ ಅಥವಾ ಬೈನಾಕ್ಯುಲರ್ ಅನ್ನು ಸೂರ್ಯನತ್ತ <b>ಎಂದಿಗೂ</b> ತಿರುಗಿಸಬೇಡ: ಕೇಂದ್ರೀಕೃತ ಸೂರ್ಯನ ಬೆಳಕು ಕ್ಷಣದಲ್ಲಿ ಕುರುಡಾಗಿಸಬಹುದು.","sw.mObj":"ಸ್ಲೈಡ್ ಬಳಿಯ ಮಸೂರ ({fo} cm) ಮೊದಲು ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ: ಕೊಳವೆಯ ಉದ್ದ ÷ ನಾಭಿದೂರ = {L} ÷ {fo} {eq} {mo} ಪಟ್ಟು.","sw.mEye":"ನೇತ್ರ ಮಸೂರ ({fe} cm) ಮತ್ತೆ ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ: 25 ÷ {fe} {eq} {me} ಪಟ್ಟು (25 cm ಸಾಮಾನ್ಯ ಓದುವ ದೂರ). ಒಟ್ಟು: {mo} × {me} {eq2} <b>{M} ಪಟ್ಟು</b>.","sw.mLab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅತಿ ದುರ್ಬಲ ಮಸೂರದಿಂದ ಆರಂಭಿಸಿ, ಮಸೂರವನ್ನು ಸ್ಲೈಡ್‌ನಿಂದ ದೂರ ಸರಿಸುತ್ತಾ ಫೋಕಸ್ ಮಾಡು, ಅದು ಗಾಜಿಗೆ ಎಂದಿಗೂ ತಾಗದಂತೆ.","sw.gMag":"ಭೂತಗನ್ನಡಿ ಕಣ್ಣಿನ ಹತ್ತಿರ ಹಿಡಿಯುವ ಒಂದೇ ಮಸೂರ. ಇದು 1 + 25 ÷ {fe} {eq} <b>{M} ಪಟ್ಟು</b> ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ (25 cm ಸಾಮಾನ್ಯ ಓದುವ ದೂರ).","sw.gShort":"ಕಡಿಮೆ ನಾಭಿದೂರ ಇದನ್ನು ಬಲವಾಗಿಸುತ್ತದೆ, ಆದರೆ ಆಗ ಇದನ್ನು ಪುಟಕ್ಕೆ ತುಂಬಾ ಹತ್ತಿರ ಹಿಡಿಯಬೇಕು.","sw.tryT":"ಮಾಡಿ ನೋಡು: ನೇತ್ರ ಮಸೂರದ ನಾಭಿದೂರ ಕಡಿಮೆ ಮಾಡಿ, ವರ್ಧನೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.tryM":"ಮಾಡಿ ನೋಡು: ವಸ್ತು ಮಸೂರದ ನಾಭಿದೂರ ಕಡಿಮೆ ಮಾಡಿ, ವರ್ಧನೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡು.","sw.tryG":"ಮಾಡಿ ನೋಡು: ನಾಭಿದೂರ ಕಡಿಮೆ ಮಾಡಿ, ವರ್ಧನೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ದೃಕ್ ಉಪಕರಣಗಳು (ದೂರದರ್ಶಕ, ಸೂಕ್ಷ್ಮದರ್ಶಕ, ಭೂತಗನ್ನಡಿ)",
  "fsub":"ದೂರದರ್ಶಕ M = fₒ ÷ fₑ (ಕೊಳವೆ ≈ fₒ + fₑ) · ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ M = (L ÷ fₒ)(D ÷ fₑ) · ಭೂತಗನ್ನಡಿ M = 1 + D ÷ f, ಇಲ್ಲಿ D = 25 cm",
  "idea":"ದೃಕ್ ಉಪಕರಣಗಳು ವಸ್ತು ಕಣ್ಣಿನಲ್ಲಿ ದೊಡ್ಡ ಕೋನವನ್ನು ಆವರಿಸುವಂತೆ ಮಾಡಿ ಅದನ್ನು ದೊಡ್ಡದಾಗಿ ತೋರಿಸುತ್ತವೆ. ದೂರದರ್ಶಕದಲ್ಲಿ ಹೆಚ್ಚು ನಾಭಿದೂರದ ವಸ್ತು ಮಸೂರ ಮತ್ತು ಚಿಕ್ಕ ನೇತ್ರ ಮಸೂರ; ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಎರಡೂ ಚಿಕ್ಕವು; ಭೂತಗನ್ನಡಿ ಕಣ್ಣಿನ ಹತ್ತಿರ ಹಿಡಿಯುವ ಒಂದು ಪೀನ ಮಸೂರ.",
  "p.inst":"ಉಪಕರಣ (🔭 ದೂರದರ್ಶಕ · 🔬 ಸೂಕ್ಷ್ಮದರ್ಶಕ · 🔍 ಭೂತಗನ್ನಡಿ)","p.fo":"ವಸ್ತು ಮಸೂರದ ನಾಭಿದೂರ fₒ","p.fe":"ನೇತ್ರ ಮಸೂರದ (ಅಥವಾ ಭೂತಗನ್ನಡಿಯ) ನಾಭಿದೂರ fₑ","p.L":"ಕೊಳವೆಯ ಉದ್ದ L (ಸೂಕ್ಷ್ಮದರ್ಶಕ)",
  "ex.micro":"🔬 ಶಾಲೆಯ ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ","ex.tele":"🔭 ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞನ ದೂರದರ್ಶಕ","ex.reader":"🔍 ಮನೆಯಲ್ಲಿ ಓದುವ ಭೂತಗನ್ನಡಿ","ex.binocular":"🏏 ಕ್ರಿಕೆಟ್ ಪಂದ್ಯದಲ್ಲಿ ಬೈನಾಕ್ಯುಲರ್",
  "v.inst":"ಉಪಕರಣ","v.f":"ಮಸೂರದ ನಾಭಿದೂರ","v.fo":"ವಸ್ತು ಮಸೂರದ ನಾಭಿದೂರ","v.fe":"ನೇತ್ರ ಮಸೂರದ ನಾಭಿದೂರ","v.L":"ಕೊಳವೆಯ ಉದ್ದ","v.Mo":"ವಸ್ತು ಮಸೂರದ ವರ್ಧನೆ","v.Me":"ನೇತ್ರ ಮಸೂರದ ವರ್ಧನೆ","v.len":"ಕೊಳವೆ ≈ fₒ + fₑ","v.M":"ವರ್ಧನ ಸಾಮರ್ಥ್ಯ M",
  "i.t":"ದೂರದರ್ಶಕ","i.m":"ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ","i.g":"ಭೂತಗನ್ನಡಿ",
  "t1t":"ವಸ್ತು ಮಸೂರ {fo} cm, ನೇತ್ರ ಮಸೂರ {fe} cm: M = fₒ ÷ fₑ = {M}×. ಕೊಳವೆ ಸುಮಾರು fₒ + fₑ = {len} cm ಉದ್ದ.",
  "t1m":"ವಸ್ತು ಮಸೂರ ({fo} cm) ನೈಜ, ದೊಡ್ಡ ಪ್ರತಿಬಿಂಬವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ ({Mo}×); ನೇತ್ರ ಮಸೂರ ({fe} cm) ಅದನ್ನು ಮತ್ತೆ ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ ({Me}×). ಒಟ್ಟು: {M}×.",
  "t1g":"ಕಣ್ಣಿನ ಹತ್ತಿರ ಹಿಡಿದ {fe} cm ಮಸೂರ, ಪ್ರತಿಬಿಂಬ 25 cm ನಲ್ಲಿ: M = 1 + D ÷ f = {M}×.",
  "t2t":"ದೂರದರ್ಶಕ ನಕ್ಷತ್ರವನ್ನು ದೊಡ್ಡದಾಗಿಸುವುದಿಲ್ಲ: ದೂರದ ವಸ್ತು ಕಣ್ಣಿನಲ್ಲಿ ಆವರಿಸುವ ಕೋನವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ. ಉದ್ದ ವಸ್ತು ಮಸೂರ ಮತ್ತು ಚಿಕ್ಕ ನೇತ್ರ ಮಸೂರ ದೊಡ್ಡ M ನೀಡುತ್ತವೆ.",
  "t2m":"ಸೂಕ್ಷ್ಮದರ್ಶಕದ ಎರಡೂ ಮಸೂರಗಳ ನಾಭಿದೂರ ಚಿಕ್ಕದು: ಚಿಕ್ಕ ವಸ್ತು ಮಸೂರ ಅಥವಾ ಉದ್ದ ಕೊಳವೆ ಮೊದಲ ಪ್ರತಿಬಿಂಬವನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತವೆ.",
  "t2g":"ನಾಭಿದೂರ ಕಡಿಮೆಯಾದಷ್ಟು ಭೂತಗನ್ನಡಿ ಬಲವಾಗುತ್ತದೆ; ಆದರೆ ತುಂಬಾ ಬಲವಾದ ಮಸೂರವನ್ನು ವಸ್ತುವಿಗೆ ತುಂಬಾ ಹತ್ತಿರ ಹಿಡಿಯಬೇಕು.",
  "t3t":"ಕೇಳಿ: ದೊಡ್ಡ ದೂರದರ್ಶಕಗಳ ಮಸೂರ ಅಥವಾ ದರ್ಪಣಗಳು ಏಕೆ ತುಂಬಾ ಅಗಲ? (ಹೆಚ್ಚು ಬೆಳಕನ್ನು ಸಂಗ್ರಹಿಸುತ್ತವೆ; ಮಂದ ನಕ್ಷತ್ರಗಳು ಕಾಣುತ್ತವೆ, ಸೂಕ್ಷ್ಮ ವಿವರ ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ.)",
  "t3m":"ಕೇಳಿ: ಶಾಲೆಯ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಪ್ರತಿಬಿಂಬ ಏಕೆ ತಲೆಕೆಳಗಾಗಿ ಕಾಣುತ್ತದೆ? (ವಸ್ತು ಮಸೂರ ನೈಜ, ತಲೆಕೆಳಗಾದ ಪ್ರತಿಬಿಂಬ ಉಂಟುಮಾಡುತ್ತದೆ; ನೇತ್ರ ಮಸೂರ ಅದನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ ಅಷ್ಟೆ.)",
  "t3g":"ಕೇಳಿ: ಭೂತಗನ್ನಡಿ ಕೆಲಸ ಮಾಡಲು ವಸ್ತು ಎಲ್ಲಿರಬೇಕು? (ನಾಭಿದೂರದೊಳಗೆ: ಆಗ ಪ್ರತಿಬಿಂಬ ಮಿಥ್ಯ, ನೇರ ಮತ್ತು ದೊಡ್ಡದು.)",
  "t4.micro":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅತಿ ಕಡಿಮೆ ವರ್ಧನೆಯ ವಸ್ತು ಮಸೂರದಿಂದ ಆರಂಭಿಸಿ, ಕೊಳವೆಯನ್ನು ಸ್ಲೈಡ್‌ನಿಂದ ಮೇಲಕ್ಕೆ ಸರಿಸುತ್ತಾ ಕೇಂದ್ರೀಕರಿಸಿ; ಆಗ ಮಸೂರ ಗಾಜಿಗೆ ತಾಗುವುದಿಲ್ಲ.",
  "t4.tele":"ಸುರಕ್ಷತೆ: ದೂರದರ್ಶಕ ಅಥವಾ ಬೈನಾಕ್ಯುಲರ್ ಅನ್ನು ಎಂದಿಗೂ ಸೂರ್ಯನತ್ತ ತಿರುಗಿಸಬೇಡಿ. ಕೇಂದ್ರೀಕೃತ ಸೂರ್ಯನ ಬೆಳಕು ಕ್ಷಣದಲ್ಲಿ ಕುರುಡಾಗಿಸಬಹುದು.",
  "t4.reader":"2× ರಿಂದ 6× ಭೂತಗನ್ನಡಿಗಳು ಹಿರಿಯರಿಗೆ ಸಣ್ಣ ಅಕ್ಷರ ಓದಲು ನೆರವಾಗುತ್ತವೆ; 6× ಮಸೂರದ ನಾಭಿದೂರ ಸುಮಾರು 5 cm.",
  "t4.binocular":"8×42 ಅಥವಾ 10×50 ಬೈನಾಕ್ಯುಲರ್: ಮೊದಲ ಸಂಖ್ಯೆ M, ಎರಡನೆಯದು ವಸ್ತು ಮಸೂರದ ಅಗಲ ಮಿ.ಮೀ.ನಲ್ಲಿ. ಅಶ್ರಗಗಳು ಬೆಳಕಿನ ಪಥವನ್ನು ಮಡಚಿ ಉಪಕರಣವನ್ನು ಚಿಕ್ಕದಾಗಿಸಿ, ಪ್ರತಿಬಿಂಬವನ್ನು ನೇರವಾಗಿ ತೋರಿಸುತ್ತವೆ.",
  "q1t":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: fₒ = {fo} cm, fₑ = {fe} cm ಇರುವ ದೂರದರ್ಶಕ. ಅದರ ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು?",
  "q1m":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: fₒ = {fo} cm, fₑ = {fe} cm, ಕೊಳವೆ {L} cm ಇರುವ ಸೂಕ್ಷ್ಮದರ್ಶಕ. ಅದರ ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು (D = 25 cm)?",
  "q1g":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {fe} cm ನಾಭಿದೂರದ ಭೂತಗನ್ನಡಿ, ಪ್ರತಿಬಿಂಬ 25 cm ನಲ್ಲಿ. ಅದರ ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು?",
  "q2":"ಒಂದು ದೂರದರ್ಶಕದ ವಸ್ತು ಮಸೂರದ ನಾಭಿದೂರ {fo} cm, ನೇತ್ರ ಮಸೂರದ್ದು {fe} cm. ಅದರ ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸಾಮಾನ್ಯ ಬಳಕೆಯ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ fₒ = {fo} cm, fₑ = {fe} cm, ಕೊಳವೆ {L} cm. ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ (D = 25 cm).",
  "q4":"ಒಂದು ಭೂತಗನ್ನಡಿಯ ನಾಭಿದೂರ {f} cm. ಪ್ರತಿಬಿಂಬ 25 cm ನಲ್ಲಿದ್ದರೆ ಅದರ ವರ್ಧನ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು?",
  "c.obj":"ವಸ್ತು ಮಸೂರ","c.eye":"ನೇತ್ರ ಮಸೂರ","c.img":"ಪ್ರತಿಬಿಂಬ","c.vimg":"ಕಾಣುವ ಪ್ರತಿಬಿಂಬ"
 }
},
kw:{
  en:{law:["telescope","binocular","magnifying power","angular magnification","optical instrument","compound microscope","tube length"],
    ex:{micro:["compound microscope","school lab","tube length"],tele:["astronomical","astronomer","telescope","stars","night sky"],reader:["reading magnifier","reading","newspaper","small print"],binocular:["binocular","match","stadium","bird watching"]},
    param:{fo:["objective"],fe:["eyepiece"],L:["tube"]},tb:["telescope","binocular","magnifying power","compound microscope"],
    it:["telescope","binocular"],im:["microscope"],ig:["magnifier","magnifying glass","hand lens"],wo:["objective"],we:["eyepiece"],wl:["tube"]},
  es:{law:["telescopio","prismáticos","binoculares","poder de aumento","aumento angular","instrumento óptico","microscopio compuesto"],
    ex:{micro:["microscopio compuesto","laboratorio escolar","tubo"],tele:["astronómico","astrónomo","telescopio","estrellas"],reader:["lupa de lectura","leer","periódico","letra pequeña"],binocular:["prismáticos","binoculares","partido","estadio"]},
    param:{fo:["objetivo"],fe:["ocular"]},tb:["telescopio","prismáticos","binoculares","poder de aumento","microscopio compuesto"],
    it:["telescopio","prismáticos","binoculares"],im:["microscopio"],ig:["lupa"],wo:["objetivo"],we:["ocular"],wl:["tubo"]},
  hi:{law:["दूरदर्शक","दूरबीन","द्विनेत्री","आवर्धन क्षमता","प्रकाशिक यंत्र","संयुक्त सूक्ष्मदर्शी"],
    ex:{micro:["संयुक्त सूक्ष्मदर्शी","स्कूल प्रयोगशाला","नली"],tele:["खगोल","दूरदर्शक","तारे"],reader:["पढ़ने","अख़बार","अखबार","छोटे अक्षर"],binocular:["द्विनेत्री","दूरबीन","मैच","स्टेडियम"]},
    param:{fo:["अभिदृश्यक"],fe:["नेत्रिका"],L:["नली"]},tb:["दूरदर्शक","द्विनेत्री","आवर्धन क्षमता","संयुक्त सूक्ष्मदर्शी"],
    it:["दूरदर्शक","दूरबीन","द्विनेत्री"],im:["सूक्ष्मदर्शी"],ig:["आवर्धक लेंस","आवर्धक"],wo:["अभिदृश्यक"],we:["नेत्रिका"],wl:["नली"]},
  te:{law:["దూరదర్శిని","బైనాక్యులర్","ఆవర్ధన సామర్థ్య","దృశా పరికర","సంయుక్త సూక్ష్మదర్శిని"],
    ex:{micro:["సంయుక్త సూక్ష్మదర్శిని","పాఠశాల ప్రయోగశాల","గొట్టం"],tele:["ఖగోళ","దూరదర్శిని","నక్షత్ర"],reader:["చదవడానికి","వార్తాపత్రిక","చిన్న అక్షరా"],binocular:["బైనాక్యులర్","మ్యాచ్","స్టేడియం"]},
    param:{fo:["వస్తు కటక"],fe:["నేత్ర కటక"],L:["గొట్టం"]},tb:["దూరదర్శిని","బైనాక్యులర్","ఆవర్ధన సామర్థ్య","సంయుక్త సూక్ష్మదర్శిని"],
    it:["దూరదర్శిని","బైనాక్యులర్"],im:["సూక్ష్మదర్శిని"],ig:["భూతద్ద"],wo:["వస్తు కటక"],we:["నేత్ర కటక"],wl:["గొట్టం"]},
  ta:{law:["தொலைநோக்கி","இருவிழி நோக்கி","பைனாகுலர்","உருப்பெருக்குத் திறன்","ஒளியியல் கருவி","கூட்டு நுண்ணோக்கி"],
    ex:{micro:["கூட்டு நுண்ணோக்கி","பள்ளி ஆய்வக","குழாய்"],tele:["வானியல்","தொலைநோக்கி","விண்மீன்"],reader:["படிக்க","செய்தித்தாள்","சிறிய எழுத்து"],binocular:["இருவிழி நோக்கி","பைனாகுலர்","போட்டி","அரங்க"]},
    param:{fo:["பொருளருகு"],fe:["கண்ணருகு"],L:["குழாய்"]},tb:["தொலைநோக்கி","இருவிழி நோக்கி","உருப்பெருக்குத் திறன்","கூட்டு நுண்ணோக்கி"],
    it:["தொலைநோக்கி","இருவிழி நோக்கி","பைனாகுலர்"],im:["நுண்ணோக்கி"],ig:["உருப்பெருக்கி","உருப்பெருக்கும் கண்ணாடி"],wo:["பொருளருகு"],we:["கண்ணருகு"],wl:["குழாய்"]},
  kn:{law:["ದೂರದರ್ಶಕ","ಬೈನಾಕ್ಯುಲರ್","ವರ್ಧನ ಸಾಮರ್ಥ್ಯ","ದೃಕ್ ಉಪಕರಣ","ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ"],
    ex:{micro:["ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ","ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ","ಕೊಳವೆ"],tele:["ಖಗೋಳ","ದೂರದರ್ಶಕ","ನಕ್ಷತ್ರ"],reader:["ಓದುವ","ದಿನಪತ್ರಿಕೆ","ಸಣ್ಣ ಅಕ್ಷರ"],binocular:["ಬೈನಾಕ್ಯುಲರ್","ಪಂದ್ಯ","ಕ್ರೀಡಾಂಗಣ"]},
    param:{fo:["ವಸ್ತು ಮಸೂರ"],fe:["ನೇತ್ರ ಮಸೂರ"],L:["ಕೊಳವೆ"]},tb:["ದೂರದರ್ಶಕ","ಬೈನಾಕ್ಯುಲರ್","ವರ್ಧನ ಸಾಮರ್ಥ್ಯ","ಸಂಯುಕ್ತ ಸೂಕ್ಷ್ಮದರ್ಶಕ"],
    it:["ದೂರದರ್ಶಕ","ಬೈನಾಕ್ಯುಲರ್"],im:["ಸೂಕ್ಷ್ಮದರ್ಶಕ"],ig:["ಭೂತಗನ್ನಡಿ"],wo:["ವಸ್ತು ಮಸೂರ"],we:["ನೇತ್ರ ಮಸೂರ"],wl:["ಕೊಳವೆ"]}
}
});
})(window.TB);
