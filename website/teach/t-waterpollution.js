// Water Pollution: BOD, Eutrophication & Treatment — STEM Arcade Teacher Board topic (Earth & Space, English only). One file = one
// topic: scene, numbers, talk points, problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='waterpollution', tx=TB.tr(ID);
// Oxygen-sag (Streeter–Phelps) model of a river below a waste outfall, with textbook rate constants:
//  k1 (decay of BOD) = 0.23 /day × 1.047^(T−20), k2 (re-aeration) = 0.5 /day × 1.024^(T−20); BOD5 = 68 % of the ultimate BOD (1 − e^(−5 k1)).
//  DO saturation in fresh water (mg/L): 14.652 − 0.41022 T + 0.0079910 T² − 0.000077774 T³ (≈ 9.1 mg/L at 20 °C).
//  River water upstream: BOD 2 mg/L, 90 % saturated; river speed 0.25 m/s ≈ 21.6 km a day. Raw sewage BOD ≈ 200–300 mg/L.
//  Treatment: primary settling removes ≈ 35 % of BOD, secondary (activated sludge) ≈ 85 % of the rest; discharge limit 30 mg/L BOD
//  (US EPA secondary treatment standard; India's CPCB general standard for inland surface water). Fish need ≥ 5 mg/L; < 2 mg/L = hypoxic.
const TAU=Math.PI*2, KM=21.6;
const sat=T=>14.652-0.41022*T+0.007991*T*T-0.000077774*T*T*T;
function sag(Be,dil,T,DOw){ const DOs=sat(T), k1=0.23*Math.pow(1.047,T-20), k2=0.5*Math.pow(1.024,T-20);
  const L5=(Be+2*dil)/(dil+1), La=L5/(1-Math.exp(-5*0.23)), DOmix=(dil*0.9*DOs+DOw)/(dil+1), D0=DOs-DOmix;
  const D=t=>k1*La/(k2-k1)*(Math.exp(-k1*t)-Math.exp(-k2*t))+D0*Math.exp(-k2*t);
  const arg=(k2/k1)*(1-D0*(k2-k1)/(k1*La)); let tc=arg>1?Math.log(arg)/(k2-k1):0; tc=clamp(tc,0,30);
  const Dc=D(tc), DOmin=Math.max(0,DOs-Dc); return {DOs,k1,k2,L5,La,DOmix,D0,D,tc,Dc,DOmin,xc:tc*KM}; }
