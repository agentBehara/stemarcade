// Greenhouse Effect & Climate Change — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='greenhouse', tx=TB.tr(ID);
// One-layer greenhouse model (a standard textbook model): the surface absorbs sunlight I (W/m²) and gives out heat rays U = σT⁴.
// A blanket (greenhouse gases, or glass) absorbs a fraction ε of U and sends half of it back down. Balance: U = 2I ÷ (2 − ε), back-radiation B = U − I.
// With ε = 0 the surface would be about −18 °C at I = 240 W/m²; with ε ≈ 0.78 it is about 15 °C, close to Earth's average.
const SIG=5.67e-8, K=273.15;
const CO2=[[1850,285],[1900,296],[1950,311],[1960,317],[1970,326],[1980,339],[1990,354],[2000,370],[2010,390],[2020,414],[2024,424]];
function drawNew(c,W,H,p,r,t,ex){
  const fin=t>=999, T=fin?0.6:t;
  if(ex.id==='albedo'){
    sky(c,W,H,'#0b1030','#1a3a6a'); const gy=330, k=fin?1:clamp((t%8)/4,0,1), f=r.f0+(r.f1-r.f0)*k, w=clamp(f/0.6,0,1)*560+30;
    c.fillStyle='#0d47a1'; c.fillRect(0,gy,600,H-gy); c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(0,gy); c.lineTo(w,gy); c.lineTo(w-20,gy+26); c.lineTo(0,gy+30); c.fill();
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(60,60,28+Math.sin(T*2)*2,0,7); c.fill();
    for(let i=0;i<6;i++){ const x=80+i*90, onIce=x<w; arrow(c,x-60,90,x,gy-4,'#ffd54f',null,3);
      if(onIce) arrow(c,x,gy-4,x+50,120+((fin?0:T*20+i*7)%20),'#fff59d',null,3); else { c.fillStyle='rgba(255,112,67,'+(0.4+0.3*Math.sin(T*3+i))+')'; c.beginPath(); c.arc(x,gy+40,10,0,7); c.fill(); } }
    label(c,tx('c.ice'),clamp(w/2,70,300),gy+56,'#263238',13); label(c,tx('c.ocean'),clamp((w+600)/2,320,540),gy+90,'#e3f2fd',13);
    label(c,tx('c.icepc',{f:fmt(f*100,0)}),300,gy+150,'#e3f2fd',14);
    readout(c,[tx('v.dnf')+': '+fmt(r.dnf,1)+' °C',tx('v.dfb')+': '+fmt(r.dfb,1)+' °C'],616,12);
    // the feedback loop
    const cx=790, cy=230, R=92, keys=['c.l1','c.l2','c.l3','c.l4'], warm=r.dnf>=0;
    c.fillStyle=THEME.panel; rr(c,616,100,340,290,12); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    keys.forEach((kk,i)=>{ const a=-Math.PI/2+i*Math.PI/2, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a); c.fillStyle=THEME.panel; rr(c,x-70,y-14,140,28,8); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.stroke(); label(c,tx(kk+(warm?'':'c')),x,y,THEME.ink,12); });
    const a=fin?-Math.PI/4:-Math.PI/2+(T*1.2)%(Math.PI*2); c.fillStyle=THEME.force; c.beginPath(); c.arc(cx+R*Math.cos(a),cy+R*Math.sin(a),7,0,7); c.fill();
    label(c,tx('c.loop'),cx,cy,THEME.gold,13);
    const bw=v=>clamp(Math.abs(v)/6,0,1)*200+4; [[tx('c.nofb'),r.dnf,THEME.vel],[tx('c.fb'),r.dfb,THEME.force]].forEach(([lab,v,col],i)=>{ const y=410+i*56; c.fillStyle=THEME.panel; rr(c,616,y,340,48,10); c.fill(); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(lab,628,y+18,320); c.fillStyle=col; rr(c,628,y+26,bw(v)*k+4,14,5); c.fill(); c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText((v>=0?'+':'')+fmt(v,1)+' °C',bw(v)*k+640,y+38,90); });
    label(c,tx('c.model2'),300,24,'#b3c7ff',12);
    return; }
  // projection: CO₂ scenario to 2100 and the long-term warming it implies
  c.fillStyle=THEME.panel; rr(c,12,12,590,516,12); c.fill();
  const gx=70, gw=500, gy=60, gh=330, X=y=>gx+(y-1850)/(2100-1850)*gw, Y=v=>gy+gh-(clamp(v,260,1200)-260)/(1200-260)*gh, k=fin?1:clamp((t%8)/5,0,1);
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.font='700 11px '+CF; for(let v=300;v<=1200;v+=150){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.textAlign='right'; c.fillText(String(v),gx-6,Y(v)+4); }
  c.textAlign='center'; [1850,1900,1950,2000,2050,2100].forEach(y=>{ c.fillStyle=THEME.muted; c.fillText(String(y),X(y),gy+gh+16); });
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); CO2.forEach(([y,v],i)=>i?c.lineTo(X(y),Y(v)):c.moveTo(X(y),Y(v))); c.stroke();
  const ye=2024+76*k, ve=424+(r.C-424)*Math.pow(k,1.3); c.strokeStyle=THEME.force; c.setLineDash([6,5]); c.beginPath(); for(let i=0;i<=20;i++){ const f=i/20*k; c.lineTo(X(2024+76*f),Y(424+(r.C-424)*Math.pow(f,1.3))); } c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(ye),Y(ve),6,0,7); c.fill();
  label(c,tx('c.hist'),X(1935),Y(300)-14,THEME.gold,12); label(c,tx('c.scen',{C:fmt(r.C)}),clamp(X(2060),200,500),clamp(Y(r.C)-18,40,gy+gh-20),THEME.force,12);
  label(c,tx('c.co2ax'),300,gy+gh+40,THEME.ink,12);
  // IPCC scenarios for reference (CO₂ in 2100, rounded)
  [[450,'c.low'],[600,'c.mid'],[1100,'c.high']].forEach(([v,kk])=>{ c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='left'; c.fillText(tx(kk),X(2100)+4>560?X(2100)-80:X(2100)+4,Y(v)-4,90); c.fillRect(X(2100)-4,Y(v),8,2); });
  label(c,tx('c.sccap'),300,490,THEME.muted,11);
  readout(c,['ΔT = 3 × log₂(C ÷ 280)','= 3 × log₂('+fmt(r.C)+' ÷ 280) = '+fmt(r.dC,1)+' °C'],616,12);
  // thermometer-style bar of long-term warming with the 1.5 and 2 °C goals
  c.fillStyle=THEME.panel; rr(c,616,110,340,410,12); c.fill(); const bx=700, by=150, bh=320, Yt=v=>by+bh-clamp(v,0,7)/7*bh;
  c.fillStyle='#eceff1'; rr(c,bx-12,by,24,bh,10); c.fill(); const dv=r.dC*k; c.fillStyle=dv<1.5?THEME.good:dv<2?THEME.gold:THEME.force; rr(c,bx-9,Yt(dv),18,by+bh-Yt(dv),8); c.fill();
  c.font='700 11px '+CF; c.textAlign='left'; for(let v=0;v<=7;v++){ c.fillStyle=THEME.muted; c.fillRect(bx+14,Yt(v),6,2); c.fillText('+'+v+' °C',bx+24,Yt(v)+4); }
  [[1.5,'c.goal15'],[2,'c.goal2'],[r.dNow,'c.today']].forEach(([v,kk])=>{ c.strokeStyle=THEME.vel; c.setLineDash([4,4]); c.beginPath(); c.moveTo(bx-20,Yt(v)); c.lineTo(bx+150,Yt(v)); c.stroke(); c.setLineDash([]); c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.fillText(tx(kk),bx+76,Yt(v)-4,170); });
  label(c,'+'+fmt(r.dC,1)+' °C',bx,by-20,THEME.force,15); label(c,tx('c.eq'),786,500,THEME.muted,11);
}
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48, short:'U = 2I ÷ (2 − ε) = σT⁴',
hint:[],
route:[{kw:'gh',s:14}],
formula:'σT⁴ = 2I ÷ (2 − ε)',
params:{ I:{l:'p.I',u:'W/m²',min:50,max:600,step:5}, e:{l:'p.e',u:'',min:0,max:0.98,step:0.01}, C:{l:'p.C',u:'',min:280,max:1200,step:10} },
examples:[
  {id:'car',set:{I:400,e:0.9,C:420}},
  {id:'glass',set:{I:300,e:0.85,C:420}},
  {id:'co2',set:{I:240,e:0.78,C:420}},
  {id:'ice',set:{I:240,e:0.8,C:420}},
  {id:'albedo',set:{I:240,e:0.8,C:420}},
  {id:'project',set:{I:240,e:0.78,C:600}}
],
calc(p){ const I=clamp(+p.I||0,1,2000), e=clamp(+p.e||0,0,0.99), U=2*I/(2-e), B=U-I;
  const T=Math.pow(U/SIG,0.25)-K, T0=Math.pow(I/SIG,0.25)-K;
  // ice-albedo feedback (simplified): ice cover f falls 1 % of the surface per °C of warming above the ε = 0.78 state; ice reflects about
  // 50 % more sunlight than open ocean, so every lost 1 % of ice adds 0.5 % of 340 W/m² of absorbed sunlight. Iterate to a steady state.
  const Tq=(Ia,ee)=>Math.pow(2*Ia/(2-ee)/SIG,0.25)-K, Tb=Tq(I,0.78), fi=TT=>clamp(0.10-0.01*(TT-Tb),0,0.6); let Tf=T, Ia=I;
  for(let k=0;k<60;k++){ Ia=Math.max(1,I+170*(0.10-fi(Tf))); Tf=Tq(Ia,e); }
  // projection: long-term (equilibrium) warming from CO₂ alone, ΔT = S × log₂(C ÷ 280), S ≈ 3 °C per doubling (IPCC best estimate, likely 2.5–4 °C)
  const C=clamp(+p.C||420,280,2000), dC=3*Math.log2(C/280), sc=C<500?'low':C<800?'mid':'high';
  return {I,e,U,B,T,T0,dT:T-T0,esc:U*(1-e),abs:U*e,Tb,Tf,Ia,dnf:T-Tb,dfb:Tf-Tb,f0:0.10,f1:fi(Tf),C,dC,dNow:3*Math.log2(424/280),sc}; },
vals(p,r,ex){ if(ex.id==='albedo') return [[tx('p.I'),fmt(r.I)+' W/m²'],[tx('p.e'),fmt(r.e,2)],[tx('v.T'),fmt(r.T,1)+' °C'],[tx('v.dnf'),fmt(r.dnf,1)+' °C'],[tx('v.dfb'),fmt(r.dfb,1)+' °C'],[tx('v.ice'),fmt(r.f0*100,0)+' % → '+fmt(r.f1*100,0)+' %'],[tx('v.Ia'),fmt(r.Ia,0)+' W/m²']];
  if(ex.id==='project') return [[tx('p.C'),fmt(r.C)],[tx('v.ratio'),fmt(r.C/280,2)],[tx('v.dC'),'+'+fmt(r.dC,1)+' °C'],[tx('v.now'),'+'+fmt(r.dNow,1)+' °C'],[tx('v.sc'),tx('c.'+r.sc)],[tx('v.T'),fmt(r.T,1)+' °C']];
  return [[tx('p.I'),fmt(r.I)+' W/m²'],[tx('p.e'),fmt(r.e,2)+' ('+fmt(r.e*100)+' %)'],[tx('v.U'),fmt(r.U,0)+' W/m²'],[tx('v.B'),fmt(r.B,0)+' W/m²'],[tx('v.T0'),fmt(r.T0,1)+' °C'],[tx('v.T'),fmt(r.T,1)+' °C'],[tx('v.dT'),'+'+fmt(r.dT,1)+' °C']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=fmt(r.I), e=fmt(r.e,2), ep=fmt(r.e*100), U=fmt(r.U,0), B=fmt(r.B,0), T=fmt(r.T,1), T0=fmt(r.T0,1), d=fmt(r.dT,1), id=ex.id, out=[], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='project'){ const x=fmt(r.C/280,2), k=fmt(Math.log2(r.C/280),2);
    out.push(S('p1',{C:fmt(r.C)}));
    out.push(S('p2'));
    out.push(r.C<=280?S('p0',{C:fmt(r.C)}):S('pW',{C:fmt(r.C),x,k,dC:fmt(r.dC,1)}));
    out.push(S('p4',{sc:tx('c.'+r.sc)}));
    out.push(S('pTry')); return out; }
  if(id==='albedo'){ const f0=fmt(r.f0*100,0);
    out.push(S('a1',{f0,ep}));
    out.push(S('a2'));
    out.push(Math.abs(r.dnf)<0.05?S('a0',{f0}):S('aChg',{s:r.dnf>0?'+':'',dnf:fmt(r.dnf,1),f0,f1:fmt(r.f1*100,0),s2:r.dfb>0?'+':'',dfb:fmt(r.dfb,1)}));
    out.push(S(r.dnf>=0?'a4Up':'a4Dn'));
    out.push(S('aTry')); return out; }
  const gl=id==='car'||id==='glass';
  out.push(S('ex.'+id)+' '+S(gl?'gGlass':'gAir',{I,ep}));
  out.push(S(gl?'raysGlass':'raysAir'));
  out.push(r.e<0.005?S('noBlanket',{I,T}):S('blanket',{I,e,U,B,T0,T,d}));
  out.push(S('end.'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='albedo') return [tx('t1a',{e:fmt(r.e,2),n:fmt(r.dnf,1),f:fmt(r.dfb,1),i0:fmt(r.f0*100,0),i1:fmt(r.f1*100,0)}),tx('t2'),tx('t3.albedo'),tx('t4.albedo')];
  if(ex.id==='project') return [tx('t1p',{C:fmt(r.C),x:fmt(r.C/280,2),d:fmt(r.dC,1),s:tx('c.'+r.sc)}),tx('t2p'),tx('t3.project'),tx('t4.project')];
  return [tx('t1',{I:fmt(r.I),e:fmt(r.e*100),B:fmt(r.B,0),U:fmt(r.U,0),T:fmt(r.T,1),d:fmt(r.dT,1)}),tx('t2'),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='albedo'||ex.id==='project') return drawNew(c,W,H,p,r,t,ex);
  const id=ex.id, fin=t>=999, T=fin?0.6:t, glassy=id==='car'||id==='glass';
  sky(c,W,H,'#0b1030','#1a3a6a');
  // stars in space
  c.fillStyle='rgba(255,255,255,0.6)'; for(let i=0;i<24;i++){ c.beginPath(); c.arc((i*137)%600,(i*53)%70+6,1.4,0,7); c.fill(); }
  const gy=440, ly=glassy?250:150;
  // ground
  c.fillStyle=id==='ice'?'#90a4ae':id==='co2'?'#4e7d3a':'#6d8b3c'; c.fillRect(0,gy,600,H-gy);
  // the blanket: a gas layer, or glass for the car and the glasshouse
  if(glassy){ const x0=id==='car'?120:70, x1=id==='car'?480:530;
    if(id==='car'){ c.fillStyle='#c62828'; rr(c,90,gy-110,420,110,26); c.fill(); c.fillStyle='rgba(144,202,249,'+(0.25+0.6*r.e)+')'; c.beginPath(); c.moveTo(150,gy-110); c.lineTo(210,ly); c.lineTo(400,ly); c.lineTo(460,gy-110); c.closePath(); c.fill(); c.strokeStyle='#424242'; c.lineWidth=4; c.stroke();
      c.fillStyle='#212121'; [170,430].forEach(x=>{ c.beginPath(); c.arc(x,gy,30,0,7); c.fill(); }); c.fillStyle='#8d6e63'; c.fillRect(220,gy-100,160,40); }
    else { c.strokeStyle='#cfd8dc'; c.lineWidth=4; c.fillStyle='rgba(178,235,242,'+(0.15+0.5*r.e)+')'; c.beginPath(); c.moveTo(x0,gy); c.lineTo(x0,ly+60); c.lineTo(300,ly); c.lineTo(x1,ly+60); c.lineTo(x1,gy); c.closePath(); c.fill(); c.stroke();
      for(let i=0;i<7;i++){ const x=110+i*62; c.strokeStyle='#2e7d32'; c.lineWidth=4; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-50); c.stroke(); c.fillStyle='#43a047'; c.beginPath(); c.ellipse(x-10,gy-36,12,6,-0.5,0,7); c.ellipse(x+10,gy-46,12,6,0.5,0,7); c.fill(); } } }
  else { const g=c.createLinearGradient(0,ly-30,0,ly+30); const a=0.08+0.5*r.e; g.addColorStop(0,'rgba(160,190,255,0)'); g.addColorStop(0.5,'rgba(160,190,255,'+a+')'); g.addColorStop(1,'rgba(160,190,255,0)'); c.fillStyle=g; c.fillRect(0,ly-30,600,60);
    if(id==='ice'){ const k=clamp((26-r.T)/12,0.05,1); c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(300-260*k,gy); c.lineTo(300-140*k,gy-120*k); c.lineTo(300,gy-170*k); c.lineTo(300+120*k,gy-100*k); c.lineTo(300+260*k,gy); c.fill();
      c.fillStyle='#4fc3f7'; c.fillRect(0,gy,600,18*(1-k)+4); const drip=fin?0:(t*30)%40; c.fillStyle='#81d4fa'; c.beginPath(); c.arc(300+200*k,gy-10+drip*0.5,4,0,7); c.fill(); }
    else { c.fillStyle='#1b5e20'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(60+i*100,gy-22,26,0,7); c.fill(); } c.fillStyle='#78909c'; c.fillRect(470,gy-90,40,90); c.fillStyle='rgba(180,180,180,0.5)'; c.beginPath(); c.arc(490,gy-110-((T*20)%40),16,0,7); c.fill(); } }
  label(c,tx(glassy?'c.glass':'c.gas'),300,ly-44,'#b3c7ff',13);
  // sun and sunlight in
  c.fillStyle='#ffd54f'; c.beginPath(); c.arc(50,50,30+Math.sin(T*2)*2,0,7); c.fill();
  const nIn=clamp(Math.round(r.I/60),1,10), nUp=clamp(Math.round(r.U/80),1,14);
  for(let i=0;i<nIn;i++){ const f=fin?0.6:((T*0.35+i/nIn)%1), x0=80+i*42, y=30+f*(gy-40); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(x0+f*30,y,5,0,7); c.fill(); }
  arrow(c,90,70,180,gy-20,'#ffd54f',null,4);
  // heat rays out: a share ε is absorbed by the blanket; half of that comes back down
  for(let i=0;i<nUp;i++){ const f=fin?0.5:((T*0.3+i/nUp)%1), x=330+((i*37)%240), esc=(i/nUp)>=r.e;
    c.strokeStyle=esc?'#ff7043':'#ef5350'; c.lineWidth=2.5; c.beginPath();
    if(esc||f<0.5){ const yb=gy-10-(esc?f*(gy-20):f*2*(gy-10-ly)); for(let k=0;k<=6;k++){ const yy=yb+k*5; c.lineTo(x+Math.sin(k+T*8)*4,yy); } }
    else { const yb=ly+(f-0.5)*2*(gy-10-ly); for(let k=0;k<=6;k++){ const yy=yb-k*5; c.lineTo(x-20+Math.sin(k+T*8)*4,yy); } }
    c.stroke(); }
  arrow(c,440,gy-20,440,ly+40,THEME.force,null,4); arrow(c,560,ly-30,560,40,'#ff7043',null,4); arrow(c,500,ly+30,500,gy-30,'#ef9a9a',null,3);
  label(c,tx('c.in',{I:fmt(r.I)}),170,ly+60,'#ffd54f',13);
  label(c,tx('c.up',{U:fmt(r.U,0)}),420,gy-60,THEME.force,13);
  label(c,tx('c.back',{B:fmt(r.B,0)}),440,ly+64,'#ef9a9a',13);
  label(c,tx('c.space',{I:fmt(r.I)}),470,24,'#ff7043',13);
  label(c,tx('c.ex.'+id),300,gy+60,THEME.ink,15);
  // right: formula with numbers, thermometer, and the example's own panel
  readout(c,['σT⁴ = 2I ÷ (2 − ε)','= 2 × '+fmt(r.I)+' ÷ '+fmt(2-r.e,2)+' = '+fmt(r.U,0)+' W/m²','T = '+fmt(r.T,1)+' °C'],616,12);
  const tx0=650, ty0=120, th=300, tmin=-110, tmax=110, fill=fin?1:clamp((t%6)/2,0,1);
  const yT=v=>ty0+th-(clamp(v,tmin,tmax)-tmin)/(tmax-tmin)*th;
  c.fillStyle=THEME.panel; rr(c,610,112,120,334,12); c.fill();
  c.fillStyle='#eceff1'; rr(c,tx0-8,ty0,16,th,8); c.fill(); c.fillStyle='#e53935'; c.beginPath(); c.arc(tx0,ty0+th+10,14,0,7); c.fill();
  const tNow=r.T0+(r.T-r.T0)*fill; c.fillRect(tx0-5,yT(tNow),10,ty0+th-yT(tNow)+4);
  c.font='700 11px '+CF; c.textAlign='left'; c.fillStyle=THEME.muted; [-100,-50,0,50,100].forEach(v=>{ c.fillRect(tx0+9,yT(v),6,2); c.fillText(fmt(v),tx0+18,yT(v)+4); });
  c.strokeStyle=THEME.vel; c.setLineDash([4,4]); c.beginPath(); c.moveTo(tx0-12,yT(r.T0)); c.lineTo(tx0+50,yT(r.T0)); c.stroke(); c.setLineDash([]);
  label(c,fmt(r.T,1)+' °C',670,ty0+th+40,THEME.force,15);
  c.fillStyle=THEME.panel; rr(c,740,112,212,334,12); c.fill();
  c.textAlign='center'; c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(tx('c.p.'+id),846,132,200);
  if(id==='co2'){ // measured CO₂ in the air (annual means; earlier years from ice cores)
    const gx=760, gw=180, gyy=150, gh=230, X=y=>gx+(y-1850)/(2024-1850)*gw, Y=v=>gyy+gh-(v-260)/(440-260)*gh, n=fin?CO2.length:clamp(Math.floor((t%8)/0.5)+2,2,CO2.length);
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=280;v<=420;v+=40){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='left'; c.fillText(String(v),gx-2,Y(v)-3); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); CO2.slice(0,n).forEach(([y,v],i)=>i?c.lineTo(X(y),Y(v)):c.moveTo(X(y),Y(v))); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='center'; [1850,1950,2024].forEach(y=>c.fillText(String(y),X(y),gyy+gh+14));
    c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.fillText(tx('c.ppm'),846,gyy+gh+34,200); }
  else { const rows=id==='car'?[['c.out',r.T0],['c.in2',r.T]]:id==='glass'?[['c.out',r.T0],['c.in2',r.T]]:[['c.none',r.T0],['c.now',r.T]];
    const mn=-30, mx=Math.max(40,r.T+10), bw=v=>Math.max(4,170*(clamp(v,mn,mx)-mn)/(mx-mn));
    rows.forEach(([k,v],i)=>{ const y=170+i*80; c.textAlign='left'; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx(k),756,y,180);
      c.fillStyle=i?THEME.force:THEME.vel; rr(c,756,y+10,bw(v)*fill+4,22,6); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(fmt(v,1)+' °C',762,y+50,170); });
    c.textAlign='center'; c.fillStyle=THEME.good; c.font='800 13px '+CF; c.fillText(tx('c.diff',{d:fmt(r.dT,1)}),846,360,196);
    if(id==='ice'){ c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(tx('c.icenote'),846,392,196); }
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(tx('c.model'),846,424,196); }
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{I:fmt(r.I),e:fmt(r.e,2)}),steps:[`U = 2 × ${fmt(r.I)} ÷ (2 − ${fmt(r.e,2)}) = ${fmt(r.U,0)} W/m²`,`B = U − I = ${fmt(r.U,0)} − ${fmt(r.I)} = ${fmt(r.B,0)} W/m²`,`T = ⁴√(${fmt(r.U,0)} ÷ 5.67×10⁻⁸) − 273 = ${fmt(r.T,1)} °C`],ans:tx('a1',{U:fmt(r.U,0),B:fmt(r.B,0),T:fmt(r.T,1)})};
  const I2=pick([120,180,240,300]), e2=pick([0.5,0.8]), U2=2*I2/(2-e2);
  const q2={q:tx('q2',{I:I2,e:fmt(e2)}),steps:[`U = 2 × ${I2} ÷ (2 − ${fmt(e2)}) = ${fmt(2*I2)} ÷ ${fmt(2-e2)} = ${fmt(U2)} W/m²`,`B = ${fmt(U2)} − ${I2} = ${fmt(U2-I2)} W/m²`],ans:tx('a2',{U:fmt(U2),B:fmt(U2-I2)})};
  const d3=pick([[1960,317],[1980,339],[1990,354],[2000,370]]), y3=2020, v3=414, rise=v3-d3[1], per=rise/(y3-d3[0]);
  const q3={q:tx('q3',{y1:d3[0],a:d3[1],y2:y3,b:v3}),steps:[tx('s3a',{b:v3,a:d3[1],d:rise}),tx('s3b',{d:rise,n:y3-d3[0],r:fmt(per,1)})],ans:tx('a3',{d:rise,r:fmt(per,1)})};
  const L4=pick([3000,4000,5000]), r4=pick([10,15,20,25]), n4=pick([20,30,40]);
  const q4={q:tx('q4',{L:L4,r:r4,n:n4}),steps:[`${r4} × ${n4} = ${r4*n4} m`,`${L4} − ${r4*n4} = ${L4-r4*n4} m`],ans:tx('a4',{x:r4*n4,L:L4-r4*n4})};
  const S5=pick([200,250,300,340]), A5=pick([10,50,100,500]), d5=S5*0.54;
  const q5={q:tx('q5',{S:S5,A:A5}),steps:[`${S5} × (0.60 − 0.06) = ${S5} × 0.54 = ${fmt(d5,1)} W/m²`,`${fmt(d5,1)} × ${A5} = ${fmt(d5*A5,0)} W`],ans:tx('a5',{d:fmt(d5,1),P:fmt(d5*A5,0)})};
  const C6=pick([420,560,700,840,1120]), x6=C6/280, l6=Math.log2(x6);
  const q6={q:tx('q6',{C:C6}),steps:[`${C6} ÷ 280 = ${fmt(x6,2)}`,`log₂ ${fmt(x6,2)} = ${fmt(l6,2)}`,`ΔT = 3 × ${fmt(l6,2)} = ${fmt(3*l6,1)} °C`],ans:'ΔT ≈ '+fmt(3*l6,1)+' °C'};
  return [cur,q2,q3,q4,q5,q6];
},
// "400 W/m²" → I; "absorbs 90 %" or "ε = 0.9" → ε
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
  nums.forEach(n=>{ if(n.kind==='used') return; const a=aft(n);
    if(/^w\s*\/|^w\b|^वाट|^వాట్|^வாட்|^ವ್ಯಾಟ್/.test(a)){ setP('I',n.v); n.kind='used'; return; }
    if(a[0]==='%'){ setP('e',n.v/100); n.kind='used'; return; }
    if(/^(ppm|पीपीएम|పీపీఎం|பிபிஎம்|ಪಿಪಿಎಂ)/.test(a)){ setP('C',n.v); n.kind='used'; return; }
    if(!n.kind&&n.v>=0&&n.v<=1){ setP('e',n.v); n.kind='used'; } }); },
