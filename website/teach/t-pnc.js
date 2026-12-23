// Permutations & Combinations — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='pnc', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const MODES=['ⁿPᵣ','ⁿCᵣ','nʳ','n! ÷ r!'];   // ordered (permutations), unordered (combinations), with repeats, n things with r identical
const md=k=>k===MODES[0]?'P':k===MODES[1]?'C':k===MODES[3]?'I':'R';
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}, SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
const sup=n=>String(n).split('').map(c=>SUP[c]||c).join(''), sub=n=>String(n).split('').map(c=>SUB[c]||c).join('');
const nP=(n,r)=>sup(n)+'P'+sub(r), nC=(n,r)=>sup(n)+'C'+sub(r);
const fact=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const perm=(n,r)=>{ if(r>n) return 0; let f=1; for(let i=0;i<r;i++) f*=n-i; return f; };
const big=v=>v>=1e15?(()=>{ const e=Math.floor(Math.log10(v)), m=+(v/Math.pow(10,e)).toPrecision(3); return fmt(m)+' × 10'+sup(e); })():fmt(v);
// the factors written out: 5 × 4 × 3 (long lists are shortened)
const chain=a=>a.length<=7?a.join(' × '):a.slice(0,3).join(' × ')+' × … × '+a[a.length-1];
const COLS=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00897b','#fdd835','#6d4c41','#3949ab','#d81b60','#7cb342','#5e35b1','#00acc1','#f4511e','#c0ca33','#546e7a','#ec407a','#26a69a','#ffa726','#8d6e63'];
TB.topic({
id:ID, subj:'math', ord:17, short:"ⁿPᵣ = n! ÷ (n − r)!",
hint:[],
route:[{re:'\\b\\d+\\s?[pc]\\s?\\d+\\b|[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+[pc][₀₁₂₃₄₅₆₇₈₉ᵣ]+|\\b[pc]\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\)|\\d\\s*!',s:12},{kw:'pw',s:6}],   // 5P3, ¹⁰C₂, C(10, 2), 5! and "how many ways" belong here
formula:'ⁿPᵣ = n! ÷ (n − r)!  ·  ⁿCᵣ = n! ÷ (r! (n − r)!)  ·  nʳ',
params:{ n:{l:'p.n',u:'',min:1,max:20,step:1}, r:{l:'p.r',u:'',min:0,max:20,step:1}, k:{l:'p.k',choice:MODES} },
examples:[
  {id:'books',set:{n:5,r:3,k:MODES[0]}},
  {id:'cricket',set:{n:15,r:11,k:MODES[1]}},
  {id:'pin',set:{n:10,r:4,k:MODES[2]}},
  {id:'handshake',set:{n:10,r:2,k:MODES[1]}}
],
calc(p){ const n=Math.round(p.n), r=Math.round(p.r), m=md(p.k), P=perm(n,r), C=r>n?0:P/fact(r), R=Math.pow(n,r), I=r>n?0:perm(n,n-r);
  return {n,r,m,P,C,R,I,w:m==='P'?P:m==='C'?C:m==='I'?I:R,rf:fact(r),nf:fact(n),ok:m==='R'||r<=n}; },
vals(p,r,ex){ const s=this.slots(r), rows=[[tx('v.mode'),tx('m.'+r.m)],['n',fmt(r.n)],['r',fmt(r.r)]];
  if(r.m==='I') rows.push([tx('v.div'),`${fmt(r.n)}! ÷ ${fmt(r.r)}!`]); else rows.push([tx('v.slots'),r.r===0?'1':r.ok?chain(s):'0']); if(r.m==='C'&&r.ok) rows.push([tx('v.div'),`${fmt(r.r)}! = ${big(r.rf)}`]);
  rows.push([tx('v.ways'),big(r.w)]); rows.push([tx('v.all'),`${nP(r.n,r.r)} = ${big(r.P)}, ${nC(r.n,r.r)} = ${big(r.C)}, ${r.n}${sup(r.r)} = ${big(r.R)}`]); return rows; },
slots(r){ const a=[]; for(let i=0;i<r.r;i++) a.push(r.m==='R'?r.n:r.n-i); return a; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const n=fmt(r.n), k=fmt(r.r), w=big(r.w), out=[], S=(key,v)=>tx('sw.'+key,v), W=v=>S(v===1?'w1':'w',{v:big(v)}), P1=(key,c,v)=>S(key+(c===1?'1':''),v), prod=r.r?chain(this.slots(r)):'1';
  const q={books:()=>S('q.books',{a:P1('n.book',r.n,{n}),b:P1('n.space',r.r,{k})}),cricket:()=>S('q.cricket',{a:P1('n.player',r.n,{n}),k}),pin:()=>S('q.pin',{a:P1('n.digit',r.r,{k}),b:P1('n.choice',r.n,{n})}),handshake:()=>P1('q.hs',r.n,{n,b:P1('n.person',r.r,{k})})}[ex.id];
  out.push((q?q():'')+' '+S('rule',{m:tx('m.'+r.m)}));
  out.push(r.m==='P'?S('i.P'):r.m==='C'?S('i.C'):r.m==='R'?P1('i.R',r.n,{n}):S('i.I'));
  if(!r.ok) out.push(r.m==='I'?S('bad.I',{k,n}):P1('bad',r.n,{k,n}));
  else if(r.r===0&&r.m!=='I') out.push(S('zero'));
  else if(r.m==='P') out.push(S('prod',{p:prod,w:W(r.w)}));
  else if(r.m==='R') out.push(S('prod',{p:prod,w:W(r.w)}));
  else if(r.m==='C'){ out.push(S('c.ord',{p:prod,P:big(r.P),k,o:W(r.rf),f:r.r>1?chain([...Array(r.r).keys()].map(i=>r.r-i)):'1'})); out.push(S('c.div',{P:big(r.P),f:big(r.rf),w:W(r.w)})); }
  else out.push(S('ident',{n,a:big(r.nf),k,b:big(r.rf),w}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const v={n:fmt(r.n),r:fmt(r.r),prod:r.r?chain(this.slots(r)):'1',w:big(r.w),P:big(r.P),C:big(r.C),R:big(r.R),rf:big(r.rf),pw:r.n+sup(r.r),nr:fmt(Math.max(r.n-r.r,0)),nC:nC(r.n,r.r),nC2:nC(r.n,Math.max(r.n-r.r,0))};
  v.I=big(r.I); v.nf=big(r.nf);
  return [r.ok?tx('t1.'+r.m,v):tx(r.m==='I'?'t1.noneI':'t1.none',v),tx('t2',v),tx('t3.'+r.m,v),tx('t4.'+ex.id),tx('t5p')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const id=ex.id, n=r.n, k=r.r, cyc=t>=999?0:Math.floor(t/3), ph=t>=999?1:clamp((t%3)/2,0,1);
  // one arrangement (it changes every 3 s: many ways)
  let sd=cyc*7919+n*31+k*17+1; const rnd=()=>{ sd=(sd*16807)%2147483647; return (sd-1)/2147483646; };
  const order=[...Array(n).keys()]; for(let i=n-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; }
  const pickd=r.m==='R'?[...Array(k)].map(()=>Math.floor(rnd()*n)):order.slice(0,Math.min(k,n));
  const head=r.m==='I'?`${n}! ÷ ${k}! = ${big(r.nf)} ÷ ${big(r.rf)} = ${big(r.w)}`:r.m==='P'?`${nP(n,k)} = ${r.ok&&k?chain(this.slots(r)):r.ok?'1':'0'} = ${big(r.w)}`:r.m==='C'?`${nC(n,k)} = ${nP(n,k)} ÷ ${k}! = ${big(r.P)} ÷ ${big(r.rf)} = ${big(r.w)}`:`${n}${sup(k)} = ${big(r.w)}`;
  readout(c,[exName(this,ex),tx('m.'+r.m)+': '+head],20,14);
  // slots: how many choices each place has
  const show=Math.min(k,10), sw=Math.min(64,820/Math.max(show,1)-14), tot=show*(sw+14)-14, x0=480-tot/2, sy=118, filled=Math.floor(ph*(show+0.999));
  if(r.m==='I'&&r.ok){ // n tiles in a row: the r identical ones look the same (gold ●), the others are numbered
    const sh=Math.min(n,14), tw=Math.min(56,820/sh-10), x1=480-(sh*(tw+10)-10)/2, ord=order.slice(0,sh), fl=Math.floor(ph*(sh+0.999));
    for(let i=0;i<sh;i++){ const x=x1+i*(tw+10), it=ord[i], same=it<k; c.fillStyle=THEME.panel; rr(c,x,sy,tw,tw,8); c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=2; c.stroke();
      if(i<fl){ c.fillStyle=same?THEME.gold:COLS[it%COLS.length]; rr(c,x+5,sy+5,tw-10,tw-10,6); c.fill(); c.fillStyle=same?'#222':'#fff'; c.font='800 '+Math.round(tw*0.36)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(same?'●':String(it-k+1),x+tw/2,sy+tw/2+1); c.textBaseline='alphabetic'; } }
    if(sh<n) label(c,'… '+n,x1+sh*(tw+10)+20,sy+tw/2,THEME.muted,14);
    label(c,tx('c.same',{k:fmt(k),n:fmt(n)}),480,sy-16,THEME.gold,14); }
  else if(!r.ok) label(c,tx('c.none'),480,sy+28,THEME.force,17);
  else if(k===0) label(c,tx('c.zero'),480,sy+28,THEME.ink,17);
  else { const cnt=this.slots(r); for(let i=0;i<show;i++){ const j=show<k&&i===show-1?k-1:i, x=x0+i*(sw+14);
      c.fillStyle=THEME.panel; rr(c,x,sy,sw,sw,8); c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=2; c.stroke();
      label(c,fmt(cnt[j]),x+sw/2,sy-14,THEME.gold,14);
      if(i<filled&&pickd[j]!=null){ c.fillStyle=COLS[pickd[j]%COLS.length]; rr(c,x+6,sy+6,sw-12,sw-12,6); c.fill(); c.fillStyle='#fff'; c.font='800 '+Math.round(sw*0.38)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(id==='pin'?pickd[j]:pickd[j]+1),x+sw/2,sy+sw/2+1); c.textBaseline='alphabetic'; }
      if(i<show-1){ c.fillStyle=THEME.muted; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(show<k&&i===show-2?'…':'×',x+sw+7,sy+sw/2+6); } } }
  label(c,'= '+big(r.w)+(r.m==='C'&&r.ok&&k?'  ('+tx('c.div',{f:big(r.rf)})+')':''),480,sy+sw+28,THEME.good,17);
  // the real thing
  const top=250, bot=530;
  if(id==='books'){ c.fillStyle='#8d6e63'; c.fillRect(40,bot-14,880,14);
    const bw=Math.min(34,400/Math.max(n,1)); for(let i=0;i<n;i++){ const used=pickd.includes(i)&&r.m!=='R', x=60+i*(bw+4), h=110+(i*37%40);
      c.globalAlpha=used?0.25:1; c.fillStyle=COLS[i%COLS.length]; c.fillRect(x,bot-14-h,bw,h); c.globalAlpha=1; c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(String(i+1),x+bw/2,bot-24); }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(500,bot-14); c.lineTo(500,top); c.stroke();
    const sl=Math.min(k,12), w2=Math.min(34,380/Math.max(sl,1)); for(let i=0;i<sl;i++){ const x=520+i*(w2+4), b=pickd[i]; c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.strokeRect(x,bot-150,w2,136); c.setLineDash([]);
      if(b!=null&&i<filled){ c.fillStyle=COLS[b%COLS.length]; c.fillRect(x,bot-14-(110+(b*37%40)),w2,110+(b*37%40)); c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(String(b+1),x+w2/2,bot-24); } }
    label(c,tx('c.shelf',{k:fmt(k),n:fmt(n)}),710,top-2,THEME.ink,15); }
  else if(id==='cricket'){ c.fillStyle='rgba(76,175,80,0.25)'; c.beginPath(); c.ellipse(480,390,430,135,0,0,7); c.fill();
    const per=Math.min(10,Math.max(5,Math.ceil(n/2))); for(let i=0;i<n;i++){ const sel=pickd.includes(i), x=480+(i%per-(per-1)/2)*78, y=345+Math.floor(i/per)*86;
      c.fillStyle=sel?THEME.gold:THEME.panel; c.beginPath(); c.arc(x,y,26,0,7); c.fill(); c.strokeStyle=sel?THEME.good:THEME.muted; c.lineWidth=3; c.stroke();
      c.fillStyle=sel?'#222':THEME.ink; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i+1),x,y+1); c.textBaseline='alphabetic'; }
    label(c,tx('c.team',{k:fmt(Math.min(k,n)),n:fmt(n)}),480,top+12,THEME.ink,16); }
  else if(id==='pin'){ const sl=Math.min(k,10), dw=Math.min(70,700/Math.max(sl,1)); c.fillStyle='#37474f'; rr(c,480-(sl*(dw+10))/2-20,300,sl*(dw+10)+30,150,18); c.fill();
    for(let i=0;i<sl;i++){ const x=480-(sl*(dw+10))/2+i*(dw+10), dgt=t>=999?pickd[i]:Math.floor(t*6+i*3.3)%Math.max(n,1);
      c.fillStyle='#eceff1'; rr(c,x,325,dw,100,10); c.fill(); c.fillStyle='#263238'; c.font='800 '+Math.round(dw*0.6)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(dgt),x+dw/2,376); c.textBaseline='alphabetic'; }
    label(c,tx('c.pin',{n:fmt(n),k:fmt(k)}),480,490,THEME.ink,16); }
  else { const cx=480, cy=395, R=125, pts=[...Array(n).keys()].map(i=>[cx+R*Math.cos(i/n*2*Math.PI-Math.PI/2),cy+R*Math.sin(i/n*2*Math.PI-Math.PI/2)]);
    const pairs=n*(n-1)/2, drawn=t>=999?pairs:Math.floor(clamp((t%6)/5,0,1)*pairs); let q=0; c.strokeStyle=THEME.vel; c.lineWidth=1.6;
    for(let i=0;i<n&&q<drawn;i++) for(let j=i+1;j<n&&q<drawn;j++,q++){ c.beginPath(); c.moveTo(...pts[i]); c.lineTo(...pts[j]); c.stroke(); }
    c.font='24px '+CF; c.textAlign='center'; c.textBaseline='middle'; pts.forEach(([x,y])=>c.fillText('🙂',x,y)); c.textBaseline='alphabetic';
    label(c,'🤝 '+fmt(drawn)+' / '+fmt(pairs),790,330,THEME.gold,17); label(c,`${nC(n,2)} = ${n} × ${Math.max(n-1,0)} ÷ 2`,790,380,THEME.ink,15); }
},
problems(p,r,ex){ const n=r.n, k=r.r, q1=tx('q1.'+r.m,{n:fmt(n),r:fmt(k)}); let cur;
  if(!r.ok) cur={from:true,q:q1,steps:[`r = ${k} > n = ${n}`,tx('s.none')],ans:'0'};
  else if(r.m==='P') cur={from:true,q:q1,steps:[`${nP(n,k)} = ${n}! ÷ ${n-k}!`,`= ${k?chain(this.slots(r)):'1'} = ${big(r.P)}`],ans:big(r.P)};
  else if(r.m==='C') cur={from:true,q:q1,steps:[`${nC(n,k)} = ${n}! ÷ (${k}! × ${n-k}!)`,`= ${nP(n,k)} ÷ ${k}! = ${big(r.P)} ÷ ${big(r.rf)}`,`= ${big(r.C)}`],ans:big(r.C)};
  else if(r.m==='I') cur={from:true,q:q1,steps:[tx('s.same',{r:fmt(k)}),`${n}! ÷ ${k}! = ${big(r.nf)} ÷ ${big(r.rf)}`,`= ${big(r.I)}`],ans:big(r.I)};
  else cur={from:true,q:q1,steps:[tx('s.rep',{n:fmt(n),r:fmt(k)}),`${n}${sup(k)} = ${big(r.R)}`],ans:big(r.R)};
  const s=rint(4,7), a2=[...Array(s).keys()].map(i=>s-i);
  const q2={q:tx('q2',{s}),steps:[tx('s2a',{s}),`${s}! = ${a2.join(' × ')} = ${fact(s)}`],ans:fmt(fact(s))};
  const N=rint(6,12), K=rint(2,4), P3=perm(N,K), C3=P3/fact(K);
  const q3={q:tx('q3',{n:N,r:K}),steps:[`${nC(N,K)} = ${nP(N,K)} ÷ ${K}!`,`= ${chain([...Array(K).keys()].map(i=>N-i))} ÷ ${fact(K)} = ${P3} ÷ ${fact(K)}`,`= ${C3}`],ans:fmt(C3)};
  const H=rint(5,20), h=H*(H-1)/2;
  const q4={q:tx('q4',{n:H}),steps:[tx('s4a'),`${nC(H,2)} = ${H} × ${H-1} ÷ 2 = ${h}`],ans:tx('a4',{h})};
  const pa=rint(2,3), pb=rint(2,3), ext=pick([0,1]), N5=pa+pb+ext, dg=Array(pa).fill(1).concat(Array(pb).fill(2),ext?[5]:[]).join(', '), w5=fact(N5)/(fact(pa)*fact(pb));
  const q5={q:tx('q5',{d:dg}),steps:[tx('s5a',{n:N5,p:pa,q:pb}),`${N5}! ÷ (${pa}! × ${pb}!) = ${fact(N5)} ÷ ${fact(pa)*fact(pb)} = ${w5}`],ans:fmt(w5)};
  const cnr=(n,k)=>{ let x=1; for(let i=1;i<=k;i++) x=x*(n-k+i)/i; return Math.round(x); };
  const g6=pick([5,6,7]), b6=pick([3,4,5]), k6=pick([2,3]), f6=cnr(g6,k6), t6=cnr(g6+b6,k6);
  const q6={q:tx('q6p',{g:g6,b:b6,k:k6}),steps:[`P = ⁽${g6}⁾C₍${k6}₎ ÷ ⁽${g6+b6}⁾C₍${k6}₎`,`${f6} ÷ ${t6} = ${fmt(f6/t6,4)}`],ans:'P = '+f6+'/'+t6+' ≈ '+fmt(f6/t6,3)};
  const n7=pick([20,30,40,49]), k7=pick([2,3]), t7=cnr(n7,k7);
  const q7={q:tx('q7p',{n:n7,k:k7}),steps:[`⁽${n7}⁾C₍${k7}₎ = ${t7}`,tx('s7p')],ans:'P = 1/'+t7};
  return [cur,q2,q3,r.m==='I'?q5:pick([q4,q5]),q6,q7]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  nums.forEach(n=>{ n.kind='used'; });
  if(x.has(q,K.idw||[])){ const v=nums.map(n=>n.v); setP('k',MODES[3],tx('m.I')); if(v.length>=2){ setP('n',Math.max(v[0],v[1])); setP('r',Math.min(v[0],v[1])); } return; }
  const set=(n,r,k)=>{ if(n!=null) setP('n',n); if(r!=null) setP('r',r); if(k) setP('k',k,tx('m.'+md(k))); };
  // notation: 5P3, ¹⁰C₂, C(10, 2), P(5, 3)
  const SR={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'₀':0,'₁':1,'₂':2,'₃':3,'₄':4,'₅':5,'₆':6,'₇':7,'₈':8,'₉':9};
  const s=low.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?=[pc])/g,m=>[...m].map(ch=>SR[ch]).join('')).replace(/([pc])([₀₁₂₃₄₅₆₇₈₉]+)/g,(m,a,b)=>a+[...b].map(ch=>SR[ch]).join(''));
  let m=s.match(/\b(\d+)\s?([pc])\s?(\d+)\b/)||s.match(/\b([pc])\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if(m){ const isF=/[pc]/.test(m[1]), L=isF?m[1]:m[2], n=+(isF?m[2]:m[1]), r=+m[3]; return set(n,r,L==='p'?MODES[0]:MODES[1]); }
  const after=n=>low.slice(n.at).replace(/^\d+(?:\.\d+)?\s*-?\s*/,'');
  const v=nums.map(n=>n.v);
  if(ex.id==='pin'){ const d=nums.find(n=>(K.digit||[]).some(w=>after(n).startsWith(w))); if(d) set(null,d.v); return; }
  if(ex.id==='handshake'){ if(v.length) set(v[0],2); return; }
  if(v.length>=2) set(Math.max(v[0],v[1]),Math.min(v[0],v[1])); else if(v.length===1) set(v[0],ex.id==='books'?v[0]:null); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","what is 5P3?","books",{"n":5,"r":3,"k":"ⁿPᵣ"}],
  ["en","in how many ways can 3 of 5 books be arranged on a shelf?","books",{"n":5,"r":3,"k":"ⁿPᵣ"}],
  ["en","choose a cricket team of 11 from 15 players","cricket",{"n":15,"r":11,"k":"ⁿCᵣ"}],
  ["en","how many 4-digit PIN codes are possible?","pin",{"n":10,"r":4,"k":"nʳ"}],
  ["en","10 people at a party all shake hands: how many handshakes?","handshake",{"n":10,"r":2,"k":"ⁿCᵣ"}],
  ["es","en una fiesta de 12 personas todos se dan la mano, ¿cuántos apretones de manos?","handshake",{"n":12,"r":2}],
  ["es","¿de cuántas maneras se ordenan 4 de 6 libros en un estante?","books",{"n":6,"r":4}],
  ["hi","5 किताबों में से 3 को शेल्फ़ पर कितने तरीकों से सजा सकते हैं?","books",{"n":5,"r":3}],
  ["hi","15 खिलाड़ियों में से 11 की क्रिकेट टीम कितने तरीकों से चुनें?","cricket",{"n":15,"r":11}],
  ["te","15 మంది ఆటగాళ్ల నుండి 11 మంది క్రికెట్ జట్టును ఎన్ని విధాలుగా ఎంచుకోవచ్చు?","cricket",{"n":15,"r":11}],
  ["te","6 అంకెల పిన్ ఎన్ని రకాలుగా ఉండవచ్చు?","pin",{"n":10,"r":6}],
  ["ta","ஒரு விருந்தில் 8 பேர் ஒருவருக்கொருவர் கைகுலுக்கினால் எத்தனை கைகுலுக்கல்கள்?","handshake",{"n":8,"r":2}],
  ["ta","4 இலக்க கடவுச்சொல் எத்தனை வழிகளில் அமையும்?","pin",{"n":10,"r":4}],
  ["kn","4 ಅಂಕಿಯ ಪಿನ್ ಎಷ್ಟು ಸಾಧ್ಯ?","pin",{"n":10,"r":4}],
  ["kn","12 ಆಟಗಾರರಲ್ಲಿ 11 ಜನರ ಕ್ರಿಕೆಟ್ ತಂಡವನ್ನು ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ಆರಿಸಬಹುದು?","cricket",{"n":12,"r":11}],
  ["en","arrange 6 books on a shelf when 4 of them are identical copies","books",{"n":6,"r":4,"k":"n! ÷ r!"}],
  ["es","¿de cuántas maneras se ordenan 7 libros en un estante si 3 son idénticos?","books",{"n":7,"r":3,"k":"n! ÷ r!"}],
  ["hi","शेल्फ़ पर 6 किताबें, जिनमें 2 एक जैसी हैं, कितने तरीकों से सजा सकते हैं?","books",{"n":6,"r":2,"k":"n! ÷ r!"}],
  ["te","అరలో 5 పుస్తకాలు, వాటిలో 3 ఒకేలా ఉన్నాయి: ఎన్ని రకాలుగా అమర్చవచ్చు?","books",{"n":5,"r":3,"k":"n! ÷ r!"}],
  ["ta","6 புத்தகங்களில் 4 ஒரே மாதிரி: அவற்றை எத்தனை வழிகளில் வரிசைப்படுத்தலாம்?","books",{"n":6,"r":4,"k":"n! ÷ r!"}],
  ["kn","5 ಪುಸ್ತಕಗಳಲ್ಲಿ 2 ಒಂದೇ ತರಹ: ಅವನ್ನು ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ಜೋಡಿಸಬಹುದು?","books",{"n":5,"r":2,"k":"n! ÷ r!"}]
],
// every string, by language; keys are written without the "pnc." prefix
i18n:{
 en:{
   "sw.w":"{v} ways","sw.w1":"{v} way","sw.n.book":"{n} different books","sw.n.book1":"{n} different book","sw.n.space":"{k} spaces","sw.n.space1":"{k} space","sw.n.player":"{n} players","sw.n.player1":"{n} player","sw.n.digit":"{k} digits","sw.n.digit1":"{k} digit","sw.n.choice":"{n} choices","sw.n.choice1":"{n} choice","sw.n.person":"{k} people","sw.n.person1":"{k} person","sw.q.books":"We have {a} and {b} on a shelf.","sw.q.cricket":"A coach has {a} and must pick {k} for the team.","sw.q.pin":"A PIN code has {a}, and each digit has {b}.","sw.q.hs":"There are {n} people at a party. Each handshake uses {b}.","sw.q.hs1":"There is {n} person at a party. Each handshake uses {b}.","sw.rule":"The rule on the board is \"{m}\".","sw.i.P":"Fill the places one by one and <b>multiply</b> the choices. Each thing can be used once, so every next place has one choice fewer.","sw.i.C":"Here only <b>who</b> is picked matters, not the order. So count ordered ways first, then divide out the orders of each group.","sw.i.R":"Things can <b>repeat</b>, so every place has all {n} choices. Multiply them.","sw.i.R1":"Things can <b>repeat</b>, so every place has all {n} choice. Multiply them.","sw.i.I":"If some things look <b>the same</b>, swapping them makes no new row. So count all orders, then divide out those swaps.","sw.bad.I":"But {k} identical things cannot be more than the {n} things in all, so the answer is 0.","sw.bad":"But we need {k} places and have only {n} different things, so it is <b>impossible</b>: 0 ways.","sw.bad1":"But we need {k} places and have only {n} different thing, so it is <b>impossible</b>: 0 ways.","sw.zero":"With 0 places there is just <b>1</b> way: do nothing.","sw.prod":"{p} = <b>{w}</b>.","sw.c.ord":"In order: {p} = {P}. Each group of {k} can be ordered in {o} ({k}! = {f}).","sw.c.div":"{P} ÷ {f} = <b>{w}</b>.","sw.ident":"All orders of {n}: {a}. Swaps of the {k} same ones: {b}. {a} ÷ {b} = <b>{w}</b> different rows.","sw.try":"Try it: switch the counting rule between ⁿPᵣ and ⁿCᵣ and see how the green \"= ways\" number changes.",
  "m.I":"Identical objects (n! ÷ r!)",
  "t1.I":"Arrange {n} things in a row when {r} of them are identical: {n}! = {nf} orders, but swapping the identical ones changes nothing, so divide by {r}! = {rf}: {I} different rows.",
  "t1.noneI":"r = {r} identical things cannot be more than the n = {n} things in all.",
  "t3.I":"Ask: with p things alike of one kind and q alike of another, why is the answer n! ÷ (p! q!)? (The digits 1, 1, 2, 2, 2 give 5! ÷ (2! 3!) = 10 numbers.)",
  "q1.I":"On the board: in how many different ways can {n} things be arranged in a row if {r} of them are identical and the rest are all different?",
  "s.same":"The {r} identical things can swap places in {r}! ways without changing the row, so divide by {r}!",
  "c.same":"{k} of {n} are identical",
  "q5":"How many different numbers can be made by using all of the digits {d}?",
  "s5a":"{n} digits: {p} are alike and {q} are alike, so divide n! by {p}! × {q}!",
  "name":"Permutations & Combinations",
  "fsub":"n things, r places: order matters → ⁿPᵣ; order does not matter → ⁿCᵣ; repeats allowed → nʳ",
  "idea":"Count ways by filling places one at a time and multiplying the choices; if the order does not matter, divide by the r! orders of each group.",
  "p.n":"n (things to choose from)","p.r":"r (places or picks)","p.k":"counting rule",
  "ex.books":"📚 Arranging books on a shelf","ex.cricket":"🏏 Choosing a cricket team","ex.pin":"🔢 PIN codes","ex.handshake":"🤝 Handshakes at a party",
  "m.P":"Permutations (order matters)","m.C":"Combinations (order does not matter)","m.R":"With repetition",
  "v.mode":"counting rule","v.slots":"choices for each place","v.div":"orders of each group","v.ways":"number of ways","v.all":"all three rules",
  "t1.P":"Fill {r} places in order: {prod} = {w} ways. The first place has {n} choices, and each later place has one fewer.",
  "t1.C":"Pick {r} from {n} when order does not matter: {P} ordered ways ÷ {rf} orders of each group = {w}.",
  "t1.R":"Each of the {r} places can be any of the {n} (repeats allowed): {pw} = {w}.",
  "t1.none":"r = {r} is more than n = {n}: there is no way to fill the places without repeats.",
  "t2":"Compare: ordered ⁿPᵣ = {P}, unordered ⁿCᵣ = {C}, with repeats nʳ = {R}.",
  "t3.P":"Ask: why does each place have one choice fewer than the one before it?",
  "t3.C":"Ask: why is choosing {r} the same as leaving out {nr}? ({nC} = {nC2} = {C})",
  "t3.R":"Ask: how many more codes does one extra place give? ({n} times as many)",
  "t4.books":"Librarians and shopkeepers arrange items in order; swapping two books makes a new arrangement.",
  "t4.cricket":"A selection committee only decides who plays; the batting order is a separate permutation.",
  "t4.pin":"A 4-digit PIN has 10⁴ = 10,000 codes; that is why banks block a card after a few wrong tries.",
  "t4.handshake":"Each handshake is a pair of people, so handshakes = ⁿC₂; the same count gives the matches in a round-robin league.",
  "c.none":"r > n: no way","c.zero":"r = 0: 1 way (pick nothing)","c.div":"÷ {f}","c.shelf":"{k} places from {n} books","c.team":"{k} of {n} players","c.pin":"digits 0–9: {n} choices, {k} places",
  "q1.P":"On the board: in how many ways can {r} of {n} different things be arranged in order?",
  "q1.C":"On the board: in how many ways can {r} of {n} different things be chosen (order not important)?",
  "q1.R":"On the board: how many codes of {r} symbols can be made from {n} symbols if repeats are allowed?",
  "s.none":"There are more places than things, so there are no arrangements.",
  "s.rep":"Each of the {r} places has all {n} choices",
  "q2":"In how many ways can {s} students stand in a line?",
  "s2a":"The first place has {s} choices, the next one fewer, and so on.",
  "q3":"A class of {n} students must choose a team of {r}. How many different teams are possible?",
  "q4":"At a party, each of {n} people shakes hands once with every other person. How many handshakes are there?",
  "s4a":"A handshake is a pair of people: choose 2 from n.",
  "a4":"{h} handshakes",
  "t5p":"Counting gives probability: P(event) = number of favourable selections ÷ number of possible selections, when every selection is equally likely (a fair draw).",
  "q6p":"A committee of {k} is chosen at random from {g} girls and {b} boys. What is the probability that all are girls?",
  "q7p":"A school draw picks {k} different numbers from 1 to {n}; you choose {k} numbers. What is the chance of matching all of them?",
  "s7p":"every set of numbers is equally likely, and order does not matter"
 },
 es:{
   "sw.w":"{v} maneras","sw.w1":"{v} manera","sw.n.book":"{n} libros distintos","sw.n.book1":"{n} libro","sw.n.space":"{k} huecos","sw.n.space1":"{k} hueco","sw.n.player":"{n} jugadores","sw.n.player1":"{n} jugador","sw.n.digit":"{k} cifras","sw.n.digit1":"{k} cifra","sw.n.choice":"{n} opciones","sw.n.choice1":"{n} opción","sw.n.person":"{k} personas","sw.n.person1":"{k} persona","sw.q.books":"Tenemos {a} y {b} en un estante.","sw.q.cricket":"Un entrenador tiene {a} y debe elegir {k} para el equipo.","sw.q.pin":"Un código PIN tiene {a}, y cada cifra tiene {b}.","sw.q.hs":"Hay {n} personas en una fiesta. Cada apretón de manos usa {b}.","sw.q.hs1":"Hay {n} persona en una fiesta. Cada apretón de manos usa {b}.","sw.rule":"La regla de la pizarra es \"{m}\".","sw.i.P":"Llena los lugares uno a uno y <b>multiplica</b> las opciones. Cada cosa se puede usar una vez, así que cada lugar siguiente tiene una opción menos.","sw.i.C":"Aquí solo importa <b>quién</b> se elige, no el orden. Así que primero cuenta las maneras ordenadas y luego divide entre los órdenes de cada grupo.","sw.i.R":"Las cosas se pueden <b>repetir</b>, así que cada lugar tiene las {n} opciones. Multiplícalas.","sw.i.R1":"Las cosas se pueden <b>repetir</b>, así que cada lugar tiene {n} opción. Multiplícalas.","sw.i.I":"Si algunas cosas son <b>iguales</b>, intercambiarlas no da una fila nueva. Así que cuenta todos los órdenes y luego divide entre esos intercambios.","sw.bad.I":"Pero {k} cosas idénticas no pueden ser más que las {n} cosas en total, así que la respuesta es 0.","sw.bad":"Pero necesitamos {k} lugares y solo tenemos {n} cosas distintas, así que es <b>imposible</b>: 0 maneras.","sw.bad1":"Pero necesitamos {k} lugares y solo tenemos {n} cosa, así que es <b>imposible</b>: 0 maneras.","sw.zero":"Con 0 lugares hay solo <b>1</b> manera: no hacer nada.","sw.prod":"{p} = <b>{w}</b>.","sw.c.ord":"Con orden: {p} = {P}. Cada grupo de {k} se puede ordenar de {o} ({k}! = {f}).","sw.c.div":"{P} ÷ {f} = <b>{w}</b>.","sw.ident":"Todos los órdenes de {n}: {a}. Intercambios de las {k} iguales: {b}. {a} ÷ {b} = <b>{w}</b> filas distintas.","sw.try":"Pruébalo: cambia la regla de conteo entre ⁿPᵣ y ⁿCᵣ y mira cómo cambia el número verde \"= maneras\".",
  "m.I":"Objetos idénticos (n! ÷ r!)",
  "t1.I":"Ordenar {n} cosas en fila cuando {r} son idénticas: {n}! = {nf} órdenes, pero intercambiar las idénticas no cambia nada, así que se divide entre {r}! = {rf}: {I} filas distintas.",
  "t1.noneI":"No puede haber r = {r} cosas idénticas si en total hay n = {n}.",
  "t3.I":"Pregunta: con p cosas iguales de un tipo y q iguales de otro, ¿por qué la respuesta es n! ÷ (p! q!)? (Las cifras 1, 1, 2, 2, 2 dan 5! ÷ (2! 3!) = 10 números.)",
  "q1.I":"En la pizarra: ¿de cuántas maneras distintas se pueden ordenar en fila {n} cosas si {r} son idénticas y las demás todas distintas?",
  "s.same":"Las {r} cosas idénticas pueden intercambiarse de {r}! maneras sin cambiar la fila, así que se divide entre {r}!",
  "c.same":"{k} de {n} son idénticas",
  "q5":"¿Cuántos números distintos se pueden formar usando todas las cifras {d}?",
  "s5a":"{n} cifras: {p} son iguales y {q} son iguales, así que se divide n! entre {p}! × {q}!",
  "name":"Permutaciones y combinaciones",
  "fsub":"n objetos, r lugares: importa el orden → ⁿPᵣ; no importa el orden → ⁿCᵣ; con repetición → nʳ",
  "idea":"Se cuentan las maneras llenando un lugar cada vez y multiplicando las opciones; si el orden no importa, se divide entre los r! órdenes de cada grupo.",
  "p.n":"n (objetos para elegir)","p.r":"r (lugares o elecciones)","p.k":"regla de conteo",
  "ex.books":"📚 Ordenar libros en un estante","ex.cricket":"🏏 Elegir un equipo de críquet","ex.pin":"🔢 Códigos PIN","ex.handshake":"🤝 Apretones de manos en una fiesta",
  "m.P":"Permutaciones (importa el orden)","m.C":"Combinaciones (no importa el orden)","m.R":"Con repetición",
  "v.mode":"regla de conteo","v.slots":"opciones en cada lugar","v.div":"órdenes de cada grupo","v.ways":"número de maneras","v.all":"las tres reglas",
  "t1.P":"Llenar {r} lugares en orden: {prod} = {w} maneras. El primer lugar tiene {n} opciones y cada lugar siguiente una menos.",
  "t1.C":"Elegir {r} de {n} sin importar el orden: {P} maneras ordenadas ÷ {rf} órdenes de cada grupo = {w}.",
  "t1.R":"Cada uno de los {r} lugares puede ser cualquiera de los {n} (con repetición): {pw} = {w}.",
  "t1.none":"r = {r} es mayor que n = {n}: no hay forma de llenar los lugares sin repetir.",
  "t2":"Compara: con orden ⁿPᵣ = {P}, sin orden ⁿCᵣ = {C}, con repetición nʳ = {R}.",
  "t3.P":"Pregunta: ¿por qué cada lugar tiene una opción menos que el anterior?",
  "t3.C":"Pregunta: ¿por qué elegir {r} es lo mismo que dejar fuera {nr}? ({nC} = {nC2} = {C})",
  "t3.R":"Pregunta: ¿cuántos códigos más da un lugar extra? ({n} veces más)",
  "t4.books":"Bibliotecarios y tenderos ordenan objetos; cambiar dos libros de sitio da una ordenación nueva.",
  "t4.cricket":"Un comité de selección solo decide quién juega; el orden de bateo es otra permutación aparte.",
  "t4.pin":"Un PIN de 4 cifras tiene 10⁴ = 10,000 códigos; por eso los bancos bloquean la tarjeta tras pocos intentos fallidos.",
  "t4.handshake":"Cada apretón es una pareja de personas, así que apretones = ⁿC₂; la misma cuenta da los partidos de una liga todos contra todos.",
  "c.none":"r > n: imposible","c.zero":"r = 0: 1 manera (no elegir)","c.div":"÷ {f}","c.shelf":"{k} lugares, {n} libros","c.team":"{k} de {n} jugadores","c.pin":"cifras 0–9: {n} opciones, {k} lugares",
  "q1.P":"En la pizarra: ¿de cuántas maneras se pueden ordenar {r} de {n} objetos distintos?",
  "q1.C":"En la pizarra: ¿de cuántas maneras se pueden elegir {r} de {n} objetos distintos (sin importar el orden)?",
  "q1.R":"En la pizarra: ¿cuántos códigos de {r} símbolos se forman con {n} símbolos si se pueden repetir?",
  "s.none":"Hay más lugares que objetos, así que no hay ordenaciones.",
  "s.rep":"Cada uno de los {r} lugares tiene las {n} opciones",
  "q2":"¿De cuántas maneras se pueden poner en fila {s} estudiantes?",
  "s2a":"El primer lugar tiene {s} opciones, el siguiente una menos, y así sucesivamente.",
  "q3":"Una clase de {n} estudiantes debe elegir un equipo de {r}. ¿Cuántos equipos distintos hay?",
  "q4":"En una fiesta, cada una de las {n} personas da la mano una vez a cada una de las demás. ¿Cuántos apretones hay?",
  "s4a":"Un apretón es una pareja de personas: elegir 2 de n.",
  "a4":"{h} apretones de manos",
  "t5p":"Contar da probabilidades: P(suceso) = selecciones favorables ÷ selecciones posibles, cuando todas son igual de probables (sorteo justo).",
  "q6p":"Se elige al azar un comité de {k} entre {g} chicas y {b} chicos. ¿Cuál es la probabilidad de que todas sean chicas?",
  "q7p":"Un sorteo escolar saca {k} números distintos del 1 al {n}; tú eliges {k} números. ¿Qué probabilidad hay de acertarlos todos?",
  "s7p":"todos los grupos de números son igual de probables y el orden no importa"
 },
 hi:{
   "sw.w":"{v} तरीके","sw.w1":"{v} तरीका","sw.n.book":"{n} अलग-अलग किताबें","sw.n.book1":"{n} किताब","sw.n.space":"{k} जगहें","sw.n.space1":"{k} जगह","sw.n.player":"{n} खिलाड़ी","sw.n.player1":"{n} खिलाड़ी","sw.n.digit":"{k} अंक","sw.n.digit1":"{k} अंक","sw.n.choice":"{n} विकल्प","sw.n.choice1":"{n} विकल्प","sw.n.person":"{k} लोग","sw.n.person1":"{k} व्यक्ति","sw.q.books":"हमारे पास {a} हैं और शेल्फ़ पर {b} हैं।","sw.q.cricket":"एक कोच के पास {a} हैं और उसे टीम के लिए {k} चुनने हैं।","sw.q.pin":"एक पिन कोड में {a} हैं, और हर अंक के लिए {b} हैं।","sw.q.hs":"एक पार्टी में {n} लोग हैं। हर हाथ मिलाने में {b} लगते हैं।","sw.q.hs1":"एक पार्टी में {n} व्यक्ति है। हर हाथ मिलाने में {b} लगते हैं।","sw.rule":"बोर्ड पर नियम है \"{m}\"।","sw.i.P":"जगहों को एक-एक करके भरिए और विकल्पों को <b>गुणा</b> कीजिए। हर चीज़ एक बार ही उपयोग हो सकती है, इसलिए हर अगली जगह पर एक विकल्प कम होता है।","sw.i.C":"यहाँ केवल यह मायने रखता है कि <b>कौन</b> चुना गया, क्रम नहीं। इसलिए पहले क्रम वाले तरीके गिनिए, फिर हर समूह के क्रमों से भाग दीजिए।","sw.i.R":"चीज़ें <b>दोहराई</b> जा सकती हैं, इसलिए हर जगह पर सभी {n} विकल्प हैं। उन्हें गुणा कीजिए।","sw.i.R1":"चीज़ें <b>दोहराई</b> जा सकती हैं, इसलिए हर जगह पर {n} विकल्प है। उन्हें गुणा कीजिए।","sw.i.I":"अगर कुछ चीज़ें <b>एक जैसी</b> दिखती हैं, तो उन्हें बदलने से नई पंक्ति नहीं बनती। इसलिए सभी क्रम गिनिए, फिर उन अदला-बदली से भाग दीजिए।","sw.bad.I":"पर {k} एक जैसी चीज़ें कुल {n} चीज़ों से अधिक नहीं हो सकतीं, इसलिए उत्तर 0 है।","sw.bad":"पर हमें {k} जगहें चाहिए और केवल {n} अलग चीज़ें हैं, इसलिए यह <b>असंभव</b> है: 0 तरीके।","sw.bad1":"पर हमें {k} जगहें चाहिए और केवल {n} चीज़ है, इसलिए यह <b>असंभव</b> है: 0 तरीके।","sw.zero":"0 जगहों के साथ केवल <b>1</b> तरीका है: कुछ न करना।","sw.prod":"{p} = <b>{w}</b>।","sw.c.ord":"क्रम सहित: {p} = {P}। {k} के हर समूह को {o} से क्रम में रखा जा सकता है ({k}! = {f})।","sw.c.div":"{P} ÷ {f} = <b>{w}</b>।","sw.ident":"{n} के सभी क्रम: {a}। {k} एक जैसी चीज़ों की अदला-बदली: {b}। {a} ÷ {b} = <b>{w}</b> अलग पंक्तियाँ।","sw.try":"करके देखिए: गिनती का नियम ⁿPᵣ और ⁿCᵣ के बीच बदलिए और देखिए हरी \"= तरीके\" संख्या कैसे बदलती है।",
  "m.I":"एक जैसी वस्तुएँ (n! ÷ r!)",
  "t1.I":"{n} वस्तुओं को पंक्ति में रखना है जिनमें {r} एक जैसी हैं: {n}! = {nf} क्रम, पर एक जैसी वस्तुओं की अदला-बदली से कुछ नहीं बदलता, इसलिए {r}! = {rf} से भाग दीजिए: {I} अलग पंक्तियाँ।",
  "t1.noneI":"कुल n = {n} वस्तुओं में r = {r} एक जैसी वस्तुएँ नहीं हो सकतीं।",
  "t3.I":"पूछिए: एक प्रकार की p और दूसरे प्रकार की q समान वस्तुएँ हों तो उत्तर n! ÷ (p! q!) क्यों है? (अंक 1, 1, 2, 2, 2 से 5! ÷ (2! 3!) = 10 संख्याएँ बनती हैं।)",
  "q1.I":"बोर्ड पर: {n} वस्तुओं को पंक्ति में कितने अलग तरीकों से रख सकते हैं, यदि उनमें {r} एक जैसी हैं और बाकी सब अलग?",
  "s.same":"{r} एक जैसी वस्तुएँ आपस में {r}! तरीकों से बदल सकती हैं और पंक्ति नहीं बदलती, इसलिए {r}! से भाग दीजिए",
  "c.same":"{n} में से {k} एक जैसी",
  "q5":"अंकों {d} को एक-एक बार लेकर कितनी अलग संख्याएँ बन सकती हैं?",
  "s5a":"{n} अंक: {p} एक जैसे और {q} एक जैसे, इसलिए n! को {p}! × {q}! से भाग दीजिए",
  "name":"क्रमचय और संचय",
  "fsub":"n वस्तुएँ, r स्थान: क्रम मायने रखता है → ⁿPᵣ; क्रम मायने नहीं रखता → ⁿCᵣ; पुनरावृत्ति की अनुमति → nʳ",
  "idea":"एक-एक स्थान भरते हुए विकल्पों को गुणा करके तरीके गिनिए; अगर क्रम मायने नहीं रखता, तो हर समूह के r! क्रमों से भाग दीजिए।",
  "p.n":"n (चुनने के लिए वस्तुएँ)","p.r":"r (स्थान या चुनाव)","p.k":"गिनती का नियम",
  "ex.books":"📚 शेल्फ़ पर किताबें सजाना","ex.cricket":"🏏 क्रिकेट टीम चुनना","ex.pin":"🔢 पिन कोड","ex.handshake":"🤝 पार्टी में हाथ मिलाना",
  "m.P":"क्रमचय (क्रम मायने रखता है)","m.C":"संचय (क्रम मायने नहीं रखता)","m.R":"पुनरावृत्ति सहित",
  "v.mode":"गिनती का नियम","v.slots":"हर स्थान के विकल्प","v.div":"हर समूह के क्रम","v.ways":"तरीकों की संख्या","v.all":"तीनों नियम",
  "t1.P":"{r} स्थान क्रम से भरिए: {prod} = {w} तरीके। पहले स्थान के {n} विकल्प हैं, और हर अगले स्थान का एक कम।",
  "t1.C":"जब क्रम मायने नहीं रखता, {n} में से {r} चुनिए: {P} क्रमबद्ध तरीके ÷ हर समूह के {rf} क्रम = {w}।",
  "t1.R":"{r} स्थानों में से हर एक {n} में से कोई भी हो सकता है (पुनरावृत्ति सहित): {pw} = {w}।",
  "t1.none":"r = {r}, n = {n} से अधिक है: बिना दोहराए स्थान भरने का कोई तरीका नहीं।",
  "t2":"तुलना कीजिए: क्रम सहित ⁿPᵣ = {P}, क्रम रहित ⁿCᵣ = {C}, पुनरावृत्ति सहित nʳ = {R}।",
  "t3.P":"पूछिए: हर स्थान के विकल्प पिछले स्थान से एक कम क्यों होते हैं?",
  "t3.C":"पूछिए: {r} चुनना और {nr} छोड़ देना एक ही बात क्यों है? ({nC} = {nC2} = {C})",
  "t3.R":"पूछिए: एक और स्थान जुड़ने पर कितने ज़्यादा कोड बनते हैं? ({n} गुना)",
  "t4.books":"पुस्तकालय और दुकानों में वस्तुएँ क्रम से सजाई जाती हैं; दो किताबों की जगह बदलने से नया क्रम बनता है।",
  "t4.cricket":"चयन समिति केवल यह तय करती है कि कौन खेलेगा; बल्लेबाज़ी का क्रम एक अलग क्रमचय है।",
  "t4.pin":"4 अंकों के पिन के 10⁴ = 10,000 कोड होते हैं; इसीलिए बैंक कुछ गलत प्रयासों के बाद कार्ड रोक देते हैं।",
  "t4.handshake":"हर हाथ मिलाना दो लोगों का एक युग्म है, इसलिए कुल = ⁿC₂; यही गिनती राउंड-रॉबिन लीग के मैचों की होती है।",
  "c.none":"r > n: कोई तरीका नहीं","c.zero":"r = 0: 1 तरीका (कुछ न चुनें)","c.div":"÷ {f}","c.shelf":"{n} किताबें, {k} स्थान","c.team":"{n} में से {k} खिलाड़ी","c.pin":"अंक 0–9: {n} विकल्प, {k} स्थान",
  "q1.P":"बोर्ड पर: {n} भिन्न वस्तुओं में से {r} को कितने तरीकों से क्रम में सजाया जा सकता है?",
  "q1.C":"बोर्ड पर: {n} भिन्न वस्तुओं में से {r} को कितने तरीकों से चुना जा सकता है (क्रम महत्वपूर्ण नहीं)?",
  "q1.R":"बोर्ड पर: पुनरावृत्ति की अनुमति हो तो {n} चिह्नों से {r} चिह्नों के कितने कोड बन सकते हैं?",
  "s.none":"स्थान वस्तुओं से अधिक हैं, इसलिए कोई क्रम नहीं बनता।",
  "s.rep":"{r} स्थानों में से हर एक के {n} विकल्प हैं",
  "q2":"{s} विद्यार्थी एक पंक्ति में कितने तरीकों से खड़े हो सकते हैं?",
  "s2a":"पहले स्थान के {s} विकल्प, अगले का एक कम, और इसी तरह आगे।",
  "q3":"{n} विद्यार्थियों की कक्षा को {r} की एक टीम चुननी है। कितनी अलग टीमें संभव हैं?",
  "q4":"एक पार्टी में {n} लोगों में से हर व्यक्ति बाकी हर व्यक्ति से एक बार हाथ मिलाता है। कुल कितनी बार हाथ मिलाए गए?",
  "s4a":"हर हाथ मिलाना दो लोगों का युग्म है: n में से 2 चुनिए।",
  "a4":"{h} बार हाथ मिलाना",
  "t5p":"गिनती से प्रायिकता: P(घटना) = अनुकूल चयनों की संख्या ÷ संभव चयनों की संख्या, जब हर चयन बराबर संभव हो (निष्पक्ष पर्ची)।",
  "q6p":"{g} लड़कियों और {b} लड़कों में से {k} की समिति यादृच्छिक चुनी जाती है। सभी लड़कियाँ होने की प्रायिकता क्या है?",
  "q7p":"स्कूल की पर्ची 1 से {n} में से {k} अलग संख्याएँ निकालती है; तुम {k} संख्याएँ चुनते हो। सभी मिलने की प्रायिकता क्या है?",
  "s7p":"संख्याओं का हर समूह बराबर संभव है, और क्रम मायने नहीं रखता"
 },
 te:{
   "sw.w":"{v} విధాలు","sw.w1":"{v} విధం","sw.n.book":"{n} వేర్వేరు పుస్తకాలు","sw.n.book1":"{n} పుస్తకం","sw.n.space":"{k} స్థలాలు","sw.n.space1":"{k} స్థలం","sw.n.player":"{n} ఆటగాళ్ళు","sw.n.player1":"{n} ఆటగాడు","sw.n.digit":"{k} అంకెలు","sw.n.digit1":"{k} అంకె","sw.n.choice":"{n} ఎంపికలు","sw.n.choice1":"{n} ఎంపిక","sw.n.person":"{k} మంది","sw.n.person1":"{k} వ్యక్తి","sw.q.books":"మన దగ్గర {a} ఉన్నాయి, అలమరలో {b} ఉన్నాయి.","sw.q.cricket":"ఒక కోచ్ దగ్గర {a} ఉన్నారు, జట్టుకు {k} మందిని ఎంచుకోవాలి.","sw.q.pin":"ఒక పిన్ కోడ్‌లో {a} ఉన్నాయి, ప్రతి అంకెకు {b} ఉన్నాయి.","sw.q.hs":"ఒక పార్టీలో {n} మంది ఉన్నారు. ప్రతి కరచాలనానికి {b} కావాలి.","sw.q.hs1":"ఒక పార్టీలో {n} వ్యక్తి ఉన్నారు. ప్రతి కరచాలనానికి {b} కావాలి.","sw.rule":"బోర్డుపై నియమం \"{m}\".","sw.i.P":"స్థలాలను ఒక్కొక్కటిగా నింపి, ఎంపికలను <b>గుణించండి</b>. ప్రతి వస్తువును ఒకసారే వాడవచ్చు, కాబట్టి ప్రతి తర్వాతి స్థలానికి ఒక ఎంపిక తక్కువ.","sw.i.C":"ఇక్కడ <b>ఎవరు</b> ఎంపికయ్యారన్నదే ముఖ్యం, క్రమం కాదు. కాబట్టి ముందు క్రమ విధాలను లెక్కించి, తర్వాత ప్రతి గుంపు క్రమాలతో భాగించండి.","sw.i.R":"వస్తువులు <b>పునరావృతం</b> కావచ్చు, కాబట్టి ప్రతి స్థలానికి మొత్తం {n} ఎంపికలు. వాటిని గుణించండి.","sw.i.R1":"వస్తువులు <b>పునరావృతం</b> కావచ్చు, కాబట్టి ప్రతి స్థలానికి {n} ఎంపిక. వాటిని గుణించండి.","sw.i.I":"కొన్ని వస్తువులు <b>ఒకేలా</b> ఉంటే, వాటిని మార్చడం కొత్త వరుసను ఇవ్వదు. కాబట్టి అన్ని క్రమాలను లెక్కించి, ఆ మార్పిడులతో భాగించండి.","sw.bad.I":"కానీ {k} ఒకేలాంటి వస్తువులు మొత్తం {n} వస్తువుల కన్నా ఎక్కువ ఉండలేవు, కాబట్టి జవాబు 0.","sw.bad":"కానీ మనకు {k} స్థలాలు కావాలి, ఉన్నవి {n} వేర్వేరు వస్తువులే, కాబట్టి ఇది <b>అసాధ్యం</b>: 0 విధాలు.","sw.bad1":"కానీ మనకు {k} స్థలాలు కావాలి, ఉన్నది {n} వస్తువే, కాబట్టి ఇది <b>అసాధ్యం</b>: 0 విధాలు.","sw.zero":"0 స్థలాలతో కేవలం <b>1</b> విధం: ఏమీ చేయకపోవడం.","sw.prod":"{p} = <b>{w}</b>.","sw.c.ord":"క్రమంతో: {p} = {P}. {k} గల ప్రతి గుంపును {o} లో అమర్చవచ్చు ({k}! = {f}).","sw.c.div":"{P} ÷ {f} = <b>{w}</b>.","sw.ident":"{n} యొక్క అన్ని క్రమాలు: {a}. ఒకేలాంటి {k} మార్పిడులు: {b}. {a} ÷ {b} = <b>{w}</b> వేర్వేరు వరుసలు.","sw.try":"ప్రయత్నించండి: లెక్కింపు నియమాన్ని ⁿPᵣ, ⁿCᵣ మధ్య మార్చి, ఆకుపచ్చ \"= విధాలు\" సంఖ్య ఎలా మారుతుందో చూడండి.",
  "m.I":"ఒకే రకమైన వస్తువులు (n! ÷ r!)",
  "t1.I":"{n} వస్తువులను వరుసలో అమర్చాలి, వాటిలో {r} ఒకే రకమైనవి: {n}! = {nf} క్రమాలు, కానీ ఒకే రకమైనవాటిని మార్చుకున్నా ఏమీ మారదు, కాబట్టి {r}! = {rf} తో భాగించండి: {I} వేర్వేరు వరుసలు.",
  "t1.noneI":"మొత్తం n = {n} వస్తువులలో r = {r} ఒకే రకమైనవి ఉండలేవు.",
  "t3.I":"అడగండి: ఒక రకం p సమాన వస్తువులు, మరో రకం q సమాన వస్తువులు ఉంటే సమాధానం n! ÷ (p! q!) ఎందుకు? (అంకెలు 1, 1, 2, 2, 2 తో 5! ÷ (2! 3!) = 10 సంఖ్యలు.)",
  "q1.I":"బోర్డుపై: {n} వస్తువులలో {r} ఒకే రకమైనవి, మిగతావన్నీ వేర్వేరు అయితే వాటిని వరుసలో ఎన్ని రకాలుగా అమర్చవచ్చు?",
  "s.same":"{r} ఒకే రకమైన వస్తువులు {r}! రకాలుగా స్థానాలు మార్చుకున్నా వరుస మారదు, కాబట్టి {r}! తో భాగించండి",
  "c.same":"{n} లో {k} ఒకే రకమైనవి",
  "q5":"అంకెలు {d} అన్నింటినీ వాడి ఎన్ని వేర్వేరు సంఖ్యలు చేయవచ్చు?",
  "s5a":"{n} అంకెలు: {p} ఒకేలా, {q} ఒకేలా, కాబట్టి n! ను {p}! × {q}! తో భాగించండి",
  "name":"ప్రస్తారాలు, సంయోగాలు",
  "fsub":"n వస్తువులు, r స్థానాలు: క్రమం ముఖ్యం → ⁿPᵣ; క్రమం ముఖ్యం కాదు → ⁿCᵣ; పునరావృతం అనుమతి → nʳ",
  "idea":"ఒక్కో స్థానాన్ని నింపుతూ ఎంపికలను గుణించి విధానాలు లెక్కించండి; క్రమం ముఖ్యం కాకపోతే, ప్రతి సమూహపు r! క్రమాలతో భాగించండి.",
  "p.n":"n (ఎంచుకోవలసిన వస్తువులు)","p.r":"r (స్థానాలు లేదా ఎంపికలు)","p.k":"లెక్కింపు నియమం",
  "ex.books":"📚 అరలో పుస్తకాలు అమర్చడం","ex.cricket":"🏏 క్రికెట్ జట్టు ఎంపిక","ex.pin":"🔢 పిన్ కోడ్‌లు","ex.handshake":"🤝 పార్టీలో కరచాలనాలు",
  "m.P":"ప్రస్తారాలు (క్రమం ముఖ్యం)","m.C":"సంయోగాలు (క్రమం ముఖ్యం కాదు)","m.R":"పునరావృతంతో",
  "v.mode":"లెక్కింపు నియమం","v.slots":"ప్రతి స్థానానికి ఎంపికలు","v.div":"ప్రతి సమూహపు క్రమాలు","v.ways":"విధానాల సంఖ్య","v.all":"మూడు నియమాలు",
  "t1.P":"{r} స్థానాలను క్రమంగా నింపండి: {prod} = {w} విధాలు. మొదటి స్థానానికి {n} ఎంపికలు, తర్వాతి ప్రతి స్థానానికి ఒకటి తక్కువ.",
  "t1.C":"క్రమం ముఖ్యం కానప్పుడు {n} నుండి {r} ఎంచుకోండి: {P} క్రమ విధాలు ÷ ప్రతి సమూహపు {rf} క్రమాలు = {w}.",
  "t1.R":"{r} స్థానాల్లో ప్రతిదీ {n} లో ఏదైనా కావచ్చు (పునరావృతంతో): {pw} = {w}.",
  "t1.none":"r = {r} అనేది n = {n} కంటే ఎక్కువ: పునరావృతం లేకుండా స్థానాలు నింపే విధానం లేదు.",
  "t2":"పోల్చండి: క్రమంతో ⁿPᵣ = {P}, క్రమం లేకుండా ⁿCᵣ = {C}, పునరావృతంతో nʳ = {R}.",
  "t3.P":"అడగండి: ప్రతి స్థానానికి ముందు స్థానం కంటే ఒక ఎంపిక ఎందుకు తక్కువ?",
  "t3.C":"అడగండి: {r} ఎంచుకోవడం, {nr} వదిలేయడం ఒకటే ఎందుకు? ({nC} = {nC2} = {C})",
  "t3.R":"అడగండి: ఇంకొక స్థానం కలిపితే ఎన్ని రెట్లు ఎక్కువ కోడ్‌లు? ({n} రెట్లు)",
  "t4.books":"గ్రంథాలయాలు, దుకాణాల్లో వస్తువులను క్రమంగా అమరుస్తారు; రెండు పుస్తకాలు స్థానం మారితే కొత్త అమరిక.",
  "t4.cricket":"ఎంపిక కమిటీ ఎవరు ఆడాలో మాత్రమే నిర్ణయిస్తుంది; బ్యాటింగ్ క్రమం వేరే ప్రస్తారం.",
  "t4.pin":"4 అంకెల పిన్‌కు 10⁴ = 10,000 కోడ్‌లు; అందుకే కొన్ని తప్పు ప్రయత్నాల తర్వాత బ్యాంకులు కార్డును నిలిపివేస్తాయి.",
  "t4.handshake":"ప్రతి కరచాలనం ఇద్దరు వ్యక్తుల జత, కాబట్టి మొత్తం = ⁿC₂; రౌండ్-రాబిన్ లీగ్‌లో మ్యాచ్‌ల సంఖ్య కూడా ఇదే.",
  "c.none":"r > n: విధానం లేదు","c.zero":"r = 0: 1 విధానం (ఏదీ ఎంచుకోకపోవడం)","c.div":"÷ {f}","c.shelf":"{n} పుస్తకాలు, {k} స్థానాలు","c.team":"{n} లో {k} ఆటగాళ్లు","c.pin":"అంకెలు 0–9: {n} ఎంపికలు, {k} స్థానాలు",
  "q1.P":"బోర్డుపై: {n} వేర్వేరు వస్తువుల్లో {r} ని ఎన్ని విధాలుగా క్రమంలో అమర్చవచ్చు?",
  "q1.C":"బోర్డుపై: {n} వేర్వేరు వస్తువుల్లో {r} ని ఎన్ని విధాలుగా ఎంచుకోవచ్చు (క్రమం ముఖ్యం కాదు)?",
  "q1.R":"బోర్డుపై: పునరావృతం అనుమతిస్తే {n} గుర్తులతో {r} గుర్తుల కోడ్‌లు ఎన్ని తయారవుతాయి?",
  "s.none":"వస్తువుల కంటే స్థానాలు ఎక్కువ, కాబట్టి అమరికలు లేవు.",
  "s.rep":"{r} స్థానాల్లో ప్రతిదానికీ {n} ఎంపికలు",
  "q2":"{s} మంది విద్యార్థులు ఒక వరుసలో ఎన్ని విధాలుగా నిలబడవచ్చు?",
  "s2a":"మొదటి స్థానానికి {s} ఎంపికలు, తర్వాతి దానికి ఒకటి తక్కువ, ఇలా కొనసాగుతుంది.",
  "q3":"{n} మంది విద్యార్థుల తరగతి {r} మంది జట్టును ఎంచుకోవాలి. ఎన్ని వేర్వేరు జట్లు సాధ్యం?",
  "q4":"ఒక పార్టీలో {n} మందిలో ప్రతి ఒక్కరూ మిగతా ప్రతి ఒక్కరితో ఒకసారి కరచాలనం చేస్తారు. మొత్తం కరచాలనాలు ఎన్ని?",
  "s4a":"ప్రతి కరచాలనం ఇద్దరు వ్యక్తుల జత: n నుండి 2 ఎంచుకోవడం.",
  "a4":"{h} కరచాలనాలు",
  "t5p":"లెక్కింపు సంభావ్యత ఇస్తుంది: P(ఘటన) = అనుకూల ఎంపికలు ÷ సాధ్య ఎంపికలు, ప్రతి ఎంపిక సమాన సంభావ్యమైనప్పుడు (న్యాయమైన చీటీ).",
  "q6p":"{g} అమ్మాయిలు, {b} అబ్బాయిల నుంచి {k} మంది కమిటీని యాదృచ్ఛికంగా ఎంచారు. అందరూ అమ్మాయిలు అయ్యే సంభావ్యత ఎంత?",
  "q7p":"పాఠశాల చీటీ 1 నుంచి {n} లో {k} వేర్వేరు సంఖ్యలు తీస్తుంది; నువ్వు {k} సంఖ్యలు ఎంచుకుంటావు. అన్నీ సరిపోయే సంభావ్యత ఎంత?",
  "s7p":"ప్రతి సంఖ్యల సమూహం సమాన సంభావ్యం, క్రమం ముఖ్యం కాదు"
 },
 ta:{
   "sw.w":"{v} வழிகள்","sw.w1":"{v} வழி","sw.n.book":"{n} வெவ்வேறு புத்தகங்கள்","sw.n.book1":"{n} புத்தகம்","sw.n.space":"{k} இடங்கள்","sw.n.space1":"{k} இடம்","sw.n.player":"{n} வீரர்கள்","sw.n.player1":"{n} வீரர்","sw.n.digit":"{k} இலக்கங்கள்","sw.n.digit1":"{k} இலக்கம்","sw.n.choice":"{n} தேர்வுகள்","sw.n.choice1":"{n} தேர்வு","sw.n.person":"{k} பேர்","sw.n.person1":"{k} நபர்","sw.q.books":"நம்மிடம் {a} உள்ளன, அலமாரியில் {b} உள்ளன.","sw.q.cricket":"ஒரு பயிற்சியாளரிடம் {a} உள்ளனர், அணிக்கு {k} பேரைத் தேர்ந்தெடுக்க வேண்டும்.","sw.q.pin":"ஒரு பின் குறியீட்டில் {a} உள்ளன, ஒவ்வொரு இலக்கத்துக்கும் {b} உள்ளன.","sw.q.hs":"ஒரு விருந்தில் {n} பேர் உள்ளனர். ஒவ்வொரு கைகுலுக்கலுக்கும் {b} தேவை.","sw.q.hs1":"ஒரு விருந்தில் {n} நபர் உள்ளார். ஒவ்வொரு கைகுலுக்கலுக்கும் {b} தேவை.","sw.rule":"பலகையில் உள்ள விதி \"{m}\".","sw.i.P":"இடங்களை ஒவ்வொன்றாக நிரப்பி, தேர்வுகளைப் <b>பெருக்குங்கள்</b>. ஒவ்வொரு பொருளையும் ஒருமுறையே பயன்படுத்தலாம், எனவே ஒவ்வொரு அடுத்த இடத்திலும் ஒரு தேர்வு குறைவு.","sw.i.C":"இங்கே <b>யார்</b> தேர்ந்தெடுக்கப்படுகிறார்கள் என்பதே முக்கியம், வரிசை அல்ல. எனவே முதலில் வரிசை வழிகளை எண்ணி, பிறகு ஒவ்வொரு குழுவின் வரிசைகளால் வகுங்கள்.","sw.i.R":"பொருள்கள் <b>மீண்டும் வரலாம்</b>, எனவே ஒவ்வொரு இடத்துக்கும் {n} தேர்வுகளும் உண்டு. அவற்றைப் பெருக்குங்கள்.","sw.i.R1":"பொருள்கள் <b>மீண்டும் வரலாம்</b>, எனவே ஒவ்வொரு இடத்துக்கும் {n} தேர்வு உண்டு. அவற்றைப் பெருக்குங்கள்.","sw.i.I":"சில பொருள்கள் <b>ஒரே மாதிரி</b> தெரிந்தால், அவற்றை மாற்றுவது புதிய வரிசையைத் தராது. எனவே எல்லா வரிசைகளையும் எண்ணி, அந்த மாற்றங்களால் வகுங்கள்.","sw.bad.I":"ஆனால் {k} ஒரே மாதிரிப் பொருள்கள் மொத்தம் {n} பொருள்களைவிட அதிகமாக இருக்க முடியாது, எனவே விடை 0.","sw.bad":"ஆனால் நமக்கு {k} இடங்கள் தேவை, இருப்பவை {n} வெவ்வேறு பொருள்களே, எனவே இது <b>இயலாது</b>: 0 வழிகள்.","sw.bad1":"ஆனால் நமக்கு {k} இடங்கள் தேவை, இருப்பது {n} பொருளே, எனவே இது <b>இயலாது</b>: 0 வழிகள்.","sw.zero":"0 இடங்களுடன் <b>1</b> வழி மட்டுமே: எதுவும் செய்யாமல் இருப்பது.","sw.prod":"{p} = <b>{w}</b>.","sw.c.ord":"வரிசையுடன்: {p} = {P}. {k} பேர் கொண்ட ஒவ்வொரு குழுவையும் {o} இல் வரிசைப்படுத்தலாம் ({k}! = {f}).","sw.c.div":"{P} ÷ {f} = <b>{w}</b>.","sw.ident":"{n} இன் எல்லா வரிசைகளும்: {a}. ஒரே மாதிரியான {k} இன் மாற்றங்கள்: {b}. {a} ÷ {b} = <b>{w}</b> வெவ்வேறு வரிசைகள்.","sw.try":"செய்து பாருங்கள்: எண்ணும் விதியை ⁿPᵣ, ⁿCᵣ இடையே மாற்றி, பச்சை \"= வழிகள்\" எண் எப்படி மாறுகிறது என்று பாருங்கள்.",
  "m.I":"ஒரே மாதிரிப் பொருள்கள் (n! ÷ r!)",
  "t1.I":"{n} பொருள்களை வரிசையில் அமைக்க வேண்டும், அவற்றில் {r} ஒரே மாதிரி: {n}! = {nf} வரிசைகள், ஆனால் ஒரே மாதிரிப் பொருள்களை மாற்றினால் எதுவும் மாறாது, எனவே {r}! = {rf} ஆல் வகுக்க: {I} வெவ்வேறு வரிசைகள்.",
  "t1.noneI":"மொத்தம் n = {n} பொருள்களில் r = {r} ஒரே மாதிரிப் பொருள்கள் இருக்க முடியாது.",
  "t3.I":"கேளுங்கள்: ஒரு வகையில் p ஒரே மாதிரியும் மற்றொரு வகையில் q ஒரே மாதிரியும் இருந்தால் விடை ஏன் n! ÷ (p! q!)? (இலக்கங்கள் 1, 1, 2, 2, 2 மூலம் 5! ÷ (2! 3!) = 10 எண்கள்.)",
  "q1.I":"பலகையில்: {n} பொருள்களில் {r} ஒரே மாதிரி, மற்றவை எல்லாம் வெவ்வேறு எனில் அவற்றை வரிசையில் எத்தனை வழிகளில் அமைக்கலாம்?",
  "s.same":"{r} ஒரே மாதிரிப் பொருள்கள் {r}! வழிகளில் இடம் மாறினாலும் வரிசை மாறாது, எனவே {r}! ஆல் வகுக்க",
  "c.same":"{n} இல் {k} ஒரே மாதிரி",
  "q5":"இலக்கங்கள் {d} அனைத்தையும் பயன்படுத்தி எத்தனை வெவ்வேறு எண்கள் அமைக்கலாம்?",
  "s5a":"{n} இலக்கங்கள்: {p} ஒரே மாதிரி, {q} ஒரே மாதிரி, எனவே n! ஐ {p}! × {q}! ஆல் வகுக்க",
  "name":"வரிசை மாற்றங்களும் சேர்வுகளும்",
  "fsub":"n பொருட்கள், r இடங்கள்: வரிசை முக்கியம் → ⁿPᵣ; வரிசை முக்கியமில்லை → ⁿCᵣ; மீண்டும் வர அனுமதி → nʳ",
  "idea":"ஒவ்வொரு இடமாக நிரப்பித் தேர்வுகளைப் பெருக்கி வழிகளை எண்ணுங்கள்; வரிசை முக்கியமில்லை எனில், ஒவ்வொரு குழுவின் r! வரிசைகளால் வகுக்கவும்.",
  "p.n":"n (தேர்ந்தெடுக்க வேண்டிய பொருட்கள்)","p.r":"r (இடங்கள் அல்லது தேர்வுகள்)","p.k":"எண்ணும் விதி",
  "ex.books":"📚 அலமாரியில் புத்தகங்களை அடுக்குதல்","ex.cricket":"🏏 கிரிக்கெட் அணியைத் தேர்வு செய்தல்","ex.pin":"🔢 ரகசிய எண் குறியீடுகள்","ex.handshake":"🤝 விருந்தில் கைகுலுக்கல்கள்",
  "m.P":"வரிசை மாற்றங்கள் (வரிசை முக்கியம்)","m.C":"சேர்வுகள் (வரிசை முக்கியமில்லை)","m.R":"மீண்டும் வர அனுமதியுடன்",
  "v.mode":"எண்ணும் விதி","v.slots":"ஒவ்வொரு இடத்துக்கும் தேர்வுகள்","v.div":"ஒவ்வொரு குழுவின் வரிசைகள்","v.ways":"வழிகளின் எண்ணிக்கை","v.all":"மூன்று விதிகளும்",
  "t1.P":"{r} இடங்களை வரிசையாக நிரப்புக: {prod} = {w} வழிகள். முதல் இடத்துக்கு {n} தேர்வுகள், அடுத்த ஒவ்வொன்றுக்கும் ஒன்று குறைவு.",
  "t1.C":"வரிசை முக்கியமில்லாதபோது {n} இலிருந்து {r} தேர்ந்தெடுக்க: {P} வரிசை வழிகள் ÷ ஒவ்வொரு குழுவின் {rf} வரிசைகள் = {w}.",
  "t1.R":"{r} இடங்களில் ஒவ்வொன்றும் {n} இல் எதுவாகவும் இருக்கலாம் (மீண்டும் வர அனுமதி): {pw} = {w}.",
  "t1.none":"r = {r} என்பது n = {n} ஐவிட அதிகம்: மீண்டும் வராமல் இடங்களை நிரப்ப வழி இல்லை.",
  "t2":"ஒப்பிடுக: வரிசையுடன் ⁿPᵣ = {P}, வரிசையின்றி ⁿCᵣ = {C}, மீண்டும் வர அனுமதியுடன் nʳ = {R}.",
  "t3.P":"கேளுங்கள்: ஒவ்வொரு இடத்துக்கும் முந்தைய இடத்தைவிட ஒரு தேர்வு ஏன் குறைவு?",
  "t3.C":"கேளுங்கள்: {r} ஐத் தேர்வு செய்வதும் {nr} ஐ விட்டுவிடுவதும் ஏன் ஒன்றே? ({nC} = {nC2} = {C})",
  "t3.R":"கேளுங்கள்: இன்னொரு இடம் சேர்ந்தால் எத்தனை மடங்கு குறியீடுகள்? ({n} மடங்கு)",
  "t4.books":"நூலகங்களிலும் கடைகளிலும் பொருட்கள் வரிசையாக அடுக்கப்படுகின்றன; இரண்டு புத்தகங்கள் இடம் மாறினால் புதிய அடுக்கு.",
  "t4.cricket":"தேர்வுக் குழு யார் விளையாடுவார் என்பதை மட்டுமே முடிவு செய்கிறது; மட்டையாட்ட வரிசை தனி வரிசை மாற்றம்.",
  "t4.pin":"4 இலக்க ரகசிய எண்ணுக்கு 10⁴ = 10,000 குறியீடுகள்; அதனால்தான் சில தவறான முயற்சிகளுக்குப் பின் வங்கிகள் அட்டையை முடக்குகின்றன.",
  "t4.handshake":"ஒவ்வொரு கைகுலுக்கலும் இருவரின் சோடி, எனவே மொத்தம் = ⁿC₂; சுழல்முறைப் போட்டியின் ஆட்டங்களின் எண்ணிக்கையும் இதுவே.",
  "c.none":"r > n: வழி இல்லை","c.zero":"r = 0: 1 வழி (எதையும் தேர்வு செய்யாமல்)","c.div":"÷ {f}","c.shelf":"{n} புத்தகங்கள், {k} இடங்கள்","c.team":"{n} இல் {k} வீரர்கள்","c.pin":"இலக்கங்கள் 0–9: {n} தேர்வுகள், {k} இடங்கள்",
  "q1.P":"பலகையில்: {n} வெவ்வேறு பொருட்களில் {r} ஐ எத்தனை வழிகளில் வரிசையாக அடுக்கலாம்?",
  "q1.C":"பலகையில்: {n} வெவ்வேறு பொருட்களில் {r} ஐ எத்தனை வழிகளில் தேர்ந்தெடுக்கலாம் (வரிசை முக்கியமில்லை)?",
  "q1.R":"பலகையில்: மீண்டும் வர அனுமதி இருந்தால் {n} குறிகளைக் கொண்டு {r} குறிகளாலான எத்தனை குறியீடுகள் அமைக்கலாம்?",
  "s.none":"பொருட்களைவிட இடங்கள் அதிகம், எனவே அடுக்குகள் இல்லை.",
  "s.rep":"{r} இடங்களில் ஒவ்வொன்றுக்கும் {n} தேர்வுகள்",
  "q2":"{s} மாணவர்கள் ஒரு வரிசையில் எத்தனை வழிகளில் நிற்கலாம்?",
  "s2a":"முதல் இடத்துக்கு {s} தேர்வுகள், அடுத்ததற்கு ஒன்று குறைவு, இப்படியே தொடரும்.",
  "q3":"{n} மாணவர்கள் உள்ள வகுப்பு {r} பேர் கொண்ட அணியைத் தேர்வு செய்ய வேண்டும். எத்தனை வெவ்வேறு அணிகள் சாத்தியம்?",
  "q4":"ஒரு விருந்தில் {n} பேரில் ஒவ்வொருவரும் மற்ற ஒவ்வொருவருடனும் ஒருமுறை கைகுலுக்குகின்றனர். மொத்தம் எத்தனை கைகுலுக்கல்கள்?",
  "s4a":"ஒரு கைகுலுக்கல் இருவரின் சோடி: n இலிருந்து 2 தேர்ந்தெடுத்தல்.",
  "a4":"{h} கைகுலுக்கல்கள்",
  "t5p":"எண்ணுதல் நிகழ்தகவைத் தரும்: P(நிகழ்ச்சி) = சாதகத் தேர்வுகள் ÷ சாத்தியத் தேர்வுகள், ஒவ்வொரு தேர்வும் சம வாய்ப்புள்ளபோது (நியாயமான குலுக்கல்).",
  "q6p":"{g} சிறுமியர், {b} சிறுவர்களிலிருந்து {k} பேர் குழு சமவாய்ப்பில் தேர்வாகிறது. அனைவரும் சிறுமியராக இருக்கும் நிகழ்தகவு என்ன?",
  "q7p":"பள்ளிக் குலுக்கல் 1 முதல் {n} வரை {k} வெவ்வேறு எண்களை எடுக்கும்; நீ {k} எண்களைத் தேர்கிறாய். அனைத்தும் பொருந்தும் நிகழ்தகவு என்ன?",
  "s7p":"ஒவ்வொரு எண் தொகுப்பும் சம வாய்ப்புடையது, வரிசை முக்கியமில்லை"
 },
 kn:{
   "sw.w":"{v} ವಿಧಾನಗಳು","sw.w1":"{v} ವಿಧಾನ","sw.n.book":"{n} ಬೇರೆ ಬೇರೆ ಪುಸ್ತಕಗಳು","sw.n.book1":"{n} ಪುಸ್ತಕ","sw.n.space":"{k} ಜಾಗಗಳು","sw.n.space1":"{k} ಜಾಗ","sw.n.player":"{n} ಆಟಗಾರರು","sw.n.player1":"{n} ಆಟಗಾರ","sw.n.digit":"{k} ಅಂಕಿಗಳು","sw.n.digit1":"{k} ಅಂಕಿ","sw.n.choice":"{n} ಆಯ್ಕೆಗಳು","sw.n.choice1":"{n} ಆಯ್ಕೆ","sw.n.person":"{k} ಜನ","sw.n.person1":"{k} ವ್ಯಕ್ತಿ","sw.q.books":"ನಮ್ಮ ಬಳಿ {a} ಇವೆ ಮತ್ತು ಕಪಾಟಿನಲ್ಲಿ {b} ಇವೆ.","sw.q.cricket":"ಒಬ್ಬ ತರಬೇತುದಾರರ ಬಳಿ {a} ಇದ್ದಾರೆ, ತಂಡಕ್ಕೆ {k} ಜನರನ್ನು ಆರಿಸಬೇಕು.","sw.q.pin":"ಒಂದು ಪಿನ್ ಕೋಡ್‌ನಲ್ಲಿ {a} ಇವೆ, ಪ್ರತಿ ಅಂಕಿಗೆ {b} ಇವೆ.","sw.q.hs":"ಒಂದು ಪಾರ್ಟಿಯಲ್ಲಿ {n} ಜನ ಇದ್ದಾರೆ. ಪ್ರತಿ ಕೈಕುಲುಕುವಿಕೆಗೆ {b} ಬೇಕು.","sw.q.hs1":"ಒಂದು ಪಾರ್ಟಿಯಲ್ಲಿ {n} ವ್ಯಕ್ತಿ ಇದ್ದಾರೆ. ಪ್ರತಿ ಕೈಕುಲುಕುವಿಕೆಗೆ {b} ಬೇಕು.","sw.rule":"ಫಲಕದ ಮೇಲಿನ ನಿಯಮ \"{m}\".","sw.i.P":"ಜಾಗಗಳನ್ನು ಒಂದೊಂದಾಗಿ ತುಂಬಿ, ಆಯ್ಕೆಗಳನ್ನು <b>ಗುಣಿಸಿ</b>. ಪ್ರತಿ ವಸ್ತುವನ್ನು ಒಮ್ಮೆ ಮಾತ್ರ ಬಳಸಬಹುದು, ಆದ್ದರಿಂದ ಪ್ರತಿ ಮುಂದಿನ ಜಾಗಕ್ಕೆ ಒಂದು ಆಯ್ಕೆ ಕಡಿಮೆ.","sw.i.C":"ಇಲ್ಲಿ <b>ಯಾರು</b> ಆಯ್ಕೆಯಾದರು ಎಂಬುದು ಮಾತ್ರ ಮುಖ್ಯ, ಕ್ರಮವಲ್ಲ. ಆದ್ದರಿಂದ ಮೊದಲು ಕ್ರಮದ ವಿಧಾನಗಳನ್ನು ಎಣಿಸಿ, ನಂತರ ಪ್ರತಿ ಗುಂಪಿನ ಕ್ರಮಗಳಿಂದ ಭಾಗಿಸಿ.","sw.i.R":"ವಸ್ತುಗಳು <b>ಪುನರಾವರ್ತಿಸಬಹುದು</b>, ಆದ್ದರಿಂದ ಪ್ರತಿ ಜಾಗಕ್ಕೆ ಎಲ್ಲಾ {n} ಆಯ್ಕೆಗಳೂ ಇವೆ. ಅವುಗಳನ್ನು ಗುಣಿಸಿ.","sw.i.R1":"ವಸ್ತುಗಳು <b>ಪುನರಾವರ್ತಿಸಬಹುದು</b>, ಆದ್ದರಿಂದ ಪ್ರತಿ ಜಾಗಕ್ಕೆ {n} ಆಯ್ಕೆ ಇದೆ. ಅವುಗಳನ್ನು ಗುಣಿಸಿ.","sw.i.I":"ಕೆಲವು ವಸ್ತುಗಳು <b>ಒಂದೇ ತರಹ</b> ಕಂಡರೆ, ಅವುಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದರೆ ಹೊಸ ಸಾಲು ಬರುವುದಿಲ್ಲ. ಆದ್ದರಿಂದ ಎಲ್ಲಾ ಕ್ರಮಗಳನ್ನು ಎಣಿಸಿ, ನಂತರ ಆ ಅದಲುಬದಲುಗಳಿಂದ ಭಾಗಿಸಿ.","sw.bad.I":"ಆದರೆ {k} ಒಂದೇ ತರಹದ ವಸ್ತುಗಳು ಒಟ್ಟು {n} ವಸ್ತುಗಳಿಗಿಂತ ಹೆಚ್ಚಿರಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಉತ್ತರ 0.","sw.bad":"ಆದರೆ ನಮಗೆ {k} ಜಾಗಗಳು ಬೇಕು, ಇರುವುದು {n} ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳು ಮಾತ್ರ, ಆದ್ದರಿಂದ ಇದು <b>ಅಸಾಧ್ಯ</b>: 0 ವಿಧಾನಗಳು.","sw.bad1":"ಆದರೆ ನಮಗೆ {k} ಜಾಗಗಳು ಬೇಕು, ಇರುವುದು {n} ವಸ್ತು ಮಾತ್ರ, ಆದ್ದರಿಂದ ಇದು <b>ಅಸಾಧ್ಯ</b>: 0 ವಿಧಾನಗಳು.","sw.zero":"0 ಜಾಗಗಳಿದ್ದರೆ ಕೇವಲ <b>1</b> ವಿಧಾನ: ಏನೂ ಮಾಡದಿರುವುದು.","sw.prod":"{p} = <b>{w}</b>.","sw.c.ord":"ಕ್ರಮದೊಂದಿಗೆ: {p} = {P}. {k} ರ ಪ್ರತಿ ಗುಂಪನ್ನು {o} ರಲ್ಲಿ ಜೋಡಿಸಬಹುದು ({k}! = {f}).","sw.c.div":"{P} ÷ {f} = <b>{w}</b>.","sw.ident":"{n} ರ ಎಲ್ಲಾ ಕ್ರಮಗಳು: {a}. ಒಂದೇ ತರಹದ {k} ರ ಅದಲುಬದಲುಗಳು: {b}. {a} ÷ {b} = <b>{w}</b> ಬೇರೆ ಬೇರೆ ಸಾಲುಗಳು.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಎಣಿಕೆಯ ನಿಯಮವನ್ನು ⁿPᵣ ಮತ್ತು ⁿCᵣ ನಡುವೆ ಬದಲಿಸಿ, ಹಸಿರು \"= ವಿಧಾನಗಳು\" ಸಂಖ್ಯೆ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "m.I":"ಒಂದೇ ತರಹದ ವಸ್ತುಗಳು (n! ÷ r!)",
  "t1.I":"{n} ವಸ್ತುಗಳನ್ನು ಸಾಲಿನಲ್ಲಿ ಜೋಡಿಸಬೇಕು, ಅವುಗಳಲ್ಲಿ {r} ಒಂದೇ ತರಹ: {n}! = {nf} ಕ್ರಮಗಳು, ಆದರೆ ಒಂದೇ ತರಹದ ವಸ್ತುಗಳನ್ನು ಬದಲಿಸಿದರೆ ಏನೂ ಬದಲಾಗದು, ಆದ್ದರಿಂದ {r}! = {rf} ರಿಂದ ಭಾಗಿಸಿ: {I} ಬೇರೆ ಸಾಲುಗಳು.",
  "t1.noneI":"ಒಟ್ಟು n = {n} ವಸ್ತುಗಳಲ್ಲಿ r = {r} ಒಂದೇ ತರಹದ ವಸ್ತುಗಳು ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "t3.I":"ಕೇಳಿ: ಒಂದು ಬಗೆಯ p ಸಮಾನ ವಸ್ತುಗಳು ಮತ್ತು ಇನ್ನೊಂದು ಬಗೆಯ q ಸಮಾನ ವಸ್ತುಗಳಿದ್ದರೆ ಉತ್ತರ n! ÷ (p! q!) ಏಕೆ? (ಅಂಕಿಗಳು 1, 1, 2, 2, 2 ರಿಂದ 5! ÷ (2! 3!) = 10 ಸಂಖ್ಯೆಗಳು.)",
  "q1.I":"ಫಲಕದಲ್ಲಿ: {n} ವಸ್ತುಗಳಲ್ಲಿ {r} ಒಂದೇ ತರಹ, ಉಳಿದವೆಲ್ಲ ಬೇರೆ ಬೇರೆ ಆದರೆ ಅವನ್ನು ಸಾಲಿನಲ್ಲಿ ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ಜೋಡಿಸಬಹುದು?",
  "s.same":"{r} ಒಂದೇ ತರಹದ ವಸ್ತುಗಳು {r}! ವಿಧಗಳಲ್ಲಿ ಸ್ಥಾನ ಬದಲಿಸಿದರೂ ಸಾಲು ಬದಲಾಗದು, ಆದ್ದರಿಂದ {r}! ರಿಂದ ಭಾಗಿಸಿ",
  "c.same":"{n} ರಲ್ಲಿ {k} ಒಂದೇ ತರಹ",
  "q5":"ಅಂಕಿಗಳು {d} ಎಲ್ಲವನ್ನೂ ಬಳಸಿ ಎಷ್ಟು ಬೇರೆ ಬೇರೆ ಸಂಖ್ಯೆಗಳನ್ನು ಮಾಡಬಹುದು?",
  "s5a":"{n} ಅಂಕಿಗಳು: {p} ಒಂದೇ ತರಹ, {q} ಒಂದೇ ತರಹ, ಆದ್ದರಿಂದ n! ಅನ್ನು {p}! × {q}! ರಿಂದ ಭಾಗಿಸಿ",
  "name":"ಕ್ರಮಯೋಜನೆಗಳು ಮತ್ತು ಸಂಯೋಜನೆಗಳು",
  "fsub":"n ವಸ್ತುಗಳು, r ಸ್ಥಾನಗಳು: ಕ್ರಮ ಮುಖ್ಯ → ⁿPᵣ; ಕ್ರಮ ಮುಖ್ಯವಲ್ಲ → ⁿCᵣ; ಪುನರಾವರ್ತನೆಗೆ ಅವಕಾಶ → nʳ",
  "idea":"ಒಂದೊಂದೇ ಸ್ಥಾನ ತುಂಬುತ್ತಾ ಆಯ್ಕೆಗಳನ್ನು ಗುಣಿಸಿ ವಿಧಾನಗಳನ್ನು ಎಣಿಸಿ; ಕ್ರಮ ಮುಖ್ಯವಲ್ಲದಿದ್ದರೆ ಪ್ರತಿ ಗುಂಪಿನ r! ಕ್ರಮಗಳಿಂದ ಭಾಗಿಸಿ.",
  "p.n":"n (ಆರಿಸಬೇಕಾದ ವಸ್ತುಗಳು)","p.r":"r (ಸ್ಥಾನಗಳು ಅಥವಾ ಆಯ್ಕೆಗಳು)","p.k":"ಎಣಿಕೆಯ ನಿಯಮ",
  "ex.books":"📚 ಕಪಾಟಿನಲ್ಲಿ ಪುಸ್ತಕ ಜೋಡಣೆ","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ತಂಡದ ಆಯ್ಕೆ","ex.pin":"🔢 ಪಿನ್ ಸಂಕೇತಗಳು","ex.handshake":"🤝 ಪಾರ್ಟಿಯಲ್ಲಿ ಹಸ್ತಲಾಘವ",
  "m.P":"ಕ್ರಮಯೋಜನೆಗಳು (ಕ್ರಮ ಮುಖ್ಯ)","m.C":"ಸಂಯೋಜನೆಗಳು (ಕ್ರಮ ಮುಖ್ಯವಲ್ಲ)","m.R":"ಪುನರಾವರ್ತನೆಯೊಂದಿಗೆ",
  "v.mode":"ಎಣಿಕೆಯ ನಿಯಮ","v.slots":"ಪ್ರತಿ ಸ್ಥಾನದ ಆಯ್ಕೆಗಳು","v.div":"ಪ್ರತಿ ಗುಂಪಿನ ಕ್ರಮಗಳು","v.ways":"ವಿಧಾನಗಳ ಸಂಖ್ಯೆ","v.all":"ಮೂರೂ ನಿಯಮಗಳು",
  "t1.P":"{r} ಸ್ಥಾನಗಳನ್ನು ಕ್ರಮವಾಗಿ ತುಂಬಿ: {prod} = {w} ವಿಧಾನಗಳು. ಮೊದಲ ಸ್ಥಾನಕ್ಕೆ {n} ಆಯ್ಕೆಗಳು, ನಂತರದ ಪ್ರತಿ ಸ್ಥಾನಕ್ಕೆ ಒಂದು ಕಡಿಮೆ.",
  "t1.C":"ಕ್ರಮ ಮುಖ್ಯವಲ್ಲದಾಗ {n} ರಿಂದ {r} ಆರಿಸಿ: {P} ಕ್ರಮಬದ್ಧ ವಿಧಾನಗಳು ÷ ಪ್ರತಿ ಗುಂಪಿನ {rf} ಕ್ರಮಗಳು = {w}.",
  "t1.R":"{r} ಸ್ಥಾನಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {n} ರಲ್ಲಿ ಯಾವುದಾದರೂ ಆಗಬಹುದು (ಪುನರಾವರ್ತನೆಯೊಂದಿಗೆ): {pw} = {w}.",
  "t1.none":"r = {r} ಎಂಬುದು n = {n} ಗಿಂತ ಹೆಚ್ಚು: ಪುನರಾವರ್ತಿಸದೆ ಸ್ಥಾನಗಳನ್ನು ತುಂಬುವ ವಿಧಾನವಿಲ್ಲ.",
  "t2":"ಹೋಲಿಸಿ: ಕ್ರಮದೊಂದಿಗೆ ⁿPᵣ = {P}, ಕ್ರಮವಿಲ್ಲದೆ ⁿCᵣ = {C}, ಪುನರಾವರ್ತನೆಯೊಂದಿಗೆ nʳ = {R}.",
  "t3.P":"ಕೇಳಿ: ಪ್ರತಿ ಸ್ಥಾನಕ್ಕೂ ಹಿಂದಿನ ಸ್ಥಾನಕ್ಕಿಂತ ಒಂದು ಆಯ್ಕೆ ಏಕೆ ಕಡಿಮೆ?",
  "t3.C":"ಕೇಳಿ: {r} ಆರಿಸುವುದು ಮತ್ತು {nr} ಬಿಟ್ಟುಬಿಡುವುದು ಏಕೆ ಒಂದೇ? ({nC} = {nC2} = {C})",
  "t3.R":"ಕೇಳಿ: ಇನ್ನೊಂದು ಸ್ಥಾನ ಸೇರಿದರೆ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಸಂಕೇತಗಳು? ({n} ಪಟ್ಟು)",
  "t4.books":"ಗ್ರಂಥಾಲಯ ಮತ್ತು ಅಂಗಡಿಗಳಲ್ಲಿ ವಸ್ತುಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸುತ್ತಾರೆ; ಎರಡು ಪುಸ್ತಕಗಳ ಸ್ಥಾನ ಬದಲಾದರೆ ಹೊಸ ಜೋಡಣೆ.",
  "t4.cricket":"ಆಯ್ಕೆ ಸಮಿತಿ ಯಾರು ಆಡುತ್ತಾರೆ ಎಂಬುದನ್ನು ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತದೆ; ಬ್ಯಾಟಿಂಗ್ ಕ್ರಮ ಬೇರೆಯೇ ಕ್ರಮಯೋಜನೆ.",
  "t4.pin":"4 ಅಂಕಿಯ ಪಿನ್‌ಗೆ 10⁴ = 10,000 ಸಂಕೇತಗಳು; ಅದಕ್ಕೇ ಕೆಲವು ತಪ್ಪು ಪ್ರಯತ್ನಗಳ ನಂತರ ಬ್ಯಾಂಕುಗಳು ಕಾರ್ಡ್ ತಡೆಹಿಡಿಯುತ್ತವೆ.",
  "t4.handshake":"ಪ್ರತಿ ಹಸ್ತಲಾಘವ ಇಬ್ಬರ ಜೋಡಿ, ಆದ್ದರಿಂದ ಒಟ್ಟು = ⁿC₂; ರೌಂಡ್-ರಾಬಿನ್ ಲೀಗ್‌ನ ಪಂದ್ಯಗಳ ಸಂಖ್ಯೆಯೂ ಇದೇ.",
  "c.none":"r > n: ವಿಧಾನವಿಲ್ಲ","c.zero":"r = 0: 1 ವಿಧಾನ (ಏನನ್ನೂ ಆರಿಸದೆ)","c.div":"÷ {f}","c.shelf":"{n} ಪುಸ್ತಕಗಳು, {k} ಸ್ಥಾನಗಳು","c.team":"{n} ರಲ್ಲಿ {k} ಆಟಗಾರರು","c.pin":"ಅಂಕಿಗಳು 0–9: {n} ಆಯ್ಕೆಗಳು, {k} ಸ್ಥಾನಗಳು",
  "q1.P":"ಫಲಕದಲ್ಲಿ: {n} ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳಲ್ಲಿ {r} ಅನ್ನು ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ಕ್ರಮವಾಗಿ ಜೋಡಿಸಬಹುದು?",
  "q1.C":"ಫಲಕದಲ್ಲಿ: {n} ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳಲ್ಲಿ {r} ಅನ್ನು ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ಆರಿಸಬಹುದು (ಕ್ರಮ ಮುಖ್ಯವಲ್ಲ)?",
  "q1.R":"ಫಲಕದಲ್ಲಿ: ಪುನರಾವರ್ತನೆಗೆ ಅವಕಾಶವಿದ್ದರೆ {n} ಚಿಹ್ನೆಗಳಿಂದ {r} ಚಿಹ್ನೆಗಳ ಎಷ್ಟು ಸಂಕೇತಗಳನ್ನು ರಚಿಸಬಹುದು?",
  "s.none":"ವಸ್ತುಗಳಿಗಿಂತ ಸ್ಥಾನಗಳು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಜೋಡಣೆಗಳಿಲ್ಲ.",
  "s.rep":"{r} ಸ್ಥಾನಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ {n} ಆಯ್ಕೆಗಳು",
  "q2":"{s} ವಿದ್ಯಾರ್ಥಿಗಳು ಒಂದು ಸಾಲಿನಲ್ಲಿ ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ ನಿಲ್ಲಬಹುದು?",
  "s2a":"ಮೊದಲ ಸ್ಥಾನಕ್ಕೆ {s} ಆಯ್ಕೆಗಳು, ಮುಂದಿನದಕ್ಕೆ ಒಂದು ಕಡಿಮೆ, ಹೀಗೆಯೇ ಮುಂದುವರಿಯುತ್ತದೆ.",
  "q3":"{n} ವಿದ್ಯಾರ್ಥಿಗಳ ತರಗತಿ {r} ಜನರ ತಂಡವನ್ನು ಆರಿಸಬೇಕು. ಎಷ್ಟು ಬೇರೆ ಬೇರೆ ತಂಡಗಳು ಸಾಧ್ಯ?",
  "q4":"ಒಂದು ಪಾರ್ಟಿಯಲ್ಲಿ {n} ಜನರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ ಉಳಿದ ಪ್ರತಿಯೊಬ್ಬರೊಂದಿಗೆ ಒಮ್ಮೆ ಕೈಕುಲುಕುತ್ತಾರೆ. ಒಟ್ಟು ಎಷ್ಟು ಹಸ್ತಲಾಘವಗಳು?",
  "s4a":"ಪ್ರತಿ ಹಸ್ತಲಾಘವ ಇಬ್ಬರ ಜೋಡಿ: n ರಿಂದ 2 ಆರಿಸುವುದು.",
  "a4":"{h} ಹಸ್ತಲಾಘವಗಳು",
  "t5p":"ಎಣಿಕೆ ಸಂಭವನೀಯತೆ ಕೊಡುತ್ತದೆ: P(ಘಟನೆ) = ಅನುಕೂಲ ಆಯ್ಕೆಗಳು ÷ ಸಾಧ್ಯ ಆಯ್ಕೆಗಳು, ಪ್ರತಿ ಆಯ್ಕೆ ಸಮಾನ ಸಂಭವವಿದ್ದಾಗ (ನ್ಯಾಯಯುತ ಚೀಟಿ).",
  "q6p":"{g} ಹುಡುಗಿಯರು, {b} ಹುಡುಗರಿಂದ {k} ಜನರ ಸಮಿತಿಯನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಲಾಗಿದೆ. ಎಲ್ಲರೂ ಹುಡುಗಿಯರಾಗುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "q7p":"ಶಾಲಾ ಚೀಟಿ 1 ರಿಂದ {n} ರಲ್ಲಿ {k} ಬೇರೆ ಸಂಖ್ಯೆ ತೆಗೆಯುತ್ತದೆ; ನೀನು {k} ಸಂಖ್ಯೆ ಆರಿಸುವೆ. ಎಲ್ಲವೂ ಹೊಂದುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s7p":"ಪ್ರತಿ ಸಂಖ್ಯಾ ಗುಂಪು ಸಮಾನ ಸಂಭವ, ಕ್ರಮ ಮುಖ್ಯವಲ್ಲ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words; digit = "4-digit" words read by parse(); pw = route boost
kw:{
  en:{law:["identical objects","alike","permutation","combination","arrangements","how many ways","number of ways","factorial","npr","ncr","in how many"],
    idw:["identical","alike","same colour","same color","repeated letters"],
    ex:{books:["books","bookshelf","shelf"],cricket:["cricket team","team of","players","squad","selection"],pin:["pin ","pin-","password","otp","digit code","-digit","combination lock"],handshake:["handshake","shake hands","shakes hands"]},
    param:{r:["places"]},
    digit:["digit"],
    pw:["how many ways","in how many","permutation","combination","arrange","handshake","shake hands","-digit pin","digit pin","choose a team","team of"]},
  es:{law:["objetos idénticos","permutación","permutaciones","combinación","combinaciones","de cuántas maneras","de cuántas formas","factorial"],
    idw:["idénticos","idénticas","iguales"],
    ex:{books:["libros","estante","librero"],cricket:["críquet","equipo de","jugadores"],pin:["pin","contraseña","clave"],handshake:["apretón","apretones","se dan la mano","dar la mano"]},
    param:{r:["lugares"]},
    digit:["cifra","dígito"],
    pw:["de cuántas maneras","de cuántas formas","permutacion","combinacion","se dan la mano","apretones"]},
  hi:{law:["एक जैसी वस्तु","क्रमचय","संचय","कितने तरीक","कितने प्रकार","क्रमगुणित"],
    idw:["एक जैसी","एक जैसे","समान वस्तु"],
    ex:{books:["किताब","पुस्तक","शेल्फ़","शेल्फ"],cricket:["क्रिकेट टीम","टीम","खिलाड़ी"],pin:["पिन","पासवर्ड","ओटीपी"],handshake:["हाथ मिला"]},
    param:{r:["स्थान"]},
    digit:["अंक"],
    pw:["कितने तरीक","क्रमचय","संचय","हाथ मिला","अंकों का पिन","अंक का पिन"]},
  te:{law:["ఒకే రకమైన వస్తు","ప్రస్తార","సంయోగ","ఎన్ని విధాలుగా","ఎన్ని రకాలుగా","క్రమగుణితం"],
    idw:["ఒకేలా","ఒకే రకమైన"],
    ex:{books:["పుస్తకాలు","పుస్తకాల","అరలో"],cricket:["క్రికెట్ జట్టు","జట్టు","ఆటగాళ్ల","ఆటగాళ్ళ"],pin:["పిన్","పాస్‌వర్డ్"],handshake:["కరచాలన","షేక్ హ్యాండ్"]},
    param:{r:["స్థానాలు"]},
    digit:["అంకె"],
    pw:["ఎన్ని విధాలుగా","ఎన్ని రకాలుగా","ప్రస్తార","సంయోగ","కరచాలన"]},
  ta:{law:["ஒரே மாதிரிப் பொருள்","வரிசை மாற்ற","சேர்வு","எத்தனை வழிகளில்","எத்தனை விதமாக","தொடர் பெருக்க"],
    idw:["ஒரே மாதிரி"],
    ex:{books:["புத்தகங்கள்","புத்தக","அலமாரி"],cricket:["கிரிக்கெட் அணி","அணி","வீரர்கள்"],pin:["கடவுச்சொல்","ரகசிய எண்","இலக்க குறியீடு"],handshake:["கைகுலுக்"]},
    param:{r:["இடங்கள்"]},
    digit:["இலக்க"],
    pw:["எத்தனை வழிகளில்","எத்தனை விதமாக","வரிசை மாற்ற","கைகுலுக்","இலக்க கடவுச்சொல்"]},
  kn:{law:["ಒಂದೇ ತರಹದ ವಸ್ತು","ಕ್ರಮಯೋಜನೆ","ಸಂಯೋಜನೆ","ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ","ಎಷ್ಟು ರೀತಿಯಲ್ಲಿ","ಕ್ರಮಗುಣಿತ"],
    idw:["ಒಂದೇ ತರಹ","ಒಂದೇ ರೀತಿ"],
    ex:{books:["ಪುಸ್ತಕ","ಕಪಾಟು"],cricket:["ಕ್ರಿಕೆಟ್ ತಂಡ","ತಂಡ","ಆಟಗಾರ"],pin:["ಪಿನ್","ಪಾಸ್‌ವರ್ಡ್"],handshake:["ಕೈಕುಲುಕ","ಹಸ್ತಲಾಘವ"]},
    param:{r:["ಸ್ಥಾನಗಳು"]},
    digit:["ಅಂಕಿ"],
    pw:["ಎಷ್ಟು ವಿಧಗಳಲ್ಲಿ","ಎಷ್ಟು ರೀತಿಯಲ್ಲಿ","ಕ್ರಮಯೋಜನೆ","ಹಸ್ತಲಾಘವ","ಅಂಕಿಯ ಪಿನ್"]}
}
});
})(window.TB);
