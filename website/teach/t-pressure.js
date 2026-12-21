// Pressure & Pascal's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='pressure', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
// P in kPa = F (N) ÷ A (cm²) × 10, because 1 cm² = 0.0001 m² and 1 kPa = 1000 N/m²
const kpa=(F,A)=>A>0?F/A*10:Infinity;
const ease=u=>u*u*(3-2*u);
const AREA=/(\d+(?:\.\d+)?)\s*(cm²|cm2|cm\^2|sq\.?\s*cm|square\s*cent\w*|cent\w*\s*cuadrados?|वर्ग\s*सेमी|वर्ग\s*सेंटीमीटर|చ\.\s*సెం\.?\s*మీ|చదరపు\s*సెం\w*|சதுர\s*செ\.?\s*மீ|சதுர\s*சென்டி\S*|ಚದರ\s*ಸೆಂ\.?\s*ಮೀ|ಚದರ\s*ಸೆಂಟಿ\S*|mm²|mm2|sq\.?\s*mm|m²|m2|sq\.?\s*m\b|square\s*met\w*|metros?\s*cuadrados?|वर्ग\s*मीटर|చదరపు\s*మీటర\S*|சதுர\s*மீட்டர\S*|ಚದರ\s*ಮೀಟರ\S*)/gi;
const fam=id=>id==='lift'?'l':id==='dam'?'d':'s';   // s = same force on two areas · l = Pascal: same pressure on two pistons · d = depth in water
TB.topic({
id:ID, subj:'phy', ord:5.5, short:"P = F/A · F₁/A₁ = F₂/A₂",
hint:["force","pressure"],
route:[{re:'\\d\\s*(cm²|cm2|cm\\^2|mm²|m²|sq\\.? ?cm|square cent|वर्ग|చ\\.\\s*సెం|చదరపు|சதுர|ಚದರ)', s:6},{kw:'pb', s:5}],
formula:'P = F ÷ A',
params:{ F:{l:'p.F',u:'N',min:1,max:20000,step:1,kind:'force'}, A1:{l:'p.A1',u:'cm²',min:0.1,max:1000,step:0.1}, A2:{l:'p.A2',u:'cm²',min:1,max:20000,step:1} },
examples:[
  {id:'knife',set:{F:40,A1:0.4,A2:40}},
  {id:'tyres',set:{F:12000,A1:600,A2:2000}},
  {id:'lift',set:{F:200,A1:10,A2:1000}},
  {id:'dam',set:{F:4900,A1:100,A2:10000}}
],
calc(p){ const P1=kpa(p.F,p.A1), P2=kpa(p.F,p.A2), F2=p.F*p.A2/p.A1; return {P1,P2,F2,N1:p.F/p.A1,N2:p.F/p.A2,r:p.A2/p.A1,h:P1/G,m2:F2/G}; },
vals(p,r,ex){ const f=fam(ex.id), F=[tx(ex.id+'.f'),fmt(p.F)+' N'], A1=['A₁ · '+tx(ex.id+'.a1'),fmt(p.A1)+' cm²'], A2=['A₂ · '+tx(ex.id+'.a2'),fmt(p.A2)+' cm²'];
  if(f==='s') return [F,A1,A2,[tx('v.P1'),fmt(r.P1)+' kPa'],[tx('v.P2'),fmt(r.P2)+' kPa'],[tx('v.r'),'× '+fmt(r.r)]];
  if(f==='l') return [F,A1,[tx('v.P'),fmt(r.P1)+' kPa'],A2,[tx('v.F2'),fmt(r.F2)+' N'],[tx('v.m'),fmt(r.m2)+' kg'],['F₂ ÷ F₁','× '+fmt(r.r)]];
  return [F,A1,[tx('v.P'),fmt(r.P1)+' kPa'],[tx('v.h'),fmt(r.h)+' m'],A2,[tx('v.F2'),fmt(r.F2)+' N']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const F=fmt(p.F), A1=fmt(p.A1), A2=fmt(p.A2), f=fam(ex.id), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={F,A1,A2,N1:fmt(r.N1),P1:fmt(r.P1),P2:fmt(r.P2),r:fmt(r.r),F2:fmt(r.F2),m2:fmt(r.m2),h:fmt(r.h)};
  if(['knife','tyres','lift','dam'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea')+(f==='l'?' '+S('pascal'):f==='d'?' '+S('deeper'):''));
  out.push(S('calc',v));
  if(f==='s') out.push(S('spread',v)+' '+S(ex.id==='knife'?'knife2':'tyres2'));
  else if(f==='l') out.push(S('lift2',v));
  else out.push(S('dam2',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const f=fam(ex.id), o={F:fmt(p.F),A:fmt(p.A1),N:fmt(r.N1),P:fmt(r.P1),A2:fmt(p.A2),P2:fmt(r.P2),r:fmt(r.r),F2:fmt(r.F2),h:fmt(r.h)};
  return [tx('t1',o),tx('t2'+f,o),tx('t3.'+ex.id),tx('t4.'+ex.id,o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%5)/3,0,1)), f=fam(id);
  sky(c,W,H, id==='tyres'?'#ffcc80':id==='dam'?null:null, id==='tyres'?'#fff3e0':null);
  const a1=tx(id+'.a1'), a2=tx(id+'.a2');
  if(id==='knife'){
    const yb=405; c.fillStyle='#a1887f'; rr(c,40,yb,880,24,8); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(40,yb+18,880,6);
    [[250,p.A1,r.P1,'A₁','P₁',a1,true],[690,p.A2,r.P2,'A₂','P₂',a2,false]].forEach(([x,A,P,An,Pn,nm,edge])=>{
      const R=68, cy=yb-R+4, s=clamp((Math.log10(Math.max(P,1e-9))-1)/2.5,0,1), d=e*s*R*1.3, bot=cy-R+d, wc=clamp(25*Math.sqrt(A),4,220);
      c.fillStyle='#e53935'; c.beginPath(); c.arc(x,cy,R,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.ellipse(x+14,cy-R+2,14,6,0.3,0,7); c.fill();
      if(d>6){ c.fillStyle='#ffcdd2'; c.fillRect(x-wc/2,cy-R,wc,Math.min(d,2*R-6)); }
      c.fillStyle='#cfd8dc'; c.strokeStyle='#607d8b'; c.lineWidth=2; c.beginPath();
      if(edge){ const top=bot-120; c.moveTo(x-wc/2,bot); c.lineTo(x+wc/2,bot); c.lineTo(x+Math.max(wc/2,14),top); c.lineTo(x-Math.max(wc/2,14),top); }
      else { c.moveTo(x-wc/2,bot-16); c.lineTo(x+wc/2,bot-16); c.lineTo(x+wc/2,bot); c.lineTo(x-wc/2,bot); }
      c.closePath(); c.fill(); c.stroke();
      const ht=edge?bot-120:bot-16; c.fillStyle='#5d4037'; rr(c,x-16,ht-46,32,46,6); c.fill();
      if(!done&&s>0.5){ for(let k=0;k<4;k++){ const ph=(t*1.3+k/4)%1; c.fillStyle='rgba(229,57,53,'+(0.7*(1-ph))+')'; c.beginPath(); c.arc(x+(k%2?1:-1)*(wc/2+10+30*ph),bot-6-20*ph+30*ph*ph,4,0,7); c.fill(); } }
      arrow(c,x,ht-122,x,ht-52,THEME.force,null,5); label(c,'F = '+fmt(p.F)+' N',x+16,ht-96,THEME.force,15,'left');
      label(c,nm+' · '+An+' = '+fmt(A)+' cm²',x,yb+60,THEME.ink,15); label(c,Pn+' = '+fmt(P)+' kPa',x,yb+96,THEME.gold,17); });
    readout(c,['F = '+fmt(p.F)+' N','P₁ = F ÷ A₁ = '+fmt(r.P1)+' kPa','P₂ = F ÷ A₂ = '+fmt(r.P2)+' kPa'],W/2-150,12);
  } else if(id==='tyres'){
    const gy=360; c.fillStyle='#fbc02d'; c.beginPath(); c.arc(90,80,36,0,7); c.fill();
    [[240,p.A1,r.P1,'A₁','P₁',a1,'#1e88e5'],[690,p.A2,r.P2,'A₂','P₂',a2,'#43a047']].forEach(([x,A,P,An,Pn,nm,col],i)=>{
      const s=clamp((Math.log10(Math.max(P,1e-9))-1.3)/1.5,0,1), sk=48*s*e, tw=clamp(2.2*Math.sqrt(A),12,90), by=gy-150+sk;
      c.fillStyle=col; rr(c,x-120,by,240,92,14); c.fill(); c.fillStyle='#b3e5fc'; rr(c,x-90,by+10,180,40,8); c.fill();
      c.fillStyle='#fff59d'; c.beginPath(); c.arc(x-88,by+70,10,0,7); c.arc(x+88,by+70,10,0,7); c.fill();
      [-1,1].forEach(sd=>{ const tx0=x+sd*92-tw/2; c.fillStyle='#212121'; rr(c,tx0,by+78,tw,70,8); c.fill(); c.strokeStyle='#616161'; c.lineWidth=2;
        for(let k=0;k<3;k++){ const yy=by+82+((k*22+(done?0:t*40))%66); c.beginPath(); c.moveTo(tx0+3,yy); c.lineTo(tx0+tw-3,yy); c.stroke(); } });
      c.fillStyle='#e0b45a'; c.fillRect(x-150,gy,300,H-gy); c.fillStyle='#c99a3c'; for(let k=0;k<9;k++) c.fillRect(x-140+k*33,gy+8+(k%3)*7,10,3);
      if(!done){ for(let k=0;k<5;k++){ const ph=(t*0.9+k/5)%1; c.fillStyle='rgba(201,154,60,'+(0.8*(1-ph))+')'; c.beginPath(); c.arc(x+(k%2?1:-1)*(110+40*ph),gy-6-30*ph+40*ph*ph,4,0,7); c.fill(); } }
      label(c,'F = '+fmt(p.F)+' N',x,by-22,THEME.force,15);
      label(c,nm+' · '+An+' = '+fmt(A)+' cm²',x,gy+60,THEME.ink,15); label(c,Pn+' = '+fmt(P)+' kPa',x,gy+96,THEME.gold,17); });
    c.fillStyle='#e0b45a'; c.fillRect(0,gy,90,H-gy); c.fillRect(390,gy,150,H-gy); c.fillRect(840,gy,120,H-gy);
    readout(c,['F = '+fmt(p.F)+' N','P₁ = F ÷ A₁ = '+fmt(r.P1)+' kPa','P₂ = F ÷ A₂ = '+fmt(r.P2)+' kPa'],W-330,12);
  } else if(id==='lift'){
    const xL=240, xR=640, yTop=190, yPipe=420, w1=clamp(8*Math.sqrt(p.A1),18,110), w2=clamp(8*Math.sqrt(p.A2),40,300);
    const d1=70*e, d2=clamp(d1*(w1*w1)/(w2*w2),done?0:1.5,80), y1=250+d1, y2=250-d2;
    c.fillStyle='#78909c'; c.fillRect(0,470,W,H-470);
    c.fillStyle='#ffb300'; c.fillRect(xL-w1/2,y1,w1,yPipe-y1); c.fillRect(xR-w2/2,y2,w2,yPipe-y2); c.fillRect(xL-w1/2,yPipe-4,xR-xL+w1/2+w2/2,46);
    c.strokeStyle='#455a64'; c.lineWidth=4; c.beginPath(); c.moveTo(xL-w1/2,yTop); c.lineTo(xL-w1/2,yPipe+42); c.lineTo(xR+w2/2,yPipe+42); c.lineTo(xR+w2/2,yTop-60);
    c.moveTo(xL+w1/2,yTop); c.lineTo(xL+w1/2,yPipe-4); c.lineTo(xR-w2/2,yPipe-4); c.lineTo(xR-w2/2,yTop-60); c.stroke();
    if(!done){ for(let k=0;k<6;k++){ const ph=(t*0.35+k/6)%1; c.fillStyle='rgba(255,255,255,0.55)'; c.beginPath(); c.arc(xL+(xR-xL)*ph,yPipe+20,3,0,7); c.fill(); } }
    c.fillStyle='#37474f'; c.fillRect(xL-w1/2-2,y1-14,w1+4,14); c.fillRect(xL-4,y1-60,8,46); c.fillRect(xR-w2/2-2,y2-14,w2+4,14);
    c.fillStyle='#546e7a'; c.fillRect(xR-130,y2-22,260,10);
    const cy=y2-22; c.fillStyle='#e53935'; rr(c,xR-105,cy-48,210,36,10); c.fill(); rr(c,xR-60,cy-76,120,32,10); c.fill(); c.fillStyle='#b3e5fc'; c.fillRect(xR-50,cy-70,45,22); c.fillRect(xR+5,cy-70,45,22);
    c.fillStyle='#212121'; c.beginPath(); c.arc(xR-65,cy-12,14,0,7); c.arc(xR+65,cy-12,14,0,7); c.fill();
    arrow(c,xL,y1-140,xL,y1-66,THEME.force,null,5); label(c,'F₁ = '+fmt(p.F)+' N',xL-20,y1-120,THEME.force,15,'right');
    arrow(c,xR+w2/2+46,yPipe-10,xR+w2/2+46,y2+10,THEME.good,null,5); label(c,'F₂ = '+fmt(r.F2)+' N',xR+w2/2+58,(yPipe+y2)/2,THEME.good,15,'left');
    label(c,'P = '+fmt(r.P1)+' kPa',(xL+xR)/2,yPipe+19,THEME.ink,15);
    label(c,a1+' · A₁ = '+fmt(p.A1)+' cm²',xL,495,THEME.ink,14); label(c,a2+' · A₂ = '+fmt(p.A2)+' cm²',xR,525,THEME.ink,14);
    readout(c,['P = F₁ ÷ A₁ = '+fmt(r.P1)+' kPa','F₂ = P × A₂ = '+fmt(r.F2)+' N','F₂ ÷ F₁ = A₂ ÷ A₁ = '+fmt(r.r)],14,12);
  } else {
    const y0=120, yb=440, xw=520;
    c.fillStyle='#8d6e63'; c.fillRect(0,yb,W,H-yb); c.fillStyle='#7cb342'; c.fillRect(700,yb-6,W-700,10);
    const g=c.createLinearGradient(0,y0,0,yb); g.addColorStop(0,'#64b5f6'); g.addColorStop(1,'#0d47a1'); c.fillStyle=g; c.fillRect(0,y0,xw,yb-y0);
    c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2; c.beginPath(); for(let x=0;x<=xw;x+=8){ const yy=y0+3*Math.sin(x/30+(done?0:t*2)); x?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke();
    c.fillStyle='#9e9e9e'; c.beginPath(); c.moveTo(xw,y0-30); c.lineTo(xw+60,y0-30); c.lineTo(xw+190,yb); c.lineTo(xw,yb); c.closePath(); c.fill();
    c.fillStyle='#455a64'; c.fillRect(xw-4,yb-46,14,46);
    c.fillStyle='rgba(255,213,79,0.28)'; c.fillRect(190,y0,60,yb-y0); c.strokeStyle=THEME.gold; c.setLineDash([5,5]); c.strokeRect(190,y0,60,yb-y0); c.setLineDash([]);
    if(!done){ for(let k=0;k<5;k++){ const ph=(t*0.25+k/5)%1; c.fillStyle='rgba(255,255,255,'+(0.6*(1-ph))+')'; c.beginPath(); c.arc(90+k*70,yb-10-(yb-y0-20)*ph,3+3*ph,0,7); c.fill(); } }
    [0.22,0.48,0.74].forEach((fr,k)=>{ const y=y0+(yb-y0)*fr, L=(30+120*fr)*(done?1:0.92+0.08*Math.sin(t*3+k)); arrow(c,xw-L-6,y,xw-6,y,THEME.force,null,4); });
    arrow(c,xw-150,yb-22,xw-10,yb-22,THEME.gold,null,6);
    arrow(c,40,y0,40,yb,THEME.ink,null,3); label(c,'h = '+fmt(r.h)+' m',52,(y0+yb)/2,THEME.ink,16,'left');
    label(c,'A₁ · F = '+fmt(p.F)+' N',220,yb-40,THEME.ink,14);
    label(c,'P = ρgh = '+fmt(r.P1)+' kPa',260,yb+40,THEME.gold,17);
    label(c,a2+' · A₂ = '+fmt(p.A2)+' cm² → F₂ = '+fmt(r.F2)+' N',600,yb+78,THEME.ink,15);
    readout(c,['P = F ÷ A₁ = '+fmt(r.P1)+' kPa','h = P ÷ ρg = '+fmt(r.h)+' m','F₂ = P × A₂ = '+fmt(r.F2)+' N'],W-330,12);
  }
},
problems(p,r,ex){
  const f=fam(ex.id), o={o:tx(ex.id+'.f'),F:fmt(p.F),A1:fmt(p.A1),A2:fmt(p.A2),a1:tx(ex.id+'.a1'),a2:tx(ex.id+'.a2')};
  let cur;
  if(f==='s') cur={from:true,q:tx('q1s',o),steps:[`P₁ = F ÷ A₁ = ${fmt(p.F)} ÷ ${fmt(p.A1)} = ${fmt(r.N1)} N/cm²`,tx('s.kpa'),`P₂ = F ÷ A₂ = ${fmt(p.F)} ÷ ${fmt(p.A2)} = ${fmt(r.N2)} N/cm²`],ans:`P₁ = ${fmt(r.P1)} kPa · P₂ = ${fmt(r.P2)} kPa`};
  else if(f==='l') cur={from:true,q:tx('q1l',o),steps:[`P = F₁ ÷ A₁ = ${fmt(p.F)} ÷ ${fmt(p.A1)} = ${fmt(r.N1)} N/cm² (${fmt(r.P1)} kPa)`,tx('s.pascal'),`F₂ = P × A₂ = ${fmt(r.N1)} × ${fmt(p.A2)}`],ans:`F₂ = ${fmt(r.F2)} N`};
  else cur={from:true,q:tx('q1d',o),steps:[`P = F ÷ A₁ = ${fmt(p.F)} ÷ ${fmt(p.A1)} = ${fmt(r.N1)} N/cm² = ${fmt(r.P1)} kPa`,tx('s.rho'),`h = P ÷ (ρg) = ${fmt(r.P1*1000)} ÷ (1000 × 9.8)`],ans:`P = ${fmt(r.P1)} kPa · h = ${fmt(r.h)} m`};
  const W2=pick([400,500,600]), A2=pick([200,250,400]);
  const q2={q:tx('q2',{W:W2,A:A2}),steps:[`P = F ÷ A = ${W2} ÷ ${A2} = ${fmt(W2/A2)} N/cm²`,tx('s.kpa')],ans:`P = ${fmt(W2/A2*10)} kPa`};
  const a3=pick([2,4,5,10]), b3=a3*pick([20,50,100]), F3=pick([10000,15000,20000]);
  const q3={q:tx('q3',{a:a3,b:b3,F:F3}),steps:['F₁ ÷ A₁ = F₂ ÷ A₂ → F₁ = F₂ × A₁ ÷ A₂',`F₁ = ${F3} × ${a3} ÷ ${b3}`],ans:`F₁ = ${fmt(F3*a3/b3)} N`};
  const h4=pick([2,5,10,20,30]);
  const q4={q:tx('q4',{h:h4}),steps:['P = ρ × g × h',`P = 1000 × 10 × ${h4} = ${fmt(10000*h4)} Pa`],ans:`P = ${fmt(10*h4)} kPa`};
  const h5=pick([5,10,20,30]);
  const q5={q:tx('q5',{h:h5}),steps:['P_g = ρ g h = 1000 × 9.8 × '+h5+' = '+fmt(9.8*h5)+' kPa',`P = P₀ + ρ g h = 101 + ${fmt(9.8*h5)}`],ans:`P_g = ${fmt(9.8*h5)} kPa · P = ${fmt(101+9.8*h5)} kPa`};
  const g6=pick([200,220,240,300]);
  const q6={q:tx('q6',{g:g6}),steps:[tx('s6a'),`P = ${g6} + 101`],ans:`P = ${g6+101} kPa`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const raw=x.raw, areas=[]; let m; AREA.lastIndex=0;
  while((m=AREA.exec(raw))){ const u=m[2].toLowerCase(), v=+m[1];
    const k=/mm/.test(u)?0.01:/(cm|cent|सेमी|सेंटी|సెం|செ|சென்|ಸೆಂ)/.test(u)?1:10000;
    areas.push(v*k); nums.filter(n=>n.at===m.index).forEach(n=>n.kind='used'); }
  const fs=x.byKind('force'), ms=x.byKind('mass'), ps=x.byKind('pressure'), ls=x.byKind('length');
  if(areas[0]!=null) setP('A1',areas[0]); if(areas[1]!=null) setP('A2',areas[1]);
  const A1=x.p.A1, A2=x.p.A2, lift=x.ex&&x.ex.id==='lift';
  if(fs[0]) setP('F',fs[0].v*fs[0].f);
  if(ms[0]){ const Wt=ms[0].v*ms[0].f*G;
    if(lift&&!fs[0]){ const F=Wt*A1/A2; setP('F',F,tx('und.load',{m:fmt(ms[0].v*ms[0].f),W:fmt(Wt),F:fmt(F)})); }
    else if(!fs[0]) setP('F',Wt,tx('und.m',{m:fmt(ms[0].v*ms[0].f),F:fmt(Wt)})); }
  if(ps[0]&&!fs[0]&&!ms[0]){ const P=ps[0].v*ps[0].f, F=P*A1/10; setP('F',F,tx('und.P',{P:fmt(P),F:fmt(F)})); }
  if(ls[0]&&!fs[0]&&!ms[0]&&!ps[0]&&(x.ex&&x.ex.id==='dam'||x.has(q,x.KW.deep||[]))){ const h=ls[0].v*ls[0].f, F=G*h*A1/10; setP('F',F,tx('und.h',{h:fmt(h),P:fmt(G*h),F:fmt(F)})); }
},
tests:[
  ["en","knife edge 0.4 cm² and flat side 40 cm², a push of 40 N","knife",{"F":40,"A1":0.4,"A2":40}],
  ["en","jeep weighing 12000 N on sand: narrow tyres 600 cm², wide tyres 2000 cm²","tyres",{"F":12000,"A1":600,"A2":2000}],
  ["en","hydraulic lift: 200 N on a 10 cm² piston, big piston 1000 cm²","lift",{"F":200,"A1":10,"A2":1000}],
  ["en","car workshop hydraulic lift raises a 1500 kg car","lift",{"F":147,"A1":10,"A2":1000}],
  ["en","water pressure at the foot of a dam 50 m deep","dam",{"F":4900,"A1":100}],
  ["es","cuchillo: filo de 0.4 cm² y lado plano de 40 cm², fuerza de 40 N","knife",{"F":40,"A1":0.4,"A2":40}],
  ["es","presión del agua al pie de una presa de 30 metros de profundidad","dam",{"F":2940,"A1":100}],
  ["hi","चाकू की धार 0.4 वर्ग सेमी, चपटी तरफ़ 40 वर्ग सेमी, 40 न्यूटन बल","knife",{"F":40,"A1":0.4,"A2":40}],
  ["hi","हाइड्रोलिक लिफ्ट: छोटे पिस्टन 10 वर्ग सेमी पर 200 न्यूटन, बड़ा पिस्टन 1000 वर्ग सेमी","lift",{"F":200,"A1":10,"A2":1000}],
  ["te","ఇసుకపై 12000 న్యూటన్ జీపు: సన్నని టైర్లు 600 చ.సెం.మీ, వెడల్పాటి టైర్లు 2000 చ.సెం.మీ","tyres",{"F":12000,"A1":600,"A2":2000}],
  ["te","50 మీటర్ల లోతైన ఆనకట్ట అడుగున నీటి పీడనం","dam",{"F":4900,"A1":100}],
  ["ta","நீரியல் உயர்த்தி: 10 சதுர செ.மீ பிஸ்டனில் 200 நியூட்டன், பெரிய பிஸ்டன் 1000 சதுர செ.மீ","lift",{"F":200,"A1":10,"A2":1000}],
  ["ta","கத்தியின் கூர்முனை 0.4 சதுர செ.மீ, தட்டையான பக்கம் 40 சதுர செ.மீ, 40 நியூட்டன் விசை","knife",{"F":40,"A1":0.4,"A2":40}],
  ["kn","ಮರಳಿನ ಮೇಲೆ 12000 ನ್ಯೂಟನ್ ಜೀಪು: ಕಿರಿದಾದ ಟೈರ್ 600 ಚದರ ಸೆಂ.ಮೀ, ಅಗಲ ಟೈರ್ 2000 ಚದರ ಸೆಂ.ಮೀ","tyres",{"F":12000,"A1":600,"A2":2000}],
  ["kn","50 ಮೀಟರ್ ಆಳದ ಅಣೆಕಟ್ಟಿನ ತಳದಲ್ಲಿ ನೀರಿನ ಒತ್ತಡ","dam",{"F":4900,"A1":100}]
],
i18n:{
 en:{
  "sw.knife":"You push a knife with {F} N (newtons: how hard you push). The sharp edge touches {A1} cm² (square centimetres); the flat side would touch {A2} cm².","sw.tyres":"A jeep weighs {F} N (newtons). Narrow tyres touch the sand over {A1} cm² (square centimetres); wide tyres over {A2} cm².","sw.lift":"In a workshop lift, you push a small piston (a plunger) of {A1} cm² (square centimetres) with {F} N (newtons). Oil joins it to a big piston of {A2} cm².","sw.dam":"In a dam, the water above a {A1} cm² (square centimetres) patch weighs {F} N (newtons). At that depth there is a gate of {A2} cm².","sw.idea":"<b>Pressure</b> is the force on each bit of area: force ÷ area. The same force on a smaller area gives a bigger pressure.","sw.pascal":"A liquid passes the same pressure on everywhere (<b>Pascal's law</b>).","sw.deeper":"Deeper water presses harder.","sw.calc":"{F} ÷ {A1} = {N1} N on each cm², which is <b>{P1} kPa</b> (kilopascals: 1 N per cm² = 10 kPa).","sw.spread":"On {A2} cm²: {F} ÷ {A2} = {P2} kPa. The area is {r} times bigger, so the pressure is {r} times smaller.","sw.knife2":"That is why a sharp edge cuts.","sw.tyres2":"That is why wide tyres sink less.","sw.lift2":"Each of the big piston's {A2} cm² also gets {N1} N: {N1} × {A2} = <b>{F2} N</b>, {r} times your push (enough to lift {m2} kg). But it rises {r} times less far.","sw.dam2":"That pressure means water {h} m deep (about 10 kPa for every metre). The gate of {A2} cm² feels {F2} N, so dam walls are thickest at the bottom.","sw.try":"Try it: make area A₁ smaller and watch the pressure number in kPa go up.",
  "t5":"Absolute vs gauge pressure: a tyre gauge or a blood-pressure cuff reads the pressure ABOVE the air around it (gauge). Absolute pressure adds the atmosphere: P = P_g + P₀, with P₀ ≈ 101 kPa. In a liquid, P = P₀ + ρgh.","q5":"A diver is {h} m below the surface of a lake. Find the gauge pressure and the absolute pressure on her. (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"A tyre gauge reads {g} kPa. What is the absolute pressure of the air inside the tyre? (P₀ = 101 kPa)","s6a":"The gauge reads pressure above the atmosphere: P = P_g + P₀",
  "name":"Pressure & Pascal's Law",
  "fsub":"1 N/cm² = 10 kPa · Pascal's law: a liquid passes pressure on equally, so F₁/A₁ = F₂/A₂ · in water P = ρgh",
  "idea":"Pressure is force per unit area. The same force on a smaller area gives a bigger pressure. A liquid passes pressure on equally in all directions (Pascal's law), and deeper water presses harder.",
  "p.F":"force F (F₁)","p.A1":"area A₁","p.A2":"area A₂",
  "ex.knife":"🔪 Knife: edge vs flat side","ex.tyres":"🏜️ Wide tyres on sand","ex.lift":"🚗 Workshop hydraulic lift","ex.dam":"🌊 Water pressure in a dam",
  "knife.f":"push on the knife","knife.a1":"edge","knife.a2":"flat side",
  "tyres.f":"weight of the jeep","tyres.a1":"narrow tyres","tyres.a2":"wide tyres",
  "lift.f":"push on the small piston","lift.a1":"small piston","lift.a2":"big piston",
  "dam.f":"weight of water above A₁","dam.a1":"water column","dam.a2":"sluice gate",
  "v.P1":"pressure on A₁","v.P2":"pressure on A₂","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"pressure (same all through the liquid)","v.F2":"force on A₂","v.m":"mass it can lift","v.h":"depth h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa.",
  "t2s":"The same {F} N on A₂ = {A2} cm² gives only {P2} kPa: an area {r} times bigger, a pressure {r} times smaller.",
  "t2l":"Pascal's law: the oil passes the same {P} kPa to the big piston, so F₂ = P × A₂ = {F2} N, {r} times the push.",
  "t2d":"This pressure means a depth h = P ÷ ρg = {h} m of water. The sluice gate ({A2} cm²) feels F₂ = P × A₂ = {F2} N.",
  "t3.knife":"Ask: why do we sharpen a knife, but give school bags wide straps?",
  "t3.tyres":"Ask: the jeep is just as heavy on wide tyres. Why does it sink less?",
  "t3.lift":"Ask: we get a much bigger force for free. What do we give up? (The big piston rises much less than the small one goes down.)",
  "t3.dam":"Ask: why is a dam wall much thicker at the bottom than at the top?",
  "t4.knife":"A sharp edge is a tiny fraction of a millimetre wide, so even a gentle push gives {P} kPa. Needles, nails and drawing pins work the same way.",
  "t4.tyres":"Desert jeeps, tractors and camels spread their weight over a big area, so they sink less into sand or mud. Snowshoes do the same on snow.",
  "t4.lift":"Workshop lifts, car jacks, dentist chairs and car brakes all use a liquid to pass pressure from a small piston to a big one.",
  "t4.dam":"Water pressure grows by about 10 kPa for every metre of depth, whatever the shape of the lake. Divers feel it in their ears.",
  "q1s":"On the board: a {o} of {F} N acts on the {a1} ({A1} cm²), then on the {a2} ({A2} cm²). Find both pressures.",
  "q1l":"On the board: a push of {F} N acts on the small piston ({A1} cm²) of a hydraulic lift. The big piston is {A2} cm². What force pushes up the car?",
  "q1d":"On the board: at the foot of the dam, the water above A₁ = {A1} cm² weighs {F} N. Find the pressure there and the depth of the water. (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"Pascal's law: the same pressure acts on the big piston",
  "s.rho":"Pressure in a liquid: P = ρgh, so h = P ÷ (ρg)",
  "q2":"A student who weighs {W} N stands on both feet, which touch the floor over {A} cm² in all. What pressure do they put on the floor?",
  "q3":"In a car jack the small piston is {a} cm² and the big piston {b} cm². What push on the small piston holds up a load of {F} N?",
  "q4":"What is the water pressure {h} m below the surface of a lake? (ρ = 1000 kg/m³, g = 10 m/s², leave out the air pressure)",
  "und.m":"mass {m} kg → weight F = {F} N",
  "und.load":"load {m} kg = {W} N → push F₁ = {F} N",
  "und.P":"pressure {P} kPa → F = P × A₁ = {F} N",
  "und.h":"depth {h} m → P = ρgh = {P} kPa → F = {F} N"
 },
 es:{
  "sw.knife":"Empujas un cuchillo con {F} N (newtons: cuánta fuerza haces). El filo toca {A1} cm² (centímetros cuadrados); el lado plano tocaría {A2} cm².","sw.tyres":"Un jeep pesa {F} N (newtons). Las ruedas estrechas tocan la arena en {A1} cm² (centímetros cuadrados); las anchas en {A2} cm².","sw.lift":"En un elevador de taller, empujas un pistón pequeño (un émbolo) de {A1} cm² (centímetros cuadrados) con {F} N (newtons). El aceite lo une a un pistón grande de {A2} cm².","sw.dam":"En una presa, el agua sobre un trozo de {A1} cm² (centímetros cuadrados) pesa {F} N (newtons). A esa profundidad hay una compuerta de {A2} cm².","sw.idea":"La <b>presión</b> es la fuerza sobre cada trocito de área: fuerza ÷ área. La misma fuerza sobre un área más pequeña da una presión mayor.","sw.pascal":"Un líquido transmite la misma presión a todas partes (<b>principio de Pascal</b>).","sw.deeper":"El agua más profunda empuja más fuerte.","sw.calc":"{F} ÷ {A1} = {N1} N en cada cm², que son <b>{P1} kPa</b> (kilopascales: 1 N por cm² = 10 kPa).","sw.spread":"Sobre {A2} cm²: {F} ÷ {A2} = {P2} kPa. El área es {r} veces mayor, así que la presión es {r} veces menor.","sw.knife2":"Por eso corta un filo afilado.","sw.tyres2":"Por eso las ruedas anchas se hunden menos.","sw.lift2":"Cada uno de los {A2} cm² del pistón grande recibe también {N1} N: {N1} × {A2} = <b>{F2} N</b>, {r} veces tu empuje (suficiente para levantar {m2} kg). Pero sube {r} veces menos distancia.","sw.dam2":"Esa presión corresponde a agua de {h} m de profundidad (unos 10 kPa por cada metro). La compuerta de {A2} cm² soporta {F2} N, por eso los muros de las presas son más gruesos abajo.","sw.try":"Pruébalo: haz más pequeña el área A₁ y mira cómo sube el número de la presión en kPa.",
  "t5":"Presión absoluta y manométrica: un manómetro de neumático o un tensiómetro mide la presión POR ENCIMA del aire que lo rodea (manométrica). La absoluta suma la atmósfera: P = P_g + P₀, con P₀ ≈ 101 kPa. En un líquido, P = P₀ + ρgh.","q5":"Una buceadora está {h} m bajo la superficie de un lago. Halla la presión manométrica y la absoluta sobre ella. (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"Un manómetro de neumático marca {g} kPa. ¿Cuál es la presión absoluta del aire dentro del neumático? (P₀ = 101 kPa)","s6a":"El manómetro mide la presión por encima de la atmosférica: P = P_g + P₀",
  "name":"Presión y principio de Pascal",
  "fsub":"1 N/cm² = 10 kPa · principio de Pascal: un líquido transmite la presión por igual, así que F₁/A₁ = F₂/A₂ · en el agua P = ρgh",
  "idea":"La presión es la fuerza por unidad de superficie. La misma fuerza sobre un área menor da una presión mayor. Un líquido transmite la presión por igual en todas direcciones (principio de Pascal), y el agua más profunda empuja más.",
  "p.F":"fuerza F (F₁)","p.A1":"área A₁","p.A2":"área A₂",
  "ex.knife":"🔪 Cuchillo: filo o lado plano","ex.tyres":"🏜️ Llantas anchas en la arena","ex.lift":"🚗 Elevador hidráulico de taller","ex.dam":"🌊 Presión del agua en una presa",
  "knife.f":"empuje sobre el cuchillo","knife.a1":"filo","knife.a2":"lado plano",
  "tyres.f":"peso del jeep","tyres.a1":"llantas angostas","tyres.a2":"llantas anchas",
  "lift.f":"empuje sobre el pistón pequeño","lift.a1":"pistón pequeño","lift.a2":"pistón grande",
  "dam.f":"peso del agua sobre A₁","dam.a1":"columna de agua","dam.a2":"compuerta",
  "v.P1":"presión sobre A₁","v.P2":"presión sobre A₂","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"presión (igual en todo el líquido)","v.F2":"fuerza sobre A₂","v.m":"masa que puede levantar","v.h":"profundidad h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa.",
  "t2s":"Los mismos {F} N sobre A₂ = {A2} cm² dan solo {P2} kPa: un área {r} veces mayor, una presión {r} veces menor.",
  "t2l":"Principio de Pascal: el aceite transmite los mismos {P} kPa al pistón grande, así que F₂ = P × A₂ = {F2} N, {r} veces el empuje.",
  "t2d":"Esta presión corresponde a una profundidad h = P ÷ ρg = {h} m de agua. La compuerta ({A2} cm²) recibe F₂ = P × A₂ = {F2} N.",
  "t3.knife":"Pregunta: ¿por qué afilamos el cuchillo, pero las mochilas tienen correas anchas?",
  "t3.tyres":"Pregunta: con llantas anchas el jeep pesa lo mismo. ¿Por qué se hunde menos?",
  "t3.lift":"Pregunta: obtenemos una fuerza mucho mayor. ¿Qué cedemos a cambio? (El pistón grande sube mucho menos de lo que baja el pequeño.)",
  "t3.dam":"Pregunta: ¿por qué la pared de una presa es mucho más gruesa abajo que arriba?",
  "t4.knife":"Un filo mide una pequeña fracción de milímetro, así que un empuje suave ya da {P} kPa. Las agujas, los clavos y las chinchetas funcionan igual.",
  "t4.tyres":"Los jeeps del desierto, los tractores y los camellos reparten su peso en un área grande y se hunden menos en la arena o el barro. Las raquetas de nieve hacen lo mismo.",
  "t4.lift":"Los elevadores de taller, los gatos hidráulicos, los sillones del dentista y los frenos del auto usan un líquido para pasar la presión de un pistón pequeño a uno grande.",
  "t4.dam":"La presión del agua aumenta unos 10 kPa por cada metro de profundidad, sea cual sea la forma del lago. Los buzos la sienten en los oídos.",
  "q1s":"En la pizarra: un {o} de {F} N actúa sobre el {a1} ({A1} cm²) y luego sobre el {a2} ({A2} cm²). Halla las dos presiones.",
  "q1l":"En la pizarra: un empuje de {F} N actúa sobre el pistón pequeño ({A1} cm²) de un elevador hidráulico. El pistón grande mide {A2} cm². ¿Qué fuerza levanta el auto?",
  "q1d":"En la pizarra: al pie de la presa, el agua sobre A₁ = {A1} cm² pesa {F} N. Halla la presión allí y la profundidad del agua. (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"Principio de Pascal: la misma presión actúa sobre el pistón grande",
  "s.rho":"Presión en un líquido: P = ρgh, así que h = P ÷ (ρg)",
  "q2":"Un estudiante que pesa {W} N está de pie; sus dos pies tocan el suelo en {A} cm² en total. ¿Qué presión ejerce sobre el suelo?",
  "q3":"En un gato hidráulico el pistón pequeño mide {a} cm² y el grande {b} cm². ¿Qué empuje sobre el pistón pequeño sostiene una carga de {F} N?",
  "q4":"¿Cuál es la presión del agua a {h} m bajo la superficie de un lago? (ρ = 1000 kg/m³, g = 10 m/s², sin contar la presión del aire)",
  "und.m":"masa {m} kg → peso F = {F} N",
  "und.load":"carga {m} kg = {W} N → empuje F₁ = {F} N",
  "und.P":"presión {P} kPa → F = P × A₁ = {F} N",
  "und.h":"profundidad {h} m → P = ρgh = {P} kPa → F = {F} N"
 },
 hi:{
  "sw.knife":"आप एक चाकू को {F} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) से धकेलते हैं। तेज़ धार {A1} cm² (वर्ग सेंटीमीटर) को छूती है; चपटी तरफ़ {A2} cm² को छूती।","sw.tyres":"एक जीप का भार {F} N (न्यूटन) है। पतले टायर रेत को {A1} cm² (वर्ग सेंटीमीटर) पर छूते हैं; चौड़े टायर {A2} cm² पर।","sw.lift":"वर्कशॉप की लिफ़्ट में आप {A1} cm² (वर्ग सेंटीमीटर) के छोटे पिस्टन (एक प्लंजर) को {F} N (न्यूटन) से दबाते हैं। तेल उसे {A2} cm² के बड़े पिस्टन से जोड़ता है।","sw.dam":"एक बाँध में {A1} cm² (वर्ग सेंटीमीटर) के टुकड़े के ऊपर के पानी का भार {F} N (न्यूटन) है। उस गहराई पर {A2} cm² का एक फाटक है।","sw.idea":"<b>दाब</b> क्षेत्रफल के हर हिस्से पर लगने वाला बल है: बल ÷ क्षेत्रफल। वही बल छोटे क्षेत्रफल पर ज़्यादा दाब देता है।","sw.pascal":"द्रव वही दाब हर जगह आगे पहुँचाता है (<b>पास्कल का नियम</b>)।","sw.deeper":"गहरा पानी ज़्यादा ज़ोर से दबाता है।","sw.calc":"{F} ÷ {A1} = हर cm² पर {N1} N, यानी <b>{P1} kPa</b> (किलोपास्कल: 1 N प्रति cm² = 10 kPa)।","sw.spread":"{A2} cm² पर: {F} ÷ {A2} = {P2} kPa। क्षेत्रफल {r} गुना बड़ा है, इसलिए दाब {r} गुना छोटा है।","sw.knife2":"इसीलिए तेज़ धार काटती है।","sw.tyres2":"इसीलिए चौड़े टायर कम धँसते हैं।","sw.lift2":"बड़े पिस्टन के {A2} cm² में से हर एक को भी {N1} N मिलता है: {N1} × {A2} = <b>{F2} N</b>, आपके धक्के का {r} गुना ({m2} kg उठाने के लिए काफ़ी)। पर यह {r} गुना कम दूरी तक उठता है।","sw.dam2":"इस दाब का मतलब है {h} m गहरा पानी (हर मीटर के लिए लगभग 10 kPa)। {A2} cm² का फाटक {F2} N सहता है, इसलिए बाँध की दीवारें नीचे सबसे मोटी होती हैं।","sw.try":"करके देखिए: क्षेत्रफल A₁ को छोटा कीजिए और kPa में दाब की संख्या को बढ़ते देखिए।",
  "t5":"निरपेक्ष और गेज दाब: टायर गेज या रक्तचाप मापी आसपास की वायु से अधिक दाब (गेज दाब) पढ़ता है। निरपेक्ष दाब में वायुमंडल जुड़ता है: P = P_g + P₀, जहाँ P₀ ≈ 101 kPa। द्रव में P = P₀ + ρgh।","q5":"एक गोताखोर झील की सतह से {h} m नीचे है। उस पर गेज दाब और निरपेक्ष दाब ज्ञात कीजिए। (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"टायर गेज {g} kPa पढ़ता है। टायर के अंदर वायु का निरपेक्ष दाब कितना है? (P₀ = 101 kPa)","s6a":"गेज वायुमंडल से ऊपर का दाब पढ़ता है: P = P_g + P₀",
  "name":"दाब और पास्कल का नियम",
  "fsub":"1 N/cm² = 10 kPa · पास्कल का नियम: द्रव दाब को हर ओर समान रूप से पहुँचाता है, इसलिए F₁/A₁ = F₂/A₂ · पानी में P = ρgh",
  "idea":"दाब = प्रति एकांक क्षेत्रफल पर लगने वाला बल। वही बल छोटे क्षेत्रफल पर ज़्यादा दाब देता है। द्रव दाब को सभी दिशाओं में समान रूप से पहुँचाता है (पास्कल का नियम), और गहरे पानी का दाब ज़्यादा होता है।",
  "p.F":"बल F (F₁)","p.A1":"क्षेत्रफल A₁","p.A2":"क्षेत्रफल A₂",
  "ex.knife":"🔪 चाकू: धार और चपटी तरफ़","ex.tyres":"🏜️ रेत पर चौड़े टायर","ex.lift":"🚗 गैराज की हाइड्रोलिक लिफ्ट","ex.dam":"🌊 बाँध में पानी का दाब",
  "knife.f":"चाकू पर धक्का","knife.a1":"धार","knife.a2":"चपटी तरफ़",
  "tyres.f":"जीप का भार","tyres.a1":"पतले टायर","tyres.a2":"चौड़े टायर",
  "lift.f":"छोटे पिस्टन पर धक्का","lift.a1":"छोटा पिस्टन","lift.a2":"बड़ा पिस्टन",
  "dam.f":"A₁ के ऊपर के पानी का भार","dam.a1":"पानी का स्तंभ","dam.a2":"जल-द्वार",
  "v.P1":"A₁ पर दाब","v.P2":"A₂ पर दाब","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"दाब (पूरे द्रव में समान)","v.F2":"A₂ पर बल","v.m":"उठाया जा सकने वाला द्रव्यमान","v.h":"गहराई h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa।",
  "t2s":"वही {F} N जब A₂ = {A2} cm² पर लगता है तो दाब केवल {P2} kPa होता है: क्षेत्रफल {r} गुना बड़ा, दाब {r} गुना कम।",
  "t2l":"पास्कल का नियम: तेल वही {P} kPa दाब बड़े पिस्टन तक पहुँचाता है, इसलिए F₂ = P × A₂ = {F2} N, यानी धक्के का {r} गुना।",
  "t2d":"इस दाब का अर्थ है पानी की गहराई h = P ÷ ρg = {h} m। जल-द्वार ({A2} cm²) पर बल F₂ = P × A₂ = {F2} N लगता है।",
  "t3.knife":"पूछिए: चाकू की धार तेज़ क्यों करते हैं, पर स्कूल बैग के पट्टे चौड़े क्यों बनाते हैं?",
  "t3.tyres":"पूछिए: चौड़े टायरों पर भी जीप उतनी ही भारी है। फिर वह कम क्यों धँसती है?",
  "t3.lift":"पूछिए: हमें बहुत बड़ा बल मिलता है। बदले में क्या खोते हैं? (छोटा पिस्टन जितना नीचे जाता है, बड़ा उससे बहुत कम ऊपर उठता है।)",
  "t3.dam":"पूछिए: बाँध की दीवार ऊपर की तुलना में नीचे बहुत मोटी क्यों होती है?",
  "t4.knife":"धार की चौड़ाई एक मिलीमीटर का छोटा-सा भाग होती है, इसलिए हल्का धक्का भी {P} kPa दाब देता है। सुई, कील और ड्राइंग पिन भी इसी तरह काम करते हैं।",
  "t4.tyres":"रेगिस्तान की जीप, ट्रैक्टर और ऊँट अपना भार बड़े क्षेत्रफल पर फैलाते हैं, इसलिए रेत या कीचड़ में कम धँसते हैं। बर्फ़ पर चलने के जूते भी यही करते हैं।",
  "t4.lift":"गैराज की लिफ्ट, कार जैक, दंत चिकित्सक की कुर्सी और गाड़ी के ब्रेक सभी द्रव से दाब को छोटे पिस्टन से बड़े पिस्टन तक पहुँचाते हैं।",
  "t4.dam":"पानी का दाब हर मीटर गहराई पर लगभग 10 kPa बढ़ता है, झील का आकार चाहे जो हो। गोताखोर इसे अपने कानों में महसूस करते हैं।",
  "q1s":"बोर्ड पर: {F} N का {o} पहले {a1} ({A1} cm²) पर, फिर {a2} ({A2} cm²) पर लगता है। दोनों दाब ज्ञात कीजिए।",
  "q1l":"बोर्ड पर: हाइड्रोलिक लिफ्ट के छोटे पिस्टन ({A1} cm²) पर {F} N का धक्का लगता है। बड़ा पिस्टन {A2} cm² का है। कार को कितना बल ऊपर धकेलता है?",
  "q1d":"बोर्ड पर: बाँध के तल पर A₁ = {A1} cm² के ऊपर के पानी का भार {F} N है। वहाँ का दाब और पानी की गहराई ज्ञात कीजिए। (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"पास्कल का नियम: बड़े पिस्टन पर भी वही दाब लगता है",
  "s.rho":"द्रव में दाब: P = ρgh, इसलिए h = P ÷ (ρg)",
  "q2":"{W} N भार वाला एक विद्यार्थी दोनों पैरों पर खड़ा है; पैर कुल {A} cm² में फ़र्श को छूते हैं। वह फ़र्श पर कितना दाब डालता है?",
  "q3":"कार जैक का छोटा पिस्टन {a} cm² और बड़ा पिस्टन {b} cm² का है। {F} N के भार को थामने के लिए छोटे पिस्टन पर कितना धक्का चाहिए?",
  "q4":"झील की सतह से {h} m नीचे पानी का दाब कितना है? (ρ = 1000 kg/m³, g = 10 m/s², वायु का दाब छोड़ दें)",
  "und.m":"द्रव्यमान {m} kg → भार F = {F} N",
  "und.load":"भार {m} kg = {W} N → धक्का F₁ = {F} N",
  "und.P":"दाब {P} kPa → F = P × A₁ = {F} N",
  "und.h":"गहराई {h} m → P = ρgh = {P} kPa → F = {F} N"
 },
 te:{
  "sw.knife":"మీరు ఒక కత్తిని {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) తో నెడతారు. పదునైన అంచు {A1} cm² (చదరపు సెంటీమీటర్లు) ను తాకుతుంది; చదునైన వైపు {A2} cm² ను తాకుతుంది.","sw.tyres":"ఒక జీపు బరువు {F} N (న్యూటన్లు). సన్నని టైర్లు ఇసుకను {A1} cm² (చదరపు సెంటీమీటర్లు) మేర తాకుతాయి; వెడల్పాటి టైర్లు {A2} cm² మేర.","sw.lift":"వర్క్‌షాప్ లిఫ్ట్‌లో మీరు {A1} cm² (చదరపు సెంటీమీటర్లు) చిన్న పిస్టన్‌ను (ఒక ప్లంజర్) {F} N (న్యూటన్లు) తో నెడతారు. నూనె దాన్ని {A2} cm² పెద్ద పిస్టన్‌కు కలుపుతుంది.","sw.dam":"ఒక ఆనకట్టలో {A1} cm² (చదరపు సెంటీమీటర్లు) భాగం పైన ఉన్న నీటి బరువు {F} N (న్యూటన్లు). ఆ లోతులో {A2} cm² గేటు ఉంది.","sw.idea":"<b>పీడనం</b> అంటే వైశాల్యంలోని ప్రతి భాగంపై బలం: బలం ÷ వైశాల్యం. అదే బలం చిన్న వైశాల్యంపై ఎక్కువ పీడనం ఇస్తుంది.","sw.pascal":"ద్రవం అదే పీడనాన్ని అన్ని చోట్లకూ అందిస్తుంది (<b>పాస్కల్ నియమం</b>).","sw.deeper":"లోతైన నీరు ఎక్కువ గట్టిగా నొక్కుతుంది.","sw.calc":"{F} ÷ {A1} = ప్రతి cm² పై {N1} N, అంటే <b>{P1} kPa</b> (కిలోపాస్కల్‌లు: cm² కు 1 N = 10 kPa).","sw.spread":"{A2} cm² పై: {F} ÷ {A2} = {P2} kPa. వైశాల్యం {r} రెట్లు పెద్దది, కాబట్టి పీడనం {r} రెట్లు చిన్నది.","sw.knife2":"అందుకే పదునైన అంచు కోస్తుంది.","sw.tyres2":"అందుకే వెడల్పాటి టైర్లు తక్కువగా దిగబడతాయి.","sw.lift2":"పెద్ద పిస్టన్‌లోని {A2} cm² లో ప్రతిదానికీ {N1} N అందుతుంది: {N1} × {A2} = <b>{F2} N</b>, మీ తోపుకు {r} రెట్లు ({m2} kg ఎత్తడానికి సరిపోతుంది). కానీ అది {r} రెట్లు తక్కువ దూరం పైకి లేస్తుంది.","sw.dam2":"ఆ పీడనం అంటే {h} m లోతు నీరు (ప్రతి మీటరుకు సుమారు 10 kPa). {A2} cm² గేటుపై {F2} N పడుతుంది, అందుకే ఆనకట్ట గోడలు అడుగున అత్యంత మందంగా ఉంటాయి.","sw.try":"ప్రయత్నించండి: వైశాల్యం A₁ ను చిన్నది చేసి kPa లో పీడనం సంఖ్య పెరగడం చూడండి.",
  "t5":"పరమ పీడనం, గేజ్ పీడనం: టైర్ గేజ్ లేదా రక్తపోటు మాపకం చుట్టూ ఉన్న గాలి కంటే ఎక్కువైన పీడనాన్ని (గేజ్ పీడనం) చూపుతుంది. పరమ పీడనంలో వాతావరణం కలుస్తుంది: P = P_g + P₀, P₀ ≈ 101 kPa. ద్రవంలో P = P₀ + ρgh.","q5":"ఒక డైవర్ సరస్సు ఉపరితలం నుంచి {h} m లోతులో ఉంది. ఆమెపై గేజ్ పీడనం, పరమ పీడనం కనుగొనండి. (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"టైర్ గేజ్ {g} kPa చూపుతుంది. టైర్ లోపలి గాలి పరమ పీడనం ఎంత? (P₀ = 101 kPa)","s6a":"గేజ్ వాతావరణం కంటే ఎక్కువ పీడనాన్ని చూపుతుంది: P = P_g + P₀",
  "name":"పీడనం, పాస్కల్ నియమం",
  "fsub":"1 N/cm² = 10 kPa · పాస్కల్ నియమం: ద్రవం పీడనాన్ని అన్ని వైపులా సమానంగా ప్రసారం చేస్తుంది, కాబట్టి F₁/A₁ = F₂/A₂ · నీటిలో P = ρgh",
  "idea":"ప్రమాణ వైశాల్యంపై పనిచేసే బలమే పీడనం. అదే బలం చిన్న వైశాల్యంపై ఎక్కువ పీడనాన్ని కలిగిస్తుంది. ద్రవం పీడనాన్ని అన్ని దిశలలో సమానంగా ప్రసారం చేస్తుంది (పాస్కల్ నియమం), లోతైన నీరు ఎక్కువ పీడనం కలిగిస్తుంది.",
  "p.F":"బలం F (F₁)","p.A1":"వైశాల్యం A₁","p.A2":"వైశాల్యం A₂",
  "ex.knife":"🔪 కత్తి: పదును అంచు, చదునైన వైపు","ex.tyres":"🏜️ ఇసుకపై వెడల్పాటి టైర్లు","ex.lift":"🚗 గ్యారేజీ హైడ్రాలిక్ లిఫ్ట్","ex.dam":"🌊 ఆనకట్టలో నీటి పీడనం",
  "knife.f":"కత్తిపై తోపుడు","knife.a1":"పదును అంచు","knife.a2":"చదునైన వైపు",
  "tyres.f":"జీపు బరువు","tyres.a1":"సన్నని టైర్లు","tyres.a2":"వెడల్పాటి టైర్లు",
  "lift.f":"చిన్న పిస్టన్‌పై తోపుడు","lift.a1":"చిన్న పిస్టన్","lift.a2":"పెద్ద పిస్టన్",
  "dam.f":"A₁ పై ఉన్న నీటి బరువు","dam.a1":"నీటి స్తంభం","dam.a2":"తూము ద్వారం",
  "v.P1":"A₁ పై పీడనం","v.P2":"A₂ పై పీడనం","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"పీడనం (ద్రవమంతటా ఒకటే)","v.F2":"A₂ పై బలం","v.m":"ఎత్తగల ద్రవ్యరాశి","v.h":"లోతు h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa.",
  "t2s":"అదే {F} N బలం A₂ = {A2} cm² పై పనిచేస్తే పీడనం {P2} kPa మాత్రమే: వైశాల్యం {r} రెట్లు ఎక్కువ, పీడనం {r} రెట్లు తక్కువ.",
  "t2l":"పాస్కల్ నియమం: నూనె అదే {P} kPa పీడనాన్ని పెద్ద పిస్టన్‌కు ప్రసారం చేస్తుంది, కాబట్టి F₂ = P × A₂ = {F2} N, అంటే తోపుడుకు {r} రెట్లు.",
  "t2d":"ఈ పీడనం అంటే నీటి లోతు h = P ÷ ρg = {h} m. తూము ద్వారం ({A2} cm²) పై F₂ = P × A₂ = {F2} N బలం పనిచేస్తుంది.",
  "t3.knife":"అడగండి: కత్తికి పదును ఎందుకు పెడతాం, కానీ బడి సంచులకు వెడల్పాటి పట్టీలు ఎందుకు?",
  "t3.tyres":"అడగండి: వెడల్పాటి టైర్లతోనూ జీపు బరువు అంతే. మరి తక్కువగా ఎందుకు కూరుకుపోతుంది?",
  "t3.lift":"అడగండి: మనకు చాలా పెద్ద బలం వస్తుంది. బదులుగా ఏమి కోల్పోతాం? (చిన్న పిస్టన్ కిందికి దిగినంత పెద్దది పైకి లేవదు, చాలా తక్కువే లేస్తుంది.)",
  "t3.dam":"అడగండి: ఆనకట్ట గోడ పైన కంటే అడుగున ఎందుకు చాలా మందంగా ఉంటుంది?",
  "t4.knife":"పదును అంచు వెడల్పు ఒక మిల్లీమీటరులో చిన్న భాగం మాత్రమే, కాబట్టి మెల్లని తోపుడు కూడా {P} kPa పీడనం ఇస్తుంది. సూదులు, మేకులు, డ్రాయింగ్ పిన్నులూ ఇలాగే పనిచేస్తాయి.",
  "t4.tyres":"ఎడారి జీపులు, ట్రాక్టర్లు, ఒంటెలు తమ బరువును పెద్ద వైశాల్యంపై పంచుతాయి, కాబట్టి ఇసుకలో లేదా బురదలో తక్కువగా కూరుకుపోతాయి. మంచుపై నడిచే బూట్లూ అంతే.",
  "t4.lift":"గ్యారేజీ లిఫ్టులు, కారు జాకీలు, దంత వైద్యుడి కుర్చీ, వాహనాల బ్రేకులు అన్నీ ద్రవం ద్వారా చిన్న పిస్టన్ నుండి పెద్ద పిస్టన్‌కు పీడనాన్ని ప్రసారం చేస్తాయి.",
  "t4.dam":"ప్రతి మీటరు లోతుకు నీటి పీడనం దాదాపు 10 kPa పెరుగుతుంది, సరస్సు ఆకారం ఏదైనా సరే. ఈతగాళ్ళు దీన్ని చెవుల్లో అనుభవిస్తారు.",
  "q1s":"బోర్డుపై: {F} N {o} మొదట {a1} ({A1} cm²) పై, తర్వాత {a2} ({A2} cm²) పై పనిచేస్తుంది. రెండు పీడనాలు కనుక్కోండి.",
  "q1l":"బోర్డుపై: హైడ్రాలిక్ లిఫ్ట్ చిన్న పిస్టన్ ({A1} cm²) పై {F} N తోపుడు పనిచేస్తుంది. పెద్ద పిస్టన్ {A2} cm². కారును పైకి నెట్టే బలం ఎంత?",
  "q1d":"బోర్డుపై: ఆనకట్ట అడుగున A₁ = {A1} cm² పై ఉన్న నీటి బరువు {F} N. అక్కడి పీడనం, నీటి లోతు కనుక్కోండి. (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"పాస్కల్ నియమం: పెద్ద పిస్టన్‌పై కూడా అదే పీడనం పనిచేస్తుంది",
  "s.rho":"ద్రవంలో పీడనం: P = ρgh, కాబట్టి h = P ÷ (ρg)",
  "q2":"{W} N బరువున్న విద్యార్థి రెండు పాదాలపై నిలబడ్డాడు; పాదాలు మొత్తం {A} cm² మేర నేలను తాకుతున్నాయి. నేలపై అతను కలిగించే పీడనం ఎంత?",
  "q3":"కారు జాకీలో చిన్న పిస్టన్ {a} cm², పెద్ద పిస్టన్ {b} cm². {F} N భారాన్ని నిలపడానికి చిన్న పిస్టన్‌పై ఎంత తోపుడు కావాలి?",
  "q4":"సరస్సు ఉపరితలం నుండి {h} m లోతులో నీటి పీడనం ఎంత? (ρ = 1000 kg/m³, g = 10 m/s², గాలి పీడనాన్ని వదిలేయండి)",
  "und.m":"ద్రవ్యరాశి {m} kg → బరువు F = {F} N",
  "und.load":"భారం {m} kg = {W} N → తోపుడు F₁ = {F} N",
  "und.P":"పీడనం {P} kPa → F = P × A₁ = {F} N",
  "und.h":"లోతు {h} m → P = ρgh = {P} kPa → F = {F} N"
 },
 ta:{
  "sw.knife":"நீங்கள் ஒரு கத்தியை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் தள்ளுகிறீர்கள். கூர்மையான விளிம்பு {A1} cm² (சதுர சென்டிமீட்டர்) ஐத் தொடுகிறது; தட்டையான பக்கம் {A2} cm² ஐத் தொடும்.","sw.tyres":"ஒரு ஜீப்பின் எடை {F} N (நியூட்டன்). குறுகிய டயர்கள் மணலை {A1} cm² (சதுர சென்டிமீட்டர்) பரப்பில் தொடுகின்றன; அகலமான டயர்கள் {A2} cm² பரப்பில்.","sw.lift":"பணிமனைத் தூக்கியில் நீங்கள் {A1} cm² (சதுர சென்டிமீட்டர்) சிறிய உந்துதண்டை (ஒரு அழுத்தி) {F} N (நியூட்டன்) விசையுடன் அழுத்துகிறீர்கள். எண்ணெய் அதை {A2} cm² பெரிய உந்துதண்டுடன் இணைக்கிறது.","sw.dam":"ஓர் அணையில் {A1} cm² (சதுர சென்டிமீட்டர்) பகுதிக்கு மேலுள்ள நீரின் எடை {F} N (நியூட்டன்). அந்த ஆழத்தில் {A2} cm² மதகு உள்ளது.","sw.idea":"<b>அழுத்தம்</b> என்பது பரப்பின் ஒவ்வொரு பகுதியின் மீதும் உள்ள விசை: விசை ÷ பரப்பு. அதே விசை சிறிய பரப்பில் அதிக அழுத்தம் தருகிறது.","sw.pascal":"திரவம் அதே அழுத்தத்தை எல்லா இடங்களுக்கும் கடத்துகிறது (<b>பாஸ்கல் விதி</b>).","sw.deeper":"ஆழமான நீர் அதிக வலுவாக அழுத்துகிறது.","sw.calc":"{F} ÷ {A1} = ஒவ்வொரு cm² மீதும் {N1} N, அதாவது <b>{P1} kPa</b> (கிலோபாஸ்கல்: cm² க்கு 1 N = 10 kPa).","sw.spread":"{A2} cm² மீது: {F} ÷ {A2} = {P2} kPa. பரப்பு {r} மடங்கு பெரியது, எனவே அழுத்தம் {r} மடங்கு சிறியது.","sw.knife2":"அதனால்தான் கூர்மையான விளிம்பு வெட்டுகிறது.","sw.tyres2":"அதனால்தான் அகலமான டயர்கள் குறைவாகப் புதைகின்றன.","sw.lift2":"பெரிய உந்துதண்டின் {A2} cm² ஒவ்வொன்றுக்கும் {N1} N கிடைக்கிறது: {N1} × {A2} = <b>{F2} N</b>, உங்கள் தள்ளலின் {r} மடங்கு ({m2} kg தூக்கப் போதுமானது). ஆனால் அது {r} மடங்கு குறைவான தூரமே உயர்கிறது.","sw.dam2":"அந்த அழுத்தம் என்றால் {h} m ஆழ நீர் (ஒவ்வொரு மீட்டருக்கும் சுமார் 10 kPa). {A2} cm² மதகு {F2} N உணர்கிறது, எனவே அணைச் சுவர்கள் அடியில் மிகத் தடிமனாக உள்ளன.","sw.try":"முயன்று பாருங்கள்: பரப்பு A₁ ஐச் சிறிதாக்கி, kPa இல் அழுத்த எண் உயர்வதைப் பாருங்கள்.",
  "t5":"தனி அழுத்தமும் அளவி அழுத்தமும்: டயர் அளவி அல்லது இரத்த அழுத்தமானி சுற்றியுள்ள காற்றைவிடக் கூடுதலான அழுத்தத்தை (அளவி அழுத்தம்) காட்டுகிறது. தனி அழுத்தத்தில் வளிமண்டலம் சேர்கிறது: P = P_g + P₀, P₀ ≈ 101 kPa. திரவத்தில் P = P₀ + ρgh.","q5":"ஒரு நீச்சல் வீராங்கனை ஏரியின் மேற்பரப்பிலிருந்து {h} m ஆழத்தில் உள்ளார். அவர் மீதான அளவி அழுத்தத்தையும் தனி அழுத்தத்தையும் காண்க. (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"ஒரு டயர் அளவி {g} kPa காட்டுகிறது. டயரினுள் காற்றின் தனி அழுத்தம் என்ன? (P₀ = 101 kPa)","s6a":"அளவி வளிமண்டலத்துக்கு மேலான அழுத்தத்தைக் காட்டுகிறது: P = P_g + P₀",
  "name":"அழுத்தம், பாஸ்கல் விதி",
  "fsub":"1 N/cm² = 10 kPa · பாஸ்கல் விதி: திரவம் அழுத்தத்தை எல்லாத் திசைகளிலும் சமமாகக் கடத்துகிறது, எனவே F₁/A₁ = F₂/A₂ · நீரில் P = ρgh",
  "idea":"ஓரலகு பரப்பில் செயல்படும் விசையே அழுத்தம். அதே விசை சிறிய பரப்பில் அதிக அழுத்தம் தரும். திரவம் அழுத்தத்தை எல்லாத் திசைகளிலும் சமமாகக் கடத்துகிறது (பாஸ்கல் விதி); ஆழமான நீர் அதிக அழுத்தம் தரும்.",
  "p.F":"விசை F (F₁)","p.A1":"பரப்பு A₁","p.A2":"பரப்பு A₂",
  "ex.knife":"🔪 கத்தி: கூர்முனையும் தட்டைப் பக்கமும்","ex.tyres":"🏜️ மணலில் அகலமான டயர்கள்","ex.lift":"🚗 பணிமனை நீரியல் உயர்த்தி","ex.dam":"🌊 அணையில் நீரின் அழுத்தம்",
  "knife.f":"கத்தியின் மீது தள்ளுவிசை","knife.a1":"கூர்முனை","knife.a2":"தட்டைப் பக்கம்",
  "tyres.f":"ஜீப்பின் எடை","tyres.a1":"குறுகிய டயர்கள்","tyres.a2":"அகலமான டயர்கள்",
  "lift.f":"சிறிய பிஸ்டன் மீது தள்ளுவிசை","lift.a1":"சிறிய பிஸ்டன்","lift.a2":"பெரிய பிஸ்டன்",
  "dam.f":"A₁ மேல் உள்ள நீரின் எடை","dam.a1":"நீர்த் தம்பம்","dam.a2":"மதகுக் கதவு",
  "v.P1":"A₁ மீது அழுத்தம்","v.P2":"A₂ மீது அழுத்தம்","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"அழுத்தம் (திரவம் முழுவதும் சமம்)","v.F2":"A₂ மீது விசை","v.m":"தூக்கக்கூடிய நிறை","v.h":"ஆழம் h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa.",
  "t2s":"அதே {F} N விசை A₂ = {A2} cm² மீது செயல்பட்டால் அழுத்தம் {P2} kPa மட்டுமே: பரப்பு {r} மடங்கு பெரியது, அழுத்தம் {r} மடங்கு குறைவு.",
  "t2l":"பாஸ்கல் விதி: எண்ணெய் அதே {P} kPa அழுத்தத்தைப் பெரிய பிஸ்டனுக்குக் கடத்துகிறது, எனவே F₂ = P × A₂ = {F2} N, தள்ளுவிசையின் {r} மடங்கு.",
  "t2d":"இந்த அழுத்தம் என்றால் நீரின் ஆழம் h = P ÷ ρg = {h} m. மதகுக் கதவு ({A2} cm²) மீது F₂ = P × A₂ = {F2} N விசை செயல்படுகிறது.",
  "t3.knife":"கேளுங்கள்: கத்தியை ஏன் கூர்மையாக்குகிறோம், ஆனால் பள்ளிப் பைக்கு ஏன் அகலமான வார்?",
  "t3.tyres":"கேளுங்கள்: அகலமான டயர்களிலும் ஜீப்பின் எடை அதேதான். பிறகு ஏன் குறைவாகப் புதைகிறது?",
  "t3.lift":"கேளுங்கள்: மிகப் பெரிய விசை கிடைக்கிறது. பதிலுக்கு எதை இழக்கிறோம்? (சிறிய பிஸ்டன் இறங்கும் அளவைவிடப் பெரியது மிகக் குறைவாகவே உயர்கிறது.)",
  "t3.dam":"கேளுங்கள்: அணைச் சுவர் மேலே இருப்பதைவிட அடியில் ஏன் மிகத் தடிமனாக இருக்கிறது?",
  "t4.knife":"கூர்முனையின் அகலம் ஒரு மில்லிமீட்டரின் சிறு பகுதியே, எனவே மெல்லிய தள்ளலே {P} kPa அழுத்தம் தரும். ஊசி, ஆணி, வரைபட ஊசி எல்லாம் இப்படியே செயல்படுகின்றன.",
  "t4.tyres":"பாலைவன ஜீப்புகள், டிராக்டர்கள், ஒட்டகங்கள் தங்கள் எடையைப் பெரிய பரப்பில் பரப்புவதால் மணலிலோ சேற்றிலோ குறைவாகப் புதைகின்றன. பனிக் காலணிகளும் இதையே செய்கின்றன.",
  "t4.lift":"பணிமனை உயர்த்திகள், கார் ஜாக்கிகள், பல் மருத்துவர் நாற்காலி, வாகனத் தடைகள் எல்லாம் திரவத்தின் மூலம் சிறிய பிஸ்டனிலிருந்து பெரியதற்கு அழுத்தத்தைக் கடத்துகின்றன.",
  "t4.dam":"ஒவ்வொரு மீட்டர் ஆழத்துக்கும் நீரின் அழுத்தம் சுமார் 10 kPa கூடுகிறது, ஏரியின் வடிவம் எதுவானாலும். நீச்சல் வீரர்கள் இதைக் காதுகளில் உணர்கிறார்கள்.",
  "q1s":"பலகையில்: {F} N {o} முதலில் {a1} ({A1} cm²) மீது, பிறகு {a2} ({A2} cm²) மீது செயல்படுகிறது. இரண்டு அழுத்தங்களையும் காண்க.",
  "q1l":"பலகையில்: நீரியல் உயர்த்தியின் சிறிய பிஸ்டன் ({A1} cm²) மீது {F} N தள்ளுவிசை செயல்படுகிறது. பெரிய பிஸ்டன் {A2} cm². காரை மேலே தள்ளும் விசை என்ன?",
  "q1d":"பலகையில்: அணையின் அடியில் A₁ = {A1} cm² மேல் உள்ள நீரின் எடை {F} N. அங்குள்ள அழுத்தத்தையும் நீரின் ஆழத்தையும் காண்க. (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"பாஸ்கல் விதி: பெரிய பிஸ்டன் மீதும் அதே அழுத்தம் செயல்படுகிறது",
  "s.rho":"திரவத்தில் அழுத்தம்: P = ρgh, எனவே h = P ÷ (ρg)",
  "q2":"{W} N எடையுள்ள மாணவர் இரு கால்களிலும் நிற்கிறார்; கால்கள் மொத்தம் {A} cm² தரையைத் தொடுகின்றன. தரை மீது அவர் தரும் அழுத்தம் என்ன?",
  "q3":"கார் ஜாக்கியில் சிறிய பிஸ்டன் {a} cm², பெரிய பிஸ்டன் {b} cm². {F} N பளுவைத் தாங்கச் சிறிய பிஸ்டன் மீது எவ்வளவு தள்ளுவிசை தேவை?",
  "q4":"ஏரியின் மேற்பரப்பிலிருந்து {h} m ஆழத்தில் நீரின் அழுத்தம் என்ன? (ρ = 1000 kg/m³, g = 10 m/s², காற்றின் அழுத்தத்தை விட்டுவிடுக)",
  "und.m":"நிறை {m} kg → எடை F = {F} N",
  "und.load":"பளு {m} kg = {W} N → தள்ளுவிசை F₁ = {F} N",
  "und.P":"அழுத்தம் {P} kPa → F = P × A₁ = {F} N",
  "und.h":"ஆழம் {h} m → P = ρgh = {P} kPa → F = {F} N"
 },
 kn:{
  "sw.knife":"ನೀವು ಒಂದು ಚಾಕುವನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ. ಹರಿತ ಅಂಚು {A1} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್) ಮುಟ್ಟುತ್ತದೆ; ಚಪ್ಪಟೆ ಬದಿ {A2} cm² ಮುಟ್ಟುತ್ತಿತ್ತು.","sw.tyres":"ಒಂದು ಜೀಪಿನ ತೂಕ {F} N (ನ್ಯೂಟನ್). ಕಿರಿದಾದ ಟೈರುಗಳು ಮರಳನ್ನು {A1} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್) ಮೇಲೆ ಮುಟ್ಟುತ್ತವೆ; ಅಗಲ ಟೈರುಗಳು {A2} cm² ಮೇಲೆ.","sw.lift":"ಕಾರ್ಯಾಗಾರದ ಲಿಫ್ಟ್‌ನಲ್ಲಿ ನೀವು {A1} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್) ಸಣ್ಣ ಪಿಸ್ಟನ್ ಅನ್ನು (ಒಂದು ಪ್ಲಂಜರ್) {F} N (ನ್ಯೂಟನ್) ಬಲದಿಂದ ಒತ್ತುತ್ತೀರಿ. ಎಣ್ಣೆ ಅದನ್ನು {A2} cm² ದೊಡ್ಡ ಪಿಸ್ಟನ್‌ಗೆ ಜೋಡಿಸುತ್ತದೆ.","sw.dam":"ಒಂದು ಅಣೆಕಟ್ಟಿನಲ್ಲಿ {A1} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್) ಭಾಗದ ಮೇಲಿನ ನೀರಿನ ತೂಕ {F} N (ನ್ಯೂಟನ್). ಆ ಆಳದಲ್ಲಿ {A2} cm² ಗೇಟ್ ಇದೆ.","sw.idea":"<b>ಒತ್ತಡ</b> ಎಂದರೆ ವಿಸ್ತೀರ್ಣದ ಪ್ರತಿ ಭಾಗದ ಮೇಲಿನ ಬಲ: ಬಲ ÷ ವಿಸ್ತೀರ್ಣ. ಅದೇ ಬಲ ಚಿಕ್ಕ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ ಹೆಚ್ಚು ಒತ್ತಡ ನೀಡುತ್ತದೆ.","sw.pascal":"ದ್ರವ ಅದೇ ಒತ್ತಡವನ್ನು ಎಲ್ಲ ಕಡೆಗೂ ಸಾಗಿಸುತ್ತದೆ (<b>ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ</b>).","sw.deeper":"ಆಳದ ನೀರು ಹೆಚ್ಚು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ.","sw.calc":"{F} ÷ {A1} = ಪ್ರತಿ cm² ಮೇಲೆ {N1} N, ಅಂದರೆ <b>{P1} kPa</b> (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್: cm² ಗೆ 1 N = 10 kPa).","sw.spread":"{A2} cm² ಮೇಲೆ: {F} ÷ {A2} = {P2} kPa. ವಿಸ್ತೀರ್ಣ {r} ಪಟ್ಟು ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಒತ್ತಡ {r} ಪಟ್ಟು ಚಿಕ್ಕದು.","sw.knife2":"ಅದಕ್ಕೇ ಹರಿತ ಅಂಚು ಕತ್ತರಿಸುತ್ತದೆ.","sw.tyres2":"ಅದಕ್ಕೇ ಅಗಲ ಟೈರುಗಳು ಕಡಿಮೆ ಹೂತುಹೋಗುತ್ತವೆ.","sw.lift2":"ದೊಡ್ಡ ಪಿಸ್ಟನ್‌ನ {A2} cm² ಪ್ರತಿಯೊಂದಕ್ಕೂ {N1} N ಸಿಗುತ್ತದೆ: {N1} × {A2} = <b>{F2} N</b>, ನಿಮ್ಮ ತಳ್ಳುವಿಕೆಯ {r} ಪಟ್ಟು ({m2} kg ಎತ್ತಲು ಸಾಕು). ಆದರೆ ಅದು {r} ಪಟ್ಟು ಕಡಿಮೆ ದೂರ ಮೇಲೇರುತ್ತದೆ.","sw.dam2":"ಆ ಒತ್ತಡ ಎಂದರೆ {h} m ಆಳದ ನೀರು (ಪ್ರತಿ ಮೀಟರ್‌ಗೆ ಸುಮಾರು 10 kPa). {A2} cm² ಗೇಟ್ ಮೇಲೆ {F2} N ಬೀಳುತ್ತದೆ, ಅದಕ್ಕೇ ಅಣೆಕಟ್ಟಿನ ಗೋಡೆಗಳು ಕೆಳಗೆ ಅತ್ಯಂತ ದಪ್ಪವಾಗಿರುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವಿಸ್ತೀರ್ಣ A₁ ಅನ್ನು ಚಿಕ್ಕದು ಮಾಡಿ, kPa ಯಲ್ಲಿ ಒತ್ತಡದ ಸಂಖ್ಯೆ ಏರುವುದನ್ನು ನೋಡಿ.",
  "t5":"ನಿರಪೇಕ್ಷ ಮತ್ತು ಗೇಜ್ ಒತ್ತಡ: ಟೈರ್ ಗೇಜ್ ಅಥವಾ ರಕ್ತದೊತ್ತಡ ಮಾಪಕ ಸುತ್ತಲಿನ ಗಾಳಿಗಿಂತ ಹೆಚ್ಚಿನ ಒತ್ತಡವನ್ನು (ಗೇಜ್ ಒತ್ತಡ) ತೋರಿಸುತ್ತದೆ. ನಿರಪೇಕ್ಷ ಒತ್ತಡಕ್ಕೆ ವಾತಾವರಣ ಸೇರುತ್ತದೆ: P = P_g + P₀, P₀ ≈ 101 kPa. ದ್ರವದಲ್ಲಿ P = P₀ + ρgh.","q5":"ಒಬ್ಬ ಮುಳುಗುಗಾರ್ತಿ ಸರೋವರದ ಮೇಲ್ಮೈಯಿಂದ {h} m ಆಳದಲ್ಲಿದ್ದಾಳೆ. ಅವಳ ಮೇಲಿನ ಗೇಜ್ ಒತ್ತಡ ಮತ್ತು ನಿರಪೇಕ್ಷ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ. (ρ = 1000 kg/m³, g = 9.8 m/s², P₀ = 101 kPa)","q6":"ಟೈರ್ ಗೇಜ್ {g} kPa ತೋರಿಸುತ್ತದೆ. ಟೈರಿನೊಳಗಿನ ಗಾಳಿಯ ನಿರಪೇಕ್ಷ ಒತ್ತಡ ಎಷ್ಟು? (P₀ = 101 kPa)","s6a":"ಗೇಜ್ ವಾತಾವರಣಕ್ಕಿಂತ ಮೇಲಿನ ಒತ್ತಡ ತೋರಿಸುತ್ತದೆ: P = P_g + P₀",
  "name":"ಒತ್ತಡ ಮತ್ತು ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ",
  "fsub":"1 N/cm² = 10 kPa · ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ: ದ್ರವವು ಒತ್ತಡವನ್ನು ಎಲ್ಲ ದಿಕ್ಕುಗಳಿಗೂ ಸಮನಾಗಿ ಪ್ರಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ F₁/A₁ = F₂/A₂ · ನೀರಿನಲ್ಲಿ P = ρgh",
  "idea":"ಏಕಮಾನ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ ವರ್ತಿಸುವ ಬಲವೇ ಒತ್ತಡ. ಅದೇ ಬಲ ಚಿಕ್ಕ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ ಹೆಚ್ಚು ಒತ್ತಡ ನೀಡುತ್ತದೆ. ದ್ರವವು ಒತ್ತಡವನ್ನು ಎಲ್ಲ ದಿಕ್ಕುಗಳಿಗೂ ಸಮನಾಗಿ ಪ್ರಸರಿಸುತ್ತದೆ (ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ), ಆಳವಾದ ನೀರು ಹೆಚ್ಚು ಒತ್ತುತ್ತದೆ.",
  "p.F":"ಬಲ F (F₁)","p.A1":"ವಿಸ್ತೀರ್ಣ A₁","p.A2":"ವಿಸ್ತೀರ್ಣ A₂",
  "ex.knife":"🔪 ಚಾಕು: ಹರಿತ ಅಂಚು ಮತ್ತು ಚಪ್ಪಟೆ ಬದಿ","ex.tyres":"🏜️ ಮರಳಿನ ಮೇಲೆ ಅಗಲ ಟೈರ್‌ಗಳು","ex.lift":"🚗 ಗ್ಯಾರೇಜಿನ ಹೈಡ್ರಾಲಿಕ್ ಲಿಫ್ಟ್","ex.dam":"🌊 ಅಣೆಕಟ್ಟಿನಲ್ಲಿ ನೀರಿನ ಒತ್ತಡ",
  "knife.f":"ಚಾಕುವಿನ ಮೇಲಿನ ತಳ್ಳುವಿಕೆ","knife.a1":"ಹರಿತ ಅಂಚು","knife.a2":"ಚಪ್ಪಟೆ ಬದಿ",
  "tyres.f":"ಜೀಪಿನ ತೂಕ","tyres.a1":"ಕಿರಿದಾದ ಟೈರ್‌ಗಳು","tyres.a2":"ಅಗಲ ಟೈರ್‌ಗಳು",
  "lift.f":"ಸಣ್ಣ ಪಿಸ್ಟನ್ ಮೇಲಿನ ತಳ್ಳುವಿಕೆ","lift.a1":"ಸಣ್ಣ ಪಿಸ್ಟನ್","lift.a2":"ದೊಡ್ಡ ಪಿಸ್ಟನ್",
  "dam.f":"A₁ ಮೇಲಿನ ನೀರಿನ ತೂಕ","dam.a1":"ನೀರಿನ ಕಂಭ","dam.a2":"ತೂಬಿನ ಬಾಗಿಲು",
  "v.P1":"A₁ ಮೇಲಿನ ಒತ್ತಡ","v.P2":"A₂ ಮೇಲಿನ ಒತ್ತಡ","v.r":"P₁ ÷ P₂ = A₂ ÷ A₁","v.P":"ಒತ್ತಡ (ದ್ರವದಲ್ಲೆಲ್ಲ ಒಂದೇ)","v.F2":"A₂ ಮೇಲಿನ ಬಲ","v.m":"ಎತ್ತಬಲ್ಲ ದ್ರವ್ಯರಾಶಿ","v.h":"ಆಳ h = P ÷ ρg",
  "t1":"P = F ÷ A₁ = {F} N ÷ {A} cm² = {N} N/cm² = {P} kPa.",
  "t2s":"ಅದೇ {F} N ಬಲ A₂ = {A2} cm² ಮೇಲೆ ವರ್ತಿಸಿದರೆ ಒತ್ತಡ ಕೇವಲ {P2} kPa: ವಿಸ್ತೀರ್ಣ {r} ಪಟ್ಟು ಹೆಚ್ಚು, ಒತ್ತಡ {r} ಪಟ್ಟು ಕಡಿಮೆ.",
  "t2l":"ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ: ಎಣ್ಣೆ ಅದೇ {P} kPa ಒತ್ತಡವನ್ನು ದೊಡ್ಡ ಪಿಸ್ಟನ್‌ಗೆ ಪ್ರಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ F₂ = P × A₂ = {F2} N, ತಳ್ಳುವಿಕೆಯ {r} ಪಟ್ಟು.",
  "t2d":"ಈ ಒತ್ತಡ ಎಂದರೆ ನೀರಿನ ಆಳ h = P ÷ ρg = {h} m. ತೂಬಿನ ಬಾಗಿಲು ({A2} cm²) ಮೇಲೆ F₂ = P × A₂ = {F2} N ಬಲ ವರ್ತಿಸುತ್ತದೆ.",
  "t3.knife":"ಕೇಳಿ: ಚಾಕುವನ್ನು ಏಕೆ ಹರಿತ ಮಾಡುತ್ತೇವೆ, ಆದರೆ ಶಾಲಾ ಚೀಲಕ್ಕೆ ಅಗಲವಾದ ಪಟ್ಟಿ ಏಕೆ?",
  "t3.tyres":"ಕೇಳಿ: ಅಗಲ ಟೈರ್‌ಗಳಲ್ಲೂ ಜೀಪಿನ ತೂಕ ಅಷ್ಟೇ. ಹಾಗಾದರೆ ಕಡಿಮೆ ಏಕೆ ಹೂತುಹೋಗುತ್ತದೆ?",
  "t3.lift":"ಕೇಳಿ: ತುಂಬಾ ದೊಡ್ಡ ಬಲ ಸಿಗುತ್ತದೆ. ಬದಲಿಗೆ ಏನನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತೇವೆ? (ಸಣ್ಣ ಪಿಸ್ಟನ್ ಇಳಿಯುವಷ್ಟು ದೊಡ್ಡದು ಏರುವುದಿಲ್ಲ, ತುಂಬಾ ಕಡಿಮೆ ಏರುತ್ತದೆ.)",
  "t3.dam":"ಕೇಳಿ: ಅಣೆಕಟ್ಟಿನ ಗೋಡೆ ಮೇಲಿಗಿಂತ ತಳದಲ್ಲಿ ಏಕೆ ತುಂಬಾ ದಪ್ಪವಾಗಿರುತ್ತದೆ?",
  "t4.knife":"ಹರಿತ ಅಂಚಿನ ಅಗಲ ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಣ್ಣ ಭಾಗ ಮಾತ್ರ, ಆದ್ದರಿಂದ ಮೆಲ್ಲನೆಯ ತಳ್ಳುವಿಕೆಯೂ {P} kPa ಒತ್ತಡ ನೀಡುತ್ತದೆ. ಸೂಜಿ, ಮೊಳೆ, ಡ್ರಾಯಿಂಗ್ ಪಿನ್‌ಗಳೂ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "t4.tyres":"ಮರುಭೂಮಿಯ ಜೀಪುಗಳು, ಟ್ರ್ಯಾಕ್ಟರ್‌ಗಳು, ಒಂಟೆಗಳು ತಮ್ಮ ತೂಕವನ್ನು ದೊಡ್ಡ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ ಹಂಚುವುದರಿಂದ ಮರಳು ಅಥವಾ ಕೆಸರಿನಲ್ಲಿ ಕಡಿಮೆ ಹೂತುಹೋಗುತ್ತವೆ. ಹಿಮದ ಮೇಲೆ ನಡೆಯುವ ಬೂಟುಗಳೂ ಅದನ್ನೇ ಮಾಡುತ್ತವೆ.",
  "t4.lift":"ಗ್ಯಾರೇಜಿನ ಲಿಫ್ಟ್, ಕಾರ್ ಜ್ಯಾಕ್, ದಂತವೈದ್ಯರ ಕುರ್ಚಿ, ವಾಹನದ ಬ್ರೇಕ್‌ಗಳು ಎಲ್ಲವೂ ದ್ರವದ ಮೂಲಕ ಸಣ್ಣ ಪಿಸ್ಟನ್‌ನಿಂದ ದೊಡ್ಡದಕ್ಕೆ ಒತ್ತಡವನ್ನು ಪ್ರಸರಿಸುತ್ತವೆ.",
  "t4.dam":"ಪ್ರತಿ ಮೀಟರ್ ಆಳಕ್ಕೆ ನೀರಿನ ಒತ್ತಡ ಸುಮಾರು 10 kPa ಹೆಚ್ಚುತ್ತದೆ, ಕೆರೆಯ ಆಕಾರ ಯಾವುದೇ ಇರಲಿ. ಈಜುಗಾರರು ಇದನ್ನು ಕಿವಿಯಲ್ಲಿ ಅನುಭವಿಸುತ್ತಾರೆ.",
  "q1s":"ಫಲಕದಲ್ಲಿ: {F} N {o} ಮೊದಲು {a1} ({A1} cm²) ಮೇಲೆ, ನಂತರ {a2} ({A2} cm²) ಮೇಲೆ ವರ್ತಿಸುತ್ತದೆ. ಎರಡೂ ಒತ್ತಡಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1l":"ಫಲಕದಲ್ಲಿ: ಹೈಡ್ರಾಲಿಕ್ ಲಿಫ್ಟ್‌ನ ಸಣ್ಣ ಪಿಸ್ಟನ್ ({A1} cm²) ಮೇಲೆ {F} N ತಳ್ಳುವಿಕೆ ವರ್ತಿಸುತ್ತದೆ. ದೊಡ್ಡ ಪಿಸ್ಟನ್ {A2} cm². ಕಾರನ್ನು ಮೇಲೆ ತಳ್ಳುವ ಬಲ ಎಷ್ಟು?",
  "q1d":"ಫಲಕದಲ್ಲಿ: ಅಣೆಕಟ್ಟಿನ ತಳದಲ್ಲಿ A₁ = {A1} cm² ಮೇಲಿನ ನೀರಿನ ತೂಕ {F} N. ಅಲ್ಲಿನ ಒತ್ತಡ ಮತ್ತು ನೀರಿನ ಆಳವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. (ρ = 1000 kg/m³, g = 9.8 m/s²)",
  "s.kpa":"1 N/cm² = 10 000 N/m² = 10 kPa",
  "s.pascal":"ಪ್ಯಾಸ್ಕಲ್ ನಿಯಮ: ದೊಡ್ಡ ಪಿಸ್ಟನ್ ಮೇಲೂ ಅದೇ ಒತ್ತಡ ವರ್ತಿಸುತ್ತದೆ",
  "s.rho":"ದ್ರವದಲ್ಲಿ ಒತ್ತಡ: P = ρgh, ಆದ್ದರಿಂದ h = P ÷ (ρg)",
  "q2":"{W} N ತೂಕದ ವಿದ್ಯಾರ್ಥಿ ಎರಡೂ ಪಾದಗಳ ಮೇಲೆ ನಿಂತಿದ್ದಾನೆ; ಪಾದಗಳು ಒಟ್ಟು {A} cm² ನೆಲವನ್ನು ತಾಗುತ್ತವೆ. ನೆಲದ ಮೇಲೆ ಅವನು ಹಾಕುವ ಒತ್ತಡ ಎಷ್ಟು?",
  "q3":"ಕಾರ್ ಜ್ಯಾಕ್‌ನಲ್ಲಿ ಸಣ್ಣ ಪಿಸ್ಟನ್ {a} cm², ದೊಡ್ಡ ಪಿಸ್ಟನ್ {b} cm². {F} N ಹೊರೆಯನ್ನು ಹಿಡಿದಿಡಲು ಸಣ್ಣ ಪಿಸ್ಟನ್ ಮೇಲೆ ಎಷ್ಟು ತಳ್ಳುವಿಕೆ ಬೇಕು?",
  "q4":"ಕೆರೆಯ ಮೇಲ್ಮೈಯಿಂದ {h} m ಆಳದಲ್ಲಿ ನೀರಿನ ಒತ್ತಡ ಎಷ್ಟು? (ρ = 1000 kg/m³, g = 10 m/s², ಗಾಳಿಯ ಒತ್ತಡ ಬಿಟ್ಟುಬಿಡಿ)",
  "und.m":"ದ್ರವ್ಯರಾಶಿ {m} kg → ತೂಕ F = {F} N",
  "und.load":"ಹೊರೆ {m} kg = {W} N → ತಳ್ಳುವಿಕೆ F₁ = {F} N",
  "und.P":"ಒತ್ತಡ {P} kPa → F = P × A₁ = {F} N",
  "und.h":"ಆಳ {h} m → P = ρgh = {P} kPa → F = {F} N"
 }
},
kw:{
  en:{law:["pascal","pressure on","thrust","force per unit area","per unit area","n/cm²","n/m²","pressure and area"],
    ex:{knife:["knife","sharp edge","blade","flat side"],tyres:["wide tyres","wide tires","jeep","on sand","narrow tyres","snowshoe","sink into"],lift:["hydraulic","car jack","workshop lift","piston"],dam:["dam wall","foot of a dam","foot of the dam","water pressure","lake","sluice"]},
    param:{F:["force","push"],A1:["area"]},pb:["pascal","hydraulic","knife","jeep","dam wall","foot of a dam","foot of the dam","water pressure","sluice","snowshoe"],deep:["deep","depth","below the surface"]},
  es:{law:["pascal","presión sobre","fuerza por unidad","por unidad de área","n/cm²"],
    ex:{knife:["cuchillo","filo","lado plano"],tyres:["llantas anchas","llantas angostas","jeep","en la arena","raquetas de nieve"],lift:["hidráulic","gato hidráulico","elevador","pistón"],dam:["presa","represa","presión del agua","lago","compuerta"]},
    param:{F:["fuerza","empuje"],A1:["área"]},pb:["pascal","hidráulic","cuchillo","jeep","presa","presión del agua","compuerta"],deep:["profund","bajo la superficie"]},
  hi:{law:["पास्कल","प्रणोद","प्रति एकांक क्षेत्रफल","क्षेत्रफल पर"],
    ex:{knife:["चाकू","चपटी"],tyres:["चौड़े टायर","पतले टायर","जीप","रेत पर","रेत में"],lift:["हाइड्रोलिक","द्रवचालित","जैक","पिस्टन"],dam:["बाँध","बांध","पानी का दाब","जल-द्वार","झील"]},
    param:{F:["बल"],A1:["क्षेत्रफल"]},pb:["दाब","पास्कल","हाइड्रोलिक","द्रवचालित","चाकू","जीप","पानी का दाब","बाँध की दीवार","बाँध के तल"],deep:["गहरा","गहराई","गहरे"]},
  te:{law:["పాస్కల్","ప్రమాణ వైశాల్యం","వైశాల్యంపై"],
    ex:{knife:["కత్తి","పదును","చదునైన"],tyres:["వెడల్పాటి టైర","సన్నని టైర","జీపు","ఇసుకపై","ఇసుకలో"],lift:["హైడ్రాలిక్","జాకీ","పిస్టన్"],dam:["ఆనకట్ట అడుగ","నీటి పీడన","తూము","సరస్సు"]},
    param:{F:["బలం"],A1:["వైశాల్యం"]},pb:["పీడన","పాస్కల్","హైడ్రాలిక్","కత్తి","జీపు","నీటి పీడన","ఆనకట్ట అడుగ","ఆనకట్ట గోడ"],deep:["లోతు","లోతైన"]},
  ta:{law:["பாஸ்கல்","ஓரலகு பரப்பி","பரப்பின் மீது"],
    ex:{knife:[" கத்தி","கூர்முனை","தட்டையான"],tyres:["அகலமான டயர","குறுகிய டயர","ஜீப்","மணலில்"],lift:["நீரியல் உயர்த்தி","ஹைட்ராலிக்","ஜாக்கி","பிஸ்டன்"],dam:["அணையின் அடி","நீரின் அழுத்த","மதகு","ஏரி"]},
    param:{F:["விசை"],A1:["பரப்பு"]},pb:["அழுத்த","பாஸ்கல்","நீரியல் உயர்த்தி","ஹைட்ராலிக்"," கத்தி","ஜீப்","நீரின் அழுத்த","அணையின் அடி","அணைச் சுவர்"],deep:["ஆழ"]},
  kn:{law:["ಪ್ಯಾಸ್ಕಲ್","ಏಕಮಾನ ವಿಸ್ತೀರ್ಣ","ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ"],
    ex:{knife:["ಚಾಕು","ಹರಿತ","ಚಪ್ಪಟೆ"],tyres:["ಅಗಲ ಟೈರ","ಕಿರಿದಾದ ಟೈರ","ಜೀಪು","ಮರಳಿನ ಮೇಲೆ","ಮರಳಿನಲ್ಲಿ"],lift:["ಹೈಡ್ರಾಲಿಕ್","ಜ್ಯಾಕ್","ಪಿಸ್ಟನ್"],dam:["ಅಣೆಕಟ್ಟಿನ ತಳ","ನೀರಿನ ಒತ್ತಡ","ತೂಬು","ಕೆರೆ"]},
    param:{F:["ಬಲ"],A1:["ವಿಸ್ತೀರ್ಣ"]},pb:["ಒತ್ತಡ","ಪ್ಯಾಸ್ಕಲ್","ಹೈಡ್ರಾಲಿಕ್","ಚಾಕು","ಜೀಪು","ನೀರಿನ ಒತ್ತಡ","ಅಣೆಕಟ್ಟಿನ ತಳ","ಅಣೆಕಟ್ಟಿನ ಗೋಡೆ"],deep:["ಆಳ"]}
}
});
})(window.TB);
