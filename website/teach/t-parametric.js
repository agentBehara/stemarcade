// Parametric & Vector-Valued Motion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='parametric', tx=TB.tr(ID), G=9.8;
const C=['x = v cos θ·t, y = v sin θ·t − 4.9t²','x = R cos ωt, y = R sin ωt','x = R(ωt − sin ωt), y = R(1 − cos ωt)','x = v cos θ·t, y = 2 + v sin θ·t'], cv=v=>Math.max(0,C.indexOf(v));
const simpson=(g,a,b,N=200)=>{ if(b<=a) return 0; const h=(b-a)/N; let s=g(a)+g(b); for(let i=1;i<N;i++) s+=g(a+i*h)*(i%2?4:2); return s*h/3; };
// position, velocity, acceleration of each curve at time t (a = v or R, b = θ°, period P (s) or bike speed (m/s))
const PATH=(k,a,b)=>{
  if(k===0){ const c=Math.cos(b*RAD), s=Math.sin(b*RAD); return t=>[a*c*t,a*s*t-4.9*t*t,a*c,a*s-G*t,0,-G]; }
  if(k===1){ const w=2*Math.PI/b; return t=>[a*Math.cos(w*t),a*Math.sin(w*t),-a*w*Math.sin(w*t),a*w*Math.cos(w*t),-a*w*w*Math.cos(w*t),-a*w*w*Math.sin(w*t)]; }
  if(k===2){ const w=b/a; return t=>[a*(w*t-Math.sin(w*t)),a*(1-Math.cos(w*t)),a*w*(1-Math.cos(w*t)),a*w*Math.sin(w*t),a*w*w*Math.sin(w*t),a*w*w*Math.cos(w*t)]; }
  const c=Math.cos(b*RAD), s=Math.sin(b*RAD); return t=>[a*c*t,2+a*s*t,a*c,a*s,0,0]; };
