// Heat Transfer: Conduction, Convection, Radiation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='radiation', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SIG=5.67e-8, SUN=1000;   // Stefan–Boltzmann constant; sunlight on the ground ≈ 1000 W/m²
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const N='(-?\\d+(?:\\.\\d+)?)';
const TEMP=new RegExp(N+'\\s*(°\\s*c|℃|°|degrees?\\s*c(?:elsius)?|degrees?|deg\\b|celsius|grados?(?:\\s*c(?:elsius)?)?|डिग्री(?:\\s*सेल्सियस)?|డిగ్రీ\\S*|டிகிரி|ಡಿಗ್ರಿ)','g');
const AREA=new RegExp(N+'\\s*(m²|m2\\b|sq\\.?\\s?m\\b|square met\\w*|metros? cuadrados?|वर्ग मीटर|చదరపు మీటర\\S*|சதுர மீட்டர்|ಚದರ ಮೀಟರ್)'), CM2=new RegExp(N+'\\s*(cm²|cm2\\b)');
// colour for a temperature: blue (cold) → orange → red (hot)
function tcol(T){ const f=clamp((T+10)/110,0,1); const r=Math.round(66+(239-66)*f), g=Math.round(165+(83-165)*f), b=Math.round(245+(80-245)*f); return `rgb(${r},${g},${b})`; }
function wave(c,x,y,L,ph,col){ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=L;i+=3){ const Y=y+6*Math.sin(i*0.25-ph); if(i) c.lineTo(x+i,Y); else c.moveTo(x+i,Y); } c.stroke(); }
function flows(p,ex){ const d=Math.abs(p.T-p.T0), a=p.T+273.15, b=p.T0+273.15; const pc=ex.k*p.A*d/ex.d, pv=ex.h*p.A*d, pr=ex.eps*SIG*p.A*Math.abs(a**4-b**4), ps=ex.sun?SUN*ex.eps*p.A:0;
  const L=[['cond',pc],['conv',pv],['rad',pr+ps]].sort((x,y)=>y[1]-x[1]); return {pc,pv,pr,ps,big:L[0][1]>0?L[0][0]:null,max:Math.max(pc,pv,pr+ps)}; }
