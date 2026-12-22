// Probability — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='prob', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// fixed pseudo-random numbers for the 100 simulated tries (no Math.random: the same board always shows the same tally)
const U=i=>{ const s=Math.sin(i*12.9898+4.1414)*43758.5453; return s-Math.floor(s); };
const gcd=(a,b)=>b?gcd(b,a%b):a, frac=(a,b)=>{ const g=gcd(a,b)||1; return (a/g)+'/'+(b/g); };
// one event (and k repeats) or two events A, B with the addition rule (choice param; anything unknown → one event)
const EV=['P(E), Pᵏ','P(A ∪ B)'], evi=v=>Math.max(0,EV.indexOf(v));
const VW=['○','⊞','🌳'], vwi=v=>Math.max(0,VW.indexOf(v));   // outcomes picture, table of outcomes for two stages, tree diagram
TB.topic({
id:ID, subj:'math', ord:4, short:"P = f ÷ n",
hint:[],
route:[{re:'\\bp\\s*\\(\\s*a\\s*(∪|∩)\\s*b\\s*\\)',s:30},{re:'tree diagram|probability tree|table of outcomes|thumbtack|drawing pin|diagrama de árbol|tabla de resultados|chincheta|वृक्ष आरेख|परिणाम सारणी|ड्राइंग पिन|వృక్ష చిత్ర|ఫలితాల పట్టిక|డ్రాయింగ్ పిన్|மர வரைபட|விளைவுகள் அட்டவணை|வரைபட ஊசி|ವೃಕ್ಷ ನಕ್ಷೆ|ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ|ಡ್ರಾಯಿಂಗ್ ಪಿನ್',s:16}],   // P(A ∪ B) / P(A ∩ B) is probability, not Sets & Venn counts n(A ∪ B)
formula:'P(E) = f ÷ n',
params:{ f:{l:'p.f',u:'',min:0,max:100,step:1}, n:{l:'p.n',u:'',min:1,max:100,step:1}, k:{l:'p.k',u:'',min:1,max:6,step:1}, ev:{l:'p.ev',choice:EV},
         g:{l:'p.g',u:'',min:0,max:100,step:1}, o:{l:'p.o',u:'',min:0,max:100,step:1}, vw:{l:'p.vw',choice:VW} },
examples:[
  {id:'dice',set:{f:1,n:6,k:2,ev:EV[0],g:2,o:1,vw:VW[0]}},
  {id:'coin',set:{f:1,n:2,k:3,ev:EV[0],g:1,o:0,vw:VW[0]}},
  {id:'bag',set:{f:3,n:10,k:1,ev:EV[0],g:4,o:1,vw:VW[0]}},
  {id:'rain',set:{f:70,n:100,k:2,ev:EV[0],g:40,o:30,vw:VW[0]}},
  {id:'tack',set:{f:62,n:100,k:1,ev:EV[0],g:0,o:0,vw:VW[0]}}
],
calc(p){ const n=Math.max(1,Math.round(p.n)), f=clamp(Math.round(p.f),0,n), k=Math.max(1,Math.round(p.k)), P=f/n, ev=evi(p.ev);
  // B = g outcomes overlapping A in o of them (the overlap is at least f + g − n and at most min(f, g))
  const g=clamp(Math.round(+p.g||0),0,n), o=clamp(Math.round(+p.o||0),Math.max(0,f+g-n),Math.min(f,g)), b0=f-o, u=f+g-o, Pu=u/n, inB=x=>x>=b0&&x<b0+g;
  const Pk=ev?Pu:Math.pow(P,k);
  const sim=[]; let s=0; for(let i=0;i<100;i++){ let ok=true; if(ev){ const x=Math.floor(U(i*7+1)*n); ok=x<f||inB(x); } else for(let j=0;j<k;j++) if(Math.floor(U(i*7+j*131+1)*n)>=f) ok=false; sim.push(ok); if(ok) s++; }
  return {n,f,k,P,Q:1-P,Pk,e:100*Pk,sim,s,ev,g,o,b0,u,Pu,inB,me:o===0,exh:u===n,vw:vwi(p.vw)}; },
vals(p,r,ex){ const o=[[exT(this,ex,'lf')+' f',fmt(r.f)],[exT(this,ex,'ln')+' n',fmt(r.n)],[tx('v.P')+' = f ÷ n',frac(r.f,r.n)+' ≈ '+fmt(r.P,3)],[tx('v.pc'),fmt(r.P*100,1)+' %'],[tx('v.not'),fmt(r.Q,3)]];
  if(r.ev) o.push(['P(B) = g ÷ n',frac(r.g,r.n)],['P(A ∩ B) = o ÷ n',frac(r.o,r.n)],['P(A ∪ B)',frac(r.u,r.n)+' ≈ '+fmt(r.Pu,3)],[tx('v.kind'),tx(r.me&&r.exh?'k.mx':r.me?'k.me':r.exh?'k.ex':'k.no')],[tx('v.exp'),fmt(r.e,1)],[tx('v.sim'),String(r.s)]);
  else o.push([exT(this,ex,'lk')+' k',fmt(r.k)],[tx('v.Pk',{k:r.k})+' = P^k',fmt(r.Pk,4)],[tx('v.exp'),fmt(r.e,1)],[tx('v.sim'),String(r.s)]); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=r.f, n=r.n, k=r.k, id=ex.id, fr=frac(f,n), P3=fmt(r.P,3), S=(q,v)=>tx('sw.'+q,v), pl=(x,a)=>S(a+(x===1?'1':'N'),{x});
  const ap=(v,d)=>Math.abs(v-+fmt(v,d))<1e-12?'=':'≈';
  if(r.ev){ const v={n,f,g:r.g,o:r.o,res:r.u===n?'<b>1</b>':r.u===0?'<b>0</b>':frac(r.u,n)+' '+ap(r.Pu,3)+' <b>'+fmt(r.Pu,3)+'</b>'};
    out.push(S(r.o===1?'ev1':'evN',v));
    out.push(S('evIdea'));
    out.push(S('evCalc',v));
    out.push(r.me&&r.exh?S('meExh'):r.me?S('me'):r.exh?S('exh'):S('share',v));
    out.push(S('evTry')); return out; }
  const v={n,f,k,fr,P3,ap:ap(r.P,3),pc:fmt(r.P*100,1),Q:fmt(r.Q,3),nF:pl(n,'face'),nS:pl(n,'side'),nB:pl(n,'ball'),kT:pl(k,'time'),kD:pl(k,'day')};
  const ids=['dice','coin','bag','rain','tack'];
  out.push(id==='dice'?S(f===1?'dice1':'diceN',v):id==='bag'?S('bag',v)+' '+(k===1?S('draw1'):S('drawK',v)):S(ids.includes(id)?id:'coin',v));
  out.push(id==='tack'||id==='rain'?S('ideaData'):S('idea'));
  out.push(f===0?S('p0',v):f===n?S('p1',v):S('pP',v));
  if(k>1){ const mult=k>2?S('mult3',{fr,k}):fr+' × '+fr;
    out.push(Math.pow(n,k)<1e7?S('row',{k,mult,exact:frac(Math.pow(f,k),Math.pow(n,k))+' '+ap(r.Pk,4)+' ',Pk:fmt(r.Pk,4)}):S('rowA',{k,mult,Pk:fmt(r.Pk,4)})); }
  if(r.vw===1) out.push(S('table',{N:n*n,ff:f*f,pp:fmt(r.P*r.P,4)}));
  else if(r.vw===2) out.push(S('tree',{pp:fmt(r.P*r.P,4)}));
  out.push(S('expect',{e:fmt(r.e,1),s:r.s}));
  out.push(S('try')); return out; },
talk(p,r,ex){ const T0=this.talk0(p,r,ex); if(!r.vw) return T0; return T0.concat([tx(r.vw===1?'t7.t':'t7.r',{N:r.n*r.n,fv:r.f*r.f,pp:fmt(r.P*r.P,4),pq:fmt(r.P*r.Q,4),qq:fmt(r.Q*r.Q,4)})]); },
talk0(p,r,ex){ const ss=tx(r.f===0?'t5i':r.f===r.n?'t5s':'t5',{n:r.n,f:r.f,nf:r.n-r.f});
  if(r.ev){ const o={f:r.f,g:r.g,o:r.o,n:r.n,pa:frac(r.f,r.n),pb:frac(r.g,r.n),pab:frac(r.o,r.n),p:frac(r.u,r.n),pp:fmt(r.Pu,3)};
    return [tx('tO1',o),tx('tO2',o),tx(r.me&&r.exh?'tOmx':r.me?'tOme':r.exh?'tOex':'tOno',o),tx('t4',{Pk:fmt(r.Pk,4),e:fmt(r.e,1),s:r.s}),tx('t6')]; }
  return [tx('t1',{f:r.f,n:r.n,P:fmt(r.P,3),pc:fmt(r.P*100,1)}),
  r.k>1?tx('t2',{k:r.k,P:fmt(r.P,3),Pk:fmt(r.Pk,4)}):tx('t2.one',{q:fmt(r.Q,3)}),tx('t3.'+ex.id),tx('t4',{Pk:fmt(r.Pk,4),e:fmt(r.e,1),s:r.s}),ss,tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  if(r.vw){ this.vdraw(c,W,H,r,t,ex); return; }
  const n=r.n, f=r.f, ph=(t%10)/10, done=clamp(Math.floor(ph/0.75*100),0,100), cur=Math.min(done,99), step=Math.floor(t*2.5)%r.k;
  const pick0=Math.floor(U(cur*7+step*131+1)*n); // outcome of the try being shown
  const cols=n<=2?2:Math.ceil(Math.sqrt(n)), rows=Math.ceil(n/cols), gx=40, gy=95, gw=440, gh=370, cs=Math.min(gw/cols,gh/rows,150), x0=gx+(gw-cols*cs)/2, y0=gy+(gh-rows*cs)/2;
  const pos=i=>{ const j=ex.id==='dice'?n-1-i:i; return [x0+(j%cols+0.5)*cs,y0+(Math.floor(j/cols)+0.5)*cs]; }; // outcome i → cell (dice: the high faces are the favourable ones)
  c.save();
  if(ex.id==='bag'){ c.fillStyle='#9c6b3c'; rr(c,x0-16,y0-16,cols*cs+32,rows*cs+32,28); c.fill(); c.fillStyle='#7a5230'; c.fillRect(x0+cols*cs/2-26,y0-34,52,22); }
  for(let i=0;i<n;i++){ const [cx,cy]=pos(i), fav=i<f, s=cs*0.42;
    if(ex.id==='dice'){ c.fillStyle=fav?'#c8f5dc':'#ffffff'; rr(c,cx-s,cy-s,2*s,2*s,s*0.25); c.fill(); c.fillStyle='#222'; c.font=`800 ${Math.max(9,s*0.9)|0}px ${CF}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n-i),cx,cy); }
    else if(ex.id==='coin'){ c.fillStyle=fav?'#f2c14e':'#c9ced6'; c.beginPath(); c.arc(cx,cy,s,0,7); c.fill(); c.strokeStyle='#8a6d1f'; c.lineWidth=2; c.stroke();
      if(s>=22){ c.fillStyle='#3b2f0b'; c.font=`800 ${Math.min(22,s*0.5)|0}px ${CF}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fav?tx('c.h'):tx('c.t'),cx,cy,s*1.7); } }
    else if(ex.id==='tack'){ c.strokeStyle='#90a4ae'; c.lineWidth=Math.max(1,s*0.12); c.fillStyle=fav?'#e53935':'#fb8c00'; if(fav){ c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx,cy-s*0.9); c.stroke(); c.beginPath(); c.arc(cx,cy+s*0.2,s*0.45,0,7); c.fill(); } else { c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+s*0.8,cy+s*0.4); c.stroke(); c.beginPath(); c.ellipse(cx,cy,s*0.45,s*0.2,0.4,0,7); c.fill(); } }
    else if(ex.id==='bag'){ c.fillStyle=fav?'#e53935':'#1e88e5'; c.beginPath(); c.arc(cx,cy,s,0,7); c.fill(); c.fillStyle='rgba(255,255,255,0.45)'; c.beginPath(); c.arc(cx-s*0.3,cy-s*0.3,s*0.3,0,7); c.fill(); }
    else { c.fillStyle=fav?'#5c7899':'#f6c945'; if(fav){ c.beginPath(); c.arc(cx-s*0.3,cy,s*0.45,0,7); c.arc(cx+s*0.3,cy-s*0.1,s*0.55,0,7); c.fill(); c.strokeStyle='#64b5f6'; c.lineWidth=Math.max(1,s*0.08); c.beginPath(); for(let d=-1;d<=1;d++){ c.moveTo(cx+d*s*0.35,cy+s*0.45); c.lineTo(cx+d*s*0.35-s*0.15,cy+s*0.85); } c.stroke(); }
      else { c.beginPath(); c.arc(cx,cy,s*0.5,0,7); c.fill(); } }
    if(fav&&ex.id!=='bag'){ c.strokeStyle=THEME.good; c.lineWidth=3; c.strokeRect(cx-cs/2+2,cy-cs/2+2,cs-4,cs-4); }
    if(r.ev&&r.inB(i)){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([5,4]); c.strokeRect(cx-cs/2+7,cy-cs/2+7,cs-14,cs-14); c.setLineDash([]); } }
  if(done<100||r.k>1){ const [cx,cy]=pos(pick0); c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,cs*0.52,0,7); c.stroke(); }
  label(c,r.ev?tx('c.or',{f,g:r.g,o:r.o}):tx('c.fav',{f,n}),gx+gw/2,42,THEME.good,18);
  if(r.k>1&&!r.ev) label(c,tx('c.rep',{k:r.k}),gx+gw/2,Math.min(y0+rows*cs+28,515),THEME.gold,17);
  // tally of 100 simulated tries
  const tx0=575, ty0=215, sp=30; let s=0;
  for(let i=0;i<100;i++){ const ok=r.sim[i]; if(i<done&&ok) s++; c.fillStyle=i<done?(ok?THEME.good:THEME.muted):THEME.grid; c.globalAlpha=i<done&&!ok?0.45:1;
    c.beginPath(); c.arc(tx0+(i%10)*sp,ty0+Math.floor(i/10)*sp,ok&&i<done?11:8,0,7); c.fill(); }
  c.globalAlpha=1;
  label(c,tx('c.sim',{s,d:done}),tx0+4.5*sp,ty0-30,THEME.good,17);
  readout(c,r.ev?[`P(A ∪ B) = (${f} + ${r.g} − ${r.o}) ÷ ${n}`,`= ${frac(r.u,n)} ≈ ${fmt(r.Pu,3)}`,tx('c.exp',{e:fmt(r.e,1)})]:[`P = ${frac(f,n)} ≈ ${fmt(r.P,3)}`,r.k>1?`P^${r.k} = ${fmt(r.Pk,4)}`:`1 − P = ${fmt(r.Q,3)}`,tx('c.exp',{e:fmt(r.e,1)})],W-330,24);
  c.restore();
},
vdraw(c,W,H,r,t,ex){ const ph=t>=999?1:(t%8)/8, P=r.P, Q=r.Q;
  c.save(); label(c,tx(r.vw===1?'c.vt':'c.vr'),30,30,THEME.gold,16,'left'); label(c,exName(this,ex),30,62,THEME.ink,15,'left');
  if(r.vw===1){ // table of outcomes: first stage across, second stage down (area model when there are many outcomes)
    const x0=90, y0=110, S=380;
    if(r.n<=8){ const cs=S/r.n, kk=t>=999?r.n*r.n:Math.floor(clamp(ph*1.4,0,1)*r.n*r.n);
      for(let i=0;i<r.n;i++) for(let j=0;j<r.n;j++){ if(i*r.n+j>=kk) continue; const both=i<r.f&&j<r.f, one=i<r.f||j<r.f; c.fillStyle=both?THEME.good:one?'rgba(255,201,77,0.35)':'rgba(150,160,200,0.2)'; c.fillRect(x0+j*cs+1,y0+i*cs+1,cs-2,cs-2);
        if(ex.id==='dice'&&r.n===6){ c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(`${6-i}, ${6-j}`,x0+j*cs+cs/2,y0+i*cs+cs/2); } }
      label(c,r.f+' × '+r.f+' = '+r.f*r.f+' / '+r.n*r.n,x0+S/2,y0+S+24,THEME.good,16); }
    else { const a=S*P, kk=clamp(ph*1.4,0,1);
      [[0,0,a,a,THEME.good],[a,0,S-a,a,'rgba(255,201,77,0.45)'],[0,a,a,S-a,'rgba(255,201,77,0.45)'],[a,a,S-a,S-a,'rgba(150,160,200,0.3)']].forEach(([x,y,w,h,col])=>{ c.fillStyle=col; c.fillRect(x0+x,y0+y,w*kk,h); });
      c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,y0,S,S); label(c,'P × P = '+fmt(P*P,4),x0+S/2,y0+S+24,THEME.good,16); }
    label(c,tx('c.first'),x0+190,y0-16,THEME.muted,13); label(c,tx('c.second'),x0-50,y0+S/2,THEME.muted,13); }
  else { // tree diagram, two stages
    const xA=90, xB=360, xC=620, ym=300, d1=110, d2=55, kk=clamp(ph*1.6,0,1);
    const br=(x1,y1,x2,y2,txt,col,on)=>{ c.strokeStyle=on?col:THEME.muted; c.lineWidth=on?4:2; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*kk,y1+(y2-y1)*kk); c.stroke(); if(kk>=1) label(c,txt,(x1+x2)/2,(y1+y2)/2-14,col,13); };
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(xA,ym,7,0,7); c.fill();
    [[ -1,P,'c.fv'],[1,Q,'c.nf']].forEach(([s1,p1,k1])=>{ const y1=ym+s1*d1; br(xA,ym,xB,y1,'P = '+fmt(p1,3),s1<0?THEME.good:THEME.force,s1<0); label(c,tx(k1),xB+10,y1-26,THEME.ink,13,'left');
      [[-1,P,'c.fv'],[1,Q,'c.nf']].forEach(([s2,p2,k2])=>{ const y2=y1+s2*d2; br(xB,y1,xC,y2,fmt(p2,3),s2<0?THEME.good:THEME.force,s1<0&&s2<0);
        if(kk>=1) label(c,tx(k1)+' · '+tx(k2)+' = '+fmt(p1*p2,4),xC+10,y2,s1<0&&s2<0?THEME.good:THEME.ink,13,'left'); }); });
    label(c,tx('c.sum1',{s:fmt(P*P+2*P*Q+Q*Q,3)}),xC+10,ym+d1+d2+44,THEME.muted,13,'left'); }
  readout(c,['P = '+fmt(P,3),'P × P = '+fmt(P*P,4),tx('c.both')+' '+fmt(P*P*100,1)+' %'],W-300,16);
  c.restore(); },
