// Chemical Equilibrium & Le Chatelier's Principle — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='equilibrium', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.q1'),tx('gb.q2')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ if(pick([0,1])){ const K=pick([4,16,49,64]), c=pick([0.1,0.2,0.5]), s=Math.sqrt(K), x=c*s/(2+s);
   return {q:tx('gb.qq1',{K,c}),steps:[tx('gb.qs1',{c}),'K = (2x)² ÷ ('+c+' − x)² → 2x ÷ ('+c+' − x) = '+fmt(s,2),'x = '+fmt(x,4)+' → [HI] = 2x = '+fmt(2*x,4)+' M'],ans:'[HI] = '+fmt(2*x,4)+' M'}; }
  const K=pick([0.5,2,4,9]);
  return {q:tx('gb.qq2',{K}),steps:[tx('gb.qs2'),'1 ÷ '+K+' = '+fmt(1/K,3)+'; √'+K+' = '+fmt(Math.sqrt(K),3)],ans:'K₁ = '+fmt(1/K,3)+', K₂ = '+fmt(Math.sqrt(K),3)}; })()]; }
// school model: K′ = K₀ × e^(−ΔH/R × (1/T − 1/T₀)) × (P/P₀)ⁿ × c, product share = K′ ÷ (1 + K′); n = how strongly pressure favours the products
function full(p,ex){ const Tk=p.T+273.15, T0=ex.T0+273.15, K0=ex.y0/(1-ex.y0), fT=Math.exp(clamp(-ex.dH*1000/8.314*(1/Tk-1/T0),-40,40)),
  fP=Math.pow(p.P/ex.P0,ex.n), K=K0*fT*fP*p.c, y=K/(1+K), d=y-ex.y0;
  return {K,y,fT,fP,K0,dir:Math.abs(d)<0.005?0:d>0?1:-1}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const pc=v=>fmt(100*v,1);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); let e=Math.floor(Math.log10(x)+1e-9), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return e>=-2&&e<=3?fmt(x,e<0?4:2):fmt(m,2)+' × 10'+String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]); };
const J='⁠', BAR='b'+J+'ar', MOL='m'+J+'ol';
const DN={haber:-2,no2:-1,vapour:1}; // gas moles right − left (only where every changing species is a gas)
TB.topic({
id:ID, subj:'chem', ord:14, short:"A ⇌ B · K = [B] ÷ [A]",
hint:[],
route:[{re:'equilibri|chatelier|reversible|⇌|haber|equilibrio|haemoglobin|hemoglobin', kw:'rb', s:6}],
formula:'K = [products] ÷ [reactants]',
params:{ T:{l:'p.T',u:'°C',min:-20,max:600,step:1}, P:{l:'p.P',u:'',min:0.1,max:300,step:0.1}, c:{l:'p.c',u:'×',min:0.1,max:10,step:0.1} },
examples:[
  {id:'haber',set:{T:450,P:200,c:1},T0:450,P0:200,y0:0.15,dH:-92,n:2,eq:'N₂ + 3H₂ ⇌ 2NH₃',cr:'#90caf9',cp:'#ce93d8'},
  {id:'fizzy',set:{T:25,P:4,c:1},T0:25,P0:4,y0:0.8,dH:-20,n:1,eq:'CO₂(g) ⇌ CO₂(aq)',cr:'#e0e0e0',cp:'#4fc3f7'},
  {id:'no2',set:{T:25,P:1,c:1},T0:25,P0:1,y0:0.7,dH:-57,n:1,eq:'2NO₂ ⇌ N₂O₄',cr:'#a1502a',cp:'#fff3e0'},
  {id:'blood',set:{T:37,P:1,c:1},T0:37,P0:1,y0:0.97,dH:-40,n:3,eq:'Hb + 4O₂ ⇌ Hb(O₂)₄',cr:'#6d1b2b',cp:'#ff1744'},
  {id:'vapour',set:{T:25,P:1,c:1},T0:25,P0:1,y0:0.5,dH:44,n:-1,eq:'H₂O(l) ⇌ H₂O(g)',cr:'#4fc3f7',cp:'#90a4ae'}
],
calc(p){ return {}; },
vals(p,r,ex){ const f=full(p,ex);
  return [[tx('v.eq'),ex.eq],[tx('v.dH'),ex.dH+' '+tx('u.kj')],['K′',fmt(f.K)],[tx('v.prod',{x:tx('pr.'+ex.id)}),pc(f.y)+' %'],[tx('v.reac',{x:tx('re.'+ex.id)}),pc(1-f.y)+' %'],
    [tx('v.shift'),tx(f.dir>0?'c.right':f.dir<0?'c.left':'c.none')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=full(p,ex), s=ex.set, pr=tx('pr.'+ex.id), re=tx('re.'+ex.id), exo=ex.dH<0, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence (and every "why" clause) is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(ex.id)+' '+S(p.c===1?'board1':'boardN',{T:fmt(p.T),P:fmt(p.P),c:fmt(p.c),re}));
  out.push(S('idea'));
  out.push(S('now',{y:pc(f.y),y2:pc(1-f.y),y0:pc(ex.y0),pr,re}));
  const why=[], hot=p.T>s.T, hiP=p.P>s.P;
  if(p.T!==s.T) why.push(S('wT'+(hot?'h':'c')+(exo?'e':'n'),{pr}));
  if(p.P!==s.P&&ex.n) why.push(S(hiP?'wPhi':'wPlo',{x:hiP===(ex.n>0)?pr:re}));
  if(p.c!==s.c) why.push(S(p.c>s.c?'wcMore':'wcLess',{re}));
  const hd=f.dir>0?'shR':f.dir<0?'shL':'shN';
  out.push(f.dir===0&&!why.length?S('none'):why.length?S(hd+'W',{pr,re,why:why.join('; ')}):S(hd,{pr,re}));
  const real=ex.id==='blood'?(Math.abs(p.T-37)>5?S('bloodT'):p.P<0.33?S('bloodP'):'')
    :ex.id!=='haber'&&p.T>100?S('boil'):ex.id==='vapour'&&p.T<0?S('freeze'):'';
  if(real) out.push(real);
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const f=full(p,ex), s=ex.set, parts=[];
  const E=ex.dH>0?'E':''; // dH>0: the forward change takes in heat (e.g. evaporation)
  if(p.T>s.T) parts.push(tx('rT.up'+E,{dH:ex.dH})); else if(p.T<s.T) parts.push(tx('rT.dn'+E,{dH:ex.dH}));
  if(p.P>s.P) parts.push(tx('rP.up')); else if(p.P<s.P) parts.push(tx('rP.dn'));
  if(p.c>s.c) parts.push(tx('rc.up')); else if(p.c<s.c) parts.push(tx('rc.dn'));
  return [tx('t1',{eq:ex.eq,y:pc(f.y),x:tx('pr.'+ex.id),K:fmt(f.K)}),parts.length?parts.join(' '):tx('r.none'),tx('t3'),tx('t4.'+ex.id,{y:pc(f.y),P:fmt(p.P),T:fmt(p.T)}),
    DN[ex.id]!=null?tx('t5',{eq:ex.eq,dn:DN[ex.id],T:fmt(p.T),f:sci(Math.pow(0.0831*(p.T+273.15),DN[ex.id]))}):tx('t5x'),tx('t6.'+ex.id)+' '+tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const f=full(p,ex), e=t>=999?1:clamp((t%6)/3,0,1), ease=1-Math.pow(1-e,3), yShow=ex.y0+(f.y-ex.y0)*ease;
  // everyday setting (left)
  const lx=16, lw=300; c.fillStyle=THEME.panel; rr(c,lx,16,lw,508,14); c.fill();
  if(ex.id==='haber'){ // reactor with a pressure gauge, a heater and liquid ammonia collected
    c.fillStyle='#78909c'; rr(c,lx+90,120,120,220,30); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=3; c.stroke();
    const g=clamp(p.P/300,0,1), ga=Math.PI*(0.8+1.4*g); c.fillStyle='#eceff1'; c.beginPath(); c.arc(lx+150,95,32,0,7); c.fill(); c.strokeStyle='#d32f2f'; c.lineWidth=3; c.beginPath(); c.moveTo(lx+150,95); c.lineTo(lx+150+26*Math.cos(ga),95+26*Math.sin(ga)); c.stroke();
    for(let k=0;k<5;k++){ const fl=clamp(p.T/600,0.1,1)*(26+8*Math.sin(t*9+k)); c.fillStyle=k%2?'#ff9800':'#ffcc80'; c.beginPath(); c.moveTo(lx+100+k*25,370); c.lineTo(lx+112+k*25,370-fl); c.lineTo(lx+124+k*25,370); c.fill(); }
    c.strokeStyle='#90a4ae'; c.lineWidth=8; c.beginPath(); c.moveTo(lx+210,200); c.lineTo(lx+260,200); c.lineTo(lx+260,420); c.stroke();
    c.fillStyle='#e1bee7'; c.fillRect(lx+230,420+60*(1-f.y),60,60*f.y+2); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(lx+230,420,60,62);
    const dr=(t*1.2)%1; c.fillStyle='#ce93d8'; c.beginPath(); c.arc(lx+260,424+40*dr,4,0,7); c.fill();
    label(c,fmt(p.P)+' '+tx('u.atm'),lx+150,48,THEME.ink,15); label(c,fmt(p.T)+' °C',lx+150,400,THEME.fric,15); label(c,'NH₃',lx+260,505,'#ce93d8',14); }
  else if(ex.id==='fizzy'){ // a bottle: capped (high pressure) or opened (gas escapes)
    const open=p.P<=1.2; c.fillStyle='rgba(120,200,120,0.35)'; rr(c,lx+100,170,100,300,20); c.fill(); c.strokeStyle='#66bb6a'; c.lineWidth=3; c.stroke();
    c.beginPath(); c.moveTo(lx+125,170); c.lineTo(lx+135,110); c.lineTo(lx+165,110); c.lineTo(lx+175,170); c.stroke();
    c.fillStyle='rgba(255,193,7,0.45)'; c.fillRect(lx+104,220,92,246);
    if(!open){ c.fillStyle='#d32f2f'; c.fillRect(lx+130,96,40,16); }
    const nb=Math.round(4+30*(1-f.y)*(open?1.6:0.5)); for(let k=0;k<nb;k++){ const u=((t*(open?0.9:0.25))+k*0.137)%1, x=lx+112+((k*37)%76), y=460-u*(open?380:240);
      if(y<220&&!open) continue; c.strokeStyle='rgba(255,255,255,0.85)'; c.lineWidth=1.5; c.beginPath(); c.arc(x+(open&&y<110?Math.sin(k)*20:0),y,3+(k%3),0,7); c.stroke(); }
    label(c,open?tx('c.open'):tx('c.shut'),lx+150,60,open?THEME.force:THEME.good,15); label(c,fmt(p.P)+' '+tx('u.atm')+' · '+fmt(p.T)+' °C',lx+150,500,THEME.ink,14); }
  else if(ex.id==='no2'){ // a sealed tube of NO₂/N₂O₄ in a water bath; brown = NO₂
    const hot=clamp((p.T+20)/120,0,1); c.fillStyle=`rgba(${Math.round(80+170*hot)},${Math.round(160-60*hot)},${Math.round(255-200*hot)},0.35)`; c.fillRect(lx+50,220,200,250); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(lx+50,220,200,250);
    c.fillStyle=`rgba(150,70,30,${clamp(0.1+0.9*(1-yShow),0.05,1)})`; rr(c,lx+120,110,60,330,28); c.fill(); c.strokeStyle='#cfd8dc'; c.lineWidth=3; rr(c,lx+120,110,60,330,28); c.stroke();
    if(p.T<=5){ c.fillStyle='rgba(230,245,255,0.9)'; for(let k=0;k<6;k++) c.fillRect(lx+60+((k*53)%160),240+((k*71)%180),22,18); }
    else if(p.T>=60){ for(let k=0;k<6;k++){ const u=(t*0.6+k/6)%1; c.strokeStyle='rgba(255,255,255,0.6)'; c.beginPath(); c.arc(lx+70+((k*41)%150),460-u*230,4,0,7); c.stroke(); } }
    c.fillStyle=THEME.ink; c.fillRect(lx+226,150,8,240); c.fillStyle='#e53935'; c.fillRect(lx+227,390-clamp((p.T+20)/620,0,1)*230,6,clamp((p.T+20)/620,0,1)*230+4);
    label(c,fmt(p.T)+' °C',lx+230,130,THEME.fric,15); label(c,tx('c.brown'),lx+150,60,'#d8885a',15); label(c,pc(1-f.y)+' % NO₂',lx+150,500,THEME.ink,15); }
  else if(ex.id==='vapour'){ // a sealed flask: water evaporates and vapour condenses at the same rate
    const wl=clamp(0.62-0.3*f.y,0.25,0.6), top=110, bot=470, lvl=bot-(bot-top)*wl;
    c.fillStyle='rgba(120,144,156,0.25)'; rr(c,lx+70,top,160,bot-top,26); c.fill(); c.fillStyle='rgba(79,195,247,0.55)'; c.fillRect(lx+72,lvl,156,bot-lvl-4);
    c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,lx+70,top,160,bot-top,26); c.stroke(); c.fillStyle='#8d6e63'; c.fillRect(lx+120,top-26,60,28);
    const nv=Math.round(4+22*f.y); for(let k=0;k<nv;k++){ const u=(t*0.25+k*0.161)%1, up=k%2===0, y=up?lvl-8-u*(lvl-top-20):top+12+u*(lvl-top-20), x=lx+86+((k*47)%128);
      c.fillStyle=up?'#b3e5fc':'#cfd8dc'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    arrow(c,lx+52,lvl+10,lx+52,lvl-60,THEME.good,null,3); arrow(c,lx+250,lvl-60,lx+250,lvl+10,THEME.force,null,3);
    label(c,tx('c.evap'),lx+150,60,THEME.ink,15); label(c,fmt(p.T)+' °C · '+fmt(p.P)+' '+tx('u.atm'),lx+150,500,THEME.ink,14); }
  else { // a trekker on a mountain: lower air pressure, less oxygen picked up by haemoglobin
    const h=p.P<1?-8000*Math.log(p.P):0, hy=470-clamp(h/9000,0,1)*330;
    c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(lx+20,480); c.lineTo(lx+180,130); c.lineTo(lx+290,480); c.fill(); c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(lx+150,196); c.lineTo(lx+180,130); c.lineTo(lx+212,196); c.fill();
    const px=lx+40+(lx+180-lx-40)*(470-hy)/340; person(c,px,hy,0.7,THEME.ink);
    const pulse=1+0.08*Math.sin(t*6); c.fillStyle=`rgb(${Math.round(110+145*f.y)},${Math.round(20+10*f.y)},${Math.round(40+20*f.y)})`; c.beginPath(); c.ellipse(lx+250,90,26*pulse,16*pulse,0,0,7); c.fill();
    c.fillStyle='rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(lx+250,90,10,6,0,0,7); c.fill();
    label(c,tx('c.alt',{h:fmt(Math.round(h/10)*10)}),lx+120,48,THEME.ink,15); label(c,fmt(p.P)+' '+tx('u.atm'),lx+120,80,THEME.muted,14); label(c,'O₂ '+pc(f.y)+' %',lx+250,130,'#ff5252',15); }
  // particle box (middle): products flip back and forth with reactants all the time (dynamic equilibrium)
  const bx=334, by=106, bw=300, bh=270, N=40, np=Math.round(yShow*N), tick=Math.floor(t*3);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,14); c.fill();
  c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ex.eq,bx+bw/2,40,bw+10);
  const fw=clamp(40+80*yShow,40,120), bwv=clamp(40+80*(1-yShow),40,120);
  arrow(c,bx+bw/2-fw/2,72,bx+bw/2+fw/2,72,THEME.good,null,4); arrow(c,bx+bw/2+bwv/2,90,bx+bw/2-bwv/2,90,THEME.force,null,4);
  for(let i=0;i<N;i++){ const sx=(i*0.618)%1, sy=(i*0.414)%1, vx=0.5+((i*13)%7)/7, vy=0.4+((i*29)%5)/5;
    const fx=Math.abs(((sx+t*vx*0.12)%2+2)%2-1), fy=Math.abs(((sy+t*vy*0.12)%2+2)%2-1);
    const swap=(i===(tick*7)%N)||(i===(tick*11+3)%N), isP=((i*17)%N)<np;
    c.fillStyle=isP?ex.cp:ex.cr; c.beginPath(); c.arc(bx+18+fx*(bw-36),by+18+fy*(bh-36),9,0,7); c.fill(); c.strokeStyle=swap?THEME.gold:'rgba(0,0,0,0.35)'; c.lineWidth=swap?3:1; c.stroke(); }
  label(c,'● '+tx('re.'+ex.id),bx+8,by+bh+20,ex.cr==='#6d1b2b'||ex.cr==='#a1502a'?'#e08060':ex.cr,14,'left');
  label(c,'● '+tx('pr.'+ex.id),bx+bw-8,by+bh+46,ex.cp==='#fff3e0'?THEME.ink:ex.cp,14,'right');
  // bars (right): reactants vs products, the example's own start dashed
  const gx=652, gw=290; c.fillStyle=THEME.panel; rr(c,gx,16,gw,400,14); c.fill();
  const base=360, hgt=290; [[1-yShow,1-ex.y0,ex.cr,tx('c.re')],[yShow,ex.y0,ex.cp,tx('c.pr')]].forEach(([v,v0,col,name],i)=>{ const x=gx+50+i*120, hh=hgt*v;
    c.fillStyle=col; c.fillRect(x,base-hh,80,hh); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(x,base-hgt,80,hgt);
    c.strokeStyle=THEME.muted; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x-6,base-hgt*v0); c.lineTo(x+86,base-hgt*v0); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(name,x+40,base+22,112); });
  c.fillStyle=THEME.ink; c.font='800 18px '+CF; c.textAlign='center'; c.fillText(pc(1-f.y)+' %',gx+90,52,110); c.fillText(pc(f.y)+' %',gx+210,52,110);
  // shift banner (bottom right)
  const sh=f.dir>0?tx('c.right'):f.dir<0?tx('c.left'):tx('c.none'), col=f.dir>0?THEME.good:f.dir<0?THEME.force:THEME.muted;
  c.fillStyle=THEME.panel; rr(c,334,440,606,84,14); c.fill();
  c.fillStyle=col; c.font='800 24px '+CF; c.fillText(sh,637,472,580);
  c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.fillText(tx('c.ref',{y:pc(ex.y0)})+'  ·  K′ = '+fmt(f.K),637,505,580);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){ const f=full(p,ex), p2=Object.assign({},p,{P:p.P*2}), f2=full(p2,ex), fac=Math.pow(2,ex.n);
  const cur={from:true,q:tx('q1',{eq:ex.eq,T:fmt(p.T),P:fmt(p.P),c:fmt(p.c),y:pc(f.y),x:tx('pr.'+ex.id)}),
    steps:[tx('s1a',{n:ex.n,f:fmt(fac)}),`K′ = ${fmt(f.K)} × ${fmt(fac)} = ${fmt(f2.K)}`,`K′ ÷ (1 + K′) = ${pc(f2.y)} %`],ans:tx(ex.n<0?'a1l':'a1',{y:pc(f2.y)})};
  const [a,b,h]=pick([[0.1,0.1,0.7],[0.2,0.2,1.4],[0.5,0.2,1],[0.1,0.4,0.6],[0.3,0.3,1.5],[0.2,0.5,0.8],[0.4,0.1,0.4]]), K2=h*h/(a*b);
  const q2={q:tx('q2',{a,b,h,u:tx('u.M')}),steps:['Kc = [HI]² ÷ ([H₂] × [I₂])',`Kc = ${h}² ÷ (${a} × ${b}) = ${fmt(h*h)} ÷ ${fmt(a*b)}`],ans:`Kc = ${fmt(K2)}`};
  const K3=pick([0.2,0.5,1]), x3=pick([0.1,0.2,0.5,0.8]), y3=pick([0.1,0.2,0.3,0.4,0.6]), Q=y3*y3/x3, k3=Math.abs(Q-K3)<1e-9?'e':Q<K3?'f':'b';
  const q3={q:tx('q3',{K:K3,x:x3,y:y3,u:tx('u.M')}),steps:[`Q = [NO₂]² ÷ [N₂O₄] = ${y3}² ÷ ${x3} = ${fmt(Q)}`,tx('s3'+k3,{Q:fmt(Q),K:K3})],ans:tx('a3'+k3)};
  const P1=pick([2,3,4,5]), g=pick([6,8,10,12]), g2=g/P1;
  const q4={q:tx('q4',{P:P1,g}),steps:[tx('s4a'),`${g} × 1 ÷ ${P1} = ${fmt(g2)} g`,tx('s4c',{d:fmt(g-g2)})],ans:`${fmt(g2)} g/L`};
  const [eq5,dn5]=pick([['N₂ + 3H₂ ⇌ 2NH₃',-2],['P'+J+'Cl₅ ⇌ P'+J+'Cl₃ + Cl₂',1],['N₂O₄ ⇌ 2NO₂',1],['2SO₂ + O₂ ⇌ 2SO₃',-1]]), K5=pick([0.5,2,4,10]), T5=pick([400,500,600,700]), RT=0.0831*T5, Kp5=K5*Math.pow(RT,dn5);
  const q5={q:tx('q5',{eq:eq5,K:K5,T:T5}),steps:[`Kp = Kc(RT)^Δn, R = 0.0831 L·${BAR}/(${MOL}·K)`,tx('s5b',{dn:dn5}),`Kp = ${K5} × (0.0831 × ${T5})^${dn5} = ${K5} × (${fmt(RT,1)})^${dn5}`],ans:'Kp ≈ '+sci(Kp5)};
  const x6=pick([0.2,0.35,0.5,1.2]);
  const q6={q:tx('q6',{x:x6}),steps:[tx('s6a'),`Kp = p(CO₂) = ${x6} ${BAR}`,tx('s6c')],ans:tx('a6',{x:x6})};
  const [T7,v7]=pick([[20,2.3],[25,3.2],[30,4.2],[40,7.4],[50,12.3]]);
  const q7={q:tx('q7',{T:T7,v:v7}),steps:[tx('s7a'),tx('s7b',{v:v7})],ans:tx('a7',{v:v7})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW; let gotT=false, gotP=false;
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='angle'||/^(°\s*c|℃|celsius)/.test(a)||starts(a,KW.temp)){ setP('T',n.v); gotT=true; n.kind=n.kind||'used'; }
    else if(n.kind==='pressure'){ setP('P',n.v*n.f/101.325); gotP=true; }
    else if(!n.kind&&(n.u==='atm'||starts(a,KW.atm))){ setP('P',n.v); n.kind='used'; gotP=true; }
    else if(n.kind==='length'||(!n.kind&&starts(a,KW.km))){ const h=n.kind==='length'?n.v*n.f:n.v*1000; const P=Math.round(Math.exp(-h/8000)*100)/100;
      setP('P',P,tx('und.alt',{h:fmt(h),P:fmt(P)})); n.kind=n.kind||'used'; gotP=true; } });
  if(!gotP&&x.has(q,KW.open)) setP('P',1,tx('und.open'));
  if(!gotT){ if(x.has(q,KW.ice)) setP('T',0); else if(x.has(q,KW.hot)) setP('T',80); } },
