// Immunity & Vaccines (herd immunity) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='immunity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// 100 people on a 10 × 10 grid; ORD mixes who is vaccinated; a visitor at the left brings the first case
const N=100, ORD=[...Array(N).keys()].map(i=>(i*37+11)%N), VX=34, VY=300;
const PX=i=>78+(i%10)*52, PY=i=>96+Math.floor(i/10)*44;
const BYD=[...Array(N).keys()].sort((a,b)=>Math.hypot(PX(a)-VX,PY(a)-VY)-Math.hypot(PX(b)-VX,PY(b)-VY));   // nearest the first case first
// share of the not-immune people who catch it in the end: z = 1 − e^(−R·z) (R > 1), else a small chain of about 1 ÷ (1 − R) cases
const finalShare=R=>{ if(R<=1) return 0; let z=0.5; for(let i=0;i<60;i++) z=1-Math.exp(-R*z); return z; };
// what the left panel shows (a mode, language-neutral options): the crowd, an antibody (H₂L₂) with the lymphoid organs, or primary vs secondary response
const VW=['👥','Y','📈'], VK=['pop','ab','resp'];
const fixV=p=>{ if(!VW.includes(p.v)) p.v=VW[0]; return VK[VW.indexOf(p.v)]; };
TB.topic({
id:ID, subj:'bio', ord:14, short:'H = 1 − 1/R₀',
hint:[],
route:[{kw:'imm',s:6}],   // vaccine / herd immunity words
formula:'H = 1 − 1/R₀',
params:{ r0:{l:'p.r0',u:'',min:1.1,max:20,step:0.1}, cov:{l:'p.cov',u:'%',min:0,max:100,step:1}, eff:{l:'p.eff',u:'%',min:50,max:100,step:1}, v:{l:'p.v',choice:VW} },
examples:[
  {id:'measles',set:{r0:15,cov:90,eff:97,v:'👥'}},
  {id:'flu',set:{r0:1.5,cov:40,eff:60,v:'👥'}},
  {id:'polio',set:{r0:6,cov:95,eff:90,v:'👥'}},
  {id:'pox',set:{r0:10,cov:80,eff:90,v:'👥'}},
  {id:'mumps',set:{r0:5,cov:85,eff:88,v:'Y'}},
  {id:'rubella',set:{r0:6,cov:90,eff:97,v:'📈'}}
],
calc(p){ const vk=fixV(p), h=(1-1/p.r0)*100, prot=p.cov*p.eff/100, re=p.r0*(1-prot/100), need=h/p.eff*100, nu=N-Math.round(prot);
  const ill=re>1?Math.max(1,Math.round(finalShare(re)*nu)):Math.min(nu,Math.round(1/(1-re))-1);
  return {h,prot,re,need,nu,ill,up:re>1,vk}; },
vals(p,r){ return [[tx('p.r0'),fmt(p.r0)],[tx('v.h'),fmt(r.h,1)+' %'],[tx('v.prot'),fmt(r.prot,1)+' %'],[tx('v.re'),fmt(r.re,2)],[tx('v.out'),tx(r.up?'o.up':'o.down')],[tx('v.need'),r.need>100?tx('o.never'):fmt(r.need,1)+' %'],[tx('v.ill'),fmt(r.ill)+' / 100'],[tx('p.v'),tx('vw.'+r.vk)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], R=fmt(p.r0), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={R,h:fmt(r.h,1),cov:fmt(p.cov),eff:fmt(p.eff),prot:fmt(r.prot,1),q:fmt(1-r.prot/100,3),re:fmt(r.re,2),ill:fmt(r.ill),need:fmt(r.need,1)};
  out.push(S('i.'+ex.id)+' '+S('r0',v));
  out.push(S('vac'));
  out.push(S('herd',v));
  out.push(S('prot',v)+' '+S('re.'+(fmt(r.re,2)==='1'?'1':'n')+(r.up?'g':'d')+(r.ill===0?'0':'n'),v));
  out.push(r.need>100?S('never',v):S('need',v)+(ex.id==='flu'?' '+S('fever'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{r:fmt(p.r0),h:fmt(r.h,1)}),tx(r.up?'t2.up':'t2.down',{c:fmt(p.cov),e:fmt(p.eff),p:fmt(r.prot,1),re:fmt(r.re,2)}),tx('t3.'+ex.id),
  r.need>100?tx('t4.no',{h:fmt(r.h,1),e:fmt(p.eff)}):tx('t4',{h:fmt(r.h,1),n:fmt(r.need,1)}),tx('t5'),tx('t6'),tx('t7.'+r.vk),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, ph=fin?1:clamp((t%7)/5,0,1);
  // ---- left: the place, 100 people, a visitor with the first case
  c.save(); rr(c,10,60,600,470,14); c.clip();
  const bg={measles:'#d7ccc8',flu:'#cfd8dc',polio:'#ffe0b2',pox:'#e8eaf6'}[id]; c.fillStyle=bg; c.fillRect(10,60,600,470);
  if(id==='measles'){ c.fillStyle='#a1887f'; c.fillRect(10,60,600,24); c.fillStyle='#8d6e63'; for(let x=40;x<600;x+=110) c.fillRect(x,64,60,16); }
  else if(id==='flu'){ c.fillStyle='#ffb300'; rr(c,20,66,580,20,6); c.fill(); c.fillStyle='#90caf9'; for(let x=40;x<600;x+=90) rr(c,x,68,60,16,4), c.fill(); }
  else if(id==='polio'){ c.fillStyle='#4caf50'; c.fillRect(10,60,600,26); c.fillStyle='#fff'; rr(c,250,64,120,18,4); c.fill(); c.fillStyle='#e53935'; c.fillRect(304,66,12,14); c.fillRect(297,70,26,6); }
  else { c.fillStyle='#2e5d3a'; c.fillRect(150,64,320,20); }
  if(id==='mumps'){ c.fillStyle='#b39ddb'; c.fillRect(10,60,600,24); }
  else if(id==='rubella'){ c.fillStyle='#80cbc4'; c.fillRect(10,60,600,24); c.fillStyle='#fff'; for(let x=30;x<600;x+=70) c.fillRect(x,66,40,12); }
  if(r.vk!=='pop'){ c.restore(); view(c,r.vk); }
  else {
  const nv=Math.round(p.cov), np=Math.round(r.prot), st=new Array(N).fill(0);   // 0 not immune, 1 vaccinated but not protected, 2 protected
  for(let k=0;k<nv;k++) st[ORD[k]]=k<np?2:1;
  const shown=Math.round(r.ill*ph); let got=0;
  for(const i of BYD){ const x=PX(i), y=PY(i)+Math.sin(t*1.3+i)*1.5, sick=st[i]<2&&got<shown; if(sick) got++;
    c.fillStyle=sick?'#e53935':st[i]===2?'#81c784':'#ffcc80'; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); c.fillRect(x-7,y+10,14,9);
    if(st[i]){ c.strokeStyle=st[i]===2?'#1b5e20':'#ef6c00'; c.lineWidth=3; if(st[i]===1) c.setLineDash([4,3]); c.beginPath(); c.arc(x,y+3,17,0,7); c.stroke(); c.setLineDash([]); } }
  const pulse=fin?1:0.7+0.3*Math.sin(t*6); c.fillStyle='#b71c1c'; c.globalAlpha=pulse; c.beginPath(); c.arc(VX,VY,12,0,7); c.fill(); c.globalAlpha=1;
  c.restore();
  c.strokeStyle='#e53935'; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(VX,50); c.lineTo(VX,VY-14); c.stroke(); c.setLineDash([]);
  label(c,tx('c.case'),20,40,'#e53935',14,'left');
  label(c,tx('c.ill',{n:fmt(shown),t:fmt(r.ill)}),400,40,THEME.ink,15); }
  // ---- right: the numbers, a legend and the threshold curve H = 1 − 1/R₀
  readout(c,[`H = 1 − 1/${fmt(p.r0)} = ${fmt(r.h,1)} %`,`R = ${fmt(p.r0)} × (1 − ${fmt(r.prot/100,3)}) = ${fmt(r.re,2)}`,tx(r.up?'o.up':'o.down')],624,14);
  const lg=[['#81c784','#1b5e20',0,'c.prot'],['#ffcc80','#ef6c00',1,'c.fail'],['#ffcc80','',0,'c.open'],['#e53935','',0,'c.sick']];
  lg.forEach(([f,s,d,k],j)=>{ const y=128+j*28; c.fillStyle=f; c.beginPath(); c.arc(640,y,8,0,7); c.fill(); if(s){ c.strokeStyle=s; c.lineWidth=2.5; if(d) c.setLineDash([3,3]); c.beginPath(); c.arc(640,y,12,0,7); c.stroke(); c.setLineDash([]); }
    label(c,tx(k),658,y,THEME.ink,13,'left'); });
  const gx=660, gw=270, gt=270, gh=200, gb=gt+gh, X=v=>gx+gw*(v-1)/19, Y=v=>gb-gh*v/100;
  c.fillStyle=THEME.panel; rr(c,620,gt-18,330,gh+62,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; [25,50,75,100].forEach(v=>{ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); });
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let v=1;v<=20.001;v+=0.25){ const y=Y((1-1/v)*100); v===1?c.moveTo(X(v),y):c.lineTo(X(v),y); } c.stroke();
  c.setLineDash([6,4]); c.strokeStyle=r.up?THEME.force:THEME.good; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,Y(r.prot)); c.lineTo(gx+gw,Y(r.prot)); c.stroke(); c.setLineDash([]);
  const pr=fin?1:0.6+0.4*Math.abs(Math.sin(t*3)); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.r0),Y(r.h),6+3*pr,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; [0,50,100].forEach(v=>c.fillText(v+' %',gx-4,Y(v)+4));
  c.textAlign='center'; [1,5,10,15,20].forEach(v=>c.fillText(String(v),X(v),gb+14)); c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText('R₀',gx+gw/2,gb+28);
  label(c,tx('c.line',{p:fmt(r.prot,1)}),gx+gw/2,clamp(Y(r.prot)+(r.prot>60?16:-14),gt+4,gb-10),r.up?THEME.force:THEME.good,12);
  // ---- the other views of the left panel (schematic, labelled)
  function view(c,vk){ c.fillStyle=THEME.panel; rr(c,10,60,600,470,14); c.fill();
    const T=(s,x,y,col,f,al,mw)=>{ c.fillStyle=col; c.font=f+' '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw||560); };
    if(vk==='ab'){ // one antibody: 2 heavy (H) + 2 light (L) chains joined by S–S bonds; antigens dock at the two tips
      label(c,tx('c.ab'),310,40,THEME.ink,15);
      const cx=200, cy=300, HC='#42a5f5', LC='#ffa726';
      c.lineCap='round'; c.strokeStyle=HC; c.lineWidth=16; c.beginPath(); c.moveTo(cx-8,cy+140); c.lineTo(cx-8,cy+10); c.lineTo(cx-96,cy-110); c.moveTo(cx+8,cy+140); c.lineTo(cx+8,cy+10); c.lineTo(cx+96,cy-110); c.stroke();
      c.strokeStyle=LC; c.lineWidth=12; c.beginPath(); c.moveTo(cx-40,cy-6); c.lineTo(cx-122,cy-118); c.moveTo(cx+40,cy-6); c.lineTo(cx+122,cy-118); c.stroke();
      c.strokeStyle=THEME.gold; c.lineWidth=3; [[cx-8,cy+40,cx+8,cy+40],[cx-8,cy+58,cx+8,cy+58],[cx-30,cy-30,cx-48,cy-20],[cx+30,cy-30,cx+48,cy-20]].forEach(([a,b,d,e])=>{ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); });
      const k=fin?1:clamp((t%5)/2.5,0,1);
      [[-1],[1]].forEach(([sx])=>{ const tx0=cx+sx*112, ty0=cy-132, ax=tx0+sx*80*(1-k), ay=ty0-70*(1-k); c.fillStyle='#ef5350'; c.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4, rr2=i%2?14:20; c.lineTo(ax+Math.cos(a)*rr2,ay-16+Math.sin(a)*rr2); } c.closePath(); c.fill(); });
      label(c,tx('c.H'),cx+60,cy+110,HC,13,'left'); label(c,tx('c.L'),cx-176,cy-30,LC,13,'left'); label(c,tx('c.ss'),cx+20,cy+50,THEME.gold,12,'left');
      label(c,tx('c.site'),cx,cy-200,'#ef5350',13); label(c,'H₂L₂',cx,cy+170,THEME.ink,16);
      // lymphoid organs and the two kinds of lymphocytes
      const lx=400; c.fillStyle='rgba(128,128,128,0.15)'; rr(c,lx-8,96,212,420,10); c.fill();
      T(tx('c.prim'),lx,118,THEME.gold,'800 13px','left',196); T(tx('c.prim1'),lx,142,THEME.ink,'600 12px','left',196); T(tx('c.prim2'),lx,164,THEME.ink,'600 12px','left',196);
      T(tx('c.sec'),lx,204,THEME.gold,'800 13px','left',196); ['c.sec1','c.sec2','c.sec3','c.sec4'].forEach((k2,i)=>T(tx(k2),lx,228+i*22,THEME.ink,'600 12px','left',196));
      c.fillStyle='#ab47bc'; c.beginPath(); c.arc(lx+14,356,12,0,7); c.fill(); T(tx('c.bcell'),lx+34,356,THEME.ink,'700 12px','left',170);
      c.fillStyle='#26a69a'; c.beginPath(); c.arc(lx+14,410,12,0,7); c.fill(); T(tx('c.tcell'),lx+34,410,THEME.ink,'700 12px','left',170);
      T(tx('c.humo'),lx,456,THEME.muted,'700 11px','left',196); T(tx('c.cmi'),lx,480,THEME.muted,'700 11px','left',196); }
    else { // primary and secondary (booster) response: antibody level against days
      label(c,tx('c.resp'),310,40,THEME.ink,15);
      const gx=70, gw=500, gt=120, gb=440, X=d=>gx+gw*d/60, Y=v=>gb-(gb-gt)*v/100, sh=fin?60:Math.min(60,(t%8)*9);
      const g1=d=>28*Math.exp(-Math.pow((d-14)/5,2)), lv=d=>g1(d)+(d<30?0:d<36?92*Math.exp(-Math.pow((d-36)/6,2)):92*Math.exp(-(d-36)/30));
      c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=25;v<=100;v+=25){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
      c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt-10); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
      c.fillStyle='rgba(255,201,77,0.18)'; c.fillRect(X(0),gt,X(20)-X(0),gb-gt); c.fillStyle='rgba(129,199,132,0.18)'; c.fillRect(X(30),gt,X(50)-X(30),gb-gt);
      c.strokeStyle=THEME.force; c.lineWidth=3.5; c.beginPath(); for(let d=0;d<=sh;d+=0.5){ const y=Y(Math.min(100,lv(d))); d?c.lineTo(X(d),y):c.moveTo(X(d),y); } c.stroke();
      T('💉',X(0)+14,gb+30,THEME.ink,'18px'); T('💉',X(30)+14,gb+30,THEME.ink,'18px');
      label(c,tx('c.p1'),X(10),gt+14,THEME.gold,12); label(c,tx('c.p2'),X(40),gt+14,THEME.good,12);
      T(tx('c.days'),gx+gw/2,gb+50,THEME.muted,'700 12px','center',300); T(tx('c.abl'),gx-6,gt-22,THEME.muted,'700 12px','left',300);
      [0,15,30,45,60].forEach(d=>T(String(d),X(d),gb+12,THEME.muted,'700 11px'));
      T(tx('c.mem'),310,512,THEME.ink,'700 13px','center',560); } }
},
problems(p,r){
  const cur={from:true,q:tx('q1',{r:fmt(p.r0),c:fmt(p.cov),e:fmt(p.eff)}),steps:[tx('s1a',{r:fmt(p.r0),h:fmt(r.h,1)}),tx('s1b',{c:fmt(p.cov),e:fmt(p.eff),p:fmt(r.prot,1)}),`R = ${fmt(p.r0)} × (1 − ${fmt(r.prot/100,3)}) = ${fmt(r.re,2)}`],
    ans:tx(r.up?'a1.up':'a1.down',{h:fmt(r.h,1),re:fmt(r.re,2)})};
  const r2=pick([2,3,4,5,10,20]), h2=fmt((1-1/r2)*100,1);
  const q2={q:tx('q2',{r:r2}),steps:['H = 1 − 1/R₀',`1 − 1/${r2} = ${fmt(1-1/r2,3)} = ${h2} %`],ans:tx('a2',{h:h2})};
  const [r3,e3]=pick([[4,90],[5,90],[4,80],[5,95],[10,95],[3,80]]), h3=(1-1/r3)*100, n3=fmt(h3/e3*100,1);
  const q3={q:tx('q3',{r:r3,e:e3}),steps:[`H = 1 − 1/${r3} = ${fmt(h3,1)} %`,tx('s3b',{h:fmt(h3,1),e:e3,n:n3})],ans:tx('a3',{n:n3})};
  const r4=pick([10,12,15,18]), p4=pick([80,85,90,95]), re4=r4*(1-p4/100);
  const q4={q:tx('q4',{r:r4,p:p4}),steps:['R = R₀ × (1 − p)',`${r4} × (1 − ${fmt(p4/100,2)}) = ${fmt(re4,2)}`],ans:tx(re4>1?'a4.up':'a4.down',{re:fmt(re4,2)})};
  const k5=pick([0,1,2,3,4,5]), g5=[0,0,1,1,2,3][k5];
  const q5={q:tx('q5',{s:tx('im.'+k5)}),steps:[tx('s5a'),tx('ig.'+g5)],ans:tx('in.'+g5)};
  const [p6,d6,m6,e6]=pick([[20,14,10,5],[10,12,8,4],[25,14,6,6],[16,10,10,4]]), s6=p6*m6;
  const q6={q:tx('q6',{p:p6,d:d6,m:m6,e:e6}),steps:[`${p6} × ${m6} = ${s6}`,`${p6} ÷ ${d6} = ${fmt(p6/d6,1)} · ${s6} ÷ ${e6} = ${fmt(s6/e6,1)}`,tx('s6c')],ans:tx('a6',{s:s6,r1:fmt(p6/d6,1),r2:fmt(s6/e6,1)})};
  const n7=pick([5,10,25,40,100]);
  const q7={q:tx('q7',{n:n7}),steps:[tx('s7a'),`H: 2 × ${n7} = ${2*n7} · L: 2 × ${n7} = ${2*n7} · ${tx('s7b')} 2 × ${n7} = ${2*n7}`],ans:tx('a7',{h:2*n7,l:2*n7,s:2*n7})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), m=/r\s*[0₀]\s*(?:=|:|is|of|es|de)?\s*(\d+(?:\.\d+)?)/.exec(low);
  if(m){ setP('r0',+m[1]); nums.forEach(n=>{ if(n.at>=m.index&&n.at<m.index+m[0].length) n.kind='used'; }); }
  const pct=[];
  nums.forEach(n=>{ if(n.kind) return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(/^%/.test(a)||x.has(a.slice(0,12),x.KW.pctw)) pct.push(n); });
  pct.forEach(n=>{ const a=low.slice(n.at,n.at+18), b=low.slice(Math.max(0,n.at-16),n.at);
    if(x.has(a.replace(/^[\d.]+\s*%?/,'').slice(0,14),x.KW.effw)||x.has(b,x.KW.effw)) setP('eff',n.v); else setP('cov',n.v); n.kind='used'; });
  if(!m){ const b=nums.filter(n=>!n.kind&&n.v>=1.1&&n.v<=20); if(b.length===1){ setP('r0',b[0].v); b[0].kind='used'; } }
  const K=x.KW||{}, vw=x.has(q,K.vab||[])?1:x.has(q,K.vresp||[])?2:-1; if(vw>0) setP('v',VW[vw],tx('und.v',{v:tx('vw.'+VK[vw])})); },