problems(p,r,ex){
  const cur=r.ev?{from:true,q:tx('q1or',{n:r.n,f:r.f,g:r.g,o:r.o}),steps:['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',`= ${frac(r.f,r.n)} + ${frac(r.g,r.n)} − ${frac(r.o,r.n)} = ${r.u}/${r.n}`],ans:`${frac(r.u,r.n)} ≈ ${fmt(r.Pu,3)}`}
   :r.k>1?{from:true,q:tx('q1',{f:r.f,n:r.n,k:r.k}),steps:[`P = ${r.f} ÷ ${r.n} = ${frac(r.f,r.n)} ≈ ${fmt(r.P,3)}`,`P^${r.k} = (${frac(r.f,r.n)})^${r.k} ≈ ${fmt(r.Pk,4)}`],ans:`P ≈ ${fmt(r.P,3)}; P^${r.k} ≈ ${fmt(r.Pk,4)}`}
    :{from:true,q:tx('q1.one',{f:r.f,n:r.n}),steps:[`P = ${r.f} ÷ ${r.n} = ${frac(r.f,r.n)} ≈ ${fmt(r.P,3)}`,`1 − P = ${frac(r.n-r.f,r.n)} ≈ ${fmt(r.Q,3)}`],ans:`P ≈ ${fmt(r.P,3)}; 1 − P ≈ ${fmt(r.Q,3)}`};
  const s=pick([5,6,7,8,9]), pr=[]; for(let a=1;a<=6;a++){ const b=s-a; if(b>=1&&b<=6) pr.push(`(${a}, ${b})`); }
  const q2={q:tx('q2',{s}),steps:[tx('s2a'),tx('s2b',{s,list:pr.join(' '),w:pr.length})],ans:`${pr.length}/36 = ${frac(pr.length,36)} ≈ ${fmt(pr.length/36,3)}`};
  const rd=pick([2,3,4,5]), g=pick([3,4,5]), b=pick([1,2,3]), T=rd+g+b;
  let q3={q:tx('q3',{r:rd,g,b}),steps:[tx('s3a',{r:rd,g,b,T}),tx('s3b',{r:rd,T,nr:T-rd})],ans:`${frac(T-rd,T)} ≈ ${fmt((T-rd)/T,3)}`};
  const pc=pick([20,30,40,60]), q=1-pc/100, qq=q*q;
  let q4={q:tx('q4',{p:pc}),steps:[tx('s4a',{p:pc,q:fmt(q,2)}),tx('s4b',{q:fmt(q,2),qq:fmt(qq,4)})],ans:tx('a4',{qq:fmt(qq,4),pc:fmt(qq*100,1)})};
  if(r.ev){ // a card from a pack of 52: A or B
    const [ca,a5,b5,o5]=pick([['c1',13,4,1],['c2',26,4,2],['c3',13,12,3],['c4',4,4,0],['c5',26,12,6]]);
    q3={q:tx('q5',{a:tx(ca+'a'),b:tx(ca+'b')}),steps:[`P(A) = ${a5}/52,  P(B) = ${b5}/52,  P(A ∩ B) = ${o5}/52`,`P(A ∪ B) = (${a5} + ${b5} − ${o5}) ÷ 52 = ${a5+b5-o5}/52`],ans:`${frac(a5+b5-o5,52)} ≈ ${fmt((a5+b5-o5)/52,3)}`}; }
  const ty=pick([0,1,2,3]);
  if(ty===1){ const k6=pick([2,3]), H=tx('c.h'), T=tx('c.t'), S=[]; for(let i=0;i<1<<k6;i++){ const o=[]; for(let j=k6-1;j>=0;j--) o.push(i>>j&1?T:H); S.push('('+o.join(', ')+')'); }
    q4={q:tx('q6',{k:k6}),steps:[tx('s6a',{N:1<<k6})+' '+S.join(' '),tx('s6b',{t:S[S.length-1],N:1<<k6})],ans:`1 − 1/${1<<k6} = ${(1<<k6)-1}/${1<<k6}`}; }
  else if(ty===2){ const c7=pick([2,3,4,5]), C=[]; for(let i=1;i<=c7;i++) C.push(i);
    q4={q:tx('q7',{c:C.join(', ')}),steps:[tx('s7a'),tx('s7b',{ac:C.filter(x=>x%2===0).join(', '),bc:C.filter(x=>x%2).join(', ')})],ans:tx('a7')}; }
  else if(ty===3){ const [a8,b8]=pick([[0.5,0.3],[0.2,0.45],[0.35,0.4],[0.6,0.25],[0.15,0.5]]);
    q4={q:tx('q8',{a:a8,b:b8}),steps:[`P(A ∪ B) = P(A) + P(B) = ${a8} + ${b8} = ${fmt(a8+b8,2)}`,`P(A′) = 1 − ${a8} = ${fmt(1-a8,2)},  ${tx('s8')} = 1 − ${fmt(a8+b8,2)} = ${fmt(1-a8-b8,2)}`],ans:`${fmt(a8+b8,2)}; ${fmt(1-a8,2)}; ${fmt(1-a8-b8,2)}`}; }
  const a9=pick([0.1,0.2,0.3]), b9=pick([0.1,0.25,0.4]);
  const q9={q:tx('q9',{a:a9,b:b9}),steps:[tx('s9a',{a:fmt(1-a9,2),b:fmt(1-b9,2)}),`${fmt(1-a9,2)} × ${fmt(1-b9,2)} = ${fmt((1-a9)*(1-b9),4)}`,`1 − ${fmt((1-a9)*(1-b9),4)} = ${fmt(1-(1-a9)*(1-b9),4)}`],ans:`${fmt((1-a9)*(1-b9),4)}; ${fmt(1-(1-a9)*(1-b9),4)}`};
  const sm=pick([4,5,6]), pr10=[]; for(let a=1;a<=3;a++) for(let b=1;b<=4;b++) if(a+b===sm) pr10.push(`(${a}, ${b})`);
  const q10={q:tx('q10',{s:sm}),steps:[tx('s10a'),tx('s10b',{s:sm,list:pr10.join(' '),w:pr10.length})],ans:`${pr10.length}/12 = ${frac(pr10.length,12)}`};
  return [cur,q2,q3,q4,q9,q10]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase(); let got={};
  if(x.has(q,K.vtree||[])) setP('vw',VW[2],tx('c.vr')); else if(x.has(q,K.vtab||[])) setP('vw',VW[1],tx('c.vt'));
  if(/∪/.test(low)||x.has(q,K.orw||[])) setP('ev',EV[1],tx('und.or'));
  const after=n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''); const m=a.search(/[\d,;:]/); return (m<0?a:a.slice(0,m)).slice(0,24); };
  const before=n=>low.slice(Math.max(0,n.at-12),n.at);
  const take=(n,k,v,txt)=>{ if(got[k]) return false; setP(k,v,txt); got[k]=1; n.kind='used'; return true; };
  // "1 in 6", "1 out of 6"; Hindi "6 में से 1"
  const m1=low.match(/(\d+)\s*(?:in|out of|of|de cada|de)\s*(\d+)/), m2=low.match(/(\d+)\s*में से\s*(\d+)/);
  const mark=v=>{ const n=nums.find(z=>z.v===v&&!z.kind); if(n) n.kind='used'; };
  if(m2&&!/%/.test(low)){ setP('n',+m2[1]); setP('f',+m2[2]); got.n=got.f=1; mark(+m2[1]); mark(+m2[2]); }
  else if(m1&&+m1[1]<=+m1[2]&&!x.has(after({at:low.indexOf(m1[2],m1.index+m1[1].length)}),K.rep||[])&&!/%/.test(low)){ setP('f',+m1[1]); setP('n',+m1[2]); got.n=got.f=1; mark(+m1[1]); mark(+m1[2]); }
  let others=0;
  nums.forEach(n=>{ if(n.kind==='used') return; const a=after(n), b=before(n);
    if(/^\s*%/.test(a)||x.has(a,K.pct)||x.has(b,K.pctb)){ if(take(n,'f',n.v,tx('und.pct',{p:n.v}))){ setP('n',100,tx('und.pct',{p:n.v})); got.n=1; } return; }
    if(x.has(a,K.rep)){ take(n,'k',n.v); return; }
    if(x.has(a,K.fav)){ if(!take(n,'f',n.v)){ others+=n.v; n.kind='used'; } return; }
    if(x.has(a,K.tot)||x.has(b,K.total)){ take(n,'n',n.v); return; }
    if(ex.id==='dice'&&n.v>=1&&n.v<=6) n.kind='used'; // a face of the die, not a count
  });
  if(others&&!got.n) setP('n',(x.p.f||0)+others); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","dice: P(A ∪ B) by the addition rule","dice",{"ev":"P(A ∪ B)"}],
  ["es","dado: P(A ∪ B) con la regla de la suma","dice",{"ev":"P(A ∪ B)"}],
  ["hi","पासा: योग नियम से P(A ∪ B) की प्रायिकता","dice",{"ev":"P(A ∪ B)"}],
  ["te","పాచిక: సంకలన నియమంతో P(A ∪ B) సంభావ్యత","dice",{"ev":"P(A ∪ B)"}],
  ["ta","பகடை: கூட்டல் விதி மூலம் P(A ∪ B) நிகழ்தகவு","dice",{"ev":"P(A ∪ B)"}],
  ["kn","ದಾಳ: ಸಂಕಲನ ನಿಯಮದಿಂದ P(A ∪ B) ಸಂಭವನೀಯತೆ","dice",{"ev":"P(A ∪ B)"}],
  ["en","roll a dice 2 times: chance of a six both times","dice",{"f":1,"n":6,"k":2}],
  ["en","toss a coin 3 times, chance of all heads","coin",{"f":1,"n":2,"k":3}],
  ["en","bag with 12 balls, 5 of them red","bag",{"f":5,"n":12,"k":1}],
  ["en","weather forecast: 70 % chance of rain, 2 days in a row","rain",{"f":70,"n":100,"k":2}],
  ["en","probability of 1 in 4","rain",{"f":1,"n":4}],
  ["es","lanzar una moneda 4 veces, todas caras","coin",{"f":1,"n":2,"k":4}],
  ["es","bolsa con 8 bolas, 2 azules","bag",{"f":2,"n":8}],
  ["hi","थैले में कुल 10 गेंदें, 4 लाल गेंदें","bag",{"f":4,"n":10}],
  ["hi","पासा 3 बार फेंकने पर हर बार 6 आने की प्रायिकता","dice",{"f":1,"n":6,"k":3}],
  ["te","పాచికను 2 సార్లు వేస్తే రెండుసార్లూ 6 వచ్చే సంభావ్యత","dice",{"f":1,"n":6,"k":2}],
  ["te","వర్షం పడే అవకాశం 40 శాతం, 3 రోజులు","rain",{"f":40,"n":100,"k":3}],
  ["ta","நாணயத்தை 3 முறை சுண்டினால் மூன்றும் தலை","coin",{"f":1,"n":2,"k":3}],
  ["ta","பையில் மொத்தம் 9 பந்துகள், 3 சிவப்பு","bag",{"f":3,"n":9}],
  ["kn","ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ: ಮಳೆಯ ಸಾಧ್ಯತೆ 60 %, 2 ದಿನ","rain",{"f":60,"n":100,"k":2}],
  ["kn","ನಾಣ್ಯವನ್ನು 5 ಬಾರಿ ಚಿಮ್ಮಿದಾಗ ಎಲ್ಲವೂ ತಲೆ","coin",{"f":1,"n":2,"k":5}],
  ["en","tree diagram for tossing a coin twice","coin",{"vw":"🌳"}],
  ["en","table of outcomes for rolling two dice","dice",{"vw":"⊞"}],
  ["en","a thumbtack landed point up: 62 out of 100, a model from data","tack",{"f":62,"n":100}],
  ["es","diagrama de árbol al lanzar una moneda dos veces","coin",{"vw":"🌳"}],
  ["es","tabla de resultados al tirar dos dados","dice",{"vw":"⊞"}],
  ["es","una chincheta cayó con la punta arriba 62 de cada 100 lanzamientos","tack",{"f":62,"n":100}],
  ["hi","सिक्के को दो बार उछालने का वृक्ष आरेख","coin",{"vw":"🌳"}],
  ["hi","दो पासों की परिणाम सारणी","dice",{"vw":"⊞"}],
  ["hi","ड्राइंग पिन 100 में से 62 बार नोक ऊपर गिरी","tack",{"f":62,"n":100}],
  ["te","నాణేన్ని రెండుసార్లు ఎగరేసే వృక్ష చిత్రం","coin",{"vw":"🌳"}],
  ["te","రెండు పాచికల ఫలితాల పట్టిక","dice",{"vw":"⊞"}],
  ["te","డ్రాయింగ్ పిన్ 62% సార్లు మొన పైకి పడింది","tack",{"f":62,"n":100}],
  ["ta","நாணயத்தை இருமுறை சுண்டும் மர வரைபடம்","coin",{"vw":"🌳"}],
  ["ta","இரண்டு பகடைகளின் விளைவுகள் அட்டவணை","dice",{"vw":"⊞"}],
  ["ta","வரைபட ஊசி 62% முறை முனை மேலே விழுந்தது","tack",{"f":62,"n":100}],
  ["kn","ನಾಣ್ಯವನ್ನು ಎರಡು ಬಾರಿ ಚಿಮ್ಮುವ ವೃಕ್ಷ ನಕ್ಷೆ","coin",{"vw":"🌳"}],
  ["kn","ಎರಡು ದಾಳಗಳ ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ","dice",{"vw":"⊞"}],
  ["kn","ಡ್ರಾಯಿಂಗ್ ಪಿನ್ 62% ಬಾರಿ ಮೊನೆ ಮೇಲೆ ಬಿತ್ತು","tack",{"f":62,"n":100}]
],
// every string, by language; keys are written without the "prob." prefix
i18n:{
 en:{
  "sw.face1":"{x} face","sw.faceN":"{x} faces","sw.side1":"{x} side","sw.sideN":"{x} sides","sw.ball1":"{x} ball","sw.ballN":"{x} balls","sw.time1":"{x} time","sw.timeN":"{x} times","sw.day1":"{x} day","sw.dayN":"{x} days","sw.ev1":"Out of {n} equally likely outcomes, event A happens in {f}, event B in {g}, and {o} of them counts for both.","sw.evN":"Out of {n} equally likely outcomes, event A happens in {f}, event B in {g}, and {o} of them count for both.","sw.evIdea":"<b>Probability</b> = how likely, from 0 (never) to 1 (sure). For \"A <b>or</b> B\", add the two, but take away the overlap so it is not counted twice.","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}.","sw.meExh":"No overlap and nothing left out: one of them is <b>sure</b> to happen (probability 1).","sw.me":"No overlap: A and B can never happen together, so just add them.","sw.exh":"Together they cover every outcome, so \"A or B\" is <b>sure</b>.","sw.share":"They share {o}, and some outcomes are in neither.","sw.evTry":"Try it: set the overlap o to 0. The answer is just A + B.","sw.dice1":"A dice has {nF}; {f} of them wins. We roll {kT} and want a win every time.","sw.diceN":"A dice has {nF}; {f} of them win. We roll {kT} and want a win every time.","sw.coin":"A coin has {nS}; we want heads ({f} of them). We toss {kT} in a row.","sw.bag":"A bag has {nB}, {f} red.","sw.draw1":"We draw one ball.","sw.drawK":"We draw {k} times, putting the ball back each time.","sw.rain":"On {f} of {n} days like this one, it rained. What about {kD} in a row?","sw.tack":"A thumbtack landed point-up {f} times in {n} tosses. It is not symmetric, so we use this data as our guess (model).","sw.ideaData":"<b>Probability</b> = how likely, from 0 (never) to 1 (sure). From data we estimate it: times it happened ÷ total tries (the <b>relative frequency</b>).","sw.idea":"<b>Probability</b> = how likely, from 0 (never) to 1 (sure): favourable outcomes ÷ all equally likely outcomes.","sw.p0":"{f} ÷ {n} = <b>0</b>: it is <b>impossible</b>.","sw.p1":"{f} ÷ {n} = <b>1</b>: it is <b>certain</b>.","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, about {pc}%. It does <b>not</b> happen with probability 1 − {P3} = {Q}.","sw.mult3":"{fr} × {fr} × … ({k} times)","sw.row":"{k} in a row: each try is <b>independent</b> (it does not remember the last), so multiply: {mult} = {exact}<b>{Pk}</b>.","sw.rowA":"{k} in a row: each try is <b>independent</b> (it does not remember the last), so multiply: {mult} = about <b>{Pk}</b>.","sw.table":"The table lists all {N} pairs of two tries; {ff} are \"yes\" both times: {ff}/{N} ≈ {pp}.","sw.tree":"On the tree, multiply along each branch: yes-yes = {pp}. All four branches add up to 1.","sw.expect":"In 100 tries we expect about {e}; the board's simulation got {s}. More tries get closer.","sw.try":"Try it: raise k. Several wins in a row quickly become unlikely.",
  "name":"Probability",
  "fsub":"f = favourable outcomes, n = equally likely outcomes; independent events: P(A and B) = P(A) × P(B)",
  "idea":"Probability measures how likely something is, from 0 (impossible) to 1 (certain).",
  "p.f":"f: favourable outcomes","p.n":"n: total outcomes","p.k":"k: times in a row",
  "ex.dice":"🎲 Dice game","ex.coin":"🪙 Coin tosses","ex.bag":"🔴 Coloured balls from a bag","ex.rain":"🌧️ Weather forecast: chance of rain",
  "dice.lf":"favourable faces","dice.ln":"faces","dice.lk":"rolls in a row",
  "coin.lf":"favourable sides","coin.ln":"sides of the coin","coin.lk":"tosses in a row",
  "bag.lf":"red balls","bag.ln":"balls in the bag","bag.lk":"draws (ball put back)",
  "rain.lf":"rainy days in 100","rain.ln":"days like this","rain.lk":"days in a row",
  "v.P":"P (one try)","v.pc":"as a percent","v.not":"P(not) = 1 − P","v.Pk":"P({k} in a row)","v.exp":"expected in 100 tries","v.sim":"simulated: yes in 100 tries",
  "t1":"P = favourable ÷ total = {f} ÷ {n} ≈ {P} (about {pc} %).",
  "t2":"Independent events multiply: {k} in a row → {P}^{k} ≈ {Pk}. Each try does not remember the last one.",
  "t2.one":"It does not happen with probability 1 − P = {q}; P and 1 − P always add up to 1.",
  "t3.dice":"Ask: is a 6 harder to roll than a 3? (No: every face is 1/6. We just remember the 6s we wanted.)",
  "t3.coin":"Ask: after 3 heads in a row, is tails \"due\"? (No: the coin has no memory; it is still 1/2.)",
  "t3.bag":"Ask: if the first ball is NOT put back, does the next draw change? (Yes: there is one ball fewer.)",
  "t3.rain":"Ask: what does a 70 % chance of rain mean? (On many days like this one, it rained on about 70 in 100.)",
  "t4":"In 100 tries we expect about 100 × {Pk} ≈ {e}; the simulation got {s}. With more tries the share gets closer to P.",
  "q1":"On the board: {f} of the {n} equally likely outcomes are favourable. Find P for one try and for {k} tries in a row.",
  "q1.one":"On the board: {f} of the {n} equally likely outcomes are favourable. Find P and the probability that it does not happen.",
  "q2":"Two dice are rolled. What is the probability that the total is {s}?",
  "s2a":"6 × 6 = 36 equally likely outcomes","s2b":"Ways to make {s}: {list} → {w} ways",
  "q3":"A bag has {r} red, {g} green and {b} blue balls. One ball is drawn at random. What is the probability that it is not red?",
  "s3a":"Total = {r} + {g} + {b} = {T}","s3b":"P(not red) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"The chance of rain is {p} % on each of two days, independently. What is the probability that it rains on neither day?",
  "s4a":"P(no rain on one day) = 1 − {p}/100 = {q}","s4b":"Both days dry: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"favourable: {f} of {n}","c.rep":"× {k} in a row","c.exp":"expected in 100: ≈ {e}","c.sim":"{d} tries: {s} yes","c.h":"H","c.t":"T",
  "und.pct":"chance = {p} %",
  "p.ev":"events","p.g":"g: outcomes in B","p.o":"o: outcomes in both A and B","v.kind":"A and B are","k.mx":"mutually exclusive and exhaustive","k.me":"mutually exclusive","k.ex":"exhaustive","k.no":"neither exclusive nor exhaustive","t5":"Sample space S = all {n} equally likely outcomes; the event E is {f} of them and 'not E' the other {nf}. E and 'not E' are mutually exclusive (never together) and exhaustive (one must happen).","t5i":"With f = 0 the event is impossible: P = 0. The sample space S still has {n} outcomes.","t5s":"With f = n = {n} the event is sure: it is the whole sample space S, so P = 1.","t6":"The axioms of probability: 0 ≤ P(E) ≤ 1 for every event, P(S) = 1, and P(A ∪ B) = P(A) + P(B) when A and B are mutually exclusive. Every rule on this board follows from these three.","tO1":"Out of n = {n} outcomes, event A has {f}, event B has {g}, and {o} are in both (A ∩ B).","tO2":"Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}. Subtract the overlap, or it is counted twice.","tOmx":"No overlap and nothing left out: A and B are mutually exclusive and exhaustive, so P(A ∪ B) = P(A) + P(B) = 1.","tOme":"A ∩ B is empty: A and B are mutually exclusive, so simply P(A ∪ B) = P(A) + P(B).","tOex":"A ∪ B covers the whole sample space: the events are exhaustive, so P(A ∪ B) = 1.","tOno":"A and B share {o} outcomes, so they are not mutually exclusive; together they do not cover all {n} outcomes, so they are not exhaustive.","c.or":"A: {f}, B: {g}, both: {o}","q1or":"On the board: {n} equally likely outcomes; event A has {f}, event B has {g}, and {o} are in both. Find P(A ∪ B).","q5":"A card is drawn from a well-shuffled pack of 52. What is the probability that it is {a} or {b}?","c1a":"a heart","c1b":"a king","c2a":"a red card","c2b":"a queen","c3a":"a spade","c3b":"a face card (jack, queen, king)","c4a":"an ace","c4b":"a king","c5a":"a black card","c5b":"a face card (jack, queen, king)","q6":"{k} coins are tossed together. Write the sample space S and find the probability of at least one head.","s6a":"S has {N} equally likely outcomes:","s6b":"Only {t} has no head, so P = 1 − 1/{N}.","q7":"A die is rolled. A = an even number, B = an odd number, C = one of {c}. Which pairs of events are mutually exclusive, and which pair is exhaustive?","s7a":"A ∩ B is empty and A ∪ B is the whole sample space 1–6: A and B are mutually exclusive and exhaustive.","s7b":"A ∩ C: {ac}; B ∩ C: {bc}. These are not empty, so those pairs are not mutually exclusive.","a7":"A, B: mutually exclusive and exhaustive; A, C and B, C: not mutually exclusive","q8":"A and B are mutually exclusive events with P(A) = {a} and P(B) = {b}. Find P(A ∪ B), P(A′) (A does not happen) and the probability of neither.","s8":"P(neither)","und.or":"addition rule: P(A ∪ B)",
  "p.vw":"picture","ex.tack":"📌 Thumbtack: a model from data","tack.lf":"point up","tack.ln":"tosses","tack.lk":"tosses in a row",
  "t3.tack":"A thumbtack is not symmetric, so its two outcomes are not equally likely. Build the model from data: toss it many times and use the relative frequency.",
  "t7.t":"Table of outcomes: {N} equally likely pairs, and {fv} of them are favourable at both stages, so P(both) = {fv}/{N} = {pp}.",
  "t7.r":"Tree diagram: multiply along each path: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}. The four paths add up to 1.",
  "c.vt":"⊞ table of outcomes (two stages)","c.vr":"🌳 tree diagram (two stages)","c.fv":"yes","c.nf":"no","c.first":"first stage →","c.second":"second ↓","c.both":"both:","c.sum1":"all paths add up to {s}",
  "q9":"A bus is late with probability {a} and, separately, a train is late with probability {b}. Use a tree diagram: find P(both on time) and P(at least one late).","s9a":"On time = 1 − late: P(bus on time) = {a}, P(train on time) = {b}",
  "q10":"Spinner A shows 1–3 and spinner B shows 1–4, all equally likely. Make a table of outcomes and find P(sum = {s}).","s10a":"The table has 3 × 4 = 12 equally likely outcomes","s10b":"Sum {s}: {list} → {w} outcomes"
 },
 es:{
  "sw.face1":"{x} cara","sw.faceN":"{x} caras","sw.side1":"{x} lado","sw.sideN":"{x} lados","sw.ball1":"{x} bola","sw.ballN":"{x} bolas","sw.time1":"{x} vez","sw.timeN":"{x} veces","sw.day1":"{x} día","sw.dayN":"{x} días","sw.ev1":"De {n} resultados igual de posibles, el suceso A ocurre en {f}, el suceso B en {g}, y {o} de ellos cuenta para los dos.","sw.evN":"De {n} resultados igual de posibles, el suceso A ocurre en {f}, el suceso B en {g}, y {o} de ellos cuentan para los dos.","sw.evIdea":"<b>Probabilidad</b> = qué tan posible es, de 0 (nunca) a 1 (seguro). Para \"A <b>o</b> B\", suma los dos, pero quita la parte común para no contarla dos veces.","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}.","sw.meExh":"No hay parte común y no falta nada: uno de los dos es <b>seguro</b> que ocurre (probabilidad 1).","sw.me":"No hay parte común: A y B nunca pueden ocurrir juntos, así que basta con sumarlos.","sw.exh":"Juntos cubren todos los resultados, así que \"A o B\" es <b>seguro</b>.","sw.share":"Comparten {o}, y algunos resultados no están en ninguno.","sw.evTry":"Pruébalo: pon la parte común o en 0. La respuesta es simplemente A + B.","sw.dice1":"Un dado tiene {nF}; {f} de ellas gana. Lo tiramos {kT} y queremos ganar todas las veces.","sw.diceN":"Un dado tiene {nF}; {f} de ellas ganan. Lo tiramos {kT} y queremos ganar todas las veces.","sw.coin":"Una moneda tiene {nS}; queremos cara ({f} de ellos). La lanzamos {kT} seguidas.","sw.bag":"Una bolsa tiene {nB}, {f} rojas.","sw.draw1":"Sacamos una bola.","sw.drawK":"Sacamos {k} veces, devolviendo la bola cada vez.","sw.rain":"En {f} de {n} días como este, llovió. ¿Y {kD} seguidos?","sw.tack":"Una chincheta cayó con la punta hacia arriba {f} veces en {n} lanzamientos. No es simétrica, así que usamos estos datos como nuestra estimación (modelo).","sw.ideaData":"<b>Probabilidad</b> = qué tan posible es, de 0 (nunca) a 1 (seguro). Con datos la estimamos: veces que ocurrió ÷ intentos totales (la <b>frecuencia relativa</b>).","sw.idea":"<b>Probabilidad</b> = qué tan posible es, de 0 (nunca) a 1 (seguro): casos favorables ÷ todos los casos igual de posibles.","sw.p0":"{f} ÷ {n} = <b>0</b>: es <b>imposible</b>.","sw.p1":"{f} ÷ {n} = <b>1</b>: es <b>seguro</b>.","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, cerca del {pc}%. <b>No</b> ocurre con probabilidad 1 − {P3} = {Q}.","sw.mult3":"{fr} × {fr} × … ({k} veces)","sw.row":"{k} seguidas: cada intento es <b>independiente</b> (no recuerda el anterior), así que multiplica: {mult} = {exact}<b>{Pk}</b>.","sw.rowA":"{k} seguidas: cada intento es <b>independiente</b> (no recuerda el anterior), así que multiplica: {mult} = cerca de <b>{Pk}</b>.","sw.table":"La tabla muestra los {N} pares de dos intentos; {ff} son \"sí\" las dos veces: {ff}/{N} ≈ {pp}.","sw.tree":"En el árbol, multiplica a lo largo de cada rama: sí-sí = {pp}. Las cuatro ramas suman 1.","sw.expect":"En 100 intentos esperamos unos {e}; la simulación de la pizarra obtuvo {s}. Con más intentos se acerca más.","sw.try":"Pruébalo: sube k. Ganar varias veces seguidas se vuelve poco probable muy rápido.",
  "name":"Probabilidad",
  "fsub":"f = casos favorables, n = casos igualmente probables; eventos independientes: P(A y B) = P(A) × P(B)",
  "idea":"La probabilidad mide qué tan posible es algo, de 0 (imposible) a 1 (seguro).",
  "p.f":"f: casos favorables","p.n":"n: casos posibles","p.k":"k: veces seguidas",
  "ex.dice":"🎲 Juego de dados","ex.coin":"🪙 Lanzar una moneda","ex.bag":"🔴 Bolas de colores en una bolsa","ex.rain":"🌧️ Pronóstico: probabilidad de lluvia",
  "dice.lf":"caras favorables","dice.ln":"caras","dice.lk":"tiradas seguidas",
  "coin.lf":"lados favorables","coin.ln":"lados de la moneda","coin.lk":"lanzamientos seguidos",
  "bag.lf":"bolas rojas","bag.ln":"bolas en la bolsa","bag.lk":"extracciones (con devolución)",
  "rain.lf":"días con lluvia de 100","rain.ln":"días como este","rain.lk":"días seguidos",
  "v.P":"P (un intento)","v.pc":"en porcentaje","v.not":"P(no) = 1 − P","v.Pk":"P({k} seguidas)","v.exp":"esperado en 100 intentos","v.sim":"simulación: aciertos en 100 intentos",
  "t1":"P = favorables ÷ posibles = {f} ÷ {n} ≈ {P} (cerca del {pc} %).",
  "t2":"Los eventos independientes se multiplican: {k} seguidas → {P}^{k} ≈ {Pk}. Cada intento no recuerda el anterior.",
  "t2.one":"No ocurre con probabilidad 1 − P = {q}; P y 1 − P siempre suman 1.",
  "t3.dice":"Pregunta: ¿es más difícil sacar un 6 que un 3? (No: cada cara es 1/6. Solo recordamos los 6 que queríamos.)",
  "t3.coin":"Pregunta: después de 3 caras seguidas, ¿ya \"toca\" cruz? (No: la moneda no tiene memoria; sigue siendo 1/2.)",
  "t3.bag":"Pregunta: si la primera bola NO se devuelve, ¿cambia la siguiente extracción? (Sí: hay una bola menos.)",
  "t3.rain":"Pregunta: ¿qué significa 70 % de probabilidad de lluvia? (En muchos días como este, llovió en unos 70 de cada 100.)",
  "t4":"En 100 intentos esperamos unos 100 × {Pk} ≈ {e}; la simulación obtuvo {s}. Con más intentos, la proporción se acerca a P.",
  "q1":"En la pizarra: {f} de los {n} casos igualmente probables son favorables. Halla P para un intento y para {k} intentos seguidos.",
  "q1.one":"En la pizarra: {f} de los {n} casos igualmente probables son favorables. Halla P y la probabilidad de que no ocurra.",
  "q2":"Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea {s}?",
  "s2a":"6 × 6 = 36 casos igualmente probables","s2b":"Formas de obtener {s}: {list} → {w} formas",
  "q3":"Una bolsa tiene {r} bolas rojas, {g} verdes y {b} azules. Se saca una al azar. ¿Cuál es la probabilidad de que no sea roja?",
  "s3a":"Bolas en total = {r} + {g} + {b} = {T}","s3b":"P(no roja) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"La probabilidad de lluvia es {p} % en cada uno de dos días, de forma independiente. ¿Cuál es la probabilidad de que no llueva ningún día?",
  "s4a":"P(sin lluvia en un día) = 1 − {p}/100 = {q}","s4b":"Ambos días secos: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"favorables: {f} de {n}","c.rep":"× {k} seguidas","c.exp":"esperado en 100: ≈ {e}","c.sim":"{d} intentos: {s} sí","c.h":"cara","c.t":"cruz",
  "und.pct":"probabilidad = {p} %",
  "p.ev":"sucesos","p.g":"g: resultados en B","p.o":"o: resultados en A y en B","v.kind":"A y B son","k.mx":"mutuamente excluyentes y exhaustivos","k.me":"mutuamente excluyentes","k.ex":"exhaustivos","k.no":"ni excluyentes ni exhaustivos","t5":"Espacio muestral S = los {n} resultados igualmente probables; el suceso E son {f} de ellos y 'no E' los otros {nf}. E y 'no E' son mutuamente excluyentes (nunca juntos) y exhaustivos (uno debe ocurrir).","t5i":"Con f = 0 el suceso es imposible: P = 0. El espacio muestral S sigue teniendo {n} resultados.","t5s":"Con f = n = {n} el suceso es seguro: es todo el espacio muestral S, así que P = 1.","t6":"Los axiomas de la probabilidad: 0 ≤ P(E) ≤ 1 para todo suceso, P(S) = 1, y P(A ∪ B) = P(A) + P(B) si A y B son mutuamente excluyentes. Todas las reglas de esta pizarra salen de estos tres.","tO1":"De n = {n} resultados, el suceso A tiene {f}, el suceso B tiene {g}, y {o} están en los dos (A ∩ B).","tO2":"Regla de la suma: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}. Resta la parte común o la contarás dos veces.","tOmx":"Sin parte común y sin dejar nada fuera: A y B son mutuamente excluyentes y exhaustivos, así que P(A ∪ B) = P(A) + P(B) = 1.","tOme":"A ∩ B está vacío: A y B son mutuamente excluyentes, así que simplemente P(A ∪ B) = P(A) + P(B).","tOex":"A ∪ B cubre todo el espacio muestral: los sucesos son exhaustivos, así que P(A ∪ B) = 1.","tOno":"A y B comparten {o} resultados, así que no son mutuamente excluyentes; juntos no cubren los {n} resultados, así que no son exhaustivos.","c.or":"A: {f}, B: {g}, ambos: {o}","q1or":"En la pizarra: {n} resultados igualmente probables; el suceso A tiene {f}, el suceso B tiene {g}, y {o} están en los dos. Halla P(A ∪ B).","q5":"Se saca una carta de una baraja bien mezclada de 52. ¿Cuál es la probabilidad de que sea {a} o {b}?","c1a":"un corazón","c1b":"un rey","c2a":"una carta roja","c2b":"una reina","c3a":"una pica","c3b":"una figura (jota, reina, rey)","c4a":"un as","c4b":"un rey","c5a":"una carta negra","c5b":"una figura (jota, reina, rey)","q6":"Se lanzan {k} monedas a la vez. Escribe el espacio muestral S y halla la probabilidad de al menos una cara.","s6a":"S tiene {N} resultados igualmente probables:","s6b":"Solo {t} no tiene ninguna cara, así que P = 1 − 1/{N}.","q7":"Se lanza un dado. A = número par, B = número impar, C = uno de {c}. ¿Qué pares de sucesos son mutuamente excluyentes y qué par es exhaustivo?","s7a":"A ∩ B está vacío y A ∪ B es todo el espacio muestral 1–6: A y B son mutuamente excluyentes y exhaustivos.","s7b":"A ∩ C: {ac}; B ∩ C: {bc}. No están vacíos, así que esos pares no son mutuamente excluyentes.","a7":"A, B: mutuamente excluyentes y exhaustivos; A, C y B, C: no son mutuamente excluyentes","q8":"A y B son sucesos mutuamente excluyentes con P(A) = {a} y P(B) = {b}. Halla P(A ∪ B), P(A′) (no ocurre A) y la probabilidad de que no ocurra ninguno.","s8":"P(ninguno)","und.or":"regla de la suma: P(A ∪ B)",
  "p.vw":"dibujo","ex.tack":"📌 Chincheta: un modelo a partir de datos","tack.lf":"punta arriba","tack.ln":"lanzamientos","tack.lk":"lanzamientos seguidos",
  "t3.tack":"Una chincheta no es simétrica, así que sus dos resultados no son igual de probables. Construye el modelo con datos: lánzala muchas veces y usa la frecuencia relativa.",
  "t7.t":"Tabla de resultados: {N} pares igual de probables, y {fv} son favorables en las dos etapas, así que P(ambos) = {fv}/{N} = {pp}.",
  "t7.r":"Diagrama de árbol: multiplica a lo largo de cada camino: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}. Los cuatro caminos suman 1.",
  "c.vt":"⊞ tabla de resultados (dos etapas)","c.vr":"🌳 diagrama de árbol (dos etapas)","c.fv":"sí","c.nf":"no","c.first":"primera etapa →","c.second":"segunda ↓","c.both":"ambos:","c.sum1":"todos los caminos suman {s}",
  "q9":"Un autobús llega tarde con probabilidad {a} y, por separado, un tren con probabilidad {b}. Usa un diagrama de árbol: halla P(ambos puntuales) y P(al menos uno tarde).","s9a":"Puntual = 1 − tarde: P(autobús puntual) = {a}, P(tren puntual) = {b}",
  "q10":"La ruleta A marca 1–3 y la ruleta B marca 1–4, todos igual de probables. Haz una tabla de resultados y halla P(suma = {s}).","s10a":"La tabla tiene 3 × 4 = 12 resultados igual de probables","s10b":"Suma {s}: {list} → {w} resultados"
 },
 hi:{
  "sw.face1":"{x} फलक","sw.faceN":"{x} फलक","sw.side1":"{x} पहलू","sw.sideN":"{x} पहलू","sw.ball1":"{x} गेंद","sw.ballN":"{x} गेंदें","sw.time1":"{x} बार","sw.timeN":"{x} बार","sw.day1":"{x} दिन","sw.dayN":"{x} दिन","sw.ev1":"{n} समान संभावना वाले परिणामों में से, घटना A {f} में होती है, घटना B {g} में, और उनमें से {o} दोनों में गिना जाता है।","sw.evN":"{n} समान संभावना वाले परिणामों में से, घटना A {f} में होती है, घटना B {g} में, और उनमें से {o} दोनों में गिने जाते हैं।","sw.evIdea":"<b>प्रायिकता</b> = कितनी संभावना, 0 (कभी नहीं) से 1 (निश्चित) तक। \"A <b>या</b> B\" के लिए दोनों जोड़िए, पर साझा हिस्सा घटाइए ताकि वह दो बार न गिना जाए।","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}।","sw.meExh":"कोई साझा हिस्सा नहीं और कुछ भी बाहर नहीं: इनमें से एक का होना <b>निश्चित</b> है (प्रायिकता 1)।","sw.me":"कोई साझा हिस्सा नहीं: A और B कभी एक साथ नहीं हो सकते, इसलिए बस जोड़ दीजिए।","sw.exh":"दोनों मिलकर हर परिणाम ढक लेते हैं, इसलिए \"A या B\" <b>निश्चित</b> है।","sw.share":"दोनों में {o} साझा हैं, और कुछ परिणाम किसी में भी नहीं हैं।","sw.evTry":"करके देखिए: साझा हिस्सा o को 0 कीजिए। उत्तर बस A + B है।","sw.dice1":"एक पासे में {nF} हैं; उनमें से {f} जिताता है। हम {kT} फेंकते हैं और हर बार जीत चाहते हैं।","sw.diceN":"एक पासे में {nF} हैं; उनमें से {f} जिताते हैं। हम {kT} फेंकते हैं और हर बार जीत चाहते हैं।","sw.coin":"एक सिक्के के {nS} हैं; हमें चित चाहिए (उनमें से {f})। हम लगातार {kT} उछालते हैं।","sw.bag":"एक थैले में {nB} हैं, {f} लाल।","sw.draw1":"हम एक गेंद निकालते हैं।","sw.drawK":"हम {k} बार निकालते हैं, हर बार गेंद वापस डालकर।","sw.rain":"ऐसे {n} दिनों में से {f} दिन बारिश हुई। लगातार {kD} के बारे में क्या?","sw.tack":"एक ड्राइंग पिन {n} बार उछालने पर {f} बार नोक ऊपर करके गिरी। यह सममित नहीं है, इसलिए हम इन आँकड़ों को अपना अनुमान (मॉडल) मानते हैं।","sw.ideaData":"<b>प्रायिकता</b> = कितनी संभावना, 0 (कभी नहीं) से 1 (निश्चित) तक। आँकड़ों से हम इसका अनुमान लगाते हैं: कितनी बार हुआ ÷ कुल प्रयास (<b>सापेक्ष बारंबारता</b>)।","sw.idea":"<b>प्रायिकता</b> = कितनी संभावना, 0 (कभी नहीं) से 1 (निश्चित) तक: अनुकूल परिणाम ÷ सभी समान संभावना वाले परिणाम।","sw.p0":"{f} ÷ {n} = <b>0</b>: यह <b>असंभव</b> है।","sw.p1":"{f} ÷ {n} = <b>1</b>: यह <b>निश्चित</b> है।","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, लगभग {pc}%। इसके <b>न</b> होने की प्रायिकता 1 − {P3} = {Q} है।","sw.mult3":"{fr} × {fr} × … ({k} बार)","sw.row":"लगातार {k} बार: हर प्रयास <b>स्वतंत्र</b> है (उसे पिछला याद नहीं रहता), इसलिए गुणा कीजिए: {mult} = {exact}<b>{Pk}</b>।","sw.rowA":"लगातार {k} बार: हर प्रयास <b>स्वतंत्र</b> है (उसे पिछला याद नहीं रहता), इसलिए गुणा कीजिए: {mult} = लगभग <b>{Pk}</b>।","sw.table":"सारणी में दो प्रयासों की सभी {N} जोड़ियाँ हैं; {ff} में दोनों बार \"हाँ\" है: {ff}/{N} ≈ {pp}।","sw.tree":"वृक्ष आरेख में हर शाखा के साथ गुणा कीजिए: हाँ-हाँ = {pp}। चारों शाखाओं का योग 1 है।","sw.expect":"100 प्रयासों में हम लगभग {e} की अपेक्षा करते हैं; बोर्ड के अनुकरण में {s} आए। ज़्यादा प्रयासों से नतीजा और पास आता है।","sw.try":"करके देखिए: k बढ़ाइए। लगातार कई बार जीतना जल्दी ही बहुत कम संभव हो जाता है।",
  "name":"प्रायिकता",
  "fsub":"f = अनुकूल परिणाम, n = समप्रायिक परिणाम; स्वतंत्र घटनाएँ: P(A और B) = P(A) × P(B)",
  "idea":"प्रायिकता बताती है कि कोई घटना कितनी संभव है: 0 (असंभव) से 1 (निश्चित) तक।",
  "p.f":"f: अनुकूल परिणाम","p.n":"n: कुल परिणाम","p.k":"k: लगातार कितनी बार",
  "ex.dice":"🎲 पासे का खेल","ex.coin":"🪙 सिक्का उछालना","ex.bag":"🔴 थैले से रंगीन गेंदें","ex.rain":"🌧️ मौसम पूर्वानुमान: बारिश की संभावना",
  "dice.lf":"अनुकूल फलक","dice.ln":"फलक","dice.lk":"लगातार फेंक",
  "coin.lf":"अनुकूल पहलू","coin.ln":"सिक्के के पहलू","coin.lk":"लगातार उछाल",
  "bag.lf":"लाल गेंदें","bag.ln":"थैले में गेंदें","bag.lk":"निकालना (वापस रखकर)",
  "rain.lf":"100 में बारिश वाले दिन","rain.ln":"ऐसे दिन","rain.lk":"लगातार दिन",
  "v.P":"P (एक प्रयास)","v.pc":"प्रतिशत में","v.not":"P(नहीं) = 1 − P","v.Pk":"P(लगातार {k})","v.exp":"100 प्रयासों में अपेक्षित","v.sim":"अनुकरण: 100 प्रयासों में सफल",
  "t1":"P = अनुकूल ÷ कुल = {f} ÷ {n} ≈ {P} (लगभग {pc} %)।",
  "t2":"स्वतंत्र घटनाओं की प्रायिकताएँ गुणा होती हैं: लगातार {k} बार → {P}^{k} ≈ {Pk}। हर प्रयास पिछले को याद नहीं रखता।",
  "t2.one":"घटना न होने की प्रायिकता 1 − P = {q} है; P और 1 − P का योग हमेशा 1 होता है।",
  "t3.dice":"पूछिए: क्या 6 लाना 3 लाने से कठिन है? (नहीं: हर फलक की प्रायिकता 1/6 है। हमें बस अपने चाहे हुए 6 याद रहते हैं।)",
  "t3.coin":"पूछिए: लगातार 3 बार चित आने के बाद क्या अब पट \"आना ही चाहिए\"? (नहीं: सिक्के की कोई याददाश्त नहीं; प्रायिकता अब भी 1/2 है।)",
  "t3.bag":"पूछिए: अगर पहली गेंद वापस नहीं रखी, तो क्या अगली बार प्रायिकता बदलेगी? (हाँ: एक गेंद कम हो गई।)",
  "t3.rain":"पूछिए: बारिश की 70 % संभावना का क्या अर्थ है? (ऐसे बहुत से दिनों में से लगभग 100 में 70 दिन बारिश हुई।)",
  "t4":"100 प्रयासों में लगभग 100 × {Pk} ≈ {e} की अपेक्षा है; अनुकरण में {s} आए। प्रयास बढ़ाने पर अनुपात P के पास आता है।",
  "q1":"बोर्ड पर: {n} समप्रायिक परिणामों में से {f} अनुकूल हैं। एक प्रयास के लिए और लगातार {k} प्रयासों के लिए P ज्ञात कीजिए।",
  "q1.one":"बोर्ड पर: {n} समप्रायिक परिणामों में से {f} अनुकूल हैं। P और घटना न होने की प्रायिकता ज्ञात कीजिए।",
  "q2":"दो पासे फेंके जाते हैं। योग {s} आने की प्रायिकता क्या है?",
  "s2a":"6 × 6 = 36 समप्रायिक परिणाम","s2b":"योग {s} के तरीके: {list} → {w} तरीके",
  "q3":"एक थैले में {r} लाल, {g} हरी और {b} नीली गेंदें हैं। यादृच्छया एक गेंद निकाली जाती है। उसके लाल न होने की प्रायिकता क्या है?",
  "s3a":"कुल = {r} + {g} + {b} = {T}","s3b":"P(लाल नहीं) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"दो दिनों में से हर दिन बारिश की संभावना {p} % है (स्वतंत्र रूप से)। किसी भी दिन बारिश न होने की प्रायिकता क्या है?",
  "s4a":"P(एक दिन बारिश नहीं) = 1 − {p}/100 = {q}","s4b":"दोनों दिन सूखे: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"अनुकूल: {n} में से {f}","c.rep":"× लगातार {k} बार","c.exp":"100 में अपेक्षित: ≈ {e}","c.sim":"{d} प्रयास: {s} सफल","c.h":"चित","c.t":"पट",
  "und.pct":"संभावना = {p} %",
  "p.ev":"घटनाएँ","p.g":"g: B के परिणाम","p.o":"o: A और B दोनों के परिणाम","v.kind":"A और B हैं","k.mx":"परस्पर अपवर्जी और निःशेष","k.me":"परस्पर अपवर्जी","k.ex":"निःशेष","k.no":"न अपवर्जी, न निःशेष","t5":"प्रतिदर्श समष्टि S = सभी {n} समसंभाव्य परिणाम; घटना E इनमें से {f} है और 'E नहीं' बाकी {nf}। E और 'E नहीं' परस्पर अपवर्जी (कभी साथ नहीं) और निःशेष (एक अवश्य होगी) हैं।","t5i":"f = 0 पर घटना असंभव है: P = 0। प्रतिदर्श समष्टि S में फिर भी {n} परिणाम हैं।","t5s":"f = n = {n} पर घटना निश्चित है: यह पूरी प्रतिदर्श समष्टि S है, इसलिए P = 1।","t6":"प्रायिकता के अभिगृहीत: हर घटना के लिए 0 ≤ P(E) ≤ 1, P(S) = 1, और परस्पर अपवर्जी A, B के लिए P(A ∪ B) = P(A) + P(B)। इस बोर्ड का हर नियम इन्हीं तीन से निकलता है।","tO1":"n = {n} परिणामों में से घटना A के {f}, घटना B के {g} हैं, और {o} दोनों में हैं (A ∩ B)।","tO2":"योग नियम: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}। साझा भाग घटाइए, नहीं तो वह दो बार गिना जाएगा।","tOmx":"कोई साझा भाग नहीं और कुछ छूटा नहीं: A और B परस्पर अपवर्जी और निःशेष हैं, इसलिए P(A ∪ B) = P(A) + P(B) = 1।","tOme":"A ∩ B रिक्त है: A और B परस्पर अपवर्जी हैं, इसलिए सीधे P(A ∪ B) = P(A) + P(B)।","tOex":"A ∪ B पूरी प्रतिदर्श समष्टि को ढकता है: घटनाएँ निःशेष हैं, इसलिए P(A ∪ B) = 1।","tOno":"A और B के {o} परिणाम साझा हैं, इसलिए वे परस्पर अपवर्जी नहीं हैं; मिलकर भी वे सभी {n} परिणाम नहीं ढकते, इसलिए निःशेष भी नहीं हैं।","c.or":"A: {f}, B: {g}, दोनों: {o}","q1or":"बोर्ड पर: {n} समसंभाव्य परिणाम; घटना A के {f}, घटना B के {g}, और {o} दोनों में। P(A ∪ B) ज्ञात कीजिए।","q5":"अच्छी तरह फेंटी गई 52 पत्तों की गड्डी से एक पत्ता निकाला जाता है। इसके {a} या {b} होने की प्रायिकता क्या है?","c1a":"पान का पत्ता","c1b":"बादशाह","c2a":"लाल पत्ता","c2b":"बेगम","c3a":"हुकुम का पत्ता","c3b":"तस्वीर वाला पत्ता (गुलाम, बेगम, बादशाह)","c4a":"इक्का","c4b":"बादशाह","c5a":"काला पत्ता","c5b":"तस्वीर वाला पत्ता (गुलाम, बेगम, बादशाह)","q6":"{k} सिक्के एक साथ उछाले जाते हैं। प्रतिदर्श समष्टि S लिखिए और कम से कम एक चित की प्रायिकता ज्ञात कीजिए।","s6a":"S में {N} समसंभाव्य परिणाम हैं:","s6b":"केवल {t} में कोई चित नहीं है, इसलिए P = 1 − 1/{N}।","q7":"एक पासा फेंका जाता है। A = सम संख्या, B = विषम संख्या, C = {c} में से कोई। कौन-से घटना-युग्म परस्पर अपवर्जी हैं, और कौन-सा युग्म निःशेष है?","s7a":"A ∩ B रिक्त है और A ∪ B पूरी प्रतिदर्श समष्टि 1–6 है: A और B परस्पर अपवर्जी और निःशेष हैं।","s7b":"A ∩ C: {ac}; B ∩ C: {bc}। ये रिक्त नहीं हैं, इसलिए ये युग्म परस्पर अपवर्जी नहीं हैं।","a7":"A, B: परस्पर अपवर्जी और निःशेष; A, C और B, C: परस्पर अपवर्जी नहीं","q8":"A और B परस्पर अपवर्जी घटनाएँ हैं, P(A) = {a} और P(B) = {b}। P(A ∪ B), P(A नहीं) और किसी के भी न होने की प्रायिकता ज्ञात कीजिए।","s8":"P(कोई नहीं)","und.or":"योग नियम: P(A ∪ B)",
  "p.vw":"चित्र","ex.tack":"📌 ड्राइंग पिन: आँकड़ों से मॉडल","tack.lf":"नोक ऊपर","tack.ln":"उछाल","tack.lk":"लगातार उछाल",
  "t3.tack":"ड्राइंग पिन सममित नहीं है, इसलिए उसके दोनों परिणाम समप्रायिक नहीं हैं। आँकड़ों से मॉडल बनाइए: उसे कई बार उछालिए और सापेक्ष बारंबारता लीजिए।",
  "t7.t":"परिणाम सारणी: {N} समप्रायिक युग्म, और उनमें से {fv} दोनों चरणों में अनुकूल हैं, इसलिए P(दोनों) = {fv}/{N} = {pp}।",
  "t7.r":"वृक्ष आरेख: हर पथ पर गुणा कीजिए: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}। चारों पथों का योग 1 है।",
  "c.vt":"⊞ परिणाम सारणी (दो चरण)","c.vr":"🌳 वृक्ष आरेख (दो चरण)","c.fv":"हाँ","c.nf":"नहीं","c.first":"पहला चरण →","c.second":"दूसरा ↓","c.both":"दोनों:","c.sum1":"सभी पथों का योग {s}",
  "q9":"एक बस {a} प्रायिकता से देर से आती है और, अलग से, एक ट्रेन {b} प्रायिकता से। वृक्ष आरेख से P(दोनों समय पर) और P(कम से कम एक देर से) ज्ञात कीजिए।","s9a":"समय पर = 1 − देर: P(बस समय पर) = {a}, P(ट्रेन समय पर) = {b}",
  "q10":"चकरी A पर 1–3 और चकरी B पर 1–4 हैं, सभी समप्रायिक। परिणाम सारणी बनाकर P(योग = {s}) ज्ञात कीजिए।","s10a":"सारणी में 3 × 4 = 12 समप्रायिक परिणाम हैं","s10b":"योग {s}: {list} → {w} परिणाम"
 },
 te:{
  "sw.face1":"{x} ముఖం","sw.faceN":"{x} ముఖాలు","sw.side1":"{x} వైపు","sw.sideN":"{x} వైపులు","sw.ball1":"{x} బంతి","sw.ballN":"{x} బంతులు","sw.time1":"{x} సారి","sw.timeN":"{x} సార్లు","sw.day1":"{x} రోజు","sw.dayN":"{x} రోజులు","sw.ev1":"సమాన అవకాశం ఉన్న ఫలితాలు మొత్తం {n}. వాటిలో ఘటన A జరిగేవి {f}, ఘటన B జరిగేవి {g}, రెండింటికీ లెక్కకు వచ్చేది {o}.","sw.evN":"సమాన అవకాశం ఉన్న ఫలితాలు మొత్తం {n}. వాటిలో ఘటన A జరిగేవి {f}, ఘటన B జరిగేవి {g}, రెండింటికీ లెక్కకు వచ్చేవి {o}.","sw.evIdea":"<b>సంభావ్యత</b> = ఎంత అవకాశం, 0 (ఎప్పుడూ కాదు) నుంచి 1 (ఖచ్చితం) వరకు. \"A <b>లేదా</b> B\" కోసం రెండింటినీ కలపండి, కానీ ఉమ్మడి భాగం రెండుసార్లు లెక్కకు రాకుండా దాన్ని తీసివేయండి.","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}.","sw.meExh":"ఉమ్మడి భాగం లేదు, ఏదీ మిగల్లేదు: వీటిలో ఒకటి జరగడం <b>ఖచ్చితం</b> (సంభావ్యత 1).","sw.me":"ఉమ్మడి భాగం లేదు: A, B ఎప్పుడూ కలిసి జరగవు, కాబట్టి నేరుగా కలపండి.","sw.exh":"రెండూ కలిసి ప్రతి ఫలితాన్నీ కవర్ చేస్తాయి, కాబట్టి \"A లేదా B\" <b>ఖచ్చితం</b>.","sw.share":"రెండింటిలో ఉమ్మడిగా ఉన్నవి {o}; కొన్ని ఫలితాలు దేనిలోనూ లేవు.","sw.evTry":"ప్రయత్నించండి: ఉమ్మడి భాగం o ని 0 చేయండి. జవాబు కేవలం A + B.","sw.dice1":"ఒక పాచికకు ఉన్నవి: {nF}; వాటిలో గెలిపించేది {f}. మనం విసిరేది {kT}, ప్రతిసారీ గెలవాలి.","sw.diceN":"ఒక పాచికకు ఉన్నవి: {nF}; వాటిలో గెలిపించేవి {f}. మనం విసిరేది {kT}, ప్రతిసారీ గెలవాలి.","sw.coin":"ఒక నాణేనికి ఉన్నవి: {nS}; మనకు బొమ్మ కావాలి (వాటిలో {f}). వరుసగా ఎగరేసేది {kT}.","sw.bag":"ఒక సంచిలో ఉన్నవి: {nB}, వాటిలో ఎరుపువి {f}.","sw.draw1":"మనం ఒక బంతి తీస్తాం.","sw.drawK":"మనం మొత్తం {k} సార్లు తీస్తాం, ప్రతిసారీ బంతిని తిరిగి వేస్తాం.","sw.rain":"ఇలాంటి రోజులు మొత్తం {n}; వాటిలో వర్షం పడింది {f} రోజులు. వరుసగా {kD} అయితే?","sw.tack":"ఒక డ్రాయింగ్ పిన్ను మొత్తం {n} సార్లు ఎగరేస్తే, మొన పైకి ఉండేలా పడింది {f} సార్లు. అది సౌష్ఠవంగా లేదు, కాబట్టి ఈ దత్తాంశాన్నే మన అంచనాగా (నమూనాగా) వాడతాం.","sw.ideaData":"<b>సంభావ్యత</b> = ఎంత అవకాశం, 0 (ఎప్పుడూ కాదు) నుంచి 1 (ఖచ్చితం) వరకు. దత్తాంశం నుంచి అంచనా వేస్తాం: జరిగిన సార్లు ÷ మొత్తం ప్రయత్నాలు (<b>సాపేక్ష పౌనఃపున్యం</b>).","sw.idea":"<b>సంభావ్యత</b> = ఎంత అవకాశం, 0 (ఎప్పుడూ కాదు) నుంచి 1 (ఖచ్చితం) వరకు: అనుకూల ఫలితాలు ÷ సమాన అవకాశం ఉన్న అన్ని ఫలితాలు.","sw.p0":"{f} ÷ {n} = <b>0</b>: ఇది <b>అసాధ్యం</b>.","sw.p1":"{f} ÷ {n} = <b>1</b>: ఇది <b>నిశ్చితం</b>.","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, సుమారు {pc}%. ఇది జరగకపోయే సంభావ్యత 1 − {P3} = {Q}; అంటే అది <b>జరగని</b> అవకాశం.","sw.mult3":"{fr} × {fr} × … (మొత్తం {k} సార్లు)","sw.row":"వరుసగా {k} సార్లు: ప్రతి ప్రయత్నం <b>స్వతంత్రం</b> (దానికి ముందటిది గుర్తుండదు), కాబట్టి గుణించండి: {mult} = {exact}<b>{Pk}</b>.","sw.rowA":"వరుసగా {k} సార్లు: ప్రతి ప్రయత్నం <b>స్వతంత్రం</b> (దానికి ముందటిది గుర్తుండదు), కాబట్టి గుణించండి: {mult} = సుమారు <b>{Pk}</b>.","sw.table":"పట్టికలో రెండు ప్రయత్నాల జతలు అన్నీ ఉన్నాయి: {N}. రెండుసార్లూ \"అవును\" అయినవి {ff}: {ff}/{N} ≈ {pp}.","sw.tree":"వృక్ష చిత్రంలో ప్రతి కొమ్మ వెంట గుణించండి: అవును-అవును = {pp}. నాలుగు కొమ్మల మొత్తం 1.","sw.expect":"100 ప్రయత్నాల్లో సుమారు {e} ఆశిస్తాం; బోర్డు అనుకరణలో వచ్చినవి {s}. ఎక్కువ ప్రయత్నాలతో ఇంకా దగ్గరవుతుంది.","sw.try":"ప్రయత్నించండి: k పెంచండి. వరుసగా చాలాసార్లు గెలవడం త్వరగా అసంభవంగా మారుతుంది.",
  "name":"సంభావ్యత",
  "fsub":"f = అనుకూల ఫలితాలు, n = సమసంభవ ఫలితాలు; స్వతంత్ర ఘటనలు: P(A మరియు B) = P(A) × P(B)",
  "idea":"ఒక ఘటన జరిగే అవకాశాన్ని సంభావ్యత కొలుస్తుంది: 0 (అసాధ్యం) నుండి 1 (నిశ్చితం) వరకు.",
  "p.f":"f: అనుకూల ఫలితాలు","p.n":"n: మొత్తం ఫలితాలు","p.k":"k: వరుసగా ఎన్ని సార్లు",
  "ex.dice":"🎲 పాచికల ఆట","ex.coin":"🪙 నాణెం ఎగరేయడం","ex.bag":"🔴 సంచిలోంచి రంగు బంతులు","ex.rain":"🌧️ వాతావరణ సూచన: వర్ష సంభావ్యత",
  "dice.lf":"అనుకూల ముఖాలు","dice.ln":"ముఖాలు","dice.lk":"వరుస విసురులు",
  "coin.lf":"అనుకూల వైపులు","coin.ln":"నాణెం వైపులు","coin.lk":"వరుస ఎగరేతలు",
  "bag.lf":"ఎరుపు బంతులు","bag.ln":"సంచిలో బంతులు","bag.lk":"తీయడం (తిరిగి పెట్టి)",
  "rain.lf":"100లో వర్షం రోజులు","rain.ln":"ఇలాంటి రోజులు","rain.lk":"వరుస రోజులు",
  "v.P":"P (ఒక ప్రయత్నం)","v.pc":"శాతంలో","v.not":"P(జరగదు) = 1 − P","v.Pk":"P(వరుసగా {k})","v.exp":"100 ప్రయత్నాల్లో ఆశించేది","v.sim":"అనుకరణ: 100 ప్రయత్నాల్లో విజయాలు",
  "t1":"P = అనుకూల ÷ మొత్తం = {f} ÷ {n} ≈ {P} (సుమారు {pc} %).",
  "t2":"స్వతంత్ర ఘటనల సంభావ్యతలను గుణించాలి: వరుసగా {k} సార్లు → {P}^{k} ≈ {Pk}. ప్రతి ప్రయత్నానికి ముందటిది గుర్తుండదు.",
  "t2.one":"ఘటన జరగకపోవడానికి సంభావ్యత 1 − P = {q}; P, 1 − P ల మొత్తం ఎప్పుడూ 1.",
  "t3.dice":"అడగండి: 3 కంటే 6 పడటం కష్టమా? (కాదు: ప్రతి ముఖానికీ 1/6. మనం కోరుకున్న 6లే గుర్తుంటాయి.)",
  "t3.coin":"అడగండి: వరుసగా 3 సార్లు బొమ్మ పడ్డాక, ఇప్పుడు బొరుసు \"పడాల్సిందేనా\"? (కాదు: నాణేనికి జ్ఞాపకం ఉండదు; ఇంకా 1/2.)",
  "t3.bag":"అడగండి: మొదటి బంతిని తిరిగి పెట్టకపోతే తర్వాతి సంభావ్యత మారుతుందా? (అవును: ఒక బంతి తగ్గింది.)",
  "t3.rain":"అడగండి: 70 % వర్ష సంభావ్యత అంటే ఏమిటి? (ఇలాంటి చాలా రోజుల్లో సుమారు 100కి 70 రోజులు వర్షం పడింది.)",
  "t4":"100 ప్రయత్నాల్లో సుమారు 100 × {Pk} ≈ {e} ఆశిస్తాం; అనుకరణలో {s} వచ్చాయి. ప్రయత్నాలు పెరిగితే నిష్పత్తి P కి దగ్గరవుతుంది.",
  "q1":"బోర్డుపై: {n} సమసంభవ ఫలితాల్లో {f} అనుకూలం. ఒక ప్రయత్నానికి, వరుసగా {k} ప్రయత్నాలకు P కనుగొనండి.",
  "q1.one":"బోర్డుపై: {n} సమసంభవ ఫలితాల్లో {f} అనుకూలం. P ని, ఘటన జరగకపోయే సంభావ్యతను కనుగొనండి.",
  "q2":"రెండు పాచికలు వేశారు. మొత్తం {s} వచ్చే సంభావ్యత ఎంత?",
  "s2a":"6 × 6 = 36 సమసంభవ ఫలితాలు","s2b":"{s} వచ్చే విధాలు: {list} → {w} విధాలు",
  "q3":"ఒక సంచిలో {r} ఎరుపు, {g} ఆకుపచ్చ, {b} నీలం బంతులు ఉన్నాయి. యాదృచ్ఛికంగా ఒక బంతి తీశారు. అది ఎరుపు కాకపోయే సంభావ్యత ఎంత?",
  "s3a":"మొత్తం = {r} + {g} + {b} = {T}","s3b":"P(ఎరుపు కాదు) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"రెండు రోజుల్లో ప్రతి రోజూ వర్ష సంభావ్యత {p} % (స్వతంత్రంగా). ఏ రోజూ వర్షం పడకపోయే సంభావ్యత ఎంత?",
  "s4a":"P(ఒక రోజు వర్షం లేదు) = 1 − {p}/100 = {q}","s4b":"రెండు రోజులూ పొడిగా: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"అనుకూలం: {n}లో {f}","c.rep":"× వరుసగా {k} సార్లు","c.exp":"100లో ఆశించేది: ≈ {e}","c.sim":"{d} ప్రయత్నాలు: {s} విజయం","c.h":"బొమ్మ","c.t":"బొరుసు",
  "und.pct":"అవకాశం = {p} %",
  "p.ev":"ఘటనలు","p.g":"g: B లోని ఫలితాలు","p.o":"o: A, B రెండింటిలోని ఫలితాలు","v.kind":"A, B లు","k.mx":"పరస్పర వర్జితాలు, పూర్ణాలు","k.me":"పరస్పర వర్జితాలు","k.ex":"పూర్ణ ఘటనలు","k.no":"వర్జితాలూ కావు, పూర్ణాలూ కావు","t5":"నమూనా ఆవరణం S = మొత్తం {n} సమసంభవ ఫలితాలు; ఘటన E వాటిలో {f}, 'E కాదు' మిగిలిన {nf}. E, 'E కాదు' పరస్పర వర్జితాలు (ఎప్పుడూ కలిసి జరగవు), పూర్ణాలు (ఏదో ఒకటి తప్పక జరుగుతుంది).","t5i":"f = 0 అయితే ఘటన అసంభవం: P = 0. నమూనా ఆవరణం S లో ఇంకా {n} ఫలితాలు ఉన్నాయి.","t5s":"f = n = {n} అయితే ఘటన నిశ్చితం: అది మొత్తం నమూనా ఆవరణం S, కాబట్టి P = 1.","t6":"సంభావ్యత స్వీకృతాలు: ప్రతి ఘటనకు 0 ≤ P(E) ≤ 1, P(S) = 1, పరస్పర వర్జిత A, B లకు P(A ∪ B) = P(A) + P(B). ఈ బోర్డులోని ప్రతి నియమం ఈ మూడింటి నుండే వస్తుంది.","tO1":"n = {n} ఫలితాలలో ఘటన A కి {f}, ఘటన B కి {g}, రెండింటిలో (A ∩ B) {o} ఉన్నాయి.","tO2":"సంకలన నియమం: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}. ఉమ్మడి భాగాన్ని తీసివేయండి, లేకపోతే అది రెండుసార్లు లెక్కకు వస్తుంది.","tOmx":"ఉమ్మడి భాగం లేదు, ఏదీ మిగలలేదు: A, B పరస్పర వర్జితాలు, పూర్ణాలు, కాబట్టి P(A ∪ B) = P(A) + P(B) = 1.","tOme":"A ∩ B శూన్యం: A, B పరస్పర వర్జితాలు, కాబట్టి నేరుగా P(A ∪ B) = P(A) + P(B).","tOex":"A ∪ B మొత్తం నమూనా ఆవరణాన్ని కప్పుతుంది: ఘటనలు పూర్ణాలు, కాబట్టి P(A ∪ B) = 1.","tOno":"A, B లకు {o} ఉమ్మడి ఫలితాలు ఉన్నాయి, కాబట్టి అవి పరస్పర వర్జితాలు కావు; కలిపినా మొత్తం {n} ఫలితాలను కప్పవు, కాబట్టి పూర్ణాలూ కావు.","c.or":"A: {f}, B: {g}, రెండూ: {o}","q1or":"బోర్డుపై: {n} సమసంభవ ఫలితాలు; ఘటన A కి {f}, ఘటన B కి {g}, రెండింటిలో {o}. P(A ∪ B) కనుగొనండి.","q5":"బాగా కలిపిన 52 పేకముక్కల కట్ట నుండి ఒక ముక్క తీశారు. అది {a} లేదా {b} అయ్యే సంభావ్యత ఎంత?","c1a":"ఆఠీన్ ముక్క","c1b":"రాజు","c2a":"ఎరుపు ముక్క","c2b":"రాణి","c3a":"ఇస్పేటు ముక్క","c3b":"బొమ్మ ముక్క (జాకీ, రాణి, రాజు)","c4a":"ఏసు","c4b":"రాజు","c5a":"నలుపు ముక్క","c5b":"బొమ్మ ముక్క (జాకీ, రాణి, రాజు)","q6":"{k} నాణేలను ఒకేసారి ఎగురవేశారు. నమూనా ఆవరణం S రాసి, కనీసం ఒక బొమ్మ వచ్చే సంభావ్యత కనుగొనండి.","s6a":"S లో {N} సమసంభవ ఫలితాలు:","s6b":"{t} లో మాత్రమే బొమ్మ లేదు, కాబట్టి P = 1 − 1/{N}.","q7":"ఒక పాచిక వేశారు. A = సరి సంఖ్య, B = బేసి సంఖ్య, C = {c} లో ఒకటి. ఏ ఘటనల జతలు పరస్పర వర్జితాలు, ఏ జత పూర్ణం?","s7a":"A ∩ B శూన్యం, A ∪ B మొత్తం నమూనా ఆవరణం 1–6: A, B పరస్పర వర్జితాలు, పూర్ణాలు.","s7b":"A ∩ C: {ac}; B ∩ C: {bc}. ఇవి శూన్యం కావు, కాబట్టి ఆ జతలు పరస్పర వర్జితాలు కావు.","a7":"A, B: పరస్పర వర్జితాలు, పూర్ణాలు; A, C మరియు B, C: పరస్పర వర్జితాలు కావు","q8":"A, B పరస్పర వర్జిత ఘటనలు, P(A) = {a}, P(B) = {b}. P(A ∪ B), P(A కాదు), ఏదీ జరగని సంభావ్యత కనుగొనండి.","s8":"P(ఏదీ కాదు)","und.or":"సంకలన నియమం: P(A ∪ B)",
  "p.vw":"చిత్రం","ex.tack":"📌 డ్రాయింగ్ పిన్: దత్తాంశం నుండి నమూనా","tack.lf":"మొన పైకి","tack.ln":"విసరడాలు","tack.lk":"వరుస విసరడాలు",
  "t3.tack":"డ్రాయింగ్ పిన్ సౌష్ఠవం కాదు, కాబట్టి దాని రెండు ఫలితాలు సమసంభవాలు కావు. దత్తాంశంతో నమూనా తయారుచేయండి: చాలాసార్లు విసిరి సాపేక్ష పౌనఃపున్యం వాడండి.",
  "t7.t":"ఫలితాల పట్టిక: {N} సమసంభవ జతలు, వాటిలో {fv} రెండు దశల్లోనూ అనుకూలం, కాబట్టి P(రెండూ) = {fv}/{N} = {pp}.",
  "t7.r":"వృక్ష చిత్రం: ప్రతి మార్గంలో గుణించండి: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}. నాలుగు మార్గాల మొత్తం 1.",
  "c.vt":"⊞ ఫలితాల పట్టిక (రెండు దశలు)","c.vr":"🌳 వృక్ష చిత్రం (రెండు దశలు)","c.fv":"అవును","c.nf":"కాదు","c.first":"మొదటి దశ →","c.second":"రెండో ↓","c.both":"రెండూ:","c.sum1":"అన్ని మార్గాల మొత్తం {s}",
  "q9":"ఒక బస్సు {a} సంభావ్యతతో ఆలస్యం, వేరుగా ఒక రైలు {b} సంభావ్యతతో ఆలస్యం. వృక్ష చిత్రంతో P(రెండూ సమయానికి), P(కనీసం ఒకటి ఆలస్యం) కనుగొనండి.","s9a":"సమయానికి = 1 − ఆలస్యం: P(బస్సు సమయానికి) = {a}, P(రైలు సమయానికి) = {b}",
  "q10":"చక్రం A పై 1–3, చక్రం B పై 1–4, అన్నీ సమసంభవం. ఫలితాల పట్టిక తయారుచేసి P(మొత్తం = {s}) కనుగొనండి.","s10a":"పట్టికలో 3 × 4 = 12 సమసంభవ ఫలితాలు","s10b":"మొత్తం {s}: {list} → {w} ఫలితాలు"
 },
 ta:{
  "sw.face1":"{x} முகம்","sw.faceN":"{x} முகங்கள்","sw.side1":"{x} பக்கம்","sw.sideN":"{x} பக்கங்கள்","sw.ball1":"{x} பந்து","sw.ballN":"{x} பந்துகள்","sw.time1":"{x} முறை","sw.timeN":"{x} முறை","sw.day1":"{x} நாள்","sw.dayN":"{x} நாட்கள்","sw.ev1":"சம வாய்ப்புள்ள விளைவுகள் மொத்தம் {n}. அவற்றில் நிகழ்ச்சி A நடப்பவை {f}, நிகழ்ச்சி B நடப்பவை {g}, இரண்டுக்கும் கணக்கில் வருவது {o}.","sw.evN":"சம வாய்ப்புள்ள விளைவுகள் மொத்தம் {n}. அவற்றில் நிகழ்ச்சி A நடப்பவை {f}, நிகழ்ச்சி B நடப்பவை {g}, இரண்டுக்கும் கணக்கில் வருபவை {o}.","sw.evIdea":"<b>நிகழ்தகவு</b> = எவ்வளவு வாய்ப்பு, 0 (ஒருபோதும் இல்லை) முதல் 1 (உறுதி) வரை. \"A <b>அல்லது</b> B\" க்கு இரண்டையும் கூட்டுங்கள், ஆனால் பொதுப் பகுதி இருமுறை எண்ணப்படாமல் அதைக் கழியுங்கள்.","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}.","sw.meExh":"பொதுப் பகுதி இல்லை, எதுவும் விடுபடவில்லை: இவற்றில் ஒன்று நடப்பது <b>உறுதி</b> (நிகழ்தகவு 1).","sw.me":"பொதுப் பகுதி இல்லை: A, B ஒருபோதும் சேர்ந்து நடக்காது, எனவே நேரடியாகக் கூட்டுங்கள்.","sw.exh":"இரண்டும் சேர்ந்து எல்லா விளைவுகளையும் உள்ளடக்குகின்றன, எனவே \"A அல்லது B\" <b>உறுதி</b>.","sw.share":"இரண்டுக்கும் பொதுவானவை {o}; சில விளைவுகள் எதிலும் இல்லை.","sw.evTry":"முயன்று பாருங்கள்: பொதுப் பகுதி o ஐ 0 ஆக்குங்கள். விடை வெறும் A + B.","sw.dice1":"ஒரு பகடையில் உள்ளவை: {nF}; அவற்றில் வெற்றி தருவது {f}. நாம் உருட்டுவது {kT}; ஒவ்வொரு முறையும் வெல்ல வேண்டும்.","sw.diceN":"ஒரு பகடையில் உள்ளவை: {nF}; அவற்றில் வெற்றி தருபவை {f}. நாம் உருட்டுவது {kT}; ஒவ்வொரு முறையும் வெல்ல வேண்டும்.","sw.coin":"ஒரு நாணயத்தில் உள்ளவை: {nS}; நமக்குத் தலை வேண்டும் (அவற்றில் {f}). தொடர்ந்து சுண்டுவது {kT}.","sw.bag":"ஒரு பையில் உள்ளவை: {nB}; அவற்றில் சிவப்பு {f}.","sw.draw1":"நாம் ஒரு பந்தை எடுக்கிறோம்.","sw.drawK":"நாம் மொத்தம் {k} முறை எடுக்கிறோம், ஒவ்வொரு முறையும் பந்தைத் திரும்ப வைக்கிறோம்.","sw.rain":"இது போன்ற நாட்கள் மொத்தம் {n}; அவற்றில் மழை பெய்தது {f} நாட்கள். தொடர்ந்து {kD} என்றால்?","sw.tack":"ஒரு வரைபட ஊசியை மொத்தம் {n} முறை சுண்டியபோது, முனை மேலே இருக்கும்படி விழுந்தது {f} முறை. அது சமச்சீரானது அல்ல, எனவே இந்தத் தரவையே நம் மதிப்பீடாக (மாதிரியாக) பயன்படுத்துகிறோம்.","sw.ideaData":"<b>நிகழ்தகவு</b> = எவ்வளவு வாய்ப்பு, 0 (ஒருபோதும் இல்லை) முதல் 1 (உறுதி) வரை. தரவிலிருந்து அதை மதிப்பிடுகிறோம்: நடந்த முறைகள் ÷ மொத்த முயற்சிகள் (<b>சார்பு நிகழ்வெண்</b>).","sw.idea":"<b>நிகழ்தகவு</b> = எவ்வளவு வாய்ப்பு, 0 (ஒருபோதும் இல்லை) முதல் 1 (உறுதி) வரை: சாதகமான விளைவுகள் ÷ சம வாய்ப்புள்ள எல்லா விளைவுகளும்.","sw.p0":"{f} ÷ {n} = <b>0</b>: இது <b>இயலாதது</b>.","sw.p1":"{f} ÷ {n} = <b>1</b>: இது <b>உறுதியானது</b>.","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, சுமார் {pc}%. இது <b>நடக்காமல்</b> போகும் நிகழ்தகவு 1 − {P3} = {Q}.","sw.mult3":"{fr} × {fr} × … (மொத்தம் {k} முறை)","sw.row":"தொடர்ந்து {k} முறை: ஒவ்வொரு முயற்சியும் <b>சார்பற்றது</b> (முந்தையதை அது நினைவில் வைப்பதில்லை), எனவே பெருக்குங்கள்: {mult} = {exact}<b>{Pk}</b>.","sw.rowA":"தொடர்ந்து {k} முறை: ஒவ்வொரு முயற்சியும் <b>சார்பற்றது</b> (முந்தையதை அது நினைவில் வைப்பதில்லை), எனவே பெருக்குங்கள்: {mult} = சுமார் <b>{Pk}</b>.","sw.table":"அட்டவணையில் இரண்டு முயற்சிகளின் எல்லா ஜோடிகளும் உள்ளன: {N}. இருமுறையும் \"ஆம்\" ஆனவை {ff}: {ff}/{N} ≈ {pp}.","sw.tree":"மர வரைபடத்தில் ஒவ்வொரு கிளையின் வழியேயும் பெருக்குங்கள்: ஆம்-ஆம் = {pp}. நான்கு கிளைகளின் கூடுதல் 1.","sw.expect":"100 முயற்சிகளில் சுமார் {e} எதிர்பார்க்கிறோம்; பலகையின் உருவகத்தில் கிடைத்தது {s}. அதிக முயற்சிகளில் இன்னும் நெருங்கும்.","sw.try":"முயன்று பாருங்கள்: k ஐக் கூட்டுங்கள். தொடர்ந்து பலமுறை வெல்வது விரைவில் அரிதாகிவிடும்.",
  "name":"நிகழ்தகவு",
  "fsub":"f = சாதகமான விளைவுகள், n = சமவாய்ப்பு விளைவுகள்; சார்பற்ற நிகழ்ச்சிகள்: P(A மற்றும் B) = P(A) × P(B)",
  "idea":"ஒரு நிகழ்ச்சி நடக்கும் வாய்ப்பை நிகழ்தகவு அளக்கிறது: 0 (இயலாதது) முதல் 1 (உறுதியானது) வரை.",
  "p.f":"f: சாதகமான விளைவுகள்","p.n":"n: மொத்த விளைவுகள்","p.k":"k: தொடர்ந்து எத்தனை முறை",
  "ex.dice":"🎲 பகடை விளையாட்டு","ex.coin":"🪙 நாணயம் சுண்டுதல்","ex.bag":"🔴 பையிலிருந்து வண்ணப் பந்துகள்","ex.rain":"🌧️ வானிலை முன்னறிவிப்பு: மழை வாய்ப்பு",
  "dice.lf":"சாதகமான முகங்கள்","dice.ln":"முகங்கள்","dice.lk":"தொடர் உருட்டல்கள்",
  "coin.lf":"சாதகமான பக்கங்கள்","coin.ln":"நாணயத்தின் பக்கங்கள்","coin.lk":"தொடர் சுண்டல்கள்",
  "bag.lf":"சிவப்புப் பந்துகள்","bag.ln":"பையில் உள்ள பந்துகள்","bag.lk":"எடுத்தல் (திரும்ப வைத்து)",
  "rain.lf":"100-இல் மழை நாட்கள்","rain.ln":"இது போன்ற நாட்கள்","rain.lk":"தொடர் நாட்கள்",
  "v.P":"P (ஒரு முயற்சி)","v.pc":"சதவீதத்தில்","v.not":"P(நடக்காது) = 1 − P","v.Pk":"P(தொடர்ந்து {k})","v.exp":"100 முயற்சிகளில் எதிர்பார்ப்பு","v.sim":"உருவகம்: 100 முயற்சிகளில் வெற்றி",
  "t1":"P = சாதகமானவை ÷ மொத்தம் = {f} ÷ {n} ≈ {P} (சுமார் {pc} %).",
  "t2":"சார்பற்ற நிகழ்ச்சிகளின் நிகழ்தகவுகளைப் பெருக்க வேண்டும்: தொடர்ந்து {k} முறை → {P}^{k} ≈ {Pk}. ஒவ்வொரு முயற்சிக்கும் முந்தையது நினைவில் இருக்காது.",
  "t2.one":"நிகழ்ச்சி நடக்காத நிகழ்தகவு 1 − P = {q}; P, 1 − P இரண்டின் கூடுதல் எப்போதும் 1.",
  "t3.dice":"கேளுங்கள்: 3-ஐ விட 6 விழுவது கடினமா? (இல்லை: ஒவ்வொரு முகத்துக்கும் 1/6. நாம் விரும்பிய 6 மட்டுமே நினைவில் நிற்கிறது.)",
  "t3.coin":"கேளுங்கள்: தொடர்ந்து 3 முறை தலை விழுந்த பின் இப்போது பூ \"விழ வேண்டுமா\"? (இல்லை: நாணயத்துக்கு நினைவு இல்லை; இன்னும் 1/2.)",
  "t3.bag":"கேளுங்கள்: முதல் பந்தைத் திரும்ப வைக்காவிட்டால் அடுத்த நிகழ்தகவு மாறுமா? (ஆம்: ஒரு பந்து குறைந்தது.)",
  "t3.rain":"கேளுங்கள்: 70 % மழை வாய்ப்பு என்றால் என்ன? (இது போன்ற பல நாட்களில் 100-க்குச் சுமார் 70 நாட்கள் மழை பெய்தது.)",
  "t4":"100 முயற்சிகளில் சுமார் 100 × {Pk} ≈ {e} எதிர்பார்க்கிறோம்; உருவகத்தில் {s} கிடைத்தது. முயற்சிகள் கூடினால் விகிதம் P-ஐ நெருங்கும்.",
  "q1":"பலகையில்: {n} சமவாய்ப்பு விளைவுகளில் {f} சாதகமானவை. ஒரு முயற்சிக்கும் தொடர்ந்து {k} முயற்சிகளுக்கும் P காண்க.",
  "q1.one":"பலகையில்: {n} சமவாய்ப்பு விளைவுகளில் {f} சாதகமானவை. P-ஐயும் நிகழ்ச்சி நடக்காத நிகழ்தகவையும் காண்க.",
  "q2":"இரண்டு பகடைகள் உருட்டப்படுகின்றன. கூடுதல் {s} வர நிகழ்தகவு என்ன?",
  "s2a":"6 × 6 = 36 சமவாய்ப்பு விளைவுகள்","s2b":"{s} வரும் வழிகள்: {list} → {w} வழிகள்",
  "q3":"ஒரு பையில் {r} சிவப்பு, {g} பச்சை, {b} நீலப் பந்துகள் உள்ளன. சமவாய்ப்பு முறையில் ஒரு பந்து எடுக்கப்படுகிறது. அது சிவப்பு அல்லாததாக இருக்க நிகழ்தகவு என்ன?",
  "s3a":"மொத்தம் = {r} + {g} + {b} = {T}","s3b":"P(சிவப்பு அல்ல) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"இரண்டு நாட்களில் ஒவ்வொரு நாளும் மழை வாய்ப்பு {p} % (சார்பின்றி). எந்த நாளிலும் மழை பெய்யாத நிகழ்தகவு என்ன?",
  "s4a":"P(ஒரு நாள் மழை இல்லை) = 1 − {p}/100 = {q}","s4b":"இரண்டு நாளும் வறண்டு: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"சாதகமானவை: {n}-இல் {f}","c.rep":"× தொடர்ந்து {k} முறை","c.exp":"100-இல் எதிர்பார்ப்பு: ≈ {e}","c.sim":"{d} முயற்சி: {s} வெற்றி","c.h":"தலை","c.t":"பூ",
  "und.pct":"வாய்ப்பு = {p} %",
  "p.ev":"நிகழ்ச்சிகள்","p.g":"g: B இன் விளைவுகள்","p.o":"o: A, B இரண்டிலும் உள்ள விளைவுகள்","v.kind":"A, B ஆகியவை","k.mx":"ஒன்றையொன்று விலக்கும், முழுமையான நிகழ்ச்சிகள்","k.me":"ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகள்","k.ex":"முழுமையான நிகழ்ச்சிகள்","k.no":"விலக்கும் நிகழ்ச்சிகளும் அல்ல, முழுமையானவையும் அல்ல","t5":"கூறுவெளி S = எல்லா {n} சம வாய்ப்பு விளைவுகளும்; நிகழ்ச்சி E அவற்றில் {f}, 'E அல்ல' மீதமுள்ள {nf}. E, 'E அல்ல' ஒன்றையொன்று விலக்குபவை (ஒருபோதும் சேர்ந்து நிகழா), முழுமையானவை (ஒன்று கட்டாயம் நிகழும்).","t5i":"f = 0 எனில் நிகழ்ச்சி இயலாதது: P = 0. கூறுவெளி S இல் இன்னும் {n} விளைவுகள் உள்ளன.","t5s":"f = n = {n} எனில் நிகழ்ச்சி உறுதியானது: அதுவே முழுக் கூறுவெளி S; எனவே P = 1.","t6":"நிகழ்தகவின் அடிக்கோள்கள்: ஒவ்வொரு நிகழ்ச்சிக்கும் 0 ≤ P(E) ≤ 1, P(S) = 1, ஒன்றையொன்று விலக்கும் A, B க்கு P(A ∪ B) = P(A) + P(B). இந்தப் பலகையின் ஒவ்வொரு விதியும் இந்த மூன்றிலிருந்தே வருகிறது.","tO1":"n = {n} விளைவுகளில் நிகழ்ச்சி A க்கு {f}, நிகழ்ச்சி B க்கு {g}, இரண்டிலும் (A ∩ B) {o} உள்ளன.","tO2":"கூட்டல் விதி: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}. பொதுப் பகுதியைக் கழியுங்கள்; இல்லையெனில் அது இருமுறை எண்ணப்படும்.","tOmx":"பொதுப் பகுதி இல்லை, எதுவும் விடுபடவில்லை: A, B ஒன்றையொன்று விலக்கும் முழுமையான நிகழ்ச்சிகள்; எனவே P(A ∪ B) = P(A) + P(B) = 1.","tOme":"A ∩ B வெற்று: A, B ஒன்றையொன்று விலக்குபவை; எனவே நேரடியாக P(A ∪ B) = P(A) + P(B).","tOex":"A ∪ B முழுக் கூறுவெளியையும் மூடுகிறது: நிகழ்ச்சிகள் முழுமையானவை; எனவே P(A ∪ B) = 1.","tOno":"A, B க்கு {o} பொது விளைவுகள் உள்ளன; எனவே அவை ஒன்றையொன்று விலக்குபவை அல்ல; சேர்ந்தும் எல்லா {n} விளைவுகளையும் மூடவில்லை; எனவே முழுமையானவையும் அல்ல.","c.or":"A: {f}, B: {g}, இரண்டும்: {o}","q1or":"பலகையில்: {n} சம வாய்ப்பு விளைவுகள்; நிகழ்ச்சி A க்கு {f}, நிகழ்ச்சி B க்கு {g}, இரண்டிலும் {o}. P(A ∪ B) ஐக் காண்க.","q5":"நன்கு கலைக்கப்பட்ட 52 சீட்டுகள் கொண்ட கட்டிலிருந்து ஒரு சீட்டு எடுக்கப்படுகிறது. அது {a} அல்லது {b} ஆக இருப்பதற்கான நிகழ்தகவு என்ன?","c1a":"ஹார்ட் சீட்டு","c1b":"ராஜா","c2a":"சிவப்புச் சீட்டு","c2b":"ராணி","c3a":"ஸ்பேட் சீட்டு","c3b":"படச் சீட்டு (ஜாக், ராணி, ராஜா)","c4a":"ஏஸ்","c4b":"ராஜா","c5a":"கருப்புச் சீட்டு","c5b":"படச் சீட்டு (ஜாக், ராணி, ராஜா)","q6":"{k} நாணயங்கள் ஒரே நேரத்தில் சுண்டப்படுகின்றன. கூறுவெளி S ஐ எழுதி, குறைந்தது ஒரு தலை விழும் நிகழ்தகவைக் காண்க.","s6a":"S இல் {N} சம வாய்ப்பு விளைவுகள்:","s6b":"{t} இல் மட்டும் தலை இல்லை; எனவே P = 1 − 1/{N}.","q7":"ஒரு பகடை உருட்டப்படுகிறது. A = இரட்டை எண், B = ஒற்றை எண், C = {c} இல் ஒன்று. எந்த நிகழ்ச்சி இணைகள் ஒன்றையொன்று விலக்குபவை, எந்த இணை முழுமையானது?","s7a":"A ∩ B வெற்று, A ∪ B முழுக் கூறுவெளி 1–6: A, B ஒன்றையொன்று விலக்கும் முழுமையான நிகழ்ச்சிகள்.","s7b":"A ∩ C: {ac}; B ∩ C: {bc}. இவை வெற்று அல்ல; எனவே அந்த இணைகள் ஒன்றையொன்று விலக்குபவை அல்ல.","a7":"A, B: ஒன்றையொன்று விலக்கும் முழுமையான நிகழ்ச்சிகள்; A, C மற்றும் B, C: விலக்குபவை அல்ல","q8":"A, B ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகள்; P(A) = {a}, P(B) = {b}. P(A ∪ B), P(A அல்ல), எதுவும் நிகழாத நிகழ்தகவு ஆகியவற்றைக் காண்க.","s8":"P(எதுவும் இல்லை)","und.or":"கூட்டல் விதி: P(A ∪ B)",
  "p.vw":"படம்","ex.tack":"📌 வரைபட ஊசி: தரவிலிருந்து மாதிரி","tack.lf":"முனை மேலே","tack.ln":"வீச்சுகள்","tack.lk":"தொடர் வீச்சுகள்",
  "t3.tack":"வரைபட ஊசி சமச்சீரானது அல்ல; எனவே அதன் இரண்டு விளைவுகளும் சமவாய்ப்பு அல்ல. தரவால் மாதிரி அமையுங்கள்: பலமுறை வீசி ஒப்பீட்டு நிகழ்வெண்ணைப் பயன்படுத்துங்கள்.",
  "t7.t":"விளைவுகள் அட்டவணை: {N} சமவாய்ப்பு இணைகள்; அவற்றில் {fv} இரு நிலைகளிலும் சாதகமானவை; எனவே P(இரண்டும்) = {fv}/{N} = {pp}.",
  "t7.r":"மர வரைபடம்: ஒவ்வொரு பாதையிலும் பெருக்குங்கள்: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}. நான்கு பாதைகளின் கூடுதல் 1.",
  "c.vt":"⊞ விளைவுகள் அட்டவணை (இரு நிலைகள்)","c.vr":"🌳 மர வரைபடம் (இரு நிலைகள்)","c.fv":"ஆம்","c.nf":"இல்லை","c.first":"முதல் நிலை →","c.second":"இரண்டாம் ↓","c.both":"இரண்டும்:","c.sum1":"எல்லாப் பாதைகளின் கூடுதல் {s}",
  "q9":"ஒரு பேருந்து {a} நிகழ்தகவுடன் தாமதம்; தனியாக ஒரு தொடர்வண்டி {b} நிகழ்தகவுடன் தாமதம். மர வரைபடத்தால் P(இரண்டும் நேரத்தில்), P(குறைந்தது ஒன்று தாமதம்) காண்க.","s9a":"நேரத்தில் = 1 − தாமதம்: P(பேருந்து நேரத்தில்) = {a}, P(தொடர்வண்டி நேரத்தில்) = {b}",
  "q10":"சுழல் அட்டை A யில் 1–3, சுழல் அட்டை B யில் 1–4, எல்லாம் சமவாய்ப்பு. விளைவுகள் அட்டவணை அமைத்து P(கூடுதல் = {s}) காண்க.","s10a":"அட்டவணையில் 3 × 4 = 12 சமவாய்ப்பு விளைவுகள்","s10b":"கூடுதல் {s}: {list} → {w} விளைவுகள்"
 },
 kn:{
  "sw.face1":"{x} ಮುಖ","sw.faceN":"{x} ಮುಖಗಳು","sw.side1":"{x} ಬದಿ","sw.sideN":"{x} ಬದಿಗಳು","sw.ball1":"{x} ಚೆಂಡು","sw.ballN":"{x} ಚೆಂಡುಗಳು","sw.time1":"{x} ಬಾರಿ","sw.timeN":"{x} ಬಾರಿ","sw.day1":"{x} ದಿನ","sw.dayN":"{x} ದಿನಗಳು","sw.ev1":"ಸಮಾನ ಸಾಧ್ಯತೆಯ ಫಲಿತಾಂಶಗಳು ಒಟ್ಟು {n}. ಅವುಗಳಲ್ಲಿ ಘಟನೆ A ನಡೆಯುವುವು {f}, ಘಟನೆ B ನಡೆಯುವುವು {g}, ಎರಡಕ್ಕೂ ಲೆಕ್ಕಕ್ಕೆ ಬರುವುದು {o}.","sw.evN":"ಸಮಾನ ಸಾಧ್ಯತೆಯ ಫಲಿತಾಂಶಗಳು ಒಟ್ಟು {n}. ಅವುಗಳಲ್ಲಿ ಘಟನೆ A ನಡೆಯುವುವು {f}, ಘಟನೆ B ನಡೆಯುವುವು {g}, ಎರಡಕ್ಕೂ ಲೆಕ್ಕಕ್ಕೆ ಬರುವುವು {o}.","sw.evIdea":"<b>ಸಂಭವನೀಯತೆ</b> = ಎಷ್ಟು ಸಾಧ್ಯತೆ, 0 (ಎಂದಿಗೂ ಇಲ್ಲ) ಯಿಂದ 1 (ಖಚಿತ) ವರೆಗೆ. \"A <b>ಅಥವಾ</b> B\" ಗಾಗಿ ಎರಡನ್ನೂ ಕೂಡಿಸಿ, ಆದರೆ ಸಾಮಾನ್ಯ ಭಾಗ ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾಗದಂತೆ ಅದನ್ನು ಕಳೆಯಿರಿ.","sw.evCalc":"({f} + {g} − {o}) ÷ {n} = {res}.","sw.meExh":"ಸಾಮಾನ್ಯ ಭಾಗ ಇಲ್ಲ, ಏನೂ ಹೊರಗುಳಿದಿಲ್ಲ: ಇವುಗಳಲ್ಲಿ ಒಂದು ನಡೆಯುವುದು <b>ಖಚಿತ</b> (ಸಂಭವನೀಯತೆ 1).","sw.me":"ಸಾಮಾನ್ಯ ಭಾಗ ಇಲ್ಲ: A ಮತ್ತು B ಎಂದಿಗೂ ಒಟ್ಟಿಗೆ ನಡೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನೇರವಾಗಿ ಕೂಡಿಸಿ.","sw.exh":"ಎರಡೂ ಸೇರಿ ಪ್ರತಿ ಫಲಿತಾಂಶವನ್ನೂ ಒಳಗೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ \"A ಅಥವಾ B\" <b>ಖಚಿತ</b>.","sw.share":"ಎರಡರಲ್ಲೂ ಸಾಮಾನ್ಯವಾಗಿರುವುವು {o}; ಕೆಲವು ಫಲಿತಾಂಶಗಳು ಯಾವುದರಲ್ಲೂ ಇಲ್ಲ.","sw.evTry":"ಪ್ರಯತ್ನಿಸಿ: ಸಾಮಾನ್ಯ ಭಾಗ o ಅನ್ನು 0 ಮಾಡಿ. ಉತ್ತರ ಕೇವಲ A + B.","sw.dice1":"ಒಂದು ದಾಳದಲ್ಲಿ ಇರುವುವು: {nF}; ಅವುಗಳಲ್ಲಿ ಗೆಲ್ಲಿಸುವುದು {f}. ನಾವು ಉರುಳಿಸುವುದು {kT}; ಪ್ರತಿ ಬಾರಿಯೂ ಗೆಲ್ಲಬೇಕು.","sw.diceN":"ಒಂದು ದಾಳದಲ್ಲಿ ಇರುವುವು: {nF}; ಅವುಗಳಲ್ಲಿ ಗೆಲ್ಲಿಸುವುವು {f}. ನಾವು ಉರುಳಿಸುವುದು {kT}; ಪ್ರತಿ ಬಾರಿಯೂ ಗೆಲ್ಲಬೇಕು.","sw.coin":"ಒಂದು ನಾಣ್ಯದಲ್ಲಿ ಇರುವುವು: {nS}; ನಮಗೆ ತಲೆ ಬೇಕು (ಅವುಗಳಲ್ಲಿ {f}). ಸತತವಾಗಿ ಚಿಮ್ಮುವುದು {kT}.","sw.bag":"ಒಂದು ಚೀಲದಲ್ಲಿ ಇರುವುವು: {nB}; ಅವುಗಳಲ್ಲಿ ಕೆಂಪು {f}.","sw.draw1":"ನಾವು ಒಂದು ಚೆಂಡನ್ನು ತೆಗೆಯುತ್ತೇವೆ.","sw.drawK":"ನಾವು ಒಟ್ಟು {k} ಬಾರಿ ತೆಗೆಯುತ್ತೇವೆ, ಪ್ರತಿ ಬಾರಿ ಚೆಂಡನ್ನು ಹಿಂದಕ್ಕೆ ಹಾಕುತ್ತೇವೆ.","sw.rain":"ಇಂತಹ ದಿನಗಳು ಒಟ್ಟು {n}; ಅವುಗಳಲ್ಲಿ ಮಳೆ ಬಂದದ್ದು {f} ದಿನ. ಸತತ {kD} ಆದರೆ?","sw.tack":"ಒಂದು ಡ್ರಾಯಿಂಗ್ ಪಿನ್ ಅನ್ನು ಒಟ್ಟು {n} ಬಾರಿ ಚಿಮ್ಮಿದಾಗ, ಮೊನೆ ಮೇಲಾಗಿ ಬಿದ್ದದ್ದು {f} ಬಾರಿ. ಅದು ಸಮಮಿತಿಯಲ್ಲ, ಆದ್ದರಿಂದ ಈ ದತ್ತಾಂಶವನ್ನೇ ನಮ್ಮ ಅಂದಾಜಾಗಿ (ಮಾದರಿಯಾಗಿ) ಬಳಸುತ್ತೇವೆ.","sw.ideaData":"<b>ಸಂಭವನೀಯತೆ</b> = ಎಷ್ಟು ಸಾಧ್ಯತೆ, 0 (ಎಂದಿಗೂ ಇಲ್ಲ) ಯಿಂದ 1 (ಖಚಿತ) ವರೆಗೆ. ದತ್ತಾಂಶದಿಂದ ಅಂದಾಜು ಮಾಡುತ್ತೇವೆ: ನಡೆದ ಬಾರಿಗಳು ÷ ಒಟ್ಟು ಪ್ರಯತ್ನಗಳು (<b>ಸಾಪೇಕ್ಷ ಆವರ್ತನ</b>).","sw.idea":"<b>ಸಂಭವನೀಯತೆ</b> = ಎಷ್ಟು ಸಾಧ್ಯತೆ, 0 (ಎಂದಿಗೂ ಇಲ್ಲ) ಯಿಂದ 1 (ಖಚಿತ) ವರೆಗೆ: ಅನುಕೂಲಕರ ಫಲಿತಾಂಶಗಳು ÷ ಸಮಾನ ಸಾಧ್ಯತೆಯ ಎಲ್ಲಾ ಫಲಿತಾಂಶಗಳು.","sw.p0":"{f} ÷ {n} = <b>0</b>: ಇದು <b>ಅಸಾಧ್ಯ</b>.","sw.p1":"{f} ÷ {n} = <b>1</b>: ಇದು <b>ಖಚಿತ</b>.","sw.pP":"{f} ÷ {n} = {fr} {ap} <b>{P3}</b>, ಸುಮಾರು {pc}%. ಇದು <b>ನಡೆಯದಿರುವ</b> ಸಂಭವನೀಯತೆ 1 − {P3} = {Q}.","sw.mult3":"{fr} × {fr} × … (ಒಟ್ಟು {k} ಬಾರಿ)","sw.row":"ಸತತ {k} ಬಾರಿ: ಪ್ರತಿ ಪ್ರಯತ್ನವೂ <b>ಸ್ವತಂತ್ರ</b> (ಅದಕ್ಕೆ ಹಿಂದಿನದು ನೆನಪಿರುವುದಿಲ್ಲ), ಆದ್ದರಿಂದ ಗುಣಿಸಿ: {mult} = {exact}<b>{Pk}</b>.","sw.rowA":"ಸತತ {k} ಬಾರಿ: ಪ್ರತಿ ಪ್ರಯತ್ನವೂ <b>ಸ್ವತಂತ್ರ</b> (ಅದಕ್ಕೆ ಹಿಂದಿನದು ನೆನಪಿರುವುದಿಲ್ಲ), ಆದ್ದರಿಂದ ಗುಣಿಸಿ: {mult} = ಸುಮಾರು <b>{Pk}</b>.","sw.table":"ಕೋಷ್ಟಕದಲ್ಲಿ ಎರಡು ಪ್ರಯತ್ನಗಳ ಎಲ್ಲಾ ಜೋಡಿಗಳಿವೆ: {N}. ಎರಡೂ ಬಾರಿ \"ಹೌದು\" ಆದವು {ff}: {ff}/{N} ≈ {pp}.","sw.tree":"ವೃಕ್ಷ ಚಿತ್ರದಲ್ಲಿ ಪ್ರತಿ ಕೊಂಬೆಯ ಉದ್ದಕ್ಕೂ ಗುಣಿಸಿ: ಹೌದು-ಹೌದು = {pp}. ನಾಲ್ಕೂ ಕೊಂಬೆಗಳ ಮೊತ್ತ 1.","sw.expect":"100 ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಸುಮಾರು {e} ನಿರೀಕ್ಷಿಸುತ್ತೇವೆ; ಫಲಕದ ಅನುಕರಣೆಯಲ್ಲಿ ಬಂದದ್ದು {s}. ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಇನ್ನಷ್ಟು ಹತ್ತಿರವಾಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: k ಹೆಚ್ಚಿಸಿ. ಸತತವಾಗಿ ಹಲವು ಬಾರಿ ಗೆಲ್ಲುವುದು ಬೇಗನೆ ಅಸಂಭವವಾಗುತ್ತದೆ.",
  "name":"ಸಂಭವನೀಯತೆ",
  "fsub":"f = ಅನುಕೂಲಕರ ಫಲಿತಾಂಶಗಳು, n = ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು; ಸ್ವತಂತ್ರ ಘಟನೆಗಳು: P(A ಮತ್ತು B) = P(A) × P(B)",
  "idea":"ಒಂದು ಘಟನೆ ನಡೆಯುವ ಸಾಧ್ಯತೆಯನ್ನು ಸಂಭವನೀಯತೆ ಅಳೆಯುತ್ತದೆ: 0 (ಅಸಾಧ್ಯ) ಯಿಂದ 1 (ಖಚಿತ) ವರೆಗೆ.",
  "p.f":"f: ಅನುಕೂಲಕರ ಫಲಿತಾಂಶಗಳು","p.n":"n: ಒಟ್ಟು ಫಲಿತಾಂಶಗಳು","p.k":"k: ಸತತವಾಗಿ ಎಷ್ಟು ಬಾರಿ",
  "ex.dice":"🎲 ದಾಳದ ಆಟ","ex.coin":"🪙 ನಾಣ್ಯ ಚಿಮ್ಮುವುದು","ex.bag":"🔴 ಚೀಲದಿಂದ ಬಣ್ಣದ ಚೆಂಡುಗಳು","ex.rain":"🌧️ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ: ಮಳೆಯ ಸಾಧ್ಯತೆ",
  "dice.lf":"ಅನುಕೂಲಕರ ಮುಖಗಳು","dice.ln":"ಮುಖಗಳು","dice.lk":"ಸತತ ಎಸೆತಗಳು",
  "coin.lf":"ಅನುಕೂಲಕರ ಬದಿಗಳು","coin.ln":"ನಾಣ್ಯದ ಬದಿಗಳು","coin.lk":"ಸತತ ಚಿಮ್ಮುವಿಕೆಗಳು",
  "bag.lf":"ಕೆಂಪು ಚೆಂಡುಗಳು","bag.ln":"ಚೀಲದಲ್ಲಿನ ಚೆಂಡುಗಳು","bag.lk":"ತೆಗೆಯುವಿಕೆ (ಮರಳಿ ಇಟ್ಟು)",
  "rain.lf":"100 ರಲ್ಲಿ ಮಳೆಯ ದಿನಗಳು","rain.ln":"ಇಂತಹ ದಿನಗಳು","rain.lk":"ಸತತ ದಿನಗಳು",
  "v.P":"P (ಒಂದು ಪ್ರಯತ್ನ)","v.pc":"ಶೇಕಡಾದಲ್ಲಿ","v.not":"P(ನಡೆಯದು) = 1 − P","v.Pk":"P(ಸತತ {k})","v.exp":"100 ಪ್ರಯತ್ನಗಳಲ್ಲಿ ನಿರೀಕ್ಷೆ","v.sim":"ಅನುಕರಣೆ: 100 ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಯಶಸ್ಸು",
  "t1":"P = ಅನುಕೂಲಕರ ÷ ಒಟ್ಟು = {f} ÷ {n} ≈ {P} (ಸುಮಾರು {pc} %).",
  "t2":"ಸ್ವತಂತ್ರ ಘಟನೆಗಳ ಸಂಭವನೀಯತೆಗಳನ್ನು ಗುಣಿಸಬೇಕು: ಸತತ {k} ಬಾರಿ → {P}^{k} ≈ {Pk}. ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೂ ಹಿಂದಿನದು ನೆನಪಿರುವುದಿಲ್ಲ.",
  "t2.one":"ಘಟನೆ ನಡೆಯದಿರುವ ಸಂಭವನೀಯತೆ 1 − P = {q}; P ಮತ್ತು 1 − P ಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 1.",
  "t3.dice":"ಕೇಳಿ: 3 ಕ್ಕಿಂತ 6 ಬೀಳುವುದು ಕಷ್ಟವೇ? (ಇಲ್ಲ: ಪ್ರತಿ ಮುಖಕ್ಕೂ 1/6. ನಮಗೆ ಬೇಕಾಗಿದ್ದ 6 ಗಳು ಮಾತ್ರ ನೆನಪಿರುತ್ತವೆ.)",
  "t3.coin":"ಕೇಳಿ: ಸತತ 3 ಬಾರಿ ತಲೆ ಬಿದ್ದ ಮೇಲೆ ಈಗ ಬಾಲ \"ಬೀಳಲೇಬೇಕೇ\"? (ಇಲ್ಲ: ನಾಣ್ಯಕ್ಕೆ ನೆನಪಿಲ್ಲ; ಈಗಲೂ 1/2.)",
  "t3.bag":"ಕೇಳಿ: ಮೊದಲ ಚೆಂಡನ್ನು ಮರಳಿ ಇಡದಿದ್ದರೆ ಮುಂದಿನ ಸಂಭವನೀಯತೆ ಬದಲಾಗುತ್ತದೆಯೇ? (ಹೌದು: ಒಂದು ಚೆಂಡು ಕಡಿಮೆಯಾಯಿತು.)",
  "t3.rain":"ಕೇಳಿ: 70 % ಮಳೆಯ ಸಾಧ್ಯತೆ ಎಂದರೆ ಏನು? (ಇಂತಹ ಅನೇಕ ದಿನಗಳಲ್ಲಿ 100 ಕ್ಕೆ ಸುಮಾರು 70 ದಿನ ಮಳೆ ಬಂತು.)",
  "t4":"100 ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಸುಮಾರು 100 × {Pk} ≈ {e} ನಿರೀಕ್ಷಿಸುತ್ತೇವೆ; ಅನುಕರಣೆಯಲ್ಲಿ {s} ಬಂದವು. ಪ್ರಯತ್ನಗಳು ಹೆಚ್ಚಿದಂತೆ ಅನುಪಾತ P ಗೆ ಹತ್ತಿರವಾಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳಲ್ಲಿ {f} ಅನುಕೂಲಕರ. ಒಂದು ಪ್ರಯತ್ನಕ್ಕೆ ಮತ್ತು ಸತತ {k} ಪ್ರಯತ್ನಗಳಿಗೆ P ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.one":"ಫಲಕದಲ್ಲಿ: {n} ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳಲ್ಲಿ {f} ಅನುಕೂಲಕರ. P ಮತ್ತು ಘಟನೆ ನಡೆಯದಿರುವ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಎರಡು ದಾಳಗಳನ್ನು ಉರುಳಿಸಲಾಗಿದೆ. ಮೊತ್ತ {s} ಬರುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s2a":"6 × 6 = 36 ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು","s2b":"{s} ಬರುವ ವಿಧಗಳು: {list} → {w} ವಿಧಗಳು",
  "q3":"ಒಂದು ಚೀಲದಲ್ಲಿ {r} ಕೆಂಪು, {g} ಹಸಿರು ಮತ್ತು {b} ನೀಲಿ ಚೆಂಡುಗಳಿವೆ. ಯಾದೃಚ್ಛಿಕವಾಗಿ ಒಂದು ಚೆಂಡು ತೆಗೆಯಲಾಗಿದೆ. ಅದು ಕೆಂಪು ಅಲ್ಲದಿರುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s3a":"ಒಟ್ಟು = {r} + {g} + {b} = {T}","s3b":"P(ಕೆಂಪು ಅಲ್ಲ) = 1 − {r}/{T} = {nr}/{T}",
  "q4":"ಎರಡು ದಿನಗಳಲ್ಲಿ ಪ್ರತಿದಿನ ಮಳೆಯ ಸಾಧ್ಯತೆ {p} % (ಸ್ವತಂತ್ರವಾಗಿ). ಯಾವ ದಿನವೂ ಮಳೆ ಬಾರದಿರುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s4a":"P(ಒಂದು ದಿನ ಮಳೆ ಇಲ್ಲ) = 1 − {p}/100 = {q}","s4b":"ಎರಡೂ ದಿನ ಒಣ: {q} × {q} = {qq}","a4":"{qq} = {pc} %",
  "c.fav":"ಅನುಕೂಲಕರ: {n} ರಲ್ಲಿ {f}","c.rep":"× ಸತತ {k} ಬಾರಿ","c.exp":"100 ರಲ್ಲಿ ನಿರೀಕ್ಷೆ: ≈ {e}","c.sim":"{d} ಪ್ರಯತ್ನ: {s} ಯಶಸ್ಸು","c.h":"ತಲೆ","c.t":"ಬಾಲ",
  "und.pct":"ಸಾಧ್ಯತೆ = {p} %",
  "p.ev":"ಘಟನೆಗಳು","p.g":"g: B ಯ ಫಲಿತಾಂಶಗಳು","p.o":"o: A ಮತ್ತು B ಎರಡರಲ್ಲೂ ಇರುವ ಫಲಿತಾಂಶಗಳು","v.kind":"A ಮತ್ತು B","k.mx":"ಪರಸ್ಪರ ವರ್ಜಿತ ಮತ್ತು ಪೂರ್ಣ","k.me":"ಪರಸ್ಪರ ವರ್ಜಿತ","k.ex":"ಪೂರ್ಣ ಘಟನೆಗಳು","k.no":"ವರ್ಜಿತವೂ ಅಲ್ಲ, ಪೂರ್ಣವೂ ಅಲ್ಲ","t5":"ಮಾದರಿ ಆವರಣ S = ಎಲ್ಲ {n} ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು; ಘಟನೆ E ಅವುಗಳಲ್ಲಿ {f}, 'E ಅಲ್ಲ' ಉಳಿದ {nf}. E ಮತ್ತು 'E ಅಲ್ಲ' ಪರಸ್ಪರ ವರ್ಜಿತ (ಎಂದೂ ಒಟ್ಟಿಗೆ ಆಗವು) ಮತ್ತು ಪೂರ್ಣ (ಒಂದು ಖಂಡಿತ ಆಗುತ್ತದೆ).","t5i":"f = 0 ಆದರೆ ಘಟನೆ ಅಸಾಧ್ಯ: P = 0. ಮಾದರಿ ಆವರಣ S ನಲ್ಲಿ ಇನ್ನೂ {n} ಫಲಿತಾಂಶಗಳಿವೆ.","t5s":"f = n = {n} ಆದರೆ ಘಟನೆ ನಿಶ್ಚಿತ: ಅದೇ ಪೂರ್ಣ ಮಾದರಿ ಆವರಣ S, ಆದ್ದರಿಂದ P = 1.","t6":"ಸಂಭವನೀಯತೆಯ ಸ್ವಯಂಸಿದ್ಧಗಳು: ಪ್ರತಿ ಘಟನೆಗೆ 0 ≤ P(E) ≤ 1, P(S) = 1, ಮತ್ತು ಪರಸ್ಪರ ವರ್ಜಿತ A, B ಗೆ P(A ∪ B) = P(A) + P(B). ಈ ಫಲಕದ ಪ್ರತಿ ನಿಯಮವೂ ಈ ಮೂರರಿಂದಲೇ ಬರುತ್ತದೆ.","tO1":"n = {n} ಫಲಿತಾಂಶಗಳಲ್ಲಿ ಘಟನೆ A ಗೆ {f}, ಘಟನೆ B ಗೆ {g}, ಎರಡರಲ್ಲೂ (A ∩ B) {o} ಇವೆ.","tO2":"ಸಂಕಲನ ನಿಯಮ: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {pa} + {pb} − {pab} = {p} ≈ {pp}. ಸಾಮಾನ್ಯ ಭಾಗವನ್ನು ಕಳೆಯಿರಿ, ಇಲ್ಲದಿದ್ದರೆ ಅದು ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾಗುತ್ತದೆ.","tOmx":"ಸಾಮಾನ್ಯ ಭಾಗವಿಲ್ಲ, ಯಾವುದೂ ಬಿಟ್ಟುಹೋಗಿಲ್ಲ: A ಮತ್ತು B ಪರಸ್ಪರ ವರ್ಜಿತ ಮತ್ತು ಪೂರ್ಣ, ಆದ್ದರಿಂದ P(A ∪ B) = P(A) + P(B) = 1.","tOme":"A ∩ B ಖಾಲಿ: A ಮತ್ತು B ಪರಸ್ಪರ ವರ್ಜಿತ, ಆದ್ದರಿಂದ ನೇರವಾಗಿ P(A ∪ B) = P(A) + P(B).","tOex":"A ∪ B ಪೂರ್ಣ ಮಾದರಿ ಆವರಣವನ್ನು ಆವರಿಸುತ್ತದೆ: ಘಟನೆಗಳು ಪೂರ್ಣ, ಆದ್ದರಿಂದ P(A ∪ B) = 1.","tOno":"A ಮತ್ತು B ಗೆ {o} ಸಾಮಾನ್ಯ ಫಲಿತಾಂಶಗಳಿವೆ, ಆದ್ದರಿಂದ ಅವು ಪರಸ್ಪರ ವರ್ಜಿತವಲ್ಲ; ಒಟ್ಟಾಗಿಯೂ ಎಲ್ಲ {n} ಫಲಿತಾಂಶಗಳನ್ನು ಆವರಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪೂರ್ಣವೂ ಅಲ್ಲ.","c.or":"A: {f}, B: {g}, ಎರಡೂ: {o}","q1or":"ಫಲಕದಲ್ಲಿ: {n} ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು; ಘಟನೆ A ಗೆ {f}, ಘಟನೆ B ಗೆ {g}, ಎರಡರಲ್ಲೂ {o}. P(A ∪ B) ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"ಚೆನ್ನಾಗಿ ಕಲಸಿದ 52 ಎಲೆಗಳ ಕಟ್ಟಿನಿಂದ ಒಂದು ಎಲೆ ತೆಗೆಯಲಾಗುತ್ತದೆ. ಅದು {a} ಅಥವಾ {b} ಆಗುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?","c1a":"ಹಾರ್ಟ್ ಎಲೆ","c1b":"ರಾಜ","c2a":"ಕೆಂಪು ಎಲೆ","c2b":"ರಾಣಿ","c3a":"ಸ್ಪೇಡ್ ಎಲೆ","c3b":"ಚಿತ್ರದ ಎಲೆ (ಜಾಕ್, ರಾಣಿ, ರಾಜ)","c4a":"ಏಸ್","c4b":"ರಾಜ","c5a":"ಕಪ್ಪು ಎಲೆ","c5b":"ಚಿತ್ರದ ಎಲೆ (ಜಾಕ್, ರಾಣಿ, ರಾಜ)","q6":"{k} ನಾಣ್ಯಗಳನ್ನು ಒಟ್ಟಿಗೆ ಚಿಮ್ಮಲಾಗುತ್ತದೆ. ಮಾದರಿ ಆವರಣ S ಬರೆದು, ಕನಿಷ್ಠ ಒಂದು ತಲೆ ಬೀಳುವ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s6a":"S ನಲ್ಲಿ {N} ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು:","s6b":"{t} ನಲ್ಲಿ ಮಾತ್ರ ತಲೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ P = 1 − 1/{N}.","q7":"ಒಂದು ದಾಳ ಎಸೆಯಲಾಗುತ್ತದೆ. A = ಸಮ ಸಂಖ್ಯೆ, B = ಬೆಸ ಸಂಖ್ಯೆ, C = {c} ಯಲ್ಲಿ ಒಂದು. ಯಾವ ಘಟನೆಗಳ ಜೋಡಿಗಳು ಪರಸ್ಪರ ವರ್ಜಿತ, ಯಾವ ಜೋಡಿ ಪೂರ್ಣ?","s7a":"A ∩ B ಖಾಲಿ ಮತ್ತು A ∪ B ಪೂರ್ಣ ಮಾದರಿ ಆವರಣ 1–6: A ಮತ್ತು B ಪರಸ್ಪರ ವರ್ಜಿತ ಮತ್ತು ಪೂರ್ಣ.","s7b":"A ∩ C: {ac}; B ∩ C: {bc}. ಇವು ಖಾಲಿಯಲ್ಲ, ಆದ್ದರಿಂದ ಆ ಜೋಡಿಗಳು ಪರಸ್ಪರ ವರ್ಜಿತವಲ್ಲ.","a7":"A, B: ಪರಸ್ಪರ ವರ್ಜಿತ ಮತ್ತು ಪೂರ್ಣ; A, C ಮತ್ತು B, C: ಪರಸ್ಪರ ವರ್ಜಿತವಲ್ಲ","q8":"A ಮತ್ತು B ಪರಸ್ಪರ ವರ್ಜಿತ ಘಟನೆಗಳು, P(A) = {a}, P(B) = {b}. P(A ∪ B), P(A ಅಲ್ಲ) ಮತ್ತು ಯಾವುದೂ ಆಗದ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s8":"P(ಯಾವುದೂ ಅಲ್ಲ)","und.or":"ಸಂಕಲನ ನಿಯಮ: P(A ∪ B)",
  "p.vw":"ಚಿತ್ರ","ex.tack":"📌 ಡ್ರಾಯಿಂಗ್ ಪಿನ್: ದತ್ತಾಂಶದಿಂದ ಮಾದರಿ","tack.lf":"ಮೊನೆ ಮೇಲೆ","tack.ln":"ಎಸೆತಗಳು","tack.lk":"ಸತತ ಎಸೆತಗಳು",
  "t3.tack":"ಡ್ರಾಯಿಂಗ್ ಪಿನ್ ಸಮಮಿತವಲ್ಲ; ಆದ್ದರಿಂದ ಅದರ ಎರಡು ಫಲಿತಾಂಶಗಳು ಸಮಸಂಭವವಲ್ಲ. ದತ್ತಾಂಶದಿಂದ ಮಾದರಿ ಮಾಡಿ: ಹಲವು ಬಾರಿ ಎಸೆದು ಸಾಪೇಕ್ಷ ಆವರ್ತನ ಬಳಸಿ.",
  "t7.t":"ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ: {N} ಸಮಸಂಭವ ಜೋಡಿಗಳು; ಅವುಗಳಲ್ಲಿ {fv} ಎರಡೂ ಹಂತಗಳಲ್ಲಿ ಅನುಕೂಲ; ಆದ್ದರಿಂದ P(ಎರಡೂ) = {fv}/{N} = {pp}.",
  "t7.r":"ವೃಕ್ಷ ನಕ್ಷೆ: ಪ್ರತಿ ಮಾರ್ಗದಲ್ಲಿ ಗುಣಿಸಿ: P × P = {pp}, P × (1 − P) = {pq}, (1 − P) × (1 − P) = {qq}. ನಾಲ್ಕು ಮಾರ್ಗಗಳ ಮೊತ್ತ 1.",
  "c.vt":"⊞ ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ (ಎರಡು ಹಂತ)","c.vr":"🌳 ವೃಕ್ಷ ನಕ್ಷೆ (ಎರಡು ಹಂತ)","c.fv":"ಹೌದು","c.nf":"ಇಲ್ಲ","c.first":"ಮೊದಲ ಹಂತ →","c.second":"ಎರಡನೇ ↓","c.both":"ಎರಡೂ:","c.sum1":"ಎಲ್ಲ ಮಾರ್ಗಗಳ ಮೊತ್ತ {s}",
  "q9":"ಒಂದು ಬಸ್ {a} ಸಂಭವನೀಯತೆಯಿಂದ ತಡ; ಪ್ರತ್ಯೇಕವಾಗಿ ಒಂದು ರೈಲು {b} ಸಂಭವನೀಯತೆಯಿಂದ ತಡ. ವೃಕ್ಷ ನಕ್ಷೆಯಿಂದ P(ಎರಡೂ ಸಮಯಕ್ಕೆ) ಮತ್ತು P(ಕನಿಷ್ಠ ಒಂದು ತಡ) ಕಂಡುಹಿಡಿಯಿರಿ.","s9a":"ಸಮಯಕ್ಕೆ = 1 − ತಡ: P(ಬಸ್ ಸಮಯಕ್ಕೆ) = {a}, P(ರೈಲು ಸಮಯಕ್ಕೆ) = {b}",
  "q10":"ತಿರುಗುಚಕ್ರ A ಯಲ್ಲಿ 1–3, ತಿರುಗುಚಕ್ರ B ಯಲ್ಲಿ 1–4, ಎಲ್ಲವೂ ಸಮಸಂಭವ. ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ ಮಾಡಿ P(ಮೊತ್ತ = {s}) ಕಂಡುಹಿಡಿಯಿರಿ.","s10a":"ಕೋಷ್ಟಕದಲ್ಲಿ 3 × 4 = 12 ಸಮಸಂಭವ ಫಲಿತಾಂಶಗಳು","s10b":"ಮೊತ್ತ {s}: {list} → {w} ಫಲಿತಾಂಶಗಳು"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["tree diagram","table of outcomes","probability","chance","likely","odds","random","outcome","favourable","favorable","in a row","addition rule","mutually exclusive","sample space","exhaustive events"],
    ex:{tack:["thumbtack","drawing pin","push pin","point up"],dice:["dice","die ","roll","ludo"],coin:["coin","toss","heads","tails","flip"],bag:["bag","balls","marble","draw"],rain:["rain","forecast","weather"]},
    vtree:["tree diagram","probability tree"],vtab:["table of outcomes","outcome table","6 x 6 table","6 by 6 table"],param:{k:["tries","times"]},
    rep:["time","tries","try","roll","toss","flip","draw","days","day ","go "],tot:["balls","marbles","faces","sides","cards","outcomes"],total:["total","altogether","in all"],
    fav:["red","blue","green","yellow","white","black","favourable","favorable"],pct:["percent","per cent"],pctb:[],split:["with","and"],orw:["addition rule","a or b","either a or b"]},
  es:{law:["diagrama de árbol","tabla de resultados","probabilidad","azar","posibilidad","regla de la suma","mutuamente excluyentes","espacio muestral"],
    ex:{tack:["chincheta"],dice:["dado","dados"],coin:["moneda","caras","cruz","sello","águila"],bag:["bolsa","bolas","canicas"],rain:["lluvia","pronóstico","clima"]},
    vtree:["diagrama de árbol"],vtab:["tabla de resultados"],param:{k:["veces","intentos"]},
    rep:["veces","tiradas","lanzamientos","días","dias","seguidas"],tot:["bolas","canicas","caras del","resultados"],total:["en total","total"],
    fav:["roja","rojas","azul","verde","amarilla","blanca","negra","favorable"],pct:["por ciento"],pctb:[],split:["con","y"],orw:["regla de la suma","a o b"]},
  hi:{law:["वृक्ष आरेख","परिणाम सारणी","प्रायिकता","संभावना","मौका","योग नियम","परस्पर अपवर्जी","प्रतिदर्श समष्टि"],
    ex:{tack:["ड्राइंग पिन"],dice:["पासा","पासे","पासों"],coin:["सिक्का","सिक्के","उछाल"],bag:["थैला","थैले","गेंदें","कंचे"],rain:["बारिश","वर्षा","मौसम","पूर्वानुमान"]},
    vtree:["वृक्ष आरेख"],vtab:["परिणाम सारणी"],param:{k:["बार"]},
    rep:["बार","दिन"],tot:["गेंद","कंचे","फलक","परिणाम"],total:["कुल"],
    fav:["लाल","नीली","नीले","हरी","हरे","पीली","सफ़ेद","काली","अनुकूल"],pct:["प्रतिशत","फ़ीसदी"],pctb:[],split:["और"],orw:["योग नियम"]},
  te:{law:["వృక్ష చిత్ర","ఫలితాల పట్టిక","సంభావ్యత","అవకాశం","సంకలన నియమ","పరస్పర వర్జిత","నమూనా ఆవరణం"],
    ex:{tack:["డ్రాయింగ్ పిన్"],dice:["పాచిక","డైస్"],coin:["నాణెం","నాణేన్ని","నాణెము","బొరుసు"],bag:["సంచి","బంతులు","బంతుల"],rain:["వర్షం","వర్ష","వాతావరణ"]},
    vtree:["వృక్ష చిత్ర"],vtab:["ఫలితాల పట్టిక"],param:{k:["సార్లు"]},
    rep:["సార్లు","సారి","రోజులు","రోజు"],tot:["బంతు","ముఖాలు","ఫలితాలు"],total:["మొత్తం"],
    fav:["ఎరుపు","ఎర్ర","నీలం","నీలి","ఆకుపచ్చ","పసుపు","తెల్ల","నల్ల","అనుకూల"],pct:["శాతం"],pctb:[],split:["మరియు"],orw:["సంకలన నియమ"]},
  ta:{law:["மர வரைபட","விளைவுகள் அட்டவணை","நிகழ்தகவு","வாய்ப்பு","கூட்டல் விதி","ஒன்றையொன்று விலக்கும்","கூறுவெளி"],
    ex:{tack:["வரைபட ஊசி"],dice:["பகடை","தாயக்கட்டை"],coin:["நாணய","சுண்டு"],bag:["பையில்","பையி","பந்துகள்","பந்துக"],rain:["மழை","வானிலை","முன்னறிவிப்பு"]},
    vtree:["மர வரைபட"],vtab:["விளைவுகள் அட்டவணை"],param:{k:["முறை"]},
    rep:["முறை","நாள்","நாட்கள்"],tot:["பந்து","முகங்கள்","விளைவுகள்"],total:["மொத்த"],
    fav:["சிவப்பு","நீல","பச்சை","மஞ்சள்","வெள்ளை","கருப்பு","சாதகமான"],pct:["சதவீத"],pctb:[],split:["மற்றும்"],orw:["கூட்டல் விதி"]},
  kn:{law:["ವೃಕ್ಷ ನಕ್ಷೆ","ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ","ಸಂಭವನೀಯತೆ","ಸಾಧ್ಯತೆ","ಸಂಕಲನ ನಿಯಮ","ಪರಸ್ಪರ ವರ್ಜಿತ","ಮಾದರಿ ಆವರಣ"],
    ex:{tack:["ಡ್ರಾಯಿಂಗ್ ಪಿನ್"],dice:["ದಾಳ"],coin:["ನಾಣ್ಯ","ಚಿಮ್ಮು"],bag:["ಚೀಲ","ಚೆಂಡುಗಳು"],rain:["ಮಳೆ","ಹವಾಮಾನ","ಮುನ್ಸೂಚನೆ"]},
    vtree:["ವೃಕ್ಷ ನಕ್ಷೆ"],vtab:["ಫಲಿತಾಂಶ ಕೋಷ್ಟಕ"],param:{k:["ಬಾರಿ"]},
    rep:["ಬಾರಿ","ದಿನ"],tot:["ಚೆಂಡು","ಮುಖಗಳು","ಫಲಿತಾಂಶ"],total:["ಒಟ್ಟು"],
    fav:["ಕೆಂಪು","ನೀಲಿ","ಹಸಿರು","ಹಳದಿ","ಬಿಳಿ","ಕಪ್ಪು","ಅನುಕೂಲ"],pct:["ಶೇಕಡ"],pctb:["ಶೇಕಡ","ಶೇ."],split:["ಮತ್ತು"],orw:["ಸಂಕಲನ ನಿಯಮ"]}
}
});
})(window.TB);