// Newton's law of cooling: dT/dt = −K(T − T₀), K = (h + 4εσT₀³)A ÷ (m c) for a body of heat capacity m c (J/°C); K per minute
const coolK=(p,ex)=>{ const T0=p.T0+273.15; return (ex.h+4*ex.eps*SIG*T0*T0*T0)*p.A/(ex.mc||1)*60; };
TB.topic({
id:ID, subj:'phy', ord:6.6, short:"kAΔT/d · hAΔT · εσAT⁴",
hint:[],
route:[{re:'conduction|convection|\\bradiation|heat loss|rate of cooling|p[eé]rdida de calor|ऊष्मा हानि|ఉష్ణ నష్ట|வெப்ப இழப்பு|ಉಷ್ಣ ನಷ್ಟ|heat transfer|transfer of heat|transfer heat|heat flow|insulat|conducci[oó]n|convecci[oó]n|radiaci[oó]n|transferencia de calor|transmisi[oó]n del calor|stefan', kw:'hb2', s:12},
  {re:'^(?=[\\s\\S]*(law of cooling|ley de enfriamiento|शीतलन|శీతలీకరణ|குளிர்தல்|ತಂಪಾಗುವ))(?=[\\s\\S]*(heat loss|p[eé]rdida de calor|ऊष्मा हानि|ఉష్ణ నష్ట|வெப்ப இழப்பு|ಉಷ್ಣ ನಷ್ಟ|iron|plancha|इस्त्री|ఇస్త్రీ|இஸ்திரி|ಇಸ್ತ್ರಿ))', s:30}],   // Newton's law of cooling with heat-loss / iron words is physics here, not the maths cooling model
formula:'P = kAΔT ÷ d · P = hAΔT · P = εσA(T⁴ − T₀⁴)',
params:{ T:{l:'p.T',u:'°C',min:0,max:200,step:1}, T0:{l:'p.T0',u:'°C',min:-10,max:60,step:1}, A:{l:'p.A',u:'m²',min:0.0001,max:5,step:0.0001} },
examples:[   // k (W/m·°C) and d (m): the conduction path; h: convection coefficient; eps: emissivity; sun: sunlight falls on it
  {id:'spoon',set:{T:80,T0:25,A:0.0001},k:16,d:0.15,h:10,eps:0.1},
  {id:'breeze',set:{T:40,T0:28,A:1},k:0.3,d:0.1,h:25,eps:0.9},
  {id:'car',set:{T:70,T0:32,A:2},k:0.04,d:0.01,h:10,eps:0.9,sun:true},
  {id:'pot',set:{T:24,T0:36,A:0.25},k:0.6,d:0.015,h:5,eps:0.95},
  {id:'iron',set:{T:120,T0:30,A:0.03},k:0.2,d:0.02,h:10,eps:0.3,mc:540},
  {id:'flask',set:{T:70,T0:25,A:0.05},k:0.03,d:0.02,h:0.5,eps:0.05}
],
calc(p){ return {dT:p.T-p.T0}; },
// cooling curve of the iron: temperature after t minutes
coolT(p,ex,tm){ return p.T0+(p.T-p.T0)*Math.exp(-coolK(p,ex)*tm); },
vals(p,r,ex){ const f=flows(p,ex), out=[[tx('v.T'),fmt(p.T)+' °C'],[tx('v.T0'),fmt(p.T0)+' °C'],[tx('v.pc')+' ('+tx('path.'+ex.id)+')',fm(f.pc)+' W'],[tx('v.pv'),fm(f.pv)+' W'],[tx('v.pr'),fm(f.pr)+' W']];
  if(ex.sun) out.push([tx('v.ps'),fm(f.ps)+' W']);
  if(ex.mc){ const K=coolK(p,ex); out.push([tx('v.K'),fmt(K,4)+' /'+tx('u.min')],[tx('v.rate'),fmt(K*r.dT,3)+' °C/'+tx('u.min')],[tx('v.T10'),fmt(this.coolT(p,ex,10),3)+' °C']); }
  out.push([tx('v.big'),f.big?tx('c.'+f.big):tx('c.none')]); return out; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const f=flows(p,ex), T=fmt(p.T), T0=fmt(p.T0), out=[];
  out.push({spoon:`A steel spoon stands in hot tea at ${T} °C. The room around it is ${T0} °C.`,
    breeze:`At the beach, the sand is ${T} °C and the sea is ${T0} °C.`,
    car:`A car parked in the sun is ${T} °C inside. The air outside is ${T0} °C.`,
    pot:`Water in a clay pot is ${T} °C. The classroom is ${T0} °C.`,
    iron:`A clothes iron is switched off at ${T} °C. The room is ${T0} °C.`,
    flask:`Tea in a vacuum flask is ${T} °C. The room is ${T0} °C.`}[ex.id]);
  out.push(`Heat always flows from <b>hot to cold</b>, in three ways: <b>conduction</b> (passed along through a solid), <b>convection</b> (carried by moving air or water) and <b>radiation</b> (rays, like sunlight, that need nothing to travel through).`);
  const obj={breeze:'sand',car:'car',pot:'water',spoon:'spoon',iron:'iron',flask:'tea'}[ex.id];
  out.push(r.dT===0?`Both are at ${T} °C, so there is no difference and no heat flows at all.`:r.dT>0?`The ${obj} is ${T} − ${T0} = ${fmt(r.dT)} °C hotter, so heat flows <b>out of</b> it. A bigger difference means faster flow.`:`The surroundings are ${T0} − ${T} = ${fmt(-r.dT)} °C hotter, so heat flows <b>into</b> the ${obj}. A bigger difference means faster flow.`);
  const lost=f.pc+f.pv+f.pr;
  if(r.dT!==0) out.push(`Heat moved each second (W, watts): conduction ${fm(f.pc)} W, convection ${fm(f.pv)} W, radiation ${fm(f.pr)} W.`+(ex.sun?` But sunshine pours in ${fm(f.ps)} W, ${f.ps>lost?'more than leaks out, so the car keeps getting hotter':'less than leaks out, so the car slowly cools'}.`:(f.big?` The biggest is <b>${tx('c.'+f.big)}</b>.`:'')));
  else if(ex.sun) out.push(`But sunshine still pours in ${fm(f.ps)} W, so the car gets even hotter.`);
  out.push({spoon:`That is why the spoon handle gets hot, but a wooden spoon would not.`,breeze:`Hot air over the sand rises and cool sea air flows in: a sea breeze.`,car:`Never leave children or pets in a closed car in the sun.`,pot:`Water seeping out and drying on the pot takes heat away, so the water stays cool.`,iron:`The iron cools fast at first, then more slowly as it gets near room temperature.`,flask:`The vacuum and shiny walls block almost all three ways, so the tea stays hot.`}[ex.id]);
  out.push(p.T<=60&&r.dT!==0?`Try it: move the surroundings slider to ${T} °C and watch all three flows drop to 0.`:`Try it: move the surroundings slider closer to the object's temperature and watch the three flow numbers shrink.`);
  return out; },
talk(p,r,ex){ const f=flows(p,ex), o={T:fmt(p.T),T0:fmt(p.T0),pc:fm(f.pc),pv:fm(f.pv),pr:fm(f.pr),sun:fm(f.ps),dir:tx(r.dT>0?'dir.out':'dir.in')};
  if(ex.mc){ const K=coolK(p,ex); o.rate=fmt(K*r.dT,3); o.T10=fmt(this.coolT(p,ex,10),3); }
  return [tx(r.dT===0?'t1z':'t1',o), tx('t2'), tx('t3'), tx('t4.'+ex.id,o), tx('t5',{dT:fmt(r.dT),dT2:fmt(r.dT/2)}), tx('t6'), tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, f=flows(p,ex), ink=THEME.ink, id=ex.id, hot=Math.max(p.T,p.T0), cold=Math.min(p.T,p.T0), sp=done?0:t;
  sky(c,W,H);
  // ---- the example scene (top) ----
  if(id==='spoon'){ c.fillStyle='#8d6e63'; c.fillRect(0,230,640,40); c.fillStyle='#fafafa'; rr(c,220,140,130,92,14); c.fill(); c.beginPath(); c.arc(350,180,22,-1.4,1.4); c.lineWidth=8; c.strokeStyle='#fafafa'; c.stroke();
    c.fillStyle='#795548'; c.beginPath(); c.ellipse(285,146,60,9,0,0,7); c.fill();
    const g=c.createLinearGradient(300,170,410,50); g.addColorStop(0,tcol(p.T)); g.addColorStop(done?0.9:clamp(0.2+0.7*((t*0.25)%1),0.2,0.9),tcol((p.T+p.T0)/2)); g.addColorStop(1,tcol(p.T0));
    c.strokeStyle=g; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(300,175); c.lineTo(410,50); c.stroke(); c.lineCap='butt';
    c.strokeStyle='rgba(236,239,241,0.7)'; c.lineWidth=3; for(let k=0;k<3;k++){ const y0=120-((sp*20+k*25)%60); c.beginPath(); c.moveTo(240+k*25,y0+30); c.quadraticCurveTo(250+k*25,y0+15,240+k*25,y0); c.stroke(); }
    label(c,'☕ '+fmt(p.T)+' °C',285,250,ink,15); label(c,fmt(p.T0)+' °C',90,60,ink,15); }
  else if(id==='breeze'){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(70,50,26,0,7); c.fill(); c.fillStyle='#e6c27a'; c.fillRect(0,200,300,70); c.fillStyle='#1e88e5'; c.fillRect(300,210,340,60);
    c.fillStyle='rgba(255,255,255,0.4)'; for(let i=0;i<5;i++) c.fillRect(310+((i*70+sp*25)%320),222+i*8,30,3);
    const up=r.dT>=0, pts=[[150,190],[150,90],[460,90],[460,195]]; c.strokeStyle=THEME.path; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.moveTo(...pts[0]); pts.forEach(q=>c.lineTo(...q)); c.closePath(); c.stroke(); c.setLineDash([]);
    const sF=clamp(Math.abs(r.dT)/30,0.15,1.2); for(let k=0;k<8;k++){ let s=((sp*0.12*sF+k/8)%1); if(!up) s=1-s; const seg=Math.min(3,Math.floor(s*4)), u2=s*4-seg, a=pts[seg], b=pts[(seg+1)%4]; const x=a[0]+(b[0]-a[0])*u2, y=a[1]+(b[1]-a[1])*u2;
      c.fillStyle=(seg===0)===up?'#ef5350':'#42a5f5'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    label(c,tx('c.land')+' '+fmt(p.T)+' °C',150,245,ink,15); label(c,tx('c.sea')+' '+fmt(p.T0)+' °C',470,245,ink,15); }
  else if(id==='car'){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(70,50,30,0,7); c.fill(); for(let k=0;k<3;k++){ c.save(); c.translate(100+k*10,70+k*14); c.rotate(0.45); wave(c,0,0,150,sp*6+k,'#ffb300'); c.restore(); }
    c.fillStyle='#616161'; c.fillRect(0,232,640,38); c.fillStyle='#fff'; for(let i=0;i<640;i+=70) c.fillRect(i+10,250,36,4);
    c.fillStyle='#c62828'; rr(c,210,170,280,52,12); c.fill(); c.beginPath(); c.moveTo(260,172); c.lineTo(300,128); c.lineTo(410,128); c.lineTo(450,172); c.closePath(); c.fill();
    c.fillStyle='rgba(144,202,249,0.8)'; c.beginPath(); c.moveTo(285,168); c.lineTo(308,138); c.lineTo(350,138); c.lineTo(350,168); c.closePath(); c.fill(); c.beginPath(); c.moveTo(360,168); c.lineTo(360,138); c.lineTo(402,138); c.lineTo(428,168); c.closePath(); c.fill();
    c.fillStyle=tcol(p.T); c.globalAlpha=0.5+0.3*Math.sin(sp*3); c.fillRect(300,124,110,6); c.globalAlpha=1;
    c.fillStyle='#212121'; [260,440].forEach(x=>{ c.beginPath(); c.arc(x,224,18,0,7); c.fill(); });
    label(c,'🚗 '+fmt(p.T)+' °C',350,100,ink,15); label(c,fmt(p.T0)+' °C',560,60,ink,15); }
  else if(id==='iron'){ // an iron on the board and its cooling curve T(t) = T₀ + (T − T₀)e^(−Kt)
    c.fillStyle='#90caf9'; rr(c,20,200,280,18,9); c.fill(); c.fillStyle='#78909c'; c.fillRect(60,218,8,50); c.fillRect(250,218,8,50);
    c.fillStyle=tcol(p.T); c.beginPath(); c.moveTo(70,198); c.lineTo(230,198); c.quadraticCurveTo(250,198,262,170); c.lineTo(110,170); c.closePath(); c.fill();
    c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(100,170); c.lineTo(250,170); c.quadraticCurveTo(240,130,200,128); c.lineTo(120,128); c.closePath(); c.fill(); c.fillStyle='#1565c0'; rr(c,130,104,90,14,7); c.fill();
    c.strokeStyle='rgba(236,239,241,0.7)'; c.lineWidth=3; for(let k=0;k<3;k++){ const y0=96-((sp*20+k*25)%60); c.beginPath(); c.moveTo(150+k*30,y0+30); c.quadraticCurveTo(160+k*30,y0+15,150+k*30,y0); c.stroke(); }
    label(c,'👔 '+fmt(p.T)+' °C',160,250,ink,15);
    const gx=345, gy=240, gw=280, gh=170, tm=60, Tlo=Math.min(p.T,p.T0)-5, Thi=Math.max(p.T,p.T0)+5, X=v=>gx+gw*v/tm, Y=v=>gy-gh*(v-Tlo)/(Thi-Tlo), u=done?tm:(t*8)%tm;
    c.fillStyle=THEME.panel; rr(c,gx-30,gy-gh-24,gw+46,gh+52,10); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(gx,Y(p.T0)); c.lineTo(gx+gw,Y(p.T0)); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const v=tm*i/60, y=Y(this.coolT(p,ex,v)); i?c.lineTo(X(v),y):c.moveTo(X(v),y); } c.stroke();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u),Y(this.coolT(p,ex,u)),7,0,7); c.fill();
    label(c,fmt(this.coolT(p,ex,u),3)+' °C',clamp(X(u),gx+40,gx+gw-30),Y(this.coolT(p,ex,u))-18,THEME.gold,13);
    label(c,'T₀ = '+fmt(p.T0)+' °C',gx+gw-50,Y(p.T0)+(p.T>=p.T0?14:-14),THEME.muted,12);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText('0',gx,gy+4); c.fillText('60 '+tx('u.min'),gx+gw-22,gy+4); c.fillText('T',gx-14,gy-gh-14); }
  else if(id==='flask'){ c.fillStyle='#8d6e63'; c.fillRect(0,250,640,20);
    c.fillStyle='#455a64'; rr(c,230,70,140,180,26); c.fill(); c.fillStyle='#eceff1'; rr(c,244,84,112,152,20); c.fill(); c.fillStyle=THEME.panel; rr(c,252,92,96,136,16); c.fill();
    c.fillStyle=tcol(p.T); rr(c,258,120,84,102,12); c.fill(); c.fillStyle='#5d4037'; rr(c,262,56,76,30,8); c.fill();
    c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2; for(let k=0;k<4;k++){ const y=110+((sp*30+k*28)%110); c.beginPath(); c.moveTo(247,y); c.lineTo(251,y+6); c.stroke(); }
    for(let k=0;k<3;k++){ const a=(sp*0.9+k/3)%1; c.globalAlpha=1-a; wave(c,262,140+k*26,30*a+6,sp*6,THEME.fric); } c.globalAlpha=1;
    label(c,tx('c.vac'),440,110,THEME.muted,14); arrow(c,400,110,362,110,THEME.muted,'',2); label(c,tx('c.shiny'),440,170,THEME.muted,14); arrow(c,400,170,350,170,THEME.muted,'',2);
    label(c,'🥤 '+fmt(p.T)+' °C',300,32,ink,15); label(c,fmt(p.T0)+' °C',90,60,ink,15); }
  else { c.fillStyle='#bcaaa4'; c.fillRect(0,240,640,30); c.fillStyle='#6d4c41'; c.fillRect(250,215,100,25);
    c.fillStyle='#a1502e'; c.beginPath(); c.arc(300,160,62,0,7); c.fill(); c.fillRect(278,82,44,24); c.fillStyle='#8d3f1f'; c.beginPath(); c.ellipse(300,84,30,7,0,0,7); c.fill();
    c.fillStyle='#b3e5fc'; for(let k=0;k<6;k++){ const s=(sp*0.4+k/6)%1, a=-2.6+k*0.45; c.globalAlpha=1-s; c.beginPath(); c.arc(300+(66+30*s)*Math.cos(a),160+(66+30*s)*Math.sin(a)-30*s,4,0,7); c.fill(); } c.globalAlpha=1;
    if(r.dT<0){ arrow(c,110,160,220,160,THEME.fric); arrow(c,490,160,380,160,THEME.fric); }
    label(c,tx('c.evap'),300,40,'#4fc3f7',14); label(c,'💧 '+fmt(p.T)+' °C',300,252,ink,15); label(c,fmt(p.T0)+' °C',90,110,ink,15); }
  label(c,r.dT>0?'⇢ '+tx('c.out'):r.dT<0?'⇠ '+tx('c.in'):tx('c.none'),470,24,r.dT===0?THEME.muted:THEME.force,15);
  // ---- three panels: conduction, convection, radiation, with their rates ----
  const big=f.big, vals=[f.pc,f.pv,f.pr+f.ps], mx=Math.max(f.max,1e-12);
  ['cond','conv','rad'].forEach((m,i)=>{ const x0=15+i*315, y0=285, w=300, cy=380;
    c.fillStyle=THEME.panel; rr(c,x0,y0,w,245,14); c.fill(); if(big===m){ c.strokeStyle=THEME.gold; c.lineWidth=3; rr(c,x0,y0,w,245,14); c.stroke(); }
    label(c,(big===m?'★ ':'')+tx('c.'+m),x0+w/2,y0+22,big===m?THEME.gold:ink,16);
    if(m==='cond'){ const g=c.createLinearGradient(x0+25,0,x0+w-25,0); g.addColorStop(0,tcol(hot)); g.addColorStop(1,tcol(cold)); c.fillStyle=g; rr(c,x0+25,cy-16,w-50,32,8); c.fill();
      const pulse=done?-1:Math.floor((t*3)%8); for(let k=0;k<8;k++){ const amp=1.5+6*clamp(Math.abs(r.dT)/100,0,1)*(1-k/9), x=x0+40+k*31+amp*Math.sin(sp*14+k*1.3); c.fillStyle=k===pulse?THEME.gold:'#eceff1'; c.beginPath(); c.arc(x,cy,8,0,7); c.fill(); } }
    else if(m==='conv'){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0+40,cy-60,w-80,120); if(r.dT!==0){ c.fillStyle='#ef5350'; c.fillRect(x0+50,cy+52,70,8); }
      const sF=clamp(Math.abs(r.dT)/30,0.15,1.5); for(let k=0;k<10;k++){ const a=(sp*0.8*sF+k/10)*Math.PI*2, x=x0+w/2+90*Math.cos(-a), y=cy+42*Math.sin(-a); c.fillStyle=Math.cos(-a)<0?'#ef5350':'#42a5f5'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } }
    else { c.fillStyle=tcol(hot); c.beginPath(); c.arc(x0+48,cy,22,0,7); c.fill(); for(let k=-1;k<=1;k++) wave(c,x0+78,cy+k*26,w-110,sp*6+k,THEME.fric);
      if(ex.sun) label(c,'☀ '+tx('c.sun')+' +'+fm(f.ps)+' W',x0+w/2,cy+52,THEME.gold,14); }
    label(c,fm(vals[i]-(m==='rad'?f.ps:0))+' W',x0+w/2,y0+190,ink,17);
    c.fillStyle=THEME.grid; rr(c,x0+20,y0+212,w-40,14,7); c.fill(); const bw=(w-40)*clamp(vals[i]/mx,0,1); if(bw>1){ c.fillStyle=big===m?THEME.gold:THEME.vel; rr(c,x0+20,y0+212,Math.max(bw,8),14,7); c.fill(); } });
  readout(c,['T = '+fmt(p.T)+' °C · T₀ = '+fmt(p.T0)+' °C','ΔT = '+fmt(r.dT)+' °C','A = '+fm(p.A)+' m²','k = '+ex.k+' · h = '+ex.h+' · ε = '+ex.eps],W-300,12);
},
problems(p,r,ex){
  const f=flows(p,ex), dT=Math.abs(r.dT);
  const cur={from:true,q:tx('q1',{path:tx('path.'+ex.id),k:ex.k,A:fm(p.A),T:fmt(p.T),T0:fmt(p.T0)}),steps:['P = k × A × ΔT ÷ d',`P = ${ex.k} × ${fm(p.A)} × ${fmt(dT)} ÷ ${ex.d}`],ans:`P = ${fm(f.pc)} W`};
  const A2=pick([1,2,4]), T2=pick([40,45,50,60]), h2=pick([5,10,20]);
  const q2={q:tx('q2',{A:A2,T:T2,h:h2}),steps:['P = h × A × ΔT',`P = ${h2} × ${A2} × (${T2} − 30)`],ans:`P = ${h2*A2*(T2-30)} W`};
  const P3=pick([10,20,50]), T3=pick([300,400,500]), f3=pick([2,3]);
  const q3={q:tx('q3',{P:P3,T:T3,T2:T3*f3}),steps:['P ∝ T⁴',`(${T3*f3} ÷ ${T3})⁴ = ${f3}⁴ = ${f3**4}`],ans:`P = ${P3} × ${f3**4} = ${P3*f3**4} W`};
  const M=pick([['copper',400,'steel',16],['aluminium',240,'glass',0.8],['steel',16,'wood',0.16],['copper',400,'glass',0.8]]);
  const q4={q:tx('q4',{m1:tx('m.'+M[0]),k1:M[1],m2:tx('m.'+M[2]),k2:M[3]}),steps:['P = k × A × ΔT ÷ d  →  P ∝ k',`${M[1]} ÷ ${M[3]}`],ans:`× ${fmt(M[1]/M[3])}`};
  const [a5,b5,t5,o5,c5]=pick([[80,60,5,20,40],[90,70,4,30,50],[70,50,6,20,40],[100,80,3,30,60]]), m1=(a5+b5)/2, K5=(a5-b5)/t5/(m1-o5), m2=(b5+c5)/2, t5b=(b5-c5)/(K5*(m2-o5));
  const q5={q:tx('q5',{a:a5,b:b5,t:t5,o:o5,c:c5}),steps:['(T₁ − T₂) ÷ t = K × (T̄ − T₀), T̄ = (T₁ + T₂) ÷ 2',`${a5-b5} ÷ ${t5} = K × (${fmt(m1)} − ${o5}) → K = ${fmt(K5,4)} /${tx('u.min')}`,`${b5-c5} ÷ t = ${fmt(K5,4)} × (${fmt(m2)} − ${o5})`],ans:`t = ${fmt(t5b,3)} ${tx('u.min')}`};
  const M6=pick([['foam',0.03,2,'card',0.2,0.5],['wool',0.04,1,'foam',0.03,0.5],['card',0.2,1,'cloth',0.06,0.5],['cloth',0.06,1,'foam',0.03,1]]), A6=pick([0.1,0.2]), T6=pick([30,40,50]);
  const P1=M6[1]*A6*T6/(M6[2]/100), P2=M6[4]*A6*T6/(M6[5]/100), w6=P1<=P2?M6[0]:M6[3];
  const q6={q:tx('q6',{m1:tx('m6.'+M6[0]),k1:M6[1],d1:M6[2],m2:tx('m6.'+M6[3]),k2:M6[4],d2:M6[5],A:A6,dT:T6}),steps:['P = k × A × ΔT ÷ d',`P₁ = ${M6[1]} × ${A6} × ${T6} ÷ ${M6[2]/100} = ${fmt(P1)} W`,`P₂ = ${M6[4]} × ${A6} × ${T6} ÷ ${M6[5]/100} = ${fmt(P2)} W`],ans:tx('a6',{m:tx('m6.'+w6),P:fmt(Math.min(P1,P2))})};
  const [A7,L7,dT7]=pick([[1.5,4,20],[2,5,15],[1,3,25],[3,6,10]]);
  const q7={q:tx('q7',{A:A7,L:L7,dT:dT7}),steps:['P = k A ΔT ÷ L',`P = 0.8 × ${A7} × ${dT7} ÷ (${L7} × 10⁻³)`],ans:`P = ${fmt(0.8*A7*dT7/(L7/1000))} W`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const ts=[]; let m; TEMP.lastIndex=0; while((m=TEMP.exec(q))&&ts.length<2){ ts.push(+m[1]); take(+m[1]); }
  if(ts[0]!=null) setP('T',ts[0]); if(ts[1]!=null) setP('T0',ts[1]);
  if((m=CM2.exec(q))){ setP('A',+m[1]/1e4,tx('p.A')+' = '+m[1]+' cm²'); take(+m[1]); } else if((m=AREA.exec(q))){ setP('A',+m[1]); take(+m[1]); if(/m2\b/.test(m[2])) take(2); }
},
tests:[
  ["en","heat transfer: steel spoon in hot tea at 80 °C, room at 25 °C, conduction","spoon",{"T":80,"T0":25}],
  ["en","sea breeze: sand at 40 °C, sea air at 28 °C, convection current","breeze",{"T":40,"T0":28}],
  ["en","car parked in the sun, roof at 70 °C, air 32 °C, 2 m² roof, radiation","car",{"T":70,"T0":32,"A":2}],
  ["en","clay pot water cooler: water at 24 °C in a 36 °C room, heat transfer","pot",{"T":24,"T0":36}],
  ["es","transferencia de calor: cuchara de acero en té caliente a 80 °C, habitación a 25 °C, conducción","spoon",{"T":80,"T0":25}],
  ["es","brisa marina por convección: arena a 40 °C y aire del mar a 28 °C","breeze",{"T":40,"T0":28}],
  ["hi","ऊष्मा का चालन: 80 °C की गर्म चाय में स्टील की चम्मच, कमरा 25 °C","spoon",{"T":80,"T0":25}],
  ["hi","मिट्टी के घड़े में पानी 24 °C, कमरा 36 °C, ऊष्मा स्थानांतरण","pot",{"T":24,"T0":36}],
  ["te","ఉష్ణ సంవహనం: సముద్రపు గాలి, ఇసుక 40 °C, సముద్రం 28 °C","breeze",{"T":40,"T0":28}],
  ["te","ఎండలో కారు: పైకప్పు 70 °C, గాలి 32 °C, ఉష్ణ వికిరణం","car",{"T":70,"T0":32}],
  ["ta","வெப்பக் கடத்தல்: 80 °C சூடான தேநீரில் எஃகு கரண்டி, அறை 25 °C","spoon",{"T":80,"T0":25}],
  ["ta","மண் பானை நீர் 24 °C, அறை 36 °C, வெப்பப் பரிமாற்றம்","pot",{"T":24,"T0":36}],
  ["kn","ಬಿಸಿಲಿನಲ್ಲಿ ಕಾರು: ಮೇಲ್ಛಾವಣಿ 70 °C, ಗಾಳಿ 32 °C, ಉಷ್ಣ ವಿಕಿರಣ","car",{"T":70,"T0":32}],
  ["kn","ಕಡಲ ಗಾಳಿ ಸಂವಹನ: ಮರಳು 40 °C, ಸಮುದ್ರ 28 °C","breeze",{"T":40,"T0":28}],
  ["en","newton's law of cooling: rate of heat loss from an electric iron at 120 °C in a room at 30 °C","iron",{"T":120,"T0":30}],
  ["es","ley de enfriamiento de Newton: pérdida de calor de una plancha a 120 °C en una habitación a 30 °C","iron",{"T":120,"T0":30}],
  ["hi","न्यूटन का शीतलन नियम: 120 °C की इस्त्री से 30 °C के कमरे में ऊष्मा हानि","iron",{"T":120,"T0":30}],
  ["te","న్యూటన్ శీతలీకరణ నియమం: 120 °C ఇస్త్రీ పెట్టె నుండి 30 °C గదిలో ఉష్ణ నష్టం","iron",{"T":120,"T0":30}],
  ["ta","நியூட்டன் குளிர்தல் விதி: 120 °C இஸ்திரிப் பெட்டியிலிருந்து 30 °C அறையில் வெப்ப இழப்பு","iron",{"T":120,"T0":30}],
  ["kn","ನ್ಯೂಟನ್ ತಂಪಾಗುವ ನಿಯಮ: 120 °C ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆಯಿಂದ 30 °C ಕೋಣೆಯಲ್ಲಿ ಉಷ್ಣ ನಷ್ಟ","iron",{"T":120,"T0":30}],
  ["en","design a vacuum flask to reduce heat transfer: tea at 70 °C, room at 25 °C","flask",{"T":70,"T0":25}],
  ["es","diseña un termo que reduzca la transferencia de calor: té a 70 °C, habitación a 25 °C","flask",{"T":70,"T0":25}],
  ["hi","ऊष्मा स्थानांतरण घटाने वाला थर्मस: 70 °C का दूध, कमरा 25 °C","flask",{"T":70,"T0":25}],
  ["te","ఉష్ణ ప్రసారం తగ్గించే థర్మస్ ఫ్లాస్క్: టీ 70 °C, గది 25 °C","flask",{"T":70,"T0":25}],
  ["ta","வெப்பப் பரிமாற்றத்தைக் குறைக்கும் வெற்றிடக் குடுவை: தேநீர் 70 °C, அறை 25 °C","flask",{"T":70,"T0":25}],
  ["kn","ಉಷ್ಣ ವರ್ಗಾವಣೆ ತಗ್ಗಿಸುವ ನಿರ್ವಾತ ಫ್ಲಾಸ್ಕ್: ಚಹಾ 70 °C, ಕೋಣೆ 25 °C","flask",{"T":70,"T0":25}]
],
i18n:{
 en:{
  "t7":"Thermal conductivity k (W/m·K) sets how fast heat is conducted: P = k A ΔT ÷ L. Copper ≈ 400, glass ≈ 0.8, brick ≈ 0.6, still air ≈ 0.025. Double glazing traps air between panes; US builders quote the R-value (L ÷ k), where a higher R means better insulation.","q7":"A glass window pane has an area of {A} m² and is {L} mm thick. The inside surface is {dT} °C warmer than the outside surface. How much heat is conducted through it each second? (k = 0.8 W/m·K)",
  "name":"Heat Transfer: Conduction, Convection, Radiation",
  "fsub":"conduction P = kAΔT ÷ d · convection P = hAΔT · radiation P = εσA(T⁴ − T₀⁴), with T in kelvin",
  "idea":"Heat always flows from hot to cold, in three ways: conduction through solids, convection carried by moving liquids and gases, and radiation, which needs no material at all.",
  "p.T":"object temperature T","p.T0":"surroundings T₀","p.A":"area A",
  "ex.spoon":"🥄 Steel spoon in hot tea","ex.breeze":"🏖️ Sea breeze at the beach","ex.car":"🚗 Car parked in the sun","ex.pot":"🏺 Clay-pot water cooler at school",
  "v.T":"object","v.T0":"surroundings","v.pc":"conduction","v.pv":"convection","v.pr":"radiation","v.ps":"sunlight absorbed","v.big":"biggest flow",
  "path.spoon":"along the steel spoon, 15 cm","path.breeze":"into the sand, 10 cm","path.car":"through the roof lining, 1 cm","path.pot":"through the clay wall, 1.5 cm",
  "dir.out":"out of the object","dir.in":"into the object",
  "t1":"The object is at {T} °C and its surroundings at {T0} °C, so heat flows {dir}: conduction {pc} W, convection {pv} W, radiation {pr} W.",
  "t1z":"The object and its surroundings are both at {T} °C, so no net heat flows by any of the three ways.",
  "t2":"Conduction passes energy from particle to particle through a solid; convection carries it with a moving liquid or gas; radiation needs no material, which is how sunlight crosses empty space.",
  "t3":"Ask: why does a woollen sweater keep you warm? (It traps still air, a poor conductor of heat, and stops convection.)",
  "t4.spoon":"The handle of a steel spoon gets hot by conduction ({pc} W here); a wooden or plastic spoon stays cool because they are poor conductors. That is why pan handles are made of plastic or wood.",
  "t4.breeze":"By day the sand heats up faster than the sea. Hot air over the land rises and cooler sea air flows in to replace it: a sea breeze, which is a convection current. At night it reverses into a land breeze.",
  "t4.car":"Sunlight reaches the car by radiation (about {sun} W absorbed here). Glass lets sunlight in but traps the heat, so a closed car can become dangerously hot. Never leave children or pets inside.",
  "t4.pot":"Water seeps through the pot's tiny pores and evaporates from the outside, taking heat away. This cooling balances the heat flowing in from the warm room, so the water stays cool without electricity.",
  "ex.flask":"🥤 Vacuum flask keeping tea hot","path.flask":"through the stopper, 2 cm","t4.flask":"A vacuum flask is designed to cut all three paths: the vacuum between the walls stops conduction and convection, the shiny walls reflect radiation back, and the stopper is a poor conductor. Losses now: conduction {pc} W, convection {pv} W, radiation {pr} W.","t6":"Design challenge: to keep heat in (flask, lunch box) or let more in (solar cooker), change one path at a time: a thicker layer of a poor conductor, trapped still air, a shiny or a black surface. Test each version with a thermometer every few minutes and compare the curves.","c.vac":"vacuum gap","c.shiny":"shiny walls","q6":"Design test: a lunch box liner of area {A} m² with ΔT = {dT} °C. Liner 1: {m1}, k = {k1} W/m·°C, {d1} cm thick. Liner 2: {m2}, k = {k2} W/m·°C, {d2} cm thick. Which loses heat more slowly?","a6":"{m}: about {P} W","m6.foam":"foam","m6.card":"cardboard","m6.wool":"wool felt","m6.cloth":"cotton cloth",
  "q1":"On the board: heat is conducted {path}. k = {k} W/(m·°C), area {A} m², with {T} °C on one side and {T0} °C on the other. Find the rate of heat flow.",
  "q2":"A sunny wall of area {A} m² is at {T} °C and the air is at 30 °C. The convection coefficient is h = {h} W/(m²·°C). How much heat does the wall lose to the air each second?",
  "q3":"A hot plate radiates {P} W when it is at {T} K. How much does it radiate at {T2} K (with very cold surroundings)?",
  "q4":"Two rods of the same size: {m1} (k = {k1}) and {m2} (k = {k2}). With the same temperature difference, how many times faster does heat flow through the {m1} rod?",
  "m.copper":"copper","m.steel":"steel","m.aluminium":"aluminium","m.glass":"glass","m.wood":"wood",
  "c.cond":"conduction","c.conv":"convection","c.rad":"radiation","c.sun":"sunlight","c.out":"heat flows out","c.in":"heat flows in","c.none":"no net flow","c.land":"land","c.sea":"sea","c.evap":"evaporation",
  "ex.iron":"👔 Clothes iron cooling down","path.iron":"through the plastic handle, 2 cm","v.K":"cooling constant K","v.rate":"cooling rate now K(T − T₀)","v.T10":"temperature after 10 min","t4.iron":"Newton's law of cooling: the iron cools fast at first and then more slowly. Its cooling rate now is K(T − T₀) = {rate} °C/min, and after 10 min it is about {T10} °C.","t5":"Newton's law of cooling: for a small temperature difference the rate of heat loss is proportional to it, dT/dt = −K(T − T₀). Here ΔT = {dT} °C; halve it to {dT2} °C and the body cools half as fast.","q5":"A body cools from {a} °C to {b} °C in {t} min in a room at {o} °C. Using Newton's law of cooling, how long will it take to cool from {b} °C to {c} °C?","u.min":"min"
 },
 es:{
  "t7":"La conductividad térmica k (W/m·K) fija la rapidez de conducción: P = k A ΔT ÷ L. Cobre ≈ 400, vidrio ≈ 0.8, ladrillo ≈ 0.6, aire quieto ≈ 0.025. El doble acristalamiento atrapa aire entre los vidrios; en EE. UU. se usa el valor R (L ÷ k): mayor R, mejor aislamiento.","q7":"Un vidrio de ventana tiene {A} m² de área y {L} mm de espesor. La cara interior está {dT} °C más caliente que la exterior. ¿Cuánto calor se conduce por segundo? (k = 0.8 W/m·K)",
  "name":"Transmisión del calor: conducción, convección, radiación",
  "fsub":"conducción P = kAΔT ÷ d · convección P = hAΔT · radiación P = εσA(T⁴ − T₀⁴), con T en kelvin",
  "idea":"El calor siempre pasa de lo caliente a lo frío, de tres maneras: conducción a través de los sólidos, convección arrastrado por líquidos y gases en movimiento, y radiación, que no necesita ningún material.",
  "p.T":"temperatura del objeto T","p.T0":"entorno T₀","p.A":"área A",
  "ex.spoon":"🥄 Cuchara de acero en té caliente","ex.breeze":"🏖️ Brisa marina en la playa","ex.car":"🚗 Coche aparcado al sol","ex.pot":"🏺 Vasija de barro para enfriar agua en la escuela",
  "v.T":"objeto","v.T0":"entorno","v.pc":"conducción","v.pv":"convección","v.pr":"radiación","v.ps":"luz solar absorbida","v.big":"flujo mayor",
  "path.spoon":"a lo largo de la cuchara de acero, 15 cm","path.breeze":"hacia dentro de la arena, 10 cm","path.car":"a través del forro del techo, 1 cm","path.pot":"a través de la pared de barro, 1.5 cm",
  "dir.out":"hacia fuera del objeto","dir.in":"hacia dentro del objeto",
  "t1":"El objeto está a {T} °C y su entorno a {T0} °C, así que el calor fluye {dir}: conducción {pc} W, convección {pv} W, radiación {pr} W.",
  "t1z":"El objeto y su entorno están a {T} °C, así que no hay flujo neto de calor de ninguna de las tres maneras.",
  "t2":"La conducción pasa la energía de partícula en partícula dentro de un sólido; la convección la lleva un líquido o gas en movimiento; la radiación no necesita material, y así la luz del Sol cruza el espacio vacío.",
  "t3":"Pregunta: ¿por qué un jersey de lana te abriga? (Atrapa aire quieto, que conduce mal el calor, y frena la convección.)",
  "t4.spoon":"El mango de una cuchara de acero se calienta por conducción (aquí {pc} W); una de madera o plástico sigue fría porque conducen mal. Por eso los mangos de las sartenes son de plástico o madera.",
  "t4.breeze":"De día la arena se calienta más rápido que el mar. El aire caliente sobre la tierra sube y el aire más fresco del mar entra a ocupar su lugar: es la brisa marina, una corriente de convección. De noche se invierte y sopla la brisa terrestre.",
  "t4.car":"La luz del Sol llega al coche por radiación (aquí se absorben unos {sun} W). El vidrio deja pasar la luz pero atrapa el calor, y un coche cerrado puede calentarse peligrosamente. Nunca dejes niños ni mascotas dentro.",
  "t4.pot":"El agua se filtra por los poros del barro y se evapora por fuera, llevándose calor. Ese enfriamiento compensa el calor que entra desde la sala, así que el agua se mantiene fresca sin electricidad.",
  "ex.flask":"🥤 Termo que mantiene el té caliente","path.flask":"por el tapón, 2 cm","t4.flask":"Un termo está diseñado para frenar las tres vías: el vacío entre las paredes impide la conducción y la convección, las paredes brillantes reflejan la radiación y el tapón conduce mal el calor. Pérdidas ahora: conducción {pc} W, convección {pv} W, radiación {pr} W.","t6":"Reto de diseño: para guardar el calor (termo, lonchera) o dejar entrar más (cocina solar), cambia una vía cada vez: una capa más gruesa de un mal conductor, aire quieto atrapado, una superficie brillante o negra. Prueba cada versión con un termómetro cada pocos minutos y compara las curvas.","c.vac":"cámara de vacío","c.shiny":"paredes brillantes","q6":"Prueba de diseño: forro de lonchera de {A} m² con ΔT = {dT} °C. Forro 1: {m1}, k = {k1} W/m·°C, {d1} cm de grosor. Forro 2: {m2}, k = {k2} W/m·°C, {d2} cm de grosor. ¿Cuál pierde calor más despacio?","a6":"{m}: unos {P} W","m6.foam":"espuma","m6.card":"cartón","m6.wool":"fieltro de lana","m6.cloth":"tela de algodón",
  "q1":"En la pizarra: el calor se conduce {path}. k = {k} W/(m·°C), área {A} m², con {T} °C a un lado y {T0} °C al otro. Halla el flujo de calor.",
  "q2":"Una pared soleada de {A} m² está a {T} °C y el aire a 30 °C. El coeficiente de convección es h = {h} W/(m²·°C). ¿Cuánto calor pierde la pared cada segundo?",
  "q3":"Una placa caliente radia {P} W cuando está a {T} K. ¿Cuánto radia a {T2} K (con un entorno muy frío)?",
  "q4":"Dos varillas iguales: de {m1} (k = {k1}) y de {m2} (k = {k2}). Con la misma diferencia de temperatura, ¿cuántas veces más rápido pasa el calor por la de {m1}?",
  "m.copper":"cobre","m.steel":"acero","m.aluminium":"aluminio","m.glass":"vidrio","m.wood":"madera",
  "c.cond":"conducción","c.conv":"convección","c.rad":"radiación","c.sun":"luz solar","c.out":"el calor sale","c.in":"el calor entra","c.none":"sin flujo neto","c.land":"tierra","c.sea":"mar","c.evap":"evaporación",
  "ex.iron":"👔 Plancha de ropa que se enfría","path.iron":"por el mango de plástico, 2 cm","v.K":"constante de enfriamiento K","v.rate":"ritmo de enfriamiento K(T − T₀)","v.T10":"temperatura tras 10 min","t4.iron":"Ley de enfriamiento de Newton: la plancha se enfría rápido al principio y luego más despacio. Su ritmo de enfriamiento ahora es K(T − T₀) = {rate} °C/min, y tras 10 min está a unos {T10} °C.","t5":"Ley de enfriamiento de Newton: con una diferencia de temperatura pequeña, el ritmo de pérdida de calor es proporcional a ella, dT/dt = −K(T − T₀). Aquí ΔT = {dT} °C; redúcela a {dT2} °C y el cuerpo se enfría la mitad de rápido.","q5":"Un cuerpo se enfría de {a} °C a {b} °C en {t} min en una habitación a {o} °C. Con la ley de enfriamiento de Newton, ¿cuánto tardará en enfriarse de {b} °C a {c} °C?","u.min":"minutos"
 },
 hi:{
  "t7":"ऊष्मा चालकता k (W/m·K) बताती है कि ऊष्मा कितनी तेज़ी से चलती है: P = k A ΔT ÷ L। ताँबा ≈ 400, काँच ≈ 0.8, ईंट ≈ 0.6, स्थिर वायु ≈ 0.025। दोहरे काँच के बीच वायु फँसी रहती है; अमेरिका में R-मान (L ÷ k) बताया जाता है, अधिक R यानी बेहतर ऊष्मारोधन।","q7":"खिड़की के काँच का क्षेत्रफल {A} m² और मोटाई {L} mm है। भीतरी सतह बाहरी से {dT} °C अधिक गर्म है। प्रति सेकंड उससे कितनी ऊष्मा चालित होती है? (k = 0.8 W/m·K)",
  "name":"ऊष्मा स्थानांतरण: चालन, संवहन, विकिरण",
  "fsub":"चालन P = kAΔT ÷ d · संवहन P = hAΔT · विकिरण P = εσA(T⁴ − T₀⁴), T केल्विन में",
  "idea":"ऊष्मा हमेशा गर्म से ठंडे की ओर बहती है, तीन तरीकों से: ठोसों में चालन, बहते द्रवों और गैसों द्वारा संवहन, और विकिरण, जिसे किसी माध्यम की ज़रूरत नहीं होती।",
  "p.T":"वस्तु का ताप T","p.T0":"परिवेश का ताप T₀","p.A":"क्षेत्रफल A",
  "ex.spoon":"🥄 गर्म चाय में स्टील की चम्मच","ex.breeze":"🏖️ समुद्र तट पर समुद्री समीर","ex.car":"🚗 धूप में खड़ी कार","ex.pot":"🏺 स्कूल में पानी का मिट्टी का घड़ा",
  "v.T":"वस्तु","v.T0":"परिवेश","v.pc":"चालन","v.pv":"संवहन","v.pr":"विकिरण","v.ps":"सोखी गई धूप","v.big":"सबसे बड़ा प्रवाह",
  "path.spoon":"स्टील की चम्मच के साथ-साथ, 15 cm","path.breeze":"रेत के भीतर, 10 cm","path.car":"छत की भीतरी परत से, 1 cm","path.pot":"मिट्टी की दीवार से, 1.5 cm",
  "dir.out":"वस्तु से बाहर","dir.in":"वस्तु के भीतर",
  "t1":"वस्तु {T} °C पर है और परिवेश {T0} °C पर, इसलिए ऊष्मा {dir} बहती है: चालन {pc} W, संवहन {pv} W, विकिरण {pr} W।",
  "t1z":"वस्तु और परिवेश दोनों {T} °C पर हैं, इसलिए तीनों में से किसी भी तरीके से कुल ऊष्मा नहीं बहती।",
  "t2":"चालन में ऊर्जा ठोस के भीतर कण से कण तक जाती है; संवहन में बहता द्रव या गैस उसे ले जाता है; विकिरण को किसी माध्यम की ज़रूरत नहीं, इसीलिए सूर्य का प्रकाश खाली अंतरिक्ष पार कर लेता है।",
  "t3":"पूछिए: ऊनी स्वेटर हमें गर्म क्यों रखता है? (वह स्थिर हवा को फँसा लेता है, जो ऊष्मा की कुचालक है, और संवहन रोकता है।)",
  "t4.spoon":"स्टील की चम्मच का हत्था चालन से गर्म होता है (यहाँ {pc} W); लकड़ी या प्लास्टिक की चम्मच ठंडी रहती है क्योंकि वे कुचालक हैं। इसीलिए कड़ाही के हत्थे प्लास्टिक या लकड़ी के होते हैं।",
  "t4.breeze":"दिन में रेत समुद्र से जल्दी गर्म होती है। ज़मीन के ऊपर की गर्म हवा ऊपर उठती है और समुद्र की ठंडी हवा उसकी जगह लेती है: यह समुद्री समीर है, एक संवहन धारा। रात में यह उलट जाती है और थल समीर बहती है।",
  "t4.car":"धूप कार तक विकिरण से पहुँचती है (यहाँ लगभग {sun} W सोखी जाती है)। काँच धूप को अंदर आने देता है पर ऊष्मा को रोक लेता है, इसलिए बंद कार ख़तरनाक रूप से गर्म हो सकती है। बच्चों या पालतू जानवरों को कभी अंदर न छोड़ें।",
  "t4.pot":"पानी घड़े के बारीक छिद्रों से रिसकर बाहर वाष्पित होता है और ऊष्मा ले जाता है। यह ठंडक गर्म कमरे से आने वाली ऊष्मा को संतुलित करती है, इसलिए बिना बिजली के पानी ठंडा रहता है।",
  "ex.flask":"🥤 चाय गरम रखने वाला थर्मस","path.flask":"डाट से होकर, 2 cm","t4.flask":"थर्मस तीनों रास्ते रोकने के लिए बना है: दीवारों के बीच का निर्वात चालन और संवहन रोकता है, चमकीली दीवारें विकिरण लौटा देती हैं, और डाट ऊष्मा का कुचालक है। अभी हानि: चालन {pc} W, संवहन {pv} W, विकिरण {pr} W।","t6":"डिज़ाइन चुनौती: ऊष्मा अंदर रखने (थर्मस, टिफ़िन) या ज़्यादा अंदर आने देने (सौर कुकर) के लिए एक बार में एक रास्ता बदलो: कुचालक की मोटी परत, रुकी हुई हवा, चमकीली या काली सतह। हर रूप को कुछ-कुछ मिनट पर तापमापी से परखो और वक्रों की तुलना करो।","c.vac":"निर्वात","c.shiny":"चमकीली दीवारें","q6":"डिज़ाइन परीक्षण: टिफ़िन की परत, क्षेत्रफल {A} m², ΔT = {dT} °C। परत 1: {m1}, k = {k1} W/m·°C, {d1} cm मोटी। परत 2: {m2}, k = {k2} W/m·°C, {d2} cm मोटी। कौन ऊष्मा धीरे खोती है?","a6":"{m}: लगभग {P} W","m6.foam":"फ़ोम","m6.card":"गत्ता","m6.wool":"ऊनी नमदा","m6.cloth":"सूती कपड़ा",
  "q1":"बोर्ड पर: ऊष्मा का चालन {path} होता है। k = {k} W/(m·°C), क्षेत्रफल {A} m², एक ओर {T} °C और दूसरी ओर {T0} °C। ऊष्मा प्रवाह की दर ज्ञात कीजिए।",
  "q2":"धूप वाली {A} m² की दीवार {T} °C पर है और हवा 30 °C पर। संवहन गुणांक h = {h} W/(m²·°C) है। दीवार हर सेकंड हवा को कितनी ऊष्मा देती है?",
  "q3":"एक गर्म प्लेट {T} K पर {P} W विकिरित करती है। {T2} K पर वह कितना विकिरित करेगी (परिवेश बहुत ठंडा हो)?",
  "q4":"एक ही नाप की दो छड़ें: {m1} (k = {k1}) और {m2} (k = {k2})। समान तापांतर पर {m1} की छड़ से ऊष्मा कितने गुना तेज़ बहेगी?",
  "m.copper":"ताँबा","m.steel":"स्टील","m.aluminium":"ऐलुमिनियम","m.glass":"काँच","m.wood":"लकड़ी",
  "c.cond":"चालन","c.conv":"संवहन","c.rad":"विकिरण","c.sun":"धूप","c.out":"ऊष्मा बाहर","c.in":"ऊष्मा भीतर","c.none":"कुल प्रवाह नहीं","c.land":"ज़मीन","c.sea":"समुद्र","c.evap":"वाष्पन",
  "ex.iron":"👔 ठंडी होती इस्त्री","path.iron":"प्लास्टिक के हत्थे से, 2 cm","v.K":"शीतलन स्थिरांक K","v.rate":"अभी शीतलन दर K(T − T₀)","v.T10":"10 मिनट बाद ताप","t4.iron":"न्यूटन का शीतलन नियम: इस्त्री पहले तेज़ी से और फिर धीरे ठंडी होती है। अभी उसकी शीतलन दर K(T − T₀) = {rate} °C/मिनट है, और 10 मिनट बाद वह लगभग {T10} °C पर होगी।","t5":"न्यूटन का शीतलन नियम: ताप का अंतर कम हो तो ऊष्मा हानि की दर उसके समानुपाती होती है, dT/dt = −K(T − T₀)। यहाँ ΔT = {dT} °C; इसे आधा, {dT2} °C करें तो वस्तु आधी दर से ठंडी होती है।","q5":"एक वस्तु {o} °C के कमरे में {t} मिनट में {a} °C से {b} °C तक ठंडी होती है। न्यूटन के शीतलन नियम से, {b} °C से {c} °C तक ठंडी होने में कितना समय लगेगा?","u.min":"मिनट"
 },
 te:{
  "t7":"ఉష్ణ వాహకత k (W/m·K) ఉష్ణం ఎంత వేగంగా ప్రవహిస్తుందో నిర్ణయిస్తుంది: P = k A ΔT ÷ L. రాగి ≈ 400, గాజు ≈ 0.8, ఇటుక ≈ 0.6, నిశ్చల గాలి ≈ 0.025. రెండు పొరల గాజు మధ్య గాలి చిక్కుకుంటుంది; అమెరికాలో R-విలువ (L ÷ k) వాడతారు, ఎక్కువ R అంటే మంచి ఉష్ణ నిరోధం.","q7":"ఒక కిటికీ గాజు వైశాల్యం {A} m², మందం {L} mm. లోపలి ఉపరితలం బయటి దానికంటే {dT} °C వేడిగా ఉంది. ప్రతి సెకనుకు దాని ద్వారా ఎంత ఉష్ణం ప్రవహిస్తుంది? (k = 0.8 W/m·K)",
  "name":"ఉష్ణ ప్రసారం: వహనం, సంవహనం, వికిరణం",
  "fsub":"వహనం P = kAΔT ÷ d · సంవహనం P = hAΔT · వికిరణం P = εσA(T⁴ − T₀⁴), T కెల్విన్‌లో",
  "idea":"ఉష్ణం ఎప్పుడూ వేడి నుంచి చల్లని వైపు మూడు విధాలుగా ప్రవహిస్తుంది: ఘనపదార్థాల ద్వారా వహనం, కదిలే ద్రవాలు, వాయువుల ద్వారా సంవహనం, ఏ యానకం అవసరం లేని వికిరణం.",
  "p.T":"వస్తువు ఉష్ణోగ్రత T","p.T0":"పరిసరాలు T₀","p.A":"వైశాల్యం A",
  "ex.spoon":"🥄 వేడి టీలో ఉక్కు చెంచా","ex.breeze":"🏖️ సముద్ర తీరంలో సముద్రపు గాలి","ex.car":"🚗 ఎండలో నిలిపిన కారు","ex.pot":"🏺 పాఠశాలలో నీటి మట్టి కుండ",
  "v.T":"వస్తువు","v.T0":"పరిసరాలు","v.pc":"వహనం","v.pv":"సంవహనం","v.pr":"వికిరణం","v.ps":"గ్రహించిన సూర్యకాంతి","v.big":"అతిపెద్ద ప్రవాహం",
  "path.spoon":"ఉక్కు చెంచా పొడవునా, 15 cm","path.breeze":"ఇసుక లోపలికి, 10 cm","path.car":"పైకప్పు లోపలి పొర ద్వారా, 1 cm","path.pot":"మట్టి గోడ ద్వారా, 1.5 cm",
  "dir.out":"వస్తువు నుంచి బయటకు","dir.in":"వస్తువు లోపలికి",
  "t1":"వస్తువు {T} °C వద్ద, పరిసరాలు {T0} °C వద్ద ఉన్నాయి, కాబట్టి ఉష్ణం {dir} ప్రవహిస్తుంది: వహనం {pc} W, సంవహనం {pv} W, వికిరణం {pr} W.",
  "t1z":"వస్తువు, పరిసరాలు రెండూ {T} °C వద్ద ఉన్నాయి, కాబట్టి మూడు విధాలలో దేని ద్వారానూ నికర ఉష్ణం ప్రవహించదు.",
  "t2":"వహనంలో ఘనపదార్థం లోపల శక్తి కణం నుంచి కణానికి వెళ్తుంది; సంవహనంలో కదిలే ద్రవం లేదా వాయువు దాన్ని మోసుకెళ్తుంది; వికిరణానికి యానకం అవసరం లేదు, అందుకే సూర్యకాంతి శూన్య అంతరిక్షాన్ని దాటుతుంది.",
  "t3":"అడగండి: ఉన్ని స్వెటర్ మనల్ని ఎందుకు వెచ్చగా ఉంచుతుంది? (అది కదలని గాలిని బంధిస్తుంది; గాలి ఉష్ణ బంధకం, సంవహనాన్నీ ఆపుతుంది.)",
  "t4.spoon":"ఉక్కు చెంచా పిడి వహనం వల్ల వేడెక్కుతుంది (ఇక్కడ {pc} W); చెక్క లేదా ప్లాస్టిక్ చెంచా చల్లగా ఉంటుంది, ఎందుకంటే అవి ఉష్ణ బంధకాలు. అందుకే బాణలి పిడులు ప్లాస్టిక్ లేదా చెక్కతో చేస్తారు.",
  "t4.breeze":"పగలు ఇసుక సముద్రం కంటే త్వరగా వేడెక్కుతుంది. నేలపై వేడి గాలి పైకి లేస్తుంది, సముద్రం నుంచి చల్లని గాలి ఆ స్థానాన్ని భర్తీ చేస్తుంది: ఇదే సముద్రపు గాలి, ఒక సంవహన ప్రవాహం. రాత్రి ఇది తిరగబడి భూ పవనం వీస్తుంది.",
  "t4.car":"సూర్యకాంతి కారును వికిరణం ద్వారా చేరుతుంది (ఇక్కడ సుమారు {sun} W గ్రహించబడుతుంది). గాజు సూర్యకాంతిని లోపలికి రానిస్తుంది కానీ ఉష్ణాన్ని బంధిస్తుంది, కాబట్టి మూసిన కారు ప్రమాదకరంగా వేడెక్కుతుంది. పిల్లల్ని, పెంపుడు జంతువుల్ని ఎప్పుడూ లోపల వదలకండి.",
  "t4.pot":"కుండ సూక్ష్మ రంధ్రాల ద్వారా నీరు బయటకు ఊరి ఆవిరవుతూ ఉష్ణాన్ని తీసుకుపోతుంది. ఈ చల్లదనం వేడి గది నుంచి వచ్చే ఉష్ణాన్ని సమతుల్యం చేస్తుంది, కాబట్టి విద్యుత్ లేకుండానే నీరు చల్లగా ఉంటుంది.",
  "ex.flask":"🥤 టీని వేడిగా ఉంచే థర్మస్","path.flask":"బిరడా ద్వారా, 2 cm","t4.flask":"థర్మస్ మూడు మార్గాలనూ తగ్గించేలా రూపొందించబడింది: గోడల మధ్య శూన్యం వహనం, సంవహనాన్ని ఆపుతుంది, మెరిసే గోడలు వికిరణాన్ని వెనక్కి పంపుతాయి, బిరడా ఉష్ణ బంధకం. ఇప్పటి నష్టం: వహనం {pc} W, సంవహనం {pv} W, వికిరణం {pr} W.","t6":"డిజైన్ సవాలు: వేడిని లోపల ఉంచడానికి (థర్మస్, టిఫిన్) లేదా ఎక్కువ లోపలికి రానివ్వడానికి (సౌర కుక్కర్) ఒకసారి ఒక మార్గం మార్చండి: బంధక పదార్థపు మందమైన పొర, కదలని గాలి, మెరిసే లేదా నల్లని ఉపరితలం. ప్రతి రూపాన్ని కొన్ని నిమిషాలకోసారి ఉష్ణమాపకంతో పరీక్షించి వక్రాలను పోల్చండి.","c.vac":"శూన్య ఖాళీ","c.shiny":"మెరిసే గోడలు","q6":"డిజైన్ పరీక్ష: టిఫిన్ లోపలి పొర వైశాల్యం {A} m², ΔT = {dT} °C. పొర 1: {m1}, k = {k1} W/m·°C, {d1} cm మందం. పొర 2: {m2}, k = {k2} W/m·°C, {d2} cm మందం. ఏది వేడిని నెమ్మదిగా కోల్పోతుంది?","a6":"{m}: సుమారు {P} W","m6.foam":"ఫోమ్","m6.card":"అట్ట","m6.wool":"ఉన్ని నమదా","m6.cloth":"నూలు గుడ్డ",
  "q1":"బోర్డుపై: ఉష్ణం {path} వహనం చెందుతుంది. k = {k} W/(m·°C), వైశాల్యం {A} m², ఒక వైపు {T} °C, మరో వైపు {T0} °C. ఉష్ణ ప్రవాహ రేటు కనుగొనండి.",
  "q2":"ఎండ పడే {A} m² గోడ {T} °C వద్ద, గాలి 30 °C వద్ద ఉంది. సంవహన గుణకం h = {h} W/(m²·°C). గోడ ప్రతి సెకనుకు గాలికి ఎంత ఉష్ణం కోల్పోతుంది?",
  "q3":"ఒక వేడి పలక {T} K వద్ద {P} W వికిరణం చేస్తుంది. {T2} K వద్ద అది ఎంత వికిరణం చేస్తుంది (పరిసరాలు చాలా చల్లగా ఉంటే)?",
  "q4":"ఒకే పరిమాణం గల రెండు కడ్డీలు: {m1} (k = {k1}), {m2} (k = {k2}). ఒకే ఉష్ణోగ్రత తేడాకు {m1} కడ్డీ ద్వారా ఉష్ణం ఎన్ని రెట్లు వేగంగా ప్రవహిస్తుంది?",
  "m.copper":"రాగి","m.steel":"ఉక్కు","m.aluminium":"అల్యూమినియం","m.glass":"గాజు","m.wood":"చెక్క",
  "c.cond":"వహనం","c.conv":"సంవహనం","c.rad":"వికిరణం","c.sun":"సూర్యకాంతి","c.out":"ఉష్ణం బయటకు","c.in":"ఉష్ణం లోపలికి","c.none":"నికర ప్రవాహం లేదు","c.land":"నేల","c.sea":"సముద్రం","c.evap":"బాష్పీభవనం",
  "ex.iron":"👔 చల్లబడుతున్న ఇస్త్రీ పెట్టె","path.iron":"ప్లాస్టిక్ పిడి ద్వారా, 2 cm","v.K":"శీతలీకరణ స్థిరాంకం K","v.rate":"ఇప్పటి శీతలీకరణ రేటు K(T − T₀)","v.T10":"10 నిమిషాల తర్వాత ఉష్ణోగ్రత","t4.iron":"న్యూటన్ శీతలీకరణ నియమం: ఇస్త్రీ పెట్టె మొదట వేగంగా, తర్వాత నెమ్మదిగా చల్లబడుతుంది. ఇప్పుడు దాని శీతలీకరణ రేటు K(T − T₀) = {rate} °C/నిమిషం, 10 నిమిషాల తర్వాత అది దాదాపు {T10} °C.","t5":"న్యూటన్ శీతలీకరణ నియమం: ఉష్ణోగ్రత తేడా తక్కువగా ఉంటే ఉష్ణ నష్ట రేటు దానికి అనులోమానుపాతం, dT/dt = −K(T − T₀). ఇక్కడ ΔT = {dT} °C; దాన్ని సగం, {dT2} °C చేస్తే వస్తువు సగం వేగంతో చల్లబడుతుంది.","q5":"ఒక వస్తువు {o} °C గదిలో {t} నిమిషాల్లో {a} °C నుండి {b} °C కి చల్లబడింది. న్యూటన్ శీతలీకరణ నియమంతో, {b} °C నుండి {c} °C కి చల్లబడటానికి ఎంత సమయం పడుతుంది?","u.min":"నిమి"
 },
 ta:{
  "t7":"வெப்பக் கடத்துத்திறன் k (W/m·K) வெப்பம் எவ்வளவு வேகமாகக் கடத்தப்படுகிறது என்பதைத் தீர்மானிக்கிறது: P = k A ΔT ÷ L. செம்பு ≈ 400, கண்ணாடி ≈ 0.8, செங்கல் ≈ 0.6, அசையாக் காற்று ≈ 0.025. இரட்டைக் கண்ணாடி இடையே காற்றைச் சிறைப்படுத்துகிறது; அமெரிக்காவில் R-மதிப்பு (L ÷ k) சொல்லப்படுகிறது, அதிக R என்றால் சிறந்த காப்பு.","q7":"ஒரு சன்னல் கண்ணாடியின் பரப்பு {A} m², தடிமன் {L} mm. உள் மேற்பரப்பு வெளிப்பரப்பைவிட {dT} °C சூடாக உள்ளது. ஒவ்வொரு வினாடியும் அதன் வழியே எவ்வளவு வெப்பம் கடத்தப்படுகிறது? (k = 0.8 W/m·K)",
  "name":"வெப்பப் பரிமாற்றம்: கடத்தல், சலனம், கதிர்வீச்சு",
  "fsub":"கடத்தல் P = kAΔT ÷ d · சலனம் P = hAΔT · கதிர்வீச்சு P = εσA(T⁴ − T₀⁴), T கெல்வினில்",
  "idea":"வெப்பம் எப்போதும் சூடானதிலிருந்து குளிர்ந்ததை நோக்கி மூன்று வழிகளில் பாய்கிறது: திடப்பொருள்களில் கடத்தல், நகரும் திரவங்கள், வாயுக்களால் சலனம், எந்தப் பொருளும் தேவையில்லாத கதிர்வீச்சு.",
  "p.T":"பொருளின் வெப்பநிலை T","p.T0":"சுற்றுப்புறம் T₀","p.A":"பரப்பு A",
  "ex.spoon":"🥄 சூடான தேநீரில் எஃகு கரண்டி","ex.breeze":"🏖️ கடற்கரையில் கடற்காற்று","ex.car":"🚗 வெயிலில் நிறுத்திய கார்","ex.pot":"🏺 பள்ளியில் மண் பானை நீர்",
  "v.T":"பொருள்","v.T0":"சுற்றுப்புறம்","v.pc":"கடத்தல்","v.pv":"சலனம்","v.pr":"கதிர்வீச்சு","v.ps":"உறிஞ்சிய சூரிய ஒளி","v.big":"மிகப் பெரிய ஓட்டம்",
  "path.spoon":"எஃகு கரண்டியின் நீளத்தில், 15 cm","path.breeze":"மணலுக்குள், 10 cm","path.car":"கூரையின் உள் அடுக்கு வழியாக, 1 cm","path.pot":"மண் சுவர் வழியாக, 1.5 cm",
  "dir.out":"பொருளிலிருந்து வெளியே","dir.in":"பொருளுக்குள்",
  "t1":"பொருள் {T} °C இலும் சுற்றுப்புறம் {T0} °C இலும் உள்ளன; எனவே வெப்பம் {dir} பாய்கிறது: கடத்தல் {pc} W, சலனம் {pv} W, கதிர்வீச்சு {pr} W.",
  "t1z":"பொருளும் சுற்றுப்புறமும் {T} °C இல் உள்ளன; எனவே மூன்று வழிகளிலும் நிகர வெப்ப ஓட்டம் இல்லை.",
  "t2":"கடத்தலில் ஆற்றல் திடப்பொருளுக்குள் துகளிலிருந்து துகளுக்குச் செல்கிறது; சலனத்தில் நகரும் திரவமோ வாயுவோ அதைச் சுமந்து செல்கிறது; கதிர்வீச்சுக்கு ஊடகம் தேவையில்லை, அதனால்தான் சூரிய ஒளி வெற்று விண்வெளியைக் கடக்கிறது.",
  "t3":"கேளுங்கள்: கம்பளி ஸ்வெட்டர் ஏன் நம்மைக் கதகதப்பாக வைக்கிறது? (அது அசையாத காற்றைப் பிடித்து வைக்கிறது; காற்று வெப்பத்தை மோசமாகக் கடத்தும், சலனமும் தடுக்கப்படுகிறது.)",
  "t4.spoon":"எஃகு கரண்டியின் கைப்பிடி கடத்தலால் சூடாகிறது (இங்கே {pc} W); மரக் கரண்டியோ நெகிழிக் கரண்டியோ குளிர்ந்தே இருக்கும், ஏனெனில் அவை வெப்பத்தை மோசமாகக் கடத்துகின்றன. அதனால்தான் வாணலிக் கைப்பிடிகள் நெகிழி அல்லது மரத்தால் ஆனவை.",
  "t4.breeze":"பகலில் மணல் கடலை விட வேகமாகச் சூடாகிறது. நிலத்தின் மேல் உள்ள சூடான காற்று மேலே எழ, கடலிலிருந்து குளிர்ந்த காற்று அந்த இடத்தை நிரப்புகிறது: இதுவே கடற்காற்று, ஒரு சலன ஓட்டம். இரவில் இது திரும்பி நிலக்காற்று வீசுகிறது.",
  "t4.car":"சூரிய ஒளி காரைக் கதிர்வீச்சால் அடைகிறது (இங்கே சுமார் {sun} W உறிஞ்சப்படுகிறது). கண்ணாடி சூரிய ஒளியை உள்ளே விடுகிறது, ஆனால் வெப்பத்தைச் சிறைப்படுத்துகிறது; எனவே மூடிய கார் ஆபத்தான அளவு சூடாகலாம். குழந்தைகளையோ செல்லப்பிராணிகளையோ ஒருபோதும் உள்ளே விடாதீர்கள்.",
  "t4.pot":"பானையின் நுண்துளைகள் வழியாக நீர் கசிந்து வெளியே ஆவியாகி வெப்பத்தை எடுத்துச் செல்கிறது. இந்தக் குளிர்ச்சி சூடான அறையிலிருந்து வரும் வெப்பத்தைச் சமன்செய்கிறது; எனவே மின்சாரம் இல்லாமலே நீர் குளிர்ச்சியாக இருக்கிறது.",
  "ex.flask":"🥤 தேநீரைச் சூடாக வைக்கும் வெற்றிடக் குடுவை","path.flask":"மூடி வழியே, 2 cm","t4.flask":"வெற்றிடக் குடுவை மூன்று வழிகளையும் குறைக்க வடிவமைக்கப்பட்டது: சுவர்களுக்கு இடையிலான வெற்றிடம் கடத்தலையும் சலனத்தையும் தடுக்கிறது, பளபளக்கும் சுவர்கள் கதிர்வீச்சைத் திருப்பி அனுப்புகின்றன, மூடி வெப்பத்தை மோசமாகக் கடத்தும். இப்போது இழப்பு: கடத்தல் {pc} W, சலனம் {pv} W, கதிர்வீச்சு {pr} W.","t6":"வடிவமைப்புச் சவால்: வெப்பத்தை உள்ளே வைக்க (குடுவை, உணவுப் பெட்டி) அல்லது அதிகம் உள்ளே விட (சூரிய அடுப்பு) ஒரு நேரத்தில் ஒரு வழியை மாற்று: அரிதிற்கடத்தியின் தடித்த அடுக்கு, அசையாத காற்று, பளபளக்கும் அல்லது கருப்பு மேற்பரப்பு. ஒவ்வொரு வடிவத்தையும் சில நிமிடங்களுக்கு ஒருமுறை வெப்பமானியால் சோதித்து வளைவுகளை ஒப்பிடு.","c.vac":"வெற்றிட இடைவெளி","c.shiny":"பளபளக்கும் சுவர்","q6":"வடிவமைப்புச் சோதனை: உணவுப் பெட்டி உள்ளடுக்கு, பரப்பு {A} m², ΔT = {dT} °C. அடுக்கு 1: {m1}, k = {k1} W/m·°C, தடிமன் {d1} cm. அடுக்கு 2: {m2}, k = {k2} W/m·°C, தடிமன் {d2} cm. எது வெப்பத்தை மெதுவாக இழக்கும்?","a6":"{m}: சுமார் {P} W","m6.foam":"நுரை","m6.card":"அட்டை","m6.wool":"கம்பளித் துணி","m6.cloth":"பருத்தித் துணி",
  "q1":"பலகையில்: வெப்பம் {path} கடத்தப்படுகிறது. k = {k} W/(m·°C), பரப்பு {A} m², ஒரு பக்கம் {T} °C, மறு பக்கம் {T0} °C. வெப்ப ஓட்ட வீதத்தைக் காண்க.",
  "q2":"வெயில் படும் {A} m² சுவர் {T} °C இலும் காற்று 30 °C இலும் உள்ளன. சலனக் குணகம் h = {h} W/(m²·°C). சுவர் ஒவ்வொரு வினாடியும் காற்றுக்கு எவ்வளவு வெப்பத்தை இழக்கிறது?",
  "q3":"ஒரு சூடான தட்டு {T} K இல் {P} W கதிர்வீசுகிறது. {T2} K இல் அது எவ்வளவு கதிர்வீசும் (சுற்றுப்புறம் மிகக் குளிர் எனில்)?",
  "q4":"ஒரே அளவுள்ள இரண்டு கம்பிகள்: {m1} (k = {k1}), {m2} (k = {k2}). ஒரே வெப்பநிலை வேறுபாட்டில் {m1} கம்பி வழியே வெப்பம் எத்தனை மடங்கு வேகமாகப் பாயும்?",
  "m.copper":"தாமிரம்","m.steel":"எஃகு","m.aluminium":"அலுமினியம்","m.glass":"கண்ணாடி","m.wood":"மரம்",
  "c.cond":"கடத்தல்","c.conv":"சலனம்","c.rad":"கதிர்வீச்சு","c.sun":"சூரிய ஒளி","c.out":"வெப்பம் வெளியே","c.in":"வெப்பம் உள்ளே","c.none":"நிகர ஓட்டம் இல்லை","c.land":"நிலம்","c.sea":"கடல்","c.evap":"ஆவியாதல்",
  "ex.iron":"👔 குளிரும் இஸ்திரிப் பெட்டி","path.iron":"நெகிழிக் கைப்பிடி வழியே, 2 cm","v.K":"குளிர்தல் மாறிலி K","v.rate":"இப்போதைய குளிர்தல் வீதம் K(T − T₀)","v.T10":"10 நிமிடம் கழித்து வெப்பநிலை","t4.iron":"நியூட்டன் குளிர்தல் விதி: இஸ்திரிப் பெட்டி முதலில் வேகமாகவும் பிறகு மெதுவாகவும் குளிர்கிறது. இப்போது அதன் குளிர்தல் வீதம் K(T − T₀) = {rate} °C/நிமிடம், 10 நிமிடம் கழித்து அது சுமார் {T10} °C.","t5":"நியூட்டன் குளிர்தல் விதி: வெப்பநிலை வேறுபாடு சிறியதாக இருந்தால் வெப்ப இழப்பு வீதம் அதற்கு நேர்விகிதத்தில் இருக்கும், dT/dt = −K(T − T₀). இங்கே ΔT = {dT} °C; அதைப் பாதியாக்கி {dT2} °C ஆக்கினால் பொருள் பாதி வேகத்தில் குளிர்கிறது.","q5":"ஒரு பொருள் {o} °C அறையில் {t} நிமிடங்களில் {a} °C இலிருந்து {b} °C க்குக் குளிர்கிறது. நியூட்டன் குளிர்தல் விதிப்படி, {b} °C இலிருந்து {c} °C க்குக் குளிர எவ்வளவு நேரம் ஆகும்?","u.min":"நிமி"
 },
 kn:{
  "t7":"ಉಷ್ಣ ವಾಹಕತೆ k (W/m·K) ಉಷ್ಣ ಎಷ್ಟು ವೇಗವಾಗಿ ಹರಿಯುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ: P = k A ΔT ÷ L. ತಾಮ್ರ ≈ 400, ಗಾಜು ≈ 0.8, ಇಟ್ಟಿಗೆ ≈ 0.6, ನಿಶ್ಚಲ ಗಾಳಿ ≈ 0.025. ಎರಡು ಪದರದ ಗಾಜಿನ ನಡುವೆ ಗಾಳಿ ಸಿಕ್ಕಿಕೊಳ್ಳುತ್ತದೆ; ಅಮೆರಿಕದಲ್ಲಿ R-ಮೌಲ್ಯ (L ÷ k) ಹೇಳುತ್ತಾರೆ, ಹೆಚ್ಚು R ಎಂದರೆ ಉತ್ತಮ ನಿರೋಧನ.","q7":"ಕಿಟಕಿಯ ಗಾಜಿನ ವಿಸ್ತೀರ್ಣ {A} m², ದಪ್ಪ {L} mm. ಒಳಮೈ ಹೊರಮೈಗಿಂತ {dT} °C ಬಿಸಿಯಾಗಿದೆ. ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅದರ ಮೂಲಕ ಎಷ್ಟು ಉಷ್ಣ ವಹನವಾಗುತ್ತದೆ? (k = 0.8 W/m·K)",
  "name":"ಉಷ್ಣ ವರ್ಗಾವಣೆ: ವಹನ, ಸಂವಹನ, ವಿಕಿರಣ",
  "fsub":"ವಹನ P = kAΔT ÷ d · ಸಂವಹನ P = hAΔT · ವಿಕಿರಣ P = εσA(T⁴ − T₀⁴), T ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ",
  "idea":"ಉಷ್ಣ ಯಾವಾಗಲೂ ಬಿಸಿಯಿಂದ ತಣ್ಣಗಿನದರ ಕಡೆಗೆ ಮೂರು ರೀತಿಗಳಲ್ಲಿ ಹರಿಯುತ್ತದೆ: ಘನವಸ್ತುಗಳಲ್ಲಿ ವಹನ, ಚಲಿಸುವ ದ್ರವ ಮತ್ತು ಅನಿಲಗಳಿಂದ ಸಂವಹನ, ಯಾವ ಮಾಧ್ಯಮವೂ ಬೇಡದ ವಿಕಿರಣ.",
  "p.T":"ವಸ್ತುವಿನ ತಾಪ T","p.T0":"ಸುತ್ತಮುತ್ತಲಿನ ತಾಪ T₀","p.A":"ವಿಸ್ತೀರ್ಣ A",
  "ex.spoon":"🥄 ಬಿಸಿ ಚಹಾದಲ್ಲಿ ಉಕ್ಕಿನ ಚಮಚ","ex.breeze":"🏖️ ಕಡಲತೀರದಲ್ಲಿ ಕಡಲ ಗಾಳಿ","ex.car":"🚗 ಬಿಸಿಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸಿದ ಕಾರು","ex.pot":"🏺 ಶಾಲೆಯಲ್ಲಿ ನೀರಿನ ಮಣ್ಣಿನ ಮಡಕೆ",
  "v.T":"ವಸ್ತು","v.T0":"ಸುತ್ತಮುತ್ತ","v.pc":"ವಹನ","v.pv":"ಸಂವಹನ","v.pr":"ವಿಕಿರಣ","v.ps":"ಹೀರಿದ ಸೂರ್ಯನ ಬೆಳಕು","v.big":"ಅತಿ ದೊಡ್ಡ ಹರಿವು",
  "path.spoon":"ಉಕ್ಕಿನ ಚಮಚದ ಉದ್ದಕ್ಕೂ, 15 cm","path.breeze":"ಮರಳಿನೊಳಗೆ, 10 cm","path.car":"ಛಾವಣಿಯ ಒಳಪದರದ ಮೂಲಕ, 1 cm","path.pot":"ಮಣ್ಣಿನ ಗೋಡೆಯ ಮೂಲಕ, 1.5 cm",
  "dir.out":"ವಸ್ತುವಿನಿಂದ ಹೊರಗೆ","dir.in":"ವಸ್ತುವಿನೊಳಗೆ",
  "t1":"ವಸ್ತು {T} °C ನಲ್ಲಿ, ಸುತ್ತಮುತ್ತ {T0} °C ನಲ್ಲಿ ಇವೆ; ಆದ್ದರಿಂದ ಉಷ್ಣ {dir} ಹರಿಯುತ್ತದೆ: ವಹನ {pc} W, ಸಂವಹನ {pv} W, ವಿಕಿರಣ {pr} W.",
  "t1z":"ವಸ್ತು ಮತ್ತು ಸುತ್ತಮುತ್ತ ಎರಡೂ {T} °C ನಲ್ಲಿವೆ; ಆದ್ದರಿಂದ ಮೂರೂ ರೀತಿಗಳಲ್ಲಿ ನಿವ್ವಳ ಉಷ್ಣ ಹರಿಯುವುದಿಲ್ಲ.",
  "t2":"ವಹನದಲ್ಲಿ ಶಕ್ತಿ ಘನವಸ್ತುವಿನೊಳಗೆ ಕಣದಿಂದ ಕಣಕ್ಕೆ ಹೋಗುತ್ತದೆ; ಸಂವಹನದಲ್ಲಿ ಚಲಿಸುವ ದ್ರವ ಅಥವಾ ಅನಿಲ ಅದನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತದೆ; ವಿಕಿರಣಕ್ಕೆ ಮಾಧ್ಯಮ ಬೇಕಿಲ್ಲ, ಹಾಗಾಗಿ ಸೂರ್ಯನ ಬೆಳಕು ಖಾಲಿ ಆಕಾಶವನ್ನು ದಾಟುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಉಣ್ಣೆಯ ಸ್ವೆಟರ್ ನಮ್ಮನ್ನು ಏಕೆ ಬೆಚ್ಚಗಿಡುತ್ತದೆ? (ಅದು ನಿಶ್ಚಲ ಗಾಳಿಯನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ; ಗಾಳಿ ಉಷ್ಣದ ಅವಾಹಕ, ಸಂವಹನವೂ ತಡೆಯಲ್ಪಡುತ್ತದೆ.)",
  "t4.spoon":"ಉಕ್ಕಿನ ಚಮಚದ ಹಿಡಿ ವಹನದಿಂದ ಬಿಸಿಯಾಗುತ್ತದೆ (ಇಲ್ಲಿ {pc} W); ಮರದ ಅಥವಾ ಪ್ಲಾಸ್ಟಿಕ್ ಚಮಚ ತಣ್ಣಗಿರುತ್ತದೆ, ಏಕೆಂದರೆ ಅವು ಉಷ್ಣದ ಅವಾಹಕಗಳು. ಅದಕ್ಕೇ ಬಾಣಲೆಯ ಹಿಡಿಗಳು ಪ್ಲಾಸ್ಟಿಕ್ ಅಥವಾ ಮರದವು.",
  "t4.breeze":"ಹಗಲಿನಲ್ಲಿ ಮರಳು ಸಮುದ್ರಕ್ಕಿಂತ ಬೇಗ ಬಿಸಿಯಾಗುತ್ತದೆ. ನೆಲದ ಮೇಲಿನ ಬಿಸಿ ಗಾಳಿ ಮೇಲೇರುತ್ತದೆ, ಸಮುದ್ರದ ತಂಪು ಗಾಳಿ ಆ ಜಾಗಕ್ಕೆ ಬರುತ್ತದೆ: ಇದೇ ಕಡಲ ಗಾಳಿ, ಒಂದು ಸಂವಹನ ಪ್ರವಾಹ. ರಾತ್ರಿ ಇದು ತಿರುಗಿ ನೆಲದ ಗಾಳಿ ಬೀಸುತ್ತದೆ.",
  "t4.car":"ಸೂರ್ಯನ ಬೆಳಕು ಕಾರನ್ನು ವಿಕಿರಣದ ಮೂಲಕ ತಲುಪುತ್ತದೆ (ಇಲ್ಲಿ ಸುಮಾರು {sun} W ಹೀರಲ್ಪಡುತ್ತದೆ). ಗಾಜು ಬೆಳಕನ್ನು ಒಳಗೆ ಬಿಡುತ್ತದೆ ಆದರೆ ಉಷ್ಣವನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಮುಚ್ಚಿದ ಕಾರು ಅಪಾಯಕಾರಿಯಾಗಿ ಬಿಸಿಯಾಗಬಹುದು. ಮಕ್ಕಳನ್ನು ಅಥವಾ ಸಾಕುಪ್ರಾಣಿಗಳನ್ನು ಎಂದಿಗೂ ಒಳಗೆ ಬಿಡಬೇಡಿ.",
  "t4.pot":"ಮಡಕೆಯ ಸೂಕ್ಷ್ಮ ರಂಧ್ರಗಳ ಮೂಲಕ ನೀರು ಹೊರಗೆ ಜಿನುಗಿ ಆವಿಯಾಗುತ್ತಾ ಉಷ್ಣವನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಈ ತಂಪು ಬಿಸಿ ಕೋಣೆಯಿಂದ ಬರುವ ಉಷ್ಣವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಇಲ್ಲದೆಯೇ ನೀರು ತಂಪಾಗಿರುತ್ತದೆ.",
  "ex.flask":"🥤 ಚಹಾ ಬಿಸಿಯಾಗಿಡುವ ನಿರ್ವಾತ ಫ್ಲಾಸ್ಕ್","path.flask":"ಬಿರಡೆಯ ಮೂಲಕ, 2 cm","t4.flask":"ನಿರ್ವಾತ ಫ್ಲಾಸ್ಕ್ ಮೂರೂ ಮಾರ್ಗಗಳನ್ನು ತಗ್ಗಿಸಲು ವಿನ್ಯಾಸಗೊಂಡಿದೆ: ಗೋಡೆಗಳ ನಡುವಿನ ನಿರ್ವಾತ ವಹನ ಮತ್ತು ಸಂವಹನವನ್ನು ತಡೆಯುತ್ತದೆ, ಹೊಳೆಯುವ ಗೋಡೆಗಳು ವಿಕಿರಣವನ್ನು ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸುತ್ತವೆ, ಬಿರಡೆ ಉಷ್ಣದ ಅವಾಹಕ. ಈಗಿನ ನಷ್ಟ: ವಹನ {pc} W, ಸಂವಹನ {pv} W, ವಿಕಿರಣ {pr} W.","t6":"ವಿನ್ಯಾಸ ಸವಾಲು: ಶಾಖವನ್ನು ಒಳಗೆ ಇಡಲು (ಫ್ಲಾಸ್ಕ್, ಊಟದ ಡಬ್ಬಿ) ಅಥವಾ ಹೆಚ್ಚು ಒಳಗೆ ಬಿಡಲು (ಸೌರ ಒಲೆ) ಒಮ್ಮೆಗೆ ಒಂದು ಮಾರ್ಗ ಬದಲಿಸಿ: ಅವಾಹಕದ ದಪ್ಪ ಪದರ, ನಿಶ್ಚಲ ಗಾಳಿ, ಹೊಳೆಯುವ ಅಥವಾ ಕಪ್ಪು ಮೇಲ್ಮೈ. ಪ್ರತಿ ರೂಪವನ್ನು ಕೆಲವು ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಉಷ್ಣಮಾಪಕದಿಂದ ಪರೀಕ್ಷಿಸಿ ವಕ್ರಗಳನ್ನು ಹೋಲಿಸಿ.","c.vac":"ನಿರ್ವಾತ ಅಂತರ","c.shiny":"ಹೊಳೆಯುವ ಗೋಡೆ","q6":"ವಿನ್ಯಾಸ ಪರೀಕ್ಷೆ: ಊಟದ ಡಬ್ಬಿಯ ಒಳಪದರ, ವಿಸ್ತೀರ್ಣ {A} m², ΔT = {dT} °C. ಪದರ 1: {m1}, k = {k1} W/m·°C, ದಪ್ಪ {d1} cm. ಪದರ 2: {m2}, k = {k2} W/m·°C, ದಪ್ಪ {d2} cm. ಯಾವುದು ಶಾಖವನ್ನು ನಿಧಾನವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?","a6":"{m}: ಸುಮಾರು {P} W","m6.foam":"ಫೋಮ್","m6.card":"ರಟ್ಟು","m6.wool":"ಉಣ್ಣೆಯ ಹಾಸು","m6.cloth":"ಹತ್ತಿ ಬಟ್ಟೆ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಉಷ್ಣ {path} ವಹನವಾಗುತ್ತದೆ. k = {k} W/(m·°C), ವಿಸ್ತೀರ್ಣ {A} m², ಒಂದು ಬದಿ {T} °C, ಇನ್ನೊಂದು ಬದಿ {T0} °C. ಉಷ್ಣ ಹರಿವಿನ ದರವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಬಿಸಿಲು ಬೀಳುವ {A} m² ಗೋಡೆ {T} °C ನಲ್ಲಿ, ಗಾಳಿ 30 °C ನಲ್ಲಿ ಇದೆ. ಸಂವಹನ ಗುಣಾಂಕ h = {h} W/(m²·°C). ಗೋಡೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಗಾಳಿಗೆ ಎಷ್ಟು ಉಷ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "q3":"ಒಂದು ಬಿಸಿ ತಟ್ಟೆ {T} K ನಲ್ಲಿ {P} W ವಿಕಿರಣ ಹೊರಸೂಸುತ್ತದೆ. {T2} K ನಲ್ಲಿ ಅದು ಎಷ್ಟು ಹೊರಸೂಸುತ್ತದೆ (ಸುತ್ತಮುತ್ತ ತುಂಬಾ ತಣ್ಣಗಿದ್ದರೆ)?",
  "q4":"ಒಂದೇ ಗಾತ್ರದ ಎರಡು ಸರಳುಗಳು: {m1} (k = {k1}) ಮತ್ತು {m2} (k = {k2}). ಒಂದೇ ತಾಪ ವ್ಯತ್ಯಾಸದಲ್ಲಿ {m1} ಸರಳಿನ ಮೂಲಕ ಉಷ್ಣ ಎಷ್ಟು ಪಟ್ಟು ವೇಗವಾಗಿ ಹರಿಯುತ್ತದೆ?",
  "m.copper":"ತಾಮ್ರ","m.steel":"ಉಕ್ಕು","m.aluminium":"ಅಲ್ಯೂಮಿನಿಯಂ","m.glass":"ಗಾಜು","m.wood":"ಮರ",
  "c.cond":"ವಹನ","c.conv":"ಸಂವಹನ","c.rad":"ವಿಕಿರಣ","c.sun":"ಸೂರ್ಯನ ಬೆಳಕು","c.out":"ಉಷ್ಣ ಹೊರಗೆ","c.in":"ಉಷ್ಣ ಒಳಗೆ","c.none":"ನಿವ್ವಳ ಹರಿವು ಇಲ್ಲ","c.land":"ನೆಲ","c.sea":"ಸಮುದ್ರ","c.evap":"ಆವಿಯಾಗುವಿಕೆ",
  "ex.iron":"👔 ತಣ್ಣಗಾಗುತ್ತಿರುವ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ","path.iron":"ಪ್ಲಾಸ್ಟಿಕ್ ಹಿಡಿಕೆಯ ಮೂಲಕ, 2 cm","v.K":"ತಂಪಾಗುವ ಸ್ಥಿರಾಂಕ K","v.rate":"ಈಗಿನ ತಂಪಾಗುವ ದರ K(T − T₀)","v.T10":"10 ನಿಮಿಷದ ನಂತರ ತಾಪ","t4.iron":"ನ್ಯೂಟನ್ ತಂಪಾಗುವ ನಿಯಮ: ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ. ಈಗ ಅದರ ತಂಪಾಗುವ ದರ K(T − T₀) = {rate} °C/ನಿಮಿಷ, 10 ನಿಮಿಷದ ನಂತರ ಅದು ಸುಮಾರು {T10} °C.","t5":"ನ್ಯೂಟನ್ ತಂಪಾಗುವ ನಿಯಮ: ತಾಪ ವ್ಯತ್ಯಾಸ ಚಿಕ್ಕದಾಗಿದ್ದರೆ ಉಷ್ಣ ನಷ್ಟದ ದರ ಅದಕ್ಕೆ ಅನುಪಾತೀಯ, dT/dt = −K(T − T₀). ಇಲ್ಲಿ ΔT = {dT} °C; ಅದನ್ನು ಅರ್ಧ, {dT2} °C ಮಾಡಿದರೆ ವಸ್ತು ಅರ್ಧ ವೇಗದಲ್ಲಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","q5":"ಒಂದು ವಸ್ತು {o} °C ಕೋಣೆಯಲ್ಲಿ {t} ನಿಮಿಷಗಳಲ್ಲಿ {a} °C ಯಿಂದ {b} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ. ನ್ಯೂಟನ್ ತಂಪಾಗುವ ನಿಯಮದಿಂದ, {b} °C ಯಿಂದ {c} °C ಗೆ ತಣ್ಣಗಾಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?","u.min":"ನಿಮಿ"
 }
},
kw:{
  en:{law:["heat transfer","conduction","convection","radiation","conductor of heat","insulator","heat flow","heat loss","rate of cooling"],
    ex:{spoon:["spoon","hot tea","ladle"],breeze:["sea breeze","land breeze","seaside"],car:["parked car","car parked","car in the sun","car roof","hot car"," car "],pot:["clay pot","matka","earthen pot","water cooler"],iron:["clothes iron","electric iron","iron box"],flask:["vacuum flask","thermos","insulated bottle","hot-food flask"]},
    param:{T:["temperature"],A:["area"]},hb2:["heat transfer","conduction","convection","radiation","insulator","heat loss","rate of cooling"]},
  es:{law:["transferencia de calor","transmisión del calor","conducción","convección","radiación","aislante","pérdida de calor"],
    ex:{spoon:["cuchara","taza de té","té caliente"],breeze:["brisa marina","brisa terrestre"],car:["coche al sol","carro al sol","auto al sol","coche aparcado","techo del coche"],pot:["vasija de barro","botijo","olla de barro"],iron:["plancha"],flask:["termo","botella aislante"]},
    param:{T:["temperatura"],A:["área"]},hb2:["transferencia de calor","conducción","convección","radiación","aislante","pérdida de calor"]},
  hi:{law:["ऊष्मा स्थानांतरण","ऊष्मा का स्थानांतरण","ऊष्मा संचरण","चालन","संवहन","विकिरण","ऊष्मा का कुचालक","ऊष्मा हानि"],
    ex:{spoon:["चम्मच","चाय"],breeze:["समुद्री समीर","समुद्री हवा","थल समीर"],car:["धूप में कार","धूप में खड़ी कार","कार की छत"],pot:["मिट्टी का घड़ा","मिट्टी के घड़े","घड़ा","घड़े","सुराही","मटका"],iron:["इस्त्री"],flask:["थर्मस","निर्वात फ़्लास्क","फ़्लास्क"]},
    param:{T:["ताप"],A:["क्षेत्रफल"]},hb2:["ऊष्मा स्थानांतरण","ऊष्मा का स्थानांतरण","ऊष्मा संचरण","चालन","संवहन","विकिरण","ऊष्मा हानि"]},
  te:{law:["ఉష్ణ ప్రసార","ఉష్ణ వహన","సంవహన","వికిరణ","ఉష్ణ బంధక","ఉష్ణ నష్ట"],
    ex:{spoon:["చెంచా","స్పూన్","వేడి టీ"],breeze:["సముద్రపు గాలి","భూ పవన","సముద్ర పవన"],car:["ఎండలో కారు","కారు పైకప్పు"],pot:["మట్టి కుండ","కుండ"],iron:["ఇస్త్రీ"],flask:["థర్మస్","ఫ్లాస్క్"]},
    param:{T:["ఉష్ణోగ్రత"],A:["వైశాల్య"]},hb2:["ఉష్ణ ప్రసార","వహన","సంవహన","వికిరణ","ఉష్ణ నష్ట"]},
  ta:{law:["வெப்பப் பரிமாற்ற","வெப்ப பரிமாற்ற","வெப்பக் கடத்தல்","கடத்தல்","சலனம்","கதிர்வீச்சு","வெப்ப இழப்பு"],
    ex:{spoon:["கரண்டி","தேநீர்"],breeze:["கடற்காற்று","நிலக்காற்று"],car:["வெயிலில் கார்","வெயிலில் நிறுத்திய","காரின் கூரை"],pot:["மண் பானை","பானை"],iron:["இஸ்திரி"],flask:["வெற்றிடக் குடுவை","குடுவை","தெர்மாஸ்"]},
    param:{T:["வெப்பநிலை"],A:["பரப்பு"]},hb2:["வெப்பப் பரிமாற்ற","வெப்ப பரிமாற்ற","கடத்தல்","சலனம்","கதிர்வீச்சு","வெப்ப இழப்பு"]},
  kn:{law:["ಉಷ್ಣ ವರ್ಗಾವಣೆ","ಉಷ್ಣ ವಹನ","ಸಂವಹನ","ವಿಕಿರಣ","ಉಷ್ಣದ ಅವಾಹಕ","ಉಷ್ಣ ನಷ್ಟ"],
    ex:{spoon:["ಚಮಚ","ಚಹಾ"],breeze:["ಕಡಲ ಗಾಳಿ","ಕಡಲ್ಗಾಳಿ","ನೆಲದ ಗಾಳಿ"],car:["ಬಿಸಿಲಿನಲ್ಲಿ ಕಾರು","ಕಾರಿನ ಮೇಲ್ಛಾವಣಿ"],pot:["ಮಣ್ಣಿನ ಮಡಕೆ","ಮಡಕೆ","ಹೂಜಿ"],iron:["ಇಸ್ತ್ರಿ"],flask:["ಫ್ಲಾಸ್ಕ್","ಥರ್ಮಾಸ್","ನಿರ್ವಾತ"]},
    param:{T:["ತಾಪ"],A:["ವಿಸ್ತೀರ್ಣ"]},hb2:["ಉಷ್ಣ ವರ್ಗಾವಣೆ","ವಹನ","ಸಂವಹನ","ವಿಕಿರಣ","ಉಷ್ಣ ನಷ್ಟ"]}
}
});
})(window.TB);
