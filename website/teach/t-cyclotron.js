// Charge in a Magnetic Field & the Cyclotron — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,exName}=TB;
const ID='cyclotron', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const E=1.602e-19, U=1.6605e-27;
const PARTS={'e⁻':{m:9.109e-31,q:-E},'p⁺':{m:1.6726e-27,q:E},'α²⁺':{m:6.6447e-27,q:2*E},'¹²C⁺':{m:12*U,q:E}}, PK=Object.keys(PARTS);
const partOf=p=>PARTS[p&&p.part]?p.part:'p⁺';   // unknown particle → proton
const IDS=['accel','aurora','spectro','crt'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'accel';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}, UNSUP={'⁻':'-','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const fL=r=>!isFinite(r)?'—':r>=1?fmt(r)+' m':r>=0.01?fmt(r*100)+' cm':fmt(r*1000)+' mm';
const fBm=b=>b>=1000?fmt(b/1000)+' T':b>=1?fmt(b)+' mT':fmt(b*1000)+' µT';   // b in mT
const V_RE=/(\d+(?:\.\d+)?)\s*(?:x\s*10\s*(?:\^|\*\*)?\s*([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|-?\d+)|e(-?\d+))?\s*(m\s*\/\s*s|km\s*\/\s*s|मी\/से|మీ\/సె|மீ\/வி|ಮೀ\/ಸೆ)/;
const B_RE=/(\d+(?:\.\d+)?)\s*(mt|millitesla|µt|μt|ut|microtesla|t|tesla|गॉस|gauss|टेस्ला|టెస్లా|டெஸ்லா|ಟೆಸ್ಲಾ)(?![a-z])/;
TB.topic({
id:ID, subj:'phy', ord:17.55, short:"r = mv ÷ qB",
hint:["speed"],
route:[{re:'cyclotron|ciclotr[oó]n|mass spectro|espectr[oó]metro de masas|aurora|northern lights|southern lights|polar lights|cathode[- ]ray|\\bcrt\\b|picture tube|tubo de (rayos|imagen)|charged particle|part[ií]cula cargada|r\\s*=\\s*m\\s*v\\s*/\\s*q\\s*b|mv\\s*/\\s*qb|lorentz|circular path|trayectoria circular|radius of (the |its )?(path|orbit|circle)|radio de (la )?(trayectoria|[oó]rbita)|(electron|proton|ion|alpha|particle) beam|haz de (electrones|protones|iones)|particle accelerator|acelerador de part[ií]culas|enters? a (uniform )?magnetic field', kw:'cyb', s:30}],   // moving-charge words beat the motor topic's tesla boost and Photoelectric / Atom particle words
formula:'r = mv ÷ qB · f = qB ÷ 2πm',
params:{ part:{l:'p.part',choice:PK}, v:{l:'p.v',u:'× 10⁶ m/s',min:0.01,max:100,step:0.01}, B:{l:'p.B',u:'mT',min:0.01,max:5000,step:0.01} },
examples:[
  {id:'accel',set:{part:'p⁺',v:20,B:1500}},
  {id:'aurora',set:{part:'e⁻',v:10,B:0.05}},
  {id:'spectro',set:{part:'¹²C⁺',v:0.1,B:200}},
  {id:'crt',set:{part:'e⁻',v:30,B:1}}
],
calc(p){ const P=PARTS[partOf(p)], v=Math.max(+p.v||0.01,0.01)*1e6, B=Math.max(+p.B||0.01,0.01)/1000, q=Math.abs(P.q);
  const r=P.m*v/(q*B), T=2*Math.PI*P.m/(q*B), f=1/T, KE=0.5*P.m*v*v, F=q*v*B;
  return {m:P.m,q:P.q,sgn:Math.sign(P.q),r,T,f,KE,eV:KE/E,F,r2:2*r}; },
vals(p,r,ex){ return [[tx('v.r'),fL(r.r)],[tx('v.f'),sci(r.f)+' Hz'],[tx('v.T'),sci(r.T)+' s'],[tx('v.KE'),sci(r.eV)+' eV'],[tx('v.F'),sci(r.F)+' N'],[tx('v.dir'),tx(r.sgn>0?'v.cw':'v.acw')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), pt=partOf(p), out=[], pr=x=>+String(x).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const big=x=>{ const g=+x.toPrecision(3); return g>=1e9?S('bn',{n:fmt(g/1e9)}):g>=1e6?S('mn',{n:fmt(g/1e6)}):fmt(g); };
  const name=S({'e⁻':'pE','p⁺':'pP','α²⁺':'pA','¹²C⁺':'pC'}[pt]);
  const k=PARTS[pt].m*1e9/Math.abs(PARTS[pt].q), ks=fmt(+k.toPrecision(3),k<0.01?5:undefined), v=fmt(p.v), B=fmt(p.B), rm=r.r;
  out.push(S('in_'+id,{name,v,B:fBm(p.B),ue:S({T:'uT',mT:'umT','µT':'uuT'}[fBm(p.B).split(' ')[1]])}));
  out.push(S(r.sgn>0?'circCw':'circAcw'));
  const rv={pt,ks,v,B,rm:fmt(+rm.toPrecision(3),9),L:fL(rm)};
  out.push(fL(rm)===fmt(rm)+' m'?S('rad',rv):S('radB',rv));
  out.push(S('freq',{f:big(r.f)}));
  out.push(S('t_'+id,{e:big(r.eV),r13:fL(r.r*13/12)}));
  if(rm>1000&&id!=='aurora') out.push(S('whatif',{d:fL(rm)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), o={pt:partOf(p),v:fmt(p.v),B:fBm(p.B),r:fL(r.r),r2:fL(r.r2),f:sci(r.f),KE:sci(r.eV),r13:fL(r.r*13/12)};
  return [tx('t1',o),tx('t2',o),tx('t3.'+id),tx('t4.'+id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, s=r.sgn>0?1:-1;
  sky(c,W,H);
  // field region: B out of the page (dots)
  const fx=30, fy=70, fw=540, fh=440; c.fillStyle=THEME.panel; rr(c,fx,fy,fw,fh,14); c.fill();
  c.fillStyle=THEME.muted; for(let x=fx+30;x<fx+fw;x+=50) for(let y=fy+30;y<fy+fh;y+=50){ c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.arc(x,y,7,0,7); c.stroke(); }
  const cx=300, cy=300, R=clamp(60+38*Math.log10(Math.max(r.r,1e-4)/1e-3),40,190);
  if(id==='accel'){
    // two dees with a gap; the path spirals out as the AC voltage pushes the proton at each crossing
    c.fillStyle='rgba(144,164,174,0.35)'; c.strokeStyle='#90a4ae'; c.lineWidth=3;
    c.beginPath(); c.arc(cx-8,cy,200,Math.PI/2,Math.PI*1.5); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(cx+8,cy,200,-Math.PI/2,Math.PI/2); c.closePath(); c.fill(); c.stroke();
    label(c,'~ f = '+sci(r.f)+' Hz',cx,cy+226>H-16?H-20:cy+226,THEME.gold,14);
    const turns=4, grow=done?1:clamp((t%6)/5,0.05,1); c.strokeStyle=THEME.path; c.lineWidth=2.5; c.beginPath();
    for(let k=0;k<=200*grow;k++){ const a=k/200*turns*2*Math.PI, rr2=R*(0.2+0.8*k/200); const x=cx+rr2*Math.cos(s*a), y=cy+rr2*Math.sin(s*a); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  } else {
    c.strokeStyle=THEME.path; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
  }
  // the particle on its circle: v tangent, F towards the centre
  const w=done?0.9:t*clamp(0.8+0.3*Math.log10(Math.max(r.f,1)/1e6),0.4,2.4), a=s*w, px=cx+R*Math.cos(a), py=cy+R*Math.sin(a);
  const tvx=-s*Math.sin(a), tvy=s*Math.cos(a);
  arrow(c,px,py,px+60*tvx,py+60*tvy,THEME.vel,null,5); arrow(c,px,py,px-44*Math.cos(a),py-44*Math.sin(a),THEME.force,null,5);
  const col=r.sgn>0?'#e53935':'#1e88e5'; c.fillStyle=col; c.beginPath(); c.arc(px,py,12,0,7); c.fill();
  c.fillStyle='#fff'; c.font='900 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(r.sgn>0?'+':'−',px,py+1);
  c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(0.6),cy+R*Math.sin(0.6)); c.stroke();
  label(c,'r = '+fL(r.r),cx+R*0.5*Math.cos(0.6)+10,cy+R*0.5*Math.sin(0.6)+22,THEME.fric,14,'left');
  label(c,'B ⊙ '+fBm(p.B),fx+fw-12,fy+22,THEME.muted,14,'right');
  label(c,partOf(p)+' · v = '+fmt(p.v)+' × 10⁶ m/s',fx+12,fy+fh-20,ink,14,'left');
  label(c,'v',fx+fw-150,fy+56,THEME.vel,14); label(c,'F = qv·B',fx+fw-80,fy+56,THEME.force,14);
  // the example
  const ox=765; c.fillStyle=THEME.panel; rr(c,600,110,340,250,14); c.fill();
  if(id==='accel'){
    c.fillStyle='#b0bec5'; c.beginPath(); c.arc(ox-4,225,80,Math.PI/2,Math.PI*1.5); c.closePath(); c.fill(); c.beginPath(); c.arc(ox+4,225,80,-Math.PI/2,Math.PI/2); c.closePath(); c.fill();
    c.fillStyle='#e53935'; c.fillRect(ox-90,120,180,16); c.fillStyle='#1e88e5'; c.fillRect(ox-90,314,180,16);
    const ph=done?0.5:(t*0.8)%1; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); for(let k=0;k<=40;k++){ const x=ox+120+k*1.2, y=225+12*Math.sin(k/6+ph*6.28); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  } else if(id==='aurora'){
    c.fillStyle='#0d1b2a'; c.fillRect(605,115,330,240); c.fillStyle='#1565c0'; c.beginPath(); c.arc(ox,420,170,Math.PI*1.15,Math.PI*1.85); c.fill();
    for(let k=0;k<6;k++){ const x=650+k*48, sh=done?0:12*Math.sin(t*1.5+k); const g=c.createLinearGradient(0,150,0,290); g.addColorStop(0,'rgba(105,240,174,0)'); g.addColorStop(1,'rgba(105,240,174,0.85)'); c.fillStyle=g; c.fillRect(x+sh,150,26,140); }
    c.fillStyle='#fff'; for(let k=0;k<12;k++){ c.fillRect(620+(k*67)%300,125+(k*29)%40,2,2); }
  } else if(id==='spectro'){
    c.fillStyle='#78909c'; rr(c,615,290,60,24,5); c.fill(); const off=done?0:(t*80)%60;
    c.strokeStyle='#ef5350'; c.lineWidth=3; c.beginPath(); c.arc(760,302,85,Math.PI,Math.PI*1.95,false); c.stroke();
    c.strokeStyle='#ab47bc'; c.beginPath(); c.arc(768,302,93,Math.PI,Math.PI*1.95,false); c.stroke();
    c.fillStyle='#ffca28'; c.fillRect(830,296,100,12); label(c,'¹²C⁺',760,200,'#ef5350',13); label(c,'¹³C⁺',868,190,'#ab47bc',13);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(675+off*0,302,5,0,7); c.fill();
  } else {
    c.fillStyle='#5d4037'; rr(c,640,140,250,180,16); c.fill(); c.fillStyle='#263238'; rr(c,660,158,170,140,20); c.fill();
    const bend=clamp(30/Math.max(r.r,0.03),5,60), sc=done?0:(t*1.5)%1; c.strokeStyle='#69f0ae'; c.lineWidth=2; c.beginPath(); c.moveTo(860,228); c.quadraticCurveTo(760,228,690,228-bend); c.stroke();
    c.fillStyle='#69f0ae'; c.beginPath(); c.arc(690,228-bend,6,0,7); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(845,170,14,120);
    c.globalAlpha=0.4; c.fillStyle='#69f0ae'; c.fillRect(662,160+130*sc,166,4); c.globalAlpha=1;
  }
  label(c,exName(this,ex),ox,340,ink,14);
  // graph-free summary: radius grows with mv, frequency does not depend on v
  label(c,tx('c.fv'),600,398,THEME.muted,13,'left');
  label(c,'T = 2πm ÷ qB = '+sci(r.T)+' s',600,432,THEME.gold,14,'left');
  label(c,'KE = ½mv² = '+sci(r.eV)+' eV',600,466,THEME.vel,14,'left');
  label(c,tx(r.sgn>0?'c.cw':'c.acw'),600,500,THEME.muted,13,'left');
  readout(c,['r = mv ÷ qB = '+fL(r.r),'f = qB ÷ 2πm = '+sci(r.f)+' Hz'],W-420,12);
},
problems(p,r,ex){
  const pt=partOf(p), P=PARTS[pt];
  const cur={from:true,q:tx('q1',{pt,v:fmt(p.v),B:fBm(p.B)}),steps:['r = mv ÷ |q|B',`r = ${sci(P.m)} × ${fmt(p.v)} × 10⁶ ÷ (${sci(Math.abs(P.q))} × ${fmt(p.B/1000,5)})`,`f = |q|B ÷ 2πm = ${sci(r.f)} Hz`],ans:'r = '+fL(r.r)};
  const v2=pick([1,2,4]), B2=pick([0.1,0.2,0.5]), r2=1.67e-27*v2*1e6/(1.6e-19*B2);
  const q2={q:tx('q2',{v:v2,B:B2}),steps:['r = mv ÷ qB',`r = 1.67 × 10⁻²⁷ × ${v2} × 10⁶ ÷ (1.6 × 10⁻¹⁹ × ${B2})`],ans:'r = '+fL(r2)};
  const v3=pick([1,2,5]), B3=pick([1,2,5]), r3=9.1e-31*v3*1e6/(1.6e-19*B3/1000);
  const q3={q:tx('q3',{v:v3,B:B3}),steps:['r = mv ÷ qB',`r = 9.1 × 10⁻³¹ × ${v3} × 10⁶ ÷ (1.6 × 10⁻¹⁹ × ${B3} × 10⁻³)`],ans:'r = '+fL(r3)};
  const B4=pick([0.5,1,1.5,2]), f4=1.6e-19*B4/(2*Math.PI*1.67e-27);
  const q4={q:tx('q4',{B:B4}),steps:['f = qB ÷ 2πm',`f = 1.6 × 10⁻¹⁹ × ${B4} ÷ (2π × 1.67 × 10⁻²⁷)`],ans:'f = '+sci(f4)+' Hz'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}, use=v=>nums.filter(n=>n.v===v&&n.kind!=='amp').forEach(n=>n.kind='used');
  let pt=null; if(x.has(q,KW.al||[])) pt='α²⁺'; else if(x.has(q,KW.cb||[])) pt='¹²C⁺'; else if(x.has(q,KW.el||[])) pt='e⁻'; else if(x.has(q,KW.pr||[])) pt='p⁺';
  if(pt) setP('part',pt,tx('p.part')+' = '+pt); if(pt==='¹²C⁺') use(12);
  const vm=V_RE.exec(q); if(vm){ let ex=0; if(vm[2]) ex=+vm[2].split('').map(ch=>UNSUP[ch]!=null?UNSUP[ch]:ch).join(''); else if(vm[3]) ex=+vm[3];
    let v=+vm[1]*Math.pow(10,ex); if(/^km/.test(vm[4])) v*=1000; use(+vm[1]); use(10); x.byKind('speed').forEach(n=>n.kind='used'); setP('v',v/1e6,'v = '+sci(v)+' m/s'); }
  const bm=B_RE.exec(q); if(bm){ const v=+bm[1], u=bm[2]; use(v); const mT=/^(mt|milli)/.test(u)?v:/^(µt|μt|ut|micro)/.test(u)?v/1000:/^(gauss|गॉस)/.test(u)?v/10:v*1000; setP('B',mT,'B = '+fBm(mT)); }
},
tests:[
  ["en","cyclotron: a proton at 2 × 10⁷ m/s in a 1.5 T field, what is the radius of its path?","accel",{"part":"p⁺","v":20,"B":1500}],
  ["en","aurora: an electron at 1 × 10⁷ m/s spirals in Earth's field of 50 µT","aurora",{"part":"e⁻","v":10,"B":0.05}],
  ["en","mass spectrometer: carbon-12 ions at 1 × 10⁵ m/s in a 0.2 T field","spectro",{"part":"¹²C⁺","v":0.1,"B":200}],
  ["en","old TV picture tube: an electron beam at 3 × 10⁷ m/s bent by a 1 mT field","crt",{"part":"e⁻","v":30,"B":1}],
  ["en","particle accelerator: alpha particle at 5 × 10⁶ m/s enters a uniform magnetic field of 0.5 T","accel",{"part":"α²⁺","v":5,"B":500}],
  ["es","ciclotrón: protones a 2 × 10⁷ m/s en un campo de 1.2 T","accel",{"part":"p⁺","v":20,"B":1200}],
  ["es","espectrómetro de masas: iones de carbono a 1 × 10⁵ m/s, campo de 0.3 T","spectro",{"part":"¹²C⁺","v":0.1,"B":300}],
  ["hi","साइक्लोट्रॉन में प्रोटॉन 2 × 10⁷ m/s की चाल से, चुंबकीय क्षेत्र 1.5 T","accel",{"part":"p⁺","v":20,"B":1500}],
  ["hi","ध्रुवीय ज्योति: इलेक्ट्रॉन 1 × 10⁷ m/s, पृथ्वी का क्षेत्र 50 µT","aurora",{"part":"e⁻","v":10,"B":0.05}],
  ["te","పాత టీవీ పిక్చర్ ట్యూబ్: ఎలక్ట్రాన్ పుంజం 3 × 10⁷ m/s, 1 mT క్షేత్రం","crt",{"part":"e⁻","v":30,"B":1}],
  ["te","సైక్లోట్రాన్: ప్రోటాన్ 2 × 10⁷ m/s, అయస్కాంత క్షేత్రం 1.5 T","accel",{"part":"p⁺","v":20,"B":1500}],
  ["ta","சைக்ளோட்ரான்: புரோட்டான் 2 × 10⁷ m/s, 1.5 T காந்தப்புலம்","accel",{"part":"p⁺","v":20,"B":1500}],
  ["ta","நிறை நிறமாலைமானி: கார்பன் அயனிகள் 1 × 10⁵ m/s, 0.2 T புலம்","spectro",{"part":"¹²C⁺","v":0.1,"B":200}],
  ["kn","ದ್ರವ್ಯರಾಶಿ ಸ್ಪೆಕ್ಟ್ರೋಮೀಟರ್: ಕಾರ್ಬನ್ ಅಯಾನುಗಳು 1 × 10⁵ m/s, 0.2 T ಕ್ಷೇತ್ರ","spectro",{"part":"¹²C⁺","v":0.1,"B":200}],
  ["kn","ಧ್ರುವ ಪ್ರಭೆ: ಎಲೆಕ್ಟ್ರಾನ್ 1 × 10⁷ m/s, ಭೂಮಿಯ ಕ್ಷೇತ್ರ 50 µT","aurora",{"part":"e⁻","v":10,"B":0.05}]
],
i18n:{
 en:{
  "sw.bn":"{n} billion","sw.mn":"{n} million","sw.pE":"an electron (e⁻)","sw.pP":"a proton (p⁺)","sw.pA":"an alpha particle (α²⁺, a helium nucleus)","sw.pC":"a carbon-12 ion (¹²C⁺)","sw.uT":"(T, teslas: units of magnetic strength)","sw.umT":"(mT, milliteslas: thousandths of a tesla, the unit of magnetic strength)","sw.uuT":"(µT, microteslas: millionths of a tesla, the unit of magnetic strength)","sw.in_accel":"In a research cyclotron, {name} moves at {v} million m/s through a magnetic field of {B} {ue}.","sw.in_aurora":"High above the poles, {name} from the Sun moves at {v} million m/s through a magnetic field of {B} {ue}.","sw.in_spectro":"In a mass spectrometer, {name} moves at {v} million m/s through a magnetic field of {B} {ue}.","sw.in_crt":"In an old TV tube, {name} moves at {v} million m/s through a magnetic field of {B} {ue}.","sw.circCw":"A magnetic field pushes a moving charge <b>sideways</b>, at right angles to its path, so it keeps turning in a <b>circle</b> (clockwise for a + charge here).","sw.circAcw":"A magnetic field pushes a moving charge <b>sideways</b>, at right angles to its path, so it keeps turning in a <b>circle</b> (anticlockwise for a − charge here).","sw.rad":"For {pt}, radius = {ks} × speed ÷ field in mT = {ks} × {v} ÷ {B} ≈ {rm} m. A stronger field makes a smaller circle.","sw.radB":"For {pt}, radius = {ks} × speed ÷ field in mT = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>. A stronger field makes a smaller circle.","sw.freq":"It goes round about <b>{f} times a second</b>, whatever its speed: a faster particle takes a bigger circle in the same time.","sw.t_accel":"Each lap, a voltage gap gives it a push; it now carries {e} eV (electron-volts: tiny energy units). Accelerators make radiation: only trained staff run them.","sw.t_aurora":"Such spirals guide the Sun's particles to the poles, where they make the air glow.","sw.t_spectro":"A heavier ¹³C⁺ ion at the same speed curves with {r13}, so the two land in different places: that shows what a sample is made of.","sw.t_crt":"Coils bend the beam like this to sweep the bright spot across the screen.","sw.whatif":"A circle {d} wide would not fit in any lab: just a what-if.","sw.try":"Try it: double the speed and watch the orange radius r double while the gold frequency stays put.",
  "name":"Charge in a Magnetic Field & the Cyclotron",
  "fsub":"r = radius of the circle (m) · m = mass (kg) · v = speed (m/s) · q = charge (C) · B = magnetic field (T), with v at right angles to B; f = cyclotron frequency (Hz)",
  "idea":"A magnetic field pushes a moving charge with F = qv·B, always at right angles to its velocity. The force changes the direction but never the speed, so the charge moves in a circle of radius r = mv ÷ qB. The time for one circle does not depend on the speed: a cyclotron uses this to speed particles up with an AC voltage of fixed frequency.",
  "p.part":"particle","p.v":"speed v","p.B":"magnetic field B",
  "ex.accel":"🔬 Cyclotron in a research lab","ex.aurora":"🌌 Aurora (polar lights)","ex.spectro":"🧪 Mass spectrometer","ex.crt":"📺 Old TV picture tube",
  "v.r":"radius of the path r","v.f":"cyclotron frequency f","v.T":"time for one circle T","v.KE":"kinetic energy","v.F":"magnetic force F = qv·B","v.dir":"turns","v.cw":"clockwise (B out of the page)","v.acw":"anticlockwise (B out of the page)",
  "t1":"A {pt} at {v} × 10⁶ m/s in {B} moves in a circle of radius r = mv ÷ qB = {r}, going round {f} times a second.",
  "t2":"Double the speed and the radius doubles to {r2}, but the frequency stays {f} Hz: faster particles take bigger circles in the same time.",
  "t3.accel":"Ask: why can a cyclotron keep the AC frequency fixed while the protons speed up?",
  "t3.aurora":"Ask: why do the lights appear mostly near the North and South Poles?",
  "t3.spectro":"Ask: two ions with the same charge and speed but different mass: which one makes the bigger circle?",
  "t3.crt":"Ask: what happens to the spot on the screen if the coil current is reversed?",
  "t4.accel":"Each time the proton crosses the gap the voltage gives it a push, so its circle grows. Now it has {KE} eV. Hospitals use small cyclotrons to make medical isotopes.",
  "t4.aurora":"Fast electrons from the Sun spiral round Earth's field lines with r ≈ {r} and are guided to the poles, where they make the air glow.",
  "t4.spectro":"¹²C⁺ curves with r = {r}; ¹³C⁺ at the same speed curves with {r13}, so the two land in different places. Labs use this to find what a sample is made of.",
  "t4.crt":"Coils round the neck of the tube bend the electron beam (r = {r}) to sweep the spot across the screen many times a second.",
  "q1":"On the board: a {pt} moves at {v} × 10⁶ m/s at right angles to a field of {B}. Find the radius of its path.",
  "q2":"A proton (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) moves at {v} × 10⁶ m/s at right angles to a field of {B} T. Find the radius of its path.",
  "q3":"An electron (m = 9.1 × 10⁻³¹ kg) moves at {v} × 10⁶ m/s at right angles to a field of {B} mT. Find the radius of its circle.",
  "q4":"A cyclotron has a field of {B} T. At what frequency must the AC voltage change to accelerate protons?",
  "c.fv":"radius grows with speed · frequency does not","c.cw":"positive charge: clockwise","c.acw":"negative charge: anticlockwise"
 },
 es:{
  "sw.bn":"{n} mil millones","sw.mn":"{n} millones","sw.pE":"un electrón (e⁻)","sw.pP":"un protón (p⁺)","sw.pA":"una partícula alfa (α²⁺, un núcleo de helio)","sw.pC":"un ion de carbono-12 (¹²C⁺)","sw.uT":"(T, teslas: unidades de intensidad magnética)","sw.umT":"(mT, militeslas: milésimas de tesla, la unidad de intensidad magnética)","sw.uuT":"(µT, microteslas: millonésimas de tesla, la unidad de intensidad magnética)","sw.in_accel":"En un ciclotrón de investigación, {name} se mueve a {v} millones de m/s a través de un campo magnético de {B} {ue}.","sw.in_aurora":"Muy por encima de los polos, {name} que viene del Sol se mueve a {v} millones de m/s a través de un campo magnético de {B} {ue}.","sw.in_spectro":"En un espectrómetro de masas, {name} se mueve a {v} millones de m/s a través de un campo magnético de {B} {ue}.","sw.in_crt":"En un tubo de televisor antiguo, {name} se mueve a {v} millones de m/s a través de un campo magnético de {B} {ue}.","sw.circCw":"Un campo magnético empuja una carga en movimiento <b>de lado</b>, perpendicular a su camino, así que no deja de girar en un <b>círculo</b> (aquí en sentido horario, por ser una carga +).","sw.circAcw":"Un campo magnético empuja una carga en movimiento <b>de lado</b>, perpendicular a su camino, así que no deja de girar en un <b>círculo</b> (aquí en sentido antihorario, por ser una carga −).","sw.rad":"Para {pt}, radio = {ks} × rapidez ÷ campo en mT = {ks} × {v} ÷ {B} ≈ {rm} m. Un campo más fuerte da un círculo más pequeño.","sw.radB":"Para {pt}, radio = {ks} × rapidez ÷ campo en mT = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>. Un campo más fuerte da un círculo más pequeño.","sw.freq":"Da unas <b>{f} vueltas por segundo</b>, sea cual sea su rapidez: una partícula más rápida recorre un círculo más grande en el mismo tiempo.","sw.t_accel":"En cada vuelta, una ranura con tensión le da un empujón; ahora lleva {e} eV (electronvoltios: unidades de energía diminutas). Los aceleradores producen radiación: solo los maneja personal formado.","sw.t_aurora":"Estas espirales guían las partículas del Sol hacia los polos, donde hacen brillar el aire.","sw.t_spectro":"Un ion ¹³C⁺, más pesado, a la misma rapidez se curva con {r13}, así que los dos caen en sitios distintos: eso muestra de qué está hecha una muestra.","sw.t_crt":"Unas bobinas curvan así el haz para mover el punto brillante por la pantalla.","sw.whatif":"Un círculo de {d} de ancho no cabría en ningún laboratorio: solo un \"¿y si...?\".","sw.try":"Pruébalo: duplica la rapidez y mira cómo el radio naranja r se duplica mientras la frecuencia dorada no cambia.",
  "name":"Carga en un campo magnético y el ciclotrón",
  "fsub":"r = radio del círculo (m) · m = masa (kg) · v = rapidez (m/s) · q = carga (C) · B = campo magnético (T), con v perpendicular a B; f = frecuencia del ciclotrón (Hz)",
  "idea":"Un campo magnético empuja a una carga en movimiento con F = qv·B, siempre perpendicular a su velocidad. La fuerza cambia la dirección pero nunca la rapidez, así que la carga describe un círculo de radio r = mv ÷ qB. El tiempo de una vuelta no depende de la rapidez: el ciclotrón lo aprovecha para acelerar partículas con un voltaje alterno de frecuencia fija.",
  "p.part":"partícula","p.v":"rapidez v","p.B":"campo magnético B",
  "ex.accel":"🔬 Ciclotrón de un laboratorio de investigación","ex.aurora":"🌌 Aurora polar","ex.spectro":"🧪 Espectrómetro de masas","ex.crt":"📺 Tubo de imagen de un televisor antiguo",
  "v.r":"radio de la trayectoria r","v.f":"frecuencia del ciclotrón f","v.T":"tiempo de una vuelta T","v.KE":"energía cinética","v.F":"fuerza magnética F = qv·B","v.dir":"gira","v.cw":"en sentido horario (B saliendo de la página)","v.acw":"en sentido antihorario (B saliendo de la página)",
  "t1":"Un {pt} a {v} × 10⁶ m/s en {B} describe un círculo de radio r = mv ÷ qB = {r} y da {f} vueltas por segundo.",
  "t2":"Duplica la rapidez y el radio se duplica a {r2}, pero la frecuencia sigue en {f} Hz: las partículas más rápidas hacen círculos más grandes en el mismo tiempo.",
  "t3.accel":"Pregunta: ¿por qué el ciclotrón puede mantener fija la frecuencia alterna mientras los protones se aceleran?",
  "t3.aurora":"Pregunta: ¿por qué las luces aparecen sobre todo cerca de los polos Norte y Sur?",
  "t3.spectro":"Pregunta: dos iones con la misma carga y rapidez pero distinta masa: ¿cuál hace el círculo más grande?",
  "t3.crt":"Pregunta: ¿qué le pasa al punto de la pantalla si se invierte la corriente de las bobinas?",
  "t4.accel":"Cada vez que el protón cruza la abertura el voltaje lo empuja, y su círculo crece. Ahora tiene {KE} eV. Los hospitales usan ciclotrones pequeños para producir isótopos médicos.",
  "t4.aurora":"Electrones rápidos del Sol giran en espiral alrededor de las líneas del campo terrestre con r ≈ {r} y son guiados a los polos, donde hacen brillar el aire.",
  "t4.spectro":"El ¹²C⁺ se curva con r = {r}; el ¹³C⁺ a la misma rapidez se curva con {r13}, así que caen en lugares distintos. Los laboratorios lo usan para saber de qué está hecha una muestra.",
  "t4.crt":"Unas bobinas en el cuello del tubo desvían el haz de electrones (r = {r}) para barrer la pantalla muchas veces por segundo.",
  "q1":"En la pizarra: un {pt} se mueve a {v} × 10⁶ m/s perpendicular a un campo de {B}. Halla el radio de su trayectoria.",
  "q2":"Un protón (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) se mueve a {v} × 10⁶ m/s perpendicular a un campo de {B} T. Halla el radio de su trayectoria.",
  "q3":"Un electrón (m = 9.1 × 10⁻³¹ kg) se mueve a {v} × 10⁶ m/s perpendicular a un campo de {B} mT. Halla el radio de su círculo.",
  "q4":"Un ciclotrón tiene un campo de {B} T. ¿A qué frecuencia debe cambiar el voltaje alterno para acelerar protones?",
  "c.fv":"el radio crece con la rapidez · la frecuencia no","c.cw":"carga positiva: horario","c.acw":"carga negativa: antihorario"
 },
 hi:{
  "sw.bn":"{n} अरब","sw.mn":"{n} मिलियन","sw.pE":"एक इलेक्ट्रॉन (e⁻)","sw.pP":"एक प्रोटॉन (p⁺)","sw.pA":"एक ऐल्फ़ा कण (α²⁺, हीलियम का नाभिक)","sw.pC":"एक कार्बन-12 आयन (¹²C⁺)","sw.uT":"(T, टेस्ला: चुंबकीय शक्ति की इकाई)","sw.umT":"(mT, मिलीटेस्ला: टेस्ला का हज़ारवाँ भाग, चुंबकीय शक्ति की इकाई)","sw.uuT":"(µT, माइक्रोटेस्ला: टेस्ला का दस लाखवाँ भाग, चुंबकीय शक्ति की इकाई)","sw.in_accel":"एक शोध साइक्लोट्रॉन में {name} {v} मिलियन m/s की चाल से {B} {ue} के चुंबकीय क्षेत्र से होकर चलता है।","sw.in_aurora":"ध्रुवों के बहुत ऊपर, सूर्य से आया {name} {v} मिलियन m/s की चाल से {B} {ue} के चुंबकीय क्षेत्र से होकर चलता है।","sw.in_spectro":"एक द्रव्यमान स्पेक्ट्रोमीटर में {name} {v} मिलियन m/s की चाल से {B} {ue} के चुंबकीय क्षेत्र से होकर चलता है।","sw.in_crt":"एक पुराने टीवी ट्यूब में {name} {v} मिलियन m/s की चाल से {B} {ue} के चुंबकीय क्षेत्र से होकर चलता है।","sw.circCw":"चुंबकीय क्षेत्र चलते आवेश को उसके रास्ते के लंबवत <b>बग़ल में</b> धकेलता है, इसलिए वह लगातार एक <b>वृत्त</b> में मुड़ता रहता है (यहाँ + आवेश के लिए दक्षिणावर्त)।","sw.circAcw":"चुंबकीय क्षेत्र चलते आवेश को उसके रास्ते के लंबवत <b>बग़ल में</b> धकेलता है, इसलिए वह लगातार एक <b>वृत्त</b> में मुड़ता रहता है (यहाँ − आवेश के लिए वामावर्त)।","sw.rad":"इस कण ({pt}) के लिए त्रिज्या = {ks} × चाल ÷ mT में क्षेत्र = {ks} × {v} ÷ {B} ≈ {rm} m। तेज़ क्षेत्र छोटा वृत्त बनाता है।","sw.radB":"इस कण ({pt}) के लिए त्रिज्या = {ks} × चाल ÷ mT में क्षेत्र = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>। तेज़ क्षेत्र छोटा वृत्त बनाता है।","sw.freq":"यह हर सेकंड लगभग <b>{f} चक्कर</b> लगाता है, चाहे उसकी चाल कुछ भी हो: तेज़ कण उतने ही समय में बड़ा वृत्त लगाता है।","sw.t_accel":"हर चक्कर में एक वोल्टता वाला अंतराल उसे धक्का देता है; अब उसके पास {e} eV (इलेक्ट्रॉन-वोल्ट: ऊर्जा की बहुत छोटी इकाई) है। त्वरक विकिरण पैदा करते हैं: इन्हें केवल प्रशिक्षित कर्मचारी चलाते हैं।","sw.t_aurora":"ऐसे सर्पिल सूर्य के कणों को ध्रुवों की ओर ले जाते हैं, जहाँ वे हवा को चमका देते हैं।","sw.t_spectro":"उसी चाल पर भारी ¹³C⁺ आयन इस त्रिज्या से मुड़ता है: {r13}, इसलिए दोनों अलग जगहों पर गिरते हैं: इससे पता चलता है कि नमूना किससे बना है।","sw.t_crt":"कुंडलियाँ किरण-पुंज को ऐसे ही मोड़कर चमकीले बिंदु को परदे पर घुमाती हैं।","sw.whatif":"इतना चौड़ा वृत्त ({d}) किसी प्रयोगशाला में नहीं समाएगा: बस एक कल्पना।","sw.try":"करके देखिए: चाल दुगुनी कीजिए और नारंगी त्रिज्या r को दुगुनी होते देखिए, जबकि सुनहरी आवृत्ति वहीं रहती है।",
  "name":"चुंबकीय क्षेत्र में आवेश की गति और साइक्लोट्रॉन",
  "fsub":"r = वृत्त की त्रिज्या (m) · m = द्रव्यमान (kg) · v = चाल (m/s) · q = आवेश (C) · B = चुंबकीय क्षेत्र (T), v और B परस्पर लंबवत; f = साइक्लोट्रॉन आवृत्ति (Hz)",
  "idea":"चुंबकीय क्षेत्र गतिमान आवेश पर F = qv·B बल लगाता है, जो सदा उसके वेग के लंबवत होता है। यह बल दिशा बदलता है पर चाल नहीं, इसलिए आवेश r = mv ÷ qB त्रिज्या के वृत्त में घूमता है। एक चक्कर का समय चाल पर निर्भर नहीं करता: साइक्लोट्रॉन इसी से नियत आवृत्ति की प्रत्यावर्ती वोल्टता द्वारा कणों को त्वरित करता है।",
  "p.part":"कण","p.v":"चाल v","p.B":"चुंबकीय क्षेत्र B",
  "ex.accel":"🔬 अनुसंधान प्रयोगशाला का साइक्लोट्रॉन","ex.aurora":"🌌 ध्रुवीय ज्योति","ex.spectro":"🧪 द्रव्यमान स्पेक्ट्रोमीटर","ex.crt":"📺 पुराने टीवी की पिक्चर ट्यूब",
  "v.r":"पथ की त्रिज्या r","v.f":"साइक्लोट्रॉन आवृत्ति f","v.T":"एक चक्कर का समय T","v.KE":"गतिज ऊर्जा","v.F":"चुंबकीय बल F = qv·B","v.dir":"घूमने की दिशा","v.cw":"दक्षिणावर्त (B पृष्ठ से बाहर)","v.acw":"वामावर्त (B पृष्ठ से बाहर)",
  "t1":"{B} में {v} × 10⁶ m/s से चलता {pt} r = mv ÷ qB = {r} त्रिज्या के वृत्त में घूमता है, एक सेकंड में {f} चक्कर।",
  "t2":"चाल दोगुनी करें तो त्रिज्या दोगुनी होकर {r2} हो जाती है, पर आवृत्ति {f} Hz ही रहती है: तेज़ कण उतने ही समय में बड़े वृत्त बनाते हैं।",
  "t3.accel":"पूछिए: प्रोटॉन तेज़ होते जाते हैं, फिर भी साइक्लोट्रॉन प्रत्यावर्ती आवृत्ति नियत क्यों रख पाता है?",
  "t3.aurora":"पूछिए: ये रोशनियाँ अधिकतर उत्तरी और दक्षिणी ध्रुव के पास ही क्यों दिखती हैं?",
  "t3.spectro":"पूछिए: समान आवेश और चाल पर अलग द्रव्यमान वाले दो आयनों में कौन बड़ा वृत्त बनाएगा?",
  "t3.crt":"पूछिए: कुंडलियों की धारा उलट दें तो परदे के बिंदु का क्या होगा?",
  "t4.accel":"प्रोटॉन जब भी खाली जगह पार करता है, वोल्टता उसे धक्का देती है और उसका वृत्त बड़ा होता जाता है। अभी उसकी ऊर्जा {KE} eV है। अस्पताल छोटे साइक्लोट्रॉन से चिकित्सा समस्थानिक बनाते हैं।",
  "t4.aurora":"सूर्य से आए तेज़ इलेक्ट्रॉन पृथ्वी की क्षेत्र रेखाओं के चारों ओर r ≈ {r} से सर्पिल में घूमते हुए ध्रुवों तक पहुँचते हैं और वहाँ हवा को चमका देते हैं।",
  "t4.spectro":"¹²C⁺ का पथ r = {r} है; उसी चाल पर ¹³C⁺ का पथ {r13} है, इसलिए दोनों अलग जगह गिरते हैं। प्रयोगशालाएँ इससे पता करती हैं कि नमूना किससे बना है।",
  "t4.crt":"ट्यूब की गर्दन पर लगी कुंडलियाँ इलेक्ट्रॉन पुंज को मोड़ती हैं (r = {r}) ताकि बिंदु एक सेकंड में कई बार पूरे परदे पर घूमे।",
  "q1":"बोर्ड पर: एक {pt} {B} क्षेत्र के लंबवत {v} × 10⁶ m/s से चलता है। उसके पथ की त्रिज्या ज्ञात कीजिए।",
  "q2":"एक प्रोटॉन (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) {B} T क्षेत्र के लंबवत {v} × 10⁶ m/s से चलता है। पथ की त्रिज्या ज्ञात कीजिए।",
  "q3":"एक इलेक्ट्रॉन (m = 9.1 × 10⁻³¹ kg) {B} mT क्षेत्र के लंबवत {v} × 10⁶ m/s से चलता है। उसके वृत्त की त्रिज्या ज्ञात कीजिए।",
  "q4":"एक साइक्लोट्रॉन का क्षेत्र {B} T है। प्रोटॉन को त्वरित करने के लिए प्रत्यावर्ती वोल्टता की आवृत्ति कितनी होनी चाहिए?",
  "c.fv":"त्रिज्या चाल के साथ बढ़ती है · आवृत्ति नहीं","c.cw":"धन आवेश: दक्षिणावर्त","c.acw":"ऋण आवेश: वामावर्त"
 },
 te:{
  "sw.bn":"{n} బిలియన్","sw.mn":"{n} మిలియన్","sw.pE":"ఒక ఎలక్ట్రాన్ (e⁻)","sw.pP":"ఒక ప్రోటాన్ (p⁺)","sw.pA":"ఒక ఆల్ఫా కణం (α²⁺, హీలియం కేంద్రకం)","sw.pC":"ఒక కార్బన్-12 అయాన్ (¹²C⁺)","sw.uT":"(T, టెస్లా: అయస్కాంత బలానికి ప్రమాణం)","sw.umT":"(mT, మిల్లీటెస్లా: టెస్లాలో వెయ్యోవంతు, అయస్కాంత బలానికి ప్రమాణం)","sw.uuT":"(µT, మైక్రోటెస్లా: టెస్లాలో పది లక్షలో వంతు, అయస్కాంత బలానికి ప్రమాణం)","sw.in_accel":"ఒక పరిశోధన సైక్లోట్రాన్‌లో {name} సెకనుకు {v} మిలియన్ మీటర్ల వేగంతో {B} {ue} అయస్కాంత క్షేత్రం గుండా కదులుతుంది.","sw.in_aurora":"ధ్రువాలకు చాలా పైన, సూర్యుని నుంచి వచ్చిన {name} సెకనుకు {v} మిలియన్ మీటర్ల వేగంతో {B} {ue} అయస్కాంత క్షేత్రం గుండా కదులుతుంది.","sw.in_spectro":"ఒక ద్రవ్యరాశి స్పెక్ట్రోమీటర్‌లో {name} సెకనుకు {v} మిలియన్ మీటర్ల వేగంతో {B} {ue} అయస్కాంత క్షేత్రం గుండా కదులుతుంది.","sw.in_crt":"పాత టీవీ ట్యూబ్‌లో {name} సెకనుకు {v} మిలియన్ మీటర్ల వేగంతో {B} {ue} అయస్కాంత క్షేత్రం గుండా కదులుతుంది.","sw.circCw":"అయస్కాంత క్షేత్రం కదిలే ఆవేశాన్ని దాని దారికి లంబంగా <b>పక్కకు</b> నెడుతుంది, కాబట్టి అది ఆగకుండా <b>వృత్తం</b>లో తిరుగుతుంది (ఇక్కడ + ఆవేశానికి సవ్య దిశలో).","sw.circAcw":"అయస్కాంత క్షేత్రం కదిలే ఆవేశాన్ని దాని దారికి లంబంగా <b>పక్కకు</b> నెడుతుంది, కాబట్టి అది ఆగకుండా <b>వృత్తం</b>లో తిరుగుతుంది (ఇక్కడ − ఆవేశానికి అపసవ్య దిశలో).","sw.rad":"ఈ కణానికి ({pt}) వ్యాసార్ధం = {ks} × వేగం ÷ mT లో క్షేత్రం = {ks} × {v} ÷ {B} ≈ {rm} m. బలమైన క్షేత్రం చిన్న వృత్తాన్ని ఇస్తుంది.","sw.radB":"ఈ కణానికి ({pt}) వ్యాసార్ధం = {ks} × వేగం ÷ mT లో క్షేత్రం = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>. బలమైన క్షేత్రం చిన్న వృత్తాన్ని ఇస్తుంది.","sw.freq":"దాని వేగం ఏదైనా, అది సెకనుకు సుమారు <b>{f} సార్లు</b> చుట్టూ తిరుగుతుంది: వేగవంతమైన కణం అదే సమయంలో పెద్ద వృత్తం చుడుతుంది.","sw.t_accel":"ప్రతి చుట్టులో ఒక వోల్టేజీ ఖాళీ దానికి ఒక తోపు ఇస్తుంది; ఇప్పుడు దాని శక్తి {e} eV (ఎలక్ట్రాన్-వోల్ట్: చాలా చిన్న శక్తి ప్రమాణం). త్వరణకాలు వికిరణాన్ని ఉత్పత్తి చేస్తాయి: శిక్షణ పొందిన సిబ్బంది మాత్రమే వాటిని నడుపుతారు.","sw.t_aurora":"ఇలాంటి సర్పిలాలు సూర్యుని కణాలను ధ్రువాల వైపు నడిపిస్తాయి, అక్కడ అవి గాలిని మెరిపిస్తాయి.","sw.t_spectro":"అదే వేగంతో బరువైన ¹³C⁺ అయాన్ వంగే వ్యాసార్ధం: {r13}, కాబట్టి రెండూ వేర్వేరు చోట్ల పడతాయి: ఒక నమూనా దేనితో తయారైందో అది చూపుతుంది.","sw.t_crt":"కాయిల్స్ పుంజాన్ని ఇలా వంచి, మెరిసే బిందువును తెరపై అటూ ఇటూ తిప్పుతాయి.","sw.whatif":"అంత వెడల్పైన వృత్తం ({d}) ఏ ప్రయోగశాలలోనూ పట్టదు: కేవలం ఒక ఊహ.","sw.try":"ప్రయత్నించండి: వేగాన్ని రెట్టింపు చేసి, నారింజ వ్యాసార్ధం r రెట్టింపవడం, బంగారు పౌనఃపున్యం మారకపోవడం చూడండి.",
  "name":"అయస్కాంత క్షేత్రంలో ఆవేశ చలనం & సైక్లోట్రాన్",
  "fsub":"r = వృత్త వ్యాసార్ధం (m) · m = ద్రవ్యరాశి (kg) · v = వడి (m/s) · q = ఆవేశం (C) · B = అయస్కాంత క్షేత్రం (T), v కి B కి లంబంగా; f = సైక్లోట్రాన్ పౌనఃపున్యం (Hz)",
  "idea":"అయస్కాంత క్షేత్రం కదిలే ఆవేశంపై F = qv·B బలం కలిగిస్తుంది, అది ఎప్పుడూ వేగానికి లంబంగా ఉంటుంది. ఈ బలం దిశను మారుస్తుంది కానీ వడిని కాదు, కాబట్టి ఆవేశం r = mv ÷ qB వ్యాసార్ధం గల వృత్తంలో తిరుగుతుంది. ఒక చుట్టుకు పట్టే సమయం వడిపై ఆధారపడదు: సైక్లోట్రాన్ దీనితో స్థిర పౌనఃపున్య ఏకాంతర వోల్టేజితో కణాలను త్వరణం చేస్తుంది.",
  "p.part":"కణం","p.v":"వడి v","p.B":"అయస్కాంత క్షేత్రం B",
  "ex.accel":"🔬 పరిశోధన ప్రయోగశాల సైక్లోట్రాన్","ex.aurora":"🌌 ధ్రువ కాంతి","ex.spectro":"🧪 ద్రవ్యరాశి స్పెక్ట్రోమీటర్","ex.crt":"📺 పాత టీవీ పిక్చర్ ట్యూబ్",
  "v.r":"మార్గ వ్యాసార్ధం r","v.f":"సైక్లోట్రాన్ పౌనఃపున్యం f","v.T":"ఒక చుట్టుకు సమయం T","v.KE":"గతిజ శక్తి","v.F":"అయస్కాంత బలం F = qv·B","v.dir":"తిరిగే దిశ","v.cw":"సవ్యదిశ (B పేజీ నుండి బయటకు)","v.acw":"అపసవ్యదిశ (B పేజీ నుండి బయటకు)",
  "t1":"{B} లో {v} × 10⁶ m/s తో కదిలే {pt} r = mv ÷ qB = {r} వ్యాసార్ధ వృత్తంలో తిరుగుతుంది, సెకనుకు {f} చుట్లు.",
  "t2":"వడి రెట్టింపైతే వ్యాసార్ధం {r2} కి రెట్టింపవుతుంది, కానీ పౌనఃపున్యం {f} Hz గానే ఉంటుంది: వేగమైన కణాలు అదే సమయంలో పెద్ద వృత్తాలు చేస్తాయి.",
  "t3.accel":"అడగండి: ప్రోటాన్లు వేగం పెరుగుతున్నా సైక్లోట్రాన్ ఏకాంతర పౌనఃపున్యాన్ని ఎందుకు స్థిరంగా ఉంచగలదు?",
  "t3.aurora":"అడగండి: ఈ కాంతులు ఎక్కువగా ఉత్తర, దక్షిణ ధ్రువాల దగ్గరే ఎందుకు కనిపిస్తాయి?",
  "t3.spectro":"అడగండి: ఒకే ఆవేశం, వడి ఉండి వేర్వేరు ద్రవ్యరాశి గల రెండు అయాన్లలో ఏది పెద్ద వృత్తం చేస్తుంది?",
  "t3.crt":"అడగండి: తీగచుట్టల ప్రవాహాన్ని తిప్పితే తెరపై బిందువుకు ఏమవుతుంది?",
  "t4.accel":"ప్రోటాన్ ఖాళీని దాటిన ప్రతిసారీ వోల్టేజి దాన్ని నెడుతుంది, దాని వృత్తం పెరుగుతుంది. ఇప్పుడు దాని శక్తి {KE} eV. ఆసుపత్రులు చిన్న సైక్లోట్రాన్లతో వైద్య ఐసోటోపులు తయారుచేస్తాయి.",
  "t4.aurora":"సూర్యుని నుండి వచ్చే వేగమైన ఎలక్ట్రాన్లు భూమి క్షేత్ర రేఖల చుట్టూ r ≈ {r} తో సర్పిలంగా తిరుగుతూ ధ్రువాలకు చేరి గాలిని ప్రకాశింపజేస్తాయి.",
  "t4.spectro":"¹²C⁺ మార్గం r = {r}; అదే వడితో ¹³C⁺ మార్గం {r13}, కాబట్టి రెండూ వేర్వేరు చోట్ల పడతాయి. నమూనా దేనితో తయారైందో ప్రయోగశాలలు ఇలా కనుగొంటాయి.",
  "t4.crt":"ట్యూబ్ మెడ చుట్టూ ఉన్న తీగచుట్టలు ఎలక్ట్రాన్ పుంజాన్ని వంచుతాయి (r = {r}), బిందువు సెకనుకు చాలా సార్లు తెర అంతా తిరుగుతుంది.",
  "q1":"బోర్డుపై: ఒక {pt} {B} క్షేత్రానికి లంబంగా {v} × 10⁶ m/s తో కదులుతుంది. దాని మార్గ వ్యాసార్ధం కనుగొనండి.",
  "q2":"ఒక ప్రోటాన్ (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) {B} T క్షేత్రానికి లంబంగా {v} × 10⁶ m/s తో కదులుతుంది. మార్గ వ్యాసార్ధం కనుగొనండి.",
  "q3":"ఒక ఎలక్ట్రాన్ (m = 9.1 × 10⁻³¹ kg) {B} mT క్షేత్రానికి లంబంగా {v} × 10⁶ m/s తో కదులుతుంది. దాని వృత్త వ్యాసార్ధం కనుగొనండి.",
  "q4":"ఒక సైక్లోట్రాన్ క్షేత్రం {B} T. ప్రోటాన్లను త్వరణం చేయడానికి ఏకాంతర వోల్టేజి పౌనఃపున్యం ఎంత ఉండాలి?",
  "c.fv":"వ్యాసార్ధం వడితో పెరుగుతుంది · పౌనఃపున్యం కాదు","c.cw":"ధన ఆవేశం: సవ్యదిశ","c.acw":"ఋణ ఆవేశం: అపసవ్యదిశ"
 },
 ta:{
  "sw.bn":"{n} பில்லியன்","sw.mn":"{n} மில்லியன்","sw.pE":"ஓர் எலக்ட்ரான் (e⁻)","sw.pP":"ஒரு புரோட்டான் (p⁺)","sw.pA":"ஓர் ஆல்ஃபா துகள் (α²⁺, ஒரு ஹீலியம் உட்கரு)","sw.pC":"ஒரு கார்பன்-12 அயனி (¹²C⁺)","sw.uT":"(T, டெஸ்லா: காந்த வலிமையின் அலகு)","sw.umT":"(mT, மில்லிடெஸ்லா: டெஸ்லாவின் ஆயிரத்தில் ஒரு பங்கு, காந்த வலிமையின் அலகு)","sw.uuT":"(µT, மைக்ரோடெஸ்லா: டெஸ்லாவின் பத்து லட்சத்தில் ஒரு பங்கு, காந்த வலிமையின் அலகு)","sw.in_accel":"ஓர் ஆய்வுச் சைக்ளோட்ரானில் {name} விநாடிக்கு {v} மில்லியன் மீட்டர் வேகத்தில் {B} {ue} காந்தப்புலம் வழியே நகர்கிறது.","sw.in_aurora":"துருவங்களுக்கு மிக மேலே, சூரியனிலிருந்து வந்த {name} விநாடிக்கு {v} மில்லியன் மீட்டர் வேகத்தில் {B} {ue} காந்தப்புலம் வழியே நகர்கிறது.","sw.in_spectro":"ஒரு நிறை நிறமாலைமானியில் {name} விநாடிக்கு {v} மில்லியன் மீட்டர் வேகத்தில் {B} {ue} காந்தப்புலம் வழியே நகர்கிறது.","sw.in_crt":"பழைய தொலைக்காட்சிக் குழாயில் {name} விநாடிக்கு {v} மில்லியன் மீட்டர் வேகத்தில் {B} {ue} காந்தப்புலம் வழியே நகர்கிறது.","sw.circCw":"காந்தப்புலம் நகரும் மின்னூட்டத்தை அதன் பாதைக்குச் செங்குத்தாக <b>பக்கவாட்டில்</b> தள்ளுகிறது, எனவே அது தொடர்ந்து ஒரு <b>வட்டத்தில்</b> திரும்புகிறது (இங்கே + மின்னூட்டத்துக்குக் கடிகாரச் சுற்றில்).","sw.circAcw":"காந்தப்புலம் நகரும் மின்னூட்டத்தை அதன் பாதைக்குச் செங்குத்தாக <b>பக்கவாட்டில்</b> தள்ளுகிறது, எனவே அது தொடர்ந்து ஒரு <b>வட்டத்தில்</b> திரும்புகிறது (இங்கே − மின்னூட்டத்துக்கு எதிர்க் கடிகாரச் சுற்றில்).","sw.rad":"இந்தத் துகளுக்கு ({pt}) ஆரம் = {ks} × வேகம் ÷ mT இல் புலம் = {ks} × {v} ÷ {B} ≈ {rm} m. வலிமையான புலம் சிறிய வட்டத்தைத் தருகிறது.","sw.radB":"இந்தத் துகளுக்கு ({pt}) ஆரம் = {ks} × வேகம் ÷ mT இல் புலம் = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>. வலிமையான புலம் சிறிய வட்டத்தைத் தருகிறது.","sw.freq":"அதன் வேகம் எதுவானாலும், அது விநாடிக்குச் சுமார் <b>{f} முறை</b> சுற்றுகிறது: வேகமான துகள் அதே நேரத்தில் பெரிய வட்டத்தைச் சுற்றுகிறது.","sw.t_accel":"ஒவ்வொரு சுற்றிலும் ஒரு மின்னழுத்த இடைவெளி அதற்கு ஒரு தள்ளு தருகிறது; இப்போது அதன் ஆற்றல் {e} eV (எலக்ட்ரான்-வோல்ட்: மிகச் சிறிய ஆற்றல் அலகு). முடுக்கிகள் கதிர்வீச்சை உண்டாக்குகின்றன: பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே அவற்றை இயக்குகிறார்கள்.","sw.t_aurora":"இப்படிப்பட்ட சுருள்கள் சூரியனின் துகள்களைத் துருவங்களுக்கு வழிநடத்துகின்றன; அங்கே அவை காற்றை ஒளிரச் செய்கின்றன.","sw.t_spectro":"அதே வேகத்தில் கனமான ¹³C⁺ அயனி வளையும் ஆரம்: {r13}, எனவே இரண்டும் வெவ்வேறு இடங்களில் விழுகின்றன: ஒரு மாதிரி எதனால் ஆனது என்று அது காட்டுகிறது.","sw.t_crt":"சுருள்கள் கற்றையை இப்படி வளைத்து, ஒளிரும் புள்ளியைத் திரை முழுவதும் நகர்த்துகின்றன.","sw.whatif":"அவ்வளவு அகலமான வட்டம் ({d}) எந்த ஆய்வகத்திலும் பொருந்தாது: ஒரு கற்பனை மட்டுமே.","sw.try":"முயன்று பாருங்கள்: வேகத்தை இரட்டிப்பாக்கி, ஆரஞ்சு ஆரம் r இரட்டிப்பாவதையும் தங்க அதிர்வெண் மாறாமல் இருப்பதையும் பாருங்கள்.",
  "name":"காந்தப்புலத்தில் மின்னூட்டத்தின் இயக்கம் & சைக்ளோட்ரான்",
  "fsub":"r = வட்டத்தின் ஆரம் (m) · m = நிறை (kg) · v = வேகம் (m/s) · q = மின்னூட்டம் (C) · B = காந்தப்புலம் (T), v க்கும் B க்கும் செங்குத்து; f = சைக்ளோட்ரான் அதிர்வெண் (Hz)",
  "idea":"காந்தப்புலம் இயங்கும் மின்னூட்டத்தின் மீது F = qv·B விசையைச் செலுத்துகிறது; அது எப்போதும் திசைவேகத்துக்குச் செங்குத்து. இவ்விசை திசையை மாற்றும், வேகத்தை அல்ல; எனவே மின்னூட்டம் r = mv ÷ qB ஆரமுள்ள வட்டத்தில் சுற்றுகிறது. ஒரு சுற்றுக்கான நேரம் வேகத்தைச் சார்ந்தது அல்ல: சைக்ளோட்ரான் இதைப் பயன்படுத்தி நிலையான அதிர்வெண் கொண்ட மாறுதிசை மின்னழுத்தத்தால் துகள்களை முடுக்குகிறது.",
  "p.part":"துகள்","p.v":"வேகம் v","p.B":"காந்தப்புலம் B",
  "ex.accel":"🔬 ஆய்வகச் சைக்ளோட்ரான்","ex.aurora":"🌌 துருவ ஒளி","ex.spectro":"🧪 நிறை நிறமாலைமானி","ex.crt":"📺 பழைய தொலைக்காட்சிப் படக்குழாய்",
  "v.r":"பாதையின் ஆரம் r","v.f":"சைக்ளோட்ரான் அதிர்வெண் f","v.T":"ஒரு சுற்றுக்கான நேரம் T","v.KE":"இயக்க ஆற்றல்","v.F":"காந்த விசை F = qv·B","v.dir":"சுற்றும் திசை","v.cw":"கடிகாரத் திசை (B பக்கத்திலிருந்து வெளியே)","v.acw":"எதிர்க் கடிகாரத் திசை (B பக்கத்திலிருந்து வெளியே)",
  "t1":"{B} இல் {v} × 10⁶ m/s வேகத்தில் செல்லும் {pt} r = mv ÷ qB = {r} ஆர வட்டத்தில் சுற்றுகிறது, வினாடிக்கு {f} சுற்றுகள்.",
  "t2":"வேகத்தை இரு மடங்காக்கினால் ஆரம் {r2} ஆக இரு மடங்காகும், ஆனால் அதிர்வெண் {f} Hz ஆகவே இருக்கும்: வேகமான துகள்கள் அதே நேரத்தில் பெரிய வட்டங்களைச் சுற்றுகின்றன.",
  "t3.accel":"கேளுங்கள்: புரோட்டான்கள் வேகமடைந்தாலும் சைக்ளோட்ரான் மாறுதிசை அதிர்வெண்ணை ஏன் மாற்றாமல் வைக்க முடிகிறது?",
  "t3.aurora":"கேளுங்கள்: இந்த ஒளிகள் பெரும்பாலும் வட, தென் துருவங்களின் அருகே மட்டும் ஏன் தெரிகின்றன?",
  "t3.spectro":"கேளுங்கள்: ஒரே மின்னூட்டமும் வேகமும் கொண்ட வெவ்வேறு நிறையுள்ள இரு அயனிகளில் எது பெரிய வட்டம் சுற்றும்?",
  "t3.crt":"கேளுங்கள்: சுருள்களின் மின்னோட்டத்தைத் திருப்பினால் திரையிலுள்ள புள்ளிக்கு என்ன ஆகும்?",
  "t4.accel":"புரோட்டான் இடைவெளியைக் கடக்கும் ஒவ்வொரு முறையும் மின்னழுத்தம் அதைத் தள்ளுகிறது, அதன் வட்டம் பெரிதாகிறது. இப்போது அதன் ஆற்றல் {KE} eV. மருத்துவமனைகள் சிறிய சைக்ளோட்ரான்களால் மருத்துவ ஐசோடோப்புகளை உருவாக்குகின்றன.",
  "t4.aurora":"சூரியனிலிருந்து வரும் வேகமான எலக்ட்ரான்கள் புவியின் புலக்கோடுகளைச் சுற்றி r ≈ {r} ஆரத்தில் சுருளாகச் சுற்றித் துருவங்களை அடைந்து காற்றை ஒளிரச் செய்கின்றன.",
  "t4.spectro":"¹²C⁺ இன் பாதை r = {r}; அதே வேகத்தில் ¹³C⁺ இன் பாதை {r13}, எனவே இரண்டும் வெவ்வேறு இடங்களில் விழுகின்றன. மாதிரி எதனால் ஆனது என்பதை ஆய்வகங்கள் இப்படிக் கண்டறிகின்றன.",
  "t4.crt":"குழாயின் கழுத்தைச் சுற்றியுள்ள சுருள்கள் எலக்ட்ரான் கற்றையை வளைக்கின்றன (r = {r}); புள்ளி வினாடிக்குப் பல முறை திரை முழுவதும் நகர்கிறது.",
  "q1":"பலகையில்: ஒரு {pt} {B} புலத்துக்குச் செங்குத்தாக {v} × 10⁶ m/s வேகத்தில் செல்கிறது. அதன் பாதையின் ஆரத்தைக் காண்க.",
  "q2":"ஒரு புரோட்டான் (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) {B} T புலத்துக்குச் செங்குத்தாக {v} × 10⁶ m/s வேகத்தில் செல்கிறது. பாதையின் ஆரத்தைக் காண்க.",
  "q3":"ஒரு எலக்ட்ரான் (m = 9.1 × 10⁻³¹ kg) {B} mT புலத்துக்குச் செங்குத்தாக {v} × 10⁶ m/s வேகத்தில் செல்கிறது. அதன் வட்டத்தின் ஆரத்தைக் காண்க.",
  "q4":"ஒரு சைக்ளோட்ரானின் புலம் {B} T. புரோட்டான்களை முடுக்க மாறுதிசை மின்னழுத்தத்தின் அதிர்வெண் எவ்வளவு இருக்க வேண்டும்?",
  "c.fv":"ஆரம் வேகத்துடன் கூடும் · அதிர்வெண் கூடாது","c.cw":"நேர் மின்னூட்டம்: கடிகாரத் திசை","c.acw":"எதிர் மின்னூட்டம்: எதிர்க் கடிகாரத் திசை"
 },
 kn:{
  "sw.bn":"{n} ಬಿಲಿಯನ್","sw.mn":"{n} ಮಿಲಿಯನ್","sw.pE":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ (e⁻)","sw.pP":"ಒಂದು ಪ್ರೋಟಾನ್ (p⁺)","sw.pA":"ಒಂದು ಆಲ್ಫಾ ಕಣ (α²⁺, ಹೀಲಿಯಂ ನ್ಯೂಕ್ಲಿಯಸ್)","sw.pC":"ಒಂದು ಕಾರ್ಬನ್-12 ಅಯಾನ್ (¹²C⁺)","sw.uT":"(T, ಟೆಸ್ಲಾ: ಕಾಂತೀಯ ಬಲದ ಏಕಮಾನ)","sw.umT":"(mT, ಮಿಲಿಟೆಸ್ಲಾ: ಟೆಸ್ಲಾದ ಸಾವಿರದಲ್ಲೊಂದು ಭಾಗ, ಕಾಂತೀಯ ಬಲದ ಏಕಮಾನ)","sw.uuT":"(µT, ಮೈಕ್ರೋಟೆಸ್ಲಾ: ಟೆಸ್ಲಾದ ಹತ್ತು ಲಕ್ಷದಲ್ಲೊಂದು ಭಾಗ, ಕಾಂತೀಯ ಬಲದ ಏಕಮಾನ)","sw.in_accel":"ಒಂದು ಸಂಶೋಧನಾ ಸೈಕ್ಲೋಟ್ರಾನ್‌ನಲ್ಲಿ {name} ಸೆಕೆಂಡಿಗೆ {v} ಮಿಲಿಯನ್ ಮೀಟರ್ ವೇಗದಲ್ಲಿ {B} {ue} ಕಾಂತಕ್ಷೇತ್ರದ ಮೂಲಕ ಚಲಿಸುತ್ತದೆ.","sw.in_aurora":"ಧ್ರುವಗಳ ಬಹಳ ಮೇಲೆ, ಸೂರ್ಯನಿಂದ ಬಂದ {name} ಸೆಕೆಂಡಿಗೆ {v} ಮಿಲಿಯನ್ ಮೀಟರ್ ವೇಗದಲ್ಲಿ {B} {ue} ಕಾಂತಕ್ಷೇತ್ರದ ಮೂಲಕ ಚಲಿಸುತ್ತದೆ.","sw.in_spectro":"ಒಂದು ರಾಶಿ ರೋಹಿತಮಾಪಕದಲ್ಲಿ {name} ಸೆಕೆಂಡಿಗೆ {v} ಮಿಲಿಯನ್ ಮೀಟರ್ ವೇಗದಲ್ಲಿ {B} {ue} ಕಾಂತಕ್ಷೇತ್ರದ ಮೂಲಕ ಚಲಿಸುತ್ತದೆ.","sw.in_crt":"ಹಳೆಯ ಟಿವಿ ಟ್ಯೂಬ್‌ನಲ್ಲಿ {name} ಸೆಕೆಂಡಿಗೆ {v} ಮಿಲಿಯನ್ ಮೀಟರ್ ವೇಗದಲ್ಲಿ {B} {ue} ಕಾಂತಕ್ಷೇತ್ರದ ಮೂಲಕ ಚಲಿಸುತ್ತದೆ.","sw.circCw":"ಕಾಂತಕ್ಷೇತ್ರ ಚಲಿಸುವ ಆವೇಶವನ್ನು ಅದರ ದಾರಿಗೆ ಲಂಬವಾಗಿ <b>ಪಕ್ಕಕ್ಕೆ</b> ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ನಿರಂತರವಾಗಿ <b>ವೃತ್ತ</b>ದಲ್ಲಿ ತಿರುಗುತ್ತದೆ (ಇಲ್ಲಿ + ಆವೇಶಕ್ಕೆ ಪ್ರದಕ್ಷಿಣವಾಗಿ).","sw.circAcw":"ಕಾಂತಕ್ಷೇತ್ರ ಚಲಿಸುವ ಆವೇಶವನ್ನು ಅದರ ದಾರಿಗೆ ಲಂಬವಾಗಿ <b>ಪಕ್ಕಕ್ಕೆ</b> ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ನಿರಂತರವಾಗಿ <b>ವೃತ್ತ</b>ದಲ್ಲಿ ತಿರುಗುತ್ತದೆ (ಇಲ್ಲಿ − ಆವೇಶಕ್ಕೆ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ).","sw.rad":"ಈ ಕಣಕ್ಕೆ ({pt}) ತ್ರಿಜ್ಯ = {ks} × ವೇಗ ÷ mT ನಲ್ಲಿ ಕ್ಷೇತ್ರ = {ks} × {v} ÷ {B} ≈ {rm} m. ಬಲವಾದ ಕ್ಷೇತ್ರ ಚಿಕ್ಕ ವೃತ್ತವನ್ನು ಕೊಡುತ್ತದೆ.","sw.radB":"ಈ ಕಣಕ್ಕೆ ({pt}) ತ್ರಿಜ್ಯ = {ks} × ವೇಗ ÷ mT ನಲ್ಲಿ ಕ್ಷೇತ್ರ = {ks} × {v} ÷ {B} ≈ {rm} m = <b>{L}</b>. ಬಲವಾದ ಕ್ಷೇತ್ರ ಚಿಕ್ಕ ವೃತ್ತವನ್ನು ಕೊಡುತ್ತದೆ.","sw.freq":"ಅದರ ವೇಗ ಎಷ್ಟೇ ಇರಲಿ, ಅದು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು <b>{f} ಬಾರಿ</b> ಸುತ್ತುತ್ತದೆ: ವೇಗದ ಕಣ ಅದೇ ಸಮಯದಲ್ಲಿ ದೊಡ್ಡ ವೃತ್ತ ಸುತ್ತುತ್ತದೆ.","sw.t_accel":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲೂ ಒಂದು ವೋಲ್ಟೇಜ್ ಅಂತರ ಅದಕ್ಕೆ ಒಂದು ತಳ್ಳು ಕೊಡುತ್ತದೆ; ಈಗ ಅದರ ಶಕ್ತಿ {e} eV (ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್: ಅತಿ ಚಿಕ್ಕ ಶಕ್ತಿಯ ಏಕಮಾನ). ವೇಗವರ್ಧಕಗಳು ವಿಕಿರಣ ಉಂಟುಮಾಡುತ್ತವೆ: ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಅವನ್ನು ನಡೆಸುತ್ತಾರೆ.","sw.t_aurora":"ಇಂಥ ಸುರುಳಿಗಳು ಸೂರ್ಯನ ಕಣಗಳನ್ನು ಧ್ರುವಗಳ ಕಡೆಗೆ ಒಯ್ಯುತ್ತವೆ; ಅಲ್ಲಿ ಅವು ಗಾಳಿಯನ್ನು ಹೊಳೆಯುವಂತೆ ಮಾಡುತ್ತವೆ.","sw.t_spectro":"ಅದೇ ವೇಗದಲ್ಲಿ ಭಾರವಾದ ¹³C⁺ ಅಯಾನ್ ಬಾಗುವ ತ್ರಿಜ್ಯ: {r13}, ಆದ್ದರಿಂದ ಎರಡೂ ಬೇರೆ ಬೇರೆ ಜಾಗಗಳಲ್ಲಿ ಬೀಳುತ್ತವೆ: ಒಂದು ಮಾದರಿ ಯಾವುದರಿಂದ ಆಗಿದೆ ಎಂದು ಅದು ತೋರಿಸುತ್ತದೆ.","sw.t_crt":"ಸುರುಳಿಗಳು ಕಿರಣಪುಂಜವನ್ನು ಹೀಗೆ ಬಾಗಿಸಿ, ಹೊಳೆಯುವ ಚುಕ್ಕೆಯನ್ನು ಪರದೆಯ ಮೇಲೆ ಓಡಿಸುತ್ತವೆ.","sw.whatif":"ಅಷ್ಟು ಅಗಲದ ವೃತ್ತ ({d}) ಯಾವ ಪ್ರಯೋಗಾಲಯದಲ್ಲೂ ಹಿಡಿಸುವುದಿಲ್ಲ: ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವೇಗವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ, ಕಿತ್ತಳೆ ತ್ರಿಜ್ಯ r ಎರಡರಷ್ಟಾಗುವುದನ್ನು ಮತ್ತು ಚಿನ್ನದ ಆವೃತ್ತಿ ಬದಲಾಗದಿರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ ಆವೇಶದ ಚಲನೆ ಮತ್ತು ಸೈಕ್ಲೋಟ್ರಾನ್",
  "fsub":"r = ವೃತ್ತದ ತ್ರಿಜ್ಯ (m) · m = ದ್ರವ್ಯರಾಶಿ (kg) · v = ಜವ (m/s) · q = ಆವೇಶ (C) · B = ಕಾಂತಕ್ಷೇತ್ರ (T), v ಮತ್ತು B ಲಂಬವಾಗಿ; f = ಸೈಕ್ಲೋಟ್ರಾನ್ ಆವೃತ್ತಿ (Hz)",
  "idea":"ಕಾಂತಕ್ಷೇತ್ರ ಚಲಿಸುವ ಆವೇಶದ ಮೇಲೆ F = qv·B ಬಲ ಹಾಕುತ್ತದೆ, ಅದು ಯಾವಾಗಲೂ ವೇಗಕ್ಕೆ ಲಂಬವಾಗಿರುತ್ತದೆ. ಈ ಬಲ ದಿಕ್ಕನ್ನು ಬದಲಿಸುತ್ತದೆ, ಜವವನ್ನಲ್ಲ; ಆದ್ದರಿಂದ ಆವೇಶ r = mv ÷ qB ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ. ಒಂದು ಸುತ್ತಿನ ಸಮಯ ಜವವನ್ನು ಅವಲಂಬಿಸುವುದಿಲ್ಲ: ಸೈಕ್ಲೋಟ್ರಾನ್ ಇದನ್ನು ಬಳಸಿ ಸ್ಥಿರ ಆವೃತ್ತಿಯ ಪರ್ಯಾಯ ವೋಲ್ಟೇಜ್‌ನಿಂದ ಕಣಗಳನ್ನು ವೇಗೋತ್ಕರ್ಷಿಸುತ್ತದೆ.",
  "p.part":"ಕಣ","p.v":"ಜವ v","p.B":"ಕಾಂತಕ್ಷೇತ್ರ B",
  "ex.accel":"🔬 ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯದ ಸೈಕ್ಲೋಟ್ರಾನ್","ex.aurora":"🌌 ಧ್ರುವ ಪ್ರಭೆ","ex.spectro":"🧪 ದ್ರವ್ಯರಾಶಿ ಸ್ಪೆಕ್ಟ್ರೋಮೀಟರ್","ex.crt":"📺 ಹಳೆಯ ಟಿವಿ ಚಿತ್ರ ನಳಿಕೆ",
  "v.r":"ಪಥದ ತ್ರಿಜ್ಯ r","v.f":"ಸೈಕ್ಲೋಟ್ರಾನ್ ಆವೃತ್ತಿ f","v.T":"ಒಂದು ಸುತ್ತಿನ ಸಮಯ T","v.KE":"ಚಲನ ಶಕ್ತಿ","v.F":"ಕಾಂತೀಯ ಬಲ F = qv·B","v.dir":"ಸುತ್ತುವ ದಿಕ್ಕು","v.cw":"ಪ್ರದಕ್ಷಿಣ (B ಪುಟದಿಂದ ಹೊರಕ್ಕೆ)","v.acw":"ಅಪ್ರದಕ್ಷಿಣ (B ಪುಟದಿಂದ ಹೊರಕ್ಕೆ)",
  "t1":"{B} ನಲ್ಲಿ {v} × 10⁶ m/s ಜವದಲ್ಲಿ ಚಲಿಸುವ {pt} r = mv ÷ qB = {r} ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ಸೆಕೆಂಡಿಗೆ {f} ಸುತ್ತುಗಳು.",
  "t2":"ಜವ ಎರಡರಷ್ಟಾದರೆ ತ್ರಿಜ್ಯ {r2} ಆಗಿ ಎರಡರಷ್ಟಾಗುತ್ತದೆ, ಆದರೆ ಆವೃತ್ತಿ {f} Hz ಆಗಿಯೇ ಇರುತ್ತದೆ: ವೇಗದ ಕಣಗಳು ಅದೇ ಸಮಯದಲ್ಲಿ ದೊಡ್ಡ ವೃತ್ತ ಮಾಡುತ್ತವೆ.",
  "t3.accel":"ಕೇಳಿ: ಪ್ರೋಟಾನ್‌ಗಳ ವೇಗ ಹೆಚ್ಚುತ್ತಿದ್ದರೂ ಸೈಕ್ಲೋಟ್ರಾನ್ ಪರ್ಯಾಯ ಆವೃತ್ತಿಯನ್ನು ಏಕೆ ಸ್ಥಿರವಾಗಿಡಬಲ್ಲದು?",
  "t3.aurora":"ಕೇಳಿ: ಈ ಬೆಳಕುಗಳು ಹೆಚ್ಚಾಗಿ ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಧ್ರುವಗಳ ಹತ್ತಿರವೇ ಏಕೆ ಕಾಣುತ್ತವೆ?",
  "t3.spectro":"ಕೇಳಿ: ಒಂದೇ ಆವೇಶ ಮತ್ತು ಜವವಿದ್ದು ಬೇರೆ ದ್ರವ್ಯರಾಶಿಯ ಎರಡು ಅಯಾನುಗಳಲ್ಲಿ ಯಾವುದು ದೊಡ್ಡ ವೃತ್ತ ಮಾಡುತ್ತದೆ?",
  "t3.crt":"ಕೇಳಿ: ಸುರುಳಿಗಳ ಪ್ರವಾಹವನ್ನು ತಿರುಗಿಸಿದರೆ ಪರದೆಯ ಬಿಂದುವಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "t4.accel":"ಪ್ರೋಟಾನ್ ಅಂತರವನ್ನು ದಾಟಿದಾಗಲೆಲ್ಲಾ ವೋಲ್ಟೇಜ್ ಅದನ್ನು ತಳ್ಳುತ್ತದೆ, ಅದರ ವೃತ್ತ ದೊಡ್ಡದಾಗುತ್ತದೆ. ಈಗ ಅದರ ಶಕ್ತಿ {KE} eV. ಆಸ್ಪತ್ರೆಗಳು ಸಣ್ಣ ಸೈಕ್ಲೋಟ್ರಾನ್‌ಗಳಿಂದ ವೈದ್ಯಕೀಯ ಸಮಸ್ಥಾನಿಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ.",
  "t4.aurora":"ಸೂರ್ಯನಿಂದ ಬರುವ ವೇಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಭೂಮಿಯ ಕ್ಷೇತ್ರ ರೇಖೆಗಳ ಸುತ್ತ r ≈ {r} ತ್ರಿಜ್ಯದಲ್ಲಿ ಸುರುಳಿಯಾಗಿ ಸುತ್ತಿ ಧ್ರುವಗಳನ್ನು ತಲುಪಿ ಗಾಳಿಯನ್ನು ಹೊಳೆಯುವಂತೆ ಮಾಡುತ್ತವೆ.",
  "t4.spectro":"¹²C⁺ ಪಥ r = {r}; ಅದೇ ಜವದಲ್ಲಿ ¹³C⁺ ಪಥ {r13}, ಆದ್ದರಿಂದ ಎರಡೂ ಬೇರೆ ಬೇರೆ ಕಡೆ ಬೀಳುತ್ತವೆ. ಮಾದರಿ ಯಾವುದರಿಂದ ಆಗಿದೆ ಎಂದು ಪ್ರಯೋಗಾಲಯಗಳು ಹೀಗೆ ಕಂಡುಹಿಡಿಯುತ್ತವೆ.",
  "t4.crt":"ನಳಿಕೆಯ ಕುತ್ತಿಗೆಯ ಸುತ್ತಲಿನ ಸುರುಳಿಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಕಿರಣವನ್ನು ಬಾಗಿಸುತ್ತವೆ (r = {r}); ಬಿಂದು ಸೆಕೆಂಡಿಗೆ ಹಲವು ಬಾರಿ ಪರದೆಯಾದ್ಯಂತ ಚಲಿಸುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಒಂದು {pt} {B} ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿ {v} × 10⁶ m/s ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದರ ಪಥದ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಪ್ರೋಟಾನ್ (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C) {B} T ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿ {v} × 10⁶ m/s ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಪಥದ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ (m = 9.1 × 10⁻³¹ kg) {B} mT ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿ {v} × 10⁶ m/s ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದರ ವೃತ್ತದ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಸೈಕ್ಲೋಟ್ರಾನ್‌ನ ಕ್ಷೇತ್ರ {B} T. ಪ್ರೋಟಾನ್‌ಗಳನ್ನು ವೇಗೋತ್ಕರ್ಷಿಸಲು ಪರ್ಯಾಯ ವೋಲ್ಟೇಜ್‌ನ ಆವೃತ್ತಿ ಎಷ್ಟಿರಬೇಕು?",
  "c.fv":"ತ್ರಿಜ್ಯ ಜವದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ · ಆವೃತ್ತಿ ಅಲ್ಲ","c.cw":"ಧನ ಆವೇಶ: ಪ್ರದಕ್ಷಿಣ","c.acw":"ಋಣ ಆವೇಶ: ಅಪ್ರದಕ್ಷಿಣ"
 }
},
kw:{
  en:{law:["cyclotron","charged particle","circular path","r = mv/qb","mv/qb","lorentz force","radius of the path","enters a magnetic field"],
    ex:{accel:["cyclotron","particle accelerator","accelerator","dees"],aurora:["aurora","northern lights","southern lights","polar lights"],spectro:["mass spectrometer","spectrometer"],crt:["tv tube","picture tube","cathode ray","crt"]},
    param:{v:["speed"],B:["field"]},
    cyb:["cyclotron","charged particle","circular path","mass spectrometer","picture tube","cathode ray","aurora","lorentz"],
    el:["electron"],pr:["proton"],al:["alpha"],cb:["carbon","c-12","c12","¹²c"]},
  es:{law:["ciclotrón","partícula cargada","trayectoria circular","fuerza de lorentz","radio de la trayectoria"],
    ex:{accel:["ciclotrón","acelerador de partículas","acelerador"],aurora:["aurora","luces polares","aurora boreal","aurora austral"],spectro:["espectrómetro de masas","espectrómetro"],crt:["tubo de imagen","rayos catódicos","televisor antiguo"]},
    param:{v:["rapidez","velocidad"],B:["campo"]},
    cyb:["ciclotrón","partícula cargada","trayectoria circular","espectrómetro de masas","rayos catódicos","aurora"],
    el:["electrón","electrones"],pr:["protón","protones"],al:["alfa"],cb:["carbono"]},
  hi:{law:["साइक्लोट्रॉन","आवेशित कण","वृत्तीय पथ","लॉरेंज बल","पथ की त्रिज्या"],
    ex:{accel:["साइक्लोट्रॉन","कण त्वरक"],aurora:["ध्रुवीय ज्योति","अरोरा"],spectro:["द्रव्यमान स्पेक्ट्रोमीटर","स्पेक्ट्रोमीटर"],crt:["पिक्चर ट्यूब","टीवी ट्यूब","कैथोड किरण"]},
    param:{v:["चाल"],B:["क्षेत्र"]},
    cyb:["साइक्लोट्रॉन","आवेशित कण","वृत्तीय पथ","स्पेक्ट्रोमीटर","ध्रुवीय ज्योति","पिक्चर ट्यूब","कैथोड किरण"],
    el:["इलेक्ट्रॉन"],pr:["प्रोटॉन"],al:["ऐल्फा","अल्फा"],cb:["कार्बन"]},
  te:{law:["సైక్లోట్రాన","ఆవేశిత కణ","వృత్తాకార మార్గ","లోరెంజ్ బల","మార్గ వ్యాసార్ధ"],
    ex:{accel:["సైక్లోట్రాన","కణ త్వరణి"],aurora:["ధ్రువ కాంతి","అరోరా"],spectro:["ద్రవ్యరాశి స్పెక్ట్రోమీటర","స్పెక్ట్రోమీటర"],crt:["పిక్చర్ ట్యూబ","టీవీ ట్యూబ","కాథోడ్ కిరణ"]},
    param:{v:["వడి"],B:["క్షేత్రం"]},
    cyb:["సైక్లోట్రాన","ఆవేశిత కణ","వృత్తాకార మార్గ","స్పెక్ట్రోమీటర","ధ్రువ కాంతి","పిక్చర్ ట్యూబ","కాథోడ్ కిరణ"],
    el:["ఎలక్ట్రాన"],pr:["ప్రోటాన"],al:["ఆల్ఫా","అల్ఫా"],cb:["కార్బన"]},
  ta:{law:["சைக்ளோட்ரான","மின்னூட்டம் பெற்ற துகள","வட்டப் பாதை","லாரன்ஸ் விசை","பாதையின் ஆரம"],
    ex:{accel:["சைக்ளோட்ரான","துகள் முடுக்கி"],aurora:["துருவ ஒளி","அரோரா"],spectro:["நிறை நிறமாலைமானி","நிறமாலைமானி"],crt:["படக்குழாய","தொலைக்காட்சிக் குழாய","கேதோடு கதிர"]},
    param:{v:["வேகம்"],B:["புலம்"]},
    cyb:["சைக்ளோட்ரான","மின்னூட்டம் பெற்ற துகள","வட்டப் பாதை","நிறமாலைமானி","துருவ ஒளி","படக்குழாய","கேதோடு கதிர"],
    el:["எலக்ட்ரான"],pr:["புரோட்டான"],al:["ஆல்ஃபா","ஆல்பா"],cb:["கார்பன"]},
  kn:{law:["ಸೈಕ್ಲೋಟ್ರಾನ","ಆವೇಶಿತ ಕಣ","ವೃತ್ತಾಕಾರ ಪಥ","ಲೊರೆಂಜ್ ಬಲ","ಪಥದ ತ್ರಿಜ್ಯ"],
    ex:{accel:["ಸೈಕ್ಲೋಟ್ರಾನ","ಕಣ ವೇಗವರ್ಧಕ"],aurora:["ಧ್ರುವ ಪ್ರಭೆ","ಅರೋರಾ"],spectro:["ದ್ರವ್ಯರಾಶಿ ಸ್ಪೆಕ್ಟ್ರೋಮೀಟರ","ಸ್ಪೆಕ್ಟ್ರೋಮೀಟರ"],crt:["ಚಿತ್ರ ನಳಿಕೆ","ಪಿಕ್ಚರ್ ಟ್ಯೂಬ","ಕ್ಯಾಥೋಡ್ ಕಿರಣ"]},
    param:{v:["ಜವ"],B:["ಕ್ಷೇತ್ರ"]},
    cyb:["ಸೈಕ್ಲೋಟ್ರಾನ","ಆವೇಶಿತ ಕಣ","ವೃತ್ತಾಕಾರ ಪಥ","ಸ್ಪೆಕ್ಟ್ರೋಮೀಟರ","ಧ್ರುವ ಪ್ರಭೆ","ಚಿತ್ರ ನಳಿಕೆ","ಕ್ಯಾಥೋಡ್ ಕಿರಣ"],
    el:["ಎಲೆಕ್ಟ್ರಾನ"],pr:["ಪ್ರೋಟಾನ"],al:["ಆಲ್ಫಾ"],cb:["ಕಾರ್ಬನ"]}
}
});
})(window.TB);
