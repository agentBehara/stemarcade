// Bits and Bytes: binary numbers, encoding text, images and sound, compression — STEM Arcade Teacher Board topic. One file = one topic.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='bits', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const bin=(n,b)=>{ let s=''; for(let k=b-1;k>=0;k--) s+=(Math.floor(n/Math.pow(2,k))%2); return s; };
const groups=s=>s.replace(/(.{4})(?=.)/g,'$1 ');
// 'signed': the 8-bit pattern n read in two's complement (−128 … 127); 'parity': 7 data bits of n + an even-parity bit, bit (b − 1) mod 8 flipped by noise
const sgn8=n=>n>=128?n-256:n, flip=s=>s.split('').map(ch=>ch==='1'?'0':'1').join(''), ones=s=>s.split('').filter(ch=>ch==='1').length;
const parOf=(n,b)=>{ const d=bin(n%128,7), pb=ones(d)%2, sent=d+pb, k=(Math.max(1,b)-1)%8, got=sent.split('').map((ch,i)=>i===k?(ch==='1'?'0':'1'):ch).join(''); return {d,pb,sent,k,got,ok:ones(got)%2===0}; };
TB.topic({
id:ID, subj:'math', ord:122, short:'2ᵇ',
hint:[],
route:[{kw:'bt',s:10},{re:"two.?s complement|complemento a dos|parity (bit|check)|bit de paridad|even parity|odd parity|दो का पूरक|समता बिट|రెండు పూరక|సమతా బిట్|இரண்டின் நிரப்பி|சமநிலை பிட்|ಎರಡರ ಪೂರಕ|ಸಮತಾ ಬಿಟ್",s:30}],
formula:'n = Σ bₖ × 2ᵏ   ·   b → 2ᵇ',
params:{ n:{l:'p.n',u:'',min:0,max:255,step:1}, b:{l:'p.b',u:'',min:1,max:24,step:1} },
examples:[
  {id:'bulbs',set:{n:13,b:8}},
  {id:'text',set:{n:65,b:8}},
  {id:'pixel',set:{n:200,b:24}},
  {id:'sound',set:{n:100,b:16}},
  {id:'compress',set:{n:12,b:8}},
  {id:'signed',set:{n:200,b:8}},
  {id:'parity',set:{n:77,b:3}}
],
calc(p){ const n=Math.round(clamp(+p.n||0,0,255)), b=Math.round(clamp(+p.b||1,1,24)), V=Math.pow(2,b), fit=n<V, m=n%V;
  const img=1920*1080*b/8/1e6, snd=44100*b/8*60/1e6, raw=Math.max(1,n)*b, rle=8+b;
  return {n,b,V,fit,m,bits:bin(m,b),img,snd,raw,rle,ratio:raw/rle}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='signed'){ const s=bin(r.n,8), v=sgn8(r.n); return [[tx('v.pat'),groups(s)],[tx('v.uns'),fmt(r.n)],[tx('v.tc'),fmt(v)],['−('+fmt(v)+')',v===-128?tx('c.ovf'):groups(bin((256-r.n)%256,8))],[tx('v.range'),'−128 … 127']]; }
  if(id==='parity'){ const P=parOf(r.n,r.b); return [[tx('v.data'),P.d+' ('+fmt(r.n%128)+')'],[tx('v.pb'),String(P.pb)],[tx('v.sent'),groups(P.sent)],[tx('v.got'),groups(P.got)],[tx('v.chk'),tx(P.ok?'c.pok':'c.perr')]]; }
  if(id==='bulbs') return [[tx('p.n'),fmt(r.n)],[tx('p.b'),fmt(r.b)],[tx('v.bin'),groups(r.bits)],[tx('v.V'),fmt(r.V)]];
  if(id==='text') return [[tx('v.code'),fmt(r.n)],[tx('v.char'),r.n>=33&&r.n<=126?String.fromCharCode(r.n):'·'],[tx('v.bin'),groups(bin(r.n,8))],[tx('p.b'),fmt(r.b)]];
  if(id==='pixel') return [[tx('p.b'),fmt(r.b)],[tx('v.colours'),fmt(r.V)],[tx('v.img'),fmt(r.img,2)+' MB']];
  if(id==='sound') return [[tx('p.b'),fmt(r.b)],[tx('v.levels'),fmt(r.V)],[tx('v.snd'),fmt(r.snd,2)+' MB']];
  return [[tx('v.run'),fmt(r.n)],[tx('p.b'),fmt(r.b)],[tx('v.raw'),fmt(r.raw)],[tx('v.rle'),fmt(r.rle)],[tx('v.ratio'),fmt(r.ratio,1)+' : 1']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), f=(v,d)=>(v<0?'−':'')+fmt(Math.abs(v),d), id=ex.id, n=r.n, b=r.b;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and bit patterns are filled in with {placeholders}.
  const parts=v=>{ const o=[]; for(let k=7;k>=0;k--) if(Math.floor(v/Math.pow(2,k))%2) o.push(Math.pow(2,k)); return o; };
  const one=b===1?'1':'';
  if(id==='signed'){ const s=bin(n,8), v=sgn8(n);
    out.push(S('sg0',{s:groups(s)}));
    out.push(S('sg1'));
    out.push(n>=128?S('sgNeg',{s:groups(s),m:n-128,v:f(v),n:f(n)}):S('sgPos',{v:f(v)}));
    out.push(v===-128?S('sg128'):S('sgFlip',{s:groups(bin((256-n)%256,8)),v:f(-v)}));
    out.push(S('sgTry')); return out; }
  if(id==='parity'){ const P=parOf(n,b);
    out.push(S('pa0',{d:P.d}));
    out.push(S('pa1'));
    out.push(S('pa2',{c:ones(P.d),pb:P.pb,s:groups(P.sent)}));
    out.push(S('pa3',{k:P.k+1,g:groups(P.got),c:ones(P.got)})+' '+S(P.ok?'paOk':'paErr'));
    out.push(S('paTry')); return out; }
  if(id==='bulbs'){
    out.push(S('bu0',{b,n:f(n)})); out.push(S('bitW'));
    out.push(r.fit?S('buFit',{n:f(n),p:parts(n).join(' + ')||'0',g:groups(r.bits)}):S('buOver'+one,{n:f(n),b,mx:f(r.V-1),m:f(r.m)}));
    out.push(S('buPat'+one,{b,V:f(r.V)}));
    out.push(S('buTry')); return out; }
  if(id==='text'){ const ch=n>=33&&n<=126?String.fromCharCode(n):null;
    out.push(ch?S('tx0c',{n:f(n),ch}):S('tx0s',{n:f(n)}));
    out.push(S('tx1'));
    out.push(S('tx2',{n:f(n),p:parts(n).join(' + ')||'0',g:groups(bin(n,8))}));
    out.push(S('tx3'));
    out.push(S('txTry')); return out; }
  if(id==='pixel'){
    out.push(S('px0'+one,{b}));
    out.push(S('px1'+one,{b,V:f(r.V)}));
    out.push(S('px2',{b,mb:f(r.img,2)}));
    out.push(S('px3'));
    out.push(S('pxTry')); return out; }
  if(id==='sound'){
    out.push(S('so0'+one,{b}));
    out.push(S('so1',{b,V:f(r.V)}));
    out.push(S('so2',{b,mb:f(r.snd,2)}));
    out.push(S('so3'));
    out.push(S('soTry')); return out; }
  out.push(S('co0',{n:f(n),b}));
  out.push(S('co1'));
  out.push(S('co2',{n:f(Math.max(1,n)),b,raw:f(r.raw),rle:f(r.rle)})+(n===0?' '+S('co2z'):''));
  out.push(r.raw>r.rle?S('coYes',{k:f(r.ratio,1)}):S('coNo'));
  out.push(S('coTry')); return out; },
talk(p,r,ex){ if(ex.id==='signed'||ex.id==='parity'){ const s=bin(r.n,8), v=sgn8(r.n), P=parOf(r.n,r.b), o={s:groups(s),n:fmt(r.n),v:fmt(v),f:groups(flip(s)),m:groups(bin((256-r.n)%256,8)),d:P.d,c:ones(P.d),pb:P.pb,k:P.k+1,g:groups(P.got)};
    return ex.id==='signed'?[tx('t1.signed',o),tx(v===-128?'t2.signedx':'t2.signed',o),tx('t3.signed'),tx('t4'),tx('t5')]:[tx('t1.parity',o),tx(P.ok?'t2.parityok':'t2.parity',o),tx('t3.parity'),tx('t4'),tx('t5')]; }
  const o={n:fmt(r.n),b:fmt(r.b),V:fmt(r.V),s:groups(r.bits),m:fmt(r.m),img:fmt(r.img,2),snd:fmt(r.snd,2),raw:fmt(r.raw),rle:fmt(r.rle),q:fmt(r.ratio,1)};
  return [tx(ex.id==='bulbs'&&!r.fit?'t1.over':'t1.'+ex.id,o),tx('t2.'+ex.id,o),tx('t3.'+ex.id),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, T=done?0:t;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,28,THEME.gold,17);
  if(id==='signed'||id==='parity'){ const w=56, x0=150, row=(s,y,lab,col,hiK)=>{ txt(c,lab,x0-10,y,THEME.muted,13,'right',128);
      for(let i=0;i<s.length;i++){ const x=x0+i*w+w/2; c.fillStyle=i===hiK?'rgba(255,95,168,0.35)':s[i]==='1'?'rgba(255,213,79,0.30)':THEME.panel; rr(c,x-w/2+3,y-20,w-6,40,8); c.fill(); txt(c,s[i],x,y,s[i]==='1'?THEME.gold:THEME.muted,22); } };
    const ph=done?9:Math.floor(T*1.2)%10;
    if(id==='signed'){ const s=bin(r.n,8), v=sgn8(r.n), neg=(256-r.n)%256;
      for(let i=0;i<8;i++) txt(c,i?fmt(Math.pow(2,7-i)):'−128',x0+i*w+w/2,80,i?THEME.muted:THEME.force,14);
      row(s,120,'n',THEME.gold);
      const parts=[]; for(let i=0;i<8;i++) if(s[i]==='1') parts.push(i?fmt(Math.pow(2,7-i)):'(−128)');
      label(c,(parts.length?parts.join(' + '):'0')+' = '+fmt(v),374,172,THEME.good,16);
      if(ph>=3){ row(flip(s),240,tx('c.flip'),THEME.vel); }
      if(ph>=5){ txt(c,'+ 1',x0+8*w+30,280,THEME.vel,18,'left'); row(bin(neg,8),310,'−n',THEME.vel); label(c,v===-128?'⚠️ '+tx('c.ovf'):'= '+fmt(sgn8(neg))+'  ('+tx('c.negok')+')',374,362,v===-128?THEME.force:THEME.good,15); }
      readout(c,[tx('v.uns')+' = '+fmt(r.n),tx('v.tc')+' = '+fmt(v),tx('v.range')+': −128 … 127','127 + 1 → 1000 0000 = −128'],580,420); }
    else { const P=parOf(r.n,r.b), st=ph<3?0:ph<6?1:2;
      row(P.d+' ',120,tx('v.data'),THEME.gold); txt(c,tx('c.ones',{c:ones(P.d)}),374,170,THEME.muted,14,'center',520);
      row(P.sent,230,tx('v.sent'),THEME.gold); c.strokeStyle=THEME.good; c.lineWidth=3; rr(c,x0+7*w+2,209,w-4,42,8); c.stroke(); txt(c,tx('v.pb'),x0+7*w+w/2,264,THEME.good,12,'center',w+30);
      if(st>=1){ arrow(c,374,282,374,312,THEME.muted,'',3); txt(c,'⚡ '+tx('c.noise',{k:P.k+1}),394,298,THEME.force,13,'left',260); row(P.got,340,tx('v.got'),THEME.gold,P.k); }
      if(st>=2) label(c,(P.ok?'✓ ':'✗ ')+tx(P.ok?'c.pok':'c.perr')+' · '+tx('c.ones',{c:ones(P.got)}),374,400,P.ok?THEME.good:THEME.force,15);
      readout(c,[tx('c.even'),tx('c.one'),tx('c.two')],560,430); }
    return;
  }
  if(id==='bulbs'||id==='text'){
    const b=id==='text'?8:Math.min(r.b,16), v=id==='text'?r.n:r.m, s=bin(v,b), w=Math.min(66,560/b), x0=300-b*w/2;
    const lit=done?b:Math.min(b,Math.floor(T*2)%(b+4));
    for(let i=0;i<b;i++){ const on=s[i]==='1', x=x0+i*w+w/2, show=i<lit, pv=Math.pow(2,b-1-i);
      if(on&&show){ c.fillStyle='rgba(255,213,79,0.35)'; c.beginPath(); c.arc(x,140,w*0.48,0,7); c.fill(); }
      c.fillStyle=on&&show?'#ffd54f':THEME.grid; c.beginPath(); c.arc(x,140,w*0.3,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
      txt(c,show?s[i]:'·',x,196,on?THEME.gold:THEME.muted,Math.min(26,w*0.6)); txt(c,fmt(pv),x,226,THEME.muted,Math.min(14,w*0.42),'center',w-2); }
    if(id==='bulbs'&&r.b>16) txt(c,tx('c.more',{k:r.b-16}),300,252,THEME.muted,13);
    const parts=[]; for(let i=0;i<b;i++) if(s[i]==='1') parts.push(fmt(Math.pow(2,b-1-i)));
    label(c,fmt(v)+' = '+(parts.length?parts.join(' + '):'0'),300,290,THEME.good,16);
    if(id==='bulbs'&&!r.fit) label(c,'⚠️ '+tx('c.over',{n:fmt(r.n),V:fmt(r.V)}),300,330,THEME.force,14);
    if(id==='text'){ const ch=r.n>=33&&r.n<=126?String.fromCharCode(r.n):'·';
      c.fillStyle=THEME.panel; rr(c,230,330,140,140,16); c.fill(); txt(c,ch,300,400,THEME.vel,90);
      txt(c,tx('c.code',{n:fmt(r.n)}),300,495,ink,15,'center',400);
      ['A 65','B 66','C 67','a 97','0 48','? 63'].forEach((q,i)=>txt(c,q,640+(i%3)*100,300+Math.floor(i/3)*30,THEME.muted,15,'left'));
      txt(c,tx('c.uni'),640,380,THEME.muted,13,'left',300); txt(c,'अ = 2309 · అ = 3077 · அ = 2949',640,410,ink,14,'left',300); }
    readout(c,[tx('c.bits',{b:fmt(b)}),tx('c.vals',{V:fmt(Math.pow(2,b))}),'0 … '+fmt(Math.pow(2,b)-1)],620,70);
    return;
  }
  if(id==='pixel'){
    const lv=Math.pow(2,Math.min(r.b,8)), q=v=>Math.round(v*(lv-1))/(lv-1);
    const G=12, sz=26, gx=60, gy=70;
    for(let y=0;y<G;y++) for(let x=0;x<G;x++){ const dx=x-5.5, dy=y-5.5, d=Math.hypot(dx,dy); let rC=0.1,gC=0.6,bC=0.95;
      if(d<5){ rC=1; gC=0.82; bC=0.25; } if((Math.abs(dx+2)<1&&Math.abs(dy+1.5)<1)||(Math.abs(dx-2)<1&&Math.abs(dy+1.5)<1)){ rC=0.15; gC=0.15; bC=0.2; } if(d>2.2&&d<3.3&&dy>0.8&&d<5){ rC=0.6; gC=0.2; bC=0.2; }
      const k=r.b>=24?1:0; const f=v=>k?v:q(v); c.fillStyle=`rgb(${Math.round(255*f(rC))},${Math.round(255*f(gC))},${Math.round(255*f(bC))})`; c.fillRect(gx+x*sz,gy+y*sz,sz-1,sz-1); }
    const sx=gx+((done?5:Math.floor(T*3))%G)*sz, sy=gy+((done?5:Math.floor(T*3/G))%G)*sz; c.strokeStyle=THEME.gold; c.lineWidth=3; c.strokeRect(sx,sy,sz-1,sz-1);
    txt(c,tx('c.grid'),gx+G*sz/2,gy+G*sz+20,THEME.muted,13,'center',320);
    const steps=Math.min(lv,64); for(let i=0;i<steps;i++){ const g=Math.round(255*i/(steps-1)); c.fillStyle=`rgb(${g},${g},${g})`; c.fillRect(420+i*(160/steps),90,160/steps+0.5,40); }
    txt(c,tx('c.levels',{V:fmt(r.V)}),500,150,ink,13,'center',190);
    const gn=r.n; c.fillStyle=`rgb(${gn},${gn},${gn})`; rr(c,450,190,100,80,10); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); txt(c,tx('c.grey',{n:fmt(r.n)}),500,290,ink,13,'center',190); txt(c,bin(r.n,8),500,312,THEME.vel,14);
    readout(c,['1920 × 1080 × '+fmt(r.b)+' ÷ 8','= '+fmt(r.img*1e6,0)+' B','≈ '+fmt(r.img,2)+' MB'],620,70);
    readout(c,[tx('c.rgb'),'R 8 + G 8 + B 8 = 24'],620,200);
    return;
  }
  if(id==='sound'){
    const lv=Math.pow(2,Math.min(r.b,5)), x0=40, w=540, yc=260, A=150;
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=lv;i++){ const y=yc-A+2*A*i/lv; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); for(let x=0;x<=w;x+=3){ const y=yc-A*Math.sin(x/w*4*Math.PI+T); x?c.lineTo(x0+x,y):c.moveTo(x0+x,y); } c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); const N=36; for(let i=0;i<N;i++){ const x=i*w/N, v=Math.sin(x/w*4*Math.PI+T), qv=Math.round((v+1)/2*(lv-1))/(lv-1)*2-1, y=yc-A*qv; i?c.lineTo(x0+x,y):c.moveTo(x0+x,y); c.lineTo(x0+x+w/N,y); } c.stroke();
    txt(c,tx('c.levels',{V:fmt(r.V)}),300,450,ink,15,'center',540); if(r.b>5) txt(c,tx('c.drawn',{k:lv}),300,478,THEME.muted,13,'center',540);
    readout(c,['44 100 × '+fmt(r.b)+' ÷ 8 × 60','≈ '+fmt(r.snd,2)+' MB '+tx('c.permin')],620,70);
    return;
  }
  // compression: run-length
  const n=Math.max(1,r.n), shown=Math.min(n,40), cw=Math.min(26,520/(shown+8));
  for(let i=0;i<shown+8;i++){ const x=40+i*cw; c.fillStyle=i<shown?'#4fc3f7':i<shown+5?'#ff8a65':'#4fc3f7'; c.fillRect(x,120,cw-2,40); }
  if(n>40) txt(c,'… '+fmt(n),300,180,THEME.muted,13);
  const k=done?1:clamp((T%4)/2,0,1);
  label(c,tx('c.rawl',{n:fmt(r.raw)}),300,215,THEME.force,15);
  c.fillStyle=THEME.panel; rr(c,140,250,320,70,12); c.fill();
  [[fmt(n)+' ×','#4fc3f7'],['5 ×','#ff8a65'],['3 ×','#4fc3f7']].forEach(([s,col],i)=>{ c.globalAlpha=k; txt(c,s,190+i*100,285,ink,20); c.fillStyle=col; c.fillRect(225+i*100,272,22,26); c.globalAlpha=1; });
  label(c,tx('c.rlel',{n:fmt(r.rle)}),300,350,THEME.good,15);
  const bw=300; c.fillStyle=THEME.force; c.fillRect(150,390,bw,20); c.fillStyle=THEME.good; c.fillRect(150,420,bw*Math.min(1,r.rle/r.raw),20);
  txt(c,tx('c.ratio',{q:fmt(r.ratio,1)}),300,465,ink,15,'center',500);
  readout(c,[tx('c.lossless'),tx('c.lossy')],620,70);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='signed'||id==='parity'){ const s=bin(r.n,8), v=sgn8(r.n), P=parOf(r.n,r.b);
    const c1=id==='signed'?{from:true,q:tx('q1.signed',{s:groups(s)}),steps:[tx('s.tc'),(s[0]==='1'?'−128 + ':'')+fmt(v-(s[0]==='1'?-128:0))+' = '+fmt(v)],ans:fmt(v)}
      :{from:true,q:tx('q1.parity',{d:P.d}),steps:[tx('c.ones',{c:ones(P.d)}),tx('s.pb',{p:P.pb})],ans:groups(P.sent)};
    const v2=pick([-1,-5,-20,-37,-100,-128]), u2=(256+v2)%256, p2=bin(-v2>127?0:-v2,8);
    const q2={q:tx('q2.signed',{v:v2}),steps:[v2===-128?'1000 0000':groups(p2)+' → '+groups(flip(p2))+' → + 1',groups(bin(u2,8))],ans:groups(bin(u2,8))};
    const a3=pick([45,60,100,90]), b3=pick([50,70,40,100]), sm=a3+b3, w3=sgn8(sm%256);
    const q3={q:tx('q3.signed',{a:a3,b:b3}),steps:[groups(bin(a3,8))+' + '+groups(bin(b3,8))+' = '+groups(bin(sm%256,8)),tx(sm>127?'s3.ovf':'s3.ok',{v:w3})],ans:sm>127?tx('a3.ovf',{v:w3}):fmt(sm)};
    const d4=bin(pick([19,44,85,101,66]),7), pb4=ones(d4)%2, got4=pick([d4+pb4,d4.slice(0,3)+(d4[3]==='1'?'0':'1')+d4.slice(4)+pb4]), ok4=ones(got4)%2===0;
    const q4={q:tx('q4.parity',{g:groups(got4)}),steps:[tx('c.even'),tx('c.ones',{c:ones(got4)})],ans:tx(ok4?'c.pok':'c.perr')};
    return id==='signed'?[c1,q2,q3,q4]:[c1,q4,q2,q3]; }
  if(id==='text') cur={from:true,q:tx('q1.text',{n:fmt(r.n)}),steps:[tx('s.place'),r.n+' = '+groups(bin(r.n,8))],ans:groups(bin(r.n,8))};
  else if(id==='pixel') cur={from:true,q:tx('q1.pixel',{b:fmt(r.b)}),steps:['2^'+r.b+' = '+fmt(r.V),'1920 × 1080 × '+r.b+' ÷ 8 = '+fmt(r.img*1e6,0)+' B'],ans:tx('a1.pixel',{V:fmt(r.V),m:fmt(r.img,2)})};
  else if(id==='sound') cur={from:true,q:tx('q1.sound',{b:fmt(r.b)}),steps:['2^'+r.b+' = '+fmt(r.V),'44 100 × '+r.b+' × 60 ÷ 8 = '+fmt(r.snd*1e6,0)+' B'],ans:tx('a1.sound',{V:fmt(r.V),m:fmt(r.snd,2)})};
  else if(id==='compress') cur={from:true,q:tx('q1.compress',{n:fmt(r.n),b:fmt(r.b)}),steps:[tx('s.raw',{n:fmt(r.n),b:fmt(r.b),r:fmt(r.raw)}),tx('s.rle',{b:fmt(r.b),r:fmt(r.rle)})],ans:tx('a1.compress',{q:fmt(r.ratio,1)})};
  else cur={from:true,q:tx('q1.bulbs',{n:fmt(r.n),b:fmt(r.b)}),steps:[tx('s.place'),r.fit?(r.n+' = '+groups(r.bits)):tx('s.over',{V:fmt(r.V)})],ans:r.fit?groups(r.bits):tx('a.over',{V:fmt(r.V)})};
  const v2=pick([5,10,19,42,77,100,129,200]), b2=bin(v2,8), pv=[];
  for(let i=0;i<8;i++) if(b2[i]==='1') pv.push(Math.pow(2,7-i));
  const q2={q:tx('q2',{s:groups(b2)}),steps:[tx('s.place'),pv.join(' + ')+' = '+v2],ans:String(v2)};
  const v3=pick([6,9,12,25,37,50]), b3=bin(v3,6);
  const q3={q:tx('q3',{n:v3}),steps:[tx('s3'),(()=>{ let x=v3; const o=[]; while(x>0){ o.push(x+' ÷ 2 = '+Math.floor(x/2)+' r '+(x%2)); x=Math.floor(x/2); } return o.join(' ; '); })()],ans:b3.replace(/^0+/,'')};
  const k4=pick([4,8,10,16]);
  const q4={q:tx('q4',{k:k4}),steps:['2^'+k4,'= '+fmt(Math.pow(2,k4))],ans:fmt(Math.pow(2,k4))};
  const W5=pick([800,1200,2000]), H5=W5*3/4, B5=pick([8,24]);
  const q5={q:tx('q5',{w:W5,h:H5,b:B5}),steps:[`${W5} × ${H5} = ${fmt(W5*H5)}`,`${fmt(W5*H5)} × ${B5} ÷ 8 = ${fmt(W5*H5*B5/8)} B`],ans:fmt(W5*H5*B5/8/1e6,2)+' MB'};
  const S6=pick([['W',4,'B',3,'W',2],['B',5,'W',2,'B',1],['W',6,'B',6,'W',3]]), str=S6[0].repeat(S6[1])+S6[2].repeat(S6[3])+S6[4].repeat(S6[5]);
  const q6={q:tx('q6',{s:str.split('').join(' ')}),steps:[tx('s6'),S6[1]+S6[0]+' '+S6[3]+S6[2]+' '+S6[5]+S6[4]],ans:tx('a6',{a:str.length,b:6})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), K=x.KW, st=(s,l)=>(l||[]).some(w=>s.startsWith(w));
  nums.filter(n=>!n.kind).forEach(n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(st(a,K.bitw)){ setP('b',n.v); n.kind='used'; } });
  const left=nums.filter(n=>!n.kind); if(left[0]){ setP('n',left[0].v); left[0].kind='used'; } },
