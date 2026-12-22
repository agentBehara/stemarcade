// Personal Finance: Budgets, Payslips, Contracts, Best Buys and Savings — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
// Money has no currency symbol. Tax, national insurance and pension rates are fictional, neutral practice rates. No real company names.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='personalfinance', tx=TB.tr(ID);
const M=['📋 I − E = S','🧾 G − D = N','📱 A ⇄ B','🛒 P ÷ Q','🏦 SI ⇄ CI'], md=v=>Math.max(0,M.indexOf(v));
const NI=8, PEN=5, HRS=160;               // fictional practice rates: national insurance 8 % above the allowance, pension 5 % of gross, 160 h in a month
const F2=v=>fmt(v,2);
TB.topic({
id:ID, subj:'math', ord:179, short:"N = G − D · S = I − E",
hint:[],
route:[{kw:'pfw',s:22}],
formula:'N = G − D  ·  S = I − E  ·  u = P ÷ Q × 100',
params:{ a:{l:'p.a',u:'',min:0,max:5000,step:5}, b:{l:'p.b',u:'',min:0,max:5000,step:5}, c:{l:'p.c',u:'',min:0,max:2000,step:1}, d:{l:'p.d',u:'',min:0,max:2000,step:1},
  r:{l:'p.r',u:'%',min:0,max:40,step:0.5}, n:{l:'p.n',u:'',min:1,max:36,step:1}, m:{l:'p.m',choice:M} },
examples:[
  {id:'pocket',set:{a:400,b:150,c:130,d:600,r:5,n:6,m:M[0]},ic:'🚲'},
  {id:'cafe',set:{a:1800,b:0,c:1000,d:0,r:20,n:10,m:M[1]},ic:'☕'},
  {id:'phone',set:{a:0,b:400,c:45,d:12,r:0,n:24,m:M[2]},ic:'📱'},
  {id:'juice',set:{a:45,b:120,c:500,d:1500,r:0,n:1,m:M[3]},ic:'🧃',unit:'mL'},
  {id:'grow',set:{a:1000,b:0,c:0,d:0,r:5,n:3,m:M[4]},ic:'🏦'}
],
calc(p){ const k=md(p.m), a=p.a, b=p.b, c=p.c, d=p.d, rt=p.r, n=Math.round(p.n), r={k,a,b,c,d,rt,n};
  // budget
  r.out=b+c; r.S=a-b-c; r.mon=r.S>0?Math.ceil(d/r.S-1e-9):Infinity; r.after=r.S*n;
  // payslip
  r.hr=a/HRS; r.ot=n*1.5*r.hr; r.G=a+r.ot; r.tx=Math.max(0,r.G-c); r.T=r.tx*rt/100; r.NI=r.tx*NI/100; r.P=r.G*PEN/100; r.D=r.T+r.NI+r.P; r.N=r.G-r.D;
  // contracts: plan A = a + c × n, plan B = b + d × n
  r.TA=a+c*n; r.TB=b+d*n; r.be=Math.abs(c-d)>1e-9?(b-a)/(c-d):NaN; r.beOk=isFinite(r.be)&&r.be>0;
  // best buy: price per 100 units
  r.u1=c>0?a/c*100:Infinity; r.u2=d>0?b/d*100:Infinity; r.win=!isFinite(r.u1)&&!isFinite(r.u2)?0:Math.abs(r.u1-r.u2)<1e-9?0:r.u1<r.u2?1:2;
  // savings
  r.SI=a*rt*n/100; r.A=a*Math.pow(1+rt/100,n); r.CI=r.A-a; r.gap=r.CI-r.SI; r.dbl=rt>0?Math.ceil(Math.log(2)/Math.log(1+rt/100)-1e-9):Infinity;
  return r; },
unit(ex){ return ex.unit||'g'; },
vals(p,r,ex){ const k=r.k, u=this.unit(ex);
  if(k===0) return [[tx('v.inc'),fmt(r.a)],[tx('v.out'),fmt(r.b)+' + '+fmt(r.c)+' = '+fmt(r.out)],[tx('v.save'),fmt(r.S)],[tx('v.goal'),fmt(r.d)],[tx('v.mgoal'),isFinite(r.mon)?String(r.mon):tx('v.never')],[tx('v.after',{n:r.n}),fmt(Math.max(0,r.after))]];
  if(k===1) return [[tx('v.basic'),F2(r.a)],[tx('v.ot',{n:r.n}),F2(r.ot)],[tx('v.gross'),F2(r.G)],[tx('v.allow'),F2(r.c)],[tx('v.tax',{r:fmt(r.rt)}),F2(r.T)],[tx('v.ni'),F2(r.NI)],[tx('v.pen'),F2(r.P)],[tx('v.net'),F2(r.N)]];
  if(k===2) return [['A = a + c × n',fmt(r.a)+' + '+fmt(r.c)+' × '+r.n+' = '+fmt(r.TA)],['B = b + d × n',fmt(r.b)+' + '+fmt(r.d)+' × '+r.n+' = '+fmt(r.TB)],[tx('v.cheap',{n:r.n}),r.TA===r.TB?tx('c.same'):r.TA<r.TB?'A':'B'],[tx('v.even'),r.beOk?fmt(r.be,1):tx('v.never')]];
  if(k===3) return [[tx('v.u1',{u}),isFinite(r.u1)?F2(r.u1):'—'],[tx('v.u2',{u}),isFinite(r.u2)?F2(r.u2):'—'],[tx('v.best'),r.win===0?tx('c.same'):tx('c.pack'+r.win)]];
  return [[tx('v.si'),F2(r.SI)],[tx('v.ci'),F2(r.CI)],[tx('v.gap'),F2(r.gap)],[tx('v.dbl'),isFinite(r.dbl)?String(r.dbl):'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], k=r.k, f=fmt, u=this.unit(ex), N=v=>+String(fmt(v,2)).replace(/,/g,''), Q=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(q,v)=>tx('sw.'+q,v);
  const note=' '+S('note'), pl=x=>x===1?'1':'N';
  if(k===0){ const v={a:f(r.a),b:f(r.b),c:f(r.c),d:f(r.d),S:f(r.S),mon:r.mon};
    out.push(S('bIntro',v)+note);
    out.push(S('bIdea'));
    out.push(S('bSave',v)+(r.S<0?' '+S('bNeg'):''));
    out.push(r.S>0?S('bMonths'+pl(r.mon),v):S('bNever'));
    out.push(S('bTry')); }
  else if(k===1){ const v={a:f(r.a),n:r.n,c:f(r.c),hr:fmt(r.hr,2),ot:fmt(r.ot,2),G:fmt(r.G,2),T:fmt(r.T,2),NI:fmt(r.NI,2),P:fmt(r.P,2),D:fmt(r.D,2),Nn:fmt(r.N,2),
      e1:Q(N(r.a)/160,r.hr),e2:Q(r.n*1.5*N(r.hr),r.ot),e3:Q(N(r.a)+N(r.ot),r.G),e4:Q(N(r.G)-N(r.D),r.N)};
    out.push(S('pIntro'+pl(r.n),v)+note);
    out.push(S('pIdea'));
    out.push(S('pGross',v));
    out.push(S('pNet',v));
    out.push(S('pTry')); }
  else if(k===2){ const v={a:f(r.a),b:f(r.b),c:f(r.c),d:f(r.d),n:r.n,TA:f(r.TA),TB:f(r.TB),x:f(Math.abs(r.TA-r.TB)),be:fmt(r.be,1)};
    out.push(S('cIntro'+pl(r.n),v)+note);
    out.push(S('cIdea'));
    out.push(S('cTot',v));
    out.push((r.TA===r.TB?S('cSame'):S(r.TA<r.TB?'cCheapA':'cCheapB',v))+' '+(r.beOk?S('cMeet',v):S('cNever')));
    out.push(S('cTry')); }
  else if(k===3){ const v={a:f(r.a),b:f(r.b),c:f(r.c),d:f(r.d),u,u1:fmt(r.u1,2),u2:fmt(r.u2,2),w:r.win};
    out.push(S('uIntro',v)+note);
    out.push(S('uIdea',v));
    out.push((isFinite(r.u1)?S('u1',v):S('u1zero',v))+' '+(isFinite(r.u2)?S('u2',v):S('u2zero',v)));
    out.push(r.win===0?S('uSame'):S('uWin',v));
    out.push(S('uTry')); }
  else { const v={a:f(r.a),rt:f(r.rt),n:r.n,e:Q(N(r.a)*N(r.rt)/100*r.n,r.SI),SI:fmt(r.SI,2),CI:fmt(r.CI,2),gap:fmt(r.gap,2),dbl:r.dbl};
    out.push(S('iIntro'+pl(r.n),v)+note);
    out.push(S('iIdea'));
    out.push(S('iCalc',v));
    out.push(isFinite(r.dbl)?S('iDbl',v):S('iNo'));
    out.push(S('iTry')); }
  return out; },
talk(p,r,ex){ const k=r.k, u=this.unit(ex), w=r.TA===r.TB?'—':r.TA<r.TB?'A':'B';
  const o={a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),o:fmt(r.out),s:fmt(Math.abs(r.S)),g:isFinite(r.mon)?r.mon:'—',n:r.n,r:fmt(r.rt),G:F2(r.G),ot:F2(r.ot),D:F2(r.D),T:F2(r.T),NI:F2(r.NI),P:F2(r.P),N:F2(r.N),
    A:fmt(r.TA),B:fmt(r.TB),w,gp:fmt(Math.abs(r.TA-r.TB)),be:r.beOk?fmt(r.be,1):'—',u,u1:F2(r.u1),u2:F2(r.u2),W:r.win?tx('c.pack'+r.win):tx('c.same'),SI:F2(r.SI),CI:F2(r.CI),x:F2(r.gap),y:isFinite(r.dbl)?r.dbl:'—'};
  const t1=k===0&&r.S<=0?'t1.0x':k===2&&r.TA===r.TB?'t1.2s':'t1.'+k, t2=k===2&&!r.beOk?'t2.2n':'t2.'+k;
  return [tx(t1,o),tx(t2,o),tx('t3.'+k,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, u=this.unit(ex);
  label(c,(ex.ic||'')+' '+tx('m'+k),24,30,THEME.gold,19,'left');
  const txt=(s,x,y,col,size,al,mw)=>{ c.font='800 '+(size||15)+'px '+CF; c.fillStyle=col||THEME.ink; c.textAlign=al||'left'; c.textBaseline='middle'; c.fillText(s,x,y,mw||400); };
  if(k===0){ // budget: stacked bar + savings jar filling month by month
    const top=Math.max(r.a,r.out,1), S=300/top, bx=90, bw=120, by=480;
    const seg=(v,y0,col)=>{ const h=Math.max(0,v)*S; c.fillStyle=col; c.fillRect(bx,y0-h,bw,h); return y0-h; };
    let y=seg(r.b,by,THEME.force); const yb=(by+y)/2; let y2=seg(r.c,y,THEME.fric); const yc=(y+y2)/2;
    if(r.S>0){ const y3=seg(r.S,y2,THEME.good); label(c,tx('c.save')+' '+fmt(r.S),bx+bw+14,(y2+y3)/2,THEME.good,14,'left'); }
    if(r.b>0) label(c,tx('c.bills')+' '+fmt(r.b),bx+bw+14,yb,THEME.force,14,'left'); if(r.c>0) label(c,tx('c.spend')+' '+fmt(r.c),bx+bw+14,yc+(Math.abs(yc-yb)<26?22:0),THEME.fric,14,'left');
    const yi=by-r.a*S; c.strokeStyle=THEME.ink; c.lineWidth=2; c.setLineDash([8,6]); c.beginPath(); c.moveTo(bx-20,yi); c.lineTo(bx+bw+20,yi); c.stroke(); c.setLineDash([]);
    label(c,tx('c.inc')+' '+fmt(r.a),bx+bw/2,Math.max(70,yi-18),THEME.ink,14);
    if(r.S<=0){ c.fillStyle='rgba(255,60,90,'+(0.35+0.25*Math.sin(t*5))+')'; c.fillRect(bx,by-r.out*S,bw,(r.out-r.a)*S); label(c,'⚠ '+tx('c.over'),bx+bw/2,by+30,THEME.force,15); }
    // the jar
    const jx=470, jw=170, jy0=250, jy1=480; const months=isFinite(r.mon)?r.mon:0, km=fin?months:Math.floor((t*1.3)%(months+2)), mk=Math.min(km,months);
    const fill=r.d>0&&r.S>0?clamp(r.S*mk/r.d,0,1):0;
    c.fillStyle='rgba(61,220,151,0.75)'; c.fillRect(jx+6,jy1-(jy1-jy0-10)*fill,jw-12,(jy1-jy0-10)*fill);
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(jx,jy0); c.lineTo(jx,jy1); c.lineTo(jx+jw,jy1); c.lineTo(jx+jw,jy0); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(jx-10,jy0+10); c.lineTo(jx+jw+10,jy0+10); c.stroke(); c.setLineDash([]);
    label(c,'🎯 '+tx('c.goal')+' '+fmt(r.d),jx+jw/2,jy0-18,THEME.gold,15);
    if(!fin&&r.S>0&&mk<months){ const f=(t*1.3)%1; c.fillStyle='#ffc94d'; c.beginPath(); c.arc(jx+jw/2,jy0+22+f*(jy1-jy0-40)*(1-fill),12,0,7); c.fill(); }
    label(c,tx('c.month',{k:mk}),jx+jw/2,jy1+28,THEME.ink,15); label(c,fmt(Math.min(r.d,Math.max(0,r.S)*mk)),jx+jw/2,jy1-30,THEME.ink,16);
    readout(c,['S = I − E',fmt(r.a)+' − '+fmt(r.b)+' − '+fmt(r.c)+' = '+fmt(r.S),r.S>0?fmt(r.d)+' ÷ '+fmt(r.S)+' → '+r.mon:'S ≤ 0'],W-330,60); }
  else if(k===1){ // payslip card + waterfall
    c.fillStyle=THEME.panel; rr(c,30,64,420,446,14); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
    const rows=[[tx('v.basic'),r.a,THEME.ink],[tx('v.ot',{n:r.n}),r.ot,THEME.ink],[tx('v.gross'),r.G,THEME.vel],[tx('v.tax',{r:fmt(r.rt)}),-r.T,THEME.force],[tx('v.ni'),-r.NI,THEME.fric],[tx('v.pen'),-r.P,THEME.gold],[tx('v.net'),r.N,THEME.good]];
    const shown=fin?rows.length:Math.min(rows.length,1+Math.floor((t%9)/1.1));
    rows.slice(0,shown).forEach(([s,v,col],i)=>{ const y=100+i*56; txt(s,48,y,col,15,'left',270); txt(F2(v),432,y,col,17,'right',140); if(i===1||i===5){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(48,y+28); c.lineTo(432,y+28); c.stroke(); } });
    const x0=480, base=480, sc=290/Math.max(r.G,1), bw=70; let lvl=r.G;
    const bars=[[r.G,0,THEME.vel,'c.gross'],[r.T,1,THEME.force,'c.tax'],[r.NI,1,THEME.fric,'c.ni'],[r.P,1,THEME.gold,'c.pen'],[r.N,2,THEME.good,'c.net']];
    const nb=fin?5:Math.min(5,1+Math.floor((t%9)/1.4));
    bars.slice(0,nb).forEach(([v,kind,col,key],i)=>{ const x=x0+i*(bw+14); let yTop,h;
      if(kind===0){ h=v*sc; yTop=base-h; } else if(kind===1){ yTop=base-lvl*sc; h=v*sc; lvl-=v; } else { h=v*sc; yTop=base-h; }
      c.fillStyle=col; c.fillRect(x,yTop,bw,Math.max(1,h)); txt(F2(v),x+bw/2,Math.max(150,yTop-14),col,13,'center',bw+10); txt(tx(key),x+bw/2,base+18,THEME.ink,13,'center',bw+10); });
    readout(c,['N = G − D',F2(r.G)+' − '+F2(r.D)+' = '+F2(r.N)],W-330,60); }
  else if(k===2){ // contracts: cumulative cost lines
    const x0=80, x1=590, y0=110, y1=460, n=r.n, top=Math.max(r.TA,r.TB,r.a,r.b,1)*1.1, PX=m=>x0+m/n*(x1-x0), PY=v=>y1-v/top*(y1-y0);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y0-10); c.lineTo(x0,y1); c.lineTo(x1+10,y1); c.stroke();
    for(let m=0;m<=n;m+=Math.max(1,Math.ceil(n/12))){ txt(String(m),PX(m),y1+16,THEME.muted,12,'center',30); }
    txt(tx('c.months'),(x0+x1)/2,y1+40,THEME.muted,14,'center',300);
    const line=(A0,mm,col)=>{ c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.moveTo(PX(0),PY(A0)); c.lineTo(PX(n),PY(A0+mm*n)); c.stroke(); };
    line(r.a,r.c,THEME.vel); line(r.b,r.d,THEME.fric);
    if(r.beOk&&r.be<=n){ const y=PY(r.a+r.c*r.be); c.fillStyle=THEME.gold; c.beginPath(); c.arc(PX(r.be),y,9,0,7); c.fill(); label(c,tx('c.even')+' · '+fmt(r.be,1),PX(r.be),y-26,THEME.gold,14); }
    const mt=fin?n:Math.min(n,(t*3)%(n+3)), ya=PY(r.a+r.c*mt), yb=PY(r.b+r.d*mt);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(PX(mt),ya,7,0,7); c.fill(); c.fillStyle=THEME.fric; c.beginPath(); c.arc(PX(mt),yb,7,0,7); c.fill();
    label(c,'A '+fmt(r.a+r.c*Math.round(mt)),clamp(PX(mt)+50,120,560),ya-(ya<=yb?16:-16),THEME.vel,14); label(c,'B '+fmt(r.b+r.d*Math.round(mt)),clamp(PX(mt)+50,120,560),yb+(ya<=yb?16:-16),THEME.fric,14);
    // plan cards
    [['A',r.a,r.c,THEME.vel],['B',r.b,r.d,THEME.fric]].forEach(([s,u0,mm,col],i)=>{ const y=280+i*110; c.fillStyle=THEME.panel; rr(c,640,y,290,92,12); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.stroke();
      txt('📱 '+tx('c.plan'+s),656,y+22,col,17,'left',260); txt(tx('c.upfront')+': '+fmt(u0),656,y+50,THEME.ink,14,'left',260); txt(tx('c.monthly')+': '+fmt(mm),656,y+74,THEME.ink,14,'left',260); });
    readout(c,['A = '+fmt(r.a)+' + '+fmt(r.c)+' × '+n+' = '+fmt(r.TA),'B = '+fmt(r.b)+' + '+fmt(r.d)+' × '+n+' = '+fmt(r.TB)],W-330,60); }
  else if(k===3){ // best buy: two packs sized by quantity
    const qm=Math.max(r.c,r.d,1);
    [[r.a,r.c,r.u1,1,'#ff8a65',190],[r.b,r.d,r.u2,2,'#7986cb',430]].forEach(([pr,q,uu,i,col,cx])=>{ const s=50+150*Math.sqrt(q/qm), y1=470, y0=y1-s*1.3, bob=fin?0:Math.sin(t*2+i)*4;
      c.fillStyle=col; rr(c,cx-s/2,y0+bob,s,s*1.3,10); c.fill(); c.fillStyle='rgba(255,255,255,0.85)'; c.fillRect(cx-s/2+8,y0+bob+s*0.35,s-16,s*0.4);
      c.font='800 '+Math.round(clamp(s*0.18,13,24))+'px '+CF; c.fillStyle='#263238'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(q)+' '+u,cx,y0+bob+s*0.55,s-20);
      // the "per 100" slice blinks
      if(q>0){ const fr=clamp(100/q,0,1), hh=s*1.3*fr; c.fillStyle='rgba(255,201,77,'+(fin?0.6:0.35+0.3*Math.sin(t*4))+')'; c.fillRect(cx-s/2,y1+bob-hh,s,hh); }
      label(c,'🏷 '+fmt(pr),cx,y0-22,THEME.ink,17); label(c,tx('c.pack'+i),cx,y1+22,THEME.ink,14);
      label(c,(isFinite(uu)?F2(uu):'—')+' '+tx('c.per',{u}),cx,y1+50,r.win===i?THEME.good:THEME.muted,14);
      if(r.win===i){ c.strokeStyle=THEME.good; c.lineWidth=fin?5:4+2*Math.sin(t*5); c.strokeRect(cx-s/2-10,y0-6,s+20,s*1.3+12); label(c,'✔ '+tx('c.better'),cx,y0-56,THEME.good,16); } });
    readout(c,['u = P ÷ Q × 100','u₁ = '+fmt(r.a)+' ÷ '+fmt(r.c)+' × 100 = '+(isFinite(r.u1)?F2(r.u1):'—'),'u₂ = '+fmt(r.b)+' ÷ '+fmt(r.d)+' × 100 = '+(isFinite(r.u2)?F2(r.u2):'—')],W-330,60); }
  else { // savings: simple vs compound bars by year
    const n=r.n, step=Math.max(1,Math.ceil(n/12)), yrs=[]; for(let y=step;y<=n;y+=step) yrs.push(y); if(yrs[yrs.length-1]!==n) yrs.push(n);
    const x0=70, x1=600, base=470, top=Math.max(r.CI,r.SI,1), sc=300/top, gw=(x1-x0)/yrs.length, bw=Math.min(28,gw*0.38);
    const shown=fin?yrs.length:Math.min(yrs.length,Math.floor((t*2)%(yrs.length+2)));
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,base); c.lineTo(x1,base); c.stroke(); label(c,'P = '+fmt(r.a),x0+60,110,THEME.ink,14);
    yrs.forEach((y,i)=>{ const gx=x0+gw*i+gw/2; txt(String(y),gx,base+16,THEME.muted,12,'center',gw); if(i>=shown) return;   // bars = interest earned so far
      const si=r.a*r.rt*y/100, ci=r.a*Math.pow(1+r.rt/100,y)-r.a; c.fillStyle=THEME.vel; c.fillRect(gx-bw-2,base-si*sc,bw,si*sc); c.fillStyle=THEME.good; c.fillRect(gx+2,base-ci*sc,bw,ci*sc); });
    txt(tx('c.year'),(x0+x1)/2,base+40,THEME.muted,14,'center',300);
    label(c,'■ SI',660,300,THEME.vel,16,'left'); label(c,'■ CI',660,334,THEME.good,16,'left'); label(c,'CI − SI = '+F2(r.gap),660,380,THEME.gold,16,'left');
    readout(c,['SI = P × r × n ÷ 100 = '+F2(r.SI),'CI = P(1 + r/100)ⁿ − P = '+F2(r.CI)],W-360,60); }
  c.restore(); },
problems(p,r,ex){ const k=r.k, u=this.unit(ex); let cur;
  if(k===0) cur={from:true,q:tx('q1.0',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d)}),steps:[`S = ${fmt(r.a)} − ${fmt(r.b)} − ${fmt(r.c)} = ${fmt(r.S)}`,r.S>0?`${fmt(r.d)} ÷ ${fmt(r.S)} = ${fmt(r.d/r.S,2)} → ${r.mon}`:tx('s.neg')],ans:r.S>0?tx('a.months',{n:r.mon}):tx('a.never')};
  else if(k===1) cur={from:true,q:tx('q1.1',{a:fmt(r.a),n:r.n,c:fmt(r.c),r:fmt(r.rt)}),steps:[`${tx('c.gross')} = ${fmt(r.a)} + ${r.n} × 1.5 × ${fmt(r.a)} ÷ ${HRS} = ${F2(r.G)}`,`${tx('c.tax')} = ${fmt(r.rt)}% × ${F2(r.tx)} = ${F2(r.T)};  ${tx('c.ni')} = 8% × ${F2(r.tx)} = ${F2(r.NI)};  ${tx('c.pen')} = 5% × ${F2(r.G)} = ${F2(r.P)}`,`${F2(r.G)} − ${F2(r.D)} = ${F2(r.N)}`],ans:tx('a.net',{v:F2(r.N)})};
  else if(k===2) cur={from:true,q:tx('q1.2',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),n:r.n}),steps:[`A = ${fmt(r.a)} + ${fmt(r.c)} × ${r.n} = ${fmt(r.TA)}`,`B = ${fmt(r.b)} + ${fmt(r.d)} × ${r.n} = ${fmt(r.TB)}`],ans:r.TA===r.TB?tx('c.same'):tx('a.cheap',{w:r.TA<r.TB?'A':'B',g:fmt(Math.abs(r.TA-r.TB))})};
  else if(k===3) cur={from:true,q:tx('q1.3',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),u}),steps:[`${fmt(r.a)} ÷ ${fmt(r.c)} × 100 = ${isFinite(r.u1)?F2(r.u1):'—'}`,`${fmt(r.b)} ÷ ${fmt(r.d)} × 100 = ${isFinite(r.u2)?F2(r.u2):'—'}`],ans:r.win?tx('a.better',{w:tx('c.pack'+r.win)}):tx('c.same')};
  else cur={from:true,q:tx('q1.4',{a:fmt(r.a),n:r.n,r:fmt(r.rt)}),steps:[`SI = ${fmt(r.a)} × ${fmt(r.rt)} × ${r.n} ÷ 100 = ${F2(r.SI)}`,`CI = ${fmt(r.a)} × ${fmt(1+r.rt/100,4)}${r.n>1?'^'+r.n:''} − ${fmt(r.a)} = ${F2(r.CI)}`],ans:`SI = ${F2(r.SI)}, CI = ${F2(r.CI)}`};
  // payslip
  const a2=pick([1600,1920,2000,2400]), h2=pick([0,5,10,20]), G2=a2+h2*1.5*a2/HRS, tx2=Math.max(0,G2-1000), D2=tx2*0.28+G2*0.05;
  const q2={q:tx('q2',{a:a2,h:h2}),steps:[`${tx('c.gross')} = ${a2} + ${h2} × 1.5 × ${a2} ÷ 160 = ${F2(G2)}`,`(20% + 8%) × ${F2(tx2)} + 5% × ${F2(G2)} = ${F2(D2)}`,`${F2(G2)} − ${F2(D2)} = ${F2(G2-D2)}`],ans:tx('a.net',{v:F2(G2-D2)})};
  // best buy
  const [p1,q1,p2,q2b]=pick([[60,1,250,5],[90,2,200,5],[130,2,320,5],[45,1,170,4],[80,2,150,4]]), v1=p1/q1, v2=p2/q2b;
  const q3={q:tx('q3',{a:p1,p:q1,b:p2,q:q2b}),steps:[`${p1} ÷ ${q1} = ${F2(v1)}`,`${p2} ÷ ${q2b} = ${F2(v2)}`],ans:v1<v2?tx('a.better',{w:q1+' kg'}):v2<v1?tx('a.better',{w:q2b+' kg'}):tx('c.same')};
  // contract break-even
  const [up,ca,cb]=pick([[300,15,35],[240,10,30],[480,12,36],[360,20,50]]), be=up/(cb-ca);
  const q4={q:tx('q4',{a:up,c:ca,d:cb}),steps:[`${up} + ${ca}m = ${cb}m`,`${up} = ${cb-ca}m → m = ${fmt(be,2)}`],ans:tx('a.after',{n:Math.floor(be+1e-9)+1})};
  // savings goal
  const sal=pick([1500,1800,2000]), bl=pick([700,800,900]), fd=pick([300,400,500]), gl=pick([1200,1500,2400]), sv=sal-bl-fd, mo=Math.ceil(gl/sv);
  const q5={q:tx('q5',{a:sal,b:bl,c:fd,g:gl}),steps:[`S = ${sal} − ${bl} − ${fd} = ${sv}`,`${gl} ÷ ${sv} = ${fmt(gl/sv,2)} → ${mo}`],ans:tx('a.months',{n:mo})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), k=md(x.p.m), starts=(t,l)=>(l||[]).some(w=>t.startsWith(w));
  const used=v=>nums.forEach(nn=>{ if(nn.v===v) nn.kind='used'; });
  const toks=[...low.matchAll(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)], plain=[];
  toks.forEach(m=>{ const v=+m[0].replace(/,/g,''), aft=low.slice(m.index+m[0].length).replace(/^\s+/,'');
    if(aft.startsWith('%')){ setP('r',v,tx('p.r')+' = '+fmt(v)+'%'); used(v); return; }
    if(starts(aft,K.hr)||starts(aft,K.mo)||starts(aft,K.yr)){ setP('n',v,tx('p.n')+' = '+v); used(v); return; }
    plain.push(v); });
  const order=[['a','b','c','d'],['a','c'],['a','c','b','d'],['a','c','b','d'],['a']][k], lab={0:['v.inc','v.bills','v.spend','v.goal'],1:['v.basic','v.allow'],2:['c.upA','c.moA','c.upB','c.moB'],3:['c.pr1','c.q1','c.pr2','c.q2'],4:['c.dep']}[k];
  plain.slice(0,order.length).forEach((v,i)=>{ setP(order[i],v,tx(lab[i])+' = '+fmt(v)); used(v); }); },
