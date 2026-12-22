// Scatter Plots, Line of Fit & Correlation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='scatter', tx=TB.tr(ID);
const V=['•↗','✎','⫶','rₛ'];   // best-fit line, my line, residual plot, ranks (Spearman) + PMCC test
// critical values of the PMCC r, 5 % two-tailed (2.5 % one-tailed), n = 6 … 30
const CV=[0.8114,0.7545,0.7067,0.6664,0.6319,0.6021,0.5760,0.5529,0.5324,0.5140,0.4973,0.4821,0.4683,0.4555,0.4438,0.4329,0.4227,0.4132,0.4044,0.3961,0.3882,0.3809,0.3739,0.3673,0.3610], cvOf=n=>CV[clamp(n,6,30)-6];
const ranks=v=>{ const o=v.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]), R=new Array(v.length); o.forEach(([,i],k)=>{ R[i]=k+1; }); return R; };
const spear=P=>{ const rx=ranks(P.map(q=>q[0])), ry=ranks(P.map(q=>q[1])), d=rx.map((v,i)=>v-ry[i]), d2=d.reduce((s,v)=>s+v*v,0), n=P.length; return {rx,ry,d,d2,rs:1-6*d2/(n*(n*n-1))}; };
const vi=v=>Math.max(0,V.indexOf(v));
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233)*43758.5453);
const hz=i=>(hu(i,1)+hu(i,2)+hu(i,3)-1.5)*2;   // fixed pseudo-normal noise for point i (no randomness: the same picture every time)
const sgn=v=>(v<0?'− ':'+ ')+fmt(Math.abs(v));
TB.topic({
id:ID, subj:'math', ord:10.4, short:"ŷ = ax + b · r",
hint:[],
route:[{re:"spearman|rank correlation|critical value[^.?]*(pmcc|correlation)|(pmcc|correlation coefficient)[^.?]*critical|test for (zero )?correlation|correlaci[oó]n (de rangos|por rangos)|स्पीयरमैन|कोटि सहसंबंध|స్పియర్‌మాన్|కోటి సహసంబంధ|ஸ்பியர்மேன்|தர ஒட்டுறவு|ಸ್ಪಿಯರ್‌ಮನ್|ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ",s:30},{re:'scatter ?(plot|graph|diagram)|line of (best )?fit|best[- ]fit line|trend ?line|correlation|residual|causation|diagrama de dispersi|correlaci|causalidad|सहसंबंध|प्रकीर्ण|అవశేష చిత్ర|సహసంబంధ|విక్షేప|ஒட்டுறவு|சிதறல் வரைபட|ಸಹಸಂಬಂಧ|ಚದುರಿಕೆ',s:14}],
formula:'ŷ = ax + b',
params:{ v:{l:'p.v',choice:V}, m:{l:'p.m',u:'',min:-20,max:20,step:0.1}, b:{l:'p.b',u:'',min:-300,max:300,step:1}, e:{l:'p.e',u:'',min:0,max:100,step:0.5},
  n:{l:'p.n',u:'',min:6,max:30,step:1}, lm:{l:'p.lm',u:'',min:-20,max:20,step:0.1}, lb:{l:'p.lb',u:'',min:-300,max:300,step:1} },
examples:[
  {id:'icecream',set:{v:V[0],m:12,b:-150,e:25,n:16,lm:10,lb:-100},x0:18,x1:40,xp:35,col:'#ec407a'},
  {id:'study',set:{v:V[1],m:5,b:45,e:6,n:14,lm:4,lb:50},x0:0,x1:10,xp:7,col:'#5c6bc0'},
  {id:'span',set:{v:V[0],m:1,b:0,e:3,n:18,lm:1,lb:5},x0:135,x1:185,xp:170,col:'#43a047'},
  {id:'car',set:{v:V[2],m:-0.8,b:11,e:0.8,n:15,lm:-1,lb:12},x0:1,x1:12,xp:8,col:'#fb8c00'},
  {id:'judges',set:{v:V[3],m:0.8,b:15,e:7,n:8,lm:1,lb:0},x0:50,x1:95,xp:80,col:'#8e24aa'}
],
calc(p,ex0){ const ex=ex0||this._ex||this.examples[0], n=clamp(Math.round(p.n),6,30), m=+p.m||0, b=+p.b||0, e=Math.max(0,+p.e||0);
  const P=[]; for(let i=0;i<n;i++){ const x=ex.x0+(ex.x1-ex.x0)*clamp((i+0.5+0.6*(hu(i,7)-0.5))/n,0,1); P.push([x,m*x+b+e*hz(i)]); }
  const mx=P.reduce((s,q)=>s+q[0],0)/n, my=P.reduce((s,q)=>s+q[1],0)/n;
  let sxx=0,sxy=0,syy=0; P.forEach(([x,y])=>{ sxx+=(x-mx)*(x-mx); sxy+=(x-mx)*(y-my); syy+=(y-my)*(y-my); });
  const a=sxx>0?sxy/sxx:0, c=my-a*mx, r=sxx>0&&syy>1e-12?sxy/Math.sqrt(sxx*syy):0;
  const res=P.map(([x,y])=>y-(a*x+c)), sse=res.reduce((s,v)=>s+v*v,0), mine=P.map(([x,y])=>y-(p.lm*x+p.lb)), sse2=mine.reduce((s,v)=>s+v*v,0);
  return {P,n,mx,my,a,c,r,res,sse,mine,sse2,view:vi(p.v),yp:a*ex.xp+c,S:spear(P),cv:cvOf(n)}; },
str(r){ const k=Math.abs(r)>=0.8?'s':Math.abs(r)>=0.5?'m':Math.abs(r)>=0.2?'w':'n'; return k==='n'?tx('r.n'):tx('r.'+k)+' '+tx(r>0?'r.pos':'r.neg'); },
vals(p,r,ex){ this._ex=ex; r=this.calc(p,ex); const xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu');
  const rows=[[tx('v.n'),String(r.n)],[tx('v.fit'),'ŷ = '+fmt(r.a,3)+'x '+sgn(r.c)],[tx('v.r'),fmt(r.r,2)+' · '+this.str(r.r)],[tx('v.pred',{x:fmt(ex.xp)+xu}),fmt(r.yp)+yu],[tx('v.sse'),fmt(r.sse)]];
  if(r.view===1) rows.push([tx('v.mine'),'y = '+fmt(p.lm,3)+'x '+sgn(p.lb)],[tx('v.sse2'),fmt(r.sse2)]);
  if(r.view===3) rows.push(['Σd²',String(r.S.d2)],['rₛ',fmt(r.S.rs,3)],[tx('sp.cvv',{n:r.n}),fmt(r.cv,4)],['H₀: ρ = 0',tx(Math.abs(r.r)>r.cv?'sp.rej':'sp.acc')]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ this._ex=ex; r=this.calc(p,ex); const out=[], f=v=>String(fmt(v)).replace(/-/g,'−'), xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu'), xl=exT(this,ex,'xl'), yl=exT(this,ex,'yl'), S=(k,v)=>tx('sw.'+k,v);
  const ids=['icecream','study','span','car','judges'], u1=ids.includes(ex.id)?S('u1'+ex.id):xu.replace(/s$/,"");
  const v={n:r.n,xl,yl,xu,yu,u1,r:fmt(r.r,2).replace('-','−'),s:this.str(r.r),a:f(r.a),xp:fmt(ex.xp),yp:f(r.yp),sse:fmt(r.sse),sse2:fmt(r.sse2),rs:fmt(r.S.rs,3)};
  out.push(S('dots',v));
  out.push(S('corr',v)+' '+S(Math.abs(r.r)<0.2?'none':r.r>0?'up':'down'));
  out.push(S('slope',v)+(ex.id==='car'&&r.yp<0?' '+S('carNeg'):''));
  if(r.view===1) out.push(S('mine',v)+' '+S(r.sse2<=r.sse*1.05?'good':'move'));
  else if(r.view===2) out.push(S('resid'));
  else if(r.view===3) out.push(S('rank',v));
  out.push(S('c'+(ids.includes(ex.id)?ex.id:'study')));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ this._ex=ex; r=this.calc(p,ex); const xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu'), o={r:fmt(r.r,2),str:this.str(r.r),a:fmt(r.a,3),c:fmt(r.c),xu,yu,xp:fmt(ex.xp),yp:fmt(r.yp),sse:fmt(r.sse),sse2:fmt(r.sse2),x0:fmt(ex.x0),x1:fmt(ex.x1),d2:r.S.d2,rs:fmt(r.S.rs,3),n:r.n,cv:fmt(r.cv,4),dec:tx(Math.abs(r.r)>r.cv?'sp.rej':'sp.acc')};
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx('t4.'+r.view,o),tx('t5.'+ex.id,o),tx('t6',o),tx('t7x'),tx('t8x')]; },
draw(c,W,H,p,r0,t,ex){ this._ex=ex; const r=this.calc(p,ex), ph=t>=999?1:(t%7)/7, xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu'), view=r.view;
  if(view===3) return this.drawRank(c,W,H,p,r,t,ex);
  sky(c,W,H); c.save();
  const X0=90, X1=640, Y0=470, Y1=110;
  // scenery: a small picture of the setting, right column
  const sx=800, sy=430;
  if(ex.id==='icecream'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(sx+90,sy-40+Math.sin(t)*4,24,0,7); c.fill(); c.fillStyle='#d7a86e'; c.beginPath(); c.moveTo(sx-20,sy-30); c.lineTo(sx,sy+40); c.lineTo(sx+20,sy-30); c.closePath(); c.fill(); c.fillStyle='#f48fb1'; c.beginPath(); c.arc(sx,sy-38,22,0,7); c.fill(); }
  else if(ex.id==='study'){ c.fillStyle='#8d6e63'; c.fillRect(sx-70,sy+10,140,10); c.fillStyle='#e3f2fd'; c.fillRect(sx-50,sy-30,44,40); c.fillRect(sx+6,sy-30,44,40); c.strokeStyle='#5c6bc0'; c.lineWidth=2; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(sx-44,sy-20+k*8); c.lineTo(sx-12,sy-20+k*8); c.stroke(); } c.fillStyle='#ffd54f'; c.fillRect(sx+60,sy-50+((t*20)%20),6,40); }
  else if(ex.id==='span'){ person(c,sx,sy+40,0.9,'#43a047'); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(sx-40,sy-34); c.lineTo(sx+40,sy-34); c.stroke(); }
  else { const cx=sx-60+((t*40)%120); c.fillStyle='#fb8c00'; rr(c,cx-40,sy-10,80,26,8); c.fill(); c.fillStyle='#90caf9'; c.fillRect(cx-24,sy-22,48,14); c.fillStyle='#263238'; c.beginPath(); c.arc(cx-22,sy+18,8,0,7); c.arc(cx+22,sy+18,8,0,7); c.fill(); }
  label(c,exT(this,ex,'what'),X0-20,28,THEME.ink,16,'left');
  label(c,tx('c.v'+view),X0-20,60,THEME.gold,15,'left');
  // axes ranges
  const xs=r.P.map(q=>q[0]); let xl=Math.min(...xs,ex.x0), xh=Math.max(...xs,ex.x1);
  let ys=view===2?r.res.slice():r.P.map(q=>q[1]); if(view!==2){ ys.push(r.a*xl+r.c,r.a*xh+r.c); if(view===1) ys.push(p.lm*xl+p.lb,p.lm*xh+p.lb); } else ys.push(0);
  let yl=Math.min(...ys), yh=Math.max(...ys); if(yh-yl<1e-6){ yl-=1; yh+=1; } const pad=(yh-yl)*0.08; yl-=pad; yh+=pad;
  const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
  const xs_=nice((xh-xl)/6), ys_=nice((yh-yl)/6); xl=Math.floor(xl/xs_)*xs_; xh=Math.ceil(xh/xs_)*xs_; yl=Math.floor(yl/ys_)*ys_; yh=Math.ceil(yh/ys_)*ys_;
  const X=x=>X0+(x-xl)/(xh-xl)*(X1-X0), Y=y=>Y0-(y-yl)/(yh-yl)*(Y0-Y1);
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 12px '+CF;
  for(let v=xl;v<=xh+1e-9;v+=xs_){ c.beginPath(); c.moveTo(X(v),Y1); c.lineTo(X(v),Y0); c.stroke(); c.textAlign='center'; c.fillText(fmt(v),X(v),Y0+18); }
  for(let v=yl;v<=yh+1e-9;v+=ys_){ c.beginPath(); c.moveTo(X0,Y(v)); c.lineTo(X1,Y(v)); c.stroke(); c.textAlign='right'; c.fillText(fmt(v),X0-6,Y(v)+4); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y1-6); c.lineTo(X0,Y0); c.lineTo(X1+6,Y0); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(exT(this,ex,'xl'),(X0+X1)/2,Y0+38,X1-X0);
  c.textAlign='left'; c.fillText(view===2?tx('c.resid'):exT(this,ex,'yl'),X0-20,Y1-14,560);
  const shown=Math.ceil(clamp(ph*1.8,0,1)*r.n);
  if(view===2){ c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(X0,Y(0)); c.lineTo(X1,Y(0)); c.stroke(); c.setLineDash([]);
    r.P.forEach(([x],i)=>{ if(i>=shown) return; const y=r.res[i]; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(x),Y(0)); c.lineTo(X(x),Y(y)); c.stroke(); c.fillStyle=ex.col; c.beginPath(); c.arc(X(x),Y(y),6,0,7); c.fill(); });
    label(c,tx('c.zero'),X1,Y(0)-14,THEME.gold,13,'right'); }
  else { const kk=clamp((ph-0.45)/0.3,0,1), xe=xl+(xh-xl)*kk;
    if(view===1){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(X(xl),Y(p.lm*xl+p.lb)); c.lineTo(X(xh),Y(p.lm*xh+p.lb)); c.stroke();
      r.P.forEach(([x,y],i)=>{ if(i>=shown) return; c.strokeStyle='rgba(255,95,168,0.55)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(x),Y(y)); c.lineTo(X(x),Y(p.lm*x+p.lb)); c.stroke(); });
      label(c,tx('c.mine')+': y = '+fmt(p.lm,2)+'x '+sgn(p.lb),X1,Y1+6,THEME.force,13,'right'); }
    if(kk>0){ c.strokeStyle=THEME.good; c.lineWidth=view===1?2:3; if(view===1) c.setLineDash([7,6]); c.beginPath(); c.moveTo(X(xl),Y(r.a*xl+r.c)); c.lineTo(X(xe),Y(r.a*xe+r.c)); c.stroke(); c.setLineDash([]); }
    r.P.forEach(([x,y],i)=>{ if(i>=shown) return; c.fillStyle=ex.col; c.beginPath(); c.arc(X(x),Y(y),6.5,0,7); c.fill(); c.strokeStyle=THEME.panel; c.lineWidth=1.5; c.stroke(); });
    if(view===0&&kk>=1){ const xp=clamp(ex.xp,xl,xh), yp=r.a*xp+r.c; c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(xp),Y0); c.lineTo(X(xp),Y(yp)); c.lineTo(X0,Y(yp)); c.stroke(); c.setLineDash([]);
      c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(xp),Y(yp),7,0,7); c.fill(); label(c,'ŷ('+fmt(ex.xp)+') ≈ '+fmt(yp),X(xp)+10,Y(yp)+(r.a>=0?24:-24),THEME.vel,13,'left'); } }
  const L=['ŷ = '+fmt(r.a,3)+'x '+sgn(r.c),'r = '+fmt(r.r,2),this.str(r.r),tx('c.sse')+' = '+fmt(r.sse)]; if(view===1) L.push(tx('c.sse2')+' = '+fmt(r.sse2));
  readout(c,L,W-290,16);
  c.restore();
},
drawRank(c,W,H,p,r,t,ex){ sky(c,W,H); c.save(); const S=r.S, n=r.n, fin=t>=999, m=Math.min(n,12), sh=fin?m:Math.min(m,Math.floor((t%8)/5*m)+1), rej=Math.abs(r.r)>r.cv;
  label(c,exT(this,ex,'what'),20,28,THEME.ink,16,'left'); label(c,tx('c.v3'),20,60,THEME.gold,15,'left');
  const cols=['x','y','Rx','Ry','d','d²'], cw=62, x0=30, y0=86, rh=Math.min(30,330/(m+1));
  c.fillStyle=THEME.panel; rr(c,x0-8,y0-4,cw*6+16,rh*(m+1)+10,10); c.fill(); c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle';
  cols.forEach((h,j)=>{ c.fillStyle=THEME.gold; c.fillText(h,x0+cw*j+cw/2,y0+rh/2); });
  for(let i=0;i<sh;i++){ const yy=y0+rh*(i+1.5), row=[fmt(r.P[i][0],1),fmt(r.P[i][1],1),S.rx[i],S.ry[i],S.d[i],S.d[i]*S.d[i]];
    row.forEach((v,j)=>{ c.fillStyle=j>=4?(S.d[i]===0?THEME.good:THEME.force):j>=2?THEME.vel:THEME.ink; c.fillText(String(v),x0+cw*j+cw/2,yy); }); }
  if(n>m) label(c,'… '+(n-m)+' '+tx('sp.more'),x0+cw*3,y0+rh*(m+1)+22,THEME.muted,13);
  // ranks plot
  const px=470, py=86, ps=200, Q=k=>px+(k-0.5)/n*ps, Z=k=>py+ps-(k-0.5)/n*ps;
  c.fillStyle=THEME.panel; c.fillRect(px,py,ps,ps); c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(Q(0.5),Z(0.5)); c.lineTo(Q(n+0.5),Z(n+0.5)); c.stroke(); c.setLineDash([]);
  for(let i=0;i<n;i++){ if(i>=sh&&i<m) continue; c.fillStyle=ex.col; c.beginPath(); c.arc(Q(S.rx[i]),Z(S.ry[i]),5,0,7); c.fill(); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText('Rx',px+ps/2,py+ps+14); c.save(); c.translate(px-12,py+ps/2); c.rotate(-Math.PI/2); c.fillText('Ry',0,0); c.restore();
  readout(c,['Σd² = '+S.d2,'rₛ = 1 − 6 × '+S.d2+' ÷ ('+n+'('+n+'² − 1)) = '+fmt(S.rs,3),'r = '+fmt(r.r,3),'H₀: ρ = 0,  H₁: ρ ≠ 0',tx('sp.cvv',{n})+': '+fmt(r.cv,4),(rej?'✓ ':'✗ ')+tx(rej?'sp.rej':'sp.acc')],440,310);
  c.save(); c.font='46px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚖️',870,170+(fin?0:4*Math.sin(t*2))); c.restore();
  c.restore(); },