tests:[
  ["en","Haber process for ammonia at 450 °C and 200 atm","haber",{"T":450,"P":200}],
  ["en","fizzy drink bottle opened","fizzy",{"P":1}],
  ["en","NO2 and N2O4 tube in ice water at 0 °C","no2",{"T":0}],
  ["en","blood oxygen and haemoglobin at 5500 m altitude","blood",{"P":0.5}],
  ["en","Haber process at 300 atm and 400 °C, double the nitrogen","haber",{"T":400,"P":300,"c":2}],
  ["es","proceso Haber del amoníaco a 400 °C","haber",{"T":400}],
  ["es","botella de refresco abierta","fizzy",{"P":1}],
  ["hi","हेबर प्रक्रम से अमोनिया 200 वायुमंडल दाब पर","haber",{"P":200}],
  ["hi","ऊँचे पहाड़ पर रक्त में हीमोग्लोबिन और ऑक्सीजन 0.5 वायुमंडल","blood",{"P":0.5}],
  ["te","NO₂ N₂O₄ గొట్టం వేడి నీటిలో 80 డిగ్రీలు","no2",{"T":80}],
  ["te","సోడా సీసా తెరిచినప్పుడు","fizzy",{"P":1}],
  ["ta","மலை உச்சியில் இரத்த ஆக்சிஜன் ஹீமோகுளோபின் 0.5 வளிமண்டலம்","blood",{"P":0.5}],
  ["ta","பழுப்பு நைட்ரஜன் டைஆக்சைடு குழாய் பனிக்கட்டி நீரில்","no2",{"T":0}],
  ["kn","ಸೋಡಾ ಬಾಟಲಿ ತೆರೆದಾಗ","fizzy",{"P":1}],
  ["kn","ಹೇಬರ್ ವಿಧಾನ ಅಮೋನಿಯಾ 450 °C","haber",{"T":450}],
  ["en","water and water vapour equilibrium in a closed flask at 40 °C","vapour",{"T":40}],
  ["es","equilibrio agua y vapor de agua en un matraz cerrado a 40 °C","vapour",{"T":40}],
  ["hi","बंद फ्लास्क में जल और जलवाष्प का साम्य 40 °C","vapour",{"T":40}],
  ["te","మూసిన ఫ్లాస్క్‌లో నీరు నీటి ఆవిరి సమతాస్థితి 40 °C","vapour",{"T":40}],
  ["ta","மூடிய குடுவையில் நீர் நீராவி சமநிலை 40 °C","vapour",{"T":40}],
  ["kn","ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ನೀರು ನೀರಿನ ಆವಿ ಸಮತೋಲನ 40 °C","vapour",{"T":40}]
],
i18n:{
 en:{
  "sw.haber":"A factory makes ammonia (for fertiliser) from nitrogen and hydrogen gas.","sw.fizzy":"In a fizzy drink, carbon dioxide gas dissolves into the drink and also bubbles back out.","sw.no2":"A sealed tube holds brown nitrogen dioxide gas (teacher demo only: it is toxic).","sw.blood":"In your lungs, blood picks up oxygen, and it lets oxygen go again in your body.","sw.vapour":"In a closed flask, water evaporates and the vapour turns back into water.","sw.board1":"On the board: {T} °C, a pressure of {P} atm (1 atm is normal air pressure), and the usual amount of {re}.","sw.boardN":"On the board: {T} °C, a pressure of {P} atm (1 atm is normal air pressure), and {c} × the usual amount of {re}.","sw.idea":"This change is <b>reversible</b>: it runs both ways at once. At <b>equilibrium</b> both ways run at the same speed, so the amounts stay steady. Push it (heat it, squeeze it, add more) and it shifts to push back.","sw.now":"Right now <b>{y}%</b> is {pr} and {y2}% is {re}. At the example's start it was {y0}% {pr}.","sw.wThe":"it is hotter, and making {pr} gives out heat, so it runs backward to soak up the extra heat","sw.wTce":"it is cooler, and making {pr} gives out heat, so more is made to replace the lost heat","sw.wThn":"it is hotter, and making {pr} takes in heat, so more is made to soak up the extra heat","sw.wTcn":"it is cooler, and making {pr} takes in heat, so less is made","sw.wPhi":"the pressure is higher, and the {x} side has fewer gas molecules","sw.wPlo":"the pressure is lower, and the {x} side has more gas molecules","sw.wcMore":"there is more {re}, so some of it is used up","sw.wcLess":"there is less {re}, so some is made back","sw.none":"These are the example's own numbers, so nothing has shifted yet.","sw.shR":"It has shifted toward <b>{pr}</b>.","sw.shL":"It has shifted back toward <b>{re}</b>.","sw.shN":"Overall it has hardly shifted.","sw.shRW":"It has shifted toward <b>{pr}</b>. Why: {why}.","sw.shLW":"It has shifted back toward <b>{re}</b>. Why: {why}.","sw.shNW":"Overall it has hardly shifted. Why: {why}.","sw.bloodT":"Real bodies stay near 37 °C, so this temperature is only a what-if.","sw.bloodP":"That pressure is lower than at the top of Mount Everest (about 0.33 atm): only a what-if.","sw.boil":"Above 100 °C water boils away, so this is only a what-if.","sw.freeze":"Below 0 °C the water would freeze, so this is only a what-if.","sw.try":"Try it: drag the temperature or pressure and watch the arrow switch between \"shifts right\" and \"shifts left\".",
  "gb.q1":"Writing and using K: products over reactants, each to the power of its coefficient (leave out pure solids and liquids). Reverse the reaction → 1/K; multiply all coefficients by n → Kⁿ; add two reactions → multiply their K's. For gases Kp = Kc(RT)^Δn.",
  "gb.q2":"ICE table: write Initial concentrations, the Change (−x for reactants, +x for products, times the coefficients) and the Equilibrium row; put the equilibrium row into K and solve for x.",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI has K = {K}. You start with {c} M H₂ and {c} M I₂ and no HI. Use an ICE table to find [HI] at equilibrium.",
  "gb.qs1":"I: {c}, {c}, 0 · C: −x, −x, +2x · E: {c} − x, {c} − x, 2x",
  "gb.qq2":"For N₂ + 3 H₂ ⇌ 2 NH₃, K = {K}. Find K₁ for 2 NH₃ ⇌ N₂ + 3 H₂ and K₂ for ½ N₂ + 3/2 H₂ ⇌ NH₃.",
  "gb.qs2":"Reversed → 1/K; coefficients × ½ → K^½",
  "name":"Chemical Equilibrium & Le Chatelier","short":"A ⇌ B",
  "fsub":"in a closed system the forward and backward reactions run at the same rate; change the temperature, pressure or amounts and the equilibrium shifts to oppose the change",
  "idea":"At equilibrium the reaction has not stopped: reactants turn into products and products back into reactants at the same rate, so the amounts stay steady. Le Chatelier: disturb it and it shifts to undo part of the disturbance.",
  "p.T":"temperature","p.P":"pressure (atm)","p.c":"extra reactant added",
  "ex.haber":"🏭 Haber process: making ammonia","ex.fizzy":"🥤 Opening a fizzy drink bottle","ex.no2":"🧪 Brown NO₂ in hot and cold water","ex.blood":"🏔️ Blood oxygen at high altitude",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ gas","pr.fizzy":"dissolved CO₂","re.no2":"NO₂ (brown)","pr.no2":"N₂O₄ (colourless)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (oxygen-rich)",
  "v.eq":"reaction","v.dH":"ΔH (forward)","v.prod":"share of {x}","v.reac":"share of {x}","v.shift":"shift from the example",
  "u.atm":"atm","u.kj":"kJ/mol","u.M":"mol/L",
  "t1":"{eq}: at equilibrium {y}% is {x} (K′ = {K}). Both reactions keep running at equal speed.",
  "rT.up":"Hotter: the forward reaction gives out heat (ΔH = {dH} kJ), so the equilibrium shifts left to soak up the extra heat.",
  "rT.dn":"Cooler: the forward reaction gives out heat (ΔH = {dH} kJ), so the equilibrium shifts right to make up the lost heat.",
  "rT.upE":"Hotter: the forward change takes in heat (ΔH = +{dH} kJ), so the equilibrium shifts right to use up the extra heat.","rT.dnE":"Cooler: the forward change takes in heat (ΔH = +{dH} kJ), so the equilibrium shifts left, giving out heat to make up for the loss.",
  "rP.up":"Higher pressure: it shifts right, towards the side with fewer gas molecules.",
  "rP.dn":"Lower pressure: it shifts left, towards the side with more gas molecules.",
  "rc.up":"More reactant: it shifts right to use some of it up.","rc.dn":"Less reactant: it shifts left to replace some of it.",
  "r.none":"These are the example's own numbers. Change the temperature, pressure or reactant and watch which way it shifts.",
  "t3":"Ask: in the Haber process a low temperature gives more ammonia. Why do factories still use about 450 °C? (At low temperature the reaction is far too slow: 450 °C with an iron catalyst is a compromise.)",
  "t4.haber":"Ammonia from the Haber process makes urea and other fertilisers that feed about half the world. Here {y}% of the gas is ammonia; it is cooled to liquid and the rest goes round again.",
  "t4.fizzy":"Sealed, the gas above the drink is at high pressure, so lots of CO₂ stays dissolved. Open it and the pressure drops to 1 atm: the equilibrium shifts to gas and it fizzes. Now {y}% of the CO₂ is dissolved.",
  "t4.no2":"Teacher demo with sealed tubes only (NO₂ is toxic). In ice water the tube goes pale; in hot water it turns dark brown. At {T} °C, {y}% is colourless N₂O₄.",
  "t4.blood":"At {P} atm there is less oxygen in each breath, so haemoglobin carries less: {y}% saturated. Trekkers climb slowly so the body can make more red blood cells.",
  "c.right":"→ shifts right (more products)","c.left":"← shifts left (more reactants)","c.none":"⇌ no shift","c.re":"reactants","c.pr":"products",
  "c.ref":"- - - example start: {y}% products","c.open":"opened: gas escapes","c.shut":"sealed: gas under pressure","c.brown":"brown = NO₂","c.alt":"altitude ≈ {h} m",
  "und.alt":"{h} m up → air pressure ≈ {P} atm","und.open":"opened → 1 atm",
  "q1":"On the board: {eq} at {T} °C and {P} atm, reactant × {c}: {y}% is {x}. If the pressure is doubled (same temperature), which way does it shift and what is the new share?",
  "s1a":"Doubling the pressure multiplies K′ by 2^{n} = {f}",
  "a1":"shifts right: about {y}%",
  "q2":"At equilibrium: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}. Find Kc for H₂ + I₂ ⇌ 2HI.",
  "q3":"For N₂O₄ ⇌ 2NO₂, Kc = {K}. A flask has [N₂O₄] = {x} {u} and [NO₂] = {y} {u}. Is it at equilibrium? If not, which way will it go?",
  "s3f":"Q = {Q} < K = {K}: too few products","s3b":"Q = {Q} > K = {K}: too many products","s3e":"Q = {Q} = K = {K}",
  "a3f":"not at equilibrium: it goes forward, more brown NO₂","a3b":"not at equilibrium: it goes backward, more N₂O₄","a3e":"at equilibrium: no change",
  "q4":"A sealed bottle at {P} atm holds {g} g of CO₂ dissolved per litre. When opened (1 atm, same temperature), how much stays dissolved?",
  "s4a":"Dissolved gas is proportional to its pressure (Henry's law)",
  "s4c":"{d} g per litre comes out as bubbles",
  "ex.vapour":"💧 Water and vapour in a closed flask",
  "re.vapour":"liquid water",
  "pr.vapour":"water vapour",
  "t4.vapour":"A physical equilibrium: in a closed flask water evaporates and vapour condenses at the same rate, so the vapour pressure stays fixed at a given temperature. Heating shifts it to vapour (evaporation takes in heat); squeezing (higher pressure) shifts it to liquid. Now {y}% is vapour at {T} °C.",
  "t5":"For gases K can use partial pressures: Kp = Kc(RT)^Δn, Δn = gas moles on the right − on the left. For {eq}, Δn = {dn}, so at {T} °C Kp = Kc × {f}.",
  "t5x":"Kp = Kc(RT)^Δn is for reactions where every changing substance is a gas (Haber: Δn = −2). Here a gas meets a liquid or a solution, so K mixes a pressure with a concentration.",
  "t6.haber":"Homogeneous equilibrium: N₂, H₂ and NH₃ are all gases (one phase).",
  "t6.fizzy":"Heterogeneous equilibrium: gas above, solution below (two phases).",
  "t6.no2":"Homogeneous equilibrium: both NO₂ and N₂O₄ are gases.",
  "t6.blood":"Heterogeneous equilibrium: oxygen gas in the lungs, haemoglobin in the blood.",
  "t6.vapour":"Heterogeneous equilibrium: liquid and vapour, so Kp = p(H₂O), the vapour pressure.",
  "t6":"Pure solids and pure liquids are left out of K (their concentration is fixed): for Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g), Kp = p(CO₂).",
  "t7":"Physical processes reach equilibrium too: ice ⇌ water at 0 °C and 1 atm (melting point), water ⇌ vapour in a closed bottle (vapour pressure), solid sugar ⇌ dissolved sugar in a saturated solution, and gas ⇌ dissolved gas (Henry's law).",
  "c.evap":"evaporation ⇌ condensation",
  "a1l":"shifts left: about {y}%",
  "q5":"For {eq}, Kc = {K} at {T} K. Find Kp.",
  "s5b":"Δn = gas moles right − left = {dn}",
  "q6":"Limestone is heated in a closed kiln: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g). At equilibrium p(CO₂) = {x} bar. Write Kp and find it. Does adding more limestone change it?",
  "s6a":"Heterogeneous: the two solids are left out of Kp",
  "s6c":"Adding more solid does not change p(CO₂) at this temperature",
  "a6":"Kp = {x} bar; more limestone: no change",
  "q7":"Water in a sealed bottle at {T} °C has a vapour pressure of {v} kPa. The bottle's volume is doubled at the same temperature. What is the vapour pressure when equilibrium returns?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) depends only on temperature",
  "s7b":"More water evaporates until p(H₂O) = {v} kPa again",
  "a7":"{v} kPa (unchanged)"
 },
 es:{
  "sw.haber":"Una fábrica obtiene amoníaco (para fertilizantes) a partir de los gases nitrógeno e hidrógeno.","sw.fizzy":"En un refresco con gas, el dióxido de carbono se disuelve en la bebida y también vuelve a salir en burbujas.","sw.no2":"Un tubo sellado contiene dióxido de nitrógeno, un gas marrón (solo demostración del docente: es tóxico).","sw.blood":"En los pulmones la sangre recoge oxígeno, y lo vuelve a soltar en el resto del cuerpo.","sw.vapour":"En un matraz cerrado el agua se evapora y el vapor vuelve a convertirse en agua.","sw.board1":"En la pizarra: {T} °C, una presión de {P} atm (1 atm es la presión normal del aire) y la cantidad habitual de {re}.","sw.boardN":"En la pizarra: {T} °C, una presión de {P} atm (1 atm es la presión normal del aire) y {c} × la cantidad habitual de {re}.","sw.idea":"Este cambio es <b>reversible</b>: ocurre en los dos sentidos a la vez. En el <b>equilibrio</b> los dos sentidos van a la misma velocidad, así que las cantidades no cambian. Si lo empujas (lo calientas, lo aprietas, añades más), se desplaza para contrarrestarlo.","sw.now":"Ahora mismo el <b>{y}%</b> es {pr} y el {y2}% es {re}. Al empezar el ejemplo era {y0}% {pr}.","sw.wThe":"hace más calor, y formar {pr} desprende calor, así que la reacción va hacia atrás para absorber el calor sobrante","sw.wTce":"hace más frío, y formar {pr} desprende calor, así que se forma más para reponer el calor perdido","sw.wThn":"hace más calor, y formar {pr} absorbe calor, así que se forma más para gastar el calor sobrante","sw.wTcn":"hace más frío, y formar {pr} absorbe calor, así que se forma menos","sw.wPhi":"la presión es mayor, y el lado de {x} tiene menos moléculas de gas","sw.wPlo":"la presión es menor, y el lado de {x} tiene más moléculas de gas","sw.wcMore":"hay más {re}, así que se gasta una parte","sw.wcLess":"hay menos {re}, así que se vuelve a formar una parte","sw.none":"Estos son los números del propio ejemplo, así que todavía no se ha desplazado nada.","sw.shR":"Se ha desplazado hacia <b>{pr}</b>.","sw.shL":"Se ha desplazado de vuelta hacia <b>{re}</b>.","sw.shN":"En conjunto casi no se ha desplazado.","sw.shRW":"Se ha desplazado hacia <b>{pr}</b>. Por qué: {why}.","sw.shLW":"Se ha desplazado de vuelta hacia <b>{re}</b>. Por qué: {why}.","sw.shNW":"En conjunto casi no se ha desplazado. Por qué: {why}.","sw.bloodT":"Un cuerpo real se mantiene cerca de 37 °C, así que esta temperatura es solo un \"¿y si...?\".","sw.bloodP":"Esa presión es menor que en la cima del Everest (unos 0.33 atm): solo un \"¿y si...?\".","sw.boil":"Por encima de 100 °C el agua hierve y se va, así que esto es solo un \"¿y si...?\".","sw.freeze":"Por debajo de 0 °C el agua se congelaría, así que esto es solo un \"¿y si...?\".","sw.try":"Pruébalo: arrastra la temperatura o la presión y mira cómo la flecha cambia entre \"se desplaza a la derecha\" y \"se desplaza a la izquierda\".",
  "gb.q1":"Escribir y usar K: productos sobre reactivos, cada uno elevado a su coeficiente (sin sólidos ni líquidos puros). Invertir la reacción → 1/K; multiplicar todos los coeficientes por n → Kⁿ; sumar dos reacciones → multiplicar sus K. Para gases Kp = Kc(RT)^Δn.",
  "gb.q2":"Tabla ICE: escribe las concentraciones Iniciales, el Cambio (−x en reactivos, +x en productos, por los coeficientes) y la fila de Equilibrio; sustituye esa fila en K y despeja x.",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI tiene K = {K}. Empiezas con {c} M de H₂ y {c} M de I₂ y nada de HI. Usa una tabla ICE para hallar [HI] en el equilibrio.",
  "gb.qs1":"I: {c}, {c}, 0 · C: −x, −x, +2x · E: {c} − x, {c} − x, 2x",
  "gb.qq2":"Para N₂ + 3 H₂ ⇌ 2 NH₃, K = {K}. Halla K₁ de 2 NH₃ ⇌ N₂ + 3 H₂ y K₂ de ½ N₂ + 3/2 H₂ ⇌ NH₃.",
  "gb.qs2":"Invertida → 1/K; coeficientes × ½ → K^½",
  "name":"Equilibrio químico y Le Chatelier","short":"A ⇌ B",
  "fsub":"en un sistema cerrado las reacciones directa e inversa van a la misma velocidad; si cambias la temperatura, la presión o las cantidades, el equilibrio se desplaza para oponerse al cambio",
  "idea":"En el equilibrio la reacción no se ha detenido: los reactivos pasan a productos y los productos vuelven a reactivos a la misma velocidad, así que las cantidades no cambian. Le Chatelier: si lo alteras, se desplaza para deshacer parte de la alteración.",
  "p.T":"temperatura","p.P":"presión (atm)","p.c":"reactivo extra añadido",
  "ex.haber":"🏭 Proceso Haber: obtener amoníaco","ex.fizzy":"🥤 Abrir una botella de refresco con gas","ex.no2":"🧪 NO₂ marrón en agua caliente y fría","ex.blood":"🏔️ Oxígeno en la sangre a gran altitud",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ gaseoso","pr.fizzy":"CO₂ disuelto","re.no2":"NO₂ (marrón)","pr.no2":"N₂O₄ (incoloro)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (rica en oxígeno)",
  "v.eq":"reacción","v.dH":"ΔH (directa)","v.prod":"proporción de {x}","v.reac":"proporción de {x}","v.shift":"desplazamiento desde el ejemplo",
  "u.atm":"atmósferas","u.kj":"kJ/mol","u.M":"mol/L",
  "t1":"{eq}: en el equilibrio, el {y}% es {x} (K′ = {K}). Las dos reacciones siguen a la misma velocidad.",
  "rT.up":"Más calor: la reacción directa desprende calor (ΔH = {dH} kJ), así que el equilibrio se desplaza a la izquierda para absorber el calor extra.",
  "rT.dn":"Más frío: la reacción directa desprende calor (ΔH = {dH} kJ), así que el equilibrio se desplaza a la derecha para reponer el calor perdido.",
  "rT.upE":"Más caliente: el cambio directo absorbe calor (ΔH = +{dH} kJ), así que el equilibrio se desplaza a la derecha para gastar el calor extra.","rT.dnE":"Más frío: el cambio directo absorbe calor (ΔH = +{dH} kJ), así que el equilibrio se desplaza a la izquierda y libera calor para compensar.",
  "rP.up":"Más presión: se desplaza a la derecha, hacia el lado con menos moléculas de gas.",
  "rP.dn":"Menos presión: se desplaza a la izquierda, hacia el lado con más moléculas de gas.",
  "rc.up":"Más reactivo: se desplaza a la derecha para gastar parte de él.","rc.dn":"Menos reactivo: se desplaza a la izquierda para reponer parte de él.",
  "r.none":"Estos son los valores del propio ejemplo. Cambia la temperatura, la presión o el reactivo y observa hacia dónde se desplaza.",
  "t3":"Pregunta: en el proceso Haber una temperatura baja da más amoníaco. ¿Por qué las fábricas usan unos 450 °C? (A baja temperatura la reacción es demasiado lenta: 450 °C con un catalizador de hierro es un compromiso.)",
  "t4.haber":"El amoníaco del proceso Haber sirve para hacer urea y otros fertilizantes que alimentan a la mitad del mundo. Aquí el {y}% del gas es amoníaco; se enfría hasta líquido y el resto vuelve a pasar.",
  "t4.fizzy":"Cerrada, el gas sobre la bebida está a alta presión y mucho CO₂ sigue disuelto. Al abrirla la presión baja a 1 atm: el equilibrio se desplaza hacia el gas y burbujea. Ahora está disuelto el {y}% del CO₂.",
  "t4.no2":"Solo demostración del docente con tubos sellados (el NO₂ es tóxico). En agua con hielo el tubo palidece; en agua caliente se vuelve marrón oscuro. A {T} °C, el {y}% es N₂O₄ incoloro.",
  "t4.blood":"A {P} atm cada respiración trae menos oxígeno, así que la hemoglobina lleva menos: {y}% de saturación. Los montañistas suben despacio para que el cuerpo fabrique más glóbulos rojos.",
  "c.right":"→ se desplaza a la derecha (más productos)","c.left":"← se desplaza a la izquierda (más reactivos)","c.none":"⇌ sin desplazamiento","c.re":"reactivos","c.pr":"productos",
  "c.ref":"- - - inicio del ejemplo: {y}% productos","c.open":"abierta: escapa el gas","c.shut":"cerrada: gas a presión","c.brown":"marrón = NO₂","c.alt":"altitud ≈ {h} m",
  "und.alt":"{h} m de altura → presión del aire ≈ {P} atm","und.open":"abierta → 1 atm",
  "q1":"En la pizarra: {eq} a {T} °C y {P} atm, reactivo × {c}: el {y}% es {x}. Si se duplica la presión (misma temperatura), ¿hacia dónde se desplaza y cuál es la nueva proporción?",
  "s1a":"Duplicar la presión multiplica K′ por 2^{n} = {f}",
  "a1":"se desplaza a la derecha: cerca del {y}%",
  "q2":"En el equilibrio: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}. Halla Kc para H₂ + I₂ ⇌ 2HI.",
  "q3":"Para N₂O₄ ⇌ 2NO₂, Kc = {K}. Un matraz tiene [N₂O₄] = {x} {u} y [NO₂] = {y} {u}. ¿Está en equilibrio? Si no, ¿hacia dónde irá?",
  "s3f":"Q = {Q} < K = {K}: faltan productos","s3b":"Q = {Q} > K = {K}: sobran productos","s3e":"Q = {Q} = K = {K}",
  "a3f":"no está en equilibrio: avanza, más NO₂ marrón","a3b":"no está en equilibrio: retrocede, más N₂O₄","a3e":"está en equilibrio: no cambia",
  "q4":"Una botella cerrada a {P} atm tiene {g} g de CO₂ disuelto por litro. Al abrirla (1 atm, misma temperatura), ¿cuánto sigue disuelto?",
  "s4a":"El gas disuelto es proporcional a su presión (ley de Henry)",
  "s4c":"{d} g por litro salen como burbujas",
  "ex.vapour":"💧 Agua y vapor en un matraz cerrado",
  "re.vapour":"agua líquida",
  "pr.vapour":"vapor de agua",
  "t4.vapour":"Un equilibrio físico: en un matraz cerrado el agua se evapora y el vapor se condensa a la misma velocidad, así que la presión de vapor queda fija a cada temperatura. Calentar lo desplaza hacia el vapor (evaporar absorbe calor); comprimir (más presión) lo desplaza hacia el líquido. Ahora {y}% es vapor a {T} °C.",
  "t5":"Para gases K puede usar presiones parciales: Kp = Kc(RT)^Δn, Δn = moles de gas a la derecha − a la izquierda. Para {eq}, Δn = {dn}, así que a {T} °C Kp = Kc × {f}.",
  "t5x":"Kp = Kc(RT)^Δn sirve cuando todas las sustancias que cambian son gases (Haber: Δn = −2). Aquí un gas se encuentra con un líquido o una disolución, así que K mezcla una presión con una concentración.",
  "t6.haber":"Equilibrio homogéneo: N₂, H₂ y NH₃ son todos gases (una sola fase).",
  "t6.fizzy":"Equilibrio heterogéneo: gas arriba, disolución abajo (dos fases).",
  "t6.no2":"Equilibrio homogéneo: NO₂ y N₂O₄ son gases.",
  "t6.blood":"Equilibrio heterogéneo: oxígeno gaseoso en los pulmones, hemoglobina en la sangre.",
  "t6.vapour":"Equilibrio heterogéneo: líquido y vapor, así que Kp = p(H₂O), la presión de vapor.",
  "t6":"Los sólidos y líquidos puros no entran en K (su concentración es fija): para Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g), Kp = p(CO₂).",
  "t7":"Los procesos físicos también llegan al equilibrio: hielo ⇌ agua a 0 °C y 1 atm (punto de fusión), agua ⇌ vapor en una botella cerrada (presión de vapor), azúcar sólido ⇌ azúcar disuelto en una disolución saturada, y gas ⇌ gas disuelto (ley de Henry).",
  "c.evap":"evaporación ⇌ condensación",
  "a1l":"se desplaza a la izquierda: cerca de {y}%",
  "q5":"Para {eq}, Kc = {K} a {T} K. Halla Kp.",
  "s5b":"Δn = moles de gas derecha − izquierda = {dn}",
  "q6":"Se calienta caliza en un horno cerrado: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g). En el equilibrio p(CO₂) = {x} bar. Escribe Kp y hállalo. ¿Cambia si se añade más caliza?",
  "s6a":"Heterogéneo: los dos sólidos no entran en Kp",
  "s6c":"Añadir más sólido no cambia p(CO₂) a esta temperatura",
  "a6":"Kp = {x} bar; más caliza: sin cambio",
  "q7":"El agua de una botella sellada a {T} °C tiene una presión de vapor de {v} kPa. Se duplica el volumen a la misma temperatura. ¿Cuál es la presión de vapor al volver al equilibrio?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) solo depende de la temperatura",
  "s7b":"Se evapora más agua hasta que p(H₂O) = {v} kPa otra vez",
  "a7":"{v} kPa (igual)"
 },
 hi:{
  "sw.haber":"एक कारखाना नाइट्रोजन और हाइड्रोजन गैस से अमोनिया (उर्वरक के लिए) बनाता है।","sw.fizzy":"सोडा में कार्बन डाइऑक्साइड गैस पेय में घुलती है और बुलबुले बनकर वापस बाहर भी निकलती है।","sw.no2":"एक बंद नली में भूरी नाइट्रोजन डाइऑक्साइड गैस है (केवल शिक्षक प्रदर्शन: यह विषैली है)।","sw.blood":"फेफड़ों में रक्त ऑक्सीजन लेता है, और शरीर में जाकर उसे फिर छोड़ देता है।","sw.vapour":"बंद फ्लास्क में पानी भाप बनकर उड़ता है और भाप फिर से पानी बन जाती है।","sw.board1":"बोर्ड पर: {T} °C, दाब {P} atm (1 atm हवा का सामान्य दाब है), और अभिकारक की सामान्य मात्रा: {re}।","sw.boardN":"बोर्ड पर: {T} °C, दाब {P} atm (1 atm हवा का सामान्य दाब है), और अभिकारक सामान्य मात्रा का {c} गुना: {re}।","sw.idea":"यह बदलाव <b>उत्क्रमणीय</b> है: यह एक साथ दोनों ओर चलता है। <b>साम्य</b> पर दोनों ओर की चाल बराबर होती है, इसलिए मात्राएँ स्थिर रहती हैं। इसे छेड़िए (गरम कीजिए, दबाइए, और मिलाइए) तो यह उलटा धक्का देने की ओर खिसकता है।","sw.now":"अभी <b>{y}%</b> हिस्सा {pr} है और {y2}% हिस्सा {re} है। उदाहरण की शुरुआत में {pr} का हिस्सा {y0}% था।","sw.wThe":"तापमान ज़्यादा है, और {pr} बनने में ऊष्मा निकलती है, इसलिए अतिरिक्त ऊष्मा सोखने के लिए अभिक्रिया उलटी चलती है","sw.wTce":"तापमान कम है, और {pr} बनने में ऊष्मा निकलती है, इसलिए खोई ऊष्मा की भरपाई के लिए ज़्यादा उत्पाद बनता है","sw.wThn":"तापमान ज़्यादा है, और {pr} बनने में ऊष्मा लगती है, इसलिए अतिरिक्त ऊष्मा सोखने के लिए ज़्यादा उत्पाद बनता है","sw.wTcn":"तापमान कम है, और {pr} बनने में ऊष्मा लगती है, इसलिए कम उत्पाद बनता है","sw.wPhi":"दाब ज़्यादा है, और जिस ओर ये हैं वहाँ गैस के अणु कम हैं: {x}","sw.wPlo":"दाब कम है, और जिस ओर ये हैं वहाँ गैस के अणु ज़्यादा हैं: {x}","sw.wcMore":"अभिकारक ज़्यादा है ({re}), इसलिए उसका कुछ हिस्सा खर्च हो जाता है","sw.wcLess":"अभिकारक कम है ({re}), इसलिए कुछ फिर से बनता है","sw.none":"ये उदाहरण के अपने अंक हैं, इसलिए अभी कुछ नहीं खिसका है।","sw.shR":"साम्य इस ओर खिसका है: <b>{pr}</b>।","sw.shL":"साम्य वापस इस ओर खिसका है: <b>{re}</b>।","sw.shN":"कुल मिलाकर यह लगभग नहीं खिसका है।","sw.shRW":"साम्य इस ओर खिसका है: <b>{pr}</b>। क्यों: {why}।","sw.shLW":"साम्य वापस इस ओर खिसका है: <b>{re}</b>। क्यों: {why}।","sw.shNW":"कुल मिलाकर यह लगभग नहीं खिसका है। क्यों: {why}।","sw.bloodT":"असली शरीर लगभग 37 °C पर रहता है, इसलिए यह तापमान बस \"अगर ऐसा हो तो\" वाली कल्पना है।","sw.bloodP":"यह दाब माउंट एवरेस्ट की चोटी (लगभग 0.33 atm) से भी कम है: बस एक कल्पना।","sw.boil":"100 °C से ऊपर पानी उबलकर उड़ जाता है, इसलिए यह बस एक कल्पना है।","sw.freeze":"0 °C से नीचे पानी जम जाएगा, इसलिए यह बस एक कल्पना है।","sw.try":"करके देखिए: तापमान या दाब खिसकाइए और देखिए तीर \"दाईं ओर खिसकाव\" और \"बाईं ओर खिसकाव\" के बीच कैसे बदलता है।",
  "gb.q1":"K लिखना और प्रयोग करना: उत्पाद ÷ अभिकारक, हर एक की घात उसका गुणांक (शुद्ध ठोस और द्रव छोड़िए)। अभिक्रिया उलटें → 1/K; सभी गुणांक n गुना → Kⁿ; दो अभिक्रियाएँ जोड़ें → उनके K गुणा करें। गैसों के लिए Kp = Kc(RT)^Δn।",
  "gb.q2":"I⁠C⁠E सारणी: प्रारंभिक सांद्रताएँ, परिवर्तन (अभिकारकों के लिए −x, उत्पादों के लिए +x, गुणांकों सहित) और साम्य पंक्ति लिखिए; साम्य पंक्ति को K में रखकर x निकालिए।",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI का K = {K} है। आप {c} M H₂ और {c} M I₂ से शुरू करते हैं, HI नहीं है। ICE सारणी से साम्य पर [HI] ज्ञात कीजिए।",
  "gb.qs1":"प्रारंभ: {c}, {c}, 0 · परिवर्तन: −x, −x, +2x · साम्य: {c} − x, {c} − x, 2x",
  "gb.qq2":"N₂ + 3 H₂ ⇌ 2 NH₃ के लिए K = {K}। 2 NH₃ ⇌ N₂ + 3 H₂ का K₁ और ½ N₂ + 3/2 H₂ ⇌ NH₃ का K₂ ज्ञात कीजिए।",
  "gb.qs2":"उलटी → 1/K; गुणांक × ½ → K^½",
  "name":"रासायनिक साम्य और ला-शातेलिए सिद्धांत","short":"A ⇌ B",
  "fsub":"बंद निकाय में अग्र और पश्च अभिक्रियाएँ समान दर से चलती हैं; ताप, दाब या मात्रा बदलने पर साम्य उस बदलाव का विरोध करने की दिशा में खिसकता है",
  "idea":"साम्य पर अभिक्रिया रुकती नहीं: अभिकारक उत्पाद बनते हैं और उत्पाद फिर अभिकारक बनते हैं, दोनों समान दर से, इसलिए मात्राएँ स्थिर रहती हैं। ला-शातेलिए: छेड़ने पर साम्य उस छेड़छाड़ को कुछ हद तक मिटाने की ओर खिसकता है।",
  "p.T":"ताप","p.P":"दाब (वायुमंडल)","p.c":"मिलाया गया अतिरिक्त अभिकारक",
  "ex.haber":"🏭 हेबर प्रक्रम: अमोनिया बनाना","ex.fizzy":"🥤 सोडा की बोतल खोलना","ex.no2":"🧪 गरम और ठंडे पानी में भूरी NO₂","ex.blood":"🏔️ ऊँचाई पर रक्त में ऑक्सीजन",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ गैस","pr.fizzy":"घुली CO₂","re.no2":"NO₂ (भूरी)","pr.no2":"N₂O₄ (रंगहीन)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (ऑक्सीजन युक्त)",
  "v.eq":"अभिक्रिया","v.dH":"ΔH (अग्र)","v.prod":"{x} का अंश","v.reac":"{x} का अंश","v.shift":"उदाहरण से खिसकाव",
  "u.atm":"वायुमंडल","u.kj":"kJ/मोल","u.M":"मोल/L",
  "t1":"{eq}: साम्य पर {y}% {x} है (K′ = {K})। दोनों अभिक्रियाएँ समान गति से चलती रहती हैं।",
  "rT.up":"अधिक ताप: अग्र अभिक्रिया ऊष्मा देती है (ΔH = {dH} kJ), इसलिए साम्य अतिरिक्त ऊष्मा सोखने के लिए बाईं ओर खिसकता है।",
  "rT.dn":"कम ताप: अग्र अभिक्रिया ऊष्मा देती है (ΔH = {dH} kJ), इसलिए साम्य खोई ऊष्मा की भरपाई के लिए दाईं ओर खिसकता है।",
  "rT.upE":"अधिक गर्म: अग्र परिवर्तन ऊष्मा लेता है (ΔH = +{dH} kJ), इसलिए अतिरिक्त ऊष्मा खपाने के लिए साम्य दाईं ओर खिसकता है।","rT.dnE":"अधिक ठंडा: अग्र परिवर्तन ऊष्मा लेता है (ΔH = +{dH} kJ), इसलिए साम्य बाईं ओर खिसककर ऊष्मा देता है और कमी पूरी करता है।",
  "rP.up":"अधिक दाब: साम्य दाईं ओर, कम गैस अणुओं वाली ओर खिसकता है।",
  "rP.dn":"कम दाब: साम्य बाईं ओर, अधिक गैस अणुओं वाली ओर खिसकता है।",
  "rc.up":"अधिक अभिकारक: साम्य उसे कुछ खर्च करने के लिए दाईं ओर खिसकता है।","rc.dn":"कम अभिकारक: साम्य उसकी भरपाई के लिए बाईं ओर खिसकता है।",
  "r.none":"ये उदाहरण के अपने मान हैं। ताप, दाब या अभिकारक बदलिए और देखिए साम्य किधर खिसकता है।",
  "t3":"पूछिए: हेबर प्रक्रम में कम ताप पर अमोनिया अधिक बनती है। फिर भी कारखाने लगभग 450 °C क्यों रखते हैं? (कम ताप पर अभिक्रिया बहुत धीमी होती है: लोहे के उत्प्रेरक के साथ 450 °C एक समझौता है।)",
  "t4.haber":"हेबर प्रक्रम की अमोनिया से यूरिया और दूसरे उर्वरक बनते हैं जो दुनिया की लगभग आधी आबादी का पेट भरते हैं। यहाँ गैस का {y}% अमोनिया है; उसे ठंडा कर द्रव बनाया जाता है और बाकी गैस फिर घूमती है।",
  "t4.fizzy":"बंद बोतल में पेय के ऊपर गैस अधिक दाब पर होती है, इसलिए बहुत CO₂ घुली रहती है। खोलते ही दाब 1 वायुमंडल हो जाता है: साम्य गैस की ओर खिसकता है और बुलबुले उठते हैं। अभी {y}% CO₂ घुली है।",
  "t4.no2":"केवल बंद नलियों से शिक्षक प्रदर्शन (NO₂ विषैली है)। बर्फ़ के पानी में नली हल्की हो जाती है; गरम पानी में गहरी भूरी। {T} °C पर {y}% रंगहीन N₂O₄ है।",
  "t4.blood":"{P} वायुमंडल पर हर साँस में ऑक्सीजन कम होती है, इसलिए हीमोग्लोबिन कम ऑक्सीजन ले पाता है: {y}% संतृप्त। पर्वतारोही धीरे चढ़ते हैं ताकि शरीर अधिक लाल रक्त कोशिकाएँ बना सके।",
  "c.right":"→ दाईं ओर खिसकाव (अधिक उत्पाद)","c.left":"← बाईं ओर खिसकाव (अधिक अभिकारक)","c.none":"⇌ कोई खिसकाव नहीं","c.re":"अभिकारक","c.pr":"उत्पाद",
  "c.ref":"- - - उदाहरण की शुरुआत: {y}% उत्पाद","c.open":"खुली: गैस निकलती है","c.shut":"बंद: गैस दाब में","c.brown":"भूरा = NO₂","c.alt":"ऊँचाई ≈ {h} m",
  "und.alt":"{h} m ऊँचाई → वायु दाब ≈ {P} वायुमंडल","und.open":"खोली गई → 1 वायुमंडल",
  "q1":"बोर्ड पर: {eq}, {T} °C और {P} वायुमंडल पर, अभिकारक × {c}: {y}% {x} है। दाब दोगुना करने पर (ताप वही) साम्य किधर खिसकेगा और नया अंश क्या होगा?",
  "s1a":"दाब दोगुना करने से K′ गुणा 2^{n} = {f}",
  "a1":"दाईं ओर खिसकता है: लगभग {y}%",
  "q2":"साम्य पर: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}। H₂ + I₂ ⇌ 2HI के लिए Kc ज्ञात कीजिए।",
  "q3":"N₂O₄ ⇌ 2NO₂ के लिए Kc = {K}। एक फ्लास्क में [N₂O₄] = {x} {u} और [NO₂] = {y} {u} है। क्या यह साम्य पर है? नहीं तो किधर जाएगा?",
  "s3f":"Q = {Q} < K = {K}: उत्पाद कम हैं","s3b":"Q = {Q} > K = {K}: उत्पाद अधिक हैं","s3e":"Q = {Q} = K = {K}",
  "a3f":"साम्य पर नहीं: अग्र दिशा में, अधिक भूरी NO₂","a3b":"साम्य पर नहीं: पश्च दिशा में, अधिक N₂O₄","a3e":"साम्य पर: कोई परिवर्तन नहीं",
  "q4":"{P} वायुमंडल पर बंद बोतल में प्रति लीटर {g} g CO₂ घुली है। खोलने पर (1 वायुमंडल, ताप वही) कितनी घुली रहेगी?",
  "s4a":"घुली गैस उसके दाब के समानुपाती होती है (हेनरी का नियम)",
  "s4c":"प्रति लीटर {d} g बुलबुले बनकर निकलती है",
  "ex.vapour":"💧 बंद फ्लास्क में जल और जलवाष्प",
  "re.vapour":"द्रव जल",
  "pr.vapour":"जलवाष्प",
  "t4.vapour":"भौतिक साम्य: बंद फ्लास्क में जल वाष्पित होता है और वाष्प उसी दर से संघनित होती है, इसलिए किसी ताप पर वाष्प दाब स्थिर रहता है। गरम करने पर साम्य वाष्प की ओर जाता है (वाष्पन ऊष्मा लेता है); दाब बढ़ाने पर द्रव की ओर। अभी {T} °C पर {y}% वाष्प है।",
  "t5":"गैसों के लिए K आंशिक दाबों से लिखा जा सकता है: Kp = Kc(RT)^Δn, Δn = दाईं ओर गैस के मोल − बाईं ओर। {eq} में Δn = {dn}, इसलिए {T} °C पर Kp = Kc × {f}।",
  "t5x":"Kp = Kc(RT)^Δn तब लागू है जब बदलने वाले सभी पदार्थ गैस हों (हेबर: Δn = −2)। यहाँ गैस द्रव या विलयन से मिलती है, इसलिए K में दाब और सांद्रता दोनों आते हैं।",
  "t6.haber":"समांगी साम्य: N₂, H₂ और NH₃ सभी गैसें हैं (एक प्रावस्था)।",
  "t6.fizzy":"विषमांगी साम्य: ऊपर गैस, नीचे विलयन (दो प्रावस्थाएँ)।",
  "t6.no2":"समांगी साम्य: NO₂ और N₂O₄ दोनों गैसें हैं।",
  "t6.blood":"विषमांगी साम्य: फेफड़ों में ऑक्सीजन गैस, रक्त में हीमोग्लोबिन।",
  "t6.vapour":"विषमांगी साम्य: द्रव और वाष्प, इसलिए Kp = p(H₂O), यानी वाष्प दाब।",
  "t6":"शुद्ध ठोस और शुद्ध द्रव K में नहीं लिखे जाते (उनकी सांद्रता स्थिर है): Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g) के लिए Kp = p(CO₂)।",
  "t7":"भौतिक प्रक्रम भी साम्य में आते हैं: 0 °C और 1 वायुमंडल पर बर्फ ⇌ जल (गलनांक), बंद बोतल में जल ⇌ वाष्प (वाष्प दाब), संतृप्त विलयन में ठोस चीनी ⇌ घुली चीनी, और गैस ⇌ घुली गैस (हेनरी का नियम)।",
  "c.evap":"वाष्पन ⇌ संघनन",
  "a1l":"बाईं ओर खिसकता है: लगभग {y}%",
  "q5":"{eq} के लिए {T} K पर Kc = {K} है। Kp ज्ञात कीजिए।",
  "s5b":"Δn = दाईं ओर गैस के मोल − बाईं ओर = {dn}",
  "q6":"बंद भट्ठी में चूना पत्थर गरम किया जाता है: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g)। साम्य पर p(CO₂) = {x} बार। Kp लिखिए और ज्ञात कीजिए। क्या और चूना पत्थर डालने से यह बदलेगा?",
  "s6a":"विषमांगी: दोनों ठोस Kp में नहीं आते",
  "s6c":"इस ताप पर और ठोस डालने से p(CO₂) नहीं बदलता",
  "a6":"Kp = {x} बार; और चूना पत्थर: कोई बदलाव नहीं",
  "q7":"{T} °C पर बंद बोतल के जल का वाष्प दाब {v} kPa है। उसी ताप पर बोतल का आयतन दोगुना किया जाता है। साम्य लौटने पर वाष्प दाब कितना होगा?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) केवल ताप पर निर्भर है",
  "s7b":"और जल वाष्पित होता है जब तक p(H₂O) फिर से {v} kPa न हो जाए",
  "a7":"{v} kPa (वही)"
 },
 te:{
  "sw.haber":"ఒక కర్మాగారం నైట్రోజన్, హైడ్రోజన్ వాయువుల నుంచి అమ్మోనియా (ఎరువుల కోసం) తయారుచేస్తుంది.","sw.fizzy":"సోడాలో కార్బన్ డయాక్సైడ్ వాయువు పానీయంలో కరుగుతుంది, బుడగలుగా మళ్లీ బయటకూ వస్తుంది.","sw.no2":"మూసిన గొట్టంలో గోధుమ రంగు నైట్రోజన్ డయాక్సైడ్ వాయువు ఉంది (ఉపాధ్యాయుల ప్రదర్శన మాత్రమే: ఇది విషపూరితం).","sw.blood":"ఊపిరితిత్తుల్లో రక్తం ఆక్సిజన్‌ను తీసుకుంటుంది, శరీరంలో దాన్ని మళ్లీ వదిలేస్తుంది.","sw.vapour":"మూసిన ఫ్లాస్క్‌లో నీరు ఆవిరవుతుంది, ఆవిరి మళ్లీ నీరుగా మారుతుంది.","sw.board1":"బోర్డుపై: {T} °C, పీడనం {P} atm (1 atm అంటే సాధారణ గాలి పీడనం), క్రియాజనకం సాధారణ పరిమాణంలో: {re}.","sw.boardN":"బోర్డుపై: {T} °C, పీడనం {P} atm (1 atm అంటే సాధారణ గాలి పీడనం), క్రియాజనకం సాధారణ పరిమాణానికి {c} రెట్లు: {re}.","sw.idea":"ఈ మార్పు <b>ఉత్క్రమణీయం</b>: ఇది ఒకేసారి రెండు వైపులా జరుగుతుంది. <b>సమతాస్థితి</b>లో రెండు వైపులా ఒకే వేగంతో జరుగుతాయి, కాబట్టి పరిమాణాలు స్థిరంగా ఉంటాయి. దాన్ని కదిలిస్తే (వేడి చేస్తే, నొక్కితే, ఇంకా కలిపితే) అది తిరిగి ఎదుర్కొనే వైపు జరుగుతుంది.","sw.now":"ఇప్పుడు <b>{y}%</b> భాగం {pr}, {y2}% భాగం {re}. ఉదాహరణ మొదట్లో {pr} భాగం {y0}%.","sw.wThe":"ఉష్ణోగ్రత ఎక్కువ, {pr} ఏర్పడేటప్పుడు వేడి విడుదలవుతుంది, కాబట్టి అదనపు వేడిని పీల్చుకోవడానికి చర్య వెనక్కి జరుగుతుంది","sw.wTce":"ఉష్ణోగ్రత తక్కువ, {pr} ఏర్పడేటప్పుడు వేడి విడుదలవుతుంది, కాబట్టి కోల్పోయిన వేడిని భర్తీ చేయడానికి ఎక్కువ ఏర్పడుతుంది","sw.wThn":"ఉష్ణోగ్రత ఎక్కువ, {pr} ఏర్పడేటప్పుడు వేడి గ్రహించబడుతుంది, కాబట్టి అదనపు వేడిని పీల్చుకోవడానికి ఎక్కువ ఏర్పడుతుంది","sw.wTcn":"ఉష్ణోగ్రత తక్కువ, {pr} ఏర్పడేటప్పుడు వేడి గ్రహించబడుతుంది, కాబట్టి తక్కువ ఏర్పడుతుంది","sw.wPhi":"పీడనం ఎక్కువ, ఈ వైపు వాయు అణువులు తక్కువ: {x}","sw.wPlo":"పీడనం తక్కువ, ఈ వైపు వాయు అణువులు ఎక్కువ: {x}","sw.wcMore":"క్రియాజనకం ఎక్కువగా ఉంది ({re}), కాబట్టి అందులో కొంత వాడుకోబడుతుంది","sw.wcLess":"క్రియాజనకం తక్కువగా ఉంది ({re}), కాబట్టి కొంత మళ్లీ ఏర్పడుతుంది","sw.none":"ఇవి ఉదాహరణలోని సొంత సంఖ్యలు, కాబట్టి ఇంకా ఏమీ జరగలేదు.","sw.shR":"సమతాస్థితి ఈ వైపు జరిగింది: <b>{pr}</b>.","sw.shL":"సమతాస్థితి తిరిగి ఈ వైపు జరిగింది: <b>{re}</b>.","sw.shN":"మొత్తం మీద అది దాదాపు జరగలేదు.","sw.shRW":"సమతాస్థితి ఈ వైపు జరిగింది: <b>{pr}</b>. ఎందుకంటే: {why}.","sw.shLW":"సమతాస్థితి తిరిగి ఈ వైపు జరిగింది: <b>{re}</b>. ఎందుకంటే: {why}.","sw.shNW":"మొత్తం మీద అది దాదాపు జరగలేదు. ఎందుకంటే: {why}.","sw.bloodT":"నిజమైన శరీరం సుమారు 37 °C దగ్గరే ఉంటుంది, కాబట్టి ఈ ఉష్ణోగ్రత కేవలం ఒక ఊహ మాత్రమే.","sw.bloodP":"ఈ పీడనం ఎవరెస్ట్ శిఖరం మీద ఉన్నదాని (సుమారు 0.33 atm) కంటే తక్కువ: కేవలం ఒక ఊహ.","sw.boil":"100 °C పైన నీరు మరిగి ఆవిరైపోతుంది, కాబట్టి ఇది కేవలం ఒక ఊహ.","sw.freeze":"0 °C కింద నీరు గడ్డకడుతుంది, కాబట్టి ఇది కేవలం ఒక ఊహ.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రత లేదా పీడనాన్ని లాగి, బాణం \"కుడికి జరుగుతుంది\", \"ఎడమకు జరుగుతుంది\" మధ్య మారడం చూడండి.",
  "gb.q1":"K రాయడం, వాడడం: ఉత్పన్నాలు ÷ చర్యాజనకాలు, ఒక్కోదానికి దాని గుణకం ఘాతం (శుద్ధ ఘనాలు, ద్రవాలు వదిలేయండి). చర్యను తిప్పితే → 1/K; అన్ని గుణకాలు n రెట్లు → Kⁿ; రెండు చర్యలు కలిపితే → K లు గుణించండి. వాయువులకు Kp = Kc(RT)^Δn.",
  "gb.q2":"I⁠C⁠E పట్టిక: ప్రారంభ గాఢతలు, మార్పు (చర్యాజనకాలకు −x, ఉత్పన్నాలకు +x, గుణకాలతో), సమతాస్థితి వరుస రాయండి; సమతాస్థితి వరుసను K లో ఉంచి x కనుగొనండి.",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI కు K = {K}. {c} M H₂, {c} M I₂ తో, HI లేకుండా మొదలుపెడతారు. ICE పట్టికతో సమతాస్థితిలో [HI] కనుగొనండి.",
  "gb.qs1":"ప్రారంభం: {c}, {c}, 0 · మార్పు: −x, −x, +2x · సమతాస్థితి: {c} − x, {c} − x, 2x",
  "gb.qq2":"N₂ + 3 H₂ ⇌ 2 NH₃ కు K = {K}. 2 NH₃ ⇌ N₂ + 3 H₂ కు K₁, ½ N₂ + 3/2 H₂ ⇌ NH₃ కు K₂ కనుగొనండి.",
  "gb.qs2":"తిప్పితే → 1/K; గుణకాలు × ½ → K^½",
  "name":"రసాయన సమతాస్థితి, లీ-షాట్లియర్ సూత్రం","short":"A ⇌ B",
  "fsub":"మూసిన వ్యవస్థలో పురోగామి, తిరోగామి చర్యలు ఒకే వేగంతో జరుగుతాయి; ఉష్ణోగ్రత, పీడనం లేదా పరిమాణాలు మారిస్తే ఆ మార్పును వ్యతిరేకించే దిశలో సమతాస్థితి జరుగుతుంది",
  "idea":"సమతాస్థితిలో చర్య ఆగిపోదు: క్రియాజనకాలు క్రియాఫలాలుగా, క్రియాఫలాలు మళ్లీ క్రియాజనకాలుగా ఒకే వేగంతో మారుతాయి, కాబట్టి పరిమాణాలు స్థిరంగా ఉంటాయి. లీ-షాట్లియర్: కదిలిస్తే, ఆ మార్పును కొంత తగ్గించే దిశలో జరుగుతుంది.",
  "p.T":"ఉష్ణోగ్రత","p.P":"పీడనం (అట్మాస్ఫియర్)","p.c":"అదనంగా కలిపిన క్రియాజనకం",
  "ex.haber":"🏭 హేబర్ విధానం: అమ్మోనియా తయారీ","ex.fizzy":"🥤 సోడా సీసా తెరవడం","ex.no2":"🧪 వేడి, చల్లని నీటిలో గోధుమ NO₂","ex.blood":"🏔️ ఎత్తైన ప్రదేశంలో రక్తంలో ఆక్సిజన్",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ వాయువు","pr.fizzy":"కరిగిన CO₂","re.no2":"NO₂ (గోధుమ)","pr.no2":"N₂O₄ (రంగులేని)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (ఆక్సిజన్ నిండిన)",
  "v.eq":"చర్య","v.dH":"ΔH (పురోగామి)","v.prod":"{x} వాటా","v.reac":"{x} వాటా","v.shift":"ఉదాహరణ నుండి జరుగుదల",
  "u.atm":"అట్మాస్ఫియర్","u.kj":"kJ/మోల్","u.M":"మోల్/L",
  "t1":"{eq}: సమతాస్థితిలో {y}% {x} (K′ = {K}). రెండు చర్యలూ ఒకే వేగంతో జరుగుతూనే ఉంటాయి.",
  "rT.up":"ఎక్కువ వేడి: పురోగామి చర్య ఉష్ణాన్ని విడుదల చేస్తుంది (ΔH = {dH} kJ), కాబట్టి అదనపు వేడిని పీల్చుకోవడానికి సమతాస్థితి ఎడమకు జరుగుతుంది.",
  "rT.dn":"తక్కువ వేడి: పురోగామి చర్య ఉష్ణాన్ని విడుదల చేస్తుంది (ΔH = {dH} kJ), కాబట్టి కోల్పోయిన వేడిని భర్తీ చేయడానికి కుడికి జరుగుతుంది.",
  "rT.upE":"వేడి ఎక్కువ: ముందుకు జరిగే మార్పు ఉష్ణాన్ని గ్రహిస్తుంది (ΔH = +{dH} kJ), కాబట్టి అదనపు ఉష్ణాన్ని వాడుకోవడానికి సమతాస్థితి కుడివైపు జరుగుతుంది.","rT.dnE":"చల్లదనం ఎక్కువ: ముందుకు జరిగే మార్పు ఉష్ణాన్ని గ్రహిస్తుంది (ΔH = +{dH} kJ), కాబట్టి సమతాస్థితి ఎడమవైపు జరిగి ఉష్ణాన్ని విడుదల చేసి లోటును పూడుస్తుంది.",
  "rP.up":"ఎక్కువ పీడనం: తక్కువ వాయు అణువులు ఉన్న కుడి వైపుకు జరుగుతుంది.",
  "rP.dn":"తక్కువ పీడనం: ఎక్కువ వాయు అణువులు ఉన్న ఎడమ వైపుకు జరుగుతుంది.",
  "rc.up":"ఎక్కువ క్రియాజనకం: దాన్ని కొంత వాడుకోవడానికి కుడికి జరుగుతుంది.","rc.dn":"తక్కువ క్రియాజనకం: దాన్ని కొంత భర్తీ చేయడానికి ఎడమకు జరుగుతుంది.",
  "r.none":"ఇవి ఉదాహరణ సొంత విలువలు. ఉష్ణోగ్రత, పీడనం లేదా క్రియాజనకం మార్చి అది ఏ వైపు జరుగుతుందో చూడండి.",
  "t3":"అడగండి: హేబర్ విధానంలో తక్కువ ఉష్ణోగ్రత వద్ద ఎక్కువ అమ్మోనియా వస్తుంది. అయినా కర్మాగారాలు సుమారు 450 °C ఎందుకు వాడతాయి? (తక్కువ ఉష్ణోగ్రత వద్ద చర్య చాలా నెమ్మదిగా ఉంటుంది: ఇనుప ఉత్ప్రేరకంతో 450 °C ఒక రాజీ.)",
  "t4.haber":"హేబర్ విధానపు అమ్మోనియాతో యూరియా వంటి ఎరువులు తయారవుతాయి, అవి ప్రపంచంలో సగం మందికి ఆహారం అందిస్తాయి. ఇక్కడ వాయువులో {y}% అమ్మోనియా; దాన్ని చల్లబరిచి ద్రవంగా తీస్తారు, మిగతాది మళ్లీ తిరుగుతుంది.",
  "t4.fizzy":"మూసిన సీసాలో పానీయం పైన వాయువు అధిక పీడనంలో ఉంటుంది, కాబట్టి చాలా CO₂ కరిగి ఉంటుంది. తెరవగానే పీడనం 1 అట్మాస్ఫియర్‌కు పడిపోతుంది: సమతాస్థితి వాయువు వైపు జరిగి బుడగలు వస్తాయి. ఇప్పుడు {y}% CO₂ కరిగి ఉంది.",
  "t4.no2":"మూసిన గొట్టాలతో ఉపాధ్యాయ ప్రదర్శన మాత్రమే (NO₂ విషపూరితం). మంచు నీటిలో గొట్టం లేత రంగుకు, వేడి నీటిలో ముదురు గోధుమ రంగుకు మారుతుంది. {T} °C వద్ద {y}% రంగులేని N₂O₄.",
  "t4.blood":"{P} అట్మాస్ఫియర్ వద్ద ప్రతి శ్వాసలో ఆక్సిజన్ తక్కువ, కాబట్టి హిమోగ్లోబిన్ తక్కువ తీసుకెళ్తుంది: {y}% సంతృప్తం. శరీరం ఎక్కువ ఎర్ర రక్త కణాలు తయారుచేసేలా పర్వతారోహకులు నెమ్మదిగా ఎక్కుతారు.",
  "c.right":"→ కుడికి జరుగుతుంది (ఎక్కువ క్రియాఫలాలు)","c.left":"← ఎడమకు జరుగుతుంది (ఎక్కువ క్రియాజనకాలు)","c.none":"⇌ జరుగుదల లేదు","c.re":"క్రియాజనకాలు","c.pr":"క్రియాఫలాలు",
  "c.ref":"- - - ఉదాహరణ ప్రారంభం: {y}% క్రియాఫలాలు","c.open":"తెరిచారు: వాయువు బయటకు","c.shut":"మూసి ఉంది: వాయువు పీడనంలో","c.brown":"గోధుమ = NO₂","c.alt":"ఎత్తు ≈ {h} m",
  "und.alt":"{h} m ఎత్తు → గాలి పీడనం ≈ {P} అట్మాస్ఫియర్","und.open":"తెరిచారు → 1 అట్మాస్ఫియర్",
  "q1":"బోర్డుపై: {eq}, {T} °C, {P} అట్మాస్ఫియర్ వద్ద, క్రియాజనకం × {c}: {y}% {x}. పీడనం రెట్టింపు చేస్తే (ఉష్ణోగ్రత అదే) ఏ వైపు జరుగుతుంది, కొత్త వాటా ఎంత?",
  "s1a":"పీడనం రెట్టింపు చేస్తే K′ ను 2^{n} = {f} తో గుణిస్తాం",
  "a1":"కుడికి జరుగుతుంది: సుమారు {y}%",
  "q2":"సమతాస్థితిలో: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}. H₂ + I₂ ⇌ 2HI కి Kc కనుగొనండి.",
  "q3":"N₂O₄ ⇌ 2NO₂ కి Kc = {K}. ఒక ఫ్లాస్కులో [N₂O₄] = {x} {u}, [NO₂] = {y} {u}. ఇది సమతాస్థితిలో ఉందా? లేకపోతే ఏ వైపు జరుగుతుంది?",
  "s3f":"Q = {Q} < K = {K}: క్రియాఫలాలు తక్కువ","s3b":"Q = {Q} > K = {K}: క్రియాఫలాలు ఎక్కువ","s3e":"Q = {Q} = K = {K}",
  "a3f":"సమతాస్థితిలో లేదు: పురోగామి దిశ, ఎక్కువ గోధుమ NO₂","a3b":"సమతాస్థితిలో లేదు: తిరోగామి దిశ, ఎక్కువ N₂O₄","a3e":"సమతాస్థితిలో ఉంది: మార్పు లేదు",
  "q4":"{P} అట్మాస్ఫియర్ వద్ద మూసిన సీసాలో లీటరుకు {g} g CO₂ కరిగి ఉంది. తెరిచినప్పుడు (1 అట్మాస్ఫియర్, ఉష్ణోగ్రత అదే) ఎంత కరిగి ఉంటుంది?",
  "s4a":"కరిగిన వాయువు దాని పీడనానికి అనులోమానుపాతం (హెన్రీ నియమం)",
  "s4c":"లీటరుకు {d} g బుడగలుగా బయటకు వస్తుంది",
  "ex.vapour":"💧 మూసిన ఫ్లాస్క్‌లో నీరు, నీటి ఆవిరి",
  "re.vapour":"ద్రవ నీరు",
  "pr.vapour":"నీటి ఆవిరి",
  "t4.vapour":"భౌతిక సమతాస్థితి: మూసిన ఫ్లాస్క్‌లో నీరు ఆవిరవుతుంది, ఆవిరి అదే రేటుతో ద్రవీభవిస్తుంది, కాబట్టి ఒక ఉష్ణోగ్రత వద్ద బాష్ప పీడనం స్థిరంగా ఉంటుంది. వేడి చేస్తే ఆవిరి వైపు జరుగుతుంది (బాష్పీభవనం ఉష్ణాన్ని గ్రహిస్తుంది); పీడనం పెంచితే ద్రవం వైపు. ఇప్పుడు {T} °C వద్ద {y}% ఆవిరి.",
  "t5":"వాయువులకు K ను పాక్షిక పీడనాలతో రాయవచ్చు: Kp = Kc(RT)^Δn, Δn = కుడివైపు వాయు మోల్‌లు − ఎడమవైపు. {eq} కి Δn = {dn}, కాబట్టి {T} °C వద్ద Kp = Kc × {f}.",
  "t5x":"మారే పదార్థాలన్నీ వాయువులైనప్పుడే Kp = Kc(RT)^Δn వర్తిస్తుంది (హేబర్: Δn = −2). ఇక్కడ వాయువు ద్రవం లేదా ద్రావణంతో కలుస్తుంది, కాబట్టి K లో పీడనం, గాఢత రెండూ ఉంటాయి.",
  "t6.haber":"సజాతీయ సమతాస్థితి: N₂, H₂, NH₃ అన్నీ వాయువులు (ఒకే ప్రావస్థ).",
  "t6.fizzy":"విజాతీయ సమతాస్థితి: పైన వాయువు, కింద ద్రావణం (రెండు ప్రావస్థలు).",
  "t6.no2":"సజాతీయ సమతాస్థితి: NO₂, N₂O₄ రెండూ వాయువులు.",
  "t6.blood":"విజాతీయ సమతాస్థితి: ఊపిరితిత్తుల్లో ఆక్సిజన్ వాయువు, రక్తంలో హిమోగ్లోబిన్.",
  "t6.vapour":"విజాతీయ సమతాస్థితి: ద్రవం, ఆవిరి; కాబట్టి Kp = p(H₂O), అంటే బాష్ప పీడనం.",
  "t6":"శుద్ధ ఘనాలు, శుద్ధ ద్రవాలు K లో రాయము (వాటి గాఢత స్థిరం): Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g) కి Kp = p(CO₂).",
  "t7":"భౌతిక ప్రక్రియలు కూడా సమతాస్థితికి వస్తాయి: 0 °C, 1 వాతావరణ పీడనం వద్ద మంచు ⇌ నీరు (ద్రవీభవన స్థానం), మూసిన సీసాలో నీరు ⇌ ఆవిరి (బాష్ప పీడనం), సంతృప్త ద్రావణంలో ఘన చక్కెర ⇌ కరిగిన చక్కెర, వాయువు ⇌ కరిగిన వాయువు (హెన్రీ నియమం).",
  "c.evap":"బాష్పీభవనం ⇌ సాంద్రీకరణం",
  "a1l":"ఎడమకు జరుగుతుంది: సుమారు {y}%",
  "q5":"{eq} కి {T} K వద్ద Kc = {K}. Kp కనుగొనండి.",
  "s5b":"Δn = కుడివైపు వాయు మోల్‌లు − ఎడమవైపు = {dn}",
  "q6":"మూసిన బట్టీలో సున్నపురాయిని వేడి చేస్తారు: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g). సమతాస్థితిలో p(CO₂) = {x} బార్. Kp రాసి కనుగొనండి. ఇంకా సున్నపురాయి వేస్తే మారుతుందా?",
  "s6a":"విజాతీయం: రెండు ఘనాలు Kp లో రావు",
  "s6c":"ఈ ఉష్ణోగ్రత వద్ద ఇంకా ఘనం వేసినా p(CO₂) మారదు",
  "a6":"Kp = {x} బార్; ఇంకా సున్నపురాయి: మార్పు లేదు",
  "q7":"{T} °C వద్ద మూసిన సీసాలోని నీటి బాష్ప పీడనం {v} kPa. అదే ఉష్ణోగ్రత వద్ద సీసా ఘనపరిమాణం రెట్టింపు చేశారు. సమతాస్థితి తిరిగి వచ్చాక బాష్ప పీడనం ఎంత?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) ఉష్ణోగ్రతపై మాత్రమే ఆధారపడుతుంది",
  "s7b":"p(H₂O) మళ్లీ {v} kPa అయ్యే వరకు ఇంకా నీరు ఆవిరవుతుంది",
  "a7":"{v} kPa (మారదు)"
 },
 ta:{
  "sw.haber":"ஒரு தொழிற்சாலை நைட்ரஜன், ஹைட்ரஜன் வாயுக்களிலிருந்து அம்மோனியாவை (உரத்துக்காக) தயாரிக்கிறது.","sw.fizzy":"சோடாவில் கார்பன் டைஆக்சைடு வாயு பானத்தில் கரைகிறது, குமிழிகளாக மீண்டும் வெளியேறவும் செய்கிறது.","sw.no2":"மூடிய குழாயில் பழுப்பு நிற நைட்ரஜன் டைஆக்சைடு வாயு உள்ளது (ஆசிரியர் செய்துகாட்டல் மட்டும்: இது நச்சு).","sw.blood":"நுரையீரலில் இரத்தம் ஆக்சிஜனை எடுத்துக்கொள்கிறது, உடலில் அதை மீண்டும் விடுவிக்கிறது.","sw.vapour":"மூடிய குடுவையில் நீர் ஆவியாகிறது, ஆவி மீண்டும் நீராக மாறுகிறது.","sw.board1":"பலகையில்: {T} °C, அழுத்தம் {P} atm (1 atm என்பது சாதாரண காற்றழுத்தம்), வினைபடுபொருள் வழக்கமான அளவில்: {re}.","sw.boardN":"பலகையில்: {T} °C, அழுத்தம் {P} atm (1 atm என்பது சாதாரண காற்றழுத்தம்), வினைபடுபொருள் வழக்கமான அளவின் {c} மடங்கு: {re}.","sw.idea":"இந்த மாற்றம் <b>மீளக்கூடியது</b>: இது ஒரே நேரத்தில் இரு திசைகளிலும் நடக்கிறது. <b>சமநிலை</b>யில் இரு திசைகளும் ஒரே வேகத்தில் நடக்கின்றன, எனவே அளவுகள் நிலையாக இருக்கின்றன. அதைத் தள்ளினால் (சூடாக்கினால், அழுத்தினால், மேலும் சேர்த்தால்) அது எதிர்த்துத் தள்ளும் பக்கம் நகர்கிறது.","sw.now":"இப்போது <b>{y}%</b> பங்கு {pr}, {y2}% பங்கு {re}. எடுத்துக்காட்டின் தொடக்கத்தில் {pr} பங்கு {y0}%.","sw.wThe":"வெப்பநிலை அதிகம், {pr} உருவாகும்போது வெப்பம் வெளியேறுகிறது, எனவே கூடுதல் வெப்பத்தை உறிஞ்ச வினை பின்னோக்கி நடக்கிறது","sw.wTce":"வெப்பநிலை குறைவு, {pr} உருவாகும்போது வெப்பம் வெளியேறுகிறது, எனவே இழந்த வெப்பத்தை ஈடுகட்ட அதிகம் உருவாகிறது","sw.wThn":"வெப்பநிலை அதிகம், {pr} உருவாகும்போது வெப்பம் உறிஞ்சப்படுகிறது, எனவே கூடுதல் வெப்பத்தை உறிஞ்ச அதிகம் உருவாகிறது","sw.wTcn":"வெப்பநிலை குறைவு, {pr} உருவாகும்போது வெப்பம் உறிஞ்சப்படுகிறது, எனவே குறைவாக உருவாகிறது","sw.wPhi":"அழுத்தம் அதிகம், இந்தப் பக்கம் வாயு மூலக்கூறுகள் குறைவு: {x}","sw.wPlo":"அழுத்தம் குறைவு, இந்தப் பக்கம் வாயு மூலக்கூறுகள் அதிகம்: {x}","sw.wcMore":"வினைபடுபொருள் அதிகம் ({re}), எனவே அதில் கொஞ்சம் செலவாகிறது","sw.wcLess":"வினைபடுபொருள் குறைவு ({re}), எனவே கொஞ்சம் மீண்டும் உருவாகிறது","sw.none":"இவை எடுத்துக்காட்டின் சொந்த எண்கள், எனவே இன்னும் எதுவும் நகரவில்லை.","sw.shR":"சமநிலை இந்தப் பக்கம் நகர்ந்துள்ளது: <b>{pr}</b>.","sw.shL":"சமநிலை மீண்டும் இந்தப் பக்கம் நகர்ந்துள்ளது: <b>{re}</b>.","sw.shN":"மொத்தத்தில் அது கிட்டத்தட்ட நகரவில்லை.","sw.shRW":"சமநிலை இந்தப் பக்கம் நகர்ந்துள்ளது: <b>{pr}</b>. ஏன்: {why}.","sw.shLW":"சமநிலை மீண்டும் இந்தப் பக்கம் நகர்ந்துள்ளது: <b>{re}</b>. ஏன்: {why}.","sw.shNW":"மொத்தத்தில் அது கிட்டத்தட்ட நகரவில்லை. ஏன்: {why}.","sw.bloodT":"உண்மையான உடல் சுமார் 37 °C அருகிலேயே இருக்கும், எனவே இந்த வெப்பநிலை ஒரு கற்பனை மட்டுமே.","sw.bloodP":"இந்த அழுத்தம் எவரெஸ்ட் சிகரத்தின் உச்சியில் உள்ளதை (சுமார் 0.33 atm) விடக் குறைவு: ஒரு கற்பனை மட்டுமே.","sw.boil":"100 °C க்கு மேல் நீர் கொதித்து ஆவியாகிவிடும், எனவே இது ஒரு கற்பனை மட்டுமே.","sw.freeze":"0 °C க்குக் கீழ் நீர் உறைந்துவிடும், எனவே இது ஒரு கற்பனை மட்டுமே.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலையையோ அழுத்தத்தையோ இழுத்து, அம்பு \"வலப்பக்கம் நகர்வு\", \"இடப்பக்கம் நகர்வு\" இடையே மாறுவதைப் பாருங்கள்.",
  "gb.q1":"K ஐ எழுதுதலும் பயன்படுத்துதலும்: விளைபொருள்கள் ÷ வினைபடுபொருள்கள், ஒவ்வொன்றும் தன் கெழுவின் அடுக்கில் (தூய திண்ம, நீர்மங்களை விடுக). வினையைத் திருப்பினால் → 1/K; எல்லாக் கெழுக்களும் n மடங்கு → Kⁿ; இரண்டு வினைகளைக் கூட்டினால் → K களைப் பெருக்குக. வாயுக்களுக்கு Kp = Kc(RT)^Δn.",
  "gb.q2":"I⁠C⁠E அட்டவணை: தொடக்கச் செறிவுகள், மாற்றம் (வினைபடுபொருள்களுக்கு −x, விளைபொருள்களுக்கு +x, கெழுக்களுடன்), சமநிலை வரிசை எழுதுக; சமநிலை வரிசையை K இல் வைத்து x காண்க.",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI க்கு K = {K}. {c} M H₂, {c} M I₂ உடன், HI இன்றித் தொடங்குகிறீர்கள். ICE அட்டவணையால் சமநிலையில் [HI] காண்க.",
  "gb.qs1":"தொடக்கம்: {c}, {c}, 0 · மாற்றம்: −x, −x, +2x · சமநிலை: {c} − x, {c} − x, 2x",
  "gb.qq2":"N₂ + 3 H₂ ⇌ 2 NH₃ க்கு K = {K}. 2 NH₃ ⇌ N₂ + 3 H₂ க்கு K₁, ½ N₂ + 3/2 H₂ ⇌ NH₃ க்கு K₂ காண்க.",
  "gb.qs2":"திருப்பினால் → 1/K; கெழுக்கள் × ½ → K^½",
  "name":"வேதிச் சமநிலை மற்றும் லே சாட்லியர் கொள்கை","short":"A ⇌ B",
  "fsub":"மூடிய அமைப்பில் முன்னோக்கு, பின்னோக்கு வினைகள் ஒரே வேகத்தில் நடக்கின்றன; வெப்பநிலை, அழுத்தம் அல்லது அளவுகளை மாற்றினால் அந்த மாற்றத்தை எதிர்க்கும் திசையில் சமநிலை நகர்கிறது",
  "idea":"சமநிலையில் வினை நிற்பதில்லை: வினைபடுபொருள்கள் விளைபொருள்களாகவும், விளைபொருள்கள் மீண்டும் வினைபடுபொருள்களாகவும் ஒரே வேகத்தில் மாறுகின்றன, எனவே அளவுகள் நிலையாக இருக்கின்றன. லே சாட்லியர்: குலைத்தால், அந்தக் குலைவைச் சற்று சரிசெய்யும் திசையில் நகரும்.",
  "p.T":"வெப்பநிலை","p.P":"அழுத்தம் (வளிமண்டலம்)","p.c":"கூடுதலாகச் சேர்த்த வினைபடுபொருள்",
  "ex.haber":"🏭 ஹேபர் முறை: அம்மோனியா தயாரிப்பு","ex.fizzy":"🥤 சோடா பாட்டிலைத் திறத்தல்","ex.no2":"🧪 சூடான, குளிர்ந்த நீரில் பழுப்பு NO₂","ex.blood":"🏔️ உயரமான இடத்தில் இரத்த ஆக்சிஜன்",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ வாயு","pr.fizzy":"கரைந்த CO₂","re.no2":"NO₂ (பழுப்பு)","pr.no2":"N₂O₄ (நிறமற்ற)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (ஆக்சிஜன் நிறைந்த)",
  "v.eq":"வினை","v.dH":"ΔH (முன்னோக்கு)","v.prod":"{x} பங்கு","v.reac":"{x} பங்கு","v.shift":"எடுத்துக்காட்டிலிருந்து நகர்வு",
  "u.atm":"வளிமண்டலம்","u.kj":"kJ/மோல்","u.M":"மோல்/L",
  "t1":"{eq}: சமநிலையில் {y}% {x} (K′ = {K}). இரு வினைகளும் ஒரே வேகத்தில் நடந்துகொண்டே இருக்கின்றன.",
  "rT.up":"அதிக வெப்பம்: முன்னோக்கு வினை வெப்பத்தை வெளியிடுகிறது (ΔH = {dH} kJ), எனவே கூடுதல் வெப்பத்தை உறிஞ்ச சமநிலை இடப்பக்கம் நகர்கிறது.",
  "rT.dn":"குறைந்த வெப்பம்: முன்னோக்கு வினை வெப்பத்தை வெளியிடுகிறது (ΔH = {dH} kJ), எனவே இழந்த வெப்பத்தை ஈடுசெய்ய வலப்பக்கம் நகர்கிறது.",
  "rT.upE":"அதிக வெப்பம்: முன்னோக்கு மாற்றம் வெப்பத்தை உறிஞ்சுகிறது (ΔH = +{dH} kJ), எனவே கூடுதல் வெப்பத்தைச் செலவழிக்கச் சமநிலை வலப்புறம் நகர்கிறது.","rT.dnE":"குளிர்ச்சி: முன்னோக்கு மாற்றம் வெப்பத்தை உறிஞ்சுகிறது (ΔH = +{dH} kJ), எனவே சமநிலை இடப்புறம் நகர்ந்து வெப்பத்தை வெளியிட்டு இழப்பை ஈடுசெய்கிறது.",
  "rP.up":"அதிக அழுத்தம்: குறைவான வாயு மூலக்கூறுகள் உள்ள வலப்பக்கம் நகர்கிறது.",
  "rP.dn":"குறைந்த அழுத்தம்: அதிக வாயு மூலக்கூறுகள் உள்ள இடப்பக்கம் நகர்கிறது.",
  "rc.up":"அதிக வினைபடுபொருள்: அதைச் சற்று பயன்படுத்த வலப்பக்கம் நகர்கிறது.","rc.dn":"குறைந்த வினைபடுபொருள்: அதை ஈடுசெய்ய இடப்பக்கம் நகர்கிறது.",
  "r.none":"இவை எடுத்துக்காட்டின் சொந்த மதிப்புகள். வெப்பநிலை, அழுத்தம் அல்லது வினைபடுபொருளை மாற்றி எந்தப் பக்கம் நகர்கிறது எனப் பாருங்கள்.",
  "t3":"கேளுங்கள்: ஹேபர் முறையில் குறைந்த வெப்பநிலையில் அதிக அம்மோனியா கிடைக்கிறது. ஆனாலும் தொழிற்சாலைகள் ஏன் சுமார் 450 °C பயன்படுத்துகின்றன? (குறைந்த வெப்பநிலையில் வினை மிக மெதுவாக இருக்கும்: இரும்பு வினையூக்கியுடன் 450 °C ஒரு சமரசம்.)",
  "t4.haber":"ஹேபர் முறை அம்மோனியாவிலிருந்து யூரியா போன்ற உரங்கள் தயாராகின்றன; அவை உலகின் பாதி மக்களுக்கு உணவளிக்கின்றன. இங்கு வாயுவில் {y}% அம்மோனியா; அதைக் குளிர்வித்து திரவமாக்கி, மீதியை மீண்டும் சுழற்றுகிறார்கள்.",
  "t4.fizzy":"மூடிய பாட்டிலில் பானத்தின் மேலுள்ள வாயு அதிக அழுத்தத்தில் இருக்கிறது, எனவே நிறைய CO₂ கரைந்திருக்கிறது. திறந்ததும் அழுத்தம் 1 வளிமண்டலமாகக் குறைகிறது: சமநிலை வாயுப் பக்கம் நகர்ந்து நுரைக்கிறது. இப்போது {y}% CO₂ கரைந்துள்ளது.",
  "t4.no2":"மூடிய குழாய்களுடன் ஆசிரியர் செய்முறை மட்டும் (NO₂ நச்சு). பனிநீரில் குழாய் வெளிர் நிறமாகிறது; சூடான நீரில் அடர் பழுப்பாகிறது. {T} °C இல் {y}% நிறமற்ற N₂O₄.",
  "t4.blood":"{P} வளிமண்டல அழுத்தத்தில் ஒவ்வொரு மூச்சிலும் ஆக்சிஜன் குறைவு, எனவே ஹீமோகுளோபின் குறைவாக எடுத்துச் செல்கிறது: {y}% நிறைவு. உடல் அதிக சிவப்பு இரத்த அணுக்களை உருவாக்க மலையேறிகள் மெதுவாக ஏறுகிறார்கள்.",
  "c.right":"→ வலப்பக்கம் நகர்வு (அதிக விளைபொருள்கள்)","c.left":"← இடப்பக்கம் நகர்வு (அதிக வினைபடுபொருள்கள்)","c.none":"⇌ நகர்வு இல்லை","c.re":"வினைபடுபொருள்கள்","c.pr":"விளைபொருள்கள்",
  "c.ref":"- - - எடுத்துக்காட்டின் தொடக்கம்: {y}% விளைபொருள்கள்","c.open":"திறந்தது: வாயு வெளியேறும்","c.shut":"மூடியது: அழுத்தத்தில் வாயு","c.brown":"பழுப்பு = NO₂","c.alt":"உயரம் ≈ {h} m",
  "und.alt":"{h} m உயரம் → காற்றழுத்தம் ≈ {P} வளிமண்டலம்","und.open":"திறந்தது → 1 வளிமண்டலம்",
  "q1":"பலகையில்: {eq}, {T} °C, {P} வளிமண்டலத்தில், வினைபடுபொருள் × {c}: {y}% {x}. அழுத்தத்தை இரட்டிப்பாக்கினால் (வெப்பநிலை மாறாமல்) எந்தப் பக்கம் நகரும், புதிய பங்கு என்ன?",
  "s1a":"அழுத்தத்தை இரட்டிப்பாக்குவது K′ ஐ 2^{n} = {f} ஆல் பெருக்குகிறது",
  "a1":"வலப்பக்கம் நகரும்: சுமார் {y}%",
  "q2":"சமநிலையில்: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}. H₂ + I₂ ⇌ 2HI க்கு Kc காண்க.",
  "q3":"N₂O₄ ⇌ 2NO₂ க்கு Kc = {K}. ஒரு குடுவையில் [N₂O₄] = {x} {u}, [NO₂] = {y} {u}. இது சமநிலையில் உள்ளதா? இல்லையெனில் எந்தப் பக்கம் செல்லும்?",
  "s3f":"Q = {Q} < K = {K}: விளைபொருள்கள் குறைவு","s3b":"Q = {Q} > K = {K}: விளைபொருள்கள் அதிகம்","s3e":"Q = {Q} = K = {K}",
  "a3f":"சமநிலையில் இல்லை: முன்னோக்கிச் செல்லும், அதிக பழுப்பு NO₂","a3b":"சமநிலையில் இல்லை: பின்னோக்கிச் செல்லும், அதிக N₂O₄","a3e":"சமநிலையில் உள்ளது: மாற்றம் இல்லை",
  "q4":"{P} வளிமண்டலத்தில் மூடிய பாட்டிலில் லிட்டருக்கு {g} g CO₂ கரைந்துள்ளது. திறந்தால் (1 வளிமண்டலம், அதே வெப்பநிலை) எவ்வளவு கரைந்திருக்கும்?",
  "s4a":"கரைந்த வாயு அதன் அழுத்தத்திற்கு நேர்விகிதத்தில் உள்ளது (ஹென்றி விதி)",
  "s4c":"லிட்டருக்கு {d} g குமிழ்களாக வெளியேறும்",
  "ex.vapour":"💧 மூடிய குடுவையில் நீரும் நீராவியும்",
  "re.vapour":"திரவ நீர்",
  "pr.vapour":"நீராவி",
  "t4.vapour":"இயற்பியல் சமநிலை: மூடிய குடுவையில் நீர் ஆவியாகிறது, நீராவி அதே வேகத்தில் சுருங்குகிறது; எனவே ஒரு வெப்பநிலையில் ஆவி அழுத்தம் மாறாது. சூடாக்கினால் நீராவி பக்கம் நகரும் (ஆவியாதல் வெப்பத்தை எடுக்கும்); அழுத்தம் கூட்டினால் திரவப் பக்கம். இப்போது {T} °C இல் {y}% நீராவி.",
  "t5":"வாயுக்களுக்கு K ஐப் பகுதி அழுத்தங்களால் எழுதலாம்: Kp = Kc(RT)^Δn, Δn = வலப்பக்க வாயு மோல்கள் − இடப்பக்கம். {eq} இல் Δn = {dn}, எனவே {T} °C இல் Kp = Kc × {f}.",
  "t5x":"மாறும் பொருள்கள் அனைத்தும் வாயுக்களாக இருந்தால் மட்டுமே Kp = Kc(RT)^Δn பொருந்தும் (ஹேபர்: Δn = −2). இங்கே வாயு ஒரு திரவம் அல்லது கரைசலுடன் சந்திக்கிறது, எனவே K இல் அழுத்தமும் செறிவும் இரண்டும் வரும்.",
  "t6.haber":"ஒருபடித்தான சமநிலை: N₂, H₂, NH₃ அனைத்தும் வாயுக்கள் (ஒரே நிலைமை).",
  "t6.fizzy":"பலபடித்தான சமநிலை: மேலே வாயு, கீழே கரைசல் (இரண்டு நிலைமைகள்).",
  "t6.no2":"ஒருபடித்தான சமநிலை: NO₂, N₂O₄ இரண்டும் வாயுக்கள்.",
  "t6.blood":"பலபடித்தான சமநிலை: நுரையீரலில் ஆக்சிஜன் வாயு, இரத்தத்தில் ஹீமோகுளோபின்.",
  "t6.vapour":"பலபடித்தான சமநிலை: திரவமும் ஆவியும், எனவே Kp = p(H₂O), அதாவது ஆவி அழுத்தம்.",
  "t6":"தூய திண்மங்களும் தூய திரவங்களும் K இல் எழுதப்படுவதில்லை (அவற்றின் செறிவு மாறாது): Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g) க்கு Kp = p(CO₂).",
  "t7":"இயற்பியல் செயல்முறைகளும் சமநிலைக்கு வரும்: 0 °C, 1 வளிமண்டலம் இல் பனிக்கட்டி ⇌ நீர் (உருகுநிலை), மூடிய பாட்டிலில் நீர் ⇌ நீராவி (ஆவி அழுத்தம்), தெவிட்டிய கரைசலில் திண்ம சர்க்கரை ⇌ கரைந்த சர்க்கரை, வாயு ⇌ கரைந்த வாயு (ஹென்றி விதி).",
  "c.evap":"ஆவியாதல் ⇌ சுருங்குதல்",
  "a1l":"இடப்பக்கம் நகரும்: சுமார் {y}%",
  "q5":"{eq} க்கு {T} K இல் Kc = {K}. Kp ஐக் காண்க.",
  "s5b":"Δn = வலப்பக்க வாயு மோல்கள் − இடப்பக்கம் = {dn}",
  "q6":"மூடிய சூளையில் சுண்ணாம்புக்கல் சூடாக்கப்படுகிறது: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g). சமநிலையில் p(CO₂) = {x} பார். Kp ஐ எழுதிக் காண்க. மேலும் சுண்ணாம்புக்கல் சேர்த்தால் மாறுமா?",
  "s6a":"பலபடித்தானது: இரண்டு திண்மங்களும் Kp இல் வராது",
  "s6c":"இந்த வெப்பநிலையில் மேலும் திண்மம் சேர்த்தாலும் p(CO₂) மாறாது",
  "a6":"Kp = {x} பார்; மேலும் சுண்ணாம்புக்கல்: மாற்றம் இல்லை",
  "q7":"{T} °C இல் மூடிய பாட்டில் நீரின் ஆவி அழுத்தம் {v} kPa. அதே வெப்பநிலையில் பாட்டிலின் கனஅளவு இருமடங்காக்கப்படுகிறது. சமநிலை திரும்பியதும் ஆவி அழுத்தம் என்ன?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) வெப்பநிலையை மட்டுமே சார்ந்தது",
  "s7b":"p(H₂O) மீண்டும் {v} kPa ஆகும் வரை மேலும் நீர் ஆவியாகும்",
  "a7":"{v} kPa (மாறாது)"
 },
 kn:{
  "sw.haber":"ಒಂದು ಕಾರ್ಖಾನೆ ನೈಟ್ರೋಜನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಅನಿಲಗಳಿಂದ ಅಮೋನಿಯಾ (ಗೊಬ್ಬರಕ್ಕಾಗಿ) ತಯಾರಿಸುತ್ತದೆ.","sw.fizzy":"ಸೋಡಾದಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ ಪಾನೀಯದಲ್ಲಿ ಕರಗುತ್ತದೆ, ಗುಳ್ಳೆಗಳಾಗಿ ಮತ್ತೆ ಹೊರಗೂ ಬರುತ್ತದೆ.","sw.no2":"ಮುಚ್ಚಿದ ನಳಿಕೆಯಲ್ಲಿ ಕಂದು ಬಣ್ಣದ ನೈಟ್ರೋಜನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ ಇದೆ (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ: ಇದು ವಿಷಕಾರಿ).","sw.blood":"ಶ್ವಾಸಕೋಶದಲ್ಲಿ ರಕ್ತ ಆಕ್ಸಿಜನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ದೇಹದಲ್ಲಿ ಅದನ್ನು ಮತ್ತೆ ಬಿಡುತ್ತದೆ.","sw.vapour":"ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ನೀರು ಆವಿಯಾಗುತ್ತದೆ, ಆವಿ ಮತ್ತೆ ನೀರಾಗುತ್ತದೆ.","sw.board1":"ಫಲಕದಲ್ಲಿ: {T} °C, ಒತ್ತಡ {P} atm (1 atm ಎಂದರೆ ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡ), ಪ್ರತಿವರ್ತಕ ಸಾಮಾನ್ಯ ಪ್ರಮಾಣದಲ್ಲಿ: {re}.","sw.boardN":"ಫಲಕದಲ್ಲಿ: {T} °C, ಒತ್ತಡ {P} atm (1 atm ಎಂದರೆ ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡ), ಪ್ರತಿವರ್ತಕ ಸಾಮಾನ್ಯ ಪ್ರಮಾಣದ {c} ಪಟ್ಟು: {re}.","sw.idea":"ಈ ಬದಲಾವಣೆ <b>ಹಿಮ್ಮುಖವಾಗಬಲ್ಲದು</b>: ಇದು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಎರಡೂ ಕಡೆ ನಡೆಯುತ್ತದೆ. <b>ಸಮತೋಲನ</b>ದಲ್ಲಿ ಎರಡೂ ಕಡೆ ಒಂದೇ ವೇಗದಲ್ಲಿ ನಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣಗಳು ಸ್ಥಿರವಾಗಿರುತ್ತವೆ. ಅದನ್ನು ತಳ್ಳಿದರೆ (ಬಿಸಿ ಮಾಡಿದರೆ, ಒತ್ತಿದರೆ, ಇನ್ನಷ್ಟು ಸೇರಿಸಿದರೆ) ಅದು ಮರಳಿ ತಳ್ಳುವ ಕಡೆಗೆ ಸರಿಯುತ್ತದೆ.","sw.now":"ಈಗ <b>{y}%</b> ಪಾಲು {pr}, {y2}% ಪಾಲು {re}. ಉದಾಹರಣೆಯ ಆರಂಭದಲ್ಲಿ {pr} ಪಾಲು {y0}% ಇತ್ತು.","sw.wThe":"ತಾಪ ಹೆಚ್ಚು, {pr} ಉಂಟಾಗುವಾಗ ಶಾಖ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ ಶಾಖವನ್ನು ಹೀರಲು ಕ್ರಿಯೆ ಹಿಂದಕ್ಕೆ ನಡೆಯುತ್ತದೆ","sw.wTce":"ತಾಪ ಕಡಿಮೆ, {pr} ಉಂಟಾಗುವಾಗ ಶಾಖ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಳೆದುಹೋದ ಶಾಖವನ್ನು ತುಂಬಲು ಹೆಚ್ಚು ಉಂಟಾಗುತ್ತದೆ","sw.wThn":"ತಾಪ ಹೆಚ್ಚು, {pr} ಉಂಟಾಗುವಾಗ ಶಾಖ ಹೀರಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ ಶಾಖವನ್ನು ಹೀರಲು ಹೆಚ್ಚು ಉಂಟಾಗುತ್ತದೆ","sw.wTcn":"ತಾಪ ಕಡಿಮೆ, {pr} ಉಂಟಾಗುವಾಗ ಶಾಖ ಹೀರಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಉಂಟಾಗುತ್ತದೆ","sw.wPhi":"ಒತ್ತಡ ಹೆಚ್ಚು, ಈ ಕಡೆ ಅನಿಲ ಅಣುಗಳು ಕಡಿಮೆ: {x}","sw.wPlo":"ಒತ್ತಡ ಕಡಿಮೆ, ಈ ಕಡೆ ಅನಿಲ ಅಣುಗಳು ಹೆಚ್ಚು: {x}","sw.wcMore":"ಪ್ರತಿವರ್ತಕ ಹೆಚ್ಚು ಇದೆ ({re}), ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ಸ್ವಲ್ಪ ಬಳಕೆಯಾಗುತ್ತದೆ","sw.wcLess":"ಪ್ರತಿವರ್ತಕ ಕಡಿಮೆ ಇದೆ ({re}), ಆದ್ದರಿಂದ ಸ್ವಲ್ಪ ಮತ್ತೆ ಉಂಟಾಗುತ್ತದೆ","sw.none":"ಇವು ಉದಾಹರಣೆಯದೇ ಸಂಖ್ಯೆಗಳು, ಆದ್ದರಿಂದ ಇನ್ನೂ ಏನೂ ಸರಿದಿಲ್ಲ.","sw.shR":"ಸಮತೋಲನ ಈ ಕಡೆಗೆ ಸರಿದಿದೆ: <b>{pr}</b>.","sw.shL":"ಸಮತೋಲನ ಮತ್ತೆ ಈ ಕಡೆಗೆ ಸರಿದಿದೆ: <b>{re}</b>.","sw.shN":"ಒಟ್ಟಾರೆ ಅದು ಬಹುತೇಕ ಸರಿದಿಲ್ಲ.","sw.shRW":"ಸಮತೋಲನ ಈ ಕಡೆಗೆ ಸರಿದಿದೆ: <b>{pr}</b>. ಏಕೆಂದರೆ: {why}.","sw.shLW":"ಸಮತೋಲನ ಮತ್ತೆ ಈ ಕಡೆಗೆ ಸರಿದಿದೆ: <b>{re}</b>. ಏಕೆಂದರೆ: {why}.","sw.shNW":"ಒಟ್ಟಾರೆ ಅದು ಬಹುತೇಕ ಸರಿದಿಲ್ಲ. ಏಕೆಂದರೆ: {why}.","sw.bloodT":"ನಿಜವಾದ ದೇಹ ಸುಮಾರು 37 °C ಹತ್ತಿರವೇ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ತಾಪ ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.bloodP":"ಈ ಒತ್ತಡ ಎವರೆಸ್ಟ್ ಶಿಖರದ ತುದಿಯಲ್ಲಿರುವುದಕ್ಕಿಂತ (ಸುಮಾರು 0.33 atm) ಕಡಿಮೆ: ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.boil":"100 °C ಮೇಲೆ ನೀರು ಕುದಿದು ಆವಿಯಾಗಿ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.freeze":"0 °C ಕೆಳಗೆ ನೀರು ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪ ಅಥವಾ ಒತ್ತಡವನ್ನು ಎಳೆಯಿರಿ, ಬಾಣ \"ಬಲಕ್ಕೆ ಸರಿತ\" ಮತ್ತು \"ಎಡಕ್ಕೆ ಸರಿತ\" ನಡುವೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.q1":"K ಬರೆಯುವುದು, ಬಳಸುವುದು: ಉತ್ಪನ್ನಗಳು ÷ ಕ್ರಿಯಾಕಾರಿಗಳು, ಪ್ರತಿಯೊಂದೂ ತನ್ನ ಗುಣಾಂಕದ ಘಾತದಲ್ಲಿ (ಶುದ್ಧ ಘನ, ದ್ರವ ಬಿಡಿ). ಕ್ರಿಯೆ ತಿರುಗಿಸಿದರೆ → 1/K; ಎಲ್ಲ ಗುಣಾಂಕ n ಪಟ್ಟು → Kⁿ; ಎರಡು ಕ್ರಿಯೆ ಕೂಡಿಸಿದರೆ → K ಗಳನ್ನು ಗುಣಿಸಿ. ಅನಿಲಗಳಿಗೆ Kp = Kc(RT)^Δn.",
  "gb.q2":"I⁠C⁠E ಕೋಷ್ಟಕ: ಆರಂಭಿಕ ಸಾಂದ್ರತೆ, ಬದಲಾವಣೆ (ಕ್ರಿಯಾಕಾರಿಗಳಿಗೆ −x, ಉತ್ಪನ್ನಗಳಿಗೆ +x, ಗುಣಾಂಕಗಳೊಂದಿಗೆ), ಸಮತೋಲನ ಸಾಲು ಬರೆಯಿರಿ; ಸಮತೋಲನ ಸಾಲನ್ನು K ಯಲ್ಲಿಟ್ಟು x ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gb.qq1":"H₂ + I₂ ⇌ 2 HI ಗೆ K = {K}. {c} M H₂, {c} M I₂ ನೊಂದಿಗೆ, HI ಇಲ್ಲದೆ ಆರಂಭಿಸುತ್ತೀರಿ. ICE ಕೋಷ್ಟಕದಿಂದ ಸಮತೋಲನದಲ್ಲಿ [HI] ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gb.qs1":"ಆರಂಭ: {c}, {c}, 0 · ಬದಲಾವಣೆ: −x, −x, +2x · ಸಮತೋಲನ: {c} − x, {c} − x, 2x",
  "gb.qq2":"N₂ + 3 H₂ ⇌ 2 NH₃ ಗೆ K = {K}. 2 NH₃ ⇌ N₂ + 3 H₂ ಗೆ K₁ ಮತ್ತು ½ N₂ + 3/2 H₂ ⇌ NH₃ ಗೆ K₂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gb.qs2":"ತಿರುಗಿಸಿದರೆ → 1/K; ಗುಣಾಂಕ × ½ → K^½",
  "name":"ರಾಸಾಯನಿಕ ಸಮತೋಲನ ಮತ್ತು ಲಿ ಷಾಟ್ಲಿಯರ್ ತತ್ವ","short":"A ⇌ B",
  "fsub":"ಮುಚ್ಚಿದ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಮುಮ್ಮುಖ ಮತ್ತು ಹಿಮ್ಮುಖ ಕ್ರಿಯೆಗಳು ಒಂದೇ ದರದಲ್ಲಿ ನಡೆಯುತ್ತವೆ; ತಾಪ, ಒತ್ತಡ ಅಥವಾ ಪ್ರಮಾಣ ಬದಲಿಸಿದರೆ ಆ ಬದಲಾವಣೆಯನ್ನು ವಿರೋಧಿಸುವ ದಿಕ್ಕಿನಲ್ಲಿ ಸಮತೋಲನ ಸರಿಯುತ್ತದೆ",
  "idea":"ಸಮತೋಲನದಲ್ಲಿ ಕ್ರಿಯೆ ನಿಲ್ಲುವುದಿಲ್ಲ: ಪ್ರತಿವರ್ತಕಗಳು ಉತ್ಪನ್ನಗಳಾಗಿ, ಉತ್ಪನ್ನಗಳು ಮತ್ತೆ ಪ್ರತಿವರ್ತಕಗಳಾಗಿ ಒಂದೇ ದರದಲ್ಲಿ ಬದಲಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣಗಳು ಸ್ಥಿರ. ಲಿ ಷಾಟ್ಲಿಯರ್: ಕದಡಿದರೆ, ಆ ಕದಡುವಿಕೆಯನ್ನು ಸ್ವಲ್ಪ ಸರಿಪಡಿಸುವ ದಿಕ್ಕಿಗೆ ಸರಿಯುತ್ತದೆ.",
  "p.T":"ತಾಪ","p.P":"ಒತ್ತಡ (ವಾತಾವರಣ)","p.c":"ಹೆಚ್ಚುವರಿ ಸೇರಿಸಿದ ಪ್ರತಿವರ್ತಕ",
  "ex.haber":"🏭 ಹೇಬರ್ ವಿಧಾನ: ಅಮೋನಿಯಾ ತಯಾರಿಕೆ","ex.fizzy":"🥤 ಸೋಡಾ ಬಾಟಲಿ ತೆರೆಯುವುದು","ex.no2":"🧪 ಬಿಸಿ ಮತ್ತು ತಣ್ಣೀರಿನಲ್ಲಿ ಕಂದು NO₂","ex.blood":"🏔️ ಎತ್ತರದಲ್ಲಿ ರಕ್ತದ ಆಕ್ಸಿಜನ್",
  "re.haber":"N₂ + H₂","pr.haber":"NH₃","re.fizzy":"CO₂ ಅನಿಲ","pr.fizzy":"ಕರಗಿದ CO₂","re.no2":"NO₂ (ಕಂದು)","pr.no2":"N₂O₄ (ಬಣ್ಣರಹಿತ)","re.blood":"Hb + O₂","pr.blood":"Hb(O₂)₄ (ಆಕ್ಸಿಜನ್ ಭರಿತ)",
  "v.eq":"ಕ್ರಿಯೆ","v.dH":"ΔH (ಮುಮ್ಮುಖ)","v.prod":"{x} ಪಾಲು","v.reac":"{x} ಪಾಲು","v.shift":"ಉದಾಹರಣೆಯಿಂದ ಸರಿತ",
  "u.atm":"ವಾತಾವರಣ","u.kj":"kJ/ಮೋಲ್","u.M":"ಮೋಲ್/L",
  "t1":"{eq}: ಸಮತೋಲನದಲ್ಲಿ {y}% {x} (K′ = {K}). ಎರಡೂ ಕ್ರಿಯೆಗಳು ಒಂದೇ ವೇಗದಲ್ಲಿ ನಡೆಯುತ್ತಲೇ ಇರುತ್ತವೆ.",
  "rT.up":"ಹೆಚ್ಚು ತಾಪ: ಮುಮ್ಮುಖ ಕ್ರಿಯೆ ಉಷ್ಣ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ (ΔH = {dH} kJ), ಆದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ ಉಷ್ಣ ಹೀರಲು ಸಮತೋಲನ ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "rT.dn":"ಕಡಿಮೆ ತಾಪ: ಮುಮ್ಮುಖ ಕ್ರಿಯೆ ಉಷ್ಣ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ (ΔH = {dH} kJ), ಆದ್ದರಿಂದ ಕಳೆದ ಉಷ್ಣ ತುಂಬಲು ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "rT.upE":"ಹೆಚ್ಚು ಬಿಸಿ: ಮುಂದಿನ ಬದಲಾವಣೆ ಶಾಖವನ್ನು ಹೀರುತ್ತದೆ (ΔH = +{dH} kJ), ಆದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ ಶಾಖವನ್ನು ಬಳಸಲು ಸಮತೋಲನ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ.","rT.dnE":"ಹೆಚ್ಚು ತಂಪು: ಮುಂದಿನ ಬದಲಾವಣೆ ಶಾಖವನ್ನು ಹೀರುತ್ತದೆ (ΔH = +{dH} kJ), ಆದ್ದರಿಂದ ಸಮತೋಲನ ಎಡಕ್ಕೆ ಸರಿದು ಶಾಖವನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿ ಕೊರತೆಯನ್ನು ತುಂಬುತ್ತದೆ.",
  "rP.up":"ಹೆಚ್ಚು ಒತ್ತಡ: ಕಡಿಮೆ ಅನಿಲ ಅಣುಗಳಿರುವ ಬಲಭಾಗಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "rP.dn":"ಕಡಿಮೆ ಒತ್ತಡ: ಹೆಚ್ಚು ಅನಿಲ ಅಣುಗಳಿರುವ ಎಡಭಾಗಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "rc.up":"ಹೆಚ್ಚು ಪ್ರತಿವರ್ತಕ: ಅದನ್ನು ಸ್ವಲ್ಪ ಬಳಸಲು ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ.","rc.dn":"ಕಡಿಮೆ ಪ್ರತಿವರ್ತಕ: ಅದನ್ನು ಸ್ವಲ್ಪ ತುಂಬಲು ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "r.none":"ಇವು ಉದಾಹರಣೆಯ ಸ್ವಂತ ಮೌಲ್ಯಗಳು. ತಾಪ, ಒತ್ತಡ ಅಥವಾ ಪ್ರತಿವರ್ತಕ ಬದಲಿಸಿ ಯಾವ ಕಡೆ ಸರಿಯುತ್ತದೆ ನೋಡಿ.",
  "t3":"ಕೇಳಿ: ಹೇಬರ್ ವಿಧಾನದಲ್ಲಿ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಹೆಚ್ಚು ಅಮೋನಿಯಾ ಸಿಗುತ್ತದೆ. ಆದರೂ ಕಾರ್ಖಾನೆಗಳು ಸುಮಾರು 450 °C ಏಕೆ ಬಳಸುತ್ತವೆ? (ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕ್ರಿಯೆ ತುಂಬಾ ನಿಧಾನ: ಕಬ್ಬಿಣದ ವೇಗವರ್ಧಕದೊಂದಿಗೆ 450 °C ಒಂದು ರಾಜಿ.)",
  "t4.haber":"ಹೇಬರ್ ವಿಧಾನದ ಅಮೋನಿಯಾದಿಂದ ಯೂರಿಯಾ ಮುಂತಾದ ಗೊಬ್ಬರಗಳು ತಯಾರಾಗುತ್ತವೆ; ಅವು ಜಗತ್ತಿನ ಅರ್ಧ ಜನರಿಗೆ ಆಹಾರ ಒದಗಿಸುತ್ತವೆ. ಇಲ್ಲಿ ಅನಿಲದ {y}% ಅಮೋನಿಯಾ; ಅದನ್ನು ತಂಪಾಗಿಸಿ ದ್ರವ ಮಾಡುತ್ತಾರೆ, ಉಳಿದದ್ದು ಮತ್ತೆ ಸುತ್ತುತ್ತದೆ.",
  "t4.fizzy":"ಮುಚ್ಚಿದ ಬಾಟಲಿಯಲ್ಲಿ ಪಾನೀಯದ ಮೇಲಿನ ಅನಿಲ ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಹಳ CO₂ ಕರಗಿರುತ್ತದೆ. ತೆರೆದ ತಕ್ಷಣ ಒತ್ತಡ 1 ವಾತಾವರಣಕ್ಕೆ ಇಳಿಯುತ್ತದೆ: ಸಮತೋಲನ ಅನಿಲದ ಕಡೆ ಸರಿದು ನೊರೆ ಬರುತ್ತದೆ. ಈಗ {y}% CO₂ ಕರಗಿದೆ.",
  "t4.no2":"ಮುಚ್ಚಿದ ನಳಿಕೆಗಳೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ (NO₂ ವಿಷಕಾರಿ). ಮಂಜುಗಡ್ಡೆ ನೀರಿನಲ್ಲಿ ನಳಿಕೆ ತಿಳಿಯಾಗುತ್ತದೆ; ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಗಾಢ ಕಂದು. {T} °C ನಲ್ಲಿ {y}% ಬಣ್ಣರಹಿತ N₂O₄.",
  "t4.blood":"{P} ವಾತಾವರಣದಲ್ಲಿ ಪ್ರತಿ ಉಸಿರಿನಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಕಡಿಮೆ ಸಾಗಿಸುತ್ತದೆ: {y}% ಸಂತೃಪ್ತ. ದೇಹ ಹೆಚ್ಚು ಕೆಂಪು ರಕ್ತಕಣ ತಯಾರಿಸಲು ಚಾರಣಿಗರು ನಿಧಾನವಾಗಿ ಹತ್ತುತ್ತಾರೆ.",
  "c.right":"→ ಬಲಕ್ಕೆ ಸರಿತ (ಹೆಚ್ಚು ಉತ್ಪನ್ನ)","c.left":"← ಎಡಕ್ಕೆ ಸರಿತ (ಹೆಚ್ಚು ಪ್ರತಿವರ್ತಕ)","c.none":"⇌ ಸರಿತ ಇಲ್ಲ","c.re":"ಪ್ರತಿವರ್ತಕಗಳು","c.pr":"ಉತ್ಪನ್ನಗಳು",
  "c.ref":"- - - ಉದಾಹರಣೆಯ ಆರಂಭ: {y}% ಉತ್ಪನ್ನ","c.open":"ತೆರೆದಿದೆ: ಅನಿಲ ಹೊರಗೆ","c.shut":"ಮುಚ್ಚಿದೆ: ಒತ್ತಡದಲ್ಲಿ ಅನಿಲ","c.brown":"ಕಂದು = NO₂","c.alt":"ಎತ್ತರ ≈ {h} m",
  "und.alt":"{h} m ಎತ್ತರ → ಗಾಳಿಯ ಒತ್ತಡ ≈ {P} ವಾತಾವರಣ","und.open":"ತೆರೆಯಲಾಗಿದೆ → 1 ವಾತಾವರಣ",
  "q1":"ಫಲಕದಲ್ಲಿ: {eq}, {T} °C ಮತ್ತು {P} ವಾತಾವರಣದಲ್ಲಿ, ಪ್ರತಿವರ್ತಕ × {c}: {y}% {x}. ಒತ್ತಡ ಇಮ್ಮಡಿಸಿದರೆ (ತಾಪ ಅದೇ) ಯಾವ ಕಡೆ ಸರಿಯುತ್ತದೆ, ಹೊಸ ಪಾಲು ಎಷ್ಟು?",
  "s1a":"ಒತ್ತಡ ಇಮ್ಮಡಿಸಿದರೆ K′ ಅನ್ನು 2^{n} = {f} ರಿಂದ ಗುಣಿಸುತ್ತದೆ",
  "a1":"ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ: ಸುಮಾರು {y}%",
  "q2":"ಸಮತೋಲನದಲ್ಲಿ: [H₂] = {a} {u}, [I₂] = {b} {u}, [HI] = {h} {u}. H₂ + I₂ ⇌ 2HI ಗೆ Kc ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"N₂O₄ ⇌ 2NO₂ ಗೆ Kc = {K}. ಒಂದು ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ [N₂O₄] = {x} {u}, [NO₂] = {y} {u}. ಇದು ಸಮತೋಲನದಲ್ಲಿದೆಯೇ? ಇಲ್ಲದಿದ್ದರೆ ಯಾವ ಕಡೆ ಹೋಗುತ್ತದೆ?",
  "s3f":"Q = {Q} < K = {K}: ಉತ್ಪನ್ನ ಕಡಿಮೆ","s3b":"Q = {Q} > K = {K}: ಉತ್ಪನ್ನ ಹೆಚ್ಚು","s3e":"Q = {Q} = K = {K}",
  "a3f":"ಸಮತೋಲನದಲ್ಲಿಲ್ಲ: ಮುಮ್ಮುಖವಾಗಿ, ಹೆಚ್ಚು ಕಂದು NO₂","a3b":"ಸಮತೋಲನದಲ್ಲಿಲ್ಲ: ಹಿಮ್ಮುಖವಾಗಿ, ಹೆಚ್ಚು N₂O₄","a3e":"ಸಮತೋಲನದಲ್ಲಿದೆ: ಬದಲಾವಣೆ ಇಲ್ಲ",
  "q4":"{P} ವಾತಾವರಣದ ಮುಚ್ಚಿದ ಬಾಟಲಿಯಲ್ಲಿ ಲೀಟರಿಗೆ {g} g CO₂ ಕರಗಿದೆ. ತೆರೆದಾಗ (1 ವಾತಾವರಣ, ಅದೇ ತಾಪ) ಎಷ್ಟು ಕರಗಿ ಉಳಿಯುತ್ತದೆ?",
  "s4a":"ಕರಗಿದ ಅನಿಲ ಅದರ ಒತ್ತಡಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ (ಹೆನ್ರಿ ನಿಯಮ)",
  "s4c":"ಲೀಟರಿಗೆ {d} g ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ",
  "ex.vapour":"💧 ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ನೀರು ಮತ್ತು ಆವಿ",
  "re.vapour":"ದ್ರವ ನೀರು",
  "pr.vapour":"ನೀರಿನ ಆವಿ",
  "t4.vapour":"ಭೌತಿಕ ಸಮತೋಲನ: ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ನೀರು ಆವಿಯಾಗುತ್ತದೆ, ಆವಿ ಅದೇ ದರದಲ್ಲಿ ಸಾಂದ್ರೀಕರಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಒಂದು ತಾಪದಲ್ಲಿ ಆವಿ ಒತ್ತಡ ಸ್ಥಿರ. ಬಿಸಿ ಮಾಡಿದರೆ ಆವಿಯ ಕಡೆ ಸರಿಯುತ್ತದೆ (ಆವೀಕರಣ ಶಾಖ ಹೀರುತ್ತದೆ); ಒತ್ತಡ ಹೆಚ್ಚಿಸಿದರೆ ದ್ರವದ ಕಡೆ. ಈಗ {T} °C ನಲ್ಲಿ {y}% ಆವಿ.",
  "t5":"ಅನಿಲಗಳಿಗೆ K ಅನ್ನು ಆಂಶಿಕ ಒತ್ತಡಗಳಿಂದ ಬರೆಯಬಹುದು: Kp = Kc(RT)^Δn, Δn = ಬಲಭಾಗದ ಅನಿಲ ಮೋಲ್‌ಗಳು − ಎಡಭಾಗ. {eq} ಗೆ Δn = {dn}, ಆದ್ದರಿಂದ {T} °C ನಲ್ಲಿ Kp = Kc × {f}.",
  "t5x":"ಬದಲಾಗುವ ಎಲ್ಲಾ ವಸ್ತುಗಳು ಅನಿಲಗಳಾಗಿದ್ದಾಗ ಮಾತ್ರ Kp = Kc(RT)^Δn ಅನ್ವಯಿಸುತ್ತದೆ (ಹೇಬರ್: Δn = −2). ಇಲ್ಲಿ ಅನಿಲ ದ್ರವ ಅಥವಾ ದ್ರಾವಣವನ್ನು ಸೇರುತ್ತದೆ, ಆದ್ದರಿಂದ K ಯಲ್ಲಿ ಒತ್ತಡ ಮತ್ತು ಸಾರತೆ ಎರಡೂ ಬರುತ್ತವೆ.",
  "t6.haber":"ಏಕರೂಪ ಸಮತೋಲನ: N₂, H₂, NH₃ ಎಲ್ಲವೂ ಅನಿಲಗಳು (ಒಂದೇ ಪ್ರಾವಸ್ಥೆ).",
  "t6.fizzy":"ಭಿನ್ನರೂಪ ಸಮತೋಲನ: ಮೇಲೆ ಅನಿಲ, ಕೆಳಗೆ ದ್ರಾವಣ (ಎರಡು ಪ್ರಾವಸ್ಥೆಗಳು).",
  "t6.no2":"ಏಕರೂಪ ಸಮತೋಲನ: NO₂, N₂O₄ ಎರಡೂ ಅನಿಲಗಳು.",
  "t6.blood":"ಭಿನ್ನರೂಪ ಸಮತೋಲನ: ಶ್ವಾಸಕೋಶದಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಅನಿಲ, ರಕ್ತದಲ್ಲಿ ಹಿಮೋಗ್ಲೋಬಿನ್.",
  "t6.vapour":"ಭಿನ್ನರೂಪ ಸಮತೋಲನ: ದ್ರವ ಮತ್ತು ಆವಿ, ಆದ್ದರಿಂದ Kp = p(H₂O), ಅಂದರೆ ಆವಿ ಒತ್ತಡ.",
  "t6":"ಶುದ್ಧ ಘನ ಮತ್ತು ಶುದ್ಧ ದ್ರವಗಳನ್ನು K ಯಲ್ಲಿ ಬರೆಯುವುದಿಲ್ಲ (ಅವುಗಳ ಸಾರತೆ ಸ್ಥಿರ): Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g) ಗೆ Kp = p(CO₂).",
  "t7":"ಭೌತಿಕ ಪ್ರಕ್ರಿಯೆಗಳೂ ಸಮತೋಲನಕ್ಕೆ ಬರುತ್ತವೆ: 0 °C, 1 ವಾತಾವರಣ ಒತ್ತಡದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ ⇌ ನೀರು (ದ್ರವನ ಬಿಂದು), ಮುಚ್ಚಿದ ಬಾಟಲಿಯಲ್ಲಿ ನೀರು ⇌ ಆವಿ (ಆವಿ ಒತ್ತಡ), ಸಂತೃಪ್ತ ದ್ರಾವಣದಲ್ಲಿ ಘನ ಸಕ್ಕರೆ ⇌ ಕರಗಿದ ಸಕ್ಕರೆ, ಅನಿಲ ⇌ ಕರಗಿದ ಅನಿಲ (ಹೆನ್ರಿ ನಿಯಮ).",
  "c.evap":"ಆವೀಕರಣ ⇌ ಸಾಂದ್ರೀಕರಣ",
  "a1l":"ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ: ಸುಮಾರು {y}%",
  "q5":"{eq} ಗೆ {T} K ನಲ್ಲಿ Kc = {K}. Kp ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5b":"Δn = ಬಲಭಾಗದ ಅನಿಲ ಮೋಲ್‌ಗಳು − ಎಡಭಾಗ = {dn}",
  "q6":"ಮುಚ್ಚಿದ ಕುಲುಮೆಯಲ್ಲಿ ಸುಣ್ಣದಕಲ್ಲು ಬಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ: Ca⁠CO₃(s) ⇌ Ca⁠O(s) + CO₂(g). ಸಮತೋಲನದಲ್ಲಿ p(CO₂) = {x} ಬಾರ್. Kp ಬರೆದು ಕಂಡುಹಿಡಿಯಿರಿ. ಇನ್ನಷ್ಟು ಸುಣ್ಣದಕಲ್ಲು ಸೇರಿಸಿದರೆ ಬದಲಾಗುತ್ತದೆಯೇ?",
  "s6a":"ಭಿನ್ನರೂಪ: ಎರಡು ಘನಗಳು Kp ಯಲ್ಲಿ ಬರುವುದಿಲ್ಲ",
  "s6c":"ಈ ತಾಪದಲ್ಲಿ ಇನ್ನಷ್ಟು ಘನ ಸೇರಿಸಿದರೂ p(CO₂) ಬದಲಾಗುವುದಿಲ್ಲ",
  "a6":"Kp = {x} ಬಾರ್; ಇನ್ನಷ್ಟು ಸುಣ್ಣದಕಲ್ಲು: ಬದಲಾವಣೆ ಇಲ್ಲ",
  "q7":"{T} °C ನಲ್ಲಿ ಮುಚ್ಚಿದ ಬಾಟಲಿಯ ನೀರಿನ ಆವಿ ಒತ್ತಡ {v} kPa. ಅದೇ ತಾಪದಲ್ಲಿ ಬಾಟಲಿಯ ಗಾತ್ರ ಎರಡರಷ್ಟು ಮಾಡಲಾಗಿದೆ. ಸಮತೋಲನ ಮರಳಿದಾಗ ಆವಿ ಒತ್ತಡ ಎಷ್ಟು?",
  "s7a":"H₂O(l) ⇌ H₂O(g): Kp = p(H₂O) ತಾಪವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ",
  "s7b":"p(H₂O) ಮತ್ತೆ {v} kPa ಆಗುವವರೆಗೆ ಇನ್ನಷ್ಟು ನೀರು ಆವಿಯಾಗುತ್ತದೆ",
  "a7":"{v} kPa (ಬದಲಾಗುವುದಿಲ್ಲ)"
 }
},
kw:{
  en:{law:["equilibrium","le chatelier","chatelier","reversible reaction","dynamic equilibrium","equilibrium constant","shifts right","shifts left","kp","homogeneous equilibrium","heterogeneous equilibrium","physical equilibrium"],
    ex:{haber:["haber","ammonia","fertiliser plant","fertilizer plant"],fizzy:["fizzy drink","soda bottle","cola bottle","opening a bottle","bottle opened","bottle is opened"],no2:["no2","no₂","n2o4","n₂o₄","nitrogen dioxide","brown gas"],blood:["haemoglobin","hemoglobin","blood oxygen","oxygen saturation","oxyhaemoglobin"],vapour:["water vapour","water vapor","liquid-vapour","liquid and vapour","evaporation and condensation"]},
    param:{c:["reactant","nitrogen","oxygen"]},
    temp:["celsius","degrees"],atm:["atm","atmosphere"],km:["km"],open:["opened","open the bottle","uncapped"],ice:["ice water","ice bath","in ice"],hot:["hot water","boiling water"],rb:[]},
  es:{law:["equilibrio químico","equilibrio dinámico","le chatelier","reacción reversible","constante de equilibrio","equilibrio homogéneo","equilibrio heterogéneo","equilibrio físico"],
    ex:{haber:["haber","amoníaco","amoniaco","fertilizantes"],fizzy:["botella de refresco","botella","refresco abierto","botella de soda","bebida con gas","gaseosa"],no2:["dióxido de nitrógeno","gas marrón"],blood:["hemoglobina","oxígeno en la sangre","saturación de oxígeno"],vapour:["vapor de agua","líquido y vapor","evaporación y condensación"]},
    param:{c:["reactivo","nitrógeno","oxígeno"]},
    temp:["grados"],atm:["atmósfera"],km:["km"],open:["abierta","abrir la botella","al abrir"],ice:["agua con hielo","hielo"],hot:["agua caliente","agua hirviendo"],rb:["equilibrio","hemoglobina"]},
  hi:{law:["रासायनिक साम्य","साम्यावस्था","साम्य","ला-शातेलिए","ला शातेलिए","उत्क्रमणीय अभिक्रिया","साम्य स्थिरांक","समांगी साम्य","विषमांगी साम्य","भौतिक साम्य"],
    ex:{haber:["हेबर","अमोनिया","उर्वरक कारखान"],fizzy:["सोडा","कोल्ड ड्रिंक","बोतल खोल"],no2:["नाइट्रोजन डाइऑक्साइड","भूरी गैस"],blood:["हीमोग्लोबिन","रक्त में ऑक्सीजन","रक्त ऑक्सीजन"],vapour:["जलवाष्प","जल वाष्प","वाष्पन और संघनन"]},
    param:{c:["अभिकारक","नाइट्रोजन"]},
    temp:["डिग्री","सेल्सियस"],atm:["वायुमंडल"],km:["किलोमीटर","किमी"],open:["खोल"],ice:["बर्फ़","बर्फ"],hot:["गरम पानी","उबलते"],rb:["साम्य","शातेलिए","हीमोग्लोबिन"]},
  te:{law:["రసాయన సమతాస్థితి","సమతాస్థితి","సమతౌల్య","లీ-షాట్లియర్","లీ షాట్లియర్","ఉత్క్రమణీయ చర్య","ద్విగత చర్య","సజాతీయ సమతాస్థితి","విజాతీయ సమతాస్థితి","భౌతిక సమతాస్థితి"],
    ex:{haber:["హేబర్","అమ్మోనియా","ఎరువుల కర్మాగార"],fizzy:["సోడా","కూల్ డ్రింక్","సీసా తెరి"],no2:["నైట్రోజన్ డయాక్సైడ్","గోధుమ వాయువు"],blood:["హిమోగ్లోబిన్","హీమోగ్లోబిన్","రక్తంలో ఆక్సిజన్"],vapour:["నీటి ఆవిరి","బాష్పీభవనం"]},
    param:{c:["క్రియాజనక","నైట్రోజన్"]},
    temp:["డిగ్రీ","సెల్సియస్"],atm:["అట్మాస్ఫియర్","వాతావరణ పీడన"],km:["కిలోమీటర","కి.మీ"],open:["తెరి"],ice:["మంచు"],hot:["వేడి నీ"],rb:["సమతాస్థితి","షాట్లియర్","హిమోగ్లోబిన్","హీమోగ్లోబిన్"]},
  ta:{law:["வேதிச் சமநிலை","சமநிலை","லே சாட்லியர்","மீள் வினை","சமநிலை மாறிலி","ஒருபடித்தான சமநிலை","பலபடித்தான சமநிலை","இயற்பியல் சமநிலை"],
    ex:{haber:["ஹேபர்","அம்மோனியா","உரத் தொழிற்சாலை"],fizzy:["சோடா","குளிர்பான","பாட்டிலைத் திற"],no2:["நைட்ரஜன் டைஆக்சைடு","பழுப்பு"],blood:["ஹீமோகுளோபின்","இரத்த ஆக்சிஜன்","இரத்தத்தில் ஆக்சிஜன்"],vapour:["நீராவி","ஆவியாதல்"]},
    param:{c:["வினைபடுபொருள்","நைட்ரஜன்"]},
    temp:["டிகிரி","செல்சியஸ்"],atm:["வளிமண்டல"],km:["கிலோமீட்டர்","கி.மீ"],open:["திறந்த","திறக்கும்"],ice:["பனிக்கட்டி","பனிநீர்"],hot:["சூடான நீ","கொதிநீர்"],rb:["சமநிலை","சாட்லியர்","ஹீமோகுளோபின்"]},
  kn:{law:["ರಾಸಾಯನಿಕ ಸಮತೋಲನ","ಸಮತೋಲನ","ಲಿ ಷಾಟ್ಲಿಯರ್","ಹಿಮ್ಮುಖ ಕ್ರಿಯೆ","ಸಮತೋಲನ ಸ್ಥಿರಾಂಕ","ಏಕರೂಪ ಸಮತೋಲನ","ಭಿನ್ನರೂಪ ಸಮತೋಲನ","ಭೌತಿಕ ಸಮತೋಲನ"],
    ex:{haber:["ಹೇಬರ್","ಅಮೋನಿಯಾ","ರಸಗೊಬ್ಬರ ಕಾರ್ಖಾನೆ"],fizzy:["ಸೋಡಾ","ತಂಪು ಪಾನೀಯ","ಬಾಟಲಿ ತೆರೆ"],no2:["ನೈಟ್ರೋಜನ್ ಡೈಆಕ್ಸೈಡ್","ಕಂದು ಅನಿಲ"],blood:["ಹಿಮೋಗ್ಲೋಬಿನ್","ರಕ್ತದ ಆಕ್ಸಿಜನ್","ರಕ್ತದಲ್ಲಿ ಆಕ್ಸಿಜನ್"],vapour:["ನೀರಿನ ಆವಿ","ಆವೀಕರಣ"]},
    param:{c:["ಪ್ರತಿವರ್ತಕ","ನೈಟ್ರೋಜನ್"]},
    temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],atm:["ವಾತಾವರಣ"],km:["ಕಿಲೋಮೀಟರ್","ಕಿ.ಮೀ"],open:["ತೆರೆ"],ice:["ಮಂಜುಗಡ್ಡೆ"],hot:["ಬಿಸಿ ನೀರ"],rb:["ಸಮತೋಲನ","ಷಾಟ್ಲಿಯರ್","ಹಿಮೋಗ್ಲೋಬಿನ್"]}
}
});
})(window.TB);
