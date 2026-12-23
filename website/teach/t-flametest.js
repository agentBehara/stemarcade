// Flame Tests & Emission Colours — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='flametest', tx=TB.tr(ID);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>d==='-'?'⁻':SUP[+d]).join('');
const sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); const e=Math.floor(Math.log10(x)); return fmt(x/Math.pow(10,e),2)+' × 10'+sup(e); };
const HC=6.626e-34*2.998e8;
// metal ions: key, main emission wavelength (nm), flame colour on the canvas
const MET=['Li⁺','Na⁺','K⁺','Ca²⁺','Sr²⁺','Ba²⁺','Cu²⁺'];
const D={'Li⁺':{k:'li',L:671,col:'#e8203a'},'Na⁺':{k:'na',L:589,col:'#ffb000'},'K⁺':{k:'k',L:766,col:'#c39be8',L2:404},'Ca²⁺':{k:'ca',L:622,col:'#ff6a1f'},
  'Sr²⁺':{k:'sr',L:650,col:'#ff1a1a'},'Ba²⁺':{k:'ba',L:554,col:'#9be86a'},'Cu²⁺':{k:'cu',L:515,col:'#24d6b0'}};
const band=L=>L<450?'v':L<495?'b':L<570?'g':L<590?'y':L<620?'o':'r';
// visible spectrum colour for a wavelength (nm)
function wl(L){ let r=0,g=0,b=0; if(L<440){ r=(440-L)/60; b=1; } else if(L<490){ g=(L-440)/50; b=1; } else if(L<510){ g=1; b=(510-L)/20; } else if(L<580){ r=(L-510)/70; g=1; } else if(L<645){ r=1; g=(645-L)/65; } else r=1;
  const f=L<420?0.3+0.7*(L-380)/40:L>700?0.3+0.7*(780-L)/80:1; return 'rgb('+[r,g,b].map(v=>Math.round(255*clamp(v*f,0,1))).join(',')+')'; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p){ const m=D[p.met]?p.met:'Na⁺', d=D[m], P=isFinite(+p.P)&&+p.P>0?+p.P:1, E=HC/(d.L*1e-9);
  return {m,d,L:d.L,P,E,eV:1239.84/d.L,N:P/E,el:tx('el.'+d.k),col:tx('col.'+d.k)}; }
function flame(c,x,y,s,col,t){ for(let k=0;k<3;k++){ const f=1+0.12*Math.sin(t*9+k*2), h=(90-k*24)*s*f, w=(34-k*9)*s;
  c.fillStyle=k===2?'rgba(255,255,255,0.85)':col; c.globalAlpha=k===0?0.55:k===1?0.9:0.8; c.beginPath(); c.moveTo(x-w,y); c.quadraticCurveTo(x-w*0.9,y-h*0.6,x,y-h); c.quadraticCurveTo(x+w*0.9,y-h*0.6,x+w,y); c.closePath(); c.fill(); } c.globalAlpha=1; }
