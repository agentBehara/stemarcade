// Charles's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='charles', tx=TB.tr(ID);
const ZK=273; // 0 °C = 273 K (school value)
// the text right after a number in the prompt ("25 °C", "300 K", "3 लीटर")
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:2, short:"V₁/T₁ = V₂/T₂",
hint:["volume"],
route:[{re:'°\\s*c\\b|℃|kelvin|celsius|\\d\\s*k\\b', kw:'temp', s:3}],
formula:'V₁ ÷ T₁ = V₂ ÷ T₂',
params:{ V1:{l:'p.V1',u:'L',min:0.1,max:3000,step:0.1,kind:'volume'}, T1:{l:'p.T1',u:'°C',min:-100,max:300,step:1}, T2:{l:'p.T2',u:'°C',min:-100,max:300,step:1} },
examples:[
  {id:'balloon',set:{V1:1000,T1:20,T2:100},obj:'balloon'},
  {id:'freezer',set:{V1:3,T1:25,T2:-18},obj:'freezer'},
  {id:'tyre',set:{V1:30,T1:25,T2:60},obj:'tyre'},
  {id:'bread',set:{V1:0.5,T1:30,T2:90},obj:'bread'}
],
calc(p){ const K1=p.T1+ZK, K2=p.T2+ZK, V2=p.V1*K2/K1; return {K1,K2,V2,k:p.V1/K1,f:V2/p.V1,P2:320*K2/K1}; },
vals(p,r,ex){ const v=[['V₁',fmt(p.V1)+' L'],['T₁',fmt(p.T1)+' °C = '+fmt(r.K1)+' K'],['T₂',fmt(p.T2)+' °C = '+fmt(r.K2)+' K'],['V₂ = V₁ × T₂ ÷ T₁',fmt(r.V2)+' L'],[tx('v.k'),fmt(r.k,4)+' L/K'],[tx('v.f'),'× '+fmt(r.f,3)]];
  if(ex.id==='tyre') v.push([tx('v.p'),'320 → '+fmt(r.P2)+' kPa']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const V1=fmt(p.V1), T1=fmt(p.T1), T2=fmt(p.T2), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={V1,T1,T2,K1:fmt(r.K1),K2:fmt(r.K2),V2:fmt(r.V2),f:fmt(r.f,3),P2:fmt(r.P2)};
  out.push(S('ex.'+ex.id,o));
  out.push(S('law'));
  out.push(S('kelvin',o));
  out.push(S('newV',o)+' '+S(r.f>1.0005?'warm':r.f<0.9995?'cold':'same',o));
  if(ex.id==='tyre') out.push(S('tyre',o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{T1:fmt(p.T1),K1:fmt(r.K1),T2:fmt(p.T2),K2:fmt(r.K2)}),
  tx(r.f>1.0005?'t2e':r.f<0.9995?'t2s':'t2n',{V1:fmt(p.V1),K1:fmt(r.K1),K2:fmt(r.K2),V2:fmt(r.V2),f:fmt(r.f,3)}),
  tx('t3'),tx('t4.'+ex.id,{P:fmt(r.P2)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const cyc=6, ph=(t%cyc)/cyc, s=ph<0.4?ph/0.4:ph<0.6?1:ph<0.9?1-(ph-0.6)/0.3:0, e=s*s*(3-2*s);
  const T=p.T1+(p.T2-p.T1)*e, K=T+ZK, V=r.k*K, vmax=Math.max(p.V1,r.V2), sz=Math.cbrt(V/vmax);
  const cx=330, cy=260, spd=Math.sqrt(K/300);
  const dots=(x0,y0,R,col)=>{ c.fillStyle=col; for(let k=0;k<22;k++){ const a=k*2.4+t*1.6*spd*(0.7+(k%5)*0.12), q=R*(0.25+0.6*((k*37%10)/10)); c.beginPath(); c.arc(x0+Math.cos(a)*q,y0+Math.sin(a*1.3)*q*0.9,4,0,7); c.fill(); } };
  let vy=cy+170;
  if(ex.obj==='balloon'){
    // fixed envelope; the parcel of air inside grows and the extra air leaves through the open mouth
    const by=cy-60; c.fillStyle='#e85d4a'; c.beginPath(); c.ellipse(cx,by,130,150,0,0,7); c.fill();
    c.fillStyle='#ffd166'; for(let k=-1;k<=1;k+=2){ c.beginPath(); c.ellipse(cx+k*65,by,24,146,0,0,7); c.fill(); }
    c.fillStyle='#8d6e63'; c.fillRect(cx-30,cy+110,60,36); c.strokeStyle='#5d4037'; c.lineWidth=2; c.beginPath(); c.moveTo(cx-30,cy+110); c.lineTo(cx-45,by+140); c.moveTo(cx+30,cy+110); c.lineTo(cx+45,by+140); c.stroke();
    const fl=clamp((T+20)/140,0.15,1)*(0.8+0.2*Math.sin(t*20)); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(cx-10,cy+108); c.quadraticCurveTo(cx,cy+108-40*fl,cx+10,cy+108); c.fill();
    const R=35+80*sz; c.fillStyle='rgba(255,255,255,0.28)'; c.strokeStyle='#fff'; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.arc(cx,by,R,0,7); c.fill(); c.stroke(); c.setLineDash([]);
    dots(cx,by,R,'#3b2f8f'); vy=cy+215;
  } else if(ex.obj==='freezer'){
    c.fillStyle='#dfe9f3'; c.fillRect(cx-170,cy-160,340,330); c.fillStyle=T<0?'#a8d8ff':'#d6ecff'; c.fillRect(cx-150,cy-140,300,290);
    c.strokeStyle='#90a4ae'; c.lineWidth=4; c.strokeRect(cx-170,cy-160,340,330);
    c.fillStyle='#fff'; for(let k=0;k<12;k++){ c.fillRect(cx-150+k*25,cy-140,12,6+4*(k%3)); }
    const R=30+85*sz; c.fillStyle='#ff5f78'; c.beginPath(); c.arc(cx,cy-20,R,0,7); c.fill(); c.strokeStyle='#c2185b'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy-20+R); c.quadraticCurveTo(cx+15,cy+R+10,cx,cy+150); c.stroke();
    dots(cx,cy-20,R,'#fff'); vy=cy+220;
  } else if(ex.obj==='tyre'){
    if(T>35){ c.fillStyle='#ffc94d'; c.beginPath(); c.arc(530,150,26+5*Math.sin(t*3),0,7); c.fill(); }
    c.fillStyle='#555'; c.fillRect(100,cy+125,460,8);
    c.fillStyle='#222'; c.beginPath(); c.arc(cx,cy,125,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(cx,cy,62,0,7); c.fill();
    c.fillStyle='#616161'; for(let k=0;k<5;k++){ const a=k*1.2566+t*0.3; c.beginPath(); c.arc(cx+Math.cos(a)*45,cy+Math.sin(a)*45,9,0,7); c.fill(); }
    const R=45+75*sz; c.strokeStyle=THEME.gold; c.setLineDash([8,6]); c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
    dots(cx,cy,R,THEME.vel);
    label(c,tx('c.free'),cx,cy-R-18,THEME.gold,14);
    label(c,'P ≈ '+fmt(320*K/r.K1)+' kPa',cx,cy+238,THEME.force,17); vy=cy+170;
  } else {
    c.fillStyle='#3e2723'; c.fillRect(cx-190,cy-150,380,330); c.fillStyle='#1b1b1b'; c.fillRect(cx-170,cy-130,340,290);
    const glow=clamp((T-20)/150,0.2,1); c.fillStyle=`rgba(255,120,40,${glow})`; c.fillRect(cx-160,cy-122,320,8); c.fillRect(cx-160,cy+142,320,8);
    c.fillStyle='#9e9e9e'; c.fillRect(cx-150,cy+110,300,6);
    const bw=90+110*sz, bh=40+80*sz; c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(cx,cy+110-bh/2,bw,bh/2,0,Math.PI,0); c.lineTo(cx+bw,cy+110); c.lineTo(cx-bw,cy+110); c.fill();
    c.fillStyle='#f3d9b1'; for(let k=0;k<12;k++){ const bx=cx-bw*0.7+((k*0.618)%1)*bw*1.4, by=cy+100-((k*0.414)%1)*bh*0.7, br=(3+(k%3)*2)*(0.7+0.6*sz); c.beginPath(); c.arc(bx,by,br,0,7); c.fill(); }
    vy=cy+205;
  }
  label(c,'V = '+fmt(V)+' L',cx,vy-34,THEME.ink,19);
  label(c,'V₁ = '+fmt(p.V1)+' L  →  V₂ = '+fmt(r.V2)+' L',cx,vy,THEME.gold,17);
  // thermometer
  const tx0=60, ty0=110, th=300, fr=clamp((T+100)/400,0,1);
  c.fillStyle=THEME.panel; rr(c,tx0-14,ty0-10,28,th+30,12); c.fill(); c.fillStyle='#e53935'; c.fillRect(tx0-5,ty0+th*(1-fr),10,th*fr+8); c.beginPath(); c.arc(tx0,ty0+th+12,13,0,7); c.fill();
  label(c,'T = '+fmt(T)+' °C = '+fmt(K)+' K',tx0-10,ty0-32,THEME.force,17,'left');
  // V–T graph through absolute zero
  const gx0=630, gy0=90, gw=280, gh=290, Vm=vmax*1.2, X=T=>gx0+gw*(T+ZK)/(300+ZK), Y=v=>gy0+gh-gh*v/Vm;
  c.fillStyle=THEME.panel; rr(c,gx0-44,gy0-56,gw+64,gh+128,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; [0,100,200,300].forEach(v=>{ c.beginPath(); c.moveTo(X(v),gy0); c.lineTo(X(v),gy0+gh); c.stroke(); });
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy0+gh); c.lineTo(gx0+gw,gy0+gh); c.stroke();
  const Tlo=Math.min(p.T1,p.T2), Ttop=Math.min(300,Vm/r.k-ZK);
  c.strokeStyle=THEME.path; c.lineWidth=3; c.setLineDash([6,6]); c.beginPath(); c.moveTo(X(-ZK),Y(0)); c.lineTo(X(Tlo),Y(r.k*(Tlo+ZK))); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(X(Tlo),Y(r.k*(Tlo+ZK))); c.lineTo(X(Ttop),Y(r.k*(Ttop+ZK))); c.stroke();
  [[p.T1,p.V1,'1'],[p.T2,r.V2,'2']].forEach(([a,b,n])=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(a),Y(b),6,0,7); c.fill(); c.font='800 14px '+CF; c.textAlign='center'; c.fillText(n,X(a)+(n==='1'?-12:12),Y(b)-12); });
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(T),Y(V),8,0,7); c.fill();
  c.fillStyle=THEME.good; c.beginPath(); c.arc(X(-ZK),Y(0),6,0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [[-ZK,'−273'],[0,'0'],[100,'100'],[200,'200'],[300,'300']].forEach(([v,s])=>c.fillText(s,X(v),gy0+gh+16));
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(tx('c.temp'),gx0+gw/2,gy0+gh+38,gw+40);
  c.save(); c.translate(gx0-28,gy0+gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.vol'),0,0,gh); c.restore();
  c.fillStyle=THEME.good; c.fillText(tx('c.zero'),gx0+gw/2,gy0+gh+60,gw+40);
  c.fillStyle=THEME.ink; c.fillText(tx('c.const',{k:fmt(r.k,4)}),gx0+gw/2,gy0-30,gw+40);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{V1:fmt(p.V1),T1:fmt(p.T1),T2:fmt(p.T2)}),steps:[tx('s1a',{T1:fmt(p.T1),K1:fmt(r.K1),T2:fmt(p.T2),K2:fmt(r.K2)}),'V₂ = V₁ × T₂ ÷ T₁',`V₂ = ${fmt(p.V1)} × ${fmt(r.K2)} ÷ ${fmt(r.K1)}`],ans:`V₂ = ${fmt(r.V2)} L`};
  const V=pick([3,6,9,12]), T2=pick([-33,-3,87,127]), K2=T2+ZK;
  const q2={q:tx('q2',{V,T:T2}),steps:[tx('s2a',{T:T2,K:K2}),'V₂ = V₁ × T₂ ÷ T₁',`V₂ = ${V} × ${K2} ÷ 300`],ans:`V₂ = ${fmt(V*K2/300)} L`};
  const V1=pick([2,4,5]), f=pick([1.5,2,2.5]), K3=300*f;
  const q3={q:tx('q3',{V1,V2:fmt(V1*f)}),steps:['T₂ = T₁ × V₂ ÷ V₁',`T₂ = 300 × ${fmt(V1*f)} ÷ ${V1} = ${K3} K`,tx('s3c',{K:K3,C:K3-ZK})],ans:`T₂ = ${K3-ZK} °C`};
  const Ta=pick([7,27,47]), Tb=2*Ta, Vs=pick([10,20,30]);
  const q4={q:tx('q4',{T1:Ta,T2:Tb,V:Vs,W:2*Vs}),steps:[tx('s4a',{T1:Ta,K1:Ta+ZK,T2:Tb,K2:Tb+ZK}),`V₂ = ${Vs} × ${Tb+ZK} ÷ ${Ta+ZK}`],ans:tx('a4',{v:fmt(Vs*(Tb+ZK)/(Ta+ZK),2),w:2*Vs})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, temps=[], vols=[];
  nums.forEach(n=>{ const a=after(x,n);
    if(/^(k\b|kelvin)/.test(a)||/^(केल्विन|కెల్విన్|கெல்வின்|ಕೆಲ್ವಿನ್)/.test(a)){ temps.push(n.v-ZK); n.kind='used'; }
    else if(/^(°\s*c|℃|celsius|centigrad)/.test(a)||n.kind==='angle'||x.has(a.slice(0,14),KW.temp)){ temps.push(n.v); n.kind=n.kind||'used'; }
    else if(n.kind==='volume') vols.push(n.v*n.f/1000);
    else if(!n.kind&&(KW.litre||[]).some(w=>a.startsWith(w))){ vols.push(n.v); n.kind='used'; } });
  if(vols[0]!=null) setP('V1',vols[0]);
  if(temps.length>=2){ setP('T1',temps[0]); setP('T2',temps[1]); } else if(temps.length===1) setP('T2',temps[0]);
  if(vols[1]!=null&&temps.length<2){ const K=(x.p.T1+ZK)*vols[1]/x.p.V1; setP('T2',K-ZK,tx('und.t2',{v:fmt(vols[1]),T:fmt(K-ZK)})); } },
tests:[
  ["en","hot-air balloon: 1000 L of air heated from 20 °C to 100 °C","balloon",{"V1":1000,"T1":20,"T2":100}],
  ["en","party balloon 3 L at 25 °C put in a freezer at -18 °C","freezer",{"V1":3,"T1":25,"T2":-18}],
  ["en","car tyre with 30 L of air at 25 °C heats up to 60 °C on a hot day","tyre",{"V1":30,"T1":25,"T2":60}],
  ["en","bread dough bubble 0.5 L at 30 °C goes into the oven at 90 °C","bread",{"V1":0.5,"T1":30,"T2":90}],
  ["en","charles law 2 L of gas at 300 K warmed to 450 K","bread",{"V1":2,"T1":27,"T2":177}],
  ["es","globo aerostático: 1000 L de aire calentado de 20 °C a 100 °C","balloon",{"V1":1000,"T1":20,"T2":100}],
  ["es","globo de fiesta de 3 litros a 25 °C en el congelador a -18 °C","freezer",{"V1":3,"T1":25,"T2":-18}],
  ["hi","गर्म हवा का गुब्बारा: 1000 लीटर हवा 20 °C से 100 °C तक गरम","balloon",{"V1":1000,"T1":20,"T2":100}],
  ["hi","कार का टायर 30 L हवा, 25 डिग्री से 60 डिग्री तक गरम","tyre",{"V1":30,"T1":25,"T2":60}],
  ["te","3 లీటర్ల బెలూన్ 25 °C నుండి ఫ్రీజర్‌లో -18 °C కి","freezer",{"V1":3,"T1":25,"T2":-18}],
  ["te","వేడి గాలి బెలూన్ 1000 L గాలి 20 °C నుండి 100 °C కి","balloon",{"V1":1000,"T1":20,"T2":100}],
  ["ta","கார் டயரில் 30 L காற்று 25 °C இலிருந்து வெயிலில் 60 °C ஆகிறது","tyre",{"V1":30,"T1":25,"T2":60}],
  ["ta","ரொட்டி மாவு குமிழ் 0.5 L, 30 °C இலிருந்து அடுப்பில் 90 °C","bread",{"V1":0.5,"T1":30,"T2":90}],
  ["kn","ಬ್ರೆಡ್ ಹಿಟ್ಟಿನ ಗುಳ್ಳೆ 0.5 L, 30 °C ಇಂದ ಓವನ್‌ನಲ್ಲಿ 90 °C","bread",{"V1":0.5,"T1":30,"T2":90}],
  ["kn","ಫ್ರೀಜರ್‌ನಲ್ಲಿ 3 L ಬಲೂನ್ 25 °C ಇಂದ -18 °C","freezer",{"V1":3,"T1":25,"T2":-18}]
],
i18n:{
 en:{
  "sw.ex.balloon":"The {V1} L (litres) of air in a hot-air balloon changes from {T1} °C to {T2} °C as the burner is used.","sw.ex.freezer":"A balloon holding {V1} L (litres) of air at {T1} °C goes into a freezer at {T2} °C.","sw.ex.tyre":"The {V1} L (litres) of air in a car tyre goes from {T1} °C to {T2} °C as the day and the road change.","sw.ex.bread":"The gas bubbles in a loaf of dough ({V1} L, litres) go from {T1} °C to {T2} °C in the oven.","sw.law":"<b>Charles's law</b>: a gas expands when warmed and shrinks when cooled. Use the <b>kelvin</b> scale: kelvin = °C + 273 (0 K is the coldest possible).","sw.kelvin":"In kelvin: {T1} + 273 = {K1} K, and {T2} + 273 = {K2} K.","sw.newV":"New volume = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>.","sw.warm":"Warmer, so the gas expands to {f} times its start.","sw.cold":"Colder, so the gas shrinks to {f} × its start.","sw.same":"Same temperature, so the volume stays the same.","sw.tyre":"A real tyre can hardly stretch, so its <b>pressure</b> changes instead: about 320 → {P2} kPa (kilopascals). Check tyres when they are cold.","sw.try":"Try it: drag the new temperature and watch the dot slide along the straight line.",
  "name":"Charles's Law",
  "fsub":"same gas, same pressure; T in kelvin (K = °C + 273)",
  "idea":"At constant pressure, the volume of a fixed amount of gas is proportional to its kelvin temperature.",
  "p.V1":"start volume V₁","p.T1":"start temperature T₁","p.T2":"new temperature T₂",
  "ex.balloon":"🎈 Hot-air balloon","ex.freezer":"🧊 Balloon in a freezer","ex.tyre":"🚗 Car tyre on a hot day","ex.bread":"🍞 Bread rising in the oven",
  "v.k":"V ÷ T (stays the same)","v.f":"volume change","v.p":"tyre pressure if it cannot stretch",
  "t1":"First change to kelvin: {T1} °C = {K1} K and {T2} °C = {K2} K.",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: the gas expands to {f} times its start.",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: the gas shrinks to {f} of its start.",
  "t2n":"Same temperature, so the volume stays {V2} L.",
  "t3":"Ask: if you double the °C, does the volume double? No: only doubling the kelvin temperature doubles the volume. The line on the graph points to −273 °C (0 K).",
  "t4.balloon":"The burner heats the air: it expands, some flows out of the open bottom, so the balloon holds less air, gets lighter and rises.",
  "t4.freezer":"A balloon taken out of a freezer looks soft and wrinkled; as it warms up it fills out again.",
  "t4.tyre":"A tyre can hardly stretch, so its pressure rises instead: about 320 → {P} kPa here. Check tyre pressure when the tyres are cold.",
  "t4.bread":"In the oven the gas bubbles in the dough expand (and water turns to steam), so the loaf rises before the crust sets.",
  "c.free":"gas, if free to expand","c.temp":"temperature T (°C) →","c.vol":"volume V →","c.zero":"● 0 K = −273 °C (absolute zero)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"On the board: {V1} L of gas at {T1} °C is heated or cooled to {T2} °C at the same pressure. What is its new volume?",
  "s1a":"Change to kelvin: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"A balloon holds {V} L of air at 27 °C. It is moved to a place at {T} °C. What is its new volume (same pressure)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"A gas fills {V1} L at 27 °C. At what temperature will it fill {V2} L at the same pressure?",
  "s3c":"Back to Celsius: {K} − 273 = {C} °C",
  "q4":"A student heats {V} L of gas from {T1} °C to {T2} °C and says: \"the temperature doubled, so the volume is {W} L.\" What is the real volume?",
  "s4a":"Use kelvin: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, not {w} L"
 },
 es:{
  "sw.ex.balloon":"Los {V1} L (litros) de aire de un globo aerostático pasan de {T1} °C a {T2} °C al usar el quemador.","sw.ex.freezer":"Un globo con {V1} L (litros) de aire a {T1} °C entra en un congelador a {T2} °C.","sw.ex.tyre":"Los {V1} L (litros) de aire de una llanta de coche pasan de {T1} °C a {T2} °C según cambian el día y la carretera.","sw.ex.bread":"Las burbujas de gas de una masa de pan ({V1} L, litros) pasan de {T1} °C a {T2} °C en el horno.","sw.law":"<b>Ley de Charles</b>: un gas se expande al calentarse y se encoge al enfriarse. Usa la escala <b>kelvin</b>: kelvin = °C + 273 (0 K es lo más frío posible).","sw.kelvin":"En kelvin: {T1} + 273 = {K1} K, y {T2} + 273 = {K2} K.","sw.newV":"Volumen nuevo = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>.","sw.warm":"Más caliente, así que el gas se expande a {f} veces su volumen inicial.","sw.cold":"Más frío, así que el gas se encoge a {f} × su volumen inicial.","sw.same":"Misma temperatura, así que el volumen no cambia.","sw.tyre":"Una llanta real casi no se estira, así que lo que cambia es su <b>presión</b>: de unos 320 → {P2} kPa (kilopascales). Revisa las llantas cuando estén frías.","sw.try":"Pruébalo: arrastra la temperatura nueva y mira cómo el punto se desliza por la línea recta.",
  "name":"Ley de Charles",
  "fsub":"mismo gas, misma presión; T en kelvin (K = °C + 273)",
  "idea":"A presión constante, el volumen de una cantidad fija de gas es proporcional a su temperatura en kelvin.",
  "p.V1":"volumen inicial V₁","p.T1":"temperatura inicial T₁","p.T2":"temperatura nueva T₂",
  "ex.balloon":"🎈 Globo aerostático","ex.freezer":"🧊 Globo en el congelador","ex.tyre":"🚗 Llanta de auto en un día caluroso","ex.bread":"🍞 Pan que sube en el horno",
  "v.k":"V ÷ T (no cambia)","v.f":"cambio de volumen","v.p":"presión de la llanta si no se estira",
  "t1":"Primero pasa a kelvin: {T1} °C = {K1} K y {T2} °C = {K2} K.",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: el gas se expande a {f} veces su volumen inicial.",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: el gas se contrae a {f} de su volumen inicial.",
  "t2n":"La temperatura no cambia, así que el volumen sigue en {V2} L.",
  "t3":"Pregunta: si duplicas los °C, ¿se duplica el volumen? No: solo al duplicar la temperatura en kelvin se duplica el volumen. La recta del gráfico apunta a −273 °C (0 K).",
  "t4.balloon":"El quemador calienta el aire: se expande, una parte sale por la boca abierta, el globo guarda menos aire, pesa menos y sube.",
  "t4.freezer":"Un globo recién sacado del congelador se ve blando y arrugado; al calentarse vuelve a inflarse.",
  "t4.tyre":"Una llanta casi no se estira, así que sube su presión: unos 320 → {P} kPa aquí. Revisa la presión con las llantas frías.",
  "t4.bread":"En el horno las burbujas de gas de la masa se expanden (y el agua se vuelve vapor), así que el pan sube antes de que se forme la corteza.",
  "c.free":"gas, si pudiera expandirse","c.temp":"temperatura T (°C) →","c.vol":"volumen V →","c.zero":"● 0 K = −273 °C (cero absoluto)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"En la pizarra: {V1} L de gas a {T1} °C se calientan o enfrían hasta {T2} °C a la misma presión. ¿Cuál es su nuevo volumen?",
  "s1a":"Pasa a kelvin: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"Un globo tiene {V} L de aire a 27 °C. Se lleva a un lugar a {T} °C. ¿Cuál es su nuevo volumen (misma presión)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"Un gas ocupa {V1} L a 27 °C. ¿A qué temperatura ocupará {V2} L a la misma presión?",
  "s3c":"De vuelta a Celsius: {K} − 273 = {C} °C",
  "q4":"Un estudiante calienta {V} L de gas de {T1} °C a {T2} °C y dice: \"la temperatura se duplicó, así que el volumen es {W} L\". ¿Cuál es el volumen real?",
  "s4a":"Usa kelvin: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, no {w} L"
 },
 hi:{
  "sw.ex.balloon":"गरम हवा के गुब्बारे की {V1} L (लीटर) हवा बर्नर चलाने से {T1} °C से {T2} °C हो जाती है।","sw.ex.freezer":"{T1} °C पर {V1} L (लीटर) हवा वाला एक गुब्बारा {T2} °C वाले फ़्रीज़र में जाता है।","sw.ex.tyre":"कार के टायर की {V1} L (लीटर) हवा दिन और सड़क बदलने पर {T1} °C से {T2} °C हो जाती है।","sw.ex.bread":"गुँधे आटे के गैस बुलबुले ({V1} L, लीटर) ओवन में {T1} °C से {T2} °C हो जाते हैं।","sw.law":"<b>चार्ल्स का नियम</b>: गैस गरम करने पर फैलती है और ठंडी करने पर सिकुड़ती है। <b>केल्विन</b> पैमाना इस्तेमाल कीजिए: केल्विन = °C + 273 (0 K सबसे ठंडा संभव ताप है)।","sw.kelvin":"केल्विन में: {T1} + 273 = {K1} K, और {T2} + 273 = {K2} K।","sw.newV":"नया आयतन = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>।","sw.warm":"ज़्यादा गरम, इसलिए गैस फैलकर शुरुआत की {f} गुना हो जाती है।","sw.cold":"ज़्यादा ठंडी, इसलिए गैस सिकुड़कर शुरुआत की {f} × रह जाती है।","sw.same":"ताप वही, इसलिए आयतन भी वही रहता है।","sw.tyre":"असली टायर मुश्किल से फैलता है, इसलिए उसका <b>दाब</b> बदलता है: लगभग 320 → {P2} kPa (किलोपास्कल)। टायर ठंडे हों तब जाँचिए।","sw.try":"करके देखिए: नया ताप खींचिए और बिंदु को सीधी रेखा पर खिसकते देखिए।",
  "name":"चार्ल्स का नियम",
  "fsub":"वही गैस, वही दाब; T केल्विन में (K = °C + 273)",
  "idea":"स्थिर दाब पर किसी निश्चित मात्रा की गैस का आयतन उसके केल्विन ताप के समानुपाती होता है।",
  "p.V1":"प्रारंभिक आयतन V₁","p.T1":"प्रारंभिक ताप T₁","p.T2":"नया ताप T₂",
  "ex.balloon":"🎈 गर्म हवा का गुब्बारा","ex.freezer":"🧊 फ्रीज़र में गुब्बारा","ex.tyre":"🚗 गर्म दिन में कार का टायर","ex.bread":"🍞 ओवन में फूलती ब्रेड",
  "v.k":"V ÷ T (स्थिर रहता है)","v.f":"आयतन में परिवर्तन","v.p":"टायर का दाब, अगर वह न फैले",
  "t1":"पहले केल्विन में बदलिए: {T1} °C = {K1} K और {T2} °C = {K2} K।",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: गैस फैलकर प्रारंभिक आयतन की {f} गुना हो जाती है।",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: गैस सिकुड़कर प्रारंभिक आयतन का {f} गुना रह जाती है।",
  "t2n":"ताप वही है, इसलिए आयतन {V2} L ही रहता है।",
  "t3":"पूछिए: °C दोगुना करने पर क्या आयतन दोगुना होगा? नहीं: केवल केल्विन ताप दोगुना करने पर आयतन दोगुना होता है। ग्राफ़ की रेखा −273 °C (0 K) की ओर जाती है।",
  "t4.balloon":"बर्नर हवा को गरम करता है: हवा फैलती है, कुछ हवा नीचे के खुले मुँह से निकल जाती है, गुब्बारे में हवा कम रह जाती है, वह हल्का होकर ऊपर उठता है।",
  "t4.freezer":"फ्रीज़र से निकाला गया गुब्बारा ढीला और सिकुड़ा दिखता है; गरम होने पर वह फिर फूल जाता है।",
  "t4.tyre":"टायर लगभग नहीं फैलता, इसलिए उसका दाब बढ़ता है: यहाँ लगभग 320 → {P} kPa। टायर का दाब ठंडे टायर पर ही जाँचिए।",
  "t4.bread":"ओवन में आटे के गैस के बुलबुले फैलते हैं (और पानी भाप बनता है), इसलिए पपड़ी कड़ी होने से पहले ब्रेड फूल जाती है।",
  "c.free":"गैस, अगर फैल सके","c.temp":"ताप T (°C) →","c.vol":"आयतन V →","c.zero":"● 0 K = −273 °C (परम शून्य)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"बोर्ड पर: {T1} °C पर {V1} L गैस को उसी दाब पर {T2} °C तक गरम या ठंडा किया जाता है। उसका नया आयतन क्या है?",
  "s1a":"केल्विन में बदलिए: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"एक गुब्बारे में 27 °C पर {V} L हवा है। उसे {T} °C वाली जगह ले जाया जाता है। उसका नया आयतन क्या है (दाब वही)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"27 °C पर एक गैस {V1} L घेरती है। उसी दाब पर किस ताप पर वह {V2} L घेरेगी?",
  "s3c":"वापस सेल्सियस में: {K} − 273 = {C} °C",
  "q4":"एक विद्यार्थी {V} L गैस को {T1} °C से {T2} °C तक गरम करके कहता है: \"ताप दोगुना हुआ, इसलिए आयतन {W} L है।\" वास्तविक आयतन क्या है?",
  "s4a":"केल्विन लीजिए: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, {w} L नहीं"
 },
 te:{
  "sw.ex.balloon":"వేడిగాలి బెలూన్‌లోని {V1} L (లీటర్లు) గాలి బర్నర్ వాడటంతో {T1} °C నుంచి {T2} °C కి మారుతుంది.","sw.ex.freezer":"{T1} °C వద్ద {V1} L (లీటర్లు) గాలి ఉన్న బెలూన్ {T2} °C ఫ్రీజర్‌లోకి వెళ్తుంది.","sw.ex.tyre":"కారు టైరులోని {V1} L (లీటర్లు) గాలి రోజు, రోడ్డు మారడంతో {T1} °C నుంచి {T2} °C కి మారుతుంది.","sw.ex.bread":"రొట్టె పిండిలోని వాయు బుడగలు ({V1} L, లీటర్లు) ఓవెన్‌లో {T1} °C నుంచి {T2} °C కి మారతాయి.","sw.law":"<b>చార్లెస్ నియమం</b>: వాయువు వేడిచేస్తే వ్యాకోచిస్తుంది, చల్లబరిస్తే సంకోచిస్తుంది. <b>కెల్విన్</b> స్కేలు వాడండి: కెల్విన్ = °C + 273 (0 K సాధ్యమైనంత అతి చల్లనిది).","sw.kelvin":"కెల్విన్‌లో: {T1} + 273 = {K1} K, {T2} + 273 = {K2} K.","sw.newV":"కొత్త ఘనపరిమాణం = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>.","sw.warm":"ఎక్కువ వేడి, కాబట్టి వాయువు మొదటిదానికి {f} రెట్లు వ్యాకోచిస్తుంది.","sw.cold":"ఎక్కువ చల్లన, కాబట్టి వాయువు మొదటిదానిలో {f} × కి సంకోచిస్తుంది.","sw.same":"అదే ఉష్ణోగ్రత, కాబట్టి ఘనపరిమాణం మారదు.","sw.tyre":"నిజమైన టైరు దాదాపు సాగదు, కాబట్టి దాని బదులు దాని <b>పీడనం</b> మారుతుంది: సుమారు 320 → {P2} kPa (కిలోపాస్కల్). టైర్లు చల్లగా ఉన్నప్పుడే తనిఖీ చేయండి.","sw.try":"ప్రయత్నించండి: కొత్త ఉష్ణోగ్రతను లాగి చుక్క సరళ రేఖ వెంట జారడం చూడండి.",
  "name":"చార్లెస్ నియమం",
  "fsub":"అదే వాయువు, అదే పీడనం; T కెల్విన్‌లో (K = °C + 273)",
  "idea":"స్థిర పీడనం వద్ద నిర్దిష్ట పరిమాణంలోని వాయువు ఘనపరిమాణం దాని కెల్విన్ ఉష్ణోగ్రతకు అనులోమానుపాతంలో ఉంటుంది.",
  "p.V1":"తొలి ఘనపరిమాణం V₁","p.T1":"తొలి ఉష్ణోగ్రత T₁","p.T2":"కొత్త ఉష్ణోగ్రత T₂",
  "ex.balloon":"🎈 వేడి గాలి బెలూన్","ex.freezer":"🧊 ఫ్రీజర్‌లో బెలూన్","ex.tyre":"🚗 ఎండ రోజున కారు టైరు","ex.bread":"🍞 ఓవెన్‌లో ఉబ్బే బ్రెడ్",
  "v.k":"V ÷ T (మారదు)","v.f":"ఘనపరిమాణంలో మార్పు","v.p":"టైరు సాగకపోతే దాని పీడనం",
  "t1":"ముందుగా కెల్విన్‌లోకి మార్చండి: {T1} °C = {K1} K, {T2} °C = {K2} K.",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: వాయువు వ్యాకోచించి తొలి ఘనపరిమాణానికి {f} రెట్లు అవుతుంది.",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: వాయువు సంకోచించి తొలి ఘనపరిమాణంలో {f} రెట్లు అవుతుంది.",
  "t2n":"ఉష్ణోగ్రత మారలేదు, కాబట్టి ఘనపరిమాణం {V2} L గానే ఉంటుంది.",
  "t3":"అడగండి: °C ని రెట్టింపు చేస్తే ఘనపరిమాణం రెట్టింపు అవుతుందా? కాదు: కెల్విన్ ఉష్ణోగ్రతను రెట్టింపు చేస్తేనే ఘనపరిమాణం రెట్టింపు అవుతుంది. గ్రాఫ్ రేఖ −273 °C (0 K) వైపు చూపుతుంది.",
  "t4.balloon":"బర్నర్ గాలిని వేడి చేస్తుంది: గాలి వ్యాకోచిస్తుంది, కొంత కింది తెరిచిన మూతి నుండి బయటకు పోతుంది, బెలూన్‌లో గాలి తగ్గి అది తేలికై పైకి లేస్తుంది.",
  "t4.freezer":"ఫ్రీజర్ నుండి తీసిన బెలూన్ మెత్తగా, ముడతలతో కనిపిస్తుంది; వేడెక్కగానే మళ్లీ నిండుగా ఉబ్బుతుంది.",
  "t4.tyre":"టైరు దాదాపు సాగదు, కాబట్టి దాని పీడనం పెరుగుతుంది: ఇక్కడ సుమారు 320 → {P} kPa. టైర్లు చల్లగా ఉన్నప్పుడే పీడనం చూడండి.",
  "t4.bread":"ఓవెన్‌లో పిండిలోని వాయువు బుడగలు వ్యాకోచిస్తాయి (నీరు ఆవిరి అవుతుంది), కాబట్టి పైపొర గట్టిపడేలోపే బ్రెడ్ ఉబ్బుతుంది.",
  "c.free":"వాయువు, స్వేచ్ఛగా వ్యాకోచిస్తే","c.temp":"ఉష్ణోగ్రత T (°C) →","c.vol":"ఘనపరిమాణం V →","c.zero":"● 0 K = −273 °C (పరమ శూన్యం)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"బోర్డుపై: {T1} °C వద్ద {V1} L వాయువును అదే పీడనంలో {T2} °C కి వేడి చేశారు లేదా చల్లబరిచారు. దాని కొత్త ఘనపరిమాణం ఎంత?",
  "s1a":"కెల్విన్‌లోకి మార్చండి: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"ఒక బెలూన్‌లో 27 °C వద్ద {V} L గాలి ఉంది. దాన్ని {T} °C ఉన్న చోటుకు తీసుకెళ్లారు. దాని కొత్త ఘనపరిమాణం ఎంత (అదే పీడనం)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"27 °C వద్ద ఒక వాయువు {V1} L ఆక్రమిస్తుంది. అదే పీడనంలో ఏ ఉష్ణోగ్రత వద్ద అది {V2} L ఆక్రమిస్తుంది?",
  "s3c":"మళ్లీ సెల్సియస్‌లోకి: {K} − 273 = {C} °C",
  "q4":"ఒక విద్యార్థి {V} L వాయువును {T1} °C నుండి {T2} °C కి వేడి చేసి \"ఉష్ణోగ్రత రెట్టింపు అయింది, కాబట్టి ఘనపరిమాణం {W} L\" అంటాడు. అసలు ఘనపరిమాణం ఎంత?",
  "s4a":"కెల్విన్ వాడండి: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, {w} L కాదు"
 },
 ta:{
  "sw.ex.balloon":"வெப்பக்காற்று பலூனில் உள்ள {V1} L (லிட்டர்) காற்று எரிப்பான் பயன்படுத்தும்போது {T1} °C இலிருந்து {T2} °C ஆக மாறுகிறது.","sw.ex.freezer":"{T1} °C இல் {V1} L (லிட்டர்) காற்றுள்ள ஒரு பலூன் {T2} °C உறைவிப்பானுக்குள் செல்கிறது.","sw.ex.tyre":"காரின் டயரில் உள்ள {V1} L (லிட்டர்) காற்று நாளும் சாலையும் மாறும்போது {T1} °C இலிருந்து {T2} °C ஆகிறது.","sw.ex.bread":"ரொட்டி மாவிலுள்ள வாயுக் குமிழிகள் ({V1} L, லிட்டர்) அடுப்பில் {T1} °C இலிருந்து {T2} °C ஆகின்றன.","sw.law":"<b>சார்லஸ் விதி</b>: வாயு சூடாக்கினால் விரிகிறது, குளிர்வித்தால் சுருங்குகிறது. <b>கெல்வின்</b> அளவைப் பயன்படுத்துங்கள்: கெல்வின் = °C + 273 (0 K என்பது இயன்ற மிகக் குளிர்).","sw.kelvin":"கெல்வினில்: {T1} + 273 = {K1} K, {T2} + 273 = {K2} K.","sw.newV":"புதிய கனஅளவு = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>.","sw.warm":"அதிகச் சூடு, எனவே வாயு தொடக்கத்தின் {f} மடங்காக விரிகிறது.","sw.cold":"அதிகக் குளிர், எனவே வாயு தொடக்கத்தின் {f} × ஆகச் சுருங்குகிறது.","sw.same":"அதே வெப்பநிலை, எனவே கனஅளவு மாறாது.","sw.tyre":"உண்மையான டயர் அரிதாகவே நீளும், எனவே அதற்குப் பதில் அதன் <b>அழுத்தம்</b> மாறுகிறது: சுமார் 320 → {P2} kPa (கிலோபாஸ்கல்). டயர்கள் குளிர்ந்திருக்கும்போது சரிபாருங்கள்.","sw.try":"முயன்று பாருங்கள்: புதிய வெப்பநிலையை இழுத்து, புள்ளி நேர்க்கோட்டில் நழுவுவதைப் பாருங்கள்.",
  "name":"சார்லஸ் விதி",
  "fsub":"அதே வாயு, அதே அழுத்தம்; T கெல்வினில் (K = °C + 273)",
  "idea":"மாறா அழுத்தத்தில், குறிப்பிட்ட அளவு வாயுவின் கனஅளவு அதன் கெல்வின் வெப்பநிலைக்கு நேர்விகிதத்தில் இருக்கும்.",
  "p.V1":"தொடக்கக் கனஅளவு V₁","p.T1":"தொடக்க வெப்பநிலை T₁","p.T2":"புதிய வெப்பநிலை T₂",
  "ex.balloon":"🎈 வெப்பக் காற்று பலூன்","ex.freezer":"🧊 உறைவிப்பானில் பலூன்","ex.tyre":"🚗 வெயில் நாளில் கார் டயர்","ex.bread":"🍞 அடுப்பில் உப்பும் ரொட்டி",
  "v.k":"V ÷ T (மாறாது)","v.f":"கனஅளவு மாற்றம்","v.p":"டயர் விரியாவிட்டால் அதன் அழுத்தம்",
  "t1":"முதலில் கெல்வினுக்கு மாற்றுங்கள்: {T1} °C = {K1} K, {T2} °C = {K2} K.",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: வாயு விரிவடைந்து தொடக்க அளவின் {f} மடங்கு ஆகிறது.",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: வாயு சுருங்கி தொடக்க அளவின் {f} மடங்கு ஆகிறது.",
  "t2n":"வெப்பநிலை மாறவில்லை, எனவே கனஅளவு {V2} L ஆகவே இருக்கும்.",
  "t3":"கேளுங்கள்: °C ஐ இரட்டிப்பாக்கினால் கனஅளவு இரட்டிப்பாகுமா? இல்லை: கெல்வின் வெப்பநிலையை இரட்டிப்பாக்கினால் மட்டுமே கனஅளவு இரட்டிப்பாகும். வரைபடக் கோடு −273 °C (0 K) ஐ நோக்கிச் செல்கிறது.",
  "t4.balloon":"பர்னர் காற்றைச் சூடாக்குகிறது: காற்று விரிவடைகிறது, சிறிது கீழே திறந்த வாய் வழியே வெளியேறுகிறது, பலூனில் காற்று குறைந்து அது இலேசாகி மேலே எழுகிறது.",
  "t4.freezer":"உறைவிப்பானிலிருந்து எடுத்த பலூன் தளர்ந்து சுருக்கமாகத் தெரியும்; சூடானதும் மீண்டும் நிரம்பி உப்பும்.",
  "t4.tyre":"டயர் அதிகம் விரியாது, எனவே அதன் அழுத்தம் உயர்கிறது: இங்கே சுமார் 320 → {P} kPa. டயர் குளிர்ந்திருக்கும்போதே அழுத்தத்தைச் சோதியுங்கள்.",
  "t4.bread":"அடுப்பில் மாவிலுள்ள வாயுக் குமிழ்கள் விரிவடைகின்றன (நீர் நீராவியாகிறது), எனவே மேலோடு கெட்டியாகும் முன் ரொட்டி உப்புகிறது.",
  "c.free":"வாயு, தடையின்றி விரிந்தால்","c.temp":"வெப்பநிலை T (°C) →","c.vol":"கனஅளவு V →","c.zero":"● 0 K = −273 °C (தனிச்சுழி)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"பலகையில்: {T1} °C இல் உள்ள {V1} L வாயு அதே அழுத்தத்தில் {T2} °C க்குச் சூடாக்கப்படுகிறது அல்லது குளிர்விக்கப்படுகிறது. அதன் புதிய கனஅளவு என்ன?",
  "s1a":"கெல்வினுக்கு மாற்றுக: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"ஒரு பலூனில் 27 °C இல் {V} L காற்று உள்ளது. அது {T} °C உள்ள இடத்துக்குக் கொண்டு செல்லப்படுகிறது. அதன் புதிய கனஅளவு என்ன (அதே அழுத்தம்)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"27 °C இல் ஒரு வாயு {V1} L இடத்தை அடைக்கிறது. அதே அழுத்தத்தில் எந்த வெப்பநிலையில் அது {V2} L அடைக்கும்?",
  "s3c":"மீண்டும் செல்சியஸுக்கு: {K} − 273 = {C} °C",
  "q4":"ஒரு மாணவர் {V} L வாயுவை {T1} °C இலிருந்து {T2} °C க்குச் சூடாக்கி, \"வெப்பநிலை இரட்டிப்பானது, எனவே கனஅளவு {W} L\" என்கிறார். உண்மையான கனஅளவு என்ன?",
  "s4a":"கெல்வின் பயன்படுத்துக: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, {w} L அல்ல"
 },
 kn:{
  "sw.ex.balloon":"ಬಿಸಿಗಾಳಿ ಬಲೂನ್‌ನ {V1} L (ಲೀಟರ್) ಗಾಳಿ ಬರ್ನರ್ ಬಳಸಿದಾಗ {T1} °C ನಿಂದ {T2} °C ಗೆ ಬದಲಾಗುತ್ತದೆ.","sw.ex.freezer":"{T1} °C ನಲ್ಲಿ {V1} L (ಲೀಟರ್) ಗಾಳಿಯಿರುವ ಬಲೂನ್ {T2} °C ಫ್ರೀಜರ್‌ಗೆ ಹೋಗುತ್ತದೆ.","sw.ex.tyre":"ಕಾರಿನ ಟೈರ್‌ನ {V1} L (ಲೀಟರ್) ಗಾಳಿ ದಿನ ಮತ್ತು ರಸ್ತೆ ಬದಲಾದಂತೆ {T1} °C ನಿಂದ {T2} °C ಗೆ ಹೋಗುತ್ತದೆ.","sw.ex.bread":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನ ಅನಿಲ ಗುಳ್ಳೆಗಳು ({V1} L, ಲೀಟರ್) ಒಲೆಯಲ್ಲಿ {T1} °C ನಿಂದ {T2} °C ಗೆ ಹೋಗುತ್ತವೆ.","sw.law":"<b>ಚಾರ್ಲ್ಸ್ ನಿಯಮ</b>: ಅನಿಲ ಬಿಸಿಮಾಡಿದಾಗ ಹಿಗ್ಗುತ್ತದೆ, ತಣ್ಣಗಾಗಿಸಿದಾಗ ಕುಗ್ಗುತ್ತದೆ. <b>ಕೆಲ್ವಿನ್</b> ಮಾಪನ ಬಳಸಿ: ಕೆಲ್ವಿನ್ = °C + 273 (0 K ಸಾಧ್ಯವಾದ ಅತ್ಯಂತ ತಣ್ಣನೆಯದು).","sw.kelvin":"ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ: {T1} + 273 = {K1} K, ಮತ್ತು {T2} + 273 = {K2} K.","sw.newV":"ಹೊಸ ಗಾತ್ರ = {V1} × {K2} ÷ {K1} = <b>{V2} L</b>.","sw.warm":"ಹೆಚ್ಚು ಬಿಸಿ, ಆದ್ದರಿಂದ ಅನಿಲ ಆರಂಭದ {f} ಪಟ್ಟು ಹಿಗ್ಗುತ್ತದೆ.","sw.cold":"ಹೆಚ್ಚು ತಣ್ಣಗೆ, ಆದ್ದರಿಂದ ಅನಿಲ ಆರಂಭದ {f} × ಗೆ ಕುಗ್ಗುತ್ತದೆ.","sw.same":"ಅದೇ ತಾಪ, ಆದ್ದರಿಂದ ಗಾತ್ರ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.tyre":"ನಿಜವಾದ ಟೈರ್ ಅಷ್ಟೇನೂ ಹಿಗ್ಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬದಲಿಗೆ ಅದರ <b>ಒತ್ತಡ</b> ಬದಲಾಗುತ್ತದೆ: ಸುಮಾರು 320 → {P2} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್). ಟೈರ್‌ಗಳು ತಣ್ಣಗಿರುವಾಗ ಪರೀಕ್ಷಿಸಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ತಾಪವನ್ನು ಎಳೆದು ಚುಕ್ಕೆ ನೇರ ರೇಖೆಯ ಮೇಲೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಚಾರ್ಲ್ಸ್ ನಿಯಮ",
  "fsub":"ಅದೇ ಅನಿಲ, ಅದೇ ಒತ್ತಡ; T ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ (K = °C + 273)",
  "idea":"ಸ್ಥಿರ ಒತ್ತಡದಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ಪ್ರಮಾಣದ ಅನಿಲದ ಗಾತ್ರವು ಅದರ ಕೆಲ್ವಿನ್ ತಾಪಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ.",
  "p.V1":"ಆರಂಭಿಕ ಗಾತ್ರ V₁","p.T1":"ಆರಂಭಿಕ ತಾಪ T₁","p.T2":"ಹೊಸ ತಾಪ T₂",
  "ex.balloon":"🎈 ಬಿಸಿ ಗಾಳಿಯ ಬಲೂನ್","ex.freezer":"🧊 ಫ್ರೀಜರ್‌ನಲ್ಲಿ ಬಲೂನ್","ex.tyre":"🚗 ಬಿಸಿಲಿನ ದಿನ ಕಾರಿನ ಟೈರ್","ex.bread":"🍞 ಓವನ್‌ನಲ್ಲಿ ಉಬ್ಬುವ ಬ್ರೆಡ್",
  "v.k":"V ÷ T (ಬದಲಾಗದು)","v.f":"ಗಾತ್ರದ ಬದಲಾವಣೆ","v.p":"ಟೈರ್ ಹಿಗ್ಗದಿದ್ದರೆ ಅದರ ಒತ್ತಡ",
  "t1":"ಮೊದಲು ಕೆಲ್ವಿನ್‌ಗೆ ಬದಲಿಸಿ: {T1} °C = {K1} K, {T2} °C = {K2} K.",
  "t2e":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: ಅನಿಲ ಹಿಗ್ಗಿ ಆರಂಭಿಕ ಗಾತ್ರದ {f} ಪಟ್ಟು ಆಗುತ್ತದೆ.",
  "t2s":"V₂ = {V1} × {K2} ÷ {K1} = {V2} L: ಅನಿಲ ಕುಗ್ಗಿ ಆರಂಭಿಕ ಗಾತ್ರದ {f} ಪಟ್ಟು ಆಗುತ್ತದೆ.",
  "t2n":"ತಾಪ ಬದಲಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಗಾತ್ರ {V2} L ಆಗಿಯೇ ಇರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: °C ಅನ್ನು ಇಮ್ಮಡಿಗೊಳಿಸಿದರೆ ಗಾತ್ರ ಇಮ್ಮಡಿಯಾಗುತ್ತದೆಯೇ? ಇಲ್ಲ: ಕೆಲ್ವಿನ್ ತಾಪವನ್ನು ಇಮ್ಮಡಿಗೊಳಿಸಿದಾಗ ಮಾತ್ರ ಗಾತ್ರ ಇಮ್ಮಡಿಯಾಗುತ್ತದೆ. ನಕ್ಷೆಯ ರೇಖೆ −273 °C (0 K) ಕಡೆಗೆ ತೋರುತ್ತದೆ.",
  "t4.balloon":"ಬರ್ನರ್ ಗಾಳಿಯನ್ನು ಬಿಸಿಮಾಡುತ್ತದೆ: ಗಾಳಿ ಹಿಗ್ಗುತ್ತದೆ, ಸ್ವಲ್ಪ ಕೆಳಗಿನ ತೆರೆದ ಬಾಯಿಯಿಂದ ಹೊರಹೋಗುತ್ತದೆ, ಬಲೂನಿನಲ್ಲಿ ಗಾಳಿ ಕಡಿಮೆಯಾಗಿ ಅದು ಹಗುರವಾಗಿ ಮೇಲೇರುತ್ತದೆ.",
  "t4.freezer":"ಫ್ರೀಜರ್‌ನಿಂದ ತೆಗೆದ ಬಲೂನ್ ಸಡಿಲವಾಗಿ ಸುಕ್ಕಾಗಿ ಕಾಣುತ್ತದೆ; ಬಿಸಿಯಾದಂತೆ ಮತ್ತೆ ತುಂಬಿ ಉಬ್ಬುತ್ತದೆ.",
  "t4.tyre":"ಟೈರ್ ಹೆಚ್ಚು ಹಿಗ್ಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಒತ್ತಡ ಏರುತ್ತದೆ: ಇಲ್ಲಿ ಸುಮಾರು 320 → {P} kPa. ಟೈರ್ ತಣ್ಣಗಿರುವಾಗಲೇ ಒತ್ತಡ ಪರೀಕ್ಷಿಸಿ.",
  "t4.bread":"ಓವನ್‌ನಲ್ಲಿ ಹಿಟ್ಟಿನೊಳಗಿನ ಅನಿಲದ ಗುಳ್ಳೆಗಳು ಹಿಗ್ಗುತ್ತವೆ (ನೀರು ಆವಿಯಾಗುತ್ತದೆ), ಆದ್ದರಿಂದ ಹೊರಪದರ ಗಟ್ಟಿಯಾಗುವ ಮೊದಲೇ ಬ್ರೆಡ್ ಉಬ್ಬುತ್ತದೆ.",
  "c.free":"ಅನಿಲ, ಮುಕ್ತವಾಗಿ ಹಿಗ್ಗಿದರೆ","c.temp":"ತಾಪ T (°C) →","c.vol":"ಗಾತ್ರ V →","c.zero":"● 0 K = −273 °C (ಪರಮ ಶೂನ್ಯ)","c.const":"V ÷ T = {k} L/K",
  "und.t2":"V₂ = {v} L → T₂ = {T} °C",
  "q1":"ಫಲಕದಲ್ಲಿ: {T1} °C ನಲ್ಲಿರುವ {V1} L ಅನಿಲವನ್ನು ಅದೇ ಒತ್ತಡದಲ್ಲಿ {T2} °C ಗೆ ಬಿಸಿ ಅಥವಾ ತಂಪು ಮಾಡಲಾಗಿದೆ. ಅದರ ಹೊಸ ಗಾತ್ರ ಎಷ್ಟು?",
  "s1a":"ಕೆಲ್ವಿನ್‌ಗೆ ಬದಲಿಸಿ: T₁ = {T1} + 273 = {K1} K, T₂ = {T2} + 273 = {K2} K",
  "q2":"ಒಂದು ಬಲೂನಿನಲ್ಲಿ 27 °C ನಲ್ಲಿ {V} L ಗಾಳಿ ಇದೆ. ಅದನ್ನು {T} °C ಇರುವ ಸ್ಥಳಕ್ಕೆ ಒಯ್ಯಲಾಗಿದೆ. ಅದರ ಹೊಸ ಗಾತ್ರ ಎಷ್ಟು (ಅದೇ ಒತ್ತಡ)?",
  "s2a":"T₁ = 27 + 273 = 300 K, T₂ = {T} + 273 = {K} K",
  "q3":"27 °C ನಲ್ಲಿ ಒಂದು ಅನಿಲ {V1} L ಆಕ್ರಮಿಸುತ್ತದೆ. ಅದೇ ಒತ್ತಡದಲ್ಲಿ ಯಾವ ತಾಪದಲ್ಲಿ ಅದು {V2} L ಆಕ್ರಮಿಸುತ್ತದೆ?",
  "s3c":"ಮತ್ತೆ ಸೆಲ್ಸಿಯಸ್‌ಗೆ: {K} − 273 = {C} °C",
  "q4":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {V} L ಅನಿಲವನ್ನು {T1} °C ಇಂದ {T2} °C ಗೆ ಬಿಸಿಮಾಡಿ \"ತಾಪ ಇಮ್ಮಡಿಯಾಯಿತು, ಆದ್ದರಿಂದ ಗಾತ್ರ {W} L\" ಎನ್ನುತ್ತಾನೆ. ನಿಜವಾದ ಗಾತ್ರ ಎಷ್ಟು?",
  "s4a":"ಕೆಲ್ವಿನ್ ಬಳಸಿ: {T1} °C = {K1} K, {T2} °C = {K2} K",
  "a4":"V₂ ≈ {v} L, {w} L ಅಲ್ಲ"
 }
},
kw:{
  en:{law:["charles","kelvin","absolute zero","heated","heats up","warmed","cooled","expands","expand","shrinks"],
    ex:{balloon:["hot-air","hot air","balloon","burner"],freezer:["freezer","party balloon","frozen"],tyre:["tyre","tire","hot day","summer"],bread:["bread","dough","oven","loaf","baking","cake"]},
    param:{V1:["volume"]},
    temp:["celsius","kelvin"],litre:["litre","liter"]},
  es:{law:["ley de charles","kelvin","cero absoluto","calenta","enfría","enfria","se expande","dilata"],
    ex:{balloon:["globo aerostático","aire caliente","quemador"],freezer:["congelador","globo de fiesta","congelad"],tyre:["llanta","neumático","día caluroso","verano"],bread:[" pan ","masa de pan","horno","hornear"]},
    param:{V1:["volumen"]},
    temp:["grados celsius","celsius"],litre:["litros","litro"]},
  hi:{law:["चार्ल्स","केल्विन","परम शून्य","गरम","ठंडा","फैल","सिकुड़"],
    ex:{balloon:["गर्म हवा का गुब्बारा","गरम हवा का गुब्बारा","गर्म हवा","गरम हवा","बर्नर"],freezer:["फ्रीज़र","फ्रीजर"],tyre:["टायर","गर्म दिन","गर्मी","गरमी"],bread:["ब्रेड","डबलरोटी","आटा","ओवन","केक"]},
    param:{V1:["आयतन"]},
    temp:["सेल्सियस","केल्विन","डिग्री"],litre:["लीटर"]},
  te:{law:["చార్లెస్","కెల్విన్","పరమ శూన్య","వేడి చే","చల్లబ","వ్యాకోచ","సంకోచ"],
    ex:{balloon:["వేడి గాలి బెలూన్","వేడి గాలి","బర్నర్"],freezer:["ఫ్రీజర్","డీప్ ఫ్రీజ్"],tyre:["టైరు","టైర్","ఎండ"],bread:["బ్రెడ్","రొట్టె","పిండి","ఓవెన్","కేక్"]},
    param:{V1:["ఘనపరిమాణ"]},
    temp:["సెల్సియస్","కెల్విన్","డిగ్రీ"],litre:["లీటర్","లీటరు"]},
  ta:{law:["சார்லஸ்","கெல்வின்","தனிச்சுழி","சூடாக்க","குளிர்வி","விரிவடை","சுருங்"],
    ex:{balloon:["வெப்பக் காற்று பலூன்","சூடான காற்று","வெப்பக் காற்று","பர்னர்"],freezer:["உறைவிப்பான்","ஃப்ரீசர்","ஃப்ரீஸர்"],tyre:["டயர்","வெயில்"],bread:["ரொட்டி","பிரெட்","மாவு","அடுப்பு","ஓவன்","கேக்"]},
    param:{V1:["கனஅளவ","கன அளவ"]},
    temp:["செல்சியஸ்","கெல்வின்","டிகிரி"],litre:["லிட்டர்"]},
  kn:{law:["ಚಾರ್ಲ್ಸ್","ಕೆಲ್ವಿನ್","ಪರಮ ಶೂನ್ಯ","ಬಿಸಿಮಾಡ","ತಂಪು","ಹಿಗ್ಗ","ಕುಗ್ಗ"],
    ex:{balloon:["ಬಿಸಿ ಗಾಳಿಯ ಬಲೂನ್","ಬಿಸಿ ಗಾಳಿ","ಬರ್ನರ್"],freezer:["ಫ್ರೀಜರ್","ಶೀತಕ"],tyre:["ಟೈರ್","ಬಿಸಿಲು"],bread:["ಬ್ರೆಡ್","ರೊಟ್ಟಿ","ಹಿಟ್ಟು","ಓವನ್","ಕೇಕ್"]},
    param:{V1:["ಗಾತ್ರ"]},
    temp:["ಸೆಲ್ಸಿಯಸ್","ಕೆಲ್ವಿನ್","ಡಿಗ್ರಿ"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
