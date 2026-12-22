// Planning: 24-Hour Clock, Timetables, Time Zones, Precedence Tables and Container Packing — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
// Critical paths on activity networks are taught in depth in t-graphtheory.js (example "build"); this topic stays at precedence tables and Gantt charts.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='planning', tx=TB.tr(ID);
const UTC='U⁠T⁠C';
const M=['🕑 24 h','🌍 '+UTC+' ±','📋 A → F','📦 L × W × H'], md=v=>Math.max(0,M.indexOf(v));
const pad=n=>String(n).padStart(2,'0');
const norm=h=>{ const day=Math.floor(h/24+1e-9); let x=h-day*24; let H=Math.floor(x+1e-9), Mi=Math.round((x-H)*60); if(Mi===60){ H++; Mi=0; } if(H===24) H=0; return {H,Mi,day}; };
const hm=h=>{ const n=norm(h); return pad(n.H)+':'+pad(n.Mi); };
const h12=h=>{ const n=norm(h), H=n.H%12===0?12:n.H%12; return H+':'+pad(n.Mi)+' '+tx(n.H<12?'c.am':'c.pm'); };
const zs=z=>{ const s=z<0?'−':'+', a=Math.abs(z), H=Math.floor(a+1e-9), Mi=Math.round((a-H)*60); return UTC+s+H+(Mi?':'+pad(Mi):''); };
const dur=h=>{ const H=Math.floor(h+1e-9), Mi=Math.round((h-H)*60); return tx('c.hm',{h:H,m:Mi}); };
const dayS=d=>d>0?' ('+tx('c.next')+')':d<0?' ('+tx('c.prev')+')':'';
const TK=['A','B','C','D','E','F'], AFTER=['—','—','B','A','A','C, D, E'];
const PERMS=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
TB.topic({
id:ID, subj:'math', ord:181, short:"13:45 + 2 h 30 = 16:15",
hint:[],
route:[{kw:'plw',s:20}],
formula:'arrive = leave + time  ·  '+UTC+' = local − offset  ·  n = ⌊L ÷ x⌋⌊W ÷ y⌋⌊H ÷ z⌋',
params:{ t:{l:'p.t',u:'h',min:0,max:23.75,step:0.25}, dur:{l:'p.dur',u:'h',min:0.25,max:20,step:0.25}, z1:{l:'p.z1',u:'h',min:-12,max:14,step:0.25}, z2:{l:'p.z2',u:'h',min:-12,max:14,step:0.25},
  a:{l:'p.a',u:'',min:1,max:60,step:1}, b:{l:'p.b',u:'',min:1,max:60,step:1}, c:{l:'p.c',u:'',min:1,max:60,step:1}, m:{l:'p.m',choice:M} },
examples:[
  {id:'bus',set:{t:13.75,dur:2.5,z1:5.5,z2:0,a:4,b:1,c:6,m:M[0]},ic:'🚌'},
  {id:'flight',set:{t:2.5,dur:10,z1:5.5,z2:0,a:4,b:1,c:6,m:M[1]},ic:'✈️'},
  {id:'call',set:{t:19,dur:1,z1:-6,z2:5.5,a:4,b:1,c:6,m:M[1]},ic:'📞'},
  {id:'show',set:{t:9,dur:2,z1:0,z2:0,a:4,b:1,c:6,m:M[2]},ic:'🎭'},
  {id:'van',set:{t:9,dur:2,z1:0,z2:0,a:40,b:30,c:25,m:M[3]},ic:'🚚',box:[240,150,120]},
  {id:'crate',set:{t:9,dur:2,z1:0,z2:0,a:50,b:30,c:30,m:M[3]},ic:'🚢',box:[590,235,239]}
],
calc(p){ const k=md(p.m), r={k,t:p.t,dur:p.dur,z1:p.z1,z2:p.z2,a:p.a,b:p.b,c:p.c};
  r.end=p.t+p.dur;
  r.u0=p.t-p.z1; r.u1=r.u0+p.dur; r.e=r.u1+p.z2; r.dz=p.z2-p.z1;
  // precedence: A 2, B a, C 3 (after B), D b (after A), E c (after A), F 1 (after C, D, E)
  const D=[2,p.a,3,p.b,p.c,1], ES=[0,0,p.a,2,2,0]; ES[5]=Math.max(ES[2]+D[2],ES[3]+D[3],ES[4]+D[4]); const T=ES[5]+D[5];
  const LS=[]; LS[5]=ES[5]; LS[2]=LS[5]-D[2]; LS[3]=LS[5]-D[3]; LS[4]=LS[5]-D[4]; LS[1]=LS[2]-D[1]; LS[0]=Math.min(LS[3],LS[4])-D[0];
  r.D=D; r.ES=ES; r.LS=LS; r.T=T; r.fl=LS.map((v,i)=>v-ES[i]);
  const paths=[[1,2,5],[0,3,5],[0,4,5]].filter(P=>P.every(i=>r.fl[i]===0)); r.cp=paths.map(P=>P.map(i=>TK[i]).join(' → ')).join(' / ');
  return r; },
pack(ex,r){ const B=ex.box||[240,150,120], s=[r.a,r.b,r.c]; let best=null, worst=null;
  PERMS.forEach(P=>{ const x=s[P[0]], y=s[P[1]], z=s[P[2]], nx=Math.floor(B[0]/x), ny=Math.floor(B[1]/y), nz=Math.floor(B[2]/z), n=nx*ny*nz, o={x,y,z,nx,ny,nz,n};
    if(!best||n>best.n) best=o; if(!worst||n<worst.n) worst=o; });
  best.pc=best.n*r.a*r.b*r.c/(B[0]*B[1]*B[2])*100; return {B,best,worst}; },
vals(p,r,ex){ const k=r.k;
  if(k===0) return [[tx('v.s24'),hm(r.t)],[tx('v.s12'),h12(r.t)],[tx('v.dur'),dur(r.dur)],[tx('v.e24'),hm(r.end)+dayS(norm(r.end).day)],[tx('v.e12'),h12(r.end)]];
  if(k===1) return [[tx('v.dep',{z:zs(r.z1)}),hm(r.t)],[UTC,hm(r.u0)+dayS(norm(r.u0).day)],[tx('v.dur'),dur(r.dur)],[tx('v.arr',{z:zs(r.z2)}),hm(r.e)+dayS(norm(r.e).day)],[tx('v.dz'),(r.dz>=0?'+':'−')+dur(Math.abs(r.dz))]];
  if(k===2) return [[tx('v.T'),fmt(r.T)+' '+tx('c.days')],[tx('v.cp'),r.cp],[tx('v.fl'),TK.map((s,i)=>r.fl[i]>0?s+' '+r.fl[i]:null).filter(Boolean).join(', ')||'—']];
  const P=this.pack(ex,r), b=P.best; return [[tx('v.cont'),P.B.join(' × ')+' cm'],[tx('v.box'),r.a+' × '+r.b+' × '+r.c+' cm'],[tx('v.or'),b.x+' × '+b.y+' × '+b.z],[tx('v.n'),b.nx+' × '+b.ny+' × '+b.nz+' = '+b.n],[tx('v.pc'),fmt(b.pc,1)+'%']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], k=r.k, S=(q,v)=>tx('sw.'+q,v), nd=h=>{ const d=norm(h).day; return d>0?S('nextDay'):d<0?S('dayBefore'):''; };
  if(k===0){ const v={t:hm(r.t),d:dur(r.dur),t12:h12(r.t),end:hm(r.end),nd:nd(r.end),e12:h12(r.end)};
    out.push(S(ex.id==='bus'?'tBus':'tTrip',v));
    out.push(S('clock'));
    out.push(S('tAdd',v));
    out.push(S('t12',v));
    out.push(S('tTry')); }
  else if(k===1){ const v={t:hm(r.t),d:dur(r.dur),z1:zs(r.z1),z2:zs(r.z2),o1:zs(r.z1).replace(UTC,''),o2:zs(r.z2).replace(UTC,''),u0:hm(r.u0),nd0:nd(r.u0),u1:hm(r.u1),e:hm(r.e),nd1:nd(r.e)};
    out.push(S(ex.id==='call'?'zCall':'zTrip',v)+' '+S('zClocks',v));
    out.push(S('zIdea'));
    out.push(S('zUtc',v));
    out.push(S('zB',v)+(r.dz===0?' '+S('zSame'):''));
    out.push(S('zTry')); }
  else if(k===2){ const fl=TK.map((s,i)=>r.fl[i]>0?S(r.fl[i]===1?'fl1':'flN',{t:s,n:r.fl[i]}):null).filter(Boolean).join(', ');
    const v={b:r.D[1],d:r.D[3],e:r.D[4],T:r.T,cp:r.cp,fl};
    out.push(S('sIntro',v));
    out.push(S('sIdea'));
    out.push(S('sCrit',v));
    out.push(fl?S('sFloat',v):S('sNone'));
    out.push(S('sTry')); }
  else { const P=this.pack(ex,r), b=P.best, v={a:r.a,b:r.b,c:r.c,B:P.B.join(' × '),x:b.x,y:b.y,z:b.z,nx:b.nx,ny:b.ny,nz:b.nz,n:b.n,pc:fmt(b.pc,1),w:P.worst.n};
    out.push(S(ex.id==='van'?'pVan':'pShip',v));
    out.push(S('pIdea'));
    out.push(S('pBest',v)+(b.n===0?' '+S('pBig'):''));
    out.push(S('pTry')); }
  return out; },
talk(p,r,ex){ const k=r.k; let o;
  if(k===0) o={s:hm(r.t),s12:h12(r.t),d:dur(r.dur),e:hm(r.end),e12:h12(r.end),day:dayS(norm(r.end).day)};
  else if(k===1) o={s:hm(r.t),z1:zs(r.z1),u:hm(r.u0),v:hm(r.u1),d:dur(r.dur),e:hm(r.e),z2:zs(r.z2),day:dayS(norm(r.e).day),dz:(r.dz>=0?'+':'−')+dur(Math.abs(r.dz)),UTC};
  else if(k===2) o={T:r.T,cp:r.cp,fl:TK.map((s,i)=>r.fl[i]>0?s+' '+r.fl[i]:null).filter(Boolean).join(', ')||'—'};
  else { const P=this.pack(ex,r), b=P.best; o={o:b.x+' × '+b.y+' × '+b.z,n:b.n,nx:b.nx,ny:b.ny,nz:b.nz,p:fmt(b.pc,1),w:P.worst.n}; }
  return [tx('t1.'+k,o),tx('t2.'+k,o),tx('t3.'+k,o),tx('t4.'+ex.id),tx('t5')]; },
clock(c,x,y,R,h,col,lab){ c.save(); c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=4; c.stroke();
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; c.strokeStyle=THEME.muted; c.lineWidth=i%3?2:4; c.beginPath(); c.moveTo(x+Math.sin(a)*R*0.82,y-Math.cos(a)*R*0.82); c.lineTo(x+Math.sin(a)*R*0.93,y-Math.cos(a)*R*0.93); c.stroke(); }
  const n=norm(h), hh=(n.H%12)+n.Mi/60, am=hh/12*Math.PI*2, mm=n.Mi/60*Math.PI*2;
  c.strokeStyle=THEME.ink; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(am)*R*0.5,y-Math.cos(am)*R*0.5); c.stroke();
  c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(mm)*R*0.78,y-Math.cos(mm)*R*0.78); c.stroke();
  c.fillStyle=col; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); c.restore();
  label(c,hm(h),x,y+R+22,col,20); if(lab) label(c,lab,x,y-R-20,col,15); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, ph=fin?1:(t%7)/7;
  label(c,(ex.ic||'')+' '+tx('m'+k),24,30,THEME.gold,19,'left');
  const txt=(s,x,y,col,size,al,mw)=>{ c.font='800 '+(size||15)+'px '+CF; c.fillStyle=col||THEME.ink; c.textAlign=al||'left'; c.textBaseline='middle'; c.fillText(s,x,y,mw||400); };
  if(k===0){ const F=[0,0.25,0.6,1], x0=80, x1=600, y=300, now=r.t+r.dur*clamp(ph*1.15,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
    ['🏫','🏛','🌳','🏞'].forEach((ic,i)=>{ const x=x0+(x1-x0)*F[i], tt=r.t+r.dur*F[i]; c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=4; c.stroke();
      label(c,ic+' '+(i+1),x,y-44,THEME.ink,15); label(c,hm(tt)+dayS(norm(tt).day),x,y+40,THEME.vel,16); label(c,h12(tt),x,y+72,THEME.muted,13); });
    const f=clamp(ph*1.15,0,1); label(c,'🚌',x0+(x1-x0)*f,y-2,THEME.ink,24);
    this.clock(c,790,330,90,now,THEME.vel,tx('c.now'));
    readout(c,[hm(r.t)+' + '+dur(r.dur)+' = '+hm(r.end)+dayS(norm(r.end).day),h12(r.t)+' → '+h12(r.end)],W-340,60); }
  else if(k===1){ const f=clamp(ph*1.15,0,1), uN=r.u0+r.dur*f;
    this.clock(c,200,320,100,uN+r.z1,THEME.vel,'A · '+zs(r.z1)); this.clock(c,640,320,100,uN+r.z2,THEME.fric,'B · '+zs(r.z2));
    // the trip arc between the two places
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([8,7]); c.beginPath(); c.moveTo(300,250); c.quadraticCurveTo(420,140,540,250); c.stroke(); c.setLineDash([]);
    const bx=(1-f)*(1-f)*300+2*(1-f)*f*420+f*f*540, by=(1-f)*(1-f)*250+2*(1-f)*f*140+f*f*250; label(c,ex.id==='call'?'📞':'✈️',bx,by,THEME.ink,22);
    [[r.z1,200,THEME.vel],[r.z2,640,THEME.fric]].forEach(([z,x,col])=>{ const d=dayS(norm(uN+z).day).trim(); if(d) label(c,d,x,476,col,13); });
    // the offset strip (UTC −12 … +14)
    const sx0=80, sx1=880, sy=508, SX=z=>sx0+(z+12)/26*(sx1-sx0); c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(sx0,sy); c.lineTo(sx1,sy); c.stroke();
    [-12,-6,0,6,12].forEach(z=>{ txt((z>0?'+':z<0?'−':'')+Math.abs(z),SX(z),sy+18,THEME.muted,12,'center',40); });
    [[r.z1,THEME.vel,'A'],[r.z2,THEME.fric,'B']].forEach(([z,col,s])=>{ c.fillStyle=col; c.beginPath(); c.arc(SX(z),sy,8,0,7); c.fill(); txt(s,SX(z),sy-16,col,13,'center',30); });
    readout(c,[hm(r.t)+' − ('+zs(r.z1)+') = '+hm(r.u0)+' '+UTC,hm(r.u0)+' + '+dur(r.dur)+' = '+hm(r.u1)+' '+UTC,hm(r.u1)+' + ('+zs(r.z2)+') = '+hm(r.e)+dayS(norm(r.e).day)],W-360,40); }
  else if(k===2){ // precedence table + Gantt chart
    const tx0=24, ty0=70; c.fillStyle=THEME.panel; rr(c,tx0,ty0,330,40+6*44,12); c.fill();
    txt(tx('c.task'),tx0+12,ty0+20,THEME.muted,13,'left',190); txt(tx('c.after'),tx0+230,ty0+20,THEME.muted,13,'left',60); txt(tx('c.days'),tx0+322,ty0+20,THEME.muted,13,'right',50);
    TK.forEach((s,i)=>{ const y=ty0+60+i*44, crit=r.fl[i]===0; txt(s+'  '+tx('k.'+s),tx0+12,y,crit?THEME.force:THEME.ink,15,'left',210); txt(AFTER[i],tx0+230,y,THEME.ink,15,'left',70); txt(String(r.D[i]),tx0+322,y,THEME.ink,15,'right',40); });
    const gx0=390, gx1=930, gy0=110, rowH=50, sc=(gx1-gx0)/Math.max(r.T,1);
    for(let d=0;d<=r.T;d+=Math.max(1,Math.ceil(r.T/15))){ const x=gx0+d*sc; c.strokeStyle=THEME.grid.replace('0.06','0.18'); c.lineWidth=1; c.beginPath(); c.moveTo(x,gy0-10); c.lineTo(x,gy0+6*rowH); c.stroke(); txt(String(d),x,gy0+6*rowH+14,THEME.muted,12,'center',30); }
    txt(tx('c.days'),(gx0+gx1)/2,gy0+6*rowH+38,THEME.muted,13,'center',200);
    TK.forEach((s,i)=>{ const y=gy0+i*rowH, x=gx0+r.ES[i]*sc, w=r.D[i]*sc, crit=r.fl[i]===0;
      c.fillStyle=crit?THEME.force:THEME.vel; c.fillRect(x,y,Math.max(3,w),rowH-16); txt(s,x+Math.max(3,w)/2,y+(rowH-16)/2,'#fff',14,'center',Math.max(14,w));
      if(r.fl[i]>0){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,5]); c.strokeRect(x+w,y+4,r.fl[i]*sc,rowH-24); c.setLineDash([]); } });
    const cur=gx0+(fin?r.T:r.T*ph*1.1)*sc; if(cur<=gx1+1){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(cur,gy0-14); c.lineTo(cur,gy0+6*rowH); c.stroke(); }
    label(c,'T = '+r.T+' '+tx('c.days'),gx1-60,gy0-36,THEME.gold,16);
    readout(c,['F: '+r.a+' + 3 = '+(r.a+3)+', 2 + '+r.b+' = '+(r.b+2)+', 2 + '+r.c+' = '+(r.c+2),'→ '+r.ES[5]+' + 1 = '+r.T,r.cp],24,390); }
  else { const P=this.pack(ex,r), b=P.best, B=P.B;
    // top view (floor layer)
    const fx0=40, fy0=90, fw=500, fh=300, s=Math.min(fw/B[0],fh/B[1]), W0=B[0]*s, H0=B[1]*s;
    c.fillStyle=THEME.panel; c.fillRect(fx0,fy0,W0,H0); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(fx0,fy0,W0,H0);
    const nShow=fin?b.nx*b.ny:Math.floor(clamp(ph*1.2,0,1)*b.nx*b.ny), big=b.nx*b.ny>900;
    if(big){ c.fillStyle='rgba(255,179,71,0.55)'; c.fillRect(fx0,fy0,b.nx*b.x*s*(fin?1:clamp(ph*1.2,0,1)),b.ny*b.y*s); }
    else for(let i=0;i<nShow;i++){ const ix=i%b.nx, iy=Math.floor(i/b.nx); c.fillStyle=(ix+iy)%2?'#ffb347':'#ffa726'; c.fillRect(fx0+ix*b.x*s+1,fy0+iy*b.y*s+1,b.x*s-2,b.y*s-2); }
    label(c,'L = '+B[0]+' cm',fx0+W0/2,fy0+H0+20,THEME.ink,14); label(c,'W = '+B[1],fx0+W0+34,fy0+H0/2,THEME.ink,13);
    label(c,tx('c.top')+': '+b.nx+' × '+b.ny,fx0+W0/2,fy0-20,THEME.gold,15);
    // side view (layers)
    const sx0=640, sy1=480, sw=280, sh=200, s2=Math.min(sw/B[0],sh/B[2]), W2=B[0]*s2, H2=B[2]*s2;
    c.fillStyle=THEME.panel; c.fillRect(sx0,sy1-H2,W2,H2); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(sx0,sy1-H2,W2,H2);
    const layers=fin?b.nz:Math.min(b.nz,Math.floor(clamp(ph*1.2,0,1)*b.nz+0.999));
    for(let j=0;j<layers;j++){ c.fillStyle=j%2?'rgba(255,179,71,0.75)':'rgba(255,167,38,0.9)'; c.fillRect(sx0,sy1-(j+1)*b.z*s2,b.nx*b.x*s2,b.z*s2-1); }
    label(c,tx('c.side')+': '+b.nz+' '+tx('c.layers'),sx0+W2/2,sy1-H2-20,THEME.gold,14); label(c,'H = '+B[2],sx0+W2+30,sy1-H2/2,THEME.ink,13);
    readout(c,['⌊'+B[0]+' ÷ '+b.x+'⌋ × ⌊'+B[1]+' ÷ '+b.y+'⌋ × ⌊'+B[2]+' ÷ '+b.z+'⌋','= '+b.nx+' × '+b.ny+' × '+b.nz+' = '+b.n],W-340,40); }
  c.restore(); },
