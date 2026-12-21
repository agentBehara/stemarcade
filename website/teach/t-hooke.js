// Hooke's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='hooke', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
// a zig-zag spring from (x,y1) down to (x,y2)
function coil(c,x,y1,y2,w,n,col,lw){ const e=Math.min(8,(y2-y1)*0.1), L=y2-y1-2*e; c.save(); c.strokeStyle=col; c.lineWidth=lw||3; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y1+e);
  for(let i=0;i<n*2;i++) c.lineTo(x+(i%2?w:-w),y1+e+(i+0.5)*L/(n*2)); c.lineTo(x,y2-e); c.lineTo(x,y2); c.stroke(); c.restore(); }
// a two-headed measuring line with a value tag
function span(c,x,y1,y2,txt,col){ c.save(); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x-12,y1); c.lineTo(x+12,y1); c.stroke(); c.setLineDash([]);
  if(Math.abs(y2-y1)>6){ c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke(); [[y1,1],[y2,-1]].forEach(([y,s])=>{ c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y+6*s*Math.sign(y2-y1)); c.lineTo(x+5,y+6*s*Math.sign(y2-y1)); c.closePath(); c.fill(); }); }
  c.restore(); label(c,txt,x+14,(y1+y2)/2,col,16,'left'); }
TB.topic({
id:ID, subj:'phy', ord:4, short:"F = kx",
hint:["force"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'x = F ÷ k',
params:{ F:{l:'p.F',u:'N',min:0,max:5000,step:1,kind:'force'}, k:{l:'p.k',u:'N/m',min:10,max:50000,step:10} },
examples:[   // lim = this object's elastic limit (m); px = pixels of stretch drawn at the limit
  {id:'market',set:{F:49,k:490},lim:0.2,px:70},
  {id:'car',set:{F:3000,k:30000},lim:0.2,px:70},
  {id:'trampoline',set:{F:1200,k:4000},lim:0.8,px:80},
  {id:'bungee',set:{F:700,k:70},lim:30,px:130}
],
calc(p){ const x=p.F/p.k; return {x,cm:x*100,E:0.5*p.k*x*x,m:p.F/G}; },
vals(p,r,ex){ return [[tx('v.F'),fmt(p.F)+' N'],[tx('v.m'),fmt(r.m)+' kg'],[tx('v.k'),fmt(p.k)+' N/m'],[tx('v.x'),fmt(r.x)+' m ('+fmt(r.cm)+' cm)'],[tx('v.E'),fmt(r.E)+' J'],[tx('v.lim'),fmt(ex.lim)+' m'],
  [tx('v.state'),r.x>ex.lim?tx('v.over'):tx('v.ok')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const F=fmt(p.F), k=fmt(p.k), out=[], S=(k,v)=>tx('sw.'+k,v), v={F,k,m:fmt(r.m),x:fmt(r.x),cm:fmt(r.cm),lim:fmt(ex.lim),E:fmt(r.E)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ids=['market','car','trampoline','bungee'];
  if(ids.includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea',v));
  out.push(p.F===0?S('zero'):S('calc',v));
  out.push(r.x>ex.lim?S('over',v):S('within',v)+(ids.includes(ex.id)?' '+S(ex.id+'2',v):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{F:fmt(p.F),k:fmt(p.k),x:fmt(r.x),cm:fmt(r.cm)}),
  r.x>ex.lim?tx('t2b',{x:fmt(r.x),lim:fmt(ex.lim)}):tx('t2',{x2:fmt(2*r.x),F2:fmt(2*p.F),lim:fmt(ex.lim)}),
  tx('t3'), tx('t4.'+ex.id,{mm:fmt(G/p.k*1000),E:fmt(r.E)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, tt=done?99:t%7;
  // the spring settles (a damped bounce) to its stretch; the graph dot runs up the line
  const eq=clamp(r.x/ex.lim,0,1.5)*ex.px, ext=Math.min(eq*(1-Math.exp(-0.7*tt)*Math.cos(4.2*tt)),ex.px*1.6), cx=220;
  const ink=THEME.ink, xs='x = '+fmt(r.x)+' m', Fs='F = '+fmt(p.F)+' N';
  if(ex.id==='market'){
    c.fillStyle='#e85d3a'; for(let i=0;i<8;i++){ c.fillStyle=i%2?'#f4f1e6':'#e85d3a'; c.fillRect(i*55,0,55,26); }
    c.fillStyle='#8d6e63'; c.fillRect(20,508,420,32); c.fillStyle='#6d4c41'; c.fillRect(20,508,420,8);
    c.fillStyle='#795548'; c.fillRect(120,36,200,10); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(cx,46); c.lineTo(cx,64); c.stroke();
    c.fillStyle='#cfd8dc'; rr(c,cx-34,64,68,228,12); c.fill(); c.strokeStyle='#78909c'; c.lineWidth=2; c.stroke();
    c.fillStyle='#455a64'; for(let i=0;i<=10;i++){ c.fillRect(cx+12,176+i*15,i%5?10:18,2); }
    const ys=166+ext; coil(c,cx-6,76,ys,12,9,'#546e7a',3);
    c.fillStyle='#e53935'; c.beginPath(); c.moveTo(cx+6,ys); c.lineTo(cx+20,ys-6); c.lineTo(cx+20,ys+6); c.closePath(); c.fill();
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(cx-6,ys); c.lineTo(cx-6,ys+130); c.stroke();
    const by=ys+130; c.fillStyle='#a1887f'; rr(c,cx-50,by,88,58,12); c.fill(); c.fillStyle='#e53935'; [[-30,14],[-6,10],[18,16],[-18,30],[10,34]].forEach(([dx,dy])=>{ c.beginPath(); c.arc(cx+dx-6,by+dy,10,0,7); c.fill(); });
    span(c,cx+70,166,ys,xs,THEME.vel); arrow(c,cx-6,by+60,cx-6,by+100,THEME.force); label(c,Fs,cx+60,by+40,THEME.force,16,'left');
  } else if(ex.id==='car'){
    c.fillStyle='#3b3f48'; c.fillRect(0,470,440,70); c.fillStyle='#f5f5f5'; for(let i=0;i<440;i+=70) c.fillRect(i,500,36,5);
    const top=392-140, yb=top+ext; // body bottom moves down as the spring is squashed
    c.fillStyle='#d84315'; rr(c,30,yb-100,360,100,18); c.fill(); c.fillStyle='#9fd8ff'; rr(c,70,yb-88,110,40,8); c.fill(); rr(c,200,yb-88,110,40,8); c.fill();
    c.fillStyle='#212121'; c.beginPath(); c.arc(cx,430,40,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(cx,430,15,0,7); c.fill();
    c.fillStyle='#455a64'; c.fillRect(cx-30,388,60,8); coil(c,cx,yb,390,18,6,'#ffca28',5);
    span(c,410,top,yb,xs,THEME.vel); arrow(c,cx,yb-170,cx,yb-110,THEME.force); label(c,Fs,cx+40,yb-150,THEME.force,16,'left');
  } else if(ex.id==='trampoline'){
    c.fillStyle='#7cb342'; c.fillRect(0,470,440,70);
    c.strokeStyle='#37474f'; c.lineWidth=7; c.beginPath(); c.moveTo(70,330); c.lineTo(70,470); c.moveTo(370,330); c.lineTo(370,470); c.moveTo(60,330); c.lineTo(380,330); c.stroke();
    const my=330+ext; c.strokeStyle='#263238'; c.lineWidth=6; c.beginPath(); c.moveTo(96,334); c.quadraticCurveTo(cx,334+2*ext,344,334); c.stroke();
    [80,350].forEach(x=>{ c.save(); c.translate(x,331); c.rotate(-Math.PI/2); coil(c,0,0,x<cx?18:-18,4,3,'#90a4ae',2); c.restore(); });
    person(c,cx,my+2,1.3,'#ffa726'); span(c,404,330,my,xs,THEME.vel); arrow(c,cx+40,my-130,cx+40,my-70,THEME.force); label(c,Fs,cx+60,my-110,THEME.force,16,'left');
  } else {
    c.fillStyle='#4f8fba'; c.fillRect(0,470,440,70); c.fillStyle='#8d6e63'; c.fillRect(0,40,300,26); c.strokeStyle='#5d4037'; c.lineWidth=3; for(let i=10;i<300;i+=30){ c.beginPath(); c.moveTo(i,40); c.lineTo(i,10); c.stroke(); }
    c.beginPath(); c.moveTo(0,12); c.lineTo(300,12); c.stroke();
    const ax=240, yf=66+90+ext; coil(c,ax,66,yf,5,14,'#ab47bc',4);
    c.save(); c.translate(ax,yf); c.rotate(Math.PI); person(c,0,0,1.1,'#ff7043'); c.restore();
    span(c,ax+70,156,yf,xs,THEME.vel); arrow(c,ax-60,yf+20,ax-60,yf+80,THEME.force); label(c,Fs,ax-50,yf+100,THEME.force,16,'right');
  }
  // stretch–load graph with the elastic limit
  const gx=540, gy=460, gw=370, gh=260, Flim=p.k*ex.lim, xp=F=>F<=Flim?F/p.k:ex.lim+(F/p.k-ex.lim)*1.8;
  const Fax=Math.max(p.F,Flim*1.3,1)*1.08, Xax=xp(Fax)*1.08, X=F=>gx+gw*F/Fax, Y=x=>gy-gh*x/Xax;
  c.fillStyle=THEME.panel; rr(c,gx-16,gy-gh-14,gw+32,gh+30,10); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.moveTo(gx,gy-gh*i/4); c.lineTo(gx+gw,gy-gh*i/4); c.stroke(); }
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(Math.min(Flim,Fax)),Y(xp(Math.min(Flim,Fax)))); c.stroke();
  if(Flim<Fax){ c.strokeStyle=THEME.fric; c.setLineDash([8,6]); c.beginPath(); c.moveTo(X(Flim),Y(ex.lim)); for(let i=1;i<=12;i++){ const F=Flim+(Fax-Flim)*i/12; c.lineTo(X(F),Y(xp(F))); } c.stroke(); c.setLineDash([]); }
  c.strokeStyle=THEME.fric; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(gx,Y(ex.lim)); c.lineTo(gx+gw,Y(ex.lim)); c.stroke(); c.setLineDash([]);
  label(c,tx('c.lim'),gx+gw-4,Y(ex.lim)-14,THEME.fric,14,'right');
  const k=done?1:clamp(tt/2.5,0,1), Fn=p.F*k; c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(Fn),Y(xp(Fn)),8,0,7); c.fill();
  c.setLineDash([3,4]); c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(p.F),gy); c.lineTo(X(p.F),Y(xp(p.F))); c.lineTo(gx,Y(xp(p.F))); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(Xax/1.08),gx-6,Y(Xax/1.08)); c.fillText('0',gx-6,gy);
  c.textAlign='center'; c.fillText(fmt(Fax/1.08),X(Fax/1.08),gy+14);
  label(c,tx('c.load'),gx+gw/2,gy+38,ink,15); label(c,tx('c.stretch'),gx-10,gy-gh-30,ink,15,'left');
  readout(c,[Fs,'k = '+fmt(p.k)+' N/m','x = F ÷ k = '+fmt(r.x)+' m','½kx² = '+fmt(r.E)+' J'],W-300,18);
  if(r.x>ex.lim) label(c,tx('c.over'),gx+gw/2,gy-gh-62,THEME.fric,17);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{F:fmt(p.F),k:fmt(p.k)}),steps:['x = F ÷ k',`x = ${fmt(p.F)} ÷ ${fmt(p.k)}`],ans:`x = ${fmt(r.x)} m (${fmt(r.cm)} cm)`};
  const m2=pick([0.5,1,2,5]), x2=pick([2,4,5,10]), F2=m2*G;
  const q2={q:tx('q2',{m:m2,x:x2}),steps:[tx('s2a',{m:m2,F:fmt(F2)}),`k = F ÷ x = ${fmt(F2)} ÷ ${x2/100}`],ans:`k = ${fmt(F2/(x2/100))} N/m`};
  const k3=pick([200,400,500,800]), x3=pick([5,10,15]);
  const q3={q:tx('q3',{k:k3,x:x3}),steps:['F = k × x',`F = ${k3} × ${x3/100}`],ans:`F = ${fmt(k3*x3/100)} N`};
  const F4=pick([10,20,40]), x4=pick([2,3,4]), f4=pick([1.5,2,3]);
  const q4={q:tx('q4',{F1:F4,x:x4,F2:F4*f4}),steps:[tx('s4a'),`x₂ = ${x4} × ${F4*f4} ÷ ${F4}`],ans:`x₂ = ${fmt(x4*f4)} cm`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  let kv=null, xv=null, Fv=null; const raw=x.raw;
  const km=/(\d+(?:\.\d+)?)\s*(k?)n\s*\/\s*(c?)m(?![a-z])/i.exec(raw);
  if(km){ kv=+km[1]*(km[2]?1000:1)/(km[3]?0.01:1); nums.filter(n=>n.at===km.index).forEach(n=>n.kind='used'); }
  if(kv==null){ const ke=/(?:^|[^a-z])k\s*=\s*(\d+(?:\.\d+)?)/.exec(q); if(ke){ kv=+ke[1]; const n=nums.find(n=>!n.kind&&n.v===kv); if(n) n.kind='used'; } }
  const cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|सें\.?मी|సెం\.?మీ|సెంటీమీటర్|செ\.?மீ|சென்டிமீட்டர்|ಸೆಂ\.?ಮೀ|ಸೆಂಟಿಮೀಟರ್|centímetro)/.exec(q);
  if(cm){ xv=+cm[1]/100; const n=nums.find(n=>!n.kind&&n.v===+cm[1]); if(n) n.kind='used'; }
  else { const ls=x.byKind('length'); if(ls[0]) xv=ls[0].v; }
  const fs=x.byKind('force'), ms=x.byKind('mass');
  if(fs[0]) Fv=fs[0].v*fs[0].f; else if(ms[0]){ Fv=ms[0].v*ms[0].f*G; }
  if(Fv!=null) setP('F',Fv,ms[0]&&!fs[0]?tx('und.m',{m:fmt(ms[0].v*ms[0].f),F:fmt(Fv)}):null);
  if(kv!=null) setP('k',kv);
  if(xv!=null&&xv>0){ if(kv==null&&Fv!=null) setP('k',Fv/xv,tx('und.k',{x:fmt(xv),k:fmt(Fv/xv)})); else if(kv!=null&&Fv==null) setP('F',kv*xv,tx('und.F',{x:fmt(xv),F:fmt(kv*xv)})); }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","market spring balance with 5 kg of tomatoes, k = 490 N/m","market",{"F":49,"k":490}],
  ["en","now double the load","market",{"F":98}],
  ["en","car suspension spring of 30000 N/m carrying 3000 N","car",{"F":3000,"k":30000}],
  ["en","a trampoline: a 1200 N landing stretches it 30 cm","trampoline",{"F":1200,"k":4000}],
  ["en","bungee cord of 70 N/m holding a 700 N jumper","bungee",{"F":700,"k":70}],
  ["es","balanza de resorte en el mercado con 5 kilos de tomates, k = 490 N/m","market",{"F":49,"k":490}],
  ["hi","बाज़ार में कमानीदार तुला पर 5 किलो टमाटर, k = 490 N/m","market",{"F":49,"k":490}],
  ["hi","बंजी रस्सी 70 N/m, कूदने वाले का भार 700 न्यूटन","bungee",{"F":700,"k":70}],
  ["te","కారు సస్పెన్షన్ స్ప్రింగ్ 30000 N/m, భారం 3000 న్యూటన్","car",{"F":3000,"k":30000}],
  ["te","మార్కెట్‌లో స్ప్రింగ్ త్రాసుపై 5 కిలోల టమాటాలు, k = 490 N/m","market",{"F":49,"k":490}],
  ["ta","டிராம்போலினில் 1200 நியூட்டன் விசை, 30 செ.மீ நீட்சி","trampoline",{"F":1200,"k":4000}],
  ["ta","கார் சஸ்பென்ஷன் சுருள்வில் 30000 N/m, சுமை 3000 நியூட்டன்","car",{"F":3000,"k":30000}],
  ["kn","ಬಂಜಿ ಹಗ್ಗ 70 N/m, ಜಿಗಿಯುವವರ ತೂಕ 700 ನ್ಯೂಟನ್","bungee",{"F":700,"k":70}],
  ["kn","ಟ್ರ್ಯಾಂಪೊಲಿನ್ ಮೇಲೆ 1200 ನ್ಯೂಟನ್ ಬಲ, 30 ಸೆಂ.ಮೀ ವಿಸ್ತರಣೆ","trampoline",{"F":1200,"k":4000}]
],
// every string, by language; keys are written without the "hooke." prefix
i18n:{
 en:{
  "sw.market":"A shopkeeper hangs {F} N (newtons: how hard it pulls down) of vegetables on a spring balance. That is the weight of about {m} kg.","sw.car":"A car's load pushes down on its spring with {F} N (newtons: how hard it pushes).","sw.trampoline":"A jumper lands on a trampoline, pushing down with {F} N (newtons: how hard it pushes).","sw.bungee":"A bungee jumper pulls the cord with {F} N (newtons: how hard it pulls).","sw.idea":"A spring stretches (or squashes) <b>in step</b> with the force: double the force, double the stretch. Its <b>stiffness</b> here is {k} N/m: it needs {k} N to stretch 1 metre.","sw.zero":"With no force, there is no stretch at all: 0 m.","sw.calc":"Stretch = force ÷ stiffness: {F} ÷ {k} = <b>{x} m</b>, that is {cm} cm.","sw.over":"Warning: that is past the <b>elastic limit</b> ({lim} m for this one). It will not spring back to its old shape, and the rule stops working.","sw.within":"That is within the elastic limit ({lim} m), so it springs back when the force is removed.","sw.market2":"Equal marks on the scale work because each kilogram stretches it the same amount.","sw.car2":"Stiff car springs only dip a little under a heavy load.","sw.trampoline2":"The springs store {E} J (joules) of energy and give it back to bounce the jumper up.","sw.bungee2":"A soft cord stretches a long way and stops the jumper gently.","sw.try":"Try it: raise the load slider and watch the dot on the straight-line graph climb toward the \"elastic limit\" line.",
  "name":"Hooke's Law",
  "fsub":"F = kx: stretch x grows in step with the load F, up to the elastic limit",
  "idea":"A spring stretches in proportion to the force on it: double the load, double the stretch.",
  "p.F":"load F","p.k":"spring constant k",
  "ex.market":"⚖️ Market spring balance","ex.car":"🚗 Car suspension","ex.trampoline":"🤸 Trampoline","ex.bungee":"🪢 Bungee cord",
  "v.F":"load (force)","v.m":"same as a mass of","v.k":"spring constant","v.x":"stretch x","v.E":"energy stored ½kx²","v.lim":"elastic limit (this object)","v.state":"Hooke's law holds?","v.ok":"yes","v.over":"no: beyond the limit",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): that is how far the spring stretches or squashes.",
  "t2":"Double the load to {F2} N and the stretch doubles to {x2} m: the graph is a straight line, up to the elastic limit ({lim} m here).",
  "t2b":"Warning: {x} m is beyond the elastic limit ({lim} m). The spring is stretched for good and F = kx no longer holds.",
  "t3":"Ask: which spring is stiffer, one with a big k or a small k? (Big k: it stretches less for the same load.)",
  "t4.market":"The scale of a spring balance has equal marks: every kilogram (9.8 N) moves the pointer the same {mm} mm.",
  "t4.car":"Car springs are stiff, so a full load lowers the car by only a few centimetres; shock absorbers stop the bouncing.",
  "t4.trampoline":"The mat and its springs store {E} J of energy and give it back as the jumper rises.",
  "t4.bungee":"A bungee cord is soft (small k), so it stretches a long way and stops the jumper gently. It must never pass its elastic limit.",
  "q1":"On the board: a load of {F} N acts on a spring with k = {k} N/m. How much does the spring stretch?",
  "q2":"A spring stretches {x} cm when a {m} kg mass hangs from it. What is its spring constant? (g = 9.8 m/s²)",
  "s2a":"Load F = mg = {m} × 9.8 = {F} N",
  "q3":"A spring with k = {k} N/m is stretched by {x} cm. What force is pulling it?",
  "q4":"A spring stretches {x} cm with a {F1} N load. How far will it stretch with {F2} N (still within its elastic limit)?",
  "s4a":"Stretch is proportional to load: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"load {m} kg → F = mg = {F} N","und.k":"stretch {x} m → k = F ÷ x = {k} N/m","und.F":"stretch {x} m → F = kx = {F} N",
  "c.load":"load F (N)","c.stretch":"stretch x (m)","c.lim":"elastic limit","c.over":"⚠ beyond the elastic limit"
 },
 es:{
  "sw.market":"Un tendero cuelga {F} N (newtons: cuánto tira hacia abajo) de verduras en una balanza de resorte. Es el peso de unos {m} kg.","sw.car":"La carga de un coche empuja hacia abajo su resorte con {F} N (newtons: cuánto empuja).","sw.trampoline":"Un saltador cae sobre una cama elástica y empuja hacia abajo con {F} N (newtons: cuánto empuja).","sw.bungee":"Un saltador de puenting tira de la cuerda con {F} N (newtons: cuánto tira).","sw.idea":"Un resorte se estira (o se aplasta) <b>al mismo paso</b> que la fuerza: doble fuerza, doble alargamiento. Su <b>rigidez</b> aquí es {k} N/m: necesita {k} N para estirarse 1 metro.","sw.zero":"Sin fuerza no hay ningún alargamiento: 0 m.","sw.calc":"Alargamiento = fuerza ÷ rigidez: {F} ÷ {k} = <b>{x} m</b>, es decir, {cm} cm.","sw.over":"Atención: eso pasa el <b>límite elástico</b> ({lim} m en este caso). No volverá a su forma de antes y la regla deja de cumplirse.","sw.within":"Eso está dentro del límite elástico ({lim} m), así que vuelve a su forma cuando se quita la fuerza.","sw.market2":"Las marcas iguales en la escala funcionan porque cada kilogramo lo estira lo mismo.","sw.car2":"Los resortes rígidos de un coche solo bajan un poco con una carga pesada.","sw.trampoline2":"Los resortes guardan {E} J (julios) de energía y la devuelven para lanzar al saltador hacia arriba.","sw.bungee2":"Una cuerda blanda se estira mucho y frena al saltador con suavidad.","sw.try":"Pruébalo: sube el control de la carga y mira cómo el punto de la gráfica en línea recta sube hacia la línea del \"límite elástico\".",
  "name":"Ley de Hooke",
  "fsub":"F = kx: el alargamiento x crece igual que la carga F, hasta el límite elástico",
  "idea":"Un resorte se alarga en proporción a la fuerza que lo estira: doble carga, doble alargamiento.",
  "p.F":"carga F","p.k":"constante elástica k",
  "ex.market":"⚖️ Balanza de resorte del mercado","ex.car":"🚗 Suspensión del coche","ex.trampoline":"🤸 Cama elástica","ex.bungee":"🪢 Cuerda de puenting",
  "v.F":"carga (fuerza)","v.m":"equivale a una masa de","v.k":"constante elástica","v.x":"alargamiento x","v.E":"energía almacenada ½kx²","v.lim":"límite elástico (este objeto)","v.state":"¿se cumple la ley de Hooke?","v.ok":"sí","v.over":"no: pasa del límite",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): eso es lo que el resorte se alarga o se comprime.",
  "t2":"Si la carga se duplica a {F2} N, el alargamiento se duplica a {x2} m: la gráfica es una recta, hasta el límite elástico ({lim} m aquí).",
  "t2b":"Atención: {x} m pasa el límite elástico ({lim} m). El resorte queda deformado para siempre y F = kx ya no se cumple.",
  "t3":"Pregunta: ¿qué resorte es más rígido, uno con k grande o con k pequeña? (k grande: se alarga menos con la misma carga.)",
  "t4.market":"La escala de una balanza de resorte tiene marcas iguales: cada kilogramo (9.8 N) mueve la aguja los mismos {mm} mm.",
  "t4.car":"Los resortes del coche son rígidos: con carga completa el coche baja solo unos centímetros; los amortiguadores frenan el rebote.",
  "t4.trampoline":"La lona y sus resortes guardan {E} J de energía y la devuelven cuando el saltador sube.",
  "t4.bungee":"La cuerda de puenting es blanda (k pequeña): se estira mucho y frena al saltador con suavidad. Nunca debe pasar su límite elástico.",
  "q1":"En la pizarra: una carga de {F} N actúa sobre un resorte con k = {k} N/m. ¿Cuánto se alarga el resorte?",
  "q2":"Un resorte se alarga {x} cm cuando cuelga de él una masa de {m} kg. ¿Cuál es su constante elástica? (g = 9.8 m/s²)",
  "s2a":"Carga F = mg = {m} × 9.8 = {F} N",
  "q3":"Un resorte con k = {k} N/m está alargado {x} cm. ¿Qué fuerza tira de él?",
  "q4":"Un resorte se alarga {x} cm con una carga de {F1} N. ¿Cuánto se alargará con {F2} N (sin pasar su límite elástico)?",
  "s4a":"El alargamiento es proporcional a la carga: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"carga {m} kg → F = mg = {F} N","und.k":"alargamiento {x} m → k = F ÷ x = {k} N/m","und.F":"alargamiento {x} m → F = kx = {F} N",
  "c.load":"carga F (N)","c.stretch":"alargamiento x (m)","c.lim":"límite elástico","c.over":"⚠ pasa el límite elástico"
 },
 hi:{
  "sw.market":"एक दुकानदार कमानीदार तुला पर {F} N (न्यूटन: वह कितनी ज़ोर से नीचे खींचती है) की सब्ज़ियाँ लटकाता है। यह लगभग {m} kg का भार है।","sw.car":"कार का भार उसकी स्प्रिंग को {F} N (न्यूटन: वह कितनी ज़ोर से धकेलता है) से नीचे दबाता है।","sw.trampoline":"एक कूदने वाला ट्रैम्पोलिन पर गिरता है और {F} N (न्यूटन: वह कितनी ज़ोर से धकेलता है) से नीचे दबाता है।","sw.bungee":"एक बंजी कूदने वाला रस्सी को {F} N (न्यूटन: वह कितनी ज़ोर से खींचता है) से खींचता है।","sw.idea":"स्प्रिंग बल के <b>साथ-साथ</b> खिंचती (या दबती) है: दोगुना बल, दोगुना खिंचाव। यहाँ इसकी <b>कठोरता</b> {k} N/m है: इसे 1 मीटर खींचने के लिए {k} N चाहिए।","sw.zero":"बल न हो तो खिंचाव बिल्कुल नहीं होता: 0 m।","sw.calc":"खिंचाव = बल ÷ कठोरता: {F} ÷ {k} = <b>{x} m</b>, यानी {cm} cm।","sw.over":"सावधान: यह <b>प्रत्यास्थता सीमा</b> ({lim} m, इस वस्तु के लिए) से आगे है। यह अपने पुराने आकार में वापस नहीं आएगी, और नियम काम करना बंद कर देता है।","sw.within":"यह प्रत्यास्थता सीमा ({lim} m) के अंदर है, इसलिए बल हटाने पर यह वापस अपने आकार में आ जाती है।","sw.market2":"तुला पर बराबर निशान इसलिए काम करते हैं क्योंकि हर किलोग्राम उसे बराबर खींचता है।","sw.car2":"कार की कठोर स्प्रिंगें भारी भार में भी थोड़ी ही दबती हैं।","sw.trampoline2":"स्प्रिंगें {E} J (जूल) ऊर्जा जमा करती हैं और उसे लौटाकर कूदने वाले को ऊपर उछालती हैं।","sw.bungee2":"नरम रस्सी बहुत दूर तक खिंचती है और कूदने वाले को धीरे से रोकती है।","sw.try":"करके देखिए: भार का स्लाइडर बढ़ाइए और सीधी रेखा वाले ग्राफ़ पर बिंदु को \"प्रत्यास्थता सीमा\" रेखा की ओर चढ़ते देखिए।",
  "name":"हुक का नियम",
  "fsub":"F = kx: प्रत्यास्थता सीमा तक खिंचाव x भार F के अनुपात में बढ़ता है",
  "idea":"स्प्रिंग पर लगे बल के अनुपात में उसका खिंचाव होता है: भार दोगुना, खिंचाव दोगुना।",
  "p.F":"भार F","p.k":"स्प्रिंग नियतांक k",
  "ex.market":"⚖️ बाज़ार का कमानीदार तुला","ex.car":"🚗 कार का सस्पेंशन","ex.trampoline":"🤸 ट्रैम्पोलिन","ex.bungee":"🪢 बंजी रस्सी",
  "v.F":"भार (बल)","v.m":"इतने द्रव्यमान के बराबर","v.k":"स्प्रिंग नियतांक","v.x":"खिंचाव x","v.E":"संचित ऊर्जा ½kx²","v.lim":"प्रत्यास्थता सीमा (यह वस्तु)","v.state":"क्या हुक का नियम लागू है?","v.ok":"हाँ","v.over":"नहीं: सीमा से आगे",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): स्प्रिंग इतना खिंचता या दबता है।",
  "t2":"भार दोगुना करके {F2} N करें तो खिंचाव भी दोगुना होकर {x2} m हो जाता है: प्रत्यास्थता सीमा ({lim} m) तक ग्राफ़ एक सीधी रेखा है।",
  "t2b":"सावधान: {x} m प्रत्यास्थता सीमा ({lim} m) से आगे है। स्प्रिंग स्थायी रूप से खिंच गया है और F = kx अब लागू नहीं होता।",
  "t3":"पूछिए: कौन-सा स्प्रिंग ज़्यादा कड़ा है, बड़े k वाला या छोटे k वाला? (बड़ा k: समान भार पर कम खिंचाव।)",
  "t4.market":"कमानीदार तुला के पैमाने पर निशान बराबर दूरी पर होते हैं: हर किलोग्राम (9.8 N) सूई को उतना ही {mm} mm खिसकाता है।",
  "t4.car":"कार के स्प्रिंग कड़े होते हैं, इसलिए पूरा भार रखने पर भी कार कुछ सेंटीमीटर ही नीचे आती है; शॉक एब्ज़ॉर्बर उछलना रोकते हैं।",
  "t4.trampoline":"चटाई और उसके स्प्रिंग {E} J ऊर्जा संचित करते हैं और कूदने वाले के ऊपर उठते समय वापस दे देते हैं।",
  "t4.bungee":"बंजी रस्सी नरम होती है (छोटा k), इसलिए वह बहुत खिंचती है और कूदने वाले को धीरे से रोकती है। उसे कभी प्रत्यास्थता सीमा से आगे नहीं जाना चाहिए।",
  "q1":"बोर्ड पर: k = {k} N/m वाले स्प्रिंग पर {F} N का भार है। स्प्रिंग कितना खिंचेगा?",
  "q2":"एक स्प्रिंग से {m} kg द्रव्यमान लटकाने पर वह {x} cm खिंचता है। उसका स्प्रिंग नियतांक क्या है? (g = 9.8 m/s²)",
  "s2a":"भार F = mg = {m} × 9.8 = {F} N",
  "q3":"k = {k} N/m वाला स्प्रिंग {x} cm खिंचा हुआ है। उसे कितना बल खींच रहा है?",
  "q4":"एक स्प्रिंग {F1} N भार से {x} cm खिंचता है। {F2} N भार से वह कितना खिंचेगा (प्रत्यास्थता सीमा के भीतर)?",
  "s4a":"खिंचाव भार के अनुक्रमानुपाती है: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"भार {m} kg → F = mg = {F} N","und.k":"खिंचाव {x} m → k = F ÷ x = {k} N/m","und.F":"खिंचाव {x} m → F = kx = {F} N",
  "c.load":"भार F (N)","c.stretch":"खिंचाव x (m)","c.lim":"प्रत्यास्थता सीमा","c.over":"⚠ प्रत्यास्थता सीमा से आगे"
 },
 te:{
  "sw.market":"ఒక దుకాణదారుడు స్ప్రింగ్ త్రాసుపై {F} N (న్యూటన్లు: అది ఎంత గట్టిగా కిందికి లాగుతుంది) కూరగాయలు వేలాడదీస్తాడు. అది సుమారు {m} kg బరువు.","sw.car":"కారు భారం దాని స్ప్రింగ్‌ను {F} N (న్యూటన్లు: అది ఎంత గట్టిగా నెడుతుంది) తో కిందికి నొక్కుతుంది.","sw.trampoline":"ఒక దూకేవారు ట్రాంపోలిన్‌పై పడి {F} N (న్యూటన్లు: అది ఎంత గట్టిగా నెడుతుంది) తో కిందికి నొక్కుతారు.","sw.bungee":"ఒక బంజీ దూకేవారు తాడును {F} N (న్యూటన్లు: అది ఎంత గట్టిగా లాగుతుంది) తో లాగుతారు.","sw.idea":"స్ప్రింగ్ బలంతో <b>సమానుపాతంలో</b> సాగుతుంది (లేదా నొక్కుకుపోతుంది): బలం రెట్టింపైతే సాగుదల రెట్టింపు. ఇక్కడ దాని <b>బిగువు</b> {k} N/m: దాన్ని 1 మీటరు సాగదీయడానికి {k} N కావాలి.","sw.zero":"బలం లేకపోతే సాగుదల అసలే ఉండదు: 0 m.","sw.calc":"సాగుదల = బలం ÷ బిగువు: {F} ÷ {k} = <b>{x} m</b>, అంటే {cm} cm.","sw.over":"జాగ్రత్త: ఇది <b>స్థితిస్థాపక అవధి</b> ({lim} m, ఈ వస్తువుకు) దాటింది. అది తన పాత ఆకారానికి తిరిగి రాదు, నియమం పనిచేయడం ఆగిపోతుంది.","sw.within":"ఇది స్థితిస్థాపక అవధి ({lim} m) లోపలే ఉంది, కాబట్టి బలం తీసేయగానే అది తిరిగి తన ఆకారానికి వస్తుంది.","sw.market2":"ప్రతి కిలోగ్రామూ దాన్ని సమానంగా సాగదీస్తుంది కాబట్టి త్రాసుపై సమాన గుర్తులు పనిచేస్తాయి.","sw.car2":"బిగువైన కారు స్ప్రింగ్‌లు బరువైన భారం కింద కూడా కొంచెమే దిగుతాయి.","sw.trampoline2":"స్ప్రింగ్‌లు {E} J (జౌల్‌లు) శక్తిని నిల్వ చేసి, దాన్ని తిరిగి ఇచ్చి దూకేవారిని పైకి ఎగరేస్తాయి.","sw.bungee2":"మెత్తని తాడు చాలా దూరం సాగి దూకేవారిని మెల్లగా ఆపుతుంది.","sw.try":"ప్రయత్నించండి: భారం స్లైడర్‌ను పెంచి, సరళ రేఖ గ్రాఫ్‌పై చుక్క \"స్థితిస్థాపక అవధి\" రేఖ వైపు ఎక్కడం చూడండి.",
  "name":"హుక్ నియమం",
  "fsub":"F = kx: స్థితిస్థాపక అవధి వరకు సాగుదల x భారం F కి అనులోమానుపాతంలో పెరుగుతుంది",
  "idea":"స్ప్రింగ్‌పై పనిచేసే బలానికి అనులోమానుపాతంలో అది సాగుతుంది: భారం రెట్టింపైతే సాగుదల రెట్టింపు.",
  "p.F":"భారం F","p.k":"స్ప్రింగ్ స్థిరాంకం k",
  "ex.market":"⚖️ మార్కెట్ స్ప్రింగ్ త్రాసు","ex.car":"🚗 కారు సస్పెన్షన్","ex.trampoline":"🤸 ట్రాంపోలిన్","ex.bungee":"🪢 బంజీ తాడు",
  "v.F":"భారం (బలం)","v.m":"ఈ ద్రవ్యరాశికి సమానం","v.k":"స్ప్రింగ్ స్థిరాంకం","v.x":"సాగుదల x","v.E":"నిల్వ శక్తి ½kx²","v.lim":"స్థితిస్థాపక అవధి (ఈ వస్తువు)","v.state":"హుక్ నియమం వర్తిస్తుందా?","v.ok":"అవును","v.over":"లేదు: అవధి దాటింది",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): స్ప్రింగ్ ఇంత సాగుతుంది లేదా నొక్కుకుపోతుంది.",
  "t2":"భారాన్ని రెట్టింపు చేసి {F2} N చేస్తే సాగుదల కూడా రెట్టింపై {x2} m అవుతుంది: స్థితిస్థాపక అవధి ({lim} m) వరకు గ్రాఫ్ సరళరేఖ.",
  "t2b":"జాగ్రత్త: {x} m స్థితిస్థాపక అవధి ({lim} m) దాటింది. స్ప్రింగ్ శాశ్వతంగా సాగిపోయింది, F = kx ఇక వర్తించదు.",
  "t3":"అడగండి: ఏ స్ప్రింగ్ ఎక్కువ గట్టిది, పెద్ద k దా చిన్న k దా? (పెద్ద k: అదే భారానికి తక్కువ సాగుతుంది.)",
  "t4.market":"స్ప్రింగ్ త్రాసు స్కేలుపై గుర్తులు సమాన దూరంలో ఉంటాయి: ప్రతి కిలోగ్రాము (9.8 N) ముల్లును అదే {mm} mm కదిలిస్తుంది.",
  "t4.car":"కారు స్ప్రింగులు గట్టివి, కాబట్టి పూర్తి భారంతో కూడా కారు కొన్ని సెంటీమీటర్లే దిగుతుంది; షాక్ అబ్జార్బర్లు ఎగిరిపడటాన్ని ఆపుతాయి.",
  "t4.trampoline":"చాప, దాని స్ప్రింగులు {E} J శక్తిని నిల్వ చేసి, దూకేవారు పైకి లేచేటప్పుడు తిరిగి ఇస్తాయి.",
  "t4.bungee":"బంజీ తాడు మెత్తనిది (చిన్న k), కాబట్టి చాలా సాగి దూకేవారిని నెమ్మదిగా ఆపుతుంది. అది ఎప్పుడూ స్థితిస్థాపక అవధి దాటకూడదు.",
  "q1":"బోర్డుపై: k = {k} N/m ఉన్న స్ప్రింగ్‌పై {F} N భారం ఉంది. స్ప్రింగ్ ఎంత సాగుతుంది?",
  "q2":"ఒక స్ప్రింగ్‌కు {m} kg ద్రవ్యరాశి వేలాడదీస్తే అది {x} cm సాగుతుంది. దాని స్ప్రింగ్ స్థిరాంకం ఎంత? (g = 9.8 m/s²)",
  "s2a":"భారం F = mg = {m} × 9.8 = {F} N",
  "q3":"k = {k} N/m ఉన్న స్ప్రింగ్ {x} cm సాగి ఉంది. దాన్ని లాగుతున్న బలం ఎంత?",
  "q4":"ఒక స్ప్రింగ్ {F1} N భారంతో {x} cm సాగుతుంది. {F2} N భారంతో ఎంత సాగుతుంది (స్థితిస్థాపక అవధి లోపల)?",
  "s4a":"సాగుదల భారానికి అనులోమానుపాతం: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"భారం {m} kg → F = mg = {F} N","und.k":"సాగుదల {x} m → k = F ÷ x = {k} N/m","und.F":"సాగుదల {x} m → F = kx = {F} N",
  "c.load":"భారం F (N)","c.stretch":"సాగుదల x (m)","c.lim":"స్థితిస్థాపక అవధి","c.over":"⚠ స్థితిస్థాపక అవధి దాటింది"
 },
 ta:{
  "sw.market":"ஒரு கடைக்காரர் சுருள்வில் தராசில் {F} N (நியூட்டன்: அது எவ்வளவு வலுவாகக் கீழே இழுக்கிறது) காய்கறிகளைத் தொங்கவிடுகிறார். அது சுமார் {m} kg எடை.","sw.car":"காரின் சுமை அதன் சுருள்வில்லை {F} N (நியூட்டன்: அது எவ்வளவு வலுவாகத் தள்ளுகிறது) விசையுடன் கீழே அழுத்துகிறது.","sw.trampoline":"குதிப்பவர் டிராம்போலினில் விழுந்து {F} N (நியூட்டன்: அது எவ்வளவு வலுவாகத் தள்ளுகிறது) விசையுடன் கீழே அழுத்துகிறார்.","sw.bungee":"பஞ்சி குதிப்பவர் கயிற்றை {F} N (நியூட்டன்: அது எவ்வளவு வலுவாக இழுக்கிறது) விசையுடன் இழுக்கிறார்.","sw.idea":"சுருள்வில் விசைக்கு <b>இணையாக</b> நீள்கிறது (அல்லது சுருங்குகிறது): இரு மடங்கு விசை, இரு மடங்கு நீட்சி. இங்கே அதன் <b>விறைப்பு</b> {k} N/m: அதை 1 மீட்டர் நீட்ட {k} N தேவை.","sw.zero":"விசை இல்லையென்றால் நீட்சியே இல்லை: 0 m.","sw.calc":"நீட்சி = விசை ÷ விறைப்பு: {F} ÷ {k} = <b>{x} m</b>, அதாவது {cm} cm.","sw.over":"எச்சரிக்கை: இது <b>மீட்சி எல்லையை</b> ({lim} m, இந்தப் பொருளுக்கு) தாண்டிவிட்டது. அது பழைய வடிவத்துக்குத் திரும்பாது, விதியும் வேலை செய்வதை நிறுத்தும்.","sw.within":"இது மீட்சி எல்லைக்குள் ({lim} m) உள்ளது, எனவே விசையை நீக்கியதும் அது திரும்பி விடுகிறது.","sw.market2":"ஒவ்வொரு கிலோகிராமும் அதைச் சம அளவு நீட்டுவதால் தராசில் சம இடைவெளிக் குறிகள் வேலை செய்கின்றன.","sw.car2":"விறைப்பான கார் சுருள்வில்கள் கனமான சுமையிலும் சிறிது மட்டுமே இறங்குகின்றன.","sw.trampoline2":"சுருள்வில்கள் {E} J (ஜூல்) ஆற்றலைச் சேமித்து, அதைத் திருப்பித் தந்து குதிப்பவரை மேலே எழுப்புகின்றன.","sw.bungee2":"மென்மையான கயிறு நீண்ட தூரம் நீண்டு குதிப்பவரை மெதுவாக நிறுத்துகிறது.","sw.try":"முயன்று பாருங்கள்: சுமை நகர்த்தியை உயர்த்தி, நேர்கோட்டு வரைபடத்தில் புள்ளி \"மீட்சி எல்லை\" கோட்டை நோக்கி ஏறுவதைப் பாருங்கள்.",
  "name":"ஹூக் விதி",
  "fsub":"F = kx: மீட்சி எல்லை வரை நீட்சி x சுமை F க்கு நேர்விகிதத்தில் கூடுகிறது",
  "idea":"சுருள்வில் தன் மீது செயல்படும் விசைக்கு நேர்விகிதத்தில் நீள்கிறது: சுமை இருமடங்கானால் நீட்சியும் இருமடங்கு.",
  "p.F":"சுமை F","p.k":"சுருள்வில் மாறிலி k",
  "ex.market":"⚖️ சந்தைச் சுருள்வில் தராசு","ex.car":"🚗 கார் சஸ்பென்ஷன்","ex.trampoline":"🤸 டிராம்போலின்","ex.bungee":"🪢 பஞ்சி கயிறு",
  "v.F":"சுமை (விசை)","v.m":"இந்த நிறைக்குச் சமம்","v.k":"சுருள்வில் மாறிலி","v.x":"நீட்சி x","v.E":"சேமித்த ஆற்றல் ½kx²","v.lim":"மீட்சி எல்லை (இந்தப் பொருள்)","v.state":"ஹூக் விதி பொருந்துமா?","v.ok":"ஆம்","v.over":"இல்லை: எல்லையைத் தாண்டியது",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): சுருள்வில் இவ்வளவு நீள்கிறது அல்லது அழுந்துகிறது.",
  "t2":"சுமையை இருமடங்காக்கி {F2} N ஆக்கினால் நீட்சியும் இருமடங்காகி {x2} m ஆகும்: மீட்சி எல்லை ({lim} m) வரை வரைபடம் நேர்கோடு.",
  "t2b":"எச்சரிக்கை: {x} m மீட்சி எல்லையை ({lim} m) தாண்டியது. சுருள்வில் நிலையாக நீண்டுவிட்டது, F = kx இனி பொருந்தாது.",
  "t3":"கேளுங்கள்: எந்தச் சுருள்வில் அதிக விறைப்பானது, பெரிய k யா சிறிய k யா? (பெரிய k: அதே சுமைக்குக் குறைவாக நீளும்.)",
  "t4.market":"சுருள்வில் தராசின் அளவுகோலில் குறிகள் சம இடைவெளியில் இருக்கும்: ஒவ்வொரு கிலோகிராமும் (9.8 N) முள்ளை அதே {mm} mm நகர்த்தும்.",
  "t4.car":"காரின் சுருள்வில்கள் விறைப்பானவை, எனவே முழுச் சுமையிலும் கார் சில சென்டிமீட்டர் மட்டுமே இறங்கும்; அதிர்வுத் தாங்கிகள் துள்ளலை நிறுத்தும்.",
  "t4.trampoline":"விரிப்பும் அதன் சுருள்வில்களும் {E} J ஆற்றலைச் சேமித்து, குதிப்பவர் மேலே எழும்போது திருப்பித் தருகின்றன.",
  "t4.bungee":"பஞ்சி கயிறு மென்மையானது (சிறிய k), எனவே அது நீண்ட தூரம் நீண்டு குதிப்பவரை மெதுவாக நிறுத்துகிறது. அது மீட்சி எல்லையை ஒருபோதும் தாண்டக்கூடாது.",
  "q1":"பலகையில்: k = {k} N/m கொண்ட சுருள்வில் மீது {F} N சுமை உள்ளது. சுருள்வில் எவ்வளவு நீளும்?",
  "q2":"ஒரு சுருள்வில்லில் {m} kg நிறையைத் தொங்கவிட்டால் அது {x} cm நீள்கிறது. அதன் சுருள்வில் மாறிலி என்ன? (g = 9.8 m/s²)",
  "s2a":"சுமை F = mg = {m} × 9.8 = {F} N",
  "q3":"k = {k} N/m கொண்ட சுருள்வில் {x} cm நீட்டப்பட்டுள்ளது. அதை இழுக்கும் விசை எவ்வளவு?",
  "q4":"ஒரு சுருள்வில் {F1} N சுமையில் {x} cm நீள்கிறது. {F2} N சுமையில் எவ்வளவு நீளும் (மீட்சி எல்லைக்குள்)?",
  "s4a":"நீட்சி சுமைக்கு நேர்விகிதம்: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"சுமை {m} kg → F = mg = {F} N","und.k":"நீட்சி {x} m → k = F ÷ x = {k} N/m","und.F":"நீட்சி {x} m → F = kx = {F} N",
  "c.load":"சுமை F (N)","c.stretch":"நீட்சி x (m)","c.lim":"மீட்சி எல்லை","c.over":"⚠ மீட்சி எல்லையைத் தாண்டியது"
 },
 kn:{
  "sw.market":"ಒಬ್ಬ ಅಂಗಡಿಯವನು ಸ್ಪ್ರಿಂಗ್ ತಕ್ಕಡಿಯ ಮೇಲೆ {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಕೆಳಗೆ ಎಳೆಯುತ್ತದೆ) ತರಕಾರಿಗಳನ್ನು ನೇತುಹಾಕುತ್ತಾನೆ. ಅದು ಸುಮಾರು {m} kg ತೂಕ.","sw.car":"ಕಾರಿನ ಭಾರ ಅದರ ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ) ಬಲದಿಂದ ಕೆಳಗೆ ಒತ್ತುತ್ತದೆ.","sw.trampoline":"ಜಿಗಿಯುವವನು ಟ್ರ್ಯಾಂಪೊಲಿನ್ ಮೇಲೆ ಬಿದ್ದು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ) ಬಲದಿಂದ ಕೆಳಗೆ ಒತ್ತುತ್ತಾನೆ.","sw.bungee":"ಬಂಜಿ ಜಿಗಿಯುವವನು ಹಗ್ಗವನ್ನು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ) ಬಲದಿಂದ ಎಳೆಯುತ್ತಾನೆ.","sw.idea":"ಸ್ಪ್ರಿಂಗ್ ಬಲದೊಂದಿಗೆ <b>ಸಮಾನುಪಾತದಲ್ಲಿ</b> ಹಿಗ್ಗುತ್ತದೆ (ಅಥವಾ ಕುಗ್ಗುತ್ತದೆ): ಎರಡರಷ್ಟು ಬಲ, ಎರಡರಷ್ಟು ವಿಸ್ತರಣೆ. ಇಲ್ಲಿ ಅದರ <b>ಬಿಗಿತ</b> {k} N/m: ಅದನ್ನು 1 ಮೀಟರ್ ಹಿಗ್ಗಿಸಲು {k} N ಬೇಕು.","sw.zero":"ಬಲ ಇಲ್ಲದಿದ್ದರೆ ವಿಸ್ತರಣೆಯೇ ಇಲ್ಲ: 0 m.","sw.calc":"ವಿಸ್ತರಣೆ = ಬಲ ÷ ಬಿಗಿತ: {F} ÷ {k} = <b>{x} m</b>, ಅಂದರೆ {cm} cm.","sw.over":"ಎಚ್ಚರಿಕೆ: ಇದು <b>ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ</b>ಯನ್ನು ({lim} m, ಈ ವಸ್ತುವಿಗೆ) ದಾಟಿದೆ. ಅದು ತನ್ನ ಹಳೆಯ ಆಕಾರಕ್ಕೆ ಮರಳುವುದಿಲ್ಲ, ನಿಯಮ ಕೆಲಸ ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.","sw.within":"ಇದು ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯ ({lim} m) ಒಳಗಿದೆ, ಆದ್ದರಿಂದ ಬಲ ತೆಗೆದಾಗ ಅದು ಮತ್ತೆ ತನ್ನ ಆಕಾರಕ್ಕೆ ಮರಳುತ್ತದೆ.","sw.market2":"ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂ ಅದನ್ನು ಸಮವಾಗಿ ಹಿಗ್ಗಿಸುವುದರಿಂದ ತಕ್ಕಡಿಯ ಮೇಲಿನ ಸಮ ಗುರುತುಗಳು ಕೆಲಸ ಮಾಡುತ್ತವೆ.","sw.car2":"ಬಿಗಿಯಾದ ಕಾರಿನ ಸ್ಪ್ರಿಂಗ್‌ಗಳು ಭಾರವಾದ ಹೊರೆಯಲ್ಲೂ ಸ್ವಲ್ಪ ಮಾತ್ರ ಇಳಿಯುತ್ತವೆ.","sw.trampoline2":"ಸ್ಪ್ರಿಂಗ್‌ಗಳು {E} J (ಜೂಲ್) ಶಕ್ತಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ, ಅದನ್ನು ಹಿಂದಿರುಗಿಸಿ ಜಿಗಿಯುವವನನ್ನು ಮೇಲಕ್ಕೆ ಚಿಮ್ಮಿಸುತ್ತವೆ.","sw.bungee2":"ಮೃದುವಾದ ಹಗ್ಗ ತುಂಬಾ ದೂರ ಹಿಗ್ಗಿ ಜಿಗಿಯುವವನನ್ನು ನಿಧಾನವಾಗಿ ನಿಲ್ಲಿಸುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಭಾರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಸರಳ ರೇಖೆಯ ಗ್ರಾಫ್ ಮೇಲಿನ ಚುಕ್ಕೆ \"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ\" ರೇಖೆಯ ಕಡೆಗೆ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಹುಕ್‌ನ ನಿಯಮ",
  "fsub":"F = kx: ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯವರೆಗೆ ವಿಸ್ತರಣೆ x ಭಾರ F ಗೆ ನೇರ ಅನುಪಾತದಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ",
  "idea":"ಸ್ಪ್ರಿಂಗ್ ತನ್ನ ಮೇಲಿನ ಬಲಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿ ಹಿಗ್ಗುತ್ತದೆ: ಭಾರ ಎರಡರಷ್ಟಾದರೆ ವಿಸ್ತರಣೆಯೂ ಎರಡರಷ್ಟು.",
  "p.F":"ಭಾರ F","p.k":"ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ k",
  "ex.market":"⚖️ ಮಾರುಕಟ್ಟೆಯ ಸ್ಪ್ರಿಂಗ್ ತಕ್ಕಡಿ","ex.car":"🚗 ಕಾರಿನ ಸಸ್ಪೆನ್ಷನ್","ex.trampoline":"🤸 ಟ್ರ್ಯಾಂಪೊಲಿನ್","ex.bungee":"🪢 ಬಂಜಿ ಹಗ್ಗ",
  "v.F":"ಭಾರ (ಬಲ)","v.m":"ಈ ದ್ರವ್ಯರಾಶಿಗೆ ಸಮ","v.k":"ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ","v.x":"ವಿಸ್ತರಣೆ x","v.E":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ½kx²","v.lim":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ (ಈ ವಸ್ತು)","v.state":"ಹುಕ್‌ನ ನಿಯಮ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?","v.ok":"ಹೌದು","v.over":"ಇಲ್ಲ: ಮಿತಿ ದಾಟಿದೆ",
  "t1":"x = F ÷ k = {F} ÷ {k} = {x} m ({cm} cm): ಸ್ಪ್ರಿಂಗ್ ಇಷ್ಟು ಹಿಗ್ಗುತ್ತದೆ ಅಥವಾ ಕುಗ್ಗುತ್ತದೆ.",
  "t2":"ಭಾರವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ {F2} N ಮಾಡಿದರೆ ವಿಸ್ತರಣೆಯೂ ಎರಡರಷ್ಟಾಗಿ {x2} m ಆಗುತ್ತದೆ: ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ({lim} m) ವರೆಗೆ ನಕ್ಷೆ ಸರಳರೇಖೆ.",
  "t2b":"ಎಚ್ಚರಿಕೆ: {x} m ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ({lim} m) ದಾಟಿದೆ. ಸ್ಪ್ರಿಂಗ್ ಶಾಶ್ವತವಾಗಿ ಹಿಗ್ಗಿದೆ, F = kx ಇನ್ನು ಅನ್ವಯಿಸುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಯಾವ ಸ್ಪ್ರಿಂಗ್ ಹೆಚ್ಚು ಗಟ್ಟಿ, ದೊಡ್ಡ k ಯದ್ದೋ ಸಣ್ಣ k ಯದ್ದೋ? (ದೊಡ್ಡ k: ಅದೇ ಭಾರಕ್ಕೆ ಕಡಿಮೆ ಹಿಗ್ಗುತ್ತದೆ.)",
  "t4.market":"ಸ್ಪ್ರಿಂಗ್ ತಕ್ಕಡಿಯ ಅಳತೆಪಟ್ಟಿಯಲ್ಲಿ ಗುರುತುಗಳು ಸಮಾನ ಅಂತರದಲ್ಲಿವೆ: ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂ (9.8 N) ಮುಳ್ಳನ್ನು ಅದೇ {mm} mm ಸರಿಸುತ್ತದೆ.",
  "t4.car":"ಕಾರಿನ ಸ್ಪ್ರಿಂಗ್‌ಗಳು ಗಟ್ಟಿ, ಆದ್ದರಿಂದ ಪೂರ್ಣ ಭಾರದಲ್ಲೂ ಕಾರು ಕೆಲವೇ ಸೆಂಟಿಮೀಟರ್ ಇಳಿಯುತ್ತದೆ; ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್‌ಗಳು ಪುಟಿಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ.",
  "t4.trampoline":"ಹಾಸು ಮತ್ತು ಅದರ ಸ್ಪ್ರಿಂಗ್‌ಗಳು {E} J ಶಕ್ತಿ ಸಂಗ್ರಹಿಸಿ, ಜಿಗಿಯುವವರು ಮೇಲೇರುವಾಗ ಮರಳಿ ನೀಡುತ್ತವೆ.",
  "t4.bungee":"ಬಂಜಿ ಹಗ್ಗ ಮೃದು (ಸಣ್ಣ k), ಆದ್ದರಿಂದ ಅದು ಬಹಳ ಹಿಗ್ಗಿ ಜಿಗಿಯುವವರನ್ನು ನಿಧಾನವಾಗಿ ನಿಲ್ಲಿಸುತ್ತದೆ. ಅದು ಎಂದಿಗೂ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ದಾಟಬಾರದು.",
  "q1":"ಫಲಕದಲ್ಲಿ: k = {k} N/m ಇರುವ ಸ್ಪ್ರಿಂಗ್ ಮೇಲೆ {F} N ಭಾರವಿದೆ. ಸ್ಪ್ರಿಂಗ್ ಎಷ್ಟು ಹಿಗ್ಗುತ್ತದೆ?",
  "q2":"ಒಂದು ಸ್ಪ್ರಿಂಗ್‌ಗೆ {m} kg ದ್ರವ್ಯರಾಶಿ ತೂಗುಹಾಕಿದಾಗ ಅದು {x} cm ಹಿಗ್ಗುತ್ತದೆ. ಅದರ ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "s2a":"ಭಾರ F = mg = {m} × 9.8 = {F} N",
  "q3":"k = {k} N/m ಇರುವ ಸ್ಪ್ರಿಂಗ್ {x} cm ಹಿಗ್ಗಿದೆ. ಅದನ್ನು ಎಳೆಯುತ್ತಿರುವ ಬಲ ಎಷ್ಟು?",
  "q4":"ಒಂದು ಸ್ಪ್ರಿಂಗ್ {F1} N ಭಾರಕ್ಕೆ {x} cm ಹಿಗ್ಗುತ್ತದೆ. {F2} N ಭಾರಕ್ಕೆ ಎಷ್ಟು ಹಿಗ್ಗುತ್ತದೆ (ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯೊಳಗೆ)?",
  "s4a":"ವಿಸ್ತರಣೆ ಭಾರಕ್ಕೆ ನೇರ ಅನುಪಾತ: x₂ = x₁ × F₂ ÷ F₁",
  "und.m":"ಭಾರ {m} kg → F = mg = {F} N","und.k":"ವಿಸ್ತರಣೆ {x} m → k = F ÷ x = {k} N/m","und.F":"ವಿಸ್ತರಣೆ {x} m → F = kx = {F} N",
  "c.load":"ಭಾರ F (N)","c.stretch":"ವಿಸ್ತರಣೆ x (m)","c.lim":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ","c.over":"⚠ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ದಾಟಿದೆ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words
kw:{
  en:{law:["hooke","spring","stretch","spring constant","elastic","extension","n/m","suspension","bungee","trampoline"],
    ex:{market:["spring balance","market","weighing","vegetable","tomato"],car:["suspension","car spring","shock absorber"],trampoline:["trampoline","jumping mat"],bungee:["bungee","elastic cord"]},
    param:{F:["load","force","weight"],k:["spring","stiffness","constant"]}},
  es:{law:["hooke","resorte","muelle","alargamiento","constante elástica","elástic","estira"],
    ex:{market:["balanza de resorte","dinamómetro","mercado","tomate","verdura"],car:["suspensión","amortiguador"],trampoline:["cama elástica","trampolín"],bungee:["puenting","bungee"]},
    param:{F:["carga","fuerza","peso"],k:["constante","rigidez"]}},
  hi:{law:["हुक","स्प्रिंग","कमानी","खिंचाव","प्रत्यास्थ","स्प्रिंग नियतांक","सस्पेंशन"],
    ex:{market:["कमानीदार तुला","तुला","बाज़ार","बाजार","सब्ज़ी","सब्जी","टमाटर"],car:["सस्पेंशन","शॉक एब्ज़ॉर्बर"],trampoline:["ट्रैम्पोलिन","ट्रेम्पोलिन"],bungee:["बंजी"]},
    param:{F:["भार","बल"],k:["नियतांक"]}},
  te:{law:["హుక్","స్ప్రింగ్","సాగుదల","స్థితిస్థాపక","స్ప్రింగ్ స్థిరాంకం","సస్పెన్షన్"],
    ex:{market:["త్రాసు","మార్కెట్","కూరగాయ","టమాటా"],car:["సస్పెన్షన్","షాక్ అబ్జార్బర్"],trampoline:["ట్రాంపోలిన్"],bungee:["బంజీ"]},
    param:{F:["భారం","బలం"],k:["స్థిరాంకం"]}},
  ta:{law:["ஹூக்","சுருள்வில்","நீட்சி","மீட்சி","ஸ்பிரிங்","சஸ்பென்ஷன்"],
    ex:{market:["தராசு","சந்தை","காய்கறி","தக்காளி"],car:["சஸ்பென்ஷன்","அதிர்வுத் தாங்கி"],trampoline:["டிராம்போலின்"],bungee:["பஞ்சி","பங்கி","பஞ்ஜி"]},
    param:{F:["சுமை","விசை"],k:["மாறிலி"]}},
  kn:{law:["ಹುಕ್","ಸ್ಪ್ರಿಂಗ್","ವಿಸ್ತರಣೆ","ಸ್ಥಿತಿಸ್ಥಾಪಕ","ಹಿಗ್ಗು","ಸಸ್ಪೆನ್ಷನ್"],
    ex:{market:["ತಕ್ಕಡಿ","ಮಾರುಕಟ್ಟೆ","ತರಕಾರಿ","ಟೊಮೆಟೊ"],car:["ಸಸ್ಪೆನ್ಷನ್","ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್"],trampoline:["ಟ್ರ್ಯಾಂಪೊಲಿನ್","ಟ್ರಾಂಪೊಲಿನ್"],bungee:["ಬಂಜಿ"]},
    param:{F:["ಭಾರ","ಬಲ"],k:["ಸ್ಥಿರಾಂಕ"]}}
}
});
})(window.TB);
