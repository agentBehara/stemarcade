// Universal Gravitation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='gravity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=6.674e-11, ME=5.972e24, MU={'kg':1,'× 10³ kg':1e3,'× 10²² kg':1e22};
// known bodies: [name key, mass in Earth masses, radius km, colour]
const BODIES=[['earth',1,6371,'#2e7dd7'],['mars',0.107,3390,'#c1440e'],['moon',0.0123,1737,'#9e9e9e'],['jupiter',317.8,69911,'#d4a373']];
const body=M=>BODIES.find(b=>Math.abs(b[1]-M)<=b[1]*0.02)||['planet',M,6371*Math.cbrt(M),'#7e57c2'];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>(n<0?'⁻':'')+String(Math.abs(n)).split('').map(d=>SUP[+d]).join('');
// views: force (default) · g above and below the surface · gravitational potential energy U and potential V
const V=['F = GM·m/r²','g(h), g(d)','U = −GM·m/r'], vi=v=>Math.max(0,V.indexOf(v));
const sci=x=>{ if(!isFinite(x)||x===0) return fmt(x); const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
TB.topic({
id:ID, subj:'phy', ord:12, short:"F = G m₁m₂ ÷ r²",
hint:["mass"],
formula:'F = G·M·m ÷ r²',
fsubRaw:'G = 6.674 × 10⁻¹¹ N·m²/kg² · M⊕ = 5.97 × 10²⁴ kg',
params:{ M:{l:'p.M',u:'M⊕',min:0.01,max:320,step:0.01}, m:{l:'p.m',u:'',min:0.1,max:999,step:0.1}, mu:{l:'p.mu',choice:Object.keys(MU)}, r:{l:'p.r',u:'km',min:1000,max:400000,step:1}, v:{l:'p.v',choice:V} },
examples:[
  {id:'apple',set:{M:1,m:0.1,mu:'kg',r:6371,v:V[0]}},
  {id:'moon',set:{M:1,m:7.35,mu:'× 10²² kg',r:384400,v:V[0]}},
  {id:'sat',set:{M:1,m:1,mu:'× 10³ kg',r:6771,v:V[0]}},
  {id:'planet',set:{M:0.107,m:50,mu:'kg',r:3390,v:V[0]}},
  {id:'core',set:{M:1,m:60,mu:'kg',r:3185,v:V[1]}},
  {id:'rocket',set:{M:1,m:1,mu:'× 10³ kg',r:12742,v:V[2]}}
],
calc(p){ const Mk=p.M*ME, mk=p.m*(MU[p.mu]||1), rm=p.r*1000, Rk=body(p.M)[2], Rm=Rk*1000, GM=G*Mk, g0=GM/(Rm*Rm), ins=rm<Rm;
  // outside: g = GM/r²; inside (shell theorem): only the mass within r pulls, g = g₀ r/R
  const g=ins?g0*rm/Rm:GM/(rm*rm), F=mk*g, U=ins?-GM*mk*(3*Rm*Rm-rm*rm)/(2*Rm*Rm*Rm):-GM*mk/rm, Us=-GM*mk/Rm;
  return {Mk,mk,rm,F,g,F2:G*Mk*mk/(4*rm*rm),v:vi(p.v),Rk,Rm,g0,ins,h:p.r-Rk,d:Rk-p.r,U,Vp:U/mk,Us,dU:U-Us,gs:g0*(1-2*Math.max(p.r-Rk,0)/Rk)}; },
vals(p,r){ const b=body(p.M);
  if(r.v===1) return [[tx('v.M'),sci(r.Mk)+' kg ('+tx('b.'+b[0])+')'],[tx('v.R'),fmt(r.Rk)+' km'],[tx('v.g0'),sci(r.g0)+' m/s²'],[tx(r.ins?'v.d':'v.h'),fmt(Math.abs(r.h))+' km'],[tx('v.g'),sci(r.g)+' m/s²'],[tx('v.gr'),fmt(100*r.g/r.g0,1)+' %']];
  if(r.v===2) return [[tx('v.M'),sci(r.Mk)+' kg ('+tx('b.'+b[0])+')'],[tx('v.m'),sci(r.mk)+' kg'],[tx('v.r'),fmt(p.r)+' km'],[tx('v.U'),sci(r.U)+' J'],[tx('v.V'),sci(r.Vp)+' J/kg'],[tx('v.dU'),sci(r.dU)+' J']];
  return [[tx('v.M'),sci(r.Mk)+' kg ('+tx('b.'+b[0])+')'],[tx('v.m'),sci(r.mk)+' kg'],[tx('v.r'),fmt(p.r)+' km'],[tx('v.F'),sci(r.F)+' N'],[tx('v.g'),sci(r.g)+' m/s²'],[tx('v.F2'),sci(r.F2)+' N']]; },
simple(p,r,ex){ const b=tx('b.'+body(p.M)[0]), out=[], pr=s=>+String(s).replace(/,/g,'');
  let usedSci=false; const big=x=>{ const a=Math.abs(x), sg=x<0?'−':''; if(a===0||(a>=0.001&&a<1e6)) return sg+fmt(a,a<0.01?4:undefined); if(a<1e9) return sg+fmt(a/1e6)+' million'; if(a<1e12) return sg+fmt(a/1e9)+' billion'; usedSci=true; return sg+sci(a); };
  const mk=r.mk, mS=big(mk)+' kg', isE=body(p.M)[0]==='earth';
  out.push({apple:`An apple of ${mS} hangs on a tree`,moon:`The Moon (${mS}) circles the Earth`,sat:`A satellite of ${mS} circles the Earth`,planet:`An explorer of ${mS} stands on a planet`,core:`Imagine a ${mS} person deep inside the Earth`,rocket:`A rocket lifts a ${mS} load`}[ex.id]
    +`, ${fmt(p.r)} km from the centre of ${b}`+(isE?` (its surface is ${fmt(r.Rk)} km from the centre).`:` (${fmt(p.M)} times Earth's mass; surface ${fmt(r.Rk)} km from the centre).`));
  out.push(`Every two masses <b>pull</b> each other. Bigger masses pull harder; farther apart, the pull gets weaker fast: <b>twice as far</b> gives only <b>a quarter</b> of the pull.`);
  if(r.v===1){
    out.push(`Here gravity pulls <b>${big(r.g)} N on each kg</b> (newtons per kilogram). At the surface it is ${big(r.g0)}, so this is ${fmt(100*r.g/r.g0,1)} % of it.`);
    out.push(r.ins?`You are ${fmt(r.d)} km below the surface. Only the part of the planet below you pulls you down; the rest pulls equally from all sides. So the pull falls steadily and is <b>0 at the very centre</b>.`
      :`You are ${fmt(r.h)} km above the surface, so the pull is weaker${r.h>r.Rk?': more than one planet-radius up, it has dropped a lot':''}.`);
    out.push(`Try it: move the distance slider from the centre outwards: the pull grows to the surface, then fades.`); }
  else if(r.v===2){
    out.push(`Lifting something away from ${b} takes energy. To lift this ${mS} from the surface up to here takes <b>${big(r.dU)} J</b> (joules: the unit of energy).`+(r.dU<0?` (Negative: here is below the surface, so it is downhill.)`:''));
    out.push(`Scientists count gravity's stored energy as 0 very far away, so near a planet it is a negative number (${big(r.U)} J here): you would have to add energy to escape.`);
    out.push(`Try it: move the distance slider out and watch the energy needed grow, then level off.`); }
  else {
    const F=r.mk*r.g;
    out.push(`Here gravity pulls ${big(r.g)} N on each kg. So the pull = ${mS.replace(' kg','')} × ${big(r.g)} ${Math.abs(pr(fmt(mk))*pr(fmt(r.g))-pr(fmt(F)))<=Math.abs(F)*1e-9||mk>=1e12||r.g<0.01||F>=1e12?'=':'≈'} <b>${big(r.F)} N</b> (newtons). The ${ {moon:'Moon',planet:'explorer',core:'person',apple:'apple',sat:'satellite',rocket:'load'}[ex.id]} pulls back on ${b} just as hard.`);
    out.push(`At twice the distance it would be a quarter: <b>${big(r.F2)} N</b>.`+(ex.id==='moon'?` This pull keeps the Moon in its orbit.`:ex.id==='sat'?` The satellite and the astronauts are falling around the Earth together, so they float.`:''));
    out.push(`Try it: double the distance slider and watch the pull drop to a quarter.`); }
  if(usedSci) out.splice(out.length-1,0,`(A number like 7.35 × 10²² means 7.35 with the decimal point moved 22 places right: a giant number.)`);
  return out; },
talk(p,r,ex){ const t4=tx('t4.'+ex.id,{g:sci(r.g)}), w=tx('t5',{g:sci(r.g)});
  if(r.v===1) return [tx('g1',{g:sci(r.g),g0:sci(r.g0),pc:fmt(100*r.g/r.g0,1)}),r.ins?tx('g2d',{d:fmt(r.d),R:fmt(r.Rk)}):tx('g2h',{h:fmt(r.h),R:fmt(r.Rk),gs:sci(r.gs)}),tx('g3'),t4,w];
  if(r.v===2) return [tx('u1',{U:sci(r.U),V:sci(r.Vp)}),tx('u2',{dU:sci(r.dU)}),tx('u3'),t4,w];
  return [tx('t1',{F:sci(r.F)}),tx('t2',{F2:sci(r.F2)}),tx('t3'),t4,w]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,'#070b1f','#101a3d'); const done=t>=999, tt=done?1.3:t;
  c.fillStyle='rgba(255,255,255,0.7)'; for(let i=0;i<40;i++){ const x=(i*233)%W, y=(i*137)%300; c.fillRect(x,y,2,2); }
  const b=body(p.M), cx=180, cy=210, Rb=clamp(58+28*Math.cbrt(p.M),44,130), Rkm=b[2];
  const q=Math.max(p.r/Rkm,1), dpx=p.r<Rkm?Rb*clamp(p.r/Rkm,0.08,1):Rb+(560-Rb)*clamp(Math.log10(q)/Math.log10(80),0,1), sx=cx+dpx;
  // gravity reaching out: rings that spread and fade
  for(let k=0;k<3;k++){ const f=((tt*0.35+k/3)%1), R=Rb+f*(dpx+40); c.strokeStyle='rgba(120,180,255,'+(0.35*(1-f)).toFixed(2)+')'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }
  // the big body
  const gr=c.createRadialGradient(cx-Rb*0.3,cy-Rb*0.3,Rb*0.1,cx,cy,Rb); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.25,b[3]); gr.addColorStop(1,'#0b1020'); c.fillStyle=gr; c.beginPath(); c.arc(cx,cy,Rb,0,7); c.fill();
  if(b[0]==='earth'){ c.fillStyle='rgba(76,175,80,0.8)'; c.beginPath(); c.ellipse(cx-Rb*0.25,cy-Rb*0.1,Rb*0.3,Rb*0.45,0.4,0,7); c.fill(); c.beginPath(); c.ellipse(cx+Rb*0.35,cy+Rb*0.3,Rb*0.2,Rb*0.25,0,0,7); c.fill(); }
  // the small body
  let ox=0;
  if(p.r<Rkm){ c.save(); c.strokeStyle='rgba(255,224,130,0.8)'; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Rb,cy); c.stroke(); c.restore(); }
  if(ex.id==='apple'){ c.fillStyle='#6d4c41'; c.fillRect(cx+Rb-4,cy-74,70,12); c.fillStyle='#43a047'; c.beginPath(); c.arc(cx+Rb+60,cy-80,26,0,7); c.fill(); ox=done?0:clamp(46-46*Math.pow((tt%2)/1.4,2),0,46); }
  else if(ex.id==='planet'){ ox=done?0:Math.abs(Math.sin(tt*Math.PI/1.6))*clamp(60/Math.max(r.g,0.3),4,60); }
  if(ex.id==='moon'||ex.id==='sat'){ c.save(); c.strokeStyle='rgba(200,210,255,0.45)'; c.lineWidth=2; c.setLineDash([8,8]); c.lineDashOffset=-tt*30; c.beginPath(); c.arc(cx,cy,dpx,-0.42,0.42); c.stroke(); c.restore(); }
  const bx=sx+ox, sr=ex.id==='moon'?20:ex.id==='sat'?16:12;
  if(ex.id==='apple'){ c.fillStyle='#e53935'; c.beginPath(); c.arc(bx+12,cy,12,0,7); c.fill(); c.fillStyle='#2e7d32'; c.fillRect(bx+20,cy-4,8,3); }
  else if(ex.id==='moon'){ c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(bx,cy,20,0,7); c.fill(); c.fillStyle='#90a4ae'; [[-6,-5,5],[7,4,4],[-2,9,3]].forEach(([a,b2,rr2])=>{ c.beginPath(); c.arc(bx+a,cy+b2,rr2,0,7); c.fill(); }); }
  else if(ex.id==='sat'){ c.fillStyle='#b0bec5'; c.fillRect(bx-8,cy-8,16,16); c.fillStyle='#1e88e5'; c.fillRect(bx-34,cy-5,22,10); c.fillRect(bx+12,cy-5,22,10); }
  else if(ex.id==='rocket'){ const fl=done?1:0.6+0.4*Math.abs(Math.sin(tt*9)); c.fillStyle='#ff9800'; c.beginPath(); c.moveTo(bx-14,cy-7); c.lineTo(bx-14-22*fl,cy); c.lineTo(bx-14,cy+7); c.fill();
    c.fillStyle='#eceff1'; c.fillRect(bx-14,cy-9,30,18); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(bx+16,cy-9); c.lineTo(bx+32,cy); c.lineTo(bx+16,cy+9); c.fill(); }
  else { c.save(); c.translate(bx,cy); c.rotate(Math.PI/2); person(c,0,0,0.8,'#ffb74d'); c.restore(); }
  // equal and opposite pulls
  const len=clamp(26+9*Math.log10(1+r.F),26,120), Fs='F = '+sci(r.F)+' N';
  arrow(c,bx+(ex.id==='apple'?12:0),cy-44,bx+(ex.id==='apple'?12:0)-len,cy-44,THEME.force,null,5);
  arrow(c,cx,cy+Rb*0.35,cx+Math.min(len,Rb+dpx*0.4),cy+Rb*0.35,THEME.force,null,5);
  label(c,Fs,bx,cy-78,THEME.force,17);
  label(c,tx('b.'+b[0]),cx,cy+Rb+18,THEME.ink,15);
  // r from centre to centre
  const yr=cy+Rb+50; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cx,yr); c.lineTo(sx,yr); c.moveTo(cx,yr-7); c.lineTo(cx,yr+7); c.moveTo(sx,yr-7); c.lineTo(sx,yr+7); c.stroke();
  c.setLineDash([3,4]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx,yr); c.moveTo(sx,cy+sr); c.lineTo(sx,yr); c.stroke(); c.setLineDash([]);
  label(c,'r = '+fmt(p.r)+' km',(cx+sx)/2,yr+20,THEME.gold,16);
  if(r.v){ // g(r) or U(r) from the centre to 4R: inside and outside the body, the current point in gold
    const gx=600, gy=r.v===1?510:410, gw=320, gh=r.v===1?120:100, X=v=>gx+gw*v/4, fg=v=>v<1?v:1/(v*v), fu=v=>v<1?(3-v*v)/2:1/v;
    c.fillStyle=THEME.panel; rr(c,gx-14,r.v===1?gy-gh-22:gy-24,gw+28,gh+50,10); c.fill();
    const Y=v=>r.v===1?gy-gh*v:gy+gh*v/1.5, f=r.v===1?fg:fu, k=done?1:clamp((tt%5)/2.5,0,1);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,r.v===1?gy-gh-8:gy+gh+8); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(1),gy); c.lineTo(X(1),Y(f(1))); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=80*k;i++){ const v=4*i/80; i?c.lineTo(X(v),Y(f(v))):c.moveTo(X(v),Y(f(v))); } c.stroke();
    const u=clamp(p.r/Rkm,0,4); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u),Y(f(u)),7,0,7); c.fill();
    label(c,r.v===1?'g = '+sci(r.g):'U = '+sci(r.U)+' J',clamp(X(u)+10,gx+70,gx+gw-60),r.v===1?Y(f(u))-20:Y(f(u))+22,THEME.gold,14);
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(r.v===1?'g':'U',gx-12,r.v===1?gy-gh-14:gy+gh+16); c.fillText('r',gx+gw+4,gy);
    c.textAlign='center'; c.fillText('R',X(1),r.v===1?gy+12:gy-12); c.fillText('4R',X(4)-8,r.v===1?gy+12:gy-12);
    readout(c,r.v===1?[r.ins?'g = g₀ (1 − d/R)':'g = g₀ R² ÷ r²','g = '+sci(r.g)+' m/s²','g₀ = '+sci(r.g0)+' m/s²']:['U = −GM·m ÷ r','U = '+sci(r.U)+' J','V = U ÷ m = '+sci(r.Vp)+' J/kg'],W,16);
    return; }
  // inverse-square graph: F against r, current point and 2r
  const gx=600, gy=510, gw=320, gh=120, xr=v=>gx+gw*(v-0.5)/3.5, yF=v=>gy-gh*clamp(v,0,4)/4;
  c.fillStyle=THEME.panel; rr(c,gx-14,gy-gh-22,gw+28,gh+40,10); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  const k=done?1:clamp((tt%5)/2.5,0,1); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60*k;i++){ const v=0.5+3.5*i/60; i?c.lineTo(xr(v),yF(1/(v*v))):c.moveTo(xr(v),yF(1/(v*v))); } c.stroke();
  [[1,1,'r · F'],[2,0.25,'2r · F/4']].forEach(([v,f,s])=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(xr(v),yF(f),7,0,7); c.fill(); label(c,s,xr(v)+12,yF(f)-16,THEME.gold,14,'left'); });
  c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText('F',gx-12,gy-gh-14); c.fillText('r',gx+gw+4,gy);
  readout(c,['F = G·M·m ÷ r²',Fs,'g = '+sci(r.g)+' m/s²'],W,16);
},
problems(p,r){
  let cur={from:true,q:tx('q1',{M:sci(r.Mk),m:sci(r.mk),r:fmt(p.r)}),steps:['F = G × M × m ÷ r²',`r = ${fmt(p.r)} km = ${sci(r.rm)} m`,`F = 6.674 × 10⁻¹¹ × ${sci(r.Mk)} × ${sci(r.mk)} ÷ (${sci(r.rm)})²`],ans:`F = ${sci(r.F)} N`};
  const F2=pick([36,72,144]), k2=pick([2,3]);
  const q2={q:tx('q2',{F:F2,k:k2}),steps:['F ∝ 1 ÷ r²',`F₂ = ${F2} ÷ ${k2}² = ${F2} ÷ ${k2*k2}`],ans:`F₂ = ${fmt(F2/(k2*k2))} N`};
  const m1=pick([40,50,60]), m2=pick([50,60,70]);
  const q3={q:tx('q3',{m1,m2}),steps:['F = G × m₁ × m₂ ÷ r²',`F = 6.674 × 10⁻¹¹ × ${m1} × ${m2} ÷ 1²`],ans:`F = ${sci(G*m1*m2)} N`};
  const [a4,b4]=pick([[4,2],[9,3],[2,2],[0.5,1],[8,2]]), g4=9.8*a4/(b4*b4);
  const q4={q:tx('q4',{a:a4,b:b4}),steps:['g = G × M ÷ R², g ∝ M ÷ R²',`g = 9.8 × ${a4} ÷ ${b4}² = ${fmt(g4)} m/s²`,`W = m × g = 50 × ${fmt(g4)}`],ans:`g = ${fmt(g4)} m/s², W = ${fmt(50*g4)} N`};
  if(r.v===1) cur={from:true,q:tx('q1g',{M:sci(r.Mk),R:fmt(r.Rk),r:fmt(p.r)}),steps:['g₀ = G × M ÷ R² = '+sci(r.g0)+' m/s²',r.ins?`r < R: g = g₀ × r ÷ R = ${sci(r.g0)} × ${fmt(p.r)} ÷ ${fmt(r.Rk)}`:`r ≥ R: g = G × M ÷ r² = g₀ × (${fmt(r.Rk)} ÷ ${fmt(p.r)})²`],ans:`g = ${sci(r.g)} m/s²`};
  if(r.v===2) cur={from:true,q:tx('q1u',{M:sci(r.Mk),m:sci(r.mk),r:fmt(p.r)}),steps:[r.ins?'r < R: U = −GM·m(3R² − r²) ÷ 2R³':'U = −G × M × m ÷ r',`U = ${sci(r.U)} J`,`V = U ÷ m = ${sci(r.Vp)} J/kg`],ans:`U = ${sci(r.U)} J`};
  const [w5,h5]=pick([['h',1600],['h',3200],['d',1600],['d',3200]]), g5=w5==='h'?9.8*Math.pow(6400/(6400+h5),2):9.8*(1-h5/6400);
  const q5={q:tx(w5==='h'?'q5h':'q5d',{h:h5}),steps:[w5==='h'?'g = g₀ × R² ÷ (R + h)²':'g = g₀ × (1 − d ÷ R)',w5==='h'?`g = 9.8 × (6400 ÷ ${6400+h5})²`:`g = 9.8 × (1 − ${h5} ÷ 6400)`],ans:`g = ${fmt(g5)} m/s²`};
  const m6=pick([100,200,500]);
  const q6={q:tx('q6',{m:m6}),steps:['U = −G × M × m ÷ r, G × M = g × R²','ΔU = G × M × m × (1 ÷ R − 1 ÷ 2R) = m × g × R ÷ 2',`ΔU = ${m6} × 9.8 × 6.4 × 10⁶ ÷ 2`],ans:`ΔU = ${sci(m6*9.8*6.4e6/2)} J`};
  const m7=pick([40,50,60]), a7=pick([2,3,4]);
  const q7={q:tx('q7',{m:m7,a:a7}),steps:['N = m × (g − a)',`N = ${m7} × (9.8 − ${a7}) = ${fmt(m7*(9.8-a7))} N`,tx('s7')],ans:`N = ${fmt(m7*(9.8-a7))} N; N = 0`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
pickEx(x){ const K=this.KW, has=(l)=>(l||[]).some(w=>x.q.includes(w)); return has(K.onmoon)||has(K.onmars)||has(K.onjup)?this.examples[3]:null; },
parse(q,nums,setP,x){
  const K=x.KW, p=x.p, raw=x.raw.toLowerCase();
  const on=[['onmoon',2],['onmars',1],['onjup',3],['onearth',0]].find(([k])=>x.has(q,K[k]));
  if(on){ const b=BODIES[on[1]]; setP('M',b[1],tx('und.planet',{b:tx('b.'+b[0]),M:fmt(b[1]),r:fmt(b[2])})); setP('r',b[2]); }
  // masses: "7.35 × 10²² kg" (the shared parser splits it, so those numbers are taken here) and plain kg
  const ms=[]; const sre=/(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*10\s*\^?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+|\d+)/g; let m;
  while((m=sre.exec(raw))){ const e=+m[2].split('').map(ch=>SUP.includes(ch)?SUP.indexOf(ch):ch).join(''); ms.push(+m[1]*Math.pow(10,e)); const a=m.index, z=a+m[0].length+12;
    nums.forEach(n=>{ if(n.at>=a&&n.at<z) n.kind='used'; }); }
  x.byKind('mass').forEach(n=>ms.push(n.v*n.f));
  const setm=v=>{ p.mu=v>=1e20?'× 10²² kg':v>=1000?'× 10³ kg':'kg'; setP('m',v/MU[p.mu],tx('und.m',{m:sci(v)})); };
  const setM=v=>setP('M',v/ME,tx('und.M',{M:sci(v)}));
  ms.sort((a,b)=>b-a);
  if(ms.length>=2&&ms[0]>=1e21){ setM(ms[0]); setm(ms[1]); }
  else if(ms.length){ if(ms[0]>=1e23&&x.ex.id!=='moon') setM(ms[0]); else setm(ms[0]); }
  // distances in km; "… km above / high" adds the radius of the body
  const kre=/(\d+(?:\.\d+)?)\s*(km|kilomet|किमी|किलोमीटर|కి\.?మీ|కిలోమీటర|கி\.?மீ|கிலோமீட்டர்|ಕಿ\.?ಮೀ|ಕಿಲೋಮೀಟರ್)/;
  const deep=x.has(q,K.below);
  if(x.has(q,K.vpot)) setP('v',V[2],tx('und.vu')); else if(deep||x.has(q,K.vg)) setP('v',V[1],tx('und.vg'));
  if((m=kre.exec(q))){ const v=+m[1]; const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used';
    if(deep){ const R=body(p.M)[2]; setP('r',Math.max(1000,Math.round(R-v)),tx('und.d',{d:fmt(v),r:fmt(Math.round(R-v))})); }
    else if(x.has(q,K.above)){ const R=body(p.M)[2]; setP('r',Math.round(R+v),tx('und.h',{h:fmt(v),r:fmt(Math.round(R+v))})); } else setP('r',v); }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","an apple of 0.1 kg falling to the Earth","apple",{"M":1,"m":0.1,"mu":"kg","r":6371}],
  ["en","the Moon, 7.35 × 10²² kg, orbits 384400 km from the Earth","moon",{"M":1,"m":7.35,"mu":"× 10²² kg","r":384400}],
  ["en","now halve the distance","moon",{"r":192200}],
  ["en","a 1000 kg satellite orbiting 400 km above the Earth","sat",{"M":1,"m":1,"mu":"× 10³ kg","r":6771}],
  ["en","a 50 kg student standing on Mars","planet",{"M":0.107,"m":50,"mu":"kg","r":3390}],
  ["en","the same student on Jupiter","planet",{"M":317.8,"r":69911}],
  ["es","un satélite de 1000 kg en órbita a 400 km de altura","sat",{"M":1,"m":1,"mu":"× 10³ kg","r":6771}],
  ["es","una estudiante de 50 kg en Marte","planet",{"M":0.107,"m":50,"r":3390}],
  ["hi","पृथ्वी पर गिरता 0.1 किलो का सेब","apple",{"M":1,"m":0.1,"mu":"kg","r":6371}],
  ["hi","चंद्रमा पृथ्वी से 384400 किमी दूर परिक्रमा करता है","moon",{"M":1,"r":384400}],
  ["te","అంగారకుడిపై 50 కిలోల విద్యార్థి","planet",{"M":0.107,"m":50,"mu":"kg","r":3390}],
  ["te","1000 కిలోల ఉపగ్రహం భూమికి 400 కి.మీ ఎత్తులో","sat",{"M":1,"m":1,"mu":"× 10³ kg","r":6771}],
  ["ta","பூமியை நோக்கி விழும் 0.1 கிலோ ஆப்பிள்","apple",{"M":1,"m":0.1,"mu":"kg","r":6371}],
  ["ta","நிலா பூமியிலிருந்து 384400 கி.மீ தொலைவில் சுற்றுகிறது","moon",{"M":1,"r":384400}],
  ["kn","ಮಂಗಳನ ಮೇಲೆ 50 ಕಿಲೋ ವಿದ್ಯಾರ್ಥಿ","planet",{"M":0.107,"m":50,"mu":"kg","r":3390}],
  ["kn","ಚಂದ್ರ ಭೂಮಿಯಿಂದ 384400 ಕಿ.ಮೀ ದೂರದಲ್ಲಿ ಸುತ್ತುತ್ತಾನೆ","moon",{"M":1,"r":384400}],
  ["en","gravitational pull on a 60 kg miner halfway to the centre of the Earth, 3186 km deep","core",{"M":1,"m":60,"mu":"kg","r":3185,"v":"g(h), g(d)"}],
  ["en","gravitational potential energy of a 1000 kg payload lifted by a rocket to 6371 km above the Earth","rocket",{"M":1,"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}],
  ["es","atracción gravitatoria sobre un minero de 60 kg a medio camino del centro de la Tierra, a 3186 km de profundidad","core",{"M":1,"m":60,"r":3185,"v":"g(h), g(d)"}],
  ["es","energía potencial gravitatoria de una carga de 1000 kg que un cohete sube a 6371 km de altura","rocket",{"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}],
  ["hi","पृथ्वी के केंद्र तक आधे रास्ते पर 60 किलो के खनिक पर गुरुत्वाकर्षण, 3186 किमी गहराई पर","core",{"M":1,"m":60,"r":3185,"v":"g(h), g(d)"}],
  ["hi","रॉकेट द्वारा 6371 किमी ऊँचाई तक उठाए गए 1000 किलो भार की गुरुत्वीय स्थितिज ऊर्जा","rocket",{"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}],
  ["te","భూకేంద్రానికి సగం దారిలో 3186 కి.మీ లోతులో 60 కిలోల గని కార్మికుడిపై గురుత్వ బలం","core",{"M":1,"m":60,"r":3185,"v":"g(h), g(d)"}],
  ["te","రాకెట్ 6371 కి.మీ ఎత్తుకు తీసుకెళ్ళిన 1000 కిలోల భారం గురుత్వ స్థితిజ శక్తి","rocket",{"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}],
  ["ta","பூமியின் மையத்துக்குப் பாதி வழியில் 3186 கி.மீ ஆழத்தில் 60 கிலோ சுரங்கத் தொழிலாளி மீது ஈர்ப்பு விசை","core",{"M":1,"m":60,"r":3185,"v":"g(h), g(d)"}],
  ["ta","ராக்கெட் 6371 கி.மீ உயரத்துக்குத் தூக்கிய 1000 கிலோ சுமையின் ஈர்ப்பு நிலை ஆற்றல்","rocket",{"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}],
  ["kn","ಭೂಕೇಂದ್ರಕ್ಕೆ ಅರ್ಧ ದಾರಿಯಲ್ಲಿ 3186 ಕಿ.ಮೀ ಆಳದಲ್ಲಿ 60 ಕಿಲೋ ಗಣಿ ಕಾರ್ಮಿಕನ ಮೇಲೆ ಗುರುತ್ವ ಬಲ","core",{"M":1,"m":60,"r":3185,"v":"g(h), g(d)"}],
  ["kn","ರಾಕೆಟ್ 6371 ಕಿ.ಮೀ ಎತ್ತರಕ್ಕೆ ಎತ್ತಿದ 1000 ಕಿಲೋ ಭಾರದ ಗುರುತ್ವ ಸ್ಥಿತಿ ಶಕ್ತಿ","rocket",{"m":1,"mu":"× 10³ kg","r":12742,"v":"U = −GM·m/r"}]
],
// every string, by language; keys are written without the "gravity." prefix
i18n:{
 en:{
  "name":"Universal Gravitation",
  "idea":"Every two masses attract each other. The pull grows with both masses and falls with the square of the distance between their centres.",
  "p.M":"big body's mass M","p.m":"small body's mass m (number)","p.mu":"unit of m","p.r":"distance r between centres",
  "ex.apple":"🍎 Apple and the Earth","ex.moon":"🌙 The Moon's orbit","ex.sat":"🛰️ Satellite above the Earth","ex.planet":"🪐 Weight on another planet",
  "b.earth":"Earth","b.mars":"Mars","b.moon":"Moon","b.jupiter":"Jupiter","b.planet":"planet",
  "v.M":"mass M","v.m":"mass m","v.r":"distance r","v.F":"force F (on each body)","v.g":"g = F ÷ m here","v.F2":"F at twice the distance",
  "t1":"F = G·M·m ÷ r² = {F} N. Both bodies feel this same pull, towards each other.",
  "t2":"Inverse square: double r and F falls to a quarter, {F2} N; triple r and it falls to a ninth.",
  "t3":"Ask: why don't we feel the pull of a friend sitting next to us? (G is tiny: only a huge mass like a planet gives a big force.)",
  "t4.apple":"Newton saw that the pull that brings the apple down also holds the Moon in orbit. Here g = F ÷ m = {g} m/s².",
  "t4.moon":"This pull bends the Moon's path into an orbit; without it the Moon would fly off in a straight line. At the Moon's distance g is only {g} m/s².",
  "t4.sat":"At this distance g is still {g} m/s². Astronauts float because they and their station are falling around the Earth together.",
  "t4.planet":"Your mass is the same everywhere, but your weight is not: here g = {g} m/s², on Earth 9.8 m/s².",
  "q1":"On the board: M = {M} kg, m = {m} kg, r = {r} km. Find the gravitational force between them.",
  "q2":"Two bodies pull each other with {F} N. The distance between them becomes {k} times as large. Find the new force.",
  "q3":"Two students of {m1} kg and {m2} kg sit 1 m apart. Find the gravitational force between them.",
  "q4":"A planet has {a} times the Earth's mass and {b} times its radius. Find g there and the weight of a 50 kg student.",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"{h} km above the surface → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"view","ex.core":"🕳️ Halfway to Earth's centre","ex.rocket":"🚀 Rocket lifting a payload","v.R":"radius R of the body","v.g0":"g₀ at the surface","v.d":"depth d below the surface","v.h":"height h above the surface","v.gr":"g as a share of g₀","v.U":"potential energy U","v.V":"gravitational potential V","v.dU":"ΔU from the surface to here","t5":"Weightlessness: in free fall (a lift whose cable snaps, an orbiting station) the floor falls as fast as you, so it pushes back with N = m(g − a) = 0, even though g = {g} m/s² here.","g1":"Here g = {g} m/s², which is {pc} % of g₀ = {g0} m/s² at the surface.","g2d":"Below the surface only the mass inside your radius pulls you: g = g₀(1 − d/R). At depth d = {d} km of R = {R} km, g has fallen in a straight line, and at the centre g = 0.","g2h":"Above the surface g = g₀R²/(R + h)², falling as an inverse square. For a small height h ≪ R, g ≈ g₀(1 − 2h/R); here h = {h} km of R = {R} km, so this rule gives {gs} m/s².","g3":"Ask: where is g largest? (At the surface: it falls both as you go up and as you go down, and it is zero at the centre.)","u1":"U = −GM·m/r = {U} J, and the potential V = −GM/r = U/m = {V} J/kg.","u2":"U is negative because we take U = 0 far away (r → ∞). Lifting m from the surface to here raises U by {dU} J. m·g·h works only for heights much smaller than R.","u3":"Ask: why is the potential energy negative? (Work must be done to pull m away to infinity, where U = 0; a bound body has U < 0.)","t4.core":"Inside the Earth the outer shell pulls equally from all sides, so only the inner ball counts: halfway down, g = {g} m/s², about half of 9.8.","t4.rocket":"Fuel must give the payload the energy ΔU = GM·m(1/R − 1/r) to climb so high; out here g is only {g} m/s².","q1g":"On the board: M = {M} kg, R = {R} km, the body is at r = {r} km from the centre. Find g there.","q1u":"On the board: M = {M} kg, m = {m} kg, r = {r} km. Find the gravitational potential energy U and the potential V.","q5h":"g = 9.8 m/s² on the Earth's surface (R = 6400 km). Find g at a height of {h} km.","q5d":"g = 9.8 m/s² on the Earth's surface (R = 6400 km). Find g at a depth of {h} km.","q6":"A {m} kg satellite is lifted from the Earth's surface to a height equal to the Earth's radius (R = 6400 km, g = 9.8 m/s²). Find the gain in potential energy.","q7":"A {m} kg student stands on a weighing scale in a lift that accelerates downwards at {a} m/s². Find the scale reading. What does it read if the cable breaks?","s7":"Cable breaks: a = g, so N = m × (g − g) = 0: weightless.","und.d":"{d} km below the surface → r = {r} km","und.vu":"view: potential energy U","und.vg":"view: g above and below the surface"
 },
 es:{
  "name":"Gravitación universal",
  "idea":"Dos masas cualesquiera se atraen. La atracción crece con las dos masas y disminuye con el cuadrado de la distancia entre sus centros.",
  "p.M":"masa del cuerpo grande M","p.m":"masa del cuerpo pequeño m (número)","p.mu":"unidad de m","p.r":"distancia r entre centros",
  "ex.apple":"🍎 La manzana y la Tierra","ex.moon":"🌙 La órbita de la Luna","ex.sat":"🛰️ Satélite sobre la Tierra","ex.planet":"🪐 Peso en otro planeta",
  "b.earth":"Tierra","b.mars":"Marte","b.moon":"Luna","b.jupiter":"Júpiter","b.planet":"planeta",
  "v.M":"masa M","v.m":"masa m","v.r":"distancia r","v.F":"fuerza F (sobre cada cuerpo)","v.g":"g = F ÷ m aquí","v.F2":"F al doble de distancia",
  "t1":"F = G·M·m ÷ r² = {F} N. Los dos cuerpos sienten la misma atracción, uno hacia el otro.",
  "t2":"Cuadrado inverso: si r se duplica, F baja a la cuarta parte, {F2} N; si r se triplica, a la novena parte.",
  "t3":"Pregunta: ¿por qué no sentimos la atracción de un compañero sentado a nuestro lado? (G es diminuta: solo una masa enorme, como un planeta, da una fuerza grande.)",
  "t4.apple":"Newton vio que la fuerza que hace caer la manzana es la misma que mantiene a la Luna en órbita. Aquí g = F ÷ m = {g} m/s².",
  "t4.moon":"Esta atracción curva el camino de la Luna en una órbita; sin ella, la Luna saldría en línea recta. A la distancia de la Luna g es solo {g} m/s².",
  "t4.sat":"A esta distancia g aún vale {g} m/s². Los astronautas flotan porque ellos y su estación caen juntos alrededor de la Tierra.",
  "t4.planet":"Tu masa es la misma en todas partes, pero tu peso no: aquí g = {g} m/s², en la Tierra 9.8 m/s².",
  "q1":"En la pizarra: M = {M} kg, m = {m} kg, r = {r} km. Halla la fuerza gravitatoria entre ellos.",
  "q2":"Dos cuerpos se atraen con {F} N. La distancia entre ellos se hace {k} veces mayor. Halla la nueva fuerza.",
  "q3":"Dos estudiantes de {m1} kg y {m2} kg están sentados a 1 m. Halla la fuerza gravitatoria entre ellos.",
  "q4":"Un planeta tiene {a} veces la masa de la Tierra y {b} veces su radio. Halla g allí y el peso de un estudiante de 50 kg.",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"{h} km sobre la superficie → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"vista","ex.core":"🕳️ A medio camino del centro de la Tierra","ex.rocket":"🚀 Cohete que eleva una carga","v.R":"radio R del cuerpo","v.g0":"g₀ en la superficie","v.d":"profundidad d bajo la superficie","v.h":"altura h sobre la superficie","v.gr":"g como parte de g₀","v.U":"energía potencial U","v.V":"potencial gravitatorio V","v.dU":"ΔU desde la superficie hasta aquí","t5":"Ingravidez: en caída libre (un ascensor con el cable roto, una estación en órbita) el suelo cae tan rápido como tú y empuja con N = m(g − a) = 0, aunque aquí g = {g} m/s².","g1":"Aquí g = {g} m/s², que es el {pc} % de g₀ = {g0} m/s² en la superficie.","g2d":"Bajo la superficie solo atrae la masa que queda dentro de tu radio: g = g₀(1 − d/R). A la profundidad d = {d} km de R = {R} km, g ha bajado en línea recta, y en el centro g = 0.","g2h":"Sobre la superficie g = g₀R²/(R + h)², baja como un cuadrado inverso. Para una altura pequeña h ≪ R, g ≈ g₀(1 − 2h/R); aquí h = {h} km de R = {R} km, y esta regla da {gs} m/s².","g3":"Pregunta: ¿dónde es g mayor? (En la superficie: disminuye al subir y al bajar, y en el centro vale cero.)","u1":"U = −GM·m/r = {U} J, y el potencial V = −GM/r = U/m = {V} J/kg.","u2":"U es negativa porque tomamos U = 0 muy lejos (r → ∞). Subir m desde la superficie hasta aquí aumenta U en {dU} J. m·g·h solo sirve para alturas mucho menores que R.","u3":"Pregunta: ¿por qué la energía potencial es negativa? (Hay que hacer trabajo para llevar m hasta el infinito, donde U = 0; un cuerpo ligado tiene U < 0.)","t4.core":"Dentro de la Tierra la capa exterior tira igual desde todos los lados, así que solo cuenta la esfera interior: a mitad de camino, g = {g} m/s², casi la mitad de 9.8.","t4.rocket":"El combustible debe dar a la carga la energía ΔU = GM·m(1/R − 1/r) para subir tanto; aquí arriba g es solo {g} m/s².","q1g":"En la pizarra: M = {M} kg, R = {R} km, el cuerpo está a r = {r} km del centro. Halla g allí.","q1u":"En la pizarra: M = {M} kg, m = {m} kg, r = {r} km. Halla la energía potencial gravitatoria U y el potencial V.","q5h":"g = 9.8 m/s² en la superficie de la Tierra (R = 6400 km). Halla g a una altura de {h} km.","q5d":"g = 9.8 m/s² en la superficie de la Tierra (R = 6400 km). Halla g a una profundidad de {h} km.","q6":"Un satélite de {m} kg se eleva desde la superficie hasta una altura igual al radio de la Tierra (R = 6400 km, g = 9.8 m/s²). Halla el aumento de energía potencial.","q7":"Un estudiante de {m} kg está sobre una báscula en un ascensor que acelera hacia abajo a {a} m/s². Halla la lectura de la báscula. ¿Qué marca si se rompe el cable?","s7":"Se rompe el cable: a = g, así que N = m × (g − g) = 0: ingravidez.","und.d":"{d} km bajo la superficie → r = {r} km","und.vu":"vista: energía potencial U","und.vg":"vista: g sobre y bajo la superficie"
 },
 hi:{
  "name":"गुरुत्वाकर्षण का सार्वत्रिक नियम",
  "idea":"कोई भी दो द्रव्यमान एक-दूसरे को आकर्षित करते हैं। यह बल दोनों द्रव्यमानों के साथ बढ़ता है और उनके केंद्रों की दूरी के वर्ग के साथ घटता है।",
  "p.M":"बड़े पिंड का द्रव्यमान M","p.m":"छोटे पिंड का द्रव्यमान m (संख्या)","p.mu":"m का मात्रक","p.r":"केंद्रों के बीच दूरी r",
  "ex.apple":"🍎 सेब और पृथ्वी","ex.moon":"🌙 चंद्रमा की कक्षा","ex.sat":"🛰️ पृथ्वी के ऊपर उपग्रह","ex.planet":"🪐 दूसरे ग्रह पर भार",
  "b.earth":"पृथ्वी","b.mars":"मंगल","b.moon":"चंद्रमा","b.jupiter":"बृहस्पति","b.planet":"ग्रह",
  "v.M":"द्रव्यमान M","v.m":"द्रव्यमान m","v.r":"दूरी r","v.F":"बल F (हर पिंड पर)","v.g":"यहाँ g = F ÷ m","v.F2":"दोगुनी दूरी पर F",
  "t1":"F = G·M·m ÷ r² = {F} N। दोनों पिंड यही बल एक-दूसरे की ओर अनुभव करते हैं।",
  "t2":"व्युत्क्रम वर्ग: r दोगुनी करने पर F एक-चौथाई, {F2} N रह जाता है; r तिगुनी करने पर नौवाँ भाग।",
  "t3":"पूछिए: पास बैठे मित्र का आकर्षण हमें क्यों महसूस नहीं होता? (G बहुत छोटा है: केवल ग्रह जैसा विशाल द्रव्यमान ही बड़ा बल देता है।)",
  "t4.apple":"न्यूटन ने देखा कि जो बल सेब को नीचे लाता है वही चंद्रमा को कक्षा में रखता है। यहाँ g = F ÷ m = {g} m/s²।",
  "t4.moon":"यह आकर्षण चंद्रमा के पथ को कक्षा में मोड़ता है; इसके बिना चंद्रमा सीधी रेखा में दूर चला जाता। चंद्रमा की दूरी पर g केवल {g} m/s² है।",
  "t4.sat":"इस दूरी पर भी g = {g} m/s² है। अंतरिक्ष यात्री इसलिए तैरते हैं क्योंकि वे और उनका स्टेशन साथ-साथ पृथ्वी के चारों ओर गिर रहे हैं।",
  "t4.planet":"आपका द्रव्यमान हर जगह वही रहता है, पर भार नहीं: यहाँ g = {g} m/s², पृथ्वी पर 9.8 m/s²।",
  "q1":"बोर्ड पर: M = {M} kg, m = {m} kg, r = {r} km। उनके बीच गुरुत्वाकर्षण बल ज्ञात कीजिए।",
  "q2":"दो पिंड एक-दूसरे को {F} N से आकर्षित करते हैं। उनके बीच की दूरी {k} गुनी हो जाती है। नया बल ज्ञात कीजिए।",
  "q3":"{m1} kg और {m2} kg के दो विद्यार्थी 1 m की दूरी पर बैठे हैं। उनके बीच गुरुत्वाकर्षण बल ज्ञात कीजिए।",
  "q4":"एक ग्रह का द्रव्यमान पृथ्वी का {a} गुना और त्रिज्या {b} गुनी है। वहाँ g और 50 kg के विद्यार्थी का भार ज्ञात कीजिए।",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"सतह से {h} km ऊपर → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"दृश्य","ex.core":"🕳️ पृथ्वी के केंद्र तक आधा रास्ता","ex.rocket":"🚀 भार उठाता रॉकेट","v.R":"पिंड की त्रिज्या R","v.g0":"सतह पर g₀","v.d":"सतह से नीचे गहराई d","v.h":"सतह से ऊपर ऊँचाई h","v.gr":"g, g₀ का कितना भाग","v.U":"स्थितिज ऊर्जा U","v.V":"गुरुत्वीय विभव V","v.dU":"सतह से यहाँ तक ΔU","t5":"भारहीनता: मुक्त पतन में (केबल टूटी लिफ्ट, कक्षा में स्टेशन) फर्श भी आपके साथ उतनी ही तेज़ी से गिरता है, इसलिए वह N = m(g − a) = 0 से धकेलता है, भले ही यहाँ g = {g} m/s² है।","g1":"यहाँ g = {g} m/s² है, जो सतह पर g₀ = {g0} m/s² का {pc} % है।","g2d":"सतह के नीचे केवल आपकी त्रिज्या के भीतर का द्रव्यमान खींचता है: g = g₀(1 − d/R)। R = {R} km में गहराई d = {d} km पर g सीधी रेखा में घटा है, और केंद्र पर g = 0।","g2h":"सतह के ऊपर g = g₀R²/(R + h)², व्युत्क्रम वर्ग से घटता है। कम ऊँचाई h ≪ R पर g ≈ g₀(1 − 2h/R); यहाँ R = {R} km में h = {h} km, तो यह नियम {gs} m/s² देता है।","g3":"पूछिए: g सबसे अधिक कहाँ है? (सतह पर: ऊपर जाने और नीचे जाने दोनों पर घटता है, और केंद्र पर शून्य है।)","u1":"U = −GM·m/r = {U} J, और विभव V = −GM/r = U/m = {V} J/kg।","u2":"U ऋणात्मक है क्योंकि बहुत दूर (r → ∞) U = 0 माना जाता है। m को सतह से यहाँ तक उठाने पर U में {dU} J की वृद्धि होती है। m·g·h केवल R से बहुत कम ऊँचाई के लिए सही है।","u3":"पूछिए: स्थितिज ऊर्जा ऋणात्मक क्यों है? (m को अनंत तक, जहाँ U = 0 है, ले जाने के लिए कार्य करना पड़ता है; बँधे पिंड की U < 0 होती है।)","t4.core":"पृथ्वी के भीतर बाहरी कोश सभी ओर से बराबर खींचता है, इसलिए केवल भीतरी गोला गिना जाता है: आधे रास्ते पर g = {g} m/s², लगभग 9.8 का आधा।","t4.rocket":"इतना ऊपर चढ़ने के लिए ईंधन को भार को ΔU = GM·m(1/R − 1/r) ऊर्जा देनी पड़ती है; यहाँ ऊपर g केवल {g} m/s² है।","q1g":"बोर्ड पर: M = {M} kg, R = {R} km, पिंड केंद्र से r = {r} km पर है। वहाँ g ज्ञात कीजिए।","q1u":"बोर्ड पर: M = {M} kg, m = {m} kg, r = {r} km। गुरुत्वीय स्थितिज ऊर्जा U और विभव V ज्ञात कीजिए।","q5h":"पृथ्वी की सतह पर g = 9.8 m/s² (R = 6400 km)। {h} km की ऊँचाई पर g ज्ञात कीजिए।","q5d":"पृथ्वी की सतह पर g = 9.8 m/s² (R = 6400 km)। {h} km की गहराई पर g ज्ञात कीजिए।","q6":"{m} kg के उपग्रह को पृथ्वी की सतह से पृथ्वी की त्रिज्या के बराबर ऊँचाई तक उठाया जाता है (R = 6400 km, g = 9.8 m/s²)। स्थितिज ऊर्जा में वृद्धि ज्ञात कीजिए।","q7":"{m} kg का विद्यार्थी लिफ्ट में तौल मशीन पर खड़ा है, लिफ्ट {a} m/s² से नीचे त्वरित हो रही है। मशीन का पाठ्यांक ज्ञात कीजिए। केबल टूटने पर पाठ्यांक क्या होगा?","s7":"केबल टूटी: a = g, तो N = m × (g − g) = 0: भारहीनता।","und.d":"सतह से {d} km नीचे → r = {r} km","und.vu":"दृश्य: स्थितिज ऊर्जा U","und.vg":"दृश्य: सतह के ऊपर और नीचे g"
 },
 te:{
  "name":"విశ్వ గురుత్వాకర్షణ నియమం",
  "idea":"ఏ రెండు ద్రవ్యరాశులైనా ఒకదాన్నొకటి ఆకర్షిస్తాయి. ఈ బలం రెండు ద్రవ్యరాశులతో పెరుగుతుంది, వాటి కేంద్రాల మధ్య దూరం వర్గంతో తగ్గుతుంది.",
  "p.M":"పెద్ద వస్తువు ద్రవ్యరాశి M","p.m":"చిన్న వస్తువు ద్రవ్యరాశి m (సంఖ్య)","p.mu":"m ప్రమాణం","p.r":"కేంద్రాల మధ్య దూరం r",
  "ex.apple":"🍎 ఆపిల్, భూమి","ex.moon":"🌙 చంద్రుని కక్ష్య","ex.sat":"🛰️ భూమిపైన ఉపగ్రహం","ex.planet":"🪐 వేరే గ్రహంపై బరువు",
  "b.earth":"భూమి","b.mars":"అంగారకుడు","b.moon":"చంద్రుడు","b.jupiter":"బృహస్పతి","b.planet":"గ్రహం",
  "v.M":"ద్రవ్యరాశి M","v.m":"ద్రవ్యరాశి m","v.r":"దూరం r","v.F":"బలం F (ప్రతి వస్తువుపై)","v.g":"ఇక్కడ g = F ÷ m","v.F2":"రెట్టింపు దూరంలో F",
  "t1":"F = G·M·m ÷ r² = {F} N. రెండు వస్తువులూ ఇదే బలాన్ని ఒకదాని వైపు ఒకటి అనుభవిస్తాయి.",
  "t2":"విలోమ వర్గం: r రెట్టింపైతే F నాలుగో వంతు, {F2} N అవుతుంది; r మూడు రెట్లైతే తొమ్మిదో వంతు.",
  "t3":"అడగండి: పక్కన కూర్చున్న స్నేహితుడి ఆకర్షణ మనకు ఎందుకు తెలియదు? (G చాలా చిన్నది: గ్రహం లాంటి భారీ ద్రవ్యరాశి మాత్రమే పెద్ద బలాన్ని ఇస్తుంది.)",
  "t4.apple":"ఆపిల్‌ను కిందికి లాగే బలమే చంద్రుణ్ణి కక్ష్యలో ఉంచుతుందని న్యూటన్ గ్రహించాడు. ఇక్కడ g = F ÷ m = {g} m/s².",
  "t4.moon":"ఈ ఆకర్షణ చంద్రుని మార్గాన్ని కక్ష్యగా వంచుతుంది; అది లేకపోతే చంద్రుడు సరళ రేఖలో దూరంగా వెళ్ళిపోతాడు. చంద్రుని దూరంలో g కేవలం {g} m/s².",
  "t4.sat":"ఈ దూరంలోనూ g = {g} m/s². వ్యోమగాములు, వారి కేంద్రం కలిసి భూమి చుట్టూ పడుతూ ఉండటం వల్లే వారు తేలుతారు.",
  "t4.planet":"మీ ద్రవ్యరాశి ఎక్కడైనా ఒకటే, కానీ బరువు కాదు: ఇక్కడ g = {g} m/s², భూమిపై 9.8 m/s².",
  "q1":"బోర్డుపై: M = {M} kg, m = {m} kg, r = {r} km. వాటి మధ్య గురుత్వాకర్షణ బలం కనుగొనండి.",
  "q2":"రెండు వస్తువులు ఒకదాన్నొకటి {F} N తో ఆకర్షిస్తాయి. వాటి మధ్య దూరం {k} రెట్లు అయింది. కొత్త బలం కనుగొనండి.",
  "q3":"{m1} kg, {m2} kg ఉన్న ఇద్దరు విద్యార్థులు 1 m దూరంలో కూర్చున్నారు. వారి మధ్య గురుత్వాకర్షణ బలం కనుగొనండి.",
  "q4":"ఒక గ్రహం ద్రవ్యరాశి భూమికి {a} రెట్లు, వ్యాసార్ధం {b} రెట్లు. అక్కడ g, 50 kg విద్యార్థి బరువు కనుగొనండి.",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"ఉపరితలం నుండి {h} km ఎత్తు → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"దృశ్యం","ex.core":"🕳️ భూకేంద్రానికి సగం దారి","ex.rocket":"🚀 భారాన్ని పైకి తీసుకెళ్ళే రాకెట్","v.R":"వస్తువు వ్యాసార్ధం R","v.g0":"ఉపరితలంపై g₀","v.d":"ఉపరితలం కింద లోతు d","v.h":"ఉపరితలం పైన ఎత్తు h","v.gr":"g₀ లో g భాగం","v.U":"స్థితిజ శక్తి U","v.V":"గురుత్వ పొటెన్షియల్ V","v.dU":"ఉపరితలం నుండి ఇక్కడికి ΔU","t5":"భారరాహిత్యం: స్వేచ్ఛా పతనంలో (తీగ తెగిన లిఫ్ట్, కక్ష్యలోని కేంద్రం) నేల కూడా మీతో సమానంగా పడుతుంది, కాబట్టి అది N = m(g − a) = 0 తో నెడుతుంది; ఇక్కడ g = {g} m/s² ఉన్నా.","g1":"ఇక్కడ g = {g} m/s², ఇది ఉపరితలంపై g₀ = {g0} m/s² లో {pc} %.","g2d":"ఉపరితలం కింద మీ వ్యాసార్ధం లోపలి ద్రవ్యరాశి మాత్రమే లాగుతుంది: g = g₀(1 − d/R). R = {R} km లో లోతు d = {d} km వద్ద g సరళ రేఖలో తగ్గింది; కేంద్రం వద్ద g = 0.","g2h":"ఉపరితలం పైన g = g₀R²/(R + h)², విలోమ వర్గంగా తగ్గుతుంది. చిన్న ఎత్తు h ≪ R కి g ≈ g₀(1 − 2h/R); ఇక్కడ R = {R} km లో h = {h} km, ఈ నియమం {gs} m/s² ఇస్తుంది.","g3":"అడగండి: g ఎక్కడ ఎక్కువ? (ఉపరితలంపై: పైకి వెళ్ళినా, కిందికి వెళ్ళినా తగ్గుతుంది; కేంద్రం వద్ద సున్నా.)","u1":"U = −GM·m/r = {U} J, పొటెన్షియల్ V = −GM/r = U/m = {V} J/kg.","u2":"చాలా దూరంలో (r → ∞) U = 0 గా తీసుకుంటాం కాబట్టి U రుణాత్మకం. m ను ఉపరితలం నుండి ఇక్కడికి ఎత్తితే U {dU} J పెరుగుతుంది. m·g·h కేవలం R కంటే చాలా తక్కువ ఎత్తులకే సరిపోతుంది.","u3":"అడగండి: స్థితిజ శక్తి రుణాత్మకం ఎందుకు? (U = 0 ఉండే అనంత దూరానికి m ను తీసుకెళ్ళడానికి పని చేయాలి; బంధిత వస్తువుకు U < 0.)","t4.core":"భూమి లోపల బయటి పొర అన్ని వైపుల నుండి సమానంగా లాగుతుంది, కాబట్టి లోపలి గోళం మాత్రమే లెక్కలోకి వస్తుంది: సగం దారిలో g = {g} m/s², దాదాపు 9.8 లో సగం.","t4.rocket":"ఇంత ఎత్తుకు ఎక్కడానికి ఇంధనం భారానికి ΔU = GM·m(1/R − 1/r) శక్తి ఇవ్వాలి; ఇక్కడ పైన g కేవలం {g} m/s².","q1g":"బోర్డుపై: M = {M} kg, R = {R} km, వస్తువు కేంద్రం నుండి r = {r} km వద్ద ఉంది. అక్కడ g కనుగొనండి.","q1u":"బోర్డుపై: M = {M} kg, m = {m} kg, r = {r} km. గురుత్వ స్థితిజ శక్తి U, పొటెన్షియల్ V కనుగొనండి.","q5h":"భూమి ఉపరితలంపై g = 9.8 m/s² (R = 6400 km). {h} km ఎత్తులో g కనుగొనండి.","q5d":"భూమి ఉపరితలంపై g = 9.8 m/s² (R = 6400 km). {h} km లోతులో g కనుగొనండి.","q6":"{m} kg ఉపగ్రహాన్ని భూ ఉపరితలం నుండి భూమి వ్యాసార్ధానికి సమానమైన ఎత్తుకు ఎత్తారు (R = 6400 km, g = 9.8 m/s²). స్థితిజ శక్తిలో పెరుగుదల కనుగొనండి.","q7":"{m} kg విద్యార్థి {a} m/s² త్వరణంతో కిందికి వెళ్ళే లిఫ్ట్‌లో తూకం యంత్రంపై నిలబడ్డాడు. యంత్రం చూపే రీడింగ్ కనుగొనండి. తీగ తెగితే అది ఏమి చూపుతుంది?","s7":"తీగ తెగింది: a = g, కాబట్టి N = m × (g − g) = 0: భారరాహిత్యం.","und.d":"ఉపరితలం నుండి {d} km లోతు → r = {r} km","und.vu":"దృశ్యం: స్థితిజ శక్తి U","und.vg":"దృశ్యం: ఉపరితలం పైన, కింద g"
 },
 ta:{
  "name":"பொது ஈர்ப்பியல் விதி",
  "idea":"எந்த இரு நிறைகளும் ஒன்றையொன்று ஈர்க்கின்றன. இந்த விசை இரு நிறைகளுடனும் கூடுகிறது, அவற்றின் மையங்களுக்கு இடையிலான தொலைவின் இருமடியுடன் குறைகிறது.",
  "p.M":"பெரிய பொருளின் நிறை M","p.m":"சிறிய பொருளின் நிறை m (எண்)","p.mu":"m இன் அலகு","p.r":"மையங்களுக்கு இடையே தொலைவு r",
  "ex.apple":"🍎 ஆப்பிளும் பூமியும்","ex.moon":"🌙 நிலவின் சுற்றுப்பாதை","ex.sat":"🛰️ பூமிக்கு மேலே செயற்கைக்கோள்","ex.planet":"🪐 வேறு கோளில் எடை",
  "b.earth":"பூமி","b.mars":"செவ்வாய்","b.moon":"நிலவு","b.jupiter":"வியாழன்","b.planet":"கோள்",
  "v.M":"நிறை M","v.m":"நிறை m","v.r":"தொலைவு r","v.F":"விசை F (ஒவ்வொரு பொருளின் மீதும்)","v.g":"இங்கே g = F ÷ m","v.F2":"இரு மடங்கு தொலைவில் F",
  "t1":"F = G·M·m ÷ r² = {F} N. இரு பொருள்களும் இதே விசையை ஒன்றை நோக்கி ஒன்று உணர்கின்றன.",
  "t2":"எதிர் இருமடி: r இரு மடங்கானால் F நான்கில் ஒரு பங்கு, {F2} N ஆகும்; r மூன்று மடங்கானால் ஒன்பதில் ஒரு பங்கு.",
  "t3":"கேளுங்கள்: அருகில் அமர்ந்திருக்கும் நண்பனின் ஈர்ப்பை நாம் ஏன் உணர்வதில்லை? (G மிகச் சிறியது: கோள் போன்ற பெரும் நிறை மட்டுமே பெரிய விசை தரும்.)",
  "t4.apple":"ஆப்பிளைக் கீழே இழுக்கும் விசையே நிலவைச் சுற்றுப்பாதையில் வைத்திருக்கிறது என நியூட்டன் கண்டார். இங்கே g = F ÷ m = {g} m/s².",
  "t4.moon":"இந்த ஈர்ப்பு நிலவின் பாதையைச் சுற்றுப்பாதையாக வளைக்கிறது; அது இல்லையெனில் நிலவு நேர்கோட்டில் விலகிச் சென்றுவிடும். நிலவின் தொலைவில் g வெறும் {g} m/s².",
  "t4.sat":"இந்தத் தொலைவிலும் g = {g} m/s². விண்வெளி வீரர்களும் அவர்களின் நிலையமும் சேர்ந்து பூமியைச் சுற்றி விழுந்துகொண்டே இருப்பதால் அவர்கள் மிதக்கிறார்கள்.",
  "t4.planet":"உங்கள் நிறை எங்கும் ஒன்றே, ஆனால் எடை அல்ல: இங்கே g = {g} m/s², பூமியில் 9.8 m/s².",
  "q1":"பலகையில்: M = {M} kg, m = {m} kg, r = {r} km. அவற்றுக்கு இடையிலான ஈர்ப்பு விசையைக் காண்க.",
  "q2":"இரு பொருள்கள் ஒன்றையொன்று {F} N விசையுடன் ஈர்க்கின்றன. அவற்றுக்கு இடையிலான தொலைவு {k} மடங்காகிறது. புதிய விசையைக் காண்க.",
  "q3":"{m1} kg, {m2} kg நிறையுள்ள இரு மாணவர்கள் 1 m இடைவெளியில் அமர்ந்துள்ளனர். அவர்களுக்கு இடையிலான ஈர்ப்பு விசையைக் காண்க.",
  "q4":"ஒரு கோளின் நிறை பூமியின் {a} மடங்கு, ஆரம் {b} மடங்கு. அங்கே g யையும் 50 kg மாணவரின் எடையையும் காண்க.",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"தரையிலிருந்து {h} km உயரம் → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"காட்சி","ex.core":"🕳️ பூமியின் மையத்துக்குப் பாதி வழி","ex.rocket":"🚀 சுமையைத் தூக்கும் ராக்கெட்","v.R":"பொருளின் ஆரம் R","v.g0":"தரையில் g₀","v.d":"தரைக்குக் கீழே ஆழம் d","v.h":"தரைக்கு மேலே உயரம் h","v.gr":"g₀ இல் g இன் பங்கு","v.U":"நிலை ஆற்றல் U","v.V":"ஈர்ப்பு அழுத்தம் V","v.dU":"தரையிலிருந்து இங்கு வரை ΔU","t5":"எடையின்மை: தடையின்றி விழும்போது (கம்பி அறுந்த மின்தூக்கி, சுற்றுப்பாதையில் நிலையம்) தரையும் உங்களுடன் சம வேகத்தில் விழுவதால் N = m(g − a) = 0; இங்கே g = {g} m/s² இருந்தாலும்.","g1":"இங்கே g = {g} m/s², இது தரையில் உள்ள g₀ = {g0} m/s² இல் {pc} %.","g2d":"தரைக்குக் கீழே உங்கள் ஆரத்துக்கு உள்ளே உள்ள நிறை மட்டுமே இழுக்கிறது: g = g₀(1 − d/R). R = {R} km இல் ஆழம் d = {d} km இல் g நேர்கோட்டில் குறைந்துள்ளது; மையத்தில் g = 0.","g2h":"தரைக்கு மேலே g = g₀R²/(R + h)², எதிர் இருமடியாகக் குறைகிறது. சிறிய உயரம் h ≪ R க்கு g ≈ g₀(1 − 2h/R); இங்கே R = {R} km இல் h = {h} km, இந்த விதி {gs} m/s² தருகிறது.","g3":"கேளுங்கள்: g எங்கே மிக அதிகம்? (தரையில்: மேலே சென்றாலும் கீழே சென்றாலும் குறைகிறது; மையத்தில் சுழி.)","u1":"U = −GM·m/r = {U} J, அழுத்தம் V = −GM/r = U/m = {V} J/kg.","u2":"மிகத் தொலைவில் (r → ∞) U = 0 என எடுப்பதால் U எதிர்க்குறி. m ஐத் தரையிலிருந்து இங்கு உயர்த்தினால் U {dU} J கூடுகிறது. m·g·h என்பது R ஐ விட மிகக் குறைந்த உயரங்களுக்கு மட்டுமே பொருந்தும்.","u3":"கேளுங்கள்: நிலை ஆற்றல் ஏன் எதிர்க்குறி? (U = 0 ஆக உள்ள முடிவிலிக்கு m ஐக் கொண்டு செல்ல வேலை செய்ய வேண்டும்; கட்டுண்ட பொருளுக்கு U < 0.)","t4.core":"பூமிக்குள் வெளி ஓடு எல்லாப் பக்கங்களிலிருந்தும் சமமாக இழுப்பதால் உள் கோளம் மட்டுமே கணக்கில் வரும்: பாதி வழியில் g = {g} m/s², ஏறக்குறைய 9.8 இன் பாதி.","t4.rocket":"இவ்வளவு உயரம் ஏற எரிபொருள் சுமைக்கு ΔU = GM·m(1/R − 1/r) ஆற்றல் தர வேண்டும்; இங்கே மேலே g வெறும் {g} m/s².","q1g":"பலகையில்: M = {M} kg, R = {R} km, பொருள் மையத்திலிருந்து r = {r} km இல் உள்ளது. அங்கே g ஐக் காண்க.","q1u":"பலகையில்: M = {M} kg, m = {m} kg, r = {r} km. ஈர்ப்பு நிலை ஆற்றல் U ஐயும் அழுத்தம் V ஐயும் காண்க.","q5h":"பூமியின் தரையில் g = 9.8 m/s² (R = 6400 km). {h} km உயரத்தில் g ஐக் காண்க.","q5d":"பூமியின் தரையில் g = 9.8 m/s² (R = 6400 km). {h} km ஆழத்தில் g ஐக் காண்க.","q6":"{m} kg செயற்கைக்கோள் பூமியின் தரையிலிருந்து பூமியின் ஆரத்துக்குச் சமமான உயரத்துக்கு உயர்த்தப்படுகிறது (R = 6400 km, g = 9.8 m/s²). நிலை ஆற்றலில் ஏற்படும் உயர்வைக் காண்க.","q7":"{m} kg மாணவர் {a} m/s² முடுக்கத்துடன் கீழே செல்லும் மின்தூக்கியில் எடை இயந்திரத்தின் மீது நிற்கிறார். இயந்திரம் காட்டும் அளவைக் காண்க. கம்பி அறுந்தால் அது என்ன காட்டும்?","s7":"கம்பி அறுந்தது: a = g, எனவே N = m × (g − g) = 0: எடையின்மை.","und.d":"தரையிலிருந்து {d} km கீழே → r = {r} km","und.vu":"காட்சி: நிலை ஆற்றல் U","und.vg":"காட்சி: தரைக்கு மேலும் கீழும் g"
 },
 kn:{
  "name":"ಗುರುತ್ವಾಕರ್ಷಣೆಯ ಸಾರ್ವತ್ರಿಕ ನಿಯಮ",
  "idea":"ಯಾವುದೇ ಎರಡು ರಾಶಿಗಳು ಪರಸ್ಪರ ಆಕರ್ಷಿಸುತ್ತವೆ. ಈ ಬಲ ಎರಡೂ ರಾಶಿಗಳೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ ಮತ್ತು ಅವುಗಳ ಕೇಂದ್ರಗಳ ನಡುವಿನ ದೂರದ ವರ್ಗದೊಂದಿಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "p.M":"ದೊಡ್ಡ ಕಾಯದ ರಾಶಿ M","p.m":"ಚಿಕ್ಕ ಕಾಯದ ರಾಶಿ m (ಸಂಖ್ಯೆ)","p.mu":"m ನ ಏಕಮಾನ","p.r":"ಕೇಂದ್ರಗಳ ನಡುವಿನ ದೂರ r",
  "ex.apple":"🍎 ಸೇಬು ಮತ್ತು ಭೂಮಿ","ex.moon":"🌙 ಚಂದ್ರನ ಕಕ್ಷೆ","ex.sat":"🛰️ ಭೂಮಿಯ ಮೇಲಿನ ಉಪಗ್ರಹ","ex.planet":"🪐 ಬೇರೆ ಗ್ರಹದಲ್ಲಿ ತೂಕ",
  "b.earth":"ಭೂಮಿ","b.mars":"ಮಂಗಳ","b.moon":"ಚಂದ್ರ","b.jupiter":"ಗುರು","b.planet":"ಗ್ರಹ",
  "v.M":"ರಾಶಿ M","v.m":"ರಾಶಿ m","v.r":"ದೂರ r","v.F":"ಬಲ F (ಪ್ರತಿ ಕಾಯದ ಮೇಲೆ)","v.g":"ಇಲ್ಲಿ g = F ÷ m","v.F2":"ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ F",
  "t1":"F = G·M·m ÷ r² = {F} N. ಎರಡೂ ಕಾಯಗಳು ಇದೇ ಬಲವನ್ನು ಪರಸ್ಪರರ ಕಡೆಗೆ ಅನುಭವಿಸುತ್ತವೆ.",
  "t2":"ವಿಲೋಮ ವರ್ಗ: r ಎರಡರಷ್ಟಾದರೆ F ನಾಲ್ಕನೇ ಒಂದು ಭಾಗ, {F2} N ಆಗುತ್ತದೆ; r ಮೂರರಷ್ಟಾದರೆ ಒಂಬತ್ತನೇ ಒಂದು ಭಾಗ.",
  "t3":"ಕೇಳಿ: ಪಕ್ಕದಲ್ಲಿ ಕುಳಿತ ಗೆಳೆಯನ ಆಕರ್ಷಣೆ ನಮಗೆ ಏಕೆ ಅನುಭವವಾಗುವುದಿಲ್ಲ? (G ತುಂಬಾ ಚಿಕ್ಕದು: ಗ್ರಹದಂತಹ ಬೃಹತ್ ರಾಶಿ ಮಾತ್ರ ದೊಡ್ಡ ಬಲ ನೀಡುತ್ತದೆ.)",
  "t4.apple":"ಸೇಬನ್ನು ಕೆಳಗೆ ಎಳೆಯುವ ಬಲವೇ ಚಂದ್ರನನ್ನು ಕಕ್ಷೆಯಲ್ಲಿ ಇಡುತ್ತದೆ ಎಂದು ನ್ಯೂಟನ್ ಕಂಡುಕೊಂಡನು. ಇಲ್ಲಿ g = F ÷ m = {g} m/s².",
  "t4.moon":"ಈ ಆಕರ್ಷಣೆ ಚಂದ್ರನ ಪಥವನ್ನು ಕಕ್ಷೆಯಾಗಿ ಬಾಗಿಸುತ್ತದೆ; ಅದಿಲ್ಲದಿದ್ದರೆ ಚಂದ್ರ ಸರಳರೇಖೆಯಲ್ಲಿ ದೂರ ಹೋಗುತ್ತಿದ್ದ. ಚಂದ್ರನ ದೂರದಲ್ಲಿ g ಕೇವಲ {g} m/s².",
  "t4.sat":"ಈ ದೂರದಲ್ಲೂ g = {g} m/s². ಗಗನಯಾತ್ರಿಗಳು ಮತ್ತು ಅವರ ನಿಲ್ದಾಣ ಒಟ್ಟಿಗೆ ಭೂಮಿಯ ಸುತ್ತ ಬೀಳುತ್ತಿರುವುದರಿಂದ ಅವರು ತೇಲುತ್ತಾರೆ.",
  "t4.planet":"ನಿಮ್ಮ ರಾಶಿ ಎಲ್ಲೆಡೆ ಒಂದೇ, ಆದರೆ ತೂಕ ಅಲ್ಲ: ಇಲ್ಲಿ g = {g} m/s², ಭೂಮಿಯಲ್ಲಿ 9.8 m/s².",
  "q1":"ಫಲಕದಲ್ಲಿ: M = {M} kg, m = {m} kg, r = {r} km. ಅವುಗಳ ನಡುವಿನ ಗುರುತ್ವಾಕರ್ಷಣ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಎರಡು ಕಾಯಗಳು ಪರಸ್ಪರ {F} N ಬಲದಿಂದ ಆಕರ್ಷಿಸುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ದೂರ {k} ರಷ್ಟಾಗುತ್ತದೆ. ಹೊಸ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{m1} kg ಮತ್ತು {m2} kg ರಾಶಿಯ ಇಬ್ಬರು ವಿದ್ಯಾರ್ಥಿಗಳು 1 m ಅಂತರದಲ್ಲಿ ಕುಳಿತಿದ್ದಾರೆ. ಅವರ ನಡುವಿನ ಗುರುತ್ವಾಕರ್ಷಣ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಗ್ರಹದ ರಾಶಿ ಭೂಮಿಯ {a} ರಷ್ಟು, ತ್ರಿಜ್ಯ {b} ರಷ್ಟು. ಅಲ್ಲಿ g ಮತ್ತು 50 kg ವಿದ್ಯಾರ್ಥಿಯ ತೂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.planet":"{b}: M = {M} M⊕, r = {r} km","und.h":"ಮೇಲ್ಮೈಯಿಂದ {h} km ಎತ್ತರ → r = {r} km","und.m":"m = {m} kg","und.M":"M = {M} kg",
  "p.v":"ನೋಟ","ex.core":"🕳️ ಭೂಕೇಂದ್ರಕ್ಕೆ ಅರ್ಧ ದಾರಿ","ex.rocket":"🚀 ಭಾರ ಎತ್ತುವ ರಾಕೆಟ್","v.R":"ಕಾಯದ ತ್ರಿಜ್ಯ R","v.g0":"ಮೇಲ್ಮೈಯಲ್ಲಿ g₀","v.d":"ಮೇಲ್ಮೈಯ ಕೆಳಗೆ ಆಳ d","v.h":"ಮೇಲ್ಮೈಯ ಮೇಲೆ ಎತ್ತರ h","v.gr":"g₀ ನಲ್ಲಿ g ಯ ಪಾಲು","v.U":"ಸ್ಥಿತಿ ಶಕ್ತಿ U","v.V":"ಗುರುತ್ವ ವಿಭವ V","v.dU":"ಮೇಲ್ಮೈಯಿಂದ ಇಲ್ಲಿಯವರೆಗೆ ΔU","t5":"ತೂಕರಹಿತತೆ: ಮುಕ್ತ ಪತನದಲ್ಲಿ (ಕೇಬಲ್ ತುಂಡಾದ ಲಿಫ್ಟ್, ಕಕ್ಷೆಯ ನಿಲ್ದಾಣ) ನೆಲವೂ ನಿಮ್ಮಷ್ಟೇ ವೇಗದಲ್ಲಿ ಬೀಳುವುದರಿಂದ ಅದು N = m(g − a) = 0 ದಿಂದ ತಳ್ಳುತ್ತದೆ; ಇಲ್ಲಿ g = {g} m/s² ಇದ್ದರೂ.","g1":"ಇಲ್ಲಿ g = {g} m/s², ಇದು ಮೇಲ್ಮೈಯ g₀ = {g0} m/s² ನ {pc} %.","g2d":"ಮೇಲ್ಮೈಯ ಕೆಳಗೆ ನಿಮ್ಮ ತ್ರಿಜ್ಯದ ಒಳಗಿನ ರಾಶಿ ಮಾತ್ರ ಎಳೆಯುತ್ತದೆ: g = g₀(1 − d/R). R = {R} km ನಲ್ಲಿ ಆಳ d = {d} km ನಲ್ಲಿ g ಸರಳರೇಖೆಯಲ್ಲಿ ಇಳಿದಿದೆ; ಕೇಂದ್ರದಲ್ಲಿ g = 0.","g2h":"ಮೇಲ್ಮೈಯ ಮೇಲೆ g = g₀R²/(R + h)², ವಿಲೋಮ ವರ್ಗವಾಗಿ ಇಳಿಯುತ್ತದೆ. ಸಣ್ಣ ಎತ್ತರ h ≪ R ಗೆ g ≈ g₀(1 − 2h/R); ಇಲ್ಲಿ R = {R} km ನಲ್ಲಿ h = {h} km, ಈ ನಿಯಮ {gs} m/s² ನೀಡುತ್ತದೆ.","g3":"ಕೇಳಿ: g ಎಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು? (ಮೇಲ್ಮೈಯಲ್ಲಿ: ಮೇಲೆ ಹೋದರೂ ಕೆಳಗೆ ಹೋದರೂ ಕಡಿಮೆಯಾಗುತ್ತದೆ; ಕೇಂದ್ರದಲ್ಲಿ ಶೂನ್ಯ.)","u1":"U = −GM·m/r = {U} J, ವಿಭವ V = −GM/r = U/m = {V} J/kg.","u2":"ಬಹಳ ದೂರದಲ್ಲಿ (r → ∞) U = 0 ಎಂದು ತೆಗೆದುಕೊಳ್ಳುವುದರಿಂದ U ಋಣಾತ್ಮಕ. m ಅನ್ನು ಮೇಲ್ಮೈಯಿಂದ ಇಲ್ಲಿಗೆ ಎತ್ತಿದರೆ U {dU} J ಹೆಚ್ಚುತ್ತದೆ. m·g·h ಕೇವಲ R ಗಿಂತ ಬಹಳ ಕಡಿಮೆ ಎತ್ತರಗಳಿಗೆ ಸರಿ.","u3":"ಕೇಳಿ: ಸ್ಥಿತಿ ಶಕ್ತಿ ಏಕೆ ಋಣಾತ್ಮಕ? (U = 0 ಇರುವ ಅನಂತಕ್ಕೆ m ಅನ್ನು ಒಯ್ಯಲು ಕೆಲಸ ಮಾಡಬೇಕು; ಬಂಧಿತ ಕಾಯಕ್ಕೆ U < 0.)","t4.core":"ಭೂಮಿಯ ಒಳಗೆ ಹೊರಗಿನ ಚಿಪ್ಪು ಎಲ್ಲ ಕಡೆಯಿಂದ ಸಮವಾಗಿ ಎಳೆಯುವುದರಿಂದ ಒಳಗಿನ ಗೋಳ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ: ಅರ್ಧ ದಾರಿಯಲ್ಲಿ g = {g} m/s², ಸುಮಾರು 9.8 ರ ಅರ್ಧ.","t4.rocket":"ಇಷ್ಟು ಎತ್ತರ ಏರಲು ಇಂಧನ ಭಾರಕ್ಕೆ ΔU = GM·m(1/R − 1/r) ಶಕ್ತಿ ನೀಡಬೇಕು; ಇಲ್ಲಿ ಮೇಲೆ g ಕೇವಲ {g} m/s².","q1g":"ಫಲಕದಲ್ಲಿ: M = {M} kg, R = {R} km, ಕಾಯ ಕೇಂದ್ರದಿಂದ r = {r} km ನಲ್ಲಿದೆ. ಅಲ್ಲಿ g ಕಂಡುಹಿಡಿಯಿರಿ.","q1u":"ಫಲಕದಲ್ಲಿ: M = {M} kg, m = {m} kg, r = {r} km. ಗುರುತ್ವ ಸ್ಥಿತಿ ಶಕ್ತಿ U ಮತ್ತು ವಿಭವ V ಕಂಡುಹಿಡಿಯಿರಿ.","q5h":"ಭೂಮಿಯ ಮೇಲ್ಮೈಯಲ್ಲಿ g = 9.8 m/s² (R = 6400 km). {h} km ಎತ್ತರದಲ್ಲಿ g ಕಂಡುಹಿಡಿಯಿರಿ.","q5d":"ಭೂಮಿಯ ಮೇಲ್ಮೈಯಲ್ಲಿ g = 9.8 m/s² (R = 6400 km). {h} km ಆಳದಲ್ಲಿ g ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"{m} kg ಉಪಗ್ರಹವನ್ನು ಭೂಮಿಯ ಮೇಲ್ಮೈಯಿಂದ ಭೂಮಿಯ ತ್ರಿಜ್ಯಕ್ಕೆ ಸಮನಾದ ಎತ್ತರಕ್ಕೆ ಎತ್ತಲಾಗಿದೆ (R = 6400 km, g = 9.8 m/s²). ಸ್ಥಿತಿ ಶಕ್ತಿಯ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"{m} kg ವಿದ್ಯಾರ್ಥಿ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಿಂದ ಕೆಳಗೆ ಹೋಗುವ ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ ನಿಂತಿದ್ದಾನೆ. ಯಂತ್ರದ ಓದು ಕಂಡುಹಿಡಿಯಿರಿ. ಕೇಬಲ್ ತುಂಡಾದರೆ ಅದು ಏನು ತೋರಿಸುತ್ತದೆ?","s7":"ಕೇಬಲ್ ತುಂಡಾಯಿತು: a = g, ಆದ್ದರಿಂದ N = m × (g − g) = 0: ತೂಕರಹಿತತೆ.","und.d":"ಮೇಲ್ಮೈಯಿಂದ {d} km ಕೆಳಗೆ → r = {r} km","und.vu":"ನೋಟ: ಸ್ಥಿತಿ ಶಕ್ತಿ U","und.vg":"ನೋಟ: ಮೇಲ್ಮೈಯ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ g"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words; on* = "on <body>" phrases, above = height words (read by parse)
kw:{
  en:{law:["gravitation","gravitational","inverse square","attract","orbit","6.67","weightless","variation of g"],
    ex:{apple:["apple","falling","tree"],moon:["moon","lunar"],sat:["satellite","space station","orbiting"],planet:["mars","jupiter","on the moon","weigh","other planet","student"],core:["centre of the earth","center of the earth","halfway to the cent","miner","tunnel through"],rocket:["payload","rocket"]},
    param:{r:["distance"],m:["mass"]},onmoon:["on the moon","on moon"],onmars:["on mars"],onjup:["on jupiter"],onearth:["on earth","on the earth"],above:["above","high","height","altitude"],below:["below the surface","deep","depth","underground"],vg:["variation of g","g at a","g below","g above","value of g"],vpot:["potential energy","gravitational potential"]},
  es:{law:["gravitación","gravitacional","gravitatoria","gravitatorio","cuadrado inverso","atracción","órbita","ingravidez"],
    ex:{apple:["manzana","árbol"],moon:["luna"],sat:["satélite","estación espacial"],planet:["marte","júpiter","en la luna","pesa","otro planeta","estudiante"],core:["centro de la tierra","minero","túnel"],rocket:["cohete","carga útil"]},
    param:{r:["distancia"],m:["masa"]},onmoon:["en la luna"],onmars:["en marte"],onjup:["en júpiter"],onearth:["en la tierra"],above:["altura","sobre la superficie"],below:["profundidad","bajo la superficie","profundo"],vg:["variación de g","valor de g"],vpot:["energía potencial","potencial gravitatorio"]},
  hi:{law:["गुरुत्वाकर्षण","गुरुत्वीय","सार्वत्रिक","परिक्रमा","भारहीन"],
    ex:{apple:["सेब","पेड़","गिरता"],moon:["चंद्रमा","चाँद","चांद"],sat:["उपग्रह","अंतरिक्ष स्टेशन"],planet:["मंगल","बृहस्पति","ग्रह पर","चंद्रमा पर","चाँद पर","विद्यार्थी"],core:["केंद्र तक","खनिक","सुरंग"],rocket:["रॉकेट"]},
    param:{r:["दूरी"],m:["द्रव्यमान"]},onmoon:["चंद्रमा पर","चाँद पर","चांद पर"],onmars:["मंगल पर","मंगल ग्रह पर"],onjup:["बृहस्पति पर"],onearth:["पृथ्वी पर"],above:["ऊँचाई","ऊंचाई","ऊपर"],below:["गहराई","सतह से नीचे"],vg:["g का मान"],vpot:["स्थितिज ऊर्जा","गुरुत्वीय विभव"]},
  te:{law:["గురుత్వాకర్షణ","గురుత్వ","కక్ష్య","భారరాహిత్య"],
    ex:{apple:["ఆపిల్","యాపిల్","చెట్టు"],moon:["చంద్రుడు","చంద్రుని కక్ష్య"],sat:["ఉపగ్రహ","అంతరిక్ష కేంద్రం"],planet:["అంగారక","కుజుడ","గురుడ","బృహస్పతి","చంద్రునిపై","గ్రహంపై","విద్యార్థి"],core:["భూకేంద్ర","గని","సొరంగ"],rocket:["రాకెట్"]},
    param:{r:["దూరం"],m:["ద్రవ్యరాశి"]},onmoon:["చంద్రునిపై","చంద్రుడిపై"],onmars:["అంగారకుడిపై","అంగారక గ్రహంపై","కుజుడిపై"],onjup:["గురుడిపై","బృహస్పతిపై","గురు గ్రహంపై"],onearth:["భూమిపై"],above:["ఎత్తు","ఎత్తులో"],below:["లోతు"],vg:["g విలువ"],vpot:["స్థితిజ శక్తి","పొటెన్షియల్"]},
  ta:{law:["ஈர்ப்பியல்","ஈர்ப்பு விசை","பொது ஈர்ப்பு","சுற்றுப்பாதை","சுற்றுகிறது","ஈர்ப்பு நிலை ஆற்றல்","எடையின்மை"],
    ex:{apple:["ஆப்பிள்","விழும்"],moon:["நிலா","சந்திரன்"],sat:["செயற்கைக்கோள்","விண்வெளி நிலையம்"],planet:["செவ்வாய்","வியாழன்","நிலவில்","கோளில்","மாணவர்"],core:["மையத்துக்கு","சுரங்க"],rocket:["ராக்கெட்"]},
    param:{r:["தொலைவு"],m:["நிறை"]},onmoon:["நிலவில்","நிலாவில்","சந்திரனில்"],onmars:["செவ்வாயில்","செவ்வாய் கோளில்"],onjup:["வியாழனில்","வியாழன் கோளில்"],onearth:["பூமியில்"],above:["உயரத்தில்","உயரம்","உயரத்"],below:["ஆழத்"],vg:["g இன் மதிப்பு"],vpot:["நிலை ஆற்றல்"]},
  kn:{law:["ಗುರುತ್ವಾಕರ್ಷಣ","ಗುರುತ್ವ","ಸಾರ್ವತ್ರಿಕ","ಕಕ್ಷೆ","ಸುತ್ತುತ್ತ","ತೂಕರಹಿತ"],
    ex:{apple:["ಸೇಬು","ಬೀಳುವ"],moon:["ಚಂದ್ರ"],sat:["ಉಪಗ್ರಹ","ಬಾಹ್ಯಾಕಾಶ ನಿಲ್ದಾಣ"],planet:["ಮಂಗಳ","ಗುರು ಗ್ರಹ","ಚಂದ್ರನ ಮೇಲೆ","ಗ್ರಹದ ಮೇಲೆ","ವಿದ್ಯಾರ್ಥಿ"],core:["ಭೂಕೇಂದ್ರ","ಗಣಿ","ಸುರಂಗ"],rocket:["ರಾಕೆಟ್"]},
    param:{r:["ದೂರ"],m:["ರಾಶಿ"]},onmoon:["ಚಂದ್ರನ ಮೇಲೆ"],onmars:["ಮಂಗಳನ ಮೇಲೆ","ಮಂಗಳ ಗ್ರಹದ ಮೇಲೆ"],onjup:["ಗುರುವಿನ ಮೇಲೆ","ಗುರು ಗ್ರಹದ ಮೇಲೆ"],onearth:["ಭೂಮಿಯ ಮೇಲೆ"],above:["ಎತ್ತರ"],below:["ಆಳ"],vg:["g ಯ ಮೌಲ್ಯ"],vpot:["ಸ್ಥಿತಿ ಶಕ್ತಿ","ಗುರುತ್ವ ವಿಭವ"]}
}
});
})(window.TB);
