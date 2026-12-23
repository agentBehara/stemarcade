// Rolling Motion & Rotational Kinetic Energy — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='rolling', tx=TB.tr(ID), G=9.8;
const B={cycle:1,disc:0.5,bowling:0.4,football:2/3}, FLAT={cycle:true,disc:true}, BS={cycle:'1',disc:'1/2',bowling:'2/5',football:'2/3'};
const idOf=ex=>B[ex&&ex.id]!==undefined?ex.id:'cycle';
const AXC='⊙', AXP='P', AXD='⌀';
const RW=['radius','radio','त्रिज्या','వ్యాసార్ధ','ஆர','ತ್ರಿಜ್ಯ'], HW=['high','height','tall','altura','alto','ऊँच','ऊंच','ऊँचाई','ఎత్తు','ఎత్తై','உயர','ಎತ್ತರ'];
const near=(s,at,list)=>{ let d=1e9; list.forEach(w=>{ let i=s.indexOf(w); while(i>=0){ d=Math.min(d,Math.abs(i-at)); i=s.indexOf(w,i+1); } }); return d; };
TB.topic({
id:ID, subj:'phy', ord:12.65, short:"v = √(2gh ÷ (1 + k²/R²))",
hint:[],
route:[{kw:'rl', s:10}],   // rolling words beat Torque & MI and Energy
formula:'a = g sin θ ÷ (1 + k²/R²) · KE = ½mv² + ½Iω²',
params:{ m:{l:'p.m',u:'kg',min:0.1,max:100,step:0.1,kind:'mass'}, R:{l:'p.R',u:'m',min:0.02,max:1,step:0.01},
         h:{l:'p.h',u:'m',min:0.1,max:20,step:0.1}, th:{l:'p.th',u:'°',min:5,max:60,step:1,kind:'angle'}, ax:{l:'p.ax',choice:[AXC,AXP,AXD]} },
examples:[
  {id:'cycle',set:{m:1.5,R:0.34,h:2,th:10,ax:AXC}},
  {id:'disc',set:{m:20,R:0.15,h:1.2,th:15,ax:AXC}},
  {id:'bowling',set:{m:7,R:0.11,h:1,th:12,ax:AXC}},
  {id:'football',set:{m:0.43,R:0.11,h:3,th:20,ax:AXC}}
],
calc(p){ return {h:+p.h||0}; },   // the rest depends on the shape of the example: see full()
full(p,ex){ const id=idOf(ex), b=B[id], m=Math.max(+p.m||0,0.01), R=Math.max(+p.R||0,0.01), h=Math.max(+p.h||0,0.01), th=clamp(+p.th||30,1,89), s=Math.sin(th*RAD);
  const a=G*s/(1+b), v=Math.sqrt(2*G*h/(1+b)), w=v/R, Lr=h/s, T=Math.sqrt(2*Lr/a), T0=Math.sqrt(2*Lr/(G*s)), E=m*G*h, Kt=0.5*m*v*v, Kr=0.5*b*m*v*v;
  const Icm=b*m*R*R, IP=Icm+m*R*R, Id=FLAT[id]?Icm/2:Icm, ax=[AXC,AXP,AXD].includes(p.ax)?p.ax:AXC, I=ax===AXP?IP:ax===AXD?Id:Icm;
  return {id,b,m,R,h,th,a,v,w,Lr,T,T0,E,Kt,Kr,Icm,IP,Id,ax,I,k:R*Math.sqrt(b)}; },
vals(p,r0,ex){ const r=this.full(p,ex), d=r.Icm<0.01?5:3;
  return [['k²/R²',BS[r.id]],[tx('v.a'),fmt(r.a)+' m/s²'],[tx('v.v'),fmt(r.v)+' m/s'],[tx('v.w'),fmt(r.w)+' '+tx('u.w')],[tx('v.Kt'),fmt(r.Kt)+' J'],[tx('v.Kr'),fmt(r.Kr)+' J'],
    [tx('v.k'),fmt(r.k,3)+' m'],[tx('v.I')+' ('+r.ax+')',fmt(r.I,d)+' kg·m²']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,ex){ const r=this.full(p,ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', d=r.Icm<0.01?5:3, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m=fmt(r.m), sh=tx('o.'+r.id), bs=BS[r.id], E=fmt(r.E), v=fmt(r.v);
  const w={m,sh,bs,E,v,R:fmt(r.R),h:fmt(r.h),th:fmt(r.th),eqE:eq(r.m*9.8*r.h,E),Kt:fmt(r.Kt),Kr:fmt(r.Kr),T:fmt(r.T),Lr:fmt(r.Lr),T0:fmt(r.T0),Icm:fmt(r.Icm,d),eqP:eq(pr(fmt(r.Icm,d))+r.m*r.R*r.R,fmt(r.IP,d)),IP:fmt(r.IP,d),eqD:eq(pr(fmt(r.Icm,d))/2,fmt(r.Id,d)),Id:fmt(r.Id,d)};
  out.push(S('intro',w));
  out.push(S('idea'));
  out.push(S('energy',w));
  out.push(S('speed',w));
  out.push(S('time',w));
  if(r.ax===AXP) out.push(S('axP',w));
  else if(r.ax===AXD) out.push(S(FLAT[r.id]?'axDflat':'axDball',w));
  out.push(S('try'));
  return out; },
talk(p,r0,ex){ const r=this.full(p,ex), d=r.Icm<0.01?5:3, o={v:fmt(r.v),w:fmt(r.w),v2:fmt(2*r.v),E:fmt(r.E),Kt:fmt(r.Kt),Kr:fmt(r.Kr),b:BS[r.id],a:fmt(r.a),t:fmt(r.T),t0:fmt(r.T0),L:fmt(r.Lr),k:fmt(r.k,3),I:fmt(r.Icm,d),IP:fmt(r.IP,d),Id:fmt(r.Id,d),o:tx('o.'+r.id)};
  const t5=r.ax===AXP?'t5.P':r.ax===AXD?(FLAT[r.id]?'t5.D':'t5.S'):'t5.C';
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx('t4',o),tx(t5,o),tx('t6.'+r.id),tx('t7')]; },
draw(c,W,H,p,r0,t,ex){
  const r=this.full(p,ex), id=r.id, done=t>=999, ink=THEME.ink, tau=done?1:clamp((t%5)/3,0,1);
  sky(c,W,H,'#90caf9','#e3f2fd');
  // the slope, scaled to fit, drawn at its real angle
  const thv=clamp(r.th,5,60)*RAD, yb=480; let run=500, hp=run*Math.tan(thv); if(hp>320){ hp=320; run=hp/Math.tan(thv); }
  const x0=40, y0=yb-hp, x1=x0+run, len=Math.hypot(run,hp), ux=run/len, uy=hp/len;
  c.fillStyle='#7cb342'; c.fillRect(0,yb,620,H-yb); c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,yb); c.lineTo(x0,yb); c.closePath(); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(x1,yb,52,Math.PI,Math.PI+thv); c.stroke(); label(c,'θ = '+fmt(r.th)+'°',x1-96,yb-18,THEME.gold,14);
  label(c,'h = '+fmt(r.h)+' m',x0+30,(y0+yb)/2,ink,14,'left');
  // the body rolls: distance ∝ time², turning angle = distance ÷ radius
  const rp=clamp(16+r.R*70,18,64), pos=Math.min(tau*tau,1)*(len-rp*1.2)+rp*0.6, cx=x0+ux*pos+uy*rp, cy=y0+uy*pos-ux*rp, ang=pos/rp;
  c.save(); c.translate(cx,cy); c.rotate(ang);
  if(id==='cycle'){ c.strokeStyle='#212121'; c.lineWidth=Math.max(4,rp*0.18); c.beginPath(); c.arc(0,0,rp*0.9,0,7); c.stroke(); c.strokeStyle='#b0bec5'; c.lineWidth=1.5; for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*rp*0.82,Math.sin(a)*rp*0.82); c.stroke(); } c.fillStyle='#e53935'; c.beginPath(); c.arc(rp*0.9,0,4,0,7); c.fill(); }
  else if(id==='disc'){ c.fillStyle='#455a64'; c.beginPath(); c.arc(0,0,rp,0,7); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.arc(0,0,rp*0.3,0,7); c.fill(); c.fillStyle='#ffca28'; c.fillRect(rp*0.35,-3,rp*0.6,6); }
  else if(id==='bowling'){ c.fillStyle='#1a237e'; c.beginPath(); c.arc(0,0,rp,0,7); c.fill(); c.fillStyle='#000'; [[0.3,-0.3],[0.48,-0.08],[0.18,-0.5]].forEach(([u,v])=>{ c.beginPath(); c.arc(u*rp,v*rp,Math.max(2,rp*0.1),0,7); c.fill(); }); }
  else { c.fillStyle='#fafafa'; c.beginPath(); c.arc(0,0,rp,0,7); c.fill(); c.strokeStyle='#212121'; c.lineWidth=1.5; c.stroke(); c.fillStyle='#212121'; c.beginPath(); for(let i=0;i<5;i++){ const a=i*1.2566-1.57; c.lineTo(Math.cos(a)*rp*0.32,Math.sin(a)*rp*0.32); } c.closePath(); c.fill(); }
  c.restore();
  // velocities: contact point 0, centre v, top 2v (all along the slope)
  const vl=Math.max(0,Math.min(70*tau,(615-cx-uy*rp)/(2*ux))); c.fillStyle=THEME.fric; c.beginPath(); c.arc(cx-uy*rp,cy+ux*rp,5,0,7); c.fill();
  if(vl>4){ arrow(c,cx,cy,cx+ux*vl,cy+uy*vl,THEME.vel,null,4); arrow(c,cx+uy*rp,cy-ux*rp,cx+uy*rp+ux*2*vl,cy-ux*rp+uy*2*vl,THEME.force,null,4); }
  label(c,'v',cx+ux*vl+14,cy+uy*vl+4,THEME.vel,14); label(c,'2v',Math.min(cx+uy*rp+ux*2*vl+4,598),cy-ux*rp+uy*2*vl-18,THEME.force,14); label(c,'0',cx-uy*rp-16,cy+ux*rp+10,THEME.fric,14);
  // energy bars: m·g·h → ½mv² + ½Iω²
  const bx=645, bw=280; c.fillStyle=THEME.panel; rr(c,bx-10,12,bw+20,236,12); c.fill(); label(c,tx('c.energy'),bx+bw/2,28,ink,14);
  const f=tau*tau, rows=[[tx('c.pe'),r.E*(1-f),THEME.gold],[tx('c.kt'),r.Kt*f,THEME.vel],[tx('c.kr'),r.Kr*f,THEME.force]];
  c.save(); c.font='700 13px '+CF; c.textAlign='left'; c.textBaseline='middle';
  rows.forEach(([n,v,col],i)=>{ const y=70+i*58; c.fillStyle=ink; c.fillText(n,bx,y-14,bw-120); c.fillStyle=THEME.grid; c.fillRect(bx,y,bw,18); c.fillStyle=col; c.fillRect(bx,y,bw*clamp(v/Math.max(r.E,1e-9),0,1),18); c.fillStyle=ink; c.textAlign='right'; c.fillText(fmt(v)+' J',bx+bw,y-14,110); c.textAlign='left'; });
  c.restore();
  // the axis: centre, contact point (parallel axes) or a diameter (perpendicular axes); dashed circle = radius of gyration
  c.fillStyle=THEME.panel; rr(c,bx-10,258,bw+20,267,12); c.fill(); label(c,tx('c.axis'),bx+bw/2,274,ink,14);
  const ox=bx+bw/2, oy=392, Rv=80;
  c.fillStyle=id==='cycle'?'rgba(0,0,0,0)':id==='disc'?'#607d8b':id==='bowling'?'#3949ab':'#eeeeee'; c.beginPath(); c.arc(ox,oy,Rv,0,7); c.fill();
  c.strokeStyle=ink; c.lineWidth=id==='cycle'?8:2; c.beginPath(); c.arc(ox,oy,Rv,0,7); c.stroke();
  c.save(); c.setLineDash([6,5]); c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.arc(ox,oy,Rv*Math.sqrt(r.b)*(done?1:0.6+0.4*Math.abs(Math.sin(t))),0,7); c.stroke(); c.restore();
  label(c,'k = '+fmt(r.k,3)+' m',ox+Rv-10,oy-Rv+6,THEME.good,13);
  c.fillStyle=THEME.force; c.strokeStyle=THEME.force; c.lineWidth=3;
  if(r.ax===AXC){ c.beginPath(); c.arc(ox,oy,7,0,7); c.fill(); }
  else if(r.ax===AXP){ c.beginPath(); c.arc(ox,oy+Rv,7,0,7); c.fill(); c.save(); c.setLineDash([4,4]); c.lineWidth=1.5; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox,oy+Rv); c.stroke(); c.restore(); label(c,'d = R',ox+30,oy+Rv/2,THEME.force,13); }
  else { c.save(); c.setLineDash([8,5]); c.beginPath(); c.moveTo(ox-Rv-20,oy); c.lineTo(ox+Rv+20,oy); c.stroke(); c.restore(); }
  label(c,'I = '+fmt(r.I,r.Icm<0.01?5:3)+' kg·m²',ox,oy+Rv+28,THEME.force,14);
  readout(c,['a = g sin θ ÷ (1 + '+BS[id]+') = '+fmt(r.a)+' m/s²','v = '+fmt(r.v*tau)+' m/s · ω = '+fmt(r.w*tau)+' '+tx('u.w')],14,12);
},
problems(p,r0,ex){ const r=this.full(p,ex);
  const cur={from:true,q:tx('q1',{o:tx('o.'+r.id),m:fmt(r.m),R:fmt(r.R),h:fmt(r.h),b:BS[r.id]}),steps:[`m·g·h = ½mv² + ½(mk²)(v ÷ R)² = ½mv²(1 + k²/R²)`,`v = √(2 × 9.8 × ${fmt(r.h)} ÷ (1 + ${BS[r.id]}))`,`ω = v ÷ R = ${fmt(r.v)} ÷ ${fmt(r.R)}`],ans:`v = ${fmt(r.v)} m/s · ω = ${fmt(r.w)} ${tx('u.w')}`};
  const m2=pick([2,5,7]), v2=pick([2,3,4]);
  const q2={q:tx('q2',{m:m2,v:v2}),steps:[`½mv² = ½ × ${m2} × ${v2}² = ${fmt(0.5*m2*v2*v2)} J`,`½Iω² = ½ × (2/5)mR² × (v ÷ R)² = ⅕mv² = ${fmt(0.2*m2*v2*v2)} J`],ans:`KE = ${fmt(0.7*m2*v2*v2)} J`};
  const m3=pick([2,4,8]), R3=pick([0.2,0.3,0.5]);
  const q3={q:tx('q3',{m:m3,R:R3}),steps:[`I = ½mR² = ½ × ${m3} × ${R3}² = ${fmt(0.5*m3*R3*R3,4)} kg·m²`,`k = √(I ÷ m) = R ÷ √2`],ans:`k = ${fmt(R3/Math.SQRT2,3)} m`};
  const m4=pick([2,3,4]), R4=pick([0.1,0.2,0.4]);
  const q4={q:tx('q4',{m:m4,R:R4}),steps:[`I = I_cm + md² = ½mR² + mR²`,`I = 1.5 × ${m4} × ${R4}²`],ans:`I = ${fmt(1.5*m4*R4*R4,4)} kg·m²`};
  const m5=pick([1,2,5]), R5=pick([0.3,0.5,0.6]);
  const q5={q:tx('q5',{m:m5,R:R5}),steps:[`I_z = mR² = ${fmt(m5*R5*R5,4)} kg·m² ;  I_z = I_x + I_y, I_x = I_y`,`I_x = I_z ÷ 2`],ans:`I = ${fmt(m5*R5*R5/2,4)} kg·m²`};
  const th6=pick([20,30,45]), s6=Math.sin(th6*RAD);
  const q6={q:tx('q6',{th:th6}),steps:[`a = g sin θ ÷ (1 + k²/R²): ${tx('o.bowling')} ${fmt(G*s6/1.4)}, ${tx('o.disc')} ${fmt(G*s6/1.5)}, ${tx('o.cycle')} ${fmt(G*s6/2)} m/s²`,tx('s6b')],ans:tx('a6')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  const as=x.byKind('angle'); if(as[0]) setP('th',as[0].v);
  const raw=x.raw.toLowerCase(), cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ)/.exec(raw);
  if(cm){ setP('R',+cm[1]/100); nums.filter(n=>!n.kind&&n.v===+cm[1]).forEach(n=>n.kind='used'); }
  x.byKind('length').forEach(n=>{ const v=n.v*n.f, dR=near(raw,n.at,RW), dH=near(raw,n.at,HW); if(dR<dH&&dR<40) setP('R',v); else setP('h',v); });
  if(x.has(q,x.KW.axp||[])) setP('ax',AXP,tx('und.P')); else if(x.has(q,x.KW.axd||[])) setP('ax',AXD,tx('und.D'));
},
tests:[
  ["en","a bicycle wheel of radius 0.34 m rolls down a 2 m high slope at 10°","cycle",{"R":0.34,"h":2,"th":10}],
  ["en","solid trolley wheel, 20 kg, radius 0.15 m, rolling down a ramp 1.2 m high at 15°","disc",{"m":20,"R":0.15,"h":1.2,"th":15}],
  ["en","a 7 kg bowling ball rolls down a 1 m high ramp: rotational kinetic energy","bowling",{"m":7,"h":1}],
  ["en","a football rolling down a 3 m high hill at 20°, radius of gyration","football",{"h":3,"th":20}],
  ["en","bicycle wheel rolling: moment about the contact point, parallel axis theorem","cycle",{"ax":"P"}],
  ["es","una bola de boliche de 7 kg rueda por una rampa de 1 m de altura","bowling",{"m":7,"h":1}],
  ["hi","साइकिल का पहिया 0.34 मीटर त्रिज्या, 2 मीटर ऊँची ढलान पर लुढ़कता है","cycle",{"R":0.34,"h":2}],
  ["te","ఫుట్‌బాల్ 3 మీటర్ల ఎత్తైన వాలుపై దొర్లుతుంది","football",{"h":3}],
  ["ta","20 கிலோ திண்ம சக்கரம் 1.2 மீட்டர் உயர சரிவில் உருள்கிறது","disc",{"m":20,"h":1.2}],
  ["kn","7 ಕಿಲೋ ಬೌಲಿಂಗ್ ಚೆಂಡು 1 ಮೀಟರ್ ಎತ್ತರದ ಇಳಿಜಾರಿನಲ್ಲಿ ಉರುಳುತ್ತದೆ","bowling",{"m":7,"h":1}]
],
i18n:{
 en:{
   "sw.intro":"A {m} kg {sh} of radius {R} m starts at rest and rolls down a slope {h} m high, tilted at {th}°.","sw.idea":"A rolling thing both <b>moves</b> and <b>spins</b>. The energy it gets from coming down is shared between moving and spinning, so it is slower than a block sliding on ice. The more mass sits far from the centre, the bigger the spinning share.","sw.energy":"Energy from the drop = {m} × 9.8 × {h} {eqE} {E} J (joules). For a {sh} the spin share number is {bs} (ring 1, hollow ball 2/3, disc 1/2, solid ball 2/5).","sw.speed":"Speed at the bottom = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ means square root): {Kt} J of moving and {Kr} J of spinning.","sw.time":"It takes {T} s to roll down the {Lr} m slope; a block sliding with no friction would take only {T0} s. The mass does not change the speed at all.","sw.axP":"About the touching point P, the moment of inertia is {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² (the parallel-axis rule).","sw.axDflat":"About a diameter of this flat wheel, the moment of inertia is half: {Icm} ÷ 2 {eqD} {Id} kg·m².","sw.axDball":"A ball is the same about every diameter: {Icm} kg·m².","sw.try":"Try it: make the mass 10 times bigger and watch the speed at the bottom stay the same.",
  "name":"Rolling Motion & Rotational Kinetic Energy",
  "fsub":"rolling without slipping: v = ωR · KE = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · parallel axes I = I_cm + md² · perpendicular axes I_z = I_x + I_y",
  "idea":"A rolling body both moves forward and spins. Its energy is shared between moving (½mv²) and turning (½Iω²), so a body whose mass sits far from the axis (large radius of gyration k) rolls down a slope more slowly. Mass and size do not matter, only the shape factor k²/R².",
  "p.m":"mass m","p.R":"radius R","p.h":"height of the slope h","p.th":"slope angle θ","p.ax":"axis: ⊙ centre · P contact point · ⌀ diameter",
  "ex.cycle":"🚲 Bicycle wheel (ring) on a slope","ex.disc":"🛞 Solid trolley wheel (disc) down a ramp","ex.bowling":"🎳 Bowling ball (solid sphere) on the return ramp","ex.football":"⚽ Football (hollow sphere) rolling downhill",
  "o.cycle":"ring","o.disc":"disc","o.bowling":"solid ball","o.football":"hollow ball",
  "v.a":"acceleration down the slope","v.v":"speed at the bottom v","v.w":"spin at the bottom ω","v.Kt":"½mv² (moving)","v.Kr":"½Iω² (turning)","v.k":"radius of gyration k","v.I":"moment of inertia",
  "u.w":"rad/s",
  "t1":"Rolling without slipping: v = ωR. At the bottom v = {v} m/s and ω = {w} rad/s. The top of the {o} moves at 2v = {v2} m/s, and the point touching the slope is momentarily at rest.",
  "t2":"Energy: m·g·h = {E} J becomes ½mv² = {Kt} J of moving plus ½Iω² = {Kr} J of turning. The ratio turning ÷ moving is k²/R² = {b}.",
  "t3":"a = g sin θ ÷ (1 + k²/R²) = {a} m/s², so it takes {t} s to roll down the {L} m slope; a block sliding with no friction would take only {t0} s.",
  "t4":"Radius of gyration k = R√(k²/R²) = {k} m: the whole mass placed at distance k from the axis would give the same I = mk² = {I} kg·m².",
  "t5.C":"About the central axis (⊙) I = {I} kg·m². Choose P to use the parallel-axis theorem, or ⌀ for the perpendicular-axis theorem.",
  "t5.P":"Parallel-axis theorem: about the contact point P, I = I_cm + mR² = {IP} kg·m². Rolling is a pure turn about P, and ½I_Pω² gives the same total energy, {E} J.",
  "t5.D":"Perpendicular-axis theorem for a flat body: I_z = I_x + I_y. The two diameters of this {o} are alike, so I about a diameter = {I} ÷ 2 = {Id} kg·m².",
  "t5.S":"A ball is not a flat body, so the perpendicular-axis theorem does not apply; by symmetry every diameter is a central axis, so I = {I} kg·m² about any of them.",
  "t6.cycle":"A bicycle wheel has most of its mass in the rim (k ≈ R), so half its kinetic energy is spin: light rims make a racing cycle quicker to speed up.",
  "t6.disc":"Trolley and suitcase wheels are solid discs: one third of their kinetic energy is spin. Ask: which reaches the bottom of a ramp first, a disc or a ring?",
  "t6.bowling":"A bowling ball rolls with only 2/7 of its energy as spin, so solid balls win rolling races. Mass does not matter: a marble and a bowling ball tie.",
  "t6.football":"A football's mass is in its shell (k²/R² = 2/3), so it rolls down a hill slower than a solid ball of the same size. Ask: how could you tell a raw egg from a boiled one by rolling?",
  "t7":"Race on one slope: solid ball (2/5) first, then disc (1/2), hollow ball (2/3), and ring (1) last, whatever their masses or sizes.",
  "q1":"On the board: a {o} (k²/R² = {b}) of mass {m} kg and radius {R} m rolls from rest down a slope {h} m high without slipping. Find its speed and spin at the bottom. (g = 9.8 m/s²)",
  "q2":"A {m} kg solid ball rolls along the floor at {v} m/s without slipping. Find its total kinetic energy.",
  "q3":"A solid disc has mass {m} kg and radius {R} m. Find its radius of gyration about its central axis.",
  "q4":"Use the parallel-axis theorem: find I of a disc ({m} kg, radius {R} m) about an axis through a point on its rim, perpendicular to the disc.",
  "q5":"A thin ring has mass {m} kg and radius {R} m. Use the perpendicular-axis theorem to find I about a diameter.",
  "q6":"A solid ball, a disc and a ring are released together on a {th}° slope. In what order do they reach the bottom?",
  "s6b":"The biggest acceleration arrives first; mass and radius cancel",
  "a6":"ball first, then disc, then ring",
  "und.P":"axis through the contact point","und.D":"axis along a diameter",
  "c.energy":"where m·g·h goes","c.pe":"m·g·h left","c.kt":"½mv² moving","c.kr":"½Iω² turning","c.axis":"axis and radius of gyration"
 },
 es:{
   "sw.intro":"Un objeto ({sh}) de {m} kg y radio {R} m parte del reposo y rueda por una rampa de {h} m de alto, inclinada {th}°.","sw.idea":"Un objeto que rueda a la vez <b>avanza</b> y <b>gira</b>. La energía que gana al bajar se reparte entre avanzar y girar, así que va más lento que un bloque que se desliza sobre hielo. Cuanta más masa está lejos del centro, mayor es la parte del giro.","sw.energy":"Energía de la bajada = {m} × 9.8 × {h} {eqE} {E} J (julios). Para este objeto ({sh}) el número de la parte de giro es {bs} (aro 1, bola hueca 2/3, disco 1/2, bola maciza 2/5).","sw.speed":"Velocidad abajo = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ significa raíz cuadrada): {Kt} J de avance y {Kr} J de giro.","sw.time":"Tarda {T} s en bajar rodando la rampa de {Lr} m; un bloque que se deslizara sin rozamiento tardaría solo {T0} s. La masa no cambia la velocidad en absoluto.","sw.axP":"Respecto al punto de contacto P, el momento de inercia es {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² (la regla de los ejes paralelos).","sw.axDflat":"Respecto a un diámetro de esta rueda plana, el momento de inercia es la mitad: {Icm} ÷ 2 {eqD} {Id} kg·m².","sw.axDball":"Una bola es igual respecto a cualquier diámetro: {Icm} kg·m².","sw.try":"Pruébalo: haz la masa 10 veces mayor y mira cómo la velocidad abajo sigue igual.",
  "name":"Rodadura y energía cinética de rotación",
  "fsub":"rodar sin deslizar: v = ωR · EC = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · ejes paralelos I = I_cm + md² · ejes perpendiculares I_z = I_x + I_y",
  "idea":"Un cuerpo que rueda avanza y gira a la vez. Su energía se reparte entre avanzar (½mv²) y girar (½Iω²), así que un cuerpo con la masa lejos del eje (radio de giro k grande) baja más despacio por una pendiente. La masa y el tamaño no importan, solo el factor de forma k²/R².",
  "p.m":"masa m","p.R":"radio R","p.h":"altura de la pendiente h","p.th":"ángulo de la pendiente θ","p.ax":"eje: ⊙ centro · P punto de contacto · ⌀ diámetro",
  "ex.cycle":"🚲 Rueda de bicicleta (aro) en una pendiente","ex.disc":"🛞 Rueda maciza de carrito (disco) por una rampa","ex.bowling":"🎳 Bola de boliche (esfera maciza) en la rampa de retorno","ex.football":"⚽ Balón (esfera hueca) rodando cuesta abajo",
  "o.cycle":"aro","o.disc":"disco","o.bowling":"esfera maciza","o.football":"esfera hueca",
  "v.a":"aceleración por la pendiente","v.v":"rapidez abajo v","v.w":"giro abajo ω","v.Kt":"½mv² (avance)","v.Kr":"½Iω² (giro)","v.k":"radio de giro k","v.I":"momento de inercia",
  "u.w":"radianes/s",
  "t1":"Rodar sin deslizar: v = ωR. Abajo v = {v} m/s y ω = {w} radianes/s. La parte de arriba del {o} va a 2v = {v2} m/s y el punto que toca la pendiente está un instante en reposo.",
  "t2":"Energía: m·g·h = {E} J se convierte en ½mv² = {Kt} J de avance más ½Iω² = {Kr} J de giro. La razón giro ÷ avance es k²/R² = {b}.",
  "t3":"a = g sen θ ÷ (1 + k²/R²) = {a} m/s², así que tarda {t} s en bajar los {L} m de pendiente; un bloque deslizando sin fricción tardaría solo {t0} s.",
  "t4":"Radio de giro k = R√(k²/R²) = {k} m: toda la masa a distancia k del eje daría el mismo I = mk² = {I} kg·m².",
  "t5.C":"Respecto al eje central (⊙) I = {I} kg·m². Elige P para usar el teorema de ejes paralelos, o ⌀ para el de ejes perpendiculares.",
  "t5.P":"Teorema de ejes paralelos: respecto al punto de contacto P, I = I_cm + mR² = {IP} kg·m². Rodar es un giro puro alrededor de P, y ½I_Pω² da la misma energía total, {E} J.",
  "t5.D":"Teorema de ejes perpendiculares para un cuerpo plano: I_z = I_x + I_y. Los dos diámetros de este {o} son iguales, así que I respecto a un diámetro = {I} ÷ 2 = {Id} kg·m².",
  "t5.S":"Una esfera no es un cuerpo plano, así que el teorema de ejes perpendiculares no se aplica; por simetría todo diámetro es un eje central, y I = {I} kg·m² respecto a cualquiera.",
  "t6.cycle":"Una rueda de bicicleta tiene casi toda su masa en la llanta (k ≈ R), así que la mitad de su energía cinética es giro: llantas ligeras aceleran antes.",
  "t6.disc":"Las ruedas de carritos y maletas son discos macizos: un tercio de su energía cinética es giro. Pregunta: ¿qué llega antes abajo de una rampa, un disco o un aro?",
  "t6.bowling":"Una bola de boliche rueda con solo 2/7 de su energía en giro, por eso las esferas macizas ganan las carreras. La masa no importa: una canica y una bola empatan.",
  "t6.football":"La masa de un balón está en su cáscara (k²/R² = 2/3), así que baja una colina más despacio que una bola maciza del mismo tamaño. Pregunta: ¿cómo distinguir un huevo crudo de uno cocido haciéndolos rodar?",
  "t7":"Carrera en una pendiente: esfera maciza (2/5) primero, luego disco (1/2), esfera hueca (2/3) y aro (1) al final, sean cuales sean sus masas y tamaños.",
  "q1":"En la pizarra: un {o} (k²/R² = {b}) de {m} kg y radio {R} m baja rodando sin deslizar desde el reposo por una pendiente de {h} m de altura. Halla su rapidez y su giro abajo. (g = 9.8 m/s²)",
  "q2":"Una esfera maciza de {m} kg rueda por el piso a {v} m/s sin deslizar. Halla su energía cinética total.",
  "q3":"Un disco macizo tiene {m} kg y radio {R} m. Halla su radio de giro respecto a su eje central.",
  "q4":"Usa el teorema de ejes paralelos: halla I de un disco ({m} kg, radio {R} m) respecto a un eje por un punto del borde, perpendicular al disco.",
  "q5":"Un aro delgado tiene {m} kg y radio {R} m. Usa el teorema de ejes perpendiculares para hallar I respecto a un diámetro.",
  "q6":"Una esfera maciza, un disco y un aro se sueltan juntos en una pendiente de {th}°. ¿En qué orden llegan abajo?",
  "s6b":"Llega primero el de mayor aceleración; la masa y el radio se cancelan",
  "a6":"esfera primero, luego disco, luego aro",
  "und.P":"eje por el punto de contacto","und.D":"eje por un diámetro",
  "c.energy":"a dónde va m·g·h","c.pe":"m·g·h restante","c.kt":"½mv² avance","c.kr":"½Iω² giro","c.axis":"eje y radio de giro"
 },
 hi:{
   "sw.intro":"{R} m त्रिज्या वाला {m} kg का {sh} विराम से शुरू होकर {h} m ऊँची, {th}° झुकी ढलान पर लुढ़कता है।","sw.idea":"लुढ़कती चीज़ <b>आगे बढ़ती</b> भी है और <b>घूमती</b> भी है। नीचे आने से मिली ऊर्जा बढ़ने और घूमने में बँटती है, इसलिए वह बर्फ़ पर फिसलते गुटके से धीमी होती है। जितना ज़्यादा द्रव्यमान केंद्र से दूर, घूमने का हिस्सा उतना बड़ा।","sw.energy":"गिरावट से ऊर्जा = {m} × 9.8 × {h} {eqE} {E} J (जूल)। {sh} के लिए घूमने के हिस्से की संख्या {bs} है (छल्ला 1, खोखली गेंद 2/3, चकती 1/2, ठोस गेंद 2/5)।","sw.speed":"नीचे पहुँचकर चाल = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ का मतलब वर्गमूल): {Kt} J बढ़ने की और {Kr} J घूमने की।","sw.time":"{Lr} m ढलान पर लुढ़कने में {T} s लगते हैं; बिना घर्षण फिसलता गुटका केवल {T0} s लेता। द्रव्यमान चाल को बिल्कुल नहीं बदलता।","sw.axP":"छूने वाले बिंदु P के परितः जड़त्व आघूर्ण {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² है (समांतर अक्ष नियम)।","sw.axDflat":"इस चपटे पहिये के व्यास के परितः जड़त्व आघूर्ण आधा है: {Icm} ÷ 2 {eqD} {Id} kg·m²।","sw.axDball":"गेंद हर व्यास के परितः एक जैसी है: {Icm} kg·m²।","sw.try":"करके देखो: द्रव्यमान 10 गुना करो और नीचे की चाल वही रहती देखो।",
  "name":"लोटनिक गति और घूर्णी गतिज ऊर्जा",
  "fsub":"बिना फिसले लुढ़कना: v = ωR · गतिज ऊर्जा = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · समांतर अक्ष I = I_cm + md² · लंब अक्ष I_z = I_x + I_y",
  "idea":"लुढ़कती वस्तु आगे भी बढ़ती है और घूमती भी है। उसकी ऊर्जा आगे बढ़ने (½mv²) और घूमने (½Iω²) में बँटती है, इसलिए जिसका द्रव्यमान अक्ष से दूर हो (बड़ी घूर्णन त्रिज्या k) वह ढलान पर धीरे उतरती है। द्रव्यमान और आकार से फ़र्क नहीं पड़ता, केवल आकृति गुणक k²/R² से।",
  "p.m":"द्रव्यमान m","p.R":"त्रिज्या R","p.h":"ढलान की ऊँचाई h","p.th":"ढलान का कोण θ","p.ax":"अक्ष: ⊙ केंद्र · P संपर्क बिंदु · ⌀ व्यास",
  "ex.cycle":"🚲 ढलान पर साइकिल का पहिया (छल्ला)","ex.disc":"🛞 रैंप पर ट्रॉली का ठोस पहिया (चकती)","ex.bowling":"🎳 वापसी रैंप पर बॉलिंग गेंद (ठोस गोला)","ex.football":"⚽ ढलान पर लुढ़कती फ़ुटबॉल (खोखला गोला)",
  "o.cycle":"छल्ले","o.disc":"चकती","o.bowling":"ठोस गोले","o.football":"खोखले गोले",
  "v.a":"ढलान पर त्वरण","v.v":"नीचे चाल v","v.w":"नीचे घूर्णन ω","v.Kt":"½mv² (स्थानांतरीय)","v.Kr":"½Iω² (घूर्णी)","v.k":"घूर्णन त्रिज्या k","v.I":"जड़त्व आघूर्ण",
  "u.w":"रेडियन/s",
  "t1":"बिना फिसले लुढ़कना: v = ωR। नीचे v = {v} m/s और ω = {w} रेडियन/s। {o} का ऊपरी बिंदु 2v = {v2} m/s से चलता है, और ढलान को छूता बिंदु क्षण भर विराम में होता है।",
  "t2":"ऊर्जा: m·g·h = {E} J बदलती है ½mv² = {Kt} J स्थानांतरीय और ½Iω² = {Kr} J घूर्णी ऊर्जा में। घूर्णी ÷ स्थानांतरीय अनुपात k²/R² = {b}।",
  "t3":"a = g sin θ ÷ (1 + k²/R²) = {a} m/s², इसलिए {L} m ढलान उतरने में {t} s लगते हैं; बिना घर्षण फिसलता गुटका केवल {t0} s लेता।",
  "t4":"घूर्णन त्रिज्या k = R√(k²/R²) = {k} m: पूरा द्रव्यमान अक्ष से k दूरी पर रखने पर वही I = mk² = {I} kg·m² मिलेगा।",
  "t5.C":"केंद्रीय अक्ष (⊙) के परितः I = {I} kg·m²। समांतर अक्ष प्रमेय के लिए P चुनें, या लंब अक्ष प्रमेय के लिए ⌀।",
  "t5.P":"समांतर अक्ष प्रमेय: संपर्क बिंदु P के परितः I = I_cm + mR² = {IP} kg·m²। लुढ़कना P के परितः शुद्ध घूर्णन है, और ½I_Pω² वही कुल ऊर्जा {E} J देता है।",
  "t5.D":"समतल वस्तु के लिए लंब अक्ष प्रमेय: I_z = I_x + I_y। इस {o} के दोनों व्यास समान हैं, इसलिए व्यास के परितः I = {I} ÷ 2 = {Id} kg·m²।",
  "t5.S":"गोला समतल वस्तु नहीं, इसलिए लंब अक्ष प्रमेय लागू नहीं होता; सममिति से हर व्यास केंद्रीय अक्ष है, इसलिए किसी के भी परितः I = {I} kg·m²।",
  "t6.cycle":"साइकिल के पहिये का अधिकांश द्रव्यमान रिम में होता है (k ≈ R), इसलिए उसकी आधी गतिज ऊर्जा घूर्णी है: हल्के रिम से रेसिंग साइकिल जल्दी तेज़ होती है।",
  "t6.disc":"ट्रॉली और सूटकेस के पहिये ठोस चकती हैं: उनकी गतिज ऊर्जा का एक-तिहाई घूर्णी है। पूछिए: रैंप के नीचे पहले कौन पहुँचेगा, चकती या छल्ला?",
  "t6.bowling":"बॉलिंग गेंद की केवल 2/7 ऊर्जा घूर्णी होती है, इसलिए ठोस गोले लुढ़कने की दौड़ जीतते हैं। द्रव्यमान से फ़र्क नहीं: कंचा और बॉलिंग गेंद बराबर रहते हैं।",
  "t6.football":"फ़ुटबॉल का द्रव्यमान उसके खोल में है (k²/R² = 2/3), इसलिए वह उसी आकार के ठोस गोले से धीरे उतरती है। पूछिए: लुढ़काकर कच्चा और उबला अंडा कैसे पहचानें?",
  "t7":"एक ढलान पर दौड़: ठोस गोला (2/5) पहले, फिर चकती (1/2), खोखला गोला (2/3), और छल्ला (1) अंत में, द्रव्यमान या आकार चाहे जो हो।",
  "q1":"बोर्ड पर: {m} kg द्रव्यमान और {R} m त्रिज्या का {o} (k²/R² = {b}) विराम से {h} m ऊँची ढलान पर बिना फिसले लुढ़कता है। नीचे उसकी चाल और घूर्णन ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q2":"{m} kg का ठोस गोला फ़र्श पर {v} m/s से बिना फिसले लुढ़कता है। उसकी कुल गतिज ऊर्जा ज्ञात कीजिए।",
  "q3":"एक ठोस चकती का द्रव्यमान {m} kg और त्रिज्या {R} m है। केंद्रीय अक्ष के परितः उसकी घूर्णन त्रिज्या ज्ञात कीजिए।",
  "q4":"समांतर अक्ष प्रमेय से: चकती ({m} kg, त्रिज्या {R} m) का I उसकी परिधि के बिंदु से होकर जाने वाले, चकती के लंबवत अक्ष के परितः ज्ञात कीजिए।",
  "q5":"एक पतले छल्ले का द्रव्यमान {m} kg और त्रिज्या {R} m है। लंब अक्ष प्रमेय से व्यास के परितः I ज्ञात कीजिए।",
  "q6":"ठोस गोला, चकती और छल्ला {th}° ढलान पर एक साथ छोड़े जाते हैं। वे किस क्रम में नीचे पहुँचेंगे?",
  "s6b":"सबसे अधिक त्वरण वाला पहले पहुँचता है; द्रव्यमान और त्रिज्या कट जाते हैं",
  "a6":"पहले गोला, फिर चकती, फिर छल्ला",
  "und.P":"संपर्क बिंदु से होकर अक्ष","und.D":"व्यास के अनुदिश अक्ष",
  "c.energy":"m·g·h कहाँ गई","c.pe":"बची m·g·h","c.kt":"½mv² स्थानांतरीय","c.kr":"½Iω² घूर्णी","c.axis":"अक्ष और घूर्णन त्रिज्या"
 },
 te:{
   "sw.intro":"{R} m వ్యాసార్ధం గల {m} kg {sh} నిశ్చల స్థితి నుంచి మొదలై {h} m ఎత్తు, {th}° వాలు ఉన్న ఏటవాలుపై దొర్లుతుంది.","sw.idea":"దొర్లే వస్తువు <b>ముందుకు కదులుతుంది</b>, <b>తిరుగుతుంది</b> కూడా. కిందికి రావడంతో వచ్చే శక్తి కదలడానికి, తిరగడానికి పంచుకోబడుతుంది, కాబట్టి అది మంచుపై జారే దిమ్మె కంటే నెమ్మది. కేంద్రం నుంచి దూరంగా ఎంత ఎక్కువ ద్రవ్యరాశి ఉంటే, తిరిగే వాటా అంత పెద్దది.","sw.energy":"దిగడం వల్ల శక్తి = {m} × 9.8 × {h} {eqE} {E} J (జౌల్స్). {sh} కి తిరిగే వాటా సంఖ్య {bs} (ఉంగరం 1, బోలు బంతి 2/3, బిళ్ల 1/2, ఘన బంతి 2/5).","sw.speed":"అడుగున వేగం = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ అంటే వర్గమూలం): కదలికకు {Kt} J, తిరగడానికి {Kr} J.","sw.time":"{Lr} m ఏటవాలుపై దొర్లడానికి {T} s పడుతుంది; ఘర్షణ లేకుండా జారే దిమ్మెకు {T0} s మాత్రమే పడుతుంది. ద్రవ్యరాశి వేగాన్ని అసలు మార్చదు.","sw.axP":"తాకే బిందువు P చుట్టూ జడత్వ భ్రామకం {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² (సమాంతర అక్ష నియమం).","sw.axDflat":"ఈ చదునైన చక్రం వ్యాసం చుట్టూ జడత్వ భ్రామకం సగం: {Icm} ÷ 2 {eqD} {Id} kg·m².","sw.axDball":"బంతి ప్రతి వ్యాసం చుట్టూ ఒకేలా ఉంటుంది: {Icm} kg·m².","sw.try":"ప్రయత్నించు: ద్రవ్యరాశిని 10 రెట్లు చేయి, అడుగున వేగం అలాగే ఉండడం చూడు.",
  "name":"దొర్లే చలనం, భ్రమణ గతిజ శక్తి",
  "fsub":"జారకుండా దొర్లడం: v = ωR · గతిజ శక్తి = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · సమాంతర అక్షాలు I = I_cm + md² · లంబ అక్షాలు I_z = I_x + I_y",
  "idea":"దొర్లే వస్తువు ముందుకు కదులుతూ తిరుగుతుంది కూడా. దాని శక్తి ముందుకు కదలడం (½mv²), తిరగడం (½Iω²) మధ్య పంచుకుంటుంది, కాబట్టి ద్రవ్యరాశి అక్షానికి దూరంగా ఉన్న వస్తువు (పెద్ద భ్రమణ వ్యాసార్ధం k) వాలుపై నెమ్మదిగా దిగుతుంది. ద్రవ్యరాశి, పరిమాణం ముఖ్యం కాదు, ఆకార గుణకం k²/R² మాత్రమే.",
  "p.m":"ద్రవ్యరాశి m","p.R":"వ్యాసార్ధం R","p.h":"వాలు ఎత్తు h","p.th":"వాలు కోణం θ","p.ax":"అక్షం: ⊙ కేంద్రం · P స్పర్శ బిందువు · ⌀ వ్యాసం",
  "ex.cycle":"🚲 వాలుపై సైకిల్ చక్రం (వలయం)","ex.disc":"🛞 ర్యాంప్‌పై ట్రాలీ ఘన చక్రం (పళ్ళెం)","ex.bowling":"🎳 తిరుగు ర్యాంప్‌పై బౌలింగ్ బంతి (ఘన గోళం)","ex.football":"⚽ కొండ దిగుతూ దొర్లే ఫుట్‌బాల్ (బోలు గోళం)",
  "o.cycle":"వలయం","o.disc":"పళ్ళెం","o.bowling":"ఘన గోళం","o.football":"బోలు గోళం",
  "v.a":"వాలుపై త్వరణం","v.v":"కింద వేగం v","v.w":"కింద కోణీయ వేగం ω","v.Kt":"½mv² (స్థానాంతర)","v.Kr":"½Iω² (భ్రమణ)","v.k":"భ్రమణ వ్యాసార్ధం k","v.I":"జడత్వ భ్రామకం",
  "u.w":"రేడియన్/s",
  "t1":"జారకుండా దొర్లడం: v = ωR. కింద v = {v} m/s, ω = {w} రేడియన్/s. {o} పై భాగం 2v = {v2} m/s తో కదులుతుంది, వాలును తాకే బిందువు క్షణకాలం నిశ్చలంగా ఉంటుంది.",
  "t2":"శక్తి: m·g·h = {E} J మారుతుంది ½mv² = {Kt} J స్థానాంతర, ½Iω² = {Kr} J భ్రమణ శక్తిగా. భ్రమణ ÷ స్థానాంతర నిష్పత్తి k²/R² = {b}.",
  "t3":"a = g sin θ ÷ (1 + k²/R²) = {a} m/s², కాబట్టి {L} m వాలు దిగడానికి {t} s పడుతుంది; ఘర్షణ లేకుండా జారే దిమ్మెకు {t0} s చాలు.",
  "t4":"భ్రమణ వ్యాసార్ధం k = R√(k²/R²) = {k} m: మొత్తం ద్రవ్యరాశిని అక్షం నుండి k దూరంలో ఉంచితే అదే I = mk² = {I} kg·m² వస్తుంది.",
  "t5.C":"కేంద్ర అక్షం (⊙) పరంగా I = {I} kg·m². సమాంతర అక్ష సిద్ధాంతానికి P, లంబ అక్ష సిద్ధాంతానికి ⌀ ఎంచుకోండి.",
  "t5.P":"సమాంతర అక్ష సిద్ధాంతం: స్పర్శ బిందువు P పరంగా I = I_cm + mR² = {IP} kg·m². దొర్లడం P చుట్టూ శుద్ధ భ్రమణం, ½I_Pω² అదే మొత్తం శక్తి {E} J ఇస్తుంది.",
  "t5.D":"సమతల వస్తువుకు లంబ అక్ష సిద్ధాంతం: I_z = I_x + I_y. ఈ {o} రెండు వ్యాసాలు ఒకేలా ఉంటాయి, కాబట్టి వ్యాసం పరంగా I = {I} ÷ 2 = {Id} kg·m².",
  "t5.S":"గోళం సమతల వస్తువు కాదు, కాబట్టి లంబ అక్ష సిద్ధాంతం వర్తించదు; సౌష్ఠవం వల్ల ప్రతి వ్యాసం కేంద్ర అక్షమే, కాబట్టి ఏ వ్యాసం పరంగానైనా I = {I} kg·m².",
  "t6.cycle":"సైకిల్ చక్రం ద్రవ్యరాశి చాలావరకు అంచులో ఉంటుంది (k ≈ R), కాబట్టి దాని గతిజ శక్తిలో సగం భ్రమణమే: తేలిక అంచులతో రేసింగ్ సైకిల్ త్వరగా వేగం పుంజుకుంటుంది.",
  "t6.disc":"ట్రాలీ, సూట్‌కేస్ చక్రాలు ఘన పళ్ళేలు: వాటి గతిజ శక్తిలో మూడో వంతు భ్రమణం. అడగండి: ర్యాంప్ కిందకు ముందు ఏది చేరుతుంది, పళ్ళెమా వలయమా?",
  "t6.bowling":"బౌలింగ్ బంతి శక్తిలో 2/7 మాత్రమే భ్రమణం, అందుకే ఘన గోళాలు దొర్లే పందెం గెలుస్తాయి. ద్రవ్యరాశి ముఖ్యం కాదు: గోలీ, బౌలింగ్ బంతి సమానంగా వస్తాయి.",
  "t6.football":"ఫుట్‌బాల్ ద్రవ్యరాశి దాని పొరలో ఉంటుంది (k²/R² = 2/3), కాబట్టి అదే పరిమాణం గల ఘన బంతి కంటే నెమ్మదిగా దిగుతుంది. అడగండి: దొర్లించి పచ్చి గుడ్డును, ఉడికిన గుడ్డును ఎలా గుర్తిస్తారు?",
  "t7":"ఒకే వాలుపై పందెం: ఘన గోళం (2/5) ముందు, తర్వాత పళ్ళెం (1/2), బోలు గోళం (2/3), చివరగా వలయం (1), ద్రవ్యరాశి, పరిమాణం ఏదైనా.",
  "q1":"బోర్డుపై: {m} kg ద్రవ్యరాశి, {R} m వ్యాసార్ధం గల {o} (k²/R² = {b}) నిశ్చల స్థితి నుండి {h} m ఎత్తైన వాలుపై జారకుండా దొర్లుతుంది. కింద దాని వేగం, కోణీయ వేగం కనుగొనండి. (g = 9.8 m/s²)",
  "q2":"{m} kg ఘన గోళం నేలపై {v} m/s తో జారకుండా దొర్లుతుంది. దాని మొత్తం గతిజ శక్తి కనుగొనండి.",
  "q3":"ఘన పళ్ళెం ద్రవ్యరాశి {m} kg, వ్యాసార్ధం {R} m. కేంద్ర అక్షం పరంగా దాని భ్రమణ వ్యాసార్ధం కనుగొనండి.",
  "q4":"సమాంతర అక్ష సిద్ధాంతంతో: పళ్ళెం ({m} kg, వ్యాసార్ధం {R} m) యొక్క I ను దాని అంచు బిందువు గుండా, పళ్ళేనికి లంబంగా ఉన్న అక్షం పరంగా కనుగొనండి.",
  "q5":"సన్నని వలయం ద్రవ్యరాశి {m} kg, వ్యాసార్ధం {R} m. లంబ అక్ష సిద్ధాంతంతో వ్యాసం పరంగా I కనుగొనండి.",
  "q6":"ఘన గోళం, పళ్ళెం, వలయం {th}° వాలుపై కలిసి వదిలారు. అవి ఏ క్రమంలో కిందకు చేరుతాయి?",
  "s6b":"ఎక్కువ త్వరణం ఉన్నది ముందు చేరుతుంది; ద్రవ్యరాశి, వ్యాసార్ధం రద్దవుతాయి",
  "a6":"ముందు గోళం, తర్వాత పళ్ళెం, తర్వాత వలయం",
  "und.P":"స్పర్శ బిందువు గుండా అక్షం","und.D":"వ్యాసం వెంట అక్షం",
  "c.energy":"m·g·h ఎక్కడికి","c.pe":"మిగిలిన m·g·h","c.kt":"½mv² స్థానాంతర","c.kr":"½Iω² భ్రమణ","c.axis":"అక్షం, భ్రమణ వ్యాసార్ధం"
 },
 ta:{
   "sw.intro":"{R} m ஆரமுள்ள {m} kg {sh} ஓய்விலிருந்து தொடங்கி {h} m உயரமும் {th}° சாய்வும் கொண்ட சரிவில் உருள்கிறது.","sw.idea":"உருளும் பொருள் <b>நகரவும்</b> செய்கிறது, <b>சுழலவும்</b> செய்கிறது. கீழே வருவதால் கிடைக்கும் ஆற்றல் நகர்வுக்கும் சுழற்சிக்கும் பகிரப்படுகிறது, எனவே அது பனியில் சறுக்கும் கட்டையை விட மெதுவானது. மையத்திலிருந்து தொலைவில் எவ்வளவு அதிக நிறை உள்ளதோ, சுழற்சிப் பங்கு அவ்வளவு பெரியது.","sw.energy":"இறக்கத்தால் ஆற்றல் = {m} × 9.8 × {h} {eqE} {E} J (ஜூல்). இந்த {sh}: சுழற்சிப் பங்கு எண் {bs} (வளையம் 1, உள்ளீடற்ற பந்து 2/3, வட்டு 1/2, திண்மப் பந்து 2/5).","sw.speed":"அடியில் வேகம் = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ என்றால் வர்க்கமூலம்): நகர்வுக்கு {Kt} J, சுழற்சிக்கு {Kr} J.","sw.time":"{Lr} m சரிவில் உருள {T} s ஆகிறது; உராய்வின்றிச் சறுக்கும் கட்டைக்கு {T0} s மட்டுமே ஆகும். நிறை வேகத்தைச் சிறிதும் மாற்றுவதில்லை.","sw.axP":"தொடும் புள்ளி P ஐப் பொறுத்து நிலைமத் திருப்புத்திறன் {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² (இணை அச்சு விதி).","sw.axDflat":"இந்தத் தட்டையான சக்கரத்தின் விட்டத்தைப் பொறுத்து நிலைமத் திருப்புத்திறன் பாதி: {Icm} ÷ 2 {eqD} {Id} kg·m².","sw.axDball":"பந்து ஒவ்வொரு விட்டத்தைப் பொறுத்தும் ஒன்றே: {Icm} kg·m².","sw.try":"செய்து பார்: நிறையை 10 மடங்காக்கி, அடியில் வேகம் மாறாமல் இருப்பதைப் பார்.",
  "name":"உருளும் இயக்கமும் சுழற்சி இயக்க ஆற்றலும்",
  "fsub":"வழுக்காமல் உருளுதல்: v = ωR · இயக்க ஆற்றல் = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · இணை அச்சு I = I_cm + md² · செங்குத்து அச்சு I_z = I_x + I_y",
  "idea":"உருளும் பொருள் முன்னேறவும் செய்யும், சுழலவும் செய்யும். அதன் ஆற்றல் முன்னேறுதல் (½mv²), சுழலுதல் (½Iω²) இடையே பகிரப்படுகிறது; எனவே நிறை அச்சிலிருந்து தொலைவில் உள்ள பொருள் (பெரிய சுழற்சி ஆரம் k) சரிவில் மெதுவாக இறங்கும். நிறையும் அளவும் பொருட்டல்ல, வடிவக் காரணி k²/R² மட்டுமே.",
  "p.m":"நிறை m","p.R":"ஆரம் R","p.h":"சரிவின் உயரம் h","p.th":"சரிவுக் கோணம் θ","p.ax":"அச்சு: ⊙ மையம் · P தொடு புள்ளி · ⌀ விட்டம்",
  "ex.cycle":"🚲 சரிவில் மிதிவண்டிச் சக்கரம் (வளையம்)","ex.disc":"🛞 சாய்தளத்தில் தள்ளுவண்டியின் திண்ம சக்கரம் (வட்டத்தட்டு)","ex.bowling":"🎳 திரும்பும் சாய்தளத்தில் பௌலிங் பந்து (திண்மக் கோளம்)","ex.football":"⚽ மலையிறக்கத்தில் உருளும் கால்பந்து (உள்ளீடற்ற கோளம்)",
  "o.cycle":"வளையம்","o.disc":"வட்டத்தட்டு","o.bowling":"திண்மக் கோளம்","o.football":"உள்ளீடற்ற கோளம்",
  "v.a":"சரிவில் முடுக்கம்","v.v":"கீழே வேகம் v","v.w":"கீழே கோண வேகம் ω","v.Kt":"½mv² (இடப்பெயர்ச்சி)","v.Kr":"½Iω² (சுழற்சி)","v.k":"சுழற்சி ஆரம் k","v.I":"நிலைமத் திருப்புத்திறன்",
  "u.w":"ரேடியன்/s",
  "t1":"வழுக்காமல் உருளுதல்: v = ωR. கீழே v = {v} m/s, ω = {w} ரேடியன்/s. {o}-இன் மேல் பகுதி 2v = {v2} m/s-இல் நகரும், சரிவைத் தொடும் புள்ளி கணநேரம் ஓய்வில் இருக்கும்.",
  "t2":"ஆற்றல்: m·g·h = {E} J மாறுகிறது ½mv² = {Kt} J இடப்பெயர்ச்சி, ½Iω² = {Kr} J சுழற்சி ஆற்றலாக. சுழற்சி ÷ இடப்பெயர்ச்சி விகிதம் k²/R² = {b}.",
  "t3":"a = g sin θ ÷ (1 + k²/R²) = {a} m/s², எனவே {L} m சரிவை இறங்க {t} s ஆகும்; உராய்வின்றிச் சறுக்கும் கட்டைக்கு {t0} s போதும்.",
  "t4":"சுழற்சி ஆரம் k = R√(k²/R²) = {k} m: முழு நிறையையும் அச்சிலிருந்து k தொலைவில் வைத்தால் அதே I = mk² = {I} kg·m² கிடைக்கும்.",
  "t5.C":"மைய அச்சு (⊙) பற்றி I = {I} kg·m². இணை அச்சுத் தேற்றத்துக்கு P, செங்குத்து அச்சுத் தேற்றத்துக்கு ⌀ தேர்ந்தெடுங்கள்.",
  "t5.P":"இணை அச்சுத் தேற்றம்: தொடு புள்ளி P பற்றி I = I_cm + mR² = {IP} kg·m². உருளுதல் P பற்றிய தூய சுழற்சி, ½I_Pω² அதே மொத்த ஆற்றல் {E} J தரும்.",
  "t5.D":"தட்டையான பொருளுக்குச் செங்குத்து அச்சுத் தேற்றம்: I_z = I_x + I_y. இந்த {o}-இன் இரு விட்டங்களும் ஒத்தவை, எனவே விட்டம் பற்றி I = {I} ÷ 2 = {Id} kg·m².",
  "t5.S":"கோளம் தட்டையான பொருள் அல்ல, எனவே செங்குத்து அச்சுத் தேற்றம் பொருந்தாது; சமச்சீரால் ஒவ்வொரு விட்டமும் மைய அச்சே, எனவே எதைப் பற்றியும் I = {I} kg·m².",
  "t6.cycle":"மிதிவண்டிச் சக்கரத்தின் நிறை பெரும்பாலும் விளிம்பில் (k ≈ R), எனவே அதன் இயக்க ஆற்றலில் பாதி சுழற்சி: இலேசான விளிம்புகள் பந்தய மிதிவண்டியை விரைவில் வேகமெடுக்கச் செய்யும்.",
  "t6.disc":"தள்ளுவண்டி, சூட்கேஸ் சக்கரங்கள் திண்ம வட்டத்தட்டுகள்: அவற்றின் இயக்க ஆற்றலில் மூன்றில் ஒரு பங்கு சுழற்சி. கேளுங்கள்: சாய்தளத்தின் கீழே முதலில் சேர்வது வட்டத்தட்டா, வளையமா?",
  "t6.bowling":"பௌலிங் பந்தின் ஆற்றலில் 2/7 மட்டுமே சுழற்சி, அதனால் திண்மக் கோளங்கள் உருளும் பந்தயத்தில் வெல்லும். நிறை பொருட்டல்ல: கோலியும் பௌலிங் பந்தும் சமமாக வரும்.",
  "t6.football":"கால்பந்தின் நிறை அதன் ஓட்டில் (k²/R² = 2/3), எனவே அதே அளவுத் திண்மப் பந்தைவிட மெதுவாக இறங்கும். கேளுங்கள்: உருட்டிப் பார்த்துப் பச்சை முட்டையையும் வேகவைத்த முட்டையையும் எப்படி அறிவீர்கள்?",
  "t7":"ஒரே சரிவில் பந்தயம்: திண்மக் கோளம் (2/5) முதலில், பின் வட்டத்தட்டு (1/2), உள்ளீடற்ற கோளம் (2/3), இறுதியில் வளையம் (1), நிறை, அளவு எதுவானாலும்.",
  "q1":"பலகையில்: {m} kg நிறையும் {R} m ஆரமும் கொண்ட {o} (k²/R² = {b}) ஓய்விலிருந்து {h} m உயரச் சரிவில் வழுக்காமல் உருள்கிறது. கீழே அதன் வேகம், கோண வேகம் காண்க. (g = 9.8 m/s²)",
  "q2":"{m} kg திண்மக் கோளம் தரையில் {v} m/s-இல் வழுக்காமல் உருள்கிறது. அதன் மொத்த இயக்க ஆற்றலைக் காண்க.",
  "q3":"ஒரு திண்ம வட்டத்தட்டின் நிறை {m} kg, ஆரம் {R} m. மைய அச்சு பற்றி அதன் சுழற்சி ஆரத்தைக் காண்க.",
  "q4":"இணை அச்சுத் தேற்றத்தால்: வட்டத்தட்டின் ({m} kg, ஆரம் {R} m) I-ஐ அதன் விளிம்புப் புள்ளி வழியே, தட்டுக்குச் செங்குத்தான அச்சு பற்றிக் காண்க.",
  "q5":"மெல்லிய வளையத்தின் நிறை {m} kg, ஆரம் {R} m. செங்குத்து அச்சுத் தேற்றத்தால் விட்டம் பற்றிய I-ஐக் காண்க.",
  "q6":"திண்மக் கோளம், வட்டத்தட்டு, வளையம் ஆகியவை {th}° சரிவில் ஒன்றாக விடப்படுகின்றன. அவை எந்த வரிசையில் கீழே சேரும்?",
  "s6b":"அதிக முடுக்கம் உள்ளது முதலில் சேரும்; நிறையும் ஆரமும் நீங்கிவிடும்",
  "a6":"முதலில் கோளம், பின் வட்டத்தட்டு, பின் வளையம்",
  "und.P":"தொடு புள்ளி வழியே அச்சு","und.D":"விட்டத்தின் வழியே அச்சு",
  "c.energy":"m·g·h எங்கே போகிறது","c.pe":"மீதமுள்ள m·g·h","c.kt":"½mv² இடப்பெயர்ச்சி","c.kr":"½Iω² சுழற்சி","c.axis":"அச்சும் சுழற்சி ஆரமும்"
 },
 kn:{
   "sw.intro":"{R} m ತ್ರಿಜ್ಯದ {m} kg {sh} ವಿಶ್ರಾಂತಿಯಿಂದ ಆರಂಭಿಸಿ {h} m ಎತ್ತರದ, {th}° ಓರೆಯ ಇಳಿಜಾರಿನಲ್ಲಿ ಉರುಳುತ್ತದೆ.","sw.idea":"ಉರುಳುವ ವಸ್ತು <b>ಚಲಿಸುತ್ತದೆ</b> ಮತ್ತು <b>ತಿರುಗುತ್ತದೆ</b>. ಕೆಳಗೆ ಬರುವುದರಿಂದ ಸಿಗುವ ಶಕ್ತಿ ಚಲನೆ ಮತ್ತು ತಿರುಗುವಿಕೆಗೆ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಜಾರುವ ಬ್ಲಾಕ್‌ಗಿಂತ ನಿಧಾನ. ಕೇಂದ್ರದಿಂದ ದೂರದಲ್ಲಿ ಹೆಚ್ಚು ದ್ರವ್ಯರಾಶಿ ಇದ್ದಷ್ಟೂ ತಿರುಗುವ ಪಾಲು ದೊಡ್ಡದು.","sw.energy":"ಇಳಿತದಿಂದ ಶಕ್ತಿ = {m} × 9.8 × {h} {eqE} {E} J (ಜೂಲ್). ಈ {sh}: ತಿರುಗುವ ಪಾಲಿನ ಸಂಖ್ಯೆ {bs} (ಉಂಗುರ 1, ಟೊಳ್ಳು ಚೆಂಡು 2/3, ಬಿಲ್ಲೆ 1/2, ಘನ ಚೆಂಡು 2/5).","sw.speed":"ತಳದಲ್ಲಿ ವೇಗ = √(2 × 9.8 × {h} ÷ (1 + {bs})) = <b>{v} m/s</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ): ಚಲನೆಗೆ {Kt} J ಮತ್ತು ತಿರುಗುವಿಕೆಗೆ {Kr} J.","sw.time":"{Lr} m ಇಳಿಜಾರಿನಲ್ಲಿ ಉರುಳಲು {T} s ಬೇಕು; ಘರ್ಷಣೆಯಿಲ್ಲದೆ ಜಾರುವ ಬ್ಲಾಕ್‌ಗೆ {T0} s ಮಾತ್ರ ಸಾಕು. ದ್ರವ್ಯರಾಶಿ ವೇಗವನ್ನು ಸ್ವಲ್ಪವೂ ಬದಲಿಸುವುದಿಲ್ಲ.","sw.axP":"ಸ್ಪರ್ಶ ಬಿಂದು P ಸುತ್ತ ಜಡತ್ವ ಭ್ರಾಮಕ {Icm} + {m} × {R} × {R} {eqP} {IP} kg·m² (ಸಮಾಂತರ ಅಕ್ಷ ನಿಯಮ).","sw.axDflat":"ಈ ಚಪ್ಪಟೆ ಚಕ್ರದ ವ್ಯಾಸದ ಸುತ್ತ ಜಡತ್ವ ಭ್ರಾಮಕ ಅರ್ಧ: {Icm} ÷ 2 {eqD} {Id} kg·m².","sw.axDball":"ಚೆಂಡು ಪ್ರತಿ ವ್ಯಾಸದ ಸುತ್ತ ಒಂದೇ: {Icm} kg·m².","sw.try":"ಮಾಡಿ ನೋಡು: ದ್ರವ್ಯರಾಶಿಯನ್ನು 10 ಪಟ್ಟು ಮಾಡು, ತಳದ ವೇಗ ಅದೇ ಉಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಉರುಳುವ ಚಲನೆ ಮತ್ತು ಭ್ರಮಣ ಚಲನ ಶಕ್ತಿ",
  "fsub":"ಜಾರದೆ ಉರುಳುವುದು: v = ωR · ಚಲನ ಶಕ್ತಿ = ½mv² + ½Iω² = ½mv²(1 + k²/R²) · I = mk² · ಸಮಾಂತರ ಅಕ್ಷ I = I_cm + md² · ಲಂಬ ಅಕ್ಷ I_z = I_x + I_y",
  "idea":"ಉರುಳುವ ಕಾಯ ಮುಂದೆ ಸಾಗುತ್ತದೆ ಮತ್ತು ತಿರುಗುತ್ತದೆ. ಅದರ ಶಕ್ತಿ ಸಾಗುವುದು (½mv²) ಮತ್ತು ತಿರುಗುವುದು (½Iω²) ನಡುವೆ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ದ್ರವ್ಯರಾಶಿ ಅಕ್ಷದಿಂದ ದೂರವಿರುವ ಕಾಯ (ದೊಡ್ಡ ಭ್ರಮಣ ತ್ರಿಜ್ಯ k) ಇಳಿಜಾರಿನಲ್ಲಿ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ. ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ಗಾತ್ರ ಮುಖ್ಯವಲ್ಲ, ಆಕಾರ ಅಂಶ k²/R² ಮಾತ್ರ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.R":"ತ್ರಿಜ್ಯ R","p.h":"ಇಳಿಜಾರಿನ ಎತ್ತರ h","p.th":"ಇಳಿಜಾರಿನ ಕೋನ θ","p.ax":"ಅಕ್ಷ: ⊙ ಕೇಂದ್ರ · P ಸಂಪರ್ಕ ಬಿಂದು · ⌀ ವ್ಯಾಸ",
  "ex.cycle":"🚲 ಇಳಿಜಾರಿನಲ್ಲಿ ಸೈಕಲ್ ಚಕ್ರ (ಉಂಗುರ)","ex.disc":"🛞 ರ‍್ಯಾಂಪ್‌ನಲ್ಲಿ ಟ್ರಾಲಿಯ ಘನ ಚಕ್ರ (ಬಿಲ್ಲೆ)","ex.bowling":"🎳 ಮರಳುವ ರ‍್ಯಾಂಪ್‌ನಲ್ಲಿ ಬೌಲಿಂಗ್ ಚೆಂಡು (ಘನ ಗೋಳ)","ex.football":"⚽ ಇಳಿಜಾರಿನಲ್ಲಿ ಉರುಳುವ ಫುಟ್‌ಬಾಲ್ (ಟೊಳ್ಳು ಗೋಳ)",
  "o.cycle":"ಉಂಗುರ","o.disc":"ಬಿಲ್ಲೆ","o.bowling":"ಘನ ಗೋಳ","o.football":"ಟೊಳ್ಳು ಗೋಳ",
  "v.a":"ಇಳಿಜಾರಿನಲ್ಲಿ ವೇಗೋತ್ಕರ್ಷ","v.v":"ಕೆಳಗೆ ವೇಗ v","v.w":"ಕೆಳಗೆ ಕೋನೀಯ ವೇಗ ω","v.Kt":"½mv² (ಸ್ಥಾನಾಂತರ)","v.Kr":"½Iω² (ಭ್ರಮಣ)","v.k":"ಭ್ರಮಣ ತ್ರಿಜ್ಯ k","v.I":"ಜಡತ್ವ ಭ್ರಾಮಕ",
  "u.w":"ರೇಡಿಯನ್/s",
  "t1":"ಜಾರದೆ ಉರುಳುವುದು: v = ωR. ಕೆಳಗೆ v = {v} m/s ಮತ್ತು ω = {w} ರೇಡಿಯನ್/s. {o} ದ ಮೇಲ್ಭಾಗ 2v = {v2} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ಇಳಿಜಾರನ್ನು ತಾಗುವ ಬಿಂದು ಕ್ಷಣಕಾಲ ವಿರಾಮದಲ್ಲಿರುತ್ತದೆ.",
  "t2":"ಶಕ್ತಿ: m·g·h = {E} J ಬದಲಾಗುತ್ತದೆ ½mv² = {Kt} J ಸ್ಥಾನಾಂತರ ಮತ್ತು ½Iω² = {Kr} J ಭ್ರಮಣ ಶಕ್ತಿಯಾಗಿ. ಭ್ರಮಣ ÷ ಸ್ಥಾನಾಂತರ ಅನುಪಾತ k²/R² = {b}.",
  "t3":"a = g sin θ ÷ (1 + k²/R²) = {a} m/s², ಆದ್ದರಿಂದ {L} m ಇಳಿಜಾರು ಇಳಿಯಲು {t} s ಬೇಕು; ಘರ್ಷಣೆಯಿಲ್ಲದೆ ಜಾರುವ ಬ್ಲಾಕ್‌ಗೆ {t0} s ಸಾಕು.",
  "t4":"ಭ್ರಮಣ ತ್ರಿಜ್ಯ k = R√(k²/R²) = {k} m: ಎಲ್ಲಾ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅಕ್ಷದಿಂದ k ದೂರದಲ್ಲಿಟ್ಟರೆ ಅದೇ I = mk² = {I} kg·m² ಸಿಗುತ್ತದೆ.",
  "t5.C":"ಕೇಂದ್ರ ಅಕ್ಷದ (⊙) ಸುತ್ತ I = {I} kg·m². ಸಮಾಂತರ ಅಕ್ಷ ಪ್ರಮೇಯಕ್ಕೆ P, ಲಂಬ ಅಕ್ಷ ಪ್ರಮೇಯಕ್ಕೆ ⌀ ಆರಿಸಿ.",
  "t5.P":"ಸಮಾಂತರ ಅಕ್ಷ ಪ್ರಮೇಯ: ಸಂಪರ್ಕ ಬಿಂದು P ಸುತ್ತ I = I_cm + mR² = {IP} kg·m². ಉರುಳುವಿಕೆ P ಸುತ್ತ ಶುದ್ಧ ಭ್ರಮಣ, ½I_Pω² ಅದೇ ಒಟ್ಟು ಶಕ್ತಿ {E} J ನೀಡುತ್ತದೆ.",
  "t5.D":"ಸಮತಟ್ಟಾದ ಕಾಯಕ್ಕೆ ಲಂಬ ಅಕ್ಷ ಪ್ರಮೇಯ: I_z = I_x + I_y. ಈ {o} ದ ಎರಡು ವ್ಯಾಸಗಳು ಒಂದೇ ರೀತಿ, ಆದ್ದರಿಂದ ವ್ಯಾಸದ ಸುತ್ತ I = {I} ÷ 2 = {Id} kg·m².",
  "t5.S":"ಗೋಳ ಸಮತಟ್ಟಾದ ಕಾಯವಲ್ಲ, ಆದ್ದರಿಂದ ಲಂಬ ಅಕ್ಷ ಪ್ರಮೇಯ ಅನ್ವಯಿಸದು; ಸಮಮಿತಿಯಿಂದ ಪ್ರತಿ ವ್ಯಾಸವೂ ಕೇಂದ್ರ ಅಕ್ಷ, ಆದ್ದರಿಂದ ಯಾವುದರ ಸುತ್ತಲೂ I = {I} kg·m².",
  "t6.cycle":"ಸೈಕಲ್ ಚಕ್ರದ ದ್ರವ್ಯರಾಶಿ ಹೆಚ್ಚಾಗಿ ಅಂಚಿನಲ್ಲಿದೆ (k ≈ R), ಆದ್ದರಿಂದ ಅದರ ಚಲನ ಶಕ್ತಿಯ ಅರ್ಧ ಭ್ರಮಣ: ಹಗುರ ಅಂಚುಗಳಿಂದ ರೇಸಿಂಗ್ ಸೈಕಲ್ ಬೇಗ ವೇಗ ಪಡೆಯುತ್ತದೆ.",
  "t6.disc":"ಟ್ರಾಲಿ ಮತ್ತು ಸೂಟ್‌ಕೇಸ್ ಚಕ್ರಗಳು ಘನ ಬಿಲ್ಲೆಗಳು: ಅವುಗಳ ಚಲನ ಶಕ್ತಿಯ ಮೂರನೇ ಒಂದು ಭಾಗ ಭ್ರಮಣ. ಕೇಳಿ: ರ‍್ಯಾಂಪ್‌ನ ಕೆಳಗೆ ಮೊದಲು ಯಾವುದು ತಲುಪುತ್ತದೆ, ಬಿಲ್ಲೆಯೋ ಉಂಗುರವೋ?",
  "t6.bowling":"ಬೌಲಿಂಗ್ ಚೆಂಡಿನ ಶಕ್ತಿಯ 2/7 ಮಾತ್ರ ಭ್ರಮಣ, ಅದಕ್ಕೇ ಘನ ಗೋಳಗಳು ಉರುಳುವ ಸ್ಪರ್ಧೆ ಗೆಲ್ಲುತ್ತವೆ. ದ್ರವ್ಯರಾಶಿ ಮುಖ್ಯವಲ್ಲ: ಗೋಲಿ ಮತ್ತು ಬೌಲಿಂಗ್ ಚೆಂಡು ಸಮವಾಗಿ ಬರುತ್ತವೆ.",
  "t6.football":"ಫುಟ್‌ಬಾಲ್‌ನ ದ್ರವ್ಯರಾಶಿ ಅದರ ಕವಚದಲ್ಲಿದೆ (k²/R² = 2/3), ಆದ್ದರಿಂದ ಅದೇ ಗಾತ್ರದ ಘನ ಚೆಂಡಿಗಿಂತ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ. ಕೇಳಿ: ಉರುಳಿಸಿ ಹಸಿ ಮೊಟ್ಟೆ ಮತ್ತು ಬೇಯಿಸಿದ ಮೊಟ್ಟೆಯನ್ನು ಹೇಗೆ ಗುರುತಿಸುವಿರಿ?",
  "t7":"ಒಂದೇ ಇಳಿಜಾರಿನಲ್ಲಿ ಸ್ಪರ್ಧೆ: ಘನ ಗೋಳ (2/5) ಮೊದಲು, ನಂತರ ಬಿಲ್ಲೆ (1/2), ಟೊಳ್ಳು ಗೋಳ (2/3), ಕೊನೆಗೆ ಉಂಗುರ (1), ದ್ರವ್ಯರಾಶಿ ಅಥವಾ ಗಾತ್ರ ಏನೇ ಇರಲಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ದ್ರವ್ಯರಾಶಿ ಮತ್ತು {R} m ತ್ರಿಜ್ಯದ {o} (k²/R² = {b}) ವಿರಾಮದಿಂದ {h} m ಎತ್ತರದ ಇಳಿಜಾರಿನಲ್ಲಿ ಜಾರದೆ ಉರುಳುತ್ತದೆ. ಕೆಳಗೆ ಅದರ ವೇಗ ಮತ್ತು ಕೋನೀಯ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q2":"{m} kg ಘನ ಗೋಳ ನೆಲದ ಮೇಲೆ {v} m/s ನಲ್ಲಿ ಜಾರದೆ ಉರುಳುತ್ತದೆ. ಅದರ ಒಟ್ಟು ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಘನ ಬಿಲ್ಲೆಯ ದ್ರವ್ಯರಾಶಿ {m} kg, ತ್ರಿಜ್ಯ {R} m. ಕೇಂದ್ರ ಅಕ್ಷದ ಸುತ್ತ ಅದರ ಭ್ರಮಣ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಸಮಾಂತರ ಅಕ್ಷ ಪ್ರಮೇಯದಿಂದ: ಬಿಲ್ಲೆಯ ({m} kg, ತ್ರಿಜ್ಯ {R} m) I ಅನ್ನು ಅದರ ಅಂಚಿನ ಬಿಂದುವಿನ ಮೂಲಕ, ಬಿಲ್ಲೆಗೆ ಲಂಬವಾದ ಅಕ್ಷದ ಸುತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ತೆಳು ಉಂಗುರದ ದ್ರವ್ಯರಾಶಿ {m} kg, ತ್ರಿಜ್ಯ {R} m. ಲಂಬ ಅಕ್ಷ ಪ್ರಮೇಯದಿಂದ ವ್ಯಾಸದ ಸುತ್ತ I ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಘನ ಗೋಳ, ಬಿಲ್ಲೆ ಮತ್ತು ಉಂಗುರವನ್ನು {th}° ಇಳಿಜಾರಿನಲ್ಲಿ ಒಟ್ಟಿಗೆ ಬಿಡಲಾಗುತ್ತದೆ. ಅವು ಯಾವ ಕ್ರಮದಲ್ಲಿ ಕೆಳಗೆ ತಲುಪುತ್ತವೆ?",
  "s6b":"ಹೆಚ್ಚು ವೇಗೋತ್ಕರ್ಷದ್ದು ಮೊದಲು ತಲುಪುತ್ತದೆ; ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ತ್ರಿಜ್ಯ ರದ್ದಾಗುತ್ತವೆ",
  "a6":"ಮೊದಲು ಗೋಳ, ನಂತರ ಬಿಲ್ಲೆ, ನಂತರ ಉಂಗುರ",
  "und.P":"ಸಂಪರ್ಕ ಬಿಂದುವಿನ ಮೂಲಕ ಅಕ್ಷ","und.D":"ವ್ಯಾಸದ ಉದ್ದಕ್ಕೂ ಅಕ್ಷ",
  "c.energy":"m·g·h ಎಲ್ಲಿಗೆ","c.pe":"ಉಳಿದ m·g·h","c.kt":"½mv² ಸ್ಥಾನಾಂತರ","c.kr":"½Iω² ಭ್ರಮಣ","c.axis":"ಅಕ್ಷ ಮತ್ತು ಭ್ರಮಣ ತ್ರಿಜ್ಯ"
 }
},
kw:{
  en:{law:["rolling","rolls down","roll down","rolling without slipping","radius of gyration","parallel axis","perpendicular axis","rotational kinetic energy","rotational ke"],
    ex:{cycle:["bicycle wheel","cycle wheel","ring"],disc:["trolley wheel","solid wheel","disc","disk"],bowling:["bowling","solid ball","solid sphere"],football:["football","hollow ball","hollow sphere","soccer ball"]},
    param:{m:["mass"],R:["radius"],h:["height"]},
    rl:["rolling","rolls down","roll down","radius of gyration","parallel axis","perpendicular axis","rotational kinetic"],axp:["contact point","parallel axis"],axd:["about a diameter","perpendicular axis"]},
  es:{law:["rodadura","rueda por","rodando","rodar sin deslizar","radio de giro","ejes paralelos","ejes perpendiculares","energía cinética de rotación"],
    ex:{cycle:["rueda de bicicleta","aro"],disc:["rueda maciza","disco"],bowling:["boliche","bolos","esfera maciza"],football:["balón","esfera hueca"]},
    param:{m:["masa"],R:["radio"],h:["altura"]},
    rl:["rodadura","rueda por","rodando","radio de giro","ejes paralelos","ejes perpendiculares"],axp:["punto de contacto","ejes paralelos"],axd:["diámetro","ejes perpendiculares"]},
  hi:{law:["लुढ़क","लोटनिक","घूर्णन त्रिज्या","समांतर अक्ष","लंब अक्ष","घूर्णी गतिज ऊर्जा"],
    ex:{cycle:["साइकिल का पहिया","छल्ला"],disc:["ठोस पहिया","चकती","ट्रॉली का पहिया"],bowling:["बॉलिंग","ठोस गोला"],football:["फ़ुटबॉल","फुटबॉल","खोखला गोला"]},
    param:{m:["द्रव्यमान"],R:["त्रिज्या"],h:["ऊँचाई"]},
    rl:["लुढ़क","लोटनिक","घूर्णन त्रिज्या","समांतर अक्ष","लंब अक्ष"],axp:["संपर्क बिंदु","समांतर अक्ष"],axd:["व्यास के परितः","लंब अक्ष"]},
  te:{law:["దొర్లు","దొర్లే","భ్రమణ వ్యాసార్ధం","సమాంతర అక్ష","లంబ అక్ష","భ్రమణ గతిజ"],
    ex:{cycle:["సైకిల్ చక్రం","వలయం"],disc:["ఘన చక్రం","పళ్ళెం","ట్రాలీ చక్రం"],bowling:["బౌలింగ్","ఘన గోళం"],football:["ఫుట్‌బాల్","బోలు గోళం"]},
    param:{m:["ద్రవ్యరాశి"],R:["వ్యాసార్ధం"],h:["ఎత్తు"]},
    rl:["దొర్లు","దొర్లే","భ్రమణ వ్యాసార్ధం","సమాంతర అక్ష","లంబ అక్ష"],axp:["స్పర్శ బిందువు","సమాంతర అక్ష"],axd:["వ్యాసం పరంగా","లంబ అక్ష"]},
  ta:{law:["உருள","உருளும்","சுழற்சி ஆரம்","இணை அச்சு","செங்குத்து அச்சு","சுழற்சி இயக்க ஆற்றல்"],
    ex:{cycle:["மிதிவண்டிச் சக்கர","வளையம்"],disc:["திண்ம சக்கர","வட்டத்தட்டு","தள்ளுவண்டிச் சக்கர"],bowling:["பௌலிங்","திண்மக் கோள"],football:["கால்பந்து","உள்ளீடற்ற கோள"]},
    param:{m:["நிறை"],R:["ஆரம்"],h:["உயரம்"]},
    rl:["உருள","உருளும்","சுழற்சி ஆரம்","இணை அச்சு","செங்குத்து அச்சு"],axp:["தொடு புள்ளி","இணை அச்சு"],axd:["விட்டம் பற்றி","செங்குத்து அச்சு"]},
  kn:{law:["ಉರುಳು","ಉರುಳುವ","ಭ್ರಮಣ ತ್ರಿಜ್ಯ","ಸಮಾಂತರ ಅಕ್ಷ","ಲಂಬ ಅಕ್ಷ","ಭ್ರಮಣ ಚಲನ ಶಕ್ತಿ"],
    ex:{cycle:["ಸೈಕಲ್ ಚಕ್ರ","ಉಂಗುರ"],disc:["ಘನ ಚಕ್ರ","ಬಿಲ್ಲೆ","ಟ್ರಾಲಿ ಚಕ್ರ"],bowling:["ಬೌಲಿಂಗ್","ಘನ ಗೋಳ"],football:["ಫುಟ್‌ಬಾಲ್","ಟೊಳ್ಳು ಗೋಳ"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],R:["ತ್ರಿಜ್ಯ"],h:["ಎತ್ತರ"]},
    rl:["ಉರುಳು","ಉರುಳುವ","ಭ್ರಮಣ ತ್ರಿಜ್ಯ","ಸಮಾಂತರ ಅಕ್ಷ","ಲಂಬ ಅಕ್ಷ"],axp:["ಸಂಪರ್ಕ ಬಿಂದು","ಸಮಾಂತರ ಅಕ್ಷ"],axd:["ವ್ಯಾಸದ ಸುತ್ತ","ಲಂಬ ಅಕ್ಷ"]}
}
});
})(window.TB);
