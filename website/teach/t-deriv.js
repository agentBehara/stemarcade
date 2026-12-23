// Rate of Change & Derivatives — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='deriv', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const nice=v=>{ v=Math.max(v,1e-9); const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
// "2t² − 5t + 90" from the coefficients (highest power first; 0 when all are zero)
const poly=cs=>{ let s=''; cs.forEach(([k,pw])=>{ if(Math.abs(k)<1e-12) return; const m=Math.abs(k), num=(m===1&&pw)?'':fmt(m), v=typeof pw==='string'?(num?' ':'')+pw:pw===2?'t²':pw===1?'t':'';
  s+=s?(k<0?' − ':' + ')+num+v:(k<0?'−':'')+num+v; }); return s||'0'; };
// read "= 0.1t² − 5t + 90" (or x, ^2) from a prompt → {a,b,c,start,end}
function readPoly(q){ const re=/=/g; let m;
  while((m=re.exec(q))){ let i=m.index+1, a=0,b=0,c=0, terms=0, hasVar=false; const sk=()=>{ while(q[i]===' ') i++; };
    for(;;){ sk(); const j=i; let sign=1;
      if(q[i]==='+'){ i++; sk(); } else if(q[i]==='-'||q[i]==='−'){ sign=-1; i++; sk(); } else if(terms) break;
      const nm=/^\d+(?:\.\d+)?/.exec(q.slice(i)); let k=null; if(nm){ k=+nm[0]; i+=nm[0].length; sk(); }
      let pw=0; if((q[i]==='t'||q[i]==='x')&&!/[a-zऀ-෿]/.test(q[i+1]||'')){ i++; pw=1; sk(); if(q[i]==='²'){ pw=2; i++; } else if(q[i]==='^'&&q[i+1]==='2'){ pw=2; i+=2; } }
      if(k==null&&!pw){ i=j; break; } if(k==null) k=1;
      if(pw===2) a+=sign*k; else if(pw===1) b+=sign*k; else c+=sign*k; if(pw) hasVar=true; terms++; }
    if(hasVar) return {a,b,c,start:m.index,end:i}; }
  return null; }
// the rule as a polynomial or as a trigonometric function (choice param; anything unknown → polynomial)
const FN=['at² + bt + c','a sin t + b cos t + c'], fi=v=>Math.max(0,FN.indexOf(v));
const VW=['f','f, f′, f″'];   // linked graphs of f, f′ and f″ (particle motion: x, v, a)
const fS=(p,m)=>m?poly([[p.a,'sin t'],[p.b,'cos t'],[p.c,0]]):poly([[p.a,2],[p.b,1],[p.c,0]]);
const dS=(p,m)=>m?poly([[p.a,'cos t'],[-p.b,'sin t']]):poly([[2*p.a,1],[p.b,0]]);
const fF=(p,m)=>m?v=>p.a*Math.sin(v)+p.b*Math.cos(v)+p.c:v=>p.a*v*v+p.b*v+p.c;
// trig terms "12 sin t", "− 10 cos t" in a prompt
function readTrig(q){ const m=q.replace(/−/g,'-').match(/=\s*((?:[+-]?\s*\d*(?:\.\d+)?\s*(?:sin|cos|sen)?\s*(?:\(?\s*[tx]\s*\)?)?\s*)+)/); if(!m||!/sin|cos|sen/.test(m[1])) return null;
  let a=0,b=0,c=0; const re=/([+-]?)\s*(\d*(?:\.\d+)?)\s*(sin|cos|sen)?\s*(\(?\s*[tx]\s*\)?)?/g; let t;
  while((t=re.exec(m[1]))){ if(!t[0].trim()){ re.lastIndex++; continue; } if(!t[2]&&!t[3]) continue; const v=(t[1]==='-'?-1:1)*(t[2]===''?1:+t[2]);
    if(t[3]==='cos') b+=v; else if(t[3]) a+=v; else c+=v; }
  return {a,b,c,start:m.index,end:m.index+m[0].length}; }