tests:[
  ["en","two's complement: the 8 bit pattern 200 as a signed number, and how to negate it","signed",{"n":200}],
  ["en","even parity bit: send 77 as 7 data bits, one bit flips in transmission","parity",{"n":77}],
  ["es","complemento a dos: el patrón de 8 bits 150 con signo","signed",{"n":150}],
  ["es","bit de paridad par: 7 bits de datos del número 90","parity",{"n":90}],
  ["hi","दो का पूरक: 8 बिट पैटर्न 200 चिह्नित संख्या के रूप में","signed",{"n":200}],
  ["hi","समता बिट: 77 के 7 डेटा बिट भेजो, एक बिट उलट जाता है","parity",{"n":77}],
  ["te","రెండు పూరకం: 8 బిట్ నమూనా 200 గుర్తు సంఖ్యగా","signed",{"n":200}],
  ["te","సమతా బిట్: 77 యొక్క 7 డేటా బిట్లు పంపడం","parity",{"n":77}],
  ["ta","இரண்டின் நிரப்பி: 8 பிட் அமைப்பு 200 குறியிட்ட எண்ணாக","signed",{"n":200}],
  ["ta","சமநிலை பிட்: 77 இன் 7 தரவு பிட்களை அனுப்புதல்","parity",{"n":77}],
  ["kn","ಎರಡರ ಪೂರಕ: 8 ಬಿಟ್ ಮಾದರಿ 200 ಚಿಹ್ನೆಯ ಸಂಖ್ಯೆಯಾಗಿ","signed",{"n":200}],
  ["kn","ಸಮತಾ ಬಿಟ್: 77 ರ 7 ದತ್ತಾಂಶ ಬಿಟ್ ಕಳುಹಿಸುವುದು","parity",{"n":77}],
  ["en","binary number 13 with 8 bits: eight bulbs","bulbs",{"n":13,"b":8}],
  ["en","letters as numbers: ASCII code 65 in binary","text",{"n":65}],
  ["en","pixel colours: 24 bits per pixel, image file size, grey level 200","pixel",{"n":200,"b":24}],
  ["en","sound samples with 16 bits, level 100","sound",{"n":100,"b":16}],
  ["en","run-length compression of 12 pixels with 8 bits","compress",{"n":12,"b":8}],
  ["es","número binario 13 con 8 bits, ocho focos","bulbs",{"n":13,"b":8}],
  ["es","compresión por longitud de serie, 12 píxeles con 8 bits","compress",{"n":12,"b":8}],
  ["hi","द्विआधारी संख्या 13, 8 बिट, आठ बल्ब","bulbs",{"n":13,"b":8}],
  ["hi","अक्षरों का कोड 65 द्विआधारी में, आस्की","text",{"n":65}],
  ["te","ద్వియాంశ సంఖ్య 13, 8 బిట్లు, ఎనిమిది బల్బులు","bulbs",{"n":13,"b":8}],
  ["te","చిత్ర పిక్సెల్ రంగులు, 24 బిట్లు","pixel",{"b":24}],
  ["ta","இரும எண் 13, 8 பிட்கள், எட்டு விளக்குகள்","bulbs",{"n":13,"b":8}],
  ["ta","ஒலி மாதிரிகள் 16 பிட்கள்","sound",{"b":16}],
  ["kn","ದ್ವಿಮಾನ ಸಂಖ್ಯೆ 13, 8 ಬಿಟ್, ಎಂಟು ಬಲ್ಬ್","bulbs",{"n":13,"b":8}],
  ["kn","ಸಂಕುಚನ, ಸರಣಿ-ಉದ್ದ: 12 ಚುಕ್ಕೆ, 8 ಬಿಟ್","compress",{"n":12,"b":8}]
],
i18n:{
 en:{
  "sw.bitW":"A <b>bit</b> is a 0 or a 1, like a bulb off or on. In binary each place is worth twice the place to its right: 1, 2, 4, 8, 16, 32, 64, 128.","sw.sg0":"A byte (8 bits) holds the pattern {s}. Can it mean a negative number?","sw.sg1":"In <b>two's complement</b> the leftmost bit counts as <b>−128</b> instead of +128. The other bits count as usual.","sw.sgNeg":"So {s} = −128 + {m} = <b>{v}</b> (read without signs it would be {n}).","sw.sgPos":"The leftmost bit is 0, so it is just <b>{v}</b>, a positive number.","sw.sg128":"−128 is special: it has no positive partner, because +128 does not fit in 8 bits.","sw.sgFlip":"To flip its sign: flip every bit and add 1, giving {s} = {v}.","sw.sgTry":"Try it: set n to 127, then 128. The number jumps from 127 to −128 (overflow).","sw.pa0":"We send 7 bits of data, {d}, plus one extra check bit.","sw.pa1":"With <b>even parity</b> the check bit makes the number of 1s even. If one bit flips on the way, the count becomes odd and the error shows.","sw.pa2":"The data has {c} ones, so the check bit is {pb}. Sent: {s}.","sw.pa3":"Noise flips bit {k}: received {g}, with {c} ones.","sw.paOk":"Even, so it is <b>accepted</b>.","sw.paErr":"Odd, so the receiver <b>detects an error</b> and asks again.","sw.paTry":"Try it: change b to move the flipped bit. Any single flip is caught; two flips would slip past.","sw.bu0":"{b} bulbs in a row show the number {n}.","sw.buFit":"{n} = {p}, so the lit bulbs read <b>{g}</b>.","sw.buOver":"{n} does not fit: {b} bits hold only 0 to {mx}. The extra bits are lost (<b>overflow</b>) and only {m} is stored.","sw.buOver1":"{n} does not fit: {b} bit holds only 0 to {mx}. The extra bits are lost (<b>overflow</b>) and only {m} is stored.","sw.buPat":"With {b} bits there are 2 × 2 × … = <b>{V}</b> patterns. One more bit doubles it.","sw.buPat1":"With {b} bit there are 2 × 2 × … = <b>{V}</b> patterns. One more bit doubles it.","sw.buTry":"Try it: set n to 255 with 8 bits. Every bulb is on.","sw.tx0c":"Computers store letters as numbers. Code {n} is the character \"{ch}\".","sw.tx0s":"Computers store letters as numbers. Code {n} is a space or a hidden control sign.","sw.tx1":"A <b>character code</b> table (ASCII, and Unicode for every script) gives each letter a number; the number is stored in bits.","sw.tx2":"{n} = {p}, so it is stored as the byte <b>{g}</b>.","sw.tx3":"Capital \"A\" is 65 and small \"a\" is 97: they differ by 32, just one bit.","sw.txTry":"Try it: set n to 97. One bulb changes and \"A\" becomes \"a\".","sw.px0":"Each dot (pixel) of a photo stores its colour in {b} bits.","sw.px01":"Each dot (pixel) of a photo stores its colour in {b} bit.","sw.px1":"{b} bits give <b>{V}</b> colours (2 multiplied {b} times). Screens mix red, green and blue; 8 bits each makes 24 bits.","sw.px11":"{b} bits give <b>{V}</b> colours (2 multiplied {b} time). Screens mix red, green and blue; 8 bits each makes 24 bits.","sw.px2":"A 1920 × 1080 photo: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 bits = 1 byte; MB = a million bytes).","sw.px3":"More bits: smoother colours, but bigger files.","sw.pxTry":"Try it: drop the bits to 4. Colours turn into bands.","sw.so0":"Sound is measured 44,100 times a second, and each measurement (sample) is stored in {b} bits.","sw.so01":"Sound is measured 44,100 times a second, and each measurement (sample) is stored in {b} bit.","sw.so1":"{b} bits give <b>{V}</b> loudness levels; each sample is rounded to the nearest one.","sw.so2":"One minute: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>.","sw.so3":"Too few bits make the steps audible as hiss; more bits sound better but fill more space.","sw.soTry":"Try it: set 16 bits (music quality), then 8 (phone quality).","sw.co0":"A row has {n} pixels of the same colour, {b} bits each.","sw.co1":"<b>Compression</b> stores the same data in fewer bits. <b>Run-length</b> coding writes \"how many + which colour\" instead of every pixel.","sw.co2":"Plain: {n} × {b} = {raw} bits. Run-length: 8 bits for the count + {b} for the colour = {rle} bits.","sw.co2z":"(0 pixels: the board counts at least 1.)","sw.coYes":"That is about <b>{k} : 1</b> smaller.","sw.coNo":"Here run-length is <b>no smaller</b>: the row is too short to save anything.","sw.coTry":"Try it: set n to 1. Run-length coding makes it bigger, not smaller.",
  "ex.signed":"➖ Negative numbers: two's complement","ex.parity":"📡 Error check: parity bit","v.pat":"bit pattern","v.uns":"unsigned value","v.tc":"two's complement value","v.range":"8-bit range","v.data":"7 data bits","v.pb":"parity bit","v.sent":"sent","v.got":"received","v.chk":"parity check","c.ovf":"−128 has no positive partner in 8 bits (overflow)","c.flip":"flip every bit","c.negok":"the negative","c.ones":"number of 1s: {c}","c.noise":"noise flips bit {k}","c.pok":"even number of 1s: accepted","c.perr":"odd number of 1s: error detected","c.even":"even parity: total number of 1s is even","c.one":"1 flipped bit → detected","c.two":"2 flipped bits → missed","t1.signed":"In two's complement the leftmost bit is worth −128, not +128. So {s} means {v}, while as an unsigned number it is {n}.","t2.signed":"To negate, flip every bit ({f}) and add 1: {m}. Adding a number to its negative then gives 0000 0000.","t2.signedx":"−128 (1000 0000) is special: flipping and adding 1 gives 1000 0000 again, because +128 does not fit in 8 bits.","t3.signed":"8 bits hold −128 … 127. 127 + 1 overflows to −128, which is why programs must check the range.","t1.parity":"The 7 data bits {d} contain {c} ones. With even parity the extra bit is {pb}, so the whole byte has an even number of 1s.","t2.parity":"Noise flipped bit {k}: the received byte {g} has an odd number of 1s, so the receiver knows something went wrong and asks again.","t2.parityok":"The received byte {g} still has an even number of 1s, so it is accepted.","t3.parity":"Parity finds any single flipped bit but misses two. Check digits on barcodes and majority voting (send each bit 3 times) catch more errors.","q1.signed":"On the board: the 8-bit two's complement pattern {s}. What number does it stand for?","s.tc":"the leftmost bit is worth −128","q1.parity":"On the board: add an even-parity bit to the data bits {d}. What byte is sent?","s.pb":"parity bit = {p}","q2.signed":"Write {v} as an 8-bit two's complement number.","q3.signed":"Add {a} and {b} in 8-bit two's complement. Is the answer correct?","s3.ovf":"the result reads as {v}: overflow","s3.ok":"the result {v} is in range","a3.ovf":"overflow: it reads as {v}","q4.parity":"Even parity is used. The byte {g} arrives. Accept it or report an error?",
  "name":"Bits and Bytes: Binary, Text, Images, Sound & Compression",
  "fsub":"every place in a binary number is worth twice the place to its right (1, 2, 4, 8 …); b bits can store 2ᵇ different values; 8 bits = 1 byte",
  "idea":"Computers store everything as bits, 0 or 1. Groups of bits stand for numbers (binary), letters (character codes such as ASCII and Unicode), colours (pixels with red, green and blue levels) and sounds (samples). More bits give more possible values but bigger files, so compression finds shorter ways to store the same data.",
  "p.n":"value n","p.b":"number of bits b",
  "ex.bulbs":"💡 Eight bulbs: a number in binary","ex.text":"🔤 Letters as numbers (ASCII, Unicode)","ex.pixel":"🎨 Pixels and colour depth","ex.sound":"🎵 Sound as samples","ex.compress":"🗜️ Making files smaller: compression",
  "v.bin":"in binary","v.V":"values with b bits","v.code":"character code","v.char":"character","v.colours":"colours possible","v.img":"photo 1920 × 1080","v.levels":"loudness levels","v.snd":"one minute of sound","v.run":"pixels in a row","v.raw":"bits stored plainly","v.rle":"bits with run-length","v.ratio":"compression ratio",
  "t1.bulbs":"{n} in binary with {b} bits is {s}: each lit bulb adds its place value.",
  "t1.over":"{n} does not fit in {b} bits: they can only hold 0 to {V} − 1, so the extra high bits are lost (overflow) and only {m} is stored.",
  "t2.bulbs":"With {b} bits there are {V} different patterns. One more bit doubles that.",
  "t3.bulbs":"Ask: what is the biggest number 8 bulbs can show? (255 = 128 + 64 + … + 1.) What happens if we add 1?",
  "t1.text":"The letter on the board has code {n}; the computer stores it as the byte shown in the bulbs.",
  "t2.text":"ASCII gives English letters, digits and signs the codes 0–127. Unicode extends this to every script: अ, అ, அ, ಅ and emoji all have their own numbers and need 2 or more bytes.",
  "t3.text":"Ask: 'A' is 65 and 'a' is 97. What is the gap, and which bit is different? (32: one bit.)",
  "t1.pixel":"With {b} bits per pixel each pixel can be one of {V} colours. A 1920 × 1080 photo then needs about {img} MB before compression.",
  "t2.pixel":"Screens mix red, green and blue light. 8 bits for each makes 24 bits per pixel and about 16.7 million colours. Fewer bits give bands of colour instead of smooth shading.",
  "t3.pixel":"Ask: why does a photo with 24 bits per pixel look smoother than one with 8? What does that cost in storage?",
  "t1.sound":"Each sound sample is stored with {b} bits, so there are {V} loudness levels. One minute (44 100 samples a second, one channel) takes about {snd} MB.",
  "t2.sound":"A microphone's smooth wave is measured many times a second and rounded to the nearest level. Too few bits make the steps audible as noise.",
  "t3.sound":"Ask: why do music files use 16 bits but phone calls can use 8? (Quality versus size.)",
  "t1.compress":"Stored plainly, {n} same-coloured pixels take {raw} bits. Run-length coding stores 'count + colour' instead: {rle} bits.",
  "t2.compress":"That is about {q} : 1. Lossless methods (zip, PNG) rebuild the data exactly; lossy methods (JPEG, MP3) throw away detail people hardly notice, to make files much smaller.",
  "t3.compress":"Ask: when does run-length coding make a file bigger? (When colours change at every pixel, like a photo of leaves.)",
  "t4":"Storage choices are trade-offs: local storage works offline and stays private; cloud storage is shared and backed up but needs a connection and trust in the provider. File formats trade size, quality and compatibility.",
  "t5":"8 bits make a byte. 1 kB = 1000 bytes, 1 MB = 1000 kB, 1 GB = 1000 MB (computers often use 1024 instead of 1000).",
  "q1.bulbs":"On the board: write {n} in binary using {b} bits.",
  "q1.text":"On the board: write the character code {n} as an 8-bit binary byte.",
  "q1.pixel":"On the board: with {b} bits per pixel, how many colours are possible, and how big is a 1920 × 1080 photo without compression?",
  "a1.pixel":"{V} colours; about {m} MB",
  "q1.sound":"On the board: with {b} bits per sample, how many loudness levels are there, and how big is one minute of sound at 44 100 samples a second?",
  "a1.sound":"{V} levels; about {m} MB",
  "q1.compress":"On the board: a row has {n} pixels of the same colour, each stored with {b} bits. Compare plain storage with run-length coding (an 8-bit count plus the colour).",
  "s.raw":"plain: {n} × {b} = {r} bits","s.rle":"run-length: 8 + {b} = {r} bits",
  "a1.compress":"about {q} : 1 smaller",
  "s.place":"place values from the right: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} or more does not fit: overflow",
  "a.over":"does not fit: needs a value below {V}",
  "q2":"What decimal number is the binary byte {s}?",
  "q3":"Write {n} in binary.",
  "s3":"divide by 2 again and again; the remainders read from the bottom up give the bits",
  "q4":"How many different values can {k} bits store?",
  "q5":"A picture is {w} × {h} pixels with {b} bits per pixel. How big is the file without compression?",
  "q6":"Compress this row of pixels with run-length coding: {s}",
  "s6":"count each run of the same colour:",
  "a6":"{a} symbols become {b} symbols",
  "c.more":"+ {k} more bits","c.over":"{n} needs more than {V} values","c.code":"code {n} → the letter above","c.uni":"Unicode for other scripts:","c.bits":"{b} bits","c.vals":"{V} values",
  "c.grid":"each square is one pixel","c.levels":"{V} levels","c.grey":"grey level {n}","c.rgb":"red, green, blue:","c.drawn":"drawn with {k} levels","c.permin":"a minute",
  "c.rawl":"plain: {n} bits","c.rlel":"run-length: {n} bits","c.ratio":"about {q} : 1","c.lossless":"lossless: exact copy (zip, PNG)","c.lossy":"lossy: smaller, some detail lost (JPEG, MP3)"
 },
 es:{
  "sw.bitW":"Un <b>bit</b> es un 0 o un 1, como un foco apagado o encendido. En binario cada lugar vale el doble que el lugar de su derecha: 1, 2, 4, 8, 16, 32, 64, 128.","sw.sg0":"Un byte (8 bits) guarda el patrón {s}. ¿Puede significar un número negativo?","sw.sg1":"En <b>complemento a dos</b> el bit de más a la izquierda cuenta como <b>−128</b> en lugar de +128. Los demás bits cuentan como siempre.","sw.sgNeg":"Así que {s} = −128 + {m} = <b>{v}</b> (leído sin signos sería {n}).","sw.sgPos":"El bit de más a la izquierda es 0, así que es simplemente <b>{v}</b>, un número positivo.","sw.sg128":"−128 es especial: no tiene pareja positiva, porque +128 no cabe en 8 bits.","sw.sgFlip":"Para cambiarle el signo: invierte cada bit y suma 1, lo que da {s} = {v}.","sw.sgTry":"Pruébalo: pon n en 127 y luego en 128. El número salta de 127 a −128 (desbordamiento).","sw.pa0":"Enviamos 7 bits de datos, {d}, más un bit extra de control.","sw.pa1":"Con <b>paridad par</b> el bit de control hace que el número de unos sea par. Si un bit se invierte por el camino, la cuenta se vuelve impar y el error se nota.","sw.pa2":"Los datos tienen {c} unos, así que el bit de control es {pb}. Enviado: {s}.","sw.pa3":"El ruido invierte el bit {k}: se recibe {g}, con {c} unos.","sw.paOk":"Es par, así que se <b>acepta</b>.","sw.paErr":"Es impar, así que el receptor <b>detecta un error</b> y pide que se lo envíen otra vez.","sw.paTry":"Pruébalo: cambia b para mover el bit invertido. Cualquier cambio de un solo bit se detecta; dos cambios pasarían sin notarse.","sw.bu0":"{b} focos en fila muestran el número {n}.","sw.buFit":"{n} = {p}, así que los focos encendidos dicen <b>{g}</b>.","sw.buOver":"{n} no cabe: {b} bits solo guardan de 0 a {mx}. Los bits que sobran se pierden (<b>desbordamiento</b>) y solo se guarda {m}.","sw.buOver1":"{n} no cabe: {b} bit solo guarda de 0 a {mx}. Los bits que sobran se pierden (<b>desbordamiento</b>) y solo se guarda {m}.","sw.buPat":"Con {b} bits hay 2 × 2 × … = <b>{V}</b> patrones. Un bit más lo duplica.","sw.buPat1":"Con {b} bit hay 2 × 2 × … = <b>{V}</b> patrones. Un bit más lo duplica.","sw.buTry":"Pruébalo: pon n en 255 con 8 bits. Todos los focos se encienden.","sw.tx0c":"Las computadoras guardan las letras como números. El código {n} es el carácter \"{ch}\".","sw.tx0s":"Las computadoras guardan las letras como números. El código {n} es un espacio o un signo de control oculto.","sw.tx1":"Una tabla de <b>códigos de caracteres</b> (ASCII, y Unicode para todas las escrituras) da a cada letra un número; el número se guarda en bits.","sw.tx2":"{n} = {p}, así que se guarda como el byte <b>{g}</b>.","sw.tx3":"La \"A\" mayúscula es 65 y la \"a\" minúscula es 97: se diferencian en 32, un solo bit.","sw.txTry":"Pruébalo: pon n en 97. Cambia un foco y la \"A\" se vuelve \"a\".","sw.px0":"Cada punto (píxel) de una foto guarda su color en {b} bits.","sw.px01":"Cada punto (píxel) de una foto guarda su color en {b} bit.","sw.px1":"{b} bits dan <b>{V}</b> colores (2 multiplicado {b} veces). Las pantallas mezclan rojo, verde y azul; 8 bits para cada uno son 24 bits.","sw.px11":"{b} bit da <b>{V}</b> colores (2 multiplicado {b} vez). Las pantallas mezclan rojo, verde y azul; 8 bits para cada uno son 24 bits.","sw.px2":"Una foto de 1920 × 1080: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 bits = 1 byte; MB = un millón de bytes).","sw.px3":"Más bits: colores más suaves, pero archivos más grandes.","sw.pxTry":"Pruébalo: baja los bits a 4. Los colores se convierten en franjas.","sw.so0":"El sonido se mide 44,100 veces por segundo, y cada medida (muestra) se guarda en {b} bits.","sw.so01":"El sonido se mide 44,100 veces por segundo, y cada medida (muestra) se guarda en {b} bit.","sw.so1":"{b} bits dan <b>{V}</b> niveles de volumen; cada muestra se redondea al más cercano.","sw.so2":"Un minuto: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>.","sw.so3":"Con muy pocos bits los escalones se oyen como un siseo; más bits suenan mejor pero ocupan más espacio.","sw.soTry":"Pruébalo: pon 16 bits (calidad de música) y luego 8 (calidad de teléfono).","sw.co0":"Una fila tiene {n} píxeles del mismo color, de {b} bits cada uno.","sw.co1":"La <b>compresión</b> guarda los mismos datos en menos bits. La codificación por <b>longitud de serie</b> escribe \"cuántos + qué color\" en vez de cada píxel.","sw.co2":"Sin comprimir: {n} × {b} = {raw} bits. Longitud de serie: 8 bits para la cantidad + {b} para el color = {rle} bits.","sw.co2z":"(0 píxeles: la pizarra cuenta al menos 1.)","sw.coYes":"Queda más pequeño en una razón de unos <b>{k} : 1</b>.","sw.coNo":"Aquí la longitud de serie <b>no es más pequeña</b>: la fila es demasiado corta para ahorrar algo.","sw.coTry":"Pruébalo: pon n en 1. La codificación por longitud de serie lo hace más grande, no más pequeño.",
  "ex.signed":"➖ Números negativos: complemento a dos","ex.parity":"📡 Detección de errores: bit de paridad","v.pat":"patrón de bits","v.uns":"valor sin signo","v.tc":"valor en complemento a dos","v.range":"rango con 8 bits","v.data":"7 bits de datos","v.pb":"bit de paridad","v.sent":"enviado","v.got":"recibido","v.chk":"control de paridad","c.ovf":"−128 no tiene opuesto positivo en 8 bits (desbordamiento)","c.flip":"invertir cada bit","c.negok":"el opuesto","c.ones":"número de unos: {c}","c.noise":"el ruido invierte el bit {k}","c.pok":"número par de unos: aceptado","c.perr":"número impar de unos: error detectado","c.even":"paridad par: el total de unos es par","c.one":"1 bit invertido → detectado","c.two":"2 bits invertidos → no se ve","t1.signed":"En complemento a dos el bit de la izquierda vale −128, no +128. Así {s} significa {v}, y sin signo sería {n}.","t2.signed":"Para cambiar el signo se invierten todos los bits ({f}) y se suma 1: {m}. Un número más su opuesto da 0000 0000.","t2.signedx":"−128 (1000 0000) es especial: invertir y sumar 1 vuelve a dar 1000 0000, porque +128 no cabe en 8 bits.","t3.signed":"8 bits guardan de −128 a 127. 127 + 1 se desborda a −128, por eso los programas deben vigilar el rango.","t1.parity":"Los 7 bits de datos {d} tienen {c} unos. Con paridad par el bit extra es {pb}, y el byte entero tiene un número par de unos.","t2.parity":"El ruido invirtió el bit {k}: el byte recibido {g} tiene un número impar de unos, así que el receptor sabe que algo falló y pide repetir.","t2.parityok":"El byte recibido {g} sigue teniendo un número par de unos, así que se acepta.","t3.parity":"La paridad detecta cualquier bit invertido, pero no dos. Los dígitos de control de los códigos de barras y el voto por mayoría (cada bit 3 veces) detectan más.","q1.signed":"En la pizarra: el patrón de 8 bits en complemento a dos {s}. ¿Qué número representa?","s.tc":"el bit de la izquierda vale −128","q1.parity":"En la pizarra: añade un bit de paridad par a los datos {d}. ¿Qué byte se envía?","s.pb":"bit de paridad = {p}","q2.signed":"Escribe {v} en complemento a dos con 8 bits.","q3.signed":"Suma {a} y {b} en complemento a dos con 8 bits. ¿Es correcto el resultado?","s3.ovf":"el resultado se lee como {v}: desbordamiento","s3.ok":"el resultado {v} está en el rango","a3.ovf":"desbordamiento: se lee como {v}","q4.parity":"Se usa paridad par. Llega el byte {g}. ¿Se acepta o hay error?",
  "name":"Bits y bytes: binario, texto, imágenes, sonido y compresión",
  "fsub":"cada lugar de un número binario vale el doble que el de su derecha (1, 2, 4, 8 …); b bits pueden guardar 2ᵇ valores distintos; 8 bits = 1 byte",
  "idea":"Las computadoras guardan todo como bits, 0 o 1. Grupos de bits representan números (binario), letras (códigos de caracteres como ASCII y Unicode), colores (píxeles con niveles de rojo, verde y azul) y sonidos (muestras). Más bits dan más valores posibles pero archivos más grandes; por eso la compresión busca formas más cortas de guardar los mismos datos.",
  "p.n":"valor n","p.b":"número de bits b",
  "ex.bulbs":"💡 Ocho focos: un número en binario","ex.text":"🔤 Letras como números (ASCII, Unicode)","ex.pixel":"🎨 Píxeles y profundidad de color","ex.sound":"🎵 El sonido como muestras","ex.compress":"🗜️ Archivos más pequeños: compresión",
  "v.bin":"en binario","v.V":"valores con b bits","v.code":"código del carácter","v.char":"carácter","v.colours":"colores posibles","v.img":"foto de 1920 × 1080","v.levels":"niveles de volumen","v.snd":"un minuto de sonido","v.run":"píxeles seguidos","v.raw":"bits guardados sin comprimir","v.rle":"bits con longitud de serie","v.ratio":"razón de compresión",
  "t1.bulbs":"{n} en binario con {b} bits es {s}: cada foco encendido suma su valor de posición.",
  "t1.over":"{n} no cabe en {b} bits: solo guardan de 0 a {V} − 1, así que los bits altos se pierden (desbordamiento) y solo se guarda {m}.",
  "t2.bulbs":"Con {b} bits hay {V} patrones distintos. Un bit más lo duplica.",
  "t3.bulbs":"Pregunta: ¿cuál es el número mayor que muestran 8 focos? (255 = 128 + 64 + … + 1.) ¿Qué pasa si sumamos 1?",
  "t1.text":"La letra de la pizarra tiene el código {n}; la computadora la guarda como el byte de los focos.",
  "t2.text":"ASCII da a las letras inglesas, dígitos y signos los códigos 0–127. Unicode lo amplía a todas las escrituras: अ, అ, அ, ಅ y los emojis tienen su propio número y necesitan 2 o más bytes.",
  "t3.text":"Pregunta: 'A' es 65 y 'a' es 97. ¿Cuál es la diferencia y qué bit cambia? (32: un solo bit.)",
  "t1.pixel":"Con {b} bits por píxel, cada píxel puede ser uno de {V} colores. Una foto de 1920 × 1080 necesita entonces unos {img} MB sin comprimir.",
  "t2.pixel":"Las pantallas mezclan luz roja, verde y azul. 8 bits para cada una dan 24 bits por píxel y unos 16,7 millones de colores. Con menos bits aparecen franjas de color en vez de degradados suaves.",
  "t3.pixel":"Pregunta: ¿por qué una foto de 24 bits por píxel se ve más suave que una de 8? ¿Cuánto cuesta en almacenamiento?",
  "t1.sound":"Cada muestra de sonido se guarda con {b} bits, así que hay {V} niveles de volumen. Un minuto (44 100 muestras por segundo, un canal) ocupa unos {snd} MB.",
  "t2.sound":"La onda suave de un micrófono se mide muchas veces por segundo y se redondea al nivel más cercano. Con muy pocos bits, los escalones se oyen como ruido.",
  "t3.sound":"Pregunta: ¿por qué los archivos de música usan 16 bits y las llamadas pueden usar 8? (Calidad frente a tamaño.)",
  "t1.compress":"Sin comprimir, {n} píxeles del mismo color ocupan {raw} bits. La codificación por longitud de serie guarda «cantidad + color»: {rle} bits.",
  "t2.compress":"Eso es unas {q} : 1. Los métodos sin pérdida (zip, PNG) reconstruyen los datos exactos; los métodos con pérdida (JPEG, MP3) descartan detalles que casi no se notan para hacer archivos mucho más pequeños.",
  "t3.compress":"Pregunta: ¿cuándo la longitud de serie hace un archivo más grande? (Cuando el color cambia en cada píxel, como en una foto de hojas.)",
  "t4":"Elegir dónde guardar es un equilibrio: el almacenamiento local funciona sin conexión y es privado; la nube se comparte y tiene copia, pero necesita conexión y confiar en el proveedor. Los formatos de archivo equilibran tamaño, calidad y compatibilidad.",
  "t5":"8 bits forman un byte. 1 kB = 1000 bytes, 1 MB = 1000 kB, 1 GB = 1000 MB (las computadoras a menudo usan 1024 en vez de 1000).",
  "q1.bulbs":"En la pizarra: escribe {n} en binario usando {b} bits.",
  "q1.text":"En la pizarra: escribe el código de carácter {n} como un byte binario de 8 bits.",
  "q1.pixel":"En la pizarra: con {b} bits por píxel, ¿cuántos colores son posibles y cuánto ocupa una foto de 1920 × 1080 sin comprimir?",
  "a1.pixel":"{V} colores; unos {m} MB",
  "q1.sound":"En la pizarra: con {b} bits por muestra, ¿cuántos niveles de volumen hay y cuánto ocupa un minuto de sonido a 44 100 muestras por segundo?",
  "a1.sound":"{V} niveles; unos {m} MB",
  "q1.compress":"En la pizarra: una fila tiene {n} píxeles del mismo color, cada uno guardado con {b} bits. Compara guardarlos sin comprimir con la longitud de serie (una cuenta de 8 bits más el color).",
  "s.raw":"sin comprimir: {n} × {b} = {r} bits","s.rle":"longitud de serie: 8 + {b} = {r} bits",
  "a1.compress":"unas {q} : 1 veces más pequeño",
  "s.place":"valores de posición desde la derecha: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} o más no cabe: desbordamiento",
  "a.over":"no cabe: necesita un valor menor que {V}",
  "q2":"¿Qué número decimal es el byte binario {s}?",
  "q3":"Escribe {n} en binario.",
  "s3":"divide entre 2 una y otra vez; los restos leídos de abajo hacia arriba son los bits",
  "q4":"¿Cuántos valores distintos pueden guardar {k} bits?",
  "q5":"Una imagen mide {w} × {h} píxeles con {b} bits por píxel. ¿Cuánto ocupa el archivo sin comprimir?",
  "q6":"Comprime esta fila de píxeles con longitud de serie: {s}",
  "s6":"cuenta cada serie del mismo color:",
  "a6":"{a} símbolos pasan a {b} símbolos",
  "c.more":"+ {k} bits más","c.over":"{n} necesita más de {V} valores","c.code":"código {n} → la letra de arriba","c.uni":"Unicode para otras escrituras:","c.bits":"{b} bits","c.vals":"{V} valores",
  "c.grid":"cada cuadro es un píxel","c.levels":"{V} niveles","c.grey":"nivel de gris {n}","c.rgb":"rojo, verde, azul:","c.drawn":"dibujado con {k} niveles","c.permin":"por minuto",
  "c.rawl":"sin comprimir: {n} bits","c.rlel":"longitud de serie: {n} bits","c.ratio":"unas {q} : 1","c.lossless":"sin pérdida: copia exacta (zip, PNG)","c.lossy":"con pérdida: más pequeño (JPEG, MP3)"
 },
 hi:{
  "sw.bitW":"<b>बिट</b> 0 या 1 होता है, जैसे बल्ब बंद या चालू। द्विआधारी में हर स्थान का मान अपने दाएँ वाले स्थान का दोगुना होता है: 1, 2, 4, 8, 16, 32, 64, 128।","sw.sg0":"एक बाइट (8 बिट) में पैटर्न {s} है। क्या इसका अर्थ ऋण संख्या हो सकता है?","sw.sg1":"<b>दो के पूरक</b> में सबसे बाएँ वाला बिट +128 की जगह <b>−128</b> गिना जाता है। बाकी बिट हमेशा की तरह गिने जाते हैं।","sw.sgNeg":"इसलिए {s} = −128 + {m} = <b>{v}</b> (बिना चिह्न के पढ़ें तो यह {n} होता)।","sw.sgPos":"सबसे बाएँ वाला बिट 0 है, इसलिए यह बस <b>{v}</b> है, एक धन संख्या।","sw.sg128":"−128 खास है: इसका कोई धन जोड़ीदार नहीं, क्योंकि +128 आठ बिट में नहीं समाता।","sw.sgFlip":"इसका चिह्न बदलने के लिए: हर बिट उलटो और 1 जोड़ो, तो मिलता है {s} = {v}।","sw.sgTry":"करके देखो: n को 127, फिर 128 करो। संख्या 127 से कूदकर −128 हो जाती है (अतिप्रवाह)।","sw.pa0":"हम डेटा के 7 बिट, {d}, और एक अतिरिक्त जाँच बिट भेजते हैं।","sw.pa1":"<b>सम समता</b> में जाँच बिट 1 की गिनती को सम बनाता है। अगर रास्ते में एक बिट उलट जाए, तो गिनती विषम हो जाती है और त्रुटि दिख जाती है।","sw.pa2":"डेटा में {c} इकाइयाँ (1) हैं, इसलिए जाँच बिट {pb} है। भेजा गया: {s}।","sw.pa3":"शोर बिट {k} को उलट देता है: मिला {g}, जिसमें {c} इकाइयाँ (1) हैं।","sw.paOk":"गिनती सम है, इसलिए यह <b>स्वीकार</b> होता है।","sw.paErr":"गिनती विषम है, इसलिए पाने वाला <b>त्रुटि पकड़ लेता है</b> और फिर से माँगता है।","sw.paTry":"करके देखो: उलटे बिट को खिसकाने के लिए b बदलो। कोई भी एक बिट का उलटना पकड़ा जाता है; दो उलटने बच निकलेंगे।","sw.bu0":"एक पंक्ति के {b} बल्ब संख्या {n} दिखाते हैं।","sw.buFit":"{n} = {p}, इसलिए जलते बल्ब <b>{g}</b> पढ़ते हैं।","sw.buOver":"{n} नहीं समाता: {b} बिट में सिर्फ़ 0 से {mx} तक आता है। अतिरिक्त बिट खो जाते हैं (<b>अतिप्रवाह</b>) और सिर्फ़ {m} रखा जाता है।","sw.buOver1":"{n} नहीं समाता: {b} बिट में सिर्फ़ 0 से {mx} तक आता है। अतिरिक्त बिट खो जाते हैं (<b>अतिप्रवाह</b>) और सिर्फ़ {m} रखा जाता है।","sw.buPat":"{b} बिट से 2 × 2 × … = <b>{V}</b> पैटर्न बनते हैं। एक बिट और जोड़ने से ये दोगुने हो जाते हैं।","sw.buPat1":"{b} बिट से 2 × 2 × … = <b>{V}</b> पैटर्न बनते हैं। एक बिट और जोड़ने से ये दोगुने हो जाते हैं।","sw.buTry":"करके देखो: 8 बिट के साथ n को 255 करो। हर बल्ब जल जाता है।","sw.tx0c":"कंप्यूटर अक्षरों को संख्याओं के रूप में रखते हैं। कोड {n} अक्षर \"{ch}\" है।","sw.tx0s":"कंप्यूटर अक्षरों को संख्याओं के रूप में रखते हैं। कोड {n} एक खाली जगह या छिपा हुआ नियंत्रण चिह्न है।","sw.tx1":"<b>अक्षर कोड</b> तालिका (आस्की, और हर लिपि के लिए यूनिकोड) हर अक्षर को एक संख्या देती है; वह संख्या बिटों में रखी जाती है।","sw.tx2":"{n} = {p}, इसलिए यह बाइट <b>{g}</b> के रूप में रखा जाता है।","sw.tx3":"बड़ा \"A\" 65 है और छोटा \"a\" 97: इनमें 32 का अंतर है, सिर्फ़ एक बिट।","sw.txTry":"करके देखो: n को 97 करो। एक बल्ब बदलता है और \"A\" बन जाता है \"a\"।","sw.px0":"फ़ोटो का हर बिंदु (पिक्सेल) अपना रंग {b} बिट में रखता है।","sw.px01":"फ़ोटो का हर बिंदु (पिक्सेल) अपना रंग {b} बिट में रखता है।","sw.px1":"{b} बिट से <b>{V}</b> रंग मिलते हैं (2 को {b} बार गुणा)। स्क्रीन लाल, हरा और नीला मिलाती हैं; हर एक के 8 बिट मिलाकर 24 बिट।","sw.px11":"{b} बिट से <b>{V}</b> रंग मिलते हैं (2 को {b} बार गुणा)। स्क्रीन लाल, हरा और नीला मिलाती हैं; हर एक के 8 बिट मिलाकर 24 बिट।","sw.px2":"1920 × 1080 की फ़ोटो: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 बिट = 1 बाइट; MB = दस लाख बाइट)।","sw.px3":"ज़्यादा बिट: रंग ज़्यादा चिकने, पर फ़ाइलें बड़ी।","sw.pxTry":"करके देखो: बिट घटाकर 4 करो। रंग पट्टियों में बदल जाते हैं।","sw.so0":"ध्वनि को एक सेकंड में 44,100 बार मापा जाता है, और हर माप (नमूना) {b} बिट में रखा जाता है।","sw.so01":"ध्वनि को एक सेकंड में 44,100 बार मापा जाता है, और हर माप (नमूना) {b} बिट में रखा जाता है।","sw.so1":"{b} बिट से आवाज़ के <b>{V}</b> स्तर मिलते हैं; हर नमूना सबसे पास वाले स्तर पर पूर्णांकित होता है।","sw.so2":"एक मिनट: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>।","sw.so3":"बहुत कम बिट हों तो सीढ़ियाँ सरसराहट जैसी सुनाई देती हैं; ज़्यादा बिट बेहतर सुनाई देते हैं पर ज़्यादा जगह लेते हैं।","sw.soTry":"करके देखो: 16 बिट (संगीत की गुणवत्ता) रखो, फिर 8 (फ़ोन की गुणवत्ता)।","sw.co0":"एक पंक्ति में एक ही रंग के {n} पिक्सेल हैं, हर एक {b} बिट का।","sw.co1":"<b>संपीडन</b> वही डेटा कम बिटों में रखता है। <b>क्रम-लंबाई</b> कोडिंग हर पिक्सेल की जगह \"कितने + कौन-सा रंग\" लिखती है।","sw.co2":"सीधे: {n} × {b} = {raw} बिट। क्रम-लंबाई: गिनती के लिए 8 बिट + रंग के लिए {b} = {rle} बिट।","sw.co2z":"(0 पिक्सेल: बोर्ड कम से कम 1 गिनता है।)","sw.coYes":"यानी लगभग <b>{k} : 1</b> छोटा।","sw.coNo":"यहाँ क्रम-लंबाई <b>छोटी नहीं</b> है: पंक्ति इतनी छोटी है कि कुछ नहीं बचता।","sw.coTry":"करके देखो: n को 1 करो। क्रम-लंबाई कोडिंग इसे छोटा नहीं, बड़ा कर देती है।",
  "ex.signed":"➖ ऋण संख्याएँ: दो का पूरक","ex.parity":"📡 त्रुटि जाँच: समता बिट","v.pat":"बिट पैटर्न","v.uns":"चिह्न रहित मान","v.tc":"दो के पूरक का मान","v.range":"8 बिट की सीमा","v.data":"7 डेटा बिट","v.pb":"समता बिट","v.sent":"भेजा","v.got":"मिला","v.chk":"समता जाँच","c.ovf":"−128 का 8 बिट में कोई धन जोड़ीदार नहीं (अतिप्रवाह)","c.flip":"हर बिट उलटो","c.negok":"ऋण रूप","c.ones":"1 की संख्या: {c}","c.noise":"शोर बिट {k} उलट देता है","c.pok":"1 की संख्या सम: स्वीकार","c.perr":"1 की संख्या विषम: त्रुटि पकड़ी","c.even":"सम समता: कुल 1 सम हैं","c.one":"1 उलटा बिट → पकड़ा गया","c.two":"2 उलटे बिट → छूट गए","t1.signed":"दो के पूरक में सबसे बायाँ बिट −128 का होता है, +128 का नहीं। इसलिए {s} का अर्थ {v} है, जबकि चिह्न रहित संख्या के रूप में यह {n} है।","t2.signed":"ऋण बनाने के लिए हर बिट उलटो ({f}) और 1 जोड़ो: {m}। किसी संख्या और उसके ऋण का योग 0000 0000 आता है।","t2.signedx":"−128 (1000 0000) विशेष है: उलटकर 1 जोड़ने पर फिर 1000 0000 आता है, क्योंकि +128, 8 बिट में नहीं समाता।","t3.signed":"8 बिट −128 … 127 रखते हैं। 127 + 1 अतिप्रवाह होकर −128 बन जाता है, इसलिए प्रोग्रामों को सीमा जाँचनी चाहिए।","t1.parity":"7 डेटा बिट {d} में {c} इकाइयाँ हैं। सम समता में अतिरिक्त बिट {pb} है, इसलिए पूरे बाइट में 1 की संख्या सम है।","t2.parity":"शोर ने बिट {k} उलट दिया: मिले बाइट {g} में 1 की संख्या विषम है, इसलिए प्राप्तकर्ता समझ जाता है कि गड़बड़ है और फिर से माँगता है।","t2.parityok":"मिले बाइट {g} में अब भी 1 की संख्या सम है, इसलिए वह स्वीकार है।","t3.parity":"समता किसी एक उलटे बिट को पकड़ती है पर दो को नहीं। बारकोड के जाँच अंक और बहुमत मतदान (हर बिट 3 बार) अधिक त्रुटियाँ पकड़ते हैं।","q1.signed":"बोर्ड पर: 8 बिट दो के पूरक का पैटर्न {s}। यह किस संख्या को दर्शाता है?","s.tc":"सबसे बायाँ बिट −128 का है","q1.parity":"बोर्ड पर: डेटा बिट {d} में सम समता बिट जोड़ो। कौन-सा बाइट भेजा जाता है?","s.pb":"समता बिट = {p}","q2.signed":"{v} को 8 बिट दो के पूरक में लिखो।","q3.signed":"8 बिट दो के पूरक में {a} और {b} जोड़ो। क्या उत्तर सही है?","s3.ovf":"परिणाम {v} पढ़ा जाता है: अतिप्रवाह","s3.ok":"परिणाम {v} सीमा में है","a3.ovf":"अतिप्रवाह: {v} पढ़ा जाता है","q4.parity":"सम समता प्रयोग होती है। बाइट {g} आता है। स्वीकार करें या त्रुटि बताएँ?",
  "name":"बिट और बाइट: द्विआधारी, पाठ, चित्र, ध्वनि और संपीडन",
  "fsub":"द्विआधारी संख्या में हर स्थान अपने दाएँ वाले से दोगुना होता है (1, 2, 4, 8 …); b बिट 2ᵇ अलग मान रख सकते हैं; 8 बिट = 1 बाइट",
  "idea":"कंप्यूटर सब कुछ बिट के रूप में रखता है, 0 या 1। बिटों के समूह संख्याएँ (द्विआधारी), अक्षर (आस्की और यूनिकोड जैसे वर्ण कोड), रंग (लाल, हरे, नीले स्तरों वाले पिक्सेल) और ध्वनियाँ (नमूने) दर्शाते हैं। ज़्यादा बिट से ज़्यादा मान, पर बड़ी फ़ाइलें; इसलिए संपीडन वही आँकड़े छोटे रूप में रखने के तरीके खोजता है।",
  "p.n":"मान n","p.b":"बिटों की संख्या b",
  "ex.bulbs":"💡 आठ बल्ब: द्विआधारी में संख्या","ex.text":"🔤 अक्षर संख्याओं के रूप में (आस्की, यूनिकोड)","ex.pixel":"🎨 पिक्सेल और रंग-गहराई","ex.sound":"🎵 ध्वनि नमूनों के रूप में","ex.compress":"🗜️ फ़ाइलें छोटी करना: संपीडन",
  "v.bin":"द्विआधारी में","v.V":"b बिट से मान","v.code":"वर्ण कोड","v.char":"वर्ण","v.colours":"संभव रंग","v.img":"1920 × 1080 की फ़ोटो","v.levels":"आवाज़ के स्तर","v.snd":"एक मिनट की ध्वनि","v.run":"पंक्ति में पिक्सेल","v.raw":"सीधे रखने पर बिट","v.rle":"क्रम-लंबाई से बिट","v.ratio":"संपीडन अनुपात",
  "t1.bulbs":"{b} बिट में {n} द्विआधारी में {s} है: हर जला बल्ब अपना स्थानीय मान जोड़ता है।",
  "t1.over":"{n}, {b} बिट में नहीं समाता: वे केवल 0 से {V} − 1 तक रख सकते हैं, इसलिए ऊपर के बिट खो जाते हैं (अतिप्रवाह) और केवल {m} बचता है।",
  "t2.bulbs":"{b} बिट से {V} अलग प्रतिरूप बनते हैं। एक बिट और जोड़ो तो दोगुने।",
  "t3.bulbs":"पूछो: 8 बल्ब सबसे बड़ी कौन-सी संख्या दिखा सकते हैं? (255 = 128 + 64 + … + 1।) 1 जोड़ें तो क्या होगा?",
  "t1.text":"बोर्ड वाले अक्षर का कोड {n} है; कंप्यूटर उसे बल्बों में दिखी बाइट की तरह रखता है।",
  "t2.text":"आस्की अंग्रेज़ी अक्षरों, अंकों और चिह्नों को 0–127 कोड देता है। यूनिकोड इसे हर लिपि तक बढ़ाता है: अ, అ, அ, ಅ और इमोजी सबकी अपनी संख्या है, और उन्हें 2 या अधिक बाइट चाहिए।",
  "t3.text":"पूछो: 'A' 65 है और 'a' 97। अंतर कितना है और कौन-सा बिट अलग है? (32: एक ही बिट।)",
  "t1.pixel":"प्रति पिक्सेल {b} बिट से हर पिक्सेल {V} रंगों में से एक हो सकता है। तब 1920 × 1080 की फ़ोटो को संपीडन से पहले लगभग {img} MB चाहिए।",
  "t2.pixel":"स्क्रीन लाल, हरा और नीला प्रकाश मिलाती है। हर रंग के 8 बिट = प्रति पिक्सेल 24 बिट और लगभग 1.67 करोड़ रंग। कम बिट हों तो चिकनी छाया की जगह रंग की पट्टियाँ दिखती हैं।",
  "t3.pixel":"पूछो: प्रति पिक्सेल 24 बिट वाली फ़ोटो 8 बिट वाली से चिकनी क्यों दिखती है? संग्रहण में इसकी क्या कीमत है?",
  "t1.sound":"हर ध्वनि नमूना {b} बिट में रखा जाता है, इसलिए आवाज़ के {V} स्तर हैं। एक मिनट (प्रति सेकंड 44 100 नमूने, एक चैनल) लगभग {snd} MB लेता है।",
  "t2.sound":"माइक्रोफ़ोन की चिकनी तरंग को प्रति सेकंड कई बार नापकर निकटतम स्तर तक गोल किया जाता है। बहुत कम बिट हों तो सीढ़ियाँ शोर की तरह सुनाई देती हैं।",
  "t3.sound":"पूछो: संगीत फ़ाइलें 16 बिट क्यों इस्तेमाल करती हैं जबकि फ़ोन कॉल 8 से काम चला लेती हैं? (गुणवत्ता बनाम आकार।)",
  "t1.compress":"सीधे रखने पर एक रंग के {n} पिक्सेल {raw} बिट लेते हैं। क्रम-लंबाई कोडिंग 'गिनती + रंग' रखती है: {rle} बिट।",
  "t2.compress":"यानी लगभग {q} : 1। हानिरहित विधियाँ (ज़िप, पीएनजी) आँकड़े हूबहू लौटाती हैं; हानियुक्त विधियाँ (जेपीईजी, एमपी3) वे बारीकियाँ हटाती हैं जो लोग मुश्किल से देखते हैं, ताकि फ़ाइल बहुत छोटी हो।",
  "t3.compress":"पूछो: क्रम-लंबाई कोडिंग कब फ़ाइल को बड़ा कर देती है? (जब हर पिक्सेल पर रंग बदले, जैसे पत्तियों की फ़ोटो।)",
  "t4":"संग्रहण के फ़ैसले संतुलन हैं: स्थानीय संग्रहण बिना इंटरनेट चलता है और निजी रहता है; क्लाउड साझा और सुरक्षित प्रति वाला है पर कनेक्शन और प्रदाता पर भरोसा चाहिए। फ़ाइल प्रारूप आकार, गुणवत्ता और अनुकूलता में संतुलन बनाते हैं।",
  "t5":"8 बिट से एक बाइट। 1 kB = 1000 बाइट, 1 MB = 1000 kB, 1 GB = 1000 MB (कंप्यूटर अक्सर 1000 की जगह 1024 लेते हैं)।",
  "q1.bulbs":"बोर्ड पर: {n} को {b} बिट में द्विआधारी में लिखो।",
  "q1.text":"बोर्ड पर: वर्ण कोड {n} को 8 बिट की द्विआधारी बाइट में लिखो।",
  "q1.pixel":"बोर्ड पर: प्रति पिक्सेल {b} बिट से कितने रंग संभव हैं, और बिना संपीडन के 1920 × 1080 की फ़ोटो कितनी बड़ी है?",
  "a1.pixel":"{V} रंग; लगभग {m} MB",
  "q1.sound":"बोर्ड पर: प्रति नमूना {b} बिट से आवाज़ के कितने स्तर हैं, और प्रति सेकंड 44 100 नमूनों पर एक मिनट की ध्वनि कितनी बड़ी है?",
  "a1.sound":"{V} स्तर; लगभग {m} MB",
  "q1.compress":"बोर्ड पर: एक पंक्ति में एक ही रंग के {n} पिक्सेल हैं, हर एक {b} बिट में। सीधे रखने की तुलना क्रम-लंबाई कोडिंग (8 बिट गिनती और रंग) से करो।",
  "s.raw":"सीधे: {n} × {b} = {r} बिट","s.rle":"क्रम-लंबाई: 8 + {b} = {r} बिट",
  "a1.compress":"लगभग {q} : 1 छोटा",
  "s.place":"दाएँ से स्थानीय मान: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} या उससे बड़ा नहीं समाता: अतिप्रवाह",
  "a.over":"नहीं समाता: {V} से छोटा मान चाहिए",
  "q2":"द्विआधारी बाइट {s} कौन-सी दशमलव संख्या है?",
  "q3":"{n} को द्विआधारी में लिखो।",
  "s3":"बार-बार 2 से भाग दो; शेषफल नीचे से ऊपर पढ़ने पर बिट मिलते हैं",
  "q4":"{k} बिट कितने अलग मान रख सकते हैं?",
  "q5":"एक चित्र {w} × {h} पिक्सेल का है, प्रति पिक्सेल {b} बिट। बिना संपीडन के फ़ाइल कितनी बड़ी है?",
  "q6":"पिक्सेलों की इस पंक्ति को क्रम-लंबाई कोडिंग से संपीडित करो: {s}",
  "s6":"एक ही रंग के हर क्रम को गिनो:",
  "a6":"{a} चिह्न घटकर {b} चिह्न",
  "c.more":"+ {k} और बिट","c.over":"{n} को {V} से ज़्यादा मान चाहिए","c.code":"कोड {n} → ऊपर वाला अक्षर","c.uni":"दूसरी लिपियों के लिए यूनिकोड:","c.bits":"{b} बिट","c.vals":"{V} मान",
  "c.grid":"हर खाना एक पिक्सेल","c.levels":"{V} स्तर","c.grey":"धूसर स्तर {n}","c.rgb":"लाल, हरा, नीला:","c.drawn":"{k} स्तरों में बना","c.permin":"प्रति मिनट",
  "c.rawl":"सीधे: {n} बिट","c.rlel":"क्रम-लंबाई: {n} बिट","c.ratio":"लगभग {q} : 1","c.lossless":"हानिरहित: हूबहू प्रति","c.lossy":"हानियुक्त: छोटी, कुछ बारीकी गई"
 },
 te:{
  "sw.bitW":"<b>బిట్</b> అంటే 0 లేదా 1, బల్బు ఆఫ్ లేదా ఆన్ లాగా. ద్వియాంశంలో ప్రతి స్థానం విలువ దాని కుడి స్థానానికి రెట్టింపు: 1, 2, 4, 8, 16, 32, 64, 128.","sw.sg0":"ఒక బైట్ (8 బిట్లు)లో ఉన్న నమూనా {s}. దీని అర్థం ఋణ సంఖ్య కాగలదా?","sw.sg1":"<b>రెండు పూరకం</b>లో ఎడమ చివరి బిట్‌ను +128 కి బదులు <b>−128</b> గా లెక్కిస్తారు. మిగతా బిట్లు మామూలుగానే లెక్కిస్తారు.","sw.sgNeg":"కాబట్టి {s} = −128 + {m} = <b>{v}</b> (గుర్తులు లేకుండా చదివితే అది {n}).","sw.sgPos":"ఎడమ చివరి బిట్ 0, కాబట్టి ఇది కేవలం <b>{v}</b>, ఒక ధన సంఖ్య.","sw.sg128":"−128 ప్రత్యేకం: దానికి ధన జోడి లేదు, ఎందుకంటే +128 ఎనిమిది బిట్లలో పట్టదు.","sw.sgFlip":"దాని గుర్తు మార్చడానికి: ప్రతి బిట్‌ను తిప్పి 1 కలపండి, అప్పుడు {s} = {v}.","sw.sgTry":"ప్రయత్నించండి: n ని 127, తర్వాత 128 చేయండి. సంఖ్య 127 నుంచి −128 కి దూకుతుంది (అతిప్రవాహం).","sw.pa0":"మనం 7 డేటా బిట్లు, {d}, వాటితో పాటు ఒక అదనపు తనిఖీ బిట్ పంపుతాం.","sw.pa1":"<b>సరి సమత</b>లో తనిఖీ బిట్ 1 ల సంఖ్యను సరి చేస్తుంది. దారిలో ఒక బిట్ తిరిగితే లెక్క బేసి అవుతుంది, దోషం బయటపడుతుంది.","sw.pa2":"డేటాలో ఒకట్లు (1 లు) {c}, కాబట్టి తనిఖీ బిట్ {pb}. పంపినది: {s}.","sw.pa3":"శబ్దం (నాయిస్) బిట్ {k} ని తిప్పుతుంది: అందినది {g}, అందులో ఒకట్లు (1 లు) {c}.","sw.paOk":"లెక్క సరి, కాబట్టి దాన్ని <b>అంగీకరిస్తారు</b>.","sw.paErr":"లెక్క బేసి, కాబట్టి అందుకునేవారు <b>దోషాన్ని గుర్తించి</b> మళ్ళీ అడుగుతారు.","sw.paTry":"ప్రయత్నించండి: తిరిగిన బిట్‌ను జరపడానికి b ని మార్చండి. ఏ ఒక్క బిట్ తిరిగినా పట్టుబడుతుంది; రెండు తిరిగితే తప్పించుకుంటాయి.","sw.bu0":"వరుసలోని బల్బులు {b}, అవి చూపే సంఖ్య {n}.","sw.buFit":"{n} = {p}, కాబట్టి వెలిగే బల్బులు చూపేది <b>{g}</b>.","sw.buOver":"{n} పట్టదు: {b} బిట్లలో 0 నుంచి {mx} వరకే పడుతుంది. అదనపు బిట్లు పోతాయి (<b>అతిప్రవాహం</b>), {m} మాత్రమే నిల్వ అవుతుంది.","sw.buOver1":"{n} పట్టదు: {b} బిట్‌లో 0 నుంచి {mx} వరకే పడుతుంది. అదనపు బిట్లు పోతాయి (<b>అతిప్రవాహం</b>), {m} మాత్రమే నిల్వ అవుతుంది.","sw.buPat":"{b} బిట్లతో 2 × 2 × … = <b>{V}</b> నమూనాలు. ఇంకో బిట్ కలిపితే అవి రెట్టింపు.","sw.buPat1":"{b} బిట్‌తో 2 × 2 × … = <b>{V}</b> నమూనాలు. ఇంకో బిట్ కలిపితే అవి రెట్టింపు.","sw.buTry":"ప్రయత్నించండి: 8 బిట్లతో n ని 255 చేయండి. ప్రతి బల్బూ వెలుగుతుంది.","sw.tx0c":"కంప్యూటర్లు అక్షరాలను సంఖ్యలుగా నిల్వ చేస్తాయి. కోడ్ {n} అంటే అక్షరం \"{ch}\".","sw.tx0s":"కంప్యూటర్లు అక్షరాలను సంఖ్యలుగా నిల్వ చేస్తాయి. కోడ్ {n} అంటే ఖాళీ లేదా కనిపించని నియంత్రణ గుర్తు.","sw.tx1":"<b>అక్షర కోడ్</b> పట్టిక (ఆస్కీ, ప్రతి లిపికీ యూనికోడ్) ప్రతి అక్షరానికి ఒక సంఖ్య ఇస్తుంది; ఆ సంఖ్య బిట్లలో నిల్వ అవుతుంది.","sw.tx2":"{n} = {p}, కాబట్టి ఇది బైట్ <b>{g}</b> గా నిల్వ అవుతుంది.","sw.tx3":"పెద్ద \"A\" 65, చిన్న \"a\" 97: వీటి తేడా 32, ఒక్క బిట్ మాత్రమే.","sw.txTry":"ప్రయత్నించండి: n ని 97 చేయండి. ఒక బల్బు మారుతుంది, \"A\" కాస్తా \"a\" అవుతుంది.","sw.px0":"ఫోటోలోని ప్రతి చుక్క (పిక్సెల్) తన రంగును {b} బిట్లలో నిల్వ చేస్తుంది.","sw.px01":"ఫోటోలోని ప్రతి చుక్క (పిక్సెల్) తన రంగును {b} బిట్‌లో నిల్వ చేస్తుంది.","sw.px1":"{b} బిట్లతో <b>{V}</b> రంగులు వస్తాయి (2 ని {b} సార్లు గుణిస్తే). తెరలు ఎరుపు, ఆకుపచ్చ, నీలం కలుపుతాయి; ఒక్కోదానికి 8 బిట్లు అంటే 24 బిట్లు.","sw.px11":"{b} బిట్‌తో <b>{V}</b> రంగులు వస్తాయి (2 ని {b} సారి గుణిస్తే). తెరలు ఎరుపు, ఆకుపచ్చ, నీలం కలుపుతాయి; ఒక్కోదానికి 8 బిట్లు అంటే 24 బిట్లు.","sw.px2":"1920 × 1080 ఫోటో: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 బిట్లు = 1 బైట్; MB = పది లక్షల బైట్లు).","sw.px3":"ఎక్కువ బిట్లు: రంగులు మృదువుగా, కానీ ఫైళ్లు పెద్దవి.","sw.pxTry":"ప్రయత్నించండి: బిట్లను 4 కి తగ్గించండి. రంగులు పట్టీలుగా మారతాయి.","sw.so0":"శబ్దాన్ని సెకనుకు 44,100 సార్లు కొలుస్తారు, ప్రతి కొలత (నమూనా) {b} బిట్లలో నిల్వ అవుతుంది.","sw.so01":"శబ్దాన్ని సెకనుకు 44,100 సార్లు కొలుస్తారు, ప్రతి కొలత (నమూనా) {b} బిట్‌లో నిల్వ అవుతుంది.","sw.so1":"{b} బిట్లతో <b>{V}</b> శబ్ద స్థాయిలు; ప్రతి నమూనాను దగ్గరి స్థాయికి పూర్ణాంకం చేస్తారు.","sw.so2":"ఒక నిమిషం: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>.","sw.so3":"బిట్లు మరీ తక్కువైతే మెట్లు బుస శబ్దంలా వినిపిస్తాయి; ఎక్కువ బిట్లు బాగా వినిపిస్తాయి కానీ ఎక్కువ చోటు తీసుకుంటాయి.","sw.soTry":"ప్రయత్నించండి: 16 బిట్లు (సంగీత నాణ్యత), తర్వాత 8 (ఫోన్ నాణ్యత) పెట్టండి.","sw.co0":"ఒక వరుసలో ఒకే రంగు పిక్సెల్‌లు {n}, ఒక్కోటి {b} బిట్లు.","sw.co1":"<b>సంపీడనం</b> అదే డేటాను తక్కువ బిట్లలో నిల్వ చేస్తుంది. <b>వరుస-పొడవు</b> సంకేతీకరణ ప్రతి పిక్సెల్‌కు బదులు \"ఎన్ని + ఏ రంగు\" అని రాస్తుంది.","sw.co2":"నేరుగా: {n} × {b} = {raw} బిట్లు. వరుస-పొడవు: లెక్కకు 8 బిట్లు + రంగుకు {b} = {rle} బిట్లు.","sw.co2z":"(0 పిక్సెల్‌లు: బోర్డు కనీసం 1 గా లెక్కిస్తుంది.)","sw.coYes":"అంటే సుమారు <b>{k} : 1</b> చిన్నది.","sw.coNo":"ఇక్కడ వరుస-పొడవు <b>చిన్నది కాదు</b>: వరుస మరీ చిన్నది, ఏమీ ఆదా కాదు.","sw.coTry":"ప్రయత్నించండి: n ని 1 చేయండి. వరుస-పొడవు సంకేతీకరణ దాన్ని చిన్నది కాదు, పెద్దది చేస్తుంది.",
  "ex.signed":"➖ ఋణ సంఖ్యలు: రెండు పూరకం","ex.parity":"📡 దోష తనిఖీ: సమతా బిట్","v.pat":"బిట్ నమూనా","v.uns":"గుర్తు లేని విలువ","v.tc":"రెండు పూరక విలువ","v.range":"8 బిట్ పరిధి","v.data":"7 డేటా బిట్లు","v.pb":"సమతా బిట్","v.sent":"పంపింది","v.got":"అందింది","v.chk":"సమతా తనిఖీ","c.ovf":"−128 కు 8 బిట్లలో ధన జోడి లేదు (అతిప్రవాహం)","c.flip":"ప్రతి బిట్ తిప్పు","c.negok":"ఋణ రూపం","c.ones":"1 ల సంఖ్య: {c}","c.noise":"శబ్దం బిట్ {k} ని తిప్పుతుంది","c.pok":"1 లు సరి సంఖ్య: అంగీకారం","c.perr":"1 లు బేసి సంఖ్య: దోషం గుర్తించబడింది","c.even":"సరి సమత: మొత్తం 1 లు సరి","c.one":"1 బిట్ తిరిగితే → గుర్తిస్తుంది","c.two":"2 బిట్లు తిరిగితే → తప్పిపోతుంది","t1.signed":"రెండు పూరకంలో ఎడమ చివరి బిట్ విలువ −128, +128 కాదు. కాబట్టి {s} అర్థం {v}; గుర్తు లేని సంఖ్యగా అది {n}.","t2.signed":"ఋణం చేయడానికి ప్రతి బిట్ తిప్పి ({f}) 1 కలపండి: {m}. సంఖ్య, దాని ఋణం కలిపితే 0000 0000.","t2.signedx":"−128 (1000 0000) ప్రత్యేకం: తిప్పి 1 కలిపితే మళ్లీ 1000 0000 వస్తుంది, ఎందుకంటే +128 8 బిట్లలో పట్టదు.","t3.signed":"8 బిట్లు −128 … 127 ని ఉంచుతాయి. 127 + 1 అతిప్రవాహమై −128 అవుతుంది, అందుకే ప్రోగ్రాములు పరిధి తనిఖీ చేయాలి.","t1.parity":"7 డేటా బిట్లు {d} లో {c} ఒకట్లు ఉన్నాయి. సరి సమతలో అదనపు బిట్ {pb}, కాబట్టి మొత్తం బైట్‌లో 1 లు సరి సంఖ్య.","t2.parity":"శబ్దం బిట్ {k} ని తిప్పింది: అందిన బైట్ {g} లో 1 లు బేసి, కాబట్టి స్వీకర్తకు తప్పు జరిగిందని తెలిసి మళ్లీ అడుగుతుంది.","t2.parityok":"అందిన బైట్ {g} లో ఇంకా 1 లు సరి సంఖ్య, కాబట్టి అంగీకరిస్తారు.","t3.parity":"సమత ఒక్క తిరిగిన బిట్‌ను పట్టుకుంటుంది కానీ రెండింటిని కాదు. బార్‌కోడ్ తనిఖీ అంకెలు, మెజారిటీ ఓటు (ప్రతి బిట్ 3 సార్లు) ఎక్కువ దోషాలు పట్టుకుంటాయి.","q1.signed":"బోర్డుపై: 8 బిట్ రెండు పూరక నమూనా {s}. ఇది ఏ సంఖ్యను సూచిస్తుంది?","s.tc":"ఎడమ చివరి బిట్ విలువ −128","q1.parity":"బోర్డుపై: డేటా బిట్లు {d} కు సరి సమతా బిట్ చేర్చండి. ఏ బైట్ పంపుతారు?","s.pb":"సమతా బిట్ = {p}","q2.signed":"{v} ను 8 బిట్ రెండు పూరకంలో రాయండి.","q3.signed":"8 బిట్ రెండు పూరకంలో {a}, {b} కలపండి. జవాబు సరైనదా?","s3.ovf":"ఫలితం {v} గా చదువుతారు: అతిప్రవాహం","s3.ok":"ఫలితం {v} పరిధిలో ఉంది","a3.ovf":"అతిప్రవాహం: {v} గా చదువుతారు","q4.parity":"సరి సమత వాడుతున్నారు. బైట్ {g} వచ్చింది. అంగీకరించాలా, దోషం చెప్పాలా?",
  "name":"బిట్లు, బైట్లు: ద్వియాంశం, పాఠ్యం, చిత్రాలు, శబ్దం, సంపీడనం",
  "fsub":"ద్వియాంశ సంఖ్యలో ప్రతి స్థానం దాని కుడి స్థానానికి రెట్టింపు (1, 2, 4, 8 …); b బిట్లు 2ᵇ వేర్వేరు విలువలు ఉంచగలవు; 8 బిట్లు = 1 బైట్",
  "idea":"కంప్యూటర్లు అన్నింటినీ బిట్లుగా, 0 లేదా 1 గా, ఉంచుతాయి. బిట్ల సమూహాలు సంఖ్యలను (ద్వియాంశం), అక్షరాలను (ఆస్కీ, యూనికోడ్ వంటి అక్షర సంకేతాలు), రంగులను (ఎరుపు, ఆకుపచ్చ, నీలం స్థాయిలు గల పిక్సెల్‌లు), శబ్దాలను (నమూనాలు) సూచిస్తాయి. ఎక్కువ బిట్లు అంటే ఎక్కువ విలువలు, కానీ పెద్ద ఫైళ్లు; అందుకే సంపీడనం అదే డేటాను చిన్నగా ఉంచే దారులు వెతుకుతుంది.",
  "p.n":"విలువ n","p.b":"బిట్ల సంఖ్య b",
  "ex.bulbs":"💡 ఎనిమిది బల్బులు: ద్వియాంశంలో సంఖ్య","ex.text":"🔤 అక్షరాలు సంఖ్యలుగా (ఆస్కీ, యూనికోడ్)","ex.pixel":"🎨 పిక్సెల్‌లు, రంగు లోతు","ex.sound":"🎵 శబ్దం నమూనాలుగా","ex.compress":"🗜️ ఫైళ్లను చిన్నవి చేయడం: సంపీడనం",
  "v.bin":"ద్వియాంశంలో","v.V":"b బిట్లతో విలువలు","v.code":"అక్షర సంకేతం","v.char":"అక్షరం","v.colours":"సాధ్యమైన రంగులు","v.img":"1920 × 1080 ఫోటో","v.levels":"శబ్ద స్థాయిలు","v.snd":"ఒక నిమిషం శబ్దం","v.run":"వరుసలో పిక్సెల్‌లు","v.raw":"నేరుగా ఉంచితే బిట్లు","v.rle":"వరుస-పొడవుతో బిట్లు","v.ratio":"సంపీడన నిష్పత్తి",
  "t1.bulbs":"{b} బిట్లలో {n} ద్వియాంశంలో {s}: వెలిగిన ప్రతి బల్బు తన స్థాన విలువను కలుపుతుంది.",
  "t1.over":"{n}, {b} బిట్లలో పట్టదు: అవి 0 నుంచి {V} − 1 వరకే ఉంచగలవు, కాబట్టి పై బిట్లు పోతాయి (పొంగిపోవడం), {m} మాత్రమే మిగులుతుంది.",
  "t2.bulbs":"{b} బిట్లతో {V} వేర్వేరు నమూనాలు. ఇంకో బిట్ కలిపితే రెట్టింపు.",
  "t3.bulbs":"అడగండి: 8 బల్బులు చూపగల అతి పెద్ద సంఖ్య ఏది? (255 = 128 + 64 + … + 1.) 1 కలిపితే ఏమవుతుంది?",
  "t1.text":"బోర్డుపై అక్షరం సంకేతం {n}; కంప్యూటర్ దాన్ని బల్బుల్లో చూపిన బైట్‌గా ఉంచుతుంది.",
  "t2.text":"ఆస్కీ ఆంగ్ల అక్షరాలు, అంకెలు, గుర్తులకు 0–127 సంకేతాలు ఇస్తుంది. యూనికోడ్ దీన్ని ప్రతి లిపికి విస్తరిస్తుంది: अ, అ, அ, ಅ, ఎమోజీలకు సొంత సంఖ్యలు ఉన్నాయి, వాటికి 2 లేదా అంతకంటే ఎక్కువ బైట్లు కావాలి.",
  "t3.text":"అడగండి: 'A' 65, 'a' 97. తేడా ఎంత, ఏ బిట్ మారింది? (32: ఒక్క బిట్.)",
  "t1.pixel":"పిక్సెల్‌కు {b} బిట్లతో ప్రతి పిక్సెల్ {V} రంగుల్లో ఒకటి కావచ్చు. 1920 × 1080 ఫోటోకు సంపీడనం ముందు సుమారు {img} MB కావాలి.",
  "t2.pixel":"తెరలు ఎరుపు, ఆకుపచ్చ, నీలం కాంతిని కలుపుతాయి. ఒక్కోదానికి 8 బిట్లు = పిక్సెల్‌కు 24 బిట్లు, సుమారు 1.67 కోట్ల రంగులు. బిట్లు తక్కువైతే సున్నితమైన ఛాయల బదులు రంగు పట్టీలు కనిపిస్తాయి.",
  "t3.pixel":"అడగండి: పిక్సెల్‌కు 24 బిట్ల ఫోటో 8 బిట్ల దానికంటే ఎందుకు సున్నితంగా ఉంటుంది? నిల్వలో దాని ఖర్చు ఎంత?",
  "t1.sound":"ప్రతి శబ్ద నమూనా {b} బిట్లతో ఉంచబడుతుంది, కాబట్టి {V} శబ్ద స్థాయిలు. ఒక నిమిషం (సెకనుకు 44 100 నమూనాలు, ఒక ఛానెల్) సుమారు {snd} MB.",
  "t2.sound":"మైక్రోఫోన్ నున్నని తరంగాన్ని సెకనుకు చాలాసార్లు కొలిచి దగ్గరి స్థాయికి సరిచేస్తారు. బిట్లు చాలా తక్కువైతే మెట్లు శబ్ద కాలుష్యంలా వినిపిస్తాయి.",
  "t3.sound":"అడగండి: సంగీత ఫైళ్లు 16 బిట్లు ఎందుకు వాడతాయి, ఫోన్ కాల్స్ 8 తో ఎలా సరిపెడతాయి? (నాణ్యత vs పరిమాణం.)",
  "t1.compress":"నేరుగా ఉంచితే ఒకే రంగు {n} పిక్సెల్‌లకు {raw} బిట్లు. వరుస-పొడవు సంకేతీకరణ 'లెక్క + రంగు' ఉంచుతుంది: {rle} బిట్లు.",
  "t2.compress":"అంటే సుమారు {q} : 1. నష్టరహిత పద్ధతులు (జిప్, పీఎన్‌జీ) డేటాను ఖచ్చితంగా తిరిగి ఇస్తాయి; నష్టసహిత పద్ధతులు (జేపెగ్, ఎంపీ3) మనం గమనించని వివరాలను తీసేసి ఫైళ్లను చాలా చిన్నవి చేస్తాయి.",
  "t3.compress":"అడగండి: వరుస-పొడవు సంకేతీకరణ ఎప్పుడు ఫైల్‌ను పెద్దది చేస్తుంది? (ప్రతి పిక్సెల్‌కు రంగు మారితే, ఆకుల ఫోటోలా.)",
  "t4":"నిల్వ ఎంపికలు సమతుల్యతలు: స్థానిక నిల్వ ఇంటర్నెట్ లేకున్నా పనిచేస్తుంది, ప్రైవేటుగా ఉంటుంది; క్లౌడ్ పంచుకోవచ్చు, బ్యాకప్ ఉంటుంది కానీ కనెక్షన్, సేవాదారుపై నమ్మకం కావాలి. ఫైల్ రూపాలు పరిమాణం, నాణ్యత, అనుకూలతల మధ్య సమతుల్యత.",
  "t5":"8 బిట్లు ఒక బైట్. 1 kB = 1000 బైట్లు, 1 MB = 1000 kB, 1 GB = 1000 MB (కంప్యూటర్లు తరచూ 1000 బదులు 1024 వాడతాయి).",
  "q1.bulbs":"బోర్డుపై: {n} ని {b} బిట్లతో ద్వియాంశంలో రాయండి.",
  "q1.text":"బోర్డుపై: అక్షర సంకేతం {n} ని 8 బిట్ల ద్వియాంశ బైట్‌గా రాయండి.",
  "q1.pixel":"బోర్డుపై: పిక్సెల్‌కు {b} బిట్లతో ఎన్ని రంగులు సాధ్యం, సంపీడనం లేకుండా 1920 × 1080 ఫోటో ఎంత పెద్దది?",
  "a1.pixel":"{V} రంగులు; సుమారు {m} MB",
  "q1.sound":"బోర్డుపై: నమూనాకు {b} బిట్లతో ఎన్ని శబ్ద స్థాయిలు, సెకనుకు 44 100 నమూనాలతో ఒక నిమిషం శబ్దం ఎంత పెద్దది?",
  "a1.sound":"{V} స్థాయిలు; సుమారు {m} MB",
  "q1.compress":"బోర్డుపై: ఒక వరుసలో ఒకే రంగు {n} పిక్సెల్‌లు, ఒక్కోటి {b} బిట్లతో. నేరుగా ఉంచడాన్ని వరుస-పొడవు సంకేతీకరణతో (8 బిట్ల లెక్క, రంగు) పోల్చండి.",
  "s.raw":"నేరుగా: {n} × {b} = {r} బిట్లు","s.rle":"వరుస-పొడవు: 8 + {b} = {r} బిట్లు",
  "a1.compress":"సుమారు {q} : 1 చిన్నది",
  "s.place":"కుడి నుంచి స్థాన విలువలు: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} లేదా అంతకంటే పెద్దది పట్టదు: పొంగిపోవడం",
  "a.over":"పట్టదు: {V} కంటే తక్కువ విలువ కావాలి",
  "q2":"ద్వియాంశ బైట్ {s} ఏ దశాంశ సంఖ్య?",
  "q3":"{n} ని ద్వియాంశంలో రాయండి.",
  "s3":"మళ్ళీ మళ్ళీ 2 తో భాగించండి; శేషాలను కింది నుంచి పైకి చదివితే బిట్లు",
  "q4":"{k} బిట్లు ఎన్ని వేర్వేరు విలువలు ఉంచగలవు?",
  "q5":"ఒక చిత్రం {w} × {h} పిక్సెల్‌లు, పిక్సెల్‌కు {b} బిట్లు. సంపీడనం లేకుండా ఫైల్ ఎంత పెద్దది?",
  "q6":"ఈ పిక్సెల్ వరుసను వరుస-పొడవు సంకేతీకరణతో సంపీడనం చేయండి: {s}",
  "s6":"ఒకే రంగు ప్రతి వరుసను లెక్కించండి:",
  "a6":"{a} గుర్తులు {b} గుర్తులుగా",
  "c.more":"+ ఇంకా {k} బిట్లు","c.over":"{n} కి {V} కంటే ఎక్కువ విలువలు కావాలి","c.code":"సంకేతం {n} → పై అక్షరం","c.uni":"ఇతర లిపులకు యూనికోడ్:","c.bits":"{b} బిట్లు","c.vals":"{V} విలువలు",
  "c.grid":"ప్రతి గడి ఒక పిక్సెల్","c.levels":"{V} స్థాయిలు","c.grey":"బూడిద స్థాయి {n}","c.rgb":"ఎరుపు, ఆకుపచ్చ, నీలం:","c.drawn":"{k} స్థాయిలతో గీసింది","c.permin":"నిమిషానికి",
  "c.rawl":"నేరుగా: {n} బిట్లు","c.rlel":"వరుస-పొడవు: {n} బిట్లు","c.ratio":"సుమారు {q} : 1","c.lossless":"నష్టరహితం: ఖచ్చితమైన ప్రతి","c.lossy":"నష్టసహితం: చిన్నది, కొంత వివరం పోతుంది"
 },
 ta:{
  "sw.bitW":"<b>பிட்</b> என்பது 0 அல்லது 1, விளக்கு அணைந்தது அல்லது எரிவது போல. இருமத்தில் ஒவ்வோர் இடத்தின் மதிப்பும் அதன் வலப்பக்க இடத்தின் இரு மடங்கு: 1, 2, 4, 8, 16, 32, 64, 128.","sw.sg0":"ஒரு பைட்டில் (8 பிட்கள்) உள்ள அமைப்பு {s}. இது ஓர் எதிர் எண்ணைக் குறிக்க முடியுமா?","sw.sg1":"<b>இரண்டின் நிரப்பியில்</b> இடக்கோடி பிட் +128 க்குப் பதிலாக <b>−128</b> என எண்ணப்படுகிறது. மற்ற பிட்கள் வழக்கம் போலவே எண்ணப்படுகின்றன.","sw.sgNeg":"எனவே {s} = −128 + {m} = <b>{v}</b> (குறிகள் இல்லாமல் படித்தால் அது {n}).","sw.sgPos":"இடக்கோடி பிட் 0, எனவே இது வெறும் <b>{v}</b>, ஒரு நேர் எண்.","sw.sg128":"−128 சிறப்பானது: அதற்கு நேர் இணை இல்லை, ஏனெனில் +128 எட்டு பிட்களில் அடங்காது.","sw.sgFlip":"அதன் குறியை மாற்ற: ஒவ்வொரு பிட்டையும் புரட்டி 1 ஐக் கூட்டுங்கள், கிடைப்பது {s} = {v}.","sw.sgTry":"முயன்று பாருங்கள்: n ஐ 127, பிறகு 128 ஆக்குங்கள். எண் 127 இலிருந்து −128 க்குத் தாவுகிறது (வழிதல்).","sw.pa0":"நாம் 7 தரவு பிட்கள், {d}, அதோடு ஒரு கூடுதல் சோதனை பிட் அனுப்புகிறோம்.","sw.pa1":"<b>இரட்டைச் சமநிலையில்</b> சோதனை பிட் 1 களின் எண்ணிக்கையை இரட்டையாக்குகிறது. வழியில் ஒரு பிட் புரண்டால் எண்ணிக்கை ஒற்றையாகி, பிழை தெரிந்துவிடும்.","sw.pa2":"தரவில் உள்ள ஒன்றுகள் (1 கள்) {c}, எனவே சோதனை பிட் {pb}. அனுப்பியது: {s}.","sw.pa3":"இரைச்சல் பிட் {k} ஐப் புரட்டுகிறது: கிடைத்தது {g}, அதில் ஒன்றுகள் (1 கள்) {c}.","sw.paOk":"எண்ணிக்கை இரட்டை, எனவே அது <b>ஏற்கப்படுகிறது</b>.","sw.paErr":"எண்ணிக்கை ஒற்றை, எனவே பெறுபவர் <b>பிழையைக் கண்டறிந்து</b> மீண்டும் கேட்கிறார்.","sw.paTry":"முயன்று பாருங்கள்: புரண்ட பிட்டை நகர்த்த b ஐ மாற்றுங்கள். எந்த ஒரு பிட் புரண்டாலும் பிடிபடும்; இரண்டு புரண்டால் தப்பிவிடும்.","sw.bu0":"வரிசையில் உள்ள விளக்குகள் {b}, அவை காட்டும் எண் {n}.","sw.buFit":"{n} = {p}, எனவே எரியும் விளக்குகள் காட்டுவது <b>{g}</b>.","sw.buOver":"{n} அடங்காது: {b} பிட்களில் 0 முதல் {mx} வரை மட்டுமே அடங்கும். கூடுதல் பிட்கள் இழக்கப்படுகின்றன (<b>வழிதல்</b>), {m} மட்டுமே சேமிக்கப்படுகிறது.","sw.buOver1":"{n} அடங்காது: {b} பிட்டில் 0 முதல் {mx} வரை மட்டுமே அடங்கும். கூடுதல் பிட்கள் இழக்கப்படுகின்றன (<b>வழிதல்</b>), {m} மட்டுமே சேமிக்கப்படுகிறது.","sw.buPat":"{b} பிட்களில் 2 × 2 × … = <b>{V}</b> அமைப்புகள். இன்னொரு பிட் சேர்த்தால் அவை இரு மடங்கு.","sw.buPat1":"{b} பிட்டில் 2 × 2 × … = <b>{V}</b> அமைப்புகள். இன்னொரு பிட் சேர்த்தால் அவை இரு மடங்கு.","sw.buTry":"முயன்று பாருங்கள்: 8 பிட்களுடன் n ஐ 255 ஆக்குங்கள். எல்லா விளக்குகளும் எரியும்.","sw.tx0c":"கணினிகள் எழுத்துகளை எண்களாகச் சேமிக்கின்றன. குறியீடு {n} என்பது எழுத்து \"{ch}\".","sw.tx0s":"கணினிகள் எழுத்துகளை எண்களாகச் சேமிக்கின்றன. குறியீடு {n} என்பது இடைவெளி அல்லது மறைந்த கட்டுப்பாட்டுக் குறி.","sw.tx1":"<b>எழுத்துக் குறியீட்டு</b> அட்டவணை (ஆஸ்கி, ஒவ்வொரு எழுத்துமுறைக்கும் யூனிகோட்) ஒவ்வோர் எழுத்துக்கும் ஓர் எண்ணைத் தருகிறது; அந்த எண் பிட்களில் சேமிக்கப்படுகிறது.","sw.tx2":"{n} = {p}, எனவே இது பைட் <b>{g}</b> ஆகச் சேமிக்கப்படுகிறது.","sw.tx3":"பெரிய \"A\" 65, சிறிய \"a\" 97: இவற்றின் வேறுபாடு 32, ஒரே ஒரு பிட்.","sw.txTry":"முயன்று பாருங்கள்: n ஐ 97 ஆக்குங்கள். ஒரு விளக்கு மாறுகிறது, \"A\" ஆனது \"a\" ஆகிறது.","sw.px0":"புகைப்படத்தின் ஒவ்வொரு புள்ளியும் (படப்புள்ளி) தன் வண்ணத்தை {b} பிட்களில் சேமிக்கிறது.","sw.px01":"புகைப்படத்தின் ஒவ்வொரு புள்ளியும் (படப்புள்ளி) தன் வண்ணத்தை {b} பிட்டில் சேமிக்கிறது.","sw.px1":"{b} பிட்களில் <b>{V}</b> வண்ணங்கள் கிடைக்கின்றன (2 ஐ {b} முறை பெருக்கினால்). திரைகள் சிவப்பு, பச்சை, நீலத்தைக் கலக்கின்றன; ஒவ்வொன்றுக்கும் 8 பிட்கள் என்றால் 24 பிட்கள்.","sw.px11":"{b} பிட்டில் <b>{V}</b> வண்ணங்கள் கிடைக்கின்றன (2 ஐ {b} முறை பெருக்கினால்). திரைகள் சிவப்பு, பச்சை, நீலத்தைக் கலக்கின்றன; ஒவ்வொன்றுக்கும் 8 பிட்கள் என்றால் 24 பிட்கள்.","sw.px2":"1920 × 1080 புகைப்படம்: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 பிட்கள் = 1 பைட்; MB = பத்து லட்சம் பைட்டுகள்).","sw.px3":"அதிக பிட்கள்: வண்ணங்கள் மென்மையாக, ஆனால் கோப்புகள் பெரிதாக.","sw.pxTry":"முயன்று பாருங்கள்: பிட்களை 4 ஆகக் குறையுங்கள். வண்ணங்கள் பட்டைகளாக மாறுகின்றன.","sw.so0":"ஒலி வினாடிக்கு 44,100 முறை அளக்கப்படுகிறது, ஒவ்வோர் அளவீடும் (மாதிரி) {b} பிட்களில் சேமிக்கப்படுகிறது.","sw.so01":"ஒலி வினாடிக்கு 44,100 முறை அளக்கப்படுகிறது, ஒவ்வோர் அளவீடும் (மாதிரி) {b} பிட்டில் சேமிக்கப்படுகிறது.","sw.so1":"{b} பிட்களில் <b>{V}</b> ஒலி நிலைகள்; ஒவ்வொரு மாதிரியும் அருகிலுள்ள நிலைக்கு முழுமையாக்கப்படுகிறது.","sw.so2":"ஒரு நிமிடம்: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>.","sw.so3":"பிட்கள் மிகக் குறைவானால் படிகள் சீறல் ஒலியாகக் கேட்கும்; அதிக பிட்கள் நன்றாக ஒலிக்கும், ஆனால் அதிக இடம் எடுக்கும்.","sw.soTry":"முயன்று பாருங்கள்: 16 பிட்கள் (இசைத் தரம்), பிறகு 8 (தொலைபேசித் தரம்) வையுங்கள்.","sw.co0":"ஒரு வரிசையில் ஒரே வண்ணப் படப்புள்ளிகள் {n}, ஒவ்வொன்றும் {b} பிட்கள்.","sw.co1":"<b>சுருக்கம்</b> அதே தரவைக் குறைவான பிட்களில் சேமிக்கிறது. <b>தொடர்-நீளக்</b> குறியாக்கம் ஒவ்வொரு படப்புள்ளிக்கும் பதிலாக \"எத்தனை + எந்த வண்ணம்\" என்று எழுதுகிறது.","sw.co2":"நேரடியாக: {n} × {b} = {raw} பிட்கள். தொடர்-நீளம்: எண்ணிக்கைக்கு 8 பிட்கள் + வண்ணத்துக்கு {b} = {rle} பிட்கள்.","sw.co2z":"(0 படப்புள்ளிகள்: பலகை குறைந்தது 1 என எண்ணுகிறது.)","sw.coYes":"அதாவது சுமார் <b>{k} : 1</b> சிறியது.","sw.coNo":"இங்கே தொடர்-நீளம் <b>சிறியது அல்ல</b>: வரிசை மிகக் குறுகியது, எதுவும் மிச்சமாகாது.","sw.coTry":"முயன்று பாருங்கள்: n ஐ 1 ஆக்குங்கள். தொடர்-நீளக் குறியாக்கம் அதைச் சிறிதாக்காமல் பெரிதாக்குகிறது.",
  "ex.signed":"➖ எதிர் எண்கள்: இரண்டின் நிரப்பி","ex.parity":"📡 பிழைச் சோதனை: சமநிலை பிட்","v.pat":"பிட் அமைப்பு","v.uns":"குறியற்ற மதிப்பு","v.tc":"இரண்டின் நிரப்பி மதிப்பு","v.range":"8 பிட் வீச்சு","v.data":"7 தரவு பிட்கள்","v.pb":"சமநிலை பிட்","v.sent":"அனுப்பியது","v.got":"பெற்றது","v.chk":"சமநிலைச் சோதனை","c.ovf":"−128 க்கு 8 பிட்டில் நேர் இணை இல்லை (வழிதல்)","c.flip":"ஒவ்வொரு பிட்டையும் புரட்டு","c.negok":"எதிர் வடிவம்","c.ones":"1 களின் எண்ணிக்கை: {c}","c.noise":"இரைச்சல் பிட் {k} ஐப் புரட்டுகிறது","c.pok":"1 கள் இரட்டை எண்ணிக்கை: ஏற்பு","c.perr":"1 கள் ஒற்றை எண்ணிக்கை: பிழை கண்டறியப்பட்டது","c.even":"இரட்டைச் சமநிலை: மொத்த 1 கள் இரட்டை","c.one":"1 பிட் புரண்டால் → கண்டறியும்","c.two":"2 பிட்கள் புரண்டால் → தவறும்","t1.signed":"இரண்டின் நிரப்பியில் இடக்கோடி பிட்டின் மதிப்பு −128, +128 அல்ல. எனவே {s} என்பது {v}; குறியற்ற எண்ணாக அது {n}.","t2.signed":"எதிராக்க ஒவ்வொரு பிட்டையும் புரட்டி ({f}) 1 கூட்டுக: {m}. ஓர் எண்ணும் அதன் எதிரும் சேர்ந்தால் 0000 0000.","t2.signedx":"−128 (1000 0000) சிறப்பானது: புரட்டி 1 கூட்டினால் மீண்டும் 1000 0000, ஏனெனில் +128, 8 பிட்டில் அடங்காது.","t3.signed":"8 பிட்கள் −128 … 127 ஐ வைத்திருக்கும். 127 + 1 வழிந்து −128 ஆகிறது, எனவே நிரல்கள் வீச்சைச் சோதிக்க வேண்டும்.","t1.parity":"7 தரவு பிட்கள் {d} இல் {c} ஒன்றுகள் உள்ளன. இரட்டைச் சமநிலையில் கூடுதல் பிட் {pb}, எனவே முழு பைட்டிலும் 1 கள் இரட்டை எண்ணிக்கை.","t2.parity":"இரைச்சல் பிட் {k} ஐப் புரட்டியது: பெற்ற பைட் {g} இல் 1 கள் ஒற்றை, எனவே பெறுநர் தவறு நடந்ததை அறிந்து மீண்டும் கேட்கிறார்.","t2.parityok":"பெற்ற பைட் {g} இல் இன்னும் 1 கள் இரட்டை எண்ணிக்கை, எனவே ஏற்கப்படுகிறது.","t3.parity":"சமநிலை ஒரு புரண்ட பிட்டைக் கண்டறியும், இரண்டை அல்ல. பட்டைக்குறி சரிபார்ப்பு இலக்கங்களும் பெரும்பான்மை வாக்கும் (ஒவ்வொரு பிட்டும் 3 முறை) கூடுதல் பிழைகளைக் கண்டறியும்.","q1.signed":"பலகையில்: 8 பிட் இரண்டின் நிரப்பி அமைப்பு {s}. இது எந்த எண்ணைக் குறிக்கிறது?","s.tc":"இடக்கோடி பிட்டின் மதிப்பு −128","q1.parity":"பலகையில்: தரவு பிட்கள் {d} உடன் இரட்டைச் சமநிலை பிட்டைச் சேர்க்கவும். எந்த பைட் அனுப்பப்படும்?","s.pb":"சமநிலை பிட் = {p}","q2.signed":"{v} ஐ 8 பிட் இரண்டின் நிரப்பியில் எழுதுக.","q3.signed":"8 பிட் இரண்டின் நிரப்பியில் {a}, {b} ஐக் கூட்டுக. விடை சரியா?","s3.ovf":"விளைவு {v} எனப் படிக்கப்படும்: வழிதல்","s3.ok":"விளைவு {v} வீச்சுக்குள் உள்ளது","a3.ovf":"வழிதல்: {v} எனப் படிக்கப்படும்","q4.parity":"இரட்டைச் சமநிலை பயன்படுகிறது. பைட் {g} வருகிறது. ஏற்பதா, பிழை என்பதா?",
  "name":"பிட்களும் பைட்டுகளும்: இருமம், உரை, படங்கள், ஒலி, சுருக்கம்",
  "fsub":"இரும எண்ணில் ஒவ்வோர் இடமும் தன் வலப்புற இடத்தின் இரு மடங்கு மதிப்பு (1, 2, 4, 8 …); b பிட்கள் 2ᵇ வெவ்வேறு மதிப்புகளை வைக்கும்; 8 பிட்கள் = 1 பைட்",
  "idea":"கணினிகள் எல்லாவற்றையும் பிட்களாக, 0 அல்லது 1 ஆக, சேமிக்கின்றன. பிட் குழுக்கள் எண்களையும் (இருமம்), எழுத்துகளையும் (ஆஸ்கி, யூனிகோடு போன்ற எழுத்துக் குறிகள்), வண்ணங்களையும் (சிவப்பு, பச்சை, நீல நிலைகள் கொண்ட படப்புள்ளிகள்), ஒலிகளையும் (மாதிரிகள்) குறிக்கின்றன. அதிக பிட்கள் அதிக மதிப்புகள் தரும், ஆனால் பெரிய கோப்புகள்; அதனால் சுருக்கம் அதே தரவைச் சிறிதாகச் சேமிக்கும் வழிகளைத் தேடுகிறது.",
  "p.n":"மதிப்பு n","p.b":"பிட்களின் எண்ணிக்கை b",
  "ex.bulbs":"💡 எட்டு விளக்குகள்: இருமத்தில் ஓர் எண்","ex.text":"🔤 எழுத்துகள் எண்களாக (ஆஸ்கி, யூனிகோடு)","ex.pixel":"🎨 படப்புள்ளிகளும் வண்ண ஆழமும்","ex.sound":"🎵 ஒலி மாதிரிகளாக","ex.compress":"🗜️ கோப்புகளைச் சிறிதாக்குதல்: சுருக்கம்",
  "v.bin":"இருமத்தில்","v.V":"b பிட்களில் மதிப்புகள்","v.code":"எழுத்துக் குறி","v.char":"எழுத்து","v.colours":"சாத்தியமான வண்ணங்கள்","v.img":"1920 × 1080 புகைப்படம்","v.levels":"ஒலி நிலைகள்","v.snd":"ஒரு நிமிட ஒலி","v.run":"வரிசையில் படப்புள்ளிகள்","v.raw":"நேரடியாகச் சேமித்தால் பிட்கள்","v.rle":"தொடர்-நீளத்துடன் பிட்கள்","v.ratio":"சுருக்க விகிதம்",
  "t1.bulbs":"{b} பிட்களில் {n} இருமத்தில் {s}: எரியும் ஒவ்வொரு விளக்கும் தன் இட மதிப்பைச் சேர்க்கிறது.",
  "t1.over":"{n}, {b} பிட்களில் அடங்காது: அவை 0 முதல் {V} − 1 வரை மட்டுமே வைக்கும், எனவே மேல் பிட்கள் இழக்கப்படுகின்றன (வழிதல்), {m} மட்டுமே மிஞ்சும்.",
  "t2.bulbs":"{b} பிட்களில் {V} வெவ்வேறு அமைப்புகள். இன்னொரு பிட் சேர்த்தால் இரு மடங்கு.",
  "t3.bulbs":"கேளுங்கள்: 8 விளக்குகள் காட்டக்கூடிய மிகப் பெரிய எண் எது? (255 = 128 + 64 + … + 1.) 1 கூட்டினால் என்ன ஆகும்?",
  "t1.text":"பலகையிலுள்ள எழுத்தின் குறி {n}; கணினி அதை விளக்குகளில் காட்டிய பைட்டாகச் சேமிக்கிறது.",
  "t2.text":"ஆஸ்கி ஆங்கில எழுத்துகள், இலக்கங்கள், குறிகளுக்கு 0–127 குறிகள் தருகிறது. யூனிகோடு இதை எல்லா எழுத்துமுறைகளுக்கும் விரிவாக்குகிறது: अ, అ, அ, ಅ, முகக்குறிகள் எல்லாவற்றுக்கும் தனி எண்கள்; அவற்றுக்கு 2 அல்லது அதிக பைட்டுகள் தேவை.",
  "t3.text":"கேளுங்கள்: 'A' 65, 'a' 97. வேறுபாடு என்ன, எந்த பிட் மாறுகிறது? (32: ஒரே ஒரு பிட்.)",
  "t1.pixel":"படப்புள்ளிக்கு {b} பிட்களில் ஒவ்வொரு படப்புள்ளியும் {V} வண்ணங்களில் ஒன்றாகலாம். 1920 × 1080 புகைப்படத்துக்குச் சுருக்கத்துக்கு முன் சுமார் {img} MB தேவை.",
  "t2.pixel":"திரைகள் சிவப்பு, பச்சை, நீல ஒளியைக் கலக்கின்றன. ஒவ்வொன்றுக்கும் 8 பிட்கள் = படப்புள்ளிக்கு 24 பிட்கள், சுமார் 1.67 கோடி வண்ணங்கள். பிட்கள் குறைந்தால் மென்மையான நிழலுக்குப் பதில் வண்ணப் பட்டைகள் தெரியும்.",
  "t3.pixel":"கேளுங்கள்: படப்புள்ளிக்கு 24 பிட் புகைப்படம் 8 பிட்டை விட ஏன் மென்மையாகத் தெரிகிறது? சேமிப்பில் அதன் விலை என்ன?",
  "t1.sound":"ஒவ்வொரு ஒலி மாதிரியும் {b} பிட்களில் சேமிக்கப்படுகிறது, எனவே {V} ஒலி நிலைகள். ஒரு நிமிடம் (நொடிக்கு 44 100 மாதிரிகள், ஒரு தடம்) சுமார் {snd} MB.",
  "t2.sound":"ஒலிவாங்கியின் மென்மையான அலை நொடிக்குப் பலமுறை அளக்கப்பட்டு அருகிலுள்ள நிலைக்கு முழுமையாக்கப்படுகிறது. பிட்கள் மிகக் குறைவானால் படிகள் இரைச்சலாகக் கேட்கும்.",
  "t3.sound":"கேளுங்கள்: இசைக் கோப்புகள் ஏன் 16 பிட்கள், தொலைபேசி அழைப்புகள் 8 இல் எப்படிச் சமாளிக்கின்றன? (தரம் எதிர் அளவு.)",
  "t1.compress":"நேரடியாகச் சேமித்தால் ஒரே வண்ண {n} படப்புள்ளிகளுக்கு {raw} பிட்கள். தொடர்-நீளக் குறியாக்கம் 'எண்ணிக்கை + வண்ணம்' சேமிக்கிறது: {rle} பிட்கள்.",
  "t2.compress":"அதாவது சுமார் {q} : 1. இழப்பற்ற முறைகள் (ஜிப், பிஎன்ஜி) தரவைத் துல்லியமாக மீட்கின்றன; இழப்புள்ள முறைகள் (ஜேபெக், எம்பி3) நாம் கவனிக்காத விவரங்களை நீக்கிக் கோப்புகளை மிகச் சிறிதாக்குகின்றன.",
  "t3.compress":"கேளுங்கள்: தொடர்-நீளக் குறியாக்கம் எப்போது கோப்பைப் பெரிதாக்கும்? (ஒவ்வொரு படப்புள்ளியிலும் வண்ணம் மாறினால், இலைகளின் புகைப்படம் போல.)",
  "t4":"சேமிப்புத் தேர்வுகள் சமநிலைகள்: உள்ளூர்ச் சேமிப்பு இணையமின்றி இயங்கும், தனிப்பட்டதாக இருக்கும்; மேகக்கணினிச் சேமிப்பு பகிரப்படும், காப்புப்பிரதி உண்டு, ஆனால் இணைப்பும் வழங்குநர் மீது நம்பிக்கையும் தேவை. கோப்பு வடிவங்கள் அளவு, தரம், பொருந்துதல் இடையே சமநிலை.",
  "t5":"8 பிட்கள் ஒரு பைட். 1 kB = 1000 பைட்டுகள், 1 MB = 1000 kB, 1 GB = 1000 MB (கணினிகள் பெரும்பாலும் 1000 க்குப் பதில் 1024 பயன்படுத்துகின்றன).",
  "q1.bulbs":"பலகையில்: {n} ஐ {b} பிட்களில் இருமத்தில் எழுதுக.",
  "q1.text":"பலகையில்: எழுத்துக் குறி {n} ஐ 8 பிட் இரும பைட்டாக எழுதுக.",
  "q1.pixel":"பலகையில்: படப்புள்ளிக்கு {b} பிட்களில் எத்தனை வண்ணங்கள் சாத்தியம், சுருக்கமின்றி 1920 × 1080 புகைப்படம் எவ்வளவு பெரியது?",
  "a1.pixel":"{V} வண்ணங்கள்; சுமார் {m} MB",
  "q1.sound":"பலகையில்: மாதிரிக்கு {b} பிட்களில் எத்தனை ஒலி நிலைகள், நொடிக்கு 44 100 மாதிரிகளில் ஒரு நிமிட ஒலி எவ்வளவு பெரியது?",
  "a1.sound":"{V} நிலைகள்; சுமார் {m} MB",
  "q1.compress":"பலகையில்: ஒரு வரிசையில் ஒரே வண்ண {n} படப்புள்ளிகள், ஒவ்வொன்றும் {b} பிட்களில். நேரடிச் சேமிப்பைத் தொடர்-நீளக் குறியாக்கத்துடன் (8 பிட் எண்ணிக்கை, வண்ணம்) ஒப்பிடுக.",
  "s.raw":"நேரடி: {n} × {b} = {r} பிட்கள்","s.rle":"தொடர்-நீளம்: 8 + {b} = {r} பிட்கள்",
  "a1.compress":"சுமார் {q} : 1 சிறியது",
  "s.place":"வலமிருந்து இட மதிப்புகள்: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} அல்லது அதற்கு மேல் அடங்காது: வழிதல்",
  "a.over":"அடங்காது: {V} ஐ விடக் குறைந்த மதிப்பு வேண்டும்",
  "q2":"இரும பைட் {s} எந்தப் பதின்ம எண்?",
  "q3":"{n} ஐ இருமத்தில் எழுதுக.",
  "s3":"மீண்டும் மீண்டும் 2 ஆல் வகு; மீதிகளைக் கீழிருந்து மேலாகப் படித்தால் பிட்கள்",
  "q4":"{k} பிட்கள் எத்தனை வெவ்வேறு மதிப்புகளை வைக்கும்?",
  "q5":"ஒரு படம் {w} × {h} படப்புள்ளிகள், படப்புள்ளிக்கு {b} பிட்கள். சுருக்கமின்றிக் கோப்பு எவ்வளவு பெரியது?",
  "q6":"இந்தப் படப்புள்ளி வரிசையைத் தொடர்-நீளக் குறியாக்கத்தால் சுருக்குக: {s}",
  "s6":"ஒரே வண்ணத்தின் ஒவ்வொரு தொடரையும் எண்ணு:",
  "a6":"{a} குறிகள் {b} குறிகளாகின்றன",
  "c.more":"+ இன்னும் {k} பிட்கள்","c.over":"{n} க்கு {V} க்கு மேல் மதிப்புகள் வேண்டும்","c.code":"குறி {n} → மேலுள்ள எழுத்து","c.uni":"பிற எழுத்துமுறைகளுக்கு யூனிகோடு:","c.bits":"{b} பிட்கள்","c.vals":"{V} மதிப்புகள்",
  "c.grid":"ஒவ்வொரு கட்டமும் ஒரு படப்புள்ளி","c.levels":"{V} நிலைகள்","c.grey":"சாம்பல் நிலை {n}","c.rgb":"சிவப்பு, பச்சை, நீலம்:","c.drawn":"{k} நிலைகளில் வரைந்தது","c.permin":"நிமிடத்துக்கு",
  "c.rawl":"நேரடி: {n} பிட்கள்","c.rlel":"தொடர்-நீளம்: {n} பிட்கள்","c.ratio":"சுமார் {q} : 1","c.lossless":"இழப்பற்றது: துல்லியப் படி","c.lossy":"இழப்புள்ளது: சிறியது, சில விவரம் இழப்பு"
 },
 kn:{
  "sw.bitW":"<b>ಬಿಟ್</b> ಎಂದರೆ 0 ಅಥವಾ 1, ಬಲ್ಬ್ ಆರಿದಂತೆ ಅಥವಾ ಉರಿದಂತೆ. ದ್ವಿಮಾನದಲ್ಲಿ ಪ್ರತಿ ಸ್ಥಾನದ ಬೆಲೆ ಅದರ ಬಲಗಡೆಯ ಸ್ಥಾನದ ಎರಡು ಪಟ್ಟು: 1, 2, 4, 8, 16, 32, 64, 128.","sw.sg0":"ಒಂದು ಬೈಟ್‌ನಲ್ಲಿ (8 ಬಿಟ್) ಇರುವ ಮಾದರಿ {s}. ಇದು ಋಣ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸಬಹುದೇ?","sw.sg1":"<b>ಎರಡರ ಪೂರಕ</b>ದಲ್ಲಿ ಎಡತುದಿಯ ಬಿಟ್ ಅನ್ನು +128 ರ ಬದಲು <b>−128</b> ಎಂದು ಎಣಿಸಲಾಗುತ್ತದೆ. ಉಳಿದ ಬಿಟ್‌ಗಳನ್ನು ಎಂದಿನಂತೆ ಎಣಿಸಲಾಗುತ್ತದೆ.","sw.sgNeg":"ಆದ್ದರಿಂದ {s} = −128 + {m} = <b>{v}</b> (ಚಿಹ್ನೆಗಳಿಲ್ಲದೆ ಓದಿದರೆ ಅದು {n}).","sw.sgPos":"ಎಡತುದಿಯ ಬಿಟ್ 0, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ <b>{v}</b>, ಒಂದು ಧನ ಸಂಖ್ಯೆ.","sw.sg128":"−128 ವಿಶೇಷ: ಅದಕ್ಕೆ ಧನ ಜೋಡಿ ಇಲ್ಲ, ಏಕೆಂದರೆ +128 ಎಂಟು ಬಿಟ್‌ಗಳಲ್ಲಿ ಹಿಡಿಸುವುದಿಲ್ಲ.","sw.sgFlip":"ಅದರ ಚಿಹ್ನೆ ಬದಲಿಸಲು: ಪ್ರತಿ ಬಿಟ್ ಅನ್ನು ತಿರುಗಿಸಿ 1 ಕೂಡಿಸಿ, ಆಗ ಸಿಗುವುದು {s} = {v}.","sw.sgTry":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು 127, ನಂತರ 128 ಮಾಡಿ. ಸಂಖ್ಯೆ 127 ರಿಂದ −128 ಕ್ಕೆ ಜಿಗಿಯುತ್ತದೆ (ಉಕ್ಕಿ ಹರಿವು).","sw.pa0":"ನಾವು 7 ದತ್ತಾಂಶ ಬಿಟ್‌ಗಳು, {d}, ಜೊತೆಗೆ ಒಂದು ಹೆಚ್ಚುವರಿ ಪರೀಕ್ಷಾ ಬಿಟ್ ಕಳುಹಿಸುತ್ತೇವೆ.","sw.pa1":"<b>ಸಮ ಸಮತೆ</b>ಯಲ್ಲಿ ಪರೀಕ್ಷಾ ಬಿಟ್ 1 ಗಳ ಸಂಖ್ಯೆಯನ್ನು ಸಮ ಮಾಡುತ್ತದೆ. ದಾರಿಯಲ್ಲಿ ಒಂದು ಬಿಟ್ ತಿರುಗಿದರೆ ಎಣಿಕೆ ಬೆಸವಾಗುತ್ತದೆ, ದೋಷ ಕಾಣುತ್ತದೆ.","sw.pa2":"ದತ್ತಾಂಶದಲ್ಲಿರುವ ಒಂದುಗಳು (1 ಗಳು) {c}, ಆದ್ದರಿಂದ ಪರೀಕ್ಷಾ ಬಿಟ್ {pb}. ಕಳುಹಿಸಿದ್ದು: {s}.","sw.pa3":"ಗದ್ದಲ ಬಿಟ್ {k} ಅನ್ನು ತಿರುಗಿಸುತ್ತದೆ: ಸಿಕ್ಕಿದ್ದು {g}, ಅದರಲ್ಲಿ ಒಂದುಗಳು (1 ಗಳು) {c}.","sw.paOk":"ಎಣಿಕೆ ಸಮ, ಆದ್ದರಿಂದ ಅದನ್ನು <b>ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ</b>.","sw.paErr":"ಎಣಿಕೆ ಬೆಸ, ಆದ್ದರಿಂದ ಪಡೆಯುವವರು <b>ದೋಷ ಪತ್ತೆ ಮಾಡಿ</b> ಮತ್ತೆ ಕೇಳುತ್ತಾರೆ.","sw.paTry":"ಪ್ರಯತ್ನಿಸಿ: ತಿರುಗಿದ ಬಿಟ್ ಅನ್ನು ಸರಿಸಲು b ಬದಲಿಸಿ. ಯಾವುದೇ ಒಂದು ಬಿಟ್ ತಿರುಗಿದರೂ ಸಿಕ್ಕಿಬೀಳುತ್ತದೆ; ಎರಡು ತಿರುಗಿದರೆ ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ.","sw.bu0":"ಸಾಲಿನಲ್ಲಿರುವ ಬಲ್ಬ್‌ಗಳು {b}, ಅವು ತೋರಿಸುವ ಸಂಖ್ಯೆ {n}.","sw.buFit":"{n} = {p}, ಆದ್ದರಿಂದ ಉರಿಯುವ ಬಲ್ಬ್‌ಗಳು ತೋರಿಸುವುದು <b>{g}</b>.","sw.buOver":"{n} ಹಿಡಿಸುವುದಿಲ್ಲ: {b} ಬಿಟ್‌ಗಳಲ್ಲಿ 0 ಯಿಂದ {mx} ವರೆಗೆ ಮಾತ್ರ ಹಿಡಿಸುತ್ತದೆ. ಹೆಚ್ಚುವರಿ ಬಿಟ್‌ಗಳು ಕಳೆದುಹೋಗುತ್ತವೆ (<b>ಉಕ್ಕಿ ಹರಿವು</b>), {m} ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.","sw.buOver1":"{n} ಹಿಡಿಸುವುದಿಲ್ಲ: {b} ಬಿಟ್‌ನಲ್ಲಿ 0 ಯಿಂದ {mx} ವರೆಗೆ ಮಾತ್ರ ಹಿಡಿಸುತ್ತದೆ. ಹೆಚ್ಚುವರಿ ಬಿಟ್‌ಗಳು ಕಳೆದುಹೋಗುತ್ತವೆ (<b>ಉಕ್ಕಿ ಹರಿವು</b>), {m} ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.","sw.buPat":"{b} ಬಿಟ್‌ಗಳಿಂದ 2 × 2 × … = <b>{V}</b> ಮಾದರಿಗಳು. ಇನ್ನೊಂದು ಬಿಟ್ ಸೇರಿಸಿದರೆ ಅವು ಎರಡು ಪಟ್ಟು.","sw.buPat1":"{b} ಬಿಟ್‌ನಿಂದ 2 × 2 × … = <b>{V}</b> ಮಾದರಿಗಳು. ಇನ್ನೊಂದು ಬಿಟ್ ಸೇರಿಸಿದರೆ ಅವು ಎರಡು ಪಟ್ಟು.","sw.buTry":"ಪ್ರಯತ್ನಿಸಿ: 8 ಬಿಟ್‌ಗಳೊಂದಿಗೆ n ಅನ್ನು 255 ಮಾಡಿ. ಪ್ರತಿ ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ.","sw.tx0c":"ಕಂಪ್ಯೂಟರ್‌ಗಳು ಅಕ್ಷರಗಳನ್ನು ಸಂಖ್ಯೆಗಳಾಗಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ. ಕೋಡ್ {n} ಎಂದರೆ ಅಕ್ಷರ \"{ch}\".","sw.tx0s":"ಕಂಪ್ಯೂಟರ್‌ಗಳು ಅಕ್ಷರಗಳನ್ನು ಸಂಖ್ಯೆಗಳಾಗಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ. ಕೋಡ್ {n} ಎಂದರೆ ಖಾಲಿ ಜಾಗ ಅಥವಾ ಕಾಣದ ನಿಯಂತ್ರಣ ಚಿಹ್ನೆ.","sw.tx1":"<b>ಅಕ್ಷರ ಕೋಡ್</b> ಕೋಷ್ಟಕ (ಆಸ್ಕಿ, ಪ್ರತಿ ಲಿಪಿಗೂ ಯೂನಿಕೋಡ್) ಪ್ರತಿ ಅಕ್ಷರಕ್ಕೆ ಒಂದು ಸಂಖ್ಯೆ ಕೊಡುತ್ತದೆ; ಆ ಸಂಖ್ಯೆ ಬಿಟ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.","sw.tx2":"{n} = {p}, ಆದ್ದರಿಂದ ಇದು ಬೈಟ್ <b>{g}</b> ಆಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.","sw.tx3":"ದೊಡ್ಡ \"A\" 65, ಸಣ್ಣ \"a\" 97: ಇವುಗಳ ವ್ಯತ್ಯಾಸ 32, ಒಂದೇ ಒಂದು ಬಿಟ್.","sw.txTry":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು 97 ಮಾಡಿ. ಒಂದು ಬಲ್ಬ್ ಬದಲಾಗುತ್ತದೆ, \"A\" ಯು \"a\" ಆಗುತ್ತದೆ.","sw.px0":"ಫೋಟೋದ ಪ್ರತಿ ಚುಕ್ಕೆ (ಪಿಕ್ಸೆಲ್) ತನ್ನ ಬಣ್ಣವನ್ನು {b} ಬಿಟ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ.","sw.px01":"ಫೋಟೋದ ಪ್ರತಿ ಚುಕ್ಕೆ (ಪಿಕ್ಸೆಲ್) ತನ್ನ ಬಣ್ಣವನ್ನು {b} ಬಿಟ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ.","sw.px1":"{b} ಬಿಟ್‌ಗಳಿಂದ <b>{V}</b> ಬಣ್ಣಗಳು ಸಿಗುತ್ತವೆ (2 ಅನ್ನು {b} ಬಾರಿ ಗುಣಿಸಿದರೆ). ಪರದೆಗಳು ಕೆಂಪು, ಹಸಿರು, ನೀಲಿ ಬೆರೆಸುತ್ತವೆ; ಪ್ರತಿಯೊಂದಕ್ಕೂ 8 ಬಿಟ್ ಎಂದರೆ 24 ಬಿಟ್.","sw.px11":"{b} ಬಿಟ್‌ನಿಂದ <b>{V}</b> ಬಣ್ಣಗಳು ಸಿಗುತ್ತವೆ (2 ಅನ್ನು {b} ಬಾರಿ ಗುಣಿಸಿದರೆ). ಪರದೆಗಳು ಕೆಂಪು, ಹಸಿರು, ನೀಲಿ ಬೆರೆಸುತ್ತವೆ; ಪ್ರತಿಯೊಂದಕ್ಕೂ 8 ಬಿಟ್ ಎಂದರೆ 24 ಬಿಟ್.","sw.px2":"1920 × 1080 ಫೋಟೋ: 1920 × 1080 × {b} ÷ 8 ≈ <b>{mb} MB</b> (8 ಬಿಟ್ = 1 ಬೈಟ್; MB = ಹತ್ತು ಲಕ್ಷ ಬೈಟ್).","sw.px3":"ಹೆಚ್ಚು ಬಿಟ್‌ಗಳು: ಬಣ್ಣಗಳು ನಯವಾಗಿ, ಆದರೆ ಕಡತಗಳು ದೊಡ್ಡದಾಗಿ.","sw.pxTry":"ಪ್ರಯತ್ನಿಸಿ: ಬಿಟ್‌ಗಳನ್ನು 4 ಕ್ಕೆ ಇಳಿಸಿ. ಬಣ್ಣಗಳು ಪಟ್ಟಿಗಳಾಗಿ ಬದಲಾಗುತ್ತವೆ.","sw.so0":"ಧ್ವನಿಯನ್ನು ಸೆಕೆಂಡಿಗೆ 44,100 ಬಾರಿ ಅಳೆಯಲಾಗುತ್ತದೆ, ಪ್ರತಿ ಅಳತೆ (ಮಾದರಿ) {b} ಬಿಟ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.","sw.so01":"ಧ್ವನಿಯನ್ನು ಸೆಕೆಂಡಿಗೆ 44,100 ಬಾರಿ ಅಳೆಯಲಾಗುತ್ತದೆ, ಪ್ರತಿ ಅಳತೆ (ಮಾದರಿ) {b} ಬಿಟ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.","sw.so1":"{b} ಬಿಟ್‌ಗಳಿಂದ <b>{V}</b> ಧ್ವನಿ ಮಟ್ಟಗಳು; ಪ್ರತಿ ಮಾದರಿಯನ್ನು ಹತ್ತಿರದ ಮಟ್ಟಕ್ಕೆ ಪೂರ್ಣಾಂಕ ಮಾಡಲಾಗುತ್ತದೆ.","sw.so2":"ಒಂದು ನಿಮಿಷ: 44,100 × {b} ÷ 8 × 60 ≈ <b>{mb} MB</b>.","sw.so3":"ಬಿಟ್‌ಗಳು ತುಂಬಾ ಕಡಿಮೆಯಾದರೆ ಮೆಟ್ಟಿಲುಗಳು ಸಿಳ್ಳು ಸದ್ದಿನಂತೆ ಕೇಳುತ್ತವೆ; ಹೆಚ್ಚು ಬಿಟ್‌ಗಳು ಚೆನ್ನಾಗಿ ಕೇಳುತ್ತವೆ, ಆದರೆ ಹೆಚ್ಚು ಜಾಗ ತುಂಬುತ್ತವೆ.","sw.soTry":"ಪ್ರಯತ್ನಿಸಿ: 16 ಬಿಟ್ (ಸಂಗೀತದ ಗುಣಮಟ್ಟ), ನಂತರ 8 (ಫೋನ್ ಗುಣಮಟ್ಟ) ಇಡಿ.","sw.co0":"ಒಂದು ಸಾಲಿನಲ್ಲಿ ಒಂದೇ ಬಣ್ಣದ ಪಿಕ್ಸೆಲ್‌ಗಳು {n}, ಪ್ರತಿಯೊಂದೂ {b} ಬಿಟ್.","sw.co1":"<b>ಸಂಕುಚನ</b> ಅದೇ ದತ್ತಾಂಶವನ್ನು ಕಡಿಮೆ ಬಿಟ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ. <b>ಸರಣಿ-ಉದ್ದ</b> ಸಂಕೇತೀಕರಣ ಪ್ರತಿ ಪಿಕ್ಸೆಲ್ ಬದಲು \"ಎಷ್ಟು + ಯಾವ ಬಣ್ಣ\" ಎಂದು ಬರೆಯುತ್ತದೆ.","sw.co2":"ನೇರವಾಗಿ: {n} × {b} = {raw} ಬಿಟ್. ಸರಣಿ-ಉದ್ದ: ಎಣಿಕೆಗೆ 8 ಬಿಟ್ + ಬಣ್ಣಕ್ಕೆ {b} = {rle} ಬಿಟ್.","sw.co2z":"(0 ಪಿಕ್ಸೆಲ್: ಫಲಕ ಕನಿಷ್ಠ 1 ಎಂದು ಎಣಿಸುತ್ತದೆ.)","sw.coYes":"ಅಂದರೆ ಸುಮಾರು <b>{k} : 1</b> ಚಿಕ್ಕದು.","sw.coNo":"ಇಲ್ಲಿ ಸರಣಿ-ಉದ್ದ <b>ಚಿಕ್ಕದಲ್ಲ</b>: ಸಾಲು ತುಂಬಾ ಚಿಕ್ಕದು, ಏನೂ ಉಳಿತಾಯವಾಗುವುದಿಲ್ಲ.","sw.coTry":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು 1 ಮಾಡಿ. ಸರಣಿ-ಉದ್ದ ಸಂಕೇತೀಕರಣ ಅದನ್ನು ಚಿಕ್ಕದಲ್ಲ, ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ.",
  "ex.signed":"➖ ಋಣ ಸಂಖ್ಯೆಗಳು: ಎರಡರ ಪೂರಕ","ex.parity":"📡 ದೋಷ ಪರೀಕ್ಷೆ: ಸಮತಾ ಬಿಟ್","v.pat":"ಬಿಟ್ ಮಾದರಿ","v.uns":"ಚಿಹ್ನೆಯಿಲ್ಲದ ಮೌಲ್ಯ","v.tc":"ಎರಡರ ಪೂರಕ ಮೌಲ್ಯ","v.range":"8 ಬಿಟ್ ವ್ಯಾಪ್ತಿ","v.data":"7 ದತ್ತಾಂಶ ಬಿಟ್","v.pb":"ಸಮತಾ ಬಿಟ್","v.sent":"ಕಳುಹಿಸಿದ್ದು","v.got":"ಸಿಕ್ಕಿದ್ದು","v.chk":"ಸಮತಾ ಪರೀಕ್ಷೆ","c.ovf":"−128 ಗೆ 8 ಬಿಟ್‌ನಲ್ಲಿ ಧನ ಜೋಡಿ ಇಲ್ಲ (ಉಕ್ಕಿ ಹರಿವು)","c.flip":"ಪ್ರತಿ ಬಿಟ್ ತಿರುಗಿಸು","c.negok":"ಋಣ ರೂಪ","c.ones":"1 ಗಳ ಸಂಖ್ಯೆ: {c}","c.noise":"ಗದ್ದಲ ಬಿಟ್ {k} ತಿರುಗಿಸುತ್ತದೆ","c.pok":"1 ಗಳು ಸಮ ಸಂಖ್ಯೆ: ಸ್ವೀಕಾರ","c.perr":"1 ಗಳು ಬೆಸ ಸಂಖ್ಯೆ: ದೋಷ ಪತ್ತೆ","c.even":"ಸಮ ಸಮತೆ: ಒಟ್ಟು 1 ಗಳು ಸಮ","c.one":"1 ಬಿಟ್ ತಿರುಗಿದರೆ → ಪತ್ತೆ","c.two":"2 ಬಿಟ್ ತಿರುಗಿದರೆ → ತಪ್ಪಿಹೋಗುತ್ತದೆ","t1.signed":"ಎರಡರ ಪೂರಕದಲ್ಲಿ ಎಡತುದಿಯ ಬಿಟ್ ಮೌಲ್ಯ −128, +128 ಅಲ್ಲ. ಆದ್ದರಿಂದ {s} ಎಂದರೆ {v}; ಚಿಹ್ನೆಯಿಲ್ಲದ ಸಂಖ್ಯೆಯಾಗಿ ಅದು {n}.","t2.signed":"ಋಣ ಮಾಡಲು ಪ್ರತಿ ಬಿಟ್ ತಿರುಗಿಸಿ ({f}) 1 ಸೇರಿಸಿ: {m}. ಸಂಖ್ಯೆ ಮತ್ತು ಅದರ ಋಣ ಕೂಡಿದರೆ 0000 0000.","t2.signedx":"−128 (1000 0000) ವಿಶೇಷ: ತಿರುಗಿಸಿ 1 ಸೇರಿಸಿದರೆ ಮತ್ತೆ 1000 0000, ಏಕೆಂದರೆ +128, 8 ಬಿಟ್‌ನಲ್ಲಿ ಹಿಡಿಯುವುದಿಲ್ಲ.","t3.signed":"8 ಬಿಟ್‌ಗಳು −128 … 127 ಹಿಡಿಯುತ್ತವೆ. 127 + 1 ಉಕ್ಕಿ −128 ಆಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರೋಗ್ರಾಂಗಳು ವ್ಯಾಪ್ತಿ ಪರೀಕ್ಷಿಸಬೇಕು.","t1.parity":"7 ದತ್ತಾಂಶ ಬಿಟ್ {d} ಯಲ್ಲಿ {c} ಒಂದುಗಳಿವೆ. ಸಮ ಸಮತೆಯಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ {pb}, ಆದ್ದರಿಂದ ಇಡೀ ಬೈಟ್‌ನಲ್ಲಿ 1 ಗಳು ಸಮ ಸಂಖ್ಯೆ.","t2.parity":"ಗದ್ದಲ ಬಿಟ್ {k} ತಿರುಗಿಸಿತು: ಸಿಕ್ಕ ಬೈಟ್ {g} ಯಲ್ಲಿ 1 ಗಳು ಬೆಸ, ಆದ್ದರಿಂದ ಸ್ವೀಕರಿಸುವವರಿಗೆ ತಪ್ಪಾಗಿದೆ ಎಂದು ತಿಳಿದು ಮತ್ತೆ ಕೇಳುತ್ತಾರೆ.","t2.parityok":"ಸಿಕ್ಕ ಬೈಟ್ {g} ಯಲ್ಲಿ ಇನ್ನೂ 1 ಗಳು ಸಮ ಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ.","t3.parity":"ಸಮತೆ ಒಂದು ತಿರುಗಿದ ಬಿಟ್ ಪತ್ತೆ ಮಾಡುತ್ತದೆ, ಎರಡನ್ನಲ್ಲ. ಬಾರ್‌ಕೋಡ್ ಪರೀಕ್ಷಾ ಅಂಕಿ ಮತ್ತು ಬಹುಮತ ಮತ (ಪ್ರತಿ ಬಿಟ್ 3 ಬಾರಿ) ಹೆಚ್ಚು ದೋಷ ಹಿಡಿಯುತ್ತವೆ.","q1.signed":"ಫಲಕದಲ್ಲಿ: 8 ಬಿಟ್ ಎರಡರ ಪೂರಕ ಮಾದರಿ {s}. ಇದು ಯಾವ ಸಂಖ್ಯೆ?","s.tc":"ಎಡತುದಿಯ ಬಿಟ್ ಮೌಲ್ಯ −128","q1.parity":"ಫಲಕದಲ್ಲಿ: ದತ್ತಾಂಶ ಬಿಟ್ {d} ಗೆ ಸಮ ಸಮತಾ ಬಿಟ್ ಸೇರಿಸಿ. ಯಾವ ಬೈಟ್ ಕಳುಹಿಸಲಾಗುತ್ತದೆ?","s.pb":"ಸಮತಾ ಬಿಟ್ = {p}","q2.signed":"{v} ಅನ್ನು 8 ಬಿಟ್ ಎರಡರ ಪೂರಕದಲ್ಲಿ ಬರೆಯಿರಿ.","q3.signed":"8 ಬಿಟ್ ಎರಡರ ಪೂರಕದಲ್ಲಿ {a}, {b} ಕೂಡಿಸಿ. ಉತ್ತರ ಸರಿಯೇ?","s3.ovf":"ಫಲಿತಾಂಶ {v} ಎಂದು ಓದಲಾಗುತ್ತದೆ: ಉಕ್ಕಿ ಹರಿವು","s3.ok":"ಫಲಿತಾಂಶ {v} ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ","a3.ovf":"ಉಕ್ಕಿ ಹರಿವು: {v} ಎಂದು ಓದಲಾಗುತ್ತದೆ","q4.parity":"ಸಮ ಸಮತೆ ಬಳಸಲಾಗಿದೆ. ಬೈಟ್ {g} ಬರುತ್ತದೆ. ಸ್ವೀಕರಿಸಬೇಕೇ, ದೋಷ ತಿಳಿಸಬೇಕೇ?",
  "name":"ಬಿಟ್ ಮತ್ತು ಬೈಟ್: ದ್ವಿಮಾನ, ಪಠ್ಯ, ಚಿತ್ರ, ಧ್ವನಿ, ಸಂಕುಚನ",
  "fsub":"ದ್ವಿಮಾನ ಸಂಖ್ಯೆಯಲ್ಲಿ ಪ್ರತಿ ಸ್ಥಾನವು ತನ್ನ ಬಲಗಡೆಯ ಸ್ಥಾನದ ಎರಡರಷ್ಟು (1, 2, 4, 8 …); b ಬಿಟ್ 2ᵇ ಬೇರೆ ಬೇರೆ ಮೌಲ್ಯ ಇಡಬಲ್ಲವು; 8 ಬಿಟ್ = 1 ಬೈಟ್",
  "idea":"ಕಂಪ್ಯೂಟರ್‌ಗಳು ಎಲ್ಲವನ್ನೂ ಬಿಟ್‌ಗಳಾಗಿ, 0 ಅಥವಾ 1 ಆಗಿ, ಇಡುತ್ತವೆ. ಬಿಟ್ ಗುಂಪುಗಳು ಸಂಖ್ಯೆಗಳನ್ನು (ದ್ವಿಮಾನ), ಅಕ್ಷರಗಳನ್ನು (ಆಸ್ಕಿ, ಯೂನಿಕೋಡ್‌ನಂತಹ ಅಕ್ಷರ ಸಂಕೇತಗಳು), ಬಣ್ಣಗಳನ್ನು (ಕೆಂಪು, ಹಸಿರು, ನೀಲಿ ಮಟ್ಟದ ಪಿಕ್ಸೆಲ್‌ಗಳು), ಧ್ವನಿಗಳನ್ನು (ಮಾದರಿಗಳು) ಸೂಚಿಸುತ್ತವೆ. ಹೆಚ್ಚು ಬಿಟ್ ಎಂದರೆ ಹೆಚ್ಚು ಮೌಲ್ಯ, ಆದರೆ ದೊಡ್ಡ ಕಡತ; ಅದಕ್ಕೇ ಸಂಕುಚನ ಅದೇ ದತ್ತಾಂಶವನ್ನು ಚಿಕ್ಕದಾಗಿ ಇಡುವ ದಾರಿ ಹುಡುಕುತ್ತದೆ.",
  "p.n":"ಮೌಲ್ಯ n","p.b":"ಬಿಟ್‌ಗಳ ಸಂಖ್ಯೆ b",
  "ex.bulbs":"💡 ಎಂಟು ಬಲ್ಬ್: ದ್ವಿಮಾನದಲ್ಲಿ ಸಂಖ್ಯೆ","ex.text":"🔤 ಅಕ್ಷರಗಳು ಸಂಖ್ಯೆಗಳಾಗಿ (ಆಸ್ಕಿ, ಯೂನಿಕೋಡ್)","ex.pixel":"🎨 ಪಿಕ್ಸೆಲ್ ಮತ್ತು ಬಣ್ಣದ ಆಳ","ex.sound":"🎵 ಧ್ವನಿ ಮಾದರಿಗಳಾಗಿ","ex.compress":"🗜️ ಕಡತ ಚಿಕ್ಕದಾಗಿಸುವುದು: ಸಂಕುಚನ",
  "v.bin":"ದ್ವಿಮಾನದಲ್ಲಿ","v.V":"b ಬಿಟ್‌ನಲ್ಲಿ ಮೌಲ್ಯಗಳು","v.code":"ಅಕ್ಷರ ಸಂಕೇತ","v.char":"ಅಕ್ಷರ","v.colours":"ಸಾಧ್ಯ ಬಣ್ಣಗಳು","v.img":"1920 × 1080 ಫೋಟೋ","v.levels":"ಧ್ವನಿ ಮಟ್ಟಗಳು","v.snd":"ಒಂದು ನಿಮಿಷದ ಧ್ವನಿ","v.run":"ಸಾಲಿನಲ್ಲಿ ಪಿಕ್ಸೆಲ್","v.raw":"ನೇರವಾಗಿ ಇಟ್ಟರೆ ಬಿಟ್","v.rle":"ಸರಣಿ-ಉದ್ದದಿಂದ ಬಿಟ್","v.ratio":"ಸಂಕುಚನ ಅನುಪಾತ",
  "t1.bulbs":"{b} ಬಿಟ್‌ನಲ್ಲಿ {n} ದ್ವಿಮಾನದಲ್ಲಿ {s}: ಉರಿಯುವ ಪ್ರತಿ ಬಲ್ಬ್ ತನ್ನ ಸ್ಥಾನ ಮೌಲ್ಯ ಸೇರಿಸುತ್ತದೆ.",
  "t1.over":"{n}, {b} ಬಿಟ್‌ನಲ್ಲಿ ಹಿಡಿಯದು: ಅವು 0 ರಿಂದ {V} − 1 ವರೆಗೆ ಮಾತ್ರ ಇಡಬಲ್ಲವು, ಆದ್ದರಿಂದ ಮೇಲಿನ ಬಿಟ್ ಕಳೆದುಹೋಗುತ್ತದೆ (ಉಕ್ಕಿ ಹರಿವು), {m} ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.",
  "t2.bulbs":"{b} ಬಿಟ್‌ನಲ್ಲಿ {V} ಬೇರೆ ಬೇರೆ ವಿನ್ಯಾಸಗಳು. ಇನ್ನೊಂದು ಬಿಟ್ ಸೇರಿಸಿದರೆ ಎರಡರಷ್ಟು.",
  "t3.bulbs":"ಕೇಳಿ: 8 ಬಲ್ಬ್ ತೋರಿಸಬಲ್ಲ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು? (255 = 128 + 64 + … + 1.) 1 ಸೇರಿಸಿದರೆ ಏನಾಗುತ್ತದೆ?",
  "t1.text":"ಫಲಕದ ಅಕ್ಷರದ ಸಂಕೇತ {n}; ಕಂಪ್ಯೂಟರ್ ಅದನ್ನು ಬಲ್ಬ್‌ಗಳಲ್ಲಿ ತೋರಿಸಿದ ಬೈಟ್ ಆಗಿ ಇಡುತ್ತದೆ.",
  "t2.text":"ಆಸ್ಕಿ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರ, ಅಂಕಿ, ಚಿಹ್ನೆಗಳಿಗೆ 0–127 ಸಂಕೇತ ಕೊಡುತ್ತದೆ. ಯೂನಿಕೋಡ್ ಇದನ್ನು ಪ್ರತಿ ಲಿಪಿಗೆ ವಿಸ್ತರಿಸುತ್ತದೆ: अ, అ, அ, ಅ ಮತ್ತು ಇಮೋಜಿಗಳಿಗೆ ತಮ್ಮದೇ ಸಂಖ್ಯೆ; ಅವುಗಳಿಗೆ 2 ಅಥವಾ ಹೆಚ್ಚು ಬೈಟ್ ಬೇಕು.",
  "t3.text":"ಕೇಳಿ: 'A' 65, 'a' 97. ವ್ಯತ್ಯಾಸ ಎಷ್ಟು, ಯಾವ ಬಿಟ್ ಬದಲಾಗಿದೆ? (32: ಒಂದೇ ಬಿಟ್.)",
  "t1.pixel":"ಪಿಕ್ಸೆಲ್‌ಗೆ {b} ಬಿಟ್‌ನಿಂದ ಪ್ರತಿ ಪಿಕ್ಸೆಲ್ {V} ಬಣ್ಣಗಳಲ್ಲಿ ಒಂದಾಗಬಹುದು. 1920 × 1080 ಫೋಟೋಗೆ ಸಂಕುಚನದ ಮೊದಲು ಸುಮಾರು {img} MB ಬೇಕು.",
  "t2.pixel":"ಪರದೆಗಳು ಕೆಂಪು, ಹಸಿರು, ನೀಲಿ ಬೆಳಕನ್ನು ಬೆರೆಸುತ್ತವೆ. ಪ್ರತಿಯೊಂದಕ್ಕೆ 8 ಬಿಟ್ = ಪಿಕ್ಸೆಲ್‌ಗೆ 24 ಬಿಟ್, ಸುಮಾರು 1.67 ಕೋಟಿ ಬಣ್ಣ. ಬಿಟ್ ಕಡಿಮೆಯಾದರೆ ನಯವಾದ ಛಾಯೆಯ ಬದಲು ಬಣ್ಣದ ಪಟ್ಟಿಗಳು ಕಾಣುತ್ತವೆ.",
  "t3.pixel":"ಕೇಳಿ: ಪಿಕ್ಸೆಲ್‌ಗೆ 24 ಬಿಟ್‌ನ ಫೋಟೋ 8 ಬಿಟ್‌ನದಕ್ಕಿಂತ ಏಕೆ ನಯವಾಗಿ ಕಾಣುತ್ತದೆ? ಸಂಗ್ರಹಣೆಯಲ್ಲಿ ಅದರ ಬೆಲೆ ಏನು?",
  "t1.sound":"ಪ್ರತಿ ಧ್ವನಿ ಮಾದರಿಯನ್ನು {b} ಬಿಟ್‌ನಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ {V} ಧ್ವನಿ ಮಟ್ಟಗಳು. ಒಂದು ನಿಮಿಷ (ಸೆಕೆಂಡಿಗೆ 44 100 ಮಾದರಿ, ಒಂದು ಚಾನೆಲ್) ಸುಮಾರು {snd} MB.",
  "t2.sound":"ಮೈಕ್ರೊಫೋನ್‌ನ ನಯವಾದ ತರಂಗವನ್ನು ಸೆಕೆಂಡಿಗೆ ಹಲವು ಬಾರಿ ಅಳೆದು ಹತ್ತಿರದ ಮಟ್ಟಕ್ಕೆ ಸರಿಹೊಂದಿಸಲಾಗುತ್ತದೆ. ಬಿಟ್ ತುಂಬಾ ಕಡಿಮೆಯಾದರೆ ಮೆಟ್ಟಿಲುಗಳು ಗದ್ದಲದಂತೆ ಕೇಳುತ್ತವೆ.",
  "t3.sound":"ಕೇಳಿ: ಸಂಗೀತ ಕಡತಗಳು 16 ಬಿಟ್ ಏಕೆ ಬಳಸುತ್ತವೆ, ಫೋನ್ ಕರೆಗಳು 8 ರಲ್ಲಿ ಹೇಗೆ ಸಾಗುತ್ತವೆ? (ಗುಣಮಟ್ಟ ವಿರುದ್ಧ ಗಾತ್ರ.)",
  "t1.compress":"ನೇರವಾಗಿ ಇಟ್ಟರೆ ಒಂದೇ ಬಣ್ಣದ {n} ಪಿಕ್ಸೆಲ್‌ಗೆ {raw} ಬಿಟ್. ಸರಣಿ-ಉದ್ದ ಸಂಕೇತೀಕರಣ 'ಎಣಿಕೆ + ಬಣ್ಣ' ಇಡುತ್ತದೆ: {rle} ಬಿಟ್.",
  "t2.compress":"ಅಂದರೆ ಸುಮಾರು {q} : 1. ನಷ್ಟರಹಿತ ವಿಧಾನಗಳು (ಜಿಪ್, ಪಿಎನ್‌ಜಿ) ದತ್ತಾಂಶವನ್ನು ನಿಖರವಾಗಿ ಮರಳಿ ಕೊಡುತ್ತವೆ; ನಷ್ಟಸಹಿತ ವಿಧಾನಗಳು (ಜೆಪೆಗ್, ಎಂಪಿ3) ನಾವು ಗಮನಿಸದ ವಿವರಗಳನ್ನು ತೆಗೆದು ಕಡತವನ್ನು ತುಂಬಾ ಚಿಕ್ಕದಾಗಿಸುತ್ತವೆ.",
  "t3.compress":"ಕೇಳಿ: ಸರಣಿ-ಉದ್ದ ಸಂಕೇತೀಕರಣ ಯಾವಾಗ ಕಡತವನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ? (ಪ್ರತಿ ಪಿಕ್ಸೆಲ್‌ಗೂ ಬಣ್ಣ ಬದಲಾದರೆ, ಎಲೆಗಳ ಫೋಟೋದಂತೆ.)",
  "t4":"ಸಂಗ್ರಹಣೆಯ ಆಯ್ಕೆಗಳು ಸಮತೋಲನಗಳು: ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಖಾಸಗಿಯಾಗಿರುತ್ತದೆ; ಮೇಘ ಸಂಗ್ರಹಣೆ ಹಂಚಿಕೊಳ್ಳಬಹುದು, ಬ್ಯಾಕಪ್ ಇದೆ, ಆದರೆ ಸಂಪರ್ಕ ಮತ್ತು ಸೇವಾದಾರರ ಮೇಲೆ ನಂಬಿಕೆ ಬೇಕು. ಕಡತ ರೂಪಗಳು ಗಾತ್ರ, ಗುಣಮಟ್ಟ, ಹೊಂದಾಣಿಕೆಯ ಸಮತೋಲನ.",
  "t5":"8 ಬಿಟ್ ಒಂದು ಬೈಟ್. 1 kB = 1000 ಬೈಟ್, 1 MB = 1000 kB, 1 GB = 1000 MB (ಕಂಪ್ಯೂಟರ್‌ಗಳು ಹೆಚ್ಚಾಗಿ 1000 ಬದಲು 1024 ಬಳಸುತ್ತವೆ).",
  "q1.bulbs":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು {b} ಬಿಟ್‌ನಲ್ಲಿ ದ್ವಿಮಾನದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "q1.text":"ಫಲಕದಲ್ಲಿ: ಅಕ್ಷರ ಸಂಕೇತ {n} ಅನ್ನು 8 ಬಿಟ್ ದ್ವಿಮಾನ ಬೈಟ್ ಆಗಿ ಬರೆಯಿರಿ.",
  "q1.pixel":"ಫಲಕದಲ್ಲಿ: ಪಿಕ್ಸೆಲ್‌ಗೆ {b} ಬಿಟ್‌ನಿಂದ ಎಷ್ಟು ಬಣ್ಣ ಸಾಧ್ಯ, ಸಂಕುಚನವಿಲ್ಲದೆ 1920 × 1080 ಫೋಟೋ ಎಷ್ಟು ದೊಡ್ಡದು?",
  "a1.pixel":"{V} ಬಣ್ಣಗಳು; ಸುಮಾರು {m} MB",
  "q1.sound":"ಫಲಕದಲ್ಲಿ: ಮಾದರಿಗೆ {b} ಬಿಟ್‌ನಿಂದ ಎಷ್ಟು ಧ್ವನಿ ಮಟ್ಟ, ಸೆಕೆಂಡಿಗೆ 44 100 ಮಾದರಿಯಲ್ಲಿ ಒಂದು ನಿಮಿಷದ ಧ್ವನಿ ಎಷ್ಟು ದೊಡ್ಡದು?",
  "a1.sound":"{V} ಮಟ್ಟಗಳು; ಸುಮಾರು {m} MB",
  "q1.compress":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸಾಲಿನಲ್ಲಿ ಒಂದೇ ಬಣ್ಣದ {n} ಪಿಕ್ಸೆಲ್, ಪ್ರತಿಯೊಂದೂ {b} ಬಿಟ್‌ನಲ್ಲಿ. ನೇರ ಸಂಗ್ರಹಣೆಯನ್ನು ಸರಣಿ-ಉದ್ದ ಸಂಕೇತೀಕರಣದೊಂದಿಗೆ (8 ಬಿಟ್ ಎಣಿಕೆ, ಬಣ್ಣ) ಹೋಲಿಸಿ.",
  "s.raw":"ನೇರ: {n} × {b} = {r} ಬಿಟ್","s.rle":"ಸರಣಿ-ಉದ್ದ: 8 + {b} = {r} ಬಿಟ್",
  "a1.compress":"ಸುಮಾರು {q} : 1 ಚಿಕ್ಕದು",
  "s.place":"ಬಲದಿಂದ ಸ್ಥಾನ ಮೌಲ್ಯಗಳು: 1, 2, 4, 8, 16, 32, 64, 128 …",
  "s.over":"{V} ಅಥವಾ ಹೆಚ್ಚಿನದು ಹಿಡಿಯದು: ಉಕ್ಕಿ ಹರಿವು",
  "a.over":"ಹಿಡಿಯದು: {V} ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯ ಬೇಕು",
  "q2":"ದ್ವಿಮಾನ ಬೈಟ್ {s} ಯಾವ ದಶಮಾನ ಸಂಖ್ಯೆ?",
  "q3":"{n} ಅನ್ನು ದ್ವಿಮಾನದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "s3":"ಮತ್ತೆ ಮತ್ತೆ 2 ರಿಂದ ಭಾಗಿಸಿ; ಶೇಷಗಳನ್ನು ಕೆಳಗಿನಿಂದ ಮೇಲಕ್ಕೆ ಓದಿದರೆ ಬಿಟ್‌ಗಳು",
  "q4":"{k} ಬಿಟ್ ಎಷ್ಟು ಬೇರೆ ಬೇರೆ ಮೌಲ್ಯ ಇಡಬಲ್ಲವು?",
  "q5":"ಒಂದು ಚಿತ್ರ {w} × {h} ಪಿಕ್ಸೆಲ್, ಪಿಕ್ಸೆಲ್‌ಗೆ {b} ಬಿಟ್. ಸಂಕುಚನವಿಲ್ಲದೆ ಕಡತ ಎಷ್ಟು ದೊಡ್ಡದು?",
  "q6":"ಈ ಪಿಕ್ಸೆಲ್ ಸಾಲನ್ನು ಸರಣಿ-ಉದ್ದ ಸಂಕೇತೀಕರಣದಿಂದ ಸಂಕುಚಿಸಿ: {s}",
  "s6":"ಒಂದೇ ಬಣ್ಣದ ಪ್ರತಿ ಸರಣಿಯನ್ನು ಎಣಿಸಿ:",
  "a6":"{a} ಚಿಹ್ನೆಗಳು {b} ಚಿಹ್ನೆಗಳಾಗುತ್ತವೆ",
  "c.more":"+ ಇನ್ನೂ {k} ಬಿಟ್","c.over":"{n} ಗೆ {V} ಕ್ಕಿಂತ ಹೆಚ್ಚು ಮೌಲ್ಯ ಬೇಕು","c.code":"ಸಂಕೇತ {n} → ಮೇಲಿನ ಅಕ್ಷರ","c.uni":"ಬೇರೆ ಲಿಪಿಗಳಿಗೆ ಯೂನಿಕೋಡ್:","c.bits":"{b} ಬಿಟ್","c.vals":"{V} ಮೌಲ್ಯಗಳು",
  "c.grid":"ಪ್ರತಿ ಚೌಕ ಒಂದು ಪಿಕ್ಸೆಲ್","c.levels":"{V} ಮಟ್ಟಗಳು","c.grey":"ಬೂದು ಮಟ್ಟ {n}","c.rgb":"ಕೆಂಪು, ಹಸಿರು, ನೀಲಿ:","c.drawn":"{k} ಮಟ್ಟಗಳಲ್ಲಿ ಬರೆದಿದೆ","c.permin":"ನಿಮಿಷಕ್ಕೆ",
  "c.rawl":"ನೇರ: {n} ಬಿಟ್","c.rlel":"ಸರಣಿ-ಉದ್ದ: {n} ಬಿಟ್","c.ratio":"ಸುಮಾರು {q} : 1","c.lossless":"ನಷ್ಟರಹಿತ: ನಿಖರ ಪ್ರತಿ","c.lossy":"ನಷ್ಟಸಹಿತ: ಚಿಕ್ಕದು, ಕೆಲವು ವಿವರ ನಷ್ಟ"
 }
},
kw:{
  en:{law:["two's complement","parity bit","binary"," bits","bytes","byte","encoding","ascii","unicode","pixel","compression"," bits per"],
    ex:{signed:["two's complement", "signed number", "negative binary", "negate"],parity:["parity bit", "even parity", "odd parity", "error detection", "bit flips"],bulbs:["binary number","eight bulbs","in binary","decimal to binary"],text:["ascii","unicode","letters as numbers","character code"],pixel:["pixel","colour depth","color depth","rgb","image file size"],sound:["sound sample","audio","bit depth"],compress:["compression","compress","run-length","zip","jpeg"]},
    bt:["two's complement","parity bit","even parity","binary"," bits","byte","ascii","unicode","pixel","compression","run-length"],bitw:["bits","bit "],
    param:{n:["value"],b:["bits"]}},
  es:{law:["complemento a dos","bit de paridad","binario"," bits","bytes","codificación","ascii","unicode","píxel","píxeles","compresión"],
    ex:{signed:["complemento a dos", "con signo"],parity:["bit de paridad", "paridad par"],bulbs:["número binario","ocho focos","en binario"],text:["ascii","unicode","letras como números","código de carácter"],pixel:["píxel","profundidad de color","rgb"],sound:["muestras de sonido","audio"],compress:["compresión","comprimir","longitud de serie"]},
    bt:["complemento a dos","paridad","binario"," bits","ascii","unicode","píxel","compresión"],bitw:["bits","bit "],
    param:{n:["valor"],b:["bits"]}},
  hi:{law:["दो का पूरक","समता बिट","द्विआधारी","बाइनरी","बिट","बाइट","आस्की","यूनिकोड","पिक्सेल","संपीडन"],
    ex:{signed:["दो का पूरक", "चिह्नित संख्या"],parity:["समता बिट", "बिट उलट"],bulbs:["द्विआधारी संख्या","आठ बल्ब"],text:["आस्की","यूनिकोड","अक्षरों का कोड"],pixel:["पिक्सेल","रंग-गहराई"],sound:["ध्वनि नमूने","नमूने"],compress:["संपीडन","क्रम-लंबाई"]},
    bt:["दो का पूरक","समता बिट","द्विआधारी","बाइनरी","बिट","बाइट","आस्की","पिक्सेल","संपीडन"],bitw:["बिट"],
    param:{n:["मान"],b:["बिट"]}},
  te:{law:["రెండు పూరక","సమతా బిట్","ద్వియాంశ","బైనరీ","బిట్లు","బైట్","ఆస్కీ","యూనికోడ్","పిక్సెల్","సంపీడనం"],
    ex:{signed:["రెండు పూరక", "గుర్తు సంఖ్య"],parity:["సమతా బిట్"],bulbs:["ద్వియాంశ సంఖ్య","ఎనిమిది బల్బు"],text:["ఆస్కీ","యూనికోడ్","అక్షర సంకేతం"],pixel:["పిక్సెల్","రంగు లోతు"],sound:["శబ్ద నమూన"],compress:["సంపీడనం","వరుస-పొడవు"]},
    bt:["రెండు పూరక","సమతా బిట్","ద్వియాంశ","బైనరీ","బిట్లు","బైట్","పిక్సెల్","సంపీడనం"],bitw:["బిట్"],
    param:{n:["విలువ"],b:["బిట్లు"]}},
  ta:{law:["இரண்டின் நிரப்பி","சமநிலை பிட்","இரும எண்","இருமத்தில்","பைனரி","பிட்கள்","பைட்","ஆஸ்கி","யூனிகோடு","படப்புள்ளி","சுருக்கம்"],
    ex:{signed:["இரண்டின் நிரப்பி", "குறியிட்ட எண்"],parity:["சமநிலை பிட்"],bulbs:["இரும எண்","எட்டு விளக்கு"],text:["ஆஸ்கி","யூனிகோடு","எழுத்துக் குறி"],pixel:["படப்புள்ளி","வண்ண ஆழம்","பிக்சல்"],sound:["ஒலி மாதிரி"],compress:["சுருக்கம்","தொடர்-நீளம்"]},
    bt:["இரண்டின் நிரப்பி","சமநிலை பிட்","இரும எண்","இருமத்தில்","பைனரி","பிட்கள்","பைட்","படப்புள்ளி","சுருக்கம்"],bitw:["பிட்"],
    param:{n:["மதிப்பு"],b:["பிட்கள்"]}},
  kn:{law:["ಎರಡರ ಪೂರಕ","ಸಮತಾ ಬಿಟ್","ದ್ವಿಮಾನ","ಬೈನರಿ","ಬೈಟ್","ಆಸ್ಕಿ","ಯೂನಿಕೋಡ್","ಪಿಕ್ಸೆಲ್","ಸಂಕುಚನ"],
    ex:{signed:["ಎರಡರ ಪೂರಕ", "ಚಿಹ್ನೆಯ ಸಂಖ್ಯೆ"],parity:["ಸಮತಾ ಬಿಟ್"],bulbs:["ದ್ವಿಮಾನ ಸಂಖ್ಯೆ","ಎಂಟು ಬಲ್ಬ್"],text:["ಆಸ್ಕಿ","ಯೂನಿಕೋಡ್","ಅಕ್ಷರ ಸಂಕೇತ"],pixel:["ಪಿಕ್ಸೆಲ್","ಬಣ್ಣದ ಆಳ"],sound:["ಧ್ವನಿ ಮಾದರಿ"],compress:["ಸಂಕುಚನ","ಸರಣಿ-ಉದ್ದ"]},
    bt:["ಎರಡರ ಪೂರಕ","ಸಮತಾ ಬಿಟ್","ದ್ವಿಮಾನ","ಬೈನರಿ","ಬೈಟ್","ಪಿಕ್ಸೆಲ್","ಸಂಕುಚನ"],bitw:["ಬಿಟ್"],
    param:{n:["ಮೌಲ್ಯ"],b:["ಬಿಟ್"]}}
}
});
})(window.TB);
