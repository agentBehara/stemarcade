// Ruler-and-Compass Constructions (circle, rectangle, perpendicular bisector, angle bisector, parallel line, triangles SSS/SAS, hexagon in a circle, circumcircle) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='constructions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const [rr,d,t]=pick([[3,5,4],[5,13,12],[6,10,8],[8,17,15],[2.5,6.5,6]]);
  return [{q:tx('qg',{r:rr,d}),steps:[tx('sg1'),`PT = √(OP² − r²) = √(${d}² − ${rr}²)`],ans:`PT = ${fmt(t)} cm`}]; };
// construction: circle, rectangle, perpendicular bisector, angle bisector, parallel line, triangle SSS, triangle SAS, hexagon, circumcircle (any unknown value → the first)
const C=['○ r','▭ a × b','⟂ AB','∠ ÷ 2','∥ P','△ a, b, c','△ a, ∠, b','⬡ in ○','△ → ○','P ⟶ ○ ⟋'], mOf=p=>Math.max(0,C.indexOf(p.m));
// construction 10 (US HS Geometry, G-C.A.4): tangents from an outside point P — a = radius r, b = OP  TANGENT_DONE
const OTP='∠O⁠T⁠P';
const KEY=['ci','re','pb','ab','pa','ss','sa','hx','cc','tg'];
const NS=[3,4,4,3,3,3,4,4,3,5];   // steps per construction
const D=x=>fmt(x,1);
function tri(a,b,c){ // A=(0,0), B=(a,0), AC=b, BC=c; C above AB
  const cx=(a*a+b*b-c*c)/(2*a), cy=Math.sqrt(Math.max(0,b*b-cx*cx)); return [[0,0],[a,0],[cx,cy]]; }