const LOOK={car:{ic:'🚗',span:10},tank:{ic:'🚰',span:20},tea:{ic:'🍵',span:25},plant:{ic:'🌱',span:40}};
TB.topic({
id:ID, subj:'math', ord:26, short:"f′(t) = 2at + b",
hint:[],
route:[{kw:'lkw',s:24},{re:'d\\s*[a-z]\\s*/\\s*d\\s*[tx]|derivat|differentiat', kw:'db', s:10}],   // derivative / rate of change / tangent / speedometer words (any language) beat motion graphs and quadratics
formula:'f(t) = at² + bt + c  →  f′(t) = 2at + b',
params:{ fn:{l:'p.fn',choice:FN}, a:{l:'p.a',u:'',min:-5,max:5,step:0.01}, b:{l:'p.b',u:'',min:-50,max:50,step:0.1}, c:{l:'p.c',u:'',min:-100,max:500,step:0.5}, x:{l:'p.x',u:'',min:0,max:60,step:0.5}, vw:{l:'p.vw',choice:VW} },
examples:[
  {id:'car',set:{a:2,b:0,c:0,x:5,fn:FN[0],vw:VW[0]}},
  {id:'tank',set:{a:0,b:12,c:40,x:10,fn:FN[0],vw:VW[0]}},
  {id:'tea',set:{a:0.1,b:-5,c:90,x:10,fn:FN[0],vw:VW[0]}},
  {id:'plant',set:{a:0.02,b:0.3,c:5,x:20,fn:FN[0],vw:VW[0]}}
],
calc(p){ const m=fi(p.fn), f=fF(p,m), y=f(p.x), d=m?p.a*Math.cos(p.x)-p.b*Math.sin(p.x):2*p.a*p.x+p.b, avg=p.x>0?(y-f(0))/p.x:d, d2=m?-p.a*Math.sin(p.x)-p.b*Math.cos(p.x):2*p.a; return {y,d,avg,m,d2,lk:p.vw===VW[1]}; },
vals(p,r,ex){ const ru=exT(this,ex,'ru'), yu=exT(this,ex,'yu');
  return [[tx('v.f'),'f(t) = '+fS(p,r.m)],[tx('v.d'),'f′(t) = '+dS(p,r.m)],[tx('v.at',{t:fmt(p.x)}),fmt(r.y)+' '+yu],[tx('v.rate'),fmt(r.d)+' '+ru],[tx('v.avg'),fmt(r.avg)+' '+ru]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const E=k=>exT(this,ex,k), t=fmt(p.x), xu=E('xu'), yu=E('yu'), ru=E('ru'), q=E('q'), m=v=>fmt(v).replace(/^-/,'−'), P=v=>v<0?'('+m(v)+')':m(v), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the example's own words are filled in with {placeholders}.
  out.push(S(['car','tank','tea','plant'].includes(ex.id)?ex.id:'car',{f:fS(p,r.m)})+' '+S('at',{t,xu,q,y:m(r.y),yu}));
  out.push(S('idea',{q}));
  out.push(r.m?S('rateWave',{d:m(r.d),ru}):S('rate',{a:P(p.a),t,b:P(p.b),d:m(r.d),ru}));
  const avg=p.x>0?' '+S('avg',{a:m(r.avg),ru}):'';
  out.push(Math.abs(r.d)<1e-9?S('zero',{q}):r.d>0?S('up',{q})+avg:S('down',{q})+avg);
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const k={f:fS(p,r.m),d:dS(p,r.m),c:fmt(p.c),t:fmt(p.x),xu:exT(this,ex,'xu'),a:fmt(p.a),b:p.b<0?'('+fmt(p.b)+')':fmt(p.b),r:fmt(r.d),ru:exT(this,ex,'ru'),q:exT(this,ex,'q'),avg:fmt(r.avg)};
  const pm={v:fmt(r.d,3),a:fmt(r.d2,3),t:fmt(p.x)}, extra=[tx(r.d*r.d2>0?'tpm.up':r.d*r.d2<0?'tpm.down':'tpm.zero',pm),tx('tlink')];
  return [tx('t1',k),tx(r.m?'t2.trig':'t2',k),tx(Math.abs(r.d)<1e-9?'t3.flat':r.d>0?'t3.up':'t3.down',k),tx('t4.'+ex.id,k),tx(r.m?'t5.trig':'t5',k)].concat(extra); },
draw(c,W,H,p,r,t,ex){ if(r.lk) return this.drawL(c,W,H,p,r,t,ex); return this.draw0(c,W,H,p,r,t,ex); },
drawL(c,W,H,p,r,t,ex){ const fin=t>=999, m=r.m, f=fF(p,m), d=v=>m?p.a*Math.cos(v)-p.b*Math.sin(v):2*p.a*v+p.b, d2=v=>m?-p.a*Math.sin(v)-p.b*Math.cos(v):2*p.a, LK=LOOK[ex.id]||LOOK.car;
  const span=Math.max(LK.span,p.x*1.2,1), xs=fin?p.x:Math.min(span,span*((t%8)/8)); sky(c,W,H); c.save();
  const x0=90, x1=640, X=v=>x0+v/span*(x1-x0), rows=[[f,'f',THEME.vel,40,170],[d,'f′',THEME.good,200,330],[d2,'f″',THEME.force,360,490]];
  rows.forEach(([g,nm,col,ya,yb])=>{ let mn=Infinity,mx=-Infinity; for(let i=0;i<=80;i++){ const v=g(span*i/80); mn=Math.min(mn,v); mx=Math.max(mx,v); } mn=Math.min(mn,0); mx=Math.max(mx,0); if(mx-mn<1e-9){ mx+=1; mn-=1; }
    const Y=v=>yb-(v-mn)/(mx-mn)*(yb-ya); c.fillStyle=THEME.panel; rr(c,x0-10,ya-8,x1-x0+20,yb-ya+16,8); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.stroke();
    c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=120;i++){ const v=span*i/120; i?c.lineTo(X(v),Y(g(v))):c.moveTo(X(v),Y(g(v))); } c.stroke();
    c.fillStyle=col; c.beginPath(); c.arc(X(xs),Y(g(xs)),6,0,7); c.fill(); label(c,nm,x0-40,(ya+yb)/2,col,16); label(c,fmt(g(xs),3),Math.min(X(xs)+50,x1-10),Y(g(xs))-14,col,13); });
  c.strokeStyle=THEME.ink; c.globalAlpha=0.5; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(xs),40); c.lineTo(X(xs),490); c.stroke(); c.globalAlpha=1;
  const v=d(xs), a=d2(xs); label(c,'t = '+fmt(xs,3),X(xs),505,THEME.ink,13); label(c,LK.ic,x1+20,60,THEME.ink,22);
  readout(c,['x(t) = f(t), v = f′(t), a = f″(t)','v = '+fmt(v,3)+',  a = '+fmt(a,3),'v·a '+(v*a>0?'> 0 ⇒ ↑|v|':v*a<0?'< 0 ⇒ ↓|v|':'= 0')],W-290,20);
  c.restore(); },
draw0(c,W,H,p,r,t,ex){
  const LK=LOOK[ex.id]||LOOK.car, fin=t>=999, T=7, ph=fin?1:(t%T)/T, f=fF(p,r.m);
  sky(c,W,H,THEME.sky2,THEME.sky);
  const tg=r.m?Math.max(4*Math.PI,p.x*1.25):Math.max(LK.span,p.x*1.2,1), xs=nice(tg/5), xmax=xs*Math.ceil(tg/xs-1e-9); let lo=Infinity, hi=-Infinity;
  for(let i=0;i<=60;i++){ const v=f(xmax*i/60); lo=Math.min(lo,v); hi=Math.max(hi,v); } if(hi-lo<1e-9){ lo-=1; hi+=1; }
  const ys=nice((hi-lo)/5), y0=Math.floor(lo/ys)*ys, y1=Math.ceil(hi/ys)*ys;
  const gx=96, gy=460, gw=540, gh=360, X=v=>gx+gw*v/xmax, Y=v=>gy-gh*(v-y0)/(y1-y0);
  c.fillStyle=THEME.panel; rr(c,20,70,636,460,14); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i*xs<=xmax+1e-9;i++){ c.beginPath(); c.moveTo(X(xs*i),gy); c.lineTo(X(xs*i),gy-gh); c.stroke(); }
  for(let v=y0;v<=y1+1e-9;v+=ys){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; for(let i=0;i*xs<=xmax+1e-9;i++) c.fillText(fmt(xs*i),X(xs*i),gy+18);
  c.textAlign='right'; for(let v=y0;v<=y1+1e-9;v+=ys) c.fillText(fmt(v),gx-6,Y(v)+4);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(exT(this,ex,'xl')+' →',gx+gw/2,gy+40,gw); label(c,exT(this,ex,'yl'),gx+60,84,THEME.muted,13);
  c.save(); c.beginPath(); c.rect(gx,gy-gh,gw,gh); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=80;i++){ const v=xmax*i/80; i?c.lineTo(X(v),Y(f(v))):c.moveTo(X(v),Y(f(v))); } c.stroke();
  // secant P→Q with Q sliding in towards P, then the tangent
  const k=fin?1:clamp(ph/0.6,0,1), hh=xmax*0.4*(1-k)*(1-k), P=[p.x,f(p.x)], ext=(m,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(X(0),Y(P[1]+m*(0-P[0]))); c.lineTo(X(xmax),Y(P[1]+m*(xmax-P[0]))); c.stroke(); };
  let sl=r.d; if(hh>xmax*0.004){ const qx=p.x+hh, Q=[qx,f(qx)]; sl=(Q[1]-P[1])/hh; c.setLineDash([8,6]); ext(sl,THEME.force,3); c.setLineDash([]); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(Q[0]),Y(Q[1]),7,0,7); c.fill(); }
  else ext(r.d,THEME.gold,4);
  c.restore();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(P[0]),Y(P[1]),9,0,7); c.fill();
  const py=Y(P[1]), ly=py<gy-gh+50?py+30:py-30;
  label(c,`t = ${fmt(p.x)} → f = ${fmt(r.y)}`,clamp(X(P[0]),gx+90,gx+gw-90),clamp(ly,gy-gh+12,gy-12),THEME.ink,14);
  label(c,(hh>xmax*0.004?tx('c.sec')+': Δf/Δt = '+fmt(sl):tx('c.tan')+': f′ = '+fmt(r.d)+' '+exT(this,ex,'ru')),gx+gw/2,gy-gh-14<84?gy-gh+16:gy-gh-14,hh>xmax*0.004?THEME.force:THEME.gold,15);
  // right panel: the object and its meter
  const px=672, pw=270; c.fillStyle=THEME.panel; rr(c,px,70,pw,460,14); c.fill();
  c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LK.ic,px+44,118);
  const yfr=clamp((r.y-y0)/(y1-y0),0,1), mx=r.m?Math.max(Math.hypot(p.a,p.b),1e-9):Math.max(Math.abs(2*p.a*xmax+p.b),Math.abs(p.b),1e-9);
  if(ex.id==='car'){ const cx=px+pw/2, cy=290, R=90, a0=Math.PI*0.8, a1=Math.PI*2.2, ang=a0+(a1-a0)*clamp(Math.abs(r.d)/mx,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,a0,a1); c.stroke(); c.strokeStyle=THEME.gold; c.beginPath(); c.arc(cx,cy,R,a0,ang); c.stroke();
    const wob=fin?0:Math.sin(t*9)*0.015; c.strokeStyle=THEME.force; c.lineWidth=5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+(R-18)*Math.cos(ang+wob),cy+(R-18)*Math.sin(ang+wob)); c.stroke();
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,8,0,7); c.fill();
    c.fillStyle='#888'; c.fillRect(px+20,452,pw-40,8); c.save(); c.translate(px+30+(pw-60)*yfr,436); c.scale(-1,1); c.font='30px '+CF; c.fillText('🚗',0,0); c.restore(); }
  else if(ex.id==='tank'){ const tx0=px+70, ty=180, tw=130, th=230, lv=th*yfr; c.fillStyle='rgba(40,140,240,0.55)'; c.fillRect(tx0,ty+th-lv,tw,lv);
    const wv=fin?0:Math.sin(t*5)*3; c.fillStyle='rgba(120,190,255,0.7)'; c.fillRect(tx0,ty+th-lv-3+wv*0.3,tw,4);
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.strokeRect(tx0,ty,tw,th); if(r.d>0){ c.strokeStyle='rgba(60,160,255,0.9)'; c.lineWidth=6; c.setLineDash([10,8]); c.lineDashOffset=-t*40; c.beginPath(); c.moveTo(tx0+30,140); c.lineTo(tx0+30,ty+th-lv); c.stroke(); c.setLineDash([]); } }
  else if(ex.id==='tea'){ const cx=px+110, cy=330; c.fillStyle='#e8e2d6'; rr(c,cx-60,cy-60,120,100,16); c.fill(); c.strokeStyle='#e8e2d6'; c.lineWidth=8; c.beginPath(); c.arc(cx+64,cy-12,22,-1.2,1.2); c.stroke();
    c.fillStyle='#a0612b'; c.fillRect(cx-52,cy-54,104,14); c.strokeStyle='rgba(200,200,200,0.7)'; c.lineWidth=3;
    const st=clamp(r.y/90,0,1); for(let i=0;i<3;i++){ c.globalAlpha=st; c.beginPath(); for(let k2=0;k2<=20;k2++){ const yy=cy-70-k2*5, xx=cx-30+i*30+Math.sin(k2*0.6+t*3+i)*6; k2?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } c.globalAlpha=1;
    c.fillStyle=THEME.grid; rr(c,px+212,170,26,260,12); c.fill(); c.fillStyle='#e53935'; rr(c,px+216,170+256*(1-yfr),18,Math.max(256*yfr,6),9); c.fill(); }
  else { const bx=px+pw/2, by=440, hgt=40+200*yfr, sway=fin?0:Math.sin(t*2)*5; c.fillStyle='#b5651d'; c.beginPath(); c.moveTo(bx-45,by-40); c.lineTo(bx+45,by-40); c.lineTo(bx+32,by+10); c.lineTo(bx-32,by+10); c.closePath(); c.fill();
    c.strokeStyle='#3a9d5d'; c.lineWidth=6; c.beginPath(); c.moveTo(bx,by-40); c.quadraticCurveTo(bx+sway,by-40-hgt/2,bx+sway*1.5,by-40-hgt); c.stroke();
    c.fillStyle='#4caf50'; for(let i=1;i<=3;i++){ const yy=by-40-hgt*i/4; c.beginPath(); c.ellipse(bx+(i%2?18:-18)+sway*i/4,yy,16,7,i%2?-0.5:0.5,0,7); c.fill(); } }
  label(c,'f = '+fmt(r.y)+' '+exT(this,ex,'yu'),px+pw-80,118,THEME.vel,15);
  label(c,"f′ = "+fmt(r.d)+' '+exT(this,ex,'ru'),px+pw/2,500,THEME.gold,17);
  readout(c,[exName(this,ex),'f(t) = '+fS(p,r.m)],16,10);
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex), k5=pick([1,2,4,5]), v5=3*k5*k5-12*k5+9, a5=6*k5-12;
  const q5={q:tx('qpm',{t:k5}),steps:[`v(t) = x′(t) = 3t² − 12t + 9 ⇒ v(${k5}) = ${v5}`,`a(t) = v′(t) = 6t − 12 ⇒ a(${k5}) = ${a5}`,tx(v5*a5>0?'spm.up':v5*a5<0?'spm.down':'spm.zero')],ans:`v = ${v5}, a = ${a5}`};
  const c6=pick([2,3,4]);
  const q6={q:tx('qlink',{c:c6}),steps:[`f′(x) = 3x² − ${3*c6*c6} = 0 ⇒ x = ±${c6}`,`f″(x) = 6x: f″(−${c6}) < 0, f″(${c6}) > 0`],ans:tx('alink',{c:c6})};
  return P0.concat([q5,q6]); },
