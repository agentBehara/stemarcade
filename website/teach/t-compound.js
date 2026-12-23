// Compound-Angle & Multiple-Angle Formulae — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='compound', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const FS=['sin','cos','tan'], OPS=['x + y','x − y','2x','3x','x ÷ 2','a cos x + b sin x'];
// op 6, harmonic (wave) form: a cos x + b sin x = R cos(x − α), R = √(a² + b²), tan α = b ÷ a with α in the quadrant of (a, b)
const hrm=(a,b)=>{ const R=Math.hypot(a,b); let al=Math.atan2(b,a)/RAD; if(al<0) al+=360; return {R,al}; };
const fOf=p=>Math.max(0,FS.indexOf(p.f)), oOf=p=>Math.max(0,OPS.indexOf(p.op));   // unknown values → sin, x + y
const z=v=>Math.abs(v)<1e-12?0:v;   // no "-0"
const TN=a=>{ const c=Math.cos(a*RAD); return Math.abs(c)<1e-9?NaN:z(Math.tan(a*RAD)); };   // tan, undefined at 90°, 270° …
const d3=v=>fmt(v,3), pr=v=>isFinite(v)?'('+d3(v)+')':'(—)', tn=v=>isFinite(v)&&v<0?'('+d3(v)+')':d3(v);
// the formula for each function × angle, as text, and its value from sin x, cos x, tan x, sin y …
const FL=[['sin(x + y) = sin x cos y + cos x sin y','sin(x − y) = sin x cos y − cos x sin y','sin 2x = 2 sin x cos x','sin 3x = 3 sin x − 4 sin³x','sin(x ÷ 2) = ±√((1 − cos x) ÷ 2)'],
  ['cos(x + y) = cos x cos y − sin x sin y','cos(x − y) = cos x cos y + sin x sin y','cos 2x = cos²x − sin²x = 1 − 2 sin²x','cos 3x = 4 cos³x − 3 cos x','cos(x ÷ 2) = ±√((1 + cos x) ÷ 2)'],
  ['tan(x + y) = (tan x + tan y) ÷ (1 − tan x tan y)','tan(x − y) = (tan x − tan y) ÷ (1 + tan x tan y)','tan 2x = 2 tan x ÷ (1 − tan²x)','tan 3x = (3 tan x − tan³x) ÷ (1 − 3 tan²x)','tan(x ÷ 2) = (1 − cos x) ÷ sin x']];