tests:[
  ["en","monthly budget: pocket money 400 a month, phone and bus 150, snacks 130; how long to save 600 for a bike?","pocket",{"a":400,"b":150,"c":130,"d":600,"m":M[0]}],
  ["en","payslip for a café job: basic pay 2000, allowance 1000, tax 20%, 12 hours overtime, find net pay","cafe",{"a":2000,"c":1000,"r":20,"n":12,"m":M[1]}],
  ["en","phone contract: plan A 0 upfront and 40 a month, plan B 300 upfront and 15 a month, over 24 months","phone",{"a":0,"c":40,"b":300,"d":15,"n":24,"m":M[2]}],
  ["en","best value juice cartons: 45 for 500 ml or 120 for 1500 ml","juice",{"a":45,"c":500,"b":120,"d":1500,"m":M[3]}],
  ["en","savings goal: save 2000 for 5 years at 4% simple vs compound","grow",{"a":2000,"r":4,"n":5,"m":M[4]}],
  ["es","presupuesto mensual: paga de 500, gastos 200 y 150, ahorrar 900 para una bicicleta","pocket",{"a":500,"b":200,"c":150,"d":900}],
  ["es","nómina de un trabajo en una cafetería: sueldo base 1800, mínimo exento 1000, impuesto 20%, 8 horas extra","cafe",{"a":1800,"c":1000,"r":20,"n":8}],
  ["es","contrato de teléfono móvil: plan A 0 y 45 al mes, plan B 400 y 12 al mes, 24 meses","phone",{"a":0,"c":45,"b":400,"d":12,"n":24}],
  ["hi","मासिक बजट: जेब खर्च 400, फ़ोन और बस 150, नाश्ता 100, साइकिल के लिए 750 बचाना","pocket",{"a":400,"b":150,"c":100,"d":750}],
  ["hi","सबसे अच्छा सौदा जूस: 40 में 500 ml या 110 में 1500 ml","juice",{"a":40,"c":500,"b":110,"d":1500}],
  ["te","వేతన పత్రం కేఫ్ ఉద్యోగం: మూల వేతనం 2400, మినహాయింపు 1000, పన్ను 20%, 10 గంటలు అదనపు పని","cafe",{"a":2400,"c":1000,"r":20,"n":10}],
  ["te","పొదుపు లక్ష్యం: 1500 ని 6% వద్ద 4 సంవత్సరాలు, సరళ మరియు చక్రవడ్డీ","grow",{"a":1500,"r":6,"n":4}],
  ["ta","கைபேசி ஒப்பந்தம்: திட்டம் A 0 மற்றும் மாதம் 50, திட்டம் B 360 மற்றும் மாதம் 20, 18 மாதங்கள்","phone",{"a":0,"c":50,"b":360,"d":20,"n":18}],
  ["ta","மாத வரவு செலவுத் திட்டம்: கைச்செலவுப் பணம் 600, கட்டணங்கள் 250, மற்றவை 150, மிதிவண்டிக்கு 1000 சேமிக்க","pocket",{"a":600,"b":250,"c":150,"d":1000}],
  ["kn","ಉತ್ತಮ ಖರೀದಿ ಜ್ಯೂಸ್: 50 ಕ್ಕೆ 500 ml ಅಥವಾ 130 ಕ್ಕೆ 1500 ml","juice",{"a":50,"c":500,"b":130,"d":1500}],
  ["kn","ಉಳಿತಾಯ ಗುರಿ: 3000 ಅನ್ನು 5% ನಲ್ಲಿ 3 ವರ್ಷ, ಸರಳ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ","grow",{"a":3000,"r":5,"n":3}]
],
i18n:{
 en:{
  "sw.note":"(Practice numbers, no real currency.)","sw.bIntro":"You get {a} a month. Bills take {b} and other spending {c}. You want to save {d} for a bike.","sw.bIdea":"A <b>budget</b> lists money in and money out. What is left over is your <b>saving</b>.","sw.bSave":"Saving each month: {a} − {b} − {c} = <b>{S}</b>.","sw.bNeg":"That is <b>negative</b>: you spend more than you get (overspending).","sw.bMonths1":"Months to reach {d}: {d} ÷ {S}, rounded up = <b>{mon}</b> month.","sw.bMonthsN":"Months to reach {d}: {d} ÷ {S}, rounded up = <b>{mon}</b> months.","sw.bNever":"With no money left each month, the goal can <b>never</b> be reached: cut spending or earn more.","sw.bTry":"Try it: lower the spending slider (c) and watch the green saving bar grow and the goal come sooner.","sw.pIntro1":"A first café job pays {a} a month basic, plus {n} hour of overtime at 1.5 times the hourly rate.","sw.pIntroN":"A first café job pays {a} a month basic, plus {n} hours of overtime at 1.5 times the hourly rate.","sw.pIdea":"<b>Gross pay</b> is everything you earn. <b>Deductions</b> (tax, national insurance, pension) come off it. What you take home is <b>net pay</b>.","sw.pGross":"Hourly rate: {a} ÷ 160 hours {e1} {hr}. Overtime: {n} × 1.5 × {hr} {e2} {ot}. Gross {e3} <b>{G}</b>.","sw.pNet":"Pay above the tax-free {c} is taxed: tax {T} + insurance {NI} + pension {P} ≈ {D}. Net = {G} − {D} {e4} <b>{Nn}</b>.","sw.pTry":"Try it: raise the tax rate and watch the pink tax bar grow and the green net bar shrink.","sw.cIntro1":"Plan A costs {a} upfront and {c} a month. Plan B costs {b} upfront and {d} a month. You keep it {n} month.","sw.cIntroN":"Plan A costs {a} upfront and {c} a month. Plan B costs {b} upfront and {d} a month. You keep it {n} months.","sw.cIdea":"Compare the <b>total cost</b> over the whole time, not just the monthly price.","sw.cTot":"Plan A: {a} + {c} × {n} = <b>{TA}</b>. Plan B: {b} + {d} × {n} = <b>{TB}</b>.","sw.cSame":"Both cost the same.","sw.cCheapA":"Plan A is cheaper by {x}.","sw.cCheapB":"Plan B is cheaper by {x}.","sw.cMeet":"They cost the same after about {be} months.","sw.cNever":"Their totals never cross.","sw.cTry":"Try it: change the number of months and watch which plan's line ends lower.","sw.uIntro":"Pack 1 costs {a} for {c} {u}; pack 2 costs {b} for {d} {u}. Which is better value?","sw.uIdea":"Compare the price of the <b>same amount</b>: the price for every 100 {u}.","sw.u1":"Pack 1: {a} ÷ {c} × 100 ≈ {u1}.","sw.u1zero":"Pack 1 has 0 {u}: no price per 100 (cannot divide by 0).","sw.u2":"Pack 2: {b} ÷ {d} × 100 ≈ {u2}.","sw.u2zero":"Pack 2 has 0 {u}: no price per 100.","sw.uSame":"They are the <b>same value</b>.","sw.uWin":"Pack {w} is <b>better value</b> (lower price per 100 {u}), but only if you will use it all.","sw.uTry":"Try it: change a price and watch the cheaper-per-100 bar switch.","sw.iIntro1":"Put {a} in savings at {rt}% a year (percent: out of every 100) for {n} year.","sw.iIntroN":"Put {a} in savings at {rt}% a year (percent: out of every 100) for {n} years.","sw.iIdea":"<b>Simple</b> interest pays the same amount every year. <b>Compound</b> interest pays interest on the interest too, so it grows faster.","sw.iCalc":"Simple: {a} × {rt} ÷ 100 × {n} {e} {SI}. Compound: ≈ <b>{CI}</b>, which is {gap} more.","sw.iDbl":"With compound interest the money doubles in about {dbl} years.","sw.iNo":"At 0% nothing grows, so the money never doubles.","sw.iTry":"Try it: raise the years and watch the compound curve pull away from the simple straight line.",
  "name":"Personal Finance: Budgets, Payslips, Best Buys and Savings",
  "fsub":"saving = money in − money out; net pay = gross pay − deductions; compare cost per 100 and total cost",
  "idea":"Personal finance is everyday maths with money. A budget lists money in and money out; what is left is saving. A payslip turns gross pay into take-home (net) pay by taking off tax, national insurance and pension. To find the best value, compare the price of the same amount (per 100 g or 100 mL) or the total cost over a whole contract. All numbers here are fictional practice numbers with no currency.",
  "p.a":"amount a","p.b":"amount b","p.c":"amount c","p.d":"amount d","p.r":"rate r","p.n":"time n","p.m":"task",
  "m0":"Budget and savings goal","m1":"Payslip: gross to net","m2":"Phone contracts","m3":"Best buy","m4":"Savings: simple vs compound",
  "ex.pocket":"🚲 Saving pocket money for a bike","ex.cafe":"☕ First payslip at a café","ex.phone":"📱 Phone contract or SIM-only","ex.juice":"🧃 Best buy: juice cartons","ex.grow":"🏦 Savings goal: simple or compound",
  "v.inc":"money in per month (a)","v.out":"bills (b) + other spending (c)","v.save":"saving per month","v.goal":"savings goal (d)","v.mgoal":"months to reach the goal","v.after":"saved after {n} months","v.never":"never",
  "v.basic":"basic pay (a)","v.ot":"overtime: {n} h × 1.5","v.gross":"gross pay","v.allow":"tax-free allowance (c)","v.tax":"tax at {r}%","v.ni":"national insurance 8%","v.pen":"pension 5%","v.net":"net (take-home) pay",
  "v.cheap":"cheaper over {n} months","v.even":"same cost after month",
  "v.u1":"pack 1: price per 100 {u}","v.u2":"pack 2: price per 100 {u}","v.best":"better value",
  "v.si":"simple interest","v.ci":"compound interest","v.gap":"extra from compounding","v.dbl":"years to double (compound)",
  "c.inc":"money in","c.bills":"bills","c.spend":"spending","c.save":"saving","c.goal":"goal","c.month":"month {k}","c.over":"overspending!",
  "c.gross":"gross","c.tax":"tax","c.ni":"nat. ins.","c.pen":"pension","c.net":"net",
  "c.planA":"plan A","c.planB":"plan B","c.upfront":"upfront","c.monthly":"per month","c.months":"months","c.even":"same cost","c.same":"same value",
  "c.pack1":"pack 1","c.pack2":"pack 2","c.per":"per 100 {u}","c.better":"better buy","c.year":"years",
  "c.upA":"plan A upfront","c.moA":"plan A per month","c.upB":"plan B upfront","c.moB":"plan B per month","c.pr1":"pack 1 price","c.q1":"pack 1 size","c.pr2":"pack 2 price","c.q2":"pack 2 size","c.dep":"amount saved",
  "t1.0":"Money in {a}; money out {b} + {c} = {o}. That leaves a saving of {s} a month, so the goal of {d} takes {g} months.",
  "t1.0x":"Money out ({o}) is more than money in ({a}), so nothing is left to save. Cut spending or earn more before setting a goal.",
  "t2.0":"A budget is a plan: pay the fixed bills first, then needs, then wants. Saving is what is left: S = I − E.",
  "t3.0":"Ask: if other spending ({c}) drops by 50, how many months sooner is the goal reached?",
  "t1.1":"Gross pay {G} = basic pay {a} + overtime {ot}. Deductions {D} (tax {T}, national insurance {NI}, pension {P}) leave a net pay of {N}.",
  "t2.1":"Tax and national insurance are taken only from pay above the tax-free allowance ({c}); the pension is a share of all gross pay. These rates are made up for practice.",
  "t3.1":"Ask: if gross pay goes up by 100, why does take-home pay go up by less than 100?",
  "t1.2":"After {n} months plan A costs {A} and plan B costs {B}, so plan {w} is cheaper by {gp}.",
  "t1.2s":"After {n} months both plans cost the same: {A}.",
  "t2.2":"Total cost = upfront cost + monthly cost × months. The two lines cross at about month {be}: before it one plan is cheaper, after it the other.",
  "t2.2n":"Total cost = upfront cost + monthly cost × months. These lines never cross after month 0, so one plan is always cheaper.",
  "t3.2":"Ask: what matters besides price? Data, contract length and the cost of leaving early.",
  "t1.3":"Pack 1: {a} for {c} {u} is {u1} per 100 {u}. Pack 2: {b} for {d} {u} is {u2} per 100 {u}.",
  "t2.3":"Compare the price of the same amount: price ÷ size × 100. The lower price per 100 {u} is the better buy: {W}.",
  "t3.3":"Ask: is the big pack still the best buy if part of it goes to waste?",
  "t1.4":"{a} saved at {r}% a year for {n} years earns {SI} simple interest or {CI} compound interest.",
  "t2.4":"Simple interest adds the same amount each year. Compound interest also earns interest on earlier interest, so it pulls ahead: {x} more here. See the Percentages & Interest topic.",
  "t3.4":"Ask: at {r}% compound interest, about how many years does it take to double the money? (Here: {y}.)",
  "t4.pocket":"Many students save part of their pocket money or a part-time wage. A savings jar or a goal tracker makes progress easy to see.",
  "t4.cafe":"A first payslip shows hours, pay rate, gross pay, each deduction and net pay. Always check it against the hours you worked.",
  "t4.phone":"Shops print the monthly price in big letters; the total over the whole contract is what you really pay.",
  "t4.juice":"Shelf labels often show the unit price (per 100 g or per litre) so shoppers can compare packs quickly.",
  "t4.grow":"Banks quote a yearly rate. Compound interest rewards saving early and leaving the money for longer.",
  "t5":"Good money habits: write the plan down, compare before you buy, and keep some savings for surprises.",
  "q1.0":"On the board: money in {a} a month, bills {b}, other spending {c}. How many months to save {d}?",
  "q1.1":"On the board: basic pay {a}, {n} hours of overtime at time and a half (160 hours a month), allowance {c}, tax {r}%, national insurance 8%, pension 5%. Find the net pay.",
  "q1.2":"On the board: plan A costs {a} upfront and {c} a month; plan B costs {b} upfront and {d} a month. Which is cheaper over {n} months?",
  "q1.3":"On the board: {a} for {c} {u} or {b} for {d} {u}. Which is the better buy?",
  "q1.4":"On the board: {a} is saved for {n} years at {r}% a year. Find the simple and the compound interest.",
  "q2":"Basic pay is {a} a month with {h} hours of overtime at time and a half (a month = 160 hours). Allowance 1000; tax 20% and national insurance 8% on pay above it; pension 5% of gross pay. Find the net pay.",
  "q3":"Rice costs {a} for a {p} kg bag or {b} for a {q} kg bag. Which is the better buy?",
  "q4":"Plan A: {a} upfront and {c} a month. Plan B: nothing upfront and {d} a month. From which month is plan A cheaper?",
  "q5":"Pay is {a} a month; rent and bills {b}; food and travel {c}. How many months to save {g} for a laptop?",
  "s.neg":"saving ≤ 0: the goal is never reached",
  "a.months":"{n} months","a.never":"never: money out is more than money in","a.net":"net pay = {v}","a.better":"{w} is the better buy","a.cheap":"plan {w} is cheaper by {g}","a.after":"from month {n}"
 },
 es:{
  "sw.note":"(Números de práctica, sin moneda real.)","sw.bIntro":"Recibes {a} al mes. Las facturas se llevan {b} y otros gastos {c}. Quieres ahorrar {d} para una bicicleta.","sw.bIdea":"Un <b>presupuesto</b> anota el dinero que entra y el que sale. Lo que sobra es tu <b>ahorro</b>.","sw.bSave":"Ahorro cada mes: {a} − {b} − {c} = <b>{S}</b>.","sw.bNeg":"Es <b>negativo</b>: gastas más de lo que recibes (gasto excesivo).","sw.bMonths1":"Meses para llegar a {d}: {d} ÷ {S}, redondeado hacia arriba = <b>{mon}</b> mes.","sw.bMonthsN":"Meses para llegar a {d}: {d} ÷ {S}, redondeado hacia arriba = <b>{mon}</b> meses.","sw.bNever":"Si no sobra dinero cada mes, la meta <b>nunca</b> se alcanza: gasta menos o gana más.","sw.bTry":"Pruébalo: baja el control de gastos (c) y mira cómo crece la barra verde del ahorro y la meta llega antes.","sw.pIntro1":"Un primer trabajo en una cafetería paga {a} al mes de sueldo base, más {n} hora extra a 1.5 veces el precio por hora.","sw.pIntroN":"Un primer trabajo en una cafetería paga {a} al mes de sueldo base, más {n} horas extra a 1.5 veces el precio por hora.","sw.pIdea":"El <b>sueldo bruto</b> es todo lo que ganas. Las <b>deducciones</b> (impuesto, seguridad social, pensión) se restan. Lo que te llevas a casa es el <b>sueldo neto</b>.","sw.pGross":"Precio por hora: {a} ÷ 160 horas {e1} {hr}. Horas extra: {n} × 1.5 × {hr} {e2} {ot}. Bruto {e3} <b>{G}</b>.","sw.pNet":"Lo que pasa de los {c} libres de impuesto paga impuesto: impuesto {T} + seguridad social {NI} + pensión {P} ≈ {D}. Neto = {G} − {D} {e4} <b>{Nn}</b>.","sw.pTry":"Pruébalo: sube la tasa del impuesto y mira cómo crece la barra rosa del impuesto y se encoge la barra verde del neto.","sw.cIntro1":"El plan A cuesta {a} al principio y {c} al mes. El plan B cuesta {b} al principio y {d} al mes. Lo tienes {n} mes.","sw.cIntroN":"El plan A cuesta {a} al principio y {c} al mes. El plan B cuesta {b} al principio y {d} al mes. Lo tienes {n} meses.","sw.cIdea":"Compara el <b>coste total</b> de todo el tiempo, no solo el precio mensual.","sw.cTot":"Plan A: {a} + {c} × {n} = <b>{TA}</b>. Plan B: {b} + {d} × {n} = <b>{TB}</b>.","sw.cSame":"Los dos cuestan lo mismo.","sw.cCheapA":"El plan A es más barato por {x}.","sw.cCheapB":"El plan B es más barato por {x}.","sw.cMeet":"Cuestan lo mismo después de unos {be} meses.","sw.cNever":"Sus totales nunca se cruzan.","sw.cTry":"Pruébalo: cambia el número de meses y mira qué línea de plan termina más abajo.","sw.uIntro":"El paquete 1 cuesta {a} por {c} {u}; el paquete 2 cuesta {b} por {d} {u}. ¿Cuál sale mejor?","sw.uIdea":"Compara el precio de la <b>misma cantidad</b>: el precio por cada 100 {u}.","sw.u1":"Paquete 1: {a} ÷ {c} × 100 ≈ {u1}.","sw.u1zero":"El paquete 1 tiene 0 {u}: no hay precio por 100 (no se puede dividir entre 0).","sw.u2":"Paquete 2: {b} ÷ {d} × 100 ≈ {u2}.","sw.u2zero":"El paquete 2 tiene 0 {u}: no hay precio por 100.","sw.uSame":"Salen <b>igual</b>.","sw.uWin":"El paquete {w} <b>sale mejor</b> (menor precio por 100 {u}), pero solo si lo vas a usar todo.","sw.uTry":"Pruébalo: cambia un precio y mira cómo cambia la barra del más barato por 100.","sw.iIntro1":"Pon {a} en ahorros al {rt}% anual (por ciento: de cada 100) durante {n} año.","sw.iIntroN":"Pon {a} en ahorros al {rt}% anual (por ciento: de cada 100) durante {n} años.","sw.iIdea":"El interés <b>simple</b> paga lo mismo cada año. El interés <b>compuesto</b> también paga interés sobre el interés, así que crece más rápido.","sw.iCalc":"Simple: {a} × {rt} ÷ 100 × {n} {e} {SI}. Compuesto: ≈ <b>{CI}</b>, que es {gap} más.","sw.iDbl":"Con interés compuesto el dinero se duplica en unos {dbl} años.","sw.iNo":"Al 0% nada crece, así que el dinero nunca se duplica.","sw.iTry":"Pruébalo: sube los años y mira cómo la curva del compuesto se aleja de la recta del simple.",
  "name":"Finanzas personales: presupuestos, nóminas, mejores compras y ahorro",
  "fsub":"ahorro = dinero que entra − dinero que sale; sueldo neto = sueldo bruto − deducciones; compara el precio por 100 y el coste total",
  "idea":"Las finanzas personales son matemáticas del día a día con dinero. Un presupuesto anota el dinero que entra y el que sale; lo que sobra es ahorro. Una nómina convierte el sueldo bruto en sueldo neto restando impuesto, seguridad social y pensión. Para hallar la mejor compra, compara el precio de la misma cantidad (por 100 g o 100 mL) o el coste total de todo un contrato. Todos los números son ficticios, de práctica y sin moneda.",
  "p.a":"cantidad a","p.b":"cantidad b","p.c":"cantidad c","p.d":"cantidad d","p.r":"tasa r","p.n":"tiempo n","p.m":"tarea",
  "m0":"Presupuesto y meta de ahorro","m1":"Nómina: de bruto a neto","m2":"Contratos de teléfono","m3":"Mejor compra","m4":"Ahorro: simple o compuesto",
  "ex.pocket":"🚲 Ahorrar la paga para una bicicleta","ex.cafe":"☕ Primera nómina en una cafetería","ex.phone":"📱 Contrato de teléfono o solo tarjeta SIM","ex.juice":"🧃 Mejor compra: cartones de zumo","ex.grow":"🏦 Meta de ahorro: simple o compuesto",
  "v.inc":"dinero que entra al mes (a)","v.out":"facturas (b) + otros gastos (c)","v.save":"ahorro al mes","v.goal":"meta de ahorro (d)","v.mgoal":"meses para llegar a la meta","v.after":"ahorrado tras {n} meses","v.never":"nunca",
  "v.basic":"sueldo base (a)","v.ot":"horas extra: {n} h × 1,5","v.gross":"sueldo bruto","v.allow":"mínimo exento (c)","v.tax":"impuesto al {r}%","v.ni":"seguridad social 8%","v.pen":"pensión 5%","v.net":"sueldo neto (a cobrar)",
  "v.cheap":"más barato en {n} meses","v.even":"mismo coste tras el mes",
  "v.u1":"paquete 1: precio por 100 {u}","v.u2":"paquete 2: precio por 100 {u}","v.best":"mejor valor",
  "v.si":"interés simple","v.ci":"interés compuesto","v.gap":"extra por componer","v.dbl":"años para duplicar (compuesto)",
  "c.inc":"entra","c.bills":"facturas","c.spend":"gastos","c.save":"ahorro","c.goal":"meta","c.month":"mes {k}","c.over":"¡gastas de más!",
  "c.gross":"bruto","c.tax":"impuesto","c.ni":"seg. social","c.pen":"pensión","c.net":"neto",
  "c.planA":"tarifa A","c.planB":"tarifa B","c.upfront":"pago inicial","c.monthly":"al mes","c.months":"meses","c.even":"mismo coste","c.same":"mismo valor",
  "c.pack1":"paquete 1","c.pack2":"paquete 2","c.per":"por 100 {u}","c.better":"mejor compra","c.year":"años",
  "c.upA":"plan A inicial","c.moA":"plan A al mes","c.upB":"plan B inicial","c.moB":"plan B al mes","c.pr1":"precio del paquete 1","c.q1":"tamaño del paquete 1","c.pr2":"precio del paquete 2","c.q2":"tamaño del paquete 2","c.dep":"cantidad ahorrada",
  "t1.0":"Entran {a}; salen {b} + {c} = {o}. Quedan {s} de ahorro al mes, así que la meta de {d} tarda {g} meses.",
  "t1.0x":"Sale más dinero ({o}) del que entra ({a}), así que no queda nada para ahorrar. Reduce gastos o gana más antes de fijar una meta.",
  "t2.0":"Un presupuesto es un plan: primero las facturas fijas, luego lo necesario y después los caprichos. El ahorro es lo que queda: S = I − E.",
  "t3.0":"Pregunta: si los otros gastos ({c}) bajan 50, ¿cuántos meses antes se llega a la meta?",
  "t1.1":"Sueldo bruto {G} = sueldo base {a} + horas extra {ot}. Las deducciones {D} (impuesto {T}, seguridad social {NI}, pensión {P}) dejan un neto de {N}.",
  "t2.1":"El impuesto y la seguridad social se cobran solo sobre el sueldo por encima del mínimo exento ({c}); la pensión es una parte de todo el bruto. Estas tasas son inventadas para practicar.",
  "t3.1":"Pregunta: si el bruto sube 100, ¿por qué el sueldo a cobrar sube menos de 100?",
  "t1.2":"Tras {n} meses el plan A cuesta {A} y el plan B cuesta {B}: el plan {w} es más barato por {gp}.",
  "t1.2s":"Tras {n} meses los dos planes cuestan lo mismo: {A}.",
  "t2.2":"Coste total = pago inicial + cuota mensual × meses. Las dos rectas se cruzan hacia el mes {be}: antes un plan es más barato y después el otro.",
  "t2.2n":"Coste total = pago inicial + cuota mensual × meses. Estas rectas no se cruzan después del mes 0, así que un plan siempre es más barato.",
  "t3.2":"Pregunta: ¿qué importa además del precio? Los datos, la duración del contrato y lo que cuesta salir antes.",
  "t1.3":"Paquete 1: {a} por {c} {u} son {u1} por 100 {u}. Paquete 2: {b} por {d} {u} son {u2} por 100 {u}.",
  "t2.3":"Compara el precio de la misma cantidad: precio ÷ tamaño × 100. El menor precio por 100 {u} es la mejor compra: {W}.",
  "t3.3":"Pregunta: ¿sigue siendo el paquete grande la mejor compra si parte se desperdicia?",
  "t1.4":"{a} ahorrados al {r}% anual durante {n} años dan {SI} de interés simple o {CI} de interés compuesto.",
  "t2.4":"El interés simple suma lo mismo cada año. El compuesto también gana interés sobre el interés anterior, así que se adelanta: {x} más aquí. Mira el tema Porcentajes e interés.",
  "t3.4":"Pregunta: al {r}% compuesto, ¿en cuántos años se duplica más o menos el dinero? (Aquí: {y}.)",
  "t4.pocket":"Muchos estudiantes ahorran parte de su paga o de un trabajo a tiempo parcial. Una hucha o un registro de la meta deja ver el avance.",
  "t4.cafe":"La primera nómina muestra horas, precio por hora, sueldo bruto, cada deducción y el neto. Compruébala siempre con las horas trabajadas.",
  "t4.phone":"Las tiendas ponen la cuota mensual en letra grande; lo que de verdad pagas es el total de todo el contrato.",
  "t4.juice":"Las etiquetas del estante suelen mostrar el precio por unidad (por 100 g o por litro) para comparar paquetes rápido.",
  "t4.grow":"Los bancos dan una tasa anual. El interés compuesto premia ahorrar pronto y dejar el dinero más tiempo.",
  "t5":"Buenos hábitos: escribe el plan, compara antes de comprar y guarda algo de ahorro para imprevistos.",
  "q1.0":"En la pizarra: entran {a} al mes, facturas {b}, otros gastos {c}. ¿Cuántos meses para ahorrar {d}?",
  "q1.1":"En la pizarra: sueldo base {a}, {n} horas extra pagadas a 1,5 (160 horas al mes), mínimo exento {c}, impuesto {r}%, seguridad social 8%, pensión 5%. Halla el sueldo neto.",
  "q1.2":"En la pizarra: el plan A cuesta {a} al inicio y {c} al mes; el plan B cuesta {b} al inicio y {d} al mes. ¿Cuál es más barato en {n} meses?",
  "q1.3":"En la pizarra: {a} por {c} {u} o {b} por {d} {u}. ¿Cuál es la mejor compra?",
  "q1.4":"En la pizarra: se ahorran {a} durante {n} años al {r}% anual. Halla el interés simple y el compuesto.",
  "q2":"El sueldo base es {a} al mes con {h} horas extra pagadas a 1,5 (un mes = 160 horas). Mínimo exento 1000; impuesto 20% y seguridad social 8% sobre lo que pasa de él; pensión 5% del bruto. Halla el sueldo neto.",
  "q3":"El arroz cuesta {a} la bolsa de {p} kg o {b} la de {q} kg. ¿Cuál es la mejor compra?",
  "q4":"Plan A: {a} al inicio y {c} al mes. Plan B: nada al inicio y {d} al mes. ¿Desde qué mes es más barato el plan A?",
  "q5":"El sueldo es {a} al mes; alquiler y facturas {b}; comida y transporte {c}. ¿Cuántos meses para ahorrar {g} para un portátil?",
  "s.neg":"ahorro ≤ 0: la meta nunca se alcanza",
  "a.months":"{n} meses","a.never":"nunca: sale más dinero del que entra","a.net":"sueldo neto = {v}","a.better":"{w} es la mejor compra","a.cheap":"el plan {w} es más barato por {g}","a.after":"desde el mes {n}"
 },
 hi:{
  "sw.note":"(अभ्यास की संख्याएँ, कोई असली मुद्रा नहीं।)","sw.bIntro":"आपको हर महीने {a} मिलते हैं। बिलों में {b} जाते हैं और दूसरे खर्चों में {c}। आप साइकिल के लिए {d} बचाना चाहते हैं।","sw.bIdea":"<b>बजट</b> में आने वाला पैसा और जाने वाला पैसा लिखा जाता है। जो बचता है वह आपकी <b>बचत</b> है।","sw.bSave":"हर महीने की बचत: {a} − {b} − {c} = <b>{S}</b>।","sw.bNeg":"यह <b>ऋणात्मक</b> है: आप जितना पाते हैं उससे ज़्यादा खर्च करते हैं (ज़रूरत से ज़्यादा खर्च)।","sw.bMonths1":"{d} तक पहुँचने के महीने: {d} ÷ {S}, ऊपर की ओर पूर्णांकित = <b>{mon}</b> महीना।","sw.bMonthsN":"{d} तक पहुँचने के महीने: {d} ÷ {S}, ऊपर की ओर पूर्णांकित = <b>{mon}</b> महीने।","sw.bNever":"हर महीने कुछ न बचे तो लक्ष्य <b>कभी</b> नहीं पहुँचता: खर्च घटाइए या ज़्यादा कमाइए।","sw.bTry":"करके देखिए: खर्च का स्लाइडर (c) घटाइए और हरी बचत पट्टी को बढ़ते तथा लक्ष्य को जल्दी आते देखिए।","sw.pIntro1":"कैफ़े की पहली नौकरी में हर महीने {a} मूल वेतन मिलता है, साथ में घंटे की दर के 1.5 गुना पर {n} घंटा ओवरटाइम।","sw.pIntroN":"कैफ़े की पहली नौकरी में हर महीने {a} मूल वेतन मिलता है, साथ में घंटे की दर के 1.5 गुना पर {n} घंटे ओवरटाइम।","sw.pIdea":"<b>सकल वेतन</b> वह सब है जो आप कमाते हैं। <b>कटौतियाँ</b> (कर, राष्ट्रीय बीमा, पेंशन) उसमें से घटती हैं। जो हाथ में आता है वह <b>शुद्ध वेतन</b> है।","sw.pGross":"घंटे की दर: {a} ÷ 160 घंटे {e1} {hr}। ओवरटाइम: {n} × 1.5 × {hr} {e2} {ot}। सकल {e3} <b>{G}</b>।","sw.pNet":"कर-मुक्त {c} से ऊपर के वेतन पर कर लगता है: कर {T} + बीमा {NI} + पेंशन {P} ≈ {D}। शुद्ध = {G} − {D} {e4} <b>{Nn}</b>।","sw.pTry":"करके देखिए: कर की दर बढ़ाइए और गुलाबी कर पट्टी को बढ़ते तथा हरी शुद्ध पट्टी को घटते देखिए।","sw.cIntro1":"प्लान A में शुरू में {a} और हर महीने {c} लगते हैं। प्लान B में शुरू में {b} और हर महीने {d}। आप इसे {n} महीना रखते हैं।","sw.cIntroN":"प्लान A में शुरू में {a} और हर महीने {c} लगते हैं। प्लान B में शुरू में {b} और हर महीने {d}। आप इसे {n} महीने रखते हैं।","sw.cIdea":"पूरे समय की <b>कुल लागत</b> की तुलना कीजिए, केवल महीने के दाम की नहीं।","sw.cTot":"प्लान A: {a} + {c} × {n} = <b>{TA}</b>। प्लान B: {b} + {d} × {n} = <b>{TB}</b>।","sw.cSame":"दोनों की लागत बराबर है।","sw.cCheapA":"प्लान A {x} सस्ता है।","sw.cCheapB":"प्लान B {x} सस्ता है।","sw.cMeet":"लगभग {be} महीनों के बाद दोनों की लागत बराबर हो जाती है।","sw.cNever":"उनके कुल कभी नहीं मिलते।","sw.cTry":"करके देखिए: महीनों की संख्या बदलिए और देखिए किस प्लान की रेखा नीचे खत्म होती है।","sw.uIntro":"पैक 1 में {c} {u} के {a} लगते हैं; पैक 2 में {d} {u} के {b}। कौन ज़्यादा किफ़ायती है?","sw.uIdea":"<b>समान मात्रा</b> की कीमत की तुलना कीजिए: हर 100 {u} की कीमत।","sw.u1":"पैक 1: {a} ÷ {c} × 100 ≈ {u1}।","sw.u1zero":"पैक 1 में 0 {u} है: प्रति 100 कोई कीमत नहीं (0 से भाग नहीं दे सकते)।","sw.u2":"पैक 2: {b} ÷ {d} × 100 ≈ {u2}।","sw.u2zero":"पैक 2 में 0 {u} है: प्रति 100 कोई कीमत नहीं।","sw.uSame":"दोनों <b>बराबर किफ़ायती</b> हैं।","sw.uWin":"पैक {w} <b>ज़्यादा किफ़ायती</b> है (प्रति 100 {u} कम कीमत), पर तभी जब आप पूरा इस्तेमाल करें।","sw.uTry":"करके देखिए: कोई कीमत बदलिए और प्रति 100 सस्ती पट्टी को बदलते देखिए।","sw.iIntro1":"{a} को {rt}% सालाना (प्रतिशत: हर 100 में से) पर {n} वर्ष के लिए बचत में रखिए।","sw.iIntroN":"{a} को {rt}% सालाना (प्रतिशत: हर 100 में से) पर {n} वर्षों के लिए बचत में रखिए।","sw.iIdea":"<b>साधारण</b> ब्याज हर साल उतनी ही रकम देता है। <b>चक्रवृद्धि</b> ब्याज ब्याज पर भी ब्याज देता है, इसलिए तेज़ी से बढ़ता है।","sw.iCalc":"साधारण: {a} × {rt} ÷ 100 × {n} {e} {SI}। चक्रवृद्धि: ≈ <b>{CI}</b>, जो {gap} ज़्यादा है।","sw.iDbl":"चक्रवृद्धि ब्याज से पैसा लगभग {dbl} वर्षों में दुगुना हो जाता है।","sw.iNo":"0% पर कुछ नहीं बढ़ता, इसलिए पैसा कभी दुगुना नहीं होता।","sw.iTry":"करके देखिए: वर्ष बढ़ाइए और चक्रवृद्धि वक्र को साधारण ब्याज की सीधी रेखा से दूर जाते देखिए।",
  "name":"व्यक्तिगत वित्त: बजट, वेतन पर्ची, सबसे अच्छी खरीद और बचत",
  "fsub":"बचत = आने वाला पैसा − जाने वाला पैसा; शुद्ध वेतन = सकल वेतन − कटौतियाँ; प्रति 100 कीमत और कुल लागत की तुलना करें",
  "idea":"व्यक्तिगत वित्त पैसे के साथ रोज़ का गणित है। बजट में आने वाला और जाने वाला पैसा लिखा जाता है; जो बचे वह बचत है। वेतन पर्ची सकल वेतन में से कर, राष्ट्रीय बीमा और पेंशन घटाकर हाथ में आने वाला (शुद्ध) वेतन बताती है। सबसे अच्छी खरीद के लिए समान मात्रा (प्रति 100 g या 100 mL) की कीमत या पूरे अनुबंध की कुल लागत की तुलना करें। यहाँ सभी संख्याएँ काल्पनिक अभ्यास संख्याएँ हैं, कोई मुद्रा नहीं।",
  "p.a":"राशि a","p.b":"राशि b","p.c":"राशि c","p.d":"राशि d","p.r":"दर r","p.n":"समय n","p.m":"कार्य",
  "m0":"बजट और बचत लक्ष्य","m1":"वेतन पर्ची: सकल से शुद्ध","m2":"फ़ोन अनुबंध","m3":"सबसे अच्छी खरीद","m4":"बचत: साधारण या चक्रवृद्धि",
  "ex.pocket":"🚲 साइकिल के लिए जेब खर्च बचाना","ex.cafe":"☕ कैफ़े में पहली वेतन पर्ची","ex.phone":"📱 फ़ोन अनुबंध या केवल सिम","ex.juice":"🧃 सबसे अच्छी खरीद: जूस के डिब्बे","ex.grow":"🏦 बचत लक्ष्य: साधारण या चक्रवृद्धि",
  "v.inc":"हर महीने आने वाला पैसा (a)","v.out":"बिल (b) + अन्य खर्च (c)","v.save":"हर महीने बचत","v.goal":"बचत लक्ष्य (d)","v.mgoal":"लक्ष्य तक पहुँचने के महीने","v.after":"{n} महीने बाद बचत","v.never":"कभी नहीं",
  "v.basic":"मूल वेतन (a)","v.ot":"ओवरटाइम: {n} घंटे × 1.5","v.gross":"सकल वेतन","v.allow":"कर-मुक्त छूट (c)","v.tax":"{r}% पर कर","v.ni":"राष्ट्रीय बीमा 8%","v.pen":"पेंशन 5%","v.net":"शुद्ध (हाथ में) वेतन",
  "v.cheap":"{n} महीनों में सस्ता","v.even":"इस महीने बाद समान लागत",
  "v.u1":"पैक 1: प्रति 100 {u} कीमत","v.u2":"पैक 2: प्रति 100 {u} कीमत","v.best":"बेहतर मूल्य",
  "v.si":"साधारण ब्याज","v.ci":"चक्रवृद्धि ब्याज","v.gap":"चक्रवृद्धि से अतिरिक्त","v.dbl":"दोगुना होने के वर्ष (चक्रवृद्धि)",
  "c.inc":"आय","c.bills":"बिल","c.spend":"खर्च","c.save":"बचत","c.goal":"लक्ष्य","c.month":"महीना {k}","c.over":"ज़्यादा खर्च!",
  "c.gross":"सकल","c.tax":"कर","c.ni":"रा. बीमा","c.pen":"पेंशन","c.net":"शुद्ध",
  "c.planA":"योजना A","c.planB":"योजना B","c.upfront":"शुरू में","c.monthly":"प्रति माह","c.months":"महीने","c.even":"समान लागत","c.same":"समान मूल्य",
  "c.pack1":"पैक 1","c.pack2":"पैक 2","c.per":"प्रति 100 {u}","c.better":"बेहतर खरीद","c.year":"वर्ष",
  "c.upA":"योजना A शुरू में","c.moA":"योजना A प्रति माह","c.upB":"योजना B शुरू में","c.moB":"योजना B प्रति माह","c.pr1":"पैक 1 की कीमत","c.q1":"पैक 1 का आकार","c.pr2":"पैक 2 की कीमत","c.q2":"पैक 2 का आकार","c.dep":"बचाई गई राशि",
  "t1.0":"आय {a}; खर्च {b} + {c} = {o}। हर महीने {s} बचते हैं, इसलिए {d} का लक्ष्य {g} महीनों में पूरा होगा।",
  "t1.0x":"खर्च ({o}) आय ({a}) से ज़्यादा है, इसलिए बचत के लिए कुछ नहीं बचता। लक्ष्य रखने से पहले खर्च घटाएँ या आय बढ़ाएँ।",
  "t2.0":"बजट एक योजना है: पहले तय बिल, फिर ज़रूरतें, फिर इच्छाएँ। जो बचे वही बचत है: S = I − E।",
  "t3.0":"पूछें: अगर अन्य खर्च ({c}) 50 कम हो जाए, तो लक्ष्य कितने महीने पहले पूरा होगा?",
  "t1.1":"सकल वेतन {G} = मूल वेतन {a} + ओवरटाइम {ot}। कटौतियाँ {D} (कर {T}, राष्ट्रीय बीमा {NI}, पेंशन {P}) के बाद शुद्ध वेतन {N} है।",
  "t2.1":"कर और राष्ट्रीय बीमा केवल कर-मुक्त छूट ({c}) से ऊपर के वेतन पर लगते हैं; पेंशन पूरे सकल वेतन का हिस्सा है। ये दरें अभ्यास के लिए काल्पनिक हैं।",
  "t3.1":"पूछें: सकल वेतन 100 बढ़े तो हाथ में आने वाला वेतन 100 से कम क्यों बढ़ता है?",
  "t1.2":"{n} महीनों बाद योजना A की लागत {A} और योजना B की {B} है, इसलिए योजना {w} {gp} सस्ती है।",
  "t1.2s":"{n} महीनों बाद दोनों योजनाओं की लागत समान है: {A}।",
  "t2.2":"कुल लागत = शुरुआती लागत + मासिक लागत × महीने। दोनों रेखाएँ लगभग महीने {be} पर मिलती हैं: उससे पहले एक योजना सस्ती, बाद में दूसरी।",
  "t2.2n":"कुल लागत = शुरुआती लागत + मासिक लागत × महीने। ये रेखाएँ महीने 0 के बाद नहीं मिलतीं, इसलिए एक योजना हमेशा सस्ती है।",
  "t3.2":"पूछें: कीमत के अलावा क्या मायने रखता है? डेटा, अनुबंध की अवधि और जल्दी छोड़ने की लागत।",
  "t1.3":"पैक 1: {c} {u} के {a}, यानी प्रति 100 {u} {u1}। पैक 2: {d} {u} के {b}, यानी प्रति 100 {u} {u2}।",
  "t2.3":"समान मात्रा की कीमत की तुलना करें: कीमत ÷ आकार × 100। प्रति 100 {u} कम कीमत वाली बेहतर खरीद है: {W}।",
  "t3.3":"पूछें: अगर बड़े पैक का कुछ हिस्सा बेकार जाए तो क्या वह फिर भी सबसे अच्छी खरीद है?",
  "t1.4":"{a} को {r}% वार्षिक पर {n} वर्ष बचाने पर साधारण ब्याज {SI} या चक्रवृद्धि ब्याज {CI} मिलता है।",
  "t2.4":"साधारण ब्याज हर साल समान राशि जोड़ता है। चक्रवृद्धि ब्याज पिछले ब्याज पर भी ब्याज कमाता है, इसलिए आगे निकलता है: यहाँ {x} अधिक। प्रतिशत और ब्याज विषय देखें।",
  "t3.4":"पूछें: {r}% चक्रवृद्धि ब्याज पर पैसा लगभग कितने वर्षों में दोगुना होता है? (यहाँ: {y}।)",
  "t4.pocket":"कई विद्यार्थी जेब खर्च या अंशकालिक कमाई का कुछ हिस्सा बचाते हैं। गुल्लक या लक्ष्य तालिका से प्रगति दिखती है।",
  "t4.cafe":"पहली वेतन पर्ची में घंटे, प्रति घंटा दर, सकल वेतन, हर कटौती और शुद्ध वेतन होते हैं। इसे हमेशा अपने काम के घंटों से मिलाएँ।",
  "t4.phone":"दुकानें मासिक कीमत बड़े अक्षरों में लिखती हैं; असल में आप पूरे अनुबंध की कुल राशि चुकाते हैं।",
  "t4.juice":"शेल्फ़ लेबल पर अक्सर इकाई कीमत (प्रति 100 g या प्रति लीटर) लिखी होती है ताकि खरीदार जल्दी तुलना कर सकें।",
  "t4.grow":"बैंक वार्षिक दर बताते हैं। चक्रवृद्धि ब्याज जल्दी और लंबे समय तक बचत करने का इनाम देता है।",
  "t5":"अच्छी आदतें: योजना लिखें, खरीदने से पहले तुलना करें और अचानक ज़रूरत के लिए कुछ बचत रखें।",
  "q1.0":"बोर्ड पर: हर महीने आय {a}, बिल {b}, अन्य खर्च {c}। {d} बचाने में कितने महीने लगेंगे?",
  "q1.1":"बोर्ड पर: मूल वेतन {a}, डेढ़ गुनी दर पर {n} घंटे ओवरटाइम (महीने में 160 घंटे), छूट {c}, कर {r}%, राष्ट्रीय बीमा 8%, पेंशन 5%। शुद्ध वेतन ज्ञात करें।",
  "q1.2":"बोर्ड पर: योजना A शुरू में {a} और हर महीने {c}; योजना B शुरू में {b} और हर महीने {d}। {n} महीनों में कौन सस्ती है?",
  "q1.3":"बोर्ड पर: {c} {u} के {a} या {d} {u} के {b}। बेहतर खरीद कौन-सी है?",
  "q1.4":"बोर्ड पर: {a} को {r}% वार्षिक पर {n} वर्ष बचाया गया। साधारण और चक्रवृद्धि ब्याज ज्ञात करें।",
  "q2":"मूल वेतन {a} प्रति माह, साथ में डेढ़ गुनी दर पर {h} घंटे ओवरटाइम (एक महीना = 160 घंटे)। छूट 1000; उससे ऊपर के वेतन पर कर 20% और राष्ट्रीय बीमा 8%; पेंशन सकल का 5%। शुद्ध वेतन ज्ञात करें।",
  "q3":"चावल {p} kg का थैला {a} में या {q} kg का थैला {b} में मिलता है। बेहतर खरीद कौन-सी है?",
  "q4":"योजना A: शुरू में {a} और हर महीने {c}। योजना B: शुरू में कुछ नहीं और हर महीने {d}। किस महीने से योजना A सस्ती है?",
  "q5":"वेतन {a} प्रति माह; किराया और बिल {b}; खाना और यात्रा {c}। लैपटॉप के लिए {g} बचाने में कितने महीने लगेंगे?",
  "s.neg":"बचत ≤ 0: लक्ष्य कभी पूरा नहीं होगा",
  "a.months":"{n} महीने","a.never":"कभी नहीं: खर्च आय से ज़्यादा है","a.net":"शुद्ध वेतन = {v}","a.better":"{w} बेहतर खरीद है","a.cheap":"योजना {w} {g} सस्ती है","a.after":"महीने {n} से"
 },
 te:{
  "sw.note":"(అభ్యాస సంఖ్యలు, నిజమైన కరెన్సీ కాదు.)","sw.bIntro":"మీకు నెలకు వచ్చేది {a}. బిల్లులకు పోయేది {b}, ఇతర ఖర్చులు {c}. సైకిల్ కోసం పొదుపు లక్ష్యం {d}.","sw.bIdea":"<b>బడ్జెట్</b>లో వచ్చే డబ్బు, పోయే డబ్బు రాస్తాం. మిగిలింది మీ <b>పొదుపు</b>.","sw.bSave":"ప్రతి నెల పొదుపు: {a} − {b} − {c} = <b>{S}</b>.","sw.bNeg":"ఇది <b>రుణాత్మకం</b>: మీకు వచ్చేదానికంటే ఎక్కువ ఖర్చు చేస్తున్నారు (అధిక ఖర్చు).","sw.bMonths1":"లక్ష్యం ({d}) చేరడానికి నెలలు: {d} ÷ {S}, పైకి సవరిస్తే = <b>{mon}</b> నెల.","sw.bMonthsN":"లక్ష్యం ({d}) చేరడానికి నెలలు: {d} ÷ {S}, పైకి సవరిస్తే = <b>{mon}</b> నెలలు.","sw.bNever":"ప్రతి నెలా ఏమీ మిగలకపోతే లక్ష్యం <b>ఎప్పటికీ</b> చేరదు: ఖర్చు తగ్గించండి లేదా ఎక్కువ సంపాదించండి.","sw.bTry":"ప్రయత్నించండి: ఖర్చు స్లైడర్ (c) తగ్గించి, ఆకుపచ్చ పొదుపు పట్టీ పెరగడం, లక్ష్యం త్వరగా రావడం చూడండి.","sw.pIntro1":"ఒక కేఫ్‌లో మొదటి ఉద్యోగంలో నెలకు ప్రాథమిక వేతనం {a}; దానితో పాటు గంట రేటుకు 1.5 రెట్లతో ఓవర్‌టైమ్: {n} గంట.","sw.pIntroN":"ఒక కేఫ్‌లో మొదటి ఉద్యోగంలో నెలకు ప్రాథమిక వేతనం {a}; దానితో పాటు గంట రేటుకు 1.5 రెట్లతో ఓవర్‌టైమ్: {n} గంటలు.","sw.pIdea":"<b>స్థూల వేతనం</b> అంటే మీరు సంపాదించేదంతా. <b>తగ్గింపులు</b> (పన్ను, జాతీయ బీమా, పింఛను) దాని నుంచి తీసివేస్తారు. చేతికి వచ్చేది <b>నికర వేతనం</b>.","sw.pGross":"గంట రేటు: {a} ÷ 160 గంటలు {e1} {hr}. ఓవర్‌టైమ్: {n} × 1.5 × {hr} {e2} {ot}. స్థూల వేతనం {e3} <b>{G}</b>.","sw.pNet":"పన్ను లేని పరిమితి {c}; దాని పైన ఉన్న వేతనానికి పన్ను: పన్ను {T} + బీమా {NI} + పింఛను {P} ≈ {D}. నికరం = {G} − {D} {e4} <b>{Nn}</b>.","sw.pTry":"ప్రయత్నించండి: పన్ను రేటు పెంచి, గులాబీ పన్ను పట్టీ పెరగడం, ఆకుపచ్చ నికర పట్టీ తగ్గడం చూడండి.","sw.cIntro1":"ప్లాన్ A: మొదట {a}, నెలకు {c}. ప్లాన్ B: మొదట {b}, నెలకు {d}. మీరు దాన్ని ఉంచుకునే కాలం: {n} నెల.","sw.cIntroN":"ప్లాన్ A: మొదట {a}, నెలకు {c}. ప్లాన్ B: మొదట {b}, నెలకు {d}. మీరు దాన్ని ఉంచుకునే కాలం: {n} నెలలు.","sw.cIdea":"నెలవారీ ధర మాత్రమే కాదు, మొత్తం కాలానికి అయ్యే <b>మొత్తం ఖర్చు</b> పోల్చండి.","sw.cTot":"ప్లాన్ A: {a} + {c} × {n} = <b>{TA}</b>. ప్లాన్ B: {b} + {d} × {n} = <b>{TB}</b>.","sw.cSame":"రెండింటి ఖర్చు సమానం.","sw.cCheapA":"ప్లాన్ A చౌక; తేడా {x}.","sw.cCheapB":"ప్లాన్ B చౌక; తేడా {x}.","sw.cMeet":"సుమారు {be} నెలల తర్వాత రెండింటి ఖర్చు సమానమవుతుంది.","sw.cNever":"వాటి మొత్తాలు ఎప్పుడూ కలవవు.","sw.cTry":"ప్రయత్నించండి: నెలల సంఖ్య మార్చి, ఏ ప్లాన్ రేఖ కింద ముగుస్తుందో చూడండి.","sw.uIntro":"ప్యాక్ 1: {c} {u}, ధర {a}; ప్యాక్ 2: {d} {u}, ధర {b}. ఏది ఎక్కువ లాభదాయకం?","sw.uIdea":"<b>ఒకే పరిమాణం</b> ధర పోల్చండి: ప్రతి 100 {u} ధర.","sw.u1":"ప్యాక్ 1: {a} ÷ {c} × 100 ≈ {u1}.","sw.u1zero":"ప్యాక్ 1 లో పరిమాణం 0 {u}: 100 కి ధర లేదు (0 తో భాగించలేం).","sw.u2":"ప్యాక్ 2: {b} ÷ {d} × 100 ≈ {u2}.","sw.u2zero":"ప్యాక్ 2 లో పరిమాణం 0 {u}: 100 కి ధర లేదు.","sw.uSame":"రెండూ <b>సమాన విలువ</b>.","sw.uWin":"ప్యాక్ {w} <b>ఎక్కువ లాభదాయకం</b> (ప్రతి 100 {u} ధర తక్కువ), కానీ మీరు మొత్తం వాడితేనే.","sw.uTry":"ప్రయత్నించండి: ఒక ధర మార్చి, 100 కి చౌకైన పట్టీ మారడం చూడండి.","sw.iIntro1":"పొదుపులో పెట్టే మొత్తం {a}; ఏటా వడ్డీ {rt}% (శాతం: ప్రతి 100 లో), కాలం {n} సంవత్సరం.","sw.iIntroN":"పొదుపులో పెట్టే మొత్తం {a}; ఏటా వడ్డీ {rt}% (శాతం: ప్రతి 100 లో), కాలం {n} సంవత్సరాలు.","sw.iIdea":"<b>సరళ</b> వడ్డీ ప్రతి ఏడాదీ అదే మొత్తం ఇస్తుంది. <b>చక్ర</b>వడ్డీ వడ్డీ మీద కూడా వడ్డీ ఇస్తుంది, కాబట్టి వేగంగా పెరుగుతుంది.","sw.iCalc":"సరళ వడ్డీ: {a} × {rt} ÷ 100 × {n} {e} {SI}. చక్రవడ్డీ: ≈ <b>{CI}</b>, అంటే {gap} ఎక్కువ.","sw.iDbl":"చక్రవడ్డీతో డబ్బు సుమారు {dbl} సంవత్సరాల్లో రెట్టింపవుతుంది.","sw.iNo":"0% వద్ద ఏమీ పెరగదు, కాబట్టి డబ్బు ఎప్పుడూ రెట్టింపు కాదు.","sw.iTry":"ప్రయత్నించండి: సంవత్సరాలు పెంచి, చక్రవడ్డీ వక్రం సరళ వడ్డీ సరళ రేఖ నుంచి దూరంగా వెళ్లడం చూడండి.",
  "name":"వ్యక్తిగత ఆర్థికం: బడ్జెట్‌లు, వేతన పత్రాలు, ఉత్తమ కొనుగోలు, పొదుపు",
  "fsub":"పొదుపు = వచ్చే డబ్బు − పోయే డబ్బు; నికర వేతనం = స్థూల వేతనం − మినహాయింపులు; 100 కి ధర, మొత్తం ఖర్చు పోల్చండి",
  "idea":"వ్యక్తిగత ఆర్థికం అంటే డబ్బుతో రోజువారీ గణితం. బడ్జెట్‌లో వచ్చే డబ్బు, పోయే డబ్బు రాస్తాం; మిగిలింది పొదుపు. వేతన పత్రం స్థూల వేతనం నుంచి పన్ను, జాతీయ బీమా, పింఛను తీసివేసి చేతికి వచ్చే (నికర) వేతనం చూపుతుంది. ఉత్తమ కొనుగోలు కోసం ఒకే పరిమాణం (100 g లేదా 100 mL కి) ధర లేదా ఒప్పందం మొత్తం ఖర్చు పోల్చండి. ఇక్కడ అన్ని సంఖ్యలు కల్పిత అభ్యాస సంఖ్యలు, కరెన్సీ లేదు.",
  "p.a":"మొత్తం a","p.b":"మొత్తం b","p.c":"మొత్తం c","p.d":"మొత్తం d","p.r":"రేటు r","p.n":"కాలం n","p.m":"పని",
  "m0":"బడ్జెట్, పొదుపు లక్ష్యం","m1":"వేతన పత్రం: స్థూలం నుంచి నికరం","m2":"ఫోన్ ఒప్పందాలు","m3":"ఉత్తమ కొనుగోలు","m4":"పొదుపు: సరళ లేదా చక్రవడ్డీ",
  "ex.pocket":"🚲 సైకిల్ కోసం జేబు ఖర్చు పొదుపు","ex.cafe":"☕ కేఫ్‌లో మొదటి వేతన పత్రం","ex.phone":"📱 ఫోన్ ఒప్పందం లేదా సిమ్ మాత్రమే","ex.juice":"🧃 ఉత్తమ కొనుగోలు: జ్యూస్ పెట్టెలు","ex.grow":"🏦 పొదుపు లక్ష్యం: సరళ లేదా చక్రవడ్డీ",
  "v.inc":"నెలకు వచ్చే డబ్బు (a)","v.out":"బిల్లులు (b) + ఇతర ఖర్చు (c)","v.save":"నెలకు పొదుపు","v.goal":"పొదుపు లక్ష్యం (d)","v.mgoal":"లక్ష్యం చేరే నెలలు","v.after":"{n} నెలల తర్వాత పొదుపు","v.never":"ఎప్పటికీ కాదు",
  "v.basic":"మూల వేతనం (a)","v.ot":"అదనపు పని: {n} గంటలు × 1.5","v.gross":"స్థూల వేతనం","v.allow":"పన్ను రహిత మినహాయింపు (c)","v.tax":"{r}% పన్ను","v.ni":"జాతీయ బీమా 8%","v.pen":"పింఛను 5%","v.net":"నికర (చేతికి) వేతనం",
  "v.cheap":"{n} నెలల్లో చౌక","v.even":"ఈ నెల తర్వాత ఒకే ఖర్చు",
  "v.u1":"ప్యాక్ 1: 100 {u} కి ధర","v.u2":"ప్యాక్ 2: 100 {u} కి ధర","v.best":"మెరుగైన విలువ",
  "v.si":"సరళ వడ్డీ","v.ci":"చక్రవడ్డీ","v.gap":"చక్రవడ్డీ వల్ల అదనం","v.dbl":"రెట్టింపు అయ్యే సంవత్సరాలు (చక్రవడ్డీ)",
  "c.inc":"ఆదాయం","c.bills":"బిల్లులు","c.spend":"ఖర్చు","c.save":"పొదుపు","c.goal":"లక్ష్యం","c.month":"నెల {k}","c.over":"అధిక ఖర్చు!",
  "c.gross":"స్థూలం","c.tax":"పన్ను","c.ni":"జా. బీమా","c.pen":"పింఛను","c.net":"నికరం",
  "c.planA":"ప్లాన్ A","c.planB":"ప్లాన్ B","c.upfront":"ముందుగా","c.monthly":"నెలకు","c.months":"నెలలు","c.even":"ఒకే ఖర్చు","c.same":"ఒకే విలువ",
  "c.pack1":"ప్యాక్ 1","c.pack2":"ప్యాక్ 2","c.per":"100 {u} కి","c.better":"మెరుగైన కొనుగోలు","c.year":"సంవత్సరాలు",
  "c.upA":"ప్లాన్ A ముందుగా","c.moA":"ప్లాన్ A నెలకు","c.upB":"ప్లాన్ B ముందుగా","c.moB":"ప్లాన్ B నెలకు","c.pr1":"ప్యాక్ 1 ధర","c.q1":"ప్యాక్ 1 పరిమాణం","c.pr2":"ప్యాక్ 2 ధర","c.q2":"ప్యాక్ 2 పరిమాణం","c.dep":"పొదుపు చేసిన మొత్తం",
  "t1.0":"వచ్చేది {a}; పోయేది {b} + {c} = {o}. నెలకు {s} మిగులుతుంది, కాబట్టి {d} లక్ష్యానికి {g} నెలలు పడుతుంది.",
  "t1.0x":"పోయే డబ్బు ({o}) వచ్చే డబ్బు ({a}) కంటే ఎక్కువ, కాబట్టి పొదుపుకు ఏమీ మిగలదు. లక్ష్యం పెట్టే ముందు ఖర్చు తగ్గించండి లేదా ఎక్కువ సంపాదించండి.",
  "t2.0":"బడ్జెట్ ఒక ప్రణాళిక: ముందు స్థిర బిల్లులు, తర్వాత అవసరాలు, చివర కోరికలు. మిగిలినదే పొదుపు: S = I − E.",
  "t3.0":"అడగండి: ఇతర ఖర్చు ({c}) 50 తగ్గితే లక్ష్యం ఎన్ని నెలలు ముందుగా చేరుతుంది?",
  "t1.1":"స్థూల వేతనం {G} = మూల వేతనం {a} + అదనపు పని {ot}. మినహాయింపులు {D} (పన్ను {T}, జాతీయ బీమా {NI}, పింఛను {P}) తర్వాత నికర వేతనం {N}.",
  "t2.1":"పన్ను, జాతీయ బీమా పన్ను రహిత మినహాయింపు ({c}) పైన ఉన్న వేతనంపైనే; పింఛను మొత్తం స్థూల వేతనంలో భాగం. ఈ రేట్లు అభ్యాసం కోసం కల్పితం.",
  "t3.1":"అడగండి: స్థూల వేతనం 100 పెరిగితే చేతికి వచ్చే వేతనం 100 కంటే తక్కువ ఎందుకు పెరుగుతుంది?",
  "t1.2":"{n} నెలల తర్వాత ప్లాన్ A ఖర్చు {A}, ప్లాన్ B ఖర్చు {B}; కాబట్టి ప్లాన్ {w} {gp} చౌక.",
  "t1.2s":"{n} నెలల తర్వాత రెండు ప్లాన్‌ల ఖర్చు ఒకటే: {A}.",
  "t2.2":"మొత్తం ఖర్చు = ముందస్తు ఖర్చు + నెలవారీ ఖర్చు × నెలలు. రెండు రేఖలు సుమారు నెల {be} వద్ద కలుస్తాయి: దానికి ముందు ఒక ప్లాన్ చౌక, తర్వాత మరొకటి.",
  "t2.2n":"మొత్తం ఖర్చు = ముందస్తు ఖర్చు + నెలవారీ ఖర్చు × నెలలు. ఈ రేఖలు నెల 0 తర్వాత కలవవు, కాబట్టి ఒక ప్లాన్ ఎప్పుడూ చౌక.",
  "t3.2":"అడగండి: ధర కాకుండా ఇంకేం ముఖ్యం? డేటా, ఒప్పంద కాలం, ముందే వదిలితే ఖర్చు.",
  "t1.3":"ప్యాక్ 1: {c} {u} కి {a}, అంటే 100 {u} కి {u1}. ప్యాక్ 2: {d} {u} కి {b}, అంటే 100 {u} కి {u2}.",
  "t2.3":"ఒకే పరిమాణం ధర పోల్చండి: ధర ÷ పరిమాణం × 100. 100 {u} కి తక్కువ ధర ఉన్నదే మెరుగైన కొనుగోలు: {W}.",
  "t3.3":"అడగండి: పెద్ద ప్యాక్‌లో కొంత వృథా అయితే అది ఇంకా ఉత్తమ కొనుగోలేనా?",
  "t1.4":"{a} ని ఏటా {r}% వద్ద {n} సంవత్సరాలు పొదుపు చేస్తే సరళ వడ్డీ {SI} లేదా చక్రవడ్డీ {CI} వస్తుంది.",
  "t2.4":"సరళ వడ్డీ ప్రతి ఏటా ఒకే మొత్తం కలుపుతుంది. చక్రవడ్డీ ముందటి వడ్డీపై కూడా వడ్డీ సంపాదిస్తుంది, కాబట్టి ముందుకెళ్తుంది: ఇక్కడ {x} ఎక్కువ. శాతాలు, వడ్డీ అంశం చూడండి.",
  "t3.4":"అడగండి: {r}% చక్రవడ్డీ వద్ద డబ్బు సుమారు ఎన్ని సంవత్సరాల్లో రెట్టింపవుతుంది? (ఇక్కడ: {y}.)",
  "t4.pocket":"చాలా మంది విద్యార్థులు జేబు ఖర్చు లేదా పార్ట్‌టైమ్ సంపాదనలో కొంత పొదుపు చేస్తారు. హుండీ లేదా లక్ష్య పట్టిక పురోగతిని చూపుతుంది.",
  "t4.cafe":"మొదటి వేతన పత్రంలో గంటలు, గంటకు రేటు, స్థూల వేతనం, ప్రతి మినహాయింపు, నికర వేతనం ఉంటాయి. దాన్ని ఎప్పుడూ మీ పని గంటలతో సరిచూడండి.",
  "t4.phone":"దుకాణాలు నెలవారీ ధరను పెద్ద అక్షరాల్లో రాస్తాయి; మీరు నిజంగా కట్టేది ఒప్పందం మొత్తం ఖర్చు.",
  "t4.juice":"అలమర లేబుళ్లపై తరచూ యూనిట్ ధర (100 g కి లేదా లీటరుకు) ఉంటుంది, కొనేవారు త్వరగా పోల్చడానికి.",
  "t4.grow":"బ్యాంకులు వార్షిక రేటు చెబుతాయి. చక్రవడ్డీ త్వరగా, ఎక్కువ కాలం పొదుపు చేసినవారికి లాభం.",
  "t5":"మంచి అలవాట్లు: ప్రణాళిక రాయండి, కొనేముందు పోల్చండి, అనుకోని అవసరాలకు కొంత పొదుపు ఉంచండి.",
  "q1.0":"బోర్డుపై: నెలకు వచ్చేది {a}, బిల్లులు {b}, ఇతర ఖర్చు {c}. {d} పొదుపుకు ఎన్ని నెలలు?",
  "q1.1":"బోర్డుపై: మూల వేతనం {a}, ఒకటిన్నర రెట్లు రేటుతో {n} గంటల అదనపు పని (నెలకు 160 గంటలు), మినహాయింపు {c}, పన్ను {r}%, జాతీయ బీమా 8%, పింఛను 5%. నికర వేతనం కనుగొనండి.",
  "q1.2":"బోర్డుపై: ప్లాన్ A ముందుగా {a}, నెలకు {c}; ప్లాన్ B ముందుగా {b}, నెలకు {d}. {n} నెలల్లో ఏది చౌక?",
  "q1.3":"బోర్డుపై: {c} {u} కి {a} లేదా {d} {u} కి {b}. ఏది మెరుగైన కొనుగోలు?",
  "q1.4":"బోర్డుపై: {a} ని ఏటా {r}% వద్ద {n} సంవత్సరాలు పొదుపు చేశారు. సరళ వడ్డీ, చక్రవడ్డీ కనుగొనండి.",
  "q2":"మూల వేతనం నెలకు {a}, ఒకటిన్నర రెట్లు రేటుతో {h} గంటల అదనపు పని (ఒక నెల = 160 గంటలు). మినహాయింపు 1000; దాని పైన పన్ను 20%, జాతీయ బీమా 8%; పింఛను స్థూలంలో 5%. నికర వేతనం కనుగొనండి.",
  "q3":"బియ్యం {p} kg సంచి {a} కి లేదా {q} kg సంచి {b} కి. ఏది మెరుగైన కొనుగోలు?",
  "q4":"ప్లాన్ A: ముందుగా {a}, నెలకు {c}. ప్లాన్ B: ముందుగా ఏమీ లేదు, నెలకు {d}. ఏ నెల నుంచి ప్లాన్ A చౌక?",
  "q5":"వేతనం నెలకు {a}; అద్దె, బిల్లులు {b}; ఆహారం, ప్రయాణం {c}. ల్యాప్‌టాప్ కోసం {g} పొదుపుకు ఎన్ని నెలలు?",
  "s.neg":"పొదుపు ≤ 0: లక్ష్యం ఎప్పటికీ చేరదు",
  "a.months":"{n} నెలలు","a.never":"ఎప్పటికీ కాదు: ఖర్చు ఆదాయం కంటే ఎక్కువ","a.net":"నికర వేతనం = {v}","a.better":"{w} మెరుగైన కొనుగోలు","a.cheap":"ప్లాన్ {w} {g} చౌక","a.after":"నెల {n} నుంచి"
 },
 ta:{
  "sw.note":"(பயிற்சி எண்கள், உண்மையான நாணயம் இல்லை.)","sw.bIntro":"உங்களுக்கு மாதம் வருவது {a}. கட்டணங்களுக்குப் போவது {b}, மற்ற செலவுகள் {c}. மிதிவண்டிக்கான சேமிப்பு இலக்கு {d}.","sw.bIdea":"<b>வரவு செலவுத் திட்டத்தில்</b> வரும் பணமும் போகும் பணமும் எழுதப்படும். மீதி உங்கள் <b>சேமிப்பு</b>.","sw.bSave":"ஒவ்வொரு மாதச் சேமிப்பு: {a} − {b} − {c} = <b>{S}</b>.","sw.bNeg":"இது <b>எதிர்மறை</b>: வருவதை விட அதிகமாகச் செலவிடுகிறீர்கள் (மிகைச் செலவு).","sw.bMonths1":"இலக்கை ({d}) அடைய மாதங்கள்: {d} ÷ {S}, மேல்நோக்கி முழுமையாக்கினால் = <b>{mon}</b> மாதம்.","sw.bMonthsN":"இலக்கை ({d}) அடைய மாதங்கள்: {d} ÷ {S}, மேல்நோக்கி முழுமையாக்கினால் = <b>{mon}</b> மாதங்கள்.","sw.bNever":"ஒவ்வொரு மாதமும் எதுவும் மிஞ்சாவிட்டால் இலக்கை <b>ஒருபோதும்</b> அடைய முடியாது: செலவைக் குறையுங்கள் அல்லது அதிகம் சம்பாதியுங்கள்.","sw.bTry":"முயன்று பாருங்கள்: செலவு நகர்த்தியை (c) குறைத்து, பச்சைச் சேமிப்புப் பட்டை வளர்வதையும் இலக்கு விரைவில் வருவதையும் பாருங்கள்.","sw.pIntro1":"ஒரு கஃபேயில் முதல் வேலையில் மாத அடிப்படை ஊதியம் {a}; அதனுடன் மணி நேர விகிதத்தின் 1.5 மடங்கில் கூடுதல் நேரம்: {n} மணி.","sw.pIntroN":"ஒரு கஃபேயில் முதல் வேலையில் மாத அடிப்படை ஊதியம் {a}; அதனுடன் மணி நேர விகிதத்தின் 1.5 மடங்கில் கூடுதல் நேரம்: {n} மணி.","sw.pIdea":"<b>மொத்த ஊதியம்</b> என்பது நீங்கள் சம்பாதிப்பது முழுவதும். <b>பிடித்தங்கள்</b> (வரி, தேசியக் காப்பீடு, ஓய்வூதியம்) அதிலிருந்து கழிக்கப்படும். கைக்கு வருவது <b>நிகர ஊதியம்</b>.","sw.pGross":"மணி நேர விகிதம்: {a} ÷ 160 மணி {e1} {hr}. கூடுதல் நேரம்: {n} × 1.5 × {hr} {e2} {ot}. மொத்த ஊதியம் {e3} <b>{G}</b>.","sw.pNet":"வரியில்லா வரம்பு {c}; அதற்கு மேலுள்ள ஊதியத்துக்கு வரி: வரி {T} + காப்பீடு {NI} + ஓய்வூதியம் {P} ≈ {D}. நிகரம் = {G} − {D} {e4} <b>{Nn}</b>.","sw.pTry":"முயன்று பாருங்கள்: வரி விகிதத்தைக் கூட்டி, இளஞ்சிவப்பு வரிப் பட்டை வளர்வதையும் பச்சை நிகரப் பட்டை சுருங்குவதையும் பாருங்கள்.","sw.cIntro1":"திட்டம் A: தொடக்கத்தில் {a}, மாதம் {c}. திட்டம் B: தொடக்கத்தில் {b}, மாதம் {d}. நீங்கள் வைத்திருக்கும் காலம்: {n} மாதம்.","sw.cIntroN":"திட்டம் A: தொடக்கத்தில் {a}, மாதம் {c}. திட்டம் B: தொடக்கத்தில் {b}, மாதம் {d}. நீங்கள் வைத்திருக்கும் காலம்: {n} மாதங்கள்.","sw.cIdea":"மாத விலையை மட்டும் அல்ல, முழுக் காலத்துக்கான <b>மொத்தச் செலவை</b> ஒப்பிடுங்கள்.","sw.cTot":"திட்டம் A: {a} + {c} × {n} = <b>{TA}</b>. திட்டம் B: {b} + {d} × {n} = <b>{TB}</b>.","sw.cSame":"இரண்டின் செலவும் சமம்.","sw.cCheapA":"திட்டம் A மலிவு; வேறுபாடு {x}.","sw.cCheapB":"திட்டம் B மலிவு; வேறுபாடு {x}.","sw.cMeet":"சுமார் {be} மாதங்களுக்குப் பின் இரண்டின் செலவும் சமமாகும்.","sw.cNever":"அவற்றின் மொத்தங்கள் ஒருபோதும் சந்திக்காது.","sw.cTry":"முயன்று பாருங்கள்: மாதங்களின் எண்ணிக்கையை மாற்றி, எந்தத் திட்டத்தின் கோடு கீழே முடிகிறது எனப் பாருங்கள்.","sw.uIntro":"பொதி 1: {c} {u}, விலை {a}; பொதி 2: {d} {u}, விலை {b}. எது சிக்கனமானது?","sw.uIdea":"<b>ஒரே அளவின்</b> விலையை ஒப்பிடுங்கள்: ஒவ்வொரு 100 {u} அளவின் விலை.","sw.u1":"பொதி 1: {a} ÷ {c} × 100 ≈ {u1}.","sw.u1zero":"பொதி 1 இல் அளவு 0 {u}: 100 க்கான விலை இல்லை (0 ஆல் வகுக்க முடியாது).","sw.u2":"பொதி 2: {b} ÷ {d} × 100 ≈ {u2}.","sw.u2zero":"பொதி 2 இல் அளவு 0 {u}: 100 க்கான விலை இல்லை.","sw.uSame":"இரண்டும் <b>சம மதிப்பு</b>.","sw.uWin":"பொதி {w} <b>சிக்கனமானது</b> (ஒவ்வொரு 100 {u} அளவுக்கும் குறைந்த விலை), ஆனால் முழுவதும் பயன்படுத்தினால் மட்டுமே.","sw.uTry":"முயன்று பாருங்கள்: ஒரு விலையை மாற்றி, 100 க்கு மலிவான பட்டை மாறுவதைப் பாருங்கள்.","sw.iIntro1":"சேமிப்புத் தொகை {a}; ஆண்டு வட்டி {rt}% (சதவீதம்: ஒவ்வொரு 100 இலும்); காலம் {n} ஆண்டு.","sw.iIntroN":"சேமிப்புத் தொகை {a}; ஆண்டு வட்டி {rt}% (சதவீதம்: ஒவ்வொரு 100 இலும்); காலம் {n} ஆண்டுகள்.","sw.iIdea":"<b>தனி</b>வட்டி ஒவ்வோர் ஆண்டும் அதே தொகையைத் தரும். <b>கூட்டு</b>வட்டி வட்டிக்கும் வட்டி தரும், எனவே வேகமாக வளரும்.","sw.iCalc":"தனிவட்டி: {a} × {rt} ÷ 100 × {n} {e} {SI}. கூட்டுவட்டி: ≈ <b>{CI}</b>, அதாவது {gap} அதிகம்.","sw.iDbl":"கூட்டுவட்டியில் பணம் சுமார் {dbl} ஆண்டுகளில் இருமடங்காகும்.","sw.iNo":"0% இல் எதுவும் வளராது, எனவே பணம் ஒருபோதும் இருமடங்காகாது.","sw.iTry":"முயன்று பாருங்கள்: ஆண்டுகளைக் கூட்டி, கூட்டுவட்டி வளைவு தனிவட்டியின் நேர்கோட்டிலிருந்து விலகிச் செல்வதைப் பாருங்கள்.",
  "name":"தனிநபர் நிதி: வரவு செலவுத் திட்டம், சம்பளச் சீட்டு, சிறந்த வாங்குதல், சேமிப்பு",
  "fsub":"சேமிப்பு = வரும் பணம் − போகும் பணம்; நிகர ஊதியம் = மொத்த ஊதியம் − பிடித்தங்கள்; 100 க்கான விலையையும் மொத்தச் செலவையும் ஒப்பிடுக",
  "idea":"தனிநபர் நிதி என்பது பணத்துடன் அன்றாடக் கணிதம். வரவு செலவுத் திட்டத்தில் வரும் பணமும் போகும் பணமும் எழுதப்படும்; மீதி சேமிப்பு. சம்பளச் சீட்டு மொத்த ஊதியத்திலிருந்து வரி, தேசியக் காப்பீடு, ஓய்வூதியம் கழித்து கைக்கு வரும் (நிகர) ஊதியத்தைக் காட்டும். சிறந்த வாங்குதலுக்கு ஒரே அளவின் (100 g அல்லது 100 mL க்கு) விலையை அல்லது முழு ஒப்பந்தத்தின் மொத்தச் செலவை ஒப்பிடுக. இங்குள்ள எண்கள் அனைத்தும் கற்பனைப் பயிற்சி எண்கள், நாணயம் இல்லை.",
  "p.a":"தொகை a","p.b":"தொகை b","p.c":"தொகை c","p.d":"தொகை d","p.r":"வீதம் r","p.n":"காலம் n","p.m":"பணி",
  "m0":"வரவு செலவுத் திட்டமும் சேமிப்பு இலக்கும்","m1":"சம்பளச் சீட்டு: மொத்தத்திலிருந்து நிகரம்","m2":"கைபேசி ஒப்பந்தங்கள்","m3":"சிறந்த வாங்குதல்","m4":"சேமிப்பு: தனிவட்டி அல்லது கூட்டுவட்டி",
  "ex.pocket":"🚲 மிதிவண்டிக்குக் கைச்செலவுப் பணம் சேமித்தல்","ex.cafe":"☕ சிற்றுண்டியகத்தில் முதல் சம்பளச் சீட்டு","ex.phone":"📱 கைபேசி ஒப்பந்தம் அல்லது சிம் மட்டும்","ex.juice":"🧃 சிறந்த வாங்குதல்: பழச்சாறு அட்டைப்பெட்டிகள்","ex.grow":"🏦 சேமிப்பு இலக்கு: தனிவட்டி அல்லது கூட்டுவட்டி",
  "v.inc":"மாதம் வரும் பணம் (a)","v.out":"கட்டணங்கள் (b) + பிற செலவு (c)","v.save":"மாதச் சேமிப்பு","v.goal":"சேமிப்பு இலக்கு (d)","v.mgoal":"இலக்கை அடைய மாதங்கள்","v.after":"{n} மாதங்களுக்குப் பின் சேமிப்பு","v.never":"ஒருபோதும் இல்லை",
  "v.basic":"அடிப்படை ஊதியம் (a)","v.ot":"கூடுதல் நேரம்: {n} மணி × 1.5","v.gross":"மொத்த ஊதியம்","v.allow":"வரியில்லாத் தள்ளுபடி (c)","v.tax":"{r}% வரி","v.ni":"தேசியக் காப்பீடு 8%","v.pen":"ஓய்வூதியம் 5%","v.net":"நிகர (கைக்கு வரும்) ஊதியம்",
  "v.cheap":"{n} மாதங்களில் மலிவு","v.even":"இந்த மாதத்துக்குப் பின் சம செலவு",
  "v.u1":"பொதி 1: 100 {u} க்கு விலை","v.u2":"பொதி 2: 100 {u} க்கு விலை","v.best":"சிறந்த மதிப்பு",
  "v.si":"தனிவட்டி","v.ci":"கூட்டுவட்டி","v.gap":"கூட்டுவட்டியால் கூடுதல்","v.dbl":"இரட்டிப்பாக ஆண்டுகள் (கூட்டுவட்டி)",
  "c.inc":"வரவு","c.bills":"கட்டணங்கள்","c.spend":"செலவு","c.save":"சேமிப்பு","c.goal":"இலக்கு","c.month":"மாதம் {k}","c.over":"அதிகச் செலவு!",
  "c.gross":"மொத்தம்","c.tax":"வரி","c.ni":"தே. காப்பீடு","c.pen":"ஓய்வூதியம்","c.net":"நிகரம்",
  "c.planA":"திட்டம் A","c.planB":"திட்டம் B","c.upfront":"முன்பணம்","c.monthly":"மாதத்துக்கு","c.months":"மாதங்கள்","c.even":"சம செலவு","c.same":"சம மதிப்பு",
  "c.pack1":"பொதி 1","c.pack2":"பொதி 2","c.per":"100 {u} க்கு","c.better":"சிறந்த வாங்குதல்","c.year":"ஆண்டுகள்",
  "c.upA":"திட்டம் A முன்பணம்","c.moA":"திட்டம் A மாதத்துக்கு","c.upB":"திட்டம் B முன்பணம்","c.moB":"திட்டம் B மாதத்துக்கு","c.pr1":"பொதி 1 விலை","c.q1":"பொதி 1 அளவு","c.pr2":"பொதி 2 விலை","c.q2":"பொதி 2 அளவு","c.dep":"சேமித்த தொகை",
  "t1.0":"வரவு {a}; செலவு {b} + {c} = {o}. மாதம் {s} மிஞ்சுகிறது, எனவே {d} இலக்குக்கு {g} மாதங்கள் ஆகும்.",
  "t1.0x":"செலவு ({o}) வரவை ({a}) விட அதிகம், எனவே சேமிக்க எதுவும் மிஞ்சாது. இலக்கு வைக்கும் முன் செலவைக் குறையுங்கள் அல்லது அதிகம் சம்பாதியுங்கள்.",
  "t2.0":"வரவு செலவுத் திட்டம் ஒரு திட்டம்: முதலில் நிலையான கட்டணங்கள், பின் தேவைகள், கடைசியில் விருப்பங்கள். மீதியே சேமிப்பு: S = I − E.",
  "t3.0":"கேளுங்கள்: பிற செலவு ({c}) 50 குறைந்தால் இலக்கு எத்தனை மாதம் முன்னதாக எட்டப்படும்?",
  "t1.1":"மொத்த ஊதியம் {G} = அடிப்படை ஊதியம் {a} + கூடுதல் நேரம் {ot}. பிடித்தங்கள் {D} (வரி {T}, தேசியக் காப்பீடு {NI}, ஓய்வூதியம் {P}) போக நிகர ஊதியம் {N}.",
  "t2.1":"வரியும் தேசியக் காப்பீடும் வரியில்லாத் தள்ளுபடிக்கு ({c}) மேல் உள்ள ஊதியத்தில் மட்டும்; ஓய்வூதியம் முழு மொத்த ஊதியத்தின் பங்கு. இந்த வீதங்கள் பயிற்சிக்கான கற்பனை.",
  "t3.1":"கேளுங்கள்: மொத்த ஊதியம் 100 உயர்ந்தால் கைக்கு வரும் ஊதியம் 100 க்கும் குறைவாக ஏன் உயர்கிறது?",
  "t1.2":"{n} மாதங்களுக்குப் பின் திட்டம் A செலவு {A}, திட்டம் B செலவு {B}; எனவே திட்டம் {w} {gp} மலிவு.",
  "t1.2s":"{n} மாதங்களுக்குப் பின் இரு திட்டங்களும் சம செலவு: {A}.",
  "t2.2":"மொத்தச் செலவு = முன்பணம் + மாதக் கட்டணம் × மாதங்கள். இரு கோடுகளும் சுமார் மாதம் {be} இல் சந்திக்கின்றன: அதற்கு முன் ஒரு திட்டம் மலிவு, பின் மற்றொன்று.",
  "t2.2n":"மொத்தச் செலவு = முன்பணம் + மாதக் கட்டணம் × மாதங்கள். இக்கோடுகள் மாதம் 0 க்குப் பின் சந்திப்பதில்லை, எனவே ஒரு திட்டம் எப்போதும் மலிவு.",
  "t3.2":"கேளுங்கள்: விலையைத் தவிர எது முக்கியம்? தரவு, ஒப்பந்தக் காலம், முன்கூட்டியே விலகும் செலவு.",
  "t1.3":"பொதி 1: {c} {u} க்கு {a}, அதாவது 100 {u} க்கு {u1}. பொதி 2: {d} {u} க்கு {b}, அதாவது 100 {u} க்கு {u2}.",
  "t2.3":"ஒரே அளவின் விலையை ஒப்பிடுக: விலை ÷ அளவு × 100. 100 {u} க்குக் குறைந்த விலையே சிறந்த வாங்குதல்: {W}.",
  "t3.3":"கேளுங்கள்: பெரிய பொதியில் ஒரு பகுதி வீணானால் அது இன்னும் சிறந்த வாங்குதலா?",
  "t1.4":"{a} ஐ ஆண்டுக்கு {r}% இல் {n} ஆண்டுகள் சேமித்தால் தனிவட்டி {SI} அல்லது கூட்டுவட்டி {CI} கிடைக்கும்.",
  "t2.4":"தனிவட்டி ஒவ்வோர் ஆண்டும் அதே தொகையைச் சேர்க்கிறது. கூட்டுவட்டி முந்தைய வட்டிக்கும் வட்டி ஈட்டுவதால் முன்னேறுகிறது: இங்கே {x} அதிகம். சதவீதமும் வட்டியும் தலைப்பைப் பாருங்கள்.",
  "t3.4":"கேளுங்கள்: {r}% கூட்டுவட்டியில் பணம் ஏறக்குறைய எத்தனை ஆண்டுகளில் இரட்டிப்பாகும்? (இங்கே: {y}.)",
  "t4.pocket":"பல மாணவர்கள் கைச்செலவுப் பணம் அல்லது பகுதிநேர வருமானத்தில் ஒரு பங்கைச் சேமிக்கிறார்கள். உண்டியல் அல்லது இலக்கு அட்டவணை முன்னேற்றத்தைக் காட்டும்.",
  "t4.cafe":"முதல் சம்பளச் சீட்டில் மணிநேரம், மணிக்கான வீதம், மொத்த ஊதியம், ஒவ்வொரு பிடித்தமும் நிகர ஊதியமும் இருக்கும். அதை எப்போதும் உங்கள் வேலை நேரத்துடன் சரிபாருங்கள்.",
  "t4.phone":"கடைகள் மாத விலையைப் பெரிய எழுத்தில் எழுதுகின்றன; உண்மையில் நீங்கள் செலுத்துவது முழு ஒப்பந்தத்தின் மொத்தம்.",
  "t4.juice":"அலமாரி விலைச்சீட்டுகள் பெரும்பாலும் அலகு விலையை (100 g க்கு அல்லது லிட்டருக்கு) காட்டுகின்றன, வாங்குபவர் விரைவாக ஒப்பிட.",
  "t4.grow":"வங்கிகள் ஆண்டு வீதத்தைச் சொல்கின்றன. கூட்டுவட்டி சீக்கிரம், நீண்ட காலம் சேமிப்பவருக்கு வெகுமதி.",
  "t5":"நல்ல பழக்கங்கள்: திட்டத்தை எழுதுங்கள், வாங்கும் முன் ஒப்பிடுங்கள், எதிர்பாராத தேவைக்குக் கொஞ்சம் சேமிப்பு வையுங்கள்.",
  "q1.0":"பலகையில்: மாதம் வரவு {a}, கட்டணங்கள் {b}, பிற செலவு {c}. {d} சேமிக்க எத்தனை மாதங்கள்?",
  "q1.1":"பலகையில்: அடிப்படை ஊதியம் {a}, ஒன்றரை மடங்கு வீதத்தில் {n} மணி கூடுதல் நேரம் (மாதம் 160 மணி), தள்ளுபடி {c}, வரி {r}%, தேசியக் காப்பீடு 8%, ஓய்வூதியம் 5%. நிகர ஊதியம் காண்க.",
  "q1.2":"பலகையில்: திட்டம் A முன்பணம் {a}, மாதம் {c}; திட்டம் B முன்பணம் {b}, மாதம் {d}. {n} மாதங்களில் எது மலிவு?",
  "q1.3":"பலகையில்: {c} {u} க்கு {a} அல்லது {d} {u} க்கு {b}. எது சிறந்த வாங்குதல்?",
  "q1.4":"பலகையில்: {a} ஐ ஆண்டுக்கு {r}% இல் {n} ஆண்டுகள் சேமிக்கிறோம். தனிவட்டியும் கூட்டுவட்டியும் காண்க.",
  "q2":"அடிப்படை ஊதியம் மாதம் {a}, ஒன்றரை மடங்கு வீதத்தில் {h} மணி கூடுதல் நேரம் (ஒரு மாதம் = 160 மணி). தள்ளுபடி 1000; அதற்கு மேல் வரி 20%, தேசியக் காப்பீடு 8%; ஓய்வூதியம் மொத்தத்தில் 5%. நிகர ஊதியம் காண்க.",
  "q3":"அரிசி {p} kg பை {a} க்கு அல்லது {q} kg பை {b} க்கு. எது சிறந்த வாங்குதல்?",
  "q4":"திட்டம் A: முன்பணம் {a}, மாதம் {c}. திட்டம் B: முன்பணம் இல்லை, மாதம் {d}. எந்த மாதத்திலிருந்து திட்டம் A மலிவு?",
  "q5":"ஊதியம் மாதம் {a}; வாடகையும் கட்டணங்களும் {b}; உணவும் பயணமும் {c}. மடிக்கணினிக்கு {g} சேமிக்க எத்தனை மாதங்கள்?",
  "s.neg":"சேமிப்பு ≤ 0: இலக்கு ஒருபோதும் எட்டப்படாது",
  "a.months":"{n} மாதங்கள்","a.never":"ஒருபோதும் இல்லை: செலவு வரவை விட அதிகம்","a.net":"நிகர ஊதியம் = {v}","a.better":"{w} சிறந்த வாங்குதல்","a.cheap":"திட்டம் {w} {g} மலிவு","a.after":"மாதம் {n} முதல்"
 },
 kn:{
  "sw.note":"(ಅಭ್ಯಾಸದ ಸಂಖ್ಯೆಗಳು, ನಿಜವಾದ ಕರೆನ್ಸಿ ಅಲ್ಲ.)","sw.bIntro":"ನಿಮಗೆ ತಿಂಗಳಿಗೆ ಬರುವುದು {a}. ಬಿಲ್‌ಗಳಿಗೆ ಹೋಗುವುದು {b}, ಇತರ ಖರ್ಚು {c}. ಸೈಕಲ್‌ಗಾಗಿ ಉಳಿತಾಯದ ಗುರಿ {d}.","sw.bIdea":"<b>ಆಯವ್ಯಯದಲ್ಲಿ</b> ಬರುವ ಹಣ ಮತ್ತು ಹೋಗುವ ಹಣ ಬರೆಯುತ್ತೇವೆ. ಉಳಿದದ್ದು ನಿಮ್ಮ <b>ಉಳಿತಾಯ</b>.","sw.bSave":"ಪ್ರತಿ ತಿಂಗಳ ಉಳಿತಾಯ: {a} − {b} − {c} = <b>{S}</b>.","sw.bNeg":"ಇದು <b>ಋಣಾತ್ಮಕ</b>: ನಿಮಗೆ ಬರುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುತ್ತಿದ್ದೀರಿ (ಅತಿ ಖರ್ಚು).","sw.bMonths1":"ಗುರಿ ({d}) ತಲುಪಲು ತಿಂಗಳುಗಳು: {d} ÷ {S}, ಮೇಲಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದರೆ = <b>{mon}</b> ತಿಂಗಳು.","sw.bMonthsN":"ಗುರಿ ({d}) ತಲುಪಲು ತಿಂಗಳುಗಳು: {d} ÷ {S}, ಮೇಲಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದರೆ = <b>{mon}</b> ತಿಂಗಳುಗಳು.","sw.bNever":"ಪ್ರತಿ ತಿಂಗಳು ಏನೂ ಉಳಿಯದಿದ್ದರೆ ಗುರಿ <b>ಎಂದಿಗೂ</b> ತಲುಪುವುದಿಲ್ಲ: ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ಹೆಚ್ಚು ಗಳಿಸಿ.","sw.bTry":"ಪ್ರಯತ್ನಿಸಿ: ಖರ್ಚಿನ ಸ್ಲೈಡರ್ (c) ಇಳಿಸಿ, ಹಸಿರು ಉಳಿತಾಯ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ಮತ್ತು ಗುರಿ ಬೇಗ ಬರುವುದನ್ನು ನೋಡಿ.","sw.pIntro1":"ಒಂದು ಕೆಫೆಯ ಮೊದಲ ಕೆಲಸದಲ್ಲಿ ತಿಂಗಳ ಮೂಲ ವೇತನ {a}; ಜೊತೆಗೆ ಗಂಟೆ ದರದ 1.5 ಪಟ್ಟಿನಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಸಮಯ: {n} ಗಂಟೆ.","sw.pIntroN":"ಒಂದು ಕೆಫೆಯ ಮೊದಲ ಕೆಲಸದಲ್ಲಿ ತಿಂಗಳ ಮೂಲ ವೇತನ {a}; ಜೊತೆಗೆ ಗಂಟೆ ದರದ 1.5 ಪಟ್ಟಿನಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಸಮಯ: {n} ಗಂಟೆಗಳು.","sw.pIdea":"<b>ಒಟ್ಟು ವೇತನ</b> ಎಂದರೆ ನೀವು ಗಳಿಸುವುದೆಲ್ಲ. <b>ಕಡಿತಗಳು</b> (ತೆರಿಗೆ, ರಾಷ್ಟ್ರೀಯ ವಿಮೆ, ಪಿಂಚಣಿ) ಅದರಿಂದ ಕಳೆಯಲ್ಪಡುತ್ತವೆ. ಕೈಗೆ ಬರುವುದು <b>ನಿವ್ವಳ ವೇತನ</b>.","sw.pGross":"ಗಂಟೆ ದರ: {a} ÷ 160 ಗಂಟೆ {e1} {hr}. ಹೆಚ್ಚುವರಿ ಸಮಯ: {n} × 1.5 × {hr} {e2} {ot}. ಒಟ್ಟು ವೇತನ {e3} <b>{G}</b>.","sw.pNet":"ತೆರಿಗೆ ರಹಿತ ಮಿತಿ {c}; ಅದಕ್ಕಿಂತ ಮೇಲಿನ ವೇತನಕ್ಕೆ ತೆರಿಗೆ: ತೆರಿಗೆ {T} + ವಿಮೆ {NI} + ಪಿಂಚಣಿ {P} ≈ {D}. ನಿವ್ವಳ = {G} − {D} {e4} <b>{Nn}</b>.","sw.pTry":"ಪ್ರಯತ್ನಿಸಿ: ತೆರಿಗೆ ದರ ಹೆಚ್ಚಿಸಿ, ಗುಲಾಬಿ ತೆರಿಗೆ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ಮತ್ತು ಹಸಿರು ನಿವ್ವಳ ಪಟ್ಟಿ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.cIntro1":"ಯೋಜನೆ A: ಮೊದಲು {a}, ತಿಂಗಳಿಗೆ {c}. ಯೋಜನೆ B: ಮೊದಲು {b}, ತಿಂಗಳಿಗೆ {d}. ನೀವು ಇಟ್ಟುಕೊಳ್ಳುವ ಅವಧಿ: {n} ತಿಂಗಳು.","sw.cIntroN":"ಯೋಜನೆ A: ಮೊದಲು {a}, ತಿಂಗಳಿಗೆ {c}. ಯೋಜನೆ B: ಮೊದಲು {b}, ತಿಂಗಳಿಗೆ {d}. ನೀವು ಇಟ್ಟುಕೊಳ್ಳುವ ಅವಧಿ: {n} ತಿಂಗಳುಗಳು.","sw.cIdea":"ತಿಂಗಳ ಬೆಲೆ ಮಾತ್ರವಲ್ಲ, ಇಡೀ ಅವಧಿಯ <b>ಒಟ್ಟು ವೆಚ್ಚ</b> ಹೋಲಿಸಿ.","sw.cTot":"ಯೋಜನೆ A: {a} + {c} × {n} = <b>{TA}</b>. ಯೋಜನೆ B: {b} + {d} × {n} = <b>{TB}</b>.","sw.cSame":"ಎರಡರ ವೆಚ್ಚವೂ ಸಮ.","sw.cCheapA":"ಯೋಜನೆ A ಅಗ್ಗ; ವ್ಯತ್ಯಾಸ {x}.","sw.cCheapB":"ಯೋಜನೆ B ಅಗ್ಗ; ವ್ಯತ್ಯಾಸ {x}.","sw.cMeet":"ಸುಮಾರು {be} ತಿಂಗಳ ನಂತರ ಎರಡರ ವೆಚ್ಚವೂ ಸಮವಾಗುತ್ತದೆ.","sw.cNever":"ಅವುಗಳ ಒಟ್ಟು ಮೊತ್ತಗಳು ಎಂದಿಗೂ ಸೇರುವುದಿಲ್ಲ.","sw.cTry":"ಪ್ರಯತ್ನಿಸಿ: ತಿಂಗಳುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಯಾವ ಯೋಜನೆಯ ರೇಖೆ ಕೆಳಗೆ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ ಎಂದು ನೋಡಿ.","sw.uIntro":"ಪ್ಯಾಕ್ 1: {c} {u}, ಬೆಲೆ {a}; ಪ್ಯಾಕ್ 2: {d} {u}, ಬೆಲೆ {b}. ಯಾವುದು ಹೆಚ್ಚು ಲಾಭದಾಯಕ?","sw.uIdea":"<b>ಒಂದೇ ಪ್ರಮಾಣದ</b> ಬೆಲೆ ಹೋಲಿಸಿ: ಪ್ರತಿ 100 {u} ಬೆಲೆ.","sw.u1":"ಪ್ಯಾಕ್ 1: {a} ÷ {c} × 100 ≈ {u1}.","sw.u1zero":"ಪ್ಯಾಕ್ 1 ರಲ್ಲಿ ಪ್ರಮಾಣ 0 {u}: 100 ಕ್ಕೆ ಬೆಲೆ ಇಲ್ಲ (0 ಯಿಂದ ಭಾಗಿಸಲಾಗದು).","sw.u2":"ಪ್ಯಾಕ್ 2: {b} ÷ {d} × 100 ≈ {u2}.","sw.u2zero":"ಪ್ಯಾಕ್ 2 ರಲ್ಲಿ ಪ್ರಮಾಣ 0 {u}: 100 ಕ್ಕೆ ಬೆಲೆ ಇಲ್ಲ.","sw.uSame":"ಎರಡೂ <b>ಸಮ ಮೌಲ್ಯ</b>.","sw.uWin":"ಪ್ಯಾಕ್ {w} <b>ಹೆಚ್ಚು ಲಾಭದಾಯಕ</b> (ಪ್ರತಿ 100 {u} ಬೆಲೆ ಕಡಿಮೆ), ಆದರೆ ನೀವು ಪೂರ್ತಿ ಬಳಸಿದರೆ ಮಾತ್ರ.","sw.uTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಬೆಲೆ ಬದಲಿಸಿ, 100 ಕ್ಕೆ ಅಗ್ಗದ ಪಟ್ಟಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.iIntro1":"ಉಳಿತಾಯ ಮೊತ್ತ {a}; ವಾರ್ಷಿಕ ಬಡ್ಡಿ {rt}% (ಶೇಕಡಾ: ಪ್ರತಿ 100 ರಲ್ಲಿ); ಅವಧಿ {n} ವರ್ಷ.","sw.iIntroN":"ಉಳಿತಾಯ ಮೊತ್ತ {a}; ವಾರ್ಷಿಕ ಬಡ್ಡಿ {rt}% (ಶೇಕಡಾ: ಪ್ರತಿ 100 ರಲ್ಲಿ); ಅವಧಿ {n} ವರ್ಷಗಳು.","sw.iIdea":"<b>ಸರಳ</b> ಬಡ್ಡಿ ಪ್ರತಿ ವರ್ಷ ಅದೇ ಮೊತ್ತ ಕೊಡುತ್ತದೆ. <b>ಚಕ್ರ</b>ಬಡ್ಡಿ ಬಡ್ಡಿಯ ಮೇಲೂ ಬಡ್ಡಿ ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.iCalc":"ಸರಳ ಬಡ್ಡಿ: {a} × {rt} ÷ 100 × {n} {e} {SI}. ಚಕ್ರಬಡ್ಡಿ: ≈ <b>{CI}</b>, ಅಂದರೆ {gap} ಹೆಚ್ಚು.","sw.iDbl":"ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಹಣ ಸುಮಾರು {dbl} ವರ್ಷಗಳಲ್ಲಿ ಎರಡು ಪಟ್ಟಾಗುತ್ತದೆ.","sw.iNo":"0% ನಲ್ಲಿ ಏನೂ ಬೆಳೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಹಣ ಎಂದಿಗೂ ಎರಡು ಪಟ್ಟಾಗುವುದಿಲ್ಲ.","sw.iTry":"ಪ್ರಯತ್ನಿಸಿ: ವರ್ಷಗಳನ್ನು ಹೆಚ್ಚಿಸಿ, ಚಕ್ರಬಡ್ಡಿ ವಕ್ರರೇಖೆ ಸರಳ ಬಡ್ಡಿಯ ಸರಳ ರೇಖೆಯಿಂದ ದೂರ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ವೈಯಕ್ತಿಕ ಹಣಕಾಸು: ಆಯವ್ಯಯ, ವೇತನ ಚೀಟಿ, ಉತ್ತಮ ಖರೀದಿ, ಉಳಿತಾಯ",
  "fsub":"ಉಳಿತಾಯ = ಬರುವ ಹಣ − ಹೋಗುವ ಹಣ; ನಿವ್ವಳ ವೇತನ = ಒಟ್ಟು ವೇತನ − ಕಡಿತಗಳು; 100 ಕ್ಕೆ ಬೆಲೆ ಮತ್ತು ಒಟ್ಟು ವೆಚ್ಚ ಹೋಲಿಸಿ",
  "idea":"ವೈಯಕ್ತಿಕ ಹಣಕಾಸು ಎಂದರೆ ಹಣದೊಂದಿಗೆ ದಿನನಿತ್ಯದ ಗಣಿತ. ಆಯವ್ಯಯದಲ್ಲಿ ಬರುವ ಹಣ ಮತ್ತು ಹೋಗುವ ಹಣ ಬರೆಯುತ್ತೇವೆ; ಉಳಿದದ್ದು ಉಳಿತಾಯ. ವೇತನ ಚೀಟಿ ಒಟ್ಟು ವೇತನದಿಂದ ತೆರಿಗೆ, ರಾಷ್ಟ್ರೀಯ ವಿಮೆ, ಪಿಂಚಣಿ ಕಳೆದು ಕೈಗೆ ಬರುವ (ನಿವ್ವಳ) ವೇತನ ತೋರಿಸುತ್ತದೆ. ಉತ್ತಮ ಖರೀದಿಗೆ ಅದೇ ಪ್ರಮಾಣದ (100 g ಅಥವಾ 100 mL ಗೆ) ಬೆಲೆ ಅಥವಾ ಇಡೀ ಒಪ್ಪಂದದ ಒಟ್ಟು ವೆಚ್ಚ ಹೋಲಿಸಿ. ಇಲ್ಲಿನ ಎಲ್ಲ ಸಂಖ್ಯೆಗಳು ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸ ಸಂಖ್ಯೆಗಳು, ಕರೆನ್ಸಿ ಇಲ್ಲ.",
  "p.a":"ಮೊತ್ತ a","p.b":"ಮೊತ್ತ b","p.c":"ಮೊತ್ತ c","p.d":"ಮೊತ್ತ d","p.r":"ದರ r","p.n":"ಕಾಲ n","p.m":"ಕಾರ್ಯ",
  "m0":"ಆಯವ್ಯಯ ಮತ್ತು ಉಳಿತಾಯ ಗುರಿ","m1":"ವೇತನ ಚೀಟಿ: ಒಟ್ಟಿನಿಂದ ನಿವ್ವಳಕ್ಕೆ","m2":"ಫೋನ್ ಒಪ್ಪಂದಗಳು","m3":"ಉತ್ತಮ ಖರೀದಿ","m4":"ಉಳಿತಾಯ: ಸರಳ ಅಥವಾ ಚಕ್ರಬಡ್ಡಿ",
  "ex.pocket":"🚲 ಸೈಕಲ್‌ಗಾಗಿ ಕೈಖರ್ಚಿನ ಹಣ ಉಳಿತಾಯ","ex.cafe":"☕ ಕೆಫೆಯಲ್ಲಿ ಮೊದಲ ವೇತನ ಚೀಟಿ","ex.phone":"📱 ಫೋನ್ ಒಪ್ಪಂದ ಅಥವಾ ಸಿಮ್ ಮಾತ್ರ","ex.juice":"🧃 ಉತ್ತಮ ಖರೀದಿ: ಜ್ಯೂಸ್ ಪೆಟ್ಟಿಗೆಗಳು","ex.grow":"🏦 ಉಳಿತಾಯ ಗುರಿ: ಸರಳ ಅಥವಾ ಚಕ್ರಬಡ್ಡಿ",
  "v.inc":"ತಿಂಗಳಿಗೆ ಬರುವ ಹಣ (a)","v.out":"ಬಿಲ್‌ಗಳು (b) + ಇತರ ಖರ್ಚು (c)","v.save":"ತಿಂಗಳ ಉಳಿತಾಯ","v.goal":"ಉಳಿತಾಯ ಗುರಿ (d)","v.mgoal":"ಗುರಿ ತಲುಪಲು ತಿಂಗಳು","v.after":"{n} ತಿಂಗಳ ನಂತರ ಉಳಿತಾಯ","v.never":"ಎಂದಿಗೂ ಇಲ್ಲ",
  "v.basic":"ಮೂಲ ವೇತನ (a)","v.ot":"ಹೆಚ್ಚುವರಿ ಕೆಲಸ: {n} ಗಂಟೆ × 1.5","v.gross":"ಒಟ್ಟು ವೇತನ","v.allow":"ತೆರಿಗೆ ರಹಿತ ವಿನಾಯಿತಿ (c)","v.tax":"{r}% ತೆರಿಗೆ","v.ni":"ರಾಷ್ಟ್ರೀಯ ವಿಮೆ 8%","v.pen":"ಪಿಂಚಣಿ 5%","v.net":"ನಿವ್ವಳ (ಕೈಗೆ) ವೇತನ",
  "v.cheap":"{n} ತಿಂಗಳಲ್ಲಿ ಅಗ್ಗ","v.even":"ಈ ತಿಂಗಳ ನಂತರ ಸಮ ವೆಚ್ಚ",
  "v.u1":"ಪ್ಯಾಕ್ 1: 100 {u} ಗೆ ಬೆಲೆ","v.u2":"ಪ್ಯಾಕ್ 2: 100 {u} ಗೆ ಬೆಲೆ","v.best":"ಉತ್ತಮ ಮೌಲ್ಯ",
  "v.si":"ಸರಳ ಬಡ್ಡಿ","v.ci":"ಚಕ್ರಬಡ್ಡಿ","v.gap":"ಚಕ್ರಬಡ್ಡಿಯಿಂದ ಹೆಚ್ಚುವರಿ","v.dbl":"ದ್ವಿಗುಣಗೊಳ್ಳುವ ವರ್ಷಗಳು (ಚಕ್ರಬಡ್ಡಿ)",
  "c.inc":"ಆದಾಯ","c.bills":"ಬಿಲ್‌ಗಳು","c.spend":"ಖರ್ಚು","c.save":"ಉಳಿತಾಯ","c.goal":"ಗುರಿ","c.month":"ತಿಂಗಳು {k}","c.over":"ಅತಿಯಾದ ಖರ್ಚು!",
  "c.gross":"ಒಟ್ಟು","c.tax":"ತೆರಿಗೆ","c.ni":"ರಾ. ವಿಮೆ","c.pen":"ಪಿಂಚಣಿ","c.net":"ನಿವ್ವಳ",
  "c.planA":"ಯೋಜನೆ A","c.planB":"ಯೋಜನೆ B","c.upfront":"ಮುಂಗಡ","c.monthly":"ತಿಂಗಳಿಗೆ","c.months":"ತಿಂಗಳುಗಳು","c.even":"ಸಮ ವೆಚ್ಚ","c.same":"ಸಮ ಮೌಲ್ಯ",
  "c.pack1":"ಪ್ಯಾಕ್ 1","c.pack2":"ಪ್ಯಾಕ್ 2","c.per":"100 {u} ಗೆ","c.better":"ಉತ್ತಮ ಖರೀದಿ","c.year":"ವರ್ಷಗಳು",
  "c.upA":"ಯೋಜನೆ A ಮುಂಗಡ","c.moA":"ಯೋಜನೆ A ತಿಂಗಳಿಗೆ","c.upB":"ಯೋಜನೆ B ಮುಂಗಡ","c.moB":"ಯೋಜನೆ B ತಿಂಗಳಿಗೆ","c.pr1":"ಪ್ಯಾಕ್ 1 ಬೆಲೆ","c.q1":"ಪ್ಯಾಕ್ 1 ಗಾತ್ರ","c.pr2":"ಪ್ಯಾಕ್ 2 ಬೆಲೆ","c.q2":"ಪ್ಯಾಕ್ 2 ಗಾತ್ರ","c.dep":"ಉಳಿಸಿದ ಮೊತ್ತ",
  "t1.0":"ಬರುವುದು {a}; ಹೋಗುವುದು {b} + {c} = {o}. ತಿಂಗಳಿಗೆ {s} ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ {d} ಗುರಿಗೆ {g} ತಿಂಗಳು ಬೇಕು.",
  "t1.0x":"ಹೋಗುವ ಹಣ ({o}) ಬರುವ ಹಣಕ್ಕಿಂತ ({a}) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಉಳಿಸಲು ಏನೂ ಇಲ್ಲ. ಗುರಿ ಇಡುವ ಮೊದಲು ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ಹೆಚ್ಚು ಗಳಿಸಿ.",
  "t2.0":"ಆಯವ್ಯಯ ಒಂದು ಯೋಜನೆ: ಮೊದಲು ಸ್ಥಿರ ಬಿಲ್‌ಗಳು, ನಂತರ ಅಗತ್ಯಗಳು, ಕೊನೆಗೆ ಆಸೆಗಳು. ಉಳಿದದ್ದೇ ಉಳಿತಾಯ: S = I − E.",
  "t3.0":"ಕೇಳಿ: ಇತರ ಖರ್ಚು ({c}) 50 ಕಡಿಮೆಯಾದರೆ ಗುರಿ ಎಷ್ಟು ತಿಂಗಳು ಮುಂಚೆ ತಲುಪುತ್ತದೆ?",
  "t1.1":"ಒಟ್ಟು ವೇತನ {G} = ಮೂಲ ವೇತನ {a} + ಹೆಚ್ಚುವರಿ ಕೆಲಸ {ot}. ಕಡಿತಗಳು {D} (ತೆರಿಗೆ {T}, ರಾಷ್ಟ್ರೀಯ ವಿಮೆ {NI}, ಪಿಂಚಣಿ {P}) ನಂತರ ನಿವ್ವಳ ವೇತನ {N}.",
  "t2.1":"ತೆರಿಗೆ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ವಿಮೆ ತೆರಿಗೆ ರಹಿತ ವಿನಾಯಿತಿಗಿಂತ ({c}) ಮೇಲಿನ ವೇತನದ ಮೇಲೆ ಮಾತ್ರ; ಪಿಂಚಣಿ ಇಡೀ ಒಟ್ಟು ವೇತನದ ಭಾಗ. ಈ ದರಗಳು ಅಭ್ಯಾಸಕ್ಕಾಗಿ ಕಾಲ್ಪನಿಕ.",
  "t3.1":"ಕೇಳಿ: ಒಟ್ಟು ವೇತನ 100 ಹೆಚ್ಚಿದರೆ ಕೈಗೆ ಬರುವ ವೇತನ 100 ಕ್ಕಿಂತ ಕಡಿಮೆ ಏಕೆ ಹೆಚ್ಚುತ್ತದೆ?",
  "t1.2":"{n} ತಿಂಗಳ ನಂತರ ಯೋಜನೆ A ವೆಚ್ಚ {A}, ಯೋಜನೆ B ವೆಚ್ಚ {B}; ಆದ್ದರಿಂದ ಯೋಜನೆ {w} {gp} ಅಗ್ಗ.",
  "t1.2s":"{n} ತಿಂಗಳ ನಂತರ ಎರಡೂ ಯೋಜನೆಗಳ ವೆಚ್ಚ ಸಮ: {A}.",
  "t2.2":"ಒಟ್ಟು ವೆಚ್ಚ = ಮುಂಗಡ ವೆಚ್ಚ + ತಿಂಗಳ ವೆಚ್ಚ × ತಿಂಗಳುಗಳು. ಎರಡು ರೇಖೆಗಳು ಸುಮಾರು ತಿಂಗಳು {be} ರಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ: ಅದಕ್ಕೂ ಮೊದಲು ಒಂದು ಯೋಜನೆ ಅಗ್ಗ, ನಂತರ ಇನ್ನೊಂದು.",
  "t2.2n":"ಒಟ್ಟು ವೆಚ್ಚ = ಮುಂಗಡ ವೆಚ್ಚ + ತಿಂಗಳ ವೆಚ್ಚ × ತಿಂಗಳುಗಳು. ಈ ರೇಖೆಗಳು ತಿಂಗಳು 0 ರ ನಂತರ ಸಂಧಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಒಂದು ಯೋಜನೆ ಯಾವಾಗಲೂ ಅಗ್ಗ.",
  "t3.2":"ಕೇಳಿ: ಬೆಲೆಯ ಹೊರತಾಗಿ ಏನು ಮುಖ್ಯ? ಡೇಟಾ, ಒಪ್ಪಂದದ ಅವಧಿ, ಬೇಗ ಬಿಡುವ ವೆಚ್ಚ.",
  "t1.3":"ಪ್ಯಾಕ್ 1: {c} {u} ಗೆ {a}, ಅಂದರೆ 100 {u} ಗೆ {u1}. ಪ್ಯಾಕ್ 2: {d} {u} ಗೆ {b}, ಅಂದರೆ 100 {u} ಗೆ {u2}.",
  "t2.3":"ಅದೇ ಪ್ರಮಾಣದ ಬೆಲೆ ಹೋಲಿಸಿ: ಬೆಲೆ ÷ ಗಾತ್ರ × 100. 100 {u} ಗೆ ಕಡಿಮೆ ಬೆಲೆಯದೇ ಉತ್ತಮ ಖರೀದಿ: {W}.",
  "t3.3":"ಕೇಳಿ: ದೊಡ್ಡ ಪ್ಯಾಕ್‌ನ ಸ್ವಲ್ಪ ಭಾಗ ವ್ಯರ್ಥವಾದರೆ ಅದು ಇನ್ನೂ ಉತ್ತಮ ಖರೀದಿಯೇ?",
  "t1.4":"{a} ಅನ್ನು ವರ್ಷಕ್ಕೆ {r}% ನಲ್ಲಿ {n} ವರ್ಷ ಉಳಿಸಿದರೆ ಸರಳ ಬಡ್ಡಿ {SI} ಅಥವಾ ಚಕ್ರಬಡ್ಡಿ {CI} ಸಿಗುತ್ತದೆ.",
  "t2.4":"ಸರಳ ಬಡ್ಡಿ ಪ್ರತಿ ವರ್ಷ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುತ್ತದೆ. ಚಕ್ರಬಡ್ಡಿ ಹಿಂದಿನ ಬಡ್ಡಿಗೂ ಬಡ್ಡಿ ಗಳಿಸುವುದರಿಂದ ಮುಂದೆ ಹೋಗುತ್ತದೆ: ಇಲ್ಲಿ {x} ಹೆಚ್ಚು. ಶೇಕಡಾ ಮತ್ತು ಬಡ್ಡಿ ವಿಷಯ ನೋಡಿ.",
  "t3.4":"ಕೇಳಿ: {r}% ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಹಣ ಸುಮಾರು ಎಷ್ಟು ವರ್ಷದಲ್ಲಿ ದ್ವಿಗುಣವಾಗುತ್ತದೆ? (ಇಲ್ಲಿ: {y}.)",
  "t4.pocket":"ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳು ಕೈಖರ್ಚಿನ ಹಣ ಅಥವಾ ಅರೆಕಾಲಿಕ ಗಳಿಕೆಯ ಒಂದು ಭಾಗ ಉಳಿಸುತ್ತಾರೆ. ಹುಂಡಿ ಅಥವಾ ಗುರಿ ಪಟ್ಟಿ ಪ್ರಗತಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "t4.cafe":"ಮೊದಲ ವೇತನ ಚೀಟಿಯಲ್ಲಿ ಗಂಟೆಗಳು, ಗಂಟೆಯ ದರ, ಒಟ್ಟು ವೇತನ, ಪ್ರತಿ ಕಡಿತ ಮತ್ತು ನಿವ್ವಳ ವೇತನ ಇರುತ್ತವೆ. ಅದನ್ನು ಯಾವಾಗಲೂ ನಿಮ್ಮ ಕೆಲಸದ ಗಂಟೆಗಳೊಂದಿಗೆ ತಾಳೆ ನೋಡಿ.",
  "t4.phone":"ಅಂಗಡಿಗಳು ತಿಂಗಳ ಬೆಲೆಯನ್ನು ದೊಡ್ಡ ಅಕ್ಷರದಲ್ಲಿ ಬರೆಯುತ್ತವೆ; ನೀವು ನಿಜವಾಗಿ ಕಟ್ಟುವುದು ಇಡೀ ಒಪ್ಪಂದದ ಒಟ್ಟು ಮೊತ್ತ.",
  "t4.juice":"ಕಪಾಟಿನ ಲೇಬಲ್‌ಗಳು ಹಲವು ಬಾರಿ ಘಟಕ ಬೆಲೆ (100 g ಗೆ ಅಥವಾ ಲೀಟರ್‌ಗೆ) ತೋರಿಸುತ್ತವೆ, ಖರೀದಿದಾರರು ಬೇಗ ಹೋಲಿಸಲು.",
  "t4.grow":"ಬ್ಯಾಂಕುಗಳು ವಾರ್ಷಿಕ ದರ ಹೇಳುತ್ತವೆ. ಚಕ್ರಬಡ್ಡಿ ಬೇಗ ಮತ್ತು ಹೆಚ್ಚು ಕಾಲ ಉಳಿಸುವವರಿಗೆ ಲಾಭ.",
  "t5":"ಒಳ್ಳೆಯ ಅಭ್ಯಾಸಗಳು: ಯೋಜನೆ ಬರೆಯಿರಿ, ಖರೀದಿಸುವ ಮೊದಲು ಹೋಲಿಸಿ, ಅನಿರೀಕ್ಷಿತ ಅಗತ್ಯಕ್ಕೆ ಸ್ವಲ್ಪ ಉಳಿತಾಯ ಇಡಿ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: ತಿಂಗಳಿಗೆ ಬರುವುದು {a}, ಬಿಲ್‌ಗಳು {b}, ಇತರ ಖರ್ಚು {c}. {d} ಉಳಿಸಲು ಎಷ್ಟು ತಿಂಗಳು?",
  "q1.1":"ಫಲಕದಲ್ಲಿ: ಮೂಲ ವೇತನ {a}, ಒಂದೂವರೆ ಪಟ್ಟು ದರದಲ್ಲಿ {n} ಗಂಟೆ ಹೆಚ್ಚುವರಿ ಕೆಲಸ (ತಿಂಗಳಿಗೆ 160 ಗಂಟೆ), ವಿನಾಯಿತಿ {c}, ತೆರಿಗೆ {r}%, ರಾಷ್ಟ್ರೀಯ ವಿಮೆ 8%, ಪಿಂಚಣಿ 5%. ನಿವ್ವಳ ವೇತನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.2":"ಫಲಕದಲ್ಲಿ: ಯೋಜನೆ A ಮುಂಗಡ {a}, ತಿಂಗಳಿಗೆ {c}; ಯೋಜನೆ B ಮುಂಗಡ {b}, ತಿಂಗಳಿಗೆ {d}. {n} ತಿಂಗಳಲ್ಲಿ ಯಾವುದು ಅಗ್ಗ?",
  "q1.3":"ಫಲಕದಲ್ಲಿ: {c} {u} ಗೆ {a} ಅಥವಾ {d} {u} ಗೆ {b}. ಯಾವುದು ಉತ್ತಮ ಖರೀದಿ?",
  "q1.4":"ಫಲಕದಲ್ಲಿ: {a} ಅನ್ನು ವರ್ಷಕ್ಕೆ {r}% ನಲ್ಲಿ {n} ವರ್ಷ ಉಳಿಸಲಾಗಿದೆ. ಸರಳ ಬಡ್ಡಿ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಮೂಲ ವೇತನ ತಿಂಗಳಿಗೆ {a}, ಒಂದೂವರೆ ಪಟ್ಟು ದರದಲ್ಲಿ {h} ಗಂಟೆ ಹೆಚ್ಚುವರಿ ಕೆಲಸ (ಒಂದು ತಿಂಗಳು = 160 ಗಂಟೆ). ವಿನಾಯಿತಿ 1000; ಅದರ ಮೇಲೆ ತೆರಿಗೆ 20%, ರಾಷ್ಟ್ರೀಯ ವಿಮೆ 8%; ಪಿಂಚಣಿ ಒಟ್ಟಿನ 5%. ನಿವ್ವಳ ವೇತನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಅಕ್ಕಿ {p} kg ಚೀಲ {a} ಗೆ ಅಥವಾ {q} kg ಚೀಲ {b} ಗೆ. ಯಾವುದು ಉತ್ತಮ ಖರೀದಿ?",
  "q4":"ಯೋಜನೆ A: ಮುಂಗಡ {a}, ತಿಂಗಳಿಗೆ {c}. ಯೋಜನೆ B: ಮುಂಗಡ ಇಲ್ಲ, ತಿಂಗಳಿಗೆ {d}. ಯಾವ ತಿಂಗಳಿನಿಂದ ಯೋಜನೆ A ಅಗ್ಗ?",
  "q5":"ವೇತನ ತಿಂಗಳಿಗೆ {a}; ಬಾಡಿಗೆ ಮತ್ತು ಬಿಲ್‌ಗಳು {b}; ಆಹಾರ ಮತ್ತು ಪ್ರಯಾಣ {c}. ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಾಗಿ {g} ಉಳಿಸಲು ಎಷ್ಟು ತಿಂಗಳು?",
  "s.neg":"ಉಳಿತಾಯ ≤ 0: ಗುರಿ ಎಂದಿಗೂ ತಲುಪುವುದಿಲ್ಲ",
  "a.months":"{n} ತಿಂಗಳು","a.never":"ಎಂದಿಗೂ ಇಲ್ಲ: ಖರ್ಚು ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚು","a.net":"ನಿವ್ವಳ ವೇತನ = {v}","a.better":"{w} ಉತ್ತಮ ಖರೀದಿ","a.cheap":"ಯೋಜನೆ {w} {g} ಅಗ್ಗ","a.after":"ತಿಂಗಳು {n} ರಿಂದ"
 }
},
kw:{
  en:{law:["personal finance","payslip","pay slip","take-home pay","net pay","gross pay","national insurance","monthly budget","savings goal","best value","phone contract","sim-only"],
    ex:{pocket:["pocket money","bike","monthly budget","save up"],cafe:["payslip","pay slip","café","cafe","overtime","net pay"],phone:["phone contract","sim-only","plan a","plan b"],juice:["juice","cartons","best value","best buy"],grow:["savings goal","simple vs compound","simple or compound"]},
    pfw:["payslip","pay slip","take-home pay","net pay","gross pay","national insurance","monthly budget","savings goal","phone contract","sim-only","best value"],
    mo:["month","mo "],yr:["year","yr"],hr:["hour","hr","h "]},
  es:{law:["finanzas personales","nómina","sueldo neto","sueldo bruto","seguridad social","presupuesto mensual","meta de ahorro","mejor compra","contrato de teléfono"],
    ex:{pocket:["paga","bicicleta","presupuesto mensual"],cafe:["nómina","cafetería","horas extra"],phone:["contrato de teléfono","teléfono móvil","tarjeta sim"],juice:["zumo","jugo","mejor compra"],grow:["meta de ahorro","simple o compuesto"]},
    pfw:["nómina","sueldo neto","sueldo bruto","presupuesto mensual","meta de ahorro","mejor compra","contrato de teléfono"],
    mo:["mes"],yr:["año"],hr:["hora"]},
  hi:{law:["व्यक्तिगत वित्त","वेतन पर्ची","शुद्ध वेतन","सकल वेतन","राष्ट्रीय बीमा","मासिक बजट","बचत लक्ष्य","सबसे अच्छा सौदा","फ़ोन अनुबंध"],
    ex:{pocket:["जेब खर्च","साइकिल","मासिक बजट"],cafe:["वेतन पर्ची","कैफ़े","ओवरटाइम"],phone:["फ़ोन अनुबंध","सिम"],juice:["जूस","सबसे अच्छा सौदा","बेहतर खरीद"],grow:["बचत लक्ष्य","साधारण और चक्रवृद्धि"]},
    pfw:["वेतन पर्ची","शुद्ध वेतन","मासिक बजट","बचत लक्ष्य","सबसे अच्छा सौदा","फ़ोन अनुबंध"],
    mo:["महीने","माह"],yr:["साल","वर्ष"],hr:["घंटे"]},
  te:{law:["వ్యక్తిగత ఆర్థికం","వేతన పత్రం","నికర వేతనం","స్థూల వేతనం","జాతీయ బీమా","నెలవారీ బడ్జెట్","పొదుపు లక్ష్యం","ఉత్తమ కొనుగోలు","ఫోన్ ఒప్పందం"],
    ex:{pocket:["జేబు ఖర్చు","సైకిల్","నెలవారీ బడ్జెట్"],cafe:["వేతన పత్రం","కేఫ్","అదనపు పని"],phone:["ఫోన్ ఒప్పందం","సిమ్"],juice:["జ్యూస్","ఉత్తమ కొనుగోలు"],grow:["పొదుపు లక్ష్యం","సరళ మరియు చక్రవడ్డీ"]},
    pfw:["వేతన పత్రం","నికర వేతనం","నెలవారీ బడ్జెట్","పొదుపు లక్ష్యం","ఉత్తమ కొనుగోలు","ఫోన్ ఒప్పందం"],
    mo:["నెల"],yr:["సంవత్సర"],hr:["గంట"]},
  ta:{law:["தனிநபர் நிதி","சம்பளச் சீட்டு","நிகர ஊதியம்","மொத்த ஊதியம்","தேசியக் காப்பீடு","வரவு செலவுத் திட்டம்","சேமிப்பு இலக்கு","சிறந்த வாங்குதல்","கைபேசி ஒப்பந்தம்"],
    ex:{pocket:["கைச்செலவுப் பணம்","மிதிவண்டி","மாத வரவு செலவு"],cafe:["சம்பளச் சீட்டு","சிற்றுண்டியக","கூடுதல் நேர"],phone:["கைபேசி ஒப்பந்த","சிம்"],juice:["பழச்சாறு","சிறந்த வாங்குதல்"],grow:["சேமிப்பு இலக்கு","தனிவட்டி மற்றும் கூட்டுவட்டி"]},
    pfw:["சம்பளச் சீட்டு","நிகர ஊதியம்","வரவு செலவுத் திட்டம்","சேமிப்பு இலக்கு","சிறந்த வாங்குதல்","கைபேசி ஒப்பந்த"],
    mo:["மாத"],yr:["ஆண்டு"],hr:["மணி"]},
  kn:{law:["ವೈಯಕ್ತಿಕ ಹಣಕಾಸು","ವೇತನ ಚೀಟಿ","ನಿವ್ವಳ ವೇತನ","ಒಟ್ಟು ವೇತನ","ರಾಷ್ಟ್ರೀಯ ವಿಮೆ","ತಿಂಗಳ ಆಯವ್ಯಯ","ಉಳಿತಾಯ ಗುರಿ","ಉತ್ತಮ ಖರೀದಿ","ಫೋನ್ ಒಪ್ಪಂದ"],
    ex:{pocket:["ಕೈಖರ್ಚಿನ ಹಣ","ಸೈಕಲ್","ತಿಂಗಳ ಆಯವ್ಯಯ"],cafe:["ವೇತನ ಚೀಟಿ","ಕೆಫೆ","ಹೆಚ್ಚುವರಿ ಕೆಲಸ"],phone:["ಫೋನ್ ಒಪ್ಪಂದ","ಸಿಮ್"],juice:["ಜ್ಯೂಸ್","ಉತ್ತಮ ಖರೀದಿ"],grow:["ಉಳಿತಾಯ ಗುರಿ","ಸರಳ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ"]},
    pfw:["ವೇತನ ಚೀಟಿ","ನಿವ್ವಳ ವೇತನ","ತಿಂಗಳ ಆಯವ್ಯಯ","ಉಳಿತಾಯ ಗುರಿ","ಉತ್ತಮ ಖರೀದಿ","ಫೋನ್ ಒಪ್ಪಂದ"],
    mo:["ತಿಂಗಳ"],yr:["ವರ್ಷ"],hr:["ಗಂಟೆ"]}
}
});
})(window.TB);
