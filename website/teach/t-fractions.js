// Fractions (add, subtract, compare, simplify) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='fractions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a||1; };
const neg=s=>String(s).replace('-','−');
const fr=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; return neg(d===1?n:n+'/'+d); };          // lowest terms
const mix=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; const s=n<0?'−':'', m=Math.abs(n); return d===1?s+m:m>d?s+Math.floor(m/d)+' '+(m%d)+'/'+d:s+m+'/'+d; };
const CA='#42a5f5', CB='#ef5350';
TB.topic({
id:ID, subj:'math', ord:41, short:"a/b ± c/d",
hint:[],
// a typed fraction (3/8) or the words fraction / numerator / denominator: this topic (pizza, recipe, tank words alone belong to others)
route:[{re:'\\d\\s*/\\s*\\d|\\bfractions?\\b|numerator|denominator',kw:'frw',s:8}],
formula:'a/b ± c/d = (a·L/b ± c·L/d) ÷ L',
params:{ a:{l:'p.a',u:'',min:0,max:24,step:1}, b:{l:'p.b',u:'',min:1,max:24,step:1}, c:{l:'p.c',u:'',min:0,max:24,step:1}, d:{l:'p.d',u:'',min:1,max:24,step:1}, op:{l:'p.op',choice:['+','−','×','÷']} },
examples:[
  {id:'pizza',set:{a:3,b:8,c:1,d:4,op:'+'}},
  {id:'recipe',set:{a:3,b:4,c:2,d:3,op:'+'}},
  {id:'fuel',set:{a:3,b:4,c:3,d:8,op:'−'}},
  {id:'timetable',set:{a:1,b:6,c:1,d:4,op:'+'}},
  {id:'track',set:{a:3,b:4,c:1,d:2,op:'+'}},
  {id:'field',set:{a:2,b:3,c:3,d:4,op:'×'}},
  {id:'ribbon',set:{a:2,b:1,c:3,d:4,op:'÷'}}
],
calc(p){ const a=p.a,b=p.b,c=p.c,d=p.d,m=p.op==='−'?-1:1, L=b*d/gcd(b,d), A=a*L/b, C=c*L/d, N=A+m*C, g=gcd(N,L);
  const R={L,A,C,N,g,o:m>0?'+':'−',f1:a+'/'+b,f2:c+'/'+d,s1:fr(a,b),s2:fr(c,d),s:fr(N,L),sm:mix(N,L),
    cmp:a*d>c*b?'>':a*d<c*b?'<':'=',v1:a/b,v2:c/d,v:N/L,md:false};
  if(p.op==='×'||p.op==='÷'){ const mul=p.op==='×', pn=mul?a*c:a*d, pd=mul?b*d:b*c; Object.assign(R,{md:true,o:p.op,pn,pd,ok:pd!==0,g:pd?gcd(pn,pd):1,
      s:pd?fr(pn,pd):'—',sm:pd?mix(pn,pd):'—',v:pd?pn/pd:NaN,rc:c?d+'/'+c:'—'}); }
  return R; },
vals(p,r,ex){ if(r.md) return [[exT(this,ex,'a'),r.f1],[exT(this,ex,'b'),r.f2],[tx(r.o==='×'?'v.prod':'v.quot'),r.ok?r.pn+'/'+r.pd+' = '+r.sm:'—'],[tx('v.dec'),r.ok?fmt(r.v):'—']].concat(r.o==='÷'?[[tx('v.recip'),r.rc]]:[]);
  return [[exT(this,ex,'a'),r.f1+(r.s1!==r.f1?' = '+r.s1:'')],[exT(this,ex,'b'),r.f2+(r.s2!==r.f2?' = '+r.s2:'')],[tx('v.L'),String(r.L)],
  [tx('v.same'),`${r.A}/${r.L} ${r.o} ${r.C}/${r.L}`],[tx('v.res'),`${neg(r.N)}/${r.L}`+(r.sm!==neg(r.N)+'/'+r.L?' = '+r.sm:'')],[tx('v.dec'),fmt(r.v)],[tx('v.cmp'),`${r.f1} ${r.cmp} ${r.f2}`]]; },
simple(p,r,ex){ const out=[], a=p.a, b=p.b, c=p.c, d=p.d, op=p.op;
  const W=['','whole','half','third','quarter','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth','twentieth','twenty-first','twenty-second','twenty-third','twenty-fourth'];
  const wd=(n,q)=>{ if(q>24) return `${n} ${n===1?'piece':'pieces'} of size 1/${q}`; const w=W[q]; return `${n} ${n===1?w:q===2?'halves':w+'s'}`; };
  const mixT=s=>{ if(!/ /.test(s)) return s; const [w,q]=s.split(' '); return `${s} (${w.replace('−','minus ')} ${w==='1'?'whole':'wholes'} and ${q})`; };
  const lab=[exT(this,ex,'a'),exT(this,ex,'b')], u={recipe:' cups',track:' km',ribbon:' m'}[ex.id]||'';
  out.push({pizza:`Friend 1 eats ${r.f1} of a pizza and friend 2 eats ${r.f2}.`,recipe:`A cake needs ${r.f1} cup of flour and the icing needs ${r.f2} cup.`,fuel:`The fuel tank was ${r.f1} full before a trip and ${r.f2} full after it.`,timetable:`In one school day, maths takes ${r.f1} of the day and science ${r.f2}.`,track:`You run ${r.f1} km, then ${r.f2} km more.`,field:`A farmer plants ${r.f1} of a field's width and ${r.f2} of its height.`,ribbon:`You have ${r.f1} m of ribbon and cut pieces ${r.f2} m long.`}[ex.id]+` (In a/b, b = how many equal parts the whole is cut into, a = how many we take.)`);
  if(op==='×'){
    out.push(`<b>Multiplying</b> fractions means taking a part of a part: ${r.f1} of ${r.f2}. Multiply the tops, then multiply the bottoms.`);
    out.push(`${a} × ${c} = ${r.pn} on top, ${b} × ${d} = ${r.pd} on the bottom: ${r.pn}/${r.pd}${r.sm!==r.pn+'/'+r.pd?` = <b>${mixT(r.sm)}</b>${r.g>1?' (divide top and bottom by '+r.g+')':''}`:''}.`);
    out.push(r.pn===0?'One of the fractions is 0, so the answer is 0: a part of nothing is nothing.':r.v<Math.min(r.v1,r.v2)?'The answer is smaller than both: taking a part of something less than 1 makes it smaller.':'The answer is not smaller than both, because one fraction is 1 or more.');
    out.push(ex.id==='field'?'Try it: change a slider. The overlap of the two coloured strips is the planted part.':'Try it: set the second fraction to 1/2. The answer is half of the first.'); return out; }
  if(op==='÷'){
    if(!r.ok){ out.push(`The second fraction is ${r.f2} = 0. You <b>cannot divide by zero</b>: "how many pieces of size 0 fit?" has no answer.`); out.push('Try it: make the top of the second fraction (c) at least 1.'); return out; }
    out.push(`<b>Dividing</b> asks: how many pieces of ${r.f2} fit into ${r.f1}? Flip the second fraction (${r.f2} becomes ${r.rc}) and multiply.`);
    out.push(`${r.f1} × ${r.rc} = ${r.sm!==r.pn+'/'+r.pd?r.pn+'/'+r.pd+' = ':''}<b>${mixT(r.sm)}</b>.`);
    out.push(r.pn===0?'Nothing to cut, so 0 pieces.':ex.id==='ribbon'?(Number.isInteger(r.v)?`Exactly ${r.sm} ${r.v===1?'piece':'pieces'}, nothing left over.`:`So ${Math.floor(r.v)} whole ${Math.floor(r.v)===1?'piece':'pieces'}, and a bit of ribbon is left over.`):`So ${r.f2} fits into ${r.f1} that many times.`);
    out.push('Try it: make the piece smaller. More pieces fit.'); return out; }
  const plus=op==='+';
  out.push(`To ${plus?'add':'subtract'} fractions, the parts must be the <b>same size</b>. Cut both into ${r.L} equal parts (${r.L} is the smallest number both ${b} and ${d} go into).`);
  const sh=(f,n)=>f===n+'/'+r.L?f:`${f} = ${n}/${r.L}`, nm=n=>r.L<=24&&r.L>1?` (${wd(n,r.L)})`:'';
  out.push(`${sh(r.f1,r.A)}${nm(r.A)} and ${sh(r.f2,r.C)}${nm(r.C)}. Now ${plus?'add':'subtract'} the tops: ${r.A} ${plus?'+':'−'} ${r.C} = ${neg(r.N)}, so ${r.sm!==neg(r.N)+'/'+r.L?neg(r.N)+'/'+r.L+' = ':''}<b>${mixT(r.sm)}${u}</b>.`);
  out.push(r.N<0?'The answer is below zero: the second fraction was bigger than the first.':r.N===0?'The answer is 0: both fractions are the same amount.':r.v>1&&ex.id==='pizza'&&plus?'That is more than one whole pizza!':`As a decimal that is ${fmt(r.v)}${ex.id==='fuel'&&!plus?' of a tank used on the trip':''}.`);
  out.push(`Try it: make both bottoms the same (b = d). Then you can ${plus?'add':'subtract'} the tops straight away.`);
  return out; },
talk(p,r,ex){ const o={b:p.b,d:p.d,L:r.L,f1:r.f1,f2:r.f2,A:r.A,C:r.C,N:neg(r.N),s:r.sm,cmp:r.cmp,dec:fmt(r.v),pc:fmt(r.v*100),
    lit:fmt(Math.abs(r.v)*40),h:fmt(Math.abs(r.v)*6)};
  if(r.md){ Object.assign(o,{a:p.a,c:p.c,pn:r.pn,pd:r.pd,rc:r.rc,dec:r.ok?fmt(r.v):'—',pc:r.ok?fmt(r.v*100):'—',lit:r.ok?fmt(Math.abs(r.v)*40):'—',h:r.ok?fmt(Math.abs(r.v)*6):'—',
      sz:r.ok&&r.v<Math.min(r.v1,r.v2)?tx('smaller'):tx('notsmaller')});
    if(!r.ok) return [tx('t1z',o),tx('t2d',o),tx('t3d',o),tx('t4.'+ex.id,o)];
    return r.o==='×'?[tx('t1t',o),tx('t2t',o),tx('t3t',o),tx('t4.'+ex.id,o)]:[tx('t1d',o),tx('t2d',o),tx('t3d',o),tx('t4.'+ex.id,o)]; }
  return [tx('t1',o),tx(r.o==='+'?'t2p':'t2m',o),tx('t3',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const fin=t>=999, ph=fin?1:(t%8)/8, cut=fin?1:clamp((ph-0.2)/0.2,0,1), fill=fin?1:clamp((ph-0.45)/0.35,0,1), pulse=fin?0:0.5+0.5*Math.sin(t*4);
  const n=Math.max(1,Math.ceil(Math.max(r.v1,r.v2,Math.abs(r.v),r.v1+r.v2*(r.o==='+'?1:0),1)-1e-9)), X0=40, BW=470, u=BW/n, BH=44;
  c.save();
  const lines=(y,den,dash,al)=>{ if(den*n>120) return; c.save(); c.globalAlpha=al; c.strokeStyle=THEME.ink; c.lineWidth=dash?1.5:2; if(dash) c.setLineDash([5,4]);
    c.beginPath(); for(let i=1;i<den*n;i++){ const x=X0+u*i/den; c.moveTo(x,y); c.lineTo(x,y+BH); } c.stroke(); c.restore(); };
  const wholes=y=>{ c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(X0,y,BW,BH); c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(X0+u*i,y-6); c.lineTo(X0+u*i,y+BH+6); } c.stroke(); };
  const base=y=>{ c.fillStyle='rgba(127,127,127,0.18)'; c.fillRect(X0,y,BW,BH); };
  if(r.md){ const k=fin?1:clamp((ph-0.15)/0.5,0,1);
    if(r.o==='×'){ // area model: a/b of the width (columns) × c/d of the height (rows); the overlap is the product
      const S0=280, x0=60, y0=70, v1=clamp(r.v1,0,1), v2=clamp(r.v2,0,1);
      c.fillStyle='rgba(127,127,127,0.18)'; c.fillRect(x0,y0,S0,S0);
      c.fillStyle=CA; c.globalAlpha=0.55; c.fillRect(x0,y0,S0*v1,S0); c.globalAlpha=0.55*k; c.fillStyle=CB; c.fillRect(x0,y0+S0*(1-v2),S0,S0*v2); c.globalAlpha=1;
      c.strokeStyle=THEME.gold; c.lineWidth=4; if(k>0.9) c.strokeRect(x0,y0+S0*(1-v2),S0*v1,S0*v2);
      c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); if(p.b<=24) for(let i=1;i<p.b;i++){ c.moveTo(x0+S0*i/p.b,y0); c.lineTo(x0+S0*i/p.b,y0+S0); } if(p.d<=24) for(let j=1;j<p.d;j++){ c.moveTo(x0,y0+S0*j/p.d); c.lineTo(x0+S0,y0+S0*j/p.d); } c.stroke();
      c.lineWidth=3; c.strokeRect(x0,y0,S0,S0);
      label(c,r.f1,x0+S0*v1/2,y0+S0+20,CA,17); label(c,r.f2,x0+S0+30,y0+S0*(1-v2/2),CB,17);
      label(c,r.f1+' × '+r.f2+' = '+r.pn+'/'+r.pd+(r.s!==r.pn+'/'+r.pd?' = '+r.s:''),x0,y0+S0+60,THEME.gold,18,'left');
      readout(c,[tx('c.area',{pn:r.pn,pd:r.pd}),r.f1+' × '+r.f2+' = '+r.sm],40,440); }
    else { // how many c/d fit into a/b: a strip on a number line, cut into c/d pieces
      const n=Math.max(1,Math.ceil(Math.max(r.v1,r.v2,1)-1e-9)), X0=40, BW=470, u=BW/n, y=180, Hh=50;
      c.fillStyle='rgba(127,127,127,0.18)'; c.fillRect(X0,y,BW,Hh); c.fillStyle=CA; c.fillRect(X0,y,u*r.v1,Hh);
      if(r.ok&&r.v2>0){ const cnt=Math.floor(r.v+1e-9), sh=fin?cnt+1:Math.floor(k*(cnt+1.99)); for(let i=0;i<Math.min(sh,cnt+1,60);i++){ const x=X0+u*r.v2*i, w=Math.min(u*r.v2,X0+u*r.v1-x); if(w<=0) break;
          c.fillStyle=i%2?'rgba(239,83,80,0.75)':'rgba(255,167,38,0.75)'; c.fillRect(x,y+Hh+16,w,30); } }
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(X0,y,BW,Hh); c.beginPath(); for(let i=0;i<=n;i++){ c.moveTo(X0+u*i,y+Hh+8); c.lineTo(X0+u*i,y+Hh+56); } c.stroke();
      c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<=n;i++) c.fillText(String(i),X0+u*i,y+Hh+60);
      label(c,exT(this,ex,'a')+': '+r.f1,X0,y-20,CA,16,'left');
      label(c,r.ok?r.f1+' ÷ '+r.f2+' = '+r.f1+' × '+r.rc+' = '+r.sm:tx('c.zero'),X0,y+Hh+110,THEME.gold,18,'left');
      readout(c,[tx('c.howmany',{f2:r.f2,f1:r.f1}),r.ok?'= '+r.sm:'—'],40,400); } }
  else {
  // bar 1 and bar 2: own denominator first, then cut again into L equal parts
  [[80,r.v1,p.b,CA,exT(this,ex,'a')+': '+r.f1+(cut>0.5?' = '+r.A+'/'+r.L:'')],[176,r.v2,p.d,CB,exT(this,ex,'b')+': '+r.f2+(cut>0.5?' = '+r.C+'/'+r.L:'')]].forEach(([y,v,den,col,tag])=>{
    base(y); c.fillStyle=col; c.fillRect(X0,y,u*v,BH); lines(y,den,false,1-0.6*cut); if(cut>0) lines(y,r.L,true,cut); wholes(y); label(c,tag,X0,y-17,col,16,'left'); });
  // the answer bar: the second part slides in (add) or is taken off the end (subtract)
  const y3=290; base(y3);
  if(r.o==='+'){ c.fillStyle=CA; c.fillRect(X0,y3,u*r.v1,BH); c.fillStyle=CB; c.fillRect(X0+u*r.v1+(1-fill)*60,y3,u*r.v2*fill,BH); }
  else { c.fillStyle=CA; c.fillRect(X0,y3,u*r.v1,BH); c.save(); c.globalAlpha=0.75*fill; c.fillStyle=THEME.panel; c.fillRect(X0+u*Math.max(0,r.v1-r.v2*fill),y3,u*Math.min(r.v1,r.v2*fill),BH); c.restore();
    if(r.v<0&&fill>=1){ c.strokeStyle=THEME.force; c.lineWidth=4; c.setLineDash([8,5]); c.strokeRect(X0,y3,u*Math.min(-r.v,n),BH); c.setLineDash([]); } }
  if(cut>0) lines(y3,r.L,true,cut); wholes(y3);
  c.strokeStyle=THEME.gold; c.lineWidth=3+2*pulse; c.strokeRect(X0-3,y3-3,BW+6,BH+6);
  label(c,fill>=1?`${r.f1} ${r.o} ${r.f2} = ${neg(r.N)}/${r.L} = ${r.sm}`:`${r.f1} ${r.o} ${r.f2} = ?`,X0,y3-17,THEME.gold,17,'left');
  if(r.v<0&&fill>=1) label(c,tx('c.neg'),X0+BW,y3+BH+18,THEME.force,15,'right');
  // whole-number marks under the answer bar
  c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='top'; const st=n>12?Math.ceil(n/12):1;
  for(let i=0;i<=n;i+=st) c.fillText(String(i),X0+u*i,y3+BH+6);
  readout(c,[tx('c.lcd',{b:p.b,d:p.d,L:r.L}),`${r.f1} = ${r.A}/${r.L}   ${r.f2} = ${r.C}/${r.L}`,`${r.A}/${r.L} ${r.o} ${r.C}/${r.L} = ${neg(r.N)}/${r.L}`,tx('c.low',{g:r.g,s:r.s})],40,372); }
  // the example picture (right side)
  const cx=760, cy=205, v1=clamp(r.v1,0,1), v2=clamp(r.v2,0,1);
  if(ex.id==='pizza'){ const R=125; c.fillStyle='#d9a441'; c.beginPath(); c.arc(cx,cy,R+12,0,7); c.fill(); c.fillStyle='#f6d36b'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
    const a0=-Math.PI/2, wedge=(f,tt,col,al)=>{ if(tt<=f) return; c.globalAlpha=al; c.fillStyle=col; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0+f*2*Math.PI,a0+Math.min(tt,1)*2*Math.PI); c.closePath(); c.fill(); c.globalAlpha=1; };
    wedge(0,v1,CA,0.8); if(r.o==='+') wedge(v1,v1+v2*fill,CB,0.8); else wedge(Math.max(0,v1-v2*fill),v1,CB,0.55);
    for(let i=0;i<9;i++){ const aa=i*2.4, rr2=R*0.25+((i*37)%60); c.fillStyle='#c0392b'; c.beginPath(); c.arc(cx+Math.cos(aa)*rr2,cy+Math.sin(aa)*rr2,9,0,7); c.fill(); }
    const den=cut>0.5?r.L:p.b; if(den<=48){ c.strokeStyle='#6d4c41'; c.lineWidth=2; c.beginPath(); for(let i=0;i<den;i++){ const aa=a0+i*2*Math.PI/den; c.moveTo(cx,cy); c.lineTo(cx+Math.cos(aa)*R,cy+Math.sin(aa)*R); } c.stroke(); } }
  else if(ex.id==='recipe'){ [[cx-80,v1,p.b,CA,r.f1],[cx+80,v2,p.d,CB,r.f2]].forEach(([x,v,den,col,f],i)=>{ const top=80, h=230, w=100, k=i?fill:1;
      c.fillStyle='rgba(255,255,255,0.25)'; c.fillRect(x-w/2,top,w,h); c.fillStyle=col; c.fillRect(x-w/2,top+h-h*v*k,w,h*v*k);
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x-w/2,top,w,h); c.beginPath(); c.arc(x+w/2+14,top+h*0.45,20,-1.4,1.4); c.stroke();
      if(den<=24){ c.lineWidth=1.5; c.beginPath(); for(let j=1;j<den;j++){ const yy=top+h-h*j/den; c.moveTo(x-w/2,yy); c.lineTo(x-w/2+22,yy); } c.stroke(); }
      label(c,f,x,top+h+22,col,17); }); }
  else if(ex.id==='fuel'){ const R=140, gy=cy+60, end=clamp(r.v1+(r.o==='+'?1:-1)*r.v2*fill,0,1);
    c.lineWidth=26; [['#e53935',0,0.25],['#fdd835',0.25,0.5],['#43a047',0.5,1]].forEach(([col,f0,f1])=>{ c.strokeStyle=col; c.beginPath(); c.arc(cx,gy,R,Math.PI+f0*Math.PI,Math.PI+f1*Math.PI); c.stroke(); });
    c.lineWidth=3; c.strokeStyle=THEME.ink; c.beginPath(); for(let j=0;j<=8;j++){ const aa=Math.PI+j*Math.PI/8, r0=j%2?R-22:R-32; c.moveTo(cx+Math.cos(aa)*r0,gy+Math.sin(aa)*r0); c.lineTo(cx+Math.cos(aa)*(R-14),gy+Math.sin(aa)*(R-14)); } c.stroke();
    const na=Math.PI+end*Math.PI; c.strokeStyle=THEME.force; c.lineWidth=6; c.beginPath(); c.moveTo(cx,gy); c.lineTo(cx+Math.cos(na)*(R-20),gy+Math.sin(na)*(R-20)); c.stroke();
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,gy,10,0,7); c.fill(); label(c,'E',cx-R,gy+30,THEME.ink,18); label(c,'F',cx+R,gy+30,THEME.ink,18);
    label(c,'⛽ '+fmt(end*100)+' %',cx,gy+40,THEME.gold,17); }
  else if(ex.id==='track'||ex.id==='ribbon'){ // a number line with jumps: track (add) or ribbon pieces (divide)
    const n=Math.max(1,Math.ceil(Math.max(r.v1+(r.o==='+'?r.v2:0),r.v1,1)-1e-9)), L0=600, L1=920, uu=(L1-L0)/n, yy=230, val=r.md?r.v1:clamp(r.v,0,n);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(L0,yy); c.lineTo(L1,yy); c.stroke();
    const den=r.md?p.d:r.L; c.lineWidth=1.5; c.beginPath(); if(den*n<=60) for(let i=0;i<=den*n;i++){ const x=L0+uu*i/den; c.moveTo(x,yy-(i%den?6:12)); c.lineTo(x,yy+(i%den?6:12)); } c.stroke();
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<=n;i++) c.fillText(String(i),L0+uu*i,yy+16);
    const hop=(x1,x2,col,hgt)=>{ if(x2-x1<1) return; c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(x1,yy); c.quadraticCurveTo((x1+x2)/2,yy-hgt,x2,yy); c.stroke(); };
    if(ex.id==='track'||!r.md){ hop(L0,L0+uu*r.v1,CA,70); if(r.o==='+') hop(L0+uu*r.v1,L0+uu*(r.v1+r.v2*fill),CB,50); label(c,r.o==='+'?'🏃':'📏',L0+uu*val,yy-90,THEME.ink,22); }
    else { const cnt=r.ok?Math.floor(r.v+1e-9):0; for(let i=0;i<Math.min(cnt,40);i++) hop(L0+uu*r.v2*i,L0+uu*r.v2*(i+1),i%2?CB:'#ffa726',40); label(c,'🎀 '+r.f1+' m',L0+uu*r.v1/2,yy+60,CA,16); }
    label(c,r.md?r.sm:r.sm,L0+(L1-L0)/2,yy+100,THEME.gold,19); }
  else if(ex.id==='field'){ const x=640, y=70, S1=260; c.fillStyle='#7cb342'; c.fillRect(x,y,S1,S1); c.fillStyle='#33691e'; c.fillRect(x,y+S1*(1-clamp(r.v2,0,1)),S1*clamp(r.v1,0,1),S1*clamp(r.v2,0,1));
    c.strokeStyle='#5d4037'; c.lineWidth=4; c.strokeRect(x,y,S1,S1); label(c,'🌾',x+S1*clamp(r.v1,0,1)/2,y+S1*(1-clamp(r.v2,0,1)/2),THEME.ink,24); }
  else { const top=60, h=300, x=cx-60, w=120; c.fillStyle='rgba(255,255,255,0.22)'; c.fillRect(x,top,w,h);
    c.fillStyle=CA; c.fillRect(x,top,w,h*v1); if(r.o==='+'){ c.fillStyle=CB; c.fillRect(x,top+h*v1,w,h*Math.min(v2*fill,1-v1)); } else { c.save(); c.globalAlpha=0.6*fill; c.fillStyle=CB; c.fillRect(x,top+h*Math.max(0,v1-v2),w,h*Math.min(v1,v2)); c.restore(); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x,top,w,h); c.lineWidth=1.5; c.beginPath(); for(let j=1;j<6;j++){ c.moveTo(x,top+h*j/6); c.lineTo(x+w,top+h*j/6); } c.stroke();
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='right'; c.textBaseline='middle'; for(let j=0;j<=6;j++) c.fillText(j+' h',x-8,top+h*j/6);
    label(c,'🏫',x+w+34,top+20,THEME.ink,22); }
  if(!r.md) label(c,`${r.f1} ${r.cmp} ${r.f2}`,cx,470,THEME.good,19);
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f1:r.f1,o:r.o,f2:r.f2}),
    steps:[tx('s1a',{b:p.b,d:p.d,L:r.L}),`${r.f1} = ${r.A}/${r.L},  ${r.f2} = ${r.C}/${r.L}`,`${r.A}/${r.L} ${r.o} ${r.C}/${r.L} = ${neg(r.N)}/${r.L}`,tx('s1d',{g:r.g,s:r.s})],
    ans:`${r.f1} ${r.o} ${r.f2} = ${r.sm}`};
  if(r.md){ cur.q=tx(r.o==='×'?'q1t':'q1d',{f1:r.f1,f2:r.f2});
    cur.steps=r.o==='×'?[tx('s1t'),`${p.a} × ${p.c} = ${r.pn},  ${p.b} × ${p.d} = ${r.pd}`,tx('s1d',{g:r.g,s:r.s})]:r.ok?[tx('s1r',{f2:r.f2,rc:r.rc}),`${r.f1} × ${r.rc} = ${r.pn}/${r.pd}`,tx('s1d',{g:r.g,s:r.s})]:[tx('s1z'),'÷ 0']; cur.ans=r.ok?`${r.f1} ${r.o} ${r.f2} = ${r.sm}`:tx('a1z'); }
  const D=pick([[2,3],[3,4],[4,6],[3,5],[6,8],[5,10],[4,5]]), n1=rint(1,D[0]-1), n2=rint(1,D[1]-1), L2=D[0]*D[1]/gcd(D[0],D[1]), N2=n1*L2/D[0]+n2*L2/D[1];
  const q2={q:tx('q2',{f1:n1+'/'+D[0],f2:n2+'/'+D[1]}),steps:[tx('s1a',{b:D[0],d:D[1],L:L2}),`${n1*L2/D[0]}/${L2} + ${n2*L2/D[1]}/${L2} = ${N2}/${L2}`,tx('s1d',{g:gcd(N2,L2),s:fr(N2,L2)})],ans:mix(N2,L2)+' km'};
  const B=pick([[2,3],[3,4],[3,5],[5,6],[4,7],[2,9],[7,8]]), k=rint(2,9), n3=B[0]*k, d3=B[1]*k;
  const q3={q:tx('q3',{f:n3+'/'+d3}),steps:[tx('s3a',{n:n3,d:d3,g:k}),`${n3} ÷ ${k} = ${B[0]},  ${d3} ÷ ${k} = ${B[1]}`],ans:`${n3}/${d3} = ${B[0]}/${B[1]}`};
  const P=pick([[5,8,3,5],[2,3,5,7],[3,4,7,10],[4,9,1,2],[5,6,7,9],[7,12,3,5],[2,5,3,8]]), ad=P[0]*P[3], cb=P[2]*P[1], big=ad>cb?P[0]+'/'+P[1]:P[2]+'/'+P[3], cm=ad>cb?'>':'<';
  const q4={q:tx('q4',{f1:P[0]+'/'+P[1],f2:P[2]+'/'+P[3]}),steps:[`${P[0]} × ${P[3]} = ${ad},  ${P[2]} × ${P[1]} = ${cb}`,tx('s4b',{x:ad,y:cb,c:cm,f1:P[0]+'/'+P[1],f2:P[2]+'/'+P[3]})],ans:tx('a4',{f:big})};
  const W=pick([[7,2],[11,3],[13,4],[9,4],[17,5],[23,6],[15,8],[10,3]]), wq=Math.floor(W[0]/W[1]);
  const q5={q:tx('q5',{f:W[0]+'/'+W[1]}),steps:[`${W[0]} ÷ ${W[1]} = ${wq}`+tx('rem',{r:W[0]%W[1]}),tx('s5b',{w:wq,r:W[0]%W[1],d:W[1]})],ans:`${W[0]}/${W[1]} = ${wq} ${W[0]%W[1]}/${W[1]}`};
  const F=pick([[3,4],[2,3],[2,5],[5,6],[3,8]]), Q=F[1]*rint(2,9);
  const q6={q:tx('q6',{f:F[0]+'/'+F[1],n:Q}),steps:[`${Q} ÷ ${F[1]} = ${Q/F[1]}`,`${Q/F[1]} × ${F[0]} = ${Q/F[1]*F[0]}`],ans:String(Q/F[1]*F[0])};
  const G=pick([[3,4],[1,2],[2,3],[1,4],[3,5]]), T=pick([3,4,5,6]), cnt=T*G[1]/G[0];
  const q7={q:tx('q7',{t:T,f:G[0]+'/'+G[1]}),steps:[`${T} ÷ ${G[0]}/${G[1]} = ${T} × ${G[1]}/${G[0]}`,`= ${T*G[1]}/${G[0]} = ${mix(T*G[1],G[0])}`],ans:tx('a7',{n:Math.floor(cnt+1e-9)})};
  return [cur,q2,q3,q4,q5,q6,q7]; },
