// Groundwater & Aquifers (porosity, permeability, Darcy's law, wells) — STEM Arcade Teacher Board topic (English only). One file = one topic:
// scene, numbers, talk points, problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='groundwater', tx=TB.tr(ID);
// Darcy's law: flux q = K × i with hydraulic gradient i = Δh ÷ L; the water itself creeps through the pores at v = q ÷ n.
// Typical values (USGS Water-Supply Paper 2220, "Basic Ground-Water Hydrology", and Johnson 1967 specific yields): K in m/day, porosity n
// and specific yield Sy (the part of the water that drains out by gravity) in %. Real K varies a lot inside each material; these are mid values.
const TAU=Math.PI*2, MATS=['clay','silt','fine sand','coarse sand','gravel'];
const PROP={'clay':{K:0.0001,n:50,Sy:2,g:1.2,col:'#8d6e63'},'silt':{K:0.05,n:45,Sy:8,g:2,col:'#a1887f'},'fine sand':{K:2,n:35,Sy:21,g:3.2,col:'#e0c27a'},
  'coarse sand':{K:40,n:30,Sy:27,g:5,col:'#c9a45c'},'gravel':{K:500,n:20,Sy:19,g:9,col:'#9e9e9e'}};
const hs=i=>{ const x=Math.sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x); };
function grains(c,x,y,w,h,m,alpha){ const P=PROP[m]; c.fillStyle=P.col; c.fillRect(x,y,w,h); c.fillStyle='rgba(60,40,20,'+(alpha||0.35)+')';
  const n=Math.min(260,Math.floor(w*h/(P.g*P.g*14))); for(let i=0;i<n;i++){ c.beginPath(); c.arc(x+hs(i)*w,y+hs(i+500)*h,P.g*(0.6+0.5*hs(i+900)),0,TAU); c.fill(); } }
