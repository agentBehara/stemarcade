// Trigonometric Identities (sin²θ + cos²θ = 1) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='trigid', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ const s=r.s,c=r.c,th=p.th, f3=v=>fmt(v,3), sc=Math.abs(c)<1e-9?Infinity:1/c;
  return [tx('g1',{th:fmt(th),s:f3(s),ms:f3(-s),c:f3(c),a:fmt((180-th+360)%360),b:fmt((180+th)%360),d:fmt((360-th)%360)}),tx('g2',{sec:f3(sc),t2:f3(r.tn*r.tn),sec2:f3(sc*sc)})]; }, GAP=function(p,r,ex){ const E=pick([[150,'sin',30,2,'½'],[210,'cos',30,3,'−√3/2'],[300,'tan',60,4,'−√3'],[135,'cos',45,2,'−√2/2'],[240,'sin',60,3,'−√3/2'],[330,'cos',30,4,'√3/2']]);
  const qa={q:tx('qy',{f:E[1],a:E[0]}),steps:[tx('sy1',{a:E[0],r:E[2],q:E[3]}),tx('sy2',{f:E[1],q:E[3]})],ans:`${E[1]} ${E[0]}° = ${E[4]}`};
  const T=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
  const o={h:T[2],o:T[0],a:T[1],o2:T[0]*T[0],a2:T[1]*T[1],h2:T[2]*T[2]};
  const qb={q:tx('qs',{o:T[0],a:T[1]}),steps:[tx('ss1',o),tx('ss2',o)],ans:tx('ss1',o)};
  return [qa,qb]; };
const z=v=>Math.abs(v)<1e-12?0:v;   // no "-0" on the board
const TRIP=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
const SG=v=>v>1e-12?'sg.p':v<-1e-12?'sg.n':'sg.z';   // sign word key
const QS=[[1,1,1],[1,-1,-1],[-1,-1,1],[-1,1,-1]];   // signs of sin, cos, tan in quadrants 1–4
// view 2 (US AP Precalculus): graphs of sec, csc, cot beside cos, sin, tan, with asymptotes and a live θ marker  RECIP_DONE
const TV=['○ sin²θ + cos²θ','∿ 1/cos, 1/sin, 1/tan'], vOf=p=>Math.max(0,TV.indexOf(p.v));
const RU=v=>isFinite(v)?fmt(v,3):tx('rv.und');   // a value, or "undefined" at an asymptote
function drawRecip(c,W,H,p,r,t){
  sky(c,W,H,THEME.sky,THEME.sky); c.save();
  const fin=t>=999, k=fin?1:clamp(((t%8)/8-0.05)/0.45,0,1), x0=90, gw=520, X=d=>x0+gw*d/360, ph=46;
  const PAN=[ // base function, reciprocal, colour, angles where the reciprocal has asymptotes
    [Math.cos,a=>1/Math.cos(a),THEME.vel,[90,270],'f.sec','cos θ',r.sec],
    [Math.sin,a=>1/Math.sin(a),THEME.force,[0,180,360],'f.csc','sin θ',r.csc],
    [Math.tan,a=>1/Math.tan(a),THEME.good,[0,180,360],'f.cot','tan θ',r.cot]];
  PAN.forEach(([f,g,col,asy,nm,bn,val],i)=>{ const cy=92+i*168, top=cy-ph*1.5-8, bot=cy+ph*1.5+8, Yv=v=>cy-v*ph/2;
    c.fillStyle=THEME.panel; rr(c,x0-56,top-6,gw+72,bot-top+12,10); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1.2; c.beginPath(); c.moveTo(x0,cy); c.lineTo(x0+gw,cy); c.moveTo(x0,top); c.lineTo(x0,bot); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; c.textBaseline='middle'; [-2,2].forEach(v=>{ c.fillText(String(v),x0-6,Yv(v)); c.fillRect(x0-3,Yv(v),6,1); });
    c.textAlign='center'; if(i===2) [0,90,180,270,360].forEach(d=>c.fillText(d+'°',X(d),bot+12));
    c.save(); c.beginPath(); c.rect(x0,top,gw,bot-top); c.clip();
    c.strokeStyle=THEME.ink; c.globalAlpha=0.45; c.lineWidth=1.5; c.setLineDash([6,5]); asy.forEach(d=>{ c.beginPath(); c.moveTo(X(d),top); c.lineTo(X(d),bot); c.stroke(); }); c.setLineDash([]); c.globalAlpha=1;
    const curve=(fn,w,alpha,upto)=>{ c.strokeStyle=col; c.lineWidth=w; c.globalAlpha=alpha; c.beginPath(); let pen=false, prev=null;
      for(let d=0;d<=upto;d+=0.5){ const v=fn(d*RAD); if(!isFinite(v)||Math.abs(v)>8||(prev!=null&&Math.sign(v)!==Math.sign(prev)&&Math.abs(v-prev)>4)){ pen=false; prev=isFinite(v)?v:null; continue; }
        const yy=Yv(clamp(v,-8,8)); pen?c.lineTo(X(d),yy):c.moveTo(X(d),yy); pen=true; prev=v; } c.stroke(); c.globalAlpha=1; };
    curve(f,2,0.55,360); curve(g,3.5,1,360*k>=p.th?360:Math.max(p.th*k,0));
    // the live marker at θ
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(p.th),top); c.lineTo(X(p.th),bot); c.stroke();
    const bv=f(p.th*RAD); if(Math.abs(bv)<=3){ c.fillStyle=col; c.globalAlpha=0.6; c.beginPath(); c.arc(X(p.th),Yv(bv),5,0,7); c.fill(); c.globalAlpha=1; }
    if(isFinite(val)&&Math.abs(val)<=3){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.th),Yv(val),6+(fin?0:2*Math.sin(t*4)),0,7); c.fill(); }
    c.restore();
    label(c,tx(nm),x0+8,top+10,col,13,'left'); label(c,bn,x0+gw-6,top+10,THEME.muted,12,'right');
    const off=!isFinite(val)?'↕ '+tx('rv.asy'):Math.abs(val)>3?(val>0?'↑ ':'↓ ')+fmt(val,2):'';
    if(off) label(c,off,clamp(X(p.th)+(p.th>300?-12:12),x0+40,x0+gw-40),top+12,THEME.gold,12,p.th>300?'right':'left'); });
  // right: the live numbers and a small unit circle
  readout(c,['θ = '+fmt(p.th)+'°',tx('f.sec')+' = '+RU(r.sec),tx('f.csc')+' = '+RU(r.csc),tx('f.cot')+' = '+RU(r.cot),tx('f.id')+' = '+RU(r.sec*r.sec)],W-300,20);
  const ux=W-170, uy=400, R=72, P=[ux+R*r.c,uy-R*r.s];
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(ux,uy,R,0,7); c.moveTo(ux-R-10,uy); c.lineTo(ux+R+10,uy); c.moveTo(ux,uy-R-10); c.lineTo(ux,uy+R+10); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.arc(ux,uy,18,0,-p.th*RAD*k,true); c.stroke();
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(ux,uy); c.lineTo(P[0],P[1]); c.stroke();
  c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(ux,uy); c.lineTo(P[0],uy); c.stroke(); c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(P[0],uy); c.lineTo(P[0],P[1]); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(P[0],P[1],6,0,7); c.fill();
  label(c,tx('rv.zero'),ux,uy+R+28,THEME.muted,12);
  c.restore(); }
TB.topic({
id:ID, subj:'math', ord:81, short:"sin²θ + cos²θ = 1",
hint:["angle","length"],
route:[{re:'sin\\s*(²|\\^\\s*2)|cos\\s*(²|\\^\\s*2)|tan\\s*(²|\\^\\s*2)',kw:'tid',s:10}],   // sin² / cos² and identity words, ferris-wheel words (beat Circles' "wheel" and Heights & Distances)
formula:'sin²θ + cos²θ = 1',
params:{ th:{l:'p.th',u:'°',min:0,max:360,step:1,kind:'angle'}, r:{l:'p.r',u:'m',min:0.5,max:100,step:0.5,kind:'length'}, v:{l:'p.v',choice:TV} },
examples:[
  {id:'ferris',set:{th:30,r:20}},
  {id:'ramp',set:{th:10,r:6}},
  {id:'crane',set:{th:60,r:30}},
  {id:'buoy',set:{th:135,r:1.5}}
],
calc(p){ const a=p.th*RAD, s=z(Math.sin(a)), c=z(Math.cos(a)); return {vi:vOf(p),sec:Math.abs(c)<1e-9?NaN:z(1/c),csc:Math.abs(s)<1e-9?NaN:z(1/s),cot:Math.abs(s)<1e-9?NaN:z(c/s),s,c,s2:s*s,c2:c*c,tn:Math.abs(c)<1e-9?NaN:z(s/c),x:z(p.r*c),y:z(p.r*s),qd:(s===0||c===0)?0:s>0?(c>0?1:2):(c<0?3:4)}; },
vals(p,r,ex){ if(r.vi===1) return [['θ',fmt(p.th)+'°'],['cos θ',fmt(r.c,3)],[tx('f.sec'),RU(r.sec)],['sin θ',fmt(r.s,3)],[tx('f.csc'),RU(r.csc)],['tan θ',RU(r.tn)],[tx('f.cot'),RU(r.cot)],[tx('f.id'),RU(r.sec*r.sec)]];
  return [['θ',fmt(p.th)+'°'],['sin θ',fmt(r.s,3)],['cos θ',fmt(r.c,3)],['sin²θ',fmt(r.s2,3)],['cos²θ',fmt(r.c2,3)],['sin²θ + cos²θ',fmt(r.s2+r.c2,3)],['tan θ',fmt(r.tn,3)],
  [tx('p.r')+' r',fmt(p.r)+' m'],[exT(this,ex,'ly')+' y',fmt(r.y)+' m'],[exT(this,ex,'lx')+' x',fmt(r.x)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], ex3=v=>Math.abs(parseFloat(fmt(v,3))-v)<1e-9, pz=(t,v)=>v<0?'('+t+')':t, th=fmt(p.th), R=fmt(p.r), s=fmt(r.s,3), c=fmt(r.c,3), id=['ferris','ramp','crane','buoy'].includes(ex.id)?ex.id:'', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+(id||'other'),{R,th}));
  if(r.vi===1){
    out.push(S('recIdea'));
    out.push(S('recVals',{th,qc:ex3(r.c)?'=':'≈',c,qs:ex3(r.s)?'=':'≈',s,sec:RU(r.sec),csc:RU(r.csc),cot:RU(r.cot)}));
    out.push(isFinite(r.sec)&&isFinite(r.csc)?S('flip'):S(!isFinite(r.sec)?'undSec':'undCsc'));
    out.push(S('recTry'));
  } else {
    const sum=+fmt(r.s2,3)+ +fmt(r.c2,3), eq=Math.abs(sum-1)<1e-9?'=':'≈';
    out.push(S('idea'));
    out.push(S('ua_'+(id||'other'),{R,th,q1:ex3(r.s)?'=':'≈',s,q2:ex3(r.s)&&ex3(r.y)?'=':'≈',y:fmt(r.y),c,q3:ex3(r.c)&&ex3(r.x)?'=':'≈',x:fmt(r.x)})+(r.y<0||r.x<0?' '+S('minus'):''));
    out.push(S('check',{a:pz(s,r.s),b:pz(c,r.c),q:ex3(r.s)&&ex3(r.c)?'=':'≈',s2:fmt(r.s2,3),c2:fmt(r.c2,3),eq})+(id==='ramp'&&p.th>5?' '+S('rampSafe'):''));
    out.push(S('try'));
  }
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ if(r.vi===1){ const o={th:fmt(p.th),c:fmt(r.c,3),s:fmt(r.s,3),sec:RU(r.sec),csc:RU(r.csc),cot:RU(r.cot)}; return [tx('rv.t1',o),tx('rv.t2',o),tx('rv.t3',o),tx('rv.t4')].concat(this.talkB(p,r,ex).slice(0,1),GAT.call(this,p,r,ex)); }
  return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ return [tx('t1',{th:fmt(p.th),s:fmt(r.s,3),c:fmt(r.c,3),s2:fmt(r.s2,3),c2:fmt(r.c2,3)}),
  tx('t2',{r:fmt(p.r),y:fmt(r.y),x:fmt(r.x)}),tx('t3.'+ex.id,{th:fmt(p.th),y:fmt(r.y),r:fmt(p.r)}),tx('t4',{tan:fmt(r.tn,3)}),
  tx(r.qd?'t5':'t5ax',{th:fmt(p.th),q:tx('qd'+r.qd),ss:tx(SG(r.s)),cs:tx(SG(r.c)),ts:isFinite(r.tn)?tx(SG(r.tn)):tx('sg.u')}),tx('t6'),tx('t7',{th:fmt(p.th),c:fmt(90-p.th),s:fmt(r.s,3),k:fmt(r.c,3)})]; },
draw(c,W,H,p,r,t,ex){
  if(r.vi===1) return drawRecip(c,W,H,p,r,t);
  const ph=t>=999?1:(t%8)/8, k=clamp((ph-0.05)/0.4,0,1), id=ex.id;
  const cx=300, cy=275, R=180, a=p.th*RAD, P=[cx+R*r.c,cy-R*r.s];
  if(id==='buoy'){ sky(c,W,H); } else sky(c,W,H,THEME.sky,THEME.sky);
  c.save();
  // the example's scene around the circle
  if(id==='ferris'){
    c.fillStyle='#6aa84f'; c.fillRect(0,cy+R+40,W,H-cy-R-40);
    c.strokeStyle='#8d6e63'; c.lineWidth=8; c.beginPath(); c.moveTo(cx-90,cy+R+40); c.lineTo(cx,cy); c.lineTo(cx+90,cy+R+40); c.stroke();
    c.strokeStyle='rgba(180,180,200,0.7)'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    for(let i=0;i<8;i++){ const b=i*Math.PI/4+t*0.15; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(b),cy-R*Math.sin(b)); c.stroke();
      c.fillStyle=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#00acc1','#f06292'][i]; rr(c,cx+R*Math.cos(b)-11,cy-R*Math.sin(b)+4,22,18,5); c.fill(); }
  } else if(id==='ramp'){
    c.fillStyle='#9e9e9e'; c.fillRect(0,cy,W,6); c.fillStyle='rgba(120,120,120,0.25)'; c.fillRect(0,cy+6,W,H-cy-6);
    c.strokeStyle='#c8a26a'; c.lineWidth=12; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...P); c.stroke();
    const f=(t*0.12)%1, wx=cx+(P[0]-cx)*f, wy=cy+(P[1]-cy)*f; c.strokeStyle='#1e88e5'; c.lineWidth=4; c.beginPath(); c.arc(wx,wy-14,12,0,7); c.stroke(); person(c,wx+4,wy-16,0.4,'#ffd166');
  } else if(id==='crane'){
    c.fillStyle='#8d8d8d'; c.fillRect(0,cy+R+40,W,H-cy-R-40);
    c.strokeStyle='#f9a825'; c.lineWidth=10; c.beginPath(); c.moveTo(cx,cy+R+40); c.lineTo(cx,cy); c.stroke();
    c.lineWidth=8; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...P); c.stroke();
    const sw=Math.sin(t*1.6)*6, hy=Math.min(P[1]+60,cy+R+20); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+sw,hy); c.stroke();
    c.fillStyle='#6d4c41'; c.fillRect(P[0]+sw-16,hy,32,20);
  } else {
    c.fillStyle='rgba(30,136,229,0.35)'; c.beginPath(); c.moveTo(0,H);
    for(let x=0;x<=W;x+=12) c.lineTo(x,cy+12*Math.sin(x/60-t*1.5)); c.lineTo(W,H); c.closePath(); c.fill();
    c.strokeStyle='rgba(180,180,200,0.6)'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    c.fillStyle='#ff7043'; c.beginPath(); c.arc(P[0],P[1]+4,15,0,Math.PI); c.fill(); c.fillRect(P[0]-3,P[1]-26,6,28); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(P[0],P[1]-28,6,0,7); c.fill();
  }
  // axes and the circle of radius r
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([6,6]); c.beginPath(); c.moveTo(cx-R-30,cy); c.lineTo(cx+R+30,cy); c.moveTo(cx,cy-R-30); c.lineTo(cx,cy+R+30); c.stroke(); c.setLineDash([]);
  // quadrant signs: ① all +, ② sin +, ③ tan +, ④ cos +  (θ's quadrant in gold)
  ['① sin cos tan +','② sin +','③ tan +','④ cos +'].forEach((q,i)=>{ const sx=i===0||i===3?1:-1, sy=i<2?1:-1; label(c,q,cx+sx*(R*0.78+12),cy-sy*(R*0.78+30),r.qd===i+1?THEME.gold:THEME.muted,13); });
  if(id!=='ferris'&&id!=='buoy'){ c.strokeStyle=THEME.grid.replace('0.06','0.35'); c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }
  // the sweep from 0° to θ, then the right triangle
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,40,0,-a*k,a>0); c.stroke();
  const sx=cx+R*Math.cos(a*k), sy=cy-R*Math.sin(a*k); c.fillStyle=THEME.gold; c.beginPath(); c.arc(sx,sy,6,0,7); c.fill();
  c.lineWidth=4; c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(cx,cy); c.lineTo(P[0],cy); c.stroke();
  c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(P[0],cy); c.lineTo(P[0],P[1]); c.stroke();
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...P); c.stroke();
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(P[0],P[1],7,0,7); c.fill();
  const up=r.s>=0, rt=r.c>=0;
  label(c,'θ = '+fmt(p.th)+'°',cx+(rt?-60:60),cy+(up?28:-28),THEME.gold,16);
  label(c,'y = r sin θ = '+fmt(r.y)+' m',P[0]+(rt?14:-14),(P[1]+cy)/2,THEME.force,16,rt?'left':'right');
  label(c,'x = r cos θ = '+fmt(r.x)+' m',(cx+P[0])/2,cy+(up?26:-26)+(Math.abs(P[0]-cx)<70?(up?30:-30):0),THEME.vel,16);
  label(c,'r = '+fmt(p.r)+' m',(cx+P[0])/2+(up?-1:1)*24*Math.sin(a),(cy+P[1])/2-24*Math.cos(a)*(up?1:-1),THEME.ink,15);
  label(c,exT(this,ex,'ly'),clamp(P[0],80,520),clamp(P[1]+(up?-26:26),20,520),THEME.muted,14);
  // right panel: the identity as a bar of length 1, and the sin / cos graphs with a cursor at θ
  readout(c,[`sin θ = ${fmt(r.s,3)}   cos θ = ${fmt(r.c,3)}`,`sin²θ + cos²θ = ${fmt(r.s2,3)} + ${fmt(r.c2,3)}`,`= ${fmt(r.s2+r.c2,3)}`,`sin θ = cos(90° − θ) = cos ${fmt(90-p.th)}°`],W-420,20);
  const bx=560, by=150, bw=370*k;
  c.fillStyle=THEME.force; c.fillRect(bx,by,bw*r.s2,26); c.fillStyle=THEME.vel; c.fillRect(bx+bw*r.s2,by,bw*r.c2,26);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,370,26);
  c.font='800 15px '+CF; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.textAlign='left'; c.fillText('0',bx,by+42); c.textAlign='right'; c.fillText('1',bx+370,by+42);
  label(c,'sin²θ',bx+60,by+44,THEME.force,14); label(c,'cos²θ',bx+300,by+44,THEME.vel,14);
  const gx=570, gw=360, gy=390, ga=70;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy); c.moveTo(gx,gy-ga-10); c.lineTo(gx,gy+ga+10); c.stroke();
  const curve=(f,col)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=72;i++){ const d=i*5, X=gx+gw*d/360, Y=gy-ga*f(d*RAD); i?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke(); };
  curve(Math.sin,THEME.force); curve(Math.cos,THEME.vel);
  const cxg=gx+gw*p.th/360; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cxg,gy-ga-10); c.lineTo(cxg,gy+ga+10); c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(cxg,gy-ga*r.s,6,0,7); c.fill(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(cxg,gy-ga*r.c,6,0,7); c.fill();
  c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText('0°',gx,gy+ga+26); c.fillText('180°',gx+gw/2,gy+ga+26); c.fillText('360°',gx+gw-14,gy+ga+26);
  label(c,'sin θ',gx+gw*0.25,gy-ga-22,THEME.force,14); label(c,'cos θ',gx+gw*0.75,gy-ga-22,THEME.vel,14);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ const th=fmt(p.th);
  const cur={from:true,q:tx('q1',{r:fmt(p.r),th,ly:exT(this,ex,'ly'),lx:exT(this,ex,'lx')}),
    steps:[`y = r sin θ = ${fmt(p.r)} × ${fmt(r.s,3)} = ${fmt(r.y)} m`,`x = r cos θ = ${fmt(p.r)} × ${fmt(r.c,3)} = ${fmt(r.x)} m`,
      `x² + y² = ${fmt(r.x*r.x)} + ${fmt(r.y*r.y)} = ${fmt(p.r*p.r)} = r²  →  sin²θ + cos²θ = ${fmt(r.s2,3)} + ${fmt(r.c2,3)} = 1`],ans:`y = ${fmt(r.y)} m, x = ${fmt(r.x)} m`};
  const [a,b,h]=pick(TRIP);
  const q2={q:tx('q2',{a,h}),steps:[tx('s2a'),`cos²θ = 1 − (${a}/${h})² = ${h*h-a*a}/${h*h} = (${b}/${h})²`,`cos θ = ${b}/${h},  tan θ = sin θ ÷ cos θ = ${a}/${b}`],ans:`cos θ = ${b}/${h}, tan θ = ${a}/${b}`};
  const [a3,b3,h3]=pick(TRIP);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[`1 ÷ cos²θ = 1 + tan²θ = 1 + ${a3*a3}/${b3*b3} = ${h3*h3}/${b3*b3}`,`cos²θ = ${b3*b3}/${h3*h3}  →  cos θ = ${b3}/${h3}`,`sin θ = tan θ × cos θ = ${a3}/${h3}`],ans:`cos θ = ${b3}/${h3}, sin θ = ${a3}/${h3}`};
  const R4=pick([10,15,20,25]), H4=R4+pick([2,3,5]), a4=pick([30,45,60,150]), y4=R4*Math.sin(a4*RAD);
  const q4={q:tx('q4',{R:R4,H:H4,th:a4}),steps:[`y = R sin θ = ${R4} × ${fmt(Math.sin(a4*RAD),3)} = ${fmt(y4)} m`,`h = ${H4} + ${fmt(y4)} = ${fmt(H4+y4)} m`],ans:`h = ${fmt(H4+y4)} m`};
  const Q5=pick([2,3,4]), [a5,b5,h5]=pick(TRIP), sg=QS[Q5-1], sS=(sg[0]<0?'−':'')+a5+'/'+h5, cS=(sg[1]<0?'−':'')+b5+'/'+h5, tS=(sg[2]<0?'−':'')+a5+'/'+b5;
  const q5={q:tx('q5',{s:sS,Q:Q5}),steps:[tx('s5a',{Q:Q5,cs:tx(sg[1]<0?'sg.n':'sg.p'),ts:tx(sg[2]<0?'sg.n':'sg.p')}),`cos²x = 1 − (${a5}/${h5})² = (${b5}/${h5})²  →  cos x = ${cS}`,`tan x = sin x ÷ cos x = ${tS}`],ans:`cos x = ${cS}, tan x = ${tS}`};
  const k6=pick([2,3,5,7]), m6=pick([1,2,3,4]);
  const q6={q:tx('q6',{k:k6,m:m6}),steps:['−1 ≤ sin θ ≤ 1',`${k6} − ${m6} = ${k6-m6} ≤ ${k6} + ${m6} sin θ ≤ ${k6} + ${m6} = ${k6+m6}`,tx('s6c')],ans:tx('a6',{lo:k6-m6,hi:k6+m6})};
  // sine and cosine of complementary angles: sin x = cos(90° − x)
  const x7=pick([20,25,35,40,50,55,65,70]), v7=Math.sin(x7*RAD), w7=pick([10,15,28,32,38,62]);
  const q7={q:tx('q7',{x:x7,v:fmt(v7,3),y:90-x7,w:w7}),steps:[tx('s7a'),`cos ${90-x7}° = sin(90° − ${90-x7}°) = sin ${x7}° = ${fmt(v7,3)}`,`sin θ = cos ${w7}° = sin(90° − ${w7}°)  →  θ = ${90-w7}°`],ans:`cos ${90-x7}° = ${fmt(v7,3)};  θ = ${90-w7}°`};
  if(r.vi===1){ const o={th,c:fmt(r.c,3),s:fmt(r.s,3),tn:RU(r.tn),sec:RU(r.sec),csc:RU(r.csc),cot:RU(r.cot)};
    const cv={from:true,q:tx('rv.q1',o),steps:[tx('rv.s1',o),tx('rv.s2',o),tx('rv.s3',o),tx('rv.s4')],ans:tx('rv.a1',o)};
    const q8={q:tx('rv.q2'),steps:[tx('rv.s5'),tx('rv.s6')],ans:tx('rv.a2')};
    return [cv,q8,q3,q2,q7]; }
  return [cur,q2,q3,pick([q4,q5,q6]),q7]; },
