// Plant Responses: Tropisms — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='tropism', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// Auxin makes one side of a shoot (or root) grow faster than the other. Over time T one side grows ΔL = g·T·d% longer, and a stem of width w
// bends by θ = ΔL ÷ w radians (two arcs of different length round the same centre). A shoot stops bending once its tip points at the stimulus.
const DEG=180/Math.PI, PTS=[];
for(let i=0;i<=24;i++) PTS.push([0,0,0]);
TB.topic({
id:ID, subj:'bio', ord:24, short:'θ = ΔL ÷ w',
hint:[],
route:[{kw:'trop',s:8}],   // tropism / auxin words: a plant response, not photosynthesis or cell division
formula:'θ = ΔL ÷ w',
params:{ g:{l:'p.g',u:'mm/h',min:0.1,max:3,step:0.1}, d:{l:'p.d',u:'%',min:0,max:80,step:5}, T:{l:'p.T',u:'h',min:1,max:72,step:1}, w:{l:'p.w',u:'mm',min:0.5,max:20,step:0.5} },
examples:[   // cap = the most it bends (°): a shoot or root stops once it points at the stimulus; a tendril keeps coiling
  {id:'window',set:{g:0.5,d:20,T:24,w:4},cap:90},
  {id:'root',set:{g:1,d:10,T:12,w:1},cap:90},
  {id:'sunflower',set:{g:1.5,d:40,T:12,w:15},cap:90},
  {id:'creeper',set:{g:0.8,d:30,T:6,w:1.5},cap:720}
],
calc(p){ const G=p.g*p.T, dL=G*p.d/100, rad=dL/p.w; return {G,dL,rad,th:rad*DEG,fast:G*(1+p.d/200),slow:G*(1-p.d/200)}; },
vals(p,r,ex){ return [[tx('p.g'),fmt(p.g)+' mm/h'],[tx('p.d'),fmt(p.d)+' %'],[tx('p.T'),fmt(p.T)+' h'],[tx('p.w'),fmt(p.w)+' mm'],
  [tx('v.fast'),fmt(r.fast)+' mm'],[tx('v.slow'),fmt(r.slow)+' mm'],[tx('v.dL'),fmt(r.dL)+' mm'],[tx('v.th'),fmt(r.rad,2)+' '+tx('u.rad')+' ≈ '+fmt(r.th)+'°'],[tx('v.shown'),fmt(Math.min(r.th,ex.cap))+'°']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=['window','root','sunflower','creeper'].includes(ex.id)?ex.id:'window', w=fmt(p.w), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+id)+' '+S('rate',{g:fmt(p.g),w}));
  out.push(S('idea'));
  out.push(p.d<=0?S('none',{G:fmt(r.G)}):S('grow',{T:fmt(p.T),g:fmt(p.g),G:fmt(r.G),d:fmt(p.d),dL:fmt(r.dL)}));
  if(p.d>0) out.push(S('bend',{dL:fmt(r.dL),w,rad:fmt(r.rad,2),th:fmt(r.th)})+(r.th>ex.cap?' '+(id==='creeper'?S('coil'):S(id==='root'?'capDown':'capLight',{c:ex.cap})):''));
  out.push(S('x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{T:fmt(p.T),dL:fmt(r.dL),d:fmt(p.d),G:fmt(r.G)}),
  r.th>ex.cap?tx('t2c',{w:fmt(p.w),dL:fmt(r.dL),r:fmt(r.rad,2),th:fmt(r.th),cap:ex.cap}):tx('t2',{w:fmt(p.w),dL:fmt(r.dL),r:fmt(r.rad,2),th:fmt(r.th)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, ph=fin?1:clamp((t%8)/5,0,1), tau=ph*p.T, thAll=Math.min(r.th*ph,ex.cap)/DEG, thNow=Math.min(thAll,2*Math.PI), root=id==='root';
  // the setting
  if(id==='window'){ sky(c,W,H,'#efe6d8','#e3d3bd'); c.fillStyle='#bbdefb'; c.fillRect(470,60,120,200); c.strokeStyle='#8d6e63'; c.lineWidth=8; c.strokeRect(470,60,120,200); c.beginPath(); c.moveTo(530,60); c.lineTo(530,260); c.moveTo(470,160); c.lineTo(590,160); c.stroke(); }
  else if(id==='sunflower'){ sky(c,W,H,'#90caf9','#e3f2fd'); c.fillStyle='#9ccc65'; c.fillRect(0,440,620,100); }
  else if(id==='root'){ sky(c,W,H,'#e1f5fe','#e1f5fe'); c.fillStyle='#8d6e63'; c.fillRect(40,170,520,360); c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=4; c.strokeRect(40,120,520,410); }
  else { sky(c,W,H,'#c8e6c9','#e8f5e9'); c.fillStyle='#a1887f'; c.fillRect(0,460,620,80); c.fillStyle='#795548'; c.fillRect(405,70,14,400); c.fillStyle='#81c784'; c.beginPath(); c.ellipse(350,450,40,14,0,0,7); c.fill(); }
  // stimulus
  const sx=id==='sunflower'?520+Math.sin(t*0.5)*20:560, sy=id==='sunflower'?95:160;
  if(id==='window'||id==='sunflower'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(sx,sy,id==='sunflower'?36:22,0,7); c.fill();
    c.strokeStyle='rgba(255,202,40,0.8)'; c.lineWidth=3; for(let i=0;i<5;i++){ const f=((t*0.6+i/5)%1), x=sx-50-f*200, y=sy+40+i*30; c.beginPath(); c.moveTo(x,y); c.lineTo(x-30,y+6); c.stroke(); } }
  else if(root){ const yy=200+((t*40)%60); c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(520,yy); c.lineTo(520,yy+60); c.stroke(); c.fillStyle=THEME.force; c.beginPath(); c.moveTo(510,yy+60); c.lineTo(530,yy+60); c.lineTo(520,yy+76); c.fill(); }
  // the bending stem: constant curvature, turning by thNow towards the stimulus (inner normal n = (−sin a, cos a))
  // a creeper climbs straight first, then its tendril (the top 10 segments) coils round the support
  const cr=id==='creeper', Ls=root?240:cr?300:230, x0=root?200:cr?392:300, y0=root?200:cr?460:440, a0=root?0:-Math.PI/2, sw=cr?clamp(p.w*2.2,5,12):clamp(p.w*2.2,6,30), seg=24, b0=cr?14:0;
  let x=x0, y=y0; for(let i=0;i<=seg;i++){ const a=a0+thNow*Math.max(0,i-b0)/(seg-b0); PTS[i][0]=x; PTS[i][1]=y; PTS[i][2]=a; x+=Math.cos(a)*Ls/seg; y+=Math.sin(a)*Ls/seg; }
  if(root){ c.fillStyle='#f5deb3'; c.beginPath(); c.ellipse(x0-14,y0,26,16,0,0,7); c.fill(); c.strokeStyle='#558b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(x0-14,y0-14); c.quadraticCurveTo(x0-20,y0-50,x0-6,y0-80); c.stroke(); }
  if(id==='window'){ c.fillStyle='#bf6a3c'; c.beginPath(); c.moveTo(250,440); c.lineTo(350,440); c.lineTo(338,510); c.lineTo(262,510); c.fill(); }
  c.strokeStyle=root?'#f5f5dc':'#43a047'; c.lineWidth=sw; c.lineCap='round'; c.beginPath(); for(let i=0;i<=seg;i++) i?c.lineTo(PTS[i][0],PTS[i][1]):c.moveTo(PTS[i][0],PTS[i][1]); c.stroke(); c.lineCap='butt';
  const tip=PTS[seg];
  if(thAll>2*Math.PI){ c.strokeStyle='#43a047'; c.lineWidth=sw; c.beginPath(); c.ellipse(412,tip[1]+14,22,7,0,0,(thAll-2*Math.PI)); c.stroke(); }
  if(id==='sunflower'){ c.save(); c.translate(tip[0],tip[1]); c.rotate(tip[2]); c.fillStyle='#fdd835'; for(let k=0;k<12;k++){ c.save(); c.rotate(k*Math.PI/6); c.beginPath(); c.ellipse(0,22,7,14,0,0,7); c.fill(); c.restore(); } c.fillStyle='#6d4c41'; c.beginPath(); c.arc(0,0,16,0,7); c.fill(); c.restore(); }
  else if(id==='window'){ c.fillStyle='#66bb6a'; [[6,-1],[12,1],[18,-1]].forEach(([i,sd])=>{ const q=PTS[i]; c.save(); c.translate(q[0],q[1]); c.rotate(q[2]+sd*1.1); c.beginPath(); c.ellipse(22,0,22,9,0,0,7); c.fill(); c.restore(); }); }
  // auxin: more dots on one side (shoots: the side away from the stimulus; roots: the lower, inner side), flowing down from the tip
  const nMore=Math.round(16*(0.5+p.d/200)), aux=root?1:-1, off=sw/2+6;
  c.fillStyle='#ff6f00'; for(let i=0;i<16;i++){ const f=fin?(i*0.0613)%1:((t*0.15+i*0.137)%1), k=Math.min(seg,Math.round((1-f)*seg)), q=PTS[k], sd=i<nMore?aux:-aux;
    c.beginPath(); c.arc(q[0]-Math.sin(q[2])*off*sd,q[1]+Math.cos(q[2])*off*sd,4,0,7); c.fill(); }
  const mid=PTS[12], fx=mid[0]-Math.sin(mid[2])*(off+40)*aux, fy=mid[1]+Math.cos(mid[2])*(off+40)*aux;
  label(c,tx('c.aux'),clamp(fx,60,560),clamp(fy,130,500),'#ff6f00',14);
  label(c,tx('c.stim.'+id),root?520:id==='creeper'?412:sx,root?160:id==='creeper'?50:clamp(sy+(id==='sunflower'?55:120),40,500),THEME.ink,14);
  label(c,tx('c.t',{t:fmt(tau,1),th:fmt(thAll*DEG)}),300,26,THEME.ink,16);
  // right: readout and the two sides' growth
  readout(c,['θ = ΔL ÷ w',tx('c.dL',{dL:fmt(r.dL)}),tx('c.th',{th:fmt(r.th),r:fmt(r.rad,2)})],640,12);
  const bx=630, by=170, bw=310, bh=350, base=by+bh-48, top=by+60, mx=Math.max(r.fast,0.001);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.grow'),bx+bw/2,by+26,bw-20);
  [[r.fast,THEME.good,'c.fast',bx+45],[r.slow,THEME.vel,'c.slow',bx+175]].forEach(([v,cl,k,xx])=>{ const h=Math.max(2,(base-top)*v/mx*ph);
    c.fillStyle=cl; rr(c,xx,base-h,90,h,6); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(v*ph)+' mm',xx+45,base-h-10,130);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx(k),xx+45,base+22,140); });
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const K=pick(['mim','sh','rt','tdr','fl']); return [{q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)}]; })()); },
_probG1(p,r,ex){
  const thc=Math.min(r.th,ex.cap);
  const cur={from:true,q:tx('q1',{g:fmt(p.g),d:fmt(p.d),T:fmt(p.T),w:fmt(p.w)}),steps:[`ΔL = ${fmt(p.g)} × ${fmt(p.T)} × ${fmt(p.d/100,2)} = ${fmt(r.dL)} mm`,`θ = ${fmt(r.dL)} ÷ ${fmt(p.w)} = ${fmt(r.rad,2)} ${tx('u.rad')} = ${fmt(r.rad,2)} × 57.3 ≈ ${fmt(r.th)}°`],
    ans:r.th>ex.cap?tx('a1c',{th:fmt(r.th),cap:ex.cap}):tx('a1',{th:fmt(thc)})};
  const w2=pick([2,4,5]), dd=pick([1,2,3]), b2=pick([5,6,8]), a2=b2+dd, r2=dd/w2;
  const q2={q:tx('q2',{a:a2,b:b2,w:w2}),steps:[`ΔL = ${a2} − ${b2} = ${dd} mm`,`θ = ${dd} ÷ ${w2} = ${fmt(r2,2)} ${tx('u.rad')} ≈ ${fmt(r2*DEG)}°`],ans:tx('a1',{th:fmt(r2*DEG)})};
  const w3=pick([1,2]), g3=pick([0.5,1,2]), d3=pick([10,20]), T3=pick([5,10]), L3=g3*T3*d3/100, r3=L3/w3;
  const q3={q:tx('q3',{w:w3,g:g3,d:d3,T:T3}),steps:[`ΔL = ${g3} × ${T3} × ${fmt(d3/100,2)} = ${fmt(L3)} mm`,`θ = ${fmt(L3)} ÷ ${w3} = ${fmt(r3,2)} ${tx('u.rad')} ≈ ${fmt(r3*DEG)}°`],ans:tx('a1',{th:fmt(r3*DEG)})};
  const w4=pick([2,3,4]), g4=pick([0.5,1]), d4=pick([10,20,25]), L4=Math.PI/2*w4, h4=L4/(g4*d4/100);
  const q4={q:tx('q4',{w:w4,g:g4,d:d4}),steps:[tx('s4a',{w:w4,L:fmt(L4,2)}),`T = ${fmt(L4,2)} ÷ (${g4} × ${fmt(d4/100,2)}) = ${fmt(h4,1)} h`],ans:tx('a4',{T:fmt(h4,1)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, at=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), bef=n=>low.slice(Math.max(0,n.at-14),n.at);
  const st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind) return; const a=at(n), mm=st(a,K.mmw);
    if(mm){ const b=a.slice(mm.length).trim(); if(b.startsWith('/')||st(b,K.perw)||st(b,K.hourw)||x.has(bef(n),K.perhw)) setP('g',n.v); else setP('w',n.v); n.kind='used'; return; }
    if(a.startsWith('%')||st(a,K.pctw)){ setP('d',n.v); n.kind='used'; return; }
    if(st(a,K.dayw)){ setP('T',n.v*24); n.kind='used'; return; }
    if(st(a,K.hourw)||/^h\b/.test(a)||/^hrs?\b/.test(a)){ setP('T',n.v); n.kind='used'; } }); },