problems(p,r,ex){ this._ex=ex; r=this.calc(p,ex); const xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu');
  const cur={from:true,q:tx('q1',{what:exT(this,ex,'what'),a:fmt(r.a,3),c:fmt(r.c),x:fmt(ex.xp)+xu}),steps:[`ŷ = ${fmt(r.a,3)} × ${fmt(ex.xp)} ${sgn(r.c)} = ${fmt(r.yp)}`,tx('s1',{a:fmt(r.a,3),xu,yu})],ans:'ŷ ≈ '+fmt(r.yp)+yu};
  const a2=pick([2,3,4,5,6]), b2=rint(10,40,5), x2=rint(3,9);
  const q2={q:tx('q2',{a:a2,b:b2,x:x2}),steps:[tx('s2a',{a:a2,b:b2}),`ŷ = ${a2} × ${x2} + ${b2} = ${a2*x2+b2}`],ans:tx('a2',{y:a2*x2+b2})};
  const a3=pick([1.5,2,2.5,3]), b3=rint(20,50,2), x3=rint(4,10)*2, act=Math.round(a3*x3+b3)+pick([-6,-4,-3,3,4,5,7]), pr=a3*x3+b3;
  const q3={q:tx('q3',{a:fmt(a3),b:b3,x:x3,y:act}),steps:[`ŷ = ${fmt(a3)} × ${x3} + ${b3} = ${fmt(pr)}`,tx('s3',{y:act,p:fmt(pr),d:fmt(act-pr)})],ans:tx(act>pr?'a3a':'a3b',{d:fmt(act-pr)})};
  const rs=pick([[0.3,-0.85,0.6],[-0.4,0.9,-0.2],[0.75,-0.1,-0.92],[0.5,-0.65,0.15]]), bi=rs.map(Math.abs).indexOf(Math.max(...rs.map(Math.abs)));
  const q4={q:tx('q4',{a:fmt(rs[0]),b:fmt(rs[1]),c:fmt(rs[2])}),steps:[tx('s4a'),`|${fmt(rs[0])}|, |${fmt(rs[1])}|, |${fmt(rs[2])}|`],ans:tx('a4',{r:fmt(rs[bi])})};
  const k5=pick(['icecream','fire','shoe']);
  const q5={q:tx('q5.'+k5),steps:[tx('s5.'+k5),tx('s5b')],ans:tx('a5.'+k5)};
  const x1=rint(2,5), y1=rint(10,30), dx=rint(2,4), sl=pick([2,3,4,5]), x2b=x1+dx, y2b=y1+sl*dx, ic=y1-sl*x1;
  const q6={q:tx('q6',{x1,y1,x2:x2b,y2:y2b}),steps:[`a = (${y2b} − ${y1}) ÷ (${x2b} − ${x1}) = ${sl}`,`b = ${y1} − ${sl} × ${x1} = ${ic}`],ans:`ŷ = ${sl}x ${sgn(ic)}`};
  const r7=pick([0.6,0.8,0.9,-0.7]), sx7=pick([2,4,5]), sy7=pick([6,10,12]), mx7=pick([5,10,20]), my7=pick([50,60,70]), b7=r7*sy7/sx7, a7=my7-b7*mx7;
  const q7={q:tx('q7x',{r:r7,sx:sx7,sy:sy7,mx:mx7,my:my7}),steps:[`b = r × s_y ÷ s_x = ${r7} × ${sy7} ÷ ${sx7} = ${fmt(b7,3)}`,`a = ȳ − b x̄ = ${my7} − ${fmt(b7,3)} × ${mx7} = ${fmt(a7,2)}`,`r² = ${fmt(r7*r7,2)}`],ans:`ŷ = ${fmt(a7,2)} + ${fmt(b7,3)}x,  r² = ${fmt(r7*r7*100,0)} %`};
  if(r.view===3){ const S=r.S, n=r.n, rej=Math.abs(r.r)>r.cv;
    const c1={from:true,q:tx('qsp1',{n,what:exT(this,ex,'what')}),steps:[tx('ssp1'),'Σd² = '+S.d2,'rₛ = 1 − 6 × '+S.d2+' ÷ ('+n+' × '+(n*n-1)+') = '+fmt(S.rs,3)],ans:'rₛ = '+fmt(S.rs,3)};
    const d8=pick([[6,8],[8,20],[10,40],[7,12]]), rs8=1-6*d8[1]/(d8[0]*(d8[0]*d8[0]-1));
    const q8={q:tx('qsp2',{n:d8[0],d:d8[1]}),steps:[`rₛ = 1 − 6 × ${d8[1]} ÷ (${d8[0]} × ${d8[0]*d8[0]-1})`,'= '+fmt(rs8,3)],ans:'rₛ = '+fmt(rs8,3)};
    const n9=pick([8,10,12,15,20]), r9=pick([0.42,0.55,0.61,0.71,-0.48,-0.66]), c9=cvOf(n9), rj9=Math.abs(r9)>c9;
    const q9={q:tx('qsp3',{n:n9,r:fmt(r9),c:fmt(c9,4)}),steps:['H₀: ρ = 0,  H₁: ρ ≠ 0',`|${fmt(r9)}| ${rj9?'>':'<'} ${fmt(c9,4)}`],ans:tx(rj9?'sp.rej':'sp.acc')};
    const c0={from:false,q:tx('qsp4',{n,r:fmt(r.r,3),c:fmt(r.cv,4)}),steps:['H₀: ρ = 0,  H₁: ρ ≠ 0',`|${fmt(r.r,3)}| ${rej?'>':'<'} ${fmt(r.cv,4)}`],ans:tx(rej?'sp.rej':'sp.acc')};
    return [c1,c0,q8,q9,q4,q5]; }
  return [cur,q2,q3,q4,q5,q6,q7]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase().replace(/−/g,'-');
  if(x.has(q,K.vrank)) setP('v',V[3],tx('c.v3')); else if(x.has(q,K.vres)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vmine)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vfit)) setP('v',V[0],tx('c.v0'));
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ const bef=low.slice(Math.max(0,n.at-22),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').slice(0,16);
    if(x.has(aft,K.countw)){ n.kind='used'; setP('n',n.v); return; }
    const sc={m:last(bef,K.mw),b:last(bef,K.bw),e:last(bef,K.ew)}; const k=Object.keys(sc).filter(k=>sc[k]>=0).sort((a,b)=>sc[b]-sc[a])[0]; if(!k) return;
    n.kind='used'; setP(k,n.v); }); },
