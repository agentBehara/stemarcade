// Energy Changes: Exothermic & Endothermic (ΔH) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,pick}=TB;
const ID='enthalpy', tx=TB.tr(ID);
// substances: molar mass (g/mol) and ΔH per mole of the substance (kJ/mol): burning, rusting or dissolving
const WJ='\u2060', NAOH='Na'+WJ+'OH';   // word joiner: a formula, not an English word
const SUBS=['C₄H₁₀','CH₄','Fe','CO(NH₂)₂','NH₄NO₃',NAOH];
const DATA={'C₄H₁₀':[58,-2877,'burn'],'CH₄':[16,-890,'burn'],'Fe':[56,-412,'rust'],'CO(NH₂)₂':[60,15.1,'dis'],'NH₄NO₃':[80,25.7,'dis'],[NAOH]:[40,-57.1,'neu']};
const C=4.18; // J per g per °C, water
function full(p){ const [M,dH,kind]=DATA[p.sub]||DATA['C₄H₁₀'], n=p.m/M, Q=n*Math.abs(dH), dT=-n*dH*1000/(p.mw*C), Tf=p.T0+dT;
  return {M,dH,kind,n,Q,dT,Tf,exo:dH<0}; }
const tf=f=>f.Tf>100?'100 °C ('+tx('c.boil')+')':fmt(f.Tf)+' °C';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
TB.topic({
id:ID, subj:'chem', ord:16, short:"ΔH < 0 · ΔH > 0",
hint:[],
route:[{re:'exotherm|endotherm|enthalp|δh|heat of (combustion|solution|reaction)|cold pack|ice pack|hand warmer|instant cold|ammonium nitrate|butane|exotérm|endotérm|entalp|butano|nitrato de amonio|compresa fría', kw:'rb', s:6},{re:'(enthalpy|heat) of neutrali|neutrali[sz]ation enthalpy|entalpía de neutralización|calor de neutralización|उदासीनीकरण (एन्थैल्पी|की ऊष्मा)|తటస్థీకరణ (ఎంథాల్పీ|ఉష్ణ)|நடுநிலையாக்கல் (என்தால்பி|வெப்ப)|ತಟಸ್ಥೀಕರಣ(ದ ಉಷ್ಣ| ಎಂಥಾಲ್ಪಿ)', s:8}],
formula:'ΔT = −n × ΔH ÷ (m<sub>w</sub> × c)',
params:{ sub:{l:'p.sub',choice:SUBS}, m:{l:'p.m',u:'g',min:0.5,max:200,step:0.5,kind:'mass'}, mw:{l:'p.mw',u:'g',min:50,max:5000,step:10}, T0:{l:'p.T0',u:'°C',min:0,max:40,step:1} },
examples:[
  {id:'lpg',set:{sub:'C₄H₁₀',m:5,mw:2000,T0:25}},
  {id:'cold',set:{sub:'CO(NH₂)₂',m:60,mw:150,T0:30}},
  {id:'warmer',set:{sub:'Fe',m:10,mw:1000,T0:20}},
  {id:'demo',set:{sub:'NH₄NO₃',m:8,mw:50,T0:25}},
  {id:'neutral',set:{sub:NAOH,m:4,mw:100,T0:25}}
],
calc(p){ return full(p); },
vals(p,r){ return [[tx('v.type'),tx(r.exo?'exo':'endo')+' · '+tx('k.'+r.kind)],['ΔH',fmt(r.dH)+' '+tx('u.kj')],['n',fmt(p.m)+' ÷ '+r.M+' = '+fmt(r.n)+' '+tx('u.mol')],
  [tx(r.exo?'v.out':'v.in'),fmt(r.Q)+' kJ'],['ΔT',(r.dT>0?'+':'')+fmt(r.dT)+' °C'],[tx('v.T'),fmt(p.T0)+' → '+tf(r)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), sk={'C₄H₁₀':'lpg','CH₄':'ch4','Fe':'fe','CO(NH₂)₂':'urea','NH₄NO₃':'an',[NAOH]:'naoh'}[p.sub], nm=sk?S('s.'+sk):p.sub,
    m=fmt(p.m), mw=fmt(p.mw), T0=fmt(p.T0), aH=fmt(Math.abs(r.dH)), dT=fmt(Math.abs(r.dT)), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,mw,T0,nm,dT,M:r.M,n:fmt(r.n),H:aH,Q:fmt(r.Q),Tf:fmt(r.Tf),tf:tf(r)};
  out.push(S(r.kind==='dis'&&ex.id==='cold'?'disCold':'k.'+r.kind,v));
  out.push(S('idea'));
  out.push(S(r.exo?'molesX':'molesN',v));
  out.push(r.exo?(r.Tf>100?S('boil',v):S('exo',v)):S('endo',v)+(r.Tf<0?' '+S('freeze'):''));
  if(ex.id==='demo'||ex.id==='neutral'||r.kind==='neu'||p.sub==='NH₄NO₃') out.push(S('demo'));
  else if(r.kind==='burn') out.push(S('gas'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx(r.exo?'t1x':'t1n',{m:fmt(p.m),s:p.sub,n:fmt(r.n),Q:fmt(r.Q),mw:fmt(p.mw),dT:fmt(Math.abs(r.dT)),T0:fmt(p.T0),Tf:tf(r)}),
  tx(r.exo?'t2x':'t2n'),tx('t3'),tx('t4.'+ex.id),
  tx('t5',{s:p.sub,Q:fmt(r.Q)}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const e=t>=999?1:clamp((t%6)/4,0,1), ease=1-Math.pow(1-e,2), Tnow=p.T0+(clamp(r.Tf,-30,100)-p.T0)*ease, ink=THEME.ink;
  // everyday setting (left)
  const lx=16, lw=290; c.fillStyle=THEME.panel; rr(c,lx,16,lw,508,14); c.fill();
  const hot=r.exo, warm=clamp((Tnow-20)/80,0,1), coldA=clamp((20-Tnow)/25,0,1);
  if(ex.id==='lpg'){ // gas stove with a pot of water
    c.fillStyle='#424242'; c.fillRect(lx+40,380,210,30); c.fillStyle='#616161'; c.fillRect(lx+110,360,70,20);
    for(let k=0;k<7;k++){ const fl=r.kind==='burn'?18+6*Math.sin(t*12+k):0; c.fillStyle='#42a5f5'; c.beginPath(); c.moveTo(lx+105+k*12,360); c.lineTo(lx+111+k*12,360-fl); c.lineTo(lx+117+k*12,360); c.fill(); }
    c.fillStyle='#b0bec5'; c.fillRect(lx+70,240,150,110); c.fillStyle=`rgba(${Math.round(100+155*warm)},${Math.round(170-60*warm)},${Math.round(255-170*warm)},0.7)`; c.fillRect(lx+78,262,134,82);
    if(Tnow>=60) for(let k=0;k<5;k++){ const u=(t*0.5+k/5)%1; c.strokeStyle=`rgba(220,220,220,${0.7-0.6*u})`; c.lineWidth=3; c.beginPath(); c.arc(lx+90+k*28+6*Math.sin(t*2+k),232-u*120,6+8*u,0,7); c.stroke(); }
    label(c,tx('c.flame'),lx+lw/2,440,THEME.vel,14); }
  else if(ex.id==='cold'){ // instant cold pack: squeeze, the inner bag bursts, the pack chills
    c.fillStyle='#e3f2fd'; rr(c,lx+50,170,190,240,22); c.fill(); c.strokeStyle='#90caf9'; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(144,202,249,0.6)'; rr(c,lx+90,230,110,110,14); c.fill();
    const nf=Math.round(3+12*coldA); c.fillStyle='#1565c0'; c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle';
    for(let k=0;k<nf;k++){ const u=(t*0.3+k/nf)%1; c.fillText('❄',lx+60+((k*47)%170),160+u*270); }
    label(c,tx('c.squeeze'),lx+lw/2,120,THEME.vel,14); }
  else if(ex.id==='warmer'){ // iron-powder hand warmer between two hands
    c.fillStyle='#8d6e63'; rr(c,lx+85,220,120,150,16); c.fill(); c.fillStyle='#5d4037'; for(let k=0;k<30;k++) c.fillRect(lx+95+((k*37)%100),232+((k*53)%125),4,4);
    c.fillStyle='#ffcc80'; c.beginPath(); c.ellipse(lx+70,300,34,60,-0.2,0,7); c.fill(); c.beginPath(); c.ellipse(lx+220,300,34,60,0.2,0,7); c.fill();
    for(let k=0;k<4;k++){ const u=(t*0.6+k/4)%1; c.strokeStyle=`rgba(255,120,60,${0.8-0.7*u})`; c.lineWidth=3; c.beginPath(); for(let j=0;j<=12;j++){ const y=210-u*120-j*5, x=lx+105+k*28+5*Math.sin(j+t*4); j?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); }
    label(c,tx('c.air'),lx+lw/2,430,THEME.fric,14); }
  else if(ex.id==='neutral'){ // teacher's lab: acid from a burette into the base in an insulated beaker
    c.fillStyle='#bdbdbd'; c.fillRect(lx+138,88,14,130); c.fillStyle='rgba(255,138,128,0.6)'; c.fillRect(lx+140,96,10,96); c.fillStyle='#757575'; c.fillRect(lx+132,214,26,8);
    for(let k=0;k<3;k++){ const u=t>=999?0.5:((t*0.9+k/3)%1); c.fillStyle='rgba(255,138,128,0.9)'; c.beginPath(); c.arc(lx+145,230+u*52,4,0,7); c.fill(); }
    c.fillStyle='#eceff1'; c.fillRect(lx+60,282,170,140); c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(lx+60,282,170,140);
    c.fillStyle=`rgba(${Math.round(150+105*warm)},${Math.round(200-40*warm)},${Math.round(255-120*warm)},0.75)`; c.fillRect(lx+70,300,150,116);
    c.fillStyle='#263238'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('H⁺ + OH⁻ → H₂O',lx+145,360,140);
    label(c,tx('c.demo'),lx+lw/2,64,THEME.gold,14); label(c,tx('c.goggles'),lx+lw/2,460,ink,13); }
  else { // teacher demo: beaker with a thermometer, frost forming outside
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(lx+70,200); c.lineTo(lx+70,420); c.lineTo(lx+220,420); c.lineTo(lx+220,200); c.stroke();
    c.fillStyle=`rgba(150,200,255,${0.35+0.3*coldA})`; c.fillRect(lx+73,260,144,158);
    const nd=Math.round(14*(1-ease)); c.fillStyle='#fff'; for(let k=0;k<nd;k++) c.fillRect(lx+90+((k*29)%110),395+((k*13)%18),6,6);
    c.strokeStyle='#bdbdbd'; c.lineWidth=4; c.beginPath(); c.moveTo(lx+180+10*Math.sin(t*3),180); c.lineTo(lx+150,410); c.stroke();
    if(coldA>0.2) { c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<8;k++) c.fillRect(lx+64+(k%2)*156,270+k*17,6,6); }
    label(c,tx('c.demo'),lx+lw/2,60,THEME.gold,14); label(c,tx('c.goggles'),lx+lw/2,460,ink,13); }
  // thermometer (left panel, right side)
  const tx0=lx+262, ty0=110, th=300, Y=v=>ty0+th-(clamp(v,-10,100)+10)/110*th;
  c.fillStyle=THEME.grid; rr(c,tx0-8,ty0-8,16,th+16,8); c.fill(); c.fillStyle=hot?'#e53935':'#1e88e5'; c.fillRect(tx0-4,Y(Tnow),8,ty0+th-Y(Tnow)); c.beginPath(); c.arc(tx0,ty0+th+12,12,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([4,3]); c.beginPath(); c.moveTo(tx0-14,Y(p.T0)); c.lineTo(tx0+10,Y(p.T0)); c.stroke(); c.setLineDash([]);
  label(c,fmt(p.T0)+' → '+fmt(Math.min(r.Tf,100))+' °C',lx+lw/2,30,hot?THEME.force:THEME.vel,16);
  // energy profile (middle)
  const gx=322, gy=16, gw=400, gh=508; c.fillStyle=THEME.panel; rr(c,gx,gy,gw,gh,14); c.fill();
  const big=clamp(Math.log10(1+Math.abs(r.dH))/3.5,0.15,1)*170, yR=r.exo?200:350, yP=r.exo?yR+big:yR-big, yTop=Math.min(yR,yP)-70, x0=gx+56, x1=gx+120, xm=gx+200, x2=gx+280, x3=gx+370;
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx+28,gy+40); c.lineTo(gx+28,gy+gh-60); c.lineTo(gx+gw-16,gy+gh-60); c.stroke();
  c.save(); c.translate(gx+16,gy+gh/2); c.rotate(-Math.PI/2); c.fillStyle=ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.energy'),0,0,gh-100); c.restore();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.fillText(tx('c.progress'),gx+gw/2,gy+gh-36,gw-40);
  const H2=(yR+yP)/2-yTop, path=u=>{ if(u<0.2) return [x0+(x1-x0)*u/0.2,yR]; if(u<0.8){ const v=(u-0.2)/0.6, sm=v*v*(3-2*v); return [x1+(x2-x1)*v,yR+(yP-yR)*sm-Math.sin(Math.PI*v)*H2]; } return [x2+(x3-x2)*(u-0.8)/0.2,yP]; };
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); for(let j=0;j<=80;j++){ const [x,y]=path(j/80); j?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  const [bx,by]=path(t>=999?1:(t%5)/5); c.fillStyle=THEME.vel; c.beginPath(); c.arc(bx,by-8,8,0,7); c.fill();
  arrow(c,gx+48,yR,gx+48,yP,r.exo?THEME.force:THEME.vel,null,4);
  label(c,'ΔH = '+fmt(r.dH)+' '+tx('u.kj'),gx+gw/2,gy+60,r.exo?THEME.force:THEME.vel,16);
  label(c,tx('c.react'),x0+50,r.exo?yR-18:yR+18,ink,13); label(c,tx('c.prod'),x3-40,yP-18,ink,13);
  c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.lineWidth=1.5; c.beginPath(); c.moveTo(gx+40,yP); c.lineTo(x2,yP); c.stroke(); c.setLineDash([]);
  label(c,tx('c.ea'),xm,yTop-20,THEME.muted,12);
  label(c,tx(r.exo?'exo':'endo'),gx+gw/2,gy+30,r.exo?THEME.force:THEME.vel,18);
  // numbers (right)
  const nx=738, nw=204; c.fillStyle=THEME.panel; rr(c,nx,16,nw,508,14); c.fill();
  const rows=[[p.sub,''],['M',r.M+' '+tx('u.gm')],['n',fmt(r.n)+' '+tx('u.mol')],['Q',fmt(r.Q)+' kJ'],['ΔT',(r.dT>0?'+':'')+fmt(r.dT)+' °C'],[tx('c.water'),fmt(p.mw)+' g']];
  c.textBaseline='middle'; rows.forEach(([a,b],i)=>{ const y=60+i*44; c.textAlign='left'; c.fillStyle=i?THEME.muted:THEME.gold; c.font=(i?'700 15px ':'800 20px ')+CF; c.fillText(a,nx+16,y,i?70:nw-30);
    c.textAlign='right'; c.fillStyle=ink; c.font='800 16px '+CF; if(b) c.fillText(b,nx+nw-14,y,nw-90); });
  const qb=clamp(Math.log10(1+r.Q)/3,0.03,1)*(nw-32)*ease; c.fillStyle=THEME.grid; c.fillRect(nx+16,340,nw-32,20); c.fillStyle=hot?THEME.force:THEME.vel; c.fillRect(nx+16,340,qb,20);
  c.fillStyle=ink; c.font='700 13px '+CF; c.textAlign='center'; c.fillText(tx(r.exo?'c.out':'c.in'),nx+nw/2,380,nw-20);
  c.fillStyle=hot?THEME.force:THEME.vel; c.font='800 26px '+CF; c.fillText((r.dT>0?'+':'')+fmt(r.dT)+' °C',nx+nw/2,430,nw-20);
  if(r.Tf>100||r.Tf<0){ c.fillStyle=THEME.fric; c.font='700 12px '+CF; c.fillText(tx(r.Tf>100?'c.boil':'c.freeze'),nx+nw/2,470,nw-20); }
  c.textBaseline='alphabetic';
},
problems(p,r){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),s:p.sub,M:r.M,dH:fmt(r.dH),mw:fmt(p.mw),T0:fmt(p.T0)}),
    steps:[`n = ${fmt(p.m)} ÷ ${r.M} = ${fmt(r.n)} ${tx('u.mol')}`,`Q = ${fmt(r.n)} × ${fmt(Math.abs(r.dH))} = ${fmt(r.Q)} kJ`,`ΔT = ${fmt(r.Q)} × 1000 ÷ (${fmt(p.mw)} × 4.18) = ${fmt(Math.abs(r.dT))} °C`,
      tx(r.exo?'s1x':'s1n',{T0:fmt(p.T0),d:fmt(Math.abs(r.dT)),Tf:fmt(r.Tf)})],ans:`Q = ${fmt(r.Q)} kJ · T ≈ ${tf(r)}`};
  const dH2=pick([-890,-286,-57,-2877,+25.7,+15.1,+178,+44]), n2=pick([0.5,2,3,0.25]), ex2=dH2<0;
  const q2={q:tx('q2',{dH:dH2,n:n2}),steps:[tx(ex2?'s2x':'s2n',{dH:dH2}),`Q = ${n2} × ${Math.abs(dH2)} = ${fmt(n2*Math.abs(dH2))} kJ`],ans:tx(ex2?'a2x':'a2n',{Q:fmt(n2*Math.abs(dH2))})};
  const mw3=pick([50,100,200]), T1=pick([22,24,25]), d3=pick([-6,-4,5,8,10]), T2=T1+d3, Q3=mw3*C*Math.abs(d3);
  const q3={q:tx('q3',{mw:mw3,T1,T2}),steps:[`Q = m × c × ΔT = ${mw3} × 4.18 × ${Math.abs(d3)} = ${fmt(Q3)} J`,tx(d3<0?'s3n':'s3x')],ans:`${fmt(Q3/1000)} kJ · ${tx(d3<0?'endo':'exo')}`};
  const mw4=pick([500,1000,2000]), T4=pick([20,25,30]), Q4=mw4*C*(100-T4)/1000, g4=Q4/(890/16);
  const q4={q:tx('q4',{mw:mw4,T:T4}),steps:[`Q = ${mw4} × 4.18 × (100 − ${T4}) ÷ 1000 = ${fmt(Q4)} kJ`,tx('s4b'),`${fmt(Q4)} ÷ 55.6 = ${fmt(g4)} g`],ans:`≈ ${fmt(g4)} g CH₄`};
  // first law: ΔU = q + w
  const q5v=pick([200,350,500,800]), w5=pick([-100,-150,120,-250,60]), u5=q5v+w5;
  const q5={q:tx(w5<0?'q5o':'q5i',{q:q5v,w:Math.abs(w5)}),steps:[tx('s5a'),`ΔU = ${q5v} + (${w5<0?'−'+Math.abs(w5):w5}) = ${u5} J`],ans:`ΔU = ${u5} J`};
  // ΔH = ΔU + Δn(gas) × R × T
  const [e6,dn6,du6]=pick([['CH₄ (g) + 2O₂ (g) → CO₂ (g) + 2H₂O (l)',-2,-885.4],['N₂ (g) + 3H₂ (g) → 2NH₃ (g)',-2,-87.2],['Ca'+WJ+'CO₃ (s) → Ca'+WJ+'O (s) + CO₂ (g)',1,175.8],['C (s) + O₂ (g) → CO₂ (g)',0,-393.5],['H₂ (g) + ½O₂ (g) → H₂O (l)',-1.5,-282.1]]), rt6=dn6*0.008314*298, dh6=du6+rt6;
  const q6={q:tx('q6',{e:e6,u:fmt(du6,1)}),steps:[tx('s6a',{n:fmt(dn6)}),`ΔH = ΔU + Δn × R × T = ${fmt(du6,1)} + (${fmt(dn6)}) × 0.008314 × 298 = ${fmt(dh6,1)} kJ`],ans:tx('a6',{h:fmt(dh6,1)})};
  // enthalpy of neutralisation (teacher's lab): 57.1 kJ per mol of water
  const V7=pick([50,100,200]), n7=V7/1000, Q7=57.1*n7, T7=Q7*1000/(2*V7*4.18);
  const q7={q:tx('q7',{V:V7}),steps:[tx('s7a',{n:fmt(n7)}),`Q = ${fmt(n7)} × 57.1 = ${fmt(Q7,2)} kJ`,`ΔT = ${fmt(Q7*1000,0)} ÷ (${2*V7} × 4.18) = ${fmt(T7,1)} °C`],ans:`Q = ${fmt(Q7,2)} kJ · ΔT ≈ ${fmt(T7,1)} °C`};
  // open, closed or isolated system?
  const k8=pick([[1,'iso'],[2,'open'],[3,'closed'],[4,'open'],[5,'closed'],[6,'open']]);
  const q8={q:tx('q8',{x:tx('sy.'+k8[0])}),steps:[tx('s8a'),tx('ty.'+k8[1]+'.w')],ans:tx('ty.'+k8[1])};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const subs=[[NAOH,KW.sneu],['C₄H₁₀',KW.sbut],['CH₄',KW.smeth],['Fe',KW.siron],['CO(NH₂)₂',KW.surea],['NH₄NO₃',KW.samm]]; for(const [s,l] of subs) if(x.has(q,l)){ setP('sub',s); break; }
  nums.forEach(n=>{ const a=after(x,n), win=a.slice(0,18), isW=x.has(win,KW.water);
    if(n.kind==='angle'||/^(°\s*c|℃|celsius)/.test(a)){ setP('T0',n.v); n.kind=n.kind||'used'; }
    else if(n.kind==='mass'){ const g=n.v*n.f*1000; if(isW) setP('mw',g); else setP('m',g); }
    else if(n.kind==='volume'){ setP('mw',n.v*n.f); }
    else if(!n.kind&&starts(a,KW.gram)){ if(isW) setP('mw',n.v); else setP('m',n.v); n.kind='used'; }
    else if(!n.kind&&starts(a,KW.litre)){ setP('mw',n.v*1000); n.kind='used'; } }); },