tests:[
  ["en","phototropism: a houseplant bends towards the window; stem 4 mm wide, grows 0.5 mm/h, shaded side 20% more, for 24 hours","window",{"g":0.5,"d":20,"T":24,"w":4}],
  ["en","gravitropism: roots of a seed bend down; 1 mm thick, grow 1 mm per hour, upper side 10% faster, 12 hours","root",{"g":1,"d":10,"T":12,"w":1}],
  ["en","sunflower heads follow the sun: auxin, stem 15 mm wide, 1.5 mm/h, 40% difference, 12 h","sunflower",{"g":1.5,"d":40,"T":12,"w":15}],
  ["en","tendril of a climbing creeper coils round a stick (thigmotropism): 1.5 mm wide, 0.8 mm/h, 30%, 6 hours","creeper",{"g":0.8,"d":30,"T":6,"w":1.5}],
  ["es","fototropismo: una planta se inclina hacia la ventana, tallo de 4 mm, 0.5 mm/h, 20%, 24 horas","window",{"g":0.5,"d":20,"T":24,"w":4}],
  ["es","girasol que sigue al sol: auxina, tallo de 15 mm, 1.5 mm por hora, 40%, 12 horas","sunflower",{"g":1.5,"d":40,"T":12,"w":15}],
  ["hi","प्रकाशानुवर्तन: सूरजमुखी सूर्य की ओर मुड़ता है, तना 15 मिमी, 1.5 मिमी प्रति घंटा, 40%, 12 घंटे","sunflower",{"g":1.5,"d":40,"T":12,"w":15}],
  ["te","గురుత్వానువర్తనం: విత్తనం వేరు కిందికి వంగుతుంది, 1 మి.మీ మందం, గంటకు 1 మి.మీ, 10%, 12 గంటలు","root",{"g":1,"d":10,"T":12,"w":1}],
  ["ta","தொடு சார்பசைவு: கொடியின் பற்றுக்கம்பி குச்சியைச் சுற்றுகிறது, 1.5 மி.மீ அகலம், 0.8 மி.மீ/மணி, 30%, 6 மணி நேரம்","creeper",{"g":0.8,"d":30,"T":6,"w":1.5}],
  ["kn","ದ್ಯುತಿ ಅನುವರ್ತನೆ: ಕಿಟಕಿಯ ಕಡೆಗೆ ಬಾಗುವ ಸಸ್ಯ, ಕಾಂಡ 4 ಮಿ.ಮೀ, 0.5 ಮಿ.ಮೀ/ಗಂಟೆ, 20%, 24 ಗಂಟೆ","window",{"g":0.5,"d":20,"T":24,"w":4}]
],
i18n:{
 en:{
   "sw.ex_window":"A pot plant stands next to a sunny window.","sw.ex_root":"A seed sprouts, and its root starts to grow.","sw.ex_sunflower":"A young sunflower grows in a field as the sun moves across the sky.","sw.ex_creeper":"A creeper's thin tendril touches a stick.","sw.rate":"It grows {g} mm (millimetres) an hour, and the stem is {w} mm wide.","sw.idea":"Plants bend by growing <b>faster on one side</b>. A plant hormone (chemical messenger) called <b>auxin</b> controls which side grows more. Bending toward or away from something is a <b>tropism</b>.","sw.none":"Here both sides grow the same, so the stem grows {G} mm straight and does <b>not bend</b>.","sw.grow":"In {T} h (hours) it grows {g} × {T} = {G} mm. One side grows {d} % more: {G} × {d} % = <b>{dL} mm extra</b>.","sw.bend":"One side {dL} mm longer on a stem {w} mm wide makes it bend: {dL} ÷ {w} = {rad} radians (an angle unit; 1 radian ≈ 57.3°) ≈ <b>{th}°</b>.","sw.coil":"It keeps coiling round the stick.","sw.capDown":"But it stops at about {c}°, once the tip points down.","sw.capLight":"But it stops at about {c}°, once the tip points at the light.","sw.x_window":"Auxin moves to the shaded side, which grows faster, so the shoot bends toward the light.","sw.x_root":"In roots, auxin slows the lower side, so the root bends down with gravity.","sw.x_sunflower":"Its stem sides take turns growing faster, so the young bud follows the sun.","sw.x_creeper":"The side touching the stick grows slower, so the tendril coils round it.","sw.try":"Try it: raise the \"extra growth on one side\" slider and watch the stem bend more.",
  "g1t1":"Not every plant movement is growth: touch-me-not (Mimosa) leaves fold within seconds when touched, because water moves out of cells at the leaf base. This fast movement, not towards a direction, is a nastic movement; tropisms are slow growth towards or away from a stimulus.","g1q":"Tropism or nastic movement? {x}","g1i.mim":"touch-me-not leaves fold when touched","g1i.sh":"a seedling bends towards a window","g1i.rt":"a root grows downwards","g1i.tdr":"a pea tendril coils round a stick","g1i.fl":"some flowers close at night","g1s1":"Tropism: slow growth towards or away from the direction of a stimulus","g1s2":"Nastic movement: a quick movement that does not depend on the stimulus direction","g1a.mim":"nastic movement (touch)","g1a.sh":"tropism (phototropism)","g1a.rt":"tropism (geotropism)","g1a.tdr":"tropism (thigmotropism)","g1a.fl":"nastic movement (light/dark)",
  "name":"Plant Responses: Tropisms",
  "fsub":"bending angle (radians) = extra growth of one side ΔL ÷ stem width w; ΔL = growth rate × time × % difference",
  "idea":"Plants bend by growing faster on one side. The hormone auxin collects on the shaded side of a shoot, so that side grows more and the shoot turns to the light. In roots, auxin on the lower side slows growth, so roots turn down.",
  "p.g":"growth rate g","p.d":"extra growth on one side d","p.T":"time T","p.w":"stem width w",
  "ex.window":"🪴 Houseplant bending to a window","ex.root":"🌱 Roots growing down","ex.sunflower":"🌻 Sunflower following the sun","ex.creeper":"🌿 Climbing creeper's tendril",
  "v.fast":"faster side grows","v.slow":"slower side grows","v.dL":"extra growth ΔL","v.th":"bending angle θ","v.shown":"bend in the scene",
  "u.rad":"rad","c.aux":"more auxin","c.stim.window":"light","c.stim.root":"gravity","c.stim.sunflower":"sun","c.stim.creeper":"support",
  "c.t":"after {t} h: bent {th}°","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} rad ≈ {th}°","c.grow":"growth of each side","c.fast":"faster side","c.slow":"slower side",
  "t1":"Over {T} h the stem grows about {G} mm, and one side grows {d}% more: ΔL = {dL} mm extra.",
  "t2":"A stem {w} mm wide with one side {dL} mm longer bends by θ = ΔL ÷ w = {r} rad ≈ {th}°.",
  "t2c":"A stem {w} mm wide with one side {dL} mm longer would bend {r} rad ≈ {th}°, but it stops at about {cap}° once the tip points at the stimulus.",
  "t3.window":"Light from the window makes auxin move to the shaded side. That side grows faster, so the shoot bends towards the light (positive phototropism).",
  "t3.root":"In roots, auxin collects on the lower side and slows growth there. The upper side grows faster, so the root bends down (positive gravitropism).",
  "t3.sunflower":"Young sunflower buds follow the sun from east to west: the east and west sides of the stem take turns growing faster. Open flowers mostly stay facing east.",
  "t3.creeper":"A tendril that touches a stick grows more slowly on the touching side, so it coils round the support (thigmotropism).",
  "t4":"Ask: if we turn the pot round every day, how will the plant grow? (It keeps re-bending, so it grows nearly straight.)",
  "q1":"On the board: the stem grows {g} mm/h, one side grows {d}% more, for {T} h, and the stem is {w} mm wide. How many degrees does it bend?",
  "a1":"θ ≈ {th}°",
  "a1c":"about {th}° by the formula, but it stops at {cap}°",
  "q2":"In 10 hours the shaded side of a shoot grows {a} mm and the lit side grows {b} mm. The shoot is {w} mm wide. What is the bending angle?",
  "q3":"A root {w} mm thick grows {g} mm/h, and its upper side grows {d}% more. How many degrees does it bend in {T} h?",
  "q4":"A shoot {w} mm wide grows {g} mm/h and one side grows {d}% more. How long does it take to bend 90° (1.57 rad)?",
  "s4a":"ΔL needed = 1.57 × {w} = {L} mm",
  "a4":"about {T} h"
 },
 es:{
   "sw.ex_window":"Una planta en maceta está junto a una ventana soleada.","sw.ex_root":"Una semilla germina y su raíz empieza a crecer.","sw.ex_sunflower":"Un girasol joven crece en un campo mientras el sol cruza el cielo.","sw.ex_creeper":"El zarcillo fino de una enredadera toca un palo.","sw.rate":"Crece {g} mm (milímetros) por hora, y el tallo mide {w} mm de ancho.","sw.idea":"Las plantas se doblan creciendo <b>más rápido por un lado</b>. Una hormona vegetal (mensajero químico) llamada <b>auxina</b> controla qué lado crece más. Doblarse hacia algo o alejándose de algo es un <b>tropismo</b>.","sw.none":"Aquí los dos lados crecen igual, así que el tallo crece {G} mm recto y <b>no se dobla</b>.","sw.grow":"En {T} h (horas) crece {g} × {T} = {G} mm. Un lado crece un {d} % más: {G} × {d} % = <b>{dL} mm extra</b>.","sw.bend":"Un lado {dL} mm más largo en un tallo de {w} mm de ancho hace que se doble: {dL} ÷ {w} = {rad} radianes (una unidad de ángulo; 1 radián ≈ 57.3°) ≈ <b>{th}°</b>.","sw.coil":"Sigue enrollándose alrededor del palo.","sw.capDown":"Pero se detiene en unos {c}°, cuando la punta apunta hacia abajo.","sw.capLight":"Pero se detiene en unos {c}°, cuando la punta apunta a la luz.","sw.x_window":"La auxina se mueve al lado en sombra, que crece más rápido, así que el brote se dobla hacia la luz.","sw.x_root":"En las raíces, la auxina frena el lado de abajo, así que la raíz se dobla hacia abajo con la gravedad.","sw.x_sunflower":"Los lados de su tallo crecen más rápido por turnos, así que el capullo joven sigue al sol.","sw.x_creeper":"El lado que toca el palo crece más despacio, así que el zarcillo se enrolla a su alrededor.","sw.try":"Pruébalo: sube el control de \"crecimiento extra de un lado\" y mira cómo el tallo se dobla más.",
  "g1t1":"No todo movimiento de una planta es crecimiento: las hojas de la sensitiva (Mimosa) se cierran en segundos al tocarlas, porque el agua sale de las células de la base de la hoja. Este movimiento rápido, sin dirección, es un movimiento násico; los tropismos son crecimientos lentos hacia un estímulo o en contra.","g1q":"¿Tropismo o movimiento násico? {x}","g1i.mim":"las hojas de la sensitiva se cierran al tocarlas","g1i.sh":"una plántula se inclina hacia una ventana","g1i.rt":"una raíz crece hacia abajo","g1i.tdr":"un zarcillo de guisante se enrolla en un palo","g1i.fl":"algunas flores se cierran de noche","g1s1":"Tropismo: crecimiento lento hacia la dirección del estímulo o en contra","g1s2":"Movimiento násico: movimiento rápido que no depende de la dirección del estímulo","g1a.mim":"movimiento násico (tacto)","g1a.sh":"tropismo (fototropismo)","g1a.rt":"tropismo (geotropismo)","g1a.tdr":"tropismo (tigmotropismo)","g1a.fl":"movimiento násico (luz y oscuridad)",
  "name":"Respuestas de las plantas: tropismos",
  "fsub":"ángulo de curvatura (radianes) = crecimiento extra de un lado ΔL ÷ grosor del tallo w; ΔL = ritmo de crecimiento × tiempo × % de diferencia",
  "idea":"Las plantas se curvan creciendo más rápido por un lado. La hormona auxina se acumula en el lado en sombra del tallo, ese lado crece más y el tallo gira hacia la luz. En las raíces, la auxina del lado de abajo frena el crecimiento, así que las raíces giran hacia abajo.",
  "p.g":"ritmo de crecimiento g","p.d":"crecimiento extra de un lado d","p.T":"tiempo T","p.w":"grosor del tallo w",
  "ex.window":"🪴 Planta que se inclina a la ventana","ex.root":"🌱 Raíces que crecen hacia abajo","ex.sunflower":"🌻 Girasol que sigue al sol","ex.creeper":"🌿 Zarcillo de una enredadera",
  "v.fast":"crece el lado rápido","v.slow":"crece el lado lento","v.dL":"crecimiento extra ΔL","v.th":"ángulo de curvatura θ","v.shown":"curvatura en la escena",
  "u.rad":"radianes","c.aux":"más auxina","c.stim.window":"luz","c.stim.root":"gravedad","c.stim.sunflower":"sol","c.stim.creeper":"soporte",
  "c.t":"a las {t} h: curvado {th}°","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} rad ≈ {th}°","c.grow":"crecimiento de cada lado","c.fast":"lado rápido","c.slow":"lado lento",
  "t1":"En {T} h el tallo crece unos {G} mm, y un lado crece un {d}% más: ΔL = {dL} mm de más.",
  "t2":"Un tallo de {w} mm de grosor con un lado {dL} mm más largo se curva θ = ΔL ÷ w = {r} rad ≈ {th}°.",
  "t2c":"Un tallo de {w} mm con un lado {dL} mm más largo se curvaría {r} rad ≈ {th}°, pero se detiene hacia los {cap}° cuando la punta apunta al estímulo.",
  "t3.window":"La luz de la ventana hace que la auxina pase al lado en sombra. Ese lado crece más rápido y el tallo se inclina hacia la luz (fototropismo positivo).",
  "t3.root":"En las raíces, la auxina se acumula en el lado de abajo y frena allí el crecimiento. El lado de arriba crece más rápido y la raíz se curva hacia abajo (gravitropismo positivo).",
  "t3.sunflower":"Los capullos jóvenes del girasol siguen al sol de este a oeste: los lados este y oeste del tallo crecen más rápido por turnos. Las flores abiertas suelen quedarse mirando al este.",
  "t3.creeper":"Un zarcillo que toca un palo crece más despacio por el lado que toca, así que se enrosca alrededor del soporte (tigmotropismo).",
  "t4":"Pregunta: si giramos la maceta cada día, ¿cómo crecerá la planta? (Se vuelve a curvar una y otra vez, así que crece casi recta.)",
  "q1":"En la pizarra: el tallo crece {g} mm/h, un lado crece un {d}% más, durante {T} h, y el tallo tiene {w} mm de grosor. ¿Cuántos grados se curva?",
  "a1":"θ ≈ {th}°",
  "a1c":"unos {th}° según la fórmula, pero se detiene en {cap}°",
  "q2":"En 10 horas el lado en sombra de un tallo crece {a} mm y el lado iluminado {b} mm. El tallo tiene {w} mm de grosor. ¿Cuál es el ángulo de curvatura?",
  "q3":"Una raíz de {w} mm de grosor crece {g} mm/h y su lado de arriba crece un {d}% más. ¿Cuántos grados se curva en {T} h?",
  "q4":"Un tallo de {w} mm de grosor crece {g} mm/h y un lado crece un {d}% más. ¿Cuánto tarda en curvarse 90° (1,57 rad)?",
  "s4a":"ΔL necesario = 1,57 × {w} = {L} mm",
  "a4":"unas {T} h"
 },
 hi:{
   "sw.ex_window":"गमले का एक पौधा धूप वाली खिड़की के पास रखा है।","sw.ex_root":"एक बीज अंकुरित होता है और उसकी जड़ बढ़ने लगती है।","sw.ex_sunflower":"आकाश में सूरज के चलने के साथ खेत में एक नया सूरजमुखी बढ़ता है।","sw.ex_creeper":"एक बेल का पतला प्रतान एक डंडी को छूता है।","sw.rate":"यह हर घंटे {g} mm (मिलीमीटर) बढ़ता है, और तना {w} mm मोटा है।","sw.idea":"पौधे <b>एक ओर तेज़ बढ़कर</b> मुड़ते हैं। <b>ऑक्सिन</b> नाम का एक पादप हॉर्मोन (रासायनिक संदेशवाहक) तय करता है कि कौन-सी ओर ज़्यादा बढ़े। किसी चीज़ की ओर या उससे दूर मुड़ना <b>अनुवर्तन</b> है।","sw.none":"यहाँ दोनों ओर बराबर बढ़ते हैं, इसलिए तना {G} mm सीधा बढ़ता है और <b>नहीं मुड़ता</b>।","sw.grow":"{T} h (घंटे) में यह {g} × {T} = {G} mm बढ़ता है। एक ओर {d} % ज़्यादा बढ़ती है: {G} × {d} % = <b>{dL} mm अतिरिक्त</b>।","sw.bend":"{w} mm मोटे तने पर एक ओर {dL} mm ज़्यादा लंबी होने से वह मुड़ता है: {dL} ÷ {w} = {rad} रेडियन (कोण की इकाई; 1 रेडियन ≈ 57.3°) ≈ <b>{th}°</b>।","sw.coil":"यह डंडी के चारों ओर लिपटता रहता है।","sw.capDown":"पर लगभग {c}° पर, जब सिरा नीचे की ओर हो जाता है, यह रुक जाता है।","sw.capLight":"पर लगभग {c}° पर, जब सिरा प्रकाश की ओर हो जाता है, यह रुक जाता है।","sw.x_window":"ऑक्सिन छाया वाली ओर जाता है, वह ओर तेज़ बढ़ती है, इसलिए प्ररोह प्रकाश की ओर मुड़ता है।","sw.x_root":"जड़ों में ऑक्सिन निचली ओर को धीमा करता है, इसलिए जड़ गुरुत्व के साथ नीचे मुड़ती है।","sw.x_sunflower":"इसके तने की ओरें बारी-बारी से तेज़ बढ़ती हैं, इसलिए नई कली सूरज के पीछे घूमती है।","sw.x_creeper":"डंडी को छूने वाली ओर धीमी बढ़ती है, इसलिए प्रतान उसके चारों ओर लिपट जाता है।","sw.try":"करके देखो: \"एक ओर की अतिरिक्त वृद्धि\" स्लाइडर बढ़ाओ और तने को और मुड़ते देखो।",
  "g1t1":"पौधे की हर गति वृद्धि नहीं है: छुईमुई की पत्तियाँ छूने पर कुछ ही सेकंड में सिकुड़ जाती हैं, क्योंकि पत्ती के आधार की कोशिकाओं से पानी निकल जाता है। दिशा पर निर्भर न करने वाली यह तेज़ गति अनुकुंचनी (नैस्टिक) गति है; अनुवर्तन उद्दीपन की ओर या उससे दूर धीमी वृद्धि है।","g1q":"अनुवर्तन या अनुकुंचनी गति? {x}","g1i.mim":"छूने पर छुईमुई की पत्तियाँ सिकुड़ती हैं","g1i.sh":"नवोद्भिद खिड़की की ओर मुड़ता है","g1i.rt":"जड़ नीचे की ओर बढ़ती है","g1i.tdr":"मटर का प्रतान छड़ी पर लिपटता है","g1i.fl":"कुछ फूल रात में बंद हो जाते हैं","g1s1":"अनुवर्तन: उद्दीपन की दिशा की ओर या दूर धीमी वृद्धि","g1s2":"अनुकुंचनी गति: तेज़ गति जो उद्दीपन की दिशा पर निर्भर नहीं","g1a.mim":"अनुकुंचनी गति (स्पर्श)","g1a.sh":"अनुवर्तन (प्रकाशानुवर्तन)","g1a.rt":"अनुवर्तन (गुरुत्वानुवर्तन)","g1a.tdr":"अनुवर्तन (स्पर्शानुवर्तन)","g1a.fl":"अनुकुंचनी गति (प्रकाश/अंधेरा)",
  "name":"पौधों की अनुक्रियाएँ: अनुवर्तन",
  "fsub":"मुड़ने का कोण (रेडियन) = एक ओर की अतिरिक्त वृद्धि ΔL ÷ तने की मोटाई w; ΔL = वृद्धि दर × समय × % अंतर",
  "idea":"पौधे एक ओर तेज़ बढ़कर मुड़ते हैं। हॉर्मोन ऑक्सिन प्ररोह की छाया वाली ओर इकट्ठा होता है, वह ओर अधिक बढ़ती है और प्ररोह प्रकाश की ओर मुड़ जाता है। जड़ों में नीचे की ओर का ऑक्सिन वृद्धि धीमी करता है, इसलिए जड़ें नीचे मुड़ती हैं।",
  "p.g":"वृद्धि दर g","p.d":"एक ओर की अतिरिक्त वृद्धि d","p.T":"समय T","p.w":"तने की मोटाई w",
  "ex.window":"🪴 खिड़की की ओर मुड़ता गमले का पौधा","ex.root":"🌱 नीचे बढ़ती जड़ें","ex.sunflower":"🌻 सूर्य के साथ घूमता सूरजमुखी","ex.creeper":"🌿 बेल का प्रतान",
  "v.fast":"तेज़ ओर की वृद्धि","v.slow":"धीमी ओर की वृद्धि","v.dL":"अतिरिक्त वृद्धि ΔL","v.th":"मुड़ने का कोण θ","v.shown":"दृश्य में मोड़",
  "u.rad":"रेडियन","c.aux":"अधिक ऑक्सिन","c.stim.window":"प्रकाश","c.stim.root":"गुरुत्व","c.stim.sunflower":"सूर्य","c.stim.creeper":"सहारा",
  "c.t":"{t} घंटे बाद: {th}° मुड़ा","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} रेडियन ≈ {th}°","c.grow":"हर ओर की वृद्धि","c.fast":"तेज़ ओर","c.slow":"धीमी ओर",
  "t1":"{T} घंटे में तना लगभग {G} mm बढ़ता है, और एक ओर {d}% अधिक बढ़ती है: ΔL = {dL} mm अतिरिक्त।",
  "t2":"{w} mm मोटा तना, जिसकी एक ओर {dL} mm लंबी है, θ = ΔL ÷ w = {r} रेडियन ≈ {th}° मुड़ता है।",
  "t2c":"{w} mm मोटा तना, जिसकी एक ओर {dL} mm लंबी है, {r} रेडियन ≈ {th}° मुड़ता, पर सिरा उद्दीपन की ओर होते ही लगभग {cap}° पर रुक जाता है।",
  "t3.window":"खिड़की का प्रकाश ऑक्सिन को छाया वाली ओर भेजता है। वह ओर तेज़ बढ़ती है, इसलिए प्ररोह प्रकाश की ओर मुड़ता है (धनात्मक प्रकाशानुवर्तन)।",
  "t3.root":"जड़ों में ऑक्सिन नीचे की ओर इकट्ठा होकर वहाँ वृद्धि धीमी करता है। ऊपर की ओर तेज़ बढ़ती है, इसलिए जड़ नीचे मुड़ती है (धनात्मक गुरुत्वानुवर्तन)।",
  "t3.sunflower":"सूरजमुखी की नई कलियाँ पूर्व से पश्चिम सूर्य के साथ घूमती हैं: तने की पूर्वी और पश्चिमी ओर बारी-बारी से तेज़ बढ़ती हैं। खिले फूल प्रायः पूर्व की ओर ही रहते हैं।",
  "t3.creeper":"छड़ी को छूने वाला प्रतान छूने वाली ओर धीरे बढ़ता है, इसलिए वह सहारे के चारों ओर लिपट जाता है (स्पर्शानुवर्तन)।",
  "t4":"पूछिए: अगर हम रोज़ गमला घुमा दें तो पौधा कैसे बढ़ेगा? (वह बार-बार मुड़ता है, इसलिए लगभग सीधा बढ़ता है।)",
  "q1":"बोर्ड पर: तना {g} mm/h बढ़ता है, एक ओर {d}% अधिक बढ़ती है, {T} घंटे तक, और तना {w} mm मोटा है। वह कितने डिग्री मुड़ेगा?",
  "a1":"θ ≈ {th}°",
  "a1c":"सूत्र से लगभग {th}°, पर वह {cap}° पर रुक जाता है",
  "q2":"10 घंटे में प्ररोह की छाया वाली ओर {a} mm और प्रकाश वाली ओर {b} mm बढ़ती है। प्ररोह {w} mm मोटा है। मुड़ने का कोण क्या है?",
  "q3":"{w} mm मोटी जड़ {g} mm/h बढ़ती है, और उसकी ऊपरी ओर {d}% अधिक बढ़ती है। {T} घंटे में वह कितने डिग्री मुड़ेगी?",
  "q4":"{w} mm मोटा प्ररोह {g} mm/h बढ़ता है और एक ओर {d}% अधिक बढ़ती है। 90° (1.57 रेडियन) मुड़ने में कितना समय लगेगा?",
  "s4a":"आवश्यक ΔL = 1.57 × {w} = {L} mm",
  "a4":"लगभग {T} घंटे"
 },
 te:{
   "sw.ex_window":"ఒక కుండీ మొక్క ఎండ పడే కిటికీ పక్కన ఉంది.","sw.ex_root":"ఒక విత్తనం మొలకెత్తి, దాని వేరు పెరగడం మొదలవుతుంది.","sw.ex_sunflower":"ఆకాశంలో సూర్యుడు కదులుతుండగా పొలంలో ఒక లేత పొద్దుతిరుగుడు పెరుగుతుంది.","sw.ex_creeper":"తీగ మొక్క సన్నని నులితీగ ఒక కర్రను తాకుతుంది.","sw.rate":"ఇది గంటకు {g} mm (మిల్లీమీటర్లు) పెరుగుతుంది, కాండం {w} mm మందం.","sw.idea":"మొక్కలు <b>ఒక వైపు వేగంగా పెరగడం</b> ద్వారా వంగుతాయి. <b>ఆక్సిన్</b> అనే మొక్క హార్మోన్ (రసాయన దూత) ఏ వైపు ఎక్కువ పెరగాలో నియంత్రిస్తుంది. ఏదైనా వైపుకు లేదా దాని నుంచి దూరంగా వంగడమే <b>అనువర్తనం</b>.","sw.none":"ఇక్కడ రెండు వైపులా సమానంగా పెరుగుతాయి, కాబట్టి కాండం {G} mm నేరుగా పెరుగుతుంది, <b>వంగదు</b>.","sw.grow":"{T} h (గంటలు) లో ఇది {g} × {T} = {G} mm పెరుగుతుంది. ఒక వైపు {d} % ఎక్కువ పెరుగుతుంది: {G} × {d} % = <b>{dL} mm అదనం</b>.","sw.bend":"{w} mm మందమైన కాండంపై ఒక వైపు {dL} mm పొడవు ఎక్కువైతే అది వంగుతుంది: {dL} ÷ {w} = {rad} రేడియన్లు (కోణ ప్రమాణం; 1 రేడియన్ ≈ 57.3°) ≈ <b>{th}°</b>.","sw.coil":"ఇది కర్ర చుట్టూ చుట్టుకుంటూనే ఉంటుంది.","sw.capDown":"కానీ కొన కిందికి చూపగానే సుమారు {c}° వద్ద ఇది ఆగిపోతుంది.","sw.capLight":"కానీ కొన వెలుతురు వైపు చూపగానే సుమారు {c}° వద్ద ఇది ఆగిపోతుంది.","sw.x_window":"ఆక్సిన్ నీడ వైపుకు చేరుతుంది, ఆ వైపు వేగంగా పెరుగుతుంది, కాబట్టి కాండం వెలుతురు వైపు వంగుతుంది.","sw.x_root":"వేర్లలో ఆక్సిన్ కింది వైపును నెమ్మదిస్తుంది, కాబట్టి వేరు గురుత్వంతో కిందికి వంగుతుంది.","sw.x_sunflower":"దాని కాండం వైపులు వంతులవారీగా వేగంగా పెరుగుతాయి, కాబట్టి లేత మొగ్గ సూర్యుణ్ణి అనుసరిస్తుంది.","sw.x_creeper":"కర్రను తాకే వైపు నెమ్మదిగా పెరుగుతుంది, కాబట్టి నులితీగ దాని చుట్టూ చుట్టుకుంటుంది.","sw.try":"ప్రయత్నించు: \"ఒక వైపు అదనపు పెరుగుదల\" స్లైడర్‌ను పెంచి, కాండం ఇంకా వంగడం చూడు.",
  "g1t1":"మొక్క ప్రతి కదలిక పెరుగుదల కాదు: అత్తిపత్తి ఆకులు తాకగానే కొన్ని సెకన్లలో ముడుచుకుంటాయి, ఎందుకంటే ఆకు మొదలు కణాల నుంచి నీరు బయటకు వెళుతుంది. దిశపై ఆధారపడని ఈ వేగమైన కదలిక నాస్టిక్ చలనం; అనువర్తనాలు ఉద్దీపన వైపు లేదా దూరంగా నెమ్మదిగా జరిగే పెరుగుదల.","g1q":"అనువర్తనమా నాస్టిక్ చలనమా? {x}","g1i.mim":"తాకితే అత్తిపత్తి ఆకులు ముడుచుకుంటాయి","g1i.sh":"మొలక కిటికీ వైపు వంగుతుంది","g1i.rt":"వేరు కిందికి పెరుగుతుంది","g1i.tdr":"బఠానీ నులితీగ కర్రకు చుట్టుకుంటుంది","g1i.fl":"కొన్ని పువ్వులు రాత్రి మూసుకుంటాయి","g1s1":"అనువర్తనం: ఉద్దీపన దిశ వైపు లేదా దూరంగా నెమ్మదిగా పెరుగుదల","g1s2":"నాస్టిక్ చలనం: ఉద్దీపన దిశపై ఆధారపడని వేగమైన కదలిక","g1a.mim":"నాస్టిక్ చలనం (స్పర్శ)","g1a.sh":"అనువర్తనం (కాంతి అనువర్తనం)","g1a.rt":"అనువర్తనం (గురుత్వ అనువర్తనం)","g1a.tdr":"అనువర్తనం (స్పర్శ అనువర్తనం)","g1a.fl":"నాస్టిక్ చలనం (వెలుగు/చీకటి)",
  "name":"మొక్కల ప్రతిస్పందనలు: అనువర్తనాలు",
  "fsub":"వంగే కోణం (రేడియన్లు) = ఒక వైపు అదనపు పెరుగుదల ΔL ÷ కాండం మందం w; ΔL = పెరుగుదల రేటు × కాలం × % తేడా",
  "idea":"మొక్కలు ఒక వైపు వేగంగా పెరిగి వంగుతాయి. ఆక్సిన్ హార్మోన్ కాండం నీడ వైపు చేరుతుంది, ఆ వైపు ఎక్కువ పెరిగి కాండం కాంతి వైపు తిరుగుతుంది. వేర్లలో కింది వైపు ఆక్సిన్ పెరుగుదలను తగ్గిస్తుంది, కాబట్టి వేర్లు కిందికి తిరుగుతాయి.",
  "p.g":"పెరుగుదల రేటు g","p.d":"ఒక వైపు అదనపు పెరుగుదల d","p.T":"కాలం T","p.w":"కాండం మందం w",
  "ex.window":"🪴 కిటికీ వైపు వంగే కుండీ మొక్క","ex.root":"🌱 కిందికి పెరిగే వేర్లు","ex.sunflower":"🌻 సూర్యుని వెంట తిరిగే పొద్దుతిరుగుడు","ex.creeper":"🌿 తీగ మొక్క నులితీగ",
  "v.fast":"వేగమైన వైపు పెరుగుదల","v.slow":"నెమ్మది వైపు పెరుగుదల","v.dL":"అదనపు పెరుగుదల ΔL","v.th":"వంగే కోణం θ","v.shown":"దృశ్యంలో వంపు",
  "u.rad":"రేడియన్","c.aux":"ఎక్కువ ఆక్సిన్","c.stim.window":"కాంతి","c.stim.root":"గురుత్వం","c.stim.sunflower":"సూర్యుడు","c.stim.creeper":"ఆధారం",
  "c.t":"{t} గంటల తర్వాత: {th}° వంగింది","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} రేడియన్ ≈ {th}°","c.grow":"ప్రతి వైపు పెరుగుదల","c.fast":"వేగమైన వైపు","c.slow":"నెమ్మది వైపు",
  "t1":"{T} గంటల్లో కాండం సుమారు {G} mm పెరుగుతుంది, ఒక వైపు {d}% ఎక్కువ పెరుగుతుంది: ΔL = {dL} mm అదనం.",
  "t2":"{w} mm మందం గల కాండం, ఒక వైపు {dL} mm పొడవుగా ఉంటే, θ = ΔL ÷ w = {r} రేడియన్ ≈ {th}° వంగుతుంది.",
  "t2c":"{w} mm మందం గల కాండం, ఒక వైపు {dL} mm పొడవుగా ఉంటే {r} రేడియన్ ≈ {th}° వంగాలి, కానీ కొన ఉద్దీపనం వైపు తిరగగానే సుమారు {cap}° వద్ద ఆగుతుంది.",
  "t3.window":"కిటికీ కాంతి ఆక్సిన్‌ను నీడ వైపు పంపుతుంది. ఆ వైపు వేగంగా పెరుగుతుంది, కాబట్టి కాండం కాంతి వైపు వంగుతుంది (ధనాత్మక కాంతి అనువర్తనం).",
  "t3.root":"వేర్లలో ఆక్సిన్ కింది వైపు చేరి అక్కడ పెరుగుదలను తగ్గిస్తుంది. పై వైపు వేగంగా పెరుగుతుంది, కాబట్టి వేరు కిందికి వంగుతుంది (ధనాత్మక గురుత్వానువర్తనం).",
  "t3.sunflower":"పొద్దుతిరుగుడు లేత మొగ్గలు తూర్పు నుండి పడమరకు సూర్యుని వెంట తిరుగుతాయి: కాండం తూర్పు, పడమర వైపులు వంతులవారీగా వేగంగా పెరుగుతాయి. విచ్చుకున్న పూలు ఎక్కువగా తూర్పు వైపే ఉంటాయి.",
  "t3.creeper":"కర్రను తాకిన నులితీగ తాకే వైపు నెమ్మదిగా పెరుగుతుంది, కాబట్టి అది ఆధారం చుట్టూ చుట్టుకుంటుంది (స్పర్శానువర్తనం).",
  "t4":"అడగండి: రోజూ కుండీని తిప్పితే మొక్క ఎలా పెరుగుతుంది? (అది మళ్ళీ మళ్ళీ వంగుతుంది, కాబట్టి దాదాపు నిటారుగా పెరుగుతుంది.)",
  "q1":"బోర్డుపై: కాండం {g} mm/h పెరుగుతుంది, ఒక వైపు {d}% ఎక్కువ పెరుగుతుంది, {T} గంటలు, కాండం మందం {w} mm. అది ఎన్ని డిగ్రీలు వంగుతుంది?",
  "a1":"θ ≈ {th}°",
  "a1c":"సూత్రం ప్రకారం సుమారు {th}°, కానీ అది {cap}° వద్ద ఆగుతుంది",
  "q2":"10 గంటల్లో కాండం నీడ వైపు {a} mm, వెలుతురు వైపు {b} mm పెరుగుతుంది. కాండం మందం {w} mm. వంగే కోణం ఎంత?",
  "q3":"{w} mm మందం గల వేరు {g} mm/h పెరుగుతుంది, దాని పై వైపు {d}% ఎక్కువ పెరుగుతుంది. {T} గంటల్లో అది ఎన్ని డిగ్రీలు వంగుతుంది?",
  "q4":"{w} mm మందం గల కాండం {g} mm/h పెరుగుతుంది, ఒక వైపు {d}% ఎక్కువ పెరుగుతుంది. 90° (1.57 రేడియన్) వంగడానికి ఎంత సమయం పడుతుంది?",
  "s4a":"కావలసిన ΔL = 1.57 × {w} = {L} mm",
  "a4":"సుమారు {T} గంటలు"
 },
 ta:{
   "sw.ex_window":"ஒரு தொட்டிச் செடி வெயில் படும் சன்னல் அருகே உள்ளது.","sw.ex_root":"ஒரு விதை முளைக்கிறது, அதன் வேர் வளரத் தொடங்குகிறது.","sw.ex_sunflower":"வானில் சூரியன் நகரும்போது வயலில் ஓர் இளம் சூரியகாந்தி வளர்கிறது.","sw.ex_creeper":"கொடியின் மெல்லிய பற்றுக்கம்பி ஒரு குச்சியைத் தொடுகிறது.","sw.rate":"இது மணிக்கு {g} mm (மில்லிமீட்டர்) வளர்கிறது, தண்டு {w} mm அகலம்.","sw.idea":"தாவரங்கள் <b>ஒரு பக்கம் வேகமாக வளர்வதால்</b> வளைகின்றன. <b>ஆக்சின்</b> எனும் தாவர ஹார்மோன் (வேதித் தூதுவர்) எந்தப் பக்கம் அதிகம் வளர வேண்டும் என்பதைக் கட்டுப்படுத்துகிறது. ஒன்றை நோக்கி அல்லது அதிலிருந்து விலகி வளைவது <b>திசைசார் இயக்கம்</b>.","sw.none":"இங்கே இரு பக்கமும் சமமாக வளர்கின்றன, எனவே தண்டு {G} mm நேராக வளர்கிறது, <b>வளையாது</b>.","sw.grow":"{T} h (மணி) இல் இது {g} × {T} = {G} mm வளர்கிறது. ஒரு பக்கம் {d} % அதிகம் வளர்கிறது: {G} × {d} % = <b>{dL} mm கூடுதல்</b>.","sw.bend":"{w} mm அகலத் தண்டில் ஒரு பக்கம் {dL} mm நீளமாக இருந்தால் அது வளைகிறது: {dL} ÷ {w} = {rad} ரேடியன் (கோண அலகு; 1 ரேடியன் ≈ 57.3°) ≈ <b>{th}°</b>.","sw.coil":"இது குச்சியைச் சுற்றிச் சுருண்டுகொண்டே இருக்கிறது.","sw.capDown":"ஆனால் முனை கீழ்நோக்கியதும் சுமார் {c}° இல் இது நின்றுவிடுகிறது.","sw.capLight":"ஆனால் முனை ஒளியை நோக்கியதும் சுமார் {c}° இல் இது நின்றுவிடுகிறது.","sw.x_window":"ஆக்சின் நிழல் பக்கத்துக்கு நகர்கிறது, அந்தப் பக்கம் வேகமாக வளர்கிறது, எனவே தளிர் ஒளியை நோக்கி வளைகிறது.","sw.x_root":"வேர்களில் ஆக்சின் கீழ்ப் பக்கத்தை மெதுவாக்குகிறது, எனவே வேர் ஈர்ப்புடன் கீழே வளைகிறது.","sw.x_sunflower":"அதன் தண்டின் பக்கங்கள் மாறி மாறி வேகமாக வளர்கின்றன, எனவே இளம் மொட்டு சூரியனைப் பின்தொடர்கிறது.","sw.x_creeper":"குச்சியைத் தொடும் பக்கம் மெதுவாக வளர்கிறது, எனவே பற்றுக்கம்பி அதைச் சுற்றிச் சுருள்கிறது.","sw.try":"செய்து பார்: \"ஒரு பக்கக் கூடுதல் வளர்ச்சி\" நகர்த்தியை உயர்த்தி, தண்டு மேலும் வளைவதைப் பார்.",
  "g1t1":"தாவரத்தின் எல்லா அசைவுகளும் வளர்ச்சி அல்ல: தொட்டாற்சிணுங்கி இலைகள் தொட்டவுடன் சில நொடிகளில் மடங்குகின்றன, ஏனெனில் இலை அடிப்பகுதி செல்களிலிருந்து நீர் வெளியேறுகிறது. திசையைச் சாராத இந்த வேகமான அசைவு திசைசாரா இயக்கம்; திசைசார் இயக்கங்கள் தூண்டலை நோக்கியோ விலகியோ மெதுவாக வளர்வது.","g1q":"திசைசார் இயக்கமா திசைசாரா இயக்கமா? {x}","g1i.mim":"தொட்டால் தொட்டாற்சிணுங்கி இலைகள் மடங்குகின்றன","g1i.sh":"நாற்று சாளரத்தை நோக்கி வளைகிறது","g1i.rt":"வேர் கீழ்நோக்கி வளர்கிறது","g1i.tdr":"பட்டாணிப் பற்றுக்கம்பி குச்சியைச் சுற்றுகிறது","g1i.fl":"சில பூக்கள் இரவில் மூடுகின்றன","g1s1":"திசைசார் இயக்கம்: தூண்டலின் திசையை நோக்கியோ விலகியோ மெதுவான வளர்ச்சி","g1s2":"திசைசாரா இயக்கம்: தூண்டலின் திசையைச் சாராத வேகமான அசைவு","g1a.mim":"திசைசாரா இயக்கம் (தொடுதல்)","g1a.sh":"திசைசார் இயக்கம் (ஒளி நாட்டம்)","g1a.rt":"திசைசார் இயக்கம் (புவி நாட்டம்)","g1a.tdr":"திசைசார் இயக்கம் (தொடு நாட்டம்)","g1a.fl":"திசைசாரா இயக்கம் (ஒளி/இருள்)",
  "name":"தாவரத் துலங்கல்கள்: சார்பசைவுகள்",
  "fsub":"வளையும் கோணம் (ரேடியன்) = ஒரு பக்கக் கூடுதல் வளர்ச்சி ΔL ÷ தண்டின் தடிமன் w; ΔL = வளர்ச்சி வீதம் × நேரம் × % வேறுபாடு",
  "idea":"தாவரங்கள் ஒரு பக்கம் வேகமாக வளர்ந்து வளைகின்றன. ஆக்சின் ஹார்மோன் தண்டின் நிழல் பக்கம் சேர்கிறது, அந்தப் பக்கம் அதிகம் வளர்ந்து தண்டு ஒளியை நோக்கித் திரும்புகிறது. வேர்களில் கீழ்ப் பக்க ஆக்சின் வளர்ச்சியைக் குறைக்கிறது, எனவே வேர்கள் கீழே திரும்புகின்றன.",
  "p.g":"வளர்ச்சி வீதம் g","p.d":"ஒரு பக்கக் கூடுதல் வளர்ச்சி d","p.T":"நேரம் T","p.w":"தண்டின் தடிமன் w",
  "ex.window":"🪴 சன்னலை நோக்கி வளையும் தொட்டிச் செடி","ex.root":"🌱 கீழ்நோக்கி வளரும் வேர்கள்","ex.sunflower":"🌻 சூரியனைப் பின்தொடரும் சூரியகாந்தி","ex.creeper":"🌿 கொடியின் பற்றுக்கம்பி",
  "v.fast":"வேகப் பக்க வளர்ச்சி","v.slow":"மெதுவான பக்க வளர்ச்சி","v.dL":"கூடுதல் வளர்ச்சி ΔL","v.th":"வளையும் கோணம் θ","v.shown":"காட்சியில் வளைவு",
  "u.rad":"ரேடியன்","c.aux":"அதிக ஆக்சின்","c.stim.window":"ஒளி","c.stim.root":"புவியீர்ப்பு","c.stim.sunflower":"சூரியன்","c.stim.creeper":"பற்றுக்கோல்",
  "c.t":"{t} மணி நேரத்தில்: {th}° வளைவு","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} ரேடியன் ≈ {th}°","c.grow":"ஒவ்வொரு பக்க வளர்ச்சி","c.fast":"வேகப் பக்கம்","c.slow":"மெதுவான பக்கம்",
  "t1":"{T} மணி நேரத்தில் தண்டு சுமார் {G} mm வளர்கிறது, ஒரு பக்கம் {d}% அதிகம் வளர்கிறது: ΔL = {dL} mm கூடுதல்.",
  "t2":"{w} mm தடிமனான தண்டின் ஒரு பக்கம் {dL} mm நீளமாக இருந்தால், θ = ΔL ÷ w = {r} ரேடியன் ≈ {th}° வளைகிறது.",
  "t2c":"{w} mm தடிமனான தண்டின் ஒரு பக்கம் {dL} mm நீளமாக இருந்தால் {r} ரேடியன் ≈ {th}° வளைய வேண்டும், ஆனால் நுனி தூண்டலை நோக்கியதும் சுமார் {cap}° இல் நிற்கிறது.",
  "t3.window":"சன்னல் ஒளி ஆக்சினை நிழல் பக்கம் நகர்த்துகிறது. அந்தப் பக்கம் வேகமாக வளர்கிறது, எனவே தண்டு ஒளியை நோக்கி வளைகிறது (நேர் ஒளிசார்பசைவு).",
  "t3.root":"வேர்களில் ஆக்சின் கீழ்ப் பக்கம் சேர்ந்து அங்கு வளர்ச்சியைக் குறைக்கிறது. மேல் பக்கம் வேகமாக வளர்கிறது, எனவே வேர் கீழே வளைகிறது (நேர் புவிசார்பசைவு).",
  "t3.sunflower":"இளம் சூரியகாந்தி மொட்டுகள் கிழக்கிலிருந்து மேற்காகச் சூரியனைப் பின்தொடர்கின்றன: தண்டின் கிழக்கு, மேற்குப் பக்கங்கள் மாறி மாறி வேகமாக வளர்கின்றன. மலர்ந்த பூக்கள் பெரும்பாலும் கிழக்கு நோக்கியே இருக்கின்றன.",
  "t3.creeper":"குச்சியைத் தொடும் பற்றுக்கம்பி தொடும் பக்கம் மெதுவாக வளர்கிறது, எனவே அது பற்றுக்கோலைச் சுற்றிக்கொள்கிறது (தொடு சார்பசைவு).",
  "t4":"கேளுங்கள்: தினமும் தொட்டியைத் திருப்பினால் செடி எப்படி வளரும்? (அது மீண்டும் மீண்டும் வளைகிறது, எனவே ஏறக்குறைய நேராக வளர்கிறது.)",
  "q1":"பலகையில்: தண்டு {g} mm/h வளர்கிறது, ஒரு பக்கம் {d}% அதிகம் வளர்கிறது, {T} மணி நேரம், தண்டின் தடிமன் {w} mm. அது எத்தனை டிகிரி வளையும்?",
  "a1":"θ ≈ {th}°",
  "a1c":"சூத்திரப்படி சுமார் {th}°, ஆனால் அது {cap}° இல் நிற்கிறது",
  "q2":"10 மணி நேரத்தில் தண்டின் நிழல் பக்கம் {a} mm, ஒளி பக்கம் {b} mm வளர்கிறது. தண்டின் தடிமன் {w} mm. வளையும் கோணம் என்ன?",
  "q3":"{w} mm தடிமனான வேர் {g} mm/h வளர்கிறது, அதன் மேல் பக்கம் {d}% அதிகம் வளர்கிறது. {T} மணி நேரத்தில் அது எத்தனை டிகிரி வளையும்?",
  "q4":"{w} mm தடிமனான தண்டு {g} mm/h வளர்கிறது, ஒரு பக்கம் {d}% அதிகம் வளர்கிறது. 90° (1.57 ரேடியன்) வளைய எவ்வளவு நேரம் ஆகும்?",
  "s4a":"தேவையான ΔL = 1.57 × {w} = {L} mm",
  "a4":"சுமார் {T} மணி நேரம்"
 },
 kn:{
   "sw.ex_window":"ಒಂದು ಕುಂಡದ ಗಿಡ ಬಿಸಿಲು ಬೀಳುವ ಕಿಟಕಿಯ ಪಕ್ಕ ಇದೆ.","sw.ex_root":"ಒಂದು ಬೀಜ ಮೊಳಕೆಯೊಡೆದು, ಅದರ ಬೇರು ಬೆಳೆಯಲು ಆರಂಭಿಸುತ್ತದೆ.","sw.ex_sunflower":"ಆಕಾಶದಲ್ಲಿ ಸೂರ್ಯ ಸಾಗುವಾಗ ಹೊಲದಲ್ಲಿ ಒಂದು ಎಳೆಯ ಸೂರ್ಯಕಾಂತಿ ಬೆಳೆಯುತ್ತದೆ.","sw.ex_creeper":"ಬಳ್ಳಿಯ ತೆಳು ಸುರುಳಿತಂತು ಒಂದು ಕೋಲನ್ನು ಮುಟ್ಟುತ್ತದೆ.","sw.rate":"ಇದು ಗಂಟೆಗೆ {g} mm (ಮಿಲಿಮೀಟರ್) ಬೆಳೆಯುತ್ತದೆ, ಕಾಂಡ {w} mm ಅಗಲ.","sw.idea":"ಸಸ್ಯಗಳು <b>ಒಂದು ಬದಿಯಲ್ಲಿ ವೇಗವಾಗಿ ಬೆಳೆಯುವ</b> ಮೂಲಕ ಬಾಗುತ್ತವೆ. <b>ಆಕ್ಸಿನ್</b> ಎಂಬ ಸಸ್ಯ ಹಾರ್ಮೋನ್ (ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕ) ಯಾವ ಬದಿ ಹೆಚ್ಚು ಬೆಳೆಯಬೇಕು ಎಂದು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಯಾವುದರ ಕಡೆಗೆ ಅಥವಾ ಅದರಿಂದ ದೂರ ಬಾಗುವುದೇ <b>ಅನುವರ್ತನೆ</b>.","sw.none":"ಇಲ್ಲಿ ಎರಡೂ ಬದಿ ಸಮವಾಗಿ ಬೆಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಕಾಂಡ {G} mm ನೇರವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, <b>ಬಾಗುವುದಿಲ್ಲ</b>.","sw.grow":"{T} h (ಗಂಟೆ) ಯಲ್ಲಿ ಇದು {g} × {T} = {G} mm ಬೆಳೆಯುತ್ತದೆ. ಒಂದು ಬದಿ {d} % ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ: {G} × {d} % = <b>{dL} mm ಹೆಚ್ಚುವರಿ</b>.","sw.bend":"{w} mm ಅಗಲದ ಕಾಂಡದಲ್ಲಿ ಒಂದು ಬದಿ {dL} mm ಉದ್ದವಾದರೆ ಅದು ಬಾಗುತ್ತದೆ: {dL} ÷ {w} = {rad} ರೇಡಿಯನ್ (ಕೋನದ ಏಕಮಾನ; 1 ರೇಡಿಯನ್ ≈ 57.3°) ≈ <b>{th}°</b>.","sw.coil":"ಇದು ಕೋಲಿನ ಸುತ್ತ ಸುತ್ತಿಕೊಳ್ಳುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.capDown":"ಆದರೆ ತುದಿ ಕೆಳಮುಖವಾದ ಕೂಡಲೇ ಸುಮಾರು {c}° ಯಲ್ಲಿ ಇದು ನಿಲ್ಲುತ್ತದೆ.","sw.capLight":"ಆದರೆ ತುದಿ ಬೆಳಕಿನತ್ತ ತಿರುಗಿದ ಕೂಡಲೇ ಸುಮಾರು {c}° ಯಲ್ಲಿ ಇದು ನಿಲ್ಲುತ್ತದೆ.","sw.x_window":"ಆಕ್ಸಿನ್ ನೆರಳಿನ ಬದಿಗೆ ಸರಿಯುತ್ತದೆ, ಆ ಬದಿ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಚಿಗುರು ಬೆಳಕಿನತ್ತ ಬಾಗುತ್ತದೆ.","sw.x_root":"ಬೇರುಗಳಲ್ಲಿ ಆಕ್ಸಿನ್ ಕೆಳಬದಿಯನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇರು ಗುರುತ್ವದೊಂದಿಗೆ ಕೆಳಕ್ಕೆ ಬಾಗುತ್ತದೆ.","sw.x_sunflower":"ಅದರ ಕಾಂಡದ ಬದಿಗಳು ಸರದಿಯಂತೆ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಳೆಯ ಮೊಗ್ಗು ಸೂರ್ಯನನ್ನು ಹಿಂಬಾಲಿಸುತ್ತದೆ.","sw.x_creeper":"ಕೋಲನ್ನು ಮುಟ್ಟುವ ಬದಿ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸುರುಳಿತಂತು ಅದರ ಸುತ್ತ ಸುತ್ತಿಕೊಳ್ಳುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಒಂದು ಬದಿಯ ಹೆಚ್ಚುವರಿ ಬೆಳವಣಿಗೆ\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಕಾಂಡ ಇನ್ನಷ್ಟು ಬಾಗುವುದನ್ನು ನೋಡು.",
  "g1t1":"ಸಸ್ಯದ ಪ್ರತಿ ಚಲನೆಯೂ ಬೆಳವಣಿಗೆಯಲ್ಲ: ಮುಟ್ಟಿದರೆ ಮುನಿ ಎಲೆಗಳು ಮುಟ್ಟಿದ ಕೆಲವೇ ಕ್ಷಣಗಳಲ್ಲಿ ಮುದುಡುತ್ತವೆ, ಏಕೆಂದರೆ ಎಲೆಯ ಬುಡದ ಜೀವಕೋಶಗಳಿಂದ ನೀರು ಹೊರಹೋಗುತ್ತದೆ. ದಿಕ್ಕನ್ನು ಅವಲಂಬಿಸದ ಈ ವೇಗದ ಚಲನೆ ನಾಸ್ಟಿಕ್ ಚಲನೆ; ಅನುವರ್ತನೆಗಳು ಪ್ರಚೋದನೆಯ ಕಡೆಗೆ ಅಥವಾ ದೂರ ನಿಧಾನ ಬೆಳವಣಿಗೆ.","g1q":"ಅನುವರ್ತನೆಯೇ ನಾಸ್ಟಿಕ್ ಚಲನೆಯೇ? {x}","g1i.mim":"ಮುಟ್ಟಿದಾಗ ಮುಟ್ಟಿದರೆ ಮುನಿ ಎಲೆ ಮುದುಡುತ್ತದೆ","g1i.sh":"ಸಸಿ ಕಿಟಕಿಯ ಕಡೆ ಬಾಗುತ್ತದೆ","g1i.rt":"ಬೇರು ಕೆಳಕ್ಕೆ ಬೆಳೆಯುತ್ತದೆ","g1i.tdr":"ಬಟಾಣಿ ಸುರುಳಿಬಳ್ಳಿ ಕೋಲಿಗೆ ಸುತ್ತುತ್ತದೆ","g1i.fl":"ಕೆಲವು ಹೂಗಳು ರಾತ್ರಿ ಮುಚ್ಚುತ್ತವೆ","g1s1":"ಅನುವರ್ತನೆ: ಪ್ರಚೋದನೆಯ ದಿಕ್ಕಿನ ಕಡೆ ಅಥವಾ ದೂರ ನಿಧಾನ ಬೆಳವಣಿಗೆ","g1s2":"ನಾಸ್ಟಿಕ್ ಚಲನೆ: ಪ್ರಚೋದನೆಯ ದಿಕ್ಕನ್ನು ಅವಲಂಬಿಸದ ವೇಗದ ಚಲನೆ","g1a.mim":"ನಾಸ್ಟಿಕ್ ಚಲನೆ (ಸ್ಪರ್ಶ)","g1a.sh":"ಅನುವರ್ತನೆ (ದ್ಯುತಿ ಅನುವರ್ತನೆ)","g1a.rt":"ಅನುವರ್ತನೆ (ಗುರುತ್ವ ಅನುವರ್ತನೆ)","g1a.tdr":"ಅನುವರ್ತನೆ (ಸ್ಪರ್ಶ ಅನುವರ್ತನೆ)","g1a.fl":"ನಾಸ್ಟಿಕ್ ಚಲನೆ (ಬೆಳಕು/ಕತ್ತಲು)",
  "name":"ಸಸ್ಯಗಳ ಪ್ರತಿಕ್ರಿಯೆಗಳು: ಅನುವರ್ತನೆಗಳು",
  "fsub":"ಬಾಗುವ ಕೋನ (ರೇಡಿಯನ್) = ಒಂದು ಬದಿಯ ಹೆಚ್ಚುವರಿ ಬೆಳವಣಿಗೆ ΔL ÷ ಕಾಂಡದ ದಪ್ಪ w; ΔL = ಬೆಳವಣಿಗೆ ದರ × ಸಮಯ × % ವ್ಯತ್ಯಾಸ",
  "idea":"ಸಸ್ಯಗಳು ಒಂದು ಬದಿಯಲ್ಲಿ ವೇಗವಾಗಿ ಬೆಳೆದು ಬಾಗುತ್ತವೆ. ಆಕ್ಸಿನ್ ಹಾರ್ಮೋನ್ ಕಾಂಡದ ನೆರಳಿನ ಬದಿಯಲ್ಲಿ ಸೇರುತ್ತದೆ, ಆ ಬದಿ ಹೆಚ್ಚು ಬೆಳೆದು ಕಾಂಡ ಬೆಳಕಿನ ಕಡೆ ತಿರುಗುತ್ತದೆ. ಬೇರುಗಳಲ್ಲಿ ಕೆಳಬದಿಯ ಆಕ್ಸಿನ್ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಧಾನಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇರುಗಳು ಕೆಳಗೆ ತಿರುಗುತ್ತವೆ.",
  "p.g":"ಬೆಳವಣಿಗೆ ದರ g","p.d":"ಒಂದು ಬದಿಯ ಹೆಚ್ಚುವರಿ ಬೆಳವಣಿಗೆ d","p.T":"ಸಮಯ T","p.w":"ಕಾಂಡದ ದಪ್ಪ w",
  "ex.window":"🪴 ಕಿಟಕಿಯ ಕಡೆ ಬಾಗುವ ಕುಂಡದ ಸಸ್ಯ","ex.root":"🌱 ಕೆಳಗೆ ಬೆಳೆಯುವ ಬೇರುಗಳು","ex.sunflower":"🌻 ಸೂರ್ಯನನ್ನು ಹಿಂಬಾಲಿಸುವ ಸೂರ್ಯಕಾಂತಿ","ex.creeper":"🌿 ಬಳ್ಳಿಯ ಸುರುಳಿತಂತು",
  "v.fast":"ವೇಗದ ಬದಿಯ ಬೆಳವಣಿಗೆ","v.slow":"ನಿಧಾನ ಬದಿಯ ಬೆಳವಣಿಗೆ","v.dL":"ಹೆಚ್ಚುವರಿ ಬೆಳವಣಿಗೆ ΔL","v.th":"ಬಾಗುವ ಕೋನ θ","v.shown":"ದೃಶ್ಯದಲ್ಲಿ ಬಾಗು",
  "u.rad":"ರೇಡಿಯನ್","c.aux":"ಹೆಚ್ಚು ಆಕ್ಸಿನ್","c.stim.window":"ಬೆಳಕು","c.stim.root":"ಗುರುತ್ವ","c.stim.sunflower":"ಸೂರ್ಯ","c.stim.creeper":"ಆಧಾರ",
  "c.t":"{t} ಗಂಟೆಯ ನಂತರ: {th}° ಬಾಗಿದೆ","c.dL":"ΔL = {dL} mm","c.th":"θ = {r} ರೇಡಿಯನ್ ≈ {th}°","c.grow":"ಪ್ರತಿ ಬದಿಯ ಬೆಳವಣಿಗೆ","c.fast":"ವೇಗದ ಬದಿ","c.slow":"ನಿಧಾನ ಬದಿ",
  "t1":"{T} ಗಂಟೆಗಳಲ್ಲಿ ಕಾಂಡ ಸುಮಾರು {G} mm ಬೆಳೆಯುತ್ತದೆ, ಒಂದು ಬದಿ {d}% ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ: ΔL = {dL} mm ಹೆಚ್ಚುವರಿ.",
  "t2":"{w} mm ದಪ್ಪದ ಕಾಂಡದ ಒಂದು ಬದಿ {dL} mm ಉದ್ದವಾಗಿದ್ದರೆ, θ = ΔL ÷ w = {r} ರೇಡಿಯನ್ ≈ {th}° ಬಾಗುತ್ತದೆ.",
  "t2c":"{w} mm ದಪ್ಪದ ಕಾಂಡದ ಒಂದು ಬದಿ {dL} mm ಉದ್ದವಾಗಿದ್ದರೆ {r} ರೇಡಿಯನ್ ≈ {th}° ಬಾಗಬೇಕು, ಆದರೆ ತುದಿ ಪ್ರಚೋದನೆಯ ಕಡೆ ತಿರುಗಿದ ಕೂಡಲೇ ಸುಮಾರು {cap}° ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.",
  "t3.window":"ಕಿಟಕಿಯ ಬೆಳಕು ಆಕ್ಸಿನ್ ಅನ್ನು ನೆರಳಿನ ಬದಿಗೆ ಸರಿಸುತ್ತದೆ. ಆ ಬದಿ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಾಂಡ ಬೆಳಕಿನ ಕಡೆ ಬಾಗುತ್ತದೆ (ಧನಾತ್ಮಕ ದ್ಯುತಿ ಅನುವರ್ತನೆ).",
  "t3.root":"ಬೇರುಗಳಲ್ಲಿ ಆಕ್ಸಿನ್ ಕೆಳಬದಿಯಲ್ಲಿ ಸೇರಿ ಅಲ್ಲಿ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಧಾನಿಸುತ್ತದೆ. ಮೇಲ್ಬದಿ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇರು ಕೆಳಗೆ ಬಾಗುತ್ತದೆ (ಧನಾತ್ಮಕ ಗುರುತ್ವಾನುವರ್ತನೆ).",
  "t3.sunflower":"ಎಳೆಯ ಸೂರ್ಯಕಾಂತಿ ಮೊಗ್ಗುಗಳು ಪೂರ್ವದಿಂದ ಪಶ್ಚಿಮಕ್ಕೆ ಸೂರ್ಯನನ್ನು ಹಿಂಬಾಲಿಸುತ್ತವೆ: ಕಾಂಡದ ಪೂರ್ವ ಮತ್ತು ಪಶ್ಚಿಮ ಬದಿಗಳು ಸರದಿಯಾಗಿ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ. ಅರಳಿದ ಹೂವುಗಳು ಹೆಚ್ಚಾಗಿ ಪೂರ್ವದ ಕಡೆಯೇ ಇರುತ್ತವೆ.",
  "t3.creeper":"ಕೋಲನ್ನು ಮುಟ್ಟುವ ಸುರುಳಿತಂತು ಮುಟ್ಟುವ ಬದಿಯಲ್ಲಿ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಆಧಾರದ ಸುತ್ತ ಸುತ್ತಿಕೊಳ್ಳುತ್ತದೆ (ಸ್ಪರ್ಶಾನುವರ್ತನೆ).",
  "t4":"ಕೇಳಿ: ಪ್ರತಿದಿನ ಕುಂಡವನ್ನು ತಿರುಗಿಸಿದರೆ ಸಸ್ಯ ಹೇಗೆ ಬೆಳೆಯುತ್ತದೆ? (ಅದು ಮತ್ತೆ ಮತ್ತೆ ಬಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಹುತೇಕ ನೇರವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.)",
  "q1":"ಫಲಕದ ಮೇಲೆ: ಕಾಂಡ {g} mm/h ಬೆಳೆಯುತ್ತದೆ, ಒಂದು ಬದಿ {d}% ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ, {T} ಗಂಟೆ, ಕಾಂಡದ ದಪ್ಪ {w} mm. ಅದು ಎಷ್ಟು ಡಿಗ್ರಿ ಬಾಗುತ್ತದೆ?",
  "a1":"θ ≈ {th}°",
  "a1c":"ಸೂತ್ರದ ಪ್ರಕಾರ ಸುಮಾರು {th}°, ಆದರೆ ಅದು {cap}° ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ",
  "q2":"10 ಗಂಟೆಗಳಲ್ಲಿ ಕಾಂಡದ ನೆರಳಿನ ಬದಿ {a} mm, ಬೆಳಕಿನ ಬದಿ {b} mm ಬೆಳೆಯುತ್ತದೆ. ಕಾಂಡದ ದಪ್ಪ {w} mm. ಬಾಗುವ ಕೋನ ಎಷ್ಟು?",
  "q3":"{w} mm ದಪ್ಪದ ಬೇರು {g} mm/h ಬೆಳೆಯುತ್ತದೆ, ಅದರ ಮೇಲ್ಬದಿ {d}% ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ. {T} ಗಂಟೆಗಳಲ್ಲಿ ಅದು ಎಷ್ಟು ಡಿಗ್ರಿ ಬಾಗುತ್ತದೆ?",
  "q4":"{w} mm ದಪ್ಪದ ಕಾಂಡ {g} mm/h ಬೆಳೆಯುತ್ತದೆ, ಒಂದು ಬದಿ {d}% ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ. 90° (1.57 ರೇಡಿಯನ್) ಬಾಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s4a":"ಬೇಕಾದ ΔL = 1.57 × {w} = {L} mm",
  "a4":"ಸುಮಾರು {T} ಗಂಟೆ"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, trop = route-boost words;
// mmw = "mm" words after a number; perw / hourw = what follows "mm" for a growth rate; perhw = "per hour" written before the number;
// pctw = per-cent words; hourw / dayw = time words after a number
kw:{
  en:{law:["tropism","phototrop","gravitrop","geotrop","thigmotrop","heliotrop","auxin","plant response"],
    ex:{window:["window","houseplant","towards the light","toward the light"],root:["roots","root grows","root bends","bend down","bends down"],sunflower:["sunflower","follow the sun","follows the sun"],creeper:["creeper","tendril","climbing plant","coils"]},
    param:{g:["growth"],d:["difference"],T:["time"],w:["width"]},
    trop:["tropism","phototrop","gravitrop","geotrop","thigmotrop","heliotrop","auxin","plant response"],
    mmw:["mm","millimet"],perw:["per","an hour","a hour","each","every"],perhw:["per hour","an hour"],hourw:["hour","hr"],dayw:["day"],pctw:["percent","per cent"]},
  es:{law:["tropismo","fototropismo","gravitropismo","geotropismo","tigmotropismo","auxina","se inclina hacia"],
    ex:{window:["ventana","maceta"],root:["raíz","raíces"],sunflower:["girasol","sigue al sol"],creeper:["enredadera","zarcillo","trepadora"]},
    param:{g:["crecimiento"],T:["tiempo"],w:["grosor"]},
    trop:["tropismo","fototropismo","gravitropismo","geotropismo","tigmotropismo","auxina"],
    mmw:["mm","milímetro"],perw:["por","cada"],perhw:["por hora"],hourw:["hora"],dayw:["día"],pctw:["por ciento"]},
  hi:{law:["अनुवर्तन","प्रकाशानुवर्तन","गुरुत्वानुवर्तन","स्पर्शानुवर्तन","ऑक्सिन"],
    ex:{window:["खिड़की","गमले"],root:["जड़ें","जड़ नीचे"],sunflower:["सूरजमुखी"],creeper:["बेल","प्रतान","लता"]},
    param:{g:["वृद्धि दर"],w:["मोटाई"]},
    trop:["अनुवर्तन","प्रकाशानुवर्तन","गुरुत्वानुवर्तन","स्पर्शानुवर्तन","ऑक्सिन"],
    mmw:["मिमी","मि.मी"],perw:["प्रति","हर"],perhw:["प्रति घंटा","हर घंटे"],hourw:["घंट"],dayw:["दिन"],pctw:["प्रतिशत"]},
  te:{law:["అనువర్తన","కాంతి అనువర్తనం","గురుత్వానువర్తన","స్పర్శానువర్తన","ఆక్సిన్"],
    ex:{window:["కిటికీ","కుండీ"],root:["వేర్లు","వేరు కిందికి"],sunflower:["పొద్దుతిరుగుడు"],creeper:["నులితీగ","తీగ మొక్క","పాకే మొక్క"]},
    param:{g:["పెరుగుదల రేటు"],w:["మందం"]},
    trop:["అనువర్తన","కాంతి అనువర్తనం","గురుత్వానువర్తన","స్పర్శానువర్తన","ఆక్సిన్"],
    mmw:["మి.మీ","మిల్లీమీటర్"],perw:["ప్రతి"],perhw:["గంటకు","ప్రతి గంట"],hourw:["గంట"],dayw:["రోజు","రోజుల"],pctw:["శాతం"]},
  ta:{law:["சார்பசைவு","ஒளிசார்பசைவு","புவிசார்பசைவு","தொடு சார்பசைவு","ஆக்சின்"],
    ex:{window:["சன்னல்","தொட்டி"],root:["வேர்கள்","வேர் கீழ்"],sunflower:["சூரியகாந்தி"],creeper:["பற்றுக்கம்பி","படர்கொடி","ஏறு கொடி"]},
    param:{g:["வளர்ச்சி வீத"],w:["தடிமன்"]},
    trop:["சார்பசைவு","ஒளிசார்பசைவு","புவிசார்பசைவு","ஆக்சின்"],
    mmw:["மி.மீ","மில்லிமீட்டர்"],perw:["ஒவ்வொரு"],perhw:["மணிக்கு"],hourw:["மணி"],dayw:["நாள்","நாட்கள்"],pctw:["சதவீத"]},
  kn:{law:["ಅನುವರ್ತನೆ","ದ್ಯುತಿ ಅನುವರ್ತನೆ","ಗುರುತ್ವಾನುವರ್ತನೆ","ಸ್ಪರ್ಶಾನುವರ್ತನೆ","ಆಕ್ಸಿನ್"],
    ex:{window:["ಕಿಟಕಿ","ಕುಂಡ"],root:["ಬೇರು"],sunflower:["ಸೂರ್ಯಕಾಂತಿ"],creeper:["ಬಳ್ಳಿ","ಸುರುಳಿತಂತು"]},
    param:{g:["ಬೆಳವಣಿಗೆ ದರ"],w:["ದಪ್ಪ"]},
    trop:["ಅನುವರ್ತನೆ","ದ್ಯುತಿ ಅನುವರ್ತನೆ","ಗುರುತ್ವಾನುವರ್ತನೆ","ಸ್ಪರ್ಶಾನುವರ್ತನೆ","ಆಕ್ಸಿನ್"],
    mmw:["ಮಿ.ಮೀ","ಮಿಲಿಮೀಟರ್"],perw:["ಪ್ರತಿ"],perhw:["ಗಂಟೆಗೆ","ಪ್ರತಿ ಗಂಟೆ"],hourw:["ಗಂಟೆ"],dayw:["ದಿನ"],pctw:["ಶೇಕಡ"]}
}
});
})(window.TB);