tests:[
  ["en","measles in a school: R0 = 15, 90% vaccinated, vaccine 97% effective","measles",{"r0":15,"cov":90,"eff":97}],
  ["en","flu season: R0 1.5, 40% got the flu shot, 60% effective","flu",{"r0":1.5,"cov":40,"eff":60}],
  ["en","pulse polio drive: R0 6, 95% of children vaccinated, 90% effective","polio",{"r0":6,"cov":95,"eff":90}],
  ["en","chickenpox in class: herd immunity with R0 10, 80% vaccinated, 90% effective vaccine","pox",{"r0":10,"cov":80,"eff":90}],
  ["es","sarampión en una escuela: R0 = 15, 90% vacunados, vacuna eficaz al 97%","measles",{"r0":15,"cov":90,"eff":97}],
  ["es","varicela en clase: inmunidad de grupo, R0 10, 80% vacunados, eficacia 90%","pox",{"r0":10,"cov":80,"eff":90}],
  ["hi","स्कूल में खसरा: R0 = 15, 90% बच्चों को टीका, टीका 97% प्रभावी","measles",{"r0":15,"cov":90,"eff":97}],
  ["hi","पल्स पोलियो अभियान: R0 6, 95% बच्चों का टीकाकरण, 90% प्रभावी","polio",{"r0":6,"cov":95,"eff":90}],
  ["te","పల్స్ పోలియో: R0 6, 95% పిల్లలకు టీకా, 90% ప్రభావవంతం","polio",{"r0":6,"cov":95,"eff":90}],
  ["te","ఫ్లూ కాలం: R0 1.5, 40% మందికి టీకా, 60% ప్రభావవంతం","flu",{"r0":1.5,"cov":40,"eff":60}],
  ["ta","வகுப்பில் சின்னம்மை: R0 10, 80% பேருக்குத் தடுப்பூசி, 90% பயனுள்ளது","pox",{"r0":10,"cov":80,"eff":90}],
  ["ta","பள்ளியில் தட்டம்மை: R0 15, 90% தடுப்பூசி, 97% பயனுள்ளது","measles",{"r0":15,"cov":90,"eff":97}],
  ["kn","ಫ್ಲೂ ಕಾಲ: R0 1.5, 40% ಜನರಿಗೆ ಲಸಿಕೆ, 60% ಪರಿಣಾಮಕಾರಿ","flu",{"r0":1.5,"cov":40,"eff":60}],
  ["kn","ತರಗತಿಯಲ್ಲಿ ಸೀತಾಳೆ ಸಿಡುಬು: R0 10, 80% ಲಸಿಕೆ, 90% ಪರಿಣಾಮಕಾರಿ","pox",{"r0":10,"cov":80,"eff":90}],
  ["en","mumps antibodies: antibody structure H2L2, R0 5, 85% vaccinated, vaccine 88% effective","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["en","rubella booster dose and memory cells: secondary response, R0 6, 90% vaccinated, 97% effective","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}],
  ["es","paperas y anticuerpos: estructura del anticuerpo, R0 5, 85% vacunados, eficacia 88%","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["es","rubéola, dosis de refuerzo y células de memoria: R0 6, 90% vacunados, eficacia 97%","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}],
  ["hi","कंठमाला और प्रतिरक्षी की संरचना: R0 5, 85% टीका, 88% प्रभावी","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["hi","रूबेला की बूस्टर खुराक और स्मृति कोशिकाएँ: R0 6, 90% टीका, 97% प्रभावी","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}],
  ["te","గవదబిళ్లలు, ప్రతిరక్షకం నిర్మాణం: R0 5, 85% టీకా, 88% ప్రభావవంతం","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["te","రుబెల్లా బూస్టర్ మోతాదు, జ్ఞాపక కణాలు: R0 6, 90% టీకా, 97% ప్రభావవంతం","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}],
  ["ta","பொன்னுக்கு வீங்கி, எதிர்ப்பொருள் அமைப்பு: R0 5, 85% தடுப்பூசி, 88% பயனுள்ளது","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["ta","ருபெல்லா ஊக்குவிப்பு மருந்தளவு, நினைவு செல்கள்: R0 6, 90% தடுப்பூசி, 97% பயனுள்ளது","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}],
  ["kn","ಮಂಗನಬಾವು, ಪ್ರತಿಕಾಯದ ರಚನೆ: R0 5, 85% ಲಸಿಕೆ, 88% ಪರಿಣಾಮಕಾರಿ","mumps",{"r0":5,"cov":85,"eff":88,"v":"Y"}],
  ["kn","ರುಬೆಲ್ಲಾ ಬೂಸ್ಟರ್ ಡೋಸ್ ಮತ್ತು ಸ್ಮರಣ ಕೋಶಗಳು: R0 6, 90% ಲಸಿಕೆ, 97% ಪರಿಣಾಮಕಾರಿ","rubella",{"r0":6,"cov":90,"eff":97,"v":"📈"}]
],
i18n:{
 en:{
  "sw.i.measles":"One child brings measles into a school of 100.","sw.i.flu":"Flu season: one sick person comes into a group of 100.","sw.i.polio":"A pulse polio drive: what if one case of polio appeared in a group of 100?","sw.i.pox":"One child brings chickenpox into a class.","sw.i.mumps":"One child brings mumps into a group of 100. (The view shows an antibody: a Y-shaped protein that grabs the germ.)","sw.i.rubella":"At school, children get a rubella booster (a second dose). (The view shows how the body answers the first and second dose.)","sw.r0":"If nobody were protected, each sick person would infect <b>{R}</b> others.","sw.vac":"A <b>vaccine</b> trains the body's defence (immune) system to make antibodies (proteins that grab a germ) before the real germ arrives. Protected people do not pass the germ on.","sw.herd":"To stop the outbreak, 1 − 1 ÷ {R} = <b>{h} %</b> of people must be protected (<b>herd immunity</b>).","sw.prot":"{cov} % vaccinated × {eff} % of them really protected = <b>{prot} %</b> protected.","sw.never":"Even with everyone vaccinated, a {eff} % vaccine cannot reach {h} %: a better vaccine or a second dose is needed.","sw.need":"To reach {h} % with this vaccine, about {need} % of people must be vaccinated.","sw.fever":"If you have a fever, rest and see a doctor if it gets worse.","sw.try":"Try it: move the \"people vaccinated\" slider until the dashed \"protected\" line on the graph turns green (outbreak dies out).","sw.re.1g0":"Each case now infects {R} × {q} = <b>{re}</b> person, so the outbreak <b>grows</b>: no one else falls ill.","sw.re.1gn":"Each case now infects {R} × {q} = <b>{re}</b> person, so the outbreak <b>grows</b>: about {ill} of 100 fall ill.","sw.re.1d0":"Each case now infects {R} × {q} = <b>{re}</b> person, so the outbreak <b>dies out</b>: no one else falls ill.","sw.re.1dn":"Each case now infects {R} × {q} = <b>{re}</b> person, so the outbreak <b>dies out</b>: about {ill} of 100 fall ill.","sw.re.ng0":"Each case now infects {R} × {q} = <b>{re}</b> people, so the outbreak <b>grows</b>: no one else falls ill.","sw.re.ngn":"Each case now infects {R} × {q} = <b>{re}</b> people, so the outbreak <b>grows</b>: about {ill} of 100 fall ill.","sw.re.nd0":"Each case now infects {R} × {q} = <b>{re}</b> people, so the outbreak <b>dies out</b>: no one else falls ill.","sw.re.ndn":"Each case now infects {R} × {q} = <b>{re}</b> people, so the outbreak <b>dies out</b>: about {ill} of 100 fall ill.",
  "name":"Immunity & Vaccines",
  "fsub":"herd immunity threshold: share of people who must be immune = 1 − 1 ÷ R₀ (R₀ = people one case infects when nobody is immune)",
  "idea":"A vaccine trains the immune system to make antibodies before the real germ arrives. When enough people are immune, each case passes the germ to fewer than one new person and the outbreak dies out — this also protects babies and people who cannot be vaccinated.",
  "p.r0":"R₀ (people one case infects)","p.cov":"people vaccinated","p.eff":"vaccine effectiveness",
  "ex.measles":"🏫 Measles in a school","ex.flu":"🤧 Flu season","ex.polio":"💧 Pulse polio drive","ex.pox":"🧒 Chickenpox in a class",
  "v.h":"herd immunity threshold","v.prot":"protected now","v.re":"new cases per case (R)","v.out":"outbreak","v.need":"must be vaccinated","v.ill":"fall ill (of 100)",
  "o.up":"grows","o.down":"dies out","o.never":"more than 100 %",
  "c.case":"first case","c.ill":"ill: {n} of {t}","c.prot":"vaccinated, protected","c.fail":"vaccinated, not protected","c.open":"not immune","c.sick":"ill","c.line":"protected {p} %",
  "t1":"With R₀ = {r}, one case infects {r} people when nobody is immune. To stop it, 1 − 1/{r} = {h} % must be immune.",
  "t2.up":"{c} % vaccinated × {e} % effective = {p} % protected. Each case still infects {re} people, so the outbreak grows.",
  "t2.down":"{c} % vaccinated × {e} % effective = {p} % protected. Each case now infects only {re} people, so the outbreak dies out.",
  "t3.measles":"Measles is one of the most catching diseases (R₀ 12–18): about 95 % must be immune, so children get two doses.",
  "t3.flu":"Flu changes every year, so the vaccine is updated every year. If you have a fever, rest at home and see a doctor if it gets worse.",
  "t3.polio":"Polio drops at the booth protect each child — and when almost every child gets them, the virus has nowhere to go. That is how India became polio-free.",
  "t3.pox":"Ask: why do some children still catch chickenpox in a class where most are vaccinated?",
  "t4":"To reach {h} % immune with this vaccine, about {n} % of people must be vaccinated.",
  "t4.no":"Even 100 % vaccinated is not enough to reach {h} % with a {e} % effective vaccine: a better vaccine or a second dose is needed.",
  "q1":"On the board: R₀ = {r}, {c} % vaccinated, vaccine {e} % effective. Find the herd immunity threshold and the new cases per case (R).",
  "s1a":"Threshold H = 1 − 1/{r} = {h} %",
  "s1b":"Protected p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, so the outbreak grows","a1.down":"H = {h} %; R = {re} < 1, so the outbreak dies out",
  "q2":"A disease has R₀ = {r}. What share of people must be immune for herd immunity?",
  "a2":"{h} % of people",
  "q3":"A disease has R₀ = {r}. The vaccine is {e} % effective. What share of people must be vaccinated?",
  "s3b":"Vaccinated share = {h} % ÷ {e} % = {n} %",
  "a3":"about {n} % of people",
  "q4":"A disease has R₀ = {r}. {p} % of people are protected by a vaccine. How many people does each case infect now? Does the outbreak grow?",
  "a4.up":"R = {re}: more than 1, so it grows","a4.down":"R = {re}: less than 1, so it dies out",
  "p.v":"view","vw.pop":"the crowd",
  "vw.ab":"antibody and lymphoid organs","vw.resp":"primary and secondary response",
  "ex.mumps":"🧬 Mumps antibodies","ex.rubella":"💉 Rubella booster at school",
  "t3.mumps":"Mumps: B-cells make antibodies that fit the virus like a key in a lock. A baby also gets ready-made antibodies from the mother through the placenta (IgG) and in colostrum, the first milk (IgA): passive immunity that lasts only a few months.","t3.rubella":"Rubella: the first dose gives a slow, weak primary response, but leaves memory cells. The booster dose meets those memory cells and gives a fast, strong secondary (anamnestic) response.",
  "t5":"Innate immunity is present at birth: physical barriers (skin, mucus), physiological barriers (stomach acid, saliva, tears), cellular barriers (neutrophils, monocytes, natural killer cells, macrophages) and cytokine barriers (interferons). Acquired immunity is specific and has memory.","t6":"Active immunity: your own body makes antibodies after an infection or a vaccine; it is slow but lasts long. Passive immunity: ready-made antibodies are given, such as the mother's antibodies, antitoxin or snake antivenom; it acts fast but is short-lived.",
  "t7.pop":"Vaccination and immunisation: a vaccine carries inactivated or weakened pathogens (or their proteins); it trains B and T cells and leaves memory cells, so a later infection meets a quick, strong response.","t7.ab":"An antibody is a Y-shaped protein made of four chains, two heavy and two light (H₂L₂), joined by S–S bonds. The tips bind the antigen. Types: IgA, IgM, IgE, IgG. Antibodies in the blood give humoral immunity.",
  "t7.resp":"The first meeting with an antigen gives a low, slow primary response; a second meeting gives a high, fast secondary response because memory B and T cells remember it.","t8":"Lymphoid organs: lymphocytes form and mature in the primary organs (bone marrow, thymus) and meet antigens in the secondary organs (spleen, lymph nodes, tonsils, Peyer's patches, appendix, MALT). B-cells make antibodies; T-cells give cell-mediated immunity, which is why transplanted organs can be rejected.",
  "c.ab":"one antibody: H₂L₂","c.H":"heavy chain",
  "c.L":"light chain","c.ss":"S–S bonds",
  "c.site":"antigen-binding sites","c.prim":"primary lymphoid organs",
  "c.prim1":"bone marrow","c.prim2":"thymus",
  "c.sec":"secondary lymphoid organs","c.sec1":"spleen",
  "c.sec2":"lymph nodes","c.sec3":"tonsils, Peyer's patches",
  "c.sec4":"appendix, MALT","c.bcell":"B-cells → antibodies",
  "c.tcell":"T-cells → kill infected cells","c.humo":"antibodies in blood: humoral",
  "c.cmi":"T-cells: cell-mediated","c.resp":"antibody level after two doses",
  "c.p1":"primary","c.p2":"secondary",
  "c.days":"days","c.abl":"antibody level",
  "c.mem":"memory cells make the second response fast and strong","q5":"What kind of immunity is this? {s}",
  "s5a":"Ask: did the body make its own antibodies (active), receive ready-made ones (passive), or is it a defence present from birth (innate)?","im.0":"A child recovers from chickenpox and does not get it again.",
  "im.1":"A child gets the polio vaccine and makes antibodies.","im.2":"A baby gets IgA antibodies in colostrum, the first milk.",
  "im.3":"A snakebite patient is given antivenom (ready-made antibodies).","im.4":"Skin and the mucus lining the airways stop germs from entering.",
  "im.5":"Neutrophils and macrophages swallow and destroy microbes.","ig.0":"The body made its own antibodies and memory cells.",
  "ig.1":"Ready-made antibodies were received; no memory cells.","ig.2":"A physical barrier, present from birth.",
  "ig.3":"A cellular barrier, present from birth.","in.0":"active (acquired) immunity",
  "in.1":"passive immunity","in.2":"innate immunity: physical barrier",
  "in.3":"innate immunity: cellular barrier","q6":"After the first dose the antibody level rises to {p} units in {d} days. After the booster it reaches {m} times as much in only {e} days. Find the booster level and the rise per day in each case.",
  "s6c":"Memory cells make the secondary response faster and stronger.","a6":"{s} units; {r1} vs {r2} units per day",
  "q7":"A sample has {n} antibody molecules, each H₂L₂. How many heavy chains, light chains and antigen-binding sites are there?","s7a":"Each antibody has 2 heavy chains, 2 light chains and 2 antigen-binding sites.",
  "s7b":"sites:","a7":"{h} heavy chains, {l} light chains, {s} binding sites",
  "und.v":"view: {v}"
 },
 es:{
  "sw.i.measles":"Un niño lleva el sarampión a una escuela de 100.","sw.i.flu":"Temporada de gripe: una persona enferma llega a un grupo de 100.","sw.i.polio":"Una campaña de vacunación contra la polio: ¿y si apareciera un caso de polio en un grupo de 100?","sw.i.pox":"Un niño lleva la varicela a una clase.","sw.i.mumps":"Un niño lleva las paperas a un grupo de 100. (La vista muestra un anticuerpo: una proteína con forma de Y que atrapa al microbio).","sw.i.rubella":"En la escuela, los niños reciben un refuerzo contra la rubéola (una segunda dosis). (La vista muestra cómo responde el cuerpo a la primera y a la segunda dosis).","sw.r0":"Si nadie estuviera protegido, cada enfermo contagiaría a <b>{R}</b> personas más.","sw.vac":"Una <b>vacuna</b> entrena el sistema de defensa (inmunitario) del cuerpo para fabricar anticuerpos (proteínas que atrapan a un microbio) antes de que llegue el microbio de verdad. Las personas protegidas no transmiten el microbio.","sw.herd":"Para frenar el brote, 1 − 1 ÷ {R} = <b>{h} %</b> de las personas deben estar protegidas (<b>inmunidad de grupo</b>).","sw.prot":"{cov} % vacunados × {eff} % de ellos realmente protegidos = <b>{prot} %</b> protegidos.","sw.never":"Aunque todos se vacunen, una vacuna con una eficacia del {eff} % no puede llegar al {h} %: hace falta una vacuna mejor o una segunda dosis.","sw.need":"Para llegar al {h} % con esta vacuna, hay que vacunar a cerca del {need} % de las personas.","sw.fever":"Si tienes fiebre, descansa y ve al médico si empeora.","sw.try":"Pruébalo: mueve el control \"personas vacunadas\" hasta que la línea discontinua de \"protegidos\" de la gráfica se ponga verde (el brote se apaga).","sw.re.1g0":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> persona, así que el brote <b>crece</b>: nadie más enferma.","sw.re.1gn":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> persona, así que el brote <b>crece</b>: enferman unos {ill} de 100.","sw.re.1d0":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> persona, así que el brote <b>se apaga</b>: nadie más enferma.","sw.re.1dn":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> persona, así que el brote <b>se apaga</b>: enferman unos {ill} de 100.","sw.re.ng0":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> personas, así que el brote <b>crece</b>: nadie más enferma.","sw.re.ngn":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> personas, así que el brote <b>crece</b>: enferman unos {ill} de 100.","sw.re.nd0":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> personas, así que el brote <b>se apaga</b>: nadie más enferma.","sw.re.ndn":"Ahora cada caso contagia a {R} × {q} = <b>{re}</b> personas, así que el brote <b>se apaga</b>: enferman unos {ill} de 100.",
  "name":"Inmunidad y vacunas",
  "fsub":"umbral de inmunidad de grupo: parte de la población que debe ser inmune = 1 − 1 ÷ R₀ (R₀ = personas que contagia un caso cuando nadie es inmune)",
  "idea":"Una vacuna entrena al sistema inmunitario para fabricar anticuerpos antes de que llegue el germen real. Cuando hay suficientes personas inmunes, cada caso contagia a menos de una persona nueva y el brote se apaga; así también se protege a los bebés y a quienes no pueden vacunarse.",
  "p.r0":"R₀ (personas que contagia un caso)","p.cov":"personas vacunadas","p.eff":"eficacia de la vacuna",
  "ex.measles":"🏫 Sarampión en una escuela","ex.flu":"🤧 Temporada de gripe","ex.polio":"💧 Campaña de vacunación contra la polio","ex.pox":"🧒 Varicela en una clase",
  "v.h":"umbral de inmunidad de grupo","v.prot":"protegidos ahora","v.re":"casos nuevos por caso (R)","v.out":"el brote","v.need":"deben vacunarse","v.ill":"enferman (de 100)",
  "o.up":"crece","o.down":"se apaga","o.never":"más del 100 %",
  "c.case":"primer caso","c.ill":"enfermos: {n} de {t}","c.prot":"vacunado, protegido","c.fail":"vacunado, no protegido","c.open":"no inmune","c.sick":"enfermo","c.line":"protegidos {p} %",
  "t1":"Con R₀ = {r}, un caso contagia a {r} personas si nadie es inmune. Para frenarlo, debe ser inmune 1 − 1/{r} = {h} %.",
  "t2.up":"{c} % vacunados × {e} % de eficacia = {p} % protegidos. Cada caso aún contagia a {re} personas, así que el brote crece.",
  "t2.down":"{c} % vacunados × {e} % de eficacia = {p} % protegidos. Cada caso contagia ahora solo a {re} personas, así que el brote se apaga.",
  "t3.measles":"El sarampión es de las enfermedades más contagiosas (R₀ 12–18): debe ser inmune cerca del 95 %, por eso los niños reciben dos dosis.",
  "t3.flu":"La gripe cambia cada año, así que la vacuna se actualiza cada año. Si tienes fiebre, descansa en casa y ve al médico si empeora.",
  "t3.polio":"Las gotas contra la polio protegen a cada niño, y cuando casi todos las reciben, el virus no tiene adónde ir. Así India quedó libre de polio.",
  "t3.pox":"Pregunta: ¿por qué algunos niños aún se contagian de varicela en una clase donde casi todos están vacunados?",
  "t4":"Para llegar al {h} % de inmunes con esta vacuna, debe vacunarse cerca del {n} % de la población.",
  "t4.no":"Ni vacunando al 100 % se llega al {h} % con una vacuna de {e} % de eficacia: hace falta una vacuna mejor o una segunda dosis.",
  "q1":"En la pizarra: R₀ = {r}, {c} % vacunados, vacuna con {e} % de eficacia. Halla el umbral de inmunidad de grupo y los casos nuevos por caso (R).",
  "s1a":"Umbral H = 1 − 1/{r} = {h} %",
  "s1b":"Protegidos p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, así que el brote crece","a1.down":"H = {h} %; R = {re} < 1, así que el brote se apaga",
  "q2":"Una enfermedad tiene R₀ = {r}. ¿Qué parte de la población debe ser inmune para la inmunidad de grupo?",
  "a2":"el {h} % de la población",
  "q3":"Una enfermedad tiene R₀ = {r}. La vacuna tiene un {e} % de eficacia. ¿Qué parte de la población debe vacunarse?",
  "s3b":"Parte vacunada = {h} % ÷ {e} % = {n} %",
  "a3":"cerca del {n} % de la población",
  "q4":"Una enfermedad tiene R₀ = {r}. El {p} % de la población está protegido por una vacuna. ¿A cuántas personas contagia ahora cada caso? ¿Crece el brote?",
  "a4.up":"R = {re}: mayor que 1, crece","a4.down":"R = {re}: menor que 1, se apaga",
  "p.v":"vista","vw.pop":"la población",
  "vw.ab":"anticuerpo y órganos linfoides","vw.resp":"respuesta primaria y secundaria",
  "ex.mumps":"🧬 Anticuerpos contra las paperas","ex.rubella":"💉 Refuerzo de rubéola en la escuela",
  "t3.mumps":"Paperas: los linfocitos B fabrican anticuerpos que encajan con el virus como una llave en su cerradura. Un bebé también recibe anticuerpos ya hechos de la madre por la placenta (IgG) y en el calostro, la primera leche (IgA): inmunidad pasiva que dura solo unos meses.","t3.rubella":"Rubéola: la primera dosis da una respuesta primaria lenta y débil, pero deja células de memoria. La dosis de refuerzo encuentra esas células y da una respuesta secundaria (anamnésica) rápida y fuerte.",
  "t5":"La inmunidad innata existe desde el nacimiento: barreras físicas (piel, moco), fisiológicas (ácido del estómago, saliva, lágrimas), celulares (neutrófilos, monocitos, células asesinas naturales, macrófagos) y de citocinas (interferones). La inmunidad adquirida es específica y tiene memoria.","t6":"Inmunidad activa: el propio cuerpo fabrica anticuerpos tras una infección o una vacuna; es lenta pero dura mucho. Inmunidad pasiva: se reciben anticuerpos ya hechos, como los de la madre, una antitoxina o el suero antiofídico; actúa rápido pero dura poco.",
  "t7.pop":"Vacunación e inmunización: una vacuna lleva patógenos inactivados o debilitados (o sus proteínas); entrena a los linfocitos B y T y deja células de memoria, así que una infección posterior encuentra una respuesta rápida y fuerte.","t7.ab":"Un anticuerpo es una proteína en forma de Y con cuatro cadenas, dos pesadas y dos ligeras (H₂L₂), unidas por puentes S–S. Las puntas se unen al antígeno. Tipos: IgA, IgM, IgE, IgG. Los anticuerpos de la sangre dan la inmunidad humoral.",
  "t7.resp":"El primer encuentro con un antígeno da una respuesta primaria baja y lenta; un segundo encuentro da una respuesta secundaria alta y rápida porque los linfocitos B y T de memoria lo recuerdan.","t8":"Órganos linfoides: los linfocitos se forman y maduran en los órganos primarios (médula ósea, timo) y encuentran antígenos en los secundarios (bazo, ganglios linfáticos, amígdalas, placas de Peyer, apéndice, MALT). Los linfocitos B fabrican anticuerpos; los T dan la inmunidad celular, por eso se pueden rechazar los órganos trasplantados.",
  "c.ab":"un anticuerpo: H₂L₂","c.H":"cadena pesada",
  "c.L":"cadena ligera","c.ss":"puentes S–S",
  "c.site":"sitios de unión al antígeno","c.prim":"órganos linfoides primarios",
  "c.prim1":"médula ósea","c.prim2":"timo",
  "c.sec":"órganos linfoides secundarios","c.sec1":"bazo",
  "c.sec2":"ganglios linfáticos","c.sec3":"amígdalas, placas de Peyer",
  "c.sec4":"apéndice, MALT","c.bcell":"linfocitos B → anticuerpos",
  "c.tcell":"linfocitos T → matan células infectadas","c.humo":"anticuerpos en sangre: humoral",
  "c.cmi":"linfocitos T: celular","c.resp":"nivel de anticuerpos tras dos dosis",
  "c.p1":"primaria","c.p2":"secundaria",
  "c.days":"días","c.abl":"nivel de anticuerpos",
  "c.mem":"las células de memoria hacen la segunda respuesta rápida y fuerte","q5":"¿Qué tipo de inmunidad es esta? {s}",
  "s5a":"Pregunta: ¿el cuerpo fabricó sus anticuerpos (activa), los recibió ya hechos (pasiva) o es una defensa presente desde el nacimiento (innata)?","im.0":"Un niño se cura de la varicela y no vuelve a tenerla.",
  "im.1":"Un niño recibe la vacuna de la polio y fabrica anticuerpos.","im.2":"Un bebé recibe anticuerpos IgA en el calostro, la primera leche.",
  "im.3":"A un paciente mordido por una serpiente se le da suero antiofídico (anticuerpos ya hechos).","im.4":"La piel y el moco de las vías respiratorias impiden que entren los gérmenes.",
  "im.5":"Los neutrófilos y macrófagos engullen y destruyen microbios.","ig.0":"El cuerpo fabricó sus propios anticuerpos y células de memoria.",
  "ig.1":"Recibió anticuerpos ya hechos; no hay células de memoria.","ig.2":"Una barrera física, presente desde el nacimiento.",
  "ig.3":"Una barrera celular, presente desde el nacimiento.","in.0":"inmunidad activa (adquirida)",
  "in.1":"inmunidad pasiva","in.2":"inmunidad innata: barrera física",
  "in.3":"inmunidad innata: barrera celular","q6":"Tras la primera dosis el nivel de anticuerpos sube a {p} unidades en {d} días. Tras el refuerzo llega a {m} veces más en solo {e} días. Halla el nivel tras el refuerzo y la subida por día en cada caso.",
  "s6c":"Las células de memoria hacen la respuesta secundaria más rápida y fuerte.","a6":"{s} unidades; {r1} frente a {r2} unidades por día",
  "q7":"Una muestra tiene {n} moléculas de anticuerpo, cada una H₂L₂. ¿Cuántas cadenas pesadas, cadenas ligeras y sitios de unión al antígeno hay?","s7a":"Cada anticuerpo tiene 2 cadenas pesadas, 2 ligeras y 2 sitios de unión al antígeno.",
  "s7b":"sitios:","a7":"{h} cadenas pesadas, {l} ligeras, {s} sitios de unión",
  "und.v":"vista: {v}"
 },
 hi:{
  "sw.i.measles":"एक बच्चा 100 बच्चों के स्कूल में खसरा ले आता है।","sw.i.flu":"फ़्लू का मौसम: एक बीमार व्यक्ति 100 लोगों के समूह में आता है।","sw.i.polio":"पल्स पोलियो अभियान: अगर 100 लोगों के समूह में पोलियो का एक रोगी आ जाए तो क्या होगा?","sw.i.pox":"एक बच्चा कक्षा में छोटी माता (चिकनपॉक्स) ले आता है।","sw.i.mumps":"एक बच्चा 100 लोगों के समूह में कंठमाला (मम्प्स) ले आता है। (दृश्य में एक प्रतिरक्षी दिखाया गया है: Y आकार का एक प्रोटीन जो रोगाणु को पकड़ता है।)","sw.i.rubella":"स्कूल में बच्चों को रूबेला का बूस्टर (दूसरी खुराक) लगता है। (दृश्य दिखाता है कि शरीर पहली और दूसरी खुराक पर कैसी प्रतिक्रिया देता है।)","sw.r0":"अगर कोई सुरक्षित न होता, तो हर बीमार व्यक्ति <b>{R}</b> और लोगों को संक्रमित करता।","sw.vac":"<b>टीका</b> शरीर के रक्षा (प्रतिरक्षा) तंत्र को असली रोगाणु आने से पहले ही प्रतिरक्षी (रोगाणु को पकड़ने वाले प्रोटीन) बनाना सिखा देता है। सुरक्षित लोग रोगाणु को आगे नहीं फैलाते।","sw.herd":"प्रकोप रोकने के लिए 1 − 1 ÷ {R} = <b>{h} %</b> लोगों का सुरक्षित होना ज़रूरी है (<b>सामूहिक प्रतिरक्षा</b>)।","sw.prot":"{cov} % को टीका लगा × उनमें से {eff} % सच में सुरक्षित = <b>{prot} %</b> सुरक्षित।","sw.never":"सबको टीका लगने पर भी {eff} % प्रभावशीलता वाला टीका {h} % तक नहीं पहुँच सकता: बेहतर टीका या दूसरी खुराक चाहिए।","sw.need":"इस टीके से {h} % तक पहुँचने के लिए लगभग {need} % लोगों को टीका लगना चाहिए।","sw.fever":"अगर बुखार हो, तो आराम कीजिए, और बढ़ने पर डॉक्टर को दिखाइए।","sw.try":"करके देखिए: \"टीका लगे लोग\" स्लाइडर तब तक खिसकाइए जब तक ग्राफ़ पर टूटी \"सुरक्षित\" रेखा हरी न हो जाए (प्रकोप खत्म)।","sw.re.1g0":"अब हर रोगी {R} × {q} = <b>{re}</b> व्यक्ति को संक्रमित करता है, इसलिए प्रकोप <b>बढ़ता है</b>: और कोई बीमार नहीं होता।","sw.re.1gn":"अब हर रोगी {R} × {q} = <b>{re}</b> व्यक्ति को संक्रमित करता है, इसलिए प्रकोप <b>बढ़ता है</b>: 100 में से लगभग {ill} बीमार पड़ते हैं।","sw.re.1d0":"अब हर रोगी {R} × {q} = <b>{re}</b> व्यक्ति को संक्रमित करता है, इसलिए प्रकोप <b>खत्म हो जाता है</b>: और कोई बीमार नहीं होता।","sw.re.1dn":"अब हर रोगी {R} × {q} = <b>{re}</b> व्यक्ति को संक्रमित करता है, इसलिए प्रकोप <b>खत्म हो जाता है</b>: 100 में से लगभग {ill} बीमार पड़ते हैं।","sw.re.ng0":"अब हर रोगी {R} × {q} = <b>{re}</b> लोगों को संक्रमित करता है, इसलिए प्रकोप <b>बढ़ता है</b>: और कोई बीमार नहीं होता।","sw.re.ngn":"अब हर रोगी {R} × {q} = <b>{re}</b> लोगों को संक्रमित करता है, इसलिए प्रकोप <b>बढ़ता है</b>: 100 में से लगभग {ill} बीमार पड़ते हैं।","sw.re.nd0":"अब हर रोगी {R} × {q} = <b>{re}</b> लोगों को संक्रमित करता है, इसलिए प्रकोप <b>खत्म हो जाता है</b>: और कोई बीमार नहीं होता।","sw.re.ndn":"अब हर रोगी {R} × {q} = <b>{re}</b> लोगों को संक्रमित करता है, इसलिए प्रकोप <b>खत्म हो जाता है</b>: 100 में से लगभग {ill} बीमार पड़ते हैं।",
  "name":"प्रतिरक्षा और टीके",
  "fsub":"सामूहिक प्रतिरक्षा सीमा: प्रतिरक्षित लोगों का आवश्यक भाग = 1 − 1 ÷ R₀ (R₀ = जब कोई प्रतिरक्षित न हो तो एक रोगी से संक्रमित लोग)",
  "idea":"टीका प्रतिरक्षा तंत्र को असली रोगाणु आने से पहले ही प्रतिरक्षी (एंटीबॉडी) बनाना सिखा देता है। जब पर्याप्त लोग प्रतिरक्षित हों, तो हर रोगी एक से कम नए व्यक्ति को रोग देता है और प्रकोप थम जाता है — इससे शिशु और वे लोग भी बचते हैं जिन्हें टीका नहीं लग सकता।",
  "p.r0":"R₀ (एक रोगी से संक्रमित लोग)","p.cov":"टीका लगे लोग","p.eff":"टीके की प्रभावशीलता",
  "ex.measles":"🏫 स्कूल में खसरा","ex.flu":"🤧 फ्लू का मौसम","ex.polio":"💧 पल्स पोलियो अभियान","ex.pox":"🧒 कक्षा में छोटी माता",
  "v.h":"सामूहिक प्रतिरक्षा सीमा","v.prot":"अभी सुरक्षित","v.re":"हर रोगी से नए रोगी (R)","v.out":"प्रकोप","v.need":"टीका लगना ज़रूरी","v.ill":"बीमार (100 में से)",
  "o.up":"बढ़ता है","o.down":"थम जाता है","o.never":"100 % से अधिक",
  "c.case":"पहला रोगी","c.ill":"बीमार: {t} में से {n}","c.prot":"टीका लगा, सुरक्षित","c.fail":"टीका लगा, सुरक्षित नहीं","c.open":"प्रतिरक्षित नहीं","c.sick":"बीमार","c.line":"सुरक्षित {p} %",
  "t1":"R₀ = {r} पर, जब कोई प्रतिरक्षित न हो, एक रोगी {r} लोगों को संक्रमित करता है। इसे रोकने के लिए 1 − 1/{r} = {h} % लोगों का प्रतिरक्षित होना ज़रूरी है।",
  "t2.up":"{c} % को टीका × {e} % प्रभावी = {p} % सुरक्षित। हर रोगी अब भी {re} लोगों को संक्रमित करता है, इसलिए प्रकोप बढ़ता है।",
  "t2.down":"{c} % को टीका × {e} % प्रभावी = {p} % सुरक्षित। हर रोगी अब केवल {re} लोगों को संक्रमित करता है, इसलिए प्रकोप थम जाता है।",
  "t3.measles":"खसरा सबसे तेज़ फैलने वाले रोगों में है (R₀ 12–18): लगभग 95 % का प्रतिरक्षित होना ज़रूरी है, इसलिए बच्चों को दो खुराकें दी जाती हैं।",
  "t3.flu":"फ्लू हर साल बदलता है, इसलिए टीका भी हर साल बदला जाता है। बुखार हो तो घर पर आराम करें और बढ़े तो डॉक्टर को दिखाएँ।",
  "t3.polio":"बूथ पर पोलियो की बूँदें हर बच्चे को बचाती हैं — और जब लगभग हर बच्चे को मिलें, तो विषाणु को फैलने की जगह नहीं मिलती। इसी तरह भारत पोलियो-मुक्त हुआ।",
  "t3.pox":"पूछिए: जिस कक्षा में अधिकतर बच्चों को टीका लगा है, वहाँ भी कुछ बच्चों को छोटी माता क्यों हो जाती है?",
  "t4":"इस टीके से {h} % प्रतिरक्षा पाने के लिए लगभग {n} % लोगों को टीका लगना चाहिए।",
  "t4.no":"{e} % प्रभावी टीके से 100 % टीकाकरण भी {h} % तक नहीं पहुँचाता: बेहतर टीका या दूसरी खुराक चाहिए।",
  "q1":"बोर्ड पर: R₀ = {r}, {c} % को टीका, टीका {e} % प्रभावी। सामूहिक प्रतिरक्षा सीमा और हर रोगी से नए रोगी (R) ज्ञात कीजिए।",
  "s1a":"सीमा H = 1 − 1/{r} = {h} %",
  "s1b":"सुरक्षित p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, इसलिए प्रकोप बढ़ता है","a1.down":"H = {h} %; R = {re} < 1, इसलिए प्रकोप थम जाता है",
  "q2":"एक रोग का R₀ = {r} है। सामूहिक प्रतिरक्षा के लिए कितने प्रतिशत लोगों का प्रतिरक्षित होना ज़रूरी है?",
  "a2":"{h} % लोग",
  "q3":"एक रोग का R₀ = {r} है। टीका {e} % प्रभावी है। कितने प्रतिशत लोगों को टीका लगना चाहिए?",
  "s3b":"टीका लगे लोगों का भाग = {h} % ÷ {e} % = {n} %",
  "a3":"लगभग {n} % लोग",
  "q4":"एक रोग का R₀ = {r} है। {p} % लोग टीके से सुरक्षित हैं। अब हर रोगी कितने लोगों को संक्रमित करता है? क्या प्रकोप बढ़ेगा?",
  "a4.up":"R = {re}: 1 से अधिक, इसलिए बढ़ेगा","a4.down":"R = {re}: 1 से कम, इसलिए थम जाएगा",
  "p.v":"दृश्य","vw.pop":"लोगों का समूह",
  "vw.ab":"प्रतिरक्षी और लसीकाभ अंग","vw.resp":"प्राथमिक और द्वितीयक अनुक्रिया",
  "ex.mumps":"🧬 कंठमाला के प्रतिरक्षी","ex.rubella":"💉 स्कूल में रूबेला बूस्टर",
  "t3.mumps":"कंठमाला: बी-कोशिकाएँ ऐसे प्रतिरक्षी बनाती हैं जो वायरस पर ताले में चाबी की तरह बैठते हैं। शिशु को माँ से अपरा द्वारा (I⁠gG) और खीस यानी पहले दूध में (I⁠gA) बने-बनाए प्रतिरक्षी भी मिलते हैं: यह निष्क्रिय प्रतिरक्षा कुछ ही महीने रहती है।","t3.rubella":"रूबेला: पहली खुराक धीमी, कमज़ोर प्राथमिक अनुक्रिया देती है, पर स्मृति कोशिकाएँ छोड़ जाती है। बूस्टर खुराक इन स्मृति कोशिकाओं से मिलकर तेज़, प्रबल द्वितीयक अनुक्रिया देती है।",
  "t5":"सहज प्रतिरक्षा जन्म से होती है: शारीरिक रोध (त्वचा, श्लेष्मा), कार्यिकीय रोध (आमाशय का अम्ल, लार, आँसू), कोशिकीय रोध (न्यूट्रोफ़िल, मोनोसाइट, प्राकृतिक मारक कोशिकाएँ, महाभक्षकाणु) और साइटोकाइन रोध (इंटरफ़ेरॉन)। उपार्जित प्रतिरक्षा विशिष्ट होती है और उसमें स्मृति होती है।","t6":"सक्रिय प्रतिरक्षा: संक्रमण या टीके के बाद शरीर स्वयं प्रतिरक्षी बनाता है; यह धीमी पर लंबे समय तक रहती है। निष्क्रिय प्रतिरक्षा: बने-बनाए प्रतिरक्षी दिए जाते हैं, जैसे माँ के प्रतिरक्षी, प्रतिआविष या सर्पविष-रोधी; यह तेज़ काम करती है पर थोड़े समय रहती है।",
  "t7.pop":"टीकाकरण और प्रतिरक्षीकरण: टीके में निष्क्रिय या कमज़ोर रोगजनक (या उनके प्रोटीन) होते हैं; यह बी और टी कोशिकाओं को प्रशिक्षित कर स्मृति कोशिकाएँ छोड़ता है, इसलिए बाद के संक्रमण पर तेज़, प्रबल अनुक्रिया होती है।","t7.ab":"प्रतिरक्षी Y आकार का प्रोटीन है जिसमें चार शृंखलाएँ होती हैं, दो भारी और दो हल्की (H₂L₂), जो S–S बंधों से जुड़ी हैं। सिरे प्रतिजन से जुड़ते हैं। प्रकार: I⁠gA, I⁠gM, I⁠gE, I⁠gG। रक्त के प्रतिरक्षी तरल (ह्यूमोरल) प्रतिरक्षा देते हैं।",
  "t7.resp":"प्रतिजन से पहली भेंट धीमी, कम प्राथमिक अनुक्रिया देती है; दूसरी भेंट तेज़, ऊँची द्वितीयक अनुक्रिया देती है क्योंकि स्मृति बी और टी कोशिकाएँ उसे याद रखती हैं।","t8":"लसीकाभ अंग: लसीकाणु प्राथमिक अंगों (अस्थि मज्जा, थाइमस) में बनते और परिपक्व होते हैं और द्वितीयक अंगों (प्लीहा, लसीका गाँठें, टॉन्सिल, पेयर के पैच, परिशेषिका, म्यूकोसा से जुड़ा लसीकाभ ऊतक) में प्रतिजनों से मिलते हैं। बी-कोशिकाएँ प्रतिरक्षी बनाती हैं; टी-कोशिकाएँ कोशिका-माध्यित प्रतिरक्षा देती हैं, इसी से प्रत्यारोपित अंग अस्वीकार हो सकते हैं।",
  "c.ab":"एक प्रतिरक्षी: H₂L₂","c.H":"भारी शृंखला",
  "c.L":"हल्की शृंखला","c.ss":"S–S बंध",
  "c.site":"प्रतिजन बंधन स्थल","c.prim":"प्राथमिक लसीकाभ अंग",
  "c.prim1":"अस्थि मज्जा","c.prim2":"थाइमस",
  "c.sec":"द्वितीयक लसीकाभ अंग","c.sec1":"प्लीहा",
  "c.sec2":"लसीका गाँठें","c.sec3":"टॉन्सिल, पेयर के पैच",
  "c.sec4":"परिशेषिका, श्लेष्मा लसीकाभ ऊतक","c.bcell":"बी-कोशिकाएँ → प्रतिरक्षी",
  "c.tcell":"टी-कोशिकाएँ → संक्रमित कोशिकाएँ नष्ट","c.humo":"रक्त में प्रतिरक्षी: तरल",
  "c.cmi":"टी-कोशिकाएँ: कोशिका-माध्यित","c.resp":"दो खुराकों के बाद प्रतिरक्षी स्तर",
  "c.p1":"प्राथमिक","c.p2":"द्वितीयक",
  "c.days":"दिन","c.abl":"प्रतिरक्षी स्तर",
  "c.mem":"स्मृति कोशिकाएँ दूसरी अनुक्रिया को तेज़ और प्रबल बनाती हैं","q5":"यह किस प्रकार की प्रतिरक्षा है? {s}",
  "s5a":"पूछिए: क्या शरीर ने अपने प्रतिरक्षी बनाए (सक्रिय), बने-बनाए पाए (निष्क्रिय), या यह जन्म से मौजूद बचाव है (सहज)?","im.0":"एक बच्चा छोटी माता से ठीक होता है और उसे दोबारा नहीं होती।",
  "im.1":"एक बच्चे को पोलियो का टीका मिलता है और वह प्रतिरक्षी बनाता है।","im.2":"शिशु को खीस (पहले दूध) में I⁠gA प्रतिरक्षी मिलते हैं।",
  "im.3":"साँप के काटे रोगी को सर्पविष-रोधी (बने-बनाए प्रतिरक्षी) दिया जाता है।","im.4":"त्वचा और श्वसन मार्ग की श्लेष्मा रोगाणुओं को भीतर जाने से रोकती हैं।",
  "im.5":"न्यूट्रोफ़िल और महाभक्षकाणु सूक्ष्मजीवों को निगलकर नष्ट करते हैं।","ig.0":"शरीर ने अपने प्रतिरक्षी और स्मृति कोशिकाएँ बनाईं।",
  "ig.1":"बने-बनाए प्रतिरक्षी मिले; स्मृति कोशिकाएँ नहीं।","ig.2":"शारीरिक रोध, जन्म से मौजूद।",
  "ig.3":"कोशिकीय रोध, जन्म से मौजूद।","in.0":"सक्रिय (उपार्जित) प्रतिरक्षा",
  "in.1":"निष्क्रिय प्रतिरक्षा","in.2":"सहज प्रतिरक्षा: शारीरिक रोध",
  "in.3":"सहज प्रतिरक्षा: कोशिकीय रोध","q6":"पहली खुराक के बाद प्रतिरक्षी स्तर {d} दिनों में {p} इकाई तक पहुँचता है। बूस्टर के बाद यह केवल {e} दिनों में {m} गुना हो जाता है। बूस्टर के बाद का स्तर और दोनों बार प्रति दिन की वृद्धि ज्ञात कीजिए।",
  "s6c":"स्मृति कोशिकाएँ द्वितीयक अनुक्रिया को तेज़ और प्रबल बनाती हैं।","a6":"{s} इकाई; प्रति दिन {r1} बनाम {r2} इकाई",
  "q7":"एक नमूने में {n} प्रतिरक्षी अणु हैं, हर एक H₂L₂। कितनी भारी शृंखलाएँ, हल्की शृंखलाएँ और प्रतिजन बंधन स्थल हैं?","s7a":"हर प्रतिरक्षी में 2 भारी शृंखलाएँ, 2 हल्की शृंखलाएँ और 2 प्रतिजन बंधन स्थल होते हैं।",
  "s7b":"स्थल:","a7":"{h} भारी, {l} हल्की शृंखलाएँ, {s} बंधन स्थल",
  "und.v":"दृश्य: {v}"
 },
 te:{
  "sw.i.measles":"ఒక పిల్లవాడు 100 మంది ఉన్న పాఠశాలకు తట్టును తీసుకొస్తాడు.","sw.i.flu":"ఫ్లూ కాలం: ఒక రోగి 100 మంది ఉన్న గుంపులోకి వస్తాడు.","sw.i.polio":"పల్స్ పోలియో కార్యక్రమం: 100 మంది ఉన్న గుంపులో ఒక పోలియో కేసు కనిపిస్తే ఏమవుతుంది?","sw.i.pox":"ఒక పిల్లవాడు తరగతికి ఆటలమ్మను తీసుకొస్తాడు.","sw.i.mumps":"ఒక పిల్లవాడు 100 మంది ఉన్న గుంపుకు గవదబిళ్లలను తీసుకొస్తాడు. (దృశ్యంలో ఒక ప్రతిరక్షకం ఉంది: సూక్ష్మజీవిని పట్టుకునే Y ఆకారపు ప్రోటీన్.)","sw.i.rubella":"పాఠశాలలో పిల్లలకు రుబెల్లా బూస్టర్ (రెండో మోతాదు) వేస్తారు. (మొదటి, రెండో మోతాదులకు శరీరం ఎలా స్పందిస్తుందో దృశ్యం చూపుతుంది.)","sw.r0":"ఎవరికీ రక్షణ లేకపోతే, ప్రతి రోగి మరో <b>{R}</b> మందికి సోకిస్తాడు.","sw.vac":"<b>టీకా</b> అసలు సూక్ష్మజీవి రాకముందే ప్రతిరక్షకాలను (సూక్ష్మజీవిని పట్టుకునే ప్రోటీన్లు) తయారు చేయడం శరీర రక్షణ (వ్యాధినిరోధక) వ్యవస్థకు నేర్పుతుంది. రక్షణ ఉన్నవారు సూక్ష్మజీవిని ఇతరులకు అంటించరు.","sw.herd":"వ్యాప్తిని ఆపాలంటే 1 − 1 ÷ {R} = <b>{h} %</b> మందికి రక్షణ ఉండాలి (<b>సామూహిక నిరోధకత</b>).","sw.prot":"{cov} % మంది టీకా వేయించుకున్నారు × వారిలో {eff} % మందికి నిజంగా రక్షణ = <b>{prot} %</b> మందికి రక్షణ.","sw.never":"అందరూ టీకా వేయించుకున్నా, {eff} % ప్రభావశీలత ఉన్న టీకా {h} % చేరలేదు: మంచి టీకా లేదా రెండో మోతాదు కావాలి.","sw.need":"ఈ టీకాతో {h} % చేరాలంటే, దాదాపు {need} % మంది టీకా వేయించుకోవాలి.","sw.fever":"జ్వరం ఉంటే విశ్రాంతి తీసుకోండి; ఎక్కువైతే వైద్యుడిని కలవండి.","sw.try":"ప్రయత్నించండి: గ్రాఫ్‌లో చుక్కల \"రక్షణ\" గీత ఆకుపచ్చగా మారే వరకు (వ్యాప్తి ఆగే వరకు) \"టీకా వేయించుకున్నవారు\" స్లైడర్‌ను కదిలించండి.","sw.re.1g0":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>పెరుగుతుంది</b>: ఇంకెవరూ జబ్బుపడరు.","sw.re.1gn":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>పెరుగుతుంది</b>: 100 మందిలో దాదాపు {ill} మంది జబ్బుపడతారు.","sw.re.1d0":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>ఆగిపోతుంది</b>: ఇంకెవరూ జబ్బుపడరు.","sw.re.1dn":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>ఆగిపోతుంది</b>: 100 మందిలో దాదాపు {ill} మంది జబ్బుపడతారు.","sw.re.ng0":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>పెరుగుతుంది</b>: ఇంకెవరూ జబ్బుపడరు.","sw.re.ngn":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>పెరుగుతుంది</b>: 100 మందిలో దాదాపు {ill} మంది జబ్బుపడతారు.","sw.re.nd0":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>ఆగిపోతుంది</b>: ఇంకెవరూ జబ్బుపడరు.","sw.re.ndn":"ఇప్పుడు ప్రతి రోగి {R} × {q} = <b>{re}</b> మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>ఆగిపోతుంది</b>: 100 మందిలో దాదాపు {ill} మంది జబ్బుపడతారు.",
  "name":"వ్యాధినిరోధకత, టీకాలు",
  "fsub":"సామూహిక వ్యాధినిరోధకత పరిమితి: నిరోధకత ఉండాల్సిన ప్రజల భాగం = 1 − 1 ÷ R₀ (R₀ = ఎవరికీ నిరోధకత లేనప్పుడు ఒక రోగి వల్ల సోకే వారు)",
  "idea":"అసలు సూక్ష్మజీవి రాకముందే ప్రతిరక్షకాలను తయారుచేయడం టీకా రోగనిరోధక వ్యవస్థకు నేర్పుతుంది. తగినంత మందికి నిరోధకత ఉంటే, ప్రతి రోగి ఒకరి కంటే తక్కువ మందికి వ్యాధిని అంటిస్తాడు, వ్యాప్తి ఆగిపోతుంది — టీకా వేయించుకోలేని పసిపిల్లలు, ఇతరులూ కాపాడబడతారు.",
  "p.r0":"R₀ (ఒక రోగి వల్ల సోకే వారు)","p.cov":"టీకా వేయించుకున్నవారు","p.eff":"టీకా ప్రభావశీలత",
  "ex.measles":"🏫 పాఠశాలలో తట్టు","ex.flu":"🤧 ఫ్లూ కాలం","ex.polio":"💧 పల్స్ పోలియో కార్యక్రమం","ex.pox":"🧒 తరగతిలో ఆటలమ్మ",
  "v.h":"సామూహిక నిరోధకత పరిమితి","v.prot":"ఇప్పుడు రక్షణ ఉన్నవారు","v.re":"ఒక రోగి నుంచి కొత్త రోగులు (R)","v.out":"వ్యాప్తి","v.need":"టీకా వేయించుకోవాల్సినవారు","v.ill":"జబ్బుపడేవారు (100 లో)",
  "o.up":"పెరుగుతుంది","o.down":"ఆగిపోతుంది","o.never":"100 % కంటే ఎక్కువ",
  "c.case":"మొదటి రోగి","c.ill":"జబ్బు: {t} లో {n}","c.prot":"టీకా వేశారు, రక్షణ ఉంది","c.fail":"టీకా వేశారు, రక్షణ లేదు","c.open":"నిరోధకత లేదు","c.sick":"జబ్బు","c.line":"రక్షణ {p} %",
  "t1":"R₀ = {r} అయితే, ఎవరికీ నిరోధకత లేనప్పుడు ఒక రోగి {r} మందికి వ్యాధిని అంటిస్తాడు. ఆపాలంటే 1 − 1/{r} = {h} % మందికి నిరోధకత ఉండాలి.",
  "t2.up":"{c} % మందికి టీకా × {e} % ప్రభావం = {p} % మందికి రక్షణ. ప్రతి రోగి ఇంకా {re} మందికి అంటిస్తాడు, కాబట్టి వ్యాప్తి పెరుగుతుంది.",
  "t2.down":"{c} % మందికి టీకా × {e} % ప్రభావం = {p} % మందికి రక్షణ. ప్రతి రోగి ఇప్పుడు {re} మందికే అంటిస్తాడు, కాబట్టి వ్యాప్తి ఆగిపోతుంది.",
  "t3.measles":"తట్టు అతి వేగంగా అంటుకునే వ్యాధుల్లో ఒకటి (R₀ 12–18): సుమారు 95 % మందికి నిరోధకత కావాలి, అందుకే పిల్లలకు రెండు మోతాదులు ఇస్తారు.",
  "t3.flu":"ఫ్లూ ప్రతి సంవత్సరం మారుతుంది, అందుకే టీకా కూడా ప్రతి సంవత్సరం మారుతుంది. జ్వరం వస్తే ఇంట్లో విశ్రాంతి తీసుకోండి, ఎక్కువైతే వైద్యుడిని కలవండి.",
  "t3.polio":"బూత్‌లో పోలియో చుక్కలు ప్రతి బిడ్డను కాపాడతాయి — దాదాపు ప్రతి బిడ్డకూ వేస్తే వైరస్‌కు వ్యాపించే దారి ఉండదు. అలాగే భారతదేశం పోలియో రహితమైంది.",
  "t3.pox":"అడగండి: చాలా మందికి టీకా వేసిన తరగతిలో కూడా కొందరు పిల్లలకు ఆటలమ్మ ఎందుకు వస్తుంది?",
  "t4":"ఈ టీకాతో {h} % నిరోధకత చేరాలంటే సుమారు {n} % మందికి టీకా వేయాలి.",
  "t4.no":"{e} % ప్రభావం గల టీకాతో 100 % మందికి వేసినా {h} % చేరదు: మెరుగైన టీకా లేదా రెండో మోతాదు కావాలి.",
  "q1":"బోర్డుపై: R₀ = {r}, {c} % మందికి టీకా, టీకా ప్రభావం {e} %. సామూహిక నిరోధకత పరిమితి, ఒక రోగి నుంచి కొత్త రోగులు (R) కనుగొనండి.",
  "s1a":"పరిమితి H = 1 − 1/{r} = {h} %",
  "s1b":"రక్షణ p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, కాబట్టి వ్యాప్తి పెరుగుతుంది","a1.down":"H = {h} %; R = {re} < 1, కాబట్టి వ్యాప్తి ఆగిపోతుంది",
  "q2":"ఒక వ్యాధికి R₀ = {r}. సామూహిక నిరోధకతకు ఎంత శాతం మందికి నిరోధకత ఉండాలి?",
  "a2":"{h} % మంది",
  "q3":"ఒక వ్యాధికి R₀ = {r}. టీకా ప్రభావం {e} %. ఎంత శాతం మందికి టీకా వేయాలి?",
  "s3b":"టీకా వేయాల్సిన భాగం = {h} % ÷ {e} % = {n} %",
  "a3":"సుమారు {n} % మంది",
  "q4":"ఒక వ్యాధికి R₀ = {r}. {p} % మందికి టీకా రక్షణ ఉంది. ఇప్పుడు ప్రతి రోగి ఎంత మందికి అంటిస్తాడు? వ్యాప్తి పెరుగుతుందా?",
  "a4.up":"R = {re}: 1 కంటే ఎక్కువ, కాబట్టి పెరుగుతుంది","a4.down":"R = {re}: 1 కంటే తక్కువ, కాబట్టి ఆగిపోతుంది",
  "p.v":"దృశ్యం","vw.pop":"జనసమూహం",
  "vw.ab":"ప్రతిరక్షకం, లింఫాయిడ్ అవయవాలు","vw.resp":"ప్రాథమిక, ద్వితీయ ప్రతిస్పందన",
  "ex.mumps":"🧬 గవదబిళ్లల ప్రతిరక్షకాలు","ex.rubella":"💉 పాఠశాలలో రుబెల్లా బూస్టర్",
  "t3.mumps":"గవదబిళ్లలు: బి-కణాలు తాళంలో తాళంచెవిలా వైరస్‌కు సరిపోయే ప్రతిరక్షకాలను తయారుచేస్తాయి. శిశువుకు తల్లి నుంచి జరాయువు ద్వారా (I⁠gG), ముర్రుపాలలో (I⁠gA) తయారైన ప్రతిరక్షకాలు కూడా అందుతాయి: ఈ నిష్క్రియాత్మక వ్యాధినిరోధకత కొద్ది నెలలే ఉంటుంది.","t3.rubella":"రుబెల్లా: మొదటి మోతాదు నెమ్మదైన, బలహీనమైన ప్రాథమిక ప్రతిస్పందన ఇస్తుంది, కానీ జ్ఞాపక కణాలను వదులుతుంది. బూస్టర్ మోతాదు ఆ జ్ఞాపక కణాలను కలిసి వేగవంతమైన, బలమైన ద్వితీయ ప్రతిస్పందన ఇస్తుంది.",
  "t5":"సహజ వ్యాధినిరోధకత పుట్టుకతోనే ఉంటుంది: భౌతిక అవరోధాలు (చర్మం, శ్లేష్మం), శరీరధర్మ అవరోధాలు (జీర్ణాశయ ఆమ్లం, లాలాజలం, కన్నీళ్లు), కణ అవరోధాలు (న్యూట్రోఫిల్స్, మోనోసైట్లు, సహజ హంతక కణాలు, మాక్రోఫేజ్‌లు), సైటోకైన్ అవరోధాలు (ఇంటర్‌ఫెరాన్లు). ఆర్జిత వ్యాధినిరోధకత నిర్దిష్టమైనది, జ్ఞాపకం కలిగి ఉంటుంది.","t6":"క్రియాత్మక వ్యాధినిరోధకత: సంక్రమణ లేదా టీకా తర్వాత శరీరమే ప్రతిరక్షకాలను తయారుచేస్తుంది; నెమ్మదిగా వస్తుంది కానీ చాలాకాలం ఉంటుంది. నిష్క్రియాత్మక వ్యాధినిరోధకత: తయారైన ప్రతిరక్షకాలు ఇస్తారు, తల్లి ప్రతిరక్షకాలు, యాంటీటాక్సిన్, పాము విష విరుగుడు వంటివి; వేగంగా పనిచేస్తుంది కానీ కొద్దికాలమే.",
  "t7.pop":"టీకాలు, వ్యాధినిరోధీకరణ: టీకాలో నిష్క్రియం చేసిన లేదా బలహీనపరిచిన వ్యాధికారకాలు (లేదా వాటి ప్రోటీన్లు) ఉంటాయి; ఇది బి, టి కణాలకు శిక్షణ ఇచ్చి జ్ఞాపక కణాలను వదులుతుంది, కాబట్టి తర్వాతి సంక్రమణకు వేగవంతమైన, బలమైన ప్రతిస్పందన వస్తుంది.","t7.ab":"ప్రతిరక్షకం Y ఆకారపు ప్రోటీన్, నాలుగు శృంఖలాలతో: రెండు భార, రెండు తేలిక (H₂L₂), S–S బంధాలతో కలిసి ఉంటాయి. చివరలు ప్రతిజనకంతో బంధించుకుంటాయి. రకాలు: I⁠gA, I⁠gM, I⁠gE, I⁠gG. రక్తంలోని ప్రతిరక్షకాలు ద్రవ (హ్యూమరల్) వ్యాధినిరోధకత ఇస్తాయి.",
  "t7.resp":"ప్రతిజనకంతో మొదటి కలయిక తక్కువ, నెమ్మదైన ప్రాథమిక ప్రతిస్పందన ఇస్తుంది; రెండో కలయిక ఎక్కువ, వేగవంతమైన ద్వితీయ ప్రతిస్పందన ఇస్తుంది, ఎందుకంటే జ్ఞాపక బి, టి కణాలు దాన్ని గుర్తుంచుకుంటాయి.","t8":"లింఫాయిడ్ అవయవాలు: లింఫోసైట్లు ప్రాథమిక అవయవాలలో (ఎముక మజ్జ, థైమస్) ఏర్పడి పరిపక్వం చెందుతాయి, ద్వితీయ అవయవాలలో (ప్లీహం, శోషరస గ్రంథులు, టాన్సిల్స్, పేయర్ పాచెస్, ఉండూకం, శ్లేష్మ సంబంధ లింఫాయిడ్ కణజాలం) ప్రతిజనకాలను కలుస్తాయి. బి-కణాలు ప్రతిరక్షకాలను తయారుచేస్తాయి; టి-కణాలు కణ మాధ్యమ వ్యాధినిరోధకత ఇస్తాయి, అందుకే మార్పిడి చేసిన అవయవాలు తిరస్కరించబడవచ్చు.",
  "c.ab":"ఒక ప్రతిరక్షకం: H₂L₂","c.H":"భార శృంఖలం",
  "c.L":"తేలిక శృంఖలం","c.ss":"S–S బంధాలు",
  "c.site":"ప్రతిజనక బంధన స్థానాలు","c.prim":"ప్రాథమిక లింఫాయిడ్ అవయవాలు",
  "c.prim1":"ఎముక మజ్జ","c.prim2":"థైమస్",
  "c.sec":"ద్వితీయ లింఫాయిడ్ అవయవాలు","c.sec1":"ప్లీహం",
  "c.sec2":"శోషరస గ్రంథులు","c.sec3":"టాన్సిల్స్, పేయర్ పాచెస్",
  "c.sec4":"ఉండూకం, శ్లేష్మ లింఫాయిడ్ కణజాలం","c.bcell":"బి-కణాలు → ప్రతిరక్షకాలు",
  "c.tcell":"టి-కణాలు → సోకిన కణాల నాశనం","c.humo":"రక్తంలో ప్రతిరక్షకాలు: ద్రవ",
  "c.cmi":"టి-కణాలు: కణ మాధ్యమ","c.resp":"రెండు మోతాదుల తర్వాత ప్రతిరక్షకాల స్థాయి",
  "c.p1":"ప్రాథమిక","c.p2":"ద్వితీయ",
  "c.days":"రోజులు","c.abl":"ప్రతిరక్షకాల స్థాయి",
  "c.mem":"జ్ఞాపక కణాలు రెండో ప్రతిస్పందనను వేగంగా, బలంగా చేస్తాయి","q5":"ఇది ఏ రకమైన వ్యాధినిరోధకత? {s}",
  "s5a":"అడగండి: శరీరం తన ప్రతిరక్షకాలను తానే తయారుచేసిందా (క్రియాత్మక), తయారైనవి పొందిందా (నిష్క్రియాత్మక), లేదా పుట్టుకతో ఉన్న రక్షణా (సహజ)?","im.0":"ఒక పిల్లవాడు ఆటలమ్మ నుంచి కోలుకుంటాడు, మళ్లీ రాదు.",
  "im.1":"ఒక పిల్లవాడికి పోలియో టీకా వేస్తారు, అతడు ప్రతిరక్షకాలను తయారుచేస్తాడు.","im.2":"శిశువుకు ముర్రుపాలలో I⁠gA ప్రతిరక్షకాలు అందుతాయి.",
  "im.3":"పాము కాటు రోగికి పాము విష విరుగుడు (తయారైన ప్రతిరక్షకాలు) ఇస్తారు.","im.4":"చర్మం, శ్వాసమార్గాల శ్లేష్మం సూక్ష్మజీవులు లోపలికి రాకుండా ఆపుతాయి.",
  "im.5":"న్యూట్రోఫిల్స్, మాక్రోఫేజ్‌లు సూక్ష్మజీవులను మింగి నాశనం చేస్తాయి.","ig.0":"శరీరం తన ప్రతిరక్షకాలను, జ్ఞాపక కణాలను తయారుచేసింది.",
  "ig.1":"తయారైన ప్రతిరక్షకాలు అందాయి; జ్ఞాపక కణాలు లేవు.","ig.2":"పుట్టుకతో ఉన్న భౌతిక అవరోధం.",
  "ig.3":"పుట్టుకతో ఉన్న కణ అవరోధం.","in.0":"క్రియాత్మక (ఆర్జిత) వ్యాధినిరోధకత",
  "in.1":"నిష్క్రియాత్మక వ్యాధినిరోధకత","in.2":"సహజ వ్యాధినిరోధకత: భౌతిక అవరోధం",
  "in.3":"సహజ వ్యాధినిరోధకత: కణ అవరోధం","q6":"మొదటి మోతాదు తర్వాత ప్రతిరక్షకాల స్థాయి {d} రోజుల్లో {p} యూనిట్లకు చేరుతుంది. బూస్టర్ తర్వాత కేవలం {e} రోజుల్లో {m} రెట్లు అవుతుంది. బూస్టర్ స్థాయి, రెండు సార్లూ రోజుకు పెరుగుదల కనుగొనండి.",
  "s6c":"జ్ఞాపక కణాలు ద్వితీయ ప్రతిస్పందనను వేగంగా, బలంగా చేస్తాయి.","a6":"{s} యూనిట్లు; రోజుకు {r1} వర్సెస్ {r2} యూనిట్లు",
  "q7":"ఒక నమూనాలో {n} ప్రతిరక్షక అణువులు ఉన్నాయి, ప్రతి ఒక్కటి H₂L₂. ఎన్ని భార శృంఖలాలు, తేలిక శృంఖలాలు, ప్రతిజనక బంధన స్థానాలు ఉన్నాయి?","s7a":"ప్రతి ప్రతిరక్షకంలో 2 భార శృంఖలాలు, 2 తేలిక శృంఖలాలు, 2 బంధన స్థానాలు ఉంటాయి.",
  "s7b":"స్థానాలు:","a7":"{h} భార, {l} తేలిక శృంఖలాలు, {s} బంధన స్థానాలు",
  "und.v":"దృశ్యం: {v}"
 },
 ta:{
  "sw.i.measles":"ஒரு குழந்தை 100 பேர் உள்ள பள்ளிக்குத் தட்டம்மையைக் கொண்டு வருகிறது.","sw.i.flu":"ஃப்ளூ காலம்: நோயுற்ற ஒருவர் 100 பேர் உள்ள கூட்டத்துக்குள் வருகிறார்.","sw.i.polio":"போலியோ சொட்டு மருந்து முகாம்: 100 பேர் உள்ள கூட்டத்தில் ஒரு போலியோ நோயாளி தோன்றினால் என்ன ஆகும்?","sw.i.pox":"ஒரு குழந்தை வகுப்புக்குச் சின்னம்மையைக் கொண்டு வருகிறது.","sw.i.mumps":"ஒரு குழந்தை 100 பேர் உள்ள கூட்டத்துக்குப் பொன்னுக்கு வீங்கியைக் கொண்டு வருகிறது. (காட்சியில் ஓர் எதிர்ப்பொருள் தெரிகிறது: கிருமியைப் பிடிக்கும் Y வடிவப் புரதம்.)","sw.i.rubella":"பள்ளியில் குழந்தைகளுக்கு ருபெல்லா ஊக்குவிப்பு மருந்தளவு (இரண்டாவது தவணை) போடப்படுகிறது. (முதல், இரண்டாவது தவணைக்கு உடல் எப்படிப் பதிலளிக்கிறது என்று காட்சி காட்டுகிறது.)","sw.r0":"யாருக்கும் காப்பு இல்லையென்றால், ஒவ்வொரு நோயாளியும் மேலும் <b>{R}</b> பேருக்குப் பரப்புவார்.","sw.vac":"<b>தடுப்பூசி</b> உண்மையான கிருமி வருவதற்கு முன்பே எதிர்ப்பொருள்களை (கிருமியைப் பிடிக்கும் புரதங்கள்) உருவாக்க உடலின் பாதுகாப்பு (நோய்த்தடைக்காப்பு) மண்டலத்தைப் பழக்குகிறது. காப்பு உள்ளவர்கள் கிருமியைப் பரப்புவதில்லை.","sw.herd":"பரவலை நிறுத்த, 1 − 1 ÷ {R} = <b>{h} %</b> பேருக்குக் காப்பு இருக்க வேண்டும் (<b>கூட்டு நோய்த்தடைக்காப்பு</b>).","sw.prot":"{cov} % பேருக்குத் தடுப்பூசி × அவர்களில் {eff} % பேருக்கு உண்மையான காப்பு = <b>{prot} %</b> பேருக்குக் காப்பு.","sw.never":"அனைவருக்கும் தடுப்பூசி போட்டாலும், {eff} % திறன் கொண்ட தடுப்பூசியால் {h} % ஐ அடைய முடியாது: சிறந்த தடுப்பூசி அல்லது இரண்டாவது தவணை தேவை.","sw.need":"இந்தத் தடுப்பூசியால் {h} % ஐ அடைய, சுமார் {need} % பேருக்குத் தடுப்பூசி போட வேண்டும்.","sw.fever":"காய்ச்சல் இருந்தால் ஓய்வெடுங்கள்; அதிகமானால் மருத்துவரைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: வரைபடத்தில் உள்ள கோட்டுக்கோடான \"காப்பு\" கோடு பச்சையாக மாறும் வரை (பரவல் அணையும் வரை) \"தடுப்பூசி போட்டவர்கள்\" நகர்த்தியை நகர்த்துங்கள்.","sw.re.1g0":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>வளர்கிறது</b>: வேறு யாரும் நோய்வாய்ப்படுவதில்லை.","sw.re.1gn":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>வளர்கிறது</b>: 100 இல் சுமார் {ill} பேர் நோய்வாய்ப்படுகின்றனர்.","sw.re.1d0":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>அணைந்துவிடுகிறது</b>: வேறு யாரும் நோய்வாய்ப்படுவதில்லை.","sw.re.1dn":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>அணைந்துவிடுகிறது</b>: 100 இல் சுமார் {ill} பேர் நோய்வாய்ப்படுகின்றனர்.","sw.re.ng0":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>வளர்கிறது</b>: வேறு யாரும் நோய்வாய்ப்படுவதில்லை.","sw.re.ngn":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>வளர்கிறது</b>: 100 இல் சுமார் {ill} பேர் நோய்வாய்ப்படுகின்றனர்.","sw.re.nd0":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>அணைந்துவிடுகிறது</b>: வேறு யாரும் நோய்வாய்ப்படுவதில்லை.","sw.re.ndn":"இப்போது ஒவ்வொரு நோயாளியும் {R} × {q} = <b>{re}</b> பேருக்கு பரப்புகிறார், எனவே பரவல் <b>அணைந்துவிடுகிறது</b>: 100 இல் சுமார் {ill} பேர் நோய்வாய்ப்படுகின்றனர்.",
  "name":"நோய்த்தடைக்காப்பு மற்றும் தடுப்பூசிகள்",
  "fsub":"கூட்டு நோய்த்தடைக்காப்பு வரம்பு: காப்பு பெற வேண்டிய மக்கள் பங்கு = 1 − 1 ÷ R₀ (R₀ = யாருக்கும் காப்பு இல்லாதபோது ஒரு நோயாளியால் தொற்று பெறுவோர்)",
  "idea":"உண்மையான நுண்கிருமி வருவதற்கு முன்பே எதிர்ப்பொருள்களை உருவாக்க தடுப்பூசி நோய்த்தடைக்காப்பு மண்டலத்துக்குக் கற்றுத் தருகிறது. போதுமான மக்களுக்குக் காப்பு இருந்தால், ஒவ்வொரு நோயாளியும் ஒருவருக்கும் குறைவாகவே நோயைப் பரப்புகிறார், பரவல் நின்றுவிடுகிறது — தடுப்பூசி போட முடியாத குழந்தைகளும் மற்றவர்களும் காக்கப்படுகிறார்கள்.",
  "p.r0":"R₀ (ஒரு நோயாளியால் தொற்று பெறுவோர்)","p.cov":"தடுப்பூசி போட்டவர்கள்","p.eff":"தடுப்பூசியின் திறன்",
  "ex.measles":"🏫 பள்ளியில் தட்டம்மை","ex.flu":"🤧 ஃப்ளூ காலம்","ex.polio":"💧 போலியோ சொட்டு மருந்து முகாம்","ex.pox":"🧒 வகுப்பில் சின்னம்மை",
  "v.h":"கூட்டு நோய்த்தடைக்காப்பு வரம்பு","v.prot":"இப்போது காப்பு உள்ளவர்கள்","v.re":"ஒரு நோயாளியால் புதிய நோயாளிகள் (R)","v.out":"பரவல்","v.need":"தடுப்பூசி போட வேண்டியவர்கள்","v.ill":"நோய்வாய்ப்படுவோர் (100 இல்)",
  "o.up":"அதிகரிக்கிறது","o.down":"நின்றுவிடுகிறது","o.never":"100 % க்கும் மேல்",
  "c.case":"முதல் நோயாளி","c.ill":"நோய்: {t} இல் {n}","c.prot":"தடுப்பூசி, காப்பு உண்டு","c.fail":"தடுப்பூசி, காப்பு இல்லை","c.open":"காப்பு இல்லை","c.sick":"நோய்","c.line":"காப்பு {p} %",
  "t1":"R₀ = {r} எனில், யாருக்கும் காப்பு இல்லாதபோது ஒரு நோயாளி {r} பேருக்கு நோயைப் பரப்புகிறார். நிறுத்த, 1 − 1/{r} = {h} % பேருக்குக் காப்பு வேண்டும்.",
  "t2.up":"{c} % பேருக்குத் தடுப்பூசி × {e} % திறன் = {p} % பேருக்குக் காப்பு. ஒவ்வொரு நோயாளியும் இன்னும் {re} பேருக்குப் பரப்புகிறார், எனவே பரவல் அதிகரிக்கிறது.",
  "t2.down":"{c} % பேருக்குத் தடுப்பூசி × {e} % திறன் = {p} % பேருக்குக் காப்பு. ஒவ்வொரு நோயாளியும் இப்போது {re} பேருக்கு மட்டுமே பரப்புகிறார், எனவே பரவல் நின்றுவிடுகிறது.",
  "t3.measles":"தட்டம்மை மிக வேகமாகப் பரவும் நோய்களில் ஒன்று (R₀ 12–18): சுமார் 95 % பேருக்குக் காப்பு வேண்டும், எனவே குழந்தைகளுக்கு இரண்டு தவணைகள் தரப்படுகின்றன.",
  "t3.flu":"ஃப்ளூ ஒவ்வொரு ஆண்டும் மாறுகிறது, எனவே தடுப்பூசியும் ஒவ்வொரு ஆண்டும் மாற்றப்படுகிறது. காய்ச்சல் இருந்தால் வீட்டில் ஓய்வெடுங்கள், அதிகமானால் மருத்துவரைப் பாருங்கள்.",
  "t3.polio":"முகாமில் தரப்படும் போலியோ சொட்டு மருந்து ஒவ்வொரு குழந்தையையும் காக்கிறது — ஏறக்குறைய எல்லாக் குழந்தைகளுக்கும் தந்தால் வைரஸ் பரவ இடமே இல்லை. இப்படித்தான் இந்தியா போலியோ இல்லாத நாடானது.",
  "t3.pox":"கேளுங்கள்: பெரும்பாலானோருக்குத் தடுப்பூசி போட்ட வகுப்பிலும் சில குழந்தைகளுக்குச் சின்னம்மை ஏன் வருகிறது?",
  "t4":"இந்தத் தடுப்பூசியால் {h} % காப்பை அடைய சுமார் {n} % பேருக்குத் தடுப்பூசி போட வேண்டும்.",
  "t4.no":"{e} % திறனுள்ள தடுப்பூசியை 100 % பேருக்குப் போட்டாலும் {h} % எட்டாது: சிறந்த தடுப்பூசி அல்லது இரண்டாம் தவணை தேவை.",
  "q1":"பலகையில்: R₀ = {r}, {c} % பேருக்குத் தடுப்பூசி, தடுப்பூசியின் திறன் {e} %. கூட்டு நோய்த்தடைக்காப்பு வரம்பையும் ஒரு நோயாளியால் புதிய நோயாளிகளையும் (R) காண்க.",
  "s1a":"வரம்பு H = 1 − 1/{r} = {h} %",
  "s1b":"காப்பு p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, எனவே பரவல் அதிகரிக்கிறது","a1.down":"H = {h} %; R = {re} < 1, எனவே பரவல் நின்றுவிடுகிறது",
  "q2":"ஒரு நோய்க்கு R₀ = {r}. கூட்டு நோய்த்தடைக்காப்புக்கு எத்தனை சதவீதம் பேருக்குக் காப்பு வேண்டும்?",
  "a2":"{h} % பேர்",
  "q3":"ஒரு நோய்க்கு R₀ = {r}. தடுப்பூசியின் திறன் {e} %. எத்தனை சதவீதம் பேருக்குத் தடுப்பூசி போட வேண்டும்?",
  "s3b":"தடுப்பூசி போட வேண்டிய பங்கு = {h} % ÷ {e} % = {n} %",
  "a3":"சுமார் {n} % பேர்",
  "q4":"ஒரு நோய்க்கு R₀ = {r}. {p} % பேருக்குத் தடுப்பூசிக் காப்பு உள்ளது. இப்போது ஒவ்வொரு நோயாளியும் எத்தனை பேருக்குப் பரப்புவார்? பரவல் அதிகரிக்குமா?",
  "a4.up":"R = {re}: 1 ஐ விட அதிகம், எனவே அதிகரிக்கும்","a4.down":"R = {re}: 1 ஐ விடக் குறைவு, எனவே நின்றுவிடும்",
  "p.v":"காட்சி","vw.pop":"மக்கள் கூட்டம்",
  "vw.ab":"எதிர்ப்பொருள், நிணநீர் உறுப்புகள்","vw.resp":"முதல்நிலை, இரண்டாம்நிலை துலங்கல்",
  "ex.mumps":"🧬 பொன்னுக்கு வீங்கி எதிர்ப்பொருள்கள்","ex.rubella":"💉 பள்ளியில் ருபெல்லா ஊக்குவிப்பு மருந்தளவு",
  "t3.mumps":"பொன்னுக்கு வீங்கி: பி-செல்கள் பூட்டில் சாவி போல வைரஸுடன் பொருந்தும் எதிர்ப்பொருள்களை உருவாக்குகின்றன. குழந்தைக்குத் தாயிடமிருந்து நஞ்சுக்கொடி வழியாகவும் (I⁠gG) சீம்பாலிலும் (I⁠gA) தயாரான எதிர்ப்பொருள்கள் கிடைக்கின்றன: இந்த மந்தமான நோய்த்தடைக்காப்பு சில மாதங்களே நீடிக்கும்.","t3.rubella":"ருபெல்லா: முதல் மருந்தளவு மெதுவான, வலுக்குறைந்த முதல்நிலைத் துலங்கலைத் தருகிறது, ஆனால் நினைவு செல்களை விட்டுச் செல்கிறது. ஊக்குவிப்பு மருந்தளவு அந்த நினைவு செல்களைச் சந்தித்து வேகமான, வலுவான இரண்டாம்நிலைத் துலங்கலைத் தருகிறது.",
  "t5":"இயல்பு நோய்த்தடைக்காப்பு பிறப்பிலிருந்தே உள்ளது: உடல் தடைகள் (தோல், சளி), உடற்செயலியல் தடைகள் (இரைப்பை அமிலம், உமிழ்நீர், கண்ணீர்), செல் தடைகள் (நியூட்ரோஃபில்கள், மோனோசைட்டுகள், இயற்கைக் கொல்லி செல்கள், மேக்ரோஃபேஜ்கள்), சைட்டோகைன் தடைகள் (இன்டர்ஃபெரான்கள்). பெறப்பட்ட நோய்த்தடைக்காப்பு குறிப்பானது, நினைவு உடையது.","t6":"செயலாக்க நோய்த்தடைக்காப்பு: தொற்று அல்லது தடுப்பூசிக்குப் பின் உடலே எதிர்ப்பொருள்களை உருவாக்குகிறது; மெதுவாக வரும், ஆனால் நீண்டகாலம் நீடிக்கும். மந்தமான நோய்த்தடைக்காப்பு: தாயின் எதிர்ப்பொருள்கள், நச்சுமுறி, பாம்பு நஞ்சு முறிவு மருந்து போன்ற தயாரான எதிர்ப்பொருள்கள் தரப்படுகின்றன; விரைவாகச் செயல்படும், ஆனால் குறுகியகாலமே.",
  "t7.pop":"தடுப்பூசியும் நோய்த்தடைக்காப்பூட்டலும்: தடுப்பூசியில் செயலிழக்கப்பட்ட அல்லது வலுவிழந்த நோய்க்கிருமிகள் (அல்லது அவற்றின் புரதங்கள்) உள்ளன; இது பி, டி செல்களைப் பயிற்றுவித்து நினைவு செல்களை விட்டுச் செல்கிறது; எனவே பின்வரும் தொற்றுக்கு வேகமான, வலுவான துலங்கல் கிடைக்கிறது.","t7.ab":"எதிர்ப்பொருள் Y வடிவப் புரதம்; இரண்டு கனச் சங்கிலிகளும் இரண்டு இலேசான சங்கிலிகளும் (H₂L₂) S–S பிணைப்புகளால் இணைந்தவை. முனைகள் எதிர்ப்பொருள் தூண்டியுடன் இணைகின்றன. வகைகள்: I⁠gA, I⁠gM, I⁠gE, I⁠gG. இரத்தத்திலுள்ள எதிர்ப்பொருள்கள் திரவ (ஹியூமரல்) நோய்த்தடைக்காப்பைத் தருகின்றன.",
  "t7.resp":"எதிர்ப்பொருள் தூண்டியுடன் முதல் சந்திப்பு குறைந்த, மெதுவான முதல்நிலைத் துலங்கலைத் தருகிறது; இரண்டாம் சந்திப்பு உயர்ந்த, வேகமான இரண்டாம்நிலைத் துலங்கலைத் தருகிறது, ஏனெனில் நினைவு பி, டி செல்கள் அதை நினைவில் கொள்கின்றன.","t8":"நிணநீர் உறுப்புகள்: லிம்ஃபோசைட்டுகள் முதல்நிலை உறுப்புகளில் (எலும்பு மஜ்ஜை, தைமஸ்) உருவாகி முதிர்கின்றன; இரண்டாம்நிலை உறுப்புகளில் (மண்ணீரல், நிணநீர் முடிச்சுகள், டான்சில்கள், பேயர் திட்டுகள், குடல்வால், சளிச்சவ்வு நிணநீர்த் திசு) எதிர்ப்பொருள் தூண்டிகளைச் சந்திக்கின்றன. பி-செல்கள் எதிர்ப்பொருள்களை உருவாக்குகின்றன; டி-செல்கள் செல்வழி நோய்த்தடைக்காப்பைத் தருகின்றன; அதனால்தான் மாற்றுப் பொருத்திய உறுப்புகள் நிராகரிக்கப்படலாம்.",
  "c.ab":"ஒரு எதிர்ப்பொருள்: H₂L₂","c.H":"கனச் சங்கிலி",
  "c.L":"இலேசான சங்கிலி","c.ss":"S–S பிணைப்புகள்",
  "c.site":"தூண்டி இணையும் இடங்கள்","c.prim":"முதல்நிலை நிணநீர் உறுப்புகள்",
  "c.prim1":"எலும்பு மஜ்ஜை","c.prim2":"தைமஸ்",
  "c.sec":"இரண்டாம்நிலை நிணநீர் உறுப்புகள்","c.sec1":"மண்ணீரல்",
  "c.sec2":"நிணநீர் முடிச்சுகள்","c.sec3":"டான்சில்கள், பேயர் திட்டுகள்",
  "c.sec4":"குடல்வால், சளிச்சவ்வு நிணநீர்த் திசு","c.bcell":"பி-செல்கள் → எதிர்ப்பொருள்கள்",
  "c.tcell":"டி-செல்கள் → தொற்றிய செல்களை அழிக்கும்","c.humo":"இரத்தத்தில் எதிர்ப்பொருள்: திரவ",
  "c.cmi":"டி-செல்கள்: செல்வழி","c.resp":"இரண்டு மருந்தளவுக்குப் பின் எதிர்ப்பொருள் அளவு",
  "c.p1":"முதல்நிலை","c.p2":"இரண்டாம்நிலை",
  "c.days":"நாட்கள்","c.abl":"எதிர்ப்பொருள் அளவு",
  "c.mem":"நினைவு செல்கள் இரண்டாம் துலங்கலை வேகமாகவும் வலுவாகவும் ஆக்குகின்றன","q5":"இது எந்த வகை நோய்த்தடைக்காப்பு? {s}",
  "s5a":"கேளுங்கள்: உடல் தானே எதிர்ப்பொருள்களை உருவாக்கியதா (செயலாக்க), தயாரானவற்றைப் பெற்றதா (மந்தமான), அல்லது பிறப்பிலிருந்து உள்ள பாதுகாப்பா (இயல்பு)?","im.0":"ஒரு குழந்தை சின்னம்மையிலிருந்து குணமடைகிறது, மீண்டும் வருவதில்லை.",
  "im.1":"ஒரு குழந்தைக்குப் போலியோ தடுப்பூசி தரப்படுகிறது, அது எதிர்ப்பொருள்களை உருவாக்குகிறது.","im.2":"குழந்தைக்குச் சீம்பாலில் I⁠gA எதிர்ப்பொருள்கள் கிடைக்கின்றன.",
  "im.3":"பாம்பு கடித்தவருக்குப் பாம்பு நஞ்சு முறிவு மருந்து (தயாரான எதிர்ப்பொருள்கள்) தரப்படுகிறது.","im.4":"தோலும் சுவாசப்பாதைச் சளியும் கிருமிகள் உள்ளே நுழைவதைத் தடுக்கின்றன.",
  "im.5":"நியூட்ரோஃபில்களும் மேக்ரோஃபேஜ்களும் நுண்ணுயிரிகளை விழுங்கி அழிக்கின்றன.","ig.0":"உடல் தானே எதிர்ப்பொருள்களையும் நினைவு செல்களையும் உருவாக்கியது.",
  "ig.1":"தயாரான எதிர்ப்பொருள்கள் பெறப்பட்டன; நினைவு செல்கள் இல்லை.","ig.2":"பிறப்பிலிருந்து உள்ள உடல் தடை.",
  "ig.3":"பிறப்பிலிருந்து உள்ள செல் தடை.","in.0":"செயலாக்க (பெறப்பட்ட) நோய்த்தடைக்காப்பு",
  "in.1":"மந்தமான நோய்த்தடைக்காப்பு","in.2":"இயல்பு நோய்த்தடைக்காப்பு: உடல் தடை",
  "in.3":"இயல்பு நோய்த்தடைக்காப்பு: செல் தடை","q6":"முதல் மருந்தளவுக்குப் பின் எதிர்ப்பொருள் அளவு {d} நாட்களில் {p} அலகுகளை அடைகிறது. ஊக்குவிப்புக்குப் பின் வெறும் {e} நாட்களில் {m} மடங்கு ஆகிறது. ஊக்குவிப்புக்குப் பின் அளவையும் இரு முறையும் நாளுக்கான உயர்வையும் காண்க.",
  "s6c":"நினைவு செல்கள் இரண்டாம்நிலைத் துலங்கலை வேகமாகவும் வலுவாகவும் ஆக்குகின்றன.","a6":"{s} அலகுகள்; நாளுக்கு {r1} எதிர் {r2} அலகுகள்",
  "q7":"ஒரு மாதிரியில் {n} எதிர்ப்பொருள் மூலக்கூறுகள் உள்ளன, ஒவ்வொன்றும் H₂L₂. எத்தனை கனச் சங்கிலிகள், இலேசான சங்கிலிகள், தூண்டி இணையும் இடங்கள் உள்ளன?","s7a":"ஒவ்வொரு எதிர்ப்பொருளிலும் 2 கனச் சங்கிலிகள், 2 இலேசான சங்கிலிகள், 2 இணையும் இடங்கள் உள்ளன.",
  "s7b":"இடங்கள்:","a7":"{h} கன, {l} இலேசான சங்கிலிகள், {s} இணையும் இடங்கள்",
  "und.v":"காட்சி: {v}"
 },
 kn:{
  "sw.i.measles":"ಒಂದು ಮಗು 100 ಮಕ್ಕಳಿರುವ ಶಾಲೆಗೆ ದಡಾರವನ್ನು ತರುತ್ತದೆ.","sw.i.flu":"ಫ್ಲೂ ಕಾಲ: ಒಬ್ಬ ರೋಗಿ 100 ಜನರಿರುವ ಗುಂಪಿಗೆ ಬರುತ್ತಾನೆ.","sw.i.polio":"ಪಲ್ಸ್ ಪೋಲಿಯೋ ಅಭಿಯಾನ: 100 ಜನರಿರುವ ಗುಂಪಿನಲ್ಲಿ ಒಂದು ಪೋಲಿಯೋ ಪ್ರಕರಣ ಕಾಣಿಸಿಕೊಂಡರೆ ಏನಾಗುತ್ತದೆ?","sw.i.pox":"ಒಂದು ಮಗು ತರಗತಿಗೆ ಸೀತಾಳೆ ಸಿಡುಬನ್ನು ತರುತ್ತದೆ.","sw.i.mumps":"ಒಂದು ಮಗು 100 ಜನರಿರುವ ಗುಂಪಿಗೆ ಮಂಗನಬಾವನ್ನು ತರುತ್ತದೆ. (ನೋಟದಲ್ಲಿ ಒಂದು ಪ್ರತಿಕಾಯ ಇದೆ: ರೋಗಾಣುವನ್ನು ಹಿಡಿಯುವ Y ಆಕಾರದ ಪ್ರೋಟೀನ್.)","sw.i.rubella":"ಶಾಲೆಯಲ್ಲಿ ಮಕ್ಕಳಿಗೆ ರುಬೆಲ್ಲಾ ಬೂಸ್ಟರ್ (ಎರಡನೇ ಡೋಸ್) ಕೊಡಲಾಗುತ್ತದೆ. (ಮೊದಲ ಮತ್ತು ಎರಡನೇ ಡೋಸ್‌ಗೆ ದೇಹ ಹೇಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ ಎಂದು ನೋಟ ತೋರಿಸುತ್ತದೆ.)","sw.r0":"ಯಾರಿಗೂ ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ, ಪ್ರತಿ ರೋಗಿ ಇನ್ನೂ <b>{R}</b> ಜನರಿಗೆ ಸೋಂಕು ಹರಡುತ್ತಾನೆ.","sw.vac":"<b>ಲಸಿಕೆ</b> ನಿಜವಾದ ರೋಗಾಣು ಬರುವ ಮೊದಲೇ ಪ್ರತಿಕಾಯಗಳನ್ನು (ರೋಗಾಣುವನ್ನು ಹಿಡಿಯುವ ಪ್ರೋಟೀನ್‌ಗಳು) ಮಾಡಲು ದೇಹದ ರಕ್ಷಣಾ (ರೋಗನಿರೋಧಕ) ವ್ಯವಸ್ಥೆಗೆ ಕಲಿಸುತ್ತದೆ. ರಕ್ಷಿತರು ರೋಗಾಣುವನ್ನು ಮುಂದೆ ಹರಡುವುದಿಲ್ಲ.","sw.herd":"ಹರಡುವಿಕೆಯನ್ನು ನಿಲ್ಲಿಸಲು 1 − 1 ÷ {R} = <b>{h} %</b> ಜನರು ರಕ್ಷಿತರಾಗಿರಬೇಕು (<b>ಸಮೂಹ ನಿರೋಧಕತೆ</b>).","sw.prot":"{cov} % ಜನರಿಗೆ ಲಸಿಕೆ × ಅವರಲ್ಲಿ {eff} % ಜನರು ನಿಜವಾಗಿ ರಕ್ಷಿತರು = <b>{prot} %</b> ರಕ್ಷಿತರು.","sw.never":"ಎಲ್ಲರಿಗೂ ಲಸಿಕೆ ಕೊಟ್ಟರೂ, {eff} % ಪರಿಣಾಮಕಾರಿತ್ವದ ಲಸಿಕೆ {h} % ತಲುಪಲಾರದು: ಉತ್ತಮ ಲಸಿಕೆ ಅಥವಾ ಎರಡನೇ ಡೋಸ್ ಬೇಕು.","sw.need":"ಈ ಲಸಿಕೆಯಿಂದ {h} % ತಲುಪಲು, ಸುಮಾರು {need} % ಜನರಿಗೆ ಲಸಿಕೆ ಕೊಡಬೇಕು.","sw.fever":"ಜ್ವರವಿದ್ದರೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ; ಹೆಚ್ಚಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಗ್ರಾಫ್‌ನಲ್ಲಿನ ಚುಕ್ಕೆಗೆರೆಯ \"ರಕ್ಷಿತರು\" ರೇಖೆ ಹಸಿರಾಗುವವರೆಗೆ (ಹರಡುವಿಕೆ ನಿಲ್ಲುವವರೆಗೆ) \"ಲಸಿಕೆ ಪಡೆದವರು\" ಸ್ಲೈಡರ್ ಸರಿಸಿ.","sw.re.1g0":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ಬೆಳೆಯುತ್ತದೆ</b>: ಬೇರೆ ಯಾರೂ ರೋಗಿಗಳಾಗುವುದಿಲ್ಲ.","sw.re.1gn":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ಬೆಳೆಯುತ್ತದೆ</b>: 100 ರಲ್ಲಿ ಸುಮಾರು {ill} ಜನರು ರೋಗಿಗಳಾಗುತ್ತಾರೆ.","sw.re.1d0":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ನಿಂತುಹೋಗುತ್ತದೆ</b>: ಬೇರೆ ಯಾರೂ ರೋಗಿಗಳಾಗುವುದಿಲ್ಲ.","sw.re.1dn":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ನಿಂತುಹೋಗುತ್ತದೆ</b>: 100 ರಲ್ಲಿ ಸುಮಾರು {ill} ಜನರು ರೋಗಿಗಳಾಗುತ್ತಾರೆ.","sw.re.ng0":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ಬೆಳೆಯುತ್ತದೆ</b>: ಬೇರೆ ಯಾರೂ ರೋಗಿಗಳಾಗುವುದಿಲ್ಲ.","sw.re.ngn":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ಬೆಳೆಯುತ್ತದೆ</b>: 100 ರಲ್ಲಿ ಸುಮಾರು {ill} ಜನರು ರೋಗಿಗಳಾಗುತ್ತಾರೆ.","sw.re.nd0":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ನಿಂತುಹೋಗುತ್ತದೆ</b>: ಬೇರೆ ಯಾರೂ ರೋಗಿಗಳಾಗುವುದಿಲ್ಲ.","sw.re.ndn":"ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {q} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ನಿಂತುಹೋಗುತ್ತದೆ</b>: 100 ರಲ್ಲಿ ಸುಮಾರು {ill} ಜನರು ರೋಗಿಗಳಾಗುತ್ತಾರೆ.",
  "name":"ರೋಗನಿರೋಧಕತೆ ಮತ್ತು ಲಸಿಕೆಗಳು",
  "fsub":"ಸಮೂಹ ರೋಗನಿರೋಧಕತೆಯ ಮಿತಿ: ನಿರೋಧಕತೆ ಇರಬೇಕಾದ ಜನರ ಪಾಲು = 1 − 1 ÷ R₀ (R₀ = ಯಾರಿಗೂ ನಿರೋಧಕತೆ ಇಲ್ಲದಾಗ ಒಬ್ಬ ರೋಗಿಯಿಂದ ಸೋಂಕು ತಗಲುವವರು)",
  "idea":"ನಿಜವಾದ ರೋಗಾಣು ಬರುವ ಮೊದಲೇ ಪ್ರತಿಕಾಯಗಳನ್ನು ತಯಾರಿಸಲು ಲಸಿಕೆ ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆಗೆ ಕಲಿಸುತ್ತದೆ. ಸಾಕಷ್ಟು ಜನರಿಗೆ ನಿರೋಧಕತೆ ಇದ್ದರೆ, ಪ್ರತಿ ರೋಗಿ ಒಬ್ಬರಿಗಿಂತ ಕಡಿಮೆ ಜನರಿಗೆ ರೋಗ ಹರಡುತ್ತಾನೆ, ಹರಡುವಿಕೆ ನಿಲ್ಲುತ್ತದೆ — ಲಸಿಕೆ ಹಾಕಿಸಿಕೊಳ್ಳಲಾಗದ ಶಿಶುಗಳು ಮತ್ತು ಇತರರೂ ರಕ್ಷಿತರಾಗುತ್ತಾರೆ.",
  "p.r0":"R₀ (ಒಬ್ಬ ರೋಗಿಯಿಂದ ಸೋಂಕಿತರು)","p.cov":"ಲಸಿಕೆ ಪಡೆದವರು","p.eff":"ಲಸಿಕೆಯ ಪರಿಣಾಮಕಾರಿತ್ವ",
  "ex.measles":"🏫 ಶಾಲೆಯಲ್ಲಿ ದಡಾರ","ex.flu":"🤧 ಫ್ಲೂ ಕಾಲ","ex.polio":"💧 ಪಲ್ಸ್ ಪೋಲಿಯೋ ಅಭಿಯಾನ","ex.pox":"🧒 ತರಗತಿಯಲ್ಲಿ ಸೀತಾಳೆ ಸಿಡುಬು",
  "v.h":"ಸಮೂಹ ನಿರೋಧಕತೆಯ ಮಿತಿ","v.prot":"ಈಗ ರಕ್ಷಿತರು","v.re":"ಒಬ್ಬ ರೋಗಿಯಿಂದ ಹೊಸ ರೋಗಿಗಳು (R)","v.out":"ಹರಡುವಿಕೆ","v.need":"ಲಸಿಕೆ ಪಡೆಯಬೇಕಾದವರು","v.ill":"ರೋಗಿಗಳಾಗುವವರು (100 ರಲ್ಲಿ)",
  "o.up":"ಹೆಚ್ಚುತ್ತದೆ","o.down":"ನಿಲ್ಲುತ್ತದೆ","o.never":"100 % ಕ್ಕಿಂತ ಹೆಚ್ಚು",
  "c.case":"ಮೊದಲ ರೋಗಿ","c.ill":"ರೋಗಿಗಳು: {t} ರಲ್ಲಿ {n}","c.prot":"ಲಸಿಕೆ, ರಕ್ಷಿತ","c.fail":"ಲಸಿಕೆ, ರಕ್ಷಣೆ ಇಲ್ಲ","c.open":"ನಿರೋಧಕತೆ ಇಲ್ಲ","c.sick":"ರೋಗಿ","c.line":"ರಕ್ಷಿತರು {p} %",
  "t1":"R₀ = {r} ಆದರೆ, ಯಾರಿಗೂ ನಿರೋಧಕತೆ ಇಲ್ಲದಾಗ ಒಬ್ಬ ರೋಗಿ {r} ಜನರಿಗೆ ರೋಗ ಹರಡುತ್ತಾನೆ. ತಡೆಯಲು 1 − 1/{r} = {h} % ಜನರಿಗೆ ನಿರೋಧಕತೆ ಬೇಕು.",
  "t2.up":"{c} % ಜನರಿಗೆ ಲಸಿಕೆ × {e} % ಪರಿಣಾಮ = {p} % ರಕ್ಷಿತರು. ಪ್ರತಿ ರೋಗಿ ಇನ್ನೂ {re} ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.down":"{c} % ಜನರಿಗೆ ಲಸಿಕೆ × {e} % ಪರಿಣಾಮ = {p} % ರಕ್ಷಿತರು. ಪ್ರತಿ ರೋಗಿ ಈಗ {re} ಜನರಿಗೆ ಮಾತ್ರ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ನಿಲ್ಲುತ್ತದೆ.",
  "t3.measles":"ದಡಾರ ಅತಿ ವೇಗವಾಗಿ ಹರಡುವ ರೋಗಗಳಲ್ಲಿ ಒಂದು (R₀ 12–18): ಸುಮಾರು 95 % ಜನರಿಗೆ ನಿರೋಧಕತೆ ಬೇಕು, ಅದಕ್ಕೇ ಮಕ್ಕಳಿಗೆ ಎರಡು ಡೋಸ್ ಕೊಡುತ್ತಾರೆ.",
  "t3.flu":"ಫ್ಲೂ ಪ್ರತಿ ವರ್ಷ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಲಸಿಕೆಯೂ ಪ್ರತಿ ವರ್ಷ ಬದಲಾಗುತ್ತದೆ. ಜ್ವರ ಬಂದರೆ ಮನೆಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ಹೆಚ್ಚಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t3.polio":"ಬೂತ್‌ನಲ್ಲಿ ಪೋಲಿಯೋ ಹನಿಗಳು ಪ್ರತಿ ಮಗುವನ್ನು ರಕ್ಷಿಸುತ್ತವೆ — ಬಹುತೇಕ ಎಲ್ಲ ಮಕ್ಕಳಿಗೂ ಹಾಕಿದರೆ ವೈರಸ್ ಹರಡಲು ದಾರಿಯೇ ಇರುವುದಿಲ್ಲ. ಹೀಗೆಯೇ ಭಾರತ ಪೋಲಿಯೋ ಮುಕ್ತವಾಯಿತು.",
  "t3.pox":"ಕೇಳಿ: ಹೆಚ್ಚಿನವರಿಗೆ ಲಸಿಕೆ ಹಾಕಿದ ತರಗತಿಯಲ್ಲೂ ಕೆಲವು ಮಕ್ಕಳಿಗೆ ಸೀತಾಳೆ ಸಿಡುಬು ಏಕೆ ಬರುತ್ತದೆ?",
  "t4":"ಈ ಲಸಿಕೆಯಿಂದ {h} % ನಿರೋಧಕತೆ ತಲುಪಲು ಸುಮಾರು {n} % ಜನರಿಗೆ ಲಸಿಕೆ ಹಾಕಬೇಕು.",
  "t4.no":"{e} % ಪರಿಣಾಮದ ಲಸಿಕೆಯನ್ನು 100 % ಜನರಿಗೆ ಹಾಕಿದರೂ {h} % ತಲುಪುವುದಿಲ್ಲ: ಉತ್ತಮ ಲಸಿಕೆ ಅಥವಾ ಎರಡನೇ ಡೋಸ್ ಬೇಕು.",
  "q1":"ಫಲಕದ ಮೇಲೆ: R₀ = {r}, {c} % ಜನರಿಗೆ ಲಸಿಕೆ, ಲಸಿಕೆ ಪರಿಣಾಮ {e} %. ಸಮೂಹ ನಿರೋಧಕತೆಯ ಮಿತಿ ಮತ್ತು ಒಬ್ಬ ರೋಗಿಯಿಂದ ಹೊಸ ರೋಗಿಗಳನ್ನು (R) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಮಿತಿ H = 1 − 1/{r} = {h} %",
  "s1b":"ರಕ್ಷಿತರು p = {c} % × {e} % = {p} %",
  "a1.up":"H = {h} %; R = {re} > 1, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ಹೆಚ್ಚುತ್ತದೆ","a1.down":"H = {h} %; R = {re} < 1, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ನಿಲ್ಲುತ್ತದೆ",
  "q2":"ಒಂದು ರೋಗಕ್ಕೆ R₀ = {r}. ಸಮೂಹ ನಿರೋಧಕತೆಗೆ ಎಷ್ಟು ಶೇಕಡಾ ಜನರಿಗೆ ನಿರೋಧಕತೆ ಬೇಕು?",
  "a2":"{h} % ಜನರು",
  "q3":"ಒಂದು ರೋಗಕ್ಕೆ R₀ = {r}. ಲಸಿಕೆಯ ಪರಿಣಾಮ {e} %. ಎಷ್ಟು ಶೇಕಡಾ ಜನರಿಗೆ ಲಸಿಕೆ ಹಾಕಬೇಕು?",
  "s3b":"ಲಸಿಕೆ ಪಡೆಯಬೇಕಾದ ಪಾಲು = {h} % ÷ {e} % = {n} %",
  "a3":"ಸುಮಾರು {n} % ಜನರು",
  "q4":"ಒಂದು ರೋಗಕ್ಕೆ R₀ = {r}. {p} % ಜನರಿಗೆ ಲಸಿಕೆಯ ರಕ್ಷಣೆ ಇದೆ. ಈಗ ಪ್ರತಿ ರೋಗಿ ಎಷ್ಟು ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ? ಹರಡುವಿಕೆ ಹೆಚ್ಚುತ್ತದೆಯೇ?",
  "a4.up":"R = {re}: 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಹೆಚ್ಚುತ್ತದೆ","a4.down":"R = {re}: 1 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ನಿಲ್ಲುತ್ತದೆ",
  "p.v":"ನೋಟ","vw.pop":"ಜನಸಮೂಹ",
  "vw.ab":"ಪ್ರತಿಕಾಯ ಮತ್ತು ದುಗ್ಧರಸ ಅಂಗಗಳು","vw.resp":"ಪ್ರಾಥಮಿಕ ಮತ್ತು ದ್ವಿತೀಯ ಪ್ರತಿಕ್ರಿಯೆ",
  "ex.mumps":"🧬 ಮಂಗನಬಾವಿನ ಪ್ರತಿಕಾಯಗಳು","ex.rubella":"💉 ಶಾಲೆಯಲ್ಲಿ ರುಬೆಲ್ಲಾ ಬೂಸ್ಟರ್",
  "t3.mumps":"ಮಂಗನಬಾವು: ಬಿ-ಕೋಶಗಳು ಬೀಗಕ್ಕೆ ಕೀಲಿಕೈಯಂತೆ ವೈರಸ್‌ಗೆ ಹೊಂದುವ ಪ್ರತಿಕಾಯಗಳನ್ನು ಮಾಡುತ್ತವೆ. ಮಗುವಿಗೆ ತಾಯಿಯಿಂದ ಜರಾಯುವಿನ ಮೂಲಕ (I⁠gG) ಮತ್ತು ಗಿಣ್ಣುಹಾಲಿನಲ್ಲಿ (I⁠gA) ಸಿದ್ಧ ಪ್ರತಿಕಾಯಗಳೂ ಸಿಗುತ್ತವೆ: ಈ ನಿಷ್ಕ್ರಿಯ ರೋಗನಿರೋಧಕತೆ ಕೆಲವೇ ತಿಂಗಳು ಇರುತ್ತದೆ.","t3.rubella":"ರುಬೆಲ್ಲಾ: ಮೊದಲ ಡೋಸ್ ನಿಧಾನವಾದ, ದುರ್ಬಲ ಪ್ರಾಥಮಿಕ ಪ್ರತಿಕ್ರಿಯೆ ಕೊಡುತ್ತದೆ, ಆದರೆ ಸ್ಮರಣ ಕೋಶಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಬೂಸ್ಟರ್ ಡೋಸ್ ಆ ಸ್ಮರಣ ಕೋಶಗಳನ್ನು ಭೇಟಿಯಾಗಿ ವೇಗವಾದ, ಬಲವಾದ ದ್ವಿತೀಯ ಪ್ರತಿಕ್ರಿಯೆ ಕೊಡುತ್ತದೆ.",
  "t5":"ಸಹಜ ರೋಗನಿರೋಧಕತೆ ಹುಟ್ಟಿನಿಂದಲೇ ಇರುತ್ತದೆ: ಭೌತಿಕ ತಡೆಗಳು (ಚರ್ಮ, ಲೋಳೆ), ಶರೀರಕ್ರಿಯಾ ತಡೆಗಳು (ಜಠರದ ಆಮ್ಲ, ಜೊಲ್ಲು, ಕಣ್ಣೀರು), ಕೋಶೀಯ ತಡೆಗಳು (ನ್ಯೂಟ್ರೋಫಿಲ್, ಮೋನೋಸೈಟ್, ಸಹಜ ಕೊಲೆಗಾರ ಕೋಶಗಳು, ಮ್ಯಾಕ್ರೋಫೇಜ್) ಮತ್ತು ಸೈಟೋಕೈನ್ ತಡೆಗಳು (ಇಂಟರ್‌ಫೆರಾನ್). ಗಳಿಸಿದ ರೋಗನಿರೋಧಕತೆ ನಿರ್ದಿಷ್ಟ ಮತ್ತು ಸ್ಮರಣೆಯುಳ್ಳದ್ದು.","t6":"ಸಕ್ರಿಯ ರೋಗನಿರೋಧಕತೆ: ಸೋಂಕು ಅಥವಾ ಲಸಿಕೆಯ ನಂತರ ದೇಹವೇ ಪ್ರತಿಕಾಯಗಳನ್ನು ಮಾಡುತ್ತದೆ; ನಿಧಾನ ಆದರೆ ಬಹುಕಾಲ ಇರುತ್ತದೆ. ನಿಷ್ಕ್ರಿಯ ರೋಗನಿರೋಧಕತೆ: ತಾಯಿಯ ಪ್ರತಿಕಾಯಗಳು, ಪ್ರತಿವಿಷ, ಹಾವಿನ ವಿಷನಿರೋಧಕದಂತಹ ಸಿದ್ಧ ಪ್ರತಿಕಾಯಗಳನ್ನು ಕೊಡಲಾಗುತ್ತದೆ; ಬೇಗ ಕೆಲಸಮಾಡುತ್ತದೆ ಆದರೆ ಅಲ್ಪಕಾಲಿಕ.",
  "t7.pop":"ಲಸಿಕೆ ಮತ್ತು ರೋಗನಿರೋಧಕೀಕರಣ: ಲಸಿಕೆಯಲ್ಲಿ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿದ ಅಥವಾ ದುರ್ಬಲಗೊಳಿಸಿದ ರೋಗಕಾರಕಗಳು (ಅಥವಾ ಅವುಗಳ ಪ್ರೋಟೀನ್‌ಗಳು) ಇರುತ್ತವೆ; ಇದು ಬಿ ಮತ್ತು ಟಿ ಕೋಶಗಳಿಗೆ ತರಬೇತಿ ನೀಡಿ ಸ್ಮರಣ ಕೋಶಗಳನ್ನು ಬಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ನಂತರದ ಸೋಂಕಿಗೆ ವೇಗವಾದ, ಬಲವಾದ ಪ್ರತಿಕ್ರಿಯೆ ಸಿಗುತ್ತದೆ.","t7.ab":"ಪ್ರತಿಕಾಯ Y ಆಕಾರದ ಪ್ರೋಟೀನ್; ಎರಡು ಭಾರ ಮತ್ತು ಎರಡು ಹಗುರ ಸರಪಳಿಗಳು (H₂L₂) S–S ಬಂಧಗಳಿಂದ ಜೋಡಣೆಯಾಗಿವೆ. ತುದಿಗಳು ಪ್ರತಿಜನಕಕ್ಕೆ ಅಂಟುತ್ತವೆ. ವಿಧಗಳು: I⁠gA, I⁠gM, I⁠gE, I⁠gG. ರಕ್ತದ ಪ್ರತಿಕಾಯಗಳು ದ್ರವ (ಹ್ಯೂಮರಲ್) ರೋಗನಿರೋಧಕತೆ ಕೊಡುತ್ತವೆ.",
  "t7.resp":"ಪ್ರತಿಜನಕದೊಂದಿಗೆ ಮೊದಲ ಭೇಟಿ ಕಡಿಮೆ, ನಿಧಾನ ಪ್ರಾಥಮಿಕ ಪ್ರತಿಕ್ರಿಯೆ ಕೊಡುತ್ತದೆ; ಎರಡನೇ ಭೇಟಿ ಹೆಚ್ಚಿನ, ವೇಗದ ದ್ವಿತೀಯ ಪ್ರತಿಕ್ರಿಯೆ ಕೊಡುತ್ತದೆ, ಏಕೆಂದರೆ ಸ್ಮರಣ ಬಿ ಮತ್ತು ಟಿ ಕೋಶಗಳು ಅದನ್ನು ನೆನಪಿಡುತ್ತವೆ.","t8":"ದುಗ್ಧರಸ ಅಂಗಗಳು: ಲಿಂಫೋಸೈಟ್‌ಗಳು ಪ್ರಾಥಮಿಕ ಅಂಗಗಳಲ್ಲಿ (ಮೂಳೆ ಮಜ್ಜೆ, ಥೈಮಸ್) ಹುಟ್ಟಿ ಪಕ್ವವಾಗುತ್ತವೆ ಮತ್ತು ದ್ವಿತೀಯ ಅಂಗಗಳಲ್ಲಿ (ಗುಲ್ಮ, ದುಗ್ಧರಸ ಗ್ರಂಥಿಗಳು, ಟಾನ್ಸಿಲ್, ಪೇಯರ್ ತೇಪೆಗಳು, ಕರುಳುಬಾಲ, ಲೋಳೆಪೊರೆ ದುಗ್ಧರಸ ಅಂಗಾಂಶ) ಪ್ರತಿಜನಕಗಳನ್ನು ಭೇಟಿಯಾಗುತ್ತವೆ. ಬಿ-ಕೋಶಗಳು ಪ್ರತಿಕಾಯ ಮಾಡುತ್ತವೆ; ಟಿ-ಕೋಶಗಳು ಕೋಶ ಮಧ್ಯಸ್ಥ ರೋಗನಿರೋಧಕತೆ ಕೊಡುತ್ತವೆ, ಅದಕ್ಕೇ ಕಸಿ ಮಾಡಿದ ಅಂಗಗಳು ತಿರಸ್ಕೃತವಾಗಬಹುದು.",
  "c.ab":"ಒಂದು ಪ್ರತಿಕಾಯ: H₂L₂","c.H":"ಭಾರ ಸರಪಳಿ",
  "c.L":"ಹಗುರ ಸರಪಳಿ","c.ss":"S–S ಬಂಧಗಳು",
  "c.site":"ಪ್ರತಿಜನಕ ಬಂಧನ ತಾಣಗಳು","c.prim":"ಪ್ರಾಥಮಿಕ ದುಗ್ಧರಸ ಅಂಗಗಳು",
  "c.prim1":"ಮೂಳೆ ಮಜ್ಜೆ","c.prim2":"ಥೈಮಸ್",
  "c.sec":"ದ್ವಿತೀಯ ದುಗ್ಧರಸ ಅಂಗಗಳು","c.sec1":"ಗುಲ್ಮ",
  "c.sec2":"ದುಗ್ಧರಸ ಗ್ರಂಥಿಗಳು","c.sec3":"ಟಾನ್ಸಿಲ್, ಪೇಯರ್ ತೇಪೆಗಳು",
  "c.sec4":"ಕರುಳುಬಾಲ, ಲೋಳೆಪೊರೆ ಅಂಗಾಂಶ","c.bcell":"ಬಿ-ಕೋಶಗಳು → ಪ್ರತಿಕಾಯಗಳು",
  "c.tcell":"ಟಿ-ಕೋಶಗಳು → ಸೋಂಕಿತ ಕೋಶ ನಾಶ","c.humo":"ರಕ್ತದಲ್ಲಿ ಪ್ರತಿಕಾಯ: ದ್ರವ",
  "c.cmi":"ಟಿ-ಕೋಶಗಳು: ಕೋಶ ಮಧ್ಯಸ್ಥ","c.resp":"ಎರಡು ಡೋಸ್ ನಂತರ ಪ್ರತಿಕಾಯ ಮಟ್ಟ",
  "c.p1":"ಪ್ರಾಥಮಿಕ","c.p2":"ದ್ವಿತೀಯ",
  "c.days":"ದಿನಗಳು","c.abl":"ಪ್ರತಿಕಾಯ ಮಟ್ಟ",
  "c.mem":"ಸ್ಮರಣ ಕೋಶಗಳು ಎರಡನೇ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ವೇಗ ಮತ್ತು ಬಲವಾಗಿಸುತ್ತವೆ","q5":"ಇದು ಯಾವ ಬಗೆಯ ರೋಗನಿರೋಧಕತೆ? {s}",
  "s5a":"ಕೇಳಿ: ದೇಹವೇ ಪ್ರತಿಕಾಯ ಮಾಡಿತೇ (ಸಕ್ರಿಯ), ಸಿದ್ಧವಾದವನ್ನು ಪಡೆಯಿತೇ (ನಿಷ್ಕ್ರಿಯ), ಅಥವಾ ಹುಟ್ಟಿನಿಂದಲೇ ಇರುವ ರಕ್ಷಣೆಯೇ (ಸಹಜ)?","im.0":"ಮಗು ಸೀತಾಳೆ ಸಿಡುಬಿನಿಂದ ಗುಣಮುಖವಾಗುತ್ತದೆ, ಮತ್ತೆ ಬರುವುದಿಲ್ಲ.",
  "im.1":"ಮಗುವಿಗೆ ಪೋಲಿಯೋ ಲಸಿಕೆ ಕೊಡಲಾಗುತ್ತದೆ, ಅದು ಪ್ರತಿಕಾಯ ಮಾಡುತ್ತದೆ.","im.2":"ಶಿಶುವಿಗೆ ಗಿಣ್ಣುಹಾಲಿನಲ್ಲಿ I⁠gA ಪ್ರತಿಕಾಯಗಳು ಸಿಗುತ್ತವೆ.",
  "im.3":"ಹಾವು ಕಚ್ಚಿದ ರೋಗಿಗೆ ವಿಷನಿರೋಧಕ (ಸಿದ್ಧ ಪ್ರತಿಕಾಯಗಳು) ಕೊಡಲಾಗುತ್ತದೆ.","im.4":"ಚರ್ಮ ಮತ್ತು ಉಸಿರಾಟ ನಾಳದ ಲೋಳೆ ಸೂಕ್ಷ್ಮಾಣುಗಳು ಒಳಬರದಂತೆ ತಡೆಯುತ್ತವೆ.",
  "im.5":"ನ್ಯೂಟ್ರೋಫಿಲ್ ಮತ್ತು ಮ್ಯಾಕ್ರೋಫೇಜ್‌ಗಳು ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ನುಂಗಿ ನಾಶಮಾಡುತ್ತವೆ.","ig.0":"ದೇಹವೇ ಪ್ರತಿಕಾಯ ಮತ್ತು ಸ್ಮರಣ ಕೋಶಗಳನ್ನು ಮಾಡಿತು.",
  "ig.1":"ಸಿದ್ಧ ಪ್ರತಿಕಾಯಗಳು ಸಿಕ್ಕವು; ಸ್ಮರಣ ಕೋಶಗಳಿಲ್ಲ.","ig.2":"ಹುಟ್ಟಿನಿಂದಲೇ ಇರುವ ಭೌತಿಕ ತಡೆ.",
  "ig.3":"ಹುಟ್ಟಿನಿಂದಲೇ ಇರುವ ಕೋಶೀಯ ತಡೆ.","in.0":"ಸಕ್ರಿಯ (ಗಳಿಸಿದ) ರೋಗನಿರೋಧಕತೆ",
  "in.1":"ನಿಷ್ಕ್ರಿಯ ರೋಗನಿರೋಧಕತೆ","in.2":"ಸಹಜ ರೋಗನಿರೋಧಕತೆ: ಭೌತಿಕ ತಡೆ",
  "in.3":"ಸಹಜ ರೋಗನಿರೋಧಕತೆ: ಕೋಶೀಯ ತಡೆ","q6":"ಮೊದಲ ಡೋಸ್ ನಂತರ ಪ್ರತಿಕಾಯ ಮಟ್ಟ {d} ದಿನಗಳಲ್ಲಿ {p} ಘಟಕ ತಲುಪುತ್ತದೆ. ಬೂಸ್ಟರ್ ನಂತರ ಕೇವಲ {e} ದಿನಗಳಲ್ಲಿ {m} ಪಟ್ಟು ಆಗುತ್ತದೆ. ಬೂಸ್ಟರ್ ನಂತರದ ಮಟ್ಟ ಮತ್ತು ಎರಡೂ ಬಾರಿ ದಿನಕ್ಕೆ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6c":"ಸ್ಮರಣ ಕೋಶಗಳು ದ್ವಿತೀಯ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ವೇಗ ಮತ್ತು ಬಲವಾಗಿಸುತ್ತವೆ.","a6":"{s} ಘಟಕ; ದಿನಕ್ಕೆ {r1} ಮತ್ತು {r2} ಘಟಕ",
  "q7":"ಒಂದು ಮಾದರಿಯಲ್ಲಿ {n} ಪ್ರತಿಕಾಯ ಅಣುಗಳಿವೆ, ಪ್ರತಿಯೊಂದೂ H₂L₂. ಎಷ್ಟು ಭಾರ ಸರಪಳಿಗಳು, ಹಗುರ ಸರಪಳಿಗಳು ಮತ್ತು ಬಂಧನ ತಾಣಗಳಿವೆ?","s7a":"ಪ್ರತಿ ಪ್ರತಿಕಾಯದಲ್ಲಿ 2 ಭಾರ, 2 ಹಗುರ ಸರಪಳಿಗಳು ಮತ್ತು 2 ಬಂಧನ ತಾಣಗಳಿವೆ.",
  "s7b":"ತಾಣಗಳು:","a7":"{h} ಭಾರ, {l} ಹಗುರ ಸರಪಳಿಗಳು, {s} ಬಂಧನ ತಾಣಗಳು",
  "und.v":"ನೋಟ: {v}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words,
// imm = route-boost words; pctw = words after a number meaning "per cent"; effw = words that make a per cent the vaccine's effectiveness
kw:{
  en:{law:["herd immunity","immunity","immunis","immuniz","vaccin","r0","r₀","r naught","outbreak","epidemic","antibod","innate immunity","acquired immunity","passive immunity","active immunity","antibody structure","lymphoid organ","memory cell"],
    ex:{measles:["measles","mmr"],flu:[" flu","flu shot","influenza"],polio:["polio","pulse polio","polio drops"],pox:["chickenpox","chicken pox","varicella"],mumps:["mumps"],rubella:["rubella","booster"]},
    param:{r0:["r0"],cov:["coverage"],eff:["effectiveness"]},
    imm:["herd immunity","vaccin","immunis","immuniz","r0","r₀"],vab:["antibody structure","h2l2","heavy chain","light chain","lymphoid","b cell","b-cell","t cell","t-cell","estructura del anticuerpo"],vresp:["booster","memory cell","secondary response","primary response","refuerzo","células de memoria"],
    pctw:["percent","per cent"],effw:["effective","efficacy","works in"]},
  es:{law:["inmunidad de grupo","inmunidad","inmuniz","vacun","brote","epidemia","anticuerpo","inmunidad innata","inmunidad adquirida","inmunidad pasiva","inmunidad activa","estructura del anticuerpo","órganos linfoides"],
    ex:{measles:["sarampión"],flu:["gripe","influenza"],polio:["polio"],pox:["varicela"],mumps:["paperas"],rubella:["rubéola","refuerzo"]},
    param:{r0:["r0"],cov:["vacunados"],eff:["eficacia"]},
    imm:["inmunidad","vacun"],vab:["estructura del anticuerpo"],vresp:["refuerzo","células de memoria"],
    pctw:["por ciento"],effw:["eficaz","eficacia","efectiva"]},
  hi:{law:["सामूहिक प्रतिरक्षा","प्रतिरक्षा","टीका","टीके","टीकाकरण","प्रतिरक्षी","प्रकोप","महामारी","सहज प्रतिरक्षा","उपार्जित प्रतिरक्षा","निष्क्रिय प्रतिरक्षा","सक्रिय प्रतिरक्षा","लसीकाभ अंग","स्मृति कोशिका"],
    ex:{measles:["खसरा"],flu:["फ्लू","इन्फ्लुएंजा"],polio:["पोलियो"],pox:["छोटी माता","चिकनपॉक्स"],mumps:["कंठमाला","गलसुआ"],rubella:["रूबेला","बूस्टर"]},
    param:{cov:["टीका लगे"],eff:["प्रभावी"]},
    imm:["प्रतिरक्षा","टीका","टीकाकरण"],vab:["प्रतिरक्षी की संरचना","भारी शृंखला","हल्की शृंखला","लसीकाभ"],vresp:["बूस्टर","स्मृति कोशिका"],
    pctw:["प्रतिशत"],effw:["प्रभावी","प्रभावशील"]},
  te:{law:["సామూహిక వ్యాధినిరోధక","వ్యాధినిరోధక","రోగనిరోధక","టీకా","ప్రతిరక్షకాలు","అంటువ్యాధి","సహజ వ్యాధినిరోధక","ఆర్జిత వ్యాధినిరోధక","నిష్క్రియాత్మక వ్యాధినిరోధక","క్రియాత్మక వ్యాధినిరోధక","లింఫాయిడ్ అవయవ","జ్ఞాపక కణ"],
    ex:{measles:["తట్టు"],flu:["ఫ్లూ","ఇన్ఫ్లుయెంజా"],polio:["పోలియో"],pox:["ఆటలమ్మ","చికెన్ పాక్స్"],mumps:["గవదబిళ్ల"],rubella:["రుబెల్లా","బూస్టర్"]},
    param:{cov:["టీకా వేయించుకున్న"],eff:["ప్రభావ"]},
    imm:["వ్యాధినిరోధక","రోగనిరోధక","టీకా"],vab:["ప్రతిరక్షకం నిర్మాణ","భార శృంఖల","తేలిక శృంఖల","లింఫాయిడ్"],vresp:["బూస్టర్","జ్ఞాపక కణ"],
    pctw:["శాతం"],effw:["ప్రభావ"]},
  ta:{law:["நோய்த்தடைக்காப்பு","நோயெதிர்ப்பு","தடுப்பூசி","எதிர்ப்பொருள்","தொற்றுநோய்","இயல்பு நோய்த்தடைக்காப்பு","பெறப்பட்ட நோய்த்தடைக்காப்பு","மந்தமான நோய்த்தடைக்காப்பு","செயலாக்க நோய்த்தடைக்காப்பு","நிணநீர் உறுப்பு","நினைவு செல்"],
    ex:{measles:["தட்டம்மை"],flu:["ஃப்ளூ","இன்ஃப்ளூயன்சா"],polio:["போலியோ","சொட்டு மருந்து"],pox:["சின்னம்மை","சிக்கன் பாக்ஸ்"],mumps:["பொன்னுக்கு வீங்கி","புட்டாளம்மை"],rubella:["ருபெல்லா","ஊக்குவிப்பு மருந்தளவு"]},
    param:{cov:["தடுப்பூசி போட்ட"],eff:["திறன்"]},
    imm:["நோய்த்தடைக்காப்பு","நோயெதிர்ப்பு","தடுப்பூசி"],vab:["எதிர்ப்பொருள் அமைப்பு","கனச் சங்கிலி","இலேசான சங்கிலி","நிணநீர் உறுப்பு"],vresp:["ஊக்குவிப்பு மருந்தளவு","நினைவு செல்"],
    pctw:["சதவீத"],effw:["பயனுள்ள","திறன்"]},
  kn:{law:["ಸಮೂಹ ರೋಗನಿರೋಧಕ","ರೋಗನಿರೋಧಕ","ಲಸಿಕೆ","ಪ್ರತಿಕಾಯ","ಸಾಂಕ್ರಾಮಿಕ","ಸಹಜ ರೋಗನಿರೋಧಕ","ಗಳಿಸಿದ ರೋಗನಿರೋಧಕ","ನಿಷ್ಕ್ರಿಯ ರೋಗನಿರೋಧಕ","ಸಕ್ರಿಯ ರೋಗನಿರೋಧಕ","ದುಗ್ಧರಸ ಅಂಗ","ಸ್ಮರಣ ಕೋಶ"],
    ex:{measles:["ದಡಾರ"],flu:["ಫ್ಲೂ","ಇನ್‌ಫ್ಲುಯೆಂಜಾ"],polio:["ಪೋಲಿಯೋ"],pox:["ಸೀತಾಳೆ","ಚಿಕನ್ ಪಾಕ್ಸ್"],mumps:["ಮಂಗನಬಾವು"],rubella:["ರುಬೆಲ್ಲಾ","ಬೂಸ್ಟರ್"]},
    param:{cov:["ಲಸಿಕೆ ಪಡೆದ"],eff:["ಪರಿಣಾಮ"]},
    imm:["ರೋಗನಿರೋಧಕ","ಲಸಿಕೆ"],vab:["ಪ್ರತಿಕಾಯದ ರಚನೆ","ಭಾರ ಸರಪಳಿ","ಹಗುರ ಸರಪಳಿ","ದುಗ್ಧರಸ ಅಂಗ"],vresp:["ಬೂಸ್ಟರ್","ಸ್ಮರಣ ಕೋಶ"],
    pctw:["ಶೇಕಡ"],effw:["ಪರಿಣಾಮ"]}
}
});
})(window.TB);
