// Atoms: Rutherford Scattering & the Bohr Model — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='bohr', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const IDS=['lamp','star','uv','foil'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'lamp';
const LOWS=['1','2','3','4'], lowOf=p=>LOWS.includes(String(p.low))?+p.low:2;   // unknown lower level → 2 (Balmer)
// colour of light of wavelength l (nm)
function wlCol(l){ return l<380?'#b388ff':l<440?'#7c4dff':l<490?'#2979ff':l<510?'#00bfa5':l<565?'#64dd17':l<590?'#ffd600':l<625?'#ff9100':l<=750?'#ff1744':'#ff7043'; }
function wiggle(c,x,y,a,col){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=36;i++){ const X=-36+i, Y=6*Math.sin(i*0.7); i?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke();
  c.fillStyle=col; c.beginPath(); c.moveTo(7,0); c.lineTo(-2,-6); c.lineTo(-2,6); c.closePath(); c.fill(); c.restore(); }
const PAIRS=[[2,1],[3,1],[3,2],[4,2],[5,2],[4,3],[5,3]];
TB.topic({
id:ID, subj:'phy', ord:17.7, short:"Eₙ = −13.6/n² eV",
hint:[],
route:[{re:'bohr|rutherford|gold[- ]?foil|alpha[- ]particle scattering|scattering of alpha|alpha scattering|hydrogen energy levels?|energy levels? (of|in) (a |the )?hydrogen|bohr radius|radius of (the )?(first|second|third|nth|\\d+(st|nd|rd|th)) (bohr )?orbit|[^a-z]n\\s*=\\s*\\d\\s*(to|→|->|a|hasta)\\s*n\\s*=\\s*\\d|l[aá]mina de oro|niveles de energ[ií]a del hidr', kw:'bb', s:20}],   // Bohr words beat Quantum Numbers (Balmer, Lyman, hydrogen spectrum) and Electron Configuration
formula:'Eₙ = −13.6 Z² ÷ n² eV · hf = E₂ − E₁',
params:{ n:{l:'p.n',u:'',min:2,max:8,step:1}, low:{l:'p.low',choice:LOWS}, Z:{l:'p.Z',u:'',min:1,max:3,step:1} },
examples:[
  {id:'lamp',set:{n:3,low:'2',Z:1}},
  {id:'star',set:{n:4,low:'2',Z:1}},
  {id:'uv',set:{n:2,low:'1',Z:1}},
  {id:'foil',set:{n:3,low:'1',Z:1}}
],
calc(p){ const Z=clamp(Math.round(+p.Z||1),1,3), lo=lowOf(p), hi=Math.max(clamp(Math.round(+p.n||3),2,8),lo+1);
  const Eu=-13.6*Z*Z/(hi*hi), El=-13.6*Z*Z/(lo*lo), Eph=Eu-El, lam=1240/Eph, ion=13.6*Z*Z/(lo*lo), lim=1240/ion;
  return {Z,lo,hi,Eu,El,Eph,lam,ion,lim,r:0.0529*hi*hi/Z,r1:0.0529/Z,band:lam<380?'uv':lam>750?'ir':'vis'}; },
vals(p,r,ex){ return [[tx('v.jump'),'n = '+r.hi+' → n = '+r.lo],[tx('v.Eu'),fmt(r.Eu,3)+' eV'],[tx('v.El'),fmt(r.El,3)+' eV'],[tx('v.Eph'),fmt(r.Eph,3)+' eV'],
  [tx('v.lam'),fmt(r.lam)+' nm · '+tx('b.'+r.band)],[tx('v.ser'),tx('s.'+r.lo)],[tx('v.r'),fmt(r.r,3)+' nm'],[tx('v.ion'),fmt(r.ion,2)+' eV']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', m=s=>String(s).replace(/-/g,'−'), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const Z=r.Z, z2=Z*Z, hi=r.hi, lo=r.lo, Eu=fmt(r.Eu,3), El=fmt(r.El,3), Eph=fmt(r.Eph,3), lam=fmt(r.lam);
  const atom=S('atom'+Z);
  out.push(S(['lamp','star','uv','foil'].includes(id)?id:'lamp',{atom})+' '+S(id==='star'?'between':'drop',{lo,hi}));
  out.push(S('levels'));
  const f=(n,E)=>S('lvl',{n,z:Z>1?' × '+z2:'',nn:n*n,eq:eq(-13.6*z2/(n*n),E),E:m(E)});
  out.push(S('energy',{a:f(hi,Eu),b:f(lo,El)}));
  out.push(S('photon',{Eu:m(Eu),El:m(El),e1:eq(pr(Eu)-pr(El),Eph),Eph,e2:eq(1240/pr(Eph),lam),lam,band:S(r.band==='uv'?'bUV':r.band==='ir'?'bIR':'bVIS')})+(id==='star'?' '+S('absorb'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  return [tx('t1',{hi:r.hi,lo:r.lo,E:fmt(r.Eph,3),L:fmt(r.lam),band:tx('b.'+r.band)}),
    tx('t2',{hi:r.hi,lo:r.lo,Eu:fmt(r.Eu,3),El:fmt(r.El,3),ser:tx('s.'+r.lo),lim:fmt(r.lim)}),
    tx('t3'), tx('t4.'+id,{r1:fmt(r.r1,4)}), tx('t5',{n:r.hi,r:fmt(r.r,3),E:fmt(r.Eu,3),v:fmt(2.18*r.Z/r.hi,3)}), tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, col=wlCol(r.lam), P=3.2, u=done?1:(t%P)/P;
  const dark=id==='star'||id==='uv';
  if(dark){ sky(c,W,H,'#050a1c','#121b3e'); c.fillStyle='#fff'; for(let i=0;i<46;i++){ c.globalAlpha=0.35+0.5*((i*37)%10)/10; c.fillRect((i*97)%500,(i*53)%520,2,2); } c.globalAlpha=1; }
  else sky(c,W,H);
  const cx=245, cy=300;
  if(id==='foil'){
    // Rutherford: alpha particles at a thin gold foil; most pass, a few swing wide, one in thousands bounces back
    c.fillStyle='#ffca28'; c.fillRect(300,120,10,360); c.fillStyle='#f57f17'; c.beginPath(); c.arc(305,300,6,0,7); c.fill();
    c.fillStyle='#546e7a'; rr(c,22,262,46,76,8); c.fill(); label(c,'α',45,300,'#fff',16);
    const bs=[-150,-90,-45,-20,0,20,45,90,150];
    bs.forEach((b,k)=>{ const th=b===0?Math.PI:2*Math.atan(14/Math.abs(b)), sg=b<0?-1:1, y0=300+b;
      const ex2=305+240*Math.cos(th), ey2=y0+sg*240*Math.sin(th);
      c.strokeStyle=THEME.path; c.lineWidth=1.5; c.beginPath(); c.moveTo(70,y0); c.lineTo(305,y0); c.lineTo(clamp(ex2,30,495),clamp(ey2,90,520)); c.stroke();
      const f=done?0.75:((t*0.35+k*0.11)%1), d=f*480; let x,y;
      if(d<235){ x=70+d; y=y0; } else { const e=d-235; x=305+e*Math.cos(th); y=y0+sg*e*Math.sin(th); }
      if(x>20&&x<500&&y>90&&y<525){ c.fillStyle=THEME.force; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } });
    label(c,tx('c.foil'),305,104,ink,14); label(c,tx('c.alpha'),70,360,THEME.force,13,'left'); label(c,tx('c.nuc'),330,330,THEME.gold,13,'left');
  } else {
    if(id==='lamp'){ c.fillStyle='rgba(120,144,156,0.35)'; rr(c,60,72,370,34,16); c.fill(); c.save(); c.globalAlpha=0.55+0.35*Math.sin(done?0:t*5); c.fillStyle=r.band==='vis'?col:'#b39ddb'; rr(c,74,78,342,22,11); c.fill(); c.restore();
      c.fillStyle='#78909c'; c.fillRect(46,80,18,18); c.fillRect(426,80,18,18); }
    if(id==='star'){ const g=c.createRadialGradient(440,500,4,440,500,70); g.addColorStop(0,'#fff8e1'); g.addColorStop(0.4,'#ffe082'); g.addColorStop(1,'rgba(255,224,130,0)'); c.fillStyle=g; c.beginPath(); c.arc(440,500,70,0,7); c.fill(); }
    if(id==='uv'){ c.fillStyle='#ffb300'; c.beginPath(); c.arc(40,500,46,0,7); c.fill(); c.strokeStyle='#b388ff'; c.lineWidth=3; for(let k=0;k<5;k++){ const a=-1.4+k*0.3; c.beginPath(); c.moveTo(40+56*Math.cos(a),500+56*Math.sin(a)); c.lineTo(40+90*Math.cos(a),500+90*Math.sin(a)); c.stroke(); } }
    // orbits: radius ∝ n² (scaled so the largest shown fits)
    const N=Math.max(r.hi,4), R=k=>24+166*(k*k)/(N*N);
    for(let k=1;k<=N;k++){ const hl=k===r.hi?THEME.vel:k===r.lo?THEME.good:null; c.save(); if(!hl) c.setLineDash([4,6]); c.strokeStyle=hl||THEME.muted; c.lineWidth=hl?2.5:1; c.beginPath(); c.arc(cx,cy,R(k),0,7); c.stroke(); c.restore(); }
    c.fillStyle='#e53935'; c.beginPath(); c.arc(cx,cy,10,0,7); c.fill();
    // electron: circles on n = hi, jumps in to n = lo and a photon leaves
    const ang=done?-0.7:(t*1.3)%(2*Math.PI), jf=clamp((u-0.55)/0.15,0,1), Re=R(r.hi)+(R(r.lo)-R(r.hi))*jf;
    const ex1=cx+Re*Math.cos(ang), ey1=cy+Re*Math.sin(ang);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(ex1,ey1,7,0,7); c.fill();
    const pf=done?0.6:clamp((u-0.6)/0.4,0,1);
    if(pf>0){ const d=R(r.lo)+20+pf*200, px=cx+d*Math.cos(ang), py=cy+d*Math.sin(ang); if(px>30&&px<490&&py>60&&py<525) wiggle(c,px,py,ang,col); }
    label(c,'n = '+r.hi,cx,cy-R(r.hi)-14,THEME.vel,14);
    label(c,'n = '+r.lo,cx,cy+R(r.lo)+16,THEME.good,13);
  }
  label(c,tx('c.ex.'+id),245,40,ink,15);
  // energy-level diagram (right panel)
  const x0=520, yOf=k=>440-270*(1-1/(k*k));
  c.fillStyle=THEME.panel; rr(c,x0,108,420,422,12); c.fill();
  label(c,tx('c.levels'),540,132,THEME.muted,13,'left');
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(600,170); c.lineTo(900,170); c.stroke(); c.restore();
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='middle'; c.fillText('E = 0',906,166);
  for(let k=1;k<=8;k++){ const y=yOf(k), hl=k===r.hi?THEME.vel:k===r.lo?THEME.good:null; c.strokeStyle=hl||THEME.muted; c.lineWidth=hl?3:1.2; c.beginPath(); c.moveTo(600,y); c.lineTo(900,y); c.stroke();
    if(k<=3||hl){ c.fillStyle=hl||THEME.muted; c.fillText('n = '+k,536,y); } }
  c.restore();
  label(c,fmt(r.Eu,2)+' eV',860,yOf(r.hi)-13,THEME.vel,12);
  label(c,fmt(r.El,2)+' eV',860,yOf(r.lo)+14,THEME.good,12);
  const ya=yOf(r.hi), yb=yOf(r.lo); arrow(c,690,ya,690,yb,col,null,4);
  if(!done){ const f=(t*0.6)%1; c.fillStyle=THEME.gold; c.beginPath(); c.arc(690,ya+(yb-ya)*f,5,0,7); c.fill(); }
  wiggle(c,740,(ya+yb)/2,0,col);
  c.fillStyle=col; c.fillRect(904,124,18,18);
  label(c,'λ = '+fmt(r.lam)+' nm',896,133,ink,15,'right');
  // spectrum strip: visible 380–750 nm, the line marked; UV / IR shown by an arrow tag
  const sx0=560, sx1=900, sy=476; const g=c.createLinearGradient(sx0,0,sx1,0);
  [['#7c4dff',0],['#2979ff',0.2],['#00bfa5',0.32],['#64dd17',0.42],['#ffd600',0.55],['#ff9100',0.65],['#ff1744',0.85],['#b71c1c',1]].forEach(([cc,s])=>g.addColorStop(s,cc));
  c.fillStyle=g; c.fillRect(sx0,sy,sx1-sx0,16);
  if(r.band==='vis'){ const x=sx0+(sx1-sx0)*(r.lam-380)/370; c.fillStyle='#fff'; c.fillRect(x-2,sy-6,4,28); c.strokeStyle='#000'; c.lineWidth=1; c.strokeRect(x-2,sy-6,4,28); }
  else label(c,r.band==='uv'?'◀ '+tx('c.uv'):tx('c.ir')+' ▶',r.band==='uv'?sx0:sx1,sy+34,r.band==='uv'?'#b388ff':'#ff7043',12,r.band==='uv'?'left':'right');
  readout(c,['Eₙ = −13.6 × '+r.Z+'² ÷ n² eV','ΔE = '+fmt(r.Eph,3)+' eV','λ = 1240 ÷ ΔE = '+fmt(r.lam)+' nm'],x0,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{Z:r.Z,hi:r.hi,lo:r.lo}),steps:['ΔE = 13.6 Z² (1/n₁² − 1/n₂²) eV',`ΔE = 13.6 × ${r.Z}² × (1/${r.lo}² − 1/${r.hi}²) = ${fmt(r.Eph,3)} eV`,`λ = 1240 ÷ ${fmt(r.Eph,3)} = ${fmt(r.lam)} nm`],ans:'ΔE = '+fmt(r.Eph,3)+' eV · λ = '+fmt(r.lam)+' nm'};
  const n2=pick([2,3,4,5]); const q2={q:tx('q2',{n:n2}),steps:['Eₙ = −13.6 ÷ n² eV',`E = −13.6 ÷ ${n2}² = −13.6 ÷ ${n2*n2}`],ans:'E = '+fmt(-13.6/(n2*n2),3)+' eV'};
  const n3=pick([2,3,4,5]); const q3={q:tx('q3',{n:n3}),steps:['rₙ = r₁ × n²',`r = 0.0529 × ${n3}² = 0.0529 × ${n3*n3}`],ans:'r = '+fmt(0.0529*n3*n3,3)+' nm'};
  const pr=pick(PAIRS), E4=13.6*(1/(pr[1]*pr[1])-1/(pr[0]*pr[0]));
  const q4={q:tx('q4',{a:pr[0],b:pr[1]}),steps:[`ΔE = 13.6 × (1/${pr[1]}² − 1/${pr[0]}²) = ${fmt(E4,3)} eV`,`λ = 1240 ÷ ${fmt(E4,3)}`,tx('s4',{ser:tx('s.'+pr[1])})],ans:'λ = '+fmt(1240/E4)+' nm · '+tx('s.'+pr[1])};
  const n5=pick([2,3,4,5]);
  const q5={q:tx('q5',{n:n5}),steps:['rₙ = 0.0529 n² ÷ Z nm,  Eₙ = −13.6 Z² ÷ n² eV',`r = 0.0529 × ${n5}² = ${fmt(0.0529*n5*n5,3)} nm`,`E = −13.6 ÷ ${n5*n5} = ${fmt(-13.6/(n5*n5),3)} eV`],ans:`r = ${fmt(0.0529*n5*n5,3)} nm, E = ${fmt(-13.6/(n5*n5),3)} eV`};
  const [Z6,n6]=pick([[1,1],[1,2],[2,1],[2,3],[3,2],[1,3]]);
  const q6={q:tx('q6',{Z:Z6,n:n6}),steps:['vₙ = 2.18 × 10⁶ × Z ÷ n m/s',`v = 2.18 × 10⁶ × ${Z6} ÷ ${n6}`,tx('s6')],ans:`v = ${fmt(2.18*Z6/n6,3)} × 10⁶ m/s`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW||{}, use=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  const zm=q.match(/[^a-z]z\s*=\s*([123])(?!\d)/); let Z=zm?+zm[1]:x.has(q,K.he||[])?2:x.has(q,K.li||[])?3:0;
  if(Z){ setP('Z',Z,'Z = '+Z); if(zm) use(Z); }
  let lv=[...q.matchAll(/(?:^|[^a-z])n\s*[=:]?\s*(\d)(?!\d)/g)].map(m=>+m[1]).filter(v=>v>=1&&v<=8);
  if(lv.length<2){ const m=q.match(/(?:^|[^\d.])(\d)\s*(?:to|→|->|a|hasta|से|నుండి|இலிருந்து|ರಿಂದ)\s*(\d)(?![\d.])/); if(m) lv=[+m[1],+m[2]]; }
  const ser=[['ly',1],['ba',2],['pa',3],['br',4]].find(([g])=>x.has(q,K[g]||[]));
  if(lv.length>=2&&lv[0]!==lv[1]){ const hi=Math.max(lv[0],lv[1]), lo=Math.min(lv[0],lv[1]); use(lv[0]); use(lv[1]);
    if(lo<=4){ setP('low',String(lo),'n = '+hi+' → n = '+lo); setP('n',Math.max(hi,lo+1),'n = '+hi); } }
  else { if(ser) setP('low',String(ser[1]),tx('s.'+ser[1])); if(lv.length===1&&lv[0]>=2){ use(lv[0]); setP('n',lv[0],'n = '+lv[0]); } }
},
tests:[
  ["en","Bohr model: hydrogen discharge tube in the school lab, electron drops from n = 3 to n = 2","lamp",{"n":3,"low":"2"}],
  ["en","Bohr energy levels and dark lines in starlight: n = 4 to n = 2","star",{"n":4,"low":"2"}],
  ["en","Lyman series in the Bohr model, n = 2 to n = 1, seen by a space telescope","uv",{"n":2,"low":"1"}],
  ["en","Rutherford gold foil experiment with alpha particles, Z = 1","foil",{"Z":1}],
  ["en","Bohr model of the He+ ion in a discharge tube: n = 4 to n = 3","lamp",{"n":4,"low":"3","Z":2}],
  ["es","modelo de Bohr: tubo de descarga de hidrógeno en el laboratorio escolar, de n = 3 a n = 2","lamp",{"n":3,"low":"2"}],
  ["es","experimento de Rutherford con lámina de oro y partículas alfa","foil",{}],
  ["hi","बोर मॉडल: तारों के प्रकाश में काली रेखाएँ, n = 4 से n = 2","star",{"n":4,"low":"2"}],
  ["te","బోర్ నమూనా: లైమన్ శ్రేణి, n = 2 నుండి n = 1, అంతరిక్ష దూరదర్శిని","uv",{"n":2,"low":"1"}],
  ["ta","ரூதர்ஃபோர்டு தங்கத் தகடு சோதனை, ஆல்ஃபா துகள்கள்","foil",{}],
  ["kn","ಬೋರ್ ಮಾದರಿ: ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಹೈಡ್ರೋಜನ್ ವಿಸರ್ಜನ ನಳಿಕೆ, n = 3 ರಿಂದ n = 2","lamp",{"n":3,"low":"2"}]
],
i18n:{
 en:{
  "sw.atom1":"hydrogen (1 electron)","sw.atom2":"helium that has lost one electron (He⁺)","sw.atom3":"lithium that has lost two electrons (Li²⁺)","sw.lamp":"A school lamp makes {atom} glow.","sw.star":"Starlight passes through {atom} in a star's outer layer.","sw.uv":"A space telescope studies ultraviolet light from {atom}.","sw.foil":"Rutherford fired alpha particles at gold foil and found that an atom is mostly empty, with a tiny nucleus. Here we look at {atom}.","sw.between":"Its electron can jump between level {lo} and level {hi}.","sw.drop":"Its electron jumps from level {hi} down to level {lo}.","sw.levels":"The electron may only sit on certain <b>energy levels</b>, like rungs of a ladder (n = 1, 2, 3…). Dropping a rung, it gives out one <b>photon</b> (packet of light) carrying exactly the difference.","sw.lvl":"level {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"Energy of {a}; {b} (eV, electron-volts: tiny energy units; minus means held by the atom).","sw.photon":"Photon = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, so its wavelength = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (billionths of a metre): {band}","sw.bUV":"<b>ultraviolet</b>, too violet to see.","sw.bIR":"<b>infrared</b>, too red to see.","sw.bVIS":"<b>visible</b> light.","sw.absorb":"Climbing back up, the cool gas <b>absorbs</b> this same wavelength, leaving a dark line in starlight.","sw.try":"Try it: change the upper level and watch the line jump to a new colour in the spectrum.",
  "name":"Atoms: Rutherford & the Bohr Model",
  "fsub":"the electron of a hydrogen-like atom can only sit in levels Eₙ = −13.6 Z²/n² eV with orbit radius rₙ = 0.0529 n²/Z nm; a jump down gives one photon, hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"Rutherford's gold-foil experiment showed a tiny, heavy, positive nucleus. Bohr then said the electron moves only in certain orbits with fixed energies. It gives out light only when it jumps from a higher level to a lower one, so each element shows its own set of sharp lines.",
  "p.n":"upper level n₂","p.low":"lower level n₁","p.Z":"atomic number Z (1 = hydrogen)",
  "ex.lamp":"💡 Hydrogen lamp (school lab)","ex.star":"✨ Dark lines in starlight","ex.uv":"🛰️ Ultraviolet lines (space telescope)","ex.foil":"🥇 Rutherford's gold foil",
  "v.jump":"jump","v.Eu":"energy of the upper level","v.El":"energy of the lower level","v.Eph":"photon energy","v.lam":"wavelength","v.ser":"series","v.r":"radius of the upper orbit","v.ion":"energy to ionise from the lower level",
  "s.1":"Lyman series","s.2":"Balmer series","s.3":"Paschen series","s.4":"Brackett series",
  "b.uv":"ultraviolet","b.vis":"visible","b.ir":"infrared",
  "t1":"The electron drops from n = {hi} to n = {lo} and gives out one photon of {E} eV: λ = 1240 ÷ {E} = {L} nm, {band} light.",
  "t2":"The levels are E = {Eu} eV at n = {hi} and {El} eV at n = {lo}. Higher levels crowd together, so the lines of the {ser} bunch up towards its limit, {lim} nm.",
  "t3":"Ask: why does a hydrogen lamp give a few sharp colours and not a full rainbow? (Only jumps between fixed levels are allowed.)",
  "t4.lamp":"A school hydrogen discharge tube glows pink-red: most of its light is the n = 3 → 2 line at 656 nm. A diffraction grating splits it into separate coloured lines.",
  "t4.star":"Cooler hydrogen in a star's outer layer absorbs these same wavelengths, leaving dark lines in starlight. That is how we know stars are mostly hydrogen.",
  "t4.uv":"Jumps down to n = 1 (Lyman series) all give ultraviolet light, below 122 nm. Air absorbs it, so these lines are studied with telescopes in space.",
  "t4.foil":"Rutherford fired alpha particles at thin gold foil. Most went straight through, a few swung wide and about 1 in 8000 bounced back. So the atom is mostly empty: the nucleus is about 10⁻¹⁵ m across, while orbit n = 1 here is {r1} nm.",
  "q1":"On the board: in an atom with Z = {Z}, the electron drops from n = {hi} to n = {lo}. Find the photon energy and the wavelength.",
  "q2":"Find the energy of the electron in level n = {n} of hydrogen.",
  "q3":"Find the radius of orbit n = {n} in hydrogen (r₁ = 0.0529 nm).",
  "q4":"In hydrogen an electron drops from n = {a} to n = {b}. Find the wavelength of the light and name the series.",
  "s4":"lower level decides the series: {ser}",
  "c.foil":"gold foil","c.alpha":"alpha particles","c.nuc":"nucleus","c.levels":"energy levels","c.uv":"ultraviolet","c.ir":"infrared",
  "c.ex.lamp":"hydrogen lamp","c.ex.star":"starlight","c.ex.uv":"ultraviolet lines","c.ex.foil":"gold foil experiment",
  "t5":"Orbit n = {n}: radius rₙ = 0.0529 n² ÷ Z nm = {r} nm, energy Eₙ = −13.6 Z² ÷ n² eV = {E} eV, speed vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s. Higher orbits are bigger, slower and less tightly bound.",
  "t6":"Limits of the Bohr model: it works only for one-electron atoms (H, He⁺, Li²⁺); it cannot give the brightness of the lines or their fine splitting; and it mixes circular orbits with a quantum rule it cannot explain. De Broglie's waves (2πr = nλ) explain the rule, and quantum mechanics replaced the model.",
  "q5":"Find the radius and the energy of the electron in the n = {n} orbit of a hydrogen atom.",
  "q6":"Find the speed of the electron in orbit n = {n} of a one-electron ion with Z = {Z}.",
  "s6":"Bohr's model holds for one-electron atoms only, so it can be used here"
 },
 es:{
  "sw.atom1":"hidrógeno (1 electrón)","sw.atom2":"helio que ha perdido un electrón (He⁺)","sw.atom3":"litio que ha perdido dos electrones (Li²⁺)","sw.lamp":"Una lámpara de la escuela hace brillar {atom}.","sw.star":"La luz de una estrella atraviesa {atom} en su capa exterior.","sw.uv":"Un telescopio espacial estudia la luz ultravioleta de {atom}.","sw.foil":"Rutherford lanzó partículas alfa contra una lámina de oro y vio que el átomo está casi vacío, con un núcleo diminuto. Aquí miramos {atom}.","sw.between":"Su electrón puede saltar entre el nivel {lo} y el nivel {hi}.","sw.drop":"Su electrón salta del nivel {hi} al nivel {lo}.","sw.levels":"El electrón solo puede estar en ciertos <b>niveles de energía</b>, como los peldaños de una escalera (n = 1, 2, 3…). Al bajar un peldaño suelta un <b>fotón</b> (paquete de luz) con justo la diferencia.","sw.lvl":"nivel {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"Energía del {a}; {b} (eV, electronvoltios: unidades de energía diminutas; el signo menos indica que el átomo lo retiene).","sw.photon":"Fotón = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, así que su longitud de onda = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (milmillonésimas de metro): {band}","sw.bUV":"<b>ultravioleta</b>, demasiado violeta para verse.","sw.bIR":"<b>infrarrojo</b>, demasiado rojo para verse.","sw.bVIS":"luz <b>visible</b>.","sw.absorb":"Al volver a subir, el gas frío <b>absorbe</b> esa misma longitud de onda y deja una línea oscura en la luz de la estrella.","sw.try":"Pruébalo: cambia el nivel superior y mira cómo la línea salta a un color nuevo del espectro.",
  "name":"Átomos: Rutherford y el modelo de Bohr",
  "fsub":"el electrón de un átomo hidrogenoide solo ocupa niveles Eₙ = −13,6 Z²/n² eV con radio de órbita rₙ = 0,0529 n²/Z nm; al bajar de nivel emite un fotón, hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"El experimento de la lámina de oro de Rutherford mostró un núcleo diminuto, pesado y positivo. Bohr propuso que el electrón solo gira en ciertas órbitas de energía fija. Emite luz solo al saltar de un nivel alto a uno bajo, por eso cada elemento muestra sus propias líneas nítidas.",
  "p.n":"nivel superior n₂","p.low":"nivel inferior n₁","p.Z":"número atómico Z (1 = hidrógeno)",
  "ex.lamp":"💡 Lámpara de hidrógeno (laboratorio escolar)","ex.star":"✨ Líneas oscuras en la luz de las estrellas","ex.uv":"🛰️ Líneas ultravioletas (telescopio espacial)","ex.foil":"🥇 Lámina de oro de Rutherford",
  "v.jump":"salto","v.Eu":"energía del nivel superior","v.El":"energía del nivel inferior","v.Eph":"energía del fotón","v.lam":"longitud de onda","v.ser":"serie","v.r":"radio de la órbita superior","v.ion":"energía para ionizar desde el nivel inferior",
  "s.1":"serie de Lyman","s.2":"serie de Balmer","s.3":"serie de Paschen","s.4":"serie de Brackett",
  "b.uv":"ultravioleta","b.vis":"visible","b.ir":"infrarroja",
  "t1":"El electrón baja de n = {hi} a n = {lo} y emite un fotón de {E} eV: λ = 1240 ÷ {E} = {L} nm, luz {band}.",
  "t2":"Los niveles valen E = {Eu} eV en n = {hi} y {El} eV en n = {lo}. Los niveles altos se juntan, así que las líneas de la {ser} se amontonan hacia su límite, {lim} nm.",
  "t3":"Pregunta: ¿por qué una lámpara de hidrógeno da unos pocos colores nítidos y no un arcoíris completo? (Solo se permiten saltos entre niveles fijos.)",
  "t4.lamp":"Un tubo de descarga de hidrógeno del laboratorio brilla rojo rosado: casi toda su luz es la línea n = 3 → 2 de 656 nm. Una red de difracción la separa en líneas de colores.",
  "t4.star":"El hidrógeno más frío de la capa exterior de una estrella absorbe esas mismas longitudes de onda y deja líneas oscuras en su luz. Así sabemos que las estrellas son sobre todo hidrógeno.",
  "t4.uv":"Los saltos hasta n = 1 (serie de Lyman) dan luz ultravioleta, por debajo de 122 nm. El aire la absorbe, por eso estas líneas se estudian con telescopios espaciales.",
  "t4.foil":"Rutherford lanzó partículas alfa contra una lámina fina de oro. Casi todas pasaron rectas, unas pocas se desviaron mucho y cerca de 1 de cada 8000 rebotó. El átomo está casi vacío: el núcleo mide unos 10⁻¹⁵ m, y la órbita n = 1 aquí mide {r1} nm.",
  "q1":"En la pizarra: en un átomo con Z = {Z}, el electrón baja de n = {hi} a n = {lo}. Halla la energía del fotón y la longitud de onda.",
  "q2":"Halla la energía del electrón en el nivel n = {n} del hidrógeno.",
  "q3":"Halla el radio de la órbita n = {n} del hidrógeno (r₁ = 0,0529 nm).",
  "q4":"En el hidrógeno un electrón baja de n = {a} a n = {b}. Halla la longitud de onda de la luz y di de qué serie es.",
  "s4":"el nivel inferior fija la serie: {ser}",
  "c.foil":"lámina de oro","c.alpha":"partículas alfa","c.nuc":"núcleo","c.levels":"niveles de energía","c.uv":"ultravioleta","c.ir":"infrarrojo",
  "c.ex.lamp":"lámpara de hidrógeno","c.ex.star":"luz de estrellas","c.ex.uv":"líneas ultravioletas","c.ex.foil":"experimento de la lámina de oro",
  "t5":"Órbita n = {n}: radio rₙ = 0.0529 n² ÷ Z nm = {r} nm, energía Eₙ = −13.6 Z² ÷ n² eV = {E} eV, rapidez vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s. Las órbitas altas son más grandes, más lentas y menos ligadas.",
  "t6":"Límites del modelo de Bohr: solo vale para átomos de un electrón (H, He⁺, Li²⁺); no da el brillo de las líneas ni su desdoblamiento fino; y mezcla órbitas circulares con una regla cuántica que no explica. Las ondas de De Broglie (2πr = nλ) explican la regla, y la mecánica cuántica sustituyó al modelo.",
  "q5":"Halla el radio y la energía del electrón en la órbita n = {n} de un átomo de hidrógeno.",
  "q6":"Halla la rapidez del electrón en la órbita n = {n} de un ion de un electrón con Z = {Z}.",
  "s6":"el modelo de Bohr vale solo para átomos de un electrón, así que aquí se puede usar"
 },
 hi:{
  "sw.atom1":"हाइड्रोजन (1 इलेक्ट्रॉन)","sw.atom2":"एक इलेक्ट्रॉन खो चुका हीलियम (He⁺)","sw.atom3":"दो इलेक्ट्रॉन खो चुका लीथियम (Li²⁺)","sw.lamp":"स्कूल का एक लैंप इसे चमकाता है: {atom}।","sw.star":"तारे की रोशनी उसकी बाहरी परत में से गुज़रती है, जिसमें है: {atom}।","sw.uv":"एक अंतरिक्ष दूरबीन इसकी पराबैंगनी रोशनी का अध्ययन करती है: {atom}।","sw.foil":"रदरफोर्ड ने सोने की पन्नी पर ऐल्फ़ा कण दागे और पाया कि परमाणु ज़्यादातर ख़ाली है, जिसमें एक बहुत छोटा नाभिक है। यहाँ हम देखते हैं: {atom}।","sw.between":"इसका इलेक्ट्रॉन स्तर {lo} और स्तर {hi} के बीच कूद सकता है।","sw.drop":"इसका इलेक्ट्रॉन नीचे कूदता है: स्तर {hi} → स्तर {lo}।","sw.levels":"इलेक्ट्रॉन केवल कुछ निश्चित <b>ऊर्जा स्तरों</b> पर ही रह सकता है, सीढ़ी के डंडों की तरह (n = 1, 2, 3…)। एक डंडा नीचे उतरने पर वह एक <b>फ़ोटॉन</b> (प्रकाश का पैकेट) छोड़ता है, जिसमें ठीक उतना अंतर होता है।","sw.lvl":"स्तर {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"ऊर्जा, {a}; {b} (eV, इलेक्ट्रॉन-वोल्ट: ऊर्जा की बहुत छोटी इकाई; ऋण चिह्न का अर्थ है कि परमाणु उसे पकड़े हुए है)।","sw.photon":"फ़ोटॉन = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, इसलिए उसकी तरंगदैर्ध्य = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (मीटर का अरबवाँ भाग): {band}","sw.bUV":"<b>पराबैंगनी</b>, देखने के लिए बहुत बैंगनी।","sw.bIR":"<b>अवरक्त</b>, देखने के लिए बहुत लाल।","sw.bVIS":"<b>दृश्य</b> प्रकाश।","sw.absorb":"वापस ऊपर चढ़ते समय ठंडी गैस इसी तरंगदैर्ध्य को <b>अवशोषित</b> करती है, जिससे तारे की रोशनी में एक काली रेखा बनती है।","sw.try":"करके देखें: ऊपरी स्तर बदलें और रेखा को स्पेक्ट्रम में नए रंग पर कूदते देखें।",
  "name":"परमाणु: रदरफोर्ड और बोर मॉडल",
  "fsub":"हाइड्रोजन जैसे परमाणु का इलेक्ट्रॉन केवल ऊर्जा स्तरों Eₙ = −13.6 Z²/n² eV पर रहता है, कक्षा की त्रिज्या rₙ = 0.0529 n²/Z nm; नीचे कूदने पर एक फोटॉन निकलता है, hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"रदरफोर्ड के सोने की पन्नी प्रयोग ने एक बहुत छोटा, भारी, धनावेशित नाभिक दिखाया। फिर बोर ने कहा कि इलेक्ट्रॉन केवल कुछ निश्चित ऊर्जा वाली कक्षाओं में घूमता है। वह ऊँचे स्तर से नीचे स्तर पर कूदने पर ही प्रकाश देता है, इसलिए हर तत्व की अपनी तीखी रेखाएँ होती हैं।",
  "p.n":"ऊपरी स्तर n₂","p.low":"निचला स्तर n₁","p.Z":"परमाणु क्रमांक Z (1 = हाइड्रोजन)",
  "ex.lamp":"💡 हाइड्रोजन लैंप (विद्यालय प्रयोगशाला)","ex.star":"✨ तारों के प्रकाश में काली रेखाएँ","ex.uv":"🛰️ पराबैंगनी रेखाएँ (अंतरिक्ष दूरबीन)","ex.foil":"🥇 रदरफोर्ड की सोने की पन्नी",
  "v.jump":"छलांग","v.Eu":"ऊपरी स्तर की ऊर्जा","v.El":"निचले स्तर की ऊर्जा","v.Eph":"फोटॉन की ऊर्जा","v.lam":"तरंगदैर्ध्य","v.ser":"श्रेणी","v.r":"ऊपरी कक्षा की त्रिज्या","v.ion":"निचले स्तर से आयनन ऊर्जा",
  "s.1":"लाइमन श्रेणी","s.2":"बामर श्रेणी","s.3":"पाशन श्रेणी","s.4":"ब्रैकेट श्रेणी",
  "b.uv":"पराबैंगनी","b.vis":"दृश्य","b.ir":"अवरक्त",
  "t1":"इलेक्ट्रॉन n = {hi} से n = {lo} पर गिरता है और {E} eV का एक फोटॉन देता है: λ = 1240 ÷ {E} = {L} nm, {band} प्रकाश।",
  "t2":"n = {hi} पर ऊर्जा E = {Eu} eV और n = {lo} पर {El} eV है। ऊँचे स्तर पास-पास आ जाते हैं, इसलिए {ser} की रेखाएँ अपनी सीमा {lim} nm की ओर सिमट जाती हैं।",
  "t3":"पूछिए: हाइड्रोजन लैंप पूरा इंद्रधनुष क्यों नहीं, बस कुछ तीखे रंग क्यों देता है? (केवल निश्चित स्तरों के बीच छलांग संभव है।)",
  "t4.lamp":"विद्यालय का हाइड्रोजन विसर्जन नलिका गुलाबी-लाल चमकती है: उसका अधिकतर प्रकाश n = 3 → 2 की 656 nm रेखा है। विवर्तन ग्रेटिंग इसे अलग रंगीन रेखाओं में बाँट देती है।",
  "t4.star":"तारे की बाहरी परत की ठंडी हाइड्रोजन यही तरंगदैर्ध्य सोख लेती है, जिससे तारों के प्रकाश में काली रेखाएँ बनती हैं। इसी से पता चलता है कि तारे अधिकतर हाइड्रोजन से बने हैं।",
  "t4.uv":"n = 1 पर आने वाली छलांगें (लाइमन श्रेणी) 122 nm से कम का पराबैंगनी प्रकाश देती हैं। हवा इसे सोख लेती है, इसलिए इन्हें अंतरिक्ष दूरबीनों से देखा जाता है।",
  "t4.foil":"रदरफोर्ड ने पतली सोने की पन्नी पर अल्फा कण दागे। अधिकतर सीधे निकल गए, कुछ बहुत मुड़े और लगभग 8000 में से 1 वापस लौटा। परमाणु अधिकतर खाली है: नाभिक लगभग 10⁻¹⁵ m का है, जबकि यहाँ कक्षा n = 1 की त्रिज्या {r1} nm है।",
  "q1":"बोर्ड पर: Z = {Z} वाले परमाणु में इलेक्ट्रॉन n = {hi} से n = {lo} पर गिरता है। फोटॉन की ऊर्जा और तरंगदैर्ध्य ज्ञात करें।",
  "q2":"हाइड्रोजन के स्तर n = {n} में इलेक्ट्रॉन की ऊर्जा ज्ञात करें।",
  "q3":"हाइड्रोजन में कक्षा n = {n} की त्रिज्या ज्ञात करें (r₁ = 0.0529 nm)।",
  "q4":"हाइड्रोजन में इलेक्ट्रॉन n = {a} से n = {b} पर गिरता है। प्रकाश की तरंगदैर्ध्य ज्ञात करें और श्रेणी का नाम बताएँ।",
  "s4":"निचला स्तर श्रेणी तय करता है: {ser}",
  "c.foil":"सोने की पन्नी","c.alpha":"अल्फा कण","c.nuc":"नाभिक","c.levels":"ऊर्जा स्तर","c.uv":"पराबैंगनी","c.ir":"अवरक्त",
  "c.ex.lamp":"हाइड्रोजन लैंप","c.ex.star":"तारों का प्रकाश","c.ex.uv":"पराबैंगनी रेखाएँ","c.ex.foil":"सोने की पन्नी प्रयोग",
  "t5":"कक्षा n = {n}: त्रिज्या rₙ = 0.0529 n² ÷ Z nm = {r} nm, ऊर्जा Eₙ = −13.6 Z² ÷ n² eV = {E} eV, चाल vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s। ऊँची कक्षाएँ बड़ी, धीमी और कम बँधी होती हैं।",
  "t6":"बोर मॉडल की सीमाएँ: यह केवल एक-इलेक्ट्रॉन परमाणुओं (H, He⁺, Li²⁺) पर लागू होता है; यह रेखाओं की चमक और उनका सूक्ष्म विभाजन नहीं बता पाता; और यह वृत्तीय कक्षाओं को एक ऐसे क्वांटम नियम से जोड़ता है जिसे यह समझा नहीं पाता। दे ब्रॉग्ली तरंगें (2πr = nλ) नियम समझाती हैं, और क्वांटम यांत्रिकी ने इस मॉडल की जगह ली।",
  "q5":"हाइड्रोजन परमाणु की n = {n} कक्षा में इलेक्ट्रॉन की त्रिज्या और ऊर्जा ज्ञात कीजिए।",
  "q6":"Z = {Z} वाले एक-इलेक्ट्रॉन आयन की कक्षा n = {n} में इलेक्ट्रॉन की चाल ज्ञात कीजिए।",
  "s6":"बोर मॉडल केवल एक-इलेक्ट्रॉन परमाणुओं पर लागू होता है, इसलिए यहाँ इसका उपयोग हो सकता है"
 },
 te:{
  "sw.atom1":"హైడ్రోజన్ (1 ఎలక్ట్రాన్)","sw.atom2":"ఒక ఎలక్ట్రాన్ కోల్పోయిన హీలియం (He⁺)","sw.atom3":"రెండు ఎలక్ట్రాన్లు కోల్పోయిన లిథియం (Li²⁺)","sw.lamp":"బడిలోని ఒక దీపం వెలిగించేది: {atom}.","sw.star":"నక్షత్ర కాంతి దాని బయటి పొర గుండా వెళ్తుంది, అందులో ఉన్నది: {atom}.","sw.uv":"ఒక అంతరిక్ష దూరదర్శిని అతినీలలోహిత కాంతిని అధ్యయనం చేస్తుంది, దాని మూలం: {atom}.","sw.foil":"రూథర్‌ఫర్డ్ బంగారు రేకుపై ఆల్ఫా కణాలను కాల్చి, పరమాణువు దాదాపు ఖాళీ అని, అందులో చాలా చిన్న కేంద్రకం ఉందని కనుగొన్నాడు. ఇక్కడ మనం చూసేది: {atom}.","sw.between":"దాని ఎలక్ట్రాన్ స్థాయి {lo}, స్థాయి {hi} మధ్య దూకగలదు.","sw.drop":"దాని ఎలక్ట్రాన్ కిందికి దూకుతుంది: స్థాయి {hi} → స్థాయి {lo}.","sw.levels":"ఎలక్ట్రాన్ కొన్ని నిర్దిష్ట <b>శక్తి స్థాయిల</b> మీదే ఉండగలదు, నిచ్చెన మెట్ల లాగా (n = 1, 2, 3…). ఒక మెట్టు దిగితే అది ఒక <b>ఫోటాన్</b> (కాంతి ప్యాకెట్) ను విడుదల చేస్తుంది, అది సరిగ్గా ఆ తేడాను మోస్తుంది.","sw.lvl":"స్థాయి {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"శక్తి, {a}; {b} (eV, ఎలక్ట్రాన్-వోల్ట్‌లు: అతి చిన్న శక్తి ప్రమాణాలు; మైనస్ అంటే పరమాణువు దాన్ని పట్టుకుని ఉంది).","sw.photon":"ఫోటాన్ = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, కాబట్టి దాని తరంగదైర్ఘ్యం = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (మీటరులో వంద కోట్ల వంతు): {band}","sw.bUV":"<b>అతినీలలోహిత</b>, చూడలేనంత ఊదా.","sw.bIR":"<b>పరారుణ</b>, చూడలేనంత ఎరుపు.","sw.bVIS":"<b>దృశ్య</b> కాంతి.","sw.absorb":"మళ్ళీ పైకి ఎక్కేటప్పుడు చల్లని వాయువు ఇదే తరంగదైర్ఘ్యాన్ని <b>శోషిస్తుంది</b>, నక్షత్ర కాంతిలో నల్లని గీతను వదులుతుంది.","sw.try":"ప్రయత్నించండి: పై స్థాయిని మార్చి, వర్ణపటంలో గీత కొత్త రంగుకు దూకడం చూడండి.",
  "name":"పరమాణువులు: రూథర్‌ఫర్డ్, బోర్ నమూనా",
  "fsub":"హైడ్రోజన్ వంటి పరమాణువులో ఎలక్ట్రాన్ శక్తి స్థాయిలు Eₙ = −13.6 Z²/n² eV లోనే ఉంటుంది, కక్ష్య వ్యాసార్థం rₙ = 0.0529 n²/Z nm; కిందికి దూకినప్పుడు ఒక ఫోటాన్ వస్తుంది, hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"రూథర్‌ఫర్డ్ బంగారు రేకు ప్రయోగం చాలా చిన్న, బరువైన, ధనావేశిత కేంద్రకాన్ని చూపింది. ఎలక్ట్రాన్ కొన్ని నిర్దిష్ట శక్తి గల కక్ష్యలలోనే తిరుగుతుందని బోర్ చెప్పాడు. పై స్థాయి నుండి కింది స్థాయికి దూకినప్పుడే కాంతి ఇస్తుంది, అందుకే ప్రతి మూలకానికి సొంత పదునైన రేఖలు ఉంటాయి.",
  "p.n":"పై స్థాయి n₂","p.low":"కింది స్థాయి n₁","p.Z":"పరమాణు సంఖ్య Z (1 = హైడ్రోజన్)",
  "ex.lamp":"💡 హైడ్రోజన్ దీపం (పాఠశాల ప్రయోగశాల)","ex.star":"✨ నక్షత్ర కాంతిలో నల్లని రేఖలు","ex.uv":"🛰️ అతినీలలోహిత రేఖలు (అంతరిక్ష దూరదర్శిని)","ex.foil":"🥇 రూథర్‌ఫర్డ్ బంగారు రేకు",
  "v.jump":"దూకు","v.Eu":"పై స్థాయి శక్తి","v.El":"కింది స్థాయి శక్తి","v.Eph":"ఫోటాన్ శక్తి","v.lam":"తరంగదైర్ఘ్యం","v.ser":"శ్రేణి","v.r":"పై కక్ష్య వ్యాసార్థం","v.ion":"కింది స్థాయి నుండి అయనీకరణ శక్తి",
  "s.1":"లైమన్ శ్రేణి","s.2":"బామర్ శ్రేణి","s.3":"పాషెన్ శ్రేణి","s.4":"బ్రాకెట్ శ్రేణి",
  "b.uv":"అతినీలలోహిత","b.vis":"దృశ్య","b.ir":"పరారుణ",
  "t1":"ఎలక్ట్రాన్ n = {hi} నుండి n = {lo} కి పడి {E} eV ఫోటాన్ ఇస్తుంది: λ = 1240 ÷ {E} = {L} nm, {band} కాంతి.",
  "t2":"n = {hi} వద్ద శక్తి E = {Eu} eV, n = {lo} వద్ద {El} eV. పై స్థాయిలు దగ్గరగా గుమిగూడతాయి, కాబట్టి {ser} రేఖలు దాని హద్దు {lim} nm వైపు దగ్గరవుతాయి.",
  "t3":"అడగండి: హైడ్రోజన్ దీపం పూర్తి ఇంద్రధనుస్సు కాకుండా కొన్ని పదునైన రంగులే ఎందుకు ఇస్తుంది? (నిర్దిష్ట స్థాయిల మధ్య దూకులే సాధ్యం.)",
  "t4.lamp":"పాఠశాల హైడ్రోజన్ ఉత్సర్గ నాళం గులాబీ-ఎరుపుగా మెరుస్తుంది: దాని కాంతిలో ఎక్కువ భాగం n = 3 → 2 యొక్క 656 nm రేఖ. వివర్తన గ్రేటింగ్ దాన్ని వేర్వేరు రంగు రేఖలుగా విడదీస్తుంది.",
  "t4.star":"నక్షత్రం బయటి పొరలోని చల్లని హైడ్రోజన్ ఇవే తరంగదైర్ఘ్యాలను శోషించి, నక్షత్ర కాంతిలో నల్లని రేఖలను మిగులుస్తుంది. నక్షత్రాలు ఎక్కువగా హైడ్రోజన్ అని ఇలాగే తెలుస్తుంది.",
  "t4.uv":"n = 1 కి వచ్చే దూకులు (లైమన్ శ్రేణి) 122 nm కంటే తక్కువ అతినీలలోహిత కాంతిని ఇస్తాయి. గాలి దాన్ని శోషిస్తుంది, అందుకే అంతరిక్ష దూరదర్శినులతో వీటిని అధ్యయనం చేస్తారు.",
  "t4.foil":"రూథర్‌ఫర్డ్ పలుచని బంగారు రేకుపై ఆల్ఫా కణాలను పంపాడు. చాలావరకు నేరుగా వెళ్ళాయి, కొన్ని బాగా మళ్ళాయి, దాదాపు 8000 లో 1 వెనక్కి వచ్చింది. పరమాణువు చాలావరకు ఖాళీ: కేంద్రకం సుమారు 10⁻¹⁵ m, ఇక్కడ కక్ష్య n = 1 వ్యాసార్థం {r1} nm.",
  "q1":"బోర్డుపై: Z = {Z} గల పరమాణువులో ఎలక్ట్రాన్ n = {hi} నుండి n = {lo} కి పడుతుంది. ఫోటాన్ శక్తి, తరంగదైర్ఘ్యం కనుగొనండి.",
  "q2":"హైడ్రోజన్‌లో స్థాయి n = {n} లో ఎలక్ట్రాన్ శక్తిని కనుగొనండి.",
  "q3":"హైడ్రోజన్‌లో కక్ష్య n = {n} వ్యాసార్థం కనుగొనండి (r₁ = 0.0529 nm).",
  "q4":"హైడ్రోజన్‌లో ఎలక్ట్రాన్ n = {a} నుండి n = {b} కి పడుతుంది. కాంతి తరంగదైర్ఘ్యం కనుగొని, శ్రేణి పేరు చెప్పండి.",
  "s4":"కింది స్థాయి శ్రేణిని నిర్ణయిస్తుంది: {ser}",
  "c.foil":"బంగారు రేకు","c.alpha":"ఆల్ఫా కణాలు","c.nuc":"కేంద్రకం","c.levels":"శక్తి స్థాయిలు","c.uv":"అతినీలలోహిత","c.ir":"పరారుణ",
  "c.ex.lamp":"హైడ్రోజన్ దీపం","c.ex.star":"నక్షత్ర కాంతి","c.ex.uv":"అతినీలలోహిత రేఖలు","c.ex.foil":"బంగారు రేకు ప్రయోగం",
  "t5":"కక్ష్య n = {n}: వ్యాసార్ధం rₙ = 0.0529 n² ÷ Z nm = {r} nm, శక్తి Eₙ = −13.6 Z² ÷ n² eV = {E} eV, వడి vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s. పై కక్ష్యలు పెద్దవి, నెమ్మదివి, తక్కువ బంధితమైనవి.",
  "t6":"బోర్ నమూనా పరిమితులు: ఇది ఒకే ఎలక్ట్రాన్ ఉన్న పరమాణువులకు (H, He⁺, Li²⁺) మాత్రమే పనిచేస్తుంది; రేఖల ప్రకాశాన్ని, వాటి సూక్ష్మ విభజనను చెప్పలేదు; వృత్తాకార కక్ష్యలను తాను వివరించలేని క్వాంటం నియమంతో కలుపుతుంది. డి బ్రోగ్లీ తరంగాలు (2πr = nλ) ఆ నియమాన్ని వివరిస్తాయి; క్వాంటం యాంత్రికశాస్త్రం ఈ నమూనా స్థానాన్ని తీసుకుంది.",
  "q5":"హైడ్రోజన్ పరమాణువులో n = {n} కక్ష్యలోని ఎలక్ట్రాన్ వ్యాసార్ధం, శక్తి కనుక్కోండి.",
  "q6":"Z = {Z} గల ఒకే ఎలక్ట్రాన్ అయాన్‌లో కక్ష్య n = {n} లో ఎలక్ట్రాన్ వడి కనుక్కోండి.",
  "s6":"బోర్ నమూనా ఒకే ఎలక్ట్రాన్ పరమాణువులకు మాత్రమే వర్తిస్తుంది, కాబట్టి ఇక్కడ వాడవచ్చు"
 },
 ta:{
  "sw.atom1":"ஹைட்ரஜன் (1 எலக்ட்ரான்)","sw.atom2":"ஓர் எலக்ட்ரானை இழந்த ஹீலியம் (He⁺)","sw.atom3":"இரண்டு எலக்ட்ரான்களை இழந்த லித்தியம் (Li²⁺)","sw.lamp":"பள்ளி விளக்கு ஒன்று ஒளிரச் செய்வது: {atom}.","sw.star":"விண்மீன் ஒளி அதன் வெளி அடுக்கின் வழியே செல்கிறது; அதில் இருப்பது: {atom}.","sw.uv":"ஒரு விண்வெளித் தொலைநோக்கி புற ஊதா ஒளியை ஆராய்கிறது; அதன் மூலம்: {atom}.","sw.foil":"ரூதர்ஃபோர்டு தங்கத் தகட்டின் மீது ஆல்ஃபா துகள்களைச் செலுத்தி, அணு பெரும்பாலும் வெற்றிடம், அதில் மிகச் சிறிய உட்கரு உள்ளது என்று கண்டார். இங்கே நாம் பார்ப்பது: {atom}.","sw.between":"அதன் எலக்ட்ரான் மட்டம் {lo}, மட்டம் {hi} இடையே தாவ முடியும்.","sw.drop":"அதன் எலக்ட்ரான் கீழே தாவுகிறது: மட்டம் {hi} → மட்டம் {lo}.","sw.levels":"எலக்ட்ரான் சில குறிப்பிட்ட <b>ஆற்றல் மட்டங்களில்</b> மட்டுமே இருக்க முடியும், ஏணிப் படிகள் போல (n = 1, 2, 3…). ஒரு படி இறங்கும்போது அது ஒரு <b>ஃபோட்டானை</b> (ஒளிப் பொதி) வெளியிடுகிறது; அது சரியாக அந்த வேறுபாட்டைச் சுமக்கிறது.","sw.lvl":"மட்டம் {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"ஆற்றல், {a}; {b} (eV, எலக்ட்ரான்-வோல்ட்: மிகச் சிறிய ஆற்றல் அலகுகள்; கழித்தல் குறி என்றால் அணு அதைப் பிடித்து வைத்துள்ளது).","sw.photon":"ஃபோட்டான் = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, எனவே அதன் அலைநீளம் = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (மீட்டரின் நூறு கோடியில் ஒரு பங்கு): {band}","sw.bUV":"<b>புற ஊதா</b>, காண முடியாத அளவு ஊதா.","sw.bIR":"<b>அகச்சிவப்பு</b>, காண முடியாத அளவு சிவப்பு.","sw.bVIS":"<b>கண்ணுறு</b> ஒளி.","sw.absorb":"மீண்டும் மேலே ஏறும்போது குளிர்ந்த வாயு இதே அலைநீளத்தை <b>உட்கவர்கிறது</b>; விண்மீன் ஒளியில் ஒரு கருங்கோடு விடுகிறது.","sw.try":"முயன்று பாருங்கள்: மேல் மட்டத்தை மாற்றி, நிறமாலையில் கோடு புதிய நிறத்துக்குத் தாவுவதைப் பாருங்கள்.",
  "name":"அணுக்கள்: ரூதர்ஃபோர்டு, போர் மாதிரி",
  "fsub":"ஹைட்ரஜன் போன்ற அணுவின் எலக்ட்ரான் Eₙ = −13.6 Z²/n² eV ஆற்றல் மட்டங்களில் மட்டுமே இருக்கும், சுற்றுப்பாதை ஆரம் rₙ = 0.0529 n²/Z nm; கீழே தாவும்போது ஒரு ஃபோட்டான் வெளிவரும், hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"ரூதர்ஃபோர்டின் தங்கத் தகடு சோதனை மிகச் சிறிய, கனமான, நேர்மின் உட்கருவைக் காட்டியது. எலக்ட்ரான் குறிப்பிட்ட ஆற்றல் கொண்ட சில சுற்றுப்பாதைகளில் மட்டுமே சுற்றும் என்று போர் கூறினார். உயர் மட்டத்திலிருந்து கீழ் மட்டத்துக்குத் தாவும்போது மட்டுமே ஒளி தரும்; எனவே ஒவ்வொரு தனிமத்துக்கும் தனிக் கூர்மையான கோடுகள் உண்டு.",
  "p.n":"மேல் மட்டம் n₂","p.low":"கீழ் மட்டம் n₁","p.Z":"அணு எண் Z (1 = ஹைட்ரஜன்)",
  "ex.lamp":"💡 ஹைட்ரஜன் விளக்கு (பள்ளி ஆய்வகம்)","ex.star":"✨ விண்மீன் ஒளியில் கருப்புக் கோடுகள்","ex.uv":"🛰️ புற ஊதாக் கோடுகள் (விண்வெளித் தொலைநோக்கி)","ex.foil":"🥇 ரூதர்ஃபோர்டின் தங்கத் தகடு",
  "v.jump":"தாவல்","v.Eu":"மேல் மட்ட ஆற்றல்","v.El":"கீழ் மட்ட ஆற்றல்","v.Eph":"ஃபோட்டான் ஆற்றல்","v.lam":"அலைநீளம்","v.ser":"வரிசை","v.r":"மேல் சுற்றுப்பாதை ஆரம்","v.ion":"கீழ் மட்டத்திலிருந்து அயனியாக்க ஆற்றல்",
  "s.1":"லைமன் வரிசை","s.2":"பால்மர் வரிசை","s.3":"பாஷன் வரிசை","s.4":"பிராக்கெட் வரிசை",
  "b.uv":"புற ஊதா","b.vis":"கட்புலனாகும்","b.ir":"அகச்சிவப்பு",
  "t1":"எலக்ட்ரான் n = {hi} இலிருந்து n = {lo} க்கு இறங்கி {E} eV ஃபோட்டானைத் தருகிறது: λ = 1240 ÷ {E} = {L} nm, {band} ஒளி.",
  "t2":"n = {hi} இல் ஆற்றல் E = {Eu} eV, n = {lo} இல் {El} eV. மேல் மட்டங்கள் நெருங்கி அமைவதால் {ser} கோடுகள் அதன் எல்லை {lim} nm நோக்கி நெருங்குகின்றன.",
  "t3":"கேளுங்கள்: ஹைட்ரஜன் விளக்கு முழு வானவில் அல்லாமல் சில கூர்மையான நிறங்களை மட்டும் ஏன் தருகிறது? (நிலையான மட்டங்களுக்கு இடையே மட்டுமே தாவல் முடியும்.)",
  "t4.lamp":"பள்ளி ஹைட்ரஜன் மின்னிறக்கக் குழாய் இளஞ்சிவப்பு-சிவப்பாக ஒளிர்கிறது: அதன் ஒளியின் பெரும்பகுதி n = 3 → 2 இன் 656 nm கோடு. விளிம்பு விளைவுக் கீற்றணி அதைத் தனி வண்ணக் கோடுகளாகப் பிரிக்கும்.",
  "t4.star":"விண்மீனின் வெளி அடுக்கில் உள்ள குளிர்ந்த ஹைட்ரஜன் இதே அலைநீளங்களை உறிஞ்சி, விண்மீன் ஒளியில் கருப்புக் கோடுகளை விட்டுச் செல்கிறது. விண்மீன்கள் பெரும்பாலும் ஹைட்ரஜன் என்பது இப்படித்தான் தெரிகிறது.",
  "t4.uv":"n = 1 க்கு வரும் தாவல்கள் (லைமன் வரிசை) 122 nm க்குக் குறைவான புற ஊதா ஒளியைத் தருகின்றன. காற்று அதை உறிஞ்சுவதால் இவை விண்வெளித் தொலைநோக்கிகளால் ஆராயப்படுகின்றன.",
  "t4.foil":"ரூதர்ஃபோர்டு மெல்லிய தங்கத் தகட்டின் மீது ஆல்ஃபா துகள்களைச் செலுத்தினார். பெரும்பாலானவை நேராகச் சென்றன, சில அதிகம் விலகின, சுமார் 8000 இல் 1 திரும்பி வந்தது. அணு பெரும்பாலும் வெற்றிடம்: உட்கரு சுமார் 10⁻¹⁵ m, இங்கு n = 1 சுற்றுப்பாதை ஆரம் {r1} nm.",
  "q1":"பலகையில்: Z = {Z} கொண்ட அணுவில் எலக்ட்ரான் n = {hi} இலிருந்து n = {lo} க்கு இறங்குகிறது. ஃபோட்டான் ஆற்றலையும் அலைநீளத்தையும் காண்க.",
  "q2":"ஹைட்ரஜனின் n = {n} மட்டத்தில் எலக்ட்ரானின் ஆற்றலைக் காண்க.",
  "q3":"ஹைட்ரஜனில் n = {n} சுற்றுப்பாதையின் ஆரத்தைக் காண்க (r₁ = 0.0529 nm).",
  "q4":"ஹைட்ரஜனில் ஒரு எலக்ட்ரான் n = {a} இலிருந்து n = {b} க்கு இறங்குகிறது. ஒளியின் அலைநீளத்தைக் கண்டு, வரிசையின் பெயரைக் கூறுக.",
  "s4":"கீழ் மட்டமே வரிசையைத் தீர்மானிக்கிறது: {ser}",
  "c.foil":"தங்கத் தகடு","c.alpha":"ஆல்ஃபா துகள்கள்","c.nuc":"உட்கரு","c.levels":"ஆற்றல் மட்டங்கள்","c.uv":"புற ஊதா","c.ir":"அகச்சிவப்பு",
  "c.ex.lamp":"ஹைட்ரஜன் விளக்கு","c.ex.star":"விண்மீன் ஒளி","c.ex.uv":"புற ஊதாக் கோடுகள்","c.ex.foil":"தங்கத் தகடு சோதனை",
  "t5":"சுற்றுப்பாதை n = {n}: ஆரம் rₙ = 0.0529 n² ÷ Z nm = {r} nm, ஆற்றல் Eₙ = −13.6 Z² ÷ n² eV = {E} eV, வேகம் vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s. உயர் சுற்றுப்பாதைகள் பெரியவை, மெதுவானவை, தளர்வாகப் பிணைந்தவை.",
  "t6":"போர் மாதிரியின் வரம்புகள்: இது ஒற்றை எலக்ட்ரான் அணுக்களுக்கு (H, He⁺, Li²⁺) மட்டுமே பொருந்தும்; வரிகளின் ஒளிர்வையும் நுண் பிளவையும் சொல்ல முடியாது; தன்னால் விளக்க முடியாத குவாண்டம் விதியை வட்டப் பாதைகளுடன் கலக்கிறது. டி பிராய் அலைகள் (2πr = nλ) அந்த விதியை விளக்குகின்றன; குவாண்டம் இயக்கவியல் இந்த மாதிரியின் இடத்தைப் பிடித்தது.",
  "q5":"ஹைட்ரஜன் அணுவின் n = {n} சுற்றுப்பாதையில் எலக்ட்ரானின் ஆரத்தையும் ஆற்றலையும் காண்க.",
  "q6":"Z = {Z} உள்ள ஒற்றை எலக்ட்ரான் அயனியின் சுற்றுப்பாதை n = {n} இல் எலக்ட்ரானின் வேகம் காண்க.",
  "s6":"போர் மாதிரி ஒற்றை எலக்ட்ரான் அணுக்களுக்கு மட்டுமே பொருந்தும், எனவே இங்கு பயன்படுத்தலாம்"
 },
 kn:{
  "sw.atom1":"ಹೈಡ್ರೋಜನ್ (1 ಇಲೆಕ್ಟ್ರಾನ್)","sw.atom2":"ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡ ಹೀಲಿಯಂ (He⁺)","sw.atom3":"ಎರಡು ಇಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡ ಲಿಥಿಯಂ (Li²⁺)","sw.lamp":"ಶಾಲೆಯ ಒಂದು ದೀಪ ಹೊಳೆಯಿಸುವುದು: {atom}.","sw.star":"ನಕ್ಷತ್ರದ ಬೆಳಕು ಅದರ ಹೊರ ಪದರದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ; ಅದರಲ್ಲಿರುವುದು: {atom}.","sw.uv":"ಒಂದು ಬಾಹ್ಯಾಕಾಶ ದೂರದರ್ಶಕ ನೇರಳಾತೀತ ಬೆಳಕನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ; ಅದರ ಮೂಲ: {atom}.","sw.foil":"ರುದರ್‌ಫರ್ಡ್ ಚಿನ್ನದ ಹಾಳೆಯ ಮೇಲೆ ಆಲ್ಫಾ ಕಣಗಳನ್ನು ಹಾರಿಸಿ, ಪರಮಾಣು ಹೆಚ್ಚಾಗಿ ಖಾಲಿ, ಅದರಲ್ಲಿ ಅತಿ ಸಣ್ಣ ಬೀಜಕೇಂದ್ರ ಇದೆ ಎಂದು ಕಂಡುಹಿಡಿದರು. ಇಲ್ಲಿ ನಾವು ನೋಡುವುದು: {atom}.","sw.between":"ಅದರ ಇಲೆಕ್ಟ್ರಾನ್ ಮಟ್ಟ {lo} ಮತ್ತು ಮಟ್ಟ {hi} ನಡುವೆ ಜಿಗಿಯಬಲ್ಲದು.","sw.drop":"ಅದರ ಇಲೆಕ್ಟ್ರಾನ್ ಕೆಳಗೆ ಜಿಗಿಯುತ್ತದೆ: ಮಟ್ಟ {hi} → ಮಟ್ಟ {lo}.","sw.levels":"ಇಲೆಕ್ಟ್ರಾನ್ ಕೆಲವು ನಿರ್ದಿಷ್ಟ <b>ಶಕ್ತಿ ಮಟ್ಟಗಳಲ್ಲಿ</b> ಮಾತ್ರ ಇರಬಲ್ಲದು, ಏಣಿಯ ಮೆಟ್ಟಿಲುಗಳಂತೆ (n = 1, 2, 3…). ಒಂದು ಮೆಟ್ಟಿಲು ಇಳಿದಾಗ ಅದು ಒಂದು <b>ಫೋಟಾನ್</b> (ಬೆಳಕಿನ ಪೊಟ್ಟಣ) ಬಿಡುತ್ತದೆ; ಅದು ನಿಖರವಾಗಿ ಆ ವ್ಯತ್ಯಾಸವನ್ನು ಹೊತ್ತಿರುತ್ತದೆ.","sw.lvl":"ಮಟ್ಟ {n}: −13.6{z} ÷ {nn} {eq} {E} eV","sw.energy":"ಶಕ್ತಿ, {a}; {b} (eV, ಇಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್: ಅತಿ ಸಣ್ಣ ಶಕ್ತಿ ಏಕಮಾನ; ಮೈನಸ್ ಎಂದರೆ ಪರಮಾಣು ಅದನ್ನು ಹಿಡಿದಿಟ್ಟಿದೆ).","sw.photon":"ಫೋಟಾನ್ = {Eu} − ({El}) {e1} <b>{Eph} eV</b>, ಆದ್ದರಿಂದ ಅದರ ತರಂಗಾಂತರ = 1,240 ÷ {Eph} {e2} <b>{lam} nm</b> (ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ): {band}","sw.bUV":"<b>ನೇರಳಾತೀತ</b>, ಕಾಣಲಾಗದಷ್ಟು ನೇರಳೆ.","sw.bIR":"<b>ಅವಗೆಂಪು</b>, ಕಾಣಲಾಗದಷ್ಟು ಕೆಂಪು.","sw.bVIS":"<b>ಗೋಚರ</b> ಬೆಳಕು.","sw.absorb":"ಮತ್ತೆ ಮೇಲೆ ಏರುವಾಗ ತಂಪಾದ ಅನಿಲ ಇದೇ ತರಂಗಾಂತರವನ್ನು <b>ಹೀರಿಕೊಳ್ಳುತ್ತದೆ</b>; ನಕ್ಷತ್ರದ ಬೆಳಕಿನಲ್ಲಿ ಕಪ್ಪು ರೇಖೆ ಬಿಡುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಮೇಲಿನ ಮಟ್ಟವನ್ನು ಬದಲಿಸಿ, ರೋಹಿತದಲ್ಲಿ ರೇಖೆ ಹೊಸ ಬಣ್ಣಕ್ಕೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪರಮಾಣುಗಳು: ರುದರ್‌ಫರ್ಡ್ ಮತ್ತು ಬೋರ್ ಮಾದರಿ",
  "fsub":"ಹೈಡ್ರೋಜನ್‌ನಂತಹ ಪರಮಾಣುವಿನ ಇಲೆಕ್ಟ್ರಾನ್ Eₙ = −13.6 Z²/n² eV ಶಕ್ತಿ ಮಟ್ಟಗಳಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ, ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ rₙ = 0.0529 n²/Z nm; ಕೆಳಗೆ ಜಿಗಿದಾಗ ಒಂದು ಫೋಟಾನ್ ಹೊರಬರುತ್ತದೆ, hf = E₂ − E₁, λ = 1240/ΔE nm",
  "idea":"ರುದರ್‌ಫರ್ಡ್‌ನ ಚಿನ್ನದ ಹಾಳೆ ಪ್ರಯೋಗ ಅತಿ ಸಣ್ಣ, ಭಾರವಾದ, ಧನಾವೇಶಿತ ಬೀಜಕೇಂದ್ರವನ್ನು ತೋರಿಸಿತು. ಇಲೆಕ್ಟ್ರಾನ್ ನಿರ್ದಿಷ್ಟ ಶಕ್ತಿಯ ಕೆಲವು ಕಕ್ಷೆಗಳಲ್ಲಿ ಮಾತ್ರ ಸುತ್ತುತ್ತದೆ ಎಂದು ಬೋರ್ ಹೇಳಿದರು. ಮೇಲಿನ ಮಟ್ಟದಿಂದ ಕೆಳಗಿನ ಮಟ್ಟಕ್ಕೆ ಜಿಗಿದಾಗ ಮಾತ್ರ ಬೆಳಕು ನೀಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ ಧಾತುವಿಗೂ ತನ್ನದೇ ಚೂಪಾದ ರೇಖೆಗಳಿವೆ.",
  "p.n":"ಮೇಲಿನ ಮಟ್ಟ n₂","p.low":"ಕೆಳಗಿನ ಮಟ್ಟ n₁","p.Z":"ಪರಮಾಣು ಸಂಖ್ಯೆ Z (1 = ಹೈಡ್ರೋಜನ್)",
  "ex.lamp":"💡 ಹೈಡ್ರೋಜನ್ ದೀಪ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.star":"✨ ನಕ್ಷತ್ರದ ಬೆಳಕಿನಲ್ಲಿ ಕಪ್ಪು ರೇಖೆಗಳು","ex.uv":"🛰️ ನೇರಳಾತೀತ ರೇಖೆಗಳು (ಬಾಹ್ಯಾಕಾಶ ದೂರದರ್ಶಕ)","ex.foil":"🥇 ರುದರ್‌ಫರ್ಡ್‌ನ ಚಿನ್ನದ ಹಾಳೆ",
  "v.jump":"ಜಿಗಿತ","v.Eu":"ಮೇಲಿನ ಮಟ್ಟದ ಶಕ್ತಿ","v.El":"ಕೆಳಗಿನ ಮಟ್ಟದ ಶಕ್ತಿ","v.Eph":"ಫೋಟಾನ್ ಶಕ್ತಿ","v.lam":"ತರಂಗದೂರ","v.ser":"ಶ್ರೇಣಿ","v.r":"ಮೇಲಿನ ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ","v.ion":"ಕೆಳಗಿನ ಮಟ್ಟದಿಂದ ಅಯಾನೀಕರಣ ಶಕ್ತಿ",
  "s.1":"ಲೈಮನ್ ಶ್ರೇಣಿ","s.2":"ಬಾಮರ್ ಶ್ರೇಣಿ","s.3":"ಪಾಶನ್ ಶ್ರೇಣಿ","s.4":"ಬ್ರಾಕೆಟ್ ಶ್ರೇಣಿ",
  "b.uv":"ನೇರಳಾತೀತ","b.vis":"ಗೋಚರ","b.ir":"ಅವಗೆಂಪು",
  "t1":"ಇಲೆಕ್ಟ್ರಾನ್ n = {hi} ರಿಂದ n = {lo} ಗೆ ಇಳಿದು {E} eV ಫೋಟಾನ್ ನೀಡುತ್ತದೆ: λ = 1240 ÷ {E} = {L} nm, {band} ಬೆಳಕು.",
  "t2":"n = {hi} ನಲ್ಲಿ ಶಕ್ತಿ E = {Eu} eV, n = {lo} ನಲ್ಲಿ {El} eV. ಮೇಲಿನ ಮಟ್ಟಗಳು ಹತ್ತಿರ ಹತ್ತಿರ ಇರುವುದರಿಂದ {ser} ರೇಖೆಗಳು ಅದರ ಮಿತಿ {lim} nm ಕಡೆಗೆ ಒತ್ತಾಗುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಹೈಡ್ರೋಜನ್ ದೀಪ ಪೂರ್ಣ ಕಾಮನಬಿಲ್ಲಿನ ಬದಲು ಕೆಲವೇ ಚೂಪಾದ ಬಣ್ಣಗಳನ್ನು ಏಕೆ ನೀಡುತ್ತದೆ? (ನಿಗದಿತ ಮಟ್ಟಗಳ ನಡುವೆ ಮಾತ್ರ ಜಿಗಿತ ಸಾಧ್ಯ.)",
  "t4.lamp":"ಶಾಲೆಯ ಹೈಡ್ರೋಜನ್ ವಿಸರ್ಜನ ನಳಿಕೆ ಗುಲಾಬಿ-ಕೆಂಪಾಗಿ ಹೊಳೆಯುತ್ತದೆ: ಅದರ ಹೆಚ್ಚಿನ ಬೆಳಕು n = 3 → 2 ರ 656 nm ರೇಖೆ. ವಿವರ್ತನ ಗ್ರೇಟಿಂಗ್ ಅದನ್ನು ಬೇರೆ ಬೇರೆ ಬಣ್ಣದ ರೇಖೆಗಳಾಗಿ ಬೇರ್ಪಡಿಸುತ್ತದೆ.",
  "t4.star":"ನಕ್ಷತ್ರದ ಹೊರಪದರದ ತಂಪಾದ ಹೈಡ್ರೋಜನ್ ಇದೇ ತರಂಗದೂರಗಳನ್ನು ಹೀರಿಕೊಂಡು ನಕ್ಷತ್ರದ ಬೆಳಕಿನಲ್ಲಿ ಕಪ್ಪು ರೇಖೆಗಳನ್ನು ಬಿಡುತ್ತದೆ. ನಕ್ಷತ್ರಗಳು ಹೆಚ್ಚಾಗಿ ಹೈಡ್ರೋಜನ್ ಎಂದು ಹೀಗೆ ತಿಳಿಯುತ್ತದೆ.",
  "t4.uv":"n = 1 ಕ್ಕೆ ಬರುವ ಜಿಗಿತಗಳು (ಲೈಮನ್ ಶ್ರೇಣಿ) 122 nm ಗಿಂತ ಕಡಿಮೆ ನೇರಳಾತೀತ ಬೆಳಕು ನೀಡುತ್ತವೆ. ಗಾಳಿ ಅದನ್ನು ಹೀರುವುದರಿಂದ ಇವನ್ನು ಬಾಹ್ಯಾಕಾಶ ದೂರದರ್ಶಕಗಳಿಂದ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ.",
  "t4.foil":"ರುದರ್‌ಫರ್ಡ್ ತೆಳುವಾದ ಚಿನ್ನದ ಹಾಳೆಯ ಮೇಲೆ ಆಲ್ಫಾ ಕಣಗಳನ್ನು ಹಾರಿಸಿದರು. ಹೆಚ್ಚಿನವು ನೇರವಾಗಿ ಹೋದವು, ಕೆಲವು ಹೆಚ್ಚು ತಿರುಗಿದವು, ಸುಮಾರು 8000 ರಲ್ಲಿ 1 ಹಿಂತಿರುಗಿತು. ಪರಮಾಣು ಹೆಚ್ಚಾಗಿ ಖಾಲಿ: ಬೀಜಕೇಂದ್ರ ಸುಮಾರು 10⁻¹⁵ m, ಇಲ್ಲಿ n = 1 ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ {r1} nm.",
  "q1":"ಫಲಕದಲ್ಲಿ: Z = {Z} ಇರುವ ಪರಮಾಣುವಿನಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ n = {hi} ರಿಂದ n = {lo} ಗೆ ಇಳಿಯುತ್ತದೆ. ಫೋಟಾನ್ ಶಕ್ತಿ ಮತ್ತು ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಹೈಡ್ರೋಜನ್‌ನ n = {n} ಮಟ್ಟದಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ ಶಕ್ತಿಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಹೈಡ್ರೋಜನ್‌ನಲ್ಲಿ n = {n} ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ (r₁ = 0.0529 nm).",
  "q4":"ಹೈಡ್ರೋಜನ್‌ನಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ n = {a} ರಿಂದ n = {b} ಗೆ ಇಳಿಯುತ್ತದೆ. ಬೆಳಕಿನ ತರಂಗದೂರ ಕಂಡುಹಿಡಿದು ಶ್ರೇಣಿಯ ಹೆಸರು ಹೇಳಿ.",
  "s4":"ಕೆಳಗಿನ ಮಟ್ಟವೇ ಶ್ರೇಣಿಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: {ser}",
  "c.foil":"ಚಿನ್ನದ ಹಾಳೆ","c.alpha":"ಆಲ್ಫಾ ಕಣಗಳು","c.nuc":"ಬೀಜಕೇಂದ್ರ","c.levels":"ಶಕ್ತಿ ಮಟ್ಟಗಳು","c.uv":"ನೇರಳಾತೀತ","c.ir":"ಅವಗೆಂಪು",
  "c.ex.lamp":"ಹೈಡ್ರೋಜನ್ ದೀಪ","c.ex.star":"ನಕ್ಷತ್ರದ ಬೆಳಕು","c.ex.uv":"ನೇರಳಾತೀತ ರೇಖೆಗಳು","c.ex.foil":"ಚಿನ್ನದ ಹಾಳೆ ಪ್ರಯೋಗ",
  "t5":"ಕಕ್ಷೆ n = {n}: ತ್ರಿಜ್ಯ rₙ = 0.0529 n² ÷ Z nm = {r} nm, ಶಕ್ತಿ Eₙ = −13.6 Z² ÷ n² eV = {E} eV, ವೇಗ vₙ = 2.18 × 10⁶ Z ÷ n m/s = {v} × 10⁶ m/s. ಮೇಲಿನ ಕಕ್ಷೆಗಳು ದೊಡ್ಡವು, ನಿಧಾನವಾದವು ಮತ್ತು ಕಡಿಮೆ ಬಂಧಿತವಾದವು.",
  "t6":"ಬೋರ್ ಮಾದರಿಯ ಮಿತಿಗಳು: ಇದು ಒಂದೇ ಎಲೆಕ್ಟ್ರಾನ್ ಇರುವ ಪರಮಾಣುಗಳಿಗೆ (H, He⁺, Li²⁺) ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ; ರೇಖೆಗಳ ಪ್ರಕಾಶವನ್ನೂ ಅವುಗಳ ಸೂಕ್ಷ್ಮ ವಿಭಜನೆಯನ್ನೂ ಹೇಳಲಾರದು; ತಾನು ವಿವರಿಸಲಾಗದ ಕ್ವಾಂಟಮ್ ನಿಯಮವನ್ನು ವೃತ್ತಾಕಾರದ ಕಕ್ಷೆಗಳೊಂದಿಗೆ ಬೆರೆಸುತ್ತದೆ. ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗಗಳು (2πr = nλ) ಆ ನಿಯಮವನ್ನು ವಿವರಿಸುತ್ತವೆ; ಕ್ವಾಂಟಮ್ ಯಂತ್ರಶಾಸ್ತ್ರ ಈ ಮಾದರಿಯ ಸ್ಥಾನ ಪಡೆಯಿತು.",
  "q5":"ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುವಿನ n = {n} ಕಕ್ಷೆಯಲ್ಲಿನ ಎಲೆಕ್ಟ್ರಾನ್‌ನ ತ್ರಿಜ್ಯ ಮತ್ತು ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"Z = {Z} ಇರುವ ಒಂದೇ ಎಲೆಕ್ಟ್ರಾನ್ ಅಯಾನಿನ ಕಕ್ಷೆ n = {n} ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"ಬೋರ್ ಮಾದರಿ ಒಂದೇ ಎಲೆಕ್ಟ್ರಾನ್ ಪರಮಾಣುಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಬಳಸಬಹುದು"
 }
},
kw:{
  en:{law:["limitations of bohr","bohr model limitation","bohr model","bohr's model","bohr atom","bohr orbit","rutherford","gold foil","alpha scattering","energy levels of hydrogen","hydrogen energy level","stationary orbit"],
    ex:{lamp:["discharge tube","hydrogen lamp","hydrogen tube","pink glow"],star:["starlight","dark lines","absorption lines","nebula","stars "],uv:["lyman","far ultraviolet","space telescope"],foil:["gold foil","alpha particle","rutherford","geiger"]},
    param:{n:["level"],Z:["atomic"]},
    bb:["bohr","rutherford","gold foil","alpha scattering"],
    he:["he+","he⁺","helium ion"],li:["li2+","li²⁺","li++","lithium ion"],ly:["lyman"],ba:["balmer"],pa:["paschen"],br:["brackett"]},
  es:{law:["límites del modelo de bohr","modelo de bohr","átomo de bohr","órbita de bohr","rutherford","lámina de oro","niveles de energía del hidrógeno","órbita estacionaria"],
    ex:{lamp:["tubo de descarga","lámpara de hidrógeno"],star:["luz de las estrellas","estrellas","líneas oscuras","nebulosa"],uv:["lyman","ultravioleta lejano","telescopio espacial"],foil:["lámina de oro","partículas alfa","rutherford"]},
    param:{n:["nivel"],Z:["número atómico"]},
    bb:["modelo de bohr","átomo de bohr","lámina de oro","dispersión de rutherford"],
    he:["ion de helio","ión de helio"],li:["ion de litio","ión de litio"]},
  hi:{law:["बोर मॉडल की सीमा","बोर मॉडल","बोर का परमाणु","बोर परमाणु","रदरफोर्ड","सोने की पन्नी","ऊर्जा स्तर"],
    ex:{lamp:["विसर्जन नलिका","हाइड्रोजन लैंप"],star:["तारों के प्रकाश","तारों","काली रेखा","नीहारिका"],uv:["लाइमन","अंतरिक्ष दूरबीन"],foil:["सोने की पन्नी","अल्फा कण","रदरफोर्ड"]},
    param:{n:["स्तर"],Z:["परमाणु क्रमांक"]},
    bb:["बोर मॉडल","बोर का","बोर के","बोर परमाणु","रदरफोर्ड","सोने की पन्नी"],
    he:["हीलियम आयन"],li:["लिथियम आयन"],ly:["लाइमन"],ba:["बामर"],pa:["पाशन"],br:["ब्रैकेट"]},
  te:{law:["బోర్ నమూనా పరిమితి","బోర్ నమూనా","బోర్ పరమాణు","రూథర్‌ఫర్డ్","బంగారు రేకు","శక్తి స్థాయి"],
    ex:{lamp:["ఉత్సర్గ నాళ","హైడ్రోజన్ దీప"],star:["నక్షత్ర కాంతి","నక్షత్రాల","నల్లని రేఖ"],uv:["లైమన్","అంతరిక్ష దూరదర్శిని"],foil:["బంగారు రేకు","ఆల్ఫా కణ","రూథర్‌ఫర్డ్"]},
    param:{n:["స్థాయి"],Z:["పరమాణు సంఖ్య"]},
    bb:["బోర్ నమూనా","బోర్ పరమాణు","బోర్ సిద్ధాంత","రూథర్‌ఫర్డ్","బంగారు రేకు"],
    he:["హీలియం అయాన్"],li:["లిథియం అయాన్"],ly:["లైమన్"],ba:["బామర్"],pa:["పాషెన్"],br:["బ్రాకెట్"]},
  ta:{law:["போர் மாதிரியின் வரம்பு","போர் மாதிரி","போர் அணு","ரூதர்ஃபோர்டு","தங்கத் தகடு","ஆற்றல் மட்ட"],
    ex:{lamp:["மின்னிறக்கக் குழாய்","ஹைட்ரஜன் விளக்கு"],star:["விண்மீன் ஒளி","விண்மீன்","கருப்புக் கோடு"],uv:["லைமன்","விண்வெளித் தொலைநோக்கி"],foil:["தங்கத் தகடு","ஆல்ஃபா","ரூதர்ஃபோர்டு"]},
    param:{n:["மட்டம்"],Z:["அணு எண்"]},
    bb:["போர் மாதிரி","போர் அணு","ரூதர்ஃபோர்டு","தங்கத் தகடு"],
    he:["ஹீலியம் அயனி"],li:["லித்தியம் அயனி"],ly:["லைமன்"],ba:["பால்மர்"],pa:["பாஷன்"],br:["பிராக்கெட்"]},
  kn:{law:["ಬೋರ್ ಮಾದರಿಯ ಮಿತಿ","ಬೋರ್ ಮಾದರಿ","ಬೋರ್ ಪರಮಾಣು","ರುದರ್‌ಫರ್ಡ್","ಚಿನ್ನದ ಹಾಳೆ","ಶಕ್ತಿ ಮಟ್ಟ"],
    ex:{lamp:["ವಿಸರ್ಜನ ನಳಿಕೆ","ಹೈಡ್ರೋಜನ್ ದೀಪ"],star:["ನಕ್ಷತ್ರದ ಬೆಳಕ","ನಕ್ಷತ್ರ","ಕಪ್ಪು ರೇಖೆ"],uv:["ಲೈಮನ್","ಬಾಹ್ಯಾಕಾಶ ದೂರದರ್ಶಕ"],foil:["ಚಿನ್ನದ ಹಾಳೆ","ಆಲ್ಫಾ ಕಣ","ರುದರ್‌ಫರ್ಡ್"]},
    param:{n:["ಮಟ್ಟ"],Z:["ಪರಮಾಣು ಸಂಖ್ಯೆ"]},
    bb:["ಬೋರ್ ಮಾದರಿ","ಬೋರ್ ಪರಮಾಣು","ರುದರ್‌ಫರ್ಡ್","ಚಿನ್ನದ ಹಾಳೆ"],
    he:["ಹೀಲಿಯಂ ಅಯಾನ್"],li:["ಲಿಥಿಯಂ ಅಯಾನ್"],ly:["ಲೈಮನ್"],ba:["ಬಾಮರ್"],pa:["ಪಾಶನ್"],br:["ಬ್ರಾಕೆಟ್"]}
}
});
})(window.TB);