const EXPR=[['sin(x + y)','sin(x − y)','sin 2x','sin 3x','sin(x ÷ 2)'],['cos(x + y)','cos(x − y)','cos 2x','cos 3x','cos(x ÷ 2)'],['tan(x + y)','tan(x − y)','tan 2x','tan 3x','tan(x ÷ 2)']];
const LOOK={robot:{ic:'🤖',col:'#ff7043'},solar:{ic:'☀️',col:'#fbc02d'},kick:{ic:'⚽',col:'#43a047'},roads:{ic:'🛣️',col:'#78909c'}};
TB.topic({
id:ID, subj:'math', ord:80, short:"sin(x + y) = sin x cos y + cos x sin y",
hint:["angle"],
// sin(x + y), cos(A − B), tan 2x, sin 3θ, sin(45° + 30°) and compound/double/triple-angle words (beat sin²θ + cos²θ = 1 and the equation topics)
route:[{re:'harmonic form|wave (function|form)|r\\s*cos\\s*\\(\\s*[xθ]\\s*[-−+]\\s*(α|a|alpha)|\\d\\s*cos\\s*[xθ]\\s*[+\\-−]\\s*\\d*\\s*sin\\s*[xθ]|forma arm[oó]nica|हार्मोनिक रूप|తరంగ ప్రమేయ|அலைச் சார்பு|ಅಲೆ ಫಲನ',s:30},{re:'(sin|cos|tan)\\s*\\(\\s*[a-zθαβ]\\s*[+\\-−]\\s*[a-zθαβ]\\s*\\)|(sin|cos|tan)\\s*\\(\\s*[a-zθα]\\s*[/÷]\\s*2\\s*\\)|(sin|cos|tan)\\s*[23]\\s*[a-zθα]\\b(?!\\s*[/÷])|(sin|cos|tan)\\s*\\d+\\s*°?\\s*(as|=)\\s*(sin|cos|tan)?\\s*\\(\\s*\\d+\\s*°?\\s*[+\\-−]',kw:'cmw',s:16}],
formula:'sin(x ± y) = sin x cos y ± cos x sin y',
params:{ x:{l:'p.x',u:'°',min:0,max:360,step:1,kind:'angle'}, y:{l:'p.y',u:'°',min:0,max:360,step:1,kind:'angle'}, f:{l:'p.f',choice:FS}, op:{l:'p.op',choice:OPS}, a:{l:'p.ha',u:'',min:-10,max:10,step:1}, b:{l:'p.hb',u:'',min:-10,max:10,step:1} },
examples:[
  {id:'robot',set:{x:30,y:45,f:'sin',op:'x + y',a:3,b:4}},
  {id:'solar',set:{x:60,y:30,f:'cos',op:'x − y',a:3,b:4}},
  {id:'kick',set:{x:30,y:15,f:'sin',op:'2x',a:3,b:4}},
  {id:'roads',set:{x:60,y:15,f:'tan',op:'x − y',a:3,b:4}},
  {id:'tide',set:{x:60,y:15,f:'cos',op:'a cos x + b sin x',a:3,b:4}}
],
calc(p){ const fi=fOf(p), oi=oOf(p), x=clamp(+p.x||0,0,360), y=clamp(+p.y||0,0,360);
  if(oi===5){ let a=Math.round(+p.a||0), b=Math.round(+p.b||0); if(!a&&!b) a=1; const H=hrm(a,b), v=a*Math.cos(x*RAD)+b*Math.sin(x*RAD); return {fi,oi,x,y,a,b,R:H.R,al:H.al,v:z(v),mx:H.al,mn:(H.al+180)%360}; }
  const sx=z(Math.sin(x*RAD)), cx=z(Math.cos(x*RAD)), sy=z(Math.sin(y*RAD)), cy=z(Math.cos(y*RAD)), tx_=TN(x), ty=TN(y);
  const T=oi===0?x+y:oi===1?x-y:oi===2?2*x:oi===3?3*x:x/2;
  let num, v;   // the worked line with numbers, and the value it gives
  if(oi===4){ const h=T*RAD, sg=u=>u<-1e-12?'−':'+';   // half angle: the sign comes from the quadrant of x ÷ 2
    if(fi===0){ v=(Math.sin(h)<0?-1:1)*Math.sqrt(Math.max(0,(1-cx)/2)); num=`${sg(Math.sin(h))}√((1 − ${d3(cx)}) ÷ 2)`; }
    else if(fi===1){ v=(Math.cos(h)<0?-1:1)*Math.sqrt(Math.max(0,(1+cx)/2)); num=`${sg(Math.cos(h))}√((1 + ${d3(cx)}) ÷ 2)`; }
    else { v=Math.abs(sx)<1e-12?(Math.abs(1-cx)<1e-12?0:NaN):(1-cx)/sx; num=`(1 − ${tn(cx)}) ÷ ${tn(sx)}`; } }
  else if(fi===0){ v=[sx*cy+cx*sy,sx*cy-cx*sy,2*sx*cx,3*sx-4*sx*sx*sx][oi]; num=[`${pr(sx)}${pr(cy)} + ${pr(cx)}${pr(sy)}`,`${pr(sx)}${pr(cy)} − ${pr(cx)}${pr(sy)}`,`2${pr(sx)}${pr(cx)}`,`3${pr(sx)} − 4${pr(sx)}³`][oi]; }
  else if(fi===1){ v=[cx*cy-sx*sy,cx*cy+sx*sy,cx*cx-sx*sx,4*cx*cx*cx-3*cx][oi]; num=[`${pr(cx)}${pr(cy)} − ${pr(sx)}${pr(sy)}`,`${pr(cx)}${pr(cy)} + ${pr(sx)}${pr(sy)}`,`${pr(cx)}² − ${pr(sx)}²`,`4${pr(cx)}³ − 3${pr(cx)}`][oi]; }
  else { const dn=[1-tx_*ty,1+tx_*ty,1-tx_*tx_,1-3*tx_*tx_][oi], nu=[tx_+ty,tx_-ty,2*tx_,3*tx_-tx_*tx_*tx_][oi]; v=Math.abs(dn)<1e-9||!isFinite(dn)?NaN:nu/dn;
    num=[`(${tn(tx_)} + ${tn(ty)}) ÷ (1 − ${tn(tx_)} × ${tn(ty)})`,`(${tn(tx_)} − ${tn(ty)}) ÷ (1 + ${tn(tx_)} × ${tn(ty)})`,`2 × ${tn(tx_)} ÷ (1 − ${tn(tx_)}²)`,`(3 × ${tn(tx_)} − ${tn(tx_)}³) ÷ (1 − 3 × ${tn(tx_)}²)`][oi]; }
  const direct=fi===0?z(Math.sin(T*RAD)):fi===1?z(Math.cos(T*RAD)):TN(T); if(fi===2&&!isFinite(direct)) v=NaN; v=isFinite(v)?z(v):NaN;
  const fx=[sx,cx,tx_][fi], naive=oi===0?[sx+sy,cx+cy,tx_+ty][fi]:oi===1?[sx-sy,cx-cy,tx_-ty][fi]:oi===2?2*fx:oi===3?3*fx:fx/2;
  return {fi,oi,x,y,sx,cx,sy,cy,tx:tx_,ty,T,v,direct,naive:isFinite(naive)?z(naive):NaN,fl:FL[fi][oi],num,expr:EXPR[fi][oi],fn:FS[fi],
    sxy:z(Math.sin((x+y)*RAD)),cxmy:z(Math.cos((x-y)*RAD)),s2x:z(Math.sin(2*x*RAD)),tmy:TN(x-y)}; },
vals(p,r,ex){ if(r.oi===5) return [['a, b',r.a+', '+r.b],['R = √(a² + b²)',fmt(r.R,3)],['α',fmt(r.al,2)+'°'],[tx('v.hf'),r.a+' cos x '+(r.b<0?'− ':'+ ')+Math.abs(r.b)+' sin x = '+fmt(r.R,3)+' cos(x − '+fmt(r.al,2)+'°)'],['x',fmt(r.x)+'°'],[tx('v.val'),d3(r.v)],[tx('v.mxmn'),'±'+fmt(r.R,3)+' ('+fmt(r.mx,1)+'°, '+fmt(r.mn,1)+'°)']];
  const rows=[['x',fmt(r.x)+'°']]; if(r.oi<2) rows.push(['y',fmt(r.y)+'°']);
  rows.push([tx('v.ang'),OPS[r.oi]+' = '+fmt(r.T)+'°'],['sin x, cos x',d3(r.sx)+', '+d3(r.cx)]); if(r.oi<2) rows.push(['sin y, cos y',d3(r.sy)+', '+d3(r.cy)]);
  rows.push([tx('v.form'),r.expr+' = '+d3(r.v)],[tx('v.dir'),r.fn+' '+fmt(r.T)+'° = '+d3(r.direct)]); return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), T=fmt(r.T).replace(/^-/,'−'), x=fmt(r.x), y=fmt(r.y), m=v=>isFinite(v)?d3(v).replace(/^-/,'−'):S('undef');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  if(r.oi===5){ out.push(S('waves',{a:r.a,sg:r.b<0?'−':'+',b:Math.abs(r.b)}));
    out.push(S('oneWave'));
    out.push(S('R',{a2:r.a*r.a,b2:r.b*r.b,R:fmt(r.R,3),al:fmt(r.al,2)}));
    out.push(S('at',{x,v:m(r.v),mx:fmt(r.mx,1)}));
    out.push(S('tryW')); return out; }
  out.push(S(['robot','solar','kick','roads','tide'].includes(ex.id)?ex.id:'tide',{x,y})+' '+S('need',{e:r.expr,op:OPS[r.oi],T}));
  out.push(S(r.oi<2?'careXY':'careX',{fn:r.fn}));
  out.push(S('rule',{fl:r.fl,num:r.num,v:m(r.v)}));
  out.push(isFinite(r.naive)&&isFinite(r.v)&&Math.abs(r.naive-r.v)>0.0005?S('wrong',{w:m(r.naive),fn:r.fn,T,d:m(r.direct)}):S('same',{fn:r.fn,T,d:m(r.direct)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.oi===5){ const o={a:r.a,b:r.b,R:fmt(r.R,3),al:fmt(r.al,2),x:fmt(r.x),v:d3(r.v),mx:fmt(r.mx,1),mn:fmt(r.mn,1),q:r.a>=0?(r.b>=0?'1':'4'):(r.b>=0?'2':'3')};
    return [tx('th.1',o),tx('th.2',o),tx('th.3',o),tx('t4.tide'),tx('t5')]; }
  const o={fl:r.fl,num:r.num,v:d3(r.v),f:r.fn,T:fmt(r.T),d:d3(r.direct),x:fmt(r.x),y:fmt(r.y),naive:d3(r.naive),e:r.expr,
    xy:fmt(r.x+r.y),sxy:d3(r.sxy),cxmy:d3(r.cxmy),s2x:d3(r.s2x),xmy:fmt(r.x-r.y),tmy:d3(r.tmy)};
  return [tx('t1',o),tx(isFinite(r.v)?'t2':'t2u',o),tx(['t3.add','t3.add','t3.dbl','t3.tri','t3.half'][r.oi],o),tx('t4.'+ex.id,o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  if(r.oi===5) return this.drawH(c,W,H,p,r,t,ex);
  const LK=LOOK[ex.id]||LOOK.robot, fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp((ph-0.05)/0.55,0,1);
  sky(c,W,H);
  // ---- unit circle: sweep x (blue), then y more (pink, back for x − y), or x again (2x, 3x); the gold ray is the final angle
  const cx=250, cy=290, R=165;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([6,6]); c.beginPath(); c.moveTo(cx-R-30,cy); c.lineTo(cx+R+30,cy); c.moveTo(cx,cy-R-30); c.lineTo(cx,cy+R+30); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.ink; c.globalAlpha=0.6; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.globalAlpha=1;
  const steps=r.oi===0?[[0,r.x,THEME.vel],[r.x,r.x+r.y,THEME.force]]:r.oi===1?[[0,r.x,THEME.vel],[r.x,r.x-r.y,THEME.force]]:r.oi===2?[[0,r.x,THEME.vel],[r.x,2*r.x,THEME.force]]:r.oi===3?[[0,r.x,THEME.vel],[r.x,2*r.x,THEME.force],[2*r.x,3*r.x,THEME.fric]]:[[0,r.x,THEME.vel],[r.x,r.x/2,THEME.force]];
  const ns=steps.length, u=k*ns; let endA=0;
  steps.forEach(([a0,a1,col],i)=>{ const f=clamp(u-i,0,1); if(f<=0) return; const a=a0+(a1-a0)*f; endA=a; const rad=R*(0.32+0.12*i);
    c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,rad,-a0*RAD,-a*RAD,a>a0); c.stroke();
    if(f>=1){ const m=(a0+a1)/2*RAD; label(c,i===0?'x':r.oi<2?(r.oi?'−y':'+y'):r.oi===4?'÷ 2':'+x',cx+(rad+16)*Math.cos(m),cy-(rad+16)*Math.sin(m),col,14); } });
  if(r.oi<2&&k>0){ c.strokeStyle=THEME.vel; c.lineWidth=2; c.globalAlpha=0.6; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*r.cx,cy-R*r.sx); c.stroke(); c.globalAlpha=1; }
  const PT=[cx+R*Math.cos(endA*RAD),cy-R*Math.sin(endA*RAD)];
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...PT); c.stroke();
  if(fin||u>=ns){ c.setLineDash([5,5]); c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(PT[0],PT[1]); c.lineTo(PT[0],cy); c.moveTo(PT[0],PT[1]); c.lineTo(cx,PT[1]); c.stroke(); c.setLineDash([]); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(PT[0],PT[1],8,0,7); c.fill();
  label(c,OPS[r.oi]+' = '+fmt(r.T)+'°',clamp(PT[0]+(PT[0]>=cx?50:-50),70,450),clamp(PT[1]+(PT[1]<=cy?-22:22),20,520),THEME.gold,15);
  label(c,'x = '+fmt(r.x)+'°'+(r.oi<2?',  y = '+fmt(r.y)+'°':''),cx,cy+R+44,THEME.ink,15);
  // ---- right: the formula worked out, then the example
  readout(c,[r.fl,'= '+r.num,'= '+d3(r.v),r.fn+' '+fmt(r.T)+'° = '+d3(r.direct)+(isFinite(r.v)&&isFinite(r.direct)?'  ✓':'')],W-470,16);
  const bx=560, by=200, bw=380, bh=320; c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,14); c.fill();
  c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LK.ic,bx+36,by+34);
  if(ex.id==='robot'){ // two-link arm: shoulder at x, forearm at x + y
    const ox=bx+bw/2, oy=by+bh/2+10, L1=88, L2=68, a1=r.x*RAD, a2=(r.x+r.y)*RAD*(fin?1:clamp(ph*1.6,0,1)), ex1=ox+L1*Math.cos(a1), ey1=oy-L1*Math.sin(a1), ex2=ex1+L2*Math.cos(a2), ey2=ey1-L2*Math.sin(a2);
    c.fillStyle='#546e7a'; c.fillRect(ox-30,oy,60,16); c.strokeStyle=LK.col; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ex1,ey1); c.stroke();
    c.strokeStyle='#ffab91'; c.lineWidth=9; c.beginPath(); c.moveTo(ex1,ey1); c.lineTo(ex2,ey2); c.stroke(); c.lineCap='butt';
    c.fillStyle=THEME.ink; [[ox,oy],[ex1,ey1]].forEach(([u2,v2])=>{ c.beginPath(); c.arc(u2,v2,7,0,7); c.fill(); });
    label(c,'sin(x + y) = '+d3(r.sxy),bx+bw/2+60,by+30,THEME.ink,14); }
  else if(ex.id==='solar'){ // the sun at x above the horizon, the panel's face pointing at y
    const ox=bx+bw/2, oy=by+bh-90; c.fillStyle='#8d6e63'; c.fillRect(bx+20,oy+40,bw-40,12);
    const n=r.y*RAD; c.save(); c.translate(ox,oy); c.rotate(-(n-Math.PI/2)); c.fillStyle='#1e3a8a'; c.fillRect(-70,-6,140,12); c.strokeStyle='#90caf9'; c.lineWidth=1; for(let i=-60;i<=60;i+=20){ c.beginPath(); c.moveTo(i,-6); c.lineTo(i,6); c.stroke(); } c.restore();
    const sa=r.x*RAD, sxp=ox+150*Math.cos(sa), syp=oy-150*Math.sin(sa); c.font='30px '+CF; c.fillText('☀️',clamp(sxp,bx+20,bx+bw-20),clamp(syp,by+20,by+bh-20));
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([6,6]); c.lineDashOffset=fin?0:-t*30; for(let i=-1;i<=1;i++){ c.beginPath(); c.moveTo(sxp+i*14*Math.sin(sa),syp+i*14*Math.cos(sa)); c.lineTo(ox+i*14*Math.sin(sa),oy+i*14*Math.cos(sa)); c.stroke(); } c.setLineDash([]); c.lineDashOffset=0;
    const fr=clamp(r.cxmy,0,1); c.fillStyle=THEME.grid; c.fillRect(bx+60,by+bh-30,bw-120,12); c.fillStyle=THEME.gold; c.fillRect(bx+60,by+bh-30,(bw-120)*fr,12);
    label(c,'cos(x − y) = '+d3(r.cxmy),bx+bw/2+60,by+30,THEME.ink,14); }
  else if(ex.id==='kick'){ // ball path for launch angle x; range ∝ sin 2x
    const ox=bx+30, oy=by+bh-40, Rg=300*Math.max(r.s2x,0), a=r.x*RAD, hmax=Math.min(220,Rg/4*Math.tan(a)), tt=fin?1:(t%3)/3;
    c.fillStyle='#66bb6a'; c.fillRect(bx+10,oy,bw-20,8);
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.setLineDash([4,5]); c.beginPath(); for(let i=0;i<=40;i++){ const s2=i/40, X2=ox+Rg*s2, Y2=oy-4*hmax*s2*(1-s2); i?c.lineTo(X2,Y2):c.moveTo(X2,Y2); } c.stroke(); c.setLineDash([]);
    c.font='22px '+CF; c.fillText('⚽',ox+Rg*tt,oy-4*hmax*tt*(1-tt)-10); person(c,ox-4,oy,0.55,THEME.ink);
    label(c,'sin 2x = '+d3(r.s2x),bx+bw/2+60,by+30,THEME.ink,14); }
  else { // two roads from a junction at x and y from east
    const ox=bx+bw/2, oy=by+bh/2+20, L=140; c.lineCap='round';
    [[r.x,'#90a4ae'],[r.y,'#b0bec5']].forEach(([a,col])=>{ c.strokeStyle=col; c.lineWidth=22; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox+L*Math.cos(a*RAD),oy-L*Math.sin(a*RAD)); c.stroke();
      c.strokeStyle='#fff'; c.lineWidth=2; c.setLineDash([10,10]); c.lineDashOffset=fin?0:-t*20; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox+L*Math.cos(a*RAD),oy-L*Math.sin(a*RAD)); c.stroke(); c.setLineDash([]); c.lineDashOffset=0; });
    c.lineCap='butt'; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(ox,oy,60,-Math.max(r.x,r.y)*RAD,-Math.min(r.x,r.y)*RAD); c.stroke();
    label(c,'tan(x − y) = '+d3(r.tmy),bx+bw/2+60,by+30,THEME.ink,14); }
},
drawH(c,W,H,p,r,t,ex){ sky(c,W,H); const fin=t>=999, x0=50, x1=610, yc=270, A=Math.min(26,190/Math.max(1,r.R)), X=d=>x0+d/360*(x1-x0), Y=v=>yc-v*A, xs=fin?r.x:(t*40)%360;
  c.fillStyle=THEME.panel; c.fillRect(x0,yc-205,x1-x0,410);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let d=0;d<=360;d+=30){ c.beginPath(); c.moveTo(X(d),yc-205); c.lineTo(X(d),yc+205); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,yc); c.lineTo(x1,yc); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; for(let d=0;d<=360;d+=90) c.fillText(d+'°',X(d),yc+222);
  c.setLineDash([6,5]); c.strokeStyle=THEME.good; c.lineWidth=1.5; [r.R,-r.R].forEach(v=>{ c.beginPath(); c.moveTo(x0,Y(v)); c.lineTo(x1,Y(v)); c.stroke(); }); c.setLineDash([]);
  label(c,'R = '+fmt(r.R,2),x0+40,Y(r.R)-14,THEME.good,13);
  const crv=(f,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(let i=0;i<=180;i++){ const d=i*2; i?c.lineTo(X(d),Y(f(d))):c.moveTo(X(d),Y(f(d))); } c.stroke(); };
  crv(d=>r.a*Math.cos(d*RAD),'rgba(79,195,247,0.55)',2); crv(d=>r.b*Math.sin(d*RAD),'rgba(255,95,168,0.55)',2); crv(d=>r.R*Math.cos((d-r.al)*RAD),THEME.gold,4);
  c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.mx),Y(r.R)); c.lineTo(X(r.mx),yc); c.stroke(); label(c,'α = '+fmt(r.al,1)+'°',X(r.mx),yc+18,THEME.good,13);
  const vs=r.a*Math.cos(xs*RAD)+r.b*Math.sin(xs*RAD); c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(xs),Y(vs),7,0,7); c.fill();
  label(c,'a cos x',x1-60,yc-180,THEME.vel,13); label(c,'b sin x',x1-60,yc-156,THEME.force,13);
  // the right triangle: a along, b up, R the hypotenuse, angle α
  const tx0=700, ty0=300, s=Math.min(28,150/Math.max(Math.abs(r.a),Math.abs(r.b),1)), ax=tx0+r.a*s, by=ty0-r.b*s;
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(tx0,ty0); c.lineTo(ax,ty0); c.stroke(); c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(ax,ty0); c.lineTo(ax,by); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(tx0,ty0); c.lineTo(ax,by); c.stroke(); c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.arc(tx0,ty0,26,0,-r.al*RAD,r.al<=180?true:false); c.stroke();
  label(c,'a = '+r.a,(tx0+ax)/2,ty0+(r.b>=0?18:-18),THEME.vel,13); label(c,'b = '+r.b,ax+(r.a>=0?26:-26),(ty0+by)/2,THEME.force,13);
  readout(c,[r.a+' cos x '+(r.b<0?'− ':'+ ')+Math.abs(r.b)+' sin x','= R cos(x − α)','R = √('+r.a+'² + '+r.b+'²) = '+fmt(r.R,3),'tan α = '+r.b+' ÷ '+r.a+',  α = '+fmt(r.al,2)+'°'],640,40);
  label(c,'🌊 '+tx('c.wave'),x0+150,36,THEME.gold,16); },