parse(q,nums,setP,x){ const raw=x.raw, re=/(\d+)\s*\/\s*(\d+)/g, F=[]; let m;
  while((m=re.exec(raw))) F.push({n:+m[1],d:+m[2],i:m.index,e:m.index+m[0].length});
  nums.forEach(n=>{ if(F.some(f=>n.at>=f.i-1&&n.at<f.e)) n.kind='used'; });
  if(F[0]){ setP('a',F[0].n); setP('b',F[0].d); }
  if(F[1]){ setP('c',F[1].n); setP('d',F[1].d); }
  let op=null; if(F[1]){ const mid=raw.slice(F[0].e,F[1].i); if(mid.includes('+')) op='+'; else if(/[-−]/.test(mid)) op='−'; }
  if(F[1]&&!op){ const mid=raw.slice(F[0].e,F[1].i); if(/[×*]|\bx\b/.test(mid)) op='×'; else if(/÷/.test(mid)) op='÷'; }
  if(!op&&x.has(q,x.KW.divide)) op='÷'; if(!op&&x.has(q,x.KW.times)) op='×';
  if(!op){ const mi=x.has(q,x.KW.minus), pl=x.has(q,x.KW.plus); if(mi&&!pl) op='−'; else if(pl&&!mi) op='+'; }
  if(op) setP('op',op); },