tests:[
  ["en","Spearman's rank correlation: two judges score 8 contestants, then test the correlation with a critical value","judges",{"v":"rₛ","n":8}],
  ["es","correlación de rangos de Spearman: dos jueces puntúan a 10 concursantes","judges",{"v":"rₛ","n":10}],
  ["hi","स्पीयरमैन कोटि सहसंबंध: दो निर्णायक 8 प्रतियोगियों को अंक देते हैं","judges",{"v":"rₛ","n":8}],
  ["te","స్పియర్‌మాన్ కోటి సహసంబంధం: ఇద్దరు న్యాయనిర్ణేతలు 8 పోటీదారులకు మార్కులు","judges",{"v":"rₛ","n":8}],
  ["ta","ஸ்பியர்மேன் தர ஒட்டுறவு: இரண்டு நடுவர்கள் 8 போட்டியாளர்களுக்கு மதிப்பெண்","judges",{"v":"rₛ","n":8}],
  ["kn","ಸ್ಪಿಯರ್‌ಮನ್ ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ: ಇಬ್ಬರು ತೀರ್ಪುಗಾರರು 8 ಸ್ಪರ್ಧಿಗಳಿಗೆ ಅಂಕ","judges",{"v":"rₛ","n":8}],
  ["en","scatter plot of ice cream sales against temperature, 16 days, line of best fit","icecream",{"v":"•↗","n":16}],
  ["en","hours studied vs test score: draw my own line of fit with slope 4","study",{"v":"✎","lm":4}],
  ["en","scatter plot of arm span and height for 18 students: correlation coefficient","span",{"v":"•↗","n":18}],
  ["en","used car age vs value: residual plot","car",{"v":"⫶"}],
  ["en","correlation is not causation: ice cream sales and sunburn","icecream",{}],
  ["es","diagrama de dispersión de la venta de helados y la temperatura, recta de mejor ajuste","icecream",{"v":"•↗"}],
  ["es","horas de estudio y nota del examen: correlación","study",{}],
  ["hi","आइसक्रीम बिक्री और तापमान का प्रकीर्ण आलेख","icecream",{}],
  ["hi","पुरानी कार की आयु और कीमत: अवशेष आलेख","car",{"v":"⫶"}],
  ["te","చదివిన గంటలు, పరీక్ష మార్కుల విక్షేప చిత్రం, సహసంబంధం","study",{}],
  ["te","చేతుల బారు, ఎత్తు విక్షేప చిత్రం","span",{}],
  ["ta","கை நீட்டம் மற்றும் உயரம் சிதறல் வரைபடம், ஒட்டுறவு","span",{}],
  ["ta","பழைய கார் வயது மற்றும் மதிப்பு, எச்ச வரைபடம்","car",{"v":"⫶"}],
  ["kn","ಐಸ್‌ಕ್ರೀಂ ಮಾರಾಟ ಮತ್ತು ತಾಪಮಾನ ಚದುರಿಕೆ ನಕ್ಷೆ","icecream",{}],
  ["kn","ಓದಿದ ಗಂಟೆಗಳು ಮತ್ತು ಪರೀಕ್ಷೆ ಅಂಕಗಳ ಸಹಸಂಬಂಧ","study",{}]
],
i18n:{
 en:{
  "sw.u1icecream":" °C","sw.u1study":" h","sw.u1span":" cm","sw.u1car":" year","sw.u1judges":"","sw.dots":"Each of the {n} dots is one pair: {xl} across, {yl} up. If the dots lie roughly along a line, the <b>line of best fit</b> (closest to all of them) can predict.","sw.corr":"The <b>correlation</b> r (from −1 to 1: how close the dots are to a line) is {r}, {s}.","sw.none":"The dots show no clear line.","sw.up":"One goes up, the other tends to go up.","sw.down":"One goes up, the other tends to go down.","sw.slope":"Each extra 1{u1} changes {yl} by about {a}{yu}. At {xp}{xu} the line predicts about <b>{yp}{yu}</b>.","sw.carNeg":"A value below 0 is impossible: the line must stop before this.","sw.mine":"Your pink line's total miss (each miss squared, then added) is {sse2}; the best line's is {sse}.","sw.good":"Yours is about as good as the best!","sw.move":"Move your line to shrink that number.","sw.resid":"The bottom plot shows each miss (residual: real value minus the line's value). If they scatter randomly around the gold zero line, a straight line fits well.","sw.rank":"Rank method (Spearman): put both lists in order and compare places. Score {rs}: near 1 means the two lists put things in nearly the same order.","sw.cicecream":"Careful: hot days bring ice cream and sunburn, but ice cream does not cause sunburn. Going together is not cause.","sw.cstudy":"Careful: going together does not prove one causes the other.","sw.cspan":"Arm span is close to height for most people, so the dots hug the line.","sw.ccar":"Cars lose value with age, but a straight line cannot go on for ever: the value never drops below 0.","sw.cjudges":"This rank method works even if one judge gives higher marks overall.","sw.try":"Try it: raise \"scatter of the points\" and watch the dots spread and r drop toward 0.",
  "ex.judges":"⚖️ Two judges: Spearman's rank correlation",
  "c.v3":"ranks: Spearman's rₛ and a test for correlation","t4.3":"Rank both variables (1 = highest), find d = Rx − Ry for each pair: Σd² = {d2} gives rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}. Testing H₀: ρ = 0 at 5 % with n = {n}: critical value {cv}, so {dec}.","t5.judges":"Two judges score the same contestants. Spearman's rₛ asks only whether they put them in the same order, so it works even when one judge marks more generously.","judges.what":"⚖️ judge B's score vs judge A's score","judges.xl":"judge A's score","judges.yl":"judge B's score","judges.xu":"","judges.yu":"","sp.cvv":"critical value of r (5 %, two-tailed, n = {n})","sp.rej":"reject H₀: evidence of correlation","sp.acc":"do not reject H₀: no evidence of correlation","sp.more":"more pairs","qsp1":"On the board: rank the {n} pairs ({what}) and calculate Spearman's rank correlation coefficient.","ssp1":"rank x and y from the highest (1), then d = Rx − Ry","qsp2":"For {n} pairs of ranks, Σd² = {d}. Find Spearman's rₛ.","qsp3":"A sample of {n} pairs has PMCC r = {r}. The 5 % two-tailed critical value is {c}. Test whether there is correlation.","qsp4":"The board's {n} pairs give r = {r}. Use the critical value {c} to test H₀: ρ = 0 at the 5 % level.",
  "name":"Scatter Plots, Line of Fit & Correlation",
  "fsub":"line of best fit: the line with the smallest sum of squared residuals;  residual = actual y − predicted ŷ;  r from −1 to +1 measures how close the points are to a line",
  "idea":"Plot paired data as points. If they lie roughly along a line, fit a line ŷ = ax + b and use it to predict. Correlation shows an association — not that one thing causes the other.",
  "p.v":"view","p.m":"trend slope","p.b":"trend start","p.e":"scatter of the points","p.n":"number of points","p.lm":"my line: slope","p.lb":"my line: intercept",
  "ex.icecream":"🍦 Ice cream sales and temperature","ex.study":"📚 Study hours and test score","ex.span":"🤸 Arm span and height","ex.car":"🚗 Used car age and value",
  "icecream.what":"🍦 ice creams sold per day vs temperature","study.what":"📚 hours studied vs test score","span.what":"🤸 height vs arm span (PE class)","car.what":"🚗 car value (thousands) vs age",
  "icecream.xl":"temperature (°C)","icecream.yl":"ice creams sold","study.xl":"hours studied","study.yl":"test score","span.xl":"height (cm)","span.yl":"arm span (cm)","car.xl":"age (years)","car.yl":"value (thousands)",
  "icecream.xu":" °C","icecream.yu":" ice creams","study.xu":" h","study.yu":" marks","span.xu":" cm","span.yu":" cm","car.xu":" years","car.yu":" thousand",
  "v.n":"points","v.fit":"line of best fit","v.r":"correlation r","v.pred":"prediction at {x}","v.sse":"Σ residual² (best line)","v.mine":"my line","v.sse2":"Σ residual² (my line)",
  "r.s":"strong","r.m":"moderate","r.w":"weak","r.pos":"positive","r.neg":"negative","r.n":"no clear linear association",
  "t1":"r = {r}: {str} association. Positive: y rises as x rises; negative: y falls as x rises.",
  "t2":"Line of fit ŷ = {a}x + ({c}). Slope: each extra 1{xu} changes y by about {a}{yu}. Intercept {c}: the predicted y at x = 0 (it may not make sense outside the data).",
  "t3":"Predict at x = {xp}{xu}: ŷ ≈ {yp}{yu}. Predictions inside the data range ({x0}–{x1}) are safer than far outside it.",
  "t4.0":"The best-fit line makes the sum of squared residuals as small as possible: here {sse}.",
  "t4.1":"Your line misses by Σ residual² = {sse2}; the best line misses by {sse}. Move your line until your number is close to the best one.",
  "t4.2":"Residual plot: if the dots scatter randomly around 0, a straight line fits. A curved pattern means a line is the wrong model.",
  "t5.icecream":"Hot days sell more ice cream — and also bring more sunburn. Ice cream and sunburn are correlated, but ice cream does not cause sunburn: heat causes both.",
  "t5.study":"More study hours go with higher scores, but other things matter too (sleep, practice). Only an experiment can show cause and effect.",
  "t5.span":"Arm span is close to height for most people (slope near 1): the points hug the line, so r is close to 1.",
  "t5.car":"Cars lose value as they age: a negative association. A straight line fits for a few years, but the value cannot fall below 0 — the line must stop.",
  "t6":"Look for clusters and outliers: one point far from the rest can pull the line and change r a lot.",
  "q1":"On the board ({what}): the line of fit is ŷ = {a}x + ({c}). Predict y at x = {x} and explain the slope.",
  "s1":"Slope {a}: each extra 1{xu} adds about {a}{yu}",
  "q2":"A line of fit for plant height is ŷ = {a}x + {b} (x = weeks, ŷ = cm). What do {a} and {b} mean? Predict the height at week {x}.",
  "s2a":"Slope {a}: the plant grows about {a} cm per week; intercept {b}: about {b} cm at week 0","a2":"about {y} cm",
  "q3":"A model is ŷ = {a}x + {b}. At x = {x} the actual value is {y}. Find the residual.","s3":"Residual = actual − predicted = {y} − {p} = {d}",
  "a3a":"residual = {d} (the point is above the line)","a3b":"residual = {d} (the point is below the line)",
  "q4":"Which correlation is the strongest: r = {a}, r = {b} or r = {c}?","s4a":"Strength depends on the size of r, not its sign: compare |r|","a4":"r = {r}",
  "q5.icecream":"In summer, ice cream sales and drowning cases both rise. Does ice cream cause drowning?","s5.icecream":"Both rise in hot weather: more people eat ice cream and more people swim","a5.icecream":"No: hot weather is the hidden cause of both",
  "q5.fire":"Bigger fires have more fire trucks at them. Do the trucks make the fire bigger?","s5.fire":"A bigger fire needs more trucks: the size of the fire drives both","a5.fire":"No: the size of the fire causes both",
  "q5.shoe":"Among school children, bigger shoe size goes with better reading. Do big feet help reading?","s5.shoe":"Older children have bigger feet and have practised reading for longer","a5.shoe":"No: age causes both",
  "s5b":"Correlation alone does not show cause; look for a hidden third variable",
  "q6":"A line of fit passes through ({x1}, {y1}) and ({x2}, {y2}). Find its equation.",
  "c.v0":"line of best fit","c.v1":"my line of fit","c.v2":"residual plot","c.resid":"residual = y − ŷ","c.zero":"residual 0","c.mine":"my line","c.sse":"Σ res² best","c.sse2":"Σ res² mine",
  "t7x":"Extrapolation warning: the line only describes the range of x in the data. Predicting far outside it (a 40 °C day, 20 hours of study) can be badly wrong.",
  "t8x":"Least-squares line: slope b = r × s_y ÷ s_x and it passes through (x̄, ȳ). r² is the share of the variation in y explained by the line; residuals (y − ŷ) should show no pattern.",
  "q7x":"For a data set r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}. Find the least-squares line and r²."
 },
 es:{
  "sw.u1icecream":" °C","sw.u1study":" h","sw.u1span":" cm","sw.u1car":" año","sw.u1judges":"","sw.dots":"Cada uno de los {n} puntos es un par: {xl} en horizontal, {yl} en vertical. Si los puntos quedan más o menos en línea, la <b>recta de mejor ajuste</b> (la más cercana a todos) sirve para predecir.","sw.corr":"La <b>correlación</b> r (de −1 a 1: cuánto se acercan los puntos a una recta) es {r}, {s}.","sw.none":"Los puntos no muestran una línea clara.","sw.up":"Cuando una sube, la otra tiende a subir.","sw.down":"Cuando una sube, la otra tiende a bajar.","sw.slope":"Cada 1{u1} de más cambia {yl} en unos {a}{yu}. En {xp}{xu} la recta predice unos <b>{yp}{yu}</b>.","sw.carNeg":"Un valor por debajo de 0 es imposible: la recta debe terminar antes.","sw.mine":"El error total de tu recta rosa (cada error al cuadrado, y luego sumados) es {sse2}; el de la mejor recta es {sse}.","sw.good":"¡La tuya es casi tan buena como la mejor!","sw.move":"Mueve tu recta para que ese número baje.","sw.resid":"El gráfico de abajo muestra cada error (residuo: valor real menos el valor de la recta). Si se reparten al azar alrededor de la línea dorada del cero, una recta encaja bien.","sw.rank":"Método de rangos (Spearman): ordena las dos listas y compara los puestos. Resultado {rs}: cerca de 1 significa que las dos listas ordenan las cosas casi igual.","sw.cicecream":"Cuidado: los días de calor traen helados y quemaduras de sol, pero los helados no causan quemaduras. Ir juntos no es ser la causa.","sw.cstudy":"Cuidado: que vayan juntos no prueba que uno cause el otro.","sw.cspan":"En casi todas las personas la envergadura se parece a la estatura, así que los puntos se pegan a la recta.","sw.ccar":"Los autos pierden valor con los años, pero una recta no puede seguir para siempre: el valor nunca baja de 0.","sw.cjudges":"Este método de rangos funciona aunque un juez dé notas más altas en general.","sw.try":"Pruébalo: sube \"dispersión de los puntos\" y mira cómo los puntos se separan y r baja hacia 0.",
  "ex.judges":"⚖️ Dos jueces: correlación de rangos de Spearman",
  "c.v3":"rangos: rₛ de Spearman y contraste de correlación","t4.3":"Ordena por rangos las dos variables (1 = la mayor), halla d = Rx − Ry en cada par: Σd² = {d2} da rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}. Contraste de H₀: ρ = 0 al 5 % con n = {n}: valor crítico {cv}, así que {dec}.","t5.judges":"Dos jueces puntúan a los mismos concursantes. La rₛ de Spearman solo pregunta si los ordenan igual, así que funciona aunque un juez puntúe más alto.","judges.what":"⚖️ nota del juez B frente a la del juez A","judges.xl":"nota del juez A","judges.yl":"nota del juez B","judges.xu":"","judges.yu":"","sp.cvv":"valor crítico de r (5 %, bilateral, n = {n})","sp.rej":"se rechaza H₀: hay evidencia de correlación","sp.acc":"no se rechaza H₀: no hay evidencia de correlación","sp.more":"pares más","qsp1":"En la pizarra: ordena por rangos los {n} pares ({what}) y calcula el coeficiente de correlación de rangos de Spearman.","ssp1":"ordena x e y desde el mayor (1), luego d = Rx − Ry","qsp2":"Para {n} pares de rangos, Σd² = {d}. Halla la rₛ de Spearman.","qsp3":"Una muestra de {n} pares tiene r = {r}. El valor crítico bilateral al 5 % es {c}. Contrasta si hay correlación.","qsp4":"Los {n} pares de la pizarra dan r = {r}. Usa el valor crítico {c} para contrastar H₀: ρ = 0 al 5 %.",
  "name":"Diagramas de dispersión, recta de ajuste y correlación",
  "fsub":"recta de mejor ajuste: la que hace mínima la suma de residuos al cuadrado;  residuo = y real − ŷ predicho;  r de −1 a +1 mide cuánto se acercan los puntos a una recta",
  "idea":"Representa datos en pares como puntos. Si quedan más o menos en línea, ajusta una recta ŷ = ax + b y úsala para predecir. La correlación muestra una asociación, no que una cosa cause la otra.",
  "p.v":"vista","p.m":"pendiente de la tendencia","p.b":"inicio de la tendencia","p.e":"dispersión de los puntos","p.n":"número de puntos","p.lm":"mi recta: pendiente","p.lb":"mi recta: ordenada al origen",
  "ex.icecream":"🍦 Helados y temperatura","ex.study":"📚 Horas de estudio y nota","ex.span":"🤸 Envergadura y estatura","ex.car":"🚗 Edad y valor de un auto usado",
  "icecream.what":"🍦 helados vendidos por día según la temperatura","study.what":"📚 horas de estudio y nota del examen","span.what":"🤸 estatura y envergadura (educación física)","car.what":"🚗 valor del auto (miles) según la edad",
  "icecream.xl":"temperatura (°C)","icecream.yl":"helados vendidos","study.xl":"horas de estudio","study.yl":"nota del examen","span.xl":"estatura (cm)","span.yl":"envergadura (cm)","car.xl":"edad (años)","car.yl":"valor (miles)",
  "icecream.xu":" °C","icecream.yu":" helados","study.xu":" h","study.yu":" puntos","span.xu":" cm","span.yu":" cm","car.xu":" años","car.yu":" mil",
  "v.n":"puntos","v.fit":"recta de mejor ajuste","v.r":"correlación r","v.pred":"predicción en {x}","v.sse":"Σ residuo² (mejor recta)","v.mine":"mi recta","v.sse2":"Σ residuo² (mi recta)",
  "r.s":"asociación fuerte","r.m":"asociación moderada","r.w":"asociación débil","r.pos":"positiva","r.neg":"negativa","r.n":"sin asociación lineal clara",
  "t1":"r = {r}: {str}. Positiva: y sube cuando x sube; negativa: y baja cuando x sube.",
  "t2":"Recta de ajuste ŷ = {a}x + ({c}). Pendiente: cada 1{xu} más cambia y en unos {a}{yu}. Ordenada {c}: el y predicho en x = 0 (puede no tener sentido fuera de los datos).",
  "t3":"Predicción en x = {xp}{xu}: ŷ ≈ {yp}{yu}. Predecir dentro del rango de los datos ({x0}–{x1}) es más seguro que muy fuera de él.",
  "t4.0":"La recta de mejor ajuste hace lo más pequeña posible la suma de residuos al cuadrado: aquí {sse}.",
  "t4.1":"Tu recta falla por Σ residuo² = {sse2}; la mejor falla por {sse}. Mueve tu recta hasta que tu número se acerque al de la mejor.",
  "t4.2":"Gráfico de residuos: si los puntos se dispersan al azar alrededor de 0, una recta sirve. Un patrón curvo indica que la recta no es el modelo adecuado.",
  "t5.icecream":"En días de calor se venden más helados y también hay más quemaduras de sol. Están correlacionados, pero el helado no causa quemaduras: el calor causa ambas cosas.",
  "t5.study":"Más horas de estudio van con mejores notas, pero influyen otras cosas (sueño, práctica). Solo un experimento muestra causa y efecto.",
  "t5.span":"La envergadura se parece a la estatura en casi todas las personas (pendiente cerca de 1): los puntos se pegan a la recta y r se acerca a 1.",
  "t5.car":"Los autos pierden valor con la edad: asociación negativa. Una recta sirve unos años, pero el valor no puede bajar de 0: la recta debe detenerse.",
  "t6":"Busca grupos y valores atípicos: un punto lejos del resto puede arrastrar la recta y cambiar mucho r.",
  "q1":"En la pizarra ({what}): la recta de ajuste es ŷ = {a}x + ({c}). Predice y en x = {x} y explica la pendiente.",
  "s1":"Pendiente {a}: cada 1{xu} más suma unos {a}{yu}",
  "q2":"Una recta de ajuste para la altura de una planta es ŷ = {a}x + {b} (x = semanas, ŷ = cm). ¿Qué significan {a} y {b}? Predice la altura en la semana {x}.",
  "s2a":"Pendiente {a}: la planta crece unos {a} cm por semana; ordenada {b}: unos {b} cm en la semana 0","a2":"unos {y} cm",
  "q3":"Un modelo es ŷ = {a}x + {b}. En x = {x} el valor real es {y}. Halla el residuo.","s3":"Residuo = real − predicho = {y} − {p} = {d}",
  "a3a":"residuo = {d} (el punto está sobre la recta)","a3b":"residuo = {d} (el punto está bajo la recta)",
  "q4":"¿Qué correlación es la más fuerte: r = {a}, r = {b} o r = {c}?","s4a":"La fuerza depende del tamaño de r, no de su signo: compara |r|","a4":"r = {r}",
  "q5.icecream":"En verano suben las ventas de helados y también los ahogamientos. ¿El helado causa ahogamientos?","s5.icecream":"Ambos suben con el calor: más gente come helado y más gente nada","a5.icecream":"No: el calor es la causa oculta de ambos",
  "q5.fire":"Los incendios grandes tienen más camiones de bomberos. ¿Los camiones agrandan el incendio?","s5.fire":"Un incendio grande necesita más camiones: el tamaño del incendio explica ambos","a5.fire":"No: el tamaño del incendio causa ambos",
  "q5.shoe":"Entre niños de una escuela, un pie más grande va con mejor lectura. ¿Los pies grandes ayudan a leer?","s5.shoe":"Los niños mayores tienen pies más grandes y llevan más tiempo leyendo","a5.shoe":"No: la edad causa ambos",
  "s5b":"La correlación sola no muestra causa: busca una tercera variable oculta",
  "q6":"Una recta de ajuste pasa por ({x1}, {y1}) y ({x2}, {y2}). Halla su ecuación.",
  "c.v0":"recta de mejor ajuste","c.v1":"mi recta de ajuste","c.v2":"gráfico de residuos","c.resid":"residuo = y − ŷ","c.zero":"residuo 0","c.mine":"mi recta","c.sse":"Σ res² mejor","c.sse2":"Σ res² mía",
  "t7x":"Cuidado con extrapolar: la recta solo describe el rango de x de los datos. Predecir muy lejos (un día de 40 °C, 20 horas de estudio) puede fallar mucho.",
  "t8x":"Recta de mínimos cuadrados: pendiente b = r × s_y ÷ s_x y pasa por (x̄, ȳ). r² es la parte de la variación de y que explica la recta; los residuos (y − ŷ) no deben mostrar patrón.",
  "q7x":"Para unos datos r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}. Halla la recta de mínimos cuadrados y r²."
 },
 hi:{
  "sw.u1icecream":" °C","sw.u1study":" घंटा","sw.u1span":" cm","sw.u1car":" वर्ष","sw.u1judges":"","sw.dots":"{n} बिंदुओं में से हर एक एक जोड़ी है: क्षैतिज दिशा में {xl}, ऊपर की ओर {yl}। अगर बिंदु लगभग एक रेखा पर हों, तो <b>सर्वोत्तम अन्वायोजन रेखा</b> (जो सबके सबसे पास हो) से अनुमान लगाया जा सकता है।","sw.corr":"<b>सहसंबंध</b> r (−1 से 1 तक: बिंदु रेखा के कितने पास हैं) {r} है: {s}।","sw.none":"बिंदु कोई साफ़ रेखा नहीं दिखाते।","sw.up":"एक बढ़ता है तो दूसरा भी अक्सर बढ़ता है।","sw.down":"एक बढ़ता है तो दूसरा अक्सर घटता है।","sw.slope":"हर अतिरिक्त 1{u1} पर {yl} लगभग {a}{yu} बदलता है। {xp}{xu} पर रेखा लगभग <b>{yp}{yu}</b> का अनुमान देती है।","sw.carNeg":"0 से कम मान असंभव है: रेखा को इससे पहले रुकना होगा।","sw.mine":"आपकी गुलाबी रेखा की कुल चूक (हर चूक का वर्ग, फिर सबका योग) {sse2} है; सर्वोत्तम रेखा की {sse} है।","sw.good":"आपकी रेखा लगभग सर्वोत्तम जितनी अच्छी है!","sw.move":"उस संख्या को छोटा करने के लिए अपनी रेखा खिसकाइए।","sw.resid":"नीचे का आलेख हर चूक दिखाता है (अवशेष: असली मान घटा रेखा का मान)। अगर ये सुनहरी शून्य रेखा के आसपास बेतरतीब बिखरे हों, तो सीधी रेखा अच्छी बैठती है।","sw.rank":"कोटि विधि (स्पीयरमैन): दोनों सूचियों को क्रम में रखिए और स्थान मिलाइए। अंक {rs}: 1 के पास होने का मतलब है दोनों सूचियाँ चीज़ों को लगभग एक ही क्रम में रखती हैं।","sw.cicecream":"सावधान: गर्म दिनों में आइसक्रीम भी बिकती है और धूप से त्वचा भी जलती है, पर आइसक्रीम से त्वचा नहीं जलती। साथ-साथ होना कारण होना नहीं है।","sw.cstudy":"सावधान: साथ-साथ होने से यह सिद्ध नहीं होता कि एक दूसरे का कारण है।","sw.cspan":"ज़्यादातर लोगों में भुजाओं का फैलाव लंबाई के करीब होता है, इसलिए बिंदु रेखा से सटे रहते हैं।","sw.ccar":"कारों की कीमत उम्र के साथ घटती है, पर सीधी रेखा हमेशा नहीं चल सकती: कीमत कभी 0 से नीचे नहीं जाती।","sw.cjudges":"यह कोटि विधि तब भी काम करती है जब एक निर्णायक कुल मिलाकर ज़्यादा अंक देता हो।","sw.try":"करके देखिए: \"बिंदुओं का बिखराव\" बढ़ाइए और बिंदुओं को फैलते तथा r को 0 की ओर घटते देखिए।",
  "ex.judges":"⚖️ दो निर्णायक: स्पीयरमैन कोटि सहसंबंध",
  "c.v3":"कोटियाँ: स्पीयरमैन rₛ और सहसंबंध का परीक्षण","t4.3":"दोनों चरों को कोटि दो (1 = सबसे बड़ा), हर जोड़े में d = Rx − Ry: Σd² = {d2} से rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}। 5 % पर n = {n} के साथ H₀: ρ = 0 का परीक्षण: क्रांतिक मान {cv}, अतः {dec}।","t5.judges":"दो निर्णायक उन्हीं प्रतियोगियों को अंक देते हैं। स्पीयरमैन rₛ केवल यह पूछता है कि क्या दोनों ने एक ही क्रम दिया, इसलिए यह तब भी काम करता है जब एक निर्णायक अधिक उदार हो।","judges.what":"⚖️ निर्णायक ख के अंक बनाम निर्णायक क के अंक","judges.xl":"निर्णायक क के अंक","judges.yl":"निर्णायक ख के अंक","judges.xu":"","judges.yu":"","sp.cvv":"r का क्रांतिक मान (5 %, द्वि-पुच्छीय, n = {n})","sp.rej":"H₀ अस्वीकार: सहसंबंध का प्रमाण","sp.acc":"H₀ अस्वीकार नहीं: सहसंबंध का प्रमाण नहीं","sp.more":"और जोड़े","qsp1":"बोर्ड पर: {n} जोड़ों ({what}) को कोटि दो और स्पीयरमैन कोटि सहसंबंध गुणांक निकालो।","ssp1":"x और y को सबसे बड़े से (1) कोटि दो, फिर d = Rx − Ry","qsp2":"कोटियों के {n} जोड़ों के लिए Σd² = {d}। स्पीयरमैन rₛ निकालो।","qsp3":"{n} जोड़ों के एक प्रतिदर्श का r = {r} है। 5 % द्वि-पुच्छीय क्रांतिक मान {c} है। जाँचो कि सहसंबंध है या नहीं।","qsp4":"बोर्ड के {n} जोड़े r = {r} देते हैं। 5 % स्तर पर H₀: ρ = 0 जाँचने के लिए क्रांतिक मान {c} लो।",
  "name":"प्रकीर्ण आलेख, अन्वायोजन रेखा और सहसंबंध",
  "fsub":"सर्वोत्तम अन्वायोजन रेखा: जिसके अवशेषों के वर्गों का योग सबसे कम हो;  अवशेष = वास्तविक y − अनुमानित ŷ;  r (−1 से +1) बताता है कि बिंदु रेखा के कितने पास हैं",
  "idea":"युग्मित आँकड़ों को बिंदुओं की तरह दिखाइए। यदि वे लगभग एक रेखा पर हों, तो रेखा ŷ = ax + b बैठाइए और अनुमान लगाइए। सहसंबंध संबंध दिखाता है — यह नहीं कि एक चीज़ दूसरी का कारण है।",
  "p.v":"दृश्य","p.m":"प्रवृत्ति की प्रवणता","p.b":"प्रवृत्ति की शुरुआत","p.e":"बिंदुओं का बिखराव","p.n":"बिंदुओं की संख्या","p.lm":"मेरी रेखा: प्रवणता","p.lb":"मेरी रेखा: अंतःखंड",
  "ex.icecream":"🍦 आइसक्रीम बिक्री और तापमान","ex.study":"📚 पढ़ाई के घंटे और टेस्ट अंक","ex.span":"🤸 भुजाओं का फैलाव और लंबाई","ex.car":"🚗 पुरानी कार की आयु और कीमत",
  "icecream.what":"🍦 तापमान के अनुसार रोज़ बिकी आइसक्रीम","study.what":"📚 पढ़ाई के घंटे और टेस्ट अंक","span.what":"🤸 लंबाई और भुजाओं का फैलाव (खेल कक्षा)","car.what":"🚗 आयु के अनुसार कार की कीमत (हज़ार)",
  "icecream.xl":"तापमान (°C)","icecream.yl":"बिकी आइसक्रीम","study.xl":"पढ़ाई के घंटे","study.yl":"टेस्ट अंक","span.xl":"लंबाई (cm)","span.yl":"भुजा फैलाव (cm)","car.xl":"आयु (वर्ष)","car.yl":"कीमत (हज़ार)",
  "icecream.xu":" °C","icecream.yu":" आइसक्रीम","study.xu":" घंटे","study.yu":" अंक","span.xu":" cm","span.yu":" cm","car.xu":" वर्ष","car.yu":" हज़ार",
  "v.n":"बिंदु","v.fit":"सर्वोत्तम अन्वायोजन रेखा","v.r":"सहसंबंध r","v.pred":"{x} पर अनुमान","v.sse":"Σ अवशेष² (सर्वोत्तम रेखा)","v.mine":"मेरी रेखा","v.sse2":"Σ अवशेष² (मेरी रेखा)",
  "r.s":"प्रबल","r.m":"मध्यम","r.w":"दुर्बल","r.pos":"धनात्मक संबंध","r.neg":"ऋणात्मक संबंध","r.n":"कोई साफ़ रैखिक संबंध नहीं",
  "t1":"r = {r}: {str}। धनात्मक: x बढ़ने पर y बढ़ता है; ऋणात्मक: x बढ़ने पर y घटता है।",
  "t2":"अन्वायोजन रेखा ŷ = {a}x + ({c})। प्रवणता: x में हर 1{xu} बढ़ने पर y लगभग {a}{yu} बदलता है। अंतःखंड {c}: x = 0 पर अनुमानित y (आँकड़ों के बाहर इसका अर्थ न भी हो)।",
  "t3":"x = {xp}{xu} पर अनुमान: ŷ ≈ {yp}{yu}। आँकड़ों की सीमा ({x0}–{x1}) के भीतर अनुमान, बहुत बाहर के अनुमान से सुरक्षित है।",
  "t4.0":"सर्वोत्तम रेखा अवशेषों के वर्गों का योग सबसे छोटा बनाती है: यहाँ {sse}।",
  "t4.1":"आपकी रेखा का Σ अवशेष² = {sse2}; सर्वोत्तम रेखा का {sse}। अपनी रेखा तब तक खिसकाइए जब तक आपकी संख्या सर्वोत्तम के पास न आ जाए।",
  "t4.2":"अवशेष आलेख: यदि बिंदु 0 के चारों ओर बेतरतीब बिखरे हों, तो सीधी रेखा ठीक है। वक्र जैसा पैटर्न बताता है कि रेखा सही मॉडल नहीं।",
  "t5.icecream":"गर्म दिनों में आइसक्रीम ज़्यादा बिकती है — और धूप से जलन भी ज़्यादा होती है। दोनों में सहसंबंध है, पर आइसक्रीम जलन का कारण नहीं: गर्मी दोनों का कारण है।",
  "t5.study":"ज़्यादा पढ़ाई के घंटों के साथ अंक ज़्यादा आते हैं, पर नींद और अभ्यास भी मायने रखते हैं। कारण और प्रभाव केवल प्रयोग से पता चलता है।",
  "t5.span":"अधिकतर लोगों में भुजाओं का फैलाव लंबाई के लगभग बराबर होता है (प्रवणता लगभग 1): बिंदु रेखा से सटे हैं, इसलिए r लगभग 1 है।",
  "t5.car":"कारों की कीमत उम्र के साथ घटती है: ऋणात्मक संबंध। कुछ वर्षों तक सीधी रेखा ठीक है, पर कीमत 0 से नीचे नहीं जा सकती — रेखा को रुकना होगा।",
  "t6":"समूह और बाह्य बिंदु देखिए: बाकी से दूर एक बिंदु रेखा को खींच सकता है और r को बहुत बदल सकता है।",
  "q1":"बोर्ड पर ({what}): अन्वायोजन रेखा ŷ = {a}x + ({c}) है। x = {x} पर y का अनुमान लगाइए और प्रवणता का अर्थ बताइए।",
  "s1":"प्रवणता {a}: हर अतिरिक्त 1{xu} पर लगभग {a}{yu} जुड़ता है",
  "q2":"पौधे की ऊँचाई की अन्वायोजन रेखा ŷ = {a}x + {b} है (x = सप्ताह, ŷ = cm)। {a} और {b} का अर्थ क्या है? सप्ताह {x} पर ऊँचाई का अनुमान लगाइए।",
  "s2a":"प्रवणता {a}: पौधा हर सप्ताह लगभग {a} cm बढ़ता है; अंतःखंड {b}: सप्ताह 0 पर लगभग {b} cm","a2":"लगभग {y} cm",
  "q3":"एक मॉडल ŷ = {a}x + {b} है। x = {x} पर वास्तविक मान {y} है। अवशेष ज्ञात कीजिए।","s3":"अवशेष = वास्तविक − अनुमानित = {y} − {p} = {d}",
  "a3a":"अवशेष = {d} (बिंदु रेखा के ऊपर है)","a3b":"अवशेष = {d} (बिंदु रेखा के नीचे है)",
  "q4":"कौन-सा सहसंबंध सबसे प्रबल है: r = {a}, r = {b} या r = {c}?","s4a":"प्रबलता r के आकार पर निर्भर है, चिह्न पर नहीं: |r| की तुलना कीजिए","a4":"r = {r}",
  "q5.icecream":"गर्मियों में आइसक्रीम बिक्री और डूबने की घटनाएँ दोनों बढ़ती हैं। क्या आइसक्रीम डूबने का कारण है?","s5.icecream":"गर्मी में दोनों बढ़ते हैं: ज़्यादा लोग आइसक्रीम खाते हैं और ज़्यादा लोग तैरते हैं","a5.icecream":"नहीं: गर्म मौसम दोनों का छिपा कारण है",
  "q5.fire":"बड़ी आग पर ज़्यादा दमकल गाड़ियाँ आती हैं। क्या गाड़ियाँ आग बढ़ाती हैं?","s5.fire":"बड़ी आग को ज़्यादा गाड़ियाँ चाहिए: आग का आकार दोनों को तय करता है","a5.fire":"नहीं: आग का आकार दोनों का कारण है",
  "q5.shoe":"स्कूली बच्चों में बड़े जूते के नाप के साथ बेहतर पढ़ना दिखता है। क्या बड़े पैर पढ़ने में मदद करते हैं?","s5.shoe":"बड़े बच्चों के पैर बड़े होते हैं और वे ज़्यादा समय से पढ़ रहे होते हैं","a5.shoe":"नहीं: आयु दोनों का कारण है",
  "s5b":"केवल सहसंबंध से कारण सिद्ध नहीं होता; छिपे तीसरे चर को खोजिए",
  "q6":"एक अन्वायोजन रेखा ({x1}, {y1}) और ({x2}, {y2}) से होकर जाती है। उसका समीकरण ज्ञात कीजिए।",
  "c.v0":"सर्वोत्तम अन्वायोजन रेखा","c.v1":"मेरी अन्वायोजन रेखा","c.v2":"अवशेष आलेख","c.resid":"अवशेष = y − ŷ","c.zero":"अवशेष 0","c.mine":"मेरी रेखा","c.sse":"Σ अवशेष² सर्वोत्तम","c.sse2":"Σ अवशेष² मेरी",
  "t7x":"बहिर्वेशन से सावधान: रेखा केवल आँकड़ों में x के परास का वर्णन करती है। उससे बहुत दूर का अनुमान (40 °C का दिन, 20 घंटे पढ़ाई) बहुत ग़लत हो सकता है।",
  "t8x":"न्यूनतम वर्ग रेखा: ढाल b = r × s_y ÷ s_x और यह (x̄, ȳ) से गुज़रती है। r² बताता है कि y के बदलाव का कितना भाग रेखा समझाती है; अवशेष (y − ŷ) में कोई पैटर्न नहीं दिखना चाहिए।",
  "q7x":"किसी आँकड़े में r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}। न्यूनतम वर्ग रेखा और r² ज्ञात करो।"
 },
 te:{
  "sw.u1icecream":" °C","sw.u1study":" గంట","sw.u1span":" cm","sw.u1car":" సంవత్సరం","sw.u1judges":"","sw.dots":"మొత్తం బిందువులు {n}; ప్రతి బిందువు ఒక జత: అడ్డంగా {xl}, నిలువుగా {yl}. బిందువులు దాదాపు ఒక రేఖ వెంట ఉంటే, <b>ఉత్తమ సరిపోలిక రేఖ</b> (అన్నిటికీ దగ్గరగా ఉండేది) అంచనా వేయగలదు.","sw.corr":"<b>సహసంబంధం</b> r (−1 నుంచి 1 వరకు: బిందువులు రేఖకు ఎంత దగ్గరగా ఉన్నాయి) విలువ {r}: {s}.","sw.none":"బిందువులు స్పష్టమైన రేఖను చూపించవు.","sw.up":"ఒకటి పెరిగితే, మరొకటి కూడా సాధారణంగా పెరుగుతుంది.","sw.down":"ఒకటి పెరిగితే, మరొకటి సాధారణంగా తగ్గుతుంది.","sw.slope":"ప్రతి అదనపు 1{u1} పెరిగితే {yl} సుమారు {a}{yu} మారుతుంది. {xp}{xu} వద్ద రేఖ అంచనా: సుమారు <b>{yp}{yu}</b>.","sw.carNeg":"0 కంటే తక్కువ విలువ అసాధ్యం: రేఖ దీనికి ముందే ఆగిపోవాలి.","sw.mine":"మీ గులాబీ రేఖ మొత్తం తప్పిదం (ప్రతి తప్పిదాన్ని వర్గం చేసి, కలిపితే) {sse2}; ఉత్తమ రేఖది {sse}.","sw.good":"మీ రేఖ దాదాపు ఉత్తమ రేఖంత బాగుంది!","sw.move":"ఆ సంఖ్య తగ్గేలా మీ రేఖను జరపండి.","sw.resid":"కింది చిత్రం ప్రతి తప్పిదాన్ని చూపిస్తుంది (అవశేషం: అసలు విలువ తీసివేత రేఖ విలువ). అవి బంగారు రంగు సున్నా రేఖ చుట్టూ యాదృచ్ఛికంగా చెదిరి ఉంటే, సరళ రేఖ బాగా సరిపోతుంది.","sw.rank":"కోటి పద్ధతి (స్పియర్‌మాన్): రెండు జాబితాలను క్రమంలో పెట్టి స్థానాలను పోల్చండి. ఫలితం {rs}: 1 కి దగ్గరగా ఉంటే రెండు జాబితాలు దాదాపు ఒకే క్రమంలో ఉన్నాయని అర్థం.","sw.cicecream":"జాగ్రత్త: ఎండ రోజుల్లో ఐస్‌క్రీమ్ అమ్మకాలూ పెరుగుతాయి, ఎండ దెబ్బలూ పెరుగుతాయి, కానీ ఐస్‌క్రీమ్ వల్ల ఎండ దెబ్బ రాదు. కలిసి జరగడం కారణం కాదు.","sw.cstudy":"జాగ్రత్త: కలిసి జరగడం వల్ల ఒకటి మరొకదానికి కారణం అని రుజువు కాదు.","sw.cspan":"చాలా మందిలో చేతుల బారు ఎత్తుకు దగ్గరగా ఉంటుంది, కాబట్టి బిందువులు రేఖకు అంటుకుని ఉంటాయి.","sw.ccar":"కార్ల విలువ వయసుతో తగ్గుతుంది, కానీ సరళ రేఖ ఎప్పటికీ కొనసాగలేదు: విలువ ఎప్పుడూ 0 కంటే కిందికి పడదు.","sw.cjudges":"ఒక న్యాయనిర్ణేత మొత్తంగా ఎక్కువ మార్కులు ఇచ్చినా ఈ కోటి పద్ధతి పనిచేస్తుంది.","sw.try":"ప్రయత్నించండి: \"బిందువుల చెదురు\" పెంచి, బిందువులు విస్తరించడం, r 0 వైపు తగ్గడం చూడండి.",
  "ex.judges":"⚖️ ఇద్దరు న్యాయనిర్ణేతలు: స్పియర్‌మాన్ కోటి సహసంబంధం",
  "c.v3":"కోటులు: స్పియర్‌మాన్ rₛ, సహసంబంధ పరీక్ష","t4.3":"రెండు చరరాశులకూ కోటులు ఇవ్వండి (1 = అతి పెద్దది), ప్రతి జతకు d = Rx − Ry: Σd² = {d2} తో rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}. 5 % వద్ద n = {n} తో H₀: ρ = 0 పరీక్ష: సంధి విలువ {cv}, కాబట్టి {dec}.","t5.judges":"ఇద్దరు న్యాయనిర్ణేతలు అదే పోటీదారులకు మార్కులు ఇస్తారు. స్పియర్‌మాన్ rₛ వారు ఒకే క్రమంలో పెట్టారా అని మాత్రమే అడుగుతుంది, కాబట్టి ఒకరు ఎక్కువ మార్కులు ఇచ్చినా పనిచేస్తుంది.","judges.what":"⚖️ న్యాయనిర్ణేత బి మార్కులు vs న్యాయనిర్ణేత ఎ మార్కులు","judges.xl":"న్యాయనిర్ణేత ఎ మార్కులు","judges.yl":"న్యాయనిర్ణేత బి మార్కులు","judges.xu":"","judges.yu":"","sp.cvv":"r సంధి విలువ (5 %, ద్వి-పుచ్ఛ, n = {n})","sp.rej":"H₀ తిరస్కరించు: సహసంబంధానికి ఆధారం ఉంది","sp.acc":"H₀ తిరస్కరించవద్దు: సహసంబంధానికి ఆధారం లేదు","sp.more":"మరిన్ని జతలు","qsp1":"బోర్డుపై: {n} జతలకు ({what}) కోటులు ఇచ్చి స్పియర్‌మాన్ కోటి సహసంబంధ గుణకం కనుగొనండి.","ssp1":"x, y లకు అతి పెద్దదాని నుంచి (1) కోటులు, తర్వాత d = Rx − Ry","qsp2":"{n} కోటి జతలకు Σd² = {d}. స్పియర్‌మాన్ rₛ కనుగొనండి.","qsp3":"{n} జతల నమూనాకు r = {r}. 5 % ద్వి-పుచ్ఛ సంధి విలువ {c}. సహసంబంధం ఉందో లేదో పరీక్షించండి.","qsp4":"బోర్డు {n} జతలు r = {r} ఇస్తాయి. 5 % స్థాయిలో H₀: ρ = 0 పరీక్షకు సంధి విలువ {c} వాడండి.",
  "name":"విక్షేప చిత్రాలు, సరిపోలిక రేఖ, సహసంబంధం",
  "fsub":"ఉత్తమ సరిపోలిక రేఖ: అవశేషాల వర్గాల మొత్తం కనిష్ఠంగా ఉండే రేఖ;  అవశేషం = నిజమైన y − అంచనా ŷ;  r (−1 నుండి +1) బిందువులు రేఖకు ఎంత దగ్గరగా ఉన్నాయో కొలుస్తుంది",
  "idea":"జత దత్తాంశాన్ని బిందువులుగా గుర్తించండి. అవి దాదాపు ఒక రేఖపై ఉంటే, ŷ = ax + b రేఖను సరిపోల్చి అంచనా వేయండి. సహసంబంధం సంబంధాన్ని చూపుతుంది — ఒకటి మరొకదానికి కారణం అని కాదు.",
  "p.v":"దృశ్యం","p.m":"ధోరణి వాలు","p.b":"ధోరణి ప్రారంభం","p.e":"బిందువుల చెదురు","p.n":"బిందువుల సంఖ్య","p.lm":"నా రేఖ: వాలు","p.lb":"నా రేఖ: అంతర్ఖండం",
  "ex.icecream":"🍦 ఐస్‌క్రీమ్ అమ్మకాలు, ఉష్ణోగ్రత","ex.study":"📚 చదివిన గంటలు, పరీక్ష మార్కులు","ex.span":"🤸 చేతుల బారు, ఎత్తు","ex.car":"🚗 పాత కారు వయసు, విలువ",
  "icecream.what":"🍦 ఉష్ణోగ్రతను బట్టి రోజుకు అమ్మిన ఐస్‌క్రీమ్‌లు","study.what":"📚 చదివిన గంటలు, పరీక్ష మార్కులు","span.what":"🤸 ఎత్తు, చేతుల బారు (వ్యాయామ తరగతి)","car.what":"🚗 వయసును బట్టి కారు విలువ (వేలలో)",
  "icecream.xl":"ఉష్ణోగ్రత (°C)","icecream.yl":"అమ్మిన ఐస్‌క్రీమ్‌లు","study.xl":"చదివిన గంటలు","study.yl":"పరీక్ష మార్కులు","span.xl":"ఎత్తు (cm)","span.yl":"చేతుల బారు (cm)","car.xl":"వయసు (సంవత్సరాలు)","car.yl":"విలువ (వేలు)",
  "icecream.xu":" °C","icecream.yu":" ఐస్‌క్రీమ్‌లు","study.xu":" గంటలు","study.yu":" మార్కులు","span.xu":" cm","span.yu":" cm","car.xu":" సంవత్సరాలు","car.yu":" వేలు",
  "v.n":"బిందువులు","v.fit":"ఉత్తమ సరిపోలిక రేఖ","v.r":"సహసంబంధం r","v.pred":"{x} వద్ద అంచనా","v.sse":"Σ అవశేషం² (ఉత్తమ రేఖ)","v.mine":"నా రేఖ","v.sse2":"Σ అవశేషం² (నా రేఖ)",
  "r.s":"బలమైన","r.m":"మధ్యస్థ","r.w":"బలహీన","r.pos":"ధన సంబంధం","r.neg":"ఋణ సంబంధం","r.n":"స్పష్టమైన రేఖీయ సంబంధం లేదు",
  "t1":"r = {r}: {str}. ధన: x పెరిగితే y పెరుగుతుంది; ఋణ: x పెరిగితే y తగ్గుతుంది.",
  "t2":"సరిపోలిక రేఖ ŷ = {a}x + ({c}). వాలు: x లో ప్రతి 1{xu} పెరుగుదలకు y దాదాపు {a}{yu} మారుతుంది. అంతర్ఖండం {c}: x = 0 వద్ద అంచనా y (దత్తాంశం బయట అర్థం లేకపోవచ్చు).",
  "t3":"x = {xp}{xu} వద్ద అంచనా: ŷ ≈ {yp}{yu}. దత్తాంశ పరిధి ({x0}–{x1}) లోపలి అంచనాలు చాలా బయటి వాటి కంటే సురక్షితం.",
  "t4.0":"ఉత్తమ సరిపోలిక రేఖ అవశేషాల వర్గాల మొత్తాన్ని వీలైనంత చిన్నదిగా చేస్తుంది: ఇక్కడ {sse}.",
  "t4.1":"మీ రేఖ Σ అవశేషం² = {sse2}; ఉత్తమ రేఖది {sse}. మీ సంఖ్య ఉత్తమ సంఖ్యకు దగ్గరయ్యే వరకు మీ రేఖను కదపండి.",
  "t4.2":"అవశేష చిత్రం: బిందువులు 0 చుట్టూ యాదృచ్ఛికంగా చెదిరి ఉంటే సరళరేఖ సరిపోతుంది. వక్ర నమూనా కనిపిస్తే రేఖ సరైన నమూనా కాదు.",
  "t5.icecream":"వేడి రోజుల్లో ఐస్‌క్రీమ్ ఎక్కువ అమ్ముడవుతుంది — ఎండ దెబ్బలూ ఎక్కువ. రెండింటికీ సహసంబంధం ఉంది, కానీ ఐస్‌క్రీమ్ కారణం కాదు: వేడి రెండింటికీ కారణం.",
  "t5.study":"ఎక్కువ చదువు గంటలతో ఎక్కువ మార్కులు వస్తాయి, కానీ నిద్ర, సాధన కూడా ముఖ్యం. కార్యకారణ సంబంధాన్ని ప్రయోగం మాత్రమే చూపుతుంది.",
  "t5.span":"చాలామందిలో చేతుల బారు ఎత్తుకు దాదాపు సమానం (వాలు దాదాపు 1): బిందువులు రేఖకు అతుక్కొని ఉంటాయి, కాబట్టి r దాదాపు 1.",
  "t5.car":"వయసుతో కార్ల విలువ తగ్గుతుంది: ఋణ సంబంధం. కొన్నేళ్లు సరళరేఖ సరిపోతుంది, కానీ విలువ 0 కంటే తగ్గదు — రేఖ ఆగాలి.",
  "t6":"గుంపులు, బాహ్య బిందువులు చూడండి: మిగతా వాటికి దూరంగా ఉన్న ఒక బిందువు రేఖను లాగి r ను బాగా మార్చగలదు.",
  "q1":"బోర్డుపై ({what}): సరిపోలిక రేఖ ŷ = {a}x + ({c}). x = {x} వద్ద y అంచనా వేసి, వాలు అర్థం చెప్పండి.",
  "s1":"వాలు {a}: ప్రతి అదనపు 1{xu} కి దాదాపు {a}{yu} కలుస్తుంది",
  "q2":"మొక్క ఎత్తుకు సరిపోలిక రేఖ ŷ = {a}x + {b} (x = వారాలు, ŷ = cm). {a}, {b} అర్థం ఏమిటి? {x}వ వారంలో ఎత్తు అంచనా వేయండి.",
  "s2a":"వాలు {a}: మొక్క వారానికి దాదాపు {a} cm పెరుగుతుంది; అంతర్ఖండం {b}: 0వ వారంలో దాదాపు {b} cm","a2":"దాదాపు {y} cm",
  "q3":"ఒక నమూనా ŷ = {a}x + {b}. x = {x} వద్ద నిజమైన విలువ {y}. అవశేషం కనుగొనండి.","s3":"అవశేషం = నిజమైనది − అంచనా = {y} − {p} = {d}",
  "a3a":"అవశేషం = {d} (బిందువు రేఖ పైన ఉంది)","a3b":"అవశేషం = {d} (బిందువు రేఖ కింద ఉంది)",
  "q4":"ఏ సహసంబంధం అత్యంత బలమైనది: r = {a}, r = {b} లేదా r = {c}?","s4a":"బలం r పరిమాణంపై ఆధారపడుతుంది, గుర్తుపై కాదు: |r| పోల్చండి","a4":"r = {r}",
  "q5.icecream":"వేసవిలో ఐస్‌క్రీమ్ అమ్మకాలు, నీట మునిగే ఘటనలు రెండూ పెరుగుతాయి. ఐస్‌క్రీమ్ మునగడానికి కారణమా?","s5.icecream":"వేడికి రెండూ పెరుగుతాయి: ఎక్కువమంది ఐస్‌క్రీమ్ తింటారు, ఎక్కువమంది ఈదుతారు","a5.icecream":"కాదు: వేడి వాతావరణం రెండింటికీ దాగిన కారణం",
  "q5.fire":"పెద్ద మంటల వద్ద ఎక్కువ అగ్నిమాపక వాహనాలు ఉంటాయి. వాహనాలు మంటను పెంచుతాయా?","s5.fire":"పెద్ద మంటకు ఎక్కువ వాహనాలు కావాలి: మంట పరిమాణమే రెండింటినీ నిర్ణయిస్తుంది","a5.fire":"కాదు: మంట పరిమాణం రెండింటికీ కారణం",
  "q5.shoe":"బడి పిల్లల్లో పెద్ద చెప్పుల సైజుతో పాటు బాగా చదవడం కనిపిస్తుంది. పెద్ద పాదాలు చదవడానికి సహాయపడతాయా?","s5.shoe":"పెద్ద పిల్లలకు పాదాలు పెద్దవి, వారు ఎక్కువ కాలంగా చదువుతున్నారు","a5.shoe":"కాదు: వయసు రెండింటికీ కారణం",
  "s5b":"సహసంబంధం ఒక్కటే కారణాన్ని చూపదు; దాగిన మూడో చలరాశిని వెతకండి",
  "q6":"ఒక సరిపోలిక రేఖ ({x1}, {y1}), ({x2}, {y2}) గుండా పోతుంది. దాని సమీకరణం కనుగొనండి.",
  "c.v0":"ఉత్తమ సరిపోలిక రేఖ","c.v1":"నా సరిపోలిక రేఖ","c.v2":"అవశేష చిత్రం","c.resid":"అవశేషం = y − ŷ","c.zero":"అవశేషం 0","c.mine":"నా రేఖ","c.sse":"Σ అవశేషం² ఉత్తమ","c.sse2":"Σ అవశేషం² నాది",
  "t7x":"బహిర్వేశనంతో జాగ్రత్త: రేఖ దత్తాంశంలోని x పరిధిని మాత్రమే వివరిస్తుంది. దానికి చాలా బయట అంచనా (40 °C రోజు, 20 గంటల చదువు) బాగా తప్పవచ్చు.",
  "t8x":"కనిష్ఠ వర్గ రేఖ: వాలు b = r × s_y ÷ s_x, అది (x̄, ȳ) గుండా వెళ్తుంది. y మార్పులో రేఖ వివరించే భాగం r²; అవశేషాల్లో (y − ŷ) నమూనా కనిపించకూడదు.",
  "q7x":"ఒక దత్తాంశానికి r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}. కనిష్ఠ వర్గ రేఖ, r² కనుగొను."
 },
 ta:{
  "sw.u1icecream":" °C","sw.u1study":" மணி","sw.u1span":" cm","sw.u1car":" ஆண்டு","sw.u1judges":"","sw.dots":"மொத்தப் புள்ளிகள் {n}; ஒவ்வொரு புள்ளியும் ஒரு ஜோடி: கிடைமட்டமாக {xl}, மேலே {yl}. புள்ளிகள் ஏறக்குறைய ஒரு கோட்டில் இருந்தால், <b>சிறந்த பொருத்தக் கோடு</b> (எல்லாவற்றுக்கும் மிக அருகில் உள்ளது) கணிக்க உதவும்.","sw.corr":"<b>ஒட்டுறவு</b> r (−1 முதல் 1 வரை: புள்ளிகள் கோட்டுக்கு எவ்வளவு அருகில் உள்ளன) மதிப்பு {r}: {s}.","sw.none":"புள்ளிகள் தெளிவான கோட்டைக் காட்டவில்லை.","sw.up":"ஒன்று கூடினால், மற்றொன்றும் பொதுவாகக் கூடும்.","sw.down":"ஒன்று கூடினால், மற்றொன்று பொதுவாகக் குறையும்.","sw.slope":"ஒவ்வொரு கூடுதல் 1{u1} அளவுக்கும் {yl} சுமார் {a}{yu} மாறுகிறது. {xp}{xu} என்றால் கோட்டின் கணிப்பு: சுமார் <b>{yp}{yu}</b>.","sw.carNeg":"0 க்குக் கீழ் மதிப்பு சாத்தியமில்லை: கோடு இதற்கு முன்பே நிற்க வேண்டும்.","sw.mine":"உங்கள் இளஞ்சிவப்புக் கோட்டின் மொத்தத் தவறு (ஒவ்வொரு தவறையும் வர்க்கமாக்கிக் கூட்டியது) {sse2}; சிறந்த கோட்டுடையது {sse}.","sw.good":"உங்கள் கோடு ஏறக்குறைய சிறந்ததைப் போலவே நன்றாக உள்ளது!","sw.move":"அந்த எண் குறையும்படி உங்கள் கோட்டை நகர்த்துங்கள்.","sw.resid":"கீழே உள்ள வரைபடம் ஒவ்வொரு தவறையும் காட்டுகிறது (எச்சம்: உண்மை மதிப்பு கழித்தல் கோட்டின் மதிப்பு). அவை தங்க நிறப் பூஜ்ஜியக் கோட்டைச் சுற்றித் தாறுமாறாகச் சிதறியிருந்தால், நேர்கோடு நன்றாகப் பொருந்துகிறது.","sw.rank":"தர முறை (ஸ்பியர்மேன்): இரண்டு பட்டியல்களையும் வரிசைப்படுத்தி இடங்களை ஒப்பிடுங்கள். மதிப்பு {rs}: 1 க்கு அருகில் இருந்தால் இரண்டு பட்டியல்களும் ஏறக்குறைய ஒரே வரிசையில் உள்ளன.","sw.cicecream":"கவனம்: வெயில் நாட்களில் பனிக்கூழ் விற்பனையும் வெயில் காயமும் கூடும், ஆனால் பனிக்கூழால் வெயில் காயம் வராது. சேர்ந்து நிகழ்வது காரணம் ஆகாது.","sw.cstudy":"கவனம்: சேர்ந்து நிகழ்வதால் ஒன்று மற்றொன்றுக்குக் காரணம் என்று நிரூபணம் ஆகாது.","sw.cspan":"பெரும்பாலானவர்களுக்குக் கை நீட்டம் உயரத்துக்கு அருகில் இருக்கும், எனவே புள்ளிகள் கோட்டை ஒட்டியே இருக்கும்.","sw.ccar":"கார்களின் மதிப்பு வயதுடன் குறைகிறது, ஆனால் நேர்கோடு என்றென்றும் தொடர முடியாது: மதிப்பு ஒருபோதும் 0 க்குக் கீழ் போகாது.","sw.cjudges":"ஒரு நடுவர் பொதுவாக அதிக மதிப்பெண் கொடுத்தாலும் இந்தத் தர முறை வேலை செய்யும்.","sw.try":"முயன்று பாருங்கள்: \"புள்ளிகளின் சிதறல்\" ஐக் கூட்டி, புள்ளிகள் பரவுவதையும் r 0 நோக்கிக் குறைவதையும் பாருங்கள்.",
  "ex.judges":"⚖️ இரண்டு நடுவர்கள்: ஸ்பியர்மேன் தர ஒட்டுறவு",
  "c.v3":"தரங்கள்: ஸ்பியர்மேன் rₛ, ஒட்டுறவுச் சோதனை","t4.3":"இரு மாறிகளுக்கும் தரம் இடுக (1 = பெரியது), ஒவ்வொரு சோடிக்கும் d = Rx − Ry: Σd² = {d2} இலிருந்து rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}. 5 % இல் n = {n} உடன் H₀: ρ = 0 சோதனை: மாறுநிலை மதிப்பு {cv}, எனவே {dec}.","t5.judges":"இரண்டு நடுவர்கள் அதே போட்டியாளர்களுக்கு மதிப்பெண் தருகின்றனர். ஸ்பியர்மேன் rₛ அவர்கள் ஒரே வரிசையில் வைத்தார்களா என்பதை மட்டும் கேட்கிறது, எனவே ஒருவர் தாராளமாக மதிப்பிட்டாலும் பொருந்தும்.","judges.what":"⚖️ நடுவர் ஆ மதிப்பெண் எதிர் நடுவர் அ மதிப்பெண்","judges.xl":"நடுவர் அ மதிப்பெண்","judges.yl":"நடுவர் ஆ மதிப்பெண்","judges.xu":"","judges.yu":"","sp.cvv":"r இன் மாறுநிலை மதிப்பு (5 %, இருமுனை, n = {n})","sp.rej":"H₀ நிராகரி: ஒட்டுறவுக்குச் சான்று உண்டு","sp.acc":"H₀ நிராகரிக்க வேண்டாம்: ஒட்டுறவுக்குச் சான்று இல்லை","sp.more":"மேலும் சோடிகள்","qsp1":"பலகையில்: {n} சோடிகளுக்கு ({what}) தரம் இட்டு ஸ்பியர்மேன் தர ஒட்டுறவுக் கெழுவைக் கணக்கிடுக.","ssp1":"x, y இரண்டையும் பெரியதிலிருந்து (1) தரப்படுத்து, பின் d = Rx − Ry","qsp2":"{n} தரச் சோடிகளுக்கு Σd² = {d}. ஸ்பியர்மேன் rₛ ஐக் காண்க.","qsp3":"{n} சோடிகள் கொண்ட மாதிரிக்கு r = {r}. 5 % இருமுனை மாறுநிலை மதிப்பு {c}. ஒட்டுறவு உள்ளதா எனச் சோதிக்க.","qsp4":"பலகையின் {n} சோடிகள் r = {r} தருகின்றன. 5 % மட்டத்தில் H₀: ρ = 0 ஐச் சோதிக்க மாறுநிலை மதிப்பு {c} ஐப் பயன்படுத்துக.",
  "name":"சிதறல் வரைபடம், பொருத்தக் கோடு, ஒட்டுறவு",
  "fsub":"சிறந்த பொருத்தக் கோடு: எச்சங்களின் வர்க்கக் கூடுதல் மிகக் குறைவான கோடு;  எச்சம் = உண்மை y − கணித்த ŷ;  r (−1 முதல் +1) புள்ளிகள் கோட்டுக்கு எவ்வளவு அருகில் உள்ளன என்பதை அளக்கிறது",
  "idea":"இணைத் தரவைப் புள்ளிகளாகக் குறியுங்கள். அவை ஏறக்குறைய ஒரு கோட்டில் இருந்தால், ŷ = ax + b கோட்டைப் பொருத்திக் கணியுங்கள். ஒட்டுறவு தொடர்பைக் காட்டுகிறது — ஒன்று மற்றொன்றுக்குக் காரணம் என்று அல்ல.",
  "p.v":"காட்சி","p.m":"போக்கின் சாய்வு","p.b":"போக்கின் தொடக்கம்","p.e":"புள்ளிகளின் சிதறல்","p.n":"புள்ளிகளின் எண்ணிக்கை","p.lm":"என் கோடு: சாய்வு","p.lb":"என் கோடு: வெட்டுத்துண்டு",
  "ex.icecream":"🍦 பனிக்கூழ் விற்பனையும் வெப்பநிலையும்","ex.study":"📚 படித்த மணிநேரமும் தேர்வு மதிப்பெண்ணும்","ex.span":"🤸 கை நீட்டமும் உயரமும்","ex.car":"🚗 பழைய காரின் வயதும் மதிப்பும்",
  "icecream.what":"🍦 வெப்பநிலைக்கேற்ப நாளொன்றுக்கு விற்ற பனிக்கூழ்","study.what":"📚 படித்த மணிநேரமும் தேர்வு மதிப்பெண்ணும்","span.what":"🤸 உயரமும் கை நீட்டமும் (உடற்கல்வி வகுப்பு)","car.what":"🚗 வயதுக்கேற்ப கார் மதிப்பு (ஆயிரங்களில்)",
  "icecream.xl":"வெப்பநிலை (°C)","icecream.yl":"விற்ற பனிக்கூழ்","study.xl":"படித்த மணிநேரம்","study.yl":"தேர்வு மதிப்பெண்","span.xl":"உயரம் (cm)","span.yl":"கை நீட்டம் (cm)","car.xl":"வயது (ஆண்டுகள்)","car.yl":"மதிப்பு (ஆயிரம்)",
  "icecream.xu":" °C","icecream.yu":" பனிக்கூழ்","study.xu":" மணி","study.yu":" மதிப்பெண்","span.xu":" cm","span.yu":" cm","car.xu":" ஆண்டுகள்","car.yu":" ஆயிரம்",
  "v.n":"புள்ளிகள்","v.fit":"சிறந்த பொருத்தக் கோடு","v.r":"ஒட்டுறவு r","v.pred":"{x} இல் கணிப்பு","v.sse":"Σ எச்சம்² (சிறந்த கோடு)","v.mine":"என் கோடு","v.sse2":"Σ எச்சம்² (என் கோடு)",
  "r.s":"வலுவான","r.m":"மிதமான","r.w":"வலுவற்ற","r.pos":"நேர் தொடர்பு","r.neg":"எதிர் தொடர்பு","r.n":"தெளிவான நேரியல் தொடர்பு இல்லை",
  "t1":"r = {r}: {str}. நேர்: x கூடினால் y கூடும்; எதிர்: x கூடினால் y குறையும்.",
  "t2":"பொருத்தக் கோடு ŷ = {a}x + ({c}). சாய்வு: x இல் ஒவ்வொரு 1{xu} கூடுதலுக்கும் y சுமார் {a}{yu} மாறும். வெட்டுத்துண்டு {c}: x = 0 இல் கணித்த y (தரவுக்கு வெளியே பொருள் இல்லாமல் போகலாம்).",
  "t3":"x = {xp}{xu} இல் கணிப்பு: ŷ ≈ {yp}{yu}. தரவு வரம்புக்குள் ({x0}–{x1}) கணிப்பது, வெகு வெளியே கணிப்பதைவிடப் பாதுகாப்பானது.",
  "t4.0":"சிறந்த பொருத்தக் கோடு எச்சங்களின் வர்க்கக் கூடுதலை இயன்றவரை சிறியதாக்குகிறது: இங்கே {sse}.",
  "t4.1":"உங்கள் கோட்டின் Σ எச்சம்² = {sse2}; சிறந்த கோட்டினுடையது {sse}. உங்கள் எண் சிறந்ததற்கு அருகில் வரும்வரை கோட்டை நகர்த்துங்கள்.",
  "t4.2":"எச்ச வரைபடம்: புள்ளிகள் 0-ஐச் சுற்றித் தற்செயலாகச் சிதறினால் நேர்கோடு பொருந்தும். வளைவு அமைப்பு தெரிந்தால் கோடு சரியான மாதிரி அல்ல.",
  "t5.icecream":"வெயில் நாட்களில் பனிக்கூழ் அதிகம் விற்கும் — வெயில் கொப்புளங்களும் அதிகம். இரண்டுக்கும் ஒட்டுறவு உண்டு, ஆனால் பனிக்கூழ் காரணம் அல்ல: வெப்பமே இரண்டுக்கும் காரணம்.",
  "t5.study":"அதிக படிப்பு நேரத்துடன் அதிக மதிப்பெண் வருகிறது, ஆனால் தூக்கம், பயிற்சியும் முக்கியம். காரண உறவைச் சோதனை மட்டுமே காட்டும்.",
  "t5.span":"பெரும்பாலானோருக்குக் கை நீட்டம் உயரத்துக்கு ஏறக்குறையச் சமம் (சாய்வு சுமார் 1): புள்ளிகள் கோட்டை ஒட்டியிருப்பதால் r சுமார் 1.",
  "t5.car":"வயதாக ஆகக் கார்களின் மதிப்பு குறையும்: எதிர் தொடர்பு. சில ஆண்டுகள் நேர்கோடு பொருந்தும், ஆனால் மதிப்பு 0-க்குக் கீழே போகாது — கோடு நிற்க வேண்டும்.",
  "t6":"கொத்துகளையும் விலகல் புள்ளிகளையும் பாருங்கள்: மற்றவற்றிலிருந்து தொலைவிலுள்ள ஒரு புள்ளி கோட்டை இழுத்து r-ஐ நிறைய மாற்றும்.",
  "q1":"பலகையில் ({what}): பொருத்தக் கோடு ŷ = {a}x + ({c}). x = {x} இல் y-ஐக் கணித்து, சாய்வின் பொருளை விளக்குக.",
  "s1":"சாய்வு {a}: ஒவ்வொரு கூடுதல் 1{xu} க்கும் சுமார் {a}{yu} கூடும்",
  "q2":"செடி உயரத்துக்கான பொருத்தக் கோடு ŷ = {a}x + {b} (x = வாரங்கள், ŷ = cm). {a}, {b} இன் பொருள் என்ன? {x}ஆவது வாரத்தில் உயரத்தைக் கணிக்க.",
  "s2a":"சாய்வு {a}: செடி வாரத்துக்குச் சுமார் {a} cm வளர்கிறது; வெட்டுத்துண்டு {b}: 0ஆவது வாரத்தில் சுமார் {b} cm","a2":"சுமார் {y} cm",
  "q3":"ஒரு மாதிரி ŷ = {a}x + {b}. x = {x} இல் உண்மை மதிப்பு {y}. எச்சத்தைக் காண்க.","s3":"எச்சம் = உண்மை − கணிப்பு = {y} − {p} = {d}",
  "a3a":"எச்சம் = {d} (புள்ளி கோட்டுக்கு மேலே)","a3b":"எச்சம் = {d} (புள்ளி கோட்டுக்குக் கீழே)",
  "q4":"எந்த ஒட்டுறவு மிக வலுவானது: r = {a}, r = {b} அல்லது r = {c}?","s4a":"வலிமை r இன் அளவைப் பொறுத்தது, குறியை அல்ல: |r| ஒப்பிடுக","a4":"r = {r}",
  "q5.icecream":"கோடையில் பனிக்கூழ் விற்பனையும் நீரில் மூழ்கும் நிகழ்வுகளும் கூடுகின்றன. பனிக்கூழ் மூழ்குவதற்குக் காரணமா?","s5.icecream":"வெப்பத்தில் இரண்டும் கூடும்: அதிகம் பேர் பனிக்கூழ் உண்கிறார்கள், அதிகம் பேர் நீந்துகிறார்கள்","a5.icecream":"இல்லை: வெப்ப வானிலையே இரண்டுக்கும் மறைந்த காரணம்",
  "q5.fire":"பெரிய தீயில் அதிக தீயணைப்பு வண்டிகள் இருக்கும். வண்டிகள் தீயைப் பெரிதாக்குகின்றனவா?","s5.fire":"பெரிய தீக்கு அதிக வண்டிகள் தேவை: தீயின் அளவே இரண்டையும் தீர்மானிக்கிறது","a5.fire":"இல்லை: தீயின் அளவு இரண்டுக்கும் காரணம்",
  "q5.shoe":"பள்ளிக் குழந்தைகளில் பெரிய காலணி அளவுடன் நல்ல வாசிப்பு காணப்படுகிறது. பெரிய பாதங்கள் வாசிக்க உதவுமா?","s5.shoe":"மூத்த குழந்தைகளுக்குப் பாதம் பெரியது, அவர்கள் நீண்ட காலமாக வாசிக்கிறார்கள்","a5.shoe":"இல்லை: வயதே இரண்டுக்கும் காரணம்",
  "s5b":"ஒட்டுறவு மட்டும் காரணத்தைக் காட்டாது; மறைந்த மூன்றாவது மாறியைத் தேடுங்கள்",
  "q6":"ஒரு பொருத்தக் கோடு ({x1}, {y1}), ({x2}, {y2}) வழியே செல்கிறது. அதன் சமன்பாட்டைக் காண்க.",
  "c.v0":"சிறந்த பொருத்தக் கோடு","c.v1":"என் பொருத்தக் கோடு","c.v2":"எச்ச வரைபடம்","c.resid":"எச்சம் = y − ŷ","c.zero":"எச்சம் 0","c.mine":"என் கோடு","c.sse":"Σ எச்சம்² சிறந்தது","c.sse2":"Σ எச்சம்² என்னுடையது",
  "t7x":"புறநீட்டலில் கவனம்: கோடு தரவின் x வீச்சை மட்டுமே விவரிக்கும். அதற்கு வெகு வெளியே கணிப்பது (40 °C நாள், 20 மணி நேரப் படிப்பு) பெரிதும் தவறலாம்.",
  "t8x":"மீச்சிறு வர்க்கக் கோடு: சாய்வு b = r × s_y ÷ s_x, அது (x̄, ȳ) வழியே செல்லும். y இன் மாறுபாட்டில் கோடு விளக்கும் பங்கு r²; எச்சங்களில் (y − ŷ) அமைப்பு தெரியக்கூடாது.",
  "q7x":"ஒரு தரவில் r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}. மீச்சிறு வர்க்கக் கோட்டையும் r² ஐயும் காண்க."
 },
 kn:{
  "sw.u1icecream":" °C","sw.u1study":" ಗಂಟೆ","sw.u1span":" cm","sw.u1car":" ವರ್ಷ","sw.u1judges":"","sw.dots":"ಒಟ್ಟು ಬಿಂದುಗಳು {n}; ಪ್ರತಿ ಬಿಂದು ಒಂದು ಜೋಡಿ: ಅಡ್ಡಲಾಗಿ {xl}, ಮೇಲಕ್ಕೆ {yl}. ಬಿಂದುಗಳು ಸುಮಾರು ಒಂದು ರೇಖೆಯಲ್ಲಿದ್ದರೆ, <b>ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ ರೇಖೆ</b> (ಎಲ್ಲಕ್ಕೂ ಹತ್ತಿರವಾದದ್ದು) ಅಂದಾಜು ಮಾಡಬಲ್ಲದು.","sw.corr":"<b>ಸಹಸಂಬಂಧ</b> r (−1 ರಿಂದ 1 ರವರೆಗೆ: ಬಿಂದುಗಳು ರೇಖೆಗೆ ಎಷ್ಟು ಹತ್ತಿರ ಇವೆ) ಮೌಲ್ಯ {r}: {s}.","sw.none":"ಬಿಂದುಗಳು ಸ್ಪಷ್ಟ ರೇಖೆಯನ್ನು ತೋರಿಸುವುದಿಲ್ಲ.","sw.up":"ಒಂದು ಹೆಚ್ಚಿದರೆ, ಇನ್ನೊಂದೂ ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ.","sw.down":"ಒಂದು ಹೆಚ್ಚಿದರೆ, ಇನ್ನೊಂದು ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.slope":"ಪ್ರತಿ ಹೆಚ್ಚುವರಿ 1{u1} ಇದ್ದಾಗ {yl} ಸುಮಾರು {a}{yu} ಬದಲಾಗುತ್ತದೆ. {xp}{xu} ಇದ್ದಾಗ ರೇಖೆಯ ಅಂದಾಜು: ಸುಮಾರು <b>{yp}{yu}</b>.","sw.carNeg":"0 ಗಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯ ಅಸಾಧ್ಯ: ರೇಖೆ ಇದಕ್ಕಿಂತ ಮೊದಲೇ ನಿಲ್ಲಬೇಕು.","sw.mine":"ನಿಮ್ಮ ಗುಲಾಬಿ ರೇಖೆಯ ಒಟ್ಟು ತಪ್ಪು (ಪ್ರತಿ ತಪ್ಪಿನ ವರ್ಗ, ನಂತರ ಎಲ್ಲದರ ಮೊತ್ತ) {sse2}; ಅತ್ಯುತ್ತಮ ರೇಖೆಯದು {sse}.","sw.good":"ನಿಮ್ಮ ರೇಖೆ ಸುಮಾರು ಅತ್ಯುತ್ತಮದಷ್ಟೇ ಚೆನ್ನಾಗಿದೆ!","sw.move":"ಆ ಸಂಖ್ಯೆ ಕಡಿಮೆಯಾಗುವಂತೆ ನಿಮ್ಮ ರೇಖೆಯನ್ನು ಸರಿಸಿ.","sw.resid":"ಕೆಳಗಿನ ಚಿತ್ರ ಪ್ರತಿ ತಪ್ಪನ್ನು ತೋರಿಸುತ್ತದೆ (ಶೇಷ: ನಿಜವಾದ ಮೌಲ್ಯ ಕಳೆ ರೇಖೆಯ ಮೌಲ್ಯ). ಅವು ಚಿನ್ನದ ಬಣ್ಣದ ಸೊನ್ನೆ ರೇಖೆಯ ಸುತ್ತ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಚದುರಿದ್ದರೆ, ಸರಳ ರೇಖೆ ಚೆನ್ನಾಗಿ ಹೊಂದುತ್ತದೆ.","sw.rank":"ಶ್ರೇಣಿ ವಿಧಾನ (ಸ್ಪಿಯರ್‌ಮನ್): ಎರಡೂ ಪಟ್ಟಿಗಳನ್ನು ಕ್ರಮದಲ್ಲಿಟ್ಟು ಸ್ಥಾನಗಳನ್ನು ಹೋಲಿಸಿ. ಫಲಿತಾಂಶ {rs}: 1 ಕ್ಕೆ ಹತ್ತಿರವಿದ್ದರೆ ಎರಡೂ ಪಟ್ಟಿಗಳು ಸುಮಾರು ಒಂದೇ ಕ್ರಮದಲ್ಲಿವೆ ಎಂದರ್ಥ.","sw.cicecream":"ಎಚ್ಚರ: ಬಿಸಿಲಿನ ದಿನಗಳಲ್ಲಿ ಐಸ್‌ಕ್ರೀಂ ಮಾರಾಟವೂ ಬಿಸಿಲಿನ ಸುಡುವಿಕೆಯೂ ಹೆಚ್ಚುತ್ತವೆ, ಆದರೆ ಐಸ್‌ಕ್ರೀಂನಿಂದ ಸುಡುವಿಕೆ ಆಗುವುದಿಲ್ಲ. ಒಟ್ಟಿಗೆ ಆಗುವುದು ಕಾರಣವಲ್ಲ.","sw.cstudy":"ಎಚ್ಚರ: ಒಟ್ಟಿಗೆ ಆಗುವುದರಿಂದ ಒಂದು ಇನ್ನೊಂದಕ್ಕೆ ಕಾರಣ ಎಂದು ಸಾಬೀತಾಗುವುದಿಲ್ಲ.","sw.cspan":"ಹೆಚ್ಚಿನವರಲ್ಲಿ ತೋಳಿನ ಹರವು ಎತ್ತರಕ್ಕೆ ಹತ್ತಿರ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಿಂದುಗಳು ರೇಖೆಗೆ ಅಂಟಿಕೊಂಡಿರುತ್ತವೆ.","sw.ccar":"ಕಾರುಗಳ ಮೌಲ್ಯ ವಯಸ್ಸಿನೊಂದಿಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದರೆ ಸರಳ ರೇಖೆ ಶಾಶ್ವತವಾಗಿ ಮುಂದುವರಿಯಲಾರದು: ಮೌಲ್ಯ ಎಂದಿಗೂ 0 ಗಿಂತ ಕೆಳಗೆ ಹೋಗುವುದಿಲ್ಲ.","sw.cjudges":"ಒಬ್ಬ ತೀರ್ಪುಗಾರ ಒಟ್ಟಾರೆ ಹೆಚ್ಚು ಅಂಕ ಕೊಟ್ಟರೂ ಈ ಶ್ರೇಣಿ ವಿಧಾನ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಬಿಂದುಗಳ ಚದುರಿಕೆ\" ಹೆಚ್ಚಿಸಿ, ಬಿಂದುಗಳು ಹರಡುವುದನ್ನು ಮತ್ತು r 0 ಕಡೆಗೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "ex.judges":"⚖️ ಇಬ್ಬರು ತೀರ್ಪುಗಾರರು: ಸ್ಪಿಯರ್‌ಮನ್ ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ",
  "c.v3":"ಶ್ರೇಣಿಗಳು: ಸ್ಪಿಯರ್‌ಮನ್ rₛ, ಸಹಸಂಬಂಧ ಪರೀಕ್ಷೆ","t4.3":"ಎರಡೂ ಚರಗಳಿಗೆ ಶ್ರೇಣಿ ಕೊಡಿ (1 = ದೊಡ್ಡದು), ಪ್ರತಿ ಜೋಡಿಗೆ d = Rx − Ry: Σd² = {d2} ಇಂದ rₛ = 1 − 6Σd² ÷ (n(n² − 1)) = {rs}. 5 % ನಲ್ಲಿ n = {n} ನೊಂದಿಗೆ H₀: ρ = 0 ಪರೀಕ್ಷೆ: ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ {cv}, ಆದ್ದರಿಂದ {dec}.","t5.judges":"ಇಬ್ಬರು ತೀರ್ಪುಗಾರರು ಅದೇ ಸ್ಪರ್ಧಿಗಳಿಗೆ ಅಂಕ ಕೊಡುತ್ತಾರೆ. ಸ್ಪಿಯರ್‌ಮನ್ rₛ ಅವರು ಒಂದೇ ಕ್ರಮದಲ್ಲಿ ಇಟ್ಟರೇ ಎಂದಷ್ಟೇ ಕೇಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಬ್ಬರು ಹೆಚ್ಚು ಉದಾರವಾಗಿ ಅಂಕ ಕೊಟ್ಟರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","judges.what":"⚖️ ತೀರ್ಪುಗಾರ ಬಿ ಅಂಕ ವಿರುದ್ಧ ತೀರ್ಪುಗಾರ ಎ ಅಂಕ","judges.xl":"ತೀರ್ಪುಗಾರ ಎ ಅಂಕ","judges.yl":"ತೀರ್ಪುಗಾರ ಬಿ ಅಂಕ","judges.xu":"","judges.yu":"","sp.cvv":"r ನ ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ (5 %, ದ್ವಿ-ಬಾಲ, n = {n})","sp.rej":"H₀ ತಿರಸ್ಕರಿಸಿ: ಸಹಸಂಬಂಧಕ್ಕೆ ಪುರಾವೆ ಇದೆ","sp.acc":"H₀ ತಿರಸ್ಕರಿಸಬೇಡಿ: ಸಹಸಂಬಂಧಕ್ಕೆ ಪುರಾವೆ ಇಲ್ಲ","sp.more":"ಇನ್ನಷ್ಟು ಜೋಡಿಗಳು","qsp1":"ಫಲಕದಲ್ಲಿ: {n} ಜೋಡಿಗಳಿಗೆ ({what}) ಶ್ರೇಣಿ ಕೊಟ್ಟು ಸ್ಪಿಯರ್‌ಮನ್ ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ ಗುಣಾಂಕ ಲೆಕ್ಕಿಸಿ.","ssp1":"x, y ಗಳಿಗೆ ದೊಡ್ಡದರಿಂದ (1) ಶ್ರೇಣಿ, ನಂತರ d = Rx − Ry","qsp2":"{n} ಶ್ರೇಣಿ ಜೋಡಿಗಳಿಗೆ Σd² = {d}. ಸ್ಪಿಯರ್‌ಮನ್ rₛ ಕಂಡುಹಿಡಿಯಿರಿ.","qsp3":"{n} ಜೋಡಿಗಳ ಮಾದರಿಗೆ r = {r}. 5 % ದ್ವಿ-ಬಾಲ ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ {c}. ಸಹಸಂಬಂಧ ಇದೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಿ.","qsp4":"ಫಲಕದ {n} ಜೋಡಿಗಳು r = {r} ಕೊಡುತ್ತವೆ. 5 % ಮಟ್ಟದಲ್ಲಿ H₀: ρ = 0 ಪರೀಕ್ಷೆಗೆ ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ {c} ಬಳಸಿ.",
  "name":"ಚದುರಿಕೆ ನಕ್ಷೆ, ಹೊಂದಾಣಿಕೆ ರೇಖೆ ಮತ್ತು ಸಹಸಂಬಂಧ",
  "fsub":"ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ ರೇಖೆ: ಶೇಷಗಳ ವರ್ಗಗಳ ಮೊತ್ತ ಕನಿಷ್ಠವಾಗಿರುವ ರೇಖೆ;  ಶೇಷ = ನಿಜವಾದ y − ಅಂದಾಜು ŷ;  r (−1 ರಿಂದ +1) ಬಿಂದುಗಳು ರೇಖೆಗೆ ಎಷ್ಟು ಹತ್ತಿರ ಎಂದು ಅಳೆಯುತ್ತದೆ",
  "idea":"ಜೋಡಿ ದತ್ತಾಂಶವನ್ನು ಬಿಂದುಗಳಾಗಿ ಗುರುತಿಸಿ. ಅವು ಸುಮಾರು ಒಂದು ರೇಖೆಯಲ್ಲಿದ್ದರೆ ŷ = ax + b ರೇಖೆಯನ್ನು ಹೊಂದಿಸಿ ಅಂದಾಜು ಮಾಡಿ. ಸಹಸಂಬಂಧ ಸಂಬಂಧವನ್ನು ತೋರಿಸುತ್ತದೆ — ಒಂದು ಇನ್ನೊಂದಕ್ಕೆ ಕಾರಣ ಎಂದು ಅಲ್ಲ.",
  "p.v":"ನೋಟ","p.m":"ಪ್ರವೃತ್ತಿಯ ಇಳಿಜಾರು","p.b":"ಪ್ರವೃತ್ತಿಯ ಆರಂಭ","p.e":"ಬಿಂದುಗಳ ಚದುರಿಕೆ","p.n":"ಬಿಂದುಗಳ ಸಂಖ್ಯೆ","p.lm":"ನನ್ನ ರೇಖೆ: ಇಳಿಜಾರು","p.lb":"ನನ್ನ ರೇಖೆ: ಅಂತಃಖಂಡ",
  "ex.icecream":"🍦 ಐಸ್‌ಕ್ರೀಂ ಮಾರಾಟ ಮತ್ತು ತಾಪಮಾನ","ex.study":"📚 ಓದಿದ ಗಂಟೆಗಳು ಮತ್ತು ಪರೀಕ್ಷೆ ಅಂಕ","ex.span":"🤸 ತೋಳಿನ ಹರವು ಮತ್ತು ಎತ್ತರ","ex.car":"🚗 ಹಳೆಯ ಕಾರಿನ ವಯಸ್ಸು ಮತ್ತು ಮೌಲ್ಯ",
  "icecream.what":"🍦 ತಾಪಮಾನಕ್ಕೆ ತಕ್ಕಂತೆ ದಿನಕ್ಕೆ ಮಾರಿದ ಐಸ್‌ಕ್ರೀಂ","study.what":"📚 ಓದಿದ ಗಂಟೆಗಳು ಮತ್ತು ಪರೀಕ್ಷೆ ಅಂಕ","span.what":"🤸 ಎತ್ತರ ಮತ್ತು ತೋಳಿನ ಹರವು (ದೈಹಿಕ ಶಿಕ್ಷಣ)","car.what":"🚗 ವಯಸ್ಸಿಗೆ ತಕ್ಕಂತೆ ಕಾರಿನ ಮೌಲ್ಯ (ಸಾವಿರಗಳಲ್ಲಿ)",
  "icecream.xl":"ತಾಪಮಾನ (°C)","icecream.yl":"ಮಾರಿದ ಐಸ್‌ಕ್ರೀಂ","study.xl":"ಓದಿದ ಗಂಟೆಗಳು","study.yl":"ಪರೀಕ್ಷೆ ಅಂಕ","span.xl":"ಎತ್ತರ (cm)","span.yl":"ತೋಳಿನ ಹರವು (cm)","car.xl":"ವಯಸ್ಸು (ವರ್ಷ)","car.yl":"ಮೌಲ್ಯ (ಸಾವಿರ)",
  "icecream.xu":" °C","icecream.yu":" ಐಸ್‌ಕ್ರೀಂ","study.xu":" ಗಂಟೆ","study.yu":" ಅಂಕ","span.xu":" cm","span.yu":" cm","car.xu":" ವರ್ಷ","car.yu":" ಸಾವಿರ",
  "v.n":"ಬಿಂದುಗಳು","v.fit":"ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ ರೇಖೆ","v.r":"ಸಹಸಂಬಂಧ r","v.pred":"{x} ನಲ್ಲಿ ಅಂದಾಜು","v.sse":"Σ ಶೇಷ² (ಅತ್ಯುತ್ತಮ ರೇಖೆ)","v.mine":"ನನ್ನ ರೇಖೆ","v.sse2":"Σ ಶೇಷ² (ನನ್ನ ರೇಖೆ)",
  "r.s":"ಬಲವಾದ","r.m":"ಮಧ್ಯಮ","r.w":"ದುರ್ಬಲ","r.pos":"ಧನಾತ್ಮಕ ಸಂಬಂಧ","r.neg":"ಋಣಾತ್ಮಕ ಸಂಬಂಧ","r.n":"ಸ್ಪಷ್ಟ ರೇಖೀಯ ಸಂಬಂಧ ಇಲ್ಲ",
  "t1":"r = {r}: {str}. ಧನಾತ್ಮಕ: x ಹೆಚ್ಚಾದಂತೆ y ಹೆಚ್ಚುತ್ತದೆ; ಋಣಾತ್ಮಕ: x ಹೆಚ್ಚಾದಂತೆ y ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t2":"ಹೊಂದಾಣಿಕೆ ರೇಖೆ ŷ = {a}x + ({c}). ಇಳಿಜಾರು: x ನಲ್ಲಿ ಪ್ರತಿ 1{xu} ಹೆಚ್ಚಳಕ್ಕೆ y ಸುಮಾರು {a}{yu} ಬದಲಾಗುತ್ತದೆ. ಅಂತಃಖಂಡ {c}: x = 0 ನಲ್ಲಿ ಅಂದಾಜು y (ದತ್ತಾಂಶದ ಹೊರಗೆ ಅರ್ಥವಿಲ್ಲದಿರಬಹುದು).",
  "t3":"x = {xp}{xu} ನಲ್ಲಿ ಅಂದಾಜು: ŷ ≈ {yp}{yu}. ದತ್ತಾಂಶ ವ್ಯಾಪ್ತಿಯ ({x0}–{x1}) ಒಳಗಿನ ಅಂದಾಜು, ತುಂಬಾ ಹೊರಗಿನದಕ್ಕಿಂತ ಸುರಕ್ಷಿತ.",
  "t4.0":"ಅತ್ಯುತ್ತಮ ರೇಖೆ ಶೇಷಗಳ ವರ್ಗಗಳ ಮೊತ್ತವನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಚಿಕ್ಕದಾಗಿಸುತ್ತದೆ: ಇಲ್ಲಿ {sse}.",
  "t4.1":"ನಿಮ್ಮ ರೇಖೆಯ Σ ಶೇಷ² = {sse2}; ಅತ್ಯುತ್ತಮ ರೇಖೆಯದು {sse}. ನಿಮ್ಮ ಸಂಖ್ಯೆ ಅತ್ಯುತ್ತಮದ ಹತ್ತಿರ ಬರುವವರೆಗೆ ರೇಖೆಯನ್ನು ಸರಿಸಿ.",
  "t4.2":"ಶೇಷ ನಕ್ಷೆ: ಬಿಂದುಗಳು 0 ಸುತ್ತ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಚದುರಿದ್ದರೆ ನೇರ ರೇಖೆ ಸೂಕ್ತ. ವಕ್ರ ಮಾದರಿ ಕಂಡರೆ ರೇಖೆ ಸರಿಯಾದ ಮಾದರಿಯಲ್ಲ.",
  "t5.icecream":"ಬಿಸಿ ದಿನಗಳಲ್ಲಿ ಐಸ್‌ಕ್ರೀಂ ಹೆಚ್ಚು ಮಾರಾಟವಾಗುತ್ತದೆ — ಬಿಸಿಲಿನ ಸುಟ್ಟಗಾಯಗಳೂ ಹೆಚ್ಚು. ಎರಡಕ್ಕೂ ಸಹಸಂಬಂಧವಿದೆ, ಆದರೆ ಐಸ್‌ಕ್ರೀಂ ಕಾರಣವಲ್ಲ: ಶಾಖವೇ ಎರಡಕ್ಕೂ ಕಾರಣ.",
  "t5.study":"ಹೆಚ್ಚು ಓದಿನ ಗಂಟೆಗಳೊಂದಿಗೆ ಹೆಚ್ಚು ಅಂಕ ಬರುತ್ತವೆ, ಆದರೆ ನಿದ್ರೆ, ಅಭ್ಯಾಸವೂ ಮುಖ್ಯ. ಕಾರಣ ಸಂಬಂಧವನ್ನು ಪ್ರಯೋಗ ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.",
  "t5.span":"ಹೆಚ್ಚಿನವರಲ್ಲಿ ತೋಳಿನ ಹರವು ಎತ್ತರಕ್ಕೆ ಸುಮಾರು ಸಮ (ಇಳಿಜಾರು ಸುಮಾರು 1): ಬಿಂದುಗಳು ರೇಖೆಗೆ ಅಂಟಿಕೊಂಡಿವೆ, ಆದ್ದರಿಂದ r ಸುಮಾರು 1.",
  "t5.car":"ವಯಸ್ಸಾದಂತೆ ಕಾರುಗಳ ಮೌಲ್ಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ: ಋಣಾತ್ಮಕ ಸಂಬಂಧ. ಕೆಲವು ವರ್ಷ ನೇರ ರೇಖೆ ಸೂಕ್ತ, ಆದರೆ ಮೌಲ್ಯ 0 ಕ್ಕಿಂತ ಕೆಳಗೆ ಹೋಗದು — ರೇಖೆ ನಿಲ್ಲಬೇಕು.",
  "t6":"ಗುಂಪುಗಳು ಮತ್ತು ಹೊರಗಿನ ಬಿಂದುಗಳನ್ನು ನೋಡಿ: ಉಳಿದವುಗಳಿಂದ ದೂರವಿರುವ ಒಂದು ಬಿಂದು ರೇಖೆಯನ್ನು ಎಳೆದು r ಅನ್ನು ತುಂಬಾ ಬದಲಿಸಬಹುದು.",
  "q1":"ಫಲಕದಲ್ಲಿ ({what}): ಹೊಂದಾಣಿಕೆ ರೇಖೆ ŷ = {a}x + ({c}). x = {x} ನಲ್ಲಿ y ಅಂದಾಜು ಮಾಡಿ ಮತ್ತು ಇಳಿಜಾರಿನ ಅರ್ಥ ವಿವರಿಸಿ.",
  "s1":"ಇಳಿಜಾರು {a}: ಪ್ರತಿ ಹೆಚ್ಚುವರಿ 1{xu} ಗೆ ಸುಮಾರು {a}{yu} ಸೇರುತ್ತದೆ",
  "q2":"ಸಸಿಯ ಎತ್ತರಕ್ಕೆ ಹೊಂದಾಣಿಕೆ ರೇಖೆ ŷ = {a}x + {b} (x = ವಾರಗಳು, ŷ = cm). {a} ಮತ್ತು {b} ರ ಅರ್ಥವೇನು? {x}ನೇ ವಾರದ ಎತ್ತರ ಅಂದಾಜು ಮಾಡಿ.",
  "s2a":"ಇಳಿಜಾರು {a}: ಸಸಿ ವಾರಕ್ಕೆ ಸುಮಾರು {a} cm ಬೆಳೆಯುತ್ತದೆ; ಅಂತಃಖಂಡ {b}: 0ನೇ ವಾರದಲ್ಲಿ ಸುಮಾರು {b} cm","a2":"ಸುಮಾರು {y} cm",
  "q3":"ಒಂದು ಮಾದರಿ ŷ = {a}x + {b}. x = {x} ನಲ್ಲಿ ನಿಜವಾದ ಮೌಲ್ಯ {y}. ಶೇಷ ಕಂಡುಹಿಡಿಯಿರಿ.","s3":"ಶೇಷ = ನಿಜ − ಅಂದಾಜು = {y} − {p} = {d}",
  "a3a":"ಶೇಷ = {d} (ಬಿಂದು ರೇಖೆಯ ಮೇಲೆ)","a3b":"ಶೇಷ = {d} (ಬಿಂದು ರೇಖೆಯ ಕೆಳಗೆ)",
  "q4":"ಯಾವ ಸಹಸಂಬಂಧ ಅತ್ಯಂತ ಬಲವಾದದ್ದು: r = {a}, r = {b} ಅಥವಾ r = {c}?","s4a":"ಬಲ r ನ ಗಾತ್ರವನ್ನು ಅವಲಂಬಿಸಿದೆ, ಚಿಹ್ನೆಯನ್ನಲ್ಲ: |r| ಹೋಲಿಸಿ","a4":"r = {r}",
  "q5.icecream":"ಬೇಸಿಗೆಯಲ್ಲಿ ಐಸ್‌ಕ್ರೀಂ ಮಾರಾಟ ಮತ್ತು ನೀರಿನಲ್ಲಿ ಮುಳುಗುವ ಘಟನೆಗಳು ಎರಡೂ ಹೆಚ್ಚುತ್ತವೆ. ಐಸ್‌ಕ್ರೀಂ ಮುಳುಗುವಿಕೆಗೆ ಕಾರಣವೇ?","s5.icecream":"ಬಿಸಿಲಿನಲ್ಲಿ ಎರಡೂ ಹೆಚ್ಚುತ್ತವೆ: ಹೆಚ್ಚು ಜನ ಐಸ್‌ಕ್ರೀಂ ತಿನ್ನುತ್ತಾರೆ, ಹೆಚ್ಚು ಜನ ಈಜುತ್ತಾರೆ","a5.icecream":"ಇಲ್ಲ: ಬಿಸಿ ಹವಾಮಾನ ಎರಡಕ್ಕೂ ಗುಪ್ತ ಕಾರಣ",
  "q5.fire":"ದೊಡ್ಡ ಬೆಂಕಿಯ ಬಳಿ ಹೆಚ್ಚು ಅಗ್ನಿಶಾಮಕ ವಾಹನಗಳಿರುತ್ತವೆ. ವಾಹನಗಳು ಬೆಂಕಿಯನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತವೆಯೇ?","s5.fire":"ದೊಡ್ಡ ಬೆಂಕಿಗೆ ಹೆಚ್ಚು ವಾಹನಗಳು ಬೇಕು: ಬೆಂಕಿಯ ಗಾತ್ರವೇ ಎರಡನ್ನೂ ನಿರ್ಧರಿಸುತ್ತದೆ","a5.fire":"ಇಲ್ಲ: ಬೆಂಕಿಯ ಗಾತ್ರ ಎರಡಕ್ಕೂ ಕಾರಣ",
  "q5.shoe":"ಶಾಲಾ ಮಕ್ಕಳಲ್ಲಿ ದೊಡ್ಡ ಪಾದರಕ್ಷೆ ಗಾತ್ರದೊಂದಿಗೆ ಉತ್ತಮ ಓದು ಕಾಣುತ್ತದೆ. ದೊಡ್ಡ ಪಾದಗಳು ಓದಲು ಸಹಾಯ ಮಾಡುತ್ತವೆಯೇ?","s5.shoe":"ದೊಡ್ಡ ಮಕ್ಕಳ ಪಾದಗಳು ದೊಡ್ಡವು, ಅವರು ಹೆಚ್ಚು ಕಾಲದಿಂದ ಓದುತ್ತಿದ್ದಾರೆ","a5.shoe":"ಇಲ್ಲ: ವಯಸ್ಸೇ ಎರಡಕ್ಕೂ ಕಾರಣ",
  "s5b":"ಸಹಸಂಬಂಧ ಒಂದೇ ಕಾರಣವನ್ನು ತೋರಿಸದು; ಗುಪ್ತ ಮೂರನೇ ಚರವನ್ನು ಹುಡುಕಿ",
  "q6":"ಒಂದು ಹೊಂದಾಣಿಕೆ ರೇಖೆ ({x1}, {y1}) ಮತ್ತು ({x2}, {y2}) ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ. ಅದರ ಸಮೀಕರಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.v0":"ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ ರೇಖೆ","c.v1":"ನನ್ನ ಹೊಂದಾಣಿಕೆ ರೇಖೆ","c.v2":"ಶೇಷ ನಕ್ಷೆ","c.resid":"ಶೇಷ = y − ŷ","c.zero":"ಶೇಷ 0","c.mine":"ನನ್ನ ರೇಖೆ","c.sse":"Σ ಶೇಷ² ಅತ್ಯುತ್ತಮ","c.sse2":"Σ ಶೇಷ² ನನ್ನದು",
  "t7x":"ಬಹಿರ್ವೇಶನದ ಎಚ್ಚರ: ರೇಖೆ ದತ್ತಾಂಶದ x ವ್ಯಾಪ್ತಿಯನ್ನು ಮಾತ್ರ ವಿವರಿಸುತ್ತದೆ. ಅದರಿಂದ ತುಂಬಾ ಹೊರಗೆ ಊಹಿಸುವುದು (40 °C ದಿನ, 20 ಗಂಟೆ ಓದು) ತುಂಬಾ ತಪ್ಪಾಗಬಹುದು.",
  "t8x":"ಕನಿಷ್ಠ ವರ್ಗ ರೇಖೆ: ಇಳಿಜಾರು b = r × s_y ÷ s_x, ಅದು (x̄, ȳ) ಮೂಲಕ ಹೋಗುತ್ತದೆ. y ಬದಲಾವಣೆಯಲ್ಲಿ ರೇಖೆ ವಿವರಿಸುವ ಪಾಲು r²; ಶೇಷಗಳಲ್ಲಿ (y − ŷ) ಮಾದರಿ ಕಾಣಬಾರದು.",
  "q7x":"ಒಂದು ದತ್ತಾಂಶದಲ್ಲಿ r = {r}, s_x = {sx}, s_y = {sy}, x̄ = {mx}, ȳ = {my}. ಕನಿಷ್ಠ ವರ್ಗ ರೇಖೆ ಮತ್ತು r² ಕಂಡುಹಿಡಿ."
 }
},
kw:{
  en:{vrank:["spearman", "rank correlation", "critical value", "test for correlation", "test the correlation"],law:["spearman","rank correlation","scatter plot","scatter graph","scatter diagram","line of best fit","line of fit","best-fit line","trend line","correlation","correlated","residual","causation","bivariate"],
    ex:{judges:["two judges", "judges", "spearman", "contestants"],icecream:["ice cream","sunburn"],study:["hours studied","study hours","hours of study"],span:["arm span"],car:["used car","car age","car value"]},
    vfit:["best fit","line of fit","correlation coefficient"],vmine:["my own line","my line","draw a line","informal"],vres:["residual plot","residuals"],
    mw:["slope"],bw:["intercept","start"],ew:["scatter of"],countw:["contestants","days","students","points","cars"],param:{e:["scatter"]}},
  es:{vrank:["spearman", "rangos", "valor crítico"],law:["spearman","correlación de rangos","diagrama de dispersión","recta de mejor ajuste","recta de ajuste","línea de tendencia","correlación","residuo","causalidad"],
    ex:{judges:["dos jueces", "jueces", "concursantes"],icecream:["helado","helados"],study:["horas de estudio"],span:["envergadura"],car:["auto usado","coche usado","edad del auto"]},
    vfit:["mejor ajuste"],vmine:["mi propia recta","mi recta"],vres:["gráfico de residuos","residuos"],mw:["pendiente"],bw:["ordenada"],ew:[],countw:["concursantes","días","estudiantes","puntos"],param:{e:["dispersión"]}},
  hi:{vrank:["स्पीयरमैन", "कोटि सहसंबंध", "क्रांतिक मान"],law:["स्पीयरमैन","कोटि सहसंबंध","प्रकीर्ण आलेख","अन्वायोजन रेखा","सहसंबंध","अवशेष","कारण-संबंध"],
    ex:{judges:["दो निर्णायक", "निर्णायक", "प्रतियोगियों"],icecream:["आइसक्रीम"],study:["पढ़ाई के घंटे"],span:["भुजाओं का फैलाव","भुजा फैलाव"],car:["पुरानी कार","कार की आयु"]},
    vfit:["सर्वोत्तम"],vmine:["मेरी रेखा"],vres:["अवशेष आलेख"],mw:["प्रवणता"],bw:["अंतःखंड"],ew:[],countw:["प्रतियोगियों","दिन","विद्यार्थी","बिंदु"],param:{e:["बिखराव"]}},
  te:{vrank:["స్పియర్‌మాన్", "కోటి సహసంబంధ", "సంధి విలువ"],law:["స్పియర్‌మాన్","కోటి సహసంబంధ","విక్షేప చిత్రం","సరిపోలిక రేఖ","సహసంబంధం","అవశేష","కార్యకారణ"],
    ex:{judges:["ఇద్దరు న్యాయనిర్ణేతలు", "న్యాయనిర్ణేత", "పోటీదారు"],icecream:["ఐస్‌క్రీమ్"],study:["చదివిన గంటలు"],span:["చేతుల బారు"],car:["పాత కారు","కారు వయసు"]},
    vfit:["ఉత్తమ"],vmine:["నా రేఖ"],vres:["అవశేష చిత్రం"],mw:["వాలు"],bw:["అంతర్ఖండం"],ew:[],countw:["పోటీదారులకు","పోటీదారులు","రోజులు","విద్యార్థులు","బిందువులు"],param:{e:["చెదురు"]}},
  ta:{vrank:["ஸ்பியர்மேன்", "தர ஒட்டுறவு", "மாறுநிலை மதிப்பு"],law:["ஸ்பியர்மேன்","தர ஒட்டுறவு","சிதறல் வரைபடம்","பொருத்தக் கோடு","ஒட்டுறவு","எச்சம்","காரண உறவு"],
    ex:{judges:["இரண்டு நடுவர்கள்", "நடுவர்", "போட்டியாளர்"],icecream:["பனிக்கூழ்","ஐஸ்கிரீம்"],study:["படித்த மணிநேர"],span:["கை நீட்டம்"],car:["பழைய கார்","கார் வயது"]},
    vfit:["சிறந்த பொருத்த"],vmine:["என் கோடு"],vres:["எச்ச வரைபடம்"],mw:["சாய்வு"],bw:["வெட்டுத்துண்டு"],ew:[],countw:["போட்டியாளர்களுக்கு","போட்டியாளர்கள்","நாட்கள்","மாணவர்கள்","புள்ளிகள்"],param:{e:["சிதறல்"]}},
  kn:{vrank:["ಸ್ಪಿಯರ್‌ಮನ್", "ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ", "ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ"],law:["ಸ್ಪಿಯರ್‌ಮನ್","ಶ್ರೇಣಿ ಸಹಸಂಬಂಧ","ಚದುರಿಕೆ ನಕ್ಷೆ","ಹೊಂದಾಣಿಕೆ ರೇಖೆ","ಸಹಸಂಬಂಧ","ಶೇಷ ನಕ್ಷೆ","ಕಾರಣ ಸಂಬಂಧ"],
    ex:{judges:["ಇಬ್ಬರು ತೀರ್ಪುಗಾರರು", "ತೀರ್ಪುಗಾರ", "ಸ್ಪರ್ಧಿ"],icecream:["ಐಸ್‌ಕ್ರೀಂ"],study:["ಓದಿದ ಗಂಟೆ"],span:["ತೋಳಿನ ಹರವು"],car:["ಹಳೆಯ ಕಾರು","ಕಾರಿನ ವಯಸ್ಸು"]},
    vfit:["ಅತ್ಯುತ್ತಮ"],vmine:["ನನ್ನ ರೇಖೆ"],vres:["ಶೇಷ ನಕ್ಷೆ"],mw:["ಇಳಿಜಾರು"],bw:["ಅಂತಃಖಂಡ"],ew:[],countw:["ಸ್ಪರ್ಧಿಗಳಿಗೆ","ಸ್ಪರ್ಧಿಗಳು","ದಿನಗಳು","ವಿದ್ಯಾರ್ಥಿಗಳು","ಬಿಂದುಗಳು"],param:{e:["ಚದುರಿಕೆ"]}}
}
});
})(window.TB);
