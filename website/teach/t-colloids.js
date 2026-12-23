// Colloids & the Tyndall Effect — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='colloids', tx=TB.tr(ID);
// size classes: true solution < 1 nm · colloid 1–1000 nm · suspension > 1000 nm; Rayleigh scattering ∝ d⁶ / λ⁴ (small particles)
const num=(v,d)=>isFinite(+v)?+v:d;
const cls=d=>d<1?'sol':d<=1000?'col':'sus';
const hue=l=>'hsl('+Math.round(clamp(270*(700-l)/300,0,270))+',100%,60%)';
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
TB.topic({
id:ID, subj:'chem', ord:56, short:"1 nm < d < 1000 nm",
hint:[],
route:[{re:'colloid|coloid|tyndall|emulsion|emulsión|aerosol|true solution|disolución verdadera|light scattering|scattering of light|dispersión de la luz|rayleigh', kw:'cd', s:10},{re:'\\d\\s*(nm|µm|μm)(?![a-z])[\\s\\S]*\\d\\s*nm(?![a-z])|(µm|μm|nm)[\\s\\S]*(light|luz|wavelength|ஒளி|प्रकाश|కాంతి|ಬೆಳಕು)', s:8}],   // beats states of matter, separation and pollution
formula:'1 nm < d < 1000 nm · I ∝ d⁶ ÷ λ⁴',
params:{ d:{l:'p.d',u:'nm',min:0.1,max:5000,step:0.1}, l:{l:'p.l',u:'nm',min:400,max:700,step:5} },
examples:[
  {id:'milk',set:{d:300,l:550},tint:'rgba(255,253,231,0.35)'},
  {id:'fog',set:{d:900,l:580},tint:'rgba(176,190,197,0.35)'},
  {id:'jelly',set:{d:50,l:530},tint:'rgba(229,57,53,0.28)'},
  {id:'dust',set:{d:500,l:450},tint:'rgba(255,255,255,0.04)'}
],
calc(p){ const d=clamp(num(p.d,1),0.01,1e6), l=clamp(num(p.l,550),300,800), k=cls(d); return {d,l,k,ty:k!=='sol',pass:k!=='sus',settle:k==='sus',rb:Math.pow(700/l,4)}; },
vals(p,r,ex){ return [[tx('v.k'),tx('k.'+r.k)],[tx('v.ty'),tx(r.ty?'w.yes':'w.no')],[tx('v.pass'),tx(r.pass?'w.pass':'w.stay')],[tx('v.settle'),tx(r.settle?'w.yes':'w.no')],[tx('v.rb'),'× '+fmt(r.rb,2)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=fmt(r.d), l=fmt(r.l), col=r.l<450?'violet':r.l<495?'blue':r.l<570?'green':r.l<590?'yellow':r.l<620?'orange':'red', out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); colour names are keys too ("sw.c_red" …).
  out.push(S('ex_'+(['milk','fog','jelly','dust'].includes(ex.id)?ex.id:'milk'))+' '+S('board',{d,col:S('c_'+col),l}));
  out.push(S('idea'));
  out.push(S(r.k,{d}));
  out.push(r.l>=699.5?S('red'):S('scat',{l,x:fmt(r.rb,2)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1.'+r.k,{d:fmt(r.d)}),tx('t2',{l:fmt(r.l),r:fmt(r.rb,2)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), beam=hue(r.l);
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,420,370,14); c.fill(); rr(c,734,16,210,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const cone=(x,y,len,w,a)=>{ c.globalAlpha=a; c.fillStyle=beam; c.beginPath(); c.moveTo(x,y-4); c.lineTo(x+len,y-w); c.lineTo(x+len,y+w); c.lineTo(x,y+4); c.closePath(); c.fill(); c.globalAlpha=1; };
  const show=r.ty?(r.k==='col'?0.45:0.3):0.04;
  // the everyday setting
  if(ex.id==='milk'){ c.fillStyle='rgba(255,255,255,0.25)'; rr(c,120,120,90,170,8); c.fill(); c.fillStyle='rgba(255,253,231,0.85)'; c.fillRect(124,150,82,136);
    c.fillStyle='#607d8b'; rr(c,30,190,56,24,6); c.fill(); cone(86,202,190,26,show*g); label(c,tx('c.milk'),151,350,THEME.ink,15); }
  else if(ex.id==='fog'){ c.fillStyle='#263238'; c.fillRect(24,260,254,50); c.fillStyle='#fdd835'; for(let k=0;k<4;k++) c.fillRect(40+k*64,283,30,4);
    c.fillStyle='#c62828'; rr(c,36,214,96,40,10); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(58,256,10,0,7); c.fill(); c.beginPath(); c.arc(112,256,10,0,7); c.fill();
    cone(132,232,140,40,show*g); for(let k=0;k<6;k++){ c.fillStyle='rgba(207,216,220,0.25)'; c.beginPath(); c.arc(((k*53+t*15)%260)+20,120+(k%3)*30,40,0,7); c.fill(); } label(c,tx('c.fog'),151,350,THEME.ink,15); }
  else if(ex.id==='jelly'){ c.fillStyle='#e0e0e0'; c.beginPath(); c.ellipse(170,280,80,20,0,0,7); c.fill(); c.fillStyle='rgba(229,57,53,0.75)'; c.beginPath(); c.moveTo(110,276); c.lineTo(122,190); c.lineTo(218,190); c.lineTo(230,276); c.closePath(); c.fill();
    c.fillStyle='#607d8b'; rr(c,26,206,56,24,6); c.fill(); cone(82,218,170,16,show*g); label(c,tx('c.jelly'),151,350,THEME.ink,15); }
  else { c.fillStyle='#3e2723'; c.fillRect(24,40,254,290); c.fillStyle='#fff59d'; c.fillRect(40,60,60,80); c.globalAlpha=show*g*0.9; c.fillStyle=beam; c.beginPath(); c.moveTo(40,60); c.lineTo(100,60); c.lineTo(270,320); c.lineTo(170,320); c.closePath(); c.fill(); c.globalAlpha=1;
    for(let k=0;k<18;k++){ const s=(t*0.05+k*0.137)%1; c.fillStyle='rgba(255,255,255,'+(r.ty?0.9:0.15)+')'; c.beginPath(); c.arc(80+s*150+8*Math.sin(t+k),80+s*230,2,0,7); c.fill(); } label(c,tx('c.dust'),151,350,THEME.ink,15); }
  // the beam through the mixture: particles sized by d, scattered light shows the path
  label(c,tx('c.beam'),510,36,THEME.ink,15);
  c.fillStyle=ex.tint||'rgba(255,255,255,0.1)'; rr(c,340,80,340,240,10); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=3; rr(c,340,80,340,240,10); c.stroke();
  c.fillStyle='#607d8b'; rr(c,306,186,34,28,6); c.fill();
  const reach=340+340*g; c.globalAlpha=show; c.fillStyle=beam; c.fillRect(340,186,reach-340,28); c.globalAlpha=1;
  c.strokeStyle=beam; c.lineWidth=2; c.beginPath(); c.moveTo(340,200); c.lineTo(reach,200); c.stroke();
  const rad=clamp(1+2.2*Math.log10(r.d+1),1.2,13), n=r.k==='sus'?26:34;
  for(let k=0;k<n;k++){ const x0=352+((k*97)%316), y0=92+((k*53)%216), jig=r.k==='sus'?0.5:3, fall=r.settle?(t>=999?1:clamp((t%8)/6,0,1)):0;
    const x=x0+jig*Math.sin(t*3+k*1.7), y=y0+(310-rad-y0)*fall+jig*Math.cos(t*2.6+k);
    const lit=r.ty&&Math.abs(y-200)<16&&x<reach; c.fillStyle=lit?beam:THEME.muted; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); }
  label(c,tx(r.ty?'c.seen':'c.unseen'),510,346,r.ty?THEME.good:THEME.muted,14);
  // the size scale (log): 0.1 nm … 10 000 nm
  label(c,tx('c.scale'),839,36,THEME.ink,15);
  const Y=v=>340-270*(clamp(Math.log10(v),-1,4)+1)/5;
  [[0.1,1,'#4fc3f7','k.sol'],[1,1000,'#81c784','k.col'],[1000,10000,'#ffb74d','k.sus']].forEach(([a,b,col,k])=>{ c.fillStyle=col; c.fillRect(756,Y(b),30,Y(a)-Y(b));
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx(k),794,(Y(a)+Y(b))/2,146); });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.fillText('1 nm',752,Y(1),60); c.fillText('1000 nm',752,Y(1000),60); c.textAlign='center';
  const my=Y(r.d); c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(790,my); c.lineTo(802,my-8); c.lineTo(802,my+8); c.fill(); c.fillRect(750,my-1.5,40,3);
  label(c,fmt(r.d)+' nm',839,366,THEME.gold,15);
  // cards
  const cards=[[tx('v.k'),tx('k.'+r.k)],[tx('v.ty'),tx(r.ty?'w.yes':'w.no')],[tx('v.pass'),tx(r.pass?'w.pass':'w.stay')],[tx('v.rb'),'× '+fmt(r.rb,2)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='900 22px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d),l:fmt(r.l)}),
    steps:[tx('s1a'),tx('s1b',{d:fmt(r.d),k:tx('k.'+r.k)}),`(700 ÷ ${fmt(r.l)})⁴ = ${fmt(r.rb,2)}`],ans:tx('a1',{k:tx('k.'+r.k),t:tx(r.ty?'w.yes':'w.no'),r:fmt(r.rb,2)})};
  const um=pick([0.0005,0.05,0.2,5,20]), d2=um*1000;
  const q2={q:tx('q2',{u:um}),steps:[`d = ${um} µm × 1000 = ${fmt(d2)} nm`,tx('s1a')],ans:tx('k.'+cls(d2))};
  const L=pick([[400,600],[450,700],[400,700],[500,700]]), rr3=Math.pow(L[1]/L[0],4);
  const q3={q:tx('q3',{a:L[0],b:L[1]}),steps:['I ∝ 1 ÷ λ⁴',`(${L[1]} ÷ ${L[0]})⁴ = ${fmt(rr3,2)}`],ans:'× '+fmt(rr3,2)};
  const f=pick([2,3,0.5,10]), f6=Math.pow(f,6);
  const q4={q:tx('q4',{f}),steps:['I ∝ d⁶',`${f}⁶ = ${fmt(f6,4)}`],ans:'× '+fmt(f6,4)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, low=x.raw.toLowerCase();
  const col=[['blue',450],['green',530],['red',680],['yellow',580],['violet',410]].find(([k])=>x.has(q,KW[k]||[]));
  nums.forEach(n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''), b=low.slice(Math.max(0,n.at-28),n.at);
    const um=/^(µm|μm|um|micro)/.test(a)||(KW.micro||[]).some(w=>a.startsWith(w)), nm=/^nm/.test(a)||(KW.nano||[]).some(w=>a.startsWith(w));
    if(!n.kind&&(nm||um)){ const v=n.v*(um?1000:1), lw=(KW.lw||[]).some(w=>b.includes(w));
      if(lw&&!um) setP('l',v); else setP('d',v); n.kind='used'; } });
  if(col&&!nums.some(n=>n.kind==='used'&&n.v>=380&&n.v<=720)) setP('l',col[1],tx('p.l')+' ≈ '+col[1]+' nm'); },
tests:[
  ["en","milk: fat droplets 300 nm, torch light wavelength 550 nm","milk",{"d":300,"l":550}],
  ["en","fog in car headlights: droplets of 0.9 µm, light 580 nm","fog",{"d":900,"l":580}],
  ["en","jelly is a gel colloid with 50 nm particles, green light","jelly",{"d":50,"l":530}],
  ["en","sunlight beam in a dusty room: Tyndall effect with 500 nm dust, blue light","dust",{"d":500,"l":450}],
  ["es","leche: gotas de grasa de 300 nm, luz de 550 nm","milk",{"d":300,"l":550}],
  ["es","haz de sol en una habitación polvorienta: efecto Tyndall, polvo de 500 nm, luz azul","dust",{"d":500,"l":450}],
  ["hi","दूध एक कोलॉइड: वसा की बूँदें 300 nm, प्रकाश 550 nm","milk",{"d":300,"l":550}],
  ["hi","धूल भरे कमरे में सूर्य की किरण: टिंडल प्रभाव, धूल 500 nm, नीला प्रकाश","dust",{"d":500,"l":450}],
  ["te","కారు హెడ్‌లైట్లలో పొగమంచు: బిందువులు 0.9 µm, కాంతి 580 nm","fog",{"d":900,"l":580}],
  ["te","జెల్లీ ఒక కొల్లాయిడ్: కణాలు 50 nm, ఆకుపచ్చ కాంతి","jelly",{"d":50,"l":530}],
  ["ta","பால் ஒரு கூழ்மம்: கொழுப்புத் துளிகள் 300 nm, ஒளி 550 nm","milk",{"d":300,"l":550}],
  ["ta","கார் முகப்பு விளக்கில் மூடுபனி: துளிகள் 0.9 µm, ஒளி 580 nm","fog",{"d":900,"l":580}],
  ["kn","ಜೆಲ್ಲಿ ಒಂದು ಕಲಿಲ: ಕಣಗಳು 50 nm, ಹಸಿರು ಬೆಳಕು","jelly",{"d":50,"l":530}],
  ["kn","ಧೂಳಿನ ಕೋಣೆಯಲ್ಲಿ ಸೂರ್ಯನ ಕಿರಣ: ಟಿಂಡಾಲ್ ಪರಿಣಾಮ, ಧೂಳು 500 nm, ನೀಲಿ ಬೆಳಕು","dust",{"d":500,"l":450}]
],
i18n:{
 en:{
   "sw.ex_milk":"A torch shines into a glass of milk.","sw.ex_fog":"Car headlights shine into fog.","sw.ex_jelly":"A torch shines through a bowl of jelly.","sw.ex_dust":"Sunlight shines into a dusty room.","sw.board":"On the board the tiny particles are {d} nm across (nanometres: a nanometre is a millionth of a millimetre), and the light is {col}, with a wavelength of {l} nm.","sw.c_violet":"violet","sw.c_blue":"blue","sw.c_green":"green","sw.c_yellow":"yellow","sw.c_orange":"orange","sw.c_red":"red","sw.idea":"Mixtures are sorted by particle size: under 1 nm is a <b>true solution</b>, 1 to 1000 nm is a <b>colloid</b>, over 1000 nm is a <b>suspension</b>. Colloid particles are too small to see or to sink, but big enough to bounce light sideways (<b>scatter</b> it).","sw.sol":"{d} nm is under 1 nm, so this is a <b>true solution</b> (like salt water): the light goes straight through and the beam cannot be seen.","sw.col":"{d} nm is between 1 and 1000 nm, so this is a <b>colloid</b>: the beam glows as it passes through, the particles slip through filter paper, and they never settle.","sw.sus":"{d} nm is over 1000 nm, so this is a <b>suspension</b> (like muddy water): it looks cloudy, filter paper catches the particles, and they sink if left to stand.","sw.red":"This is red light, the colour that scatters least.","sw.scat":"Shorter waves scatter more: {l} nm light scatters <b>{x} times</b> as strongly as red light (700 nm). That is why blue scatters most and the sky looks blue.","sw.try":"Try it: drag the particle size below 1 nm and watch the beam vanish, then above 1000 nm to make a suspension.",
  "name":"Colloids & the Tyndall Effect",
  "fsub":"particle size d decides the mixture: true solution below 1 nm, colloid 1–1000 nm, suspension above 1000 nm; small particles scatter short (blue) light most",
  "idea":"In a colloid, tiny particles of one substance are spread through another. They are too small to see or to settle, and they pass through filter paper, but they are big enough to scatter light, so a beam shining through a colloid becomes visible: the Tyndall effect. A true solution lets the beam pass unseen; a suspension is cloudy and settles.",
  "p.d":"particle size d","p.l":"wavelength of the light λ",
  "ex.milk":"🥛 Torch beam through milk","ex.fog":"🚗 Car headlights in fog","ex.jelly":"🍮 Light through jelly","ex.dust":"🌞 Sunbeam in a dusty room",
  "k.sol":"true solution","k.col":"colloid","k.sus":"suspension",
  "w.yes":"yes","w.no":"no","w.pass":"passes through","w.stay":"stays on the paper",
  "v.k":"type of mixture","v.ty":"beam visible (Tyndall)","v.pass":"filter paper","v.settle":"settles on standing","v.rb":"scattering vs red light",
  "t1.sol":"Particles of {d} nm are single molecules or ions: a true solution. The light passes straight through and the beam cannot be seen.",
  "t1.col":"Particles of {d} nm: a colloid (1–1000 nm). Too small to see or to settle, but big enough to scatter light, so the path of the beam glows: the Tyndall effect.",
  "t1.sus":"Particles of {d} nm are bigger than 1000 nm: a suspension. It looks cloudy, the particles settle on standing and filter paper catches them.",
  "t2":"Light of {l} nm is scattered {r} times as strongly as red light of 700 nm, because scattering goes as 1/λ⁴: blue light scatters most.",
  "t3":"Ask: salt water and very dilute milk both look clear. How can you tell them apart? (Shine a torch through each: only the milk, a colloid, shows the beam.)",
  "t4.milk":"Milk is an emulsion: droplets of fat spread through water. They scatter all colours, so milk looks white, and a torch beam inside it is easy to see.",
  "t4.fog":"Fog is an aerosol: water droplets in air. Headlight beams scatter off the droplets, so high beam mostly lights up the fog; low beams or fog lamps work better.",
  "t4.jelly":"Jelly is a gel: a network of gelatin holds the water. Shine a torch through it and the beam path shows, while through plain water it does not.",
  "t4.dust":"Dust and smoke particles scatter sunlight, so a sunbeam in a room becomes a visible shaft. The same scattering by air makes the sky look blue.",
  "c.milk":"milk + torch","c.fog":"headlights in fog","c.jelly":"jelly + torch","c.dust":"sunbeam in a room",
  "c.beam":"the beam through the mixture","c.seen":"beam visible","c.unseen":"beam not visible","c.scale":"particle size",
  "q1":"On the board: particles of {d} nm, light of {l} nm. What type of mixture is it, does it show the Tyndall effect, and how much more does this light scatter than red light (700 nm)?",
  "s1a":"below 1 nm: true solution · 1–1000 nm: colloid · above 1000 nm: suspension",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · Tyndall effect: {t} · × {r}",
  "q2":"Particles in a mixture are {u} µm across. Is it a true solution, a colloid or a suspension?",
  "q3":"How many times more strongly is light of {a} nm scattered than light of {b} nm by tiny particles?",
  "q4":"Tiny particles grow so that their diameter is multiplied by {f}. By what factor does the light each one scatters change?"
 },
 es:{
   "sw.ex_milk":"Una linterna ilumina un vaso de leche.","sw.ex_fog":"Los faros de un coche iluminan la niebla.","sw.ex_jelly":"Una linterna ilumina un cuenco de gelatina.","sw.ex_dust":"La luz del sol entra en una habitación con polvo.","sw.board":"En la pizarra, las partículas diminutas miden {d} nm (nanómetros: un nanómetro es una millonésima de milímetro), y la luz es {col}, con una longitud de onda de {l} nm.","sw.c_violet":"violeta","sw.c_blue":"azul","sw.c_green":"verde","sw.c_yellow":"amarilla","sw.c_orange":"naranja","sw.c_red":"roja","sw.idea":"Las mezclas se ordenan por el tamaño de partícula: bajo 1 nm es una <b>disolución verdadera</b>, de 1 a 1000 nm es un <b>coloide</b>, sobre 1000 nm es una <b>suspensión</b>. Las partículas de un coloide son demasiado pequeñas para verlas o para que se hundan, pero lo bastante grandes para desviar la luz hacia los lados (<b>dispersarla</b>).","sw.sol":"{d} nm es menos de 1 nm, así que es una <b>disolución verdadera</b> (como el agua con sal): la luz pasa recta y el haz no se ve.","sw.col":"{d} nm está entre 1 y 1000 nm, así que es un <b>coloide</b>: el haz brilla al atravesarlo, las partículas pasan por el papel de filtro y nunca se asientan.","sw.sus":"{d} nm es más de 1000 nm, así que es una <b>suspensión</b> (como el agua con barro): se ve turbia, el papel de filtro atrapa las partículas y se hunden si se deja reposar.","sw.red":"Esta es luz roja, el color que menos se dispersa.","sw.scat":"Las ondas más cortas se dispersan más: la luz de {l} nm se dispersa <b>{x} veces</b> más que la luz roja (700 nm). Por eso el azul se dispersa más y el cielo se ve azul.","sw.try":"Pruébalo: lleva el tamaño de partícula por debajo de 1 nm y mira cómo desaparece el haz; luego por encima de 1000 nm para hacer una suspensión.",
  "name":"Coloides y efecto Tyndall",
  "fsub":"el tamaño de partícula d decide la mezcla: disolución verdadera bajo 1 nm, coloide 1–1000 nm, suspensión sobre 1000 nm; las partículas pequeñas dispersan más la luz corta (azul)",
  "idea":"En un coloide, partículas diminutas de una sustancia están repartidas en otra. Son demasiado pequeñas para verlas o para sedimentar y atraviesan el papel de filtro, pero dispersan la luz: un haz que cruza un coloide se ve. Es el efecto Tyndall. Una disolución verdadera deja pasar el haz sin verse; una suspensión es turbia y sedimenta.",
  "p.d":"tamaño de partícula d","p.l":"longitud de onda de la luz λ",
  "ex.milk":"🥛 Linterna a través de la leche","ex.fog":"🚗 Faros del coche en la niebla","ex.jelly":"🍮 Luz a través de gelatina","ex.dust":"🌞 Rayo de sol en un cuarto con polvo",
  "k.sol":"disolución verdadera","k.col":"coloide","k.sus":"suspensión",
  "w.yes":"sí","w.no":"no","w.pass":"lo atraviesa","w.stay":"queda en el papel",
  "v.k":"tipo de mezcla","v.ty":"haz visible (Tyndall)","v.pass":"papel de filtro","v.settle":"sedimenta en reposo","v.rb":"dispersión frente a luz roja",
  "t1.sol":"Partículas de {d} nm son moléculas o iones sueltos: una disolución verdadera. La luz pasa recta y el haz no se ve.",
  "t1.col":"Partículas de {d} nm: un coloide (1–1000 nm). Demasiado pequeñas para verlas o sedimentar, pero lo bastante grandes para dispersar la luz: el camino del haz brilla. Es el efecto Tyndall.",
  "t1.sus":"Partículas de {d} nm son mayores de 1000 nm: una suspensión. Se ve turbia, las partículas sedimentan en reposo y el papel de filtro las retiene.",
  "t2":"La luz de {l} nm se dispersa {r} veces más que la luz roja de 700 nm, porque la dispersión va como 1/λ⁴: la luz azul es la que más se dispersa.",
  "t3":"Pregunta: el agua con sal y la leche muy diluida parecen transparentes. ¿Cómo distinguirlas? (Con una linterna: solo la leche, que es un coloide, muestra el haz.)",
  "t4.milk":"La leche es una emulsión: gotitas de grasa repartidas en agua. Dispersan todos los colores, por eso es blanca y el haz de una linterna se ve muy bien dentro.",
  "t4.fog":"La niebla es un aerosol: gotitas de agua en el aire. Los faros se dispersan en las gotas: las luces largas iluminan sobre todo la niebla; las cortas o antiniebla funcionan mejor.",
  "t4.jelly":"La gelatina es un gel: una red de proteína retiene el agua. Con una linterna se ve el camino del haz; en agua sola, no.",
  "t4.dust":"El polvo y el humo dispersan la luz del sol: un rayo en un cuarto se ve como una columna. La misma dispersión en el aire hace que el cielo se vea azul.",
  "c.milk":"leche + linterna","c.fog":"faros en la niebla","c.jelly":"gelatina + linterna","c.dust":"rayo de sol en un cuarto",
  "c.beam":"el haz a través de la mezcla","c.seen":"haz visible","c.unseen":"haz invisible","c.scale":"tamaño de partícula",
  "q1":"En la pizarra: partículas de {d} nm, luz de {l} nm. ¿Qué tipo de mezcla es, muestra efecto Tyndall y cuánto más se dispersa esta luz que la roja (700 nm)?",
  "s1a":"bajo 1 nm: disolución verdadera · 1–1000 nm: coloide · sobre 1000 nm: suspensión",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · efecto Tyndall: {t} · × {r}",
  "q2":"Las partículas de una mezcla miden {u} µm. ¿Es una disolución verdadera, un coloide o una suspensión?",
  "q3":"¿Cuántas veces más dispersan las partículas diminutas la luz de {a} nm que la de {b} nm?",
  "q4":"Unas partículas diminutas crecen y su diámetro se multiplica por {f}. ¿Por qué factor cambia la luz que dispersa cada una?"
 },
 hi:{
   "sw.ex_milk":"एक टॉर्च दूध के गिलास में रोशनी डालती है।","sw.ex_fog":"कार की हेडलाइट कोहरे में रोशनी डालती हैं।","sw.ex_jelly":"एक टॉर्च जेली के कटोरे के आर-पार रोशनी डालती है।","sw.ex_dust":"धूप एक धूल भरे कमरे में आती है।","sw.board":"बोर्ड पर छोटे कणों का आकार {d} nm है (नैनोमीटर: एक नैनोमीटर मिलीमीटर का दस लाखवाँ भाग है), और प्रकाश {col} है, जिसकी तरंगदैर्ध्य {l} nm है।","sw.c_violet":"बैंगनी","sw.c_blue":"नीला","sw.c_green":"हरा","sw.c_yellow":"पीला","sw.c_orange":"नारंगी","sw.c_red":"लाल","sw.idea":"मिश्रणों को कणों के आकार से बाँटा जाता है: 1 nm से कम <b>वास्तविक विलयन</b>, 1 से 1000 nm <b>कोलॉइड</b>, 1000 nm से अधिक <b>निलंबन</b>। कोलॉइड के कण इतने छोटे हैं कि न दिखते हैं न डूबते हैं, पर इतने बड़े हैं कि प्रकाश को बग़ल में मोड़ दें (<b>प्रकीर्णित</b> करें)।","sw.sol":"{d} nm, 1 nm से कम है, इसलिए यह <b>वास्तविक विलयन</b> है (नमक के पानी जैसा): प्रकाश सीधा निकल जाता है और किरण-पुंज नहीं दिखता।","sw.col":"{d} nm, 1 और 1000 nm के बीच है, इसलिए यह <b>कोलॉइड</b> है: किरण-पुंज गुज़रते समय चमकता है, कण फ़िल्टर पेपर से निकल जाते हैं, और कभी नीचे नहीं बैठते।","sw.sus":"{d} nm, 1000 nm से अधिक है, इसलिए यह <b>निलंबन</b> है (मटमैले पानी जैसा): यह धुँधला दिखता है, फ़िल्टर पेपर कणों को रोक लेता है, और रखा रहने पर वे नीचे बैठ जाते हैं।","sw.red":"यह लाल प्रकाश है, वह रंग जो सबसे कम प्रकीर्णित होता है।","sw.scat":"छोटी तरंगें ज़्यादा प्रकीर्णित होती हैं: {l} nm का प्रकाश लाल प्रकाश (700 nm) से <b>{x} गुना</b> ज़्यादा प्रकीर्णित होता है। इसीलिए नीला सबसे ज़्यादा बिखरता है और आसमान नीला दिखता है।","sw.try":"करके देखो: कणों का आकार 1 nm से नीचे ले जाओ और किरण-पुंज को ग़ायब होते देखो, फिर निलंबन बनाने के लिए 1000 nm से ऊपर ले जाओ।",
  "name":"कोलॉइड और टिंडल प्रभाव",
  "fsub":"कणों का आकार d मिश्रण तय करता है: 1 nm से कम वास्तविक विलयन, 1–1000 nm कोलॉइड, 1000 nm से अधिक निलंबन; छोटे कण छोटी तरंगदैर्ध्य (नीला) प्रकाश सबसे अधिक प्रकीर्णित करते हैं",
  "idea":"कोलॉइड में एक पदार्थ के बहुत छोटे कण दूसरे में फैले रहते हैं। ये दिखने या नीचे बैठने के लिए बहुत छोटे हैं और फ़िल्टर पत्र से निकल जाते हैं, पर प्रकाश को प्रकीर्णित करने जितने बड़े हैं, इसलिए कोलॉइड से गुज़रता प्रकाश-पुंज दिखाई देता है: यही टिंडल प्रभाव है। वास्तविक विलयन में पुंज नहीं दिखता; निलंबन धुँधला होता है और नीचे बैठ जाता है।",
  "p.d":"कण का आकार d","p.l":"प्रकाश की तरंगदैर्ध्य λ",
  "ex.milk":"🥛 दूध से गुज़रती टॉर्च की रोशनी","ex.fog":"🚗 कोहरे में कार की हेडलाइट","ex.jelly":"🍮 जेली से गुज़रता प्रकाश","ex.dust":"🌞 धूल भरे कमरे में सूर्य की किरण",
  "k.sol":"वास्तविक विलयन","k.col":"कोलॉइड","k.sus":"निलंबन",
  "w.yes":"हाँ","w.no":"नहीं","w.pass":"पार हो जाता है","w.stay":"पत्र पर रुक जाता है",
  "v.k":"मिश्रण का प्रकार","v.ty":"पुंज दिखता है (टिंडल)","v.pass":"फ़िल्टर पत्र","v.settle":"रखने पर नीचे बैठता है","v.rb":"लाल प्रकाश की तुलना में प्रकीर्णन",
  "t1.sol":"{d} nm के कण अकेले अणु या आयन हैं: वास्तविक विलयन। प्रकाश सीधा निकल जाता है और पुंज दिखाई नहीं देता।",
  "t1.col":"{d} nm के कण: कोलॉइड (1–1000 nm)। दिखने या बैठने के लिए बहुत छोटे, पर प्रकाश प्रकीर्णित करने जितने बड़े, इसलिए पुंज का मार्ग चमकता है: टिंडल प्रभाव।",
  "t1.sus":"{d} nm के कण 1000 nm से बड़े हैं: निलंबन। यह धुँधला दिखता है, कण रखने पर नीचे बैठ जाते हैं और फ़िल्टर पत्र उन्हें रोक लेता है।",
  "t2":"{l} nm का प्रकाश 700 nm के लाल प्रकाश से {r} गुना अधिक प्रकीर्णित होता है, क्योंकि प्रकीर्णन 1/λ⁴ के अनुसार है: नीला प्रकाश सबसे अधिक बिखरता है।",
  "t3":"पूछिए: नमक का पानी और बहुत पतला दूध दोनों साफ़ दिखते हैं। इन्हें कैसे पहचानें? (हर एक से टॉर्च की रोशनी गुज़ारिए: केवल दूध, जो कोलॉइड है, पुंज दिखाता है।)",
  "t4.milk":"दूध एक पायस है: वसा की बूँदें पानी में फैली हैं। ये सभी रंग बिखेरती हैं, इसलिए दूध सफ़ेद दिखता है और उसमें टॉर्च का पुंज साफ़ दिखता है।",
  "t4.fog":"कोहरा एक एरोसॉल है: हवा में पानी की बूँदें। हेडलाइट का प्रकाश बूँदों से बिखरता है, इसलिए तेज़ रोशनी ज़्यादातर कोहरे को ही चमकाती है; नीची रोशनी या कोहरा-लैंप बेहतर हैं।",
  "t4.jelly":"जेली एक जेल है: जिलेटिन का जाल पानी को थामे रखता है। इसमें टॉर्च चमकाने पर पुंज का मार्ग दिखता है, सादे पानी में नहीं।",
  "t4.dust":"धूल और धुएँ के कण सूर्य का प्रकाश बिखेरते हैं, इसलिए कमरे में किरण एक दिखने वाली पट्टी बन जाती है। हवा द्वारा ऐसा ही प्रकीर्णन आकाश को नीला दिखाता है।",
  "c.milk":"दूध + टॉर्च","c.fog":"कोहरे में हेडलाइट","c.jelly":"जेली + टॉर्च","c.dust":"कमरे में सूर्य की किरण",
  "c.beam":"मिश्रण से गुज़रता पुंज","c.seen":"पुंज दिखता है","c.unseen":"पुंज नहीं दिखता","c.scale":"कण का आकार",
  "q1":"बोर्ड पर: {d} nm के कण, {l} nm का प्रकाश। यह किस प्रकार का मिश्रण है, क्या यह टिंडल प्रभाव दिखाता है, और यह प्रकाश लाल प्रकाश (700 nm) से कितना अधिक प्रकीर्णित होता है?",
  "s1a":"1 nm से कम: वास्तविक विलयन · 1–1000 nm: कोलॉइड · 1000 nm से अधिक: निलंबन",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · टिंडल प्रभाव: {t} · × {r}",
  "q2":"एक मिश्रण के कण {u} µm के हैं। यह वास्तविक विलयन, कोलॉइड या निलंबन है?",
  "q3":"बहुत छोटे कण {a} nm के प्रकाश को {b} nm के प्रकाश से कितने गुना अधिक प्रकीर्णित करते हैं?",
  "q4":"बहुत छोटे कण बढ़ते हैं और उनका व्यास {f} गुना हो जाता है। हर कण द्वारा प्रकीर्णित प्रकाश कितने गुना बदलेगा?"
 },
 te:{
   "sw.ex_milk":"ఒక టార్చి పాల గ్లాసులోకి వెలుగు వేస్తుంది.","sw.ex_fog":"కారు హెడ్‌లైట్లు పొగమంచులోకి వెలుగు వేస్తాయి.","sw.ex_jelly":"ఒక టార్చి జెల్లీ గిన్నె గుండా వెలుగు వేస్తుంది.","sw.ex_dust":"సూర్యకాంతి దుమ్ము ఉన్న గదిలోకి పడుతుంది.","sw.board":"బోర్డుపై చిన్న కణాల పరిమాణం {d} nm (నానోమీటర్: ఒక నానోమీటర్ అంటే మిల్లీమీటరులో పది లక్షల వంతు), కాంతి {col} రంగు, దాని తరంగదైర్ఘ్యం {l} nm.","sw.c_violet":"ఊదా","sw.c_blue":"నీలి","sw.c_green":"ఆకుపచ్చ","sw.c_yellow":"పసుపు","sw.c_orange":"నారింజ","sw.c_red":"ఎరుపు","sw.idea":"మిశ్రమాలను కణ పరిమాణంతో వర్గీకరిస్తారు: 1 nm కంటే తక్కువ <b>నిజ ద్రావణం</b>, 1 నుంచి 1000 nm <b>కొల్లాయిడ్</b>, 1000 nm కంటే ఎక్కువ <b>అవలంబనం</b>. కొల్లాయిడ్ కణాలు కనిపించడానికి లేదా మునగడానికి చాలా చిన్నవి, కానీ కాంతిని పక్కకు మళ్లించేంత (<b>పరిక్షేపించేంత</b>) పెద్దవి.","sw.sol":"{d} nm అనేది 1 nm కంటే తక్కువ, కాబట్టి ఇది <b>నిజ ద్రావణం</b> (ఉప్పు నీరులా): కాంతి నేరుగా వెళ్లిపోతుంది, కిరణ పుంజం కనిపించదు.","sw.col":"{d} nm అనేది 1, 1000 nm మధ్య ఉంది, కాబట్టి ఇది <b>కొల్లాయిడ్</b>: కిరణ పుంజం వెళ్తూ మెరుస్తుంది, కణాలు వడపోత కాగితం గుండా జారిపోతాయి, ఎప్పుడూ అడుగుకు చేరవు.","sw.sus":"{d} nm అనేది 1000 nm కంటే ఎక్కువ, కాబట్టి ఇది <b>అవలంబనం</b> (బురద నీరులా): మసకగా కనిపిస్తుంది, వడపోత కాగితం కణాలను పట్టుకుంటుంది, కదపకుండా ఉంచితే అవి అడుగుకు మునుగుతాయి.","sw.red":"ఇది ఎర్ర కాంతి, అతి తక్కువగా పరిక్షేపించబడే రంగు.","sw.scat":"పొట్టి తరంగాలు ఎక్కువగా పరిక్షేపిస్తాయి: {l} nm కాంతి ఎర్ర కాంతి (700 nm) కంటే <b>{x} రెట్లు</b> బలంగా పరిక్షేపిస్తుంది. అందుకే నీలి రంగు అత్యధికంగా చెదురుతుంది, ఆకాశం నీలంగా కనిపిస్తుంది.","sw.try":"ప్రయత్నించు: కణ పరిమాణాన్ని 1 nm కంటే కిందికి లాగి కిరణ పుంజం మాయం కావడం చూడు, తర్వాత అవలంబనం చేయడానికి 1000 nm పైకి లాగు.",
  "name":"కొల్లాయిడ్లు, టిండాల్ ప్రభావం",
  "fsub":"కణ పరిమాణం d మిశ్రమాన్ని నిర్ణయిస్తుంది: 1 nm కంటే తక్కువ నిజ ద్రావణం, 1–1000 nm కొల్లాయిడ్, 1000 nm కంటే ఎక్కువ అవలంబనం; చిన్న కణాలు తక్కువ తరంగదైర్ఘ్య (నీలి) కాంతిని ఎక్కువగా పరిక్షేపిస్తాయి",
  "idea":"కొల్లాయిడ్‌లో ఒక పదార్థపు అతి చిన్న కణాలు మరొకదానిలో వ్యాపించి ఉంటాయి. అవి కనిపించడానికి లేదా అడుగుకు చేరడానికి చాలా చిన్నవి, వడపోత కాగితం గుండా వెళ్తాయి, కానీ కాంతిని పరిక్షేపించేంత పెద్దవి: కొల్లాయిడ్ గుండా వెళ్లే కాంతి పుంజం కనిపిస్తుంది. ఇదే టిండాల్ ప్రభావం. నిజ ద్రావణంలో పుంజం కనిపించదు; అవలంబనం మసకగా ఉండి అడుగుకు చేరుతుంది.",
  "p.d":"కణ పరిమాణం d","p.l":"కాంతి తరంగదైర్ఘ్యం λ",
  "ex.milk":"🥛 పాల గుండా టార్చ్ కాంతి","ex.fog":"🚗 పొగమంచులో కారు హెడ్‌లైట్లు","ex.jelly":"🍮 జెల్లీ గుండా కాంతి","ex.dust":"🌞 దుమ్ము గదిలో సూర్యకిరణం",
  "k.sol":"నిజ ద్రావణం","k.col":"కొల్లాయిడ్","k.sus":"అవలంబనం",
  "w.yes":"అవును","w.no":"లేదు","w.pass":"గుండా వెళ్తుంది","w.stay":"కాగితంపై ఆగుతుంది",
  "v.k":"మిశ్రమ రకం","v.ty":"పుంజం కనిపిస్తుంది (టిండాల్)","v.pass":"వడపోత కాగితం","v.settle":"నిలిపితే అడుగుకు చేరుతుంది","v.rb":"ఎరుపు కాంతితో పోలిస్తే పరిక్షేపణం",
  "t1.sol":"{d} nm కణాలు విడి అణువులు లేదా అయాన్లు: నిజ ద్రావణం. కాంతి నేరుగా వెళ్తుంది, పుంజం కనిపించదు.",
  "t1.col":"{d} nm కణాలు: కొల్లాయిడ్ (1–1000 nm). కనిపించడానికి, అడుగుకు చేరడానికి చాలా చిన్నవి, కానీ కాంతిని పరిక్షేపించేంత పెద్దవి, కాబట్టి పుంజం దారి మెరుస్తుంది: టిండాల్ ప్రభావం.",
  "t1.sus":"{d} nm కణాలు 1000 nm కంటే పెద్దవి: అవలంబనం. ఇది మసకగా కనిపిస్తుంది, నిలిపితే కణాలు అడుగుకు చేరతాయి, వడపోత కాగితం వాటిని ఆపుతుంది.",
  "t2":"{l} nm కాంతి 700 nm ఎరుపు కాంతి కంటే {r} రెట్లు ఎక్కువగా పరిక్షేపణం చెందుతుంది, ఎందుకంటే పరిక్షేపణం 1/λ⁴ ప్రకారం: నీలి కాంతి అత్యధికంగా చెదురుతుంది.",
  "t3":"అడగండి: ఉప్పు నీరు, బాగా పలుచని పాలు రెండూ స్పష్టంగా కనిపిస్తాయి. వాటిని ఎలా గుర్తిస్తారు? (ప్రతిదాని గుండా టార్చ్ వేయండి: కొల్లాయిడ్ అయిన పాలలో మాత్రమే పుంజం కనిపిస్తుంది.)",
  "t4.milk":"పాలు ఒక ఎమల్షన్: కొవ్వు బిందువులు నీటిలో వ్యాపించి ఉంటాయి. అవి అన్ని రంగులను చెదరగొడతాయి, అందుకే పాలు తెల్లగా ఉంటాయి, వాటిలో టార్చ్ పుంజం బాగా కనిపిస్తుంది.",
  "t4.fog":"పొగమంచు ఒక ఏరోసాల్: గాలిలో నీటి బిందువులు. హెడ్‌లైట్ కాంతి బిందువులపై చెదురుతుంది, కాబట్టి ఎత్తైన కాంతి ఎక్కువగా పొగమంచునే వెలిగిస్తుంది; దిగువ కాంతి లేదా పొగమంచు దీపాలు మేలు.",
  "t4.jelly":"జెల్లీ ఒక జెల్: జెలటిన్ వల నీటిని పట్టి ఉంచుతుంది. దాని గుండా టార్చ్ వేస్తే పుంజం దారి కనిపిస్తుంది, మామూలు నీటిలో కనిపించదు.",
  "t4.dust":"దుమ్ము, పొగ కణాలు సూర్యకాంతిని చెదరగొడతాయి, అందుకే గదిలో కిరణం కనిపించే కాంతి స్తంభం అవుతుంది. గాలి చేసే ఇదే పరిక్షేపణం ఆకాశాన్ని నీలంగా చూపుతుంది.",
  "c.milk":"పాలు + టార్చ్","c.fog":"పొగమంచులో హెడ్‌లైట్లు","c.jelly":"జెల్లీ + టార్చ్","c.dust":"గదిలో సూర్యకిరణం",
  "c.beam":"మిశ్రమం గుండా పుంజం","c.seen":"పుంజం కనిపిస్తుంది","c.unseen":"పుంజం కనిపించదు","c.scale":"కణ పరిమాణం",
  "q1":"బోర్డుపై: {d} nm కణాలు, {l} nm కాంతి. ఇది ఏ రకం మిశ్రమం, టిండాల్ ప్రభావం చూపుతుందా, ఈ కాంతి ఎరుపు కాంతి (700 nm) కంటే ఎన్ని రెట్లు ఎక్కువగా పరిక్షేపణం చెందుతుంది?",
  "s1a":"1 nm కంటే తక్కువ: నిజ ద్రావణం · 1–1000 nm: కొల్లాయిడ్ · 1000 nm కంటే ఎక్కువ: అవలంబనం",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · టిండాల్ ప్రభావం: {t} · × {r}",
  "q2":"ఒక మిశ్రమంలో కణాలు {u} µm. ఇది నిజ ద్రావణమా, కొల్లాయిడా, అవలంబనమా?",
  "q3":"అతి చిన్న కణాలు {a} nm కాంతిని {b} nm కాంతి కంటే ఎన్ని రెట్లు ఎక్కువగా పరిక్షేపిస్తాయి?",
  "q4":"అతి చిన్న కణాలు పెరిగి వాటి వ్యాసం {f} రెట్లు అయింది. ఒక్కో కణం పరిక్షేపించే కాంతి ఎన్ని రెట్లు మారుతుంది?"
 },
 ta:{
   "sw.ex_milk":"ஒரு கைவிளக்கு பால் குவளைக்குள் ஒளி வீசுகிறது.","sw.ex_fog":"காரின் முகப்பு விளக்குகள் மூடுபனிக்குள் ஒளி வீசுகின்றன.","sw.ex_jelly":"ஒரு கைவிளக்கு ஜெல்லிக் கிண்ணத்தின் வழியே ஒளி வீசுகிறது.","sw.ex_dust":"சூரிய ஒளி தூசி நிறைந்த அறைக்குள் விழுகிறது.","sw.board":"பலகையில் சிறு துகள்களின் அளவு {d} nm (நானோமீட்டர்: ஒரு நானோமீட்டர் என்பது மில்லிமீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு), ஒளி {col} நிறம், அதன் அலைநீளம் {l} nm.","sw.c_violet":"ஊதா","sw.c_blue":"நீல","sw.c_green":"பச்சை","sw.c_yellow":"மஞ்சள்","sw.c_orange":"ஆரஞ்சு","sw.c_red":"சிவப்பு","sw.idea":"கலவைகள் துகள் அளவால் பிரிக்கப்படுகின்றன: 1 nm க்குக் கீழ் <b>உண்மைக் கரைசல்</b>, 1 முதல் 1000 nm வரை <b>கூழ்மம்</b>, 1000 nm க்கு மேல் <b>தொங்கல்</b>. கூழ்மத் துகள்கள் கண்ணுக்குத் தெரியவோ மூழ்கவோ முடியாத அளவு சிறியவை, ஆனால் ஒளியைப் பக்கவாட்டில் திருப்பும் (<b>சிதறடிக்கும்</b>) அளவு பெரியவை.","sw.sol":"{d} nm என்பது 1 nm க்குக் கீழ், எனவே இது <b>உண்மைக் கரைசல்</b> (உப்பு நீர் போல): ஒளி நேராகச் சென்றுவிடுகிறது, ஒளிக்கற்றை தெரியாது.","sw.col":"{d} nm என்பது 1 க்கும் 1000 nm க்கும் இடையில், எனவே இது <b>கூழ்மம்</b>: ஒளிக்கற்றை கடக்கும்போது ஒளிர்கிறது, துகள்கள் வடிகட்டித் தாள் வழியே நழுவுகின்றன, ஒருபோதும் படிவதில்லை.","sw.sus":"{d} nm என்பது 1000 nm க்கு மேல், எனவே இது <b>தொங்கல்</b> (சேற்று நீர் போல): கலங்கலாகத் தெரிகிறது, வடிகட்டித் தாள் துகள்களைப் பிடிக்கிறது, அசையாமல் வைத்தால் அவை மூழ்குகின்றன.","sw.red":"இது சிவப்பு ஒளி, மிகக் குறைவாகச் சிதறும் நிறம்.","sw.scat":"குட்டையான அலைகள் அதிகம் சிதறுகின்றன: {l} nm ஒளி சிவப்பு ஒளியை (700 nm) விட <b>{x} மடங்கு</b> வலுவாகச் சிதறுகிறது. அதனால்தான் நீலம் அதிகம் சிதறி, வானம் நீலமாகத் தெரிகிறது.","sw.try":"செய்து பார்: துகள் அளவை 1 nm க்குக் கீழே இழுத்து ஒளிக்கற்றை மறைவதைப் பார், பிறகு தொங்கல் உருவாக்க 1000 nm க்கு மேலே இழு.",
  "name":"கூழ்மங்களும் டிண்டால் விளைவும்",
  "fsub":"துகள் அளவு d கலவையைத் தீர்மானிக்கிறது: 1 nm க்குக் கீழ் உண்மைக் கரைசல், 1–1000 nm கூழ்மம், 1000 nm க்கு மேல் தொங்கல்; சிறிய துகள்கள் குறைந்த அலைநீள (நீல) ஒளியை அதிகம் சிதறடிக்கின்றன",
  "idea":"கூழ்மத்தில் ஒரு பொருளின் மிகச் சிறிய துகள்கள் மற்றொன்றில் பரவியுள்ளன. அவை கண்ணுக்குத் தெரியவோ அடியில் படியவோ முடியாத அளவு சிறியவை, வடிதாள் வழியே செல்லும், ஆனால் ஒளியைச் சிதறடிக்கும் அளவு பெரியவை: கூழ்மம் வழியே செல்லும் ஒளிக்கற்றை தெரியும். இதுவே டிண்டால் விளைவு. உண்மைக் கரைசலில் கற்றை தெரியாது; தொங்கல் கலங்கலாக இருந்து அடியில் படியும்.",
  "p.d":"துகள் அளவு d","p.l":"ஒளியின் அலைநீளம் λ",
  "ex.milk":"🥛 பால் வழியே டார்ச் ஒளி","ex.fog":"🚗 மூடுபனியில் கார் முகப்பு விளக்கு","ex.jelly":"🍮 ஜெல்லி வழியே ஒளி","ex.dust":"🌞 தூசி அறையில் சூரியக் கதிர்",
  "k.sol":"உண்மைக் கரைசல்","k.col":"கூழ்மம்","k.sus":"தொங்கல்",
  "w.yes":"ஆம்","w.no":"இல்லை","w.pass":"கடந்து செல்லும்","w.stay":"தாளில் தங்கும்",
  "v.k":"கலவையின் வகை","v.ty":"கற்றை தெரியும் (டிண்டால்)","v.pass":"வடிதாள்","v.settle":"வைத்தால் அடியில் படியும்","v.rb":"சிவப்பு ஒளியுடன் ஒப்பிடும் சிதறல்",
  "t1.sol":"{d} nm துகள்கள் தனி மூலக்கூறுகள் அல்லது அயனிகள்: உண்மைக் கரைசல். ஒளி நேராகச் செல்கிறது, கற்றை தெரியாது.",
  "t1.col":"{d} nm துகள்கள்: கூழ்மம் (1–1000 nm). தெரியவோ படியவோ முடியாத அளவு சிறியவை, ஆனால் ஒளியைச் சிதறடிக்கும் அளவு பெரியவை, எனவே கற்றையின் பாதை ஒளிர்கிறது: டிண்டால் விளைவு.",
  "t1.sus":"{d} nm துகள்கள் 1000 nm ஐ விடப் பெரியவை: தொங்கல். இது கலங்கலாகத் தெரியும், வைத்தால் துகள்கள் அடியில் படியும், வடிதாள் அவற்றைத் தடுக்கும்.",
  "t2":"{l} nm ஒளி 700 nm சிவப்பு ஒளியை விட {r} மடங்கு அதிகம் சிதறுகிறது, ஏனெனில் சிதறல் 1/λ⁴ ஐப் பொறுத்தது: நீல ஒளி மிக அதிகம் சிதறும்.",
  "t3":"கேளுங்கள்: உப்பு நீரும் மிக நீர்த்த பாலும் தெளிவாகத் தெரிகின்றன. எப்படி வேறுபடுத்துவது? (ஒவ்வொன்றின் வழியாகவும் டார்ச் அடியுங்கள்: கூழ்மமான பாலில் மட்டும் கற்றை தெரியும்.)",
  "t4.milk":"பால் ஒரு பால்மம்: கொழுப்புத் துளிகள் நீரில் பரவியுள்ளன. அவை எல்லா நிறங்களையும் சிதறடிப்பதால் பால் வெண்மையாகத் தெரிகிறது, அதில் டார்ச் கற்றை தெளிவாகத் தெரியும்.",
  "t4.fog":"மூடுபனி ஒரு வளிக்கூழ்: காற்றில் நீர்த்துளிகள். முகப்பு விளக்கு ஒளி துளிகளில் சிதறுவதால் உயர் ஒளி பெரும்பாலும் பனியையே ஒளிரச் செய்யும்; தாழ் ஒளி அல்லது பனி விளக்குகள் சிறந்தவை.",
  "t4.jelly":"ஜெல்லி ஒரு களிம்பு: ஜெலட்டின் வலை நீரைப் பிடித்து வைக்கிறது. அதன் வழியே டார்ச் அடித்தால் கற்றையின் பாதை தெரியும், வெறும் நீரில் தெரியாது.",
  "t4.dust":"தூசி, புகைத் துகள்கள் சூரிய ஒளியைச் சிதறடிப்பதால் அறையில் கதிர் தெரியும் ஒளித்தூணாகிறது. காற்றின் இதே சிதறல் வானத்தை நீலமாகக் காட்டுகிறது.",
  "c.milk":"பால் + டார்ச்","c.fog":"பனியில் முகப்பு விளக்கு","c.jelly":"ஜெல்லி + டார்ச்","c.dust":"அறையில் சூரியக் கதிர்",
  "c.beam":"கலவை வழியே கற்றை","c.seen":"கற்றை தெரியும்","c.unseen":"கற்றை தெரியாது","c.scale":"துகள் அளவு",
  "q1":"பலகையில்: {d} nm துகள்கள், {l} nm ஒளி. இது எந்த வகைக் கலவை, டிண்டால் விளைவைக் காட்டுமா, இந்த ஒளி சிவப்பு ஒளியை (700 nm) விட எத்தனை மடங்கு அதிகம் சிதறும்?",
  "s1a":"1 nm க்குக் கீழ்: உண்மைக் கரைசல் · 1–1000 nm: கூழ்மம் · 1000 nm க்கு மேல்: தொங்கல்",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · டிண்டால் விளைவு: {t} · × {r}",
  "q2":"ஒரு கலவையின் துகள்கள் {u} µm அளவுள்ளவை. இது உண்மைக் கரைசலா, கூழ்மமா, தொங்கலா?",
  "q3":"மிகச் சிறிய துகள்கள் {a} nm ஒளியை {b} nm ஒளியை விட எத்தனை மடங்கு அதிகம் சிதறடிக்கும்?",
  "q4":"மிகச் சிறிய துகள்கள் வளர்ந்து அவற்றின் விட்டம் {f} மடங்காகிறது. ஒவ்வொன்றும் சிதறடிக்கும் ஒளி எத்தனை மடங்கு மாறும்?"
 },
 kn:{
   "sw.ex_milk":"ಒಂದು ಟಾರ್ಚ್ ಹಾಲಿನ ಲೋಟದೊಳಗೆ ಬೆಳಕು ಬೀರುತ್ತದೆ.","sw.ex_fog":"ಕಾರಿನ ಮುಂದಿನ ದೀಪಗಳು ಮಂಜಿನೊಳಗೆ ಬೆಳಕು ಬೀರುತ್ತವೆ.","sw.ex_jelly":"ಒಂದು ಟಾರ್ಚ್ ಜೆಲ್ಲಿ ಬಟ್ಟಲಿನ ಮೂಲಕ ಬೆಳಕು ಬೀರುತ್ತದೆ.","sw.ex_dust":"ಸೂರ್ಯನ ಬೆಳಕು ಧೂಳಿನ ಕೋಣೆಯೊಳಗೆ ಬೀಳುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ ಸಣ್ಣ ಕಣಗಳ ಗಾತ್ರ {d} nm (ನ್ಯಾನೋಮೀಟರ್: ಒಂದು ನ್ಯಾನೋಮೀಟರ್ ಎಂದರೆ ಮಿಲಿಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ), ಬೆಳಕು {col} ಬಣ್ಣದ್ದು, ಅದರ ತರಂಗಾಂತರ {l} nm.","sw.c_violet":"ನೇರಳೆ","sw.c_blue":"ನೀಲಿ","sw.c_green":"ಹಸಿರು","sw.c_yellow":"ಹಳದಿ","sw.c_orange":"ಕಿತ್ತಳೆ","sw.c_red":"ಕೆಂಪು","sw.idea":"ಮಿಶ್ರಣಗಳನ್ನು ಕಣದ ಗಾತ್ರದಿಂದ ವಿಂಗಡಿಸುತ್ತಾರೆ: 1 nm ಗಿಂತ ಕಡಿಮೆ <b>ನಿಜ ದ್ರಾವಣ</b>, 1 ರಿಂದ 1000 nm <b>ಕಲಿಲ</b>, 1000 nm ಗಿಂತ ಹೆಚ್ಚು <b>ನಿಲಂಬನ</b>. ಕಲಿಲದ ಕಣಗಳು ಕಾಣಲು ಅಥವಾ ಮುಳುಗಲು ತುಂಬಾ ಚಿಕ್ಕವು, ಆದರೆ ಬೆಳಕನ್ನು ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸುವಷ್ಟು (<b>ಚದುರಿಸುವಷ್ಟು</b>) ದೊಡ್ಡವು.","sw.sol":"{d} nm ಎಂಬುದು 1 nm ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು <b>ನಿಜ ದ್ರಾವಣ</b> (ಉಪ್ಪು ನೀರಿನಂತೆ): ಬೆಳಕು ನೇರವಾಗಿ ಹಾದುಹೋಗುತ್ತದೆ, ಕಿರಣ ಪುಂಜ ಕಾಣುವುದಿಲ್ಲ.","sw.col":"{d} nm ಎಂಬುದು 1 ಮತ್ತು 1000 nm ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ಇದು <b>ಕಲಿಲ</b>: ಕಿರಣ ಪುಂಜ ಹಾದುಹೋಗುವಾಗ ಹೊಳೆಯುತ್ತದೆ, ಕಣಗಳು ಸೋಸುವ ಕಾಗದದ ಮೂಲಕ ಜಾರುತ್ತವೆ, ಎಂದಿಗೂ ತಳ ಸೇರುವುದಿಲ್ಲ.","sw.sus":"{d} nm ಎಂಬುದು 1000 nm ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು <b>ನಿಲಂಬನ</b> (ಕೆಸರು ನೀರಿನಂತೆ): ಮಬ್ಬಾಗಿ ಕಾಣುತ್ತದೆ, ಸೋಸುವ ಕಾಗದ ಕಣಗಳನ್ನು ಹಿಡಿಯುತ್ತದೆ, ಅಲುಗಾಡಿಸದೆ ಇಟ್ಟರೆ ಅವು ತಳಕ್ಕೆ ಮುಳುಗುತ್ತವೆ.","sw.red":"ಇದು ಕೆಂಪು ಬೆಳಕು, ಅತಿ ಕಡಿಮೆ ಚದುರುವ ಬಣ್ಣ.","sw.scat":"ಚಿಕ್ಕ ಅಲೆಗಳು ಹೆಚ್ಚು ಚದುರುತ್ತವೆ: {l} nm ಬೆಳಕು ಕೆಂಪು ಬೆಳಕಿಗಿಂತ (700 nm) <b>{x} ಪಟ್ಟು</b> ಬಲವಾಗಿ ಚದುರುತ್ತದೆ. ಅದಕ್ಕೇ ನೀಲಿ ಹೆಚ್ಚು ಚದುರಿ ಆಕಾಶ ನೀಲಿಯಾಗಿ ಕಾಣುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಕಣದ ಗಾತ್ರವನ್ನು 1 nm ಗಿಂತ ಕೆಳಗೆ ಎಳೆದು ಕಿರಣ ಪುಂಜ ಮಾಯವಾಗುವುದನ್ನು ನೋಡು, ನಂತರ ನಿಲಂಬನ ಮಾಡಲು 1000 nm ಗಿಂತ ಮೇಲೆ ಎಳೆ.",
  "name":"ಕಲಿಲಗಳು ಮತ್ತು ಟಿಂಡಾಲ್ ಪರಿಣಾಮ",
  "fsub":"ಕಣದ ಗಾತ್ರ d ಮಿಶ್ರಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: 1 nm ಗಿಂತ ಕಡಿಮೆ ನಿಜ ದ್ರಾವಣ, 1–1000 nm ಕಲಿಲ, 1000 nm ಗಿಂತ ಹೆಚ್ಚು ನಿಲಂಬನ; ಸಣ್ಣ ಕಣಗಳು ಕಡಿಮೆ ತರಂಗಾಂತರದ (ನೀಲಿ) ಬೆಳಕನ್ನು ಹೆಚ್ಚು ಚದುರಿಸುತ್ತವೆ",
  "idea":"ಕಲಿಲದಲ್ಲಿ ಒಂದು ವಸ್ತುವಿನ ಅತಿ ಸಣ್ಣ ಕಣಗಳು ಇನ್ನೊಂದರಲ್ಲಿ ಹರಡಿರುತ್ತವೆ. ಅವು ಕಾಣಲು ಅಥವಾ ತಳಕ್ಕೆ ಕೂರಲು ತುಂಬಾ ಸಣ್ಣವು, ಸೋಸು ಕಾಗದದ ಮೂಲಕ ಹೋಗುತ್ತವೆ, ಆದರೆ ಬೆಳಕನ್ನು ಚದುರಿಸುವಷ್ಟು ದೊಡ್ಡವು: ಕಲಿಲದ ಮೂಲಕ ಹೋಗುವ ಬೆಳಕಿನ ಕಿರಣ ಕಾಣುತ್ತದೆ. ಇದೇ ಟಿಂಡಾಲ್ ಪರಿಣಾಮ. ನಿಜ ದ್ರಾವಣದಲ್ಲಿ ಕಿರಣ ಕಾಣುವುದಿಲ್ಲ; ನಿಲಂಬನ ಮಸುಕಾಗಿದ್ದು ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ.",
  "p.d":"ಕಣದ ಗಾತ್ರ d","p.l":"ಬೆಳಕಿನ ತರಂಗಾಂತರ λ",
  "ex.milk":"🥛 ಹಾಲಿನ ಮೂಲಕ ಟಾರ್ಚ್ ಬೆಳಕು","ex.fog":"🚗 ಮಂಜಿನಲ್ಲಿ ಕಾರಿನ ಹೆಡ್‌ಲೈಟ್","ex.jelly":"🍮 ಜೆಲ್ಲಿಯ ಮೂಲಕ ಬೆಳಕು","ex.dust":"🌞 ಧೂಳಿನ ಕೋಣೆಯಲ್ಲಿ ಸೂರ್ಯನ ಕಿರಣ",
  "k.sol":"ನಿಜ ದ್ರಾವಣ","k.col":"ಕಲಿಲ","k.sus":"ನಿಲಂಬನ",
  "w.yes":"ಹೌದು","w.no":"ಇಲ್ಲ","w.pass":"ಹಾದು ಹೋಗುತ್ತದೆ","w.stay":"ಕಾಗದದ ಮೇಲೆ ಉಳಿಯುತ್ತದೆ",
  "v.k":"ಮಿಶ್ರಣದ ಬಗೆ","v.ty":"ಕಿರಣ ಕಾಣುತ್ತದೆ (ಟಿಂಡಾಲ್)","v.pass":"ಸೋಸು ಕಾಗದ","v.settle":"ಇಟ್ಟರೆ ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ","v.rb":"ಕೆಂಪು ಬೆಳಕಿಗೆ ಹೋಲಿಸಿ ಚದುರುವಿಕೆ",
  "t1.sol":"{d} nm ಕಣಗಳು ಬಿಡಿ ಅಣುಗಳು ಅಥವಾ ಅಯಾನುಗಳು: ನಿಜ ದ್ರಾವಣ. ಬೆಳಕು ನೇರವಾಗಿ ಹೋಗುತ್ತದೆ, ಕಿರಣ ಕಾಣುವುದಿಲ್ಲ.",
  "t1.col":"{d} nm ಕಣಗಳು: ಕಲಿಲ (1–1000 nm). ಕಾಣಲು ಅಥವಾ ಕೂರಲು ತುಂಬಾ ಸಣ್ಣವು, ಆದರೆ ಬೆಳಕನ್ನು ಚದುರಿಸುವಷ್ಟು ದೊಡ್ಡವು, ಆದ್ದರಿಂದ ಕಿರಣದ ದಾರಿ ಹೊಳೆಯುತ್ತದೆ: ಟಿಂಡಾಲ್ ಪರಿಣಾಮ.",
  "t1.sus":"{d} nm ಕಣಗಳು 1000 nm ಗಿಂತ ದೊಡ್ಡವು: ನಿಲಂಬನ. ಇದು ಮಸುಕಾಗಿ ಕಾಣುತ್ತದೆ, ಇಟ್ಟರೆ ಕಣಗಳು ತಳಕ್ಕೆ ಕೂರುತ್ತವೆ, ಸೋಸು ಕಾಗದ ಅವನ್ನು ತಡೆಯುತ್ತದೆ.",
  "t2":"{l} nm ಬೆಳಕು 700 nm ಕೆಂಪು ಬೆಳಕಿಗಿಂತ {r} ಪಟ್ಟು ಹೆಚ್ಚು ಚದುರುತ್ತದೆ, ಏಕೆಂದರೆ ಚದುರುವಿಕೆ 1/λ⁴ ಪ್ರಕಾರ: ನೀಲಿ ಬೆಳಕು ಅತಿ ಹೆಚ್ಚು ಚದುರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಉಪ್ಪು ನೀರು ಮತ್ತು ತುಂಬಾ ತೆಳುವಾದ ಹಾಲು ಎರಡೂ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತವೆ. ಅವನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು? (ಪ್ರತಿಯೊಂದರ ಮೂಲಕ ಟಾರ್ಚ್ ಹಾಯಿಸಿ: ಕಲಿಲವಾದ ಹಾಲಿನಲ್ಲಿ ಮಾತ್ರ ಕಿರಣ ಕಾಣುತ್ತದೆ.)",
  "t4.milk":"ಹಾಲು ಒಂದು ಎಮಲ್ಷನ್: ಕೊಬ್ಬಿನ ಹನಿಗಳು ನೀರಿನಲ್ಲಿ ಹರಡಿವೆ. ಅವು ಎಲ್ಲ ಬಣ್ಣಗಳನ್ನು ಚದುರಿಸುವುದರಿಂದ ಹಾಲು ಬಿಳಿಯಾಗಿ ಕಾಣುತ್ತದೆ, ಅದರಲ್ಲಿ ಟಾರ್ಚ್ ಕಿರಣ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ.",
  "t4.fog":"ಮಂಜು ಒಂದು ಏರೋಸಾಲ್: ಗಾಳಿಯಲ್ಲಿ ನೀರಿನ ಹನಿಗಳು. ಹೆಡ್‌ಲೈಟ್ ಬೆಳಕು ಹನಿಗಳಿಂದ ಚದುರುವುದರಿಂದ ಎತ್ತರದ ಬೆಳಕು ಹೆಚ್ಚಾಗಿ ಮಂಜನ್ನೇ ಬೆಳಗಿಸುತ್ತದೆ; ತಗ್ಗಿದ ಬೆಳಕು ಅಥವಾ ಮಂಜು ದೀಪಗಳು ಉತ್ತಮ.",
  "t4.jelly":"ಜೆಲ್ಲಿ ಒಂದು ಜೆಲ್: ಜೆಲಾಟಿನ್ ಜಾಲ ನೀರನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ. ಅದರ ಮೂಲಕ ಟಾರ್ಚ್ ಹಾಯಿಸಿದರೆ ಕಿರಣದ ದಾರಿ ಕಾಣುತ್ತದೆ, ಸಾದಾ ನೀರಿನಲ್ಲಿ ಕಾಣುವುದಿಲ್ಲ.",
  "t4.dust":"ಧೂಳು ಮತ್ತು ಹೊಗೆಯ ಕಣಗಳು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಚದುರಿಸುವುದರಿಂದ ಕೋಣೆಯಲ್ಲಿ ಕಿರಣ ಕಾಣುವ ಬೆಳಕಿನ ಕಂಬವಾಗುತ್ತದೆ. ಗಾಳಿಯ ಇದೇ ಚದುರುವಿಕೆ ಆಕಾಶವನ್ನು ನೀಲಿಯಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "c.milk":"ಹಾಲು + ಟಾರ್ಚ್","c.fog":"ಮಂಜಿನಲ್ಲಿ ಹೆಡ್‌ಲೈಟ್","c.jelly":"ಜೆಲ್ಲಿ + ಟಾರ್ಚ್","c.dust":"ಕೋಣೆಯಲ್ಲಿ ಸೂರ್ಯನ ಕಿರಣ",
  "c.beam":"ಮಿಶ್ರಣದ ಮೂಲಕ ಕಿರಣ","c.seen":"ಕಿರಣ ಕಾಣುತ್ತದೆ","c.unseen":"ಕಿರಣ ಕಾಣುವುದಿಲ್ಲ","c.scale":"ಕಣದ ಗಾತ್ರ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {d} nm ಕಣಗಳು, {l} nm ಬೆಳಕು. ಇದು ಯಾವ ಬಗೆಯ ಮಿಶ್ರಣ, ಟಿಂಡಾಲ್ ಪರಿಣಾಮ ತೋರಿಸುತ್ತದೆಯೇ, ಈ ಬೆಳಕು ಕೆಂಪು ಬೆಳಕಿಗಿಂತ (700 nm) ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಚದುರುತ್ತದೆ?",
  "s1a":"1 nm ಗಿಂತ ಕಡಿಮೆ: ನಿಜ ದ್ರಾವಣ · 1–1000 nm: ಕಲಿಲ · 1000 nm ಗಿಂತ ಹೆಚ್ಚು: ನಿಲಂಬನ",
  "s1b":"{d} nm → {k}",
  "a1":"{k} · ಟಿಂಡಾಲ್ ಪರಿಣಾಮ: {t} · × {r}",
  "q2":"ಒಂದು ಮಿಶ್ರಣದ ಕಣಗಳು {u} µm ಗಾತ್ರದವು. ಇದು ನಿಜ ದ್ರಾವಣವೇ, ಕಲಿಲವೇ, ನಿಲಂಬನವೇ?",
  "q3":"ಅತಿ ಸಣ್ಣ ಕಣಗಳು {a} nm ಬೆಳಕನ್ನು {b} nm ಬೆಳಕಿಗಿಂತ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಚದುರಿಸುತ್ತವೆ?",
  "q4":"ಅತಿ ಸಣ್ಣ ಕಣಗಳು ಬೆಳೆದು ಅವುಗಳ ವ್ಯಾಸ {f} ಪಟ್ಟಾಗುತ್ತದೆ. ಪ್ರತಿಯೊಂದು ಚದುರಿಸುವ ಬೆಳಕು ಎಷ್ಟು ಪಟ್ಟು ಬದಲಾಗುತ್ತದೆ?"
 }
},
kw:{
  en:{law:["colloid","tyndall","emulsion","aerosol","true solution","particle size","scattering"],
    ex:{milk:["milk"],fog:["fog","headlight","mist"],jelly:["jelly","gel","gelatin"],dust:["dusty room","dust","sunbeam","sunlight beam","smoke"]},
    param:{d:["particle"],l:["wavelength"]},cd:["colloid","tyndall","emulsion","true solution"],
    lw:["wavelength","light","λ","torch","laser"],nano:[],micro:["micron"],blue:["blue light"],green:["green light"],red:["red light"],yellow:["yellow light"],violet:["violet light"]},
  es:{law:["coloide","tyndall","emulsión","aerosol","disolución verdadera","suspensión","tamaño de partícula","dispersión de la luz"],
    ex:{milk:["leche"],fog:["niebla","faros","neblina"],jelly:["gelatina","gel"],dust:["polvo","rayo de sol","haz de sol","humo"]},
    param:{d:["partícula"],l:["longitud de onda"]},cd:["coloide","tyndall","emulsión","disolución verdadera"],
    lw:["longitud de onda","luz","linterna"],nano:[],micro:["micra","micrómetro"],blue:["luz azul"],green:["luz verde"],red:["luz roja"],yellow:["luz amarilla"],violet:["luz violeta"]},
  hi:{law:["कोलॉइड","कोलाइड","टिंडल","पायस","एरोसॉल","वास्तविक विलयन","निलंबन","प्रकीर्णन"],
    ex:{milk:["दूध"],fog:["कोहरा","कोहरे","हेडलाइट","धुंध"],jelly:["जेली","जेल"],dust:["धूल","सूर्य की किरण","धुआँ"]},
    param:{d:["कण"],l:["तरंगदैर्ध्य"]},cd:["कोलॉइड","कोलाइड","टिंडल","पायस","वास्तविक विलयन"],
    lw:["तरंगदैर्ध्य","प्रकाश","रोशनी","टॉर्च"],nano:["नैनोमीटर"],micro:["माइक्रोमीटर"],blue:["नीला प्रकाश","नीली रोशनी"],green:["हरा प्रकाश","हरी रोशनी"],red:["लाल प्रकाश","लाल रोशनी"],yellow:["पीला प्रकाश"],violet:["बैंगनी प्रकाश"]},
  te:{law:["కొల్లాయిడ్","టిండాల్","ఎమల్షన్","ఏరోసాల్","నిజ ద్రావణ","అవలంబన","పరిక్షేపణ"],
    ex:{milk:["పాలు","పాల"],fog:["పొగమంచు","హెడ్‌లైట్","మంచు"],jelly:["జెల్లీ","జెల్"],dust:["దుమ్ము","సూర్యకిరణ","పొగ"]},
    param:{d:["కణ"],l:["తరంగదైర్ఘ్య"]},cd:["కొల్లాయిడ్","టిండాల్","ఎమల్షన్","నిజ ద్రావణ"],
    lw:["తరంగదైర్ఘ్య","కాంతి","టార్చ్"],nano:["నానోమీటర్"],micro:["మైక్రోమీటర్"],blue:["నీలి కాంతి","నీలం కాంతి"],green:["ఆకుపచ్చ కాంతి"],red:["ఎరుపు కాంతి"],yellow:["పసుపు కాంతి"],violet:["ఊదా కాంతి"]},
  ta:{law:["கூழ்ம","டிண்டால்","பால்மம்","வளிக்கூழ்","உண்மைக் கரைசல்","தொங்கல்","ஒளிச் சிதறல்"],
    ex:{milk:["பால்"],fog:["மூடுபனி","முகப்பு விளக்கு","பனிமூட்ட"],jelly:["ஜெல்லி","ஜெல்"],dust:["தூசி","சூரியக் கதிர்","புகை"]},
    param:{d:["துகள்"],l:["அலைநீள"]},cd:["கூழ்ம","டிண்டால்","பால்மம்","உண்மைக் கரைசல்"],
    lw:["அலைநீள","ஒளி","டார்ச்"],nano:["நானோமீட்டர்"],micro:["மைக்ரோமீட்டர்"],blue:["நீல ஒளி"],green:["பச்சை ஒளி"],red:["சிவப்பு ஒளி"],yellow:["மஞ்சள் ஒளி"],violet:["ஊதா ஒளி"]},
  kn:{law:["ಕಲಿಲ","ಟಿಂಡಾಲ್","ಎಮಲ್ಷನ್","ಏರೋಸಾಲ್","ನಿಜ ದ್ರಾವಣ","ನಿಲಂಬನ","ಚದುರುವಿಕೆ"],
    ex:{milk:["ಹಾಲು","ಹಾಲಿನ"],fog:["ಮಂಜು","ಮಂಜಿನ","ಹೆಡ್‌ಲೈಟ್"],jelly:["ಜೆಲ್ಲಿ","ಜೆಲ್"],dust:["ಧೂಳು","ಧೂಳಿನ","ಸೂರ್ಯನ ಕಿರಣ","ಹೊಗೆ"]},
    param:{d:["ಕಣ"],l:["ತರಂಗಾಂತರ"]},cd:["ಕಲಿಲ","ಟಿಂಡಾಲ್","ಎಮಲ್ಷನ್","ನಿಜ ದ್ರಾವಣ"],
    lw:["ತರಂಗಾಂತರ","ಬೆಳಕು","ಟಾರ್ಚ್"],nano:["ನ್ಯಾನೋಮೀಟರ್"],micro:["ಮೈಕ್ರೋಮೀಟರ್"],blue:["ನೀಲಿ ಬೆಳಕು"],green:["ಹಸಿರು ಬೆಳಕು"],red:["ಕೆಂಪು ಬೆಳಕು"],yellow:["ಹಳದಿ ಬೆಳಕು"],violet:["ನೇರಳೆ ಬೆಳಕು"]}
}
});
})(window.TB);