problems(p,r,ex){ const k=r.k; let cur;
  if(k===0) cur={from:true,q:tx('q1.0',{s:hm(r.t),d:dur(r.dur)}),steps:[`${hm(r.t)} + ${dur(r.dur)} = ${hm(r.end)}${dayS(norm(r.end).day)}`,`${hm(r.end)} = ${h12(r.end)}`],ans:hm(r.end)+' ('+h12(r.end)+')'};
  else if(k===1) cur={from:true,q:tx('q1.1',{s:hm(r.t),z1:zs(r.z1),d:dur(r.dur),z2:zs(r.z2)}),steps:[`${hm(r.t)} − (${zs(r.z1)}) = ${hm(r.u0)} ${UTC}`,`${hm(r.u0)} + ${dur(r.dur)} = ${hm(r.u1)} ${UTC}`,`${hm(r.u1)} + (${zs(r.z2)}) = ${hm(r.e)}${dayS(norm(r.e).day)}`],ans:hm(r.e)+dayS(norm(r.e).day)};
  else if(k===2) cur={from:true,q:tx('q1.2',{a:r.a,b:r.b,c:r.c}),steps:[`B → C → F: ${r.a} + 3 + 1 = ${r.a+4}`,`A → D → F: 2 + ${r.b} + 1 = ${r.b+3};  A → E → F: 2 + ${r.c} + 1 = ${r.c+3}`,tx('s.max',{T:r.T,cp:r.cp})],ans:tx('a.days',{n:r.T})};
  else { const P=this.pack(ex,r), b=P.best; cur={from:true,q:tx('q1.3',{a:r.a,b:r.b,c:r.c,L:P.B.join(' × ')}),steps:[tx('s.turn'),`⌊${P.B[0]} ÷ ${b.x}⌋ × ⌊${P.B[1]} ÷ ${b.y}⌋ × ⌊${P.B[2]} ÷ ${b.z}⌋ = ${b.nx} × ${b.ny} × ${b.nz}`,`= ${b.n}`],ans:String(b.n)}; }
  const s2=pick([9.75,13.5,15.25,18.75,20.5]), d2=pick([1.75,2.25,2.5,3.75]);
  const q2={q:tx('q2',{s:h12(s2),d:dur(d2)}),steps:[`${h12(s2)} = ${hm(s2)}`,`${hm(s2)} + ${dur(d2)} = ${hm(s2+d2)}`],ans:hm(s2+d2)+dayS(norm(s2+d2).day)};
  const [za,zb]=pick([[5.5,0],[0,-5],[1,8],[-8,5.5],[9,-4],[5.5,10]]), s3=pick([8,10.5,14,17.5,22]), e3=s3-za+zb;
  const q3={q:tx('q3',{s:hm(s3),z1:zs(za),z2:zs(zb)}),steps:[`${hm(s3)} − (${zs(za)}) = ${hm(s3-za)} ${UTC}`,`${hm(s3-za)} + (${zs(zb)}) = ${hm(e3)}`],ans:hm(e3)+dayS(norm(e3).day)};
  const a4=pick([2,3,4]), b4=pick([3,5,6]), c4=pick([2,4,7]), T4=a4+Math.max(b4,c4)+2;
  const q4={q:tx('q4',{a:a4,b:b4,c:c4}),steps:[`A → B → D: ${a4} + ${b4} + 2 = ${a4+b4+2}`,`A → C → D: ${a4} + ${c4} + 2 = ${a4+c4+2}`],ans:tx('a.days',{n:T4})};
  const [L5,W5,H5,x5,y5,z5]=pick([[60,40,30,20,10,10],[100,60,50,25,20,10],[80,45,40,20,15,10],[120,80,60,30,20,20]]), n5=Math.floor(L5/x5)*Math.floor(W5/y5)*Math.floor(H5/z5);
  const q5={q:tx('q5',{x:x5,y:y5,z:z5,L:L5,W:W5,H:H5}),steps:[`⌊${L5} ÷ ${x5}⌋ × ⌊${W5} ÷ ${y5}⌋ × ⌊${H5} ÷ ${z5}⌋`,`= ${Math.floor(L5/x5)} × ${Math.floor(W5/y5)} × ${Math.floor(H5/z5)} = ${n5}`],ans:String(n5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; }), starts=(t,l)=>(l||[]).some(w=>t.startsWith(w));
  let low=x.raw.toLowerCase().replace(/−/g,'-').replace(/×/g,' x ');
  // offsets: UTC+5:30, GMT-5
  const zz=[...low.matchAll(/(?:utc|gmt)\s*([+-])\s*(\d{1,2})(?::(\d{2}))?/g)];
  zz.slice(0,2).forEach((m,i)=>{ const v=(m[1]==='-'?-1:1)*(+m[2]+(m[3]?+m[3]/60:0)); setP(i?'z2':'z1',v,tx('p.z'+(i+1))+' = '+zs(v)); used(+m[2]); if(m[3]) used(+m[3]); });
  low=low.replace(/(?:utc|gmt)\s*[+-]\s*\d{1,2}(?::\d{2})?/g,' ');
  // a clock time 13:45 or 1:45 pm
  const tm=low.match(/(\d{1,2})[:.](\d{2})\s*(am|pm|a\.m\.|p\.m\.)?/);
  if(tm){ let H=+tm[1]%24; if(tm[3]&&tm[3][0]==='p'&&H<12) H+=12; if(tm[3]&&tm[3][0]==='a'&&H===12) H=0; const v=H+(+tm[2])/60; setP('t',v,tx('p.t')+' = '+hm(v)); used(+tm[1]); used(+tm[2]); low=low.replace(tm[0],' '); }
  // box sizes a x b x c (the last triple is the box)
  const tri=[...low.matchAll(/(\d+(?:\.\d+)?)\s*(?:x|by|por)\s*(\d+(?:\.\d+)?)\s*(?:x|by|por)\s*(\d+(?:\.\d+)?)/g)];
  if(tri.length){ const m=tri[tri.length-1]; ['a','b','c'].forEach((kk,i)=>{ setP(kk,+m[i+1],tx('c.box')+' '+'abc'[i]+' = '+m[i+1]+' cm'); used(+m[i+1]); }); tri.forEach(m0=>{ low=low.replace(m0[0],' '); }); }
  // durations (hours, minutes) and task days
  let hrs=null, days=[];
  for(const m of low.matchAll(/(\d+(?:\.\d+)?)\s*/g)){ const v=+m[1], aft=low.slice(m.index+m[0].length);
    if(starts(aft,K.hr)){ hrs=(hrs||0)+v; used(v); } else if(starts(aft,K.mn)){ hrs=(hrs||0)+v/60; used(v); } else if(starts(aft,K.dy)){ days.push(v); used(v); } }
  if(hrs!=null) setP('dur',hrs,tx('p.dur')+' = '+dur(hrs));
  days.slice(0,3).forEach((v,i)=>{ setP('abc'[i],v,tx('k.'+'BDE'[i])+' = '+v); }); },