problems(p,r,ex){
  if(r.oi===5){ const cur={from:true,q:tx('qh1',{a:r.a,b:r.b,s:r.b<0?'−':'+',B:Math.abs(r.b)}),steps:['R cos α = '+r.a+',  R sin α = '+r.b,'R = √('+r.a+'² + '+r.b+'²) = '+fmt(r.R,3),'tan α = '+r.b+' ÷ '+r.a+' ⇒ α = '+fmt(r.al,2)+'°',tx('sh1',{R:fmt(r.R,3),mx:fmt(r.mx,1),mn:fmt(r.mn,1)})],ans:fmt(r.R,3)+' cos(x − '+fmt(r.al,2)+'°)'};
    const [a2,b2,R2,al2]=pick([[3,4,5,53.13],[5,12,13,67.38],[1,1,Math.SQRT2,45],[12,5,13,22.62]]), k2=pick([1,2,3]).toString(), kv=+k2, c2=Math.acos(kv/R2)/RAD, s1=(al2+c2)%360, s2=(al2-c2+360)%360;
    const q2={q:tx('qh2',{a:a2,b:b2,k:k2}),steps:[`${a2} cos x + ${b2} sin x = ${fmt(R2,3)} cos(x − ${fmt(al2,2)}°)`,`cos(x − ${fmt(al2,2)}°) = ${k2} ÷ ${fmt(R2,3)} ⇒ x − ${fmt(al2,2)}° = ±${fmt(c2,2)}°`],ans:'x = '+[s1,s2].sort((u,v)=>u-v).map(v=>fmt(v,1)+'°').join(', ')};
    const R3=pick([2,4,5,10]), al3=pick([30,45,60]), ca=R3*Math.cos(al3*RAD), sa=R3*Math.sin(al3*RAD);
    const q3={q:tx('qh3',{R:R3,al:al3}),steps:[`${R3} cos(x − ${al3}°) = ${R3}(cos x cos ${al3}° + sin x sin ${al3}°)`,`= ${R3} × ${fmt(Math.cos(al3*RAD),3)} cos x + ${R3} × ${fmt(Math.sin(al3*RAD),3)} sin x`],ans:`${fmt(ca,3)} cos x + ${fmt(sa,3)} sin x`};
    const [a4,b4]=pick([[3,4],[5,12],[8,6]]), R4=Math.hypot(a4,b4), k4=pick([10,20,30]);
    const q4={q:tx('qh4',{a:a4,b:b4,k:k4}),steps:[`R = √(${a4}² + ${b4}²) = ${fmt(R4)}`,`${k4} ± ${fmt(R4)}`],ans:tx('ah4',{mx:fmt(k4+R4),mn:fmt(k4-R4)})};
    return [cur,q2,q3,q4]; }
  const cur={from:true,q:tx('q1',{x:fmt(r.x),y:fmt(r.y),e:r.expr}),steps:[r.fl,'= '+r.num+' = '+d3(r.v),tx('s1c',{f:r.fn,T:fmt(r.T),d:d3(r.direct)})],ans:r.expr+' = '+d3(r.v)};
  const E2=pick([['sin 75°','45° + 30°','sin 45° cos 30° + cos 45° sin 30°','(√6 + √2) ÷ 4 ≈ 0.966'],['cos 75°','45° + 30°','cos 45° cos 30° − sin 45° sin 30°','(√6 − √2) ÷ 4 ≈ 0.259'],
    ['sin 15°','45° − 30°','sin 45° cos 30° − cos 45° sin 30°','(√6 − √2) ÷ 4 ≈ 0.259'],['cos 15°','45° − 30°','cos 45° cos 30° + sin 45° sin 30°','(√6 + √2) ÷ 4 ≈ 0.966'],
    ['tan 75°','45° + 30°','(1 + 1/√3) ÷ (1 − 1/√3)','2 + √3 ≈ 3.732'],['tan 15°','45° − 30°','(1 − 1/√3) ÷ (1 + 1/√3)','2 − √3 ≈ 0.268']]);
  const q2={q:tx('q2',{e:E2[0],s:E2[1]}),steps:[E2[0]+' = '+E2[0].slice(0,3)+'('+E2[1]+')','= '+E2[2],'= '+E2[3]],ans:E2[0]+' = '+E2[3]};
  const [a3,b3,h3]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
  const q3={q:tx('q3',{a:a3,h:h3}),steps:[`cos x = ${b3}/${h3}`,`sin 2x = 2 sin x cos x = 2 × ${a3}/${h3} × ${b3}/${h3} = ${2*a3*b3}/${h3*h3}`,`cos 2x = 1 − 2 sin²x = 1 − 2 × ${a3*a3}/${h3*h3} = ${h3*h3-2*a3*a3}/${h3*h3}`],
    ans:`sin 2x = ${2*a3*b3}/${h3*h3}, cos 2x = ${h3*h3-2*a3*a3}/${h3*h3}`};
  const [ta,tb,va,vb]=pick([['1/2','1/3',1/2,1/3],['2','3',2,3],['1/4','3/5',1/4,3/5],['3','1/2',3,1/2]]), t4=(va+vb)/(1-va*vb);
  const q4={q:tx('q4',{a:ta,b:tb}),steps:['tan(A + B) = (tan A + tan B) ÷ (1 − tan A tan B)',`= (${ta} + ${tb}) ÷ (1 − ${ta} × ${tb}) = ${fmt(va+vb,3)} ÷ ${fmt(1-va*vb,3)}`],ans:'tan(A + B) = '+fmt(t4)};
  const c5=pick([0.2,0.5,0.6,0.8]), v5=4*c5*c5*c5-3*c5;
  const q5={q:tx('q5',{c:c5}),steps:['cos 3x = 4 cos³x − 3 cos x',`= 4 × ${c5}³ − 3 × ${c5} = ${fmt(4*c5*c5*c5,3)} − ${fmt(3*c5,3)}`],ans:'cos 3x = '+fmt(v5,3)};
  return [cur,q2,q3,pick([q4,q5])]; },