TB.topic({
id:ID, subj:'math', ord:143, short:"r(t) = ⟨x(t), y(t)⟩",
hint:["speed","angle"],
route:[{re:'parametric (equation|curve|motion|function|form of motion)|eliminat\\w* the parameter|vector[- ]valued|position vector r\\(t\\)|r\\(t\\)\\s*=\\s*⟨|velocity vector|acceleration vector|cycloid|ecuaciones? param[eé]tricas?|eliminar el par[aá]metro|funci[oó]n vectorial|cicloide',kw:'pmw',s:30}],
formula:'dy/dx = (dy/dt) ÷ (dx/dt),  |v| = √(x′² + y′²)',
params:{ cv:{l:'p.cv',choice:C}, a:{l:'p.a',u:'',min:0.5,max:30,step:0.5}, b:{l:'p.b',u:'',min:1,max:85,step:1}, T:{l:'p.T',u:'s',min:0,max:60,step:0.05} },
examples:[
  {id:'ball',set:{cv:C[0],a:20,b:40,T:1}},
  {id:'ferris',set:{cv:C[1],a:10,b:40,T:8}},
  {id:'bike',set:{cv:C[2],a:0.5,b:5,T:0.5}},
  {id:'drone',set:{cv:C[3],a:4,b:30,T:3}}
],
calc(p){ const k=cv(p.cv), a=p.a, b=p.b, P=PATH(k,a,b);
  const Tf=k===0?2*a*Math.sin(b*RAD)/G:Infinity, te=Math.min(p.T,Tf), S=P(te), sp=Math.hypot(S[2],S[3]), acc=Math.hypot(S[4],S[5]);
  const vertical=Math.abs(S[2])<1e-9, dydx=vertical?Infinity:S[3]/S[2], d2=vertical?Infinity:(S[2]*S[5]-S[3]*S[4])/Math.pow(S[2],3);
  let L; if(k===1) L=a*(2*Math.PI/b)*te; else if(k===2){ const ph=(b/a)*te, n=Math.floor(ph/(2*Math.PI)), rem=ph-2*Math.PI*n; L=8*a*n+4*a*(1-Math.cos(rem/2)); }
  else if(k===3) L=a*te; else L=simpson(t=>{ const q=P(t); return Math.hypot(q[2],q[3]); },0,te,200);
  return {k,P,Tf,te,S,sp,acc,vertical,dydx,d2,L,w:k===1?2*Math.PI/b:k===2?b/a:0}; },
elim(p,r){ const a=p.a, b=p.b, c=Math.cos(b*RAD);
  return r.k===0?'y = '+fmt(Math.tan(b*RAD),3)+'x − '+fmt(4.9/(a*a*c*c),4)+'x²':r.k===1?'x² + y² = '+fmt(a*a):r.k===2?'x = R·cos⁻¹(1 − y/R) − √(2Ry − y²)':'y = 2 + '+fmt(Math.tan(b*RAD),3)+'x'; },
vals(p,r,ex){ const S=r.S; const o=[['t',fmt(r.te,3)+' s'],['r(t) = ⟨x, y⟩','⟨'+fmt(S[0],3)+', '+fmt(S[1],3)+'⟩ m'],['v(t) = ⟨x′, y′⟩','⟨'+fmt(S[2],3)+', '+fmt(S[3],3)+'⟩ m/s'],['|v|',fmt(r.sp,3)+' m/s'],['a(t) = ⟨x″, y″⟩','⟨'+fmt(S[4],3)+', '+fmt(S[5],3)+'⟩ m/s²'],['dy/dx',r.vertical?'∞ ('+tx('v.vert')+')':fmt(r.dydx,4)],['d²y/dx²',r.vertical?'—':fmt(r.d2,4)],[tx('v.L'),fmt(r.L,4)+' m'],[tx('v.elim'),this.elim(p,r)]];
  if(r.k===0) o.splice(1,0,[tx('v.Tf'),fmt(r.Tf,3)+' s']); if(r.k===1||r.k===2) o.splice(1,0,['ω',fmt(r.w,4)+' 1/s']); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const k=r.k, S=r.S, M=(v,d)=>fmt(v,d).replace(/^-/,'−'), t=fmt(r.te,2), out=[], T=(key,v)=>tx('sw.'+key,v);
  out.push(T('q'+k,{a:fmt(p.a),b:fmt(p.b)})+(k===0&&p.T>r.Tf?' '+T('land',{tf:fmt(r.Tf,2)}):''));
  out.push(T('idea'));
  out.push(T('at',{t,x:M(S[0],2),y:M(S[1],2),vx:M(S[2],2),vy:M(S[3],2),px:S[2]<0?'('+M(S[2],2)+')':M(S[2],2),py:S[3]<0?'('+M(S[3],2)+')':M(S[3],2),sp:fmt(r.sp,2)}));
  out.push(r.vertical?T('vert'):T(Math.abs(r.dydx)<0.005?'slope0':'slope',{m:M(r.dydx,3),L:fmt(r.L,2)}));
  out.push(T('try'));
  return out; },
talk(p,r,ex){ const S=r.S, o={t:fmt(r.te,3),x:fmt(S[0],3),y:fmt(S[1],3),vx:fmt(S[2],3),vy:fmt(S[3],3),s:fmt(r.sp,3),A:fmt(r.acc,3),d:r.vertical?'∞':fmt(r.dydx,4),d2:r.vertical?'—':fmt(r.d2,4),L:fmt(r.L,4),E:this.elim(p,r),a:fmt(p.a),b:fmt(p.b)};
  return [tx('t1',o),tx('t2.'+r.k,o),tx('t3.'+r.k,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, P=r.P, k=r.k;
  let t0=0, t1; if(k===0) t1=r.Tf; else if(k===1) t1=p.b; else if(k===2){ const per=2*Math.PI/r.w; t0=Math.max(0,r.te-2*per); t1=Math.max(r.te,t0+2*per); } else t1=Math.max(r.te,1)+2;
  const N=160, pts=[]; let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity; for(let i=0;i<=N;i++){ const q=P(t0+(t1-t0)*i/N); pts.push(q); x0=Math.min(x0,q[0]); x1=Math.max(x1,q[0]); y0=Math.min(y0,q[1]); y1=Math.max(y1,q[1]); }
  if(k!==1){ y0=Math.min(y0,0); } const bx0=70, bx1=600, by0=70, by1=470, sc=Math.min((bx1-bx0)/Math.max(x1-x0,1e-6),(by1-by0)/Math.max(y1-y0,1e-6));
  const cx=(x0+x1)/2, cy=(y0+y1)/2, X=x=>(bx0+bx1)/2+(x-cx)*sc, Y=y=>(by0+by1)/2-(y-cy)*sc;
  // ground / hub / road
  if(k===0||k===2||k===3){ c.fillStyle=k===2?'#546e7a':'#7cb342'; c.fillRect(0,Y(0),W,H-Y(0)); }
  if(k===1){ c.strokeStyle='#90a4ae'; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(-p.a*0.6),Y(-p.a*1.4)); c.moveTo(X(0),Y(0)); c.lineTo(X(p.a*0.6),Y(-p.a*1.4)); c.stroke();
    for(let i=0;i<8;i++){ const an=i*Math.PI/4+(fin?0:t*0.1); c.strokeStyle='rgba(144,164,174,0.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(p.a*Math.cos(an)),Y(p.a*Math.sin(an))); c.stroke(); } }
  c.strokeStyle=THEME.path; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.stroke(); c.setLineDash([]);
  // traced path up to t and a moving ghost
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); const ts=Math.max(t0,0); for(let i=0;i<=80;i++){ const q=P(ts+(r.te-ts)*i/80); i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])); } c.stroke();
  if(!fin){ const tg=t0+((t%5)/5)*(t1-t0), q=P(tg); c.fillStyle=THEME.muted; c.globalAlpha=0.6; c.beginPath(); c.arc(X(q[0]),Y(q[1]),7,0,7); c.fill(); c.globalAlpha=1; }
  if(k===2){ const q=r.S, hubx=X(p.a*r.w*r.te), huby=Y(p.a); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(hubx,huby,p.a*sc,0,7); c.stroke(); c.beginPath(); c.moveTo(hubx,huby); c.lineTo(X(q[0]),Y(q[1])); c.stroke(); }
  if(k===3){ const q=r.S; c.fillStyle='#455a64'; c.fillRect(X(q[0])-22,Y(q[1])-6,44,8); c.fillStyle='#b0bec5'; [-20,20].forEach(d=>{ c.beginPath(); c.ellipse(X(q[0])+d,Y(q[1])-10,12,3,0,0,7); c.fill(); }); }
  const S=r.S, px=X(S[0]), py=Y(S[1]); c.fillStyle=k===0?'#ffffff':THEME.gold; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(px,py,9,0,7); c.fill(); c.stroke();
  // velocity and acceleration vectors (scaled to fit), tangent line
  const vl=Math.max(r.sp,1e-9), vs=Math.min(110,40+vl*6)/vl, al=Math.max(r.acc,1e-9), as=Math.min(80,30+al*3)/al;
  if(!r.vertical){ c.strokeStyle=THEME.good; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(px-200,py+200*r.dydx); c.lineTo(px+200,py-200*r.dydx); c.stroke(); c.setLineDash([]); }
  if(r.sp>1e-6) arrow(c,px,py,px+S[2]*vs,py-S[3]*vs,THEME.vel,'',4); if(r.acc>1e-6) arrow(c,px,py,px+S[4]*as,py-S[5]*as,THEME.force,'',4);
  label(c,'v',px+S[2]*vs+14,py-S[3]*vs-12,THEME.vel,15); if(r.acc>1e-6) label(c,'a',px+S[4]*as+12,py-S[5]*as+12,THEME.force,15);
  label(c,'t = '+fmt(r.te,2)+' s',px,py-30,THEME.ink,14);
  label(c,this.elim(p,r),bx0+170,40,THEME.muted,14);
  readout(c,[C[k],'r = ⟨'+fmt(S[0],3)+', '+fmt(S[1],3)+'⟩','v = ⟨'+fmt(S[2],3)+', '+fmt(S[3],3)+'⟩, |v| = '+fmt(r.sp,3),'dy/dx = '+(r.vertical?'∞':fmt(r.dydx,4))+',  d²y/dx² = '+(r.vertical?'—':fmt(r.d2,4)),'s = '+fmt(r.L,4)+' m'],W-360,20);
  c.restore(); },
problems(p,r,ex){ const S=r.S, k=r.k, t=fmt(r.te,3);
  const cur={from:true,q:tx('q1',{f:C[k],a:fmt(p.a),b:fmt(p.b),t}),steps:[`x′ = ${fmt(S[2],3)},  y′ = ${fmt(S[3],3)}  (t = ${t})`,`|v| = √(${fmt(S[2],3)}² + ${fmt(S[3],3)}²) = ${fmt(r.sp,3)}`,r.vertical?'x′ = 0 ⇒ dy/dx → ∞':`dy/dx = y′ ÷ x′ = ${fmt(r.dydx,4)}`],ans:`v = ⟨${fmt(S[2],3)}, ${fmt(S[3],3)}⟩ m/s; |v| = ${fmt(r.sp,3)} m/s; dy/dx = ${r.vertical?'∞':fmt(r.dydx,4)}`};
  const a2=pick([1,2,3]), b2=pick([1,2,4,5]), c2=pick([1,2,3]);
  const q2={q:tx('q2',{a:a2,b:b2,c:c2}),steps:[`t = (x − ${b2}) ÷ ${a2}`,`y = ${c2}((x − ${b2}) ÷ ${a2})²`],ans:`y = ${fmt(c2/(a2*a2),4)}(x − ${b2})²`};
  const k3=pick([1,2,3]);
  const q3={q:tx('q3',{k:k3}),steps:[`v(t) = ⟨2t, 3t²⟩ = ⟨${2*k3}, ${3*k3*k3}⟩`,`|v| = √(${4*k3*k3} + ${9*k3**4}) = ${fmt(Math.sqrt(4*k3*k3+9*k3**4),4)}`,`a(t) = ⟨2, 6t⟩ = ⟨2, ${6*k3}⟩`],ans:`|v| = ${fmt(Math.sqrt(4*k3*k3+9*k3**4),4)}; a = ⟨2, ${6*k3}⟩`};
  const k4=pick([1,2,3,4]);
  const q4={q:tx('q4',{k:k4}),steps:['dy/dx = 3t² ÷ 2t = 3t/2',`d²y/dx² = (d/dt (3t/2)) ÷ (dx/dt) = (3/2) ÷ 2t = 3 ÷ 4t`,`t = ${k4}: dy/dx = ${fmt(1.5*k4,3)}, d²y/dx² = ${fmt(3/(4*k4),4)}`],ans:`${fmt(1.5*k4,3)}; ${fmt(3/(4*k4),4)}`};
  const [k5,s5]=pick([[3,2],[8,3],[15,4]]);
  const q5={q:tx('q5',{k:'√'+k5}),steps:['x′ = 6t, y′ = 6t² ⇒ |v| = 6t√(1 + t²)',`L = ∫ 6t√(1 + t²) dt = 2[(1 + t²)^(3/2)]  (0 → √${k5})`,`= 2(${s5}³ − 1)`],ans:String(2*(s5**3-1))};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), K=x.KW, k=cv(x.ex&&x.ex.set?x.ex.set.cv:x.p.cv);
  const tm=low.match(/\bt\s*=\s*(\d+(?:\.\d+)?)|(?:after|at|después de|a los|बाद|తర్వాత|பிறகு|ನಂತರ)\s*(\d+(?:\.\d+)?)\s*s\b|(\d+(?:\.\d+)?)\s*s\s*(?:after|later|बाद|తర్వాత|பிறகு|ನಂತರ)/);
  if(tm){ const v=+(tm[1]||tm[2]||tm[3]); setP('T',v,'t = '+fmt(v)+' s'); nums.forEach(n=>{ if(n.v===v&&n.kind!=='speed') n.kind='used'; }); }
  const per=low.match(/(?:period|periodo|आवर्तकाल|ఆవర్తన కాలం|ஆவர்த்தன காலம்|ಆವರ್ತನ ಕಾಲ|one turn in|una vuelta en)\D{0,8}(\d+(?:\.\d+)?)/);
  if(per&&k===1){ setP('b',+per[1],'T = '+per[1]+' s'); nums.forEach(n=>{ if(n.v===+per[1]) n.kind='used'; }); }
  const ang=x.byKind('angle'); if(ang[0]&&(k===0||k===3)){ setP('b',ang[0].v,'θ = '+fmt(ang[0].v)+'°'); ang[0].kind='used'; }
  const sp=x.byKind('speed'); if(sp[0]){ if(k===2) setP('b',sp[0].v*sp[0].f,'v = '+fmt(sp[0].v*sp[0].f)+' m/s'); else setP('a',sp[0].v*sp[0].f,'v = '+fmt(sp[0].v*sp[0].f)+' m/s'); sp[0].kind='used'; }
  const L=x.byKind('length'); if(L[0]&&(k===1||k===2)){ setP('a',L[0].v*L[0].f,'R = '+fmt(L[0].v*L[0].f)+' m'); L[0].kind='used'; } },