tests:[
  ["en","bus timetable: the school trip bus leaves at 13:45 and the journey takes 2.5 hours, arrival in 24-hour time","bus",{"t":13.75,"dur":2.5,"m":M[0]}],
  ["en","flight across time zones: leaves at 02:30 local time UTC+5:30, flies 10 hours, lands in UTC+0","flight",{"t":2.5,"dur":10,"z1":5.5,"z2":0,"m":M[1]}],
  ["en","family video call: 7:00 pm in UTC-6, what is the local time in UTC+5:30? call lasts 1 hour","call",{"t":19,"dur":1,"z1":-6,"z2":5.5,"m":M[1]}],
  ["en","precedence table for the school show: posters 4 days, chairs 2 days, rehearsals 6 days, minimum time","show",{"a":4,"b":2,"c":6,"m":M[2]}],
  ["en","container packing: boxes 40 x 30 x 25 cm in a moving van, how many fit?","van",{"a":40,"b":30,"c":25,"m":M[3]}],
  ["en","container packing: fruit crates 50 x 30 x 30 cm in a shipping container","crate",{"a":50,"b":30,"c":30,"m":M[3]}],
  ["es","horario del autobús de la excursión: sale a las 09:15 y el viaje dura 3 horas","bus",{"t":9.25,"dur":3}],
  ["es","husos horarios: vuelo que sale a las 22:00 en UTC+1 y dura 8 horas hasta UTC-5","flight",{"t":22,"dur":8,"z1":1,"z2":-5}],
  ["hi","समय क्षेत्र: परिवार का वीडियो कॉल 20:00 बजे UTC-5 पर, UTC+5:30 में स्थानीय समय","call",{"t":20,"z1":-5,"z2":5.5}],
  ["hi","कंटेनर पैकिंग: ट्रक में 30 x 30 x 20 cm के डिब्बे","van",{"a":30,"b":30,"c":20}],
  ["te","పూర్వాపర పట్టిక: పాఠశాల నాటకం, పోస్టర్లు 5 రోజులు, కుర్చీలు 1 రోజు, సాధన 4 రోజులు","show",{"a":5,"b":1,"c":4}],
  ["te","బస్సు సమయ పట్టిక: విహారయాత్ర బస్సు 07:30 కి బయలుదేరి 4 గంటలు ప్రయాణం","bus",{"t":7.5,"dur":4}],
  ["ta","கால மண்டலங்கள்: விமானம் 23:00 மணிக்கு UTC+5:30 இல் புறப்பட்டு 9 மணி நேரம் பறந்து UTC+1 இல் இறங்குகிறது","flight",{"t":23,"dur":9,"z1":5.5,"z2":1}],
  ["ta","கொள்கலன் அடுக்குதல்: கப்பல் கொள்கலனில் 60 x 40 x 30 cm பழப்பெட்டிகள்","crate",{"a":60,"b":40,"c":30}],
  ["kn","ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ: ಶಾಲಾ ನಾಟಕ, ಪೋಸ್ಟರ್ 3 ದಿನ, ಕುರ್ಚಿ 2 ದಿನ, ಅಭ್ಯಾಸ 5 ದಿನ","show",{"a":3,"b":2,"c":5}],
  ["kn","ಕಂಟೇನರ್ ಜೋಡಣೆ: ಸಾಮಾನು ಸಾಗಣೆ ವಾಹನದಲ್ಲಿ 50 x 40 x 30 cm ಪೆಟ್ಟಿಗೆಗಳು","van",{"a":50,"b":40,"c":30}]
],
i18n:{
 en:{
  "sw.nextDay":" the next day","sw.dayBefore":" the day before","sw.tBus":"A bus leaves at {t} and takes {d} (h = hours, min = minutes).","sw.tTrip":"A trip leaves at {t} and takes {d} (h = hours, min = minutes).","sw.clock":"The <b>24-hour clock</b> counts from 00:00 (midnight) to 23:59, so morning and evening never get mixed up. After 12:00, take away 12 for the 12-hour clock (pm).","sw.tAdd":"{t} is {t12}. Add the journey: {t} + {d} = <b>{end}</b>{nd}.","sw.t12":"On a 12-hour clock that is {e12}. If the minutes pass 60, carry 1 hour; if the hours pass 24, it is the next day.","sw.tTry":"Try it: make the journey longer and watch the arrival clock pass midnight into the next day.","sw.zCall":"A video call starts at {t} in place A and lasts {d}; when does it end for a cousin in place B?","sw.zTrip":"Leave place A at {t} local time and travel for {d} to place B.","sw.zClocks":"A's clocks are {z1} and B's are {z2}.","sw.zIdea":"Every place sets its clock from one world time, <b>UTC</b>, plus or minus some hours (its time zone). To compare, change everything to UTC first.","sw.zUtc":"Start in UTC: {t} − ({o1}) = {u0}{nd0}. Add the trip: {u1} UTC.","sw.zB":"Change to B's time: {u1} + ({o2}) = <b>{e}</b>{nd1} at B.","sw.zSame":"Same time zone, so no change.","sw.zTry":"Try it: change the offset of B and watch the arrival clock jump by the same amount.","sw.fl1":"{t} ({n} spare day)","sw.flN":"{t} ({n} spare days)","sw.sIntro":"A school show needs 6 tasks, A to F. Some must wait for others: for example F (the show) waits for C, D and E. B takes {b} days, D {d}, E {e}.","sw.sIdea":"Draw the tasks as a chain. The longest chain from start to finish is the <b>critical path</b>: it sets the shortest possible time.","sw.sCrit":"Here the show needs at least <b>{T} days</b>. The critical path is {cp}: any delay there delays the whole show.","sw.sFloat":"Tasks off that path have spare time (float): {fl}.","sw.sNone":"Every task is on a critical path: there is no spare time at all.","sw.sTry":"Try it: make task B longer and watch the critical path switch to a different chain.","sw.pVan":"Pack boxes {a} × {b} × {c} cm into a van {B} cm. How many fit?","sw.pShip":"Pack boxes {a} × {b} × {c} cm into a shipping container {B} cm. How many fit?","sw.pIdea":"Along each side, count how many <b>whole</b> boxes fit (round down: part of a box does not fit). Multiply the three counts. Turning the box can change the answer.","sw.pBest":"Best way round ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> boxes, filling {pc}% of the space. The worst way fits only {w}.","sw.pBig":"The box is too big to fit at all.","sw.pTry":"Try it: change one box size by 1 cm and watch the count jump as rows fit or stop fitting.",
  "name":"Planning: 24-Hour Time, Timetables, Time Zones, Task Scheduling and Packing",
  "fsub":"arrival = departure + journey time; convert through "+UTC+" across time zones; a task starts when the tasks before it finish; count boxes edge by edge",
  "idea":"Planning is maths about time, order and space. The 24-hour clock runs from 00:00 to 23:59, so 3:15 pm is 15:15. Across time zones, change the local time to "+UTC+" (the world reference time), add the journey time, then change to the new local time. A precedence table lists which tasks must finish before others start; the longest chain of tasks sets the shortest possible project time. To pack a container, count how many boxes fit along each edge (rounding down) and multiply; turning the box can fit more.",
  "p.t":"start time","p.dur":"duration","p.z1":"offset of A","p.z2":"offset of B","p.a":"size a","p.b":"size b","p.c":"size c","p.m":"task",
  "m0":"24-hour clock and timetable","m1":"Time zones","m2":"Precedence table and scheduling","m3":"Container packing",
  "ex.bus":"🚌 School trip bus timetable","ex.flight":"✈️ Flight from India to the UK","ex.call":"📞 Family video call across time zones","ex.show":"🎭 Planning the school show","ex.van":"🚚 Packing a moving van","ex.crate":"🚢 Fruit crates in a shipping container",
  "v.s24":"leaves (24-hour)","v.s12":"leaves (12-hour)","v.dur":"journey time","v.e24":"arrives (24-hour)","v.e12":"arrives (12-hour)",
  "v.dep":"start, local time at A ({z})","v.arr":"end, local time at B ({z})","v.dz":"B is ahead of A by",
  "v.T":"shortest project time","v.cp":"critical path","v.fl":"spare time (float), days",
  "v.cont":"container (L × W × H)","v.box":"box","v.or":"best way to turn the box","v.n":"boxes that fit","v.pc":"space used",
  "c.am":"am","c.pm":"pm","c.hm":"{h} h {m} min","c.next":"next day","c.prev":"day before","c.now":"time now",
  "c.task":"task","c.after":"after","c.days":"days","c.top":"floor","c.side":"side","c.layers":"layers","c.box":"box",
  "k.A":"book the hall","k.B":"make posters","k.C":"sell tickets","k.D":"set out chairs","k.E":"rehearse","k.F":"show night",
  "t1.0":"The bus leaves at {s} ({s12}), the journey takes {d}, and it arrives at {e} ({e12}){day}.",
  "t2.0":"The 24-hour clock needs no am or pm: for pm times add 12 to the hour (3:15 pm = 15:15); 12:30 am is 00:30. To add a duration, add the hours, then the minutes, and carry 60 minutes as 1 hour.",
  "t3.0":"Ask: the bus is 25 minutes late at every stop. What are the new times at each stop?",
  "t1.1":"Start at {s} local time ({z1}) = {u} {UTC}. After {d} it is {v} {UTC}, which is {e} local time at B ({z2}){day}.",
  "t2.1":"Change the local time to {UTC}, add the journey time, then change to the other zone. Here B is ahead of A by {dz}.",
  "t3.1":"Ask: why does a flight going east seem to take longer by the clock than it really does?",
  "t1.2":"The show needs at least {T} days. The critical path is {cp}: a delay on any of these tasks delays the whole show.",
  "t2.2":"A precedence table says which tasks must finish first. Start each task as early as the tasks before it allow; tasks not on the critical path have spare time (float): {fl}.",
  "t3.2":"Ask: which task would you give extra helpers to, and why? (Critical paths on networks are in the Graphs and Networks topic.)",
  "t1.3":"Turned as {o}, {n} boxes fit ({nx} × {ny} × {nz}) and they fill {p}% of the space.",
  "t2.3":"Count how many boxes fit along each edge, round down, then multiply. Turning the box can fit more: the worst way fits only {w}.",
  "t3.3":"Ask: why can you not just divide the volume of the container by the volume of one box?",
  "t4.bus":"Bus and train timetables use the 24-hour clock so that no one mixes up morning and evening.",
  "t4.flight":"Airline tickets show departure and arrival in local time, so the flight time is hidden in the time difference.",
  "t4.call":"Families and companies in different countries check the time difference before they set up a video call.",
  "t4.show":"Event planners, builders and app teams all list tasks, what each depends on and how long it takes.",
  "t4.van":"Removal companies and delivery drivers plan how boxes stack so nothing moves on the road.",
  "t4.crate":"Shipping containers have standard sizes, so exporters choose crate sizes that waste as little space as possible.",
  "t5":"Good planning: write every step down, check the units (hours, minutes, days, cm) and leave some spare time.",
  "q1.0":"On the board: the bus leaves at {s} and the journey takes {d}. When does it arrive? Give the 24-hour and 12-hour time.",
  "q1.1":"On the board: you leave at {s} local time in {z1}. The journey takes {d}. What is the local time when you arrive in {z2}?",
  "q1.2":"On the board: tasks A (2 days), B ({a} days), C (3 days, after B), D ({b} days, after A), E ({c} days, after A), F (1 day, after C, D and E). What is the shortest time for the whole project?",
  "q1.3":"On the board: how many {a} × {b} × {c} cm boxes fit in a {L} cm container if you may turn the boxes (all the same way)?",
  "q2":"A film starts at {s} and lasts {d}. At what time does it end on the 24-hour clock?",
  "q3":"It is {s} in a city at {z1}. What time is it in a city at {z2}?",
  "q4":"Task A takes {a} days. B ({b} days) and C ({c} days) both start after A. D (2 days) starts after B and C. What is the shortest time for all four tasks?",
  "q5":"How many {x} × {y} × {z} cm boxes fit in a {L} × {W} × {H} cm crate, all placed the same way?",
  "s.max":"the longest chain sets the time: T = {T} ({cp})","s.turn":"try each way of turning the box and keep the largest count",
  "a.days":"{n} days"
 },
 es:{
  "sw.nextDay":" del día siguiente","sw.dayBefore":" del día anterior","sw.tBus":"Un autobús sale a las {t} y tarda {d} (h = horas, min = minutos).","sw.tTrip":"Un viaje sale a las {t} y dura {d} (h = horas, min = minutos).","sw.clock":"El <b>reloj de 24 horas</b> cuenta de 00:00 (medianoche) a 23:59, así que la mañana y la tarde nunca se confunden. Después de las 12:00, resta 12 para el reloj de 12 horas (p. m.).","sw.tAdd":"Las {t} son las {t12}. Suma el viaje: {t} + {d} = <b>{end}</b>{nd}.","sw.t12":"En un reloj de 12 horas son las {e12}. Si los minutos pasan de 60, lleva 1 hora; si las horas pasan de 24, es el día siguiente.","sw.tTry":"Pruébalo: alarga el viaje y mira cómo el reloj de llegada pasa la medianoche al día siguiente.","sw.zCall":"Una videollamada empieza a las {t} en el lugar A y dura {d}; ¿cuándo termina para un primo en el lugar B?","sw.zTrip":"Sales del lugar A a las {t} hora local y viajas {d} hasta el lugar B.","sw.zClocks":"Los relojes de A van a {z1} y los de B a {z2}.","sw.zIdea":"Cada lugar pone su reloj a partir de una hora mundial, la <b>UTC</b>, más o menos algunas horas (su huso horario). Para comparar, pasa primero todo a UTC.","sw.zUtc":"Empieza en UTC: {t} − ({o1}) = {u0}{nd0}. Suma el viaje: {u1} UTC.","sw.zB":"Pasa a la hora de B: {u1} + ({o2}) = <b>{e}</b>{nd1} en B.","sw.zSame":"Mismo huso horario, así que no cambia.","sw.zTry":"Pruébalo: cambia el desfase de B y mira cómo el reloj de llegada salta lo mismo.","sw.fl1":"{t} ({n} día de holgura)","sw.flN":"{t} ({n} días de holgura)","sw.sIntro":"Una función escolar necesita 6 tareas, de la A a la F. Algunas deben esperar a otras: por ejemplo, F (la función) espera a C, D y E. B tarda {b} días, D {d} y E {e}.","sw.sIdea":"Dibuja las tareas como una cadena. La cadena más larga del inicio al final es el <b>camino crítico</b>: marca el menor tiempo posible.","sw.sCrit":"Aquí la función necesita al menos <b>{T} días</b>. El camino crítico es {cp}: cualquier retraso ahí retrasa toda la función.","sw.sFloat":"Las tareas fuera de ese camino tienen tiempo de sobra (holgura): {fl}.","sw.sNone":"Todas las tareas están en un camino crítico: no hay nada de holgura.","sw.sTry":"Pruébalo: alarga la tarea B y mira cómo el camino crítico cambia a otra cadena.","sw.pVan":"Mete cajas de {a} × {b} × {c} cm en una furgoneta de {B} cm. ¿Cuántas caben?","sw.pShip":"Mete cajas de {a} × {b} × {c} cm en un contenedor marítimo de {B} cm. ¿Cuántas caben?","sw.pIdea":"En cada lado, cuenta cuántas cajas <b>enteras</b> caben (redondea hacia abajo: un trozo de caja no cabe). Multiplica las tres cuentas. Girar la caja puede cambiar la respuesta.","sw.pBest":"La mejor posición ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> cajas, que llenan el {pc}% del espacio. La peor solo mete {w}.","sw.pBig":"La caja es demasiado grande para caber.","sw.pTry":"Pruébalo: cambia una medida de la caja en 1 cm y mira cómo salta la cuenta cuando una fila cabe o deja de caber.",
  "name":"Planificación: hora de 24 horas, horarios, husos horarios, tareas y empaquetado",
  "fsub":"llegada = salida + duración; entre husos horarios pasa por "+UTC+"; una tarea empieza cuando acaban las anteriores; cuenta las cajas borde a borde",
  "idea":"Planificar es matemáticas de tiempo, orden y espacio. El reloj de 24 horas va de 00:00 a 23:59, así que las 3:15 de la tarde son las 15:15. Entre husos horarios, pasa la hora local a "+UTC+" (la hora de referencia mundial), suma la duración del viaje y pasa a la nueva hora local. Una tabla de precedencias indica qué tareas deben acabar antes de empezar otras; la cadena más larga fija el tiempo mínimo del proyecto. Para llenar un contenedor, cuenta cuántas cajas caben en cada borde (redondeando hacia abajo) y multiplica; girar la caja puede hacer que quepan más.",
  "p.t":"hora de inicio","p.dur":"duración","p.z1":"desfase de A","p.z2":"desfase de B","p.a":"medida a","p.b":"medida b","p.c":"medida c","p.m":"tarea",
  "m0":"Reloj de 24 horas y horario","m1":"Husos horarios","m2":"Tabla de precedencias y planificación","m3":"Empaquetado en contenedores",
  "ex.bus":"🚌 Horario del autobús de la excursión","ex.flight":"✈️ Vuelo de la India al Reino Unido","ex.call":"📞 Videollamada familiar entre husos horarios","ex.show":"🎭 Preparar la función escolar","ex.van":"🚚 Cargar una furgoneta de mudanza","ex.crate":"🚢 Cajas de fruta en un contenedor marítimo",
  "v.s24":"sale (24 horas)","v.s12":"sale (12 horas)","v.dur":"duración del viaje","v.e24":"llega (24 horas)","v.e12":"llega (12 horas)",
  "v.dep":"inicio, hora local en A ({z})","v.arr":"final, hora local en B ({z})","v.dz":"B va por delante de A",
  "v.T":"tiempo mínimo del proyecto","v.cp":"camino crítico","v.fl":"holgura, días",
  "v.cont":"contenedor (L × A × H)","v.box":"caja","v.or":"mejor forma de girar la caja","v.n":"cajas que caben","v.pc":"espacio usado",
  "c.am":"a. m.","c.pm":"p. m.","c.hm":"{h} h y {m} min","c.next":"día siguiente","c.prev":"día anterior","c.now":"hora actual",
  "c.task":"tarea","c.after":"tras","c.days":"días","c.top":"suelo","c.side":"lado","c.layers":"capas","c.box":"caja",
  "k.A":"reservar el salón","k.B":"hacer carteles","k.C":"vender entradas","k.D":"colocar sillas","k.E":"ensayar","k.F":"noche de la función",
  "t1.0":"El autobús sale a las {s} ({s12}), el viaje dura {d} y llega a las {e} ({e12}){day}.",
  "t2.0":"El reloj de 24 horas no necesita a. m. ni p. m.: por la tarde suma 12 a la hora (3:15 p. m. = 15:15); las 12:30 a. m. son las 00:30. Para sumar una duración, suma horas y minutos y pasa cada 60 minutos a 1 hora.",
  "t3.0":"Pregunta: el autobús llega 25 minutos tarde a cada parada. ¿Cuáles son las nuevas horas?",
  "t1.1":"Sales a las {s} hora local ({z1}) = {u} {UTC}. Tras {d} son las {v} {UTC}, es decir, las {e} hora local en B ({z2}){day}.",
  "t2.1":"Pasa la hora local a {UTC}, suma la duración y pasa al otro huso. Aquí B va {dz} por delante de A.",
  "t3.1":"Pregunta: ¿por qué un vuelo hacia el este parece durar más en el reloj de lo que dura de verdad?",
  "t1.2":"La función necesita al menos {T} días. El camino crítico es {cp}: un retraso en cualquiera de estas tareas retrasa toda la función.",
  "t2.2":"Una tabla de precedencias dice qué tareas deben acabar antes. Empieza cada tarea en cuanto lo permitan las anteriores; las que no están en el camino crítico tienen holgura: {fl}.",
  "t3.2":"Pregunta: ¿a qué tarea darías más ayudantes y por qué? (Los caminos críticos en redes están en el tema Grafos y redes.)",
  "t1.3":"Girada como {o}, caben {n} cajas ({nx} × {ny} × {nz}) y llenan el {p}% del espacio.",
  "t2.3":"Cuenta cuántas cajas caben en cada borde, redondea hacia abajo y multiplica. Girar la caja puede dar más: la peor forma solo da {w}.",
  "t3.3":"Pregunta: ¿por qué no basta con dividir el volumen del contenedor entre el volumen de una caja?",
  "t4.bus":"Los horarios de autobús y tren usan el reloj de 24 horas para no confundir mañana y tarde.",
  "t4.flight":"Los billetes de avión muestran la salida y la llegada en hora local, así que la duración queda escondida en la diferencia horaria.",
  "t4.call":"Familias y empresas de distintos países miran la diferencia horaria antes de quedar para una videollamada.",
  "t4.show":"Organizadores de eventos, constructores y equipos de aplicaciones apuntan cada tarea, de qué depende y cuánto dura.",
  "t4.van":"Las empresas de mudanzas y los repartidores planifican cómo apilar las cajas para que nada se mueva en la carretera.",
  "t4.crate":"Los contenedores marítimos tienen medidas estándar, así que los exportadores eligen cajas que desperdicien el menor espacio posible.",
  "t5":"Buena planificación: escribe cada paso, revisa las unidades (horas, minutos, días, cm) y deja algo de tiempo de margen.",
  "q1.0":"En la pizarra: el autobús sale a las {s} y el viaje dura {d}. ¿A qué hora llega? Da la hora de 24 y de 12 horas.",
  "q1.1":"En la pizarra: sales a las {s} hora local en {z1}. El viaje dura {d}. ¿Qué hora local es al llegar a {z2}?",
  "q1.2":"En la pizarra: tareas A (2 días), B ({a} días), C (3 días, tras B), D ({b} días, tras A), E ({c} días, tras A), F (1 día, tras C, D y E). ¿Cuál es el tiempo mínimo del proyecto?",
  "q1.3":"En la pizarra: ¿cuántas cajas de {a} × {b} × {c} cm caben en un contenedor de {L} cm si puedes girarlas (todas igual)?",
  "q2":"Una película empieza a las {s} y dura {d}. ¿A qué hora termina en el reloj de 24 horas?",
  "q3":"Son las {s} en una ciudad en {z1}. ¿Qué hora es en una ciudad en {z2}?",
  "q4":"La tarea A dura {a} días. B ({b} días) y C ({c} días) empiezan tras A. D (2 días) empieza tras B y C. ¿Cuál es el tiempo mínimo para las cuatro?",
  "q5":"¿Cuántas cajas de {x} × {y} × {z} cm caben en un cajón de {L} × {W} × {H} cm, todas colocadas igual?",
  "s.max":"la cadena más larga fija el tiempo: T = {T} ({cp})","s.turn":"prueba cada forma de girar la caja y quédate con la que da más",
  "a.days":"{n} días"
 },
 hi:{
  "sw.nextDay":" (अगले दिन)","sw.dayBefore":" (पिछले दिन)","sw.tBus":"एक बस {t} पर चलती है और {d} लेती है।","sw.tTrip":"एक यात्रा {t} पर शुरू होती है और {d} लेती है।","sw.clock":"<b>24-घंटे की घड़ी</b> 00:00 (आधी रात) से 23:59 तक गिनती है, इसलिए सुबह और शाम कभी नहीं मिलते। 12:00 के बाद 12-घंटे की घड़ी (अपराह्न) के लिए 12 घटाइए।","sw.tAdd":"{t} यानी {t12}। यात्रा जोड़िए: {t} + {d} = <b>{end}</b>{nd}।","sw.t12":"12-घंटे की घड़ी पर यह {e12} है। मिनट 60 से आगे जाएँ तो 1 घंटा आगे ले जाइए; घंटे 24 से आगे जाएँ तो अगला दिन है।","sw.tTry":"करके देखिए: यात्रा लंबी कीजिए और पहुँचने की घड़ी को आधी रात पार कर अगले दिन में जाते देखिए।","sw.zCall":"एक वीडियो कॉल जगह A में {t} पर शुरू होती है और {d} चलती है; जगह B में रहने वाले चचेरे भाई के लिए यह कब खत्म होती है?","sw.zTrip":"जगह A से स्थानीय समय {t} पर निकलिए और {d} की यात्रा करके जगह B पहुँचिए।","sw.zClocks":"A की घड़ियाँ {z1} पर हैं और B की {z2} पर।","sw.zIdea":"हर जगह अपनी घड़ी एक विश्व समय, <b>UTC</b>, में कुछ घंटे जोड़कर या घटाकर मिलाती है (उसका समय क्षेत्र)। तुलना के लिए पहले सब कुछ UTC में बदलिए।","sw.zUtc":"UTC से शुरू कीजिए: {t} − ({o1}) = {u0}{nd0}। यात्रा जोड़िए: {u1} UTC।","sw.zB":"B के समय में बदलिए: {u1} + ({o2}) = <b>{e}</b>{nd1}, B पर।","sw.zSame":"समय क्षेत्र वही है, इसलिए कोई बदलाव नहीं।","sw.zTry":"करके देखिए: B का अंतर बदलिए और पहुँचने की घड़ी को उतना ही उछलते देखिए।","sw.fl1":"{t} ({n} दिन फालतू)","sw.flN":"{t} ({n} दिन फालतू)","sw.sIntro":"स्कूल के कार्यक्रम के लिए 6 काम हैं, A से F तक। कुछ कामों को दूसरों का इंतज़ार करना पड़ता है: जैसे F (कार्यक्रम) C, D और E का इंतज़ार करता है। B में {b} दिन लगते हैं, D में {d}, E में {e}।","sw.sIdea":"कामों को एक शृंखला की तरह बनाइए। शुरू से अंत तक की सबसे लंबी शृंखला <b>क्रांतिक पथ</b> है: यही सबसे कम संभव समय तय करती है।","sw.sCrit":"यहाँ कार्यक्रम को कम से कम <b>{T} दिन</b> चाहिए। क्रांतिक पथ {cp} है: वहाँ की कोई भी देरी पूरे कार्यक्रम को देर कराती है।","sw.sFloat":"उस पथ से बाहर के कामों के पास फालतू समय (ढील) है: {fl}।","sw.sNone":"हर काम किसी क्रांतिक पथ पर है: बिल्कुल भी फालतू समय नहीं है।","sw.sTry":"करके देखिए: काम B को लंबा कीजिए और क्रांतिक पथ को दूसरी शृंखला पर जाते देखिए।","sw.pVan":"{a} × {b} × {c} cm के डिब्बे {B} cm की वैन में भरिए। कितने समाते हैं?","sw.pShip":"{a} × {b} × {c} cm के डिब्बे {B} cm के जहाज़ी कंटेनर में भरिए। कितने समाते हैं?","sw.pIdea":"हर भुजा के साथ गिनिए कि कितने <b>पूरे</b> डिब्बे समाते हैं (नीचे की ओर पूर्णांकित कीजिए: डिब्बे का टुकड़ा नहीं समाता)। तीनों गिनतियों का गुणा कीजिए। डिब्बा घुमाने से उत्तर बदल सकता है।","sw.pBest":"सबसे अच्छा तरीका ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> डिब्बे, जो {pc}% जगह भरते हैं। सबसे खराब तरीके में केवल {w} समाते हैं।","sw.pBig":"डिब्बा इतना बड़ा है कि बिल्कुल नहीं समाता।","sw.pTry":"करके देखिए: डिब्बे की एक माप 1 cm बदलिए और गिनती को उछलते देखिए, जब पंक्तियाँ समाने लगती हैं या समाना बंद कर देती हैं।",
  "name":"योजना: 24-घंटे का समय, समय-सारणी, समय क्षेत्र, कार्य अनुसूची और पैकिंग",
  "fsub":"पहुँचना = निकलना + यात्रा समय; समय क्षेत्रों के बीच "+UTC+" से होकर बदलें; कोई कार्य तब शुरू होता है जब उससे पहले के कार्य पूरे हों; डिब्बे हर किनारे पर गिनें",
  "idea":"योजना समय, क्रम और जगह का गणित है। 24-घंटे की घड़ी 00:00 से 23:59 तक चलती है, इसलिए दोपहर 3:15 = 15:15। समय क्षेत्रों के बीच स्थानीय समय को "+UTC+" (विश्व संदर्भ समय) में बदलें, यात्रा समय जोड़ें, फिर नए स्थानीय समय में बदलें। पूर्वता सारणी बताती है कि कौन-से कार्य दूसरों से पहले पूरे होने चाहिए; कार्यों की सबसे लंबी शृंखला परियोजना का न्यूनतम समय तय करती है। कंटेनर भरने के लिए हर किनारे पर कितने डिब्बे आते हैं गिनें (नीचे की ओर पूर्णांक), फिर गुणा करें; डिब्बा घुमाने से अधिक आ सकते हैं।",
  "p.t":"आरंभ समय","p.dur":"अवधि","p.z1":"A का अंतर","p.z2":"B का अंतर","p.a":"माप a","p.b":"माप b","p.c":"माप c","p.m":"कार्य",
  "m0":"24-घंटे की घड़ी और समय-सारणी","m1":"समय क्षेत्र","m2":"पूर्वता सारणी और अनुसूची","m3":"कंटेनर पैकिंग",
  "ex.bus":"🚌 स्कूल यात्रा बस की समय-सारणी","ex.flight":"✈️ भारत से ब्रिटेन की उड़ान","ex.call":"📞 समय क्षेत्रों के पार परिवार का वीडियो कॉल","ex.show":"🎭 स्कूल नाटक की योजना","ex.van":"🚚 सामान ढोने वाले ट्रक में पैकिंग","ex.crate":"🚢 जहाज़ी कंटेनर में फलों की पेटियाँ",
  "v.s24":"निकलता है (24-घंटे)","v.s12":"निकलता है (12-घंटे)","v.dur":"यात्रा समय","v.e24":"पहुँचता है (24-घंटे)","v.e12":"पहुँचता है (12-घंटे)",
  "v.dep":"आरंभ, A का स्थानीय समय ({z})","v.arr":"अंत, B का स्थानीय समय ({z})","v.dz":"B, A से इतना आगे है",
  "v.T":"परियोजना का न्यूनतम समय","v.cp":"क्रांतिक पथ","v.fl":"फालतू समय (ढील), दिन",
  "v.cont":"कंटेनर (L × W × H)","v.box":"डिब्बा","v.or":"डिब्बा घुमाने का सबसे अच्छा तरीका","v.n":"समाने वाले डिब्बे","v.pc":"उपयोग हुई जगह",
  "c.am":"पूर्वाह्न","c.pm":"अपराह्न","c.hm":"{h} घंटे {m} मिनट","c.next":"अगला दिन","c.prev":"पिछला दिन","c.now":"अभी का समय",
  "c.task":"कार्य","c.after":"के बाद","c.days":"दिन","c.top":"फ़र्श","c.side":"बगल","c.layers":"परतें","c.box":"डिब्बा",
  "k.A":"हॉल बुक करना","k.B":"पोस्टर बनाना","k.C":"टिकट बेचना","k.D":"कुर्सियाँ लगाना","k.E":"अभ्यास","k.F":"नाटक की रात",
  "t1.0":"बस {s} ({s12}) पर निकलती है, यात्रा {d} की है, और {e} ({e12}){day} पर पहुँचती है।",
  "t2.0":"24-घंटे की घड़ी में पूर्वाह्न-अपराह्न की ज़रूरत नहीं: दोपहर बाद के समय में घंटे में 12 जोड़ें (अपराह्न 3:15 = 15:15); रात 12:30 = 00:30। अवधि जोड़ने में घंटे, फिर मिनट जोड़ें और 60 मिनट को 1 घंटा बनाएँ।",
  "t3.0":"पूछें: बस हर पड़ाव पर 25 मिनट देर से है। हर पड़ाव का नया समय क्या होगा?",
  "t1.1":"स्थानीय समय {s} ({z1}) पर निकलें = {u} {UTC}। {d} बाद {v} {UTC} है, जो B ({z2}) पर स्थानीय समय {e}{day} है।",
  "t2.1":"स्थानीय समय को {UTC} में बदलें, यात्रा समय जोड़ें, फिर दूसरे क्षेत्र में बदलें। यहाँ B, A से {dz} आगे है।",
  "t3.1":"पूछें: पूर्व की ओर जाती उड़ान घड़ी के अनुसार असल से ज़्यादा लंबी क्यों लगती है?",
  "t1.2":"नाटक के लिए कम से कम {T} दिन चाहिए। क्रांतिक पथ {cp} है: इनमें से किसी भी कार्य में देरी पूरे नाटक को टाल देती है।",
  "t2.2":"पूर्वता सारणी बताती है कि कौन-से कार्य पहले पूरे होने चाहिए। हर कार्य उतनी जल्दी शुरू करें जितना पिछले कार्य अनुमति दें; क्रांतिक पथ से बाहर के कार्यों में ढील है: {fl}।",
  "t3.2":"पूछें: आप किस कार्य को अतिरिक्त सहायक देंगे और क्यों? (जालों पर क्रांतिक पथ 'आलेख और जाल' विषय में है।)",
  "t1.3":"{o} रूप में घुमाने पर {n} डिब्बे आते हैं ({nx} × {ny} × {nz}) और वे {p}% जगह भरते हैं।",
  "t2.3":"हर किनारे पर कितने डिब्बे आते हैं गिनें, नीचे की ओर पूर्णांक लें, फिर गुणा करें। डिब्बा घुमाने से अधिक आ सकते हैं: सबसे बुरे तरीके में केवल {w}।",
  "t3.3":"पूछें: कंटेनर के आयतन को एक डिब्बे के आयतन से भाग देना ही काफ़ी क्यों नहीं?",
  "t4.bus":"बस और रेल की समय-सारणी 24-घंटे की घड़ी इस्तेमाल करती है ताकि सुबह और शाम में भ्रम न हो।",
  "t4.flight":"हवाई टिकट पर निकलने और पहुँचने का समय स्थानीय समय में होता है, इसलिए उड़ान का समय समय-अंतर में छिपा रहता है।",
  "t4.call":"अलग-अलग देशों के परिवार और कंपनियाँ वीडियो कॉल तय करने से पहले समय-अंतर देखते हैं।",
  "t4.show":"कार्यक्रम आयोजक, निर्माता और ऐप टीमें हर कार्य, उसकी निर्भरता और उसका समय लिखते हैं।",
  "t4.van":"सामान ढोने वाली कंपनियाँ और डिलीवरी चालक डिब्बों को ऐसे जमाते हैं कि रास्ते में कुछ न हिले।",
  "t4.crate":"जहाज़ी कंटेनरों के मानक माप होते हैं, इसलिए निर्यातक ऐसे पेटी माप चुनते हैं जिससे कम से कम जगह बेकार जाए।",
  "t5":"अच्छी योजना: हर चरण लिखें, इकाइयाँ (घंटे, मिनट, दिन, cm) जाँचें और कुछ अतिरिक्त समय रखें।",
  "q1.0":"बोर्ड पर: बस {s} पर निकलती है और यात्रा {d} की है। वह कब पहुँचेगी? 24-घंटे और 12-घंटे का समय बताएँ।",
  "q1.1":"बोर्ड पर: आप {z1} में स्थानीय समय {s} पर निकलते हैं। यात्रा {d} की है। {z2} में पहुँचने पर स्थानीय समय क्या होगा?",
  "q1.2":"बोर्ड पर: कार्य A (2 दिन), B ({a} दिन), C (3 दिन, B के बाद), D ({b} दिन, A के बाद), E ({c} दिन, A के बाद), F (1 दिन, C, D और E के बाद)। पूरी परियोजना का न्यूनतम समय क्या है?",
  "q1.3":"बोर्ड पर: {L} cm के कंटेनर में {a} × {b} × {c} cm के कितने डिब्बे आएँगे, यदि डिब्बे घुमा सकते हैं (सभी एक ही तरह)?",
  "q2":"एक फ़िल्म {s} पर शुरू होती है और {d} चलती है। 24-घंटे की घड़ी में वह कब खत्म होगी?",
  "q3":"{z1} वाले शहर में {s} बजे हैं। {z2} वाले शहर में क्या समय है?",
  "q4":"कार्य A में {a} दिन लगते हैं। B ({b} दिन) और C ({c} दिन) दोनों A के बाद शुरू होते हैं। D (2 दिन) B और C के बाद शुरू होता है। चारों कार्यों का न्यूनतम समय क्या है?",
  "q5":"{L} × {W} × {H} cm की पेटी में {x} × {y} × {z} cm के कितने डिब्बे आएँगे, सभी एक ही तरह रखे हुए?",
  "s.max":"सबसे लंबी शृंखला समय तय करती है: T = {T} ({cp})","s.turn":"डिब्बा घुमाने का हर तरीका आज़माएँ और सबसे बड़ी गिनती रखें",
  "a.days":"{n} दिन"
 },
 te:{
  "sw.nextDay":" (మరుసటి రోజు)","sw.dayBefore":" (ముందటి రోజు)","sw.tBus":"ఒక బస్సు బయలుదేరే సమయం {t}, ప్రయాణ కాలం {d} (గం = గంటలు, ని = నిమిషాలు).","sw.tTrip":"ఒక ప్రయాణం మొదలయ్యే సమయం {t}, ప్రయాణ కాలం {d} (గం = గంటలు, ని = నిమిషాలు).","sw.clock":"<b>24-గంటల గడియారం</b> 00:00 (అర్ధరాత్రి) నుంచి 23:59 వరకు లెక్కిస్తుంది, కాబట్టి ఉదయం, సాయంత్రం ఎప్పుడూ కలగలిసిపోవు. 12:00 తర్వాత, 12-గంటల గడియారం (అపరాహ్నం) కోసం 12 తీసివేయండి.","sw.tAdd":"{t} అంటే {t12}. ప్రయాణం కలపండి: {t} + {d} = <b>{end}</b>{nd}.","sw.t12":"12-గంటల గడియారంలో అది {e12}. నిమిషాలు 60 దాటితే 1 గంట ముందుకు తీసుకెళ్లండి; గంటలు 24 దాటితే అది మరుసటి రోజు.","sw.tTry":"ప్రయత్నించండి: ప్రయాణాన్ని పొడిగించి, చేరే గడియారం అర్ధరాత్రి దాటి మరుసటి రోజుకు వెళ్లడం చూడండి.","sw.zCall":"ఒక వీడియో కాల్ ప్రదేశం A లో మొదలయ్యే సమయం {t}, అది సాగే కాలం {d}; ప్రదేశం B లో ఉన్న బంధువుకు అది ఎప్పుడు ముగుస్తుంది?","sw.zTrip":"ప్రదేశం A నుంచి బయలుదేరే స్థానిక సమయం {t}; ప్రయాణ కాలం {d}; గమ్యం ప్రదేశం B.","sw.zClocks":"A గడియారాలు {z1}, B గడియారాలు {z2}.","sw.zIdea":"ప్రతి ప్రదేశం తన గడియారాన్ని ఒకే ప్రపంచ సమయం <b>UTC</b> కి కొన్ని గంటలు కలిపి లేదా తీసివేసి పెట్టుకుంటుంది (దాని కాల మండలం). పోల్చడానికి ముందు అన్నిటినీ UTC లోకి మార్చండి.","sw.zUtc":"UTC తో మొదలుపెట్టండి: {t} − ({o1}) = {u0}{nd0}. ప్రయాణం కలపండి: {u1} UTC.","sw.zB":"B సమయంలోకి మార్చండి: {u1} + ({o2}) = <b>{e}</b>{nd1}, B వద్ద.","sw.zSame":"ఒకే కాల మండలం, కాబట్టి మార్పు లేదు.","sw.zTry":"ప్రయత్నించండి: B తేడాను మార్చి, చేరే గడియారం అంతే మొత్తం దూకడం చూడండి.","sw.fl1":"{t} (మిగులు సమయం {n} రోజు)","sw.flN":"{t} (మిగులు సమయం {n} రోజులు)","sw.sIntro":"బడి ప్రదర్శనకు 6 పనులు కావాలి, A నుంచి F వరకు. కొన్ని పనులు ఇతర పనుల కోసం ఆగాలి: ఉదాహరణకు F (ప్రదర్శన) C, D, E కోసం ఆగుతుంది. B కి {b} రోజులు, D కి {d}, E కి {e}.","sw.sIdea":"పనులను ఒక గొలుసులా గీయండి. మొదలు నుంచి ముగింపు వరకు పొడవైన గొలుసే <b>క్లిష్ట మార్గం</b>: అదే సాధ్యమైనంత తక్కువ సమయాన్ని నిర్ణయిస్తుంది.","sw.sCrit":"ఇక్కడ ప్రదర్శనకు కనీసం <b>{T} రోజులు</b> కావాలి. క్లిష్ట మార్గం {cp}: అక్కడ ఏ ఆలస్యమైనా మొత్తం ప్రదర్శనను ఆలస్యం చేస్తుంది.","sw.sFloat":"ఆ మార్గం బయటి పనులకు మిగులు సమయం ఉంది: {fl}.","sw.sNone":"ప్రతి పనీ ఏదో ఒక క్లిష్ట మార్గంలో ఉంది: మిగులు సమయం అసలు లేదు.","sw.sTry":"ప్రయత్నించండి: పని B ని పొడిగించి, క్లిష్ట మార్గం వేరే గొలుసుకు మారడం చూడండి.","sw.pVan":"{a} × {b} × {c} cm పెట్టెలను {B} cm వ్యాన్‌లో సర్దండి. ఎన్ని పడతాయి?","sw.pShip":"{a} × {b} × {c} cm పెట్టెలను {B} cm షిప్పింగ్ కంటైనర్‌లో సర్దండి. ఎన్ని పడతాయి?","sw.pIdea":"ప్రతి వైపు వెంట ఎన్ని <b>పూర్తి</b> పెట్టెలు పడతాయో లెక్కించండి (కిందికి సవరించండి: పెట్టెలో ముక్క పట్టదు). మూడు లెక్కలను గుణించండి. పెట్టెను తిప్పితే జవాబు మారవచ్చు.","sw.pBest":"ఉత్తమ అమరిక ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> పెట్టెలు, స్థలంలో {pc}% నింపుతాయి. చెత్త అమరికలో పట్టేవి {w} మాత్రమే.","sw.pBig":"పెట్టె చాలా పెద్దది, అసలు పట్టదు.","sw.pTry":"ప్రయత్నించండి: పెట్టె ఒక కొలతను 1 cm మార్చి, వరుసలు పట్టినప్పుడు లేదా పట్టనప్పుడు లెక్క దూకడం చూడండి.",
  "name":"ప్రణాళిక: 24-గంటల సమయం, సమయ పట్టికలు, కాల మండలాలు, పనుల షెడ్యూల్, ప్యాకింగ్",
  "fsub":"చేరే సమయం = బయలుదేరే సమయం + ప్రయాణ కాలం; కాల మండలాల మధ్య "+UTC+" ద్వారా మార్చండి; ముందటి పనులు ముగిసినప్పుడే ఒక పని మొదలవుతుంది; పెట్టెలను అంచు అంచునా లెక్కించండి",
  "idea":"ప్రణాళిక అంటే సమయం, క్రమం, స్థలం గురించిన గణితం. 24-గంటల గడియారం 00:00 నుంచి 23:59 వరకు నడుస్తుంది, కాబట్టి మధ్యాహ్నం 3:15 = 15:15. కాల మండలాల మధ్య స్థానిక సమయాన్ని "+UTC+" (ప్రపంచ ప్రామాణిక సమయం) కి మార్చి, ప్రయాణ కాలం కలిపి, కొత్త స్థానిక సమయానికి మార్చండి. పూర్వాపర పట్టిక ఏ పనులు ఇతర పనులకు ముందు ముగియాలో చెబుతుంది; పనుల పొడవైన గొలుసే ప్రాజెక్ట్ కనిష్ఠ కాలాన్ని నిర్ణయిస్తుంది. కంటైనర్ నింపడానికి ప్రతి అంచు వెంట ఎన్ని పెట్టెలు పడతాయో లెక్కించి (కిందికి పూర్ణాంకం) గుణించండి; పెట్టెను తిప్పితే ఎక్కువ పట్టవచ్చు.",
  "p.t":"ప్రారంభ సమయం","p.dur":"కాలవ్యవధి","p.z1":"A తేడా","p.z2":"B తేడా","p.a":"కొలత a","p.b":"కొలత b","p.c":"కొలత c","p.m":"పని",
  "m0":"24-గంటల గడియారం, సమయ పట్టిక","m1":"కాల మండలాలు","m2":"పూర్వాపర పట్టిక, షెడ్యూల్","m3":"కంటైనర్ ప్యాకింగ్",
  "ex.bus":"🚌 పాఠశాల విహారయాత్ర బస్సు సమయ పట్టిక","ex.flight":"✈️ భారత్ నుంచి బ్రిటన్ విమానం","ex.call":"📞 కాల మండలాల మధ్య కుటుంబ వీడియో కాల్","ex.show":"🎭 పాఠశాల నాటకం ప్రణాళిక","ex.van":"🚚 సామాను వ్యాన్‌లో ప్యాకింగ్","ex.crate":"🚢 ఓడ కంటైనర్‌లో పండ్ల పెట్టెలు",
  "v.s24":"బయలుదేరేది (24-గంటలు)","v.s12":"బయలుదేరేది (12-గంటలు)","v.dur":"ప్రయాణ కాలం","v.e24":"చేరేది (24-గంటలు)","v.e12":"చేరేది (12-గంటలు)",
  "v.dep":"ప్రారంభం, A స్థానిక సమయం ({z})","v.arr":"ముగింపు, B స్థానిక సమయం ({z})","v.dz":"B, A కంటే ఇంత ముందు",
  "v.T":"ప్రాజెక్ట్ కనిష్ఠ కాలం","v.cp":"క్లిష్ట మార్గం","v.fl":"మిగులు సమయం, రోజులు",
  "v.cont":"కంటైనర్ (L × W × H)","v.box":"పెట్టె","v.or":"పెట్టెను తిప్పే ఉత్తమ విధానం","v.n":"పట్టే పెట్టెలు","v.pc":"వాడిన స్థలం",
  "c.am":"పూర్వాహ్నం","c.pm":"అపరాహ్నం","c.hm":"{h} గం {m} ని","c.next":"మరుసటి రోజు","c.prev":"ముందటి రోజు","c.now":"ఇప్పటి సమయం",
  "c.task":"పని","c.after":"తర్వాత","c.days":"రోజులు","c.top":"నేల","c.side":"పక్క","c.layers":"పొరలు","c.box":"పెట్టె",
  "k.A":"హాలు బుక్ చేయడం","k.B":"పోస్టర్లు చేయడం","k.C":"టికెట్లు అమ్మడం","k.D":"కుర్చీలు వేయడం","k.E":"సాధన","k.F":"నాటకం రాత్రి",
  "t1.0":"బస్సు {s} ({s12}) కి బయలుదేరుతుంది, ప్రయాణం {d}, {e} ({e12}){day} కి చేరుతుంది.",
  "t2.0":"24-గంటల గడియారంలో పూర్వాహ్నం, అపరాహ్నం అవసరం లేదు: మధ్యాహ్నం తర్వాతి సమయాలకు గంటకు 12 కలపండి (అపరాహ్నం 3:15 = 15:15); రాత్రి 12:30 = 00:30. కాలవ్యవధి కలిపేటప్పుడు గంటలు, తర్వాత నిమిషాలు కలిపి 60 నిమిషాలను 1 గంటగా మార్చండి.",
  "t3.0":"అడగండి: బస్సు ప్రతి స్టాప్‌లో 25 నిమిషాలు ఆలస్యం. ప్రతి స్టాప్ కొత్త సమయాలు ఏమిటి?",
  "t1.1":"స్థానిక సమయం {s} ({z1}) కి బయలుదేరండి = {u} {UTC}. {d} తర్వాత {v} {UTC}, అంటే B ({z2}) వద్ద స్థానిక సమయం {e}{day}.",
  "t2.1":"స్థానిక సమయాన్ని {UTC} కి మార్చి, ప్రయాణ కాలం కలిపి, మరో మండలానికి మార్చండి. ఇక్కడ B, A కంటే {dz} ముందు ఉంది.",
  "t3.1":"అడగండి: తూర్పుకు వెళ్లే విమానం గడియారం ప్రకారం నిజం కంటే ఎక్కువ సమయం తీసుకున్నట్టు ఎందుకు కనిపిస్తుంది?",
  "t1.2":"నాటకానికి కనీసం {T} రోజులు కావాలి. క్లిష్ట మార్గం {cp}: వీటిలో ఏ పని ఆలస్యమైనా మొత్తం నాటకం ఆలస్యమవుతుంది.",
  "t2.2":"పూర్వాపర పట్టిక ఏ పనులు ముందు ముగియాలో చెబుతుంది. ముందటి పనులు అనుమతించినంత త్వరగా ప్రతి పని మొదలుపెట్టండి; క్లిష్ట మార్గంలో లేని పనులకు మిగులు సమయం ఉంటుంది: {fl}.",
  "t3.2":"అడగండి: ఏ పనికి అదనపు సహాయకులను ఇస్తారు, ఎందుకు? (జాలాలపై క్లిష్ట మార్గాలు 'గ్రాఫ్‌లు, జాలాలు' అంశంలో ఉన్నాయి.)",
  "t1.3":"{o} గా తిప్పితే {n} పెట్టెలు పడతాయి ({nx} × {ny} × {nz}), అవి {p}% స్థలం నింపుతాయి.",
  "t2.3":"ప్రతి అంచు వెంట ఎన్ని పెట్టెలు పడతాయో లెక్కించి, కిందికి పూర్ణాంకం తీసుకుని గుణించండి. పెట్టెను తిప్పితే ఎక్కువ పట్టవచ్చు: చెత్త విధానంలో {w} మాత్రమే.",
  "t3.3":"అడగండి: కంటైనర్ ఘనపరిమాణాన్ని ఒక పెట్టె ఘనపరిమాణంతో భాగిస్తే సరిపోదు ఎందుకు?",
  "t4.bus":"బస్సు, రైలు సమయ పట్టికలు ఉదయం, సాయంత్రం గందరగోళం రాకుండా 24-గంటల గడియారం వాడతాయి.",
  "t4.flight":"విమాన టికెట్లు బయలుదేరే, చేరే సమయాలను స్థానిక సమయంలో చూపుతాయి, కాబట్టి ప్రయాణ కాలం సమయ తేడాలో దాగి ఉంటుంది.",
  "t4.call":"వేర్వేరు దేశాల్లోని కుటుంబాలు, సంస్థలు వీడియో కాల్ ఏర్పాటు చేసే ముందు సమయ తేడా చూస్తాయి.",
  "t4.show":"కార్యక్రమ నిర్వాహకులు, నిర్మాణదారులు, యాప్ బృందాలు ప్రతి పని, అది దేనిపై ఆధారపడుతుంది, ఎంత సమయం అని రాస్తారు.",
  "t4.van":"సామాను తరలింపు సంస్థలు, డెలివరీ డ్రైవర్లు దారిలో ఏదీ కదలకుండా పెట్టెలను ఎలా పేర్చాలో ప్రణాళిక వేస్తారు.",
  "t4.crate":"ఓడ కంటైనర్లకు ప్రామాణిక కొలతలు ఉంటాయి, కాబట్టి ఎగుమతిదారులు తక్కువ స్థలం వృథా అయ్యే పెట్టె కొలతలు ఎంచుకుంటారు.",
  "t5":"మంచి ప్రణాళిక: ప్రతి దశ రాయండి, ప్రమాణాలు (గంటలు, నిమిషాలు, రోజులు, cm) సరిచూడండి, కొంత అదనపు సమయం ఉంచండి.",
  "q1.0":"బోర్డుపై: బస్సు {s} కి బయలుదేరుతుంది, ప్రయాణం {d}. ఎప్పుడు చేరుతుంది? 24-గంటల, 12-గంటల సమయం ఇవ్వండి.",
  "q1.1":"బోర్డుపై: మీరు {z1} లో స్థానిక సమయం {s} కి బయలుదేరుతారు. ప్రయాణం {d}. {z2} లో చేరినప్పుడు స్థానిక సమయం ఎంత?",
  "q1.2":"బోర్డుపై: పనులు A (2 రోజులు), B ({a} రోజులు), C (3 రోజులు, B తర్వాత), D ({b} రోజులు, A తర్వాత), E ({c} రోజులు, A తర్వాత), F (1 రోజు, C, D, E తర్వాత). మొత్తం ప్రాజెక్ట్‌కు కనిష్ఠ కాలం ఎంత?",
  "q1.3":"బోర్డుపై: పెట్టెలను తిప్పవచ్చు అయితే (అన్నీ ఒకేలా), {L} cm కంటైనర్‌లో {a} × {b} × {c} cm పెట్టెలు ఎన్ని పడతాయి?",
  "q2":"ఒక సినిమా {s} కి మొదలై {d} నడుస్తుంది. 24-గంటల గడియారంలో అది ఎప్పుడు ముగుస్తుంది?",
  "q3":"{z1} లోని నగరంలో సమయం {s}. {z2} లోని నగరంలో సమయం ఎంత?",
  "q4":"పని A కి {a} రోజులు. B ({b} రోజులు), C ({c} రోజులు) రెండూ A తర్వాత మొదలవుతాయి. D (2 రోజులు) B, C తర్వాత మొదలవుతుంది. నాలుగు పనులకు కనిష్ఠ కాలం ఎంత?",
  "q5":"{L} × {W} × {H} cm పెట్టెలో, అన్నీ ఒకేలా పెడితే {x} × {y} × {z} cm పెట్టెలు ఎన్ని పడతాయి?",
  "s.max":"పొడవైన గొలుసే కాలాన్ని నిర్ణయిస్తుంది: T = {T} ({cp})","s.turn":"పెట్టెను తిప్పే ప్రతి విధానం ప్రయత్నించి అతిపెద్ద లెక్క ఉంచండి",
  "a.days":"{n} రోజులు"
 },
 ta:{
  "sw.nextDay":" (அடுத்த நாள்)","sw.dayBefore":" (முந்தைய நாள்)","sw.tBus":"ஒரு பேருந்து புறப்படும் நேரம் {t}, பயண நேரம் {d} (மணி = மணி நேரம், நிமி = நிமிடங்கள்).","sw.tTrip":"ஒரு பயணம் தொடங்கும் நேரம் {t}, பயண நேரம் {d} (மணி = மணி நேரம், நிமி = நிமிடங்கள்).","sw.clock":"<b>24-மணி நேரக் கடிகாரம்</b> 00:00 (நள்ளிரவு) முதல் 23:59 வரை எண்ணுகிறது, எனவே காலையும் மாலையும் ஒருபோதும் குழம்புவதில்லை. 12:00 க்குப் பின், 12-மணி நேரக் கடிகாரத்துக்கு (பிற்பகல்) 12 கழியுங்கள்.","sw.tAdd":"{t} என்றால் {t12}. பயணத்தைக் கூட்டுங்கள்: {t} + {d} = <b>{end}</b>{nd}.","sw.t12":"12-மணி நேரக் கடிகாரத்தில் அது {e12}. நிமிடங்கள் 60 ஐத் தாண்டினால் 1 மணியை முன்னே கொண்டுசெல்லுங்கள்; மணிகள் 24 ஐத் தாண்டினால் அது அடுத்த நாள்.","sw.tTry":"முயன்று பாருங்கள்: பயணத்தை நீட்டி, வந்தடையும் கடிகாரம் நள்ளிரவைத் தாண்டி அடுத்த நாளுக்குச் செல்வதைப் பாருங்கள்.","sw.zCall":"ஒரு காணொலி அழைப்பு இடம் A இல் {t} மணிக்குத் தொடங்கி {d} நீடிக்கிறது; இடம் B இல் உள்ள உறவினருக்கு அது எப்போது முடியும்?","sw.zTrip":"இடம் A இலிருந்து உள்ளூர் நேரம் {t} மணிக்குப் புறப்பட்டு, {d} பயணம் செய்து இடம் B ஐ அடையுங்கள்.","sw.zClocks":"A கடிகாரங்கள் {z1}, B கடிகாரங்கள் {z2}.","sw.zIdea":"ஒவ்வோர் இடமும் தன் கடிகாரத்தை ஒரே உலக நேரமான <b>UTC</b> உடன் சில மணிகளைக் கூட்டியோ கழித்தோ அமைக்கிறது (அதன் கால மண்டலம்). ஒப்பிட, முதலில் எல்லாவற்றையும் UTC க்கு மாற்றுங்கள்.","sw.zUtc":"UTC இல் தொடங்குங்கள்: {t} − ({o1}) = {u0}{nd0}. பயணத்தைக் கூட்டுங்கள்: {u1} UTC.","sw.zB":"B நேரத்துக்கு மாற்றுங்கள்: {u1} + ({o2}) = <b>{e}</b>{nd1}, B இல்.","sw.zSame":"அதே கால மண்டலம், எனவே மாற்றம் இல்லை.","sw.zTry":"முயன்று பாருங்கள்: B இன் வேறுபாட்டை மாற்றி, வந்தடையும் கடிகாரம் அதே அளவு தாவுவதைப் பாருங்கள்.","sw.fl1":"{t} (மிகை நேரம் {n} நாள்)","sw.flN":"{t} (மிகை நேரம் {n} நாட்கள்)","sw.sIntro":"பள்ளி நிகழ்ச்சிக்கு A முதல் F வரை 6 பணிகள் தேவை. சில பணிகள் மற்றவற்றுக்காகக் காத்திருக்க வேண்டும்: எடுத்துக்காட்டாக F (நிகழ்ச்சி) C, D, E க்காகக் காத்திருக்கிறது. B எடுப்பது {b} நாட்கள், D {d}, E {e}.","sw.sIdea":"பணிகளை ஒரு சங்கிலியாக வரையுங்கள். தொடக்கம் முதல் முடிவு வரை உள்ள நீளமான சங்கிலியே <b>முக்கியப் பாதை</b>: அதுவே சாத்தியமான குறைந்த நேரத்தைத் தீர்மானிக்கிறது.","sw.sCrit":"இங்கே நிகழ்ச்சிக்குக் குறைந்தது <b>{T} நாட்கள்</b> தேவை. முக்கியப் பாதை {cp}: அங்கே எந்தத் தாமதமும் முழு நிகழ்ச்சியையும் தாமதப்படுத்தும்.","sw.sFloat":"அந்தப் பாதைக்கு வெளியே உள்ள பணிகளுக்கு மிகை நேரம் உண்டு: {fl}.","sw.sNone":"ஒவ்வொரு பணியும் ஏதோ ஒரு முக்கியப் பாதையில் உள்ளது: மிகை நேரமே இல்லை.","sw.sTry":"முயன்று பாருங்கள்: பணி B ஐ நீட்டி, முக்கியப் பாதை வேறு சங்கிலிக்கு மாறுவதைப் பாருங்கள்.","sw.pVan":"{a} × {b} × {c} cm பெட்டிகளை {B} cm வேனில் அடுக்குங்கள். எத்தனை பொருந்தும்?","sw.pShip":"{a} × {b} × {c} cm பெட்டிகளை {B} cm கப்பல் கொள்கலனில் அடுக்குங்கள். எத்தனை பொருந்தும்?","sw.pIdea":"ஒவ்வொரு பக்கத்திலும் எத்தனை <b>முழுப்</b> பெட்டிகள் பொருந்தும் என எண்ணுங்கள் (கீழ்நோக்கி முழுமையாக்குங்கள்: பெட்டியின் துண்டு பொருந்தாது). மூன்று எண்ணிக்கைகளையும் பெருக்குங்கள். பெட்டியைத் திருப்பினால் விடை மாறலாம்.","sw.pBest":"சிறந்த முறை ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> பெட்டிகள், இடத்தில் {pc}% நிரப்புகின்றன. மோசமான முறையில் பொருந்துவது {w} மட்டுமே.","sw.pBig":"பெட்டி மிகப் பெரியது, சிறிதும் பொருந்தாது.","sw.pTry":"முயன்று பாருங்கள்: பெட்டியின் ஓர் அளவை 1 cm மாற்றி, வரிசைகள் பொருந்தும்போதோ பொருந்தாமல் போகும்போதோ எண்ணிக்கை தாவுவதைப் பாருங்கள்.",
  "name":"திட்டமிடல்: 24-மணி நேரம், கால அட்டவணைகள், கால மண்டலங்கள், பணி அட்டவணை, அடுக்குதல்",
  "fsub":"சேரும் நேரம் = புறப்படும் நேரம் + பயண நேரம்; கால மண்டலங்களுக்கிடையே "+UTC+" வழியாக மாற்றுக; முந்தைய பணிகள் முடிந்ததும் ஒரு பணி தொடங்கும்; பெட்டிகளை ஒவ்வொரு விளிம்பிலும் எண்ணுக",
  "idea":"திட்டமிடல் என்பது நேரம், வரிசை, இடம் பற்றிய கணிதம். 24-மணி நேரக் கடிகாரம் 00:00 முதல் 23:59 வரை ஓடுகிறது, எனவே பிற்பகல் 3:15 = 15:15. கால மண்டலங்களுக்கிடையே உள்ளூர் நேரத்தை "+UTC+" (உலகக் குறிப்பு நேரம்) ஆக மாற்றி, பயண நேரத்தைக் கூட்டி, புதிய உள்ளூர் நேரமாக மாற்றுக. முன்னுரிமை அட்டவணை எந்தப் பணிகள் மற்றவற்றுக்கு முன் முடிய வேண்டும் எனக் கூறுகிறது; பணிகளின் நீளமான சங்கிலியே திட்டத்தின் குறைந்தபட்ச நேரத்தை நிர்ணயிக்கிறது. கொள்கலனை நிரப்ப ஒவ்வொரு விளிம்பிலும் எத்தனை பெட்டிகள் பொருந்தும் என எண்ணி (கீழ்நோக்கி முழுமையாக்கி) பெருக்குக; பெட்டியைத் திருப்பினால் அதிகம் பொருந்தலாம்.",
  "p.t":"தொடக்க நேரம்","p.dur":"கால அளவு","p.z1":"A இன் வேறுபாடு","p.z2":"B இன் வேறுபாடு","p.a":"அளவு a","p.b":"அளவு b","p.c":"அளவு c","p.m":"பணி",
  "m0":"24-மணி நேரக் கடிகாரமும் கால அட்டவணையும்","m1":"கால மண்டலங்கள்","m2":"முன்னுரிமை அட்டவணையும் பணி அட்டவணையும்","m3":"கொள்கலன் அடுக்குதல்",
  "ex.bus":"🚌 பள்ளிச் சுற்றுலாப் பேருந்துக் கால அட்டவணை","ex.flight":"✈️ இந்தியாவிலிருந்து பிரிட்டனுக்கு விமானம்","ex.call":"📞 கால மண்டலங்களைக் கடந்து குடும்ப காணொலி அழைப்பு","ex.show":"🎭 பள்ளி நாடகத் திட்டமிடல்","ex.van":"🚚 சாமான் வண்டியில் அடுக்குதல்","ex.crate":"🚢 கப்பல் கொள்கலனில் பழப்பெட்டிகள்",
  "v.s24":"புறப்படுவது (24-மணி)","v.s12":"புறப்படுவது (12-மணி)","v.dur":"பயண நேரம்","v.e24":"சேர்வது (24-மணி)","v.e12":"சேர்வது (12-மணி)",
  "v.dep":"தொடக்கம், A உள்ளூர் நேரம் ({z})","v.arr":"முடிவு, B உள்ளூர் நேரம் ({z})","v.dz":"B, A ஐ விட இவ்வளவு முன்னால்",
  "v.T":"திட்டத்தின் குறைந்தபட்ச நேரம்","v.cp":"முக்கியப் பாதை","v.fl":"மிகை நேரம், நாட்கள்",
  "v.cont":"கொள்கலன் (L × W × H)","v.box":"பெட்டி","v.or":"பெட்டியைத் திருப்பும் சிறந்த முறை","v.n":"பொருந்தும் பெட்டிகள்","v.pc":"பயன்பட்ட இடம்",
  "c.am":"முற்பகல்","c.pm":"பிற்பகல்","c.hm":"{h} மணி {m} நிமி","c.next":"அடுத்த நாள்","c.prev":"முந்தைய நாள்","c.now":"இப்போதைய நேரம்",
  "c.task":"பணி","c.after":"பின்","c.days":"நாட்கள்","c.top":"தரை","c.side":"பக்கம்","c.layers":"அடுக்குகள்","c.box":"பெட்டி",
  "k.A":"அரங்கை முன்பதிவு","k.B":"சுவரொட்டி செய்தல்","k.C":"நுழைவுச்சீட்டு விற்றல்","k.D":"நாற்காலி அமைத்தல்","k.E":"ஒத்திகை","k.F":"நாடக இரவு",
  "t1.0":"பேருந்து {s} ({s12}) க்குப் புறப்படுகிறது, பயணம் {d}, {e} ({e12}){day} க்குச் சேர்கிறது.",
  "t2.0":"24-மணி நேரக் கடிகாரத்துக்கு முற்பகல், பிற்பகல் தேவையில்லை: பிற்பகல் நேரங்களுக்கு மணியுடன் 12 கூட்டுக (பிற்பகல் 3:15 = 15:15); இரவு 12:30 = 00:30. கால அளவைக் கூட்ட மணிகளையும் பின் நிமிடங்களையும் கூட்டி, 60 நிமிடங்களை 1 மணியாக்குக.",
  "t3.0":"கேளுங்கள்: பேருந்து ஒவ்வொரு நிறுத்தத்திலும் 25 நிமிடம் தாமதம். ஒவ்வொரு நிறுத்தத்தின் புதிய நேரம் என்ன?",
  "t1.1":"உள்ளூர் நேரம் {s} ({z1}) இல் புறப்படுக = {u} {UTC}. {d} பின் {v} {UTC}, அதாவது B ({z2}) இல் உள்ளூர் நேரம் {e}{day}.",
  "t2.1":"உள்ளூர் நேரத்தை {UTC} ஆக மாற்றி, பயண நேரத்தைக் கூட்டி, மற்ற மண்டலத்துக்கு மாற்றுக. இங்கே B, A ஐ விட {dz} முன்னால்.",
  "t3.1":"கேளுங்கள்: கிழக்கு நோக்கிச் செல்லும் விமானம் கடிகாரப்படி உண்மையை விட அதிக நேரம் எடுப்பதுபோல் ஏன் தெரிகிறது?",
  "t1.2":"நாடகத்துக்குக் குறைந்தது {T} நாட்கள் தேவை. முக்கியப் பாதை {cp}: இவற்றில் எந்தப் பணி தாமதித்தாலும் முழு நாடகமும் தாமதிக்கும்.",
  "t2.2":"முன்னுரிமை அட்டவணை எந்தப் பணிகள் முதலில் முடிய வேண்டும் எனக் கூறுகிறது. முந்தைய பணிகள் அனுமதிக்கும் அளவுக்கு விரைவில் ஒவ்வொரு பணியையும் தொடங்குக; முக்கியப் பாதையில் இல்லாத பணிகளுக்கு மிகை நேரம் உண்டு: {fl}.",
  "t3.2":"கேளுங்கள்: எந்தப் பணிக்குக் கூடுதல் உதவியாளர்களைக் கொடுப்பீர்கள், ஏன்? (வலையமைப்புகளில் முக்கியப் பாதைகள் 'வரைபடங்களும் வலையமைப்புகளும்' தலைப்பில் உள்ளன.)",
  "t1.3":"{o} ஆகத் திருப்பினால் {n} பெட்டிகள் பொருந்துகின்றன ({nx} × {ny} × {nz}), அவை {p}% இடத்தை நிரப்புகின்றன.",
  "t2.3":"ஒவ்வொரு விளிம்பிலும் எத்தனை பெட்டிகள் பொருந்தும் என எண்ணி, கீழ்நோக்கி முழுமையாக்கி, பெருக்குக. பெட்டியைத் திருப்பினால் அதிகம் பொருந்தலாம்: மோசமான முறையில் {w} மட்டுமே.",
  "t3.3":"கேளுங்கள்: கொள்கலனின் கனஅளவை ஒரு பெட்டியின் கனஅளவால் வகுத்தால் மட்டும் போதாது ஏன்?",
  "t4.bus":"பேருந்து, தொடர்வண்டிக் கால அட்டவணைகள் காலை, மாலை குழப்பம் வராமல் 24-மணி நேரக் கடிகாரத்தைப் பயன்படுத்துகின்றன.",
  "t4.flight":"விமானச் சீட்டுகள் புறப்படும், சேரும் நேரங்களை உள்ளூர் நேரத்தில் காட்டுகின்றன, எனவே பயண நேரம் நேர வேறுபாட்டில் மறைந்திருக்கிறது.",
  "t4.call":"வெவ்வேறு நாடுகளில் உள்ள குடும்பங்களும் நிறுவனங்களும் காணொலி அழைப்பை அமைக்கும் முன் நேர வேறுபாட்டைப் பார்க்கின்றன.",
  "t4.show":"நிகழ்ச்சி ஏற்பாட்டாளர்கள், கட்டுநர்கள், செயலிக் குழுக்கள் ஒவ்வொரு பணியையும், அது எதைச் சார்ந்தது, எவ்வளவு நேரம் என்பதையும் எழுதுகின்றனர்.",
  "t4.van":"சாமான் இடமாற்ற நிறுவனங்களும் விநியோக ஓட்டுநர்களும் சாலையில் எதுவும் நகராதபடி பெட்டிகளை அடுக்கத் திட்டமிடுகின்றனர்.",
  "t4.crate":"கப்பல் கொள்கலன்களுக்குத் தரநிலை அளவுகள் உண்டு, எனவே ஏற்றுமதியாளர்கள் குறைந்த இடம் வீணாகும் பெட்டி அளவுகளைத் தேர்கின்றனர்.",
  "t5":"நல்ல திட்டமிடல்: ஒவ்வொரு படியையும் எழுதுக, அலகுகளை (மணி, நிமிடம், நாள், cm) சரிபார்க்க, கொஞ்சம் மிகை நேரம் வைக்க.",
  "q1.0":"பலகையில்: பேருந்து {s} க்குப் புறப்படுகிறது, பயணம் {d}. எப்போது சேரும்? 24-மணி, 12-மணி நேரங்களைத் தருக.",
  "q1.1":"பலகையில்: நீங்கள் {z1} இல் உள்ளூர் நேரம் {s} க்குப் புறப்படுகிறீர்கள். பயணம் {d}. {z2} இல் சேரும்போது உள்ளூர் நேரம் என்ன?",
  "q1.2":"பலகையில்: பணிகள் A (2 நாட்கள்), B ({a} நாட்கள்), C (3 நாட்கள், B பின்), D ({b} நாட்கள், A பின்), E ({c} நாட்கள், A பின்), F (1 நாள், C, D, E பின்). முழுத் திட்டத்துக்குக் குறைந்தபட்ச நேரம் என்ன?",
  "q1.3":"பலகையில்: பெட்டிகளைத் திருப்பலாம் எனில் (அனைத்தும் ஒரே மாதிரி), {L} cm கொள்கலனில் {a} × {b} × {c} cm பெட்டிகள் எத்தனை பொருந்தும்?",
  "q2":"ஒரு திரைப்படம் {s} க்குத் தொடங்கி {d} ஓடுகிறது. 24-மணி நேரக் கடிகாரத்தில் அது எப்போது முடியும்?",
  "q3":"{z1} இல் உள்ள நகரில் நேரம் {s}. {z2} இல் உள்ள நகரில் நேரம் என்ன?",
  "q4":"பணி A க்கு {a} நாட்கள். B ({b} நாட்கள்), C ({c} நாட்கள்) இரண்டும் A பின் தொடங்கும். D (2 நாட்கள்) B, C பின் தொடங்கும். நான்கு பணிகளுக்கும் குறைந்தபட்ச நேரம் என்ன?",
  "q5":"{L} × {W} × {H} cm பெட்டகத்தில், அனைத்தையும் ஒரே மாதிரி வைத்தால் {x} × {y} × {z} cm பெட்டிகள் எத்தனை பொருந்தும்?",
  "s.max":"நீளமான சங்கிலியே நேரத்தை நிர்ணயிக்கிறது: T = {T} ({cp})","s.turn":"பெட்டியைத் திருப்பும் ஒவ்வொரு முறையையும் முயன்று பெரிய எண்ணிக்கையை வைக்க",
  "a.days":"{n} நாட்கள்"
 },
 kn:{
  "sw.nextDay":" (ಮರುದಿನ)","sw.dayBefore":" (ಹಿಂದಿನ ದಿನ)","sw.tBus":"ಒಂದು ಬಸ್ ಹೊರಡುವ ಸಮಯ {t}, ಪ್ರಯಾಣದ ಅವಧಿ {d} (ಗಂ = ಗಂಟೆ, ನಿ = ನಿಮಿಷ).","sw.tTrip":"ಒಂದು ಪ್ರಯಾಣ ಆರಂಭವಾಗುವ ಸಮಯ {t}, ಪ್ರಯಾಣದ ಅವಧಿ {d} (ಗಂ = ಗಂಟೆ, ನಿ = ನಿಮಿಷ).","sw.clock":"<b>24-ಗಂಟೆ ಗಡಿಯಾರ</b> 00:00 (ಮಧ್ಯರಾತ್ರಿ) ಯಿಂದ 23:59 ವರೆಗೆ ಎಣಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಎಂದಿಗೂ ಗೊಂದಲವಾಗುವುದಿಲ್ಲ. 12:00 ರ ನಂತರ, 12-ಗಂಟೆ ಗಡಿಯಾರಕ್ಕೆ (ಅಪರಾಹ್ನ) 12 ಕಳೆಯಿರಿ.","sw.tAdd":"{t} ಎಂದರೆ {t12}. ಪ್ರಯಾಣ ಸೇರಿಸಿ: {t} + {d} = <b>{end}</b>{nd}.","sw.t12":"12-ಗಂಟೆ ಗಡಿಯಾರದಲ್ಲಿ ಅದು {e12}. ನಿಮಿಷಗಳು 60 ದಾಟಿದರೆ 1 ಗಂಟೆ ಮುಂದಕ್ಕೆ ಒಯ್ಯಿರಿ; ಗಂಟೆಗಳು 24 ದಾಟಿದರೆ ಅದು ಮರುದಿನ.","sw.tTry":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರಯಾಣವನ್ನು ಉದ್ದ ಮಾಡಿ, ತಲುಪುವ ಗಡಿಯಾರ ಮಧ್ಯರಾತ್ರಿ ದಾಟಿ ಮರುದಿನಕ್ಕೆ ಹೋಗುವುದನ್ನು ನೋಡಿ.","sw.zCall":"ಒಂದು ವಿಡಿಯೋ ಕರೆ ಸ್ಥಳ A ಯಲ್ಲಿ ಆರಂಭವಾಗುವ ಸಮಯ {t}, ಅದು ನಡೆಯುವ ಅವಧಿ {d}; ಸ್ಥಳ B ಯಲ್ಲಿರುವ ಸಂಬಂಧಿಗೆ ಅದು ಯಾವಾಗ ಮುಗಿಯುತ್ತದೆ?","sw.zTrip":"ಸ್ಥಳ A ಯಿಂದ ಹೊರಡುವ ಸ್ಥಳೀಯ ಸಮಯ {t}; ಪ್ರಯಾಣದ ಅವಧಿ {d}; ಗುರಿ ಸ್ಥಳ B.","sw.zClocks":"A ಯ ಗಡಿಯಾರಗಳು {z1}, B ಯ ಗಡಿಯಾರಗಳು {z2}.","sw.zIdea":"ಪ್ರತಿ ಸ್ಥಳವೂ ತನ್ನ ಗಡಿಯಾರವನ್ನು ಒಂದೇ ವಿಶ್ವ ಸಮಯ <b>UTC</b> ಗೆ ಕೆಲವು ಗಂಟೆ ಸೇರಿಸಿ ಅಥವಾ ಕಳೆದು ಹೊಂದಿಸುತ್ತದೆ (ಅದರ ಕಾಲವಲಯ). ಹೋಲಿಸಲು ಮೊದಲು ಎಲ್ಲವನ್ನೂ UTC ಗೆ ಬದಲಿಸಿ.","sw.zUtc":"UTC ಯಲ್ಲಿ ಆರಂಭಿಸಿ: {t} − ({o1}) = {u0}{nd0}. ಪ್ರಯಾಣ ಸೇರಿಸಿ: {u1} UTC.","sw.zB":"B ಯ ಸಮಯಕ್ಕೆ ಬದಲಿಸಿ: {u1} + ({o2}) = <b>{e}</b>{nd1}, B ಯಲ್ಲಿ.","sw.zSame":"ಅದೇ ಕಾಲವಲಯ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆ ಇಲ್ಲ.","sw.zTry":"ಪ್ರಯತ್ನಿಸಿ: B ಯ ವ್ಯತ್ಯಾಸ ಬದಲಿಸಿ, ತಲುಪುವ ಗಡಿಯಾರ ಅಷ್ಟೇ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.","sw.fl1":"{t} (ಹೆಚ್ಚುವರಿ ಸಮಯ {n} ದಿನ)","sw.flN":"{t} (ಹೆಚ್ಚುವರಿ ಸಮಯ {n} ದಿನಗಳು)","sw.sIntro":"ಶಾಲಾ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ A ಯಿಂದ F ವರೆಗೆ 6 ಕೆಲಸಗಳು ಬೇಕು. ಕೆಲವು ಕೆಲಸಗಳು ಇತರ ಕೆಲಸಗಳಿಗಾಗಿ ಕಾಯಬೇಕು: ಉದಾಹರಣೆಗೆ F (ಕಾರ್ಯಕ್ರಮ) C, D, E ಗಾಗಿ ಕಾಯುತ್ತದೆ. B ಗೆ {b} ದಿನ, D ಗೆ {d}, E ಗೆ {e}.","sw.sIdea":"ಕೆಲಸಗಳನ್ನು ಒಂದು ಸರಪಳಿಯಂತೆ ಎಳೆಯಿರಿ. ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗಿನ ಅತಿ ಉದ್ದದ ಸರಪಳಿಯೇ <b>ನಿರ್ಣಾಯಕ ಪಥ</b>: ಅದೇ ಸಾಧ್ಯವಾದ ಅತಿ ಕಡಿಮೆ ಸಮಯವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.sCrit":"ಇಲ್ಲಿ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಕನಿಷ್ಠ <b>{T} ದಿನ</b> ಬೇಕು. ನಿರ್ಣಾಯಕ ಪಥ {cp}: ಅಲ್ಲಿನ ಯಾವುದೇ ತಡ ಇಡೀ ಕಾರ್ಯಕ್ರಮವನ್ನು ತಡ ಮಾಡುತ್ತದೆ.","sw.sFloat":"ಆ ಪಥದ ಹೊರಗಿನ ಕೆಲಸಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಸಮಯವಿದೆ: {fl}.","sw.sNone":"ಪ್ರತಿ ಕೆಲಸವೂ ಯಾವುದೋ ನಿರ್ಣಾಯಕ ಪಥದಲ್ಲಿದೆ: ಹೆಚ್ಚುವರಿ ಸಮಯ ಸ್ವಲ್ಪವೂ ಇಲ್ಲ.","sw.sTry":"ಪ್ರಯತ್ನಿಸಿ: ಕೆಲಸ B ಯನ್ನು ಉದ್ದ ಮಾಡಿ, ನಿರ್ಣಾಯಕ ಪಥ ಬೇರೆ ಸರಪಳಿಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.pVan":"{a} × {b} × {c} cm ಪೆಟ್ಟಿಗೆಗಳನ್ನು {B} cm ವ್ಯಾನ್‌ನಲ್ಲಿ ತುಂಬಿಸಿ. ಎಷ್ಟು ಹಿಡಿಸುತ್ತವೆ?","sw.pShip":"{a} × {b} × {c} cm ಪೆಟ್ಟಿಗೆಗಳನ್ನು {B} cm ಹಡಗು ಕಂಟೇನರ್‌ನಲ್ಲಿ ತುಂಬಿಸಿ. ಎಷ್ಟು ಹಿಡಿಸುತ್ತವೆ?","sw.pIdea":"ಪ್ರತಿ ಬದಿಯ ಉದ್ದಕ್ಕೂ ಎಷ್ಟು <b>ಪೂರ್ಣ</b> ಪೆಟ್ಟಿಗೆಗಳು ಹಿಡಿಸುತ್ತವೆ ಎಂದು ಎಣಿಸಿ (ಕೆಳಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ: ಪೆಟ್ಟಿಗೆಯ ತುಂಡು ಹಿಡಿಸುವುದಿಲ್ಲ). ಮೂರೂ ಎಣಿಕೆಗಳನ್ನು ಗುಣಿಸಿ. ಪೆಟ್ಟಿಗೆಯನ್ನು ತಿರುಗಿಸಿದರೆ ಉತ್ತರ ಬದಲಾಗಬಹುದು.","sw.pBest":"ಅತ್ಯುತ್ತಮ ವಿಧಾನ ({x} × {y} × {z}): {nx} × {ny} × {nz} = <b>{n}</b> ಪೆಟ್ಟಿಗೆಗಳು, ಜಾಗದ {pc}% ತುಂಬುತ್ತವೆ. ಕೆಟ್ಟ ವಿಧಾನದಲ್ಲಿ ಹಿಡಿಸುವುದು {w} ಮಾತ್ರ.","sw.pBig":"ಪೆಟ್ಟಿಗೆ ತುಂಬಾ ದೊಡ್ಡದು, ಹಿಡಿಸುವುದೇ ಇಲ್ಲ.","sw.pTry":"ಪ್ರಯತ್ನಿಸಿ: ಪೆಟ್ಟಿಗೆಯ ಒಂದು ಅಳತೆಯನ್ನು 1 cm ಬದಲಿಸಿ, ಸಾಲುಗಳು ಹಿಡಿಸಿದಾಗ ಅಥವಾ ಹಿಡಿಸದಾಗ ಎಣಿಕೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಯೋಜನೆ: 24-ಗಂಟೆ ಸಮಯ, ವೇಳಾಪಟ್ಟಿ, ಕಾಲವಲಯಗಳು, ಕೆಲಸದ ವೇಳಾಪಟ್ಟಿ, ಜೋಡಣೆ",
  "fsub":"ತಲುಪುವ ಸಮಯ = ಹೊರಡುವ ಸಮಯ + ಪ್ರಯಾಣ ಕಾಲ; ಕಾಲವಲಯಗಳ ನಡುವೆ "+UTC+" ಮೂಲಕ ಬದಲಿಸಿ; ಹಿಂದಿನ ಕೆಲಸಗಳು ಮುಗಿದಾಗ ಒಂದು ಕೆಲಸ ಶುರುವಾಗುತ್ತದೆ; ಪೆಟ್ಟಿಗೆಗಳನ್ನು ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ಎಣಿಸಿ",
  "idea":"ಯೋಜನೆ ಎಂದರೆ ಸಮಯ, ಕ್ರಮ ಮತ್ತು ಸ್ಥಳದ ಗಣಿತ. 24-ಗಂಟೆ ಗಡಿಯಾರ 00:00 ರಿಂದ 23:59 ವರೆಗೆ ಓಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಧ್ಯಾಹ್ನ 3:15 = 15:15. ಕಾಲವಲಯಗಳ ನಡುವೆ ಸ್ಥಳೀಯ ಸಮಯವನ್ನು "+UTC+" (ವಿಶ್ವ ಉಲ್ಲೇಖ ಸಮಯ) ಗೆ ಬದಲಿಸಿ, ಪ್ರಯಾಣ ಕಾಲ ಕೂಡಿಸಿ, ಹೊಸ ಸ್ಥಳೀಯ ಸಮಯಕ್ಕೆ ಬದಲಿಸಿ. ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ ಯಾವ ಕೆಲಸಗಳು ಇತರ ಕೆಲಸಗಳಿಗಿಂತ ಮೊದಲು ಮುಗಿಯಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ; ಕೆಲಸಗಳ ಉದ್ದದ ಸರಪಳಿಯೇ ಯೋಜನೆಯ ಕನಿಷ್ಠ ಸಮಯ ನಿರ್ಧರಿಸುತ್ತದೆ. ಕಂಟೇನರ್ ತುಂಬಲು ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ಎಷ್ಟು ಪೆಟ್ಟಿಗೆ ಹಿಡಿಸುತ್ತದೆ ಎಂದು ಎಣಿಸಿ (ಕೆಳಗಿನ ಪೂರ್ಣಾಂಕ) ಗುಣಿಸಿ; ಪೆಟ್ಟಿಗೆ ತಿರುಗಿಸಿದರೆ ಹೆಚ್ಚು ಹಿಡಿಸಬಹುದು.",
  "p.t":"ಆರಂಭ ಸಮಯ","p.dur":"ಅವಧಿ","p.z1":"A ಯ ವ್ಯತ್ಯಾಸ","p.z2":"B ಯ ವ್ಯತ್ಯಾಸ","p.a":"ಅಳತೆ a","p.b":"ಅಳತೆ b","p.c":"ಅಳತೆ c","p.m":"ಕಾರ್ಯ",
  "m0":"24-ಗಂಟೆ ಗಡಿಯಾರ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ","m1":"ಕಾಲವಲಯಗಳು","m2":"ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ ಮತ್ತು ಕೆಲಸದ ವೇಳಾಪಟ್ಟಿ","m3":"ಕಂಟೇನರ್ ಜೋಡಣೆ",
  "ex.bus":"🚌 ಶಾಲಾ ಪ್ರವಾಸದ ಬಸ್ ವೇಳಾಪಟ್ಟಿ","ex.flight":"✈️ ಭಾರತದಿಂದ ಬ್ರಿಟನ್‌ಗೆ ವಿಮಾನ","ex.call":"📞 ಕಾಲವಲಯಗಳಾಚೆ ಕುಟುಂಬದ ವೀಡಿಯೊ ಕರೆ","ex.show":"🎭 ಶಾಲಾ ನಾಟಕದ ಯೋಜನೆ","ex.van":"🚚 ಸಾಮಾನು ಸಾಗಣೆ ವಾಹನದಲ್ಲಿ ಜೋಡಣೆ","ex.crate":"🚢 ಹಡಗಿನ ಕಂಟೇನರ್‌ನಲ್ಲಿ ಹಣ್ಣಿನ ಪೆಟ್ಟಿಗೆಗಳು",
  "v.s24":"ಹೊರಡುವುದು (24-ಗಂಟೆ)","v.s12":"ಹೊರಡುವುದು (12-ಗಂಟೆ)","v.dur":"ಪ್ರಯಾಣ ಕಾಲ","v.e24":"ತಲುಪುವುದು (24-ಗಂಟೆ)","v.e12":"ತಲುಪುವುದು (12-ಗಂಟೆ)",
  "v.dep":"ಆರಂಭ, A ಸ್ಥಳೀಯ ಸಮಯ ({z})","v.arr":"ಅಂತ್ಯ, B ಸ್ಥಳೀಯ ಸಮಯ ({z})","v.dz":"B, A ಗಿಂತ ಇಷ್ಟು ಮುಂದೆ",
  "v.T":"ಯೋಜನೆಯ ಕನಿಷ್ಠ ಸಮಯ","v.cp":"ನಿರ್ಣಾಯಕ ಪಥ","v.fl":"ಹೆಚ್ಚುವರಿ ಸಮಯ, ದಿನಗಳು",
  "v.cont":"ಕಂಟೇನರ್ (L × W × H)","v.box":"ಪೆಟ್ಟಿಗೆ","v.or":"ಪೆಟ್ಟಿಗೆ ತಿರುಗಿಸುವ ಉತ್ತಮ ವಿಧಾನ","v.n":"ಹಿಡಿಸುವ ಪೆಟ್ಟಿಗೆಗಳು","v.pc":"ಬಳಸಿದ ಸ್ಥಳ",
  "c.am":"ಪೂರ್ವಾಹ್ನ","c.pm":"ಅಪರಾಹ್ನ","c.hm":"{h} ಗಂ {m} ನಿ","c.next":"ಮರುದಿನ","c.prev":"ಹಿಂದಿನ ದಿನ","c.now":"ಈಗಿನ ಸಮಯ",
  "c.task":"ಕೆಲಸ","c.after":"ನಂತರ","c.days":"ದಿನಗಳು","c.top":"ನೆಲ","c.side":"ಪಕ್ಕ","c.layers":"ಪದರಗಳು","c.box":"ಪೆಟ್ಟಿಗೆ",
  "k.A":"ಸಭಾಂಗಣ ಕಾಯ್ದಿರಿಸುವುದು","k.B":"ಪೋಸ್ಟರ್ ಮಾಡುವುದು","k.C":"ಟಿಕೆಟ್ ಮಾರುವುದು","k.D":"ಕುರ್ಚಿ ಜೋಡಿಸುವುದು","k.E":"ಅಭ್ಯಾಸ","k.F":"ನಾಟಕದ ರಾತ್ರಿ",
  "t1.0":"ಬಸ್ {s} ({s12}) ಕ್ಕೆ ಹೊರಡುತ್ತದೆ, ಪ್ರಯಾಣ {d}, {e} ({e12}){day} ಕ್ಕೆ ತಲುಪುತ್ತದೆ.",
  "t2.0":"24-ಗಂಟೆ ಗಡಿಯಾರಕ್ಕೆ ಪೂರ್ವಾಹ್ನ, ಅಪರಾಹ್ನ ಬೇಕಿಲ್ಲ: ಮಧ್ಯಾಹ್ನದ ನಂತರದ ಸಮಯಕ್ಕೆ ಗಂಟೆಗೆ 12 ಕೂಡಿಸಿ (ಅಪರಾಹ್ನ 3:15 = 15:15); ರಾತ್ರಿ 12:30 = 00:30. ಅವಧಿ ಕೂಡಿಸುವಾಗ ಗಂಟೆ, ನಂತರ ನಿಮಿಷ ಕೂಡಿಸಿ, 60 ನಿಮಿಷವನ್ನು 1 ಗಂಟೆಯಾಗಿಸಿ.",
  "t3.0":"ಕೇಳಿ: ಬಸ್ ಪ್ರತಿ ನಿಲ್ದಾಣದಲ್ಲಿ 25 ನಿಮಿಷ ತಡ. ಪ್ರತಿ ನಿಲ್ದಾಣದ ಹೊಸ ಸಮಯ ಏನು?",
  "t1.1":"ಸ್ಥಳೀಯ ಸಮಯ {s} ({z1}) ಕ್ಕೆ ಹೊರಡಿ = {u} {UTC}. {d} ನಂತರ {v} {UTC}, ಅಂದರೆ B ({z2}) ಯಲ್ಲಿ ಸ್ಥಳೀಯ ಸಮಯ {e}{day}.",
  "t2.1":"ಸ್ಥಳೀಯ ಸಮಯವನ್ನು {UTC} ಗೆ ಬದಲಿಸಿ, ಪ್ರಯಾಣ ಕಾಲ ಕೂಡಿಸಿ, ಇನ್ನೊಂದು ವಲಯಕ್ಕೆ ಬದಲಿಸಿ. ಇಲ್ಲಿ B, A ಗಿಂತ {dz} ಮುಂದೆ ಇದೆ.",
  "t3.1":"ಕೇಳಿ: ಪೂರ್ವಕ್ಕೆ ಹೋಗುವ ವಿಮಾನ ಗಡಿಯಾರದ ಪ್ರಕಾರ ನಿಜಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಂಡಂತೆ ಏಕೆ ಕಾಣುತ್ತದೆ?",
  "t1.2":"ನಾಟಕಕ್ಕೆ ಕನಿಷ್ಠ {T} ದಿನ ಬೇಕು. ನಿರ್ಣಾಯಕ ಪಥ {cp}: ಇವುಗಳಲ್ಲಿ ಯಾವ ಕೆಲಸ ತಡವಾದರೂ ಇಡೀ ನಾಟಕ ತಡವಾಗುತ್ತದೆ.",
  "t2.2":"ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ ಯಾವ ಕೆಲಸಗಳು ಮೊದಲು ಮುಗಿಯಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ. ಹಿಂದಿನ ಕೆಲಸಗಳು ಬಿಟ್ಟಷ್ಟು ಬೇಗ ಪ್ರತಿ ಕೆಲಸ ಶುರು ಮಾಡಿ; ನಿರ್ಣಾಯಕ ಪಥದಲ್ಲಿ ಇಲ್ಲದ ಕೆಲಸಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಸಮಯ ಇದೆ: {fl}.",
  "t3.2":"ಕೇಳಿ: ಯಾವ ಕೆಲಸಕ್ಕೆ ಹೆಚ್ಚು ಸಹಾಯಕರನ್ನು ಕೊಡುತ್ತೀರಿ, ಏಕೆ? (ಜಾಲಗಳಲ್ಲಿ ನಿರ್ಣಾಯಕ ಪಥ 'ನಕ್ಷೆಗಳು ಮತ್ತು ಜಾಲಗಳು' ವಿಷಯದಲ್ಲಿದೆ.)",
  "t1.3":"{o} ಆಗಿ ತಿರುಗಿಸಿದರೆ {n} ಪೆಟ್ಟಿಗೆ ಹಿಡಿಸುತ್ತವೆ ({nx} × {ny} × {nz}), ಅವು {p}% ಸ್ಥಳ ತುಂಬುತ್ತವೆ.",
  "t2.3":"ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ಎಷ್ಟು ಪೆಟ್ಟಿಗೆ ಹಿಡಿಸುತ್ತವೆ ಎಂದು ಎಣಿಸಿ, ಕೆಳಗಿನ ಪೂರ್ಣಾಂಕ ತೆಗೆದು ಗುಣಿಸಿ. ಪೆಟ್ಟಿಗೆ ತಿರುಗಿಸಿದರೆ ಹೆಚ್ಚು ಹಿಡಿಸಬಹುದು: ಕೆಟ್ಟ ವಿಧಾನದಲ್ಲಿ {w} ಮಾತ್ರ.",
  "t3.3":"ಕೇಳಿ: ಕಂಟೇನರ್‌ನ ಘನಫಲವನ್ನು ಒಂದು ಪೆಟ್ಟಿಗೆಯ ಘನಫಲದಿಂದ ಭಾಗಿಸಿದರೆ ಸಾಕಾಗುವುದಿಲ್ಲ ಏಕೆ?",
  "t4.bus":"ಬಸ್ ಮತ್ತು ರೈಲು ವೇಳಾಪಟ್ಟಿಗಳು ಬೆಳಿಗ್ಗೆ, ಸಂಜೆ ಗೊಂದಲ ಆಗದಂತೆ 24-ಗಂಟೆ ಗಡಿಯಾರ ಬಳಸುತ್ತವೆ.",
  "t4.flight":"ವಿಮಾನ ಟಿಕೆಟ್‌ಗಳು ಹೊರಡುವ ಮತ್ತು ತಲುಪುವ ಸಮಯವನ್ನು ಸ್ಥಳೀಯ ಸಮಯದಲ್ಲಿ ತೋರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರಯಾಣ ಕಾಲ ಸಮಯ ವ್ಯತ್ಯಾಸದಲ್ಲಿ ಅಡಗಿರುತ್ತದೆ.",
  "t4.call":"ಬೇರೆ ಬೇರೆ ದೇಶಗಳ ಕುಟುಂಬಗಳು ಮತ್ತು ಸಂಸ್ಥೆಗಳು ವೀಡಿಯೊ ಕರೆ ನಿಗದಿ ಮಾಡುವ ಮೊದಲು ಸಮಯ ವ್ಯತ್ಯಾಸ ನೋಡುತ್ತವೆ.",
  "t4.show":"ಕಾರ್ಯಕ್ರಮ ಸಂಘಟಕರು, ನಿರ್ಮಾಪಕರು ಮತ್ತು ಆ್ಯಪ್ ತಂಡಗಳು ಪ್ರತಿ ಕೆಲಸ, ಅದು ಯಾವುದನ್ನು ಅವಲಂಬಿಸಿದೆ, ಎಷ್ಟು ಸಮಯ ಎಂದು ಬರೆಯುತ್ತಾರೆ.",
  "t4.van":"ಸಾಮಾನು ಸ್ಥಳಾಂತರ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ವಿತರಣಾ ಚಾಲಕರು ದಾರಿಯಲ್ಲಿ ಏನೂ ಅಲುಗಾಡದಂತೆ ಪೆಟ್ಟಿಗೆ ಜೋಡಿಸಲು ಯೋಜಿಸುತ್ತಾರೆ.",
  "t4.crate":"ಹಡಗಿನ ಕಂಟೇನರ್‌ಗಳಿಗೆ ಪ್ರಮಾಣಿತ ಅಳತೆಗಳಿವೆ, ಆದ್ದರಿಂದ ರಫ್ತುದಾರರು ಕಡಿಮೆ ಸ್ಥಳ ವ್ಯರ್ಥವಾಗುವ ಪೆಟ್ಟಿಗೆ ಅಳತೆ ಆರಿಸುತ್ತಾರೆ.",
  "t5":"ಒಳ್ಳೆಯ ಯೋಜನೆ: ಪ್ರತಿ ಹಂತ ಬರೆಯಿರಿ, ಮಾನಗಳನ್ನು (ಗಂಟೆ, ನಿಮಿಷ, ದಿನ, cm) ಪರಿಶೀಲಿಸಿ, ಸ್ವಲ್ಪ ಹೆಚ್ಚುವರಿ ಸಮಯ ಇಡಿ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: ಬಸ್ {s} ಕ್ಕೆ ಹೊರಡುತ್ತದೆ, ಪ್ರಯಾಣ {d}. ಯಾವಾಗ ತಲುಪುತ್ತದೆ? 24-ಗಂಟೆ ಮತ್ತು 12-ಗಂಟೆ ಸಮಯ ಕೊಡಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: ನೀವು {z1} ನಲ್ಲಿ ಸ್ಥಳೀಯ ಸಮಯ {s} ಕ್ಕೆ ಹೊರಡುತ್ತೀರಿ. ಪ್ರಯಾಣ {d}. {z2} ನಲ್ಲಿ ತಲುಪಿದಾಗ ಸ್ಥಳೀಯ ಸಮಯ ಎಷ್ಟು?",
  "q1.2":"ಫಲಕದಲ್ಲಿ: ಕೆಲಸಗಳು A (2 ದಿನ), B ({a} ದಿನ), C (3 ದಿನ, B ನಂತರ), D ({b} ದಿನ, A ನಂತರ), E ({c} ದಿನ, A ನಂತರ), F (1 ದಿನ, C, D, E ನಂತರ). ಇಡೀ ಯೋಜನೆಗೆ ಕನಿಷ್ಠ ಸಮಯ ಎಷ್ಟು?",
  "q1.3":"ಫಲಕದಲ್ಲಿ: ಪೆಟ್ಟಿಗೆ ತಿರುಗಿಸಬಹುದಾದರೆ (ಎಲ್ಲ ಒಂದೇ ರೀತಿ), {L} cm ಕಂಟೇನರ್‌ನಲ್ಲಿ {a} × {b} × {c} cm ಪೆಟ್ಟಿಗೆ ಎಷ್ಟು ಹಿಡಿಸುತ್ತವೆ?",
  "q2":"ಒಂದು ಚಲನಚಿತ್ರ {s} ಕ್ಕೆ ಶುರುವಾಗಿ {d} ನಡೆಯುತ್ತದೆ. 24-ಗಂಟೆ ಗಡಿಯಾರದಲ್ಲಿ ಅದು ಯಾವಾಗ ಮುಗಿಯುತ್ತದೆ?",
  "q3":"{z1} ನ ನಗರದಲ್ಲಿ ಸಮಯ {s}. {z2} ನ ನಗರದಲ್ಲಿ ಸಮಯ ಎಷ್ಟು?",
  "q4":"ಕೆಲಸ A ಗೆ {a} ದಿನ. B ({b} ದಿನ) ಮತ್ತು C ({c} ದಿನ) ಎರಡೂ A ನಂತರ ಶುರು. D (2 ದಿನ) B ಮತ್ತು C ನಂತರ ಶುರು. ನಾಲ್ಕೂ ಕೆಲಸಗಳಿಗೆ ಕನಿಷ್ಠ ಸಮಯ ಎಷ್ಟು?",
  "q5":"{L} × {W} × {H} cm ಪೆಟ್ಟಿಯಲ್ಲಿ, ಎಲ್ಲವನ್ನೂ ಒಂದೇ ರೀತಿ ಇಟ್ಟರೆ {x} × {y} × {z} cm ಪೆಟ್ಟಿಗೆ ಎಷ್ಟು ಹಿಡಿಸುತ್ತವೆ?",
  "s.max":"ಉದ್ದದ ಸರಪಳಿಯೇ ಸಮಯ ನಿರ್ಧರಿಸುತ್ತದೆ: T = {T} ({cp})","s.turn":"ಪೆಟ್ಟಿಗೆ ತಿರುಗಿಸುವ ಪ್ರತಿ ವಿಧಾನ ಪ್ರಯತ್ನಿಸಿ ದೊಡ್ಡ ಎಣಿಕೆ ಇಡಿ",
  "a.days":"{n} ದಿನ"
 }
},
kw:{
  en:{law:["timetable","24-hour time","time zones","time difference","local time","precedence table","task scheduling","gantt chart","container packing","pack boxes"],
    ex:{bus:["bus timetable","school trip bus","bus leaves"],flight:["flight across time zones","lands in utc","flies"],call:["video call","family call"],show:["school show","precedence table"],van:["moving van","removal van"],crate:["shipping container","fruit crates"]},
    plw:["bus timetable","train timetable","journey timetable","24-hour time","time zones","utc+","utc-","gmt+","local time","time difference","precedence table","gantt chart","container packing"],
    hr:["hour","hr","h "],mn:["min"],dy:["day"]},
  es:{law:["horario","husos horarios","hora local","diferencia horaria","tabla de precedencias","planificación de tareas","diagrama de gantt","empaquetado","contenedor"],
    ex:{bus:["horario del autobús","excursión"],flight:["vuelo"],call:["videollamada"],show:["función escolar","tabla de precedencias"],van:["furgoneta","mudanza"],crate:["contenedor marítimo","cajas de fruta"]},
    plw:["horario del autobús","horario de tren","husos horarios","hora local","diferencia horaria","tabla de precedencias","empaquetado"],
    hr:["hora"],mn:["minuto"],dy:["día","dia"]},
  hi:{law:["समय-सारणी","समय सारणी","समय क्षेत्र","स्थानीय समय","पूर्वता सारणी","कार्य अनुसूची","कंटेनर पैकिंग"],
    ex:{bus:["बस की समय","स्कूल यात्रा"],flight:["उड़ान"],call:["वीडियो कॉल"],show:["स्कूल नाटक","पूर्वता सारणी"],van:["ट्रक","सामान ढोने"],crate:["जहाज़ी कंटेनर","फलों की पेटी"]},
    plw:["बस की समय","समय क्षेत्र","स्थानीय समय","पूर्वता सारणी","कंटेनर पैकिंग"],
    hr:["घंटे","घंटा"],mn:["मिनट"],dy:["दिन"]},
  te:{law:["సమయ పట్టిక","కాల మండల","స్థానిక సమయం","పూర్వాపర పట్టిక","పనుల షెడ్యూల్","కంటైనర్ ప్యాకింగ్"],
    ex:{bus:["బస్సు సమయ","విహారయాత్ర బస్సు"],flight:["విమానం"],call:["వీడియో కాల్"],show:["పాఠశాల నాటకం","పూర్వాపర పట్టిక"],van:["సామాను వ్యాన్","వ్యాన్"],crate:["ఓడ కంటైనర్","పండ్ల పెట్టె"]},
    plw:["బస్సు సమయ పట్టిక","కాల మండల","స్థానిక సమయం","పూర్వాపర పట్టిక","కంటైనర్ ప్యాకింగ్"],
    hr:["గంట"],mn:["నిమిష"],dy:["రోజు","రోజుల"]},
  ta:{law:["கால அட்டவணை","கால மண்டல","உள்ளூர் நேரம்","முன்னுரிமை அட்டவணை","பணி அட்டவணை","கொள்கலன் அடுக்குதல்"],
    ex:{bus:["பேருந்துக் கால","சுற்றுலாப் பேருந்து"],flight:["விமானம்"],call:["காணொலி அழைப்பு"],show:["பள்ளி நாடக","முன்னுரிமை அட்டவணை"],van:["சாமான் வண்டி"],crate:["கப்பல் கொள்கலன","பழப்பெட்டி"]},
    plw:["பேருந்துக் கால அட்டவணை","கால மண்டல","உள்ளூர் நேரம்","முன்னுரிமை அட்டவணை","கொள்கலன் அடுக்குதல்"],
    hr:["மணி"],mn:["நிமிட"],dy:["நாள்","நாட்க"]},
  kn:{law:["ವೇಳಾಪಟ್ಟಿ","ಕಾಲವಲಯ","ಸ್ಥಳೀಯ ಸಮಯ","ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ","ಕಂಟೇನರ್ ಜೋಡಣೆ"],
    ex:{bus:["ಬಸ್ ವೇಳಾಪಟ್ಟಿ","ಶಾಲಾ ಪ್ರವಾಸ"],flight:["ವಿಮಾನ"],call:["ವೀಡಿಯೊ ಕರೆ"],show:["ಶಾಲಾ ನಾಟಕ","ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ"],van:["ಸಾಮಾನು ಸಾಗಣೆ ವಾಹನ"],crate:["ಹಡಗಿನ ಕಂಟೇನರ್","ಹಣ್ಣಿನ ಪೆಟ್ಟಿಗೆ"]},
    plw:["ಬಸ್ ವೇಳಾಪಟ್ಟಿ","ಕಾಲವಲಯ","ಸ್ಥಳೀಯ ಸಮಯ","ಮುನ್ನಾದ್ಯತೆ ಕೋಷ್ಟಕ","ಕಂಟೇನರ್ ಜೋಡಣೆ"],
    hr:["ಗಂಟೆ"],mn:["ನಿಮಿಷ"],dy:["ದಿನ"]}
}
});
})(window.TB);
