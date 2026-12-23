// Ideal Gas Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='idealgas', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.g1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const V=pick([1,0.5,0.25]), R=8.314, T=300, Vm=V/1000, Pi=R*T/Vm/1000, Pr=(R*T/(Vm-4.27e-5)-0.364/(Vm*Vm))/1000, Z=Pr/Pi;
  return {q:tx('gb.gq',{V,P:fmt(Pr,0)}),steps:['P = n·R·T ÷ V = 8.314 × 300 ÷ '+fmt(Vm,5)+' = '+fmt(Pi,0)+' kPa','Z = '+fmt(Pr,0)+' ÷ '+fmt(Pi,0)+' = '+fmt(Z,2),tx('gb.gs')],ans:'Z = '+fmt(Z,2)}; })()]; }
const R=8.314, ZK=273, AIR=101.3; // R in kPa·L/(mol·K): P (kPa) = n × R × T (K) ÷ V (L)
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const tri=u=>{ u=((u%2)+2)%2; return u<1?u:2-u; };            // 0→1→0 bounce
const nice=v=>{ const e=10**Math.floor(Math.log10(v)), m=v/e; return (m<=1?1:m<=2?2:m<=5?5:10)*e; };
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const short=v=>v>=1e6?fmt(v/1e6)+'M':v>=1e4?fmt(v/1000)+'k':fmt(v);
TB.topic({
id:ID, subj:'chem', ord:7, short:"PV = n·R·T",
hint:["pressure","volume"],
// a number of moles together with a temperature or a volume is this law, not Boyle/Charles/mole
route:[{re:'^(?=[\\s\\S]*\\d\\s*(?:mol|मोल|మోల|மோல|ಮೋಲ))(?=[\\s\\S]*(?:°|℃|kelvin|\\d\\s*k\\b|kpa|\\d\\s*l\\b|litr|liter|लीटर|లీటర|லிட்டர|ಲೀಟರ|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ))', s:8}],
formula:'P × V = n × R × T',
params:{ n:{l:'p.n',min:0.1,max:200,step:0.1}, V:{l:'p.V',u:'L',min:0.5,max:5000,step:0.5,kind:'volume'}, T:{l:'p.T',u:'°C',min:-100,max:300,step:1} },
examples:[
  {id:'tyre',set:{n:3,V:25,T:27},obj:'tyre'},
  {id:'cylinder',set:{n:7,V:30,T:27},obj:'cylinder'},
  {id:'scuba',set:{n:98,V:12,T:20},obj:'scuba'},
  {id:'balloon',set:{n:40,V:3000,T:-50},obj:'balloon'}
],
calc(p){ const K=p.T+ZK, P=p.n*R*K/p.V, d=p.n/p.V;
  return {K,P,f:P/AIR,g:P-AIR,V0:p.n*R*288/AIR,N:clamp(Math.round(6+14*Math.log10(1+30*d)),6,60),spd:Math.sqrt(K/300)}; },
vals(p,r,ex){ const mol=tx('u.mol'); const v=[['n',fmt(p.n)+' '+mol],['V',fmt(p.V)+' L'],['T',fmt(p.T)+' °C = '+fmt(r.K)+' K'],[tx('v.R'),'8.314 kPa·L/('+mol+'·K)'],[tx('v.P'),fmt(r.P)+' kPa'],[tx('v.atm'),'× '+fmt(r.f,2)]];
  if(ex.id==='tyre') v.push([tx('v.g'),fmt(r.g)+' kPa']); if(ex.id==='balloon') v.push([tx('v.V0'),fmt(r.V0)+' L']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const n=fmt(p.n), V=fmt(p.V), K=fmt(r.K), P=fmt(r.P), out=[], S=(k,v)=>tx('sw.'+k,v), known=['tyre','cylinder','scuba','balloon'].includes(ex.id);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((known?S('ex.'+ex.id):undefined)+' '+S('board',{n,V,T:fmt(p.T)}));
  out.push(S('idea'));
  out.push(S('kelvin',{T:fmt(p.T),K}));
  out.push(S(r.f<1?'presPct':'presTimes',{n,K,V,P,pct:fmt(r.f*100),f:fmt(r.f,2)}));
  const lim={tyre:1000,cylinder:3000,scuba:30000,balloon:200}[ex.id]||30000, x=r.P>lim?S('burst.'+(known?ex.id:'other'))
    :ex.id==='tyre'?(r.g<0?S('flat'):S('gauge',{P,g:fmt(r.g)}))
    :ex.id==='balloon'?(r.V0<p.V?S('swell',{V0:fmt(r.V0)}):S('squeeze',{V0:fmt(r.V0),V}))
    :ex.id==='scuba'?S('scuba'):S('hot');
  out.push(x);
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{T:fmt(p.T),K:fmt(r.K),n:fmt(p.n),V:fmt(p.V),P:fmt(r.P)}),tx('t2',{f:fmt(r.f,2)}),tx('t3'),
  tx('t4.'+ex.id,{g:fmt(r.g),P:fmt(r.P),f:fmt(r.f,0),V:fmt(p.V),V0:fmt(r.V0)}),tx('t5',{P:fmt(r.P),Wi:fmt(p.n*R*r.K*Math.LN2)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const o=ex.obj, spd=r.spd, N=r.N, pc=r.K>340?'#ff7043':r.K<250?'#64b5f6':THEME.vel, fl=THEME.gold;
  const dot=(x,y)=>{ c.fillStyle=pc; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); };
  const hit=(x,y)=>{ c.strokeStyle=fl; c.lineWidth=2; c.beginPath(); c.arc(x,y,9,0,7); c.stroke(); };
  // gas in a box: each particle bounces between the walls; a ring marks a hit on a wall
  const box=(x,y,w,h)=>{ for(let k=0;k<N;k++){ const fx=tri(k*0.618+t*0.32*spd*(0.6+(k%5)*0.2)), fy=tri(k*0.381+t*0.27*spd*(0.6+(k%7)*0.15));
      const px=x+6+fx*(w-12), py=y+6+fy*(h-12); dot(px,py); if(fx<0.025||fx>0.975||fy<0.025||fy>0.975) hit(px,py); } };
  // gas in a ring or a disc (r0 = 0)
  const ring=(cx,cy,r0,r1)=>{ for(let k=0;k<N;k++){ const a=k*2.39+t*0.45*spd*(0.5+(k%4)*0.25)*(k%2?1:-1), f=tri(k*0.37+t*0.6*spd*(0.6+(k%3)*0.2)), q=r0+6+f*(r1-r0-12);
      const px=cx+Math.cos(a)*q, py=cy+Math.sin(a)*q; dot(px,py); if(f>0.975||(r0>0&&f<0.025)) hit(px,py); } };
  const push=(x,y,a)=>{ const L=clamp(10+11*Math.log10(Math.max(r.P,1)/10),10,58); arrow(c,x,y,x+Math.cos(a)*L,y+Math.sin(a)*L,THEME.force,null,4); };
  const cx=300;
  if(o==='tyre'){
    const s=clamp(Math.cbrt(p.V/25),0.75,1.2), Ro=140*s, Ri=Ro*0.55, cy=250;
    c.fillStyle='#555'; c.fillRect(40,cy+Ro,520,8);
    c.strokeStyle='#c62828'; c.lineWidth=16; c.beginPath(); c.arc(cx,cy,Ro+26,Math.PI*1.05,Math.PI*1.95); c.stroke();
    c.fillStyle='#111'; c.beginPath(); c.arc(cx,cy,Ro,0,7); c.fill();
    c.fillStyle='#2e3440'; c.beginPath(); c.arc(cx,cy,Ro-14,0,7); c.fill();
    c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(cx,cy,Ri,0,7); c.fill();
    c.strokeStyle='#616161'; c.lineWidth=7; for(let k=0;k<5;k++){ const a=k*1.2566+t*0.4; c.beginPath(); c.moveTo(cx+Math.cos(a)*14,cy+Math.sin(a)*14); c.lineTo(cx+Math.cos(a)*(Ri-6),cy+Math.sin(a)*(Ri-6)); c.stroke(); }
    ring(cx,cy,Ri,Ro-14); [-0.5,0.5,2.6,3.6].forEach(a=>push(cx+Math.cos(a)*Ro,cy+Math.sin(a)*Ro,a));
  } else if(o==='cylinder'){
    const s=clamp(Math.cbrt(p.V/30),0.7,1.25), w=150*s, h=270*s, x0=cx-w/2, y1=430, y0=y1-h, lq=h*0.38;
    c.fillStyle='#d32f2f'; rr(c,x0,y0,w,h,40*s); c.fill();
    c.fillStyle='rgba(255,183,77,0.85)'; c.fillRect(x0+8,y1-lq,w-16,lq-12);
    c.fillStyle='rgba(255,255,255,0.75)'; for(let k=0;k<5;k++){ const by=y1-14-((t*30+k*23)%(lq-20)); c.beginPath(); c.arc(x0+20+((k*37)%(w-40)),by,3,0,7); c.fill(); }
    c.fillStyle='rgba(20,20,30,0.55)'; c.fillRect(x0+8,y0+22*s,w-16,h-lq-22*s);
    box(x0+8,y0+22*s,w-16,h-lq-22*s);
    c.fillStyle='#9e9e9e'; c.fillRect(cx-16,y0-26,32,28); c.fillStyle='#424242'; c.fillRect(cx-34,y0-36,68,12);
    label(c,tx('c.liq'),cx,y1-lq/2,'#ff9800',15);
    push(x0,y0+60*s,Math.PI); push(x0+w,y0+60*s,0);
  } else if(o==='scuba'){
    c.fillStyle='rgba(30,136,229,0.25)'; c.fillRect(40,40,520,420);
    c.fillStyle='rgba(255,255,255,0.6)'; for(let k=0;k<7;k++){ const by=450-((t*45+k*61)%400); c.beginPath(); c.arc(70+k*70+8*Math.sin(t*2+k),by,4+(k%3),0,7); c.fill(); }
    const s=clamp(Math.cbrt(p.V/12),0.7,1.3), w=110*s, h=300*s, x0=cx-w/2, y1=440, y0=y1-h;
    c.fillStyle='#fbc02d'; rr(c,x0,y0,w,h,w/2); c.fill(); c.fillStyle='rgba(0,0,0,0.5)'; rr(c,x0+8,y0+10,w-16,h-20,w/2-8); c.fill();
    box(x0+12,y0+24,w-24,h-48);
    c.fillStyle='#212121'; c.fillRect(cx-12,y0-30,24,32); c.fillRect(cx-30,y0-40,60,12);
    c.strokeStyle='#212121'; c.lineWidth=6; c.beginPath(); c.moveTo(cx+30,y0-34); c.quadraticCurveTo(cx+120,y0-60,cx+130,y0+40); c.stroke();
    push(x0,y0+h*0.4,Math.PI); push(x0+w,y0+h*0.4,0);
  } else {
    c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<4;k++){ const x=((k*170+t*25)%640)-40, y=445+(k%2)*16; c.beginPath(); c.ellipse(x,y,70,16,0,0,7); c.fill(); }
    const s=clamp(Math.cbrt(p.V/3000),0.5,1.3), Rb=120*s, cy=70+Rb+(1.3-s)*40;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy+Rb); c.lineTo(cx,cy+Rb+50); c.stroke();
    c.fillStyle='#ff9800'; c.fillRect(cx-16,cy+Rb+50,32,24);
    c.fillStyle='rgba(240,240,255,0.9)'; c.beginPath(); c.arc(cx,cy,Rb,0,7); c.fill(); c.fillStyle='rgba(20,20,40,0.55)'; c.beginPath(); c.arc(cx,cy,Rb-6,0,7); c.fill();
    ring(cx,cy,0,Rb-6); [-0.4,0.4,2.74,3.54].forEach(a=>push(cx+Math.cos(a)*Rb,cy+Math.sin(a)*Rb,a));
  }
  const mol=tx('u.mol');
  label(c,'n = '+fmt(p.n)+' '+mol,110,500,THEME.good,17); label(c,'V = '+fmt(p.V)+' L',290,500,THEME.vel,17); label(c,'T = '+fmt(p.T)+' °C = '+fmt(r.K)+' K',480,500,THEME.fric,17);
  // pressure gauge: the needle eases up at the start of every 6 s loop
  const gx=790, gy=170, gr=100, mx=nice(r.P*1.15), e0=clamp((t%6)/1.4,0,1), e=e0*e0*(3-2*e0), A0=0.75*Math.PI;
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(gx,gy,gr+16,0,7); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(gx,gy,gr,A0,A0+1.5*Math.PI); c.stroke();
  c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let k=0;k<=4;k++){ const a=A0+1.5*Math.PI*k/4; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(gx+Math.cos(a)*(gr-12),gy+Math.sin(a)*(gr-12)); c.lineTo(gx+Math.cos(a)*gr,gy+Math.sin(a)*gr); c.stroke();
    c.fillStyle=THEME.muted; c.fillText(short(mx*k/4),gx+Math.cos(a)*(gr-30),gy+Math.sin(a)*(gr-30)); }
  const na=A0+1.5*Math.PI*clamp(r.P/mx,0,1)*e+0.015*Math.sin(t*14)*e;
  c.strokeStyle=THEME.force; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+Math.cos(na)*(gr-18),gy+Math.sin(na)*(gr-18)); c.stroke(); c.lineCap='butt';
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(gx,gy,7,0,7); c.fill(); c.font='800 14px '+CF; c.fillText('kPa',gx,gy+40);
  c.textBaseline='alphabetic';
  label(c,tx('c.p'),gx,gy-gr-34,THEME.ink,15);
  label(c,'P = '+fmt(r.P)+' kPa',gx,gy+gr+34,THEME.force,20);
  readout(c,['P = n·R·T ÷ V','= '+fmt(p.n)+' × 8.314 × '+fmt(r.K)+' ÷ '+fmt(p.V),'= '+fmt(r.P)+' kPa',tx('c.atm',{f:fmt(r.f,2)})],620,340);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r){
  const cur={from:true,q:tx('q1',{n:fmt(p.n),V:fmt(p.V),T:fmt(p.T)}),steps:[tx('sK',{T:fmt(p.T),K:fmt(r.K)}),'P = n·R·T ÷ V',`P = ${fmt(p.n)} × 8.314 × ${fmt(r.K)} ÷ ${fmt(p.V)}`],ans:`P = ${fmt(r.P)} kPa`};
  const V2=pick([20,25,30]), T2=pick([7,27,47]), P2=pick([250,280,300]), K2=T2+ZK, n2=P2*V2/(R*K2);
  const q2={q:tx('q2',{V:V2,T:T2,P:P2}),steps:[tx('sK',{T:T2,K:K2}),'n = PV ÷ RT',`n = ${P2} × ${V2} ÷ (8.314 × ${K2})`],ans:tx('a.n',{n:fmt(n2,2)})};
  const n3=pick([10,20,40]), P3=pick([25,50,80]), T3=pick([-53,-33,-13]), K3=T3+ZK, V3=n3*R*K3/P3;
  const q3={q:tx('q3',{n:n3,P:P3,T:T3}),steps:[tx('sK',{T:T3,K:K3}),'V = n·R·T ÷ P',`V = ${n3} × 8.314 × ${K3} ÷ ${P3}`],ans:`V ≈ ${fmt(V3)} L`};
  const V4=pick([10,20,40]), n4=pick([2,4,5]), K4=pick([300,320,350]), P4=Math.round(n4*R*K4/V4), T4=P4*V4/(n4*R);
  const q4={q:tx('q4',{V:V4,n:n4,P:P4}),steps:['T = PV ÷ nR',`T = ${P4} × ${V4} ÷ (${n4} × 8.314) = ${fmt(T4)} K`,tx('sC',{K:fmt(T4),C:fmt(T4-ZK)})],ans:`T ≈ ${fmt(T4-ZK)} °C`};
  const P5=pick([100,150,200]), V5=pick([10,12,20]), v5=pick([4,5,6]);
  const q5={q:tx('q5',{P:P5,V1:V5,V2:v5}),steps:['W = P × ΔV',`W = ${P5} kPa × (${V5} − ${v5}) L = ${P5*(V5-v5)} kPa·L`,tx('s5')],ans:`W = ${P5*(V5-v5)} J`};
  const n6=pick([1,2,3]), K6=pick([300,350,400]), W6=n6*R*K6*Math.LN2;
  const q6={q:tx('q6',{n:n6,T:K6}),steps:['W = n·R·T × ln(V₁ ÷ V₂)',`W = ${n6} × 8.314 × ${K6} × ln 2`],ans:`W = ${fmt(W6)} J`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW; let P=null,V=null,T=null,n=null;
  nums.forEach(m=>{ const a=after(x,m);
    if(/^(k\b|kelvin)/.test(a)||/^(केल्विन|కెల్విన|கெல்வின|ಕೆಲ್ವಿನ)/.test(a)){ T=m.v-ZK; m.kind='used'; }
    else if(/^(°\s*c|℃|celsius|centigrad)/.test(a)||m.kind==='angle'||starts(a,KW.temp)){ T=m.v; m.kind=m.kind||'used'; }
    else if(/^mol/.test(a)||starts(a,KW.molw)){ n=m.v; m.kind='used'; }
    else if(m.kind==='pressure') P=m.v*m.f;
    else if(m.kind==='volume') V=m.v*m.f/1000;
    else if(!m.kind&&starts(a,KW.litre)){ V=m.v; m.kind='used'; } });
  if(n!=null) setP('n',n); if(V!=null) setP('V',V); if(T!=null) setP('T',T);
  if(P!=null){ const nn=x.p.n, VV=x.p.V, KK=x.p.T+ZK;
    if(n==null){ const v=P*VV/(R*KK); setP('n',v,tx('und.n',{P:fmt(P),n:fmt(v,3)})); }
    else if(V==null){ const v=nn*R*KK/P; setP('V',v,tx('und.V',{P:fmt(P),V:fmt(v)})); }
    else if(T==null){ const v=P*VV/(nn*R)-ZK; setP('T',v,tx('und.T',{P:fmt(P),T:fmt(v)})); } } },
tests:[
  ["en","car tyre: 3 mol of air in 25 L at 27 °C, what is the pressure?","tyre",{"n":3,"V":25,"T":27}],
  ["en","LPG cylinder with 7 mol of gas in 30 L at 27 °C","cylinder",{"n":7,"V":30,"T":27}],
  ["en","scuba tank of 12 L at 20 °C holding 98 mol of air","scuba",{"n":98,"V":12,"T":20}],
  ["en","weather balloon high up: 40 mol of helium in 3000 L at -50 °C","balloon",{"n":40,"V":3000,"T":-50}],
  ["en","ideal gas law: 2 mol in 10 L at 300 K","balloon",{"n":2,"V":10,"T":27}],
  ["en","scuba tank 12 L at 20 °C filled to 20000 kPa: how many moles of air?","scuba",{"n":98.5221,"V":12,"T":20}],
  ["es","llanta de auto: 3 mol de aire en 25 litros a 27 °C","tyre",{"n":3,"V":25,"T":27}],
  ["es","globo meteorológico: 40 mol de helio en 3000 L a -50 °C","balloon",{"n":40,"V":3000,"T":-50}],
  ["hi","कार के टायर में 3 मोल हवा, 25 लीटर, 27 °C पर दाब","tyre",{"n":3,"V":25,"T":27}],
  ["hi","एलपीजी सिलेंडर में 7 मोल गैस 30 लीटर में 27 डिग्री पर","cylinder",{"n":7,"V":30,"T":27}],
  ["te","స్కూబా ట్యాంక్ 12 లీటర్లు, 20 °C వద్ద 98 మోల్ గాలి","scuba",{"n":98,"V":12,"T":20}],
  ["te","వాతావరణ బెలూన్‌లో 40 మోల్ హీలియం 3000 L, -50 °C","balloon",{"n":40,"V":3000,"T":-50}],
  ["ta","கார் டயரில் 3 மோல் காற்று 25 லிட்டர் 27 °C","tyre",{"n":3,"V":25,"T":27}],
  ["ta","எல்பிஜி சிலிண்டரில் 7 மோல் வாயு 30 L, 27 °C","cylinder",{"n":7,"V":30,"T":27}],
  ["kn","ಸ್ಕೂಬಾ ಟ್ಯಾಂಕ್ 12 L, 20 °C, 98 ಮೋಲ್ ಗಾಳಿ","scuba",{"n":98,"V":12,"T":20}],
  ["kn","ಹವಾಮಾನ ಬಲೂನಿನಲ್ಲಿ 40 ಮೋಲ್ ಹೀಲಿಯಂ 3000 ಲೀಟರ್ -50 °C","balloon",{"n":40,"V":3000,"T":-50}]
],
i18n:{
 en:{
   "sw.ex.tyre":"A car tyre is pumped up with air.","sw.ex.cylinder":"A cooking gas (LPG) cylinder (keep it upright, away from sun and flames).","sw.ex.scuba":"A diver's tank is packed with air.","sw.ex.balloon":"A weather balloon rises high, where the air is thin and cold.","sw.board":"On the board: {n} mol of gas (moles: a mole is a fixed, huge pack of particles) in {V} L at {T} °C.","sw.idea":"Gas particles zoom around and hit the walls; all those hits are the <b>pressure</b>. More particles, or hotter (faster) particles, push harder. A bigger space spreads the hits out, so the pressure drops.","sw.kelvin":"First change to <b>kelvin</b>, the temperature scale that starts at the coldest possible point: {T} + 273 = {K} K.","sw.presPct":"Pressure = moles × 8.314 × kelvin ÷ litres: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (kilopascals). That is {pct}% of the air pressure around us (101.3 kPa).","sw.presTimes":"Pressure = moles × 8.314 × kelvin ÷ litres: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (kilopascals). That is {f} times the air pressure around us (101.3 kPa).","sw.burst.tyre":"No real tyre could hold that much pressure: it would burst.","sw.burst.cylinder":"No real gas cylinder could hold that much pressure: it would burst.","sw.burst.scuba":"No real diving tank could hold that much pressure: it would burst.","sw.burst.balloon":"No real balloon could hold that much pressure: it would burst.","sw.burst.other":"No real container could hold that much pressure: it would burst.","sw.flat":"That is less than the outside air, so the tyre would be squashed flat.","sw.gauge":"A tyre gauge shows only the extra above the outside air: {P} − 101.3 ≈ <b>{g} kPa</b>.","sw.swell":"At sea level the same gas would fill only {V0} L, so the balloon swells as it rises, until it bursts.","sw.squeeze":"At sea level this gas would fill {V0} L, more than {V} L, so here it is squeezed tight: not how a real weather balloon behaves.","sw.scuba":"High pressure lets a lot of air fit in a small tank. Leaving it in hot sun raises the pressure.","sw.hot":"A hotter cylinder pushes harder, which is why it must stay out of the sun.","sw.try":"Try it: drag the temperature up and watch the particles speed up and the pressure rise.",
  "gb.g1":"Real gases: at high pressure the molecules' own volume matters, and at low temperature their attractions pull them together, so Z = P·V ÷ (n·R·T) is no longer 1. Gases behave most ideally at high temperature and low pressure; easily liquefied gases (CO₂, NH₃) deviate most.",
  "gb.gq":"1 mol of CO₂ is squeezed into {V} L at 300 K; the measured pressure is {P} kPa. What pressure does the ideal gas law predict, and what is Z = P_real ÷ P_ideal?",
  "gb.gs":"Z < 1: attractions between molecules lower the pressure",
  "name":"Ideal Gas Law",
  "fsub":"P in kPa, V in L, T in kelvin (°C + 273), n in mol; R = 8.314 kPa·L/(mol·K)",
  "idea":"Pressure, volume, temperature and amount of a gas are tied together: PV = n·R·T. More particles, or faster (hotter) particles, hit the walls harder and more often.",
  "p.n":"amount of gas n (mol)","p.V":"volume V","p.T":"temperature T",
  "ex.tyre":"🚗 Car tyre pressure","ex.cylinder":"🛢️ Cooking gas (LPG) cylinder","ex.scuba":"🤿 Scuba diving tank","ex.balloon":"🎈 Weather balloon up high",
  "u.mol":"mol",
  "v.P":"pressure P = n·R·T ÷ V","v.R":"gas constant R","v.atm":"compared with air at sea level","v.g":"tyre gauge reading (P − 101.3)","v.V0":"same gas at sea level (15 °C, 101.3 kPa)",
  "t1":"Change to kelvin: {T} °C = {K} K. Then P = {n} × 8.314 × {K} ÷ {V} = {P} kPa.",
  "t2":"That is {f} times the air pressure at sea level (101.3 kPa). More moles or a hotter gas push harder; a bigger volume spreads the hits out.",
  "t3":"Ask: if n and T both double, what happens to P? (It becomes 4 times.) If only V doubles? (P halves.)",
  "t4.tyre":"A tyre gauge shows the pressure above the outside air: about {g} kPa here. Pumping adds moles of air, so P rises while the volume hardly changes.",
  "t4.cylinder":"LPG is stored mostly as a liquid; the gas above it presses at about {P} kPa. Keep cylinders upright, away from sun and flames: a hotter gas pushes harder.",
  "t4.scuba":"A full tank is about {f} times air pressure, so a lot of air fits in a small tank. A tank left in the hot sun gains pressure.",
  "t4.balloon":"High up the air is thin and cold. The helium spreads to {V} L; at sea level the same gas would fill only {V0} L, so the balloon keeps growing until it bursts.",
  "c.p":"pressure","c.liq":"liquid","c.atm":"≈ {f} × air pressure at sea level",
  "und.n":"P = {P} kPa → n = {n} mol","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"On the board: {n} mol of gas fills {V} L at {T} °C. What pressure does it exert?",
  "q2":"A car tyre holds {V} L of air at {T} °C. Its absolute pressure is {P} kPa. How many moles of air are inside?",
  "q3":"A weather balloon holds {n} mol of helium. High up the air is at {P} kPa and {T} °C. What is the balloon's volume?",
  "q4":"A sealed {V} L cylinder holds {n} mol of gas at {P} kPa. What is the temperature of the gas?",
  "sK":"Kelvin: T = {T} + 273 = {K} K","sC":"Back to Celsius: {K} − 273 = {C} °C","a.n":"n ≈ {n} mol",
  "t5":"Work in compressing a gas: at constant pressure W = PΔV, so squeezing this gas at {P} kPa by 1 L takes {P} J (kPa × L = J). Slowly at constant temperature, W = nRT ln(V₁/V₂): halving its volume takes {Wi} J.","q5":"A gas at a steady {P} kPa is compressed from {V1} L to {V2} L. How much work is done on it?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J.","q6":"{n} mol of an ideal gas at {T} K is compressed slowly at constant temperature to half its volume. How much work is done on it (R = 8.314 J/mol·K)?"
 },
 es:{
   "sw.ex.tyre":"Se infla con aire la rueda de un coche.","sw.ex.cylinder":"Una bombona de gas de cocina (GLP) (mantenla de pie, lejos del sol y de las llamas).","sw.ex.scuba":"La botella de un buceador está llena de aire a presión.","sw.ex.balloon":"Un globo meteorológico sube muy alto, donde el aire es fino y frío.","sw.board":"En el tablero: {n} mol de gas (moles: un mol es un paquete fijo y enorme de partículas) en {V} L a {T} °C.","sw.idea":"Las partículas del gas van a toda velocidad y chocan con las paredes; todos esos choques son la <b>presión</b>. Más partículas, o partículas más calientes (más rápidas), empujan más. Un espacio mayor reparte los choques, así que la presión baja.","sw.kelvin":"Primero pasa a <b>kelvin</b>, la escala de temperatura que empieza en el punto más frío posible: {T} + 273 = {K} K.","sw.presPct":"Presión = moles × 8.314 × kelvin ÷ litros: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (kilopascales). Es el {pct}% de la presión del aire que nos rodea (101.3 kPa).","sw.presTimes":"Presión = moles × 8.314 × kelvin ÷ litros: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (kilopascales). Es {f} veces la presión del aire que nos rodea (101.3 kPa).","sw.burst.tyre":"Ninguna rueda real aguantaría tanta presión: reventaría.","sw.burst.cylinder":"Ninguna bombona de gas real aguantaría tanta presión: reventaría.","sw.burst.scuba":"Ninguna botella de buceo real aguantaría tanta presión: reventaría.","sw.burst.balloon":"Ningún globo real aguantaría tanta presión: reventaría.","sw.burst.other":"Ningún recipiente real aguantaría tanta presión: reventaría.","sw.flat":"Eso es menos que el aire de fuera, así que la rueda quedaría aplastada.","sw.gauge":"Un manómetro de ruedas muestra solo lo que hay por encima del aire de fuera: {P} − 101.3 ≈ <b>{g} kPa</b>.","sw.swell":"Al nivel del mar el mismo gas ocuparía solo {V0} L, así que el globo se hincha al subir, hasta que revienta.","sw.squeeze":"Al nivel del mar este gas ocuparía {V0} L, más de {V} L, así que aquí está muy apretado: no es lo que hace un globo meteorológico real.","sw.scuba":"La alta presión permite meter mucho aire en una botella pequeña. Dejarla al sol fuerte sube la presión.","sw.hot":"Una bombona más caliente empuja más, por eso debe estar fuera del sol.","sw.try":"Pruébalo: sube la temperatura y mira cómo las partículas se aceleran y la presión sube.",
  "gb.g1":"Gases reales: a presión alta importa el volumen propio de las moléculas, y a temperatura baja sus atracciones las acercan, así que Z = P·V ÷ (n·R·T) deja de ser 1. Los gases son más ideales a temperatura alta y presión baja; los que se licúan fácilmente (CO₂, NH₃) se desvían más.",
  "gb.gq":"1 mol de CO₂ se comprime en {V} L a 300 K; la presión medida es {P} kPa. ¿Qué presión predice la ley de los gases ideales y cuánto vale Z = P_real ÷ P_ideal?",
  "gb.gs":"Z < 1: las atracciones entre moléculas bajan la presión",
  "name":"Ley de los gases ideales",
  "fsub":"P en kPa, V en L, T en kelvin (°C + 273), n en mol; R = 8.314 kPa·L/(mol·K)",
  "idea":"La presión, el volumen, la temperatura y la cantidad de un gas están unidos: PV = n·R·T. Más partículas, o partículas más rápidas (más calientes), golpean las paredes más fuerte y más seguido.",
  "p.n":"cantidad de gas n (mol)","p.V":"volumen V","p.T":"temperatura T",
  "ex.tyre":"🚗 Presión de la llanta","ex.cylinder":"🛢️ Cilindro de gas LP de cocina","ex.scuba":"🤿 Tanque de buceo","ex.balloon":"🎈 Globo meteorológico en lo alto",
  "u.mol":"mol",
  "v.P":"presión P = n·R·T ÷ V","v.R":"constante de los gases R","v.atm":"comparada con el aire al nivel del mar","v.g":"lectura del manómetro (P − 101.3)","v.V0":"el mismo gas al nivel del mar (15 °C, 101.3 kPa)",
  "t1":"Pasa a kelvin: {T} °C = {K} K. Luego P = {n} × 8.314 × {K} ÷ {V} = {P} kPa.",
  "t2":"Es {f} veces la presión del aire al nivel del mar (101.3 kPa). Más moles o un gas más caliente empujan más; un volumen mayor reparte los choques.",
  "t3":"Pregunta: si n y T se duplican, ¿qué pasa con P? (Se hace 4 veces mayor.) ¿Y si solo se duplica V? (P se reduce a la mitad.)",
  "t4.tyre":"El manómetro marca la presión por encima del aire exterior: unos {g} kPa aquí. Al inflar se agregan moles de aire, así que P sube mientras el volumen casi no cambia.",
  "t4.cylinder":"El gas LP se guarda casi todo como líquido; el gas de arriba presiona a unos {P} kPa. Mantén los cilindros de pie, lejos del sol y del fuego: el gas caliente empuja más.",
  "t4.scuba":"Un tanque lleno está a unas {f} veces la presión del aire, por eso cabe mucho aire en un tanque pequeño. Un tanque al sol gana presión.",
  "t4.balloon":"En lo alto el aire es poco denso y frío. El helio se expande a {V} L; al nivel del mar el mismo gas ocuparía solo {V0} L, así que el globo crece hasta reventar.",
  "c.p":"presión","c.liq":"líquido","c.atm":"≈ {f} × presión del aire al nivel del mar",
  "und.n":"P = {P} kPa → n = {n} mol","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"En la pizarra: {n} mol de gas ocupan {V} L a {T} °C. ¿Qué presión ejercen?",
  "q2":"Una llanta de auto tiene {V} L de aire a {T} °C. Su presión absoluta es {P} kPa. ¿Cuántos moles de aire hay dentro?",
  "q3":"Un globo meteorológico tiene {n} mol de helio. En lo alto el aire está a {P} kPa y {T} °C. ¿Cuál es el volumen del globo?",
  "q4":"Un cilindro cerrado de {V} L tiene {n} mol de gas a {P} kPa. ¿Cuál es la temperatura del gas?",
  "sK":"En kelvin: T = {T} + 273 = {K} K","sC":"De vuelta a Celsius: {K} − 273 = {C} °C","a.n":"n ≈ {n} moles",
  "t5":"Trabajo al comprimir un gas: a presión constante W = PΔV, así que apretar este gas a {P} kPa en 1 L cuesta {P} J (kPa × L = J). Despacio y a temperatura constante, W = nRT ln(V₁/V₂): reducir su volumen a la mitad cuesta {Wi} J.","q5":"Un gas a {P} kPa constantes se comprime de {V1} L a {V2} L. ¿Cuánto trabajo se hace sobre él?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J.","q6":"{n} mol de un gas ideal a {T} K se comprimen despacio a temperatura constante hasta la mitad de su volumen. ¿Cuánto trabajo se hace sobre él (R = 8.314 J/mol·K)?"
 },
 hi:{
   "sw.ex.tyre":"कार के टायर में हवा भरी जाती है।","sw.ex.cylinder":"रसोई गैस (LPG) सिलेंडर (इसे सीधा खड़ा रखें, धूप और आग से दूर)।","sw.ex.scuba":"गोताखोर की टंकी में हवा ठूँसकर भरी होती है।","sw.ex.balloon":"मौसम गुब्बारा बहुत ऊपर जाता है, जहाँ हवा पतली और ठंडी होती है।","sw.board":"बोर्ड पर: {n} मोल गैस (मोल: कणों का एक तय, बहुत बड़ा पैकेट) {V} L में, {T} °C पर।","sw.idea":"गैस के कण तेज़ी से घूमते हैं और दीवारों से टकराते हैं; ये सारी टक्करें ही <b>दाब</b> हैं। ज़्यादा कण, या ज़्यादा गरम (तेज़) कण, ज़्यादा ज़ोर से धकेलते हैं। बड़ी जगह में टक्करें फैल जाती हैं, इसलिए दाब घटता है।","sw.kelvin":"पहले <b>केल्विन</b> में बदलो, वह ताप पैमाना जो सबसे ठंडे संभव बिंदु से शुरू होता है: {T} + 273 = {K} K।","sw.presPct":"दाब = मोल × 8.314 × केल्विन ÷ लीटर: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (किलोपास्कल)। यह हमारे आसपास की हवा के दाब (101.3 kPa) का {pct}% है।","sw.presTimes":"दाब = मोल × 8.314 × केल्विन ÷ लीटर: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (किलोपास्कल)। यह हमारे आसपास की हवा के दाब (101.3 kPa) का {f} गुना है।","sw.burst.tyre":"कोई असली टायर इतना दाब नहीं सह सकता: वह फट जाएगा।","sw.burst.cylinder":"कोई असली गैस सिलेंडर इतना दाब नहीं सह सकता: वह फट जाएगा।","sw.burst.scuba":"कोई असली गोताखोरी टंकी इतना दाब नहीं सह सकती: वह फट जाएगी।","sw.burst.balloon":"कोई असली गुब्बारा इतना दाब नहीं सह सकता: वह फट जाएगा।","sw.burst.other":"कोई असली बर्तन इतना दाब नहीं सह सकता: वह फट जाएगा।","sw.flat":"यह बाहर की हवा से कम है, इसलिए टायर पिचककर चपटा हो जाएगा।","sw.gauge":"टायर गेज सिर्फ़ बाहर की हवा से ऊपर का अतिरिक्त दाब दिखाता है: {P} − 101.3 ≈ <b>{g} kPa</b>।","sw.swell":"समुद्र तल पर यही गैस सिर्फ़ {V0} L भरेगी, इसलिए गुब्बारा ऊपर जाते हुए फूलता है, जब तक फट न जाए।","sw.squeeze":"समुद्र तल पर यह गैस {V0} L भरेगी, {V} L से ज़्यादा, इसलिए यहाँ यह कसकर दबी है: असली मौसम गुब्बारा ऐसा नहीं करता।","sw.scuba":"ऊँचे दाब से छोटी टंकी में बहुत हवा आ जाती है। इसे तेज़ धूप में छोड़ने से दाब बढ़ता है।","sw.hot":"गरम सिलेंडर ज़्यादा ज़ोर से धकेलता है, इसीलिए इसे धूप से दूर रखना चाहिए।","sw.try":"करके देखो: तापमान बढ़ाओ और देखो कण तेज़ होते हैं और दाब बढ़ता है।",
  "gb.g1":"वास्तविक गैसें: उच्च दाब पर अणुओं का अपना आयतन मायने रखता है, और निम्न ताप पर उनका आकर्षण उन्हें पास खींचता है, इसलिए Z = P·V ÷ (n·R·T) अब 1 नहीं रहता। उच्च ताप और निम्न दाब पर गैसें सबसे आदर्श होती हैं; आसानी से द्रवित होने वाली गैसें (CO₂, NH₃) सबसे अधिक विचलित होती हैं।",
  "gb.gq":"1 मोल CO₂ को 300 K पर {V} L में दबाया जाता है; मापा गया दाब {P} kPa है। आदर्श गैस नियम कौन-सा दाब बताता है, और Z = वास्तविक दाब ÷ आदर्श दाब कितना है?",
  "gb.gs":"Z < 1: अणुओं के बीच आकर्षण दाब घटाता है",
  "name":"आदर्श गैस नियम",
  "fsub":"P kPa में, V L में, T केल्विन में (°C + 273), n मोल में; R = 8.314 kPa·L/(मोल·K)",
  "idea":"किसी गैस का दाब, आयतन, ताप और मात्रा आपस में जुड़े हैं: PV = n·R·T। अधिक कण या तेज़ (गरम) कण दीवारों से अधिक बार और अधिक ज़ोर से टकराते हैं।",
  "p.n":"गैस की मात्रा n (मोल)","p.V":"आयतन V","p.T":"ताप T",
  "ex.tyre":"🚗 कार के टायर का दाब","ex.cylinder":"🛢️ रसोई गैस (एलपीजी) सिलेंडर","ex.scuba":"🤿 स्कूबा गोताखोरी टैंक","ex.balloon":"🎈 ऊँचाई पर मौसम गुब्बारा",
  "u.mol":"मोल",
  "v.P":"दाब P = n·R·T ÷ V","v.R":"गैस नियतांक R","v.atm":"समुद्र तल के वायु दाब की तुलना में","v.g":"टायर गेज की रीडिंग (P − 101.3)","v.V0":"वही गैस समुद्र तल पर (15 °C, 101.3 kPa)",
  "t1":"केल्विन में बदलिए: {T} °C = {K} K। फिर P = {n} × 8.314 × {K} ÷ {V} = {P} kPa।",
  "t2":"यह समुद्र तल के वायु दाब (101.3 kPa) का {f} गुना है। अधिक मोल या अधिक गरम गैस ज़्यादा ज़ोर से धकेलती है; बड़ा आयतन टक्करों को फैला देता है।",
  "t3":"पूछिए: यदि n और T दोनों दोगुने हों तो P का क्या होगा? (4 गुना।) यदि केवल V दोगुना हो? (P आधा।)",
  "t4.tyre":"टायर गेज बाहर की हवा से ऊपर का दाब दिखाता है: यहाँ लगभग {g} kPa। हवा भरने से मोल बढ़ते हैं, इसलिए आयतन लगभग वही रहते हुए P बढ़ता है।",
  "t4.cylinder":"एलपीजी अधिकतर द्रव के रूप में भरी होती है; उसके ऊपर की गैस लगभग {P} kPa दाब डालती है। सिलेंडर सीधा और धूप व आग से दूर रखिए: गरम गैस ज़्यादा दाब डालती है।",
  "t4.scuba":"भरा टैंक वायु दाब का लगभग {f} गुना होता है, इसलिए छोटे टैंक में बहुत हवा समा जाती है। धूप में रखे टैंक का दाब बढ़ जाता है।",
  "t4.balloon":"ऊँचाई पर हवा विरल और ठंडी होती है। हीलियम फैलकर {V} L हो जाती है; समुद्र तल पर वही गैस केवल {V0} L घेरती, इसलिए गुब्बारा फटने तक फूलता रहता है।",
  "c.p":"दाब","c.liq":"द्रव","c.atm":"≈ समुद्र तल के वायु दाब का {f} गुना",
  "und.n":"P = {P} kPa → n = {n} मोल","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"बोर्ड पर: {n} मोल गैस {T} °C पर {V} L घेरती है। वह कितना दाब डालती है?",
  "q2":"एक कार के टायर में {T} °C पर {V} L हवा है। उसका निरपेक्ष दाब {P} kPa है। अंदर हवा के कितने मोल हैं?",
  "q3":"एक मौसम गुब्बारे में {n} मोल हीलियम है। ऊँचाई पर हवा का दाब {P} kPa और ताप {T} °C है। गुब्बारे का आयतन कितना है?",
  "q4":"एक बंद {V} L सिलेंडर में {n} मोल गैस {P} kPa दाब पर है। गैस का ताप क्या है?",
  "sK":"केल्विन में: T = {T} + 273 = {K} K","sC":"वापस सेल्सियस में: {K} − 273 = {C} °C","a.n":"n ≈ {n} मोल",
  "t5":"गैस को संपीडित करने में कार्य: स्थिर दाब पर W = PΔV, इसलिए {P} kPa पर इस गैस को 1 L दबाने में {P} J लगते हैं (kPa × L = J)। स्थिर ताप पर धीरे-धीरे, W = n·R·T ln(V₁/V₂): आयतन आधा करने में {Wi} J लगते हैं।","q5":"स्थिर {P} kPa पर एक गैस को {V1} L से {V2} L तक संपीडित किया जाता है। उस पर कितना कार्य किया गया?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J।","q6":"{T} K पर {n} मोल आदर्श गैस को स्थिर ताप पर धीरे-धीरे आधे आयतन तक संपीडित किया जाता है। उस पर कितना कार्य किया गया (R = 8.314 J/(मोल·K))?"
 },
 te:{
   "sw.ex.tyre":"కారు టైరులో గాలి నింపుతారు.","sw.ex.cylinder":"వంట గ్యాస్ (LPG) సిలిండర్ (దాన్ని నిటారుగా, ఎండ, మంటలకు దూరంగా ఉంచండి).","sw.ex.scuba":"డైవర్ ట్యాంక్‌లో గాలిని కుక్కి నింపుతారు.","sw.ex.balloon":"వాతావరణ బెలూన్ చాలా ఎత్తుకు వెళ్తుంది, అక్కడ గాలి పలుచగా, చల్లగా ఉంటుంది.","sw.board":"బోర్డుపై: {n} మోల్ వాయువు (మోల్: కణాల స్థిరమైన, చాలా పెద్ద ప్యాకెట్) {V} L లో, {T} °C వద్ద.","sw.idea":"వాయు కణాలు వేగంగా తిరుగుతూ గోడలను ఢీకొంటాయి; ఆ ఢీలన్నీ కలిసి <b>పీడనం</b>. ఎక్కువ కణాలు, లేదా వేడి (వేగవంతమైన) కణాలు ఎక్కువగా తోస్తాయి. పెద్ద స్థలంలో ఢీలు విస్తరిస్తాయి, కాబట్టి పీడనం తగ్గుతుంది.","sw.kelvin":"ముందు <b>కెల్విన్</b> కి మార్చు, సాధ్యమైనంత చల్లని బిందువు నుంచి మొదలయ్యే ఉష్ణోగ్రత కొలమానం: {T} + 273 = {K} K.","sw.presPct":"పీడనం = మోల్ × 8.314 × కెల్విన్ ÷ లీటర్లు: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (కిలోపాస్కల్). ఇది మన చుట్టూ ఉన్న గాలి పీడనం (101.3 kPa) లో {pct}%.","sw.presTimes":"పీడనం = మోల్ × 8.314 × కెల్విన్ ÷ లీటర్లు: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (కిలోపాస్కల్). ఇది మన చుట్టూ ఉన్న గాలి పీడనం (101.3 kPa) కి {f} రెట్లు.","sw.burst.tyre":"ఏ నిజమైన టైరూ అంత పీడనాన్ని తట్టుకోలేదు: అది పేలిపోతుంది.","sw.burst.cylinder":"ఏ నిజమైన గ్యాస్ సిలిండరూ అంత పీడనాన్ని తట్టుకోలేదు: అది పేలిపోతుంది.","sw.burst.scuba":"ఏ నిజమైన డైవింగ్ ట్యాంకూ అంత పీడనాన్ని తట్టుకోలేదు: అది పేలిపోతుంది.","sw.burst.balloon":"ఏ నిజమైన బెలూనూ అంత పీడనాన్ని తట్టుకోలేదు: అది పేలిపోతుంది.","sw.burst.other":"ఏ నిజమైన పాత్రా అంత పీడనాన్ని తట్టుకోలేదు: అది పేలిపోతుంది.","sw.flat":"అది బయటి గాలి కంటే తక్కువ, కాబట్టి టైరు నలిగి చదునైపోతుంది.","sw.gauge":"టైరు గేజ్ బయటి గాలి కంటే అదనంగా ఉన్నదాన్నే చూపిస్తుంది: {P} − 101.3 ≈ <b>{g} kPa</b>.","sw.swell":"సముద్ర మట్టం వద్ద ఇదే వాయువు {V0} L మాత్రమే నింపుతుంది, కాబట్టి బెలూన్ పైకి వెళ్తూ ఉబ్బుతుంది, పేలే వరకు.","sw.squeeze":"సముద్ర మట్టం వద్ద ఈ వాయువు {V0} L నింపుతుంది, {V} L కంటే ఎక్కువ, కాబట్టి ఇక్కడ అది గట్టిగా నొక్కబడింది: నిజమైన వాతావరణ బెలూన్ ఇలా ప్రవర్తించదు.","sw.scuba":"అధిక పీడనం వల్ల చిన్న ట్యాంకులో చాలా గాలి పడుతుంది. దాన్ని ఎండలో వదిలితే పీడనం పెరుగుతుంది.","sw.hot":"వేడెక్కిన సిలిండర్ ఎక్కువగా తోస్తుంది, అందుకే దాన్ని ఎండకు దూరంగా ఉంచాలి.","sw.try":"ప్రయత్నించు: ఉష్ణోగ్రత పెంచి కణాలు వేగం పుంజుకోవడం, పీడనం పెరగడం చూడు.",
  "gb.g1":"నిజ వాయువులు: అధిక పీడనం వద్ద అణువుల సొంత ఘనపరిమాణం ముఖ్యం, తక్కువ ఉష్ణోగ్రత వద్ద వాటి ఆకర్షణ వాటిని దగ్గరకు లాగుతుంది, కాబట్టి Z = P·V ÷ (n·R·T) ఇక 1 కాదు. అధిక ఉష్ణోగ్రత, తక్కువ పీడనం వద్ద వాయువులు ఆదర్శంగా ప్రవర్తిస్తాయి; సులభంగా ద్రవీకరించే వాయువులు (CO₂, NH₃) ఎక్కువగా విచలిస్తాయి.",
  "gb.gq":"1 మోల్ CO₂ ను 300 K వద్ద {V} L లోకి నొక్కారు; కొలిచిన పీడనం {P} kPa. ఆదర్శ వాయు నియమం ఏ పీడనాన్ని అంచనా వేస్తుంది, Z = నిజ పీడనం ÷ ఆదర్శ పీడనం ఎంత?",
  "gb.gs":"Z < 1: అణువుల మధ్య ఆకర్షణ పీడనాన్ని తగ్గిస్తుంది",
  "name":"ఆదర్శ వాయు నియమం",
  "fsub":"P kPa లో, V L లో, T కెల్విన్‌లో (°C + 273), n మోల్‌లలో; R = 8.314 kPa·L/(మోల్·K)",
  "idea":"వాయువు పీడనం, ఘనపరిమాణం, ఉష్ణోగ్రత, పరిమాణం ఒకదానితో ఒకటి ముడిపడి ఉంటాయి: PV = n·R·T. ఎక్కువ కణాలు లేదా వేగంగా కదిలే (వేడి) కణాలు గోడలను తరచుగా, బలంగా ఢీకొంటాయి.",
  "p.n":"వాయువు పరిమాణం n (మోల్)","p.V":"ఘనపరిమాణం V","p.T":"ఉష్ణోగ్రత T",
  "ex.tyre":"🚗 కారు టైరు పీడనం","ex.cylinder":"🛢️ వంట గ్యాస్ (ఎల్‌పీజీ) సిలిండర్","ex.scuba":"🤿 స్కూబా డైవింగ్ ట్యాంక్","ex.balloon":"🎈 ఎత్తులో వాతావరణ బెలూన్",
  "u.mol":"మోల్",
  "v.P":"పీడనం P = n·R·T ÷ V","v.R":"వాయు స్థిరాంకం R","v.atm":"సముద్ర మట్టం వద్ద గాలి పీడనంతో పోలిస్తే","v.g":"టైరు గేజ్ రీడింగ్ (P − 101.3)","v.V0":"అదే వాయువు సముద్ర మట్టం వద్ద (15 °C, 101.3 kPa)",
  "t1":"కెల్విన్‌లోకి మార్చండి: {T} °C = {K} K. తరువాత P = {n} × 8.314 × {K} ÷ {V} = {P} kPa.",
  "t2":"ఇది సముద్ర మట్టం వద్ద గాలి పీడనానికి (101.3 kPa) {f} రెట్లు. ఎక్కువ మోల్‌లు లేదా వేడి వాయువు ఎక్కువగా నెడుతుంది; పెద్ద ఘనపరిమాణం ఢీకొట్టడాలను విస్తరిస్తుంది.",
  "t3":"అడగండి: n, T రెండూ రెట్టింపు అయితే P ఏమవుతుంది? (4 రెట్లు.) V మాత్రమే రెట్టింపు అయితే? (P సగం.)",
  "t4.tyre":"టైరు గేజ్ బయటి గాలి కంటే ఎక్కువైన పీడనాన్ని చూపుతుంది: ఇక్కడ సుమారు {g} kPa. గాలి నింపితే మోల్‌లు పెరుగుతాయి, కాబట్టి ఘనపరిమాణం దాదాపు మారకుండానే P పెరుగుతుంది.",
  "t4.cylinder":"ఎల్‌పీజీ ఎక్కువగా ద్రవ రూపంలో నిల్వ ఉంటుంది; దాని పైన ఉన్న వాయువు సుమారు {P} kPa పీడనం కలిగిస్తుంది. సిలిండర్‌ను నిటారుగా, ఎండకు, మంటకు దూరంగా ఉంచండి: వేడి వాయువు ఎక్కువగా నెడుతుంది.",
  "t4.scuba":"నిండిన ట్యాంక్ గాలి పీడనానికి సుమారు {f} రెట్లు ఉంటుంది, కాబట్టి చిన్న ట్యాంక్‌లో చాలా గాలి పడుతుంది. ఎండలో ఉంచిన ట్యాంక్ పీడనం పెరుగుతుంది.",
  "t4.balloon":"ఎత్తులో గాలి పలుచగా, చల్లగా ఉంటుంది. హీలియం {V} L కు వ్యాకోచిస్తుంది; సముద్ర మట్టం వద్ద అదే వాయువు {V0} L మాత్రమే ఆక్రమిస్తుంది, అందుకే బెలూన్ పగిలే వరకు పెరుగుతూ ఉంటుంది.",
  "c.p":"పీడనం","c.liq":"ద్రవం","c.atm":"≈ సముద్ర మట్టం గాలి పీడనానికి {f} రెట్లు",
  "und.n":"P = {P} kPa → n = {n} మోల్","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"బోర్డుపై: {n} మోల్ వాయువు {T} °C వద్ద {V} L ఆక్రమిస్తుంది. అది ఎంత పీడనం కలిగిస్తుంది?",
  "q2":"ఒక కారు టైరులో {T} °C వద్ద {V} L గాలి ఉంది. దాని పరమ పీడనం {P} kPa. లోపల గాలి ఎన్ని మోల్‌లు?",
  "q3":"ఒక వాతావరణ బెలూన్‌లో {n} మోల్ హీలియం ఉంది. ఎత్తులో గాలి పీడనం {P} kPa, ఉష్ణోగ్రత {T} °C. బెలూన్ ఘనపరిమాణం ఎంత?",
  "q4":"మూసిన {V} L సిలిండర్‌లో {n} మోల్ వాయువు {P} kPa పీడనంలో ఉంది. వాయువు ఉష్ణోగ్రత ఎంత?",
  "sK":"కెల్విన్‌లో: T = {T} + 273 = {K} K","sC":"మళ్లీ సెల్సియస్‌లోకి: {K} − 273 = {C} °C","a.n":"n ≈ {n} మోల్",
  "t5":"వాయువును సంపీడనం చేయడంలో పని: స్థిర పీడనం వద్ద W = PΔV, కాబట్టి {P} kPa వద్ద ఈ వాయువును 1 L నొక్కడానికి {P} J కావాలి (kPa × L = J). స్థిర ఉష్ణోగ్రత వద్ద నెమ్మదిగా, W = n·R·T ln(V₁/V₂): ఘనపరిమాణాన్ని సగం చేయడానికి {Wi} J కావాలి.","q5":"స్థిరంగా {P} kPa వద్ద ఉన్న వాయువును {V1} L నుండి {V2} L కి సంపీడనం చేశారు. దానిపై ఎంత పని జరిగింది?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J.","q6":"{T} K వద్ద {n} మోల్ ఆదర్శ వాయువును స్థిర ఉష్ణోగ్రత వద్ద నెమ్మదిగా సగం ఘనపరిమాణానికి సంపీడనం చేశారు. దానిపై ఎంత పని జరిగింది (R = 8.314 J/(మోల్·K))?"
 },
 ta:{
   "sw.ex.tyre":"ஒரு கார் டயரில் காற்று நிரப்பப்படுகிறது.","sw.ex.cylinder":"சமையல் எரிவாயு (LPG) சிலிண்டர் (அதை நேராக, வெயில் மற்றும் தீயிலிருந்து தள்ளி வையுங்கள்).","sw.ex.scuba":"முக்குளிப்பவரின் தொட்டியில் காற்று அடைத்து நிரப்பப்பட்டுள்ளது.","sw.ex.balloon":"ஒரு வானிலை பலூன் மிக உயரே செல்கிறது, அங்கு காற்று மெலிந்து குளிர்ந்திருக்கும்.","sw.board":"பலகையில்: {n} மோல் வாயு (மோல்: துகள்களின் ஒரு நிலையான, மிகப் பெரிய தொகுப்பு) {V} L இல், {T} °C இல்.","sw.idea":"வாயுத் துகள்கள் வேகமாகச் சுற்றி சுவர்களில் மோதுகின்றன; அந்த மோதல்கள் அனைத்தும் சேர்ந்ததே <b>அழுத்தம்</b>. அதிகத் துகள்கள், அல்லது சூடான (வேகமான) துகள்கள், அதிகமாகத் தள்ளுகின்றன. பெரிய இடத்தில் மோதல்கள் பரவுகின்றன, எனவே அழுத்தம் குறைகிறது.","sw.kelvin":"முதலில் <b>கெல்வின்</b> ஆக மாற்று, சாத்தியமான மிகக் குளிர்ந்த புள்ளியில் தொடங்கும் வெப்பநிலை அளவுகோல்: {T} + 273 = {K} K.","sw.presPct":"அழுத்தம் = மோல் × 8.314 × கெல்வின் ÷ லிட்டர்: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (கிலோபாஸ்கல்). இது நம்மைச் சுற்றியுள்ள காற்றழுத்தத்தின் (101.3 kPa) {pct}%.","sw.presTimes":"அழுத்தம் = மோல் × 8.314 × கெல்வின் ÷ லிட்டர்: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (கிலோபாஸ்கல்). இது நம்மைச் சுற்றியுள்ள காற்றழுத்தத்தின் (101.3 kPa) {f} மடங்கு.","sw.burst.tyre":"எந்த உண்மையான டயரும் அவ்வளவு அழுத்தத்தைத் தாங்காது: அது வெடித்துவிடும்.","sw.burst.cylinder":"எந்த உண்மையான எரிவாயு சிலிண்டரும் அவ்வளவு அழுத்தத்தைத் தாங்காது: அது வெடித்துவிடும்.","sw.burst.scuba":"எந்த உண்மையான முக்குளிப்புத் தொட்டியும் அவ்வளவு அழுத்தத்தைத் தாங்காது: அது வெடித்துவிடும்.","sw.burst.balloon":"எந்த உண்மையான பலூனும் அவ்வளவு அழுத்தத்தைத் தாங்காது: அது வெடித்துவிடும்.","sw.burst.other":"எந்த உண்மையான கலனும் அவ்வளவு அழுத்தத்தைத் தாங்காது: அது வெடித்துவிடும்.","sw.flat":"அது வெளிக்காற்றைவிடக் குறைவு, எனவே டயர் நசுங்கித் தட்டையாகிவிடும்.","sw.gauge":"டயர் அளவி வெளிக்காற்றுக்கு மேலுள்ள கூடுதலை மட்டுமே காட்டுகிறது: {P} − 101.3 ≈ <b>{g} kPa</b>.","sw.swell":"கடல் மட்டத்தில் இதே வாயு {V0} L மட்டுமே நிரப்பும், எனவே பலூன் மேலே செல்லச் செல்ல வெடிக்கும் வரை பெரிதாகிறது.","sw.squeeze":"கடல் மட்டத்தில் இந்த வாயு {V0} L நிரப்பும், {V} L ஐ விட அதிகம், எனவே இங்கு அது இறுக்கமாக அழுத்தப்பட்டுள்ளது: உண்மையான வானிலை பலூன் இப்படி நடந்துகொள்ளாது.","sw.scuba":"அதிக அழுத்தம் சிறிய தொட்டியில் நிறையக் காற்றை அடைக்க உதவுகிறது. அதை கடும் வெயிலில் விட்டால் அழுத்தம் கூடும்.","sw.hot":"சூடான சிலிண்டர் அதிகமாகத் தள்ளுகிறது, அதனால்தான் அது வெயிலில் படக்கூடாது.","sw.try":"முயன்று பார்: வெப்பநிலையைக் கூட்டி, துகள்கள் வேகமாவதையும் அழுத்தம் கூடுவதையும் பார்.",
  "gb.g1":"உண்மை வாயுக்கள்: அதிக அழுத்தத்தில் மூலக்கூறுகளின் சொந்தக் கனஅளவு முக்கியம், குறைந்த வெப்பநிலையில் அவற்றின் ஈர்ப்பு அவற்றை நெருக்குகிறது, எனவே Z = P·V ÷ (n·R·T) இனி 1 அல்ல. அதிக வெப்பநிலை, குறைந்த அழுத்தத்தில் வாயுக்கள் நல்லியல்பாக நடக்கின்றன; எளிதில் திரவமாகும் வாயுக்கள் (CO₂, NH₃) அதிகம் விலகுகின்றன.",
  "gb.gq":"1 மோல் CO₂ 300 K இல் {V} L இல் அழுத்தப்படுகிறது; அளந்த அழுத்தம் {P} kPa. நல்லியல்பு வாயு விதி எந்த அழுத்தத்தைக் கணிக்கிறது, Z = உண்மை அழுத்தம் ÷ நல்லியல்பு அழுத்தம் எவ்வளவு?",
  "gb.gs":"Z < 1: மூலக்கூறுகளுக்கிடையே ஈர்ப்பு அழுத்தத்தைக் குறைக்கிறது",
  "name":"நல்லியல்பு வாயு விதி",
  "fsub":"P kPa இல், V L இல், T கெல்வினில் (°C + 273), n மோலில்; R = 8.314 kPa·L/(மோல்·K)",
  "idea":"ஒரு வாயுவின் அழுத்தம், கனஅளவு, வெப்பநிலை, அளவு ஆகியவை ஒன்றோடொன்று இணைந்தவை: PV = n·R·T. அதிகத் துகள்கள் அல்லது வேகமான (சூடான) துகள்கள் சுவர்களை அடிக்கடி, வலுவாக மோதுகின்றன.",
  "p.n":"வாயுவின் அளவு n (மோல்)","p.V":"கனஅளவு V","p.T":"வெப்பநிலை T",
  "ex.tyre":"🚗 கார் டயர் அழுத்தம்","ex.cylinder":"🛢️ சமையல் எரிவாயு (எல்பிஜி) சிலிண்டர்","ex.scuba":"🤿 ஸ்கூபா நீர்மூழ்கு காற்றுக் கலன்","ex.balloon":"🎈 உயரத்தில் வானிலை பலூன்",
  "u.mol":"மோல்",
  "v.P":"அழுத்தம் P = n·R·T ÷ V","v.R":"வாயு மாறிலி R","v.atm":"கடல் மட்டக் காற்று அழுத்தத்துடன் ஒப்பிட","v.g":"டயர் அளவியின் அளவீடு (P − 101.3)","v.V0":"அதே வாயு கடல் மட்டத்தில் (15 °C, 101.3 kPa)",
  "t1":"கெல்வினுக்கு மாற்றுங்கள்: {T} °C = {K} K. பிறகு P = {n} × 8.314 × {K} ÷ {V} = {P} kPa.",
  "t2":"இது கடல் மட்டக் காற்று அழுத்தத்தின் (101.3 kPa) {f} மடங்கு. அதிக மோல்கள் அல்லது சூடான வாயு அதிகமாகத் தள்ளும்; பெரிய கனஅளவு மோதல்களைப் பரப்பும்.",
  "t3":"கேளுங்கள்: n, T இரண்டும் இரட்டிப்பானால் P என்ன ஆகும்? (4 மடங்கு.) V மட்டும் இரட்டிப்பானால்? (P பாதி.)",
  "t4.tyre":"டயர் அளவி வெளிக்காற்றை விட அதிகமான அழுத்தத்தைக் காட்டுகிறது: இங்கு சுமார் {g} kPa. காற்று நிரப்பினால் மோல்கள் கூடும், அதனால் கனஅளவு அதிகம் மாறாமலேயே P உயரும்.",
  "t4.cylinder":"எல்பிஜி பெரும்பாலும் திரவமாகச் சேமிக்கப்படுகிறது; அதன் மேலுள்ள வாயு சுமார் {P} kPa அழுத்தம் தருகிறது. சிலிண்டரை நிமிர்த்தி, வெயில், தீயிலிருந்து தள்ளி வையுங்கள்: சூடான வாயு அதிகமாகத் தள்ளும்.",
  "t4.scuba":"நிரம்பிய கலன் காற்று அழுத்தத்தின் சுமார் {f} மடங்கு, அதனால் சிறிய கலனில் நிறைய காற்று அடங்கும். வெயிலில் விட்ட கலனின் அழுத்தம் உயரும்.",
  "t4.balloon":"உயரத்தில் காற்று அடர்த்தி குறைந்து குளிராக இருக்கும். ஹீலியம் {V} L ஆக விரிவடைகிறது; கடல் மட்டத்தில் அதே வாயு {V0} L மட்டுமே இருக்கும், எனவே பலூன் வெடிக்கும் வரை பெரிதாகிறது.",
  "c.p":"அழுத்தம்","c.liq":"திரவம்","c.atm":"≈ கடல் மட்டக் காற்று அழுத்தத்தின் {f} மடங்கு",
  "und.n":"P = {P} kPa → n = {n} மோல்","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"பலகையில்: {n} மோல் வாயு {T} °C இல் {V} L கனஅளவை நிரப்புகிறது. அது எவ்வளவு அழுத்தம் தரும்?",
  "q2":"ஒரு கார் டயரில் {T} °C இல் {V} L காற்று உள்ளது. அதன் தனி அழுத்தம் {P} kPa. உள்ளே எத்தனை மோல் காற்று உள்ளது?",
  "q3":"ஒரு வானிலை பலூனில் {n} மோல் ஹீலியம் உள்ளது. உயரத்தில் காற்று அழுத்தம் {P} kPa, வெப்பநிலை {T} °C. பலூனின் கனஅளவு என்ன?",
  "q4":"மூடிய {V} L சிலிண்டரில் {n} மோல் வாயு {P} kPa அழுத்தத்தில் உள்ளது. வாயுவின் வெப்பநிலை என்ன?",
  "sK":"கெல்வினில்: T = {T} + 273 = {K} K","sC":"மீண்டும் செல்சியஸில்: {K} − 273 = {C} °C","a.n":"n ≈ {n} மோல்",
  "t5":"வாயுவை அமுக்குவதில் வேலை: மாறா அழுத்தத்தில் W = PΔV, எனவே {P} kPa இல் இந்த வாயுவை 1 L அமுக்க {P} J தேவை (kPa × L = J). மாறா வெப்பநிலையில் மெதுவாக, W = n·R·T ln(V₁/V₂): பருமனைப் பாதியாக்க {Wi} J தேவை.","q5":"நிலையான {P} kPa இல் உள்ள வாயு {V1} L இலிருந்து {V2} L க்கு அமுக்கப்படுகிறது. அதன் மீது எவ்வளவு வேலை செய்யப்பட்டது?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J.","q6":"{T} K இல் {n} மோல் நல்லியல்பு வாயு மாறா வெப்பநிலையில் மெதுவாகப் பாதிப் பருமனுக்கு அமுக்கப்படுகிறது. அதன் மீது எவ்வளவு வேலை செய்யப்பட்டது (R = 8.314 J/(மோல்·K))?"
 },
 kn:{
   "sw.ex.tyre":"ಕಾರಿನ ಟೈರ್‌ಗೆ ಗಾಳಿ ತುಂಬಲಾಗುತ್ತದೆ.","sw.ex.cylinder":"ಅಡುಗೆ ಅನಿಲ (LPG) ಸಿಲಿಂಡರ್ (ಅದನ್ನು ನೇರವಾಗಿ, ಬಿಸಿಲು ಮತ್ತು ಬೆಂಕಿಯಿಂದ ದೂರ ಇಡಿ).","sw.ex.scuba":"ಮುಳುಗುಗಾರನ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಗಾಳಿಯನ್ನು ಒತ್ತಿ ತುಂಬಲಾಗಿದೆ.","sw.ex.balloon":"ಹವಾಮಾನ ಬಲೂನ್ ತುಂಬಾ ಎತ್ತರಕ್ಕೆ ಏರುತ್ತದೆ, ಅಲ್ಲಿ ಗಾಳಿ ತೆಳುವಾಗಿ ತಣ್ಣಗಿರುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: {n} ಮೋಲ್ ಅನಿಲ (ಮೋಲ್: ಕಣಗಳ ಒಂದು ನಿಗದಿತ, ಬಹಳ ದೊಡ್ಡ ಕಟ್ಟು) {V} L ನಲ್ಲಿ, {T} °C ನಲ್ಲಿ.","sw.idea":"ಅನಿಲದ ಕಣಗಳು ವೇಗವಾಗಿ ಓಡಾಡಿ ಗೋಡೆಗಳಿಗೆ ಬಡಿಯುತ್ತವೆ; ಆ ಎಲ್ಲಾ ಬಡಿತಗಳೇ <b>ಒತ್ತಡ</b>. ಹೆಚ್ಚು ಕಣಗಳು, ಅಥವಾ ಬಿಸಿಯಾದ (ವೇಗದ) ಕಣಗಳು ಹೆಚ್ಚು ತಳ್ಳುತ್ತವೆ. ದೊಡ್ಡ ಜಾಗದಲ್ಲಿ ಬಡಿತಗಳು ಹರಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಒತ್ತಡ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.kelvin":"ಮೊದಲು <b>ಕೆಲ್ವಿನ್</b> ಗೆ ಬದಲಿಸಿ, ಸಾಧ್ಯವಿರುವ ಅತ್ಯಂತ ತಣ್ಣನೆಯ ಬಿಂದುವಿನಿಂದ ಶುರುವಾಗುವ ತಾಪಮಾನದ ಮಾಪಕ: {T} + 273 = {K} K.","sw.presPct":"ಒತ್ತಡ = ಮೋಲ್ × 8.314 × ಕೆಲ್ವಿನ್ ÷ ಲೀಟರ್: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (ಕಿಲೋಪಾಸ್ಕಲ್). ಇದು ನಮ್ಮ ಸುತ್ತಲಿನ ಗಾಳಿಯ ಒತ್ತಡದ (101.3 kPa) {pct}%.","sw.presTimes":"ಒತ್ತಡ = ಮೋಲ್ × 8.314 × ಕೆಲ್ವಿನ್ ÷ ಲೀಟರ್: {n} × 8.314 × {K} ÷ {V} = <b>{P} kPa</b> (ಕಿಲೋಪಾಸ್ಕಲ್). ಇದು ನಮ್ಮ ಸುತ್ತಲಿನ ಗಾಳಿಯ ಒತ್ತಡದ (101.3 kPa) {f} ಪಟ್ಟು.","sw.burst.tyre":"ಯಾವ ನಿಜವಾದ ಟೈರ್ ಕೂಡ ಅಷ್ಟು ಒತ್ತಡ ತಡೆಯಲಾರದು: ಅದು ಸಿಡಿಯುತ್ತದೆ.","sw.burst.cylinder":"ಯಾವ ನಿಜವಾದ ಅನಿಲ ಸಿಲಿಂಡರ್ ಕೂಡ ಅಷ್ಟು ಒತ್ತಡ ತಡೆಯಲಾರದು: ಅದು ಸಿಡಿಯುತ್ತದೆ.","sw.burst.scuba":"ಯಾವ ನಿಜವಾದ ಮುಳುಗು ಟ್ಯಾಂಕ್ ಕೂಡ ಅಷ್ಟು ಒತ್ತಡ ತಡೆಯಲಾರದು: ಅದು ಸಿಡಿಯುತ್ತದೆ.","sw.burst.balloon":"ಯಾವ ನಿಜವಾದ ಬಲೂನ್ ಕೂಡ ಅಷ್ಟು ಒತ್ತಡ ತಡೆಯಲಾರದು: ಅದು ಸಿಡಿಯುತ್ತದೆ.","sw.burst.other":"ಯಾವ ನಿಜವಾದ ಪಾತ್ರೆ ಕೂಡ ಅಷ್ಟು ಒತ್ತಡ ತಡೆಯಲಾರದು: ಅದು ಸಿಡಿಯುತ್ತದೆ.","sw.flat":"ಅದು ಹೊರಗಿನ ಗಾಳಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಟೈರ್ ಅಪ್ಪಚ್ಚಿಯಾಗಿ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ.","sw.gauge":"ಟೈರ್ ಗೇಜ್ ಹೊರಗಿನ ಗಾಳಿಗಿಂತ ಹೆಚ್ಚಿರುವುದನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ: {P} − 101.3 ≈ <b>{g} kPa</b>.","sw.swell":"ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ ಇದೇ ಅನಿಲ {V0} L ಮಾತ್ರ ತುಂಬುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಲೂನ್ ಏರಿದಂತೆ ಸಿಡಿಯುವವರೆಗೆ ಉಬ್ಬುತ್ತದೆ.","sw.squeeze":"ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ ಈ ಅನಿಲ {V0} L ತುಂಬುತ್ತದೆ, {V} L ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಅದು ಬಿಗಿಯಾಗಿ ಒತ್ತಲ್ಪಟ್ಟಿದೆ: ನಿಜವಾದ ಹವಾಮಾನ ಬಲೂನ್ ಹೀಗೆ ವರ್ತಿಸುವುದಿಲ್ಲ.","sw.scuba":"ಹೆಚ್ಚಿನ ಒತ್ತಡದಿಂದ ಸಣ್ಣ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬಹಳ ಗಾಳಿ ಹಿಡಿಸುತ್ತದೆ. ಅದನ್ನು ಬಿಸಿಲಿನಲ್ಲಿ ಬಿಟ್ಟರೆ ಒತ್ತಡ ಏರುತ್ತದೆ.","sw.hot":"ಬಿಸಿಯಾದ ಸಿಲಿಂಡರ್ ಹೆಚ್ಚು ತಳ್ಳುತ್ತದೆ, ಅದಕ್ಕೇ ಅದನ್ನು ಬಿಸಿಲಿನಿಂದ ದೂರ ಇಡಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನ ಹೆಚ್ಚಿಸಿ ಕಣಗಳು ವೇಗಗೊಳ್ಳುವುದನ್ನು ಮತ್ತು ಒತ್ತಡ ಏರುವುದನ್ನು ನೋಡಿ.",
  "gb.g1":"ನೈಜ ಅನಿಲಗಳು: ಹೆಚ್ಚಿನ ಒತ್ತಡದಲ್ಲಿ ಅಣುಗಳ ಸ್ವಂತ ಗಾತ್ರ ಮುಖ್ಯ, ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಅವುಗಳ ಆಕರ್ಷಣೆ ಅವನ್ನು ಹತ್ತಿರ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ Z = P·V ÷ (n·R·T) ಇನ್ನು 1 ಅಲ್ಲ. ಹೆಚ್ಚಿನ ತಾಪ ಮತ್ತು ಕಡಿಮೆ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲಗಳು ಆದರ್ಶವಾಗಿ ವರ್ತಿಸುತ್ತವೆ; ಸುಲಭವಾಗಿ ದ್ರವೀಕರಿಸುವ ಅನಿಲಗಳು (CO₂, NH₃) ಹೆಚ್ಚು ವಿಚಲಿಸುತ್ತವೆ.",
  "gb.gq":"1 ಮೋಲ್ CO₂ ಅನ್ನು 300 K ನಲ್ಲಿ {V} L ಗೆ ಒತ್ತಲಾಗಿದೆ; ಅಳೆದ ಒತ್ತಡ {P} kPa. ಆದರ್ಶ ಅನಿಲ ನಿಯಮ ಯಾವ ಒತ್ತಡ ಊಹಿಸುತ್ತದೆ, Z = ನೈಜ ಒತ್ತಡ ÷ ಆದರ್ಶ ಒತ್ತಡ ಎಷ್ಟು?",
  "gb.gs":"Z < 1: ಅಣುಗಳ ನಡುವಿನ ಆಕರ್ಷಣೆ ಒತ್ತಡ ಇಳಿಸುತ್ತದೆ",
  "name":"ಆದರ್ಶ ಅನಿಲ ನಿಯಮ",
  "fsub":"P kPa ನಲ್ಲಿ, V L ನಲ್ಲಿ, T ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ (°C + 273), n ಮೋಲ್‌ಗಳಲ್ಲಿ; R = 8.314 kPa·L/(ಮೋಲ್·K)",
  "idea":"ಅನಿಲದ ಒತ್ತಡ, ಗಾತ್ರ, ತಾಪ ಮತ್ತು ಪ್ರಮಾಣ ಒಂದಕ್ಕೊಂದು ಸಂಬಂಧಿಸಿವೆ: PV = n·R·T. ಹೆಚ್ಚು ಕಣಗಳು ಅಥವಾ ವೇಗದ (ಬಿಸಿ) ಕಣಗಳು ಗೋಡೆಗಳಿಗೆ ಹೆಚ್ಚು ಬಾರಿ, ಹೆಚ್ಚು ಬಲವಾಗಿ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತವೆ.",
  "p.n":"ಅನಿಲದ ಪ್ರಮಾಣ n (ಮೋಲ್)","p.V":"ಗಾತ್ರ V","p.T":"ತಾಪ T",
  "ex.tyre":"🚗 ಕಾರಿನ ಟೈರ್ ಒತ್ತಡ","ex.cylinder":"🛢️ ಅಡುಗೆ ಅನಿಲ (ಎಲ್‌ಪಿಜಿ) ಸಿಲಿಂಡರ್","ex.scuba":"🤿 ಸ್ಕೂಬಾ ಡೈವಿಂಗ್ ಟ್ಯಾಂಕ್","ex.balloon":"🎈 ಎತ್ತರದಲ್ಲಿ ಹವಾಮಾನ ಬಲೂನ್",
  "u.mol":"ಮೋಲ್",
  "v.P":"ಒತ್ತಡ P = n·R·T ÷ V","v.R":"ಅನಿಲ ಸ್ಥಿರಾಂಕ R","v.atm":"ಸಮುದ್ರ ಮಟ್ಟದ ಗಾಳಿಯ ಒತ್ತಡಕ್ಕೆ ಹೋಲಿಸಿದರೆ","v.g":"ಟೈರ್ ಗೇಜ್ ಓದು (P − 101.3)","v.V0":"ಅದೇ ಅನಿಲ ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ (15 °C, 101.3 kPa)",
  "t1":"ಕೆಲ್ವಿನ್‌ಗೆ ಬದಲಿಸಿ: {T} °C = {K} K. ನಂತರ P = {n} × 8.314 × {K} ÷ {V} = {P} kPa.",
  "t2":"ಇದು ಸಮುದ್ರ ಮಟ್ಟದ ಗಾಳಿಯ ಒತ್ತಡದ (101.3 kPa) {f} ಪಟ್ಟು. ಹೆಚ್ಚು ಮೋಲ್‌ಗಳು ಅಥವಾ ಬಿಸಿ ಅನಿಲ ಹೆಚ್ಚು ತಳ್ಳುತ್ತದೆ; ದೊಡ್ಡ ಗಾತ್ರ ಡಿಕ್ಕಿಗಳನ್ನು ಹರಡುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: n ಮತ್ತು T ಎರಡೂ ಇಮ್ಮಡಿಯಾದರೆ P ಏನಾಗುತ್ತದೆ? (4 ಪಟ್ಟು.) V ಮಾತ್ರ ಇಮ್ಮಡಿಯಾದರೆ? (P ಅರ್ಧ.)",
  "t4.tyre":"ಟೈರ್ ಗೇಜ್ ಹೊರಗಿನ ಗಾಳಿಗಿಂತ ಹೆಚ್ಚಿನ ಒತ್ತಡವನ್ನು ತೋರಿಸುತ್ತದೆ: ಇಲ್ಲಿ ಸುಮಾರು {g} kPa. ಗಾಳಿ ತುಂಬಿದಾಗ ಮೋಲ್‌ಗಳು ಹೆಚ್ಚುತ್ತವೆ, ಆದ್ದರಿಂದ ಗಾತ್ರ ಹೆಚ್ಚು ಬದಲಾಗದೆ P ಏರುತ್ತದೆ.",
  "t4.cylinder":"ಎಲ್‌ಪಿಜಿ ಹೆಚ್ಚಾಗಿ ದ್ರವವಾಗಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತದೆ; ಅದರ ಮೇಲಿನ ಅನಿಲ ಸುಮಾರು {P} kPa ಒತ್ತಡ ನೀಡುತ್ತದೆ. ಸಿಲಿಂಡರ್ ಅನ್ನು ನೇರವಾಗಿ, ಬಿಸಿಲು ಮತ್ತು ಬೆಂಕಿಯಿಂದ ದೂರ ಇಡಿ: ಬಿಸಿ ಅನಿಲ ಹೆಚ್ಚು ತಳ್ಳುತ್ತದೆ.",
  "t4.scuba":"ತುಂಬಿದ ಟ್ಯಾಂಕ್ ಗಾಳಿಯ ಒತ್ತಡದ ಸುಮಾರು {f} ಪಟ್ಟು ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಣ್ಣ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬಹಳ ಗಾಳಿ ಹಿಡಿಯುತ್ತದೆ. ಬಿಸಿಲಿನಲ್ಲಿಟ್ಟ ಟ್ಯಾಂಕ್‌ನ ಒತ್ತಡ ಏರುತ್ತದೆ.",
  "t4.balloon":"ಎತ್ತರದಲ್ಲಿ ಗಾಳಿ ವಿರಳ ಮತ್ತು ತಣ್ಣಗಿರುತ್ತದೆ. ಹೀಲಿಯಂ {V} L ಗೆ ಹಿಗ್ಗುತ್ತದೆ; ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ ಅದೇ ಅನಿಲ {V0} L ಮಾತ್ರ ಆಕ್ರಮಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಲೂನ್ ಒಡೆಯುವವರೆಗೂ ದೊಡ್ಡದಾಗುತ್ತದೆ.",
  "c.p":"ಒತ್ತಡ","c.liq":"ದ್ರವ","c.atm":"≈ ಸಮುದ್ರ ಮಟ್ಟದ ಗಾಳಿಯ ಒತ್ತಡದ {f} ಪಟ್ಟು",
  "und.n":"P = {P} kPa → n = {n} ಮೋಲ್","und.V":"P = {P} kPa → V = {V} L","und.T":"P = {P} kPa → T = {T} °C",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {n} ಮೋಲ್ ಅನಿಲ {T} °C ನಲ್ಲಿ {V} L ಗಾತ್ರ ತುಂಬುತ್ತದೆ. ಅದು ಎಷ್ಟು ಒತ್ತಡ ನೀಡುತ್ತದೆ?",
  "q2":"ಒಂದು ಕಾರಿನ ಟೈರ್‌ನಲ್ಲಿ {T} °C ನಲ್ಲಿ {V} L ಗಾಳಿ ಇದೆ. ಅದರ ನಿರಪೇಕ್ಷ ಒತ್ತಡ {P} kPa. ಒಳಗೆ ಎಷ್ಟು ಮೋಲ್ ಗಾಳಿ ಇದೆ?",
  "q3":"ಒಂದು ಹವಾಮಾನ ಬಲೂನಿನಲ್ಲಿ {n} ಮೋಲ್ ಹೀಲಿಯಂ ಇದೆ. ಎತ್ತರದಲ್ಲಿ ಗಾಳಿಯ ಒತ್ತಡ {P} kPa, ತಾಪ {T} °C. ಬಲೂನಿನ ಗಾತ್ರ ಎಷ್ಟು?",
  "q4":"ಮುಚ್ಚಿದ {V} L ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ {n} ಮೋಲ್ ಅನಿಲ {P} kPa ಒತ್ತಡದಲ್ಲಿದೆ. ಅನಿಲದ ತಾಪ ಎಷ್ಟು?",
  "sK":"ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ: T = {T} + 273 = {K} K","sC":"ಮತ್ತೆ ಸೆಲ್ಸಿಯಸ್‌ಗೆ: {K} − 273 = {C} °C","a.n":"n ≈ {n} ಮೋಲ್",
  "t5":"ಅನಿಲವನ್ನು ಸಂಪೀಡಿಸುವಲ್ಲಿ ಕೆಲಸ: ಸ್ಥಿರ ಒತ್ತಡದಲ್ಲಿ W = PΔV, ಆದ್ದರಿಂದ {P} kPa ನಲ್ಲಿ ಈ ಅನಿಲವನ್ನು 1 L ಒತ್ತಲು {P} J ಬೇಕು (kPa × L = J). ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ನಿಧಾನವಾಗಿ, W = n·R·T ln(V₁/V₂): ಗಾತ್ರವನ್ನು ಅರ್ಧ ಮಾಡಲು {Wi} J ಬೇಕು.","q5":"ಸ್ಥಿರ {P} kPa ನಲ್ಲಿರುವ ಅನಿಲವನ್ನು {V1} L ನಿಂದ {V2} L ಗೆ ಸಂಪೀಡಿಸಲಾಗಿದೆ. ಅದರ ಮೇಲೆ ಎಷ್ಟು ಕೆಲಸ ಮಾಡಲಾಗಿದೆ?","s5":"1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J.","q6":"{T} K ನಲ್ಲಿ {n} ಮೋಲ್ ಆದರ್ಶ ಅನಿಲವನ್ನು ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ನಿಧಾನವಾಗಿ ಅರ್ಧ ಗಾತ್ರಕ್ಕೆ ಸಂಪೀಡಿಸಲಾಗಿದೆ. ಅದರ ಮೇಲೆ ಎಷ್ಟು ಕೆಲಸ ಮಾಡಲಾಗಿದೆ (R = 8.314 J/(ಮೋಲ್·K))?"
 }
},
kw:{
  en:{law:["ideal gas","pv=nrt","pv = nrt","nrt","gas constant","8.314","moles of gas","mol of gas","moles of air","mol of air"],
    ex:{tyre:["car tyre","car tire","tyre pressure","tire pressure","tyre gauge"],cylinder:["lpg","gas cylinder","cylinder"],scuba:["scuba tank","scuba","diving tank","air tank"],balloon:["weather balloon","helium","radiosonde"]},
    param:{n:["moles","amount"],V:["volume"]},
    temp:["celsius","centigrade"],molw:["mol"],litre:["litro"]},
  es:{law:["gas ideal","gases ideales","pv=nrt","constante de los gases","moles de gas","mol de gas","moles de aire"],
    ex:{tyre:["llanta de auto","presión de la llanta","neumático del auto"],cylinder:["gas lp","cilindro de gas","tanque de gas","bombona","cilindro"],scuba:["tanque de buceo","botella de buceo","buceo"],balloon:["globo meteorológico","globo sonda","helio"]},
    param:{n:["moles","cantidad"],V:["volumen"]},
    temp:["grados celsius"],molw:["mol"],litre:["litro"]},
  hi:{law:["आदर्श गैस","गैस नियतांक","मोल गैस","मोल हवा"],
    ex:{tyre:["कार के टायर","टायर का दाब","टायर में"],cylinder:["एलपीजी","सिलेंडर","रसोई गैस"],scuba:["स्कूबा","गोताखोरी टैंक","टैंक"],balloon:["मौसम गुब्बारा","मौसम गुब्बारे","हीलियम"]},
    param:{n:["मोल"],V:["आयतन"]},
    temp:["सेल्सियस"],molw:["मोल"],litre:["लीटर"]},
  te:{law:["ఆదర్శ వాయు","వాయు స్థిరాంకం","మోల్ వాయువు","మోల్ గాలి"],
    ex:{tyre:["కారు టైరు","టైరు పీడనం","టైరులో"],cylinder:["ఎల్‌పీజీ","ఎల్పీజీ","సిలిండర్","వంట గ్యాస్"],scuba:["స్కూబా","డైవింగ్ ట్యాంక్","ట్యాంక్"],balloon:["వాతావరణ బెలూన్","హీలియం"]},
    param:{n:["మోల్"],V:["ఘనపరిమాణం"]},
    temp:["సెల్సియస్"],molw:["మోల్"],litre:["లీటర్"]},
  ta:{law:["நல்லியல்பு வாயு","இலட்சிய வாயு","வாயு மாறிலி","மோல் வாயு","மோல் காற்று"],
    ex:{tyre:["கார் டயர்","டயர் அழுத்தம்","டயரில்"],cylinder:["எல்பிஜி","சிலிண்டர்","சமையல் எரிவாயு"],scuba:["ஸ்கூபா","காற்றுக் கலன்","கலன்"],balloon:["வானிலை பலூன்","ஹீலியம்"]},
    param:{n:["மோல்"],V:["கனஅளவு"]},
    temp:["செல்சியஸ்"],molw:["மோல்"],litre:["லிட்டர்"]},
  kn:{law:["ಆದರ್ಶ ಅನಿಲ","ಅನಿಲ ಸ್ಥಿರಾಂಕ","ಮೋಲ್ ಅನಿಲ","ಮೋಲ್ ಗಾಳಿ"],
    ex:{tyre:["ಕಾರಿನ ಟೈರ್","ಟೈರ್ ಒತ್ತಡ","ಟೈರ್‌ನಲ್ಲಿ"],cylinder:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಸಿಲಿಂಡರ್","ಅಡುಗೆ ಅನಿಲ"],scuba:["ಸ್ಕೂಬಾ","ಡೈವಿಂಗ್ ಟ್ಯಾಂಕ್","ಟ್ಯಾಂಕ್"],balloon:["ಹವಾಮಾನ ಬಲೂನ್","ಹೀಲಿಯಂ"]},
    param:{n:["ಮೋಲ್"],V:["ಗಾತ್ರ"]},
    temp:["ಸೆಲ್ಸಿಯಸ್"],molw:["ಮೋಲ್"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