const yrs=d=>d/365.25;
TB.topic({
id:ID, subj:'earth', ord:22, enOnly:true, short:'v = K × (Δh ÷ L) ÷ n',
hint:['length'],
route:[{kw:'gw',s:14}],
formula:'q = K × Δh ÷ L,   v = q ÷ n',
params:{ mat:{l:'p.mat',choice:MATS}, dh:{l:'p.dh',u:'m',min:0.1,max:50,step:0.1}, L:{l:'p.L',u:'m',min:10,max:5000,step:10} },
examples:[
  {id:'well',set:{mat:'fine sand',dh:4,L:200}},
  {id:'plume',set:{mat:'coarse sand',dh:2,L:500}},
  {id:'artesian',set:{mat:'gravel',dh:8,L:3000}},
  {id:'jar',set:{mat:'coarse sand',dh:1,L:100}}
],
calc(p){ const m=PROP[p.mat]?p.mat:'fine sand', P=PROP[m], dh=clamp(+p.dh||0.1,0.01,500), L=clamp(+p.L||10,1,1e5);
  const i=dh/L, q=P.K*i, v=q/(P.n/100), tt=L/v; return {m,K:P.K,n:P.n,Sy:P.Sy,dh,L,i,q,v,tt,ty:yrs(tt),held:P.n*10,drain:P.Sy*10}; },
vals(p,r,ex){ return [[tx('p.mat'),tx('m.'+r.m)],[tx('v.K'),fmt(r.K,r.K<0.01?4:2)+' m/day'],[tx('v.n'),fmt(r.n)+' %'],[tx('v.Sy'),fmt(r.Sy)+' %'],[tx('v.i'),fmt(r.i,4)],
  [tx('v.v'),fmt(r.v,r.v<0.01?6:3)+' m/day'],[tx('v.tt'),r.ty>=1?fmt(r.ty,1)+' '+tx('u.yr'):fmt(r.tt,1)+' '+tx('u.day')],[tx('v.held'),fmt(r.held)+' L · '+fmt(r.drain)+' L']]; },
simple(p,r,ex){ const m=tx('m.'+r.m), dh=fmt(r.dh,1), L=fmt(r.L), id=ex.id, out=[];
  const spd=r.v>=0.1?`${fmt(r.v,r.v<10?2:1)} m a day`:r.v>=0.001?`${fmt(r.v*1000,1)} mm a day`:r.v*365.25>=0.001?`${fmt(r.v*365250,1)} mm a year`:`less than 1 mm a year`;
  const ty=r.ty, tt=ty<1?`${fmt(r.tt,0)} day${Math.round(r.tt)===1?'':'s'}`:ty<1e6?`${fmt(ty,ty<10?1:0)} years`:ty<1e9?`${fmt(ty/1e6,1)} million years`:`${fmt(ty/1e9,1)} billion years`;
  out.push({well:`A village well is dug into ${m}. The water level drops ${dh} m over ${L} m toward the well.`,
    plume:`Fuel leaks from a tank into ${m}, ${L} m uphill from a drinking-water well. The water level drops ${dh} m along the way.`,
    artesian:`Rain soaks into a ${m} layer in the hills, trapped between clay layers. Its water level drops ${dh} m over ${L} m to a deep well.`,
    jar:`We test ${m} in a jar of 1000 mL (1 litre), then imagine water seeping ${L} m through it with a ${dh} m drop in level.`}[id]);
  out.push(id==='jar'?`<b>Porosity</b> is how much of the material is empty space between grains. Not all of that water can drain out: some clings to the grains.`
    :`Groundwater is not an underground lake: it fills tiny gaps between grains. It flows from high water level to low, fast through gravel, very slowly through clay.`);
  out.push(id==='jar'?`${m} is ${fmt(r.n)} % pore space: 1 m³ holds ${fmt(r.held)} L of water, but only ${fmt(r.drain)} L (${fmt(r.Sy)} %) drains out to a well.`
    :`Slope = ${dh} ÷ ${L}: a drop of ${fmt(r.i*1000,r.i<0.001?3:1)} m for every 1000 m. Water speed = how easily it passes (${r.K<0.01?fmt(r.K*1000,1)+' mm':fmt(r.K,2)+' m'} a day) × slope ÷ pore share (${fmt(r.n)} %) ≈ <b>${spd}</b>.`);
  out.push(id==='jar'?`Water creeps through ${m} at about ${spd}, so crossing ${L} m takes about ${tt}.`
    :id==='plume'?`So the fuel reaches the well in about <b>${tt}</b>. Pollution moves with the water: that is why wells are kept far from tanks and dumps.`
    :`So the water takes about <b>${tt}</b> to travel ${L} m.${id==='well'?' Pumping faster than this refills it makes the water table sink into a cone around the well.':' Old water like this is renewed very slowly.'}`);
  out.push(`Try it: switch the aquifer material between clay and gravel and watch the travel time change hugely.`);
  return out; },
talk(p,r,ex){ const tt=r.ty>=1?fmt(r.ty,1)+' '+tx('u.yr'):fmt(r.tt,1)+' '+tx('u.day');
  return [tx('t1',{m:tx('m.'+r.m),dh:fmt(r.dh,1),L:fmt(r.L),v:fmt(r.v,r.v<0.01?6:3),tt,n:fmt(r.n),Sy:fmt(r.Sy)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, tt=r.ty>=1?fmt(r.ty,1)+' '+tx('u.yr'):fmt(r.tt,1)+' '+tx('u.day');
  const RO=[tx('c.mat',{m:tx('m.'+r.m)}),tx('c.v',{v:fmt(r.v,r.v<0.01?6:3)}),tx('c.tt',{L:fmt(r.L),t:tt})];
  const flow=Math.log10(r.v*1e6+1)/9; // 0 (clay) … ~1 (gravel): how fast to animate the pore water
  if(id==='well'){
    sky(c,W,H,'#8ec9f2','#e1f3ff'); const gs=150, wt=250, wx=480;
    c.fillStyle='#6d4c41'; c.fillRect(0,gs,W,H-gs); c.fillStyle='#7cb342'; c.fillRect(0,gs-12,W,14);
    grains(c,0,gs+2,W,H-gs,r.m,0.22);
    // cone of depression: deeper with Δh, wider with L
    const depth=clamp(r.dh*10,10,200)*(fin?1:clamp(0.4+((T*0.3)%2)/2,0.4,1)), half=clamp(60+r.L*0.25,80,440);
    c.fillStyle='rgba(33,150,243,0.45)'; c.beginPath(); c.moveTo(0,wt); c.lineTo(wx-half,wt); c.quadraticCurveTo(wx-24,wt+depth*0.1,wx-12,wt+depth); c.lineTo(wx+12,wt+depth); c.quadraticCurveTo(wx+24,wt+depth*0.1,wx+half,wt); c.lineTo(W,wt); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
    c.strokeStyle='#1565c0'; c.lineWidth=3; c.beginPath(); c.moveTo(0,wt); c.lineTo(wx-half,wt); c.quadraticCurveTo(wx-24,wt+depth*0.1,wx-12,wt+depth); c.moveTo(wx+12,wt+depth); c.quadraticCurveTo(wx+24,wt+depth*0.1,wx+half,wt); c.lineTo(W,wt); c.stroke();
    c.fillStyle='#455a64'; c.fillRect(wx-10,gs-60,20,H-gs+60-20); c.fillStyle='#90a4ae'; c.fillRect(wx-30,gs-80,60,24);
    // water drops leaving the pump, water creeping toward the well
    for(let i=0;i<4;i++){ const f=fin?0.5:((T*1.2+i/4)%1); c.fillStyle='#29b6f6'; c.beginPath(); c.arc(wx+34+f*50,gs-60+f*f*50,5,0,TAU); c.fill(); }
    for(let i=0;i<10;i++){ const side=i%2?1:-1, f=fin?0.5:((T*(0.15+0.6*flow)+i/10)%1), x=wx+side*(half+40)*(1-f), y=wt+30+(i%5)*40+depth*0.2*f; c.fillStyle='#e3f2fd'; c.beginPath(); c.arc(x,y,4,0,TAU); c.fill(); }
    label(c,tx('c.wt'),150,wt-16,THEME.vel,13); label(c,tx('c.cone',{d:fmt(r.dh,1)}),wx+150,wt+Math.min(depth,120)+20,THEME.gold,13); label(c,tx('c.unsat'),760,gs+40,THEME.ink,12);
    arrow(c,wx-half,wt+60,wx+half,wt+60,THEME.muted,null,0.01); label(c,tx('c.L',{L:fmt(r.L)}),wx,H-30,THEME.ink,12);
  } else if(id==='plume'){
    sky(c,W,H,'#b3d4ea','#e8f3fb'); const gs=170, wt=230;
    c.fillStyle='#7cb342'; c.fillRect(0,gs-12,W,14); grains(c,0,gs+2,W,H-gs,r.m,0.22);
    c.fillStyle='rgba(33,150,243,0.4)'; c.beginPath(); c.moveTo(0,wt-20); c.lineTo(W,wt+20); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
    c.strokeStyle='#1565c0'; c.lineWidth=3; c.beginPath(); c.moveTo(0,wt-20); c.lineTo(W,wt+20); c.stroke(); label(c,tx('c.wt'),110,wt-40,THEME.vel,13);
    // leaking tank on the left, drinking well on the right
    c.fillStyle='#ef6c00'; rr(c,90,gs-50,90,46,8); c.fill(); c.font='26px '+CF; c.textAlign='center'; c.fillText('⛽',135,gs-62);
    c.fillStyle='#455a64'; c.fillRect(800,gs-60,18,H-gs+40); c.fillText('🏠',860,gs-20);
    const prog=fin?0.55:((T*(0.05+0.25*flow))%1.1); const reach=clamp(prog,0,1)*(800-150);
    const g=c.createLinearGradient(150,0,150+reach+1,0); g.addColorStop(0,'rgba(123,31,162,0.75)'); g.addColorStop(1,'rgba(123,31,162,0.1)');
    c.fillStyle=g; c.beginPath(); c.ellipse(150+reach/2,wt+70,reach/2+20,30+reach*0.06,0.04,0,TAU); c.fill();
    arrow(c,300,wt+150,560,wt+160,THEME.vel,null,4); label(c,tx('c.flow'),430,wt+190,THEME.vel,13);
    label(c,tx('c.plume'),240,wt+70,THEME.force,13); label(c,tx('c.well'),809,gs-80,THEME.ink,12);
    label(c,tx('c.L',{L:fmt(r.L)})+' · Δh '+fmt(r.dh,1)+' m',480,H-26,THEME.gold,13);
  } else if(id==='artesian'){
    sky(c,W,H,'#87c3ee','#dff1ff');
    const aq=x=>190+0.2*x, cl=x=>x<220?aq(x):aq(x)-clamp((x-220)/40,0,1)*60, land=x=>cl(x)-(x<220?6:12);
    c.fillStyle='#6d4c41'; c.fillRect(0,0,W,H); c.save(); c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(W,land(W)); for(let x=W;x>=0;x-=20) c.lineTo(x,land(x)); c.closePath(); c.clip(); sky(c,W,H,'#87c3ee','#dff1ff'); c.restore();
    c.fillStyle='#7cb342'; c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,land(x)-4); for(let x=W;x>=0;x-=20) c.lineTo(x,cl(x)); c.closePath(); c.fill();
    c.fillStyle='#8d6e63'; c.beginPath(); for(let x=220;x<=W;x+=20) c.lineTo(x,cl(x)); for(let x=W;x>=220;x-=20) c.lineTo(x,aq(x)); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(0,aq(0)); c.lineTo(W,aq(W)); c.lineTo(W,aq(W)+70); c.lineTo(0,aq(0)+70); c.closePath(); c.clip(); grains(c,0,aq(0),W,aq(W)+70-aq(0),r.m,0.3); c.fillStyle='rgba(33,150,243,0.35)'; c.fillRect(0,0,W,H); c.restore();
    c.fillStyle='#795548'; c.beginPath(); c.moveTo(0,aq(0)+70); c.lineTo(W,aq(W)+70); c.lineTo(W,aq(W)+82); c.lineTo(0,aq(0)+82); c.closePath(); c.fill();
    label(c,tx('c.clay'),560,cl(560)+26,THEME.ink,12); label(c,tx('c.aq',{m:tx('m.'+r.m)}),520,aq(520)+36,THEME.ink,12); label(c,tx('c.rech'),110,90,THEME.vel,13);
    for(let i=0;i<6;i++){ const f=fin?0.5:((T*0.6+i/6)%1); c.strokeStyle='#1565c0'; c.lineWidth=2; c.beginPath(); c.moveTo(40+i*30,110+f*80); c.lineTo(36+i*30,120+f*80); c.stroke(); }
    for(let i=0;i<8;i++){ const f=fin?0.5:((T*(0.05+0.3*flow)+i/8)%1), x=40+f*880; c.fillStyle='#e3f2fd'; c.beginPath(); c.arc(x,aq(x)+35+(i%3-1)*14,4,0,TAU); c.fill(); }
    // pressure (head) surface: from the recharge zone down to the well, Δh above the ground there
    const wx=780, gy=land(wx), hp=clamp(r.dh*5,4,130);
    c.strokeStyle=THEME.gold; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(80,land(80)); c.lineTo(wx,gy-hp); c.lineTo(W,gy-hp+(W-wx)*0.05); c.stroke(); c.setLineDash([]);
    label(c,tx('c.psurf'),380,Math.min(land(80),gy-hp)+(Math.abs(land(80)-gy+hp))*0.43-24,THEME.gold,12);
    c.fillStyle='#455a64'; c.fillRect(wx-8,gy-10,16,aq(wx)+40-gy);
    const jet=hp*(fin?1:0.8+0.2*Math.sin(T*6)); c.fillStyle='rgba(41,182,246,0.8)'; c.beginPath(); c.moveTo(wx-6,gy-10); c.quadraticCurveTo(wx,gy-10-jet*1.6,wx+6,gy-10); c.fill();
    for(let i=0;i<6;i++){ const f=fin?0.5:((T*1.5+i/6)%1); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(wx+(i%2?1:-1)*f*40,gy-10-jet*0.8*(1-f)+f*f*20,3,0,TAU); c.fill(); }
    label(c,tx('c.flowing',{h:fmt(r.dh,1)}),wx+70,gy+30,THEME.ink,12);
  } else { // porosity jar test
    sky(c,W,H,THEME.sky2,THEME.sky); c.fillStyle='#a1887f'; c.fillRect(0,470,W,70);
    const ph=fin?1:clamp(((T*0.3)%3)/2,0,1);
    MATS.forEach((m,k)=>{ const P=PROP[m], x=40+k*180, y=170, w=130, h=290, on=m===r.m;
      c.save(); rr(c,x,y,w,h,12); c.clip(); grains(c,x,y+20,w,h-20,m,0.4);
      c.fillStyle='rgba(33,150,243,0.5)'; c.fillRect(x,y+h-(h-20)*ph,w,(h-20)*ph); c.restore();
      const cy=y+60, ch=h-60; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(x+136,cy,22,ch); c.fillStyle='#29b6f6'; const bh=ch*P.n/100*ph; c.fillRect(x+137,cy+ch-bh,20,bh);
      c.strokeStyle=on?THEME.gold:THEME.ink; c.lineWidth=on?5:2; rr(c,x,y,w,h,12); c.stroke();
      label(c,tx('m.'+m),x+w/2,y+h+22,on?THEME.gold:THEME.ink,13);
      c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.jn',{n:P.n}),x+w/2,y-34,170); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.fillText(tx('c.jsy',{s:P.Sy}),x+w/2,y-14,170); });
    c.font='30px '+CF; c.textAlign='center'; c.fillText('🫗',40+MATS.indexOf(r.m)*180+65,120+(fin?0:Math.sin(T*3)*6));
    RO.length=0; RO.push(tx('c.held',{h:fmt(r.held),d:fmt(r.drain)}),tx('c.v',{v:fmt(r.v,r.v<0.01?6:3)}),tx('c.i',{dh:fmt(r.dh,1),L:fmt(r.L)}));
    readout(c,RO,16,12); return;
  }
  readout(c,RO,id==='plume'?16:640,id==='plume'?448:12);
},
problems(p,r,ex){
  const tt=r.ty>=1?fmt(r.ty,1)+' '+tx('u.yr'):fmt(r.tt,1)+' '+tx('u.day');
  const cur={from:true,q:tx('q1',{m:tx('m.'+r.m),K:fmt(r.K,r.K<0.01?4:2),n:fmt(r.n),dh:fmt(r.dh,1),L:fmt(r.L)}),
    steps:[`i = Δh ÷ L = ${fmt(r.dh,1)} ÷ ${fmt(r.L)} = ${fmt(r.i,4)}`,`q = K × i = ${fmt(r.K,r.K<0.01?4:2)} × ${fmt(r.i,4)} = ${fmt(r.q,r.q<0.01?7:4)} m/day`,
      `v = q ÷ n = ${fmt(r.q,r.q<0.01?7:4)} ÷ ${fmt(r.n/100,2)} = ${fmt(r.v,r.v<0.01?6:3)} m/day`,`t = L ÷ v = ${fmt(r.L)} ÷ ${fmt(r.v,r.v<0.01?6:3)} = ${fmt(r.tt,0)} ${tx('u.day')} ≈ ${tt}`],
    ans:fmt(r.v,r.v<0.01?6:3)+' m/day · '+tt};
  const J=pick([[1000,300],[800,240],[500,175],[1000,450],[600,120]]);
  const q2={q:tx('q2',{V:J[0],w:J[1]}),steps:['n = V(water) ÷ V(sample) × 100 %',`${J[1]} ÷ ${J[0]} × 100 % = ${fmt(J[1]/J[0]*100,0)} %`],ans:fmt(J[1]/J[0]*100,0)+' %'};
  const K=pick([10,20,50]), dh=pick([1,2,5]), L=pick([200,500,1000]), n=pick([0.25,0.3]), v=K*dh/L/n, d=L/v;
  const q3={q:tx('q3',{K,dh,L,n:n*100}),steps:[`i = ${dh} ÷ ${L} = ${fmt(dh/L,4)}`,`v = K × i ÷ n = ${K} × ${fmt(dh/L,4)} ÷ ${n} = ${fmt(v,3)} m/day`,`t = ${L} ÷ ${fmt(v,3)} = ${fmt(d,0)} ${tx('u.day')} ≈ ${fmt(yrs(d),1)} ${tx('u.yr')}`],ans:fmt(d,0)+' '+tx('u.day')};
  const A=pick([1,2,5,10]), dr=pick([1,2,3]), Sy=pick([0.1,0.15,0.2]), V=A*1e6*dr*Sy;
  const q4={q:tx('q4',{A,d:dr,Sy:Sy*100}),steps:[`V = ${A} km² × 1 000 000 m²/km² × ${dr} m × ${Sy}`,`V = ${fmt(V,0)} m³ = ${fmt(V*1000,0)} L`],ans:fmt(V,0)+' m³'};
  return [cur,q2,q3,q4];
},
// material words → mat; lengths: "500 m away / over 200 m" (or the larger of two) → distance L, the other (a drop, a difference) → Δh
parse(q,nums,setP,x){
  const mt=/coarse sand/.test(q)?'coarse sand':/fine sand|\bsand/.test(q)?'fine sand':/gravel|pebble/.test(q)?'gravel':/\bsilt/.test(q)?'silt':/\bclay/.test(q)?'clay':null;
  if(mt) setP('mat',mt,tx('und.mat',{m:tx('m.'+mt)}));
  const Ls=nums.filter(n=>n.kind==='length'); if(!Ls.length) return;
  const ctx=n=>{ const i=n.at+1; return [q.slice(Math.max(0,i-16),i),q.slice(i,i+22)]; };
  const isL=n=>{ const [b,a]=ctx(n); return /(over|across|distance( of)?|from|recharge|along)\s*$/.test(b)||/^\s*[\d.]+\s*(m|metres?|meters?)\s*(away|apart|from|long|distant|to the|downhill|downstream)/.test(a); };
  const isH=n=>{ const [b,a]=ctx(n); return /(drop|drops|differ\w*|head|falls|lower|higher|of)\s*$/.test(b)||/^\s*[\d.]+\s*(m|metres?|meters?)\s*(drop|lower|higher|above|below|head|difference)/.test(a); };
  let Lv=Ls.find(isL), Hv=Ls.find(n=>n!==Lv&&isH(n));
  if(!Lv&&!Hv){ if(Ls.length>1){ const s=[...Ls].sort((a,b)=>a.v-b.v); Hv=s[0]; Lv=s[s.length-1]; } else if(Ls[0].v>50) Lv=Ls[0]; else Hv=Ls[0]; }
  else if(!Hv){ Hv=Ls.find(n=>n!==Lv); } else if(!Lv){ Lv=Ls.find(n=>n!==Hv); }
  if(Lv){ setP('L',Lv.v*Lv.f); Lv.kind='used'; } if(Hv){ setP('dh',Hv.v*Hv.f); Hv.kind='used'; } },
tests:[
  ["en","village well in sand: the water table drops 4 m over 200 m toward the well","well",{"dh":4,"L":200}],
  ["en","petrol leak from a tank flowing toward a drinking well 500 m away through gravel, head drop 2 m","plume",{"L":500,"dh":2}],
  ["en","artesian well in a confined aquifer: head 8 m above the ground, recharge 3000 m away","artesian",{"dh":8,"L":3000}],
  ["en","porosity jar test in the lab with clay","jar",{}],
  ["en","now double the drop in the water table","jar",{"dh":2}]
],
i18n:{
 en:{
  "name":"Groundwater & Aquifers: Porosity, Permeability & Wells",
  "fsub":"q = Darcy flux (m/day), K = hydraulic conductivity, how easily water passes (m/day), Δh = drop in water level (head) over a distance L, n = porosity (fraction of pore space), v = how fast the water itself moves",
  "idea":"Groundwater is not an underground lake: it fills the tiny pores and cracks between grains of sand, gravel and rock. The top of the saturated zone is the water table. A layer that stores water and lets it flow to wells is an aquifer. Water moves from high to low water levels, fast through gravel and almost not at all through clay.",
  "p.mat":"aquifer material","p.dh":"drop in water level Δh","p.L":"distance L",
  "m.clay":"clay","m.silt":"silt","m.fine sand":"fine sand","m.coarse sand":"coarse sand","m.gravel":"gravel",
  "ex.well":"🚰 A village well & its cone of depression","ex.plume":"⚠️ A fuel leak moving toward a well","ex.artesian":"⛲ Confined aquifer & artesian well","ex.jar":"🧪 Porosity jar test",
  "v.K":"hydraulic conductivity K","v.n":"porosity n","v.Sy":"specific yield (drains out)","v.i":"hydraulic gradient i","v.v":"groundwater speed v","v.tt":"time to travel L","v.held":"water in 1 m³ · drains out",
  "u.yr":"years","u.day":"days","und.mat":"material: {m}",
  "t1":"In {m}, a {dh} m drop over {L} m moves the groundwater at about {v} m per day, so it takes about {tt} to travel that distance. {m} is {n} % pore space, but only {Sy} % of its volume drains out to a well.",
  "t2.well":"Why the cone: pumping lowers the water level at the well, so water flows in from all around, and the water table bends down into a cone of depression. Pump faster than the aquifer can refill and the cone deepens and widens, and nearby shallow wells can go dry.",
  "t3.well":"Ask: two farms pump from the same aquifer 300 m apart. What happens to each well's water level, and why are deep wells (borewells) dug when the water table falls?",
  "t4.well":"Real numbers: about 30 % of Earth's fresh water is groundwater (most of the rest is ice). India pumps about a quarter of all groundwater used in the world, mostly for irrigation, and water tables in parts of Punjab and Haryana have fallen by tens of metres; the Ogallala aquifer under the US Great Plains is also being drawn down.",
  "t2.plume":"Why it matters: a leak from a fuel tank, landfill or septic tank moves with the groundwater. In gravel it can travel metres a day; in clay it hardly moves. Some pollution also spreads sideways and sticks to the grains, so a plume grows as it moves.",
  "t3.plume":"Ask: which is safer to build a landfill on, a thick clay layer or gravel? Why do rules require a gap between a septic tank and a drinking-water well?",
  "t4.plume":"Cleaning up a polluted aquifer can take decades, so the best protection is prevention: lined landfills, double-walled fuel tanks, and protected zones around public wells. See Natural Resources for water as a resource.",
  "t2.artesian":"How it works: an aquifer sandwiched between clay layers is confined. Rain soaks in where it reaches the surface in the hills (the recharge zone), so the water deep down is under pressure. A well drilled into it rises above the aquifer; if the pressure surface is above the ground, the well flows by itself.",
  "t3.artesian":"Ask: if many wells tap the same confined aquifer, what happens to the pressure surface, and why might a flowing well stop flowing?",
  "t4.artesian":"Real example: the Great Artesian Basin in Australia, one of the largest in the world, has water that fell as rain more than a million years ago in some places. Old groundwater like this is renewed very slowly.",
  "t2.jar":"How to run it: fill a jar with 1000 mL of dry sand or gravel, then pour in water from a measuring cylinder until it reaches the top of the grains. The water you poured, divided by 1000 mL, is the porosity (the blue bar beside each jar). Then drain it through a cloth: the water that comes out is the specific yield.",
  "t3.jar":"Ask: clay has the largest porosity here, yet it gives the least water to a well. Why? (Its pores are tiny, and water clings to the grains.)",
  "t4.jar":"Porosity tells how much water a material holds; permeability tells how easily water flows through it. Good aquifers, such as sand and gravel, have both: many pores that are large and connected.",
  "q1":"On the board: an aquifer of {m} (K ≈ {K} m/day, porosity {n} %). The water level drops {dh} m over {L} m. How fast does the groundwater move, and how long does it take to travel {L} m?",
  "q2":"In a jar test, {V} mL of dry gravel and sand takes in {w} mL of water before it is full. What is its porosity?",
  "q3":"A sand aquifer has K = {K} m/day and porosity {n} %. The water table drops {dh} m over {L} m. How long does a drop of dye take to travel {L} m?",
  "q4":"Over a farm area of {A} km², the water table falls by {d} m in a dry year. The aquifer's specific yield is {Sy} %. How much water was pumped out?",
  "c.mat":"material: {m}","c.v":"groundwater speed {v} m/day","c.tt":"{L} m takes {t}","c.wt":"water table","c.cone":"cone of depression ({d} m)","c.unsat":"unsaturated zone",
  "c.L":"distance {L} m","c.flow":"groundwater flow","c.plume":"fuel plume","c.well":"drinking well","c.clay":"clay layer (confining)","c.aq":"aquifer: {m}","c.rech":"recharge zone",
  "c.psurf":"pressure (head) surface","c.flowing":"flows: head {h} m","c.jn":"porosity {n} %","c.jsy":"drains {s} %","c.held":"1 m³ holds {h} L, drains {d} L","c.i":"Δh {dh} m over {L} m"
 }
},
kw:{
  en:{law:["groundwater","ground water","aquifer","water table","porosity","permeability","hydraulic conductivity","darcy","borewell","tube well","artesian","specific yield"],
    ex:{well:["village well","borewell","tube well","cone of depression","pumping well","drawdown"],plume:["leak","plume","contamination","landfill","septic","petrol","fuel"],
      artesian:["artesian","confined aquifer","recharge zone","flowing well"],jar:["jar","porosity test","lab"]},
    param:{dh:["drop","head"],L:["distance"],mat:["material"]},
    gw:["groundwater","ground water","aquifer","water table","porosity","permeability","hydraulic conductivity","darcy","borewell","tube well","artesian","specific yield","cone of depression"]}
}
});
})(window.TB);