tests:[
  ["en","LPG stove: burning 5 g of butane heats 2 kg of water from 25 °C","lpg",{"sub":"C₄H₁₀","m":5,"mw":2000,"T0":25}],
  ["en","instant cold pack: 60 g urea dissolves in 150 g of water at 30 °C","cold",{"sub":"CO(NH₂)₂","m":60,"mw":150,"T0":30}],
  ["en","hand warmer with 10 g of iron powder","warmer",{"sub":"Fe","m":10}],
  ["en","teacher demo: dissolving 8 g ammonium nitrate in 50 mL water","demo",{"sub":"NH₄NO₃","m":8,"mw":50}],
  ["es","compresa fría instantánea con 60 g de urea","cold",{"sub":"CO(NH₂)₂","m":60}],
  ["es","quemar 5 g de butano en una estufa de gas","lpg",{"sub":"C₄H₁₀","m":5}],
  ["hi","एलपीजी जलाना: 5 ग्राम ब्यूटेन, 2 किलो पानी","lpg",{"m":5,"mw":2000}],
  ["hi","अमोनियम नाइट्रेट पानी में घोलना ऊष्माशोषी","demo",{"sub":"NH₄NO₃"}],
  ["te","అమ్మోనియం నైట్రేట్ నీటిలో కరిగించడం ఉష్ణగ్రాహక చర్య","demo",{"sub":"NH₄NO₃"}],
  ["te","చేతులు వెచ్చచేసే సంచి ఇనుప పొడి 10 గ్రాములు","warmer",{"m":10}],
  ["ta","கை சூடாக்கி இரும்புத் தூள் 10 கிராம்","warmer",{"sub":"Fe","m":10}],
  ["ta","எல்பிஜி அடுப்பில் பியூட்டேன் எரிதல்","lpg",{"sub":"C₄H₁₀"}],
  ["kn","ತಕ್ಷಣ ತಂಪು ಚೀಲ ಯೂರಿಯಾ 60 ಗ್ರಾಂ","cold",{"sub":"CO(NH₂)₂","m":60}],
  ["kn","ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ ಕರಗಿಸುವ ಅಂತರುಷ್ಣಕ ಕ್ರಿಯೆ","demo",{"sub":"NH₄NO₃"}],
  ["en","enthalpy of neutralisation: 4 g of sodium hydroxide into 100 mL of dilute acid at 25 °C","neutral",{"sub":"Na⁠OH","m":4,"mw":100,"T0":25}],
  ["es","entalpía de neutralización: 4 g de hidróxido de sodio","neutral",{"sub":"Na⁠OH","m":4}],
  ["hi","उदासीनीकरण एन्थैल्पी: 4 ग्राम सोडियम हाइड्रॉक्साइड","neutral",{"sub":"Na⁠OH","m":4}],
  ["te","తటస్థీకరణ ఎంథాల్పీ: 4 గ్రాముల సోడియం హైడ్రాక్సైడ్","neutral",{"sub":"Na⁠OH","m":4}],
  ["ta","நடுநிலையாக்கல் என்தால்பி: 4 கிராம் சோடியம் ஹைட்ராக்சைடு","neutral",{"sub":"Na⁠OH","m":4}],
  ["kn","ತಟಸ್ಥೀಕರಣ ಎಂಥಾಲ್ಪಿ: 4 ಗ್ರಾಂ ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","neutral",{"sub":"Na⁠OH","m":4}]
],
i18n:{
 en:{
  "sw.s.lpg":"LPG (butane)","sw.s.ch4":"methane gas","sw.s.fe":"iron powder","sw.s.urea":"urea","sw.s.an":"ammonium nitrate","sw.s.naoh":"sodium hydroxide","sw.k.burn":"{m} g (grams) of {nm} burns under a pot of {mw} g of water at {T0} °C.","sw.k.rust":"In a hand warmer, {m} g (grams) of {nm} rusts quickly. Its heat goes into {mw} g of water at {T0} °C.","sw.k.dis":"{m} g (grams) of {nm} dissolves in {mw} g of water at {T0} °C.","sw.disCold":"{m} g (grams) of {nm} dissolves in {mw} g of water at {T0} °C, like in an instant cold pack.","sw.k.neu":"{m} g (grams) of {nm}, a base, reacts with acid in {mw} g of water at {T0} °C.","sw.idea":"Reactions move heat. <b>Exothermic</b> ones give heat out, so things get warmer (like a fire). <b>Endothermic</b> ones take heat in, so things get colder (like an ice pack).","sw.molesX":"Chemists count particles in packs called moles: {m} ÷ {M} = {n} mol. Each mole gives out {H} kJ (kilojoules, a unit of heat), so {n} × {H} = <b>{Q} kJ</b>.","sw.molesN":"Chemists count particles in packs called moles: {m} ÷ {M} = {n} mol. Each mole takes in {H} kJ (kilojoules, a unit of heat), so {n} × {H} = <b>{Q} kJ</b>.","sw.boil":"This is <b>exothermic</b>. That much heat could warm the water by {dT} °C, but water boils at 100 °C, so it stops there and the extra heat boils water away.","sw.exo":"This is <b>exothermic</b>: the heat warms the water by {dT} °C, from {T0} to {tf}.","sw.endo":"This is <b>endothermic</b>: the heat is taken from the water, which cools by {dT} °C, from {T0} to {Tf} °C.","sw.freeze":"(Real water would start to freeze at 0 °C first.)","sw.demo":"This is a <b>teacher demo</b> only, with goggles on.","sw.gas":"Always turn off the gas knob after cooking: leaks are dangerous.","sw.try":"Try it: add more water: the same heat is shared, so the temperature changes less.",
  "a6":"ΔH ≈ {h} kJ/mol",
  "ex.neutral":"⚗️ Acid + base in a teacher's lab (neutralisation)",
  "k.neu":"neutralisation",
  "t4.neutral":"A strong acid and a strong base always give out about 57.1 kJ per mole of water formed, because the reaction is just H⁺ + OH⁻ → H₂O. Teacher-run lab only: goggles on, dilute solutions.",
  "t5":"System and surroundings: the system is the {s} and the water it touches; the surroundings are everything else. Open system: matter and energy cross (an open beaker); closed: only energy (a sealed flask); isolated: neither (an ideal thermos). Here {Q} kJ crosses the boundary as heat.",
  "t6":"First law of thermodynamics: ΔU = q + w; energy is neither created nor destroyed. U, H, p, V and T are state functions (they depend only on the state, not on the path); q and w are not. Enthalpy H = U + pV, so at constant pressure ΔH = q, the heat measured here.",
  "t7":"ΔH = ΔU + Δn(gas) × RT: when a reaction changes the moles of gas (like burning butane), ΔH and ΔU differ a little; for solids and solutions they are almost equal.",
  "t8":"Kinds of enthalpy change: combustion (1 mol burns completely), neutralisation (−57.1 kJ per mol of water for a strong acid with a strong base), solution, formation and bond enthalpy (see Hess's law).",
  "q5i":"A gas takes in {q} J of heat while {w} J of work is done on it (it is compressed). What is its change in internal energy ΔU?",
  "q5o":"A gas takes in {q} J of heat and does {w} J of work on its surroundings as it expands. What is its change in internal energy ΔU?",
  "s5a":"First law: ΔU = q + w (w is negative when the system does work)",
  "q6":"For {e}, ΔU = {u} kJ/mol at 298 K. Find ΔH. (R = 8.314 J/(mol K))",
  "s6a":"Δn(gas) = moles of gaseous products − moles of gaseous reactants = {n}",
  "q7":"In a teacher's lab demo, {V} mL of 1 M H⁠Cl is mixed with {V} mL of 1 M Na⁠OH in an insulated cup. How much heat is given out, and how much does the temperature rise? (ΔH = −57.1 kJ per mol of water; c = 4.18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(water formed) = {n} mol (equal moles of H⁺ and OH⁻)",
  "q8":"Is this an open, closed or isolated system: {x}?",
  "s8a":"Open: matter and energy cross; closed: only energy crosses; isolated: neither crosses",
  "sy.1":"hot tea in a sealed, perfectly insulated flask",
  "sy.2":"water boiling in an open pan",
  "sy.3":"a sealed soda bottle warming in the sun",
  "sy.4":"a burning candle",
  "sy.5":"a sealed instant cold pack",
  "sy.6":"the human body",
  "ty.iso":"isolated",
  "ty.open":"open",
  "ty.closed":"closed",
  "ty.iso.w":"Neither matter nor (ideally) heat crosses the walls",
  "ty.open.w":"Matter (steam, gases, food) and energy both cross",
  "ty.closed.w":"Heat crosses the walls, but no matter does",
  "name":"Exothermic & Endothermic Reactions",
  "fsub":"n = mass ÷ molar mass; heat Q = n × |ΔH|; c = 4.18 J per g per °C for water (m<sub>w</sub> = mass of water). ΔH < 0: exothermic, gives out heat; ΔH > 0: endothermic, takes in heat",
  "idea":"Breaking bonds takes in energy and making bonds gives it out. If the new bonds give out more than the old ones took in, the reaction is exothermic and its surroundings warm up; if less, it is endothermic and they cool down.",
  "p.sub":"substance","p.m":"mass that reacts or dissolves","p.mw":"mass of water warmed or cooled","p.T0":"starting temperature",
  "ex.lpg":"🔥 Burning LPG on a gas stove","ex.cold":"🧊 Instant cold pack (urea)","ex.warmer":"🧤 Hand warmer (iron powder)","ex.demo":"🧪 Dissolving ammonium nitrate (teacher demo)",
  "exo":"exothermic","endo":"endothermic","k.burn":"burning","k.rust":"slow rusting","k.dis":"dissolving",
  "v.type":"type","v.out":"heat given out","v.in":"heat taken in","v.T":"water temperature",
  "u.kj":"kJ/mol","u.mol":"mol","u.gm":"g/mol",
  "t1x":"{m} g of {s} = {n} mol gives out {Q} kJ. Into {mw} g of water that is +{dT} °C: {T0} → {Tf}.",
  "t1n":"{m} g of {s} = {n} mol takes in {Q} kJ. From {mw} g of water that is −{dT} °C: {T0} → {Tf}.",
  "t2x":"Exothermic: the products sit lower on the energy diagram than the reactants; the difference leaves as heat.",
  "t2n":"Endothermic: the products sit higher than the reactants; the energy is taken from the water, which cools.",
  "t3":"Ask: a match must be struck before wood burns, even though burning gives out heat. Why? (The reaction needs activation energy to break the first bonds: the hump on the diagram.)",
  "t4.lpg":"LPG is mostly butane and propane. Burning releases a lot of energy per gram, which is why it heats the pot so quickly. Turn off the knob after use: gas leaks are dangerous.",
  "t4.cold":"Squeezing the pack breaks an inner bag of water; the urea dissolves and takes heat from the surroundings, so the pack feels icy on a sprained ankle.",
  "t4.warmer":"Iron powder rusts with oxygen from the air, helped by salt and water: the same reaction as rust, only fast. The heat comes out over hours (here: if it all went into the water).",
  "t4.demo":"Teacher demo only: wear goggles, stir a few grams into water and let students touch the outside of the beaker. Ammonium nitrate must never be heated or mixed with fuels.",
  "c.flame":"blue flame: burning gas","c.squeeze":"squeeze: the inner bag bursts","c.air":"air in, heat out","c.demo":"👩‍🏫 teacher demo only","c.goggles":"goggles · do not taste",
  "c.energy":"energy →","c.progress":"progress of the reaction →","c.react":"reactants","c.prod":"products","c.ea":"activation energy",
  "c.water":"water","c.out":"heat given out","c.in":"heat taken in","c.boil":"water boils","c.freeze":"below 0 °C: water would start to freeze",
  "q1":"On the board: {m} g of {s} (M = {M} g/mol, ΔH = {dH} kJ/mol) heats or cools {mw} g of water at {T0} °C. Find the heat and the final temperature.",
  "s1x":"Exothermic, so the water warms: {T0} + {d} = {Tf} °C","s1n":"Endothermic, so the water cools: {T0} − {d} = {Tf} °C",
  "q2":"A reaction has ΔH = {dH} kJ/mol. Is it exothermic or endothermic, and how much heat moves for {n} mol?",
  "s2x":"ΔH = {dH} is negative: heat is given out","s2n":"ΔH = {dH} is positive: heat is taken in",
  "a2x":"exothermic: {Q} kJ given out","a2n":"endothermic: {Q} kJ taken in",
  "q3":"A salt dissolves in {mw} g of water and the temperature goes from {T1} °C to {T2} °C. How much heat moved, and is it exothermic or endothermic? (c = 4.18 J/g°C)",
  "s3x":"The water warmed, so heat was given out","s3n":"The water cooled, so heat was taken in",
  "q4":"Burning methane gives 890 kJ per mol (16 g). How many grams heat {mw} g of water from {T} °C to 100 °C, if all the heat goes into the water?",
  "s4b":"per gram: 890 ÷ 16 = 55.6 kJ"
 },
 es:{
  "sw.s.lpg":"GLP (butano)","sw.s.ch4":"gas metano","sw.s.fe":"hierro en polvo","sw.s.urea":"urea","sw.s.an":"nitrato de amonio","sw.s.naoh":"hidróxido de sodio","sw.k.burn":"{m} g (gramos) de {nm} arden bajo una olla con {mw} g de agua a {T0} °C.","sw.k.rust":"En un calentador de manos, {m} g (gramos) de {nm} se oxidan deprisa. Su calor pasa a {mw} g de agua a {T0} °C.","sw.k.dis":"{m} g (gramos) de {nm} se disuelven en {mw} g de agua a {T0} °C.","sw.disCold":"{m} g (gramos) de {nm} se disuelven en {mw} g de agua a {T0} °C, como en una bolsa de frío instantáneo.","sw.k.neu":"{m} g (gramos) de {nm}, una base, reaccionan con ácido en {mw} g de agua a {T0} °C.","sw.idea":"Las reacciones mueven calor. Las <b>exotérmicas</b> desprenden calor, así que todo se calienta (como un fuego). Las <b>endotérmicas</b> absorben calor, así que todo se enfría (como una bolsa de hielo).","sw.molesX":"Los químicos cuentan las partículas en paquetes llamados moles: {m} ÷ {M} = {n} mol. Cada mol desprende {H} kJ (kilojulios, una unidad de calor), así que {n} × {H} = <b>{Q} kJ</b>.","sw.molesN":"Los químicos cuentan las partículas en paquetes llamados moles: {m} ÷ {M} = {n} mol. Cada mol absorbe {H} kJ (kilojulios, una unidad de calor), así que {n} × {H} = <b>{Q} kJ</b>.","sw.boil":"Es <b>exotérmica</b>. Tanto calor podría calentar el agua {dT} °C, pero el agua hierve a 100 °C, así que se queda ahí y el calor sobrante evapora agua.","sw.exo":"Es <b>exotérmica</b>: el calor sube la temperatura del agua {dT} °C, de {T0} a {tf}.","sw.endo":"Es <b>endotérmica</b>: el calor se toma del agua, que se enfría {dT} °C, de {T0} a {Tf} °C.","sw.freeze":"(El agua real empezaría antes a congelarse a 0 °C.)","sw.demo":"Es solo una <b>demostración del docente</b>, con gafas puestas.","sw.gas":"Cierra siempre la llave del gas después de cocinar: las fugas son peligrosas.","sw.try":"Pruébalo: añade más agua: el mismo calor se reparte, así que la temperatura cambia menos.",
  "a6":"ΔH ≈ {h} kJ/mol (a 298 K)",
  "ex.neutral":"⚗️ Ácido + base en el laboratorio del profesor (neutralización)",
  "k.neu":"neutralización",
  "t4.neutral":"Un ácido fuerte y una base fuerte siempre desprenden unos 57,1 kJ por mol de agua formada, porque la reacción es solo H⁺ + OH⁻ → H₂O. Solo en el laboratorio con el profesor: gafas puestas y disoluciones diluidas.",
  "t5":"Sistema y entorno: el sistema es el {s} y el agua que toca; el entorno es todo lo demás. Sistema abierto: cruzan materia y energía (un vaso abierto); cerrado: solo energía (un matraz sellado); aislado: ninguna (un termo ideal). Aquí cruzan {Q} kJ de calor por la frontera.",
  "t6":"Primer principio de la termodinámica: ΔU = q + w; la energía no se crea ni se destruye. U, H, p, V y T son funciones de estado (solo dependen del estado, no del camino); q y w no lo son. Entalpía H = U + pV, así que a presión constante ΔH = q, el calor que se mide aquí.",
  "t7":"ΔH = ΔU + Δn(gas) × RT: cuando una reacción cambia los moles de gas (como al quemar butano), ΔH y ΔU difieren un poco; en sólidos y disoluciones son casi iguales.",
  "t8":"Tipos de variación de entalpía: de combustión (arde 1 mol por completo), de neutralización (−57,1 kJ por mol de agua con ácido y base fuertes), de disolución, de formación y de enlace (ver la ley de Hess).",
  "q5i":"Un gas absorbe {q} J de calor mientras se realiza sobre él un trabajo de {w} J (se comprime). ¿Cuál es su variación de energía interna ΔU?",
  "q5o":"Un gas absorbe {q} J de calor y realiza {w} J de trabajo sobre el entorno al expandirse. ¿Cuál es su variación de energía interna ΔU?",
  "s5a":"Primer principio: ΔU = q + w (w es negativo cuando el sistema realiza trabajo)",
  "q6":"Para {e}, ΔU = {u} kJ/mol a 298 K. Halla ΔH. (R = 8,314 J/(mol K))",
  "s6a":"Δn(gas) = moles de productos gaseosos − moles de reactivos gaseosos = {n}",
  "q7":"En una demostración del profesor se mezclan {V} mL de H⁠Cl 1 M con {V} mL de Na⁠OH 1 M en un vaso aislado. ¿Cuánto calor se desprende y cuánto sube la temperatura? (ΔH = −57,1 kJ por mol de agua; c = 4,18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(agua formada) = {n} mol (moles iguales de H⁺ y OH⁻)",
  "q8":"¿Es un sistema abierto, cerrado o aislado: {x}?",
  "s8a":"Abierto: cruzan materia y energía; cerrado: solo energía; aislado: ninguna",
  "sy.1":"té caliente en un termo sellado y perfectamente aislado",
  "sy.2":"agua hirviendo en una olla abierta",
  "sy.3":"una botella de refresco cerrada calentándose al sol",
  "sy.4":"una vela encendida",
  "sy.5":"una compresa fría instantánea sellada",
  "sy.6":"el cuerpo humano",
  "ty.iso":"aislado",
  "ty.open":"abierto",
  "ty.closed":"cerrado",
  "ty.iso.w":"Ni la materia ni (idealmente) el calor atraviesan las paredes",
  "ty.open.w":"Cruzan materia (vapor, gases, comida) y energía",
  "ty.closed.w":"El calor atraviesa las paredes, pero la materia no",
  "name":"Reacciones exotérmicas y endotérmicas",
  "fsub":"n = masa ÷ masa molar; calor Q = n × |ΔH|; c = 4,18 J por g y °C para el agua (m<sub>w</sub> = masa de agua). ΔH < 0: exotérmica, desprende calor; ΔH > 0: endotérmica, absorbe calor",
  "idea":"Romper enlaces absorbe energía y formar enlaces la libera. Si los enlaces nuevos liberan más de lo que absorbieron los viejos, la reacción es exotérmica y el entorno se calienta; si liberan menos, es endotérmica y el entorno se enfría.",
  "p.sub":"sustancia","p.m":"masa que reacciona o se disuelve","p.mw":"masa de agua calentada o enfriada","p.T0":"temperatura inicial",
  "ex.lpg":"🔥 Quemar GLP en una estufa de gas","ex.cold":"🧊 Compresa fría instantánea (urea)","ex.warmer":"🧤 Calentador de manos (hierro en polvo)","ex.demo":"🧪 Disolver nitrato de amonio (demostración del docente)",
  "exo":"exotérmica","endo":"endotérmica","k.burn":"combustión","k.rust":"oxidación lenta","k.dis":"disolución",
  "v.type":"tipo","v.out":"calor desprendido","v.in":"calor absorbido","v.T":"temperatura del agua",
  "u.kj":"kJ/mol","u.mol":"moles","u.gm":"g/mol",
  "t1x":"{m} g de {s} = {n} mol desprenden {Q} kJ. En {mw} g de agua son +{dT} °C: {T0} → {Tf}.",
  "t1n":"{m} g de {s} = {n} mol absorben {Q} kJ. De {mw} g de agua son −{dT} °C: {T0} → {Tf}.",
  "t2x":"Exotérmica: en el diagrama de energía los productos quedan más abajo que los reactivos; la diferencia sale como calor.",
  "t2n":"Endotérmica: los productos quedan más arriba que los reactivos; la energía se toma del agua, que se enfría.",
  "t3":"Pregunta: hay que encender un fósforo para que la madera arda, aunque arder desprende calor. ¿Por qué? (La reacción necesita energía de activación para romper los primeros enlaces: la joroba del diagrama.)",
  "t4.lpg":"El GLP es sobre todo butano y propano. Al arder libera mucha energía por gramo, por eso calienta la olla tan rápido. Cierra la llave al terminar: las fugas de gas son peligrosas.",
  "t4.cold":"Al apretar la compresa se rompe una bolsa interior de agua; la urea se disuelve y toma calor del entorno, y la compresa se siente helada sobre un tobillo torcido.",
  "t4.warmer":"El hierro en polvo se oxida con el oxígeno del aire, ayudado por sal y agua: la misma reacción que el óxido, pero rápida. El calor sale durante horas (aquí: como si todo fuera al agua).",
  "t4.demo":"Solo demostración del docente: con gafas, disuelve unos gramos en agua y deja que los alumnos toquen el vaso por fuera. El nitrato de amonio nunca debe calentarse ni mezclarse con combustibles.",
  "c.flame":"llama azul: gas que arde","c.squeeze":"apretar: se rompe la bolsa interior","c.air":"entra aire, sale calor","c.demo":"👩‍🏫 solo demostración del docente","c.goggles":"gafas · no probar",
  "c.energy":"energía →","c.progress":"avance de la reacción →","c.react":"reactivos","c.prod":"productos","c.ea":"energía de activación",
  "c.water":"agua","c.out":"calor desprendido","c.in":"calor absorbido","c.boil":"el agua hierve","c.freeze":"bajo 0 °C: el agua empezaría a congelarse",
  "q1":"En la pizarra: {m} g de {s} (M = {M} g/mol, ΔH = {dH} kJ/mol) calientan o enfrían {mw} g de agua a {T0} °C. Halla el calor y la temperatura final.",
  "s1x":"Exotérmica, el agua se calienta: {T0} + {d} = {Tf} °C","s1n":"Endotérmica, el agua se enfría: {T0} − {d} = {Tf} °C",
  "q2":"Una reacción tiene ΔH = {dH} kJ/mol. ¿Es exotérmica o endotérmica, y cuánto calor se mueve con {n} mol?",
  "s2x":"ΔH = {dH} es negativo: se desprende calor","s2n":"ΔH = {dH} es positivo: se absorbe calor",
  "a2x":"exotérmica: se desprenden {Q} kJ","a2n":"endotérmica: se absorben {Q} kJ",
  "q3":"Una sal se disuelve en {mw} g de agua y la temperatura pasa de {T1} °C a {T2} °C. ¿Cuánto calor se movió y es exotérmica o endotérmica? (c = 4,18 J/g°C)",
  "s3x":"El agua se calentó: se desprendió calor","s3n":"El agua se enfrió: se absorbió calor",
  "q4":"Quemar metano da 890 kJ por mol (16 g). ¿Cuántos gramos calientan {mw} g de agua de {T} °C a 100 °C, si todo el calor va al agua?",
  "s4b":"por gramo: 890 ÷ 16 = 55,6 kJ"
 },
 hi:{
  "sw.s.lpg":"एलपीजी (ब्यूटेन)","sw.s.ch4":"मीथेन गैस","sw.s.fe":"लोहे का चूर्ण","sw.s.urea":"यूरिया","sw.s.an":"अमोनियम नाइट्रेट","sw.s.naoh":"सोडियम हाइड्रॉक्साइड","sw.k.burn":"{m} g (ग्राम) {nm} एक बर्तन के नीचे जलता है जिसमें {T0} °C का {mw} g पानी है।","sw.k.rust":"हाथ गरम करने वाली थैली में {m} g (ग्राम) {nm} तेज़ी से ज़ंग खाता है। इसकी ऊष्मा {T0} °C के {mw} g पानी में जाती है।","sw.k.dis":"{m} g (ग्राम) {nm} {T0} °C के {mw} g पानी में घुलता है।","sw.disCold":"{m} g (ग्राम) {nm} {T0} °C के {mw} g पानी में घुलता है, जैसे तुरंत ठंडक देने वाले पैक में।","sw.k.neu":"{m} g (ग्राम) {nm}, जो एक क्षारक है, {T0} °C के {mw} g पानी में अम्ल से अभिक्रिया करता है।","sw.idea":"अभिक्रियाएँ ऊष्मा को इधर-उधर करती हैं। <b>ऊष्माक्षेपी</b> अभिक्रियाएँ ऊष्मा बाहर देती हैं, इसलिए चीज़ें गरम होती हैं (आग की तरह)। <b>ऊष्माशोषी</b> अभिक्रियाएँ ऊष्मा अंदर लेती हैं, इसलिए चीज़ें ठंडी होती हैं (बर्फ़ के पैक की तरह)।","sw.molesX":"रसायनज्ञ कणों को मोल नाम के पैकेटों में गिनते हैं: {m} ÷ {M} = {n} mol। हर मोल {H} kJ (किलोजूल, ऊष्मा की एक इकाई) ऊष्मा देता है, इसलिए {n} × {H} = <b>{Q} kJ</b>।","sw.molesN":"रसायनज्ञ कणों को मोल नाम के पैकेटों में गिनते हैं: {m} ÷ {M} = {n} mol। हर मोल {H} kJ (किलोजूल, ऊष्मा की एक इकाई) ऊष्मा लेता है, इसलिए {n} × {H} = <b>{Q} kJ</b>।","sw.boil":"यह <b>ऊष्माक्षेपी</b> है। इतनी ऊष्मा पानी को {dT} °C गरम कर सकती थी, पर पानी 100 °C पर उबलता है, इसलिए तापमान वहीं रुक जाता है और बची ऊष्मा पानी को भाप बनाकर उड़ा देती है।","sw.exo":"यह <b>ऊष्माक्षेपी</b> है: ऊष्मा पानी को {dT} °C गरम करती है, {T0} से {tf} तक।","sw.endo":"यह <b>ऊष्माशोषी</b> है: ऊष्मा पानी से ली जाती है, जो {dT} °C ठंडा होता है, {T0} से {Tf} °C तक।","sw.freeze":"(असली पानी पहले 0 °C पर जमने लगता।)","sw.demo":"यह केवल <b>शिक्षक प्रदर्शन</b> है, चश्मा पहनकर।","sw.gas":"खाना बनाने के बाद गैस का नॉब हमेशा बंद कीजिए: गैस का रिसाव खतरनाक है।","sw.try":"करके देखिए: पानी बढ़ाइए: वही ऊष्मा बँट जाती है, इसलिए तापमान कम बदलता है।",
  "a6":"ΔH ≈ {h} kJ/मोल",
  "ex.neutral":"⚗️ शिक्षक की प्रयोगशाला में अम्ल + क्षारक (उदासीनीकरण)",
  "k.neu":"उदासीनीकरण",
  "t4.neutral":"प्रबल अम्ल और प्रबल क्षारक बने हुए हर मोल जल पर लगभग 57.1 kJ ऊष्मा देते हैं, क्योंकि अभिक्रिया केवल H⁺ + OH⁻ → H₂O है। केवल शिक्षक की प्रयोगशाला में: चश्मा पहनकर, तनु विलयनों से।",
  "t5":"निकाय और परिवेश: निकाय है {s} और उससे जुड़ा जल; परिवेश बाकी सब कुछ है। खुला निकाय: द्रव्य और ऊर्जा दोनों आर-पार जाते हैं (खुला बीकर); बंद: केवल ऊर्जा (सीलबंद फ्लास्क); विलगित: कुछ नहीं (आदर्श थर्मस)। यहाँ {Q} kJ ऊष्मा सीमा पार करती है।",
  "t6":"ऊष्मागतिकी का प्रथम नियम: ΔU = q + w; ऊर्जा न बनती है न नष्ट होती है। U, H, p, V और T अवस्था फलन हैं (ये केवल अवस्था पर निर्भर हैं, पथ पर नहीं); q और w नहीं। एन्थैल्पी H = U + pV, इसलिए स्थिर दाब पर ΔH = q, जो ऊष्मा यहाँ मापी जाती है।",
  "t7":"ΔH = ΔU + Δn(गैस) × RT: जब अभिक्रिया में गैस के मोल बदलते हैं (जैसे ब्यूटेन जलने में), तो ΔH और ΔU में थोड़ा अंतर होता है; ठोसों और विलयनों के लिए ये लगभग बराबर हैं।",
  "t8":"एन्थैल्पी परिवर्तन के प्रकार: दहन (1 मोल पूरा जलता है), उदासीनीकरण (प्रबल अम्ल और प्रबल क्षारक से बने हर मोल जल पर −57.1 kJ), विलयन, संभवन और आबंध एन्थैल्पी (हेस का नियम देखिए)।",
  "q5i":"एक गैस {q} J ऊष्मा लेती है और उस पर {w} J कार्य किया जाता है (वह संपीडित होती है)। इसकी आंतरिक ऊर्जा में परिवर्तन ΔU कितना है?",
  "q5o":"एक गैस {q} J ऊष्मा लेती है और फैलते हुए परिवेश पर {w} J कार्य करती है। इसकी आंतरिक ऊर्जा में परिवर्तन ΔU कितना है?",
  "s5a":"प्रथम नियम: ΔU = q + w (जब निकाय कार्य करता है तो w ऋणात्मक है)",
  "q6":"{e} के लिए 298 K पर ΔU = {u} kJ/मोल है। ΔH ज्ञात कीजिए। (R = 8.314 J/(मोल K))",
  "s6a":"Δn(गैस) = गैसीय उत्पादों के मोल − गैसीय अभिकारकों के मोल = {n}",
  "q7":"शिक्षक के प्रदर्शन में {V} mL 1 M H⁠Cl को {V} mL 1 M Na⁠OH के साथ ऊष्मारोधी कप में मिलाया जाता है। कितनी ऊष्मा निकलती है और ताप कितना बढ़ता है? (ΔH = −57.1 kJ प्रति मोल जल; c = 4.18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(बना जल) = {n} मोल (H⁺ और OH⁻ के बराबर मोल)",
  "q8":"यह खुला, बंद या विलगित निकाय है: {x}?",
  "s8a":"खुला: द्रव्य और ऊर्जा दोनों पार जाते हैं; बंद: केवल ऊर्जा; विलगित: कुछ भी नहीं",
  "sy.1":"सीलबंद, पूर्णतः ऊष्मारोधी फ्लास्क में गरम चाय",
  "sy.2":"खुले बर्तन में उबलता पानी",
  "sy.3":"धूप में गरम होती बंद सोडा बोतल",
  "sy.4":"जलती मोमबत्ती",
  "sy.5":"सीलबंद तुरंत ठंडा करने वाला पैक",
  "sy.6":"मानव शरीर",
  "ty.iso":"विलगित",
  "ty.open":"खुला",
  "ty.closed":"बंद",
  "ty.iso.w":"न द्रव्य और न (आदर्श रूप में) ऊष्मा दीवारें पार करती है",
  "ty.open.w":"द्रव्य (भाप, गैसें, भोजन) और ऊर्जा दोनों पार जाते हैं",
  "ty.closed.w":"ऊष्मा दीवारें पार करती है, पर द्रव्य नहीं",
  "name":"ऊष्माक्षेपी और ऊष्माशोषी अभिक्रियाएँ",
  "fsub":"n = द्रव्यमान ÷ मोलर द्रव्यमान; ऊष्मा Q = n × |ΔH|; पानी के लिए c = 4.18 J प्रति g प्रति °C (m<sub>w</sub> = पानी का द्रव्यमान)। ΔH < 0: ऊष्माक्षेपी, ऊष्मा देती है; ΔH > 0: ऊष्माशोषी, ऊष्मा लेती है",
  "idea":"आबंध तोड़ने में ऊर्जा लगती है और आबंध बनने पर ऊर्जा निकलती है। यदि नए आबंध पुराने आबंधों द्वारा ली गई ऊर्जा से अधिक ऊर्जा देते हैं तो अभिक्रिया ऊष्माक्षेपी है और परिवेश गरम होता है; कम देते हैं तो ऊष्माशोषी और परिवेश ठंडा होता है।",
  "p.sub":"पदार्थ","p.m":"अभिक्रिया करने या घुलने वाला द्रव्यमान","p.mw":"गरम या ठंडा होने वाले पानी का द्रव्यमान","p.T0":"आरंभिक ताप",
  "ex.lpg":"🔥 गैस चूल्हे पर एलपीजी जलना","ex.cold":"🧊 तुरंत ठंडी करने वाली थैली (यूरिया)","ex.warmer":"🧤 हाथ गरम करने वाली थैली (लोहे का चूर्ण)","ex.demo":"🧪 अमोनियम नाइट्रेट घोलना (शिक्षक प्रदर्शन)",
  "exo":"ऊष्माक्षेपी","endo":"ऊष्माशोषी","k.burn":"दहन","k.rust":"धीमा जंग लगना","k.dis":"घुलना",
  "v.type":"प्रकार","v.out":"निकली ऊष्मा","v.in":"ली गई ऊष्मा","v.T":"पानी का ताप",
  "u.kj":"kJ/मोल","u.mol":"मोल","u.gm":"g/मोल",
  "t1x":"{m} g {s} = {n} मोल, {Q} kJ ऊष्मा देता है। {mw} g पानी में यह +{dT} °C है: {T0} → {Tf}।",
  "t1n":"{m} g {s} = {n} मोल, {Q} kJ ऊष्मा लेता है। {mw} g पानी से यह −{dT} °C है: {T0} → {Tf}।",
  "t2x":"ऊष्माक्षेपी: ऊर्जा आरेख पर उत्पाद अभिकारकों से नीचे हैं; अंतर ऊष्मा बनकर निकलता है।",
  "t2n":"ऊष्माशोषी: उत्पाद अभिकारकों से ऊपर हैं; ऊर्जा पानी से ली जाती है, इसलिए वह ठंडा होता है।",
  "t3":"पूछिए: लकड़ी जलाने से ऊष्मा निकलती है, फिर भी पहले माचिस क्यों जलानी पड़ती है? (पहले आबंध तोड़ने के लिए सक्रियण ऊर्जा चाहिए: आरेख का उभार।)",
  "t4.lpg":"एलपीजी में मुख्यतः ब्यूटेन और प्रोपेन हैं। जलने पर प्रति ग्राम बहुत ऊर्जा निकलती है, इसलिए बर्तन जल्दी गरम होता है। उपयोग के बाद नॉब बंद करें: गैस रिसाव खतरनाक है।",
  "t4.cold":"थैली दबाने से भीतर की पानी की थैली फटती है; यूरिया घुलकर परिवेश से ऊष्मा लेता है, इसलिए मोच वाले टखने पर थैली बर्फ़ जैसी ठंडी लगती है।",
  "t4.warmer":"लोहे का चूर्ण नमक और पानी की मदद से वायु की ऑक्सीजन से जंग खाता है: जंग वाली ही अभिक्रिया, बस तेज़। ऊष्मा घंटों में निकलती है (यहाँ: मानो सारी पानी में गई)।",
  "t4.demo":"केवल शिक्षक प्रदर्शन: चश्मा पहनकर कुछ ग्राम पानी में घोलें और विद्यार्थियों को बीकर को बाहर से छूने दें। अमोनियम नाइट्रेट को कभी गरम न करें, न ईंधन में मिलाएँ।",
  "c.flame":"नीली लौ: जलती गैस","c.squeeze":"दबाएँ: भीतर की थैली फटती है","c.air":"वायु अंदर, ऊष्मा बाहर","c.demo":"👩‍🏫 केवल शिक्षक प्रदर्शन","c.goggles":"चश्मा · चखें नहीं",
  "c.energy":"ऊर्जा →","c.progress":"अभिक्रिया की प्रगति →","c.react":"अभिकारक","c.prod":"उत्पाद","c.ea":"सक्रियण ऊर्जा",
  "c.water":"पानी","c.out":"निकली ऊष्मा","c.in":"ली गई ऊष्मा","c.boil":"पानी उबलता है","c.freeze":"0 °C से नीचे: पानी जमने लगेगा",
  "q1":"बोर्ड पर: {m} g {s} (M = {M} g/मोल, ΔH = {dH} kJ/मोल) {T0} °C पर {mw} g पानी को गरम या ठंडा करता है। ऊष्मा और अंतिम ताप ज्ञात कीजिए।",
  "s1x":"ऊष्माक्षेपी, पानी गरम होता है: {T0} + {d} = {Tf} °C","s1n":"ऊष्माशोषी, पानी ठंडा होता है: {T0} − {d} = {Tf} °C",
  "q2":"एक अभिक्रिया का ΔH = {dH} kJ/मोल है। यह ऊष्माक्षेपी है या ऊष्माशोषी, और {n} मोल के लिए कितनी ऊष्मा का लेन-देन होगा?",
  "s2x":"ΔH = {dH} ऋणात्मक है: ऊष्मा निकलती है","s2n":"ΔH = {dH} धनात्मक है: ऊष्मा ली जाती है",
  "a2x":"ऊष्माक्षेपी: {Q} kJ निकलती है","a2n":"ऊष्माशोषी: {Q} kJ ली जाती है",
  "q3":"एक लवण {mw} g पानी में घुलता है और ताप {T1} °C से {T2} °C हो जाता है। कितनी ऊष्मा का लेन-देन हुआ, और अभिक्रिया ऊष्माक्षेपी है या ऊष्माशोषी? (c = 4.18 J/g°C)",
  "s3x":"पानी गरम हुआ, इसलिए ऊष्मा निकली","s3n":"पानी ठंडा हुआ, इसलिए ऊष्मा ली गई",
  "q4":"मेथेन जलने पर प्रति मोल (16 g) 890 kJ देती है। यदि सारी ऊष्मा पानी में जाए, तो {mw} g पानी को {T} °C से 100 °C तक गरम करने के लिए कितने ग्राम चाहिए?",
  "s4b":"प्रति ग्राम: 890 ÷ 16 = 55.6 kJ"
 },
 te:{
  "sw.s.lpg":"ఎల్‌పీజీ (బ్యూటేన్)","sw.s.ch4":"మీథేన్ వాయువు","sw.s.fe":"ఇనుప పొడి","sw.s.urea":"యూరియా","sw.s.an":"అమ్మోనియం నైట్రేట్","sw.s.naoh":"సోడియం హైడ్రాక్సైడ్","sw.k.burn":"{m} g (గ్రాములు) {nm}, {T0} °C వద్ద ఉన్న {mw} g నీటి గిన్నె కింద మండుతుంది.","sw.k.rust":"చేతులు వెచ్చబెట్టే సంచిలో {m} g (గ్రాములు) {nm} వేగంగా తుప్పు పడుతుంది. దాని వేడి {T0} °C వద్ద ఉన్న {mw} g నీటిలోకి వెళ్తుంది.","sw.k.dis":"{m} g (గ్రాములు) {nm}, {T0} °C వద్ద ఉన్న {mw} g నీటిలో కరుగుతుంది.","sw.disCold":"{m} g (గ్రాములు) {nm}, {T0} °C వద్ద ఉన్న {mw} g నీటిలో కరుగుతుంది, తక్షణ చల్లదనం ఇచ్చే ప్యాక్‌లో లాగా.","sw.k.neu":"{m} g (గ్రాములు) {nm} అనే క్షారం, {T0} °C వద్ద ఉన్న {mw} g నీటిలో ఆమ్లంతో చర్య జరుపుతుంది.","sw.idea":"చర్యలు వేడిని కదిలిస్తాయి. <b>ఉష్ణమోచక</b> చర్యలు వేడిని బయటకు ఇస్తాయి, కాబట్టి వస్తువులు వేడెక్కుతాయి (మంటలా). <b>ఉష్ణగ్రాహక</b> చర్యలు వేడిని లోపలికి తీసుకుంటాయి, కాబట్టి వస్తువులు చల్లబడతాయి (ఐస్ ప్యాక్‌లా).","sw.molesX":"రసాయన శాస్త్రవేత్తలు కణాలను మోల్ అనే ప్యాకెట్లలో లెక్కిస్తారు: {m} ÷ {M} = {n} mol. ఒక్కో మోల్ {H} kJ (కిలోజౌల్, వేడి ప్రమాణం) ఇస్తుంది, కాబట్టి {n} × {H} = <b>{Q} kJ</b>.","sw.molesN":"రసాయన శాస్త్రవేత్తలు కణాలను మోల్ అనే ప్యాకెట్లలో లెక్కిస్తారు: {m} ÷ {M} = {n} mol. ఒక్కో మోల్ {H} kJ (కిలోజౌల్, వేడి ప్రమాణం) తీసుకుంటుంది, కాబట్టి {n} × {H} = <b>{Q} kJ</b>.","sw.boil":"ఇది <b>ఉష్ణమోచక</b> చర్య. అంత వేడి నీటిని {dT} °C వేడి చేయగలదు, కానీ నీరు 100 °C వద్ద మరుగుతుంది, కాబట్టి అక్కడే ఆగుతుంది, మిగిలిన వేడి నీటిని ఆవిరి చేస్తుంది.","sw.exo":"ఇది <b>ఉష్ణమోచక</b> చర్య: వేడి నీటిని {dT} °C వేడి చేస్తుంది, {T0} నుంచి {tf} వరకు.","sw.endo":"ఇది <b>ఉష్ణగ్రాహక</b> చర్య: వేడిని నీటి నుంచి తీసుకుంటుంది, నీరు {dT} °C చల్లబడుతుంది, {T0} నుంచి {Tf} °C వరకు.","sw.freeze":"(నిజమైన నీరు ముందుగా 0 °C వద్ద గడ్డకట్టడం మొదలుపెడుతుంది.)","sw.demo":"ఇది కళ్లద్దాలు పెట్టుకుని చేసే <b>ఉపాధ్యాయ ప్రదర్శన</b> మాత్రమే.","sw.gas":"వంట అయ్యాక గ్యాస్ నాబ్‌ను ఎప్పుడూ ఆపేయండి: లీకులు ప్రమాదకరం.","sw.try":"ప్రయత్నించండి: ఎక్కువ నీరు పోయండి: అదే వేడి పంచుకోబడుతుంది, కాబట్టి ఉష్ణోగ్రత తక్కువగా మారుతుంది.",
  "a6":"ΔH ≈ {h} kJ/మోల్",
  "ex.neutral":"⚗️ ఉపాధ్యాయుని ప్రయోగశాలలో ఆమ్లం + క్షారం (తటస్థీకరణ)",
  "k.neu":"తటస్థీకరణ",
  "t4.neutral":"బలమైన ఆమ్లం, బలమైన క్షారం ఏర్పడిన ప్రతి మోల్ నీటికి సుమారు 57.1 kJ ఉష్ణాన్ని ఇస్తాయి, ఎందుకంటే చర్య కేవలం H⁺ + OH⁻ → H₂O. ఉపాధ్యాయుని ప్రయోగశాలలో మాత్రమే: కళ్లజోడు ధరించి, విలీన ద్రావణాలతో.",
  "t5":"వ్యవస్థ, పరిసరాలు: వ్యవస్థ అంటే {s}, అది తాకే నీరు; మిగిలినదంతా పరిసరాలు. వివృత వ్యవస్థ: ద్రవ్యం, శక్తి రెండూ దాటుతాయి (మూతలేని బీకరు); సంవృత: శక్తి మాత్రమే (సీలు చేసిన ఫ్లాస్కు); వివిక్త: ఏదీ దాటదు (ఆదర్శ థర్మోస్). ఇక్కడ {Q} kJ ఉష్ణం సరిహద్దు దాటుతుంది.",
  "t6":"ఉష్ణగతిక శాస్త్ర మొదటి నియమం: ΔU = q + w; శక్తి సృష్టించబడదు, నశించదు. U, H, p, V, T స్థితి ప్రమేయాలు (అవి స్థితిపై మాత్రమే ఆధారపడతాయి, మార్గంపై కాదు); q, w కావు. ఎంథాల్పీ H = U + pV, కాబట్టి స్థిర పీడనం వద్ద ΔH = q, ఇక్కడ కొలిచే ఉష్ణం.",
  "t7":"ΔH = ΔU + Δn(వాయువు) × RT: చర్యలో వాయు మోల్‌లు మారితే (బ్యూటేన్ మండడం లాగా) ΔH, ΔU కొద్దిగా వేరవుతాయి; ఘనాలు, ద్రావణాలకు దాదాపు సమానం.",
  "t8":"ఎంథాల్పీ మార్పుల రకాలు: దహనం (1 మోల్ పూర్తిగా మండుతుంది), తటస్థీకరణ (బలమైన ఆమ్లం, క్షారాలతో ఏర్పడే ప్రతి మోల్ నీటికి −57.1 kJ), ద్రావణం, సంశ్లేషణ, బంధ ఎంథాల్పీ (హెస్ నియమం చూడండి).",
  "q5i":"ఒక వాయువు {q} J ఉష్ణాన్ని గ్రహిస్తుంది, దానిపై {w} J పని జరుగుతుంది (అది సంపీడనం చెందుతుంది). దాని అంతర్గత శక్తి మార్పు ΔU ఎంత?",
  "q5o":"ఒక వాయువు {q} J ఉష్ణాన్ని గ్రహించి, వ్యాకోచిస్తూ పరిసరాలపై {w} J పని చేస్తుంది. దాని అంతర్గత శక్తి మార్పు ΔU ఎంత?",
  "s5a":"మొదటి నియమం: ΔU = q + w (వ్యవస్థ పని చేసినప్పుడు w రుణాత్మకం)",
  "q6":"{e} కు 298 K వద్ద ΔU = {u} kJ/మోల్. ΔH కనుగొనండి. (R = 8.314 J/(మోల్ K))",
  "s6a":"Δn(వాయువు) = వాయు ఉత్పన్నాల మోల్‌లు − వాయు క్రియాజనకాల మోల్‌లు = {n}",
  "q7":"ఉపాధ్యాయుని ప్రదర్శనలో {V} mL 1 M H⁠Cl ను {V} mL 1 M Na⁠OH తో ఉష్ణ నిరోధక కప్పులో కలుపుతారు. ఎంత ఉష్ణం విడుదలవుతుంది, ఉష్ణోగ్రత ఎంత పెరుగుతుంది? (ΔH = ప్రతి మోల్ నీటికి −57.1 kJ; c = 4.18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(ఏర్పడిన నీరు) = {n} మోల్ (H⁺, OH⁻ సమాన మోల్‌లు)",
  "q8":"ఇది వివృత, సంవృత లేదా వివిక్త వ్యవస్థ: {x}?",
  "s8a":"వివృత: ద్రవ్యం, శక్తి రెండూ దాటుతాయి; సంవృత: శక్తి మాత్రమే; వివిక్త: ఏదీ దాటదు",
  "sy.1":"సీలు చేసిన, పూర్తిగా ఉష్ణ నిరోధక ఫ్లాస్కులో వేడి టీ",
  "sy.2":"మూతలేని గిన్నెలో మరుగుతున్న నీరు",
  "sy.3":"ఎండలో వేడెక్కుతున్న మూసిన సోడా సీసా",
  "sy.4":"మండుతున్న కొవ్వొత్తి",
  "sy.5":"సీలు చేసిన తక్షణ చల్లని ప్యాక్",
  "sy.6":"మానవ శరీరం",
  "ty.iso":"వివిక్త",
  "ty.open":"వివృత",
  "ty.closed":"సంవృత",
  "ty.iso.w":"ద్రవ్యం గానీ (ఆదర్శంగా) ఉష్ణం గానీ గోడలు దాటవు",
  "ty.open.w":"ద్రవ్యం (ఆవిరి, వాయువులు, ఆహారం), శక్తి రెండూ దాటుతాయి",
  "ty.closed.w":"ఉష్ణం గోడలు దాటుతుంది, కానీ ద్రవ్యం దాటదు",
  "name":"ఉష్ణమోచక, ఉష్ణగ్రాహక చర్యలు",
  "fsub":"n = ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి; ఉష్ణం Q = n × |ΔH|; నీటికి c = 4.18 J ప్రతి g ప్రతి °C (m<sub>w</sub> = నీటి ద్రవ్యరాశి). ΔH < 0: ఉష్ణమోచక, ఉష్ణం విడుదల; ΔH > 0: ఉష్ణగ్రాహక, ఉష్ణం గ్రహణ",
  "idea":"బంధాలను తెంచడానికి శక్తి కావాలి, బంధాలు ఏర్పడినప్పుడు శక్తి విడుదలవుతుంది. కొత్త బంధాలు పాత వాటి కంటే ఎక్కువ శక్తి ఇస్తే చర్య ఉష్ణమోచకం, పరిసరాలు వేడెక్కుతాయి; తక్కువ ఇస్తే ఉష్ణగ్రాహకం, పరిసరాలు చల్లబడతాయి.",
  "p.sub":"పదార్థం","p.m":"చర్య జరిపే లేదా కరిగే ద్రవ్యరాశి","p.mw":"వేడెక్కే లేదా చల్లబడే నీటి ద్రవ్యరాశి","p.T0":"ప్రారంభ ఉష్ణోగ్రత",
  "ex.lpg":"🔥 గ్యాస్ పొయ్యిపై ఎల్‌పీజీ మండడం","ex.cold":"🧊 తక్షణ చల్లని ప్యాక్ (యూరియా)","ex.warmer":"🧤 చేతులు వెచ్చచేసే సంచి (ఇనుప పొడి)","ex.demo":"🧪 అమ్మోనియం నైట్రేట్ కరిగించడం (ఉపాధ్యాయ ప్రదర్శన)",
  "exo":"ఉష్ణమోచక","endo":"ఉష్ణగ్రాహక","k.burn":"దహనం","k.rust":"నెమ్మదిగా తుప్పు","k.dis":"కరగడం",
  "v.type":"రకం","v.out":"విడుదలైన ఉష్ణం","v.in":"గ్రహించిన ఉష్ణం","v.T":"నీటి ఉష్ణోగ్రత",
  "u.kj":"kJ/మోల్","u.mol":"మోల్","u.gm":"g/మోల్",
  "t1x":"{m} g {s} = {n} మోల్, {Q} kJ ఉష్ణం విడుదల చేస్తుంది. {mw} g నీటిలో అది +{dT} °C: {T0} → {Tf}.",
  "t1n":"{m} g {s} = {n} మోల్, {Q} kJ ఉష్ణం గ్రహిస్తుంది. {mw} g నీటి నుండి అది −{dT} °C: {T0} → {Tf}.",
  "t2x":"ఉష్ణమోచకం: శక్తి రేఖాచిత్రంలో క్రియాఫలాలు క్రియాజనకాల కంటే కింద ఉంటాయి; తేడా ఉష్ణంగా బయటకు వస్తుంది.",
  "t2n":"ఉష్ణగ్రాహకం: క్రియాఫలాలు క్రియాజనకాల కంటే పైన ఉంటాయి; శక్తి నీటి నుండి తీసుకుంటుంది, కాబట్టి నీరు చల్లబడుతుంది.",
  "t3":"అడగండి: కట్టె మండితే ఉష్ణం వస్తుంది, అయినా ముందు అగ్గిపుల్ల ఎందుకు వెలిగించాలి? (మొదటి బంధాలను తెంచడానికి ఉత్తేజిత శక్తి కావాలి: రేఖాచిత్రంలోని ఉబ్బు.)",
  "t4.lpg":"ఎల్‌పీజీలో ఎక్కువగా బ్యూటేన్, ప్రొపేన్ ఉంటాయి. మండినప్పుడు గ్రాముకు చాలా శక్తి వస్తుంది, అందుకే పాత్ర త్వరగా వేడెక్కుతుంది. వాడిన తర్వాత నాబ్ ఆపండి: గ్యాస్ లీక్ ప్రమాదకరం.",
  "t4.cold":"ప్యాక్‌ను నొక్కితే లోపలి నీటి సంచి పగులుతుంది; యూరియా కరిగి పరిసరాల నుండి ఉష్ణం తీసుకుంటుంది, కాబట్టి బెణికిన చీలమండపై ప్యాక్ మంచులా చల్లగా ఉంటుంది.",
  "t4.warmer":"ఇనుప పొడి ఉప్పు, నీటి సహాయంతో గాలిలోని ఆక్సిజన్‌తో తుప్పు పడుతుంది: తుప్పు చర్యే, కానీ వేగంగా. ఉష్ణం గంటల పాటు వస్తుంది (ఇక్కడ: అంతా నీటికి వెళ్తే).",
  "t4.demo":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: కళ్లద్దాలు ధరించి కొన్ని గ్రాములు నీటిలో కరిగించి, విద్యార్థులను బీకరు బయట తాకనివ్వండి. అమ్మోనియం నైట్రేట్‌ను ఎప్పుడూ వేడిచేయవద్దు, ఇంధనాలతో కలపవద్దు.",
  "c.flame":"నీలి మంట: మండే వాయువు","c.squeeze":"నొక్కండి: లోపలి సంచి పగులుతుంది","c.air":"గాలి లోపలికి, ఉష్ణం బయటకు","c.demo":"👩‍🏫 ఉపాధ్యాయ ప్రదర్శన మాత్రమే","c.goggles":"కళ్లద్దాలు · రుచి చూడవద్దు",
  "c.energy":"శక్తి →","c.progress":"చర్య పురోగతి →","c.react":"క్రియాజనకాలు","c.prod":"క్రియాఫలాలు","c.ea":"ఉత్తేజిత శక్తి",
  "c.water":"నీరు","c.out":"విడుదలైన ఉష్ణం","c.in":"గ్రహించిన ఉష్ణం","c.boil":"నీరు మరుగుతుంది","c.freeze":"0 °C కంటే తక్కువ: నీరు గడ్డకట్టడం మొదలవుతుంది",
  "q1":"బోర్డుపై: {m} g {s} (M = {M} g/మోల్, ΔH = {dH} kJ/మోల్) {T0} °C వద్ద ఉన్న {mw} g నీటిని వేడిచేస్తుంది లేదా చల్లబరుస్తుంది. ఉష్ణం, చివరి ఉష్ణోగ్రత కనుగొనండి.",
  "s1x":"ఉష్ణమోచకం, నీరు వేడెక్కుతుంది: {T0} + {d} = {Tf} °C","s1n":"ఉష్ణగ్రాహకం, నీరు చల్లబడుతుంది: {T0} − {d} = {Tf} °C",
  "q2":"ఒక చర్యకు ΔH = {dH} kJ/మోల్. ఇది ఉష్ణమోచకమా, ఉష్ణగ్రాహకమా? {n} మోల్‌కు ఎంత ఉష్ణం మారుతుంది?",
  "s2x":"ΔH = {dH} ఋణాత్మకం: ఉష్ణం విడుదల","s2n":"ΔH = {dH} ధనాత్మకం: ఉష్ణం గ్రహణ",
  "a2x":"ఉష్ణమోచకం: {Q} kJ విడుదల","a2n":"ఉష్ణగ్రాహకం: {Q} kJ గ్రహణ",
  "q3":"ఒక లవణం {mw} g నీటిలో కరిగి ఉష్ణోగ్రత {T1} °C నుండి {T2} °C కి మారింది. ఎంత ఉష్ణం మారింది, ఇది ఉష్ణమోచకమా ఉష్ణగ్రాహకమా? (c = 4.18 J/g°C)",
  "s3x":"నీరు వేడెక్కింది, కాబట్టి ఉష్ణం విడుదలైంది","s3n":"నీరు చల్లబడింది, కాబట్టి ఉష్ణం గ్రహించబడింది",
  "q4":"మీథేన్ మండితే మోల్‌కు (16 g) 890 kJ వస్తుంది. ఉష్ణం అంతా నీటికి వెళ్తే, {mw} g నీటిని {T} °C నుండి 100 °C కి వేడిచేయడానికి ఎన్ని గ్రాములు కావాలి?",
  "s4b":"గ్రాముకు: 890 ÷ 16 = 55.6 kJ"
 },
 ta:{
  "sw.s.lpg":"எல்பிஜி (பியூட்டேன்)","sw.s.ch4":"மீத்தேன் வாயு","sw.s.fe":"இரும்புத் தூள்","sw.s.urea":"யூரியா","sw.s.an":"அம்மோனியம் நைட்ரேட்","sw.s.naoh":"சோடியம் ஹைட்ராக்சைடு","sw.k.burn":"{m} g (கிராம்) {nm}, {T0} °C இல் உள்ள {mw} g நீர் கொண்ட பாத்திரத்தின் கீழ் எரிகிறது.","sw.k.rust":"கை சூடாக்கும் பையில் {m} g (கிராம்) {nm} வேகமாகத் துருப்பிடிக்கிறது. அதன் வெப்பம் {T0} °C இல் உள்ள {mw} g நீருக்குச் செல்கிறது.","sw.k.dis":"{m} g (கிராம்) {nm}, {T0} °C இல் உள்ள {mw} g நீரில் கரைகிறது.","sw.disCold":"{m} g (கிராம்) {nm}, {T0} °C இல் உள்ள {mw} g நீரில் கரைகிறது, உடனடிக் குளிர் பையில் போல.","sw.k.neu":"{m} g (கிராம்) {nm} என்ற காரம், {T0} °C இல் உள்ள {mw} g நீரில் அமிலத்துடன் வினைபுரிகிறது.","sw.idea":"வினைகள் வெப்பத்தை நகர்த்துகின்றன. <b>வெப்ப உமிழ்</b> வினைகள் வெப்பத்தை வெளியிடுகின்றன, எனவே பொருள்கள் சூடாகின்றன (நெருப்பு போல). <b>வெப்பம் கொள்</b> வினைகள் வெப்பத்தை உள்ளே எடுக்கின்றன, எனவே பொருள்கள் குளிர்கின்றன (ஐஸ் பை போல).","sw.molesX":"வேதியியலாளர்கள் துகள்களை மோல் எனப்படும் பொதிகளாக எண்ணுகிறார்கள்: {m} ÷ {M} = {n} mol. ஒவ்வொரு மோலும் {H} kJ (கிலோஜூல், வெப்ப அலகு) வெளியிடுகிறது, எனவே {n} × {H} = <b>{Q} kJ</b>.","sw.molesN":"வேதியியலாளர்கள் துகள்களை மோல் எனப்படும் பொதிகளாக எண்ணுகிறார்கள்: {m} ÷ {M} = {n} mol. ஒவ்வொரு மோலும் {H} kJ (கிலோஜூல், வெப்ப அலகு) எடுத்துக்கொள்கிறது, எனவே {n} × {H} = <b>{Q} kJ</b>.","sw.boil":"இது <b>வெப்ப உமிழ்</b> வினை. அவ்வளவு வெப்பம் நீரை {dT} °C சூடாக்கலாம், ஆனால் நீர் 100 °C இல் கொதிக்கிறது, எனவே அங்கேயே நிற்கிறது, மீதி வெப்பம் நீரை ஆவியாக்குகிறது.","sw.exo":"இது <b>வெப்ப உமிழ்</b> வினை: வெப்பம் நீரை {dT} °C சூடாக்குகிறது, {T0} இலிருந்து {tf} வரை.","sw.endo":"இது <b>வெப்பம் கொள்</b> வினை: வெப்பம் நீரிலிருந்து எடுக்கப்படுகிறது, நீர் {dT} °C குளிர்கிறது, {T0} இலிருந்து {Tf} °C வரை.","sw.freeze":"(உண்மையான நீர் அதற்கு முன் 0 °C இல் உறையத் தொடங்கும்.)","sw.demo":"இது கண்ணாடி அணிந்து செய்யும் <b>ஆசிரியர் செய்முறை</b> மட்டுமே.","sw.gas":"சமைத்த பிறகு எப்போதும் எரிவாயுக் குமிழை அணையுங்கள்: கசிவுகள் ஆபத்தானவை.","sw.try":"முயன்று பாருங்கள்: அதிக நீர் சேருங்கள்: அதே வெப்பம் பகிரப்படுகிறது, எனவே வெப்பநிலை குறைவாக மாறுகிறது.",
  "a6":"ΔH ≈ {h} kJ/மோல்",
  "ex.neutral":"⚗️ ஆசிரியரின் ஆய்வகத்தில் அமிலம் + காரம் (நடுநிலையாக்கல்)",
  "k.neu":"நடுநிலையாக்கல்",
  "t4.neutral":"வலிமையான அமிலமும் வலிமையான காரமும் உருவாகும் ஒவ்வொரு மோல் நீருக்கும் சுமார் 57.1 kJ வெப்பம் தருகின்றன, ஏனெனில் வினை வெறும் H⁺ + OH⁻ → H₂O. ஆசிரியரின் ஆய்வகத்தில் மட்டும்: கண்ணாடி அணிந்து, நீர்த்த கரைசல்களுடன்.",
  "t5":"அமைப்பும் சூழலும்: அமைப்பு என்பது {s} மற்றும் அது தொடும் நீர்; மற்றவை அனைத்தும் சூழல். திறந்த அமைப்பு: பொருளும் ஆற்றலும் கடக்கும் (திறந்த முகவை); மூடிய: ஆற்றல் மட்டும் (மூடிய குடுவை); தனித்த: எதுவும் கடக்காது (சிறந்த வெப்பக்குடுவை). இங்கு {Q} kJ வெப்பம் எல்லையைக் கடக்கிறது.",
  "t6":"வெப்ப இயக்கவியலின் முதல் விதி: ΔU = q + w; ஆற்றலை ஆக்கவோ அழிக்கவோ முடியாது. U, H, p, V, T நிலைச் சார்புகள் (அவை நிலையை மட்டுமே சார்ந்தவை, பாதையை அல்ல); q, w அல்ல. என்தால்பி H = U + pV, எனவே மாறா அழுத்தத்தில் ΔH = q, இங்கு அளக்கப்படும் வெப்பம்.",
  "t7":"ΔH = ΔU + Δn(வாயு) × RT: வினையில் வாயு மோல்கள் மாறினால் (பியூட்டேன் எரிதல் போல) ΔH, ΔU சிறிது வேறுபடும்; திண்மங்கள், கரைசல்களுக்கு ஏறக்குறையச் சமம்.",
  "t8":"என்தால்பி மாற்ற வகைகள்: எரிதல் (1 மோல் முழுமையாக எரிகிறது), நடுநிலையாக்கல் (வலிய அமிலம், வலிய காரம் தரும் ஒவ்வொரு மோல் நீருக்கும் −57.1 kJ), கரைதல், உருவாதல், பிணைப்பு என்தால்பி (ஹெஸ் விதி பார்க்க).",
  "q5i":"ஒரு வாயு {q} J வெப்பத்தை உட்கவர்கிறது, அதன்மீது {w} J வேலை செய்யப்படுகிறது (அது அழுத்தப்படுகிறது). அதன் அக ஆற்றல் மாற்றம் ΔU என்ன?",
  "q5o":"ஒரு வாயு {q} J வெப்பத்தை உட்கவர்ந்து, விரிவடையும்போது சூழல்மீது {w} J வேலை செய்கிறது. அதன் அக ஆற்றல் மாற்றம் ΔU என்ன?",
  "s5a":"முதல் விதி: ΔU = q + w (அமைப்பு வேலை செய்யும்போது w எதிர்க்குறி)",
  "q6":"{e} க்கு 298 K இல் ΔU = {u} kJ/மோல். ΔH காண்க. (R = 8.314 J/(மோல் K))",
  "s6a":"Δn(வாயு) = வாயு விளைபொருள் மோல்கள் − வாயு வினைபடு பொருள் மோல்கள் = {n}",
  "q7":"ஆசிரியரின் செயல்விளக்கத்தில் {V} mL 1 M H⁠Cl ஐ {V} mL 1 M Na⁠OH உடன் வெப்பம் கடத்தாக் கோப்பையில் கலக்கின்றனர். எவ்வளவு வெப்பம் வெளிவரும், வெப்பநிலை எவ்வளவு உயரும்? (ΔH = ஒவ்வொரு மோல் நீருக்கும் −57.1 kJ; c = 4.18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(உருவான நீர்) = {n} மோல் (H⁺, OH⁻ சம மோல்கள்)",
  "q8":"இது திறந்த, மூடிய அல்லது தனித்த அமைப்பா: {x}?",
  "s8a":"திறந்த: பொருளும் ஆற்றலும் கடக்கும்; மூடிய: ஆற்றல் மட்டும்; தனித்த: எதுவும் கடக்காது",
  "sy.1":"மூடிய, முழுமையாக வெப்பம் கடத்தாக் குடுவையில் சூடான தேநீர்",
  "sy.2":"திறந்த பாத்திரத்தில் கொதிக்கும் நீர்",
  "sy.3":"வெயிலில் சூடாகும் மூடிய சோடா பாட்டில்",
  "sy.4":"எரியும் மெழுகுவர்த்தி",
  "sy.5":"மூடிய உடனடி குளிர் பை",
  "sy.6":"மனித உடல்",
  "ty.iso":"தனித்த",
  "ty.open":"திறந்த",
  "ty.closed":"மூடிய",
  "ty.iso.w":"பொருளோ (சிறந்த நிலையில்) வெப்பமோ சுவர்களைக் கடக்காது",
  "ty.open.w":"பொருள் (நீராவி, வாயுக்கள், உணவு), ஆற்றல் இரண்டும் கடக்கும்",
  "ty.closed.w":"வெப்பம் சுவர்களைக் கடக்கும், பொருள் கடக்காது",
  "name":"வெப்ப உமிழ் மற்றும் வெப்பம் கொள் வினைகள்",
  "fsub":"n = நிறை ÷ மோலார் நிறை; வெப்பம் Q = n × |ΔH|; நீருக்கு c = 4.18 J ஒரு g க்கு ஒரு °C க்கு (m<sub>w</sub> = நீரின் நிறை). ΔH < 0: வெப்ப உமிழ், வெப்பம் வெளியிடும்; ΔH > 0: வெப்பம் கொள், வெப்பம் ஏற்கும்",
  "idea":"பிணைப்புகளை உடைக்க ஆற்றல் தேவை, பிணைப்புகள் உருவாகும்போது ஆற்றல் வெளியாகிறது. புதிய பிணைப்புகள் பழையவை எடுத்ததை விட அதிகம் தந்தால் வினை வெப்ப உமிழ், சுற்றுப்புறம் சூடாகும்; குறைவாகத் தந்தால் வெப்பம் கொள், சுற்றுப்புறம் குளிரும்.",
  "p.sub":"பொருள்","p.m":"வினைபுரியும் அல்லது கரையும் நிறை","p.mw":"சூடாகும் அல்லது குளிரும் நீரின் நிறை","p.T0":"தொடக்க வெப்பநிலை",
  "ex.lpg":"🔥 எரிவாயு அடுப்பில் எல்பிஜி எரிதல்","ex.cold":"🧊 உடனடி குளிர் பை (யூரியா)","ex.warmer":"🧤 கை சூடாக்கி (இரும்புத் தூள்)","ex.demo":"🧪 அம்மோனியம் நைட்ரேட் கரைத்தல் (ஆசிரியர் செய்முறை)",
  "exo":"வெப்ப உமிழ்","endo":"வெப்பம் கொள்","k.burn":"எரிதல்","k.rust":"மெதுவான துருப்பிடித்தல்","k.dis":"கரைதல்",
  "v.type":"வகை","v.out":"வெளியான வெப்பம்","v.in":"ஏற்ற வெப்பம்","v.T":"நீரின் வெப்பநிலை",
  "u.kj":"kJ/மோல்","u.mol":"மோல்","u.gm":"g/மோல்",
  "t1x":"{m} g {s} = {n} மோல், {Q} kJ வெப்பத்தை வெளியிடுகிறது. {mw} g நீரில் அது +{dT} °C: {T0} → {Tf}.",
  "t1n":"{m} g {s} = {n} மோல், {Q} kJ வெப்பத்தை ஏற்கிறது. {mw} g நீரிலிருந்து அது −{dT} °C: {T0} → {Tf}.",
  "t2x":"வெப்ப உமிழ்: ஆற்றல் வரைபடத்தில் விளைபொருள்கள் வினைபடுபொருள்களுக்குக் கீழே; வேறுபாடு வெப்பமாக வெளியேறுகிறது.",
  "t2n":"வெப்பம் கொள்: விளைபொருள்கள் வினைபடுபொருள்களுக்கு மேலே; ஆற்றல் நீரிடமிருந்து எடுக்கப்படுகிறது, அதனால் நீர் குளிர்கிறது.",
  "t3":"கேளுங்கள்: விறகு எரிந்தால் வெப்பம் வருகிறது, ஆனாலும் முதலில் தீக்குச்சி ஏன் கொளுத்த வேண்டும்? (முதல் பிணைப்புகளை உடைக்க கிளர்வு ஆற்றல் தேவை: வரைபடத்தின் மேடு.)",
  "t4.lpg":"எல்பிஜியில் பெரும்பாலும் பியூட்டேன், புரோப்பேன் உள்ளன. எரியும்போது ஒரு கிராமுக்கு நிறைய ஆற்றல் வெளியாகிறது, அதனால் பாத்திரம் விரைவில் சூடாகிறது. பயன்படுத்திய பின் குமிழை மூடுங்கள்: வாயுக் கசிவு ஆபத்து.",
  "t4.cold":"பையை அழுத்தினால் உள்ளே உள்ள நீர்ப் பை உடைகிறது; யூரியா கரைந்து சுற்றுப்புறத்திலிருந்து வெப்பத்தை எடுக்கிறது, அதனால் சுளுக்கிய கணுக்காலில் பை பனிபோல் குளிர்கிறது.",
  "t4.warmer":"இரும்புத் தூள் உப்பு, நீர் உதவியுடன் காற்றின் ஆக்சிஜனுடன் துருப்பிடிக்கிறது: துருவின் அதே வினை, ஆனால் விரைவாக. வெப்பம் பல மணி நேரம் வெளியாகிறது (இங்கு: முழுதும் நீருக்குச் சென்றால்).",
  "t4.demo":"ஆசிரியர் செய்முறை மட்டும்: கண்ணாடி அணிந்து சில கிராம்களை நீரில் கரைத்து, மாணவர்கள் முகவையை வெளியே தொட்டுப் பார்க்கட்டும். அம்மோனியம் நைட்ரேட்டை ஒருபோதும் சூடாக்கவோ எரிபொருளுடன் கலக்கவோ கூடாது.",
  "c.flame":"நீலச் சுடர்: எரியும் வாயு","c.squeeze":"அழுத்து: உள் பை உடையும்","c.air":"காற்று உள்ளே, வெப்பம் வெளியே","c.demo":"👩‍🏫 ஆசிரியர் செய்முறை மட்டும்","c.goggles":"கண்ணாடி · சுவைக்கக் கூடாது",
  "c.energy":"ஆற்றல் →","c.progress":"வினையின் முன்னேற்றம் →","c.react":"வினைபடுபொருள்கள்","c.prod":"விளைபொருள்கள்","c.ea":"கிளர்வு ஆற்றல்",
  "c.water":"நீர்","c.out":"வெளியான வெப்பம்","c.in":"ஏற்ற வெப்பம்","c.boil":"நீர் கொதிக்கும்","c.freeze":"0 °C க்குக் கீழே: நீர் உறையத் தொடங்கும்",
  "q1":"பலகையில்: {m} g {s} (M = {M} g/மோல், ΔH = {dH} kJ/மோல்) {T0} °C இல் உள்ள {mw} g நீரைச் சூடாக்குகிறது அல்லது குளிர்விக்கிறது. வெப்பத்தையும் இறுதி வெப்பநிலையையும் காண்க.",
  "s1x":"வெப்ப உமிழ், நீர் சூடாகிறது: {T0} + {d} = {Tf} °C","s1n":"வெப்பம் கொள், நீர் குளிர்கிறது: {T0} − {d} = {Tf} °C",
  "q2":"ஒரு வினைக்கு ΔH = {dH} kJ/மோல். இது வெப்ப உமிழா, வெப்பம் கொள்ளா? {n} மோலுக்கு எவ்வளவு வெப்பம் மாறுகிறது?",
  "s2x":"ΔH = {dH} எதிர்க்குறி: வெப்பம் வெளியாகிறது","s2n":"ΔH = {dH} நேர்க்குறி: வெப்பம் ஏற்கப்படுகிறது",
  "a2x":"வெப்ப உமிழ்: {Q} kJ வெளியாகிறது","a2n":"வெப்பம் கொள்: {Q} kJ ஏற்கப்படுகிறது",
  "q3":"ஒரு உப்பு {mw} g நீரில் கரைந்து வெப்பநிலை {T1} °C இலிருந்து {T2} °C ஆகிறது. எவ்வளவு வெப்பம் மாறியது, வினை வெப்ப உமிழா வெப்பம் கொள்ளா? (c = 4.18 J/g°C)",
  "s3x":"நீர் சூடானது, எனவே வெப்பம் வெளியானது","s3n":"நீர் குளிர்ந்தது, எனவே வெப்பம் ஏற்கப்பட்டது",
  "q4":"மீத்தேன் எரிந்தால் ஒரு மோலுக்கு (16 g) 890 kJ கிடைக்கிறது. வெப்பம் முழுதும் நீருக்குச் சென்றால், {mw} g நீரை {T} °C இலிருந்து 100 °C க்குச் சூடாக்க எத்தனை கிராம் தேவை?",
  "s4b":"ஒரு கிராமுக்கு: 890 ÷ 16 = 55.6 kJ"
 },
 kn:{
  "sw.s.lpg":"ಎಲ್‌ಪಿಜಿ (ಬ್ಯೂಟೇನ್)","sw.s.ch4":"ಮೀಥೇನ್ ಅನಿಲ","sw.s.fe":"ಕಬ್ಬಿಣದ ಪುಡಿ","sw.s.urea":"ಯೂರಿಯಾ","sw.s.an":"ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್","sw.s.naoh":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","sw.k.burn":"{m} g (ಗ್ರಾಂ) {nm}, {T0} °C ಯ {mw} g ನೀರಿರುವ ಪಾತ್ರೆಯ ಕೆಳಗೆ ಉರಿಯುತ್ತದೆ.","sw.k.rust":"ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ ಚೀಲದಲ್ಲಿ {m} g (ಗ್ರಾಂ) {nm} ಬೇಗನೆ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ. ಅದರ ಶಾಖ {T0} °C ಯ {mw} g ನೀರಿಗೆ ಹೋಗುತ್ತದೆ.","sw.k.dis":"{m} g (ಗ್ರಾಂ) {nm}, {T0} °C ಯ {mw} g ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ.","sw.disCold":"{m} g (ಗ್ರಾಂ) {nm}, {T0} °C ಯ {mw} g ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ, ತಕ್ಷಣ ತಂಪು ನೀಡುವ ಪ್ಯಾಕ್‌ನಲ್ಲಿ ಇರುವಂತೆ.","sw.k.neu":"{m} g (ಗ್ರಾಂ) {nm} ಎಂಬ ಪ್ರತ್ಯಾಮ್ಲ, {T0} °C ಯ {mw} g ನೀರಿನಲ್ಲಿ ಆಮ್ಲದೊಂದಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ.","sw.idea":"ಕ್ರಿಯೆಗಳು ಶಾಖವನ್ನು ಸಾಗಿಸುತ್ತವೆ. <b>ಬಹಿರುಷ್ಣಕ</b> ಕ್ರಿಯೆಗಳು ಶಾಖವನ್ನು ಹೊರಗೆ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ ವಸ್ತುಗಳು ಬಿಸಿಯಾಗುತ್ತವೆ (ಬೆಂಕಿಯಂತೆ). <b>ಅಂತರುಷ್ಣಕ</b> ಕ್ರಿಯೆಗಳು ಶಾಖವನ್ನು ಒಳಗೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ವಸ್ತುಗಳು ತಣ್ಣಗಾಗುತ್ತವೆ (ಐಸ್ ಪ್ಯಾಕ್‌ನಂತೆ).","sw.molesX":"ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಕಣಗಳನ್ನು ಮೋಲ್ ಎಂಬ ಪೊಟ್ಟಣಗಳಲ್ಲಿ ಎಣಿಸುತ್ತಾರೆ: {m} ÷ {M} = {n} mol. ಪ್ರತಿ ಮೋಲ್ {H} kJ (ಕಿಲೋಜೂಲ್, ಶಾಖದ ಒಂದು ಏಕಮಾನ) ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ {n} × {H} = <b>{Q} kJ</b>.","sw.molesN":"ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಕಣಗಳನ್ನು ಮೋಲ್ ಎಂಬ ಪೊಟ್ಟಣಗಳಲ್ಲಿ ಎಣಿಸುತ್ತಾರೆ: {m} ÷ {M} = {n} mol. ಪ್ರತಿ ಮೋಲ್ {H} kJ (ಕಿಲೋಜೂಲ್, ಶಾಖದ ಒಂದು ಏಕಮಾನ) ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ {n} × {H} = <b>{Q} kJ</b>.","sw.boil":"ಇದು <b>ಬಹಿರುಷ್ಣಕ</b>. ಅಷ್ಟು ಶಾಖ ನೀರನ್ನು {dT} °C ಬಿಸಿ ಮಾಡಬಹುದಿತ್ತು, ಆದರೆ ನೀರು 100 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ ಮತ್ತು ಉಳಿದ ಶಾಖ ನೀರನ್ನು ಆವಿಯಾಗಿಸುತ್ತದೆ.","sw.exo":"ಇದು <b>ಬಹಿರುಷ್ಣಕ</b>: ಶಾಖ ನೀರನ್ನು {dT} °C ಬಿಸಿ ಮಾಡುತ್ತದೆ, {T0} ರಿಂದ {tf} ವರೆಗೆ.","sw.endo":"ಇದು <b>ಅಂತರುಷ್ಣಕ</b>: ಶಾಖವನ್ನು ನೀರಿನಿಂದ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ, ನೀರು {dT} °C ತಣ್ಣಗಾಗುತ್ತದೆ, {T0} ರಿಂದ {Tf} °C ವರೆಗೆ.","sw.freeze":"(ನಿಜವಾದ ನೀರು ಮೊದಲು 0 °C ನಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟಲು ಆರಂಭಿಸುತ್ತಿತ್ತು.)","sw.demo":"ಇದು ಕನ್ನಡಕ ಧರಿಸಿ ಮಾಡುವ <b>ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ</b> ಮಾತ್ರ.","sw.gas":"ಅಡುಗೆಯ ನಂತರ ಯಾವಾಗಲೂ ಗ್ಯಾಸ್ ಗುಂಡಿಯನ್ನು ಆರಿಸಿ: ಸೋರಿಕೆ ಅಪಾಯಕಾರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹೆಚ್ಚು ನೀರು ಸೇರಿಸಿ: ಅದೇ ಶಾಖ ಹಂಚಿಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತಾಪಮಾನ ಕಡಿಮೆ ಬದಲಾಗುತ್ತದೆ.",
  "a6":"ΔH ≈ {h} kJ/ಮೋಲ್",
  "ex.neutral":"⚗️ ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಆಮ್ಲ + ಪ್ರತ್ಯಾಮ್ಲ (ತಟಸ್ಥೀಕರಣ)",
  "k.neu":"ತಟಸ್ಥೀಕರಣ",
  "t4.neutral":"ಪ್ರಬಲ ಆಮ್ಲ ಮತ್ತು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ ಉಂಟಾದ ಪ್ರತಿ ಮೋಲ್ ನೀರಿಗೆ ಸುಮಾರು 57.1 kJ ಉಷ್ಣ ಕೊಡುತ್ತವೆ, ಏಕೆಂದರೆ ಕ್ರಿಯೆ ಕೇವಲ H⁺ + OH⁻ → H₂O. ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ: ಕನ್ನಡಕ ಧರಿಸಿ, ದುರ್ಬಲ ದ್ರಾವಣಗಳೊಂದಿಗೆ.",
  "t5":"ವ್ಯವಸ್ಥೆ ಮತ್ತು ಪರಿಸರ: ವ್ಯವಸ್ಥೆ ಎಂದರೆ {s} ಮತ್ತು ಅದು ಮುಟ್ಟುವ ನೀರು; ಉಳಿದುದೆಲ್ಲ ಪರಿಸರ. ತೆರೆದ ವ್ಯವಸ್ಥೆ: ದ್ರವ್ಯ ಮತ್ತು ಶಕ್ತಿ ಎರಡೂ ದಾಟುತ್ತವೆ (ತೆರೆದ ಬೀಕರ್); ಮುಚ್ಚಿದ: ಶಕ್ತಿ ಮಾತ್ರ (ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್); ಪ್ರತ್ಯೇಕಿತ: ಏನೂ ದಾಟದು (ಆದರ್ಶ ಥರ್ಮಾಸ್). ಇಲ್ಲಿ {Q} kJ ಉಷ್ಣ ಗಡಿ ದಾಟುತ್ತದೆ.",
  "t6":"ಉಷ್ಣಗತಿಶಾಸ್ತ್ರದ ಮೊದಲ ನಿಯಮ: ΔU = q + w; ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲೂ ನಾಶಮಾಡಲೂ ಆಗದು. U, H, p, V, T ಸ್ಥಿತಿ ಫಲನಗಳು (ಅವು ಸ್ಥಿತಿಯನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸುತ್ತವೆ, ಮಾರ್ಗವನ್ನಲ್ಲ); q ಮತ್ತು w ಅಲ್ಲ. ಎಂಥಾಲ್ಪಿ H = U + pV, ಆದ್ದರಿಂದ ಸ್ಥಿರ ಒತ್ತಡದಲ್ಲಿ ΔH = q, ಇಲ್ಲಿ ಅಳೆಯುವ ಉಷ್ಣ.",
  "t7":"ΔH = ΔU + Δn(ಅನಿಲ) × RT: ಕ್ರಿಯೆಯಲ್ಲಿ ಅನಿಲದ ಮೋಲ್‌ಗಳು ಬದಲಾದರೆ (ಬ್ಯೂಟೇನ್ ಉರಿಯುವಂತೆ) ΔH ಮತ್ತು ΔU ಸ್ವಲ್ಪ ಬೇರೆಯಾಗುತ್ತವೆ; ಘನಗಳು ಮತ್ತು ದ್ರಾವಣಗಳಿಗೆ ಬಹುತೇಕ ಸಮ.",
  "t8":"ಎಂಥಾಲ್ಪಿ ಬದಲಾವಣೆಯ ವಿಧಗಳು: ದಹನ (1 ಮೋಲ್ ಸಂಪೂರ್ಣ ಉರಿಯುತ್ತದೆ), ತಟಸ್ಥೀಕರಣ (ಪ್ರಬಲ ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲದಿಂದ ಉಂಟಾದ ಪ್ರತಿ ಮೋಲ್ ನೀರಿಗೆ −57.1 kJ), ದ್ರಾವಣ, ರಚನೆ ಮತ್ತು ಬಂಧ ಎಂಥಾಲ್ಪಿ (ಹೆಸ್ ನಿಯಮ ನೋಡಿ).",
  "q5i":"ಒಂದು ಅನಿಲ {q} J ಉಷ್ಣ ಹೀರುತ್ತದೆ ಮತ್ತು ಅದರ ಮೇಲೆ {w} J ಕೆಲಸ ಮಾಡಲಾಗುತ್ತದೆ (ಅದು ಸಂಪೀಡನಗೊಳ್ಳುತ್ತದೆ). ಅದರ ಆಂತರಿಕ ಶಕ್ತಿ ಬದಲಾವಣೆ ΔU ಎಷ್ಟು?",
  "q5o":"ಒಂದು ಅನಿಲ {q} J ಉಷ್ಣ ಹೀರಿ, ವಿಸ್ತರಿಸುವಾಗ ಪರಿಸರದ ಮೇಲೆ {w} J ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಅದರ ಆಂತರಿಕ ಶಕ್ತಿ ಬದಲಾವಣೆ ΔU ಎಷ್ಟು?",
  "s5a":"ಮೊದಲ ನಿಯಮ: ΔU = q + w (ವ್ಯವಸ್ಥೆ ಕೆಲಸ ಮಾಡಿದಾಗ w ಋಣಾತ್ಮಕ)",
  "q6":"{e} ಗೆ 298 K ನಲ್ಲಿ ΔU = {u} kJ/ಮೋಲ್. ΔH ಕಂಡುಹಿಡಿಯಿರಿ. (R = 8.314 J/(ಮೋಲ್ K))",
  "s6a":"Δn(ಅನಿಲ) = ಅನಿಲ ಉತ್ಪನ್ನಗಳ ಮೋಲ್ − ಅನಿಲ ಕ್ರಿಯಾಕಾರಕಗಳ ಮೋಲ್ = {n}",
  "q7":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ {V} mL 1 M H⁠Cl ಅನ್ನು {V} mL 1 M Na⁠OH ನೊಂದಿಗೆ ಉಷ್ಣನಿರೋಧಕ ಕಪ್‌ನಲ್ಲಿ ಬೆರೆಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ತಾಪ ಎಷ್ಟು ಏರುತ್ತದೆ? (ΔH = ಪ್ರತಿ ಮೋಲ್ ನೀರಿಗೆ −57.1 kJ; c = 4.18 J/g °C; 1 mL ≈ 1 g)",
  "s7a":"n(ಉಂಟಾದ ನೀರು) = {n} ಮೋಲ್ (H⁺ ಮತ್ತು OH⁻ ಸಮ ಮೋಲ್)",
  "q8":"ಇದು ತೆರೆದ, ಮುಚ್ಚಿದ ಅಥವಾ ಪ್ರತ್ಯೇಕಿತ ವ್ಯವಸ್ಥೆಯೇ: {x}?",
  "s8a":"ತೆರೆದ: ದ್ರವ್ಯ ಮತ್ತು ಶಕ್ತಿ ದಾಟುತ್ತವೆ; ಮುಚ್ಚಿದ: ಶಕ್ತಿ ಮಾತ್ರ; ಪ್ರತ್ಯೇಕಿತ: ಏನೂ ದಾಟದು",
  "sy.1":"ಮುಚ್ಚಿದ, ಸಂಪೂರ್ಣ ಉಷ್ಣನಿರೋಧಕ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಬಿಸಿ ಚಹಾ",
  "sy.2":"ತೆರೆದ ಪಾತ್ರೆಯಲ್ಲಿ ಕುದಿಯುವ ನೀರು",
  "sy.3":"ಬಿಸಿಲಿನಲ್ಲಿ ಬಿಸಿಯಾಗುವ ಮುಚ್ಚಿದ ಸೋಡಾ ಬಾಟಲಿ",
  "sy.4":"ಉರಿಯುವ ಮೇಣದಬತ್ತಿ",
  "sy.5":"ಮುಚ್ಚಿದ ತಕ್ಷಣ ತಂಪು ಚೀಲ",
  "sy.6":"ಮಾನವ ದೇಹ",
  "ty.iso":"ಪ್ರತ್ಯೇಕಿತ",
  "ty.open":"ತೆರೆದ",
  "ty.closed":"ಮುಚ್ಚಿದ",
  "ty.iso.w":"ದ್ರವ್ಯವಾಗಲಿ (ಆದರ್ಶವಾಗಿ) ಉಷ್ಣವಾಗಲಿ ಗೋಡೆ ದಾಟದು",
  "ty.open.w":"ದ್ರವ್ಯ (ಆವಿ, ಅನಿಲಗಳು, ಆಹಾರ) ಮತ್ತು ಶಕ್ತಿ ಎರಡೂ ದಾಟುತ್ತವೆ",
  "ty.closed.w":"ಉಷ್ಣ ಗೋಡೆ ದಾಟುತ್ತದೆ, ಆದರೆ ದ್ರವ್ಯ ದಾಟದು",
  "name":"ಬಹಿರುಷ್ಣಕ ಮತ್ತು ಅಂತರುಷ್ಣಕ ಕ್ರಿಯೆಗಳು",
  "fsub":"n = ರಾಶಿ ÷ ಮೋಲಾರ್ ರಾಶಿ; ಉಷ್ಣ Q = n × |ΔH|; ನೀರಿಗೆ c = 4.18 J ಪ್ರತಿ g ಪ್ರತಿ °C (m<sub>w</sub> = ನೀರಿನ ರಾಶಿ). ΔH < 0: ಬಹಿರುಷ್ಣಕ, ಉಷ್ಣ ಬಿಡುಗಡೆ; ΔH > 0: ಅಂತರುಷ್ಣಕ, ಉಷ್ಣ ಹೀರಿಕೆ",
  "idea":"ಬಂಧಗಳನ್ನು ಮುರಿಯಲು ಶಕ್ತಿ ಬೇಕು, ಬಂಧಗಳು ಉಂಟಾದಾಗ ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ. ಹೊಸ ಬಂಧಗಳು ಹಳೆಯವು ತೆಗೆದುಕೊಂಡದ್ದಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೊಟ್ಟರೆ ಕ್ರಿಯೆ ಬಹಿರುಷ್ಣಕ, ಸುತ್ತಲಿನದು ಬಿಸಿಯಾಗುತ್ತದೆ; ಕಡಿಮೆ ಕೊಟ್ಟರೆ ಅಂತರುಷ್ಣಕ, ಸುತ್ತಲಿನದು ತಂಪಾಗುತ್ತದೆ.",
  "p.sub":"ವಸ್ತು","p.m":"ಕ್ರಿಯೆ ನಡೆಸುವ ಅಥವಾ ಕರಗುವ ರಾಶಿ","p.mw":"ಬಿಸಿ ಅಥವಾ ತಂಪಾಗುವ ನೀರಿನ ರಾಶಿ","p.T0":"ಆರಂಭಿಕ ತಾಪ",
  "ex.lpg":"🔥 ಗ್ಯಾಸ್ ಒಲೆಯಲ್ಲಿ ಎಲ್‌ಪಿಜಿ ಉರಿಯುವುದು","ex.cold":"🧊 ತಕ್ಷಣ ತಂಪು ಚೀಲ (ಯೂರಿಯಾ)","ex.warmer":"🧤 ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ ಚೀಲ (ಕಬ್ಬಿಣದ ಪುಡಿ)","ex.demo":"🧪 ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ ಕರಗಿಸುವುದು (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)",
  "exo":"ಬಹಿರುಷ್ಣಕ","endo":"ಅಂತರುಷ್ಣಕ","k.burn":"ದಹನ","k.rust":"ನಿಧಾನ ತುಕ್ಕು","k.dis":"ಕರಗುವಿಕೆ",
  "v.type":"ಬಗೆ","v.out":"ಬಿಡುಗಡೆಯಾದ ಉಷ್ಣ","v.in":"ಹೀರಿದ ಉಷ್ಣ","v.T":"ನೀರಿನ ತಾಪ",
  "u.kj":"kJ/ಮೋಲ್","u.mol":"ಮೋಲ್","u.gm":"g/ಮೋಲ್",
  "t1x":"{m} g {s} = {n} ಮೋಲ್, {Q} kJ ಉಷ್ಣ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. {mw} g ನೀರಿನಲ್ಲಿ ಅದು +{dT} °C: {T0} → {Tf}.",
  "t1n":"{m} g {s} = {n} ಮೋಲ್, {Q} kJ ಉಷ್ಣ ಹೀರುತ್ತದೆ. {mw} g ನೀರಿನಿಂದ ಅದು −{dT} °C: {T0} → {Tf}.",
  "t2x":"ಬಹಿರುಷ್ಣಕ: ಶಕ್ತಿ ರೇಖಾಚಿತ್ರದಲ್ಲಿ ಉತ್ಪನ್ನಗಳು ಪ್ರತಿವರ್ತಕಗಳಿಗಿಂತ ಕೆಳಗಿವೆ; ವ್ಯತ್ಯಾಸ ಉಷ್ಣವಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "t2n":"ಅಂತರುಷ್ಣಕ: ಉತ್ಪನ್ನಗಳು ಪ್ರತಿವರ್ತಕಗಳಿಗಿಂತ ಮೇಲಿವೆ; ಶಕ್ತಿಯನ್ನು ನೀರಿನಿಂದ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀರು ತಂಪಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಸೌದೆ ಉರಿದರೆ ಉಷ್ಣ ಬರುತ್ತದೆ, ಆದರೂ ಮೊದಲು ಬೆಂಕಿಕಡ್ಡಿ ಏಕೆ ಗೀರಬೇಕು? (ಮೊದಲ ಬಂಧಗಳನ್ನು ಮುರಿಯಲು ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿ ಬೇಕು: ರೇಖಾಚಿತ್ರದ ದಿಬ್ಬ.)",
  "t4.lpg":"ಎಲ್‌ಪಿಜಿಯಲ್ಲಿ ಮುಖ್ಯವಾಗಿ ಬ್ಯೂಟೇನ್, ಪ್ರೊಪೇನ್ ಇವೆ. ಉರಿಯುವಾಗ ಪ್ರತಿ ಗ್ರಾಂಗೆ ಬಹಳ ಶಕ್ತಿ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪಾತ್ರೆ ಬೇಗ ಬಿಸಿಯಾಗುತ್ತದೆ. ಬಳಸಿದ ನಂತರ ನಾಬ್ ಮುಚ್ಚಿ: ಅನಿಲ ಸೋರಿಕೆ ಅಪಾಯಕಾರಿ.",
  "t4.cold":"ಚೀಲವನ್ನು ಒತ್ತಿದರೆ ಒಳಗಿನ ನೀರಿನ ಚೀಲ ಒಡೆಯುತ್ತದೆ; ಯೂರಿಯಾ ಕರಗಿ ಸುತ್ತಲಿನಿಂದ ಉಷ್ಣ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳುಕಿದ ಪಾದದ ಕೀಲಿನ ಮೇಲೆ ಚೀಲ ಮಂಜಿನಂತೆ ತಣ್ಣಗಿರುತ್ತದೆ.",
  "t4.warmer":"ಕಬ್ಬಿಣದ ಪುಡಿ ಉಪ್ಪು, ನೀರಿನ ಸಹಾಯದಿಂದ ಗಾಳಿಯ ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ: ತುಕ್ಕಿನ ಅದೇ ಕ್ರಿಯೆ, ಆದರೆ ವೇಗವಾಗಿ. ಉಷ್ಣ ಗಂಟೆಗಳ ಕಾಲ ಹೊರಬರುತ್ತದೆ (ಇಲ್ಲಿ: ಎಲ್ಲವೂ ನೀರಿಗೆ ಹೋದರೆ).",
  "t4.demo":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ: ಕನ್ನಡಕ ಧರಿಸಿ ಕೆಲವು ಗ್ರಾಂ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ, ವಿದ್ಯಾರ್ಥಿಗಳು ಬೀಕರ್ ಅನ್ನು ಹೊರಗಿನಿಂದ ಮುಟ್ಟಲಿ. ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ ಅನ್ನು ಎಂದೂ ಕಾಯಿಸಬಾರದು, ಇಂಧನಗಳೊಂದಿಗೆ ಬೆರೆಸಬಾರದು.",
  "c.flame":"ನೀಲಿ ಜ್ವಾಲೆ: ಉರಿಯುವ ಅನಿಲ","c.squeeze":"ಒತ್ತಿ: ಒಳಗಿನ ಚೀಲ ಒಡೆಯುತ್ತದೆ","c.air":"ಗಾಳಿ ಒಳಗೆ, ಉಷ್ಣ ಹೊರಗೆ","c.demo":"👩‍🏫 ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ","c.goggles":"ಕನ್ನಡಕ · ರುಚಿ ನೋಡಬೇಡಿ",
  "c.energy":"ಶಕ್ತಿ →","c.progress":"ಕ್ರಿಯೆಯ ಪ್ರಗತಿ →","c.react":"ಪ್ರತಿವರ್ತಕಗಳು","c.prod":"ಉತ್ಪನ್ನಗಳು","c.ea":"ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿ",
  "c.water":"ನೀರು","c.out":"ಬಿಡುಗಡೆಯಾದ ಉಷ್ಣ","c.in":"ಹೀರಿದ ಉಷ್ಣ","c.boil":"ನೀರು ಕುದಿಯುತ್ತದೆ","c.freeze":"0 °C ಗಿಂತ ಕೆಳಗೆ: ನೀರು ಹೆಪ್ಪುಗಟ್ಟಲು ಆರಂಭಿಸುತ್ತದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {s} (M = {M} g/ಮೋಲ್, ΔH = {dH} kJ/ಮೋಲ್) {T0} °C ನಲ್ಲಿರುವ {mw} g ನೀರನ್ನು ಬಿಸಿ ಅಥವಾ ತಂಪು ಮಾಡುತ್ತದೆ. ಉಷ್ಣ ಮತ್ತು ಅಂತಿಮ ತಾಪ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1x":"ಬಹಿರುಷ್ಣಕ, ನೀರು ಬಿಸಿಯಾಗುತ್ತದೆ: {T0} + {d} = {Tf} °C","s1n":"ಅಂತರುಷ್ಣಕ, ನೀರು ತಂಪಾಗುತ್ತದೆ: {T0} − {d} = {Tf} °C",
  "q2":"ಒಂದು ಕ್ರಿಯೆಗೆ ΔH = {dH} kJ/ಮೋಲ್. ಇದು ಬಹಿರುಷ್ಣಕವೇ ಅಂತರುಷ್ಣಕವೇ? {n} ಮೋಲ್‌ಗೆ ಎಷ್ಟು ಉಷ್ಣ ಬದಲಾಗುತ್ತದೆ?",
  "s2x":"ΔH = {dH} ಋಣಾತ್ಮಕ: ಉಷ್ಣ ಬಿಡುಗಡೆ","s2n":"ΔH = {dH} ಧನಾತ್ಮಕ: ಉಷ್ಣ ಹೀರಿಕೆ",
  "a2x":"ಬಹಿರುಷ್ಣಕ: {Q} kJ ಬಿಡುಗಡೆ","a2n":"ಅಂತರುಷ್ಣಕ: {Q} kJ ಹೀರಿಕೆ",
  "q3":"ಒಂದು ಲವಣ {mw} g ನೀರಿನಲ್ಲಿ ಕರಗಿ ತಾಪ {T1} °C ಯಿಂದ {T2} °C ಆಯಿತು. ಎಷ್ಟು ಉಷ್ಣ ಬದಲಾಯಿತು, ಕ್ರಿಯೆ ಬಹಿರುಷ್ಣಕವೇ ಅಂತರುಷ್ಣಕವೇ? (c = 4.18 J/g°C)",
  "s3x":"ನೀರು ಬಿಸಿಯಾಯಿತು, ಆದ್ದರಿಂದ ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಯಿತು","s3n":"ನೀರು ತಂಪಾಯಿತು, ಆದ್ದರಿಂದ ಉಷ್ಣ ಹೀರಲಾಯಿತು",
  "q4":"ಮೀಥೇನ್ ಉರಿದರೆ ಪ್ರತಿ ಮೋಲ್‌ಗೆ (16 g) 890 kJ ಸಿಗುತ್ತದೆ. ಉಷ್ಣವೆಲ್ಲ ನೀರಿಗೆ ಹೋದರೆ, {mw} g ನೀರನ್ನು {T} °C ಯಿಂದ 100 °C ಗೆ ಬಿಸಿ ಮಾಡಲು ಎಷ್ಟು ಗ್ರಾಂ ಬೇಕು?",
  "s4b":"ಪ್ರತಿ ಗ್ರಾಂಗೆ: 890 ÷ 16 = 55.6 kJ"
 }
},
kw:{
  en:{law:["system and surroundings","isolated system","closed system","open system","exothermic","endothermic","enthalpy","heat of combustion","heat of solution","heat of reaction","energy profile","activation energy","gives out heat","takes in heat"],
    sneu:["naoh","sodium hydroxide","neutrali"],
    ex:{neutral:["enthalpy of neutrali","heat of neutrali","neutralisation enthalpy","neutralization enthalpy","acid and base in a cup"],lpg:["lpg stove","burning lpg","butane","propane","gas stove flame"],cold:["cold pack","ice pack","instant cold","urea"],warmer:["hand warmer","iron powder","heat pack","warmer"],demo:["ammonium nitrate","dissolving","beaker feels cold"]},
    param:{m:["mass"],mw:["water"]},
    gram:["gram"],litre:["litre","liter"],water:["water"],sbut:["butane","lpg","propane"],smeth:["methane","natural gas","png"],siron:["iron","hand warmer"],surea:["urea","cold pack"],samm:["ammonium nitrate"],rb:[]},
  es:{law:["sistema y entorno","sistema aislado","sistema cerrado","exotérmic","endotérmic","entalpía","calor de combustión","calor de disolución","energía de activación","desprende calor","absorbe calor"],
    sneu:["hidróxido de sodio","neutraliz"],
    ex:{neutral:["entalpía de neutralización","calor de neutralización"],lpg:["glp","butano","propano","estufa de gas"],cold:["compresa fría","bolsa de frío","frío instantáneo","urea"],warmer:["calentador de manos","hierro en polvo","bolsa de calor"],demo:["nitrato de amonio","disolver","se enfría el vaso"]},
    param:{m:["masa"],mw:["agua"]},
    gram:["gramo"],litre:["litro"],water:["agua"],sbut:["butano","glp","propano"],smeth:["metano","gas natural"],siron:["hierro","calentador de manos"],surea:["urea","compresa fría"],samm:["nitrato de amonio"],rb:["exotérm","endotérm","entalp"]},
  hi:{law:["निकाय और परिवेश","विलगित निकाय","ऊष्माक्षेपी","ऊष्माशोषी","एन्थैल्पी","दहन ऊष्मा","सक्रियण ऊर्जा","ऊर्जा आरेख"],
    sneu:["सोडियम हाइड्रॉक्साइड","उदासीनीकरण"],
    ex:{neutral:["उदासीनीकरण एन्थैल्पी","उदासीनीकरण की ऊष्मा"],lpg:["एलपीजी","ब्यूटेन","गैस चूल्हा","गैस चूल्हे"],cold:["ठंडी थैली","कोल्ड पैक","यूरिया"],warmer:["हाथ गरम","लोहे का चूर्ण","लोहे का बुरादा"],demo:["अमोनियम नाइट्रेट","घोलना"]},
    param:{m:["द्रव्यमान"],mw:["पानी"]},
    gram:["ग्राम"],litre:["लीटर"],water:["पानी","जल"],sbut:["एलपीजी","ब्यूटेन"],smeth:["मेथेन","प्राकृतिक गैस"],siron:["लोहे","लोहा","हाथ गरम"],surea:["यूरिया","ठंडी थैली"],samm:["अमोनियम नाइट्रेट"],rb:["ऊष्माक्षेपी","ऊष्माशोषी","एन्थैल्पी","ब्यूटेन"]},
  te:{law:["వ్యవస్థ, పరిసరాలు","వివిక్త వ్యవస్థ","ఉష్ణమోచక","ఉష్ణగ్రాహక","ఎంథాల్పీ","దహన ఉష్ణ","ఉత్తేజిత శక్తి","శక్తి రేఖాచిత్ర"],
    sneu:["సోడియం హైడ్రాక్సైడ్","తటస్థీకరణ"],
    ex:{neutral:["తటస్థీకరణ ఎంథాల్పీ","తటస్థీకరణ ఉష్ణ"],lpg:["ఎల్‌పీజీ","ఎల్పీజీ","బ్యూటేన్","గ్యాస్ పొయ్యి"],cold:["చల్లని ప్యాక్","కోల్డ్ ప్యాక్","యూరియా"],warmer:["చేతులు వెచ్చ","ఇనుప పొడి","హ్యాండ్ వార్మర్"],demo:["అమ్మోనియం నైట్రేట్","కరిగించడ"]},
    param:{m:["ద్రవ్యరాశి"],mw:["నీటి"]},
    gram:["గ్రాము","గ్రాం"],litre:["లీటర","లీటరు"],water:["నీటి","నీరు","నీళ్ల"],sbut:["ఎల్‌పీజీ","ఎల్పీజీ","బ్యూటేన్"],smeth:["మీథేన్"],siron:["ఇనుప","ఇనుము"],surea:["యూరియా"],samm:["అమ్మోనియం నైట్రేట్"],rb:["ఉష్ణమోచక","ఉష్ణగ్రాహక","ఎంథాల్పీ","బ్యూటేన్"]},
  ta:{law:["அமைப்பும் சூழலும்","தனித்த அமைப்பு","வெப்ப உமிழ்","வெப்பம் கொள்","என்தால்பி","எரிதல் வெப்பம்","கிளர்வு ஆற்றல்","ஆற்றல் வரைபட"],
    sneu:["சோடியம் ஹைட்ராக்சைடு","நடுநிலையாக்கல்"],
    ex:{neutral:["நடுநிலையாக்கல் என்தால்பி","நடுநிலையாக்கல் வெப்ப"],lpg:["எல்பிஜி","பியூட்டேன்","எரிவாயு அடுப்பு"],cold:["குளிர் பை","கோல்ட் பேக்","யூரியா"],warmer:["கை சூடாக்கி","இரும்புத் தூள்","ஹேண்ட் வார்மர்"],demo:["அம்மோனியம் நைட்ரேட்","கரைத்தல்"]},
    param:{m:["நிறை"],mw:["நீர்"]},
    gram:["கிராம்"],litre:["லிட்டர்"],water:["நீர்","நீரில்","தண்ணீர்"],sbut:["எல்பிஜி","பியூட்டேன்"],smeth:["மீத்தேன்"],siron:["இரும்பு","கை சூடாக்கி"],surea:["யூரியா"],samm:["அம்மோனியம் நைட்ரேட்"],rb:["வெப்ப உமிழ்","வெப்பம் கொள்","என்தால்பி","பியூட்டேன்"]},
  kn:{law:["ವ್ಯವಸ್ಥೆ ಮತ್ತು ಪರಿಸರ","ಪ್ರತ್ಯೇಕಿತ ವ್ಯವಸ್ಥೆ","ಬಹಿರುಷ್ಣಕ","ಅಂತರುಷ್ಣಕ","ಎಂಥಾಲ್ಪಿ","ದಹನ ಉಷ್ಣ","ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿ","ಶಕ್ತಿ ರೇಖಾಚಿತ್ರ"],
    sneu:["ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","ತಟಸ್ಥೀಕರಣ"],
    ex:{neutral:["ತಟಸ್ಥೀಕರಣ ಎಂಥಾಲ್ಪಿ","ತಟಸ್ಥೀಕರಣದ ಉಷ್ಣ"],lpg:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಬ್ಯೂಟೇನ್","ಗ್ಯಾಸ್ ಒಲೆ"],cold:["ತಂಪು ಚೀಲ","ಕೋಲ್ಡ್ ಪ್ಯಾಕ್","ಯೂರಿಯಾ"],warmer:["ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ","ಕಬ್ಬಿಣದ ಪುಡಿ","ಹ್ಯಾಂಡ್ ವಾರ್ಮರ್"],demo:["ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್","ಕರಗಿಸು"]},
    param:{m:["ರಾಶಿ"],mw:["ನೀರ"]},
    gram:["ಗ್ರಾಂ"],litre:["ಲೀಟರ"],water:["ನೀರ","ನೀರು"],sbut:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಬ್ಯೂಟೇನ್"],smeth:["ಮೀಥೇನ್"],siron:["ಕಬ್ಬಿಣ"],surea:["ಯೂರಿಯಾ","ತಂಪು ಚೀಲ"],samm:["ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್"],rb:["ಬಹಿರುಷ್ಣಕ","ಅಂತರುಷ್ಣಕ","ಎಂಥಾಲ್ಪಿ","ಬ್ಯೂಟೇನ್"]}
}
});
})(window.TB);
