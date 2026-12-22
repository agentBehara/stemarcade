// Number Play (palindromes, Kaprekar 6174, digit sums, Collatz, magic squares, consecutive sums, remainders, think-of-a-number) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='numberplay', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// play: reverse-and-add, Kaprekar, digit sum, Collatz, magic square, consecutive sum, remainder clock, think-of-a-number (any unknown value → the first)
const M=['47 + 74 → 121','6174','4518 → 4 + 5 + 1 + 8','3n + 1','⊞ 15','1 + 2 + 3 + …','÷ 7 → r','2x + 2k → k','▦ 72 > 5, 31, 64, 18'], mOf=p=>Math.max(0,M.indexOf(p.m));
const KEY=['pal','kap','dig','col','mag','con','clk','thk','sup'];
const rev=s=>s.split('').reverse().join('');
const LS=[[4,9,2],[3,5,7],[8,1,6]];
function palin(n){ let x=BigInt(n); const ch=[]; let ok=String(x)===rev(String(x));
  for(let i=0;i<24&&!ok;i++){ const s=String(x), y=x+BigInt(rev(s)); ch.push([s,rev(s),String(y)]); x=y; ok=String(x)===rev(String(x)); }
  return {ch,ok,res:String(x)}; }
function kap(n){ let d=String(n).padStart(4,'0'); const ch=[];
  if(/^(\d)\1{3}$/.test(d)) return {ch,rep:true,d};
  for(let i=0;i<8;i++){ const a=d.split('').sort(), sm=a.join(''), bg=rev(sm), df=String(+bg - +sm).padStart(4,'0'); ch.push([bg,sm,df]); d=df; if(df==='6174') break; }
  return {ch,rep:false,d:String(n).padStart(4,'0')}; }