parse(q,nums,setP,x){ const ex=x.ex; if(x.has(q,x.KW.rcw)) setP('v',TV[1]);
  const an=x.byKind('angle'); if(an[0]) setP('th',an[0].v);
  else { const m=q.match(/(sin|cos)\s*θ?\s*=\s*(-?\d*\.?\d+)/); if(m&&Math.abs(+m[2])<=1){ const v=+m[2]; let d=(m[1]==='sin'?Math.asin(v):Math.acos(v))/RAD; d=Math.round(d*10)/10; setP('th',d,m[1]+' θ = '+fmt(v,3)+' → θ = '+fmt(d)+'°'); nums.forEach(n=>{ if(n.v===Math.abs(v)||n.v===v) n.kind='used'; }); } }
  const ls=x.byKind('length'); if(ls[0]){ const v=ls[0].v*ls[0].f; setP('r',v,tx('p.r')+' = '+fmt(v)+' m'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","ferris wheel radius 20 m, seat at 30° above the hub line: show sin² + cos² = 1","ferris",{"th":30,"r":20}],
  ["en","wheelchair ramp 6 m long at 10°: check sin²θ + cos²θ = 1","ramp",{"th":10,"r":6}],
  ["en","tower crane boom 30 m long raised to 60°, trigonometric identity","crane",{"th":60,"r":30}],
  ["en","buoy bobbing on a wave graph, amplitude 1.5 m, phase 135°, sin^2 + cos^2","buoy",{"th":135,"r":1.5}],
  ["es","noria de 25 m de radio, asiento a 40°: identidad sin² + cos² = 1","ferris",{"th":40,"r":25}],
  ["hi","जायंट व्हील की त्रिज्या 20 मीटर, कोण 30°: त्रिकोणमितीय सर्वसमिका","ferris",{"th":30,"r":20}],
  ["te","వీల్‌చైర్ ర్యాంప్ 6 మీటర్లు, కోణం 10°, త్రికోణమితీయ సర్వసమీకరణం","ramp",{"th":10,"r":6}],
  ["ta","கோபுரக் கிரேன் கை 30 மீட்டர், 60° கோணம்: முக்கோணவியல் முற்றொருமை","crane",{"th":60,"r":30}],
  ["en","unit circle at 60°: reciprocal trig graphs of sec, csc and cot, ferris wheel","ferris",{"th":60,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["es","circunferencia unidad, noria a 45°: gráficas de secante, cosecante y cotangente","ferris",{"th":45,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["hi","जायंट व्हील 45°: व्युत्क्रम त्रिकोणमितीय फलन सेकेंट, कोसेकेंट, कोटैंजेंट के ग्राफ़","ferris",{"th":45,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["te","జెయింట్ వీల్ 45°: ఏకాంక వృత్తం, సెకెంట్, కోసెకెంట్, కోటాంజెంట్ గ్రాఫ్‌లు","ferris",{"th":45,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["ta","ராட்டினம் 45°: சீகெண்ட், கோசீகெண்ட், கோடேன்ஜெண்ட் வரைபடங்கள்","ferris",{"th":45,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["kn","ಜೈಂಟ್ ವೀಲ್ 45°: ಏಕಮಾನ ವೃತ್ತ, ಸೀಕೆಂಟ್, ಕೊಸೀಕೆಂಟ್, ಕೊಟ್ಯಾಂಜೆಂಟ್ ನಕ್ಷೆ","ferris",{"th":45,"v":"∿ 1/cos, 1/sin, 1/tan"}],
  ["kn","ತೇಲುಬುರುಡೆ ಅಲೆಯಲ್ಲಿ 1.5 ಮೀಟರ್ ವೈಶಾಲ್ಯ, 135°: ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣ","buoy",{"th":135,"r":1.5}]
],
i18n:{
 en:{
   "sw.ex_ferris":"A Ferris wheel seat is {R} m (metres) from the hub (the centre), turned {th}° (degrees) round from the level line.","sw.ex_ramp":"A ramp {R} m (metres) long rises at an angle of {th}° (degrees) from the ground.","sw.ex_crane":"A crane arm {R} m (metres) long is raised {th}° (degrees) from flat.","sw.ex_buoy":"A buoy bobbing on a wave moves like a point going round a circle of radius {R} m (metres). Right now it is at {th}° (degrees).","sw.ex_other":"A point is {R} m from the centre at {th}°.","sw.recIdea":"<b>sin</b> (sine) and <b>cos</b> (cosine) tell how far up and how far across the point is, for each metre of radius. Their <b>flips</b> (1 ÷ them) have their own names: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin.","sw.recVals":"At {th}°: cos {qc} {c} and sin {qs} {s}. So sec = {sec}, csc = {csc} and cot = {cot}.","sw.flip":"Flipping swaps big and small: a small cos gives a big sec. Because cos is never bigger than 1, sec is never between −1 and 1.","sw.undSec":"Here cos is 0, and 1 ÷ 0 is impossible, so sec is <b>not defined</b>. The graph shows a dashed line there (an asymptote: a line the curve never touches).","sw.undCsc":"Here sin is 0, and 1 ÷ 0 is impossible, so csc and cot are <b>not defined</b>. The graph shows a dashed line there (an asymptote: a line the curve never touches).","sw.recTry":"Try it: move the angle close to 90°. sec shoots up beside the dashed line.","sw.idea":"<b>sin</b> (sine): how far <b>up</b> the point is for each metre of radius. <b>cos</b> (cosine): how far <b>across</b>. Their squares always add up to exactly 1.","sw.ua_ferris":"Up: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> above the hub. Across: {R} × {c} {q3} {x} m sideways from the hub.","sw.ua_ramp":"Up: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> of rise. Across: {R} × {c} {q3} {x} m along the ground.","sw.ua_crane":"Up: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> of tip height. Across: {R} × {c} {q3} {x} m of reach.","sw.ua_buoy":"Up: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> above calm water. Across: {R} × {c} {q3} {x} m sideways.","sw.ua_other":"Up: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> up. Across: {R} × {c} {q3} {x} m across.","sw.minus":"A minus sign means below or to the left.","sw.check":"Check: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>. It is Pythagoras: up² + across² = radius², shrunk to a circle of radius 1.","sw.rampSafe":"Real wheelchair ramps stay gentle, about 5° or less, to be safe.","sw.try":"Try it: turn the angle all the way round. sin and cos change, even turn negative, but their squares still add up to 1.",
  "p.v":"scene",
  "f.sec":"sec θ",
  "f.csc":"csc θ",
  "f.cot":"cot θ",
  "f.id":"1 + tan²θ = sec²θ",
  "rv.und":"not defined",
  "rv.asy":"asymptote",
  "rv.zero":"cos θ = 0 → sec θ has an asymptote",
  "rv.t1":"At θ = {th}°: sec θ = 1 ÷ cos θ = {sec}, csc θ = 1 ÷ sin θ = {csc}, cot θ = cos θ ÷ sin θ = {cot}.",
  "rv.t2":"Where cos θ = 0 (90°, 270°), sec θ and tan θ have vertical asymptotes; where sin θ = 0 (0°, 180°, 360°), csc θ and cot θ do. The dashed lines on the graphs mark them.",
  "rv.t3":"When cos θ = {c} is small, sec θ is large: a reciprocal swaps big and small. Since |cos θ| ≤ 1, |sec θ| ≥ 1, so sec and csc never take values between −1 and 1.",
  "rv.t4":"sec θ has the same sign as cos θ and repeats every 360°; cot θ, like tan θ, repeats every 180°. Ask: where is the lowest point of sec θ above the axis?",
  "rv.q1":"On the board θ = {th}°, cos θ = {c}, sin θ = {s}. Find sec θ, csc θ and cot θ, and say which are not defined.",
  "rv.s1":"sec θ = 1 ÷ cos θ = 1 ÷ {c} = {sec}",
  "rv.s2":"csc θ = 1 ÷ sin θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cot θ = cos θ ÷ sin θ = {cot}",
  "rv.s4":"A reciprocal is not defined where the function it divides by is 0 (an asymptote on the graph).",
  "rv.a1":"sec θ = {sec}, csc θ = {csc}, cot θ = {cot}",
  "rv.q2":"Between 0° and 360°, where do y = sec θ, y = csc θ and y = cot θ have vertical asymptotes? Which values can sec θ never take?",
  "rv.s5":"sec θ = 1 ÷ cos θ, and cos θ = 0 at 90° and 270°; csc θ and cot θ divide by sin θ, which is 0 at 0°, 180°, 360°",
  "rv.s6":"|cos θ| ≤ 1, so |sec θ| = 1 ÷ |cos θ| ≥ 1",
  "rv.a2":"sec: 90°, 270°; csc and cot: 0°, 180°, 360°; sec θ is never between −1 and 1",
  "ss1":"sec θ = {h}/{a}, csc θ = {h}/{o}, cot θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2} = sec²θ",
  "g1":"Unit-circle symmetry at θ = {th}°: sin(180° − θ) = sin {a}° = {s} (mirror in the y-axis), sin(180° + θ) = sin {b}° = {ms} (half-turn), cos(360° − θ) = cos {d}° = {c} (mirror in the x-axis). So sin is odd, sin(−θ) = −sin θ, cos is even, cos(−θ) = cos θ, and both repeat every 360°.","g2":"Reciprocal functions: sec θ = 1 ÷ cos θ = {sec}, csc θ = 1 ÷ sin θ, cot θ = 1 ÷ tan θ. Dividing sin²θ + cos²θ = 1 by cos²θ gives 1 + tan²θ = sec²θ: 1 + {t2} = {sec2}. sec θ has asymptotes where cos θ = 0.","qy":"Use the unit circle (reference angle and quadrant) to find the exact value of {f} {a}°.","sy1":"Reference angle for {a}° is {r}°; {a}° lies in quadrant {q}","sy2":"Sign of {f} in quadrant {q} from the unit circle (all, sin, tan, cos positive in quadrants 1 to 4)","qs":"An acute angle θ has tan θ = {o}/{a}. Find sec θ, csc θ and cot θ, and check that 1 + tan²θ = sec²θ.",
  "t7":"Complementary angles: sin θ = cos(90° − θ) and cos θ = sin(90° − θ). In a right triangle the side opposite one acute angle is next to the other. Here sin {th}° = cos {c}° = {s} and cos {th}° = {k}.",
  "q7":"Given sin {x}° = {v}, find cos {y}° without a calculator. Then find the acute angle θ with sin θ = cos {w}°.",
  "s7a":"The two acute angles of a right triangle add up to 90°, so sin x = cos(90° − x).",
  "qd0":"on an axis",
  "qd1":"quadrant 1",
  "qd2":"quadrant 2",
  "qd3":"quadrant 3",
  "qd4":"quadrant 4",
  "sg.p":"positive",
  "sg.n":"negative",
  "sg.z":"zero",
  "sg.u":"not defined",
  "t5":"θ = {th}° is in {q}: sin θ is {ss}, cos θ is {cs} and tan θ is {ts}. Memory aid: all three are positive in quadrant 1, only sin in 2, only tan in 3, only cos in 4.",
  "t5ax":"θ = {th}° lies on an axis: sin θ is {ss}, cos θ is {cs} and tan θ is {ts}. Off the axes the quadrant decides the signs: all positive in 1, only sin in 2, only tan in 3, only cos in 4.",
  "t6":"Domain and range: sin θ and cos θ are defined for every angle and always stay between −1 and 1. tan θ = sin θ ÷ cos θ is not defined where cos θ = 0 (90°, 270°, …) and can take any real value. 1 ÷ sin θ and 1 ÷ cos θ are never between −1 and 1.",
  "q5":"sin x = {s} and x lies in quadrant {Q}. Find cos x and tan x.",
  "s5a":"In quadrant {Q}, cos x is {cs} and tan x is {ts}.",
  "q6":"Find the least and the greatest value of {k} + {m} sin θ. Where is tan θ not defined?",
  "s6c":"tan θ = sin θ ÷ cos θ is not defined where cos θ = 0: θ = 90°, 270°, …",
  "a6":"least {lo}, greatest {hi}; tan θ is not defined at 90°, 270°, …",
  "name":"Trigonometric Identities",
  "fsub":"a point at angle θ on a circle of radius r: x = r cos θ, y = r sin θ, and x² + y² = r²",
  "idea":"Whatever the angle, the squares of its sine and cosine always add up to exactly 1: it is Pythagoras on the unit circle.",
  "p.th":"θ: angle","p.r":"radius r",
  "ex.ferris":"🎡 Ferris wheel seat","ex.ramp":"♿ Wheelchair ramp","ex.crane":"🏗️ Tower crane boom","ex.buoy":"🌊 Buoy on a wave graph",
  "ferris.ly":"height above the hub","ferris.lx":"sideways from the hub",
  "ramp.ly":"rise","ramp.lx":"run along the ground",
  "crane.ly":"tip height above the pivot","crane.lx":"reach",
  "buoy.ly":"height above calm water","buoy.lx":"cos part",
  "t1":"At θ = {th}°: sin θ = {s} and cos θ = {c}. Their squares {s2} + {c2} add up to exactly 1.",
  "t2":"Why: the point is r = {r} m from the centre, with y = r sin θ = {y} m and x = r cos θ = {x} m. Pythagoras gives x² + y² = r²; divide by r² and you get sin²θ + cos²θ = 1.",
  "t3.ferris":"Ask: where on the wheel is the seat highest above the hub? (At 90°, where sin θ = 1 and cos θ = 0.) Right now it is {y} m above the hub.",
  "t3.ramp":"Ask: a steeper ramp has a bigger rise. If sin θ grows, what must happen to cos θ? (It shrinks, because the squares must still add to 1.)",
  "t3.crane":"Ask: the boom is {r} m long. Can the tip ever be higher than {r} m above the pivot? (No: sin θ is never more than 1.)",
  "t3.buoy":"Ask: the buoy rises and falls like sin θ. At {th}° it is {y} m from calm water: when is it exactly at calm water level?",
  "t4":"Divide sin²θ + cos²θ = 1 by cos²θ to get 1 + tan²θ = 1 ÷ cos²θ. Here tan θ = {tan}. These identities let you find all the ratios from just one.",
  "q1":"On the board: r = {r} m at θ = {th}°. Find the {ly} (y) and the {lx} (x), and check that sin²θ + cos²θ = 1.",
  "q2":"θ is an acute angle and sin θ = {a}/{h}. Find cos θ and tan θ without a calculator.",
  "s2a":"Use sin²θ + cos²θ = 1, so cos²θ = 1 − sin²θ.",
  "q3":"θ is an acute angle and tan θ = {a}/{b}. Use 1 + tan²θ = 1 ÷ cos²θ to find cos θ and sin θ.",
  "q4":"A giant wheel has radius {R} m and its hub is {H} m above the ground. A seat is {th}° above the horizontal line through the hub. How high is the seat above the ground?"
 },
 es:{
   "sw.ex_ferris":"El asiento de una noria está a {R} m (metros) del eje (el centro), girado {th}° (grados) desde la línea horizontal.","sw.ex_ramp":"Una rampa de {R} m (metros) de largo sube con un ángulo de {th}° (grados) desde el suelo.","sw.ex_crane":"El brazo de una grúa de {R} m (metros) de largo está levantado {th}° (grados) desde la horizontal.","sw.ex_buoy":"Una boya que sube y baja con una ola se mueve como un punto que gira en un círculo de radio {R} m (metros). Ahora mismo está a {th}° (grados).","sw.ex_other":"Un punto está a {R} m del centro, a {th}°.","sw.recIdea":"<b>sin</b> (seno) y <b>cos</b> (coseno) dicen cuánto sube y cuánto avanza en horizontal el punto por cada metro de radio. Sus <b>inversos</b> (1 ÷ ellos) tienen nombre propio: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin.","sw.recVals":"A {th}°: cos {qc} {c} y sin {qs} {s}. Así que sec = {sec}, csc = {csc} y cot = {cot}.","sw.flip":"Invertir cambia grande por pequeño: un cos pequeño da un sec grande. Como cos nunca es mayor que 1, sec nunca está entre −1 y 1.","sw.undSec":"Aquí cos vale 0, y 1 ÷ 0 es imposible, así que sec <b>no está definido</b>. La gráfica muestra ahí una línea discontinua (una asíntota: una recta que la curva nunca toca).","sw.undCsc":"Aquí sin vale 0, y 1 ÷ 0 es imposible, así que csc y cot <b>no están definidos</b>. La gráfica muestra ahí una línea discontinua (una asíntota: una recta que la curva nunca toca).","sw.recTry":"Pruébalo: acerca el ángulo a 90°. sec se dispara junto a la línea discontinua.","sw.idea":"<b>sin</b> (seno): cuánto <b>sube</b> el punto por cada metro de radio. <b>cos</b> (coseno): cuánto <b>avanza en horizontal</b>. Sus cuadrados siempre suman exactamente 1.","sw.ua_ferris":"Arriba: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> sobre el eje. En horizontal: {R} × {c} {q3} {x} m de lado desde el eje.","sw.ua_ramp":"Arriba: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> de subida. En horizontal: {R} × {c} {q3} {x} m a lo largo del suelo.","sw.ua_crane":"Arriba: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> de altura de la punta. En horizontal: {R} × {c} {q3} {x} m de alcance.","sw.ua_buoy":"Arriba: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> sobre el agua en calma. En horizontal: {R} × {c} {q3} {x} m de lado.","sw.ua_other":"Arriba: {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b> hacia arriba. En horizontal: {R} × {c} {q3} {x} m en horizontal.","sw.minus":"Un signo menos significa por debajo o a la izquierda.","sw.check":"Comprueba: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>. Es Pitágoras: arriba² + horizontal² = radio², reducido a un círculo de radio 1.","sw.rampSafe":"Las rampas reales para sillas de ruedas son suaves, de unos 5° o menos, para ser seguras.","sw.try":"Pruébalo: gira el ángulo una vuelta entera. sin y cos cambian, incluso se vuelven negativos, pero sus cuadrados siguen sumando 1.",
  "p.v":"vista",
  "f.sec":"sec θ (secante)",
  "f.csc":"cosec θ",
  "f.cot":"cotg θ",
  "f.id":"sec²θ = 1 + tan²θ",
  "rv.und":"no definida",
  "rv.asy":"asíntota",
  "rv.zero":"cos θ = 0 → sec θ tiene una asíntota",
  "rv.t1":"Con θ = {th}°: sec θ = 1 ÷ cos θ = {sec}, cosec θ = 1 ÷ sen θ = {csc}, cotg θ = cos θ ÷ sen θ = {cot}.",
  "rv.t2":"Donde cos θ = 0 (90°, 270°), sec θ y tan θ tienen asíntotas verticales; donde sen θ = 0 (0°, 180°, 360°), las tienen cosec θ y cotg θ. Las líneas discontinuas de las gráficas las marcan.",
  "rv.t3":"Cuando cos θ = {c} es pequeño, sec θ es grande: el recíproco cambia lo grande por lo pequeño. Como |cos θ| ≤ 1, |sec θ| ≥ 1, así que sec y cosec nunca toman valores entre −1 y 1.",
  "rv.t4":"sec θ tiene el mismo signo que cos θ y se repite cada 360°; cotg θ, como tan θ, se repite cada 180°. Pregunta: ¿dónde está el punto más bajo de sec θ por encima del eje?",
  "rv.q1":"En la pizarra θ = {th}°, cos θ = {c}, sen θ = {s}. Halla sec θ, cosec θ y cotg θ, y di cuáles no están definidas.",
  "rv.s1":"sec θ = 1 ÷ cos θ; aquí 1 ÷ {c} = {sec}",
  "rv.s2":"cosec θ = 1 ÷ sen θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cotg θ = cos θ ÷ sen θ = {cot}",
  "rv.s4":"Un recíproco no está definido donde la función por la que divide vale 0 (una asíntota en la gráfica).",
  "rv.a1":"sec θ = {sec}; cosec θ = {csc}; cotg θ = {cot}",
  "rv.q2":"Entre 0° y 360°, ¿dónde tienen asíntotas verticales y = sec θ, y = cosec θ e y = cotg θ? ¿Qué valores no puede tomar nunca sec θ?",
  "rv.s5":"sec θ = 1 ÷ cos θ, y cos θ = 0 en 90° y 270°; cosec θ y cotg θ dividen entre sen θ, que vale 0 en 0°, 180° y 360°",
  "rv.s6":"|cos θ| ≤ 1, así que |sec θ| = 1 ÷ |cos θ| ≥ 1",
  "rv.a2":"sec: 90°, 270°; cosec y cotg: 0°, 180°, 360°; sec θ nunca está entre −1 y 1",
  "ss1":"sec θ = {h}/{a}; cosec θ = {h}/{o}; cotg θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2}, que es sec²θ",
  "g1":"Simetría en la circunferencia unidad con θ = {th}°: sen(180° − θ) = sen {a}° = {s} (espejo en el eje y), sen(180° + θ) = sen {b}° = {ms} (media vuelta), cos(360° − θ) = cos {d}° = {c} (espejo en el eje x). Así, seno es impar, sen(−θ) = −sen θ, coseno es par, cos(−θ) = cos θ, y ambos se repiten cada 360°.","g2":"Funciones recíprocas: sec θ = 1 ÷ cos θ = {sec}, csc θ = 1 ÷ sen θ, cot θ = 1 ÷ tan θ. Dividiendo sen²θ + cos²θ = 1 entre cos²θ queda 1 + tan²θ = sec²θ: 1 + {t2} = {sec2}. sec θ tiene asíntotas donde cos θ = 0.","qy":"Usa la circunferencia unidad (ángulo de referencia y cuadrante) para hallar el valor exacto de {f} {a}°.","sy1":"El ángulo de referencia de {a}° es {r}°; {a}° está en el cuadrante {q}","sy2":"Signo de {f} en el cuadrante {q} según la circunferencia unidad (todas, sen, tan, cos positivas en los cuadrantes 1 a 4)","qs":"Un ángulo agudo θ tiene tan θ = {o}/{a}. Halla sec θ, csc θ y cot θ, y comprueba que 1 + tan²θ = sec²θ.",
  "t7":"Ángulos complementarios: sin θ = cos(90° − θ) y cos θ = sin(90° − θ). En un triángulo rectángulo, el cateto opuesto a un ángulo agudo es el contiguo del otro. Aquí sin {th}° = cos {c}° = {s} y cos {th}° = {k}.",
  "q7":"Si sin {x}° = {v}, halla cos {y}° sin calculadora. Después halla el ángulo agudo θ con sin θ = cos {w}°.",
  "s7a":"Los dos ángulos agudos de un triángulo rectángulo suman 90°, así que sin x = cos(90° − x).",
  "qd0":"sobre un eje",
  "qd1":"el cuadrante 1",
  "qd2":"el cuadrante 2",
  "qd3":"el cuadrante 3",
  "qd4":"el cuadrante 4",
  "sg.p":"positivo",
  "sg.n":"negativo",
  "sg.z":"cero",
  "sg.u":"no definido",
  "t5":"θ = {th}° está en {q}: sin θ es {ss}, cos θ es {cs} y tan θ es {ts}. Truco: las tres son positivas en el cuadrante 1, solo sin en el 2, solo tan en el 3 y solo cos en el 4.",
  "t5ax":"θ = {th}° está sobre un eje: sin θ es {ss}, cos θ es {cs} y tan θ es {ts}. Fuera de los ejes el cuadrante decide los signos: todas positivas en el 1, solo sin en el 2, solo tan en el 3, solo cos en el 4.",
  "t6":"Dominio y recorrido: sin θ y cos θ están definidas para todo ángulo y siempre quedan entre −1 y 1. tan θ = sin θ ÷ cos θ no está definida donde cos θ = 0 (90°, 270°, …) y puede tomar cualquier valor real. 1 ÷ sin θ y 1 ÷ cos θ nunca están entre −1 y 1.",
  "q5":"sin x = {s} y x está en el cuadrante {Q}. Halla cos x y tan x.",
  "s5a":"En el cuadrante {Q}, cos x es {cs} y tan x es {ts}.",
  "q6":"Halla el valor mínimo y el máximo de {k} + {m} sin θ. ¿Dónde no está definida tan θ?",
  "s6c":"tan θ = sin θ ÷ cos θ no está definida donde cos θ = 0: θ = 90°, 270°, …",
  "a6":"mínimo {lo}, máximo {hi}; tan θ no está definida en 90°, 270°, …",
  "name":"Identidades trigonométricas",
  "fsub":"un punto en el ángulo θ de una circunferencia de radio r: x = r cos θ, y = r sin θ, y x² + y² = r²",
  "idea":"Sea cual sea el ángulo, los cuadrados de su seno y su coseno siempre suman exactamente 1: es Pitágoras en la circunferencia unidad.",
  "p.th":"θ: ángulo","p.r":"radio r",
  "ex.ferris":"🎡 Asiento de una noria","ex.ramp":"♿ Rampa para silla de ruedas","ex.crane":"🏗️ Pluma de una grúa torre","ex.buoy":"🌊 Boya en una gráfica de ondas",
  "ferris.ly":"altura sobre el eje","ferris.lx":"distancia lateral al eje",
  "ramp.ly":"subida","ramp.lx":"avance en el suelo",
  "crane.ly":"altura de la punta sobre el pivote","crane.lx":"alcance",
  "buoy.ly":"altura sobre el agua en calma","buoy.lx":"parte coseno",
  "t1":"Con θ = {th}°: sin θ = {s} y cos θ = {c}. Sus cuadrados {s2} + {c2} suman exactamente 1.",
  "t2":"Por qué: el punto está a r = {r} m del centro, con y = r sin θ = {y} m y x = r cos θ = {x} m. Pitágoras da x² + y² = r²; divide entre r² y obtienes sin²θ + cos²θ = 1.",
  "t3.ferris":"Pregunta: ¿en qué punto de la noria está el asiento más alto sobre el eje? (A 90°, donde sin θ = 1 y cos θ = 0.) Ahora está {y} m sobre el eje.",
  "t3.ramp":"Pregunta: una rampa más empinada sube más. Si sin θ crece, ¿qué le pasa a cos θ? (Disminuye, porque los cuadrados deben seguir sumando 1.)",
  "t3.crane":"Pregunta: la pluma mide {r} m. ¿Puede la punta estar más de {r} m sobre el pivote? (No: sin θ nunca pasa de 1.)",
  "t3.buoy":"Pregunta: la boya sube y baja como sin θ. A {th}° está a {y} m del agua en calma: ¿cuándo está justo al nivel del agua en calma?",
  "t4":"Divide sin²θ + cos²θ = 1 entre cos²θ y obtienes 1 + tan²θ = 1 ÷ cos²θ. Aquí tan θ = {tan}. Estas identidades dan todas las razones a partir de una sola.",
  "q1":"En la pizarra: r = {r} m con θ = {th}°. Halla la {ly} (y) y el {lx} (x), y comprueba que sin²θ + cos²θ = 1.",
  "q2":"θ es un ángulo agudo y sin θ = {a}/{h}. Halla cos θ y tan θ sin calculadora.",
  "s2a":"Usa sin²θ + cos²θ = 1, así que cos²θ = 1 − sin²θ.",
  "q3":"θ es un ángulo agudo y tan θ = {a}/{b}. Usa 1 + tan²θ = 1 ÷ cos²θ para hallar cos θ y sin θ.",
  "q4":"Una noria tiene {R} m de radio y su eje está a {H} m del suelo. Un asiento está {th}° por encima de la horizontal que pasa por el eje. ¿A qué altura del suelo está el asiento?"
 },
 hi:{
   "sw.ex_ferris":"विशाल झूले की सीट धुरी (केंद्र) से {R} m (मीटर) दूर है, क्षैतिज रेखा से {th}° (डिग्री) घूमी हुई।","sw.ex_ramp":"{R} m (मीटर) लंबा एक ढलान ज़मीन से {th}° (डिग्री) के कोण पर उठता है।","sw.ex_crane":"{R} m (मीटर) लंबी क्रेन की भुजा क्षैतिज से {th}° (डिग्री) उठी है।","sw.ex_buoy":"लहर पर डोलता एक बोया {R} m (मीटर) त्रिज्या के वृत्त पर घूमते बिंदु की तरह चलता है। अभी यह {th}° (डिग्री) पर है।","sw.ex_other":"एक बिंदु केंद्र से {R} m दूर, {th}° पर है।","sw.recIdea":"<b>sin</b> (ज्या) और <b>cos</b> (कोज्या) बताते हैं कि त्रिज्या के हर मीटर पर बिंदु कितना ऊपर और कितना आड़ा है। उनके <b>उलटे</b> (1 ÷ उन्हें) के अपने नाम हैं: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin।","sw.recVals":"{th}° पर: cos {qc} {c} और sin {qs} {s}। इसलिए sec = {sec}, csc = {csc} और cot = {cot}।","sw.flip":"उलटने से बड़ा और छोटा अदल-बदल जाते हैं: छोटा cos बड़ा sec देता है। क्योंकि cos कभी 1 से बड़ा नहीं, sec कभी −1 और 1 के बीच नहीं होता।","sw.undSec":"यहाँ cos = 0 है, और 1 ÷ 0 असंभव है, इसलिए sec <b>अपरिभाषित</b> है। आलेख वहाँ एक टूटी रेखा दिखाता है (अनंतस्पर्शी: वह रेखा जिसे वक्र कभी नहीं छूता)।","sw.undCsc":"यहाँ sin = 0 है, और 1 ÷ 0 असंभव है, इसलिए csc और cot <b>अपरिभाषित</b> हैं। आलेख वहाँ एक टूटी रेखा दिखाता है (अनंतस्पर्शी: वह रेखा जिसे वक्र कभी नहीं छूता)।","sw.recTry":"करके देखो: कोण को 90° के पास ले जाओ। sec टूटी रेखा के पास तेज़ी से ऊपर भागता है।","sw.idea":"<b>sin</b> (ज्या): त्रिज्या के हर मीटर पर बिंदु कितना <b>ऊपर</b> है। <b>cos</b> (कोज्या): कितना <b>आड़ा</b>। इनके वर्गों का योग हमेशा ठीक 1 होता है।","sw.ua_ferris":"ऊपर (धुरी से ऊपर): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>। आड़ा (धुरी से बगल में): {R} × {c} {q3} {x} m।","sw.ua_ramp":"ऊपर (चढ़ाई): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>। आड़ा (ज़मीन के साथ): {R} × {c} {q3} {x} m।","sw.ua_crane":"ऊपर (सिरे की ऊँचाई): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>। आड़ा (पहुँच): {R} × {c} {q3} {x} m।","sw.ua_buoy":"ऊपर (शांत पानी से ऊपर): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>। आड़ा (बगल में): {R} × {c} {q3} {x} m।","sw.ua_other":"ऊपर (ऊपर): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>। आड़ा (आड़ा): {R} × {c} {q3} {x} m।","sw.minus":"ऋण चिह्न का अर्थ है नीचे या बाईं ओर।","sw.check":"जाँच: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>। यह पाइथागोरस है: ऊपर² + आड़ा² = त्रिज्या², 1 त्रिज्या वाले वृत्त तक छोटा किया हुआ।","sw.rampSafe":"असली व्हीलचेयर ढलान सुरक्षा के लिए हल्के रहते हैं, लगभग 5° या कम।","sw.try":"करके देखो: कोण को पूरा घुमाओ। sin और cos बदलते हैं, ऋणात्मक भी होते हैं, पर उनके वर्गों का योग फिर भी 1 रहता है।",
  "f.sec":"1/cos θ",
  "f.csc":"1/sin θ",
  "f.cot":"cos θ/sin θ",
  "f.id":"1 + tan²θ = 1/cos²θ",
  "rv.s1":"1 ÷ cos θ = 1 ÷ {c} = {sec}",
  "rv.s2":"1 ÷ sin θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cos θ ÷ sin θ = {cot}",
  "rv.a1":"1/cos θ = {sec}, 1/sin θ = {csc}, cos θ/sin θ = {cot}",
  "p.v":"दृश्य",
  "rv.und":"अपरिभाषित",
  "rv.asy":"अनंतस्पर्शी",
  "rv.zero":"cos θ = 0 → 1/cos θ की अनंतस्पर्शी रेखा",
  "rv.t1":"θ = {th}° पर व्युत्क्रम फलन: 1 ÷ cos θ = {sec}, 1 ÷ sin θ = {csc}, cos θ ÷ sin θ = {cot}। (इन्हें सेकेंट, कोसेकेंट और कोटैंजेंट कहते हैं।)",
  "rv.t2":"जहाँ cos θ = 0 (90°, 270°), वहाँ 1 ÷ cos θ और tan θ की ऊर्ध्वाधर अनंतस्पर्शी रेखाएँ होती हैं; जहाँ sin θ = 0 (0°, 180°, 360°), वहाँ 1 ÷ sin θ और cos θ ÷ sin θ की। ग्राफ़ पर बिंदुदार रेखाएँ इन्हें दिखाती हैं।",
  "rv.t3":"जब cos θ = {c} छोटा हो, तो 1 ÷ cos θ बड़ा होता है: व्युत्क्रम बड़े और छोटे को आपस में बदल देता है। क्योंकि |cos θ| ≤ 1, इसलिए |1 ÷ cos θ| ≥ 1, यानी ये फलन −1 और 1 के बीच के मान कभी नहीं लेते।",
  "rv.t4":"1 ÷ cos θ का चिह्न cos θ जैसा होता है और यह हर 360° पर दोहराता है; cos θ ÷ sin θ, tan θ की तरह, हर 180° पर दोहराता है। पूछिए: अक्ष के ऊपर 1 ÷ cos θ का सबसे निचला बिंदु कहाँ है?",
  "rv.q1":"बोर्ड पर θ = {th}°, cos θ = {c}, sin θ = {s}। 1 ÷ cos θ, 1 ÷ sin θ और cos θ ÷ sin θ ज्ञात कीजिए, और बताइए कि कौन-से अपरिभाषित हैं।",
  "rv.s4":"व्युत्क्रम वहाँ अपरिभाषित है जहाँ भाजक फलन 0 हो (ग्राफ़ पर अनंतस्पर्शी रेखा)।",
  "rv.q2":"0° और 360° के बीच y = 1 ÷ cos θ, y = 1 ÷ sin θ और y = cos θ ÷ sin θ की ऊर्ध्वाधर अनंतस्पर्शी रेखाएँ कहाँ हैं? 1 ÷ cos θ कौन-से मान कभी नहीं लेता?",
  "rv.s5":"1 ÷ cos θ: cos θ = 0, 90° और 270° पर; बाकी दोनों sin θ से भाग देते हैं, जो 0°, 180°, 360° पर 0 है",
  "rv.s6":"|cos θ| ≤ 1, इसलिए |1 ÷ cos θ| ≥ 1",
  "rv.a2":"1/cos θ: 90°, 270°; 1/sin θ और cos θ/sin θ: 0°, 180°, 360°; 1/cos θ कभी −1 और 1 के बीच नहीं",
  "ss1":"1 ÷ cos θ = {h}/{a}, 1 ÷ sin θ = {h}/{o}, 1 ÷ tan θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2} = 1 ÷ cos²θ",
  "g1":"θ = {th}° पर इकाई वृत्त की सममिति: sin(180° − θ) = sin {a}° = {s} (y-अक्ष में दर्पण), sin(180° + θ) = sin {b}° = {ms} (आधा घूर्णन), cos(360° − θ) = cos {d}° = {c} (x-अक्ष में दर्पण)। अतः sin विषम फलन है, sin(−θ) = −sin θ; cos सम फलन है, cos(−θ) = cos θ; दोनों हर 360° पर दोहराते हैं।","g2":"व्युत्क्रम फलन: 1 ÷ cos θ = {sec}, 1 ÷ sin θ, 1 ÷ tan θ। sin²θ + cos²θ = 1 को cos²θ से भाग देने पर 1 + tan²θ = 1 ÷ cos²θ: 1 + {t2} = {sec2}। जहाँ cos θ = 0, वहाँ 1 ÷ cos θ के अनंतस्पर्शी हैं।","qy":"इकाई वृत्त (संदर्भ कोण और चतुर्थांश) से {f} {a}° का सटीक मान ज्ञात कीजिए।","sy1":"{a}° का संदर्भ कोण {r}° है; {a}° चतुर्थांश {q} में है","sy2":"इकाई वृत्त से चतुर्थांश {q} में {f} का चिह्न (चतुर्थांश 1 से 4 में क्रमशः सभी, sin, tan, cos धनात्मक)","qs":"न्यून कोण θ के लिए tan θ = {o}/{a}। 1 ÷ cos θ, 1 ÷ sin θ और 1 ÷ tan θ ज्ञात कीजिए, और जाँचिए कि 1 + tan²θ = 1 ÷ cos²θ।",
  "t7":"पूरक कोण: sin θ = cos(90° − θ) और cos θ = sin(90° − θ)। समकोण त्रिभुज में एक न्यून कोण की सम्मुख भुजा दूसरे की आसन्न भुजा होती है। यहाँ sin {th}° = cos {c}° = {s} और cos {th}° = {k}।",
  "q7":"यदि sin {x}° = {v}, तो बिना कैलकुलेटर cos {y}° ज्ञात कीजिए। फिर वह न्यून कोण θ ज्ञात कीजिए जिसके लिए sin θ = cos {w}°।",
  "s7a":"समकोण त्रिभुज के दोनों न्यून कोणों का योग 90° है, इसलिए sin x = cos(90° − x)।",
  "qd0":"एक अक्ष पर",
  "qd1":"पहले चतुर्थांश",
  "qd2":"दूसरे चतुर्थांश",
  "qd3":"तीसरे चतुर्थांश",
  "qd4":"चौथे चतुर्थांश",
  "sg.p":"धनात्मक",
  "sg.n":"ऋणात्मक",
  "sg.z":"शून्य",
  "sg.u":"परिभाषित नहीं",
  "t5":"θ = {th}° {q} में है: sin θ {ss}, cos θ {cs} और tan θ {ts} है। याद रखने का तरीका: चतुर्थांश 1 में तीनों धनात्मक, 2 में केवल sin, 3 में केवल tan, 4 में केवल cos।",
  "t5ax":"θ = {th}° अक्ष पर है: sin θ {ss}, cos θ {cs} और tan θ {ts} है। अक्षों से हटकर चतुर्थांश चिह्न तय करता है: 1 में सभी धनात्मक, 2 में केवल sin, 3 में केवल tan, 4 में केवल cos।",
  "t6":"प्रांत और परिसर: sin θ और cos θ हर कोण के लिए परिभाषित हैं और सदा −1 और 1 के बीच रहते हैं। tan θ = sin θ ÷ cos θ वहाँ परिभाषित नहीं जहाँ cos θ = 0 (90°, 270°, …), और यह कोई भी वास्तविक मान ले सकता है। 1 ÷ sin θ और 1 ÷ cos θ कभी −1 और 1 के बीच नहीं होते।",
  "q5":"sin x = {s} और x चतुर्थांश {Q} में है। cos x और tan x ज्ञात कीजिए।",
  "s5a":"चतुर्थांश {Q} में cos x {cs} और tan x {ts} है।",
  "q6":"{k} + {m} sin θ का न्यूनतम और अधिकतम मान ज्ञात कीजिए। tan θ कहाँ परिभाषित नहीं है?",
  "s6c":"tan θ = sin θ ÷ cos θ वहाँ परिभाषित नहीं जहाँ cos θ = 0: θ = 90°, 270°, …",
  "a6":"न्यूनतम {lo}, अधिकतम {hi}; tan θ, 90°, 270°, … पर परिभाषित नहीं",
  "name":"त्रिकोणमितीय सर्वसमिकाएँ",
  "fsub":"त्रिज्या r वाले वृत्त पर कोण θ पर एक बिंदु: x = r cos θ, y = r sin θ, और x² + y² = r²",
  "idea":"कोण कुछ भी हो, उसके sin और cos के वर्गों का योग हमेशा ठीक 1 होता है: यह इकाई वृत्त पर पाइथागोरस है।",
  "p.th":"θ: कोण","p.r":"त्रिज्या r",
  "ex.ferris":"🎡 जायंट व्हील की सीट","ex.ramp":"♿ व्हीलचेयर रैंप","ex.crane":"🏗️ टावर क्रेन की भुजा","ex.buoy":"🌊 तरंग ग्राफ़ पर प्लव",
  "ferris.ly":"धुरी से ऊँचाई","ferris.lx":"धुरी से बगल की दूरी",
  "ramp.ly":"ऊँचाई","ramp.lx":"ज़मीन पर फैलाव",
  "crane.ly":"धुरी से सिरे की ऊँचाई","crane.lx":"पहुँच",
  "buoy.ly":"शांत पानी से ऊँचाई","buoy.lx":"cos भाग",
  "t1":"θ = {th}° पर: sin θ = {s} और cos θ = {c}। इनके वर्ग {s2} + {c2} का योग ठीक 1 है।",
  "t2":"क्यों: बिंदु केंद्र से r = {r} m दूर है, y = r sin θ = {y} m और x = r cos θ = {x} m। पाइथागोरस से x² + y² = r²; r² से भाग दें तो sin²θ + cos²θ = 1।",
  "t3.ferris":"पूछिए: पहिये पर सीट धुरी से सबसे ऊँची कहाँ होती है? (90° पर, जहाँ sin θ = 1 और cos θ = 0।) अभी वह धुरी से {y} m ऊपर है।",
  "t3.ramp":"पूछिए: अधिक ढलान वाला रैंप अधिक ऊँचा उठता है। यदि sin θ बढ़े तो cos θ का क्या होगा? (घटेगा, क्योंकि वर्गों का योग 1 ही रहना चाहिए।)",
  "t3.crane":"पूछिए: भुजा {r} m लंबी है। क्या सिरा कभी धुरी से {r} m से अधिक ऊँचा हो सकता है? (नहीं: sin θ कभी 1 से अधिक नहीं होता।)",
  "t3.buoy":"पूछिए: प्लव sin θ की तरह ऊपर-नीचे होता है। {th}° पर वह शांत पानी से {y} m पर है: वह ठीक शांत पानी के तल पर कब होगा?",
  "t4":"sin²θ + cos²θ = 1 को cos²θ से भाग दें: 1 + tan²θ = 1 ÷ cos²θ। यहाँ tan θ = {tan}। इन सर्वसमिकाओं से एक अनुपात से बाकी सब निकलते हैं।",
  "q1":"बोर्ड पर: θ = {th}° पर r = {r} m। {ly} (y) और {lx} (x) ज्ञात कीजिए, और जाँचिए कि sin²θ + cos²θ = 1।",
  "q2":"θ एक न्यून कोण है और sin θ = {a}/{h}। बिना कैलकुलेटर के cos θ और tan θ ज्ञात कीजिए।",
  "s2a":"sin²θ + cos²θ = 1 का प्रयोग करें, अतः cos²θ = 1 − sin²θ।",
  "q3":"θ एक न्यून कोण है और tan θ = {a}/{b}। 1 + tan²θ = 1 ÷ cos²θ से cos θ और sin θ ज्ञात कीजिए।",
  "q4":"एक जायंट व्हील की त्रिज्या {R} m है और उसकी धुरी ज़मीन से {H} m ऊपर है। एक सीट धुरी से होकर जाने वाली क्षैतिज रेखा से {th}° ऊपर है। सीट ज़मीन से कितनी ऊँचाई पर है?"
 },
 te:{
   "sw.ex_ferris":"పెద్ద రాట్నం సీటు ఇరుసు (కేంద్రం) నుంచి {R} m (మీటర్లు) దూరంలో, సమతల రేఖ నుంచి {th}° (డిగ్రీలు) తిరిగి ఉంది.","sw.ex_ramp":"{R} m (మీటర్లు) పొడవైన ఏటవాలు దారి నేల నుంచి {th}° (డిగ్రీలు) కోణంలో పైకి లేస్తుంది.","sw.ex_crane":"{R} m (మీటర్లు) పొడవైన క్రేన్ చేయి సమతలం నుంచి {th}° (డిగ్రీలు) పైకి లేపబడింది.","sw.ex_buoy":"అలపై ఊగే ఒక బోయా {R} m (మీటర్లు) వ్యాసార్ధం గల వృత్తంపై తిరిగే బిందువులా కదులుతుంది. ఇప్పుడు అది {th}° (డిగ్రీలు) వద్ద ఉంది.","sw.ex_other":"ఒక బిందువు కేంద్రం నుంచి {R} m దూరంలో, {th}° వద్ద ఉంది.","sw.recIdea":"<b>sin</b> (సైన్), <b>cos</b> (కొసైన్) వ్యాసార్ధం ప్రతి మీటరుకు బిందువు ఎంత పైకి, ఎంత అడ్డంగా ఉందో చెబుతాయి. వాటి <b>విలోమాలకు</b> (1 ÷ అవి) సొంత పేర్లు ఉన్నాయి: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin.","sw.recVals":"{th}° వద్ద: cos {qc} {c}, sin {qs} {s}. కాబట్టి sec = {sec}, csc = {csc}, cot = {cot}.","sw.flip":"విలోమం పెద్దది, చిన్నదాన్ని తారుమారు చేస్తుంది: చిన్న cos పెద్ద sec ఇస్తుంది. cos ఎప్పుడూ 1 కంటే పెద్దది కాదు కాబట్టి sec ఎప్పుడూ −1, 1 మధ్య ఉండదు.","sw.undSec":"ఇక్కడ cos = 0, 1 ÷ 0 అసాధ్యం, కాబట్టి sec <b>నిర్వచించబడదు</b>. గ్రాఫ్ అక్కడ చుక్కల గీతను చూపిస్తుంది (అనంతస్పర్శ రేఖ: వక్రం ఎప్పుడూ తాకని రేఖ).","sw.undCsc":"ఇక్కడ sin = 0, 1 ÷ 0 అసాధ్యం, కాబట్టి csc, cot <b>నిర్వచించబడదు</b>. గ్రాఫ్ అక్కడ చుక్కల గీతను చూపిస్తుంది (అనంతస్పర్శ రేఖ: వక్రం ఎప్పుడూ తాకని రేఖ).","sw.recTry":"ప్రయత్నించు: కోణాన్ని 90° కి దగ్గరగా జరుపు. sec చుక్కల గీత పక్కన పైకి దూసుకెళ్తుంది.","sw.idea":"<b>sin</b> (సైన్): వ్యాసార్ధం ప్రతి మీటరుకు బిందువు ఎంత <b>పైకి</b> ఉంది. <b>cos</b> (కొసైన్): ఎంత <b>అడ్డంగా</b>. వాటి వర్గాల మొత్తం ఎప్పుడూ సరిగ్గా 1.","sw.ua_ferris":"పైకి (ఇరుసు కంటే పైన): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. అడ్డంగా (ఇరుసు నుంచి పక్కకు): {R} × {c} {q3} {x} m.","sw.ua_ramp":"పైకి (ఎత్తు పెరుగుదల): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. అడ్డంగా (నేల వెంట): {R} × {c} {q3} {x} m.","sw.ua_crane":"పైకి (కొన ఎత్తు): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. అడ్డంగా (అందుబాటు దూరం): {R} × {c} {q3} {x} m.","sw.ua_buoy":"పైకి (నిశ్చల నీటి కంటే పైన): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. అడ్డంగా (పక్కకు): {R} × {c} {q3} {x} m.","sw.ua_other":"పైకి (పైకి): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. అడ్డంగా (అడ్డంగా): {R} × {c} {q3} {x} m.","sw.minus":"రుణ గుర్తు అంటే కింద లేదా ఎడమ వైపు.","sw.check":"సరిచూడు: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>. ఇది పైథాగరస్: పైకి² + అడ్డం² = వ్యాసార్ధం², వ్యాసార్ధం 1 గల వృత్తానికి తగ్గించినది.","sw.rampSafe":"నిజమైన చక్రాల కుర్చీ ఏటవాలు దారులు సురక్షితంగా ఉండటానికి మెల్లగా, సుమారు 5° లేదా తక్కువగా ఉంటాయి.","sw.try":"ప్రయత్నించు: కోణాన్ని పూర్తిగా తిప్పు. sin, cos మారతాయి, రుణాత్మకం కూడా అవుతాయి, కానీ వాటి వర్గాల మొత్తం ఇంకా 1.",
  "f.sec":"1/cos θ",
  "f.csc":"1/sin θ",
  "f.cot":"cos θ/sin θ",
  "f.id":"1 + tan²θ = 1/cos²θ",
  "rv.s1":"1 ÷ cos θ = 1 ÷ {c} = {sec}",
  "rv.s2":"1 ÷ sin θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cos θ ÷ sin θ = {cot}",
  "rv.a1":"1/cos θ = {sec}, 1/sin θ = {csc}, cos θ/sin θ = {cot}",
  "p.v":"దృశ్యం",
  "rv.und":"నిర్వచించబడదు",
  "rv.asy":"అనంతస్పర్శ రేఖ",
  "rv.zero":"cos θ = 0 → 1/cos θ కి అనంతస్పర్శ రేఖ",
  "rv.t1":"θ = {th}° వద్ద విలోమ ప్రమేయాలు: 1 ÷ cos θ = {sec}, 1 ÷ sin θ = {csc}, cos θ ÷ sin θ = {cot}. (వీటిని సెకెంట్, కోసెకెంట్, కోటాంజెంట్ అంటారు.)",
  "rv.t2":"cos θ = 0 అయ్యే చోట (90°, 270°) 1 ÷ cos θ కి, tan θ కి నిలువు అనంతస్పర్శ రేఖలు ఉంటాయి; sin θ = 0 అయ్యే చోట (0°, 180°, 360°) 1 ÷ sin θ కి, cos θ ÷ sin θ కి ఉంటాయి. గ్రాఫ్‌లపై చుక్కల గీతలు వాటిని చూపుతాయి.",
  "rv.t3":"cos θ = {c} చిన్నదైతే 1 ÷ cos θ పెద్దది: విలోమం పెద్దదాన్ని చిన్నదిగా, చిన్నదాన్ని పెద్దదిగా మారుస్తుంది. |cos θ| ≤ 1 కాబట్టి |1 ÷ cos θ| ≥ 1, అంటే ఈ ప్రమేయాలు −1, 1 మధ్య విలువలను ఎప్పుడూ తీసుకోవు.",
  "rv.t4":"1 ÷ cos θ గుర్తు cos θ గుర్తే; ఇది ప్రతి 360° కి పునరావృతమవుతుంది; cos θ ÷ sin θ, tan θ లాగే, ప్రతి 180° కి పునరావృతమవుతుంది. అడగండి: అక్షం పైన 1 ÷ cos θ అత్యల్ప బిందువు ఎక్కడ?",
  "rv.q1":"బోర్డుపై θ = {th}°, cos θ = {c}, sin θ = {s}. 1 ÷ cos θ, 1 ÷ sin θ, cos θ ÷ sin θ కనుగొనండి; ఏవి నిర్వచించబడవో చెప్పండి.",
  "rv.s4":"భాజక ప్రమేయం 0 అయ్యే చోట విలోమం నిర్వచించబడదు (గ్రాఫ్‌పై అనంతస్పర్శ రేఖ).",
  "rv.q2":"0° నుండి 360° మధ్య y = 1 ÷ cos θ, y = 1 ÷ sin θ, y = cos θ ÷ sin θ ల నిలువు అనంతస్పర్శ రేఖలు ఎక్కడ ఉన్నాయి? 1 ÷ cos θ ఏ విలువలను ఎప్పుడూ తీసుకోదు?",
  "rv.s5":"1 ÷ cos θ: cos θ = 0, 90° మరియు 270° వద్ద; మిగతా రెండూ sin θ తో భాగిస్తాయి, అది 0°, 180°, 360° వద్ద 0",
  "rv.s6":"|cos θ| ≤ 1, కాబట్టి |1 ÷ cos θ| ≥ 1",
  "rv.a2":"1/cos θ: 90°, 270°; 1/sin θ, cos θ/sin θ: 0°, 180°, 360°; 1/cos θ ఎప్పుడూ −1, 1 మధ్య ఉండదు",
  "ss1":"1 ÷ cos θ = {h}/{a}, 1 ÷ sin θ = {h}/{o}, 1 ÷ tan θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2} = 1 ÷ cos²θ",
  "g1":"θ = {th}° వద్ద ఏకక వృత్త సౌష్ఠవం: sin(180° − θ) = sin {a}° = {s} (y-అక్షంలో దర్పణం), sin(180° + θ) = sin {b}° = {ms} (అర్ధ భ్రమణం), cos(360° − θ) = cos {d}° = {c} (x-అక్షంలో దర్పణం). కాబట్టి sin బేసి ప్రమేయం, sin(−θ) = −sin θ; cos సరి ప్రమేయం, cos(−θ) = cos θ; రెండూ ప్రతి 360° కి పునరావృతమవుతాయి.","g2":"విలోమ ప్రమేయాలు: 1 ÷ cos θ = {sec}, 1 ÷ sin θ, 1 ÷ tan θ. sin²θ + cos²θ = 1 ను cos²θ తో భాగిస్తే 1 + tan²θ = 1 ÷ cos²θ: 1 + {t2} = {sec2}. cos θ = 0 అయ్యే చోట 1 ÷ cos θ కి అనంత స్పర్శరేఖలు.","qy":"ఏకక వృత్తం (సూచక కోణం, పాదం) తో {f} {a}° ఖచ్చిత విలువ కనుగొనండి.","sy1":"{a}° కి సూచక కోణం {r}°; {a}° పాదం {q} లో ఉంది","sy2":"ఏకక వృత్తం నుంచి పాదం {q} లో {f} గుర్తు (పాదాలు 1 నుంచి 4 లో వరుసగా అన్నీ, sin, tan, cos ధనాత్మకం)","qs":"అల్పకోణం θ కి tan θ = {o}/{a}. 1 ÷ cos θ, 1 ÷ sin θ, 1 ÷ tan θ కనుగొని 1 + tan²θ = 1 ÷ cos²θ అని సరిచూడండి.",
  "t7":"పూరక కోణాలు: sin θ = cos(90° − θ), cos θ = sin(90° − θ). లంబకోణ త్రిభుజంలో ఒక అల్పకోణానికి ఎదుటి భుజం మరొకదానికి ఆసన్న భుజం. ఇక్కడ sin {th}° = cos {c}° = {s}, cos {th}° = {k}.",
  "q7":"sin {x}° = {v} అయితే కాలిక్యులేటర్ లేకుండా cos {y}° కనుగొనండి. తర్వాత sin θ = cos {w}° అయ్యే అల్పకోణం θ కనుగొనండి.",
  "s7a":"లంబకోణ త్రిభుజంలో రెండు అల్పకోణాల మొత్తం 90°, కాబట్టి sin x = cos(90° − x).",
  "qd0":"ఒక అక్షంపై",
  "qd1":"మొదటి పాదం",
  "qd2":"రెండవ పాదం",
  "qd3":"మూడవ పాదం",
  "qd4":"నాల్గవ పాదం",
  "sg.p":"ధనాత్మకం",
  "sg.n":"ఋణాత్మకం",
  "sg.z":"సున్నా",
  "sg.u":"నిర్వచించబడలేదు",
  "t5":"θ = {th}° {q}లో ఉంది: sin θ {ss}, cos θ {cs}, tan θ {ts}. గుర్తు: పాదం 1లో మూడూ ధనాత్మకం, 2లో sin మాత్రమే, 3లో tan మాత్రమే, 4లో cos మాత్రమే.",
  "t5ax":"θ = {th}° అక్షంపై ఉంది: sin θ {ss}, cos θ {cs}, tan θ {ts}. అక్షాలు కాకుండా పాదమే గుర్తులను నిర్ణయిస్తుంది: 1లో అన్నీ ధనాత్మకం, 2లో sin మాత్రమే, 3లో tan మాత్రమే, 4లో cos మాత్రమే.",
  "t6":"ప్రదేశం, వ్యాప్తి: sin θ, cos θ ప్రతి కోణానికీ నిర్వచించబడతాయి, ఎప్పుడూ −1, 1 మధ్యనే ఉంటాయి. tan θ = sin θ ÷ cos θ, cos θ = 0 అయ్యే చోట (90°, 270°, …) నిర్వచించబడదు, ఏ వాస్తవ విలువనైనా తీసుకోగలదు. 1 ÷ sin θ, 1 ÷ cos θ ఎప్పుడూ −1, 1 మధ్య ఉండవు.",
  "q5":"sin x = {s}, x పాదం {Q}లో ఉంది. cos x, tan x కనుగొనండి.",
  "s5a":"పాదం {Q}లో cos x {cs}, tan x {ts}.",
  "q6":"{k} + {m} sin θ యొక్క కనిష్ఠ, గరిష్ఠ విలువలు కనుగొనండి. tan θ ఎక్కడ నిర్వచించబడదు?",
  "s6c":"tan θ = sin θ ÷ cos θ, cos θ = 0 అయ్యే చోట నిర్వచించబడదు: θ = 90°, 270°, …",
  "a6":"కనిష్ఠం {lo}, గరిష్ఠం {hi}; tan θ 90°, 270°, … వద్ద నిర్వచించబడదు",
  "name":"త్రికోణమితీయ సర్వసమీకరణాలు",
  "fsub":"వ్యాసార్ధం r ఉన్న వృత్తంపై కోణం θ వద్ద ఒక బిందువు: x = r cos θ, y = r sin θ, x² + y² = r²",
  "idea":"కోణం ఏదైనా, దాని sin, cos వర్గాల మొత్తం ఎప్పుడూ సరిగ్గా 1: ఇది ఏకాంక వృత్తంపై పైథాగరస్.",
  "p.th":"θ: కోణం","p.r":"వ్యాసార్ధం r",
  "ex.ferris":"🎡 జెయింట్ వీల్ సీటు","ex.ramp":"♿ వీల్‌చైర్ ర్యాంప్","ex.crane":"🏗️ టవర్ క్రేన్ చేయి","ex.buoy":"🌊 తరంగ గ్రాఫ్‌పై తేలే బోయ",
  "ferris.ly":"ఇరుసు నుండి ఎత్తు","ferris.lx":"ఇరుసు నుండి పక్క దూరం",
  "ramp.ly":"ఎత్తు","ramp.lx":"నేలపై దూరం",
  "crane.ly":"ఇరుసు నుండి కొన ఎత్తు","crane.lx":"అందుబాటు దూరం",
  "buoy.ly":"ప్రశాంత నీటి నుండి ఎత్తు","buoy.lx":"cos భాగం",
  "t1":"θ = {th}° వద్ద: sin θ = {s}, cos θ = {c}. వాటి వర్గాలు {s2} + {c2} మొత్తం సరిగ్గా 1.",
  "t2":"ఎందుకు: బిందువు కేంద్రం నుండి r = {r} m దూరంలో ఉంది, y = r sin θ = {y} m, x = r cos θ = {x} m. పైథాగరస్ ప్రకారం x² + y² = r²; r²తో భాగిస్తే sin²θ + cos²θ = 1.",
  "t3.ferris":"అడగండి: చక్రంపై సీటు ఇరుసు కంటే ఎక్కడ అత్యధిక ఎత్తులో ఉంటుంది? (90° వద్ద, sin θ = 1, cos θ = 0.) ఇప్పుడు అది ఇరుసు నుండి {y} m పైన ఉంది.",
  "t3.ramp":"అడగండి: ఎక్కువ వాలు ఉన్న ర్యాంప్ ఎక్కువ ఎత్తు ఎక్కుతుంది. sin θ పెరిగితే cos θ ఏమవుతుంది? (తగ్గుతుంది, ఎందుకంటే వర్గాల మొత్తం 1 గానే ఉండాలి.)",
  "t3.crane":"అడగండి: చేయి పొడవు {r} m. కొన ఎప్పుడైనా ఇరుసు నుండి {r} m కంటే ఎక్కువ ఎత్తుకు వెళ్తుందా? (లేదు: sin θ ఎప్పుడూ 1 దాటదు.)",
  "t3.buoy":"అడగండి: బోయ sin θ లాగా పైకి కిందకు కదులుతుంది. {th}° వద్ద అది ప్రశాంత నీటి నుండి {y} m: అది సరిగ్గా ప్రశాంత నీటి మట్టంలో ఎప్పుడు ఉంటుంది?",
  "t4":"sin²θ + cos²θ = 1 ని cos²θ తో భాగిస్తే 1 + tan²θ = 1 ÷ cos²θ. ఇక్కడ tan θ = {tan}. ఒక్క నిష్పత్తి తెలిస్తే మిగతావన్నీ ఈ సర్వసమీకరణాలతో వస్తాయి.",
  "q1":"బోర్డుపై: θ = {th}° వద్ద r = {r} m. {ly} (y), {lx} (x) కనుగొని, sin²θ + cos²θ = 1 అని సరిచూడండి.",
  "q2":"θ ఒక అల్పకోణం, sin θ = {a}/{h}. కాలిక్యులేటర్ లేకుండా cos θ, tan θ కనుగొనండి.",
  "s2a":"sin²θ + cos²θ = 1 వాడండి, కాబట్టి cos²θ = 1 − sin²θ.",
  "q3":"θ ఒక అల్పకోణం, tan θ = {a}/{b}. 1 + tan²θ = 1 ÷ cos²θ వాడి cos θ, sin θ కనుగొనండి.",
  "q4":"ఒక జెయింట్ వీల్ వ్యాసార్ధం {R} m, దాని ఇరుసు నేల నుండి {H} m ఎత్తులో ఉంది. ఒక సీటు ఇరుసు గుండా పోయే క్షితిజ సమాంతర రేఖకు {th}° పైన ఉంది. సీటు నేల నుండి ఎంత ఎత్తులో ఉంది?"
 },
 ta:{
   "sw.ex_ferris":"ராட்டின இருக்கை அச்சிலிருந்து (மையம்) {R} m (மீட்டர்) தொலைவில், கிடைக்கோட்டிலிருந்து {th}° (பாகை) சுழன்றுள்ளது.","sw.ex_ramp":"{R} m (மீட்டர்) நீளமுள்ள ஒரு சரிவுப் பாதை தரையிலிருந்து {th}° (பாகை) கோணத்தில் உயர்கிறது.","sw.ex_crane":"{R} m (மீட்டர்) நீளமுள்ள பாரந்தூக்கியின் கை கிடைமட்டத்திலிருந்து {th}° (பாகை) உயர்த்தப்பட்டுள்ளது.","sw.ex_buoy":"அலையில் ஆடும் ஒரு மிதவை {R} m (மீட்டர்) ஆரமுள்ள வட்டத்தில் சுற்றும் புள்ளி போல நகர்கிறது. இப்போது அது {th}° (பாகை) இல் உள்ளது.","sw.ex_other":"ஒரு புள்ளி மையத்திலிருந்து {R} m தொலைவில், {th}° இல் உள்ளது.","sw.recIdea":"<b>sin</b> (சைன்), <b>cos</b> (கோசைன்) ஆரத்தின் ஒவ்வொரு மீட்டருக்கும் புள்ளி எவ்வளவு மேலே, எவ்வளவு குறுக்கே உள்ளது என்று சொல்கின்றன. அவற்றின் <b>தலைகீழிகளுக்கு</b> (1 ÷ அவை) தனிப் பெயர்கள் உண்டு: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin.","sw.recVals":"{th}° இல்: cos {qc} {c}, sin {qs} {s}. எனவே sec = {sec}, csc = {csc}, cot = {cot}.","sw.flip":"தலைகீழாக்கல் பெரியதையும் சிறியதையும் மாற்றுகிறது: சிறிய cos பெரிய sec ஐத் தருகிறது. cos ஒருபோதும் 1 ஐ விடப் பெரியதில்லை என்பதால், sec ஒருபோதும் −1 க்கும் 1 க்கும் இடையே இருப்பதில்லை.","sw.undSec":"இங்கே cos = 0, 1 ÷ 0 சாத்தியமில்லை, எனவே sec <b>வரையறுக்கப்படவில்லை</b>. வரைபடம் அங்கே ஒரு புள்ளிக்கோட்டைக் காட்டுகிறது (தொலைத்தொடுகோடு: வளைவரை ஒருபோதும் தொடாத கோடு).","sw.undCsc":"இங்கே sin = 0, 1 ÷ 0 சாத்தியமில்லை, எனவே csc, cot <b>வரையறுக்கப்படவில்லை</b>. வரைபடம் அங்கே ஒரு புள்ளிக்கோட்டைக் காட்டுகிறது (தொலைத்தொடுகோடு: வளைவரை ஒருபோதும் தொடாத கோடு).","sw.recTry":"செய்து பார்: கோணத்தை 90° அருகே நகர்த்து. sec புள்ளிக்கோட்டின் அருகே மேலே பாய்கிறது.","sw.idea":"<b>sin</b> (சைன்): ஆரத்தின் ஒவ்வொரு மீட்டருக்கும் புள்ளி எவ்வளவு <b>மேலே</b> உள்ளது. <b>cos</b> (கோசைன்): எவ்வளவு <b>குறுக்கே</b>. அவற்றின் வர்க்கங்களின் கூட்டுத்தொகை எப்போதும் சரியாக 1.","sw.ua_ferris":"மேலே (அச்சுக்கு மேலே): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. குறுக்கே (அச்சிலிருந்து பக்கவாட்டில்): {R} × {c} {q3} {x} m.","sw.ua_ramp":"மேலே (உயர்வு): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. குறுக்கே (தரையின் வழியே): {R} × {c} {q3} {x} m.","sw.ua_crane":"மேலே (முனையின் உயரம்): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. குறுக்கே (எட்டும் தூரம்): {R} × {c} {q3} {x} m.","sw.ua_buoy":"மேலே (அமைதியான நீருக்கு மேலே): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. குறுக்கே (பக்கவாட்டில்): {R} × {c} {q3} {x} m.","sw.ua_other":"மேலே (மேலே): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. குறுக்கே (குறுக்கே): {R} × {c} {q3} {x} m.","sw.minus":"கழித்தல் குறி என்றால் கீழே அல்லது இடப்பக்கம்.","sw.check":"சரிபார்: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>. இது பித்தாகரஸ்: மேல்² + குறுக்கு² = ஆரம்², ஆரம் 1 உள்ள வட்டத்துக்குச் சுருக்கியது.","sw.rampSafe":"உண்மையான சக்கர நாற்காலிச் சரிவுகள் பாதுகாப்புக்காக மென்மையாக, சுமார் 5° அல்லது குறைவாக இருக்கும்.","sw.try":"செய்து பார்: கோணத்தை முழுவதும் சுற்று. sin, cos மாறுகின்றன, எதிர்மமாகவும் ஆகின்றன, ஆனால் அவற்றின் வர்க்கங்களின் கூட்டுத்தொகை இன்னும் 1.",
  "f.sec":"1/cos θ",
  "f.csc":"1/sin θ",
  "f.cot":"cos θ/sin θ",
  "f.id":"1 + tan²θ = 1/cos²θ",
  "rv.s1":"1 ÷ cos θ = 1 ÷ {c} = {sec}",
  "rv.s2":"1 ÷ sin θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cos θ ÷ sin θ = {cot}",
  "rv.a1":"1/cos θ = {sec}, 1/sin θ = {csc}, cos θ/sin θ = {cot}",
  "p.v":"காட்சி",
  "rv.und":"வரையறுக்கப்படவில்லை",
  "rv.asy":"தொலைத்தொடுகோடு",
  "rv.zero":"cos θ = 0 → 1/cos θ க்குத் தொலைத்தொடுகோடு",
  "rv.t1":"θ = {th}° இல் தலைகீழிச் சார்புகள்: 1 ÷ cos θ = {sec}, 1 ÷ sin θ = {csc}, cos θ ÷ sin θ = {cot}. (இவை சீகெண்ட், கோசீகெண்ட், கோடேன்ஜெண்ட் எனப்படும்.)",
  "rv.t2":"cos θ = 0 ஆகும் இடங்களில் (90°, 270°) 1 ÷ cos θ க்கும் tan θ க்கும் செங்குத்துத் தொலைத்தொடுகோடுகள் உண்டு; sin θ = 0 ஆகும் இடங்களில் (0°, 180°, 360°) 1 ÷ sin θ க்கும் cos θ ÷ sin θ க்கும் உண்டு. வரைபடங்களில் புள்ளிக் கோடுகள் அவற்றைக் காட்டுகின்றன.",
  "rv.t3":"cos θ = {c} சிறியதாக இருந்தால் 1 ÷ cos θ பெரியது: தலைகீழி பெரியதைச் சிறியதாகவும் சிறியதைப் பெரியதாகவும் மாற்றும். |cos θ| ≤ 1 என்பதால் |1 ÷ cos θ| ≥ 1; எனவே இவை −1 க்கும் 1 க்கும் இடையிலான மதிப்புகளை ஒருபோதும் எடுக்காது.",
  "rv.t4":"1 ÷ cos θ இன் குறி cos θ இன் குறியே; அது ஒவ்வொரு 360° க்கும் மீளும்; cos θ ÷ sin θ, tan θ போலவே, ஒவ்வொரு 180° க்கும் மீளும். கேளுங்கள்: அச்சுக்கு மேலே 1 ÷ cos θ இன் தாழ்ந்த புள்ளி எங்கே?",
  "rv.q1":"பலகையில் θ = {th}°, cos θ = {c}, sin θ = {s}. 1 ÷ cos θ, 1 ÷ sin θ, cos θ ÷ sin θ ஆகியவற்றைக் கண்டுபிடித்து, எவை வரையறுக்கப்படவில்லை எனக் கூறுக.",
  "rv.s4":"வகுக்கும் சார்பு 0 ஆகும் இடத்தில் தலைகீழி வரையறுக்கப்படாது (வரைபடத்தில் தொலைத்தொடுகோடு).",
  "rv.q2":"0° முதல் 360° வரை y = 1 ÷ cos θ, y = 1 ÷ sin θ, y = cos θ ÷ sin θ ஆகியவற்றின் செங்குத்துத் தொலைத்தொடுகோடுகள் எங்கே? 1 ÷ cos θ எந்த மதிப்புகளை ஒருபோதும் எடுக்காது?",
  "rv.s5":"1 ÷ cos θ: cos θ = 0, 90° மற்றும் 270° இல்; மற்ற இரண்டும் sin θ ஆல் வகுக்கின்றன, அது 0°, 180°, 360° இல் 0",
  "rv.s6":"|cos θ| ≤ 1, எனவே |1 ÷ cos θ| ≥ 1",
  "rv.a2":"1/cos θ: 90°, 270°; 1/sin θ, cos θ/sin θ: 0°, 180°, 360°; 1/cos θ ஒருபோதும் −1, 1 க்கு இடையில் இல்லை",
  "ss1":"1 ÷ cos θ = {h}/{a}, 1 ÷ sin θ = {h}/{o}, 1 ÷ tan θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2} = 1 ÷ cos²θ",
  "g1":"θ = {th}° இல் அலகு வட்டச் சமச்சீர்: sin(180° − θ) = sin {a}° = {s} (y-அச்சில் ஆடி), sin(180° + θ) = sin {b}° = {ms} (அரைச் சுற்று), cos(360° − θ) = cos {d}° = {c} (x-அச்சில் ஆடி). எனவே sin ஒற்றைச் சார்பு, sin(−θ) = −sin θ; cos இரட்டைச் சார்பு, cos(−θ) = cos θ; இரண்டும் ஒவ்வொரு 360° க்கும் மீள்கின்றன.","g2":"தலைகீழ்ச் சார்புகள்: 1 ÷ cos θ = {sec}, 1 ÷ sin θ, 1 ÷ tan θ. sin²θ + cos²θ = 1 ஐ cos²θ ஆல் வகுத்தால் 1 + tan²θ = 1 ÷ cos²θ: 1 + {t2} = {sec2}. cos θ = 0 ஆகும் இடங்களில் 1 ÷ cos θ க்கு அணுகுகோடுகள்.","qy":"அலகு வட்டத்தைக் (மேற்கோள் கோணம், கால்பகுதி) கொண்டு {f} {a}° இன் சரியான மதிப்பைக் காண்க.","sy1":"{a}° இன் மேற்கோள் கோணம் {r}°; {a}° கால்பகுதி {q} இல் உள்ளது","sy2":"அலகு வட்டத்திலிருந்து கால்பகுதி {q} இல் {f} இன் குறி (கால்பகுதிகள் 1 முதல் 4 வரை முறையே அனைத்தும், sin, tan, cos நேர்)","qs":"குறுங்கோணம் θ க்கு tan θ = {o}/{a}. 1 ÷ cos θ, 1 ÷ sin θ, 1 ÷ tan θ காண்க; 1 + tan²θ = 1 ÷ cos²θ எனச் சரிபார்க்கவும்.",
  "t7":"நிரப்புக் கோணங்கள்: sin θ = cos(90° − θ), cos θ = sin(90° − θ). செங்கோண முக்கோணத்தில் ஒரு குறுங்கோணத்தின் எதிர்ப்பக்கம் மற்றதன் அடுத்துள்ள பக்கம். இங்கே sin {th}° = cos {c}° = {s}, cos {th}° = {k}.",
  "q7":"sin {x}° = {v} எனில் கணிப்பான் இல்லாமல் cos {y}° காண்க. பிறகு sin θ = cos {w}° ஆகும் குறுங்கோணம் θ ஐக் காண்க.",
  "s7a":"செங்கோண முக்கோணத்தின் இரண்டு குறுங்கோணங்களின் கூடுதல் 90°, எனவே sin x = cos(90° − x).",
  "qd0":"ஓர் அச்சின் மேல்",
  "qd1":"முதல் கால்பகுதி",
  "qd2":"இரண்டாம் கால்பகுதி",
  "qd3":"மூன்றாம் கால்பகுதி",
  "qd4":"நான்காம் கால்பகுதி",
  "sg.p":"மிகை",
  "sg.n":"குறை",
  "sg.z":"பூஜ்யம்",
  "sg.u":"வரையறுக்கப்படவில்லை",
  "t5":"θ = {th}° {q}-இல் உள்ளது: sin θ {ss}, cos θ {cs}, tan θ {ts}. நினைவுக் குறிப்பு: கால்பகுதி 1-இல் மூன்றும் மிகை, 2-இல் sin மட்டும், 3-இல் tan மட்டும், 4-இல் cos மட்டும்.",
  "t5ax":"θ = {th}° ஓர் அச்சின் மேல் உள்ளது: sin θ {ss}, cos θ {cs}, tan θ {ts}. அச்சுகளுக்கு வெளியே கால்பகுதியே குறிகளைத் தீர்மானிக்கிறது: 1-இல் எல்லாம் மிகை, 2-இல் sin மட்டும், 3-இல் tan மட்டும், 4-இல் cos மட்டும்.",
  "t6":"சார்பகம், வீச்சகம்: sin θ, cos θ எல்லாக் கோணங்களுக்கும் வரையறுக்கப்பட்டவை, எப்போதும் −1, 1 இடையே இருக்கும். tan θ = sin θ ÷ cos θ, cos θ = 0 ஆகும் இடங்களில் (90°, 270°, …) வரையறுக்கப்படவில்லை, எந்த மெய் மதிப்பையும் எடுக்கும். 1 ÷ sin θ, 1 ÷ cos θ ஒருபோதும் −1, 1 இடையே இருக்காது.",
  "q5":"sin x = {s}, x கால்பகுதி {Q}-இல் உள்ளது. cos x, tan x காண்க.",
  "s5a":"கால்பகுதி {Q}-இல் cos x {cs}, tan x {ts}.",
  "q6":"{k} + {m} sin θ இன் மீச்சிறு, மீப்பெரு மதிப்புகளைக் காண்க. tan θ எங்கே வரையறுக்கப்படவில்லை?",
  "s6c":"tan θ = sin θ ÷ cos θ, cos θ = 0 ஆகும் இடங்களில் வரையறுக்கப்படவில்லை: θ = 90°, 270°, …",
  "a6":"மீச்சிறு {lo}, மீப்பெரு {hi}; tan θ 90°, 270°, … இல் வரையறுக்கப்படவில்லை",
  "name":"முக்கோணவியல் முற்றொருமைகள்",
  "fsub":"ஆரம் r உள்ள வட்டத்தில் θ கோணத்தில் ஒரு புள்ளி: x = r cos θ, y = r sin θ, x² + y² = r²",
  "idea":"கோணம் எதுவானாலும், அதன் sin, cos வர்க்கங்களின் கூடுதல் எப்போதும் சரியாக 1: இது அலகு வட்டத்தில் பித்தாகரஸ்.",
  "p.th":"θ: கோணம்","p.r":"ஆரம் r",
  "ex.ferris":"🎡 ராட்டினத்தின் இருக்கை","ex.ramp":"♿ சக்கர நாற்காலிச் சாய்தளம்","ex.crane":"🏗️ கோபுரக் கிரேனின் கை","ex.buoy":"🌊 அலை வரைபடத்தில் மிதவை",
  "ferris.ly":"அச்சிலிருந்து உயரம்","ferris.lx":"அச்சிலிருந்து பக்கத் தூரம்",
  "ramp.ly":"உயரம்","ramp.lx":"தரையில் நீளம்",
  "crane.ly":"சுழல்மையத்திலிருந்து முனை உயரம்","crane.lx":"எட்டும் தூரம்",
  "buoy.ly":"அமைதியான நீரிலிருந்து உயரம்","buoy.lx":"cos பகுதி",
  "t1":"θ = {th}°-இல்: sin θ = {s}, cos θ = {c}. அவற்றின் வர்க்கங்கள் {s2} + {c2} கூடுதல் சரியாக 1.",
  "t2":"ஏன்: புள்ளி மையத்திலிருந்து r = {r} m தொலைவில் உள்ளது; y = r sin θ = {y} m, x = r cos θ = {x} m. பித்தாகரஸ்படி x² + y² = r²; r²-ஆல் வகுத்தால் sin²θ + cos²θ = 1.",
  "t3.ferris":"கேளுங்கள்: சக்கரத்தில் இருக்கை அச்சைவிட எங்கு மிக உயரத்தில் இருக்கும்? (90°-இல், sin θ = 1, cos θ = 0.) இப்போது அது அச்சிலிருந்து {y} m மேலே உள்ளது.",
  "t3.ramp":"கேளுங்கள்: அதிகச் சாய்வுள்ள சாய்தளம் அதிகம் உயரும். sin θ கூடினால் cos θ என்னவாகும்? (குறையும், ஏனெனில் வர்க்கங்களின் கூடுதல் 1 ஆகவே இருக்க வேண்டும்.)",
  "t3.crane":"கேளுங்கள்: கையின் நீளம் {r} m. முனை எப்போதாவது சுழல்மையத்திலிருந்து {r} m-க்கு மேல் உயர முடியுமா? (முடியாது: sin θ ஒருபோதும் 1-ஐத் தாண்டாது.)",
  "t3.buoy":"கேளுங்கள்: மிதவை sin θ போல மேலும் கீழும் அசைகிறது. {th}°-இல் அது அமைதியான நீரிலிருந்து {y} m: அது எப்போது சரியாக அமைதியான நீர் மட்டத்தில் இருக்கும்?",
  "t4":"sin²θ + cos²θ = 1-ஐ cos²θ-ஆல் வகுத்தால் 1 + tan²θ = 1 ÷ cos²θ. இங்கே tan θ = {tan}. ஒரே ஒரு விகிதம் தெரிந்தால் மற்ற அனைத்தையும் இந்த முற்றொருமைகள் தரும்.",
  "q1":"பலகையில்: θ = {th}°-இல் r = {r} m. {ly} (y), {lx} (x) காண்க; sin²θ + cos²θ = 1 எனச் சரிபார்க்க.",
  "q2":"θ ஒரு குறுங்கோணம், sin θ = {a}/{h}. கணிப்பான் இல்லாமல் cos θ, tan θ காண்க.",
  "s2a":"sin²θ + cos²θ = 1 பயன்படுத்துக; எனவே cos²θ = 1 − sin²θ.",
  "q3":"θ ஒரு குறுங்கோணம், tan θ = {a}/{b}. 1 + tan²θ = 1 ÷ cos²θ பயன்படுத்தி cos θ, sin θ காண்க.",
  "q4":"ஒரு ராட்டினத்தின் ஆரம் {R} m; அதன் அச்சு தரையிலிருந்து {H} m உயரத்தில் உள்ளது. ஓர் இருக்கை அச்சின் வழியே செல்லும் கிடைமட்டக் கோட்டிலிருந்து {th}° மேலே உள்ளது. இருக்கை தரையிலிருந்து எவ்வளவு உயரத்தில் உள்ளது?"
 },
 kn:{
   "sw.ex_ferris":"ದೊಡ್ಡ ತೊಟ್ಟಿಲಿನ ಆಸನ ಅಚ್ಚಿನಿಂದ (ಕೇಂದ್ರ) {R} m (ಮೀಟರ್) ದೂರದಲ್ಲಿದೆ, ಸಮತಲ ರೇಖೆಯಿಂದ {th}° (ಡಿಗ್ರಿ) ತಿರುಗಿದೆ.","sw.ex_ramp":"{R} m (ಮೀಟರ್) ಉದ್ದದ ಇಳಿಜಾರು ದಾರಿ ನೆಲದಿಂದ {th}° (ಡಿಗ್ರಿ) ಕೋನದಲ್ಲಿ ಏರುತ್ತದೆ.","sw.ex_crane":"{R} m (ಮೀಟರ್) ಉದ್ದದ ಕ್ರೇನ್ ತೋಳು ಸಮತಲದಿಂದ {th}° (ಡಿಗ್ರಿ) ಮೇಲೆತ್ತಲ್ಪಟ್ಟಿದೆ.","sw.ex_buoy":"ಅಲೆಯ ಮೇಲೆ ತೂಗುವ ಒಂದು ಬೋಯ {R} m (ಮೀಟರ್) ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಸುತ್ತುವ ಬಿಂದುವಿನಂತೆ ಚಲಿಸುತ್ತದೆ. ಈಗ ಅದು {th}° (ಡಿಗ್ರಿ) ಯಲ್ಲಿದೆ.","sw.ex_other":"ಒಂದು ಬಿಂದು ಕೇಂದ್ರದಿಂದ {R} m ದೂರದಲ್ಲಿ, {th}° ಯಲ್ಲಿದೆ.","sw.recIdea":"<b>sin</b> (ಸೈನ್) ಮತ್ತು <b>cos</b> (ಕೊಸೈನ್) ತ್ರಿಜ್ಯದ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ ಬಿಂದು ಎಷ್ಟು ಮೇಲೆ, ಎಷ್ಟು ಅಡ್ಡ ಇದೆ ಎಂದು ಹೇಳುತ್ತವೆ. ಅವುಗಳ <b>ವ್ಯುತ್ಕ್ರಮಗಳಿಗೆ</b> (1 ÷ ಅವು) ತಮ್ಮದೇ ಹೆಸರುಗಳಿವೆ: sec = 1 ÷ cos, csc = 1 ÷ sin, cot = cos ÷ sin.","sw.recVals":"{th}° ಯಲ್ಲಿ: cos {qc} {c} ಮತ್ತು sin {qs} {s}. ಆದ್ದರಿಂದ sec = {sec}, csc = {csc} ಮತ್ತು cot = {cot}.","sw.flip":"ವ್ಯುತ್ಕ್ರಮ ದೊಡ್ಡದು-ಚಿಕ್ಕದನ್ನು ಅದಲುಬದಲು ಮಾಡುತ್ತದೆ: ಚಿಕ್ಕ cos ದೊಡ್ಡ sec ಕೊಡುತ್ತದೆ. cos ಎಂದಿಗೂ 1 ಕ್ಕಿಂತ ದೊಡ್ಡದಲ್ಲವಾದ್ದರಿಂದ sec ಎಂದಿಗೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುವುದಿಲ್ಲ.","sw.undSec":"ಇಲ್ಲಿ cos = 0, ಮತ್ತು 1 ÷ 0 ಅಸಾಧ್ಯ, ಆದ್ದರಿಂದ sec <b>ಅನಿರ್ದಿಷ್ಟ</b>. ನಕ್ಷೆ ಅಲ್ಲಿ ಚುಕ್ಕೆ ರೇಖೆ ತೋರಿಸುತ್ತದೆ (ಅನಂತಸ್ಪರ್ಶಿ: ವಕ್ರ ಎಂದಿಗೂ ಮುಟ್ಟದ ರೇಖೆ).","sw.undCsc":"ಇಲ್ಲಿ sin = 0, ಮತ್ತು 1 ÷ 0 ಅಸಾಧ್ಯ, ಆದ್ದರಿಂದ csc ಮತ್ತು cot <b>ಅನಿರ್ದಿಷ್ಟ</b>. ನಕ್ಷೆ ಅಲ್ಲಿ ಚುಕ್ಕೆ ರೇಖೆ ತೋರಿಸುತ್ತದೆ (ಅನಂತಸ್ಪರ್ಶಿ: ವಕ್ರ ಎಂದಿಗೂ ಮುಟ್ಟದ ರೇಖೆ).","sw.recTry":"ಮಾಡಿ ನೋಡು: ಕೋನವನ್ನು 90° ಹತ್ತಿರ ಸರಿಸು. sec ಚುಕ್ಕೆ ರೇಖೆಯ ಪಕ್ಕ ಮೇಲಕ್ಕೆ ಚಿಮ್ಮುತ್ತದೆ.","sw.idea":"<b>sin</b> (ಸೈನ್): ತ್ರಿಜ್ಯದ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ ಬಿಂದು ಎಷ್ಟು <b>ಮೇಲೆ</b> ಇದೆ. <b>cos</b> (ಕೊಸೈನ್): ಎಷ್ಟು <b>ಅಡ್ಡ</b>. ಅವುಗಳ ವರ್ಗಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ ನಿಖರವಾಗಿ 1.","sw.ua_ferris":"ಮೇಲೆ (ಅಚ್ಚಿನ ಮೇಲೆ): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. ಅಡ್ಡ (ಅಚ್ಚಿನಿಂದ ಪಕ್ಕಕ್ಕೆ): {R} × {c} {q3} {x} m.","sw.ua_ramp":"ಮೇಲೆ (ಏರಿಕೆ): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. ಅಡ್ಡ (ನೆಲದ ಉದ್ದಕ್ಕೂ): {R} × {c} {q3} {x} m.","sw.ua_crane":"ಮೇಲೆ (ತುದಿಯ ಎತ್ತರ): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. ಅಡ್ಡ (ತಲುಪುವ ದೂರ): {R} × {c} {q3} {x} m.","sw.ua_buoy":"ಮೇಲೆ (ಶಾಂತ ನೀರಿನ ಮೇಲೆ): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. ಅಡ್ಡ (ಪಕ್ಕಕ್ಕೆ): {R} × {c} {q3} {x} m.","sw.ua_other":"ಮೇಲೆ (ಮೇಲೆ): {R} × sin {th}° {q1} {R} × {s} {q2} <b>{y} m</b>. ಅಡ್ಡ (ಅಡ್ಡ): {R} × {c} {q3} {x} m.","sw.minus":"ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಕೆಳಗೆ ಅಥವಾ ಎಡಕ್ಕೆ.","sw.check":"ಪರಿಶೀಲಿಸು: {a} × {a} + {b} × {b} {q} {s2} + {c2} {eq} <b>1</b>. ಇದು ಪೈಥಾಗೊರಸ್: ಮೇಲೆ² + ಅಡ್ಡ² = ತ್ರಿಜ್ಯ², ತ್ರಿಜ್ಯ 1 ರ ವೃತ್ತಕ್ಕೆ ಕುಗ್ಗಿಸಿದ್ದು.","sw.rampSafe":"ನಿಜವಾದ ಗಾಲಿಕುರ್ಚಿ ಇಳಿಜಾರುಗಳು ಸುರಕ್ಷತೆಗಾಗಿ ಸೌಮ್ಯವಾಗಿ, ಸುಮಾರು 5° ಅಥವಾ ಕಡಿಮೆ ಇರುತ್ತವೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಕೋನವನ್ನು ಪೂರ್ತಿ ಸುತ್ತಿಸು. sin ಮತ್ತು cos ಬದಲಾಗುತ್ತವೆ, ಋಣವೂ ಆಗುತ್ತವೆ, ಆದರೆ ಅವುಗಳ ವರ್ಗಗಳ ಮೊತ್ತ ಇನ್ನೂ 1.",
  "f.sec":"1/cos θ",
  "f.csc":"1/sin θ",
  "f.cot":"cos θ/sin θ",
  "f.id":"1 + tan²θ = 1/cos²θ",
  "rv.s1":"1 ÷ cos θ = 1 ÷ {c} = {sec}",
  "rv.s2":"1 ÷ sin θ = 1 ÷ {s} = {csc}",
  "rv.s3":"cos θ ÷ sin θ = {cot}",
  "rv.a1":"1/cos θ = {sec}, 1/sin θ = {csc}, cos θ/sin θ = {cot}",
  "p.v":"ದೃಶ್ಯ",
  "rv.und":"ಅನಿರ್ದಿಷ್ಟ",
  "rv.asy":"ಅನಂತಸ್ಪರ್ಶಿ",
  "rv.zero":"cos θ = 0 → 1/cos θ ಗೆ ಅನಂತಸ್ಪರ್ಶಿ ರೇಖೆ",
  "rv.t1":"θ = {th}° ನಲ್ಲಿ ವ್ಯುತ್ಕ್ರಮ ಫಲನಗಳು: 1 ÷ cos θ = {sec}, 1 ÷ sin θ = {csc}, cos θ ÷ sin θ = {cot}. (ಇವುಗಳನ್ನು ಸೀಕೆಂಟ್, ಕೊಸೀಕೆಂಟ್, ಕೊಟ್ಯಾಂಜೆಂಟ್ ಎನ್ನುತ್ತಾರೆ.)",
  "rv.t2":"cos θ = 0 ಆಗುವಲ್ಲಿ (90°, 270°) 1 ÷ cos θ ಮತ್ತು tan θ ಗೆ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ ರೇಖೆಗಳಿವೆ; sin θ = 0 ಆಗುವಲ್ಲಿ (0°, 180°, 360°) 1 ÷ sin θ ಮತ್ತು cos θ ÷ sin θ ಗೆ ಇವೆ. ನಕ್ಷೆಗಳ ಮೇಲಿನ ಚುಕ್ಕೆ ಗೆರೆಗಳು ಅವುಗಳನ್ನು ತೋರಿಸುತ್ತವೆ.",
  "rv.t3":"cos θ = {c} ಚಿಕ್ಕದಾದರೆ 1 ÷ cos θ ದೊಡ್ಡದು: ವ್ಯುತ್ಕ್ರಮವು ದೊಡ್ಡದನ್ನು ಚಿಕ್ಕದಾಗಿ, ಚಿಕ್ಕದನ್ನು ದೊಡ್ಡದಾಗಿ ಮಾಡುತ್ತದೆ. |cos θ| ≤ 1 ಆದ್ದರಿಂದ |1 ÷ cos θ| ≥ 1; ಅಂದರೆ ಇವು −1 ಮತ್ತು 1 ರ ನಡುವಿನ ಬೆಲೆಗಳನ್ನು ಎಂದಿಗೂ ಪಡೆಯುವುದಿಲ್ಲ.",
  "rv.t4":"1 ÷ cos θ ದ ಚಿಹ್ನೆ cos θ ದ ಚಿಹ್ನೆಯೇ; ಅದು ಪ್ರತಿ 360° ಗೆ ಪುನರಾವರ್ತನೆಯಾಗುತ್ತದೆ; cos θ ÷ sin θ, tan θ ನಂತೆ, ಪ್ರತಿ 180° ಗೆ ಪುನರಾವರ್ತನೆಯಾಗುತ್ತದೆ. ಕೇಳಿ: ಅಕ್ಷದ ಮೇಲೆ 1 ÷ cos θ ದ ಅತಿ ಕೆಳಗಿನ ಬಿಂದು ಎಲ್ಲಿದೆ?",
  "rv.q1":"ಫಲಕದಲ್ಲಿ θ = {th}°, cos θ = {c}, sin θ = {s}. 1 ÷ cos θ, 1 ÷ sin θ ಮತ್ತು cos θ ÷ sin θ ಕಂಡುಹಿಡಿಯಿರಿ; ಯಾವುವು ಅನಿರ್ದಿಷ್ಟ ಎಂದು ಹೇಳಿ.",
  "rv.s4":"ಭಾಜಕ ಫಲನ 0 ಆಗುವಲ್ಲಿ ವ್ಯುತ್ಕ್ರಮ ಅನಿರ್ದಿಷ್ಟ (ನಕ್ಷೆಯಲ್ಲಿ ಅನಂತಸ್ಪರ್ಶಿ ರೇಖೆ).",
  "rv.q2":"0° ಮತ್ತು 360° ನಡುವೆ y = 1 ÷ cos θ, y = 1 ÷ sin θ ಮತ್ತು y = cos θ ÷ sin θ ಗಳ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ ರೇಖೆಗಳು ಎಲ್ಲಿವೆ? 1 ÷ cos θ ಯಾವ ಬೆಲೆಗಳನ್ನು ಎಂದಿಗೂ ಪಡೆಯುವುದಿಲ್ಲ?",
  "rv.s5":"1 ÷ cos θ: cos θ = 0, 90° ಮತ್ತು 270° ನಲ್ಲಿ; ಉಳಿದ ಎರಡೂ sin θ ಯಿಂದ ಭಾಗಿಸುತ್ತವೆ, ಅದು 0°, 180°, 360° ನಲ್ಲಿ 0",
  "rv.s6":"|cos θ| ≤ 1, ಆದ್ದರಿಂದ |1 ÷ cos θ| ≥ 1",
  "rv.a2":"1/cos θ: 90°, 270°; 1/sin θ, cos θ/sin θ: 0°, 180°, 360°; 1/cos θ ಎಂದಿಗೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇಲ್ಲ",
  "ss1":"1 ÷ cos θ = {h}/{a}, 1 ÷ sin θ = {h}/{o}, 1 ÷ tan θ = {a}/{o}","ss2":"1 + tan²θ = 1 + {o2}/{a2} = {h2}/{a2} = 1 ÷ cos²θ",
  "g1":"θ = {th}° ನಲ್ಲಿ ಏಕಮಾನ ವೃತ್ತದ ಸಮಮಿತಿ: sin(180° − θ) = sin {a}° = {s} (y-ಅಕ್ಷದಲ್ಲಿ ಕನ್ನಡಿ), sin(180° + θ) = sin {b}° = {ms} (ಅರ್ಧ ಸುತ್ತು), cos(360° − θ) = cos {d}° = {c} (x-ಅಕ್ಷದಲ್ಲಿ ಕನ್ನಡಿ). ಆದ್ದರಿಂದ sin ಬೆಸ ಉತ್ಪನ್ನ, sin(−θ) = −sin θ; cos ಸಮ ಉತ್ಪನ್ನ, cos(−θ) = cos θ; ಎರಡೂ ಪ್ರತಿ 360° ಗೆ ಪುನರಾವರ್ತಿಸುತ್ತವೆ.","g2":"ವ್ಯುತ್ಕ್ರಮ ಉತ್ಪನ್ನಗಳು: 1 ÷ cos θ = {sec}, 1 ÷ sin θ, 1 ÷ tan θ. sin²θ + cos²θ = 1 ಅನ್ನು cos²θ ಯಿಂದ ಭಾಗಿಸಿದರೆ 1 + tan²θ = 1 ÷ cos²θ: 1 + {t2} = {sec2}. cos θ = 0 ಆಗುವಲ್ಲಿ 1 ÷ cos θ ಗೆ ಅನಂತಸ್ಪರ್ಶಿಗಳು.","qy":"ಏಕಮಾನ ವೃತ್ತದಿಂದ (ಉಲ್ಲೇಖ ಕೋನ ಮತ್ತು ಚತುರ್ಥಕ) {f} {a}° ನ ನಿಖರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","sy1":"{a}° ನ ಉಲ್ಲೇಖ ಕೋನ {r}°; {a}° ಚತುರ್ಥಕ {q} ರಲ್ಲಿದೆ","sy2":"ಏಕಮಾನ ವೃತ್ತದಿಂದ ಚತುರ್ಥಕ {q} ರಲ್ಲಿ {f} ನ ಚಿಹ್ನೆ (ಚತುರ್ಥಕ 1 ರಿಂದ 4 ರಲ್ಲಿ ಕ್ರಮವಾಗಿ ಎಲ್ಲವೂ, sin, tan, cos ಧನಾತ್ಮಕ)","qs":"ಲಘುಕೋನ θ ಗೆ tan θ = {o}/{a}. 1 ÷ cos θ, 1 ÷ sin θ, 1 ÷ tan θ ಕಂಡುಹಿಡಿದು 1 + tan²θ = 1 ÷ cos²θ ಎಂದು ಪರೀಕ್ಷಿಸಿ.",
  "t7":"ಪೂರಕ ಕೋನಗಳು: sin θ = cos(90° − θ) ಮತ್ತು cos θ = sin(90° − θ). ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ ಒಂದು ಲಘುಕೋನದ ಅಭಿಮುಖ ಬಾಹು ಇನ್ನೊಂದರ ಪಾರ್ಶ್ವ ಬಾಹು. ಇಲ್ಲಿ sin {th}° = cos {c}° = {s}, cos {th}° = {k}.",
  "q7":"sin {x}° = {v} ಆದರೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ cos {y}° ಕಂಡುಹಿಡಿಯಿರಿ. ನಂತರ sin θ = cos {w}° ಆಗುವ ಲಘುಕೋನ θ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7a":"ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಎರಡು ಲಘುಕೋನಗಳ ಮೊತ್ತ 90°, ಆದ್ದರಿಂದ sin x = cos(90° − x).",
  "qd0":"ಒಂದು ಅಕ್ಷದ ಮೇಲೆ",
  "qd1":"ಮೊದಲ ಚತುರ್ಥಕ",
  "qd2":"ಎರಡನೇ ಚತುರ್ಥಕ",
  "qd3":"ಮೂರನೇ ಚತುರ್ಥಕ",
  "qd4":"ನಾಲ್ಕನೇ ಚತುರ್ಥಕ",
  "sg.p":"ಧನಾತ್ಮಕ",
  "sg.n":"ಋಣಾತ್ಮಕ",
  "sg.z":"ಸೊನ್ನೆ",
  "sg.u":"ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ",
  "t5":"θ = {th}° {q}ದಲ್ಲಿದೆ: sin θ {ss}, cos θ {cs}, tan θ {ts}. ನೆನಪಿನ ಸೂತ್ರ: ಚತುರ್ಥಕ 1 ರಲ್ಲಿ ಮೂರೂ ಧನಾತ್ಮಕ, 2 ರಲ್ಲಿ sin ಮಾತ್ರ, 3 ರಲ್ಲಿ tan ಮಾತ್ರ, 4 ರಲ್ಲಿ cos ಮಾತ್ರ.",
  "t5ax":"θ = {th}° ಅಕ್ಷದ ಮೇಲಿದೆ: sin θ {ss}, cos θ {cs}, tan θ {ts}. ಅಕ್ಷಗಳ ಹೊರಗೆ ಚತುರ್ಥಕವೇ ಚಿಹ್ನೆಗಳನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: 1 ರಲ್ಲಿ ಎಲ್ಲವೂ ಧನಾತ್ಮಕ, 2 ರಲ್ಲಿ sin ಮಾತ್ರ, 3 ರಲ್ಲಿ tan ಮಾತ್ರ, 4 ರಲ್ಲಿ cos ಮಾತ್ರ.",
  "t6":"ಪ್ರದೇಶ ಮತ್ತು ವ್ಯಾಪ್ತಿ: sin θ ಮತ್ತು cos θ ಪ್ರತಿಯೊಂದು ಕೋನಕ್ಕೂ ವ್ಯಾಖ್ಯಾನಗೊಂಡಿವೆ, ಯಾವಾಗಲೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುತ್ತವೆ. tan θ = sin θ ÷ cos θ, cos θ = 0 ಆಗುವಲ್ಲಿ (90°, 270°, …) ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ, ಯಾವುದೇ ವಾಸ್ತವ ಬೆಲೆ ಪಡೆಯಬಹುದು. 1 ÷ sin θ ಮತ್ತು 1 ÷ cos θ ಎಂದಿಗೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುವುದಿಲ್ಲ.",
  "q5":"sin x = {s} ಮತ್ತು x ಚತುರ್ಥಕ {Q} ರಲ್ಲಿದೆ. cos x ಮತ್ತು tan x ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಚತುರ್ಥಕ {Q} ರಲ್ಲಿ cos x {cs}, tan x {ts}.",
  "q6":"{k} + {m} sin θ ನ ಕನಿಷ್ಠ ಮತ್ತು ಗರಿಷ್ಠ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ. tan θ ಎಲ್ಲಿ ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ?",
  "s6c":"tan θ = sin θ ÷ cos θ, cos θ = 0 ಆಗುವಲ್ಲಿ ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ: θ = 90°, 270°, …",
  "a6":"ಕನಿಷ್ಠ {lo}, ಗರಿಷ್ಠ {hi}; tan θ 90°, 270°, … ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ",
  "name":"ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣಗಳು",
  "fsub":"ತ್ರಿಜ್ಯ r ಇರುವ ವೃತ್ತದ ಮೇಲೆ θ ಕೋನದಲ್ಲಿ ಒಂದು ಬಿಂದು: x = r cos θ, y = r sin θ, x² + y² = r²",
  "idea":"ಕೋನ ಯಾವುದೇ ಇರಲಿ, ಅದರ sin ಮತ್ತು cos ವರ್ಗಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ ಸರಿಯಾಗಿ 1: ಇದು ಏಕಮಾನ ವೃತ್ತದ ಮೇಲಿನ ಪೈಥಾಗೊರಸ್.",
  "p.th":"θ: ಕೋನ","p.r":"ತ್ರಿಜ್ಯ r",
  "ex.ferris":"🎡 ಜೈಂಟ್ ವೀಲ್ ಆಸನ","ex.ramp":"♿ ಗಾಲಿಕುರ್ಚಿ ಇಳಿಜಾರು","ex.crane":"🏗️ ಗೋಪುರ ಕ್ರೇನ್ ತೋಳು","ex.buoy":"🌊 ಅಲೆ ನಕ್ಷೆಯ ಮೇಲೆ ತೇಲುಬುರುಡೆ",
  "ferris.ly":"ಅಚ್ಚಿನಿಂದ ಎತ್ತರ","ferris.lx":"ಅಚ್ಚಿನಿಂದ ಪಕ್ಕದ ದೂರ",
  "ramp.ly":"ಏರಿಕೆ","ramp.lx":"ನೆಲದ ಮೇಲಿನ ದೂರ",
  "crane.ly":"ತಿರುಗುಬಿಂದುವಿನಿಂದ ತುದಿಯ ಎತ್ತರ","crane.lx":"ತಲುಪುವ ದೂರ",
  "buoy.ly":"ಶಾಂತ ನೀರಿನಿಂದ ಎತ್ತರ","buoy.lx":"cos ಭಾಗ",
  "t1":"θ = {th}° ನಲ್ಲಿ: sin θ = {s}, cos θ = {c}. ಅವುಗಳ ವರ್ಗಗಳು {s2} + {c2} ಮೊತ್ತ ಸರಿಯಾಗಿ 1.",
  "t2":"ಏಕೆ: ಬಿಂದು ಕೇಂದ್ರದಿಂದ r = {r} m ದೂರದಲ್ಲಿದೆ; y = r sin θ = {y} m, x = r cos θ = {x} m. ಪೈಥಾಗೊರಸ್ ಪ್ರಕಾರ x² + y² = r²; r² ನಿಂದ ಭಾಗಿಸಿದರೆ sin²θ + cos²θ = 1.",
  "t3.ferris":"ಕೇಳಿ: ಚಕ್ರದಲ್ಲಿ ಆಸನ ಅಚ್ಚಿಗಿಂತ ಅತಿ ಹೆಚ್ಚು ಎತ್ತರದಲ್ಲಿ ಎಲ್ಲಿರುತ್ತದೆ? (90° ನಲ್ಲಿ, sin θ = 1, cos θ = 0.) ಈಗ ಅದು ಅಚ್ಚಿನಿಂದ {y} m ಮೇಲಿದೆ.",
  "t3.ramp":"ಕೇಳಿ: ಹೆಚ್ಚು ಕಡಿದಾದ ಇಳಿಜಾರು ಹೆಚ್ಚು ಏರುತ್ತದೆ. sin θ ಹೆಚ್ಚಿದರೆ cos θ ಏನಾಗುತ್ತದೆ? (ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ವರ್ಗಗಳ ಮೊತ್ತ 1 ಆಗಿಯೇ ಇರಬೇಕು.)",
  "t3.crane":"ಕೇಳಿ: ತೋಳಿನ ಉದ್ದ {r} m. ತುದಿ ಎಂದಾದರೂ ತಿರುಗುಬಿಂದುವಿನಿಂದ {r} m ಗಿಂತ ಹೆಚ್ಚು ಎತ್ತರಕ್ಕೆ ಹೋಗಬಹುದೇ? (ಇಲ್ಲ: sin θ ಎಂದಿಗೂ 1 ಮೀರುವುದಿಲ್ಲ.)",
  "t3.buoy":"ಕೇಳಿ: ತೇಲುಬುರುಡೆ sin θ ನಂತೆ ಮೇಲೆ ಕೆಳಗೆ ಹೋಗುತ್ತದೆ. {th}° ನಲ್ಲಿ ಅದು ಶಾಂತ ನೀರಿನಿಂದ {y} m: ಅದು ಸರಿಯಾಗಿ ಶಾಂತ ನೀರಿನ ಮಟ್ಟದಲ್ಲಿ ಯಾವಾಗ ಇರುತ್ತದೆ?",
  "t4":"sin²θ + cos²θ = 1 ಅನ್ನು cos²θ ನಿಂದ ಭಾಗಿಸಿದರೆ 1 + tan²θ = 1 ÷ cos²θ. ಇಲ್ಲಿ tan θ = {tan}. ಒಂದೇ ಅನುಪಾತ ತಿಳಿದರೆ ಉಳಿದವೆಲ್ಲ ಈ ನಿತ್ಯಸಮೀಕರಣಗಳಿಂದ ಸಿಗುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: θ = {th}° ನಲ್ಲಿ r = {r} m. {ly} (y) ಮತ್ತು {lx} (x) ಕಂಡುಹಿಡಿದು, sin²θ + cos²θ = 1 ಎಂದು ಪರಿಶೀಲಿಸಿ.",
  "q2":"θ ಒಂದು ಲಘುಕೋನ, sin θ = {a}/{h}. ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ cos θ ಮತ್ತು tan θ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"sin²θ + cos²θ = 1 ಬಳಸಿ; ಆದ್ದರಿಂದ cos²θ = 1 − sin²θ.",
  "q3":"θ ಒಂದು ಲಘುಕೋನ, tan θ = {a}/{b}. 1 + tan²θ = 1 ÷ cos²θ ಬಳಸಿ cos θ ಮತ್ತು sin θ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಜೈಂಟ್ ವೀಲ್‌ನ ತ್ರಿಜ್ಯ {R} m, ಅದರ ಅಚ್ಚು ನೆಲದಿಂದ {H} m ಎತ್ತರದಲ್ಲಿದೆ. ಒಂದು ಆಸನ ಅಚ್ಚಿನ ಮೂಲಕ ಹಾದುಹೋಗುವ ಸಮತಲ ರೇಖೆಯಿಂದ {th}° ಮೇಲಿದೆ. ಆಸನ ನೆಲದಿಂದ ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿದೆ?"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, tid = route-boost words
kw:{
  en:{rcw:["cosecant", "cotangent", "reciprocal trig", "csc", "sec θ", "sec x", "cot θ", "sec, csc"],law:["trigonometric identit","trig identit","pythagorean identit","sin²","cos²","sin^2","cos^2","sin squared","cos squared","unit circle"],
    ex:{ferris:["ferris","giant wheel","big wheel","gondola"],ramp:["wheelchair"],crane:["tower crane","crane boom","jib"],buoy:["buoy ","buoys","bobbing","wave graph"]},
    param:{r:["radius"],th:["angle"]},
    tid:["cosecant","cotangent","reciprocal trig","csc","sec θ","sec x","cot θ","sec, csc","trigonometric identit","trig identit","pythagorean identit","sin squared","cos squared","unit circle","ferris","giant wheel"]},
  es:{rcw:["secante", "cosecante", "cotangente", "trigonométricas recíprocas", "csc", "sec θ"],law:["identidad trigonométrica","identidades trigonométricas","identidad pitagórica","circunferencia unidad","círculo unitario"],
    ex:{ferris:["noria","rueda de la fortuna","góndola"],ramp:["silla de ruedas"],crane:["grúa torre","pluma de"],buoy:["boya","gráfica de ondas"]},
    param:{r:["radio"],th:["ángulo"]},
    tid:["cosecante","cotangente","trigonométricas recíprocas","csc","sec θ","identidad trigonométrica","identidades trigonométricas","identidad pitagórica","circunferencia unidad","círculo unitario","noria","rueda de la fortuna"]},
  hi:{rcw:["व्युत्क्रम त्रिकोणमितीय", "सेकेंट", "कोसेकेंट", "कोटैंजेंट"],law:["त्रिकोणमितीय सर्वसमिका","इकाई वृत्त"],
    ex:{ferris:["जायंट व्हील","झूला","हिंडोला"],ramp:["व्हीलचेयर"],crane:["क्रेन"],buoy:["प्लव","बोया","तरंग ग्राफ"]},
    param:{r:["त्रिज्या"],th:["कोण"]},
    tid:["व्युत्क्रम त्रिकोणमितीय","सेकेंट","कोसेकेंट","कोटैंजेंट","त्रिकोणमितीय सर्वसमिका","इकाई वृत्त","जायंट व्हील"]},
  te:{rcw:["విలోమ త్రికోణమితీయ", "సెకెంట్", "కోసెకెంట్", "కోటాంజెంట్"],law:["త్రికోణమితీయ సర్వసమీకరణ","ఏకాంక వృత్తం"],
    ex:{ferris:["జెయింట్ వీల్","రంగులరాట్నం"],ramp:["వీల్‌చైర్","వీల్ చైర్"],crane:["క్రేన్"],buoy:["బోయ","తరంగ గ్రాఫ్"]},
    param:{r:["వ్యాసార్ధం"],th:["కోణం"]},
    tid:["విలోమ త్రికోణమితీయ","సెకెంట్","కోసెకెంట్","కోటాంజెంట్","త్రికోణమితీయ సర్వసమీకరణ","ఏకాంక వృత్తం","జెయింట్ వీల్","రంగులరాట్నం"]},
  ta:{rcw:["தலைகீழிச் சார்பு", "சீகெண்ட்", "கோசீகெண்ட்", "கோடேன்ஜெண்ட்"],law:["முக்கோணவியல் முற்றொருமை","அலகு வட்டம்"],
    ex:{ferris:["ராட்டினம்","ராட்டின","ஜெயண்ட் வீல்"],ramp:["சக்கர நாற்காலி"],crane:["கிரேன்"],buoy:["மிதவை","அலை வரைபட"]},
    param:{r:["ஆரம்"],th:["கோணம்"]},
    tid:["தலைகீழிச் சார்பு","சீகெண்ட்","கோசீகெண்ட்","கோடேன்ஜெண்ட்","முக்கோணவியல் முற்றொருமை","அலகு வட்டம்","ராட்டினம்","ஜெயண்ட் வீல்"]},
  kn:{rcw:["ವ್ಯುತ್ಕ್ರಮ ತ್ರಿಕೋನಮಿತಿ", "ಸೀಕೆಂಟ್", "ಕೊಸೀಕೆಂಟ್", "ಕೊಟ್ಯಾಂಜೆಂಟ್"],law:["ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣ","ಏಕಮಾನ ವೃತ್ತ"],
    ex:{ferris:["ಜೈಂಟ್ ವೀಲ್","ತೊಟ್ಟಿಲು ಚಕ್ರ"],ramp:["ಗಾಲಿಕುರ್ಚಿ"],crane:["ಕ್ರೇನ್"],buoy:["ತೇಲುಬುರುಡೆ","ಅಲೆ ನಕ್ಷೆ"]},
    param:{r:["ತ್ರಿಜ್ಯ"],th:["ಕೋನ"]},
    tid:["ವ್ಯುತ್ಕ್ರಮ ತ್ರಿಕೋನಮಿತಿ","ಸೀಕೆಂಟ್","ಕೊಸೀಕೆಂಟ್","ಕೊಟ್ಯಾಂಜೆಂಟ್","ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣ","ಏಕಮಾನ ವೃತ್ತ","ಜೈಂಟ್ ವೀಲ್"]}
}
});
})(window.TB);
