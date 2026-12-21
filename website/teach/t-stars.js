// Stars: Life Cycle, the Sun as a Star, the H-R Diagram, Making Elements, Light-years — STEM Arcade Teacher Board topic.
// One file = one topic, every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='stars', tx=TB.tr(ID);
// Main-sequence rules of thumb (masses in Suns): lifetime t ≈ 10 billion years × M^−2.5, brightness L ≈ M^3.5, surface ≈ 5800 K × M^0.5.
// Fate: below 8 Suns → red giant → planetary nebula → white dwarf; 8–25 → supernova → neutron star; above 25 → black hole.
const TAU=Math.PI*2, ST=['ms','giant','super','wd','ns','bh'];
function stage(M,a,t){ if(a<=t||M<0.5) return 'ms'; if(a<=t*1.12) return M<8?'giant':'super'; return M<8?'wd':M<25?'ns':'bh'; }
const scol=T=>T>20000?'#9bb0ff':T>10000?'#cad7ff':T>7000?'#f8f7ff':T>5500?'#fff4ea':T>4000?'#ffd2a1':'#ffad6f';
const sci=x=>{ if(!(x>0)) return '0'; const e=Math.floor(Math.log10(x)); if(e>-3&&e<5) return fmt(x,x<1?3:1); const m=x/Math.pow(10,e); return fmt(m,1)+' × 10'+String(e).replace('-','⁻').split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]||d).join(''); };
TB.topic({
id:ID, subj:'phy', tab:'earth', ord:18.3, short:'t ≈ 10 × M^−2.5',
hint:[],
route:[{kw:'st',s:12}],
formula:'t ≈ 10¹⁰ years × M^−2.5,   L ≈ M^3.5',
params:{ M:{l:'p.M',u:'',min:0.1,max:40,step:0.1}, a:{l:'p.a',u:'',min:0,max:14,step:0.01}, d:{l:'p.d',u:'',min:1,max:1000,step:1} },
examples:[
  {id:'sun',set:{M:1,a:4.6,d:1}},
  {id:'life',set:{M:1,a:11,d:100}},
  {id:'hr',set:{M:2,a:0.5,d:25}},
  {id:'elements',set:{M:20,a:0.01,d:640}},
  {id:'distance',set:{M:2,a:0.3,d:9}}
],
calc(p){ const M=clamp(+p.M||1,0.05,100), a=clamp(+p.a||0,0,20), d=clamp(+p.d||1,0.1,1e6);
  const t=10*Math.pow(M,-2.5), L=Math.pow(M,3.5), T=Math.max(2500,5800*Math.sqrt(M)), st=stage(M,a,t);
  return {M,a,d,t,L,T,st,fate:M<8?'wd':M<25?'ns':'bh',km:d*9.46,b:L/(d*d),core:M<8?2:7}; },
vals(p,r,ex){ return [[tx('p.M'),fmt(r.M,1)],[tx('v.t'),sci(r.t)],[tx('v.L'),sci(r.L)+' ×'],[tx('v.T'),fmt(r.T,0)+' K'],[tx('p.a'),fmt(r.a,2)],[tx('v.st'),tx('s.'+r.st)],[tx('v.fate'),tx('s.'+r.fate)],[tx('p.d'),fmt(r.d)+' · '+fmt(r.km,0)+' × 10¹² km']]; },
simple(p,r,ex){ const M=fmt(r.M,1), su=r.M===1?'Sun':'Suns', t=r.t<1?fmt(r.t*1000,r.t<0.01?1:0)+' million':fmt(r.t,1)+' billion', L=Math.abs(r.L-1)<0.05?'as bright as':r.L<1?'1/'+fmt(1/r.L,0)+' as bright as':fmt(r.L,r.L<10?1:0)+' times as bright as', a=fmt(r.a,2), d=fmt(r.d), id=ex.id, out=[];
  const col=r.T>20000?'blue':r.T>10000?'blue-white':r.T>7000?'white':r.T>5500?'yellow-white':r.T>4000?'orange':'red';
  const ag=r.a<0.005?'It has only just formed: its age':`Its age (${a} billion years)`, st=tx('s.'+r.st), fate=tx('s.'+r.fate);
  out.push({sun:`Our Sun is a <b>star</b>: a ball of hot gas. This star has a mass of ${M} ${su} (mass: how much matter it holds) and is ${a} billion years old.`,
    life:`Follow a star of ${M} ${su} (mass: how much matter it holds) through its life. Right now it is ${a} billion years old.`,
    hr:`Astronomers sort stars by colour and brightness. Here is a star of ${M} ${su} (mass: how much matter it holds), ${a} billion years old.`,
    elements:`A star of ${M} ${su} (mass: how much matter it holds) is cooking new elements (kinds of atoms) inside it. It is ${a} billion years old.`,
    distance:`You see a star of ${M} ${su} (mass: how much matter it holds) in the night sky. It is ${d} light-year${r.d===1?'':'s'} away (light-year: how far light goes in one year).`}[id]);
  out.push(id==='elements'?`In the hot centre, <b>fusion</b> squeezes small atoms together into bigger ones: hydrogen into helium, then carbon and oxygen. Only very heavy stars go on to iron.`
    :`In its hot centre, <b>fusion</b> joins hydrogen into helium and gives out the energy that makes it shine. Its <b>mass</b> decides its brightness, colour and life.`);
  out.push(`This star is about ${L} the Sun, with a ${col} surface of ${fmt(r.T,0)} K (kelvin; the Sun: 5800 K). Heavy stars burn fuel fast: it shines steadily for about <b>${t} years</b>.`);
  if(id==='distance') out.push(`Its light left it <b>${d} year${r.d===1?'':'s'} ago</b>: we see the star as it was then. Farther stars look dimmer: twice as far looks 4 times fainter.`);
  else out.push(r.st==='ms'?`${ag} is less than its steady life, so it is still a steady <b>${st}</b>. In the end it will become a ${fate}.`
    :r.st==='giant'||r.st==='super'?`${ag} is past its steady life: the fuel in the centre is running low, so it has swollen into a <b>${st}</b>. Next it will become a ${fate}.`
    :`${ag} is well past its steady life. The star has died and left a <b>${st}</b>.${r.st==='ns'||r.st==='bh'?(id==='elements'?' It exploded as a supernova, which threw its new elements into space.':' It ended in a huge explosion, a supernova.'):''}`);
  out.push(id==='distance'?`Try it: move the distance slider and watch the gold "light left" label change.`:`Try it: move the mass slider past 8, then past 25, and watch "how it will end" change.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{M:fmt(r.M,1),L:sci(r.L),T:fmt(r.T,0),t:sci(r.t),a:fmt(r.a,2),s:tx('s.'+r.st),d:fmt(r.d)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[tx('p.M')+': '+fmt(r.M,1),tx('v.st')+': '+tx('s.'+r.st)];
  sky(c,W,H,'#03041a','#0b0f33'); c.fillStyle='rgba(255,255,255,0.5)'; for(let i=0;i<40;i++){ c.beginPath(); c.arc((i*157)%620+6,(i*71)%520+10,1.1,0,TAU); c.fill(); }
  if(id==='sun'){
    const cx=280,cy=280; [[200,'#ff8f00'],[150,'#ffb300'],[70,'#fff176']].forEach(([R,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill(); });
    c.strokeStyle='rgba(255,111,0,0.6)'; c.lineWidth=2; for(let i=0;i<12;i++){ const a0=i*TAU/12+(fin?0:T*0.4); c.beginPath(); c.arc(cx+175*Math.cos(a0),cy+175*Math.sin(a0),12,0,TAU); c.stroke(); }
    let x=cx, y=cy; c.strokeStyle='#ffffff'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); const n=fin?60:Math.floor((T*20)%60)+2; for(let i=0;i<n;i++){ const a0=Math.sin(i*12.9898)*43758.5; x+=Math.cos(a0)*9; y+=Math.sin(a0)*9; c.lineTo(x,y); } c.stroke();
    label(c,tx('c.core'),cx,cy,THEME.ink,13); label(c,tx('c.rad'),cx,cy-110,THEME.ink,12); label(c,tx('c.conv'),cx,cy-180,THEME.ink,12);
    c.fillStyle='#3d8fd6'; c.beginPath(); c.arc(570,280,6,0,TAU); c.fill(); arrow(c,490,280,560,280,'#ffeb3b',null,3); label(c,tx('c.8min'),540,250,THEME.gold,12);
  } else if(id==='life'){
    const N=[['nebula',60,270],['proto',160,270],['ms',270,270],['giant',390,170],['pn',500,170],['wd',590,170],['super',390,380],['sn',500,380],['ns',590,340],['bh',590,440]];
    const hi=r.st==='ms'?'ms':r.st==='giant'?'giant':r.st==='super'?'super':r.st;
    [['nebula','proto'],['proto','ms'],['ms','giant'],['giant','pn'],['pn','wd'],['ms','super'],['super','sn'],['sn','ns'],['sn','bh']].forEach(([a0,b0])=>{ const A=N.find(n=>n[0]===a0), B=N.find(n=>n[0]===b0); arrow(c,A[1]+24,A[2],B[1]-24,B[2],THEME.muted,null,2); });
    N.forEach(([k,x,y])=>{ const R=k==='giant'?28:k==='super'?34:k==='wd'?8:k==='ns'?6:k==='nebula'?30:k==='sn'?26:16; const g=c.createRadialGradient(x,y,1,x,y,R);
      g.addColorStop(0,k==='bh'?'#000':k==='giant'||k==='super'?'#ffab91':k==='wd'||k==='ns'?'#e3f2fd':'#fff59d'); g.addColorStop(1,k==='nebula'||k==='pn'||k==='sn'?'rgba(206,147,216,0.1)':k==='bh'?'#000':'rgba(255,183,77,0.9)');
      c.fillStyle=g; c.beginPath(); c.arc(x,y,R+(k===hi&&!fin?Math.sin(T*3)*3:0),0,TAU); c.fill(); if(k==='bh'){ c.strokeStyle='#ff9800'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,22,6,0,0,TAU); c.stroke(); }
      if(k===hi){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(x,y,R+10,0,TAU); c.stroke(); } label(c,tx('s.'+k),x,y+R+18,k===hi?THEME.gold:THEME.ink,11); });
    label(c,tx('c.low'),470,110,THEME.ink,12); label(c,tx('c.high'),470,490,THEME.ink,12);
  } else if(id==='hr'){
    c.fillStyle=THEME.panel; rr(c,20,40,600,470,12); c.fill(); const X=Tk=>80+(Math.log10(40000)-Math.log10(clamp(Tk,2500,40000)))/(Math.log10(40000)-Math.log10(2500))*500, Y=L=>470-(Math.log10(clamp(L,1e-4,1e6))+4)/10*400;
    for(let i=0;i<60;i++){ const m=Math.pow(10,-1+i/59*2.6), Tk=Math.max(2500,5800*Math.sqrt(m)); c.fillStyle=scol(Tk); c.beginPath(); c.arc(X(Tk),Y(Math.pow(m,3.5)),3,0,TAU); c.fill(); }
    [[4000,200],[3800,1000],[4500,80]].forEach(([Tk,L])=>{ c.fillStyle='#ffab91'; c.beginPath(); c.arc(X(Tk),Y(L),6,0,TAU); c.fill(); }); [[12000,0.003],[9000,0.001]].forEach(([Tk,L])=>{ c.fillStyle='#e3f2fd'; c.beginPath(); c.arc(X(Tk),Y(L),3,0,TAU); c.fill(); });
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(X(5800),Y(1),6,0,TAU); c.fill(); label(c,tx('c.sun'),X(5800)+40,Y(1)+16,THEME.gold,12);
    const pul=fin?0:Math.sin(T*3)*2; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(r.T),Y(r.L),10+pul,0,TAU); c.stroke();
    label(c,tx('c.msq'),300,300,THEME.ink,12); label(c,tx('c.giants'),520,130,THEME.ink,12); label(c,tx('c.dwarfs'),200,450,THEME.ink,12);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.xax'),330,500,560); c.save(); c.translate(40,270); c.rotate(-Math.PI/2); c.fillText(tx('c.yax'),0,0,400); c.restore();
  } else if(id==='elements'){
    const cx=280,cy=280, Sh=[['H','#ef9a9a'],['He','#ffcc80'],['C','#fff59d'],['O','#c5e1a5'],['Ne','#80deea'],['Si','#90caf9'],['Fe','#b0bec5']], n=r.M<8?3:7, k=fin?n:clamp(Math.floor((t%7)/0.8)+1,1,n);
    for(let i=0;i<n;i++){ const R=220-i*28; c.fillStyle=i<k?Sh[i][1]:'rgba(255,255,255,0.08)'; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill(); if(i<k) label(c,Sh[i][0],cx+R-14,cy,'#263238',12); }
    label(c,tx(r.M<8?'c.small':'c.big'),cx,40,THEME.gold,13); label(c,tx('c.heavier'),cx,510,THEME.ink,12);
  } else { // distance
    const X=dd=>40+Math.log10(clamp(dd,1,1000))/3*560; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(40,300); c.lineTo(600,300); c.stroke();
    [[1,''],[10,''],[100,''],[1000,'']].forEach(([dd])=>{ c.fillStyle=THEME.muted; c.fillRect(X(dd)-1,292,2,16); c.font='700 11px '+CF; c.textAlign='center'; c.fillText(String(dd),X(dd),326); });
    [[4.24,'c.prox'],[8.6,'c.sirius'],[25,'c.vega'],[430,'c.polaris'],[640,'c.betel']].forEach(([dd,k],i)=>{ c.fillStyle='#fff59d'; c.beginPath(); c.arc(X(dd),300,5,0,TAU); c.fill(); label(c,tx(k),X(dd),i%2?350:250,THEME.ink,11); });
    const px=X(r.d); c.fillStyle=scol(r.T); c.beginPath(); c.arc(px,300,10,0,TAU); c.fill(); const f=fin?1:((T*0.25)%1); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(px+(40-px)*f,300,4,0,TAU); c.fill();
    c.fillStyle='#3d8fd6'; c.beginPath(); c.arc(40,300,8,0,TAU); c.fill(); label(c,tx('c.earth'),40,270,THEME.ink,12); label(c,tx('c.left',{d:fmt(r.d)}),320,170,THEME.gold,14); label(c,tx('c.lyax'),320,400,THEME.muted,12);
  }
  readout(c,RO,640,12);
  c.fillStyle=THEME.panel; rr(c,636,120,316,160,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center';
  c.fillText(tx('c.life',{t:sci(r.t)}),794,150,300); c.fillText(tx('c.bright',{L:sci(r.L)}),794,180,300); c.fillText(fmt(r.T,0)+' K',794,210,300); c.fillStyle=scol(r.T); c.beginPath(); c.arc(794,248,14,0,TAU); c.fill();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{M:fmt(r.M,1),a:fmt(r.a,2)}),steps:[`t ≈ 10 × ${fmt(r.M,1)}^−2.5 = ${sci(r.t)}`,`L ≈ ${fmt(r.M,1)}^3.5 = ${sci(r.L)}`,tx('s1c',{a:fmt(r.a,2),t:sci(r.t),s:tx('s.'+r.st)})],ans:tx('a1',{t:sci(r.t),L:sci(r.L),s:tx('s.'+r.st)})};
  const M2=pick([0.5,2,4,10]); const q2={q:tx('q2',{M:M2}),steps:['t ≈ 10 × M^−2.5',`10 × ${M2}^−2.5 = ${sci(10*Math.pow(M2,-2.5))}`],ans:tx('a2',{t:sci(10*Math.pow(M2,-2.5))})};
  const s3=pick([60,3600,86400]); const q3={q:tx('q3',{s:s3}),steps:[tx('s3a'),`600 000 000 × ${fmt(s3)} = ${sci(6e8*s3)}`],ans:sci(6e8*s3)+' '+tx('u.t')};
  const P=pick([['H','He'],['He','C'],['C','O'],['Si','Fe']]); const q4={q:tx('q4',{x:P[0]}),steps:[tx('s4a'),'H → He → C → O → Ne → Si → Fe'],ans:P[1]};
  return [cur,q2,q3,q4];
},
// "20 solar masses" / "20 times the Sun" → mass; "4.6 billion years" → age; "640 light-years" → distance
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind) return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim();
    if(/^(solar mass|times the (mass of the )?sun|masas solares|veces (la masa del )?sol|सौर द्रव्यमान|सूर्य से|సౌర ద్రవ్యరాశి|సూర్యుని|சூரிய நிறை|சூரியனை|ಸೌರ ದ್ರವ್ಯರಾಶಿ|ಸೂರ್ಯನ)/.test(a)){ setP('M',n.v); n.kind='used'; return; }
    if(/^(billion|mil millones|अरब|బిలియన్|பில்லியன்|ಶತಕೋಟಿ|ಬಿಲಿಯನ್)/.test(a)){ setP('a',n.v); n.kind='used'; return; }
    if(/^(light|años luz|प्रकाश वर्ष|కాంతి సంవత్సర|ஒளியாண்டு|ಜ್ಯೋತಿರ್ವರ್ಷ)/.test(a)){ setP('d',n.v); n.kind='used'; } }); },
tests:[
  ["en","the sun as a star: its core and layers, 4.6 billion years old","sun",{"a":4.6}],
  ["en","life cycle of a star: red giant and white dwarf, 1 solar mass at 11 billion years","life",{"M":1,"a":11}],
  ["en","h-r diagram: a star of 2 solar masses","hr",{"M":2}],
  ["en","stars make elements: nucleosynthesis in a 20 solar mass star, supernova","elements",{"M":20}],
  ["en","light-years: how far are the stars? a star 9 light-years away","distance",{"d":9}],
  ["es","ciclo de vida de una estrella de 10 masas solares: supernova","life",{"M":10}],
  ["hi","तारे का जीवन चक्र: लाल दानव और श्वेत वामन","life",{}],
  ["te","నక్షత్రాలు మూలకాలు తయారు చేస్తాయి: సూపర్‌నోవా","elements",{}],
  ["ta","சூரியன் ஒரு விண்மீன்: அதன் உட்கரு, வயது","sun",{}],
  ["kn","ನಕ್ಷತ್ರಗಳ ದೂರ: 100 ಜ್ಯೋತಿರ್ವರ್ಷ","distance",{"d":100}]
],
i18n:{
 en:{
  "name":"Stars: the Sun, Life Cycles & How Stars Make Elements",
  "fsub":"M = mass of a star in Suns; t = how long it shines steadily (main sequence); L = brightness compared with the Sun; big stars burn out much faster",
  "idea":"Stars are huge balls of hot gas held together by gravity. In the core, nuclear fusion turns hydrogen into helium and releases the energy that makes stars shine. A star's mass decides its colour, brightness, how long it lives and how it ends: as a white dwarf, a neutron star or a black hole. Stars also build the heavier elements, which supernovae scatter into space to make new stars, planets and us.",
  "p.M":"mass (Suns)","p.a":"age (billion years)","p.d":"distance (light-years)",
  "ex.sun":"☀️ The Sun is a star","ex.life":"🌟 Life cycle of a star","ex.hr":"📊 The H-R diagram","ex.elements":"⚛️ Stars make the elements","ex.distance":"🔭 Light-years & brightness",
  "v.t":"steady life (billion years)","v.L":"brightness vs the Sun","v.T":"surface temperature","v.st":"stage now","v.fate":"how it will end",
  "s.ms":"main-sequence star","s.giant":"red giant","s.super":"red supergiant","s.wd":"white dwarf","s.ns":"neutron star","s.bh":"black hole","s.nebula":"nebula","s.proto":"protostar","s.pn":"planetary nebula","s.sn":"supernova",
  "u.t":"tonnes",
  "t1":"A star of {M} Suns shines about {L} × as bright as the Sun, with a surface near {T} K, and stays steady for about {t} billion years. At {a} billion years it is a {s}. Light from {d} light-years away left it {d} years ago.",
  "t2.sun":"Why the Sun shines: in its core (about 15 million °C) hydrogen nuclei fuse into helium, turning a little mass into a lot of energy. The energy takes many thousands of years to work its way out, then only 8.3 minutes to reach Earth.",
  "t3.sun":"Ask: the Sun is 4.6 billion years old and halfway through its life. What will happen to it in about 5 billion years?",
  "t4.sun":"The Sun is an ordinary yellow star; it looks huge only because it is close. India's Aditya-L1 and NASA's Parker Solar Probe study its outer layers and solar wind.",
  "t2.life":"Life cycle: a cloud of gas and dust (nebula) collapses into a protostar; fusion starts and it shines steadily for most of its life. When hydrogen runs low it swells into a red giant. Small stars then puff off their outer layers and leave a white dwarf; massive ones explode as supernovae.",
  "t3.life":"Ask: why does a star 10 times heavier than the Sun live a thousand times shorter? (It burns its fuel far faster.)",
  "t4.life":"Subrahmanyan Chandrasekhar showed that a white dwarf cannot be heavier than about 1.4 Suns (the Chandrasekhar limit); he won the Nobel Prize in 1983.",
  "t2.hr":"The Hertzsprung–Russell diagram plots brightness against surface temperature. Most stars lie on a band, the main sequence, from cool dim red dwarfs to hot bright blue giants; red giants sit at the top right and white dwarfs at the bottom left.",
  "t3.hr":"Ask: a star is very bright but cool and red. Where is it on the diagram, and why must it be enormous?",
  "t4.hr":"A star's colour tells its temperature: red stars are about 3000 K, the yellow Sun 5800 K, blue-white stars over 10 000 K. Betelgeuse is red and Rigel is blue in the same constellation, Orion.",
  "t2.elements":"How elements are made: stars fuse hydrogen into helium, then helium into carbon and oxygen. Only massive stars go on to neon, silicon and iron, in shells like an onion. Elements heavier than iron are made mostly in supernovae and neutron-star collisions.",
  "t3.elements":"Ask: the iron in your blood and the calcium in your bones were made inside stars. How did they get to Earth?",
  "t4.elements":"The Big Bang made mainly hydrogen and helium; almost every other atom around us was made in stars. Astronomers read the elements in stars from the dark lines in their spectra.",
  "t2.distance":"Distances are measured in light-years: the distance light travels in a year, 9.46 × 10¹² km. When we look at a star 100 light-years away, we see light that left it 100 years ago.",
  "t3.distance":"Ask: two stars look equally bright. One is 10 light-years away and the other 100. Which one really gives out more light, and how many times more?",
  "t4.distance":"Brightness falls with the square of distance. Nearby stars are measured by parallax: their small shift against far stars as Earth goes round the Sun.",
  "q1":"On the board: a star of {M} Suns is {a} billion years old. How long will it shine steadily, how bright is it compared with the Sun, and what stage is it in?",
  "s1c":"Age {a} compared with a steady life of {t} → {s}","a1":"{t} billion years; {L} × the Sun; {s}",
  "q2":"About how long does a star of {M} Suns stay on the main sequence?",
  "a2":"about {t} billion years",
  "q3":"The Sun fuses about 600 million tonnes of hydrogen every second. How much does it fuse in {s} seconds?",
  "s3a":"Total = rate × time",
  "q4":"In a star's core, which element is made by fusing {x}?",
  "s4a":"Fusion builds heavier elements step by step","c.core":"core: fusion","c.rad":"radiative zone","c.conv":"convective zone","c.8min":"8.3 min to Earth",
  "c.low":"stars like the Sun","c.high":"stars over 8 Suns","c.sun":"Sun","c.msq":"main sequence","c.giants":"giants","c.dwarfs":"white dwarfs","c.xax":"hotter ← surface temperature → cooler","c.yax":"brightness",
  "c.small":"Sun-like star: H → He → C, O","c.big":"massive star: shells up to iron","c.heavier":"heavier than iron: supernovae",
  "c.prox":"Proxima","c.sirius":"Sirius","c.vega":"Vega","c.polaris":"Pole Star","c.betel":"Betelgeuse","c.earth":"Earth","c.left":"light left {d} years ago","c.lyax":"distance in light-years",
  "c.life":"steady life ≈ {t} billion years","c.bright":"≈ {L} × as bright as the Sun"
 },
 es:{
  "name":"Estrellas: el Sol, ciclos de vida y cómo las estrellas fabrican elementos",
  "fsub":"M = masa de una estrella en soles; t = cuánto tiempo brilla estable (secuencia principal); L = brillo comparado con el Sol; las estrellas grandes se agotan mucho antes",
  "idea":"Las estrellas son enormes bolas de gas caliente unidas por la gravedad. En el núcleo, la fusión nuclear convierte hidrógeno en helio y libera la energía que las hace brillar. La masa decide su color, su brillo, cuánto viven y cómo acaban: como enana blanca, estrella de neutrones o agujero negro. Las estrellas también forman los elementos más pesados, que las supernovas esparcen para formar nuevas estrellas, planetas y a nosotros.",
  "p.M":"masa (soles)","p.a":"edad (miles de millones de años)","p.d":"distancia (años luz)",
  "ex.sun":"☀️ El Sol es una estrella","ex.life":"🌟 Ciclo de vida de una estrella","ex.hr":"📊 El diagrama H-R","ex.elements":"⚛️ Las estrellas fabrican elementos","ex.distance":"🔭 Años luz y brillo",
  "v.t":"vida estable (miles de millones de años)","v.L":"brillo frente al Sol","v.T":"temperatura de la superficie","v.st":"etapa actual","v.fate":"cómo acabará",
  "s.ms":"estrella de secuencia principal","s.giant":"gigante roja","s.super":"supergigante roja","s.wd":"enana blanca","s.ns":"estrella de neutrones","s.bh":"agujero negro","s.nebula":"nebulosa","s.proto":"protoestrella","s.pn":"nebulosa planetaria","s.sn":"supernova",
  "u.t":"toneladas",
  "t1":"Una estrella de {M} soles brilla unas {L} × más que el Sol, con una superficie cerca de {T} K, y se mantiene estable unos {t} mil millones de años. A los {a} mil millones de años es una {s}. La luz que viene de {d} años luz salió hace {d} años.",
  "t2.sun":"Por qué brilla el Sol: en su núcleo (unos 15 millones de °C) los núcleos de hidrógeno se fusionan en helio y un poco de masa se convierte en mucha energía. Esa energía tarda miles de años en salir y luego solo 8,3 minutos en llegar a la Tierra.",
  "t3.sun":"Pregunta: el Sol tiene 4600 millones de años y está a mitad de su vida. ¿Qué le pasará dentro de unos 5000 millones de años?",
  "t4.sun":"El Sol es una estrella amarilla corriente; parece enorme solo porque está cerca. La Aditya-L1 de la India y la sonda Parker de la NASA estudian sus capas externas y el viento solar.",
  "t2.life":"Ciclo de vida: una nube de gas y polvo (nebulosa) colapsa en una protoestrella; empieza la fusión y brilla estable casi toda su vida. Cuando escasea el hidrógeno se hincha como gigante roja. Las estrellas pequeñas expulsan sus capas y dejan una enana blanca; las grandes explotan como supernovas.",
  "t3.life":"Pregunta: ¿por qué una estrella 10 veces más pesada que el Sol vive mil veces menos? (Quema su combustible mucho más deprisa.)",
  "t4.life":"Subrahmanyan Chandrasekhar demostró que una enana blanca no puede pesar más de unos 1,4 soles (el límite de Chandrasekhar); ganó el Nobel en 1983.",
  "t2.hr":"El diagrama de Hertzsprung–Russell enfrenta brillo y temperatura de la superficie. Casi todas las estrellas están en una banda, la secuencia principal, desde enanas rojas frías y débiles hasta gigantes azules calientes y brillantes; las gigantes rojas quedan arriba a la derecha y las enanas blancas abajo a la izquierda.",
  "t3.hr":"Pregunta: una estrella es muy brillante pero fría y roja. ¿Dónde está en el diagrama y por qué tiene que ser enorme?",
  "t4.hr":"El color dice la temperatura: las rojas tienen unos 3000 K, el Sol amarillo 5800 K, las blanco-azuladas más de 10 000 K. Betelgeuse es roja y Rigel azul en la misma constelación, Orión.",
  "t2.elements":"Cómo se forman los elementos: las estrellas fusionan hidrógeno en helio y luego helio en carbono y oxígeno. Solo las masivas siguen con neón, silicio y hierro, en capas como una cebolla. Los elementos más pesados que el hierro se forman sobre todo en supernovas y choques de estrellas de neutrones.",
  "t3.elements":"Pregunta: el hierro de tu sangre y el calcio de tus huesos se hicieron dentro de estrellas. ¿Cómo llegaron a la Tierra?",
  "t4.elements":"El Big Bang hizo sobre todo hidrógeno y helio; casi todos los demás átomos que nos rodean se hicieron en estrellas. Los astrónomos leen los elementos de una estrella en las líneas oscuras de su espectro.",
  "t2.distance":"Las distancias se miden en años luz: lo que recorre la luz en un año, 9,46 × 10¹² km. Al mirar una estrella a 100 años luz vemos luz que salió de ella hace 100 años.",
  "t3.distance":"Pregunta: dos estrellas se ven igual de brillantes. Una está a 10 años luz y la otra a 100. ¿Cuál emite de verdad más luz y cuántas veces más?",
  "t4.distance":"El brillo baja con el cuadrado de la distancia. Las estrellas cercanas se miden por paralaje: su pequeño desplazamiento frente a estrellas lejanas mientras la Tierra gira alrededor del Sol.",
  "q1":"En la pizarra: una estrella de {M} soles tiene {a} mil millones de años. ¿Cuánto tiempo brillará estable, cuánto brilla comparada con el Sol y en qué etapa está?",
  "s1c":"Edad {a} frente a una vida estable de {t} → {s}","a1":"{t} mil millones de años; {L} × el Sol; {s}",
  "q2":"¿Cuánto tiempo, aproximadamente, se queda en la secuencia principal una estrella de {M} soles?",
  "a2":"unos {t} mil millones de años",
  "q3":"El Sol fusiona unos 600 millones de toneladas de hidrógeno cada segundo. ¿Cuánto fusiona en {s} segundos?",
  "s3a":"Total = ritmo × tiempo",
  "q4":"En el núcleo de una estrella, ¿qué elemento se forma al fusionar {x}?",
  "s4a":"La fusión construye elementos más pesados paso a paso","c.core":"núcleo: fusión","c.rad":"zona radiativa","c.conv":"zona convectiva","c.8min":"8,3 min hasta la Tierra",
  "c.low":"estrellas como el Sol","c.high":"estrellas de más de 8 soles","c.sun":"Sol","c.msq":"secuencia principal","c.giants":"gigantes","c.dwarfs":"enanas blancas","c.xax":"más caliente ← temperatura → más fría","c.yax":"brillo",
  "c.small":"estrella como el Sol: H → He → C, O","c.big":"estrella masiva: capas hasta el hierro","c.heavier":"más pesados que el hierro: supernovas",
  "c.prox":"Próxima","c.sirius":"Sirio","c.vega":"Vega","c.polaris":"estrella Polar","c.betel":"Betelgeuse","c.earth":"Tierra","c.left":"la luz salió hace {d} años","c.lyax":"distancia en años luz",
  "c.life":"vida estable ≈ {t} mil millones de años","c.bright":"≈ {L} × más brillante que el Sol"
 },
 hi:{
  "name":"तारे: सूर्य, जीवन चक्र और तारे तत्व कैसे बनाते हैं",
  "fsub":"M = तारे का द्रव्यमान सूर्यों में; t = वह कितने समय तक स्थिर चमकता है (मुख्य अनुक्रम); L = सूर्य की तुलना में चमक; बड़े तारे बहुत जल्दी जल जाते हैं",
  "idea":"तारे गुरुत्व से बँधे गर्म गैस के विशाल गोले हैं। क्रोड में नाभिकीय संलयन हाइड्रोजन को हीलियम में बदलता है और वह ऊर्जा छोड़ता है जिससे तारे चमकते हैं। तारे का द्रव्यमान उसका रंग, चमक, आयु और अंत तय करता है: श्वेत वामन, न्यूट्रॉन तारा या कृष्ण विवर। तारे भारी तत्व भी बनाते हैं, जिन्हें सुपरनोवा अंतरिक्ष में बिखेरते हैं और उनसे नए तारे, ग्रह और हम बनते हैं।",
  "p.M":"द्रव्यमान (सूर्य)","p.a":"आयु (अरब वर्ष)","p.d":"दूरी (प्रकाश वर्ष)",
  "ex.sun":"☀️ सूर्य एक तारा है","ex.life":"🌟 तारे का जीवन चक्र","ex.hr":"📊 एच-आर आरेख","ex.elements":"⚛️ तारे तत्व बनाते हैं","ex.distance":"🔭 प्रकाश वर्ष और चमक",
  "v.t":"स्थिर जीवन (अरब वर्ष)","v.L":"सूर्य की तुलना में चमक","v.T":"सतह का ताप","v.st":"अभी की अवस्था","v.fate":"अंत कैसे होगा",
  "s.ms":"मुख्य अनुक्रम तारा","s.giant":"लाल दानव","s.super":"लाल महादानव","s.wd":"श्वेत वामन","s.ns":"न्यूट्रॉन तारा","s.bh":"कृष्ण विवर","s.nebula":"नीहारिका","s.proto":"आदि तारा","s.pn":"ग्रहीय नीहारिका","s.sn":"सुपरनोवा",
  "u.t":"टन",
  "t1":"{M} सूर्यों के द्रव्यमान वाला तारा सूर्य से लगभग {L} गुना चमकता है, उसकी सतह लगभग {T} K है, और वह लगभग {t} अरब वर्ष स्थिर रहता है। {a} अरब वर्ष की आयु पर वह {s} है। {d} प्रकाश वर्ष दूर से आया प्रकाश {d} वर्ष पहले चला था।",
  "t2.sun":"सूर्य क्यों चमकता है: उसके क्रोड (लगभग 1.5 करोड़ °C) में हाइड्रोजन नाभिक संलयित होकर हीलियम बनाते हैं, थोड़ा द्रव्यमान बहुत ऊर्जा में बदलता है। यह ऊर्जा बाहर निकलने में हज़ारों वर्ष लेती है, फिर पृथ्वी तक केवल 8.3 मिनट।",
  "t3.sun":"पूछिए: सूर्य 4.6 अरब वर्ष पुराना है और अपने जीवन के आधे में है। लगभग 5 अरब वर्ष बाद उसका क्या होगा?",
  "t4.sun":"सूर्य एक साधारण पीला तारा है; पास होने के कारण ही विशाल दिखता है। भारत का आदित्य-एल1 और नासा का पार्कर सोलर प्रोब उसकी बाहरी परतों और सौर पवन का अध्ययन करते हैं।",
  "t2.life":"जीवन चक्र: गैस और धूल का बादल (नीहारिका) सिकुड़कर आदि तारा बनता है; संलयन शुरू होता है और वह जीवन का अधिकांश भाग स्थिर चमकता है। हाइड्रोजन कम होने पर वह फूलकर लाल दानव बनता है। छोटे तारे बाहरी परतें छोड़कर श्वेत वामन रह जाते हैं; भारी तारे सुपरनोवा बनकर फटते हैं।",
  "t3.life":"पूछिए: सूर्य से 10 गुना भारी तारा हज़ार गुना कम क्यों जीता है? (वह अपना ईंधन बहुत तेज़ी से जलाता है।)",
  "t4.life":"सुब्रह्मण्यन चंद्रशेखर ने दिखाया कि श्वेत वामन लगभग 1.4 सूर्यों से भारी नहीं हो सकता (चंद्रशेखर सीमा); उन्हें 1983 में नोबेल पुरस्कार मिला।",
  "t2.hr":"हर्ट्ज़स्प्रंग–रसेल आरेख चमक को सतह के ताप के सामने दिखाता है। अधिकतर तारे एक पट्टी, मुख्य अनुक्रम, पर हैं: ठंडे धुँधले लाल वामनों से गर्म चमकीले नीले दानवों तक; लाल दानव ऊपर दाईं ओर और श्वेत वामन नीचे बाईं ओर हैं।",
  "t3.hr":"पूछिए: एक तारा बहुत चमकीला है पर ठंडा और लाल है। वह आरेख पर कहाँ है, और उसे विशाल क्यों होना चाहिए?",
  "t4.hr":"तारे का रंग उसका ताप बताता है: लाल तारे लगभग 3000 K, पीला सूर्य 5800 K, नीले-सफ़ेद तारे 10 000 K से अधिक। एक ही तारामंडल मृग (ओरायन) में आर्द्रा लाल और राजन्य नीला है।",
  "t2.elements":"तत्व कैसे बनते हैं: तारे हाइड्रोजन को हीलियम में, फिर हीलियम को कार्बन और ऑक्सीजन में संलयित करते हैं। केवल भारी तारे प्याज़ जैसी परतों में नियॉन, सिलिकॉन और लोहे तक जाते हैं। लोहे से भारी तत्व मुख्यतः सुपरनोवा और न्यूट्रॉन तारों की टक्करों में बनते हैं।",
  "t3.elements":"पूछिए: आपके रक्त का लोहा और हड्डियों का कैल्शियम तारों के भीतर बना। वे पृथ्वी तक कैसे पहुँचे?",
  "t4.elements":"महाविस्फोट ने मुख्यतः हाइड्रोजन और हीलियम बनाए; हमारे आसपास के लगभग सभी दूसरे परमाणु तारों में बने। खगोलविद तारों के स्पेक्ट्रम की काली रेखाओं से उनके तत्व पढ़ते हैं।",
  "t2.distance":"दूरियाँ प्रकाश वर्ष में मापी जाती हैं: प्रकाश द्वारा एक वर्ष में तय दूरी, 9.46 × 10¹² km। 100 प्रकाश वर्ष दूर का तारा देखने पर हम 100 वर्ष पहले चला प्रकाश देखते हैं।",
  "t3.distance":"पूछिए: दो तारे बराबर चमकीले दिखते हैं। एक 10 प्रकाश वर्ष दूर है और दूसरा 100। वास्तव में कौन अधिक प्रकाश देता है, और कितने गुना?",
  "t4.distance":"चमक दूरी के वर्ग के साथ घटती है। पास के तारों की दूरी लंबन से मापी जाती है: पृथ्वी के सूर्य की परिक्रमा करते समय दूर के तारों के सामने उनका छोटा खिसकाव।",
  "q1":"बोर्ड पर: {M} सूर्यों का तारा {a} अरब वर्ष पुराना है। वह कितने समय स्थिर चमकेगा, सूर्य की तुलना में कितना चमकीला है, और किस अवस्था में है?",
  "s1c":"आयु {a} बनाम स्थिर जीवन {t} → {s}","a1":"{t} अरब वर्ष; सूर्य का {L} गुना; {s}",
  "q2":"{M} सूर्यों का तारा लगभग कितने समय मुख्य अनुक्रम पर रहता है?",
  "a2":"लगभग {t} अरब वर्ष",
  "q3":"सूर्य हर सेकंड लगभग 60 करोड़ टन हाइड्रोजन का संलयन करता है। {s} सेकंड में कितना?",
  "s3a":"कुल = दर × समय",
  "q4":"तारे के क्रोड में {x} के संलयन से कौन-सा तत्व बनता है?",
  "s4a":"संलयन क़दम-दर-क़दम भारी तत्व बनाता है","c.core":"क्रोड: संलयन","c.rad":"विकिरण क्षेत्र","c.conv":"संवहन क्षेत्र","c.8min":"पृथ्वी तक 8.3 मिनट",
  "c.low":"सूर्य जैसे तारे","c.high":"8 सूर्यों से भारी तारे","c.sun":"सूर्य","c.msq":"मुख्य अनुक्रम","c.giants":"दानव तारे","c.dwarfs":"श्वेत वामन","c.xax":"अधिक गर्म ← सतह का ताप → ठंडा","c.yax":"चमक",
  "c.small":"सूर्य जैसा तारा: H → He → C, O","c.big":"भारी तारा: लोहे तक परतें","c.heavier":"लोहे से भारी: सुपरनोवा",
  "c.prox":"प्रॉक्सिमा","c.sirius":"लुब्धक","c.vega":"अभिजित","c.polaris":"ध्रुव तारा","c.betel":"आर्द्रा","c.earth":"पृथ्वी","c.left":"प्रकाश {d} वर्ष पहले चला","c.lyax":"प्रकाश वर्ष में दूरी",
  "c.life":"स्थिर जीवन ≈ {t} अरब वर्ष","c.bright":"सूर्य से ≈ {L} गुना चमकीला"
 },
 te:{
  "name":"నక్షత్రాలు: సూర్యుడు, జీవిత చక్రం, నక్షత్రాలు మూలకాలను ఎలా తయారు చేస్తాయి",
  "fsub":"M = నక్షత్ర ద్రవ్యరాశి సూర్యుల్లో; t = స్థిరంగా ప్రకాశించే కాలం (ప్రధాన శ్రేణి); L = సూర్యునితో పోలిస్తే కాంతి; పెద్ద నక్షత్రాలు చాలా త్వరగా ఖర్చవుతాయి",
  "idea":"నక్షత్రాలు గురుత్వంతో కలిసి ఉన్న వేడి వాయువు భారీ గోళాలు. కేంద్రకంలో కేంద్రక సంలీనం హైడ్రోజన్‌ను హీలియంగా మార్చి నక్షత్రాలు ప్రకాశించే శక్తిని విడుదల చేస్తుంది. ద్రవ్యరాశి నక్షత్రపు రంగు, కాంతి, ఆయుష్షు, ముగింపును నిర్ణయిస్తుంది: శ్వేత మరుగుజ్జు, న్యూట్రాన్ నక్షత్రం లేదా కృష్ణబిలం. నక్షత్రాలు బరువైన మూలకాలను కూడా తయారు చేస్తాయి; సూపర్‌నోవాలు వాటిని అంతరిక్షంలో చల్లుతాయి, వాటి నుండి కొత్త నక్షత్రాలు, గ్రహాలు, మనం ఏర్పడతాం.",
  "p.M":"ద్రవ్యరాశి (సూర్యులు)","p.a":"వయసు (బిలియన్ సంవత్సరాలు)","p.d":"దూరం (కాంతి సంవత్సరాలు)",
  "ex.sun":"☀️ సూర్యుడు ఒక నక్షత్రం","ex.life":"🌟 నక్షత్ర జీవిత చక్రం","ex.hr":"📊 హెచ్-ఆర్ చిత్రపటం","ex.elements":"⚛️ నక్షత్రాలు మూలకాలను తయారు చేస్తాయి","ex.distance":"🔭 కాంతి సంవత్సరాలు, ప్రకాశం",
  "v.t":"స్థిర జీవితం (బిలియన్ సంవత్సరాలు)","v.L":"సూర్యునితో పోలిస్తే కాంతి","v.T":"ఉపరితల ఉష్ణోగ్రత","v.st":"ప్రస్తుత దశ","v.fate":"ఎలా ముగుస్తుంది",
  "s.ms":"ప్రధాన శ్రేణి నక్షత్రం","s.giant":"ఎర్ర దిగ్గజం","s.super":"ఎర్ర మహాదిగ్గజం","s.wd":"శ్వేత మరుగుజ్జు","s.ns":"న్యూట్రాన్ నక్షత్రం","s.bh":"కృష్ణబిలం","s.nebula":"నీహారిక","s.proto":"పూర్వ నక్షత్రం","s.pn":"గ్రహ నీహారిక","s.sn":"సూపర్‌నోవా",
  "u.t":"టన్నులు",
  "t1":"{M} సూర్యుల ద్రవ్యరాశి నక్షత్రం సూర్యుని కంటే సుమారు {L} రెట్లు ప్రకాశిస్తుంది, ఉపరితలం సుమారు {T} K, సుమారు {t} బిలియన్ సంవత్సరాలు స్థిరంగా ఉంటుంది. {a} బిలియన్ సంవత్సరాల వయసులో అది {s}. {d} కాంతి సంవత్సరాల దూరం నుండి వచ్చే కాంతి {d} సంవత్సరాల క్రితం బయలుదేరింది.",
  "t2.sun":"సూర్యుడు ఎందుకు ప్రకాశిస్తాడు: అతని కేంద్రకంలో (సుమారు 1.5 కోట్ల °C) హైడ్రోజన్ కేంద్రకాలు సంలీనమై హీలియం అవుతాయి, కొంచెం ద్రవ్యరాశి చాలా శక్తిగా మారుతుంది. ఆ శక్తి బయటకు రావడానికి వేల సంవత్సరాలు, తర్వాత భూమికి కేవలం 8.3 నిమిషాలు.",
  "t3.sun":"అడగండి: సూర్యుని వయసు 4.6 బిలియన్ సంవత్సరాలు, జీవితంలో సగంలో ఉన్నాడు. సుమారు 5 బిలియన్ సంవత్సరాల తర్వాత ఏమవుతుంది?",
  "t4.sun":"సూర్యుడు సాధారణ పసుపు నక్షత్రం; దగ్గరగా ఉండటం వల్లే పెద్దగా కనిపిస్తాడు. భారత ఆదిత్య-ఎల్1, నాసా పార్కర్ సోలార్ ప్రోబ్ అతని బయటి పొరలు, సౌర పవనాన్ని అధ్యయనం చేస్తాయి.",
  "t2.life":"జీవిత చక్రం: వాయువు, ధూళి మేఘం (నీహారిక) కుంచించుకుని పూర్వ నక్షత్రమవుతుంది; సంలీనం మొదలై జీవితంలో ఎక్కువ భాగం స్థిరంగా ప్రకాశిస్తుంది. హైడ్రోజన్ తగ్గగానే ఉబ్బి ఎర్ర దిగ్గజమవుతుంది. చిన్న నక్షత్రాలు బయటి పొరలు వదిలి శ్వేత మరుగుజ్జుగా మిగులుతాయి; భారీవి సూపర్‌నోవాగా పేలుతాయి.",
  "t3.life":"అడగండి: సూర్యుని కంటే 10 రెట్లు బరువైన నక్షత్రం వెయ్యి రెట్లు తక్కువ కాలం ఎందుకు బతుకుతుంది? (అది ఇంధనాన్ని చాలా వేగంగా మండిస్తుంది.)",
  "t4.life":"శ్వేత మరుగుజ్జు సుమారు 1.4 సూర్యుల కంటే బరువు ఉండలేదని సుబ్రహ్మణ్యన్ చంద్రశేఖర్ చూపించారు (చంద్రశేఖర్ పరిమితి); 1983లో నోబెల్ బహుమతి పొందారు.",
  "t2.hr":"హెర్ట్జ్‌స్ప్రంగ్–రస్సెల్ చిత్రపటం కాంతిని ఉపరితల ఉష్ణోగ్రతకు ఎదురుగా చూపిస్తుంది. చాలా నక్షత్రాలు ఒక పట్టీపై, ప్రధాన శ్రేణిలో ఉంటాయి: చల్లని మసక ఎర్ర మరుగుజ్జుల నుండి వేడి ప్రకాశవంతమైన నీలి దిగ్గజాల వరకు; ఎర్ర దిగ్గజాలు పైన కుడివైపు, శ్వేత మరుగుజ్జులు కింద ఎడమవైపు.",
  "t3.hr":"అడగండి: ఒక నక్షత్రం చాలా ప్రకాశవంతం కానీ చల్లగా, ఎర్రగా ఉంది. చిత్రపటంలో అది ఎక్కడ? అది ఎందుకు భారీగా ఉండాలి?",
  "t4.hr":"నక్షత్రపు రంగు దాని ఉష్ణోగ్రత చెబుతుంది: ఎర్ర నక్షత్రాలు సుమారు 3000 K, పసుపు సూర్యుడు 5800 K, నీలి-తెలుపు నక్షత్రాలు 10 000 K పైన. ఒకే రాశి మృగశిరలో ఆర్ద్ర ఎరుపు, రైజెల్ నీలం.",
  "t2.elements":"మూలకాలు ఎలా తయారవుతాయి: నక్షత్రాలు హైడ్రోజన్‌ను హీలియంగా, తర్వాత హీలియంను కార్బన్, ఆక్సిజన్‌గా సంలీనం చేస్తాయి. భారీ నక్షత్రాలు మాత్రమే ఉల్లిపాయ పొరల్లా నియాన్, సిలికాన్, ఇనుము వరకు వెళ్తాయి. ఇనుము కంటే బరువైన మూలకాలు ఎక్కువగా సూపర్‌నోవాల్లో, న్యూట్రాన్ నక్షత్రాల ఢీకొనడంలో ఏర్పడతాయి.",
  "t3.elements":"అడగండి: మీ రక్తంలోని ఇనుము, ఎముకల్లోని కాల్షియం నక్షత్రాల లోపల తయారయ్యాయి. అవి భూమికి ఎలా వచ్చాయి?",
  "t4.elements":"మహావిస్ఫోటనం ముఖ్యంగా హైడ్రోజన్, హీలియంను తయారు చేసింది; మన చుట్టూ ఉన్న దాదాపు మిగతా అణువులన్నీ నక్షత్రాల్లో తయారయ్యాయి. ఖగోళ శాస్త్రవేత్తలు నక్షత్ర వర్ణపటంలోని నల్లని గీతల నుండి మూలకాలను చదువుతారు.",
  "t2.distance":"దూరాలను కాంతి సంవత్సరాల్లో కొలుస్తారు: కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరం, 9.46 × 10¹² km. 100 కాంతి సంవత్సరాల దూరంలోని నక్షత్రాన్ని చూస్తే 100 ఏళ్ల క్రితం బయలుదేరిన కాంతిని చూస్తాం.",
  "t3.distance":"అడగండి: రెండు నక్షత్రాలు ఒకేలా ప్రకాశిస్తున్నాయి. ఒకటి 10 కాంతి సంవత్సరాలు, మరొకటి 100 దూరం. నిజంగా ఏది ఎక్కువ కాంతి ఇస్తుంది, ఎన్ని రెట్లు?",
  "t4.distance":"ప్రకాశం దూరపు వర్గంతో తగ్గుతుంది. దగ్గరి నక్షత్రాల దూరాన్ని దృష్టిభ్రంశంతో కొలుస్తారు: భూమి సూర్యుని చుట్టూ తిరిగేటప్పుడు దూరపు నక్షత్రాల ఎదుట వాటి చిన్న జరుగుదల.",
  "q1":"బోర్డుపై: {M} సూర్యుల నక్షత్రం వయసు {a} బిలియన్ సంవత్సరాలు. ఎంత కాలం స్థిరంగా ప్రకాశిస్తుంది, సూర్యునితో పోలిస్తే ఎంత ప్రకాశవంతం, ఏ దశలో ఉంది?",
  "s1c":"వయసు {a} vs స్థిర జీవితం {t} → {s}","a1":"{t} బిలియన్ సంవత్సరాలు; సూర్యునికి {L} రెట్లు; {s}",
  "q2":"{M} సూర్యుల నక్షత్రం ప్రధాన శ్రేణిలో సుమారు ఎంత కాలం ఉంటుంది?",
  "a2":"సుమారు {t} బిలియన్ సంవత్సరాలు",
  "q3":"సూర్యుడు ప్రతి సెకనుకు సుమారు 60 కోట్ల టన్నుల హైడ్రోజన్ సంలీనం చేస్తాడు. {s} సెకన్లలో ఎంత?",
  "s3a":"మొత్తం = రేటు × కాలం",
  "q4":"నక్షత్ర కేంద్రకంలో {x} ను సంలీనం చేస్తే ఏ మూలకం తయారవుతుంది?",
  "s4a":"సంలీనం అంచెలంచెలుగా బరువైన మూలకాలను కడుతుంది","c.core":"కేంద్రకం: సంలీనం","c.rad":"వికిరణ మండలం","c.conv":"సంవహన మండలం","c.8min":"భూమికి 8.3 నిమిషాలు",
  "c.low":"సూర్యుని వంటి నక్షత్రాలు","c.high":"8 సూర్యుల కంటే బరువైనవి","c.sun":"సూర్యుడు","c.msq":"ప్రధాన శ్రేణి","c.giants":"దిగ్గజాలు","c.dwarfs":"శ్వేత మరుగుజ్జులు","c.xax":"ఎక్కువ వేడి ← ఉపరితల ఉష్ణోగ్రత → చల్లని","c.yax":"ప్రకాశం",
  "c.small":"సూర్యుని వంటిది: H → He → C, O","c.big":"భారీ నక్షత్రం: ఇనుము వరకు పొరలు","c.heavier":"ఇనుము కంటే బరువైనవి: సూపర్‌నోవా",
  "c.prox":"ప్రాక్సిమా","c.sirius":"లుబ్ధకుడు","c.vega":"అభిజిత్","c.polaris":"ధ్రువ నక్షత్రం","c.betel":"ఆర్ద్ర","c.earth":"భూమి","c.left":"కాంతి {d} ఏళ్ల క్రితం బయలుదేరింది","c.lyax":"కాంతి సంవత్సరాల్లో దూరం",
  "c.life":"స్థిర జీవితం ≈ {t} బిలియన్ సంవత్సరాలు","c.bright":"సూర్యుని కంటే ≈ {L} రెట్లు ప్రకాశం"
 },
 ta:{
  "name":"விண்மீன்கள்: சூரியன், வாழ்க்கைச் சுழற்சி, விண்மீன்கள் தனிமங்களை உருவாக்குவது",
  "fsub":"M = விண்மீனின் நிறை சூரியன்களில்; t = நிலையாக ஒளிரும் காலம் (முதன்மை வரிசை); L = சூரியனுடன் ஒப்பிட ஒளிர்வு; பெரிய விண்மீன்கள் மிக விரைவில் எரிந்து தீர்கின்றன",
  "idea":"விண்மீன்கள் ஈர்ப்பால் கட்டுண்ட சூடான வாயுவின் பெரும் கோளங்கள். உட்கருவில் அணுக்கரு இணைவு ஹைட்ரஜனை ஹீலியமாக்கி, விண்மீன்களை ஒளிரச் செய்யும் ஆற்றலை வெளியிடுகிறது. நிறையே விண்மீனின் நிறம், ஒளிர்வு, ஆயுள், முடிவைத் தீர்மானிக்கிறது: வெண்குறுமீன், நியூட்ரான் விண்மீன் அல்லது கருந்துளை. விண்மீன்கள் கனமான தனிமங்களையும் உருவாக்குகின்றன; மீவிண்மீன் வெடிப்புகள் அவற்றை விண்வெளியில் சிதறடித்து புதிய விண்மீன்கள், கோள்கள், நாம் உருவாகிறோம்.",
  "p.M":"நிறை (சூரியன்கள்)","p.a":"வயது (பில்லியன் ஆண்டுகள்)","p.d":"தொலைவு (ஒளியாண்டுகள்)",
  "ex.sun":"☀️ சூரியன் ஒரு விண்மீன்","ex.life":"🌟 விண்மீனின் வாழ்க்கைச் சுழற்சி","ex.hr":"📊 எச்-ஆர் வரைபடம்","ex.elements":"⚛️ விண்மீன்கள் தனிமங்களை உருவாக்குகின்றன","ex.distance":"🔭 ஒளியாண்டுகளும் ஒளிர்வும்",
  "v.t":"நிலையான வாழ்வு (பில்லியன் ஆண்டுகள்)","v.L":"சூரியனுடன் ஒப்பிட ஒளிர்வு","v.T":"மேற்பரப்பு வெப்பநிலை","v.st":"இப்போதைய நிலை","v.fate":"எப்படி முடியும்",
  "s.ms":"முதன்மை வரிசை விண்மீன்","s.giant":"செம்பெருமீன்","s.super":"செம் மீப்பெருமீன்","s.wd":"வெண்குறுமீன்","s.ns":"நியூட்ரான் விண்மீன்","s.bh":"கருந்துளை","s.nebula":"நெபுலா","s.proto":"முன்விண்மீன்","s.pn":"கோள் நெபுலா","s.sn":"மீவிண்மீன் வெடிப்பு",
  "u.t":"டன்",
  "t1":"{M} சூரியன் நிறையுள்ள விண்மீன் சூரியனைவிடச் சுமார் {L} மடங்கு ஒளிர்கிறது, மேற்பரப்பு சுமார் {T} K, சுமார் {t} பில்லியன் ஆண்டுகள் நிலையாக இருக்கிறது. {a} பில்லியன் ஆண்டு வயதில் அது ஒரு {s}. {d} ஒளியாண்டு தொலைவிலிருந்து வரும் ஒளி {d} ஆண்டுகளுக்கு முன் புறப்பட்டது.",
  "t2.sun":"சூரியன் ஏன் ஒளிர்கிறது: அதன் உட்கருவில் (சுமார் 1.5 கோடி °C) ஹைட்ரஜன் அணுக்கருக்கள் இணைந்து ஹீலியமாகின்றன; சிறிதளவு நிறை பெருமளவு ஆற்றலாகிறது. அந்த ஆற்றல் வெளியே வரப் பல ஆயிரம் ஆண்டுகள், பின் பூமிக்கு 8.3 நிமிடம் மட்டுமே.",
  "t3.sun":"கேளுங்கள்: சூரியனின் வயது 4.6 பில்லியன் ஆண்டுகள், வாழ்வின் பாதியில் உள்ளது. சுமார் 5 பில்லியன் ஆண்டுகளில் என்ன ஆகும்?",
  "t4.sun":"சூரியன் ஒரு சாதாரண மஞ்சள் விண்மீன்; அருகில் இருப்பதால்தான் பெரிதாகத் தெரிகிறது. இந்தியாவின் ஆதித்யா-எல்1, நாசாவின் பார்க்கர் சோலார் ப்ரோப் அதன் வெளி அடுக்குகளையும் சூரியக் காற்றையும் ஆய்கின்றன.",
  "t2.life":"வாழ்க்கைச் சுழற்சி: வாயு, தூசி மேகம் (நெபுலா) சுருங்கி முன்விண்மீனாகிறது; இணைவு தொடங்கி வாழ்வின் பெரும்பகுதி நிலையாக ஒளிர்கிறது. ஹைட்ரஜன் குறைந்ததும் வீங்கிச் செம்பெருமீனாகிறது. சிறிய விண்மீன்கள் வெளி அடுக்குகளை உதிர்த்து வெண்குறுமீனாக எஞ்சுகின்றன; பெரியவை மீவிண்மீனாக வெடிக்கின்றன.",
  "t3.life":"கேளுங்கள்: சூரியனைவிட 10 மடங்கு கனமான விண்மீன் ஏன் ஆயிரம் மடங்கு குறைவாக வாழ்கிறது? (அது தன் எரிபொருளை மிக வேகமாக எரிக்கிறது.)",
  "t4.life":"வெண்குறுமீன் சுமார் 1.4 சூரியன்களைவிடக் கனமாக இருக்க முடியாது என்று சுப்பிரமணியன் சந்திரசேகர் காட்டினார் (சந்திரசேகர் வரம்பு); 1983 இல் நோபல் பரிசு பெற்றார்.",
  "t2.hr":"ஹெர்ட்ஸ்பிரங்–ரஸ்ஸல் வரைபடம் ஒளிர்வை மேற்பரப்பு வெப்பநிலைக்கு எதிராகக் காட்டுகிறது. பெரும்பாலான விண்மீன்கள் முதன்மை வரிசை என்ற பட்டையில்: குளிர்ந்த மங்கலான செங்குறுமீன்கள் முதல் சூடான ஒளிரும் நீலப் பெருமீன்கள் வரை; செம்பெருமீன்கள் மேலே வலது, வெண்குறுமீன்கள் கீழே இடது.",
  "t3.hr":"கேளுங்கள்: ஒரு விண்மீன் மிக ஒளிர்கிறது, ஆனால் குளிர்ந்து சிவப்பாக உள்ளது. வரைபடத்தில் எங்கே? அது ஏன் மிகப் பெரியதாக இருக்க வேண்டும்?",
  "t4.hr":"நிறம் வெப்பநிலையைச் சொல்கிறது: சிவப்பு விண்மீன்கள் சுமார் 3000 K, மஞ்சள் சூரியன் 5800 K, நீல-வெள்ளை 10 000 K க்கு மேல். ஒரே மண்டலமான மிருகசீரிடத்தில் திருவாதிரை சிவப்பு, ரைஜல் நீலம்.",
  "t2.elements":"தனிமங்கள் எப்படி உருவாகின்றன: விண்மீன்கள் ஹைட்ரஜனை ஹீலியமாகவும், பின் ஹீலியத்தைக் கார்பன், ஆக்சிஜனாகவும் இணைக்கின்றன. கனமான விண்மீன்கள் மட்டுமே வெங்காய அடுக்குகள் போல நியான், சிலிக்கான், இரும்பு வரை செல்கின்றன. இரும்பைவிடக் கனமான தனிமங்கள் பெரும்பாலும் மீவிண்மீன் வெடிப்புகளிலும் நியூட்ரான் விண்மீன் மோதல்களிலும் உருவாகின்றன.",
  "t3.elements":"கேளுங்கள்: உங்கள் இரத்தத்தின் இரும்பும் எலும்பின் கால்சியமும் விண்மீன்களுக்குள் உருவானவை. அவை பூமிக்கு எப்படி வந்தன?",
  "t4.elements":"பெருவெடிப்பு முக்கியமாக ஹைட்ரஜனையும் ஹீலியத்தையும் உருவாக்கியது; நம்மைச் சுற்றியுள்ள கிட்டத்தட்ட மற்ற எல்லா அணுக்களும் விண்மீன்களில் உருவானவை. வானியலாளர்கள் விண்மீன் நிறமாலையின் கருப்புக் கோடுகளிலிருந்து தனிமங்களைப் படிக்கின்றனர்.",
  "t2.distance":"தொலைவுகள் ஒளியாண்டுகளில் அளக்கப்படுகின்றன: ஒளி ஓர் ஆண்டில் செல்லும் தொலைவு, 9.46 × 10¹² km. 100 ஒளியாண்டு தொலைவிலுள்ள விண்மீனைப் பார்க்கும்போது 100 ஆண்டுகளுக்கு முன் புறப்பட்ட ஒளியைப் பார்க்கிறோம்.",
  "t3.distance":"கேளுங்கள்: இரண்டு விண்மீன்கள் சம ஒளியுடன் தெரிகின்றன. ஒன்று 10 ஒளியாண்டு, மற்றொன்று 100 தொலைவு. உண்மையில் எது அதிக ஒளி தருகிறது, எத்தனை மடங்கு?",
  "t4.distance":"ஒளிர்வு தொலைவின் வர்க்கத்துடன் குறைகிறது. அருகிலுள்ள விண்மீன்களின் தொலைவு இடமாறு தோற்றத்தால் அளக்கப்படுகிறது: பூமி சூரியனைச் சுற்றும்போது தொலைதூர விண்மீன்களுக்கு எதிரே அவற்றின் சிறு நகர்வு.",
  "q1":"பலகையில்: {M} சூரியன் நிறையுள்ள விண்மீனின் வயது {a} பில்லியன் ஆண்டுகள். எவ்வளவு காலம் நிலையாக ஒளிரும், சூரியனுடன் ஒப்பிட எவ்வளவு ஒளிர்வு, எந்த நிலையில் உள்ளது?",
  "s1c":"வயது {a} எதிர் நிலையான வாழ்வு {t} → {s}","a1":"{t} பில்லியன் ஆண்டுகள்; சூரியனின் {L} மடங்கு; {s}",
  "q2":"{M} சூரியன் நிறையுள்ள விண்மீன் முதன்மை வரிசையில் சுமார் எவ்வளவு காலம் இருக்கும்?",
  "a2":"சுமார் {t} பில்லியன் ஆண்டுகள்",
  "q3":"சூரியன் ஒவ்வொரு வினாடியும் சுமார் 60 கோடி டன் ஹைட்ரஜனை இணைக்கிறது. {s} வினாடிகளில் எவ்வளவு?",
  "s3a":"மொத்தம் = வீதம் × காலம்",
  "q4":"விண்மீனின் உட்கருவில் {x} ஐ இணைத்தால் எந்தத் தனிமம் உருவாகும்?",
  "s4a":"இணைவு படிப்படியாகக் கனமான தனிமங்களை உருவாக்குகிறது","c.core":"உட்கரு: இணைவு","c.rad":"கதிர்வீச்சு மண்டலம்","c.conv":"வெப்பச்சலன மண்டலம்","c.8min":"பூமிக்கு 8.3 நிமிடம்",
  "c.low":"சூரியன் போன்ற விண்மீன்கள்","c.high":"8 சூரியன்களுக்கு மேல்","c.sun":"சூரியன்","c.msq":"முதன்மை வரிசை","c.giants":"பெருமீன்கள்","c.dwarfs":"வெண்குறுமீன்கள்","c.xax":"அதிகச் சூடு ← மேற்பரப்பு வெப்பநிலை → குளிர்","c.yax":"ஒளிர்வு",
  "c.small":"சூரியன் போன்றது: H → He → C, O","c.big":"கனமான விண்மீன்: இரும்பு வரை அடுக்குகள்","c.heavier":"இரும்பைவிடக் கனமானவை: மீவிண்மீன்",
  "c.prox":"ப்ராக்சிமா","c.sirius":"சிரியஸ்","c.vega":"அபிஜித்","c.polaris":"துருவ விண்மீன்","c.betel":"திருவாதிரை","c.earth":"பூமி","c.left":"ஒளி {d} ஆண்டுகளுக்கு முன் புறப்பட்டது","c.lyax":"ஒளியாண்டுகளில் தொலைவு",
  "c.life":"நிலையான வாழ்வு ≈ {t} பில்லியன் ஆண்டுகள்","c.bright":"சூரியனைவிட ≈ {L} மடங்கு ஒளிர்வு"
 },
 kn:{
  "name":"ನಕ್ಷತ್ರಗಳು: ಸೂರ್ಯ, ಜೀವನ ಚಕ್ರ, ನಕ್ಷತ್ರಗಳು ಧಾತುಗಳನ್ನು ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ",
  "fsub":"M = ನಕ್ಷತ್ರದ ದ್ರವ್ಯರಾಶಿ ಸೂರ್ಯಗಳಲ್ಲಿ; t = ಸ್ಥಿರವಾಗಿ ಹೊಳೆಯುವ ಅವಧಿ (ಮುಖ್ಯ ಅನುಕ್ರಮ); L = ಸೂರ್ಯನಿಗೆ ಹೋಲಿಸಿ ಪ್ರಕಾಶ; ದೊಡ್ಡ ನಕ್ಷತ್ರಗಳು ಬಹಳ ಬೇಗ ಉರಿದು ಮುಗಿಯುತ್ತವೆ",
  "idea":"ನಕ್ಷತ್ರಗಳು ಗುರುತ್ವದಿಂದ ಬಂಧಿತ ಬಿಸಿ ಅನಿಲದ ದೈತ್ಯ ಗೋಳಗಳು. ಕೇಂದ್ರದಲ್ಲಿ ಬೈಜಿಕ ಸಂಲಯನ ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಹೀಲಿಯಂ ಆಗಿಸಿ ನಕ್ಷತ್ರಗಳು ಹೊಳೆಯುವ ಶಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ದ್ರವ್ಯರಾಶಿ ನಕ್ಷತ್ರದ ಬಣ್ಣ, ಪ್ರಕಾಶ, ಆಯುಷ್ಯ ಮತ್ತು ಅಂತ್ಯವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: ಶ್ವೇತ ಕುಬ್ಜ, ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ ಅಥವಾ ಕಪ್ಪುಕುಳಿ. ನಕ್ಷತ್ರಗಳು ಭಾರವಾದ ಧಾತುಗಳನ್ನೂ ತಯಾರಿಸುತ್ತವೆ; ಸೂಪರ್‌ನೋವಾಗಳು ಅವನ್ನು ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ ಚೆಲ್ಲಿ ಹೊಸ ನಕ್ಷತ್ರ, ಗ್ರಹ ಮತ್ತು ನಾವು ಆಗುತ್ತೇವೆ.",
  "p.M":"ದ್ರವ್ಯರಾಶಿ (ಸೂರ್ಯಗಳು)","p.a":"ವಯಸ್ಸು (ಶತಕೋಟಿ ವರ್ಷ)","p.d":"ದೂರ (ಜ್ಯೋತಿರ್ವರ್ಷ)",
  "ex.sun":"☀️ ಸೂರ್ಯ ಒಂದು ನಕ್ಷತ್ರ","ex.life":"🌟 ನಕ್ಷತ್ರದ ಜೀವನ ಚಕ್ರ","ex.hr":"📊 ಎಚ್-ಆರ್ ಆಲೇಖ","ex.elements":"⚛️ ನಕ್ಷತ್ರಗಳು ಧಾತುಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ","ex.distance":"🔭 ಜ್ಯೋತಿರ್ವರ್ಷ ಮತ್ತು ಪ್ರಕಾಶ",
  "v.t":"ಸ್ಥಿರ ಜೀವನ (ಶತಕೋಟಿ ವರ್ಷ)","v.L":"ಸೂರ್ಯನಿಗೆ ಹೋಲಿಸಿ ಪ್ರಕಾಶ","v.T":"ಮೇಲ್ಮೈ ತಾಪ","v.st":"ಈಗಿನ ಹಂತ","v.fate":"ಅಂತ್ಯ ಹೇಗೆ",
  "s.ms":"ಮುಖ್ಯ ಅನುಕ್ರಮ ನಕ್ಷತ್ರ","s.giant":"ಕೆಂಪು ದೈತ್ಯ","s.super":"ಕೆಂಪು ಮಹಾದೈತ್ಯ","s.wd":"ಶ್ವೇತ ಕುಬ್ಜ","s.ns":"ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ","s.bh":"ಕಪ್ಪುಕುಳಿ","s.nebula":"ನೀಹಾರಿಕೆ","s.proto":"ಪೂರ್ವ ನಕ್ಷತ್ರ","s.pn":"ಗ್ರಹೀಯ ನೀಹಾರಿಕೆ","s.sn":"ಸೂಪರ್‌ನೋವಾ",
  "u.t":"ಟನ್",
  "t1":"{M} ಸೂರ್ಯಗಳ ದ್ರವ್ಯರಾಶಿಯ ನಕ್ಷತ್ರ ಸೂರ್ಯನಿಗಿಂತ ಸುಮಾರು {L} ಪಟ್ಟು ಹೊಳೆಯುತ್ತದೆ, ಮೇಲ್ಮೈ ಸುಮಾರು {T} K, ಸುಮಾರು {t} ಶತಕೋಟಿ ವರ್ಷ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ. {a} ಶತಕೋಟಿ ವರ್ಷ ವಯಸ್ಸಿನಲ್ಲಿ ಅದು {s}. {d} ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಿಂದ ಬರುವ ಬೆಳಕು {d} ವರ್ಷಗಳ ಹಿಂದೆ ಹೊರಟಿತು.",
  "t2.sun":"ಸೂರ್ಯ ಏಕೆ ಹೊಳೆಯುತ್ತಾನೆ: ಅವನ ಕೇಂದ್ರದಲ್ಲಿ (ಸುಮಾರು 1.5 ಕೋಟಿ °C) ಹೈಡ್ರೋಜನ್ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು ಸಂಲಯನಗೊಂಡು ಹೀಲಿಯಂ ಆಗುತ್ತವೆ, ಸ್ವಲ್ಪ ದ್ರವ್ಯರಾಶಿ ಬಹಳ ಶಕ್ತಿಯಾಗುತ್ತದೆ. ಆ ಶಕ್ತಿ ಹೊರಬರಲು ಸಾವಿರಾರು ವರ್ಷ, ನಂತರ ಭೂಮಿಗೆ ಕೇವಲ 8.3 ನಿಮಿಷ.",
  "t3.sun":"ಕೇಳಿ: ಸೂರ್ಯನ ವಯಸ್ಸು 4.6 ಶತಕೋಟಿ ವರ್ಷ, ಜೀವನದ ಅರ್ಧದಲ್ಲಿದ್ದಾನೆ. ಸುಮಾರು 5 ಶತಕೋಟಿ ವರ್ಷಗಳ ನಂತರ ಏನಾಗುತ್ತದೆ?",
  "t4.sun":"ಸೂರ್ಯ ಸಾಮಾನ್ಯ ಹಳದಿ ನಕ್ಷತ್ರ; ಹತ್ತಿರವಿರುವುದರಿಂದ ಮಾತ್ರ ದೊಡ್ಡದಾಗಿ ಕಾಣುತ್ತಾನೆ. ಭಾರತದ ಆದಿತ್ಯ-ಎಲ್1 ಮತ್ತು ನಾಸಾದ ಪಾರ್ಕರ್ ಸೋಲಾರ್ ಪ್ರೋಬ್ ಅವನ ಹೊರಪದರಗಳು ಮತ್ತು ಸೌರ ಮಾರುತವನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತವೆ.",
  "t2.life":"ಜೀವನ ಚಕ್ರ: ಅನಿಲ ಮತ್ತು ಧೂಳಿನ ಮೋಡ (ನೀಹಾರಿಕೆ) ಕುಸಿದು ಪೂರ್ವ ನಕ್ಷತ್ರವಾಗುತ್ತದೆ; ಸಂಲಯನ ಆರಂಭವಾಗಿ ಜೀವನದ ಹೆಚ್ಚಿನ ಭಾಗ ಸ್ಥಿರವಾಗಿ ಹೊಳೆಯುತ್ತದೆ. ಹೈಡ್ರೋಜನ್ ಕಡಿಮೆಯಾದಾಗ ಉಬ್ಬಿ ಕೆಂಪು ದೈತ್ಯವಾಗುತ್ತದೆ. ಸಣ್ಣ ನಕ್ಷತ್ರಗಳು ಹೊರಪದರ ಬಿಟ್ಟು ಶ್ವೇತ ಕುಬ್ಜವಾಗಿ ಉಳಿಯುತ್ತವೆ; ಭಾರೀ ನಕ್ಷತ್ರಗಳು ಸೂಪರ್‌ನೋವಾ ಆಗಿ ಸ್ಫೋಟಿಸುತ್ತವೆ.",
  "t3.life":"ಕೇಳಿ: ಸೂರ್ಯನಿಗಿಂತ 10 ಪಟ್ಟು ಭಾರವಾದ ನಕ್ಷತ್ರ ಸಾವಿರ ಪಟ್ಟು ಕಡಿಮೆ ಏಕೆ ಬದುಕುತ್ತದೆ? (ಅದು ಇಂಧನವನ್ನು ಬಹಳ ವೇಗವಾಗಿ ಉರಿಸುತ್ತದೆ.)",
  "t4.life":"ಶ್ವೇತ ಕುಬ್ಜ ಸುಮಾರು 1.4 ಸೂರ್ಯಗಳಿಗಿಂತ ಭಾರವಾಗಿರಲಾರದು ಎಂದು ಸುಬ್ರಹ್ಮಣ್ಯನ್ ಚಂದ್ರಶೇಖರ್ ತೋರಿಸಿದರು (ಚಂದ್ರಶೇಖರ್ ಮಿತಿ); 1983ರಲ್ಲಿ ನೊಬೆಲ್ ಪ್ರಶಸ್ತಿ ಪಡೆದರು.",
  "t2.hr":"ಹರ್ಟ್ಜ್‌ಸ್ಪ್ರಂಗ್–ರಸೆಲ್ ಆಲೇಖ ಪ್ರಕಾಶವನ್ನು ಮೇಲ್ಮೈ ತಾಪಕ್ಕೆ ಎದುರಾಗಿ ತೋರಿಸುತ್ತದೆ. ಹೆಚ್ಚಿನ ನಕ್ಷತ್ರಗಳು ಮುಖ್ಯ ಅನುಕ್ರಮ ಎಂಬ ಪಟ್ಟಿಯಲ್ಲಿವೆ: ತಂಪಾದ ಮಸುಕಾದ ಕೆಂಪು ಕುಬ್ಜಗಳಿಂದ ಬಿಸಿಯಾದ ಪ್ರಕಾಶಮಾನ ನೀಲಿ ದೈತ್ಯಗಳವರೆಗೆ; ಕೆಂಪು ದೈತ್ಯಗಳು ಮೇಲೆ ಬಲಕ್ಕೆ, ಶ್ವೇತ ಕುಬ್ಜಗಳು ಕೆಳಗೆ ಎಡಕ್ಕೆ.",
  "t3.hr":"ಕೇಳಿ: ಒಂದು ನಕ್ಷತ್ರ ಬಹಳ ಪ್ರಕಾಶಮಾನ ಆದರೆ ತಂಪು ಮತ್ತು ಕೆಂಪು. ಆಲೇಖದಲ್ಲಿ ಅದು ಎಲ್ಲಿದೆ? ಅದು ಏಕೆ ದೈತ್ಯವಾಗಿರಬೇಕು?",
  "t4.hr":"ಬಣ್ಣ ತಾಪವನ್ನು ಹೇಳುತ್ತದೆ: ಕೆಂಪು ನಕ್ಷತ್ರಗಳು ಸುಮಾರು 3000 K, ಹಳದಿ ಸೂರ್ಯ 5800 K, ನೀಲಿ-ಬಿಳಿ 10 000 K ಮೇಲೆ. ಒಂದೇ ನಕ್ಷತ್ರಪುಂಜ ಮೃಗಶಿರದಲ್ಲಿ ಆರ್ದ್ರಾ ಕೆಂಪು, ರೈಜೆಲ್ ನೀಲಿ.",
  "t2.elements":"ಧಾತುಗಳು ಹೇಗೆ ಆಗುತ್ತವೆ: ನಕ್ಷತ್ರಗಳು ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಹೀಲಿಯಂ ಆಗಿ, ನಂತರ ಹೀಲಿಯಂ ಅನ್ನು ಇಂಗಾಲ ಮತ್ತು ಆಮ್ಲಜನಕವಾಗಿ ಸಂಲಯಿಸುತ್ತವೆ. ಭಾರೀ ನಕ್ಷತ್ರಗಳು ಮಾತ್ರ ಈರುಳ್ಳಿಯ ಪದರಗಳಂತೆ ನಿಯಾನ್, ಸಿಲಿಕಾನ್, ಕಬ್ಬಿಣದವರೆಗೆ ಹೋಗುತ್ತವೆ. ಕಬ್ಬಿಣಕ್ಕಿಂತ ಭಾರವಾದ ಧಾತುಗಳು ಮುಖ್ಯವಾಗಿ ಸೂಪರ್‌ನೋವಾ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರಗಳ ಡಿಕ್ಕಿಯಲ್ಲಿ ಆಗುತ್ತವೆ.",
  "t3.elements":"ಕೇಳಿ: ನಿಮ್ಮ ರಕ್ತದ ಕಬ್ಬಿಣ ಮತ್ತು ಮೂಳೆಯ ಕ್ಯಾಲ್ಸಿಯಂ ನಕ್ಷತ್ರಗಳೊಳಗೆ ತಯಾರಾದವು. ಅವು ಭೂಮಿಗೆ ಹೇಗೆ ಬಂದವು?",
  "t4.elements":"ಮಹಾಸ್ಫೋಟ ಮುಖ್ಯವಾಗಿ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಹೀಲಿಯಂ ತಯಾರಿಸಿತು; ನಮ್ಮ ಸುತ್ತಲಿನ ಬಹುತೇಕ ಉಳಿದ ಎಲ್ಲ ಪರಮಾಣುಗಳು ನಕ್ಷತ್ರಗಳಲ್ಲಿ ಆದವು. ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞರು ನಕ್ಷತ್ರದ ರೋಹಿತದ ಕಪ್ಪು ಗೆರೆಗಳಿಂದ ಧಾತುಗಳನ್ನು ಓದುತ್ತಾರೆ.",
  "t2.distance":"ದೂರಗಳನ್ನು ಜ್ಯೋತಿರ್ವರ್ಷದಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ: ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಸಾಗುವ ದೂರ, 9.46 × 10¹² km. 100 ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದ ನಕ್ಷತ್ರ ನೋಡಿದಾಗ 100 ವರ್ಷಗಳ ಹಿಂದೆ ಹೊರಟ ಬೆಳಕನ್ನು ನೋಡುತ್ತೇವೆ.",
  "t3.distance":"ಕೇಳಿ: ಎರಡು ನಕ್ಷತ್ರಗಳು ಒಂದೇ ಪ್ರಕಾಶದಲ್ಲಿ ಕಾಣುತ್ತವೆ. ಒಂದು 10 ಜ್ಯೋತಿರ್ವರ್ಷ, ಇನ್ನೊಂದು 100 ದೂರ. ನಿಜವಾಗಿ ಯಾವುದು ಹೆಚ್ಚು ಬೆಳಕು ನೀಡುತ್ತದೆ, ಎಷ್ಟು ಪಟ್ಟು?",
  "t4.distance":"ಪ್ರಕಾಶ ದೂರದ ವರ್ಗದೊಂದಿಗೆ ಇಳಿಯುತ್ತದೆ. ಹತ್ತಿರದ ನಕ್ಷತ್ರಗಳ ದೂರವನ್ನು ದೃಷ್ಟಿಭೇದದಿಂದ ಅಳೆಯುತ್ತಾರೆ: ಭೂಮಿ ಸೂರ್ಯನನ್ನು ಸುತ್ತುವಾಗ ದೂರದ ನಕ್ಷತ್ರಗಳ ಎದುರು ಅವುಗಳ ಸಣ್ಣ ಸರಿತ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {M} ಸೂರ್ಯಗಳ ನಕ್ಷತ್ರದ ವಯಸ್ಸು {a} ಶತಕೋಟಿ ವರ್ಷ. ಎಷ್ಟು ಕಾಲ ಸ್ಥಿರವಾಗಿ ಹೊಳೆಯುತ್ತದೆ, ಸೂರ್ಯನಿಗೆ ಹೋಲಿಸಿ ಎಷ್ಟು ಪ್ರಕಾಶ, ಯಾವ ಹಂತದಲ್ಲಿದೆ?",
  "s1c":"ವಯಸ್ಸು {a} ಮತ್ತು ಸ್ಥಿರ ಜೀವನ {t} → {s}","a1":"{t} ಶತಕೋಟಿ ವರ್ಷ; ಸೂರ್ಯನ {L} ಪಟ್ಟು; {s}",
  "q2":"{M} ಸೂರ್ಯಗಳ ನಕ್ಷತ್ರ ಮುಖ್ಯ ಅನುಕ್ರಮದಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಕಾಲ ಇರುತ್ತದೆ?",
  "a2":"ಸುಮಾರು {t} ಶತಕೋಟಿ ವರ್ಷ",
  "q3":"ಸೂರ್ಯ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 60 ಕೋಟಿ ಟನ್ ಹೈಡ್ರೋಜನ್ ಸಂಲಯಿಸುತ್ತಾನೆ. {s} ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಎಷ್ಟು?",
  "s3a":"ಒಟ್ಟು = ದರ × ಕಾಲ",
  "q4":"ನಕ್ಷತ್ರದ ಕೇಂದ್ರದಲ್ಲಿ {x} ಅನ್ನು ಸಂಲಯಿಸಿದರೆ ಯಾವ ಧಾತು ಆಗುತ್ತದೆ?",
  "s4a":"ಸಂಲಯನ ಹಂತಹಂತವಾಗಿ ಭಾರವಾದ ಧಾತುಗಳನ್ನು ಕಟ್ಟುತ್ತದೆ","c.core":"ಕೇಂದ್ರ: ಸಂಲಯನ","c.rad":"ವಿಕಿರಣ ವಲಯ","c.conv":"ಸಂವಹನ ವಲಯ","c.8min":"ಭೂಮಿಗೆ 8.3 ನಿಮಿಷ",
  "c.low":"ಸೂರ್ಯನಂತಹ ನಕ್ಷತ್ರಗಳು","c.high":"8 ಸೂರ್ಯಗಳಿಗಿಂತ ಭಾರವಾದವು","c.sun":"ಸೂರ್ಯ","c.msq":"ಮುಖ್ಯ ಅನುಕ್ರಮ","c.giants":"ದೈತ್ಯಗಳು","c.dwarfs":"ಶ್ವೇತ ಕುಬ್ಜಗಳು","c.xax":"ಹೆಚ್ಚು ಬಿಸಿ ← ಮೇಲ್ಮೈ ತಾಪ → ತಂಪು","c.yax":"ಪ್ರಕಾಶ",
  "c.small":"ಸೂರ್ಯನಂತಹದು: H → He → C, O","c.big":"ಭಾರೀ ನಕ್ಷತ್ರ: ಕಬ್ಬಿಣದವರೆಗೆ ಪದರಗಳು","c.heavier":"ಕಬ್ಬಿಣಕ್ಕಿಂತ ಭಾರ: ಸೂಪರ್‌ನೋವಾ",
  "c.prox":"ಪ್ರಾಕ್ಸಿಮಾ","c.sirius":"ವ್ಯಾಧ","c.vega":"ಅಭಿಜಿತ್","c.polaris":"ಧ್ರುವ ನಕ್ಷತ್ರ","c.betel":"ಆರ್ದ್ರಾ","c.earth":"ಭೂಮಿ","c.left":"ಬೆಳಕು {d} ವರ್ಷಗಳ ಹಿಂದೆ ಹೊರಟಿತು","c.lyax":"ಜ್ಯೋತಿರ್ವರ್ಷದಲ್ಲಿ ದೂರ",
  "c.life":"ಸ್ಥಿರ ಜೀವನ ≈ {t} ಶತಕೋಟಿ ವರ್ಷ","c.bright":"ಸೂರ್ಯನಿಗಿಂತ ≈ {L} ಪಟ್ಟು ಪ್ರಕಾಶ"
 }
},
kw:{
  en:{law:["life cycle of a star","star life cycle","stars","red giant","white dwarf","supernova","neutron star","black hole","h-r diagram","hertzsprung","nucleosynthesis","sun as a star","stellar"],
    ex:{sun:["sun as a star","sun is a star","fusion in the sun","sun's core","solar fusion"],life:["life cycle","red giant","white dwarf","neutron star","black hole","nebula","protostar"],hr:["h-r diagram","hr diagram","hertzsprung","main sequence","star colour","star color"],
      elements:["nucleosynthesis","make elements","stars make","star stuff","elements are made"],distance:["light-years away","light years away","how far are the stars","nearest star","star brightness"]},
    param:{M:["mass"]},st:["life cycle of a star","star life cycle","red giant","white dwarf","supernova","neutron star","black hole","h-r diagram","hr diagram","nucleosynthesis","sun as a star","sun is a star","stars make","how far are the stars","light-years away","light years away"]},
  es:{law:["ciclo de vida de una estrella","estrellas","gigante roja","enana blanca","supernova","estrella de neutrones","agujero negro","diagrama h-r","nucleosíntesis"],
    ex:{sun:["el sol es una estrella","fusión en el sol"],life:["ciclo de vida","gigante roja","enana blanca","nebulosa"],hr:["diagrama h-r","secuencia principal","color de las estrellas"],elements:["nucleosíntesis","fabrican elementos"],distance:["años luz de distancia","estrella más cercana","brillo de las estrellas"]},
    st:["ciclo de vida de una estrella","gigante roja","enana blanca","supernova","agujero negro","diagrama h-r","nucleosíntesis","el sol es una estrella"]},
  hi:{law:["तारे का जीवन चक्र","तारों का जीवन","लाल दानव","श्वेत वामन","सुपरनोवा","न्यूट्रॉन तारा","कृष्ण विवर","ब्लैक होल","एच-आर आरेख","तारे तत्व","सूर्य एक तारा"],
    ex:{sun:["सूर्य एक तारा","सूर्य में संलयन"],life:["जीवन चक्र","लाल दानव","श्वेत वामन","नीहारिका"],hr:["एच-आर आरेख","मुख्य अनुक्रम"],elements:["तारे तत्व","तत्व बनाते"],distance:["प्रकाश वर्ष दूर","तारों की दूरी","निकटतम तारा"]},
    st:["तारे का जीवन चक्र","लाल दानव","श्वेत वामन","सुपरनोवा","कृष्ण विवर","सूर्य एक तारा","तारे तत्व"]},
  te:{law:["నక్షత్ర జీవిత చక్ర","నక్షత్రాలు","ఎర్ర దిగ్గజ","శ్వేత మరుగుజ్జు","సూపర్‌నోవా","న్యూట్రాన్ నక్షత్ర","కృష్ణబిల","హెచ్-ఆర్","సూర్యుడు ఒక నక్షత్ర"],
    ex:{sun:["సూర్యుడు ఒక నక్షత్ర","సూర్యునిలో సంలీన"],life:["జీవిత చక్ర","ఎర్ర దిగ్గజ","శ్వేత మరుగుజ్జు","నీహారిక"],hr:["హెచ్-ఆర్","ప్రధాన శ్రేణి"],elements:["మూలకాలు తయారు","మూలకాలను తయారు"],distance:["కాంతి సంవత్సరాల దూర","నక్షత్రాల దూర"]},
    st:["నక్షత్ర జీవిత చక్ర","ఎర్ర దిగ్గజ","శ్వేత మరుగుజ్జు","సూపర్‌నోవా","కృష్ణబిల","సూర్యుడు ఒక నక్షత్ర","మూలకాలు తయారు"]},
  ta:{law:["விண்மீனின் வாழ்க்கைச் சுழற்சி","விண்மீன்கள்","செம்பெருமீன்","வெண்குறுமீன்","மீவிண்மீன்","நியூட்ரான் விண்மீன்","கருந்துளை","எச்-ஆர்","சூரியன் ஒரு விண்மீன்"],
    ex:{sun:["சூரியன் ஒரு விண்மீன்","அணுக்கரு இணைவு"],life:["வாழ்க்கைச் சுழற்சி","செம்பெருமீன்","வெண்குறுமீன்","நெபுலா"],hr:["எச்-ஆர்","முதன்மை வரிசை"],elements:["தனிமங்களை உருவாக்கு"],distance:["ஒளியாண்டு தொலைவ","விண்மீன்களின் தொலைவு"]},
    st:["விண்மீனின் வாழ்க்கைச் சுழற்சி","செம்பெருமீன்","வெண்குறுமீன்","மீவிண்மீன்","கருந்துளை","சூரியன் ஒரு விண்மீன்"]},
  kn:{law:["ನಕ್ಷತ್ರದ ಜೀವನ ಚಕ್ರ","ನಕ್ಷತ್ರಗಳು","ಕೆಂಪು ದೈತ್ಯ","ಶ್ವೇತ ಕುಬ್ಜ","ಸೂಪರ್‌ನೋವಾ","ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ","ಕಪ್ಪುಕುಳಿ","ಎಚ್-ಆರ್","ಸೂರ್ಯ ಒಂದು ನಕ್ಷತ್ರ"],
    ex:{sun:["ಸೂರ್ಯ ಒಂದು ನಕ್ಷತ್ರ","ಸಂಲಯನ"],life:["ಜೀವನ ಚಕ್ರ","ಕೆಂಪು ದೈತ್ಯ","ಶ್ವೇತ ಕುಬ್ಜ","ನೀಹಾರಿಕೆ"],hr:["ಎಚ್-ಆರ್","ಮುಖ್ಯ ಅನುಕ್ರಮ"],elements:["ಧಾತುಗಳನ್ನು ತಯಾರಿಸು"],distance:["ನಕ್ಷತ್ರಗಳ ದೂರ","ಜ್ಯೋತಿರ್ವರ್ಷ"]},
    st:["ನಕ್ಷತ್ರದ ಜೀವನ ಚಕ್ರ","ಕೆಂಪು ದೈತ್ಯ","ಶ್ವೇತ ಕುಬ್ಜ","ಸೂಪರ್‌ನೋವಾ","ಕಪ್ಪುಕುಳಿ","ಸೂರ್ಯ ಒಂದು ನಕ್ಷತ್ರ","ನಕ್ಷತ್ರಗಳ ದೂರ"]}
}
});
})(window.TB);