function coll(n){ const s=[n]; let x=n; while(x!==1&&s.length<400){ x=x%2?3*x+1:x/2; s.push(x); } return s; }
// supercells (Ganita Prakash Class 6): a 4 × 6 grid of 2-digit numbers made from n and k; a supercell is bigger than every neighbour (left, right, up, down)
function grid(n,k){ let s=(n*7919+k*104729)%2147483647||1; const g=[]; for(let i=0;i<4;i++){ g.push([]); for(let j=0;j<6;j++){ s=(s*48271)%2147483647; g[i].push(10+s%90); } } return g; }
const isSup=(g,i,j)=>[[i-1,j],[i+1,j],[i,j-1],[i,j+1]].every(([a,b])=>a<0||a>3||b<0||b>5||g[a][b]<g[i][j]);
const dsum=n=>String(n).split('').reduce((a,b)=>a+ +b,0);
TB.topic({
id:ID, subj:'math', ord:121, short:"6174 · 3n + 1 · 121",
hint:[],
// a palindrome with a 2-digit number is number play (DNA palindromes belong to biotechtools)
route:[{kw:'npw',s:8},{re:'(?=.*\\d\\d)(?=.*(palindrom|palíndrom|पैलिंड्रोम|పాలిండ్రోమ|பாலிண்ட்ரோம|இருபுறச் சம|ಪಾಲಿಂಡ್ರೋಮ))',s:20}],
formula:'n → ? → ? → …',
params:{ n:{l:'p.n',u:'',min:1,max:9999,step:1}, k:{l:'p.k',u:'',min:2,max:12,step:1}, m:{l:'p.m',choice:M} },
examples:[
  {id:'odo',set:{n:67,k:7,m:M[0]},ic:'🚗'},
  {id:'plate',set:{n:3524,k:7,m:M[1]},ic:'🚌'},
  {id:'crates',set:{n:4518,k:9,m:M[2]},ic:'🥭'},
  {id:'game',set:{n:7,k:2,m:M[3]},ic:'🏫'},
  {id:'puzzle',set:{n:1,k:2,m:M[4]},ic:'🧩'},
  {id:'stadium',set:{n:20,k:5,m:M[5]},ic:'🏟️'},
  {id:'calendar',set:{n:100,k:7,m:M[6]},ic:'📅'},
  {id:'trick',set:{n:7,k:5,m:M[7]},ic:'🎩'}
],
calc(p){ const m=mOf(p), n=Math.round(p.n), k=Math.round(p.k), r={m,key:KEY[m],n,k};
  if(m===0){ const P=palin(n); Object.assign(r,P,{s:P.ch.length}); }
  else if(m===1){ const K=kap(n); Object.assign(r,K,{s:K.ch.length}); }
  else if(m===2){ r.ds=dsum(n); let x=r.ds; const roots=[x]; while(x>9){ x=dsum(x); roots.push(x); } r.dr=x; r.roots=roots; r.d3=n%3===0; r.d9=n%9===0; r.q9=Math.floor(n/9); r.r9=n%9; }
  else if(m===3){ const s=coll(n); r.seq=s; r.s=s.length-1; r.mx=Math.max(...s); }
  else if(m===4){ r.c=n+4*k; r.S=3*r.c; r.g=LS.map(row=>row.map(v=>n+(v-1)*k)); }
  else if(m===5){ r.L=n+k-1; r.S=k*(n+r.L)/2; r.o=Math.floor((r.L+1)/2)-Math.floor(n/2); r.ev=r.S%2===0; r.avg=(n+r.L)/2; }
  else if(m===6){ r.q=Math.floor(n/k); r.r=n%k; r.day=n%7; }
  else if(m===8){ r.g=grid(n,k); r.sup=[]; r.g.forEach((row,i)=>row.forEach((v,j)=>{ if(isSup(r.g,i,j)) r.sup.push([i,j]); })); r.cnt=r.sup.length; r.mx=Math.max(...r.g.flat()); r.list=r.sup.map(([i,j])=>r.g[i][j]).join(', '); }
  else { r.a=2*n; r.b=2*n+2*k; r.c=n+k; r.k2=2*k; }
  return r; },
vals(p,r,ex){ const rows=[[tx('v.mode'),tx('m'+r.m)],['n',String(r.n)]];
  if(r.m===0) rows.push([tx('v.res'),r.res],[tx('v.steps'),String(r.s)]);
  else if(r.m===1) rows.push([tx('v.res'),r.rep?'0':'6174'],[tx('v.steps'),String(r.s)]);
  else if(r.m===2) rows.push([tx('v.ds'),String(r.ds)],[tx('v.dr'),String(r.dr)],['÷ 3',tx(r.d3?'yes':'no')],['÷ 9',tx(r.d9?'yes':'no')]);
  else if(r.m===3) rows.push([tx('v.steps'),String(r.s)],[tx('v.max'),String(r.mx)]);
  else if(r.m===4) rows.push([tx('v.c'),String(r.c)],[tx('v.S'),String(r.S)]);
  else if(r.m===5) rows.push(['k',String(r.k)],[tx('v.S'),String(r.S)],[tx('v.par'),tx(r.ev?'even':'odd')]);
  else if(r.m===6) rows.push(['k',String(r.k)],[tx('v.q'),String(r.q)],[tx('v.r'),String(r.r)]);
  else if(r.m===8) rows.push([tx('v.sup'),String(r.cnt)],[tx('v.max'),String(r.mx)]);
  else rows.push(['k',String(r.k)],[tx('v.res'),String(r.k)]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], n=r.n, k=r.k, m=r.m, own=['odo','plate','crates','game','puzzle','stadium','calendar','trick'].indexOf(ex.id)===m, SW=(key,o)=>tx('sw.'+key,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(m===0){ out.push(SW(own?'m0a':'m0g',{n}));
    out.push(SW('m0idea'));
    out.push(r.ch.length?r.ch.slice(0,3).map(c=>`${c[0]} + ${c[1]} = ${c[2]}`).join('; ')+(r.ch.length>3?'; …':'')+'.':SW('m0same',{n}));
    out.push(r.ok?SW(r.s===1?'m0ok1':'m0okN',{res:r.res,s:r.s}):SW('m0no',{s:r.s}));
    out.push(SW('m0try')); return out; }
  if(m===1){ out.push(own?SW('m1a',{n}):SW('m1g',{d:r.d}));
    out.push(SW('m1rule'));
    if(r.rep){ out.push(SW('m1rep',{d:r.d})); out.push(SW('m1repTry')); return out; }
    out.push(r.ch.slice(0,3).map(c=>`${c[0]} − ${c[1]} = ${c[2]}`).join('; ')+(r.ch.length>3?'; …':'')+'.');
    out.push(SW(r.s===1?'m1end1':'m1endN',{s:r.s}));
    out.push(SW('m1try')); return out; }
  if(m===2){ out.push(SW(own?'m2a':'m2g',{n}));
    out.push(SW('m2idea'));
    out.push(SW(r.roots.length>1?'m2sumR':'m2sum',{dg:String(n).split('').join(' + '),ds:r.ds,dr:r.dr}));
    out.push(SW('m2div',{y3:SW(r.d3?'yes':'no'),y9:SW(r.d9?'yes':'no'),n,q9:r.q9,r9:r.r9,cr:SW(r.q9===1?'crate1':'crateN',{q:r.q9})}));
    out.push(SW('m2try')); return out; }
  if(m===3){ out.push(SW(own?'m3a':'m3g',{n}));
    out.push(SW('m3rule'));
    out.push(r.seq.slice(0,8).join(' → ')+(r.seq.length>8?' → …':'.')+' '+SW('becomes'));
    out.push(n===1?SW('m3one'):SW(r.s===1?'m3reach1':'m3reachN',{s:r.s,mx:r.mx}));
    out.push(SW('m3try')); return out; }
  if(m===4){ out.push(SW(own?'m4a':'m4g',{n,n1:n+k,n2:n+2*k,k}));
    out.push(SW('m4idea'));
    out.push(SW('m4c',{n,k,c:r.c}));
    out.push(SW('m4s',{S:r.S}));
    out.push(SW('m4try')); return out; }
  if(m===5){ out.push(own?SW('m5a',{n,k}):SW('m5g',{k,n,n1:n+1,L:r.L}));
    out.push(SW('m5idea'));
    out.push(SW('m5sum',{k,n,L:r.L,S:r.S,avg:fmt(r.avg)}));
    out.push(SW((r.ev?'m5ev':'m5od')+(r.o===1?'1':'N'),{o:r.o}));
    out.push(SW('m5try')); return out; }
  if(m===6){ out.push(own&&k===7?SW('m6a',{n}):SW('m6g',{n,k}));
    out.push(SW('m6idea',{k1:k-1}));
    out.push(SW('m6res',{n,k,q:r.q,r:r.r,grp:SW(r.q===1?'grp1':'grpN',{q:r.q})}));
    if(k===7) out.push(SW('m6week',{wk:SW(r.q===1?'wk1':'wkN',{q:r.q}),dy:SW(r.r===1?'dy1':'dyN',{r:r.r}),day:tx('d'+r.day)}));
    out.push(SW('m6try')); return out; }
  if(m===7){ out.push(SW(own?'m7a':'m7g',{n,k2:2*k}));
    out.push(`${n} → ${r.a} → ${r.b} → ${r.c} → <b>${k}</b> `+SW('becomes')+'.');
    out.push(SW('m7why',{k2:2*k,k}));
    out.push(SW('m7always',{k}));
    out.push(SW('m7try')); return out; }
  out.push(SW('m8a'));
  out.push(SW('m8b'));
  out.push(SW('m8c',{cnt:r.cnt,list:r.list,mx:r.mx}));
  out.push(SW('m8d'));
  out.push(SW('m8try')); return out; },
talk(p,r,ex){ const K=r.key, o={n:r.n,k:r.k};
  if(r.m===0){ Object.assign(o,{s:r.s,p:r.res}); return [tx(r.ok?'pal.t1':'pal.t1x',o),tx('pal.t2',o),tx('pal.t3',o),tx('pal.t4',o)]; }
  if(r.m===1){ Object.assign(o,{s:r.s,d:r.d}); return [tx(r.rep?'kap.t1x':'kap.t1',o),tx('kap.t2',o),tx('kap.t3',o),tx('kap.t4',o)]; }
  if(r.m===2) Object.assign(o,{ds:r.ds,dr:r.dr,d3:tx(r.d3?'yes':'no'),d9:tx(r.d9?'yes':'no'),q:r.q9,r:r.r9});
  else if(r.m===3) Object.assign(o,{s:r.s,mx:r.mx});
  else if(r.m===4) Object.assign(o,{c:r.c,S:r.S,S1:r.S+3});
  else if(r.m===5) Object.assign(o,{L:r.L,S:r.S,avg:fmt(r.avg),o:r.o,pe:tx(r.ev?'even':'odd')});
  else if(r.m===6) Object.assign(o,{q:r.q,r:r.r,k1:r.k-1,day:tx('d'+r.day)});
  else if(r.m===8) Object.assign(o,{c:r.cnt,list:r.list,mx:r.mx});
  else Object.assign(o,{a:r.a,b:r.b,c:r.c,k2:r.k2});
  return [tx(K+'.t1',o),tx(K+'.t2',o),tx(r.m===6&&r.k===7?'clk.t3d':K+'.t3',o),tx(K+'.t4',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%9)/9, pulse=fin?0:0.5+0.5*Math.sin(t*4);
  c.save();
  label(c,(ex.ic||'')+' '+tx('m'+r.m),30,34,THEME.gold,19,'left');
  const rows=(list,mark)=>{ // equation rows revealed one by one; long chains: first 3, …, last 2
    let L=list; if(list.length>7) L=list.slice(0,3).concat([null],list.slice(-2));
    const shown=fin?L.length:Math.min(L.length,Math.floor(ph*1.6*(L.length+1)));
    L.forEach((row,i)=>{ const y=96+i*52; if(i>=Math.max(1,shown)) return;
      if(!row){ label(c,'⋮',300,y,THEME.muted,22); return; }
      c.fillStyle=THEME.panel; rr(c,40,y-21,540,42,10); c.fill();
      const parts=[[row[0],THEME.vel],[mark,THEME.ink],[row[1],THEME.fric],[' = ',THEME.ink],[row[2],THEME.good]]; let x=56;
      c.font='800 22px '+CF; const tw=c.measureText(parts.map(a=>a[0]).join('')).width, fs=Math.min(22,22*510/tw);
      c.font='800 '+fs.toFixed(1)+'px '+CF; c.textBaseline='middle'; c.textAlign='left';
      parts.forEach(([s,col])=>{ c.fillStyle=col; c.fillText(s,x,y); x+=c.measureText(s).width; }); }); };
  if(r.m===0||r.m===1){
    rows(r.m===1&&r.rep?[[r.d,r.d,'0000']]:r.ch,r.m===0?' + ':' − ');
    const big=r.m===0?r.res:(r.rep?'0000':'6174'), ok=r.m===0?r.ok:!r.rep;
    c.save(); c.translate(780,300); const s=1+0.06*pulse; c.scale(s,s); label(c,big,0,0,ok?THEME.good:THEME.force,34); c.restore();
    label(c,tx(r.m===0?(r.ok?'c.pal':'c.none'):(r.rep?'c.rep':'c.kap')),780,350,ok?THEME.good:THEME.force,17);
    readout(c,[tx('m'+r.m),'n = '+r.n,tx('c.steps',{s:r.s})],640,70);
    if(!r.ch.length&&r.m===0) label(c,r.res+' = '+rev(r.res),300,110,THEME.good,24);
    // the example object: a car odometer rolling to the result, or a bus number plate
    const sv=r.m===0?(fin||ph>0.55?r.res:String(r.n)):r.d, nd=sv.length, cw=Math.min(34,230/nd), ox=780-nd*cw/2;
    if(r.m===0){ c.fillStyle='#222'; rr(c,ox-14,405,nd*cw+28,62,10); c.fill(); for(let i=0;i<nd;i++){ c.fillStyle=i===nd-1?'#c62828':'#111'; c.fillRect(ox+i*cw+2,415,cw-4,42); c.fillStyle='#fff'; c.font='800 '+Math.round(cw*0.8)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(sv[i],ox+i*cw+cw/2,437); } label(c,'🚗',ox-40,436,THEME.ink,22); }
    else { c.fillStyle='#fdd835'; rr(c,660,405,240,62,10); c.fill(); c.strokeStyle='#222'; c.lineWidth=4; rr(c,666,411,228,50,8); c.stroke(); c.fillStyle='#222'; c.font='900 38px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(sv,780,437); label(c,'🚌',630,436,THEME.ink,22); }
  }
  else if(r.m===2){ const d=String(r.n).split(''), w=Math.min(90,480/d.length), x0=310-w*d.length/2, mv=fin?1:clamp((ph-0.15)/0.4,0,1);
    d.forEach((ch,i)=>{ const x=x0+i*w+w/2; c.fillStyle=THEME.vel; rr(c,x-w/2+4,110,w-8,70,10); c.fill(); label(c,ch,x,145,'#fff',34);
      c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x,186); c.lineTo(310+(x-310)*(1-mv),280); c.stroke(); c.setLineDash([]); });
    label(c,d.join(' + ')+' = '+r.ds,310,300,THEME.gold,24);
    if(r.roots.length>1) label(c,tx('c.root')+': '+r.roots.join(' → '),310,350,THEME.good,20); else label(c,tx('c.root')+': '+r.dr,310,350,THEME.good,20);
    [['÷ 3',r.d3],['÷ 9',r.d9]].forEach(([s,ok],i)=>label(c,s+'  '+(ok?'✓':'✗'),210+i*200,410,ok?THEME.good:THEME.force,22));
    if(String(r.n).length<=4){ const pl=[1000,100,10,1].slice(4-d.length); label(c,r.n+' = '+d.map((x,i)=>x+'×'+pl[i]).join(' + '),310,465,THEME.muted,16); }
    readout(c,[tx('v.ds')+' = '+r.ds,tx('v.dr')+' = '+r.dr,r.n+' = 9 × '+r.q9+' + '+r.r9],640,70);
  }
  else if(r.m===3){ const s=r.seq, n=s.length, gx=60, gy=470, gw=540, gh=330, mx=Math.max(r.mx,2), show=fin?n:Math.max(2,Math.ceil(n*clamp(ph*1.3,0,1)));
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    const X=i=>gx+gw*i/Math.max(1,n-1), Y=v=>gy-gh*v/mx;
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<show;i++){ i?c.lineTo(X(i),Y(s[i])):c.moveTo(X(i),Y(s[i])); } c.stroke();
    if(n<=60){ c.fillStyle=THEME.gold; for(let i=0;i<show;i++){ c.beginPath(); c.arc(X(i),Y(s[i]),4,0,7); c.fill(); } }
    const im=s.indexOf(r.mx); label(c,String(r.n),X(0),Y(s[0])-18,THEME.vel,16); label(c,tx('c.top',{m:r.mx}),clamp(X(im),110,560),Y(r.mx)-18,THEME.force,16);
    label(c,'1',X(n-1),gy-16,THEME.good,16); label(c,tx('c.steps',{s:r.s}),gx+gw/2,gy+30,THEME.muted,16);
    const cur=s[Math.min(show,n)-1]; readout(c,[tx('m3'),'n = '+r.n,tx('c.now',{v:cur}),tx('c.steps',{s:r.s})],640,70);
  }
  else if(r.m===4){ const cs=104, x0=150, y0=110, hl=fin?-1:Math.floor((t%8)/1)%8;
    const lines=[[[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],[[0,0],[1,0],[2,0]],[[0,1],[1,1],[2,1]],[[0,2],[1,2],[2,2]],[[0,0],[1,1],[2,2]],[[0,2],[1,1],[2,0]]];
    const on=hl>=0?lines[hl]:[];
    for(let i=0;i<3;i++) for(let j=0;j<3;j++){ const lit=on.some(([a,b])=>a===i&&b===j); c.fillStyle=lit?THEME.gold:THEME.panel; rr(c,x0+j*cs+3,y0+i*cs+3,cs-6,cs-6,10); c.fill();
      c.fillStyle=lit?'#222':(i===1&&j===1?THEME.good:THEME.ink); c.font='800 28px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(r.g[i][j]),x0+j*cs+cs/2,y0+i*cs+cs/2,cs-14); }
    label(c,tx('c.sum',{S:r.S}),x0+1.5*cs,y0+3*cs+30,THEME.gold,20);
    readout(c,[tx('m4'),tx('v.c')+' = '+r.n+' + 4 × '+r.k+' = '+r.c,tx('v.S')+' = 3 × '+r.c+' = '+r.S],560,70);
  }
  else if(r.m===8){ const cw=78, x0=40, y0=82, N=24, scan=fin?N:Math.min(N,Math.floor(ph*1.4*N));
    for(let i=0;i<4;i++) for(let j=0;j<6;j++){ const idx=i*6+j, done=idx<scan, sp=done&&isSup(r.g,i,j), cur=!fin&&idx===scan;
      c.fillStyle=sp?THEME.gold:THEME.panel; rr(c,x0+j*cw+3,y0+i*cw+3,cw-6,cw-6,10); c.fill();
      if(cur){ c.strokeStyle=THEME.vel; c.lineWidth=3+2*pulse; rr(c,x0+j*cw+1,y0+i*cw+1,cw-2,cw-2,12); c.stroke(); }
      c.fillStyle=sp?'#222':done?THEME.ink:THEME.muted; c.font='800 26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(r.g[i][j]),x0+j*cw+cw/2,y0+i*cw+cw/2); }
    if(scan<N){ const i=Math.floor(scan/6), j=scan%6; [[i-1,j],[i+1,j],[i,j-1],[i,j+1]].forEach(([a,b])=>{ if(a<0||a>3||b<0||b>5) return; arrow(c,x0+j*cw+cw/2,y0+i*cw+cw/2,x0+b*cw+cw/2+(j-b)*cw*0.28,y0+a*cw+cw/2+(i-a)*cw*0.28,THEME.vel,null,3); }); }
    label(c,tx('c.sup',{c:fin||scan>=N?r.cnt:r.sup.filter(([a,b])=>a*6+b<scan).length}),x0+3*cw,y0+4*cw+34,THEME.gold,20);
    readout(c,[tx('m8'),tx('v.sup')+' = '+r.cnt,tx('v.max')+' = '+r.mx+' ✓','4 × 6 → ≤ 12'],600,90);
  }
  else if(r.m===5){ const k=r.k, bw=Math.min(60,420/k), x0=60, base=440, u=330/(r.n+r.L), mv=fin?1:clamp((ph-0.3)/0.4,0,1);
    for(let i=0;i<k;i++){ const v=r.n+i, h=v*u, x=x0+i*bw; c.fillStyle=THEME.vel; c.fillRect(x+2,base-h,bw-4,h);
      // the same staircase turned upside down slides on top: k columns of (first + last)
      const v2=r.L-i, h2=v2*u; c.globalAlpha=0.75*mv; c.fillStyle=THEME.fric; c.fillRect(x+2,base-h-h2*mv,bw-4,h2*mv); c.globalAlpha=1;
      if(bw>=26){ c.fillStyle='#fff'; c.font='800 '+Math.min(16,bw*0.4)+'px '+CF; c.textAlign='center'; c.textBaseline='bottom'; c.fillText(String(v),x+bw/2,base-4,bw-4); } }
    label(c,r.n+' + … + '+r.L+' = '+r.S,x0+k*bw/2,base+30,THEME.gold,19);
    if(mv>0.9) label(c,k+' × ('+r.n+' + '+r.L+') ÷ 2 = '+r.S,x0+k*bw/2,base-u*(r.n+r.L)-24,THEME.fric,17);
    readout(c,[tx('m5'),'k = '+k,tx('v.S')+' = '+r.S,tx('v.par')+': '+tx(r.ev?'even':'odd')],620,70);
  }
  else if(r.m===6){ const k=r.k, cx=320, cy=285, R=165, steps=fin?r.n:Math.floor(clamp(ph/0.8,0,1)*r.n), pos=steps%k;
    c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    for(let i=0;i<k;i++){ const a=-Math.PI/2+i*2*Math.PI/k, x=cx+Math.cos(a)*R, y=cy+Math.sin(a)*R, on=i===pos;
      c.fillStyle=on?THEME.gold:THEME.panel; c.beginPath(); c.arc(x,y,on?26:20,0,7); c.fill(); label(c,String(i),x,y,on?'#222':THEME.ink,on?20:16);
      if(k===7){ const lx=cx+Math.cos(a)*(R+64), ly=cy+Math.sin(a)*(R+44); label(c,tx('d'+i),lx,ly,on?THEME.gold:THEME.muted,14); } }
    const a=-Math.PI/2+pos*2*Math.PI/k; arrow(c,cx,cy,cx+Math.cos(a)*(R-34),cy+Math.sin(a)*(R-34),THEME.force,'',6);
    label(c,String(steps),cx,cy+34,THEME.ink,18);
    readout(c,[tx('m6'),r.n+' = '+k+' × '+r.q+' + '+r.r,tx('c.lap',{q:r.q,r:r.r})].concat(k===7?[tx('c.day',{d:tx('d'+r.day)})]:[]),600,70);
  }
  else { const st=[['n',r.n,0],['× 2',r.a,0],['+ '+r.k2,r.b,1],['÷ 2',r.c,2],['− n',r.k,3]], show=fin?5:Math.min(5,1+Math.floor(ph*6));
    st.forEach(([op,v,kind],i)=>{ if(i>=show) return; const y=90+i*82, bags=i===0?1:i<3?2:i===3?1:0, dots=[0,0,r.k2,r.k,r.k][i];
      label(c,op,70,y,THEME.muted,18); for(let b=0;b<bags;b++) label(c,'👜x',140+b*70,y,THEME.vel,20);
      const nd=Math.min(dots,24); c.fillStyle=THEME.fric; for(let d=0;d<nd;d++){ c.beginPath(); c.arc(150+bags*70+(d%12)*20,y-8+Math.floor(d/12)*18,7,0,7); c.fill(); }
      label(c,'= '+v,540,y,i===4?THEME.good:THEME.ink,20); });
    if(show>=5) label(c,tx('c.always',{k:r.k}),330,500,THEME.good,20);
    readout(c,['x = '+r.n,'2x + '+r.k2+' → x + '+r.k+' → '+r.k],620,70);
  }
  c.restore();
},
problems(p,r,ex){ const K=r.key; let cur, q2;
  if(r.m===0){ const L=r.ch.length>6?r.ch.slice(0,5).map(a=>a[0]+' + '+a[1]+' = '+a[2]).concat(['…']):r.ch.map(a=>a[0]+' + '+a[1]+' = '+a[2]);
    cur={from:true,q:tx('pal.q1',{n:r.n}),steps:L.length?L.concat([tx('pal.s1',{p:r.res})]):[r.res+' = '+rev(r.res),tx('pal.s1',{p:r.res})],ans:tx(r.ok?'pal.a1':'pal.a1x',{p:r.res,s:r.s})};
    const x=pick([12,21,34,43,26,62,45,54,52,25,18,81,36,63,17,71,24,42,35,53]), y=x+ +rev(String(x));
    q2={q:tx('pal.q2',{x}),steps:[x+' + '+rev(String(x))+' = '+y,tx('pal.s2',{y})],ans:String(y)}; }
  else if(r.m===1){ cur={from:true,q:tx('kap.q1',{n:r.n}),steps:r.rep?[tx('kap.t1x',{d:r.d}),r.d+' − '+r.d+' = 0000']:r.ch.map(a=>a[0]+' − '+a[1]+' = '+a[2]),ans:r.rep?'0':tx('kap.a1',{s:r.s})};
    const x=pick([2341,5032,1789,4096,8532,3087,6421,9183,2758,1306]), d=String(x).split('').sort(), sm=d.join(''), bg=rev(sm), df=+bg - +sm;
    q2={q:tx('kap.q2',{x}),steps:[tx('kap.s2',{b:bg,s:sm}),bg+' − '+sm+' = '+String(df).padStart(4,'0')],ans:String(df).padStart(4,'0')}; }
  else if(r.m===2){ const d=String(r.n).split('');
    cur={from:true,q:tx('dig.q1',{n:r.n}),steps:[d.join(' + ')+' = '+r.ds].concat(r.roots.length>1?[r.roots.join(' → ')]:[]).concat([tx('dig.s1',{dr:r.dr})]),
      ans:tx('dig.a1',{ds:r.ds,dr:r.dr,d3:tx(r.d3?'yes':'no'),d9:tx(r.d9?'yes':'no')})};
    const a=rint(1,9), b=rint(0,9), cc=rint(0,9), x=100*a+10*b+cc, s=a+b+cc;
    q2={q:tx('dig.q2',{x}),steps:[`${x} = ${a} × 99 + ${b} × 9 + (${a} + ${b} + ${cc})`,tx('dig.s2',{s})],ans:tx('dig.a2',{r:x%9})}; }
  else if(r.m===3){ const L=r.seq.length>12?r.seq.slice(0,10).join(' → ')+' → …':r.seq.join(' → ');
    cur={from:true,q:tx('col.q1',{n:r.n}),steps:[tx('col.s1'),L],ans:tx('col.a1',{s:r.s,mx:r.mx})};
    const x=pick([3,5,6,10,12,13,17,20]), s=coll(x);
    q2={q:tx('col.q2',{x}),steps:[tx('col.s1'),s.join(' → ')],ans:tx('col.a1',{s:s.length-1,mx:Math.max(...s)})}; }
  else if(r.m===4){ cur={from:true,q:tx('mag.q1',{n:r.n,k:r.k}),steps:[tx('mag.s1',{n:r.n,k:r.k,c:r.c}),'3 × '+r.c+' = '+r.S],ans:tx('mag.a1',{c:r.c,S:r.S})};
    const base=pick([[3,7,2,9,4,8,5],[6,2,8,1,5,3,7],[4,9,1,6,2,7,3],[5,1,7,3,8,2,6]]), add=rint(0,5), row=base.map(v=>v+add);
    const sup=row.filter((v,i)=>(i===0||v>row[i-1])&&(i===row.length-1||v>row[i+1]));
    q2={q:tx('mag.q2',{row:row.join(', ')}),steps:[tx('mag.s2'),sup.map(v=>{ const i=row.indexOf(v); return (i?row[i-1]+' < ':'')+v+(i<row.length-1?' > '+row[i+1]:''); }).join(';  ')],ans:sup.join(', ')}; }
  else if(r.m===5){ cur={from:true,q:tx('con.q1',{n:r.n,k:r.k}),steps:[tx('con.s1',{n:r.n,L:r.L}),r.k+' × ('+r.n+' + '+r.L+') ÷ 2 = '+r.S],ans:String(r.S)};
    const x=pick([15,21,27,35,45,9,33,55,49,63]), a=(x-1)/2;
    q2={q:tx('con.q2',{x}),steps:[tx('con.s2',{x}),`a = (${x} − 1) ÷ 2 = ${a}`],ans:`${x} = ${a} + ${a+1}`}; }
  else if(r.m===6){ const d7=r.k===7;
    cur={from:true,q:tx(d7?'clk.q1d':'clk.q1',{n:r.n,k:r.k}),steps:[`${r.n} = ${r.k} × ${r.q} + ${r.r}`,tx('clk.s1',{q:r.q,r:r.r})],ans:d7?tx('clk.a1d',{q:r.q,r:r.r,d:tx('d'+r.day)}):tx('clk.a1',{q:r.q,r:r.r})};
    const T=pick([21,17,25,13,29,22,23,19,18,15]), s=T%4;
    q2={q:tx('clk.q2',{T}),steps:[tx('clk.s2a',{T,a:T-8,b:T-4}),`${T} = 4 × ${Math.floor(T/4)} + ${s}`],ans:tx('clk.a2',{s})}; }
  else if(r.m===8){ const rows=r.g.map(row=>row.join('  ')), sp=r.sup.slice(0,4).map(([i,j])=>{ const nb=[[i-1,j],[i+1,j],[i,j-1],[i,j+1]].filter(([a,b])=>a>=0&&a<4&&b>=0&&b<6).map(([a,b])=>r.g[a][b]); return r.g[i][j]+' > '+nb.join(', '); });
    cur={from:true,q:tx('sup.q1',{g:rows.join(' / ')}),steps:[tx('mag.s2')].concat(sp).concat(r.sup.length>4?['…']:[]),ans:tx('sup.a1',{c:r.cnt,list:r.list})};
    const base=pick([[3,7,2,9,4,8,5],[6,2,8,1,5,3,7],[4,9,1,6,2,7,3],[5,1,7,3,8,2,6]]), add=rint(0,5), row=base.map(v=>v+add);
    const sup=row.filter((v,i)=>(i===0||v>row[i-1])&&(i===row.length-1||v>row[i+1]));
    q2={q:tx('mag.q2',{row:row.join(', ')}),steps:[tx('mag.s2'),sup.map(v=>{ const i=row.indexOf(v); return (i?row[i-1]+' < ':'')+v+(i<row.length-1?' > '+row[i+1]:''); }).join(';  ')],ans:sup.join(', ')}; }
  else { cur={from:true,q:tx('thk.q1',{n:r.n,k2:r.k2}),steps:[`${r.n} × 2 = ${r.a}`,`${r.a} + ${r.k2} = ${r.b}`,`${r.b} ÷ 2 = ${r.c}`,`${r.c} − ${r.n} = ${r.k}`,tx('thk.s1',{k2:r.k2,k:r.k})],ans:tx('thk.a1',{k:r.k})};
    const a=rint(1,12), b=rint(1,12), cc=rint(1,12);
    q2={q:tx('thk.q2',{a,b,c:cc}),steps:[`${a} + ${b} = ${a+b},  ${b} + ${cc} = ${b+cc}`,`${a+b} + ${b+cc} = ${a+2*b+cc}`,tx('thk.s2')],ans:String(a+2*b+cc)}; }
  const A=[rint(11,99),rint(11,99),rint(11,99)], od=A.filter(v=>v%2).length;
  const q3={q:tx('q3',{a:A[0],b:A[1],c:A[2]}),steps:[tx('s3a',{o:od}),tx(od%2?'s3o':'s3e')],ans:tx(od%2?'odd':'even')};
  const a4=rint(1,8), b4=rint(0,9), d4=rint(1,9), s4=10*a4+d4+10*d4+b4;
  const q4={q:tx('q4',{a:a4,b:b4,s:s4}),steps:[`(10 × ${a4} + □) + (10 × □ + ${b4}) = ${s4}`,`11 × □ = ${s4} − ${10*a4+b4} = ${11*d4}`,`□ = ${d4}`],ans:tx('a4',{d:d4,x:10*a4+d4,y:10*d4+b4})};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const free=nums.filter(n=>!n.kind);
  let m=null; for(let i=0;i<9;i++) if(x.has(q,x.KW['m'+i])) { m=i; break; }
  if(m!==null) setP('m',M[m]);
  const mm=m!==null?m:mOf(x.p);
  if(free[0]){ setP('n',free[0].v); free[0].kind='used'; }
  if(free[1]&&mm>=4&&mm!==8&&free[1].v>=2&&free[1].v<=12){ setP('k',free[1].v); free[1].kind='used'; } },
tests:[
  ["en","palindrome: reverse and add 67 until it reads the same both ways","odo",{"n":67,"m":M[0]}],
  ["en","kaprekar routine with the bus number plate 3524","plate",{"n":3524,"m":M[1]}],
  ["en","4518 mangoes packed in crates: use the digit sum to test divisibility by 9","crates",{"n":4518,"m":M[2]}],
  ["en","collatz game in class starting from 7","game",{"n":7,"m":M[3]}],
  ["en","magic square puzzle starting at 1 with step 2","puzzle",{"n":1,"k":2,"m":M[4]}],
  ["en","stadium seats: 20 seats in the first row, 5 rows, each row one more, sum of consecutive numbers","stadium",{"n":20,"k":5,"m":M[5]}],
  ["en","calendar: what day of the week is it 100 days after Monday? remainder","calendar",{"n":100,"m":M[6]}],
  ["en","think of a number trick starting with 9","trick",{"n":9,"m":M[7]}],
  ["es","palíndromo: invierte y suma 89","odo",{"n":89,"m":M[0]}],
  ["es","constante de Kaprekar con la matrícula del autobús 2718","plate",{"n":2718,"m":M[1]}],
  ["es","calendario: ¿qué día de la semana será dentro de 45 días si hoy es lunes?","calendar",{"n":45,"m":M[6]}],
  ["es","cuadrado mágico que empieza en 3 con paso 2","puzzle",{"n":3,"k":2,"m":M[4]}],
  ["hi","पैलिंड्रोम: 56 को उलटकर जोड़िए","odo",{"n":56,"m":M[0]}],
  ["hi","कोलात्ज़ खेल 12 से शुरू","game",{"n":12,"m":M[3]}],
  ["hi","4518 आम पेटियों में: अंकों का योग और अंकीय मूल","crates",{"n":4518,"m":M[2]}],
  ["te","కాప్రేకర్ స్థిరాంకం: బస్సు నంబర్ ప్లేట్ 4321","plate",{"n":4321,"m":M[1]}],
  ["te","స్టేడియం సీట్లు: మొదటి వరుసలో 30, 6 వరుసలు, వరుస సంఖ్యల మొత్తం","stadium",{"n":30,"k":6,"m":M[5]}],
  ["ta","மாய சதுரம் 2 இல் தொடங்கி படி 3","puzzle",{"n":2,"k":3,"m":M[4]}],
  ["ta","ஒரு எண்ணை நினையுங்கள் தந்திரம்: 15","trick",{"n":15,"m":M[7]}],
  ["kn","ಕ್ಯಾಲೆಂಡರ್: ಸೋಮವಾರದಿಂದ 60 ದಿನಗಳ ನಂತರ ಯಾವ ವಾರ? ಶೇಷ","calendar",{"n":60,"m":M[6]}],
  ["en","supercell puzzle: find the supercells in the grid made from 25","puzzle",{"n":25,"m":M[8]}],
  ["es","supercasillas: encuentra las supercasillas de la cuadrícula con 40","puzzle",{"n":40,"m":M[8]}],
  ["hi","संख्याओं का खेल: 25 से बनी जाली में सुपरसेल खोजिए","puzzle",{"n":25,"m":M[8]}],
  ["te","సూపర్ గడులు: 25 తో చేసిన గడుల పట్టికలో సూపర్ గడులు కనుగొనండి","puzzle",{"n":25,"m":M[8]}],
  ["ta","சூப்பர் கட்டங்கள்: 25 இலிருந்து அமைத்த கட்டத்தில் கண்டுபிடி","puzzle",{"n":25,"m":M[8]}],
  ["kn","ಸೂಪರ್ ಮನೆಗಳು: 25 ರಿಂದ ಮಾಡಿದ ಜಾಲದಲ್ಲಿ ಹುಡುಕಿ","puzzle",{"n":25,"m":M[8]}],
  ["kn","ಕೊಲಾಟ್ಜ್ ಆಟ 9 ರಿಂದ","game",{"n":9,"m":M[3]}]
],
i18n:{
 en:{
  "m8":"Supercells",
  "v.sup":"supercells",
  "c.sup":"supercells found: {c}",
  "sup.t1":"This 4 × 6 grid has {c} supercells: {list}. A supercell is bigger than every neighbour (left, right, up and down).",
  "sup.t2":"The biggest number, {mx}, is always a supercell. Two supercells can never sit side by side. Why not?",
  "sup.t3":"Ask: what is the most supercells a 4 × 6 grid can have? (12, in a chessboard pattern.) Can a grid have none?",
  "sup.t4":"Real world: on a height map, a hill top is a supercell, higher than all the land around it.",
  "sup.q1":"On the board the grid rows are: {g}. Which numbers are supercells?",
  "sup.a1":"{c} supercells: {list}",
  "name":"Number Play: Patterns Hidden in Numbers",
  "fsub":"palindromes, Kaprekar's 6174, digit sums, Collatz, magic squares, consecutive sums, remainders, number tricks",
  "idea":"Play with a number by a fixed rule and watch: surprising patterns appear, and algebra explains why they always work.",
  "p.n":"the number n","p.k":"second number k (step, count or divisor)","p.m":"number game",
  "ex.odo":"🚗 Odometer palindromes","ex.plate":"🚌 Number plate → 6174","ex.crates":"🥭 Mango crates (digit sum)","ex.game":"🏫 Collatz class game",
  "ex.puzzle":"🧩 Magic square puzzle","ex.stadium":"🏟️ Stadium rows (consecutive sums)","ex.calendar":"📅 Calendar remainders","ex.trick":"🎩 Think-of-a-number trick",
  "m0":"Reverse and add","m1":"Kaprekar's routine","m2":"Digit sum","m3":"Collatz: halve or 3n + 1","m4":"Magic square","m5":"Consecutive numbers","m6":"Remainder clock","m7":"Think of a number",
  "v.mode":"game","v.res":"result","v.steps":"steps","v.ds":"digit sum","v.dr":"digital root","v.q":"quotient","v.r":"remainder","v.S":"sum","v.max":"highest number","v.c":"centre","v.par":"odd or even",
  "yes":"yes","no":"no","odd":"odd","even":"even",
  "d0":"Monday","d1":"Tuesday","d2":"Wednesday","d3":"Thursday","d4":"Friday","d5":"Saturday","d6":"Sunday",
  "pal.t1":"{n} becomes the palindrome {p} after {s} reverse-and-add steps.",
  "pal.t1x":"{n} has not reached a palindrome after {s} steps. 196 is famous: nobody has ever found one for it.",
  "pal.t2":"A palindrome reads the same forwards and backwards: 7, 44, 484, 12321.",
  "pal.t3":"Ask: which 2-digit numbers give a palindrome in one step? (Those whose two digits add to less than 10.)",
  "pal.t4":"Real life: watch a car's odometer or a ticket number. Dates can be palindromes too: 12-02-2021.",
  "kap.t1":"{n}: arrange its digits biggest − smallest, again and again; 6174 comes after {s} steps.",
  "kap.t1x":"All four digits of {d} are the same, so biggest − smallest = 0 and the game stops.",
  "kap.t2":"Any 4-digit number with at least two different digits reaches 6174 in at most 7 steps. D. R. Kaprekar found this in 1949.",
  "kap.t3":"Ask: what does 6174 itself give? (7641 − 1467 = 6174: it is stuck there.)",
  "kap.t4":"Try it with a bus number plate, a house number or the year.",
  "dig.t1":"Digit sum of {n} = {ds}; keep adding the digits and you reach the digital root {dr}.",
  "dig.t2":"Why it works: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, so {n} leaves the same remainder as its digit sum when divided by 9 (and by 3).",
  "dig.t3":"Ask: is {n} divisible by 3? ({d3}) By 9? ({d9})",
  "dig.t4":"At the market: {n} mangoes in crates of 9 fill {q} crates with {r} left over, and the digit sum predicts that remainder.",
  "col.t1":"From {n} it takes {s} steps to reach 1, climbing as high as {mx} on the way.",
  "col.t2":"Rule: if even, halve it; if odd, multiply by 3 and add 1. Every start ever tried reaches 1, but nobody has proved it always will (the Collatz conjecture).",
  "col.t3":"Ask: which start below 10 takes the most steps? (9 takes 19 steps.)",
  "col.t4":"Class game: each student says the next number; the chain always ends with 4 → 2 → 1.",
  "mag.t1":"Every row, column and diagonal adds to {S}; the centre is {c}.",
  "mag.t2":"Magic sum = 3 × centre, because the nine numbers add to 9 × centre and the three rows share it equally.",
  "mag.t3":"Ask: add 1 to every number. Is it still magic? (Yes, the sum becomes {S1}.)",
  "mag.t4":"History: the Lo Shu square of China and the 4 × 4 Chautisa Yantra carved at Khajuraho in India are over 1000 years old.",
  "con.t1":"{n} + … + {L} ({k} numbers) = {S}, which is {k} × the middle value {avg}.",
  "con.t2":"The sum is {pe}: these {k} numbers contain {o} odd ones; an even count of odd numbers gives an even sum. With letters: 2a + 2b = 2(a + b) is always even.",
  "con.t3":"Ask: can 16 be written as a sum of consecutive numbers? (No: powers of 2 never can.)",
  "con.t4":"Stadium: row 1 has {n} seats and each row has one more, so {k} rows hold {S} seats.",
  "clk.t1":"{n} = {k} × {q} + {r}: quotient {q}, remainder {r}.",
  "clk.t2":"Remainders go round in a cycle of {k}: 0, 1, …, {k1}, then 0 again, like hours on a clock.",
  "clk.t3":"Ask: on a {k}-step clock, start at 0 and move {n} steps. Where does the hand stop? ({r})",
  "clk.t3d":"Ask: if today is Monday, which day is it after {n} days? ({day})",
  "clk.t4":"Calendars use remainders: a date moves one weekday later each year, two after a 29 February.",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}.",
  "thk.t2":"With a letter: x → 2x → 2x + {k2} → x + {k} → {k}. The x cancels, so the answer is {k} for every starting number.",
  "thk.t3":"Ask: change 'add {k2}' to 'add 10'. What is the answer now? (5)",
  "thk.t4":"Number tricks are algebra in disguise: writing x for the secret number shows why they always work.",
  "pal.q1":"On the board: start with {n}, reverse the digits and add, until you get a palindrome.","pal.s1":"{p} reads the same both ways",
  "pal.a1":"{p} after {s} steps","pal.a1x":"no palindrome within {s} steps",
  "pal.q2":"Reverse and add {x} once. Is the answer a palindrome?","pal.s2":"{y} reads the same both ways: yes",
  "kap.q1":"On the board: apply Kaprekar's routine to {n} (biggest − smallest arrangement of its 4 digits) until it stops changing.","kap.a1":"6174 after {s} steps",
  "kap.q2":"Do one Kaprekar step for {x}.","kap.s2":"biggest arrangement {b}, smallest {s}",
  "dig.q1":"On the board: find the digit sum and the digital root of {n}. Is it divisible by 3? By 9?","dig.s1":"digital root = {dr}",
  "dig.a1":"digit sum {ds}, digital root {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"Show why the digit-sum test works for {x}: what remainder does it leave when divided by 9?","dig.s2":"a × 99 and b × 9 are multiples of 9, so the remainder comes from {s}","dig.a2":"remainder {r}",
  "col.q1":"On the board: start at {n}; halve even numbers, do 3n + 1 for odd ones. How many steps to 1, and what is the highest number?","col.s1":"even → ÷ 2;  odd → × 3 + 1",
  "col.a1":"{s} steps, highest {mx}","col.q2":"Write the Collatz chain from {x} down to 1.",
  "mag.q1":"On the board: a 3 × 3 magic square uses {n}, {n} + {k}, {n} + 2 × {k}, … (nine numbers). What is the centre and the magic sum?",
  "mag.s1":"the centre is the middle (5th) number: {n} + 4 × {k} = {c}","mag.a1":"centre {c}, magic sum {S}",
  "mag.q2":"A row of cells holds {row}. A supercell is bigger than its neighbours. Which are supercells?","mag.s2":"compare each cell with the cells beside it",
  "con.q1":"On the board: add the {k} consecutive numbers starting at {n}.","con.s1":"pair the first and last: {n} + {L}, the same for every pair",
  "con.q2":"Write {x} as a sum of two consecutive numbers.","con.s2":"{x} is odd, so {x} = a + (a + 1)",
  "clk.q1":"On the board: divide {n} by {k}. What are the quotient and the remainder?","clk.s1":"{q} full rounds, then {r} more steps",
  "clk.a1":"quotient {q}, remainder {r}","clk.q1d":"On the board: today is Monday. Which day of the week is it after {n} days? ({k} days in a week)",
  "clk.a1d":"{q} weeks and {r} days: {d}",
  "clk.q2":"Game: two players count up from 1, each saying 1, 2 or 3 numbers in turn. Whoever says {T} wins. How many numbers should the first player say?",
  "clk.s2a":"aim to say {a}, {b} and {T}: leave a gap of 4 each round","clk.a2":"say {s} first, then always make each round add up to 4",
  "thk.q1":"On the board: think of {n}. Double it, add {k2}, halve the result, then take away the number you thought of. What is left, and why?",
  "thk.s1":"with x: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, whatever the number",
  "thk.q2":"Number pyramid: the bottom row is {a}, {b}, {c}. Each block is the sum of the two below it. What is the top?","thk.s2":"top = a + 2b + c, because the middle number is used twice",
  "q3":"Without adding: is {a} + {b} + {c} odd or even?","s3a":"count the odd numbers: {o}","s3o":"an odd count of odd numbers gives an odd sum","s3e":"an even count of odd numbers gives an even sum",
  "q4":"Digit puzzle: both boxes hold the same digit. {a}□ + □{b} = {s}. Find the digit.","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} steps","c.pal":"palindrome ✓","c.none":"no palindrome yet","c.kap":"Kaprekar's constant","c.rep":"all digits the same",
  "c.root":"digital root","c.top":"highest {m}","c.now":"now {v}","c.sum":"each line adds to {S}","c.lap":"{q} full rounds, remainder {r}","c.day":"day: {d}","c.always":"always {k}, for any x",
  "sw.m0a":"A car's distance meter (odometer) shows {n}. Reverse the digits and add, again and again, until the number reads the same both ways.",
  "sw.m0g":"Start with {n}. Reverse the digits and add, until it reads the same both ways.",
  "sw.m0idea":"A <b>palindrome</b> reads the same forwards and backwards, like 121 or 4884.",
  "sw.m0same":"{n} already reads the same both ways: no steps needed.",
  "sw.m0ok1":"Palindrome <b>{res}</b> after {s} step.",
  "sw.m0okN":"Palindrome <b>{res}</b> after {s} steps.",
  "sw.m0no":"No palindrome after {s} steps. Some numbers, like 196, have never been seen to reach one.",
  "sw.m0try":"Try it: start at 89. It takes 24 steps.",
  "sw.m1a":"A bus number plate reads {n}. Play Kaprekar's game with its 4 digits.",
  "sw.m1g":"Play Kaprekar's game with {d} (4 digits).",
  "sw.m1rule":"The game: arrange the digits <b>biggest first</b>, then <b>smallest first</b>, and take one from the other. Repeat with the answer.",
  "sw.m1rep":"All the digits of {d} are the same, so biggest − smallest = 0 and the game stops.",
  "sw.m1repTry":"Try it: change one digit. Now it heads for 6174.",
  "sw.m1end1":"It reaches <b>6174</b> after {s} step, and stays there (7641 − 1467 = 6174). Every 4-digit number with two different digits does this.",
  "sw.m1endN":"It reaches <b>6174</b> after {s} steps, and stays there (7641 − 1467 = 6174). Every 4-digit number with two different digits does this.",
  "sw.m1try":"Try it: use this year. It also ends at 6174.",
  "sw.m2a":"A trader has {n} mangoes to pack in crates of 9. Will they fit exactly?",
  "sw.m2g":"Take the number {n}.",
  "sw.m2idea":"The <b>digit sum</b> adds the digits. A number divides by 3 (or 9) exactly when its digit sum does, because 10, 100, 1000 are each 1 more than a multiple of 9.",
  "sw.m2sum":"{dg} = {ds}.",
  "sw.m2sumR":"{dg} = {ds}, and again down to <b>{dr}</b>.",
  "sw.yes":"yes",
  "sw.no":"no",
  "sw.crate1":"{q} full crate",
  "sw.crateN":"{q} full crates",
  "sw.m2div":"Divides by 3: <b>{y3}</b>. By 9: <b>{y9}</b>. {n} = 9 × {q9} + {r9}, so {cr} and {r9} left over.",
  "sw.m2try":"Try it: add 9 to n. The digital root stays the same.",
  "sw.m3a":"A class game: start at {n}. Each student says the next number by the rule.",
  "sw.m3g":"Start at {n}.",
  "sw.m3rule":"Rule: if the number is <b>even</b>, halve it; if <b>odd</b>, times 3 and add 1. Nobody has proved it always reaches 1, but every number tried so far does.",
  "sw.becomes":"(→ means \"becomes\")",
  "sw.m3one":"It starts at 1, so 0 steps.",
  "sw.m3reach1":"It reaches 1 after <b>{s} step</b>, climbing as high as {mx}.",
  "sw.m3reachN":"It reaches 1 after <b>{s} steps</b>, climbing as high as {mx}.",
  "sw.m3try":"Try it: start at 27. It climbs past 9,000 before coming down.",
  "sw.m4a":"A 3 × 3 puzzle uses nine numbers: {n}, {n1}, {n2}, … going up by {k}.",
  "sw.m4g":"A 3 × 3 magic square from {n}, {n1}, {n2}, … (step {k}).",
  "sw.m4idea":"In a <b>magic square</b> every row, column and diagonal adds to the same <b>magic sum</b>.",
  "sw.m4c":"The centre is the middle (5th) number: {n} + 4 × {k} = <b>{c}</b>.",
  "sw.m4s":"Magic sum = 3 × centre = <b>{S}</b>, because the three rows share the total of all nine numbers equally.",
  "sw.m4try":"Try it: raise n by 1. Every line still matches; the sum grows by 3.",
  "sw.m5a":"A stadium's first row has {n} seats, and each row has one more. There are {k} rows.",
  "sw.m5g":"Add {k} numbers in a row: {n} + {n1} + … + {L}.",
  "sw.m5idea":"<b>Consecutive</b> numbers follow each other. Pair the first and last: every pair adds to the same total.",
  "sw.m5sum":"Sum = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>. That is {k} times the middle value {avg}.",
  "sw.m5ev1":"It is <b>even</b>: it holds {o} odd number, and an even count of odd numbers gives an even sum.",
  "sw.m5evN":"It is <b>even</b>: it holds {o} odd numbers, and an even count of odd numbers gives an even sum.",
  "sw.m5od1":"It is <b>odd</b>: it holds {o} odd number, and an odd count of odd numbers gives an odd sum.",
  "sw.m5odN":"It is <b>odd</b>: it holds {o} odd numbers, and an odd count of odd numbers gives an odd sum.",
  "sw.m5try":"Try it: add one more row. The sum grows by the next number.",
  "sw.m6a":"Today is Monday. Which day is it in {n} days?",
  "sw.m6g":"Divide {n} by {k}.",
  "sw.m6idea":"A <b>remainder</b> is what is left after making full groups. Remainders go round like a clock: 0, 1, …, {k1}, then 0 again.",
  "sw.grp1":"{q} full group",
  "sw.grpN":"{q} full groups",
  "sw.wk1":"{q} full week",
  "sw.wkN":"{q} full weeks",
  "sw.dy1":"{r} more day",
  "sw.dyN":"{r} more days",
  "sw.m6res":"{n} = {k} × {q} + {r}: {grp} of {k} and <b>{r} left over</b>.",
  "sw.m6week":"{wk} bring you back to Monday; {dy} lands on <b>{day}</b>.",
  "sw.m6try":"Try it: add exactly k to n. The remainder does not change.",
  "sw.m7a":"A magic trick: think of a number (here {n}). Double it, add {k2}, halve it, then take away your number.",
  "sw.m7g":"Think of {n}: double, add {k2}, halve, subtract {n}.",
  "sw.m7why":"Why it always works: call the secret number x (a letter for \"any number\"). x → 2x → 2x + {k2} → x + {k} → {k}. The x <b>cancels out</b>.",
  "sw.m7always":"So the answer is always <b>{k}</b>, whatever number you think of.",
  "sw.m7try":"Try it: change n. The answer stays the same.",
  "sw.m8a":"A 4 × 6 grid of 2-digit numbers. A <b>supercell</b> is bigger than every neighbour (left, right, up, down).",
  "sw.m8b":"Check each cell against the cells touching its sides.",
  "sw.m8c":"This grid has <b>{cnt}</b> supercells: {list}. The biggest number, {mx}, is always one.",
  "sw.m8d":"Two supercells can never touch: one would have to be bigger than the other.",
  "sw.m8try":"Try it: change n to get a new grid and count again."
 },
 es:{
  "m8":"Supercasillas",
  "v.sup":"supercasillas",
  "c.sup":"supercasillas halladas: {c}",
  "sup.t1":"Esta cuadrícula de 4 × 6 tiene {c} supercasillas: {list}. Una supercasilla es mayor que todas sus vecinas (izquierda, derecha, arriba y abajo).",
  "sup.t2":"El número mayor, {mx}, siempre es una supercasilla. Dos supercasillas nunca pueden estar juntas. ¿Por qué?",
  "sup.t3":"Pregunta: ¿cuántas supercasillas puede tener como máximo una cuadrícula de 4 × 6? (12, como un tablero de ajedrez.) ¿Puede no tener ninguna?",
  "sup.t4":"En la vida real: en un mapa de alturas, la cima de una colina es una supercasilla, más alta que todo el terreno de alrededor.",
  "sup.q1":"En la pizarra las filas de la cuadrícula son: {g}. ¿Qué números son supercasillas?",
  "sup.a1":"{c} supercasillas: {list}",
  "name":"Juegos con números: patrones escondidos",
  "fsub":"palíndromos, el 6174 de Kaprekar, suma de cifras, Collatz, cuadrados mágicos, sumas consecutivas, restos y trucos",
  "idea":"Se juega con un número siguiendo una regla fija: aparecen patrones sorprendentes y el álgebra explica por qué siempre funcionan.",
  "p.n":"el número n","p.k":"segundo número k (paso, cantidad o divisor)","p.m":"juego numérico",
  "ex.odo":"🚗 Palíndromos en el cuentakilómetros","ex.plate":"🚌 Matrícula → 6174","ex.crates":"🥭 Cajas de mangos (suma de cifras)","ex.game":"🏫 Juego de Collatz en clase",
  "ex.puzzle":"🧩 Cuadrado mágico","ex.stadium":"🏟️ Filas del estadio (sumas consecutivas)","ex.calendar":"📅 Restos en el calendario","ex.trick":"🎩 Truco de piensa un número",
  "m0":"Invertir y sumar","m1":"Rutina de Kaprekar","m2":"Suma de cifras","m3":"Collatz: mitad o 3n + 1","m4":"Cuadrado mágico","m5":"Números consecutivos","m6":"Reloj de restos","m7":"Piensa un número",
  "v.mode":"juego","v.res":"resultado","v.steps":"pasos","v.ds":"suma de cifras","v.dr":"raíz digital","v.q":"cociente","v.r":"resto","v.S":"suma","v.max":"número más alto","v.c":"centro","v.par":"par o impar",
  "yes":"sí","no":"no","odd":"impar","even":"par",
  "d0":"lunes","d1":"martes","d2":"miércoles","d3":"jueves","d4":"viernes","d5":"sábado","d6":"domingo",
  "pal.t1":"{n} se convierte en el palíndromo {p} tras {s} pasos de invertir y sumar.",
  "pal.t1x":"{n} no llega a un palíndromo en {s} pasos. El 196 es famoso: nadie le ha encontrado uno.",
  "pal.t2":"Un palíndromo se lee igual de izquierda a derecha que al revés: 7, 44, 484, 12321.",
  "pal.t3":"Pregunta: ¿qué números de 2 cifras dan un palíndromo en un paso? (Los que tienen cifras que suman menos de 10.)",
  "pal.t4":"En la vida real: mira el cuentakilómetros o un número de billete. Las fechas también: 12-02-2021.",
  "kap.t1":"{n}: ordena sus cifras de mayor a menor y resta el orden menor, una y otra vez; el 6174 llega tras {s} pasos.",
  "kap.t1x":"Las cuatro cifras de {d} son iguales, así que mayor − menor = 0 y el juego se para.",
  "kap.t2":"Todo número de 4 cifras con al menos dos cifras distintas llega a 6174 en 7 pasos como máximo. Lo descubrió D. R. Kaprekar en 1949.",
  "kap.t3":"Pregunta: ¿qué da el propio 6174? (7641 − 1467 = 6174: se queda ahí.)",
  "kap.t4":"Pruébalo con la matrícula de un autobús, el número de tu casa o el año.",
  "dig.t1":"La suma de cifras de {n} es {ds}; sumando cifras otra vez se llega a la raíz digital {dr}.",
  "dig.t2":"Por qué funciona: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, así que {n} deja el mismo resto que su suma de cifras al dividir entre 9 (y entre 3).",
  "dig.t3":"Pregunta: ¿es {n} divisible entre 3? ({d3}) ¿Entre 9? ({d9})",
  "dig.t4":"En el mercado: {n} mangos en cajas de 9 llenan {q} cajas y sobran {r}; la suma de cifras predice ese resto.",
  "col.t1":"Desde {n} se tarda {s} pasos en llegar a 1, subiendo hasta {mx} por el camino.",
  "col.t2":"Regla: si es par, la mitad; si es impar, por 3 más 1. Todos los inicios probados llegan a 1, pero nadie ha demostrado que siempre ocurra (conjetura de Collatz).",
  "col.t3":"Pregunta: ¿qué inicio menor que 10 tarda más pasos? (El 9 tarda 19.)",
  "col.t4":"Juego de clase: cada estudiante dice el número siguiente; la cadena siempre termina en 4 → 2 → 1.",
  "mag.t1":"Cada fila, columna y diagonal suma {S}; el centro es {c}.",
  "mag.t2":"Suma mágica = 3 × centro, porque los nueve números suman 9 × centro y las tres filas se lo reparten por igual.",
  "mag.t3":"Pregunta: suma 1 a cada número. ¿Sigue siendo mágico? (Sí, la suma pasa a {S1}.)",
  "mag.t4":"Historia: el cuadrado Lo Shu de China y el Chautisa Yantra de 4 × 4 tallado en Khajuraho (India) tienen más de 1000 años.",
  "con.t1":"{n} + … + {L} ({k} números) = {S}, que es {k} × el valor central {avg}.",
  "con.t2":"La suma es {pe}: estos {k} números tienen {o} impares; una cantidad par de impares da suma par. Con letras: 2a + 2b = 2(a + b) siempre es par.",
  "con.t3":"Pregunta: ¿se puede escribir 16 como suma de números consecutivos? (No: las potencias de 2 nunca se pueden.)",
  "con.t4":"Estadio: la fila 1 tiene {n} asientos y cada fila uno más; {k} filas tienen {S} asientos.",
  "clk.t1":"{n} = {k} × {q} + {r}: cociente {q}, resto {r}.",
  "clk.t2":"Los restos giran en un ciclo de {k}: 0, 1, …, {k1} y otra vez 0, como las horas de un reloj.",
  "clk.t3":"Pregunta: en un reloj de {k} posiciones, sal del 0 y avanza {n}. ¿Dónde se para la aguja? ({r})",
  "clk.t3d":"Pregunta: si hoy es lunes, ¿qué día será dentro de {n} días? ({day})",
  "clk.t4":"Los calendarios usan restos: una fecha cae un día de la semana más tarde cada año, dos tras un 29 de febrero.",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}.",
  "thk.t2":"Con una letra: x → 2x → 2x + {k2} → x + {k} → {k}. La x se cancela, así que la respuesta es {k} para cualquier número.",
  "thk.t3":"Pregunta: cambia «suma {k2}» por «suma 10». ¿Cuál es ahora la respuesta? (5)",
  "thk.t4":"Los trucos con números son álgebra disfrazada: escribir x para el número secreto muestra por qué siempre funcionan.",
  "pal.q1":"En la pizarra: empieza con {n}, invierte las cifras y suma, hasta obtener un palíndromo.","pal.s1":"{p} se lee igual en los dos sentidos",
  "pal.a1":"{p} tras {s} pasos","pal.a1x":"ningún palíndromo en {s} pasos",
  "pal.q2":"Invierte y suma {x} una vez. ¿El resultado es un palíndromo?","pal.s2":"{y} se lee igual en los dos sentidos: sí",
  "kap.q1":"En la pizarra: aplica la rutina de Kaprekar a {n} (mayor − menor orden de sus 4 cifras) hasta que deje de cambiar.","kap.a1":"6174 tras {s} pasos",
  "kap.q2":"Haz un paso de Kaprekar con {x}.","kap.s2":"orden mayor {b}, orden menor {s}",
  "dig.q1":"En la pizarra: halla la suma de cifras y la raíz digital de {n}. ¿Es divisible entre 3? ¿Entre 9?","dig.s1":"raíz digital = {dr}",
  "dig.a1":"suma de cifras {ds}, raíz digital {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"Muestra por qué funciona la prueba de la suma de cifras con {x}: ¿qué resto deja al dividir entre 9?","dig.s2":"a × 99 y b × 9 son múltiplos de 9, así que el resto sale de {s}","dig.a2":"resto {r}",
  "col.q1":"En la pizarra: empieza en {n}; los pares a la mitad, los impares 3n + 1. ¿Cuántos pasos hasta 1 y cuál es el número más alto?","col.s1":"par → ÷ 2;  impar → × 3 + 1",
  "col.a1":"{s} pasos, máximo {mx}","col.q2":"Escribe la cadena de Collatz desde {x} hasta 1.",
  "mag.q1":"En la pizarra: un cuadrado mágico de 3 × 3 usa {n}, {n} + {k}, {n} + 2 × {k}, … (nueve números). ¿Cuál es el centro y la suma mágica?",
  "mag.s1":"el centro es el número del medio (el 5.º): {n} + 4 × {k} = {c}","mag.a1":"centro {c}, suma mágica {S}",
  "mag.q2":"Una fila de casillas tiene {row}. Una supercasilla es mayor que sus vecinas. ¿Cuáles son supercasillas?","mag.s2":"compara cada casilla con las de al lado",
  "con.q1":"En la pizarra: suma los {k} números consecutivos que empiezan en {n}.","con.s1":"empareja el primero y el último: {n} + {L}, igual en cada pareja",
  "con.q2":"Escribe {x} como suma de dos números consecutivos.","con.s2":"{x} es impar, así que {x} = a + (a + 1)",
  "clk.q1":"En la pizarra: divide {n} entre {k}. ¿Cuál es el cociente y el resto?","clk.s1":"{q} vueltas completas y {r} pasos más",
  "clk.a1":"cociente {q}, resto {r}","clk.q1d":"En la pizarra: hoy es lunes. ¿Qué día de la semana será dentro de {n} días? ({k} días por semana)",
  "clk.a1d":"{q} semanas y {r} días: {d}",
  "clk.q2":"Juego: dos jugadores cuentan desde 1 y cada uno dice 1, 2 o 3 números por turno. Gana quien diga {T}. ¿Cuántos números debe decir el primer jugador?",
  "clk.s2a":"intenta decir {a}, {b} y {T}: deja un salto de 4 en cada ronda","clk.a2":"di {s} primero y luego haz que cada ronda sume 4",
  "thk.q1":"En la pizarra: piensa en {n}. Duplícalo, suma {k2}, divide entre 2 y resta el número pensado. ¿Qué queda y por qué?",
  "thk.s1":"con x: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, sea cual sea el número",
  "thk.q2":"Pirámide de números: la fila de abajo es {a}, {b}, {c}. Cada bloque es la suma de los dos de debajo. ¿Qué hay arriba?","thk.s2":"arriba = a + 2b + c, porque el número del medio se usa dos veces",
  "q3":"Sin sumar: ¿{a} + {b} + {c} es par o impar?","s3a":"cuenta los impares: {o}","s3o":"una cantidad impar de impares da suma impar","s3e":"una cantidad par de impares da suma par",
  "q4":"Acertijo de cifras: las dos casillas tienen la misma cifra. {a}□ + □{b} = {s}. Halla la cifra.","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} pasos","c.pal":"palíndromo ✓","c.none":"aún no hay palíndromo","c.kap":"constante de Kaprekar","c.rep":"todas las cifras iguales",
  "c.root":"raíz digital","c.top":"máximo {m}","c.now":"ahora {v}","c.sum":"cada línea suma {S}","c.lap":"{q} vueltas, resto {r}","c.day":"día: {d}","c.always":"siempre {k}, para toda x",
  "sw.m0a":"El cuentakilómetros de un coche marca {n}. Invierte las cifras y suma, una y otra vez, hasta que el número se lea igual en los dos sentidos.",
  "sw.m0g":"Empieza con {n}. Invierte las cifras y suma, hasta que se lea igual en los dos sentidos.",
  "sw.m0idea":"Un <b>palíndromo</b> se lee igual hacia delante y hacia atrás, como 121 o 4884.",
  "sw.m0same":"{n} ya se lee igual en los dos sentidos: no hace falta ningún paso.",
  "sw.m0ok1":"Palíndromo <b>{res}</b> después de {s} paso.",
  "sw.m0okN":"Palíndromo <b>{res}</b> después de {s} pasos.",
  "sw.m0no":"Ningún palíndromo después de {s} pasos. De algunos números, como el 196, nunca se ha visto que lleguen a uno.",
  "sw.m0try":"Pruébalo: empieza en 89. Tarda 24 pasos.",
  "sw.m1a":"La matrícula de un autobús dice {n}. Juega al juego de Kaprekar con sus 4 cifras.",
  "sw.m1g":"Juega al juego de Kaprekar con {d} (4 cifras).",
  "sw.m1rule":"El juego: ordena las cifras <b>de mayor a menor</b>, luego <b>de menor a mayor</b>, y resta un número del otro. Repite con el resultado.",
  "sw.m1rep":"Todas las cifras de {d} son iguales, así que mayor − menor = 0 y el juego se detiene.",
  "sw.m1repTry":"Pruébalo: cambia una cifra. Ahora va hacia 6174.",
  "sw.m1end1":"Llega a <b>6174</b> después de {s} paso y se queda ahí (7641 − 1467 = 6174). Todo número de 4 cifras con al menos dos cifras distintas hace lo mismo.",
  "sw.m1endN":"Llega a <b>6174</b> después de {s} pasos y se queda ahí (7641 − 1467 = 6174). Todo número de 4 cifras con al menos dos cifras distintas hace lo mismo.",
  "sw.m1try":"Pruébalo: usa el año actual. También termina en 6174.",
  "sw.m2a":"Un comerciante tiene {n} mangos para meter en cajas de 9. ¿Caben justos?",
  "sw.m2g":"Toma el número {n}.",
  "sw.m2idea":"La <b>suma de cifras</b> suma las cifras. Un número se divide exactamente entre 3 (o 9) cuando su suma de cifras también, porque 10, 100, 1000 son cada uno 1 más que un múltiplo de 9.",
  "sw.m2sum":"{dg} = {ds}.",
  "sw.m2sumR":"{dg} = {ds}, y otra vez hasta llegar a <b>{dr}</b>.",
  "sw.yes":"sí",
  "sw.no":"no",
  "sw.crate1":"{q} caja llena",
  "sw.crateN":"{q} cajas llenas",
  "sw.m2div":"¿Se divide entre 3?: <b>{y3}</b>. ¿Entre 9?: <b>{y9}</b>. {n} = 9 × {q9} + {r9}, así que {cr} y sobran {r9}.",
  "sw.m2try":"Pruébalo: suma 9 a n. La raíz digital no cambia.",
  "sw.m3a":"Un juego en clase: empieza en {n}. Cada estudiante dice el siguiente número según la regla.",
  "sw.m3g":"Empieza en {n}.",
  "sw.m3rule":"Regla: si el número es <b>par</b>, divídelo entre 2; si es <b>impar</b>, multiplícalo por 3 y suma 1. Nadie ha demostrado que siempre llegue a 1, pero todos los números probados hasta ahora lo hacen.",
  "sw.becomes":"(→ significa \"se convierte en\")",
  "sw.m3one":"Empieza en 1, así que 0 pasos.",
  "sw.m3reach1":"Llega a 1 después de <b>{s} paso</b>, subiendo hasta {mx}.",
  "sw.m3reachN":"Llega a 1 después de <b>{s} pasos</b>, subiendo hasta {mx}.",
  "sw.m3try":"Pruébalo: empieza en 27. Sube por encima de 9,000 antes de bajar.",
  "sw.m4a":"Un rompecabezas de 3 × 3 usa nueve números: {n}, {n1}, {n2}, … subiendo de {k} en {k}.",
  "sw.m4g":"Un cuadrado mágico de 3 × 3 con {n}, {n1}, {n2}, … (paso {k}).",
  "sw.m4idea":"En un <b>cuadrado mágico</b> cada fila, columna y diagonal suma la misma <b>suma mágica</b>.",
  "sw.m4c":"El centro es el número del medio (el 5.º): {n} + 4 × {k} = <b>{c}</b>.",
  "sw.m4s":"Suma mágica = 3 × centro = <b>{S}</b>, porque las tres filas se reparten por igual el total de los nueve números.",
  "sw.m4try":"Pruébalo: sube n en 1. Todas las líneas siguen coincidiendo; la suma crece 3.",
  "sw.m5a":"La primera fila de un estadio tiene {n} asientos, y cada fila tiene uno más. Hay {k} filas.",
  "sw.m5g":"Suma {k} números seguidos: {n} + {n1} + … + {L}.",
  "sw.m5idea":"Los números <b>consecutivos</b> van uno detrás de otro. Empareja el primero con el último: cada pareja suma lo mismo.",
  "sw.m5sum":"Suma = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>. Es {k} veces el valor del medio, {avg}.",
  "sw.m5ev1":"Es <b>par</b>: contiene {o} número impar, y una cantidad par de impares da una suma par.",
  "sw.m5evN":"Es <b>par</b>: contiene {o} números impares, y una cantidad par de impares da una suma par.",
  "sw.m5od1":"Es <b>impar</b>: contiene {o} número impar, y una cantidad impar de impares da una suma impar.",
  "sw.m5odN":"Es <b>impar</b>: contiene {o} números impares, y una cantidad impar de impares da una suma impar.",
  "sw.m5try":"Pruébalo: añade una fila más. La suma crece en el siguiente número.",
  "sw.m6a":"Hoy es lunes. ¿Qué día será dentro de {n} días?",
  "sw.m6g":"Divide {n} entre {k}.",
  "sw.m6idea":"El <b>resto</b> es lo que queda después de formar grupos completos. Los restos dan la vuelta como un reloj: 0, 1, …, {k1}, y luego otra vez 0.",
  "sw.grp1":"{q} grupo completo",
  "sw.grpN":"{q} grupos completos",
  "sw.wk1":"{q} semana completa",
  "sw.wkN":"{q} semanas completas",
  "sw.dy1":"{r} día más",
  "sw.dyN":"{r} días más",
  "sw.m6res":"{n} = {k} × {q} + {r}: {grp} de {k} y <b>sobran {r}</b>.",
  "sw.m6week":"Con {wk} vuelves al lunes; con {dy} llegas al <b>{day}</b>.",
  "sw.m6try":"Pruébalo: suma exactamente k a n. El resto no cambia.",
  "sw.m7a":"Un truco de magia: piensa un número (aquí {n}). Duplícalo, suma {k2}, divídelo entre 2 y luego resta tu número.",
  "sw.m7g":"Piensa {n}: duplica, suma {k2}, divide entre 2, resta {n}.",
  "sw.m7why":"Por qué funciona siempre: llama x al número secreto (una letra para \"cualquier número\"). x → 2x → 2x + {k2} → x + {k} → {k}. La x <b>se anula</b>.",
  "sw.m7always":"Así que el resultado es siempre <b>{k}</b>, pienses el número que pienses.",
  "sw.m7try":"Pruébalo: cambia n. El resultado sigue igual.",
  "sw.m8a":"Una cuadrícula de 4 × 6 con números de 2 cifras. Una <b>supercasilla</b> es mayor que todas sus vecinas (izquierda, derecha, arriba, abajo).",
  "sw.m8b":"Compara cada casilla con las que tocan sus lados.",
  "sw.m8c":"Esta cuadrícula tiene <b>{cnt}</b> supercasillas: {list}. El número mayor, {mx}, siempre es una.",
  "sw.m8d":"Dos supercasillas nunca pueden tocarse: una tendría que ser mayor que la otra.",
  "sw.m8try":"Pruébalo: cambia n para tener una cuadrícula nueva y vuelve a contar."
 },
 hi:{
  "m8":"सुपरसेल",
  "v.sup":"सुपरसेल",
  "c.sup":"मिले सुपरसेल: {c}",
  "sup.t1":"इस 4 × 6 जाली में {c} सुपरसेल हैं: {list}। सुपरसेल वह खाना है जो अपने हर पड़ोसी (बाएँ, दाएँ, ऊपर, नीचे) से बड़ा हो।",
  "sup.t2":"सबसे बड़ी संख्या {mx} हमेशा सुपरसेल होती है। दो सुपरसेल कभी साथ-साथ नहीं हो सकते। क्यों?",
  "sup.t3":"पूछिए: 4 × 6 जाली में अधिक से अधिक कितने सुपरसेल हो सकते हैं? (12, शतरंज के खानों की तरह।) क्या एक भी न हो, ऐसा हो सकता है?",
  "sup.t4":"असल जीवन: ऊँचाई के नक्शे में पहाड़ी की चोटी एक सुपरसेल है, आसपास की सारी ज़मीन से ऊँची।",
  "sup.q1":"बोर्ड पर जाली की पंक्तियाँ हैं: {g}। कौन-सी संख्याएँ सुपरसेल हैं?",
  "sup.a1":"{c} सुपरसेल: {list}",
  "name":"संख्याओं का खेल: संख्याओं में छिपे पैटर्न",
  "fsub":"पैलिंड्रोम, कापरेकर का 6174, अंकों का योग, कोलात्ज़, जादुई वर्ग, क्रमागत योग, शेषफल, संख्या की तरकीबें",
  "idea":"एक तय नियम से संख्या के साथ खेलिए: चौंकाने वाले पैटर्न दिखते हैं, और बीजगणित बताता है कि वे हमेशा क्यों चलते हैं।",
  "p.n":"संख्या n","p.k":"दूसरी संख्या k (अंतर, गिनती या भाजक)","p.m":"संख्या खेल",
  "ex.odo":"🚗 ओडोमीटर में पैलिंड्रोम","ex.plate":"🚌 नंबर प्लेट → 6174","ex.crates":"🥭 आम की पेटियाँ (अंकों का योग)","ex.game":"🏫 कक्षा में कोलात्ज़ खेल",
  "ex.puzzle":"🧩 जादुई वर्ग पहेली","ex.stadium":"🏟️ स्टेडियम की पंक्तियाँ (क्रमागत योग)","ex.calendar":"📅 कैलेंडर और शेषफल","ex.trick":"🎩 संख्या सोचो वाली तरकीब",
  "m0":"उलटो और जोड़ो","m1":"कापरेकर की विधि","m2":"अंकों का योग","m3":"कोलात्ज़: आधा या 3n + 1","m4":"जादुई वर्ग","m5":"क्रमागत संख्याएँ","m6":"शेषफल घड़ी","m7":"एक संख्या सोचो",
  "v.mode":"खेल","v.res":"परिणाम","v.steps":"चरण","v.ds":"अंकों का योग","v.dr":"अंकीय मूल","v.q":"भागफल","v.r":"शेषफल","v.S":"योग","v.max":"सबसे बड़ी संख्या","v.c":"केंद्र","v.par":"सम या विषम",
  "yes":"हाँ","no":"नहीं","odd":"विषम","even":"सम",
  "d0":"सोमवार","d1":"मंगलवार","d2":"बुधवार","d3":"गुरुवार","d4":"शुक्रवार","d5":"शनिवार","d6":"रविवार",
  "pal.t1":"{n}, उलटकर जोड़ने के {s} चरणों के बाद पैलिंड्रोम {p} बन जाती है।",
  "pal.t1x":"{n} से {s} चरणों में भी पैलिंड्रोम नहीं बना। 196 प्रसिद्ध है: उसके लिए आज तक कोई नहीं मिला।",
  "pal.t2":"पैलिंड्रोम आगे से और पीछे से एक जैसा पढ़ा जाता है: 7, 44, 484, 12321।",
  "pal.t3":"पूछिए: कौन सी 2-अंकीय संख्याएँ एक ही चरण में पैलिंड्रोम देती हैं? (जिनके दोनों अंकों का योग 10 से कम हो।)",
  "pal.t4":"वास्तविक जीवन: कार का ओडोमीटर या टिकट संख्या देखिए। तारीखें भी पैलिंड्रोम होती हैं: 12-02-2021।",
  "kap.t1":"{n}: अंकों को सबसे बड़े − सबसे छोटे क्रम में बार-बार घटाइए; {s} चरणों में 6174 आता है।",
  "kap.t1x":"{d} के चारों अंक एक जैसे हैं, इसलिए बड़ा − छोटा = 0 और खेल रुक जाता है।",
  "kap.t2":"कम से कम दो अलग अंकों वाली हर 4-अंकीय संख्या अधिकतम 7 चरणों में 6174 पर पहुँचती है। द. रा. कापरेकर ने 1949 में यह खोजा।",
  "kap.t3":"पूछिए: 6174 से क्या मिलता है? (7641 − 1467 = 6174: वहीं अटक जाती है।)",
  "kap.t4":"बस की नंबर प्लेट, घर के नंबर या वर्ष से आज़माइए।",
  "dig.t1":"{n} के अंकों का योग = {ds}; फिर से अंक जोड़ते रहें तो अंकीय मूल {dr} मिलता है।",
  "dig.t2":"क्यों: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, इसलिए 9 (और 3) से भाग देने पर {n} वही शेषफल छोड़ती है जो उसके अंकों का योग।",
  "dig.t3":"पूछिए: क्या {n}, 3 से विभाज्य है? ({d3}) 9 से? ({d9})",
  "dig.t4":"मंडी में: {n} आम 9-9 की पेटियों में {q} पेटियाँ भरते हैं और {r} बचते हैं; अंकों का योग यह शेषफल पहले ही बता देता है।",
  "col.t1":"{n} से 1 तक पहुँचने में {s} चरण लगते हैं, रास्ते में संख्या {mx} तक चढ़ती है।",
  "col.t2":"नियम: सम हो तो आधा करो; विषम हो तो 3 से गुणा करके 1 जोड़ो। हर आज़माई गई संख्या 1 पर पहुँची, पर किसी ने सिद्ध नहीं किया कि हमेशा पहुँचेगी (कोलात्ज़ अनुमान)।",
  "col.t3":"पूछिए: 10 से छोटी कौन सी शुरुआत सबसे ज़्यादा चरण लेती है? (9 को 19 चरण लगते हैं।)",
  "col.t4":"कक्षा का खेल: हर विद्यार्थी अगली संख्या बोलता है; शृंखला हमेशा 4 → 2 → 1 पर ख़त्म होती है।",
  "mag.t1":"हर पंक्ति, स्तंभ और विकर्ण का योग {S} है; केंद्र {c} है।",
  "mag.t2":"जादुई योग = 3 × केंद्र, क्योंकि नौ संख्याओं का योग 9 × केंद्र है और तीनों पंक्तियाँ इसे बराबर बाँटती हैं।",
  "mag.t3":"पूछिए: हर संख्या में 1 जोड़ दें तो क्या वर्ग जादुई रहेगा? (हाँ, योग {S1} हो जाएगा।)",
  "mag.t4":"इतिहास: चीन का लो शू वर्ग और खजुराहो (भारत) में खुदा 4 × 4 चौंतीसा यंत्र 1000 वर्ष से भी पुराने हैं।",
  "con.t1":"{n} + … + {L} ({k} संख्याएँ) = {S}, यानी {k} × बीच का मान {avg}।",
  "con.t2":"योग {pe} है: इन {k} संख्याओं में {o} विषम हैं; विषम संख्याओं की सम गिनती से योग सम होता है। अक्षरों से: 2a + 2b = 2(a + b) हमेशा सम है।",
  "con.t3":"पूछिए: क्या 16 को क्रमागत संख्याओं के योग के रूप में लिख सकते हैं? (नहीं: 2 की घातें कभी नहीं लिखी जा सकतीं।)",
  "con.t4":"स्टेडियम: पहली पंक्ति में {n} सीटें हैं और हर पंक्ति में एक ज़्यादा, तो {k} पंक्तियों में {S} सीटें हैं।",
  "clk.t1":"{n} = {k} × {q} + {r}: भागफल {q}, शेषफल {r}।",
  "clk.t2":"शेषफल {k} के चक्र में घूमते हैं: 0, 1, …, {k1}, फिर से 0, घड़ी के घंटों की तरह।",
  "clk.t3":"पूछिए: {k} खानों की घड़ी पर 0 से चलकर {n} कदम बढ़ें तो सुई कहाँ रुकेगी? ({r})",
  "clk.t3d":"पूछिए: आज सोमवार है, तो {n} दिन बाद कौन सा दिन होगा? ({day})",
  "clk.t4":"कैलेंडर शेषफल पर चलते हैं: हर वर्ष तारीख एक वार आगे खिसकती है, 29 फ़रवरी के बाद दो।",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}।",
  "thk.t2":"अक्षर से: x → 2x → 2x + {k2} → x + {k} → {k}। x कट जाता है, इसलिए हर शुरुआती संख्या का उत्तर {k} है।",
  "thk.t3":"पूछिए: '{k2} जोड़ो' की जगह '10 जोड़ो' करें तो उत्तर क्या होगा? (5)",
  "thk.t4":"संख्याओं की तरकीबें छिपा हुआ बीजगणित हैं: गुप्त संख्या को x लिखने से पता चलता है कि वे हमेशा क्यों चलती हैं।",
  "pal.q1":"बोर्ड पर: {n} से शुरू करके अंकों को उलटिए और जोड़िए, जब तक पैलिंड्रोम न मिले।","pal.s1":"{p} दोनों ओर से एक जैसा पढ़ा जाता है",
  "pal.a1":"{s} चरणों में {p}","pal.a1x":"{s} चरणों में कोई पैलिंड्रोम नहीं",
  "pal.q2":"{x} को एक बार उलटकर जोड़िए। क्या उत्तर पैलिंड्रोम है?","pal.s2":"{y} दोनों ओर से एक जैसा पढ़ा जाता है: हाँ",
  "kap.q1":"बोर्ड पर: {n} पर कापरेकर की विधि लगाइए (4 अंकों का सबसे बड़ा − सबसे छोटा क्रम) जब तक संख्या बदलना बंद न करे।","kap.a1":"{s} चरणों में 6174",
  "kap.q2":"{x} के लिए कापरेकर का एक चरण कीजिए।","kap.s2":"सबसे बड़ा क्रम {b}, सबसे छोटा {s}",
  "dig.q1":"बोर्ड पर: {n} के अंकों का योग और अंकीय मूल ज्ञात कीजिए। क्या यह 3 से विभाज्य है? 9 से?","dig.s1":"अंकीय मूल = {dr}",
  "dig.a1":"अंकों का योग {ds}, अंकीय मूल {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"{x} से दिखाइए कि अंकों के योग वाली जाँच क्यों चलती है: 9 से भाग देने पर शेषफल क्या है?","dig.s2":"a × 99 और b × 9, 9 के गुणज हैं, इसलिए शेषफल {s} से आता है","dig.a2":"शेषफल {r}",
  "col.q1":"बोर्ड पर: {n} से शुरू कीजिए; सम को आधा, विषम पर 3n + 1। 1 तक कितने चरण, और सबसे बड़ी संख्या क्या है?","col.s1":"सम → ÷ 2;  विषम → × 3 + 1",
  "col.a1":"{s} चरण, सबसे बड़ी {mx}","col.q2":"{x} से 1 तक कोलात्ज़ शृंखला लिखिए।",
  "mag.q1":"बोर्ड पर: 3 × 3 जादुई वर्ग में {n}, {n} + {k}, {n} + 2 × {k}, … (नौ संख्याएँ) हैं। केंद्र और जादुई योग क्या है?",
  "mag.s1":"केंद्र बीच की (5वीं) संख्या है: {n} + 4 × {k} = {c}","mag.a1":"केंद्र {c}, जादुई योग {S}",
  "mag.q2":"खानों की एक पंक्ति में {row} हैं। सुपरसेल वह खाना है जो अपने पड़ोसियों से बड़ा हो। कौन से सुपरसेल हैं?","mag.s2":"हर खाने की तुलना उसके बगल वाले खानों से कीजिए",
  "con.q1":"बोर्ड पर: {n} से शुरू होने वाली {k} क्रमागत संख्याओं को जोड़िए।","con.s1":"पहली और आख़िरी की जोड़ी बनाइए: {n} + {L}, हर जोड़ी में यही",
  "con.q2":"{x} को दो क्रमागत संख्याओं के योग के रूप में लिखिए।","con.s2":"{x} विषम है, इसलिए {x} = a + (a + 1)",
  "clk.q1":"बोर्ड पर: {n} को {k} से भाग दीजिए। भागफल और शेषफल क्या हैं?","clk.s1":"{q} पूरे चक्कर, फिर {r} कदम और",
  "clk.a1":"भागफल {q}, शेषफल {r}","clk.q1d":"बोर्ड पर: आज सोमवार है। {n} दिन बाद सप्ताह का कौन सा दिन होगा? (सप्ताह में {k} दिन)",
  "clk.a1d":"{q} सप्ताह और {r} दिन: {d}",
  "clk.q2":"खेल: दो खिलाड़ी 1 से गिनती करते हैं, बारी-बारी 1, 2 या 3 संख्याएँ बोलते हैं। जो {T} बोले वह जीतता है। पहला खिलाड़ी कितनी संख्याएँ बोले?",
  "clk.s2a":"{a}, {b} और {T} बोलने का लक्ष्य रखिए: हर दौर में 4 का अंतर छोड़िए","clk.a2":"पहले {s} बोलिए, फिर हर दौर का योग 4 बनाइए",
  "thk.q1":"बोर्ड पर: {n} सोचिए। उसका दोगुना कीजिए, {k2} जोड़िए, आधा कीजिए, फिर सोची हुई संख्या घटाइए। क्या बचता है, और क्यों?",
  "thk.s1":"x से: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, संख्या कोई भी हो",
  "thk.q2":"संख्या पिरामिड: नीचे की पंक्ति {a}, {b}, {c} है। हर खाना अपने नीचे के दो खानों का योग है। सबसे ऊपर क्या है?","thk.s2":"ऊपर = a + 2b + c, क्योंकि बीच की संख्या दो बार जुड़ती है",
  "q3":"बिना जोड़े बताइए: {a} + {b} + {c} सम है या विषम?","s3a":"विषम संख्याएँ गिनिए: {o}","s3o":"विषम संख्याओं की विषम गिनती से योग विषम होता है","s3e":"विषम संख्याओं की सम गिनती से योग सम होता है",
  "q4":"अंक पहेली: दोनों खानों में एक ही अंक है। {a}□ + □{b} = {s}। अंक ज्ञात कीजिए।","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} चरण","c.pal":"पैलिंड्रोम ✓","c.none":"अभी पैलिंड्रोम नहीं","c.kap":"कापरेकर स्थिरांक","c.rep":"सभी अंक एक जैसे",
  "c.root":"अंकीय मूल","c.top":"सबसे ऊँचा {m}","c.now":"अभी {v}","c.sum":"हर रेखा का योग {S}","c.lap":"{q} पूरे चक्कर, शेषफल {r}","c.day":"दिन: {d}","c.always":"हमेशा {k}, कोई भी x",
  "sw.m0a":"एक कार का दूरी मीटर (ओडोमीटर) {n} दिखाता है। अंकों को उलटिए और जोड़िए, बार-बार, जब तक संख्या दोनों ओर से एक जैसी न पढ़ी जाए।",
  "sw.m0g":"{n} से शुरू कीजिए। अंकों को उलटिए और जोड़िए, जब तक संख्या दोनों ओर से एक जैसी न पढ़ी जाए।",
  "sw.m0idea":"<b>पैलिंड्रोम</b> आगे से और पीछे से एक जैसा पढ़ा जाता है, जैसे 121 या 4884।",
  "sw.m0same":"{n} पहले से ही दोनों ओर से एक जैसी पढ़ी जाती है: कोई कदम नहीं चाहिए।",
  "sw.m0ok1":"{s} कदम बाद पैलिंड्रोम <b>{res}</b>।",
  "sw.m0okN":"{s} कदम बाद पैलिंड्रोम <b>{res}</b>।",
  "sw.m0no":"{s} कदम बाद भी कोई पैलिंड्रोम नहीं। 196 जैसी कुछ संख्याएँ कभी पैलिंड्रोम तक पहुँचती नहीं देखी गईं।",
  "sw.m0try":"करके देखिए: 89 से शुरू कीजिए। इसमें 24 कदम लगते हैं।",
  "sw.m1a":"एक बस की नंबर प्लेट पर {n} लिखा है। उसके 4 अंकों से कापरेकर का खेल खेलिए।",
  "sw.m1g":"{d} (4 अंक) से कापरेकर का खेल खेलिए।",
  "sw.m1rule":"खेल: अंकों को <b>सबसे बड़ा पहले</b> लगाइए, फिर <b>सबसे छोटा पहले</b>, और एक में से दूसरा घटाइए। उत्तर के साथ फिर यही कीजिए।",
  "sw.m1rep":"{d} के सारे अंक एक जैसे हैं, इसलिए सबसे बड़ा − सबसे छोटा = 0 और खेल रुक जाता है।",
  "sw.m1repTry":"करके देखिए: एक अंक बदलिए। अब यह 6174 की ओर जाता है।",
  "sw.m1end1":"यह {s} कदम बाद <b>6174</b> पर पहुँचता है और वहीं रुकता है (7641 − 1467 = 6174)। कम से कम दो अलग अंकों वाली हर 4 अंकों की संख्या ऐसा करती है।",
  "sw.m1endN":"यह {s} कदम बाद <b>6174</b> पर पहुँचता है और वहीं रुकता है (7641 − 1467 = 6174)। कम से कम दो अलग अंकों वाली हर 4 अंकों की संख्या ऐसा करती है।",
  "sw.m1try":"करके देखिए: इस साल की संख्या लीजिए। यह भी 6174 पर खत्म होती है।",
  "sw.m2a":"एक व्यापारी के पास {n} आम हैं, जिन्हें 9-9 की पेटियों में भरना है। क्या वे ठीक-ठीक भर जाएँगे?",
  "sw.m2g":"संख्या {n} लीजिए।",
  "sw.m2idea":"<b>अंकों का योग</b> सारे अंक जोड़ता है। कोई संख्या 3 (या 9) से तभी पूरी बँटती है जब उसके अंकों का योग बँटे, क्योंकि 10, 100, 1000 में से हर एक 9 के किसी गुणज से 1 ज़्यादा है।",
  "sw.m2sum":"{dg} = {ds}।",
  "sw.m2sumR":"{dg} = {ds}, और फिर से जोड़ने पर <b>{dr}</b>।",
  "sw.yes":"हाँ",
  "sw.no":"नहीं",
  "sw.crate1":"{q} भरी पेटी",
  "sw.crateN":"{q} भरी पेटियाँ",
  "sw.m2div":"3 से बँटती है: <b>{y3}</b>। 9 से: <b>{y9}</b>। {n} = 9 × {q9} + {r9}, इसलिए {cr} और {r9} बचे।",
  "sw.m2try":"करके देखिए: n में 9 जोड़िए। अंकीय मूल वही रहता है।",
  "sw.m3a":"कक्षा का एक खेल: {n} से शुरू कीजिए। हर विद्यार्थी नियम से अगली संख्या बोलता है।",
  "sw.m3g":"{n} से शुरू कीजिए।",
  "sw.m3rule":"नियम: संख्या <b>सम</b> हो तो आधी कीजिए; <b>विषम</b> हो तो 3 से गुणा करके 1 जोड़िए। किसी ने सिद्ध नहीं किया कि यह हमेशा 1 पर पहुँचती है, पर अब तक आज़माई हर संख्या पहुँची है।",
  "sw.becomes":"(→ का मतलब \"बन जाता है\")",
  "sw.m3one":"यह 1 से ही शुरू होती है, इसलिए 0 कदम।",
  "sw.m3reach1":"यह <b>{s} कदम</b> बाद 1 पर पहुँचती है, और {mx} तक ऊपर चढ़ती है।",
  "sw.m3reachN":"यह <b>{s} कदम</b> बाद 1 पर पहुँचती है, और {mx} तक ऊपर चढ़ती है।",
  "sw.m3try":"करके देखिए: 27 से शुरू कीजिए। नीचे आने से पहले यह 9,000 से ऊपर चढ़ती है।",
  "sw.m4a":"3 × 3 की एक पहेली में नौ संख्याएँ हैं: {n}, {n1}, {n2}, … हर बार {k} बढ़ती हुई।",
  "sw.m4g":"{n}, {n1}, {n2}, … (कदम {k}) से 3 × 3 का जादुई वर्ग।",
  "sw.m4idea":"<b>जादुई वर्ग</b> में हर पंक्ति, स्तंभ और विकर्ण का योग एक ही <b>जादुई योग</b> होता है।",
  "sw.m4c":"बीच का खाना बीच वाली (5वीं) संख्या है: {n} + 4 × {k} = <b>{c}</b>।",
  "sw.m4s":"जादुई योग = 3 × बीच वाली संख्या = <b>{S}</b>, क्योंकि तीनों पंक्तियाँ सभी नौ संख्याओं का कुल बराबर बाँटती हैं।",
  "sw.m4try":"करके देखिए: n को 1 बढ़ाइए। हर रेखा फिर भी मिलती है; योग 3 बढ़ता है।",
  "sw.m5a":"एक स्टेडियम की पहली पंक्ति में {n} सीटें हैं, और हर पंक्ति में एक ज़्यादा। कुल {k} पंक्तियाँ हैं।",
  "sw.m5g":"लगातार {k} संख्याएँ जोड़िए: {n} + {n1} + … + {L}।",
  "sw.m5idea":"<b>क्रमागत</b> संख्याएँ एक के बाद एक आती हैं। पहली और आख़िरी की जोड़ी बनाइए: हर जोड़ी का योग एक जैसा होता है।",
  "sw.m5sum":"योग = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>। यह बीच वाले मान {avg} का {k} गुना है।",
  "sw.m5ev1":"यह <b>सम</b> है: इसमें {o} विषम संख्या है, और विषम संख्याओं की सम गिनती से योग सम होता है।",
  "sw.m5evN":"यह <b>सम</b> है: इसमें {o} विषम संख्याएँ हैं, और विषम संख्याओं की सम गिनती से योग सम होता है।",
  "sw.m5od1":"यह <b>विषम</b> है: इसमें {o} विषम संख्या है, और विषम संख्याओं की विषम गिनती से योग विषम होता है।",
  "sw.m5odN":"यह <b>विषम</b> है: इसमें {o} विषम संख्याएँ हैं, और विषम संख्याओं की विषम गिनती से योग विषम होता है।",
  "sw.m5try":"करके देखिए: एक पंक्ति और जोड़िए। योग अगली संख्या जितना बढ़ता है।",
  "sw.m6a":"आज सोमवार है। {n} दिन बाद कौन-सा दिन होगा?",
  "sw.m6g":"{n} को {k} से भाग दीजिए।",
  "sw.m6idea":"<b>शेषफल</b> वह है जो पूरे समूह बनाने के बाद बचता है। शेषफल घड़ी की तरह घूमते हैं: 0, 1, …, {k1}, फिर से 0।",
  "sw.grp1":"{q} पूरा समूह",
  "sw.grpN":"{q} पूरे समूह",
  "sw.wk1":"{q} पूरा हफ़्ता",
  "sw.wkN":"{q} पूरे हफ़्ते",
  "sw.dy1":"{r} और दिन",
  "sw.dyN":"{r} और दिन",
  "sw.m6res":"{n} = {k} × {q} + {r}: {k} वाले {grp} और <b>{r} बचे</b>।",
  "sw.m6week":"{wk} आपको वापस सोमवार पर लाते हैं; {dy} से आप <b>{day}</b> पर पहुँचते हैं।",
  "sw.m6try":"करके देखिए: n में ठीक k जोड़िए। शेषफल नहीं बदलता।",
  "sw.m7a":"एक जादू की तरकीब: कोई संख्या सोचिए (यहाँ {n})। उसे दोगुना कीजिए, {k2} जोड़िए, आधा कीजिए, फिर अपनी संख्या घटाइए।",
  "sw.m7g":"{n} सोचिए: दोगुना कीजिए, {k2} जोड़िए, आधा कीजिए, {n} घटाइए।",
  "sw.m7why":"यह हमेशा क्यों चलता है: गुप्त संख्या को x कहिए (\"कोई भी संख्या\" के लिए एक अक्षर)। x → 2x → 2x + {k2} → x + {k} → {k}। x <b>कट जाता है</b>।",
  "sw.m7always":"तो उत्तर हमेशा <b>{k}</b> है, आप कोई भी संख्या सोचें।",
  "sw.m7try":"करके देखिए: n बदलिए। उत्तर वही रहता है।",
  "sw.m8a":"2 अंकों वाली संख्याओं का 4 × 6 का ग्रिड। <b>सुपरसेल</b> अपने हर पड़ोसी (बाएँ, दाएँ, ऊपर, नीचे) से बड़ा होता है।",
  "sw.m8b":"हर खाने की तुलना उसकी भुजाओं से सटे खानों से कीजिए।",
  "sw.m8c":"इस ग्रिड में <b>{cnt}</b> सुपरसेल हैं: {list}। सबसे बड़ी संख्या {mx} हमेशा एक सुपरसेल होती है।",
  "sw.m8d":"दो सुपरसेल कभी आपस में सट नहीं सकते: तब एक को दूसरे से बड़ा होना पड़ेगा।",
  "sw.m8try":"करके देखिए: नया ग्रिड पाने के लिए n बदलिए और फिर से गिनिए।"
 },
 te:{
  "m8":"సూపర్ గడులు",
  "v.sup":"సూపర్ గడులు",
  "c.sup":"దొరికిన సూపర్ గడులు: {c}",
  "sup.t1":"ఈ 4 × 6 పట్టికలో {c} సూపర్ గడులు ఉన్నాయి: {list}. సూపర్ గడి తన ప్రతి పొరుగు గడి (ఎడమ, కుడి, పైన, కింద) కంటే పెద్దది.",
  "sup.t2":"అతి పెద్ద సంఖ్య {mx} ఎప్పుడూ సూపర్ గడే. రెండు సూపర్ గడులు ఎప్పుడూ పక్కపక్కనే ఉండవు. ఎందుకు?",
  "sup.t3":"అడగండి: 4 × 6 పట్టికలో గరిష్ఠంగా ఎన్ని సూపర్ గడులు ఉండవచ్చు? (12, చదరంగం బల్ల లాగా.) ఒక్కటీ లేకుండా ఉండవచ్చా?",
  "sup.t4":"నిజ జీవితం: ఎత్తుల పటంలో కొండ శిఖరం ఒక సూపర్ గడి, చుట్టూ ఉన్న నేల కంటే ఎత్తు.",
  "sup.q1":"బోర్డుపై పట్టిక వరుసలు: {g}. ఏ సంఖ్యలు సూపర్ గడులు?",
  "sup.a1":"{c} సూపర్ గడులు: {list}",
  "name":"సంఖ్యలతో ఆట: సంఖ్యల్లో దాగిన అమరికలు",
  "fsub":"పాలిండ్రోమ్‌లు, కాప్రేకర్ 6174, అంకెల మొత్తం, కొలాట్జ్, మాయా చదరాలు, వరుస సంఖ్యల మొత్తం, శేషాలు, సంఖ్యా ట్రిక్కులు",
  "idea":"ఒక స్థిర నియమంతో సంఖ్యతో ఆడండి: ఆశ్చర్యకరమైన అమరికలు కనిపిస్తాయి, అవి ఎప్పుడూ ఎందుకు పనిచేస్తాయో బీజగణితం చెబుతుంది.",
  "p.n":"సంఖ్య n","p.k":"రెండో సంఖ్య k (అంతరం, లెక్క లేదా భాజకం)","p.m":"సంఖ్యా ఆట",
  "ex.odo":"🚗 ఓడోమీటర్‌లో పాలిండ్రోమ్‌లు","ex.plate":"🚌 నంబర్ ప్లేట్ → 6174","ex.crates":"🥭 మామిడి పెట్టెలు (అంకెల మొత్తం)","ex.game":"🏫 తరగతిలో కొలాట్జ్ ఆట",
  "ex.puzzle":"🧩 మాయా చదరం పజిల్","ex.stadium":"🏟️ స్టేడియం వరుసలు (వరుస మొత్తాలు)","ex.calendar":"📅 క్యాలెండర్ శేషాలు","ex.trick":"🎩 సంఖ్యను ఊహించు ట్రిక్",
  "m0":"తిప్పి కూడు","m1":"కాప్రేకర్ పద్ధతి","m2":"అంకెల మొత్తం","m3":"కొలాట్జ్: సగం లేదా 3n + 1","m4":"మాయా చదరం","m5":"వరుస సంఖ్యలు","m6":"శేషం గడియారం","m7":"ఒక సంఖ్యను ఊహించు",
  "v.mode":"ఆట","v.res":"ఫలితం","v.steps":"సోపానాలు","v.ds":"అంకెల మొత్తం","v.dr":"అంకీయ మూలం","v.q":"భాగఫలం","v.r":"శేషం","v.S":"మొత్తం","v.max":"అతిపెద్ద సంఖ్య","v.c":"మధ్య గడి","v.par":"సరి లేదా బేసి",
  "yes":"అవును","no":"కాదు","odd":"బేసి","even":"సరి",
  "d0":"సోమవారం","d1":"మంగళవారం","d2":"బుధవారం","d3":"గురువారం","d4":"శుక్రవారం","d5":"శనివారం","d6":"ఆదివారం",
  "pal.t1":"{n}, తిప్పి కూడే {s} సోపానాల తర్వాత పాలిండ్రోమ్ {p} అవుతుంది.",
  "pal.t1x":"{n} నుంచి {s} సోపానాలలో పాలిండ్రోమ్ రాలేదు. 196 ప్రసిద్ధం: దానికి ఇప్పటివరకు ఎవరూ కనుగొనలేదు.",
  "pal.t2":"పాలిండ్రోమ్ ముందు నుంచి, వెనుక నుంచి ఒకేలా చదువుతాం: 7, 44, 484, 12321.",
  "pal.t3":"అడగండి: ఏ 2-అంకెల సంఖ్యలు ఒకే సోపానంలో పాలిండ్రోమ్ ఇస్తాయి? (రెండు అంకెల మొత్తం 10 కంటే తక్కువ ఉన్నవి.)",
  "pal.t4":"నిజ జీవితంలో: కారు ఓడోమీటర్ లేదా టికెట్ నంబర్ చూడండి. తేదీలు కూడా: 12-02-2021.",
  "kap.t1":"{n}: అంకెలను పెద్ద − చిన్న క్రమంలో మళ్లీ మళ్లీ తీసివేయండి; {s} సోపానాలలో 6174 వస్తుంది.",
  "kap.t1x":"{d} లోని నాలుగు అంకెలూ ఒకటే, కాబట్టి పెద్ద − చిన్న = 0, ఆట ఆగిపోతుంది.",
  "kap.t2":"కనీసం రెండు వేర్వేరు అంకెలు ఉన్న ప్రతి 4-అంకెల సంఖ్య గరిష్ఠంగా 7 సోపానాలలో 6174 చేరుతుంది. ద. రా. కాప్రేకర్ 1949లో దీన్ని కనుగొన్నారు.",
  "kap.t3":"అడగండి: 6174 నుంచి ఏమి వస్తుంది? (7641 − 1467 = 6174: అక్కడే ఆగిపోతుంది.)",
  "kap.t4":"బస్సు నంబర్ ప్లేట్, ఇంటి నంబర్ లేదా సంవత్సరంతో ప్రయత్నించండి.",
  "dig.t1":"{n} అంకెల మొత్తం = {ds}; మళ్లీ అంకెలు కూడుతూ వెళ్తే అంకీయ మూలం {dr} వస్తుంది.",
  "dig.t2":"ఎందుకు: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, కాబట్టి 9 (మరియు 3)తో భాగిస్తే {n} దాని అంకెల మొత్తం ఇచ్చే శేషాన్నే ఇస్తుంది.",
  "dig.t3":"అడగండి: {n}ని 3 భాగిస్తుందా? ({d3}) 9? ({d9})",
  "dig.t4":"మార్కెట్‌లో: {n} మామిడిపండ్లు 9 చొప్పున పెట్టెల్లో {q} పెట్టెలు నింపి {r} మిగులుతాయి; అంకెల మొత్తం ఆ శేషాన్ని ముందే చెబుతుంది.",
  "col.t1":"{n} నుంచి 1 చేరడానికి {s} సోపానాలు, దారిలో {mx} వరకు పెరుగుతుంది.",
  "col.t2":"నియమం: సరి అయితే సగం; బేసి అయితే 3తో గుణించి 1 కూడు. ప్రయత్నించిన ప్రతి సంఖ్య 1 చేరింది, కానీ ఎప్పుడూ చేరుతుందని ఎవరూ నిరూపించలేదు (కొలాట్జ్ ఊహ).",
  "col.t3":"అడగండి: 10 లోపు ఏ ప్రారంభానికి ఎక్కువ సోపానాలు? (9కి 19 సోపానాలు.)",
  "col.t4":"తరగతి ఆట: ప్రతి విద్యార్థి తర్వాతి సంఖ్య చెబుతారు; గొలుసు ఎప్పుడూ 4 → 2 → 1తో ముగుస్తుంది.",
  "mag.t1":"ప్రతి అడ్డు వరుస, నిలువు వరుస, కర్ణం మొత్తం {S}; మధ్య గడి {c}.",
  "mag.t2":"మాయా మొత్తం = 3 × మధ్య గడి, ఎందుకంటే తొమ్మిది సంఖ్యల మొత్తం 9 × మధ్య గడి, మూడు వరుసలు దాన్ని సమానంగా పంచుకుంటాయి.",
  "mag.t3":"అడగండి: ప్రతి సంఖ్యకు 1 కలిపితే ఇంకా మాయా చదరమేనా? (అవును, మొత్తం {S1} అవుతుంది.)",
  "mag.t4":"చరిత్ర: చైనాలోని లో షు చదరం, భారతదేశంలో ఖజురాహోలో చెక్కిన 4 × 4 చౌంతీసా యంత్రం 1000 ఏళ్లకు పైబడినవి.",
  "con.t1":"{n} + … + {L} ({k} సంఖ్యలు) = {S}, అంటే {k} × మధ్య విలువ {avg}.",
  "con.t2":"మొత్తం {pe}: ఈ {k} సంఖ్యల్లో {o} బేసి; బేసి సంఖ్యలు సరి సంఖ్యలో ఉంటే మొత్తం సరి. అక్షరాలతో: 2a + 2b = 2(a + b) ఎప్పుడూ సరి.",
  "con.t3":"అడగండి: 16ని వరుస సంఖ్యల మొత్తంగా రాయగలమా? (లేదు: 2 ఘాతాలను ఎప్పుడూ రాయలేం.)",
  "con.t4":"స్టేడియం: మొదటి వరుసలో {n} సీట్లు, ప్రతి వరుసలో ఒకటి ఎక్కువ, కాబట్టి {k} వరుసల్లో {S} సీట్లు.",
  "clk.t1":"{n} = {k} × {q} + {r}: భాగఫలం {q}, శేషం {r}.",
  "clk.t2":"శేషాలు {k} చక్రంలో తిరుగుతాయి: 0, 1, …, {k1}, మళ్లీ 0, గడియారంలో గంటల్లాగా.",
  "clk.t3":"అడగండి: {k} గడుల గడియారంలో 0 నుంచి {n} అడుగులు వేస్తే ముల్లు ఎక్కడ ఆగుతుంది? ({r})",
  "clk.t3d":"అడగండి: ఈ రోజు సోమవారం అయితే {n} రోజుల తర్వాత ఏ వారం? ({day})",
  "clk.t4":"క్యాలెండర్లు శేషాలతో నడుస్తాయి: ప్రతి ఏడాది ఒక తేదీ ఒక వారం ముందుకు జరుగుతుంది, ఫిబ్రవరి 29 తర్వాత రెండు.",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}.",
  "thk.t2":"అక్షరంతో: x → 2x → 2x + {k2} → x + {k} → {k}. x రద్దవుతుంది, కాబట్టి ఏ సంఖ్యతో మొదలుపెట్టినా జవాబు {k}.",
  "thk.t3":"అడగండి: '{k2} కూడు' బదులు '10 కూడు' అంటే జవాబు ఏమిటి? (5)",
  "thk.t4":"సంఖ్యా ట్రిక్కులు మారువేషంలో ఉన్న బీజగణితం: రహస్య సంఖ్యను x అని రాస్తే అవి ఎందుకు పనిచేస్తాయో తెలుస్తుంది.",
  "pal.q1":"బోర్డుపై: {n}తో మొదలుపెట్టి అంకెలను తిప్పి కూడండి, పాలిండ్రోమ్ వచ్చే వరకు.","pal.s1":"{p} రెండు వైపుల నుంచీ ఒకేలా చదువుతాం",
  "pal.a1":"{s} సోపానాల తర్వాత {p}","pal.a1x":"{s} సోపానాలలో పాలిండ్రోమ్ లేదు",
  "pal.q2":"{x}ని ఒకసారి తిప్పి కూడండి. జవాబు పాలిండ్రోమ్ అవుతుందా?","pal.s2":"{y} రెండు వైపుల నుంచీ ఒకేలా: అవును",
  "kap.q1":"బోర్డుపై: {n}కి కాప్రేకర్ పద్ధతి (4 అంకెల పెద్ద − చిన్న క్రమం) మారడం ఆగే వరకు చేయండి.","kap.a1":"{s} సోపానాల తర్వాత 6174",
  "kap.q2":"{x}కి కాప్రేకర్ పద్ధతిలో ఒక సోపానం చేయండి.","kap.s2":"పెద్ద క్రమం {b}, చిన్న క్రమం {s}",
  "dig.q1":"బోర్డుపై: {n} అంకెల మొత్తం, అంకీయ మూలం కనుగొనండి. దాన్ని 3 భాగిస్తుందా? 9?","dig.s1":"అంకీయ మూలం = {dr}",
  "dig.a1":"అంకెల మొత్తం {ds}, అంకీయ మూలం {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"అంకెల మొత్తం పరీక్ష ఎందుకు పనిచేస్తుందో {x}తో చూపండి: 9తో భాగిస్తే శేషం ఎంత?","dig.s2":"a × 99, b × 9 లు 9 గుణిజాలు, కాబట్టి శేషం {s} నుంచే వస్తుంది","dig.a2":"శేషం {r}",
  "col.q1":"బోర్డుపై: {n} నుంచి మొదలుపెట్టండి; సరి అయితే సగం, బేసి అయితే 3n + 1. 1 చేరడానికి ఎన్ని సోపానాలు, అతిపెద్ద సంఖ్య ఏది?","col.s1":"సరి → ÷ 2;  బేసి → × 3 + 1",
  "col.a1":"{s} సోపానాలు, అతిపెద్దది {mx}","col.q2":"{x} నుంచి 1 వరకు కొలాట్జ్ గొలుసు రాయండి.",
  "mag.q1":"బోర్డుపై: 3 × 3 మాయా చదరంలో {n}, {n} + {k}, {n} + 2 × {k}, … (తొమ్మిది సంఖ్యలు) ఉన్నాయి. మధ్య గడి, మాయా మొత్తం ఎంత?",
  "mag.s1":"మధ్య గడి మధ్యలోని (5వ) సంఖ్య: {n} + 4 × {k} = {c}","mag.a1":"మధ్య గడి {c}, మాయా మొత్తం {S}",
  "mag.q2":"గడుల వరుసలో {row} ఉన్నాయి. పొరుగు గడుల కంటే పెద్దది సూపర్ గడి. ఏవి సూపర్ గడులు?","mag.s2":"ప్రతి గడిని పక్కన ఉన్న గడులతో పోల్చండి",
  "con.q1":"బోర్డుపై: {n}తో మొదలయ్యే {k} వరుస సంఖ్యలను కూడండి.","con.s1":"మొదటిది, చివరిది జత చేయండి: {n} + {L}, ప్రతి జతకూ ఇదే",
  "con.q2":"{x}ని రెండు వరుస సంఖ్యల మొత్తంగా రాయండి.","con.s2":"{x} బేసి, కాబట్టి {x} = a + (a + 1)",
  "clk.q1":"బోర్డుపై: {n}ని {k}తో భాగించండి. భాగఫలం, శేషం ఎంత?","clk.s1":"{q} పూర్తి చుట్లు, తర్వాత ఇంకా {r} అడుగులు",
  "clk.a1":"భాగఫలం {q}, శేషం {r}","clk.q1d":"బోర్డుపై: ఈ రోజు సోమవారం. {n} రోజుల తర్వాత వారంలో ఏ రోజు? (వారానికి {k} రోజులు)",
  "clk.a1d":"{q} వారాలు, {r} రోజులు: {d}",
  "clk.q2":"ఆట: ఇద్దరు 1 నుంచి లెక్కిస్తారు, ఒక్కొక్కరు వంతుకు 1, 2 లేదా 3 సంఖ్యలు చెబుతారు. {T} చెప్పినవారు గెలుస్తారు. మొదటి ఆటగాడు ఎన్ని సంఖ్యలు చెప్పాలి?",
  "clk.s2a":"{a}, {b}, {T} చెప్పడమే లక్ష్యం: ప్రతి రౌండులో 4 అంతరం ఉంచండి","clk.a2":"మొదట {s} చెప్పండి, తర్వాత ప్రతి రౌండు మొత్తం 4 అయ్యేలా చూడండి",
  "thk.q1":"బోర్డుపై: {n} ఊహించండి. దాన్ని రెట్టింపు చేసి, {k2} కూడి, సగం చేసి, ఊహించిన సంఖ్యను తీసివేయండి. ఏమి మిగులుతుంది, ఎందుకు?",
  "thk.s1":"x తో: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, సంఖ్య ఏదైనా సరే",
  "thk.q2":"సంఖ్యా పిరమిడ్: కింది వరుస {a}, {b}, {c}. ప్రతి గడి కింద ఉన్న రెండు గడుల మొత్తం. పైన ఏమిటి?","thk.s2":"పైన = a + 2b + c, ఎందుకంటే మధ్య సంఖ్య రెండుసార్లు కలుస్తుంది",
  "q3":"కూడకుండా: {a} + {b} + {c} సరి సంఖ్యా బేసి సంఖ్యా?","s3a":"బేసి సంఖ్యలను లెక్కించండి: {o}","s3o":"బేసి సంఖ్యలు బేసి సంఖ్యలో ఉంటే మొత్తం బేసి","s3e":"బేసి సంఖ్యలు సరి సంఖ్యలో ఉంటే మొత్తం సరి",
  "q4":"అంకెల పజిల్: రెండు గడుల్లో ఒకే అంకె ఉంది. {a}□ + □{b} = {s}. అంకె కనుగొనండి.","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} సోపానాలు","c.pal":"పాలిండ్రోమ్ ✓","c.none":"ఇంకా పాలిండ్రోమ్ లేదు","c.kap":"కాప్రేకర్ స్థిరాంకం","c.rep":"అన్ని అంకెలూ ఒకటే",
  "c.root":"అంకీయ మూలం","c.top":"అత్యధికం {m}","c.now":"ఇప్పుడు {v}","c.sum":"ప్రతి రేఖ మొత్తం {S}","c.lap":"{q} పూర్తి చుట్లు, శేషం {r}","c.day":"రోజు: {d}","c.always":"ఎప్పుడూ {k}, ఏ x అయినా",
  "sw.m0a":"ఒక కారు దూర మీటర్ (ఓడోమీటర్) {n} చూపిస్తోంది. అంకెలను తిరగరాసి కలపండి, మళ్ళీ మళ్ళీ, సంఖ్య రెండు వైపుల నుంచీ ఒకేలా చదవబడే వరకు.",
  "sw.m0g":"మొదలు {n}. అంకెలను తిరగరాసి కలపండి, రెండు వైపుల నుంచీ ఒకేలా చదవబడే వరకు.",
  "sw.m0idea":"<b>పాలిండ్రోమ్</b> ముందు నుంచి, వెనక నుంచి ఒకేలా చదవబడుతుంది, 121 లేదా 4884 లాగా.",
  "sw.m0same":"{n} ఇప్పటికే రెండు వైపుల నుంచీ ఒకేలా చదవబడుతుంది: అడుగులు అవసరం లేదు.",
  "sw.m0ok1":"అడుగులు {s} తర్వాత పాలిండ్రోమ్ <b>{res}</b>.",
  "sw.m0okN":"అడుగులు {s} తర్వాత పాలిండ్రోమ్ <b>{res}</b>.",
  "sw.m0no":"అడుగులు {s} తర్వాత కూడా పాలిండ్రోమ్ రాలేదు. 196 లాంటి కొన్ని సంఖ్యలు ఎప్పుడూ పాలిండ్రోమ్‌కు చేరినట్లు కనిపించలేదు.",
  "sw.m0try":"ప్రయత్నించండి: 89 నుంచి మొదలుపెట్టండి. దానికి 24 అడుగులు పడతాయి.",
  "sw.m1a":"ఒక బస్సు నంబర్ ప్లేట్ మీద {n} ఉంది. దాని 4 అంకెలతో కాప్రేకర్ ఆట ఆడండి.",
  "sw.m1g":"{d} (4 అంకెలు) తో కాప్రేకర్ ఆట ఆడండి.",
  "sw.m1rule":"ఆట: అంకెలను <b>పెద్దది ముందు</b> వచ్చేలా, తర్వాత <b>చిన్నది ముందు</b> వచ్చేలా అమర్చి, ఒకదాని నుంచి మరొకటి తీసివేయండి. జవాబుతో మళ్ళీ చేయండి.",
  "sw.m1rep":"{d} అంకెలన్నీ ఒకటే, కాబట్టి పెద్దది − చిన్నది = 0, ఆట ఆగిపోతుంది.",
  "sw.m1repTry":"ప్రయత్నించండి: ఒక అంకెను మార్చండి. ఇప్పుడు అది 6174 వైపు వెళ్తుంది.",
  "sw.m1end1":"అడుగులు {s} తర్వాత అది <b>6174</b> చేరి అక్కడే ఉంటుంది (7641 − 1467 = 6174). కనీసం రెండు వేర్వేరు అంకెలు ఉన్న ప్రతి 4 అంకెల సంఖ్య ఇలాగే చేస్తుంది.",
  "sw.m1endN":"అడుగులు {s} తర్వాత అది <b>6174</b> చేరి అక్కడే ఉంటుంది (7641 − 1467 = 6174). కనీసం రెండు వేర్వేరు అంకెలు ఉన్న ప్రతి 4 అంకెల సంఖ్య ఇలాగే చేస్తుంది.",
  "sw.m1try":"ప్రయత్నించండి: ఈ సంవత్సరం సంఖ్య వాడండి. అది కూడా 6174 వద్ద ముగుస్తుంది.",
  "sw.m2a":"ఒక వ్యాపారి దగ్గర మామిడిపండ్లు {n} ఉన్నాయి, వాటిని 9 చొప్పున పెట్టెల్లో సర్దాలి. సరిగ్గా సరిపోతాయా?",
  "sw.m2g":"సంఖ్య {n} తీసుకోండి.",
  "sw.m2idea":"<b>అంకెల మొత్తం</b> అంకెలన్నిటినీ కలుపుతుంది. ఒక సంఖ్య 3 (లేదా 9) తో సరిగ్గా భాగించబడేది దాని అంకెల మొత్తం భాగించబడినప్పుడే, ఎందుకంటే 10, 100, 1000 లో ప్రతిదీ 9 గుణిజం కంటే 1 ఎక్కువ.",
  "sw.m2sum":"{dg} = {ds}.",
  "sw.m2sumR":"{dg} = {ds}, మళ్ళీ కలిపితే చివరికి <b>{dr}</b>.",
  "sw.yes":"అవును",
  "sw.no":"కాదు",
  "sw.crate1":"నిండిన పెట్టెలు {q}",
  "sw.crateN":"నిండిన పెట్టెలు {q}",
  "sw.m2div":"3 తో భాగించబడుతుందా: <b>{y3}</b>. 9 తో: <b>{y9}</b>. {n} = 9 × {q9} + {r9}, కాబట్టి {cr}, మిగిలినవి {r9}.",
  "sw.m2try":"ప్రయత్నించండి: n కి 9 కలపండి. అంకీయ మూలం మారదు.",
  "sw.m3a":"తరగతి ఆట: మొదలు {n}. ప్రతి విద్యార్థి నియమం ప్రకారం తర్వాతి సంఖ్య చెబుతారు.",
  "sw.m3g":"మొదలు {n}.",
  "sw.m3rule":"నియమం: సంఖ్య <b>సరి</b> అయితే సగం చేయండి; <b>బేసి</b> అయితే 3 తో గుణించి 1 కలపండి. ఇది ఎప్పుడూ 1 చేరుతుందని ఎవరూ నిరూపించలేదు, కానీ ఇప్పటివరకు ప్రయత్నించిన ప్రతి సంఖ్యా చేరింది.",
  "sw.becomes":"(→ అంటే \"అవుతుంది\")",
  "sw.m3one":"ఇది 1 వద్దే మొదలవుతుంది, కాబట్టి 0 అడుగులు.",
  "sw.m3reach1":"<b>అడుగులు {s}</b> తర్వాత ఇది 1 చేరుతుంది; మధ్యలో అత్యధికంగా {mx} వరకు ఎక్కుతుంది.",
  "sw.m3reachN":"<b>అడుగులు {s}</b> తర్వాత ఇది 1 చేరుతుంది; మధ్యలో అత్యధికంగా {mx} వరకు ఎక్కుతుంది.",
  "sw.m3try":"ప్రయత్నించండి: 27 నుంచి మొదలుపెట్టండి. కిందికి రాక ముందు అది 9,000 దాటి ఎక్కుతుంది.",
  "sw.m4a":"ఒక 3 × 3 పజిల్ తొమ్మిది సంఖ్యలు వాడుతుంది: {n}, {n1}, {n2}, … ప్రతిసారీ {k} పెరుగుతూ.",
  "sw.m4g":"{n}, {n1}, {n2}, … (అడుగు {k}) తో ఒక 3 × 3 మాయా చదరం.",
  "sw.m4idea":"<b>మాయా చదరంలో</b> ప్రతి వరుస, నిలువు వరుస, కర్ణం మొత్తం ఒకే <b>మాయా మొత్తం</b> అవుతుంది.",
  "sw.m4c":"మధ్య గడి మధ్య (5వ) సంఖ్య: {n} + 4 × {k} = <b>{c}</b>.",
  "sw.m4s":"మాయా మొత్తం = 3 × మధ్య సంఖ్య = <b>{S}</b>, ఎందుకంటే మూడు వరుసలు తొమ్మిది సంఖ్యల మొత్తాన్ని సమానంగా పంచుకుంటాయి.",
  "sw.m4try":"ప్రయత్నించండి: n ను 1 పెంచండి. ప్రతి గీత ఇంకా సరిపోతుంది; మొత్తం 3 పెరుగుతుంది.",
  "sw.m5a":"ఒక స్టేడియం మొదటి వరుసలో సీట్లు {n}, ప్రతి వరుసలో ఒకటి ఎక్కువ. మొత్తం వరుసలు {k}.",
  "sw.m5g":"వరుసగా ఉన్న సంఖ్యలను కలపండి (సంఖ్యల సంఖ్య {k}): {n} + {n1} + … + {L}.",
  "sw.m5idea":"<b>వరుస</b> సంఖ్యలు ఒకదాని తర్వాత ఒకటి వస్తాయి. మొదటిదాన్ని చివరిదానితో జత చేయండి: ప్రతి జత మొత్తం ఒకటే.",
  "sw.m5sum":"మొత్తం = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>. ఇది మధ్య విలువ {avg} అనే సంఖ్యకు {k} రెట్లు.",
  "sw.m5ev1":"ఇది <b>సరి</b>: ఇందులో బేసి సంఖ్యలు {o}, బేసి సంఖ్యలు సరి సంఖ్యలో ఉంటే మొత్తం సరి.",
  "sw.m5evN":"ఇది <b>సరి</b>: ఇందులో బేసి సంఖ్యలు {o}, బేసి సంఖ్యలు సరి సంఖ్యలో ఉంటే మొత్తం సరి.",
  "sw.m5od1":"ఇది <b>బేసి</b>: ఇందులో బేసి సంఖ్యలు {o}, బేసి సంఖ్యలు బేసి సంఖ్యలో ఉంటే మొత్తం బేసి.",
  "sw.m5odN":"ఇది <b>బేసి</b>: ఇందులో బేసి సంఖ్యలు {o}, బేసి సంఖ్యలు బేసి సంఖ్యలో ఉంటే మొత్తం బేసి.",
  "sw.m5try":"ప్రయత్నించండి: ఇంకో వరుస కలపండి. మొత్తం తర్వాతి సంఖ్య అంత పెరుగుతుంది.",
  "sw.m6a":"ఈ రోజు సోమవారం. ఇంకా {n} రోజుల తర్వాత ఏ రోజు?",
  "sw.m6g":"{n} అనే సంఖ్యను {k} అనే సంఖ్యతో భాగించండి.",
  "sw.m6idea":"<b>శేషం</b> అంటే పూర్తి గుంపులు చేశాక మిగిలేది. శేషాలు గడియారంలా తిరుగుతాయి: 0, 1, …, {k1}, తర్వాత మళ్ళీ 0.",
  "sw.grp1":"పూర్తి గుంపులు {q}",
  "sw.grpN":"పూర్తి గుంపులు {q}",
  "sw.wk1":"పూర్తి వారాలు {q}",
  "sw.wkN":"పూర్తి వారాలు {q}",
  "sw.dy1":"మిగిలిన రోజులు {r}",
  "sw.dyN":"మిగిలిన రోజులు {r}",
  "sw.m6res":"{n} = {k} × {q} + {r}: {grp} (ఒక్కో గుంపులో {k}), <b>మిగిలినవి {r}</b>.",
  "sw.m6week":"{wk}: మళ్ళీ సోమవారం. {dy}: చేరేది <b>{day}</b>.",
  "sw.m6try":"ప్రయత్నించండి: n కి సరిగ్గా k కలపండి. శేషం మారదు.",
  "sw.m7a":"ఒక మ్యాజిక్ ట్రిక్: ఒక సంఖ్యను ఊహించుకోండి (ఇక్కడ {n}). దాన్ని రెట్టింపు చేసి, {k2} కలిపి, సగం చేసి, తర్వాత మీ సంఖ్యను తీసివేయండి.",
  "sw.m7g":"{n} ఊహించుకోండి: రెట్టింపు చేయండి, {k2} కలపండి, సగం చేయండి, {n} తీసివేయండి.",
  "sw.m7why":"ఇది ఎప్పుడూ ఎందుకు పని చేస్తుంది: రహస్య సంఖ్యను x అనండి (\"ఏ సంఖ్యైనా\" కోసం ఒక అక్షరం). x → 2x → 2x + {k2} → x + {k} → {k}. x <b>రద్దైపోతుంది</b>.",
  "sw.m7always":"కాబట్టి మీరు ఏ సంఖ్య ఊహించినా జవాబు ఎప్పుడూ <b>{k}</b>.",
  "sw.m7try":"ప్రయత్నించండి: n మార్చండి. జవాబు మారదు.",
  "sw.m8a":"2 అంకెల సంఖ్యలతో ఒక 4 × 6 గ్రిడ్. <b>సూపర్ గడి</b> తన ప్రతి పొరుగు గడి (ఎడమ, కుడి, పైన, కింద) కంటే పెద్దది.",
  "sw.m8b":"ప్రతి గడినీ దాని భుజాలను తాకే గడులతో పోల్చండి.",
  "sw.m8c":"ఈ గ్రిడ్‌లో సూపర్ గడులు <b>{cnt}</b>: {list}. అతి పెద్ద సంఖ్య {mx} ఎప్పుడూ ఒక సూపర్ గడే.",
  "sw.m8d":"రెండు సూపర్ గడులు ఎప్పుడూ తాకలేవు: అలా అయితే ఒకటి మరోదాని కంటే పెద్దదిగా ఉండాలి.",
  "sw.m8try":"ప్రయత్నించండి: కొత్త గ్రిడ్ కోసం n మార్చి, మళ్ళీ లెక్కించండి."
 },
 ta:{
  "m8":"சூப்பர் கட்டங்கள்",
  "v.sup":"சூப்பர் கட்டங்கள்",
  "c.sup":"கண்ட சூப்பர் கட்டங்கள்: {c}",
  "sup.t1":"இந்த 4 × 6 கட்ட அட்டவணையில் {c} சூப்பர் கட்டங்கள்: {list}. சூப்பர் கட்டம் தன் ஒவ்வொரு அண்டைக் கட்டத்தையும் (இடம், வலம், மேல், கீழ்) விடப் பெரியது.",
  "sup.t2":"மிகப் பெரிய எண் {mx} எப்போதும் சூப்பர் கட்டம். இரண்டு சூப்பர் கட்டங்கள் ஒருபோதும் அடுத்தடுத்து இருக்க முடியாது. ஏன்?",
  "sup.t3":"கேளுங்கள்: 4 × 6 அட்டவணையில் அதிகபட்சம் எத்தனை சூப்பர் கட்டங்கள் இருக்கலாம்? (12, சதுரங்கப் பலகை போல.) ஒன்றுகூட இல்லாமல் இருக்குமா?",
  "sup.t4":"நிஜ வாழ்க்கை: உயர வரைபடத்தில் குன்றின் உச்சி ஒரு சூப்பர் கட்டம், சுற்றியுள்ள நிலத்தை விட உயரமானது.",
  "sup.q1":"பலகையில் அட்டவணையின் வரிசைகள்: {g}. எந்த எண்கள் சூப்பர் கட்டங்கள்?",
  "sup.a1":"{c} சூப்பர் கட்டங்கள்: {list}",
  "name":"எண் விளையாட்டு: எண்களில் மறைந்த அமைப்புகள்",
  "fsub":"இருபுறச் சம எண்கள், காப்ரேகரின் 6174, இலக்கக் கூட்டுத்தொகை, கொலாட்ஸ், மாயச் சதுரங்கள், தொடர் எண் கூட்டல், மீதிகள், எண் தந்திரங்கள்",
  "idea":"ஒரு நிலையான விதிப்படி எண்ணுடன் விளையாடுங்கள்: வியப்பான அமைப்புகள் தோன்றும்; அவை ஏன் எப்போதும் வேலை செய்கின்றன என்பதை இயற்கணிதம் விளக்குகிறது.",
  "p.n":"எண் n","p.k":"இரண்டாம் எண் k (படி, எண்ணிக்கை அல்லது வகுத்தி)","p.m":"எண் விளையாட்டு",
  "ex.odo":"🚗 ஓடோமீட்டரில் இருபுறச் சம எண்கள்","ex.plate":"🚌 வாகன எண் → 6174","ex.crates":"🥭 மாம்பழப் பெட்டிகள் (இலக்கக் கூட்டல்)","ex.game":"🏫 வகுப்பில் கொலாட்ஸ் விளையாட்டு",
  "ex.puzzle":"🧩 மாயச் சதுரப் புதிர்","ex.stadium":"🏟️ அரங்க வரிசைகள் (தொடர் கூட்டல்)","ex.calendar":"📅 நாட்காட்டி மீதிகள்","ex.trick":"🎩 எண்ணை நினை தந்திரம்",
  "m0":"திருப்பிக் கூட்டு","m1":"காப்ரேகர் முறை","m2":"இலக்கக் கூட்டுத்தொகை","m3":"கொலாட்ஸ்: பாதி அல்லது 3n + 1","m4":"மாயச் சதுரம்","m5":"தொடர் எண்கள்","m6":"மீதிக் கடிகாரம்","m7":"ஓர் எண்ணை நினை",
  "v.mode":"விளையாட்டு","v.res":"முடிவு","v.steps":"படிகள்","v.ds":"இலக்கக் கூட்டுத்தொகை","v.dr":"இலக்க மூலம்","v.q":"ஈவு","v.r":"மீதி","v.S":"கூட்டுத்தொகை","v.max":"பெரிய எண்","v.c":"நடுக் கட்டம்","v.par":"ஒற்றையா இரட்டையா",
  "yes":"ஆம்","no":"இல்லை","odd":"ஒற்றை","even":"இரட்டை",
  "d0":"திங்கள்","d1":"செவ்வாய்","d2":"புதன்","d3":"வியாழன்","d4":"வெள்ளி","d5":"சனி","d6":"ஞாயிறு",
  "pal.t1":"திருப்பிக் கூட்டும் {s} படிகளுக்குப் பின் {n} இருபுறச் சம எண் {p} ஆகிறது.",
  "pal.t1x":"{n} இலிருந்து {s} படிகளிலும் இருபுறச் சம எண் வரவில்லை. 196 புகழ்பெற்றது: அதற்கு இதுவரை யாரும் கண்டதில்லை.",
  "pal.t2":"இருபுறச் சம எண் (பாலிண்ட்ரோம்) முன்னிருந்தும் பின்னிருந்தும் ஒன்றாகப் படிக்கப்படும்: 7, 44, 484, 12321.",
  "pal.t3":"கேளுங்கள்: எந்த 2-இலக்க எண்கள் ஒரே படியில் இருபுறச் சம எண் தரும்? (இரு இலக்கங்களின் கூடுதல் 10-க்குக் குறைவானவை.)",
  "pal.t4":"நிஜ வாழ்வில்: காரின் ஓடோமீட்டர் அல்லது பயணச்சீட்டு எண்ணைப் பாருங்கள். தேதிகளும்: 12-02-2021.",
  "kap.t1":"{n}: இலக்கங்களைப் பெரிய − சிறிய வரிசையில் மீண்டும் மீண்டும் கழியுங்கள்; {s} படிகளில் 6174 வருகிறது.",
  "kap.t1x":"{d}-இன் நான்கு இலக்கங்களும் ஒன்றே, எனவே பெரியது − சிறியது = 0, விளையாட்டு நிற்கிறது.",
  "kap.t2":"குறைந்தது இரண்டு வேறுபட்ட இலக்கங்கள் உள்ள ஒவ்வொரு 4-இலக்க எண்ணும் அதிகபட்சம் 7 படிகளில் 6174-ஐ அடையும். த. ரா. காப்ரேகர் 1949-இல் இதைக் கண்டார்.",
  "kap.t3":"கேளுங்கள்: 6174 என்ன தரும்? (7641 − 1467 = 6174: அங்கேயே நிற்கும்.)",
  "kap.t4":"பேருந்தின் எண் பலகை, வீட்டு எண் அல்லது ஆண்டைக் கொண்டு முயலுங்கள்.",
  "dig.t1":"{n}-இன் இலக்கக் கூட்டுத்தொகை = {ds}; மீண்டும் கூட்டினால் இலக்க மூலம் {dr} கிடைக்கும்.",
  "dig.t2":"ஏன்: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1; எனவே 9 (மற்றும் 3) ஆல் வகுத்தால் {n} தன் இலக்கக் கூட்டுத்தொகை தரும் அதே மீதியைத் தரும்.",
  "dig.t3":"கேளுங்கள்: {n} 3-ஆல் வகுபடுமா? ({d3}) 9-ஆல்? ({d9})",
  "dig.t4":"சந்தையில்: {n} மாம்பழங்கள் 9 கொள்ளும் பெட்டிகளில் {q} பெட்டிகளை நிரப்பி {r} மீதி; இலக்கக் கூட்டுத்தொகை அந்த மீதியை முன்பே சொல்லும்.",
  "col.t1":"{n} இலிருந்து 1-ஐ அடைய {s} படிகள்; வழியில் {mx} வரை உயர்கிறது.",
  "col.t2":"விதி: இரட்டை என்றால் பாதி; ஒற்றை என்றால் 3-ஆல் பெருக்கி 1 கூட்டு. முயன்ற எல்லா எண்களும் 1-ஐ அடைந்தன; எப்போதும் அடையும் என்று யாரும் நிரூபிக்கவில்லை (கொலாட்ஸ் அனுமானம்).",
  "col.t3":"கேளுங்கள்: 10-க்குக் கீழ் எந்தத் தொடக்கத்திற்கு அதிகப் படிகள்? (9-க்கு 19 படிகள்.)",
  "col.t4":"வகுப்பு விளையாட்டு: ஒவ்வொரு மாணவரும் அடுத்த எண்ணைச் சொல்வார்; சங்கிலி எப்போதும் 4 → 2 → 1 இல் முடியும்.",
  "mag.t1":"ஒவ்வொரு நிரை, நிரல், மூலைவிட்டத்தின் கூட்டுத்தொகை {S}; நடுக் கட்டம் {c}.",
  "mag.t2":"மாயக் கூட்டுத்தொகை = 3 × நடு எண், ஏனெனில் ஒன்பது எண்களின் கூடுதல் 9 × நடு எண்; மூன்று நிரைகளும் அதைச் சமமாகப் பகிர்கின்றன.",
  "mag.t3":"கேளுங்கள்: ஒவ்வோர் எண்ணுடனும் 1 கூட்டினால் இன்னும் மாயச் சதுரமா? (ஆம், கூட்டுத்தொகை {S1} ஆகும்.)",
  "mag.t4":"வரலாறு: சீனாவின் லோ ஷு சதுரமும் இந்தியாவின் கஜுராஹோவில் செதுக்கப்பட்ட 4 × 4 சௌந்தீசா யந்திரமும் 1000 ஆண்டுகளுக்கு மேற்பட்டவை.",
  "con.t1":"{n} + … + {L} ({k} எண்கள்) = {S}, அதாவது {k} × நடு மதிப்பு {avg}.",
  "con.t2":"கூட்டுத்தொகை {pe}: இந்த {k} எண்களில் {o} ஒற்றை; ஒற்றை எண்கள் இரட்டை எண்ணிக்கையில் இருந்தால் கூடுதல் இரட்டை. எழுத்துகளால்: 2a + 2b = 2(a + b) எப்போதும் இரட்டை.",
  "con.t3":"கேளுங்கள்: 16-ஐத் தொடர் எண்களின் கூடுதலாக எழுத முடியுமா? (முடியாது: 2-இன் அடுக்குகளை ஒருபோதும் எழுத முடியாது.)",
  "con.t4":"அரங்கம்: முதல் வரிசையில் {n} இருக்கைகள், ஒவ்வொரு வரிசையிலும் ஒன்று கூடுதல்; {k} வரிசைகளில் {S} இருக்கைகள்.",
  "clk.t1":"{n} = {k} × {q} + {r}: ஈவு {q}, மீதி {r}.",
  "clk.t2":"மீதிகள் {k} சுழற்சியில் சுற்றுகின்றன: 0, 1, …, {k1}, மீண்டும் 0, கடிகார மணிகள் போல.",
  "clk.t3":"கேளுங்கள்: {k} நிலைகள் உள்ள கடிகாரத்தில் 0-இலிருந்து {n} அடி நகர்ந்தால் முள் எங்கே நிற்கும்? ({r})",
  "clk.t3d":"கேளுங்கள்: இன்று திங்கள் என்றால் {n} நாள்களுக்குப் பின் என்ன கிழமை? ({day})",
  "clk.t4":"நாட்காட்டிகள் மீதியைப் பயன்படுத்துகின்றன: ஒவ்வோர் ஆண்டும் ஒரு தேதி ஒரு கிழமை தள்ளிப் போகும், பிப்ரவரி 29-க்குப் பின் இரண்டு.",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}.",
  "thk.t2":"எழுத்தால்: x → 2x → 2x + {k2} → x + {k} → {k}. x நீங்கிவிடுகிறது, எனவே எந்த எண்ணில் தொடங்கினாலும் விடை {k}.",
  "thk.t3":"கேளுங்கள்: '{k2} கூட்டு' என்பதை '10 கூட்டு' என மாற்றினால் விடை என்ன? (5)",
  "thk.t4":"எண் தந்திரங்கள் மாறுவேடத்தில் இயற்கணிதம்: ரகசிய எண்ணை x என எழுதினால் அவை ஏன் எப்போதும் வேலை செய்கின்றன என்பது தெரியும்.",
  "pal.q1":"பலகையில்: {n} இல் தொடங்கி இலக்கங்களைத் திருப்பிக் கூட்டுங்கள், இருபுறச் சம எண் கிடைக்கும் வரை.","pal.s1":"{p} இருபுறமும் ஒன்றாகப் படிக்கப்படுகிறது",
  "pal.a1":"{s} படிகளில் {p}","pal.a1x":"{s} படிகளில் இருபுறச் சம எண் இல்லை",
  "pal.q2":"{x}-ஐ ஒருமுறை திருப்பிக் கூட்டுங்கள். விடை இருபுறச் சம எண்ணா?","pal.s2":"{y} இருபுறமும் ஒன்றே: ஆம்",
  "kap.q1":"பலகையில்: {n}-க்குக் காப்ரேகர் முறையை (4 இலக்கங்களின் பெரிய − சிறிய வரிசை) மாற்றம் நிற்கும் வரை செய்யுங்கள்.","kap.a1":"{s} படிகளில் 6174",
  "kap.q2":"{x}-க்குக் காப்ரேகர் முறையில் ஒரு படி செய்யுங்கள்.","kap.s2":"பெரிய வரிசை {b}, சிறிய வரிசை {s}",
  "dig.q1":"பலகையில்: {n}-இன் இலக்கக் கூட்டுத்தொகையையும் இலக்க மூலத்தையும் காண்க. 3-ஆல் வகுபடுமா? 9-ஆல்?","dig.s1":"இலக்க மூலம் = {dr}",
  "dig.a1":"இலக்கக் கூட்டுத்தொகை {ds}, இலக்க மூலம் {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"இலக்கக் கூட்டுச் சோதனை ஏன் வேலை செய்கிறது என்பதை {x} கொண்டு காட்டுக: 9-ஆல் வகுத்தால் மீதி என்ன?","dig.s2":"a × 99, b × 9 ஆகியவை 9-இன் மடங்குகள், எனவே மீதி {s} இலிருந்து வருகிறது","dig.a2":"மீதி {r}",
  "col.q1":"பலகையில்: {n} இல் தொடங்குங்கள்; இரட்டையைப் பாதியாக்கு, ஒற்றைக்கு 3n + 1. 1-ஐ அடைய எத்தனை படிகள், மிகப் பெரிய எண் எது?","col.s1":"இரட்டை → ÷ 2;  ஒற்றை → × 3 + 1",
  "col.a1":"{s} படிகள், அதிகபட்சம் {mx}","col.q2":"{x} இலிருந்து 1 வரை கொலாட்ஸ் சங்கிலியை எழுதுக.",
  "mag.q1":"பலகையில்: 3 × 3 மாயச் சதுரத்தில் {n}, {n} + {k}, {n} + 2 × {k}, … (ஒன்பது எண்கள்) உள்ளன. நடு எண்ணும் மாயக் கூட்டுத்தொகையும் என்ன?",
  "mag.s1":"நடுக் கட்டம் நடுவிலுள்ள (5-ஆம்) எண்: {n} + 4 × {k} = {c}","mag.a1":"நடு {c}, மாயக் கூட்டுத்தொகை {S}",
  "mag.q2":"கட்டங்களின் வரிசையில் {row} உள்ளன. அண்டைக் கட்டங்களைவிடப் பெரியது சூப்பர் கட்டம். எவை சூப்பர் கட்டங்கள்?","mag.s2":"ஒவ்வொரு கட்டத்தையும் பக்கத்துக் கட்டங்களுடன் ஒப்பிடுக",
  "con.q1":"பலகையில்: {n} இல் தொடங்கும் {k} தொடர் எண்களைக் கூட்டுக.","con.s1":"முதலையும் கடைசியையும் ஜோடியாக்குங்கள்: {n} + {L}, ஒவ்வொரு ஜோடிக்கும் இதுவே",
  "con.q2":"{x}-ஐ இரண்டு தொடர் எண்களின் கூடுதலாக எழுதுக.","con.s2":"{x} ஒற்றை, எனவே {x} = a + (a + 1)",
  "clk.q1":"பலகையில்: {n}-ஐ {k}-ஆல் வகுக்கவும். ஈவும் மீதியும் என்ன?","clk.s1":"{q} முழுச் சுற்றுகள், பின் இன்னும் {r} அடிகள்",
  "clk.a1":"ஈவு {q}, மீதி {r}","clk.q1d":"பலகையில்: இன்று திங்கள். {n} நாள்களுக்குப் பின் வாரத்தின் எந்த நாள்? (வாரத்திற்கு {k} நாள்கள்)",
  "clk.a1d":"{q} வாரங்கள், {r} நாள்கள்: {d}",
  "clk.q2":"விளையாட்டு: இருவர் 1 இலிருந்து எண்ணுகிறார்கள், ஒவ்வொருவரும் தம் முறையில் 1, 2 அல்லது 3 எண்கள் சொல்வர். {T} சொல்பவர் வெல்வார். முதலாமவர் எத்தனை எண்கள் சொல்ல வேண்டும்?",
  "clk.s2a":"{a}, {b}, {T} சொல்வதே இலக்கு: ஒவ்வொரு சுற்றிலும் 4 இடைவெளி விடுங்கள்","clk.a2":"முதலில் {s} சொல்லுங்கள், பிறகு ஒவ்வொரு சுற்றின் கூடுதலும் 4 ஆகும்படி செய்யுங்கள்",
  "thk.q1":"பலகையில்: {n}-ஐ நினையுங்கள். இருமடங்காக்கி, {k2} கூட்டி, பாதியாக்கி, நினைத்த எண்ணைக் கழியுங்கள். என்ன மீதி, ஏன்?",
  "thk.s1":"x கொண்டு: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, எந்த எண்ணாக இருந்தாலும்",
  "thk.q2":"எண் பிரமிடு: கீழ் வரிசை {a}, {b}, {c}. ஒவ்வொரு கட்டமும் கீழுள்ள இரண்டின் கூடுதல். உச்சியில் என்ன?","thk.s2":"உச்சி = a + 2b + c, ஏனெனில் நடு எண் இருமுறை சேர்கிறது",
  "q3":"கூட்டாமல்: {a} + {b} + {c} ஒற்றையா இரட்டையா?","s3a":"ஒற்றை எண்களை எண்ணுங்கள்: {o}","s3o":"ஒற்றை எண்கள் ஒற்றை எண்ணிக்கையில் இருந்தால் கூடுதல் ஒற்றை","s3e":"ஒற்றை எண்கள் இரட்டை எண்ணிக்கையில் இருந்தால் கூடுதல் இரட்டை",
  "q4":"இலக்கப் புதிர்: இரு கட்டங்களிலும் ஒரே இலக்கம். {a}□ + □{b} = {s}. இலக்கத்தைக் காண்க.","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} படிகள்","c.pal":"இருபுறச் சம எண் ✓","c.none":"இன்னும் வரவில்லை","c.kap":"காப்ரேகர் மாறிலி","c.rep":"எல்லா இலக்கங்களும் ஒன்றே",
  "c.root":"இலக்க மூலம்","c.top":"அதிகபட்சம் {m}","c.now":"இப்போது {v}","c.sum":"ஒவ்வொரு கோடும் {S}","c.lap":"{q} முழுச் சுற்று, மீதி {r}","c.day":"நாள்: {d}","c.always":"எப்போதும் {k}, எந்த x-க்கும்",
  "sw.m0a":"ஒரு காரின் தூர அளவி (ஓடோமீட்டர்) {n} காட்டுகிறது. இலக்கங்களைத் திருப்பி எழுதிக் கூட்டுங்கள், மீண்டும் மீண்டும், எண் இருபுறமும் ஒன்றுபோலப் படிக்கப்படும் வரை.",
  "sw.m0g":"தொடக்கம் {n}. இலக்கங்களைத் திருப்பி எழுதிக் கூட்டுங்கள், இருபுறமும் ஒன்றுபோலப் படிக்கப்படும் வரை.",
  "sw.m0idea":"<b>இருபுறச் சம எண்</b> முன்னிருந்தும் பின்னிருந்தும் ஒன்றுபோலப் படிக்கப்படும், 121 அல்லது 4884 போல.",
  "sw.m0same":"{n} ஏற்கெனவே இருபுறமும் ஒன்றுபோலப் படிக்கப்படுகிறது: படிகள் தேவையில்லை.",
  "sw.m0ok1":"படிகள் {s} பிறகு இருபுறச் சம எண் <b>{res}</b>.",
  "sw.m0okN":"படிகள் {s} பிறகு இருபுறச் சம எண் <b>{res}</b>.",
  "sw.m0no":"படிகள் {s} பிறகும் இருபுறச் சம எண் வரவில்லை. 196 போன்ற சில எண்கள் ஒருபோதும் அதை அடைந்ததாகக் காணப்படவில்லை.",
  "sw.m0try":"முயன்று பாருங்கள்: 89 இலிருந்து தொடங்குங்கள். அதற்கு 24 படிகள் ஆகும்.",
  "sw.m1a":"ஒரு பேருந்தின் வாகன எண் {n}. அதன் 4 இலக்கங்களைக் கொண்டு காப்ரேகர் விளையாட்டை விளையாடுங்கள்.",
  "sw.m1g":"{d} (4 இலக்கங்கள்) கொண்டு காப்ரேகர் விளையாட்டை விளையாடுங்கள்.",
  "sw.m1rule":"விளையாட்டு: இலக்கங்களை <b>பெரியது முதலில்</b> வருமாறு, பிறகு <b>சிறியது முதலில்</b> வருமாறு அடுக்கி, ஒன்றிலிருந்து மற்றதைக் கழியுங்கள். விடையைக் கொண்டு மீண்டும் செய்யுங்கள்.",
  "sw.m1rep":"{d} என்ற எண்ணின் எல்லா இலக்கங்களும் ஒன்றே, எனவே பெரியது − சிறியது = 0, விளையாட்டு நின்றுவிடுகிறது.",
  "sw.m1repTry":"முயன்று பாருங்கள்: ஓர் இலக்கத்தை மாற்றுங்கள். இப்போது அது 6174 நோக்கிச் செல்கிறது.",
  "sw.m1end1":"படிகள் {s} பிறகு அது <b>6174</b> அடைந்து அங்கேயே நிற்கிறது (7641 − 1467 = 6174). குறைந்தது இரண்டு வேறுபட்ட இலக்கங்கள் உள்ள ஒவ்வொரு 4 இலக்க எண்ணும் இப்படியே செய்யும்.",
  "sw.m1endN":"படிகள் {s} பிறகு அது <b>6174</b> அடைந்து அங்கேயே நிற்கிறது (7641 − 1467 = 6174). குறைந்தது இரண்டு வேறுபட்ட இலக்கங்கள் உள்ள ஒவ்வொரு 4 இலக்க எண்ணும் இப்படியே செய்யும்.",
  "sw.m1try":"முயன்று பாருங்கள்: இந்த ஆண்டின் எண்ணைப் பயன்படுத்துங்கள். அதுவும் 6174 இல் முடிகிறது.",
  "sw.m2a":"ஒரு வியாபாரியிடம் உள்ள மாம்பழங்கள் {n}; அவற்றை 9 வீதம் பெட்டிகளில் அடைக்க வேண்டும். சரியாகப் பொருந்துமா?",
  "sw.m2g":"எண் {n} எடுத்துக்கொள்ளுங்கள்.",
  "sw.m2idea":"<b>இலக்கக் கூட்டல்</b> இலக்கங்களைக் கூட்டுகிறது. ஓர் எண் 3 (அல்லது 9) ஆல் சரியாக வகுபடுவது அதன் இலக்கக் கூட்டல் வகுபடும்போதுதான், ஏனெனில் 10, 100, 1000 ஒவ்வொன்றும் 9 இன் ஒரு மடங்கை விட 1 அதிகம்.",
  "sw.m2sum":"{dg} = {ds}.",
  "sw.m2sumR":"{dg} = {ds}, மீண்டும் கூட்டினால் இறுதியில் <b>{dr}</b>.",
  "sw.yes":"ஆம்",
  "sw.no":"இல்லை",
  "sw.crate1":"நிரம்பிய பெட்டிகள் {q}",
  "sw.crateN":"நிரம்பிய பெட்டிகள் {q}",
  "sw.m2div":"3 ஆல் வகுபடுமா: <b>{y3}</b>. 9 ஆல்: <b>{y9}</b>. {n} = 9 × {q9} + {r9}, எனவே {cr}, மீதி {r9}.",
  "sw.m2try":"முயன்று பாருங்கள்: n உடன் 9 கூட்டுங்கள். இலக்க மூலம் மாறாது.",
  "sw.m3a":"வகுப்பு விளையாட்டு: தொடக்கம் {n}. ஒவ்வொரு மாணவரும் விதிப்படி அடுத்த எண்ணைச் சொல்கிறார்.",
  "sw.m3g":"தொடக்கம் {n}.",
  "sw.m3rule":"விதி: எண் <b>இரட்டை</b> எனில் பாதியாக்குங்கள்; <b>ஒற்றை</b> எனில் 3 ஆல் பெருக்கி 1 கூட்டுங்கள். இது எப்போதும் 1 ஐ அடையும் என்று யாரும் நிரூபிக்கவில்லை, ஆனால் இதுவரை முயன்ற ஒவ்வோர் எண்ணும் அடைந்துள்ளது.",
  "sw.becomes":"(→ என்றால் \"ஆகிறது\")",
  "sw.m3one":"இது 1 இலேயே தொடங்குகிறது, எனவே 0 படிகள்.",
  "sw.m3reach1":"<b>படிகள் {s}</b> பிறகு இது 1 ஐ அடைகிறது; இடையில் அதிகபட்சம் {mx} வரை ஏறுகிறது.",
  "sw.m3reachN":"<b>படிகள் {s}</b> பிறகு இது 1 ஐ அடைகிறது; இடையில் அதிகபட்சம் {mx} வரை ஏறுகிறது.",
  "sw.m3try":"முயன்று பாருங்கள்: 27 இலிருந்து தொடங்குங்கள். கீழே இறங்கும் முன் அது 9,000 ஐத் தாண்டி ஏறுகிறது.",
  "sw.m4a":"ஒரு 3 × 3 புதிர் ஒன்பது எண்களைப் பயன்படுத்துகிறது: {n}, {n1}, {n2}, … ஒவ்வொரு முறையும் {k} கூடி.",
  "sw.m4g":"{n}, {n1}, {n2}, … (படி {k}) கொண்டு ஒரு 3 × 3 மாயச் சதுரம்.",
  "sw.m4idea":"<b>மாயச் சதுரத்தில்</b> ஒவ்வொரு கிடை வரிசை, நெடுவரிசை, மூலைவிட்டத்தின் கூட்டலும் ஒரே <b>மாயக் கூட்டல்</b>.",
  "sw.m4c":"நடுக் கட்டம் நடு (5ஆவது) எண்: {n} + 4 × {k} = <b>{c}</b>.",
  "sw.m4s":"மாயக் கூட்டல் = 3 × நடு எண் = <b>{S}</b>, ஏனெனில் மூன்று வரிசைகளும் ஒன்பது எண்களின் மொத்தத்தைச் சமமாகப் பகிர்கின்றன.",
  "sw.m4try":"முயன்று பாருங்கள்: n-ஐ 1 உயர்த்துங்கள். ஒவ்வொரு கோடும் இன்னும் பொருந்துகிறது; கூட்டல் 3 கூடுகிறது.",
  "sw.m5a":"ஓர் அரங்கின் முதல் வரிசையில் இருக்கைகள் {n}, ஒவ்வொரு வரிசையிலும் ஒன்று அதிகம். மொத்த வரிசைகள் {k}.",
  "sw.m5g":"தொடர்ச்சியான எண்களைக் கூட்டுங்கள் (எண்களின் எண்ணிக்கை {k}): {n} + {n1} + … + {L}.",
  "sw.m5idea":"<b>தொடர்</b> எண்கள் ஒன்றன்பின் ஒன்றாக வருகின்றன. முதலாவதையும் கடைசியையும் ஜோடியாக்குங்கள்: ஒவ்வொரு ஜோடியின் கூட்டலும் ஒன்றே.",
  "sw.m5sum":"கூட்டல் = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>. இது நடு மதிப்பான {avg} என்ற எண்ணின் {k} மடங்கு.",
  "sw.m5ev1":"இது <b>இரட்டை</b>: இதில் ஒற்றை எண்கள் {o}; ஒற்றை எண்கள் இரட்டை எண்ணிக்கையில் இருந்தால் கூட்டல் இரட்டை.",
  "sw.m5evN":"இது <b>இரட்டை</b>: இதில் ஒற்றை எண்கள் {o}; ஒற்றை எண்கள் இரட்டை எண்ணிக்கையில் இருந்தால் கூட்டல் இரட்டை.",
  "sw.m5od1":"இது <b>ஒற்றை</b>: இதில் ஒற்றை எண்கள் {o}; ஒற்றை எண்கள் ஒற்றை எண்ணிக்கையில் இருந்தால் கூட்டல் ஒற்றை.",
  "sw.m5odN":"இது <b>ஒற்றை</b>: இதில் ஒற்றை எண்கள் {o}; ஒற்றை எண்கள் ஒற்றை எண்ணிக்கையில் இருந்தால் கூட்டல் ஒற்றை.",
  "sw.m5try":"முயன்று பாருங்கள்: இன்னும் ஒரு வரிசை சேருங்கள். கூட்டல் அடுத்த எண் அளவு கூடுகிறது.",
  "sw.m6a":"இன்று திங்கள். இன்னும் {n} நாட்கள் கழித்து என்ன கிழமை?",
  "sw.m6g":"{n} என்பதை {k} என்ற எண்ணால் வகுங்கள்.",
  "sw.m6idea":"<b>மீதி</b> என்பது முழுக் குழுக்கள் அமைத்த பின் மீதமிருப்பது. மீதிகள் கடிகாரம் போலச் சுற்றுகின்றன: 0, 1, …, {k1}, பிறகு மீண்டும் 0.",
  "sw.grp1":"முழுக் குழுக்கள் {q}",
  "sw.grpN":"முழுக் குழுக்கள் {q}",
  "sw.wk1":"முழு வாரங்கள் {q}",
  "sw.wkN":"முழு வாரங்கள் {q}",
  "sw.dy1":"மீதி நாட்கள் {r}",
  "sw.dyN":"மீதி நாட்கள் {r}",
  "sw.m6res":"{n} = {k} × {q} + {r}: {grp} (ஒவ்வொரு குழுவிலும் {k}), <b>மீதி {r}</b>.",
  "sw.m6week":"{wk}: மீண்டும் திங்கள். {dy}: அடைவது <b>{day}</b>.",
  "sw.m6try":"முயன்று பாருங்கள்: n உடன் சரியாக k கூட்டுங்கள். மீதி மாறாது.",
  "sw.m7a":"ஒரு மாயத் தந்திரம்: ஓர் எண்ணை நினையுங்கள் (இங்கே {n}). அதை இருமடங்காக்கி, {k2} கூட்டி, பாதியாக்கி, பிறகு உங்கள் எண்ணைக் கழியுங்கள்.",
  "sw.m7g":"{n} என்பதை நினையுங்கள்: இருமடங்காக்குங்கள், {k2} கூட்டுங்கள், பாதியாக்குங்கள், {n} கழியுங்கள்.",
  "sw.m7why":"இது ஏன் எப்போதும் வேலை செய்கிறது: ரகசிய எண்ணை x என்று அழையுங்கள் (\"எந்த எண்ணும்\" என்பதற்கான எழுத்து). x → 2x → 2x + {k2} → x + {k} → {k}. x <b>நீங்கிவிடுகிறது</b>.",
  "sw.m7always":"எனவே நீங்கள் எந்த எண்ணை நினைத்தாலும் விடை எப்போதும் <b>{k}</b>.",
  "sw.m7try":"முயன்று பாருங்கள்: n-ஐ மாற்றுங்கள். விடை மாறாது.",
  "sw.m8a":"2 இலக்க எண்களின் ஒரு 4 × 6 கட்டம். <b>சூப்பர் கட்டம்</b> தன் ஒவ்வோர் அண்டைக் கட்டத்தையும் (இடம், வலம், மேல், கீழ்) விடப் பெரியது.",
  "sw.m8b":"ஒவ்வொரு கட்டத்தையும் அதன் பக்கங்களைத் தொடும் கட்டங்களுடன் ஒப்பிடுங்கள்.",
  "sw.m8c":"இந்தக் கட்டத்தில் சூப்பர் கட்டங்கள் <b>{cnt}</b>: {list}. மிகப் பெரிய எண் {mx} எப்போதும் ஒரு சூப்பர் கட்டம்.",
  "sw.m8d":"இரண்டு சூப்பர் கட்டங்கள் ஒருபோதும் தொட முடியாது: அப்படியானால் ஒன்று மற்றதை விடப் பெரியதாக இருக்க வேண்டும்.",
  "sw.m8try":"முயன்று பாருங்கள்: புதிய கட்டம் பெற n-ஐ மாற்றி, மீண்டும் எண்ணுங்கள்."
 },
 kn:{
  "m8":"ಸೂಪರ್ ಮನೆಗಳು",
  "v.sup":"ಸೂಪರ್ ಮನೆಗಳು",
  "c.sup":"ಸಿಕ್ಕ ಸೂಪರ್ ಮನೆಗಳು: {c}",
  "sup.t1":"ಈ 4 × 6 ಜಾಲದಲ್ಲಿ {c} ಸೂಪರ್ ಮನೆಗಳಿವೆ: {list}. ಸೂಪರ್ ಮನೆ ತನ್ನ ಪ್ರತಿ ನೆರೆಯ ಮನೆಗಿಂತ (ಎಡ, ಬಲ, ಮೇಲೆ, ಕೆಳಗೆ) ದೊಡ್ಡದು.",
  "sup.t2":"ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ {mx} ಯಾವಾಗಲೂ ಸೂಪರ್ ಮನೆ. ಎರಡು ಸೂಪರ್ ಮನೆಗಳು ಎಂದಿಗೂ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಇರಲಾರವು. ಏಕೆ?",
  "sup.t3":"ಕೇಳಿ: 4 × 6 ಜಾಲದಲ್ಲಿ ಗರಿಷ್ಠ ಎಷ್ಟು ಸೂಪರ್ ಮನೆಗಳು ಇರಬಹುದು? (12, ಚದುರಂಗ ಹಲಗೆಯಂತೆ.) ಒಂದೂ ಇಲ್ಲದಿರಬಹುದೇ?",
  "sup.t4":"ನಿಜ ಜೀವನ: ಎತ್ತರದ ನಕ್ಷೆಯಲ್ಲಿ ಬೆಟ್ಟದ ತುದಿ ಒಂದು ಸೂಪರ್ ಮನೆ, ಸುತ್ತಲಿನ ಎಲ್ಲಾ ನೆಲಕ್ಕಿಂತ ಎತ್ತರ.",
  "sup.q1":"ಫಲಕದಲ್ಲಿ ಜಾಲದ ಸಾಲುಗಳು: {g}. ಯಾವ ಸಂಖ್ಯೆಗಳು ಸೂಪರ್ ಮನೆಗಳು?",
  "sup.a1":"{c} ಸೂಪರ್ ಮನೆಗಳು: {list}",
  "name":"ಸಂಖ್ಯೆಗಳ ಆಟ: ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಅಡಗಿದ ಮಾದರಿಗಳು",
  "fsub":"ಪಾಲಿಂಡ್ರೋಮ್‌ಗಳು, ಕಾಪ್ರೇಕರ್ 6174, ಅಂಕಿಗಳ ಮೊತ್ತ, ಕೊಲಾಟ್ಜ್, ಮಾಂತ್ರಿಕ ಚೌಕಗಳು, ಕ್ರಮಾಗತ ಮೊತ್ತಗಳು, ಶೇಷಗಳು, ಸಂಖ್ಯಾ ತಂತ್ರಗಳು",
  "idea":"ಒಂದು ನಿಗದಿತ ನಿಯಮದಂತೆ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಆಡಿ: ಅಚ್ಚರಿಯ ಮಾದರಿಗಳು ಕಾಣುತ್ತವೆ, ಅವು ಏಕೆ ಯಾವಾಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತವೆ ಎಂದು ಬೀಜಗಣಿತ ತಿಳಿಸುತ್ತದೆ.",
  "p.n":"ಸಂಖ್ಯೆ n","p.k":"ಎರಡನೇ ಸಂಖ್ಯೆ k (ಅಂತರ, ಎಣಿಕೆ ಅಥವಾ ಭಾಜಕ)","p.m":"ಸಂಖ್ಯಾ ಆಟ",
  "ex.odo":"🚗 ಓಡೋಮೀಟರ್ ಪಾಲಿಂಡ್ರೋಮ್‌ಗಳು","ex.plate":"🚌 ನಂಬರ್ ಪ್ಲೇಟ್ → 6174","ex.crates":"🥭 ಮಾವಿನ ಪೆಟ್ಟಿಗೆಗಳು (ಅಂಕಿಗಳ ಮೊತ್ತ)","ex.game":"🏫 ತರಗತಿಯಲ್ಲಿ ಕೊಲಾಟ್ಜ್ ಆಟ",
  "ex.puzzle":"🧩 ಮಾಂತ್ರಿಕ ಚೌಕದ ಒಗಟು","ex.stadium":"🏟️ ಕ್ರೀಡಾಂಗಣದ ಸಾಲುಗಳು (ಕ್ರಮಾಗತ ಮೊತ್ತ)","ex.calendar":"📅 ಕ್ಯಾಲೆಂಡರ್ ಶೇಷಗಳು","ex.trick":"🎩 ಸಂಖ್ಯೆಯನ್ನು ಊಹಿಸು ತಂತ್ರ",
  "m0":"ತಿರುಗಿಸಿ ಕೂಡಿಸು","m1":"ಕಾಪ್ರೇಕರ್ ವಿಧಾನ","m2":"ಅಂಕಿಗಳ ಮೊತ್ತ","m3":"ಕೊಲಾಟ್ಜ್: ಅರ್ಧ ಅಥವಾ 3n + 1","m4":"ಮಾಂತ್ರಿಕ ಚೌಕ","m5":"ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳು","m6":"ಶೇಷದ ಗಡಿಯಾರ","m7":"ಒಂದು ಸಂಖ್ಯೆ ಊಹಿಸು",
  "v.mode":"ಆಟ","v.res":"ಫಲಿತಾಂಶ","v.steps":"ಹಂತಗಳು","v.ds":"ಅಂಕಿಗಳ ಮೊತ್ತ","v.dr":"ಅಂಕೀಯ ಮೂಲ","v.q":"ಭಾಗಲಬ್ಧ","v.r":"ಶೇಷ","v.S":"ಮೊತ್ತ","v.max":"ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ","v.c":"ಮಧ್ಯದ ಮನೆ","v.par":"ಬೆಸ ಅಥವಾ ಸಮ",
  "yes":"ಹೌದು","no":"ಇಲ್ಲ","odd":"ಬೆಸ","even":"ಸಮ",
  "d0":"ಸೋಮವಾರ","d1":"ಮಂಗಳವಾರ","d2":"ಬುಧವಾರ","d3":"ಗುರುವಾರ","d4":"ಶುಕ್ರವಾರ","d5":"ಶನಿವಾರ","d6":"ಭಾನುವಾರ",
  "pal.t1":"ತಿರುಗಿಸಿ ಕೂಡಿಸುವ {s} ಹಂತಗಳ ನಂತರ {n} ಪಾಲಿಂಡ್ರೋಮ್ {p} ಆಗುತ್ತದೆ.",
  "pal.t1x":"{n} ಇಂದ {s} ಹಂತಗಳಲ್ಲೂ ಪಾಲಿಂಡ್ರೋಮ್ ಬಂದಿಲ್ಲ. 196 ಪ್ರಸಿದ್ಧ: ಅದಕ್ಕೆ ಇದುವರೆಗೆ ಯಾರೂ ಕಂಡುಹಿಡಿದಿಲ್ಲ.",
  "pal.t2":"ಪಾಲಿಂಡ್ರೋಮ್ ಮುಂದಿನಿಂದ ಮತ್ತು ಹಿಂದಿನಿಂದ ಒಂದೇ ರೀತಿ ಓದುತ್ತದೆ: 7, 44, 484, 12321.",
  "pal.t3":"ಕೇಳಿ: ಯಾವ 2-ಅಂಕಿಯ ಸಂಖ್ಯೆಗಳು ಒಂದೇ ಹಂತದಲ್ಲಿ ಪಾಲಿಂಡ್ರೋಮ್ ಕೊಡುತ್ತವೆ? (ಎರಡು ಅಂಕಿಗಳ ಮೊತ್ತ 10 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವವು.)",
  "pal.t4":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಕಾರಿನ ಓಡೋಮೀಟರ್ ಅಥವಾ ಟಿಕೆಟ್ ಸಂಖ್ಯೆ ನೋಡಿ. ದಿನಾಂಕಗಳೂ ಹೀಗಿರುತ್ತವೆ: 12-02-2021.",
  "kap.t1":"{n}: ಅಂಕಿಗಳನ್ನು ದೊಡ್ಡ − ಚಿಕ್ಕ ಕ್ರಮದಲ್ಲಿ ಮತ್ತೆ ಮತ್ತೆ ಕಳೆಯಿರಿ; {s} ಹಂತಗಳಲ್ಲಿ 6174 ಬರುತ್ತದೆ.",
  "kap.t1x":"{d} ಯ ನಾಲ್ಕೂ ಅಂಕಿಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ದೊಡ್ಡದು − ಚಿಕ್ಕದು = 0, ಆಟ ನಿಲ್ಲುತ್ತದೆ.",
  "kap.t2":"ಕನಿಷ್ಠ ಎರಡು ಬೇರೆ ಅಂಕಿಗಳಿರುವ ಪ್ರತಿ 4-ಅಂಕಿಯ ಸಂಖ್ಯೆ ಗರಿಷ್ಠ 7 ಹಂತಗಳಲ್ಲಿ 6174 ತಲುಪುತ್ತದೆ. ದ. ರಾ. ಕಾಪ್ರೇಕರ್ 1949 ರಲ್ಲಿ ಇದನ್ನು ಕಂಡುಹಿಡಿದರು.",
  "kap.t3":"ಕೇಳಿ: 6174 ಏನು ಕೊಡುತ್ತದೆ? (7641 − 1467 = 6174: ಅಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ.)",
  "kap.t4":"ಬಸ್ಸಿನ ನಂಬರ್ ಪ್ಲೇಟ್, ಮನೆ ಸಂಖ್ಯೆ ಅಥವಾ ವರ್ಷದಿಂದ ಪ್ರಯತ್ನಿಸಿ.",
  "dig.t1":"{n} ಯ ಅಂಕಿಗಳ ಮೊತ್ತ = {ds}; ಮತ್ತೆ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸುತ್ತ ಹೋದರೆ ಅಂಕೀಯ ಮೂಲ {dr} ಸಿಗುತ್ತದೆ.",
  "dig.t2":"ಏಕೆ: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, ಆದ್ದರಿಂದ 9 (ಮತ್ತು 3) ರಿಂದ ಭಾಗಿಸಿದಾಗ {n} ತನ್ನ ಅಂಕಿಗಳ ಮೊತ್ತ ಕೊಡುವ ಶೇಷವನ್ನೇ ಕೊಡುತ್ತದೆ.",
  "dig.t3":"ಕೇಳಿ: {n} ಅನ್ನು 3 ಭಾಗಿಸುತ್ತದೆಯೇ? ({d3}) 9? ({d9})",
  "dig.t4":"ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ: {n} ಮಾವಿನಹಣ್ಣುಗಳು 9 ರ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ {q} ಪೆಟ್ಟಿಗೆ ತುಂಬಿ {r} ಉಳಿಯುತ್ತವೆ; ಅಂಕಿಗಳ ಮೊತ್ತ ಆ ಶೇಷವನ್ನು ಮೊದಲೇ ಹೇಳುತ್ತದೆ.",
  "col.t1":"{n} ಇಂದ 1 ತಲುಪಲು {s} ಹಂತಗಳು; ದಾರಿಯಲ್ಲಿ {mx} ವರೆಗೆ ಏರುತ್ತದೆ.",
  "col.t2":"ನಿಯಮ: ಸಮವಾದರೆ ಅರ್ಧ; ಬೆಸವಾದರೆ 3 ರಿಂದ ಗುಣಿಸಿ 1 ಕೂಡಿಸು. ಪ್ರಯತ್ನಿಸಿದ ಎಲ್ಲ ಸಂಖ್ಯೆಗಳೂ 1 ತಲುಪಿವೆ, ಆದರೆ ಯಾವಾಗಲೂ ತಲುಪುತ್ತದೆ ಎಂದು ಯಾರೂ ಸಾಧಿಸಿಲ್ಲ (ಕೊಲಾಟ್ಜ್ ಊಹೆ).",
  "col.t3":"ಕೇಳಿ: 10 ಕ್ಕಿಂತ ಕಡಿಮೆಯ ಯಾವ ಆರಂಭಕ್ಕೆ ಹೆಚ್ಚು ಹಂತಗಳು? (9 ಕ್ಕೆ 19 ಹಂತಗಳು.)",
  "col.t4":"ತರಗತಿ ಆಟ: ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿ ಮುಂದಿನ ಸಂಖ್ಯೆ ಹೇಳುತ್ತಾರೆ; ಸರಪಳಿ ಯಾವಾಗಲೂ 4 → 2 → 1 ರಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.",
  "mag.t1":"ಪ್ರತಿ ಅಡ್ಡಸಾಲು, ಕಂಬಸಾಲು, ಕರ್ಣದ ಮೊತ್ತ {S}; ಮಧ್ಯದ ಮನೆ {c}.",
  "mag.t2":"ಮಾಂತ್ರಿಕ ಮೊತ್ತ = 3 × ಮಧ್ಯದ ಸಂಖ್ಯೆ, ಏಕೆಂದರೆ ಒಂಬತ್ತು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ 9 × ಮಧ್ಯದ ಸಂಖ್ಯೆ, ಮೂರು ಸಾಲುಗಳು ಅದನ್ನು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.",
  "mag.t3":"ಕೇಳಿ: ಪ್ರತಿ ಸಂಖ್ಯೆಗೆ 1 ಕೂಡಿಸಿದರೆ ಇನ್ನೂ ಮಾಂತ್ರಿಕವೇ? (ಹೌದು, ಮೊತ್ತ {S1} ಆಗುತ್ತದೆ.)",
  "mag.t4":"ಇತಿಹಾಸ: ಚೀನಾದ ಲೋ ಶು ಚೌಕ ಮತ್ತು ಭಾರತದ ಖಜುರಾಹೋದಲ್ಲಿ ಕೆತ್ತಿದ 4 × 4 ಚೌಂತೀಸಾ ಯಂತ್ರ 1000 ವರ್ಷಗಳಿಗಿಂತ ಹಳೆಯವು.",
  "con.t1":"{n} + … + {L} ({k} ಸಂಖ್ಯೆಗಳು) = {S}, ಅಂದರೆ {k} × ಮಧ್ಯದ ಬೆಲೆ {avg}.",
  "con.t2":"ಮೊತ್ತ {pe}: ಈ {k} ಸಂಖ್ಯೆಗಳಲ್ಲಿ {o} ಬೆಸ; ಬೆಸ ಸಂಖ್ಯೆಗಳು ಸಮ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಸಮ. ಅಕ್ಷರಗಳಿಂದ: 2a + 2b = 2(a + b) ಯಾವಾಗಲೂ ಸಮ.",
  "con.t3":"ಕೇಳಿ: 16 ಅನ್ನು ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತವಾಗಿ ಬರೆಯಬಹುದೇ? (ಇಲ್ಲ: 2 ರ ಘಾತಗಳನ್ನು ಎಂದಿಗೂ ಬರೆಯಲಾಗದು.)",
  "con.t4":"ಕ್ರೀಡಾಂಗಣ: ಮೊದಲ ಸಾಲಿನಲ್ಲಿ {n} ಆಸನಗಳು, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಒಂದು ಹೆಚ್ಚು; {k} ಸಾಲುಗಳಲ್ಲಿ {S} ಆಸನಗಳು.",
  "clk.t1":"{n} = {k} × {q} + {r}: ಭಾಗಲಬ್ಧ {q}, ಶೇಷ {r}.",
  "clk.t2":"ಶೇಷಗಳು {k} ರ ಚಕ್ರದಲ್ಲಿ ಸುತ್ತುತ್ತವೆ: 0, 1, …, {k1}, ಮತ್ತೆ 0, ಗಡಿಯಾರದ ಗಂಟೆಗಳಂತೆ.",
  "clk.t3":"ಕೇಳಿ: {k} ಸ್ಥಾನಗಳ ಗಡಿಯಾರದಲ್ಲಿ 0 ಇಂದ {n} ಹೆಜ್ಜೆ ಸಾಗಿದರೆ ಮುಳ್ಳು ಎಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ? ({r})",
  "clk.t3d":"ಕೇಳಿ: ಇಂದು ಸೋಮವಾರವಾದರೆ {n} ದಿನಗಳ ನಂತರ ಯಾವ ವಾರ? ({day})",
  "clk.t4":"ಕ್ಯಾಲೆಂಡರ್‌ಗಳು ಶೇಷ ಬಳಸುತ್ತವೆ: ಪ್ರತಿ ವರ್ಷ ಒಂದು ದಿನಾಂಕ ಒಂದು ವಾರ ಮುಂದೆ ಸರಿಯುತ್ತದೆ, ಫೆಬ್ರವರಿ 29 ರ ನಂತರ ಎರಡು.",
  "thk.t1":"{n} → × 2 = {a} → + {k2} = {b} → ÷ 2 = {c} → − {n} = {k}.",
  "thk.t2":"ಅಕ್ಷರದಿಂದ: x → 2x → 2x + {k2} → x + {k} → {k}. x ರದ್ದಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಯಾವ ಸಂಖ್ಯೆಯಿಂದ ಆರಂಭಿಸಿದರೂ ಉತ್ತರ {k}.",
  "thk.t3":"ಕೇಳಿ: '{k2} ಕೂಡಿಸು' ಬದಲು '10 ಕೂಡಿಸು' ಎಂದರೆ ಉತ್ತರ ಏನು? (5)",
  "thk.t4":"ಸಂಖ್ಯಾ ತಂತ್ರಗಳು ವೇಷ ಧರಿಸಿದ ಬೀಜಗಣಿತ: ರಹಸ್ಯ ಸಂಖ್ಯೆಯನ್ನು x ಎಂದು ಬರೆದರೆ ಅವು ಏಕೆ ಯಾವಾಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತವೆ ಎಂದು ತಿಳಿಯುತ್ತದೆ.",
  "pal.q1":"ಫಲಕದಲ್ಲಿ: {n} ಇಂದ ಆರಂಭಿಸಿ ಅಂಕಿಗಳನ್ನು ತಿರುಗಿಸಿ ಕೂಡಿಸಿ, ಪಾಲಿಂಡ್ರೋಮ್ ಸಿಗುವವರೆಗೆ.","pal.s1":"{p} ಎರಡೂ ಕಡೆಯಿಂದ ಒಂದೇ ರೀತಿ ಓದುತ್ತದೆ",
  "pal.a1":"{s} ಹಂತಗಳಲ್ಲಿ {p}","pal.a1x":"{s} ಹಂತಗಳಲ್ಲಿ ಪಾಲಿಂಡ್ರೋಮ್ ಇಲ್ಲ",
  "pal.q2":"{x} ಅನ್ನು ಒಮ್ಮೆ ತಿರುಗಿಸಿ ಕೂಡಿಸಿ. ಉತ್ತರ ಪಾಲಿಂಡ್ರೋಮ್ ಆಗಿದೆಯೇ?","pal.s2":"{y} ಎರಡೂ ಕಡೆಯಿಂದ ಒಂದೇ: ಹೌದು",
  "kap.q1":"ಫಲಕದಲ್ಲಿ: {n} ಗೆ ಕಾಪ್ರೇಕರ್ ವಿಧಾನವನ್ನು (4 ಅಂಕಿಗಳ ದೊಡ್ಡ − ಚಿಕ್ಕ ಕ್ರಮ) ಬದಲಾವಣೆ ನಿಲ್ಲುವವರೆಗೆ ಮಾಡಿ.","kap.a1":"{s} ಹಂತಗಳಲ್ಲಿ 6174",
  "kap.q2":"{x} ಗೆ ಕಾಪ್ರೇಕರ್ ವಿಧಾನದ ಒಂದು ಹಂತ ಮಾಡಿ.","kap.s2":"ದೊಡ್ಡ ಕ್ರಮ {b}, ಚಿಕ್ಕ ಕ್ರಮ {s}",
  "dig.q1":"ಫಲಕದಲ್ಲಿ: {n} ಯ ಅಂಕಿಗಳ ಮೊತ್ತ ಮತ್ತು ಅಂಕೀಯ ಮೂಲ ಕಂಡುಹಿಡಿಯಿರಿ. ಅದನ್ನು 3 ಭಾಗಿಸುತ್ತದೆಯೇ? 9?","dig.s1":"ಅಂಕೀಯ ಮೂಲ = {dr}",
  "dig.a1":"ಅಂಕಿಗಳ ಮೊತ್ತ {ds}, ಅಂಕೀಯ ಮೂಲ {dr}; ÷ 3: {d3}, ÷ 9: {d9}",
  "dig.q2":"ಅಂಕಿಗಳ ಮೊತ್ತದ ಪರೀಕ್ಷೆ ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು {x} ಮೂಲಕ ತೋರಿಸಿ: 9 ರಿಂದ ಭಾಗಿಸಿದರೆ ಶೇಷ ಎಷ್ಟು?","dig.s2":"a × 99 ಮತ್ತು b × 9 ಗಳು 9 ರ ಅಪವರ್ತ್ಯಗಳು, ಆದ್ದರಿಂದ ಶೇಷ {s} ಇಂದ ಬರುತ್ತದೆ","dig.a2":"ಶೇಷ {r}",
  "col.q1":"ಫಲಕದಲ್ಲಿ: {n} ಇಂದ ಆರಂಭಿಸಿ; ಸಮವನ್ನು ಅರ್ಧ, ಬೆಸಕ್ಕೆ 3n + 1. 1 ತಲುಪಲು ಎಷ್ಟು ಹಂತಗಳು, ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು?","col.s1":"ಸಮ → ÷ 2;  ಬೆಸ → × 3 + 1",
  "col.a1":"{s} ಹಂತಗಳು, ಗರಿಷ್ಠ {mx}","col.q2":"{x} ಇಂದ 1 ರವರೆಗೆ ಕೊಲಾಟ್ಜ್ ಸರಪಳಿ ಬರೆಯಿರಿ.",
  "mag.q1":"ಫಲಕದಲ್ಲಿ: 3 × 3 ಮಾಂತ್ರಿಕ ಚೌಕದಲ್ಲಿ {n}, {n} + {k}, {n} + 2 × {k}, … (ಒಂಬತ್ತು ಸಂಖ್ಯೆಗಳು) ಇವೆ. ಮಧ್ಯದ ಸಂಖ್ಯೆ ಮತ್ತು ಮಾಂತ್ರಿಕ ಮೊತ್ತ ಎಷ್ಟು?",
  "mag.s1":"ಮಧ್ಯದ ಮನೆ ನಡುವಿನ (5ನೇ) ಸಂಖ್ಯೆ: {n} + 4 × {k} = {c}","mag.a1":"ಮಧ್ಯ {c}, ಮಾಂತ್ರಿಕ ಮೊತ್ತ {S}",
  "mag.q2":"ಮನೆಗಳ ಸಾಲಿನಲ್ಲಿ {row} ಇವೆ. ನೆರೆಯ ಮನೆಗಳಿಗಿಂತ ದೊಡ್ಡದು ಸೂಪರ್ ಮನೆ. ಯಾವುವು ಸೂಪರ್ ಮನೆಗಳು?","mag.s2":"ಪ್ರತಿ ಮನೆಯನ್ನು ಪಕ್ಕದ ಮನೆಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "con.q1":"ಫಲಕದಲ್ಲಿ: {n} ಇಂದ ಆರಂಭವಾಗುವ {k} ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸಿ.","con.s1":"ಮೊದಲ ಮತ್ತು ಕೊನೆಯದನ್ನು ಜೋಡಿಸಿ: {n} + {L}, ಪ್ರತಿ ಜೋಡಿಗೂ ಇದೇ",
  "con.q2":"{x} ಅನ್ನು ಎರಡು ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತವಾಗಿ ಬರೆಯಿರಿ.","con.s2":"{x} ಬೆಸ, ಆದ್ದರಿಂದ {x} = a + (a + 1)",
  "clk.q1":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು {k} ಇಂದ ಭಾಗಿಸಿ. ಭಾಗಲಬ್ಧ ಮತ್ತು ಶೇಷ ಎಷ್ಟು?","clk.s1":"{q} ಪೂರ್ಣ ಸುತ್ತುಗಳು, ನಂತರ ಇನ್ನೂ {r} ಹೆಜ್ಜೆಗಳು",
  "clk.a1":"ಭಾಗಲಬ್ಧ {q}, ಶೇಷ {r}","clk.q1d":"ಫಲಕದಲ್ಲಿ: ಇಂದು ಸೋಮವಾರ. {n} ದಿನಗಳ ನಂತರ ವಾರದ ಯಾವ ದಿನ? (ವಾರಕ್ಕೆ {k} ದಿನಗಳು)",
  "clk.a1d":"{q} ವಾರಗಳು ಮತ್ತು {r} ದಿನಗಳು: {d}",
  "clk.q2":"ಆಟ: ಇಬ್ಬರು 1 ಇಂದ ಎಣಿಸುತ್ತಾರೆ, ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮ ಸರದಿಯಲ್ಲಿ 1, 2 ಅಥವಾ 3 ಸಂಖ್ಯೆ ಹೇಳುತ್ತಾರೆ. {T} ಹೇಳಿದವರು ಗೆಲ್ಲುತ್ತಾರೆ. ಮೊದಲ ಆಟಗಾರ ಎಷ್ಟು ಸಂಖ್ಯೆ ಹೇಳಬೇಕು?",
  "clk.s2a":"{a}, {b} ಮತ್ತು {T} ಹೇಳುವುದೇ ಗುರಿ: ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ 4 ರ ಅಂತರ ಬಿಡಿ","clk.a2":"ಮೊದಲು {s} ಹೇಳಿ, ನಂತರ ಪ್ರತಿ ಸುತ್ತಿನ ಮೊತ್ತ 4 ಆಗುವಂತೆ ಮಾಡಿ",
  "thk.q1":"ಫಲಕದಲ್ಲಿ: {n} ಊಹಿಸಿ. ಅದನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ, {k2} ಕೂಡಿಸಿ, ಅರ್ಧ ಮಾಡಿ, ಊಹಿಸಿದ ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯಿರಿ. ಏನು ಉಳಿಯುತ್ತದೆ, ಏಕೆ?",
  "thk.s1":"x ಇಂದ: 2x + {k2} → x + {k} → {k}","thk.a1":"{k}, ಸಂಖ್ಯೆ ಯಾವುದೇ ಇರಲಿ",
  "thk.q2":"ಸಂಖ್ಯಾ ಪಿರಮಿಡ್: ಕೆಳಗಿನ ಸಾಲು {a}, {b}, {c}. ಪ್ರತಿ ಮನೆ ಕೆಳಗಿನ ಎರಡು ಮನೆಗಳ ಮೊತ್ತ. ತುದಿಯಲ್ಲಿ ಏನು?","thk.s2":"ತುದಿ = a + 2b + c, ಏಕೆಂದರೆ ಮಧ್ಯದ ಸಂಖ್ಯೆ ಎರಡು ಬಾರಿ ಸೇರುತ್ತದೆ",
  "q3":"ಕೂಡಿಸದೆ ಹೇಳಿ: {a} + {b} + {c} ಬೆಸವೇ ಸಮವೇ?","s3a":"ಬೆಸ ಸಂಖ್ಯೆಗಳನ್ನು ಎಣಿಸಿ: {o}","s3o":"ಬೆಸ ಸಂಖ್ಯೆಗಳು ಬೆಸ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಬೆಸ","s3e":"ಬೆಸ ಸಂಖ್ಯೆಗಳು ಸಮ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಸಮ",
  "q4":"ಅಂಕಿ ಒಗಟು: ಎರಡೂ ಮನೆಗಳಲ್ಲಿ ಒಂದೇ ಅಂಕಿ. {a}□ + □{b} = {s}. ಅಂಕಿ ಕಂಡುಹಿಡಿಯಿರಿ.","a4":"□ = {d}: {x} + {y}",
  "c.steps":"{s} ಹಂತಗಳು","c.pal":"ಪಾಲಿಂಡ್ರೋಮ್ ✓","c.none":"ಇನ್ನೂ ಬಂದಿಲ್ಲ","c.kap":"ಕಾಪ್ರೇಕರ್ ಸ್ಥಿರಾಂಕ","c.rep":"ಎಲ್ಲ ಅಂಕಿಗಳು ಒಂದೇ",
  "c.root":"ಅಂಕೀಯ ಮೂಲ","c.top":"ಗರಿಷ್ಠ {m}","c.now":"ಈಗ {v}","c.sum":"ಪ್ರತಿ ರೇಖೆಯ ಮೊತ್ತ {S}","c.lap":"{q} ಪೂರ್ಣ ಸುತ್ತು, ಶೇಷ {r}","c.day":"ದಿನ: {d}","c.always":"ಯಾವಾಗಲೂ {k}, ಯಾವುದೇ x",
  "sw.m0a":"ಒಂದು ಕಾರಿನ ದೂರ ಮೀಟರ್ (ಓಡೋಮೀಟರ್) {n} ತೋರಿಸುತ್ತದೆ. ಅಂಕಿಗಳನ್ನು ತಿರುಗಿಸಿ ಬರೆದು ಕೂಡಿಸಿ, ಮತ್ತೆ ಮತ್ತೆ, ಸಂಖ್ಯೆ ಎರಡೂ ಕಡೆಯಿಂದ ಒಂದೇ ರೀತಿ ಓದುವವರೆಗೆ.",
  "sw.m0g":"ಆರಂಭ {n}. ಅಂಕಿಗಳನ್ನು ತಿರುಗಿಸಿ ಬರೆದು ಕೂಡಿಸಿ, ಎರಡೂ ಕಡೆಯಿಂದ ಒಂದೇ ರೀತಿ ಓದುವವರೆಗೆ.",
  "sw.m0idea":"<b>ಪಾಲಿಂಡ್ರೋಮ್</b> ಮುಂದಿನಿಂದ ಮತ್ತು ಹಿಂದಿನಿಂದ ಒಂದೇ ರೀತಿ ಓದುತ್ತದೆ, 121 ಅಥವಾ 4884 ರಂತೆ.",
  "sw.m0same":"{n} ಈಗಾಗಲೇ ಎರಡೂ ಕಡೆಯಿಂದ ಒಂದೇ ರೀತಿ ಓದುತ್ತದೆ: ಹಂತಗಳು ಬೇಕಿಲ್ಲ.",
  "sw.m0ok1":"ಹಂತಗಳು {s} ನಂತರ ಪಾಲಿಂಡ್ರೋಮ್ <b>{res}</b>.",
  "sw.m0okN":"ಹಂತಗಳು {s} ನಂತರ ಪಾಲಿಂಡ್ರೋಮ್ <b>{res}</b>.",
  "sw.m0no":"ಹಂತಗಳು {s} ನಂತರವೂ ಪಾಲಿಂಡ್ರೋಮ್ ಬರಲಿಲ್ಲ. 196 ರಂತಹ ಕೆಲವು ಸಂಖ್ಯೆಗಳು ಎಂದಿಗೂ ಅದನ್ನು ತಲುಪಿದ್ದು ಕಂಡುಬಂದಿಲ್ಲ.",
  "sw.m0try":"ಪ್ರಯತ್ನಿಸಿ: 89 ರಿಂದ ಆರಂಭಿಸಿ. ಅದಕ್ಕೆ 24 ಹಂತಗಳು ಬೇಕು.",
  "sw.m1a":"ಒಂದು ಬಸ್ಸಿನ ನಂಬರ್ ಪ್ಲೇಟ್‌ನಲ್ಲಿ {n} ಇದೆ. ಅದರ 4 ಅಂಕಿಗಳಿಂದ ಕಾಪ್ರೇಕರ್ ಆಟ ಆಡಿ.",
  "sw.m1g":"{d} (4 ಅಂಕಿಗಳು) ಬಳಸಿ ಕಾಪ್ರೇಕರ್ ಆಟ ಆಡಿ.",
  "sw.m1rule":"ಆಟ: ಅಂಕಿಗಳನ್ನು <b>ದೊಡ್ಡದು ಮೊದಲು</b> ಬರುವಂತೆ, ನಂತರ <b>ಚಿಕ್ಕದು ಮೊದಲು</b> ಬರುವಂತೆ ಜೋಡಿಸಿ, ಒಂದರಿಂದ ಇನ್ನೊಂದನ್ನು ಕಳೆಯಿರಿ. ಉತ್ತರದೊಂದಿಗೆ ಮತ್ತೆ ಮಾಡಿ.",
  "sw.m1rep":"{d} ಎಂಬುದರ ಎಲ್ಲಾ ಅಂಕಿಗಳೂ ಒಂದೇ, ಆದ್ದರಿಂದ ದೊಡ್ಡದು − ಚಿಕ್ಕದು = 0 ಮತ್ತು ಆಟ ನಿಲ್ಲುತ್ತದೆ.",
  "sw.m1repTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಅಂಕಿಯನ್ನು ಬದಲಿಸಿ. ಈಗ ಅದು 6174 ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.",
  "sw.m1end1":"ಹಂತಗಳು {s} ನಂತರ ಅದು <b>6174</b> ತಲುಪಿ ಅಲ್ಲೇ ಉಳಿಯುತ್ತದೆ (7641 − 1467 = 6174). ಕನಿಷ್ಠ ಎರಡು ಬೇರೆ ಅಂಕಿಗಳಿರುವ ಪ್ರತಿ 4 ಅಂಕಿಯ ಸಂಖ್ಯೆಯೂ ಹೀಗೆಯೇ ಮಾಡುತ್ತದೆ.",
  "sw.m1endN":"ಹಂತಗಳು {s} ನಂತರ ಅದು <b>6174</b> ತಲುಪಿ ಅಲ್ಲೇ ಉಳಿಯುತ್ತದೆ (7641 − 1467 = 6174). ಕನಿಷ್ಠ ಎರಡು ಬೇರೆ ಅಂಕಿಗಳಿರುವ ಪ್ರತಿ 4 ಅಂಕಿಯ ಸಂಖ್ಯೆಯೂ ಹೀಗೆಯೇ ಮಾಡುತ್ತದೆ.",
  "sw.m1try":"ಪ್ರಯತ್ನಿಸಿ: ಈ ವರ್ಷದ ಸಂಖ್ಯೆ ಬಳಸಿ. ಅದೂ 6174 ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.",
  "sw.m2a":"ಒಬ್ಬ ವ್ಯಾಪಾರಿಯ ಬಳಿ ಇರುವ ಮಾವಿನಹಣ್ಣುಗಳು {n}; ಅವನ್ನು 9 ರಂತೆ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ತುಂಬಬೇಕು. ನಿಖರವಾಗಿ ಹಿಡಿಸುತ್ತವೆಯೇ?",
  "sw.m2g":"ಸಂಖ್ಯೆ {n} ತೆಗೆದುಕೊಳ್ಳಿ.",
  "sw.m2idea":"<b>ಅಂಕಿಗಳ ಮೊತ್ತ</b> ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಒಂದು ಸಂಖ್ಯೆ 3 (ಅಥವಾ 9) ರಿಂದ ನಿಖರವಾಗಿ ಭಾಗವಾಗುವುದು ಅದರ ಅಂಕಿಗಳ ಮೊತ್ತ ಭಾಗವಾದಾಗ ಮಾತ್ರ, ಏಕೆಂದರೆ 10, 100, 1000 ಪ್ರತಿಯೊಂದೂ 9 ರ ಒಂದು ಅಪವರ್ತ್ಯಕ್ಕಿಂತ 1 ಹೆಚ್ಚು.",
  "sw.m2sum":"{dg} = {ds}.",
  "sw.m2sumR":"{dg} = {ds}, ಮತ್ತೆ ಕೂಡಿಸಿದರೆ ಕೊನೆಗೆ <b>{dr}</b>.",
  "sw.yes":"ಹೌದು",
  "sw.no":"ಇಲ್ಲ",
  "sw.crate1":"ತುಂಬಿದ ಪೆಟ್ಟಿಗೆಗಳು {q}",
  "sw.crateN":"ತುಂಬಿದ ಪೆಟ್ಟಿಗೆಗಳು {q}",
  "sw.m2div":"3 ರಿಂದ ಭಾಗವಾಗುತ್ತದೆಯೇ: <b>{y3}</b>. 9 ರಿಂದ: <b>{y9}</b>. {n} = 9 × {q9} + {r9}, ಆದ್ದರಿಂದ {cr}, ಉಳಿದವು {r9}.",
  "sw.m2try":"ಪ್ರಯತ್ನಿಸಿ: n ಗೆ 9 ಸೇರಿಸಿ. ಅಂಕೀಯ ಮೂಲ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "sw.m3a":"ತರಗತಿಯ ಆಟ: ಆರಂಭ {n}. ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿ ನಿಯಮದಂತೆ ಮುಂದಿನ ಸಂಖ್ಯೆ ಹೇಳುತ್ತಾರೆ.",
  "sw.m3g":"ಆರಂಭ {n}.",
  "sw.m3rule":"ನಿಯಮ: ಸಂಖ್ಯೆ <b>ಸಮ</b> ಆದರೆ ಅರ್ಧ ಮಾಡಿ; <b>ಬೆಸ</b> ಆದರೆ 3 ರಿಂದ ಗುಣಿಸಿ 1 ಸೇರಿಸಿ. ಇದು ಯಾವಾಗಲೂ 1 ತಲುಪುತ್ತದೆ ಎಂದು ಯಾರೂ ಸಾಬೀತುಪಡಿಸಿಲ್ಲ, ಆದರೆ ಇದುವರೆಗೆ ಪ್ರಯತ್ನಿಸಿದ ಪ್ರತಿ ಸಂಖ್ಯೆಯೂ ತಲುಪಿದೆ.",
  "sw.becomes":"(→ ಎಂದರೆ \"ಆಗುತ್ತದೆ\")",
  "sw.m3one":"ಇದು 1 ರಿಂದಲೇ ಆರಂಭವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ 0 ಹಂತಗಳು.",
  "sw.m3reach1":"<b>ಹಂತಗಳು {s}</b> ನಂತರ ಇದು 1 ತಲುಪುತ್ತದೆ; ನಡುವೆ ಗರಿಷ್ಠ {mx} ವರೆಗೆ ಏರುತ್ತದೆ.",
  "sw.m3reachN":"<b>ಹಂತಗಳು {s}</b> ನಂತರ ಇದು 1 ತಲುಪುತ್ತದೆ; ನಡುವೆ ಗರಿಷ್ಠ {mx} ವರೆಗೆ ಏರುತ್ತದೆ.",
  "sw.m3try":"ಪ್ರಯತ್ನಿಸಿ: 27 ರಿಂದ ಆರಂಭಿಸಿ. ಕೆಳಗೆ ಬರುವ ಮೊದಲು ಅದು 9,000 ದಾಟಿ ಏರುತ್ತದೆ.",
  "sw.m4a":"ಒಂದು 3 × 3 ಒಗಟು ಒಂಬತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸುತ್ತದೆ: {n}, {n1}, {n2}, … ಪ್ರತಿ ಬಾರಿ {k} ಏರುತ್ತಾ.",
  "sw.m4g":"{n}, {n1}, {n2}, … (ಹಂತ {k}) ಬಳಸಿ ಒಂದು 3 × 3 ಮಾಂತ್ರಿಕ ಚೌಕ.",
  "sw.m4idea":"<b>ಮಾಂತ್ರಿಕ ಚೌಕದಲ್ಲಿ</b> ಪ್ರತಿ ಅಡ್ಡಸಾಲು, ಕಂಬಸಾಲು ಮತ್ತು ಕರ್ಣದ ಮೊತ್ತ ಒಂದೇ <b>ಮಾಂತ್ರಿಕ ಮೊತ್ತ</b>.",
  "sw.m4c":"ನಡುವಿನ ಮನೆ ನಡುವಿನ (5ನೇ) ಸಂಖ್ಯೆ: {n} + 4 × {k} = <b>{c}</b>.",
  "sw.m4s":"ಮಾಂತ್ರಿಕ ಮೊತ್ತ = 3 × ನಡುವಿನ ಸಂಖ್ಯೆ = <b>{S}</b>, ಏಕೆಂದರೆ ಮೂರು ಸಾಲುಗಳು ಒಂಬತ್ತು ಸಂಖ್ಯೆಗಳ ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.",
  "sw.m4try":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು 1 ಹೆಚ್ಚಿಸಿ. ಪ್ರತಿ ಸಾಲೂ ಇನ್ನೂ ಹೊಂದುತ್ತದೆ; ಮೊತ್ತ 3 ಹೆಚ್ಚುತ್ತದೆ.",
  "sw.m5a":"ಒಂದು ಕ್ರೀಡಾಂಗಣದ ಮೊದಲ ಸಾಲಿನಲ್ಲಿ ಆಸನಗಳು {n}, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಒಂದು ಹೆಚ್ಚು. ಒಟ್ಟು ಸಾಲುಗಳು {k}.",
  "sw.m5g":"ಸತತ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸಿ (ಸಂಖ್ಯೆಗಳ ಎಣಿಕೆ {k}): {n} + {n1} + … + {L}.",
  "sw.m5idea":"<b>ಕ್ರಮಾಗತ</b> ಸಂಖ್ಯೆಗಳು ಒಂದರ ನಂತರ ಒಂದು ಬರುತ್ತವೆ. ಮೊದಲನೆಯದನ್ನು ಕೊನೆಯದರೊಂದಿಗೆ ಜೋಡಿಸಿ: ಪ್ರತಿ ಜೋಡಿಯ ಮೊತ್ತ ಒಂದೇ.",
  "sw.m5sum":"ಮೊತ್ತ = {k} × ({n} + {L}) ÷ 2 = <b>{S}</b>. ಇದು ನಡುವಿನ ಬೆಲೆ {avg} ಎಂಬುದರ {k} ಪಟ್ಟು.",
  "sw.m5ev1":"ಇದು <b>ಸಮ</b>: ಇದರಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಗಳು {o}; ಬೆಸ ಸಂಖ್ಯೆಗಳು ಸಮ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಸಮ.",
  "sw.m5evN":"ಇದು <b>ಸಮ</b>: ಇದರಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಗಳು {o}; ಬೆಸ ಸಂಖ್ಯೆಗಳು ಸಮ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಸಮ.",
  "sw.m5od1":"ಇದು <b>ಬೆಸ</b>: ಇದರಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಗಳು {o}; ಬೆಸ ಸಂಖ್ಯೆಗಳು ಬೆಸ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಬೆಸ.",
  "sw.m5odN":"ಇದು <b>ಬೆಸ</b>: ಇದರಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಗಳು {o}; ಬೆಸ ಸಂಖ್ಯೆಗಳು ಬೆಸ ಎಣಿಕೆಯಲ್ಲಿದ್ದರೆ ಮೊತ್ತ ಬೆಸ.",
  "sw.m5try":"ಪ್ರಯತ್ನಿಸಿ: ಇನ್ನೊಂದು ಸಾಲು ಸೇರಿಸಿ. ಮೊತ್ತ ಮುಂದಿನ ಸಂಖ್ಯೆಯಷ್ಟು ಹೆಚ್ಚುತ್ತದೆ.",
  "sw.m6a":"ಇಂದು ಸೋಮವಾರ. ಇನ್ನು {n} ದಿನಗಳ ನಂತರ ಯಾವ ದಿನ?",
  "sw.m6g":"{n} ಎಂಬುದನ್ನು {k} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.",
  "sw.m6idea":"<b>ಶೇಷ</b> ಎಂದರೆ ಪೂರ್ಣ ಗುಂಪುಗಳನ್ನು ಮಾಡಿದ ನಂತರ ಉಳಿಯುವುದು. ಶೇಷಗಳು ಗಡಿಯಾರದಂತೆ ಸುತ್ತುತ್ತವೆ: 0, 1, …, {k1}, ನಂತರ ಮತ್ತೆ 0.",
  "sw.grp1":"ಪೂರ್ಣ ಗುಂಪುಗಳು {q}",
  "sw.grpN":"ಪೂರ್ಣ ಗುಂಪುಗಳು {q}",
  "sw.wk1":"ಪೂರ್ಣ ವಾರಗಳು {q}",
  "sw.wkN":"ಪೂರ್ಣ ವಾರಗಳು {q}",
  "sw.dy1":"ಉಳಿದ ದಿನಗಳು {r}",
  "sw.dyN":"ಉಳಿದ ದಿನಗಳು {r}",
  "sw.m6res":"{n} = {k} × {q} + {r}: {grp} (ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ {k}), <b>ಉಳಿದವು {r}</b>.",
  "sw.m6week":"{wk}: ಮತ್ತೆ ಸೋಮವಾರ. {dy}: ತಲುಪುವುದು <b>{day}</b>.",
  "sw.m6try":"ಪ್ರಯತ್ನಿಸಿ: n ಗೆ ನಿಖರವಾಗಿ k ಸೇರಿಸಿ. ಶೇಷ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "sw.m7a":"ಒಂದು ಜಾದೂ ತಂತ್ರ: ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಯೋಚಿಸಿ (ಇಲ್ಲಿ {n}). ಅದನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ, {k2} ಸೇರಿಸಿ, ಅರ್ಧ ಮಾಡಿ, ನಂತರ ನಿಮ್ಮ ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯಿರಿ.",
  "sw.m7g":"{n} ಯೋಚಿಸಿ: ಇಮ್ಮಡಿ ಮಾಡಿ, {k2} ಸೇರಿಸಿ, ಅರ್ಧ ಮಾಡಿ, {n} ಕಳೆಯಿರಿ.",
  "sw.m7why":"ಇದು ಯಾವಾಗಲೂ ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ರಹಸ್ಯ ಸಂಖ್ಯೆಯನ್ನು x ಎನ್ನಿ (\"ಯಾವುದೇ ಸಂಖ್ಯೆ\"ಗೆ ಒಂದು ಅಕ್ಷರ). x → 2x → 2x + {k2} → x + {k} → {k}. x <b>ರದ್ದಾಗುತ್ತದೆ</b>.",
  "sw.m7always":"ಆದ್ದರಿಂದ ನೀವು ಯಾವ ಸಂಖ್ಯೆ ಯೋಚಿಸಿದರೂ ಉತ್ತರ ಯಾವಾಗಲೂ <b>{k}</b>.",
  "sw.m7try":"ಪ್ರಯತ್ನಿಸಿ: n ಬದಲಿಸಿ. ಉತ್ತರ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "sw.m8a":"2 ಅಂಕಿಯ ಸಂಖ್ಯೆಗಳ ಒಂದು 4 × 6 ಜಾಲ. <b>ಸೂಪರ್ ಮನೆ</b> ತನ್ನ ಪ್ರತಿ ನೆರೆಯ ಮನೆಗಿಂತ (ಎಡ, ಬಲ, ಮೇಲೆ, ಕೆಳಗೆ) ದೊಡ್ಡದು.",
  "sw.m8b":"ಪ್ರತಿ ಮನೆಯನ್ನು ಅದರ ಬದಿಗಳನ್ನು ಮುಟ್ಟುವ ಮನೆಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  "sw.m8c":"ಈ ಜಾಲದಲ್ಲಿ ಸೂಪರ್ ಮನೆಗಳು <b>{cnt}</b>: {list}. ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ {mx} ಯಾವಾಗಲೂ ಒಂದು ಸೂಪರ್ ಮನೆ.",
  "sw.m8d":"ಎರಡು ಸೂಪರ್ ಮನೆಗಳು ಎಂದಿಗೂ ಮುಟ್ಟಲಾರವು: ಹಾಗಾದರೆ ಒಂದು ಇನ್ನೊಂದಕ್ಕಿಂತ ದೊಡ್ಡದಾಗಿರಬೇಕು.",
  "sw.m8try":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ಜಾಲಕ್ಕಾಗಿ n ಬದಲಿಸಿ, ಮತ್ತೆ ಎಣಿಸಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example (each example opens its own game); npw = route boost; m0…m7 = game words read by parse
kw:{
  en:{law:["number play","palindrome","kaprekar","6174","collatz","magic square","digit sum","digital root","consecutive number","think of a number","number trick","number pyramid","cryptarithm","supercell","game of 21"],
    ex:{odo:["palindrome","reverse and add","odometer"],plate:["kaprekar","6174","number plate"],crates:["digit sum","digital root","crates"],game:["collatz","3n + 1","3n+1","hailstone"],
      puzzle:["supercell", "super cell","magic square","lo shu","magic sum"],stadium:["consecutive","stadium","seats"],calendar:["calendar","day of the week","days after","clock arithmetic"],trick:["think of a number","number trick","magic trick"]},
    param:{n:["number"]},
    npw:["supercell", "super cell","palindrome","kaprekar","collatz","magic square","digit sum","digital root","think of a number","consecutive numbers","sum of consecutive","day of the week","number pyramid","cryptarithm"],
    m0:["palindrome","reverse and add"],m1:["kaprekar","6174"],m2:["digit sum","digital root"],m3:["collatz","3n + 1","3n+1","hailstone"],m4:["magic square","lo shu"],m5:["consecutive"],m6:["day of the week","days after","calendar","clock arithmetic"],m8:["supercell", "super cell"],m7:["think of a number","number trick"]},
  es:{law:["juego numérico","juegos con números","palíndromo","kaprekar","collatz","cuadrado mágico","suma de cifras","raíz digital","números consecutivos","piensa un número"],
    ex:{odo:["palíndromo","invierte y suma","cuentakilómetros"],plate:["kaprekar","matrícula"],crates:["suma de cifras","cajas de mangos"],game:["collatz"],puzzle:["supercasilla", "superceldas","cuadrado mágico"],stadium:["consecutivos","estadio","asientos"],calendar:["calendario","día de la semana"],trick:["piensa un número","truco"]},
    param:{n:["número"]},
    npw:["supercasilla", "superceldas","palíndromo","kaprekar","collatz","cuadrado mágico","suma de cifras","piensa un número","consecutivos","día de la semana"],
    m0:["palíndromo","invierte y suma"],m1:["kaprekar"],m2:["suma de cifras","raíz digital"],m3:["collatz"],m4:["cuadrado mágico"],m5:["consecutivos"],m6:["día de la semana","calendario"],m8:["supercasilla", "superceldas"],m7:["piensa un número"]},
  hi:{law:["संख्याओं का खेल","कापरेकर","कोलात्ज़","जादुई वर्ग","अंकों का योग","अंकीय मूल","क्रमागत संख्या","संख्या सोच"],
    ex:{odo:["पैलिंड्रोम","उलटकर जोड़","ओडोमीटर"],plate:["कापरेकर","नंबर प्लेट"],crates:["अंकों का योग","पेटि"],game:["कोलात्ज़"],puzzle:["सुपरसेल", "सुपर खाना","जादुई वर्ग"],stadium:["क्रमागत","स्टेडियम","सीट"],calendar:["कैलेंडर","कौन सा दिन","सप्ताह का दिन"],trick:["संख्या सोच","तरकीब"]},
    param:{n:["संख्या"]},
    npw:["सुपरसेल", "सुपर खाना","कापरेकर","कोलात्ज़","जादुई वर्ग","अंकों का योग","संख्या सोच","क्रमागत"],
    m0:["पैलिंड्रोम","उलटकर जोड़"],m1:["कापरेकर"],m2:["अंकों का योग","अंकीय मूल"],m3:["कोलात्ज़"],m4:["जादुई वर्ग"],m5:["क्रमागत"],m6:["कैलेंडर","कौन सा दिन"],m8:["सुपरसेल", "सुपर खाना"],m7:["संख्या सोच"]},
  te:{law:["సంఖ్యలతో ఆట","కాప్రేకర్","కొలాట్జ్","మాయా చదర","అంకెల మొత్త","అంకీయ మూల","వరుస సంఖ్య","సంఖ్యను ఊహించు"],
    ex:{odo:["పాలిండ్రోమ్","తిప్పి కూడ","ఓడోమీటర్"],plate:["కాప్రేకర్","నంబర్ ప్లేట్"],crates:["అంకెల మొత్త","పెట్టె"],game:["కొలాట్జ్"],puzzle:["సూపర్ గడి", "సూపర్ గడులు","మాయా చదర"],stadium:["వరుస సంఖ్య","స్టేడియం","సీట్ల"],calendar:["క్యాలెండర్","ఏ వారం","ఏ రోజు"],trick:["సంఖ్యను ఊహించు","ట్రిక్"]},
    param:{n:["సంఖ్య"]},
    npw:["సూపర్ గడి", "సూపర్ గడులు","కాప్రేకర్","కొలాట్జ్","మాయా చదర","అంకెల మొత్త","సంఖ్యను ఊహించు","వరుస సంఖ్యల మొత్త"],
    m0:["పాలిండ్రోమ్","తిప్పి కూడ"],m1:["కాప్రేకర్"],m2:["అంకెల మొత్త","అంకీయ మూల"],m3:["కొలాట్జ్"],m4:["మాయా చదర"],m5:["వరుస సంఖ్య"],m6:["క్యాలెండర్","ఏ వారం"],m8:["సూపర్ గడి", "సూపర్ గడులు"],m7:["సంఖ్యను ఊహించు"]},
  ta:{law:["எண் விளையாட்டு","இருபுறச் சம எண்","பாலிண்ட்ரோம்","காப்ரேகர்","கொலாட்ஸ்","மாய சதுர","மாயச் சதுர","இலக்கக் கூட்டு","இலக்க மூல","தொடர் எண்","எண்ணை நினை"],
    ex:{odo:["பாலிண்ட்ரோம்","இருபுறச் சம","திருப்பிக் கூட்டு","ஓடோமீட்டர்"],plate:["காப்ரேகர்","எண் பலகை"],crates:["இலக்கக் கூட்டு","மாம்பழப் பெட்டி"],game:["கொலாட்ஸ்"],puzzle:["சூப்பர் கட்டம்", "சூப்பர் கட்ட","மாய சதுர","மாயச் சதுர"],stadium:["தொடர் எண்","அரங்க","இருக்கை"],calendar:["நாட்காட்டி","என்ன கிழமை"],trick:["எண்ணை நினை","தந்திர"]},
    param:{n:["எண்"]},
    npw:["சூப்பர் கட்டம்", "சூப்பர் கட்ட","பாலிண்ட்ரோம்","இருபுறச் சம","காப்ரேகர்","கொலாட்ஸ்","மாய சதுர","மாயச் சதுர","இலக்கக் கூட்டு","எண்ணை நினை","தொடர் எண்"],
    m0:["பாலிண்ட்ரோம்","இருபுறச் சம","திருப்பிக் கூட்டு"],m1:["காப்ரேகர்"],m2:["இலக்கக் கூட்டு","இலக்க மூல"],m3:["கொலாட்ஸ்"],m4:["மாய சதுர","மாயச் சதுர"],m5:["தொடர் எண்"],m6:["நாட்காட்டி","என்ன கிழமை"],m8:["சூப்பர் கட்டம்", "சூப்பர் கட்ட"],m7:["எண்ணை நினை"]},
  kn:{law:["ಸಂಖ್ಯೆಗಳ ಆಟ","ಪಾಲಿಂಡ್ರೋಮ್","ಕಾಪ್ರೇಕರ್","ಕೊಲಾಟ್ಜ್","ಮಾಂತ್ರಿಕ ಚೌಕ","ಅಂಕಿಗಳ ಮೊತ್ತ","ಅಂಕೀಯ ಮೂಲ","ಕ್ರಮಾಗತ ಸಂಖ್ಯೆ","ಸಂಖ್ಯೆಯನ್ನು ಊಹಿಸು","ಸಂಖ್ಯೆ ಊಹಿಸು"],
    ex:{odo:["ಪಾಲಿಂಡ್ರೋಮ್","ತಿರುಗಿಸಿ ಕೂಡಿಸ","ಓಡೋಮೀಟರ್"],plate:["ಕಾಪ್ರೇಕರ್","ನಂಬರ್ ಪ್ಲೇಟ್"],crates:["ಅಂಕಿಗಳ ಮೊತ್ತ","ಪೆಟ್ಟಿಗೆ"],game:["ಕೊಲಾಟ್ಜ್"],puzzle:["ಸೂಪರ್ ಮನೆ", "ಸೂಪರ್ ಮನೆಗಳು","ಮಾಂತ್ರಿಕ ಚೌಕ"],stadium:["ಕ್ರಮಾಗತ","ಕ್ರೀಡಾಂಗಣ","ಆಸನ"],calendar:["ಕ್ಯಾಲೆಂಡರ್","ಯಾವ ವಾರ","ಯಾವ ದಿನ"],trick:["ಸಂಖ್ಯೆಯನ್ನು ಊಹಿಸು","ಸಂಖ್ಯೆ ಊಹಿಸು","ತಂತ್ರ"]},
    param:{n:["ಸಂಖ್ಯೆ"]},
    npw:["ಸೂಪರ್ ಮನೆ", "ಸೂಪರ್ ಮನೆಗಳು","ಪಾಲಿಂಡ್ರೋಮ್","ಕಾಪ್ರೇಕರ್","ಕೊಲಾಟ್ಜ್","ಮಾಂತ್ರಿಕ ಚೌಕ","ಅಂಕಿಗಳ ಮೊತ್ತ","ಸಂಖ್ಯೆಯನ್ನು ಊಹಿಸು","ಕ್ರಮಾಗತ"],
    m0:["ಪಾಲಿಂಡ್ರೋಮ್","ತಿರುಗಿಸಿ ಕೂಡಿಸ"],m1:["ಕಾಪ್ರೇಕರ್"],m2:["ಅಂಕಿಗಳ ಮೊತ್ತ","ಅಂಕೀಯ ಮೂಲ"],m3:["ಕೊಲಾಟ್ಜ್"],m4:["ಮಾಂತ್ರಿಕ ಚೌಕ"],m5:["ಕ್ರಮಾಗತ"],m6:["ಕ್ಯಾಲೆಂಡರ್","ಯಾವ ವಾರ"],m8:["ಸೂಪರ್ ಮನೆ", "ಸೂಪರ್ ಮನೆಗಳು"],m7:["ಸಂಖ್ಯೆಯನ್ನು ಊಹಿಸು","ಸಂಖ್ಯೆ ಊಹಿಸು"]}
}
});
})(window.TB);