tests:[
  ["en","parametric equations of a football kicked at 20 m/s at 40°, velocity vector after 1 s","ball",{"cv":C[0],"a":20,"b":40,"T":1}],
  ["en","Ferris wheel of radius 12 m as a parametric curve, period 60 s, position at t = 10","ferris",{"cv":C[1],"a":12,"b":60,"T":10}],
  ["en","cycloid: reflector on a bicycle wheel of radius 0.5 m, bike at 6 m/s, at t = 0.4","bike",{"cv":C[2],"a":0.5,"b":6,"T":0.4}],
  ["en","vector-valued function for a drone climbing at 5 m/s at 30°, eliminate the parameter, at t = 2","drone",{"cv":C[3],"a":5,"b":30,"T":2}],
  ["es","ecuaciones paramétricas: balón pateado a 15 m/s a 45°, después de 1 s","ball",{"a":15,"b":45,"T":1}],
  ["es","función vectorial de la noria de radio 10 m, periodo 40 s, t = 5","ferris",{"a":10,"b":40,"T":5}],
  ["hi","प्राचलिक समीकरण: गेंद 18 m/s से 50° पर फेंकी, 1.5 s बाद वेग सदिश","ball",{"a":18,"b":50,"T":1.5}],
  ["hi","सदिश-मान फलन: ड्रोन 6 m/s से 20° पर ऊपर उठता है, t = 3","drone",{"a":6,"b":20,"T":3}],
  ["te","పరామితీయ సమీకరణాలు: జెయింట్ వీల్ వ్యాసార్ధం 15 మీటర్లు, t = 12","ferris",{"a":15,"T":12}],
  ["te","పరామితీయ సమీకరణాలు: సైకిల్ చక్రం సైక్లాయిడ్, t = 0.3","bike",{"T":0.3}],
  ["ta","துணையலகுச் சமன்பாடுகள்: பந்து 25 m/s இல் 35° கோணத்தில், t = 2","ball",{"a":25,"b":35,"T":2}],
  ["ta","துணையலகுச் சமன்பாடுகள்: ட்ரோன் 3 m/s இல் 45°, t = 4","drone",{"a":3,"b":45,"T":4}],
  ["kn","ಪ್ರಾಚಲ ಸಮೀಕರಣಗಳು: ದೈತ್ಯ ಚಕ್ರ ತ್ರಿಜ್ಯ 8 ಮೀಟರ್, t = 6","ferris",{"a":8,"T":6}],
  ["kn","ಪ್ರಾಚಲ ಸಮೀಕರಣಗಳು: ಸೈಕಲ್ ಚಕ್ರದ ಸೈಕ್ಲಾಯ್ಡ್, 4 m/s, t = 0.5","bike",{"b":4,"T":0.5}]
],
i18n:{
 en:{
   "sw.q0":"A football is kicked at {a} m/s, {b}° above the ground.","sw.q1":"A Ferris wheel seat goes round a circle of radius {a} m, once every {b} s.","sw.q2":"A reflector sits on the rim of a bicycle wheel (radius {a} m) moving at {b} m/s.","sw.q3":"A drone starts 2 m up and flies straight at {a} m/s, climbing at {b}°.","sw.land":"It lands after {tf} s, so we look at that moment.","sw.idea":"<b>Parametric</b> motion gives the across position x and the up position y each as a rule in time t, like two clocks running together.","sw.at":"At t = {t} s: position ({x}, {y}) m. Across speed {vx} m/s, up speed {vy} m/s, so the real speed is √({px}² + {py}²) = <b>{sp} m/s</b>.","sw.vert":"The across speed is 0, so the path points straight up or down here.","sw.slope":"Slope of the path = up speed ÷ across speed = <b>{m}</b>. Distance travelled so far: {L} m.","sw.slope0":"Slope of the path = up speed ÷ across speed = <b>{m}</b> (flat: the top or bottom of the path). Distance travelled so far: {L} m.","sw.try":"Try it: move the time t slider and watch the blue velocity arrow change along the path.",
  "name":"Parametric & Vector-Valued Motion",
  "fsub":"x and y both depend on time t; velocity is the vector of their derivatives, speed is its length, and dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"Instead of y = f(x), give each coordinate as a function of a parameter t: r(t) = ⟨x(t), y(t)⟩. Differentiating each part gives the velocity vector, again the acceleration vector. The slope of the path is (dy/dt) ÷ (dx/dt), and the distance travelled adds the speed over time.",
  "p.cv":"path","p.a":"a: speed v or radius R","p.b":"b: angle θ°, period (s) or bike speed","p.T":"time t",
  "ex.ball":"⚽ Football kicked across a field","ex.ferris":"🎡 Ferris wheel seat","ex.bike":"🚲 Reflector on a bicycle wheel","ex.drone":"🚁 School drone climbing",
  "v.vert":"vertical tangent","v.L":"distance along the path","v.elim":"without t","v.Tf":"time of flight",
  "t1":"At t = {t} s the object is at ({x}, {y}) m with velocity ⟨{vx}, {vy}⟩ m/s, so its speed is {s} m/s and the path's slope is dy/dx = {d}.",
  "t2.0":"Eliminate t: t = x ÷ (v cos θ), so {E} — a parabola. The acceleration is always ⟨0, −9.8⟩ m/s², so d²y/dx² = {d2} stays the same everywhere.",
  "t2.1":"Eliminate t: cos² + sin² = 1 gives {E}, a circle. The speed is constant, but the acceleration {A} m/s² always points to the centre.",
  "t2.2":"A point on a rolling wheel traces a cycloid. It cannot be written neatly as y = f(x) — that is exactly why the parametric form is useful. At the ground the point stops for an instant (speed 0) and the tangent is vertical.",
  "t2.3":"Eliminate t: {E} — a straight line. Velocity and slope are constant and the acceleration is zero.",
  "t3.0":"Ask: at the top of the flight, what are y′ and dy/dx? (Both 0: the velocity is horizontal.)",
  "t3.1":"Ask: why is d²y/dx² negative on the top half and positive on the bottom half of the circle?",
  "t3.2":"Ask: how fast does the top of the wheel move compared with the bike? (Twice as fast: 2Rω.)",
  "t3.3":"Ask: what would make this path curve? (A non-zero acceleration, for example wind or a change in thrust.)",
  "t4.ball":"Sports analysts track a ball's x(t) and y(t) from video to measure launch speed and angle.",
  "t4.ferris":"Ferris wheel and merry-go-round seats move on circles: designers check the acceleration Rω² so riders feel comfortable.",
  "t4.bike":"Bicycle reflectors trace cycloids; the cycloid is also the fastest slide between two points (the brachistochrone).",
  "t4.drone":"Drones and aircraft fly by waypoints: each leg is a vector equation r(t) = r₀ + v·t.",
  "t5":"Second derivative: d²y/dx² = (d/dt of dy/dx) ÷ (dx/dt). The length of the path from t = a to b is ∫ √(x′² + y′²) dt.",
  "q1":"On the board: {f} with a = {a}, b = {b}. At t = {t} s find the velocity vector, the speed and dy/dx.",
  "q2":"Eliminate the parameter: x = {a}t + {b}, y = {c}t².",
  "q3":"r(t) = ⟨t², t³⟩. Find the speed and the acceleration vector at t = {k}.",
  "q4":"x = t², y = t³. Find dy/dx and d²y/dx² at t = {k}.",
  "q5":"Find the length of the path x = 3t², y = 2t³ from t = 0 to t = {k}."
 },
 es:{
   "sw.q0":"Se patea un balón a {a} m/s, {b}° por encima del suelo.","sw.q1":"Un asiento de una noria da vueltas en un círculo de radio {a} m, una vuelta cada {b} s.","sw.q2":"Un reflector va en el borde de la rueda de una bici (radio {a} m) que avanza a {b} m/s.","sw.q3":"Un dron empieza a 2 m de altura y vuela en línea recta a {a} m/s, subiendo con {b}°.","sw.land":"Cae al suelo a los {tf} s, así que miramos ese momento.","sw.idea":"El movimiento <b>paramétrico</b> da la posición horizontal x y la posición vertical y, cada una como una regla en el tiempo t, como dos relojes que avanzan juntos.","sw.at":"En t = {t} s: posición ({x}, {y}) m. Velocidad horizontal {vx} m/s, velocidad vertical {vy} m/s, así que la rapidez real es √({px}² + {py}²) = <b>{sp} m/s</b>.","sw.vert":"La velocidad horizontal es 0, así que aquí la trayectoria apunta recto hacia arriba o hacia abajo.","sw.slope":"Pendiente de la trayectoria = velocidad vertical ÷ velocidad horizontal = <b>{m}</b>. Distancia recorrida hasta ahora: {L} m.","sw.slope0":"Pendiente de la trayectoria = velocidad vertical ÷ velocidad horizontal = <b>{m}</b> (plana: lo más alto o lo más bajo de la trayectoria). Distancia recorrida hasta ahora: {L} m.","sw.try":"Pruébalo: mueve el control del tiempo t y mira cómo cambia la flecha azul de velocidad a lo largo de la trayectoria.",
  "name":"Movimiento paramétrico y funciones vectoriales",
  "fsub":"x e y dependen del tiempo t; la velocidad es el vector de sus derivadas, la rapidez es su longitud y dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"En lugar de y = f(x), da cada coordenada en función de un parámetro t: r(t) = ⟨x(t), y(t)⟩. Derivando cada parte se obtiene el vector velocidad; otra vez, el vector aceleración. La pendiente de la trayectoria es (dy/dt) ÷ (dx/dt) y la distancia recorrida suma la rapidez en el tiempo.",
  "p.cv":"trayectoria","p.a":"a: rapidez v o radio R","p.b":"b: ángulo θ°, periodo (s) o rapidez de la bici","p.T":"tiempo t",
  "ex.ball":"⚽ Balón pateado en la cancha","ex.ferris":"🎡 Asiento de una noria","ex.bike":"🚲 Reflector en la rueda de una bici","ex.drone":"🚁 Dron escolar que sube",
  "v.vert":"tangente vertical","v.L":"distancia por la trayectoria","v.elim":"sin t","v.Tf":"tiempo de vuelo",
  "t1":"En t = {t} s el objeto está en ({x}, {y}) m con velocidad ⟨{vx}, {vy}⟩ m/s, así que su rapidez es {s} m/s y la pendiente de la trayectoria es dy/dx = {d}.",
  "t2.0":"Elimina t: t = x ÷ (v cos θ), así {E}: una parábola. La aceleración es siempre ⟨0, −9.8⟩ m/s², por eso d²y/dx² = {d2} es igual en todas partes.",
  "t2.1":"Elimina t: cos² + sin² = 1 da {E}, una circunferencia. La rapidez es constante, pero la aceleración de {A} m/s² siempre apunta al centro.",
  "t2.2":"Un punto de una rueda que rueda traza una cicloide. No se escribe fácilmente como y = f(x): por eso la forma paramétrica es útil. En el suelo el punto se detiene un instante (rapidez 0) y la tangente es vertical.",
  "t2.3":"Elimina t: {E}, una recta. Velocidad y pendiente son constantes y la aceleración es cero.",
  "t3.0":"Pregunta: en lo más alto del vuelo, ¿cuánto valen y′ y dy/dx? (Ambos 0: la velocidad es horizontal.)",
  "t3.1":"Pregunta: ¿por qué d²y/dx² es negativa en la mitad de arriba y positiva en la de abajo?",
  "t3.2":"Pregunta: ¿qué tan rápido va lo más alto de la rueda comparado con la bici? (El doble: 2Rω.)",
  "t3.3":"Pregunta: ¿qué haría que esta trayectoria se curvara? (Una aceleración no nula, por ejemplo viento o un cambio de empuje.)",
  "t4.ball":"Los analistas deportivos siguen x(t) e y(t) del balón en video para medir la rapidez y el ángulo de salida.",
  "t4.ferris":"Los asientos de norias y carruseles se mueven en círculos: los diseñadores revisan la aceleración Rω² para que el viaje sea cómodo.",
  "t4.bike":"Los reflectores de bici trazan cicloides; la cicloide es además el tobogán más rápido entre dos puntos (braquistócrona).",
  "t4.drone":"Drones y aviones vuelan por puntos de paso: cada tramo es una ecuación vectorial r(t) = r₀ + v·t.",
  "t5":"Segunda derivada: d²y/dx² = (derivada en t de dy/dx) ÷ (dx/dt). La longitud de la trayectoria de t = a a b es ∫ √(x′² + y′²) dt.",
  "q1":"En la pizarra: {f} con a = {a}, b = {b}. En t = {t} s halla el vector velocidad, la rapidez y dy/dx.",
  "q2":"Elimina el parámetro: x = {a}t + {b}, y = {c}t².",
  "q3":"r(t) = ⟨t², t³⟩. Halla la rapidez y el vector aceleración en t = {k}.",
  "q4":"x = t², y = t³. Halla dy/dx y d²y/dx² en t = {k}.",
  "q5":"Halla la longitud de la trayectoria x = 3t², y = 2t³ de t = 0 a t = {k}."
 },
 hi:{
   "sw.q0":"एक फ़ुटबॉल को {a} m/s से, ज़मीन से {b}° ऊपर, मारा जाता है।","sw.q1":"जायंट व्हील की एक सीट {a} m त्रिज्या के वृत्त में घूमती है, हर {b} s में एक चक्कर।","sw.q2":"{b} m/s से चलती साइकिल के पहिये (त्रिज्या {a} m) के किनारे पर एक रिफ्लेक्टर लगा है।","sw.q3":"एक ड्रोन 2 m ऊँचाई से शुरू होकर {a} m/s से सीधा उड़ता है, {b}° पर चढ़ते हुए।","sw.land":"यह {tf} s बाद ज़मीन पर गिरती है, इसलिए हम उसी पल को देखते हैं।","sw.idea":"<b>प्राचलिक</b> गति क्षैतिज स्थिति x और ऊर्ध्व स्थिति y, दोनों को समय t के नियम के रूप में देती है, जैसे दो घड़ियाँ साथ-साथ चल रही हों।","sw.at":"t = {t} s पर: स्थिति ({x}, {y}) m। क्षैतिज चाल {vx} m/s, ऊर्ध्व चाल {vy} m/s, इसलिए असली चाल √({px}² + {py}²) = <b>{sp} m/s</b>।","sw.vert":"क्षैतिज चाल 0 है, इसलिए यहाँ पथ सीधा ऊपर या नीचे की ओर है।","sw.slope":"पथ की ढाल = ऊर्ध्व चाल ÷ क्षैतिज चाल = <b>{m}</b>। अब तक तय दूरी: {L} m।","sw.slope0":"पथ की ढाल = ऊर्ध्व चाल ÷ क्षैतिज चाल = <b>{m}</b> (सपाट: पथ का सबसे ऊपर या सबसे नीचे का बिंदु)। अब तक तय दूरी: {L} m।","sw.try":"करके देखिए: समय t स्लाइडर खिसकाइए और पथ के साथ नीले वेग तीर को बदलते देखिए।",
  "name":"प्राचलिक और सदिश-मान गति",
  "fsub":"x और y दोनों समय t पर निर्भर हैं; वेग उनके अवकलजों का सदिश है, चाल उसकी लंबाई है, और dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"y = f(x) की जगह हर निर्देशांक को प्राचल t के फलन के रूप में दें: r(t) = ⟨x(t), y(t)⟩। हर भाग का अवकलन वेग सदिश देता है, फिर से अवकलन त्वरण सदिश। पथ की प्रवणता (dy/dt) ÷ (dx/dt) है, और तय दूरी समय के साथ चाल को जोड़ती है।",
  "p.cv":"पथ","p.a":"a: चाल v या त्रिज्या R","p.b":"b: कोण θ°, आवर्तकाल (s) या साइकिल की चाल","p.T":"समय t",
  "ex.ball":"⚽ मैदान में मारी गई फ़ुटबॉल","ex.ferris":"🎡 जायंट व्हील की सीट","ex.bike":"🚲 साइकिल पहिये पर रिफ्लेक्टर","ex.drone":"🚁 स्कूल का ड्रोन ऊपर उठता",
  "v.vert":"ऊर्ध्वाधर स्पर्शरेखा","v.L":"पथ के साथ दूरी","v.elim":"t के बिना","v.Tf":"उड़ान का समय",
  "t1":"t = {t} s पर वस्तु ({x}, {y}) m पर है, वेग ⟨{vx}, {vy}⟩ m/s, इसलिए चाल {s} m/s है और पथ की प्रवणता dy/dx = {d} है।",
  "t2.0":"t हटाएँ: t = x ÷ (v cos θ), तो {E} — एक परवलय। त्वरण हमेशा ⟨0, −9.8⟩ m/s² है, इसलिए d²y/dx² = {d2} हर जगह समान है।",
  "t2.1":"t हटाएँ: cos² + sin² = 1 से {E}, एक वृत्त। चाल स्थिर है, पर {A} m/s² का त्वरण हमेशा केंद्र की ओर होता है।",
  "t2.2":"लुढ़कते पहिये पर एक बिंदु चक्रज बनाता है। इसे y = f(x) के रूप में आसानी से नहीं लिखा जा सकता — इसीलिए प्राचलिक रूप उपयोगी है। ज़मीन पर बिंदु एक पल रुकता है (चाल 0) और स्पर्शरेखा ऊर्ध्वाधर होती है।",
  "t2.3":"t हटाएँ: {E} — एक सरल रेखा। वेग और प्रवणता स्थिर हैं, त्वरण शून्य है।",
  "t3.0":"पूछें: उड़ान के शिखर पर y′ और dy/dx क्या हैं? (दोनों 0: वेग क्षैतिज है।)",
  "t3.1":"पूछें: वृत्त के ऊपरी आधे में d²y/dx² ऋणात्मक और निचले आधे में धनात्मक क्यों है?",
  "t3.2":"पूछें: पहिये का सबसे ऊपरी बिंदु साइकिल की तुलना में कितनी तेज़ चलता है? (दोगुना: 2Rω।)",
  "t3.3":"पूछें: यह पथ मुड़े, इसके लिए क्या चाहिए? (शून्येतर त्वरण, जैसे हवा या धक्के में बदलाव।)",
  "t4.ball":"खेल विश्लेषक वीडियो से गेंद के x(t) और y(t) ट्रैक करके प्रक्षेप चाल और कोण मापते हैं।",
  "t4.ferris":"जायंट व्हील और झूलों की सीटें वृत्त पर चलती हैं: डिज़ाइनर त्वरण Rω² जाँचते हैं ताकि सवारी आरामदायक हो।",
  "t4.bike":"साइकिल के रिफ्लेक्टर चक्रज बनाते हैं; दो बिंदुओं के बीच सबसे तेज़ फिसलन पथ भी चक्रज ही है।",
  "t4.drone":"ड्रोन और विमान पड़ाव-बिंदुओं से उड़ते हैं: हर हिस्सा एक सदिश समीकरण r(t) = r₀ + v·t है।",
  "t5":"द्वितीय अवकलज: d²y/dx² = (dy/dx का t के सापेक्ष अवकलज) ÷ (dx/dt)। t = a से b तक पथ की लंबाई ∫ √(x′² + y′²) dt है।",
  "q1":"बोर्ड पर: {f}, a = {a}, b = {b}। t = {t} s पर वेग सदिश, चाल और dy/dx ज्ञात करें।",
  "q2":"प्राचल हटाएँ: x = {a}t + {b}, y = {c}t²।",
  "q3":"r(t) = ⟨t², t³⟩। t = {k} पर चाल और त्वरण सदिश ज्ञात करें।",
  "q4":"x = t², y = t³। t = {k} पर dy/dx और d²y/dx² ज्ञात करें।",
  "q5":"t = 0 से t = {k} तक पथ x = 3t², y = 2t³ की लंबाई ज्ञात करें।"
 },
 te:{
   "sw.q0":"ఒక ఫుట్‌బాల్‌ను {a} m/s వేగంతో, నేల నుండి {b}° పైకి తన్నారు.","sw.q1":"జెయింట్ వీల్ సీటు {a} m వ్యాసార్ధం గల వృత్తంలో తిరుగుతుంది, ప్రతి {b} s కి ఒక చుట్టు.","sw.q2":"{b} m/s వేగంతో వెళ్తున్న సైకిల్ చక్రం (వ్యాసార్ధం {a} m) అంచుపై ఒక రిఫ్లెక్టర్ ఉంది.","sw.q3":"ఒక డ్రోన్ 2 m ఎత్తు నుండి మొదలై {a} m/s వేగంతో నేరుగా ఎగురుతుంది, {b}° కోణంలో పైకి.","sw.land":"ఇది {tf} s తర్వాత నేలను తాకుతుంది, కాబట్టి ఆ క్షణాన్ని చూస్తాం.","sw.idea":"<b>పరామితీయ</b> చలనం అడ్డ స్థానం x, నిలువు స్థానం y లను కాలం t లో నియమాలుగా ఇస్తుంది, రెండు గడియారాలు కలిసి నడిచినట్టు.","sw.at":"t = {t} s వద్ద: స్థానం ({x}, {y}) m. అడ్డ వేగం {vx} m/s, నిలువు వేగం {vy} m/s, కాబట్టి నిజమైన వేగం √({px}² + {py}²) = <b>{sp} m/s</b>.","sw.vert":"అడ్డ వేగం 0, కాబట్టి ఇక్కడ మార్గం నేరుగా పైకి లేదా కిందకి చూపుతుంది.","sw.slope":"మార్గం వాలు = నిలువు వేగం ÷ అడ్డ వేగం = <b>{m}</b>. ఇప్పటి వరకు ప్రయాణించిన దూరం: {L} m.","sw.slope0":"మార్గం వాలు = నిలువు వేగం ÷ అడ్డ వేగం = <b>{m}</b> (చదును: మార్గం అగ్రం లేదా అడుగు). ఇప్పటి వరకు ప్రయాణించిన దూరం: {L} m.","sw.try":"ప్రయత్నించండి: కాలం t స్లైడర్ జరిపి, మార్గం వెంట నీలి వేగ బాణం మారడం చూడండి.",
  "name":"పరామితీయ, సదిశ విలువ చలనం",
  "fsub":"x, y రెండూ కాలం t పై ఆధారపడతాయి; వేగం వాటి అవకలజాల సదిశ, వడి దాని పొడవు, dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"y = f(x) బదులు ప్రతి నిరూపకాన్ని పరామితి t ప్రమేయంగా ఇవ్వండి: r(t) = ⟨x(t), y(t)⟩. ప్రతి భాగాన్ని అవకలనం చేస్తే వేగ సదిశ, మళ్లీ చేస్తే త్వరణ సదిశ వస్తాయి. మార్గం వాలు (dy/dt) ÷ (dx/dt), ప్రయాణించిన దూరం కాలంపై వడిని కలుపుతుంది.",
  "p.cv":"మార్గం","p.a":"a: వడి v లేదా వ్యాసార్ధం R","p.b":"b: కోణం θ°, ఆవర్తన కాలం (s) లేదా సైకిల్ వడి","p.T":"కాలం t",
  "ex.ball":"⚽ మైదానంలో తన్నిన ఫుట్‌బాల్","ex.ferris":"🎡 జెయింట్ వీల్ సీటు","ex.bike":"🚲 సైకిల్ చక్రంపై రిఫ్లెక్టర్","ex.drone":"🚁 పాఠశాల డ్రోన్ పైకి ఎగరడం",
  "v.vert":"నిలువు స్పర్శరేఖ","v.L":"మార్గం వెంట దూరం","v.elim":"t లేకుండా","v.Tf":"ఎగిరే కాలం",
  "t1":"t = {t} s వద్ద వస్తువు ({x}, {y}) m వద్ద ఉంది, వేగం ⟨{vx}, {vy}⟩ m/s, కాబట్టి వడి {s} m/s, మార్గం వాలు dy/dx = {d}.",
  "t2.0":"t తొలగించండి: t = x ÷ (v cos θ), కాబట్టి {E} — ఒక పరావలయం. త్వరణం ఎప్పుడూ ⟨0, −9.8⟩ m/s², కాబట్టి d²y/dx² = {d2} అంతటా ఒకటే.",
  "t2.1":"t తొలగించండి: cos² + sin² = 1 నుంచి {E}, ఒక వృత్తం. వడి స్థిరం, కానీ {A} m/s² త్వరణం ఎప్పుడూ కేంద్రం వైపే.",
  "t2.2":"దొర్లే చక్రంపై బిందువు చక్రజం (సైక్లాయిడ్) గీస్తుంది. దాన్ని y = f(x) గా సులభంగా రాయలేం — అందుకే పరామితీయ రూపం ఉపయోగం. నేలపై బిందువు ఒక క్షణం ఆగుతుంది (వడి 0), స్పర్శరేఖ నిలువు.",
  "t2.3":"t తొలగించండి: {E} — ఒక సరళ రేఖ. వేగం, వాలు స్థిరం, త్వరణం సున్నా.",
  "t3.0":"అడగండి: ఎగురుడు శిఖరం వద్ద y′, dy/dx ఎంత? (రెండూ 0: వేగం క్షితిజ సమాంతరం.)",
  "t3.1":"అడగండి: వృత్తం పై సగంలో d²y/dx² ఋణం, కింది సగంలో ధనం ఎందుకు?",
  "t3.2":"అడగండి: చక్రం పై బిందువు సైకిల్‌తో పోలిస్తే ఎంత వేగంగా కదులుతుంది? (రెట్టింపు: 2Rω.)",
  "t3.3":"అడగండి: ఈ మార్గం వంగాలంటే ఏం కావాలి? (శూన్యేతర త్వరణం, ఉదా. గాలి లేదా తోపుడు మార్పు.)",
  "t4.ball":"క్రీడా విశ్లేషకులు వీడియో నుంచి బంతి x(t), y(t) ని గమనించి విసిరే వడి, కోణం కొలుస్తారు.",
  "t4.ferris":"జెయింట్ వీల్, రంగులరాట్నం సీట్లు వృత్తాలపై కదులుతాయి: ప్రయాణం సౌకర్యంగా ఉండేందుకు రూపకర్తలు త్వరణం Rω² ని పరీక్షిస్తారు.",
  "t4.bike":"సైకిల్ రిఫ్లెక్టర్లు చక్రజాలు గీస్తాయి; రెండు బిందువుల మధ్య అతి వేగవంతమైన జారుడు మార్గం కూడా చక్రజమే.",
  "t4.drone":"డ్రోన్లు, విమానాలు మజిలీ బిందువుల ద్వారా ఎగురుతాయి: ప్రతి భాగం ఒక సదిశ సమీకరణం r(t) = r₀ + v·t.",
  "t5":"రెండో అవకలజం: d²y/dx² = (dy/dx కి t దృష్ట్యా అవకలజం) ÷ (dx/dt). t = a నుంచి b వరకు మార్గం పొడవు ∫ √(x′² + y′²) dt.",
  "q1":"బోర్డుపై: {f}, a = {a}, b = {b}. t = {t} s వద్ద వేగ సదిశ, వడి, dy/dx కనుగొనండి.",
  "q2":"పరామితిని తొలగించండి: x = {a}t + {b}, y = {c}t².",
  "q3":"r(t) = ⟨t², t³⟩. t = {k} వద్ద వడి, త్వరణ సదిశ కనుగొనండి.",
  "q4":"x = t², y = t³. t = {k} వద్ద dy/dx, d²y/dx² కనుగొనండి.",
  "q5":"t = 0 నుంచి t = {k} వరకు మార్గం x = 3t², y = 2t³ పొడవు కనుగొనండి."
 },
 ta:{
   "sw.q0":"ஒரு கால்பந்து {a} m/s வேகத்தில், தரையிலிருந்து {b}° மேலே உதைக்கப்படுகிறது.","sw.q1":"ராட்டினச் சக்கர இருக்கை {a} m ஆரமுள்ள வட்டத்தில் சுற்றுகிறது, ஒவ்வொரு {b} s இல் ஒரு சுற்று.","sw.q2":"{b} m/s வேகத்தில் செல்லும் மிதிவண்டிச் சக்கரத்தின் (ஆரம் {a} m) விளிம்பில் ஒரு பிரதிபலிப்பான் உள்ளது.","sw.q3":"ஒரு ட்ரோன் 2 m உயரத்திலிருந்து தொடங்கி {a} m/s வேகத்தில் நேராகப் பறக்கிறது, {b}° கோணத்தில் மேலேறியபடி.","sw.land":"அது {tf} s இல் தரையில் விழுகிறது, எனவே அந்தக் கணத்தைப் பார்க்கிறோம்.","sw.idea":"<b>துணையலகு</b> இயக்கம் கிடை நிலை x, செங்குத்து நிலை y ஒவ்வொன்றையும் நேரம் t இன் விதியாகத் தருகிறது, இரண்டு கடிகாரங்கள் சேர்ந்து ஓடுவது போல.","sw.at":"t = {t} s ஆகும்போது: நிலை ({x}, {y}) m. கிடை வேகம் {vx} m/s, செங்குத்து வேகம் {vy} m/s, எனவே உண்மை வேகம் √({px}² + {py}²) = <b>{sp} m/s</b>.","sw.vert":"கிடை வேகம் 0, எனவே இங்கே பாதை நேராக மேலோ கீழோ காட்டுகிறது.","sw.slope":"பாதையின் சாய்வு = செங்குத்து வேகம் ÷ கிடை வேகம் = <b>{m}</b>. இதுவரை கடந்த தூரம்: {L} m.","sw.slope0":"பாதையின் சாய்வு = செங்குத்து வேகம் ÷ கிடை வேகம் = <b>{m}</b> (தட்டை: பாதையின் உச்சி அல்லது அடி). இதுவரை கடந்த தூரம்: {L} m.","sw.try":"செய்து பாருங்கள்: நேரம் t நழுவியை நகர்த்தி, பாதை வழியே நீல வேக அம்பு மாறுவதைப் பாருங்கள்.",
  "name":"துணையலகு மற்றும் வெக்டர் மதிப்பு இயக்கம்",
  "fsub":"x, y இரண்டும் நேரம் t ஐச் சார்ந்தவை; திசைவேகம் அவற்றின் வகைக்கெழுக்களின் வெக்டர், வேகம் அதன் நீளம், dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"y = f(x) க்குப் பதில் ஒவ்வொரு ஆயத்தொலைவையும் துணையலகு t இன் சார்பாகத் தருக: r(t) = ⟨x(t), y(t)⟩. ஒவ்வொரு பகுதியையும் வகையிட்டால் திசைவேக வெக்டர், மீண்டும் வகையிட்டால் முடுக்க வெக்டர். பாதையின் சாய்வு (dy/dt) ÷ (dx/dt), கடந்த தூரம் நேரத்தில் வேகத்தைக் கூட்டுகிறது.",
  "p.cv":"பாதை","p.a":"a: வேகம் v அல்லது ஆரம் R","p.b":"b: கோணம் θ°, அலைவு நேரம் (s) அல்லது மிதிவண்டி வேகம்","p.T":"நேரம் t",
  "ex.ball":"⚽ மைதானத்தில் உதைத்த கால்பந்து","ex.ferris":"🎡 ராட்டினச் சக்கர இருக்கை","ex.bike":"🚲 மிதிவண்டிச் சக்கரத்தில் பிரதிபலிப்பான்","ex.drone":"🚁 பள்ளி ட்ரோன் மேலேறுதல்",
  "v.vert":"நிலைக்குத்துத் தொடுகோடு","v.L":"பாதை வழி தூரம்","v.elim":"t இல்லாமல்","v.Tf":"பறக்கும் நேரம்",
  "t1":"t = {t} s இல் பொருள் ({x}, {y}) m இல் உள்ளது, திசைவேகம் ⟨{vx}, {vy}⟩ m/s, எனவே வேகம் {s} m/s, பாதையின் சாய்வு dy/dx = {d}.",
  "t2.0":"t ஐ நீக்கு: t = x ÷ (v cos θ), எனவே {E} — ஒரு பரவளையம். முடுக்கம் எப்போதும் ⟨0, −9.8⟩ m/s², எனவே d²y/dx² = {d2} எங்கும் ஒன்றே.",
  "t2.1":"t ஐ நீக்கு: cos² + sin² = 1 இலிருந்து {E}, ஒரு வட்டம். வேகம் மாறிலி, ஆனால் {A} m/s² முடுக்கம் எப்போதும் மையம் நோக்கி.",
  "t2.2":"உருளும் சக்கரத்தின் ஒரு புள்ளி சைக்ளாய்டு வரைகிறது. இதை y = f(x) ஆக எளிதில் எழுத முடியாது — அதனால்தான் துணையலகு வடிவம் பயனுள்ளது. தரையில் புள்ளி ஒரு கணம் நிற்கிறது (வேகம் 0), தொடுகோடு நிலைக்குத்து.",
  "t2.3":"t ஐ நீக்கு: {E} — ஒரு நேர்கோடு. திசைவேகமும் சாய்வும் மாறிலி, முடுக்கம் பூச்சியம்.",
  "t3.0":"கேளுங்கள்: பறப்பின் உச்சியில் y′, dy/dx என்ன? (இரண்டும் 0: திசைவேகம் கிடைமட்டம்.)",
  "t3.1":"கேளுங்கள்: வட்டத்தின் மேல் பாதியில் d²y/dx² குறை, கீழ் பாதியில் நேர் ஏன்?",
  "t3.2":"கேளுங்கள்: சக்கரத்தின் உச்சிப் புள்ளி மிதிவண்டியைவிட எவ்வளவு வேகமாக நகர்கிறது? (இருமடங்கு: 2Rω.)",
  "t3.3":"கேளுங்கள்: இந்தப் பாதை வளைய என்ன வேண்டும்? (பூச்சியமற்ற முடுக்கம், எ.கா. காற்று அல்லது உந்துவிசை மாற்றம்.)",
  "t4.ball":"விளையாட்டுப் பகுப்பாய்வாளர்கள் காணொளியிலிருந்து பந்தின் x(t), y(t) ஐப் பின்தொடர்ந்து எறிவேகம், கோணம் அளக்கின்றனர்.",
  "t4.ferris":"ராட்டினச் சக்கர இருக்கைகள் வட்டத்தில் நகர்கின்றன: பயணம் வசதியாக இருக்க வடிவமைப்பாளர்கள் முடுக்கம் Rω² ஐச் சரிபார்க்கின்றனர்.",
  "t4.bike":"மிதிவண்டிப் பிரதிபலிப்பான்கள் சைக்ளாய்டுகளை வரைகின்றன; இரு புள்ளிகளுக்கு இடையே மிக வேகமான சறுக்குப் பாதையும் சைக்ளாய்டே.",
  "t4.drone":"ட்ரோன்களும் விமானங்களும் வழிப்புள்ளிகள் மூலம் பறக்கின்றன: ஒவ்வொரு பகுதியும் ஒரு வெக்டர் சமன்பாடு r(t) = r₀ + v·t.",
  "t5":"இரண்டாம் வகைக்கெழு: d²y/dx² = (dy/dx ஐ t ஐப் பொறுத்து வகையிட்டது) ÷ (dx/dt). t = a முதல் b வரை பாதையின் நீளம் ∫ √(x′² + y′²) dt.",
  "q1":"பலகையில்: {f}, a = {a}, b = {b}. t = {t} s இல் திசைவேக வெக்டர், வேகம், dy/dx காண்க.",
  "q2":"துணையலகை நீக்குக: x = {a}t + {b}, y = {c}t².",
  "q3":"r(t) = ⟨t², t³⟩. t = {k} இல் வேகம், முடுக்க வெக்டர் காண்க.",
  "q4":"x = t², y = t³. t = {k} இல் dy/dx, d²y/dx² காண்க.",
  "q5":"t = 0 முதல் t = {k} வரை பாதை x = 3t², y = 2t³ இன் நீளம் காண்க."
 },
 kn:{
   "sw.q0":"ಒಂದು ಫುಟ್‌ಬಾಲ್ ಅನ್ನು {a} m/s ವೇಗದಲ್ಲಿ, ನೆಲದಿಂದ {b}° ಮೇಲೆ ಒದೆಯಲಾಗಿದೆ.","sw.q1":"ದೈತ್ಯ ಚಕ್ರದ ಆಸನ {a} m ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ಪ್ರತಿ {b} s ಗೆ ಒಂದು ಸುತ್ತು.","sw.q2":"{b} m/s ವೇಗದಲ್ಲಿ ಸಾಗುವ ಸೈಕಲ್ ಚಕ್ರದ (ತ್ರಿಜ್ಯ {a} m) ಅಂಚಿನಲ್ಲಿ ಒಂದು ಪ್ರತಿಫಲಕ ಇದೆ.","sw.q3":"ಒಂದು ಡ್ರೋನ್ 2 m ಎತ್ತರದಿಂದ ಆರಂಭಿಸಿ {a} m/s ವೇಗದಲ್ಲಿ ನೇರವಾಗಿ ಹಾರುತ್ತದೆ, {b}° ಕೋನದಲ್ಲಿ ಏರುತ್ತಾ.","sw.land":"ಅದು {tf} s ನಂತರ ನೆಲಕ್ಕೆ ಬೀಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಆ ಕ್ಷಣವನ್ನು ನೋಡುತ್ತೇವೆ.","sw.idea":"<b>ಪ್ರಾಚಲ</b> ಚಲನೆ ಅಡ್ಡ ಸ್ಥಾನ x ಮತ್ತು ಲಂಬ ಸ್ಥಾನ y ಪ್ರತಿಯೊಂದನ್ನೂ ಸಮಯ t ಯ ನಿಯಮವಾಗಿ ಕೊಡುತ್ತದೆ, ಎರಡು ಗಡಿಯಾರಗಳು ಒಟ್ಟಿಗೆ ಓಡಿದಂತೆ.","sw.at":"t = {t} s ಆದಾಗ: ಸ್ಥಾನ ({x}, {y}) m. ಅಡ್ಡ ವೇಗ {vx} m/s, ಲಂಬ ವೇಗ {vy} m/s, ಆದ್ದರಿಂದ ನಿಜವಾದ ವೇಗ √({px}² + {py}²) = <b>{sp} m/s</b>.","sw.vert":"ಅಡ್ಡ ವೇಗ 0, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಪಥ ನೇರವಾಗಿ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ತೋರುತ್ತದೆ.","sw.slope":"ಪಥದ ಇಳಿಜಾರು = ಲಂಬ ವೇಗ ÷ ಅಡ್ಡ ವೇಗ = <b>{m}</b>. ಇಲ್ಲಿಯವರೆಗೆ ಸಾಗಿದ ದೂರ: {L} m.","sw.slope0":"ಪಥದ ಇಳಿಜಾರು = ಲಂಬ ವೇಗ ÷ ಅಡ್ಡ ವೇಗ = <b>{m}</b> (ಸಮತಟ್ಟು: ಪಥದ ತುದಿ ಅಥವಾ ತಳ). ಇಲ್ಲಿಯವರೆಗೆ ಸಾಗಿದ ದೂರ: {L} m.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಸಮಯ t ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಪಥದ ಉದ್ದಕ್ಕೂ ನೀಲಿ ವೇಗದ ಬಾಣ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪ್ರಾಚಲ ಮತ್ತು ಸದಿಶ ಮೌಲ್ಯದ ಚಲನೆ",
  "fsub":"x ಮತ್ತು y ಎರಡೂ ಕಾಲ t ಮೇಲೆ ಅವಲಂಬಿತ; ವೇಗ ಅವುಗಳ ಅವಕಲಜಗಳ ಸದಿಶ, ಜವ ಅದರ ಉದ್ದ, dy/dx = (dy/dt) ÷ (dx/dt)",
  "idea":"y = f(x) ಬದಲು ಪ್ರತಿ ನಿರ್ದೇಶಾಂಕವನ್ನು ಪ್ರಾಚಲ t ಯ ಫಲನವಾಗಿ ಕೊಡಿ: r(t) = ⟨x(t), y(t)⟩. ಪ್ರತಿ ಭಾಗವನ್ನು ಅವಕಲಿಸಿದರೆ ವೇಗ ಸದಿಶ, ಮತ್ತೆ ಅವಕಲಿಸಿದರೆ ವೇಗೋತ್ಕರ್ಷ ಸದಿಶ. ಪಥದ ಇಳಿಜಾರು (dy/dt) ÷ (dx/dt), ಕ್ರಮಿಸಿದ ದೂರ ಕಾಲದಲ್ಲಿ ಜವವನ್ನು ಕೂಡಿಸುತ್ತದೆ.",
  "p.cv":"ಪಥ","p.a":"a: ಜವ v ಅಥವಾ ತ್ರಿಜ್ಯ R","p.b":"b: ಕೋನ θ°, ಆವರ್ತನ ಕಾಲ (s) ಅಥವಾ ಸೈಕಲ್ ಜವ","p.T":"ಕಾಲ t",
  "ex.ball":"⚽ ಮೈದಾನದಲ್ಲಿ ಒದ್ದ ಫುಟ್‌ಬಾಲ್","ex.ferris":"🎡 ದೈತ್ಯ ಚಕ್ರದ ಆಸನ","ex.bike":"🚲 ಸೈಕಲ್ ಚಕ್ರದ ಪ್ರತಿಫಲಕ","ex.drone":"🚁 ಶಾಲೆಯ ಡ್ರೋನ್ ಮೇಲೇರುವುದು",
  "v.vert":"ಲಂಬ ಸ್ಪರ್ಶಕ","v.L":"ಪಥದ ಉದ್ದಕ್ಕೂ ದೂರ","v.elim":"t ಇಲ್ಲದೆ","v.Tf":"ಹಾರಾಟದ ಕಾಲ",
  "t1":"t = {t} s ನಲ್ಲಿ ವಸ್ತು ({x}, {y}) m ನಲ್ಲಿದೆ, ವೇಗ ⟨{vx}, {vy}⟩ m/s, ಆದ್ದರಿಂದ ಜವ {s} m/s ಮತ್ತು ಪಥದ ಇಳಿಜಾರು dy/dx = {d}.",
  "t2.0":"t ತೆಗೆಯಿರಿ: t = x ÷ (v cos θ), ಆದ್ದರಿಂದ {E} — ಒಂದು ಪರವಲಯ. ವೇಗೋತ್ಕರ್ಷ ಯಾವಾಗಲೂ ⟨0, −9.8⟩ m/s², ಆದ್ದರಿಂದ d²y/dx² = {d2} ಎಲ್ಲೆಡೆ ಒಂದೇ.",
  "t2.1":"t ತೆಗೆಯಿರಿ: cos² + sin² = 1 ನಿಂದ {E}, ಒಂದು ವೃತ್ತ. ಜವ ಸ್ಥಿರ, ಆದರೆ {A} m/s² ವೇಗೋತ್ಕರ್ಷ ಯಾವಾಗಲೂ ಕೇಂದ್ರದ ಕಡೆ.",
  "t2.2":"ಉರುಳುವ ಚಕ್ರದ ಒಂದು ಬಿಂದು ಸೈಕ್ಲಾಯ್ಡ್ ರಚಿಸುತ್ತದೆ. ಇದನ್ನು y = f(x) ಆಗಿ ಸುಲಭವಾಗಿ ಬರೆಯಲಾಗದು — ಅದಕ್ಕಾಗಿಯೇ ಪ್ರಾಚಲ ರೂಪ ಉಪಯುಕ್ತ. ನೆಲದಲ್ಲಿ ಬಿಂದು ಒಂದು ಕ್ಷಣ ನಿಲ್ಲುತ್ತದೆ (ಜವ 0), ಸ್ಪರ್ಶಕ ಲಂಬ.",
  "t2.3":"t ತೆಗೆಯಿರಿ: {E} — ಒಂದು ಸರಳ ರೇಖೆ. ವೇಗ ಮತ್ತು ಇಳಿಜಾರು ಸ್ಥಿರ, ವೇಗೋತ್ಕರ್ಷ ಸೊನ್ನೆ.",
  "t3.0":"ಕೇಳಿ: ಹಾರಾಟದ ಶಿಖರದಲ್ಲಿ y′ ಮತ್ತು dy/dx ಎಷ್ಟು? (ಎರಡೂ 0: ವೇಗ ಅಡ್ಡವಾಗಿದೆ.)",
  "t3.1":"ಕೇಳಿ: ವೃತ್ತದ ಮೇಲಿನ ಅರ್ಧದಲ್ಲಿ d²y/dx² ಋಣ, ಕೆಳಗಿನ ಅರ್ಧದಲ್ಲಿ ಧನ ಏಕೆ?",
  "t3.2":"ಕೇಳಿ: ಚಕ್ರದ ಮೇಲ್ತುದಿ ಸೈಕಲ್‌ಗೆ ಹೋಲಿಸಿದರೆ ಎಷ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ? (ಎರಡರಷ್ಟು: 2Rω.)",
  "t3.3":"ಕೇಳಿ: ಈ ಪಥ ಬಾಗಲು ಏನು ಬೇಕು? (ಸೊನ್ನೆಯಲ್ಲದ ವೇಗೋತ್ಕರ್ಷ, ಉದಾ. ಗಾಳಿ ಅಥವಾ ನೂಕುಬಲದ ಬದಲಾವಣೆ.)",
  "t4.ball":"ಕ್ರೀಡಾ ವಿಶ್ಲೇಷಕರು ವಿಡಿಯೋದಿಂದ ಚೆಂಡಿನ x(t), y(t) ಹಿಂಬಾಲಿಸಿ ಎಸೆತದ ಜವ ಮತ್ತು ಕೋನ ಅಳೆಯುತ್ತಾರೆ.",
  "t4.ferris":"ದೈತ್ಯ ಚಕ್ರ ಮತ್ತು ತೊಟ್ಟಿಲು ಆಸನಗಳು ವೃತ್ತದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ: ಸವಾರಿ ಹಿತವಾಗಿರಲು ವಿನ್ಯಾಸಕರು ವೇಗೋತ್ಕರ್ಷ Rω² ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
  "t4.bike":"ಸೈಕಲ್ ಪ್ರತಿಫಲಕಗಳು ಸೈಕ್ಲಾಯ್ಡ್ ರಚಿಸುತ್ತವೆ; ಎರಡು ಬಿಂದುಗಳ ನಡುವಿನ ಅತಿ ವೇಗದ ಜಾರುದಾರಿಯೂ ಸೈಕ್ಲಾಯ್ಡ್.",
  "t4.drone":"ಡ್ರೋನ್ ಮತ್ತು ವಿಮಾನಗಳು ಮಾರ್ಗಬಿಂದುಗಳ ಮೂಲಕ ಹಾರುತ್ತವೆ: ಪ್ರತಿ ಭಾಗ ಒಂದು ಸದಿಶ ಸಮೀಕರಣ r(t) = r₀ + v·t.",
  "t5":"ಎರಡನೇ ಅವಕಲಜ: d²y/dx² = (dy/dx ಅನ್ನು t ಗೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿದ್ದು) ÷ (dx/dt). t = a ಯಿಂದ b ವರೆಗೆ ಪಥದ ಉದ್ದ ∫ √(x′² + y′²) dt.",
  "q1":"ಫಲಕದಲ್ಲಿ: {f}, a = {a}, b = {b}. t = {t} s ನಲ್ಲಿ ವೇಗ ಸದಿಶ, ಜವ ಮತ್ತು dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಪ್ರಾಚಲ ತೆಗೆಯಿರಿ: x = {a}t + {b}, y = {c}t².",
  "q3":"r(t) = ⟨t², t³⟩. t = {k} ನಲ್ಲಿ ಜವ ಮತ್ತು ವೇಗೋತ್ಕರ್ಷ ಸದಿಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"x = t², y = t³. t = {k} ನಲ್ಲಿ dy/dx ಮತ್ತು d²y/dx² ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"t = 0 ಯಿಂದ t = {k} ವರೆಗೆ ಪಥ x = 3t², y = 2t³ ನ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["parametric equation","parametric curve","parametric motion","vector-valued","vector valued","eliminate the parameter","velocity vector","acceleration vector","cycloid"],
    ex:{ball:["football","kicked","soccer ball"],ferris:["ferris wheel","big wheel"],bike:["bicycle wheel","reflector","cycloid"],drone:["drone"]},
    pmw:["parametric equation","parametric curve","vector-valued","eliminate the parameter"],param:{a:["speed"],b:["angle"],T:["time"]}},
  es:{law:["ecuaciones paramétricas","ecuación paramétrica","función vectorial","eliminar el parámetro","vector velocidad","cicloide"],
    ex:{ball:["balón","pateado"],ferris:["noria"],bike:["rueda de una bici","rueda de bicicleta","reflector"],drone:["dron"]},
    pmw:["ecuaciones paramétricas","función vectorial"],param:{a:["rapidez"],b:["ángulo"],T:["tiempo"]}},
  hi:{law:["प्राचलिक समीकरण","सदिश-मान फलन","सदिश मान फलन","प्राचल हटाएँ","वेग सदिश","चक्रज"],
    ex:{ball:["गेंद","फ़ुटबॉल"],ferris:["जायंट व्हील","झूला"],bike:["साइकिल पहिय","रिफ्लेक्टर"],drone:["ड्रोन"]},
    pmw:["प्राचलिक समीकरण","सदिश-मान फलन","सदिश मान फलन"],param:{a:["चाल"],b:["कोण"],T:["समय"]}},
  te:{law:["పరామితీయ సమీకరణ","సదిశ విలువ ప్రమేయ","పరామితిని తొలగించ","వేగ సదిశ","చక్రజం"],
    ex:{ball:["బంతి","ఫుట్‌బాల్"],ferris:["జెయింట్ వీల్","రంగులరాట్నం"],bike:["సైకిల్","సైక్లాయిడ్","రిఫ్లెక్టర్"],drone:["డ్రోన్"]},
    pmw:["పరామితీయ సమీకరణ","సదిశ విలువ ప్రమేయ"],param:{a:["వడి"],b:["కోణం"],T:["కాలం"]}},
  ta:{law:["துணையலகுச் சமன்பாடு","துணையலகு சமன்பாடு","வெக்டர் மதிப்புச் சார்பு","துணையலகை நீக்கு","திசைவேக வெக்டர்","சைக்ளாய்டு"],
    ex:{ball:["பந்து","கால்பந்து"],ferris:["ராட்டினம்","ராட்டினச் சக்கர"],bike:["மிதிவண்டி","சைக்ளாய்டு"],drone:["ட்ரோன்"]},
    pmw:["துணையலகுச் சமன்பாடு","துணையலகு சமன்பாடு","வெக்டர் மதிப்புச் சார்பு"],param:{a:["வேகம்"],b:["கோணம்"],T:["நேரம்"]}},
  kn:{law:["ಪ್ರಾಚಲ ಸಮೀಕರಣ","ಸದಿಶ ಮೌಲ್ಯದ ಫಲನ","ಪ್ರಾಚಲ ತೆಗೆ","ವೇಗ ಸದಿಶ","ಸೈಕ್ಲಾಯ್ಡ್"],
    ex:{ball:["ಚೆಂಡು","ಫುಟ್‌ಬಾಲ್"],ferris:["ದೈತ್ಯ ಚಕ್ರ","ತೊಟ್ಟಿಲು"],bike:["ಸೈಕಲ್","ಸೈಕ್ಲಾಯ್ಡ್"],drone:["ಡ್ರೋನ್"]},
    pmw:["ಪ್ರಾಚಲ ಸಮೀಕರಣ","ಸದಿಶ ಮೌಲ್ಯದ ಫಲನ"],param:{a:["ಜವ"],b:["ಕೋನ"],T:["ಕಾಲ"]}}
}
});
})(window.TB);