const zone=d=>d>=5?'ok':d>=2?'stress':'dead';
TB.topic({
id:ID, subj:'earth', ord:31, enOnly:true, short:'DO sag: BOD vs O₂',
hint:[],
route:[{re:'into (a|the) river|sewage pipe|outfall|water pollution|polluted river|river pollution|eutrophic|dissolved oxygen|oxygen sag|algal bloom|algae bloom|dead zone|fish kill|wastewater|waste water|bod test|bod bottle|bod5|nutrient runoff|fertili[sz]er runoff',s:16}],
formula:'BOD mix = (BOD<sub>w</sub> + 2·n) ÷ (n + 1),  DO<sub>min</sub> = DO<sub>sat</sub> − D<sub>c</sub>',
params:{ B:{l:'p.B',u:'mg/L',min:5,max:400,step:1}, dil:{l:'p.dil',u:'×',min:1,max:100,step:1}, T:{l:'p.T',u:'°C',min:0,max:35,step:1} },
examples:[
  {id:'river',set:{B:220,dil:10,T:25}},
  {id:'lake',set:{B:60,dil:3,T:28}},
  {id:'treatment',set:{B:250,dil:10,T:25}},
  {id:'lab',set:{B:150,dil:50,T:20}}
],
calc(p){ const B=clamp(+p.B||5,1,1000), dil=clamp(+p.dil||1,1,1000), T=clamp(+p.T||0,0,40);
  const prim=B*0.65, Be=prim*0.15; // treatment: primary settling, then activated sludge
  return {B,dil,T,prim,Be,raw:sag(B,dil,T,0),tr:sag(Be,dil,T,2),
    lab:{DO0:sat(T),dep:B/dil*(1-Math.exp(-5*0.23*Math.pow(1.047,T-20)))/(1-Math.exp(-5*0.23))}}; },
vals(p,r,ex){ const s=ex.id==='treatment'?r.tr:r.raw;
  if(ex.id==='lab'){ const L=r.lab, DO5=L.DO0-L.dep, ok=L.dep>=2&&DO5>=1; return [[tx('p.B'),fmt(r.B)+' mg/L'],[tx('v.bottle'),'1 : '+fmt(r.dil,0)],[tx('v.DO0'),fmt(L.DO0,1)+' mg/L'],[tx('v.dep'),fmt(L.dep,2)+' mg/L'],[tx('v.DO5'),(DO5>0?fmt(DO5,2):'0')+' mg/L'],[tx('v.valid'),tx(ok?'v.yes':DO5<1?'v.more':'v.less')]]; }
  const rows=[[tx('p.B'),fmt(r.B)+' mg/L']]; if(ex.id==='treatment') rows.push([tx('v.prim'),fmt(r.prim,0)+' mg/L'],[tx('v.eff'),fmt(r.Be,1)+' mg/L · '+tx(r.Be<=30?'v.meets':'v.fails')]);
  rows.push([tx('v.mix'),fmt(s.L5,1)+' mg/L'],[tx('v.sat'),fmt(s.DOs,1)+' mg/L'],[tx('v.min'),fmt(s.DOmin,1)+' mg/L'],[tx('v.where'),fmt(s.xc,0)+' km · '+fmt(s.tc,1)+' '+tx('c.days')],[tx('v.zone'),tx('z.'+zone(s.DOmin))]); return rows; },
simple(p,r,ex){ const id=ex.id, B=fmt(r.B), n=fmt(r.dil,0), T=fmt(r.T,0), out=[];
  if(id==='lab'){ const L=r.lab, DO5=L.DO0-L.dep, ok=L.dep>=2&&DO5>=1;
    out.push(`In the lab, we ${r.dil<=1?'put an undiluted wastewater sample':`mix 1 part of a wastewater sample with ${fmt(r.dil-1,0)} parts of clean water (1 : ${n})`} in a dark bottle, and keep it at ${T} °C for 5 days.`);
    out.push(`<b>BOD</b> (biochemical oxygen demand) is how much oxygen bacteria use up while eating the waste. More waste means more oxygen used.`);
    out.push(`On day 0 the water holds ${fmt(L.DO0,1)} mg/L of oxygen (mg/L: milligrams in each litre). In 5 days bacteria use ${fmt(L.dep,2)}, leaving <b>${DO5>0?fmt(DO5,2):'0'} mg/L</b>.`);
    out.push(ok?`That is a <b>valid</b> test: at least 2 mg/L used and at least 1 mg/L left. Used × ${n} gives the sample's BOD, about ${B} mg/L.`
      :DO5<1?`Too little oxygen is left, so the test is <b>not valid</b>: dilute the sample more.`:`Less than 2 mg/L was used, so the test is <b>not valid</b>: dilute the sample less.`);
    out.push(`Try it: change the dilution slider until the right panel says the test is valid.`); return out; }
  const s=id==='treatment'?r.tr:r.raw, m=fmt(s.DOmin,1), z=zone(s.DOmin);
  out.push({river:`A pipe pours sewage with a BOD of ${B} mg/L into a river that carries ${n} times as much water. The water is ${T} °C.`,
    lake:`Fertilizer and waste with a BOD of ${B} mg/L wash into a lake that has ${n} times as much water. The water is ${T} °C.`,
    treatment:`Sewage with a BOD of ${B} mg/L goes through a treatment plant before it reaches a river with ${n} times as much water, at ${T} °C.`}[id]);
  out.push(id==='lake'?`Fertilizer feeds <b>algae</b>. When they die, bacteria rot them and use up the oxygen fish need. (BOD: how much oxygen the bacteria use, in mg per litre.)`
    :`Bacteria eat the waste and use up the <b>oxygen</b> dissolved in the water. (BOD: how much oxygen they use, in mg per litre.) Air slowly puts oxygen back.`);
  if(id==='treatment') out.push(`Settling tanks remove about 35 %: ${B} → ${fmt(r.prim,0)} mg/L. Then helpful bacteria remove 85 % of the rest: <b>${fmt(r.Be,1)} mg/L</b>, ${r.Be<=30?'below':'still above'} the 30 mg/L limit.`);
  out.push(`Mixed into the water, the BOD is ${fmt(s.L5,1)} mg/L. Water at ${T} °C can hold at most ${fmt(s.DOs,1)} mg/L of oxygen; it sags to <b>${m} mg/L</b>, ${s.xc<0.5?'right at the pipe':`about ${fmt(s.xc,0)} km downstream`}.`);
  out.push(z==='ok'?`Fish need at least 5 mg/L, so the water stays <b>healthy</b>.`:z==='stress'?`That is between 2 and 5 mg/L: fish are <b>stressed</b>.`:`That is below 2 mg/L: fish <b>die</b> there.${id==='treatment'?'':` Treating the sewage first would keep it at ${fmt(r.tr.DOmin,1)} mg/L.`}`);
  out.push(`Try it: raise the dilution or lower the temperature slider and watch the lowest oxygen rise.`);
  return out; },
talk(p,r,ex){ const s=ex.id==='treatment'?r.tr:r.raw, L=r.lab;
  const t1=ex.id==='lab'?tx('t1.lab',{d:fmt(r.dil,0),B:fmt(r.B),dep:fmt(L.dep,2),D0:fmt(L.DO0,1),D5:fmt(Math.max(0,L.DO0-L.dep),2)})
    :tx('t1',{B:fmt(ex.id==='treatment'?r.Be:r.B,1),n:fmt(r.dil,0),L:fmt(s.L5,1),T:fmt(r.T,0),S:fmt(s.DOs,1),m:fmt(s.DOmin,1),x:fmt(s.xc,0),z:tx('z.'+zone(s.DOmin))});
  return [t1,tx('t2.'+ex.id,{B:fmt(r.B),P:fmt(r.prim,0),E:fmt(r.Be,1),raw:fmt(r.raw.DOmin,1),tr:fmt(r.tr.DOmin,1)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, s=id==='treatment'?r.tr:r.raw, z=zone(s.DOmin), murk=clamp(r.B/(r.dil+1)/40,0,1);
  const water=(a)=>`rgba(${Math.round(40+90*murk)},${Math.round(120+20*murk)},${Math.round(200-130*murk)},${a})`;
  sky(c,W,H,'#9fd3f5','#e8f6ff');
  if(id==='river'||id==='treatment'){
    // DO-sag graph (top) above a river (bottom); the curve draws itself
    const gx=70, gw=600, gy=40, gh=190, span=clamp(Math.max(s.tc*3,2),2,15), maxDO=15, X=d=>gx+d/span*gw, Y=v=>gy+gh-clamp(v,0,maxDO)/maxDO*gh;
    c.fillStyle=THEME.panel; rr(c,gx-50,gy-26,gw+80,gh+66,10); c.fill();
    c.fillStyle='rgba(61,220,151,0.16)'; c.fillRect(gx,Y(maxDO),gw,Y(5)-Y(maxDO)); c.fillStyle='rgba(255,179,71,0.18)'; c.fillRect(gx,Y(5),gw,Y(2)-Y(5)); c.fillStyle='rgba(255,95,168,0.18)'; c.fillRect(gx,Y(2),gw,Y(0)-Y(2));
    c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
    c.font='700 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='right'; c.textBaseline='middle'; [0,5,10,15].forEach(v=>c.fillText(v,gx-6,Y(v)));
    c.textAlign='center'; for(let k=0;k<=4;k++){ const d=span*k/4; c.fillText(fmt(d*KM,0),X(d),gy+gh+14); } c.fillText(tx('c.km'),gx+gw/2,gy+gh+30,300);
    c.save(); c.translate(gx-36,gy+gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.do'),0,0,200); c.restore();
    c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(gx,Y(s.DOs)); c.lineTo(gx+gw,Y(s.DOs)); c.stroke(); c.setLineDash([]);
    const prog=fin?1:clamp((T%7)/4,0.05,1); c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=80*prog;i++){ const d=span*i/80, v=s.DOs-s.D(d); i?c.lineTo(X(d),Y(v)):c.moveTo(X(d),Y(v)); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(s.tc),Y(s.DOmin),6,0,TAU); c.fill(); label(c,tx('c.lowest')+' '+fmt(s.DOmin,1)+' mg/L',clamp(X(s.tc),160,600),Y(s.DOmin)+(s.DOmin<4?-24:24),THEME.force,13);
    label(c,tx('c.satl')+' '+fmt(s.DOs,1),gx+gw-80,Y(s.DOs)-14,THEME.vel,12);
    // river
    const ry=316, rh=100; c.fillStyle='#7cb342'; c.fillRect(0,ry-20,W,20); c.fillRect(0,ry+rh,W,H-ry-rh);
    const gr=c.createLinearGradient(0,0,W,0); gr.addColorStop(0,'rgba(40,130,210,1)'); gr.addColorStop(0.15,water(1)); gr.addColorStop(1,'rgba(40,130,210,1)'); c.fillStyle=gr; c.fillRect(0,ry,W,rh);
    for(let k=0;k<26;k++){ const f=fin?k/26:((T*0.08+k/26)%1), x=f*W, y=ry+12+((k*37)%(rh-24)); c.fillStyle=x>130?water(0.9):'rgba(255,255,255,0.7)'; c.fillRect(x,y,14,3); }
    c.fillStyle='#616161'; c.fillRect(80,ry-40,24,36); c.fillStyle=id==='treatment'?'rgba(120,160,190,0.9)':'rgba(121,85,72,0.9)';
    for(let k=0;k<6;k++){ const f=fin?k/6:((T*0.5+k/6)%1); c.beginPath(); c.arc(92+f*60,ry-6+f*30+Math.sin(k)*8,5+f*6,0,TAU); c.fill(); }
    label(c,tx(id==='treatment'?'c.treated':'c.outfall'),118,ry-30,THEME.ink,12,'left');
    // fish: healthy upstream, gasping or dead in the low-oxygen reach
    for(let k=0;k<5;k++){ const xx=fin?150+k*170:((T*30+k*190)%W), d=clamp((xx-130)/W*span*1.2,0,span), v=xx<130?s.DOs:s.DOs-s.D(d), zz=zone(v), yy=ry+30+((k*29)%60);
      c.save(); c.translate(xx,yy); if(zz==='dead') c.rotate(Math.PI); c.fillStyle=zz==='ok'?'#ffb74d':zz==='stress'?'#bcaaa4':'#9e9e9e'; c.beginPath(); c.ellipse(0,0,14,7,0,0,TAU); c.fill(); c.beginPath(); c.moveTo(-12,0); c.lineTo(-22,-7); c.lineTo(-22,7); c.fill(); c.restore(); }
    if(id==='treatment'){ // treatment plant stages along the bank
      const st=[['c.screen',r.B],['c.primary',r.prim],['c.aeration',r.Be],['c.clarifier',r.Be]];
      st.forEach(([k,v],i)=>{ const x=220+i*175, y=468; c.fillStyle='#90a4ae'; rr(c,x-60,y-26,120,50,8); c.fill(); c.fillStyle=i===2?water(0.8):'#5c8fb0'; c.fillRect(x-52,y-18,104,20);
        if(i===2) for(let b=0;b<8;b++){ const f=fin?b/8:((T*0.9+b/8)%1); c.fillStyle='rgba(255,255,255,0.9)'; c.beginPath(); c.arc(x-45+b*12,y+2-f*18,2.5,0,TAU); c.fill(); }
        label(c,tx(k)+' · '+fmt(v,0),x,y+32,THEME.ink,12); if(i<3) arrow(c,x+62,y-2,x+112,y-2,THEME.vel,null,3); });
    } else readout(c,[tx('p.B')+': '+fmt(r.B)+' mg/L',tx('c.mixed')+': '+fmt(s.L5,1)+' mg/L',tx('p.T')+': '+fmt(r.T,0)+' °C'],560,430);
  } else if(id==='lake'){
    const lx=200, lw=620, top=210, bot=470, algae=clamp(r.B/120,0.05,1), lowH=z==='ok'?0:z==='stress'?50:110;
    c.fillStyle='#8d6e63'; c.fillRect(0,top,W,H-top); c.fillStyle='#a5d6a7'; c.fillRect(0,top-10,lx,20);
    for(let i=0;i<6;i++){ c.fillStyle='#558b2f'; c.fillRect(20+i*28,top-40,6,30); c.beginPath(); c.arc(23+i*28,top-44,10,0,TAU); c.fill(); }
    label(c,tx('c.farm'),100,top-70,THEME.ink,13);
    c.fillStyle=water(1); c.beginPath(); c.moveTo(lx,top); c.lineTo(lx+lw,top); c.lineTo(lx+lw-40,bot); c.lineTo(lx+40,bot); c.closePath(); c.fill();
    if(lowH){ c.fillStyle=z==='dead'?'rgba(120,40,60,0.55)':'rgba(200,120,60,0.4)'; c.beginPath(); c.moveTo(lx+40-lowH*0.1,bot-lowH); c.lineTo(lx+lw-40+lowH*0.1,bot-lowH); c.lineTo(lx+lw-40,bot); c.lineTo(lx+40,bot); c.closePath(); c.fill(); label(c,tx('c.lowO'),lx+lw/2,bot-lowH/2,THEME.force,13); }
    // runoff carrying nutrients into the lake
    for(let k=0;k<8;k++){ const f=fin?k/8:((T*0.4+k/8)%1); c.fillStyle='#c0ca33'; c.beginPath(); c.arc(lx-120+f*170,top-2+f*14,4,0,TAU); c.fill(); }
    arrow(c,lx-120,top-20,lx+20,top-20,THEME.gold,null,4); label(c,tx('c.nutr'),lx-40,top-44,THEME.gold,12);
    // algae mat thickens with BOD
    const am=8+algae*40; for(let i=0;i<60;i++){ const x=lx+10+i*10, w=Math.sin(i*1.7+(fin?0:T*0.8))*3; c.fillStyle='rgba(76,175,80,'+(0.35+0.6*algae)+')'; c.beginPath(); c.ellipse(x,top+am/2+w*0.3,7,am/2,0,0,TAU); c.fill(); }
    label(c,tx('c.bloom'),lx+lw/2,top-24,'#2e7d32',14);
    // dead algae sinking, bacteria using oxygen
    for(let k=0;k<10;k++){ const f=fin?k/10:((T*0.15+k/10)%1); c.fillStyle='rgba(85,110,60,0.8)'; c.beginPath(); c.arc(lx+70+k*50,top+am+f*(bot-top-am-10),4,0,TAU); c.fill(); }
    for(let k=0;k<4;k++){ const xx=fin?lx+120+k*110:lx+80+((T*25+k*140)%(lw-160)), yy=top+am+30+k*22; if(yy>bot-lowH-10&&z!=='ok') continue; c.fillStyle='#ffb74d'; c.beginPath(); c.ellipse(xx,yy,13,6,0,0,TAU); c.fill(); c.beginPath(); c.moveTo(xx-11,yy); c.lineTo(xx-20,yy-6); c.lineTo(xx-20,yy+6); c.fill(); }
    if(z==='dead') for(let k=0;k<3;k++){ c.fillStyle='#9e9e9e'; c.beginPath(); c.ellipse(lx+180+k*120,bot-8,13,5,0,0,TAU); c.fill(); }
    // DO gauge
    const gx=880, g0=440, gh=200; c.fillStyle=THEME.panel; rr(c,gx-34,g0-gh-30,70,gh+56,10); c.fill(); c.fillStyle=THEME.muted; c.fillRect(gx-10,g0-gh,20,gh);
    const lev=fin?s.DOmin:s.DOs-(s.DOs-s.DOmin)*clamp((T%6)/4,0,1); c.fillStyle=zone(lev)==='ok'?THEME.good:zone(lev)==='stress'?THEME.fric:THEME.force; c.fillRect(gx-10,g0-lev/15*gh,20,lev/15*gh);
    c.font='800 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='center'; c.fillText('DO',gx,g0-gh-14); c.fillText(fmt(lev,1),gx,g0+14);
    readout(c,[tx('c.bodalg')+': '+fmt(r.B)+' mg/L',tx('c.sat')+': '+fmt(s.DOs,1)+' mg/L',tx('c.bottom')+': '+fmt(s.DOmin,1)+' mg/L'],480,20);
  } else { // lab: BOD5 bottle test, day 0 → day 5
    const L=r.lab, day=fin?5:clamp((T%8)/1.3,0,5), dep=L.dep*(1-Math.exp(-0.23*day))/(1-Math.exp(-1.15)), now=Math.max(0,L.DO0-dep);
    c.fillStyle='#d7ccc8'; c.fillRect(0,420,W,120); c.fillStyle='#a1887f'; c.fillRect(0,416,W,8);
    const bottle=(x,lv,lab,col)=>{ c.fillStyle='rgba(200,230,255,0.55)'; rr(c,x-50,250,100,166,18); c.fill(); c.fillStyle=col; rr(c,x-46,262,92,150,14); c.fill(); c.fillStyle='#455a64'; c.fillRect(x-14,222,28,30);
      for(let b=0;b<Math.round(lv);b++){ const f=fin?0.5:((T*0.5+b/9)%1); c.fillStyle='rgba(255,255,255,0.85)'; c.beginPath(); c.arc(x-34+(b*17)%70,400-f*130,3,0,TAU); c.fill(); }
      label(c,lab,x,440,THEME.ink,13); };
    bottle(220,L.DO0,tx('c.blank'),'rgba(80,160,230,0.55)'); bottle(470,now,tx('c.sample'),water(0.6));
    c.fillStyle='rgba(121,85,72,0.85)'; for(let k=0;k<Math.min(20,Math.round(r.B/r.dil*4)+2);k++){ c.beginPath(); c.arc(436+(k*23)%70,290+(k*41)%110,2.2,0,TAU); c.fill(); }
    // incubator clock and meter
    c.fillStyle=THEME.panel; rr(c,600,210,330,200,14); c.fill(); c.font='800 22px '+CF; c.fillStyle=THEME.gold; c.textAlign='center'; c.fillText(tx('c.day',{d:fmt(day,1)}),765,250,300);
    c.font='800 16px '+CF; c.fillStyle=THEME.ink; c.fillText(tx('c.meter')+': '+fmt(now,2)+' mg/L',765,290,310); c.fillText(tx('c.used')+': '+fmt(L.DO0-now,2)+' mg/L',765,320,310);
    c.fillText('BOD₅ = '+fmt(L.dep,2)+' × '+fmt(r.dil,0)+' = '+fmt(L.dep*r.dil,0)+' mg/L',765,355,310);
    const DO5=L.DO0-L.dep, ok=L.dep>=2&&DO5>=1; c.fillStyle=ok?THEME.good:THEME.force; c.font='800 14px '+CF; c.fillText(tx(ok?'v.yes':DO5<1?'v.more':'v.less'),765,390,310);
    readout(c,[tx('v.bottle')+' 1 : '+fmt(r.dil,0),tx('c.inc')+' '+fmt(r.T,0)+' °C',tx('v.DO0')+': '+fmt(L.DO0,1)+' mg/L'],40,20);
  }
},
problems(p,r,ex){
  const s=ex.id==='treatment'?r.tr:r.raw, Bw=ex.id==='treatment'?r.Be:r.B;
  const cur=ex.id==='lab'?{from:true,q:tx('q1.lab',{d:fmt(r.dil,0),D0:fmt(r.lab.DO0,2),D5:fmt(Math.max(0,r.lab.DO0-r.lab.dep),2)}),steps:[tx('s3a'),`BOD₅ = (${fmt(r.lab.DO0,2)} − ${fmt(Math.max(0,r.lab.DO0-r.lab.dep),2)}) × ${fmt(r.dil,0)}`],ans:fmt(Math.min(r.lab.DO0,r.lab.dep)*r.dil,0)+' mg/L'}
    :{from:true,q:tx('q1',{B:fmt(Bw,1),n:fmt(r.dil,0),T:fmt(r.T,0)}),steps:[`BOD mix = (${fmt(Bw,1)} + 2 × ${fmt(r.dil,0)}) ÷ (${fmt(r.dil,0)} + 1) = ${fmt(s.L5,1)} mg/L`,tx('s1b',{T:fmt(r.T,0),S:fmt(s.DOs,1)}),tx('s1c',{x:fmt(s.xc,0),m:fmt(s.DOmin,1)})],ans:tx('a1',{m:fmt(s.DOmin,1),z:tx('z.'+zone(s.DOmin))})};
  const Qr=pick([4,9,19,24]), Bs=pick([150,200,250,300]), mix=(Bs+2*Qr)/(Qr+1);
  const q2={q:tx('q2',{B:Bs,n:Qr}),steps:[tx('s2a'),`(${Bs} × 1 + 2 × ${Qr}) ÷ (1 + ${Qr}) = ${fmt(mix,1)} mg/L`],ans:fmt(mix,1)+' mg/L'};
  const D0=pick([8.8,9.0,9.2]), Dd=pick([3,4,5,6]), vol=pick([[300,6],[300,3],[300,10]]), P=vol[1]/vol[0];
  const q3={q:tx('q3',{s:vol[1],b:vol[0],D0,D5:fmt(D0-Dd,1)}),steps:[tx('s3a'),`P = ${vol[1]} ÷ ${vol[0]} = ${fmt(P,3)}`,`BOD₅ = ${Dd} ÷ ${fmt(P,3)} = ${fmt(Dd/P,0)} mg/L`],ans:fmt(Dd/P,0)+' mg/L'};
  const raw=pick([200,240,300,360]), e1=pick([30,35,40]), e2=pick([80,85,90]), out=raw*(1-e1/100)*(1-e2/100);
  const q4={q:tx('q4',{B:raw,a:e1,b:e2}),steps:[`${tx('c.primary')}: ${raw} × ${fmt(1-e1/100,2)} = ${fmt(raw*(1-e1/100),0)} mg/L`,`${tx('c.aeration')}: ${fmt(raw*(1-e1/100),0)} × ${fmt(1-e2/100,2)} = ${fmt(out,1)} mg/L`,tx(out<=30?'s4ok':'s4no')],ans:fmt(out,1)+' mg/L'};
  return [cur,q2,q3,q4];
},
// "BOD 220 mg/L" (or "220 mg per litre"), "river flow 10 times …" / "diluted 50 times" / "1:50", "25 °C"
parse(q,nums,setP,x){ const used=[];
  const b=q.match(/bod\w*\D{0,14}?(\d+(?:\.\d+)?)/)||q.match(/(\d+(?:\.\d+)?)\s*mg\s*(\/|per)\s*(l\b|lit)/); if(b){ setP('B',+b[1]); used.push(+b[1]); }
  const d=q.match(/(\d+(?:\.\d+)?)\s*(times|x)\b/)||q.match(/dilut\w*\D{0,12}?(\d+(?:\.\d+)?)/)||q.match(/1\s*:\s*(\d+(?:\.\d+)?)/); if(d){ setP('dil',+d[1]); used.push(+d[1]); }
  const tt=q.match(/(\d+(?:\.\d+)?)\s*(°\s*c\b|degrees? c|degrees? celsius|celsius)/); if(tt){ setP('T',+tt[1]); used.push(+tt[1]); }
  nums.forEach(n=>{ if(used.includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","sewage from a town pours into a river: BOD 220 mg/L, the river flow is 10 times the sewage flow, water at 25 °C","river",{"B":220,"dil":10,"T":25}],
  ["en","eutrophication: fertilizer runoff gives an algal bloom in a lake, BOD 60 mg/L, 28 °C","lake",{"B":60,"T":28}],
  ["en","wastewater treatment plant: raw sewage BOD 300 mg/L, discharged into a river 10 times bigger","treatment",{"B":300,"dil":10}],
  ["en","BOD test in the school lab: 5-day bottle, sample diluted 50 times, BOD 150 mg/L, 20 °C","lab",{"B":150,"dil":50,"T":20}],
  ["en","now double the dilution in the bod bottle","lab",{"dil":100}],
  ["en","dissolved oxygen in a polluted river on a cold day, 5 °C","river",{"T":5}]
],
i18n:{
 en:{
  "name":"Water Pollution: BOD, Eutrophication & Treatment",
  "fsub":"BOD = biochemical oxygen demand (mg of O₂ that bacteria use to break down the waste in 1 L), n = river flow ÷ wastewater flow (dilution), DO = dissolved oxygen, DO<sub>sat</sub> = most oxygen water can hold at its temperature, D<sub>c</sub> = largest oxygen deficit downstream",
  "idea":"Sewage, food waste and dead algae feed bacteria, and the bacteria use up the oxygen dissolved in the water. Downstream of a waste pipe the oxygen falls to a lowest point and then recovers as air dissolves back in: the oxygen sag. Warm water holds less oxygen, so the same waste does more harm in summer. Treating sewage and cutting nutrient runoff keep oxygen high enough for fish.",
  "p.B":"BOD of the wastewater","p.dil":"dilution n (river ÷ waste flow)","p.T":"water temperature",
  "ex.river":"🏞️ Sewage into a river: the oxygen sag","ex.lake":"🟢 Eutrophication: algal bloom in a lake","ex.treatment":"🏭 Wastewater treatment plant","ex.lab":"🧪 BOD test in the school lab",
  "v.mix":"BOD after mixing","v.sat":"DO saturation","v.min":"lowest DO downstream","v.where":"lowest point at","v.zone":"for fish",
  "v.prim":"BOD after primary settling","v.eff":"BOD leaving the plant","v.meets":"meets the 30 mg/L limit","v.fails":"above the 30 mg/L limit",
  "v.bottle":"dilution in the bottle","v.DO0":"DO on day 0","v.dep":"oxygen used in 5 days","v.DO5":"DO on day 5","v.valid":"valid test?",
  "v.yes":"valid: used ≥ 2 mg/L and ≥ 1 mg/L left","v.more":"too little oxygen left: dilute more","v.less":"used < 2 mg/L: dilute less",
  "z.ok":"healthy (≥ 5 mg/L)","z.stress":"fish stressed (2–5 mg/L)","z.dead":"hypoxic: fish die (< 2 mg/L)",
  "t1":"Waste with BOD {B} mg/L is diluted {n} times, giving {L} mg/L in the river. At {T} °C water holds at most {S} mg/L of oxygen; bacteria pull it down to {m} mg/L about {x} km downstream: {z}.",
  "t1.lab":"The sample is diluted 1 : {d}. Bacteria in the dark bottle use {dep} mg/L of oxygen in 5 days ({D0} → {D5} mg/L), so the sample's BOD is about {B} mg/L.",
  "t2.river":"Why the sag: near the pipe, bacteria use oxygen faster than air can put it back. Further down, most waste is eaten, so re-aeration wins and oxygen recovers. Without treatment this river's oxygen falls to {raw} mg/L.",
  "t3.river":"Ask: why do fish kills often happen on hot, still summer nights? (Warm water holds less oxygen, slow water re-aerates less, and at night algae use oxygen instead of making it.)",
  "t4.river":"Clean rivers have a BOD below about 3 mg/L. India produces about 72 000 million litres of sewage a day and treats less than a third of it (CPCB, 2021), which is why stretches of many rivers fail bathing standards.",
  "t2.lake":"Fertilizer, manure and detergents add nitrogen and phosphorus. Algae grow into a bloom, die and sink, and bacteria decay them using up the oxygen near the bottom: with this load the bottom water falls to {raw} mg/L.",
  "t3.lake":"Ask: a farmer adds extra fertilizer before heavy rain. What happens to the field, the stream and the lake downstream? (See Land Use for runoff.)",
  "t4.lake":"Each summer, nutrients carried by the Mississippi River create a 'dead zone' in the Gulf of Mexico, on average about 14 000 km². Buffer strips of plants along streams and careful fertilizer use reduce it.",
  "t2.treatment":"Screens remove rubbish; primary settling tanks let solids sink (BOD {B} → {P} mg/L); in the aeration tank bacteria eat dissolved waste (→ {E} mg/L); the clarifier settles the bacteria out. The river now stays at {tr} mg/L instead of {raw} mg/L.",
  "t3.treatment":"Ask: why does the aeration tank bubble air through the sewage? (The helpful bacteria need oxygen to break down the waste quickly, inside the plant instead of in the river.)",
  "t4.treatment":"Both the US EPA and India's CPCB set about 30 mg/L as the limit for BOD in treated sewage. Sludge from the tanks can make biogas and fertilizer (see Microbes in Human Welfare).",
  "t2.lab":"BOD₅ is measured in the dark at 20 °C for 5 days, so algae cannot add oxygen and all labs compare the same thing. Warmer bottles use oxygen faster, which is why the temperature is fixed.",
  "t3.lab":"Ask: why must we dilute strong sewage before the test? (A full bottle of sewage would use all its oxygen in hours, and we could not measure how much more it needed.)",
  "t4.lab":"A test is accepted only if the bottle uses at least 2 mg/L of oxygen and keeps at least 1 mg/L at the end. Tap water has a BOD near 0, a clean river 1–3 mg/L and raw sewage about 200–300 mg/L.",
  "q1":"On the board: wastewater with BOD {B} mg/L enters a river {n} times its flow, at {T} °C. Find the BOD after mixing and the lowest oxygen level downstream.",
  "s1b":"At {T} °C, DO saturation = {S} mg/L","s1c":"Oxygen sag: lowest point about {x} km downstream, DO = {m} mg/L","a1":"lowest DO ≈ {m} mg/L: {z}",
  "q1.lab":"On the board: a sample diluted 1 : {d} starts at {D0} mg/L of oxygen and ends at {D5} mg/L after 5 days. What is its BOD₅?",
  "q2":"A town's sewage (BOD {B} mg/L) flows into a river carrying {n} times as much water with BOD 2 mg/L. What is the BOD just after mixing?",
  "s2a":"Mixed BOD = (BOD × flow + BOD × flow) ÷ total flow",
  "q3":"For a BOD test, {s} mL of sample is put in a {b} mL bottle and topped up with clean water. Oxygen falls from {D0} mg/L to {D5} mg/L in 5 days. What is the BOD₅ of the sample?",
  "s3a":"BOD₅ = (DO day 0 − DO day 5) ÷ P, where P = sample volume ÷ bottle volume",
  "q4":"Sewage with BOD {B} mg/L passes primary settling (removes {a} %) and then secondary treatment (removes {b} % of what is left). What BOD leaves the plant? Does it meet the 30 mg/L limit?",
  "s4ok":"Below 30 mg/L: it meets the limit","s4no":"Above 30 mg/L: it does not meet the limit",
  "c.km":"distance downstream (km)","c.do":"dissolved oxygen (mg/L)","c.lowest":"lowest","c.satl":"saturation","c.outfall":"sewage pipe","c.treated":"treated water",
  "c.mixed":"BOD in the river","c.screen":"screen","c.primary":"primary settling","c.aeration":"aeration","c.clarifier":"clarifier","c.days":"days",
  "c.farm":"fertilized farm","c.lowO":"low-oxygen water","c.nutr":"N & P runoff","c.bloom":"algal bloom","c.bodalg":"BOD (dead algae)","c.sat":"DO at the surface","c.bottom":"DO near the bottom",
  "c.blank":"clean-water blank","c.sample":"diluted sample","c.day":"day {d} of 5","c.meter":"DO meter","c.used":"oxygen used","c.inc":"incubated at"
 }
},
kw:{
  en:{law:["water pollution","water quality","polluted water","dissolved oxygen","biochemical oxygen demand","eutrophication","oxygen sag","wastewater","sewage","algal bloom","dead zone","fish kill"],
    ex:{river:["river","outfall","sewage pipe","stream","downstream"],lake:["lake","pond","algae","algal","fertilizer","fertiliser","eutroph","nutrient"],
      treatment:["treatment plant","wastewater treatment","sewage treatment","activated sludge","aeration tank","clarifier","effluent"],lab:["bod test","bod bottle","lab","incubat","5-day","five-day","diluted sample"]},
    param:{B:["bod","load"],dil:["dilution","flow"],T:["temperature"]}}
}
});
})(window.TB);