tests:[
  ["en","pizza: one friend eats 3/8 and another eats 1/4. How much is eaten?","pizza",{"a":3,"b":8,"c":1,"d":4,"op":"+"}],
  ["en","cake recipe needs 3/4 cup of sugar and the icing needs 2/3 cup more","recipe",{"a":3,"b":4,"c":2,"d":3,"op":"+"}],
  ["en","fuel gauge shows the tank 3/4 full; after the trip it is 3/8 full. How much fuel was used?","fuel",{"a":3,"b":4,"c":3,"d":8,"op":"−"}],
  ["en","school timetable: maths is 1/6 of the day and science is 1/4 of the day","timetable",{"a":1,"b":6,"c":1,"d":4,"op":"+"}],
  ["en","add the fractions 2/5 + 1/3","timetable",{"a":2,"b":5,"c":1,"d":3,"op":"+"}],
  ["es","pizza: un amigo come 3/8 y otro come 1/4","pizza",{"a":3,"b":8,"c":1,"d":4,"op":"+"}],
  ["es","el indicador de combustible marca 3/4 del depósito y después del viaje 3/8: ¿cuánto se gastó?","fuel",{"a":3,"b":4,"c":3,"d":8,"op":"−"}],
  ["hi","पिज़्ज़ा का 3/8 एक दोस्त ने और 1/4 दूसरे दोस्त ने खाया","pizza",{"a":3,"b":8,"c":1,"d":4,"op":"+"}],
  ["hi","केक की विधि में 3/4 कप चीनी और आइसिंग में 2/3 कप","recipe",{"a":3,"b":4,"c":2,"d":3}],
  ["te","పాఠశాల టైమ్‌టేబుల్: గణితం రోజులో 1/6, సైన్స్ 1/4","timetable",{"a":1,"b":6,"c":1,"d":4}],
  ["te","పిజ్జాలో 3/8 ఒక స్నేహితుడు, 1/4 మరొకరు తిన్నారు","pizza",{"a":3,"b":8,"c":1,"d":4}],
  ["ta","எரிபொருள் அளவி: தொட்டி 3/4 நிரம்பியிருந்தது, பயணத்திற்குப் பின் 3/8, எவ்வளவு செலவானது?","fuel",{"a":3,"b":4,"c":3,"d":8,"op":"−"}],
  ["kn","ಶಾಲಾ ವೇಳಾಪಟ್ಟಿ: ಗಣಿತ ದಿನದ 1/6, ವಿಜ್ಞಾನ 1/4","timetable",{"a":1,"b":6,"c":1,"d":4}],
  ["kn","ಕೇಕ್ ಪಾಕವಿಧಾನಕ್ಕೆ 3/4 ಕಪ್ ಸಕ್ಕರೆ ಮತ್ತು 2/3 ಕಪ್ ಇನ್ನಷ್ಟು","recipe",{"a":3,"b":4,"c":2,"d":3}],
  ["en", "running track: 3/4 km then 1/2 km more, add on a number line", "track", {"a": 3, "b": 4, "c": 1, "d": 2, "op": "+"}],
  ["en", "area model: 2/3 of a 3/4 field is planted, multiply fractions", "field", {"a": 2, "b": 3, "c": 3, "d": 4, "op": "×"}],
  ["en", "ribbon: 2/1 m cut into pieces of 3/4 m, how many pieces? divide fractions", "ribbon", {"a": 2, "b": 1, "c": 3, "d": 4, "op": "÷"}],
  ["es", "pista: 2/3 km y luego 1/4 km más en la recta numérica", "track", {"a": 2, "b": 3, "c": 1, "d": 4, "op": "+"}],
  ["es", "campo: multiplicar fracciones 3/5 × 1/2 con modelo de área", "field", {"a": 3, "b": 5, "c": 1, "d": 2, "op": "×"}],
  ["es", "cinta: 3/1 m cortada en trozos de 1/4 m, ¿cuántos trozos? dividir fracciones", "ribbon", {"a": 3, "b": 1, "c": 1, "d": 4, "op": "÷"}],
  ["hi", "दौड़ का ट्रैक: 1/2 km और फिर 1/3 km, संख्या रेखा पर", "track", {"a": 1, "b": 2, "c": 1, "d": 3, "op": "+"}],
  ["hi", "खेत: क्षेत्रफल मॉडल से भिन्नों का गुणा 2/3 × 1/2", "field", {"a": 2, "b": 3, "c": 1, "d": 2, "op": "×"}],
  ["hi", "रिबन: 3/1 m में 3/4 m के कितने टुकड़े? भिन्नों का भाग", "ribbon", {"a": 3, "b": 1, "c": 3, "d": 4, "op": "÷"}],
  ["te", "పరుగు ట్రాక్: 3/4 km, తర్వాత 1/4 km సంఖ్యా రేఖపై", "track", {"a": 3, "b": 4, "c": 1, "d": 4, "op": "+"}],
  ["te", "పొలం: వైశాల్య నమూనాతో భిన్నాల గుణకారం 3/4 × 2/3", "field", {"a": 3, "b": 4, "c": 2, "d": 3, "op": "×"}],
  ["te", "రిబ్బన్: 2/1 m లో 1/2 m ఎన్ని ముక్కలు?", "ribbon", {"a": 2, "b": 1, "c": 1, "d": 2, "op": "÷"}],
  ["ta", "ஓடுபாதை: 1/2 km பின் 1/4 km எண்கோட்டில்", "track", {"a": 1, "b": 2, "c": 1, "d": 4, "op": "+"}],
  ["ta", "வயல்: பரப்பு மாதிரியில் பின்னங்களைப் பெருக்கு 1/2 × 3/4", "field", {"a": 1, "b": 2, "c": 3, "d": 4, "op": "×"}],
  ["ta", "நாடா: 4/1 m இல் 2/3 m எத்தனை துண்டு?", "ribbon", {"a": 4, "b": 1, "c": 2, "d": 3, "op": "÷"}],
  ["kn", "ಓಟದ ಪಥ: 2/5 km ನಂತರ 1/2 km ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ", "track", {"a": 2, "b": 5, "c": 1, "d": 2, "op": "+"}],
  ["kn", "ಹೊಲ: ವಿಸ್ತೀರ್ಣ ಮಾದರಿಯಲ್ಲಿ ಭಿನ್ನರಾಶಿಗಳ ಗುಣಾಕಾರ 1/3 × 3/4", "field", {"a": 1, "b": 3, "c": 3, "d": 4, "op": "×"}],
  ["kn", "ರಿಬ್ಬನ್: 3/1 m ನಲ್ಲಿ 1/2 m ನ ಎಷ್ಟು ತುಂಡು?", "ribbon", {"a": 3, "b": 1, "c": 1, "d": 2, "op": "÷"}]
],
i18n:{
 en:{
  "name":"Fractions: Add, Compare & Simplify",
  "fsub":"L = the lowest common denominator (LCM of b and d); simplify by dividing top and bottom by their HCF",
  "idea":"Fractions can only be added or subtracted when the parts are the same size, so first cut both into L equal parts.",
  "p.a":"numerator a","p.b":"denominator b","p.c":"numerator c","p.d":"denominator d","p.op":"add or subtract",
  "ex.pizza":"🍕 Sharing a pizza","ex.recipe":"🎂 Cake recipe","ex.fuel":"⛽ Fuel gauge","ex.timetable":"🏫 School timetable",
  "pizza.a":"friend 1","pizza.b":"friend 2","recipe.a":"cake (cups)","recipe.b":"icing (cups)","fuel.a":"before the trip","fuel.b":"after the trip",
  "timetable.a":"maths","timetable.b":"science",
  "v.L":"common denominator L","v.same":"same-size parts","v.res":"answer","v.dec":"as a decimal","v.cmp":"which is bigger",
  "t1":"Make equal-size parts first: the lowest common denominator of {b} and {d} is {L}, so {f1} = {A}/{L} and {f2} = {C}/{L}.",
  "t2p":"Now add only the numerators: {A} + {C} = {N}. So {f1} + {f2} = {N}/{L} = {s}.",
  "t2m":"Now subtract only the numerators: {A} − {C} = {N}. So {f1} − {f2} = {N}/{L} = {s}.",
  "t3":"With the same denominator, the bigger numerator is the bigger fraction: {A} {cmp} {C}, so {f1} {cmp} {f2}.",
  "t4.pizza":"Ask: what percent of a whole pizza is {s}? ({pc} %)",
  "t4.recipe":"Real life: cooks add parts of a cup all the time; {s} cups is {dec} cups as a decimal.",
  "t4.fuel":"Ask: if a full tank holds 40 L, how many litres is that? ({lit} L)",
  "t4.timetable":"Ask: in a 6-hour school day, how many hours is that? ({h} h)",
  "q1":"On the board: work out {f1} {o} {f2} and give the answer in lowest terms.",
  "s1a":"Lowest common denominator of {b} and {d} = {L}","s1d":"Divide top and bottom by {g}: {s}",
  "q2":"A student walks {f1} km to the bus stop and then {f2} km more to school. How far is that in all?",
  "q3":"Write {f} in lowest terms.","s3a":"The HCF of {n} and {d} is {g}",
  "q4":"Which fraction is bigger: {f1} or {f2}?","s4b":"{x} {c} {y}, so {f1} {c} {f2}","a4":"{f} is bigger",
  "c.lcd":"Common denominator of {b} and {d}: {L}","c.low":"Lowest terms (÷ {g}): {s}","c.neg":"less than zero",
  "ex.track":"🏃 Running track (number line)",
  "ex.field":"🌾 Planting part of a field (multiply)",
  "ex.ribbon":"🎀 Cutting ribbon pieces (divide)",
  "track.a":"first run",
  "track.b":"second run",
  "field.a":"part of the width",
  "field.b":"part of the height",
  "ribbon.a":"ribbon",
  "ribbon.b":"each piece",
  "v.prod":"product",
  "v.quot":"quotient",
  "v.recip":"reciprocal of the divisor",
  "smaller":"smaller than both",
  "notsmaller":"not smaller than both",
  "t1t":"Multiply tops and bottoms: {f1} × {f2} = {pn}/{pd} = {s}.",
  "t2t":"Area model: take {f1} of the width and {f2} of the height; the overlap is {pn}/{pd} of the whole square.",
  "t3t":"Is the product smaller than both fractions? ({sz}) Multiplying by a fraction less than 1 makes a number smaller.",
  "t1d":"{f1} ÷ {f2} asks how many pieces of {f2} fit into {f1}: {f1} × {rc} = {s}.",
  "t2d":"Dividing by a fraction means multiplying by its reciprocal: c/d turns into d/c.",
  "t3d":"Ask: why does dividing by 1/2 double a number? (Two halves fit into every whole.)",
  "t1z":"The divisor {f2} is zero: you cannot divide by zero.",
  "t4.track":"Track: on the number line, jump {f1} and then {f2}; you land at {s} km ({dec} as a decimal).",
  "t4.field":"Field: {s} of the whole field is planted, which is {pc} % of it.",
  "t4.ribbon":"Ribbon: {s} pieces; a whole number of pieces plus a part means some ribbon is left over.",
  "q1t":"On the board: work out {f1} × {f2} and simplify.",
  "s1t":"multiply the numerators and the denominators",
  "q1d":"On the board: how many pieces of {f2} fit into {f1}? Work out {f1} ÷ {f2}.",
  "s1r":"dividing by {f2} = multiplying by {rc}",
  "s1z":"the divisor is 0",
  "a1z":"cannot divide by zero",
  "q5":"Write {f} as a mixed number.",
  "rem":", remainder {r}",
  "s5b":"{w} wholes and {r}/{d} left over",
  "q6":"In a class of {n} students, {f} walk to school. How many is that?",
  "q7":"A {t} m rope is cut into pieces {f} m long. How many whole pieces?",
  "a7":"{n} whole pieces",
  "c.area":"overlap = {pn}/{pd} of the square",
  "c.howmany":"how many {f2} in {f1}?",
  "c.zero":"cannot divide by zero"
 },
 es:{
  "name":"Fracciones: sumar, comparar y simplificar",
  "fsub":"L = mínimo común denominador (m.c.m. de b y d); se simplifica dividiendo arriba y abajo por su m.c.d.",
  "idea":"Solo se pueden sumar o restar fracciones cuando las partes son del mismo tamaño, así que primero se cortan ambas en L partes iguales.",
  "p.a":"numerador a","p.b":"denominador b","p.c":"numerador c","p.d":"denominador d","p.op":"sumar o restar",
  "ex.pizza":"🍕 Compartir una pizza","ex.recipe":"🎂 Receta de pastel","ex.fuel":"⛽ Indicador de combustible","ex.timetable":"🏫 Horario escolar",
  "pizza.a":"amigo 1","pizza.b":"amigo 2","recipe.a":"pastel (tazas)","recipe.b":"glaseado (tazas)","fuel.a":"antes del viaje","fuel.b":"después del viaje",
  "timetable.a":"matemáticas","timetable.b":"ciencias",
  "v.L":"denominador común L","v.same":"partes del mismo tamaño","v.res":"resultado","v.dec":"en decimal","v.cmp":"cuál es mayor",
  "t1":"Primero partes iguales: el mínimo común denominador de {b} y {d} es {L}, así que {f1} = {A}/{L} y {f2} = {C}/{L}.",
  "t2p":"Ahora se suman solo los numeradores: {A} + {C} = {N}. Así {f1} + {f2} = {N}/{L} = {s}.",
  "t2m":"Ahora se restan solo los numeradores: {A} − {C} = {N}. Así {f1} − {f2} = {N}/{L} = {s}.",
  "t3":"Con el mismo denominador, el numerador mayor da la fracción mayor: {A} {cmp} {C}, así que {f1} {cmp} {f2}.",
  "t4.pizza":"Pregunta: ¿qué porcentaje de una pizza entera es {s}? ({pc} %)",
  "t4.recipe":"En la vida real: en la cocina se suman partes de taza todo el tiempo; {s} tazas son {dec} tazas en decimal.",
  "t4.fuel":"Pregunta: si el depósito lleno tiene 40 L, ¿cuántos litros son? ({lit} L)",
  "t4.timetable":"Pregunta: en una jornada escolar de 6 horas, ¿cuántas horas son? ({h} h)",
  "q1":"En la pizarra: calcula {f1} {o} {f2} y da el resultado como fracción irreducible.",
  "s1a":"Mínimo común denominador de {b} y {d} = {L}","s1d":"Se divide arriba y abajo por {g}: {s}",
  "q2":"Una alumna camina {f1} km hasta la parada y luego {f2} km más hasta la escuela. ¿Cuánto camina en total?",
  "q3":"Escribe {f} como fracción irreducible.","s3a":"El m.c.d. de {n} y {d} es {g}",
  "q4":"¿Qué fracción es mayor: {f1} o {f2}?","s4b":"{x} {c} {y}, así que {f1} {c} {f2}","a4":"{f} es mayor",
  "c.lcd":"Denominador común de {b} y {d}: {L}","c.low":"Irreducible (÷ {g}): {s}","c.neg":"menor que cero",
  "ex.track":"🏃 Pista de atletismo (recta numérica)",
  "ex.field":"🌾 Sembrar parte de un campo (multiplicar)",
  "ex.ribbon":"🎀 Cortar trozos de cinta (dividir)",
  "track.a":"primer tramo",
  "track.b":"segundo tramo",
  "field.a":"parte del ancho",
  "field.b":"parte del alto",
  "ribbon.a":"cinta",
  "ribbon.b":"cada trozo",
  "v.prod":"producto",
  "v.quot":"cociente",
  "v.recip":"recíproco del divisor",
  "smaller":"menor que los dos",
  "notsmaller":"no menor que los dos",
  "t1t":"Se multiplican numeradores y denominadores: {f1} × {f2} = {pn}/{pd} = {s}.",
  "t2t":"Modelo de área: toma {f1} del ancho y {f2} del alto; la parte común es {pn}/{pd} del cuadrado entero.",
  "t3t":"¿El producto es menor que las dos fracciones? ({sz}) Multiplicar por una fracción menor que 1 hace el número más pequeño.",
  "t1d":"{f1} ÷ {f2} pregunta cuántos trozos de {f2} caben en {f1}: {f1} × {rc} = {s}.",
  "t2d":"Dividir entre una fracción es multiplicar por su recíproco: c/d se convierte en d/c.",
  "t3d":"Pregunta: ¿por qué dividir entre 1/2 duplica un número? (En cada entero caben dos medios.)",
  "t1z":"El divisor {f2} es cero: no se puede dividir entre cero.",
  "t4.track":"Pista: en la recta numérica salta {f1} y luego {f2}; llegas a {s} km ({dec} en decimal).",
  "t4.field":"Campo: está sembrado {s} del campo entero, es decir, el {pc} %.",
  "t4.ribbon":"Cinta: {s} trozos; un número entero de trozos más una parte significa que sobra cinta.",
  "q1t":"En la pizarra: calcula {f1} × {f2} y simplifica.",
  "s1t":"multiplica los numeradores y los denominadores",
  "q1d":"En la pizarra: ¿cuántos trozos de {f2} caben en {f1}? Calcula {f1} ÷ {f2}.",
  "s1r":"dividir entre {f2} = multiplicar por {rc}",
  "s1z":"el divisor es 0",
  "a1z":"no se puede dividir entre cero",
  "q5":"Escribe {f} como número mixto.",
  "rem":", resto {r}",
  "s5b":"{w} enteros y sobran {r}/{d}",
  "q6":"En una clase de {n} estudiantes, {f} van a pie a la escuela. ¿Cuántos son?",
  "q7":"Una cuerda de {t} m se corta en trozos de {f} m. ¿Cuántos trozos enteros salen?",
  "a7":"{n} trozos enteros",
  "c.area":"parte común = {pn}/{pd} del cuadrado",
  "c.howmany":"¿cuántos {f2} caben en {f1}?",
  "c.zero":"no se divide entre cero"
 },
 hi:{
  "name":"भिन्न: जोड़ना, तुलना और सरल करना",
  "fsub":"L = सबसे छोटा सार्व हर (b और d का ल.स.प.); अंश और हर को उनके म.स.प. से भाग देकर सरल करें",
  "idea":"भिन्नों को तभी जोड़ या घटा सकते हैं जब भाग बराबर आकार के हों, इसलिए पहले दोनों को L बराबर भागों में काटते हैं।",
  "p.a":"अंश a","p.b":"हर b","p.c":"अंश c","p.d":"हर d","p.op":"जोड़ या घटाव",
  "ex.pizza":"🍕 पिज़्ज़ा बाँटना","ex.recipe":"🎂 केक की विधि","ex.fuel":"⛽ ईंधन मीटर","ex.timetable":"🏫 स्कूल की समय-सारणी",
  "pizza.a":"दोस्त 1","pizza.b":"दोस्त 2","recipe.a":"केक (कप)","recipe.b":"आइसिंग (कप)","fuel.a":"यात्रा से पहले","fuel.b":"यात्रा के बाद",
  "timetable.a":"गणित","timetable.b":"विज्ञान",
  "v.L":"सार्व हर L","v.same":"बराबर भाग","v.res":"उत्तर","v.dec":"दशमलव में","v.cmp":"कौन बड़ा",
  "t1":"पहले बराबर भाग बनाइए: {b} और {d} का सबसे छोटा सार्व हर {L} है, इसलिए {f1} = {A}/{L} और {f2} = {C}/{L}।",
  "t2p":"अब केवल अंश जोड़िए: {A} + {C} = {N}। तो {f1} + {f2} = {N}/{L} = {s}।",
  "t2m":"अब केवल अंश घटाइए: {A} − {C} = {N}। तो {f1} − {f2} = {N}/{L} = {s}।",
  "t3":"हर समान हो तो बड़ा अंश बड़ी भिन्न देता है: {A} {cmp} {C}, इसलिए {f1} {cmp} {f2}।",
  "t4.pizza":"पूछिए: {s} पूरे पिज़्ज़ा का कितना प्रतिशत है? ({pc} %)",
  "t4.recipe":"वास्तविक जीवन: रसोई में कप के भाग रोज़ जोड़े जाते हैं; {s} कप दशमलव में {dec} कप है।",
  "t4.fuel":"पूछिए: पूरी टंकी में 40 L आता है, तो यह कितने लीटर है? ({lit} L)",
  "t4.timetable":"पूछिए: 6 घंटे के स्कूल दिन में यह कितने घंटे है? ({h} h)",
  "q1":"बोर्ड पर: {f1} {o} {f2} ज्ञात कीजिए और उत्तर सरलतम रूप में दीजिए।",
  "s1a":"{b} और {d} का सबसे छोटा सार्व हर = {L}","s1d":"अंश और हर को {g} से भाग दीजिए: {s}",
  "q2":"एक छात्रा {f1} km बस स्टॉप तक और फिर {f2} km स्कूल तक चलती है। वह कुल कितना चलती है?",
  "q3":"{f} को सरलतम रूप में लिखिए।","s3a":"{n} और {d} का म.स.प. {g} है",
  "q4":"कौन सी भिन्न बड़ी है: {f1} या {f2}?","s4b":"{x} {c} {y}, इसलिए {f1} {c} {f2}","a4":"{f} बड़ी है",
  "c.lcd":"{b} और {d} का सार्व हर: {L}","c.low":"सरलतम रूप (÷ {g}): {s}","c.neg":"शून्य से कम",
  "ex.track":"🏃 दौड़ का ट्रैक (संख्या रेखा)",
  "ex.field":"🌾 खेत के भाग में बुवाई (गुणा)",
  "ex.ribbon":"🎀 रिबन के टुकड़े काटना (भाग)",
  "track.a":"पहली दौड़",
  "track.b":"दूसरी दौड़",
  "field.a":"चौड़ाई का भाग",
  "field.b":"ऊँचाई का भाग",
  "ribbon.a":"रिबन",
  "ribbon.b":"हर टुकड़ा",
  "v.prod":"गुणनफल",
  "v.quot":"भागफल",
  "v.recip":"भाजक का व्युत्क्रम",
  "smaller":"दोनों से छोटा",
  "notsmaller":"दोनों से छोटा नहीं",
  "t1t":"अंशों को आपस में और हरों को आपस में गुणा कीजिए: {f1} × {f2} = {pn}/{pd} = {s}।",
  "t2t":"क्षेत्रफल मॉडल: चौड़ाई का {f1} और ऊँचाई का {f2} लीजिए; साझा भाग पूरे वर्ग का {pn}/{pd} है।",
  "t3t":"क्या गुणनफल दोनों भिन्नों से छोटा है? ({sz}) 1 से छोटी भिन्न से गुणा करने पर संख्या छोटी हो जाती है।",
  "t1d":"{f1} ÷ {f2} पूछता है कि {f1} में {f2} के कितने टुकड़े आते हैं: {f1} × {rc} = {s}।",
  "t2d":"भिन्न से भाग देना उसके व्युत्क्रम से गुणा करना है: c/d उलटकर d/c बनता है।",
  "t3d":"पूछिए: 1/2 से भाग देने पर संख्या दोगुनी क्यों होती है? (हर पूरे में दो आधे आते हैं।)",
  "t1z":"भाजक {f2} शून्य है: शून्य से भाग नहीं दे सकते।",
  "t4.track":"ट्रैक: संख्या रेखा पर पहले {f1} और फिर {f2} की छलाँग; आप {s} km पर पहुँचते हैं (दशमलव में {dec})।",
  "t4.field":"खेत: पूरे खेत का {s} भाग बोया गया, यानी {pc} %।",
  "t4.ribbon":"रिबन: {s} टुकड़े; पूरे टुकड़ों के साथ एक भाग का अर्थ है कि कुछ रिबन बचता है।",
  "q1t":"बोर्ड पर: {f1} × {f2} निकालकर सरल कीजिए।",
  "s1t":"अंशों का गुणा और हरों का गुणा कीजिए",
  "q1d":"बोर्ड पर: {f1} में {f2} के कितने टुकड़े आते हैं? {f1} ÷ {f2} निकालिए।",
  "s1r":"{f2} से भाग = {rc} से गुणा",
  "s1z":"भाजक 0 है",
  "a1z":"शून्य से भाग नहीं",
  "q5":"{f} को मिश्र भिन्न के रूप में लिखिए।",
  "rem":", शेषफल {r}",
  "s5b":"{w} पूरे और {r}/{d} बचा",
  "q6":"{n} विद्यार्थियों की कक्षा में {f} पैदल स्कूल आते हैं। कितने विद्यार्थी?",
  "q7":"{t} m की रस्सी को {f} m के टुकड़ों में काटा। कितने पूरे टुकड़े बनेंगे?",
  "a7":"{n} पूरे टुकड़े",
  "c.area":"साझा भाग = वर्ग का {pn}/{pd}",
  "c.howmany":"{f1} में कितने {f2}?",
  "c.zero":"शून्य से भाग नहीं"
 },
 te:{
  "name":"భిన్నాలు: కూడిక, పోలిక, సూక్ష్మీకరణ",
  "fsub":"L = కనిష్ఠ సామాన్య హారం (b, d ల క.సా.గు.); లవ హారాలను వాటి గ.సా.భా.తో భాగించి సూక్ష్మీకరించండి",
  "idea":"భాగాలు ఒకే పరిమాణంలో ఉంటేనే భిన్నాలను కూడగలం లేదా తీసివేయగలం, అందుకే ముందు రెండింటినీ L సమాన భాగాలుగా కోస్తాం.",
  "p.a":"లవం a","p.b":"హారం b","p.c":"లవం c","p.d":"హారం d","p.op":"కూడిక లేదా తీసివేత",
  "ex.pizza":"🍕 పిజ్జా పంచుకోవడం","ex.recipe":"🎂 కేక్ తయారీ విధానం","ex.fuel":"⛽ ఇంధన మీటర్","ex.timetable":"🏫 పాఠశాల కాలపట్టిక",
  "pizza.a":"స్నేహితుడు 1","pizza.b":"స్నేహితుడు 2","recipe.a":"కేక్ (కప్పులు)","recipe.b":"ఐసింగ్ (కప్పులు)","fuel.a":"ప్రయాణానికి ముందు","fuel.b":"ప్రయాణం తర్వాత",
  "timetable.a":"గణితం","timetable.b":"సైన్స్",
  "v.L":"సామాన్య హారం L","v.same":"సమాన భాగాలు","v.res":"జవాబు","v.dec":"దశాంశంలో","v.cmp":"ఏది పెద్దది",
  "t1":"ముందు సమాన భాగాలు చేయండి: {b}, {d} ల కనిష్ఠ సామాన్య హారం {L}, కాబట్టి {f1} = {A}/{L}, {f2} = {C}/{L}.",
  "t2p":"ఇప్పుడు లవాలను మాత్రమే కూడండి: {A} + {C} = {N}. కాబట్టి {f1} + {f2} = {N}/{L} = {s}.",
  "t2m":"ఇప్పుడు లవాలను మాత్రమే తీసివేయండి: {A} − {C} = {N}. కాబట్టి {f1} − {f2} = {N}/{L} = {s}.",
  "t3":"హారం ఒకటే అయితే పెద్ద లవం ఉన్న భిన్నమే పెద్దది: {A} {cmp} {C}, కాబట్టి {f1} {cmp} {f2}.",
  "t4.pizza":"అడగండి: {s} మొత్తం పిజ్జాలో ఎంత శాతం? ({pc} %)",
  "t4.recipe":"నిజ జీవితంలో: వంటలో కప్పు భాగాలను ఎప్పుడూ కూడుతాం; {s} కప్పులు దశాంశంలో {dec} కప్పులు.",
  "t4.fuel":"అడగండి: నిండు ట్యాంకులో 40 L పడితే, ఇది ఎన్ని లీటర్లు? ({lit} L)",
  "t4.timetable":"అడగండి: 6 గంటల బడి రోజులో ఇది ఎన్ని గంటలు? ({h} h)",
  "q1":"బోర్డుపై: {f1} {o} {f2} కనుగొని, జవాబును సూక్ష్మ రూపంలో ఇవ్వండి.",
  "s1a":"{b}, {d} ల కనిష్ఠ సామాన్య హారం = {L}","s1d":"లవ హారాలను {g}తో భాగించండి: {s}",
  "q2":"ఒక విద్యార్థిని బస్ స్టాప్ వరకు {f1} km, తర్వాత బడి వరకు మరో {f2} km నడుస్తుంది. మొత్తం ఎంత నడుస్తుంది?",
  "q3":"{f}ను సూక్ష్మ రూపంలో రాయండి.","s3a":"{n}, {d} ల గ.సా.భా. {g}",
  "q4":"ఏ భిన్నం పెద్దది: {f1} లేదా {f2}?","s4b":"{x} {c} {y}, కాబట్టి {f1} {c} {f2}","a4":"{f} పెద్దది",
  "c.lcd":"{b}, {d} ల సామాన్య హారం: {L}","c.low":"సూక్ష్మ రూపం (÷ {g}): {s}","c.neg":"సున్నా కంటే తక్కువ",
  "ex.track":"🏃 పరుగు ట్రాక్ (సంఖ్యా రేఖ)",
  "ex.field":"🌾 పొలంలో కొంత భాగం నాటడం (గుణకారం)",
  "ex.ribbon":"🎀 రిబ్బన్ ముక్కలు కోయడం (భాగహారం)",
  "track.a":"మొదటి పరుగు",
  "track.b":"రెండో పరుగు",
  "field.a":"వెడల్పులో భాగం",
  "field.b":"ఎత్తులో భాగం",
  "ribbon.a":"రిబ్బన్",
  "ribbon.b":"ప్రతి ముక్క",
  "v.prod":"లబ్ధం",
  "v.quot":"భాగఫలం",
  "v.recip":"భాజకం వ్యుత్క్రమం",
  "smaller":"రెండింటి కంటే చిన్నది",
  "notsmaller":"రెండింటి కంటే చిన్నది కాదు",
  "t1t":"లవాలను లవాలతో, హారాలను హారాలతో గుణించండి: {f1} × {f2} = {pn}/{pd} = {s}.",
  "t2t":"వైశాల్య నమూనా: వెడల్పులో {f1}, ఎత్తులో {f2} తీసుకోండి; ఉమ్మడి భాగం మొత్తం చదరంలో {pn}/{pd}.",
  "t3t":"లబ్ధం రెండు భిన్నాల కంటే చిన్నదా? ({sz}) 1 కంటే తక్కువ భిన్నంతో గుణిస్తే సంఖ్య చిన్నదవుతుంది.",
  "t1d":"{f1} ÷ {f2} అంటే {f1} లో {f2} ముక్కలు ఎన్ని: {f1} × {rc} = {s}.",
  "t2d":"భిన్నంతో భాగించడం అంటే దాని వ్యుత్క్రమంతో గుణించడం: c/d తిరగబడి d/c అవుతుంది.",
  "t3d":"అడగండి: 1/2 తో భాగిస్తే సంఖ్య ఎందుకు రెట్టింపవుతుంది? (ప్రతి పూర్ణంలో రెండు సగాలు.)",
  "t1z":"భాజకం {f2} సున్నా: సున్నాతో భాగించలేం.",
  "t4.track":"ట్రాక్: సంఖ్యా రేఖపై {f1} దూకి, తర్వాత {f2}; మీరు {s} km వద్ద ఉంటారు (దశాంశంలో {dec}).",
  "t4.field":"పొలం: మొత్తం పొలంలో {s} భాగం నాటారు, అంటే {pc} %.",
  "t4.ribbon":"రిబ్బన్: {s} ముక్కలు; పూర్ణ ముక్కలతో పాటు ఒక భాగం అంటే కొంత రిబ్బన్ మిగులుతుంది.",
  "q1t":"బోర్డుపై: {f1} × {f2} లెక్కించి సూక్ష్మీకరించండి.",
  "s1t":"లవాలను, హారాలను గుణించండి",
  "q1d":"బోర్డుపై: {f1} లో {f2} ముక్కలు ఎన్ని? {f1} ÷ {f2} లెక్కించండి.",
  "s1r":"{f2} తో భాగహారం = {rc} తో గుణకారం",
  "s1z":"భాజకం 0",
  "a1z":"సున్నాతో భాగించలేం",
  "q5":"{f} ను మిశ్రమ భిన్నంగా రాయండి.",
  "rem":", శేషం {r}",
  "s5b":"{w} పూర్ణాలు, {r}/{d} మిగులు",
  "q6":"{n} మంది విద్యార్థుల తరగతిలో {f} నడిచి బడికి వస్తారు. ఎంత మంది?",
  "q7":"{t} m తాడును {f} m ముక్కలుగా కోశారు. ఎన్ని పూర్తి ముక్కలు?",
  "a7":"{n} పూర్తి ముక్కలు",
  "c.area":"ఉమ్మడి భాగం = చదరంలో {pn}/{pd}",
  "c.howmany":"{f1} లో ఎన్ని {f2}?",
  "c.zero":"సున్నాతో భాగించలేం"
 },
 ta:{
  "name":"பின்னங்கள்: கூட்டல், ஒப்பீடு, சுருக்குதல்",
  "fsub":"L = மீச்சிறு பொதுப் பகுதி (b, d-யின் மீ.சி.ம.); தொகுதியையும் பகுதியையும் அவற்றின் மீ.பெ.கா.-வால் வகுத்துச் சுருக்கவும்",
  "idea":"பாகங்கள் ஒரே அளவில் இருந்தால்தான் பின்னங்களைக் கூட்டவோ கழிக்கவோ முடியும்; எனவே முதலில் இரண்டையும் L சம பாகங்களாக வெட்டுகிறோம்.",
  "p.a":"தொகுதி a","p.b":"பகுதி b","p.c":"தொகுதி c","p.d":"பகுதி d","p.op":"கூட்டல் அல்லது கழித்தல்",
  "ex.pizza":"🍕 பீட்சா பகிர்தல்","ex.recipe":"🎂 கேக் செய்முறை","ex.fuel":"⛽ எரிபொருள் அளவி","ex.timetable":"🏫 பள்ளிக் கால அட்டவணை",
  "pizza.a":"நண்பர் 1","pizza.b":"நண்பர் 2","recipe.a":"கேக் (கப்)","recipe.b":"ஐசிங் (கப்)","fuel.a":"பயணத்திற்கு முன்","fuel.b":"பயணத்திற்குப் பின்",
  "timetable.a":"கணிதம்","timetable.b":"அறிவியல்",
  "v.L":"பொதுப் பகுதி L","v.same":"சம அளவுப் பாகங்கள்","v.res":"விடை","v.dec":"தசமத்தில்","v.cmp":"எது பெரியது",
  "t1":"முதலில் சம பாகங்கள்: {b}, {d}-யின் மீச்சிறு பொதுப் பகுதி {L}, எனவே {f1} = {A}/{L}, {f2} = {C}/{L}.",
  "t2p":"இப்போது தொகுதிகளை மட்டும் கூட்டுக: {A} + {C} = {N}. எனவே {f1} + {f2} = {N}/{L} = {s}.",
  "t2m":"இப்போது தொகுதிகளை மட்டும் கழிக்கவும்: {A} − {C} = {N}. எனவே {f1} − {f2} = {N}/{L} = {s}.",
  "t3":"பகுதி ஒன்றாக இருந்தால் பெரிய தொகுதி உள்ள பின்னமே பெரியது: {A} {cmp} {C}, எனவே {f1} {cmp} {f2}.",
  "t4.pizza":"கேளுங்கள்: {s} என்பது முழு பீட்சாவில் எத்தனை சதவீதம்? ({pc} %)",
  "t4.recipe":"நிஜ வாழ்வில்: சமையலில் கப்பின் பாகங்களை எப்போதும் கூட்டுகிறோம்; {s} கப் என்பது தசமத்தில் {dec} கப்.",
  "t4.fuel":"கேளுங்கள்: முழுத் தொட்டியில் 40 L கொள்ளும் என்றால், இது எத்தனை லிட்டர்? ({lit} L)",
  "t4.timetable":"கேளுங்கள்: 6 மணி நேரப் பள்ளி நாளில் இது எத்தனை மணி நேரம்? ({h} h)",
  "q1":"பலகையில்: {f1} {o} {f2} கண்டுபிடித்து, விடையை எளிய வடிவில் தருக.",
  "s1a":"{b}, {d}-யின் மீச்சிறு பொதுப் பகுதி = {L}","s1d":"தொகுதியையும் பகுதியையும் {g}-ஆல் வகுக்கவும்: {s}",
  "q2":"ஒரு மாணவி பேருந்து நிறுத்தம் வரை {f1} km, பிறகு பள்ளி வரை மேலும் {f2} km நடக்கிறாள். மொத்தம் எவ்வளவு?",
  "q3":"{f}-ஐ எளிய வடிவில் எழுதுக.","s3a":"{n}, {d}-யின் மீ.பெ.கா. {g}",
  "q4":"எந்தப் பின்னம் பெரியது: {f1} அல்லது {f2}?","s4b":"{x} {c} {y}, எனவே {f1} {c} {f2}","a4":"{f} பெரியது",
  "c.lcd":"{b}, {d}-யின் பொதுப் பகுதி: {L}","c.low":"எளிய வடிவம் (÷ {g}): {s}","c.neg":"பூஜ்ஜியத்தை விடக் குறைவு",
  "ex.track":"🏃 ஓடுபாதை (எண்கோடு)",
  "ex.field":"🌾 வயலின் ஒரு பகுதியில் நடவு (பெருக்கல்)",
  "ex.ribbon":"🎀 நாடாத் துண்டுகள் வெட்டுதல் (வகுத்தல்)",
  "track.a":"முதல் ஓட்டம்",
  "track.b":"இரண்டாம் ஓட்டம்",
  "field.a":"அகலத்தின் பகுதி",
  "field.b":"உயரத்தின் பகுதி",
  "ribbon.a":"நாடா",
  "ribbon.b":"ஒவ்வொரு துண்டும்",
  "v.prod":"பெருக்கற்பலன்",
  "v.quot":"ஈவு",
  "v.recip":"வகுத்தியின் தலைகீழி",
  "smaller":"இரண்டையும்விடச் சிறியது",
  "notsmaller":"இரண்டையும்விடச் சிறியதல்ல",
  "t1t":"தொகுதிகளைத் தொகுதிகளாலும் பகுதிகளைப் பகுதிகளாலும் பெருக்குக: {f1} × {f2} = {pn}/{pd} = {s}.",
  "t2t":"பரப்பு மாதிரி: அகலத்தின் {f1}, உயரத்தின் {f2} எடுங்கள்; பொதுப் பகுதி முழுச் சதுரத்தின் {pn}/{pd}.",
  "t3t":"பெருக்கற்பலன் இரு பின்னங்களையும்விடச் சிறியதா? ({sz}) 1-க்குக் குறைவான பின்னத்தால் பெருக்கினால் எண் சிறியதாகும்.",
  "t1d":"{f1} ÷ {f2} என்பது {f1} இல் {f2} துண்டுகள் எத்தனை எனக் கேட்கிறது: {f1} × {rc} = {s}.",
  "t2d":"பின்னத்தால் வகுப்பது அதன் தலைகீழியால் பெருக்குவது: c/d, d/c ஆகிறது.",
  "t3d":"கேளுங்கள்: 1/2 ஆல் வகுத்தால் எண் ஏன் இருமடங்காகிறது? (ஒவ்வொரு முழுமையிலும் இரண்டு பாதிகள்.)",
  "t1z":"வகுத்தி {f2} பூஜ்ஜியம்: பூஜ்ஜியத்தால் வகுக்க முடியாது.",
  "t4.track":"ஓடுபாதை: எண்கோட்டில் {f1} தாவி, பிறகு {f2}; நீங்கள் {s} km இல் இருப்பீர்கள் (தசமத்தில் {dec}).",
  "t4.field":"வயல்: முழு வயலின் {s} பகுதி நடப்பட்டது, அதாவது {pc} %.",
  "t4.ribbon":"நாடா: {s} துண்டுகள்; முழுத் துண்டுகளுடன் ஒரு பகுதி என்றால் சிறிது நாடா மீதமிருக்கும்.",
  "q1t":"பலகையில்: {f1} × {f2} ஐக் கணக்கிட்டுச் சுருக்குக.",
  "s1t":"தொகுதிகளையும் பகுதிகளையும் பெருக்குக",
  "q1d":"பலகையில்: {f1} இல் {f2} துண்டுகள் எத்தனை? {f1} ÷ {f2} ஐக் கணக்கிடுக.",
  "s1r":"{f2} ஆல் வகுத்தல் = {rc} ஆல் பெருக்கல்",
  "s1z":"வகுத்தி 0",
  "a1z":"பூஜ்ஜியத்தால் வகுக்க முடியாது",
  "q5":"{f} ஐக் கலப்புப் பின்னமாக எழுதுக.",
  "rem":", மீதி {r}",
  "s5b":"{w} முழுமைகள், {r}/{d} மீதம்",
  "q6":"{n} மாணவர்கள் உள்ள வகுப்பில் {f} பங்கினர் நடந்து பள்ளிக்கு வருகின்றனர். எத்தனை பேர்?",
  "q7":"{t} m கயிறு {f} m துண்டுகளாக வெட்டப்படுகிறது. எத்தனை முழுத் துண்டுகள்?",
  "a7":"{n} முழுத் துண்டுகள்",
  "c.area":"பொதுப் பகுதி = சதுரத்தின் {pn}/{pd}",
  "c.howmany":"{f1} இல் எத்தனை {f2}?",
  "c.zero":"பூஜ்ஜியத்தால் வகுக்க முடியாது"
 },
 kn:{
  "name":"ಭಿನ್ನರಾಶಿಗಳು: ಸಂಕಲನ, ಹೋಲಿಕೆ, ಸರಳೀಕರಣ",
  "fsub":"L = ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಛೇದ (b ಮತ್ತು d ಯ ಲ.ಸಾ.ಅ.); ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಅವುಗಳ ಮ.ಸಾ.ಅ.ದಿಂದ ಭಾಗಿಸಿ ಸರಳಗೊಳಿಸಿ",
  "idea":"ಭಾಗಗಳು ಒಂದೇ ಗಾತ್ರದಲ್ಲಿದ್ದಾಗ ಮಾತ್ರ ಭಿನ್ನರಾಶಿಗಳನ್ನು ಕೂಡಿಸಬಹುದು ಅಥವಾ ಕಳೆಯಬಹುದು, ಆದ್ದರಿಂದ ಮೊದಲು ಎರಡನ್ನೂ L ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸುತ್ತೇವೆ.",
  "p.a":"ಅಂಶ a","p.b":"ಛೇದ b","p.c":"ಅಂಶ c","p.d":"ಛೇದ d","p.op":"ಕೂಡಿಸು ಅಥವಾ ಕಳೆ",
  "ex.pizza":"🍕 ಪಿಜ್ಜಾ ಹಂಚಿಕೆ","ex.recipe":"🎂 ಕೇಕ್ ಪಾಕವಿಧಾನ","ex.fuel":"⛽ ಇಂಧನ ಮಾಪಕ","ex.timetable":"🏫 ಶಾಲಾ ವೇಳಾಪಟ್ಟಿ",
  "pizza.a":"ಗೆಳೆಯ 1","pizza.b":"ಗೆಳೆಯ 2","recipe.a":"ಕೇಕ್ (ಕಪ್)","recipe.b":"ಐಸಿಂಗ್ (ಕಪ್)","fuel.a":"ಪ್ರಯಾಣದ ಮೊದಲು","fuel.b":"ಪ್ರಯಾಣದ ನಂತರ",
  "timetable.a":"ಗಣಿತ","timetable.b":"ವಿಜ್ಞಾನ",
  "v.L":"ಸಾಮಾನ್ಯ ಛೇದ L","v.same":"ಸಮ ಗಾತ್ರದ ಭಾಗಗಳು","v.res":"ಉತ್ತರ","v.dec":"ದಶಮಾಂಶದಲ್ಲಿ","v.cmp":"ಯಾವುದು ದೊಡ್ಡದು",
  "t1":"ಮೊದಲು ಸಮ ಭಾಗಗಳು: {b} ಮತ್ತು {d} ಯ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಛೇದ {L}, ಆದ್ದರಿಂದ {f1} = {A}/{L} ಮತ್ತು {f2} = {C}/{L}.",
  "t2p":"ಈಗ ಅಂಶಗಳನ್ನು ಮಾತ್ರ ಕೂಡಿಸಿ: {A} + {C} = {N}. ಆದ್ದರಿಂದ {f1} + {f2} = {N}/{L} = {s}.",
  "t2m":"ಈಗ ಅಂಶಗಳನ್ನು ಮಾತ್ರ ಕಳೆಯಿರಿ: {A} − {C} = {N}. ಆದ್ದರಿಂದ {f1} − {f2} = {N}/{L} = {s}.",
  "t3":"ಛೇದ ಒಂದೇ ಆದರೆ ದೊಡ್ಡ ಅಂಶದ ಭಿನ್ನರಾಶಿಯೇ ದೊಡ್ಡದು: {A} {cmp} {C}, ಆದ್ದರಿಂದ {f1} {cmp} {f2}.",
  "t4.pizza":"ಕೇಳಿ: {s} ಇಡೀ ಪಿಜ್ಜಾದ ಶೇಕಡಾ ಎಷ್ಟು? ({pc} %)",
  "t4.recipe":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಅಡುಗೆಯಲ್ಲಿ ಕಪ್‌ನ ಭಾಗಗಳನ್ನು ಸದಾ ಕೂಡಿಸುತ್ತೇವೆ; {s} ಕಪ್ ದಶಮಾಂಶದಲ್ಲಿ {dec} ಕಪ್.",
  "t4.fuel":"ಕೇಳಿ: ತುಂಬಿದ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ 40 L ಹಿಡಿಸಿದರೆ, ಇದು ಎಷ್ಟು ಲೀಟರ್? ({lit} L)",
  "t4.timetable":"ಕೇಳಿ: 6 ಗಂಟೆಯ ಶಾಲಾ ದಿನದಲ್ಲಿ ಇದು ಎಷ್ಟು ಗಂಟೆ? ({h} h)",
  "q1":"ಫಲಕದಲ್ಲಿ: {f1} {o} {f2} ಕಂಡುಹಿಡಿದು ಉತ್ತರವನ್ನು ಸರಳ ರೂಪದಲ್ಲಿ ಕೊಡಿ.",
  "s1a":"{b} ಮತ್ತು {d} ಯ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಛೇದ = {L}","s1d":"ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು {g} ಯಿಂದ ಭಾಗಿಸಿ: {s}",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿನಿ ಬಸ್ ನಿಲ್ದಾಣದವರೆಗೆ {f1} km, ನಂತರ ಶಾಲೆಯವರೆಗೆ ಇನ್ನೂ {f2} km ನಡೆಯುತ್ತಾಳೆ. ಒಟ್ಟು ಎಷ್ಟು?",
  "q3":"{f} ಅನ್ನು ಸರಳ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.","s3a":"{n} ಮತ್ತು {d} ಯ ಮ.ಸಾ.ಅ. {g}",
  "q4":"ಯಾವ ಭಿನ್ನರಾಶಿ ದೊಡ್ಡದು: {f1} ಅಥವಾ {f2}?","s4b":"{x} {c} {y}, ಆದ್ದರಿಂದ {f1} {c} {f2}","a4":"{f} ದೊಡ್ಡದು",
  "c.lcd":"{b} ಮತ್ತು {d} ಯ ಸಾಮಾನ್ಯ ಛೇದ: {L}","c.low":"ಸರಳ ರೂಪ (÷ {g}): {s}","c.neg":"ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ",
  "ex.track":"🏃 ಓಟದ ಪಥ (ಸಂಖ್ಯಾರೇಖೆ)",
  "ex.field":"🌾 ಹೊಲದ ಒಂದು ಭಾಗದಲ್ಲಿ ಬಿತ್ತನೆ (ಗುಣಾಕಾರ)",
  "ex.ribbon":"🎀 ರಿಬ್ಬನ್ ತುಂಡು ಕತ್ತರಿಸುವುದು (ಭಾಗಾಕಾರ)",
  "track.a":"ಮೊದಲ ಓಟ",
  "track.b":"ಎರಡನೇ ಓಟ",
  "field.a":"ಅಗಲದ ಭಾಗ",
  "field.b":"ಎತ್ತರದ ಭಾಗ",
  "ribbon.a":"ರಿಬ್ಬನ್",
  "ribbon.b":"ಪ್ರತಿ ತುಂಡು",
  "v.prod":"ಗುಣಲಬ್ಧ",
  "v.quot":"ಭಾಗಲಬ್ಧ",
  "v.recip":"ಭಾಜಕದ ವ್ಯುತ್ಕ್ರಮ",
  "smaller":"ಎರಡಕ್ಕಿಂತಲೂ ಚಿಕ್ಕದು",
  "notsmaller":"ಎರಡಕ್ಕಿಂತ ಚಿಕ್ಕದಲ್ಲ",
  "t1t":"ಅಂಶಗಳನ್ನು ಅಂಶಗಳಿಂದ, ಛೇದಗಳನ್ನು ಛೇದಗಳಿಂದ ಗುಣಿಸಿ: {f1} × {f2} = {pn}/{pd} = {s}.",
  "t2t":"ವಿಸ್ತೀರ್ಣ ಮಾದರಿ: ಅಗಲದ {f1}, ಎತ್ತರದ {f2} ತೆಗೆದುಕೊಳ್ಳಿ; ಸಾಮಾನ್ಯ ಭಾಗ ಇಡೀ ಚೌಕದ {pn}/{pd}.",
  "t3t":"ಗುಣಲಬ್ಧ ಎರಡೂ ಭಿನ್ನರಾಶಿಗಳಿಗಿಂತ ಚಿಕ್ಕದೇ? ({sz}) 1 ಕ್ಕಿಂತ ಕಡಿಮೆಯ ಭಿನ್ನರಾಶಿಯಿಂದ ಗುಣಿಸಿದರೆ ಸಂಖ್ಯೆ ಚಿಕ್ಕದಾಗುತ್ತದೆ.",
  "t1d":"{f1} ÷ {f2} ಎಂದರೆ {f1} ರಲ್ಲಿ {f2} ತುಂಡುಗಳು ಎಷ್ಟು: {f1} × {rc} = {s}.",
  "t2d":"ಭಿನ್ನರಾಶಿಯಿಂದ ಭಾಗಿಸುವುದು ಅದರ ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸುವುದು: c/d ತಿರುಗಿ d/c ಆಗುತ್ತದೆ.",
  "t3d":"ಕೇಳಿ: 1/2 ರಿಂದ ಭಾಗಿಸಿದರೆ ಸಂಖ್ಯೆ ಏಕೆ ಎರಡರಷ್ಟಾಗುತ್ತದೆ? (ಪ್ರತಿ ಪೂರ್ಣದಲ್ಲಿ ಎರಡು ಅರ್ಧಗಳು.)",
  "t1z":"ಭಾಜಕ {f2} ಸೊನ್ನೆ: ಸೊನ್ನೆಯಿಂದ ಭಾಗಿಸಲಾಗದು.",
  "t4.track":"ಪಥ: ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ {f1} ಹಾರಿ ನಂತರ {f2}; ನೀವು {s} km ನಲ್ಲಿರುತ್ತೀರಿ (ದಶಮಾಂಶದಲ್ಲಿ {dec}).",
  "t4.field":"ಹೊಲ: ಇಡೀ ಹೊಲದ {s} ಭಾಗ ಬಿತ್ತಲಾಗಿದೆ, ಅಂದರೆ {pc} %.",
  "t4.ribbon":"ರಿಬ್ಬನ್: {s} ತುಂಡುಗಳು; ಪೂರ್ಣ ತುಂಡುಗಳ ಜೊತೆಗೆ ಒಂದು ಭಾಗ ಎಂದರೆ ಸ್ವಲ್ಪ ರಿಬ್ಬನ್ ಉಳಿಯುತ್ತದೆ.",
  "q1t":"ಫಲಕದಲ್ಲಿ: {f1} × {f2} ಲೆಕ್ಕಿಸಿ ಸರಳಗೊಳಿಸಿ.",
  "s1t":"ಅಂಶಗಳನ್ನು ಮತ್ತು ಛೇದಗಳನ್ನು ಗುಣಿಸಿ",
  "q1d":"ಫಲಕದಲ್ಲಿ: {f1} ರಲ್ಲಿ {f2} ತುಂಡುಗಳು ಎಷ್ಟು? {f1} ÷ {f2} ಲೆಕ್ಕಿಸಿ.",
  "s1r":"{f2} ಇಂದ ಭಾಗಾಕಾರ = {rc} ಇಂದ ಗುಣಾಕಾರ",
  "s1z":"ಭಾಜಕ 0",
  "a1z":"ಸೊನ್ನೆಯಿಂದ ಭಾಗಿಸಲಾಗದು",
  "q5":"{f} ಅನ್ನು ಮಿಶ್ರ ಭಿನ್ನರಾಶಿಯಾಗಿ ಬರೆಯಿರಿ.",
  "rem":", ಶೇಷ {r}",
  "s5b":"{w} ಪೂರ್ಣಗಳು, {r}/{d} ಉಳಿಕೆ",
  "q6":"{n} ವಿದ್ಯಾರ್ಥಿಗಳ ತರಗತಿಯಲ್ಲಿ {f} ಭಾಗ ನಡೆದು ಶಾಲೆಗೆ ಬರುತ್ತಾರೆ. ಎಷ್ಟು ಜನ?",
  "q7":"{t} m ಹಗ್ಗವನ್ನು {f} m ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ. ಎಷ್ಟು ಪೂರ್ಣ ತುಂಡುಗಳು?",
  "a7":"{n} ಪೂರ್ಣ ತುಂಡುಗಳು",
  "c.area":"ಸಾಮಾನ್ಯ ಭಾಗ = ಚೌಕದ {pn}/{pd}",
  "c.howmany":"{f1} ರಲ್ಲಿ ಎಷ್ಟು {f2}?",
  "c.zero":"ಸೊನ್ನೆಯಿಂದ ಭಾಗಿಸಲಾಗದು"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; frw = route boost; minus/plus = add or subtract (read by parse)
kw:{
  en:{law:["fraction","numerator","denominator","lowest terms","simplest form","common denominator","equivalent fraction","mixed number"],
    ex:{pizza:["pizza","slice"],recipe:["recipe","cup","cake","icing"],fuel:["fuel gauge","fuel tank","gauge","full tank"],timetable:["timetable","time table","school day"],track:["running track", "number line", "on a number line"],field:["field", "area model", "of a field", "multiply fractions"],ribbon:["ribbon", "how many pieces", "divide fractions", "reciprocal"]},
    param:{a:["numerator"],b:["denominator"]},
    frw:["lowest terms","simplest form","common denominator","multiply fractions","divide fractions","mixed number","improper fraction","number line"],
    minus:["minus","take away","subtract","difference","used","left","less"],plus:["add","plus","together","in all","sum"],times:["multiply", "times", "of a", "area model"],divide:["divide", "how many pieces", "how many", "reciprocal"]},
  es:{law:["fracción","fracciones","numerador","denominador","irreducible","denominador común"],
    ex:{pizza:["pizza","porción"],recipe:["receta","taza","pastel","glaseado"],fuel:["combustible","depósito","indicador"],timetable:["horario","jornada escolar"],track:["pista", "recta numérica"],field:["campo", "modelo de área", "multiplicar fracciones"],ribbon:["cinta", "cuántos trozos", "dividir fracciones", "recíproco"]},
    param:{a:["numerador"],b:["denominador"]},
    frw:["fracción","fracciones","numerador","denominador","fracción mixta","número mixto"],
    minus:["menos","restar","resta","quedan","gast"],plus:["sumar","suma","más","en total","juntos"],times:["multiplicar", "por", "modelo de área"],divide:["dividir", "cuántos", "recíproco"]},
  hi:{law:["भिन्न","अंश","सरलतम","सार्व हर"],
    ex:{pizza:["पिज़्ज़ा","पिज्जा","टुकड़"],recipe:["केक","विधि","कप","आइसिंग"],fuel:["ईंधन","टंकी","पेट्रोल मीटर"],timetable:["समय-सारणी","समय सारणी","टाइम टेबल"],track:["दौड़ का ट्रैक", "संख्या रेखा"],field:["खेत", "क्षेत्रफल मॉडल", "भिन्नों का गुणा"],ribbon:["रिबन", "कितने टुकड़े", "भिन्नों का भाग", "व्युत्क्रम"]},
    param:{a:["अंश"]},
    frw:["भिन्न","मिश्र भिन्न"],
    minus:["घटा","बचा","खर्च"],plus:["जोड़","कुल","मिलाकर"],times:["गुणा"],divide:["भाग", "कितने टुकड़े", "व्युत्क्रम"]},
  te:{law:["భిన్న","లవం","హారం","సూక్ష్మ రూప"],
    ex:{pizza:["పిజ్జా","ముక్క"],recipe:["కేక్","తయారీ","కప్పు","ఐసింగ్"],fuel:["ఇంధన","ట్యాంకు","పెట్రోల్ మీటర్"],timetable:["టైమ్‌టేబుల్","కాలపట్టిక","టైం టేబుల్"],track:["పరుగు ట్రాక్", "సంఖ్యా రేఖ"],field:["పొలం", "వైశాల్య నమూనా", "భిన్నాల గుణకారం"],ribbon:["రిబ్బన్", "ఎన్ని ముక్కలు", "భిన్నాల భాగహారం", "వ్యుత్క్రమ"]},
    param:{a:["లవం"],b:["హారం"]},
    frw:["భిన్న","మిశ్రమ భిన్న"],
    minus:["తీసివే","మిగిలి","ఖర్చు"],plus:["కూడ","మొత్తం","కలిపి"],times:["గుణించ", "గుణకార"],divide:["భాగించ", "ఎన్ని ముక్కలు", "వ్యుత్క్రమ"]},
  ta:{law:["பின்ன","தொகுதி","எளிய வடிவ"],
    ex:{pizza:["பீட்சா","துண்டு"],recipe:["கேக்","செய்முறை","கப்","ஐசிங்"],fuel:["எரிபொருள்","தொட்டி","அளவி"],timetable:["கால அட்டவணை","அட்டவணை"],track:["ஓடுபாதை", "எண்கோடு"],field:["வயல்", "பரப்பு மாதிரி", "பின்னங்களைப் பெருக்க"],ribbon:["நாடா", "எத்தனை துண்டு", "பின்னங்களை வகு", "தலைகீழி"]},
    param:{a:["தொகுதி"]},
    frw:["பின்ன","கலப்புப் பின்ன"],
    minus:["கழி","மீதி","செலவ","பயன்படுத்"],plus:["கூட்டு","மொத்த","சேர்த்து"],times:["பெருக்க"],divide:["வகு", "எத்தனை துண்டு", "தலைகீழி"]},
  kn:{law:["ಭಿನ್ನರಾಶಿ","ಅಂಶ","ಛೇದ","ಸರಳ ರೂಪ"],
    ex:{pizza:["ಪಿಜ್ಜಾ","ತುಂಡು"],recipe:["ಕೇಕ್","ಪಾಕವಿಧಾನ","ಕಪ್","ಐಸಿಂಗ್"],fuel:["ಇಂಧನ","ಟ್ಯಾಂಕ್","ಮಾಪಕ"],timetable:["ವೇಳಾಪಟ್ಟಿ"],track:["ಓಟದ ಪಥ", "ಸಂಖ್ಯಾರೇಖೆ"],field:["ಹೊಲ", "ವಿಸ್ತೀರ್ಣ ಮಾದರಿ", "ಭಿನ್ನರಾಶಿಗಳ ಗುಣಾಕಾರ"],ribbon:["ರಿಬ್ಬನ್", "ಎಷ್ಟು ತುಂಡು", "ಭಿನ್ನರಾಶಿಗಳ ಭಾಗಾಕಾರ", "ವ್ಯುತ್ಕ್ರಮ"]},
    param:{a:["ಅಂಶ"],b:["ಛೇದ"]},
    frw:["ಭಿನ್ನರಾಶಿ","ಮಿಶ್ರ ಭಿನ್ನರಾಶಿ"],
    minus:["ಕಳೆ","ಉಳಿದ","ಬಳಸ","ಖರ್ಚ"],plus:["ಕೂಡಿಸ","ಒಟ್ಟು","ಸೇರಿಸ"],times:["ಗುಣಿಸ", "ಗುಣಾಕಾರ"],divide:["ಭಾಗಿಸ", "ಎಷ್ಟು ತುಂಡು", "ವ್ಯುತ್ಕ್ರಮ"]}
}
});
})(window.TB);
