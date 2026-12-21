// Light: Rays, Shadows, Pinhole Camera and Plane Mirrors — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after editing.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='lightrays', tx=TB.tr(ID);
const MAT=['🪟','🧻','🪵'], PASS={'🪟':90,'🧻':40,'🪵':0}, MK={'🪟':'tr','🧻':'tl','🪵':'op'};   // clear glass, butter paper / frosted glass, wood
const S=200, BOX=20;   // screen distance from the torch (cm); length of the pinhole box (cm)
const ease=u=>u*u*(3-2*u);
TB.topic({
id:ID, subj:'phy', ord:9.8, short:"∠i = ∠r",
hint:[],
route:[{kw:'lrb', s:12}],   // shadow, pinhole, plane-mirror and transparency words beat lenses, Snell and the shadow-height maths topic
formula:'∠i = ∠r',
params:{ d:{l:'p.d',u:'cm',min:5,max:190,step:1}, h:{l:'p.h',u:'cm',min:1,max:100,step:1}, i:{l:'p.i',u:'°',min:0,max:80,step:1,kind:'angle'}, mat:{l:'p.mat',choice:MAT} },
examples:[
  {id:'shadow',set:{d:50,h:20,i:30,mat:'🪵'}},
  {id:'pinhole',set:{d:100,h:60,i:30,mat:'🪵'}},
  {id:'mirror',set:{d:40,h:30,i:35,mat:'🪟'}},
  {id:'periscope',set:{d:60,h:20,i:45,mat:'🪟'}},
  {id:'window',set:{d:50,h:20,i:20,mat:'🧻'}}
],
calc(p){ const d=clamp(+p.d||5,5,190), h=+p.h||1, i=clamp(+p.i||0,0,80);
  return {d,h,i,r:i,sh:h*S/d,img:h*BOX/d,pass:PASS[p.mat]!=null?PASS[p.mat]:90,k:MK[p.mat]||'tr'}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='shadow') return [[tx('v.d'),fmt(r.d)+' cm'],[tx('v.h'),fmt(r.h)+' cm'],[tx('v.S'),S+' cm'],[tx('v.sh'),fmt(r.sh)+' cm']];
  if(id==='pinhole') return [[tx('v.dp'),fmt(r.d)+' cm'],[tx('v.h'),fmt(r.h)+' cm'],[tx('v.box'),BOX+' cm'],[tx('v.img'),fmt(r.img,2)+' cm · '+tx('w.inv')]];
  if(id==='mirror') return [[tx('v.i'),fmt(r.i)+'°'],[tx('v.r'),fmt(r.r)+'°'],[tx('v.dm'),fmt(r.d)+' cm'],[tx('v.im'),fmt(r.d)+' cm '+tx('w.behind')]];
  if(id==='periscope') return [[tx('v.tube'),fmt(r.d)+' cm'],[tx('v.i'),'45°'],[tx('v.r'),'45°'],[tx('v.turn'),'90° + 90°']];
  return [[tx('v.mat'),tx('m.'+r.k)],[tx('v.pass'),fmt(r.pass)+' %'],[tx('v.see'),tx('see.'+r.k)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=fmt(r.d), h=fmt(r.h), out=[], Sw=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={d,h,S,B:BOX,ratio:fmt(S/r.d),sh:fmt(r.sh),img:fmt(r.img,2),i:fmt(r.i),r:fmt(r.r),pass:fmt(r.pass),m:tx('m.'+r.k)};
  if(ex.id==='shadow'){
    out.push(Sw('sh1',v)); out.push(Sw('sh2')); out.push(Sw('sh3',v));
    out.push(Sw(r.d<S/2?'shNear':'shFar'));
    out.push(Sw('shTry')); }
  else if(ex.id==='pinhole'){
    out.push(Sw('ph1',v)); out.push(Sw('ph2')); out.push(Sw('ph3',v)); out.push(Sw('phTry')); }
  else if(ex.id==='mirror'){
    out.push(Sw('mi1',v)); out.push(Sw('mi2'));
    out.push(Sw(r.i<1?'mi3s':'mi3',v));
    out.push(Sw('mi4',v)); out.push(Sw('miTry')); }
  else if(ex.id==='periscope'){
    out.push(Sw('pe1',v)); out.push(Sw('pe2')); out.push(Sw('pe3',v)); out.push(Sw('peTry')); }
  else {
    out.push(Sw('wi1',v)); out.push(Sw('wi2'));
    out.push(Sw(r.k==='op'?'wiOp':r.k==='tl'?'wiTl':'wiTr',v));
    out.push(Sw('wiTry')); }
  return out; },
talk(p,r,ex){ const o={d:fmt(r.d),h:fmt(r.h),sh:fmt(r.sh),img:fmt(r.img,2),i:fmt(r.i),S:S,B:BOX,pass:fmt(r.pass),m:tx('m.'+r.k)};
  if(ex.id==='shadow') return [tx('s1',o),tx('s2'),tx('s3'),tx('s4')];
  if(ex.id==='pinhole') return [tx('p1',o),tx('p2'),tx('s2'),tx('p4')];
  if(ex.id==='mirror') return [tx('m1',o),tx('m2',o),tx('m3'),tx('m4')];
  if(ex.id==='periscope') return [tx('e1',o),tx('e2'),tx('m3'),tx('e4')];
  return [tx('w1.'+r.k,o),tx('w2'),tx('w3'),tx('w4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, u=done?1:ease(clamp((t%6)/2.5,0,1)), ink=THEME.ink, beam='rgba(255,235,59,0.9)';
  sky(c,W,H);
  const ray=(pts,f)=>{ let tot=0; const L=[]; for(let k=1;k<pts.length;k++){ const l=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); L.push(l); tot+=l; }
    let left=tot*f; c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); for(let k=1;k<pts.length&&left>0;k++){ const q=Math.min(1,left/L[k-1]); c.lineTo(pts[k-1][0]+(pts[k][0]-pts[k-1][0])*q,pts[k-1][1]+(pts[k][1]-pts[k-1][1])*q); left-=L[k-1]; } c.stroke(); };
  const torch=(x,y)=>{ c.fillStyle='#455a64'; rr(c,x-60,y-14,60,28,6); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.moveTo(x,y-16); c.lineTo(x+12,y-22); c.lineTo(x+12,y+22); c.lineTo(x,y+16); c.closePath(); c.fill(); };
  if(id==='shadow'){   // a point-like torch, an object at d, a screen at 200 cm: shadow = h × 200 ÷ d
    const X0=80, sc=700/S, xo=X0+r.d*sc, xs=X0+S*sc, Y=300, ho=clamp(r.h*sc*0.9,6,200), hs=Math.min(r.sh*sc*0.9,260);
    torch(X0,Y); c.fillStyle='#eceff1'; c.fillRect(xs,40,16,460);
    c.fillStyle='rgba(255,245,157,0.18)'; c.beginPath(); c.moveTo(X0+12,Y); c.lineTo(xs,40); c.lineTo(xs,500); c.closePath(); c.fill();
    c.fillStyle='rgba(20,20,30,0.85)'; c.fillRect(xs,Y-hs*u,16,hs*u);
    c.strokeStyle=beam; c.lineWidth=2; ray([[X0+12,Y],[xo,Y-ho],[xs,Y-hs]],u); ray([[X0+12,Y],[xo,Y],[xs,Y]],u);
    c.fillStyle='#8d6e63'; c.fillRect(xo-6,Y-ho,12,ho); c.save(); c.font='26px '+CF; c.textAlign='center'; c.fillText('🐰',xo,Y-ho-6); c.restore();
    label(c,'h = '+fmt(r.h)+' cm',xo,Y+30,THEME.good,13); label(c,tx('c.shadow')+' '+fmt(r.sh)+' cm',xs-20,Y-Math.min(hs,240)-20,THEME.force,14);
    label(c,'d = '+fmt(r.d)+' cm',(X0+xo)/2,Y+70,ink,13);
    readout(c,[tx('c.sh')+' = h × '+S+' ÷ d','= '+fmt(r.h)+' × '+S+' ÷ '+fmt(r.d)+' = '+fmt(r.sh)+' cm'],14,12);
  } else if(id==='pinhole'){   // object, pinhole, screen: the image is upside down and smaller
    const k=620/(r.d+BOX), xob=90, xh=xob+r.d*k, xs=xh+BOX*k, Y=300, ho=clamp(r.h*k,20,180), him=ho*BOX/r.d;
    c.fillStyle='#5d4037'; c.fillRect(xh-8,120,16,360); c.fillStyle=THEME.sky; c.fillRect(xh-8,Y-3,16,6);
    c.fillStyle='rgba(236,239,241,0.9)'; c.fillRect(xs,120,10,360); c.strokeStyle='#5d4037'; c.lineWidth=3; c.strokeRect(xh,120,xs-xh+10,360);
    c.fillStyle='#2e7d32'; c.beginPath(); c.arc(xob,Y-ho*0.75,ho*0.3,0,7); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(xob-5,Y-ho*0.5,10,ho*0.5);
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(xob,Y-ho,8,0,7); c.fill();
    c.strokeStyle=beam; c.lineWidth=2; ray([[xob,Y-ho],[xh,Y],[xs,Y+him]],u); ray([[xob,Y],[xh,Y],[xs,Y]],u);
    c.globalAlpha=u; c.fillStyle='rgba(46,125,50,0.8)'; c.beginPath(); c.arc(xs-6,Y+him*0.75,him*0.3+1,0,7); c.fill(); c.fillStyle='rgba(109,76,65,0.8)'; c.fillRect(xs-9,Y,6,him*0.5); c.fillStyle='#fdd835'; c.beginPath(); c.arc(xs-6,Y+him,4,0,7); c.fill(); c.globalAlpha=1;
    label(c,tx('c.hole'),xh,100,ink,13); label(c,tx('c.inv'),xs+10,Y+Math.max(him,30)+30,THEME.force,13); label(c,'d = '+fmt(r.d)+' cm',(xob+xh)/2,Y+60,ink,13);
    readout(c,[tx('c.img')+' = h × '+BOX+' ÷ d','= '+fmt(r.h)+' × '+BOX+' ÷ '+fmt(r.d)+' = '+fmt(r.img,2)+' cm'],14,12);
  } else if(id==='mirror'){   // plane mirror: angle of incidence = angle of reflection; image as far behind as the object is in front
    const mx=560, my=300, a=r.i*RAD, L=230;
    c.fillStyle='#b3e5fc'; c.fillRect(mx-3,60,8,420); c.strokeStyle='#607d8b'; c.lineWidth=1.5; for(let y=60;y<480;y+=16){ c.beginPath(); c.moveTo(mx+5,y); c.lineTo(mx+15,y-10); c.stroke(); }
    c.strokeStyle=THEME.muted; c.setLineDash([6,6]); c.lineWidth=1.5; c.beginPath(); c.moveTo(mx-260,my); c.lineTo(mx,my); c.stroke(); c.setLineDash([]); label(c,tx('c.normal'),mx-300,my,THEME.muted,12);
    const P=[mx-L*Math.cos(a),my-L*Math.sin(a)], Q=[mx-L*Math.cos(a),my+L*Math.sin(a)];
    c.strokeStyle=beam; c.lineWidth=3; ray([P,[mx,my],Q],u); arrow(c,P[0]+(mx-P[0])*0.45,P[1]+(my-P[1])*0.45,P[0]+(mx-P[0])*0.55,P[1]+(my-P[1])*0.55,THEME.gold,null,3);
    if(u>0.5) arrow(c,mx+(Q[0]-mx)*0.45,my+(Q[1]-my)*0.45,mx+(Q[0]-mx)*0.55,my+(Q[1]-my)*0.55,THEME.gold,null,3);
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.arc(mx,my,60,Math.PI,Math.PI+a); c.stroke(); c.strokeStyle=THEME.vel; c.beginPath(); c.arc(mx,my,75,Math.PI-a,Math.PI); c.stroke();
    label(c,'∠i = '+fmt(r.i)+'°',mx-100,my-40,THEME.force,14); label(c,'∠r = '+fmt(r.r)+'°',mx-110,my+44,THEME.vel,14);
    const dpx=clamp(r.d*1.6,30,170); c.save(); c.font='800 46px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.good; c.fillText('R',mx-dpx,110); c.translate(mx+dpx,110); c.scale(-1,1); c.globalAlpha=0.55; c.fillText('R',0,0); c.restore();
    label(c,fmt(r.d)+' cm',mx-dpx/2,160,ink,12); label(c,fmt(r.d)+' cm',mx+dpx/2,160,ink,12); label(c,tx('c.lat'),mx+150,200,THEME.gold,13);
    readout(c,['∠i = ∠r = '+fmt(r.i)+'°',tx('c.imgd')+' = '+fmt(r.d)+' cm'],14,12);
  } else if(id==='periscope'){   // two mirrors at 45°: light turns down 90°, then 90° again
    const x=420, top=90, bot=top+clamp(r.d*3,90,380); c.fillStyle='#78909c'; c.fillRect(x-30,top-30,60,bot-top+60); c.fillRect(x-30,top-30,-150,60); c.fillRect(x+30,bot-30,150,60);
    c.strokeStyle='#e1f5fe'; c.lineWidth=7; c.beginPath(); c.moveTo(x-28,top-28); c.lineTo(x+28,top+28); c.moveTo(x-28,bot-28); c.lineTo(x+28,bot+28); c.stroke();
    c.strokeStyle=beam; c.lineWidth=3; ray([[x-260,top],[x,top],[x,bot],[x+260,bot]],u);
    c.save(); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🚢',x-310,top); c.fillText('👁️',x+290,bot); c.restore();
    c.fillStyle='rgba(30,136,229,0.35)'; c.fillRect(0,top+60,x-40,30); label(c,tx('c.wall'),180,top+75,ink,12);
    label(c,'45°',x+60,top,THEME.gold,13); label(c,'45°',x-60,bot,THEME.gold,13); label(c,fmt(r.d)+' cm',x+80,(top+bot)/2,ink,13);
    readout(c,['∠i = ∠r = 45°','90° + 90°'],14,12);
  } else {   // transparent, translucent, opaque: how much light gets through
    const x=470, Y=270, pass=r.pass/100; torch(140,Y);
    c.fillStyle='rgba(255,245,157,0.25)'; c.beginPath(); c.moveTo(152,Y); c.lineTo(x,Y-120); c.lineTo(x,Y+120); c.closePath(); c.fill();
    if(r.k==='tr'){ c.fillStyle='rgba(179,229,252,0.35)'; } else if(r.k==='tl'){ c.fillStyle='rgba(236,239,241,0.75)'; } else c.fillStyle='#8d6e63';
    c.fillRect(x,Y-150,26,300); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.strokeRect(x,Y-150,26,300);
    if(pass>0){ c.fillStyle='rgba(255,245,157,'+(0.35*pass*u)+')'; c.beginPath(); c.moveTo(x+26,Y-120); c.lineTo(820,Y-200); c.lineTo(820,Y+200); c.lineTo(x+26,Y+120); c.closePath(); c.fill();
      c.globalAlpha=r.k==='tr'?u:0.35*u; c.save(); c.font='60px '+CF; c.textAlign='center'; c.textBaseline='middle'; if(r.k==='tl') c.filter='blur(4px)'; c.fillText('🌳',740,Y); c.restore(); c.globalAlpha=1; }
    else { c.fillStyle='rgba(10,10,20,0.6)'; c.fillRect(x+26,Y-150,360,300); }
    label(c,tx('m.'+r.k),x+13,Y-180,THEME.gold,15); label(c,fmt(r.pass*u)+' % '+tx('c.thru'),x+150,Y+180,THEME.vel,14);
    label(c,tx('c.lum'),140,Y+60,THEME.gold,12); label(c,tx('c.nonlum'),740,Y+70,THEME.muted,12);
    readout(c,[tx('m.'+r.k)+': '+fmt(r.pass)+' %'],14,12);
  }
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='shadow') cur={from:true,q:tx('q1s',{h:fmt(r.h),d:fmt(r.d),S}),steps:[tx('c.sh')+' = h × '+S+' ÷ d',`${fmt(r.h)} × ${S} ÷ ${fmt(r.d)} = ${fmt(r.sh)} cm`],ans:fmt(r.sh)+' cm'};
  else if(id==='pinhole') cur={from:true,q:tx('q1p',{h:fmt(r.h),d:fmt(r.d),B:BOX}),steps:[tx('c.img')+' = h × '+BOX+' ÷ d',`${fmt(r.h)} × ${BOX} ÷ ${fmt(r.d)} = ${fmt(r.img,2)} cm`],ans:fmt(r.img,2)+' cm, '+tx('w.inv')};
  else if(id==='mirror') cur={from:true,q:tx('q1m',{i:fmt(r.i),d:fmt(r.d)}),steps:['∠r = ∠i = '+fmt(r.i)+'°',tx('s1m',{d:fmt(r.d)})],ans:'∠r = '+fmt(r.r)+'° · '+fmt(r.d)+' cm '+tx('w.behind')};
  else if(id==='periscope') cur={from:true,q:tx('q1e',{d:fmt(r.d)}),steps:['∠i = 45° → ∠r = 45°','45° + 45° = 90°'],ans:tx('a1e',{d:fmt(r.d)})};
  else cur={from:true,q:tx('q1w',{m:tx('m.'+r.k),pass:fmt(r.pass)}),steps:[tx('s1w'),tx('see.'+r.k)],ans:tx('m.'+r.k)};
  const a2=pick([20,30,40,55,70]);
  const q2={q:tx('q2',{a:a2}),steps:[tx('s2a'),`∠i = 90° − ${a2}° = ${90-a2}°`],ans:'∠r = '+(90-a2)+'°'};
  const h3=pick([3,4,6]), D3=pick([10,20,30]), L3=pick([10,20]);
  const q3={q:tx('q3',{h:h3,D:D3,L:L3}),steps:[tx('c.img')+' = h × L ÷ D',`${h3} × ${L3} ÷ ${D3} m`],ans:fmt(h3*L3/D3*100,1)+' cm, '+tx('w.inv')};
  const k4=pick(['sun','moon','candle','mirror','bulb','book','firefly','table']), lum=['sun','candle','bulb','firefly'].includes(k4);
  const q4={q:tx('q4',{x:tx('o.'+k4)}),steps:[tx('s4a'),tx(lum?'s4l':'s4n')],ans:tx(lum?'w.lum':'w.nonlum')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const ls=nums.filter(n=>n.kind==='length'), as=x.byKind('angle'), id=x.ex&&x.ex.id;
  if(as[0]) setP('i',as[0].v);
  const cm=ls.map(n=>n.v*n.f*100);
  if(cm.length>=2){ setP('h',cm[0]); setP('d',cm[1]); } else if(cm.length===1) setP(id==='mirror'||id==='periscope'?'d':'h',cm[0]);
  const K=x.KW||{}; if(x.has(q,K.mtl||[])) setP('mat','🧻',tx('m.tl')); else if(x.has(q,K.mop||[])) setP('mat','🪵',tx('m.op')); else if(x.has(q,K.mtr||[])) setP('mat','🪟',tx('m.tr'));
},
tests:[
  ["en","shadow puppet: a 20 cm toy 50 cm from a torch, screen 200 cm away","shadow",{"h":20,"d":50}],
  ["en","pinhole camera: a 60 cm plant 100 cm away gives an upside down image","pinhole",{"h":60,"d":100}],
  ["en","plane mirror: a ray hits at 35° angle of incidence, laws of reflection","mirror",{"i":35}],
  ["en","periscope with two mirrors at 45°, tube 60 cm long","periscope",{"d":60}],
  ["en","transparent, translucent or opaque? light through butter paper","window",{"mat":"🧻"}],
  ["es","cámara oscura estenopeica: una planta de 60 cm a 100 cm da una imagen invertida","pinhole",{"h":60,"d":100}],
  ["es","espejo plano: un rayo incide a 35°, leyes de la reflexión","mirror",{"i":35}],
  ["hi","पिनहोल कैमरा: 100 cm दूर 60 cm पौधे का उल्टा प्रतिबिंब","pinhole",{"h":60,"d":100}],
  ["hi","समतल दर्पण: किरण 35° आपतन कोण पर, परावर्तन के नियम","mirror",{"i":35}],
  ["te","సూచి రంధ్ర కెమెరా: 100 cm దూరంలో 60 cm మొక్క తలకిందుల ప్రతిబింబం","pinhole",{"h":60,"d":100}],
  ["te","చెక్క అపారదర్శకమా? దాని గుండా కాంతి వెళ్తుందా","window",{"mat":"🪵"}],
  ["ta","சமதள ஆடி: கதிர் 35° படுகோணத்தில், எதிரொளிப்பு விதிகள்","mirror",{"i":35}],
  ["ta","நிழல் பொம்மை: 20 cm பொம்மை டார்ச்சிலிருந்து 50 cm, நிழல் அளவு","shadow",{"h":20,"d":50}],
  ["kn","ಪೆರಿಸ್ಕೋಪ್: 45° ನಲ್ಲಿ ಎರಡು ದರ್ಪಣಗಳು, 60 cm ಕೊಳವೆ","periscope",{"d":60}],
  ["kn","ಸಮತಲ ದರ್ಪಣ: ಕಿರಣ 35° ಪತನ ಕೋನದಲ್ಲಿ, ಪ್ರತಿಫಲನದ ನಿಯಮಗಳು","mirror",{"i":35}]
],
i18n:{
 en:{
  "sw.sh1":"A {h} cm tall puppet stands {d} cm from a torch. The screen is {S} cm from the torch (cm, centimetres).","sw.sh2":"Light travels in <b>straight lines</b>. The puppet blocks some of it, so a dark patch, a <b>shadow</b>, falls on the screen.","sw.sh3":"The screen is {S} ÷ {d} = {ratio} times as far from the torch as the puppet, so the shadow is that many times as tall: {h} × {S} ÷ {d} = <b>{sh} cm</b>.","sw.shNear":"The puppet is close to the torch, so its shadow is much bigger than the puppet.","sw.shFar":"The puppet is near the screen, so its shadow is only a little bigger than the puppet.","sw.shTry":"Try it: move the distance slider toward the torch and watch the red shadow on the screen grow.","sw.ph1":"A {h} cm tall object is {d} cm from a box with a tiny hole. The screen at the back is {B} cm behind the hole.","sw.ph2":"Light travels in <b>straight lines</b>. Light from the top goes through the hole and lands at the bottom, so the picture is <b>upside down</b>.","sw.ph3":"Picture height: {h} × {B} ÷ {d} = <b>{img} cm</b>, upside down.","sw.phTry":"Try it: move the object closer with the distance slider and watch the upside-down picture on the screen get bigger.","sw.mi1":"A ray of light hits a flat mirror. An object stands {d} cm in front of it.","sw.mi2":"The <b>normal</b> is a pretend line at a right angle to the mirror. Light bounces off at the <b>same angle</b> from the normal as it came in.","sw.mi3s":"In at {i}°, so out at <b>{r}°</b>. A ray that hits straight on bounces straight back.","sw.mi3":"In at {i}°, so out at <b>{r}°</b>. It bounces like a ball off a wall.","sw.mi4":"The picture in the mirror seems to be <b>{d} cm behind</b> it, just as far as the object is in front, and left and right look swapped.","sw.miTry":"Try it: move the angle slider and watch the two angle labels change together.","sw.pe1":"A periscope is a tube with two mirrors, {d} cm apart, so you can see over a wall.","sw.pe2":"Light bounces off a mirror at the <b>same angle</b> it came in. Each mirror is tilted at 45°, so the light turns a corner: 45° + 45° = <b>90°</b>.","sw.pe3":"The light turns 90° down at the top mirror, goes {d} cm down the tube, then turns 90° again into your eye.","sw.peTry":"Try it: change the distance slider and watch the tube get longer, while the 45° angles stay the same.","sw.wi1":"A torch shines at a tree through a sheet of {m} material.","sw.wi2":"<b>Transparent</b> things let almost all light through (clear glass). <b>Translucent</b> things let some through but blur it (butter paper). <b>Opaque</b> things let none through (wood).","sw.wiOp":"Here {pass}% of the light gets through, so you cannot see the tree, and the sheet makes a shadow.","sw.wiTl":"Here {pass}% of the light gets through, so you see only a blurry shape of the tree.","sw.wiTr":"Here {pass}% of the light gets through, so you see the tree clearly.","sw.wiTry":"Try it: pick a different material and watch the \"% through\" label change.",
  "name":"Light: Rays, Shadows, Pinhole Camera and Plane Mirrors",
  "fsub":"angle of incidence i = angle of reflection r, both measured from the normal",
  "idea":"Light travels in straight lines. So an opaque object casts a shadow, a pinhole camera makes an upside-down image, and a plane mirror reflects light with the angle of reflection equal to the angle of incidence.",
  "p.d":"distance d","p.h":"object height h","p.i":"angle of incidence i","p.mat":"material: clear 🪟 / translucent 🧻 / opaque 🪵",
  "ex.shadow":"🔦 Shadow puppets with a torch","ex.pinhole":"📷 Pinhole camera","ex.mirror":"🪞 Plane mirror: laws of reflection","ex.periscope":"🔭 Periscope","ex.window":"🪟 Transparent, translucent, opaque",
  "v.d":"object to torch d","v.h":"object height h","v.S":"torch to screen","v.sh":"shadow height","v.dp":"object to pinhole d","v.box":"pinhole to screen","v.img":"image height",
  "v.i":"angle of incidence","v.r":"angle of reflection","v.dm":"object in front of mirror","v.im":"image","v.tube":"distance between mirrors","v.turn":"light turns","v.mat":"material","v.pass":"light that gets through","v.see":"can you see through?",
  "w.inv":"upside down","w.behind":"behind the mirror","w.lum":"luminous","w.nonlum":"non-luminous",
  "m.tr":"transparent","m.tl":"translucent","m.op":"opaque","see.tr":"yes, clearly","see.tl":"only blurred shapes","see.op":"no: it makes a shadow",
  "s1":"The {h} cm object is {d} cm from the torch and the screen is {S} cm away, so its shadow is {h} × {S} ÷ {d} = {sh} cm tall. Move it closer to the torch and the shadow grows.",
  "s2":"Light travels in straight lines. An opaque object blocks it, leaving a dark area: a shadow. A shadow needs a light source, an opaque object and a screen.",
  "s3":"A shadow is always dark and shows only the outline, never the colour of the object. Your shadow is long in the morning and evening and shortest at noon.",
  "s4":"Ask: why do you see two shadows of a pole at night under two street lights?",
  "p1":"Light from the top of the {h} cm object goes in a straight line through the pinhole to the bottom of the screen, so the image is upside down and {img} cm tall ({B} cm box, object {d} cm away).",
  "p2":"A pinhole camera is a box with a tiny hole at one end and a translucent screen at the other. A smaller hole gives a sharper but dimmer image. Our eye and a camera work in a similar way.",
  "p4":"Ask: why do the round spots of sunlight under a tree look like small images of the Sun? (Gaps between leaves act as pinholes.)",
  "m1":"The ray hits the mirror at {i}° from the normal and leaves at {i}°: angle of incidence = angle of reflection. The incident ray, the normal and the reflected ray lie in one plane.",
  "m2":"The image in a plane mirror is upright, the same size, and as far behind the mirror ({d} cm) as the object is in front. It is a virtual image: it cannot be caught on a screen.",
  "m3":"Lateral inversion: in a mirror your right hand looks like a left hand, and the letter R looks reversed. That is why AMBULANCE is written in mirror letters on the front of ambulances.",
  "m4":"Ask: how tall must a mirror be for you to see your whole body? (Half your height.)",
  "e1":"Light enters the top, hits the first mirror at 45° and turns down 90°; it travels {d} cm down the tube and turns 90° again at the lower mirror into your eye.",
  "e2":"Periscopes let soldiers and submarine crews see over walls and above water while hidden. A kaleidoscope uses mirrors at an angle too, to make repeating patterns.",
  "e4":"Ask: if one mirror is tilted to 40°, what happens to the view?",
  "w1.tr":"Clear glass is transparent: about {pass} % of the light passes straight through, so we can see clearly through it.",
  "w1.tl":"Butter paper or frosted glass is translucent: some light ({pass} %) passes but is scattered, so we see only blurred shapes.",
  "w1.op":"Wood is opaque: no light passes through, so it casts a dark shadow and we cannot see through it.",
  "w2":"Luminous objects give out their own light: the Sun, a candle flame, a torch bulb. Non-luminous objects, like the Moon, a book or a tree, are seen only by the light they reflect.",
  "w3":"Uses: windows (transparent), bathroom glass and lampshades (translucent), walls and curtains (opaque).",
  "w4":"Ask: is the Moon luminous? Why does it shine at night?",
  "q1s":"On the board: a {h} cm object stands {d} cm from a small torch; the screen is {S} cm from the torch. How tall is the shadow?",
  "q1p":"On the board: a {h} cm object is {d} cm from a pinhole; the screen is {B} cm behind the hole. How tall is the image, and which way up?",
  "q1m":"On the board: a ray meets a plane mirror at an angle of incidence of {i}°, and an object stands {d} cm in front. Find the angle of reflection and where the image is.","s1m":"The image is as far behind the mirror as the object is in front: {d} cm",
  "q1e":"On the board: a periscope has mirrors at 45°, {d} cm apart. Through what angle does each mirror turn the light, and how far does it travel between them?","a1e":"90° at each mirror; {d} cm",
  "q1w":"On the board: {pass} % of the light passes through the material. Is it transparent, translucent or opaque?","s1w":"Most light passes: transparent; some, scattered: translucent; none: opaque",
  "q2":"A ray makes an angle of {a}° with the surface of a plane mirror. What is the angle of reflection?","s2a":"Angles are measured from the normal, which is at 90° to the mirror",
  "q3":"A pinhole camera is {L} cm long. A {h} m tall tree is {D} m away. How tall is its image?",
  "q4":"Is a {x} luminous or non-luminous?","s4a":"Luminous objects make their own light","s4l":"It makes its own light","s4n":"It only reflects light",
  "o.sun":"the Sun","o.moon":"the Moon","o.candle":"burning candle","o.mirror":"mirror","o.bulb":"glowing bulb","o.book":"book","o.firefly":"firefly","o.table":"table",
  "c.shadow":"shadow","c.sh":"shadow","c.hole":"pinhole","c.inv":"upside down","c.img":"image","c.normal":"normal","c.lat":"left ↔ right","c.imgd":"image behind",
  "c.wall":"wall","c.thru":"through","c.lum":"luminous","c.nonlum":"non-luminous"
 },
 es:{
  "sw.sh1":"Un títere de {h} cm de alto está a {d} cm de una linterna. La pantalla está a {S} cm de la linterna (cm, centímetros).","sw.sh2":"La luz viaja en <b>línea recta</b>. El títere tapa parte de ella, así que en la pantalla cae una mancha oscura: una <b>sombra</b>.","sw.sh3":"La pantalla está {S} ÷ {d} = {ratio} veces más lejos de la linterna que el títere, así que la sombra es esas veces más alta: {h} × {S} ÷ {d} = <b>{sh} cm</b>.","sw.shNear":"El títere está cerca de la linterna, así que su sombra es mucho más grande que el títere.","sw.shFar":"El títere está cerca de la pantalla, así que su sombra es solo un poco más grande que el títere.","sw.shTry":"Pruébalo: mueve el control de distancia hacia la linterna y mira cómo crece la sombra roja en la pantalla.","sw.ph1":"Un objeto de {h} cm de alto está a {d} cm de una caja con un agujerito. La pantalla del fondo está {B} cm detrás del agujero.","sw.ph2":"La luz viaja en <b>línea recta</b>. La luz de arriba pasa por el agujero y llega abajo, así que la imagen sale <b>al revés</b>.","sw.ph3":"Altura de la imagen: {h} × {B} ÷ {d} = <b>{img} cm</b>, al revés.","sw.phTry":"Pruébalo: acerca el objeto con el control de distancia y mira cómo la imagen al revés de la pantalla se hace más grande.","sw.mi1":"Un rayo de luz llega a un espejo plano. Un objeto está a {d} cm delante de él.","sw.mi2":"La <b>normal</b> es una línea imaginaria perpendicular al espejo. La luz rebota con el <b>mismo ángulo</b> respecto a la normal con el que llegó.","sw.mi3s":"Entra a {i}°, así que sale a <b>{r}°</b>. Un rayo que llega de frente rebota de frente.","sw.mi3":"Entra a {i}°, así que sale a <b>{r}°</b>. Rebota como una pelota contra una pared.","sw.mi4":"La imagen del espejo parece estar <b>{d} cm detrás</b> de él, tan lejos como el objeto está delante, y la izquierda y la derecha se ven cambiadas.","sw.miTry":"Pruébalo: mueve el control del ángulo y mira cómo las dos etiquetas de ángulo cambian juntas.","sw.pe1":"Un periscopio es un tubo con dos espejos separados {d} cm, para poder ver por encima de una pared.","sw.pe2":"La luz rebota en un espejo con el <b>mismo ángulo</b> con el que llegó. Cada espejo está inclinado 45°, así que la luz dobla una esquina: 45° + 45° = <b>90°</b>.","sw.pe3":"La luz gira 90° hacia abajo en el espejo de arriba, baja {d} cm por el tubo y vuelve a girar 90° hacia tu ojo.","sw.peTry":"Pruébalo: cambia el control de distancia y mira cómo el tubo se alarga, mientras los ángulos de 45° siguen igual.","sw.wi1":"Una linterna alumbra un árbol a través de una lámina de material {m}.","sw.wi2":"Las cosas <b>transparentes</b> dejan pasar casi toda la luz (vidrio limpio). Las <b>translúcidas</b> dejan pasar algo pero la vuelven borrosa (papel encerado). Las <b>opacas</b> no dejan pasar nada (madera).","sw.wiOp":"Aquí pasa el {pass}% de la luz, así que no ves el árbol y la lámina hace sombra.","sw.wiTl":"Aquí pasa el {pass}% de la luz, así que solo ves una forma borrosa del árbol.","sw.wiTr":"Aquí pasa el {pass}% de la luz, así que ves el árbol con claridad.","sw.wiTry":"Pruébalo: elige otro material y mira cómo cambia la etiqueta \"% pasa\".",
  "name":"Luz: rayos, sombras, cámara estenopeica y espejos planos",
  "fsub":"ángulo de incidencia i = ángulo de reflexión r, ambos medidos desde la normal",
  "idea":"La luz viaja en línea recta. Por eso un objeto opaco da sombra, una cámara estenopeica forma una imagen invertida y un espejo plano refleja la luz con el ángulo de reflexión igual al de incidencia.",
  "p.d":"distancia d","p.h":"altura del objeto h","p.i":"ángulo de incidencia i","p.mat":"material: transparente 🪟 / translúcido 🧻 / opaco 🪵",
  "ex.shadow":"🔦 Sombras chinescas con una linterna","ex.pinhole":"📷 Cámara estenopeica","ex.mirror":"🪞 Espejo plano: leyes de la reflexión","ex.periscope":"🔭 Periscopio","ex.window":"🪟 Transparente, translúcido, opaco",
  "v.d":"objeto a linterna d","v.h":"altura del objeto h","v.S":"linterna a pantalla","v.sh":"altura de la sombra","v.dp":"objeto al agujero d","v.box":"agujero a pantalla","v.img":"altura de la imagen",
  "v.i":"ángulo de incidencia","v.r":"ángulo de reflexión","v.dm":"objeto delante del espejo","v.im":"imagen","v.tube":"distancia entre espejos","v.turn":"la luz gira","v.mat":"material","v.pass":"luz que pasa","v.see":"¿se ve a través?",
  "w.inv":"invertida","w.behind":"detrás del espejo","w.lum":"luminoso","w.nonlum":"no luminoso",
  "m.tr":"transparente","m.tl":"translúcido","m.op":"opaco","see.tr":"sí, con claridad","see.tl":"solo formas borrosas","see.op":"no: da sombra",
  "s1":"El objeto de {h} cm está a {d} cm de la linterna y la pantalla a {S} cm, así que su sombra mide {h} × {S} ÷ {d} = {sh} cm. Acércalo a la linterna y la sombra crece.",
  "s2":"La luz viaja en línea recta. Un objeto opaco la bloquea y deja una zona oscura: la sombra. Para una sombra hacen falta una fuente de luz, un objeto opaco y una pantalla.",
  "s3":"Una sombra siempre es oscura y solo muestra el contorno, nunca el color del objeto. Tu sombra es larga por la mañana y por la tarde, y más corta al mediodía.",
  "s4":"Pregunta: ¿por qué de noche un poste tiene dos sombras bajo dos farolas?",
  "p1":"La luz de la parte de arriba del objeto de {h} cm pasa en línea recta por el agujero hasta la parte de abajo de la pantalla, así que la imagen sale invertida y mide {img} cm (caja de {B} cm, objeto a {d} cm).",
  "p2":"Una cámara estenopeica es una caja con un agujerito en un extremo y una pantalla translúcida en el otro. Un agujero más pequeño da una imagen más nítida pero más oscura. El ojo y la cámara funcionan parecido.",
  "p4":"Pregunta: ¿por qué las manchas redondas de sol bajo un árbol son pequeñas imágenes del Sol? (Los huecos entre las hojas hacen de agujeros.)",
  "m1":"El rayo llega al espejo a {i}° de la normal y sale a {i}°: ángulo de incidencia = ángulo de reflexión. El rayo incidente, la normal y el rayo reflejado están en un mismo plano.",
  "m2":"La imagen en un espejo plano es derecha, del mismo tamaño y está tan lejos detrás del espejo ({d} cm) como el objeto delante. Es una imagen virtual: no se puede recoger en una pantalla.",
  "m3":"Inversión lateral: en el espejo tu mano derecha parece la izquierda y la letra R se ve al revés. Por eso AMBULANCIA se escribe con letras de espejo en el frente de las ambulancias.",
  "m4":"Pregunta: ¿qué altura debe tener un espejo para verte el cuerpo entero? (La mitad de tu altura.)",
  "e1":"La luz entra arriba, llega al primer espejo a 45° y gira 90° hacia abajo; baja {d} cm por el tubo y gira otros 90° en el espejo de abajo hacia tu ojo.",
  "e2":"Los periscopios permiten a soldados y submarinos ver por encima de muros o del agua sin ser vistos. El caleidoscopio también usa espejos inclinados para formar dibujos que se repiten.",
  "e4":"Pregunta: si un espejo se inclina a 40°, ¿qué le pasa a la vista?",
  "w1.tr":"El vidrio claro es transparente: pasa directamente un {pass} % de la luz, así que vemos con claridad a través de él.",
  "w1.tl":"El papel encerado o el vidrio esmerilado es translúcido: pasa algo de luz ({pass} %) pero se dispersa, así que solo vemos formas borrosas.",
  "w1.op":"La madera es opaca: no pasa luz, así que da una sombra oscura y no se ve a través de ella.",
  "w2":"Los objetos luminosos dan su propia luz: el Sol, la llama de una vela, la bombilla de una linterna. Los no luminosos, como la Luna, un libro o un árbol, se ven solo por la luz que reflejan.",
  "w3":"Usos: ventanas (transparentes), vidrio del baño y pantallas de lámpara (translúcidos), paredes y cortinas (opacos).",
  "w4":"Pregunta: ¿la Luna es luminosa? ¿Por qué brilla de noche?",
  "q1s":"En la pizarra: un objeto de {h} cm está a {d} cm de una linterna pequeña; la pantalla está a {S} cm de la linterna. ¿Cuánto mide la sombra?",
  "q1p":"En la pizarra: un objeto de {h} cm está a {d} cm de un agujerito; la pantalla está {B} cm detrás. ¿Cuánto mide la imagen y en qué posición está?",
  "q1m":"En la pizarra: un rayo llega a un espejo plano con ángulo de incidencia de {i}°, y un objeto está {d} cm delante. Halla el ángulo de reflexión y dónde está la imagen.","s1m":"La imagen está tan lejos detrás del espejo como el objeto delante: {d} cm",
  "q1e":"En la pizarra: un periscopio tiene espejos a 45°, separados {d} cm. ¿Cuánto gira la luz en cada espejo y qué distancia recorre entre ellos?","a1e":"90° en cada espejo; {d} cm",
  "q1w":"En la pizarra: pasa el {pass} % de la luz por el material. ¿Es transparente, translúcido u opaco?","s1w":"Pasa casi toda: transparente; algo, dispersa: translúcido; nada: opaco",
  "q2":"Un rayo forma {a}° con la superficie de un espejo plano. ¿Cuál es el ángulo de reflexión?","s2a":"Los ángulos se miden desde la normal, que forma 90° con el espejo",
  "q3":"Una cámara estenopeica mide {L} cm de largo. Un árbol de {h} m está a {D} m. ¿Cuánto mide su imagen?",
  "q4":"¿Un/una {x} es luminoso o no luminoso?","s4a":"Los objetos luminosos producen su propia luz","s4l":"Produce su propia luz","s4n":"Solo refleja la luz",
  "o.sun":"el Sol","o.moon":"la Luna","o.candle":"vela encendida","o.mirror":"espejo","o.bulb":"bombilla encendida","o.book":"libro","o.firefly":"luciérnaga","o.table":"mesa",
  "c.shadow":"sombra","c.sh":"sombra","c.hole":"agujerito","c.inv":"invertida","c.img":"imagen","c.normal":"normal","c.lat":"izquierda ↔ derecha","c.imgd":"imagen detrás",
  "c.wall":"muro","c.thru":"pasa","c.lum":"luminoso","c.nonlum":"no luminoso"
 },
 hi:{
  "sw.sh1":"{h} cm ऊँची एक कठपुतली टॉर्च से {d} cm दूर खड़ी है। पर्दा टॉर्च से {S} cm दूर है (cm, सेंटीमीटर)।","sw.sh2":"प्रकाश <b>सीधी रेखाओं</b> में चलता है। कठपुतली कुछ प्रकाश रोक लेती है, इसलिए पर्दे पर एक काला धब्बा, यानी <b>छाया</b>, पड़ती है।","sw.sh3":"पर्दा टॉर्च से कठपुतली के मुकाबले {S} ÷ {d} = {ratio} गुना दूर है, इसलिए छाया उतने ही गुना ऊँची है: {h} × {S} ÷ {d} = <b>{sh} cm</b>।","sw.shNear":"कठपुतली टॉर्च के पास है, इसलिए उसकी छाया कठपुतली से बहुत बड़ी है।","sw.shFar":"कठपुतली पर्दे के पास है, इसलिए उसकी छाया कठपुतली से बस थोड़ी बड़ी है।","sw.shTry":"करके देखिए: दूरी का स्लाइडर टॉर्च की ओर खिसकाइए और पर्दे पर लाल छाया को बढ़ते देखिए।","sw.ph1":"{h} cm ऊँची एक वस्तु एक छोटे छेद वाले डिब्बे से {d} cm दूर है। पीछे का पर्दा छेद से {B} cm पीछे है।","sw.ph2":"प्रकाश <b>सीधी रेखाओं</b> में चलता है। ऊपर से आया प्रकाश छेद से होकर नीचे पहुँचता है, इसलिए चित्र <b>उल्टा</b> बनता है।","sw.ph3":"चित्र की ऊँचाई: {h} × {B} ÷ {d} = <b>{img} cm</b>, उल्टा।","sw.phTry":"करके देखिए: दूरी के स्लाइडर से वस्तु को पास लाइए और पर्दे पर उल्टे चित्र को बड़ा होते देखिए।","sw.mi1":"प्रकाश की एक किरण समतल दर्पण पर पड़ती है। एक वस्तु उसके {d} cm सामने खड़ी है।","sw.mi2":"<b>अभिलंब</b> दर्पण से समकोण बनाती एक काल्पनिक रेखा है। प्रकाश अभिलंब से <b>उसी कोण</b> पर लौटता है जिस कोण पर वह आया था।","sw.mi3s":"{i}° पर अंदर आया, इसलिए <b>{r}°</b> पर बाहर गया। सीधी पड़ने वाली किरण सीधी वापस लौट जाती है।","sw.mi3":"{i}° पर अंदर आया, इसलिए <b>{r}°</b> पर बाहर गया। यह दीवार से टकराई गेंद की तरह लौटती है।","sw.mi4":"दर्पण में चित्र उसके <b>{d} cm पीछे</b> लगता है, ठीक उतना जितनी वस्तु सामने है, और बायाँ-दायाँ उलटे दिखते हैं।","sw.miTry":"करके देखिए: कोण का स्लाइडर खिसकाइए और दोनों कोण वाले लेबल को साथ-साथ बदलते देखिए।","sw.pe1":"परिदर्शी (पेरिस्कोप) एक नली है जिसमें {d} cm की दूरी पर दो दर्पण होते हैं, ताकि आप दीवार के ऊपर से देख सकें।","sw.pe2":"प्रकाश दर्पण से <b>उसी कोण</b> पर लौटता है जिस पर वह आया था। हर दर्पण 45° पर झुका है, इसलिए प्रकाश मोड़ लेता है: 45° + 45° = <b>90°</b>।","sw.pe3":"प्रकाश ऊपर वाले दर्पण पर 90° नीचे मुड़ता है, नली में {d} cm नीचे जाता है, फिर दोबारा 90° मुड़कर आपकी आँख में आता है।","sw.peTry":"करके देखिए: दूरी का स्लाइडर बदलिए और नली को लंबा होते देखिए, जबकि 45° के कोण वैसे ही रहते हैं।","sw.wi1":"एक टॉर्च {m} पदार्थ की एक चादर के आर-पार एक पेड़ पर रोशनी डालती है।","sw.wi2":"<b>पारदर्शी</b> चीज़ें लगभग सारा प्रकाश जाने देती हैं (साफ़ काँच)। <b>पारभासी</b> चीज़ें कुछ प्रकाश जाने देती हैं पर धुँधला कर देती हैं (बटर पेपर)। <b>अपारदर्शी</b> चीज़ें बिल्कुल प्रकाश नहीं जाने देतीं (लकड़ी)।","sw.wiOp":"यहाँ {pass}% प्रकाश पार जाता है, इसलिए आपको पेड़ नहीं दिखता, और चादर छाया बनाती है।","sw.wiTl":"यहाँ {pass}% प्रकाश पार जाता है, इसलिए आपको पेड़ का बस धुँधला आकार दिखता है।","sw.wiTr":"यहाँ {pass}% प्रकाश पार जाता है, इसलिए आपको पेड़ साफ़ दिखता है।","sw.wiTry":"करके देखिए: कोई दूसरा पदार्थ चुनिए और \"% पार\" वाले लेबल को बदलते देखिए।",
  "name":"प्रकाश: किरणें, छाया, पिनहोल कैमरा और समतल दर्पण",
  "fsub":"आपतन कोण i = परावर्तन कोण r, दोनों अभिलंब से नापे जाते हैं",
  "idea":"प्रकाश सीधी रेखा में चलता है। इसलिए अपारदर्शी वस्तु छाया बनाती है, पिनहोल कैमरा उल्टा प्रतिबिंब बनाता है, और समतल दर्पण प्रकाश को ऐसे परावर्तित करता है कि परावर्तन कोण आपतन कोण के बराबर हो।",
  "p.d":"दूरी d","p.h":"वस्तु की ऊँचाई h","p.i":"आपतन कोण i","p.mat":"पदार्थ: पारदर्शी 🪟 / पारभासी 🧻 / अपारदर्शी 🪵",
  "ex.shadow":"🔦 टॉर्च से छाया का खेल","ex.pinhole":"📷 पिनहोल कैमरा","ex.mirror":"🪞 समतल दर्पण: परावर्तन के नियम","ex.periscope":"🔭 परिदर्शी (पेरिस्कोप)","ex.window":"🪟 पारदर्शी, पारभासी, अपारदर्शी",
  "v.d":"वस्तु से टॉर्च d","v.h":"वस्तु की ऊँचाई h","v.S":"टॉर्च से पर्दा","v.sh":"छाया की ऊँचाई","v.dp":"वस्तु से छेद d","v.box":"छेद से पर्दा","v.img":"प्रतिबिंब की ऊँचाई",
  "v.i":"आपतन कोण","v.r":"परावर्तन कोण","v.dm":"दर्पण के सामने वस्तु","v.im":"प्रतिबिंब","v.tube":"दर्पणों के बीच दूरी","v.turn":"प्रकाश मुड़ता है","v.mat":"पदार्थ","v.pass":"पार जाने वाला प्रकाश","v.see":"आर-पार दिखता है?",
  "w.inv":"उल्टा","w.behind":"दर्पण के पीछे","w.lum":"दीप्त","w.nonlum":"अदीप्त",
  "m.tr":"पारदर्शी","m.tl":"पारभासी","m.op":"अपारदर्शी","see.tr":"हाँ, साफ़","see.tl":"केवल धुँधली आकृतियाँ","see.op":"नहीं: छाया बनती है",
  "s1":"{h} cm की वस्तु टॉर्च से {d} cm दूर है और पर्दा {S} cm दूर है, इसलिए छाया {h} × {S} ÷ {d} = {sh} cm ऊँची है। वस्तु को टॉर्च के पास लाइए तो छाया बड़ी होती है।",
  "s2":"प्रकाश सीधी रेखा में चलता है। अपारदर्शी वस्तु उसे रोक देती है और अँधेरा भाग बनता है: छाया। छाया के लिए प्रकाश स्रोत, अपारदर्शी वस्तु और पर्दा चाहिए।",
  "s3":"छाया हमेशा काली होती है और केवल रूपरेखा दिखाती है, वस्तु का रंग नहीं। सुबह-शाम आपकी छाया लंबी और दोपहर में सबसे छोटी होती है।",
  "s4":"पूछिए: रात में दो सड़क बत्तियों के नीचे खंभे की दो छायाएँ क्यों दिखती हैं?",
  "p1":"{h} cm वस्तु के ऊपरी सिरे का प्रकाश सीधी रेखा में छेद से होकर पर्दे के निचले भाग पर पहुँचता है, इसलिए प्रतिबिंब उल्टा और {img} cm ऊँचा है ({B} cm डिब्बा, वस्तु {d} cm दूर)।",
  "p2":"पिनहोल कैमरा एक डिब्बा है जिसके एक सिरे पर छोटा छेद और दूसरे पर पारभासी पर्दा होता है। छोटा छेद अधिक साफ़ पर धुँधला-मद्धम प्रतिबिंब देता है। हमारी आँख और कैमरा भी कुछ ऐसे ही काम करते हैं।",
  "p4":"पूछिए: पेड़ के नीचे धूप के गोल धब्बे सूर्य के छोटे प्रतिबिंब क्यों होते हैं? (पत्तियों के बीच की जगहें छेद का काम करती हैं।)",
  "m1":"किरण अभिलंब से {i}° पर दर्पण पर पड़ती है और {i}° पर लौटती है: आपतन कोण = परावर्तन कोण। आपतित किरण, अभिलंब और परावर्तित किरण एक ही तल में होते हैं।",
  "m2":"समतल दर्पण का प्रतिबिंब सीधा, उतना ही बड़ा और दर्पण के पीछे उतनी ही दूर ({d} cm) होता है जितनी वस्तु सामने है। यह आभासी प्रतिबिंब है: इसे पर्दे पर नहीं लिया जा सकता।",
  "m3":"पार्श्व परिवर्तन: दर्पण में आपका दायाँ हाथ बायाँ दिखता है और अक्षर R उल्टा दिखता है। इसीलिए एम्बुलेंस के आगे «एम्बुलेंस» शब्द उल्टे अक्षरों में लिखा होता है।",
  "m4":"पूछिए: पूरा शरीर देखने के लिए दर्पण कितना ऊँचा होना चाहिए? (आपकी ऊँचाई का आधा।)",
  "e1":"प्रकाश ऊपर से आता है, पहले दर्पण पर 45° पर पड़कर 90° नीचे मुड़ता है; नली में {d} cm नीचे जाता है और निचले दर्पण पर फिर 90° मुड़कर आपकी आँख में आता है।",
  "e2":"परिदर्शी से सैनिक और पनडुब्बी के लोग छिपे रहकर दीवार या पानी के ऊपर देख सकते हैं। बहुरूपदर्शक (कैलिडोस्कोप) भी झुके दर्पणों से दोहराते सुंदर पैटर्न बनाता है।",
  "e4":"पूछिए: एक दर्पण 40° पर झुक जाए तो दृश्य का क्या होगा?",
  "w1.tr":"साफ़ काँच पारदर्शी है: लगभग {pass} % प्रकाश सीधा पार जाता है, इसलिए उसके आर-पार साफ़ दिखता है।",
  "w1.tl":"बटर पेपर या घिसा काँच पारभासी है: कुछ प्रकाश ({pass} %) पार जाता है पर बिखर जाता है, इसलिए केवल धुँधली आकृतियाँ दिखती हैं।",
  "w1.op":"लकड़ी अपारदर्शी है: प्रकाश पार नहीं जाता, इसलिए काली छाया बनती है और आर-पार नहीं दिखता।",
  "w2":"दीप्त वस्तुएँ अपना प्रकाश देती हैं: सूर्य, मोमबत्ती की लौ, टॉर्च का बल्ब। अदीप्त वस्तुएँ, जैसे चंद्रमा, किताब या पेड़, केवल परावर्तित प्रकाश से दिखती हैं।",
  "w3":"उपयोग: खिड़कियाँ (पारदर्शी), स्नानघर का काँच और लैंपशेड (पारभासी), दीवारें और पर्दे (अपारदर्शी)।",
  "w4":"पूछिए: क्या चंद्रमा दीप्त है? वह रात में क्यों चमकता है?",
  "q1s":"बोर्ड पर: {h} cm की वस्तु छोटी टॉर्च से {d} cm दूर है; पर्दा टॉर्च से {S} cm दूर है। छाया कितनी ऊँची है?",
  "q1p":"बोर्ड पर: {h} cm की वस्तु पिनहोल से {d} cm दूर है; पर्दा छेद से {B} cm पीछे है। प्रतिबिंब कितना ऊँचा है और सीधा है या उल्टा?",
  "q1m":"बोर्ड पर: किरण समतल दर्पण पर {i}° आपतन कोण से पड़ती है, और एक वस्तु {d} cm सामने है। परावर्तन कोण और प्रतिबिंब की स्थिति बताइए।","s1m":"प्रतिबिंब दर्पण के पीछे उतनी ही दूर है जितनी वस्तु सामने: {d} cm",
  "q1e":"बोर्ड पर: परिदर्शी के दर्पण 45° पर हैं और {d} cm दूर हैं। हर दर्पण प्रकाश को कितना मोड़ता है, और उनके बीच प्रकाश कितनी दूरी तय करता है?","a1e":"हर दर्पण पर 90°; {d} cm",
  "q1w":"बोर्ड पर: पदार्थ से {pass} % प्रकाश पार जाता है। वह पारदर्शी है, पारभासी या अपारदर्शी?","s1w":"अधिकतर प्रकाश पार: पारदर्शी; कुछ, बिखरकर: पारभासी; बिल्कुल नहीं: अपारदर्शी",
  "q2":"एक किरण समतल दर्पण की सतह से {a}° का कोण बनाती है। परावर्तन कोण कितना है?","s2a":"कोण अभिलंब से नापे जाते हैं, जो दर्पण से 90° पर है",
  "q3":"एक पिनहोल कैमरा {L} cm लंबा है। {h} m ऊँचा पेड़ {D} m दूर है। उसका प्रतिबिंब कितना ऊँचा होगा?",
  "q4":"{x} दीप्त है या अदीप्त?","s4a":"दीप्त वस्तुएँ अपना प्रकाश बनाती हैं","s4l":"यह अपना प्रकाश बनाता है","s4n":"यह केवल प्रकाश परावर्तित करता है",
  "o.sun":"सूर्य","o.moon":"चंद्रमा","o.candle":"जलती मोमबत्ती","o.mirror":"दर्पण","o.bulb":"जलता बल्ब","o.book":"किताब","o.firefly":"जुगनू","o.table":"मेज़",
  "c.shadow":"छाया","c.sh":"छाया","c.hole":"छेद","c.inv":"उल्टा","c.img":"प्रतिबिंब","c.normal":"अभिलंब","c.lat":"बायाँ ↔ दायाँ","c.imgd":"पीछे प्रतिबिंब",
  "c.wall":"दीवार","c.thru":"पार","c.lum":"दीप्त","c.nonlum":"अदीप्त"
 },
 te:{
  "sw.sh1":"{h} cm ఎత్తున్న ఒక బొమ్మ టార్చి నుంచి {d} cm దూరంలో ఉంది. తెర టార్చి నుంచి {S} cm దూరంలో ఉంది (cm, సెంటీమీటర్లు).","sw.sh2":"కాంతి <b>సరళ రేఖల్లో</b> ప్రయాణిస్తుంది. బొమ్మ కొంత కాంతిని అడ్డుకుంటుంది, కాబట్టి తెరపై ఒక చీకటి మచ్చ, అంటే <b>నీడ</b>, పడుతుంది.","sw.sh3":"తెర టార్చి నుంచి బొమ్మ కంటే {S} ÷ {d} = {ratio} రెట్లు దూరంలో ఉంది, కాబట్టి నీడ అన్ని రెట్లు ఎత్తుగా ఉంటుంది: {h} × {S} ÷ {d} = <b>{sh} cm</b>.","sw.shNear":"బొమ్మ టార్చికి దగ్గరగా ఉంది, కాబట్టి దాని నీడ బొమ్మ కంటే చాలా పెద్దది.","sw.shFar":"బొమ్మ తెరకు దగ్గరగా ఉంది, కాబట్టి దాని నీడ బొమ్మ కంటే కొంచెమే పెద్దది.","sw.shTry":"ప్రయత్నించండి: దూరం స్లైడర్‌ను టార్చి వైపు కదిలించి తెరపై ఎర్రని నీడ పెరగడం చూడండి.","sw.ph1":"{h} cm ఎత్తున్న ఒక వస్తువు చిన్న రంధ్రం ఉన్న పెట్టె నుంచి {d} cm దూరంలో ఉంది. వెనుక ఉన్న తెర రంధ్రం నుంచి {B} cm వెనుక ఉంది.","sw.ph2":"కాంతి <b>సరళ రేఖల్లో</b> ప్రయాణిస్తుంది. పైనుంచి వచ్చే కాంతి రంధ్రం గుండా వెళ్లి కింద పడుతుంది, కాబట్టి బొమ్మ <b>తలకిందులుగా</b> ఏర్పడుతుంది.","sw.ph3":"బొమ్మ ఎత్తు: {h} × {B} ÷ {d} = <b>{img} cm</b>, తలకిందులుగా.","sw.phTry":"ప్రయత్నించండి: దూరం స్లైడర్‌తో వస్తువును దగ్గరికి తెచ్చి తెరపై తలకిందుల బొమ్మ పెద్దదవడం చూడండి.","sw.mi1":"ఒక కాంతి కిరణం సమతల దర్పణాన్ని తాకుతుంది. ఒక వస్తువు దానికి {d} cm ముందు ఉంది.","sw.mi2":"<b>లంబం</b> అంటే దర్పణానికి లంబ కోణంలో ఉండే ఒక ఊహా రేఖ. కాంతి లంబం నుంచి ఏ కోణంలో వచ్చిందో <b>అదే కోణంలో</b> వెనక్కి తిరుగుతుంది.","sw.mi3s":"{i}° వద్ద లోపలికి వచ్చింది, కాబట్టి <b>{r}°</b> వద్ద బయటికి వెళ్తుంది. నేరుగా తాకిన కిరణం నేరుగా వెనక్కి వస్తుంది.","sw.mi3":"{i}° వద్ద లోపలికి వచ్చింది, కాబట్టి <b>{r}°</b> వద్ద బయటికి వెళ్తుంది. గోడకు తగిలిన బంతిలా అది వెనక్కి తిరుగుతుంది.","sw.mi4":"దర్పణంలోని బొమ్మ దాని <b>{d} cm వెనుక</b> ఉన్నట్టు కనిపిస్తుంది, వస్తువు ముందు ఎంత దూరంలో ఉందో అంతే, ఎడమ కుడి తారుమారుగా కనిపిస్తాయి.","sw.miTry":"ప్రయత్నించండి: కోణం స్లైడర్ కదిలించి రెండు కోణాల లేబుళ్లు కలిసి మారడం చూడండి.","sw.pe1":"పెరిస్కోప్ అంటే {d} cm దూరంలో రెండు దర్పణాలు ఉన్న ఒక గొట్టం, దీనితో గోడ పైనుంచి చూడొచ్చు.","sw.pe2":"కాంతి దర్పణం నుంచి వచ్చిన <b>అదే కోణంలో</b> వెనక్కి తిరుగుతుంది. ప్రతి దర్పణం 45° వంగి ఉంది, కాబట్టి కాంతి మూల తిరుగుతుంది: 45° + 45° = <b>90°</b>.","sw.pe3":"కాంతి పై దర్పణం వద్ద 90° కిందికి తిరిగి, గొట్టంలో {d} cm కిందికి వెళ్లి, మళ్లీ 90° తిరిగి మీ కంటిలోకి వస్తుంది.","sw.peTry":"ప్రయత్నించండి: దూరం స్లైడర్ మార్చి గొట్టం పొడవవడం చూడండి, 45° కోణాలు మాత్రం అలాగే ఉంటాయి.","sw.wi1":"ఒక టార్చి {m} పదార్థం యొక్క ఒక పలక గుండా ఒక చెట్టుపై కాంతిని ప్రసరిస్తుంది.","sw.wi2":"<b>పారదర్శక</b> వస్తువులు దాదాపు కాంతి అంతటినీ దాటనిస్తాయి (స్వచ్ఛమైన గాజు). <b>పాక్షిక పారదర్శక</b> వస్తువులు కొంత దాటనిస్తాయి కానీ మసకబారుస్తాయి (బటర్ పేపర్). <b>అపారదర్శక</b> వస్తువులు అస్సలు దాటనివ్వవు (చెక్క).","sw.wiOp":"ఇక్కడ {pass}% కాంతి దాటుతుంది, కాబట్టి చెట్టు కనిపించదు, పలక నీడను ఏర్పరుస్తుంది.","sw.wiTl":"ఇక్కడ {pass}% కాంతి దాటుతుంది, కాబట్టి చెట్టు మసకగా ఆకారంలా మాత్రమే కనిపిస్తుంది.","sw.wiTr":"ఇక్కడ {pass}% కాంతి దాటుతుంది, కాబట్టి చెట్టు స్పష్టంగా కనిపిస్తుంది.","sw.wiTry":"ప్రయత్నించండి: వేరే పదార్థాన్ని ఎంచుకుని \"% దాటింది\" లేబుల్ మారడం చూడండి.",
  "name":"కాంతి: కిరణాలు, నీడలు, సూచి రంధ్ర కెమెరా, సమతల దర్పణాలు",
  "fsub":"పతన కోణం i = పరావర్తన కోణం r, రెండూ లంబం నుండి కొలుస్తారు",
  "idea":"కాంతి సరళ రేఖలో ప్రయాణిస్తుంది. అందుకే అపారదర్శక వస్తువు నీడను ఏర్పరుస్తుంది, సూచి రంధ్ర కెమెరా తలకిందుల ప్రతిబింబాన్ని ఇస్తుంది, సమతల దర్పణం పరావర్తన కోణం పతన కోణానికి సమానంగా కాంతిని పరావర్తనం చేస్తుంది.",
  "p.d":"దూరం d","p.h":"వస్తువు ఎత్తు h","p.i":"పతన కోణం i","p.mat":"పదార్థం: పారదర్శక 🪟 / పాక్షిక పారదర్శక 🧻 / అపారదర్శక 🪵",
  "ex.shadow":"🔦 టార్చితో నీడ బొమ్మలు","ex.pinhole":"📷 సూచి రంధ్ర కెమెరా","ex.mirror":"🪞 సమతల దర్పణం: పరావర్తన నియమాలు","ex.periscope":"🔭 పెరిస్కోప్","ex.window":"🪟 పారదర్శక, పాక్షిక పారదర్శక, అపారదర్శక",
  "v.d":"వస్తువు నుండి టార్చి d","v.h":"వస్తువు ఎత్తు h","v.S":"టార్చి నుండి తెర","v.sh":"నీడ ఎత్తు","v.dp":"వస్తువు నుండి రంధ్రం d","v.box":"రంధ్రం నుండి తెర","v.img":"ప్రతిబింబం ఎత్తు",
  "v.i":"పతన కోణం","v.r":"పరావర్తన కోణం","v.dm":"దర్పణం ముందు వస్తువు","v.im":"ప్రతిబింబం","v.tube":"దర్పణాల మధ్య దూరం","v.turn":"కాంతి తిరుగుతుంది","v.mat":"పదార్థం","v.pass":"దాటే కాంతి","v.see":"అవతల కనిపిస్తుందా?",
  "w.inv":"తలకిందులు","w.behind":"దర్పణం వెనుక","w.lum":"స్వయం ప్రకాశకం","w.nonlum":"స్వయం ప్రకాశకం కాదు",
  "m.tr":"పారదర్శక","m.tl":"పాక్షిక పారదర్శక","m.op":"అపారదర్శక","see.tr":"అవును, స్పష్టంగా","see.tl":"మసక ఆకారాలు మాత్రమే","see.op":"లేదు: నీడ ఏర్పడుతుంది",
  "s1":"{h} cm వస్తువు టార్చి నుండి {d} cm దూరంలో, తెర {S} cm దూరంలో ఉంది, కాబట్టి నీడ {h} × {S} ÷ {d} = {sh} cm ఎత్తు. వస్తువును టార్చికి దగ్గరగా తెస్తే నీడ పెద్దదవుతుంది.",
  "s2":"కాంతి సరళ రేఖలో ప్రయాణిస్తుంది. అపారదర్శక వస్తువు దాన్ని అడ్డుకుని చీకటి ప్రాంతాన్ని వదులుతుంది: అదే నీడ. నీడకు కాంతి జనకం, అపారదర్శక వస్తువు, తెర కావాలి.",
  "s3":"నీడ ఎప్పుడూ నల్లగా ఉండి ఆకారం అంచును మాత్రమే చూపిస్తుంది, వస్తువు రంగును కాదు. ఉదయం, సాయంత్రం మీ నీడ పొడవుగా, మధ్యాహ్నం అతి చిన్నగా ఉంటుంది.",
  "s4":"అడగండి: రాత్రి రెండు వీధి దీపాల కింద స్తంభానికి రెండు నీడలు ఎందుకు కనిపిస్తాయి?",
  "p1":"{h} cm వస్తువు పై కొన నుండి కాంతి సరళ రేఖలో రంధ్రం గుండా తెర కిందికి వెళ్తుంది, కాబట్టి ప్రతిబింబం తలకిందులుగా, {img} cm ఎత్తుగా ఉంటుంది ({B} cm పెట్టె, వస్తువు {d} cm దూరం).",
  "p2":"సూచి రంధ్ర కెమెరా ఒక చివర చిన్న రంధ్రం, మరో చివర పాక్షిక పారదర్శక తెర ఉన్న పెట్టె. చిన్న రంధ్రం స్పష్టమైన కానీ మసకబారిన ప్రతిబింబం ఇస్తుంది. మన కన్ను, కెమెరా కూడా దాదాపు ఇలాగే పనిచేస్తాయి.",
  "p4":"అడగండి: చెట్టు కింద గుండ్రటి ఎండ మచ్చలు సూర్యుని చిన్న ప్రతిబింబాలు ఎందుకు? (ఆకుల మధ్య ఖాళీలు రంధ్రాల్లా పనిచేస్తాయి.)",
  "m1":"కిరణం లంబం నుండి {i}° వద్ద దర్పణాన్ని తాకి {i}° వద్ద వెనుదిరుగుతుంది: పతన కోణం = పరావర్తన కోణం. పతన కిరణం, లంబం, పరావర్తన కిరణం ఒకే తలంలో ఉంటాయి.",
  "m2":"సమతల దర్పణంలో ప్రతిబింబం నిటారుగా, అదే పరిమాణంలో, వస్తువు ముందు ఎంత దూరంలో ఉందో దర్పణం వెనుక అంతే దూరంలో ({d} cm) ఉంటుంది. ఇది మిథ్యా ప్రతిబింబం: తెరపై పట్టలేం.",
  "m3":"పార్శ్వ విలోమం: దర్పణంలో మీ కుడిచేయి ఎడమచేయిలా, R అక్షరం తిరగబడినట్లు కనిపిస్తాయి. అందుకే అంబులెన్స్ ముందు ఆ పేరును తిరగబడిన అక్షరాల్లో రాస్తారు.",
  "m4":"అడగండి: మీ పూర్తి శరీరం చూడాలంటే దర్పణం ఎంత ఎత్తు ఉండాలి? (మీ ఎత్తులో సగం.)",
  "e1":"కాంతి పై నుండి ప్రవేశించి, మొదటి దర్పణాన్ని 45° వద్ద తాకి 90° కిందికి తిరుగుతుంది; గొట్టంలో {d} cm కిందికి వెళ్ళి, కింది దర్పణం వద్ద మళ్ళీ 90° తిరిగి మీ కంటిని చేరుతుంది.",
  "e2":"పెరిస్కోప్‌తో సైనికులు, జలాంతర్గామి సిబ్బంది దాక్కునే గోడల మీదుగా, నీటి పైకి చూడగలరు. కెలిడోస్కోప్ కూడా వంచిన దర్పణాలతో పునరావృతమయ్యే అందమైన ఆకృతులు చేస్తుంది.",
  "e4":"అడగండి: ఒక దర్పణం 40° కి వంగితే దృశ్యానికి ఏమవుతుంది?",
  "w1.tr":"స్వచ్ఛమైన గాజు పారదర్శకం: సుమారు {pass} % కాంతి నేరుగా దాటుతుంది, కాబట్టి దాని గుండా స్పష్టంగా కనిపిస్తుంది.",
  "w1.tl":"బటర్ కాగితం లేదా గరుకు గాజు పాక్షిక పారదర్శకం: కొంత కాంతి ({pass} %) దాటుతుంది కానీ చెదురుతుంది, కాబట్టి మసక ఆకారాలే కనిపిస్తాయి.",
  "w1.op":"చెక్క అపారదర్శకం: కాంతి దాటదు, కాబట్టి నల్లని నీడ ఏర్పడుతుంది, అవతల కనిపించదు.",
  "w2":"స్వయం ప్రకాశక వస్తువులు సొంత కాంతిని ఇస్తాయి: సూర్యుడు, కొవ్వొత్తి జ్వాల, టార్చి బల్బు. చంద్రుడు, పుస్తకం, చెట్టు వంటి వస్తువులు అవి పరావర్తనం చేసే కాంతి వల్లే కనిపిస్తాయి.",
  "w3":"ఉపయోగాలు: కిటికీలు (పారదర్శక), స్నానాల గది గాజు, దీపపు తొడుగులు (పాక్షిక పారదర్శక), గోడలు, పరదాలు (అపారదర్శక).",
  "w4":"అడగండి: చంద్రుడు స్వయం ప్రకాశకుడా? రాత్రి ఎందుకు ప్రకాశిస్తాడు?",
  "q1s":"బోర్డుపై: {h} cm వస్తువు చిన్న టార్చి నుండి {d} cm దూరంలో ఉంది; తెర టార్చి నుండి {S} cm దూరంలో ఉంది. నీడ ఎంత ఎత్తు?",
  "q1p":"బోర్డుపై: {h} cm వస్తువు సూచి రంధ్రం నుండి {d} cm దూరంలో ఉంది; తెర రంధ్రం వెనుక {B} cm. ప్రతిబింబం ఎంత ఎత్తు, నిటారా తలకిందులా?",
  "q1m":"బోర్డుపై: కిరణం సమతల దర్పణాన్ని {i}° పతన కోణంతో తాకుతుంది, ఒక వస్తువు {d} cm ముందు ఉంది. పరావర్తన కోణం, ప్రతిబింబం స్థానం కనుక్కోండి.","s1m":"వస్తువు ముందు ఎంత దూరమో ప్రతిబింబం దర్పణం వెనుక అంతే దూరం: {d} cm",
  "q1e":"బోర్డుపై: పెరిస్కోప్ దర్పణాలు 45° వద్ద, {d} cm దూరంలో ఉన్నాయి. ప్రతి దర్పణం కాంతిని ఎంత తిప్పుతుంది, వాటి మధ్య కాంతి ఎంత దూరం ప్రయాణిస్తుంది?","a1e":"ప్రతి దర్పణం వద్ద 90°; {d} cm",
  "q1w":"బోర్డుపై: పదార్థం గుండా {pass} % కాంతి దాటుతుంది. అది పారదర్శకమా, పాక్షిక పారదర్శకమా, అపారదర్శకమా?","s1w":"దాదాపు మొత్తం దాటితే పారదర్శక; కొంత, చెదిరి దాటితే పాక్షిక పారదర్శక; అసలు దాటకపోతే అపారదర్శక",
  "q2":"ఒక కిరణం సమతల దర్పణం ఉపరితలంతో {a}° కోణం చేస్తుంది. పరావర్తన కోణం ఎంత?","s2a":"కోణాలను లంబం నుండి కొలుస్తారు, అది దర్పణానికి 90° వద్ద ఉంటుంది",
  "q3":"ఒక సూచి రంధ్ర కెమెరా {L} cm పొడవు. {h} m ఎత్తైన చెట్టు {D} m దూరంలో ఉంది. దాని ప్రతిబింబం ఎంత ఎత్తు?",
  "q4":"{x} స్వయం ప్రకాశకమా కాదా?","s4a":"స్వయం ప్రకాశక వస్తువులు సొంత కాంతిని ఇస్తాయి","s4l":"ఇది సొంత కాంతిని ఇస్తుంది","s4n":"ఇది కాంతిని పరావర్తనం మాత్రమే చేస్తుంది",
  "o.sun":"సూర్యుడు","o.moon":"చంద్రుడు","o.candle":"వెలిగే కొవ్వొత్తి","o.mirror":"దర్పణం","o.bulb":"వెలిగే బల్బు","o.book":"పుస్తకం","o.firefly":"మిణుగురు పురుగు","o.table":"బల్ల",
  "c.shadow":"నీడ","c.sh":"నీడ","c.hole":"రంధ్రం","c.inv":"తలకిందులు","c.img":"ప్రతిబింబం","c.normal":"లంబం","c.lat":"ఎడమ ↔ కుడి","c.imgd":"వెనుక ప్రతిబింబం",
  "c.wall":"గోడ","c.thru":"దాటింది","c.lum":"స్వయం ప్రకాశకం","c.nonlum":"ప్రకాశకం కాదు"
 },
 ta:{
  "sw.sh1":"{h} cm உயரமுள்ள ஒரு பொம்மை டார்ச்சிலிருந்து {d} cm தொலைவில் நிற்கிறது. திரை டார்ச்சிலிருந்து {S} cm தொலைவில் உள்ளது (cm, சென்டிமீட்டர்).","sw.sh2":"ஒளி <b>நேர்க்கோடுகளில்</b> செல்கிறது. பொம்மை சிறிது ஒளியைத் தடுக்கிறது, எனவே திரையில் ஓர் இருண்ட பகுதி, அதாவது <b>நிழல்</b>, விழுகிறது.","sw.sh3":"திரை டார்ச்சிலிருந்து பொம்மையை விட {S} ÷ {d} = {ratio} மடங்கு தொலைவில் உள்ளது, எனவே நிழல் அத்தனை மடங்கு உயரமாக இருக்கும்: {h} × {S} ÷ {d} = <b>{sh} cm</b>.","sw.shNear":"பொம்மை டார்ச்சுக்கு அருகில் உள்ளது, எனவே அதன் நிழல் பொம்மையை விட மிகப் பெரியது.","sw.shFar":"பொம்மை திரைக்கு அருகில் உள்ளது, எனவே அதன் நிழல் பொம்மையை விடச் சற்றே பெரியது.","sw.shTry":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை டார்ச் பக்கம் நகர்த்தி, திரையில் சிவப்பு நிழல் பெரிதாவதைப் பாருங்கள்.","sw.ph1":"{h} cm உயரமுள்ள ஒரு பொருள் சிறிய துளையுள்ள பெட்டியிலிருந்து {d} cm தொலைவில் உள்ளது. பின்னால் உள்ள திரை துளைக்கு {B} cm பின்னே உள்ளது.","sw.ph2":"ஒளி <b>நேர்க்கோடுகளில்</b> செல்கிறது. மேலிருந்து வரும் ஒளி துளை வழியாகச் சென்று கீழே விழுகிறது, எனவே படம் <b>தலைகீழாக</b> இருக்கிறது.","sw.ph3":"படத்தின் உயரம்: {h} × {B} ÷ {d} = <b>{img} cm</b>, தலைகீழாக.","sw.phTry":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியால் பொருளை அருகில் கொண்டுவந்து, திரையில் தலைகீழ்ப் படம் பெரிதாவதைப் பாருங்கள்.","sw.mi1":"ஓர் ஒளிக்கதிர் சமதள ஆடியின் மீது படுகிறது. ஒரு பொருள் அதற்கு {d} cm முன்னால் நிற்கிறது.","sw.mi2":"<b>செங்குத்துக் கோடு</b> என்பது ஆடிக்குச் செங்கோணத்தில் உள்ள ஒரு கற்பனைக் கோடு. ஒளி செங்குத்துக் கோட்டிலிருந்து எந்தக் கோணத்தில் வந்ததோ <b>அதே கோணத்தில்</b> திரும்புகிறது.","sw.mi3s":"{i}° இல் உள்ளே வந்தது, எனவே <b>{r}°</b> இல் வெளியே செல்கிறது. நேராகப் படும் கதிர் நேராகத் திரும்புகிறது.","sw.mi3":"{i}° இல் உள்ளே வந்தது, எனவே <b>{r}°</b> இல் வெளியே செல்கிறது. சுவரில் பட்ட பந்து போல அது திரும்புகிறது.","sw.mi4":"ஆடியில் தெரியும் படம் அதற்கு <b>{d} cm பின்னால்</b> இருப்பது போலத் தெரிகிறது, பொருள் முன்னால் இருக்கும் அதே தொலைவு; இடமும் வலமும் மாறித் தெரிகின்றன.","sw.miTry":"முயன்று பாருங்கள்: கோண நகர்த்தியை நகர்த்தி, இரண்டு கோணக் குறிப்புகளும் சேர்ந்து மாறுவதைப் பாருங்கள்.","sw.pe1":"பெரிஸ்கோப் என்பது {d} cm இடைவெளியில் இரண்டு ஆடிகள் உள்ள ஒரு குழாய்; இதன் மூலம் சுவருக்கு மேலே பார்க்கலாம்.","sw.pe2":"ஒளி ஆடியிலிருந்து வந்த <b>அதே கோணத்தில்</b> திரும்புகிறது. ஒவ்வோர் ஆடியும் 45° சாய்ந்துள்ளது, எனவே ஒளி ஒரு மூலையில் திரும்புகிறது: 45° + 45° = <b>90°</b>.","sw.pe3":"ஒளி மேல் ஆடியில் 90° கீழே திரும்பி, குழாயில் {d} cm கீழே சென்று, மீண்டும் 90° திரும்பி உங்கள் கண்ணுக்குள் வருகிறது.","sw.peTry":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை மாற்றி, குழாய் நீள்வதைப் பாருங்கள்; 45° கோணங்கள் மாறாமல் இருக்கும்.","sw.wi1":"ஒரு டார்ச் {m} பொருளால் ஆன ஒரு தகட்டின் வழியாக ஒரு மரத்தின் மீது ஒளி வீசுகிறது.","sw.wi2":"<b>ஒளிபுகும்</b> பொருட்கள் ஏறக்குறைய எல்லா ஒளியையும் செல்ல விடுகின்றன (தெளிவான கண்ணாடி). <b>ஒளிகசியும்</b> பொருட்கள் சிறிது ஒளியைச் செல்ல விட்டு மங்கலாக்குகின்றன (பட்டர் பேப்பர்). <b>ஒளிபுகா</b> பொருட்கள் ஒளியைச் செல்லவே விடுவதில்லை (மரக்கட்டை).","sw.wiOp":"இங்கே {pass}% ஒளி கடக்கிறது, எனவே மரம் தெரியாது, தகடு நிழலை உண்டாக்குகிறது.","sw.wiTl":"இங்கே {pass}% ஒளி கடக்கிறது, எனவே மரத்தின் மங்கலான வடிவம் மட்டுமே தெரிகிறது.","sw.wiTr":"இங்கே {pass}% ஒளி கடக்கிறது, எனவே மரம் தெளிவாகத் தெரிகிறது.","sw.wiTry":"முயன்று பாருங்கள்: வேறொரு பொருளைத் தேர்ந்தெடுத்து \"% கடக்கிறது\" குறிப்பு மாறுவதைப் பாருங்கள்.",
  "name":"ஒளி: கதிர்கள், நிழல்கள், ஊசித்துளைக் கேமரா, சமதள ஆடிகள்",
  "fsub":"படுகோணம் i = எதிரொளிப்புக் கோணம் r, இரண்டும் செங்குத்துக் கோட்டிலிருந்து அளக்கப்படும்",
  "idea":"ஒளி நேர்க்கோட்டில் செல்கிறது. அதனால் ஒளிபுகாப் பொருள் நிழலை உண்டாக்குகிறது, ஊசித்துளைக் கேமரா தலைகீழ்ப் பிம்பம் தருகிறது, சமதள ஆடி எதிரொளிப்புக் கோணம் படுகோணத்திற்குச் சமமாக இருக்குமாறு ஒளியை எதிரொளிக்கிறது.",
  "p.d":"தொலைவு d","p.h":"பொருளின் உயரம் h","p.i":"படுகோணம் i","p.mat":"பொருள்: ஒளிபுகும் 🪟 / ஒளிகசியும் 🧻 / ஒளிபுகா 🪵",
  "ex.shadow":"🔦 டார்ச்சுடன் நிழல் பொம்மைகள்","ex.pinhole":"📷 ஊசித்துளைக் கேமரா","ex.mirror":"🪞 சமதள ஆடி: எதிரொளிப்பு விதிகள்","ex.periscope":"🔭 பெரிஸ்கோப்","ex.window":"🪟 ஒளிபுகும், ஒளிகசியும், ஒளிபுகா",
  "v.d":"பொருள் முதல் டார்ச் வரை d","v.h":"பொருளின் உயரம் h","v.S":"டார்ச் முதல் திரை வரை","v.sh":"நிழலின் உயரம்","v.dp":"பொருள் முதல் துளை வரை d","v.box":"துளை முதல் திரை வரை","v.img":"பிம்பத்தின் உயரம்",
  "v.i":"படுகோணம்","v.r":"எதிரொளிப்புக் கோணம்","v.dm":"ஆடியின் முன் பொருள்","v.im":"பிம்பம்","v.tube":"ஆடிகளுக்கு இடையே தொலைவு","v.turn":"ஒளி திரும்புகிறது","v.mat":"பொருள்","v.pass":"கடந்து செல்லும் ஒளி","v.see":"ஊடே தெரியுமா?",
  "w.inv":"தலைகீழ்","w.behind":"ஆடிக்குப் பின்னால்","w.lum":"ஒளிரும் பொருள்","w.nonlum":"ஒளிராப் பொருள்",
  "m.tr":"ஒளிபுகும்","m.tl":"ஒளிகசியும்","m.op":"ஒளிபுகா","see.tr":"ஆம், தெளிவாக","see.tl":"மங்கலான வடிவங்கள் மட்டும்","see.op":"இல்லை: நிழல் உண்டாகும்",
  "s1":"{h} cm பொருள் டார்ச்சிலிருந்து {d} cm தொலைவில், திரை {S} cm தொலைவில் உள்ளது, எனவே நிழல் {h} × {S} ÷ {d} = {sh} cm உயரம். பொருளை டார்ச்சுக்கு அருகில் கொண்டுவந்தால் நிழல் பெரிதாகும்.",
  "s2":"ஒளி நேர்க்கோட்டில் செல்கிறது. ஒளிபுகாப் பொருள் அதைத் தடுத்து இருண்ட பகுதியை விடுகிறது: அதுவே நிழல். நிழலுக்கு ஒளி மூலம், ஒளிபுகாப் பொருள், திரை தேவை.",
  "s3":"நிழல் எப்போதும் கருப்பாக இருந்து வடிவத்தின் விளிம்பை மட்டுமே காட்டும், பொருளின் நிறத்தை அல்ல. காலை, மாலையில் உங்கள் நிழல் நீளமாகவும் நண்பகலில் மிகக் குட்டையாகவும் இருக்கும்.",
  "s4":"கேளுங்கள்: இரவில் இரண்டு தெருவிளக்குகளின் கீழ் ஒரு கம்பத்திற்கு ஏன் இரண்டு நிழல்கள்?",
  "p1":"{h} cm பொருளின் மேல் முனையிலிருந்து வரும் ஒளி நேர்க்கோட்டில் துளை வழியே திரையின் கீழ்ப்பகுதிக்குச் செல்கிறது, எனவே பிம்பம் தலைகீழாகவும் {img} cm உயரமாகவும் உள்ளது ({B} cm பெட்டி, பொருள் {d} cm தொலைவு).",
  "p2":"ஊசித்துளைக் கேமரா ஒரு முனையில் சிறு துளையும் மறு முனையில் ஒளிகசியும் திரையும் கொண்ட பெட்டி. சிறிய துளை தெளிவான ஆனால் மங்கலான ஒளியுள்ள பிம்பம் தரும். நம் கண்ணும் கேமராவும் இதுபோலவே செயல்படுகின்றன.",
  "p4":"கேளுங்கள்: மரத்தின் கீழ் உள்ள வட்ட வடிவச் சூரிய ஒளிப் புள்ளிகள் ஏன் சூரியனின் சிறிய பிம்பங்கள்? (இலைகளுக்கு இடையேயான இடைவெளிகள் ஊசித்துளைகளாகச் செயல்படுகின்றன.)",
  "m1":"கதிர் செங்குத்துக் கோட்டிலிருந்து {i}° இல் ஆடியைத் தாக்கி {i}° இல் திரும்புகிறது: படுகோணம் = எதிரொளிப்புக் கோணம். படுகதிர், செங்குத்துக் கோடு, எதிரொளித்த கதிர் ஆகியவை ஒரே தளத்தில் உள்ளன.",
  "m2":"சமதள ஆடியின் பிம்பம் நேரானது, அதே அளவுடையது, பொருள் முன்னால் எவ்வளவு தொலைவில் உள்ளதோ ஆடிக்குப் பின்னால் அதே தொலைவில் ({d} cm) உள்ளது. இது மாயப் பிம்பம்: திரையில் பிடிக்க முடியாது.",
  "m3":"பக்க மாற்றம்: ஆடியில் உங்கள் வலக்கை இடக்கையாகவும், R எழுத்து திருப்பியதாகவும் தெரியும். அதனால்தான் ஆம்புலன்ஸின் முன்புறம் அதன் பெயர் திருப்பிய எழுத்துகளில் எழுதப்படுகிறது.",
  "m4":"கேளுங்கள்: உங்கள் முழு உடலைப் பார்க்க ஆடி எவ்வளவு உயரம் இருக்க வேண்டும்? (உங்கள் உயரத்தில் பாதி.)",
  "e1":"ஒளி மேலே நுழைந்து, முதல் ஆடியை 45° இல் தாக்கி 90° கீழே திரும்புகிறது; குழாயில் {d} cm கீழே சென்று, கீழ் ஆடியில் மீண்டும் 90° திரும்பி உங்கள் கண்ணை அடைகிறது.",
  "e2":"பெரிஸ்கோப் மூலம் வீரர்களும் நீர்மூழ்கிக் கப்பல் குழுவினரும் மறைந்தபடி சுவருக்கு மேலும் நீருக்கு மேலும் பார்க்கலாம். கலைடாஸ்கோப்பும் சாய்ந்த ஆடிகளால் மீண்டும் மீண்டும் வரும் அழகிய வடிவங்களை உண்டாக்குகிறது.",
  "e4":"கேளுங்கள்: ஓர் ஆடி 40° க்குச் சாய்ந்தால் காட்சிக்கு என்ன ஆகும்?",
  "w1.tr":"தெளிவான கண்ணாடி ஒளிபுகும் பொருள்: சுமார் {pass} % ஒளி நேராகக் கடக்கிறது, எனவே அதன் ஊடே தெளிவாகத் தெரியும்.",
  "w1.tl":"வெண்ணெய்த்தாள் அல்லது சொரசொரப்பான கண்ணாடி ஒளிகசியும் பொருள்: சிறிது ஒளி ({pass} %) கடக்கிறது, ஆனால் சிதறுகிறது, எனவே மங்கலான வடிவங்களே தெரியும்.",
  "w1.op":"மரம் ஒளிபுகாப் பொருள்: ஒளி கடப்பதில்லை, எனவே கருப்பு நிழல் உண்டாகிறது, ஊடே தெரியாது.",
  "w2":"ஒளிரும் பொருள்கள் தாமே ஒளி தருகின்றன: சூரியன், மெழுகுவர்த்திச் சுடர், டார்ச் விளக்கு. நிலவு, புத்தகம், மரம் போன்ற ஒளிராப் பொருள்கள் அவை எதிரொளிக்கும் ஒளியால் மட்டுமே தெரிகின்றன.",
  "w3":"பயன்கள்: சன்னல்கள் (ஒளிபுகும்), குளியலறைக் கண்ணாடி, விளக்கு மூடிகள் (ஒளிகசியும்), சுவர்கள், திரைச்சீலைகள் (ஒளிபுகா).",
  "w4":"கேளுங்கள்: நிலவு ஒளிரும் பொருளா? இரவில் அது ஏன் ஒளிர்கிறது?",
  "q1s":"பலகையில்: {h} cm பொருள் சிறிய டார்ச்சிலிருந்து {d} cm தொலைவில் உள்ளது; திரை டார்ச்சிலிருந்து {S} cm தொலைவில் உள்ளது. நிழலின் உயரம் என்ன?",
  "q1p":"பலகையில்: {h} cm பொருள் ஊசித்துளையிலிருந்து {d} cm தொலைவில் உள்ளது; திரை துளைக்குப் பின்னால் {B} cm. பிம்பத்தின் உயரம் என்ன, நேரானதா தலைகீழா?",
  "q1m":"பலகையில்: ஒரு கதிர் சமதள ஆடியை {i}° படுகோணத்தில் தாக்குகிறது, ஒரு பொருள் {d} cm முன்னால் உள்ளது. எதிரொளிப்புக் கோணத்தையும் பிம்பத்தின் இடத்தையும் காண்க.","s1m":"பொருள் முன்னால் உள்ள அதே தொலைவில் பிம்பம் ஆடிக்குப் பின்னால்: {d} cm",
  "q1e":"பலகையில்: பெரிஸ்கோப்பின் ஆடிகள் 45° இல், {d} cm இடைவெளியில் உள்ளன. ஒவ்வோர் ஆடியும் ஒளியை எவ்வளவு திருப்புகிறது, அவற்றுக்கு இடையே ஒளி எவ்வளவு தொலைவு செல்கிறது?","a1e":"ஒவ்வோர் ஆடியிலும் 90°; {d} cm",
  "q1w":"பலகையில்: பொருளின் வழியே {pass} % ஒளி கடக்கிறது. அது ஒளிபுகுமா, ஒளிகசியுமா, ஒளிபுகாதா?","s1w":"பெரும்பாலான ஒளி கடந்தால் ஒளிபுகும்; சிறிது, சிதறிக் கடந்தால் ஒளிகசியும்; எதுவும் கடக்காவிட்டால் ஒளிபுகா",
  "q2":"ஒரு கதிர் சமதள ஆடியின் பரப்புடன் {a}° கோணம் உண்டாக்குகிறது. எதிரொளிப்புக் கோணம் என்ன?","s2a":"கோணங்கள் செங்குத்துக் கோட்டிலிருந்து அளக்கப்படும், அது ஆடிக்கு 90° இல் உள்ளது",
  "q3":"ஓர் ஊசித்துளைக் கேமரா {L} cm நீளம். {h} m உயர மரம் {D} m தொலைவில் உள்ளது. அதன் பிம்பத்தின் உயரம் என்ன?",
  "q4":"{x} ஒளிரும் பொருளா, ஒளிராப் பொருளா?","s4a":"ஒளிரும் பொருள்கள் தாமே ஒளியை உண்டாக்குகின்றன","s4l":"இது தானே ஒளி உண்டாக்குகிறது","s4n":"இது ஒளியை எதிரொளிக்க மட்டுமே செய்கிறது",
  "o.sun":"சூரியன்","o.moon":"நிலவு","o.candle":"எரியும் மெழுகுவர்த்தி","o.mirror":"ஆடி","o.bulb":"எரியும் விளக்கு","o.book":"புத்தகம்","o.firefly":"மின்மினிப் பூச்சி","o.table":"மேசை",
  "c.shadow":"நிழல்","c.sh":"நிழல்","c.hole":"துளை","c.inv":"தலைகீழ்","c.img":"பிம்பம்","c.normal":"செங்குத்துக் கோடு","c.lat":"இடம் ↔ வலம்","c.imgd":"பின்னால் பிம்பம்",
  "c.wall":"சுவர்","c.thru":"கடக்கிறது","c.lum":"ஒளிரும்","c.nonlum":"ஒளிரா"
 },
 kn:{
  "sw.sh1":"{h} cm ಎತ್ತರದ ಒಂದು ಗೊಂಬೆ ಟಾರ್ಚಿನಿಂದ {d} cm ದೂರದಲ್ಲಿ ನಿಂತಿದೆ. ಪರದೆ ಟಾರ್ಚಿನಿಂದ {S} cm ದೂರದಲ್ಲಿದೆ (cm, ಸೆಂಟಿಮೀಟರ್).","sw.sh2":"ಬೆಳಕು <b>ನೇರ ರೇಖೆಗಳಲ್ಲಿ</b> ಚಲಿಸುತ್ತದೆ. ಗೊಂಬೆ ಸ್ವಲ್ಪ ಬೆಳಕನ್ನು ತಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪರದೆಯ ಮೇಲೆ ಒಂದು ಕಪ್ಪು ತೇಪೆ, ಅಂದರೆ <b>ನೆರಳು</b>, ಬೀಳುತ್ತದೆ.","sw.sh3":"ಪರದೆ ಟಾರ್ಚಿನಿಂದ ಗೊಂಬೆಗಿಂತ {S} ÷ {d} = {ratio} ಪಟ್ಟು ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ನೆರಳು ಅಷ್ಟು ಪಟ್ಟು ಎತ್ತರವಾಗಿದೆ: {h} × {S} ÷ {d} = <b>{sh} cm</b>.","sw.shNear":"ಗೊಂಬೆ ಟಾರ್ಚಿಗೆ ಹತ್ತಿರವಿದೆ, ಆದ್ದರಿಂದ ಅದರ ನೆರಳು ಗೊಂಬೆಗಿಂತ ತುಂಬಾ ದೊಡ್ಡದು.","sw.shFar":"ಗೊಂಬೆ ಪರದೆಗೆ ಹತ್ತಿರವಿದೆ, ಆದ್ದರಿಂದ ಅದರ ನೆರಳು ಗೊಂಬೆಗಿಂತ ಸ್ವಲ್ಪವೇ ದೊಡ್ಡದು.","sw.shTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಟಾರ್ಚಿನ ಕಡೆಗೆ ಸರಿಸಿ ಪರದೆಯ ಮೇಲಿನ ಕೆಂಪು ನೆರಳು ದೊಡ್ಡದಾಗುವುದನ್ನು ನೋಡಿ.","sw.ph1":"{h} cm ಎತ್ತರದ ಒಂದು ವಸ್ತು ಸಣ್ಣ ರಂಧ್ರವಿರುವ ಪೆಟ್ಟಿಗೆಯಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ. ಹಿಂದಿನ ಪರದೆ ರಂಧ್ರದಿಂದ {B} cm ಹಿಂದೆ ಇದೆ.","sw.ph2":"ಬೆಳಕು <b>ನೇರ ರೇಖೆಗಳಲ್ಲಿ</b> ಚಲಿಸುತ್ತದೆ. ಮೇಲಿನಿಂದ ಬರುವ ಬೆಳಕು ರಂಧ್ರದ ಮೂಲಕ ಹೋಗಿ ಕೆಳಗೆ ಬೀಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಚಿತ್ರ <b>ತಲೆಕೆಳಗಾಗಿ</b> ಮೂಡುತ್ತದೆ.","sw.ph3":"ಚಿತ್ರದ ಎತ್ತರ: {h} × {B} ÷ {d} = <b>{img} cm</b>, ತಲೆಕೆಳಗಾಗಿ.","sw.phTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್‌ನಿಂದ ವಸ್ತುವನ್ನು ಹತ್ತಿರ ತಂದು ಪರದೆಯ ಮೇಲಿನ ತಲೆಕೆಳಗಾದ ಚಿತ್ರ ದೊಡ್ಡದಾಗುವುದನ್ನು ನೋಡಿ.","sw.mi1":"ಒಂದು ಬೆಳಕಿನ ಕಿರಣ ಸಮತಲ ದರ್ಪಣಕ್ಕೆ ತಾಗುತ್ತದೆ. ಒಂದು ವಸ್ತು ಅದರ {d} cm ಮುಂದೆ ನಿಂತಿದೆ.","sw.mi2":"<b>ಲಂಬ</b> ಎಂದರೆ ದರ್ಪಣಕ್ಕೆ ಲಂಬ ಕೋನದಲ್ಲಿರುವ ಒಂದು ಕಾಲ್ಪನಿಕ ರೇಖೆ. ಬೆಳಕು ಲಂಬದಿಂದ ಯಾವ ಕೋನದಲ್ಲಿ ಬಂತೋ <b>ಅದೇ ಕೋನದಲ್ಲಿ</b> ಹಿಂದಿರುಗುತ್ತದೆ.","sw.mi3s":"{i}° ನಲ್ಲಿ ಒಳಗೆ ಬಂತು, ಆದ್ದರಿಂದ <b>{r}°</b> ನಲ್ಲಿ ಹೊರಗೆ ಹೋಗುತ್ತದೆ. ನೇರವಾಗಿ ತಾಗುವ ಕಿರಣ ನೇರವಾಗಿ ಹಿಂದಿರುಗುತ್ತದೆ.","sw.mi3":"{i}° ನಲ್ಲಿ ಒಳಗೆ ಬಂತು, ಆದ್ದರಿಂದ <b>{r}°</b> ನಲ್ಲಿ ಹೊರಗೆ ಹೋಗುತ್ತದೆ. ಗೋಡೆಗೆ ತಾಗಿದ ಚೆಂಡಿನಂತೆ ಅದು ಹಿಂದಿರುಗುತ್ತದೆ.","sw.mi4":"ದರ್ಪಣದಲ್ಲಿನ ಚಿತ್ರ ಅದರ <b>{d} cm ಹಿಂದೆ</b> ಇರುವಂತೆ ಕಾಣುತ್ತದೆ, ವಸ್ತು ಮುಂದೆ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆಯೋ ಅಷ್ಟೇ; ಎಡ ಬಲ ಅದಲುಬದಲಾಗಿ ಕಾಣುತ್ತವೆ.","sw.miTry":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಸರಿಸಿ ಎರಡೂ ಕೋನದ ಲೇಬಲ್‌ಗಳು ಒಟ್ಟಿಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.pe1":"ಪೆರಿಸ್ಕೋಪ್ ಎಂದರೆ {d} cm ಅಂತರದಲ್ಲಿ ಎರಡು ದರ್ಪಣಗಳಿರುವ ಒಂದು ಕೊಳವೆ; ಇದರಿಂದ ಗೋಡೆಯ ಮೇಲಿನಿಂದ ನೋಡಬಹುದು.","sw.pe2":"ಬೆಳಕು ದರ್ಪಣದಿಂದ ಬಂದ <b>ಅದೇ ಕೋನದಲ್ಲಿ</b> ಹಿಂದಿರುಗುತ್ತದೆ. ಪ್ರತಿ ದರ್ಪಣ 45° ಓರೆಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಬೆಳಕು ಮೂಲೆ ತಿರುಗುತ್ತದೆ: 45° + 45° = <b>90°</b>.","sw.pe3":"ಬೆಳಕು ಮೇಲಿನ ದರ್ಪಣದಲ್ಲಿ 90° ಕೆಳಗೆ ತಿರುಗಿ, ಕೊಳವೆಯಲ್ಲಿ {d} cm ಕೆಳಗೆ ಹೋಗಿ, ಮತ್ತೆ 90° ತಿರುಗಿ ನಿಮ್ಮ ಕಣ್ಣಿಗೆ ಬರುತ್ತದೆ.","sw.peTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ ಕೊಳವೆ ಉದ್ದವಾಗುವುದನ್ನು ನೋಡಿ; 45° ಕೋನಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ.","sw.wi1":"ಒಂದು ಟಾರ್ಚ್ {m} ವಸ್ತುವಿನ ಒಂದು ಹಾಳೆಯ ಮೂಲಕ ಒಂದು ಮರದ ಮೇಲೆ ಬೆಳಕು ಬೀರುತ್ತದೆ.","sw.wi2":"<b>ಪಾರದರ್ಶಕ</b> ವಸ್ತುಗಳು ಬಹುತೇಕ ಎಲ್ಲ ಬೆಳಕನ್ನು ದಾಟಲು ಬಿಡುತ್ತವೆ (ಸ್ವಚ್ಛ ಗಾಜು). <b>ಅರೆಪಾರದರ್ಶಕ</b> ವಸ್ತುಗಳು ಸ್ವಲ್ಪ ಬೆಳಕನ್ನು ಬಿಡುತ್ತವೆ ಆದರೆ ಮಸುಕಾಗಿಸುತ್ತವೆ (ಬಟರ್ ಪೇಪರ್). <b>ಅಪಾರದರ್ಶಕ</b> ವಸ್ತುಗಳು ಬೆಳಕನ್ನು ಬಿಡುವುದೇ ಇಲ್ಲ (ಮರ).","sw.wiOp":"ಇಲ್ಲಿ {pass}% ಬೆಳಕು ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಮರ ಕಾಣುವುದಿಲ್ಲ, ಹಾಳೆ ನೆರಳು ಉಂಟುಮಾಡುತ್ತದೆ.","sw.wiTl":"ಇಲ್ಲಿ {pass}% ಬೆಳಕು ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಮರದ ಮಸುಕಾದ ಆಕಾರ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.","sw.wiTr":"ಇಲ್ಲಿ {pass}% ಬೆಳಕು ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಮರ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ.","sw.wiTry":"ಪ್ರಯತ್ನಿಸಿ: ಬೇರೆ ವಸ್ತುವನ್ನು ಆರಿಸಿ \"% ದಾಟಿದೆ\" ಲೇಬಲ್ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಬೆಳಕು: ಕಿರಣಗಳು, ನೆರಳುಗಳು, ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ, ಸಮತಲ ದರ್ಪಣಗಳು",
  "fsub":"ಪತನ ಕೋನ i = ಪ್ರತಿಫಲನ ಕೋನ r, ಎರಡನ್ನೂ ಲಂಬದಿಂದ ಅಳೆಯಲಾಗುತ್ತದೆ",
  "idea":"ಬೆಳಕು ನೇರ ರೇಖೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದಕ್ಕೇ ಅಪಾರದರ್ಶಕ ವಸ್ತು ನೆರಳು ಉಂಟುಮಾಡುತ್ತದೆ, ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ ತಲೆಕೆಳಗಾದ ಪ್ರತಿಬಿಂಬ ನೀಡುತ್ತದೆ, ಸಮತಲ ದರ್ಪಣ ಪ್ರತಿಫಲನ ಕೋನ ಪತನ ಕೋನಕ್ಕೆ ಸಮವಾಗುವಂತೆ ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "p.d":"ದೂರ d","p.h":"ವಸ್ತುವಿನ ಎತ್ತರ h","p.i":"ಪತನ ಕೋನ i","p.mat":"ವಸ್ತು: ಪಾರದರ್ಶಕ 🪟 / ಅರೆಪಾರದರ್ಶಕ 🧻 / ಅಪಾರದರ್ಶಕ 🪵",
  "ex.shadow":"🔦 ಟಾರ್ಚಿನಿಂದ ನೆರಳಿನ ಆಟ","ex.pinhole":"📷 ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ","ex.mirror":"🪞 ಸಮತಲ ದರ್ಪಣ: ಪ್ರತಿಫಲನದ ನಿಯಮಗಳು","ex.periscope":"🔭 ಪೆರಿಸ್ಕೋಪ್","ex.window":"🪟 ಪಾರದರ್ಶಕ, ಅರೆಪಾರದರ್ಶಕ, ಅಪಾರದರ್ಶಕ",
  "v.d":"ವಸ್ತುವಿನಿಂದ ಟಾರ್ಚ್ d","v.h":"ವಸ್ತುವಿನ ಎತ್ತರ h","v.S":"ಟಾರ್ಚಿನಿಂದ ಪರದೆ","v.sh":"ನೆರಳಿನ ಎತ್ತರ","v.dp":"ವಸ್ತುವಿನಿಂದ ರಂಧ್ರ d","v.box":"ರಂಧ್ರದಿಂದ ಪರದೆ","v.img":"ಪ್ರತಿಬಿಂಬದ ಎತ್ತರ",
  "v.i":"ಪತನ ಕೋನ","v.r":"ಪ್ರತಿಫಲನ ಕೋನ","v.dm":"ದರ್ಪಣದ ಮುಂದೆ ವಸ್ತು","v.im":"ಪ್ರತಿಬಿಂಬ","v.tube":"ದರ್ಪಣಗಳ ನಡುವಿನ ದೂರ","v.turn":"ಬೆಳಕು ತಿರುಗುತ್ತದೆ","v.mat":"ವಸ್ತು","v.pass":"ದಾಟುವ ಬೆಳಕು","v.see":"ಆಚೆ ಕಾಣುತ್ತದೆಯೇ?",
  "w.inv":"ತಲೆಕೆಳಗು","w.behind":"ದರ್ಪಣದ ಹಿಂದೆ","w.lum":"ಸ್ವಯಂ ಪ್ರಕಾಶಕ","w.nonlum":"ಸ್ವಯಂ ಪ್ರಕಾಶಕವಲ್ಲ",
  "m.tr":"ಪಾರದರ್ಶಕ","m.tl":"ಅರೆಪಾರದರ್ಶಕ","m.op":"ಅಪಾರದರ್ಶಕ","see.tr":"ಹೌದು, ಸ್ಪಷ್ಟವಾಗಿ","see.tl":"ಮಸುಕಾದ ಆಕಾರಗಳು ಮಾತ್ರ","see.op":"ಇಲ್ಲ: ನೆರಳು ಉಂಟಾಗುತ್ತದೆ",
  "s1":"{h} cm ವಸ್ತು ಟಾರ್ಚಿನಿಂದ {d} cm ದೂರದಲ್ಲಿ, ಪರದೆ {S} cm ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ನೆರಳು {h} × {S} ÷ {d} = {sh} cm ಎತ್ತರ. ವಸ್ತುವನ್ನು ಟಾರ್ಚಿಗೆ ಹತ್ತಿರ ತಂದರೆ ನೆರಳು ದೊಡ್ಡದಾಗುತ್ತದೆ.",
  "s2":"ಬೆಳಕು ನೇರ ರೇಖೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅಪಾರದರ್ಶಕ ವಸ್ತು ಅದನ್ನು ತಡೆದು ಕತ್ತಲ ಪ್ರದೇಶ ಬಿಡುತ್ತದೆ: ಅದೇ ನೆರಳು. ನೆರಳಿಗೆ ಬೆಳಕಿನ ಆಕರ, ಅಪಾರದರ್ಶಕ ವಸ್ತು ಮತ್ತು ಪರದೆ ಬೇಕು.",
  "s3":"ನೆರಳು ಯಾವಾಗಲೂ ಕಪ್ಪಾಗಿದ್ದು ಆಕಾರದ ಅಂಚನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ, ವಸ್ತುವಿನ ಬಣ್ಣವನ್ನಲ್ಲ. ಬೆಳಿಗ್ಗೆ, ಸಂಜೆ ನಿಮ್ಮ ನೆರಳು ಉದ್ದ, ಮಧ್ಯಾಹ್ನ ಅತಿ ಚಿಕ್ಕದು.",
  "s4":"ಕೇಳಿ: ರಾತ್ರಿ ಎರಡು ಬೀದಿ ದೀಪಗಳ ಕೆಳಗೆ ಕಂಬಕ್ಕೆ ಎರಡು ನೆರಳುಗಳು ಏಕೆ?",
  "p1":"{h} cm ವಸ್ತುವಿನ ಮೇಲ್ತುದಿಯ ಬೆಳಕು ನೇರ ರೇಖೆಯಲ್ಲಿ ರಂಧ್ರದ ಮೂಲಕ ಪರದೆಯ ಕೆಳಭಾಗಕ್ಕೆ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಬಿಂಬ ತಲೆಕೆಳಗಾಗಿ {img} cm ಎತ್ತರವಿದೆ ({B} cm ಪೆಟ್ಟಿಗೆ, ವಸ್ತು {d} cm ದೂರ).",
  "p2":"ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ ಒಂದು ತುದಿಯಲ್ಲಿ ಚಿಕ್ಕ ರಂಧ್ರ, ಇನ್ನೊಂದು ತುದಿಯಲ್ಲಿ ಅರೆಪಾರದರ್ಶಕ ಪರದೆ ಇರುವ ಪೆಟ್ಟಿಗೆ. ಚಿಕ್ಕ ರಂಧ್ರ ಸ್ಪಷ್ಟ ಆದರೆ ಮಂದ ಪ್ರತಿಬಿಂಬ ನೀಡುತ್ತದೆ. ನಮ್ಮ ಕಣ್ಣು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಕೂಡ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "p4":"ಕೇಳಿ: ಮರದ ಕೆಳಗಿನ ದುಂಡು ಬಿಸಿಲಿನ ಚುಕ್ಕೆಗಳು ಸೂರ್ಯನ ಚಿಕ್ಕ ಪ್ರತಿಬಿಂಬಗಳು ಏಕೆ? (ಎಲೆಗಳ ನಡುವಿನ ಸಂದುಗಳು ಸೂಜಿರಂಧ್ರಗಳಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.)",
  "m1":"ಕಿರಣ ಲಂಬದಿಂದ {i}° ನಲ್ಲಿ ದರ್ಪಣವನ್ನು ತಾಕಿ {i}° ನಲ್ಲಿ ಮರಳುತ್ತದೆ: ಪತನ ಕೋನ = ಪ್ರತಿಫಲನ ಕೋನ. ಪತನ ಕಿರಣ, ಲಂಬ ಮತ್ತು ಪ್ರತಿಫಲಿತ ಕಿರಣ ಒಂದೇ ಸಮತಲದಲ್ಲಿವೆ.",
  "m2":"ಸಮತಲ ದರ್ಪಣದ ಪ್ರತಿಬಿಂಬ ನೇರ, ಅದೇ ಗಾತ್ರ, ವಸ್ತು ಮುಂದೆ ಎಷ್ಟು ದೂರವಿದೆಯೋ ದರ್ಪಣದ ಹಿಂದೆ ಅಷ್ಟೇ ದೂರದಲ್ಲಿ ({d} cm) ಇರುತ್ತದೆ. ಇದು ಮಿಥ್ಯಾ ಪ್ರತಿಬಿಂಬ: ಪರದೆಯ ಮೇಲೆ ಹಿಡಿಯಲಾಗದು.",
  "m3":"ಪಾರ್ಶ್ವ ವಿಪರ್ಯಯ: ದರ್ಪಣದಲ್ಲಿ ನಿಮ್ಮ ಬಲಗೈ ಎಡಗೈಯಂತೆ, R ಅಕ್ಷರ ತಿರುಗಿದಂತೆ ಕಾಣುತ್ತದೆ. ಅದಕ್ಕೇ ಆಂಬುಲೆನ್ಸ್‌ನ ಮುಂದೆ ಅದರ ಹೆಸರನ್ನು ತಿರುಗಿದ ಅಕ್ಷರಗಳಲ್ಲಿ ಬರೆದಿರುತ್ತಾರೆ.",
  "m4":"ಕೇಳಿ: ನಿಮ್ಮ ಪೂರ್ಣ ದೇಹ ನೋಡಲು ದರ್ಪಣ ಎಷ್ಟು ಎತ್ತರವಿರಬೇಕು? (ನಿಮ್ಮ ಎತ್ತರದ ಅರ್ಧ.)",
  "e1":"ಬೆಳಕು ಮೇಲಿನಿಂದ ಪ್ರವೇಶಿಸಿ, ಮೊದಲ ದರ್ಪಣವನ್ನು 45° ನಲ್ಲಿ ತಾಕಿ 90° ಕೆಳಗೆ ತಿರುಗುತ್ತದೆ; ಕೊಳವೆಯಲ್ಲಿ {d} cm ಕೆಳಗೆ ಸಾಗಿ, ಕೆಳಗಿನ ದರ್ಪಣದಲ್ಲಿ ಮತ್ತೆ 90° ತಿರುಗಿ ನಿಮ್ಮ ಕಣ್ಣಿಗೆ ಬರುತ್ತದೆ.",
  "e2":"ಪೆರಿಸ್ಕೋಪ್‌ನಿಂದ ಸೈನಿಕರು ಮತ್ತು ಜಲಾಂತರ್ಗಾಮಿ ಸಿಬ್ಬಂದಿ ಅಡಗಿಕೊಂಡೇ ಗೋಡೆಯ ಮೇಲೆ, ನೀರಿನ ಮೇಲೆ ನೋಡಬಹುದು. ಕೆಲಿಡೋಸ್ಕೋಪ್ ಕೂಡ ಓರೆ ದರ್ಪಣಗಳಿಂದ ಪುನರಾವರ್ತಿಸುವ ಸುಂದರ ವಿನ್ಯಾಸಗಳನ್ನು ಮಾಡುತ್ತದೆ.",
  "e4":"ಕೇಳಿ: ಒಂದು ದರ್ಪಣ 40° ಗೆ ಬಾಗಿದರೆ ನೋಟಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "w1.tr":"ಸ್ವಚ್ಛ ಗಾಜು ಪಾರದರ್ಶಕ: ಸುಮಾರು {pass} % ಬೆಳಕು ನೇರವಾಗಿ ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಮೂಲಕ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ.",
  "w1.tl":"ಬೆಣ್ಣೆ ಕಾಗದ ಅಥವಾ ಒರಟು ಗಾಜು ಅರೆಪಾರದರ್ಶಕ: ಸ್ವಲ್ಪ ಬೆಳಕು ({pass} %) ದಾಟುತ್ತದೆ ಆದರೆ ಚದುರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಸುಕಾದ ಆಕಾರಗಳು ಮಾತ್ರ ಕಾಣುತ್ತವೆ.",
  "w1.op":"ಮರ ಅಪಾರದರ್ಶಕ: ಬೆಳಕು ದಾಟುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಪ್ಪು ನೆರಳು ಉಂಟಾಗುತ್ತದೆ, ಆಚೆ ಕಾಣುವುದಿಲ್ಲ.",
  "w2":"ಸ್ವಯಂ ಪ್ರಕಾಶಕ ವಸ್ತುಗಳು ತಮ್ಮದೇ ಬೆಳಕು ನೀಡುತ್ತವೆ: ಸೂರ್ಯ, ಮೇಣದಬತ್ತಿಯ ಜ್ವಾಲೆ, ಟಾರ್ಚಿನ ಬಲ್ಬ್. ಚಂದ್ರ, ಪುಸ್ತಕ, ಮರದಂತಹ ವಸ್ತುಗಳು ಅವು ಪ್ರತಿಫಲಿಸುವ ಬೆಳಕಿನಿಂದ ಮಾತ್ರ ಕಾಣುತ್ತವೆ.",
  "w3":"ಉಪಯೋಗಗಳು: ಕಿಟಕಿಗಳು (ಪಾರದರ್ಶಕ), ಸ್ನಾನಗೃಹದ ಗಾಜು ಮತ್ತು ದೀಪದ ಕವಚಗಳು (ಅರೆಪಾರದರ್ಶಕ), ಗೋಡೆಗಳು ಮತ್ತು ಪರದೆಗಳು (ಅಪಾರದರ್ಶಕ).",
  "w4":"ಕೇಳಿ: ಚಂದ್ರ ಸ್ವಯಂ ಪ್ರಕಾಶಕನೇ? ರಾತ್ರಿ ಏಕೆ ಹೊಳೆಯುತ್ತಾನೆ?",
  "q1s":"ಫಲಕದಲ್ಲಿ: {h} cm ವಸ್ತು ಚಿಕ್ಕ ಟಾರ್ಚಿನಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ; ಪರದೆ ಟಾರ್ಚಿನಿಂದ {S} cm ದೂರದಲ್ಲಿದೆ. ನೆರಳು ಎಷ್ಟು ಎತ್ತರ?",
  "q1p":"ಫಲಕದಲ್ಲಿ: {h} cm ವಸ್ತು ಸೂಜಿರಂಧ್ರದಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ; ಪರದೆ ರಂಧ್ರದ ಹಿಂದೆ {B} cm. ಪ್ರತಿಬಿಂಬ ಎಷ್ಟು ಎತ್ತರ, ನೇರವೇ ತಲೆಕೆಳಗೇ?",
  "q1m":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕಿರಣ ಸಮತಲ ದರ್ಪಣವನ್ನು {i}° ಪತನ ಕೋನದಲ್ಲಿ ತಾಕುತ್ತದೆ, ಒಂದು ವಸ್ತು {d} cm ಮುಂದೆ ಇದೆ. ಪ್ರತಿಫಲನ ಕೋನ ಮತ್ತು ಪ್ರತಿಬಿಂಬದ ಸ್ಥಾನ ಕಂಡುಹಿಡಿಯಿರಿ.","s1m":"ವಸ್ತು ಮುಂದೆ ಎಷ್ಟು ದೂರವೋ ಪ್ರತಿಬಿಂಬ ದರ್ಪಣದ ಹಿಂದೆ ಅಷ್ಟೇ ದೂರ: {d} cm",
  "q1e":"ಫಲಕದಲ್ಲಿ: ಪೆರಿಸ್ಕೋಪಿನ ದರ್ಪಣಗಳು 45° ನಲ್ಲಿ, {d} cm ದೂರದಲ್ಲಿವೆ. ಪ್ರತಿ ದರ್ಪಣ ಬೆಳಕನ್ನು ಎಷ್ಟು ತಿರುಗಿಸುತ್ತದೆ, ಅವುಗಳ ನಡುವೆ ಬೆಳಕು ಎಷ್ಟು ದೂರ ಸಾಗುತ್ತದೆ?","a1e":"ಪ್ರತಿ ದರ್ಪಣದಲ್ಲಿ 90°; {d} cm",
  "q1w":"ಫಲಕದಲ್ಲಿ: ವಸ್ತುವಿನ ಮೂಲಕ {pass} % ಬೆಳಕು ದಾಟುತ್ತದೆ. ಅದು ಪಾರದರ್ಶಕವೇ, ಅರೆಪಾರದರ್ಶಕವೇ, ಅಪಾರದರ್ಶಕವೇ?","s1w":"ಬಹುತೇಕ ಬೆಳಕು ದಾಟಿದರೆ ಪಾರದರ್ಶಕ; ಸ್ವಲ್ಪ, ಚದುರಿ ದಾಟಿದರೆ ಅರೆಪಾರದರ್ಶಕ; ಏನೂ ದಾಟದಿದ್ದರೆ ಅಪಾರದರ್ಶಕ",
  "q2":"ಒಂದು ಕಿರಣ ಸಮತಲ ದರ್ಪಣದ ಮೇಲ್ಮೈಯೊಂದಿಗೆ {a}° ಕೋನ ಮಾಡುತ್ತದೆ. ಪ್ರತಿಫಲನ ಕೋನ ಎಷ್ಟು?","s2a":"ಕೋನಗಳನ್ನು ಲಂಬದಿಂದ ಅಳೆಯಲಾಗುತ್ತದೆ, ಅದು ದರ್ಪಣಕ್ಕೆ 90° ನಲ್ಲಿದೆ",
  "q3":"ಒಂದು ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ {L} cm ಉದ್ದ. {h} m ಎತ್ತರದ ಮರ {D} m ದೂರದಲ್ಲಿದೆ. ಅದರ ಪ್ರತಿಬಿಂಬ ಎಷ್ಟು ಎತ್ತರ?",
  "q4":"{x} ಸ್ವಯಂ ಪ್ರಕಾಶಕವೇ ಅಲ್ಲವೇ?","s4a":"ಸ್ವಯಂ ಪ್ರಕಾಶಕ ವಸ್ತುಗಳು ತಮ್ಮದೇ ಬೆಳಕನ್ನು ಉಂಟುಮಾಡುತ್ತವೆ","s4l":"ಇದು ತನ್ನದೇ ಬೆಳಕು ಉಂಟುಮಾಡುತ್ತದೆ","s4n":"ಇದು ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ ಮಾತ್ರ",
  "o.sun":"ಸೂರ್ಯ","o.moon":"ಚಂದ್ರ","o.candle":"ಉರಿಯುವ ಮೇಣದಬತ್ತಿ","o.mirror":"ದರ್ಪಣ","o.bulb":"ಉರಿಯುವ ಬಲ್ಬ್","o.book":"ಪುಸ್ತಕ","o.firefly":"ಮಿಂಚುಹುಳು","o.table":"ಮೇಜು",
  "c.shadow":"ನೆರಳು","c.sh":"ನೆರಳು","c.hole":"ರಂಧ್ರ","c.inv":"ತಲೆಕೆಳಗು","c.img":"ಪ್ರತಿಬಿಂಬ","c.normal":"ಲಂಬ","c.lat":"ಎಡ ↔ ಬಲ","c.imgd":"ಹಿಂದೆ ಪ್ರತಿಬಿಂಬ",
  "c.wall":"ಗೋಡೆ","c.thru":"ದಾಟಿದೆ","c.lum":"ಸ್ವಯಂ ಪ್ರಕಾಶಕ","c.nonlum":"ಪ್ರಕಾಶಕವಲ್ಲ"
 }
},
kw:{
  en:{law:["shadow puppet","shadow of","pinhole camera","plane mirror","laws of reflection","lateral inversion","periscope","kaleidoscope","transparent, translucent","translucent or opaque","luminous and non-luminous","light travels in a straight line"],
    ex:{shadow:["shadow puppet","shadow of"],pinhole:["pinhole camera","upside down image"],mirror:["plane mirror","laws of reflection","angle of incidence"],periscope:["periscope","kaleidoscope"],window:["transparent, translucent","translucent or opaque","butter paper","frosted glass"]},
    param:{d:["distance"],h:["height"],i:["angle"]},
    lrb:["shadow puppet","pinhole camera","plane mirror","laws of reflection","lateral inversion","periscope","kaleidoscope","translucent or opaque","transparent, translucent","luminous and non-luminous"],
    mtr:["transparent","clear glass"],mtl:["translucent","butter paper","frosted"],mop:["opaque","wood"]},
  es:{law:["sombras chinescas","cámara estenopeica","cámara oscura","espejo plano","leyes de la reflexión","inversión lateral","periscopio","caleidoscopio","translúcido u opaco"],
    ex:{shadow:["sombras chinescas","sombra de"],pinhole:["cámara estenopeica","cámara oscura"],mirror:["espejo plano","leyes de la reflexión"],periscope:["periscopio","caleidoscopio"],window:["translúcido u opaco","papel encerado"]},
    param:{d:["distancia"],h:["altura"],i:["ángulo"]},
    lrb:["sombras chinescas","cámara estenopeica","cámara oscura","espejo plano","leyes de la reflexión","inversión lateral","periscopio","translúcido u opaco"],
    mtr:["transparente"],mtl:["translúcido","papel encerado","esmerilado"],mop:["opaco","madera"]},
  hi:{law:["छाया का खेल","छाया बनना","पिनहोल कैमरा","समतल दर्पण","परावर्तन के नियम","पार्श्व परिवर्तन","परिदर्शी","बहुरूपदर्शक","पारभासी या अपारदर्शी"],
    ex:{shadow:["छाया का खेल","की छाया"],pinhole:["पिनहोल कैमरा"],mirror:["समतल दर्पण","परावर्तन के नियम"],periscope:["परिदर्शी","बहुरूपदर्शक"],window:["पारभासी या अपारदर्शी","बटर पेपर"]},
    param:{d:["दूरी"],h:["ऊँचाई"],i:["कोण"]},
    lrb:["छाया का खेल","पिनहोल कैमरा","समतल दर्पण","परावर्तन के नियम","पार्श्व परिवर्तन","परिदर्शी","पारभासी या अपारदर्शी"],
    mtr:["पारदर्शी"],mtl:["पारभासी","बटर पेपर"],mop:["अपारदर्शी","लकड़ी"]},
  te:{law:["నీడ బొమ్మ","సూచి రంధ్ర కెమెరా","సమతల దర్పణ","పరావర్తన నియమాలు","పార్శ్వ విలోమ","పెరిస్కోప్","కెలిడోస్కోప్","చెక్క అపారదర్శక"],
    ex:{shadow:["నీడ బొమ్మ"],pinhole:["సూచి రంధ్ర కెమెరా"],mirror:["సమతల దర్పణ","పరావర్తన నియమాలు"],periscope:["పెరిస్కోప్","కెలిడోస్కోప్"],window:["చెక్క అపారదర్శక","పాక్షిక పారదర్శక"]},
    param:{d:["దూరం"],h:["ఎత్తు"],i:["కోణం"]},
    lrb:["నీడ బొమ్మ","సూచి రంధ్ర కెమెరా","సమతల దర్పణ","పరావర్తన నియమాలు","పార్శ్వ విలోమ","పెరిస్కోప్","చెక్క అపారదర్శక"],
    mtr:["పారదర్శకమా"],mtl:["పాక్షిక పారదర్శక"],mop:["చెక్క"]},
  ta:{law:["நிழல் பொம்மை","ஊசித்துளைக் கேமரா","சமதள ஆடி","எதிரொளிப்பு விதிகள்","பக்க மாற்ற","பெரிஸ்கோப்","கலைடாஸ்கோப்","ஒளிகசியும்"],
    ex:{shadow:["நிழல் பொம்மை"],pinhole:["ஊசித்துளைக் கேமரா"],mirror:["சமதள ஆடி","எதிரொளிப்பு விதிகள்"],periscope:["பெரிஸ்கோப்","கலைடாஸ்கோப்"],window:["ஒளிகசியும்","ஒளிபுகா"]},
    param:{d:["தொலைவு"],h:["உயரம்"],i:["கோணம்"]},
    lrb:["நிழல் பொம்மை","ஊசித்துளைக் கேமரா","சமதள ஆடி","எதிரொளிப்பு விதிகள்","பக்க மாற்ற","பெரிஸ்கோப்"],
    mtr:["ஒளிபுகும்"],mtl:["ஒளிகசியும்","வெண்ணெய்த்தாள்"],mop:["ஒளிபுகா","மரம்"]},
  kn:{law:["ನೆರಳಿನ ಆಟ","ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ","ಸಮತಲ ದರ್ಪಣ","ಪ್ರತಿಫಲನದ ನಿಯಮ","ಪಾರ್ಶ್ವ ವಿಪರ್ಯಯ","ಪೆರಿಸ್ಕೋಪ್","ಕೆಲಿಡೋಸ್ಕೋಪ್","ಅರೆಪಾರದರ್ಶಕ"],
    ex:{shadow:["ನೆರಳಿನ ಆಟ"],pinhole:["ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ"],mirror:["ಸಮತಲ ದರ್ಪಣ","ಪ್ರತಿಫಲನದ ನಿಯಮ"],periscope:["ಪೆರಿಸ್ಕೋಪ್","ಕೆಲಿಡೋಸ್ಕೋಪ್"],window:["ಅರೆಪಾರದರ್ಶಕ","ಅಪಾರದರ್ಶಕ"]},
    param:{d:["ದೂರ"],h:["ಎತ್ತರ"],i:["ಕೋನ"]},
    lrb:["ನೆರಳಿನ ಆಟ","ಸೂಜಿರಂಧ್ರ ಕ್ಯಾಮೆರಾ","ಸಮತಲ ದರ್ಪಣ","ಪ್ರತಿಫಲನದ ನಿಯಮ","ಪಾರ್ಶ್ವ ವಿಪರ್ಯಯ","ಪೆರಿಸ್ಕೋಪ್"],
    mtr:["ಪಾರದರ್ಶಕ"],mtl:["ಅರೆಪಾರದರ್ಶಕ","ಬೆಣ್ಣೆ ಕಾಗದ"],mop:["ಅಪಾರದರ್ಶಕ","ಮರ"]}
}
});
})(window.TB);