TB.topic({
id:ID, subj:'math', ord:124, short:"○ ⟂ ∠ ∥ ⌒",
hint:["angle"],
route:[{kw:'cnw',s:10}],
formula:'compass = equal distances',
params:{ a:{l:'p.a',u:'cm',min:1,max:12,step:0.5}, b:{l:'p.b',u:'cm',min:1,max:12,step:0.5}, c:{l:'p.c',u:'cm',min:1,max:12,step:0.5}, th:{l:'p.th',u:'°',min:20,max:160,step:1,kind:'angle'}, m:{l:'p.m',choice:C} },
examples:[
  {id:'bangle',set:{a:3.5,b:5,c:4,th:60,m:C[0]},ic:'💍'},
  {id:'notebook',set:{a:8,b:5,c:4,th:60,m:C[1]},ic:'📒'},
  {id:'well',set:{a:8,b:5,c:4,th:60,m:C[2]},ic:'🏡'},
  {id:'kite',set:{a:6,b:5,c:4,th:70,m:C[3]},ic:'🪁'},
  {id:'rail',set:{a:6,b:3,c:4,th:60,m:C[4]},ic:'🚆'},
  {id:'roof',set:{a:6,b:5,c:4,th:60,m:C[5]},ic:'🏠'},
  {id:'honeycomb',set:{a:4,b:5,c:4,th:60,m:C[7]},ic:'🐝'},
  {id:'tower',set:{a:7,b:6,c:5,th:60,m:C[8]},ic:'📡'}
],
calc(p){ const m=mOf(p), a=p.a, b=p.b, c=p.c, th=p.th, r={m,key:KEY[m],a,b,c,th,N:NS[m]};
  r.d=2*a; r.diag=Math.hypot(a,b); r.h=a/2; r.ht=th/2; r.ok=a<b+c&&b<a+c&&c<a+b; r.per=a+b+c; r.hp=6*a;
  r.okT=b>a+1e-9; r.tl=r.okT?Math.sqrt(b*b-a*a):NaN; r.c3=Math.sqrt(Math.max(0,a*a+b*b-2*a*b*Math.cos(th*RAD)));
  const s=(a+b+c)/2, K=Math.sqrt(Math.max(0,s*(s-a)*(s-b)*(s-c))); r.R=K>1e-9?a*b*c/(4*K):NaN;
  return r; },
vals(p,r,ex){ const rows=[[tx('v.mode'),tx('m'+r.m)]];
  if(r.m===0) rows.push([tx('v.r'),D(r.a)+' cm'],[tx('v.d'),D(r.d)+' cm']);
  else if(r.m===1) rows.push(['AB',D(r.a)+' cm'],['AD',D(r.b)+' cm'],['AC = BD',D(r.diag)+' cm']);
  else if(r.m===2) rows.push(['AB',D(r.a)+' cm'],['AM = MB',D(r.h)+' cm'],['∠P⁠M⁠B','90°']);
  else if(r.m===3) rows.push(['∠A⁠O⁠B',fmt(r.th)+'°'],['∠A⁠O⁠X = ∠X⁠O⁠B',fmt(r.ht,1)+'°']);
  else if(r.m===4) rows.push([tx('v.dist'),D(r.b)+' cm'],[tx('v.copy'),fmt(r.th)+'°']);
  else if(r.m===5) rows.push(['AB, AC, BC',D(r.a)+', '+D(r.b)+', '+D(r.c)+' cm'],[tx('v.ok'),tx(r.ok?'yes':'no')]);
  else if(r.m===6) rows.push(['AB, AC',D(r.a)+', '+D(r.b)+' cm'],['∠A',fmt(r.th)+'°'],['BC',D(r.c3)+' cm']);
  else if(r.m===7) rows.push([tx('v.r'),D(r.a)+' cm'],[tx('v.side'),D(r.a)+' cm'],[tx('v.per'),D(r.hp)+' cm']);
  else if(r.m===8) rows.push(['AB, AC, BC',D(r.a)+', '+D(r.b)+', '+D(r.c)+' cm'],['R',r.ok?D(r.R)+' cm':tx('no')]);
  else rows.push([tx('v.r'),D(r.a)+' cm'],['OP',D(r.b)+' cm'],['PT = √(OP² − r²)',r.okT?D(r.tl)+' cm':tx('no')],[OTP,'90°']);
  if(r.m===5&&r.ok) rows.push([tx('v.per'),D(r.per)+' cm']);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), m=r.m, a=D(r.a), b=D(r.b), c=D(r.c), t=fmt(r.th), own=['bangle','notebook','well','kite','rail','roof',null,'honeycomb','tower'][m]===ex.id, O=k=>k+(own?'o':'g');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={a,b,c,t}, cmp=S('cmp');
  if(m===0){ out.push(S(O('c0'),v)); out.push(cmp);
    out.push(S('c1',{a,d:D(r.d)}));
    out.push(S('c0Try')); return out; }
  if(m===1){ out.push(S(O('r0'),v)); out.push(S('r1'));
    out.push(S('r2',{a,b,g:D(r.diag)}));
    out.push(S('r3'));
    out.push(S('r0Try')); return out; }
  if(m===2){ out.push(S(O('p0'),v)); out.push(cmp);
    out.push(S('p1'));
    out.push(S('p2',{h:D(r.h)}));
    out.push(S('p0Try')); return out; }
  if(m===3){ out.push(S(O('a0'),v)); out.push(cmp);
    out.push(S('a1'));
    out.push(S('a2',{t,h:fmt(r.ht,1)}));
    out.push(S('a0Try')); return out; }
  if(m===4){ out.push(S(O('l0'),v)); out.push(S('l1'));
    out.push(S('l2',{t}));
    out.push(S('l3',{b}));
    out.push(S('l0Try')); return out; }
  if(m===5){ out.push(S(O('s0'),v)); out.push(cmp);
    out.push(S('s1',v));
    out.push(r.ok?S('sOk',{P:D(r.per)}):S('sNo'));
    out.push(S('s0Try')); return out; }
  if(m===6){ out.push(S('t0',v)); out.push(S('t1'));
    out.push(S('t2',v));
    out.push(S('t3',{c:D(r.c3)}));
    out.push(S('t0Try')); return out; }
  if(m===7){ out.push(S(O('h0'),v)); out.push(cmp);
    out.push(S('h1',{a}));
    out.push(S('h2',{a,P:D(r.hp)}));
    out.push(S('h0Try')); return out; }
  if(m===8){ out.push(S(O('o0'),v));
    if(!r.ok){ out.push(S('oNo')); out.push(S('oNoTry')); return out; }
    out.push(S('o1'));
    out.push(S('o2',{R:D(r.R)}));
    out.push(S('o0Try')); return out; }
  out.push(S('g0',{a,b}));
  if(!r.okT){ out.push(S('gNo',{a,b})); out.push(S('gNoTry')); return out; }
  out.push(S('g1'));
  out.push(S('g2'));
  out.push(S('g3',{a,b,L:D(r.tl)}));
  out.push(S('g0Try')); return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const K=r.key, o={a:D(r.a),b:D(r.b),c:D(r.c),t:fmt(r.th),d:D(r.d),dg:D(r.diag),h:D(r.h),ht:fmt(r.ht,1),c3:D(r.c3),p:D(r.hp),R:D(r.R),L:D(r.tl)};
  return [tx(K+'.t1'+(((r.m===5||r.m===8)&&!r.ok)||(r.m===9&&!r.okT)?'x':''),o),tx(K+'.t2',o),tx(K+'.t3',o),tx(K+'.t4',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, m=r.m, N=r.N, ph=fin?1:(t%9)/9, prog=fin?N:ph*(N+0.8), st=Math.min(N-1,Math.floor(prog)), sp=fin?1:clamp(prog-st,0,1), done=k=>fin||st>k||(st===k&&sp>=1);
  const showUp=k=>fin||st>=k, part=k=>fin||st>k?1:st===k?sp:0;
  c.save();
  label(c,(ex.ic||'')+' '+tx('m'+m),30,34,THEME.gold,19,'left');
  const line=(x1,y1,x2,y2,col,w,dash)=>{ c.strokeStyle=col||THEME.ink; c.lineWidth=w||3; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.setLineDash([]); };
  const seg=(P,Q,k,col,w)=>{ const f=typeof k==='number'?k:1; if(f<=0) return; line(P[0],P[1],P[0]+(Q[0]-P[0])*f,P[1]+(Q[1]-P[1])*f,col,w); };
  const arc=(O,R,a0,a1,f,col)=>{ if(f<=0) return; c.strokeStyle=col||THEME.vel; c.lineWidth=2.5; c.beginPath(); c.arc(O[0],O[1],R,a0,a0+(a1-a0)*f,a1<a0); c.stroke(); };
  const dot=(P,s,col)=>{ c.fillStyle=col||THEME.gold; c.beginPath(); c.arc(P[0],P[1],5,0,7); c.fill(); if(s) label(c,s,P[0]+14,P[1]-16,THEME.ink,15); };
  const compass=(O,P)=>{ if(fin) return; const mx=(O[0]+P[0])/2, my=(O[1]+P[1])/2, L=Math.hypot(P[0]-O[0],P[1]-O[1]), pv=[mx-(P[1]-O[1])/L*0, my-Math.max(40,L*0.5)];
    c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(O[0],O[1]); c.lineTo(pv[0],pv[1]); c.lineTo(P[0],P[1]); c.stroke(); c.fillStyle=THEME.muted; c.beginPath(); c.arc(pv[0],pv[1],6,0,7); c.fill(); };
  const fit=(pts,ext)=>{ let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; pts.forEach(([x,y])=>{ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); });
    (ext||[]).forEach(([x,y,R])=>{ x0=Math.min(x0,x-R); x1=Math.max(x1,x+R); y0=Math.min(y0,y-R); y1=Math.max(y1,y+R); });
    const s=Math.min(55,470/Math.max(x1-x0,0.1),330/Math.max(y1-y0,0.1)), cx=(x0+x1)/2, cy=(y0+y1)/2; return ([x,y])=>[320+(x-cx)*s,290-(y-cy)*s]; };
  let sx=1;
  if(m===0){ const S=Math.min(50,190/r.a), O=[320,280], R=r.a*S, P=[O[0]+R,O[1]];
    dot(O,'O'); seg(O,P,part(0),THEME.fric,3); if(showUp(0)) label(c,'r = '+D(r.a)+' cm',O[0]+R/2,O[1]-18,THEME.fric,15);
    const f=part(1); arc(O,R,0,Math.PI*2,f,THEME.vel); if(st===1&&!fin){ const a=f*Math.PI*2; compass(O,[O[0]+Math.cos(a)*R,O[1]+Math.sin(a)*R]); }
    if(showUp(2)){ line(O[0]-R,O[1],O[0]+R,O[1],THEME.good,2,[8,6]); label(c,'d = '+D(r.d)+' cm',O[0],O[1]+28,THEME.good,15); } }
  else if(m===1){ const S=Math.min(50,420/r.a,300/r.b), A=[320-r.a*S/2,420], B=[A[0]+r.a*S,420], Dd=[A[0],420-r.b*S], Cc=[B[0],420-r.b*S];
    seg(A,B,part(0)); dot(A,'A'); dot(B,'B');
    if(showUp(1)){ const f=part(1); [A,B].forEach(P=>{ arc(P,30,Math.PI,Math.PI*2,f); line(P[0],P[1],P[0],P[1]-(r.b*S+30)*f,THEME.muted,1.5,[5,5]); c.strokeStyle=THEME.good; c.lineWidth=2; c.strokeRect(P[0]+(P===B?-14:0),P[1]-14,14,14); }); }
    if(showUp(2)){ const f=part(2); seg(A,Dd,f); seg(B,Cc,f); seg(Dd,Cc,f>0.99?1:0); if(f>0.99){ dot(Dd,'D'); dot(Cc,'C'); } }
    if(showUp(3)){ const f=part(3); seg(A,Cc,f,THEME.fric,2.5); seg(B,Dd,f,THEME.fric,2.5); if(f>0.99){ const O=[(A[0]+Cc[0])/2,(A[1]+Cc[1])/2]; dot(O,'O',THEME.good); label(c,'AC = BD ≈ '+D(r.diag)+' cm',320,470,THEME.fric,16); } }
    label(c,D(r.a)+' cm',320,442,THEME.ink,15); label(c,D(r.b)+' cm',A[0]-40,420-r.b*S/2,THEME.ink,15); }
  else if(m===2){ const S=Math.min(50,420/r.a), A=[320-r.a*S/2,290], B=[320+r.a*S/2,290], R=0.72*r.a*S, hh=Math.sqrt(R*R-(r.a*S/2)**2), P=[320,290-hh], Q=[320,290+hh], M=[320,290];
    seg(A,B,part(0)); dot(A,'A'); dot(B,'B');
    const aa=Math.atan2(-hh,r.a*S/2), ab=Math.atan2(-hh,-r.a*S/2);
    if(showUp(1)){ const f=part(1); arc(A,R,aa-0.3,aa+0.3,f); arc(A,R,-aa-0.3,-aa+0.3,f); if(st===1) compass(A,[A[0]+R*Math.cos(aa),A[1]+R*Math.sin(aa)]); }
    if(showUp(2)){ const f=part(2); arc(B,R,ab-0.3,ab+0.3,f); arc(B,R,-ab-0.3,-ab+0.3,f); if(st===2) compass(B,[B[0]+R*Math.cos(ab),B[1]+R*Math.sin(ab)]); }
    if(showUp(3)){ const f=part(3); dot(P,'P'); dot(Q,'Q'); line(320,P[1]-40,320,P[1]-40+(2*hh+80)*f,THEME.good,3);
      if(f>0.99){ dot(M,'M',THEME.good); c.strokeStyle=THEME.good; c.lineWidth=2; c.strokeRect(320,276,14,14);
        const yx=290-hh*0.6*Math.sin(t*1.3), X=[320,fin?290-hh*0.6:yx]; line(X[0],X[1],A[0],A[1],THEME.fric,2,[6,5]); line(X[0],X[1],B[0],B[1],THEME.fric,2,[6,5]); dot(X,'X',THEME.fric);
        label(c,'XA = XB',X[0]+70,X[1],THEME.fric,15); label(c,'AM = MB = '+D(r.h)+' cm',320,470,THEME.gold,16); } } }
  else if(m===3){ const O=[320,420], L=280, a1=-r.th*RAD, A=[O[0]+L,O[1]], B=[O[0]+L*Math.cos(a1),O[1]+L*Math.sin(a1)], R0=150, P=[O[0]+R0,O[1]], Q=[O[0]+R0*Math.cos(a1),O[1]+R0*Math.sin(a1)];
    const shift=Math.max(0,-(B[0]-40)); c.translate(shift,0);
    seg(O,A,1); seg(O,B,1); dot(O,'O'); label(c,fmt(r.th)+'°',O[0]+60*Math.cos(a1/2),O[1]+60*Math.sin(a1/2),THEME.gold,15);
    if(showUp(0)){ arc(O,R0,0,a1,part(0)); if(st===0) compass(O,[O[0]+R0*Math.cos(a1*sp),O[1]+R0*Math.sin(a1*sp)]); if(done(0)){ dot(P,'P'); dot(Q,'Q'); } }
    const half=a1/2, pq=Math.hypot(P[0]-Q[0],P[1]-Q[1]), R2=Math.max(pq*0.75,50), mid=[(P[0]+Q[0])/2,(P[1]+Q[1])/2], dd=Math.sqrt(Math.max(0,R2*R2-pq*pq/4)), X=[mid[0]+Math.cos(half)*dd,mid[1]+Math.sin(half)*dd];
    if(showUp(1)){ const f=part(1), ap=Math.atan2(X[1]-P[1],X[0]-P[0]), aq=Math.atan2(X[1]-Q[1],X[0]-Q[0]); arc(P,R2,ap-0.3,ap+0.3,f); arc(Q,R2,aq-0.3,aq+0.3,f); if(done(1)) dot(X,'X'); }
    if(showUp(2)){ const f=part(2), E=[O[0]+300*Math.cos(half),O[1]+300*Math.sin(half)]; seg(O,E,f,THEME.good,3);
      if(f>0.99){ label(c,fmt(r.ht,1)+'°',O[0]+110*Math.cos(half*0.5),O[1]+110*Math.sin(half*0.5),THEME.good,15); label(c,fmt(r.ht,1)+'°',O[0]+110*Math.cos(half*1.5),O[1]+110*Math.sin(half*1.5),THEME.good,15); } }
    c.translate(-shift,0); }
  else if(m===4){ const th=r.th*RAD, S=Math.min(30,300/r.b,240*Math.tan(Math.min(th,Math.PI-th))/r.b), y0=430, P=[380,y0-r.b*S], Tx=P[0]-r.b*S/Math.tan(th), T=[Tx,y0];
    line(40,y0,620,y0,THEME.ink,3); label(c,'l',600,y0+18,THEME.ink,16); dot(P,'P');
    const ux=Math.cos(th), uy=-Math.sin(th);
    if(showUp(0)){ const f=part(0); line(T[0]-ux*60,T[1]-uy*60,T[0]+(P[0]-T[0]+ux*80)*f,T[1]+(P[1]-T[1]+uy*80)*f,THEME.muted,2); if(done(0)){ dot(T,'T'); label(c,fmt(r.th)+'°',T[0]+46,T[1]-16,THEME.gold,15); } }
    if(showUp(1)){ const f=part(1); arc(T,50,-th,0,f); arc(P,50,-th,0,f); }
    if(showUp(2)){ const f=part(2); line(P[0]-280*f,P[1],P[0]+220*f,P[1],THEME.good,3); if(f>0.99){ label(c,fmt(r.th)+'°',P[0]+46,P[1]-16,THEME.good,15); arrow(c,560,P[1]+4,560,y0-4,THEME.fric,'',3); label(c,D(r.b)+' cm',560+10,(P[1]+y0)/2,THEME.fric,15,'left'); label(c,'∥',P[0]-200,P[1]-18,THEME.good,20); } } }
  else if(m===5||m===6||m===8){ const pts=m===6?[[0,0],[r.a,0],[r.b*Math.cos(r.th*RAD),r.b*Math.sin(r.th*RAD)]]:tri(r.a,r.b,r.c), ok=m===6||r.ok;
    let ext=[]; let Oc=null;
    if(m===8&&ok){ const [A,B,Cc]=pts, d=2*(A[0]*(B[1]-Cc[1])+B[0]*(Cc[1]-A[1])+Cc[0]*(A[1]-B[1])), sq=v=>v[0]*v[0]+v[1]*v[1];
      Oc=[(sq(A)*(B[1]-Cc[1])+sq(B)*(Cc[1]-A[1])+sq(Cc)*(A[1]-B[1]))/d,(sq(A)*(Cc[0]-B[0])+sq(B)*(A[0]-Cc[0])+sq(Cc)*(B[0]-A[0]))/d]; ext=[[Oc[0],Oc[1],r.R]]; }
    const box=ok?pts:[[-r.b,0],[r.a+r.c,0],[0,r.b],[r.a,r.c]], F=fit(box,ext), A=F(pts[0]), B=F(pts[1]), Cc=F(pts[2]), s=(B[0]-A[0])/r.a;
    seg(A,B,m===8?1:part(0)); dot(A,'A'); dot(B,'B'); label(c,D(r.a)+' cm',(A[0]+B[0])/2,A[1]+22,THEME.ink,15);
    if(m===5){ if(showUp(1)){ const f=part(1);
        if(ok){ const aA=Math.atan2(Cc[1]-A[1],Cc[0]-A[0]), aB=Math.atan2(Cc[1]-B[1],Cc[0]-B[0]); arc(A,r.b*s,aA-0.35,aA+0.35,f); arc(B,r.c*s,aB-0.35,aB+0.35,f); }
        else { arc(A,r.b*s,-Math.PI*0.95,-Math.PI*0.05,f,THEME.force); arc(B,r.c*s,-Math.PI*0.95,-Math.PI*0.05,f,THEME.force); } }
      if(showUp(2)){ if(ok){ const f=part(2); seg(A,Cc,f); seg(B,Cc,f); if(f>0.99){ dot(Cc,'C'); label(c,D(r.b)+' cm',(A[0]+Cc[0])/2-30,(A[1]+Cc[1])/2,THEME.ink,15); label(c,D(r.c)+' cm',(B[0]+Cc[0])/2+30,(B[1]+Cc[1])/2,THEME.ink,15); } }
        else label(c,tx('c.nomeet'),320,140,THEME.force,17); } }
    else if(m===6){ if(showUp(1)){ const f=part(1), aC=Math.atan2(Cc[1]-A[1],Cc[0]-A[0]); arc(A,40,0,aC,f); line(A[0],A[1],A[0]+Math.cos(aC)*400*f,A[1]+Math.sin(aC)*400*f,THEME.muted,1.5,[5,5]); if(f>0.99) label(c,fmt(r.th)+'°',A[0]+60*Math.cos(aC/2),A[1]+60*Math.sin(aC/2),THEME.gold,15); }
      if(showUp(2)){ const f=part(2); seg(A,Cc,f); if(f>0.99){ dot(Cc,'C'); label(c,D(r.b)+' cm',(A[0]+Cc[0])/2-36,(A[1]+Cc[1])/2,THEME.ink,15); } }
      if(showUp(3)){ const f=part(3); seg(B,Cc,f,THEME.fric,3); if(f>0.99) label(c,'BC ≈ '+D(r.c3)+' cm',(B[0]+Cc[0])/2+40,(B[1]+Cc[1])/2,THEME.fric,15); } }
    else { if(!ok){ label(c,tx('c.notri'),320,200,THEME.force,17); }
      else { seg(A,B,1); seg(A,Cc,1); seg(B,Cc,1); dot(Cc,'C');
        const O=F(Oc), bis=(P,Q,f)=>{ const mx=(P[0]+Q[0])/2, my=(P[1]+Q[1])/2, dx=Q[0]-P[0], dy=Q[1]-P[1], L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L, ext2=Math.hypot(O[0]-mx,O[1]-my)+60;
          const sgn=((O[0]-mx)*nx+(O[1]-my)*ny)>=0?1:-1; line(mx-nx*sgn*40,my-ny*sgn*40,mx+nx*sgn*ext2*f,my+ny*sgn*ext2*f,THEME.good,2,[7,5]); c.fillStyle=THEME.good; c.beginPath(); c.arc(mx,my,4,0,7); c.fill(); };
        if(showUp(1)){ const f=part(1); bis(A,B,f); bis(B,Cc,f); }
        if(showUp(2)){ const f=part(2); dot(O,'O',THEME.fric); arc(O,r.R*s,-Math.PI/2,Math.PI*1.5,f,THEME.fric); if(f>0.99){ line(O[0],O[1],A[0],A[1],THEME.fric,2); label(c,'R ≈ '+D(r.R)+' cm',(O[0]+A[0])/2,(O[1]+A[1])/2-16,THEME.fric,15); } } } } }
  else if(m===7){ const S=Math.min(50,190/r.a), O=[320,285], R=r.a*S, pt=i=>[O[0]+R*Math.cos(-Math.PI/2+i*Math.PI/3),O[1]+R*Math.sin(-Math.PI/2+i*Math.PI/3)];
    dot(O,'O'); arc(O,R,0,Math.PI*2,part(0));
    if(showUp(1)){ const k=fin||st>1?6:Math.floor(sp*6.99); for(let i=0;i<k;i++){ const P=pt(i); dot(P,''); if(i>0) arc(pt(i-1),R,-Math.PI/2+(i-1)*Math.PI/3+Math.PI*0.62,-Math.PI/2+(i-1)*Math.PI/3+Math.PI*0.72,1,THEME.muted); } if(st===1&&k>0) compass(pt(k-1),pt(Math.min(k,5))); }
    if(showUp(2)){ const f=part(2); for(let i=0;i<6;i++) seg(pt(i),pt((i+1)%6),f,THEME.gold,3); if(f>0.99) label(c,D(r.a)+' cm',(pt(1)[0]+pt(2)[0])/2+40,(pt(1)[1]+pt(2)[1])/2,THEME.gold,15); }
    if(showUp(3)){ const f=part(3); [0,2,4].forEach(i=>seg(pt(i),pt((i+2)%6),f,THEME.fric,2)); } }
  if(m===9){ const a=r.a, b=r.b, S=Math.min(45,540/(a+b),205/Math.max(a,b/2)), O=[330-(b-a)*S/2,282], R=a*S, P=[O[0]+b*S,O[1]], M=[(O[0]+P[0])/2,O[1]], hb=b*S/2;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(O[0],O[1],R,0,7); c.stroke(); dot(O,'O'); dot(P,'P',THEME.force);
    label(c,'r = '+D(a)+' cm',O[0]-R/2,O[1]-16,THEME.ink,13); line(O[0],O[1],O[0]-R*0.7,O[1]-R*0.7,THEME.muted,1.5);
    seg(O,P,part(0),THEME.ink,2.5); if(done(0)) label(c,'OP = '+D(b)+' cm',(O[0]+P[0])/2+40,O[1]+20,THEME.ink,13);
    if(showUp(1)){ const f=part(1), R2=hb*1.3, h2=Math.sqrt(R2*R2-hb*hb), ang=Math.atan2(h2,hb);
      arc(O,R2,-ang-0.25,-ang+0.25,f); arc(O,R2,ang-0.25,ang+0.25,f); arc(P,R2,Math.PI+ang-0.25,Math.PI+ang+0.25,f); arc(P,R2,Math.PI-ang-0.25,Math.PI-ang+0.25,f);
      if(st===1) compass(O,[O[0]+R2*Math.cos(ang),O[1]-R2*Math.sin(ang)]);
      if(done(1)){ line(M[0],O[1]-h2-10,M[0],O[1]+h2+10,THEME.muted,1.5,[5,5]); dot(M,'M',THEME.good); } }
    if(showUp(2)){ const f=part(2); arc(M,hb,Math.PI,Math.PI+Math.PI*2*f,1,THEME.good); if(st===2) compass(M,[M[0]+hb*Math.cos(Math.PI+Math.PI*2*f),M[1]+hb*Math.sin(Math.PI+Math.PI*2*f)]); }
    if(r.okT&&showUp(3)){ const tx0=a*a/b*S, ty0=a*Math.sqrt(b*b-a*a)/b*S, T1=[O[0]+tx0,O[1]-ty0], T2=[O[0]+tx0,O[1]+ty0], f=part(3);
      if(f>0.5){ dot(T1,'T₁',THEME.gold); dot(T2,'T₂',THEME.gold); seg(O,T1,1,THEME.muted,2); seg(O,T2,1,THEME.muted,2);
        const sq=(T)=>{ const u=[(O[0]-T[0])/R,(O[1]-T[1])/R], v=[(P[0]-T[0]),(P[1]-T[1])], lv=Math.hypot(...v), w=[v[0]/lv,v[1]/lv], k=11; c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(T[0]+u[0]*k,T[1]+u[1]*k); c.lineTo(T[0]+u[0]*k+w[0]*k,T[1]+u[1]*k+w[1]*k); c.lineTo(T[0]+w[0]*k,T[1]+w[1]*k); c.stroke(); };
        sq(T1); sq(T2); }
      if(showUp(4)){ const g=part(4), ext=(T)=>[P[0]+(T[0]-P[0])*1.25,P[1]+(T[1]-P[1])*1.25]; seg(P,ext(T1),g,THEME.force,3); seg(P,ext(T2),g,THEME.force,3);
        if(g>0.99) label(c,'PT = '+D(r.tl)+' cm',(P[0]+T1[0])/2+18,(P[1]+T1[1])/2-16,THEME.force,14); } }
    else if(!r.okT&&showUp(3)) label(c,tx('tg.s4x',{a:D(a),b:D(b)}),320,90,THEME.force,15); }
  const stepKey=r.key+'.s'+(st+1)+((m===5&&!r.ok&&st===2)||(m===9&&!r.okT&&st>=3)?'x':'');
  label(c,(st+1)+'/'+N+'  '+tx(stepKey,{a:D(r.a),b:D(r.b),c:D(r.c),t:fmt(r.th),d:D(r.d),dg:D(r.diag),h:D(r.h),ht:fmt(r.ht,1),c3:D(r.c3),R:D(r.R),L:D(r.tl)}),320,512,THEME.gold,15);
  const rd=[tx('m'+m)]; this.vals(p,r,ex).slice(1).forEach(([k2,v])=>rd.push(k2+': '+v)); readout(c,rd,650,70);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ const K=r.key, o={a:D(r.a),b:D(r.b),c:D(r.c),t:fmt(r.th),d:D(r.d),dg:D(r.diag),h:D(r.h),ht:fmt(r.ht,1),c3:D(r.c3),R:D(r.R),p:D(r.hp),per:D(r.per),L:D(r.tl)};
  const steps=[]; for(let i=1;i<=r.N;i++) steps.push(tx(K+'.s'+i+((r.m===5&&!r.ok&&i===3)||(r.m===9&&!r.okT&&i>=4)?'x':''),o));
  const cur={from:true,q:tx(K+'.q1',o),steps,ans:tx(K+'.a1'+(((r.m===5||r.m===8)&&!r.ok)||(r.m===9&&!r.okT)?'x':''),o)};
  let q2;
  if(r.m===0){ const d=rint(4,20); q2={q:tx('ci.q2',{d}),steps:[tx('ci.s2b'),d+' ÷ 2 = '+fmt(d/2)],ans:fmt(d/2)+' cm'}; }
  else if(r.m===1){ const s=rint(3,10); q2={q:tx('re.q2',{s}),steps:['√('+s+'² + '+s+'²) = '+s+' × √2',s+' × 1.414 ≈ '+fmt(s*1.414,1)],ans:'≈ '+fmt(s*1.414,1)+' cm'}; }
  else if(r.m===2){ const k=rint(1,3), L=6*k, R=5*k; q2={q:tx('pb.q2',{L,r:R}),steps:['AM = '+L+' ÷ 2 = '+3*k+' cm','PM = √('+R+'² − '+3*k+'²) = '+4*k+' cm'],ans:4*k+' cm'}; }
  else if(r.m===3){ const a=4*rint(5,40); q2={q:tx('ab.q2',{t:a}),steps:[a+' ÷ 2 = '+a/2+'°',a/2+' ÷ 2 = '+a/4+'°'],ans:a/4+'°'}; }
  else if(r.m===4){ const a=5*rint(4,32); q2={q:tx('pa.q2',{t:a}),steps:[tx('pa.s2b'),'180° − '+a+'° = '+(180-a)+'°'],ans:(180-a)+'°'}; }
  else if(r.m===5){ const s=rint(3,10); q2={q:tx('ss.q2',{s}),steps:[tx('ss.s2b',{s}),'180° ÷ 3 = 60°'],ans:'60°'}; }
  else if(r.m===6){ const a=5*rint(6,14), b=5*rint(4,12), L=rint(4,9); q2={q:tx('sa.q2',{p:a,q:b,L}),steps:[tx('sa.s2b'),'180° − '+a+'° − '+b+'° = '+(180-a-b)+'°'],ans:(180-a-b)+'°'}; }
  else if(r.m===7){ const R=rint(3,9); q2={q:tx('hx.q2',{r:R}),steps:[tx('hx.s2b'),R+' × 1.732 ≈ '+fmt(R*1.732,1)],ans:'≈ '+fmt(R*1.732,1)+' cm'}; }
  else if(r.m===9){ const [t2,r2,d2]=pick([[4,3,5],[12,5,13],[8,6,10],[15,8,17],[24,7,25],[6,8,10]]); q2={q:tx('tg.q2',{d:d2,t:t2}),steps:[tx('tg.s2b'),'r = √(OP² − PT²) = √('+d2+'² − '+t2+'²) = '+r2+' cm'],ans:'r = '+r2+' cm'}; }
  else { const k=rint(1,3), A=3*k, B=4*k, Hh=5*k; q2={q:tx('cc.q2',{p:A,q:B}),steps:['√('+A+'² + '+B+'²) = '+Hh+' cm',tx('cc.s2b',{h:Hh,R:fmt(Hh/2)})],ans:'R = '+fmt(Hh/2)+' cm'}; }
  const T=pick([[3,4,8],[4,5,6],[2,3,5],[5,6,10],[6,7,15],[3,8,9],[4,4,9],[5,5,8]]), okT=T[0]+T[1]>T[2];
  const q3={q:tx('q3',{p:T[0],q:T[1],r:T[2]}),steps:[tx('q3s'),T[0]+' + '+T[1]+' = '+(T[0]+T[1])+(okT?' > ':' ≤ ')+T[2]],ans:tx(okT?'yes':'no')};
  const k4=rint(3,15); const q4={q:tx('q4',{k:k4}),steps:[tx('q4s'),'PB = PA = '+k4+' cm'],ans:k4+' cm'};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ let m=null; if(x.has(q,x.KW.m9)) m=9; else for(let i=0;i<9;i++) if(x.has(q,x.KW['m'+i])){ m=i; break; }
  if(m!==null) setP('m',C[m]);
  const ang=x.byKind('angle'); if(ang[0]){ setP('th',ang[0].v*ang[0].f); ang[0].kind='used'; }
  const free=nums.filter(n=>!n.kind||n.kind==='length'), mm=m!==null?m:mOf(x.p), keys=mm===4?['b']:['a','b','c'];
  keys.forEach((k,i)=>{ const n=free[i]; if(n){ setP(k,n.kind==='length'?n.v*n.f*100:n.v); n.kind='used'; } }); },
tests:[
  ["en","draw a circle with a compass, radius 3.5 cm, for a bangle","bangle",{"a":3.5,"m":C[0]}],
  ["en","construct a rectangle 8 cm by 5 cm on a notebook page and check the diagonals","notebook",{"a":8,"b":5,"m":C[1]}],
  ["en","perpendicular bisector: a well equally far from two houses 8 cm apart on the map","well",{"a":8,"m":C[2]}],
  ["en","bisect an angle of 70° on a kite with ruler and compass","kite",{"th":70,"m":C[3]}],
  ["en","with ruler and compass, construct a parallel line through P 3 cm from the rail track using a transversal at 60°","rail",{"b":3,"th":60,"m":C[4]}],
  ["en","with ruler and compass, construct a triangle with sides 6 cm, 5 cm and 4 cm for a roof truss (SSS)","roof",{"a":6,"b":5,"c":4,"m":C[5]}],
  ["en","with ruler and compass, construct a regular hexagon in a circle of radius 4 cm like a honeycomb","honeycomb",{"a":4,"m":C[7]}],
  ["en","circumcircle: a tower equally far from three villages, triangle 7 cm, 6 cm, 5 cm","tower",{"a":7,"b":6,"c":5,"m":C[8]}],
  ["en","with ruler and compass: roof triangle SAS, sides 5 cm and 6 cm with an angle of 50° between them","roof",{"a":5,"b":6,"th":50,"m":C[6]}],
  ["es","construir la mediatriz de un segmento de 6 cm: un pozo a igual distancia de dos casas","well",{"a":6,"m":C[2]}],
  ["es","bisectriz de un ángulo de 80° en una cometa","kite",{"th":80,"m":C[3]}],
  ["es","con regla y compás: hexágono regular en una circunferencia de radio 5 cm, como un panal","honeycomb",{"a":5,"m":C[7]}],
  ["hi","परकार से 4 cm त्रिज्या का वृत्त खींचिए, चूड़ी","bangle",{"a":4,"m":C[0]}],
  ["hi","परकार से रचना: भुजाएँ 7 cm, 5 cm, 6 cm वाला त्रिभुज, छत","roof",{"a":7,"b":5,"c":6,"m":C[5]}],
  ["te","కాపీ పుస్తకం పేజీపై 9 cm, 6 cm దీర్ఘచతురస్రం నిర్మించండి","notebook",{"a":9,"b":6,"m":C[1]}],
  ["te","మూడు గ్రామాల నుంచి సమాన దూరంలో టవర్: పరివృత్తం, 8 cm, 7 cm, 6 cm","tower",{"a":8,"b":7,"c":6,"m":C[8]}],
  ["ta","கவராயத்தால் வரைக: ரயில் தண்டவாளம், P வழியாக 4 cm தொலைவில் இணைகோடு","rail",{"b":4,"m":C[4]}],
  ["ta","கோணத்தை இருசமக்கூறிடு: 90° பட்டம்","kite",{"th":90,"m":C[3]}],
  ["kn","ಕೈವಾರದಿಂದ ಜೇನುಗೂಡು: 3 cm ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಷಡ್ಭುಜ ರಚಿಸಿ","honeycomb",{"a":3,"m":C[7]}],
  ["en","with ruler and compass, construct the tangents to a bangle of radius 3 cm from an outside point 5 cm from the centre","bangle",{"a":3,"b":5,"m":C[9]}],
  ["es","con regla y compás, construir las tangentes a una pulsera de radio 3 cm desde un punto exterior a 5 cm del centro","bangle",{"a":3,"b":5,"m":C[9]}],
  ["hi","परकार से रचना: चूड़ी, 3 cm त्रिज्या का वृत्त, केंद्र से 5 cm दूर बाह्य बिंदु से स्पर्श रेखाएँ","bangle",{"a":3,"b":5,"m":C[9]}],
  ["te","వృత్తలేఖినితో నిర్మాణం: గాజు, 3 cm వ్యాసార్ధ వృత్తం, కేంద్రం నుండి 5 cm దూరంలోని బాహ్య బిందువు నుండి స్పర్శరేఖలు","bangle",{"a":3,"b":5,"m":C[9]}],
  ["ta","கவராயத்தால் வரைக: வளையல், 3 cm ஆரமுள்ள வட்டம், மையத்திலிருந்து 5 cm தொலைவிலுள்ள வெளிப்புள்ளியிலிருந்து தொடுகோடுகள்","bangle",{"a":3,"b":5,"m":C[9]}],
  ["kn","ಕೈವಾರದಿಂದ ರಚನೆ: ಬಳೆ, 3 cm ತ್ರಿಜ್ಯದ ವೃತ್ತ, ಕೇಂದ್ರದಿಂದ 5 cm ದೂರದ ಬಾಹ್ಯ ಬಿಂದುವಿನಿಂದ ಸ್ಪರ್ಶಕಗಳು","bangle",{"a":3,"b":5,"m":C[9]}],
  ["kn","ಲಂಬ ದ್ವಿಭಾಜಕ: ಎರಡು ಮನೆಗಳಿಂದ ಸಮ ದೂರದಲ್ಲಿ ಬಾವಿ, 10 cm","well",{"a":10,"m":C[2]}]
],
i18n:{
 en:{
  "sw.cmp":"A <b>compass</b> keeps one distance fixed, so every arc it draws is made of points the <b>same distance</b> from its point.","sw.c0o":"Draw a bangle: a circle with the compass opened to {a} cm.","sw.c0g":"Draw a circle of radius {a} cm.","sw.c1":"Every point on the circle is {a} cm from the centre O: that is the <b>radius</b>. Straight across, through O, is the <b>diameter</b>: 2 × {a} = <b>{d} cm</b>.","sw.c0Try":"Try it: open the compass wider (raise a). The circle grows.","sw.r0o":"Draw a notebook page: a rectangle {a} cm by {b} cm.","sw.r0g":"Draw a rectangle {a} cm by {b} cm.","sw.r1":"Use the set square for the square corners (90°) and the compass to mark equal lengths.","sw.r2":"The two <b>diagonals</b> (corner to opposite corner) are equal: each is about <b>{g} cm</b>, the long side of a right triangle with sides {a} and {b}.","sw.r3":"Carpenters check a frame is a true rectangle by measuring both diagonals.","sw.r0Try":"Try it: make a = b. It becomes a square.","sw.p0o":"Two houses, A and B, are {a} cm apart on the map. Where can a well go that is equally far from both?","sw.p0g":"Draw the line that cuts AB ({a} cm) in half at a square corner.","sw.p1":"Open the compass to more than half of AB. Draw arcs from A and from B, above and below. Join the two crossing points.","sw.p2":"That line is the <b>perpendicular bisector</b>: it cuts AB in half ({h} cm each side) at 90°. Every point on it is equally far from A and B.","sw.p0Try":"Try it: change AB. The line always crosses at the exact middle.","sw.a0o":"A kite's nose makes an angle of {t}° (degrees). The spine must split it exactly in half.","sw.a0g":"Split an angle of {t}° into two equal halves.","sw.a1":"From the corner O, mark equal distances on both arms. From those marks, draw two equal arcs that cross at X. Join O to X.","sw.a2":"OX is the <b>angle bisector</b>: {t}° ÷ 2 = <b>{h}°</b> on each side.","sw.a0Try":"Try it: set the angle to 90°. Bisecting gives 45°.","sw.l0o":"A second rail must run parallel to the first, {b} cm away.","sw.l0g":"Draw a line through P parallel to line l, {b} cm away.","sw.l1":"<b>Parallel</b> lines never meet: they stay the same distance apart.","sw.l2":"Draw any slanted line through P to l. Copy the {t}° angle it makes with l, at P, with the compass. Equal angles in the same position make the lines <b>parallel</b>.","sw.l3":"So the new line stays {b} cm from l everywhere.","sw.l0Try":"Try it: change the angle. The slanted line moves, but the new line stays parallel.","sw.s0o":"A roof truss is a triangle with sides {a}, {b} and {c} cm.","sw.s0g":"Draw a triangle with sides {a}, {b} and {c} cm.","sw.s1":"Draw AB = {a} cm. From A draw an arc of {b} cm; from B an arc of {c} cm. Where they cross is the third corner C.","sw.sOk":"Each side is shorter than the other two added, so the arcs meet: a triangle with perimeter (distance round) <b>{P} cm</b>.","sw.sNo":"But one side is <b>not shorter</b> than the other two added, so the arcs never meet: <b>no triangle</b> is possible.","sw.s0Try":"Try it: make c bigger than a + b. The arcs stop crossing.","sw.t0":"Draw a triangle with sides {a} cm and {b} cm and an angle of {t}° (degrees) between them.","sw.t1":"Two sides and the angle <b>between</b> them fix exactly one triangle.","sw.t2":"Draw AB = {a} cm. At A, measure {t}° with a protractor. Mark AC = {b} cm along that arm, then join B to C.","sw.t3":"The third side BC comes out about <b>{c} cm</b>.","sw.t0Try":"Try it: open the angle wider. BC gets longer.","sw.h0o":"Bees build hexagons. Draw one inside a circle of radius {a} cm.","sw.h0g":"Draw a regular hexagon in a circle of radius {a} cm.","sw.h1":"Keep the compass at {a} cm and step round the circle from any point: it fits <b>exactly 6 times</b>. Join the marks.","sw.h2":"Each side equals the radius, {a} cm, so the distance round is 6 × {a} = <b>{P} cm</b>.","sw.h0Try":"Try it: join every other mark. You get an equilateral triangle.","sw.o0o":"Three villages sit at the corners of a triangle with sides {a}, {b} and {c} cm. Where should a tower go to be equally far from all three?","sw.o0g":"Find the circle through all three corners of a triangle with sides {a}, {b}, {c} cm.","sw.oNo":"One side is not shorter than the other two added, so <b>no triangle</b> exists and there is no such circle.","sw.oNoTry":"Try it: make the longest side shorter than the other two added.","sw.o1":"Draw the <b>perpendicular bisectors</b> (lines cutting each side in half at 90°) of two sides. They cross at O.","sw.o2":"O is equally far from all three corners: about <b>{R} cm</b>. A circle of that radius passes through every corner.","sw.o0Try":"Try it: make it a right triangle. O moves to the middle of the longest side.","sw.g0":"A circle has radius {a} cm. A point P is {b} cm from the centre O. Draw the lines from P that just touch the circle (tangents).","sw.gNo":"P is {b} cm from O, not more than the radius {a} cm: it is <b>on or inside</b> the circle, so no tangent from P can be drawn.","sw.gNoTry":"Try it: move P further out (b bigger than a).","sw.g1":"A <b>tangent</b> touches the circle at one point T, at a right angle (90°) to the radius OT.","sw.g2":"Halve OP to find its middle M. A circle centred at M through O and P cuts the first circle at the two touching points.","sw.g3":"Each tangent is √({b}² − {a}²) ≈ <b>{L} cm</b> (√ means square root; ² means times itself).","sw.g0Try":"Try it: move P closer to the circle. The tangents get shorter.",
  "m9":"Tangents from an outside point",
  "tg.s1":"join O to the outside point P: OP = {b} cm",
  "tg.s2":"bisect OP with two pairs of arcs: midpoint M",
  "tg.s3":"circle with centre M through O and P (diameter OP)",
  "tg.s4":"it cuts the circle at T₁ and T₂: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P is not outside, the circles do not meet",
  "tg.s5":"join PT₁ and PT₂: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"no tangent: P must be farther than {a} cm from O",
  "tg.t1":"Circle of radius r = {a} cm, point P with OP = {b} cm. Each tangent has length PT = √({b}² − {a}²) = {L} cm.",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P is on or inside the circle, so no tangent from P can be drawn (a point on the circle has exactly one tangent).",
  "tg.t2":"Why it works: T lies on the circle with diameter OP, so ∠O⁠T⁠P = 90° (angle in a semicircle). A line perpendicular to the radius at its end is a tangent.",
  "tg.t3":"The two tangents from an outside point are equal (PT₁ = PT₂), and OP bisects the angle between them.",
  "tg.t4":"Uses: a belt or rope running from a point onto a pulley or wheel leaves it along a tangent; a road that just touches a roundabout.",
  "tg.q1":"On the board: a circle of radius {a} cm and a point P with OP = {b} cm. Construct the tangents from P and find their length.",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"no tangent: P is not outside the circle",
  "tg.q2":"A tangent from a point {d} cm from the centre of a circle has length {t} cm. Find the radius.",
  "tg.s2b":"∠O⁠T⁠P = 90°, so OT² + PT² = OP²",
  "g1":"Tangents from an outside point P to a circle with centre O: join OP and bisect it to get its midpoint M; draw a circle with centre M through O and P. It cuts the circle at T₁ and T₂; PT₁ and PT₂ are the tangents, because the angle in a semicircle, ∠T, is 90°. Both have length √(OP² − r²).","qg":"A circle has radius {r} cm and P is {d} cm from its centre O. Construct the tangents from P and find their length.","sg1":"Bisect OP, draw the circle on OP as diameter: it meets the circle at T, where ∠T = 90°",
  "name":"Constructions with Ruler and Compass",
  "fsub":"circles, rectangles and squares, perpendicular and angle bisectors, parallel lines, triangles (SSS, SAS), a hexagon in a circle, the circumcircle",
  "idea":"A compass keeps one distance fixed, so every arc is a set of points at equal distance. Crossing arcs find points that are equally far from two others: that is how every construction works.",
  "p.a":"length a (radius, AB)","p.b":"length b","p.c":"length c","p.th":"angle","p.m":"construction",
  "ex.bangle":"💍 Bangle (circle)","ex.notebook":"📒 Notebook page (rectangle)","ex.well":"🏡 Well between two houses (perpendicular bisector)","ex.kite":"🪁 Kite (angle bisector)",
  "ex.rail":"🚆 Rail track (parallel line)","ex.roof":"🏠 Roof truss (triangle)","ex.honeycomb":"🐝 Honeycomb (hexagon)","ex.tower":"📡 Tower for three villages (circumcircle)",
  "m0":"Circle","m1":"Rectangle and its diagonals","m2":"Perpendicular bisector","m3":"Angle bisector","m4":"Parallel line through a point","m5":"Triangle from three sides","m6":"Triangle from two sides and an angle","m7":"Hexagon in a circle","m8":"Circumcircle of a triangle",
  "v.mode":"construction","v.r":"radius","v.d":"diameter","v.dist":"distance between the lines","v.copy":"angle copied","v.ok":"triangle possible?","v.side":"side","v.per":"perimeter","yes":"yes","no":"no",
  "ci.s1":"open the compass to {a} cm on the ruler","ci.s2":"fix the needle at O and turn the pencil all the way round","ci.s3":"radius {a} cm, diameter {d} cm",
  "re.s1":"draw AB = {a} cm","re.s2":"construct 90° at A and at B","re.s3":"mark AD = BC = {b} cm and join DC","re.s4":"diagonals AC = BD ≈ {dg} cm, crossing at their midpoints",
  "pb.s1":"draw AB = {a} cm","pb.s2":"open the compass to more than half of AB; draw arcs above and below from A","pb.s3":"with the same opening, draw arcs from B; they cross at P and Q","pb.s4":"join PQ: it cuts AB at M, AM = MB = {h} cm, at 90°",
  "ab.s1":"with centre O, draw an arc cutting both arms at P and Q","ab.s2":"from P and Q draw equal arcs that cross at X","ab.s3":"join OX: each half is {ht}°",
  "pa.s1":"draw a line through P that cuts l at T","pa.s2":"copy the {t}° angle at T to P, using equal arcs","pa.s3":"the new line through P is parallel to l, {b} cm away",
  "ss.s1":"draw AB = {a} cm","ss.s2":"draw an arc of radius {b} cm from A and an arc of radius {c} cm from B","ss.s3":"the arcs meet at C: join AC and BC","ss.s3x":"the arcs do not meet: no triangle",
  "sa.s1":"draw AB = {a} cm","sa.s2":"make an angle of {t}° at A","sa.s3":"mark AC = {b} cm on the new arm","sa.s4":"join BC ≈ {c3} cm",
  "hx.s1":"draw a circle of radius {a} cm","hx.s2":"keep the same opening and step round the circle: exactly 6 marks","hx.s3":"join the marks: a regular hexagon of side {a} cm","hx.s4":"join every other mark: an equilateral triangle",
  "cc.s1":"construct the triangle with sides {a}, {b} and {c} cm","cc.s2":"draw the perpendicular bisectors of two sides","cc.s3":"they meet at O; the circle with centre O passes through A, B and C: R ≈ {R} cm",
  "ci.t1":"The compass is open {a} cm, so every point of the circle is {a} cm from O and the diameter is {d} cm.",
  "ci.t2":"A circle is all the points at the same distance (the radius) from the centre; the diameter is twice the radius.",
  "ci.t3":"Ask: how many radii does a circle have? (As many as you like, all equal.)",
  "ci.t4":"Bangles, wheels and clock faces are circles; a rope tied to a peg draws one on the playground.",
  "re.t1":"Rectangle {a} cm × {b} cm: both diagonals measure ≈ {dg} cm.",
  "re.t2":"In a rectangle the diagonals are equal and bisect each other; in a square they also meet at 90°.",
  "re.t3":"Ask: if the diagonals are equal and bisect each other, what shape must it be? (A rectangle.)",
  "re.t4":"Carpenters check that a door frame is a true rectangle by measuring both diagonals.",
  "pb.t1":"AB = {a} cm: the bisector meets AB at M with AM = MB = {h} cm, at 90°.",
  "pb.t2":"P and Q are each the same distance from A and from B, so every point on the line PQ is equally far from A and B.",
  "pb.t3":"Ask: why must the opening be more than half of AB? (Otherwise the arcs do not meet.)",
  "pb.t4":"Village planning: a well on the perpendicular bisector is equally far from both houses.",
  "ab.t1":"∠A⁠O⁠B = {t}°: the bisector OX makes two angles of {ht}°.",
  "ab.t2":"OP = OQ and PX = QX, so triangles O⁠P⁠X and O⁠Q⁠X are congruent (SSS) and the two angles at O are equal.",
  "ab.t3":"Ask: bisect a straight angle (180°). What do you get? (A right angle: this is how 90° and then 45° are made.)",
  "ab.t4":"A kite's spine runs along the bisector of the angle at its nose.",
  "pa.t1":"Copying the {t}° angle at P gives a line through P parallel to l, everywhere {b} cm away.",
  "pa.t2":"Equal corresponding angles mean the two lines never meet: they are parallel.",
  "pa.t3":"Ask: if the angle at P were not {t}°, what would happen? (The lines would meet somewhere: not parallel.)",
  "pa.t4":"Rail tracks and ruled notebook lines are parallel; a set square sliding along a ruler draws them quickly.",
  "ss.t1":"Sides {a}, {b} and {c} cm: each side is less than the sum of the other two, so the arcs meet and the triangle exists.",
  "ss.t1x":"Sides {a}, {b} and {c} cm: one side is not less than the sum of the other two, so the arcs never meet. No triangle!",
  "ss.t2":"Three sides fix a triangle: any two triangles with the same three sides are congruent (SSS).",
  "ss.t3":"Ask: can you make a triangle with sides 3, 4 and 8 cm? (No: 3 + 4 < 8.)",
  "ss.t4":"Roof trusses and bridges use triangles because three fixed sides cannot change shape.",
  "sa.t1":"Sides {a} cm and {b} cm with {t}° between them: the third side comes out ≈ {c3} cm.",
  "sa.t2":"Two sides and the angle between them (SAS) fix one triangle; so do two angles and the side between them (ASA).",
  "sa.t3":"Ask: two sides and an angle that is not between them (SSA): is there always one triangle? (No: sometimes two.)",
  "sa.t4":"A gate's diagonal brace makes triangles, so the gate keeps its shape.",
  "hx.t1":"Radius {a} cm: the same opening steps exactly 6 times round the circle, giving a regular hexagon of side {a} cm (perimeter {p} cm).",
  "hx.t2":"Each side equals the radius because the centre and two neighbouring marks form an equilateral triangle.",
  "hx.t3":"Ask: how do you get an equilateral triangle and a square in the same circle? (Every other mark; two perpendicular diameters.)",
  "hx.t4":"Honeycombs, nuts and bolts, and floor tiles use regular hexagons.",
  "cc.t1":"Triangle {a}, {b}, {c} cm: the perpendicular bisectors meet at O, R ≈ {R} cm from all three corners.",
  "cc.t1x":"Sides {a}, {b} and {c} cm do not make a triangle, so there is no circumcircle.",
  "cc.t2":"O lies on every perpendicular bisector, so it is equally far from all three corners: the circumcentre. Angle bisectors meet at the incentre, the centre of the inscribed circle.",
  "cc.t3":"Ask: where is the circumcentre of a right triangle? (At the midpoint of the hypotenuse.)",
  "cc.t4":"A mobile tower or water tank equally far from three villages goes at the circumcentre.",
  "ci.q1":"On the board: draw a circle of radius {a} cm with a compass. What is its diameter?","ci.a1":"{d} cm",
  "ci.q2":"A bangle is {d} cm across. What compass opening draws it?","ci.s2b":"radius = diameter ÷ 2",
  "re.q1":"On the board: construct a rectangle {a} cm × {b} cm. How long are its diagonals?","re.a1":"≈ {dg} cm each, crossing at their midpoints",
  "re.q2":"A square has side {s} cm. How long is each diagonal?",
  "pb.q1":"On the board: construct the perpendicular bisector of AB = {a} cm. How long is AM, and what angle does it make?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm. Arcs of radius {r} cm from A and from B cross at P. How far is P from the midpoint M?",
  "ab.q1":"On the board: bisect an angle of {t}°. What is each part?","ab.a1":"{ht}°",
  "ab.q2":"An angle of {t}° is bisected, and one half is bisected again. What is the smallest angle?",
  "pa.q1":"On the board: through P, {b} cm from line l, construct a parallel line by copying the {t}° angle. Which angle do you copy, and how far apart are the lines?","pa.a1":"{t}° (corresponding angles); {b} cm",
  "pa.q2":"A transversal meets line l at {t}°. What is the co-interior angle on the same side at the parallel line?","pa.s2b":"co-interior angles add to 180°",
  "ss.q1":"On the board: can you construct a triangle with sides {a}, {b} and {c} cm? If yes, what is its perimeter?","ss.a1":"yes; perimeter {per} cm","ss.a1x":"no: the arcs do not meet",
  "ss.q2":"Construct an equilateral triangle of side {s} cm with a compass. What is each angle?","ss.s2b":"use the same opening {s} cm from both ends: all sides equal, so all angles equal",
  "sa.q1":"On the board: construct a triangle with sides {a} cm and {b} cm and {t}° between them. How long is the third side?","sa.a1":"≈ {c3} cm",
  "sa.q2":"A triangle has angles of {p}° and {q}° at the ends of a {L} cm base (ASA). What is the third angle?","sa.s2b":"the angles of a triangle add to 180°",
  "hx.q1":"On the board: construct a regular hexagon in a circle of radius {a} cm. What are its side and perimeter?","hx.a1":"side {a} cm; perimeter {p} cm",
  "hx.q2":"An equilateral triangle joins every other mark in a circle of radius {r} cm. About how long is each side?","hx.s2b":"side = radius × √3 ≈ radius × 1.732",
  "cc.q1":"On the board: find the point equally far from the corners of a triangle with sides {a}, {b} and {c} cm. How far is it from each corner?","cc.a1":"the circumcentre O; R ≈ {R} cm","cc.a1x":"no triangle, so no such circle",
  "cc.q2":"A right triangle has legs of {p} cm and {q} cm. Where is its circumcentre, and what is R?","cc.s2b":"the circumcentre is the midpoint of the hypotenuse: R = {h} ÷ 2 = {R} cm",
  "q3":"Can sides of {p} cm, {q} cm and {r} cm make a triangle?","q3s":"check: do the two shorter sides add to more than the longest?",
  "q4":"P lies on the perpendicular bisector of AB and PA = {k} cm. How long is PB, and why?","q4s":"every point on the perpendicular bisector is equally far from A and B",
  "c.nomeet":"the arcs do not meet: no triangle","c.notri":"no triangle with these sides"
 },
 es:{
  "sw.cmp":"El <b>compás</b> mantiene fija una distancia, así que cada arco que dibuja está hecho de puntos a la <b>misma distancia</b> de su punta.","sw.c0o":"Dibuja una pulsera: una circunferencia con el compás abierto a {a} cm.","sw.c0g":"Dibuja una circunferencia de radio {a} cm.","sw.c1":"Cada punto de la circunferencia está a {a} cm del centro O: ese es el <b>radio</b>. De lado a lado, pasando por O, está el <b>diámetro</b>: 2 × {a} = <b>{d} cm</b>.","sw.c0Try":"Pruébalo: abre más el compás (sube a). La circunferencia crece.","sw.r0o":"Dibuja una hoja de cuaderno: un rectángulo de {a} cm por {b} cm.","sw.r0g":"Dibuja un rectángulo de {a} cm por {b} cm.","sw.r1":"Usa la escuadra para las esquinas rectas (90°) y el compás para marcar longitudes iguales.","sw.r2":"Las dos <b>diagonales</b> (de una esquina a la esquina opuesta) son iguales: cada una mide unos <b>{g} cm</b>, el lado largo de un triángulo rectángulo de lados {a} y {b}.","sw.r3":"Los carpinteros comprueban que un marco es un rectángulo de verdad midiendo las dos diagonales.","sw.r0Try":"Pruébalo: haz a = b. Se convierte en un cuadrado.","sw.p0o":"Dos casas, A y B, están a {a} cm en el mapa. ¿Dónde puede ir un pozo que esté igual de lejos de las dos?","sw.p0g":"Dibuja la recta que corta AB ({a} cm) por la mitad en ángulo recto.","sw.p1":"Abre el compás a más de la mitad de AB. Dibuja arcos desde A y desde B, por arriba y por abajo. Une los dos puntos donde se cruzan.","sw.p2":"Esa recta es la <b>mediatriz</b>: corta AB por la mitad ({h} cm a cada lado) a 90°. Cada punto de ella está igual de lejos de A y de B.","sw.p0Try":"Pruébalo: cambia AB. La recta siempre cruza justo por el medio.","sw.a0o":"La punta de una cometa forma un ángulo de {t}° (grados). La varilla central debe partirlo exactamente por la mitad.","sw.a0g":"Divide un ángulo de {t}° en dos mitades iguales.","sw.a1":"Desde la esquina O, marca distancias iguales en los dos lados. Desde esas marcas, dibuja dos arcos iguales que se crucen en X. Une O con X.","sw.a2":"OX es la <b>bisectriz</b>: {t}° ÷ 2 = <b>{h}°</b> a cada lado.","sw.a0Try":"Pruébalo: pon el ángulo en 90°. Al partirlo salen 45°.","sw.l0o":"Un segundo riel debe ir paralelo al primero, a {b} cm.","sw.l0g":"Dibuja una recta por P paralela a la recta l, a {b} cm.","sw.l1":"Las rectas <b>paralelas</b> nunca se juntan: siempre están a la misma distancia.","sw.l2":"Dibuja cualquier recta inclinada desde P hasta l. Copia con el compás, en P, el ángulo de {t}° que forma con l. Ángulos iguales en la misma posición hacen que las rectas sean <b>paralelas</b>.","sw.l3":"Así la nueva recta queda a {b} cm de l en todas partes.","sw.l0Try":"Pruébalo: cambia el ángulo. La recta inclinada se mueve, pero la nueva sigue paralela.","sw.s0o":"La armadura de un tejado es un triángulo de lados {a}, {b} y {c} cm.","sw.s0g":"Dibuja un triángulo de lados {a}, {b} y {c} cm.","sw.s1":"Dibuja AB = {a} cm. Desde A traza un arco de {b} cm; desde B, uno de {c} cm. Donde se cruzan está la tercera esquina C.","sw.sOk":"Cada lado es más corto que la suma de los otros dos, así que los arcos se juntan: un triángulo de perímetro (distancia alrededor) <b>{P} cm</b>.","sw.sNo":"Pero un lado <b>no es más corto</b> que la suma de los otros dos, así que los arcos nunca se juntan: <b>no hay triángulo</b> posible.","sw.s0Try":"Pruébalo: haz c mayor que a + b. Los arcos dejan de cruzarse.","sw.t0":"Dibuja un triángulo con lados de {a} cm y {b} cm y un ángulo de {t}° (grados) entre ellos.","sw.t1":"Dos lados y el ángulo <b>entre</b> ellos fijan exactamente un triángulo.","sw.t2":"Dibuja AB = {a} cm. En A, mide {t}° con el transportador. Marca AC = {b} cm sobre ese lado y luego une B con C.","sw.t3":"El tercer lado BC sale de unos <b>{c} cm</b>.","sw.t0Try":"Pruébalo: abre más el ángulo. BC se alarga.","sw.h0o":"Las abejas construyen hexágonos. Dibuja uno dentro de una circunferencia de radio {a} cm.","sw.h0g":"Dibuja un hexágono regular en una circunferencia de radio {a} cm.","sw.h1":"Deja el compás en {a} cm y ve marcando pasos alrededor de la circunferencia desde cualquier punto: cabe <b>exactamente 6 veces</b>. Une las marcas.","sw.h2":"Cada lado es igual al radio, {a} cm, así que la distancia alrededor es 6 × {a} = <b>{P} cm</b>.","sw.h0Try":"Pruébalo: une una marca sí y otra no. Obtienes un triángulo equilátero.","sw.o0o":"Tres pueblos están en las esquinas de un triángulo de lados {a}, {b} y {c} cm. ¿Dónde debe ir una torre para estar igual de lejos de los tres?","sw.o0g":"Encuentra la circunferencia que pasa por las tres esquinas de un triángulo de lados {a}, {b}, {c} cm.","sw.oNo":"Un lado no es más corto que la suma de los otros dos, así que <b>no existe el triángulo</b> y no hay tal circunferencia.","sw.oNoTry":"Pruébalo: haz el lado más largo más corto que la suma de los otros dos.","sw.o1":"Dibuja las <b>mediatrices</b> (rectas que cortan cada lado por la mitad a 90°) de dos lados. Se cruzan en O.","sw.o2":"O está igual de lejos de las tres esquinas: unos <b>{R} cm</b>. Una circunferencia de ese radio pasa por todas las esquinas.","sw.o0Try":"Pruébalo: haz un triángulo rectángulo. O pasa al medio del lado más largo.","sw.g0":"Una circunferencia tiene radio {a} cm. Un punto P está a {b} cm del centro O. Dibuja las rectas desde P que apenas tocan la circunferencia (tangentes).","sw.gNo":"P está a {b} cm de O, no más que el radio {a} cm: está <b>sobre o dentro de</b> la circunferencia, así que no se puede trazar ninguna tangente desde P.","sw.gNoTry":"Pruébalo: aleja P (b mayor que a).","sw.g1":"Una <b>tangente</b> toca la circunferencia en un punto T, en ángulo recto (90°) con el radio OT.","sw.g2":"Parte OP por la mitad para hallar su punto medio M. Una circunferencia con centro en M que pase por O y P corta la primera en los dos puntos de contacto.","sw.g3":"Cada tangente mide √({b}² − {a}²) ≈ <b>{L} cm</b> (√ significa raíz cuadrada; ² significa multiplicado por sí mismo).","sw.g0Try":"Pruébalo: acerca P a la circunferencia. Las tangentes se acortan.",
  "m9":"Tangentes desde un punto exterior",
  "tg.s1":"une O con el punto exterior P: OP = {b} cm",
  "tg.s2":"biseca OP con dos pares de arcos: punto medio M",
  "tg.s3":"circunferencia de centro M por O y P (diámetro OP)",
  "tg.s4":"corta a la circunferencia en T₁ y T₂: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P no está fuera, no se cortan",
  "tg.s5":"une PT₁ y PT₂: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"no hay tangente: P debe estar a más de {a} cm de O",
  "tg.t1":"Circunferencia de radio r = {a} cm y punto P con OP = {b} cm. Cada tangente mide PT = √({b}² − {a}²) = {L} cm.",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P está sobre la circunferencia o dentro, así que no hay tangente desde P (un punto de la circunferencia tiene una sola tangente).",
  "tg.t2":"Por qué funciona: T está en la circunferencia de diámetro OP, así que ∠O⁠T⁠P = 90° (ángulo en una semicircunferencia). Una recta perpendicular al radio en su extremo es tangente.",
  "tg.t3":"Las dos tangentes desde un punto exterior son iguales (PT₁ = PT₂) y OP es la bisectriz del ángulo entre ellas.",
  "tg.t4":"Usos: una correa o cuerda que va de un punto a una polea o rueda la deja por una tangente; una carretera que apenas toca una rotonda.",
  "tg.q1":"En la pizarra: una circunferencia de radio {a} cm y un punto P con OP = {b} cm. Construye las tangentes desde P y halla su longitud.",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"no hay tangente: P no está fuera de la circunferencia",
  "tg.q2":"La tangente trazada desde un punto a {d} cm del centro de una circunferencia mide {t} cm. Halla el radio.",
  "tg.s2b":"∠O⁠T⁠P = 90°, así que OT² + PT² = OP²",
  "g1":"Tangentes desde un punto exterior P a una circunferencia de centro O: une OP y trázale la mediatriz para hallar su punto medio M; traza una circunferencia de centro M que pase por O y P. Corta la circunferencia en T₁ y T₂; PT₁ y PT₂ son las tangentes, porque el ángulo inscrito en una semicircunferencia, ∠T, mide 90°. Ambas miden √(OP² − r²).","qg":"Una circunferencia tiene radio {r} cm y P está a {d} cm de su centro O. Construye las tangentes desde P y halla su longitud.","sg1":"Traza la mediatriz de OP y la circunferencia de diámetro OP: corta a la circunferencia en T, donde ∠T = 90°",
  "name":"Construcciones con regla y compás",
  "fsub":"circunferencias, rectángulos y cuadrados, mediatriz y bisectriz, paralelas, triángulos (LLL, LAL), un hexágono en una circunferencia, la circunferencia circunscrita",
  "idea":"El compás mantiene fija una distancia, así que cada arco es un conjunto de puntos a igual distancia. Los arcos que se cortan encuentran puntos que están igual de lejos de otros dos: así funciona toda construcción.",
  "p.a":"longitud a (radio, AB)","p.b":"longitud b","p.c":"longitud c","p.th":"ángulo","p.m":"construcción",
  "ex.bangle":"💍 Pulsera (circunferencia)","ex.notebook":"📒 Hoja del cuaderno (rectángulo)","ex.well":"🏡 Pozo entre dos casas (mediatriz)","ex.kite":"🪁 Cometa (bisectriz)",
  "ex.rail":"🚆 Vía del tren (paralela)","ex.roof":"🏠 Cercha del tejado (triángulo)","ex.honeycomb":"🐝 Panal (hexágono)","ex.tower":"📡 Antena para tres pueblos (circunscrita)",
  "m0":"Circunferencia","m1":"Rectángulo y sus diagonales","m2":"Mediatriz","m3":"Bisectriz de un ángulo","m4":"Paralela por un punto","m5":"Triángulo con tres lados","m6":"Triángulo con dos lados y un ángulo","m7":"Hexágono en una circunferencia","m8":"Circunferencia circunscrita",
  "v.mode":"construcción","v.r":"radio","v.d":"diámetro","v.dist":"distancia entre las rectas","v.copy":"ángulo copiado","v.ok":"¿hay triángulo?","v.side":"lado","v.per":"perímetro","yes":"sí","no":"no",
  "ci.s1":"abre el compás {a} cm sobre la regla","ci.s2":"clava la punta en O y gira el lápiz una vuelta entera","ci.s3":"radio {a} cm, diámetro {d} cm",
  "re.s1":"traza AB = {a} cm","re.s2":"construye 90° en A y en B","re.s3":"marca AD = BC = {b} cm y une DC","re.s4":"diagonales AC = BD ≈ {dg} cm, que se cortan en sus puntos medios",
  "pb.s1":"traza AB = {a} cm","pb.s2":"abre el compás más de la mitad de AB; traza arcos arriba y abajo desde A","pb.s3":"con la misma abertura, traza arcos desde B; se cortan en P y Q","pb.s4":"une PQ: corta AB en M, AM = MB = {h} cm, a 90°",
  "ab.s1":"con centro O, traza un arco que corte los dos lados en P y Q","ab.s2":"desde P y Q traza arcos iguales que se corten en X","ab.s3":"une OX: cada mitad mide {ht}°",
  "pa.s1":"traza por P una recta que corte a l en T","pa.s2":"copia el ángulo de {t}° de T en P con arcos iguales","pa.s3":"la nueva recta por P es paralela a l, a {b} cm",
  "ss.s1":"traza AB = {a} cm","ss.s2":"traza un arco de radio {b} cm desde A y otro de radio {c} cm desde B","ss.s3":"los arcos se cortan en C: une AC y BC","ss.s3x":"los arcos no se cortan: no hay triángulo",
  "sa.s1":"traza AB = {a} cm","sa.s2":"construye un ángulo de {t}° en A","sa.s3":"marca AC = {b} cm sobre el nuevo lado","sa.s4":"une BC ≈ {c3} cm",
  "hx.s1":"traza una circunferencia de radio {a} cm","hx.s2":"con la misma abertura, recorre la circunferencia: exactamente 6 marcas","hx.s3":"une las marcas: un hexágono regular de lado {a} cm","hx.s4":"une una marca sí y otra no: un triángulo equilátero",
  "cc.s1":"construye el triángulo de lados {a}, {b} y {c} cm","cc.s2":"traza las mediatrices de dos lados","cc.s3":"se cortan en O; la circunferencia de centro O pasa por A, B y C: R ≈ {R} cm",
  "ci.t1":"El compás está abierto {a} cm, así que cada punto de la circunferencia está a {a} cm de O y el diámetro mide {d} cm.",
  "ci.t2":"Una circunferencia son todos los puntos a la misma distancia (el radio) del centro; el diámetro es el doble del radio.",
  "ci.t3":"Pregunta: ¿cuántos radios tiene una circunferencia? (Todos los que quieras, todos iguales.)",
  "ci.t4":"Pulseras, ruedas y relojes son circunferencias; una cuerda atada a una estaca dibuja una en el patio.",
  "re.t1":"Rectángulo de {a} cm × {b} cm: las dos diagonales miden ≈ {dg} cm.",
  "re.t2":"En un rectángulo las diagonales son iguales y se cortan en su punto medio; en un cuadrado además se cortan a 90°.",
  "re.t3":"Pregunta: si las diagonales son iguales y se cortan en su punto medio, ¿qué figura es? (Un rectángulo.)",
  "re.t4":"Los carpinteros comprueban que el marco de una puerta es un rectángulo midiendo las dos diagonales.",
  "pb.t1":"AB = {a} cm: la mediatriz corta AB en M con AM = MB = {h} cm, a 90°.",
  "pb.t2":"P y Q están a la misma distancia de A que de B, así que cada punto de la recta PQ está igual de lejos de A y de B.",
  "pb.t3":"Pregunta: ¿por qué la abertura debe ser mayor que la mitad de AB? (Si no, los arcos no se cortan.)",
  "pb.t4":"Planear un pueblo: un pozo sobre la mediatriz está igual de lejos de las dos casas.",
  "ab.t1":"∠A⁠O⁠B = {t}°: la bisectriz OX forma dos ángulos de {ht}°.",
  "ab.t2":"OP = OQ y PX = QX, así que los triángulos O⁠P⁠X y O⁠Q⁠X son congruentes (LLL) y los dos ángulos en O son iguales.",
  "ab.t3":"Pregunta: divide por la mitad un ángulo llano (180°). ¿Qué sale? (Un ángulo recto: así se construyen 90° y después 45°.)",
  "ab.t4":"El eje de una cometa va por la bisectriz del ángulo de su punta.",
  "pa.t1":"Copiar el ángulo de {t}° en P da una recta por P paralela a l, siempre a {b} cm.",
  "pa.t2":"Ángulos correspondientes iguales significan que las rectas nunca se cortan: son paralelas.",
  "pa.t3":"Pregunta: si el ángulo en P no fuera {t}°, ¿qué pasaría? (Las rectas se cortarían en algún punto: no serían paralelas.)",
  "pa.t4":"Las vías del tren y las líneas del cuaderno son paralelas; una escuadra que se desliza por una regla las traza rápido.",
  "ss.t1":"Lados de {a}, {b} y {c} cm: cada lado es menor que la suma de los otros dos, así que los arcos se cortan y el triángulo existe.",
  "ss.t1x":"Lados de {a}, {b} y {c} cm: un lado no es menor que la suma de los otros dos, así que los arcos no se cortan. ¡No hay triángulo!",
  "ss.t2":"Tres lados fijan un triángulo: dos triángulos con los mismos tres lados son congruentes (LLL).",
  "ss.t3":"Pregunta: ¿se puede hacer un triángulo con lados de 3, 4 y 8 cm? (No: 3 + 4 < 8.)",
  "ss.t4":"Las cerchas de los tejados y los puentes usan triángulos porque tres lados fijos no pueden cambiar de forma.",
  "sa.t1":"Lados de {a} cm y {b} cm con {t}° entre ellos: el tercer lado sale ≈ {c3} cm.",
  "sa.t2":"Dos lados y el ángulo entre ellos (LAL) fijan un triángulo; también dos ángulos y el lado entre ellos (ALA).",
  "sa.t3":"Pregunta: con dos lados y un ángulo que no está entre ellos (LLA), ¿hay siempre un solo triángulo? (No: a veces dos.)",
  "sa.t4":"El travesaño diagonal de una puerta de jardín forma triángulos, y así la puerta no se deforma.",
  "hx.t1":"Radio {a} cm: la misma abertura recorre la circunferencia exactamente 6 veces y da un hexágono regular de lado {a} cm (perímetro {p} cm).",
  "hx.t2":"Cada lado es igual al radio porque el centro y dos marcas vecinas forman un triángulo equilátero.",
  "hx.t3":"Pregunta: ¿cómo se obtienen un triángulo equilátero y un cuadrado en la misma circunferencia? (Una marca sí y otra no; dos diámetros perpendiculares.)",
  "hx.t4":"Panales, tuercas y tornillos, y baldosas usan hexágonos regulares.",
  "cc.t1":"Triángulo de {a}, {b}, {c} cm: las mediatrices se cortan en O, a R ≈ {R} cm de los tres vértices.",
  "cc.t1x":"Los lados {a}, {b} y {c} cm no forman triángulo, así que no hay circunferencia circunscrita.",
  "cc.t2":"O está en todas las mediatrices, así que está igual de lejos de los tres vértices: es el circuncentro. Las bisectrices se cortan en el incentro, centro de la circunferencia inscrita.",
  "cc.t3":"Pregunta: ¿dónde está el circuncentro de un triángulo rectángulo? (En el punto medio de la hipotenusa.)",
  "cc.t4":"Una antena o un depósito de agua igual de lejos de tres pueblos va en el circuncentro.",
  "ci.q1":"En la pizarra: traza con el compás una circunferencia de radio {a} cm. ¿Cuál es su diámetro?","ci.a1":"{d} cm",
  "ci.q2":"Una pulsera mide {d} cm de lado a lado. ¿Qué abertura del compás la dibuja?","ci.s2b":"radio = diámetro ÷ 2",
  "re.q1":"En la pizarra: construye un rectángulo de {a} cm × {b} cm. ¿Cuánto miden sus diagonales?","re.a1":"≈ {dg} cm cada una, cortándose en sus puntos medios",
  "re.q2":"Un cuadrado tiene {s} cm de lado. ¿Cuánto mide cada diagonal?",
  "pb.q1":"En la pizarra: construye la mediatriz de AB = {a} cm. ¿Cuánto mide AM y qué ángulo forma?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm. Arcos de radio {r} cm desde A y desde B se cortan en P. ¿A qué distancia está P del punto medio M?",
  "ab.q1":"En la pizarra: traza la bisectriz de un ángulo de {t}°. ¿Cuánto mide cada parte?","ab.a1":"{ht}°",
  "ab.q2":"Se traza la bisectriz de un ángulo de {t}° y luego la de una de sus mitades. ¿Cuánto mide el ángulo más pequeño?",
  "pa.q1":"En la pizarra: por P, a {b} cm de la recta l, construye una paralela copiando el ángulo de {t}°. ¿Qué ángulo copias y a qué distancia quedan las rectas?","pa.a1":"{t}° (ángulos correspondientes); {b} cm",
  "pa.q2":"Una secante corta la recta l a {t}°. ¿Cuánto mide el ángulo conjugado interno del mismo lado en la paralela?","pa.s2b":"los ángulos conjugados internos suman 180°",
  "ss.q1":"En la pizarra: ¿se puede construir un triángulo de lados {a}, {b} y {c} cm? Si se puede, ¿cuál es su perímetro?","ss.a1":"sí; perímetro {per} cm","ss.a1x":"no: los arcos no se cortan",
  "ss.q2":"Construye con compás un triángulo equilátero de {s} cm de lado. ¿Cuánto mide cada ángulo?","ss.s2b":"usa la misma abertura de {s} cm desde los dos extremos: lados iguales, ángulos iguales",
  "sa.q1":"En la pizarra: construye un triángulo con lados de {a} cm y {b} cm y {t}° entre ellos. ¿Cuánto mide el tercer lado?","sa.a1":"≈ {c3} cm",
  "sa.q2":"Un triángulo tiene ángulos de {p}° y {q}° en los extremos de una base de {L} cm (ALA). ¿Cuánto mide el tercer ángulo?","sa.s2b":"los ángulos de un triángulo suman 180°",
  "hx.q1":"En la pizarra: construye un hexágono regular en una circunferencia de radio {a} cm. ¿Cuánto miden su lado y su perímetro?","hx.a1":"lado {a} cm; perímetro {p} cm",
  "hx.q2":"Un triángulo equilátero une una marca sí y otra no en una circunferencia de radio {r} cm. ¿Cuánto mide aproximadamente cada lado?","hx.s2b":"lado = radio × √3 ≈ radio × 1.732",
  "cc.q1":"En la pizarra: halla el punto igual de lejos de los vértices de un triángulo de lados {a}, {b} y {c} cm. ¿A qué distancia está de cada vértice?","cc.a1":"el circuncentro O; R ≈ {R} cm","cc.a1x":"no hay triángulo, así que no hay tal circunferencia",
  "cc.q2":"Un triángulo rectángulo tiene catetos de {p} cm y {q} cm. ¿Dónde está su circuncentro y cuánto vale R?","cc.s2b":"el circuncentro es el punto medio de la hipotenusa: R = {h} ÷ 2 = {R} cm",
  "q3":"¿Pueden lados de {p} cm, {q} cm y {r} cm formar un triángulo?","q3s":"comprueba: ¿los dos lados menores suman más que el mayor?",
  "q4":"P está en la mediatriz de AB y PA = {k} cm. ¿Cuánto mide PB y por qué?","q4s":"cada punto de la mediatriz está igual de lejos de A y de B",
  "c.nomeet":"los arcos no se cortan: no hay triángulo","c.notri":"no hay triángulo con estos lados"
 },
 hi:{
  "sw.cmp":"<b>परकार</b> एक दूरी को स्थिर रखता है, इसलिए उससे बना हर चाप उन बिंदुओं से बनता है जो उसकी नोक से <b>बराबर दूरी</b> पर हैं।","sw.c0o":"एक कंगन बनाओ: परकार को {a} cm खोलकर एक वृत्त।","sw.c0g":"{a} cm त्रिज्या का एक वृत्त बनाओ।","sw.c1":"वृत्त का हर बिंदु केंद्र O से {a} cm दूर है: यही <b>त्रिज्या</b> है। O से होकर आर-पार की दूरी <b>व्यास</b> है: 2 × {a} = <b>{d} cm</b>।","sw.c0Try":"करके देखो: परकार और खोलो (a बढ़ाओ)। वृत्त बड़ा होता है।","sw.r0o":"कॉपी का एक पन्ना बनाओ: {a} cm गुणा {b} cm का आयत।","sw.r0g":"{a} cm गुणा {b} cm का एक आयत बनाओ।","sw.r1":"सीधे कोनों (90°) के लिए गुनिया और बराबर लंबाइयाँ लगाने के लिए परकार काम में लो।","sw.r2":"दोनों <b>विकर्ण</b> (कोने से सामने वाले कोने तक) बराबर हैं: हर एक लगभग <b>{g} cm</b>, यानी {a} और {b} भुजाओं वाले समकोण त्रिभुज की सबसे लंबी भुजा।","sw.r3":"बढ़ई दोनों विकर्ण नापकर जाँचते हैं कि ढाँचा सच में आयत है।","sw.r0Try":"करके देखो: a = b करो। यह वर्ग बन जाता है।","sw.p0o":"नक्शे पर दो घर, A और B, {a} cm दूर हैं। कुआँ कहाँ बने कि दोनों से बराबर दूर हो?","sw.p0g":"वह रेखा बनाओ जो AB ({a} cm) को समकोण पर आधा काटे।","sw.p1":"परकार को AB के आधे से ज़्यादा खोलो। A से और B से, ऊपर और नीचे चाप बनाओ। दोनों कटान बिंदुओं को जोड़ो।","sw.p2":"वह रेखा <b>लंब समद्विभाजक</b> है: वह AB को 90° पर आधा काटती है (हर तरफ़ {h} cm)। उस पर का हर बिंदु A और B से बराबर दूर है।","sw.p0Try":"करके देखो: AB बदलो। रेखा हमेशा ठीक बीच से गुज़रती है।","sw.a0o":"पतंग की नोक {t}° (डिग्री) का कोण बनाती है। बीच की डंडी को इसे ठीक आधा बाँटना है।","sw.a0g":"{t}° के कोण को दो बराबर आधों में बाँटो।","sw.a1":"कोने O से दोनों भुजाओं पर बराबर दूरी के निशान लगाओ। उन निशानों से दो बराबर चाप बनाओ जो X पर कटें। O को X से जोड़ो।","sw.a2":"OX <b>कोण समद्विभाजक</b> है: {t}° ÷ 2 = हर तरफ़ <b>{h}°</b>।","sw.a0Try":"करके देखो: कोण 90° करो। आधा करने पर 45° मिलता है।","sw.l0o":"दूसरी पटरी पहली के समांतर, {b} cm दूर बिछानी है।","sw.l0g":"P से होकर रेखा l के समांतर, {b} cm दूर एक रेखा बनाओ।","sw.l1":"<b>समांतर</b> रेखाएँ कभी नहीं मिलतीं: वे हमेशा बराबर दूरी पर रहती हैं।","sw.l2":"P से l तक कोई भी तिरछी रेखा बनाओ। वह l के साथ जो {t}° का कोण बनाती है, उसे परकार से P पर उतारो। एक ही स्थिति में बराबर कोण रेखाओं को <b>समांतर</b> बनाते हैं।","sw.l3":"इसलिए नई रेखा हर जगह l से {b} cm दूर रहती है।","sw.l0Try":"करके देखो: कोण बदलो। तिरछी रेखा हिलती है, पर नई रेखा समांतर ही रहती है।","sw.s0o":"छत का ढाँचा {a}, {b} और {c} cm भुजाओं वाला त्रिभुज है।","sw.s0g":"{a}, {b} और {c} cm भुजाओं वाला एक त्रिभुज बनाओ।","sw.s1":"AB = {a} cm बनाओ। A से {b} cm का चाप बनाओ; B से {c} cm का चाप। जहाँ वे कटते हैं, वहाँ तीसरा कोना C है।","sw.sOk":"हर भुजा बाकी दोनों के जोड़ से छोटी है, इसलिए चाप मिलते हैं: एक त्रिभुज जिसका परिमाप (चारों ओर की दूरी) <b>{P} cm</b> है।","sw.sNo":"पर एक भुजा बाकी दोनों के जोड़ से <b>छोटी नहीं</b> है, इसलिए चाप कभी नहीं मिलते: <b>कोई त्रिभुज</b> संभव नहीं।","sw.s0Try":"करके देखो: c को a + b से बड़ा करो। चाप कटना बंद कर देते हैं।","sw.t0":"{a} cm और {b} cm भुजाओं वाला और उनके बीच {t}° (डिग्री) के कोण वाला त्रिभुज बनाओ।","sw.t1":"दो भुजाएँ और उनके <b>बीच</b> का कोण ठीक एक ही त्रिभुज तय करते हैं।","sw.t2":"AB = {a} cm बनाओ। A पर चाँदे से {t}° नापो। उस भुजा पर AC = {b} cm का निशान लगाओ, फिर B को C से जोड़ो।","sw.t3":"तीसरी भुजा BC लगभग <b>{c} cm</b> आती है।","sw.t0Try":"करके देखो: कोण और खोलो। BC लंबी होती है।","sw.h0o":"मधुमक्खियाँ षट्भुज बनाती हैं। {a} cm त्रिज्या वाले वृत्त के अंदर एक बनाओ।","sw.h0g":"{a} cm त्रिज्या वाले वृत्त में एक सम षट्भुज बनाओ।","sw.h1":"परकार {a} cm पर रखो और किसी भी बिंदु से वृत्त पर कदम रखते जाओ: यह <b>ठीक 6 बार</b> आता है। निशानों को जोड़ो।","sw.h2":"हर भुजा त्रिज्या के बराबर, {a} cm है, इसलिए चारों ओर की दूरी 6 × {a} = <b>{P} cm</b> है।","sw.h0Try":"करके देखो: एक छोड़कर एक निशान जोड़ो। समबाहु त्रिभुज मिलता है।","sw.o0o":"तीन गाँव {a}, {b} और {c} cm भुजाओं वाले त्रिभुज के कोनों पर हैं। टावर कहाँ हो कि तीनों से बराबर दूर रहे?","sw.o0g":"{a}, {b}, {c} cm भुजाओं वाले त्रिभुज के तीनों कोनों से होकर जाने वाला वृत्त खोजो।","sw.oNo":"एक भुजा बाकी दोनों के जोड़ से छोटी नहीं है, इसलिए <b>कोई त्रिभुज</b> नहीं बनता और ऐसा कोई वृत्त नहीं है।","sw.oNoTry":"करके देखो: सबसे लंबी भुजा को बाकी दोनों के जोड़ से छोटा करो।","sw.o1":"दो भुजाओं के <b>लंब समद्विभाजक</b> (हर भुजा को 90° पर आधा काटने वाली रेखाएँ) बनाओ। वे O पर कटते हैं।","sw.o2":"O तीनों कोनों से बराबर दूर है: लगभग <b>{R} cm</b>। उतनी त्रिज्या का वृत्त हर कोने से होकर जाता है।","sw.o0Try":"करके देखो: इसे समकोण त्रिभुज बनाओ। O सबसे लंबी भुजा के बीच में आ जाता है।","sw.g0":"एक वृत्त की त्रिज्या {a} cm है। एक बिंदु P केंद्र O से {b} cm दूर है। P से वे रेखाएँ बनाओ जो वृत्त को बस छूती हैं (स्पर्श रेखाएँ)।","sw.gNo":"P, O से {b} cm दूर है, जो त्रिज्या {a} cm से ज़्यादा नहीं: वह वृत्त <b>पर या उसके अंदर</b> है, इसलिए P से कोई स्पर्श रेखा नहीं बन सकती।","sw.gNoTry":"करके देखो: P को और बाहर ले जाओ (b को a से बड़ा)।","sw.g1":"<b>स्पर्श रेखा</b> वृत्त को एक बिंदु T पर छूती है, त्रिज्या OT से समकोण (90°) पर।","sw.g2":"OP को आधा करके उसका मध्य बिंदु M खोजो। M केंद्र वाला, O और P से होकर जाने वाला वृत्त पहले वृत्त को दोनों स्पर्श बिंदुओं पर काटता है।","sw.g3":"हर स्पर्श रेखा √({b}² − {a}²) ≈ <b>{L} cm</b> है (√ का अर्थ वर्गमूल; ² का अर्थ खुद से गुणा)।","sw.g0Try":"करके देखो: P को वृत्त के पास लाओ। स्पर्श रेखाएँ छोटी होती हैं।",
  "m9":"बाह्य बिंदु से स्पर्श रेखाएँ",
  "tg.s1":"O को बाह्य बिंदु P से मिलाइए: OP = {b} cm",
  "tg.s2":"दो चाप-युग्मों से OP को समद्विभाजित कीजिए: मध्य-बिंदु M",
  "tg.s3":"M केंद्र, O और P से होकर वृत्त (व्यास OP)",
  "tg.s4":"यह वृत्त को T₁ और T₂ पर काटता है: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P बाहर नहीं है, वृत्त नहीं कटते",
  "tg.s5":"PT₁ और PT₂ मिलाइए: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"स्पर्श रेखा नहीं: P को O से {a} cm से अधिक दूर रखिए",
  "tg.t1":"त्रिज्या r = {a} cm का वृत्त, बिंदु P जिसके लिए OP = {b} cm। प्रत्येक स्पर्श रेखा की लंबाई PT = √({b}² − {a}²) = {L} cm।",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P वृत्त पर या उसके अंदर है, इसलिए P से कोई स्पर्श रेखा नहीं खींची जा सकती (वृत्त के बिंदु पर ठीक एक स्पर्श रेखा होती है)।",
  "tg.t2":"यह क्यों काम करता है: T, OP व्यास वाले वृत्त पर है, इसलिए ∠O⁠T⁠P = 90° (अर्धवृत्त में कोण)। त्रिज्या के सिरे पर उसके लंबवत रेखा स्पर्श रेखा होती है।",
  "tg.t3":"बाह्य बिंदु से खींची गई दोनों स्पर्श रेखाएँ बराबर होती हैं (PT₁ = PT₂), और OP उनके बीच के कोण को समद्विभाजित करती है।",
  "tg.t4":"उपयोग: किसी बिंदु से घिरनी या पहिये पर जाने वाला पट्टा या रस्सी स्पर्श रेखा के साथ चलता है; गोल चक्कर को बस छूती हुई सड़क।",
  "tg.q1":"बोर्ड पर: त्रिज्या {a} cm का वृत्त और बिंदु P जिसके लिए OP = {b} cm। P से स्पर्श रेखाओं की रचना कीजिए और उनकी लंबाई ज्ञात कीजिए।",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"कोई स्पर्श रेखा नहीं: P वृत्त के बाहर नहीं है",
  "tg.q2":"वृत्त के केंद्र से {d} cm दूर स्थित बिंदु से खींची गई स्पर्श रेखा की लंबाई {t} cm है। त्रिज्या ज्ञात कीजिए।",
  "tg.s2b":"∠O⁠T⁠P = 90°, इसलिए OT² + PT² = OP²",
  "g1":"बाहरी बिंदु P से केंद्र O वाले वृत्त पर स्पर्श रेखाएँ: OP मिलाइए और उसे समद्विभाजित कर मध्यबिंदु M पाइए; M को केंद्र मानकर O और P से होकर वृत्त खींचिए। यह वृत्त को T₁ और T₂ पर काटता है; PT₁ और PT₂ स्पर्श रेखाएँ हैं, क्योंकि अर्धवृत्त में बना कोण ∠T = 90° है। दोनों की लंबाई √(OP² − r²) है।","qg":"वृत्त की त्रिज्या {r} cm है और P उसके केंद्र O से {d} cm दूर है। P से स्पर्श रेखाओं की रचना कीजिए और उनकी लंबाई ज्ञात कीजिए।","sg1":"OP को समद्विभाजित कर OP व्यास वाला वृत्त खींचिए: यह वृत्त को T पर मिलता है, जहाँ ∠T = 90°",
  "name":"पटरी और परकार से रचनाएँ",
  "fsub":"वृत्त, आयत और वर्ग, लंब समद्विभाजक और कोण समद्विभाजक, समांतर रेखाएँ, त्रिभुज (भुभुभु, भुकोभु), वृत्त में षट्भुज, परिवृत्त",
  "idea":"परकार एक दूरी को स्थिर रखता है, इसलिए हर चाप समान दूरी वाले बिंदुओं का समूह है। कटते हुए चाप वे बिंदु खोजते हैं जो दो दूसरे बिंदुओं से समान दूरी पर हों: हर रचना इसी से चलती है।",
  "p.a":"लंबाई a (त्रिज्या, AB)","p.b":"लंबाई b","p.c":"लंबाई c","p.th":"कोण","p.m":"रचना",
  "ex.bangle":"💍 चूड़ी (वृत्त)","ex.notebook":"📒 कॉपी का पन्ना (आयत)","ex.well":"🏡 दो घरों के बीच कुआँ (लंब समद्विभाजक)","ex.kite":"🪁 पतंग (कोण समद्विभाजक)",
  "ex.rail":"🚆 रेल की पटरी (समांतर रेखा)","ex.roof":"🏠 छत का ढाँचा (त्रिभुज)","ex.honeycomb":"🐝 मधुमक्खी का छत्ता (षट्भुज)","ex.tower":"📡 तीन गाँवों का टावर (परिवृत्त)",
  "m0":"वृत्त","m1":"आयत और उसके विकर्ण","m2":"लंब समद्विभाजक","m3":"कोण समद्विभाजक","m4":"बिंदु से होकर समांतर रेखा","m5":"तीन भुजाओं से त्रिभुज","m6":"दो भुजाओं और कोण से त्रिभुज","m7":"वृत्त में षट्भुज","m8":"त्रिभुज का परिवृत्त",
  "v.mode":"रचना","v.r":"त्रिज्या","v.d":"व्यास","v.dist":"रेखाओं के बीच की दूरी","v.copy":"नकल किया कोण","v.ok":"त्रिभुज संभव?","v.side":"भुजा","v.per":"परिमाप","yes":"हाँ","no":"नहीं",
  "ci.s1":"पटरी पर परकार को {a} cm खोलिए","ci.s2":"नोक को O पर टिकाकर पेंसिल को पूरा घुमाइए","ci.s3":"त्रिज्या {a} cm, व्यास {d} cm",
  "re.s1":"AB = {a} cm खींचिए","re.s2":"A और B पर 90° बनाइए","re.s3":"AD = BC = {b} cm अंकित करके DC मिलाइए","re.s4":"विकर्ण AC = BD ≈ {dg} cm, जो एक-दूसरे को मध्य बिंदु पर काटते हैं",
  "pb.s1":"AB = {a} cm खींचिए","pb.s2":"परकार को AB के आधे से अधिक खोलिए; A से ऊपर और नीचे चाप खींचिए","pb.s3":"उसी माप से B से चाप खींचिए; वे P और Q पर कटते हैं","pb.s4":"PQ मिलाइए: यह AB को M पर काटती है, AM = MB = {h} cm, 90° पर",
  "ab.s1":"O को केंद्र लेकर चाप खींचिए जो दोनों भुजाओं को P और Q पर काटे","ab.s2":"P और Q से बराबर चाप खींचिए जो X पर कटें","ab.s3":"OX मिलाइए: हर आधा भाग {ht}° है",
  "pa.s1":"P से होकर एक रेखा खींचिए जो l को T पर काटे","pa.s2":"बराबर चापों से T पर बने {t}° कोण की P पर नकल कीजिए","pa.s3":"P से होकर नई रेखा l के समांतर है, {b} cm दूर",
  "ss.s1":"AB = {a} cm खींचिए","ss.s2":"A से {b} cm त्रिज्या का और B से {c} cm त्रिज्या का चाप खींचिए","ss.s3":"चाप C पर मिलते हैं: AC और BC मिलाइए","ss.s3x":"चाप नहीं मिलते: त्रिभुज नहीं बनता",
  "sa.s1":"AB = {a} cm खींचिए","sa.s2":"A पर {t}° का कोण बनाइए","sa.s3":"नई भुजा पर AC = {b} cm अंकित कीजिए","sa.s4":"BC मिलाइए ≈ {c3} cm",
  "hx.s1":"{a} cm त्रिज्या का वृत्त खींचिए","hx.s2":"उसी माप से वृत्त पर कदम बढ़ाइए: ठीक 6 निशान","hx.s3":"निशान मिलाइए: {a} cm भुजा का सम षट्भुज","hx.s4":"एक-एक छोड़कर निशान मिलाइए: समबाहु त्रिभुज",
  "cc.s1":"{a}, {b} और {c} cm भुजाओं वाला त्रिभुज बनाइए","cc.s2":"दो भुजाओं के लंब समद्विभाजक खींचिए","cc.s3":"वे O पर मिलते हैं; O केंद्र वाला वृत्त A, B और C से होकर जाता है: R ≈ {R} cm",
  "ci.t1":"परकार {a} cm खुला है, इसलिए वृत्त का हर बिंदु O से {a} cm दूर है और व्यास {d} cm है।",
  "ci.t2":"वृत्त केंद्र से समान दूरी (त्रिज्या) वाले सभी बिंदुओं से बनता है; व्यास त्रिज्या का दोगुना है।",
  "ci.t3":"पूछिए: एक वृत्त की कितनी त्रिज्याएँ होती हैं? (जितनी चाहें, सब बराबर।)",
  "ci.t4":"चूड़ियाँ, पहिए और घड़ी के डायल वृत्त हैं; खूँटी से बँधी रस्सी मैदान पर वृत्त बनाती है।",
  "re.t1":"{a} cm × {b} cm आयत: दोनों विकर्ण ≈ {dg} cm के हैं।",
  "re.t2":"आयत के विकर्ण बराबर होते हैं और एक-दूसरे को समद्विभाजित करते हैं; वर्ग में वे 90° पर भी मिलते हैं।",
  "re.t3":"पूछिए: यदि विकर्ण बराबर हों और एक-दूसरे को समद्विभाजित करें, तो आकृति क्या होगी? (आयत।)",
  "re.t4":"बढ़ई दोनों विकर्ण मापकर जाँचते हैं कि दरवाज़े का चौखट ठीक आयत है।",
  "pb.t1":"AB = {a} cm: समद्विभाजक AB को M पर मिलता है, AM = MB = {h} cm, 90° पर।",
  "pb.t2":"P और Q दोनों A और B से बराबर दूर हैं, इसलिए PQ रेखा का हर बिंदु A और B से बराबर दूरी पर है।",
  "pb.t3":"पूछिए: परकार AB के आधे से अधिक क्यों खोलें? (नहीं तो चाप नहीं मिलेंगे।)",
  "pb.t4":"गाँव की योजना: लंब समद्विभाजक पर बना कुआँ दोनों घरों से बराबर दूर होता है।",
  "ab.t1":"∠A⁠O⁠B = {t}°: समद्विभाजक OX दो {ht}° के कोण बनाता है।",
  "ab.t2":"OP = OQ और PX = QX, इसलिए त्रिभुज O⁠P⁠X और O⁠Q⁠X सर्वांगसम हैं (भुभुभु) और O पर दोनों कोण बराबर हैं।",
  "ab.t3":"पूछिए: ऋजु कोण (180°) को समद्विभाजित करें तो क्या मिलेगा? (समकोण: इसी से 90° और फिर 45° बनते हैं।)",
  "ab.t4":"पतंग की बीच वाली तीली उसकी नोक के कोण के समद्विभाजक पर होती है।",
  "pa.t1":"P पर {t}° कोण की नकल करने से P से होकर l के समांतर रेखा मिलती है, हर जगह {b} cm दूर।",
  "pa.t2":"संगत कोण बराबर हों तो दोनों रेखाएँ कभी नहीं मिलतीं: वे समांतर हैं।",
  "pa.t3":"पूछिए: यदि P पर कोण {t}° न हो तो क्या होगा? (रेखाएँ कहीं मिल जाएँगी: समांतर नहीं।)",
  "pa.t4":"रेल की पटरियाँ और कॉपी की लाइनें समांतर हैं; पटरी पर खिसकता सेट स्क्वेयर इन्हें जल्दी बनाता है।",
  "ss.t1":"भुजाएँ {a}, {b} और {c} cm: हर भुजा बाकी दो के योग से छोटी है, इसलिए चाप मिलते हैं और त्रिभुज बनता है।",
  "ss.t1x":"भुजाएँ {a}, {b} और {c} cm: एक भुजा बाकी दो के योग से छोटी नहीं है, इसलिए चाप कभी नहीं मिलते। त्रिभुज नहीं!",
  "ss.t2":"तीन भुजाएँ त्रिभुज तय कर देती हैं: समान तीन भुजाओं वाले कोई दो त्रिभुज सर्वांगसम होते हैं (भुभुभु)।",
  "ss.t3":"पूछिए: क्या 3, 4 और 8 cm भुजाओं से त्रिभुज बन सकता है? (नहीं: 3 + 4 < 8।)",
  "ss.t4":"छत के ढाँचे और पुल त्रिभुजों से बनते हैं क्योंकि तय तीन भुजाएँ आकार नहीं बदल सकतीं।",
  "sa.t1":"भुजाएँ {a} cm और {b} cm, उनके बीच {t}°: तीसरी भुजा ≈ {c3} cm आती है।",
  "sa.t2":"दो भुजाएँ और उनके बीच का कोण (भुकोभु) एक त्रिभुज तय करते हैं; दो कोण और उनके बीच की भुजा (कोभुको) भी।",
  "sa.t3":"पूछिए: दो भुजाएँ और ऐसा कोण जो उनके बीच न हो: क्या हमेशा एक ही त्रिभुज बनेगा? (नहीं: कभी दो।)",
  "sa.t4":"बगीचे के फाटक की तिरछी पट्टी त्रिभुज बनाती है, जिससे फाटक का आकार नहीं बिगड़ता।",
  "hx.t1":"त्रिज्या {a} cm: उसी माप से वृत्त पर ठीक 6 कदम लगते हैं, जिससे {a} cm भुजा का सम षट्भुज बनता है (परिमाप {p} cm)।",
  "hx.t2":"हर भुजा त्रिज्या के बराबर है क्योंकि केंद्र और दो पड़ोसी निशान समबाहु त्रिभुज बनाते हैं।",
  "hx.t3":"पूछिए: एक ही वृत्त में समबाहु त्रिभुज और वर्ग कैसे बनाएँ? (एक-एक छोड़कर निशान; दो लंबवत व्यास।)",
  "hx.t4":"मधुमक्खी के छत्ते, नट-बोल्ट और फ़र्श की टाइलें सम षट्भुज होती हैं।",
  "cc.t1":"त्रिभुज {a}, {b}, {c} cm: लंब समद्विभाजक O पर मिलते हैं, जो तीनों शीर्षों से R ≈ {R} cm दूर है।",
  "cc.t1x":"{a}, {b} और {c} cm भुजाओं से त्रिभुज नहीं बनता, इसलिए परिवृत्त भी नहीं।",
  "cc.t2":"O हर लंब समद्विभाजक पर है, इसलिए तीनों शीर्षों से बराबर दूर है: परिकेंद्र। कोण समद्विभाजक अंतःकेंद्र पर मिलते हैं, जो अंतःवृत्त का केंद्र है।",
  "cc.t3":"पूछिए: समकोण त्रिभुज का परिकेंद्र कहाँ होता है? (कर्ण के मध्य बिंदु पर।)",
  "cc.t4":"तीन गाँवों से बराबर दूर मोबाइल टावर या पानी की टंकी परिकेंद्र पर लगती है।",
  "ci.q1":"बोर्ड पर: परकार से {a} cm त्रिज्या का वृत्त खींचिए। इसका व्यास कितना है?","ci.a1":"{d} cm",
  "ci.q2":"एक चूड़ी का व्यास {d} cm है। परकार कितना खोलें?","ci.s2b":"त्रिज्या = व्यास ÷ 2",
  "re.q1":"बोर्ड पर: {a} cm × {b} cm का आयत बनाइए। उसके विकर्ण कितने लंबे हैं?","re.a1":"हर एक ≈ {dg} cm, मध्य बिंदुओं पर कटते हैं",
  "re.q2":"एक वर्ग की भुजा {s} cm है। हर विकर्ण कितना लंबा है?",
  "pb.q1":"बोर्ड पर: AB = {a} cm का लंब समद्विभाजक बनाइए। AM कितना है और कोण कितना?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm। A और B से {r} cm त्रिज्या के चाप P पर कटते हैं। P, मध्य बिंदु M से कितना दूर है?",
  "ab.q1":"बोर्ड पर: {t}° के कोण को समद्विभाजित कीजिए। हर भाग कितना है?","ab.a1":"{ht}°",
  "ab.q2":"{t}° के कोण को समद्विभाजित करके एक आधे को फिर समद्विभाजित किया। सबसे छोटा कोण कितना है?",
  "pa.q1":"बोर्ड पर: रेखा l से {b} cm दूर P से होकर {t}° कोण की नकल करके समांतर रेखा बनाइए। कौन सा कोण नकल करते हैं, और रेखाएँ कितनी दूर हैं?","pa.a1":"{t}° (संगत कोण); {b} cm",
  "pa.q2":"एक तिर्यक रेखा l को {t}° पर काटती है। समांतर रेखा पर उसी ओर का अंतः कोण कितना है?","pa.s2b":"एक ही ओर के अंतः कोणों का योग 180° है",
  "ss.q1":"बोर्ड पर: क्या {a}, {b} और {c} cm भुजाओं से त्रिभुज बन सकता है? यदि हाँ, तो परिमाप कितना है?","ss.a1":"हाँ; परिमाप {per} cm","ss.a1x":"नहीं: चाप नहीं मिलते",
  "ss.q2":"परकार से {s} cm भुजा का समबाहु त्रिभुज बनाइए। हर कोण कितना है?","ss.s2b":"दोनों सिरों से वही {s} cm माप: सब भुजाएँ बराबर, सब कोण बराबर",
  "sa.q1":"बोर्ड पर: {a} cm और {b} cm भुजाओं और उनके बीच {t}° वाला त्रिभुज बनाइए। तीसरी भुजा कितनी है?","sa.a1":"≈ {c3} cm",
  "sa.q2":"एक त्रिभुज के {L} cm आधार के सिरों पर {p}° और {q}° के कोण हैं (कोभुको)। तीसरा कोण कितना है?","sa.s2b":"त्रिभुज के कोणों का योग 180° है",
  "hx.q1":"बोर्ड पर: {a} cm त्रिज्या के वृत्त में सम षट्भुज बनाइए। भुजा और परिमाप कितने हैं?","hx.a1":"भुजा {a} cm; परिमाप {p} cm",
  "hx.q2":"{r} cm त्रिज्या के वृत्त में एक-एक छोड़कर निशान मिलाकर समबाहु त्रिभुज बना। हर भुजा लगभग कितनी है?","hx.s2b":"भुजा = त्रिज्या × √3 ≈ त्रिज्या × 1.732",
  "cc.q1":"बोर्ड पर: {a}, {b} और {c} cm भुजाओं वाले त्रिभुज के शीर्षों से समान दूरी वाला बिंदु खोजिए। वह हर शीर्ष से कितना दूर है?","cc.a1":"परिकेंद्र O; R ≈ {R} cm","cc.a1x":"त्रिभुज नहीं, इसलिए ऐसा वृत्त नहीं",
  "cc.q2":"एक समकोण त्रिभुज की समकोण वाली भुजाएँ {p} cm और {q} cm हैं। परिकेंद्र कहाँ है और R कितना?","cc.s2b":"परिकेंद्र कर्ण का मध्य बिंदु है: R = {h} ÷ 2 = {R} cm",
  "q3":"क्या {p} cm, {q} cm और {r} cm भुजाओं से त्रिभुज बन सकता है?","q3s":"जाँचिए: क्या छोटी दो भुजाओं का योग सबसे बड़ी से अधिक है?",
  "q4":"P, AB के लंब समद्विभाजक पर है और PA = {k} cm। PB कितना है, और क्यों?","q4s":"लंब समद्विभाजक का हर बिंदु A और B से बराबर दूर है",
  "c.nomeet":"चाप नहीं मिलते: त्रिभुज नहीं","c.notri":"इन भुजाओं से त्रिभुज नहीं"
 },
 te:{
  "sw.cmp":"<b>వృత్తలేఖిని</b> ఒక దూరాన్ని స్థిరంగా ఉంచుతుంది, కాబట్టి అది గీసే ప్రతి చాపం దాని మొన నుంచి <b>సమాన దూరంలో</b> ఉన్న బిందువులతో తయారవుతుంది.","sw.c0o":"ఒక గాజు గీయండి: వృత్తలేఖినిని {a} cm తెరిచి ఒక వృత్తం.","sw.c0g":"వ్యాసార్థం {a} cm ఉన్న వృత్తం గీయండి.","sw.c1":"వృత్తంపై ప్రతి బిందువూ కేంద్రం O నుంచి {a} cm దూరంలో ఉంటుంది: అదే <b>వ్యాసార్థం</b>. O గుండా అటు నుంచి ఇటు ఉన్నది <b>వ్యాసం</b>: 2 × {a} = <b>{d} cm</b>.","sw.c0Try":"ప్రయత్నించండి: వృత్తలేఖినిని ఇంకా తెరవండి (a పెంచండి). వృత్తం పెరుగుతుంది.","sw.r0o":"ఒక నోట్‌బుక్ పేజీ గీయండి: {a} cm × {b} cm దీర్ఘచతురస్రం.","sw.r0g":"{a} cm × {b} cm దీర్ఘచతురస్రం గీయండి.","sw.r1":"లంబ మూలలకు (90°) మూలమట్టం, సమాన పొడవులు గుర్తించడానికి వృత్తలేఖిని వాడండి.","sw.r2":"రెండు <b>కర్ణాలు</b> (ఒక మూల నుంచి ఎదురు మూల వరకు) సమానం: ఒక్కోటి సుమారు <b>{g} cm</b>, భుజాలు {a}, {b} ఉన్న లంబకోణ త్రిభుజంలో పొడవైన భుజం.","sw.r3":"వడ్రంగులు రెండు కర్ణాలనూ కొలిచి చట్రం నిజమైన దీర్ఘచతురస్రమో కాదో తనిఖీ చేస్తారు.","sw.r0Try":"ప్రయత్నించండి: a = b చేయండి. అది చతురస్రం అవుతుంది.","sw.p0o":"పటంలో A, B అనే రెండు ఇళ్ళ మధ్య దూరం {a} cm. రెండింటికీ సమాన దూరంలో బావి ఎక్కడ తవ్వవచ్చు?","sw.p0g":"AB ({a} cm) ని లంబ కోణంలో సగానికి కోసే రేఖ గీయండి.","sw.p1":"వృత్తలేఖినిని AB లో సగం కంటే ఎక్కువ తెరవండి. A నుంచి, B నుంచి పైనా కిందా చాపాలు గీయండి. రెండు ఖండన బిందువులను కలపండి.","sw.p2":"ఆ రేఖ <b>లంబ సమద్విఖండన రేఖ</b>: అది AB ని 90° వద్ద సగానికి కోస్తుంది (ప్రతి వైపు {h} cm). దానిపై ప్రతి బిందువూ A, B ల నుంచి సమాన దూరంలో ఉంటుంది.","sw.p0Try":"ప్రయత్నించండి: AB ని మార్చండి. రేఖ ఎప్పుడూ సరిగ్గా మధ్యలోనే దాటుతుంది.","sw.a0o":"గాలిపటం ముక్కు చేసే కోణం {t}° (డిగ్రీలు). మధ్య కర్ర దాన్ని సరిగ్గా సగానికి విభజించాలి.","sw.a0g":"{t}° కోణాన్ని రెండు సమాన సగాలుగా విభజించండి.","sw.a1":"మూల O నుంచి రెండు భుజాలపై సమాన దూరాలు గుర్తించండి. ఆ గుర్తుల నుంచి X వద్ద ఖండించుకునే రెండు సమాన చాపాలు గీయండి. O ని X తో కలపండి.","sw.a2":"OX అనేది <b>కోణ సమద్విఖండన రేఖ</b>: {t}° ÷ 2 = ప్రతి వైపు <b>{h}°</b>.","sw.a0Try":"ప్రయత్నించండి: కోణాన్ని 90° చేయండి. సగానికి విభజిస్తే 45° వస్తుంది.","sw.l0o":"రెండో పట్టా మొదటిదానికి సమాంతరంగా, {b} cm దూరంలో వేయాలి.","sw.l0g":"P గుండా రేఖ l కి సమాంతరంగా, {b} cm దూరంలో ఒక రేఖ గీయండి.","sw.l1":"<b>సమాంతర</b> రేఖలు ఎప్పుడూ కలవవు: అవి ఎప్పుడూ ఒకే దూరంలో ఉంటాయి.","sw.l2":"P నుంచి l వరకు ఏదైనా వాలు రేఖ గీయండి. అది l తో చేసే {t}° కోణాన్ని వృత్తలేఖినితో P వద్ద నకలు చేయండి. ఒకే స్థానంలో సమాన కోణాలు రేఖలను <b>సమాంతరం</b> చేస్తాయి.","sw.l3":"కాబట్టి కొత్త రేఖ ప్రతి చోటా l నుంచి {b} cm దూరంలోనే ఉంటుంది.","sw.l0Try":"ప్రయత్నించండి: కోణం మార్చండి. వాలు రేఖ కదులుతుంది, కానీ కొత్త రేఖ సమాంతరంగానే ఉంటుంది.","sw.s0o":"పైకప్పు చట్రం భుజాలు {a}, {b}, {c} cm ఉన్న త్రిభుజం.","sw.s0g":"భుజాలు {a}, {b}, {c} cm ఉన్న త్రిభుజం గీయండి.","sw.s1":"AB = {a} cm గీయండి. A నుంచి {b} cm చాపం; B నుంచి {c} cm చాపం గీయండి. అవి ఖండించుకునే చోటే మూడో మూల C.","sw.sOk":"ప్రతి భుజం మిగతా రెండింటి మొత్తం కంటే చిన్నది, కాబట్టి చాపాలు కలుస్తాయి: చుట్టుకొలత (చుట్టూ దూరం) <b>{P} cm</b> ఉన్న త్రిభుజం.","sw.sNo":"కానీ ఒక భుజం మిగతా రెండింటి మొత్తం కంటే <b>చిన్నది కాదు</b>, కాబట్టి చాపాలు ఎప్పటికీ కలవవు: <b>త్రిభుజం సాధ్యం కాదు</b>.","sw.s0Try":"ప్రయత్నించండి: c ని a + b కంటే పెద్దది చేయండి. చాపాలు ఖండించుకోవడం ఆగిపోతుంది.","sw.t0":"భుజాలు {a} cm, {b} cm, వాటి మధ్య కోణం {t}° (డిగ్రీలు) ఉన్న త్రిభుజం గీయండి.","sw.t1":"రెండు భుజాలు, వాటి <b>మధ్య</b> కోణం సరిగ్గా ఒకే త్రిభుజాన్ని నిర్ణయిస్తాయి.","sw.t2":"AB = {a} cm గీయండి. A వద్ద కోణమానినితో {t}° కొలవండి. ఆ భుజంపై AC = {b} cm గుర్తించి, B ని C తో కలపండి.","sw.t3":"మూడో భుజం BC సుమారు <b>{c} cm</b> వస్తుంది.","sw.t0Try":"ప్రయత్నించండి: కోణాన్ని ఇంకా తెరవండి. BC పొడవవుతుంది.","sw.h0o":"తేనెటీగలు షడ్భుజులు కడతాయి. వ్యాసార్థం {a} cm ఉన్న వృత్తం లోపల ఒకటి గీయండి.","sw.h0g":"వ్యాసార్థం {a} cm ఉన్న వృత్తంలో క్రమ షడ్భుజి గీయండి.","sw.h1":"వృత్తలేఖినిని {a} cm వద్దే ఉంచి, ఏ బిందువు నుంచైనా వృత్తం చుట్టూ అడుగులు వేయండి: అది <b>సరిగ్గా 6 సార్లు</b> సరిపోతుంది. గుర్తులను కలపండి.","sw.h2":"ప్రతి భుజం వ్యాసార్థానికి సమానం, {a} cm, కాబట్టి చుట్టూ దూరం 6 × {a} = <b>{P} cm</b>.","sw.h0Try":"ప్రయత్నించండి: ఒకటి వదిలి ఒకటి గుర్తును కలపండి. సమబాహు త్రిభుజం వస్తుంది.","sw.o0o":"మూడు గ్రామాలు భుజాలు {a}, {b}, {c} cm ఉన్న త్రిభుజం మూలల్లో ఉన్నాయి. మూడింటికీ సమాన దూరంలో ఉండాలంటే టవర్ ఎక్కడ కట్టాలి?","sw.o0g":"భుజాలు {a}, {b}, {c} cm ఉన్న త్రిభుజం మూడు మూలల గుండా వెళ్ళే వృత్తాన్ని కనుగొనండి.","sw.oNo":"ఒక భుజం మిగతా రెండింటి మొత్తం కంటే చిన్నది కాదు, కాబట్టి <b>త్రిభుజమే లేదు</b>, అలాంటి వృత్తమూ లేదు.","sw.oNoTry":"ప్రయత్నించండి: పొడవైన భుజాన్ని మిగతా రెండింటి మొత్తం కంటే చిన్నది చేయండి.","sw.o1":"రెండు భుజాలకు <b>లంబ సమద్విఖండన రేఖలు</b> (ప్రతి భుజాన్ని 90° వద్ద సగానికి కోసే రేఖలు) గీయండి. అవి O వద్ద ఖండించుకుంటాయి.","sw.o2":"O మూడు మూలల నుంచీ సమాన దూరంలో ఉంటుంది: సుమారు <b>{R} cm</b>. ఆ వ్యాసార్థం ఉన్న వృత్తం ప్రతి మూల గుండా వెళ్తుంది.","sw.o0Try":"ప్రయత్నించండి: దాన్ని లంబకోణ త్రిభుజం చేయండి. O పొడవైన భుజం మధ్యకు వెళ్తుంది.","sw.g0":"ఒక వృత్తం వ్యాసార్థం {a} cm. ఒక బిందువు P కేంద్రం O నుంచి {b} cm దూరంలో ఉంది. P నుంచి వృత్తాన్ని కేవలం తాకే రేఖలు (స్పర్శరేఖలు) గీయండి.","sw.gNo":"P, O నుంచి {b} cm దూరంలో ఉంది, ఇది వ్యాసార్థం {a} cm కంటే ఎక్కువ కాదు: అది వృత్తం <b>పైన లేదా లోపల</b> ఉంది, కాబట్టి P నుంచి స్పర్శరేఖ గీయలేం.","sw.gNoTry":"ప్రయత్నించండి: P ని ఇంకా బయటికి జరపండి (b ని a కంటే పెద్దది).","sw.g1":"<b>స్పర్శరేఖ</b> వృత్తాన్ని ఒక బిందువు T వద్ద, వ్యాసార్థం OT కి లంబ కోణంలో (90°) తాకుతుంది.","sw.g2":"OP ని సగం చేసి దాని మధ్య బిందువు M కనుగొనండి. M కేంద్రంగా O, P గుండా వెళ్ళే వృత్తం మొదటి వృత్తాన్ని రెండు స్పర్శ బిందువుల వద్ద ఖండిస్తుంది.","sw.g3":"ప్రతి స్పర్శరేఖ √({b}² − {a}²) ≈ <b>{L} cm</b> (√ అంటే వర్గమూలం; ² అంటే దానితోనే గుణించడం).","sw.g0Try":"ప్రయత్నించండి: P ని వృత్తానికి దగ్గరగా జరపండి. స్పర్శరేఖలు చిన్నవవుతాయి.",
  "m9":"బాహ్య బిందువు నుండి స్పర్శరేఖలు",
  "tg.s1":"O ను బాహ్య బిందువు P తో కలపండి: OP = {b} cm",
  "tg.s2":"రెండు జతల చాపాలతో OP ని సమద్విఖండన చేయండి: మధ్య బిందువు M",
  "tg.s3":"M కేంద్రంగా O, P ల గుండా వృత్తం (వ్యాసం OP)",
  "tg.s4":"ఇది వృత్తాన్ని T₁, T₂ వద్ద ఖండిస్తుంది: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P బయట లేదు, వృత్తాలు ఖండించుకోవు",
  "tg.s5":"PT₁, PT₂ కలపండి: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"స్పర్శరేఖ లేదు: P ని O నుండి {a} cm కంటే దూరంగా ఉంచండి",
  "tg.t1":"వ్యాసార్ధం r = {a} cm గల వృత్తం, OP = {b} cm గల బిందువు P. ఒక్కో స్పర్శరేఖ పొడవు PT = √({b}² − {a}²) = {L} cm.",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P వృత్తంపై లేదా లోపల ఉంది, కాబట్టి P నుండి స్పర్శరేఖ గీయలేము (వృత్తంపై బిందువుకు సరిగ్గా ఒక స్పర్శరేఖ ఉంటుంది).",
  "tg.t2":"ఎందుకు పనిచేస్తుంది: T, OP వ్యాసంగా గల వృత్తంపై ఉంది, కాబట్టి ∠O⁠T⁠P = 90° (అర్ధవృత్తంలోని కోణం). వ్యాసార్ధం చివర దానికి లంబంగా ఉన్న రేఖ స్పర్శరేఖ.",
  "tg.t3":"బాహ్య బిందువు నుండి గీసిన రెండు స్పర్శరేఖలు సమానం (PT₁ = PT₂), వాటి మధ్య కోణాన్ని OP సమద్విఖండన చేస్తుంది.",
  "tg.t4":"వినియోగాలు: ఒక బిందువు నుండి కప్పీ లేదా చక్రంపైకి వెళ్ళే బెల్ట్ లేదా తాడు స్పర్శరేఖ వెంట వెళ్తుంది; కూడలి వలయాన్ని తాకుతూ వెళ్ళే రోడ్డు.",
  "tg.q1":"బోర్డుపై: వ్యాసార్ధం {a} cm గల వృత్తం, OP = {b} cm గల బిందువు P. P నుండి స్పర్శరేఖలను నిర్మించి వాటి పొడవు కనుగొనండి.",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"స్పర్శరేఖ లేదు: P వృత్తం బయట లేదు",
  "tg.q2":"వృత్త కేంద్రం నుండి {d} cm దూరంలోని బిందువు నుండి గీసిన స్పర్శరేఖ పొడవు {t} cm. వ్యాసార్ధం కనుగొనండి.",
  "tg.s2b":"∠O⁠T⁠P = 90°, కాబట్టి OT² + PT² = OP²",
  "g1":"బాహ్య బిందువు P నుంచి O కేంద్రం గల వృత్తానికి స్పర్శరేఖలు: OP కలిపి దానిని సమద్విఖండన చేసి మధ్య బిందువు M పొందండి; M కేంద్రంగా O, P ల ద్వారా వృత్తం గీయండి. అది వృత్తాన్ని T₁, T₂ ల వద్ద ఖండిస్తుంది; PT₁, PT₂ స్పర్శరేఖలు, ఎందుకంటే అర్ధవృత్తంలోని కోణం ∠T = 90°. రెండింటి పొడవు √(OP² − r²).","qg":"ఒక వృత్తం వ్యాసార్ధం {r} cm, P దాని కేంద్రం O నుంచి {d} cm దూరంలో ఉంది. P నుంచి స్పర్శరేఖలను నిర్మించి వాటి పొడవు కనుగొనండి.","sg1":"OP ని సమద్విఖండన చేసి OP వ్యాసంగా వృత్తం గీయండి: అది వృత్తాన్ని T వద్ద కలుస్తుంది, అక్కడ ∠T = 90°",
  "name":"స్కేలు, వృత్తలేఖినితో నిర్మాణాలు",
  "fsub":"వృత్తాలు, దీర్ఘచతురస్రాలు, చతురస్రాలు, లంబ సమద్విఖండన రేఖ, కోణ సమద్విఖండన రేఖ, సమాంతర రేఖలు, త్రిభుజాలు (భు.భు.భు., భు.కో.భు.), వృత్తంలో షడ్భుజి, పరివృత్తం",
  "idea":"వృత్తలేఖిని ఒక దూరాన్ని స్థిరంగా ఉంచుతుంది, కాబట్టి ప్రతి చాపం సమాన దూరంలోని బిందువుల సమూహం. ఖండించే చాపాలు రెండు బిందువుల నుంచి సమాన దూరంలో ఉన్న బిందువులను కనుగొంటాయి: ప్రతి నిర్మాణం ఇలాగే పనిచేస్తుంది.",
  "p.a":"పొడవు a (వ్యాసార్ధం, AB)","p.b":"పొడవు b","p.c":"పొడవు c","p.th":"కోణం","p.m":"నిర్మాణం",
  "ex.bangle":"💍 గాజు (వృత్తం)","ex.notebook":"📒 పుస్తకం పేజీ (దీర్ఘచతురస్రం)","ex.well":"🏡 రెండు ఇళ్ల మధ్య బావి (లంబ సమద్విఖండన రేఖ)","ex.kite":"🪁 గాలిపటం (కోణ సమద్విఖండన రేఖ)",
  "ex.rail":"🚆 రైలు పట్టాలు (సమాంతర రేఖ)","ex.roof":"🏠 పైకప్పు చట్రం (త్రిభుజం)","ex.honeycomb":"🐝 తేనెతుట్టె (షడ్భుజి)","ex.tower":"📡 మూడు గ్రామాల టవర్ (పరివృత్తం)",
  "m0":"వృత్తం","m1":"దీర్ఘచతురస్రం, దాని కర్ణాలు","m2":"లంబ సమద్విఖండన రేఖ","m3":"కోణ సమద్విఖండన రేఖ","m4":"బిందువు గుండా సమాంతర రేఖ","m5":"మూడు భుజాలతో త్రిభుజం","m6":"రెండు భుజాలు, కోణంతో త్రిభుజం","m7":"వృత్తంలో షడ్భుజి","m8":"త్రిభుజ పరివృత్తం",
  "v.mode":"నిర్మాణం","v.r":"వ్యాసార్ధం","v.d":"వ్యాసం","v.dist":"రేఖల మధ్య దూరం","v.copy":"నకలు చేసిన కోణం","v.ok":"త్రిభుజం సాధ్యమా?","v.side":"భుజం","v.per":"చుట్టుకొలత","yes":"అవును","no":"కాదు",
  "ci.s1":"స్కేలుపై వృత్తలేఖినిని {a} cm తెరవండి","ci.s2":"ముల్లును O వద్ద ఉంచి పెన్సిల్‌ను పూర్తిగా తిప్పండి","ci.s3":"వ్యాసార్ధం {a} cm, వ్యాసం {d} cm",
  "re.s1":"AB = {a} cm గీయండి","re.s2":"A, B ల వద్ద 90° నిర్మించండి","re.s3":"AD = BC = {b} cm గుర్తించి DC కలపండి","re.s4":"కర్ణాలు AC = BD ≈ {dg} cm, మధ్య బిందువుల వద్ద ఖండించుకుంటాయి",
  "pb.s1":"AB = {a} cm గీయండి","pb.s2":"వృత్తలేఖినిని AB లో సగం కంటే ఎక్కువ తెరిచి, A నుంచి పైన, కింద చాపాలు గీయండి","pb.s3":"అదే కొలతతో B నుంచి చాపాలు గీయండి; అవి P, Q వద్ద ఖండించుకుంటాయి","pb.s4":"PQ కలపండి: అది AB ని M వద్ద ఖండిస్తుంది, AM = MB = {h} cm, 90° వద్ద",
  "ab.s1":"O కేంద్రంగా రెండు భుజాలను P, Q వద్ద ఖండించే చాపం గీయండి","ab.s2":"P, Q ల నుంచి సమాన చాపాలు గీయండి; అవి X వద్ద ఖండించుకుంటాయి","ab.s3":"OX కలపండి: ప్రతి సగం {ht}°",
  "pa.s1":"P గుండా l ని T వద్ద ఖండించే రేఖ గీయండి","pa.s2":"సమాన చాపాలతో T వద్ది {t}° కోణాన్ని P వద్ద నకలు చేయండి","pa.s3":"P గుండా కొత్త రేఖ l కి సమాంతరం, {b} cm దూరంలో",
  "ss.s1":"AB = {a} cm గీయండి","ss.s2":"A నుంచి {b} cm, B నుంచి {c} cm వ్యాసార్ధంతో చాపాలు గీయండి","ss.s3":"చాపాలు C వద్ద కలుస్తాయి: AC, BC కలపండి","ss.s3x":"చాపాలు కలవవు: త్రిభుజం లేదు",
  "sa.s1":"AB = {a} cm గీయండి","sa.s2":"A వద్ద {t}° కోణం నిర్మించండి","sa.s3":"కొత్త భుజంపై AC = {b} cm గుర్తించండి","sa.s4":"BC కలపండి ≈ {c3} cm",
  "hx.s1":"{a} cm వ్యాసార్ధంతో వృత్తం గీయండి","hx.s2":"అదే కొలతతో వృత్తం చుట్టూ అడుగులు వేయండి: సరిగ్గా 6 గుర్తులు","hx.s3":"గుర్తులను కలపండి: {a} cm భుజం గల క్రమ షడ్భుజి","hx.s4":"ఒకటి విడిచి ఒకటి కలపండి: సమబాహు త్రిభుజం",
  "cc.s1":"{a}, {b}, {c} cm భుజాల త్రిభుజం నిర్మించండి","cc.s2":"రెండు భుజాల లంబ సమద్విఖండన రేఖలు గీయండి","cc.s3":"అవి O వద్ద కలుస్తాయి; O కేంద్రంగా వృత్తం A, B, C ల గుండా పోతుంది: R ≈ {R} cm",
  "ci.t1":"వృత్తలేఖిని {a} cm తెరిచి ఉంది, కాబట్టి వృత్తంలోని ప్రతి బిందువు O నుంచి {a} cm దూరం, వ్యాసం {d} cm.",
  "ci.t2":"కేంద్రం నుంచి సమాన దూరం (వ్యాసార్ధం) లోని బిందువులన్నీ కలిసి వృత్తం; వ్యాసం వ్యాసార్ధానికి రెట్టింపు.",
  "ci.t3":"అడగండి: వృత్తానికి ఎన్ని వ్యాసార్ధాలు? (ఎన్నైనా, అన్నీ సమానం.)",
  "ci.t4":"గాజులు, చక్రాలు, గడియారం ముఖాలు వృత్తాలు; మేకుకు కట్టిన తాడు మైదానంలో వృత్తం గీస్తుంది.",
  "re.t1":"{a} cm × {b} cm దీర్ఘచతురస్రం: రెండు కర్ణాలూ ≈ {dg} cm.",
  "re.t2":"దీర్ఘచతురస్రంలో కర్ణాలు సమానం, ఒకదాన్నొకటి సమద్విఖండన చేస్తాయి; చతురస్రంలో 90° వద్ద కూడా కలుస్తాయి.",
  "re.t3":"అడగండి: కర్ణాలు సమానమై ఒకదాన్నొకటి సమద్విఖండన చేస్తే ఆ ఆకారం ఏమిటి? (దీర్ఘచతురస్రం.)",
  "re.t4":"వడ్రంగులు రెండు కర్ణాలను కొలిచి తలుపు చట్రం సరైన దీర్ఘచతురస్రమని సరిచూస్తారు.",
  "pb.t1":"AB = {a} cm: సమద్విఖండన రేఖ AB ని M వద్ద కలుస్తుంది, AM = MB = {h} cm, 90° వద్ద.",
  "pb.t2":"P, Q లు A, B ల నుంచి సమాన దూరంలో ఉన్నాయి, కాబట్టి PQ రేఖపై ప్రతి బిందువు A, B ల నుంచి సమాన దూరం.",
  "pb.t3":"అడగండి: తెరిచే కొలత AB లో సగం కంటే ఎందుకు ఎక్కువ ఉండాలి? (లేకుంటే చాపాలు కలవవు.)",
  "pb.t4":"గ్రామ ప్రణాళిక: లంబ సమద్విఖండన రేఖపై బావి రెండు ఇళ్ల నుంచి సమాన దూరం.",
  "ab.t1":"∠A⁠O⁠B = {t}°: సమద్విఖండన రేఖ OX రెండు {ht}° కోణాలు చేస్తుంది.",
  "ab.t2":"OP = OQ, PX = QX, కాబట్టి త్రిభుజాలు O⁠P⁠X, O⁠Q⁠X సర్వసమానాలు (భు.భు.భు.), O వద్ద రెండు కోణాలూ సమానం.",
  "ab.t3":"అడగండి: సరళ కోణాన్ని (180°) సమద్విఖండన చేస్తే ఏమి వస్తుంది? (లంబకోణం: ఇలాగే 90°, తర్వాత 45° నిర్మిస్తాం.)",
  "ab.t4":"గాలిపటం మధ్య పుల్ల దాని ముక్కు కోణం యొక్క సమద్విఖండన రేఖపై ఉంటుంది.",
  "pa.t1":"P వద్ద {t}° కోణాన్ని నకలు చేస్తే P గుండా l కి సమాంతర రేఖ వస్తుంది, అంతటా {b} cm దూరంలో.",
  "pa.t2":"సదృశ కోణాలు సమానమైతే రెండు రేఖలు ఎప్పుడూ కలవవు: అవి సమాంతరాలు.",
  "pa.t3":"అడగండి: P వద్ద కోణం {t}° కాకపోతే ఏమవుతుంది? (రేఖలు ఎక్కడో కలుస్తాయి: సమాంతరం కాదు.)",
  "pa.t4":"రైలు పట్టాలు, పుస్తకం గీతలు సమాంతరాలు; స్కేలుపై జారే మూలమట్టం వాటిని త్వరగా గీస్తుంది.",
  "ss.t1":"భుజాలు {a}, {b}, {c} cm: ప్రతి భుజం మిగతా రెండింటి మొత్తం కంటే తక్కువ, కాబట్టి చాపాలు కలుస్తాయి, త్రిభుజం ఏర్పడుతుంది.",
  "ss.t1x":"భుజాలు {a}, {b}, {c} cm: ఒక భుజం మిగతా రెండింటి మొత్తం కంటే తక్కువ కాదు, కాబట్టి చాపాలు ఎప్పుడూ కలవవు. త్రిభుజం లేదు!",
  "ss.t2":"మూడు భుజాలు త్రిభుజాన్ని నిర్ణయిస్తాయి: ఒకే మూడు భుజాలున్న ఏ రెండు త్రిభుజాలైనా సర్వసమానాలు (భు.భు.భు.).",
  "ss.t3":"అడగండి: 3, 4, 8 cm భుజాలతో త్రిభుజం చేయగలమా? (లేదు: 3 + 4 < 8.)",
  "ss.t4":"పైకప్పు చట్రాలు, వంతెనలు త్రిభుజాలు వాడతాయి ఎందుకంటే స్థిరమైన మూడు భుజాలు ఆకారం మార్చలేవు.",
  "sa.t1":"భుజాలు {a} cm, {b} cm, వాటి మధ్య {t}°: మూడో భుజం ≈ {c3} cm వస్తుంది.",
  "sa.t2":"రెండు భుజాలు, వాటి మధ్య కోణం (భు.కో.భు.) ఒక త్రిభుజాన్ని నిర్ణయిస్తాయి; రెండు కోణాలు, వాటి మధ్య భుజం (కో.భు.కో.) కూడా.",
  "sa.t3":"అడగండి: రెండు భుజాలు, వాటి మధ్య లేని కోణం ఇస్తే ఎప్పుడూ ఒకే త్రిభుజమా? (కాదు: కొన్నిసార్లు రెండు.)",
  "sa.t4":"తోట గేటుకు వాలుగా ఉన్న పట్టీ త్రిభుజాలు చేస్తుంది, కాబట్టి గేటు ఆకారం చెడదు.",
  "hx.t1":"వ్యాసార్ధం {a} cm: అదే కొలత వృత్తం చుట్టూ సరిగ్గా 6 అడుగులు వేస్తుంది, {a} cm భుజం గల క్రమ షడ్భుజి వస్తుంది (చుట్టుకొలత {p} cm).",
  "hx.t2":"కేంద్రం, రెండు పక్క గుర్తులు సమబాహు త్రిభుజం చేస్తాయి కాబట్టి ప్రతి భుజం వ్యాసార్ధానికి సమానం.",
  "hx.t3":"అడగండి: ఒకే వృత్తంలో సమబాహు త్రిభుజం, చతురస్రం ఎలా? (ఒకటి విడిచి గుర్తులు; రెండు లంబ వ్యాసాలు.)",
  "hx.t4":"తేనెతుట్టెలు, నట్లు బోల్టులు, నేల టైల్స్ క్రమ షడ్భుజులు.",
  "cc.t1":"త్రిభుజం {a}, {b}, {c} cm: లంబ సమద్విఖండన రేఖలు O వద్ద కలుస్తాయి, మూడు శీర్షాల నుంచి R ≈ {R} cm.",
  "cc.t1x":"{a}, {b}, {c} cm భుజాలతో త్రిభుజం ఏర్పడదు, కాబట్టి పరివృత్తం లేదు.",
  "cc.t2":"O ప్రతి లంబ సమద్విఖండన రేఖపై ఉంది, కాబట్టి మూడు శీర్షాల నుంచి సమాన దూరం: పరికేంద్రం. కోణ సమద్విఖండన రేఖలు అంతఃకేంద్రం వద్ద కలుస్తాయి, అది అంతర వృత్త కేంద్రం.",
  "cc.t3":"అడగండి: లంబకోణ త్రిభుజం పరికేంద్రం ఎక్కడ? (కర్ణం మధ్య బిందువు వద్ద.)",
  "cc.t4":"మూడు గ్రామాల నుంచి సమాన దూరంలో సెల్ టవర్ లేదా నీటి ట్యాంకు పరికేంద్రం వద్ద పెడతారు.",
  "ci.q1":"బోర్డుపై: వృత్తలేఖినితో {a} cm వ్యాసార్ధంతో వృత్తం గీయండి. దాని వ్యాసం ఎంత?","ci.a1":"{d} cm",
  "ci.q2":"ఒక గాజు వ్యాసం {d} cm. వృత్తలేఖినిని ఎంత తెరవాలి?","ci.s2b":"వ్యాసార్ధం = వ్యాసం ÷ 2",
  "re.q1":"బోర్డుపై: {a} cm × {b} cm దీర్ఘచతురస్రం నిర్మించండి. కర్ణాల పొడవు ఎంత?","re.a1":"ఒక్కొక్కటి ≈ {dg} cm, మధ్య బిందువుల వద్ద ఖండన",
  "re.q2":"ఒక చతురస్రం భుజం {s} cm. ప్రతి కర్ణం పొడవు ఎంత?",
  "pb.q1":"బోర్డుపై: AB = {a} cm కి లంబ సమద్విఖండన రేఖ నిర్మించండి. AM ఎంత, కోణం ఎంత?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm. A, B ల నుంచి {r} cm వ్యాసార్ధ చాపాలు P వద్ద ఖండించుకుంటాయి. మధ్య బిందువు M నుంచి P దూరం ఎంత?",
  "ab.q1":"బోర్డుపై: {t}° కోణాన్ని సమద్విఖండన చేయండి. ప్రతి భాగం ఎంత?","ab.a1":"{ht}°",
  "ab.q2":"{t}° కోణాన్ని సమద్విఖండన చేసి, ఒక సగాన్ని మళ్లీ సమద్విఖండన చేశారు. అతి చిన్న కోణం ఎంత?",
  "pa.q1":"బోర్డుపై: రేఖ l నుంచి {b} cm దూరంలోని P గుండా {t}° కోణాన్ని నకలు చేసి సమాంతర రేఖ నిర్మించండి. ఏ కోణాన్ని నకలు చేస్తారు, రేఖల మధ్య దూరం ఎంత?","pa.a1":"{t}° (సదృశ కోణాలు); {b} cm",
  "pa.q2":"ఒక తిర్యగ్రేఖ l ని {t}° వద్ద ఖండిస్తుంది. సమాంతర రేఖ వద్ద అదే వైపు అంతర కోణం ఎంత?","pa.s2b":"ఒకే వైపు అంతర కోణాల మొత్తం 180°",
  "ss.q1":"బోర్డుపై: {a}, {b}, {c} cm భుజాలతో త్రిభుజం నిర్మించగలమా? అయితే చుట్టుకొలత ఎంత?","ss.a1":"అవును; చుట్టుకొలత {per} cm","ss.a1x":"కాదు: చాపాలు కలవవు",
  "ss.q2":"వృత్తలేఖినితో {s} cm భుజం గల సమబాహు త్రిభుజం నిర్మించండి. ప్రతి కోణం ఎంత?","ss.s2b":"రెండు చివరల నుంచి అదే {s} cm కొలత: భుజాలన్నీ సమానం, కోణాలన్నీ సమానం",
  "sa.q1":"బోర్డుపై: {a} cm, {b} cm భుజాలు, వాటి మధ్య {t}° ఉన్న త్రిభుజం నిర్మించండి. మూడో భుజం పొడవు ఎంత?","sa.a1":"≈ {c3} cm",
  "sa.q2":"ఒక త్రిభుజంలో {L} cm భూమి చివరల వద్ద {p}°, {q}° కోణాలు (కో.భు.కో.). మూడో కోణం ఎంత?","sa.s2b":"త్రిభుజ కోణాల మొత్తం 180°",
  "hx.q1":"బోర్డుపై: {a} cm వ్యాసార్ధ వృత్తంలో క్రమ షడ్భుజి నిర్మించండి. భుజం, చుట్టుకొలత ఎంత?","hx.a1":"భుజం {a} cm; చుట్టుకొలత {p} cm",
  "hx.q2":"{r} cm వ్యాసార్ధ వృత్తంలో ఒకటి విడిచి గుర్తులను కలిపితే సమబాహు త్రిభుజం. ప్రతి భుజం సుమారు ఎంత?","hx.s2b":"భుజం = వ్యాసార్ధం × √3 ≈ వ్యాసార్ధం × 1.732",
  "cc.q1":"బోర్డుపై: {a}, {b}, {c} cm భుజాల త్రిభుజ శీర్షాల నుంచి సమాన దూరంలో ఉన్న బిందువు కనుగొనండి. ప్రతి శీర్షం నుంచి ఎంత దూరం?","cc.a1":"పరికేంద్రం O; R ≈ {R} cm","cc.a1x":"త్రిభుజం లేదు, కాబట్టి అలాంటి వృత్తం లేదు",
  "cc.q2":"ఒక లంబకోణ త్రిభుజం లంబ భుజాలు {p} cm, {q} cm. పరికేంద్రం ఎక్కడ, R ఎంత?","cc.s2b":"పరికేంద్రం కర్ణం మధ్య బిందువు: R = {h} ÷ 2 = {R} cm",
  "q3":"{p} cm, {q} cm, {r} cm భుజాలతో త్రిభుజం ఏర్పడుతుందా?","q3s":"సరిచూడండి: చిన్న రెండు భుజాల మొత్తం పెద్ద భుజం కంటే ఎక్కువా?",
  "q4":"P, AB యొక్క లంబ సమద్విఖండన రేఖపై ఉంది, PA = {k} cm. PB ఎంత, ఎందుకు?","q4s":"లంబ సమద్విఖండన రేఖపై ప్రతి బిందువు A, B ల నుంచి సమాన దూరం",
  "c.nomeet":"చాపాలు కలవవు: త్రిభుజం లేదు","c.notri":"ఈ భుజాలతో త్రిభుజం లేదు"
 },
 ta:{
  "sw.cmp":"<b>கவராயம்</b> ஒரு தொலைவை நிலையாக வைக்கிறது, எனவே அது வரையும் ஒவ்வொரு வில்லும் அதன் முனையிலிருந்து <b>சம தொலைவில்</b> உள்ள புள்ளிகளால் ஆனது.","sw.c0o":"ஒரு வளையல் வரையுங்கள்: கவராயத்தை {a} cm திறந்து ஒரு வட்டம்.","sw.c0g":"ஆரம் {a} cm உள்ள வட்டம் வரையுங்கள்.","sw.c1":"வட்டத்தின் ஒவ்வொரு புள்ளியும் மையம் O இலிருந்து {a} cm தொலைவில் உள்ளது: அதுவே <b>ஆரம்</b>. O வழியாக இந்தப் பக்கத்திலிருந்து அந்தப் பக்கம் வரை உள்ளது <b>விட்டம்</b>: 2 × {a} = <b>{d} cm</b>.","sw.c0Try":"முயன்று பாருங்கள்: கவராயத்தை இன்னும் திறங்கள் (a ஐ உயர்த்துங்கள்). வட்டம் பெரிதாகிறது.","sw.r0o":"ஒரு நோட்டுப் புத்தகப் பக்கம் வரையுங்கள்: {a} cm × {b} cm செவ்வகம்.","sw.r0g":"{a} cm × {b} cm செவ்வகம் வரையுங்கள்.","sw.r1":"செங்கோண மூலைகளுக்கு (90°) மூலைமட்டத்தையும், சம நீளங்களைக் குறிக்கக் கவராயத்தையும் பயன்படுத்துங்கள்.","sw.r2":"இரண்டு <b>மூலைவிட்டங்களும்</b> (ஒரு மூலையிலிருந்து எதிர் மூலை வரை) சமம்: ஒவ்வொன்றும் சுமார் <b>{g} cm</b>, பக்கங்கள் {a}, {b} உள்ள செங்கோண முக்கோணத்தின் நீண்ட பக்கம்.","sw.r3":"தச்சர்கள் இரண்டு மூலைவிட்டங்களையும் அளந்து சட்டம் உண்மையான செவ்வகமா எனச் சோதிக்கிறார்கள்.","sw.r0Try":"முயன்று பாருங்கள்: a = b ஆக்குங்கள். அது சதுரமாகிறது.","sw.p0o":"வரைபடத்தில் A, B என்ற இரண்டு வீடுகளுக்கு இடையிலான தொலைவு {a} cm. இரண்டிலிருந்தும் சம தொலைவில் கிணறு எங்கே தோண்டலாம்?","sw.p0g":"AB ({a} cm) ஐச் செங்கோணத்தில் பாதியாக வெட்டும் கோட்டை வரையுங்கள்.","sw.p1":"கவராயத்தை AB இன் பாதியை விட அதிகமாகத் திறங்கள். A இலிருந்தும் B இலிருந்தும் மேலும் கீழும் வில்கள் வரையுங்கள். இரண்டு வெட்டுப் புள்ளிகளையும் இணையுங்கள்.","sw.p2":"அந்தக் கோடு <b>மையக்குத்துக்கோடு</b>: அது AB ஐ 90° இல் பாதியாக வெட்டுகிறது (ஒவ்வொரு பக்கமும் {h} cm). அதன் மேல் உள்ள ஒவ்வொரு புள்ளியும் A, B இரண்டிலிருந்தும் சம தொலைவில் உள்ளது.","sw.p0Try":"முயன்று பாருங்கள்: AB ஐ மாற்றுங்கள். கோடு எப்போதும் சரியாக நடுவில் கடக்கிறது.","sw.a0o":"ஒரு பட்டத்தின் மூக்கு உண்டாக்கும் கோணம் {t}° (பாகைகள்). நடுக் குச்சி அதைச் சரியாகப் பாதியாகப் பிரிக்க வேண்டும்.","sw.a0g":"{t}° கோணத்தை இரண்டு சமப் பாதிகளாகப் பிரியுங்கள்.","sw.a1":"மூலை O இலிருந்து இரண்டு கரங்களிலும் சம தொலைவுகளைக் குறியுங்கள். அந்தக் குறிகளிலிருந்து X இல் வெட்டிக்கொள்ளும் இரண்டு சம வில்கள் வரையுங்கள். O ஐ X உடன் இணையுங்கள்.","sw.a2":"OX என்பது <b>கோண இருசமவெட்டி</b>: {t}° ÷ 2 = ஒவ்வொரு பக்கமும் <b>{h}°</b>.","sw.a0Try":"முயன்று பாருங்கள்: கோணத்தை 90° ஆக்குங்கள். பாதியாக்கினால் 45° கிடைக்கிறது.","sw.l0o":"இரண்டாவது தண்டவாளம் முதலாவதுக்கு இணையாக, {b} cm தொலைவில் செல்ல வேண்டும்.","sw.l0g":"P வழியாக, கோடு l க்கு இணையாக, {b} cm தொலைவில் ஒரு கோடு வரையுங்கள்.","sw.l1":"<b>இணை</b>கோடுகள் ஒருபோதும் சந்திப்பதில்லை: அவை எப்போதும் ஒரே தொலைவில் இருக்கின்றன.","sw.l2":"P இலிருந்து l வரை ஏதாவது ஒரு சாய்வுக் கோடு வரையுங்கள். அது l உடன் உண்டாக்கும் {t}° கோணத்தைக் கவராயத்தால் P இல் நகலெடுங்கள். அதே நிலையில் உள்ள சம கோணங்கள் கோடுகளை <b>இணை</b>யாக்குகின்றன.","sw.l3":"எனவே புதிய கோடு எல்லா இடத்திலும் l இலிருந்து {b} cm தொலைவிலேயே இருக்கிறது.","sw.l0Try":"முயன்று பாருங்கள்: கோணத்தை மாற்றுங்கள். சாய்வுக் கோடு நகர்கிறது, ஆனால் புதிய கோடு இணையாகவே இருக்கிறது.","sw.s0o":"ஒரு கூரைச் சட்டம் பக்கங்கள் {a}, {b}, {c} cm உள்ள முக்கோணம்.","sw.s0g":"பக்கங்கள் {a}, {b}, {c} cm உள்ள முக்கோணம் வரையுங்கள்.","sw.s1":"AB = {a} cm வரையுங்கள். A இலிருந்து {b} cm வில்; B இலிருந்து {c} cm வில் வரையுங்கள். அவை வெட்டும் இடமே மூன்றாவது மூலை C.","sw.sOk":"ஒவ்வொரு பக்கமும் மற்ற இரண்டின் கூடுதலை விடக் குறைவு, எனவே வில்கள் சந்திக்கின்றன: சுற்றளவு (சுற்றியுள்ள தொலைவு) <b>{P} cm</b> உள்ள முக்கோணம்.","sw.sNo":"ஆனால் ஒரு பக்கம் மற்ற இரண்டின் கூடுதலை விடக் <b>குறைவு அல்ல</b>, எனவே வில்கள் ஒருபோதும் சந்திக்காது: <b>முக்கோணம் சாத்தியமில்லை</b>.","sw.s0Try":"முயன்று பாருங்கள்: c ஐ a + b ஐ விடப் பெரிதாக்குங்கள். வில்கள் வெட்டுவது நின்றுவிடும்.","sw.t0":"பக்கங்கள் {a} cm, {b} cm, அவற்றுக்கு இடையே கோணம் {t}° (பாகைகள்) உள்ள முக்கோணம் வரையுங்கள்.","sw.t1":"இரண்டு பக்கங்களும் அவற்றுக்கு <b>இடையிலான</b> கோணமும் சரியாக ஒரே முக்கோணத்தை நிர்ணயிக்கின்றன.","sw.t2":"AB = {a} cm வரையுங்கள். A இல் பாகைமானியால் {t}° அளவுங்கள். அந்தக் கரத்தில் AC = {b} cm குறித்து, B ஐ C உடன் இணையுங்கள்.","sw.t3":"மூன்றாவது பக்கம் BC சுமார் <b>{c} cm</b> வருகிறது.","sw.t0Try":"முயன்று பாருங்கள்: கோணத்தை இன்னும் திறங்கள். BC நீளமாகிறது.","sw.h0o":"தேனீக்கள் அறுங்கோணங்களைக் கட்டுகின்றன. ஆரம் {a} cm உள்ள வட்டத்தினுள் ஒன்றை வரையுங்கள்.","sw.h0g":"ஆரம் {a} cm உள்ள வட்டத்தில் ஒழுங்கு அறுங்கோணம் வரையுங்கள்.","sw.h1":"கவராயத்தை {a} cm இலேயே வைத்து, எந்தப் புள்ளியிலிருந்தும் வட்டத்தைச் சுற்றி அடியெடுங்கள்: அது <b>சரியாக 6 முறை</b> பொருந்துகிறது. குறிகளை இணையுங்கள்.","sw.h2":"ஒவ்வொரு பக்கமும் ஆரத்துக்குச் சமம், {a} cm, எனவே சுற்றியுள்ள தொலைவு 6 × {a} = <b>{P} cm</b>.","sw.h0Try":"முயன்று பாருங்கள்: ஒன்றுவிட்டு ஒரு குறியை இணையுங்கள். சமபக்க முக்கோணம் கிடைக்கிறது.","sw.o0o":"மூன்று கிராமங்கள் பக்கங்கள் {a}, {b}, {c} cm உள்ள முக்கோணத்தின் மூலைகளில் உள்ளன. மூன்றிலிருந்தும் சம தொலைவில் இருக்கக் கோபுரம் எங்கே அமைய வேண்டும்?","sw.o0g":"பக்கங்கள் {a}, {b}, {c} cm உள்ள முக்கோணத்தின் மூன்று மூலைகள் வழியாகவும் செல்லும் வட்டத்தைக் காணுங்கள்.","sw.oNo":"ஒரு பக்கம் மற்ற இரண்டின் கூடுதலை விடக் குறைவு அல்ல, எனவே <b>முக்கோணமே இல்லை</b>, அப்படிப்பட்ட வட்டமும் இல்லை.","sw.oNoTry":"முயன்று பாருங்கள்: நீளமான பக்கத்தை மற்ற இரண்டின் கூடுதலை விடக் குறைவாக்குங்கள்.","sw.o1":"இரண்டு பக்கங்களுக்கு <b>மையக்குத்துக்கோடுகள்</b> (ஒவ்வொரு பக்கத்தையும் 90° இல் பாதியாக வெட்டும் கோடுகள்) வரையுங்கள். அவை O இல் வெட்டிக்கொள்கின்றன.","sw.o2":"O மூன்று மூலைகளிலிருந்தும் சம தொலைவில் உள்ளது: சுமார் <b>{R} cm</b>. அந்த ஆரம் உள்ள வட்டம் ஒவ்வொரு மூலை வழியாகவும் செல்கிறது.","sw.o0Try":"முயன்று பாருங்கள்: அதைச் செங்கோண முக்கோணமாக்குங்கள். O நீளமான பக்கத்தின் நடுவுக்குச் செல்கிறது.","sw.g0":"ஒரு வட்டத்தின் ஆரம் {a} cm. ஒரு புள்ளி P மையம் O இலிருந்து {b} cm தொலைவில் உள்ளது. P இலிருந்து வட்டத்தை வெறுமனே தொடும் கோடுகளை (தொடுகோடுகள்) வரையுங்கள்.","sw.gNo":"P, O இலிருந்து {b} cm தொலைவில் உள்ளது, இது ஆரம் {a} cm ஐ விட அதிகம் அல்ல: அது வட்டத்தின் <b>மேலோ உள்ளேயோ</b> உள்ளது, எனவே P இலிருந்து தொடுகோடு வரைய முடியாது.","sw.gNoTry":"முயன்று பாருங்கள்: P ஐ இன்னும் வெளியே நகர்த்துங்கள் (b ஐ a ஐ விடப் பெரிதாக).","sw.g1":"<b>தொடுகோடு</b> வட்டத்தை ஒரு புள்ளி T இல், ஆரம் OT க்குச் செங்கோணத்தில் (90°) தொடுகிறது.","sw.g2":"OP ஐப் பாதியாக்கி அதன் நடுப்புள்ளி M ஐக் காணுங்கள். M ஐ மையமாகக் கொண்டு O, P வழியாகச் செல்லும் வட்டம் முதல் வட்டத்தை இரண்டு தொடு புள்ளிகளில் வெட்டுகிறது.","sw.g3":"ஒவ்வொரு தொடுகோடும் √({b}² − {a}²) ≈ <b>{L} cm</b> (√ என்றால் வர்க்கமூலம்; ² என்றால் அதனாலேயே பெருக்குவது).","sw.g0Try":"முயன்று பாருங்கள்: P ஐ வட்டத்துக்கு அருகில் நகர்த்துங்கள். தொடுகோடுகள் குறுகுகின்றன.",
  "m9":"வெளிப்புள்ளியிலிருந்து தொடுகோடுகள்",
  "tg.s1":"O ஐ வெளிப்புள்ளி P உடன் இணைக்க: OP = {b} cm",
  "tg.s2":"இரண்டு சோடி வில்களால் OP ஐ இருசமக்கூறிடுக: நடுப்புள்ளி M",
  "tg.s3":"M மையம், O, P வழியே வட்டம் (விட்டம் OP)",
  "tg.s4":"இது வட்டத்தை T₁, T₂ இல் வெட்டுகிறது: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P வெளியே இல்லை, வட்டங்கள் வெட்டவில்லை",
  "tg.s5":"PT₁, PT₂ ஐ இணைக்க: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"தொடுகோடு இல்லை: P ஐ O இலிருந்து {a} cm க்கு மேல் வைக்கவும்",
  "tg.t1":"ஆரம் r = {a} cm உள்ள வட்டம், OP = {b} cm உள்ள புள்ளி P. ஒவ்வொரு தொடுகோட்டின் நீளம் PT = √({b}² − {a}²) = {L} cm.",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P வட்டத்தின் மீது அல்லது உள்ளே உள்ளது, எனவே P இலிருந்து தொடுகோடு வரைய முடியாது (வட்டத்தின் மீதுள்ள புள்ளிக்குச் சரியாக ஒரு தொடுகோடு உண்டு).",
  "tg.t2":"ஏன் வேலை செய்கிறது: T, OP ஐ விட்டமாகக் கொண்ட வட்டத்தில் உள்ளது, எனவே ∠O⁠T⁠P = 90° (அரைவட்டத்திலுள்ள கோணம்). ஆரத்தின் முனையில் அதற்குச் செங்குத்தான கோடு தொடுகோடு ஆகும்.",
  "tg.t3":"வெளிப்புள்ளியிலிருந்து வரையப்படும் இரண்டு தொடுகோடுகளும் சமம் (PT₁ = PT₂); OP அவற்றுக்கு இடையிலான கோணத்தை இருசமக்கூறிடுகிறது.",
  "tg.t4":"பயன்கள்: ஒரு புள்ளியிலிருந்து கப்பி அல்லது சக்கரத்தின் மீது செல்லும் பட்டை அல்லது கயிறு தொடுகோட்டின் வழியே செல்கிறது; சுற்றுவட்டச் சந்திப்பைத் தொட்டுச் செல்லும் சாலை.",
  "tg.q1":"பலகையில்: ஆரம் {a} cm உள்ள வட்டம், OP = {b} cm உள்ள புள்ளி P. P இலிருந்து தொடுகோடுகளை வரைந்து அவற்றின் நீளத்தைக் கண்டுபிடிக்கவும்.",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"தொடுகோடு இல்லை: P வட்டத்துக்கு வெளியே இல்லை",
  "tg.q2":"வட்டத்தின் மையத்திலிருந்து {d} cm தொலைவிலுள்ள புள்ளியிலிருந்து வரைந்த தொடுகோட்டின் நீளம் {t} cm. ஆரத்தைக் கண்டுபிடிக்கவும்.",
  "tg.s2b":"∠O⁠T⁠P = 90°, எனவே OT² + PT² = OP²",
  "g1":"வெளிப்புள்ளி P இலிருந்து மையம் O உள்ள வட்டத்துக்குத் தொடுகோடுகள்: OP ஐ இணைத்து இருசமவெட்டி நடுப்புள்ளி M பெறுக; M ஐ மையமாகக் கொண்டு O, P வழியே வட்டம் வரைக. அது வட்டத்தை T₁, T₂ இல் வெட்டுகிறது; PT₁, PT₂ தொடுகோடுகள், ஏனெனில் அரைவட்டத்தில் அமையும் கோணம் ∠T = 90°. இரண்டின் நீளமும் √(OP² − r²).","qg":"ஒரு வட்டத்தின் ஆரம் {r} cm; P அதன் மையம் O இலிருந்து {d} cm தொலைவில் உள்ளது. P இலிருந்து தொடுகோடுகளை வரைந்து அவற்றின் நீளம் காண்க.","sg1":"OP ஐ இருசமவெட்டி OP ஐ விட்டமாகக் கொண்ட வட்டம் வரைக: அது வட்டத்தை T இல் சந்திக்கிறது, அங்கு ∠T = 90°",
  "name":"அளவுகோல், கவராயம் கொண்டு வரைதல்",
  "fsub":"வட்டங்கள், செவ்வகம், சதுரம், மையக்குத்துக்கோடு, கோண இருசமவெட்டி, இணைகோடுகள், முக்கோணங்கள் (ப.ப.ப., ப.கோ.ப.), வட்டத்தினுள் அறுங்கோணம், சுற்றுவட்டம்",
  "idea":"கவராயம் ஒரு தொலைவை நிலையாக வைக்கிறது; எனவே ஒவ்வொரு வில்லும் சம தொலைவிலுள்ள புள்ளிகளின் தொகுப்பு. வெட்டும் விற்கள் இரு புள்ளிகளிலிருந்து சம தொலைவிலுள்ள புள்ளிகளைக் கண்டுபிடிக்கின்றன: எல்லா வரைதல்களும் இப்படியே.",
  "p.a":"நீளம் a (ஆரம், AB)","p.b":"நீளம் b","p.c":"நீளம் c","p.th":"கோணம்","p.m":"வரைதல்",
  "ex.bangle":"💍 வளையல் (வட்டம்)","ex.notebook":"📒 நோட்டுப் பக்கம் (செவ்வகம்)","ex.well":"🏡 இரு வீடுகளுக்கு இடையே கிணறு (மையக்குத்துக்கோடு)","ex.kite":"🪁 பட்டம் (கோண இருசமவெட்டி)",
  "ex.rail":"🚆 ரயில் தண்டவாளம் (இணைகோடு)","ex.roof":"🏠 கூரைச் சட்டம் (முக்கோணம்)","ex.honeycomb":"🐝 தேன்கூடு (அறுங்கோணம்)","ex.tower":"📡 மூன்று கிராமங்களுக்குக் கோபுரம் (சுற்றுவட்டம்)",
  "m0":"வட்டம்","m1":"செவ்வகமும் அதன் மூலைவிட்டங்களும்","m2":"மையக்குத்துக்கோடு","m3":"கோண இருசமவெட்டி","m4":"புள்ளி வழியே இணைகோடு","m5":"மூன்று பக்கங்களில் முக்கோணம்","m6":"இரு பக்கங்களும் கோணமும் கொண்டு முக்கோணம்","m7":"வட்டத்தினுள் அறுங்கோணம்","m8":"முக்கோணத்தின் சுற்றுவட்டம்",
  "v.mode":"வரைதல்","v.r":"ஆரம்","v.d":"விட்டம்","v.dist":"கோடுகளுக்கு இடையே தொலைவு","v.copy":"நகலெடுத்த கோணம்","v.ok":"முக்கோணம் சாத்தியமா?","v.side":"பக்கம்","v.per":"சுற்றளவு","yes":"ஆம்","no":"இல்லை",
  "ci.s1":"அளவுகோலில் கவராயத்தை {a} cm விரிக்கவும்","ci.s2":"முனையை O வில் ஊன்றி பென்சிலை முழுவதும் சுழற்றவும்","ci.s3":"ஆரம் {a} cm, விட்டம் {d} cm",
  "re.s1":"AB = {a} cm வரைக","re.s2":"A, B இல் 90° அமைக்கவும்","re.s3":"AD = BC = {b} cm குறித்து DC ஐ இணைக்கவும்","re.s4":"மூலைவிட்டங்கள் AC = BD ≈ {dg} cm, நடுப்புள்ளிகளில் வெட்டிக்கொள்கின்றன",
  "pb.s1":"AB = {a} cm வரைக","pb.s2":"கவராயத்தை AB இன் பாதிக்கு மேல் விரித்து A இலிருந்து மேலும் கீழும் விற்கள் வரைக","pb.s3":"அதே அளவில் B இலிருந்து விற்கள் வரைக; அவை P, Q இல் வெட்டும்","pb.s4":"PQ ஐ இணைக்க: அது AB ஐ M இல் வெட்டும், AM = MB = {h} cm, 90° இல்",
  "ab.s1":"O ஐ மையமாகக் கொண்டு இரு புயங்களையும் P, Q இல் வெட்டும் வில் வரைக","ab.s2":"P, Q இலிருந்து சம விற்கள் வரைக; அவை X இல் வெட்டும்","ab.s3":"OX ஐ இணைக்க: ஒவ்வொரு பாதியும் {ht}°",
  "pa.s1":"P வழியே l ஐ T இல் வெட்டும் கோடு வரைக","pa.s2":"சம விற்களால் T இலுள்ள {t}° கோணத்தை P இல் நகலெடுக்கவும்","pa.s3":"P வழியே புதிய கோடு l க்கு இணை, {b} cm தொலைவில்",
  "ss.s1":"AB = {a} cm வரைக","ss.s2":"A இலிருந்து {b} cm, B இலிருந்து {c} cm ஆரமுள்ள விற்கள் வரைக","ss.s3":"விற்கள் C இல் சந்திக்கின்றன: AC, BC ஐ இணைக்கவும்","ss.s3x":"விற்கள் சந்திக்கவில்லை: முக்கோணம் இல்லை",
  "sa.s1":"AB = {a} cm வரைக","sa.s2":"A இல் {t}° கோணம் அமைக்கவும்","sa.s3":"புதிய புயத்தில் AC = {b} cm குறிக்கவும்","sa.s4":"BC ஐ இணைக்க ≈ {c3} cm",
  "hx.s1":"{a} cm ஆரமுள்ள வட்டம் வரைக","hx.s2":"அதே அளவில் வட்டத்தைச் சுற்றி அடி வைக்கவும்: சரியாக 6 குறிகள்","hx.s3":"குறிகளை இணைக்க: {a} cm பக்கமுள்ள ஒழுங்கு அறுங்கோணம்","hx.s4":"ஒன்றுவிட்டு ஒன்றை இணைக்க: சமபக்க முக்கோணம்",
  "cc.s1":"{a}, {b}, {c} cm பக்கங்களுள்ள முக்கோணம் வரைக","cc.s2":"இரு பக்கங்களின் மையக்குத்துக்கோடுகளை வரைக","cc.s3":"அவை O இல் சந்திக்கின்றன; O மையமுள்ள வட்டம் A, B, C வழியே செல்கிறது: R ≈ {R} cm",
  "ci.t1":"கவராயம் {a} cm விரிந்துள்ளது; எனவே வட்டத்தின் ஒவ்வொரு புள்ளியும் O விலிருந்து {a} cm, விட்டம் {d} cm.",
  "ci.t2":"மையத்திலிருந்து சம தொலைவிலுள்ள (ஆரம்) எல்லாப் புள்ளிகளும் சேர்ந்தது வட்டம்; விட்டம் ஆரத்தின் இருமடங்கு.",
  "ci.t3":"கேளுங்கள்: ஒரு வட்டத்திற்கு எத்தனை ஆரங்கள்? (எத்தனை வேண்டுமானாலும், எல்லாம் சமம்.)",
  "ci.t4":"வளையல்கள், சக்கரங்கள், கடிகார முகப்புகள் வட்டங்கள்; முளையில் கட்டிய கயிறு மைதானத்தில் வட்டம் வரையும்.",
  "re.t1":"{a} cm × {b} cm செவ்வகம்: இரு மூலைவிட்டங்களும் ≈ {dg} cm.",
  "re.t2":"செவ்வகத்தில் மூலைவிட்டங்கள் சமம், ஒன்றையொன்று இருசமக்கூறிடும்; சதுரத்தில் அவை 90° இலும் சந்திக்கும்.",
  "re.t3":"கேளுங்கள்: மூலைவிட்டங்கள் சமமாகி ஒன்றையொன்று இருசமக்கூறிட்டால் அந்த வடிவம் என்ன? (செவ்வகம்.)",
  "re.t4":"தச்சர்கள் இரு மூலைவிட்டங்களையும் அளந்து கதவுச் சட்டம் சரியான செவ்வகமா எனச் சோதிக்கின்றனர்.",
  "pb.t1":"AB = {a} cm: இருசமவெட்டி AB ஐ M இல் சந்திக்கிறது, AM = MB = {h} cm, 90° இல்.",
  "pb.t2":"P, Q இரண்டும் A, B இலிருந்து சம தொலைவில் உள்ளன; எனவே PQ கோட்டின் ஒவ்வொரு புள்ளியும் A, B இலிருந்து சம தொலைவு.",
  "pb.t3":"கேளுங்கள்: விரிப்பு AB இன் பாதிக்கு மேல் ஏன் இருக்க வேண்டும்? (இல்லையேல் விற்கள் சந்திக்காது.)",
  "pb.t4":"கிராமத் திட்டம்: மையக்குத்துக்கோட்டில் உள்ள கிணறு இரு வீடுகளிலிருந்தும் சம தொலைவு.",
  "ab.t1":"∠A⁠O⁠B = {t}°: இருசமவெட்டி OX இரண்டு {ht}° கோணங்களை உருவாக்குகிறது.",
  "ab.t2":"OP = OQ, PX = QX; எனவே முக்கோணங்கள் O⁠P⁠X, O⁠Q⁠X சர்வசமம் (ப.ப.ப.), O இலுள்ள இரு கோணங்களும் சமம்.",
  "ab.t3":"கேளுங்கள்: நேர்கோணத்தை (180°) இருசமக்கூறிட்டால் என்ன கிடைக்கும்? (செங்கோணம்: இப்படித்தான் 90°, பிறகு 45° அமைக்கிறோம்.)",
  "ab.t4":"பட்டத்தின் நடுக்குச்சி அதன் முனைக் கோணத்தின் இருசமவெட்டியில் இருக்கும்.",
  "pa.t1":"P இல் {t}° கோணத்தை நகலெடுத்தால் P வழியே l க்கு இணையான கோடு கிடைக்கும், எங்கும் {b} cm தொலைவில்.",
  "pa.t2":"ஒத்த கோணங்கள் சமமானால் இரு கோடுகளும் ஒருபோதும் சந்திக்காது: அவை இணைகோடுகள்.",
  "pa.t3":"கேளுங்கள்: P இல் கோணம் {t}° ஆக இல்லையென்றால் என்ன ஆகும்? (கோடுகள் எங்காவது சந்திக்கும்: இணை அல்ல.)",
  "pa.t4":"ரயில் தண்டவாளங்களும் நோட்டுக் கோடுகளும் இணைகோடுகள்; அளவுகோலில் நகரும் மூலமட்டம் அவற்றை விரைவாக வரையும்.",
  "ss.t1":"பக்கங்கள் {a}, {b}, {c} cm: ஒவ்வொரு பக்கமும் மற்ற இரண்டின் கூடுதலைவிடக் குறைவு; எனவே விற்கள் சந்திக்கின்றன, முக்கோணம் உண்டு.",
  "ss.t1x":"பக்கங்கள் {a}, {b}, {c} cm: ஒரு பக்கம் மற்ற இரண்டின் கூடுதலைவிடக் குறைவாக இல்லை; எனவே விற்கள் ஒருபோதும் சந்திக்காது. முக்கோணம் இல்லை!",
  "ss.t2":"மூன்று பக்கங்கள் முக்கோணத்தை நிர்ணயிக்கின்றன: அதே மூன்று பக்கங்களுள்ள எந்த இரு முக்கோணங்களும் சர்வசமம் (ப.ப.ப.).",
  "ss.t3":"கேளுங்கள்: 3, 4, 8 cm பக்கங்களால் முக்கோணம் அமைக்க முடியுமா? (இல்லை: 3 + 4 < 8.)",
  "ss.t4":"கூரைச் சட்டங்களும் பாலங்களும் முக்கோணங்களைப் பயன்படுத்துகின்றன, ஏனெனில் நிலையான மூன்று பக்கங்கள் வடிவம் மாறாது.",
  "sa.t1":"பக்கங்கள் {a} cm, {b} cm, இடையே {t}°: மூன்றாம் பக்கம் ≈ {c3} cm.",
  "sa.t2":"இரு பக்கங்களும் இடைப்பட்ட கோணமும் (ப.கோ.ப.) ஒரு முக்கோணத்தை நிர்ணயிக்கும்; இரு கோணங்களும் இடைப்பட்ட பக்கமும் (கோ.ப.கோ.) கூட.",
  "sa.t3":"கேளுங்கள்: இரு பக்கங்களும் இடைப்படாத ஒரு கோணமும் கொடுத்தால் எப்போதும் ஒரே முக்கோணமா? (இல்லை: சில நேரம் இரண்டு.)",
  "sa.t4":"தோட்டக் கதவின் சாய்வுப் பட்டை முக்கோணங்களை உருவாக்குவதால் கதவு வடிவம் கெடாது.",
  "hx.t1":"ஆரம் {a} cm: அதே விரிப்பு வட்டத்தைச் சுற்றி சரியாக 6 அடிகள் வைக்கிறது; {a} cm பக்கமுள்ள ஒழுங்கு அறுங்கோணம் (சுற்றளவு {p} cm).",
  "hx.t2":"மையமும் அடுத்தடுத்த இரு குறிகளும் சமபக்க முக்கோணம் ஆவதால் ஒவ்வொரு பக்கமும் ஆரத்திற்குச் சமம்.",
  "hx.t3":"கேளுங்கள்: ஒரே வட்டத்தில் சமபக்க முக்கோணமும் சதுரமும் எப்படி? (ஒன்றுவிட்டு ஒரு குறி; இரு செங்குத்து விட்டங்கள்.)",
  "hx.t4":"தேன்கூடுகள், நட்டு போல்ட்டுகள், தரை ஓடுகள் ஒழுங்கு அறுங்கோணங்கள்.",
  "cc.t1":"முக்கோணம் {a}, {b}, {c} cm: மையக்குத்துக்கோடுகள் O இல் சந்திக்கின்றன, மூன்று உச்சிகளிலிருந்தும் R ≈ {R} cm.",
  "cc.t1x":"{a}, {b}, {c} cm பக்கங்களால் முக்கோணம் அமையாது; எனவே சுற்றுவட்டம் இல்லை.",
  "cc.t2":"O ஒவ்வொரு மையக்குத்துக்கோட்டிலும் உள்ளது; எனவே மூன்று உச்சிகளிலிருந்தும் சம தொலைவு: சுற்றுவட்ட மையம். கோண இருசமவெட்டிகள் உள்வட்ட மையத்தில் சந்திக்கின்றன.",
  "cc.t3":"கேளுங்கள்: செங்கோண முக்கோணத்தின் சுற்றுவட்ட மையம் எங்கே? (கர்ணத்தின் நடுப்புள்ளியில்.)",
  "cc.t4":"மூன்று கிராமங்களிலிருந்தும் சம தொலைவில் கைபேசிக் கோபுரம் அல்லது நீர்த்தொட்டி சுற்றுவட்ட மையத்தில் அமைகிறது.",
  "ci.q1":"பலகையில்: கவராயத்தால் {a} cm ஆரமுள்ள வட்டம் வரைக. அதன் விட்டம் என்ன?","ci.a1":"{d} cm",
  "ci.q2":"ஒரு வளையலின் விட்டம் {d} cm. கவராயத்தை எவ்வளவு விரிக்க வேண்டும்?","ci.s2b":"ஆரம் = விட்டம் ÷ 2",
  "re.q1":"பலகையில்: {a} cm × {b} cm செவ்வகம் வரைக. மூலைவிட்டங்களின் நீளம் என்ன?","re.a1":"ஒவ்வொன்றும் ≈ {dg} cm, நடுப்புள்ளிகளில் வெட்டும்",
  "re.q2":"ஒரு சதுரத்தின் பக்கம் {s} cm. ஒவ்வொரு மூலைவிட்டமும் எவ்வளவு நீளம்?",
  "pb.q1":"பலகையில்: AB = {a} cm க்கு மையக்குத்துக்கோடு வரைக. AM எவ்வளவு, கோணம் என்ன?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm. A, B இலிருந்து {r} cm ஆர விற்கள் P இல் வெட்டுகின்றன. நடுப்புள்ளி M இலிருந்து P எவ்வளவு தொலைவு?",
  "ab.q1":"பலகையில்: {t}° கோணத்தை இருசமக்கூறிடுக. ஒவ்வொரு பகுதியும் எவ்வளவு?","ab.a1":"{ht}°",
  "ab.q2":"{t}° கோணத்தை இருசமக்கூறிட்டு, ஒரு பாதியை மீண்டும் இருசமக்கூறிட்டனர். மிகச் சிறிய கோணம் எவ்வளவு?",
  "pa.q1":"பலகையில்: கோடு l இலிருந்து {b} cm தொலைவிலுள்ள P வழியே {t}° கோணத்தை நகலெடுத்து இணைகோடு வரைக. எந்தக் கோணத்தை நகலெடுப்பீர்கள், கோடுகளுக்கு இடையே தொலைவு என்ன?","pa.a1":"{t}° (ஒத்த கோணங்கள்); {b} cm",
  "pa.q2":"ஒரு குறுக்குவெட்டி l ஐ {t}° இல் வெட்டுகிறது. இணைகோட்டில் அதே பக்க உட்கோணம் எவ்வளவு?","pa.s2b":"ஒரே பக்க உட்கோணங்களின் கூடுதல் 180°",
  "ss.q1":"பலகையில்: {a}, {b}, {c} cm பக்கங்களால் முக்கோணம் வரைய முடியுமா? முடியுமெனில் சுற்றளவு என்ன?","ss.a1":"ஆம்; சுற்றளவு {per} cm","ss.a1x":"இல்லை: விற்கள் சந்திக்காது",
  "ss.q2":"கவராயத்தால் {s} cm பக்கமுள்ள சமபக்க முக்கோணம் வரைக. ஒவ்வொரு கோணமும் எவ்வளவு?","ss.s2b":"இரு முனைகளிலிருந்தும் அதே {s} cm விரிப்பு: எல்லாப் பக்கங்களும் சமம், எல்லாக் கோணங்களும் சமம்",
  "sa.q1":"பலகையில்: {a} cm, {b} cm பக்கங்களும் இடையே {t}° உம் உள்ள முக்கோணம் வரைக. மூன்றாம் பக்கம் எவ்வளவு?","sa.a1":"≈ {c3} cm",
  "sa.q2":"ஒரு முக்கோணத்தின் {L} cm அடிப்பக்க முனைகளில் {p}°, {q}° கோணங்கள் (கோ.ப.கோ.). மூன்றாம் கோணம் எவ்வளவு?","sa.s2b":"முக்கோணக் கோணங்களின் கூடுதல் 180°",
  "hx.q1":"பலகையில்: {a} cm ஆர வட்டத்தினுள் ஒழுங்கு அறுங்கோணம் வரைக. பக்கமும் சுற்றளவும் என்ன?","hx.a1":"பக்கம் {a} cm; சுற்றளவு {p} cm",
  "hx.q2":"{r} cm ஆர வட்டத்தில் ஒன்றுவிட்டு ஒரு குறியை இணைத்து சமபக்க முக்கோணம். ஒவ்வொரு பக்கமும் ஏறத்தாழ எவ்வளவு?","hx.s2b":"பக்கம் = ஆரம் × √3 ≈ ஆரம் × 1.732",
  "cc.q1":"பலகையில்: {a}, {b}, {c} cm பக்கங்களுள்ள முக்கோணத்தின் உச்சிகளிலிருந்து சம தொலைவிலுள்ள புள்ளியைக் காண்க. ஒவ்வோர் உச்சியிலிருந்தும் எவ்வளவு தொலைவு?","cc.a1":"சுற்றுவட்ட மையம் O; R ≈ {R} cm","cc.a1x":"முக்கோணம் இல்லை, எனவே அத்தகைய வட்டம் இல்லை",
  "cc.q2":"ஒரு செங்கோண முக்கோணத்தின் செங்குத்துப் பக்கங்கள் {p} cm, {q} cm. சுற்றுவட்ட மையம் எங்கே, R என்ன?","cc.s2b":"சுற்றுவட்ட மையம் கர்ணத்தின் நடுப்புள்ளி: R = {h} ÷ 2 = {R} cm",
  "q3":"{p} cm, {q} cm, {r} cm பக்கங்களால் முக்கோணம் அமையுமா?","q3s":"சரிபார்: சிறிய இரு பக்கங்களின் கூடுதல் பெரியதைவிட அதிகமா?",
  "q4":"P, AB இன் மையக்குத்துக்கோட்டில் உள்ளது, PA = {k} cm. PB எவ்வளவு, ஏன்?","q4s":"மையக்குத்துக்கோட்டின் ஒவ்வொரு புள்ளியும் A, B இலிருந்து சம தொலைவு",
  "c.nomeet":"விற்கள் சந்திக்கவில்லை: முக்கோணம் இல்லை","c.notri":"இந்தப் பக்கங்களால் முக்கோணம் இல்லை"
 },
 kn:{
  "sw.cmp":"<b>ಕೈವಾರ</b> ಒಂದು ದೂರವನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಎಳೆಯುವ ಪ್ರತಿ ಕಂಸವೂ ಅದರ ಮೊನೆಯಿಂದ <b>ಸಮಾನ ದೂರದ</b> ಬಿಂದುಗಳಿಂದ ಆಗಿದೆ.","sw.c0o":"ಒಂದು ಬಳೆ ಎಳೆಯಿರಿ: ಕೈವಾರವನ್ನು {a} cm ತೆರೆದು ಒಂದು ವೃತ್ತ.","sw.c0g":"ತ್ರಿಜ್ಯ {a} cm ಇರುವ ವೃತ್ತ ಎಳೆಯಿರಿ.","sw.c1":"ವೃತ್ತದ ಪ್ರತಿ ಬಿಂದುವೂ ಕೇಂದ್ರ O ಯಿಂದ {a} cm ದೂರದಲ್ಲಿದೆ: ಅದೇ <b>ತ್ರಿಜ್ಯ</b>. O ಮೂಲಕ ಈ ಕಡೆಯಿಂದ ಆ ಕಡೆಗೆ ಇರುವುದು <b>ವ್ಯಾಸ</b>: 2 × {a} = <b>{d} cm</b>.","sw.c0Try":"ಪ್ರಯತ್ನಿಸಿ: ಕೈವಾರವನ್ನು ಇನ್ನಷ್ಟು ತೆರೆಯಿರಿ (a ಏರಿಸಿ). ವೃತ್ತ ದೊಡ್ಡದಾಗುತ್ತದೆ.","sw.r0o":"ಒಂದು ನೋಟ್‌ಬುಕ್ ಪುಟ ಎಳೆಯಿರಿ: {a} cm × {b} cm ಆಯತ.","sw.r0g":"{a} cm × {b} cm ಆಯತ ಎಳೆಯಿರಿ.","sw.r1":"ಲಂಬ ಮೂಲೆಗಳಿಗೆ (90°) ಮೂಲೆಮಟ್ಟ ಮತ್ತು ಸಮ ಉದ್ದಗಳನ್ನು ಗುರುತಿಸಲು ಕೈವಾರ ಬಳಸಿ.","sw.r2":"ಎರಡು <b>ಕರ್ಣಗಳು</b> (ಒಂದು ಮೂಲೆಯಿಂದ ಎದುರಿನ ಮೂಲೆಗೆ) ಸಮ: ಪ್ರತಿಯೊಂದೂ ಸುಮಾರು <b>{g} cm</b>, ಬಾಹುಗಳು {a} ಮತ್ತು {b} ಇರುವ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು.","sw.r3":"ಬಡಗಿಗಳು ಎರಡೂ ಕರ್ಣಗಳನ್ನು ಅಳೆದು ಚೌಕಟ್ಟು ನಿಜವಾದ ಆಯತವೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.","sw.r0Try":"ಪ್ರಯತ್ನಿಸಿ: a = b ಮಾಡಿ. ಅದು ಚೌಕವಾಗುತ್ತದೆ.","sw.p0o":"ನಕ್ಷೆಯಲ್ಲಿ A ಮತ್ತು B ಎಂಬ ಎರಡು ಮನೆಗಳ ನಡುವಿನ ದೂರ {a} cm. ಎರಡರಿಂದಲೂ ಸಮಾನ ದೂರದಲ್ಲಿ ಬಾವಿ ಎಲ್ಲಿ ತೋಡಬಹುದು?","sw.p0g":"AB ({a} cm) ಯನ್ನು ಲಂಬಕೋನದಲ್ಲಿ ಅರ್ಧ ಮಾಡುವ ರೇಖೆ ಎಳೆಯಿರಿ.","sw.p1":"ಕೈವಾರವನ್ನು AB ಯ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆರೆಯಿರಿ. A ಮತ್ತು B ಯಿಂದ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಕಂಸಗಳನ್ನು ಎಳೆಯಿರಿ. ಎರಡು ಛೇದನ ಬಿಂದುಗಳನ್ನು ಜೋಡಿಸಿ.","sw.p2":"ಆ ರೇಖೆ <b>ಲಂಬಾರ್ಧಕ</b>: ಅದು AB ಯನ್ನು 90° ನಲ್ಲಿ ಅರ್ಧ ಮಾಡುತ್ತದೆ (ಪ್ರತಿ ಕಡೆ {h} cm). ಅದರ ಮೇಲಿನ ಪ್ರತಿ ಬಿಂದುವೂ A ಮತ್ತು B ಯಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿದೆ.","sw.p0Try":"ಪ್ರಯತ್ನಿಸಿ: AB ಬದಲಿಸಿ. ರೇಖೆ ಯಾವಾಗಲೂ ಸರಿಯಾಗಿ ಮಧ್ಯದಲ್ಲೇ ದಾಟುತ್ತದೆ.","sw.a0o":"ಗಾಳಿಪಟದ ಮೂಗು ಮಾಡುವ ಕೋನ {t}° (ಡಿಗ್ರಿ). ಮಧ್ಯದ ಕಡ್ಡಿ ಅದನ್ನು ಸರಿಯಾಗಿ ಅರ್ಧ ಮಾಡಬೇಕು.","sw.a0g":"{t}° ಕೋನವನ್ನು ಎರಡು ಸಮ ಅರ್ಧಗಳಾಗಿ ವಿಭಜಿಸಿ.","sw.a1":"ಮೂಲೆ O ಯಿಂದ ಎರಡೂ ಬಾಹುಗಳ ಮೇಲೆ ಸಮ ದೂರ ಗುರುತಿಸಿ. ಆ ಗುರುತುಗಳಿಂದ X ನಲ್ಲಿ ಛೇದಿಸುವ ಎರಡು ಸಮ ಕಂಸಗಳನ್ನು ಎಳೆಯಿರಿ. O ಅನ್ನು X ಗೆ ಜೋಡಿಸಿ.","sw.a2":"OX ಎಂಬುದು <b>ಕೋನಾರ್ಧಕ</b>: {t}° ÷ 2 = ಪ್ರತಿ ಕಡೆ <b>{h}°</b>.","sw.a0Try":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನವನ್ನು 90° ಮಾಡಿ. ಅರ್ಧ ಮಾಡಿದರೆ 45° ಸಿಗುತ್ತದೆ.","sw.l0o":"ಎರಡನೇ ಹಳಿ ಮೊದಲನೆಯದಕ್ಕೆ ಸಮಾಂತರವಾಗಿ, {b} cm ದೂರದಲ್ಲಿ ಹೋಗಬೇಕು.","sw.l0g":"P ಮೂಲಕ, ರೇಖೆ l ಗೆ ಸಮಾಂತರವಾಗಿ, {b} cm ದೂರದಲ್ಲಿ ಒಂದು ರೇಖೆ ಎಳೆಯಿರಿ.","sw.l1":"<b>ಸಮಾಂತರ</b> ರೇಖೆಗಳು ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ: ಅವು ಯಾವಾಗಲೂ ಒಂದೇ ದೂರದಲ್ಲಿರುತ್ತವೆ.","sw.l2":"P ಯಿಂದ l ವರೆಗೆ ಯಾವುದಾದರೂ ಓರೆ ರೇಖೆ ಎಳೆಯಿರಿ. ಅದು l ಜೊತೆ ಮಾಡುವ {t}° ಕೋನವನ್ನು ಕೈವಾರದಿಂದ P ಯಲ್ಲಿ ನಕಲು ಮಾಡಿ. ಅದೇ ಸ್ಥಾನದಲ್ಲಿರುವ ಸಮ ಕೋನಗಳು ರೇಖೆಗಳನ್ನು <b>ಸಮಾಂತರ</b> ಮಾಡುತ್ತವೆ.","sw.l3":"ಆದ್ದರಿಂದ ಹೊಸ ರೇಖೆ ಎಲ್ಲ ಕಡೆಯೂ l ನಿಂದ {b} cm ದೂರದಲ್ಲೇ ಇರುತ್ತದೆ.","sw.l0Try":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನ ಬದಲಿಸಿ. ಓರೆ ರೇಖೆ ಚಲಿಸುತ್ತದೆ, ಆದರೆ ಹೊಸ ರೇಖೆ ಸಮಾಂತರವಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.s0o":"ಚಾವಣಿಯ ಚೌಕಟ್ಟು ಬಾಹುಗಳು {a}, {b} ಮತ್ತು {c} cm ಇರುವ ತ್ರಿಭುಜ.","sw.s0g":"ಬಾಹುಗಳು {a}, {b} ಮತ್ತು {c} cm ಇರುವ ತ್ರಿಭುಜ ಎಳೆಯಿರಿ.","sw.s1":"AB = {a} cm ಎಳೆಯಿರಿ. A ಯಿಂದ {b} cm ಕಂಸ; B ಯಿಂದ {c} cm ಕಂಸ ಎಳೆಯಿರಿ. ಅವು ಛೇದಿಸುವಲ್ಲೇ ಮೂರನೇ ಮೂಲೆ C.","sw.sOk":"ಪ್ರತಿ ಬಾಹುವೂ ಉಳಿದ ಎರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಕಂಸಗಳು ಸಂಧಿಸುತ್ತವೆ: ಸುತ್ತಳತೆ (ಸುತ್ತಲಿನ ದೂರ) <b>{P} cm</b> ಇರುವ ತ್ರಿಭುಜ.","sw.sNo":"ಆದರೆ ಒಂದು ಬಾಹು ಉಳಿದ ಎರಡರ ಮೊತ್ತಕ್ಕಿಂತ <b>ಚಿಕ್ಕದಲ್ಲ</b>, ಆದ್ದರಿಂದ ಕಂಸಗಳು ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ: <b>ತ್ರಿಭುಜ ಸಾಧ್ಯವಿಲ್ಲ</b>.","sw.s0Try":"ಪ್ರಯತ್ನಿಸಿ: c ಅನ್ನು a + b ಗಿಂತ ದೊಡ್ಡದು ಮಾಡಿ. ಕಂಸಗಳು ಛೇದಿಸುವುದು ನಿಲ್ಲುತ್ತದೆ.","sw.t0":"ಬಾಹುಗಳು {a} cm ಮತ್ತು {b} cm, ಅವುಗಳ ನಡುವಿನ ಕೋನ {t}° (ಡಿಗ್ರಿ) ಇರುವ ತ್ರಿಭುಜ ಎಳೆಯಿರಿ.","sw.t1":"ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ಅವುಗಳ <b>ನಡುವಿನ</b> ಕೋನ ಸರಿಯಾಗಿ ಒಂದೇ ತ್ರಿಭುಜವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ.","sw.t2":"AB = {a} cm ಎಳೆಯಿರಿ. A ಯಲ್ಲಿ ಕೋನಮಾಪಕದಿಂದ {t}° ಅಳೆಯಿರಿ. ಆ ಬಾಹುವಿನ ಮೇಲೆ AC = {b} cm ಗುರುತಿಸಿ, ನಂತರ B ಅನ್ನು C ಗೆ ಜೋಡಿಸಿ.","sw.t3":"ಮೂರನೇ ಬಾಹು BC ಸುಮಾರು <b>{c} cm</b> ಬರುತ್ತದೆ.","sw.t0Try":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನವನ್ನು ಇನ್ನಷ್ಟು ತೆರೆಯಿರಿ. BC ಉದ್ದವಾಗುತ್ತದೆ.","sw.h0o":"ಜೇನುನೊಣಗಳು ಷಡ್ಭುಜಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ. ತ್ರಿಜ್ಯ {a} cm ಇರುವ ವೃತ್ತದೊಳಗೆ ಒಂದನ್ನು ಎಳೆಯಿರಿ.","sw.h0g":"ತ್ರಿಜ್ಯ {a} cm ಇರುವ ವೃತ್ತದಲ್ಲಿ ಕ್ರಮ ಷಡ್ಭುಜ ಎಳೆಯಿರಿ.","sw.h1":"ಕೈವಾರವನ್ನು {a} cm ನಲ್ಲೇ ಇಟ್ಟು, ಯಾವುದೇ ಬಿಂದುವಿನಿಂದ ವೃತ್ತದ ಸುತ್ತ ಹೆಜ್ಜೆ ಇಡಿ: ಅದು <b>ಸರಿಯಾಗಿ 6 ಬಾರಿ</b> ಹೊಂದುತ್ತದೆ. ಗುರುತುಗಳನ್ನು ಜೋಡಿಸಿ.","sw.h2":"ಪ್ರತಿ ಬಾಹುವೂ ತ್ರಿಜ್ಯಕ್ಕೆ ಸಮ, {a} cm, ಆದ್ದರಿಂದ ಸುತ್ತಲಿನ ದೂರ 6 × {a} = <b>{P} cm</b>.","sw.h0Try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಬಿಟ್ಟು ಒಂದು ಗುರುತನ್ನು ಜೋಡಿಸಿ. ಸಮಬಾಹು ತ್ರಿಭುಜ ಸಿಗುತ್ತದೆ.","sw.o0o":"ಮೂರು ಹಳ್ಳಿಗಳು ಬಾಹುಗಳು {a}, {b} ಮತ್ತು {c} cm ಇರುವ ತ್ರಿಭುಜದ ಮೂಲೆಗಳಲ್ಲಿವೆ. ಮೂರರಿಂದಲೂ ಸಮಾನ ದೂರದಲ್ಲಿರಲು ಗೋಪುರ ಎಲ್ಲಿರಬೇಕು?","sw.o0g":"ಬಾಹುಗಳು {a}, {b}, {c} cm ಇರುವ ತ್ರಿಭುಜದ ಮೂರೂ ಮೂಲೆಗಳ ಮೂಲಕ ಹೋಗುವ ವೃತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","sw.oNo":"ಒಂದು ಬಾಹು ಉಳಿದ ಎರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಚಿಕ್ಕದಲ್ಲ, ಆದ್ದರಿಂದ <b>ತ್ರಿಭುಜವೇ ಇಲ್ಲ</b>, ಅಂತಹ ವೃತ್ತವೂ ಇಲ್ಲ.","sw.oNoTry":"ಪ್ರಯತ್ನಿಸಿ: ಉದ್ದದ ಬಾಹುವನ್ನು ಉಳಿದ ಎರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಚಿಕ್ಕದು ಮಾಡಿ.","sw.o1":"ಎರಡು ಬಾಹುಗಳ <b>ಲಂಬಾರ್ಧಕಗಳನ್ನು</b> (ಪ್ರತಿ ಬಾಹುವನ್ನು 90° ನಲ್ಲಿ ಅರ್ಧ ಮಾಡುವ ರೇಖೆಗಳು) ಎಳೆಯಿರಿ. ಅವು O ನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ.","sw.o2":"O ಮೂರೂ ಮೂಲೆಗಳಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿದೆ: ಸುಮಾರು <b>{R} cm</b>. ಆ ತ್ರಿಜ್ಯದ ವೃತ್ತ ಪ್ರತಿ ಮೂಲೆಯ ಮೂಲಕ ಹೋಗುತ್ತದೆ.","sw.o0Try":"ಪ್ರಯತ್ನಿಸಿ: ಅದನ್ನು ಲಂಬಕೋನ ತ್ರಿಭುಜ ಮಾಡಿ. O ಉದ್ದದ ಬಾಹುವಿನ ಮಧ್ಯಕ್ಕೆ ಸರಿಯುತ್ತದೆ.","sw.g0":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯ {a} cm. ಒಂದು ಬಿಂದು P ಕೇಂದ್ರ O ಯಿಂದ {b} cm ದೂರದಲ್ಲಿದೆ. P ಯಿಂದ ವೃತ್ತವನ್ನು ಕೇವಲ ಮುಟ್ಟುವ ರೇಖೆಗಳನ್ನು (ಸ್ಪರ್ಶಕಗಳು) ಎಳೆಯಿರಿ.","sw.gNo":"P, O ಯಿಂದ {b} cm ದೂರದಲ್ಲಿದೆ, ಇದು ತ್ರಿಜ್ಯ {a} cm ಗಿಂತ ಹೆಚ್ಚಲ್ಲ: ಅದು ವೃತ್ತದ <b>ಮೇಲೆ ಅಥವಾ ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ P ಯಿಂದ ಸ್ಪರ್ಶಕ ಎಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.","sw.gNoTry":"ಪ್ರಯತ್ನಿಸಿ: P ಅನ್ನು ಇನ್ನಷ್ಟು ಹೊರಗೆ ಸರಿಸಿ (b ಅನ್ನು a ಗಿಂತ ದೊಡ್ಡದು).","sw.g1":"<b>ಸ್ಪರ್ಶಕ</b> ವೃತ್ತವನ್ನು ಒಂದು ಬಿಂದು T ಯಲ್ಲಿ, ತ್ರಿಜ್ಯ OT ಗೆ ಲಂಬಕೋನದಲ್ಲಿ (90°) ಮುಟ್ಟುತ್ತದೆ.","sw.g2":"OP ಯನ್ನು ಅರ್ಧ ಮಾಡಿ ಅದರ ಮಧ್ಯಬಿಂದು M ಕಂಡುಹಿಡಿಯಿರಿ. M ಕೇಂದ್ರವಾಗಿ O ಮತ್ತು P ಮೂಲಕ ಹೋಗುವ ವೃತ್ತ ಮೊದಲ ವೃತ್ತವನ್ನು ಎರಡು ಸ್ಪರ್ಶ ಬಿಂದುಗಳಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.","sw.g3":"ಪ್ರತಿ ಸ್ಪರ್ಶಕ √({b}² − {a}²) ≈ <b>{L} cm</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ; ² ಎಂದರೆ ಅದರಿಂದಲೇ ಗುಣಿಸುವುದು).","sw.g0Try":"ಪ್ರಯತ್ನಿಸಿ: P ಅನ್ನು ವೃತ್ತಕ್ಕೆ ಹತ್ತಿರ ತನ್ನಿ. ಸ್ಪರ್ಶಕಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ.",
  "m9":"ಬಾಹ್ಯ ಬಿಂದುವಿನಿಂದ ಸ್ಪರ್ಶಕಗಳು",
  "tg.s1":"O ಅನ್ನು ಬಾಹ್ಯ ಬಿಂದು P ಗೆ ಸೇರಿಸಿ: OP = {b} cm",
  "tg.s2":"ಎರಡು ಜೋಡಿ ಕಂಸಗಳಿಂದ OP ಅರ್ಧಿಸಿ: ಮಧ್ಯಬಿಂದು M",
  "tg.s3":"M ಕೇಂದ್ರ, O ಮತ್ತು P ಮೂಲಕ ವೃತ್ತ (ವ್ಯಾಸ OP)",
  "tg.s4":"ಇದು ವೃತ್ತವನ್ನು T₁, T₂ ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ: ∠O⁠T⁠P = 90°",
  "tg.s4x":"OP ≤ r: P ಹೊರಗಿಲ್ಲ, ವೃತ್ತಗಳು ಛೇದಿಸುವುದಿಲ್ಲ",
  "tg.s5":"PT₁, PT₂ ಸೇರಿಸಿ: PT = √(OP² − r²) = {L} cm",
  "tg.s5x":"ಸ್ಪರ್ಶಕವಿಲ್ಲ: P ಯನ್ನು O ದಿಂದ {a} cm ಗಿಂತ ದೂರ ಇಡಿ",
  "tg.t1":"ತ್ರಿಜ್ಯ r = {a} cm ಇರುವ ವೃತ್ತ, OP = {b} cm ಇರುವ ಬಿಂದು P. ಪ್ರತಿ ಸ್ಪರ್ಶಕದ ಉದ್ದ PT = √({b}² − {a}²) = {L} cm.",
  "tg.t1x":"OP = {b} cm ≤ r = {a} cm: P ವೃತ್ತದ ಮೇಲೆ ಅಥವಾ ಒಳಗೆ ಇದೆ, ಆದ್ದರಿಂದ P ಯಿಂದ ಸ್ಪರ್ಶಕ ಎಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ (ವೃತ್ತದ ಮೇಲಿನ ಬಿಂದುವಿಗೆ ಸರಿಯಾಗಿ ಒಂದು ಸ್ಪರ್ಶಕ).",
  "tg.t2":"ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: T, OP ವ್ಯಾಸವಾಗಿರುವ ವೃತ್ತದ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ∠O⁠T⁠P = 90° (ಅರ್ಧವೃತ್ತದಲ್ಲಿನ ಕೋನ). ತ್ರಿಜ್ಯದ ತುದಿಯಲ್ಲಿ ಅದಕ್ಕೆ ಲಂಬವಾದ ರೇಖೆ ಸ್ಪರ್ಶಕ.",
  "tg.t3":"ಬಾಹ್ಯ ಬಿಂದುವಿನಿಂದ ಎಳೆದ ಎರಡೂ ಸ್ಪರ್ಶಕಗಳು ಸಮ (PT₁ = PT₂), ಮತ್ತು OP ಅವುಗಳ ನಡುವಿನ ಕೋನವನ್ನು ಅರ್ಧಿಸುತ್ತದೆ.",
  "tg.t4":"ಬಳಕೆಗಳು: ಒಂದು ಬಿಂದುವಿನಿಂದ ರಾಟೆ ಅಥವಾ ಚಕ್ರದ ಮೇಲೆ ಹೋಗುವ ಪಟ್ಟಿ ಅಥವಾ ಹಗ್ಗ ಸ್ಪರ್ಶಕದ ಉದ್ದಕ್ಕೂ ಹೋಗುತ್ತದೆ; ವೃತ್ತಾಕಾರದ ಸಂಚಾರ ವೃತ್ತವನ್ನು ಸ್ಪರ್ಶಿಸಿ ಹೋಗುವ ರಸ್ತೆ.",
  "tg.q1":"ಫಲಕದಲ್ಲಿ: ತ್ರಿಜ್ಯ {a} cm ಇರುವ ವೃತ್ತ ಮತ್ತು OP = {b} cm ಇರುವ ಬಿಂದು P. P ಯಿಂದ ಸ್ಪರ್ಶಕಗಳನ್ನು ರಚಿಸಿ ಅವುಗಳ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "tg.a1":"PT₁ = PT₂ = {L} cm",
  "tg.a1x":"ಸ್ಪರ್ಶಕ ಇಲ್ಲ: P ವೃತ್ತದ ಹೊರಗಿಲ್ಲ",
  "tg.q2":"ವೃತ್ತದ ಕೇಂದ್ರದಿಂದ {d} cm ದೂರದ ಬಿಂದುವಿನಿಂದ ಎಳೆದ ಸ್ಪರ್ಶಕದ ಉದ್ದ {t} cm. ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "tg.s2b":"∠O⁠T⁠P = 90°, ಆದ್ದರಿಂದ OT² + PT² = OP²",
  "g1":"ಹೊರಬಿಂದು P ಯಿಂದ O ಕೇಂದ್ರದ ವೃತ್ತಕ್ಕೆ ಸ್ಪರ್ಶಕಗಳು: OP ಸೇರಿಸಿ ಅದನ್ನು ಸಮದ್ವಿಭಾಗಿಸಿ ಮಧ್ಯಬಿಂದು M ಪಡೆಯಿರಿ; M ಕೇಂದ್ರವಾಗಿ O ಮತ್ತು P ಮೂಲಕ ವೃತ್ತ ಎಳೆಯಿರಿ. ಅದು ವೃತ್ತವನ್ನು T₁, T₂ ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ; PT₁, PT₂ ಸ್ಪರ್ಶಕಗಳು, ಏಕೆಂದರೆ ಅರ್ಧವೃತ್ತದಲ್ಲಿನ ಕೋನ ∠T = 90°. ಎರಡರ ಉದ್ದವೂ √(OP² − r²).","qg":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯ {r} cm, P ಅದರ ಕೇಂದ್ರ O ಯಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ. P ಯಿಂದ ಸ್ಪರ್ಶಕಗಳನ್ನು ರಚಿಸಿ ಅವುಗಳ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.","sg1":"OP ಸಮದ್ವಿಭಾಗಿಸಿ OP ವ್ಯಾಸವಾಗಿ ವೃತ್ತ ಎಳೆಯಿರಿ: ಅದು ವೃತ್ತವನ್ನು T ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ, ಅಲ್ಲಿ ∠T = 90°",
  "name":"ಅಳತೆಪಟ್ಟಿ ಮತ್ತು ಕೈವಾರದಿಂದ ರಚನೆಗಳು",
  "fsub":"ವೃತ್ತಗಳು, ಆಯತ ಮತ್ತು ಚೌಕ, ಲಂಬಾರ್ಧಕ ಮತ್ತು ಕೋನಾರ್ಧಕ, ಸಮಾಂತರ ರೇಖೆಗಳು, ತ್ರಿಭುಜಗಳು (ಬಾ.ಬಾ.ಬಾ., ಬಾ.ಕೋ.ಬಾ.), ವೃತ್ತದೊಳಗೆ ಷಡ್ಭುಜ, ಪರಿವೃತ್ತ",
  "idea":"ಕೈವಾರ ಒಂದು ದೂರವನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಕಂಸವೂ ಸಮ ದೂರದ ಬಿಂದುಗಳ ಗುಂಪು. ಛೇದಿಸುವ ಕಂಸಗಳು ಎರಡು ಬಿಂದುಗಳಿಂದ ಸಮ ದೂರದ ಬಿಂದುಗಳನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತವೆ: ಪ್ರತಿ ರಚನೆಯೂ ಹೀಗೆಯೇ.",
  "p.a":"ಉದ್ದ a (ತ್ರಿಜ್ಯ, AB)","p.b":"ಉದ್ದ b","p.c":"ಉದ್ದ c","p.th":"ಕೋನ","p.m":"ರಚನೆ",
  "ex.bangle":"💍 ಬಳೆ (ವೃತ್ತ)","ex.notebook":"📒 ಪುಸ್ತಕದ ಪುಟ (ಆಯತ)","ex.well":"🏡 ಎರಡು ಮನೆಗಳ ನಡುವೆ ಬಾವಿ (ಲಂಬಾರ್ಧಕ)","ex.kite":"🪁 ಗಾಳಿಪಟ (ಕೋನಾರ್ಧಕ)",
  "ex.rail":"🚆 ರೈಲು ಹಳಿ (ಸಮಾಂತರ ರೇಖೆ)","ex.roof":"🏠 ಚಾವಣಿ ಚೌಕಟ್ಟು (ತ್ರಿಭುಜ)","ex.honeycomb":"🐝 ಜೇನುಗೂಡು (ಷಡ್ಭುಜ)","ex.tower":"📡 ಮೂರು ಹಳ್ಳಿಗಳ ಗೋಪುರ (ಪರಿವೃತ್ತ)",
  "m0":"ವೃತ್ತ","m1":"ಆಯತ ಮತ್ತು ಅದರ ಕರ್ಣಗಳು","m2":"ಲಂಬಾರ್ಧಕ","m3":"ಕೋನಾರ್ಧಕ","m4":"ಬಿಂದುವಿನ ಮೂಲಕ ಸಮಾಂತರ ರೇಖೆ","m5":"ಮೂರು ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜ","m6":"ಎರಡು ಬಾಹು ಮತ್ತು ಕೋನದಿಂದ ತ್ರಿಭುಜ","m7":"ವೃತ್ತದೊಳಗೆ ಷಡ್ಭುಜ","m8":"ತ್ರಿಭುಜದ ಪರಿವೃತ್ತ",
  "v.mode":"ರಚನೆ","v.r":"ತ್ರಿಜ್ಯ","v.d":"ವ್ಯಾಸ","v.dist":"ರೇಖೆಗಳ ನಡುವಿನ ದೂರ","v.copy":"ನಕಲಿಸಿದ ಕೋನ","v.ok":"ತ್ರಿಭುಜ ಸಾಧ್ಯವೇ?","v.side":"ಬಾಹು","v.per":"ಸುತ್ತಳತೆ","yes":"ಹೌದು","no":"ಇಲ್ಲ",
  "ci.s1":"ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ಕೈವಾರವನ್ನು {a} cm ತೆರೆಯಿರಿ","ci.s2":"ಮೊನೆಯನ್ನು O ನಲ್ಲಿ ಇಟ್ಟು ಪೆನ್ಸಿಲ್ ಅನ್ನು ಪೂರ್ತಿ ತಿರುಗಿಸಿ","ci.s3":"ತ್ರಿಜ್ಯ {a} cm, ವ್ಯಾಸ {d} cm",
  "re.s1":"AB = {a} cm ಎಳೆಯಿರಿ","re.s2":"A ಮತ್ತು B ಯಲ್ಲಿ 90° ರಚಿಸಿ","re.s3":"AD = BC = {b} cm ಗುರುತಿಸಿ DC ಸೇರಿಸಿ","re.s4":"ಕರ್ಣಗಳು AC = BD ≈ {dg} cm, ಮಧ್ಯಬಿಂದುಗಳಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ",
  "pb.s1":"AB = {a} cm ಎಳೆಯಿರಿ","pb.s2":"ಕೈವಾರವನ್ನು AB ಯ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆರೆದು A ಇಂದ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಕಂಸ ಎಳೆಯಿರಿ","pb.s3":"ಅದೇ ಅಳತೆಯಲ್ಲಿ B ಇಂದ ಕಂಸ ಎಳೆಯಿರಿ; ಅವು P, Q ನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ","pb.s4":"PQ ಸೇರಿಸಿ: ಅದು AB ಯನ್ನು M ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ, AM = MB = {h} cm, 90° ನಲ್ಲಿ",
  "ab.s1":"O ಕೇಂದ್ರವಾಗಿ ಎರಡೂ ಬಾಹುಗಳನ್ನು P, Q ನಲ್ಲಿ ಛೇದಿಸುವ ಕಂಸ ಎಳೆಯಿರಿ","ab.s2":"P, Q ಇಂದ ಸಮ ಕಂಸಗಳನ್ನು ಎಳೆಯಿರಿ; ಅವು X ನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ","ab.s3":"OX ಸೇರಿಸಿ: ಪ್ರತಿ ಅರ್ಧ {ht}°",
  "pa.s1":"P ಮೂಲಕ l ಅನ್ನು T ನಲ್ಲಿ ಛೇದಿಸುವ ರೇಖೆ ಎಳೆಯಿರಿ","pa.s2":"ಸಮ ಕಂಸಗಳಿಂದ T ಯಲ್ಲಿನ {t}° ಕೋನವನ್ನು P ಯಲ್ಲಿ ನಕಲಿಸಿ","pa.s3":"P ಮೂಲಕ ಹೊಸ ರೇಖೆ l ಗೆ ಸಮಾಂತರ, {b} cm ದೂರದಲ್ಲಿ",
  "ss.s1":"AB = {a} cm ಎಳೆಯಿರಿ","ss.s2":"A ಇಂದ {b} cm, B ಇಂದ {c} cm ತ್ರಿಜ್ಯದ ಕಂಸಗಳನ್ನು ಎಳೆಯಿರಿ","ss.s3":"ಕಂಸಗಳು C ಯಲ್ಲಿ ಸೇರುತ್ತವೆ: AC, BC ಸೇರಿಸಿ","ss.s3x":"ಕಂಸಗಳು ಸೇರುವುದಿಲ್ಲ: ತ್ರಿಭುಜವಿಲ್ಲ",
  "sa.s1":"AB = {a} cm ಎಳೆಯಿರಿ","sa.s2":"A ಯಲ್ಲಿ {t}° ಕೋನ ರಚಿಸಿ","sa.s3":"ಹೊಸ ಬಾಹುವಿನ ಮೇಲೆ AC = {b} cm ಗುರುತಿಸಿ","sa.s4":"BC ಸೇರಿಸಿ ≈ {c3} cm",
  "hx.s1":"{a} cm ತ್ರಿಜ್ಯದ ವೃತ್ತ ಎಳೆಯಿರಿ","hx.s2":"ಅದೇ ಅಳತೆಯಲ್ಲಿ ವೃತ್ತದ ಸುತ್ತ ಹೆಜ್ಜೆ ಇಡಿ: ಸರಿಯಾಗಿ 6 ಗುರುತುಗಳು","hx.s3":"ಗುರುತುಗಳನ್ನು ಸೇರಿಸಿ: {a} cm ಬಾಹುವಿನ ನಿಯಮಿತ ಷಡ್ಭುಜ","hx.s4":"ಒಂದು ಬಿಟ್ಟು ಒಂದನ್ನು ಸೇರಿಸಿ: ಸಮಬಾಹು ತ್ರಿಭುಜ",
  "cc.s1":"{a}, {b}, {c} cm ಬಾಹುಗಳ ತ್ರಿಭುಜ ರಚಿಸಿ","cc.s2":"ಎರಡು ಬಾಹುಗಳ ಲಂಬಾರ್ಧಕಗಳನ್ನು ಎಳೆಯಿರಿ","cc.s3":"ಅವು O ನಲ್ಲಿ ಸೇರುತ್ತವೆ; O ಕೇಂದ್ರದ ವೃತ್ತ A, B, C ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ: R ≈ {R} cm",
  "ci.t1":"ಕೈವಾರ {a} cm ತೆರೆದಿದೆ, ಆದ್ದರಿಂದ ವೃತ್ತದ ಪ್ರತಿ ಬಿಂದು O ಇಂದ {a} cm ದೂರ, ವ್ಯಾಸ {d} cm.",
  "ci.t2":"ಕೇಂದ್ರದಿಂದ ಸಮ ದೂರದ (ತ್ರಿಜ್ಯ) ಎಲ್ಲ ಬಿಂದುಗಳೂ ಸೇರಿ ವೃತ್ತ; ವ್ಯಾಸ ತ್ರಿಜ್ಯದ ಎರಡರಷ್ಟು.",
  "ci.t3":"ಕೇಳಿ: ಒಂದು ವೃತ್ತಕ್ಕೆ ಎಷ್ಟು ತ್ರಿಜ್ಯಗಳು? (ಎಷ್ಟು ಬೇಕಾದರೂ, ಎಲ್ಲವೂ ಸಮ.)",
  "ci.t4":"ಬಳೆಗಳು, ಚಕ್ರಗಳು, ಗಡಿಯಾರದ ಮುಖ ವೃತ್ತಗಳು; ಗೂಟಕ್ಕೆ ಕಟ್ಟಿದ ಹಗ್ಗ ಮೈದಾನದಲ್ಲಿ ವೃತ್ತ ಎಳೆಯುತ್ತದೆ.",
  "re.t1":"{a} cm × {b} cm ಆಯತ: ಎರಡೂ ಕರ್ಣಗಳು ≈ {dg} cm.",
  "re.t2":"ಆಯತದಲ್ಲಿ ಕರ್ಣಗಳು ಸಮ ಮತ್ತು ಪರಸ್ಪರ ಅರ್ಧಿಸುತ್ತವೆ; ಚೌಕದಲ್ಲಿ ಅವು 90° ನಲ್ಲೂ ಸೇರುತ್ತವೆ.",
  "re.t3":"ಕೇಳಿ: ಕರ್ಣಗಳು ಸಮವಾಗಿದ್ದು ಪರಸ್ಪರ ಅರ್ಧಿಸಿದರೆ ಆಕೃತಿ ಯಾವುದು? (ಆಯತ.)",
  "re.t4":"ಬಡಗಿಗಳು ಎರಡೂ ಕರ್ಣಗಳನ್ನು ಅಳೆದು ಬಾಗಿಲಿನ ಚೌಕಟ್ಟು ಸರಿಯಾದ ಆಯತವೇ ಎಂದು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "pb.t1":"AB = {a} cm: ಅರ್ಧಕ AB ಯನ್ನು M ನಲ್ಲಿ ಸೇರುತ್ತದೆ, AM = MB = {h} cm, 90° ನಲ್ಲಿ.",
  "pb.t2":"P ಮತ್ತು Q ಗಳು A ಮತ್ತು B ಇಂದ ಸಮ ದೂರದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ PQ ರೇಖೆಯ ಪ್ರತಿ ಬಿಂದು A ಮತ್ತು B ಇಂದ ಸಮ ದೂರ.",
  "pb.t3":"ಕೇಳಿ: ತೆರೆಯುವ ಅಳತೆ AB ಯ ಅರ್ಧಕ್ಕಿಂತ ಏಕೆ ಹೆಚ್ಚಿರಬೇಕು? (ಇಲ್ಲದಿದ್ದರೆ ಕಂಸಗಳು ಸೇರುವುದಿಲ್ಲ.)",
  "pb.t4":"ಹಳ್ಳಿಯ ಯೋಜನೆ: ಲಂಬಾರ್ಧಕದ ಮೇಲಿನ ಬಾವಿ ಎರಡೂ ಮನೆಗಳಿಂದ ಸಮ ದೂರ.",
  "ab.t1":"∠A⁠O⁠B = {t}°: ಅರ್ಧಕ OX ಎರಡು {ht}° ಕೋನಗಳನ್ನು ಮಾಡುತ್ತದೆ.",
  "ab.t2":"OP = OQ ಮತ್ತು PX = QX, ಆದ್ದರಿಂದ O⁠P⁠X ಮತ್ತು O⁠Q⁠X ತ್ರಿಭುಜಗಳು ಸರ್ವಸಮ (ಬಾ.ಬಾ.ಬಾ.), O ಯಲ್ಲಿನ ಎರಡೂ ಕೋನಗಳು ಸಮ.",
  "ab.t3":"ಕೇಳಿ: ಸರಳ ಕೋನವನ್ನು (180°) ಅರ್ಧಿಸಿದರೆ ಏನು ಸಿಗುತ್ತದೆ? (ಲಂಬಕೋನ: ಹೀಗೆಯೇ 90°, ನಂತರ 45° ರಚಿಸುತ್ತೇವೆ.)",
  "ab.t4":"ಗಾಳಿಪಟದ ನಡುಕಡ್ಡಿ ಅದರ ತುದಿಯ ಕೋನದ ಅರ್ಧಕದ ಮೇಲಿರುತ್ತದೆ.",
  "pa.t1":"P ಯಲ್ಲಿ {t}° ಕೋನವನ್ನು ನಕಲಿಸಿದರೆ P ಮೂಲಕ l ಗೆ ಸಮಾಂತರ ರೇಖೆ ಸಿಗುತ್ತದೆ, ಎಲ್ಲೆಡೆ {b} cm ದೂರದಲ್ಲಿ.",
  "pa.t2":"ಅನುರೂಪ ಕೋನಗಳು ಸಮವಾದರೆ ಎರಡು ರೇಖೆಗಳು ಎಂದಿಗೂ ಸೇರುವುದಿಲ್ಲ: ಅವು ಸಮಾಂತರ.",
  "pa.t3":"ಕೇಳಿ: P ಯಲ್ಲಿ ಕೋನ {t}° ಆಗದಿದ್ದರೆ ಏನಾಗುತ್ತದೆ? (ರೇಖೆಗಳು ಎಲ್ಲೋ ಸೇರುತ್ತವೆ: ಸಮಾಂತರವಲ್ಲ.)",
  "pa.t4":"ರೈಲು ಹಳಿಗಳು ಮತ್ತು ಪುಸ್ತಕದ ಗೆರೆಗಳು ಸಮಾಂತರ; ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ಜಾರುವ ಮೂಲೆಮಟ್ಟ ಅವನ್ನು ಬೇಗ ಎಳೆಯುತ್ತದೆ.",
  "ss.t1":"ಬಾಹುಗಳು {a}, {b}, {c} cm: ಪ್ರತಿ ಬಾಹು ಉಳಿದೆರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಕಂಸಗಳು ಸೇರುತ್ತವೆ, ತ್ರಿಭುಜ ಉಂಟು.",
  "ss.t1x":"ಬಾಹುಗಳು {a}, {b}, {c} cm: ಒಂದು ಬಾಹು ಉಳಿದೆರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಕಡಿಮೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಕಂಸಗಳು ಎಂದಿಗೂ ಸೇರುವುದಿಲ್ಲ. ತ್ರಿಭುಜವಿಲ್ಲ!",
  "ss.t2":"ಮೂರು ಬಾಹುಗಳು ತ್ರಿಭುಜವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ: ಅದೇ ಮೂರು ಬಾಹುಗಳ ಯಾವುದೇ ಎರಡು ತ್ರಿಭುಜಗಳು ಸರ್ವಸಮ (ಬಾ.ಬಾ.ಬಾ.).",
  "ss.t3":"ಕೇಳಿ: 3, 4, 8 cm ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜ ಮಾಡಬಹುದೇ? (ಇಲ್ಲ: 3 + 4 < 8.)",
  "ss.t4":"ಚಾವಣಿ ಚೌಕಟ್ಟು ಮತ್ತು ಸೇತುವೆಗಳು ತ್ರಿಭುಜಗಳನ್ನು ಬಳಸುತ್ತವೆ, ಏಕೆಂದರೆ ಸ್ಥಿರ ಮೂರು ಬಾಹುಗಳು ಆಕಾರ ಬದಲಿಸಲಾರವು.",
  "sa.t1":"ಬಾಹುಗಳು {a} cm, {b} cm, ನಡುವೆ {t}°: ಮೂರನೇ ಬಾಹು ≈ {c3} cm.",
  "sa.t2":"ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ನಡುವಿನ ಕೋನ (ಬಾ.ಕೋ.ಬಾ.) ಒಂದು ತ್ರಿಭುಜವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ; ಎರಡು ಕೋನಗಳು ಮತ್ತು ನಡುವಿನ ಬಾಹು (ಕೋ.ಬಾ.ಕೋ.) ಕೂಡ.",
  "sa.t3":"ಕೇಳಿ: ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ನಡುವಿನದಲ್ಲದ ಕೋನ ಕೊಟ್ಟರೆ ಯಾವಾಗಲೂ ಒಂದೇ ತ್ರಿಭುಜವೇ? (ಇಲ್ಲ: ಕೆಲವೊಮ್ಮೆ ಎರಡು.)",
  "sa.t4":"ತೋಟದ ಗೇಟಿನ ಓರೆ ಪಟ್ಟಿ ತ್ರಿಭುಜಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಗೇಟ್ ಆಕಾರ ಕೆಡುವುದಿಲ್ಲ.",
  "hx.t1":"ತ್ರಿಜ್ಯ {a} cm: ಅದೇ ಅಳತೆ ವೃತ್ತದ ಸುತ್ತ ಸರಿಯಾಗಿ 6 ಹೆಜ್ಜೆ ಇಡುತ್ತದೆ, {a} cm ಬಾಹುವಿನ ನಿಯಮಿತ ಷಡ್ಭುಜ (ಸುತ್ತಳತೆ {p} cm).",
  "hx.t2":"ಕೇಂದ್ರ ಮತ್ತು ಪಕ್ಕದ ಎರಡು ಗುರುತುಗಳು ಸಮಬಾಹು ತ್ರಿಭುಜವಾಗುವುದರಿಂದ ಪ್ರತಿ ಬಾಹು ತ್ರಿಜ್ಯಕ್ಕೆ ಸಮ.",
  "hx.t3":"ಕೇಳಿ: ಒಂದೇ ವೃತ್ತದಲ್ಲಿ ಸಮಬಾಹು ತ್ರಿಭುಜ ಮತ್ತು ಚೌಕ ಹೇಗೆ? (ಒಂದು ಬಿಟ್ಟು ಗುರುತು; ಎರಡು ಲಂಬ ವ್ಯಾಸಗಳು.)",
  "hx.t4":"ಜೇನುಗೂಡು, ನಟ್ ಬೋಲ್ಟ್ ಮತ್ತು ನೆಲದ ಹಾಸುಗಲ್ಲುಗಳು ನಿಯಮಿತ ಷಡ್ಭುಜಗಳು.",
  "cc.t1":"ತ್ರಿಭುಜ {a}, {b}, {c} cm: ಲಂಬಾರ್ಧಕಗಳು O ನಲ್ಲಿ ಸೇರುತ್ತವೆ, ಮೂರೂ ಶೃಂಗಗಳಿಂದ R ≈ {R} cm.",
  "cc.t1x":"{a}, {b}, {c} cm ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪರಿವೃತ್ತವಿಲ್ಲ.",
  "cc.t2":"O ಪ್ರತಿ ಲಂಬಾರ್ಧಕದ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಮೂರೂ ಶೃಂಗಗಳಿಂದ ಸಮ ದೂರ: ಪರಿಕೇಂದ್ರ. ಕೋನಾರ್ಧಕಗಳು ಅಂತಃಕೇಂದ್ರದಲ್ಲಿ ಸೇರುತ್ತವೆ, ಅದು ಅಂತರ್ವೃತ್ತದ ಕೇಂದ್ರ.",
  "cc.t3":"ಕೇಳಿ: ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಪರಿಕೇಂದ್ರ ಎಲ್ಲಿ? (ವಿಕರ್ಣದ ಮಧ್ಯಬಿಂದುವಿನಲ್ಲಿ.)",
  "cc.t4":"ಮೂರು ಹಳ್ಳಿಗಳಿಂದ ಸಮ ದೂರದ ಮೊಬೈಲ್ ಗೋಪುರ ಅಥವಾ ನೀರಿನ ಟ್ಯಾಂಕ್ ಪರಿಕೇಂದ್ರದಲ್ಲಿ ಬರುತ್ತದೆ.",
  "ci.q1":"ಫಲಕದಲ್ಲಿ: ಕೈವಾರದಿಂದ {a} cm ತ್ರಿಜ್ಯದ ವೃತ್ತ ಎಳೆಯಿರಿ. ಅದರ ವ್ಯಾಸ ಎಷ್ಟು?","ci.a1":"{d} cm",
  "ci.q2":"ಒಂದು ಬಳೆಯ ವ್ಯಾಸ {d} cm. ಕೈವಾರವನ್ನು ಎಷ್ಟು ತೆರೆಯಬೇಕು?","ci.s2b":"ತ್ರಿಜ್ಯ = ವ್ಯಾಸ ÷ 2",
  "re.q1":"ಫಲಕದಲ್ಲಿ: {a} cm × {b} cm ಆಯತ ರಚಿಸಿ. ಕರ್ಣಗಳ ಉದ್ದ ಎಷ್ಟು?","re.a1":"ಪ್ರತಿಯೊಂದೂ ≈ {dg} cm, ಮಧ್ಯಬಿಂದುಗಳಲ್ಲಿ ಛೇದನ",
  "re.q2":"ಒಂದು ಚೌಕದ ಬಾಹು {s} cm. ಪ್ರತಿ ಕರ್ಣದ ಉದ್ದ ಎಷ್ಟು?",
  "pb.q1":"ಫಲಕದಲ್ಲಿ: AB = {a} cm ಗೆ ಲಂಬಾರ್ಧಕ ರಚಿಸಿ. AM ಎಷ್ಟು, ಕೋನ ಎಷ್ಟು?","pb.a1":"{h} cm; 90°",
  "pb.q2":"AB = {L} cm. A ಮತ್ತು B ಇಂದ {r} cm ತ್ರಿಜ್ಯದ ಕಂಸಗಳು P ಯಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ. ಮಧ್ಯಬಿಂದು M ಇಂದ P ಎಷ್ಟು ದೂರ?",
  "ab.q1":"ಫಲಕದಲ್ಲಿ: {t}° ಕೋನವನ್ನು ಅರ್ಧಿಸಿ. ಪ್ರತಿ ಭಾಗ ಎಷ್ಟು?","ab.a1":"{ht}°",
  "ab.q2":"{t}° ಕೋನವನ್ನು ಅರ್ಧಿಸಿ, ಒಂದು ಅರ್ಧವನ್ನು ಮತ್ತೆ ಅರ್ಧಿಸಲಾಗಿದೆ. ಅತಿ ಚಿಕ್ಕ ಕೋನ ಎಷ್ಟು?",
  "pa.q1":"ಫಲಕದಲ್ಲಿ: ರೇಖೆ l ಇಂದ {b} cm ದೂರದ P ಮೂಲಕ {t}° ಕೋನವನ್ನು ನಕಲಿಸಿ ಸಮಾಂತರ ರೇಖೆ ರಚಿಸಿ. ಯಾವ ಕೋನ ನಕಲಿಸುತ್ತೀರಿ, ರೇಖೆಗಳ ನಡುವಿನ ದೂರ ಎಷ್ಟು?","pa.a1":"{t}° (ಅನುರೂಪ ಕೋನಗಳು); {b} cm",
  "pa.q2":"ಒಂದು ಛೇದಕ ರೇಖೆ l ಅನ್ನು {t}° ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ. ಸಮಾಂತರ ರೇಖೆಯಲ್ಲಿ ಅದೇ ಬದಿಯ ಒಳಕೋನ ಎಷ್ಟು?","pa.s2b":"ಒಂದೇ ಬದಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ 180°",
  "ss.q1":"ಫಲಕದಲ್ಲಿ: {a}, {b}, {c} cm ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜ ರಚಿಸಬಹುದೇ? ಹೌದಾದರೆ ಸುತ್ತಳತೆ ಎಷ್ಟು?","ss.a1":"ಹೌದು; ಸುತ್ತಳತೆ {per} cm","ss.a1x":"ಇಲ್ಲ: ಕಂಸಗಳು ಸೇರುವುದಿಲ್ಲ",
  "ss.q2":"ಕೈವಾರದಿಂದ {s} cm ಬಾಹುವಿನ ಸಮಬಾಹು ತ್ರಿಭುಜ ರಚಿಸಿ. ಪ್ರತಿ ಕೋನ ಎಷ್ಟು?","ss.s2b":"ಎರಡೂ ತುದಿಗಳಿಂದ ಅದೇ {s} cm ಅಳತೆ: ಎಲ್ಲ ಬಾಹುಗಳು ಸಮ, ಎಲ್ಲ ಕೋನಗಳು ಸಮ",
  "sa.q1":"ಫಲಕದಲ್ಲಿ: {a} cm ಮತ್ತು {b} cm ಬಾಹುಗಳು ಹಾಗೂ ನಡುವೆ {t}° ಇರುವ ತ್ರಿಭುಜ ರಚಿಸಿ. ಮೂರನೇ ಬಾಹು ಎಷ್ಟು?","sa.a1":"≈ {c3} cm",
  "sa.q2":"ಒಂದು ತ್ರಿಭುಜದ {L} cm ಪಾದದ ತುದಿಗಳಲ್ಲಿ {p}° ಮತ್ತು {q}° ಕೋನಗಳು (ಕೋ.ಬಾ.ಕೋ.). ಮೂರನೇ ಕೋನ ಎಷ್ಟು?","sa.s2b":"ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180°",
  "hx.q1":"ಫಲಕದಲ್ಲಿ: {a} cm ತ್ರಿಜ್ಯದ ವೃತ್ತದೊಳಗೆ ನಿಯಮಿತ ಷಡ್ಭುಜ ರಚಿಸಿ. ಬಾಹು ಮತ್ತು ಸುತ್ತಳತೆ ಎಷ್ಟು?","hx.a1":"ಬಾಹು {a} cm; ಸುತ್ತಳತೆ {p} cm",
  "hx.q2":"{r} cm ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಒಂದು ಬಿಟ್ಟು ಗುರುತು ಸೇರಿಸಿ ಸಮಬಾಹು ತ್ರಿಭುಜ. ಪ್ರತಿ ಬಾಹು ಸುಮಾರು ಎಷ್ಟು?","hx.s2b":"ಬಾಹು = ತ್ರಿಜ್ಯ × √3 ≈ ತ್ರಿಜ್ಯ × 1.732",
  "cc.q1":"ಫಲಕದಲ್ಲಿ: {a}, {b}, {c} cm ಬಾಹುಗಳ ತ್ರಿಭುಜದ ಶೃಂಗಗಳಿಂದ ಸಮ ದೂರದ ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ. ಪ್ರತಿ ಶೃಂಗದಿಂದ ಎಷ್ಟು ದೂರ?","cc.a1":"ಪರಿಕೇಂದ್ರ O; R ≈ {R} cm","cc.a1x":"ತ್ರಿಭುಜವಿಲ್ಲ, ಆದ್ದರಿಂದ ಅಂತಹ ವೃತ್ತವಿಲ್ಲ",
  "cc.q2":"ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಲಂಬ ಬಾಹುಗಳು {p} cm ಮತ್ತು {q} cm. ಪರಿಕೇಂದ್ರ ಎಲ್ಲಿ, R ಎಷ್ಟು?","cc.s2b":"ಪರಿಕೇಂದ್ರ ವಿಕರ್ಣದ ಮಧ್ಯಬಿಂದು: R = {h} ÷ 2 = {R} cm",
  "q3":"{p} cm, {q} cm, {r} cm ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜವಾಗುತ್ತದೆಯೇ?","q3s":"ಪರಿಶೀಲಿಸಿ: ಚಿಕ್ಕ ಎರಡು ಬಾಹುಗಳ ಮೊತ್ತ ದೊಡ್ಡದಕ್ಕಿಂತ ಹೆಚ್ಚೇ?",
  "q4":"P, AB ಯ ಲಂಬಾರ್ಧಕದ ಮೇಲಿದೆ ಮತ್ತು PA = {k} cm. PB ಎಷ್ಟು, ಏಕೆ?","q4s":"ಲಂಬಾರ್ಧಕದ ಪ್ರತಿ ಬಿಂದು A ಮತ್ತು B ಇಂದ ಸಮ ದೂರ",
  "c.nomeet":"ಕಂಸಗಳು ಸೇರುವುದಿಲ್ಲ: ತ್ರಿಭುಜವಿಲ್ಲ","c.notri":"ಈ ಬಾಹುಗಳಿಂದ ತ್ರಿಭುಜವಿಲ್ಲ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; cnw = route boost; m0…m8 = construction words read by parse
kw:{
  en:{law:["ruler and compass", "perpendicular bisector", "angle bisector", "circumcircle", "circumcentre", "circumcenter", "with a compass", "compass and straightedge"],
    ex:{bangle:["circle with a compass","bangle","radius"],notebook:["rectangle","notebook","diagonals"],well:["perpendicular bisector","equally far from two","well"],kite:["angle bisector","bisect an angle","kite"],
      rail:["parallel line through","rail track","set square","copy an angle"],roof:["triangle with sides","sss","roof"],honeycomb:["hexagon","honeycomb","inscribed"],tower:["circumcircle","circumcentre","circumcenter","three villages"]},
    param:{a:["radius"]},
    cnw:["ruler and compass", "perpendicular bisector", "angle bisector", "circumcircle", "circumcentre", "circumcenter", "with a compass", "compass and straightedge"],
    m9:["tangents to a circle from", "tangent to a circle from", "outside point", "external point", "tangent from a point", "tangents from a point"],m0:["circle with a compass","bangle"],m1:["rectangle","square with"],m2:["perpendicular bisector","equally far from two"],m3:["angle bisector","bisect an angle","bisect"],m4:["parallel line","parallel"],m5:["sss","triangle with sides","three sides"],m6:["sas","asa","and an angle"],m7:["hexagon"],m8:["circumcircle","circumcentre","circumcenter","three villages"]},
  es:{law:["regla y compás", "mediatriz", "bisectriz", "circunscrita", "circuncentro", "con compás"],
    ex:{bangle:["circunferencia con compás","pulsera"],notebook:["rectángulo","cuaderno"],well:["mediatriz","pozo"],kite:["bisectriz","cometa"],rail:["paralela por","vía del tren"],roof:["triángulo de lados","tejado"],honeycomb:["hexágono","panal"],tower:["circunscrita","circuncentro","tres pueblos"]},
    param:{a:["radio"]},
    cnw:["regla y compás", "mediatriz", "bisectriz", "circunscrita", "circuncentro", "con compás"],
    m9:["tangentes desde", "tangente desde", "punto exterior"],m0:["circunferencia con compás","pulsera"],m1:["rectángulo"],m2:["mediatriz"],m3:["bisectriz"],m4:["paralela"],m5:["lll","triángulo de lados"],m6:["lal","ala"],m7:["hexágono"],m8:["circunscrita","circuncentro"]},
  hi:{law:["परकार", "लंब समद्विभाजक", "कोण समद्विभाजक", "परिवृत्त", "परिकेंद्र", "परकार से"],
    ex:{bangle:["परकार से","चूड़ी","त्रिज्या का वृत्त"],notebook:["आयत","कॉपी का पन्ना"],well:["लंब समद्विभाजक","कुआँ"],kite:["कोण समद्विभाजक","पतंग"],rail:["समांतर रेखा","रेल की पटरी"],roof:["भुजाएँ","छत"],honeycomb:["षट्भुज","छत्ता"],tower:["परिवृत्त","परिकेंद्र","तीन गाँव"]},
    param:{a:["त्रिज्या"]},
    cnw:["परकार", "लंब समद्विभाजक", "कोण समद्विभाजक", "परिवृत्त", "परकार से"],
    m9:["बाह्य बिंदु से स्पर्श", "बाहरी बिंदु से स्पर्श", "बाह्य बिंदु"],m0:["त्रिज्या का वृत्त","चूड़ी"],m1:["आयत"],m2:["लंब समद्विभाजक"],m3:["कोण समद्विभाजक"],m4:["समांतर"],m5:["भुजाएँ","भुभुभु"],m6:["भुकोभु"],m7:["षट्भुज"],m8:["परिवृत्त","परिकेंद्र"]},
  te:{law:["వృత్తలేఖిని", "లంబ సమద్విఖండన", "కోణ సమద్విఖండన", "పరివృత్త", "పరికేంద్ర", "వృత్తలేఖినితో"],
    ex:{bangle:["వృత్తలేఖినితో","గాజు"],notebook:["దీర్ఘచతురస్ర","పుస్తకం పేజీ"],well:["లంబ సమద్విఖండన","బావి"],kite:["కోణ సమద్విఖండన","గాలిపట"],rail:["సమాంతర రేఖ","రైలు పట్టా"],roof:["భుజాల త్రిభుజ","పైకప్పు"],honeycomb:["షడ్భుజి","తేనెతుట్టె"],tower:["పరివృత్త","పరికేంద్ర","మూడు గ్రామాల"]},
    param:{a:["వ్యాసార్ధ"]},
    cnw:["వృత్తలేఖిని", "లంబ సమద్విఖండన", "కోణ సమద్విఖండన", "పరివృత్త", "వృత్తలేఖినితో"],
    m9:["బాహ్య బిందువు నుండి స్పర్శ", "బాహ్య బిందువు"],m0:["వృత్తలేఖినితో","గాజు"],m1:["దీర్ఘచతురస్ర"],m2:["లంబ సమద్విఖండన"],m3:["కోణ సమద్విఖండన"],m4:["సమాంతర"],m5:["భుజాల త్రిభుజ"],m6:["భు.కో.భు"],m7:["షడ్భుజి"],m8:["పరివృత్త","పరికేంద్ర"]},
  ta:{law:["கவராய", "மையக்குத்துக்கோடு", "இருசமவெட்டி", "இருசமக்கூறிடு", "சுற்றுவட்ட", "கவராயத்தால்"],
    ex:{bangle:["கவராயத்தால் வட்டம்","வளையல்"],notebook:["செவ்வகம்","நோட்டுப் பக்க"],well:["மையக்குத்துக்கோடு","கிணறு"],kite:["இருசமக்கூறிடு","இருசமவெட்டி","பட்டம்"],rail:["இணைகோடு","தண்டவாள"],roof:["பக்கங்களுள்ள முக்கோண","கூரை"],honeycomb:["அறுங்கோண","தேன்கூடு"],tower:["சுற்றுவட்ட","மூன்று கிராம"]},
    param:{a:["ஆரம்"]},
    cnw:["கவராய", "மையக்குத்துக்கோடு", "இருசமவெட்டி", "இருசமக்கூறிடு", "சுற்றுவட்ட", "கவராயத்தால்"],
    m9:["வெளிப்புள்ளியிலிருந்து தொடுகோ", "வெளிப்புள்ளி"],m0:["கவராயத்தால் வட்டம்","வளையல்"],m1:["செவ்வகம்"],m2:["மையக்குத்துக்கோடு"],m3:["இருசமக்கூறிடு","இருசமவெட்டி"],m4:["இணைகோடு"],m5:["பக்கங்களுள்ள முக்கோண"],m6:["ப.கோ.ப"],m7:["அறுங்கோண"],m8:["சுற்றுவட்ட"]},
  kn:{law:["ಕೈವಾರ", "ಲಂಬಾರ್ಧಕ", "ಲಂಬ ದ್ವಿಭಾಜಕ", "ಕೋನಾರ್ಧಕ", "ಪರಿವೃತ್ತ", "ಪರಿಕೇಂದ್ರ", "ಕೈವಾರದಿಂದ"],
    ex:{bangle:["ಕೈವಾರದಿಂದ ವೃತ್ತ","ಬಳೆ"],notebook:["ಆಯತ","ಪುಸ್ತಕದ ಪುಟ"],well:["ಲಂಬಾರ್ಧಕ","ಲಂಬ ದ್ವಿಭಾಜಕ","ಬಾವಿ"],kite:["ಕೋನಾರ್ಧಕ","ಗಾಳಿಪಟ"],rail:["ಸಮಾಂತರ ರೇಖೆ","ರೈಲು ಹಳಿ"],roof:["ಬಾಹುಗಳ ತ್ರಿಭುಜ","ಚಾವಣಿ"],honeycomb:["ಷಡ್ಭುಜ","ಜೇನುಗೂಡು"],tower:["ಪರಿವೃತ್ತ","ಪರಿಕೇಂದ್ರ","ಮೂರು ಹಳ್ಳಿ"]},
    param:{a:["ತ್ರಿಜ್ಯ"]},
    cnw:["ಕೈವಾರ", "ಲಂಬಾರ್ಧಕ", "ಲಂಬ ದ್ವಿಭಾಜಕ", "ಕೋನಾರ್ಧಕ", "ಪರಿವೃತ್ತ", "ಕೈವಾರದಿಂದ"],
    m9:["ಬಾಹ್ಯ ಬಿಂದುವಿನಿಂದ ಸ್ಪರ್ಶಕ", "ಬಾಹ್ಯ ಬಿಂದು"],m0:["ಕೈವಾರದಿಂದ ವೃತ್ತ","ಬಳೆ"],m1:["ಆಯತ"],m2:["ಲಂಬಾರ್ಧಕ","ಲಂಬ ದ್ವಿಭಾಜಕ"],m3:["ಕೋನಾರ್ಧಕ"],m4:["ಸಮಾಂತರ"],m5:["ಬಾಹುಗಳ ತ್ರಿಭುಜ"],m6:["ಬಾ.ಕೋ.ಬಾ"],m7:["ಷಡ್ಭುಜ"],m8:["ಪರಿವೃತ್ತ","ಪರಿಕೇಂದ್ರ"]}
}
});
})(window.TB);