TB.topic({
id:ID, subj:'chem', ord:46, short:'E = hc ÷ λ',
hint:[],
route:[{re:'flame test|flame colou?r|colou?red flames?|emission colou?r|emission lines?|emission spectr|firework|fire-work|ensayo a la llama|prueba de (la )?llama|color(es)? de (la )?llama|llamas? de colores|fuegos artificiales|espectro de emisi', kw:'rb', s:12}],
formula:'E = hc ÷ λ · N = P ÷ E',
params:{ met:{l:'p.met',choice:MET}, P:{l:'p.P',u:'W',min:0.01,max:100,step:0.01} },
examples:[
  {id:'fireworks',set:{met:'Sr²⁺',P:50}},
  {id:'street',set:{met:'Na⁺',P:30}},
  {id:'stove',set:{met:'Na⁺',P:0.2}},
  {id:'lab',set:{met:'Cu²⁺',P:0.05}}
],
calc(p){ const I=info(p); return {E:I.E,N:I.N}; },
vals(p,r,ex){ const I=info(p);
  return [[tx('v.el'),I.el+' ('+I.m+')'],[tx('v.col'),I.col],[tx('v.L'),fmt(I.L)+' nm'],[tx('v.E'),sci(I.E)+' J'],[tx('v.eV'),fmt(I.eV)+' eV'],[tx('v.P'),fmt(I.P)+' W'],[tx('v.N'),sci(I.N)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p), P=fmt(I.P), out=[], S=(k,v)=>tx('sw.'+k,v), id=['fireworks','street','stove','lab'].includes(ex.id)?ex.id:'lab';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); metal and colour names come from the topic's el.* / col.* keys.
  out.push(S('ex_'+id)+' '+S('board',{el:I.el,m:I.m,pw:P}));
  out.push(S('idea'));
  out.push(I.d.L2?S('kLine',{l:fmt(I.L),col:I.col}):S('line',{el:I.el[0].toUpperCase()+I.el.slice(1),l:fmt(I.L),col:I.col}));
  out.push(S('photon',{ev:fmt(I.eV),pw:P,n:sci(I.N),d:Math.floor(Math.log10(I.N))+1}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p);
  return [tx('t1',{el:I.el,c:I.col,L:fmt(I.L)}),tx('t2',{E:sci(I.E),eV:fmt(I.eV),P:fmt(I.P),N:sci(I.N)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p), d=I.d, fin=t>=999;
  label(c,tx('c.title',{el:I.el,c:I.col}),480,24,THEME.gold,19);
  // the setting with its flame
  c.fillStyle=THEME.panel; rr(c,16,48,330,330,16); c.fill(); const cx=181;
  if(ex.id==='fireworks'){ const u=fin?0.8:((t*0.35)%1), R=40+110*u; c.globalAlpha=fin?1:1-u*0.7; c.fillStyle=d.col;
    for(let k=0;k<16;k++){ const a=k*Math.PI/8; c.beginPath(); c.arc(cx+R*Math.cos(a),190+R*Math.sin(a)*0.9,5,0,7); c.fill(); c.fillRect(cx+R*0.7*Math.cos(a)-1,190+R*0.63*Math.sin(a)-1,3,3); }
    c.globalAlpha=1; c.fillStyle='#37474f'; c.fillRect(16,340,330,38); for(let k=0;k<6;k++){ c.fillStyle='#263238'; c.fillRect(30+k*52,312-((k*23)%30),36,40+((k*23)%30)); } }
  else if(ex.id==='street'){ c.fillStyle='#546e7a'; c.fillRect(cx-6,140,12,236); c.fillRect(cx-6,140,90,10); c.fillStyle='#37474f'; rr(c,cx+56,142,60,18,6); c.fill();
    const g=c.createRadialGradient(cx+86,164,4,cx+86,164,150); g.addColorStop(0,d.col); g.addColorStop(1,'rgba(0,0,0,0)'); c.globalAlpha=0.55+0.1*Math.sin(t*2); c.fillStyle=g;
    c.beginPath(); c.moveTo(cx+60,160); c.lineTo(cx+112,160); c.lineTo(cx+160,376); c.lineTo(cx-10,376); c.closePath(); c.fill(); c.globalAlpha=1; c.fillStyle=d.col; rr(c,cx+62,158,48,8,4); c.fill(); }
  else if(ex.id==='stove'){ c.fillStyle='#455a64'; rr(c,cx-120,300,240,30,8); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.ellipse(cx,300,60,10,0,0,7); c.fill();
    for(let k=-3;k<=3;k++){ flame(c,cx+k*16,298,0.35,'#4f8bff',t+k); } flame(c,cx+((t*20)%60)-30,296,0.55,d.col,t*1.3);
    c.fillStyle='#eceff1'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(cx-20+k*10,250+((t*40+k*17)%40),2,0,7); c.fill(); } }
  else { c.fillStyle='#78909c'; c.fillRect(cx-14,250,28,110); c.fillStyle='#546e7a'; rr(c,cx-50,356,100,16,6); c.fill(); flame(c,cx,250,1,'#4f8bff',t); flame(c,cx,236,0.8,d.col,t*1.2);
    c.strokeStyle='#bdbdbd'; c.lineWidth=3; c.beginPath(); c.moveTo(cx+120,120); c.lineTo(cx+12,196); c.stroke(); c.beginPath(); c.arc(cx+6,200,7,0,7); c.stroke(); }
  label(c,tx('ex.'+(['fireworks','street','stove','lab'].includes(ex.id)?ex.id:'lab')).replace(/^\S+\s/,''),cx,68,THEME.ink,13);
  // the atom: an electron jumps up with heat, falls back and sends out a photon
  const ax=520, ay=200; c.fillStyle=THEME.panel; rr(c,360,48,584,330,16); c.fill();
  c.fillStyle='#e57373'; c.beginPath(); c.arc(ax,ay,16,0,7); c.fill();
  [44,80,116].forEach(rad=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(ax,ay,rad,0,7); c.stroke(); });
  const ph=fin?1:(t%4)/4, up=ph<0.35, rad=up?44+72*(ph/0.35):ph<0.5?116:116-72*clamp((ph-0.5)/0.15,0,1), ang=-0.6+t*0.8;
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(ax+rad*Math.cos(ang),ay+rad*Math.sin(ang),8,0,7); c.fill();
  label(c,tx(up&&!fin?'c.up':'c.down'),ax,ay+150,up&&!fin?THEME.fric:THEME.good,14);
  // the photon wave
  const px0=ax+130, px1=920, prog=fin?1:clamp((ph-0.5)/0.4,0,1);
  if(prog>0){ c.strokeStyle=d.col; c.lineWidth=4; c.beginPath(); const lam=10+30*(d.L-380)/400;
    for(let x=px0;x<=px0+(px1-px0)*prog;x+=2){ const y=ay+14*Math.sin((x-px0)/lam*2*Math.PI-t*6); x===px0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }
  label(c,'λ = '+fmt(I.L)+' nm',800,ay-60,THEME.ink,17);
  label(c,'E = '+sci(I.E)+' J = '+fmt(I.eV)+' eV',800,ay+60,THEME.gold,15);
  // the visible spectrum with the line(s)
  const sx=60, sw=840, sy=416; c.fillStyle=THEME.panel; rr(c,16,394,928,138,14); c.fill();
  for(let L=380;L<780;L+=4){ c.fillStyle=wl(L); c.fillRect(sx+(L-380)/400*sw,sy,sw/100+1,36); }
  [d.L,d.L2].forEach((L,i)=>{ if(!L) return; const x=sx+(L-380)/400*sw, h=fin?1:0.6+0.4*Math.abs(Math.sin(t*2+i)); c.strokeStyle='#fff'; c.lineWidth=4; c.globalAlpha=h; c.beginPath(); c.moveTo(x,sy-8); c.lineTo(x,sy+44); c.stroke(); c.globalAlpha=1;
    label(c,L+' nm',x,sy+60,THEME.ink,14); });
  label(c,'380 nm',sx+30,sy-14,THEME.muted,12); label(c,'780 nm',sx+sw-30,sy-14,THEME.muted,12);
  label(c,tx('c.N',{P:fmt(I.P),N:sci(I.N)}),480,sy+96,THEME.good,15);
},
problems(p,r,ex){
  const I=info(p);
  const cur={from:true,q:tx('q1',{el:I.el,L:fmt(I.L),P:fmt(I.P)}),steps:[`E = hc ÷ λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) ÷ (${fmt(I.L)} × 10⁻⁹) = ${sci(I.E)} J`,`E = 1240 ÷ ${fmt(I.L)} = ${fmt(I.eV)} eV`,
    `N = P ÷ E = ${fmt(I.P)} ÷ ${sci(I.E)} = ${sci(I.N)}`],ans:tx('a1',{E:sci(I.E),eV:fmt(I.eV),N:sci(I.N)})};
  const m2=pick(MET), d2=D[m2];
  const q2={q:tx('q2',{L:d2.L}),steps:[`E = 1240 ÷ ${d2.L} = ${fmt(1239.84/d2.L)} eV`,tx('s2b',{L:d2.L,c:tx('band.'+band(d2.L))})],ans:tx('a2',{el:tx('el.'+d2.k),c:tx('col.'+d2.k),eV:fmt(1239.84/d2.L)})};
  const e3=pick([1.8,2.0,2.1,2.3,2.5,2.9]), L3=1239.84/e3;
  const q3={q:tx('q3',{e:e3}),steps:[`λ = 1240 ÷ ${e3} = ${fmt(L3)} nm`,tx('s3b')],ans:tx('a3',{L:fmt(L3),c:tx('band.'+band(L3))})};
  const m4=pick(['Sr²⁺','Ba²⁺','Cu²⁺','Na⁺']), d4=D[m4], P4=pick([5,10,20,50]), t4=rint(2,6), E4=HC/(d4.L*1e-9), N4=P4*t4/E4;
  const q4={q:tx('q4',{el:tx('el.'+d4.k),L:d4.L,P:P4,t:t4}),steps:[`E = 1.99 × 10⁻²⁵ ÷ (${d4.L} × 10⁻⁹) = ${sci(E4)} J`,`${P4} × ${t4} = ${P4*t4} J`,`N = ${P4*t4} ÷ ${sci(E4)} = ${sci(N4)}`],ans:tx('a4',{N:sci(N4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  let mi=-1, best=0; MET.forEach((m,i)=>{ (KW['m'+D[m].k]||[]).forEach(w=>{ if(q.includes(w)&&w.length>best){ best=w.length; mi=i; } }); });
  if(mi>=0) setP('met',MET[mi],tx('p.met')+': '+tx('el.'+D[MET[mi]].k));
  nums.forEach(n=>{ const a=after(x,n);
    if(/^nm\b/.test(a)||starts(a,KW.nm)){ let bi=-1, bd=12; MET.forEach((m,i)=>{ const dd=Math.abs(D[m].L-n.v); if(dd<bd){ bd=dd; bi=i; } });
      if(bi>=0) setP('met',MET[bi],tx('p.met')+': '+tx('el.'+D[MET[bi]].k)+' ('+fmt(n.v)+' nm)'); n.kind='used'; }
    else if(/^(w\b|watt)/.test(a)||starts(a,KW.watt)){ setP('P',n.v); n.kind='used'; } }); },
tests:[
  ["en","fireworks: red flame colour from strontium, 50 W of light","fireworks",{"met":"Sr²⁺","P":50}],
  ["en","sodium streetlight with a yellow flame colour at 589 nm, 30 W","street",{"met":"Na⁺","P":30}],
  ["en","orange flame on a gas stove when salt spills: flame colour of sodium, 0.2 W","stove",{"met":"Na⁺","P":0.2}],
  ["en","school lab flame test with copper: blue-green flame, 0.05 W","lab",{"met":"Cu²⁺","P":0.05}],
  ["es","fuegos artificiales verdes con bario, 20 W","fireworks",{"met":"Ba²⁺","P":20}],
  ["es","ensayo a la llama en el laboratorio: litio da llama carmesí","lab",{"met":"Li⁺"}],
  ["hi","ज्वाला परीक्षण: प्रयोगशाला में पोटैशियम की बैंगनी ज्वाला","lab",{"met":"K⁺"}],
  ["te","బాణసంచా జ్వాల రంగులు: స్ట్రాన్షియం ఎరుపు, 50 వాట్","fireworks",{"met":"Sr²⁺","P":50}],
  ["ta","சோடியம் தெருவிளக்கின் மஞ்சள் சுடர் நிறம், 589 nm","street",{"met":"Na⁺"}],
  ["kn","ಗ್ಯಾಸ್ ಒಲೆಯಲ್ಲಿ ಕಿತ್ತಳೆ ಜ್ವಾಲೆ: ಉಪ್ಪಿನ ಸೋಡಿಯಂ ಜ್ವಾಲಾ ಬಣ್ಣ","stove",{"met":"Na⁺"}]
],
i18n:{
 en:{
   "sw.ex_fireworks":"Fireworks (set off only by licensed experts) get their colours from metals.","sw.ex_street":"A streetlight lamp glows because a hot metal gives out light.","sw.ex_stove":"Orange flashes in a blue gas flame come from spilled salt, which contains sodium.","sw.ex_lab":"In the school lab a teacher holds a metal salt in a flame on a clean wire loop (goggles on).","sw.board":"On the board, {el} ({m}) gives out {pw} W of light (watts: joules of energy every second).","sw.idea":"Heat gives the metal's <b>electrons</b> extra energy, so they jump up a level. When they fall back, they give out <b>light</b>. That drop is a fixed size for each metal, so each metal has its own flame colour, like a fingerprint.","sw.kLine":"Potassium gives mostly deep red light at {l} nm (nanometres: millionths of a millimetre), at the edge of what eyes can see, plus a weak violet line at 404 nm, so its flame looks <b>{col}</b>.","sw.line":"{el} gives light of {l} nm (nanometres: millionths of a millimetre), so its flame looks <b>{col}</b>.","sw.photon":"Light comes in tiny packets called <b>photons</b>: shorter wavelength means more energy in each. Each one here carries only {ev} eV (electronvolts, a tiny energy unit), so {pw} W takes about <b>{n} photons every second</b> (a number with {d} digits).","sw.try":"Never try flame tests at home. Try it: pick another metal ion and watch the flame colour and the line on the rainbow spectrum move.",
  "name":"Flame Tests & Emission Colours",
  "fsub":"heat lifts a metal ion's electron to a higher level; when it falls back it gives out light of one wavelength, E = hc ÷ λ, so each metal has its own flame colour",
  "idea":"In a hot flame, electrons in metal ions jump to higher energy levels and fall back, sending out photons. The gap between the levels is fixed for each element, so the colour is a fingerprint: sodium yellow-orange, lithium crimson, strontium red, barium pale green, copper blue-green, potassium lilac. Photon energy E = hc ÷ λ; shorter wavelength, more energy.",
  "p.met":"metal ion","p.P":"light power",
  "ex.fireworks":"🎆 Firework colours at a festival","ex.street":"🛣️ Sodium streetlight on a highway","ex.stove":"🍳 Orange flame on a gas stove","ex.lab":"🧪 Flame test in the school lab",
  "el.li":"lithium","el.na":"sodium","el.k":"potassium","el.ca":"calcium","el.sr":"strontium","el.ba":"barium","el.cu":"copper",
  "col.li":"crimson","col.na":"yellow-orange","col.k":"lilac","col.ca":"orange-red","col.sr":"red","col.ba":"pale green","col.cu":"blue-green",
  "band.v":"violet","band.b":"blue","band.g":"green","band.y":"yellow","band.o":"orange","band.r":"red",
  "v.el":"metal","v.col":"flame colour","v.L":"wavelength","v.E":"energy per photon","v.eV":"energy in electronvolts","v.P":"light power","v.N":"photons per second",
  "t1":"{el} gives a {c} flame: its electrons fall back and give out light of {L} nm.",
  "t2":"Each photon carries E = hc ÷ λ = {E} J ({eV} eV); {P} W of light is {N} photons every second.",
  "t3.fireworks":"Ask: why do firework makers use strontium for red and barium for green rather than mixing paints? (Only light given out by the atoms themselves can colour a flame.)",
  "t3.street":"Ask: why do things under a sodium streetlight look yellow or grey, never red or blue? (The lamp gives almost only one wavelength, 589 nm.)",
  "t3.stove":"Ask: the gas flame is blue, so where do the orange flashes come from? (Salt from spilled food: sodium ions in the flame.)",
  "t3.lab":"Ask: why is the wire loop cleaned before each test? (A trace of sodium from fingers would hide the other colours with bright yellow.)",
  "t4.fireworks":"Fireworks are made and set off only by licensed experts; watch them from a safe distance.",
  "t4.street":"Many cities are replacing sodium lamps with white LEDs, which show colours truly and use less power.",
  "t4.stove":"A steady blue flame means complete burning; a yellow, sooty flame means poor air supply: get the burner serviced.",
  "t4.lab":"Flame tests are done only in a school or industry lab with a teacher, goggles and a clean wire loop; never try them at home.",
  "q1":"On the board: a {el} flame gives light of {L} nm with a power of {P} W. Find the energy of one photon and the number of photons each second.",
  "a1":"E = {E} J ({eV} eV); {N} photons per second",
  "q2":"A flame test shows a line at {L} nm. Find the photon energy in eV. Which metal is it likely to be?",
  "s2b":"{L} nm is in the {c} part of the spectrum.",
  "a2":"{eV} eV; {el} ({c} flame)",
  "q3":"An electron drops between two levels {e} eV apart. Find the wavelength of the light. What colour is it?",
  "s3b":"Compare with the spectrum: 380 nm violet … 780 nm red.",
  "a3":"{L} nm, {c}",
  "q4":"A firework star with {el} glows at {L} nm, giving out {P} W of light for {t} s. How many photons does it give out?",
  "a4":"{N} photons",
  "c.title":"{el}: {c} flame","c.up":"heat: electron jumps up","c.down":"falls back: light out","c.N":"{P} W → {N} photons per second"
 },
 es:{
   "sw.ex_fireworks":"Los fuegos artificiales (que solo lanzan expertos con licencia) deben sus colores a los metales.","sw.ex_street":"Una farola brilla porque un metal caliente emite luz.","sw.ex_stove":"Los destellos naranjas en una llama azul de gas vienen de sal derramada, que contiene sodio.","sw.ex_lab":"En el laboratorio del colegio, un profesor pone una sal metálica en una llama con un aro de alambre limpio (con gafas de protección).","sw.board":"En la pizarra, el {el} ({m}) emite {pw} W de luz (vatios: julios de energía cada segundo).","sw.idea":"El calor da energía extra a los <b>electrones</b> del metal, así que saltan a un nivel más alto. Cuando vuelven a bajar, emiten <b>luz</b>. Esa caída tiene un tamaño fijo para cada metal, así que cada metal tiene su propio color de llama, como una huella dactilar.","sw.kLine":"El potasio emite sobre todo luz rojo oscuro de {l} nm (nanómetros: millonésimas de milímetro), en el límite de lo que ven los ojos, más una débil línea violeta de 404 nm, así que su llama es de color <b>{col}</b>.","sw.line":"El {el} emite luz de {l} nm (nanómetros: millonésimas de milímetro), así que su llama es de color <b>{col}</b>.","sw.photon":"La luz viene en paquetes diminutos llamados <b>fotones</b>: a menor longitud de onda, más energía en cada uno. Aquí cada uno lleva solo {ev} eV (electronvoltios, una unidad de energía diminuta), así que {pw} W necesitan unos <b>{n} fotones cada segundo</b> (un número de {d} cifras).","sw.try":"Nunca hagas ensayos a la llama en casa. Pruébalo: elige otro ion metálico y mira cómo cambian el color de la llama y la línea en el espectro del arcoíris.",
  "name":"Ensayos a la llama y colores de emisión",
  "fsub":"el calor sube un electrón del ion metálico a un nivel más alto; al volver emite luz de una sola longitud de onda, E = hc ÷ λ, así que cada metal tiene su color de llama",
  "idea":"En una llama caliente, los electrones de los iones metálicos saltan a niveles más altos y vuelven, emitiendo fotones. La separación entre niveles es fija para cada elemento, así que el color es una huella: sodio amarillo anaranjado, litio carmesí, estroncio rojo, bario verde pálido, cobre verde azulado, potasio lila. Energía del fotón E = hc ÷ λ; a menor longitud de onda, más energía.",
  "p.met":"ion metálico","p.P":"potencia de luz",
  "ex.fireworks":"🎆 Colores de los fuegos artificiales en una fiesta","ex.street":"🛣️ Farola de sodio en una autopista","ex.stove":"🍳 Llama naranja en la cocina de gas","ex.lab":"🧪 Ensayo a la llama en el laboratorio escolar",
  "el.li":"litio","el.na":"sodio","el.k":"potasio","el.ca":"calcio","el.sr":"estroncio","el.ba":"bario","el.cu":"cobre",
  "col.li":"carmesí","col.na":"amarillo anaranjado","col.k":"lila","col.ca":"rojo anaranjado","col.sr":"rojo","col.ba":"verde pálido","col.cu":"verde azulado",
  "band.v":"violeta","band.b":"azul","band.g":"verde","band.y":"amarillo","band.o":"naranja","band.r":"rojo",
  "v.el":"metal","v.col":"color de la llama","v.L":"longitud de onda","v.E":"energía por fotón","v.eV":"energía en electronvoltios","v.P":"potencia de luz","v.N":"fotones por segundo",
  "t1":"El {el} da una llama {c}: sus electrones vuelven a bajar y emiten luz de {L} nm.",
  "t2":"Cada fotón lleva E = hc ÷ λ = {E} J ({eV} eV); {P} W de luz son {N} fotones cada segundo.",
  "t3.fireworks":"Pregunta: ¿por qué los pirotécnicos usan estroncio para el rojo y bario para el verde en vez de pinturas? (Solo la luz que emiten los propios átomos colorea una llama.)",
  "t3.street":"Pregunta: ¿por qué bajo una farola de sodio todo se ve amarillo o gris, nunca rojo ni azul? (La lámpara da casi una sola longitud de onda, 589 nm.)",
  "t3.stove":"Pregunta: la llama del gas es azul, ¿de dónde salen los destellos naranjas? (De la sal de la comida derramada: iones de sodio en la llama.)",
  "t3.lab":"Pregunta: ¿por qué se limpia el asa de alambre antes de cada ensayo? (Un poco de sodio de los dedos taparía los otros colores con un amarillo intenso.)",
  "t4.fireworks":"Los fuegos artificiales los fabrican y lanzan solo expertos con licencia; míralos desde una distancia segura.",
  "t4.street":"Muchas ciudades cambian las lámparas de sodio por LED blancos, que muestran bien los colores y gastan menos.",
  "t4.stove":"Una llama azul y estable indica combustión completa; una llama amarilla con hollín indica poco aire: hay que revisar el quemador.",
  "t4.lab":"Los ensayos a la llama se hacen solo en un laboratorio escolar o industrial, con el profesor, gafas y un asa limpia; nunca en casa.",
  "q1":"En la pizarra: una llama de {el} emite luz de {L} nm con una potencia de {P} W. Halla la energía de un fotón y el número de fotones por segundo.",
  "a1":"E = {E} J ({eV} eV); {N} fotones por segundo",
  "q2":"Un ensayo a la llama muestra una línea en {L} nm. Halla la energía del fotón en eV. ¿Qué metal es probablemente?",
  "s2b":"{L} nm está en la zona {c} del espectro.",
  "a2":"{eV} eV; {el} (llama {c})",
  "q3":"Un electrón baja entre dos niveles separados {e} eV. Halla la longitud de onda de la luz. ¿De qué color es?",
  "s3b":"Compara con el espectro: 380 nm violeta … 780 nm rojo.",
  "a3":"{L} nm, {c}",
  "q4":"Una estrella de fuegos artificiales con {el} brilla a {L} nm y emite {P} W de luz durante {t} s. ¿Cuántos fotones emite?",
  "a4":"{N} fotones",
  "c.title":"{el}: llama {c}","c.up":"calor: el electrón sube","c.down":"vuelve: sale luz","c.N":"{P} W → {N} fotones por segundo"
 },
 hi:{
   "sw.ex_fireworks":"आतिशबाज़ी (जिसे केवल लाइसेंस वाले विशेषज्ञ चलाते हैं) के रंग धातुओं से आते हैं।","sw.ex_street":"सड़क का बल्ब इसलिए चमकता है क्योंकि एक गर्म धातु प्रकाश देती है।","sw.ex_stove":"नीली गैस की लौ में नारंगी चमक गिरे हुए नमक से आती है, जिसमें सोडियम होता है।","sw.ex_lab":"स्कूल की प्रयोगशाला में एक शिक्षक साफ़ तार के छल्ले पर धातु का लवण लौ में रखते हैं (सुरक्षा चश्मा पहनकर)।","sw.board":"बोर्ड पर {el} ({m}) {pw} W प्रकाश देता है (वाट: हर सेकंड इतने जूल ऊर्जा)।","sw.idea":"ऊष्मा धातु के <b>इलेक्ट्रॉनों</b> को अतिरिक्त ऊर्जा देती है, जिससे वे ऊपर के स्तर पर कूद जाते हैं। जब वे वापस गिरते हैं, तो <b>प्रकाश</b> देते हैं। हर धातु के लिए यह गिरावट तय आकार की होती है, इसलिए हर धातु की ज्वाला का अपना रंग होता है, उँगली की छाप की तरह।","sw.kLine":"पोटैशियम ज़्यादातर {l} nm (नैनोमीटर: मिलीमीटर का दस लाखवाँ भाग) का गहरा लाल प्रकाश देता है, जो आँखों से दिखने की सीमा पर है, साथ में 404 nm की एक हल्की बैंगनी रेखा, इसलिए उसकी ज्वाला <b>{col}</b> दिखती है।","sw.line":"{el} {l} nm (नैनोमीटर: मिलीमीटर का दस लाखवाँ भाग) का प्रकाश देता है, इसलिए उसकी ज्वाला <b>{col}</b> दिखती है।","sw.photon":"प्रकाश छोटे-छोटे पैकेटों में आता है जिन्हें <b>फोटॉन</b> कहते हैं: तरंगदैर्ध्य जितनी छोटी, हर एक में उतनी ज़्यादा ऊर्जा। यहाँ हर एक केवल {ev} eV (इलेक्ट्रॉन-वोल्ट, ऊर्जा की एक बहुत छोटी इकाई) ले जाता है, इसलिए {pw} W के लिए लगभग <b>हर सेकंड {n} फोटॉन</b> चाहिए ({d} अंकों की संख्या)।","sw.try":"ज्वाला परीक्षण घर पर कभी मत करो। करके देखो: कोई दूसरा धातु आयन चुनो और ज्वाला का रंग और इंद्रधनुषी स्पेक्ट्रम पर रेखा का खिसकना देखो।",
  "name":"ज्वाला परीक्षण और उत्सर्जन रंग",
  "fsub":"ऊष्मा धातु आयन के इलेक्ट्रॉन को ऊँचे स्तर पर ले जाती है; वापस गिरते समय वह एक ही तरंगदैर्ध्य का प्रकाश देता है, E = hc ÷ λ, इसलिए हर धातु की ज्वाला का अपना रंग है",
  "idea":"गरम ज्वाला में धातु आयनों के इलेक्ट्रॉन ऊँचे ऊर्जा स्तरों पर कूदते हैं और वापस गिरकर फोटॉन छोड़ते हैं। स्तरों का अंतर हर तत्व के लिए निश्चित है, इसलिए रंग उसकी पहचान है: सोडियम पीला-नारंगी, लिथियम गहरा लाल, स्ट्रॉन्शियम लाल, बेरियम हल्का हरा, ताँबा नीला-हरा, पोटैशियम हल्का बैंगनी। फोटॉन ऊर्जा E = hc ÷ λ; तरंगदैर्ध्य छोटा, ऊर्जा अधिक।",
  "p.met":"धातु आयन","p.P":"प्रकाश की शक्ति",
  "ex.fireworks":"🎆 त्योहार की आतिशबाज़ी के रंग","ex.street":"🛣️ राजमार्ग पर सोडियम स्ट्रीट लाइट","ex.stove":"🍳 गैस चूल्हे पर नारंगी लौ","ex.lab":"🧪 विद्यालय प्रयोगशाला में ज्वाला परीक्षण",
  "el.li":"लिथियम","el.na":"सोडियम","el.k":"पोटैशियम","el.ca":"कैल्शियम","el.sr":"स्ट्रॉन्शियम","el.ba":"बेरियम","el.cu":"ताँबा",
  "col.li":"गहरा लाल","col.na":"पीला-नारंगी","col.k":"हल्का बैंगनी","col.ca":"नारंगी-लाल","col.sr":"लाल","col.ba":"हल्का हरा","col.cu":"नीला-हरा",
  "band.v":"बैंगनी","band.b":"नीला","band.g":"हरा","band.y":"पीला","band.o":"नारंगी","band.r":"लाल",
  "v.el":"धातु","v.col":"ज्वाला का रंग","v.L":"तरंगदैर्ध्य","v.E":"प्रति फोटॉन ऊर्जा","v.eV":"इलेक्ट्रॉन-वोल्ट में ऊर्जा","v.P":"प्रकाश की शक्ति","v.N":"प्रति सेकंड फोटॉन",
  "t1":"{el} की ज्वाला {c} होती है: इसके इलेक्ट्रॉन वापस गिरकर {L} nm का प्रकाश देते हैं।",
  "t2":"हर फोटॉन की ऊर्जा E = hc ÷ λ = {E} J ({eV} eV); {P} W प्रकाश यानी हर सेकंड {N} फोटॉन।",
  "t3.fireworks":"पूछें: आतिशबाज़ी बनाने वाले लाल के लिए स्ट्रॉन्शियम और हरे के लिए बेरियम क्यों लेते हैं, रंग क्यों नहीं मिलाते? (ज्वाला को केवल परमाणुओं का अपना छोड़ा प्रकाश रंग देता है।)",
  "t3.street":"पूछें: सोडियम स्ट्रीट लाइट के नीचे चीज़ें पीली या धूसर क्यों दिखती हैं, लाल या नीली कभी नहीं? (लैंप लगभग एक ही तरंगदैर्ध्य, 589 nm, देता है।)",
  "t3.stove":"पूछें: गैस की लौ नीली है, फिर नारंगी चमक कहाँ से आती है? (गिरे हुए भोजन के नमक से: ज्वाला में सोडियम आयन।)",
  "t3.lab":"पूछें: हर परीक्षण से पहले तार का लूप साफ़ क्यों करते हैं? (उँगलियों का थोड़ा-सा सोडियम भी तेज़ पीले रंग से बाकी रंग छिपा देगा।)",
  "t4.fireworks":"आतिशबाज़ी केवल लाइसेंस वाले विशेषज्ञ बनाते और चलाते हैं; इसे सुरक्षित दूरी से देखें।",
  "t4.street":"कई शहर सोडियम लैंपों की जगह सफ़ेद एलईडी लगा रहे हैं, जो रंग सही दिखाती हैं और कम बिजली लेती हैं।",
  "t4.stove":"स्थिर नीली लौ पूर्ण दहन बताती है; पीली, कालिख वाली लौ बताती है कि हवा कम है: बर्नर की मरम्मत कराएँ।",
  "t4.lab":"ज्वाला परीक्षण केवल विद्यालय या उद्योग की प्रयोगशाला में, शिक्षक के साथ, चश्मा पहनकर और साफ़ तार लूप से होते हैं; घर में कभी नहीं।",
  "q1":"बोर्ड पर: {el} की ज्वाला {L} nm का प्रकाश {P} W शक्ति से देती है। एक फोटॉन की ऊर्जा और प्रति सेकंड फोटॉनों की संख्या ज्ञात करें।",
  "a1":"E = {E} J ({eV} eV); प्रति सेकंड {N} फोटॉन",
  "q2":"ज्वाला परीक्षण में {L} nm पर एक रेखा दिखती है। फोटॉन ऊर्जा eV में ज्ञात करें। यह कौन-सी धातु हो सकती है?",
  "s2b":"{L} nm स्पेक्ट्रम के {c} भाग में है।",
  "a2":"{eV} eV; {el} ({c} ज्वाला)",
  "q3":"एक इलेक्ट्रॉन {e} eV अंतर वाले दो स्तरों के बीच गिरता है। प्रकाश का तरंगदैर्ध्य ज्ञात करें। इसका रंग क्या है?",
  "s3b":"स्पेक्ट्रम से तुलना करें: 380 nm बैंगनी … 780 nm लाल।",
  "a3":"{L} nm, {c}",
  "q4":"{el} वाला आतिशबाज़ी का तारा {L} nm पर चमकता है और {t} s तक {P} W प्रकाश देता है। वह कितने फोटॉन छोड़ता है?",
  "a4":"{N} फोटॉन",
  "c.title":"{el}: {c} ज्वाला","c.up":"ऊष्मा: इलेक्ट्रॉन ऊपर","c.down":"वापस गिरा: प्रकाश निकला","c.N":"{P} W → प्रति सेकंड {N} फोटॉन"
 },
 te:{
   "sw.ex_fireworks":"బాణసంచా (లైసెన్స్ ఉన్న నిపుణులు మాత్రమే కాలుస్తారు) రంగులు లోహాల నుంచి వస్తాయి.","sw.ex_street":"వీధి దీపం వెలుగుతుంది ఎందుకంటే వేడి లోహం కాంతిని ఇస్తుంది.","sw.ex_stove":"నీలి గ్యాస్ మంటలో నారింజ మెరుపులు పడిన ఉప్పు నుంచి వస్తాయి, అందులో సోడియం ఉంటుంది.","sw.ex_lab":"పాఠశాల ప్రయోగశాలలో ఒక ఉపాధ్యాయుడు శుభ్రమైన తీగ ఉచ్చుపై లోహ లవణాన్ని మంటలో పట్టుకుంటారు (రక్షణ కళ్లద్దాలు ధరించి).","sw.board":"బోర్డుపై {el} ({m}) {pw} W కాంతిని ఇస్తుంది (వాట్: ప్రతి సెకనుకు ఇన్ని జౌల్ శక్తి).","sw.idea":"వేడి లోహంలోని <b>ఎలక్ట్రాన్‌లకు</b> అదనపు శక్తి ఇస్తుంది, కాబట్టి అవి పై స్థాయికి దూకుతాయి. అవి తిరిగి కిందకు పడినప్పుడు <b>కాంతి</b>ని ఇస్తాయి. ఆ పతనం ప్రతి లోహానికి ఒక నిర్ణీత పరిమాణం, కాబట్టి ప్రతి లోహానికి వేలిముద్రలా తనదైన జ్వాలా రంగు ఉంటుంది.","sw.kLine":"పొటాషియం ఎక్కువగా {l} nm (నానోమీటర్: మిల్లీమీటర్‌లో పది లక్షల వంతు) గాఢ ఎరుపు కాంతిని ఇస్తుంది, అది కంటికి కనిపించే అంచున ఉంటుంది, దానితో పాటు 404 nm వద్ద బలహీనమైన ఊదా రేఖ, కాబట్టి దాని జ్వాల <b>{col}</b> రంగులో కనిపిస్తుంది.","sw.line":"{el} {l} nm (నానోమీటర్: మిల్లీమీటర్‌లో పది లక్షల వంతు) కాంతిని ఇస్తుంది, కాబట్టి దాని జ్వాల <b>{col}</b> రంగులో కనిపిస్తుంది.","sw.photon":"కాంతి <b>ఫోటాన్‌లు</b> అనే చిన్న పొట్లాలుగా వస్తుంది: తరంగదైర్ఘ్యం ఎంత తక్కువైతే ఒక్కోదానిలో అంత ఎక్కువ శక్తి. ఇక్కడ ఒక్కోటి కేవలం {ev} eV (ఎలక్ట్రాన్-వోల్ట్‌లు, చాలా చిన్న శక్తి ప్రమాణం) మోస్తుంది, కాబట్టి {pw} W కోసం సుమారు <b>ప్రతి సెకనుకు {n} ఫోటాన్‌లు</b> కావాలి ({d} అంకెల సంఖ్య).","sw.try":"జ్వాలా పరీక్షలను ఇంట్లో ఎప్పుడూ చేయకు. ప్రయత్నించు: వేరే లోహ అయాన్‌ను ఎంచుకుని, జ్వాలా రంగు, ఇంద్రధనుస్సు వర్ణపటంపై రేఖ కదలడం చూడు.",
  "name":"జ్వాలా పరీక్షలు, ఉద్గార రంగులు",
  "fsub":"ఉష్ణం లోహ అయాన్ ఎలక్ట్రాన్‌ను పై స్థాయికి పంపుతుంది; తిరిగి పడినప్పుడు అది ఒకే తరంగదైర్ఘ్యం కాంతిని ఇస్తుంది, E = hc ÷ λ, కాబట్టి ప్రతి లోహానికి సొంత జ్వాలా రంగు ఉంటుంది",
  "idea":"వేడి జ్వాలలో లోహ అయాన్‌ల ఎలక్ట్రాన్‌లు పై శక్తి స్థాయిలకు దూకి, తిరిగి పడి ఫోటాన్‌లను విడుదల చేస్తాయి. స్థాయిల మధ్య అంతరం ప్రతి మూలకానికి స్థిరం, కాబట్టి రంగు దాని గుర్తింపు: సోడియం పసుపు-నారింజ, లిథియం కెంపు ఎరుపు, స్ట్రాన్షియం ఎరుపు, బేరియం లేత ఆకుపచ్చ, రాగి నీలి-ఆకుపచ్చ, పొటాషియం లేత ఊదా. ఫోటాన్ శక్తి E = hc ÷ λ; తరంగదైర్ఘ్యం తక్కువైతే శక్తి ఎక్కువ.",
  "p.met":"లోహ అయాన్","p.P":"కాంతి సామర్థ్యం",
  "ex.fireworks":"🎆 పండుగ బాణసంచా రంగులు","ex.street":"🛣️ రహదారిపై సోడియం వీధి దీపం","ex.stove":"🍳 గ్యాస్ పొయ్యిపై నారింజ మంట","ex.lab":"🧪 పాఠశాల ప్రయోగశాలలో జ్వాలా పరీక్ష",
  "el.li":"లిథియం","el.na":"సోడియం","el.k":"పొటాషియం","el.ca":"కాల్షియం","el.sr":"స్ట్రాన్షియం","el.ba":"బేరియం","el.cu":"రాగి",
  "col.li":"కెంపు ఎరుపు","col.na":"పసుపు-నారింజ","col.k":"లేత ఊదా","col.ca":"నారింజ-ఎరుపు","col.sr":"ఎరుపు","col.ba":"లేత ఆకుపచ్చ","col.cu":"నీలి-ఆకుపచ్చ",
  "band.v":"ఊదా","band.b":"నీలం","band.g":"ఆకుపచ్చ","band.y":"పసుపు","band.o":"నారింజ","band.r":"ఎరుపు",
  "v.el":"లోహం","v.col":"జ్వాలా రంగు","v.L":"తరంగదైర్ఘ్యం","v.E":"ఒక్కో ఫోటాన్ శక్తి","v.eV":"ఎలక్ట్రాన్-వోల్ట్‌లలో శక్తి","v.P":"కాంతి సామర్థ్యం","v.N":"సెకనుకు ఫోటాన్‌లు",
  "t1":"{el} జ్వాల {c} రంగులో ఉంటుంది: దాని ఎలక్ట్రాన్‌లు తిరిగి పడి {L} nm కాంతిని ఇస్తాయి.",
  "t2":"ప్రతి ఫోటాన్ శక్తి E = hc ÷ λ = {E} J ({eV} eV); {P} W కాంతి అంటే ప్రతి సెకనుకు {N} ఫోటాన్‌లు.",
  "t3.fireworks":"అడగండి: బాణసంచా తయారీదారులు ఎరుపుకు స్ట్రాన్షియం, ఆకుపచ్చకు బేరియం ఎందుకు వాడతారు, రంగులు ఎందుకు కలపరు? (పరమాణువులు స్వయంగా ఇచ్చే కాంతి మాత్రమే జ్వాలకు రంగునిస్తుంది.)",
  "t3.street":"అడగండి: సోడియం వీధి దీపం కింద వస్తువులు పసుపుగా లేదా బూడిదగా ఎందుకు కనిపిస్తాయి, ఎరుపు లేదా నీలంగా ఎప్పుడూ కాదు? (దీపం దాదాపు ఒకే తరంగదైర్ఘ్యం, 589 nm, ఇస్తుంది.)",
  "t3.stove":"అడగండి: గ్యాస్ మంట నీలం, మరి నారింజ మెరుపులు ఎక్కడి నుంచి? (ఒలికిన ఆహారంలోని ఉప్పు నుంచి: జ్వాలలో సోడియం అయాన్‌లు.)",
  "t3.lab":"అడగండి: ప్రతి పరీక్షకు ముందు తీగ ఉచ్చును ఎందుకు శుభ్రం చేస్తారు? (వేళ్ల నుంచి కొంచెం సోడియం అంటినా ప్రకాశవంతమైన పసుపు మిగతా రంగులను దాచేస్తుంది.)",
  "t4.fireworks":"బాణసంచాను లైసెన్సు ఉన్న నిపుణులు మాత్రమే తయారుచేసి కాలుస్తారు; సురక్షిత దూరం నుంచి చూడండి.",
  "t4.street":"చాలా నగరాలు సోడియం దీపాల స్థానంలో తెల్లని ఎల్ఈడీలు పెడుతున్నాయి; అవి రంగులను సరిగా చూపిస్తాయి, తక్కువ విద్యుత్ వాడతాయి.",
  "t4.stove":"స్థిరమైన నీలి మంట పూర్తి దహనాన్ని సూచిస్తుంది; పసుపు, మసి మంట గాలి తక్కువని సూచిస్తుంది: బర్నర్‌ను బాగు చేయించండి.",
  "t4.lab":"జ్వాలా పరీక్షలు పాఠశాల లేదా పరిశ్రమ ప్రయోగశాలలో, ఉపాధ్యాయునితో, కళ్లద్దాలు, శుభ్రమైన తీగ ఉచ్చుతో మాత్రమే చేస్తారు; ఇంట్లో ఎప్పుడూ చేయవద్దు.",
  "q1":"బోర్డుపై: {el} జ్వాల {L} nm కాంతిని {P} W సామర్థ్యంతో ఇస్తుంది. ఒక ఫోటాన్ శక్తి, సెకనుకు ఫోటాన్‌ల సంఖ్య కనుగొనండి.",
  "a1":"E = {E} J ({eV} eV); సెకనుకు {N} ఫోటాన్‌లు",
  "q2":"ఒక జ్వాలా పరీక్షలో {L} nm వద్ద రేఖ కనిపిస్తుంది. ఫోటాన్ శక్తిని eV లో కనుగొనండి. అది ఏ లోహం కావచ్చు?",
  "s2b":"{L} nm వర్ణపటంలో {c} భాగంలో ఉంది.",
  "a2":"{eV} eV; {el} ({c} జ్వాల)",
  "q3":"ఒక ఎలక్ట్రాన్ {e} eV అంతరం ఉన్న రెండు స్థాయిల మధ్య పడుతుంది. కాంతి తరంగదైర్ఘ్యం కనుగొనండి. దాని రంగు ఏమిటి?",
  "s3b":"వర్ణపటంతో పోల్చండి: 380 nm ఊదా … 780 nm ఎరుపు.",
  "a3":"{L} nm, {c}",
  "q4":"{el} ఉన్న బాణసంచా నక్షత్రం {L} nm వద్ద మెరుస్తూ {t} s పాటు {P} W కాంతి ఇస్తుంది. అది ఎన్ని ఫోటాన్‌లు విడుదల చేస్తుంది?",
  "a4":"{N} ఫోటాన్‌లు",
  "c.title":"{el}: {c} జ్వాల","c.up":"ఉష్ణం: ఎలక్ట్రాన్ పైకి","c.down":"తిరిగి పడింది: కాంతి","c.N":"{P} W → సెకనుకు {N} ఫోటాన్‌లు"
 },
 ta:{
   "sw.ex_fireworks":"வாணவேடிக்கைகளின் (உரிமம் பெற்ற வல்லுநர்கள் மட்டுமே வெடிப்பார்கள்) நிறங்கள் உலோகங்களிலிருந்து வருகின்றன.","sw.ex_street":"தெரு விளக்கு ஒளிர்கிறது, ஏனெனில் சூடான உலோகம் ஒளியை வெளியிடுகிறது.","sw.ex_stove":"நீல எரிவாயுச் சுடரில் ஆரஞ்சு மின்னல்கள் சிந்திய உப்பிலிருந்து வருகின்றன, அதில் சோடியம் உள்ளது.","sw.ex_lab":"பள்ளி ஆய்வகத்தில் ஒரு ஆசிரியர் சுத்தமான கம்பி வளையத்தில் உலோக உப்பைச் சுடரில் பிடிக்கிறார் (பாதுகாப்புக் கண்ணாடி அணிந்து).","sw.board":"பலகையில் {el} ({m}) {pw} W ஒளியை வெளியிடுகிறது (வாட்: ஒவ்வொரு வினாடிக்கும் இத்தனை ஜூல் ஆற்றல்).","sw.idea":"வெப்பம் உலோகத்தின் <b>எலக்ட்ரான்களுக்குக்</b> கூடுதல் ஆற்றல் தருகிறது, அதனால் அவை மேல் நிலைக்குத் தாவுகின்றன. அவை மீண்டும் இறங்கும்போது <b>ஒளி</b>யை வெளியிடுகின்றன. அந்த இறக்கம் ஒவ்வொரு உலோகத்துக்கும் நிலையான அளவு, எனவே ஒவ்வொரு உலோகத்துக்கும் கைரேகை போலத் தனிச் சுடர் நிறம் உண்டு.","sw.kLine":"பொட்டாசியம் பெரும்பாலும் {l} nm (நானோமீட்டர்: ஒரு மில்லிமீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு) அடர் சிவப்பு ஒளியைத் தருகிறது, அது கண்ணுக்குத் தெரியும் எல்லையில் உள்ளது, கூடவே 404 nm அலைநீளத்தில் ஒரு மங்கிய ஊதாக் கோடு, எனவே அதன் சுடர் <b>{col}</b> நிறத்தில் தெரிகிறது.","sw.line":"{el} {l} nm (நானோமீட்டர்: ஒரு மில்லிமீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு) அலைநீள ஒளியைத் தருகிறது, எனவே அதன் சுடர் <b>{col}</b> நிறத்தில் தெரிகிறது.","sw.photon":"ஒளி <b>ஃபோட்டான்கள்</b> எனப்படும் சிறு பொதிகளாக வருகிறது: அலைநீளம் குறைந்தால் ஒவ்வொன்றிலும் ஆற்றல் அதிகம். இங்கே ஒவ்வொன்றும் {ev} eV (எலக்ட்ரான்-வோல்ட், மிகச் சிறிய ஆற்றல் அலகு) மட்டுமே சுமக்கிறது, எனவே {pw} W திறனுக்குச் சுமார் <b>வினாடிக்கு {n} ஃபோட்டான்கள்</b> தேவை ({d} இலக்க எண்).","sw.try":"சுடர் சோதனைகளை வீட்டில் ஒருபோதும் செய்யாதே. செய்து பார்: வேறு உலோக அயனியைத் தேர்ந்தெடுத்து, சுடர் நிறமும் வானவில் நிறமாலையில் கோடும் நகர்வதைப் பார்.",
  "name":"சுடர் சோதனைகள், உமிழ்வு நிறங்கள்",
  "fsub":"வெப்பம் உலோக அயனியின் எலக்ட்ரானை உயர் மட்டத்துக்கு ஏற்றுகிறது; திரும்ப விழும்போது அது ஒரே அலைநீள ஒளியைத் தருகிறது, E = hc ÷ λ, எனவே ஒவ்வொரு உலோகத்துக்கும் தனிச் சுடர் நிறம்",
  "idea":"சூடான சுடரில் உலோக அயனிகளின் எலக்ட்ரான்கள் உயர் ஆற்றல் மட்டங்களுக்குத் தாவித் திரும்ப விழுந்து ஃபோட்டான்களை வெளியிடுகின்றன. மட்டங்களுக்கு இடையிலான இடைவெளி ஒவ்வொரு தனிமத்துக்கும் நிலையானது, எனவே நிறம் அதன் அடையாளம்: சோடியம் மஞ்சள்-ஆரஞ்சு, லித்தியம் கருஞ்சிவப்பு, ஸ்ட்ரான்சியம் சிவப்பு, பேரியம் வெளிர் பச்சை, தாமிரம் நீல-பச்சை, பொட்டாசியம் வெளிர் ஊதா. ஃபோட்டான் ஆற்றல் E = hc ÷ λ; அலைநீளம் குறைந்தால் ஆற்றல் அதிகம்.",
  "p.met":"உலோக அயனி","p.P":"ஒளித் திறன்",
  "ex.fireworks":"🎆 திருவிழா வாணவேடிக்கை நிறங்கள்","ex.street":"🛣️ நெடுஞ்சாலையில் சோடியம் தெருவிளக்கு","ex.stove":"🍳 எரிவாயு அடுப்பில் ஆரஞ்சு சுடர்","ex.lab":"🧪 பள்ளி ஆய்வகத்தில் சுடர் சோதனை",
  "el.li":"லித்தியம்","el.na":"சோடியம்","el.k":"பொட்டாசியம்","el.ca":"கால்சியம்","el.sr":"ஸ்ட்ரான்சியம்","el.ba":"பேரியம்","el.cu":"தாமிரம்",
  "col.li":"கருஞ்சிவப்பு","col.na":"மஞ்சள்-ஆரஞ்சு","col.k":"வெளிர் ஊதா","col.ca":"ஆரஞ்சு-சிவப்பு","col.sr":"சிவப்பு","col.ba":"வெளிர் பச்சை","col.cu":"நீல-பச்சை",
  "band.v":"ஊதா","band.b":"நீலம்","band.g":"பச்சை","band.y":"மஞ்சள்","band.o":"ஆரஞ்சு","band.r":"சிவப்பு",
  "v.el":"உலோகம்","v.col":"சுடர் நிறம்","v.L":"அலைநீளம்","v.E":"ஒரு ஃபோட்டானின் ஆற்றல்","v.eV":"எலக்ட்ரான்-வோல்ட்டில் ஆற்றல்","v.P":"ஒளித் திறன்","v.N":"வினாடிக்கு ஃபோட்டான்கள்",
  "t1":"{el} {c} நிறச் சுடரைத் தருகிறது: அதன் எலக்ட்ரான்கள் திரும்ப விழுந்து {L} nm ஒளியைத் தருகின்றன.",
  "t2":"ஒவ்வொரு ஃபோட்டானின் ஆற்றல் E = hc ÷ λ = {E} J ({eV} eV); {P} W ஒளி என்றால் ஒவ்வொரு வினாடியும் {N} ஃபோட்டான்கள்.",
  "t3.fireworks":"கேளுங்கள்: வாணவேடிக்கை செய்பவர்கள் சிவப்புக்கு ஸ்ட்ரான்சியமும் பச்சைக்கு பேரியமும் ஏன் பயன்படுத்துகின்றனர், வண்ணங்களை ஏன் கலப்பதில்லை? (அணுக்களே வெளியிடும் ஒளி மட்டுமே சுடருக்கு நிறம் தரும்.)",
  "t3.street":"கேளுங்கள்: சோடியம் தெருவிளக்கின் கீழ் பொருள்கள் ஏன் மஞ்சளாகவோ சாம்பலாகவோ தெரிகின்றன, சிவப்பாகவோ நீலமாகவோ ஒருபோதும் இல்லை? (விளக்கு ஏறக்குறைய ஒரே அலைநீளம், 589 nm, தருகிறது.)",
  "t3.stove":"கேளுங்கள்: எரிவாயுச் சுடர் நீலம்; அப்படியானால் ஆரஞ்சு மின்னல்கள் எங்கிருந்து? (சிந்திய உணவின் உப்பிலிருந்து: சுடரில் சோடியம் அயனிகள்.)",
  "t3.lab":"கேளுங்கள்: ஒவ்வொரு சோதனைக்கும் முன் கம்பி வளையத்தை ஏன் சுத்தம் செய்கிறோம்? (விரல்களிலிருந்து சிறிது சோடியம் பட்டாலும் பிரகாசமான மஞ்சள் மற்ற நிறங்களை மறைக்கும்.)",
  "t4.fireworks":"வாணவேடிக்கைகளை உரிமம் பெற்ற வல்லுநர்கள் மட்டுமே தயாரித்து வெடிக்கின்றனர்; பாதுகாப்பான தொலைவிலிருந்து பாருங்கள்.",
  "t4.street":"பல நகரங்கள் சோடியம் விளக்குகளுக்குப் பதிலாக வெள்ளை எல்இடிகளைப் பொருத்துகின்றன; அவை நிறங்களைச் சரியாகக் காட்டி, குறைந்த மின்சாரம் எடுக்கின்றன.",
  "t4.stove":"நிலையான நீலச் சுடர் முழுமையான எரிதலைக் காட்டுகிறது; மஞ்சள், கரிபடிந்த சுடர் காற்று குறைவு என்பதைக் காட்டுகிறது: பர்னரைப் பழுது பாருங்கள்.",
  "t4.lab":"சுடர் சோதனைகள் பள்ளி அல்லது தொழிற்சாலை ஆய்வகத்தில், ஆசிரியருடன், கண்ணாடி அணிந்து, சுத்தமான கம்பி வளையத்துடன் மட்டுமே செய்யப்படுகின்றன; வீட்டில் ஒருபோதும் வேண்டாம்.",
  "q1":"பலகையில்: {el} சுடர் {L} nm ஒளியை {P} W திறனுடன் தருகிறது. ஒரு ஃபோட்டானின் ஆற்றலையும் வினாடிக்கு ஃபோட்டான்களின் எண்ணிக்கையையும் காண்க.",
  "a1":"E = {E} J ({eV} eV); வினாடிக்கு {N} ஃபோட்டான்கள்",
  "q2":"ஒரு சுடர் சோதனையில் {L} nm இல் ஒரு கோடு தெரிகிறது. ஃபோட்டான் ஆற்றலை eV இல் காண்க. அது எந்த உலோகமாக இருக்கலாம்?",
  "s2b":"{L} nm நிறமாலையின் {c} பகுதியில் உள்ளது.",
  "a2":"{eV} eV; {el} ({c} சுடர்)",
  "q3":"ஒரு எலக்ட்ரான் {e} eV இடைவெளியுள்ள இரு மட்டங்களுக்கு இடையே விழுகிறது. ஒளியின் அலைநீளத்தைக் காண்க. அதன் நிறம் என்ன?",
  "s3b":"நிறமாலையுடன் ஒப்பிடுக: 380 nm ஊதா … 780 nm சிவப்பு.",
  "a3":"{L} nm, {c}",
  "q4":"{el} உள்ள வாணவேடிக்கை நட்சத்திரம் {L} nm இல் ஒளிர்ந்து {t} s நேரம் {P} W ஒளி தருகிறது. அது எத்தனை ஃபோட்டான்களை வெளியிடுகிறது?",
  "a4":"{N} ஃபோட்டான்கள்",
  "c.title":"{el}: {c} சுடர்","c.up":"வெப்பம்: எலக்ட்ரான் மேலே","c.down":"திரும்ப விழுதல்: ஒளி","c.N":"{P} W → வினாடிக்கு {N} ஃபோட்டான்கள்"
 },
 kn:{
   "sw.ex_fireworks":"ಪಟಾಕಿ ಬೆಳಕುಗಳ (ಪರವಾನಗಿ ಇರುವ ತಜ್ಞರು ಮಾತ್ರ ಹಚ್ಚುತ್ತಾರೆ) ಬಣ್ಣಗಳು ಲೋಹಗಳಿಂದ ಬರುತ್ತವೆ.","sw.ex_street":"ಬೀದಿ ದೀಪ ಬೆಳಗುತ್ತದೆ ಏಕೆಂದರೆ ಬಿಸಿ ಲೋಹ ಬೆಳಕು ಹೊರಸೂಸುತ್ತದೆ.","sw.ex_stove":"ನೀಲಿ ಗ್ಯಾಸ್ ಜ್ವಾಲೆಯಲ್ಲಿನ ಕಿತ್ತಳೆ ಮಿಂಚುಗಳು ಚೆಲ್ಲಿದ ಉಪ್ಪಿನಿಂದ ಬರುತ್ತವೆ, ಅದರಲ್ಲಿ ಸೋಡಿಯಂ ಇದೆ.","sw.ex_lab":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಬ್ಬ ಶಿಕ್ಷಕರು ಶುದ್ಧ ತಂತಿಯ ಕುಣಿಕೆಯ ಮೇಲೆ ಲೋಹದ ಲವಣವನ್ನು ಜ್ವಾಲೆಯಲ್ಲಿ ಹಿಡಿಯುತ್ತಾರೆ (ರಕ್ಷಣಾ ಕನ್ನಡಕ ಧರಿಸಿ).","sw.board":"ಫಲಕದಲ್ಲಿ {el} ({m}) {pw} W ಬೆಳಕು ಹೊರಸೂಸುತ್ತದೆ (ವಾಟ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಇಷ್ಟು ಜೂಲ್ ಶಕ್ತಿ).","sw.idea":"ಶಾಖ ಲೋಹದ <b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ</b> ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಮೇಲಿನ ಮಟ್ಟಕ್ಕೆ ಜಿಗಿಯುತ್ತವೆ. ಅವು ಮತ್ತೆ ಕೆಳಗೆ ಬಿದ್ದಾಗ <b>ಬೆಳಕು</b> ಹೊರಸೂಸುತ್ತವೆ. ಆ ಇಳಿತ ಪ್ರತಿ ಲೋಹಕ್ಕೂ ನಿಗದಿತ ಗಾತ್ರದ್ದು, ಆದ್ದರಿಂದ ಪ್ರತಿ ಲೋಹಕ್ಕೂ ಬೆರಳಚ್ಚಿನಂತೆ ತನ್ನದೇ ಜ್ವಾಲೆಯ ಬಣ್ಣ ಇರುತ್ತದೆ.","sw.kLine":"ಪೊಟ್ಯಾಸಿಯಂ ಹೆಚ್ಚಾಗಿ {l} nm (ನ್ಯಾನೋಮೀಟರ್: ಮಿಲಿಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ) ಗಾಢ ಕೆಂಪು ಬೆಳಕು ಕೊಡುತ್ತದೆ, ಅದು ಕಣ್ಣಿಗೆ ಕಾಣುವ ಅಂಚಿನಲ್ಲಿದೆ, ಜೊತೆಗೆ 404 nm ತರಂಗದೂರದಲ್ಲಿ ಒಂದು ಮಸುಕಾದ ನೇರಳೆ ರೇಖೆ, ಆದ್ದರಿಂದ ಅದರ ಜ್ವಾಲೆ <b>{col}</b> ಬಣ್ಣದಲ್ಲಿ ಕಾಣುತ್ತದೆ.","sw.line":"{el} {l} nm (ನ್ಯಾನೋಮೀಟರ್: ಮಿಲಿಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ) ತರಂಗದೂರದ ಬೆಳಕು ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಜ್ವಾಲೆ <b>{col}</b> ಬಣ್ಣದಲ್ಲಿ ಕಾಣುತ್ತದೆ.","sw.photon":"ಬೆಳಕು <b>ಫೋಟಾನ್‌ಗಳು</b> ಎಂಬ ಸಣ್ಣ ಪೊಟ್ಟಣಗಳಾಗಿ ಬರುತ್ತದೆ: ತರಂಗದೂರ ಚಿಕ್ಕದಾದಷ್ಟು ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಹೆಚ್ಚು ಶಕ್ತಿ. ಇಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಕೇವಲ {ev} eV (ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್, ಅತಿ ಚಿಕ್ಕ ಶಕ್ತಿ ಏಕಮಾನ) ಹೊರುತ್ತದೆ, ಆದ್ದರಿಂದ {pw} W ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಸುಮಾರು <b>ಸೆಕೆಂಡಿಗೆ {n} ಫೋಟಾನ್‌ಗಳು</b> ಬೇಕು ({d} ಅಂಕಿಗಳ ಸಂಖ್ಯೆ).","sw.try":"ಜ್ವಾಲಾ ಪರೀಕ್ಷೆಗಳನ್ನು ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಮಾಡಬೇಡ. ಮಾಡಿ ನೋಡು: ಬೇರೆ ಲೋಹ ಅಯಾನು ಆರಿಸಿ, ಜ್ವಾಲೆಯ ಬಣ್ಣ ಮತ್ತು ಕಾಮನಬಿಲ್ಲಿನ ರೋಹಿತದ ಮೇಲಿನ ರೇಖೆ ಸರಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಜ್ವಾಲಾ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಉತ್ಸರ್ಜನ ಬಣ್ಣಗಳು",
  "fsub":"ಶಾಖ ಲೋಹ ಅಯಾನಿನ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಮೇಲಿನ ಮಟ್ಟಕ್ಕೆ ಏರಿಸುತ್ತದೆ; ಮರಳಿ ಬೀಳುವಾಗ ಅದು ಒಂದೇ ತರಂಗದೂರದ ಬೆಳಕು ಕೊಡುತ್ತದೆ, E = hc ÷ λ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಲೋಹಕ್ಕೂ ತನ್ನದೇ ಜ್ವಾಲೆಯ ಬಣ್ಣ",
  "idea":"ಬಿಸಿ ಜ್ವಾಲೆಯಲ್ಲಿ ಲೋಹ ಅಯಾನುಗಳ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮೇಲಿನ ಶಕ್ತಿ ಮಟ್ಟಗಳಿಗೆ ಹಾರಿ, ಮರಳಿ ಬಿದ್ದು ಫೋಟಾನ್‌ಗಳನ್ನು ಹೊರಸೂಸುತ್ತವೆ. ಮಟ್ಟಗಳ ನಡುವಿನ ಅಂತರ ಪ್ರತಿ ಧಾತುವಿಗೆ ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಬಣ್ಣ ಅದರ ಗುರುತು: ಸೋಡಿಯಂ ಹಳದಿ-ಕಿತ್ತಳೆ, ಲಿಥಿಯಂ ಕಡುಗೆಂಪು, ಸ್ಟ್ರಾನ್ಶಿಯಂ ಕೆಂಪು, ಬೇರಿಯಂ ತಿಳಿ ಹಸಿರು, ತಾಮ್ರ ನೀಲಿ-ಹಸಿರು, ಪೊಟ್ಯಾಸಿಯಂ ತಿಳಿ ನೇರಳೆ. ಫೋಟಾನ್ ಶಕ್ತಿ E = hc ÷ λ; ತರಂಗದೂರ ಕಡಿಮೆಯಾದರೆ ಶಕ್ತಿ ಹೆಚ್ಚು.",
  "p.met":"ಲೋಹ ಅಯಾನು","p.P":"ಬೆಳಕಿನ ಸಾಮರ್ಥ್ಯ",
  "ex.fireworks":"🎆 ಹಬ್ಬದ ಪಟಾಕಿ ಬಣ್ಣಗಳು","ex.street":"🛣️ ಹೆದ್ದಾರಿಯಲ್ಲಿ ಸೋಡಿಯಂ ಬೀದಿ ದೀಪ","ex.stove":"🍳 ಗ್ಯಾಸ್ ಒಲೆಯ ಮೇಲೆ ಕಿತ್ತಳೆ ಜ್ವಾಲೆ","ex.lab":"🧪 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಜ್ವಾಲಾ ಪರೀಕ್ಷೆ",
  "el.li":"ಲಿಥಿಯಂ","el.na":"ಸೋಡಿಯಂ","el.k":"ಪೊಟ್ಯಾಸಿಯಂ","el.ca":"ಕ್ಯಾಲ್ಸಿಯಂ","el.sr":"ಸ್ಟ್ರಾನ್ಶಿಯಂ","el.ba":"ಬೇರಿಯಂ","el.cu":"ತಾಮ್ರ",
  "col.li":"ಕಡುಗೆಂಪು","col.na":"ಹಳದಿ-ಕಿತ್ತಳೆ","col.k":"ತಿಳಿ ನೇರಳೆ","col.ca":"ಕಿತ್ತಳೆ-ಕೆಂಪು","col.sr":"ಕೆಂಪು","col.ba":"ತಿಳಿ ಹಸಿರು","col.cu":"ನೀಲಿ-ಹಸಿರು",
  "band.v":"ನೇರಳೆ","band.b":"ನೀಲಿ","band.g":"ಹಸಿರು","band.y":"ಹಳದಿ","band.o":"ಕಿತ್ತಳೆ","band.r":"ಕೆಂಪು",
  "v.el":"ಲೋಹ","v.col":"ಜ್ವಾಲೆಯ ಬಣ್ಣ","v.L":"ತರಂಗದೂರ","v.E":"ಒಂದು ಫೋಟಾನ್ ಶಕ್ತಿ","v.eV":"ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್‌ನಲ್ಲಿ ಶಕ್ತಿ","v.P":"ಬೆಳಕಿನ ಸಾಮರ್ಥ್ಯ","v.N":"ಸೆಕೆಂಡಿಗೆ ಫೋಟಾನ್‌ಗಳು",
  "t1":"{el} {c} ಬಣ್ಣದ ಜ್ವಾಲೆ ಕೊಡುತ್ತದೆ: ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮರಳಿ ಬಿದ್ದು {L} nm ಬೆಳಕು ಕೊಡುತ್ತವೆ.",
  "t2":"ಪ್ರತಿ ಫೋಟಾನ್ ಶಕ್ತಿ E = hc ÷ λ = {E} J ({eV} eV); {P} W ಬೆಳಕು ಎಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {N} ಫೋಟಾನ್‌ಗಳು.",
  "t3.fireworks":"ಕೇಳಿ: ಪಟಾಕಿ ತಯಾರಕರು ಕೆಂಪಿಗೆ ಸ್ಟ್ರಾನ್ಶಿಯಂ, ಹಸಿರಿಗೆ ಬೇರಿಯಂ ಏಕೆ ಬಳಸುತ್ತಾರೆ, ಬಣ್ಣಗಳನ್ನು ಏಕೆ ಬೆರೆಸುವುದಿಲ್ಲ? (ಪರಮಾಣುಗಳೇ ಹೊರಸೂಸುವ ಬೆಳಕು ಮಾತ್ರ ಜ್ವಾಲೆಗೆ ಬಣ್ಣ ಕೊಡುತ್ತದೆ.)",
  "t3.street":"ಕೇಳಿ: ಸೋಡಿಯಂ ಬೀದಿ ದೀಪದ ಕೆಳಗೆ ವಸ್ತುಗಳು ಹಳದಿ ಅಥವಾ ಬೂದು ಏಕೆ ಕಾಣುತ್ತವೆ, ಕೆಂಪು ಅಥವಾ ನೀಲಿ ಎಂದೂ ಅಲ್ಲ? (ದೀಪ ಬಹುತೇಕ ಒಂದೇ ತರಂಗದೂರ, 589 nm, ಕೊಡುತ್ತದೆ.)",
  "t3.stove":"ಕೇಳಿ: ಗ್ಯಾಸ್ ಜ್ವಾಲೆ ನೀಲಿ, ಹಾಗಾದರೆ ಕಿತ್ತಳೆ ಮಿಂಚುಗಳು ಎಲ್ಲಿಂದ? (ಚೆಲ್ಲಿದ ಆಹಾರದ ಉಪ್ಪಿನಿಂದ: ಜ್ವಾಲೆಯಲ್ಲಿ ಸೋಡಿಯಂ ಅಯಾನುಗಳು.)",
  "t3.lab":"ಕೇಳಿ: ಪ್ರತಿ ಪರೀಕ್ಷೆಗೆ ಮೊದಲು ತಂತಿಯ ಕುಣಿಕೆಯನ್ನು ಏಕೆ ಶುಚಿಗೊಳಿಸುತ್ತಾರೆ? (ಬೆರಳಿನಿಂದ ಸ್ವಲ್ಪ ಸೋಡಿಯಂ ತಾಗಿದರೂ ಪ್ರಕಾಶಮಾನ ಹಳದಿ ಉಳಿದ ಬಣ್ಣಗಳನ್ನು ಮರೆಮಾಡುತ್ತದೆ.)",
  "t4.fireworks":"ಪಟಾಕಿಗಳನ್ನು ಪರವಾನಗಿ ಇರುವ ತಜ್ಞರು ಮಾತ್ರ ತಯಾರಿಸಿ ಸಿಡಿಸುತ್ತಾರೆ; ಸುರಕ್ಷಿತ ದೂರದಿಂದ ನೋಡಿ.",
  "t4.street":"ಅನೇಕ ನಗರಗಳು ಸೋಡಿಯಂ ದೀಪಗಳ ಬದಲು ಬಿಳಿ ಎಲ್‌ಇಡಿ ಹಾಕುತ್ತಿವೆ; ಅವು ಬಣ್ಣಗಳನ್ನು ಸರಿಯಾಗಿ ತೋರಿಸುತ್ತವೆ, ಕಡಿಮೆ ವಿದ್ಯುತ್ ಬಳಸುತ್ತವೆ.",
  "t4.stove":"ಸ್ಥಿರ ನೀಲಿ ಜ್ವಾಲೆ ಪೂರ್ಣ ದಹನವನ್ನು ತೋರಿಸುತ್ತದೆ; ಹಳದಿ, ಮಸಿಯ ಜ್ವಾಲೆ ಗಾಳಿ ಕಡಿಮೆ ಎಂದು ತೋರಿಸುತ್ತದೆ: ಬರ್ನರ್ ದುರಸ್ತಿ ಮಾಡಿಸಿ.",
  "t4.lab":"ಜ್ವಾಲಾ ಪರೀಕ್ಷೆಗಳನ್ನು ಶಾಲೆ ಅಥವಾ ಉದ್ಯಮದ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಶಿಕ್ಷಕರೊಂದಿಗೆ, ಕನ್ನಡಕ ಧರಿಸಿ, ಶುಚಿಯಾದ ತಂತಿ ಕುಣಿಕೆಯಿಂದ ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ; ಮನೆಯಲ್ಲಿ ಎಂದೂ ಬೇಡ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {el} ಜ್ವಾಲೆ {L} nm ಬೆಳಕನ್ನು {P} W ಸಾಮರ್ಥ್ಯದಲ್ಲಿ ಕೊಡುತ್ತದೆ. ಒಂದು ಫೋಟಾನ್ ಶಕ್ತಿ ಮತ್ತು ಸೆಕೆಂಡಿಗೆ ಫೋಟಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"E = {E} J ({eV} eV); ಸೆಕೆಂಡಿಗೆ {N} ಫೋಟಾನ್‌ಗಳು",
  "q2":"ಒಂದು ಜ್ವಾಲಾ ಪರೀಕ್ಷೆಯಲ್ಲಿ {L} nm ನಲ್ಲಿ ಒಂದು ರೇಖೆ ಕಾಣುತ್ತದೆ. ಫೋಟಾನ್ ಶಕ್ತಿಯನ್ನು eV ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಅದು ಯಾವ ಲೋಹ ಇರಬಹುದು?",
  "s2b":"{L} nm ರೋಹಿತದ {c} ಭಾಗದಲ್ಲಿದೆ.",
  "a2":"{eV} eV; {el} ({c} ಜ್ವಾಲೆ)",
  "q3":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ {e} eV ಅಂತರದ ಎರಡು ಮಟ್ಟಗಳ ನಡುವೆ ಬೀಳುತ್ತದೆ. ಬೆಳಕಿನ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ. ಅದರ ಬಣ್ಣ ಯಾವುದು?",
  "s3b":"ರೋಹಿತದೊಂದಿಗೆ ಹೋಲಿಸಿ: 380 nm ನೇರಳೆ … 780 nm ಕೆಂಪು.",
  "a3":"{L} nm, {c}",
  "q4":"{el} ಇರುವ ಪಟಾಕಿ ನಕ್ಷತ್ರ {L} nm ನಲ್ಲಿ ಹೊಳೆಯುತ್ತ {t} s ಕಾಲ {P} W ಬೆಳಕು ಕೊಡುತ್ತದೆ. ಅದು ಎಷ್ಟು ಫೋಟಾನ್‌ಗಳನ್ನು ಹೊರಸೂಸುತ್ತದೆ?",
  "a4":"{N} ಫೋಟಾನ್‌ಗಳು",
  "c.title":"{el}: {c} ಜ್ವಾಲೆ","c.up":"ಶಾಖ: ಎಲೆಕ್ಟ್ರಾನ್ ಮೇಲೆ","c.down":"ಮರಳಿ ಬಿತ್ತು: ಬೆಳಕು","c.N":"{P} W → ಸೆಕೆಂಡಿಗೆ {N} ಫೋಟಾನ್‌ಗಳು"
 }
},
kw:{
  en:{law:["flame test","flame colour","flame color","emission colour","emission color","emission spectrum","emission line","coloured flame","colored flame"],
    ex:{fireworks:["firework","diwali","fourth of july","sparkler"],street:["streetlight","street light","street lamp","sodium lamp","highway lamp"],stove:["gas stove","stove flame","burner","orange flame","salt spills"],lab:["wire loop","bunsen","school lab","lab flame test","nichrome"]},
    param:{P:["power","light"]},
    mli:["lithium"],mna:["sodium","salt"],mk:["potassium"],mca:["calcium"],msr:["strontium"],mba:["barium"],mcu:["copper"],
    nm:["nanomet"],watt:["watt"],rb:[]},
  es:{law:["ensayo a la llama","prueba de la llama","color de la llama","colores de la llama","espectro de emisión","línea de emisión"],
    ex:{fireworks:["fuegos artificiales","pirotecnia","bengala"],street:["farola","alumbrado público","lámpara de sodio","autopista"],stove:["cocina de gas","fogón","quemador","llama naranja"],lab:["asa de alambre","mechero bunsen","laboratorio escolar","laboratorio"]},
    param:{P:["potencia"]},
    mli:["litio"],mna:["sodio"," sal "],mk:["potasio"],mca:["calcio"],msr:["estroncio"],mba:["bario"],mcu:["cobre"],
    nm:["nanómetro"],watt:["vatio"],rb:[]},
  hi:{law:["ज्वाला परीक्षण","ज्वाला का रंग","लौ का रंग","उत्सर्जन स्पेक्ट्रम","उत्सर्जन रेखा"],
    ex:{fireworks:["आतिशबाज़ी","आतिशबाजी","पटाखे","दिवाली"],street:["स्ट्रीट लाइट","सड़क की बत्ती","सोडियम लैंप","राजमार्ग"],stove:["गैस चूल्हा","गैस चूल्हे","चूल्हे","नारंगी लौ"],lab:["तार का लूप","बुन्सन","प्रयोगशाला"]},
    param:{P:["शक्ति"]},
    mli:["लिथियम"],mna:["सोडियम","नमक"],mk:["पोटैशियम","पोटेशियम"],mca:["कैल्शियम"],msr:["स्ट्रॉन्शियम","स्ट्रॉन्शियम"],mba:["बेरियम"],mcu:["ताँबा","तांबा","ताँबे","तांबे","कॉपर"],
    nm:["नैनोमीटर"],watt:["वाट"],rb:["ज्वाला परीक्षण","ज्वाला का रंग","लौ का रंग","आतिशबाज़ी","आतिशबाजी"]},
  te:{law:["జ్వాలా పరీక్ష","జ్వాల రంగు","జ్వాలా రంగు","మంట రంగు","ఉద్గార వర్ణపట"],
    ex:{fireworks:["బాణసంచా","దీపావళి","టపాసు"],street:["వీధి దీప","సోడియం దీప","రహదారి"],stove:["గ్యాస్ పొయ్యి","పొయ్యి","నారింజ మంట"],lab:["తీగ ఉచ్చు","బన్సెన్","ప్రయోగశాల"]},
    param:{P:["సామర్థ్య"]},
    mli:["లిథియం"],mna:["సోడియం","ఉప్పు"],mk:["పొటాషియం"],mca:["కాల్షియం"],msr:["స్ట్రాన్షియం"],mba:["బేరియం"],mcu:["రాగి"],
    nm:["నానోమీటర్"],watt:["వాట్"],rb:["జ్వాలా పరీక్ష","జ్వాల రంగు","జ్వాలా రంగు","బాణసంచా"]},
  ta:{law:["சுடர் சோதனை","சுடர் நிற","உமிழ்வு நிறமாலை","உமிழ்வுக் கோடு"],
    ex:{fireworks:["வாணவேடிக்கை","பட்டாசு","தீபாவளி"],street:["தெருவிளக்க","தெரு விளக்க","சோடியம் விளக்கு","நெடுஞ்சாலை"],stove:["எரிவாயு அடுப்பு","அடுப்பு","ஆரஞ்சு சுடர்"],lab:["கம்பி வளைய","பன்சன்","ஆய்வக"]},
    param:{P:["திறன்"]},
    mli:["லித்தியம்"],mna:["சோடியம்","உப்பு"],mk:["பொட்டாசியம்"],mca:["கால்சியம்"],msr:["ஸ்ட்ரான்சியம்"],mba:["பேரியம்"],mcu:["தாமிர","செம்பு"],
    nm:["நானோமீட்டர்"],watt:["வாட்"],rb:["சுடர் சோதனை","சுடர் நிற","வாணவேடிக்கை"]},
  kn:{law:["ಜ್ವಾಲಾ ಪರೀಕ್ಷೆ","ಜ್ವಾಲಾ ಬಣ್ಣ","ಜ್ವಾಲೆಯ ಬಣ್ಣ","ಉತ್ಸರ್ಜನ ರೋಹಿತ"],
    ex:{fireworks:["ಪಟಾಕಿ","ದೀಪಾವಳಿ","ಸಿಡಿಮದ್ದು"],street:["ಬೀದಿ ದೀಪ","ಸೋಡಿಯಂ ದೀಪ","ಹೆದ್ದಾರಿ"],stove:["ಗ್ಯಾಸ್ ಒಲೆ","ಒಲೆ","ಕಿತ್ತಳೆ ಜ್ವಾಲೆ"],lab:["ತಂತಿ ಕುಣಿಕೆ","ಬನ್ಸೆನ್","ಪ್ರಯೋಗಾಲಯ"]},
    param:{P:["ಸಾಮರ್ಥ್ಯ"]},
    mli:["ಲಿಥಿಯಂ"],mna:["ಸೋಡಿಯಂ","ಉಪ್ಪು"],mk:["ಪೊಟ್ಯಾಸಿಯಂ"],mca:["ಕ್ಯಾಲ್ಸಿಯಂ"],msr:["ಸ್ಟ್ರಾನ್ಶಿಯಂ"],mba:["ಬೇರಿಯಂ"],mcu:["ತಾಮ್ರ"],
    nm:["ನ್ಯಾನೋಮೀಟರ್"],watt:["ವ್ಯಾಟ್"],rb:["ಜ್ವಾಲಾ ಪರೀಕ್ಷೆ","ಜ್ವಾಲಾ ಬಣ್ಣ","ಜ್ವಾಲೆಯ ಬಣ್ಣ","ಪಟಾಕಿ"]}
}
});
})(window.TB);
