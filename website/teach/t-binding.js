// Mass Defect & Binding Energy per Nucleon — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,exName}=TB;
const ID='binding', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MH=1.007825, MN=1.008665, UC=931.5, NA=6.022e23, MEVJ=1.602e-13, COAL=3e7;   // atomic masses in u, MeV per u, J per MeV, J per kg of coal
const NUC={'²H':{Z:1,A:2,M:2.014102},'⁴He':{Z:2,A:4,M:4.002603},'¹²C':{Z:6,A:12,M:12},'¹⁶O':{Z:8,A:16,M:15.994915},'⁵⁶Fe':{Z:26,A:56,M:55.934937},'²³⁵U':{Z:92,A:235,M:235.04393}}, NK=Object.keys(NUC);
const nucOf=p=>NUC[p&&p.nuc]?p.nuc:'⁵⁶Fe';   // unknown nucleus → iron-56
const IDS=['sun','reactor','iron','helium'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'iron';
const CURVE=[[1,0],[2,1.11],[3,2.57],[4,7.07],[6,5.33],[7,5.61],[9,6.46],[12,7.68],[16,7.98],[20,8.03],[24,8.26],[40,8.55],[56,8.79],[62,8.79],[90,8.71],[120,8.51],[150,8.3],[180,8.06],[208,7.87],[238,7.57]];
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
TB.topic({
id:ID, subj:'phy', ord:17.85, short:"BE = Δm × 931.5",
hint:[],
route:[{re:'binding energy|energ[ií]a de (enlace|ligadura|uni[oó]n)|per nucleon|por nucle[oó]n|\\bbe\\s*/\\s*a\\b|binding curve|curve of binding|most stable nucle|tightly bound|nucleons|nucleones|931(\\.5)?\\s*mev', kw:'bnb', s:30}],   // binding-energy words beat Nuclear Energy's mass defect / fission / Sun words
formula:'Δm = Z mₚ + N mₙ − M · BE = Δm × 931.5 MeV',
params:{ nuc:{l:'p.nuc',choice:NK}, m:{l:'p.m',u:'g',min:0.01,max:1000,step:0.01,kind:'mass'} },
examples:[
  {id:'sun',set:{nuc:'²H',m:2}},
  {id:'reactor',set:{nuc:'²³⁵U',m:1}},
  {id:'iron',set:{nuc:'⁵⁶Fe',m:56}},
  {id:'helium',set:{nuc:'⁴He',m:0.5}}
],
calc(p){ const key=nucOf(p), d=NUC[key], N=d.A-d.Z, m=clamp(+p.m||1,0.01,1000);
  const dm=d.Z*MH+N*MN-d.M, BE=dm*UC, per=BE/d.A, n=m/d.A*NA, E=n*BE*MEVJ;
  return {key,Z:d.Z,A:d.A,N,M:d.M,dm,BE,per,n,E,coal:E/COAL/1000,gap:8.79-per}; },
vals(p,r,ex){ const u=tx('c.mev'); return [[tx('v.ZN'),r.Z+' + '+r.N],[tx('v.dm'),fmt(r.dm,5)+' u'],[tx('v.BE'),fmt(r.BE)+' '+u],[tx('v.per'),fmt(r.per,2)+' '+u],[tx('v.E'),sci(r.E)+' J'],[tx('v.coal'),sci(r.coal)+' t'],[tx('v.R'),fmt(1.2*Math.cbrt(r.A),2)+' fm']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and symbols are filled in with {placeholders}.
  const big=x=>{ const g=+x.toPrecision(3); return g>=1e12?S('bigT',{x:fmt(g/1e12)}):g>=1e9?S('bigB',{x:fmt(g/1e9)}):g>=1e6?S('bigM',{x:fmt(g/1e6)}):fmt(g); };
  const nk={'²H':'H2','⁴He':'He4','¹²C':'C12','¹⁶O':'O16','⁵⁶Fe':'Fe56','²³⁵U':'U235'}[r.key], mg=fmt(clamp(+p.m||1,0.01,1000));
  const dm=fmt(r.dm,5), BE=fmt(r.BE), per=fmt(r.per,2);
  const v={key:r.key,name:nk?S('n'+nk):'',Z:r.Z,N:r.N,mg,dm,BE,per,M:fmt(r.M,6),A:r.A,e1:eq(r.Z*MH+r.N*MN-r.M,dm),e2:eq(pr(dm)*931.5,BE),e3:eq(pr(BE)/r.A,per),E:big(r.E),coal:big(r.coal)};
  out.push(S(['sun','reactor','iron','helium'].includes(id)?id:'sun')+' '+S('here'+(r.Z>1?'N':'1')+(r.N>1?'N':'1'),v));
  out.push(S('surprise'));
  out.push(S('parts',v));
  out.push(S(r.key==='⁵⁶Fe'?'top':r.A<56?'fuse':'split'));
  out.push(S('pull',v));
  if(id==='sun') out.push(S('safeSun'));
  else if(id==='reactor'||id==='helium') out.push(S('safeRad'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), u=tx('c.mev'), o={nuc:r.key,Z:r.Z,N:r.N,dm:fmt(r.dm,5),BE:fmt(r.BE),per:fmt(r.per,2),m:fmt(clamp(+p.m||1,0.01,1000)),E:sci(r.E),coal:sci(r.coal),u};
  return [tx('t1',o),tx(r.key==='⁵⁶Fe'?'t2fe':r.A<56?'t2lo':'t2hi',o),tx('t3.'+id),tx('t4.'+id,o),tx('t5',{nuc:r.key,A:r.A,R:fmt(1.2*Math.cbrt(r.A),2)}),tx('t6',{Z:r.Z,N:r.N,A:r.A,u})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, u=tx('c.mev');
  sky(c,W,H);
  // binding-energy-per-nucleon curve (A on a square-root scale so the light nuclei show)
  const gx=70, gy=90, gw=480, gh=230, X=A=>gx+gw*Math.sqrt(A/240), Y=b=>gy+gh-gh*b/9.5;
  c.fillStyle=THEME.panel; rr(c,gx-50,gy-30,gw+80,gh+80,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let b=0;b<=9;b+=3){ c.beginPath(); c.moveTo(gx,Y(b)); c.lineTo(gx+gw,Y(b)); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; for(let b=0;b<=9;b+=3) c.fillText(String(b),gx-6,Y(b));
  c.textAlign='center'; c.textBaseline='top'; [4,16,56,120,235].forEach(A=>c.fillText(String(A),X(A),gy+gh+4));
  label(c,'A',gx+gw+14,gy+gh+10,THEME.muted,12); label(c,'BE/A ('+u+')',gx+70,gy-14,THEME.muted,12);
  const grow=done?1:clamp((t%6)/2.5,0,1), last=Math.max(1,Math.round(grow*(CURVE.length-1)));
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); CURVE.slice(0,last+1).forEach(([A,b],i)=>i?c.lineTo(X(A),Y(b)):c.moveTo(X(A),Y(b))); c.stroke();
  NK.forEach(k=>{ const d=NUC[k], b=(d.Z*MH+(d.A-d.Z)*MN-d.M)*UC/d.A; c.fillStyle=k===r.key?THEME.force:THEME.muted; c.beginPath(); c.arc(X(d.A),Y(b),k===r.key?9:5,0,7); c.fill(); });
  arrow(c,X(4)+8,Y(5.6),X(40),Y(7.4),THEME.gold,null,3); arrow(c,X(235)-6,Y(6.9),X(110),Y(7.6),THEME.fric,null,3);
  label(c,tx('c.fus'),X(12),Y(4.6),THEME.gold,12); label(c,tx('c.fis'),X(190),Y(6.4),THEME.fric,12);
  const pulse=done?1:0.7+0.3*Math.sin(t*4); label(c,r.key+' · '+fmt(r.per,2)+' '+u,clamp(X(r.A),gx+60,gx+gw-60),Y(r.per)-24-6*pulse,THEME.force,14);
  label(c,'⁵⁶Fe · '+tx('c.top'),X(56),gy+8,THEME.muted,11);
  // the nucleus: separate nucleons come together and lose mass Δm
  const nx=150, ny=455, A=r.A, show=Math.min(A,60), R=clamp(10+4*Math.cbrt(show),14,34), ph=done?1:clamp(((t%6)-1)/2,0,1), e=ph*ph*(3-2*ph);
  for(let i=0;i<show;i++){ const a=i*2.399, rr2=R*Math.sqrt((i+0.5)/show), px=nx+rr2*Math.cos(a), py=ny+rr2*Math.sin(a), fx=nx+(70+(i*37)%60)*Math.cos(a*1.3), fy=ny+(40+(i*23)%35)*Math.sin(a*1.3);
    c.fillStyle=i<Math.round(show*r.Z/A)?'#e53935':'#90a4ae'; c.beginPath(); c.arc(fx+(px-fx)*e,fy+(py-fy)*e,6,0,7); c.fill(); }
  label(c,r.Z+' p + '+r.N+' n',nx,ny-72,ink,13);
  // a balance: free nucleons are heavier than the nucleus by Δm
  const bx=420, by=430, tilt=clamp(0.04+r.dm*0.05,0.04,0.2)*(done?1:clamp(t%6/2,0,1));
  c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+70); c.stroke(); c.fillStyle=ink; c.fillRect(bx-30,by+70,60,8);
  c.save(); c.translate(bx,by); c.rotate(-tilt); c.beginPath(); c.moveTo(-110,0); c.lineTo(110,0); c.stroke();
  c.fillStyle=THEME.gold; rr(c,-140,10,60,14,4); c.fill(); rr(c,80,10,60,14,4); c.fill(); c.restore();
  label(c,'Z mₚ + N mₙ',bx-110,by+56+110*Math.sin(tilt),THEME.gold,12); label(c,'M',bx+110,by+56-110*Math.sin(tilt),THEME.gold,12);
  label(c,'Δm = '+fmt(r.dm,5)+' u',bx,by-26,THEME.force,14);
  // the example
  const ox=765; c.fillStyle=THEME.panel; rr(c,600,110,340,220,14); c.fill();
  if(id==='sun'){ const g=c.createRadialGradient(ox,215,10,ox,215,80); g.addColorStop(0,'#fff59d'); g.addColorStop(1,'#ff9800'); c.fillStyle=g; c.beginPath(); c.arc(ox,215,70+(done?0:3*Math.sin(t*3)),0,7); c.fill();
    c.strokeStyle='#ffcc80'; c.lineWidth=3; for(let k=0;k<12;k++){ const a=k*Math.PI/6+(done?0:t*0.3); c.beginPath(); c.moveTo(ox+80*Math.cos(a),215+80*Math.sin(a)); c.lineTo(ox+96*Math.cos(a),215+96*Math.sin(a)); c.stroke(); } }
  else if(id==='reactor'){ c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(650,300); c.quadraticCurveTo(680,220,660,150); c.lineTo(740,150); c.quadraticCurveTo(720,220,750,300); c.closePath(); c.fill();
    c.fillStyle='rgba(236,239,241,0.8)'; for(let k=0;k<4;k++){ const yy=done?120:140-((t*20+k*12)%50); c.beginPath(); c.arc(690+k*8,yy,14+k*2,0,7); c.fill(); }
    c.fillStyle='#78909c'; rr(c,780,200,120,100,8); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(800,230,80,40); }
  else if(id==='iron'){ c.fillStyle='#616161'; c.fillRect(650,260,230,40); c.fillStyle='#ff7043'; const glow=done?0.8:0.6+0.3*Math.sin(t*2); c.globalAlpha=glow; c.fillRect(690,200,150,60); c.globalAlpha=1;
    c.fillStyle='#424242'; c.beginPath(); c.moveTo(690,200); c.lineTo(640,170); c.lineTo(890,170); c.lineTo(840,200); c.closePath(); c.fill(); }
  else { const by2=done?200:200+8*Math.sin(t*1.5); c.fillStyle='#ec407a'; c.beginPath(); c.ellipse(ox,by2,48,58,0,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(ox,by2+58); c.quadraticCurveTo(ox-20,by2+90,ox,320); c.stroke();
    c.fillStyle='#fff'; c.globalAlpha=0.5; c.beginPath(); c.ellipse(ox-18,by2-20,10,16,-0.4,0,7); c.fill(); c.globalAlpha=1; }
  label(c,exName(this,ex),ox,312,ink,13);
  label(c,'BE = '+fmt(r.BE)+' '+u,610,360,THEME.vel,14,'left');
  label(c,fmt(clamp(+p.m||1,0.01,1000))+' g → '+sci(r.E)+' J',610,394,THEME.fric,14,'left');
  label(c,'≈ '+sci(r.coal)+' t '+tx('c.coal'),610,428,THEME.muted,13,'left');
  readout(c,['Δm = Z mₚ + N mₙ − M','BE = Δm × 931.5 = '+fmt(r.BE)+' '+u,'R = 1.2 A^⅓ = '+fmt(1.2*Math.cbrt(r.A),2)+' fm'],W-400,12);
},
problems(p,r,ex){
  const u=tx('c.mev');
  const cur={from:true,q:tx('q1',{nuc:r.key,M:fmt(r.M,6)}),steps:[`Δm = ${r.Z} × 1.007825 + ${r.N} × 1.008665 − ${fmt(r.M,6)} = ${fmt(r.dm,5)} u`,`BE = ${fmt(r.dm,5)} × 931.5 = ${fmt(r.BE)}`,`BE ÷ A = ${fmt(r.BE)} ÷ ${r.A}`],ans:tx('aper',{v:fmt(r.per,2),u})};
  const c2=pick([[0.0304,4],[0.0989,12],[0.137,16],[0.5285,56]]);
  const q2={q:tx('q2',{dm:c2[0],A:c2[1]}),steps:['BE = Δm × 931.5',`BE = ${c2[0]} × 931.5 = ${fmt(c2[0]*UC)}`,`BE ÷ A = ${fmt(c2[0]*UC)} ÷ ${c2[1]}`],ans:tx('aper',{v:fmt(c2[0]*UC/c2[1],2),u})};
  const c3=pick([[28.3,4],[92.2,12],[127.6,16],[492.3,56]]);
  const q3={q:tx('q3',{BE:c3[0],A:c3[1]}),steps:['BE ÷ A',`${c3[0]} ÷ ${c3[1]}`],ans:tx('aper',{v:fmt(c3[0]/c3[1],2),u})};
  const b4=pick([8.4,8.5,8.6]);
  const q4={q:tx('q4',{b:b4}),steps:[tx('s4'),`E ≈ 235 × (${b4} − 7.6)`],ans:tx('a4',{E:fmt(235*(b4-7.6)),u})};
  const A5=pick([8,27,64,125,216]), c5=Math.round(Math.cbrt(A5));
  const q5={q:tx('q5',{A:A5}),steps:['R = R₀ A^⅓,  R₀ = 1.2 fm',`R = 1.2 × ${A5}^⅓ = 1.2 × ${c5}`],ans:`R = ${fmt(1.2*c5,2)} fm`};
  const P6=pick([['¹²C',6,6,'¹⁴C',6,8,'iso'],['¹⁴C',6,8,'¹⁴N',7,7,'bar'],['¹⁴C',6,8,'¹⁶O',8,8,'ton'],['³H',1,2,'³He',2,1,'bar'],['²H',1,1,'³H',1,2,'iso'],['³⁹K',19,20,'⁴⁰Ca',20,20,'ton'],['²³⁵U',92,143,'²³⁸U',92,146,'iso']]);
  const q6={q:tx('q6',{a:P6[0],b:P6[3]}),steps:[`${P6[0]}: Z = ${P6[1]}, N = ${P6[2]}, A = ${P6[1]+P6[2]}`,`${P6[3]}: Z = ${P6[4]}, N = ${P6[5]}, A = ${P6[4]+P6[5]}`,tx('r.'+P6[6])],ans:tx('k.'+P6[6])};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}; let k=null;
  if(x.has(q,KW.n235||[])) k='²³⁵U'; else if(x.has(q,KW.n56||[])) k='⁵⁶Fe'; else if(x.has(q,KW.n16||[])) k='¹⁶O'; else if(x.has(q,KW.n12||[])) k='¹²C'; else if(x.has(q,KW.n4||[])) k='⁴He'; else if(x.has(q,KW.n2||[])) k='²H';
  if(k){ setP('nuc',k,tx('p.nuc')+' = '+k); const A=String(NUC[k].A); nums.filter(n=>!n.kind&&Math.abs(n.v)===+A).forEach(n=>n.kind='used'); }
  const ms=x.byKind('mass'); if(ms[0]){ const g=ms[0].v*ms[0].f*1000; ms[0].kind='used'; setP('m',g,tx('p.m')+' = '+fmt(g)+' g'); }
},
tests:[
  ["en","binding energy per nucleon of iron-56 in 56 g of iron from a steel plant","iron",{"nuc":"⁵⁶Fe","m":56}],
  ["en","binding energy of uranium-235 in a fission reactor, 1 g of fuel","reactor",{"nuc":"²³⁵U","m":1}],
  ["en","fusion in the Sun: binding energy of deuterium, 2 g","sun",{"nuc":"²H","m":2}],
  ["en","helium nucleus (alpha particle): binding energy per nucleon, balloon with 0.5 g of helium","helium",{"nuc":"⁴He","m":0.5}],
  ["en","binding energy per nucleon of carbon-12, 12 g","helium",{"nuc":"¹²C","m":12}],
  ["es","energía de enlace por nucleón del hierro-56 en 56 g de hierro de una acería","iron",{"nuc":"⁵⁶Fe","m":56}],
  ["es","energía de enlace del uranio-235 en un reactor de fisión, 2 g de combustible","reactor",{"nuc":"²³⁵U","m":2}],
  ["hi","सूर्य में संलयन: ड्यूटेरियम की बंधन ऊर्जा, 2 g","sun",{"nuc":"²H","m":2}],
  ["hi","हीलियम नाभिक की प्रति न्यूक्लिऑन बंधन ऊर्जा, गुब्बारे में 0.5 g हीलियम","helium",{"nuc":"⁴He","m":0.5}],
  ["te","యురేనియం-235 బంధన శక్తి, విచ్ఛిత్తి రియాక్టర్, 1 g ఇంధనం","reactor",{"nuc":"²³⁵U","m":1}],
  ["te","ఇనుము-56 న్యూక్లియాన్‌కు బంధన శక్తి, ఉక్కు కర్మాగారం, 56 g","iron",{"nuc":"⁵⁶Fe","m":56}],
  ["ta","சூரியனில் அணுக்கரு இணைவு: டியூட்டிரியத்தின் பிணைப்பு ஆற்றல், 2 g","sun",{"nuc":"²H","m":2}],
  ["ta","ஹீலியம் அணுக்கருவின் பிணைப்பு ஆற்றல், பலூனில் 0.5 g ஹீலியம்","helium",{"nuc":"⁴He","m":0.5}],
  ["kn","ಕಬ್ಬಿಣ-56 ರ ಬಂಧನ ಶಕ್ತಿ, ಉಕ್ಕಿನ ಕಾರ್ಖಾನೆ, 56 g","iron",{"nuc":"⁵⁶Fe","m":56}],
  ["kn","ಯುರೇನಿಯಂ-235 ಬಂಧನ ಶಕ್ತಿ, ವಿದಳನ ರಿಯಾಕ್ಟರ್, 1 g ಇಂಧನ","reactor",{"nuc":"²³⁵U","m":1}]
],
i18n:{
 en:{
  "sw.nH2":"deuterium (heavy hydrogen)","sw.nHe4":"helium-4","sw.nC12":"carbon-12","sw.nO16":"oxygen-16","sw.nFe56":"iron-56","sw.nU235":"uranium-235","sw.bigM":"{x} million","sw.bigB":"{x} billion","sw.bigT":"{x} trillion","sw.sun":"In the Sun, light nuclei fuse (join).","sw.reactor":"In a power-station reactor, heavy nuclei split.","sw.iron":"Iron is the most tightly held-together nucleus.","sw.helium":"Radioactive rocks shoot out helium nuclei (alpha particles).","sw.here11":"Here: {key}, {name}: {Z} proton + {N} neutron; sample {mg} g.","sw.here1N":"Here: {key}, {name}: {Z} proton + {N} neutrons; sample {mg} g.","sw.hereN1":"Here: {key}, {name}: {Z} protons + {N} neutron; sample {mg} g.","sw.hereNN":"Here: {key}, {name}: {Z} protons + {N} neutrons; sample {mg} g.","sw.surprise":"Surprise: the parts weigh <b>more</b> apart than joined. The missing mass became the energy gluing them: the <b>binding energy</b>.","sw.parts":"Parts: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u missing (u: atomic mass unit). Energy = {dm} × 931.5 {e2} <b>{BE} MeV</b> (million electron-volts), or {BE} ÷ {A} {e3} {per} MeV per particle.","sw.top":"Iron sits at the <b>top</b> of the curve (8.79): joining or splitting it gives no energy.","sw.fuse":"That is below iron's 8.79, so <b>fusing</b> light nuclei into bigger ones releases energy, as in the Sun.","sw.split":"That is below iron's 8.79, so <b>splitting</b> this heavy nucleus into middle-sized ones releases energy, as in a reactor.","sw.pull":"Pulling apart every nucleus in {mg} g would take about {E} J (joules), like burning {coal} tonnes of coal.","sw.safeSun":"Never look straight at the Sun: it damages eyes.","sw.safeRad":"Radioactive materials are handled only by trained staff.","sw.try":"Try it: switch nucleus and watch the pink dot move along the curve; iron-56 sits at the peak.",
  "aper":"BE ÷ A = {v} {u} per nucleon","a4":"E ≈ {E} {u} per fission",
  "name":"Mass Defect & Binding Energy per Nucleon",
  "fsub":"Z protons + N neutrons → nucleus of mass M (atomic masses in u); Δm = mass defect, BE = binding energy (1 u = 931.5 MeV), A = Z + N nucleons",
  "idea":"A nucleus weighs less than the protons and neutrons it is made of. The missing mass Δm became the binding energy BE = Δm c² that holds the nucleus together. Dividing by the number of nucleons gives BE per nucleon, which rises to a peak near iron-56 and falls for heavy nuclei: joining light nuclei (fusion) or splitting heavy ones (fission) moves towards iron and releases energy.",
  "p.nuc":"nucleus","p.m":"mass of the sample",
  "ex.sun":"☀️ Fusion in the Sun","ex.reactor":"⚛️ Fission reactor","ex.iron":"🏭 Iron: the most stable","ex.helium":"🎈 Helium nucleus",
  "v.ZN":"protons + neutrons","v.dm":"mass defect Δm","v.BE":"binding energy BE","v.per":"BE per nucleon","v.E":"energy to split the whole sample","v.coal":"same as burning coal",
  "t1":"{nuc}: {Z} protons and {N} neutrons weigh {dm} u more than the nucleus. BE = Δm × 931.5 = {BE} {u}, or {per} {u} per nucleon.",
  "t2lo":"{nuc} is lighter than iron and less tightly bound ({per} {u} against 8.79 for iron-56): fusing light nuclei climbs the curve and releases energy.",
  "t2hi":"{nuc} is heavier than iron and less tightly bound ({per} {u} against 8.79 for iron-56): splitting it into middle-sized nuclei releases energy.",
  "t2fe":"Iron-56 sits at the top of the curve with {per} {u} per nucleon: neither fusion nor fission of iron releases energy.",
  "t3.sun":"Ask: the Sun turns hydrogen into helium. Why does that release energy, when helium is heavier?",
  "t3.reactor":"Ask: why does splitting one heavy nucleus into two middle-sized ones release about 200 MeV?",
  "t3.iron":"Ask: why do stars stop getting energy from fusion once their core turns to iron?",
  "t3.helium":"Ask: why is the helium nucleus (alpha particle) so stable compared with its neighbours on the curve?",
  "t4.sun":"In the Sun, four protons end up as one helium-4 nucleus, releasing about 27 MeV each time; that is why sunlight can last billions of years.",
  "t4.reactor":"Splitting uranium-235 (7.6 MeV per nucleon) into fragments near 8.5 MeV per nucleon releases about 200 MeV per fission; {m} g holds {E} J of binding energy.",
  "t4.iron":"Separating every nucleus in {m} g of iron would need {E} J, like burning {coal} tonnes of coal.",
  "t4.helium":"The 4 nucleons of helium-4 are bound by {BE} {u}; that is why alpha particles come out whole in radioactive decay.",
  "q1":"On the board: {nuc} has an atomic mass of {M} u. With mₚ (¹H atom) = 1.007825 u and mₙ = 1.008665 u, find the mass defect, the binding energy and the binding energy per nucleon.",
  "q2":"A nucleus with A = {A} has a mass defect of {dm} u. Find its binding energy and the binding energy per nucleon.",
  "q3":"A nucleus with {A} nucleons has a binding energy of {BE} MeV. Find the binding energy per nucleon.",
  "q4":"Uranium-235 (7.6 MeV per nucleon) splits into fragments with about {b} MeV per nucleon. Estimate the energy released.",
  "s4":"E ≈ A × (BE/A of fragments − BE/A of uranium)",
  "c.mev":"MeV","c.fus":"fusion","c.fis":"fission","c.top":"peak","c.coal":"of coal",
  "v.R":"nuclear radius R",
  "t5":"Size of a nucleus: R = R₀ A^⅓ with R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m), so {nuc} (A = {A}) has R = {R} fm. Volume grows like A, so every nucleus has about the same enormous density, about 2.3 × 10¹⁷ kg/m³.",
  "t6":"This nucleus has Z = {Z} protons, N = {N} neutrons and A = {A}. Isotopes have the same Z (¹²C, ¹⁴C); isobars have the same A (¹⁴C, ¹⁴N); isotones have the same N (¹⁴C and ¹⁶O, both N = 8). Atomic masses are given in u: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}.",
  "q5":"Find the radius of a nucleus with mass number A = {A}. (R₀ = 1.2 fm)",
  "q6":"Are {a} and {b} isotopes, isobars or isotones?",
  "r.iso":"same Z, different A",
  "r.bar":"same A, different Z",
  "r.ton":"same N, different Z",
  "k.iso":"isotopes",
  "k.bar":"isobars",
  "k.ton":"isotones"
 },
 es:{
  "sw.nH2":"deuterio (hidrógeno pesado)","sw.nHe4":"helio-4","sw.nC12":"carbono-12","sw.nO16":"oxígeno-16","sw.nFe56":"hierro-56","sw.nU235":"uranio-235","sw.bigM":"{x} millones","sw.bigB":"{x} mil millones","sw.bigT":"{x} billones","sw.sun":"En el Sol, los núcleos ligeros se fusionan (se unen).","sw.reactor":"En el reactor de una central, los núcleos pesados se parten.","sw.iron":"El hierro es el núcleo más fuertemente unido.","sw.helium":"Las rocas radiactivas lanzan núcleos de helio (partículas alfa).","sw.here11":"Aquí: {key}, {name}: {Z} protón + {N} neutrón; muestra de {mg} g.","sw.here1N":"Aquí: {key}, {name}: {Z} protón + {N} neutrones; muestra de {mg} g.","sw.hereN1":"Aquí: {key}, {name}: {Z} protones + {N} neutrón; muestra de {mg} g.","sw.hereNN":"Aquí: {key}, {name}: {Z} protones + {N} neutrones; muestra de {mg} g.","sw.surprise":"Sorpresa: las piezas pesan <b>más</b> separadas que unidas. La masa que falta se convirtió en la energía que las pega: la <b>energía de enlace</b>.","sw.parts":"Piezas: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u que faltan (u: unidad de masa atómica). Energía = {dm} × 931.5 {e2} <b>{BE} MeV</b> (millones de electronvoltios), o {BE} ÷ {A} {e3} {per} MeV por partícula.","sw.top":"El hierro está en la <b>cima</b> de la curva (8.79): unirlo o partirlo no da energía.","sw.fuse":"Eso está por debajo del 8.79 del hierro, así que <b>fusionar</b> núcleos ligeros en otros más grandes libera energía, como en el Sol.","sw.split":"Eso está por debajo del 8.79 del hierro, así que <b>partir</b> este núcleo pesado en otros medianos libera energía, como en un reactor.","sw.pull":"Separar todos los núcleos de {mg} g costaría unos {E} J (julios), como quemar {coal} toneladas de carbón.","sw.safeSun":"Nunca mires directamente al Sol: daña los ojos.","sw.safeRad":"Los materiales radiactivos solo los maneja personal capacitado.","sw.try":"Pruébalo: cambia de núcleo y mira cómo el punto rosa se mueve por la curva; el hierro-56 está en la cima.",
  "aper":"BE ÷ A = {v} {u} por nucleón","a4":"E ≈ {E} {u} por fisión",
  "name":"Defecto de masa y energía de enlace por nucleón",
  "fsub":"Z protones + N neutrones → núcleo de masa M (masas atómicas en u); Δm = defecto de masa, BE = energía de enlace (1 u = 931.5 MeV), A = Z + N nucleones",
  "idea":"Un núcleo pesa menos que los protones y neutrones que lo forman. La masa que falta, Δm, se convirtió en la energía de enlace BE = Δm c² que mantiene unido el núcleo. Dividiendo entre el número de nucleones se obtiene la energía de enlace por nucleón, que sube hasta un máximo cerca del hierro-56 y baja en los núcleos pesados: unir núcleos ligeros (fusión) o partir los pesados (fisión) acerca al hierro y libera energía.",
  "p.nuc":"núcleo","p.m":"masa de la muestra",
  "ex.sun":"☀️ Fusión en el Sol","ex.reactor":"⚛️ Reactor de fisión","ex.iron":"🏭 Hierro: el más estable","ex.helium":"🎈 Núcleo de helio",
  "v.ZN":"protones + neutrones","v.dm":"defecto de masa Δm","v.BE":"energía de enlace BE","v.per":"energía de enlace por nucleón","v.E":"energía para separar toda la muestra","v.coal":"igual que quemar carbón",
  "t1":"{nuc}: {Z} protones y {N} neutrones pesan {dm} u más que el núcleo. BE = Δm × 931.5 = {BE} {u}, o {per} {u} por nucleón.",
  "t2lo":"El {nuc} es más ligero que el hierro y está menos ligado ({per} {u} frente a 8.79 del hierro-56): fusionar núcleos ligeros sube por la curva y libera energía.",
  "t2hi":"El {nuc} es más pesado que el hierro y está menos ligado ({per} {u} frente a 8.79 del hierro-56): partirlo en núcleos medianos libera energía.",
  "t2fe":"El hierro-56 está en la cima de la curva con {per} {u} por nucleón: ni la fusión ni la fisión del hierro liberan energía.",
  "t3.sun":"Pregunta: el Sol convierte hidrógeno en helio. ¿Por qué libera energía si el helio pesa más?",
  "t3.reactor":"Pregunta: ¿por qué partir un núcleo pesado en dos medianos libera unos 200 MeV?",
  "t3.iron":"Pregunta: ¿por qué las estrellas dejan de obtener energía de la fusión cuando su núcleo se vuelve hierro?",
  "t3.helium":"Pregunta: ¿por qué el núcleo de helio (partícula alfa) es tan estable comparado con sus vecinos en la curva?",
  "t4.sun":"En el Sol, cuatro protones acaban como un núcleo de helio-4 y liberan unos 27 MeV cada vez; por eso la luz solar puede durar miles de millones de años.",
  "t4.reactor":"Partir el uranio-235 (7.6 MeV por nucleón) en fragmentos de unos 8.5 MeV por nucleón libera unos 200 MeV por fisión; {m} g contienen {E} J de energía de enlace.",
  "t4.iron":"Separar todos los núcleos de {m} g de hierro requeriría {E} J, como quemar {coal} toneladas de carbón.",
  "t4.helium":"Los 4 nucleones del helio-4 están ligados por {BE} {u}; por eso las partículas alfa salen enteras en la desintegración radiactiva.",
  "q1":"En la pizarra: el {nuc} tiene una masa atómica de {M} u. Con mₚ (átomo de ¹H) = 1.007825 u y mₙ = 1.008665 u, halla el defecto de masa, la energía de enlace y la energía de enlace por nucleón.",
  "q2":"Un núcleo con A = {A} tiene un defecto de masa de {dm} u. Halla su energía de enlace y la energía de enlace por nucleón.",
  "q3":"Un núcleo con {A} nucleones tiene una energía de enlace de {BE} MeV. Halla la energía de enlace por nucleón.",
  "q4":"El uranio-235 (7.6 MeV por nucleón) se parte en fragmentos con unos {b} MeV por nucleón. Estima la energía liberada.",
  "s4":"E ≈ A × (BE/A de los fragmentos − BE/A del uranio)",
  "c.mev":"MeV","c.fus":"fusión","c.fis":"fisión","c.top":"cima","c.coal":"de carbón",
  "v.R":"radio nuclear R",
  "t5":"Tamaño de un núcleo: R = R₀ A^⅓ con R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m), así que {nuc} (A = {A}) tiene R = {R} fm. El volumen crece como A, así que todos los núcleos tienen casi la misma densidad enorme, unos 2.3 × 10¹⁷ kg/m³.",
  "t6":"Este núcleo tiene Z = {Z} protones, N = {N} neutrones y A = {A}. Los isótopos tienen el mismo Z (¹²C, ¹⁴C); los isóbaros, el mismo A (¹⁴C, ¹⁴N); los isótonos, el mismo N (¹⁴C y ¹⁶O, ambos N = 8). Las masas atómicas se dan en u: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}.",
  "q5":"Halla el radio de un núcleo de número másico A = {A}. (R₀ = 1.2 fm)",
  "q6":"¿{a} y {b} son isótopos, isóbaros o isótonos?",
  "r.iso":"mismo Z, distinto A",
  "r.bar":"mismo A, distinto Z",
  "r.ton":"mismo N, distinto Z",
  "k.iso":"isótopos",
  "k.bar":"isóbaros",
  "k.ton":"isótonos"
 },
 hi:{
  "sw.nH2":"ड्यूटीरियम (भारी हाइड्रोजन)","sw.nHe4":"हीलियम-4","sw.nC12":"कार्बन-12","sw.nO16":"ऑक्सीजन-16","sw.nFe56":"लोहा-56","sw.nU235":"यूरेनियम-235","sw.bigM":"{x} मिलियन","sw.bigB":"{x} बिलियन","sw.bigT":"{x} ट्रिलियन","sw.sun":"सूर्य में हल्के नाभिक संलयित होते (जुड़ते) हैं।","sw.reactor":"बिजलीघर के रिएक्टर में भारी नाभिक टूटते हैं।","sw.iron":"लोहे का नाभिक सबसे कसकर बँधा होता है।","sw.helium":"रेडियोधर्मी चट्टानें हीलियम नाभिक (ऐल्फ़ा कण) फेंकती हैं।","sw.here11":"यहाँ: {key}, {name}: {Z} प्रोटॉन + {N} न्यूट्रॉन; नमूना {mg} g।","sw.here1N":"यहाँ: {key}, {name}: {Z} प्रोटॉन + {N} न्यूट्रॉन; नमूना {mg} g।","sw.hereN1":"यहाँ: {key}, {name}: {Z} प्रोटॉन + {N} न्यूट्रॉन; नमूना {mg} g।","sw.hereNN":"यहाँ: {key}, {name}: {Z} प्रोटॉन + {N} न्यूट्रॉन; नमूना {mg} g।","sw.surprise":"हैरानी की बात: भाग अलग-अलग होने पर जुड़े होने से <b>ज़्यादा</b> भारी होते हैं। गायब द्रव्यमान उन्हें जोड़ने वाली ऊर्जा बन गया: यही <b>बंधन ऊर्जा</b> है।","sw.parts":"भाग: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u कम (u: परमाणु द्रव्यमान इकाई)। ऊर्जा = {dm} × 931.5 {e2} <b>{BE} MeV</b> (मिलियन इलेक्ट्रॉन-वोल्ट), या {BE} ÷ {A} {e3} {per} MeV प्रति कण।","sw.top":"लोहा वक्र के <b>शिखर</b> (8.79) पर है: उसे जोड़ने या तोड़ने से कोई ऊर्जा नहीं मिलती।","sw.fuse":"यह लोहे के 8.79 से कम है, इसलिए हल्के नाभिकों को बड़े नाभिकों में <b>संलयित</b> करने से ऊर्जा निकलती है, जैसे सूर्य में।","sw.split":"यह लोहे के 8.79 से कम है, इसलिए इस भारी नाभिक को मध्यम आकार के नाभिकों में <b>तोड़ने</b> से ऊर्जा निकलती है, जैसे रिएक्टर में।","sw.pull":"{mg} g के हर नाभिक को अलग करने में लगभग {E} J (जूल) लगेंगे, जितना {coal} टन कोयला जलाने में।","sw.safeSun":"सूर्य को कभी सीधे न देखें: इससे आँखें ख़राब होती हैं।","sw.safeRad":"रेडियोधर्मी पदार्थ केवल प्रशिक्षित कर्मचारी ही संभालते हैं।","sw.try":"करके देखें: नाभिक बदलें और गुलाबी बिंदु को वक्र पर खिसकते देखें; लोहा-56 शिखर पर है।",
  "aper":"BE ÷ A = प्रति न्यूक्लिऑन {v} {u}","a4":"E ≈ प्रति विखंडन {E} {u}",
  "name":"द्रव्यमान क्षति और प्रति न्यूक्लिऑन बंधन ऊर्जा",
  "fsub":"Z प्रोटॉन + N न्यूट्रॉन → M द्रव्यमान का नाभिक (परमाणु द्रव्यमान u में); Δm = द्रव्यमान क्षति, BE = बंधन ऊर्जा (1 u = 931.5 मेगा eV), A = Z + N न्यूक्लिऑन",
  "idea":"नाभिक का द्रव्यमान उसे बनाने वाले प्रोटॉनों और न्यूट्रॉनों के कुल द्रव्यमान से कम होता है। यह कम हुआ द्रव्यमान Δm बंधन ऊर्जा BE = Δm c² बन जाता है, जो नाभिक को बाँधे रखती है। न्यूक्लिऑनों की संख्या से भाग देने पर प्रति न्यूक्लिऑन बंधन ऊर्जा मिलती है, जो लोहा-56 के पास शिखर पर पहुँचकर भारी नाभिकों में घटती है: हल्के नाभिकों को जोड़ना (संलयन) या भारी नाभिकों को तोड़ना (विखंडन) लोहे की ओर ले जाता है और ऊर्जा मुक्त करता है।",
  "p.nuc":"नाभिक","p.m":"नमूने का द्रव्यमान",
  "ex.sun":"☀️ सूर्य में संलयन","ex.reactor":"⚛️ विखंडन रिएक्टर","ex.iron":"🏭 लोहा: सबसे स्थायी","ex.helium":"🎈 हीलियम नाभिक",
  "v.ZN":"प्रोटॉन + न्यूट्रॉन","v.dm":"द्रव्यमान क्षति Δm","v.BE":"बंधन ऊर्जा BE","v.per":"प्रति न्यूक्लिऑन बंधन ऊर्जा","v.E":"पूरे नमूने को तोड़ने की ऊर्जा","v.coal":"इतना कोयला जलाने के बराबर",
  "t1":"{nuc}: {Z} प्रोटॉन और {N} न्यूट्रॉन का द्रव्यमान नाभिक से {dm} u अधिक है। BE = Δm × 931.5 = {BE} {u}, अर्थात प्रति न्यूक्लिऑन {per} {u}।",
  "t2lo":"{nuc} लोहे से हल्का है और कम बंधा है ({per} {u}, जबकि लोहा-56 का 8.79): हल्के नाभिकों का संलयन वक्र पर ऊपर ले जाता है और ऊर्जा मुक्त करता है।",
  "t2hi":"{nuc} लोहे से भारी है और कम बंधा है ({per} {u}, जबकि लोहा-56 का 8.79): इसे मध्यम नाभिकों में तोड़ने से ऊर्जा मुक्त होती है।",
  "t2fe":"लोहा-56 प्रति न्यूक्लिऑन {per} {u} के साथ वक्र के शिखर पर है: लोहे का न संलयन ऊर्जा देता है न विखंडन।",
  "t3.sun":"पूछिए: सूर्य हाइड्रोजन को हीलियम में बदलता है। हीलियम भारी है, फिर भी ऊर्जा क्यों निकलती है?",
  "t3.reactor":"पूछिए: एक भारी नाभिक को दो मध्यम नाभिकों में तोड़ने से लगभग 200 मेगा eV क्यों निकलता है?",
  "t3.iron":"पूछिए: तारे के केंद्र में लोहा बन जाने पर उसे संलयन से ऊर्जा मिलना क्यों बंद हो जाता है?",
  "t3.helium":"पूछिए: वक्र पर अपने पड़ोसियों की तुलना में हीलियम नाभिक (ऐल्फा कण) इतना स्थायी क्यों है?",
  "t4.sun":"सूर्य में चार प्रोटॉन अंत में एक हीलियम-4 नाभिक बनते हैं और हर बार लगभग 27 मेगा eV मुक्त होता है; इसीलिए सूर्य का प्रकाश अरबों वर्षों तक चल सकता है।",
  "t4.reactor":"यूरेनियम-235 (प्रति न्यूक्लिऑन 7.6 मेगा eV) को लगभग 8.5 मेगा eV प्रति न्यूक्लिऑन वाले खंडों में तोड़ने से हर विखंडन में लगभग 200 मेगा eV निकलता है; {m} g में {E} J बंधन ऊर्जा है।",
  "t4.iron":"{m} g लोहे के हर नाभिक को अलग करने के लिए {E} J चाहिए, जितना {coal} टन कोयला जलाने से मिलता है।",
  "t4.helium":"हीलियम-4 के 4 न्यूक्लिऑन {BE} {u} से बंधे हैं; इसीलिए रेडियोऐक्टिव क्षय में ऐल्फा कण पूरे के पूरे निकलते हैं।",
  "q1":"बोर्ड पर: {nuc} का परमाणु द्रव्यमान {M} u है। mₚ (¹H परमाणु) = 1.007825 u और mₙ = 1.008665 u लेकर द्रव्यमान क्षति, बंधन ऊर्जा और प्रति न्यूक्लिऑन बंधन ऊर्जा ज्ञात कीजिए।",
  "q2":"A = {A} वाले नाभिक की द्रव्यमान क्षति {dm} u है। उसकी बंधन ऊर्जा और प्रति न्यूक्लिऑन बंधन ऊर्जा ज्ञात कीजिए।",
  "q3":"{A} न्यूक्लिऑन वाले नाभिक की बंधन ऊर्जा {BE} मेगा eV है। प्रति न्यूक्लिऑन बंधन ऊर्जा ज्ञात कीजिए।",
  "q4":"यूरेनियम-235 (प्रति न्यूक्लिऑन 7.6 मेगा eV) लगभग {b} मेगा eV प्रति न्यूक्लिऑन वाले खंडों में टूटता है। मुक्त ऊर्जा का अनुमान लगाइए।",
  "s4":"E ≈ A × (खंडों का BE/A − यूरेनियम का BE/A)",
  "c.mev":"मेगा eV","c.fus":"संलयन","c.fis":"विखंडन","c.top":"शिखर","c.coal":"कोयला",
  "v.R":"नाभिक की त्रिज्या R",
  "t5":"नाभिक का आकार: R = R₀ A^⅓, R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m), इसलिए {nuc} (A = {A}) की R = {R} fm है। आयतन A के अनुपात में बढ़ता है, इसलिए हर नाभिक का घनत्व लगभग समान और बहुत बड़ा है, लगभग 2.3 × 10¹⁷ kg/m³।",
  "t6":"इस नाभिक में Z = {Z} प्रोटॉन, N = {N} न्यूट्रॉन और A = {A} है। समस्थानिकों का Z समान होता है (¹²C, ¹⁴C); समभारिकों का A समान (¹⁴C, ¹⁴N); समन्यूट्रॉनिकों का N समान (¹⁴C और ¹⁶O, दोनों N = 8)। परमाणु द्रव्यमान u में दिए जाते हैं: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}।",
  "q5":"द्रव्यमान संख्या A = {A} वाले नाभिक की त्रिज्या ज्ञात कीजिए। (R₀ = 1.2 fm)",
  "q6":"{a} और {b} समस्थानिक हैं, समभारिक हैं या समन्यूट्रॉनिक?",
  "r.iso":"Z समान, A अलग",
  "r.bar":"A समान, Z अलग",
  "r.ton":"N समान, Z अलग",
  "k.iso":"समस्थानिक",
  "k.bar":"समभारिक",
  "k.ton":"समन्यूट्रॉनिक"
 },
 te:{
  "sw.nH2":"డ్యూటీరియం (భార హైడ్రోజన్)","sw.nHe4":"హీలియం-4","sw.nC12":"కార్బన్-12","sw.nO16":"ఆక్సిజన్-16","sw.nFe56":"ఇనుము-56","sw.nU235":"యురేనియం-235","sw.bigM":"{x} మిలియన్","sw.bigB":"{x} బిలియన్","sw.bigT":"{x} ట్రిలియన్","sw.sun":"సూర్యునిలో తేలిక కేంద్రకాలు సంలీనమవుతాయి (కలుస్తాయి).","sw.reactor":"విద్యుత్ కేంద్రం రియాక్టర్‌లో భారీ కేంద్రకాలు విడిపోతాయి.","sw.iron":"ఇనుము కేంద్రకం అన్నిటికంటే గట్టిగా బంధించబడి ఉంటుంది.","sw.helium":"రేడియోధార్మిక శిలలు హీలియం కేంద్రకాలను (ఆల్ఫా కణాలు) విసురుతాయి.","sw.here11":"ఇక్కడ: {key}, {name}: {Z} ప్రోటాన్ + {N} న్యూట్రాన్; నమూనా {mg} g.","sw.here1N":"ఇక్కడ: {key}, {name}: {Z} ప్రోటాన్ + {N} న్యూట్రాన్లు; నమూనా {mg} g.","sw.hereN1":"ఇక్కడ: {key}, {name}: {Z} ప్రోటాన్లు + {N} న్యూట్రాన్; నమూనా {mg} g.","sw.hereNN":"ఇక్కడ: {key}, {name}: {Z} ప్రోటాన్లు + {N} న్యూట్రాన్లు; నమూనా {mg} g.","sw.surprise":"ఆశ్చర్యం: భాగాలు విడిగా ఉన్నప్పుడు కలిసి ఉన్నప్పటి కంటే <b>ఎక్కువ</b> బరువు ఉంటాయి. తగ్గిన ద్రవ్యరాశి వాటిని అతికించే శక్తిగా మారింది: అదే <b>బంధన శక్తి</b>.","sw.parts":"భాగాలు: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u తక్కువ (u: పరమాణు ద్రవ్యరాశి ప్రమాణం). శక్తి = {dm} × 931.5 {e2} <b>{BE} MeV</b> (మిలియన్ ఎలక్ట్రాన్-వోల్ట్‌లు), లేదా {BE} ÷ {A} {e3} {per} MeV ఒక్కో కణానికి.","sw.top":"ఇనుము వక్రం <b>శిఖరం</b> (8.79) వద్ద ఉంది: దాన్ని కలిపినా విడగొట్టినా శక్తి రాదు.","sw.fuse":"ఇది ఇనుము 8.79 కంటే తక్కువ, కాబట్టి తేలిక కేంద్రకాలను పెద్దవిగా <b>సంలీనం</b> చేస్తే శక్తి విడుదలవుతుంది, సూర్యునిలో లాగా.","sw.split":"ఇది ఇనుము 8.79 కంటే తక్కువ, కాబట్టి ఈ భారీ కేంద్రకాన్ని మధ్యస్థ కేంద్రకాలుగా <b>విడగొడితే</b> శక్తి విడుదలవుతుంది, రియాక్టర్‌లో లాగా.","sw.pull":"{mg} g లోని ప్రతి కేంద్రకాన్ని విడదీయడానికి సుమారు {E} J (జౌల్‌లు) కావాలి, {coal} టన్నుల బొగ్గు మండించినంత.","sw.safeSun":"సూర్యుని వైపు ఎప్పుడూ నేరుగా చూడకండి: కళ్ళు దెబ్బతింటాయి.","sw.safeRad":"రేడియోధార్మిక పదార్థాలను శిక్షణ పొందిన సిబ్బంది మాత్రమే పట్టుకుంటారు.","sw.try":"ప్రయత్నించండి: కేంద్రకాన్ని మార్చి, గులాబీ చుక్క వక్రం వెంట కదలడం చూడండి; ఇనుము-56 శిఖరం వద్ద ఉంటుంది.",
  "aper":"BE ÷ A = న్యూక్లియాన్‌కు {v} {u}","a4":"E ≈ ప్రతి విచ్ఛిత్తికి {E} {u}",
  "name":"ద్రవ్యరాశి లోపం & న్యూక్లియాన్‌కు బంధన శక్తి",
  "fsub":"Z ప్రోటాన్లు + N న్యూట్రాన్లు → M ద్రవ్యరాశి గల కేంద్రకం (పరమాణు ద్రవ్యరాశులు u లో); Δm = ద్రవ్యరాశి లోపం, BE = బంధన శక్తి (1 u = 931.5 మెగా eV), A = Z + N న్యూక్లియాన్లు",
  "idea":"కేంద్రకం ద్రవ్యరాశి దానిలోని ప్రోటాన్లు, న్యూట్రాన్ల మొత్తం ద్రవ్యరాశి కంటే తక్కువ. తగ్గిన ద్రవ్యరాశి Δm బంధన శక్తి BE = Δm c² గా మారి కేంద్రకాన్ని కలిపి ఉంచుతుంది. న్యూక్లియాన్ల సంఖ్యతో భాగిస్తే న్యూక్లియాన్‌కు బంధన శక్తి వస్తుంది; ఇది ఇనుము-56 దగ్గర గరిష్ఠమై భారీ కేంద్రకాలకు తగ్గుతుంది: తేలిక కేంద్రకాలను కలపడం (సంలీనం) లేదా భారీవాటిని విడగొట్టడం (విచ్ఛిత్తి) ఇనుము వైపు తీసుకెళ్ళి శక్తిని విడుదల చేస్తుంది.",
  "p.nuc":"కేంద్రకం","p.m":"నమూనా ద్రవ్యరాశి",
  "ex.sun":"☀️ సూర్యునిలో సంలీనం","ex.reactor":"⚛️ విచ్ఛిత్తి రియాక్టర్","ex.iron":"🏭 ఇనుము: అత్యంత స్థిరం","ex.helium":"🎈 హీలియం కేంద్రకం",
  "v.ZN":"ప్రోటాన్లు + న్యూట్రాన్లు","v.dm":"ద్రవ్యరాశి లోపం Δm","v.BE":"బంధన శక్తి BE","v.per":"న్యూక్లియాన్‌కు బంధన శక్తి","v.E":"మొత్తం నమూనాను విడగొట్టే శక్తి","v.coal":"ఇంత బొగ్గు మండించినంత",
  "t1":"{nuc}: {Z} ప్రోటాన్లు, {N} న్యూట్రాన్ల ద్రవ్యరాశి కేంద్రకం కంటే {dm} u ఎక్కువ. BE = Δm × 931.5 = {BE} {u}, అంటే న్యూక్లియాన్‌కు {per} {u}.",
  "t2lo":"{nuc} ఇనుము కంటే తేలిక, తక్కువ బంధితం ({per} {u}, ఇనుము-56 కు 8.79): తేలిక కేంద్రకాల సంలీనం వక్రంపై పైకి తీసుకెళ్ళి శక్తిని విడుదల చేస్తుంది.",
  "t2hi":"{nuc} ఇనుము కంటే భారీ, తక్కువ బంధితం ({per} {u}, ఇనుము-56 కు 8.79): దాన్ని మధ్యస్థ కేంద్రకాలుగా విడగొడితే శక్తి విడుదలవుతుంది.",
  "t2fe":"ఇనుము-56 న్యూక్లియాన్‌కు {per} {u} తో వక్రం శిఖరంపై ఉంది: ఇనుము సంలీనం గానీ విచ్ఛిత్తి గానీ శక్తిని ఇవ్వవు.",
  "t3.sun":"అడగండి: సూర్యుడు హైడ్రోజన్‌ను హీలియంగా మారుస్తాడు. హీలియం బరువైనదైనా శక్తి ఎందుకు విడుదలవుతుంది?",
  "t3.reactor":"అడగండి: ఒక భారీ కేంద్రకాన్ని రెండు మధ్యస్థ కేంద్రకాలుగా విడగొడితే సుమారు 200 మెగా eV ఎందుకు వస్తుంది?",
  "t3.iron":"అడగండి: నక్షత్రం కేంద్రం ఇనుముగా మారాక సంలీనం నుండి శక్తి రావడం ఎందుకు ఆగిపోతుంది?",
  "t3.helium":"అడగండి: వక్రంపై పక్కవాటితో పోలిస్తే హీలియం కేంద్రకం (ఆల్ఫా కణం) ఎందుకు ఇంత స్థిరం?",
  "t4.sun":"సూర్యునిలో నాలుగు ప్రోటాన్లు చివరికి ఒక హీలియం-4 కేంద్రకంగా మారి ప్రతిసారీ సుమారు 27 మెగా eV విడుదల చేస్తాయి; అందుకే సూర్యకాంతి కోట్ల సంవత్సరాలు ఉంటుంది.",
  "t4.reactor":"యురేనియం-235 (న్యూక్లియాన్‌కు 7.6 మెగా eV) ను సుమారు 8.5 మెగా eV ముక్కలుగా విడగొడితే ప్రతి విచ్ఛిత్తికి సుమారు 200 మెగా eV వస్తుంది; {m} g లో {E} J బంధన శక్తి ఉంది.",
  "t4.iron":"{m} g ఇనుములోని ప్రతి కేంద్రకాన్ని విడదీయడానికి {E} J కావాలి, {coal} టన్నుల బొగ్గు మండించినంత.",
  "t4.helium":"హీలియం-4 లోని 4 న్యూక్లియాన్లు {BE} {u} తో బంధించబడ్డాయి; అందుకే రేడియోధార్మిక క్షయంలో ఆల్ఫా కణాలు పూర్తిగా బయటకు వస్తాయి.",
  "q1":"బోర్డుపై: {nuc} పరమాణు ద్రవ్యరాశి {M} u. mₚ (¹H పరమాణువు) = 1.007825 u, mₙ = 1.008665 u తీసుకుని ద్రవ్యరాశి లోపం, బంధన శక్తి, న్యూక్లియాన్‌కు బంధన శక్తి కనుగొనండి.",
  "q2":"A = {A} గల కేంద్రకం ద్రవ్యరాశి లోపం {dm} u. దాని బంధన శక్తి, న్యూక్లియాన్‌కు బంధన శక్తి కనుగొనండి.",
  "q3":"{A} న్యూక్లియాన్లు గల కేంద్రకం బంధన శక్తి {BE} మెగా eV. న్యూక్లియాన్‌కు బంధన శక్తి కనుగొనండి.",
  "q4":"యురేనియం-235 (న్యూక్లియాన్‌కు 7.6 మెగా eV) సుమారు {b} మెగా eV న్యూక్లియాన్‌కు గల ముక్కలుగా విడిపోతుంది. విడుదలయ్యే శక్తిని అంచనా వేయండి.",
  "s4":"E ≈ A × (ముక్కల BE/A − యురేనియం BE/A)",
  "c.mev":"మెగా eV","c.fus":"సంలీనం","c.fis":"విచ్ఛిత్తి","c.top":"శిఖరం","c.coal":"బొగ్గు",
  "v.R":"కేంద్రక వ్యాసార్ధం R",
  "t5":"కేంద్రక పరిమాణం: R = R₀ A^⅓, R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m), కాబట్టి {nuc} (A = {A}) కు R = {R} fm. ఘనపరిమాణం A తో పెరుగుతుంది, కాబట్టి ప్రతి కేంద్రకానికీ దాదాపు ఒకే భారీ సాంద్రత, సుమారు 2.3 × 10¹⁷ kg/m³.",
  "t6":"ఈ కేంద్రకంలో Z = {Z} ప్రోటాన్లు, N = {N} న్యూట్రాన్లు, A = {A}. సమస్థానీయాలకు Z ఒకటే (¹²C, ¹⁴C); సమభారాలకు A ఒకటే (¹⁴C, ¹⁴N); సమన్యూట్రాన్‌లకు N ఒకటే (¹⁴C, ¹⁶O, రెండింటికీ N = 8). పరమాణు ద్రవ్యరాశులను u లో ఇస్తారు: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}.",
  "q5":"ద్రవ్యరాశి సంఖ్య A = {A} గల కేంద్రక వ్యాసార్ధం కనుక్కోండి. (R₀ = 1.2 fm)",
  "q6":"{a}, {b} సమస్థానీయాలా, సమభారాలా, సమన్యూట్రాన్‌లా?",
  "r.iso":"Z ఒకటే, A వేరు",
  "r.bar":"A ఒకటే, Z వేరు",
  "r.ton":"N ఒకటే, Z వేరు",
  "k.iso":"సమస్థానీయాలు",
  "k.bar":"సమభారాలు",
  "k.ton":"సమన్యూట్రాన్‌లు"
 },
 ta:{
  "sw.nH2":"டியூட்டீரியம் (கன ஹைட்ரஜன்)","sw.nHe4":"ஹீலியம்-4","sw.nC12":"கார்பன்-12","sw.nO16":"ஆக்சிஜன்-16","sw.nFe56":"இரும்பு-56","sw.nU235":"யுரேனியம்-235","sw.bigM":"{x} மில்லியன்","sw.bigB":"{x} பில்லியன்","sw.bigT":"{x} டிரில்லியன்","sw.sun":"சூரியனில் இலேசான அணுக்கருக்கள் இணைகின்றன (சேர்கின்றன).","sw.reactor":"மின் நிலைய அணு உலையில் கனமான அணுக்கருக்கள் பிளக்கின்றன.","sw.iron":"இரும்பு அணுக்கருவே மிக இறுக்கமாகப் பிணைக்கப்பட்டது.","sw.helium":"கதிரியக்கப் பாறைகள் ஹீலியம் அணுக்கருக்களை (ஆல்ஃபா துகள்கள்) வீசுகின்றன.","sw.here11":"இங்கே: {key}, {name}: {Z} புரோட்டான் + {N} நியூட்ரான்; மாதிரி {mg} g.","sw.here1N":"இங்கே: {key}, {name}: {Z} புரோட்டான் + {N} நியூட்ரான்கள்; மாதிரி {mg} g.","sw.hereN1":"இங்கே: {key}, {name}: {Z} புரோட்டான்கள் + {N} நியூட்ரான்; மாதிரி {mg} g.","sw.hereNN":"இங்கே: {key}, {name}: {Z} புரோட்டான்கள் + {N} நியூட்ரான்கள்; மாதிரி {mg} g.","sw.surprise":"ஆச்சரியம்: பாகங்கள் சேர்ந்திருப்பதை விடப் பிரிந்திருக்கும்போது <b>அதிக</b> எடை. காணாமல் போன நிறை அவற்றை ஒட்டும் ஆற்றலாக மாறியது: அதுவே <b>பிணைப்பு ஆற்றல்</b>.","sw.parts":"பாகங்கள்: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u குறைவு (u: அணு நிறை அலகு). ஆற்றல் = {dm} × 931.5 {e2} <b>{BE} MeV</b> (மில்லியன் எலக்ட்ரான்-வோல்ட்), அல்லது {BE} ÷ {A} {e3} {per} MeV ஒவ்வொரு துகளுக்கும்.","sw.top":"இரும்பு வளைவரையின் <b>உச்சியில்</b> (8.79) உள்ளது: அதை இணைத்தாலும் பிளந்தாலும் ஆற்றல் கிடைக்காது.","sw.fuse":"இது இரும்பின் 8.79 ஐ விடக் குறைவு, எனவே இலேசான அணுக்கருக்களைப் பெரியவையாக <b>இணைத்தால்</b> ஆற்றல் வெளிப்படுகிறது, சூரியனில் போல.","sw.split":"இது இரும்பின் 8.79 ஐ விடக் குறைவு, எனவே இந்தக் கனமான அணுக்கருவை நடுத்தர அணுக்கருக்களாகப் <b>பிளந்தால்</b> ஆற்றல் வெளிப்படுகிறது, அணு உலையில் போல.","sw.pull":"{mg} g இல் உள்ள ஒவ்வோர் அணுக்கருவையும் பிரிக்க ஏறக்குறைய {E} J (ஜூல்) தேவைப்படும், {coal} டன் நிலக்கரி எரிப்பது போல.","sw.safeSun":"சூரியனை ஒருபோதும் நேராகப் பார்க்காதீர்கள்: கண்களைச் சேதப்படுத்தும்.","sw.safeRad":"கதிரியக்கப் பொருள்களைப் பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே கையாள்கிறார்கள்.","sw.try":"முயன்று பாருங்கள்: அணுக்கருவை மாற்றி, இளஞ்சிவப்புப் புள்ளி வளைவரையில் நகர்வதைப் பாருங்கள்; இரும்பு-56 உச்சியில் உள்ளது.",
  "aper":"BE ÷ A = ஒரு துகளுக்கு {v} {u}","a4":"E ≈ ஒரு பிளவுக்கு {E} {u}",
  "name":"நிறை குறைபாடு & அணுக்கருத் துகளுக்கான பிணைப்பு ஆற்றல்",
  "fsub":"Z புரோட்டான்கள் + N நியூட்ரான்கள் → M நிறையுள்ள அணுக்கரு (அணு நிறைகள் u இல்); Δm = நிறை குறைபாடு, BE = பிணைப்பு ஆற்றல் (1 u = 931.5 மெகா eV), A = Z + N அணுக்கருத் துகள்கள்",
  "idea":"அணுக்கருவின் நிறை அதை உருவாக்கும் புரோட்டான்கள், நியூட்ரான்களின் மொத்த நிறையை விடக் குறைவு. குறைந்த நிறை Δm பிணைப்பு ஆற்றல் BE = Δm c² ஆக மாறி அணுக்கருவைப் பிணைத்து வைக்கிறது. அணுக்கருத் துகள்களின் எண்ணிக்கையால் வகுத்தால் ஒரு துகளுக்கான பிணைப்பு ஆற்றல் கிடைக்கிறது; இது இரும்பு-56 அருகே உச்சம் அடைந்து கனமான அணுக்கருக்களில் குறைகிறது: இலேசான அணுக்கருக்களை இணைப்பது (இணைவு) அல்லது கனமானவற்றைப் பிளப்பது (பிளவு) இரும்பை நோக்கிச் சென்று ஆற்றலை வெளியிடுகிறது.",
  "p.nuc":"அணுக்கரு","p.m":"மாதிரியின் நிறை",
  "ex.sun":"☀️ சூரியனில் அணுக்கரு இணைவு","ex.reactor":"⚛️ அணுக்கரு பிளவு உலை","ex.iron":"🏭 இரும்பு: மிக நிலையானது","ex.helium":"🎈 ஹீலியம் அணுக்கரு",
  "v.ZN":"புரோட்டான்கள் + நியூட்ரான்கள்","v.dm":"நிறை குறைபாடு Δm","v.BE":"பிணைப்பு ஆற்றல் BE","v.per":"ஒரு துகளுக்கான பிணைப்பு ஆற்றல்","v.E":"முழு மாதிரியையும் பிரிக்கும் ஆற்றல்","v.coal":"இவ்வளவு நிலக்கரி எரிப்பதற்குச் சமம்",
  "t1":"{nuc}: {Z} புரோட்டான்கள், {N} நியூட்ரான்களின் நிறை அணுக்கருவை விட {dm} u அதிகம். BE = Δm × 931.5 = {BE} {u}, அதாவது ஒரு துகளுக்கு {per} {u}.",
  "t2lo":"{nuc} இரும்பை விட இலேசானது, குறைவாகப் பிணைந்தது ({per} {u}, இரும்பு-56 க்கு 8.79): இலேசான அணுக்கருக்களின் இணைவு வளைவில் மேலே சென்று ஆற்றலை வெளியிடுகிறது.",
  "t2hi":"{nuc} இரும்பை விடக் கனமானது, குறைவாகப் பிணைந்தது ({per} {u}, இரும்பு-56 க்கு 8.79): அதை நடுத்தர அணுக்கருக்களாகப் பிளந்தால் ஆற்றல் வெளிவருகிறது.",
  "t2fe":"இரும்பு-56 ஒரு துகளுக்கு {per} {u} உடன் வளைவின் உச்சியில் உள்ளது: இரும்பின் இணைவோ பிளவோ ஆற்றல் தருவதில்லை.",
  "t3.sun":"கேளுங்கள்: சூரியன் ஹைட்ரஜனை ஹீலியமாக மாற்றுகிறது. ஹீலியம் கனமானதாக இருந்தும் ஏன் ஆற்றல் வெளிவருகிறது?",
  "t3.reactor":"கேளுங்கள்: ஒரு கனமான அணுக்கருவை இரண்டு நடுத்தர அணுக்கருக்களாகப் பிளந்தால் ஏன் சுமார் 200 மெகா eV வெளிவருகிறது?",
  "t3.iron":"கேளுங்கள்: விண்மீனின் மையம் இரும்பாக மாறியபின் இணைவிலிருந்து ஆற்றல் கிடைப்பது ஏன் நின்றுவிடுகிறது?",
  "t3.helium":"கேளுங்கள்: வளைவில் அண்டையவற்றை விட ஹீலியம் அணுக்கரு (ஆல்ஃபா துகள்) ஏன் இவ்வளவு நிலையானது?",
  "t4.sun":"சூரியனில் நான்கு புரோட்டான்கள் இறுதியில் ஒரு ஹீலியம்-4 அணுக்கருவாகி ஒவ்வொரு முறையும் சுமார் 27 மெகா eV வெளியிடுகின்றன; அதனால்தான் சூரிய ஒளி பல நூறு கோடி ஆண்டுகள் நீடிக்கிறது.",
  "t4.reactor":"யுரேனியம்-235 (ஒரு துகளுக்கு 7.6 மெகா eV) ஐ சுமார் 8.5 மெகா eV துண்டுகளாகப் பிளந்தால் ஒவ்வொரு பிளவிலும் சுமார் 200 மெகா eV வெளிவருகிறது; {m} g இல் {E} J பிணைப்பு ஆற்றல் உள்ளது.",
  "t4.iron":"{m} g இரும்பின் ஒவ்வொரு அணுக்கருவையும் பிரிக்க {E} J தேவை, {coal} டன் நிலக்கரி எரிப்பதற்குச் சமம்.",
  "t4.helium":"ஹீலியம்-4 இன் 4 துகள்கள் {BE} {u} ஆல் பிணைந்துள்ளன; அதனால்தான் கதிரியக்கச் சிதைவில் ஆல்ஃபா துகள்கள் முழுமையாக வெளிவருகின்றன.",
  "q1":"பலகையில்: {nuc} இன் அணு நிறை {M} u. mₚ (¹H அணு) = 1.007825 u, mₙ = 1.008665 u எனக் கொண்டு நிறை குறைபாடு, பிணைப்பு ஆற்றல், ஒரு துகளுக்கான பிணைப்பு ஆற்றல் ஆகியவற்றைக் காண்க.",
  "q2":"A = {A} உள்ள அணுக்கருவின் நிறை குறைபாடு {dm} u. அதன் பிணைப்பு ஆற்றலையும் ஒரு துகளுக்கான பிணைப்பு ஆற்றலையும் காண்க.",
  "q3":"{A} துகள்கள் உள்ள அணுக்கருவின் பிணைப்பு ஆற்றல் {BE} மெகா eV. ஒரு துகளுக்கான பிணைப்பு ஆற்றலைக் காண்க.",
  "q4":"யுரேனியம்-235 (ஒரு துகளுக்கு 7.6 மெகா eV) சுமார் {b} மெகா eV கொண்ட துண்டுகளாகப் பிளக்கிறது. வெளிவரும் ஆற்றலை மதிப்பிடுக.",
  "s4":"E ≈ A × (துண்டுகளின் BE/A − யுரேனியத்தின் BE/A)",
  "c.mev":"மெகா eV","c.fus":"இணைவு","c.fis":"பிளவு","c.top":"உச்சம்","c.coal":"நிலக்கரி",
  "v.R":"அணுக்கரு ஆரம் R",
  "t5":"அணுக்கருவின் அளவு: R = R₀ A^⅓, R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m); எனவே {nuc} (A = {A}) க்கு R = {R} fm. கனஅளவு A உடன் வளர்வதால் எல்லா அணுக்கருக்களுக்கும் ஏறக்குறைய ஒரே மிகப்பெரிய அடர்த்தி, சுமார் 2.3 × 10¹⁷ kg/m³.",
  "t6":"இந்த அணுக்கருவில் Z = {Z} புரோட்டான்கள், N = {N} நியூட்ரான்கள், A = {A}. ஐசோடோப்புகளுக்கு Z ஒன்றே (¹²C, ¹⁴C); ஐசோபார்களுக்கு A ஒன்றே (¹⁴C, ¹⁴N); ஐசோடோன்களுக்கு N ஒன்றே (¹⁴C, ¹⁶O, இரண்டுக்கும் N = 8). அணு நிறைகள் u இல் தரப்படுகின்றன: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}.",
  "q5":"நிறை எண் A = {A} உள்ள அணுக்கருவின் ஆரம் காண்க. (R₀ = 1.2 fm)",
  "q6":"{a}, {b} ஐசோடோப்புகளா, ஐசோபார்களா, ஐசோடோன்களா?",
  "r.iso":"Z ஒன்றே, A வேறு",
  "r.bar":"A ஒன்றே, Z வேறு",
  "r.ton":"N ஒன்றே, Z வேறு",
  "k.iso":"ஐசோடோப்புகள்",
  "k.bar":"ஐசோபார்கள்",
  "k.ton":"ஐசோடோன்கள்"
 },
 kn:{
  "sw.nH2":"ಡ್ಯೂಟೀರಿಯಂ (ಭಾರ ಹೈಡ್ರೋಜನ್)","sw.nHe4":"ಹೀಲಿಯಂ-4","sw.nC12":"ಕಾರ್ಬನ್-12","sw.nO16":"ಆಮ್ಲಜನಕ-16","sw.nFe56":"ಕಬ್ಬಿಣ-56","sw.nU235":"ಯುರೇನಿಯಂ-235","sw.bigM":"{x} ಮಿಲಿಯನ್","sw.bigB":"{x} ಬಿಲಿಯನ್","sw.bigT":"{x} ಟ್ರಿಲಿಯನ್","sw.sun":"ಸೂರ್ಯನಲ್ಲಿ ಹಗುರ ಬೀಜಕೇಂದ್ರಗಳು ಸಮ್ಮಿಳನಗೊಳ್ಳುತ್ತವೆ (ಸೇರುತ್ತವೆ).","sw.reactor":"ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಭಾರ ಬೀಜಕೇಂದ್ರಗಳು ಒಡೆಯುತ್ತವೆ.","sw.iron":"ಕಬ್ಬಿಣದ ಬೀಜಕೇಂದ್ರ ಅತ್ಯಂತ ಬಿಗಿಯಾಗಿ ಬಂಧಿತವಾಗಿದೆ.","sw.helium":"ವಿಕಿರಣಶೀಲ ಬಂಡೆಗಳು ಹೀಲಿಯಂ ಬೀಜಕೇಂದ್ರಗಳನ್ನು (ಆಲ್ಫಾ ಕಣಗಳು) ಹೊರಸೂಸುತ್ತವೆ.","sw.here11":"ಇಲ್ಲಿ: {key}, {name}: {Z} ಪ್ರೋಟಾನ್ + {N} ನ್ಯೂಟ್ರಾನ್; ಮಾದರಿ {mg} g.","sw.here1N":"ಇಲ್ಲಿ: {key}, {name}: {Z} ಪ್ರೋಟಾನ್ + {N} ನ್ಯೂಟ್ರಾನ್‌ಗಳು; ಮಾದರಿ {mg} g.","sw.hereN1":"ಇಲ್ಲಿ: {key}, {name}: {Z} ಪ್ರೋಟಾನ್‌ಗಳು + {N} ನ್ಯೂಟ್ರಾನ್; ಮಾದರಿ {mg} g.","sw.hereNN":"ಇಲ್ಲಿ: {key}, {name}: {Z} ಪ್ರೋಟಾನ್‌ಗಳು + {N} ನ್ಯೂಟ್ರಾನ್‌ಗಳು; ಮಾದರಿ {mg} g.","sw.surprise":"ಅಚ್ಚರಿ: ಭಾಗಗಳು ಸೇರಿದ್ದಕ್ಕಿಂತ ಬೇರೆಯಾಗಿದ್ದಾಗ <b>ಹೆಚ್ಚು</b> ತೂಗುತ್ತವೆ. ಕಾಣೆಯಾದ ರಾಶಿ ಅವುಗಳನ್ನು ಅಂಟಿಸುವ ಶಕ್ತಿಯಾಯಿತು: ಅದೇ <b>ಬಂಧನ ಶಕ್ತಿ</b>.","sw.parts":"ಭಾಗಗಳು: {Z} × 1.007825 + {N} × 1.008665 − {M} {e1} {dm} u ಕಡಿಮೆ (u: ಪರಮಾಣು ರಾಶಿ ಏಕಮಾನ). ಶಕ್ತಿ = {dm} × 931.5 {e2} <b>{BE} MeV</b> (ಮಿಲಿಯನ್ ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್), ಅಥವಾ {BE} ÷ {A} {e3} {per} MeV ಪ್ರತಿ ಕಣಕ್ಕೆ.","sw.top":"ಕಬ್ಬಿಣ ವಕ್ರದ <b>ಶಿಖರದಲ್ಲಿ</b> (8.79) ಇದೆ: ಅದನ್ನು ಸೇರಿಸಿದರೂ ಒಡೆದರೂ ಶಕ್ತಿ ಸಿಗುವುದಿಲ್ಲ.","sw.fuse":"ಇದು ಕಬ್ಬಿಣದ 8.79 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಹಗುರ ಬೀಜಕೇಂದ್ರಗಳನ್ನು ದೊಡ್ಡವಾಗಿ <b>ಸಮ್ಮಿಳನ</b> ಮಾಡಿದರೆ ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ಸೂರ್ಯನಲ್ಲಿರುವಂತೆ.","sw.split":"ಇದು ಕಬ್ಬಿಣದ 8.79 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಈ ಭಾರ ಬೀಜಕೇಂದ್ರವನ್ನು ಮಧ್ಯಮ ಗಾತ್ರದವಾಗಿ <b>ಒಡೆದರೆ</b> ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿರುವಂತೆ.","sw.pull":"{mg} g ಯಲ್ಲಿನ ಪ್ರತಿ ಬೀಜಕೇಂದ್ರವನ್ನು ಬೇರ್ಪಡಿಸಲು ಸುಮಾರು {E} J (ಜೂಲ್) ಬೇಕು, {coal} ಟನ್ ಕಲ್ಲಿದ್ದಲು ಉರಿಸಿದಷ್ಟು.","sw.safeSun":"ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡಿ: ಕಣ್ಣಿಗೆ ಹಾನಿಯಾಗುತ್ತದೆ.","sw.safeRad":"ವಿಕಿರಣಶೀಲ ವಸ್ತುಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬೀಜಕೇಂದ್ರ ಬದಲಿಸಿ, ಗುಲಾಬಿ ಚುಕ್ಕೆ ವಕ್ರದ ಉದ್ದಕ್ಕೂ ಚಲಿಸುವುದನ್ನು ನೋಡಿ; ಕಬ್ಬಿಣ-56 ಶಿಖರದಲ್ಲಿದೆ.",
  "aper":"BE ÷ A = ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗೆ {v} {u}","a4":"E ≈ ಪ್ರತಿ ವಿದಳನಕ್ಕೆ {E} {u}",
  "name":"ರಾಶಿ ನ್ಯೂನತೆ ಮತ್ತು ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ",
  "fsub":"Z ಪ್ರೋಟಾನ್‌ಗಳು + N ನ್ಯೂಟ್ರಾನ್‌ಗಳು → M ರಾಶಿಯ ಬೀಜಕೇಂದ್ರ (ಪರಮಾಣು ರಾಶಿಗಳು u ನಲ್ಲಿ); Δm = ರಾಶಿ ನ್ಯೂನತೆ, BE = ಬಂಧನ ಶಕ್ತಿ (1 u = 931.5 ಮೆಗಾ eV), A = Z + N ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗಳು",
  "idea":"ಬೀಜಕೇಂದ್ರದ ರಾಶಿ ಅದನ್ನು ರಚಿಸುವ ಪ್ರೋಟಾನ್ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್‌ಗಳ ಒಟ್ಟು ರಾಶಿಗಿಂತ ಕಡಿಮೆ. ಕಡಿಮೆಯಾದ ರಾಶಿ Δm ಬಂಧನ ಶಕ್ತಿ BE = Δm c² ಆಗಿ ಬೀಜಕೇಂದ್ರವನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ. ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗಳ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿದರೆ ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ ಸಿಗುತ್ತದೆ; ಇದು ಕಬ್ಬಿಣ-56 ರ ಬಳಿ ಗರಿಷ್ಠವಾಗಿ ಭಾರೀ ಬೀಜಕೇಂದ್ರಗಳಲ್ಲಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ: ಹಗುರ ಬೀಜಕೇಂದ್ರಗಳನ್ನು ಸೇರಿಸುವುದು (ಸಮ್ಮಿಲನ) ಅಥವಾ ಭಾರೀವನ್ನು ಒಡೆಯುವುದು (ವಿದಳನ) ಕಬ್ಬಿಣದ ಕಡೆಗೆ ಸಾಗಿ ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.",
  "p.nuc":"ಬೀಜಕೇಂದ್ರ","p.m":"ಮಾದರಿಯ ರಾಶಿ",
  "ex.sun":"☀️ ಸೂರ್ಯನಲ್ಲಿ ಸಮ್ಮಿಲನ","ex.reactor":"⚛️ ವಿದಳನ ರಿಯಾಕ್ಟರ್","ex.iron":"🏭 ಕಬ್ಬಿಣ: ಅತ್ಯಂತ ಸ್ಥಿರ","ex.helium":"🎈 ಹೀಲಿಯಂ ಬೀಜಕೇಂದ್ರ",
  "v.ZN":"ಪ್ರೋಟಾನ್‌ಗಳು + ನ್ಯೂಟ್ರಾನ್‌ಗಳು","v.dm":"ರಾಶಿ ನ್ಯೂನತೆ Δm","v.BE":"ಬಂಧನ ಶಕ್ತಿ BE","v.per":"ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ","v.E":"ಇಡೀ ಮಾದರಿಯನ್ನು ಒಡೆಯುವ ಶಕ್ತಿ","v.coal":"ಇಷ್ಟು ಕಲ್ಲಿದ್ದಲು ಸುಟ್ಟಷ್ಟು",
  "t1":"{nuc}: {Z} ಪ್ರೋಟಾನ್ ಮತ್ತು {N} ನ್ಯೂಟ್ರಾನ್‌ಗಳ ರಾಶಿ ಬೀಜಕೇಂದ್ರಕ್ಕಿಂತ {dm} u ಹೆಚ್ಚು. BE = Δm × 931.5 = {BE} {u}, ಅಂದರೆ ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗೆ {per} {u}.",
  "t2lo":"{nuc} ಕಬ್ಬಿಣಕ್ಕಿಂತ ಹಗುರ, ಕಡಿಮೆ ಬಂಧಿತ ({per} {u}, ಕಬ್ಬಿಣ-56 ಕ್ಕೆ 8.79): ಹಗುರ ಬೀಜಕೇಂದ್ರಗಳ ಸಮ್ಮಿಲನ ವಕ್ರರೇಖೆಯಲ್ಲಿ ಮೇಲೇರಿ ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.",
  "t2hi":"{nuc} ಕಬ್ಬಿಣಕ್ಕಿಂತ ಭಾರ, ಕಡಿಮೆ ಬಂಧಿತ ({per} {u}, ಕಬ್ಬಿಣ-56 ಕ್ಕೆ 8.79): ಅದನ್ನು ಮಧ್ಯಮ ಬೀಜಕೇಂದ್ರಗಳಾಗಿ ಒಡೆದರೆ ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.",
  "t2fe":"ಕಬ್ಬಿಣ-56 ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗೆ {per} {u} ನೊಂದಿಗೆ ವಕ್ರರೇಖೆಯ ಶಿಖರದಲ್ಲಿದೆ: ಕಬ್ಬಿಣದ ಸಮ್ಮಿಲನವಾಗಲಿ ವಿದಳನವಾಗಲಿ ಶಕ್ತಿ ಕೊಡುವುದಿಲ್ಲ.",
  "t3.sun":"ಕೇಳಿ: ಸೂರ್ಯ ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಹೀಲಿಯಂ ಆಗಿ ಬದಲಿಸುತ್ತಾನೆ. ಹೀಲಿಯಂ ಭಾರವಾಗಿದ್ದರೂ ಶಕ್ತಿ ಏಕೆ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ?",
  "t3.reactor":"ಕೇಳಿ: ಒಂದು ಭಾರೀ ಬೀಜಕೇಂದ್ರವನ್ನು ಎರಡು ಮಧ್ಯಮ ಬೀಜಕೇಂದ್ರಗಳಾಗಿ ಒಡೆದರೆ ಸುಮಾರು 200 ಮೆಗಾ eV ಏಕೆ ಬರುತ್ತದೆ?",
  "t3.iron":"ಕೇಳಿ: ನಕ್ಷತ್ರದ ಕೇಂದ್ರ ಕಬ್ಬಿಣವಾದ ಮೇಲೆ ಸಮ್ಮಿಲನದಿಂದ ಶಕ್ತಿ ಸಿಗುವುದು ಏಕೆ ನಿಲ್ಲುತ್ತದೆ?",
  "t3.helium":"ಕೇಳಿ: ವಕ್ರರೇಖೆಯಲ್ಲಿ ನೆರೆಯವುಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಹೀಲಿಯಂ ಬೀಜಕೇಂದ್ರ (ಆಲ್ಫಾ ಕಣ) ಏಕೆ ಇಷ್ಟು ಸ್ಥಿರ?",
  "t4.sun":"ಸೂರ್ಯನಲ್ಲಿ ನಾಲ್ಕು ಪ್ರೋಟಾನ್‌ಗಳು ಕೊನೆಗೆ ಒಂದು ಹೀಲಿಯಂ-4 ಬೀಜಕೇಂದ್ರವಾಗಿ ಪ್ರತಿ ಬಾರಿ ಸುಮಾರು 27 ಮೆಗಾ eV ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ; ಅದಕ್ಕೇ ಸೂರ್ಯನ ಬೆಳಕು ನೂರಾರು ಕೋಟಿ ವರ್ಷ ಇರುತ್ತದೆ.",
  "t4.reactor":"ಯುರೇನಿಯಂ-235 (ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗೆ 7.6 ಮೆಗಾ eV) ಅನ್ನು ಸುಮಾರು 8.5 ಮೆಗಾ eV ತುಂಡುಗಳಾಗಿ ಒಡೆದರೆ ಪ್ರತಿ ವಿದಳನಕ್ಕೆ ಸುಮಾರು 200 ಮೆಗಾ eV ಬರುತ್ತದೆ; {m} g ನಲ್ಲಿ {E} J ಬಂಧನ ಶಕ್ತಿ ಇದೆ.",
  "t4.iron":"{m} g ಕಬ್ಬಿಣದ ಪ್ರತಿ ಬೀಜಕೇಂದ್ರವನ್ನು ಬೇರ್ಪಡಿಸಲು {E} J ಬೇಕು, {coal} ಟನ್ ಕಲ್ಲಿದ್ದಲು ಸುಟ್ಟಷ್ಟು.",
  "t4.helium":"ಹೀಲಿಯಂ-4 ರ 4 ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗಳು {BE} {u} ನಿಂದ ಬಂಧಿತವಾಗಿವೆ; ಅದಕ್ಕೇ ವಿಕಿರಣಶೀಲ ಕ್ಷಯದಲ್ಲಿ ಆಲ್ಫಾ ಕಣಗಳು ಪೂರ್ತಿಯಾಗಿ ಹೊರಬರುತ್ತವೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {nuc} ನ ಪರಮಾಣು ರಾಶಿ {M} u. mₚ (¹H ಪರಮಾಣು) = 1.007825 u, mₙ = 1.008665 u ಎಂದು ತೆಗೆದುಕೊಂಡು ರಾಶಿ ನ್ಯೂನತೆ, ಬಂಧನ ಶಕ್ತಿ ಮತ್ತು ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"A = {A} ಇರುವ ಬೀಜಕೇಂದ್ರದ ರಾಶಿ ನ್ಯೂನತೆ {dm} u. ಅದರ ಬಂಧನ ಶಕ್ತಿ ಮತ್ತು ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{A} ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗಳಿರುವ ಬೀಜಕೇಂದ್ರದ ಬಂಧನ ಶಕ್ತಿ {BE} ಮೆಗಾ eV. ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್ ಬಂಧನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಯುರೇನಿಯಂ-235 (ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯಾನ್‌ಗೆ 7.6 ಮೆಗಾ eV) ಸುಮಾರು {b} ಮೆಗಾ eV ಇರುವ ತುಂಡುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ. ಬಿಡುಗಡೆಯಾಗುವ ಶಕ್ತಿಯನ್ನು ಅಂದಾಜಿಸಿ.",
  "s4":"E ≈ A × (ತುಂಡುಗಳ BE/A − ಯುರೇನಿಯಂನ BE/A)",
  "c.mev":"ಮೆಗಾ eV","c.fus":"ಸಮ್ಮಿಲನ","c.fis":"ವಿದಳನ","c.top":"ಶಿಖರ","c.coal":"ಕಲ್ಲಿದ್ದಲು",
  "v.R":"ಬೀಜಕೇಂದ್ರದ ತ್ರಿಜ್ಯ R",
  "t5":"ಬೀಜಕೇಂದ್ರದ ಗಾತ್ರ: R = R₀ A^⅓, R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m); ಆದ್ದರಿಂದ {nuc} (A = {A}) ಗೆ R = {R} fm. ಘನಫಲ A ಯೊಂದಿಗೆ ಬೆಳೆಯುವುದರಿಂದ ಪ್ರತಿ ಬೀಜಕೇಂದ್ರಕ್ಕೂ ಸುಮಾರು ಒಂದೇ ಅಗಾಧ ಸಾಂದ್ರತೆ, ಸುಮಾರು 2.3 × 10¹⁷ kg/m³.",
  "t6":"ಈ ಬೀಜಕೇಂದ್ರದಲ್ಲಿ Z = {Z} ಪ್ರೋಟಾನ್‌ಗಳು, N = {N} ನ್ಯೂಟ್ರಾನ್‌ಗಳು, A = {A}. ಸಮಸ್ಥಾನಿಗಳಿಗೆ Z ಒಂದೇ (¹²C, ¹⁴C); ಸಮಭಾರಿಗಳಿಗೆ A ಒಂದೇ (¹⁴C, ¹⁴N); ಸಮನ್ಯೂಟ್ರಾನಿಗಳಿಗೆ N ಒಂದೇ (¹⁴C ಮತ್ತು ¹⁶O, ಎರಡಕ್ಕೂ N = 8). ಪರಮಾಣು ರಾಶಿಗಳನ್ನು u ನಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 {u}.",
  "q5":"ರಾಶಿ ಸಂಖ್ಯೆ A = {A} ಇರುವ ಬೀಜಕೇಂದ್ರದ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ. (R₀ = 1.2 fm)",
  "q6":"{a} ಮತ್ತು {b} ಸಮಸ್ಥಾನಿಗಳೇ, ಸಮಭಾರಿಗಳೇ ಅಥವಾ ಸಮನ್ಯೂಟ್ರಾನಿಗಳೇ?",
  "r.iso":"Z ಒಂದೇ, A ಬೇರೆ",
  "r.bar":"A ಒಂದೇ, Z ಬೇರೆ",
  "r.ton":"N ಒಂದೇ, Z ಬೇರೆ",
  "k.iso":"ಸಮಸ್ಥಾನಿಗಳು",
  "k.bar":"ಸಮಭಾರಿಗಳು",
  "k.ton":"ಸಮನ್ಯೂಟ್ರಾನಿಗಳು"
 }
},
kw:{
  en:{law:["isotone","nuclear radius","size of nucleus","size of a nucleus","binding energy","per nucleon","mass defect","nucleons","binding curve","most stable nucleus","931.5"],
    ex:{sun:["the sun","in the sun","fusion","deuterium"],reactor:["reactor","fission","uranium"],iron:["iron-56","most stable","steel plant"],helium:["helium nucleus","alpha particle","helium balloon"]},
    param:{m:["mass"]},
    bnb:["binding energy","per nucleon","nucleons","binding curve"],
    n2:["deuterium","heavy hydrogen","h-2"],n4:["helium","alpha particle","he-4"],n12:["carbon","c-12"],n16:["oxygen","o-16"],n56:[" iron","fe-56"],n235:["uranium","u-235"]},
  es:{law:["isótono","radio nuclear","tamaño del núcleo","energía de enlace","por nucleón","defecto de masa","nucleones","curva de energía de enlace","núcleo más estable"],
    ex:{sun:["el sol","fusión","deuterio"],reactor:["reactor","fisión","uranio"],iron:["hierro-56","más estable","acería"],helium:["núcleo de helio","partícula alfa","globo de helio"]},
    param:{m:["masa"]},
    bnb:["energía de enlace","por nucleón","nucleones"],
    n2:["deuterio"],n4:["helio","partícula alfa"],n12:["carbono"],n16:["oxígeno"],n56:["hierro"],n235:["uranio"]},
  hi:{law:["समन्यूट्रॉनिक","नाभिक की त्रिज्या","नाभिक का आकार","बंधन ऊर्जा","प्रति न्यूक्लिऑन","द्रव्यमान क्षति","न्यूक्लिऑन"],
    ex:{sun:["सूर्य","संलयन","ड्यूटेरियम"],reactor:["रिएक्टर","विखंडन","यूरेनियम"],iron:["लोहा-56","इस्पात संयंत्र","स्टील प्लांट"],helium:["हीलियम नाभिक","ऐल्फा कण","हीलियम गुब्बार"]},
    param:{m:["द्रव्यमान"]},
    bnb:["बंधन ऊर्जा","प्रति न्यूक्लिऑन","न्यूक्लिऑन"],
    n2:["ड्यूटेरियम"],n4:["हीलियम","ऐल्फा"],n12:["कार्बन"],n16:["ऑक्सीजन"],n56:["लोहा","लोहे"],n235:["यूरेनियम"]},
  te:{law:["సమన్యూట్రాన్","కేంద్రక వ్యాసార్ధ","బంధన శక్తి","న్యూక్లియాన్‌కు","ద్రవ్యరాశి లోపం","న్యూక్లియాన"],
    ex:{sun:["సూర్యు","సంలీన","డ్యుటీరియం"],reactor:["రియాక్టర","విచ్ఛిత్తి","యురేనియం"],iron:["ఇనుము-56","ఉక్కు కర్మాగార"],helium:["హీలియం కేంద్రక","ఆల్ఫా కణ","హీలియం బెలూన"]},
    param:{m:["ద్రవ్యరాశి"]},
    bnb:["బంధన శక్తి","న్యూక్లియాన"],
    n2:["డ్యుటీరియం"],n4:["హీలియం","ఆల్ఫా"],n12:["కార్బన"],n16:["ఆక్సిజన"],n56:["ఇనుము","ఇనుప"],n235:["యురేనియం"]},
  ta:{law:["ஐசோடோன்","அணுக்கரு ஆரம்","பிணைப்பு ஆற்றல","நிறை குறைபாடு","அணுக்கருத் துகள"],
    ex:{sun:["சூரிய","இணைவு","டியூட்டிரியம"],reactor:["அணு உலை","பிளவு","யுரேனியம"],iron:["இரும்பு-56","எஃகு ஆலை"],helium:["ஹீலியம் அணுக்கரு","ஆல்ஃபா துகள","ஹீலியம் பலூன"]},
    param:{m:["நிறை"]},
    bnb:["பிணைப்பு ஆற்றல","அணுக்கருத் துகள"],
    n2:["டியூட்டிரியம"],n4:["ஹீலியம","ஆல்ஃபா"],n12:["கார்பன"],n16:["ஆக்சிஜன"],n56:["இரும்பு"],n235:["யுரேனியம"]},
  kn:{law:["ಸಮನ್ಯೂಟ್ರಾನಿ","ಬೀಜಕೇಂದ್ರದ ತ್ರಿಜ್ಯ","ಬಂಧನ ಶಕ್ತಿ","ರಾಶಿ ನ್ಯೂನತೆ","ನ್ಯೂಕ್ಲಿಯಾನ"],
    ex:{sun:["ಸೂರ್ಯ","ಸಮ್ಮಿಲನ","ಡ್ಯೂಟೀರಿಯಂ"],reactor:["ರಿಯಾಕ್ಟರ","ವಿದಳನ","ಯುರೇನಿಯಂ"],iron:["ಕಬ್ಬಿಣ-56","ಉಕ್ಕಿನ ಕಾರ್ಖಾನೆ"],helium:["ಹೀಲಿಯಂ ಬೀಜಕೇಂದ್ರ","ಆಲ್ಫಾ ಕಣ","ಹೀಲಿಯಂ ಬಲೂನ"]},
    param:{m:["ರಾಶಿ"]},
    bnb:["ಬಂಧನ ಶಕ್ತಿ","ನ್ಯೂಕ್ಲಿಯಾನ"],
    n2:["ಡ್ಯೂಟೀರಿಯಂ"],n4:["ಹೀಲಿಯಂ","ಆಲ್ಫಾ"],n12:["ಕಾರ್ಬನ"],n16:["ಆಕ್ಸಿಜನ"],n56:["ಕಬ್ಬಿಣ"],n235:["ಯುರೇನಿಯಂ"]}
}
});
})(window.TB);
