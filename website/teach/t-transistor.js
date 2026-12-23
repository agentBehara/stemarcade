// Semiconductors: Energy Bands, n/p-type & the Transistor — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,exName}=TB;
const ID='transistor', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const DOP=['i','n','p'], dopOf=p=>DOP.includes(p&&p.dop)?p.dop:'i';   // unknown doping → intrinsic
const IDS=['chip','solar','amp','zener'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'chip';
const VCC=9, RC=1, SAT=(VCC-0.2)/RC, KT=0.02585;   // 9 V supply, 1 kΩ collector load → 8.8 mA when saturated
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const EV=/(\d+(?:\.\d+)?)\s*(ev|ई\.?वी|ఎల.?క్ట్రాన్ వోల్ట|எலக்ட்ரான் வோல்ட|ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ)/;
const UA=/(\d+(?:\.\d+)?)\s*(µa|μa|ua|microamp\w*|माइक्रो\s?ऐम्पियर|మైక్రో\s?ఆంపియర్|மைக்ரோ\s?ஆம்பியர்|ಮೈಕ್ರೋ\s?ಆಂಪಿಯರ್)/;
const BETA=/(β|beta|\bhfe\b|current gain|gain|ganancia|लब्धि|లాభం|పెరుగుదల|பெருக்கம்|ಲಾಭ)\s*(?:=|of|is|de|:)?\s*(\d+(?:\.\d+)?)/;
TB.topic({
id:ID, subj:'phy', ord:14.85, short:"I_C = β I_B",
hint:[],
route:[{re:'transistor|semiconduct|semiconductor|band ?gap|energy bands?|valence band|conduction band|forbidden (gap|band|energy)|\\b[np][- ]type\\b|doping|dopant|\\bdoped\\b|intrinsic|extrinsic|zener|n-p-n|p-n-p|\\bnpn\\b|\\bpnp\\b|current gain|\\bβ\\s*=|\\bhfe\\b|common[- ]emitter|base current|collector current|banda prohibida|banda de (valencia|conducci[oó]n)|dopad|dopaje|tipo [np]\\b|ganancia de corriente|corriente de base|amplificador de transistores', kw:'trb', s:30}],   // band / doping / transistor words beat Diodes (p-n junction, LED, charger) and Photoelectric (solar cell)
formula:'I_C = β I_B · I_E = I_B + I_C · λ = 1240 ÷ E_g',
params:{ Eg:{l:'p.Eg',u:'eV',min:0.1,max:6,step:0.01}, dop:{l:'p.dop',choice:DOP}, beta:{l:'p.beta',u:'',min:10,max:500,step:1}, IB:{l:'p.IB',u:'µA',min:1,max:500,step:1} },
examples:[
  {id:'chip',set:{Eg:1.12,dop:'n',beta:100,IB:100}},
  {id:'solar',set:{Eg:1.12,dop:'p',beta:50,IB:20}},
  {id:'amp',set:{Eg:0.67,dop:'n',beta:200,IB:20}},
  {id:'zener',set:{Eg:1.12,dop:'p',beta:80,IB:50}}
],
calc(p){ const Eg=clamp(+p.Eg||1.12,0.1,6), b=clamp(+p.beta||100,10,500), IB=clamp(+p.IB||10,1,500), d=dopOf(p);
  const bIB=b*IB/1000, IC=Math.min(bIB,SAT), sat=bIB>=SAT, IE=IB/1000+IC, VCE=VCC-IC*RC;
  return {Eg,b,IB,d,bIB,IC,sat,IE,VCE,lam:1240/Eg,ins:Eg>3,ratio:Math.exp(-(Eg-1.12)/(2*KT)),dIC:b*10/1000}; },
vals(p,r,ex){ return [[tx('v.cls'),tx(r.ins?'v.ins':'v.semi')],[tx('v.lam'),fmt(r.lam)+' nm'],[tx('v.ratio'),sci(r.ratio)+' ×'],[tx('v.dop'),tx('d.'+r.d)],
  [tx('v.IC'),fmt(r.IC)+' mA'],[tx('v.IE'),fmt(r.IE)+' mA'],[tx('v.VCE'),fmt(r.VCE)+' V'],[tx('v.state'),tx(r.sat?'v.on':'v.act')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const Eg=fmt(r.Eg), lam=fmt(r.lam), b=fmt(r.b), IB=fmt(r.IB), bIB=fmt(r.bIB), IC=fmt(r.IC);
  const uA=S('uA',{IB});
  out.push(['chip','solar','amp','zener'].includes(id)?S('ex_'+id,{uA}):undefined);
  out.push(S('gap',{Eg})+' '+S(r.ins?'ins':'semi')+(r.d==='n'||r.d==='p'?' '+S('dop_'+r.d):'')+' '+S('light',{Eg,eq:eq(1240/r.Eg,lam),lam}));
  out.push(S('tap',{b,IB,eq:eq(r.b*r.IB/1000,bIB),bIB}));
  out.push(r.sat?S('sat',{max:fmt(SAT)}):S('amp',{max:fmt(SAT),dIC:fmt(r.dIC)}));
  out.push(r.sat?S('trySat'):S('tryAmp',{b,max:fmt(SAT)}));
  return out; },
talk(p,r,ex){ const id=idOf(ex), o={Eg:fmt(r.Eg),cls:tx(r.ins?'v.ins':'v.semi'),lam:fmt(r.lam),IB:fmt(r.IB),b:fmt(r.b),IC:fmt(r.IC),IE:fmt(r.IE),bIB:fmt(r.bIB),sat:fmt(SAT),dIC:fmt(r.dIC)};
  return [tx('t1.'+r.d,o),tx(r.sat?'t2sat':'t2act',o),tx('t3.'+id),tx('t4.'+id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, tt=done?0.6:t;
  sky(c,W,H);
  // energy bands: conduction band, gap Eg, valence band, donor/acceptor levels
  const bx=40, bw=280, top=110, gap=clamp(30+30*r.Eg,36,200), cbY=top, cbH=48, vbY=cbY+cbH+gap, vbH=48;
  c.fillStyle=THEME.panel; rr(c,bx-20,40,bw+40,vbY+vbH+16,12); c.fill();
  c.fillStyle='rgba(100,181,246,0.35)'; c.fillRect(bx,cbY,bw,cbH); c.fillStyle='rgba(239,154,154,0.45)'; c.fillRect(bx,vbY,bw,vbH);
  label(c,tx('c.cb'),bx+bw/2,cbY-13,THEME.vel,12); label(c,tx('c.vb'),bx+bw/2,vbY+vbH+16,THEME.fric,12);
  arrow(c,bx+bw+4,cbY+cbH+2,bx+bw+4,vbY-2,THEME.gold,null,2); arrow(c,bx+bw+4,vbY-2,bx+bw+4,cbY+cbH+2,THEME.gold,null,2);
  label(c,'E_g = '+fmt(r.Eg)+' eV',bx+bw-60,cbY+cbH+gap/2,THEME.gold,14);
  c.fillStyle='#1e88e5'; for(let k=0;k<18;k++){ const x=bx+10+(k*16)%(bw-20), y=vbY+12+((k*7)%3)*12; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  const nth=clamp(Math.round(Math.log10(r.ratio+1e-30)+3),0,6), nCB=nth+(r.d==='n'?5:0), nH=nth+(r.d==='p'?5:0);
  for(let k=0;k<nCB;k++){ const x=bx+14+((k*53+(done?0:t*30))%(bw-28)), y=cbY+14+(k%3)*10; c.fillStyle='#1e88e5'; c.beginPath(); c.arc(x,y,4.5,0,7); c.fill(); }
  for(let k=0;k<nH;k++){ const x=bx+bw-14-((k*47+(done?0:t*20))%(bw-28)), y=vbY+8+(k%2)*8; c.fillStyle=THEME.panel; c.strokeStyle='#e53935'; c.lineWidth=2; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); c.stroke(); }
  if(r.d==='n'){ const y=cbY+cbH+Math.min(14,gap*0.25); c.strokeStyle=THEME.vel; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(bx+20,y); c.lineTo(bx+bw-120,y); c.stroke(); c.setLineDash([]); label(c,tx('c.don'),bx+70,y+16,THEME.vel,11); }
  if(r.d==='p'){ const y=vbY-Math.min(14,gap*0.25); c.strokeStyle=THEME.fric; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(bx+20,y); c.lineTo(bx+bw-120,y); c.stroke(); c.setLineDash([]); label(c,tx('c.acc'),bx+70,y-16,THEME.fric,11); }
  // a photon lifting an electron across the gap
  const ph=done?1:(t%3)/3, ex2=bx+150, ey=vbY+12+(cbY+cbH-12-vbY-12)*clamp(ph*1.4-0.2,0,1);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(ex2,ey,5,0,7); c.fill();
  label(c,'λ < '+fmt(r.lam)+' nm',bx+bw/2,vbY+vbH+40,THEME.gold,13);
  label(c,tx(r.ins?'v.ins':'v.semi')+' · '+tx('d.'+r.d),bx+bw/2,60,ink,13);
  // the transistor as a switch / amplifier: n-p-n, 9 V, 1 kΩ load with an LED
  const tx0=480, ty=330, glow=clamp(r.IC/SAT,0.05,1), flow=done?0.5:(t*clamp(0.3+r.IC/4,0.3,2.5))%1;
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath();
  c.moveTo(360,330); c.lineTo(392,330); c.moveTo(436,330); c.lineTo(465,330); c.moveTo(465,305); c.lineTo(465,355);
  c.moveTo(465,318); c.lineTo(495,298); c.lineTo(495,240); c.moveTo(495,170); c.lineTo(495,110); c.lineTo(600,110);
  c.moveTo(465,342); c.lineTo(495,362); c.lineTo(495,470); c.lineTo(600,470); c.stroke();
  c.strokeStyle=THEME.fric; c.beginPath(); c.moveTo(392,330); for(let k=0;k<6;k++) c.lineTo(396+k*7,330+(k%2?8:-8)); c.lineTo(436,330); c.stroke();
  c.strokeStyle=THEME.fric; c.beginPath(); c.moveTo(495,240); for(let k=0;k<6;k++) c.lineTo(495+(k%2?8:-8),236-k*6); c.lineTo(495,200); c.stroke();
  arrow(c,470,345,494,361,ink,null,3);
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.arc(tx0,ty,36,0,7); c.stroke();
  c.fillStyle='rgba(255,82,82,'+(0.15+0.85*glow)+')'; c.beginPath(); c.arc(495,185,15,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
  if(glow>0.3){ c.strokeStyle='rgba(255,82,82,'+glow*0.6+')'; c.lineWidth=2; for(let k=0;k<5;k++){ const a=-0.3+k*0.4; c.beginPath(); c.moveTo(495+20*Math.cos(a),185+20*Math.sin(a)); c.lineTo(495+32*Math.cos(a),185+32*Math.sin(a)); c.stroke(); } }
  const dot=(x,y)=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); };
  for(let j=0;j<3;j++){ const f=(flow+j/3)%1; dot(360+100*f,330); dot(495,110+(298-110)*f); dot(495,362+(470-362)*f); }
  label(c,'+'+VCC+' V',600,94,THEME.force,13,'right'); label(c,'0 V',600,488,THEME.muted,12,'right');
  label(c,'I_B = '+fmt(r.IB)+' µA',372,300,THEME.gold,13,'left'); label(c,'1 kΩ',530,220,THEME.fric,12);
  label(c,'I_C = '+fmt(r.IC)+' mA',505,140,THEME.gold,13,'left'); label(c,'I_E = '+fmt(r.IE)+' mA',505,420,THEME.gold,13,'left');
  label(c,'β = '+fmt(r.b),tx0-10,ty+56,ink,13); label(c,'n-p-n',tx0+52,ty-40,THEME.muted,12);
  label(c,tx(r.sat?'v.on':'v.act'),480,520,r.sat?THEME.good:THEME.vel,14);
  // the example
  const ox=780; c.fillStyle=THEME.panel; rr(c,620,90,320,230,14); c.fill();
  if(id==='chip'){ c.fillStyle='#263238'; rr(c,700,120,160,170,18); c.fill(); c.fillStyle='#4fc3f7'; rr(c,710,135,140,140,8); c.fill();
    c.fillStyle='#424242'; rr(c,745,170,70,70,4); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(752+k*11,170); c.lineTo(752+k*11,162); c.moveTo(752+k*11,240); c.lineTo(752+k*11,248); c.stroke(); }
    c.fillStyle=r.sat?'#69f0ae':'#ffd54f'; c.globalAlpha=done?1:0.5+0.5*Math.abs(Math.sin(t*4)); c.fillRect(772,198,16,16); c.globalAlpha=1; }
  else if(id==='solar'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(660,130,22,0,7); c.fill();
    c.save(); c.translate(ox+20,230); c.transform(1,0,-0.4,0.6,0,0); c.fillStyle='#1a237e'; c.fillRect(-110,-70,220,140); c.strokeStyle='#90caf9'; c.lineWidth=1.5; for(let k=-110;k<=110;k+=44){ c.beginPath(); c.moveTo(k,-70); c.lineTo(k,70); c.stroke(); } for(let k=-70;k<=70;k+=35){ c.beginPath(); c.moveTo(-110,k); c.lineTo(110,k); c.stroke(); } c.restore();
    const f=done?0.5:(t*0.6)%1; c.strokeStyle='#ffca28'; c.lineWidth=2; c.beginPath(); c.moveTo(675+90*f,145+60*f); c.lineTo(685+90*f,150+60*f); c.stroke(); }
  else if(id==='amp'){ c.fillStyle='#455a64'; rr(c,650,170,24,60,10); c.fill(); c.fillRect(658,230,8,40);
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); for(let k=0;k<=40;k++){ const x=690+k*2, y=200+6*Math.sin(k/3+(done?0:t*6)); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle='#78909c'; rr(c,770,170,40,60,6); c.fill();
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let k=0;k<=40;k++){ const x=820+k*2, y=200+clamp(r.b/20,2,24)*Math.sin(k/3+(done?0:t*6)); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); }
  else { c.fillStyle='#eceff1'; rr(c,660,130,90,120,12); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(680,110,10,22); c.fillRect(720,110,10,22);
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(760,200); c.lineTo(900,200); c.stroke();
    c.fillStyle=ink; c.beginPath(); c.moveTo(830,185); c.lineTo(850,200); c.lineTo(830,215); c.closePath(); c.fill(); c.beginPath(); c.moveTo(850,185); c.lineTo(850,215); c.lineTo(856,219); c.stroke();
    const rip=done?0:4*Math.sin(t*8); c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); for(let k=0;k<=30;k++){ const x=765+k*2, y=160+rip*Math.sin(k)+3*Math.sin(k*0.7); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(860,160); c.lineTo(925,160); c.stroke(); label(c,'5.1 V',890,140,THEME.good,12); }
  label(c,exName(this,ex),ox,300,ink,13);
  label(c,'β I_B = '+fmt(r.bIB)+' mA',630,350,THEME.gold,14,'left');
  label(c,tx('c.max')+' '+fmt(SAT)+' mA',630,384,THEME.muted,13,'left');
  label(c,'V_CE = '+fmt(r.VCE)+' V',630,418,THEME.vel,14,'left');
  label(c,'ΔI_B = 10 µA → ΔI_C = '+fmt(r.dIC)+' mA',630,452,THEME.force,13,'left');
  readout(c,['I_C = β I_B = '+fmt(r.IC)+' mA','λ = 1240 ÷ E_g = '+fmt(r.lam)+' nm'],W-330,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{b:fmt(r.b),IB:fmt(r.IB)}),steps:['I_C = β I_B',`I_C = ${fmt(r.b)} × ${fmt(r.IB)} µA = ${fmt(r.bIB)} mA`+(r.sat?` > ${fmt(SAT)} mA`:''),`I_E = I_B + I_C = ${fmt(r.IB/1000,3)} + ${fmt(r.IC)}`],ans:`I_C = ${fmt(r.IC)} mA · I_E = ${fmt(r.IE)} mA`};
  const IB2=pick([20,40,50]), b2=pick([50,100,150]), IC2=b2*IB2/1000;
  const q2={q:tx('q2',{IB:IB2,IC:fmt(IC2)}),steps:['β = I_C ÷ I_B',`β = ${fmt(IC2)} mA ÷ ${IB2} µA = ${fmt(IC2*1000)} ÷ ${IB2}`],ans:'β = '+b2};
  const E3=pick([0.67,1.12,1.42,2]);
  const q3={q:tx('q3',{Eg:E3}),steps:['λ = hc ÷ E_g ≈ 1240 ÷ E_g (nm)',`λ = 1240 ÷ ${E3}`],ans:'λ = '+fmt(1240/E3)+' nm'};
  const IC4=pick([2,4,5]), b4=pick([50,100,200]), IB4=IC4/b4;
  const q4={q:tx('q4',{IC:IC4,b:b4}),steps:['I_B = I_C ÷ β',`I_B = ${IC4} ÷ ${b4} = ${fmt(IB4*1000)} µA`,`I_E = ${IC4} + ${fmt(IB4,3)}`],ans:'I_E = '+fmt(IC4+IB4,3)+' mA'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}, use=v=>nums.filter(n=>n.v===v&&!n.kind).forEach(n=>n.kind='used');
  let eg=null; if(x.has(q,KW.ge||[])) eg=0.67; else if(x.has(q,KW.gaas||[])) eg=1.42; else if(x.has(q,KW.dia||[])) eg=5.5; else if(x.has(q,KW.si||[])) eg=1.12;
  const ev=EV.exec(q); if(ev){ eg=+ev[1]; use(eg); }
  if(eg!=null) setP('Eg',eg,'E_g = '+fmt(eg)+' eV');
  let d=null; if(x.has(q,KW.nt||[])) d='n'; else if(x.has(q,KW.pt||[])) d='p'; else if(x.has(q,KW.it||[])) d='i';
  if(d) setP('dop',d,tx('p.dop')+' = '+tx('d.'+d));
  const bm=BETA.exec(q); if(bm){ use(+bm[2]); setP('beta',+bm[2],'β = '+fmt(+bm[2])); }
  const ua=UA.exec(q); if(ua){ use(+ua[1]); setP('IB',+ua[1],'I_B = '+fmt(+ua[1])+' µA'); }
  else { const ma=x.byKind('amp').filter(n=>n.f<1); if(ma[0]){ ma[0].kind='used'; setP('IB',ma[0].v*ma[0].f*1e6,'I_B = '+fmt(ma[0].v*ma[0].f*1e6)+' µA'); } }
},
tests:[
  ["en","phone chip transistor as a switch: silicon n-type, β = 100, base current 100 µA","chip",{"Eg":1.12,"dop":"n","beta":100,"IB":100}],
  ["en","solar cell: silicon band gap 1.12 eV, p-type, what wavelength can it use?","solar",{"Eg":1.12,"dop":"p"}],
  ["en","transistor amplifier in the school PA system: germanium, current gain 200, base current 20 µA","amp",{"Eg":0.67,"beta":200,"IB":20}],
  ["en","Zener regulator in a phone charger with a transistor: β = 80, base current 50 µA","zener",{"beta":80,"IB":50}],
  ["en","band gap of diamond: intrinsic semiconductor or insulator?","zener",{"Eg":5.5,"dop":"i"}],
  ["es","transistor del chip de un móvil: silicio tipo n, β = 100, corriente de base 100 µA","chip",{"Eg":1.12,"dop":"n","beta":100,"IB":100}],
  ["es","celda solar de silicio, banda prohibida 1.12 eV, tipo p","solar",{"Eg":1.12,"dop":"p"}],
  ["hi","मोबाइल चिप का ट्रांजिस्टर स्विच: सिलिकॉन n-प्रकार, β = 100, आधार धारा 100 µA","chip",{"Eg":1.12,"dop":"n","beta":100,"IB":100}],
  ["hi","ट्रांजिस्टर प्रवर्धक: जर्मेनियम, धारा लब्धि 200, आधार धारा 20 µA","amp",{"Eg":0.67,"beta":200,"IB":20}],
  ["te","సౌర ఘటం: సిలికాన్ నిషిద్ధ శక్తి అంతరం 1.12 eV, p-రకం","solar",{"Eg":1.12,"dop":"p"}],
  ["te","ఛార్జర్‌లో జీనర్ నియంత్రకం, ట్రాన్సిస్టర్ β = 80, ఆధార ప్రవాహం 50 µA","zener",{"beta":80,"IB":50}],
  ["ta","டிரான்சிஸ்டர் பெருக்கி: ஜெர்மானியம், β = 200, அடிவாய் மின்னோட்டம் 20 µA","amp",{"Eg":0.67,"beta":200,"IB":20}],
  ["ta","கைபேசிச் சில்லு டிரான்சிஸ்டர்: சிலிக்கான் n-வகை, β = 100, அடிவாய் மின்னோட்டம் 100 µA","chip",{"Eg":1.12,"dop":"n","beta":100,"IB":100}],
  ["kn","ಸೌರ ಕೋಶ: ಸಿಲಿಕಾನ್ ಅರೆವಾಹಕ, ಶಕ್ತಿ ಅಂತರ 1.12 eV, p-ಮಾದರಿ","solar",{"Eg":1.12,"dop":"p"}],
  ["kn","ಚಾರ್ಜರ್‌ನ ಜೀನರ್ ನಿಯಂತ್ರಕ, ಟ್ರಾನ್ಸಿಸ್ಟರ್ β = 80, ಆಧಾರ ಪ್ರವಾಹ 50 µA","zener",{"beta":80,"IB":50}]
],
i18n:{
 en:{
   "sw.uA":"{IB} µA (microamperes: millionths of an ampere)","sw.ex_chip":"A phone chip holds billions of tiny silicon transistors. One gets {uA} at its control pin, the base.","sw.ex_solar":"A rooftop solar cell is silicon, like the transistor beside it, which gets {uA} at its base (control pin).","sw.ex_amp":"A school amplifier feeds a microphone's tiny signal, {uA}, to a transistor's base (control pin).","sw.ex_zener":"A charger keeps its output steady with a Zener diode and a transistor, which gets {uA} at its base (control pin).","sw.gap":"To carry current, an electron must jump an energy <b>step</b>, the band gap: {Eg} eV (electron-volts, tiny energy units).","sw.ins":"Over 3 eV is too big: an <b>insulator</b>.","sw.semi":"That is small: a <b>semiconductor</b>.","sw.dop_n":"Phosphorus atoms (n-type) add free electrons.","sw.dop_p":"Boron atoms (p-type) add \"holes\" that act like + charges.","sw.light":"Light can free them only at wavelengths below 1,240 ÷ {Eg} {eq} {lam} nm (nanometres: billionths of a metre).","sw.tap":"A <b>transistor</b> is a tap: a small base current controls a collector current {b} times bigger: {b} × {IB} µA {eq} <b>{bIB} mA</b> (thousandths of an ampere).","sw.sat":"But the 9 V supply and 1 kΩ load allow only {max} mA, so the transistor is a fully <b>ON switch</b>.","sw.amp":"That is under the {max} mA limit, so it <b>amplifies</b>: 10 µA more in gives {dIC} mA more out.","sw.trySat":"Try it: lower the base current until the label changes from \"switch ON\" to \"amplifying\".","sw.tryAmp":"Try it: raise the base current and watch I_C grow {b} times as fast, until it hits {max} mA.",
  "name":"Semiconductors: Energy Bands, n/p-type & the Transistor",
  "fsub":"E_g = band gap (eV) · λ = longest wavelength that can free an electron (nm) · β = current gain · I_B, I_C, I_E = base, collector and emitter currents; here 9 V supply and a 1 kΩ load",
  "idea":"In a solid the electron energies form bands. In a semiconductor a small gap E_g separates the full valence band from the empty conduction band; above about 3 eV the material is an insulator. Adding donor atoms (n-type) gives extra electrons, adding acceptor atoms (p-type) gives holes. In an n-p-n transistor a small base current controls a collector current β times larger: it can amplify a signal or act as an ON/OFF switch.",
  "p.Eg":"band gap E_g","p.dop":"doping (i, n or p)","p.beta":"current gain β","p.IB":"base current I_B",
  "ex.chip":"📱 Phone chip (transistor switch)","ex.solar":"☀️ Rooftop solar cell","ex.amp":"🎤 School PA amplifier","ex.zener":"🔌 Zener regulator in a charger",
  "v.cls":"material","v.semi":"semiconductor","v.ins":"insulator","v.lam":"longest wavelength it absorbs","v.ratio":"free carriers compared with pure silicon","v.dop":"doping",
  "d.i":"intrinsic (pure)","d.n":"n-type (extra electrons)","d.p":"p-type (extra holes)",
  "v.IC":"collector current I_C","v.IE":"emitter current I_E","v.VCE":"voltage V_CE","v.state":"transistor","v.on":"saturated: switch ON","v.act":"active: amplifying",
  "t1.i":"Band gap {Eg} eV: a {cls}. Pure (intrinsic) material has equal numbers of free electrons and holes; light shorter than {lam} nm can lift an electron across the gap.",
  "t1.n":"Band gap {Eg} eV: a {cls}. n-type: donor atoms (P, As) give extra electrons just below the conduction band, so electrons are the majority carriers. Light shorter than {lam} nm is absorbed.",
  "t1.p":"Band gap {Eg} eV: a {cls}. p-type: acceptor atoms (B, Al) take electrons from the valence band and leave holes, so holes are the majority carriers. Light shorter than {lam} nm is absorbed.",
  "t2act":"With I_B = {IB} µA and β = {b}: I_C = β I_B = {IC} mA and I_E = I_B + I_C = {IE} mA. A 10 µA change in base current changes I_C by {dIC} mA: that is amplification.",
  "t2sat":"β I_B = {bIB} mA is more than the load allows ({sat} mA), so the transistor is saturated: a fully ON switch, and the LED is at full brightness.",
  "t3.chip":"Ask: a phone chip holds billions of transistors. Why is it enough for each one to be just ON or OFF?",
  "t3.solar":"Ask: why does a silicon cell make no current in infrared light longer than about 1100 nm?",
  "t3.amp":"Ask: where does the extra energy in the louder signal come from, if the transistor only controls current?",
  "t3.zener":"Ask: what does the Zener diode do when the input voltage rises above its breakdown voltage?",
  "t4.chip":"Each tiny transistor in a chip switches like this one; with I_C = {IC} mA here, the switch is either fully OFF or fully ON.",
  "t4.solar":"A photon with λ < {lam} nm lifts an electron across the gap; the p-n junction pushes the electron and hole apart, giving a current.",
  "t4.amp":"The microphone's tiny base current is copied {b} times larger in the collector, so the speaker gets a much bigger signal.",
  "t4.zener":"A reverse-biased Zener holds about 5.1 V steady, and the transistor supplies the load current of {IC} mA without loading the Zener.",
  "q1":"On the board: an n-p-n transistor has β = {b} and a base current of {IB} µA, with a 9 V supply and a 1 kΩ load. Find I_C and I_E.",
  "q2":"A transistor has a base current of {IB} µA and a collector current of {IC} mA. Find its current gain β.",
  "q3":"A semiconductor has a band gap of {Eg} eV. What is the longest wavelength of light that can free an electron?",
  "q4":"A transistor with β = {b} carries a collector current of {IC} mA. Find the base current and the emitter current.",
  "c.cb":"conduction band","c.vb":"valence band","c.don":"donor level","c.acc":"acceptor level","c.max":"most the load allows:"
 },
 es:{
   "sw.uA":"{IB} µA (microamperios: millonésimas de amperio)","sw.ex_chip":"El chip de un móvil tiene miles de millones de transistores diminutos de silicio. Uno recibe {uA} en su patilla de control, la base.","sw.ex_solar":"Una celda solar del tejado es de silicio, como el transistor que tiene al lado, que recibe {uA} en su base (patilla de control).","sw.ex_amp":"Un amplificador escolar lleva la señal diminuta de un micrófono, {uA}, a la base de un transistor (patilla de control).","sw.ex_zener":"Un cargador mantiene su salida estable con un diodo Zener y un transistor, que recibe {uA} en su base (patilla de control).","sw.gap":"Para conducir corriente, un electrón debe saltar un <b>escalón</b> de energía, la banda prohibida: {Eg} eV (electronvoltios, unidades de energía diminutas).","sw.ins":"Más de 3 eV es demasiado: un <b>aislante</b>.","sw.semi":"Eso es pequeño: un <b>semiconductor</b>.","sw.dop_n":"Los átomos de fósforo (tipo n) añaden electrones libres.","sw.dop_p":"Los átomos de boro (tipo p) añaden \"huecos\" que actúan como cargas +.","sw.light":"La luz puede liberarlos solo con longitudes de onda menores que 1,240 ÷ {Eg} {eq} {lam} nm (nanómetros: milmillonésimas de metro).","sw.tap":"Un <b>transistor</b> es un grifo: una corriente de base pequeña controla una corriente de colector {b} veces mayor: {b} × {IB} µA {eq} <b>{bIB} mA</b> (milésimas de amperio).","sw.sat":"Pero la fuente de 9 V y la carga de 1 kΩ solo permiten {max} mA, así que el transistor es un <b>interruptor encendido</b> del todo.","sw.amp":"Eso está por debajo del límite de {max} mA, así que <b>amplifica</b>: 10 µA más de entrada dan {dIC} mA más de salida.","sw.trySat":"Pruébalo: baja la corriente de base hasta que la etiqueta cambie de \"interruptor encendido\" a \"amplificando\".","sw.tryAmp":"Pruébalo: sube la corriente de base y mira cómo I_C crece {b} veces más rápido, hasta llegar a {max} mA.",
  "name":"Semiconductores: bandas de energía, tipos n/p y el transistor",
  "fsub":"E_g = banda prohibida (eV) · λ = mayor longitud de onda que libera un electrón (nm) · β = ganancia de corriente · I_B, I_C, I_E = corrientes de base, colector y emisor; aquí fuente de 9 V y carga de 1 kΩ",
  "idea":"En un sólido las energías de los electrones forman bandas. En un semiconductor una pequeña banda prohibida E_g separa la banda de valencia llena de la banda de conducción vacía; por encima de unos 3 eV el material es aislante. Añadir átomos donadores (tipo n) da electrones extra; añadir átomos aceptores (tipo p) da huecos. En un transistor n-p-n una pequeña corriente de base controla una corriente de colector β veces mayor: puede amplificar una señal o funcionar como interruptor.",
  "p.Eg":"banda prohibida E_g","p.dop":"dopaje (i, n o p)","p.beta":"ganancia de corriente β","p.IB":"corriente de base I_B",
  "ex.chip":"📱 Chip de un móvil (transistor interruptor)","ex.solar":"☀️ Celda solar del tejado","ex.amp":"🎤 Amplificador de la megafonía escolar","ex.zener":"🔌 Regulador Zener de un cargador",
  "v.cls":"material","v.semi":"semiconductor","v.ins":"aislante","v.lam":"mayor longitud de onda que absorbe","v.ratio":"portadores libres frente al silicio puro","v.dop":"dopaje",
  "d.i":"intrínseco (puro)","d.n":"tipo n (electrones extra)","d.p":"tipo p (huecos extra)",
  "v.IC":"corriente de colector I_C","v.IE":"corriente de emisor I_E","v.VCE":"voltaje V_CE","v.state":"transistor","v.on":"saturado: interruptor encendido","v.act":"activo: amplificando",
  "t1.i":"Banda prohibida de {Eg} eV: un {cls}. El material puro (intrínseco) tiene igual número de electrones libres y huecos; la luz de menos de {lam} nm puede subir un electrón a través de la banda.",
  "t1.n":"Banda prohibida de {Eg} eV: un {cls}. Tipo n: los átomos donadores (P, As) dan electrones extra justo bajo la banda de conducción, así que los electrones son mayoritarios. Absorbe luz de menos de {lam} nm.",
  "t1.p":"Banda prohibida de {Eg} eV: un {cls}. Tipo p: los átomos aceptores (B, Al) toman electrones de la banda de valencia y dejan huecos, así que los huecos son mayoritarios. Absorbe luz de menos de {lam} nm.",
  "t2act":"Con I_B = {IB} µA y β = {b}: I_C = β I_B = {IC} mA e I_E = I_B + I_C = {IE} mA. Un cambio de 10 µA en la base cambia I_C en {dIC} mA: eso es amplificar.",
  "t2sat":"β I_B = {bIB} mA es más de lo que permite la carga ({sat} mA), así que el transistor está saturado: un interruptor totalmente encendido y el LED brilla al máximo.",
  "t3.chip":"Pregunta: un chip de móvil tiene miles de millones de transistores. ¿Por qué basta con que cada uno esté encendido o apagado?",
  "t3.solar":"Pregunta: ¿por qué una celda de silicio no da corriente con infrarrojo de más de unos 1100 nm?",
  "t3.amp":"Pregunta: si el transistor solo controla la corriente, ¿de dónde sale la energía extra de la señal más fuerte?",
  "t3.zener":"Pregunta: ¿qué hace el diodo Zener cuando el voltaje de entrada supera su voltaje de ruptura?",
  "t4.chip":"Cada transistor diminuto de un chip conmuta como este; aquí con I_C = {IC} mA el interruptor está o del todo apagado o del todo encendido.",
  "t4.solar":"Un fotón con λ < {lam} nm sube un electrón a través de la banda; la unión p-n separa el electrón y el hueco y se produce corriente.",
  "t4.amp":"La pequeña corriente de base del micrófono se copia {b} veces mayor en el colector, así el altavoz recibe una señal mucho más grande.",
  "t4.zener":"Un Zener en polarización inversa mantiene unos 5.1 V fijos, y el transistor da la corriente de carga de {IC} mA sin cargar al Zener.",
  "q1":"En la pizarra: un transistor n-p-n tiene β = {b} y una corriente de base de {IB} µA, con fuente de 9 V y carga de 1 kΩ. Halla I_C e I_E.",
  "q2":"Un transistor tiene una corriente de base de {IB} µA y una corriente de colector de {IC} mA. Halla su ganancia β.",
  "q3":"Un semiconductor tiene una banda prohibida de {Eg} eV. ¿Cuál es la mayor longitud de onda de luz que puede liberar un electrón?",
  "q4":"Un transistor con β = {b} lleva una corriente de colector de {IC} mA. Halla la corriente de base y la de emisor.",
  "c.cb":"banda de conducción","c.vb":"banda de valencia","c.don":"nivel donador","c.acc":"nivel aceptor","c.max":"máximo que permite la carga:"
 },
 hi:{
   "sw.uA":"{IB} µA (माइक्रोऐम्पियर: ऐम्पियर का दस लाखवाँ भाग)","sw.ex_chip":"मोबाइल चिप में अरबों छोटे सिलिकॉन ट्रांजिस्टर होते हैं। एक को उसकी नियंत्रण पिन, आधार, पर {uA} मिलती है।","sw.ex_solar":"छत का सौर सेल सिलिकॉन का है, बगल के ट्रांजिस्टर की तरह, जिसे अपने आधार (नियंत्रण पिन) पर {uA} मिलती है।","sw.ex_amp":"विद्यालय का प्रवर्धक माइक्रोफ़ोन का छोटा संकेत, {uA}, ट्रांजिस्टर के आधार (नियंत्रण पिन) को देता है।","sw.ex_zener":"चार्जर ज़ेनर डायोड और एक ट्रांजिस्टर से अपना आउटपुट स्थिर रखता है; ट्रांजिस्टर को आधार (नियंत्रण पिन) पर {uA} मिलती है।","sw.gap":"धारा ले जाने के लिए इलेक्ट्रॉन को ऊर्जा की एक <b>सीढ़ी</b> कूदनी पड़ती है, वर्जित अंतराल: {Eg} eV (इलेक्ट्रॉन-वोल्ट, ऊर्जा की बहुत छोटी इकाई)।","sw.ins":"3 eV से ऊपर बहुत बड़ा है: एक <b>विद्युतरोधी</b>।","sw.semi":"यह छोटा है: एक <b>अर्धचालक</b>।","sw.dop_n":"फॉस्फोरस के परमाणु (n-प्रकार) मुक्त इलेक्ट्रॉन जोड़ते हैं।","sw.dop_p":"बोरॉन के परमाणु (p-प्रकार) \"कोटर\" (होल) जोड़ते हैं जो + आवेश की तरह काम करते हैं।","sw.light":"प्रकाश उन्हें केवल 1,240 ÷ {Eg} {eq} {lam} nm से कम तरंगदैर्घ्य पर मुक्त कर सकता है (नैनोमीटर: मीटर का अरबवाँ भाग)।","sw.tap":"<b>ट्रांजिस्टर</b> एक नल है: छोटी आधार धारा {b} गुना बड़ी संग्राहक धारा को नियंत्रित करती है: {b} × {IB} µA {eq} <b>{bIB} mA</b> (ऐम्पियर का हज़ारवाँ भाग)।","sw.sat":"पर 9 V की सप्लाई और 1 kΩ का भार केवल {max} mA होने देते हैं, इसलिए ट्रांजिस्टर पूरी तरह <b>चालू स्विच</b> है।","sw.amp":"यह {max} mA की सीमा से कम है, इसलिए यह <b>प्रवर्धन</b> करता है: 10 µA अधिक अंदर देने पर {dIC} mA अधिक बाहर मिलता है।","sw.trySat":"करके देखो: आधार धारा तब तक घटाओ जब तक लेबल \"स्विच चालू\" से \"प्रवर्धन\" न हो जाए।","sw.tryAmp":"करके देखो: आधार धारा बढ़ाओ और I_C को {b} गुना तेज़ी से बढ़ते देखो, जब तक वह {max} mA तक न पहुँचे।",
  "name":"अर्धचालक: ऊर्जा बैंड, n/p-प्रकार और ट्रांजिस्टर",
  "fsub":"E_g = वर्जित ऊर्जा अंतराल (eV) · λ = इलेक्ट्रॉन मुक्त करने वाली सबसे लंबी तरंगदैर्ध्य (nm) · β = धारा लब्धि · I_B, I_C, I_E = आधार, संग्राहक और उत्सर्जक धाराएँ; यहाँ 9 V स्रोत और 1 kΩ भार",
  "idea":"ठोस में इलेक्ट्रॉनों की ऊर्जाएँ बैंड बनाती हैं। अर्धचालक में एक छोटा अंतराल E_g भरे संयोजकता बैंड को खाली चालन बैंड से अलग करता है; लगभग 3 eV से अधिक होने पर पदार्थ विद्युतरोधी होता है। दाता परमाणु मिलाने (n-प्रकार) से अतिरिक्त इलेक्ट्रॉन मिलते हैं, ग्राही परमाणु मिलाने (p-प्रकार) से कोटर। n-p-n ट्रांजिस्टर में छोटी आधार धारा β गुना बड़ी संग्राहक धारा को नियंत्रित करती है: यह संकेत का प्रवर्धन कर सकता है या चालू/बंद स्विच बन सकता है।",
  "p.Eg":"वर्जित अंतराल E_g","p.dop":"अपमिश्रण (i, n या p)","p.beta":"धारा लब्धि β","p.IB":"आधार धारा I_B",
  "ex.chip":"📱 मोबाइल चिप (ट्रांजिस्टर स्विच)","ex.solar":"☀️ छत का सौर सेल","ex.amp":"🎤 विद्यालय का ध्वनि प्रवर्धक","ex.zener":"🔌 चार्जर में ज़ेनर नियंत्रक",
  "v.cls":"पदार्थ","v.semi":"अर्धचालक","v.ins":"विद्युतरोधी","v.lam":"अवशोषित सबसे लंबी तरंगदैर्ध्य","v.ratio":"शुद्ध सिलिकॉन की तुलना में मुक्त वाहक","v.dop":"अपमिश्रण",
  "d.i":"नैज (शुद्ध)","d.n":"n-प्रकार (अतिरिक्त इलेक्ट्रॉन)","d.p":"p-प्रकार (अतिरिक्त कोटर)",
  "v.IC":"संग्राहक धारा I_C","v.IE":"उत्सर्जक धारा I_E","v.VCE":"वोल्टता V_CE","v.state":"ट्रांजिस्टर","v.on":"संतृप्त: स्विच चालू","v.act":"सक्रिय: प्रवर्धन",
  "t1.i":"वर्जित अंतराल {Eg} eV: एक {cls}। शुद्ध (नैज) पदार्थ में मुक्त इलेक्ट्रॉन और कोटर बराबर होते हैं; {lam} nm से छोटी तरंगदैर्ध्य का प्रकाश इलेक्ट्रॉन को अंतराल के पार उठा सकता है।",
  "t1.n":"वर्जित अंतराल {Eg} eV: एक {cls}। n-प्रकार: दाता परमाणु (P, As) चालन बैंड के ठीक नीचे अतिरिक्त इलेक्ट्रॉन देते हैं, इसलिए इलेक्ट्रॉन बहुसंख्यक वाहक हैं। {lam} nm से छोटा प्रकाश अवशोषित होता है।",
  "t1.p":"वर्जित अंतराल {Eg} eV: एक {cls}। p-प्रकार: ग्राही परमाणु (B, Al) संयोजकता बैंड से इलेक्ट्रॉन लेकर कोटर छोड़ते हैं, इसलिए कोटर बहुसंख्यक वाहक हैं। {lam} nm से छोटा प्रकाश अवशोषित होता है।",
  "t2act":"I_B = {IB} µA और β = {b} पर: I_C = β I_B = {IC} mA और I_E = I_B + I_C = {IE} mA। आधार धारा में 10 µA का बदलाव I_C को {dIC} mA बदल देता है: यही प्रवर्धन है।",
  "t2sat":"β I_B = {bIB} mA भार की सीमा ({sat} mA) से अधिक है, इसलिए ट्रांजिस्टर संतृप्त है: पूरी तरह चालू स्विच, और LED पूरी चमक पर है।",
  "t3.chip":"पूछिए: मोबाइल चिप में अरबों ट्रांजिस्टर होते हैं। हर एक का केवल चालू या बंद होना क्यों पर्याप्त है?",
  "t3.solar":"पूछिए: लगभग 1100 nm से लंबी अवरक्त किरणों में सिलिकॉन सेल धारा क्यों नहीं देता?",
  "t3.amp":"पूछिए: ट्रांजिस्टर केवल धारा नियंत्रित करता है, तो तेज़ संकेत की अतिरिक्त ऊर्जा कहाँ से आती है?",
  "t3.zener":"पूछिए: निवेशी वोल्टता भंजन वोल्टता से ऊपर जाने पर ज़ेनर डायोड क्या करता है?",
  "t4.chip":"चिप का हर छोटा ट्रांजिस्टर इसी तरह स्विच करता है; यहाँ I_C = {IC} mA के साथ स्विच या तो पूरा बंद है या पूरा चालू।",
  "t4.solar":"λ < {lam} nm वाला फोटॉन इलेक्ट्रॉन को अंतराल के पार उठाता है; p-n संधि इलेक्ट्रॉन और कोटर को अलग करती है और धारा बहती है।",
  "t4.amp":"माइक्रोफ़ोन की छोटी आधार धारा संग्राहक में {b} गुना बड़ी हो जाती है, इसलिए स्पीकर को बहुत बड़ा संकेत मिलता है।",
  "t4.zener":"पश्च अभिनत ज़ेनर लगभग 5.1 V स्थिर रखता है, और ट्रांजिस्टर ज़ेनर पर भार डाले बिना {IC} mA भार धारा देता है।",
  "q1":"बोर्ड पर: एक n-p-n ट्रांजिस्टर का β = {b} और आधार धारा {IB} µA है, 9 V स्रोत और 1 kΩ भार के साथ। I_C और I_E ज्ञात कीजिए।",
  "q2":"एक ट्रांजिस्टर की आधार धारा {IB} µA और संग्राहक धारा {IC} mA है। उसकी धारा लब्धि β ज्ञात कीजिए।",
  "q3":"एक अर्धचालक का वर्जित अंतराल {Eg} eV है। इलेक्ट्रॉन मुक्त करने वाले प्रकाश की सबसे लंबी तरंगदैर्ध्य कितनी है?",
  "q4":"β = {b} वाले ट्रांजिस्टर में संग्राहक धारा {IC} mA है। आधार धारा और उत्सर्जक धारा ज्ञात कीजिए।",
  "c.cb":"चालन बैंड","c.vb":"संयोजकता बैंड","c.don":"दाता स्तर","c.acc":"ग्राही स्तर","c.max":"भार की अधिकतम सीमा:"
 },
 te:{
   "sw.uA":"{IB} µA (మైక్రోఆంపియర్: ఆంపియర్‌లో పది లక్షలో వంతు)","sw.ex_chip":"ఫోన్ చిప్‌లో వందల కోట్ల చిన్న సిలికాన్ ట్రాన్సిస్టర్లు ఉంటాయి. ఒకదానికి దాని నియంత్రణ పిన్ అయిన ఆధారం వద్ద {uA} అందుతుంది.","sw.ex_solar":"పైకప్పు సౌర ఘటం సిలికాన్‌తో చేసినది, పక్కనే ఉన్న ట్రాన్సిస్టర్ లాగే; ఆ ట్రాన్సిస్టర్‌కు ఆధారం (నియంత్రణ పిన్) వద్ద {uA} అందుతుంది.","sw.ex_amp":"పాఠశాల వర్ధకం మైక్రోఫోన్ చిన్న సంకేతాన్ని ({uA}) ట్రాన్సిస్టర్ ఆధారానికి (నియంత్రణ పిన్) పంపుతుంది.","sw.ex_zener":"ఛార్జర్ జీనర్ డయోడ్, ఒక ట్రాన్సిస్టర్‌తో తన అవుట్‌పుట్‌ను స్థిరంగా ఉంచుతుంది; ఆ ట్రాన్సిస్టర్‌కు ఆధారం (నియంత్రణ పిన్) వద్ద {uA} అందుతుంది.","sw.gap":"ప్రవాహాన్ని మోయడానికి ఎలక్ట్రాన్ ఒక శక్తి <b>మెట్టు</b> ఎక్కాలి, అదే నిషిద్ధ అంతరం: {Eg} eV (ఎలక్ట్రాన్-వోల్ట్, చాలా చిన్న శక్తి ప్రమాణం).","sw.ins":"3 eV కంటే ఎక్కువ అంటే చాలా పెద్దది: ఒక <b>బంధకం</b>.","sw.semi":"అది చిన్నది: ఒక <b>అర్ధవాహకం</b>.","sw.dop_n":"ఫాస్ఫరస్ పరమాణువులు (n-రకం) స్వేచ్ఛా ఎలక్ట్రాన్లను కలుపుతాయి.","sw.dop_p":"బోరాన్ పరమాణువులు (p-రకం) + ఆవేశాల్లా పనిచేసే \"రంధ్రాలను\" కలుపుతాయి.","sw.light":"1,240 ÷ {Eg} {eq} {lam} nm కంటే తక్కువ తరంగదైర్ఘ్యం ఉన్న కాంతి మాత్రమే వాటిని విడిపించగలదు (నానోమీటర్: మీటర్‌లో వంద కోట్లో వంతు).","sw.tap":"<b>ట్రాన్సిస్టర్</b> ఒక కుళాయి లాంటిది: చిన్న ఆధార ప్రవాహం {b} రెట్లు పెద్దదైన సేకరణి ప్రవాహాన్ని నియంత్రిస్తుంది: {b} × {IB} µA {eq} <b>{bIB} mA</b> (ఆంపియర్‌లో వెయ్యో వంతు).","sw.sat":"కానీ 9 V సరఫరా, 1 kΩ భారం కేవలం {max} mA మాత్రమే అనుమతిస్తాయి, కాబట్టి ట్రాన్సిస్టర్ పూర్తిగా <b>ఆన్ అయిన స్విచ్</b>.","sw.amp":"అది {max} mA పరిమితి కంటే తక్కువ, కాబట్టి అది <b>వర్ధనం</b> చేస్తుంది: లోపలికి 10 µA ఎక్కువ ఇస్తే బయటికి {dIC} mA ఎక్కువ వస్తుంది.","sw.trySat":"ప్రయత్నించండి: లేబుల్ \"స్విచ్ ఆన్\" నుండి \"వర్ధనం\" గా మారే వరకు ఆధార ప్రవాహాన్ని తగ్గించండి.","sw.tryAmp":"ప్రయత్నించండి: ఆధార ప్రవాహాన్ని పెంచి, I_C {b} రెట్లు వేగంగా పెరిగి {max} mA చేరే వరకు చూడండి.",
  "name":"అర్ధవాహకాలు: శక్తి పట్టీలు, n/p-రకం & ట్రాన్సిస్టర్",
  "fsub":"E_g = నిషిద్ధ శక్తి అంతరం (eV) · λ = ఎలక్ట్రాన్‌ను విడిపించే గరిష్ఠ తరంగదైర్ఘ్యం (nm) · β = ప్రవాహ లాభం · I_B, I_C, I_E = ఆధార, సేకరణి, ఉద్గారక ప్రవాహాలు; ఇక్కడ 9 V జనకం, 1 kΩ భారం",
  "idea":"ఘనపదార్థంలో ఎలక్ట్రాన్ల శక్తులు పట్టీలుగా ఏర్పడతాయి. అర్ధవాహకంలో చిన్న అంతరం E_g నిండిన వేలన్సీ పట్టీని ఖాళీ వాహక పట్టీ నుండి వేరు చేస్తుంది; సుమారు 3 eV కంటే ఎక్కువైతే పదార్థం బంధకం. దాత పరమాణువులు కలిపితే (n-రకం) అదనపు ఎలక్ట్రాన్లు, గ్రాహక పరమాణువులు కలిపితే (p-రకం) రంధ్రాలు వస్తాయి. n-p-n ట్రాన్సిస్టర్‌లో చిన్న ఆధార ప్రవాహం β రెట్లు పెద్ద సేకరణి ప్రవాహాన్ని నియంత్రిస్తుంది: ఇది సంకేతాన్ని వర్ధనం చేయగలదు లేదా ఆన్/ఆఫ్ స్విచ్‌గా పనిచేస్తుంది.",
  "p.Eg":"నిషిద్ధ అంతరం E_g","p.dop":"మాదీకరణ (i, n లేదా p)","p.beta":"ప్రవాహ లాభం β","p.IB":"ఆధార ప్రవాహం I_B",
  "ex.chip":"📱 ఫోన్ చిప్ (ట్రాన్సిస్టర్ స్విచ్)","ex.solar":"☀️ పైకప్పు సౌర ఘటం","ex.amp":"🎤 పాఠశాల ధ్వని వర్ధకం","ex.zener":"🔌 ఛార్జర్‌లో జీనర్ నియంత్రకం",
  "v.cls":"పదార్థం","v.semi":"అర్ధవాహకం","v.ins":"బంధకం","v.lam":"శోషించే గరిష్ఠ తరంగదైర్ఘ్యం","v.ratio":"శుద్ధ సిలికాన్‌తో పోలిస్తే స్వేచ్ఛా వాహకాలు","v.dop":"మాదీకరణ",
  "d.i":"నైజ (శుద్ధ)","d.n":"n-రకం (అదనపు ఎలక్ట్రాన్లు)","d.p":"p-రకం (అదనపు రంధ్రాలు)",
  "v.IC":"సేకరణి ప్రవాహం I_C","v.IE":"ఉద్గారక ప్రవాహం I_E","v.VCE":"వోల్టేజి V_CE","v.state":"ట్రాన్సిస్టర్","v.on":"సంతృప్తం: స్విచ్ ఆన్","v.act":"క్రియాశీలం: వర్ధనం",
  "t1.i":"నిషిద్ధ అంతరం {Eg} eV: ఒక {cls}. శుద్ధ (నైజ) పదార్థంలో స్వేచ్ఛా ఎలక్ట్రాన్లు, రంధ్రాలు సమానం; {lam} nm కంటే చిన్న కాంతి ఎలక్ట్రాన్‌ను అంతరం దాటించగలదు.",
  "t1.n":"నిషిద్ధ అంతరం {Eg} eV: ఒక {cls}. n-రకం: దాత పరమాణువులు (P, As) వాహక పట్టీ కిందే అదనపు ఎలక్ట్రాన్లు ఇస్తాయి, కాబట్టి ఎలక్ట్రాన్లు అధిక సంఖ్యాక వాహకాలు. {lam} nm కంటే చిన్న కాంతి శోషించబడుతుంది.",
  "t1.p":"నిషిద్ధ అంతరం {Eg} eV: ఒక {cls}. p-రకం: గ్రాహక పరమాణువులు (B, Al) వేలన్సీ పట్టీ నుండి ఎలక్ట్రాన్లు తీసుకుని రంధ్రాలు వదులుతాయి, కాబట్టి రంధ్రాలు అధిక సంఖ్యాక వాహకాలు. {lam} nm కంటే చిన్న కాంతి శోషించబడుతుంది.",
  "t2act":"I_B = {IB} µA, β = {b} తో: I_C = β I_B = {IC} mA, I_E = I_B + I_C = {IE} mA. ఆధార ప్రవాహంలో 10 µA మార్పు I_C ను {dIC} mA మారుస్తుంది: అదే వర్ధనం.",
  "t2sat":"β I_B = {bIB} mA భారం అనుమతించే దాని ({sat} mA) కంటే ఎక్కువ, కాబట్టి ట్రాన్సిస్టర్ సంతృప్తం: పూర్తిగా ఆన్ అయిన స్విచ్, LED పూర్తి కాంతితో వెలుగుతుంది.",
  "t3.chip":"అడగండి: ఫోన్ చిప్‌లో వందల కోట్ల ట్రాన్సిస్టర్లు ఉంటాయి. ప్రతిదీ కేవలం ఆన్ లేదా ఆఫ్ అయితే చాలు ఎందుకు?",
  "t3.solar":"అడగండి: సుమారు 1100 nm కంటే పొడవైన పరారుణ కాంతిలో సిలికాన్ ఘటం ప్రవాహాన్ని ఎందుకు ఇవ్వదు?",
  "t3.amp":"అడగండి: ట్రాన్సిస్టర్ ప్రవాహాన్ని మాత్రమే నియంత్రిస్తే, పెద్ద సంకేతంలోని అదనపు శక్తి ఎక్కడి నుండి వస్తుంది?",
  "t3.zener":"అడగండి: ఇన్‌పుట్ వోల్టేజి భంజన వోల్టేజి కంటే పెరిగితే జీనర్ డయోడ్ ఏం చేస్తుంది?",
  "t4.chip":"చిప్‌లోని ప్రతి చిన్న ట్రాన్సిస్టర్ ఇలాగే స్విచ్ అవుతుంది; ఇక్కడ I_C = {IC} mA తో స్విచ్ పూర్తిగా ఆఫ్ లేదా పూర్తిగా ఆన్.",
  "t4.solar":"λ < {lam} nm గల ఫోటాన్ ఎలక్ట్రాన్‌ను అంతరం దాటిస్తుంది; p-n సంధి ఎలక్ట్రాన్‌ను, రంధ్రాన్ని వేరు చేసి ప్రవాహం ఇస్తుంది.",
  "t4.amp":"మైక్రోఫోన్ చిన్న ఆధార ప్రవాహం సేకరణిలో {b} రెట్లు పెద్దదవుతుంది, కాబట్టి స్పీకర్‌కు చాలా పెద్ద సంకేతం అందుతుంది.",
  "t4.zener":"తిరోగమన బయాస్‌లో ఉన్న జీనర్ సుమారు 5.1 V స్థిరంగా ఉంచుతుంది, ట్రాన్సిస్టర్ జీనర్‌పై భారం పడకుండా {IC} mA భార ప్రవాహాన్ని ఇస్తుంది.",
  "q1":"బోర్డుపై: ఒక n-p-n ట్రాన్సిస్టర్ β = {b}, ఆధార ప్రవాహం {IB} µA, 9 V జనకం, 1 kΩ భారం. I_C, I_E కనుగొనండి.",
  "q2":"ఒక ట్రాన్సిస్టర్ ఆధార ప్రవాహం {IB} µA, సేకరణి ప్రవాహం {IC} mA. దాని ప్రవాహ లాభం β కనుగొనండి.",
  "q3":"ఒక అర్ధవాహకం నిషిద్ధ అంతరం {Eg} eV. ఎలక్ట్రాన్‌ను విడిపించే కాంతి గరిష్ఠ తరంగదైర్ఘ్యం ఎంత?",
  "q4":"β = {b} గల ట్రాన్సిస్టర్‌లో సేకరణి ప్రవాహం {IC} mA. ఆధార ప్రవాహం, ఉద్గారక ప్రవాహం కనుగొనండి.",
  "c.cb":"వాహక పట్టీ","c.vb":"వేలన్సీ పట్టీ","c.don":"దాత స్థాయి","c.acc":"గ్రాహక స్థాయి","c.max":"భారం అనుమతించే గరిష్ఠం:"
 },
 ta:{
   "sw.uA":"{IB} µA (மைக்ரோஆம்பியர்: ஆம்பியரின் பத்து லட்சத்தில் ஒரு பங்கு)","sw.ex_chip":"ஒரு கைபேசிச் சில்லில் நூற்றுக்கணக்கான கோடி சிறிய சிலிக்கான் டிரான்சிஸ்டர்கள் உள்ளன. ஒன்றுக்கு அதன் கட்டுப்பாட்டு முனையான அடிவாயில் {uA} கிடைக்கிறது.","sw.ex_solar":"கூரை சூரிய மின்கலம் சிலிக்கானால் ஆனது, அருகிலுள்ள டிரான்சிஸ்டர் போலவே; அந்த டிரான்சிஸ்டருக்கு அடிவாயில் (கட்டுப்பாட்டு முனை) {uA} கிடைக்கிறது.","sw.ex_amp":"பள்ளி ஒலிப் பெருக்கி ஒலிவாங்கியின் சிறிய சைகையை ({uA}) டிரான்சிஸ்டரின் அடிவாய்க்கு (கட்டுப்பாட்டு முனை) அனுப்புகிறது.","sw.ex_zener":"மின்னேற்றி ஒரு சீனர் இருமுனையமும் ஒரு டிரான்சிஸ்டரும் கொண்டு தன் வெளியீட்டை நிலையாக வைக்கிறது; அந்த டிரான்சிஸ்டருக்கு அடிவாயில் (கட்டுப்பாட்டு முனை) {uA} கிடைக்கிறது.","sw.gap":"மின்னோட்டத்தைக் கடத்த, எலக்ட்ரான் ஓர் ஆற்றல் <b>படியைத்</b> தாண்ட வேண்டும், அதுவே விலக்கப்பட்ட இடைவெளி: {Eg} eV (எலக்ட்ரான்-வோல்ட், மிகச் சிறிய ஆற்றல் அலகு).","sw.ins":"3 eV க்கு மேல் என்பது மிகப் பெரியது: ஒரு <b>காப்பான்</b>.","sw.semi":"அது சிறியது: ஒரு <b>குறைகடத்தி</b>.","sw.dop_n":"பாஸ்பரஸ் அணுக்கள் (n-வகை) கட்டற்ற எலக்ட்ரான்களைச் சேர்க்கின்றன.","sw.dop_p":"போரான் அணுக்கள் (p-வகை) + மின்னூட்டங்கள் போலச் செயல்படும் \"துளைகளைச்\" சேர்க்கின்றன.","sw.light":"1,240 ÷ {Eg} {eq} {lam} nm ஐவிடக் குறைவான அலைநீளம் கொண்ட ஒளி மட்டுமே அவற்றை விடுவிக்க முடியும் (நானோமீட்டர்: மீட்டரின் நூறு கோடியில் ஒரு பங்கு).","sw.tap":"<b>டிரான்சிஸ்டர்</b> ஒரு குழாய் போன்றது: சிறிய அடிவாய் மின்னோட்டம் {b} மடங்கு பெரிய ஏற்பான் மின்னோட்டத்தைக் கட்டுப்படுத்துகிறது: {b} × {IB} µA {eq} <b>{bIB} mA</b> (ஆம்பியரின் ஆயிரத்தில் ஒரு பங்கு).","sw.sat":"ஆனால் 9 V வழங்கலும் 1 kΩ சுமையும் {max} mA மட்டுமே அனுமதிக்கின்றன, எனவே டிரான்சிஸ்டர் முழுமையாக <b>இயங்கும் சாவி</b>.","sw.amp":"அது {max} mA வரம்புக்குக் கீழே உள்ளது, எனவே அது <b>பெருக்குகிறது</b>: உள்ளே 10 µA கூடுதலாகக் கொடுத்தால் வெளியே {dIC} mA கூடுதலாகக் கிடைக்கிறது.","sw.trySat":"முயன்று பாருங்கள்: குறிப்பு \"சாவி இயக்கம்\" என்பதிலிருந்து \"பெருக்குகிறது\" என மாறும் வரை அடிவாய் மின்னோட்டத்தைக் குறையுங்கள்.","sw.tryAmp":"முயன்று பாருங்கள்: அடிவாய் மின்னோட்டத்தை உயர்த்தி, I_C {b} மடங்கு வேகமாக வளர்ந்து {max} mA ஐ எட்டும் வரை பாருங்கள்.",
  "name":"குறைகடத்திகள்: ஆற்றல் பட்டைகள், n/p-வகை & டிரான்சிஸ்டர்",
  "fsub":"E_g = விலக்கப்பட்ட ஆற்றல் இடைவெளி (eV) · λ = எலக்ட்ரானை விடுவிக்கும் மிக நீண்ட அலைநீளம் (nm) · β = மின்னோட்டப் பெருக்கம் · I_B, I_C, I_E = அடிவாய், ஏற்பான், உமிழ்ப்பான் மின்னோட்டங்கள்; இங்கு 9 V மூலம், 1 kΩ சுமை",
  "idea":"திண்மத்தில் எலக்ட்ரான்களின் ஆற்றல்கள் பட்டைகளாக அமைகின்றன. குறைகடத்தியில் சிறிய இடைவெளி E_g நிரம்பிய இணைதிறன் பட்டையை வெற்றுக் கடத்துப் பட்டையிலிருந்து பிரிக்கிறது; சுமார் 3 eV க்கு மேல் அது காப்பான். கொடையாளி அணுக்களைச் சேர்த்தால் (n-வகை) கூடுதல் எலக்ட்ரான்கள், ஏற்பி அணுக்களைச் சேர்த்தால் (p-வகை) துளைகள் கிடைக்கின்றன. n-p-n டிரான்சிஸ்டரில் சிறிய அடிவாய் மின்னோட்டம் β மடங்கு பெரிய ஏற்பான் மின்னோட்டத்தைக் கட்டுப்படுத்துகிறது: அது சமிக்ஞையைப் பெருக்கலாம் அல்லது இயக்க/நிறுத்த சாவியாகச் செயல்படலாம்.",
  "p.Eg":"விலக்கப்பட்ட இடைவெளி E_g","p.dop":"மாசூட்டல் (i, n அல்லது p)","p.beta":"மின்னோட்டப் பெருக்கம் β","p.IB":"அடிவாய் மின்னோட்டம் I_B",
  "ex.chip":"📱 கைபேசிச் சில்லு (டிரான்சிஸ்டர் சாவி)","ex.solar":"☀️ கூரை சூரிய மின்கலம்","ex.amp":"🎤 பள்ளி ஒலிப் பெருக்கி","ex.zener":"🔌 மின்னேற்றியில் சீனர் சீராக்கி",
  "v.cls":"பொருள்","v.semi":"குறைகடத்தி","v.ins":"காப்பான்","v.lam":"உறிஞ்சும் மிக நீண்ட அலைநீளம்","v.ratio":"தூய சிலிக்கானுடன் ஒப்பிடக் கட்டற்ற ஊர்திகள்","v.dop":"மாசூட்டல்",
  "d.i":"உள்ளார்ந்த (தூய)","d.n":"n-வகை (கூடுதல் எலக்ட்ரான்கள்)","d.p":"p-வகை (கூடுதல் துளைகள்)",
  "v.IC":"ஏற்பான் மின்னோட்டம் I_C","v.IE":"உமிழ்ப்பான் மின்னோட்டம் I_E","v.VCE":"மின்னழுத்தம் V_CE","v.state":"டிரான்சிஸ்டர்","v.on":"தெவிட்டிய நிலை: சாவி இயக்கம்","v.act":"செயல்நிலை: பெருக்குகிறது",
  "t1.i":"விலக்கப்பட்ட இடைவெளி {Eg} eV: ஒரு {cls}. தூய (உள்ளார்ந்த) பொருளில் கட்டற்ற எலக்ட்ரான்களும் துளைகளும் சம எண்ணிக்கை; {lam} nm ஐ விடக் குறைந்த ஒளி எலக்ட்ரானை இடைவெளியைக் கடக்கச் செய்யும்.",
  "t1.n":"விலக்கப்பட்ட இடைவெளி {Eg} eV: ஒரு {cls}. n-வகை: கொடையாளி அணுக்கள் (P, As) கடத்துப் பட்டைக்குச் சற்றுக் கீழே கூடுதல் எலக்ட்ரான்களைத் தருகின்றன, எனவே எலக்ட்ரான்கள் பெரும்பான்மை ஊர்திகள். {lam} nm ஐ விடக் குறைந்த ஒளி உறிஞ்சப்படுகிறது.",
  "t1.p":"விலக்கப்பட்ட இடைவெளி {Eg} eV: ஒரு {cls}. p-வகை: ஏற்பி அணுக்கள் (B, Al) இணைதிறன் பட்டையிலிருந்து எலக்ட்ரான்களை எடுத்துத் துளைகளை விடுகின்றன, எனவே துளைகள் பெரும்பான்மை ஊர்திகள். {lam} nm ஐ விடக் குறைந்த ஒளி உறிஞ்சப்படுகிறது.",
  "t2act":"I_B = {IB} µA, β = {b} எனில்: I_C = β I_B = {IC} mA, I_E = I_B + I_C = {IE} mA. அடிவாய் மின்னோட்டத்தில் 10 µA மாற்றம் I_C ஐ {dIC} mA மாற்றுகிறது: இதுவே பெருக்கம்.",
  "t2sat":"β I_B = {bIB} mA சுமை அனுமதிப்பதை ({sat} mA) விட அதிகம், எனவே டிரான்சிஸ்டர் தெவிட்டிய நிலையில்: முழுமையாக இயங்கும் சாவி, LED முழு ஒளியுடன் எரிகிறது.",
  "t3.chip":"கேளுங்கள்: கைபேசிச் சில்லில் நூறு கோடிக்கணக்கான டிரான்சிஸ்டர்கள் உள்ளன. ஒவ்வொன்றும் இயக்கம் அல்லது நிறுத்தம் என்று இருந்தாலே ஏன் போதும்?",
  "t3.solar":"கேளுங்கள்: சுமார் 1100 nm ஐ விட நீண்ட அகச்சிவப்பு ஒளியில் சிலிக்கான் கலம் ஏன் மின்னோட்டம் தருவதில்லை?",
  "t3.amp":"கேளுங்கள்: டிரான்சிஸ்டர் மின்னோட்டத்தைக் கட்டுப்படுத்த மட்டுமே செய்தால், பெரிய சமிக்ஞையின் கூடுதல் ஆற்றல் எங்கிருந்து வருகிறது?",
  "t3.zener":"கேளுங்கள்: உள்ளீட்டு மின்னழுத்தம் முறிவு மின்னழுத்தத்தை விட உயர்ந்தால் சீனர் டையோடு என்ன செய்கிறது?",
  "t4.chip":"சில்லிலுள்ள ஒவ்வொரு சிறு டிரான்சிஸ்டரும் இதைப் போலவே மாறுகிறது; இங்கு I_C = {IC} mA உடன் சாவி முழுமையாக நிறுத்தம் அல்லது முழுமையாக இயக்கம்.",
  "t4.solar":"λ < {lam} nm உள்ள ஃபோட்டான் எலக்ட்ரானை இடைவெளியைக் கடக்கச் செய்கிறது; p-n சந்தி எலக்ட்ரானையும் துளையையும் பிரித்து மின்னோட்டம் தருகிறது.",
  "t4.amp":"ஒலிவாங்கியின் சிறிய அடிவாய் மின்னோட்டம் ஏற்பானில் {b} மடங்கு பெரிதாகிறது, எனவே ஒலிபெருக்கிக்கு மிகப் பெரிய சமிக்ஞை கிடைக்கிறது.",
  "t4.zener":"எதிர்ச்சார்பில் உள்ள சீனர் சுமார் 5.1 V ஐ நிலையாக வைக்கிறது; டிரான்சிஸ்டர் சீனர் மீது சுமை ஏற்றாமல் {IC} mA சுமை மின்னோட்டத்தைத் தருகிறது.",
  "q1":"பலகையில்: ஒரு n-p-n டிரான்சிஸ்டரின் β = {b}, அடிவாய் மின்னோட்டம் {IB} µA, 9 V மூலம், 1 kΩ சுமை. I_C, I_E ஐக் காண்க.",
  "q2":"ஒரு டிரான்சிஸ்டரின் அடிவாய் மின்னோட்டம் {IB} µA, ஏற்பான் மின்னோட்டம் {IC} mA. அதன் மின்னோட்டப் பெருக்கம் β ஐக் காண்க.",
  "q3":"ஒரு குறைகடத்தியின் விலக்கப்பட்ட இடைவெளி {Eg} eV. எலக்ட்ரானை விடுவிக்கும் ஒளியின் மிக நீண்ட அலைநீளம் எவ்வளவு?",
  "q4":"β = {b} உள்ள டிரான்சிஸ்டரில் ஏற்பான் மின்னோட்டம் {IC} mA. அடிவாய், உமிழ்ப்பான் மின்னோட்டங்களைக் காண்க.",
  "c.cb":"கடத்துப் பட்டை","c.vb":"இணைதிறன் பட்டை","c.don":"கொடையாளி மட்டம்","c.acc":"ஏற்பி மட்டம்","c.max":"சுமை அனுமதிக்கும் அதிகபட்சம்:"
 },
 kn:{
   "sw.uA":"{IB} µA (ಮೈಕ್ರೋಆಂಪಿಯರ್: ಆಂಪಿಯರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ)","sw.ex_chip":"ಫೋನ್ ಚಿಪ್‌ನಲ್ಲಿ ನೂರಾರು ಕೋಟಿ ಸಣ್ಣ ಸಿಲಿಕಾನ್ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ಗಳಿವೆ. ಒಂದಕ್ಕೆ ಅದರ ನಿಯಂತ್ರಣ ಪಿನ್ ಆದ ಆಧಾರದಲ್ಲಿ {uA} ಸಿಗುತ್ತದೆ.","sw.ex_solar":"ಮೇಲ್ಛಾವಣಿ ಸೌರ ಕೋಶ ಸಿಲಿಕಾನ್‌ನದು, ಪಕ್ಕದ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನಂತೆಯೇ; ಆ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ಗೆ ಆಧಾರದಲ್ಲಿ (ನಿಯಂತ್ರಣ ಪಿನ್) {uA} ಸಿಗುತ್ತದೆ.","sw.ex_amp":"ಶಾಲೆಯ ವರ್ಧಕ ಮೈಕ್ರೊಫೋನ್‌ನ ಸಣ್ಣ ಸಂಕೇತವನ್ನು ({uA}) ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನ ಆಧಾರಕ್ಕೆ (ನಿಯಂತ್ರಣ ಪಿನ್) ಕಳುಹಿಸುತ್ತದೆ.","sw.ex_zener":"ಚಾರ್ಜರ್ ಒಂದು ಜೀನರ್ ಡಯೋಡ್ ಮತ್ತು ಒಂದು ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಬಳಸಿ ತನ್ನ ಔಟ್‌ಪುಟ್ ಅನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ; ಆ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ಗೆ ಆಧಾರದಲ್ಲಿ (ನಿಯಂತ್ರಣ ಪಿನ್) {uA} ಸಿಗುತ್ತದೆ.","sw.gap":"ಪ್ರವಾಹ ಸಾಗಿಸಲು ಎಲೆಕ್ಟ್ರಾನ್ ಒಂದು ಶಕ್ತಿ <b>ಮೆಟ್ಟಿಲು</b> ಜಿಗಿಯಬೇಕು, ಅದೇ ನಿಷಿದ್ಧ ಅಂತರ: {Eg} eV (ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್, ಬಹಳ ಸಣ್ಣ ಶಕ್ತಿ ಘಟಕ).","sw.ins":"3 eV ಗಿಂತ ಹೆಚ್ಚು ಎಂದರೆ ಬಹಳ ದೊಡ್ಡದು: ಒಂದು <b>ಅವಾಹಕ</b>.","sw.semi":"ಅದು ಚಿಕ್ಕದು: ಒಂದು <b>ಅರೆವಾಹಕ</b>.","sw.dop_n":"ರಂಜಕದ ಪರಮಾಣುಗಳು (n-ಮಾದರಿ) ಮುಕ್ತ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತವೆ.","sw.dop_p":"ಬೋರಾನ್ ಪರಮಾಣುಗಳು (p-ಮಾದರಿ) + ಆವೇಶಗಳಂತೆ ವರ್ತಿಸುವ \"ರಂಧ್ರಗಳನ್ನು\" ಸೇರಿಸುತ್ತವೆ.","sw.light":"1,240 ÷ {Eg} {eq} {lam} nm ಗಿಂತ ಕಡಿಮೆ ತರಂಗಾಂತರದ ಬೆಳಕು ಮಾತ್ರ ಅವನ್ನು ಬಿಡುಗಡೆ ಮಾಡಬಲ್ಲದು (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ).","sw.tap":"<b>ಟ್ರಾನ್ಸಿಸ್ಟರ್</b> ಒಂದು ನಲ್ಲಿಯಂತೆ: ಸಣ್ಣ ಆಧಾರ ಪ್ರವಾಹ {b} ಪಟ್ಟು ದೊಡ್ಡ ಸಂಗ್ರಾಹಕ ಪ್ರವಾಹವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ: {b} × {IB} µA {eq} <b>{bIB} mA</b> (ಆಂಪಿಯರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.sat":"ಆದರೆ 9 V ಪೂರೈಕೆ ಮತ್ತು 1 kΩ ಭಾರ ಕೇವಲ {max} mA ಮಾತ್ರ ಅನುಮತಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಪೂರ್ತಿ <b>ಆನ್ ಆದ ಸ್ವಿಚ್</b>.","sw.amp":"ಅದು {max} mA ಮಿತಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು <b>ವರ್ಧಿಸುತ್ತದೆ</b>: ಒಳಗೆ 10 µA ಹೆಚ್ಚು ಕೊಟ್ಟರೆ ಹೊರಗೆ {dIC} mA ಹೆಚ್ಚು ಸಿಗುತ್ತದೆ.","sw.trySat":"ಪ್ರಯತ್ನಿಸಿ: ಲೇಬಲ್ \"ಸ್ವಿಚ್ ಆನ್\" ನಿಂದ \"ವರ್ಧಿಸುತ್ತಿದೆ\" ಎಂದು ಬದಲಾಗುವವರೆಗೆ ಆಧಾರ ಪ್ರವಾಹವನ್ನು ಕಡಿಮೆ ಮಾಡಿ.","sw.tryAmp":"ಪ್ರಯತ್ನಿಸಿ: ಆಧಾರ ಪ್ರವಾಹವನ್ನು ಹೆಚ್ಚಿಸಿ, I_C {b} ಪಟ್ಟು ವೇಗವಾಗಿ ಬೆಳೆದು {max} mA ತಲುಪುವವರೆಗೆ ನೋಡಿ.",
  "name":"ಅರೆವಾಹಕಗಳು: ಶಕ್ತಿ ಪಟ್ಟಿಗಳು, n/p-ಮಾದರಿ ಮತ್ತು ಟ್ರಾನ್ಸಿಸ್ಟರ್",
  "fsub":"E_g = ನಿಷಿದ್ಧ ಶಕ್ತಿ ಅಂತರ (eV) · λ = ಎಲೆಕ್ಟ್ರಾನ್ ಬಿಡಿಸುವ ಅತಿ ಉದ್ದದ ತರಂಗಾಂತರ (nm) · β = ಪ್ರವಾಹ ಲಾಭ · I_B, I_C, I_E = ಆಧಾರ, ಸಂಗ್ರಾಹಕ, ಉತ್ಸರ್ಜಕ ಪ್ರವಾಹಗಳು; ಇಲ್ಲಿ 9 V ಮೂಲ, 1 kΩ ಭಾರ",
  "idea":"ಘನದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಶಕ್ತಿಗಳು ಪಟ್ಟಿಗಳಾಗಿ ರೂಪುಗೊಳ್ಳುತ್ತವೆ. ಅರೆವಾಹಕದಲ್ಲಿ ಸಣ್ಣ ಅಂತರ E_g ತುಂಬಿದ ವೇಲೆನ್ಸಿ ಪಟ್ಟಿಯನ್ನು ಖಾಲಿ ವಹನ ಪಟ್ಟಿಯಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ; ಸುಮಾರು 3 eV ಗಿಂತ ಹೆಚ್ಚಾದರೆ ವಸ್ತು ಅವಾಹಕ. ದಾನಿ ಪರಮಾಣುಗಳನ್ನು ಸೇರಿಸಿದರೆ (n-ಮಾದರಿ) ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಸ್ವೀಕಾರಿ ಪರಮಾಣುಗಳನ್ನು ಸೇರಿಸಿದರೆ (p-ಮಾದರಿ) ರಂಧ್ರಗಳು ಸಿಗುತ್ತವೆ. n-p-n ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನಲ್ಲಿ ಸಣ್ಣ ಆಧಾರ ಪ್ರವಾಹ β ಪಟ್ಟು ದೊಡ್ಡ ಸಂಗ್ರಾಹಕ ಪ್ರವಾಹವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ: ಇದು ಸಂಕೇತವನ್ನು ವರ್ಧಿಸಬಹುದು ಅಥವಾ ಆನ್/ಆಫ್ ಸ್ವಿಚ್ ಆಗಬಹುದು.",
  "p.Eg":"ನಿಷಿದ್ಧ ಅಂತರ E_g","p.dop":"ಡೋಪಿಂಗ್ (i, n ಅಥವಾ p)","p.beta":"ಪ್ರವಾಹ ಲಾಭ β","p.IB":"ಆಧಾರ ಪ್ರವಾಹ I_B",
  "ex.chip":"📱 ಫೋನ್ ಚಿಪ್ (ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಸ್ವಿಚ್)","ex.solar":"☀️ ಮೇಲ್ಛಾವಣಿ ಸೌರ ಕೋಶ","ex.amp":"🎤 ಶಾಲೆಯ ಧ್ವನಿ ವರ್ಧಕ","ex.zener":"🔌 ಚಾರ್ಜರ್‌ನ ಜೀನರ್ ನಿಯಂತ್ರಕ",
  "v.cls":"ವಸ್ತು","v.semi":"ಅರೆವಾಹಕ","v.ins":"ಅವಾಹಕ","v.lam":"ಹೀರುವ ಅತಿ ಉದ್ದದ ತರಂಗಾಂತರ","v.ratio":"ಶುದ್ಧ ಸಿಲಿಕಾನ್‌ಗೆ ಹೋಲಿಸಿದರೆ ಮುಕ್ತ ವಾಹಕಗಳು","v.dop":"ಡೋಪಿಂಗ್",
  "d.i":"ನೈಜ (ಶುದ್ಧ)","d.n":"n-ಮಾದರಿ (ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು)","d.p":"p-ಮಾದರಿ (ಹೆಚ್ಚುವರಿ ರಂಧ್ರಗಳು)",
  "v.IC":"ಸಂಗ್ರಾಹಕ ಪ್ರವಾಹ I_C","v.IE":"ಉತ್ಸರ್ಜಕ ಪ್ರವಾಹ I_E","v.VCE":"ವೋಲ್ಟೇಜ್ V_CE","v.state":"ಟ್ರಾನ್ಸಿಸ್ಟರ್","v.on":"ಸಂತೃಪ್ತ: ಸ್ವಿಚ್ ಆನ್","v.act":"ಸಕ್ರಿಯ: ವರ್ಧಿಸುತ್ತಿದೆ",
  "t1.i":"ನಿಷಿದ್ಧ ಅಂತರ {Eg} eV: ಒಂದು {cls}. ಶುದ್ಧ (ನೈಜ) ವಸ್ತುವಿನಲ್ಲಿ ಮುಕ್ತ ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ರಂಧ್ರಗಳು ಸಮ; {lam} nm ಗಿಂತ ಚಿಕ್ಕ ಬೆಳಕು ಎಲೆಕ್ಟ್ರಾನನ್ನು ಅಂತರ ದಾಟಿಸಬಲ್ಲದು.",
  "t1.n":"ನಿಷಿದ್ಧ ಅಂತರ {Eg} eV: ಒಂದು {cls}. n-ಮಾದರಿ: ದಾನಿ ಪರಮಾಣುಗಳು (P, As) ವಹನ ಪಟ್ಟಿಯ ಸ್ವಲ್ಪ ಕೆಳಗೆ ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬಹುಸಂಖ್ಯಾತ ವಾಹಕಗಳು. {lam} nm ಗಿಂತ ಚಿಕ್ಕ ಬೆಳಕು ಹೀರಲ್ಪಡುತ್ತದೆ.",
  "t1.p":"ನಿಷಿದ್ಧ ಅಂತರ {Eg} eV: ಒಂದು {cls}. p-ಮಾದರಿ: ಸ್ವೀಕಾರಿ ಪರಮಾಣುಗಳು (B, Al) ವೇಲೆನ್ಸಿ ಪಟ್ಟಿಯಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದು ರಂಧ್ರ ಬಿಡುತ್ತವೆ, ಆದ್ದರಿಂದ ರಂಧ್ರಗಳು ಬಹುಸಂಖ್ಯಾತ ವಾಹಕಗಳು. {lam} nm ಗಿಂತ ಚಿಕ್ಕ ಬೆಳಕು ಹೀರಲ್ಪಡುತ್ತದೆ.",
  "t2act":"I_B = {IB} µA, β = {b} ಆದಾಗ: I_C = β I_B = {IC} mA, I_E = I_B + I_C = {IE} mA. ಆಧಾರ ಪ್ರವಾಹದಲ್ಲಿ 10 µA ಬದಲಾವಣೆ I_C ಅನ್ನು {dIC} mA ಬದಲಿಸುತ್ತದೆ: ಅದೇ ವರ್ಧನೆ.",
  "t2sat":"β I_B = {bIB} mA ಭಾರ ಅನುಮತಿಸುವುದಕ್ಕಿಂತ ({sat} mA) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಸಂತೃಪ್ತ: ಪೂರ್ತಿ ಆನ್ ಆದ ಸ್ವಿಚ್, LED ಪೂರ್ಣ ಪ್ರಕಾಶದಲ್ಲಿ ಉರಿಯುತ್ತದೆ.",
  "t3.chip":"ಕೇಳಿ: ಫೋನ್ ಚಿಪ್‌ನಲ್ಲಿ ನೂರಾರು ಕೋಟಿ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ಗಳಿವೆ. ಪ್ರತಿಯೊಂದೂ ಕೇವಲ ಆನ್ ಅಥವಾ ಆಫ್ ಆಗಿದ್ದರೆ ಸಾಕು ಏಕೆ?",
  "t3.solar":"ಕೇಳಿ: ಸುಮಾರು 1100 nm ಗಿಂತ ಉದ್ದದ ಅವಕೆಂಪು ಬೆಳಕಿನಲ್ಲಿ ಸಿಲಿಕಾನ್ ಕೋಶ ಏಕೆ ಪ್ರವಾಹ ಕೊಡುವುದಿಲ್ಲ?",
  "t3.amp":"ಕೇಳಿ: ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಪ್ರವಾಹವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ ಮಾತ್ರ ಎಂದಾದರೆ, ದೊಡ್ಡ ಸಂಕೇತದ ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ?",
  "t3.zener":"ಕೇಳಿ: ಒಳಹರಿವಿನ ವೋಲ್ಟೇಜ್ ಭಂಜನ ವೋಲ್ಟೇಜ್‌ಗಿಂತ ಹೆಚ್ಚಾದಾಗ ಜೀನರ್ ಡಯೋಡ್ ಏನು ಮಾಡುತ್ತದೆ?",
  "t4.chip":"ಚಿಪ್‌ನ ಪ್ರತಿ ಸಣ್ಣ ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಹೀಗೆಯೇ ಸ್ವಿಚ್ ಆಗುತ್ತದೆ; ಇಲ್ಲಿ I_C = {IC} mA ನೊಂದಿಗೆ ಸ್ವಿಚ್ ಪೂರ್ತಿ ಆಫ್ ಅಥವಾ ಪೂರ್ತಿ ಆನ್.",
  "t4.solar":"λ < {lam} nm ಇರುವ ಫೋಟಾನ್ ಎಲೆಕ್ಟ್ರಾನನ್ನು ಅಂತರ ದಾಟಿಸುತ್ತದೆ; p-n ಸಂಧಿ ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ರಂಧ್ರವನ್ನು ಬೇರ್ಪಡಿಸಿ ಪ್ರವಾಹ ಕೊಡುತ್ತದೆ.",
  "t4.amp":"ಮೈಕ್ರೋಫೋನ್‌ನ ಸಣ್ಣ ಆಧಾರ ಪ್ರವಾಹ ಸಂಗ್ರಾಹಕದಲ್ಲಿ {b} ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ಪೀಕರ್‌ಗೆ ಬಹಳ ದೊಡ್ಡ ಸಂಕೇತ ಸಿಗುತ್ತದೆ.",
  "t4.zener":"ಹಿಮ್ಮುಖ ಒಲವಿನಲ್ಲಿರುವ ಜೀನರ್ ಸುಮಾರು 5.1 V ಅನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ; ಟ್ರಾನ್ಸಿಸ್ಟರ್ ಜೀನರ್ ಮೇಲೆ ಭಾರ ಹಾಕದೆ {IC} mA ಭಾರ ಪ್ರವಾಹ ಕೊಡುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಒಂದು n-p-n ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನ β = {b}, ಆಧಾರ ಪ್ರವಾಹ {IB} µA, 9 V ಮೂಲ, 1 kΩ ಭಾರ. I_C ಮತ್ತು I_E ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನ ಆಧಾರ ಪ್ರವಾಹ {IB} µA, ಸಂಗ್ರಾಹಕ ಪ್ರವಾಹ {IC} mA. ಅದರ ಪ್ರವಾಹ ಲಾಭ β ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಅರೆವಾಹಕದ ನಿಷಿದ್ಧ ಅಂತರ {Eg} eV. ಎಲೆಕ್ಟ್ರಾನ್ ಬಿಡಿಸುವ ಬೆಳಕಿನ ಅತಿ ಉದ್ದದ ತರಂಗಾಂತರ ಎಷ್ಟು?",
  "q4":"β = {b} ಇರುವ ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ನಲ್ಲಿ ಸಂಗ್ರಾಹಕ ಪ್ರವಾಹ {IC} mA. ಆಧಾರ ಮತ್ತು ಉತ್ಸರ್ಜಕ ಪ್ರವಾಹಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.cb":"ವಹನ ಪಟ್ಟಿ","c.vb":"ವೇಲೆನ್ಸಿ ಪಟ್ಟಿ","c.don":"ದಾನಿ ಮಟ್ಟ","c.acc":"ಸ್ವೀಕಾರಿ ಮಟ್ಟ","c.max":"ಭಾರ ಅನುಮತಿಸುವ ಗರಿಷ್ಠ:"
 }
},
kw:{
  en:{law:["transistor","semiconductor","band gap","bandgap","energy band","valence band","conduction band","n-type","p-type","doping","current gain","base current"],
    ex:{chip:["phone chip","chip","microprocessor"],solar:["solar cell","rooftop solar"],amp:["amplifier","pa system","microphone"],zener:["zener","regulator"]},
    param:{Eg:["gap"],beta:["gain"],IB:["base"]},
    trb:["transistor","semiconductor","band gap","bandgap","valence band","conduction band","n-type","p-type","doping","zener"],
    si:["silicon"],ge:["germanium"],gaas:["gallium arsenide"],dia:["diamond"],nt:["n-type","n type","donor","phosphorus","arsenic"],pt:["p-type","p type","acceptor","boron","aluminium"],it:["intrinsic","pure silicon","undoped"]},
  es:{law:["transistor","semiconductor","banda prohibida","banda de valencia","banda de conducción","tipo n","tipo p","dopaje","ganancia de corriente","corriente de base"],
    ex:{chip:["chip de un móvil","chip","microprocesador"],solar:["celda solar","célula solar"],amp:["amplificador","megafonía","micrófono"],zener:["zener","regulador"]},
    param:{Eg:["banda"],beta:["ganancia"],IB:["base"]},
    trb:["transistor","semiconductor","banda prohibida","dopaje","dopado","zener"],
    si:["silicio"],ge:["germanio"],gaas:["arseniuro de galio"],dia:["diamante"],nt:["tipo n","donador"],pt:["tipo p","aceptor"],it:["intrínseco","puro"]},
  hi:{law:["ट्रांजिस्टर","अर्धचालक","ऊर्जा बैंड","वर्जित","संयोजकता बैंड","चालन बैंड","अपमिश्रण","धारा लब्धि","आधार धारा"],
    ex:{chip:["मोबाइल चिप","चिप"],solar:["सौर सेल"],amp:["प्रवर्धक","एम्पलीफायर","माइक्रोफ़ोन"],zener:["ज़ेनर","जेनर","नियंत्रक"]},
    param:{Eg:["अंतराल"]},   // no Hindi words for β and I_B: the shared half word "आधा" sits inside "आधार" (base)
    trb:["ट्रांजिस्टर","अर्धचालक","वर्जित","संयोजकता बैंड","चालन बैंड","अपमिश्रण","ज़ेनर","जेनर"],
    si:["सिलिकॉन"],ge:["जर्मेनियम"],gaas:["गैलियम आर्सेनाइड"],dia:["हीरा","हीरे"],nt:["n-प्रकार","दाता"],pt:["p-प्रकार","ग्राही"],it:["नैज","शुद्ध"]},
  te:{law:["ట్రాన్సిస్టర","అర్ధవాహక","శక్తి పట్ట","నిషిద్ధ","వేలన్సీ పట్ట","వాహక పట్ట","మాదీకరణ","ప్రవాహ లాభ","ఆధార ప్రవాహ"],
    ex:{chip:["ఫోన్ చిప","చిప"],solar:["సౌర ఘట"],amp:["వర్ధక","యాంప్లిఫైయర","మైక్రోఫోన"],zener:["జీనర","నియంత్రక"]},
    param:{Eg:["అంతరం"],beta:["లాభం"],IB:["ఆధార"]},
    trb:["ట్రాన్సిస్టర","అర్ధవాహక","నిషిద్ధ","వేలన్సీ పట్ట","వాహక పట్ట","మాదీకరణ","జీనర"],
    si:["సిలికాన"],ge:["జెర్మేనియం"],gaas:["గాలియం ఆర్సెనైడ"],dia:["వజ్రం"],nt:["n-రకం","దాత"],pt:["p-రకం","గ్రాహక"],it:["నైజ","శుద్ధ"]},
  ta:{law:["டிரான்சிஸ்டர","குறைகடத்தி","ஆற்றல் பட்டை","விலக்கப்பட்ட","இணைதிறன் பட்டை","கடத்துப் பட்டை","மாசூட்டல","மின்னோட்டப் பெருக்கம","அடிவாய் மின்னோட்ட"],
    ex:{chip:["கைபேசிச் சில்லு","சில்லு"],solar:["சூரிய மின்கல"],amp:["பெருக்கி","ஒலிவாங்கி"],zener:["சீனர","சீராக்கி"]},
    param:{Eg:["இடைவெளி"],beta:["பெருக்கம்"],IB:["அடிவாய்"]},
    trb:["டிரான்சிஸ்டர","குறைகடத்தி","விலக்கப்பட்ட","இணைதிறன் பட்டை","கடத்துப் பட்டை","மாசூட்டல","சீனர"],
    si:["சிலிக்கான"],ge:["ஜெர்மானியம"],gaas:["காலியம் ஆர்சனைடு"],dia:["வைரம"],nt:["n-வகை","கொடையாளி"],pt:["p-வகை","ஏற்பி"],it:["உள்ளார்ந்த","தூய"]},
  kn:{law:["ಟ್ರಾನ್ಸಿಸ್ಟರ","ಅರೆವಾಹಕ","ಶಕ್ತಿ ಪಟ್ಟಿ","ನಿಷಿದ್ಧ","ವೇಲೆನ್ಸಿ ಪಟ್ಟಿ","ವಹನ ಪಟ್ಟಿ","ಡೋಪಿಂಗ","ಪ್ರವಾಹ ಲಾಭ","ಆಧಾರ ಪ್ರವಾಹ"],
    ex:{chip:["ಫೋನ್ ಚಿಪ","ಚಿಪ"],solar:["ಸೌರ ಕೋಶ"],amp:["ವರ್ಧಕ","ಮೈಕ್ರೋಫೋನ"],zener:["ಜೀನರ","ನಿಯಂತ್ರಕ"]},
    param:{Eg:["ಅಂತರ"],beta:["ಲಾಭ"],IB:["ಆಧಾರ"]},
    trb:["ಟ್ರಾನ್ಸಿಸ್ಟರ","ಅರೆವಾಹಕ","ನಿಷಿದ್ಧ","ವೇಲೆನ್ಸಿ ಪಟ್ಟಿ","ವಹನ ಪಟ್ಟಿ","ಡೋಪಿಂಗ","ಜೀನರ"],
    si:["ಸಿಲಿಕಾನ"],ge:["ಜರ್ಮೇನಿಯಂ"],gaas:["ಗ್ಯಾಲಿಯಂ ಆರ್ಸೆನೈಡ"],dia:["ವಜ್ರ"],nt:["n-ಮಾದರಿ","ದಾನಿ"],pt:["p-ಮಾದರಿ","ಸ್ವೀಕಾರಿ"],it:["ನೈಜ","ಶುದ್ಧ"]}
}
});
})(window.TB);