problems0(p,r,ex){
  const cur=r.m?{from:true,q:tx('q1',{f:fS(p,1),t:fmt(p.x)}),steps:['f′(t) = '+dS(p,1),`f′(${fmt(p.x)}) = ${fmt(p.a)} × cos ${fmt(p.x)} − ${p.b<0?'('+fmt(p.b)+')':fmt(p.b)} × sin ${fmt(p.x)} = ${fmt(p.a*Math.cos(p.x))} − ${p.b*Math.sin(p.x)<0?'('+fmt(p.b*Math.sin(p.x))+')':fmt(p.b*Math.sin(p.x))} = ${fmt(r.d)}`],ans:fmt(r.d)+' '+exT(this,ex,'ru')}
   :{from:true,q:tx('q1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),t:fmt(p.x)}),steps:['f′(t) = '+poly([[2*p.a,1],[p.b,0]]),`f′(${fmt(p.x)}) = 2 × ${fmt(p.a)} × ${fmt(p.x)} + ${p.b<0?'('+fmt(p.b)+')':fmt(p.b)} = ${fmt(r.d)}`],ans:fmt(r.d)+' '+exT(this,ex,'ru')};
  const k2=pick([1.5,2,3,5]), t2=pick([2,4,6]);
  const q2={q:tx('q2',{k:k2,t:t2}),steps:[`v = ds/dt = ${fmt(2*k2)}t`,`v(${t2}) = ${fmt(2*k2)} × ${t2} = ${fmt(2*k2*t2)}`],ans:fmt(2*k2*t2)+' m/s'};
  const k3=pick([1,2,4]), t3=pick([1,2,3]);
  let q3={q:tx('q3',{k:k3,t:t3}),steps:[`f′(t) = 3 × ${k3}t² = ${3*k3}t²`,`f′(${t3}) = ${3*k3} × ${t3*t3} = ${3*k3*t3*t3}`],ans:`f′(${t3}) = ${3*k3*t3*t3}`};
  const u=pick([10,20,30]);
  const q4={q:tx('q4',{u}),steps:[`dh/dt = ${u} − 10t`,`${u} − 10t = 0 → t = ${u/10}`,`h = ${u} × ${u/10} − 5 × ${u/10}² = ${u*u/20}`],ans:tx('a4',{t:u/10,h:u*u/20})};
  if(r.m){ // derivatives of sin, cos and tan at a standard angle
    const [an,sv,cv,s2,c2,sec2]=pick([['0','0','1',0,1,'1'],['π/6','1/2','√3/2',0.5,Math.sqrt(3)/2,'4/3'],['π/3','√3/2','1/2',Math.sqrt(3)/2,0.5,'4'],['π/2','1','0',1,0,null],['π','0','−1',0,-1,'1']]), A=pick([2,3,4,5,10]), B=pick([-6,-4,2,3,6]), ty=pick([0,1]);
    if(ty&&sec2) q3={q:tx('q5t',{k:A,t:an}),steps:['d/dt (tan t) = sec² t = 1 ÷ cos² t',`f′(${an}) = ${A} × 1 ÷ (${cv})² = ${A} × ${sec2}`],ans:`f′(${an}) = ${fmt(A/(c2*c2))}`};
    else q3={q:tx('q5',{f:poly([[A,'sin t'],[B,'cos t']]),t:an}),steps:['d/dt (sin t) = cos t,  d/dt (cos t) = −sin t',`f′(t) = ${poly([[A,'cos t'],[-B,'sin t']])}`,`f′(${an}) = ${A} × ${cv} − ${B<0?'('+B+')':B} × ${sv} = ${fmt(A*c2-B*s2)}`],ans:`f′(${an}) = ${fmt(A*c2-B*s2)}`}; }
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ if(x.has(q,(x.KW||{}).lkw||[])) setP('vw',VW[1],tx('p.vw')+': f, f′, f″');
  const T=readTrig(q), P=T?null:readPoly(q); let rest=q;
  if(T){ setP('fn',FN[1],null); setP('a',T.a,'f(t) = '+poly([[T.a,'sin t'],[T.b,'cos t'],[T.c,0]])); x.p.b=clamp(T.b,-50,50); x.p.c=clamp(T.c,-100,500); rest=q.slice(0,T.start)+' '+q.slice(T.end); }
  else if(P){ if(fi(x.p.fn)) setP('fn',FN[0],null); setP('a',P.a,'f(t) = '+poly([[P.a,2],[P.b,1],[P.c,0]])); x.p.b=clamp(P.b,-50,50); x.p.c=clamp(P.c,-100,500); rest=q.slice(0,P.start)+' '+q.slice(P.end); }
  const at=rest.match(/\b[tx]\s*=\s*(\d+(?:\.\d+)?)/), all=rest.match(/\d+(?:\.\d+)?/g);
  const v=at?+at[1]:(all&&all.length?+all[all.length-1]:null); if(v!=null) setP('x',v,'t = '+fmt(v));
  nums.forEach(n=>{ n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en", "particle motion of a car, x = 2t², graphs of f, f′ and f″, speeding up at t = 3", "car", {"vw": "f, f′, f″", "x": 3}],
  ["es", "gráficas de f, f′ y f″ para el tanque, t = 5", "tank", {"vw": "f, f′, f″", "x": 5}],
  ["hi", "कण की गति: कार, f, f′, f″ के आलेख, t = 4", "car", {"vw": "f, f′, f″", "x": 4}],
  ["te", "కణ చలనం: కారు, f, f′, f″ గ్రాఫ్‌లు, t = 2", "car", {"vw": "f, f′, f″", "x": 2}],
  ["ta", "துகள் இயக்கம்: கார், f, f′, f″ வரைபடங்கள், t = 6", "car", {"vw": "f, f′, f″", "x": 6}],
  ["kn", "ಕಣದ ಚಲನೆ: ಕಾರು, f, f′, f″ ನಕ್ಷೆಗಳು, t = 3", "car", {"vw": "f, f′, f″", "x": 3}],
  ["en","water tank level V = 4 sin t + 40: rate of change at t = 2","tank",{"fn":"a sin t + b cos t + c","a":4,"b":0,"c":40,"x":2}],
  ["es","tanque de agua: nivel V = 12 cos t + 40, razón de cambio en t = 2","tank",{"fn":"a sin t + b cos t + c","a":0,"b":12,"c":40,"x":2}],
  ["hi","टंकी का जल स्तर V = 3 sin t + 40, t = 2 पर परिवर्तन की दर","tank",{"fn":"a sin t + b cos t + c","a":3,"c":40,"x":2}],
  ["te","ట్యాంకు నీటి మట్టం V = 4 cos t + 30, t = 1 వద్ద మార్పు రేటు","tank",{"fn":"a sin t + b cos t + c","a":0,"b":4,"c":30,"x":1}],
  ["ta","தொட்டி நீர்மட்டம் V = 2 sin t − 3 cos t + 50, t = 1 இல் மாறு வீதம்","tank",{"fn":"a sin t + b cos t + c","a":2,"b":-3,"c":50,"x":1}],
  ["kn","ಟ್ಯಾಂಕ್ ನೀರಿನ ಮಟ್ಟ V = 5 sin t + 20, t = 3 ರಲ್ಲಿ ಬದಲಾವಣೆಯ ದರ","tank",{"fn":"a sin t + b cos t + c","a":5,"c":20,"x":3}],
  ["en","car distance s = 2t², what does the speedometer show at t = 5 s?","car",{"a":2,"b":0,"c":0,"x":5}],
  ["en","water tank V = 12t + 40 litres: filling rate at t = 10 min","tank",{"a":0,"b":12,"c":40,"x":10}],
  ["en","cooling tea T = 0.1t² − 5t + 90 °C: how fast is it cooling at t = 10 min?","tea",{"a":0.1,"b":-5,"c":90,"x":10}],
  ["en","plant height h = 0.02t² + 0.3t + 5 cm: rate of change on day 20","plant",{"a":0.02,"b":0.3,"c":5,"x":20}],
  ["es","auto: distancia s = 2t², ¿qué marca el velocímetro en t = 5 s?","car",{"a":2,"b":0,"c":0,"x":5}],
  ["hi","चाय का तापमान T = 0.1t² − 5t + 90, t = 10 मिनट पर ठंडा होने की दर","tea",{"a":0.1,"b":-5,"c":90,"x":10}],
  ["te","ట్యాంకు నీరు V = 12t + 40, t = 10 నిమిషాల వద్ద నిండే రేటు","tank",{"a":0,"b":12,"c":40,"x":10}],
  ["ta","செடியின் உயரம் h = 0.02t² + 0.3t + 5, t = 20 நாளில் மாறு வீதம்","plant",{"a":0.02,"b":0.3,"c":5,"x":20}],
  ["kn","ಕಾರಿನ ದೂರ s = 2t², t = 5 ಸೆಕೆಂಡಿನಲ್ಲಿ ವೇಗಮಾಪಕ ಏನು ತೋರಿಸುತ್ತದೆ?","car",{"a":2,"b":0,"c":0,"x":5}]
],
// every string, by language; keys are written without the "deriv." prefix
i18n:{
 en:{
  "sw.car":"A car moves along a road. Its distance (in m) after t seconds follows the rule f(t) = {f}.","sw.tank":"A tank fills with water. The water (in litres, L) after t minutes follows f(t) = {f}.","sw.tea":"A cup of hot tea cools. Its temperature (in °C) after t minutes follows f(t) = {f}.","sw.plant":"A plant grows. Its height (in cm) after t days follows f(t) = {f}.","sw.at":"At t = {t} {xu} the {q} is {y} {yu}.","sw.idea":"The <b>derivative</b> is the rate of change right now: how fast the {q} changes at one instant. On the graph it is the <b>slope</b> (steepness) of the curve at that point.","sw.rateWave":"For this wavy rule the rate is a × cos t − b × sin t (t in radians) = <b>{d} {ru}</b>.","sw.rate":"Rule for the rate: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>.","sw.zero":"The rate is 0: at this instant the {q} is not changing (the curve is flat there).","sw.up":"Positive, so the {q} is <b>going up</b> at this moment.","sw.down":"Negative, so the {q} is <b>going down</b> at this moment.","sw.avg":"(The average rate since t = 0 is {a} {ru}.)","sw.try":"Try it: move the time t slider and watch the gold \"f′\" number and the slope line on the curve change.",
  "p.vw":"view","tpm.up":"As a moving particle: at t = {t}, v = {v} and a = {a} have the same sign, so it is speeding up.","tpm.down":"As a moving particle: at t = {t}, v = {v} and a = {a} have opposite signs, so it is slowing down.","tpm.zero":"As a moving particle: at t = {t}, v = {v} and a = {a}; one of them is 0, so the speed is momentarily not changing that way.","tlink":"Linked graphs: where f′ = 0 and changes sign, f has a peak or valley; where f′ > 0, f rises; where f″ > 0, f′ rises and f bends up. Switch the view to f, f′, f″ to see all three.","qpm":"A particle moves with x(t) = t³ − 6t² + 9t (m, s). Find v and a at t = {t} s and say whether it is speeding up or slowing down.","spm.up":"v and a have the same sign ⇒ speeding up.","spm.down":"v and a have opposite signs ⇒ slowing down.","spm.zero":"v = 0 or a = 0 ⇒ momentarily neither.","qlink":"For f(x) = x³ − {c}²·3x, use f′ and f″ to find where f has a local maximum and a local minimum.","alink":"local max at x = −{c}, local min at x = {c}",
  "name":"Rate of Change & Derivatives",
  "fsub":"The derivative f′(t) is the slope of the tangent: how fast f is changing at one instant. Power rule: d/dt (tⁿ) = n·tⁿ⁻¹.",
  "idea":"Zoom in on a curve and it looks straight. The slope of that tiny straight piece is the rate of change at that instant.",
  "p.a":"a (t² term)","p.b":"b (t term)","p.c":"c (start value)","p.x":"time t",
  "ex.car":"🚗 Car speedometer","ex.tank":"🚰 Water tank filling","ex.tea":"🍵 Cooling tea","ex.plant":"🌱 Growing plant",
  "car.xl":"time (s)","car.yl":"distance (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"distance",
  "tank.xl":"time (min)","tank.yl":"water (L)","tank.xu":"min","tank.yu":"L","tank.ru":"L/min","tank.q":"amount of water",
  "tea.xl":"time (min)","tea.yl":"temperature (°C)","tea.xu":"min","tea.yu":"°C","tea.ru":"°C/min","tea.q":"temperature",
  "plant.xl":"time (days)","plant.yl":"height (cm)","plant.xu":"days","plant.yu":"cm","plant.ru":"cm/day","plant.q":"height",
  "v.f":"rule","v.d":"derivative","v.at":"value at t = {t}","v.rate":"rate now f′(t)","v.avg":"average rate since t = 0",
  "t1":"Rule: f(t) = {f}. Its derivative is f′(t) = {d}.",
  "t2":"At t = {t} {xu}: f′ = 2 × {a} × {t} + {b} = {r} {ru}.",
  "t3.up":"The rate is positive, so the {q} is going up right now.",
  "t3.down":"The rate is negative, so the {q} is going down right now.",
  "t3.flat":"The rate is zero: the tangent is flat, so the {q} is not changing at this instant.",
  "t4.car":"A speedometer shows exactly this rate: how fast the distance changes at one instant. The average since the start is {avg} {ru}.",
  "t4.tank":"Ask: from two meter readings one minute apart, how would you estimate the filling rate? Compare it with f′.",
  "t4.tea":"Hot tea cools fast at first and then more slowly. Ask: why does the rate get closer to zero as the tea nears room temperature?",
  "t4.plant":"Ask: if you measure the plant every day, how can you estimate its growth rate from the table? Compare it with f′.",
  "c.sec":"secant","c.tan":"tangent",
  "q1":"On the board: f(t) = {f}. Find the rate of change at t = {t}.",
  "q2":"A car's distance is s = {k}t² m. What does the speedometer read at t = {t} s?",
  "q3":"Differentiate f(t) = {k}t³ and find f′({t}).",
  "q4":"A ball is thrown up: h = {u}t − 5t² m. When is its speed zero (the top of the flight)?",
  "a4":"t = {t} s, at h = {h} m",
  "p.fn":"kind of rule","t2.trig":"At t = {t} {xu} (angles in radians): f′(t) = {d} = {r} {ru}.","t5":"Rules used: d/dt (tⁿ) = n·tⁿ⁻¹, the derivative of a sum is the sum of the derivatives, and the constant {c} has derivative 0.","t5.trig":"Trig rules: d/dt (sin t) = cos t and d/dt (cos t) = −sin t; the constant {c} has derivative 0. The slope is steepest where the curve crosses its middle line.","q5":"Differentiate f(t) = {f} and find f′({t}).","q5t":"Find the derivative of f(t) = {k} tan t at t = {t}."
 },
 es:{
  "sw.car":"Un coche avanza por una carretera. Su distancia (en m) tras t segundos sigue la regla f(t) = {f}.","sw.tank":"Un depósito se llena de agua. El agua (en litros, L) tras t minutos sigue f(t) = {f}.","sw.tea":"Una taza de té caliente se enfría. Su temperatura (en °C) tras t minutos sigue f(t) = {f}.","sw.plant":"Una planta crece. Su altura (en cm) tras t días sigue f(t) = {f}.","sw.at":"En t = {t} {xu}, la {q} es {y} {yu}.","sw.idea":"La <b>derivada</b> es la razón de cambio en este mismo momento: lo rápido que cambia la {q} en un instante. En la gráfica es la <b>pendiente</b> (inclinación) de la curva en ese punto.","sw.rateWave":"Para esta regla ondulada la razón es a × cos t − b × sin t (t en radianes) = <b>{d} {ru}</b>.","sw.rate":"Regla de la razón: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>.","sw.zero":"La razón es 0: en este instante la {q} no cambia (la curva es plana ahí).","sw.up":"Positiva, así que la {q} está <b>subiendo</b> en este momento.","sw.down":"Negativa, así que la {q} está <b>bajando</b> en este momento.","sw.avg":"(La razón media desde t = 0 es {a} {ru}.)","sw.try":"Pruébalo: mueve el control del tiempo t y mira cómo cambian el número dorado \"f′\" y la recta de la pendiente sobre la curva.",
  "p.vw":"vista","tpm.up":"Como partícula: en t = {t}, v = {v} y a = {a} tienen el mismo signo, así que acelera (su rapidez aumenta).","tpm.down":"Como partícula: en t = {t}, v = {v} y a = {a} tienen signos opuestos, así que frena.","tpm.zero":"Como partícula: en t = {t}, v = {v} y a = {a}; uno vale 0, así que la rapidez no cambia en ese instante.","tlink":"Gráficas enlazadas: donde f′ = 0 y cambia de signo, f tiene un pico o un valle; donde f′ > 0, f sube; donde f″ > 0, f′ sube y f se curva hacia arriba. Cambia la vista a f, f′, f″ para ver las tres.","qpm":"Una partícula se mueve con x(t) = t³ − 6t² + 9t (m, s). Halla v y a en t = {t} s y di si acelera o frena.","spm.up":"v y a tienen el mismo signo ⇒ acelera.","spm.down":"v y a tienen signos opuestos ⇒ frena.","spm.zero":"v = 0 o a = 0 ⇒ en ese instante ninguna de las dos.","qlink":"Para f(x) = x³ − {c}²·3x, usa f′ y f″ para hallar dónde f tiene un máximo local y un mínimo local.","alink":"máximo local en x = −{c}, mínimo local en x = {c}",
  "name":"Razón de cambio y derivadas",
  "fsub":"La derivada f′(t) es la pendiente de la recta tangente: qué tan rápido cambia f en un instante. Regla de la potencia: d/dt (tⁿ) = n·tⁿ⁻¹.",
  "idea":"Si haces zoom en una curva, se ve recta. La pendiente de ese pedacito recto es la razón de cambio en ese instante.",
  "p.a":"a (término en t²)","p.b":"b (término en t)","p.c":"c (valor inicial)","p.x":"tiempo t",
  "ex.car":"🚗 Velocímetro de un auto","ex.tank":"🚰 Tanque que se llena","ex.tea":"🍵 Té que se enfría","ex.plant":"🌱 Planta que crece",
  "car.xl":"tiempo (s)","car.yl":"distancia (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"distancia",
  "tank.xl":"tiempo (min)","tank.yl":"agua (L)","tank.xu":"minutos","tank.yu":"L","tank.ru":"L/minuto","tank.q":"cantidad de agua",
  "tea.xl":"tiempo (min)","tea.yl":"temperatura (°C)","tea.xu":"minutos","tea.yu":"°C","tea.ru":"°C/minuto","tea.q":"temperatura",
  "plant.xl":"tiempo (días)","plant.yl":"altura (cm)","plant.xu":"días","plant.yu":"cm","plant.ru":"cm/día","plant.q":"altura",
  "v.f":"regla","v.d":"derivada","v.at":"valor en t = {t}","v.rate":"razón ahora f′(t)","v.avg":"razón media desde t = 0",
  "t1":"Regla: f(t) = {f}. Su derivada es f′(t) = {d}.",
  "t2":"En t = {t} {xu}: f′ = 2 × {a} × {t} + {b} = {r} {ru}.",
  "t3.up":"La razón es positiva, así que la {q} está subiendo en este momento.",
  "t3.down":"La razón es negativa, así que la {q} está bajando en este momento.",
  "t3.flat":"La razón es cero: la tangente es horizontal, así que la {q} no cambia en este instante.",
  "t4.car":"El velocímetro muestra justo esta razón: qué tan rápido cambia la distancia en un instante. La media desde el inicio es {avg} {ru}.",
  "t4.tank":"Pregunta: con dos lecturas del medidor separadas por un minuto, ¿cómo estimarías la razón de llenado? Compárala con f′.",
  "t4.tea":"El té caliente se enfría rápido al principio y luego más despacio. Pregunta: ¿por qué la razón se acerca a cero cuando el té llega a la temperatura ambiente?",
  "t4.plant":"Pregunta: si mides la planta cada día, ¿cómo estimas su razón de crecimiento con la tabla? Compárala con f′.",
  "c.sec":"secante","c.tan":"tangente",
  "q1":"En la pizarra: f(t) = {f}. Halla la razón de cambio en t = {t}.",
  "q2":"La distancia de un auto es s = {k}t² m. ¿Qué marca el velocímetro en t = {t} s?",
  "q3":"Deriva f(t) = {k}t³ y halla f′({t}).",
  "q4":"Se lanza una pelota hacia arriba: h = {u}t − 5t² m. ¿Cuándo es cero su rapidez (lo más alto del vuelo)?",
  "a4":"t = {t} s, a h = {h} m",
  "p.fn":"tipo de regla","t2.trig":"En t = {t} {xu} (ángulos en radianes): f′(t) = {d} = {r} {ru}.","t5":"Reglas usadas: d/dt (tⁿ) = n·tⁿ⁻¹, la derivada de una suma es la suma de las derivadas, y la constante {c} tiene derivada 0.","t5.trig":"Reglas trigonométricas: d/dt (sin t) = cos t y d/dt (cos t) = −sin t; la constante {c} tiene derivada 0. La pendiente es máxima donde la curva cruza su línea media.","q5":"Deriva f(t) = {f} y halla f′({t}).","q5t":"Halla la derivada de f(t) = {k} tan t en t = {t}."
 },
 hi:{
  "sw.car":"एक कार सड़क पर चलती है। t सेकंड बाद उसकी दूरी (m में) इस नियम से चलती है: f(t) = {f}।","sw.tank":"एक टंकी में पानी भरता है। t मिनट बाद पानी (लीटर, L में) इस नियम से चलता है: f(t) = {f}।","sw.tea":"गरम चाय का एक कप ठंडा होता है। t मिनट बाद उसका तापमान (°C में) इस नियम से चलता है: f(t) = {f}।","sw.plant":"एक पौधा बढ़ता है। t दिन बाद उसकी ऊँचाई (cm में) इस नियम से चलती है: f(t) = {f}।","sw.at":"t = {t} {xu} पर यह राशि ({q}) {y} {yu} है।","sw.idea":"<b>अवकलज</b> अभी इसी पल की परिवर्तन दर है: एक पल में यह राशि ({q}) कितनी तेज़ी से बदलती है। आलेख पर यह उस बिंदु पर वक्र का <b>ढाल</b> (खड़ापन) है।","sw.rateWave":"इस लहरदार नियम के लिए दर a × cos t − b × sin t है (t रेडियन में) = <b>{d} {ru}</b>।","sw.rate":"दर का नियम: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>।","sw.zero":"दर 0 है: इस पल यह राशि ({q}) नहीं बदल रही (वहाँ वक्र सपाट है)।","sw.up":"धनात्मक, इसलिए यह राशि ({q}) इस पल <b>बढ़ रही है</b>।","sw.down":"ऋणात्मक, इसलिए यह राशि ({q}) इस पल <b>घट रही है</b>।","sw.avg":"(t = 0 से अब तक की औसत दर {a} {ru} है।)","sw.try":"करके देखिए: समय t का स्लाइडर खिसकाइए और सुनहरी \"f′\" संख्या व वक्र पर ढाल वाली रेखा को बदलते देखिए।",
  "p.vw":"दृश्य","tpm.up":"गतिमान कण के रूप में: t = {t} पर v = {v} और a = {a} के चिह्न समान हैं, इसलिए चाल बढ़ रही है।","tpm.down":"गतिमान कण के रूप में: t = {t} पर v = {v} और a = {a} के चिह्न विपरीत हैं, इसलिए चाल घट रही है।","tpm.zero":"गतिमान कण के रूप में: t = {t} पर v = {v} और a = {a}; इनमें से एक 0 है, इसलिए इस क्षण चाल उस तरह नहीं बदल रही।","tlink":"जुड़े आलेख: जहाँ f′ = 0 हो और चिह्न बदले, वहाँ f का शिखर या गर्त है; जहाँ f′ > 0, f बढ़ता है; जहाँ f″ > 0, f′ बढ़ता है और f ऊपर मुड़ता है। तीनों देखने के लिए दृश्य f, f′, f″ पर बदलें।","qpm":"एक कण x(t) = t³ − 6t² + 9t (m, s) से चलता है। t = {t} s पर v और a ज्ञात करें और बताएँ कि चाल बढ़ रही है या घट रही है।","spm.up":"v और a के चिह्न समान ⇒ चाल बढ़ रही है।","spm.down":"v और a के चिह्न विपरीत ⇒ चाल घट रही है।","spm.zero":"v = 0 या a = 0 ⇒ इस क्षण दोनों में से कुछ नहीं।","qlink":"f(x) = x³ − {c}²·3x के लिए f′ और f″ से ज्ञात करें कि f का स्थानीय उच्चतम और निम्नतम कहाँ है।","alink":"x = −{c} पर स्थानीय उच्चतम, x = {c} पर स्थानीय निम्नतम",
  "name":"परिवर्तन की दर और अवकलज",
  "fsub":"अवकलज f′(t) स्पर्श रेखा की ढाल है: किसी एक क्षण पर f कितनी तेज़ी से बदल रहा है। घात नियम: d/dt (tⁿ) = n·tⁿ⁻¹।",
  "idea":"वक्र को बहुत पास से देखें तो वह सीधा लगता है। उस छोटे सीधे टुकड़े की ढाल ही उस क्षण पर परिवर्तन की दर है।",
  "p.a":"a (t² पद)","p.b":"b (t पद)","p.c":"c (प्रारंभिक मान)","p.x":"समय t",
  "ex.car":"🚗 कार का स्पीडोमीटर","ex.tank":"🚰 भरती हुई पानी की टंकी","ex.tea":"🍵 ठंडी होती चाय","ex.plant":"🌱 बढ़ता पौधा",
  "car.xl":"समय (s)","car.yl":"दूरी (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"दूरी",
  "tank.xl":"समय (मिनट)","tank.yl":"पानी (L)","tank.xu":"मिनट","tank.yu":"L","tank.ru":"L/मिनट","tank.q":"पानी की मात्रा",
  "tea.xl":"समय (मिनट)","tea.yl":"तापमान (°C)","tea.xu":"मिनट","tea.yu":"°C","tea.ru":"°C/मिनट","tea.q":"तापमान",
  "plant.xl":"समय (दिन)","plant.yl":"ऊँचाई (cm)","plant.xu":"दिन","plant.yu":"cm","plant.ru":"cm/दिन","plant.q":"ऊँचाई",
  "v.f":"नियम","v.d":"अवकलज","v.at":"t = {t} पर मान","v.rate":"अभी की दर f′(t)","v.avg":"t = 0 से औसत दर",
  "t1":"नियम: f(t) = {f}। इसका अवकलज f′(t) = {d} है।",
  "t2":"t = {t} {xu} पर: f′ = 2 × {a} × {t} + {b} = {r} {ru}।",
  "t3.up":"दर धनात्मक है, इसलिए इस समय {q} बढ़ रही है।",
  "t3.down":"दर ऋणात्मक है, इसलिए इस समय {q} घट रही है।",
  "t3.flat":"दर शून्य है: स्पर्श रेखा क्षैतिज है, इसलिए इस क्षण {q} नहीं बदल रही।",
  "t4.car":"स्पीडोमीटर ठीक यही दर दिखाता है: एक क्षण पर दूरी कितनी तेज़ी से बदल रही है। शुरुआत से औसत दर {avg} {ru} है।",
  "t4.tank":"पूछिए: एक मिनट के अंतर पर मीटर की दो रीडिंग से भरने की दर का अनुमान कैसे लगाएँगे? इसकी तुलना f′ से कीजिए।",
  "t4.tea":"गरम चाय पहले तेज़ी से और फिर धीरे-धीरे ठंडी होती है। पूछिए: कमरे के तापमान के पास पहुँचते-पहुँचते दर शून्य के पास क्यों आ जाती है?",
  "t4.plant":"पूछिए: अगर आप पौधे को रोज़ नापें, तो तालिका से उसकी बढ़ने की दर का अनुमान कैसे लगाएँगे? इसकी तुलना f′ से कीजिए।",
  "c.sec":"छेदक रेखा","c.tan":"स्पर्श रेखा",
  "q1":"बोर्ड पर: f(t) = {f}। t = {t} पर परिवर्तन की दर ज्ञात कीजिए।",
  "q2":"एक कार की दूरी s = {k}t² m है। t = {t} s पर स्पीडोमीटर क्या दिखाएगा?",
  "q3":"f(t) = {k}t³ का अवकलज निकालिए और f′({t}) ज्ञात कीजिए।",
  "q4":"एक गेंद ऊपर फेंकी जाती है: h = {u}t − 5t² m। उसकी चाल कब शून्य होगी (उड़ान का सबसे ऊँचा बिंदु)?",
  "a4":"t = {t} s, h = {h} m पर",
  "p.fn":"नियम का प्रकार","t2.trig":"t = {t} {xu} पर (कोण रेडियन में): f′(t) = {d} = {r} {ru}।","t5":"प्रयुक्त नियम: d/dt (tⁿ) = n·tⁿ⁻¹, योग का अवकलज अवकलजों का योग होता है, और अचर {c} का अवकलज 0 है।","t5.trig":"त्रिकोणमितीय नियम: d/dt (sin t) = cos t और d/dt (cos t) = −sin t; अचर {c} का अवकलज 0 है। वक्र जहाँ अपनी मध्य रेखा को काटता है, वहाँ ढाल सबसे अधिक होती है।","q5":"f(t) = {f} का अवकलन कीजिए और f′({t}) ज्ञात कीजिए।","q5t":"t = {t} पर f(t) = {k} tan t का अवकलज ज्ञात कीजिए।"
 },
 te:{
  "sw.car":"ఒక కారు రోడ్డుపై కదులుతుంది. t సెకన్ల తర్వాత దాని దూరం (m లో) ఈ నియమాన్ని అనుసరిస్తుంది: f(t) = {f}.","sw.tank":"ఒక ట్యాంక్ నీటితో నిండుతుంది. t నిమిషాల తర్వాత నీరు (లీటర్లు, L లో) ఈ నియమాన్ని అనుసరిస్తుంది: f(t) = {f}.","sw.tea":"ఒక కప్పు వేడి టీ చల్లబడుతుంది. t నిమిషాల తర్వాత దాని ఉష్ణోగ్రత (°C లో) ఈ నియమాన్ని అనుసరిస్తుంది: f(t) = {f}.","sw.plant":"ఒక మొక్క పెరుగుతుంది. t రోజుల తర్వాత దాని ఎత్తు (cm లో) ఈ నియమాన్ని అనుసరిస్తుంది: f(t) = {f}.","sw.at":"t = {t} {xu} వద్ద ఈ రాశి ({q}) విలువ {y} {yu}.","sw.idea":"<b>అవకలజం</b> అంటే ఈ క్షణంలో మార్పు రేటు: ఒక క్షణంలో ఈ రాశి ({q}) ఎంత వేగంగా మారుతుందో. రేఖాచిత్రంపై అది ఆ బిందువు వద్ద వక్రం యొక్క <b>వాలు</b> (నిటారుతనం).","sw.rateWave":"ఈ అల లాంటి నియమానికి రేటు a × cos t − b × sin t (t రేడియన్లలో) = <b>{d} {ru}</b>.","sw.rate":"రేటు నియమం: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>.","sw.zero":"రేటు 0: ఈ క్షణంలో ఈ రాశి ({q}) మారడం లేదు (అక్కడ వక్రం చదునుగా ఉంది).","sw.up":"ధనాత్మకం, కాబట్టి ఈ క్షణంలో ఈ రాశి ({q}) <b>పెరుగుతోంది</b>.","sw.down":"ఋణాత్మకం, కాబట్టి ఈ క్షణంలో ఈ రాశి ({q}) <b>తగ్గుతోంది</b>.","sw.avg":"(t = 0 నుంచి సగటు రేటు {a} {ru}.)","sw.try":"ప్రయత్నించండి: సమయం t స్లైడర్‌ను కదిలించి, బంగారు \"f′\" సంఖ్య, వక్రంపై వాలు రేఖ మారడం చూడండి.",
  "p.vw":"దృశ్యం","tpm.up":"కదిలే కణంగా: t = {t} వద్ద v = {v}, a = {a} ఒకే గుర్తు, కాబట్టి వడి పెరుగుతోంది.","tpm.down":"కదిలే కణంగా: t = {t} వద్ద v = {v}, a = {a} వ్యతిరేక గుర్తులు, కాబట్టి వడి తగ్గుతోంది.","tpm.zero":"కదిలే కణంగా: t = {t} వద్ద v = {v}, a = {a}; వాటిలో ఒకటి 0, కాబట్టి ఈ క్షణం వడి ఆ విధంగా మారడం లేదు.","tlink":"అనుసంధాన గ్రాఫ్‌లు: f′ = 0 అయి గుర్తు మారే చోట f కి శిఖరం లేదా లోయ; f′ > 0 చోట f పెరుగుతుంది; f″ > 0 చోట f′ పెరిగి f పైకి వంగుతుంది. మూడూ చూడటానికి దృశ్యాన్ని f, f′, f″ కి మార్చండి.","qpm":"ఒక కణం x(t) = t³ − 6t² + 9t (m, s) తో కదులుతుంది. t = {t} s వద్ద v, a కనుగొని, వడి పెరుగుతోందా తగ్గుతోందా చెప్పండి.","spm.up":"v, a ఒకే గుర్తు ⇒ వడి పెరుగుతోంది.","spm.down":"v, a వ్యతిరేక గుర్తులు ⇒ వడి తగ్గుతోంది.","spm.zero":"v = 0 లేదా a = 0 ⇒ ఈ క్షణం ఏదీ కాదు.","qlink":"f(x) = x³ − {c}²·3x కి f′, f″ వాడి f కి స్థానిక గరిష్ఠం, కనిష్ఠం ఎక్కడో కనుగొనండి.","alink":"x = −{c} వద్ద స్థానిక గరిష్ఠం, x = {c} వద్ద స్థానిక కనిష్ఠం",
  "name":"మార్పు రేటు, అవకలజాలు",
  "fsub":"అవకలజం f′(t) అంటే స్పర్శరేఖ వాలు: ఒక క్షణంలో f ఎంత వేగంగా మారుతోంది. ఘాత నియమం: d/dt (tⁿ) = n·tⁿ⁻¹.",
  "idea":"వక్రాన్ని దగ్గరగా చూస్తే అది సరళంగా కనిపిస్తుంది. ఆ చిన్న సరళ భాగం వాలే ఆ క్షణంలో మార్పు రేటు.",
  "p.a":"a (t² పదం)","p.b":"b (t పదం)","p.c":"c (ప్రారంభ విలువ)","p.x":"కాలం t",
  "ex.car":"🚗 కారు స్పీడోమీటర్","ex.tank":"🚰 నిండుతున్న నీటి ట్యాంకు","ex.tea":"🍵 చల్లారుతున్న టీ","ex.plant":"🌱 పెరుగుతున్న మొక్క",
  "car.xl":"కాలం (s)","car.yl":"దూరం (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"దూరం",
  "tank.xl":"కాలం (నిమిషాలు)","tank.yl":"నీరు (L)","tank.xu":"నిమిషాలు","tank.yu":"L","tank.ru":"L/నిమిషం","tank.q":"నీటి పరిమాణం",
  "tea.xl":"కాలం (నిమిషాలు)","tea.yl":"ఉష్ణోగ్రత (°C)","tea.xu":"నిమిషాలు","tea.yu":"°C","tea.ru":"°C/నిమిషం","tea.q":"ఉష్ణోగ్రత",
  "plant.xl":"కాలం (రోజులు)","plant.yl":"ఎత్తు (cm)","plant.xu":"రోజులు","plant.yu":"cm","plant.ru":"cm/రోజు","plant.q":"ఎత్తు",
  "v.f":"నియమం","v.d":"అవకలజం","v.at":"t = {t} వద్ద విలువ","v.rate":"ఇప్పటి రేటు f′(t)","v.avg":"t = 0 నుండి సగటు రేటు",
  "t1":"నియమం: f(t) = {f}. దీని అవకలజం f′(t) = {d}.",
  "t2":"t = {t} {xu} వద్ద: f′ = 2 × {a} × {t} + {b} = {r} {ru}.",
  "t3.up":"రేటు ధనాత్మకం, కాబట్టి ఈ క్షణంలో {q} పెరుగుతోంది.",
  "t3.down":"రేటు ఋణాత్మకం, కాబట్టి ఈ క్షణంలో {q} తగ్గుతోంది.",
  "t3.flat":"రేటు సున్నా: స్పర్శరేఖ సమాంతరంగా ఉంది, కాబట్టి ఈ క్షణంలో {q} మారడం లేదు.",
  "t4.car":"స్పీడోమీటర్ సరిగ్గా ఈ రేటునే చూపిస్తుంది: ఒక క్షణంలో దూరం ఎంత వేగంగా మారుతోంది. మొదలు నుండి సగటు రేటు {avg} {ru}.",
  "t4.tank":"అడగండి: ఒక నిమిషం తేడాతో మీటర్ రెండు రీడింగుల నుండి నిండే రేటును ఎలా అంచనా వేస్తారు? దానిని f′ తో పోల్చండి.",
  "t4.tea":"వేడి టీ మొదట వేగంగా, తర్వాత నెమ్మదిగా చల్లారుతుంది. అడగండి: గది ఉష్ణోగ్రతకు దగ్గరయ్యే కొద్దీ రేటు సున్నాకు ఎందుకు దగ్గరవుతుంది?",
  "t4.plant":"అడగండి: మొక్కను రోజూ కొలిస్తే, పట్టిక నుండి దాని పెరుగుదల రేటును ఎలా అంచనా వేస్తారు? దానిని f′ తో పోల్చండి.",
  "c.sec":"ఛేదనరేఖ","c.tan":"స్పర్శరేఖ",
  "q1":"బోర్డుపై: f(t) = {f}. t = {t} వద్ద మార్పు రేటు కనుగొనండి.",
  "q2":"ఒక కారు దూరం s = {k}t² m. t = {t} s వద్ద స్పీడోమీటర్ ఎంత చూపిస్తుంది?",
  "q3":"f(t) = {k}t³ కు అవకలజం కనుగొని f′({t}) లెక్కించండి.",
  "q4":"ఒక బంతిని పైకి విసిరారు: h = {u}t − 5t² m. దాని వేగం ఎప్పుడు సున్నా అవుతుంది (ఎగురుడులో అత్యున్నత బిందువు)?",
  "a4":"t = {t} s, h = {h} m వద్ద",
  "p.fn":"నియమ రకం","t2.trig":"t = {t} {xu} వద్ద (కోణాలు రేడియన్లలో): f′(t) = {d} = {r} {ru}.","t5":"వాడిన నియమాలు: d/dt (tⁿ) = n·tⁿ⁻¹, మొత్తానికి అవకలజం అవకలజాల మొత్తం, స్థిరాంకం {c} అవకలజం 0.","t5.trig":"త్రికోణమితి నియమాలు: d/dt (sin t) = cos t, d/dt (cos t) = −sin t; స్థిరాంకం {c} అవకలజం 0. వక్రం తన మధ్య రేఖను దాటే చోట వాలు అత్యధికం.","q5":"f(t) = {f} ను అవకలనం చేసి f′({t}) కనుగొనండి.","q5t":"t = {t} వద్ద f(t) = {k} tan t అవకలజం కనుగొనండి."
 },
 ta:{
  "sw.car":"ஒரு கார் சாலையில் செல்கிறது. t விநாடிகளுக்குப் பின் அதன் தூரம் (m இல்) இந்த விதியைப் பின்பற்றுகிறது: f(t) = {f}.","sw.tank":"ஒரு தொட்டி நீரால் நிரம்புகிறது. t நிமிடங்களுக்குப் பின் நீர் (லிட்டர், L இல்) இந்த விதியைப் பின்பற்றுகிறது: f(t) = {f}.","sw.tea":"ஒரு கோப்பைச் சூடான தேநீர் ஆறுகிறது. t நிமிடங்களுக்குப் பின் அதன் வெப்பநிலை (°C இல்) இந்த விதியைப் பின்பற்றுகிறது: f(t) = {f}.","sw.plant":"ஒரு செடி வளர்கிறது. t நாள்களுக்குப் பின் அதன் உயரம் (cm இல்) இந்த விதியைப் பின்பற்றுகிறது: f(t) = {f}.","sw.at":"t = {t} {xu} இல் இந்த அளவின் ({q}) மதிப்பு {y} {yu}.","sw.idea":"<b>வகைக்கெழு</b> என்பது இந்த நொடியின் மாறு வீதம்: ஒரு நொடியில் இந்த அளவு ({q}) எவ்வளவு வேகமாக மாறுகிறது. வரைபடத்தில் அது அந்தப் புள்ளியில் வளைவின் <b>சாய்வு</b> (செங்குத்துத் தன்மை).","sw.rateWave":"இந்த அலை போன்ற விதிக்கு வீதம் a × cos t − b × sin t (t ரேடியனில்) = <b>{d} {ru}</b>.","sw.rate":"வீதத்தின் விதி: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>.","sw.zero":"வீதம் 0: இந்த நொடியில் இந்த அளவு ({q}) மாறவில்லை (அங்கே வளைவு தட்டையாக உள்ளது).","sw.up":"நேர்மறை, எனவே இந்த நொடியில் இந்த அளவு ({q}) <b>கூடுகிறது</b>.","sw.down":"எதிர்மறை, எனவே இந்த நொடியில் இந்த அளவு ({q}) <b>குறைகிறது</b>.","sw.avg":"(t = 0 முதல் சராசரி வீதம் {a} {ru}.)","sw.try":"முயன்று பாருங்கள்: நேரம் t நகர்த்தியை நகர்த்தி, தங்க \"f′\" எண்ணும் வளைவின் மேல் சாய்வுக் கோடும் மாறுவதைப் பாருங்கள்.",
  "p.vw":"காட்சி","tpm.up":"நகரும் துகளாக: t = {t} இல் v = {v}, a = {a} ஒரே குறி, எனவே வேகம் கூடுகிறது.","tpm.down":"நகரும் துகளாக: t = {t} இல் v = {v}, a = {a} எதிர்க் குறிகள், எனவே வேகம் குறைகிறது.","tpm.zero":"நகரும் துகளாக: t = {t} இல் v = {v}, a = {a}; ஒன்று 0, எனவே இக்கணத்தில் வேகம் அவ்வாறு மாறவில்லை.","tlink":"இணைந்த வரைபடங்கள்: f′ = 0 ஆகிக் குறி மாறும் இடத்தில் f க்கு உச்சி அல்லது பள்ளம்; f′ > 0 இடத்தில் f ஏறுகிறது; f″ > 0 இடத்தில் f′ ஏறி f மேல்நோக்கி வளைகிறது. மூன்றையும் பார்க்கக் காட்சியை f, f′, f″ க்கு மாற்றுக.","qpm":"ஒரு துகள் x(t) = t³ − 6t² + 9t (m, s) படி நகர்கிறது. t = {t} s இல் v, a காண்க, வேகம் கூடுகிறதா குறைகிறதா என்று சொல்க.","spm.up":"v, a ஒரே குறி ⇒ வேகம் கூடுகிறது.","spm.down":"v, a எதிர்க் குறிகள் ⇒ வேகம் குறைகிறது.","spm.zero":"v = 0 அல்லது a = 0 ⇒ இக்கணத்தில் எதுவும் இல்லை.","qlink":"f(x) = x³ − {c}²·3x க்கு f′, f″ பயன்படுத்தி f இன் இடச் சார்பு பெருமம், சிறுமம் எங்கே என்று காண்க.","alink":"x = −{c} இல் இடச் சார்பு பெருமம், x = {c} இல் இடச் சார்பு சிறுமம்",
  "name":"மாறு வீதமும் வகைக்கெழுவும்",
  "fsub":"வகைக்கெழு f′(t) என்பது தொடுகோட்டின் சாய்வு: ஒரு கணத்தில் f எவ்வளவு வேகமாக மாறுகிறது. அடுக்கு விதி: d/dt (tⁿ) = n·tⁿ⁻¹.",
  "idea":"வளைவரையை மிக அருகில் பார்த்தால் அது நேராகத் தெரியும். அந்தச் சிறிய நேர்ப் பகுதியின் சாய்வே அந்தக் கணத்தின் மாறு வீதம்.",
  "p.a":"a (t² உறுப்பு)","p.b":"b (t உறுப்பு)","p.c":"c (தொடக்க மதிப்பு)","p.x":"நேரம் t",
  "ex.car":"🚗 காரின் வேகமானி","ex.tank":"🚰 நிரம்பும் நீர்த் தொட்டி","ex.tea":"🍵 ஆறும் தேநீர்","ex.plant":"🌱 வளரும் செடி",
  "car.xl":"நேரம் (s)","car.yl":"தொலைவு (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"தொலைவு",
  "tank.xl":"நேரம் (நிமிடம்)","tank.yl":"நீர் (L)","tank.xu":"நிமிடம்","tank.yu":"L","tank.ru":"L/நிமிடம்","tank.q":"நீரின் அளவு",
  "tea.xl":"நேரம் (நிமிடம்)","tea.yl":"வெப்பநிலை (°C)","tea.xu":"நிமிடம்","tea.yu":"°C","tea.ru":"°C/நிமிடம்","tea.q":"வெப்பநிலை",
  "plant.xl":"நேரம் (நாள்கள்)","plant.yl":"உயரம் (cm)","plant.xu":"நாள்கள்","plant.yu":"cm","plant.ru":"cm/நாள்","plant.q":"உயரம்",
  "v.f":"விதி","v.d":"வகைக்கெழு","v.at":"t = {t} இல் மதிப்பு","v.rate":"இப்போதைய வீதம் f′(t)","v.avg":"t = 0 முதல் சராசரி வீதம்",
  "t1":"விதி: f(t) = {f}. இதன் வகைக்கெழு f′(t) = {d}.",
  "t2":"t = {t} {xu} இல்: f′ = 2 × {a} × {t} + {b} = {r} {ru}.",
  "t3.up":"வீதம் நேர்மறை, எனவே இப்போது {q} கூடுகிறது.",
  "t3.down":"வீதம் எதிர்மறை, எனவே இப்போது {q} குறைகிறது.",
  "t3.flat":"வீதம் பூஜ்ஜியம்: தொடுகோடு கிடைமட்டம், எனவே இந்தக் கணத்தில் {q} மாறவில்லை.",
  "t4.car":"வேகமானி சரியாக இந்த வீதத்தையே காட்டுகிறது: ஒரு கணத்தில் தொலைவு எவ்வளவு வேகமாக மாறுகிறது. தொடக்கம் முதல் சராசரி {avg} {ru}.",
  "t4.tank":"கேளுங்கள்: ஒரு நிமிட இடைவெளியில் மீட்டரின் இரண்டு அளவீடுகளிலிருந்து நிரம்பும் வீதத்தை எப்படி மதிப்பிடுவீர்கள்? அதை f′ உடன் ஒப்பிடுங்கள்.",
  "t4.tea":"சூடான தேநீர் முதலில் வேகமாகவும் பிறகு மெதுவாகவும் ஆறுகிறது. கேளுங்கள்: அறை வெப்பநிலையை நெருங்கும்போது வீதம் ஏன் பூஜ்ஜியத்தை நெருங்குகிறது?",
  "t4.plant":"கேளுங்கள்: செடியைத் தினமும் அளந்தால், அட்டவணையிலிருந்து அதன் வளர்ச்சி வீதத்தை எப்படி மதிப்பிடுவீர்கள்? அதை f′ உடன் ஒப்பிடுங்கள்.",
  "c.sec":"வெட்டுக்கோடு","c.tan":"தொடுகோடு",
  "q1":"பலகையில்: f(t) = {f}. t = {t} இல் மாறு வீதத்தைக் காண்க.",
  "q2":"ஒரு காரின் தொலைவு s = {k}t² m. t = {t} s இல் வேகமானி என்ன காட்டும்?",
  "q3":"f(t) = {k}t³ இன் வகைக்கெழுவைக் கண்டு f′({t}) ஐக் கணக்கிடுக.",
  "q4":"ஒரு பந்து மேலே எறியப்படுகிறது: h = {u}t − 5t² m. அதன் வேகம் எப்போது பூஜ்ஜியம் ஆகும் (பறப்பின் உச்சி)?",
  "a4":"t = {t} s, h = {h} m இல்",
  "p.fn":"விதியின் வகை","t2.trig":"t = {t} {xu} இல் (கோணங்கள் ரேடியனில்): f′(t) = {d} = {r} {ru}.","t5":"பயன்படுத்திய விதிகள்: d/dt (tⁿ) = n·tⁿ⁻¹, கூட்டலின் வகைக்கெழு வகைக்கெழுக்களின் கூட்டல், மாறிலி {c} இன் வகைக்கெழு 0.","t5.trig":"முக்கோணவியல் விதிகள்: d/dt (sin t) = cos t, d/dt (cos t) = −sin t; மாறிலி {c} இன் வகைக்கெழு 0. வளைவரை தன் நடுக்கோட்டைக் கடக்கும் இடத்தில் சாய்வு மிக அதிகம்.","q5":"f(t) = {f} ஐ வகையிட்டு f′({t}) ஐக் காண்க.","q5t":"t = {t} இல் f(t) = {k} tan t இன் வகைக்கெழுவைக் காண்க."
 },
 kn:{
  "sw.car":"ಒಂದು ಕಾರು ರಸ್ತೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. t ಸೆಕೆಂಡುಗಳ ನಂತರ ಅದರ ದೂರ (m ನಲ್ಲಿ) ಈ ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: f(t) = {f}.","sw.tank":"ಒಂದು ಟ್ಯಾಂಕ್ ನೀರಿನಿಂದ ತುಂಬುತ್ತದೆ. t ನಿಮಿಷಗಳ ನಂತರ ನೀರು (ಲೀಟರ್, L ನಲ್ಲಿ) ಈ ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: f(t) = {f}.","sw.tea":"ಒಂದು ಕಪ್ ಬಿಸಿ ಚಹಾ ತಣ್ಣಗಾಗುತ್ತದೆ. t ನಿಮಿಷಗಳ ನಂತರ ಅದರ ತಾಪ (°C ನಲ್ಲಿ) ಈ ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: f(t) = {f}.","sw.plant":"ಒಂದು ಸಸ್ಯ ಬೆಳೆಯುತ್ತದೆ. t ದಿನಗಳ ನಂತರ ಅದರ ಎತ್ತರ (cm ನಲ್ಲಿ) ಈ ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: f(t) = {f}.","sw.at":"t = {t} {xu} ನಲ್ಲಿ ಈ ಪರಿಮಾಣದ ({q}) ಮೌಲ್ಯ {y} {yu}.","sw.idea":"<b>ಅವಕಲಜ</b> ಎಂದರೆ ಈ ಕ್ಷಣದ ಬದಲಾವಣೆಯ ದರ: ಒಂದು ಕ್ಷಣದಲ್ಲಿ ಈ ಪರಿಮಾಣ ({q}) ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ. ನಕ್ಷೆಯಲ್ಲಿ ಅದು ಆ ಬಿಂದುವಿನಲ್ಲಿ ವಕ್ರರೇಖೆಯ <b>ಇಳಿಜಾರು</b> (ಕಡಿದಾದತನ).","sw.rateWave":"ಈ ಅಲೆಯಂಥ ನಿಯಮಕ್ಕೆ ದರ a × cos t − b × sin t (t ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ) = <b>{d} {ru}</b>.","sw.rate":"ದರದ ನಿಯಮ: 2 × a × t + b = 2 × {a} × {t} + {b} = <b>{d} {ru}</b>.","sw.zero":"ದರ 0: ಈ ಕ್ಷಣದಲ್ಲಿ ಈ ಪರಿಮಾಣ ({q}) ಬದಲಾಗುತ್ತಿಲ್ಲ (ಅಲ್ಲಿ ವಕ್ರರೇಖೆ ಚಪ್ಪಟೆಯಾಗಿದೆ).","sw.up":"ಧನಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣದಲ್ಲಿ ಈ ಪರಿಮಾಣ ({q}) <b>ಹೆಚ್ಚುತ್ತಿದೆ</b>.","sw.down":"ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣದಲ್ಲಿ ಈ ಪರಿಮಾಣ ({q}) <b>ಕಡಿಮೆಯಾಗುತ್ತಿದೆ</b>.","sw.avg":"(t = 0 ರಿಂದ ಸರಾಸರಿ ದರ {a} {ru}.)","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯ t ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚಿನ್ನದ \"f′\" ಸಂಖ್ಯೆ ಮತ್ತು ವಕ್ರರೇಖೆಯ ಮೇಲಿನ ಇಳಿಜಾರು ರೇಖೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "p.vw":"ನೋಟ","tpm.up":"ಚಲಿಸುವ ಕಣವಾಗಿ: t = {t} ನಲ್ಲಿ v = {v}, a = {a} ಒಂದೇ ಚಿಹ್ನೆ, ಆದ್ದರಿಂದ ಜವ ಹೆಚ್ಚುತ್ತಿದೆ.","tpm.down":"ಚಲಿಸುವ ಕಣವಾಗಿ: t = {t} ನಲ್ಲಿ v = {v}, a = {a} ವಿರುದ್ಧ ಚಿಹ್ನೆಗಳು, ಆದ್ದರಿಂದ ಜವ ಕಡಿಮೆಯಾಗುತ್ತಿದೆ.","tpm.zero":"ಚಲಿಸುವ ಕಣವಾಗಿ: t = {t} ನಲ್ಲಿ v = {v}, a = {a}; ಒಂದು 0, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣ ಜವ ಆ ರೀತಿ ಬದಲಾಗುತ್ತಿಲ್ಲ.","tlink":"ಜೋಡಿತ ನಕ್ಷೆಗಳು: f′ = 0 ಆಗಿ ಚಿಹ್ನೆ ಬದಲಾಗುವಲ್ಲಿ f ಗೆ ಶಿಖರ ಅಥವಾ ತಗ್ಗು; f′ > 0 ಇರುವಲ್ಲಿ f ಏರುತ್ತದೆ; f″ > 0 ಇರುವಲ್ಲಿ f′ ಏರಿ f ಮೇಲಕ್ಕೆ ಬಾಗುತ್ತದೆ. ಮೂರನ್ನೂ ನೋಡಲು ನೋಟವನ್ನು f, f′, f″ ಗೆ ಬದಲಿಸಿ.","qpm":"ಒಂದು ಕಣ x(t) = t³ − 6t² + 9t (m, s) ಪ್ರಕಾರ ಚಲಿಸುತ್ತದೆ. t = {t} s ನಲ್ಲಿ v, a ಕಂಡುಹಿಡಿದು ಜವ ಹೆಚ್ಚುತ್ತಿದೆಯೇ ಕಡಿಮೆಯಾಗುತ್ತಿದೆಯೇ ತಿಳಿಸಿ.","spm.up":"v, a ಒಂದೇ ಚಿಹ್ನೆ ⇒ ಜವ ಹೆಚ್ಚುತ್ತಿದೆ.","spm.down":"v, a ವಿರುದ್ಧ ಚಿಹ್ನೆ ⇒ ಜವ ಕಡಿಮೆಯಾಗುತ್ತಿದೆ.","spm.zero":"v = 0 ಅಥವಾ a = 0 ⇒ ಈ ಕ್ಷಣ ಯಾವುದೂ ಅಲ್ಲ.","qlink":"f(x) = x³ − {c}²·3x ಗೆ f′ ಮತ್ತು f″ ಬಳಸಿ f ನ ಸ್ಥಳೀಯ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ಎಲ್ಲಿವೆ ಕಂಡುಹಿಡಿಯಿರಿ.","alink":"x = −{c} ನಲ್ಲಿ ಸ್ಥಳೀಯ ಗರಿಷ್ಠ, x = {c} ನಲ್ಲಿ ಸ್ಥಳೀಯ ಕನಿಷ್ಠ",
  "name":"ಬದಲಾವಣೆಯ ದರ ಮತ್ತು ಅವಕಲಜಗಳು",
  "fsub":"ಅವಕಲಜ f′(t) ಎಂದರೆ ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು: ಒಂದು ಕ್ಷಣದಲ್ಲಿ f ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತಿದೆ. ಘಾತ ನಿಯಮ: d/dt (tⁿ) = n·tⁿ⁻¹.",
  "idea":"ವಕ್ರವನ್ನು ತುಂಬಾ ಹತ್ತಿರದಿಂದ ನೋಡಿದರೆ ಅದು ನೇರವಾಗಿ ಕಾಣುತ್ತದೆ. ಆ ಚಿಕ್ಕ ನೇರ ತುಂಡಿನ ಇಳಿಜಾರೇ ಆ ಕ್ಷಣದ ಬದಲಾವಣೆಯ ದರ.",
  "p.a":"a (t² ಪದ)","p.b":"b (t ಪದ)","p.c":"c (ಆರಂಭಿಕ ಮೌಲ್ಯ)","p.x":"ಕಾಲ t",
  "ex.car":"🚗 ಕಾರಿನ ವೇಗಮಾಪಕ","ex.tank":"🚰 ತುಂಬುತ್ತಿರುವ ನೀರಿನ ಟ್ಯಾಂಕ್","ex.tea":"🍵 ತಣ್ಣಗಾಗುತ್ತಿರುವ ಚಹಾ","ex.plant":"🌱 ಬೆಳೆಯುತ್ತಿರುವ ಸಸಿ",
  "car.xl":"ಕಾಲ (s)","car.yl":"ದೂರ (m)","car.xu":"s","car.yu":"m","car.ru":"m/s","car.q":"ದೂರ",
  "tank.xl":"ಕಾಲ (ನಿಮಿಷ)","tank.yl":"ನೀರು (L)","tank.xu":"ನಿಮಿಷ","tank.yu":"L","tank.ru":"L/ನಿಮಿಷ","tank.q":"ನೀರಿನ ಪ್ರಮಾಣ",
  "tea.xl":"ಕಾಲ (ನಿಮಿಷ)","tea.yl":"ತಾಪಮಾನ (°C)","tea.xu":"ನಿಮಿಷ","tea.yu":"°C","tea.ru":"°C/ನಿಮಿಷ","tea.q":"ತಾಪಮಾನ",
  "plant.xl":"ಕಾಲ (ದಿನಗಳು)","plant.yl":"ಎತ್ತರ (cm)","plant.xu":"ದಿನಗಳು","plant.yu":"cm","plant.ru":"cm/ದಿನ","plant.q":"ಎತ್ತರ",
  "v.f":"ನಿಯಮ","v.d":"ಅವಕಲಜ","v.at":"t = {t} ಆದಾಗ ಮೌಲ್ಯ","v.rate":"ಈಗಿನ ದರ f′(t)","v.avg":"t = 0 ಇಂದ ಸರಾಸರಿ ದರ",
  "t1":"ನಿಯಮ: f(t) = {f}. ಇದರ ಅವಕಲಜ f′(t) = {d}.",
  "t2":"t = {t} {xu} ಆದಾಗ: f′ = 2 × {a} × {t} + {b} = {r} {ru}.",
  "t3.up":"ದರ ಧನಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣದಲ್ಲಿ {q} ಹೆಚ್ಚುತ್ತಿದೆ.",
  "t3.down":"ದರ ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣದಲ್ಲಿ {q} ಕಡಿಮೆಯಾಗುತ್ತಿದೆ.",
  "t3.flat":"ದರ ಸೊನ್ನೆ: ಸ್ಪರ್ಶಕ ಸಮತಲವಾಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಣದಲ್ಲಿ {q} ಬದಲಾಗುತ್ತಿಲ್ಲ.",
  "t4.car":"ವೇಗಮಾಪಕ ನಿಖರವಾಗಿ ಈ ದರವನ್ನೇ ತೋರಿಸುತ್ತದೆ: ಒಂದು ಕ್ಷಣದಲ್ಲಿ ದೂರ ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತಿದೆ. ಆರಂಭದಿಂದ ಸರಾಸರಿ {avg} {ru}.",
  "t4.tank":"ಕೇಳಿ: ಒಂದು ನಿಮಿಷದ ಅಂತರದ ಮೀಟರ್‌ನ ಎರಡು ಓದುವಿಕೆಗಳಿಂದ ತುಂಬುವ ದರವನ್ನು ಹೇಗೆ ಅಂದಾಜಿಸುತ್ತೀರಿ? ಅದನ್ನು f′ ಜೊತೆ ಹೋಲಿಸಿ.",
  "t4.tea":"ಬಿಸಿ ಚಹಾ ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ. ಕೇಳಿ: ಕೋಣೆಯ ತಾಪಮಾನ ಹತ್ತಿರವಾದಂತೆ ದರ ಸೊನ್ನೆಯ ಹತ್ತಿರ ಏಕೆ ಬರುತ್ತದೆ?",
  "t4.plant":"ಕೇಳಿ: ಸಸಿಯನ್ನು ಪ್ರತಿದಿನ ಅಳೆದರೆ, ಕೋಷ್ಟಕದಿಂದ ಅದರ ಬೆಳವಣಿಗೆಯ ದರವನ್ನು ಹೇಗೆ ಅಂದಾಜಿಸುತ್ತೀರಿ? ಅದನ್ನು f′ ಜೊತೆ ಹೋಲಿಸಿ.",
  "c.sec":"ಛೇದಕ","c.tan":"ಸ್ಪರ್ಶಕ",
  "q1":"ಫಲಕದಲ್ಲಿ: f(t) = {f}. t = {t} ಆದಾಗ ಬದಲಾವಣೆಯ ದರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಕಾರಿನ ದೂರ s = {k}t² m. t = {t} s ಆದಾಗ ವೇಗಮಾಪಕ ಏನು ತೋರಿಸುತ್ತದೆ?",
  "q3":"f(t) = {k}t³ ಅನ್ನು ಅವಕಲಿಸಿ ಮತ್ತು f′({t}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಚೆಂಡನ್ನು ಮೇಲಕ್ಕೆ ಎಸೆಯಲಾಗಿದೆ: h = {u}t − 5t² m. ಅದರ ವೇಗ ಯಾವಾಗ ಸೊನ್ನೆ (ಹಾರಾಟದ ಅತ್ಯುನ್ನತ ಬಿಂದು)?",
  "a4":"t = {t} s, h = {h} m ನಲ್ಲಿ",
  "p.fn":"ನಿಯಮದ ಬಗೆ","t2.trig":"t = {t} {xu} ಯಲ್ಲಿ (ಕೋನಗಳು ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ): f′(t) = {d} = {r} {ru}.","t5":"ಬಳಸಿದ ನಿಯಮಗಳು: d/dt (tⁿ) = n·tⁿ⁻¹, ಮೊತ್ತದ ಅವಕಲಜ ಅವಕಲಜಗಳ ಮೊತ್ತ, ಸ್ಥಿರಾಂಕ {c} ನ ಅವಕಲಜ 0.","t5.trig":"ತ್ರಿಕೋನಮಿತಿ ನಿಯಮಗಳು: d/dt (sin t) = cos t, d/dt (cos t) = −sin t; ಸ್ಥಿರಾಂಕ {c} ನ ಅವಕಲಜ 0. ವಕ್ರರೇಖೆ ತನ್ನ ಮಧ್ಯರೇಖೆಯನ್ನು ದಾಟುವಲ್ಲಿ ಇಳಿಜಾರು ಅತಿ ಹೆಚ್ಚು.","q5":"f(t) = {f} ಅನ್ನು ಅವಕಲನ ಮಾಡಿ f′({t}) ಕಂಡುಹಿಡಿಯಿರಿ.","q5t":"t = {t} ಆದಾಗ f(t) = {k} tan t ನ ಅವಕಲಜ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{lkw:["f, f′ and f″", "f' and f''", "graphs of f", "particle motion", "speeding up", "slowing down"],law:["derivative","differentiat","rate of change","d/dt","dy/dx","ds/dt","tangent line","tangent to the curve","instantaneous","how fast is it"],
    ex:{car:["car","speedometer"],tank:["tank","filling","litres per minute"],tea:["tea ","cup of tea","cooling","cools"],plant:["plant","plant height"]},
    param:{x:["time"]},
    db:["derivative","differentiat","rate of change","tangent line","tangent to the curve","instantaneous","speedometer","filling rate","how fast is it cooling","cooling rate"]},
  es:{lkw:["gráficas de f"],law:["derivada","razón de cambio","tasa de cambio","recta tangente","instantáne"],
    ex:{car:["auto","coche","carro","velocímetro"],tank:["tanque","se llena","llenado"],tea:["té ","se enfría","enfriamiento"],plant:["planta","crece"]},
    db:["derivada","razón de cambio","tasa de cambio","recta tangente","instantáne","velocímetro","qué tan rápido se"]},
  hi:{lkw:["f, f′, f″ के आलेख", "कण की गति"],law:["अवकलज","अवकलन","परिवर्तन की दर","स्पर्श रेखा"],
    ex:{car:["कार","स्पीडोमीटर"],tank:["टंकी","टैंक","भरने की दर"],tea:["चाय","ठंडा"],plant:["पौधा","पौधे"]},
    db:["अवकलज","अवकलन","परिवर्तन की दर","स्पर्श रेखा","स्पीडोमीटर","ठंडा होने की दर","भरने की दर"]},
  te:{lkw:["f, f′, f″ గ్రాఫ్", "కణ చలనం"],law:["అవకలజ","అవకలనం","మార్పు రేటు","స్పర్శరేఖ"],
    ex:{car:["కారు","స్పీడోమీటర్"],tank:["ట్యాంకు","ట్యాంక్","నిండే"],tea:["టీ ","చల్లారు","చల్లబడ"],plant:["మొక్క"]},
    db:["అవకలజ","అవకలనం","మార్పు రేటు","స్పర్శరేఖ","స్పీడోమీటర్","నిండే రేటు","చల్లారే రేటు"]},
  ta:{lkw:["f, f′, f″ வரைபட", "துகள் இயக்கம்"],law:["வகைக்கெழு","வகையிடல்","மாறு வீதம்","தொடுகோடு"],
    ex:{car:["கார்","வேகமானி"],tank:["தொட்டி","நிரம்ப"],tea:["தேநீர்","ஆறும்"],plant:["செடி"]},
    db:["வகைக்கெழு","வகையிடல்","மாறு வீதம்","தொடுகோடு","வேகமானி","நிரம்பும் வீதம்","ஆறும் வீதம்"]},
  kn:{lkw:["f, f′, f″ ನಕ್ಷೆ", "ಕಣದ ಚಲನೆ"],law:["ಅವಕಲಜ","ಅವಕಲನ","ಬದಲಾವಣೆಯ ದರ","ಸ್ಪರ್ಶಕ"],
    ex:{car:["ಕಾರಿನ","ಕಾರು","ವೇಗಮಾಪಕ"],tank:["ಟ್ಯಾಂಕ್","ತುಂಬು"],tea:["ಚಹಾ","ತಣ್ಣಗ"],plant:["ಸಸಿ","ಗಿಡ"]},
    db:["ಅವಕಲಜ","ಅವಕಲನ","ಬದಲಾವಣೆಯ ದರ","ಸ್ಪರ್ಶಕ","ವೇಗಮಾಪಕ","ತುಂಬುವ ದರ","ತಣ್ಣಗಾಗುವ ದರ"]}
}
});
})(window.TB);
