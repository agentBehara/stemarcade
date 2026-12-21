// Speed of Sound & Echo — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='sound', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const NUM='(\\d+(?:\\.\\d+)?)';
const MS=new RegExp(NUM+'\\s*(ms|millisec\\w*|milisegundos?|मिलीसेकंड|మిల్లీసెకన\\S*|மில்லி\\s?வினாடி|ಮಿಲಿಸೆಕೆಂಡ\\S*)');
const SEC=new RegExp(NUM+'\\s*(s|secs?|seconds?|segundos?|सेकंड|सेकेंड|సెకన\\S*|సెకను\\S*|வினாடி\\S*|விநாடி\\S*|ಸೆಕೆಂಡ\\S*)(?![a-z])');
const KM=new RegExp(NUM+'\\s*(km|kilomet\\w*|kilómetros?|किलोमीटर|किमी|కిలోమీటర\\S*|కి\\.మీ|கிலோமீட்டர்|கி\\.மீ|ಕಿಲೋಮೀಟರ್|ಕಿ\\.ಮೀ)(?![a-z/])');
// sound-wave arcs: a front at radius R from (x,y), facing angle a
function arcs(c,x,y,R,a,col,fade){ c.save(); c.strokeStyle=col; c.lineCap='round'; for(let i=0;i<3;i++){ const rr2=R-i*14; if(rr2<4) continue; c.globalAlpha=(1-i*0.3)*(fade==null?1:fade); c.lineWidth=4-i; c.beginPath(); c.arc(x,y,rr2,a-0.42,a+0.42); c.stroke(); } c.restore(); }
function hills(c,W){ c.fillStyle='#2e7d32'; c.beginPath(); c.moveTo(0,430); for(let x=0;x<=W;x+=40) c.lineTo(x,410-30*Math.sin(x/90)); c.lineTo(W,540); c.lineTo(0,540); c.closePath(); c.fill(); c.fillStyle='#1b5e20'; c.fillRect(0,440,W,100); }
function batShape(c,x,y,s,flap){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#37474f'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-20,-18-10*flap,-46,-6); c.quadraticCurveTo(-34,0,-30,10); c.quadraticCurveTo(-16,4,0,12);
  c.quadraticCurveTo(16,4,30,10); c.quadraticCurveTo(34,0,46,-6); c.quadraticCurveTo(20,-18-10*flap,0,0); c.fill(); c.beginPath(); c.arc(0,2,8,0,7); c.fill(); c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:11.5, short:"v = 2d/t",
hint:["speed","length"],
route:[{re:'\\b(echo|sonar|thunder|speed of sound|trueno)|\\beco\\b|velocidad del sonido', s:6},{kw:'sb', s:6}],
formula:'v = 2d ÷ t',
params:{ v:{l:'p.v',u:'m/s',min:100,max:6000,step:1,kind:'speed'}, t:{l:'p.t',u:'s',min:0.01,max:30,step:0.01} },
examples:[   // way = 2 for an echo (there and back), 1 for thunder; ref = distance (m) drawn at full size
  {id:'valley',set:{v:340,t:2},way:2,ref:700},
  {id:'sonar',set:{v:1500,t:0.8},way:2,ref:1200},
  {id:'bat',set:{v:340,t:0.02},way:2,ref:7},
  {id:'thunder',set:{v:340,t:3},way:1,ref:2400}
],
calc(p){ const s=p.v*p.t; return {s,d2:s/2,d1:s}; },
vals(p,r,ex){ const d=ex.way===2?r.d2:r.d1; const out=[[tx('v.v'),fmt(p.v)+' m/s'],[tx('v.t'),fm(p.t)+' s'],[tx('v.s'),fmt(r.s)+' m'],[tx('v.d'),fm(d)+' m ('+fm(d/1000)+' km)']];
  if(ex.way===2) out.push([tx('v.half'),fm(p.t/2)+' s']); return out; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const v=fmt(p.v), t=fm(p.t), s=fmt(r.s,2), d=ex.way===2?r.d2:r.d1, out=[], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={v,t,s,ms:fm(p.t*1000),d:fm(d),km:fm(d/1000)};
  out.push(S('ex.'+ex.id,o));
  out.push(S(ex.way===2?'speed2':'speed1',o));
  out.push(S('dist',o));
  if(ex.way===2) out.push(S('half.'+ex.id,o));
  else out.push(S(d<1000?'thM':'thKm',o)+' '+S(p.t<30?'close':'far'));
  const air=ex.id!=='sonar', real=air?340:1500;
  if(Math.abs(p.v/real-1)>0.15) out.push(S(air?'cAir':'cSea',{real:fmt(real)})+' '+S(p.v>real?'faster':'slower',{v,in:S(p.v>=4000?'in.steel':p.v>=1200?'in.water':p.v>=250?'in.air':'in.gas')}));
  out.push(S('try.'+ex.id));
  return out; },
talk(p,r,ex){ const d=ex.way===2?r.d2:r.d1;
  return [ex.way===2?tx('t1.echo',{t:fm(p.t),s:fmt(r.s),d:fm(d)}):tx('t1.one',{t:fm(p.t),d:fmt(d),km:fm(d/1000)}),
    tx('t2',{v:fmt(p.v)}), tx(ex.way===2?'t3.echo':'t3.one'), tx('t4.'+ex.id,{d:fm(d),ms:fm(p.t*1000),km:fm(d/1000)}), tx('t5'), tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, P=4, u=done?1:(t%P)/P, d=ex.way===2?r.d2:r.d1, frac=clamp(d/ex.ref,0.1,1), ink=THEME.ink;
  if(ex.id==='bat') sky(c,W,H,'#0b1026','#1c2a4a'); else if(ex.id==='thunder') sky(c,W,H,'#37474f','#78909c'); else sky(c,W,H);
  const shown=p.t*u, tl='⏱ t = '+fm(shown)+' s', ds='d = '+fm(d)+' m';
  if(ex.id==='sonar'){
    const sy=170, by=sy+60+frac*270, sx=330;
    c.fillStyle='#0d47a1'; c.fillRect(0,sy,W,H-sy); c.fillStyle='rgba(255,255,255,0.12)'; for(let i=0;i<W;i+=60) c.fillRect(i+(t*20%60),sy,30,3);
    c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(0,by); for(let x=0;x<=W;x+=40) c.lineTo(x,by+8*Math.sin(x/50)); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
    c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(sx-120,sy-30); c.lineTo(sx+120,sy-30); c.lineTo(sx+90,sy+16); c.lineTo(sx-90,sy+16); c.closePath(); c.fill(); c.fillStyle='#c62828'; c.fillRect(sx-40,sy-70,70,40);
    const L=by-sy-16; if(done){ arrow(c,sx-30,sy+20,sx-30,by-6,THEME.vel); arrow(c,sx+30,by-6,sx+30,sy+20,THEME.force); }
    else if(u<0.5) arcs(c,sx,sy+16,L*u*2+10,Math.PI/2,'#81d4fa'); else arcs(c,sx,by,L*(u-0.5)*2+10,-Math.PI/2,'#ff8a80');
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(sx+150,sy+16); c.lineTo(sx+150,by); c.stroke(); c.setLineDash([]);
    label(c,ds,sx+162,(sy+by)/2,THEME.gold,18,'left'); label(c,tx('c.sonar'),sx+162,by-20,'#ffe0b2',15,'left');
    label(c,tl,120,sy+60,ink,18);
  } else {
    const x0=ex.id==='thunder'?110:120, y=ex.id==='bat'?280:330, xR=x0+80+frac*600;
    if(ex.id==='valley'){ hills(c,W); c.fillStyle='#78909c'; c.beginPath(); c.moveTo(xR,440); c.lineTo(xR+10,300); c.lineTo(xR-6,220); c.lineTo(xR+30,150); c.lineTo(W,150); c.lineTo(W,440); c.closePath(); c.fill();
      person(c,x0,440,1.2,'#ffb74d'); if(!done&&u<0.08){ label(c,'👏',x0+34,y-30,ink,18); } }
    else if(ex.id==='bat'){ c.fillStyle='#e8eaf6'; c.beginPath(); c.arc(860,170,30,0,7); c.fill(); c.fillStyle='#1b2a1b'; c.fillRect(0,470,W,70);
      batShape(c,x0,y,1.3,done?0:Math.sin(t*12)); const wob=done?0:6*Math.sin(t*3); c.fillStyle='#ffe082'; c.beginPath(); c.ellipse(xR,y+wob,10,6,0,0,7); c.fill();
      c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; c.beginPath(); c.ellipse(xR-4,y-7+wob,7,4,-0.6,0,7); c.ellipse(xR+4,y-7+wob,7,4,0.6,0,7); c.stroke(); label(c,tx('c.bat'),xR,y+44,'#ffe082',15); }
    else { c.fillStyle='#455a64'; c.fillRect(0,440,W,100); person(c,x0,440,1.2,'#90caf9');
      c.fillStyle='#455a64'; [[0,0,60],[50,-20,70],[110,0,60],[60,20,55]].forEach(([dx,dy,R])=>{ c.beginPath(); c.arc(xR-40+dx,150+dy,R*0.8,0,7); c.fill(); });
      if(done||u<0.07){ c.strokeStyle='#fff59d'; c.lineWidth=6; c.beginPath(); c.moveTo(xR+20,190); c.lineTo(xR-10,280); c.lineTo(xR+15,290); c.lineTo(xR-20,420); c.stroke(); if(!done) label(c,tx('c.flash'),xR+60,240,'#fff59d',17,'left'); } }
    if(ex.way===2){ if(done){ arrow(c,x0+40,y-16,xR-10,y-16,THEME.vel); arrow(c,xR-10,y+16,x0+40,y+16,THEME.force); }
      else if(u<0.5) arcs(c,x0+30,y,(xR-x0-30)*u*2+10,0,'#81d4fa'); else arcs(c,xR,y,(xR-x0-30)*(u-0.5)*2+10,Math.PI,'#ff8a80');
      label(c,'→ '+fm(p.t/2)+' s',(x0+xR)/2,y-44,THEME.vel,15); label(c,'← '+fm(p.t/2)+' s',(x0+xR)/2,y+44,THEME.force,15); }
    else { const yS=y-60; if(done) arrow(c,xR-30,yS,x0+40,yS,THEME.force); else arcs(c,xR-20,yS,(xR-x0-60)*u+10,Math.PI,'#ffcc80');
      label(c,'← '+fm(p.t)+' s',(x0+xR)/2,yS-40,THEME.force,15); }
    const yd=ex.id==='bat'?380:470; c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(x0,yd); c.lineTo(xR,yd); c.stroke(); c.setLineDash([]);
    label(c,ds,(x0+xR)/2,yd+24,THEME.gold,18); label(c,tl,150,ex.id==='bat'?110:200,ink,18);
  }
  const L=ex.way===2?['v = '+fmt(p.v)+' m/s','t = '+fm(p.t)+' s','v × t = '+fmt(r.s)+' m','d = v × t ÷ 2 = '+fm(d)+' m']:['v = '+fmt(p.v)+' m/s','t = '+fm(p.t)+' s','d = v × t = '+fm(d)+' m'];
  readout(c,L,W-300,12);
},
problems(p,r,ex){
  const echo=ex.way===2, d=echo?r.d2:r.d1;
  const cur=echo?{from:true,q:tx('q1',{t:fm(p.t),v:fmt(p.v)}),steps:['v × t = '+fmt(p.v)+' × '+fm(p.t)+' = '+fmt(r.s)+' m',tx('s1b'),`d = ${fmt(r.s)} ÷ 2`],ans:`d = ${fm(d)} m`}
    :{from:true,q:tx('q1t',{t:fm(p.t),v:fmt(p.v)}),steps:['d = v × t',`d = ${fmt(p.v)} × ${fm(p.t)}`],ans:`d = ${fm(d)} m (${fm(d/1000)} km)`};
  const v2=pick([330,340,350]), t2=pick([0.5,1,1.5,2]), d2=v2*t2/2;
  const q2={q:tx('q2',{d:fmt(d2),t:t2}),steps:['2d = v × t → v = 2d ÷ t',`v = 2 × ${fmt(d2)} ÷ ${t2}`],ans:`v = ${v2} m/s`};
  const t3=pick([0.4,0.6,1,2,3]);
  const q3={q:tx('q3',{t:t3}),steps:[tx('s3a'),`d = 1500 × ${t3} ÷ 2`],ans:`d = ${fmt(1500*t3/2)} m`};
  const t4=pick([3,4.5,6,9]);
  const q4={q:tx('q4',{t:t4}),steps:['d = v × t',`d = 340 × ${t4}`],ans:`d = ${fmt(340*t4)} m (${fmt(340*t4/1000)} km)`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const way=(x.ex||x.law.examples[0]).way||2; let v=null,t=null,d=null;
  const ms=MS.exec(q), sc=SEC.exec(q), km=KM.exec(q);
  if(ms){ t=+ms[1]/1000; take(+ms[1]); } else if(sc){ t=+sc[1]; take(t); }
  const vs=x.byKind('speed'); if(vs[0]) v=vs[0].v*vs[0].f;
  const ls=x.byKind('length'); if(ls[0]) d=ls[0].v*ls[0].f; else if(km){ d=+km[1]*1000; take(+km[1]); }
  if(v==null&&x.KW.water&&x.has(q,x.KW.water)) v=1500;
  if(v!=null) setP('v',v,v===1500&&!vs[0]?tx('und.water'):null);
  if(t!=null) setP('t',t);
  if(d!=null){ const V=v!=null?v:x.p.v;
    if(t==null) setP('t',way*d/V,tx('und.t',{d:fm(d),t:fm(way*d/V)}));
    else if(v==null) setP('v',way*d/t,tx('und.v',{d:fm(d),v:fmt(way*d/t)})); }
},
tests:[
  ["en","echo in a valley: I clap and hear it back after 2 seconds, sound at 340 m/s","valley",{"v":340,"t":2}],
  ["en","shout at a cliff 170 m away; how long until the echo?","valley",{"v":340,"t":1}],
  ["en","ship sonar: the echo returns from the sea bed after 0.8 s","sonar",{"v":1500,"t":0.8}],
  ["en","a bat hears the echo from an insect after 20 ms","bat",{"v":340,"t":0.02}],
  ["en","thunder heard 3 s after the lightning flash","thunder",{"v":340,"t":3}],
  ["es","eco en un valle: aplaudo y lo oigo 2 segundos después","valley",{"v":340,"t":2}],
  ["es","un trueno se oye 6 s después del relámpago","thunder",{"v":340,"t":6}],
  ["hi","घाटी में ताली की प्रतिध्वनि 2 सेकंड बाद सुनाई दी","valley",{"v":340,"t":2}],
  ["hi","जहाज़ का सोनार: समुद्र तल से गूँज 0.8 सेकंड में लौटी","sonar",{"v":1500,"t":0.8}],
  ["te","మెరుపు తర్వాత 3 సెకన్లకు ఉరుము వినిపించింది","thunder",{"v":340,"t":3}],
  ["te","గబ్బిలానికి కీటకం నుండి ప్రతిధ్వని 20 ms లో వచ్చింది","bat",{"v":340,"t":0.02}],
  ["ta","கப்பல் சோனார்: கடல் தரையிலிருந்து எதிரொலி 0.8 வினாடியில் திரும்பியது","sonar",{"v":1500,"t":0.8}],
  ["ta","மின்னலுக்குப் பின் 3 வினாடியில் இடி கேட்டது","thunder",{"v":340,"t":3}],
  ["kn","ಕಣಿವೆಯಲ್ಲಿ ಚಪ್ಪಾಳೆಯ ಪ್ರತಿಧ್ವನಿ 2 ಸೆಕೆಂಡ್ ನಂತರ ಕೇಳಿಸಿತು","valley",{"v":340,"t":2}],
  ["kn","ಬಾವಲಿಗೆ ಕೀಟದಿಂದ ಪ್ರತಿಧ್ವನಿ 20 ms ನಲ್ಲಿ ಬಂತು","bat",{"v":340,"t":0.02}]
],
i18n:{
 en:{
  "sw.ex.valley":"You shout in a valley and hear the echo (the sound bouncing back from a cliff) after {t} s (seconds).","sw.ex.sonar":"A ship sends a sound pulse down to the sea bed and hears the echo come back after {t} s (seconds).","sw.ex.bat":"A bat sends a click and hears the echo from an insect after {t} s (seconds): {ms} thousandths of a second.","sw.ex.thunder":"You see a lightning flash, then hear the thunder {t} s (seconds) later.","sw.speed2":"Sound moves at a fixed <b>speed</b>, here {v} m/s (metres each second). So <b>distance = speed × time</b>. An echo goes <b>there and back</b>, so the object is half that distance away.","sw.speed1":"Sound moves at a fixed <b>speed</b>, here {v} m/s (metres each second). So <b>distance = speed × time</b>. Light arrives almost at once, so only the sound's time counts.","sw.dist":"Distance the sound travels = {v} × {t} = <b>{s} m</b>.","sw.half.valley":"Half of it, because of there and back: {s} ÷ 2 = <b>{d} m</b>. So the cliff is {d} m away.","sw.half.sonar":"Half of it, because of there and back: {s} ÷ 2 = <b>{d} m</b>. So the sea is {d} m deep here.","sw.half.bat":"Half of it, because of there and back: {s} ÷ 2 = <b>{d} m</b>. So the insect is {d} m from the bat.","sw.thM":"So the lightning struck only <b>{d} m</b> away.","sw.thKm":"So the lightning struck about <b>{km} km</b> away (kilometres: 1 km = 1,000 m).","sw.close":"The gap is under 30 seconds: the storm is close, so go indoors.","sw.far":"Storms move fast: if the gap gets under 30 seconds, go indoors.","sw.cAir":"Careful: in air sound really goes about {real} m/s.","sw.cSea":"Careful: in sea water sound really goes about {real} m/s.","sw.faster":"{v} m/s is faster, like sound {in}.","sw.slower":"{v} m/s is slower, like sound {in}.","sw.in.steel":"in steel","sw.in.water":"in water","sw.in.air":"in air","sw.in.gas":"in a very cold or light gas","sw.try.valley":"Try it: double the time slider and watch the cliff distance double.","sw.try.sonar":"Try it: double the time slider and watch the sea bed distance double.","sw.try.bat":"Try it: double the time slider and watch the insect distance double.","sw.try.thunder":"Try it: double the time slider and watch the lightning distance double.",
  "name":"Speed of Sound & Echo",
  "t5":"Sound is made by vibrations and needs a medium (solid, liquid or gas). A ringing bell in a jar goes quiet as the air is pumped out; in space astronauts talk by radio. Light can cross a vacuum, sound cannot.","t6":"Reverberation: in a big hall the sound reflects again and again and lingers. Curtains, carpets, soft seats and wall panels absorb it. A separate echo is heard only if the wall is at least about 17 m away (sound stays in the ear about 0.1 s).",
  "fsub":"an echo goes there and back, so the path is 2d; thunder comes one way only: d = v × t",
  "idea":"Sound travels at a fixed speed through air (about 340 m/s). Time an echo or the thunder and you can work out the distance.",
  "p.v":"speed of sound v","p.t":"time t",
  "ex.valley":"⛰️ Echo in a valley","ex.sonar":"🚢 Ship sonar","ex.bat":"🦇 Bat hunting insects","ex.thunder":"⛈️ Lightning, then thunder",
  "v.v":"speed of sound","v.t":"time measured","v.s":"distance the sound travels","v.d":"distance d","v.half":"time each way",
  "t1.echo":"In {t} s the sound travels v × t = {s} m. That is there and back, so the distance is half of it: d = {d} m.",
  "t1.one":"The flash reaches us almost at once; the thunder takes {t} s. So the lightning is d = v × t = {d} m away ({km} km).",
  "t2":"Sound needs a material to travel through: about 340 m/s in air, 1500 m/s in water, 5000 m/s in steel, and it cannot cross empty space. On the board: {v} m/s.",
  "t3.echo":"Ask: why must you stand at least 17 m from a wall to hear a separate echo? (The ear holds a sound for about 0.1 s: 340 × 0.1 ÷ 2 = 17 m.)",
  "t3.one":"Ask: why do we see the lightning before we hear the thunder? (Light is almost a million times faster than sound.)",
  "t4.valley":"Mountains and big empty halls give echoes. Cinema halls use soft curtains and wall panels to soak up sound so that echoes do not blur speech.",
  "t4.sonar":"Ships send short ultrasonic pulses down and time the echo to map the sea bed and find shoals of fish. Here the sea is {d} m deep.",
  "t4.bat":"Bats send very high-pitched clicks and listen for the echoes. An echo after {ms} thousandths of a second means an insect {d} m away.",
  "t4.thunder":"Count the seconds from flash to thunder and divide by 3 to get the distance in km (here about {km} km). If the gap is under 30 s, go indoors.",
  "q1":"On the board: an echo comes back after {t} s. Sound travels at {v} m/s. How far away is the reflecting surface?",
  "s1b":"The sound went there and back, so halve it",
  "q1t":"On the board: thunder is heard {t} s after the lightning flash. Sound travels at {v} m/s. How far away is the lightning?",
  "q2":"A student claps {d} m in front of a tall wall and hears the echo {t} s later. What is the speed of sound?",
  "q3":"A ship's sonar pulse returns from the sea bed after {t} s. Sound travels at 1500 m/s in sea water. How deep is the sea?",
  "s3a":"Echo: depth d = v × t ÷ 2",
  "q4":"Thunder is heard {t} s after a lightning flash. Taking the speed of sound as 340 m/s, how far away was the lightning?",
  "und.t":"distance {d} m → t = {t} s","und.v":"distance {d} m → v = {v} m/s","und.water":"in water: v = 1500 m/s",
  "c.sonar":"sea bed","c.bat":"insect","c.flash":"flash!"
 },
 es:{
  "sw.ex.valley":"Gritas en un valle y oyes el eco (el sonido que rebota en un acantilado) después de {t} s (segundos).","sw.ex.sonar":"Un barco envía un pulso de sonido hacia el fondo del mar y oye volver el eco después de {t} s (segundos).","sw.ex.bat":"Un murciélago emite un chasquido y oye el eco de un insecto después de {t} s (segundos): {ms} milésimas de segundo.","sw.ex.thunder":"Ves el destello de un relámpago y oyes el trueno {t} s (segundos) después.","sw.speed2":"El sonido viaja a una <b>velocidad</b> fija, aquí {v} m/s (metros cada segundo). Así que <b>distancia = velocidad × tiempo</b>. Un eco va <b>de ida y vuelta</b>, así que el objeto está a la mitad de esa distancia.","sw.speed1":"El sonido viaja a una <b>velocidad</b> fija, aquí {v} m/s (metros cada segundo). Así que <b>distancia = velocidad × tiempo</b>. La luz llega casi al instante, así que solo cuenta el tiempo del sonido.","sw.dist":"Distancia que recorre el sonido = {v} × {t} = <b>{s} m</b>.","sw.half.valley":"La mitad, por ser ida y vuelta: {s} ÷ 2 = <b>{d} m</b>. Así que el acantilado está a {d} m.","sw.half.sonar":"La mitad, por ser ida y vuelta: {s} ÷ 2 = <b>{d} m</b>. Así que el mar tiene aquí {d} m de profundidad.","sw.half.bat":"La mitad, por ser ida y vuelta: {s} ÷ 2 = <b>{d} m</b>. Así que el insecto está a {d} m del murciélago.","sw.thM":"Así que el rayo cayó a solo <b>{d} m</b>.","sw.thKm":"Así que el rayo cayó a unos <b>{km} km</b> (kilómetros: 1 km = 1,000 m).","sw.close":"La espera es de menos de 30 segundos: la tormenta está cerca, así que entra a un lugar cerrado.","sw.far":"Las tormentas se mueven rápido: si la espera baja de 30 segundos, entra a un lugar cerrado.","sw.cAir":"Cuidado: en el aire el sonido va en realidad a unos {real} m/s.","sw.cSea":"Cuidado: en el agua de mar el sonido va en realidad a unos {real} m/s.","sw.faster":"{v} m/s es más rápido, como el sonido {in}.","sw.slower":"{v} m/s es más lento, como el sonido {in}.","sw.in.steel":"en el acero","sw.in.water":"en el agua","sw.in.air":"en el aire","sw.in.gas":"en un gas muy frío o muy ligero","sw.try.valley":"Pruébalo: duplica el control de tiempo y mira cómo se duplica la distancia al acantilado.","sw.try.sonar":"Pruébalo: duplica el control de tiempo y mira cómo se duplica la distancia al fondo del mar.","sw.try.bat":"Pruébalo: duplica el control de tiempo y mira cómo se duplica la distancia al insecto.","sw.try.thunder":"Pruébalo: duplica el control de tiempo y mira cómo se duplica la distancia al rayo.",
  "name":"Velocidad del sonido y eco",
  "t5":"El sonido se produce por vibraciones y necesita un medio (sólido, líquido o gas). Un timbre dentro de una campana de vidrio deja de oírse al sacar el aire; en el espacio los astronautas hablan por radio. La luz cruza el vacío, el sonido no.","t6":"Reverberación: en un salón grande el sonido se refleja una y otra vez y se prolonga. Cortinas, alfombras, asientos blandos y paneles lo absorben. Solo se oye un eco aparte si la pared está a unos 17 m o más (el sonido dura en el oído unos 0,1 s).",
  "fsub":"un eco va y vuelve, así que el recorrido es 2d; el trueno solo viene en un sentido: d = v × t",
  "idea":"El sonido viaja a una velocidad fija por el aire (unos 340 m/s). Si mides el tiempo de un eco o de un trueno, puedes calcular la distancia.",
  "p.v":"velocidad del sonido v","p.t":"tiempo t",
  "ex.valley":"⛰️ Eco en un valle","ex.sonar":"🚢 Sonar de un barco","ex.bat":"🦇 Murciélago cazando insectos","ex.thunder":"⛈️ Relámpago y luego trueno",
  "v.v":"velocidad del sonido","v.t":"tiempo medido","v.s":"distancia que recorre el sonido","v.d":"distancia d","v.half":"tiempo de ida (y de vuelta)",
  "t1.echo":"En {t} s el sonido recorre v × t = {s} m. Eso es ida y vuelta, así que la distancia es la mitad: d = {d} m.",
  "t1.one":"El destello nos llega casi al instante; el trueno tarda {t} s. Así que el rayo está a d = v × t = {d} m ({km} km).",
  "t2":"El sonido necesita un material para viajar: unos 340 m/s en el aire, 1500 m/s en el agua, 5000 m/s en el acero, y no cruza el vacío. En la pizarra: {v} m/s.",
  "t3.echo":"Pregunta: ¿por qué hay que estar al menos a 17 m de una pared para oír un eco separado? (El oído retiene un sonido unos 0.1 s: 340 × 0.1 ÷ 2 = 17 m.)",
  "t3.one":"Pregunta: ¿por qué vemos el relámpago antes de oír el trueno? (La luz es casi un millón de veces más rápida que el sonido.)",
  "t4.valley":"Las montañas y las salas grandes y vacías dan eco. Los cines usan cortinas y paneles blandos para absorber el sonido y que el eco no emborrone las voces.",
  "t4.sonar":"Los barcos envían pulsos cortos de ultrasonido hacia abajo y miden el eco para trazar el fondo del mar y encontrar bancos de peces. Aquí el mar tiene {d} m de profundidad.",
  "t4.bat":"Los murciélagos emiten chasquidos muy agudos y escuchan los ecos. Un eco a las {ms} milésimas de segundo indica un insecto a {d} m.",
  "t4.thunder":"Cuenta los segundos del destello al trueno y divide entre 3 para tener la distancia en km (aquí unos {km} km). Si son menos de 30 s, entra a un edificio.",
  "q1":"En la pizarra: un eco vuelve a los {t} s. El sonido viaja a {v} m/s. ¿A qué distancia está la superficie que lo refleja?",
  "s1b":"El sonido fue y volvió, así que se divide entre dos",
  "q1t":"En la pizarra: el trueno se oye {t} s después del destello. El sonido viaja a {v} m/s. ¿A qué distancia cayó el rayo?",
  "q2":"Un alumno aplaude a {d} m de una pared alta y oye el eco {t} s después. ¿Cuál es la velocidad del sonido?",
  "q3":"El pulso del sonar de un barco vuelve del fondo del mar a los {t} s. En el agua de mar el sonido viaja a 1500 m/s. ¿Qué profundidad tiene el mar?",
  "s3a":"Eco: profundidad d = v × t ÷ 2",
  "q4":"Un trueno se oye {t} s después de un relámpago. Con una velocidad del sonido de 340 m/s, ¿a qué distancia cayó el rayo?",
  "und.t":"distancia {d} m → t = {t} s","und.v":"distancia {d} m → v = {v} m/s","und.water":"en el agua: v = 1500 m/s",
  "c.sonar":"fondo del mar","c.bat":"insecto","c.flash":"¡destello!"
 },
 hi:{
  "sw.ex.valley":"आप घाटी में चिल्लाते हैं और {t} s (सेकंड) बाद प्रतिध्वनि (चट्टान से टकराकर लौटी ध्वनि) सुनते हैं।","sw.ex.sonar":"एक जहाज़ समुद्र तल की ओर ध्वनि का एक स्पंद भेजता है और {t} s (सेकंड) बाद प्रतिध्वनि लौटती सुनता है।","sw.ex.bat":"एक चमगादड़ एक क्लिक की आवाज़ भेजता है और {t} s (सेकंड) बाद एक कीड़े से प्रतिध्वनि सुनता है: यानी सेकंड के {ms} हज़ारवें हिस्से।","sw.ex.thunder":"आप बिजली की चमक देखते हैं, फिर {t} s (सेकंड) बाद गरज सुनते हैं।","sw.speed2":"ध्वनि एक निश्चित <b>चाल</b> से चलती है, यहाँ {v} m/s (हर सेकंड कितने मीटर)। इसलिए <b>दूरी = चाल × समय</b>। प्रतिध्वनि <b>जाती है और लौटती है</b>, इसलिए वस्तु उस दूरी के आधे पर है।","sw.speed1":"ध्वनि एक निश्चित <b>चाल</b> से चलती है, यहाँ {v} m/s (हर सेकंड कितने मीटर)। इसलिए <b>दूरी = चाल × समय</b>। प्रकाश लगभग तुरंत पहुँच जाता है, इसलिए सिर्फ़ ध्वनि का समय गिना जाता है।","sw.dist":"ध्वनि द्वारा तय दूरी = {v} × {t} = <b>{s} m</b>।","sw.half.valley":"जाने और लौटने के कारण इसका आधा: {s} ÷ 2 = <b>{d} m</b>। इसलिए चट्टान {d} m दूर है।","sw.half.sonar":"जाने और लौटने के कारण इसका आधा: {s} ÷ 2 = <b>{d} m</b>। इसलिए यहाँ समुद्र {d} m गहरा है।","sw.half.bat":"जाने और लौटने के कारण इसका आधा: {s} ÷ 2 = <b>{d} m</b>। इसलिए कीड़ा चमगादड़ से {d} m दूर है।","sw.thM":"इसलिए बिजली सिर्फ़ <b>{d} m</b> दूर गिरी।","sw.thKm":"इसलिए बिजली लगभग <b>{km} km</b> दूर गिरी (किलोमीटर: 1 km = 1,000 m)।","sw.close":"अंतर 30 सेकंड से कम है: तूफ़ान पास है, इसलिए घर के अंदर जाइए।","sw.far":"तूफ़ान तेज़ी से बढ़ते हैं: अगर अंतर 30 सेकंड से कम हो जाए, तो घर के अंदर जाइए।","sw.cAir":"ध्यान दीजिए: हवा में ध्वनि असल में लगभग {real} m/s से चलती है।","sw.cSea":"ध्यान दीजिए: समुद्र के पानी में ध्वनि असल में लगभग {real} m/s से चलती है।","sw.faster":"{v} m/s ज़्यादा तेज़ है, जैसे {in} ध्वनि।","sw.slower":"{v} m/s ज़्यादा धीमा है, जैसे {in} ध्वनि।","sw.in.steel":"इस्पात में","sw.in.water":"पानी में","sw.in.air":"हवा में","sw.in.gas":"बहुत ठंडी या हल्की गैस में","sw.try.valley":"करके देखिए: समय का स्लाइडर दोगुना कीजिए और चट्टान की दूरी को दोगुना होते देखिए।","sw.try.sonar":"करके देखिए: समय का स्लाइडर दोगुना कीजिए और समुद्र तल की दूरी को दोगुना होते देखिए।","sw.try.bat":"करके देखिए: समय का स्लाइडर दोगुना कीजिए और कीड़े की दूरी को दोगुना होते देखिए।","sw.try.thunder":"करके देखिए: समय का स्लाइडर दोगुना कीजिए और बिजली की दूरी को दोगुना होते देखिए।",
  "name":"ध्वनि की चाल और प्रतिध्वनि",
  "t5":"ध्वनि कंपन से बनती है और उसे माध्यम (ठोस, द्रव या गैस) चाहिए। बेलजार में बजती घंटी हवा निकालने पर धीमी हो जाती है; अंतरिक्ष में यात्री रेडियो से बात करते हैं। प्रकाश निर्वात पार कर सकता है, ध्वनि नहीं।","t6":"अनुरणन: बड़े हॉल में ध्वनि बार-बार परावर्तित होकर देर तक गूँजती है। पर्दे, कालीन, नरम सीटें और दीवार के पैनल इसे सोख लेते हैं। अलग प्रतिध्वनि तभी सुनाई देती है जब दीवार कम से कम लगभग 17 m दूर हो (ध्वनि कान में लगभग 0.1 s रहती है)।",
  "fsub":"प्रतिध्वनि जाकर लौटती है, इसलिए रास्ता 2d है; गरज केवल एक ओर से आती है: d = v × t",
  "idea":"ध्वनि हवा में एक निश्चित चाल (लगभग 340 m/s) से चलती है। प्रतिध्वनि या गरज का समय मापकर दूरी निकाली जा सकती है।",
  "p.v":"ध्वनि की चाल v","p.t":"समय t",
  "ex.valley":"⛰️ घाटी में प्रतिध्वनि","ex.sonar":"🚢 जहाज़ का सोनार","ex.bat":"🦇 कीड़े पकड़ता चमगादड़","ex.thunder":"⛈️ पहले चमक, फिर गरज",
  "v.v":"ध्वनि की चाल","v.t":"मापा गया समय","v.s":"ध्वनि द्वारा तय दूरी","v.d":"दूरी d","v.half":"एक ओर का समय",
  "t1.echo":"{t} s में ध्वनि v × t = {s} m चलती है। यह जाना और लौटना है, इसलिए दूरी इसकी आधी है: d = {d} m।",
  "t1.one":"चमक हम तक लगभग तुरंत पहुँचती है; गरज {t} s लेती है। इसलिए बिजली d = v × t = {d} m ({km} km) दूर गिरी।",
  "t2":"ध्वनि को चलने के लिए माध्यम चाहिए: हवा में लगभग 340 m/s, पानी में 1500 m/s, स्टील में 5000 m/s; निर्वात में ध्वनि नहीं चलती। बोर्ड पर: {v} m/s।",
  "t3.echo":"पूछिए: अलग प्रतिध्वनि सुनने के लिए दीवार से कम से कम 17 m दूर क्यों खड़ा होना पड़ता है? (कान में ध्वनि लगभग 0.1 s टिकती है: 340 × 0.1 ÷ 2 = 17 m।)",
  "t3.one":"पूछिए: हमें बिजली की चमक गरज से पहले क्यों दिखती है? (प्रकाश ध्वनि से लगभग दस लाख गुना तेज़ है।)",
  "t4.valley":"पहाड़ और बड़े खाली हॉल प्रतिध्वनि देते हैं। सिनेमा हॉल में मुलायम पर्दे और पैनल ध्वनि सोख लेते हैं ताकि आवाज़ धुंधली न हो।",
  "t4.sonar":"जहाज़ नीचे की ओर छोटे पराश्रव्य स्पंद भेजते हैं और प्रतिध्वनि का समय मापकर समुद्र तल का नक्शा बनाते हैं व मछलियों के झुंड ढूँढते हैं। यहाँ समुद्र {d} m गहरा है।",
  "t4.bat":"चमगादड़ बहुत ऊँची आवृत्ति की चटक ध्वनि भेजकर प्रतिध्वनि सुनते हैं। सेकंड के {ms} हज़ारवें भाग में प्रतिध्वनि का अर्थ है कि कीड़ा {d} m दूर है।",
  "t4.thunder":"चमक से गरज तक सेकंड गिनें और 3 से भाग दें: दूरी km में मिलती है (यहाँ लगभग {km} km)। अंतर 30 s से कम हो तो घर के अंदर चले जाएँ।",
  "q1":"बोर्ड पर: प्रतिध्वनि {t} s बाद लौटती है। ध्वनि की चाल {v} m/s है। परावर्तक सतह कितनी दूर है?",
  "s1b":"ध्वनि जाकर लौटी, इसलिए आधा करें",
  "q1t":"बोर्ड पर: बिजली चमकने के {t} s बाद गरज सुनाई दी। ध्वनि की चाल {v} m/s है। बिजली कितनी दूर गिरी?",
  "q2":"एक छात्र ऊँची दीवार से {d} m दूर ताली बजाता है और {t} s बाद प्रतिध्वनि सुनता है। ध्वनि की चाल कितनी है?",
  "q3":"जहाज़ के सोनार का स्पंद {t} s बाद समुद्र तल से लौटता है। समुद्री पानी में ध्वनि की चाल 1500 m/s है। समुद्र कितना गहरा है?",
  "s3a":"प्रतिध्वनि: गहराई d = v × t ÷ 2",
  "q4":"बिजली चमकने के {t} s बाद गरज सुनाई देती है। ध्वनि की चाल 340 m/s मानकर बताइए कि बिजली कितनी दूर गिरी?",
  "und.t":"दूरी {d} m → t = {t} s","und.v":"दूरी {d} m → v = {v} m/s","und.water":"पानी में: v = 1500 m/s",
  "c.sonar":"समुद्र तल","c.bat":"कीड़ा","c.flash":"चमक!"
 },
 te:{
  "sw.ex.valley":"మీరు లోయలో అరిచి {t} s (సెకన్ల) తర్వాత ప్రతిధ్వని (కొండ నుంచి తిరిగి వచ్చిన ధ్వని) వింటారు.","sw.ex.sonar":"ఒక ఓడ సముద్రపు అడుగుకు ఒక ధ్వని స్పందాన్ని పంపి {t} s (సెకన్ల) తర్వాత ప్రతిధ్వని తిరిగి రావడం వింటుంది.","sw.ex.bat":"ఒక గబ్బిలం ఒక క్లిక్ శబ్దం చేసి {t} s (సెకన్ల) తర్వాత ఒక కీటకం నుంచి ప్రతిధ్వని వింటుంది: అంటే సెకనులో {ms} వెయ్యో వంతులు.","sw.ex.thunder":"మీరు మెరుపు చూస్తారు, తర్వాత {t} s (సెకన్ల) కు ఉరుము వింటారు.","sw.speed2":"ధ్వని ఒక స్థిర <b>వేగంతో</b> ప్రయాణిస్తుంది, ఇక్కడ {v} m/s (ప్రతి సెకనుకు మీటర్లు). కాబట్టి <b>దూరం = వేగం × కాలం</b>. ప్రతిధ్వని <b>వెళ్లి తిరిగి వస్తుంది</b>, కాబట్టి వస్తువు ఆ దూరంలో సగం దూరంలో ఉంటుంది.","sw.speed1":"ధ్వని ఒక స్థిర <b>వేగంతో</b> ప్రయాణిస్తుంది, ఇక్కడ {v} m/s (ప్రతి సెకనుకు మీటర్లు). కాబట్టి <b>దూరం = వేగం × కాలం</b>. కాంతి దాదాపు వెంటనే చేరుతుంది, కాబట్టి ధ్వని కాలమే లెక్కలోకి వస్తుంది.","sw.dist":"ధ్వని ప్రయాణించిన దూరం = {v} × {t} = <b>{s} m</b>.","sw.half.valley":"వెళ్లి తిరిగి రావడం వల్ల దాంట్లో సగం: {s} ÷ 2 = <b>{d} m</b>. కాబట్టి కొండ {d} m దూరంలో ఉంది.","sw.half.sonar":"వెళ్లి తిరిగి రావడం వల్ల దాంట్లో సగం: {s} ÷ 2 = <b>{d} m</b>. కాబట్టి ఇక్కడ సముద్రం {d} m లోతు.","sw.half.bat":"వెళ్లి తిరిగి రావడం వల్ల దాంట్లో సగం: {s} ÷ 2 = <b>{d} m</b>. కాబట్టి కీటకం గబ్బిలం నుంచి {d} m దూరంలో ఉంది.","sw.thM":"కాబట్టి పిడుగు కేవలం <b>{d} m</b> దూరంలో పడింది.","sw.thKm":"కాబట్టి పిడుగు సుమారు <b>{km} km</b> దూరంలో పడింది (కిలోమీటర్లు: 1 km = 1,000 m).","sw.close":"తేడా 30 సెకన్ల కంటే తక్కువ: తుఫాను దగ్గరలో ఉంది, కాబట్టి ఇంట్లోకి వెళ్లండి.","sw.far":"తుఫానులు వేగంగా కదులుతాయి: తేడా 30 సెకన్ల కంటే తగ్గితే ఇంట్లోకి వెళ్లండి.","sw.cAir":"జాగ్రత్త: గాలిలో ధ్వని నిజానికి సుమారు {real} m/s వేగంతో వెళ్తుంది.","sw.cSea":"జాగ్రత్త: సముద్రపు నీటిలో ధ్వని నిజానికి సుమారు {real} m/s వేగంతో వెళ్తుంది.","sw.faster":"{v} m/s ఎక్కువ వేగం, {in} ధ్వనిలాగా.","sw.slower":"{v} m/s తక్కువ వేగం, {in} ధ్వనిలాగా.","sw.in.steel":"ఉక్కులో","sw.in.water":"నీటిలో","sw.in.air":"గాలిలో","sw.in.gas":"చాలా చల్లని లేదా తేలికైన వాయువులో","sw.try.valley":"ప్రయత్నించండి: కాలం స్లైడర్‌ను రెట్టింపు చేసి కొండ దూరం రెట్టింపవడం చూడండి.","sw.try.sonar":"ప్రయత్నించండి: కాలం స్లైడర్‌ను రెట్టింపు చేసి సముద్రపు అడుగు దూరం రెట్టింపవడం చూడండి.","sw.try.bat":"ప్రయత్నించండి: కాలం స్లైడర్‌ను రెట్టింపు చేసి కీటకం దూరం రెట్టింపవడం చూడండి.","sw.try.thunder":"ప్రయత్నించండి: కాలం స్లైడర్‌ను రెట్టింపు చేసి పిడుగు దూరం రెట్టింపవడం చూడండి.",
  "name":"ధ్వని వేగం, ప్రతిధ్వని",
  "t5":"ధ్వని కంపనాల వల్ల పుడుతుంది, దానికి యానకం (ఘన, ద్రవ లేదా వాయువు) కావాలి. గాజు జాడీలో మోగే గంట, గాలిని బయటకు తీస్తే నెమ్మదిగా వినిపించదు; అంతరిక్షంలో వ్యోమగాములు రేడియో ద్వారా మాట్లాడతారు. కాంతి శూన్యాన్ని దాటగలదు, ధ్వని దాటలేదు.","t6":"అనురణనం: పెద్ద హాలులో ధ్వని మళ్ళీ మళ్ళీ పరావర్తనం చెంది చాలాసేపు వినిపిస్తుంది. పరదాలు, తివాచీలు, మెత్తని కుర్చీలు, గోడ పలకలు దాన్ని పీల్చుకుంటాయి. గోడ కనీసం సుమారు 17 m దూరంలో ఉంటేనే వేరే ప్రతిధ్వని వినిపిస్తుంది (ధ్వని చెవిలో సుమారు 0.1 s ఉంటుంది).",
  "fsub":"ప్రతిధ్వని వెళ్లి తిరిగి వస్తుంది, కాబట్టి మార్గం 2d; ఉరుము ఒకే వైపు వస్తుంది: d = v × t",
  "idea":"గాలిలో ధ్వని ఒక స్థిర వేగంతో (సుమారు 340 m/s) ప్రయాణిస్తుంది. ప్రతిధ్వని లేదా ఉరుము సమయం కొలిస్తే దూరం కనుగొనవచ్చు.",
  "p.v":"ధ్వని వేగం v","p.t":"కాలం t",
  "ex.valley":"⛰️ లోయలో ప్రతిధ్వని","ex.sonar":"🚢 ఓడ సోనార్","ex.bat":"🦇 కీటకాలను వేటాడే గబ్బిలం","ex.thunder":"⛈️ ముందు మెరుపు, తర్వాత ఉరుము",
  "v.v":"ధ్వని వేగం","v.t":"కొలిచిన కాలం","v.s":"ధ్వని ప్రయాణించిన దూరం","v.d":"దూరం d","v.half":"ఒక వైపు కాలం",
  "t1.echo":"{t} s లో ధ్వని v × t = {s} m ప్రయాణిస్తుంది. అది వెళ్లి రావడం, కాబట్టి దూరం అందులో సగం: d = {d} m.",
  "t1.one":"మెరుపు దాదాపు వెంటనే మనకు చేరుతుంది; ఉరుముకు {t} s పడుతుంది. కాబట్టి పిడుగు d = v × t = {d} m ({km} km) దూరంలో ఉంది.",
  "t2":"ధ్వని ప్రయాణానికి యానకం కావాలి: గాలిలో సుమారు 340 m/s, నీటిలో 1500 m/s, ఉక్కులో 5000 m/s; శూన్యంలో ధ్వని ప్రయాణించదు. బోర్డుపై: {v} m/s.",
  "t3.echo":"అడగండి: విడిగా ప్రతిధ్వని వినాలంటే గోడ నుంచి కనీసం 17 m దూరంలో ఎందుకు నిలబడాలి? (చెవిలో ధ్వని సుమారు 0.1 s నిలుస్తుంది: 340 × 0.1 ÷ 2 = 17 m.)",
  "t3.one":"అడగండి: ఉరుము వినిపించే ముందే మెరుపు ఎందుకు కనిపిస్తుంది? (కాంతి ధ్వని కంటే దాదాపు పది లక్షల రెట్లు వేగం.)",
  "t4.valley":"కొండలు, పెద్ద ఖాళీ హాళ్లు ప్రతిధ్వనిస్తాయి. సినిమా హాళ్లలో మెత్తని తెరలు, ప్యానెళ్లు ధ్వనిని పీల్చుకుని మాటలు అస్పష్టం కాకుండా చూస్తాయి.",
  "t4.sonar":"ఓడలు కిందికి చిన్న అతిధ్వని స్పందనలు పంపి, ప్రతిధ్వని సమయం కొలిచి సముద్ర గర్భం పటం గీస్తాయి, చేపల గుంపులను కనుగొంటాయి. ఇక్కడ సముద్రం లోతు {d} m.",
  "t4.bat":"గబ్బిలాలు చాలా ఎక్కువ పిచ్ గల క్లిక్ శబ్దాలు పంపి ప్రతిధ్వనులు వింటాయి. సెకనులో {ms} వేయవ వంతులో ప్రతిధ్వని వస్తే కీటకం {d} m దూరంలో ఉంది.",
  "t4.thunder":"మెరుపు నుంచి ఉరుము వరకు సెకన్లు లెక్కించి 3 తో భాగిస్తే దూరం km లో వస్తుంది (ఇక్కడ సుమారు {km} km). తేడా 30 s కంటే తక్కువైతే లోపలికి వెళ్లండి.",
  "q1":"బోర్డుపై: ప్రతిధ్వని {t} s తర్వాత తిరిగి వస్తుంది. ధ్వని వేగం {v} m/s. పరావర్తన తలం ఎంత దూరంలో ఉంది?",
  "s1b":"ధ్వని వెళ్లి తిరిగి వచ్చింది, కాబట్టి సగం చేయండి",
  "q1t":"బోర్డుపై: మెరుపు తర్వాత {t} s కి ఉరుము వినిపించింది. ధ్వని వేగం {v} m/s. పిడుగు ఎంత దూరంలో పడింది?",
  "q2":"ఒక విద్యార్థి ఎత్తైన గోడకు {d} m దూరంలో చప్పట్లు కొట్టి {t} s తర్వాత ప్రతిధ్వని వింటాడు. ధ్వని వేగం ఎంత?",
  "q3":"ఓడ సోనార్ స్పందన {t} s తర్వాత సముద్ర గర్భం నుంచి తిరిగి వస్తుంది. సముద్రపు నీటిలో ధ్వని వేగం 1500 m/s. సముద్రం లోతు ఎంత?",
  "s3a":"ప్రతిధ్వని: లోతు d = v × t ÷ 2",
  "q4":"మెరుపు తర్వాత {t} s కి ఉరుము వినిపించింది. ధ్వని వేగం 340 m/s అనుకుంటే పిడుగు ఎంత దూరంలో పడింది?",
  "und.t":"దూరం {d} m → t = {t} s","und.v":"దూరం {d} m → v = {v} m/s","und.water":"నీటిలో: v = 1500 m/s",
  "c.sonar":"సముద్ర గర్భం","c.bat":"కీటకం","c.flash":"మెరుపు!"
 },
 ta:{
  "sw.ex.valley":"நீங்கள் பள்ளத்தாக்கில் கத்தி, {t} s (விநாடி) கழித்து எதிரொலியை (பாறையில் பட்டுத் திரும்பும் ஒலி) கேட்கிறீர்கள்.","sw.ex.sonar":"ஒரு கப்பல் கடலடிக்கு ஓர் ஒலித் துடிப்பை அனுப்பி, {t} s (விநாடி) கழித்து எதிரொலி திரும்புவதைக் கேட்கிறது.","sw.ex.bat":"ஒரு வௌவால் ஒரு சொடுக்கொலியை அனுப்பி, {t} s (விநாடி) கழித்து ஒரு பூச்சியிலிருந்து எதிரொலியைக் கேட்கிறது: அதாவது விநாடியின் {ms} ஆயிரத்தில் ஒரு பங்குகள்.","sw.ex.thunder":"நீங்கள் மின்னல் ஒளியைப் பார்க்கிறீர்கள், பிறகு {t} s (விநாடி) கழித்து இடியைக் கேட்கிறீர்கள்.","sw.speed2":"ஒலி ஒரு நிலையான <b>வேகத்தில்</b> செல்கிறது, இங்கே {v} m/s (ஒவ்வொரு விநாடிக்கும் மீட்டர்). எனவே <b>தொலைவு = வேகம் × நேரம்</b>. எதிரொலி <b>போய்த் திரும்புகிறது</b>, எனவே பொருள் அந்தத் தொலைவில் பாதியில் உள்ளது.","sw.speed1":"ஒலி ஒரு நிலையான <b>வேகத்தில்</b> செல்கிறது, இங்கே {v} m/s (ஒவ்வொரு விநாடிக்கும் மீட்டர்). எனவே <b>தொலைவு = வேகம் × நேரம்</b>. ஒளி ஏறக்குறைய உடனே வந்துவிடுகிறது, எனவே ஒலியின் நேரம் மட்டுமே கணக்கில் வருகிறது.","sw.dist":"ஒலி சென்ற தொலைவு = {v} × {t} = <b>{s} m</b>.","sw.half.valley":"போய்த் திரும்புவதால் அதில் பாதி: {s} ÷ 2 = <b>{d} m</b>. எனவே பாறை {d} m தொலைவில் உள்ளது.","sw.half.sonar":"போய்த் திரும்புவதால் அதில் பாதி: {s} ÷ 2 = <b>{d} m</b>. எனவே இங்கே கடல் {d} m ஆழம்.","sw.half.bat":"போய்த் திரும்புவதால் அதில் பாதி: {s} ÷ 2 = <b>{d} m</b>. எனவே பூச்சி வௌவாலிலிருந்து {d} m தொலைவில் உள்ளது.","sw.thM":"எனவே மின்னல் <b>{d} m</b> தொலைவில் மட்டுமே தாக்கியது.","sw.thKm":"எனவே மின்னல் சுமார் <b>{km} km</b> தொலைவில் தாக்கியது (கிலோமீட்டர்: 1 km = 1,000 m).","sw.close":"இடைவெளி 30 விநாடிக்குக் குறைவு: புயல் அருகில் உள்ளது, எனவே வீட்டுக்குள் செல்லுங்கள்.","sw.far":"புயல்கள் வேகமாக நகரும்: இடைவெளி 30 விநாடிக்குக் கீழே வந்தால் வீட்டுக்குள் செல்லுங்கள்.","sw.cAir":"கவனம்: காற்றில் ஒலி உண்மையில் சுமார் {real} m/s வேகத்தில் செல்கிறது.","sw.cSea":"கவனம்: கடல் நீரில் ஒலி உண்மையில் சுமார் {real} m/s வேகத்தில் செல்கிறது.","sw.faster":"{v} m/s அதிக வேகம், {in} ஒலியைப் போல.","sw.slower":"{v} m/s குறைந்த வேகம், {in} ஒலியைப் போல.","sw.in.steel":"எஃகில்","sw.in.water":"நீரில்","sw.in.air":"காற்றில்","sw.in.gas":"மிகக் குளிர்ந்த அல்லது லேசான வாயுவில்","sw.try.valley":"முயன்று பாருங்கள்: நேர நகர்த்தியை இரட்டிப்பாக்கி, பாறையின் தொலைவு இரட்டிப்பாவதைப் பாருங்கள்.","sw.try.sonar":"முயன்று பாருங்கள்: நேர நகர்த்தியை இரட்டிப்பாக்கி, கடலடியின் தொலைவு இரட்டிப்பாவதைப் பாருங்கள்.","sw.try.bat":"முயன்று பாருங்கள்: நேர நகர்த்தியை இரட்டிப்பாக்கி, பூச்சியின் தொலைவு இரட்டிப்பாவதைப் பாருங்கள்.","sw.try.thunder":"முயன்று பாருங்கள்: நேர நகர்த்தியை இரட்டிப்பாக்கி, மின்னலின் தொலைவு இரட்டிப்பாவதைப் பாருங்கள்.",
  "name":"ஒலியின் வேகமும் எதிரொலியும்",
  "t5":"ஒலி அதிர்வுகளால் உண்டாகிறது, அதற்கு ஊடகம் (திண்மம், நீர்மம் அல்லது வாயு) தேவை. மணிச்சாடியில் ஒலிக்கும் மணி, காற்றை வெளியேற்றும்போது கேட்காமல் போகிறது; விண்வெளியில் வீரர்கள் வானொலி மூலம் பேசுகின்றனர். ஒளி வெற்றிடத்தைக் கடக்கும், ஒலி கடக்காது.","t6":"எதிர்முழக்கம்: பெரிய அரங்கில் ஒலி மீண்டும் மீண்டும் எதிரொலித்து நீண்ட நேரம் கேட்கிறது. திரைச்சீலைகள், கம்பளங்கள், மெத்தை இருக்கைகள், சுவர்ப் பலகைகள் அதை உறிஞ்சுகின்றன. சுவர் குறைந்தது சுமார் 17 m தொலைவில் இருந்தால்தான் தனி எதிரொலி கேட்கும் (ஒலி காதில் சுமார் 0.1 s நிற்கும்).",
  "fsub":"எதிரொலி சென்று திரும்புகிறது, எனவே பாதை 2d; இடி ஒரே திசையில் வருகிறது: d = v × t",
  "idea":"காற்றில் ஒலி ஒரு நிலையான வேகத்தில் (சுமார் 340 m/s) செல்கிறது. எதிரொலி அல்லது இடியின் நேரத்தை அளந்தால் தொலைவைக் கணக்கிடலாம்.",
  "p.v":"ஒலியின் வேகம் v","p.t":"நேரம் t",
  "ex.valley":"⛰️ பள்ளத்தாக்கில் எதிரொலி","ex.sonar":"🚢 கப்பலின் சோனார்","ex.bat":"🦇 பூச்சி பிடிக்கும் வௌவால்","ex.thunder":"⛈️ முதலில் மின்னல், பின் இடி",
  "v.v":"ஒலியின் வேகம்","v.t":"அளந்த நேரம்","v.s":"ஒலி சென்ற தொலைவு","v.d":"தொலைவு d","v.half":"ஒரு திசை நேரம்",
  "t1.echo":"{t} s இல் ஒலி v × t = {s} m செல்கிறது. அது சென்று திரும்புவது, எனவே தொலைவு அதில் பாதி: d = {d} m.",
  "t1.one":"மின்னல் ஒளி நம்மை உடனே அடைகிறது; இடிக்கு {t} s ஆகிறது. எனவே மின்னல் d = v × t = {d} m ({km} km) தொலைவில் உள்ளது.",
  "t2":"ஒலி செல்ல ஊடகம் தேவை: காற்றில் சுமார் 340 m/s, நீரில் 1500 m/s, எஃகில் 5000 m/s; வெற்றிடத்தில் ஒலி செல்லாது. பலகையில்: {v} m/s.",
  "t3.echo":"கேளுங்கள்: தனியான எதிரொலி கேட்க சுவரிலிருந்து குறைந்தது 17 m தொலைவில் ஏன் நிற்க வேண்டும்? (காதில் ஒலி சுமார் 0.1 s நிலைக்கும்: 340 × 0.1 ÷ 2 = 17 m.)",
  "t3.one":"கேளுங்கள்: இடி கேட்கும் முன்பே மின்னல் ஏன் தெரிகிறது? (ஒளி ஒலியைவிட ஏறக்குறைய பத்து லட்சம் மடங்கு வேகமானது.)",
  "t4.valley":"மலைகளும் பெரிய வெற்று அரங்குகளும் எதிரொலிக்கும். திரையரங்குகளில் மென்மையான திரைகளும் பலகைகளும் ஒலியை உறிஞ்சி, பேச்சு மங்காமல் காக்கின்றன.",
  "t4.sonar":"கப்பல்கள் கீழ்நோக்கிக் குறுகிய மீயொலித் துடிப்புகளை அனுப்பி, எதிரொலி நேரத்தை அளந்து கடல் தரையை வரைபடமாக்குகின்றன, மீன் கூட்டங்களைக் கண்டறிகின்றன. இங்கே கடலின் ஆழம் {d} m.",
  "t4.bat":"வௌவால்கள் மிக உயர்ந்த சுருதியில் சொடுக்கு ஒலிகளை அனுப்பி எதிரொலிகளைக் கேட்கின்றன. ஒரு வினாடியின் {ms} ஆயிரத்தில் ஒரு பங்கில் எதிரொலி வந்தால் பூச்சி {d} m தொலைவில் உள்ளது.",
  "t4.thunder":"மின்னலிலிருந்து இடி வரை வினாடிகளை எண்ணி 3 ஆல் வகுத்தால் தொலைவு km இல் கிடைக்கும் (இங்கே சுமார் {km} km). இடைவெளி 30 s க்குக் குறைவானால் கட்டடத்துக்குள் செல்லுங்கள்.",
  "q1":"பலகையில்: எதிரொலி {t} s இல் திரும்புகிறது. ஒலியின் வேகம் {v} m/s. எதிரொளிக்கும் பரப்பு எவ்வளவு தொலைவில் உள்ளது?",
  "s1b":"ஒலி சென்று திரும்பியது, எனவே பாதியாக்குக",
  "q1t":"பலகையில்: மின்னலுக்கு {t} s பின் இடி கேட்டது. ஒலியின் வேகம் {v} m/s. மின்னல் எவ்வளவு தொலைவில் இருந்தது?",
  "q2":"ஒரு மாணவர் உயரமான சுவருக்கு {d} m முன்னால் கைதட்டி {t} s பின் எதிரொலியைக் கேட்கிறார். ஒலியின் வேகம் என்ன?",
  "q3":"கப்பலின் சோனார் துடிப்பு {t} s இல் கடல் தரையிலிருந்து திரும்புகிறது. கடல்நீரில் ஒலியின் வேகம் 1500 m/s. கடலின் ஆழம் என்ன?",
  "s3a":"எதிரொலி: ஆழம் d = v × t ÷ 2",
  "q4":"மின்னலுக்கு {t} s பின் இடி கேட்கிறது. ஒலியின் வேகம் 340 m/s எனில், மின்னல் எவ்வளவு தொலைவில் இருந்தது?",
  "und.t":"தொலைவு {d} m → t = {t} s","und.v":"தொலைவு {d} m → v = {v} m/s","und.water":"நீரில்: v = 1500 m/s",
  "c.sonar":"கடல் தரை","c.bat":"பூச்சி","c.flash":"மின்னல்!"
 },
 kn:{
  "sw.ex.valley":"ನೀವು ಕಣಿವೆಯಲ್ಲಿ ಕೂಗಿ {t} s (ಸೆಕೆಂಡು) ನಂತರ ಪ್ರತಿಧ್ವನಿಯನ್ನು (ಬಂಡೆಗೆ ತಾಗಿ ಹಿಂದಿರುಗಿದ ಧ್ವನಿ) ಕೇಳುತ್ತೀರಿ.","sw.ex.sonar":"ಒಂದು ಹಡಗು ಸಮುದ್ರದ ತಳಕ್ಕೆ ಒಂದು ಧ್ವನಿ ಸ್ಪಂದವನ್ನು ಕಳುಹಿಸಿ {t} s (ಸೆಕೆಂಡು) ನಂತರ ಪ್ರತಿಧ್ವನಿ ಹಿಂದಿರುಗುವುದನ್ನು ಕೇಳುತ್ತದೆ.","sw.ex.bat":"ಒಂದು ಬಾವಲಿ ಒಂದು ಕ್ಲಿಕ್ ಶಬ್ದ ಕಳುಹಿಸಿ {t} s (ಸೆಕೆಂಡು) ನಂತರ ಒಂದು ಕೀಟದಿಂದ ಪ್ರತಿಧ್ವನಿ ಕೇಳುತ್ತದೆ: ಅಂದರೆ ಸೆಕೆಂಡಿನ {ms} ಸಾವಿರದ ಒಂದು ಭಾಗಗಳು.","sw.ex.thunder":"ನೀವು ಮಿಂಚಿನ ಹೊಳಪು ನೋಡುತ್ತೀರಿ, ನಂತರ {t} s (ಸೆಕೆಂಡು) ಆದ ಮೇಲೆ ಗುಡುಗು ಕೇಳುತ್ತೀರಿ.","sw.speed2":"ಧ್ವನಿ ಸ್ಥಿರ <b>ವೇಗದಲ್ಲಿ</b> ಚಲಿಸುತ್ತದೆ, ಇಲ್ಲಿ {v} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್). ಆದ್ದರಿಂದ <b>ದೂರ = ವೇಗ × ಸಮಯ</b>. ಪ್ರತಿಧ್ವನಿ <b>ಹೋಗಿ ಹಿಂದಿರುಗುತ್ತದೆ</b>, ಆದ್ದರಿಂದ ವಸ್ತು ಆ ದೂರದ ಅರ್ಧದಷ್ಟು ದೂರದಲ್ಲಿದೆ.","sw.speed1":"ಧ್ವನಿ ಸ್ಥಿರ <b>ವೇಗದಲ್ಲಿ</b> ಚಲಿಸುತ್ತದೆ, ಇಲ್ಲಿ {v} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್). ಆದ್ದರಿಂದ <b>ದೂರ = ವೇಗ × ಸಮಯ</b>. ಬೆಳಕು ಬಹುತೇಕ ತಕ್ಷಣ ತಲುಪುತ್ತದೆ, ಆದ್ದರಿಂದ ಧ್ವನಿಯ ಸಮಯ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.","sw.dist":"ಧ್ವನಿ ಕ್ರಮಿಸಿದ ದೂರ = {v} × {t} = <b>{s} m</b>.","sw.half.valley":"ಹೋಗಿ ಬರುವುದರಿಂದ ಅದರ ಅರ್ಧ: {s} ÷ 2 = <b>{d} m</b>. ಆದ್ದರಿಂದ ಬಂಡೆ {d} m ದೂರದಲ್ಲಿದೆ.","sw.half.sonar":"ಹೋಗಿ ಬರುವುದರಿಂದ ಅದರ ಅರ್ಧ: {s} ÷ 2 = <b>{d} m</b>. ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಸಮುದ್ರ {d} m ಆಳ.","sw.half.bat":"ಹೋಗಿ ಬರುವುದರಿಂದ ಅದರ ಅರ್ಧ: {s} ÷ 2 = <b>{d} m</b>. ಆದ್ದರಿಂದ ಕೀಟ ಬಾವಲಿಯಿಂದ {d} m ದೂರದಲ್ಲಿದೆ.","sw.thM":"ಆದ್ದರಿಂದ ಸಿಡಿಲು ಕೇವಲ <b>{d} m</b> ದೂರದಲ್ಲಿ ಬಡಿಯಿತು.","sw.thKm":"ಆದ್ದರಿಂದ ಸಿಡಿಲು ಸುಮಾರು <b>{km} km</b> ದೂರದಲ್ಲಿ ಬಡಿಯಿತು (ಕಿಲೋಮೀಟರ್: 1 km = 1,000 m).","sw.close":"ಅಂತರ 30 ಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆ: ಬಿರುಗಾಳಿ ಹತ್ತಿರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಮನೆಯೊಳಗೆ ಹೋಗಿ.","sw.far":"ಬಿರುಗಾಳಿಗಳು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ: ಅಂತರ 30 ಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆಯಾದರೆ ಮನೆಯೊಳಗೆ ಹೋಗಿ.","sw.cAir":"ಎಚ್ಚರಿಕೆ: ಗಾಳಿಯಲ್ಲಿ ಧ್ವನಿ ನಿಜವಾಗಿ ಸುಮಾರು {real} m/s ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತದೆ.","sw.cSea":"ಎಚ್ಚರಿಕೆ: ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ಧ್ವನಿ ನಿಜವಾಗಿ ಸುಮಾರು {real} m/s ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತದೆ.","sw.faster":"{v} m/s ಹೆಚ್ಚು ವೇಗ, {in} ಧ್ವನಿಯಂತೆ.","sw.slower":"{v} m/s ಕಡಿಮೆ ವೇಗ, {in} ಧ್ವನಿಯಂತೆ.","sw.in.steel":"ಉಕ್ಕಿನಲ್ಲಿ","sw.in.water":"ನೀರಿನಲ್ಲಿ","sw.in.air":"ಗಾಳಿಯಲ್ಲಿ","sw.in.gas":"ತುಂಬಾ ತಣ್ಣನೆಯ ಅಥವಾ ಹಗುರವಾದ ಅನಿಲದಲ್ಲಿ","sw.try.valley":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಬಂಡೆಯ ದೂರ ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.sonar":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಸಮುದ್ರ ತಳದ ದೂರ ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.bat":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಕೀಟದ ದೂರ ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.thunder":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಸಿಡಿಲಿನ ದೂರ ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಧ್ವನಿಯ ವೇಗ ಮತ್ತು ಪ್ರತಿಧ್ವನಿ",
  "t5":"ಶಬ್ದ ಕಂಪನಗಳಿಂದ ಉಂಟಾಗುತ್ತದೆ ಮತ್ತು ಅದಕ್ಕೆ ಮಾಧ್ಯಮ (ಘನ, ದ್ರವ ಅಥವಾ ಅನಿಲ) ಬೇಕು. ಗಾಜಿನ ಜಾಡಿಯಲ್ಲಿ ಬಾರಿಸುವ ಗಂಟೆ ಗಾಳಿಯನ್ನು ಹೊರತೆಗೆದಾಗ ಕೇಳಿಸದಾಗುತ್ತದೆ; ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ ಗಗನಯಾತ್ರಿಗಳು ರೇಡಿಯೊ ಮೂಲಕ ಮಾತನಾಡುತ್ತಾರೆ. ಬೆಳಕು ನಿರ್ವಾತವನ್ನು ದಾಟಬಲ್ಲದು, ಶಬ್ದ ದಾಟಲಾರದು.","t6":"ಅನುರಣನ: ದೊಡ್ಡ ಸಭಾಂಗಣದಲ್ಲಿ ಶಬ್ದ ಮತ್ತೆ ಮತ್ತೆ ಪ್ರತಿಫಲಿಸಿ ಬಹಳ ಹೊತ್ತು ಕೇಳುತ್ತದೆ. ಪರದೆಗಳು, ಜಮಖಾನೆಗಳು, ಮೆತ್ತನೆಯ ಆಸನಗಳು ಮತ್ತು ಗೋಡೆ ಹಲಗೆಗಳು ಅದನ್ನು ಹೀರುತ್ತವೆ. ಗೋಡೆ ಕನಿಷ್ಠ ಸುಮಾರು 17 m ದೂರದಲ್ಲಿದ್ದರೆ ಮಾತ್ರ ಪ್ರತ್ಯೇಕ ಪ್ರತಿಧ್ವನಿ ಕೇಳುತ್ತದೆ (ಶಬ್ದ ಕಿವಿಯಲ್ಲಿ ಸುಮಾರು 0.1 s ಉಳಿಯುತ್ತದೆ).",
  "fsub":"ಪ್ರತಿಧ್ವನಿ ಹೋಗಿ ಹಿಂದಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ದಾರಿ 2d; ಗುಡುಗು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಬರುತ್ತದೆ: d = v × t",
  "idea":"ಗಾಳಿಯಲ್ಲಿ ಧ್ವನಿ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ (ಸುಮಾರು 340 m/s) ಚಲಿಸುತ್ತದೆ. ಪ್ರತಿಧ್ವನಿ ಅಥವಾ ಗುಡುಗಿನ ಸಮಯ ಅಳೆದರೆ ದೂರ ಲೆಕ್ಕ ಹಾಕಬಹುದು.",
  "p.v":"ಧ್ವನಿಯ ವೇಗ v","p.t":"ಸಮಯ t",
  "ex.valley":"⛰️ ಕಣಿವೆಯಲ್ಲಿ ಪ್ರತಿಧ್ವನಿ","ex.sonar":"🚢 ಹಡಗಿನ ಸೋನಾರ್","ex.bat":"🦇 ಕೀಟ ಹಿಡಿಯುವ ಬಾವಲಿ","ex.thunder":"⛈️ ಮೊದಲು ಮಿಂಚು, ನಂತರ ಗುಡುಗು",
  "v.v":"ಧ್ವನಿಯ ವೇಗ","v.t":"ಅಳೆದ ಸಮಯ","v.s":"ಧ್ವನಿ ಕ್ರಮಿಸಿದ ದೂರ","v.d":"ದೂರ d","v.half":"ಒಂದು ದಿಕ್ಕಿನ ಸಮಯ",
  "t1.echo":"{t} s ನಲ್ಲಿ ಧ್ವನಿ v × t = {s} m ಕ್ರಮಿಸುತ್ತದೆ. ಅದು ಹೋಗಿ ಬರುವುದು, ಆದ್ದರಿಂದ ದೂರ ಅದರ ಅರ್ಧ: d = {d} m.",
  "t1.one":"ಮಿಂಚಿನ ಬೆಳಕು ತಕ್ಷಣ ತಲುಪುತ್ತದೆ; ಗುಡುಗಿಗೆ {t} s ಬೇಕು. ಆದ್ದರಿಂದ ಸಿಡಿಲು d = v × t = {d} m ({km} km) ದೂರದಲ್ಲಿದೆ.",
  "t2":"ಧ್ವನಿ ಚಲಿಸಲು ಮಾಧ್ಯಮ ಬೇಕು: ಗಾಳಿಯಲ್ಲಿ ಸುಮಾರು 340 m/s, ನೀರಿನಲ್ಲಿ 1500 m/s, ಉಕ್ಕಿನಲ್ಲಿ 5000 m/s; ನಿರ್ವಾತದಲ್ಲಿ ಧ್ವನಿ ಚಲಿಸದು. ಫಲಕದಲ್ಲಿ: {v} m/s.",
  "t3.echo":"ಕೇಳಿ: ಬೇರೆಯಾದ ಪ್ರತಿಧ್ವನಿ ಕೇಳಲು ಗೋಡೆಯಿಂದ ಕನಿಷ್ಠ 17 m ದೂರ ಏಕೆ ನಿಲ್ಲಬೇಕು? (ಕಿವಿಯಲ್ಲಿ ಧ್ವನಿ ಸುಮಾರು 0.1 s ಉಳಿಯುತ್ತದೆ: 340 × 0.1 ÷ 2 = 17 m.)",
  "t3.one":"ಕೇಳಿ: ಗುಡುಗು ಕೇಳುವ ಮೊದಲೇ ಮಿಂಚು ಏಕೆ ಕಾಣುತ್ತದೆ? (ಬೆಳಕು ಧ್ವನಿಗಿಂತ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ಪಟ್ಟು ವೇಗ.)",
  "t4.valley":"ಬೆಟ್ಟಗಳು ಮತ್ತು ದೊಡ್ಡ ಖಾಲಿ ಸಭಾಂಗಣಗಳು ಪ್ರತಿಧ್ವನಿಸುತ್ತವೆ. ಚಿತ್ರಮಂದಿರಗಳಲ್ಲಿ ಮೃದು ಪರದೆಗಳು, ಫಲಕಗಳು ಧ್ವನಿಯನ್ನು ಹೀರಿ ಮಾತು ಅಸ್ಪಷ್ಟವಾಗದಂತೆ ಮಾಡುತ್ತವೆ.",
  "t4.sonar":"ಹಡಗುಗಳು ಕೆಳಕ್ಕೆ ಚಿಕ್ಕ ಶ್ರವಣಾತೀತ ಸ್ಪಂದನಗಳನ್ನು ಕಳುಹಿಸಿ, ಪ್ರತಿಧ್ವನಿಯ ಸಮಯ ಅಳೆದು ಸಮುದ್ರ ತಳದ ನಕ್ಷೆ ಮಾಡುತ್ತವೆ, ಮೀನಿನ ಗುಂಪುಗಳನ್ನು ಹುಡುಕುತ್ತವೆ. ಇಲ್ಲಿ ಸಮುದ್ರದ ಆಳ {d} m.",
  "t4.bat":"ಬಾವಲಿಗಳು ಬಹಳ ಎತ್ತರದ ಸ್ಥಾಯಿಯ ಕ್ಲಿಕ್ ಧ್ವನಿ ಕಳುಹಿಸಿ ಪ್ರತಿಧ್ವನಿ ಕೇಳುತ್ತವೆ. ಸೆಕೆಂಡಿನ {ms} ಸಾವಿರದ ಒಂದು ಭಾಗದಲ್ಲಿ ಪ್ರತಿಧ್ವನಿ ಬಂದರೆ ಕೀಟ {d} m ದೂರದಲ್ಲಿದೆ.",
  "t4.thunder":"ಮಿಂಚಿನಿಂದ ಗುಡುಗಿನವರೆಗೆ ಸೆಕೆಂಡುಗಳನ್ನು ಎಣಿಸಿ 3 ರಿಂದ ಭಾಗಿಸಿದರೆ ದೂರ km ನಲ್ಲಿ ಸಿಗುತ್ತದೆ (ಇಲ್ಲಿ ಸುಮಾರು {km} km). ಅಂತರ 30 s ಗಿಂತ ಕಡಿಮೆಯಾದರೆ ಒಳಗೆ ಹೋಗಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿಧ್ವನಿ {t} s ನಂತರ ಹಿಂದಿರುಗುತ್ತದೆ. ಧ್ವನಿಯ ವೇಗ {v} m/s. ಪ್ರತಿಫಲಿಸುವ ಮೇಲ್ಮೈ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ?",
  "s1b":"ಧ್ವನಿ ಹೋಗಿ ಬಂದಿತು, ಆದ್ದರಿಂದ ಅರ್ಧ ಮಾಡಿ",
  "q1t":"ಫಲಕದಲ್ಲಿ: ಮಿಂಚಿನ {t} s ನಂತರ ಗುಡುಗು ಕೇಳಿಸಿತು. ಧ್ವನಿಯ ವೇಗ {v} m/s. ಸಿಡಿಲು ಎಷ್ಟು ದೂರದಲ್ಲಿತ್ತು?",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಎತ್ತರದ ಗೋಡೆಯಿಂದ {d} m ದೂರದಲ್ಲಿ ಚಪ್ಪಾಳೆ ತಟ್ಟಿ {t} s ನಂತರ ಪ್ರತಿಧ್ವನಿ ಕೇಳುತ್ತಾನೆ. ಧ್ವನಿಯ ವೇಗ ಎಷ್ಟು?",
  "q3":"ಹಡಗಿನ ಸೋನಾರ್ ಸ್ಪಂದನ {t} s ನಂತರ ಸಮುದ್ರ ತಳದಿಂದ ಹಿಂದಿರುಗುತ್ತದೆ. ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ಧ್ವನಿಯ ವೇಗ 1500 m/s. ಸಮುದ್ರದ ಆಳ ಎಷ್ಟು?",
  "s3a":"ಪ್ರತಿಧ್ವನಿ: ಆಳ d = v × t ÷ 2",
  "q4":"ಮಿಂಚಿನ {t} s ನಂತರ ಗುಡುಗು ಕೇಳಿಸುತ್ತದೆ. ಧ್ವನಿಯ ವೇಗ 340 m/s ಎಂದು ತೆಗೆದುಕೊಂಡರೆ ಸಿಡಿಲು ಎಷ್ಟು ದೂರದಲ್ಲಿತ್ತು?",
  "und.t":"ದೂರ {d} m → t = {t} s","und.v":"ದೂರ {d} m → v = {v} m/s","und.water":"ನೀರಿನಲ್ಲಿ: v = 1500 m/s",
  "c.sonar":"ಸಮುದ್ರ ತಳ","c.bat":"ಕೀಟ","c.flash":"ಮಿಂಚು!"
 }
},
kw:{
  en:{law:["speed of sound","echo","sonar","thunder","sound travels","sound pulse"],
    ex:{valley:["valley","cliff","mountain","clap","shout"],sonar:["sonar","sea bed","seabed","ocean floor","depth of the sea"],bat:[" bat "," bats "," bat,","echolocat","insect","moth"],thunder:["thunder","lightning","storm"]},
    param:{v:["speed"],t:["time"]},sb:["echo","sonar","thunder","speed of sound","echolocat"],water:["sea water","under water","underwater"]},
  es:{law:["velocidad del sonido"," eco ","eco,","sonar","trueno"],
    ex:{valley:["valle","acantilado","montaña","aplaud","grito"],sonar:["sonar","fondo del mar","fondo marino","barco"],bat:["murciélago","insecto","polilla","ecolocaliza"],thunder:["trueno","relámpago","tormenta"]},
    param:{v:["velocidad"],t:["tiempo"]},sb:[" eco ","eco,","trueno","sonar","murciélago","velocidad del sonido"],water:["agua de mar","bajo el agua"]},
  hi:{law:["ध्वनि की चाल","ध्वनि का वेग","प्रतिध्वनि","गूँज","गूंज","सोनार"],
    ex:{valley:["घाटी","पहाड़","चट्टान","ताली"],sonar:["सोनार","जहाज़","जहाज","समुद्र तल","समुद्र की गहराई"],bat:["चमगादड़","कीड़","कीट"],thunder:["गरज","गड़गड़ाहट","बिजली चमक","तूफ़ान","तूफान"]},
    param:{v:["चाल","वेग"],t:["समय"]},sb:["प्रतिध्वनि","गूँज","गूंज","सोनार","गरज","ध्वनि की चाल","चमगादड़"],water:["पानी के नीचे","समुद्री पानी"]},
  te:{law:["ధ్వని వేగం","ప్రతిధ్వని","సోనార్"],
    ex:{valley:["లోయ","కొండ","చప్పట్లు"],sonar:["సోనార్","ఓడ","సముద్ర గర్భ","సముద్రపు లోతు"],bat:["గబ్బిల","కీటక","పురుగు"],thunder:["ఉరుము","మెరుపు","పిడుగు"]},
    param:{v:["వేగం"],t:["కాలం","సమయం"]},sb:["ప్రతిధ్వని","సోనార్","ఉరుము","ధ్వని వేగ","గబ్బిల"],water:["నీటి అడుగున","సముద్రపు నీటి"]},
  ta:{law:["ஒலியின் வேகம்","எதிரொலி","சோனார்"],
    ex:{valley:["பள்ளத்தாக்கு","மலை","கைதட்ட"],sonar:["சோனார்","கப்பல்","கடல் தரை","கடலின் ஆழம்"],bat:["வௌவால்","பூச்சி"],thunder:["இடி","மின்னல்"]},
    param:{v:["வேகம்"],t:["நேரம்"]},sb:["எதிரொலி","சோனார்","இடி","ஒலியின் வேக","வௌவால்"],water:["நீருக்கடியில்","கடல்நீர்"]},
  kn:{law:["ಧ್ವನಿಯ ವೇಗ","ಪ್ರತಿಧ್ವನಿ","ಸೋನಾರ್"],
    ex:{valley:["ಕಣಿವೆ","ಬೆಟ್ಟ","ಚಪ್ಪಾಳೆ"],sonar:["ಸೋನಾರ್","ಹಡಗು","ಸಮುದ್ರ ತಳ","ಸಮುದ್ರದ ಆಳ"],bat:["ಬಾವಲಿ","ಕೀಟ"],thunder:["ಗುಡುಗು","ಮಿಂಚು","ಸಿಡಿಲು"]},
    param:{v:["ವೇಗ"],t:["ಸಮಯ","ಕಾಲ"]},sb:["ಪ್ರತಿಧ್ವನಿ","ಸೋನಾರ್","ಗುಡುಗು","ಧ್ವನಿಯ ವೇಗ","ಬಾವಲಿ"],water:["ನೀರಿನ ಅಡಿಯಲ್ಲಿ","ಸಮುದ್ರದ ನೀರ"]}
}
});
})(window.TB);