tests:[
  ["en","greenhouse effect in a car parked in the sun: 400 W/m² of sunlight, the glass absorbs 90 % of the heat rays","car",{"I":400,"e":0.9}],
  ["en","greenhouse effect in a glasshouse farm: 300 W/m² sunlight, glass absorbs 85 %","glass",{"I":300,"e":0.85}],
  ["en","rising co2 graph and the greenhouse effect: earth absorbs 240 W/m², greenhouse gases absorb 78 %","co2",{"I":240,"e":0.78}],
  ["en","global warming and melting glaciers: 240 W/m², blanket absorbs 80 %","ice",{"I":240,"e":0.8}],
  ["es","efecto invernadero en un coche al sol: 400 W/m², el vidrio absorbe el 90 %","car",{"I":400,"e":0.9}],
  ["hi","हरितगृह प्रभाव, बढ़ती कार्बन डाइऑक्साइड का ग्राफ़: 240 W/m², गैसें 78 % सोखती हैं","co2",{"I":240,"e":0.78}],
  ["te","హరితగృహ ప్రభావం, గాజు గది వ్యవసాయం: 300 W/m², గాజు 85 % పీల్చుకుంటుంది","glass",{"I":300,"e":0.85}],
  ["ta","புவி வெப்பமயமாதல், உருகும் பனியாறுகள்: 240 W/m², போர்வை 80 % உறிஞ்சுகிறது","ice",{"I":240,"e":0.8}],
  ["kn","ಹಸಿರುಮನೆ ಪರಿಣಾಮ, ಬಿಸಿಲಿನಲ್ಲಿ ನಿಂತ ಕಾರು: 400 W/m², ಗಾಜು 90 % ಹೀರುತ್ತದೆ","car",{"I":400,"e":0.9}],
  ["en","ice-albedo feedback in global warming: blanket absorbs 80 %","albedo",{"e":0.8}],
  ["en","climate projection: if co2 reaches 600 ppm by 2100, how much warming?","project",{"C":600}],
  ["es","retroalimentación hielo-albedo en el calentamiento global","albedo",{}],
  ["es","proyección climática: si el co2 llega a 800 ppm en 2100, ¿cuánto calentamiento?","project",{"C":800}],
  ["hi","वैश्विक तापन में हिम-एल्बिडो प्रतिपुष्टि","albedo",{}],
  ["hi","जलवायु प्रक्षेपण: 2100 तक co2 560 पीपीएम हो तो कितना तापन?","project",{"C":560}],
  ["te","భూతాపంలో మంచు-ఆల్బిడో పునఃప్రభావం","albedo",{}],
  ["te","వాతావరణ అంచనా: 2100 నాటికి co2 700 పీపీఎం అయితే ఎంత వేడెక్కుతుంది?","project",{"C":700}],
  ["ta","புவி வெப்பமயமாதலில் பனி-ஆல்பிடோ பின்னூட்டம்","albedo",{}],
  ["ta","காலநிலை முன்கணிப்பு: 2100 இல் co2 900 பிபிஎம் ஆனால் எவ்வளவு வெப்பமாகும்?","project",{"C":900}],
  ["kn","ಜಾಗತಿಕ ತಾಪಮಾನದಲ್ಲಿ ಹಿಮ-ಆಲ್ಬೆಡೊ ಪ್ರತಿಪುಷ್ಟಿ","albedo",{}],
  ["kn","ಹವಾಮಾನ ಮುನ್ನೋಟ: 2100ರ ವೇಳೆಗೆ co2 1000 ಪಿಪಿಎಂ ಆದರೆ ಎಷ್ಟು ತಾಪ ಏರಿಕೆ?","project",{"C":1000}]
],
i18n:{
 en:{
  "name":"Greenhouse Effect & Climate Change",
  "fsub":"I = sunlight absorbed by the surface, ε = share of the surface's heat rays the blanket absorbs, σ = 5.67×10⁻⁸ W/m²K⁴, T in kelvin",
  "idea":"Sunlight passes through the air (or glass) and warms the surface. The warm surface gives out invisible heat rays (infrared). Greenhouse gases such as water vapour, carbon dioxide and methane absorb some of these rays and send part back down, so the surface must get warmer to give the same energy back to space.",
  "p.I":"sunlight absorbed I","p.e":"blanket absorbs ε",
  "ex.car":"🚗 Car parked in the sun","ex.glass":"🌱 Glasshouse farming","ex.co2":"📈 Rising CO₂ in the air","ex.ice":"🧊 Melting glaciers",
  "v.U":"heat rays from the surface U","v.B":"sent back down B","v.T0":"temperature with no blanket","v.T":"surface temperature T","v.dT":"warming by the blanket",
  "t1":"The surface absorbs {I} W/m² of sunlight. The blanket absorbs {e} % of the heat rays and sends {B} W/m² back down, so the surface gives out {U} W/m² and warms to {T} °C, {d} °C more than with no blanket.",
  "t2":"Why: sunlight is mostly visible light, which passes through easily. The warm surface gives out infrared, and greenhouse gases absorb infrared. Space still receives the same energy as the sunlight absorbed; the balance is reached at a warmer surface.",
  "t3.car":"Glass lets sunlight in but blocks most of the heat rays and the warm air from leaving. A closed car in strong sun can pass 50 °C inside within an hour: never leave a child or a pet in a parked car.",
  "t3.glass":"Farmers use glass or plastic houses to keep plants warm in cool weather and grow seedlings and vegetables early. Vents and shade nets stop them from overheating.",
  "t3.co2":"Measurements show CO₂ in the air rose from about 285 ppm in 1850 to about 420 ppm today, mainly from burning coal, oil and gas and from clearing forests. More CO₂ makes the blanket absorb a little more.",
  "t3.ice":"Earth's average surface has warmed by about 1.2 °C since the 1800s. Most mountain glaciers are shrinking, which changes how much meltwater rivers carry, and melting land ice raises the sea level.",
  "t4.car":"Ask: move ε from 0.9 to 0 (windows open, no glass). How much cooler does the model get? What else cools a real car?",
  "t4.glass":"Ask: why do glasshouse farms open vents on hot days? Which slider do the vents change?",
  "t4.co2":"Ask: set ε = 0. Would Earth be habitable at that temperature? So is the greenhouse effect itself good or bad? What matters is how much it changes.",
  "t4.ice":"Ask: move ε from 0.78 to 0.80. How much does the surface warm? Why can a small change in the blanket matter for ice?",
  "q1":"On the board: the surface absorbs {I} W/m² and the blanket absorbs a share ε = {e} of the heat rays. Find U, the back-radiation B and the surface temperature.",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"A surface absorbs {I} W/m² of sunlight and its blanket absorbs a share ε = {e}. Find the heat rays given out by the surface U = 2I ÷ (2 − ε) and the back-radiation B = U − I.",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"CO₂ in the air was {a} ppm in {y1} and {b} ppm in {y2}. Find the rise and the average rise per year.",
  "s3a":"rise = {b} − {a} = {d} ppm",
  "s3b":"per year = {d} ÷ {n} ≈ {r} ppm",
  "a3":"{d} ppm, about {r} ppm a year",
  "q4":"A glacier is {L} m long and its end retreats {r} m a year. How far will it retreat in {n} years, and how long will it be then (if the rate stays the same)?",
  "a4":"{x} m; {L} m long",
  "c.glass":"glass: lets light in, holds heat","c.gas":"greenhouse gases: the blanket","c.in":"sunlight in {I} W/m²","c.up":"heat rays up {U} W/m²","c.back":"back down {B} W/m²","c.space":"out to space {I} W/m²",
  "c.ex.car":"closed car in the sun","c.ex.glass":"glasshouse with seedlings","c.ex.co2":"Earth's surface and air","c.ex.ice":"a mountain glacier",
  "c.p.car":"temperature","c.p.glass":"temperature","c.p.co2":"CO₂ in the air","c.p.ice":"temperature",
  "c.out":"no glass","c.in2":"behind glass","c.none":"no blanket","c.now":"with blanket","c.diff":"+{d} °C from the blanket","c.icenote":"warmer: the ice shrinks","c.ppm":"CO₂ (ppm) by year","c.model":"simple model: radiation only",
  "p.C":"CO₂ in 2100 (ppm)",
  "ex.albedo":"🧊 Ice-albedo feedback",
  "ex.project":"🔮 CO₂ scenario → future warming",
  "v.dnf":"warming without feedback",
  "v.dfb":"warming with ice feedback",
  "v.ice":"ice cover",
  "v.Ia":"sunlight absorbed after feedback",
  "v.ratio":"CO₂ compared with 1850 (280 ppm)",
  "v.dC":"long-term warming from CO₂",
  "v.now":"same formula for today (424 ppm)",
  "v.sc":"scenario",
  "c.low":"low emissions",
  "c.mid":"middle",
  "c.high":"very high emissions",
  "t1a":"With the blanket at ε = {e} the surface warms by {n} °C on its own. Warmer means less ice: ice cover falls from {i0} % to {i1} %, the darker ocean absorbs more sunlight, and the total change becomes {f} °C. The feedback roughly doubles the change in this simple model.",
  "t3.albedo":"Ice and snow reflect most sunlight (albedo about 0.6 to 0.9); open ocean reflects only about 0.06. When ice melts, the surface darkens, absorbs more and warms further: a positive feedback. The Arctic is warming about three to four times faster than the world average partly for this reason. Water vapour is another positive feedback: warmer air holds about 7 % more water vapour per °C, and water vapour is a greenhouse gas.",
  "t4.albedo":"Ask: move ε down instead. Does the loop also make cooling bigger? (Yes: more ice reflects more sunlight. This helped ice ages grow.) Which other feedbacks could push the other way?",
  "t1p":"If CO₂ reaches {C} ppm, that is {x} times the 1850 level, and the long-term warming from CO₂ alone is about {d} °C ({s}).",
  "t2p":"How the formula works: each doubling of CO₂ adds roughly the same warming, about 3 °C once the climate settles (IPCC best estimate; likely 2.5 to 4 °C). That is why it uses a logarithm.",
  "t3.project":"IPCC scenarios for 2081–2100, compared with 1850–1900: very low emissions about 1.4 °C, low about 1.8 °C, middle about 2.7 °C, very high about 4.4 °C. The future amount depends mostly on how much CO₂ people emit; scientists compare scenarios rather than predict one future.",
  "t4.project":"Ask: today's 424 ppm gives about 1.7 °C in the formula, but the measured warming is about 1.2 °C. Why the gap? (Oceans take decades to warm, and tiny particles in polluted air reflect some sunlight.)",
  "q5":"Sea ice reflects 60 % of sunlight and open ocean reflects 6 %. Sunlight of {S} W/m² falls on {A} m² of ice that melts into open water. How much more power does each square metre absorb, and how much does the whole patch absorb?",
  "a5":"{d} W/m² more; {P} W for the patch",
  "q6":"Using ΔT ≈ 3 °C × log₂(C ÷ 280), find the long-term warming if CO₂ settles at {C} ppm.",
  "c.ice":"sea ice: reflects",
  "c.ocean":"open ocean: absorbs",
  "c.icepc":"ice cover {f} %",
  "c.l1":"warmer",
  "c.l2":"ice melts",
  "c.l3":"darker surface",
  "c.l4":"absorbs more sunlight",
  "c.l1c":"cooler",
  "c.l2c":"ice grows",
  "c.l3c":"brighter surface",
  "c.l4c":"reflects more sunlight",
  "c.loop":"feedback loop",
  "c.nofb":"blanket alone",
  "c.fb":"with the ice feedback",
  "c.model2":"simplified model: ice and sunlight only",
  "c.hist":"measured",
  "c.scen":"scenario: {C} ppm in 2100",
  "c.co2ax":"CO₂ in the air (ppm)",
  "c.sccap":"marks on the right: IPCC scenarios (rounded)",
  "c.goal15":"1.5 °C goal",
  "c.goal2":"2 °C limit",
  "c.today":"formula at today's CO₂",
  "c.eq":"long-term, CO₂ only",
  "sw.p1":"Suppose carbon dioxide (CO₂) in the air reaches {C} ppm by 2100 (ppm: parts per million, how many CO₂ bits in every million bits of air). In 1850 it was 280 ppm.",
  "sw.p2":"More CO₂ makes Earth's heat <b>blanket</b> thicker. Each time CO₂ <b>doubles</b>, the planet slowly warms by about 3 °C.",
  "sw.p0":"{C} ÷ 280 = 1: no extra CO₂, so <b>no extra warming</b>.",
  "sw.pW":"{C} ÷ 280 = {x}, which is {k} doublings. Warming ≈ 3 × {k} ≈ <b>+{dC} °C</b> in the long run, from CO₂ alone.",
  "sw.p4":"Compare: the 1.5 °C goal and the 2 °C limit. This is a \"{sc}\" path; the future depends on how much CO₂ people emit.",
  "sw.pTry":"Try it: move the CO₂ slider and watch the red bar on the thermometer pass the 1.5 °C and 2 °C lines.",
  "sw.a1":"Sea ice covers {f0} % of this model planet. The heat blanket (greenhouse gases) holds back {ep} % of the heat rays.",
  "sw.a2":"White ice <b>reflects</b> sunlight; dark ocean <b>absorbs</b> it. Warming melts ice, the darker sea absorbs more, and that warms it more: a <b>feedback loop</b>.",
  "sw.a0":"The blanket is at the normal 0.78 level, so there is no change and the ice stays at {f0} %.",
  "sw.aChg":"The blanket alone changes the temperature by {s}{dnf} °C. Then ice cover goes from {f0} % to {f1} %, and the total becomes <b>{s2}{dfb} °C</b>.",
  "sw.a4Up":"So the loop makes the change bigger.",
  "sw.a4Dn":"So the loop makes the change bigger the other way too: more ice, more cooling.",
  "sw.aTry":"Try it: move the blanket slider up and down, and compare the two bars at the bottom right.",
  "sw.ex.car":"A car is parked in strong sun.",
  "sw.ex.glass":"A glasshouse farm grows seedlings in cool weather.",
  "sw.ex.co2":"Sunlight warms the whole Earth.",
  "sw.ex.ice":"Sunlight warms Earth, and mountain glaciers are melting.",
  "sw.gGlass":"The ground absorbs {I} W/m² of sunlight (W/m²: watts, power, on each square metre). The glass holds back {ep} % of the heat rays.",
  "sw.gAir":"The ground absorbs {I} W/m² of sunlight (W/m²: watts, power, on each square metre). The air holds back {ep} % of the heat rays.",
  "sw.raysGlass":"Sunlight passes in easily. The warm ground sends out invisible <b>heat rays</b>, but the glass catches some and send part back down, like a <b>blanket</b>.",
  "sw.raysAir":"Sunlight passes in easily. The warm ground sends out invisible <b>heat rays</b>, but greenhouse gases like CO₂ and water vapour catch some and send part back down, like a <b>blanket</b>.",
  "sw.noBlanket":"With 0 % held back there is no blanket: heat rays = sunlight = {I} W/m², and the ground stays at <b>{T} °C</b>.",
  "sw.blanket":"Heat rays from the ground = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², and {B} W/m² come back down. With no blanket it would be {T0} °C; now it is <b>{T} °C</b>, {d} °C warmer.",
  "sw.end.car":"Safety: a closed car can pass 50 °C inside within an hour. Never leave a child or a pet in a parked car.",
  "sw.end.glass":"That warmth helps plants grow early. On hot days farmers open vents so the glasshouse does not overheat.",
  "sw.end.co2":"CO₂ has risen from about 285 ppm in 1850 to about 420 ppm today, mostly from burning coal, oil and gas. A thicker blanket means a warmer Earth.",
  "sw.end.ice":"Earth has warmed about 1.2 °C since the 1800s. Most mountain glaciers are shrinking, and melting land ice raises the sea.",
  "sw.try":"Try it: move the \"blanket absorbs\" slider to 0 and watch the temperature drop."
 },
 es:{
  "name":"Efecto invernadero y cambio climático",
  "fsub":"I = luz solar absorbida por la superficie, ε = parte de los rayos de calor de la superficie que absorbe la capa, σ = 5,67×10⁻⁸ W/m²K⁴, T en kelvin",
  "idea":"La luz del Sol atraviesa el aire (o el vidrio) y calienta la superficie. La superficie caliente emite rayos de calor invisibles (infrarrojos). Los gases de efecto invernadero, como el vapor de agua, el dióxido de carbono y el metano, absorben parte de esos rayos y devuelven una parte hacia abajo, así que la superficie tiene que calentarse más para devolver la misma energía al espacio.",
  "p.I":"luz solar absorbida I","p.e":"la capa absorbe ε",
  "ex.car":"🚗 Coche aparcado al sol","ex.glass":"🌱 Cultivo en invernadero de vidrio","ex.co2":"📈 Aumento del CO₂ en el aire","ex.ice":"🧊 Glaciares que se derriten",
  "v.U":"rayos de calor de la superficie U","v.B":"devuelto hacia abajo B","v.T0":"temperatura sin capa","v.T":"temperatura de la superficie T","v.dT":"calentamiento por la capa",
  "t1":"La superficie absorbe {I} W/m² de luz solar. La capa absorbe el {e} % de los rayos de calor y devuelve {B} W/m² hacia abajo, así que la superficie emite {U} W/m² y se calienta hasta {T} °C, {d} °C más que sin capa.",
  "t2":"Por qué: la luz solar es sobre todo luz visible, que pasa con facilidad. La superficie caliente emite infrarrojo, y los gases de efecto invernadero absorben el infrarrojo. Al espacio sigue llegando la misma energía que la luz absorbida; el equilibrio se alcanza con una superficie más caliente.",
  "t3.car":"El vidrio deja pasar la luz solar pero frena la salida de la mayoría de los rayos de calor y del aire caliente. Un coche cerrado a pleno sol puede superar 50 °C por dentro en una hora: nunca dejes a un niño ni a una mascota en un coche aparcado.",
  "t3.glass":"Los agricultores usan casas de vidrio o plástico para mantener las plantas calientes cuando hace fresco y adelantar plántulas y verduras. Las ventanas y las mallas de sombra evitan que se recalienten.",
  "t3.co2":"Las mediciones muestran que el CO₂ del aire subió de unos 285 ppm en 1850 a unos 420 ppm hoy, sobre todo por quemar carbón, petróleo y gas y por talar bosques. Más CO₂ hace que la capa absorba un poco más.",
  "t3.ice":"La superficie de la Tierra se ha calentado en promedio unos 1,2 °C desde el siglo XIX. La mayoría de los glaciares de montaña se están reduciendo, lo que cambia el agua de deshielo que llevan los ríos, y el hielo terrestre que se funde hace subir el nivel del mar.",
  "t4.car":"Pregunta: mueve ε de 0,9 a 0 (ventanillas abiertas, sin vidrio). ¿Cuánto se enfría el modelo? ¿Qué más enfría un coche real?",
  "t4.glass":"Pregunta: ¿por qué los invernaderos abren las ventanas en días de calor? ¿Qué control cambian las ventanas?",
  "t4.co2":"Pregunta: pon ε = 0. ¿Se podría vivir en la Tierra a esa temperatura? Entonces, ¿el efecto invernadero en sí es bueno o malo? Lo que importa es cuánto cambia.",
  "t4.ice":"Pregunta: mueve ε de 0,78 a 0,80. ¿Cuánto se calienta la superficie? ¿Por qué un pequeño cambio en la capa puede importar para el hielo?",
  "q1":"En la pizarra: la superficie absorbe {I} W/m² y la capa absorbe una parte ε = {e} de los rayos de calor. Halla U, la radiación devuelta B y la temperatura de la superficie.",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"Una superficie absorbe {I} W/m² de luz solar y su capa absorbe una parte ε = {e}. Halla los rayos de calor que emite la superficie U = 2I ÷ (2 − ε) y la radiación devuelta B = U − I.",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"El CO₂ del aire era de {a} ppm en {y1} y de {b} ppm en {y2}. Halla el aumento y el aumento medio por año.",
  "s3a":"aumento = {b} − {a} = {d} ppm",
  "s3b":"por año = {d} ÷ {n} ≈ {r} ppm",
  "a3":"{d} ppm, unos {r} ppm al año",
  "q4":"Un glaciar mide {L} m de largo y su frente retrocede {r} m al año. ¿Cuánto retrocederá en {n} años y cuánto medirá entonces (si el ritmo no cambia)?",
  "a4":"{x} m; medirá {L} m",
  "c.glass":"vidrio: deja entrar luz, retiene calor","c.gas":"gases de efecto invernadero: la capa","c.in":"luz solar {I} W/m²","c.up":"calor hacia arriba {U} W/m²","c.back":"devuelto {B} W/m²","c.space":"al espacio {I} W/m²",
  "c.ex.car":"coche cerrado al sol","c.ex.glass":"invernadero con plántulas","c.ex.co2":"superficie y aire de la Tierra","c.ex.ice":"un glaciar de montaña",
  "c.p.car":"temperatura","c.p.glass":"temperatura","c.p.co2":"CO₂ en el aire","c.p.ice":"temperatura",
  "c.out":"sin vidrio","c.in2":"tras el vidrio","c.none":"sin capa","c.now":"con capa","c.diff":"+{d} °C por la capa","c.icenote":"más calor: el hielo se reduce","c.ppm":"CO₂ (ppm) por año","c.model":"modelo simple: solo radiación",
  "p.C":"CO₂ en 2100 (ppm)",
  "ex.albedo":"🧊 Retroalimentación hielo-albedo",
  "ex.project":"🔮 Escenario de CO₂ → calentamiento futuro",
  "v.dnf":"calentamiento sin retroalimentación",
  "v.dfb":"calentamiento con retroalimentación del hielo",
  "v.ice":"cobertura de hielo",
  "v.Ia":"luz solar absorbida tras la retroalimentación",
  "v.ratio":"CO₂ comparado con 1850 (280 ppm)",
  "v.dC":"calentamiento a largo plazo por CO₂",
  "v.now":"misma fórmula hoy (424 ppm)",
  "v.sc":"escenario",
  "c.low":"emisiones bajas",
  "c.mid":"intermedio",
  "c.high":"emisiones muy altas",
  "t1a":"Con la capa en ε = {e}, la superficie se calienta {n} °C por sí sola. Más calor significa menos hielo: la cobertura baja de {i0} % a {i1} %, el océano oscuro absorbe más luz y el cambio total llega a {f} °C. En este modelo sencillo la retroalimentación casi duplica el cambio.",
  "t3.albedo":"El hielo y la nieve reflejan la mayor parte de la luz (albedo de 0,6 a 0,9); el océano abierto solo unos 0,06. Al fundirse el hielo la superficie se oscurece, absorbe más y se calienta más: una retroalimentación positiva. El Ártico se calienta unas tres o cuatro veces más rápido que la media mundial en parte por esto. El vapor de agua es otra retroalimentación positiva: el aire más cálido retiene un 7 % más de vapor por cada °C, y el vapor de agua es un gas de efecto invernadero.",
  "t4.albedo":"Pregunta: baja ε. ¿El bucle también agranda el enfriamiento? (Sí: más hielo refleja más luz; así crecieron las glaciaciones.) ¿Qué otras retroalimentaciones podrían actuar en sentido contrario?",
  "t1p":"Si el CO₂ llega a {C} ppm, es {x} veces el nivel de 1850, y el calentamiento a largo plazo solo por CO₂ es de unos {d} °C ({s}).",
  "t2p":"Cómo funciona la fórmula: cada duplicación del CO₂ añade más o menos el mismo calentamiento, unos 3 °C cuando el clima se estabiliza (mejor estimación del IPCC; probable entre 2,5 y 4 °C). Por eso usa un logaritmo.",
  "t3.project":"Escenarios del IPCC para 2081–2100 respecto a 1850–1900: emisiones muy bajas unos 1,4 °C, bajas unos 1,8 °C, intermedias unos 2,7 °C, muy altas unos 4,4 °C. La cantidad futura depende sobre todo de cuánto CO₂ se emita; los científicos comparan escenarios en vez de predecir un único futuro.",
  "t4.project":"Pregunta: los 424 ppm de hoy dan unos 1,7 °C en la fórmula, pero el calentamiento medido es de unos 1,2 °C. ¿Por qué la diferencia? (Los océanos tardan décadas en calentarse y las partículas del aire contaminado reflejan algo de luz.)",
  "q5":"El hielo marino refleja el 60 % de la luz solar y el océano abierto el 6 %. Una luz de {S} W/m² cae sobre {A} m² de hielo que se funde y queda agua abierta. ¿Cuánta potencia más absorbe cada metro cuadrado y cuánta toda la zona?",
  "a5":"{d} W/m² más; {P} W en la zona",
  "q6":"Con ΔT ≈ 3 °C × log₂(C ÷ 280), halla el calentamiento a largo plazo si el CO₂ se estabiliza en {C} ppm.",
  "c.ice":"hielo marino: refleja",
  "c.ocean":"océano abierto: absorbe",
  "c.icepc":"cobertura de hielo {f} %",
  "c.l1":"más calor",
  "c.l2":"el hielo se funde",
  "c.l3":"superficie más oscura",
  "c.l4":"absorbe más luz",
  "c.l1c":"más frío",
  "c.l2c":"crece el hielo",
  "c.l3c":"superficie más clara",
  "c.l4c":"refleja más luz",
  "c.loop":"bucle de retroalimentación",
  "c.nofb":"solo la capa",
  "c.fb":"con la retroalimentación del hielo",
  "c.model2":"modelo simplificado: solo hielo y luz solar",
  "c.hist":"medido",
  "c.scen":"escenario: {C} ppm en 2100",
  "c.co2ax":"CO₂ en el aire (ppm)",
  "c.sccap":"marcas a la derecha: escenarios del IPCC (redondeados)",
  "c.goal15":"meta de 1,5 °C",
  "c.goal2":"límite de 2 °C",
  "c.today":"fórmula con el CO₂ de hoy",
  "c.eq":"a largo plazo, solo CO₂",
  "sw.p1":"Supón que el dióxido de carbono (CO₂) del aire llega a {C} ppm en 2100 (ppm: partes por millón, cuántas partículas de CO₂ hay en cada millón de partículas de aire). En 1850 era 280 ppm.",
  "sw.p2":"Más CO₂ hace más gruesa la <b>capa</b> de calor de la Tierra. Cada vez que el CO₂ se <b>duplica</b>, el planeta se calienta poco a poco unos 3 °C.",
  "sw.p0":"{C} ÷ 280 = 1: no hay CO₂ extra, así que <b>no hay calentamiento extra</b>.",
  "sw.pW":"{C} ÷ 280 = {x}, que son {k} duplicaciones. Calentamiento ≈ 3 × {k} ≈ <b>+{dC} °C</b> a largo plazo, solo por el CO₂.",
  "sw.p4":"Compara con la meta de 1.5 °C y el límite de 2 °C. Este es un camino \"{sc}\"; el futuro depende de cuánto CO₂ emita la gente.",
  "sw.pTry":"Pruébalo: mueve el control del CO₂ y mira cómo la barra roja del termómetro pasa las líneas de 1.5 °C y 2 °C.",
  "sw.a1":"El hielo marino cubre el {f0} % de este planeta modelo. La capa de calor (gases de efecto invernadero) retiene el {ep} % de los rayos de calor.",
  "sw.a2":"El hielo blanco <b>refleja</b> la luz del sol; el océano oscuro la <b>absorbe</b>. El calentamiento derrite hielo, el mar más oscuro absorbe más y eso lo calienta más: un <b>bucle de realimentación</b>.",
  "sw.a0":"La capa está en el nivel normal de 0.78, así que no hay cambio y el hielo se queda en el {f0} %.",
  "sw.aChg":"La capa sola cambia la temperatura en {s}{dnf} °C. Luego el hielo pasa del {f0} % al {f1} %, y el total llega a <b>{s2}{dfb} °C</b>.",
  "sw.a4Up":"Así que el bucle hace más grande el cambio.",
  "sw.a4Dn":"Así que el bucle también agranda el cambio en sentido contrario: más hielo, más enfriamiento.",
  "sw.aTry":"Pruébalo: sube y baja el control de la capa, y compara las dos barras de abajo a la derecha.",
  "sw.ex.car":"Un coche está aparcado a pleno sol.",
  "sw.ex.glass":"Un invernadero cultiva plantones cuando hace fresco.",
  "sw.ex.co2":"La luz del sol calienta toda la Tierra.",
  "sw.ex.ice":"La luz del sol calienta la Tierra, y los glaciares de montaña se están derritiendo.",
  "sw.gGlass":"El suelo absorbe {I} W/m² de luz solar (W/m²: vatios, potencia, en cada metro cuadrado). El vidrio retiene el {ep} % de los rayos de calor.",
  "sw.gAir":"El suelo absorbe {I} W/m² de luz solar (W/m²: vatios, potencia, en cada metro cuadrado). El aire retiene el {ep} % de los rayos de calor.",
  "sw.raysGlass":"La luz del sol entra con facilidad. El suelo caliente envía <b>rayos de calor</b> invisibles, pero el vidrio atrapa algunos y devuelve una parte hacia abajo, como una <b>manta</b>.",
  "sw.raysAir":"La luz del sol entra con facilidad. El suelo caliente envía <b>rayos de calor</b> invisibles, pero los gases de efecto invernadero como el CO₂ y el vapor de agua atrapan algunos y devuelven una parte hacia abajo, como una <b>manta</b>.",
  "sw.noBlanket":"Con un 0 % retenido no hay capa: rayos de calor = luz solar = {I} W/m², y el suelo se queda a <b>{T} °C</b>.",
  "sw.blanket":"Rayos de calor del suelo = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², y {B} W/m² vuelven hacia abajo. Sin capa serían {T0} °C; ahora son <b>{T} °C</b>, {d} °C más.",
  "sw.end.car":"Seguridad: un coche cerrado puede pasar de 50 °C por dentro en una hora. Nunca dejes a un niño ni a una mascota en un coche aparcado.",
  "sw.end.glass":"Ese calor ayuda a que las plantas crezcan antes. Los días de calor los agricultores abren ventanas para que el invernadero no se recaliente.",
  "sw.end.co2":"El CO₂ ha subido de unos 285 ppm en 1850 a unos 420 ppm hoy, sobre todo por quemar carbón, petróleo y gas. Una capa más gruesa significa una Tierra más caliente.",
  "sw.end.ice":"La Tierra se ha calentado unos 1.2 °C desde el siglo XIX. La mayoría de los glaciares de montaña se encogen, y el hielo de tierra que se derrite sube el nivel del mar.",
  "sw.try":"Pruébalo: lleva el control \"la capa absorbe\" a 0 y mira cómo baja la temperatura."
 },
 hi:{
  "name":"हरितगृह प्रभाव और जलवायु परिवर्तन",
  "fsub":"I = सतह द्वारा सोखा सूर्य-प्रकाश, ε = सतह की ऊष्मा किरणों का वह भाग जो परत सोखती है, σ = 5.67×10⁻⁸ W/m²K⁴, T केल्विन में",
  "idea":"सूर्य का प्रकाश हवा (या काँच) से होकर सतह को गर्म करता है। गर्म सतह अदृश्य ऊष्मा किरणें (अवरक्त) छोड़ती है। जलवाष्प, कार्बन डाइऑक्साइड और मीथेन जैसी हरितगृह गैसें इनमें से कुछ किरणें सोखकर कुछ भाग वापस नीचे भेजती हैं, इसलिए अंतरिक्ष को उतनी ही ऊर्जा लौटाने के लिए सतह को अधिक गर्म होना पड़ता है।",
  "p.I":"सोखा गया सूर्य-प्रकाश I","p.e":"परत सोखती है ε",
  "ex.car":"🚗 धूप में खड़ी कार","ex.glass":"🌱 काँच-घर में खेती","ex.co2":"📈 हवा में बढ़ती CO₂","ex.ice":"🧊 पिघलते हिमनद",
  "v.U":"सतह की ऊष्मा किरणें U","v.B":"वापस नीचे B","v.T0":"बिना परत ताप","v.T":"सतह का ताप T","v.dT":"परत से तापवृद्धि",
  "t1":"सतह {I} W/m² सूर्य-प्रकाश सोखती है। परत ऊष्मा किरणों का {e} % सोखकर {B} W/m² वापस नीचे भेजती है, इसलिए सतह {U} W/m² छोड़ती है और {T} °C तक गर्म होती है, बिना परत की तुलना में {d} °C अधिक।",
  "t2":"क्यों: सूर्य-प्रकाश अधिकतर दृश्य प्रकाश है, जो आसानी से पार हो जाता है। गर्म सतह अवरक्त किरणें छोड़ती है, और हरितगृह गैसें अवरक्त सोखती हैं। अंतरिक्ष को अब भी उतनी ही ऊर्जा मिलती है जितना प्रकाश सोखा गया; संतुलन अधिक गर्म सतह पर बनता है।",
  "t3.car":"काँच सूर्य-प्रकाश अंदर आने देता है पर अधिकांश ऊष्मा किरणों और गर्म हवा को बाहर जाने से रोकता है। तेज़ धूप में बंद कार अंदर से एक घंटे में 50 °C से अधिक हो सकती है: खड़ी कार में कभी किसी बच्चे या पालतू जानवर को न छोड़ें।",
  "t3.glass":"किसान ठंडे मौसम में पौधों को गर्म रखने और पौध व सब्ज़ियाँ जल्दी उगाने के लिए काँच या प्लास्टिक के घर बनाते हैं। हवा के झरोखे और छाया जाल उन्हें ज़्यादा गर्म होने से रोकते हैं।",
  "t3.co2":"मापन बताते हैं कि हवा में CO₂ 1850 में लगभग 285 पीपीएम से बढ़कर आज लगभग 420 पीपीएम हो गई है, मुख्य रूप से कोयला, तेल और गैस जलाने तथा वन काटने से। अधिक CO₂ से परत थोड़ा अधिक सोखती है।",
  "t3.ice":"उन्नीसवीं सदी से पृथ्वी की औसत सतह लगभग 1.2 °C गर्म हुई है। अधिकतर पर्वतीय हिमनद सिकुड़ रहे हैं, जिससे नदियों में पिघले पानी की मात्रा बदलती है, और ज़मीन की पिघलती बर्फ़ समुद्र-तल बढ़ाती है।",
  "t4.car":"पूछिए: ε को 0.9 से 0 कीजिए (खिड़कियाँ खुली, काँच नहीं)। मॉडल कितना ठंडा होता है? असली कार को और क्या ठंडा करता है?",
  "t4.glass":"पूछिए: गर्म दिनों में काँच-घर के झरोखे क्यों खोले जाते हैं? झरोखे कौन-सा स्लाइडर बदलते हैं?",
  "t4.co2":"पूछिए: ε = 0 कीजिए। क्या उस ताप पर पृथ्वी पर जीवन संभव होगा? तो क्या हरितगृह प्रभाव अपने आप में अच्छा है या बुरा? मायने यह रखता है कि वह कितना बदलता है।",
  "t4.ice":"पूछिए: ε को 0.78 से 0.80 कीजिए। सतह कितनी गर्म होती है? परत में छोटा-सा बदलाव बर्फ़ के लिए क्यों मायने रख सकता है?",
  "q1":"बोर्ड पर: सतह {I} W/m² सोखती है और परत ऊष्मा किरणों का ε = {e} भाग सोखती है। U, वापसी विकिरण B और सतह का ताप ज्ञात कीजिए।",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"एक सतह {I} W/m² सूर्य-प्रकाश सोखती है और उसकी परत ε = {e} भाग सोखती है। सतह की ऊष्मा किरणें U = 2I ÷ (2 − ε) और वापसी विकिरण B = U − I ज्ञात कीजिए।",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"हवा में CO₂ {y1} में {a} पीपीएम और {y2} में {b} पीपीएम थी। वृद्धि और प्रति वर्ष औसत वृद्धि ज्ञात कीजिए।",
  "s3a":"वृद्धि = {b} − {a} = {d} पीपीएम",
  "s3b":"प्रति वर्ष = {d} ÷ {n} ≈ {r} पीपीएम",
  "a3":"{d} पीपीएम, लगभग {r} पीपीएम प्रति वर्ष",
  "q4":"एक हिमनद {L} m लंबा है और उसका सिरा हर वर्ष {r} m पीछे हटता है। {n} वर्षों में वह कितना पीछे हटेगा और तब उसकी लंबाई कितनी होगी (यदि दर वही रहे)?",
  "a4":"{x} m; लंबाई {L} m",
  "c.glass":"काँच: प्रकाश अंदर, ऊष्मा रुकी","c.gas":"हरितगृह गैसें: परत","c.in":"सूर्य-प्रकाश {I} W/m²","c.up":"ऊपर ऊष्मा {U} W/m²","c.back":"वापस नीचे {B} W/m²","c.space":"अंतरिक्ष को {I} W/m²",
  "c.ex.car":"धूप में बंद कार","c.ex.glass":"पौध वाला काँच-घर","c.ex.co2":"पृथ्वी की सतह और हवा","c.ex.ice":"एक पर्वतीय हिमनद",
  "c.p.car":"ताप","c.p.glass":"ताप","c.p.co2":"हवा में CO₂","c.p.ice":"ताप",
  "c.out":"बिना काँच","c.in2":"काँच के पीछे","c.none":"बिना परत","c.now":"परत के साथ","c.diff":"परत से +{d} °C","c.icenote":"अधिक गर्म: बर्फ़ घटती है","c.ppm":"वर्षवार CO₂ (पीपीएम)","c.model":"सरल मॉडल: केवल विकिरण",
  "p.C":"2100 में CO₂ (पीपीएम)",
  "ex.albedo":"🧊 हिम-एल्बिडो प्रतिपुष्टि",
  "ex.project":"🔮 CO₂ परिदृश्य → भविष्य का तापन",
  "v.dnf":"प्रतिपुष्टि के बिना तापन",
  "v.dfb":"हिम प्रतिपुष्टि के साथ तापन",
  "v.ice":"हिम आवरण",
  "v.Ia":"प्रतिपुष्टि के बाद सोखा गया सूर्य-प्रकाश",
  "v.ratio":"1850 (280 पीपीएम) की तुलना में CO₂",
  "v.dC":"CO₂ से दीर्घकालिक तापन",
  "v.now":"आज (424 पीपीएम) के लिए वही सूत्र",
  "v.sc":"परिदृश्य",
  "c.low":"कम उत्सर्जन",
  "c.mid":"मध्यम",
  "c.high":"बहुत अधिक उत्सर्जन",
  "t1a":"परत ε = {e} पर सतह अपने आप {n} °C गर्म होती है। अधिक गर्मी यानी कम बर्फ़: हिम आवरण {i0} % से {i1} % रह जाता है, गहरा समुद्र अधिक धूप सोखता है, और कुल बदलाव {f} °C हो जाता है। इस सरल प्रतिरूप में प्रतिपुष्टि बदलाव को लगभग दोगुना कर देती है।",
  "t3.albedo":"बर्फ़ और हिम अधिकतर धूप लौटा देते हैं (एल्बिडो लगभग 0.6 से 0.9); खुला समुद्र केवल लगभग 0.06। बर्फ़ पिघलने पर सतह गहरी होती है, अधिक सोखती है और और गर्म होती है: यह धनात्मक प्रतिपुष्टि है। आंशिक रूप से इसी कारण आर्कटिक विश्व औसत से लगभग तीन-चार गुना तेज़ी से गर्म हो रहा है। जलवाष्प एक और धनात्मक प्रतिपुष्टि है: गर्म हवा हर °C पर लगभग 7 % अधिक जलवाष्प रखती है, और जलवाष्प एक हरितगृह गैस है।",
  "t4.albedo":"पूछिए: ε घटाइए। क्या यह चक्र ठंडक को भी बढ़ाता है? (हाँ: अधिक बर्फ़ अधिक धूप लौटाती है; इससे हिमयुग बढ़े।) कौन-सी दूसरी प्रतिपुष्टियाँ उलटी दिशा में काम कर सकती हैं?",
  "t1p":"यदि CO₂ {C} पीपीएम तक पहुँचे, तो यह 1850 के स्तर का {x} गुना है, और केवल CO₂ से दीर्घकालिक तापन लगभग {d} °C है ({s})।",
  "t2p":"सूत्र कैसे काम करता है: CO₂ के हर दोगुना होने पर लगभग उतना ही तापन जुड़ता है, जलवायु स्थिर होने पर लगभग 3 °C (आईपीसीसी का सर्वोत्तम अनुमान; संभावित 2.5 से 4 °C)। इसीलिए इसमें लघुगणक है।",
  "t3.project":"1850–1900 की तुलना में 2081–2100 के लिए आईपीसीसी परिदृश्य: बहुत कम उत्सर्जन लगभग 1.4 °C, कम लगभग 1.8 °C, मध्यम लगभग 2.7 °C, बहुत अधिक लगभग 4.4 °C। भविष्य की मात्रा मुख्यतः इस पर निर्भर है कि लोग कितना CO₂ छोड़ते हैं; वैज्ञानिक एक भविष्य बताने के बजाय परिदृश्यों की तुलना करते हैं।",
  "t4.project":"पूछिए: आज के 424 पीपीएम पर सूत्र लगभग 1.7 °C देता है, पर मापा गया तापन लगभग 1.2 °C है। अंतर क्यों? (महासागरों को गर्म होने में दशकों लगते हैं, और प्रदूषित हवा के सूक्ष्म कण कुछ धूप लौटा देते हैं।)",
  "q5":"समुद्री बर्फ़ 60 % धूप लौटाती है और खुला समुद्र 6 %। {S} W/m² धूप {A} m² बर्फ़ पर पड़ती है जो पिघलकर खुला पानी बन जाती है। हर वर्ग मीटर कितनी अधिक शक्ति सोखता है, और पूरा क्षेत्र कितनी?",
  "a5":"{d} W/m² अधिक; पूरे क्षेत्र में {P} W",
  "q6":"ΔT ≈ 3 °C × log₂(C ÷ 280) से, यदि CO₂ {C} पीपीएम पर स्थिर हो तो दीर्घकालिक तापन ज्ञात कीजिए।",
  "c.ice":"समुद्री बर्फ़: लौटाती है",
  "c.ocean":"खुला समुद्र: सोखता है",
  "c.icepc":"हिम आवरण {f} %",
  "c.l1":"अधिक गर्म",
  "c.l2":"बर्फ़ पिघलती है",
  "c.l3":"गहरी सतह",
  "c.l4":"अधिक धूप सोखती है",
  "c.l1c":"अधिक ठंडा",
  "c.l2c":"बर्फ़ बढ़ती है",
  "c.l3c":"चमकीली सतह",
  "c.l4c":"अधिक धूप लौटाती है",
  "c.loop":"प्रतिपुष्टि चक्र",
  "c.nofb":"केवल परत",
  "c.fb":"हिम प्रतिपुष्टि के साथ",
  "c.model2":"सरल प्रतिरूप: केवल बर्फ़ और धूप",
  "c.hist":"मापा गया",
  "c.scen":"परिदृश्य: 2100 में {C} पीपीएम",
  "c.co2ax":"हवा में CO₂ (पीपीएम)",
  "c.sccap":"दाईं ओर के चिह्न: आईपीसीसी परिदृश्य (पूर्णांकित)",
  "c.goal15":"1.5 °C लक्ष्य",
  "c.goal2":"2 °C सीमा",
  "c.today":"आज के CO₂ पर सूत्र",
  "c.eq":"दीर्घकालिक, केवल CO₂",
  "sw.p1":"मान लीजिए 2100 तक हवा में कार्बन डाइऑक्साइड (CO₂) {C} ppm हो जाती है (ppm: दस लाख में भाग, यानी हवा के हर दस लाख कणों में CO₂ के कितने कण)। 1850 में यह 280 ppm थी।",
  "sw.p2":"ज़्यादा CO₂ धरती की गर्मी की <b>परत</b> को मोटा करती है। हर बार CO₂ <b>दोगुनी</b> होने पर ग्रह धीरे-धीरे लगभग 3 °C गर्म होता है।",
  "sw.p0":"{C} ÷ 280 = 1: कोई अतिरिक्त CO₂ नहीं, इसलिए <b>कोई अतिरिक्त गर्मी नहीं</b>।",
  "sw.pW":"{C} ÷ 280 = {x}, यानी {k} बार दोगुना। गर्मी ≈ 3 × {k} ≈ लंबे समय में <b>+{dC} °C</b>, सिर्फ़ CO₂ से।",
  "sw.p4":"तुलना कीजिए: 1.5 °C का लक्ष्य और 2 °C की सीमा। यह \"{sc}\" वाला रास्ता है; भविष्य इस पर निर्भर है कि लोग कितनी CO₂ छोड़ते हैं।",
  "sw.pTry":"करके देखिए: CO₂ वाला स्लाइडर खिसकाइए और थर्मामीटर की लाल पट्टी को 1.5 °C और 2 °C की रेखाएँ पार करते देखिए।",
  "sw.a1":"इस मॉडल ग्रह का {f0} % हिस्सा समुद्री बर्फ़ से ढका है। गर्मी की परत (हरितगृह गैसें) {ep} % ऊष्मा किरणों को रोकती है।",
  "sw.a2":"सफ़ेद बर्फ़ धूप को <b>लौटा</b> देती है; गहरा समुद्र उसे <b>सोख</b> लेता है। गर्मी बर्फ़ पिघलाती है, गहरा समुद्र ज़्यादा सोखता है, और इससे और गर्मी बढ़ती है: एक <b>प्रतिपुष्टि चक्र</b>।",
  "sw.a0":"परत सामान्य 0.78 स्तर पर है, इसलिए कोई बदलाव नहीं और बर्फ़ {f0} % पर ही रहती है।",
  "sw.aChg":"सिर्फ़ परत तापमान को {s}{dnf} °C बदलती है। फिर बर्फ़ का फैलाव {f0} % से {f1} % हो जाता है, और कुल बदलाव <b>{s2}{dfb} °C</b> हो जाता है।",
  "sw.a4Up":"तो यह चक्र बदलाव को और बड़ा कर देता है।",
  "sw.a4Dn":"तो यह चक्र उल्टी दिशा में भी बदलाव बड़ा करता है: ज़्यादा बर्फ़, ज़्यादा ठंडक।",
  "sw.aTry":"करके देखिए: परत वाला स्लाइडर ऊपर-नीचे कीजिए, और नीचे दाईं ओर की दोनों पट्टियों की तुलना कीजिए।",
  "sw.ex.car":"एक कार तेज़ धूप में खड़ी है।",
  "sw.ex.glass":"एक काँच-घर वाला खेत ठंडे मौसम में पौध उगाता है।",
  "sw.ex.co2":"धूप पूरी धरती को गर्म करती है।",
  "sw.ex.ice":"धूप धरती को गर्म करती है, और पहाड़ों के हिमनद पिघल रहे हैं।",
  "sw.gGlass":"ज़मीन {I} W/m² धूप सोखती है (W/m²: हर वर्ग मीटर पर वाट, यानी शक्ति)। काँच {ep} % ऊष्मा किरणों को रोकता है।",
  "sw.gAir":"ज़मीन {I} W/m² धूप सोखती है (W/m²: हर वर्ग मीटर पर वाट, यानी शक्ति)। हवा {ep} % ऊष्मा किरणों को रोकती है।",
  "sw.raysGlass":"धूप आसानी से अंदर आती है। गर्म ज़मीन अदृश्य <b>ऊष्मा किरणें</b> भेजती है, पर काँच कुछ को पकड़कर उनका हिस्सा वापस नीचे भेजता है, एक <b>कंबल</b> की तरह।",
  "sw.raysAir":"धूप आसानी से अंदर आती है। गर्म ज़मीन अदृश्य <b>ऊष्मा किरणें</b> भेजती है, पर CO₂ और जलवाष्प जैसी हरितगृह गैसें कुछ को पकड़कर उनका हिस्सा वापस नीचे भेजती हैं, एक <b>कंबल</b> की तरह।",
  "sw.noBlanket":"0 % रुकने पर कोई परत नहीं: ऊष्मा किरणें = धूप = {I} W/m², और ज़मीन <b>{T} °C</b> पर रहती है।",
  "sw.blanket":"ज़मीन से ऊष्मा किरणें = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², और {B} W/m² वापस नीचे आती हैं। बिना परत के यह {T0} °C होता; अब यह <b>{T} °C</b> है, यानी {d} °C ज़्यादा गर्म।",
  "sw.end.car":"सुरक्षा: बंद कार के अंदर एक घंटे में तापमान 50 °C से ऊपर जा सकता है। किसी बच्चे या पालतू जानवर को कभी खड़ी कार में न छोड़िए।",
  "sw.end.glass":"यह गर्मी पौधों को जल्दी उगने में मदद करती है। गर्म दिनों में किसान खिड़कियाँ खोलते हैं ताकि काँच-घर ज़्यादा गर्म न हो।",
  "sw.end.co2":"CO₂ 1850 में लगभग 285 ppm से बढ़कर आज लगभग 420 ppm हो गई है, ज़्यादातर कोयला, तेल और गैस जलाने से। मोटी परत का मतलब गर्म धरती।",
  "sw.end.ice":"1800 के दशक से धरती लगभग 1.2 °C गर्म हुई है। ज़्यादातर पहाड़ी हिमनद सिकुड़ रहे हैं, और पिघलती ज़मीनी बर्फ़ समुद्र का स्तर बढ़ाती है।",
  "sw.try":"करके देखिए: \"परत सोखती है\" वाला स्लाइडर 0 पर लाइए और तापमान को गिरते देखिए।"
 },
 te:{
  "name":"హరితగృహ ప్రభావం, వాతావరణ మార్పు",
  "fsub":"I = ఉపరితలం గ్రహించిన సూర్యకాంతి, ε = ఉపరితల ఉష్ణ కిరణాలలో పొర గ్రహించే భాగం, σ = 5.67×10⁻⁸ W/m²K⁴, T కెల్విన్‌లో",
  "idea":"సూర్యకాంతి గాలి (లేదా గాజు) గుండా వెళ్లి ఉపరితలాన్ని వేడి చేస్తుంది. వేడెక్కిన ఉపరితలం కనిపించని ఉష్ణ కిరణాలను (పరారుణ) విడుదల చేస్తుంది. నీటి ఆవిరి, కార్బన్ డయాక్సైడ్, మీథేన్ వంటి హరితగృహ వాయువులు వీటిలో కొన్నింటిని గ్రహించి కొంత భాగాన్ని తిరిగి కిందికి పంపుతాయి, కాబట్టి అంతరిక్షానికి అంతే శక్తి తిరిగి ఇవ్వడానికి ఉపరితలం ఇంకా వేడెక్కాలి.",
  "p.I":"గ్రహించిన సూర్యకాంతి I","p.e":"పొర గ్రహించేది ε",
  "ex.car":"🚗 ఎండలో నిలిపిన కారు","ex.glass":"🌱 గాజు గదిలో వ్యవసాయం","ex.co2":"📈 గాలిలో పెరుగుతున్న CO₂","ex.ice":"🧊 కరుగుతున్న హిమానీనదాలు",
  "v.U":"ఉపరితల ఉష్ణ కిరణాలు U","v.B":"తిరిగి కిందికి B","v.T0":"పొర లేకుంటే ఉష్ణోగ్రత","v.T":"ఉపరితల ఉష్ణోగ్రత T","v.dT":"పొర వల్ల వేడి పెరుగుదల",
  "t1":"ఉపరితలం {I} W/m² సూర్యకాంతి గ్రహిస్తుంది. పొర ఉష్ణ కిరణాలలో {e} % గ్రహించి {B} W/m² తిరిగి కిందికి పంపుతుంది, కాబట్టి ఉపరితలం {U} W/m² విడుదల చేసి {T} °C కి వేడెక్కుతుంది, పొర లేనప్పటి కంటే {d} °C ఎక్కువ.",
  "t2":"ఎందుకు: సూర్యకాంతి ఎక్కువగా కనిపించే కాంతి, అది సులభంగా దూసుకుపోతుంది. వేడి ఉపరితలం పరారుణ కిరణాలు ఇస్తుంది, హరితగృహ వాయువులు పరారుణాన్ని గ్రహిస్తాయి. అంతరిక్షానికి గ్రహించిన కాంతికి సమానమైన శక్తే వెళ్తుంది; ఆ సమతుల్యత వేడి ఎక్కువ ఉన్న ఉపరితలం వద్ద కుదురుతుంది.",
  "t3.car":"గాజు సూర్యకాంతిని లోపలికి రానిస్తుంది కానీ చాలా ఉష్ణ కిరణాలను, వేడి గాలిని బయటికి పోనీయదు. తీవ్రమైన ఎండలో మూసిన కారు లోపల గంటలో 50 °C దాటవచ్చు: నిలిపిన కారులో పిల్లలను లేదా పెంపుడు జంతువులను ఎప్పుడూ వదలకండి.",
  "t3.glass":"చల్లని వాతావరణంలో మొక్కలను వెచ్చగా ఉంచడానికి, నారు, కూరగాయలు ముందుగా పెంచడానికి రైతులు గాజు లేదా ప్లాస్టిక్ గదులు వాడతారు. గాలి కిటికీలు, నీడ వలలు అతిగా వేడెక్కకుండా ఆపుతాయి.",
  "t3.co2":"గాలిలో CO₂ 1850 లో దాదాపు 285 పీపీఎం నుండి నేడు దాదాపు 420 పీపీఎం కి పెరిగిందని కొలతలు చూపుతాయి, ముఖ్యంగా బొగ్గు, చమురు, గ్యాస్ మండించడం, అడవులు నరకడం వల్ల. ఎక్కువ CO₂ వల్ల పొర కొంచెం ఎక్కువ గ్రహిస్తుంది.",
  "t3.ice":"పంతొమ్మిదో శతాబ్దం నుండి భూమి సగటు ఉపరితలం దాదాపు 1.2 °C వేడెక్కింది. చాలా పర్వత హిమానీనదాలు కుంచించుకుపోతున్నాయి, దీనివల్ల నదుల్లో కరిగిన నీటి పరిమాణం మారుతుంది, భూమిపై మంచు కరగడం సముద్ర మట్టాన్ని పెంచుతుంది.",
  "t4.car":"అడగండి: ε ను 0.9 నుండి 0 కి మార్చండి (కిటికీలు తెరిచి, గాజు లేదు). నమూనా ఎంత చల్లబడుతుంది? నిజమైన కారును ఇంకా ఏది చల్లబరుస్తుంది?",
  "t4.glass":"అడగండి: వేడి రోజుల్లో గాజు గదుల కిటికీలు ఎందుకు తెరుస్తారు? కిటికీలు ఏ స్లైడర్‌ను మారుస్తాయి?",
  "t4.co2":"అడగండి: ε = 0 పెట్టండి. ఆ ఉష్ణోగ్రత వద్ద భూమిపై జీవించగలమా? మరి హరితగృహ ప్రభావం స్వయంగా మంచిదా, చెడ్డదా? అది ఎంత మారుతుందన్నదే ముఖ్యం.",
  "t4.ice":"అడగండి: ε ను 0.78 నుండి 0.80 కి మార్చండి. ఉపరితలం ఎంత వేడెక్కుతుంది? పొరలో చిన్న మార్పు మంచుకు ఎందుకు ముఖ్యం?",
  "q1":"బోర్డుపై: ఉపరితలం {I} W/m² గ్రహిస్తుంది, పొర ఉష్ణ కిరణాలలో ε = {e} భాగం గ్రహిస్తుంది. U, తిరిగి వచ్చే వికిరణం B, ఉపరితల ఉష్ణోగ్రత కనుగొనండి.",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"ఒక ఉపరితలం {I} W/m² సూర్యకాంతి గ్రహిస్తుంది, దాని పొర ε = {e} భాగం గ్రహిస్తుంది. ఉపరితల ఉష్ణ కిరణాలు U = 2I ÷ (2 − ε), తిరిగి వచ్చే వికిరణం B = U − I కనుగొనండి.",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"గాలిలో CO₂ {y1} లో {a} పీపీఎం, {y2} లో {b} పీపీఎం. పెరుగుదల, ఏటా సగటు పెరుగుదల కనుగొనండి.",
  "s3a":"పెరుగుదల = {b} − {a} = {d} పీపీఎం",
  "s3b":"ఏటా = {d} ÷ {n} ≈ {r} పీపీఎం",
  "a3":"{d} పీపీఎం, ఏటా దాదాపు {r} పీపీఎం",
  "q4":"ఒక హిమానీనదం {L} m పొడవు, దాని చివర ఏటా {r} m వెనక్కి జరుగుతుంది. {n} ఏళ్లలో ఎంత వెనక్కి జరుగుతుంది, అప్పుడు పొడవు ఎంత (రేటు అలాగే ఉంటే)?",
  "a4":"{x} m; పొడవు {L} m",
  "c.glass":"గాజు: కాంతి లోపలికి, వేడి ఆగుతుంది","c.gas":"హరితగృహ వాయువులు: పొర","c.in":"సూర్యకాంతి {I} W/m²","c.up":"పైకి ఉష్ణం {U} W/m²","c.back":"తిరిగి కిందికి {B} W/m²","c.space":"అంతరిక్షానికి {I} W/m²",
  "c.ex.car":"ఎండలో మూసిన కారు","c.ex.glass":"నారుతో గాజు గది","c.ex.co2":"భూ ఉపరితలం, గాలి","c.ex.ice":"ఒక పర్వత హిమానీనదం",
  "c.p.car":"ఉష్ణోగ్రత","c.p.glass":"ఉష్ణోగ్రత","c.p.co2":"గాలిలో CO₂","c.p.ice":"ఉష్ణోగ్రత",
  "c.out":"గాజు లేకుండా","c.in2":"గాజు వెనుక","c.none":"పొర లేకుండా","c.now":"పొరతో","c.diff":"పొర వల్ల +{d} °C","c.icenote":"వేడి ఎక్కువ: మంచు తగ్గుతుంది","c.ppm":"ఏటా CO₂ (పీపీఎం)","c.model":"సరళ నమూనా: వికిరణం మాత్రమే",
  "p.C":"2100లో CO₂ (పీపీఎం)",
  "ex.albedo":"🧊 మంచు-ఆల్బిడో పునఃప్రభావం",
  "ex.project":"🔮 CO₂ దృశ్యం → భవిష్యత్ వేడెక్కడం",
  "v.dnf":"పునఃప్రభావం లేకుండా వేడెక్కడం",
  "v.dfb":"మంచు పునఃప్రభావంతో వేడెక్కడం",
  "v.ice":"మంచు కవచం",
  "v.Ia":"పునఃప్రభావం తర్వాత గ్రహించిన సూర్యకాంతి",
  "v.ratio":"1850 (280 పీపీఎం) తో పోలిస్తే CO₂",
  "v.dC":"CO₂ వల్ల దీర్ఘకాల వేడెక్కడం",
  "v.now":"నేటికి (424 పీపీఎం) అదే సూత్రం",
  "v.sc":"దృశ్యం",
  "c.low":"తక్కువ ఉద్గారాలు",
  "c.mid":"మధ్యస్థం",
  "c.high":"చాలా ఎక్కువ ఉద్గారాలు",
  "t1a":"పొర ε = {e} వద్ద ఉపరితలం తనంతట తాను {n} °C వేడెక్కుతుంది. ఎక్కువ వేడి అంటే తక్కువ మంచు: మంచు కవచం {i0} % నుండి {i1} % కి తగ్గుతుంది, ముదురు సముద్రం ఎక్కువ కాంతిని గ్రహిస్తుంది, మొత్తం మార్పు {f} °C అవుతుంది. ఈ సరళ నమూనాలో పునఃప్రభావం మార్పును దాదాపు రెట్టింపు చేస్తుంది.",
  "t3.albedo":"మంచు, హిమం ఎక్కువ సూర్యకాంతిని పరావర్తనం చేస్తాయి (ఆల్బిడో సుమారు 0.6 నుండి 0.9); తెరచిన సముద్రం కేవలం సుమారు 0.06. మంచు కరిగితే ఉపరితలం ముదురుగా మారి ఎక్కువ గ్రహించి మరింత వేడెక్కుతుంది: ఇది ధనాత్మక పునఃప్రభావం. పాక్షికంగా ఈ కారణంగానే ఆర్కిటిక్ ప్రపంచ సగటు కంటే మూడు నాలుగు రెట్లు వేగంగా వేడెక్కుతోంది. నీటి ఆవిరి మరో ధనాత్మక పునఃప్రభావం: వేడి గాలి ప్రతి °C కు సుమారు 7 % ఎక్కువ నీటి ఆవిరిని పట్టుకుంటుంది, నీటి ఆవిరి హరితగృహ వాయువు.",
  "t4.albedo":"అడగండి: ε తగ్గించండి. ఈ చక్రం చల్లబడటాన్నీ పెంచుతుందా? (అవును: ఎక్కువ మంచు ఎక్కువ కాంతిని తిప్పి పంపుతుంది; మంచు యుగాలు ఇలా పెరిగాయి.) వ్యతిరేక దిశలో పనిచేసే ఇతర పునఃప్రభావాలు ఏవి?",
  "t1p":"CO₂ {C} పీపీఎం చేరితే అది 1850 స్థాయికి {x} రెట్లు; CO₂ వల్ల మాత్రమే దీర్ఘకాల వేడెక్కడం సుమారు {d} °C ({s}).",
  "t2p":"సూత్రం ఎలా పనిచేస్తుంది: CO₂ ప్రతిసారి రెట్టింపైతే దాదాపు అంతే వేడెక్కడం కలుస్తుంది, వాతావరణం స్థిరపడ్డాక సుమారు 3 °C (ఐపీసీసీ ఉత్తమ అంచనా; సంభావ్యంగా 2.5 నుండి 4 °C). అందుకే ఇందులో సంవర్గమానం ఉంది.",
  "t3.project":"1850–1900 తో పోలిస్తే 2081–2100 కి ఐపీసీసీ దృశ్యాలు: చాలా తక్కువ ఉద్గారాలు సుమారు 1.4 °C, తక్కువ సుమారు 1.8 °C, మధ్యస్థం సుమారు 2.7 °C, చాలా ఎక్కువ సుమారు 4.4 °C. భవిష్యత్ మొత్తం ప్రధానంగా ప్రజలు ఎంత CO₂ విడుదల చేస్తారనే దానిపై ఆధారపడుతుంది; శాస్త్రవేత్తలు ఒకే భవిష్యత్తును చెప్పకుండా దృశ్యాలను పోలుస్తారు.",
  "t4.project":"అడగండి: నేటి 424 పీపీఎం కు సూత్రం సుమారు 1.7 °C ఇస్తుంది, కానీ కొలిచిన వేడెక్కడం సుమారు 1.2 °C. తేడా ఎందుకు? (సముద్రాలు వేడెక్కడానికి దశాబ్దాలు పడుతుంది, కలుషిత గాలిలోని సూక్ష్మ కణాలు కొంత కాంతిని తిప్పి పంపుతాయి.)",
  "q5":"సముద్ర మంచు 60 % సూర్యకాంతిని, తెరచిన సముద్రం 6 % ను పరావర్తనం చేస్తాయి. {S} W/m² కాంతి {A} m² మంచుపై పడుతుంది, అది కరిగి తెరచిన నీరవుతుంది. ప్రతి చదరపు మీటరు ఎంత ఎక్కువ శక్తిని గ్రహిస్తుంది, మొత్తం ప్రాంతం ఎంత?",
  "a5":"{d} W/m² ఎక్కువ; మొత్తం ప్రాంతానికి {P} W",
  "q6":"ΔT ≈ 3 °C × log₂(C ÷ 280) వాడి, CO₂ {C} పీపీఎం వద్ద స్థిరపడితే దీర్ఘకాల వేడెక్కడం కనుగొనండి.",
  "c.ice":"సముద్ర మంచు: పరావర్తనం",
  "c.ocean":"తెరచిన సముద్రం: గ్రహిస్తుంది",
  "c.icepc":"మంచు కవచం {f} %",
  "c.l1":"ఎక్కువ వేడి",
  "c.l2":"మంచు కరుగుతుంది",
  "c.l3":"ముదురు ఉపరితలం",
  "c.l4":"ఎక్కువ కాంతి గ్రహణ",
  "c.l1c":"ఎక్కువ చలి",
  "c.l2c":"మంచు పెరుగుతుంది",
  "c.l3c":"ప్రకాశవంత ఉపరితలం",
  "c.l4c":"ఎక్కువ కాంతి పరావర్తనం",
  "c.loop":"పునఃప్రభావ చక్రం",
  "c.nofb":"పొర మాత్రమే",
  "c.fb":"మంచు పునఃప్రభావంతో",
  "c.model2":"సరళ నమూనా: మంచు, సూర్యకాంతి మాత్రమే",
  "c.hist":"కొలిచినది",
  "c.scen":"దృశ్యం: 2100లో {C} పీపీఎం",
  "c.co2ax":"గాలిలో CO₂ (పీపీఎం)",
  "c.sccap":"కుడివైపు గుర్తులు: ఐపీసీసీ దృశ్యాలు (సుమారు)",
  "c.goal15":"1.5 °C లక్ష్యం",
  "c.goal2":"2 °C పరిమితి",
  "c.today":"నేటి CO₂ కు సూత్రం",
  "c.eq":"దీర్ఘకాలం, CO₂ మాత్రమే",
  "sw.p1":"2100 నాటికి గాలిలో కార్బన్ డయాక్సైడ్ (CO₂) {C} ppm చేరుతుందనుకోండి (ppm: పది లక్షలకు భాగాలు, అంటే గాలిలోని ప్రతి పది లక్షల కణాల్లో CO₂ కణాలు ఎన్ని). 1850 లో అది 280 ppm.",
  "sw.p2":"ఎక్కువ CO₂ భూమి వేడి <b>పొరను</b> మందంగా చేస్తుంది. CO₂ ప్రతిసారి <b>రెట్టింపు</b> అయినప్పుడు, గ్రహం నెమ్మదిగా సుమారు 3 °C వేడెక్కుతుంది.",
  "sw.p0":"{C} ÷ 280 = 1: అదనపు CO₂ లేదు, కాబట్టి <b>అదనపు వేడెక్కడం లేదు</b>.",
  "sw.pW":"{C} ÷ 280 = {x}, అంటే రెట్టింపులు {k}. వేడెక్కడం ≈ 3 × {k} ≈ దీర్ఘకాలంలో <b>+{dC} °C</b>, కేవలం CO₂ వల్లే.",
  "sw.p4":"పోల్చండి: 1.5 °C లక్ష్యం, 2 °C పరిమితి. ఇది \"{sc}\" దారి; భవిష్యత్తు ప్రజలు ఎంత CO₂ విడుదల చేస్తారో దానిపై ఆధారపడుతుంది.",
  "sw.pTry":"ప్రయత్నించండి: CO₂ స్లైడర్‌ను కదిలించి, ఉష్ణమాపకంలోని ఎరుపు పట్టీ 1.5 °C, 2 °C గీతలను దాటడం చూడండి.",
  "sw.a1":"ఈ నమూనా గ్రహంలో సముద్ర మంచు కప్పిన భాగం {f0} %. వేడి పొర (హరితగృహ వాయువులు) వేడి కిరణాల్లో {ep} % ను ఆపుతుంది.",
  "sw.a2":"తెల్లని మంచు సూర్యకాంతిని <b>పరావర్తనం</b> చేస్తుంది; ముదురు సముద్రం దాన్ని <b>గ్రహిస్తుంది</b>. వేడెక్కడం మంచును కరిగిస్తుంది, ముదురు సముద్రం ఎక్కువ గ్రహిస్తుంది, దాంతో ఇంకా వేడెక్కుతుంది: ఒక <b>పునఃపోషణ చక్రం</b>.",
  "sw.a0":"పొర సాధారణ 0.78 స్థాయిలో ఉంది, కాబట్టి మార్పు లేదు, మంచు {f0} % వద్దే ఉంటుంది.",
  "sw.aChg":"పొర ఒక్కటే ఉష్ణోగ్రతను {s}{dnf} °C మారుస్తుంది. తర్వాత మంచు కప్పు {f0} % నుంచి {f1} % అవుతుంది, మొత్తం మార్పు <b>{s2}{dfb} °C</b> అవుతుంది.",
  "sw.a4Up":"కాబట్టి ఈ చక్రం మార్పును ఇంకా పెద్దది చేస్తుంది.",
  "sw.a4Dn":"కాబట్టి ఈ చక్రం వ్యతిరేక దిశలో కూడా మార్పును పెద్దది చేస్తుంది: ఎక్కువ మంచు, ఎక్కువ చల్లదనం.",
  "sw.aTry":"ప్రయత్నించండి: పొర స్లైడర్‌ను పైకి కిందికి కదిలించి, కుడి వైపు కింద ఉన్న రెండు పట్టీలను పోల్చండి.",
  "sw.ex.car":"ఒక కారు తీవ్రమైన ఎండలో ఆపి ఉంది.",
  "sw.ex.glass":"ఒక గాజు ఇంటి పొలం చల్లని వాతావరణంలో మొలకలను పెంచుతుంది.",
  "sw.ex.co2":"సూర్యకాంతి భూమి మొత్తాన్నీ వేడి చేస్తుంది.",
  "sw.ex.ice":"సూర్యకాంతి భూమిని వేడి చేస్తుంది, పర్వత హిమానీనదాలు కరుగుతున్నాయి.",
  "sw.gGlass":"నేల గ్రహించే సూర్యకాంతి {I} W/m² (W/m²: ప్రతి చదరపు మీటరుపై వాట్లు, అంటే సామర్థ్యం). గాజు వేడి కిరణాల్లో {ep} % ను ఆపుతుంది.",
  "sw.gAir":"నేల గ్రహించే సూర్యకాంతి {I} W/m² (W/m²: ప్రతి చదరపు మీటరుపై వాట్లు, అంటే సామర్థ్యం). గాలి వేడి కిరణాల్లో {ep} % ను ఆపుతుంది.",
  "sw.raysGlass":"సూర్యకాంతి సులభంగా లోపలికి వస్తుంది. వేడి నేల కనిపించని <b>వేడి కిరణాలను</b> పంపుతుంది, కానీ గాజు కొన్నిటిని పట్టుకుని కొంత భాగాన్ని తిరిగి కిందికి పంపుతుంది, ఒక <b>దుప్పటి</b> లాగా.",
  "sw.raysAir":"సూర్యకాంతి సులభంగా లోపలికి వస్తుంది. వేడి నేల కనిపించని <b>వేడి కిరణాలను</b> పంపుతుంది, కానీ CO₂, నీటి ఆవిరి లాంటి హరితగృహ వాయువులు కొన్నిటిని పట్టుకుని కొంత భాగాన్ని తిరిగి కిందికి పంపుతాయి, ఒక <b>దుప్పటి</b> లాగా.",
  "sw.noBlanket":"0 % ఆపితే పొర లేనట్లే: వేడి కిరణాలు = సూర్యకాంతి = {I} W/m², నేల <b>{T} °C</b> వద్ద ఉంటుంది.",
  "sw.blanket":"నేల నుంచి వేడి కిరణాలు = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², తిరిగి కిందికి వచ్చేవి {B} W/m². పొర లేకపోతే ఉష్ణోగ్రత {T0} °C; ఇప్పుడు <b>{T} °C</b>, అంటే {d} °C ఎక్కువ వేడి.",
  "sw.end.car":"భద్రత: మూసిన కారు లోపల గంటలోపే 50 °C దాటవచ్చు. పిల్లలను గానీ పెంపుడు జంతువులను గానీ ఆపిన కారులో ఎప్పుడూ వదలకండి.",
  "sw.end.glass":"ఆ వెచ్చదనం మొక్కలు త్వరగా పెరగడానికి సహాయపడుతుంది. వేడి రోజుల్లో గాజు ఇల్లు మరీ వేడెక్కకుండా రైతులు గాలి కిటికీలు తెరుస్తారు.",
  "sw.end.co2":"CO₂ 1850 లో సుమారు 285 ppm నుంచి ఇప్పుడు సుమారు 420 ppm కి పెరిగింది, ఎక్కువగా బొగ్గు, చమురు, గ్యాస్ కాల్చడం వల్ల. మందమైన పొర అంటే వేడి భూమి.",
  "sw.end.ice":"1800 ల నుంచి భూమి సుమారు 1.2 °C వేడెక్కింది. చాలా పర్వత హిమానీనదాలు కుంచించుకుపోతున్నాయి, కరిగే భూమి మంచు సముద్ర మట్టాన్ని పెంచుతుంది.",
  "sw.try":"ప్రయత్నించండి: \"పొర గ్రహించేది\" స్లైడర్‌ను 0 కి జరిపి, ఉష్ణోగ్రత పడిపోవడం చూడండి."
 },
 ta:{
  "name":"பசுமை இல்ல விளைவும் காலநிலை மாற்றமும்",
  "fsub":"I = பரப்பு உறிஞ்சும் சூரிய ஒளி, ε = பரப்பின் வெப்பக் கதிர்களில் போர்வை உறிஞ்சும் பங்கு, σ = 5.67×10⁻⁸ W/m²K⁴, T கெல்வினில்",
  "idea":"சூரிய ஒளி காற்றின் (அல்லது கண்ணாடியின்) வழியே சென்று பரப்பை வெப்பமாக்குகிறது. வெப்பமான பரப்பு கண்ணுக்குத் தெரியாத வெப்பக் கதிர்களை (அகச்சிவப்பு) வெளியிடுகிறது. நீராவி, கார்பன் டைஆக்சைடு, மீத்தேன் போன்ற பசுமை இல்ல வாயுக்கள் இவற்றில் சிலவற்றை உறிஞ்சி ஒரு பகுதியைக் கீழே திருப்பி அனுப்புகின்றன; எனவே விண்வெளிக்கு அதே ஆற்றலைத் திருப்பித் தர பரப்பு மேலும் வெப்பமாக வேண்டும்.",
  "p.I":"உறிஞ்சிய சூரிய ஒளி I","p.e":"போர்வை உறிஞ்சுவது ε",
  "ex.car":"🚗 வெயிலில் நிறுத்திய கார்","ex.glass":"🌱 கண்ணாடி இல்லத்தில் விவசாயம்","ex.co2":"📈 காற்றில் உயரும் CO₂","ex.ice":"🧊 உருகும் பனியாறுகள்",
  "v.U":"பரப்பின் வெப்பக் கதிர்கள் U","v.B":"கீழே திரும்புவது B","v.T0":"போர்வை இன்றி வெப்பநிலை","v.T":"பரப்பு வெப்பநிலை T","v.dT":"போர்வையால் வெப்ப உயர்வு",
  "t1":"பரப்பு {I} W/m² சூரிய ஒளியை உறிஞ்சுகிறது. போர்வை வெப்பக் கதிர்களில் {e} % உறிஞ்சி {B} W/m² கீழே அனுப்புகிறது; எனவே பரப்பு {U} W/m² வெளியிட்டு {T} °C வரை வெப்பமாகிறது, போர்வை இல்லாததை விட {d} °C அதிகம்.",
  "t2":"ஏன்: சூரிய ஒளி பெரும்பாலும் கண்ணுறு ஒளி, அது எளிதில் ஊடுருவுகிறது. வெப்பமான பரப்பு அகச்சிவப்புக் கதிர்களை வெளியிடுகிறது, பசுமை இல்ல வாயுக்கள் அகச்சிவப்பை உறிஞ்சுகின்றன. விண்வெளிக்கு உறிஞ்சிய ஒளிக்குச் சமமான ஆற்றலே செல்கிறது; அந்தச் சமநிலை அதிக வெப்பமான பரப்பில் அமைகிறது.",
  "t3.car":"கண்ணாடி சூரிய ஒளியை உள்ளே விடுகிறது, ஆனால் பெரும்பாலான வெப்பக் கதிர்களையும் சூடான காற்றையும் வெளியேற விடுவதில்லை. கடும் வெயிலில் மூடிய காரின் உள்ளே ஒரு மணி நேரத்தில் 50 °C தாண்டலாம்: நிறுத்திய காரில் குழந்தையையோ செல்லப் பிராணியையோ ஒருபோதும் விடாதீர்கள்.",
  "t3.glass":"குளிர் காலத்தில் செடிகளை வெதுவெதுப்பாக வைக்கவும் நாற்றுகளையும் காய்கறிகளையும் முன்கூட்டியே வளர்க்கவும் விவசாயிகள் கண்ணாடி அல்லது நெகிழி இல்லங்களைப் பயன்படுத்துகின்றனர். காற்றுத் துவாரங்களும் நிழல் வலைகளும் அதிக வெப்பத்தைத் தடுக்கின்றன.",
  "t3.co2":"காற்றில் CO₂ 1850 இல் சுமார் 285 பிபிஎம் இலிருந்து இன்று சுமார் 420 பிபிஎம் ஆக உயர்ந்துள்ளது என அளவீடுகள் காட்டுகின்றன; இது பெரும்பாலும் நிலக்கரி, எண்ணெய், எரிவாயு எரிப்பாலும் காடழிப்பாலும் நிகழ்கிறது. அதிக CO₂ போர்வையைச் சற்று அதிகம் உறிஞ்ச வைக்கிறது.",
  "t3.ice":"பத்தொன்பதாம் நூற்றாண்டிலிருந்து புவியின் சராசரிப் பரப்பு சுமார் 1.2 °C வெப்பமடைந்துள்ளது. பெரும்பாலான மலைப் பனியாறுகள் சுருங்கி வருகின்றன; இதனால் ஆறுகளில் உருகுநீரின் அளவு மாறுகிறது; நிலத்தின் பனி உருகுவது கடல் மட்டத்தை உயர்த்துகிறது.",
  "t4.car":"கேளுங்கள்: ε ஐ 0.9 இலிருந்து 0 ஆக்குங்கள் (சன்னல்கள் திறந்து, கண்ணாடி இல்லை). மாதிரி எவ்வளவு குளிர்கிறது? உண்மையான காரை வேறு எது குளிர்விக்கிறது?",
  "t4.glass":"கேளுங்கள்: சூடான நாட்களில் கண்ணாடி இல்லத் துவாரங்களை ஏன் திறக்கிறார்கள்? துவாரங்கள் எந்த நழுவியை மாற்றுகின்றன?",
  "t4.co2":"கேளுங்கள்: ε = 0 வையுங்கள். அந்த வெப்பநிலையில் புவியில் வாழ முடியுமா? அப்படியானால் பசுமை இல்ல விளைவு தானே நல்லதா கெட்டதா? அது எவ்வளவு மாறுகிறது என்பதே முக்கியம்.",
  "t4.ice":"கேளுங்கள்: ε ஐ 0.78 இலிருந்து 0.80 ஆக்குங்கள். பரப்பு எவ்வளவு வெப்பமாகிறது? போர்வையில் சிறு மாற்றம் பனிக்கு ஏன் முக்கியம்?",
  "q1":"பலகையில்: பரப்பு {I} W/m² உறிஞ்சுகிறது, போர்வை வெப்பக் கதிர்களில் ε = {e} பங்கை உறிஞ்சுகிறது. U, திரும்பும் கதிர்வீச்சு B, பரப்பு வெப்பநிலை ஆகியவற்றைக் கண்டுபிடி.",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"ஒரு பரப்பு {I} W/m² சூரிய ஒளியை உறிஞ்சுகிறது, அதன் போர்வை ε = {e} பங்கை உறிஞ்சுகிறது. பரப்பின் வெப்பக் கதிர்கள் U = 2I ÷ (2 − ε), திரும்பும் கதிர்வீச்சு B = U − I ஐக் கண்டுபிடி.",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"காற்றில் CO₂ {y1} இல் {a} பிபிஎம், {y2} இல் {b} பிபிஎம். உயர்வையும் ஆண்டுச் சராசரி உயர்வையும் கண்டுபிடி.",
  "s3a":"உயர்வு = {b} − {a} = {d} பிபிஎம்",
  "s3b":"ஆண்டுக்கு = {d} ÷ {n} ≈ {r} பிபிஎம்",
  "a3":"{d} பிபிஎம், ஆண்டுக்குச் சுமார் {r} பிபிஎம்",
  "q4":"ஒரு பனியாறு {L} m நீளம், அதன் முனை ஆண்டுக்கு {r} m பின்வாங்குகிறது. {n} ஆண்டுகளில் எவ்வளவு பின்வாங்கும், அப்போது நீளம் எவ்வளவு (வீதம் மாறாவிட்டால்)?",
  "a4":"{x} m; நீளம் {L} m",
  "c.glass":"கண்ணாடி: ஒளி உள்ளே, வெப்பம் தங்கும்","c.gas":"பசுமை இல்ல வாயுக்கள்: போர்வை","c.in":"சூரிய ஒளி {I} W/m²","c.up":"மேலே வெப்பம் {U} W/m²","c.back":"கீழே திரும்பல் {B} W/m²","c.space":"விண்வெளிக்கு {I} W/m²",
  "c.ex.car":"வெயிலில் மூடிய கார்","c.ex.glass":"நாற்றுகளுடன் கண்ணாடி இல்லம்","c.ex.co2":"புவிப் பரப்பும் காற்றும்","c.ex.ice":"ஒரு மலைப் பனியாறு",
  "c.p.car":"வெப்பநிலை","c.p.glass":"வெப்பநிலை","c.p.co2":"காற்றில் CO₂","c.p.ice":"வெப்பநிலை",
  "c.out":"கண்ணாடி இன்றி","c.in2":"கண்ணாடிக்குப் பின்","c.none":"போர்வை இன்றி","c.now":"போர்வையுடன்","c.diff":"போர்வையால் +{d} °C","c.icenote":"வெப்பம் கூட: பனி சுருங்கும்","c.ppm":"ஆண்டுவாரி CO₂ (பிபிஎம்)","c.model":"எளிய மாதிரி: கதிர்வீச்சு மட்டும்",
  "p.C":"2100 இல் CO₂ (பிபிஎம்)",
  "ex.albedo":"🧊 பனி-ஆல்பிடோ பின்னூட்டம்",
  "ex.project":"🔮 CO₂ சூழ்நிலை → எதிர்கால வெப்பமயமாதல்",
  "v.dnf":"பின்னூட்டம் இன்றி வெப்பமயமாதல்",
  "v.dfb":"பனிப் பின்னூட்டத்துடன் வெப்பமயமாதல்",
  "v.ice":"பனிப் பரப்பு",
  "v.Ia":"பின்னூட்டத்துக்குப் பின் உறிஞ்சிய சூரிய ஒளி",
  "v.ratio":"1850 (280 பிபிஎம்) உடன் ஒப்பிட்ட CO₂",
  "v.dC":"CO₂ ஆல் நீண்டகால வெப்பமயமாதல்",
  "v.now":"இன்றைக்கு (424 பிபிஎம்) அதே சூத்திரம்",
  "v.sc":"சூழ்நிலை",
  "c.low":"குறைந்த உமிழ்வு",
  "c.mid":"நடுத்தரம்",
  "c.high":"மிக அதிக உமிழ்வு",
  "t1a":"போர்வை ε = {e} இல் மேற்பரப்பு தானாக {n} °C வெப்பமடைகிறது. அதிக வெப்பம் என்றால் குறைந்த பனி: பனிப் பரப்பு {i0} % இலிருந்து {i1} % ஆகக் குறைகிறது, கருமையான கடல் அதிக ஒளியை உறிஞ்சுகிறது, மொத்த மாற்றம் {f} °C ஆகிறது. இந்த எளிய மாதிரியில் பின்னூட்டம் மாற்றத்தை ஏறக்குறைய இரட்டிப்பாக்குகிறது.",
  "t3.albedo":"பனிக்கட்டியும் பனியும் பெரும்பாலான ஒளியைத் திருப்புகின்றன (ஆல்பிடோ சுமார் 0.6 முதல் 0.9); திறந்த கடல் சுமார் 0.06 மட்டுமே. பனி உருகினால் மேற்பரப்பு கருமையாகி அதிகம் உறிஞ்சி மேலும் வெப்பமடைகிறது: இது நேர்ப் பின்னூட்டம். ஓரளவு இதனால்தான் ஆர்க்டிக் உலகச் சராசரியைவிட மூன்று நான்கு மடங்கு வேகமாக வெப்பமடைகிறது. நீராவி இன்னொரு நேர்ப் பின்னூட்டம்: சூடான காற்று ஒவ்வொரு °C க்கும் சுமார் 7 % அதிக நீராவியைத் தாங்கும், நீராவி ஒரு பசுமை இல்ல வாயு.",
  "t4.albedo":"கேளுங்கள்: ε ஐக் குறையுங்கள். இந்தச் சுழல் குளிர்வையும் பெரிதாக்குமா? (ஆம்: அதிகப் பனி அதிக ஒளியைத் திருப்பும்; பனியுகங்கள் இப்படி வளர்ந்தன.) எதிர்த் திசையில் செயல்படும் பிற பின்னூட்டங்கள் எவை?",
  "t1p":"CO₂ {C} பிபிஎம் அடைந்தால் அது 1850 அளவின் {x} மடங்கு; CO₂ ஆல் மட்டும் நீண்டகால வெப்பமயமாதல் சுமார் {d} °C ({s}).",
  "t2p":"சூத்திரம் எப்படி: CO₂ ஒவ்வொரு முறை இரட்டிப்பாகும்போதும் ஏறக்குறைய அதே வெப்பம் சேர்கிறது, காலநிலை நிலைபெற்றபின் சுமார் 3 °C (ஐபிசிசி சிறந்த மதிப்பீடு; வாய்ப்புள்ள வரம்பு 2.5 முதல் 4 °C). அதனால்தான் மடக்கை பயன்படுகிறது.",
  "t3.project":"1850–1900 உடன் ஒப்பிட்டு 2081–2100 க்கான ஐபிசிசி சூழ்நிலைகள்: மிகக் குறைந்த உமிழ்வு சுமார் 1.4 °C, குறைந்தது சுமார் 1.8 °C, நடுத்தரம் சுமார் 2.7 °C, மிக அதிகம் சுமார் 4.4 °C. எதிர்கால அளவு முக்கியமாக மக்கள் எவ்வளவு CO₂ வெளியிடுகிறார்கள் என்பதைப் பொறுத்தது; அறிவியலாளர்கள் ஒரே எதிர்காலத்தைச் சொல்லாமல் சூழ்நிலைகளை ஒப்பிடுகின்றனர்.",
  "t4.project":"கேளுங்கள்: இன்றைய 424 பிபிஎம் க்கு சூத்திரம் சுமார் 1.7 °C தருகிறது, ஆனால் அளந்த வெப்பமயமாதல் சுமார் 1.2 °C. ஏன் இடைவெளி? (கடல்கள் வெப்பமடைய பல பத்தாண்டுகள் ஆகும்; மாசடைந்த காற்றின் நுண்துகள்கள் சிறிது ஒளியைத் திருப்புகின்றன.)",
  "q5":"கடல் பனி 60 % சூரிய ஒளியையும் திறந்த கடல் 6 % ஐயும் திருப்புகின்றன. {S} W/m² ஒளி {A} m² பனி மீது விழுகிறது; அது உருகி திறந்த நீராகிறது. ஒவ்வொரு சதுர மீட்டரும் எவ்வளவு அதிகத் திறனை உறிஞ்சும், முழுப் பகுதி எவ்வளவு?",
  "a5":"{d} W/m² அதிகம்; முழுப் பகுதிக்கு {P} W",
  "q6":"ΔT ≈ 3 °C × log₂(C ÷ 280) கொண்டு, CO₂ {C} பிபிஎம் இல் நிலைபெற்றால் நீண்டகால வெப்பமயமாதலைக் காண்க.",
  "c.ice":"கடல் பனி: திருப்புகிறது",
  "c.ocean":"திறந்த கடல்: உறிஞ்சுகிறது",
  "c.icepc":"பனிப் பரப்பு {f} %",
  "c.l1":"அதிக வெப்பம்",
  "c.l2":"பனி உருகுகிறது",
  "c.l3":"கருமையான மேற்பரப்பு",
  "c.l4":"அதிக ஒளி உறிஞ்சல்",
  "c.l1c":"அதிகக் குளிர்",
  "c.l2c":"பனி வளர்கிறது",
  "c.l3c":"ஒளிரும் மேற்பரப்பு",
  "c.l4c":"அதிக ஒளி திருப்பல்",
  "c.loop":"பின்னூட்டச் சுழல்",
  "c.nofb":"போர்வை மட்டும்",
  "c.fb":"பனிப் பின்னூட்டத்துடன்",
  "c.model2":"எளிய மாதிரி: பனியும் சூரிய ஒளியும் மட்டும்",
  "c.hist":"அளந்தது",
  "c.scen":"சூழ்நிலை: 2100 இல் {C} பிபிஎம்",
  "c.co2ax":"காற்றில் CO₂ (பிபிஎம்)",
  "c.sccap":"வலப்புறக் குறிகள்: ஐபிசிசி சூழ்நிலைகள் (தோராயம்)",
  "c.goal15":"1.5 °C இலக்கு",
  "c.goal2":"2 °C வரம்பு",
  "c.today":"இன்றைய CO₂ க்கு சூத்திரம்",
  "c.eq":"நீண்டகாலம், CO₂ மட்டும்",
  "sw.p1":"2100 க்குள் காற்றில் கார்பன் டைஆக்சைடு (CO₂) {C} ppm ஆகிறது என்று வைத்துக்கொள்ளுங்கள் (ppm: பத்து லட்சத்தில் பங்குகள், அதாவது காற்றின் ஒவ்வொரு பத்து லட்சம் துகள்களில் எத்தனை CO₂ துகள்கள்). 1850 இல் அது 280 ppm.",
  "sw.p2":"அதிக CO₂ பூமியின் வெப்பப் <b>போர்வையைத்</b> தடிமனாக்குகிறது. CO₂ ஒவ்வொரு முறை <b>இருமடங்காகும்</b> போதும், கோள் மெதுவாகச் சுமார் 3 °C வெப்பமடைகிறது.",
  "sw.p0":"{C} ÷ 280 = 1: கூடுதல் CO₂ இல்லை, எனவே <b>கூடுதல் வெப்பமயமாதல் இல்லை</b>.",
  "sw.pW":"{C} ÷ 280 = {x}, அதாவது இருமடங்காதல்கள் {k}. வெப்பமயமாதல் ≈ 3 × {k} ≈ நீண்ட காலத்தில் <b>+{dC} °C</b>, CO₂ ஆல் மட்டும்.",
  "sw.p4":"ஒப்பிடுங்கள்: 1.5 °C இலக்கு, 2 °C வரம்பு. இது \"{sc}\" பாதை; எதிர்காலம் மக்கள் எவ்வளவு CO₂ வெளியிடுகிறார்கள் என்பதைப் பொறுத்தது.",
  "sw.pTry":"முயன்று பாருங்கள்: CO₂ நகர்த்தியை நகர்த்தி, வெப்பமானியின் சிவப்புப் பட்டை 1.5 °C, 2 °C கோடுகளைத் தாண்டுவதைப் பாருங்கள்.",
  "sw.a1":"இந்த மாதிரிக் கோளில் கடல் பனி மூடிய பகுதி {f0} %. வெப்பப் போர்வை (பசுமை இல்ல வாயுக்கள்) வெப்பக் கதிர்களில் {ep} % ஐத் தடுக்கிறது.",
  "sw.a2":"வெள்ளைப் பனி சூரிய ஒளியைத் <b>திருப்பி அனுப்புகிறது</b>; கருமையான கடல் அதை <b>உறிஞ்சுகிறது</b>. வெப்பம் பனியை உருக்குகிறது, கருமையான கடல் அதிகம் உறிஞ்சுகிறது, அது மேலும் வெப்பமாக்குகிறது: ஒரு <b>பின்னூட்டச் சுழல்</b>.",
  "sw.a0":"போர்வை இயல்பான 0.78 நிலையில் உள்ளது, எனவே மாற்றம் இல்லை, பனி {f0} % ஆகவே இருக்கிறது.",
  "sw.aChg":"போர்வை மட்டுமே வெப்பநிலையை {s}{dnf} °C மாற்றுகிறது. பிறகு பனி மூட்டம் {f0} % இலிருந்து {f1} % ஆகிறது, மொத்த மாற்றம் <b>{s2}{dfb} °C</b> ஆகிறது.",
  "sw.a4Up":"எனவே இந்தச் சுழல் மாற்றத்தை இன்னும் பெரிதாக்குகிறது.",
  "sw.a4Dn":"எனவே இந்தச் சுழல் எதிர்த் திசையிலும் மாற்றத்தைப் பெரிதாக்குகிறது: அதிகப் பனி, அதிகக் குளிர்ச்சி.",
  "sw.aTry":"முயன்று பாருங்கள்: போர்வை நகர்த்தியை மேலும் கீழும் நகர்த்தி, கீழே வலப்புறம் உள்ள இரண்டு பட்டைகளை ஒப்பிடுங்கள்.",
  "sw.ex.car":"ஒரு கார் கடும் வெயிலில் நிறுத்தப்பட்டுள்ளது.",
  "sw.ex.glass":"ஒரு கண்ணாடி இல்லப் பண்ணை குளிர் காலத்தில் நாற்றுகளை வளர்க்கிறது.",
  "sw.ex.co2":"சூரிய ஒளி முழுப் பூமியையும் சூடாக்குகிறது.",
  "sw.ex.ice":"சூரிய ஒளி பூமியைச் சூடாக்குகிறது, மலைப் பனியாறுகள் உருகுகின்றன.",
  "sw.gGlass":"தரை உறிஞ்சும் சூரிய ஒளி {I} W/m² (W/m²: ஒவ்வொரு சதுர மீட்டருக்கும் வாட், அதாவது திறன்). கண்ணாடி வெப்பக் கதிர்களில் {ep} % ஐத் தடுக்கிறது.",
  "sw.gAir":"தரை உறிஞ்சும் சூரிய ஒளி {I} W/m² (W/m²: ஒவ்வொரு சதுர மீட்டருக்கும் வாட், அதாவது திறன்). காற்று வெப்பக் கதிர்களில் {ep} % ஐத் தடுக்கிறது.",
  "sw.raysGlass":"சூரிய ஒளி எளிதில் உள்ளே வருகிறது. சூடான தரை கண்ணுக்குத் தெரியாத <b>வெப்பக் கதிர்களை</b> அனுப்புகிறது, ஆனால் கண்ணாடி சிலவற்றைப் பிடித்து ஒரு பகுதியைத் திரும்பக் கீழே அனுப்புகிறது, ஒரு <b>போர்வை</b> போல.",
  "sw.raysAir":"சூரிய ஒளி எளிதில் உள்ளே வருகிறது. சூடான தரை கண்ணுக்குத் தெரியாத <b>வெப்பக் கதிர்களை</b> அனுப்புகிறது, ஆனால் CO₂, நீராவி போன்ற பசுமை இல்ல வாயுக்கள் சிலவற்றைப் பிடித்து ஒரு பகுதியைத் திரும்பக் கீழே அனுப்புகின்றன, ஒரு <b>போர்வை</b> போல.",
  "sw.noBlanket":"0 % தடுத்தால் போர்வை இல்லை: வெப்பக் கதிர்கள் = சூரிய ஒளி = {I} W/m², தரை <b>{T} °C</b> இல் இருக்கிறது.",
  "sw.blanket":"தரையிலிருந்து வெப்பக் கதிர்கள் = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², திரும்பக் கீழே வருபவை {B} W/m². போர்வை இல்லாவிட்டால் வெப்பநிலை {T0} °C; இப்போது <b>{T} °C</b>, அதாவது {d} °C அதிக வெப்பம்.",
  "sw.end.car":"பாதுகாப்பு: மூடிய காரின் உள்ளே ஒரு மணி நேரத்துக்குள் 50 °C தாண்டலாம். நிறுத்திய காரில் குழந்தையையோ செல்லப் பிராணியையோ ஒருபோதும் விடாதீர்கள்.",
  "sw.end.glass":"அந்தச் சூடு செடிகள் சீக்கிரம் வளர உதவுகிறது. வெப்பமான நாட்களில் கண்ணாடி இல்லம் அதிகம் சூடாகாமல் இருக்க விவசாயிகள் காற்றோட்டத் திறப்புகளைத் திறக்கிறார்கள்.",
  "sw.end.co2":"CO₂ 1850 இல் சுமார் 285 ppm இலிருந்து இன்று சுமார் 420 ppm ஆக உயர்ந்துள்ளது, பெரும்பாலும் நிலக்கரி, எண்ணெய், எரிவாயு எரிப்பதால். தடிமனான போர்வை என்றால் வெப்பமான பூமி.",
  "sw.end.ice":"1800 களிலிருந்து பூமி சுமார் 1.2 °C வெப்பமடைந்துள்ளது. பெரும்பாலான மலைப் பனியாறுகள் சுருங்குகின்றன, உருகும் நிலப் பனி கடல் மட்டத்தை உயர்த்துகிறது.",
  "sw.try":"முயன்று பாருங்கள்: \"போர்வை உறிஞ்சுவது\" நகர்த்தியை 0 க்குக் கொண்டுவந்து, வெப்பநிலை குறைவதைப் பாருங்கள்."
 },
 kn:{
  "name":"ಹಸಿರುಮನೆ ಪರಿಣಾಮ ಮತ್ತು ಹವಾಮಾನ ಬದಲಾವಣೆ",
  "fsub":"I = ಮೇಲ್ಮೈ ಹೀರಿದ ಸೂರ್ಯನ ಬೆಳಕು, ε = ಮೇಲ್ಮೈಯ ಉಷ್ಣ ಕಿರಣಗಳಲ್ಲಿ ಪದರ ಹೀರುವ ಪಾಲು, σ = 5.67×10⁻⁸ W/m²K⁴, T ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ",
  "idea":"ಸೂರ್ಯನ ಬೆಳಕು ಗಾಳಿಯ (ಅಥವಾ ಗಾಜಿನ) ಮೂಲಕ ಹಾದು ಮೇಲ್ಮೈಯನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ. ಬಿಸಿಯಾದ ಮೇಲ್ಮೈ ಕಾಣದ ಉಷ್ಣ ಕಿರಣಗಳನ್ನು (ಅವಗೆಂಪು) ಹೊರಸೂಸುತ್ತದೆ. ನೀರಾವಿ, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್, ಮೀಥೇನ್‌ನಂತಹ ಹಸಿರುಮನೆ ಅನಿಲಗಳು ಇವುಗಳಲ್ಲಿ ಕೆಲವನ್ನು ಹೀರಿ ಒಂದು ಭಾಗವನ್ನು ಕೆಳಗೆ ಮರಳಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ ಅಷ್ಟೇ ಶಕ್ತಿ ಮರಳಿಸಲು ಮೇಲ್ಮೈ ಇನ್ನಷ್ಟು ಬಿಸಿಯಾಗಬೇಕು.",
  "p.I":"ಹೀರಿದ ಸೂರ್ಯನ ಬೆಳಕು I","p.e":"ಪದರ ಹೀರುವುದು ε",
  "ex.car":"🚗 ಬಿಸಿಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸಿದ ಕಾರು","ex.glass":"🌱 ಗಾಜಿನ ಮನೆಯಲ್ಲಿ ಕೃಷಿ","ex.co2":"📈 ಗಾಳಿಯಲ್ಲಿ ಏರುತ್ತಿರುವ CO₂","ex.ice":"🧊 ಕರಗುತ್ತಿರುವ ಹಿಮನದಿಗಳು",
  "v.U":"ಮೇಲ್ಮೈಯ ಉಷ್ಣ ಕಿರಣಗಳು U","v.B":"ಕೆಳಗೆ ಮರಳಿದ್ದು B","v.T0":"ಪದರವಿಲ್ಲದ ತಾಪ","v.T":"ಮೇಲ್ಮೈ ತಾಪ T","v.dT":"ಪದರದಿಂದ ತಾಪ ಏರಿಕೆ",
  "t1":"ಮೇಲ್ಮೈ {I} W/m² ಸೂರ್ಯನ ಬೆಳಕು ಹೀರುತ್ತದೆ. ಪದರ ಉಷ್ಣ ಕಿರಣಗಳ {e} % ಹೀರಿ {B} W/m² ಕೆಳಗೆ ಮರಳಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ {U} W/m² ಹೊರಸೂಸಿ {T} °C ಗೆ ಬಿಸಿಯಾಗುತ್ತದೆ, ಪದರವಿಲ್ಲದಿದ್ದಕ್ಕಿಂತ {d} °C ಹೆಚ್ಚು.",
  "t2":"ಏಕೆ: ಸೂರ್ಯನ ಬೆಳಕು ಹೆಚ್ಚಾಗಿ ಗೋಚರ ಬೆಳಕು, ಅದು ಸುಲಭವಾಗಿ ಹಾದುಹೋಗುತ್ತದೆ. ಬಿಸಿ ಮೇಲ್ಮೈ ಅವಗೆಂಪು ಕಿರಣಗಳನ್ನು ಹೊರಸೂಸುತ್ತದೆ, ಹಸಿರುಮನೆ ಅನಿಲಗಳು ಅವಗೆಂಪನ್ನು ಹೀರುತ್ತವೆ. ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ ಹೀರಿದ ಬೆಳಕಿಗೆ ಸಮನಾದ ಶಕ್ತಿಯೇ ಹೋಗುತ್ತದೆ; ಆ ಸಮತೋಲನ ಹೆಚ್ಚು ಬಿಸಿಯಾದ ಮೇಲ್ಮೈಯಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ.",
  "t3.car":"ಗಾಜು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಒಳಗೆ ಬಿಡುತ್ತದೆ, ಆದರೆ ಹೆಚ್ಚಿನ ಉಷ್ಣ ಕಿರಣಗಳನ್ನು ಮತ್ತು ಬಿಸಿ ಗಾಳಿಯನ್ನು ಹೊರಗೆ ಹೋಗಲು ಬಿಡುವುದಿಲ್ಲ. ತೀವ್ರ ಬಿಸಿಲಿನಲ್ಲಿ ಮುಚ್ಚಿದ ಕಾರಿನ ಒಳಗೆ ಒಂದು ಗಂಟೆಯಲ್ಲಿ 50 °C ದಾಟಬಹುದು: ನಿಲ್ಲಿಸಿದ ಕಾರಿನಲ್ಲಿ ಮಗುವನ್ನಾಗಲೀ ಸಾಕುಪ್ರಾಣಿಯನ್ನಾಗಲೀ ಎಂದಿಗೂ ಬಿಡಬೇಡಿ.",
  "t3.glass":"ತಂಪಾದ ಹವಾಮಾನದಲ್ಲಿ ಗಿಡಗಳನ್ನು ಬೆಚ್ಚಗಿಡಲು ಮತ್ತು ಸಸಿಗಳು, ತರಕಾರಿಗಳನ್ನು ಬೇಗ ಬೆಳೆಯಲು ರೈತರು ಗಾಜು ಅಥವಾ ಪ್ಲಾಸ್ಟಿಕ್ ಮನೆಗಳನ್ನು ಬಳಸುತ್ತಾರೆ. ಗಾಳಿ ಕಿಂಡಿಗಳು ಮತ್ತು ನೆರಳು ಬಲೆಗಳು ಅತಿಯಾದ ಬಿಸಿಯನ್ನು ತಡೆಯುತ್ತವೆ.",
  "t3.co2":"ಗಾಳಿಯಲ್ಲಿ CO₂ 1850 ರಲ್ಲಿ ಸುಮಾರು 285 ಪಿಪಿಎಂ ನಿಂದ ಇಂದು ಸುಮಾರು 420 ಪಿಪಿಎಂ ಗೆ ಏರಿದೆ ಎಂದು ಮಾಪನಗಳು ತೋರಿಸುತ್ತವೆ, ಮುಖ್ಯವಾಗಿ ಕಲ್ಲಿದ್ದಲು, ತೈಲ, ಅನಿಲ ಸುಡುವುದರಿಂದ ಮತ್ತು ಕಾಡು ಕಡಿಯುವುದರಿಂದ. ಹೆಚ್ಚು CO₂ ಪದರವನ್ನು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಹೀರುವಂತೆ ಮಾಡುತ್ತದೆ.",
  "t3.ice":"ಹತ್ತೊಂಬತ್ತನೇ ಶತಮಾನದಿಂದ ಭೂಮಿಯ ಸರಾಸರಿ ಮೇಲ್ಮೈ ಸುಮಾರು 1.2 °C ಬಿಸಿಯಾಗಿದೆ. ಹೆಚ್ಚಿನ ಪರ್ವತ ಹಿಮನದಿಗಳು ಕುಗ್ಗುತ್ತಿವೆ; ಇದರಿಂದ ನದಿಗಳಲ್ಲಿ ಕರಗಿದ ನೀರಿನ ಪ್ರಮಾಣ ಬದಲಾಗುತ್ತದೆ; ನೆಲದ ಮೇಲಿನ ಹಿಮ ಕರಗುವುದು ಸಮುದ್ರ ಮಟ್ಟವನ್ನು ಏರಿಸುತ್ತದೆ.",
  "t4.car":"ಕೇಳಿ: ε ಅನ್ನು 0.9 ರಿಂದ 0 ಗೆ ಬದಲಿಸಿ (ಕಿಟಕಿಗಳು ತೆರೆದಿವೆ, ಗಾಜಿಲ್ಲ). ಮಾದರಿ ಎಷ್ಟು ತಣ್ಣಗಾಗುತ್ತದೆ? ನಿಜವಾದ ಕಾರನ್ನು ಬೇರೆ ಏನು ತಂಪು ಮಾಡುತ್ತದೆ?",
  "t4.glass":"ಕೇಳಿ: ಬಿಸಿ ದಿನಗಳಲ್ಲಿ ಗಾಜಿನ ಮನೆಯ ಕಿಂಡಿಗಳನ್ನು ಏಕೆ ತೆರೆಯುತ್ತಾರೆ? ಕಿಂಡಿಗಳು ಯಾವ ಜಾರುಕವನ್ನು ಬದಲಿಸುತ್ತವೆ?",
  "t4.co2":"ಕೇಳಿ: ε = 0 ಇಡಿ. ಆ ತಾಪದಲ್ಲಿ ಭೂಮಿಯ ಮೇಲೆ ಬದುಕಲು ಸಾಧ್ಯವೇ? ಹಾಗಾದರೆ ಹಸಿರುಮನೆ ಪರಿಣಾಮ ಸ್ವತಃ ಒಳ್ಳೆಯದೇ ಕೆಟ್ಟದೇ? ಅದು ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ ಎಂಬುದೇ ಮುಖ್ಯ.",
  "t4.ice":"ಕೇಳಿ: ε ಅನ್ನು 0.78 ರಿಂದ 0.80 ಗೆ ಬದಲಿಸಿ. ಮೇಲ್ಮೈ ಎಷ್ಟು ಬಿಸಿಯಾಗುತ್ತದೆ? ಪದರದ ಸಣ್ಣ ಬದಲಾವಣೆ ಹಿಮಕ್ಕೆ ಏಕೆ ಮುಖ್ಯ?",
  "q1":"ಫಲಕದಲ್ಲಿ: ಮೇಲ್ಮೈ {I} W/m² ಹೀರುತ್ತದೆ, ಪದರ ಉಷ್ಣ ಕಿರಣಗಳ ε = {e} ಪಾಲು ಹೀರುತ್ತದೆ. U, ಮರಳುವ ವಿಕಿರಣ B ಮತ್ತು ಮೇಲ್ಮೈ ತಾಪ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"U = {U} W/m², B = {B} W/m², T ≈ {T} °C",
  "q2":"ಒಂದು ಮೇಲ್ಮೈ {I} W/m² ಸೂರ್ಯನ ಬೆಳಕು ಹೀರುತ್ತದೆ, ಅದರ ಪದರ ε = {e} ಪಾಲು ಹೀರುತ್ತದೆ. ಮೇಲ್ಮೈಯ ಉಷ್ಣ ಕಿರಣಗಳು U = 2I ÷ (2 − ε) ಮತ್ತು ಮರಳುವ ವಿಕಿರಣ B = U − I ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a2":"U = {U} W/m², B = {B} W/m²",
  "q3":"ಗಾಳಿಯಲ್ಲಿ CO₂ {y1} ರಲ್ಲಿ {a} ಪಿಪಿಎಂ, {y2} ರಲ್ಲಿ {b} ಪಿಪಿಎಂ ಇತ್ತು. ಏರಿಕೆ ಮತ್ತು ವರ್ಷಕ್ಕೆ ಸರಾಸರಿ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಏರಿಕೆ = {b} − {a} = {d} ಪಿಪಿಎಂ",
  "s3b":"ವರ್ಷಕ್ಕೆ = {d} ÷ {n} ≈ {r} ಪಿಪಿಎಂ",
  "a3":"{d} ಪಿಪಿಎಂ, ವರ್ಷಕ್ಕೆ ಸುಮಾರು {r} ಪಿಪಿಎಂ",
  "q4":"ಒಂದು ಹಿಮನದಿ {L} m ಉದ್ದ, ಅದರ ತುದಿ ವರ್ಷಕ್ಕೆ {r} m ಹಿಂದೆ ಸರಿಯುತ್ತದೆ. {n} ವರ್ಷಗಳಲ್ಲಿ ಎಷ್ಟು ಹಿಂದೆ ಸರಿಯುತ್ತದೆ, ಆಗ ಉದ್ದ ಎಷ್ಟು (ದರ ಅದೇ ಇದ್ದರೆ)?",
  "a4":"{x} m; ಉದ್ದ {L} m",
  "c.glass":"ಗಾಜು: ಬೆಳಕು ಒಳಗೆ, ಶಾಖ ಉಳಿಯುತ್ತದೆ","c.gas":"ಹಸಿರುಮನೆ ಅನಿಲಗಳು: ಪದರ","c.in":"ಸೂರ್ಯನ ಬೆಳಕು {I} W/m²","c.up":"ಮೇಲಕ್ಕೆ ಶಾಖ {U} W/m²","c.back":"ಕೆಳಗೆ ಮರಳಿ {B} W/m²","c.space":"ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ {I} W/m²",
  "c.ex.car":"ಬಿಸಿಲಿನಲ್ಲಿ ಮುಚ್ಚಿದ ಕಾರು","c.ex.glass":"ಸಸಿಗಳಿರುವ ಗಾಜಿನ ಮನೆ","c.ex.co2":"ಭೂಮಿಯ ಮೇಲ್ಮೈ ಮತ್ತು ಗಾಳಿ","c.ex.ice":"ಒಂದು ಪರ್ವತ ಹಿಮನದಿ",
  "c.p.car":"ತಾಪ","c.p.glass":"ತಾಪ","c.p.co2":"ಗಾಳಿಯಲ್ಲಿ CO₂","c.p.ice":"ತಾಪ",
  "c.out":"ಗಾಜಿಲ್ಲದೆ","c.in2":"ಗಾಜಿನ ಹಿಂದೆ","c.none":"ಪದರವಿಲ್ಲದೆ","c.now":"ಪದರದೊಂದಿಗೆ","c.diff":"ಪದರದಿಂದ +{d} °C","c.icenote":"ಹೆಚ್ಚು ಬಿಸಿ: ಹಿಮ ಕುಗ್ಗುತ್ತದೆ","c.ppm":"ವರ್ಷವಾರು CO₂ (ಪಿಪಿಎಂ)","c.model":"ಸರಳ ಮಾದರಿ: ವಿಕಿರಣ ಮಾತ್ರ",
  "p.C":"2100ರಲ್ಲಿ CO₂ (ಪಿಪಿಎಂ)",
  "ex.albedo":"🧊 ಹಿಮ-ಆಲ್ಬೆಡೊ ಪ್ರತಿಪುಷ್ಟಿ",
  "ex.project":"🔮 CO₂ ಸನ್ನಿವೇಶ → ಭವಿಷ್ಯದ ತಾಪ ಏರಿಕೆ",
  "v.dnf":"ಪ್ರತಿಪುಷ್ಟಿ ಇಲ್ಲದೆ ತಾಪ ಏರಿಕೆ",
  "v.dfb":"ಹಿಮ ಪ್ರತಿಪುಷ್ಟಿಯೊಂದಿಗೆ ತಾಪ ಏರಿಕೆ",
  "v.ice":"ಹಿಮದ ಹೊದಿಕೆ",
  "v.Ia":"ಪ್ರತಿಪುಷ್ಟಿಯ ನಂತರ ಹೀರಿದ ಸೂರ್ಯನ ಬೆಳಕು",
  "v.ratio":"1850 (280 ಪಿಪಿಎಂ) ಕ್ಕೆ ಹೋಲಿಸಿದ CO₂",
  "v.dC":"CO₂ ನಿಂದ ದೀರ್ಘಾವಧಿ ತಾಪ ಏರಿಕೆ",
  "v.now":"ಇಂದಿಗೆ (424 ಪಿಪಿಎಂ) ಅದೇ ಸೂತ್ರ",
  "v.sc":"ಸನ್ನಿವೇಶ",
  "c.low":"ಕಡಿಮೆ ಹೊರಸೂಸುವಿಕೆ",
  "c.mid":"ಮಧ್ಯಮ",
  "c.high":"ಅತಿ ಹೆಚ್ಚು ಹೊರಸೂಸುವಿಕೆ",
  "t1a":"ಪದರ ε = {e} ನಲ್ಲಿ ಮೇಲ್ಮೈ ತಾನಾಗಿ {n} °C ಬಿಸಿಯಾಗುತ್ತದೆ. ಹೆಚ್ಚು ಬಿಸಿ ಎಂದರೆ ಕಡಿಮೆ ಹಿಮ: ಹಿಮದ ಹೊದಿಕೆ {i0} % ನಿಂದ {i1} % ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ, ಕಪ್ಪಾದ ಸಾಗರ ಹೆಚ್ಚು ಬೆಳಕು ಹೀರುತ್ತದೆ, ಒಟ್ಟು ಬದಲಾವಣೆ {f} °C ಆಗುತ್ತದೆ. ಈ ಸರಳ ಮಾದರಿಯಲ್ಲಿ ಪ್ರತಿಪುಷ್ಟಿ ಬದಲಾವಣೆಯನ್ನು ಸುಮಾರು ದ್ವಿಗುಣಗೊಳಿಸುತ್ತದೆ.",
  "t3.albedo":"ಮಂಜುಗಡ್ಡೆ ಮತ್ತು ಹಿಮ ಹೆಚ್ಚಿನ ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತವೆ (ಆಲ್ಬೆಡೊ ಸುಮಾರು 0.6 ರಿಂದ 0.9); ತೆರೆದ ಸಾಗರ ಕೇವಲ ಸುಮಾರು 0.06. ಹಿಮ ಕರಗಿದರೆ ಮೇಲ್ಮೈ ಕಪ್ಪಾಗಿ ಹೆಚ್ಚು ಹೀರಿ ಇನ್ನಷ್ಟು ಬಿಸಿಯಾಗುತ್ತದೆ: ಇದು ಧನಾತ್ಮಕ ಪ್ರತಿಪುಷ್ಟಿ. ಭಾಗಶಃ ಇದೇ ಕಾರಣದಿಂದ ಆರ್ಕ್ಟಿಕ್ ಜಾಗತಿಕ ಸರಾಸರಿಗಿಂತ ಮೂರು-ನಾಲ್ಕು ಪಟ್ಟು ವೇಗವಾಗಿ ಬಿಸಿಯಾಗುತ್ತಿದೆ. ನೀರಿನ ಆವಿ ಇನ್ನೊಂದು ಧನಾತ್ಮಕ ಪ್ರತಿಪುಷ್ಟಿ: ಬಿಸಿ ಗಾಳಿ ಪ್ರತಿ °C ಗೆ ಸುಮಾರು 7 % ಹೆಚ್ಚು ನೀರಿನ ಆವಿ ಹಿಡಿಯುತ್ತದೆ, ನೀರಿನ ಆವಿ ಹಸಿರುಮನೆ ಅನಿಲ.",
  "t4.albedo":"ಕೇಳಿ: ε ಕಡಿಮೆ ಮಾಡಿ. ಈ ಚಕ್ರ ತಣಿಯುವಿಕೆಯನ್ನೂ ಹೆಚ್ಚಿಸುತ್ತದೆಯೇ? (ಹೌದು: ಹೆಚ್ಚು ಹಿಮ ಹೆಚ್ಚು ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ; ಹಿಮಯುಗಗಳು ಹೀಗೆ ಬೆಳೆದವು.) ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ಇತರ ಪ್ರತಿಪುಷ್ಟಿಗಳು ಯಾವುವು?",
  "t1p":"CO₂ {C} ಪಿಪಿಎಂ ತಲುಪಿದರೆ ಅದು 1850ರ ಮಟ್ಟದ {x} ಪಟ್ಟು; CO₂ ನಿಂದ ಮಾತ್ರ ದೀರ್ಘಾವಧಿ ತಾಪ ಏರಿಕೆ ಸುಮಾರು {d} °C ({s}).",
  "t2p":"ಸೂತ್ರ ಹೇಗೆ: CO₂ ಪ್ರತಿ ಬಾರಿ ದ್ವಿಗುಣವಾದಾಗ ಸುಮಾರು ಅಷ್ಟೇ ತಾಪ ಸೇರುತ್ತದೆ, ಹವಾಮಾನ ಸ್ಥಿರವಾದ ನಂತರ ಸುಮಾರು 3 °C (ಐಪಿಸಿಸಿ ಅತ್ಯುತ್ತಮ ಅಂದಾಜು; ಸಂಭಾವ್ಯ 2.5 ರಿಂದ 4 °C). ಅದಕ್ಕೇ ಇದರಲ್ಲಿ ಲಘುಗಣಕ ಇದೆ.",
  "t3.project":"1850–1900 ಕ್ಕೆ ಹೋಲಿಸಿ 2081–2100 ಕ್ಕೆ ಐಪಿಸಿಸಿ ಸನ್ನಿವೇಶಗಳು: ಅತಿ ಕಡಿಮೆ ಹೊರಸೂಸುವಿಕೆ ಸುಮಾರು 1.4 °C, ಕಡಿಮೆ ಸುಮಾರು 1.8 °C, ಮಧ್ಯಮ ಸುಮಾರು 2.7 °C, ಅತಿ ಹೆಚ್ಚು ಸುಮಾರು 4.4 °C. ಭವಿಷ್ಯದ ಪ್ರಮಾಣ ಮುಖ್ಯವಾಗಿ ಜನರು ಎಷ್ಟು CO₂ ಹೊರಸೂಸುತ್ತಾರೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ; ವಿಜ್ಞಾನಿಗಳು ಒಂದೇ ಭವಿಷ್ಯ ಹೇಳದೆ ಸನ್ನಿವೇಶಗಳನ್ನು ಹೋಲಿಸುತ್ತಾರೆ.",
  "t4.project":"ಕೇಳಿ: ಇಂದಿನ 424 ಪಿಪಿಎಂ ಗೆ ಸೂತ್ರ ಸುಮಾರು 1.7 °C ನೀಡುತ್ತದೆ, ಆದರೆ ಅಳೆದ ತಾಪ ಏರಿಕೆ ಸುಮಾರು 1.2 °C. ಅಂತರ ಏಕೆ? (ಸಾಗರಗಳು ಬಿಸಿಯಾಗಲು ದಶಕಗಳು ಬೇಕು; ಕಲುಷಿತ ಗಾಳಿಯ ಸೂಕ್ಷ್ಮ ಕಣಗಳು ಸ್ವಲ್ಪ ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತವೆ.)",
  "q5":"ಸಮುದ್ರದ ಹಿಮ 60 % ಸೂರ್ಯನ ಬೆಳಕನ್ನು, ತೆರೆದ ಸಾಗರ 6 % ಅನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತವೆ. {S} W/m² ಬೆಳಕು {A} m² ಹಿಮದ ಮೇಲೆ ಬೀಳುತ್ತದೆ; ಅದು ಕರಗಿ ತೆರೆದ ನೀರಾಗುತ್ತದೆ. ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಎಷ್ಟು ಹೆಚ್ಚು ಶಕ್ತಿ ಹೀರುತ್ತದೆ, ಇಡೀ ಪ್ರದೇಶ ಎಷ್ಟು?",
  "a5":"{d} W/m² ಹೆಚ್ಚು; ಇಡೀ ಪ್ರದೇಶಕ್ಕೆ {P} W",
  "q6":"ΔT ≈ 3 °C × log₂(C ÷ 280) ಬಳಸಿ, CO₂ {C} ಪಿಪಿಎಂ ನಲ್ಲಿ ಸ್ಥಿರವಾದರೆ ದೀರ್ಘಾವಧಿ ತಾಪ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.ice":"ಸಮುದ್ರದ ಹಿಮ: ಪ್ರತಿಫಲಿಸುತ್ತದೆ",
  "c.ocean":"ತೆರೆದ ಸಾಗರ: ಹೀರುತ್ತದೆ",
  "c.icepc":"ಹಿಮದ ಹೊದಿಕೆ {f} %",
  "c.l1":"ಹೆಚ್ಚು ಬಿಸಿ",
  "c.l2":"ಹಿಮ ಕರಗುತ್ತದೆ",
  "c.l3":"ಕಪ್ಪು ಮೇಲ್ಮೈ",
  "c.l4":"ಹೆಚ್ಚು ಬೆಳಕು ಹೀರಿಕೆ",
  "c.l1c":"ಹೆಚ್ಚು ತಣ್ಣಗೆ",
  "c.l2c":"ಹಿಮ ಬೆಳೆಯುತ್ತದೆ",
  "c.l3c":"ಹೊಳೆಯುವ ಮೇಲ್ಮೈ",
  "c.l4c":"ಹೆಚ್ಚು ಬೆಳಕು ಪ್ರತಿಫಲನ",
  "c.loop":"ಪ್ರತಿಪುಷ್ಟಿ ಚಕ್ರ",
  "c.nofb":"ಪದರ ಮಾತ್ರ",
  "c.fb":"ಹಿಮ ಪ್ರತಿಪುಷ್ಟಿಯೊಂದಿಗೆ",
  "c.model2":"ಸರಳ ಮಾದರಿ: ಹಿಮ ಮತ್ತು ಸೂರ್ಯನ ಬೆಳಕು ಮಾತ್ರ",
  "c.hist":"ಅಳೆದದ್ದು",
  "c.scen":"ಸನ್ನಿವೇಶ: 2100ರಲ್ಲಿ {C} ಪಿಪಿಎಂ",
  "c.co2ax":"ಗಾಳಿಯಲ್ಲಿ CO₂ (ಪಿಪಿಎಂ)",
  "c.sccap":"ಬಲಭಾಗದ ಗುರುತುಗಳು: ಐಪಿಸಿಸಿ ಸನ್ನಿವೇಶಗಳು (ಅಂದಾಜು)",
  "c.goal15":"1.5 °C ಗುರಿ",
  "c.goal2":"2 °C ಮಿತಿ",
  "c.today":"ಇಂದಿನ CO₂ ಗೆ ಸೂತ್ರ",
  "c.eq":"ದೀರ್ಘಾವಧಿ, CO₂ ಮಾತ್ರ",
  "sw.p1":"2100 ರ ಹೊತ್ತಿಗೆ ಗಾಳಿಯಲ್ಲಿ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (CO₂) {C} ppm ತಲುಪುತ್ತದೆ ಎಂದುಕೊಳ್ಳಿ (ppm: ಹತ್ತು ಲಕ್ಷಕ್ಕೆ ಭಾಗಗಳು, ಅಂದರೆ ಗಾಳಿಯ ಪ್ರತಿ ಹತ್ತು ಲಕ್ಷ ಕಣಗಳಲ್ಲಿ ಎಷ್ಟು CO₂ ಕಣಗಳು). 1850 ರಲ್ಲಿ ಅದು 280 ppm ಇತ್ತು.",
  "sw.p2":"ಹೆಚ್ಚು CO₂ ಭೂಮಿಯ ಶಾಖದ <b>ಪದರವನ್ನು</b> ದಪ್ಪ ಮಾಡುತ್ತದೆ. CO₂ ಪ್ರತಿ ಬಾರಿ <b>ಇಮ್ಮಡಿಯಾದಾಗ</b>, ಗ್ರಹ ನಿಧಾನವಾಗಿ ಸುಮಾರು 3 °C ಬಿಸಿಯಾಗುತ್ತದೆ.",
  "sw.p0":"{C} ÷ 280 = 1: ಹೆಚ್ಚುವರಿ CO₂ ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಹೆಚ್ಚುವರಿ ಬಿಸಿಯಾಗುವಿಕೆ ಇಲ್ಲ</b>.",
  "sw.pW":"{C} ÷ 280 = {x}, ಅಂದರೆ ಇಮ್ಮಡಿಗಳು {k}. ಬಿಸಿಯಾಗುವಿಕೆ ≈ 3 × {k} ≈ ದೀರ್ಘಾವಧಿಯಲ್ಲಿ <b>+{dC} °C</b>, CO₂ ಒಂದರಿಂದಲೇ.",
  "sw.p4":"ಹೋಲಿಸಿ: 1.5 °C ಗುರಿ ಮತ್ತು 2 °C ಮಿತಿ. ಇದು \"{sc}\" ದಾರಿ; ಭವಿಷ್ಯ ಜನರು ಎಷ್ಟು CO₂ ಬಿಡುತ್ತಾರೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ.",
  "sw.pTry":"ಪ್ರಯತ್ನಿಸಿ: CO₂ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಉಷ್ಣಮಾಪಕದ ಕೆಂಪು ಪಟ್ಟಿ 1.5 °C ಮತ್ತು 2 °C ಗೆರೆಗಳನ್ನು ದಾಟುವುದನ್ನು ನೋಡಿ.",
  "sw.a1":"ಈ ಮಾದರಿ ಗ್ರಹದಲ್ಲಿ ಸಮುದ್ರದ ಮಂಜುಗಡ್ಡೆ ಮುಚ್ಚಿರುವ ಭಾಗ {f0} %. ಶಾಖದ ಪದರ (ಹಸಿರುಮನೆ ಅನಿಲಗಳು) ಶಾಖ ಕಿರಣಗಳಲ್ಲಿ {ep} % ಅನ್ನು ತಡೆಯುತ್ತದೆ.",
  "sw.a2":"ಬಿಳಿ ಮಂಜುಗಡ್ಡೆ ಸೂರ್ಯನ ಬೆಳಕನ್ನು <b>ಪ್ರತಿಫಲಿಸುತ್ತದೆ</b>; ಕಪ್ಪು ಸಮುದ್ರ ಅದನ್ನು <b>ಹೀರುತ್ತದೆ</b>. ಬಿಸಿಯಾಗುವಿಕೆ ಮಂಜುಗಡ್ಡೆಯನ್ನು ಕರಗಿಸುತ್ತದೆ, ಕಪ್ಪು ಸಮುದ್ರ ಹೆಚ್ಚು ಹೀರುತ್ತದೆ, ಅದು ಇನ್ನಷ್ಟು ಬಿಸಿಮಾಡುತ್ತದೆ: ಒಂದು <b>ಪ್ರತಿಪುಷ್ಟಿ ಚಕ್ರ</b>.",
  "sw.a0":"ಪದರ ಸಾಮಾನ್ಯ 0.78 ಮಟ್ಟದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆ ಇಲ್ಲ, ಮಂಜುಗಡ್ಡೆ {f0} % ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.",
  "sw.aChg":"ಪದರ ಒಂದೇ ತಾಪಮಾನವನ್ನು {s}{dnf} °C ಬದಲಿಸುತ್ತದೆ. ನಂತರ ಮಂಜುಗಡ್ಡೆಯ ಹೊದಿಕೆ {f0} % ಇಂದ {f1} % ಆಗುತ್ತದೆ, ಒಟ್ಟು ಬದಲಾವಣೆ <b>{s2}{dfb} °C</b> ಆಗುತ್ತದೆ.",
  "sw.a4Up":"ಆದ್ದರಿಂದ ಈ ಚಕ್ರ ಬದಲಾವಣೆಯನ್ನು ಇನ್ನಷ್ಟು ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ.",
  "sw.a4Dn":"ಆದ್ದರಿಂದ ಈ ಚಕ್ರ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲೂ ಬದಲಾವಣೆಯನ್ನು ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ: ಹೆಚ್ಚು ಮಂಜುಗಡ್ಡೆ, ಹೆಚ್ಚು ತಂಪು.",
  "sw.aTry":"ಪ್ರಯತ್ನಿಸಿ: ಪದರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಮೇಲೆ ಕೆಳಗೆ ಸರಿಸಿ, ಕೆಳಗೆ ಬಲಭಾಗದ ಎರಡು ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ.",
  "sw.ex.car":"ಒಂದು ಕಾರು ಸುಡುಬಿಸಿಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.",
  "sw.ex.glass":"ಒಂದು ಗಾಜಿನ ಮನೆಯ ತೋಟ ತಂಪು ಹವಾಮಾನದಲ್ಲಿ ಸಸಿಗಳನ್ನು ಬೆಳೆಸುತ್ತದೆ.",
  "sw.ex.co2":"ಸೂರ್ಯನ ಬೆಳಕು ಇಡೀ ಭೂಮಿಯನ್ನು ಬಿಸಿಮಾಡುತ್ತದೆ.",
  "sw.ex.ice":"ಸೂರ್ಯನ ಬೆಳಕು ಭೂಮಿಯನ್ನು ಬಿಸಿಮಾಡುತ್ತದೆ, ಪರ್ವತದ ಹಿಮನದಿಗಳು ಕರಗುತ್ತಿವೆ.",
  "sw.gGlass":"ನೆಲ ಹೀರುವ ಸೂರ್ಯನ ಬೆಳಕು {I} W/m² (W/m²: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವ್ಯಾಟ್, ಅಂದರೆ ಸಾಮರ್ಥ್ಯ). ಗಾಜು ಶಾಖ ಕಿರಣಗಳಲ್ಲಿ {ep} % ಅನ್ನು ತಡೆಯುತ್ತದೆ.",
  "sw.gAir":"ನೆಲ ಹೀರುವ ಸೂರ್ಯನ ಬೆಳಕು {I} W/m² (W/m²: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವ್ಯಾಟ್, ಅಂದರೆ ಸಾಮರ್ಥ್ಯ). ಗಾಳಿ ಶಾಖ ಕಿರಣಗಳಲ್ಲಿ {ep} % ಅನ್ನು ತಡೆಯುತ್ತದೆ.",
  "sw.raysGlass":"ಸೂರ್ಯನ ಬೆಳಕು ಸುಲಭವಾಗಿ ಒಳಗೆ ಬರುತ್ತದೆ. ಬಿಸಿ ನೆಲ ಕಾಣದ <b>ಶಾಖ ಕಿರಣಗಳನ್ನು</b> ಕಳುಹಿಸುತ್ತದೆ, ಆದರೆ ಗಾಜು ಕೆಲವನ್ನು ಹಿಡಿದು ಒಂದು ಭಾಗವನ್ನು ಮತ್ತೆ ಕೆಳಗೆ ಕಳುಹಿಸುತ್ತದೆ, ಒಂದು <b>ಕಂಬಳಿಯಂತೆ</b>.",
  "sw.raysAir":"ಸೂರ್ಯನ ಬೆಳಕು ಸುಲಭವಾಗಿ ಒಳಗೆ ಬರುತ್ತದೆ. ಬಿಸಿ ನೆಲ ಕಾಣದ <b>ಶಾಖ ಕಿರಣಗಳನ್ನು</b> ಕಳುಹಿಸುತ್ತದೆ, ಆದರೆ CO₂ ಮತ್ತು ನೀರಾವಿಯಂತಹ ಹಸಿರುಮನೆ ಅನಿಲಗಳು ಕೆಲವನ್ನು ಹಿಡಿದು ಒಂದು ಭಾಗವನ್ನು ಮತ್ತೆ ಕೆಳಗೆ ಕಳುಹಿಸುತ್ತವೆ, ಒಂದು <b>ಕಂಬಳಿಯಂತೆ</b>.",
  "sw.noBlanket":"0 % ತಡೆದರೆ ಪದರವೇ ಇಲ್ಲ: ಶಾಖ ಕಿರಣಗಳು = ಸೂರ್ಯನ ಬೆಳಕು = {I} W/m², ನೆಲ <b>{T} °C</b> ನಲ್ಲಿ ಇರುತ್ತದೆ.",
  "sw.blanket":"ನೆಲದಿಂದ ಶಾಖ ಕಿರಣಗಳು = 2 × {I} ÷ (2 − {e}) ≈ {U} W/m², ಮತ್ತೆ ಕೆಳಗೆ ಬರುವುದು {B} W/m². ಪದರ ಇಲ್ಲದಿದ್ದರೆ ತಾಪಮಾನ {T0} °C; ಈಗ <b>{T} °C</b>, ಅಂದರೆ {d} °C ಹೆಚ್ಚು ಬಿಸಿ.",
  "sw.end.car":"ಸುರಕ್ಷತೆ: ಮುಚ್ಚಿದ ಕಾರಿನ ಒಳಗೆ ಒಂದು ಗಂಟೆಯೊಳಗೆ 50 °C ದಾಟಬಹುದು. ಮಗುವನ್ನಾಗಲೀ ಸಾಕುಪ್ರಾಣಿಯನ್ನಾಗಲೀ ನಿಲ್ಲಿಸಿದ ಕಾರಿನಲ್ಲಿ ಎಂದಿಗೂ ಬಿಡಬೇಡಿ.",
  "sw.end.glass":"ಆ ಬೆಚ್ಚಗು ಗಿಡಗಳು ಬೇಗ ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಬಿಸಿ ದಿನಗಳಲ್ಲಿ ಗಾಜಿನ ಮನೆ ಹೆಚ್ಚು ಬಿಸಿಯಾಗದಂತೆ ರೈತರು ಗಾಳಿ ಕಿಂಡಿಗಳನ್ನು ತೆರೆಯುತ್ತಾರೆ.",
  "sw.end.co2":"CO₂ 1850 ರಲ್ಲಿ ಸುಮಾರು 285 ppm ಇಂದ ಇಂದು ಸುಮಾರು 420 ppm ಗೆ ಏರಿದೆ, ಹೆಚ್ಚಾಗಿ ಕಲ್ಲಿದ್ದಲು, ತೈಲ ಮತ್ತು ಅನಿಲ ಸುಡುವುದರಿಂದ. ದಪ್ಪ ಪದರ ಎಂದರೆ ಬಿಸಿ ಭೂಮಿ.",
  "sw.end.ice":"1800 ರ ದಶಕದಿಂದ ಭೂಮಿ ಸುಮಾರು 1.2 °C ಬಿಸಿಯಾಗಿದೆ. ಹೆಚ್ಚಿನ ಪರ್ವತ ಹಿಮನದಿಗಳು ಕುಗ್ಗುತ್ತಿವೆ, ಕರಗುವ ನೆಲದ ಮಂಜುಗಡ್ಡೆ ಸಮುದ್ರ ಮಟ್ಟವನ್ನು ಏರಿಸುತ್ತದೆ.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಪದರ ಹೀರುವುದು\" ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ತಂದು, ತಾಪಮಾನ ಇಳಿಯುವುದನ್ನು ನೋಡಿ."
 }
},
kw:{
  en:{law:["greenhouse effect","greenhouse gas","global warming","climate change","heat-trapping","heat trapping"],
    ex:{car:["closed car","car windows","inside a car","car parked in the sun"],glass:["glasshouse","glass house","greenhouse farm","greenhouse nursery"],co2:["rising co2","co2 graph","co₂ graph","rising co₂","co2 in the air","keeling curve"],ice:["melting glacier","glaciers","ice cap","sea level"],albedo:["ice-albedo","ice albedo","albedo feedback","feedback loop","positive feedback"],project:["climate projection","projection","scenario","by 2100","future warming","climate model"]},
    param:{I:["sunlight"],e:["blanket"]},
    gh:["greenhouse effect","greenhouse gas","global warming","climate change","heat-trapping","heat trapping","glasshouse","glass house","greenhouse farm","ice-albedo","climate projection"]},
  es:{law:["efecto invernadero","gases de efecto invernadero","gas de efecto invernadero","calentamiento global","cambio climático"],
    ex:{car:["coche al sol","coche cerrado","carro al sol"],glass:["invernadero de vidrio","cultivo en invernadero","casa de vidrio"],co2:["aumento del co2","gráfica del co2","co2 en el aire"],ice:["glaciares","deshielo de glaciares","casquete polar","nivel del mar"],albedo:["hielo-albedo","retroalimentación","realimentación"],project:["proyección climática","proyección","escenario","en 2100","calentamiento futuro"]},
    param:{I:["luz solar"],e:["capa"]},
    gh:["efecto invernadero","calentamiento global","cambio climático","invernadero de vidrio","hielo-albedo","proyección climática"]},
  hi:{law:["हरितगृह प्रभाव","ग्रीनहाउस प्रभाव","हरितगृह गैस","ग्रीनहाउस गैस","वैश्विक तापन","ग्लोबल वार्मिंग","जलवायु परिवर्तन"],
    ex:{car:["धूप में खड़ी कार","बंद कार"],glass:["काँच-घर","काँच घर","कांच घर","पॉलीहाउस"],co2:["बढ़ती कार्बन डाइऑक्साइड","बढ़ती co2"],ice:["हिमनद","ग्लेशियर","समुद्र-तल","समुद्र तल"],albedo:["हिम-एल्बिडो","एल्बिडो प्रतिपुष्टि","प्रतिपुष्टि"],project:["जलवायु प्रक्षेपण","प्रक्षेपण","परिदृश्य","2100 तक"]},
    param:{I:["सूर्य-प्रकाश","धूप"],e:["परत"]},
    gh:["हरितगृह प्रभाव","ग्रीनहाउस प्रभाव","हरितगृह गैस","वैश्विक तापन","ग्लोबल वार्मिंग","जलवायु परिवर्तन","हिम-एल्बिडो","जलवायु प्रक्षेपण"]},
  te:{law:["హరితగృహ ప్రభావం","గ్రీన్‌హౌస్ ప్రభావం","హరితగృహ వాయువు","భూతాపం","భూమి వేడెక్కడం","వాతావరణ మార్పు"],
    ex:{car:["ఎండలో కారు","ఎండలో నిలిపిన కారు","మూసిన కారు"],glass:["గాజు గది","గాజు ఇల్లు","పాలీహౌస్"],co2:["పెరుగుతున్న co2","co₂ గ్రాఫ్","కార్బన్ డయాక్సైడ్ గ్రాఫ్"],ice:["హిమానీనద","మంచు కరగ","సముద్ర మట్టం"],albedo:["మంచు-ఆల్బిడో","పునఃప్రభావ"],project:["వాతావరణ అంచనా","అంచనా","2100 నాటికి"]},
    param:{I:["సూర్యకాంతి"],e:["పొర"]},
    gh:["హరితగృహ ప్రభావం","గ్రీన్‌హౌస్ ప్రభావం","హరితగృహ వాయువు","భూతాపం","వాతావరణ మార్పు","మంచు-ఆల్బిడో","వాతావరణ అంచనా"]},
  ta:{law:["பசுமை இல்ல விளைவு","பசுமைக்குடில் விளைவு","பசுமை இல்ல வாயு","புவி வெப்பமயமாதல்","காலநிலை மாற்றம்"],
    ex:{car:["வெயிலில் நிறுத்திய கார","மூடிய கார"],glass:["கண்ணாடி இல்லம","கண்ணாடி வீடு","பசுமைக் குடில"],co2:["உயரும் co2","co₂ வரைபடம்","கார்பன் டைஆக்சைடு வரைபடம்"],ice:["பனியாறு","பனியாறுகள","பனி உருகு","கடல் மட்டம"],albedo:["பனி-ஆல்பிடோ","பின்னூட்ட"],project:["காலநிலை முன்கணிப்பு","முன்கணிப்பு","2100 இல்"]},
    param:{I:["சூரிய ஒளி"],e:["போர்வை"]},
    gh:["பசுமை இல்ல விளைவு","பசுமைக்குடில் விளைவு","பசுமை இல்ல வாயு","புவி வெப்பமயமாதல்","காலநிலை மாற்றம்","பனி-ஆல்பிடோ","காலநிலை முன்கணிப்பு"]},
  kn:{law:["ಹಸಿರುಮನೆ ಪರಿಣಾಮ","ಹಸಿರುಮನೆ ಅನಿಲ","ಜಾಗತಿಕ ತಾಪಮಾನ","ಭೂಮಿಯ ತಾಪಮಾನ ಏರಿಕೆ","ಹವಾಮಾನ ಬದಲಾವಣೆ"],
    ex:{car:["ಬಿಸಿಲಿನಲ್ಲಿ ನಿಂತ ಕಾರು","ಬಿಸಿಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸಿದ ಕಾರು","ಮುಚ್ಚಿದ ಕಾರು"],glass:["ಗಾಜಿನ ಮನೆ","ಪಾಲಿಹೌಸ್"],co2:["ಏರುತ್ತಿರುವ co2","co₂ ನಕ್ಷೆ"],ice:["ಹಿಮನದಿ","ಹಿಮ ಕರಗು","ಸಮುದ್ರ ಮಟ್ಟ"],albedo:["ಹಿಮ-ಆಲ್ಬೆಡೊ","ಪ್ರತಿಪುಷ್ಟಿ"],project:["ಹವಾಮಾನ ಮುನ್ನೋಟ","ಮುನ್ನೋಟ","2100ರ ವೇಳೆಗೆ"]},
    param:{I:["ಸೂರ್ಯನ ಬೆಳಕು"],e:["ಪದರ"]},
    gh:["ಹಸಿರುಮನೆ ಪರಿಣಾಮ","ಹಸಿರುಮನೆ ಅನಿಲ","ಜಾಗತಿಕ ತಾಪಮಾನ","ಹವಾಮಾನ ಬದಲಾವಣೆ","ಹಿಮ-ಆಲ್ಬೆಡೊ","ಹವಾಮಾನ ಮುನ್ನೋಟ"]}
}
});
})(window.TB);