parse(q,nums,setP,x){ const K=x.KW, raw=x.raw.replace(/−/g,'-').toLowerCase();
  const hm=raw.match(/(-?\d+)\s*cos\s*[a-zθ]\s*([+-])\s*(\d+)\s*sin\s*[a-zθ]/);
  if(hm||x.has(q,K.hfw)){ setP('op',OPS[5]); if(hm){ setP('a',+hm[1]); setP('b',(hm[2]==='-'?-1:1)*+hm[3]); nums.forEach(n=>{ if(Math.abs(n.v)===Math.abs(+hm[1])||n.v===+hm[3]) n.kind='used'; }); }
    const xm=raw.match(/\bx\s*=\s*(\d+(?:\.\d+)?)/); if(xm){ setP('x',+xm[1]); nums.forEach(n=>{ if(n.v===+xm[1]) n.kind='used'; }); } nums.forEach(n=>{ if(!n.kind) n.kind='used'; }); return; }
  const fm=raw.match(/\b(sin|cos|tan)\b/); if(fm) setP('f',fm[1]);
  let op=-1;
  const pm=raw.match(/\(\s*(\d+(?:\.\d+)?)\s*°?\s*([+-])\s*(\d+(?:\.\d+)?)\s*°?\s*\)/);
  if(pm){ op=pm[2]==='+'?0:1; setP('x',+pm[1]); setP('y',+pm[3]); nums.forEach(n=>{ if(n.v===+pm[1]||n.v===+pm[3]) n.kind='used'; }); }
  if(op<0){ if(/[a-zθ]\s*(\/|÷)\s*2/.test(raw)||x.has(q,K.halfw)) op=4; else if(/(sin|cos|tan)\s*3\s*[a-zθ]\b/.test(raw)||x.has(q,K.triw)) op=3; else if(/(sin|cos|tan)\s*2\s*[a-zθ]\b/.test(raw)||x.has(q,K.dblw)) op=2;
    else if(/\b[a-zθ]\s*-\s*[a-zθ]\s*\)/.test(raw)||x.has(q,K.difw)) op=1; else if(/\b[a-zθ]\s*\+\s*[a-zθ]\s*\)/.test(raw)||x.has(q,K.sumw)) op=0; }
  if(op>=0) setP('op',OPS[op]);
  if(!pm){ const xm=raw.match(/\b(?:x|a)\s*=\s*(\d+(?:\.\d+)?)/), ym=raw.match(/\b(?:y|b)\s*=\s*(\d+(?:\.\d+)?)/);
    if(xm||ym){ if(xm) setP('x',+xm[1]); if(ym) setP('y',+ym[1]); nums.forEach(n=>{ if((xm&&n.v===+xm[1])||(ym&&n.v===+ym[1])) n.kind='used'; }); }
    else { const an=x.byKind('angle'); if(an[0]){ setP('x',an[0].v); an[0].kind='used'; } if(an[1]&&op<2){ setP('y',an[1].v); an[1].kind='used'; } } }
  nums.forEach(n=>{ if(!n.kind&&(n.v===2||n.v===3)&&/(sin|cos|tan)\s*[23]/.test(raw)) n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","harmonic form: write 3 cos x + 4 sin x as R cos(x − α) for the height of a tide","tide",{"op":"a cos x + b sin x","a":3,"b":4}],
  ["es","forma armónica: escribir 5 cos x + 8 sin x como R cos(x − α)","tide",{"op":"a cos x + b sin x","a":5,"b":8}],
  ["hi","हार्मोनिक रूप: 3 cos x + 4 sin x को R cos(x − α) में लिखो","tide",{"op":"a cos x + b sin x","a":3,"b":4}],
  ["te","తరంగ ప్రమేయం: 3 cos x + 4 sin x ను R cos(x − α) గా రాయండి","tide",{"op":"a cos x + b sin x","a":3,"b":4}],
  ["ta","அலைச் சார்பு: 3 cos x + 4 sin x ஐ R cos(x − α) ஆக எழுதுக","tide",{"op":"a cos x + b sin x","a":3,"b":4}],
  ["kn","ಅಲೆ ಫಲನ: 3 cos x + 4 sin x ಅನ್ನು R cos(x − α) ಆಗಿ ಬರೆಯಿರಿ","tide",{"op":"a cos x + b sin x","a":3,"b":4}],
  ["en","robot arm: shoulder at 30°, elbow turns 45° more, use sin(x + y)","robot",{"x":30,"y":45,"f":"sin","op":"x + y"}],
  ["en","solar panel: sun at 60°, panel facing 30°, find cos(x − y)","solar",{"x":60,"y":30,"f":"cos","op":"x − y"}],
  ["en","football kicked at 30°: range depends on sin 2x, double angle formula","kick",{"x":30,"f":"sin","op":"2x"}],
  ["en","two roads at 60° and 15° from east: angle between them with tan(x − y)","roads",{"x":60,"y":15,"f":"tan","op":"x − y"}],
  ["en","find sin 75° as sin(45° + 30°)","roads",{"x":45,"y":30,"f":"sin","op":"x + y"}],
  ["en","triple angle formula: cos 3x for x = 20°","roads",{"x":20,"f":"cos","op":"3x"}],
  ["es","brazo robótico: hombro a 30° y codo 45° más, sin(x + y)","robot",{"x":30,"y":45,"f":"sin","op":"x + y"}],
  ["es","fórmula del ángulo doble: balón pateado a 40°, sin 2x","kick",{"x":40,"f":"sin","op":"2x"}],
  ["hi","सौर पैनल: सूर्य 60° पर, पैनल 30° की ओर, cos(x − y) ज्ञात कीजिए","solar",{"x":60,"y":30,"f":"cos","op":"x − y"}],
  ["hi","त्रिगुण कोण सूत्र: x = 20° के लिए sin 3x","solar",{"x":20,"f":"sin","op":"3x"}],
  ["te","రోబో చేయి: భుజం 30°, మోచేయి ఇంకా 45°, sin(x + y)","robot",{"x":30,"y":45,"f":"sin","op":"x + y"}],
  ["te","రెండు రోడ్లు 60°, 15° కోణాలలో: tan(x − y)","roads",{"x":60,"y":15,"f":"tan","op":"x − y"}],
  ["ta","கால்பந்து 30° இல் உதைக்கப்படுகிறது: இரட்டைக் கோண சூத்திரம் sin 2x","kick",{"x":30,"f":"sin","op":"2x"}],
  ["ta","cos(45° - 30°) மதிப்பு காண்க: கூட்டுக் கோண சூத்திரம்","kick",{"x":45,"y":30,"f":"cos","op":"x − y"}],
  ["kn","ಸೌರ ಫಲಕ: ಸೂರ್ಯ 60°, ಫಲಕ 30°, cos(x − y)","solar",{"x":60,"y":30,"f":"cos","op":"x − y"}],
  ["kn","ಎರಡು ರಸ್ತೆಗಳು 60° ಮತ್ತು 15°: tan(x − y)","roads",{"x":60,"y":15,"f":"tan","op":"x − y"}],
  ["en","half angle formula: sin(x/2) for x = 60°","roads",{"x":60,"f":"sin","op":"x ÷ 2"}],
  ["es","fórmula del ángulo mitad: cos(x/2) con x = 120°","kick",{"x":120,"f":"cos","op":"x ÷ 2"}],
  ["hi","अर्ध कोण सूत्र: x = 100° के लिए tan(x/2)","solar",{"x":100,"f":"tan","op":"x ÷ 2"}],
  ["te","అర్ధ కోణ సూత్రం: x = 60° కి sin(x/2)","roads",{"x":60,"f":"sin","op":"x ÷ 2"}],
  ["ta","அரைக் கோண சூத்திரம்: x = 80° எனில் cos(x/2)","kick",{"x":80,"f":"cos","op":"x ÷ 2"}],
  ["kn","ಅರ್ಧ ಕೋನ ಸೂತ್ರ: x = 120° ಗೆ sin(x/2)","roads",{"x":120,"f":"sin","op":"x ÷ 2"}]
],
// every string, by language; keys are written without the "compound." prefix
i18n:{
 en:{
  "sw.undef":"undefined (too steep: no value)","sw.waves":"Two waves (like two pulls on the tide) add up: {a} × cos x {sg} {b} × sin x.","sw.oneWave":"Two waves of the same rhythm always add to <b>one wave</b>. Its height (amplitude R) is √(a × a + b × b).","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, and the wave is shifted by {al}°. So the total swings between −{R} and +{R}.","sw.at":"At x = {x}° the total is {v}. The peak is at x = {mx}°.","sw.tryW":"Try it: change a and b and watch the combined wave grow or shrink.","sw.robot":"A robot arm: the shoulder turns {x}° and the elbow turns {y}° more.","sw.solar":"The sun is at {x}° and a solar panel faces {y}°.","sw.kick":"A football is kicked at {x}° above the ground.","sw.roads":"Two roads leave a crossing at {x}° and {y}° from east.","sw.tide":"We look at angles {x}° and {y}°.","sw.need":"We need {e}, where the angle is {op} = {T}°.","sw.careXY":"Careful: {fn} of a combined angle is <b>not</b> just the parts added or multiplied. Special formulas (compound-angle rules) build it from the sin, cos or tan of x and y.","sw.careX":"Careful: {fn} of a combined angle is <b>not</b> just the parts added or multiplied. Special formulas (compound-angle rules) build it from the sin, cos or tan of x.","sw.rule":"Rule: {fl}. With the numbers: {num} = <b>{v}</b>.","sw.wrong":"The wrong shortcut would give {w}, which is different. Check: {fn} {T}° = {d}.","sw.same":"Check: {fn} {T}° = {d}, the same.","sw.try":"Try it: change x and watch both the formula answer and the direct answer change together.",
  "ex.tide":"🌊 Tide height: harmonic form R cos(x − α)","p.ha":"a (in a cos x + b sin x)","p.hb":"b (in a cos x + b sin x)","v.hf":"harmonic form","v.val":"value at x","v.mxmn":"max, min (at x)","c.wave":"a cos x + b sin x is one wave","t4.tide":"Two waves of the same period, such as two tidal pulls or two AC voltages, add to one wave: engineers find its amplitude R and phase α this way.","th.1":"{a} cos x + {b} sin x is a single wave: expand R cos(x − α) = R cos α cos x + R sin α sin x and match R cos α = {a}, R sin α = {b}.","th.2":"Squaring and adding gives R = √({a}² + {b}²) = {R}; dividing gives tan α = {b} ÷ {a}, and (a, b) in quadrant {q} gives α = {al}°.","th.3":"So the largest value is {R} at x = {mx}° and the smallest is −{R} at x = {mn}°. At x = {x}° the value is {v}.","qh1":"On the board: write {a} cos x {s} {B} sin x in the form R cos(x − α), R > 0, 0° ≤ α < 360°. State its maximum and minimum.","sh1":"max {R} at x = {mx}°, min −{R} at x = {mn}°","qh2":"Solve {a} cos x + {b} sin x = {k} for 0° ≤ x < 360°.","qh3":"Expand {R} cos(x − {al}°) in the form a cos x + b sin x.","qh4":"A tide's height is h = {k} + {a} cos x + {b} sin x metres. Find the highest and lowest tide.","ah4":"highest {mx} m, lowest {mn} m",
  "t3.half":"Half angle (a sub-multiple of x): from cos x = 1 − 2 sin²(x ÷ 2) = 2 cos²(x ÷ 2) − 1. The ± sign follows the quadrant of x ÷ 2. Half of {f} x would be {naive}, but {e} = {v}.",
  "name":"Compound & Multiple Angle Formulae",
  "fsub":"sin(x ± y) = sin x cos y ± cos x sin y · cos(x ± y) = cos x cos y ∓ sin x sin y · tan(x ± y) = (tan x ± tan y) ÷ (1 ∓ tan x tan y) · put y = x for 2x, and 2x + x for 3x",
  "idea":"The sine of a sum is not the sum of the sines. Turning by x and then by y on the unit circle gives the formulae, and from them come sin 2x, cos 2x, tan 2x and the 3x formulae.",
  "p.x":"angle x","p.y":"angle y","p.f":"function","p.op":"angle",
  "ex.robot":"🤖 Robot arm: shoulder + elbow","ex.solar":"☀️ Solar panel and the sun","ex.kick":"⚽ Football kick: range and sin 2x","ex.roads":"🛣️ Angle between two roads",
  "v.ang":"angle on the board","v.form":"by the formula","v.dir":"directly",
  "t1":"Use the formula {fl}.",
  "t2":"Put in the numbers: {num} = {v}. Directly, {f} {T}° = {d}: the same.",
  "t2u":"Here the formula's denominator is 0 (or tan x is not defined), so {e} is not defined at this angle: tan has no value where cos = 0.",
  "t3.add":"Ask: is {e} the same as {f} x and {f} y added (or taken away)? That gives {naive}, but {e} = {v}. The cross terms matter.",
  "t3.dbl":"Ask: is {e} = 2 {f} x? Twice {f} x is {naive}, but {e} = {v}. Also cos 2x = 2 cos²x − 1 = 1 − 2 sin²x, so sin²x = (1 − cos 2x) ÷ 2.",
  "t3.tri":"Triple angle: write 3x = 2x + x and use the sum and double angle formulae. Three times {f} x would be {naive}, but {e} = {v}.",
  "t4.robot":"The forearm points at x + y = {xy}°, so each metre of forearm rises sin(x + y) = {sxy} m. Robot controllers use these formulae for every joint.",
  "t4.solar":"A panel catches the most light when the sun is square to it: the share it catches is cos(x − y) = {cxmy} with the sun at {x}° and the panel facing {y}°.",
  "t4.kick":"Without air, a ball kicked at {x}° travels a distance proportional to sin 2x = {s2x}. 45° gives the longest kick because sin 90° = 1.",
  "t4.roads":"Two roads leave a junction at {x}° and {y}° from east. The angle between them is x − y = {xmy}°, and tan(x − y) = {tmy}.",
  "t5":"Why it works: turning the point (cos y, sin y) on the unit circle by a further x lands on (cos(x + y), sin(x + y)). Put −y for y to get x − y, and y = x to get 2x.",
  "q1":"On the board: x = {x}°, y = {y}°. Use the formula to find {e}, then check it directly.",
  "s1c":"Check: {f} {T}° = {d}",
  "q2":"Without a calculator, find {e} by writing the angle as {s}.",
  "q3":"x is an acute angle with sin x = {a}/{h}. Find sin 2x and cos 2x.",
  "q4":"tan A = {a} and tan B = {b}. Find tan(A + B).",
  "q5":"cos x = {c}. Find cos 3x."
 },
 es:{
  "sw.undef":"no definido (demasiado empinado: no tiene valor)","sw.waves":"Dos ondas (como dos tirones sobre la marea) se suman: {a} × cos x {sg} {b} × sin x.","sw.oneWave":"Dos ondas del mismo ritmo siempre se suman en <b>una sola onda</b>. Su altura (amplitud R) es √(a × a + b × b).","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, y la onda está desplazada {al}°. Así que el total oscila entre −{R} y +{R}.","sw.at":"En x = {x}° el total es {v}. El máximo está en x = {mx}°.","sw.tryW":"Pruébalo: cambia a y b y mira cómo la onda combinada crece o se encoge.","sw.robot":"Un brazo robot: el hombro gira {x}° y el codo gira {y}° más.","sw.solar":"El sol está a {x}° y un panel solar mira hacia {y}°.","sw.kick":"Se patea un balón a {x}° sobre el suelo.","sw.roads":"Dos carreteras salen de un cruce a {x}° y {y}° desde el este.","sw.tide":"Miramos los ángulos {x}° y {y}°.","sw.need":"Necesitamos {e}, donde el ángulo es {op} = {T}°.","sw.careXY":"Cuidado: el {fn} de un ángulo combinado <b>no</b> es simplemente sumar o multiplicar las partes. Unas fórmulas especiales (las de ángulos compuestos) lo construyen a partir del sin, cos o tan de x y de y.","sw.careX":"Cuidado: el {fn} de un ángulo combinado <b>no</b> es simplemente sumar o multiplicar las partes. Unas fórmulas especiales (las de ángulos compuestos) lo construyen a partir del sin, cos o tan de x.","sw.rule":"Regla: {fl}. Con los números: {num} = <b>{v}</b>.","sw.wrong":"El atajo equivocado daría {w}, que es distinto. Comprobación: {fn} {T}° = {d}.","sw.same":"Comprobación: {fn} {T}° = {d}, lo mismo.","sw.try":"Pruébalo: cambia x y mira cómo la respuesta de la fórmula y la respuesta directa cambian a la vez.",
  "ex.tide":"🌊 Altura de la marea: forma armónica R cos(x − α)","p.ha":"a (en a cos x + b sin x)","p.hb":"b (en a cos x + b sin x)","v.hf":"forma armónica","v.val":"valor en x","v.mxmn":"máx., mín. (en x)","c.wave":"a cos x + b sin x es una sola onda","t4.tide":"Dos ondas del mismo periodo, como dos tirones de marea o dos tensiones alternas, se suman en una sola onda: así se hallan su amplitud R y su fase α.","th.1":"{a} cos x + {b} sin x es una sola onda: desarrolla R cos(x − α) = R cos α cos x + R sin α sin x e iguala R cos α = {a}, R sin α = {b}.","th.2":"Elevando al cuadrado y sumando, R = √({a}² + {b}²) = {R}; dividiendo, tan α = {b} ÷ {a}, y (a, b) en el cuadrante {q} da α = {al}°.","th.3":"El valor máximo es {R} en x = {mx}° y el mínimo −{R} en x = {mn}°. En x = {x}° el valor es {v}.","qh1":"En la pizarra: escribe {a} cos x {s} {B} sin x en la forma R cos(x − α), R > 0, 0° ≤ α < 360°. Da su máximo y su mínimo.","sh1":"máx. {R} en x = {mx}°, mín. −{R} en x = {mn}°","qh2":"Resuelve {a} cos x + {b} sin x = {k} para 0° ≤ x < 360°.","qh3":"Desarrolla {R} cos(x − {al}°) en la forma a cos x + b sin x.","qh4":"La altura de una marea es h = {k} + {a} cos x + {b} sin x metros. Halla la marea más alta y la más baja.","ah4":"más alta {mx} m, más baja {mn} m",
  "t3.half":"Ángulo mitad (un submúltiplo de x): sale de cos x = 1 − 2 sin²(x ÷ 2) = 2 cos²(x ÷ 2) − 1. El signo ± depende del cuadrante de x ÷ 2. La mitad de {f} x sería {naive}, pero {e} = {v}.",
  "name":"Fórmulas de suma y de ángulo múltiple",
  "fsub":"sin(x ± y) = sin x cos y ± cos x sin y · cos(x ± y) = cos x cos y ∓ sin x sin y · tan(x ± y) = (tan x ± tan y) ÷ (1 ∓ tan x tan y) · con y = x sale 2x, y con 2x + x sale 3x",
  "idea":"El seno de una suma no es la suma de los senos. Girar x y luego y en la circunferencia unidad da las fórmulas, y de ellas salen sin 2x, cos 2x, tan 2x y las de 3x.",
  "p.x":"ángulo x","p.y":"ángulo y","p.f":"función","p.op":"ángulo",
  "ex.robot":"🤖 Brazo robótico: hombro + codo","ex.solar":"☀️ Panel solar y el sol","ex.kick":"⚽ Patada de fútbol: alcance y sin 2x","ex.roads":"🛣️ Ángulo entre dos carreteras",
  "v.ang":"ángulo en la pizarra","v.form":"con la fórmula","v.dir":"directamente",
  "t1":"Usa la fórmula {fl}.",
  "t2":"Sustituye los números: {num} = {v}. Directamente, {f} {T}° = {d}: lo mismo.",
  "t2u":"Aquí el denominador de la fórmula es 0 (o tan x no está definida), así que {e} no está definida en este ángulo: tan no existe donde cos = 0.",
  "t3.add":"Pregunta: ¿{e} es lo mismo que sumar (o restar) {f} x y {f} y? Eso da {naive}, pero {e} = {v}. Los términos cruzados importan.",
  "t3.dbl":"Pregunta: ¿{e} = 2 {f} x? El doble de {f} x es {naive}, pero {e} = {v}. Además cos 2x = 2 cos²x − 1 = 1 − 2 sin²x, así que sin²x = (1 − cos 2x) ÷ 2.",
  "t3.tri":"Ángulo triple: escribe 3x = 2x + x y usa las fórmulas de la suma y del ángulo doble. El triple de {f} x sería {naive}, pero {e} = {v}.",
  "t4.robot":"El antebrazo apunta a x + y = {xy}°, así que cada metro de antebrazo sube sin(x + y) = {sxy} m. Los controladores de robots usan estas fórmulas en cada articulación.",
  "t4.solar":"Un panel capta más luz cuando el sol le da de frente: la parte que capta es cos(x − y) = {cxmy} con el sol a {x}° y el panel orientado a {y}°.",
  "t4.kick":"Sin aire, un balón pateado a {x}° recorre una distancia proporcional a sin 2x = {s2x}. Con 45° llega más lejos porque sin 90° = 1.",
  "t4.roads":"Dos carreteras salen de un cruce a {x}° y {y}° del este. El ángulo entre ellas es x − y = {xmy}°, y tan(x − y) = {tmy}.",
  "t5":"Por qué funciona: girar el punto (cos y, sin y) de la circunferencia unidad un ángulo x más lo lleva a (cos(x + y), sin(x + y)). Con −y en lugar de y sale x − y, y con y = x sale 2x.",
  "q1":"En la pizarra: x = {x}°, y = {y}°. Usa la fórmula para hallar {e} y compruébalo directamente.",
  "s1c":"Comprobación: {f} {T}° = {d}",
  "q2":"Sin calculadora, halla {e} escribiendo el ángulo como {s}.",
  "q3":"x es un ángulo agudo con sin x = {a}/{h}. Halla sin 2x y cos 2x.",
  "q4":"tan A = {a} y tan B = {b}. Halla tan(A + B).",
  "q5":"cos x = {c}. Halla cos 3x."
 },
 hi:{
  "sw.undef":"परिभाषित नहीं (बहुत खड़ी: कोई मान नहीं)","sw.waves":"दो तरंगें (जैसे ज्वार पर दो खिंचाव) जुड़ती हैं: {a} × cos x {sg} {b} × sin x।","sw.oneWave":"एक ही लय की दो तरंगें हमेशा मिलकर <b>एक तरंग</b> बनाती हैं। उसकी ऊँचाई (आयाम R) √(a × a + b × b) है।","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, और तरंग {al}° खिसकी हुई है। इसलिए कुल मान −{R} और +{R} के बीच झूलता है।","sw.at":"x = {x}° पर कुल मान {v} है। शिखर x = {mx}° पर है।","sw.tryW":"करके देखिए: a और b बदलिए और मिली हुई तरंग को बढ़ते या घटते देखिए।","sw.robot":"एक रोबोट भुजा: कंधा {x}° घूमता है और कोहनी {y}° और घूमती है।","sw.solar":"सूरज {x}° पर है और एक सौर पैनल {y}° की ओर है।","sw.kick":"एक फ़ुटबॉल को ज़मीन से {x}° ऊपर किक किया जाता है।","sw.roads":"एक चौराहे से दो सड़कें पूर्व से {x}° और {y}° पर निकलती हैं।","sw.tide":"हम कोण {x}° और {y}° देखते हैं।","sw.need":"हमें चाहिए: {e}, जहाँ कोण {op} = {T}° है।","sw.careXY":"ध्यान दीजिए: जुड़े हुए कोण का {fn} हिस्सों को बस जोड़ने या गुणा करने से <b>नहीं</b> मिलता। विशेष सूत्र (संयुक्त कोण के नियम) उसे x और y के si⁠n, co⁠s, ta⁠n से बनाते हैं।","sw.careX":"ध्यान दीजिए: जुड़े हुए कोण का {fn} हिस्सों को बस जोड़ने या गुणा करने से <b>नहीं</b> मिलता। विशेष सूत्र (संयुक्त कोण के नियम) उसे x के si⁠n, co⁠s, ta⁠n से बनाते हैं।","sw.rule":"नियम: {fl}। संख्याओं के साथ: {num} = <b>{v}</b>।","sw.wrong":"गलत छोटा रास्ता {w} देता, जो अलग है। जाँच: {fn} {T}° = {d}।","sw.same":"जाँच: {fn} {T}° = {d}, वही।","sw.try":"करके देखिए: x बदलिए और सूत्र वाले उत्तर व सीधे उत्तर को एक साथ बदलते देखिए।",
  "ex.tide":"🌊 ज्वार की ऊँचाई: हार्मोनिक रूप R co⁠s(x − α)","p.ha":"a (a co⁠s x + b si⁠n x में)","p.hb":"b (a co⁠s x + b si⁠n x में)","v.hf":"हार्मोनिक रूप","v.val":"x पर मान","v.mxmn":"अधिकतम, न्यूनतम (x पर)","c.wave":"a co⁠s x + b si⁠n x एक ही तरंग है","t4.tide":"एक ही आवर्तकाल की दो तरंगें, जैसे ज्वार के दो खिंचाव या दो प्रत्यावर्ती वोल्टता, जुड़कर एक तरंग बनती हैं: इंजीनियर इसी तरह उसका आयाम R और कला α निकालते हैं।","th.1":"{a} co⁠s x + {b} si⁠n x एक ही तरंग है: R co⁠s(x − α) = R co⁠s α co⁠s x + R si⁠n α si⁠n x फैलाओ और R co⁠s α = {a}, R si⁠n α = {b} मिलाओ।","th.2":"वर्ग करके जोड़ने पर R = √({a}² + {b}²) = {R}; भाग देने पर ta⁠n α = {b} ÷ {a}, और (a, b) चतुर्थांश {q} में होने से α = {al}°।","th.3":"इसलिए अधिकतम मान {R} है x = {mx}° पर और न्यूनतम −{R} है x = {mn}° पर। x = {x}° पर मान {v} है।","qh1":"बोर्ड पर: {a} co⁠s x {s} {B} si⁠n x को R co⁠s(x − α) रूप में लिखो, R > 0, 0° ≤ α < 360°। इसका अधिकतम और न्यूनतम बताओ।","sh1":"अधिकतम {R}, x = {mx}° पर; न्यूनतम −{R}, x = {mn}° पर","qh2":"0° ≤ x < 360° के लिए {a} co⁠s x + {b} si⁠n x = {k} हल करो।","qh3":"{R} co⁠s(x − {al}°) को a co⁠s x + b si⁠n x रूप में फैलाओ।","qh4":"ज्वार की ऊँचाई h = {k} + {a} co⁠s x + {b} si⁠n x मीटर है। सबसे ऊँचा और सबसे नीचा ज्वार निकालो।","ah4":"सबसे ऊँचा {mx} मी, सबसे नीचा {mn} मी",
  "t3.half":"अर्ध कोण (x का अपवर्तक): co⁠s x = 1 − 2 si⁠n²(x ÷ 2) = 2 co⁠s²(x ÷ 2) − 1 से मिलता है। ± चिह्न x ÷ 2 के चतुर्थांश से तय होता है। {f} x का आधा {naive} होता, पर {e} = {v}।",
  "name":"योग, अंतर और अपवर्त्य कोण सूत्र",
  "fsub":"si⁠n(x ± y) = si⁠n x co⁠s y ± co⁠s x si⁠n y · co⁠s(x ± y) = co⁠s x co⁠s y ∓ si⁠n x si⁠n y · ta⁠n(x ± y) = (ta⁠n x ± ta⁠n y) ÷ (1 ∓ ta⁠n x ta⁠n y) · y = x रखने पर 2x, और 2x + x से 3x",
  "idea":"योग का si⁠n, si⁠n का योग नहीं होता। इकाई वृत्त पर पहले x और फिर y घुमाने से सूत्र मिलते हैं, और उन्हीं से si⁠n 2x, co⁠s 2x, ta⁠n 2x और 3x के सूत्र बनते हैं।",
  "p.x":"कोण x","p.y":"कोण y","p.f":"फलन","p.op":"कोण",
  "ex.robot":"🤖 रोबोट भुजा: कंधा + कोहनी","ex.solar":"☀️ सौर पैनल और सूर्य","ex.kick":"⚽ फुटबॉल किक: दूरी और si⁠n 2x","ex.roads":"🛣️ दो सड़कों के बीच का कोण",
  "v.ang":"बोर्ड पर कोण","v.form":"सूत्र से","v.dir":"सीधे",
  "t1":"सूत्र लगाइए: {fl}।",
  "t2":"संख्याएँ रखिए: {num} = {v}। सीधे: {f} {T}° = {d}: वही।",
  "t2u":"यहाँ सूत्र का हर 0 है (या ta⁠n x परिभाषित नहीं), इसलिए इस कोण पर {e} परिभाषित नहीं: जहाँ co⁠s = 0 हो वहाँ ta⁠n नहीं होता।",
  "t3.add":"पूछिए: क्या {e} वही है जो {f} x और {f} y को जोड़ने (या घटाने) से मिलता है? उससे {naive} मिलता है, पर {e} = {v}। बीच के पद ज़रूरी हैं।",
  "t3.dbl":"पूछिए: क्या {e} = 2 {f} x? {f} x का दोगुना {naive} है, पर {e} = {v}। साथ ही co⁠s 2x = 2 co⁠s²x − 1 = 1 − 2 si⁠n²x, इसलिए si⁠n²x = (1 − co⁠s 2x) ÷ 2।",
  "t3.tri":"त्रिगुण कोण: 3x = 2x + x लिखकर योग और द्विगुण कोण सूत्र लगाइए। {f} x का तिगुना {naive} होता, पर {e} = {v}।",
  "t4.robot":"अग्रबाहु x + y = {xy}° की दिशा में है, इसलिए अग्रबाहु का हर मीटर si⁠n(x + y) = {sxy} m ऊपर उठता है। रोबोट नियंत्रक हर जोड़ पर ये सूत्र लगाते हैं।",
  "t4.solar":"पैनल सबसे अधिक प्रकाश तब पकड़ता है जब सूर्य उसके ठीक सामने हो: पकड़ा गया भाग co⁠s(x − y) = {cxmy} है, सूर्य {x}° पर और पैनल {y}° की ओर।",
  "t4.kick":"हवा के बिना {x}° पर मारी गई गेंद की दूरी si⁠n 2x = {s2x} के समानुपाती है। 45° पर सबसे दूर जाती है क्योंकि si⁠n 90° = 1।",
  "t4.roads":"दो सड़कें एक चौराहे से पूर्व से {x}° और {y}° पर निकलती हैं। उनके बीच का कोण x − y = {xmy}° है, और ta⁠n(x − y) = {tmy}।",
  "t5":"यह क्यों सही है: इकाई वृत्त पर बिंदु (co⁠s y, si⁠n y) को x और घुमाने पर वह (co⁠s(x + y), si⁠n(x + y)) पर पहुँचता है। y की जगह −y रखने से x − y और y = x रखने से 2x मिलता है।",
  "q1":"बोर्ड पर: x = {x}°, y = {y}°। सूत्र से {e} ज्ञात कीजिए, फिर सीधे जाँचिए।",
  "s1c":"जाँच: {f} {T}° = {d}",
  "q2":"कैलकुलेटर के बिना, कोण को {s} लिखकर {e} ज्ञात कीजिए।",
  "q3":"x एक न्यून कोण है और si⁠n x = {a}/{h}। si⁠n 2x और co⁠s 2x ज्ञात कीजिए।",
  "q4":"ta⁠n A = {a} और ta⁠n B = {b}। ta⁠n(A + B) ज्ञात कीजिए।",
  "q5":"co⁠s x = {c}। co⁠s 3x ज्ञात कीजिए।"
 },
 te:{
  "sw.undef":"నిర్వచించబడలేదు (చాలా నిటారుగా: విలువ లేదు)","sw.waves":"రెండు తరంగాలు (ఆటుపోటుపై రెండు లాగుడుల్లాగా) కలుస్తాయి: {a} × cos x {sg} {b} × sin x.","sw.oneWave":"ఒకే లయ ఉన్న రెండు తరంగాలు ఎప్పుడూ కలిసి <b>ఒకే తరంగం</b> అవుతాయి. దాని ఎత్తు (కంపన పరిమితి R) √(a × a + b × b).","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, తరంగం {al}° జరిగి ఉంది. కాబట్టి మొత్తం −{R}, +{R} మధ్య ఊగుతుంది.","sw.at":"x = {x}° వద్ద మొత్తం {v}. శిఖరం x = {mx}° వద్ద ఉంది.","sw.tryW":"ప్రయత్నించండి: a, b మార్చి, కలిసిన తరంగం పెరగడం లేదా తగ్గడం చూడండి.","sw.robot":"ఒక రోబో చేయి: భుజం {x}° తిరుగుతుంది, మోచేయి ఇంకా {y}° తిరుగుతుంది.","sw.solar":"సూర్యుడు {x}° వద్ద ఉన్నాడు, సౌర ఫలకం {y}° వైపు ఉంది.","sw.kick":"ఒక ఫుట్‌బాల్‌ను నేల నుంచి {x}° పైకి తన్నుతారు.","sw.roads":"ఒక కూడలి నుంచి రెండు రోడ్లు తూర్పు నుంచి {x}°, {y}° వద్ద బయలుదేరుతాయి.","sw.tide":"{x}°, {y}° కోణాలను చూస్తాం.","sw.need":"మనకు కావలసింది: {e}; ఇక్కడ కోణం {op} = {T}°.","sw.careXY":"జాగ్రత్త: కలిపిన కోణం యొక్క {fn} అంటే భాగాలను కలపడం లేదా గుణించడం <b>కాదు</b>. ప్రత్యేక సూత్రాలు (సంయుక్త కోణ నియమాలు) దాన్ని x, y ల si⁠n, co⁠s, ta⁠n నుంచి నిర్మిస్తాయి.","sw.careX":"జాగ్రత్త: కలిపిన కోణం యొక్క {fn} అంటే భాగాలను కలపడం లేదా గుణించడం <b>కాదు</b>. ప్రత్యేక సూత్రాలు (సంయుక్త కోణ నియమాలు) దాన్ని x యొక్క si⁠n, co⁠s, ta⁠n నుంచి నిర్మిస్తాయి.","sw.rule":"నియమం: {fl}. సంఖ్యలతో: {num} = <b>{v}</b>.","sw.wrong":"తప్పుడు అడ్డదారి ఇచ్చే జవాబు {w}, అది వేరు. సరిచూడండి: {fn} {T}° = {d}.","sw.same":"సరిచూడండి: {fn} {T}° = {d}, అదే.","sw.try":"ప్రయత్నించండి: x మార్చి, సూత్రం జవాబు, నేరుగా వచ్చే జవాబు కలిసి మారడం చూడండి.",
  "ex.tide":"🌊 పోటు ఎత్తు: తరంగ ప్రమేయం R co⁠s(x − α)","p.ha":"a (a co⁠s x + b si⁠n x లో)","p.hb":"b (a co⁠s x + b si⁠n x లో)","v.hf":"తరంగ రూపం","v.val":"x వద్ద విలువ","v.mxmn":"గరిష్ఠం, కనిష్ఠం (x వద్ద)","c.wave":"a co⁠s x + b si⁠n x ఒకే తరంగం","t4.tide":"ఒకే ఆవర్తనం ఉన్న రెండు తరంగాలు, ఉదా. పోటు రెండు లాగుడులు లేదా రెండు ఏకాంతర వోల్టేజీలు, కలిసి ఒక తరంగం అవుతాయి: ఇంజనీర్లు ఇలాగే దాని కంపన పరిమితి R, దశ α కనుగొంటారు.","th.1":"{a} co⁠s x + {b} si⁠n x ఒకే తరంగం: R co⁠s(x − α) = R co⁠s α co⁠s x + R si⁠n α si⁠n x విస్తరించి R co⁠s α = {a}, R si⁠n α = {b} గా పోల్చండి.","th.2":"వర్గాలు కూడితే R = √({a}² + {b}²) = {R}; భాగిస్తే ta⁠n α = {b} ÷ {a}, (a, b) పాదం {q} లో ఉండటంతో α = {al}°.","th.3":"కాబట్టి గరిష్ఠ విలువ {R}, x = {mx}° వద్ద; కనిష్ఠం −{R}, x = {mn}° వద్ద. x = {x}° వద్ద విలువ {v}.","qh1":"బోర్డుపై: {a} co⁠s x {s} {B} si⁠n x ను R co⁠s(x − α) రూపంలో రాయండి, R > 0, 0° ≤ α < 360°. గరిష్ఠ, కనిష్ఠ విలువలు చెప్పండి.","sh1":"గరిష్ఠం {R}, x = {mx}° వద్ద; కనిష్ఠం −{R}, x = {mn}° వద్ద","qh2":"0° ≤ x < 360° కు {a} co⁠s x + {b} si⁠n x = {k} సాధించండి.","qh3":"{R} co⁠s(x − {al}°) ను a co⁠s x + b si⁠n x రూపంలో విస్తరించండి.","qh4":"పోటు ఎత్తు h = {k} + {a} co⁠s x + {b} si⁠n x మీటర్లు. అత్యధిక, అత్యల్ప పోటు కనుగొనండి.","ah4":"అత్యధికం {mx} మీ, అత్యల్పం {mn} మీ",
  "t3.half":"అర్ధ కోణం (x యొక్క ఉపగుణిజం): co⁠s x = 1 − 2 si⁠n²(x ÷ 2) = 2 co⁠s²(x ÷ 2) − 1 నుంచి వస్తుంది. ± గుర్తు x ÷ 2 ఉన్న పాదంపై ఆధారపడుతుంది. {f} x లో సగం {naive}, కానీ {e} = {v}.",
  "name":"సంయుక్త, బహుళ కోణ సూత్రాలు",
  "fsub":"si⁠n(x ± y) = si⁠n x co⁠s y ± co⁠s x si⁠n y · co⁠s(x ± y) = co⁠s x co⁠s y ∓ si⁠n x si⁠n y · ta⁠n(x ± y) = (ta⁠n x ± ta⁠n y) ÷ (1 ∓ ta⁠n x ta⁠n y) · y = x పెడితే 2x, 2x + x తో 3x",
  "idea":"మొత్తం యొక్క si⁠n, si⁠n ల మొత్తం కాదు. ఏకాంక వృత్తంపై మొదట x, తర్వాత y తిప్పితే సూత్రాలు వస్తాయి; వాటి నుంచే si⁠n 2x, co⁠s 2x, ta⁠n 2x, 3x సూత్రాలు వస్తాయి.",
  "p.x":"కోణం x","p.y":"కోణం y","p.f":"ప్రమేయం","p.op":"కోణం",
  "ex.robot":"🤖 రోబో చేయి: భుజం + మోచేయి","ex.solar":"☀️ సౌర ఫలకం, సూర్యుడు","ex.kick":"⚽ ఫుట్‌బాల్ తన్ను: దూరం, si⁠n 2x","ex.roads":"🛣️ రెండు రోడ్ల మధ్య కోణం",
  "v.ang":"బోర్డుపై కోణం","v.form":"సూత్రంతో","v.dir":"నేరుగా",
  "t1":"సూత్రం వాడండి: {fl}.",
  "t2":"సంఖ్యలు పెట్టండి: {num} = {v}. నేరుగా: {f} {T}° = {d}: అదే.",
  "t2u":"ఇక్కడ సూత్రంలో హారం 0 (లేదా ta⁠n x నిర్వచించబడదు), కాబట్టి ఈ కోణం వద్ద {e} నిర్వచించబడదు: co⁠s = 0 అయ్యే చోట ta⁠n ఉండదు.",
  "t3.add":"అడగండి: {e} అంటే {f} x, {f} y లను కలపడం (లేదా తీసివేయడం) యేనా? అది {naive} ఇస్తుంది, కానీ {e} = {v}. మధ్య పదాలు ముఖ్యం.",
  "t3.dbl":"అడగండి: {e} = 2 {f} x యేనా? {f} x కి రెట్టింపు {naive}, కానీ {e} = {v}. అలాగే co⁠s 2x = 2 co⁠s²x − 1 = 1 − 2 si⁠n²x, కాబట్టి si⁠n²x = (1 − co⁠s 2x) ÷ 2.",
  "t3.tri":"త్రిగుణ కోణం: 3x = 2x + x గా రాసి మొత్తం, ద్విగుణ కోణ సూత్రాలు వాడండి. {f} x కి మూడు రెట్లు {naive}, కానీ {e} = {v}.",
  "t4.robot":"ముంజేయి x + y = {xy}° దిశలో ఉంది, కాబట్టి ముంజేయి ప్రతి మీటరు si⁠n(x + y) = {sxy} m పైకి లేస్తుంది. రోబో నియంత్రకాలు ప్రతి కీలుకూ ఈ సూత్రాలు వాడతాయి.",
  "t4.solar":"సూర్యుడు ఫలకానికి ఎదురుగా ఉన్నప్పుడు అది ఎక్కువ కాంతి పట్టుకుంటుంది: పట్టుకునే భాగం co⁠s(x − y) = {cxmy}, సూర్యుడు {x}° వద్ద, ఫలకం {y}° వైపు.",
  "t4.kick":"గాలి లేకుంటే {x}° వద్ద తన్నిన బంతి దూరం si⁠n 2x = {s2x} కి అనులోమానుపాతం. 45° వద్ద అత్యధిక దూరం, ఎందుకంటే si⁠n 90° = 1.",
  "t4.roads":"రెండు రోడ్లు కూడలి నుంచి తూర్పుకు {x}°, {y}° కోణాలలో వెళ్తాయి. వాటి మధ్య కోణం x − y = {xmy}°, ta⁠n(x − y) = {tmy}.",
  "t5":"ఎందుకు: ఏకాంక వృత్తంపై బిందువు (co⁠s y, si⁠n y) ని ఇంకా x తిప్పితే అది (co⁠s(x + y), si⁠n(x + y)) వద్దకు చేరుతుంది. y బదులు −y పెడితే x − y, y = x పెడితే 2x.",
  "q1":"బోర్డుపై: x = {x}°, y = {y}°. సూత్రంతో {e} కనుగొని, నేరుగా సరిచూడండి.",
  "s1c":"సరిచూడటం: {f} {T}° = {d}",
  "q2":"కాలిక్యులేటర్ లేకుండా, కోణాన్ని {s} గా రాసి {e} కనుగొనండి.",
  "q3":"x ఒక అల్పకోణం, si⁠n x = {a}/{h}. si⁠n 2x, co⁠s 2x కనుగొనండి.",
  "q4":"ta⁠n A = {a}, ta⁠n B = {b}. ta⁠n(A + B) కనుగొనండి.",
  "q5":"co⁠s x = {c}. co⁠s 3x కనుగొనండి."
 },
 ta:{
  "sw.undef":"வரையறுக்கப்படவில்லை (மிகச் செங்குத்து: மதிப்பு இல்லை)","sw.waves":"இரண்டு அலைகள் (ஓதத்தின் மேல் இரண்டு இழுப்புகள் போல) கூடுகின்றன: {a} × cos x {sg} {b} × sin x.","sw.oneWave":"ஒரே தாளம் கொண்ட இரண்டு அலைகள் எப்போதும் சேர்ந்து <b>ஒரே அலை</b> ஆகின்றன. அதன் உயரம் (வீச்சு R) √(a × a + b × b).","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, அலை {al}° நகர்ந்துள்ளது. எனவே மொத்தம் −{R}, +{R} இடையே ஆடுகிறது.","sw.at":"x = {x}° இல் மொத்தம் {v}. உச்சம் x = {mx}° இல் உள்ளது.","sw.tryW":"முயன்று பாருங்கள்: a, b ஐ மாற்றி, சேர்ந்த அலை பெரிதாவதையோ சிறிதாவதையோ பாருங்கள்.","sw.robot":"ஒரு ரோபோ கை: தோள் {x}° திரும்புகிறது, முழங்கை மேலும் {y}° திரும்புகிறது.","sw.solar":"சூரியன் {x}° இல் உள்ளது, சூரியத் தகடு {y}° நோக்கி உள்ளது.","sw.kick":"ஒரு கால்பந்து தரையிலிருந்து {x}° மேல்நோக்கி உதைக்கப்படுகிறது.","sw.roads":"ஒரு சந்திப்பிலிருந்து இரண்டு சாலைகள் கிழக்கிலிருந்து {x}°, {y}° இல் பிரிகின்றன.","sw.tide":"{x}°, {y}° கோணங்களைப் பார்க்கிறோம்.","sw.need":"நமக்குத் தேவை: {e}; இங்கே கோணம் {op} = {T}°.","sw.careXY":"கவனம்: சேர்ந்த கோணத்தின் {fn} என்பது பகுதிகளைக் கூட்டுவதோ பெருக்குவதோ <b>அல்ல</b>. சிறப்புச் சூத்திரங்கள் (கூட்டுக் கோண விதிகள்) அதை x, y இன் si⁠n, co⁠s, ta⁠n இலிருந்து கட்டுகின்றன.","sw.careX":"கவனம்: சேர்ந்த கோணத்தின் {fn} என்பது பகுதிகளைக் கூட்டுவதோ பெருக்குவதோ <b>அல்ல</b>. சிறப்புச் சூத்திரங்கள் (கூட்டுக் கோண விதிகள்) அதை x இன் si⁠n, co⁠s, ta⁠n இலிருந்து கட்டுகின்றன.","sw.rule":"விதி: {fl}. எண்களுடன்: {num} = <b>{v}</b>.","sw.wrong":"தவறான குறுக்குவழி தரும் விடை {w}, அது வேறு. சரிபார்ப்பு: {fn} {T}° = {d}.","sw.same":"சரிபார்ப்பு: {fn} {T}° = {d}, அதே.","sw.try":"முயன்று பாருங்கள்: x ஐ மாற்றி, சூத்திர விடையும் நேரடி விடையும் சேர்ந்து மாறுவதைப் பாருங்கள்.",
  "ex.tide":"🌊 ஓத உயரம்: அலைச் சார்பு R co⁠s(x − α)","p.ha":"a (a co⁠s x + b si⁠n x இல்)","p.hb":"b (a co⁠s x + b si⁠n x இல்)","v.hf":"அலை வடிவம்","v.val":"x இல் மதிப்பு","v.mxmn":"பெருமம், சிறுமம் (x இல்)","c.wave":"a co⁠s x + b si⁠n x ஒரே அலை","t4.tide":"ஒரே அலைவுக்காலம் கொண்ட இரு அலைகள், எ.கா. ஓதத்தின் இரு இழுப்புகள் அல்லது இரு மாறுதிசை மின்னழுத்தங்கள், சேர்ந்து ஒரே அலையாகின்றன: பொறியாளர்கள் இப்படியே அதன் வீச்சு R, கட்டம் α ஐக் காண்கின்றனர்.","th.1":"{a} co⁠s x + {b} si⁠n x ஒரே அலை: R co⁠s(x − α) = R co⁠s α co⁠s x + R si⁠n α si⁠n x என விரித்து R co⁠s α = {a}, R si⁠n α = {b} என ஒப்பிடுக.","th.2":"வர்க்கித்துக் கூட்டினால் R = √({a}² + {b}²) = {R}; வகுத்தால் ta⁠n α = {b} ÷ {a}, (a, b) கால்பகுதி {q} இல் இருப்பதால் α = {al}°.","th.3":"எனவே பெரும மதிப்பு {R}, x = {mx}° இல்; சிறுமம் −{R}, x = {mn}° இல். x = {x}° இல் மதிப்பு {v}.","qh1":"பலகையில்: {a} co⁠s x {s} {B} si⁠n x ஐ R co⁠s(x − α) வடிவில் எழுதுக, R > 0, 0° ≤ α < 360°. பெருமம், சிறுமம் கூறுக.","sh1":"பெருமம் {R}, x = {mx}° இல்; சிறுமம் −{R}, x = {mn}° இல்","qh2":"0° ≤ x < 360° க்கு {a} co⁠s x + {b} si⁠n x = {k} ஐத் தீர்க்க.","qh3":"{R} co⁠s(x − {al}°) ஐ a co⁠s x + b si⁠n x வடிவில் விரிக்க.","qh4":"ஓத உயரம் h = {k} + {a} co⁠s x + {b} si⁠n x மீட்டர். அதிக, குறைந்த ஓதத்தைக் காண்க.","ah4":"அதிகம் {mx} மீ, குறைவு {mn} மீ",
  "t3.half":"அரைக் கோணம் (x இன் உட்மடங்கு): co⁠s x = 1 − 2 si⁠n²(x ÷ 2) = 2 co⁠s²(x ÷ 2) − 1 இலிருந்து வருகிறது. ± குறி x ÷ 2 இன் கால்பகுதியைப் பொறுத்தது. {f} x இன் பாதி {naive}, ஆனால் {e} = {v}.",
  "name":"கூட்டுக் கோண, மடங்குக் கோண சூத்திரங்கள்",
  "fsub":"si⁠n(x ± y) = si⁠n x co⁠s y ± co⁠s x si⁠n y · co⁠s(x ± y) = co⁠s x co⁠s y ∓ si⁠n x si⁠n y · ta⁠n(x ± y) = (ta⁠n x ± ta⁠n y) ÷ (1 ∓ ta⁠n x ta⁠n y) · y = x எனில் 2x, 2x + x மூலம் 3x",
  "idea":"கூட்டலின் si⁠n, si⁠n களின் கூட்டல் அல்ல. அலகு வட்டத்தில் முதலில் x, பிறகு y சுழற்றினால் சூத்திரங்கள் கிடைக்கின்றன; அவற்றிலிருந்து si⁠n 2x, co⁠s 2x, ta⁠n 2x, 3x சூத்திரங்கள் வருகின்றன.",
  "p.x":"கோணம் x","p.y":"கோணம் y","p.f":"சார்பு","p.op":"கோணம்",
  "ex.robot":"🤖 இயந்திரக் கை: தோள் + முழங்கை","ex.solar":"☀️ சூரியத் தகடு, சூரியன்","ex.kick":"⚽ கால்பந்து உதை: தூரம், si⁠n 2x","ex.roads":"🛣️ இரு சாலைகளுக்கு இடையேயான கோணம்",
  "v.ang":"பலகையில் கோணம்","v.form":"சூத்திரம் மூலம்","v.dir":"நேரடியாக",
  "t1":"சூத்திரத்தைப் பயன்படுத்துக: {fl}.",
  "t2":"எண்களைப் பிரதியிடுக: {num} = {v}. நேரடியாக: {f} {T}° = {d}: அதுவே.",
  "t2u":"இங்கே சூத்திரத்தின் பகுதி 0 (அல்லது ta⁠n x வரையறுக்கப்படவில்லை), எனவே இந்தக் கோணத்தில் {e} வரையறுக்கப்படவில்லை: co⁠s = 0 ஆகும் இடத்தில் ta⁠n இல்லை.",
  "t3.add":"கேளுங்கள்: {e} என்பது {f} x, {f} y ஐக் கூட்டுவது (அல்லது கழிப்பது) தானா? அது {naive} தரும், ஆனால் {e} = {v}. குறுக்கு உறுப்புகள் முக்கியம்.",
  "t3.dbl":"கேளுங்கள்: {e} = 2 {f} x ஆ? {f} x இன் இருமடங்கு {naive}, ஆனால் {e} = {v}. மேலும் co⁠s 2x = 2 co⁠s²x − 1 = 1 − 2 si⁠n²x, எனவே si⁠n²x = (1 − co⁠s 2x) ÷ 2.",
  "t3.tri":"மும்மடங்குக் கோணம்: 3x = 2x + x என எழுதி கூட்டல், இரட்டைக் கோண சூத்திரங்களைப் பயன்படுத்துக. {f} x இன் மும்மடங்கு {naive}, ஆனால் {e} = {v}.",
  "t4.robot":"முன்கை x + y = {xy}° திசையில் உள்ளது, எனவே முன்கையின் ஒவ்வொரு மீட்டரும் si⁠n(x + y) = {sxy} m உயர்கிறது. இயந்திரக் கட்டுப்படுத்திகள் ஒவ்வொரு மூட்டுக்கும் இந்தச் சூத்திரங்களைப் பயன்படுத்துகின்றன.",
  "t4.solar":"சூரியன் தகட்டுக்கு நேர் எதிரே இருக்கும்போது அது அதிக ஒளியைப் பிடிக்கிறது: பிடிக்கும் பங்கு co⁠s(x − y) = {cxmy}, சூரியன் {x}° இல், தகடு {y}° நோக்கி.",
  "t4.kick":"காற்று இல்லாமல் {x}° இல் உதைத்த பந்தின் தூரம் si⁠n 2x = {s2x} க்கு விகிதசமம். 45° இல் அதிகத் தூரம், ஏனெனில் si⁠n 90° = 1.",
  "t4.roads":"இரு சாலைகள் ஒரு சந்திப்பிலிருந்து கிழக்கிலிருந்து {x}°, {y}° இல் பிரிகின்றன. அவற்றுக்கு இடையேயான கோணம் x − y = {xmy}°, ta⁠n(x − y) = {tmy}.",
  "t5":"ஏன்: அலகு வட்டத்தில் புள்ளி (co⁠s y, si⁠n y) ஐ மேலும் x சுழற்றினால் அது (co⁠s(x + y), si⁠n(x + y)) ஐ அடைகிறது. y க்குப் பதில் −y வைத்தால் x − y, y = x வைத்தால் 2x.",
  "q1":"பலகையில்: x = {x}°, y = {y}°. சூத்திரம் மூலம் {e} காண்க, பிறகு நேரடியாகச் சரிபார்க்க.",
  "s1c":"சரிபார்ப்பு: {f} {T}° = {d}",
  "q2":"கணிப்பான் இல்லாமல், கோணத்தை {s} என எழுதி {e} காண்க.",
  "q3":"x ஒரு குறுங்கோணம், si⁠n x = {a}/{h}. si⁠n 2x, co⁠s 2x காண்க.",
  "q4":"ta⁠n A = {a}, ta⁠n B = {b}. ta⁠n(A + B) காண்க.",
  "q5":"co⁠s x = {c}. co⁠s 3x காண்க."
 },
 kn:{
  "sw.undef":"ವ್ಯಾಖ್ಯಾನಿತವಲ್ಲ (ತುಂಬಾ ಕಡಿದು: ಮೌಲ್ಯವಿಲ್ಲ)","sw.waves":"ಎರಡು ಅಲೆಗಳು (ಉಬ್ಬರದ ಮೇಲಿನ ಎರಡು ಎಳೆತಗಳಂತೆ) ಕೂಡುತ್ತವೆ: {a} × cos x {sg} {b} × sin x.","sw.oneWave":"ಒಂದೇ ಲಯದ ಎರಡು ಅಲೆಗಳು ಯಾವಾಗಲೂ ಸೇರಿ <b>ಒಂದೇ ಅಲೆ</b> ಆಗುತ್ತವೆ. ಅದರ ಎತ್ತರ (ಕಂಪನ ವಿಸ್ತಾರ R) √(a × a + b × b).","sw.R":"R = √({a2} + {b2}) = <b>{R}</b>, ಅಲೆ {al}° ಸರಿದಿದೆ. ಆದ್ದರಿಂದ ಒಟ್ಟು −{R} ಮತ್ತು +{R} ನಡುವೆ ತೂಗಾಡುತ್ತದೆ.","sw.at":"x = {x}° ನಲ್ಲಿ ಒಟ್ಟು {v}. ಶಿಖರ x = {mx}° ನಲ್ಲಿದೆ.","sw.tryW":"ಪ್ರಯತ್ನಿಸಿ: a ಮತ್ತು b ಬದಲಾಯಿಸಿ, ಸೇರಿದ ಅಲೆ ದೊಡ್ಡದಾಗುವುದನ್ನು ಅಥವಾ ಚಿಕ್ಕದಾಗುವುದನ್ನು ನೋಡಿ.","sw.robot":"ಒಂದು ರೋಬೋ ತೋಳು: ಭುಜ {x}° ತಿರುಗುತ್ತದೆ, ಮೊಣಕೈ ಇನ್ನೂ {y}° ತಿರುಗುತ್ತದೆ.","sw.solar":"ಸೂರ್ಯ {x}° ನಲ್ಲಿದ್ದಾನೆ, ಸೌರ ಫಲಕ {y}° ಕಡೆಗೆ ಮುಖ ಮಾಡಿದೆ.","sw.kick":"ಒಂದು ಫುಟ್‌ಬಾಲನ್ನು ನೆಲದಿಂದ {x}° ಮೇಲಕ್ಕೆ ಒದೆಯಲಾಗುತ್ತದೆ.","sw.roads":"ಒಂದು ವೃತ್ತದಿಂದ ಎರಡು ರಸ್ತೆಗಳು ಪೂರ್ವದಿಂದ {x}° ಮತ್ತು {y}° ನಲ್ಲಿ ಹೊರಡುತ್ತವೆ.","sw.tide":"{x}° ಮತ್ತು {y}° ಕೋನಗಳನ್ನು ನೋಡುತ್ತೇವೆ.","sw.need":"ನಮಗೆ ಬೇಕಾದದ್ದು: {e}; ಇಲ್ಲಿ ಕೋನ {op} = {T}°.","sw.careXY":"ಎಚ್ಚರ: ಸೇರಿದ ಕೋನದ {fn} ಎಂದರೆ ಭಾಗಗಳನ್ನು ಕೂಡಿಸುವುದು ಅಥವಾ ಗುಣಿಸುವುದು <b>ಅಲ್ಲ</b>. ವಿಶೇಷ ಸೂತ್ರಗಳು (ಸಂಯುಕ್ತ ಕೋನ ನಿಯಮಗಳು) ಅದನ್ನು x ಮತ್ತು y ಯ si⁠n, co⁠s, ta⁠n ಗಳಿಂದ ಕಟ್ಟುತ್ತವೆ.","sw.careX":"ಎಚ್ಚರ: ಸೇರಿದ ಕೋನದ {fn} ಎಂದರೆ ಭಾಗಗಳನ್ನು ಕೂಡಿಸುವುದು ಅಥವಾ ಗುಣಿಸುವುದು <b>ಅಲ್ಲ</b>. ವಿಶೇಷ ಸೂತ್ರಗಳು (ಸಂಯುಕ್ತ ಕೋನ ನಿಯಮಗಳು) ಅದನ್ನು x ನ si⁠n, co⁠s, ta⁠n ಗಳಿಂದ ಕಟ್ಟುತ್ತವೆ.","sw.rule":"ನಿಯಮ: {fl}. ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ: {num} = <b>{v}</b>.","sw.wrong":"ತಪ್ಪು ಅಡ್ಡದಾರಿ ಕೊಡುವ ಉತ್ತರ {w}, ಅದು ಬೇರೆ. ಪರಿಶೀಲನೆ: {fn} {T}° = {d}.","sw.same":"ಪರಿಶೀಲನೆ: {fn} {T}° = {d}, ಅದೇ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: x ಬದಲಾಯಿಸಿ, ಸೂತ್ರದ ಉತ್ತರ ಮತ್ತು ನೇರ ಉತ್ತರ ಒಟ್ಟಿಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "ex.tide":"🌊 ಉಬ್ಬರದ ಎತ್ತರ: ಅಲೆ ಫಲನ R co⁠s(x − α)","p.ha":"a (a co⁠s x + b si⁠n x ನಲ್ಲಿ)","p.hb":"b (a co⁠s x + b si⁠n x ನಲ್ಲಿ)","v.hf":"ಅಲೆ ರೂಪ","v.val":"x ನಲ್ಲಿ ಮೌಲ್ಯ","v.mxmn":"ಗರಿಷ್ಠ, ಕನಿಷ್ಠ (x ನಲ್ಲಿ)","c.wave":"a co⁠s x + b si⁠n x ಒಂದೇ ಅಲೆ","t4.tide":"ಒಂದೇ ಆವರ್ತಕಾಲದ ಎರಡು ಅಲೆಗಳು, ಉದಾ. ಉಬ್ಬರದ ಎರಡು ಸೆಳೆತಗಳು ಅಥವಾ ಎರಡು ಪರ್ಯಾಯ ವೋಲ್ಟೇಜ್‌ಗಳು, ಸೇರಿ ಒಂದೇ ಅಲೆಯಾಗುತ್ತವೆ: ಎಂಜಿನಿಯರ್‌ಗಳು ಹೀಗೆಯೇ ಅದರ ಕಂಪನಾಂಕ R ಮತ್ತು ಹಂತ α ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.","th.1":"{a} co⁠s x + {b} si⁠n x ಒಂದೇ ಅಲೆ: R co⁠s(x − α) = R co⁠s α co⁠s x + R si⁠n α si⁠n x ವಿಸ್ತರಿಸಿ R co⁠s α = {a}, R si⁠n α = {b} ಎಂದು ಹೋಲಿಸಿ.","th.2":"ವರ್ಗ ಮಾಡಿ ಕೂಡಿದರೆ R = √({a}² + {b}²) = {R}; ಭಾಗಿಸಿದರೆ ta⁠n α = {b} ÷ {a}, (a, b) ಚತುರ್ಥಕ {q} ರಲ್ಲಿರುವುದರಿಂದ α = {al}°.","th.3":"ಆದ್ದರಿಂದ ಗರಿಷ್ಠ ಮೌಲ್ಯ {R}, x = {mx}° ನಲ್ಲಿ; ಕನಿಷ್ಠ −{R}, x = {mn}° ನಲ್ಲಿ. x = {x}° ನಲ್ಲಿ ಮೌಲ್ಯ {v}.","qh1":"ಫಲಕದಲ್ಲಿ: {a} co⁠s x {s} {B} si⁠n x ಅನ್ನು R co⁠s(x − α) ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ, R > 0, 0° ≤ α < 360°. ಗರಿಷ್ಠ, ಕನಿಷ್ಠ ತಿಳಿಸಿ.","sh1":"ಗರಿಷ್ಠ {R}, x = {mx}° ನಲ್ಲಿ; ಕನಿಷ್ಠ −{R}, x = {mn}° ನಲ್ಲಿ","qh2":"0° ≤ x < 360° ಗೆ {a} co⁠s x + {b} si⁠n x = {k} ಬಿಡಿಸಿ.","qh3":"{R} co⁠s(x − {al}°) ಅನ್ನು a co⁠s x + b si⁠n x ರೂಪದಲ್ಲಿ ವಿಸ್ತರಿಸಿ.","qh4":"ಉಬ್ಬರದ ಎತ್ತರ h = {k} + {a} co⁠s x + {b} si⁠n x ಮೀಟರ್. ಅತಿ ಎತ್ತರದ ಮತ್ತು ಅತಿ ತಗ್ಗಿನ ಉಬ್ಬರ ಕಂಡುಹಿಡಿಯಿರಿ.","ah4":"ಅತಿ ಎತ್ತರ {mx} ಮೀ, ಅತಿ ತಗ್ಗು {mn} ಮೀ",
  "t3.half":"ಅರ್ಧ ಕೋನ (x ನ ಉಪಗುಣಕ): co⁠s x = 1 − 2 si⁠n²(x ÷ 2) = 2 co⁠s²(x ÷ 2) − 1 ರಿಂದ ಬರುತ್ತದೆ. ± ಚಿಹ್ನೆ x ÷ 2 ಇರುವ ಚತುರ್ಥಕವನ್ನು ಅವಲಂಬಿಸಿದೆ. {f} x ನ ಅರ್ಧ {naive}, ಆದರೆ {e} = {v}.",
  "name":"ಸಂಯುಕ್ತ ಮತ್ತು ಬಹುಕೋನ ಸೂತ್ರಗಳು",
  "fsub":"si⁠n(x ± y) = si⁠n x co⁠s y ± co⁠s x si⁠n y · co⁠s(x ± y) = co⁠s x co⁠s y ∓ si⁠n x si⁠n y · ta⁠n(x ± y) = (ta⁠n x ± ta⁠n y) ÷ (1 ∓ ta⁠n x ta⁠n y) · y = x ಇಟ್ಟರೆ 2x, 2x + x ನಿಂದ 3x",
  "idea":"ಮೊತ್ತದ si⁠n, si⁠n ಗಳ ಮೊತ್ತವಲ್ಲ. ಏಕಮಾನ ವೃತ್ತದಲ್ಲಿ ಮೊದಲು x, ನಂತರ y ತಿರುಗಿಸಿದರೆ ಸೂತ್ರಗಳು ಸಿಗುತ್ತವೆ; ಅವುಗಳಿಂದ si⁠n 2x, co⁠s 2x, ta⁠n 2x ಮತ್ತು 3x ಸೂತ್ರಗಳು ಬರುತ್ತವೆ.",
  "p.x":"ಕೋನ x","p.y":"ಕೋನ y","p.f":"ಫಲನ","p.op":"ಕೋನ",
  "ex.robot":"🤖 ರೋಬೋಟ್ ತೋಳು: ಭುಜ + ಮೊಣಕೈ","ex.solar":"☀️ ಸೌರ ಫಲಕ ಮತ್ತು ಸೂರ್ಯ","ex.kick":"⚽ ಫುಟ್‌ಬಾಲ್ ಒದೆತ: ದೂರ ಮತ್ತು si⁠n 2x","ex.roads":"🛣️ ಎರಡು ರಸ್ತೆಗಳ ನಡುವಿನ ಕೋನ",
  "v.ang":"ಫಲಕದ ಮೇಲಿನ ಕೋನ","v.form":"ಸೂತ್ರದಿಂದ","v.dir":"ನೇರವಾಗಿ",
  "t1":"ಸೂತ್ರ ಬಳಸಿ: {fl}.",
  "t2":"ಸಂಖ್ಯೆಗಳನ್ನು ಆದೇಶಿಸಿ: {num} = {v}. ನೇರವಾಗಿ: {f} {T}° = {d}: ಅದೇ.",
  "t2u":"ಇಲ್ಲಿ ಸೂತ್ರದ ಛೇದ 0 (ಅಥವಾ ta⁠n x ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ), ಆದ್ದರಿಂದ ಈ ಕೋನದಲ್ಲಿ {e} ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ: co⁠s = 0 ಆಗುವಲ್ಲಿ ta⁠n ಇಲ್ಲ.",
  "t3.add":"ಕೇಳಿ: {e} ಎಂದರೆ {f} x ಮತ್ತು {f} y ಕೂಡಿಸುವುದೇ (ಅಥವಾ ಕಳೆಯುವುದೇ)? ಅದು {naive} ಕೊಡುತ್ತದೆ, ಆದರೆ {e} = {v}. ಅಡ್ಡ ಪದಗಳು ಮುಖ್ಯ.",
  "t3.dbl":"ಕೇಳಿ: {e} = 2 {f} x ಆಗುತ್ತದೆಯೇ? {f} x ನ ಎರಡರಷ್ಟು {naive}, ಆದರೆ {e} = {v}. ಹಾಗೆಯೇ co⁠s 2x = 2 co⁠s²x − 1 = 1 − 2 si⁠n²x, ಆದ್ದರಿಂದ si⁠n²x = (1 − co⁠s 2x) ÷ 2.",
  "t3.tri":"ತ್ರಿಗುಣ ಕೋನ: 3x = 2x + x ಎಂದು ಬರೆದು ಮೊತ್ತ ಮತ್ತು ದ್ವಿಗುಣ ಕೋನ ಸೂತ್ರಗಳನ್ನು ಬಳಸಿ. {f} x ನ ಮೂರರಷ್ಟು {naive}, ಆದರೆ {e} = {v}.",
  "t4.robot":"ಮುಂದೋಳು x + y = {xy}° ದಿಕ್ಕಿನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಮುಂದೋಳಿನ ಪ್ರತಿ ಮೀಟರ್ si⁠n(x + y) = {sxy} m ಮೇಲೇರುತ್ತದೆ. ರೋಬೋಟ್ ನಿಯಂತ್ರಕಗಳು ಪ್ರತಿ ಕೀಲಿಗೂ ಈ ಸೂತ್ರಗಳನ್ನು ಬಳಸುತ್ತವೆ.",
  "t4.solar":"ಸೂರ್ಯ ಫಲಕಕ್ಕೆ ನೇರ ಎದುರಿದ್ದಾಗ ಅದು ಹೆಚ್ಚು ಬೆಳಕು ಹಿಡಿಯುತ್ತದೆ: ಹಿಡಿಯುವ ಪಾಲು co⁠s(x − y) = {cxmy}, ಸೂರ್ಯ {x}° ನಲ್ಲಿ, ಫಲಕ {y}° ಕಡೆಗೆ.",
  "t4.kick":"ಗಾಳಿ ಇಲ್ಲದೆ {x}° ನಲ್ಲಿ ಒದ್ದ ಚೆಂಡಿನ ದೂರ si⁠n 2x = {s2x} ಗೆ ಅನುಪಾತೀಯ. 45° ನಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ದೂರ, ಏಕೆಂದರೆ si⁠n 90° = 1.",
  "t4.roads":"ಎರಡು ರಸ್ತೆಗಳು ಒಂದು ವೃತ್ತದಿಂದ ಪೂರ್ವಕ್ಕೆ {x}° ಮತ್ತು {y}° ಕೋನಗಳಲ್ಲಿ ಹೊರಡುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ಕೋನ x − y = {xmy}°, ta⁠n(x − y) = {tmy}.",
  "t5":"ಏಕೆ: ಏಕಮಾನ ವೃತ್ತದಲ್ಲಿ ಬಿಂದು (co⁠s y, si⁠n y) ಅನ್ನು ಇನ್ನೂ x ತಿರುಗಿಸಿದರೆ ಅದು (co⁠s(x + y), si⁠n(x + y)) ತಲುಪುತ್ತದೆ. y ಬದಲು −y ಇಟ್ಟರೆ x − y, y = x ಇಟ್ಟರೆ 2x.",
  "q1":"ಫಲಕದಲ್ಲಿ: x = {x}°, y = {y}°. ಸೂತ್ರದಿಂದ {e} ಕಂಡುಹಿಡಿದು, ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
  "s1c":"ಪರಿಶೀಲನೆ: {f} {T}° = {d}",
  "q2":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ, ಕೋನವನ್ನು {s} ಎಂದು ಬರೆದು {e} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"x ಒಂದು ಲಘುಕೋನ, si⁠n x = {a}/{h}. si⁠n 2x ಮತ್ತು co⁠s 2x ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ta⁠n A = {a} ಮತ್ತು ta⁠n B = {b}. ta⁠n(A + B) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"co⁠s x = {c}. co⁠s 3x ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; cmw = route boost; dblw/triw/sumw/difw pick the angle in parse()
kw:{
  en:{hfw:["harmonic form", "wave function", "r cos(x − α)", "r cos(x - α)"],law:["harmonic form","wave function","half angle","half-angle","sub-multiple","compound angle","double angle","triple angle","multiple angle","sum formula","addition formula","sin(a + b)","cos(a + b)","sin(x + y)","cos(x - y)","sin 2x","cos 2x","tan 2x","sin 3x","cos 3x"],
    ex:{tide:["harmonic form", "tide", "wave function", "r cos(x"],robot:["robot","shoulder","elbow"],solar:["solar panel","panel","sunlight"],kick:["football","kick","projectile range"],roads:["roads","road junction","two roads"]},
    param:{x:["angle x"]},
    cmw:["half angle","compound angle","double angle","triple angle","multiple angle","addition formula"],
    halfw:["half angle","half-angle","sub-multiple"],
    dblw:["double angle","double-angle"],triw:["triple angle","triple-angle"],sumw:["sum of two angles","addition formula"],difw:["difference of two angles","subtraction formula"]},
  es:{hfw:["forma armónica"],law:["forma armónica","ángulo mitad","ángulo medio","ángulo doble","ángulo triple","ángulo compuesto","suma de ángulos","diferencia de ángulos","fórmula de la suma"],
    ex:{tide:["forma armónica", "marea"],robot:["robot","brazo"],solar:["panel solar","placa solar"],kick:["balón","patada","fútbol"],roads:["carreteras","cruce"]},
    param:{x:["ángulo x"]},
    cmw:["ángulo mitad","ángulo doble","ángulo triple","ángulo compuesto","suma de ángulos"],
    halfw:["ángulo mitad","ángulo medio"],
    dblw:["ángulo doble"],triw:["ángulo triple"],sumw:["suma de ángulos"],difw:["diferencia de ángulos"]},
  hi:{hfw:["हार्मोनिक रूप"],law:["हार्मोनिक रूप","अर्ध कोण","द्विगुण कोण","त्रिगुण कोण","योग कोण","संयुक्त कोण","कोणों का योग"],
    ex:{tide:["हार्मोनिक रूप", "ज्वार"],robot:["रोबोट"],solar:["सौर पैनल","पैनल"],kick:["फुटबॉल","किक"],roads:["सड़क","चौराहा"]},
    param:{x:["कोण x"]},
    cmw:["अर्ध कोण","द्विगुण कोण","त्रिगुण कोण","संयुक्त कोण","कोणों का योग"],
    halfw:["अर्ध कोण"],
    dblw:["द्विगुण कोण"],triw:["त्रिगुण कोण"],sumw:["कोणों का योग"],difw:["कोणों का अंतर"]},
  te:{hfw:["తరంగ ప్రమేయం"],law:["తరంగ ప్రమేయం","అర్ధ కోణ","ద్విగుణ కోణ","త్రిగుణ కోణ","సంయుక్త కోణ","కోణాల మొత్తం"],
    ex:{tide:["తరంగ ప్రమేయం", "పోటు"],robot:["రోబో"],solar:["సౌర ఫలక","సోలార్"],kick:["ఫుట్‌బాల్","తన్ను"],roads:["రోడ్లు","రోడ్డు"]},
    param:{x:["కోణం x"]},
    cmw:["అర్ధ కోణ","ద్విగుణ కోణ","త్రిగుణ కోణ","సంయుక్త కోణ"],
    halfw:["అర్ధ కోణ"],
    dblw:["ద్విగుణ కోణ"],triw:["త్రిగుణ కోణ"],sumw:["కోణాల మొత్తం"],difw:["కోణాల భేదం","కోణాల వ్యత్యాసం"]},
  ta:{hfw:["அலைச் சார்பு"],law:["அலைச் சார்பு","அரைக் கோண","இரட்டைக் கோண","மும்மடங்குக் கோண","கூட்டுக் கோண","கோணங்களின் கூடுதல்"],
    ex:{tide:["அலைச் சார்பு", "ஓதம்"],robot:["இயந்திரக் கை","ரோபோ"],solar:["சூரியத் தகடு","சோலார்"],kick:["கால்பந்து","உதை"],roads:["சாலைகள்","சாலை"]},
    param:{x:["கோணம் x"]},
    cmw:["அரைக் கோண","இரட்டைக் கோண","மும்மடங்குக் கோண","கூட்டுக் கோண"],
    halfw:["அரைக் கோண"],
    dblw:["இரட்டைக் கோண"],triw:["மும்மடங்குக் கோண"],sumw:["கோணங்களின் கூடுதல்"],difw:["கோணங்களின் வித்தியாசம்"]},
  kn:{hfw:["ಅಲೆ ಫಲನ"],law:["ಅಲೆ ಫಲನ","ಅರ್ಧ ಕೋನ","ದ್ವಿಗುಣ ಕೋನ","ತ್ರಿಗುಣ ಕೋನ","ಸಂಯುಕ್ತ ಕೋನ","ಕೋನಗಳ ಮೊತ್ತ"],
    ex:{tide:["ಅಲೆ ಫಲನ", "ಉಬ್ಬರ"],robot:["ರೋಬೋಟ್"],solar:["ಸೌರ ಫಲಕ","ಸೋಲಾರ್"],kick:["ಫುಟ್‌ಬಾಲ್","ಒದೆತ"],roads:["ರಸ್ತೆಗಳು","ರಸ್ತೆ"]},
    param:{x:["ಕೋನ x"]},
    cmw:["ಅರ್ಧ ಕೋನ","ದ್ವಿಗುಣ ಕೋನ","ತ್ರಿಗುಣ ಕೋನ","ಸಂಯುಕ್ತ ಕೋನ"],
    halfw:["ಅರ್ಧ ಕೋನ"],
    dblw:["ದ್ವಿಗುಣ ಕೋನ"],triw:["ತ್ರಿಗುಣ ಕೋನ"],sumw:["ಕೋನಗಳ ಮೊತ್ತ"],difw:["ಕೋನಗಳ ವ್ಯತ್ಯಾಸ"]}
}
});
})(window.TB);
