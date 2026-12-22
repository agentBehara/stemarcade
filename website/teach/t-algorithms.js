// Algorithms (steps, Euclid's HCF, searching, sorting, flowcharts) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='algorithms', tx=TB.tr(ID);
const COL=['#ff8a65','#4fc3f7','#aed581','#ffd54f','#ba68c8','#4db6ac','#f06292','#90a4ae'];
// Euclid: a = q·b + r, repeat with (b, r) until r = 0
const euclid=(a,b)=>{ let x=Math.max(a,b), y=Math.min(a,b); const st=[]; while(y>0&&st.length<40){ const q=Math.floor(x/y), r=x%y; st.push([x,q,y,r]); x=y; y=r; } return {st,h:x}; };
// binary search probes for target g in 1..n
const halve=(n,g)=>{ let lo=1,hi=n; const pr=[]; while(lo<=hi&&pr.length<20){ const m=Math.floor((lo+hi)/2); pr.push([lo,hi,m]); if(m===g) break; if(m<g) lo=m+1; else hi=m-1; } return pr; };
const shuffle8=s=>{ const a=[1,2,3,4,5,6,7,8]; let z=(s*2654435761)>>>0; for(let i=7;i>0;i--){ z=(z*1103515245+12345)>>>0; const j=(z>>>8)%(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const big=x=>!isFinite(x)?'—':x<1e15?fmt(x):'10^'+Math.floor(Math.log10(x));
const dur=s=>s<60?fmt(s,2)+' '+tx('g.sec'):s<3600?fmt(s/60,1)+' '+tx('g.min'):s<3.15e7?fmt(s/86400,1)+' '+tx('g.day'):big(s/3.15e7)+' '+tx('g.yr');
const G=n=>({l:n,q:n*n,e:Math.pow(2,n),t:Math.pow(2,n)/1e9});
TB.topic({
id:ID, subj:'math', ord:120, short:'a = q·b + r',
hint:[],
route:[{re:"algorithm|flow ?chart|pseudo-?code|binary search|linear search|bubble sort|selection sort|loop (or|vs) formula|algoritmo|diagrama de flujo|pseudoc[oó]digo|b[uú]squeda binaria|ordenamiento", kw:'alg', s:10}],
formula:'a = q × b + r  →  (a, b) → (b, r)',
params:{ a:{l:'p.a',u:'',min:2,max:500,step:1}, b:{l:'p.b',u:'',min:1,max:500,step:1} },
examples:[
  {id:'euclid',set:{a:84,b:36}},
  {id:'search',set:{a:100,b:37}},
  {id:'sort',set:{a:8,b:3}},
  {id:'sum',set:{a:10,b:1}},
  {id:'flow',set:{a:3,b:2}},
  {id:'growth',set:{a:20,b:1}}
],
calc(p){ const a=Math.round(clamp(+p.a||2,2,500)), b=Math.round(clamp(+p.b||1,1,500)), E=euclid(a,b), g=clamp(b,1,a), pr=halve(a,g);
  return {a,b,E,h:E.h,ns:E.st.length,g,lin:g,pr,bin:pr.length,cmp:a*(a-1)/2,mer:Math.ceil(a*Math.log2(a)),sum:a*(a+1)/2,acts:3+a+b}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='euclid') return [['a',fmt(r.a)],['b',fmt(r.b)],[tx('v.steps'),fmt(r.ns)],[tx('c.hcf'),fmt(r.h)]];
  if(id==='search') return [[tx('v.n'),fmt(r.a)],[tx('v.find'),fmt(r.g)],[tx('v.lin'),fmt(r.lin)],[tx('v.bin'),fmt(r.bin)]];
  if(id==='sort') return [[tx('v.n'),fmt(r.a)],[tx('v.cmp'),fmt(r.cmp)],[tx('v.mer'),fmt(r.mer)]];
  if(id==='growth'){ const g=G(r.a); return [['n',fmt(r.a)],['n²',fmt(g.q)],['2ⁿ',big(g.e)],[tx('v.time'),dur(g.t)]]; }
  if(id==='sum') return [['n',fmt(r.a)],['1 + 2 + … + n',fmt(r.sum)],[tx('v.loop'),fmt(r.a)],[tx('v.form'),'3']];
  return [[tx('v.cups'),fmt(r.a)],[tx('v.spoons'),fmt(r.b)],[tx('v.acts'),fmt(r.acts)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], f=fmt, id=ex.id, a=r.a, b=r.b, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('idea'));
  if(id==='euclid'){ const st=r.E.st;
    out.splice(0,0,S('eu0',{a:f(a),b:f(b)}));
    out.push(S('eu1'));
    out.push(st.slice(0,3).map(s=>`${f(s[0])} = ${s[1]} × ${f(s[2])} + ${f(s[3])}`).join('; ')+(st.length>3?'; …':'')+'.');
    out.push(S(r.ns===1?'eu2one':'eu2',{n:r.ns,h:f(r.h)})+(r.h===1?' '+S('eu2h1'):''));
    out.push(S('eu3')); return out; }
  if(id==='search'){
    out.splice(0,0,S('se0',{a:f(a),g:f(r.g)}));
    out.push(S(r.lin===1?'se1one':'se1',{n:f(r.lin)}));
    out.push(S(r.bin===1?'se2one':'se2',{n:f(r.bin)}));
    out.push(S('se3')); return out; }
  if(id==='sort'){
    out.splice(0,0,S('so0',{a:f(a)}));
    out.push(S('so1'));
    out.push(S('so2',{a:f(a),a1:f(a-1),c:f(r.cmp),m:f(r.mer)}));
    out.push(S('so3')); return out; }
  if(id==='sum'){
    out.splice(0,0,S('su0',{a:f(a)}));
    out.push(S(a===1?'su1one':'su1',{a:f(a)}));
    out.push(S('su2',{a:f(a),a1:f(a+1),s:f(r.sum)}));
    out.push(S('su3')); return out; }
  if(id==='flow'){
    out.splice(0,0,S('fl0',{cups:S(a===1?'cup1':'cups',{a:f(a)}),spoons:S(b===1?'spoon1':'spoons',{b:f(b)})}));
    out.push(S('fl1'));
    out.push(S('fl2',{a:f(a),b:f(b),n:f(r.acts)}));
    out.push(S('fl3')); return out; }
  const g=G(a), e=big(g.e);
  out.splice(0,0,S('gr0',{a:f(a),q:f(g.q),e,x:e.includes('^')?' '+S('gr0x',{p:e.split('^')[1]}):''}));
  out.push(S('gr1',{t:g.t<0.01?S('hund'):dur(g.t),a:f(a),q:f(g.q),x:g.t<1?' '+S('gr1x'):''}));
  out.push(S('gr2'));
  out.push(S('gr3')); return out; },
talk(p,r,ex){ const id=ex.id, s0=r.E.st[0];
  const v={a:fmt(r.a),b:fmt(r.b),q:s0[1],r:s0[3],n:r.ns,h:fmt(r.h),l:fmt(r.lin),k:fmt(r.bin),g:fmt(r.g),c:fmt(r.cmp),m:fmt(r.mer),n1:fmt(r.a+1),s:fmt(r.sum),x:fmt(r.acts)};
  if(id==='euclid') v.a=fmt(s0[0]), v.b=fmt(s0[2]);
  if(id==='growth'){ const g=G(r.a); v.l=fmt(g.l); v.q=fmt(g.q); v.e=big(g.e); v.t=dur(g.t); }
  return [tx('t1.'+id,v),tx('t2.'+id,v),tx('t3.'+id,v),tx('t4'),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  c.fillStyle=THEME.panel; rr(c,610,70,335,455,14); c.fill();
  label(c,tx('ex.'+id),300,30,THEME.gold,17);
  if(id==='growth'){ const n=r.a, nn=done?n:Math.max(1,Math.min(n,Math.ceil(((t%8)/6)*n))), g=G(nn), top=Math.log10(Math.max(10,G(n).e))+1;
    const bars=[[tx('g.lin'),g.l,THEME.good],[tx('g.quad'),g.q,THEME.gold],[tx('g.exp'),g.e,THEME.force]];
    bars.forEach(([l,v,col],i)=>{ const y=110+i*110, w=Math.max(4,520*Math.log10(v+1)/top); c.fillStyle=col; rr(c,40,y,w,54,8); c.fill();
      txt(c,l,40,y-14,THEME.ink,15,'left',300); txt(c,big(v),Math.min(48+w,500),y+27,THEME.ink,16,'left',110); });
    txt(c,'n = '+fmt(nn)+'  ·  '+tx('c.logscale'),300,470,THEME.muted,14,'center',540);
    readout(c,['n = '+fmt(n),'n² = '+fmt(n*n),'2ⁿ = '+big(Math.pow(2,n)),tx('v.time')+': '+dur(Math.pow(2,n)/1e9)],625,90);
    label(c,tx('g.ok')+': n, n², n³',777,280,THEME.good,15); label(c,tx('g.bad')+': 2ⁿ, n!',777,320,THEME.force,15);
    label(c,'💡 '+tx('g.heur'),777,380,THEME.gold,14); return; }
  if(id==='euclid'){
    const st=r.E.st, X=st[0][0], Y=st[0][2], sc=Math.min(560/X,380/Y), ox=30, oy=90;
    const shown=done?st.length:Math.min(st.length,Math.floor(t*0.9)%(st.length+2));
    let u=X, v=Y, x=ox, y=oy;
    c.fillStyle=THEME.grid; c.fillRect(ox,oy,X*sc,Y*sc);
    for(let i=0;i<st.length&&i<shown;i++){ const q=st[i][1], col=COL[i%COL.length];
      if(u>=v){ const s=v*sc; c.fillStyle=col; if(q<=60) for(let j=0;j<q;j++){ c.fillRect(x+j*s+0.5,y+0.5,Math.max(0.5,s-1),Math.max(0.5,s-1)); } else c.fillRect(x,y,q*s,s); x+=q*s; u-=q*v; }
      else { const s=u*sc; c.fillStyle=col; if(q<=60) for(let j=0;j<q;j++){ c.fillRect(x+0.5,y+j*s+0.5,Math.max(0.5,s-1),Math.max(0.5,s-1)); } else c.fillRect(x,y,s,q*s); y+=q*s; v-=q*u; } }
    c.strokeStyle=ink; c.lineWidth=2; c.strokeRect(ox,oy,X*sc,Y*sc);
    label(c,fmt(X),ox+X*sc/2,oy-14,ink,15); label(c,fmt(Y),ox+X*sc+24,oy+Y*sc/2,ink,15,'left');
    label(c,tx('c.tile',{h:fmt(r.h)}),300,505,THEME.good,16);
    st.slice(0,16).forEach((s,i)=>{ const on=i<shown; txt(c,`${s[0]} = ${s[1]} × ${s[2]} + ${s[3]}`,625,100+i*24,on?COL[i%COL.length]:THEME.muted,16,'left',300); });
    if(shown>=st.length) txt(c,tx('c.hcf')+' = '+fmt(r.h),777,Math.min(100+st.length*24+14,505),THEME.good,20,'center',300);
  } else if(id==='search'){
    const n=r.a, g=r.g, x0=40, w=540, cw=w/n;
    const rows=[[150,tx('c.lin',{n:fmt(r.lin)})],[340,tx('c.bin',{n:fmt(r.bin)})]];
    rows.forEach(([y,l],k)=>{ c.fillStyle=THEME.grid; c.fillRect(x0,y,w,40); c.strokeStyle=THEME.muted; c.lineWidth=1;
      if(n<=60) for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*cw,y); c.lineTo(x0+i*cw,y+40); c.stroke(); }
      c.fillStyle=THEME.good; c.fillRect(x0+(g-1)*cw,y,Math.max(2,cw),40); label(c,l,x0+w/2,y-26,k?THEME.vel:THEME.fric,16); });
    if(n<=30) for(let i=1;i<=n;i++) txt(c,String(i),x0+(i-0.5)*cw,212,THEME.muted,11);
    const ph=done?1:((t*0.25)%1.25);
    const li=Math.max(1,Math.min(r.lin,Math.ceil(ph*r.lin)));
    c.fillStyle='rgba(255,160,60,0.45)'; c.fillRect(x0,150,(li-0.5)*cw,40); arrow(c,x0+(li-0.5)*cw,120,x0+(li-0.5)*cw,146,THEME.fric,'',4);
    const bi=Math.max(1,Math.min(r.bin,Math.ceil(ph*r.bin))), P=r.pr[bi-1];
    c.strokeStyle=THEME.vel; c.lineWidth=4; c.strokeRect(x0+(P[0]-1)*cw,336,(P[1]-P[0]+1)*cw,48);
    arrow(c,x0+(P[2]-0.5)*cw,300,x0+(P[2]-0.5)*cw,336,THEME.vel,'',4);
    label(c,tx('c.find',{g:fmt(g)}),x0+(g-0.5)*cw,420,THEME.good,15);
    r.pr.slice(0,14).forEach((q,i)=>{ const on=i<bi; txt(c,`${i+1}: [${q[0]} … ${q[1]}] → ${q[2]}`+(q[2]===g?' ✔':q[2]<g?' ↗':' ↙'),625,100+i*28,on?THEME.vel:THEME.muted,15,'left',300); });
  } else if(id==='sort'){
    const arr=shuffle8(r.b), seq=[]; const a=arr.slice();
    for(let i=0;i<7;i++) for(let j=0;j<7-i;j++){ const sw=a[j]>a[j+1]; if(sw){ const z=a[j]; a[j]=a[j+1]; a[j+1]=z; } seq.push([a.slice(),j,sw]); }
    const k=done?seq.length-1:Math.floor(t*2.2)%(seq.length+6), S=seq[Math.min(k,seq.length-1)], cur=S[0];
    cur.forEach((h,i)=>{ const x=60+i*64, hh=40+h*38, act=!done&&k<seq.length&&(i===S[1]||i===S[1]+1);
      c.fillStyle=act?(S[2]?THEME.force:THEME.gold):COL[(h-1)%8]; rr(c,x,470-hh,46,hh,8); c.fill();
      c.fillStyle='#ffe0b2'; c.beginPath(); c.arc(x+23,470-hh-16,15,0,7); c.fill(); txt(c,String(h),x+23,470-hh/2,'#1e2240',18); });
    c.fillStyle=THEME.muted; c.fillRect(40,470,540,4);
    if(!done&&k<seq.length&&S[2]) label(c,tx('c.swap'),60+S[1]*64+55,110,THEME.force,15);
    const doneC=done?seq.length:Math.min(k+1,seq.length);
    readout(c,[tx('c.cmp',{n:fmt(doneC)})+' / 28','n = 8 → 8 × 7 ÷ 2 = 28','n = '+fmt(r.a)+' → '+fmt(r.cmp)],625,90);
    txt(c,'n(n − 1) ÷ 2',777,260,THEME.gold,20); txt(c,tx('c.mer',{m:fmt(r.mer)}),777,300,THEME.vel,15,'center',310);
  } else if(id==='sum'){
    const n=r.a, m=Math.min(n,12), R=Math.min(18,190/m);
    for(let i=0;i<m;i++) for(let j=0;j<=i;j++){ const x=300+(j-i/2)*R*2, y=110+i*R*1.75*(m>9?1:1.2); c.fillStyle='#ff9800'; c.beginPath(); c.arc(x,y,R*0.9,0,7); c.fill(); }
    if(n>12) label(c,'… '+fmt(n),300,470,THEME.muted,15);
    const ph=done?1:((t*0.3)%1.2), i=Math.min(n,Math.max(1,Math.ceil(ph*n))), part=i*(i+1)/2;
    readout(c,[tx('c.loop',{n:fmt(n)}),'0 + 1 + 2 + … + '+fmt(i)+' = '+fmt(part),'',tx('c.form'),fmt(n)+' × '+fmt(n+1)+' ÷ 2 = '+fmt(r.sum)],620,90);
    const bw=300; c.fillStyle=THEME.grid; c.fillRect(630,330,bw,26); c.fillStyle=THEME.fric; c.fillRect(630,330,bw*i/n,26); txt(c,fmt(i)+' / '+fmt(n),780,343,ink,14);
    c.fillStyle=THEME.good; c.fillRect(630,380,Math.max(6,bw*3/Math.max(3,n)),26); txt(c,'3',640+Math.max(6,bw*3/Math.max(3,n)),393,ink,14,'left');
  } else {
    const N=[['c.start',0],['c.boil',1],['c.leaves',1],['c.pour',1],['c.d1',2],['c.sugar',1],['c.d2',2],['c.serve',1],['c.end',0]];
    const yy=i=>92+i*50, cx=230;
    const tr=[0,1,2]; for(let i=0;i<Math.min(r.a,3);i++) tr.push(3,4); for(let i=0;i<Math.min(r.b,3);i++) tr.push(5,6); tr.push(7,8);
    const at=done?8:tr[Math.floor(t*1.6)%tr.length];
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(cx,yy(0)); c.lineTo(cx,yy(8)); c.stroke();
    [[4,3],[6,5]].forEach(([d,b])=>{ c.strokeStyle=THEME.fric; c.lineWidth=3; c.beginPath(); c.moveTo(cx-110,yy(d)); c.lineTo(cx-160,yy(d)); c.lineTo(cx-160,yy(b)); c.stroke(); arrow(c,cx-160,yy(b),cx-112,yy(b),THEME.fric,'',3); txt(c,tx('c.no'),cx-140,yy(d)-12,THEME.fric,12); txt(c,tx('c.yes'),cx+20,yy(d)+30,THEME.good,12,'left'); });
    N.forEach(([k,s],i)=>{ const y=yy(i), on=i===at, w=210, h=34; c.fillStyle=on?THEME.gold:THEME.panel; c.strokeStyle=on?THEME.gold:ink; c.lineWidth=2;
      if(s===2){ c.beginPath(); c.moveTo(cx,y-h/2-4); c.lineTo(cx+w/2,y); c.lineTo(cx,y+h/2+4); c.lineTo(cx-w/2,y); c.closePath(); }
      else if(s===0) rr(c,cx-w/2+30,y-h/2,w-60,h,17); else { c.beginPath(); c.rect(cx-w/2,y-h/2,w,h); }
      c.fill(); c.stroke(); txt(c,tx(k,{a:fmt(r.a),b:fmt(r.b)}),cx,y,on?'#1e2240':ink,14,'center',w-30); });
    const cups=Math.min(r.a,6), sp=Math.min(r.b,6);
    for(let i=0;i<cups;i++){ const x=400+(i%3)*60, y=150+Math.floor(i/3)*80; c.fillStyle='#fff'; rr(c,x,y,44,40,6); c.fill(); c.fillStyle='#a1662f'; c.fillRect(x+4,y+8,36,28); }
    for(let i=0;i<sp;i++){ c.fillStyle='#eeeeee'; c.beginPath(); c.arc(410+i*28,360,9,0,7); c.fill(); }
    if(!done){ const st=(t*2)%1; c.strokeStyle='rgba(200,200,200,0.6)'; c.lineWidth=2; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(420+i*40,140-st*30); c.quadraticCurveTo(430+i*40,120-st*30,420+i*40,100-st*30); c.stroke(); } }
    readout(c,[tx('c.acts',{n:fmt(r.acts)}),'3 + '+fmt(r.a)+' + '+fmt(r.b)+' = '+fmt(r.acts)],625,90);
    [tx('c.seq'),tx('c.sel'),tx('c.rep')].forEach((s,i)=>txt(c,s,640,200+i*34,[THEME.vel,THEME.gold,THEME.fric][i],15,'left',295));
  }
},
problems(p,r,ex){
  const id=ex.id, EL=E=>E.st.map(s=>`${s[0]} = ${s[1]} × ${s[2]} + ${s[3]}`);
  let cur;
  if(id==='euclid') cur={from:true,q:tx('q1.euclid',{a:fmt(r.a),b:fmt(r.b)}),steps:[...EL(r.E).slice(0,10),tx('s.stop')],ans:tx('c.hcf')+' = '+fmt(r.h)};
  else if(id==='search') cur={from:true,q:tx('q1.search',{n:fmt(r.a),g:fmt(r.g)}),steps:[tx('s1.lin',{g:fmt(r.g)}),tx('s1.bin'),r.pr.map(q=>q[2]).join(' → ')],ans:tx('a1.search',{l:fmt(r.lin),k:fmt(r.bin)})};
  else if(id==='sort') cur={from:true,q:tx('q1.sort',{n:fmt(r.a)}),steps:['n(n − 1) ÷ 2',`${fmt(r.a)} × ${fmt(r.a-1)} ÷ 2 = ${fmt(r.cmp)}`],ans:tx('a.cmp',{c:fmt(r.cmp)})};
  else if(id==='sum') cur={from:true,q:tx('q1.sum',{n:fmt(r.a)}),steps:[`n(n + 1) ÷ 2 = ${fmt(r.a)} × ${fmt(r.a+1)} ÷ 2 = ${fmt(r.sum)}`,tx('s.loop',{n:fmt(r.a)})],ans:tx('a1.sum',{s:fmt(r.sum),n:fmt(r.a)})};
  else if(id==='growth'){ const g=G(r.a); cur={from:true,q:tx('q1.growth',{a:fmt(r.a)}),steps:[`n² = ${fmt(r.a)} × ${fmt(r.a)} = ${fmt(g.q)}`,`2^${fmt(r.a)} = ${big(g.e)}`,`${big(g.e)} ÷ 10⁹ s → ${dur(g.t)}`],ans:tx('a1.growth',{q:fmt(g.q),e:big(g.e),t:dur(g.t)})}; }
  else cur={from:true,q:tx('q1.flow',{a:fmt(r.a),b:fmt(r.b)}),steps:[tx('s.flow'),`3 + ${fmt(r.a)} + ${fmt(r.b)} = ${fmt(r.acts)}`],ans:tx('a.acts',{s:fmt(r.acts)})};
  const P=pick([[48,18],[105,45],[252,198],[91,65],[144,60],[396,84]]), E2=euclid(P[0],P[1]);
  const q2={q:tx('q1.euclid',{a:P[0],b:P[1]}),steps:[...EL(E2),tx('s.stop')],ans:tx('c.hcf')+' = '+E2.h};
  const n3=pick([100,1000,64,500,30]), k3=Math.floor(Math.log2(n3))+1;
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3a'),`2^${k3} = ${Math.pow(2,k3)} > ${n3}`,tx('s3b',{n:n3})],ans:tx('a3',{k:k3,n:n3})};
  const n4=pick([20,50,100,200,40]);
  const q4={q:tx('q1.sum',{n:n4}),steps:[`n(n + 1) ÷ 2 = ${n4} × ${n4+1} ÷ 2 = ${n4*(n4+1)/2}`,tx('s.loop',{n:n4})],ans:tx('a1.sum',{s:n4*(n4+1)/2,n:n4})};
  const n5=pick([5,10,20,30]), c5=n5*(n5-1)/2, c6=2*n5*(2*n5-1)/2;
  const q5={q:tx('q5',{n:n5,m:2*n5}),steps:[`${n5} × ${n5-1} ÷ 2 = ${c5}`,`${2*n5} × ${2*n5-1} ÷ 2 = ${c6}`,tx('s5',{f:fmt(c6/c5,1)})],ans:tx('a5',{c:c5,d:c6})};
  const x0=pick([1,3,5]), L=pick([50,100,200]); let x=x0, k=0; const tr=[]; while(x<=L){ x*=2; k++; tr.push(x); }
  const q6={q:tx('q6',{x:x0,L}),steps:[tr.join(' → '),tx('s6',{k,x})],ans:tx('a6',{k,x})};
  const q7={q:tx('q7'),steps:[tx('s7a'),tx('s7b')],ans:tx('a7')};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const id=x.ex&&x.ex.id, bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  if(id==='search'&&bare.length>1){ const v=bare.slice(0,2).map(n=>n.v).sort((a,b)=>b-a); setP('a',v[0],tx('v.n')+' = '+fmt(v[0])); setP('b',v[1],tx('v.find')+' = '+fmt(v[1])); }
  else if(id==='sort'||id==='sum'){ const v=Math.max(...bare.map(n=>n.v)); setP('a',v,'n = '+fmt(v)); bare.forEach(n=>{ n.kind='used'; }); }
  else if(id==='flow'){ setP('a',bare[0].v,tx('v.cups')+' = '+fmt(bare[0].v)); if(bare[1]) setP('b',bare[1].v,tx('v.spoons')+' = '+fmt(bare[1].v)); }
  else { setP('a',bare[0].v,'a = '+fmt(bare[0].v)); if(bare[1]) setP('b',bare[1].v,'b = '+fmt(bare[1].v)); }
  bare.slice(0,2).forEach(n=>{ n.kind='used'; }); },
tests:[
  ["en","Euclid's algorithm: HCF of 84 and 36 by division steps","euclid",{"a":84,"b":36}],
  ["en","binary search vs linear search: find roll number 37 in a register of 100","search",{"a":100,"b":37}],
  ["en","bubble sort: line up 8 students by height for assembly","sort",{"a":8}],
  ["en","loop or formula: add 1 + 2 + ... up to 10, stack of oranges","sum",{"a":10}],
  ["en","flowchart for making tea: 3 cups with 2 spoons of sugar","flow",{"a":3,"b":2}],
  ["es","algoritmo de Euclides: MCD de 105 y 45 paso a paso","euclid",{"a":105,"b":45}],
  ["es","diagrama de flujo para preparar té: 4 tazas y 1 cucharada de azúcar","flow",{"a":4,"b":1}],
  ["hi","यूक्लिड विभाजन एल्गोरिदम: 84 और 36 का म.स.","euclid",{"a":84,"b":36}],
  ["hi","रजिस्टर में 100 रोल नंबर, 37 खोजो, बाइनरी सर्च एल्गोरिदम","search",{"a":100,"b":37}],
  ["te","యూక్లిడ్ భాగహార అల్గారిథం: 84, 36","euclid",{"a":84,"b":36}],
  ["te","టీ తయారీ ఫ్లోచార్ట్: 3 కప్పులు, 2 చెంచాల చక్కెర","flow",{"a":3,"b":2}],
  ["ta","யூக்ளிட் வகுத்தல் அல்காரிதம்: 84, 36 மீ.பொ.வ","euclid",{"a":84,"b":36}],
  ["ta","உயரப்படி வரிசைப்படுத்தும் அல்காரிதம்: 8 மாணவர்கள்","sort",{"a":8}],
  ["kn","ಯೂಕ್ಲಿಡ್ ಭಾಗಾಕಾರ ಅಲ್ಗಾರಿದಮ್: 84 ಮತ್ತು 36","euclid",{"a":84,"b":36}],
  ["kn","ಕಿತ್ತಳೆ ರಾಶಿ ಅಲ್ಗಾರಿದಮ್: 1 + 2 + … + 10 ಸೂತ್ರ ಅಥವಾ ಲೂಪ್","sum",{"a":10}],
  ["en", "algorithm efficiency: reasonable vs unreasonable time, trying every route with 20 stops", "growth", {"a": 20}],
  ["es", "algoritmos: tiempo razonable o exponencial, probar todas las rutas con 20 paradas", "growth", {"a": 20}],
  ["hi", "एल्गोरिदम: उचित बनाम घातांकी समय, हर रास्ता आज़माना", "growth", {}],
  ["te", "అల్గారిథం: సహేతుక vs ఘాతాంక సమయం, ప్రతి దారి", "growth", {}],
  ["ta", "அல்காரிதம்: ஏற்கத்தக்க நேரமா அடுக்கு நேரமா, எல்லா வழிகளையும் முயல்", "growth", {}],
  ["kn", "ಅಲ್ಗಾರಿದಮ್: ಸಮಂಜಸ ಸಮಯ ಮತ್ತು ಘಾತೀಯ ಸಮಯ, ಎಲ್ಲ ದಾರಿ", "growth", {}]
],
i18n:{
 en:{
  "sw.idea":"An <b>algorithm</b> is a list of exact steps that always finishes, like a recipe a computer can follow. We compare algorithms by <b>counting steps</b>.","sw.eu0":"A floor is {a} by {b} units. What is the biggest square tile that fits exactly? That size is the HCF (highest common factor) of {a} and {b}.","sw.eu1":"<b>Euclid's method</b>: divide the big number by the small one and keep the remainder (what is left over). Repeat with the small number and the remainder until nothing is left.","sw.eu2":"Remainder 0 after {n} steps, so the HCF is <b>{h}</b>: tiles {h} × {h}.","sw.eu2one":"Remainder 0 after {n} step, so the HCF is <b>{h}</b>: tiles {h} × {h}.","sw.eu2h1":"(Only 1: the numbers share no factor.)","sw.eu3":"Try it: pick two numbers where one is a multiple of the other. Euclid finishes in one step.","sw.se0":"A register has {a} roll numbers in order. We look for number {g}.","sw.se1":"<b>One by one</b> from the top: {n} checks.","sw.se1one":"<b>One by one</b> from the top: {n} check.","sw.se2":"<b>Halving</b> (binary search): look at the middle, throw away the half that cannot hold it, repeat. Only <b>{n} checks</b>. It works only if the list is sorted.","sw.se2one":"<b>Halving</b> (binary search): look at the middle, throw away the half that cannot hold it, repeat. Only <b>{n} check</b>. It works only if the list is sorted.","sw.se3":"Try it: double the list size. One by one can take twice as long; halving needs just one more check.","sw.so0":"{a} students must line up from shortest to tallest.","sw.so1":"<b>Bubble sort</b>: compare two neighbours, swap them if the taller is first, and walk down the line again and again.","sw.so2":"For {a} students that is up to {a} × {a1} ÷ 2 = <b>{c} comparisons</b>. A smarter method (merge sort) needs only about {m}.","sw.so3":"Try it: double the number of students. Bubble sort needs about four times the work.","sw.su0":"Add up 1 + 2 + 3 + … + {a}.","sw.su1":"<b>Loop</b>: start at 0 and add each number in turn: {a} additions.","sw.su1one":"<b>Loop</b>: start at 0 and add each number in turn: {a} addition.","sw.su2":"<b>Formula</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, in just 3 operations. Same answer, far fewer steps.","sw.su3":"Try it: make n bigger. The loop keeps growing; the formula stays at 3 steps.","sw.cup1":"1 cup","sw.cups":"{a} cups","sw.spoon1":"1 spoon","sw.spoons":"{b} spoons","sw.fl0":"Make {cups} of tea with {spoons} of sugar, drawn as a flowchart (a picture of the steps).","sw.fl1":"A flowchart uses three building blocks: boxes in <b>order</b>, a diamond that asks a <b>yes/no</b> question, and an arrow that <b>loops back</b> to repeat.","sw.fl2":"Steps: boil, add leaves, serve (3), plus {a} pours and {b} spoons: 3 + {a} + {b} = <b>{n} actions</b>.","sw.fl3":"Try it: add a cup. The loop arrow runs one more time.","sw.gr0":"A van must visit {a} stops. Some algorithms take {a} steps, some {q} (that number times itself), and trying every choice takes 2 multiplied {a} times = {e}{x}.","sw.gr0x":"(10^{p} means 1 followed by {p} zeros)","sw.hund":"less than a hundredth of a second","sw.gr1":"At a billion steps a second, that last one takes <b>{t}</b>. Growing like {a} or {q} is <b>reasonable</b>; doubling with every extra stop is <b>unreasonable</b>{x}.","sw.gr1x":"(it is still quick here, but not for long)","sw.gr2":"A shortcut rule (a heuristic), such as \"go to the nearest stop next\", gives a good route fast, but not always the best.","sw.gr3":"Try it: add one stop. The slowest method doubles its time every time.",
  "name":"Algorithms: Steps, Euclid's HCF, Searching & Sorting",
  "fsub":"an algorithm is a finite list of exact steps; Euclid: divide a by b, keep the remainder r, repeat with (b, r) until r = 0 — the last divisor is the HCF (GCD)",
  "idea":"An algorithm is a recipe that a person or a computer can follow exactly: steps in order (sequence), choices (if … then) and repeats (loops). A good algorithm always finishes, gives the right answer and uses few steps — so we count steps to compare two methods.",
  "p.a":"number a","p.b":"number b",
  "ex.euclid":"🧱 Euclid's HCF: square floor tiles","ex.search":"🔍 Finding a roll number in a register","ex.sort":"📏 Lining up by height for assembly","ex.sum":"🍊 1 + 2 + … + n: loop or formula","ex.flow":"🍵 Making tea: a flowchart",
  "v.steps":"division steps","v.n":"names in the list","v.find":"number to find","v.lin":"checks one by one","v.bin":"checks by halving","v.cmp":"bubble sort comparisons","v.mer":"merge sort (about)","v.loop":"additions in a loop","v.form":"operations with the formula","v.cups":"cups","v.spoons":"spoons of sugar","v.acts":"actions carried out",
  "t1.euclid":"Divide {a} by {b}: {a} = {q} × {b} + {r}. Then do the same with {b} and the remainder {r}.",
  "t2.euclid":"The remainder gets smaller every time, so the algorithm must stop: here after {n} steps, with HCF = {h}. Tiles of {h} × {h} are the biggest squares that cover the floor exactly.",
  "t3.euclid":"Ask: why is HCF(a, b) the same as HCF(b, r)? (Any number that divides a and b also divides r = a − q × b.) Compare with prime factorisation for big numbers.",
  "t1.search":"One by one: starting at the top, finding number {g} in a list of {a} takes {l} checks.",
  "t2.search":"Halving (binary search): in a sorted list, check the middle and throw away the half that cannot hold it. Only {k} checks here.",
  "t3.search":"Ask: about how many checks does halving need for 1000 names? (About 10, since 2 × 2 × … ten times = 1024.) Halving only works if the list is sorted.",
  "t1.sort":"Bubble sort compares two neighbours and swaps them if they are in the wrong order, pass after pass. For {a} students that is up to {c} comparisons.",
  "t2.sort":"Comparisons grow like n²: double the line and the work is about four times. Merge sort needs only about {m} for {a} students.",
  "t3.sort":"Ask: after the first pass, where is the tallest student? (At the end — the biggest value 'bubbles' to the top.)",
  "t1.sum":"Loop: start at 0 and add 1, then 2, then 3 … up to {a}: that is {a} additions.",
  "t2.sum":"Formula: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, in just 3 operations. Same answer, far fewer steps.",
  "t3.sum":"Ask: which is easier to read, and which is faster for n = 1 000 000? Choosing the right control structure is part of programming.",
  "t1.flow":"Decompose 'make tea' into small jobs: boil, add leaves, pour, sweeten, serve. For {a} cups and {b} spoons of sugar that is {x} actions.",
  "t2.flow":"The flowchart uses all three building blocks: sequence (boxes in order), selection (a diamond asks yes or no) and repetition (an arrow loops back).",
  "t3.flow":"Ask: write the same steps as pseudocode in your own words, for example 'repeat {a} times: pour a cup'.",
  "t4":"Every algorithm needs a clear start and end, exact steps that leave nothing to guess, and it must finish. Counting steps tells us which procedure is more efficient.",
  "t5":"Decomposition: break a big problem into small parts, solve each part, then join them. Computers, cooks and engineers all work this way.",
  "q1.euclid":"Use Euclid's algorithm to find the HCF of {a} and {b}.",
  "s.stop":"The remainder is 0, so stop: the last divisor is the HCF.",
  "q1.search":"On the board: a sorted register has {n} roll numbers. How many checks find number {g} one by one, and how many by halving?",
  "s1.lin":"One by one: check 1, 2, 3 … until {g}.",
  "s1.bin":"Halving: check the middle each time:",
  "a1.search":"one by one: {l} checks; halving: {k} checks",
  "q1.sort":"On the board: at most how many comparisons does bubble sort make to line up {n} students?",
  "a.cmp":"{c} comparisons",
  "q1.sum":"Find 1 + 2 + … + {n} with the formula. How many additions would a loop need?",
  "s.loop":"A loop adds the numbers one at a time: {n} additions.",
  "a1.sum":"sum = {s}; a loop needs {n} additions, the formula 3 operations",
  "q1.flow":"On the board: tea for {a} cups with {b} spoons of sugar. How many actions does the flowchart carry out?",
  "s.flow":"actions = boil + add leaves + serve + one pour per cup + one spoon at a time",
  "a.acts":"{s} actions",
  "q3":"A sorted list has {n} names. At most how many checks does halving (binary search) need? And one by one?",
  "s3a":"Each check halves the list, so find the smallest k with 2^k bigger than the list size:",
  "s3b":"One by one, the name could be last: {n} checks.",
  "a3":"halving: at most {k} checks; one by one: up to {n}",
  "q5":"Bubble sort: at most how many comparisons for {n} items? And for {m} items?",
  "s5":"Doubling the list makes about {f} times the work (it grows like n²).",
  "a5":"{c} comparisons, then {d} comparisons",
  "q6":"A flowchart: start with x = {x}. Repeat 'x ← x × 2' while x ≤ {L}. How many times does the loop run, and what is x at the end?",
  "s6":"Count the arrows: the loop ran {k} times and stopped at x = {x}.",
  "a6":"{k} times; x = {x}",
  "c.hcf":"HCF","c.tile":"largest square tile: {h} × {h}","c.lin":"one by one: {n} checks","c.bin":"halving: {n} checks","c.find":"find {g}","c.swap":"swap!","c.cmp":"comparisons: {n}","c.mer":"merge sort: about {m}",
  "c.loop":"loop: {n} additions","c.form":"formula: 3 operations",
  "c.start":"Start","c.boil":"Boil water","c.leaves":"Add tea leaves","c.pour":"Pour a cup","c.d1":"{a} cups poured?","c.sugar":"Add a spoon of sugar","c.d2":"{b} spoons added?","c.serve":"Serve","c.end":"End","c.yes":"yes","c.no":"no","c.acts":"actions: {n}",
  "c.seq":"▭ sequence: one step after another","c.sel":"◇ selection: a yes/no question","c.rep":"↺ repetition: loop back",
  "ex.growth":"🗺️ Reasonable vs unreasonable time: trying every route",
  "t1.growth":"For n = {a} stops: a linear algorithm needs {l} steps, a quadratic one {q}, and trying every subset needs 2ⁿ = {e}. At a billion steps per second that last one takes {t}.",
  "t2.growth":"Polynomial times (n, n², n³) are reasonable; exponential times (2ⁿ) become unreasonable as n grows. A heuristic, such as always visiting the nearest stop next, gives a good answer fast, but not always the best.",
  "t3.growth":"Ask: add one more stop. What happens to n, to n² and to 2ⁿ? (2ⁿ doubles every time.)",
  "t6":"Some problems cannot be solved by any algorithm: no program can decide, for every program and input, whether it will stop (the halting problem). Such problems are undecidable.",
  "t7":"Generalise: once you see a pattern in one problem (searching a register), reuse it for others (contacts, words, prices). New algorithms are often built by combining and changing ones we already know.",
  "v.time":"time for 2ⁿ at 10⁹ steps per second",
  "c.logscale":"bar length on a log scale",
  "g.lin":"linear n",
  "g.quad":"quadratic n²",
  "g.exp":"exponential 2ⁿ",
  "g.ok":"reasonable",
  "g.bad":"unreasonable",
  "g.heur":"heuristic: nearest stop first",
  "g.sec":"s",
  "g.min":"min",
  "g.day":"days",
  "g.yr":"years",
  "q1.growth":"On the board: n = {a}. How many steps do n² and 2ⁿ need, and how long does 2ⁿ take at 10⁹ steps per second?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"Can anyone write a program that looks at any program and its input and always says correctly whether it will stop?",
  "s7a":"Turing showed in 1936 that such a program would contradict itself.",
  "s7b":"So the halting problem is undecidable: no algorithm solves every case.",
  "a7":"no: the halting problem is undecidable"
 },
 es:{
  "sw.idea":"Un <b>algoritmo</b> es una lista de pasos exactos que siempre termina, como una receta que una computadora puede seguir. Comparamos algoritmos <b>contando pasos</b>.","sw.eu0":"Un piso mide {a} por {b} unidades. ¿Cuál es la baldosa cuadrada más grande que cabe exacta? Ese tamaño es el MCD (máximo común divisor) de {a} y {b}.","sw.eu1":"<b>Método de Euclides</b>: divide el número grande entre el pequeño y quédate con el resto (lo que sobra). Repite con el número pequeño y el resto hasta que no sobre nada.","sw.eu2":"Resto 0 después de {n} pasos, así que el MCD es <b>{h}</b>: baldosas de {h} × {h}.","sw.eu2one":"Resto 0 después de {n} paso, así que el MCD es <b>{h}</b>: baldosas de {h} × {h}.","sw.eu2h1":"(Solo 1: los números no comparten ningún divisor.)","sw.eu3":"Pruébalo: elige dos números donde uno sea múltiplo del otro. Euclides termina en un solo paso.","sw.se0":"Un registro tiene {a} números de lista en orden. Buscamos el número {g}.","sw.se1":"<b>Uno por uno</b> desde arriba: {n} revisiones.","sw.se1one":"<b>Uno por uno</b> desde arriba: {n} revisión.","sw.se2":"<b>Por mitades</b> (búsqueda binaria): mira el del medio, descarta la mitad donde no puede estar y repite. Solo <b>{n} revisiones</b>. Funciona solo si la lista está ordenada.","sw.se2one":"<b>Por mitades</b> (búsqueda binaria): mira el del medio, descarta la mitad donde no puede estar y repite. Solo <b>{n} revisión</b>. Funciona solo si la lista está ordenada.","sw.se3":"Pruébalo: duplica el tamaño de la lista. Uno por uno puede tardar el doble; por mitades solo necesita una revisión más.","sw.so0":"{a} estudiantes deben formarse del más bajo al más alto.","sw.so1":"<b>Método burbuja</b>: compara dos vecinos, intercámbialos si el más alto va primero, y recorre la fila una y otra vez.","sw.so2":"Para {a} estudiantes son hasta {a} × {a1} ÷ 2 = <b>{c} comparaciones</b>. Un método más listo (ordenamiento por mezcla) necesita solo unas {m}.","sw.so3":"Pruébalo: duplica el número de estudiantes. El método burbuja necesita unas cuatro veces más trabajo.","sw.su0":"Suma 1 + 2 + 3 + … + {a}.","sw.su1":"<b>Bucle</b>: empieza en 0 y suma cada número por turno: {a} sumas.","sw.su1one":"<b>Bucle</b>: empieza en 0 y suma cada número por turno: {a} suma.","sw.su2":"<b>Fórmula</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, en solo 3 operaciones. La misma respuesta, con muchos menos pasos.","sw.su3":"Pruébalo: haz n más grande. El bucle sigue creciendo; la fórmula se queda en 3 pasos.","sw.cup1":"1 taza","sw.cups":"{a} tazas","sw.spoon1":"1 cucharada","sw.spoons":"{b} cucharadas","sw.fl0":"Prepara {cups} de té con {spoons} de azúcar, dibujado como diagrama de flujo (un dibujo de los pasos).","sw.fl1":"Un diagrama de flujo usa tres piezas: cajas en <b>orden</b>, un rombo que hace una pregunta de <b>sí/no</b>, y una flecha que <b>vuelve atrás</b> para repetir.","sw.fl2":"Pasos: hervir, añadir hojas, ofrecer (3), más {a} tazas servidas y {b} cucharadas: 3 + {a} + {b} = <b>{n} acciones</b>.","sw.fl3":"Pruébalo: añade una taza. La flecha del bucle da una vuelta más.","sw.gr0":"Una camioneta debe visitar {a} paradas. Algunos algoritmos tardan {a} pasos, otros {q} (ese número por sí mismo), y probar todas las opciones lleva 2 multiplicado {a} veces = {e}{x}.","sw.gr0x":"(10^{p} significa un 1 seguido de {p} ceros)","sw.hund":"menos de una centésima de segundo","sw.gr1":"A mil millones de pasos por segundo, este último tarda <b>{t}</b>. Crecer como {a} o {q} es <b>razonable</b>; duplicarse con cada parada extra <b>no es razonable</b>{x}.","sw.gr1x":"(aquí todavía es rápido, pero no por mucho tiempo)","sw.gr2":"Una regla atajo (una heurística), como «ve a la parada más cercana», da una buena ruta rápido, pero no siempre la mejor.","sw.gr3":"Pruébalo: añade una parada. El método más lento duplica su tiempo cada vez.",
  "name":"Algoritmos: pasos, MCD de Euclides, búsqueda y ordenamiento",
  "fsub":"un algoritmo es una lista finita de pasos exactos; Euclides: divide a entre b, guarda el resto r y repite con (b, r) hasta que r = 0 — el último divisor es el MCD",
  "idea":"Un algoritmo es una receta que una persona o una computadora puede seguir al pie de la letra: pasos en orden (secuencia), decisiones (si … entonces) y repeticiones (bucles). Un buen algoritmo siempre termina, da la respuesta correcta y usa pocos pasos; por eso contamos pasos para comparar dos métodos.",
  "p.a":"número a","p.b":"número b",
  "ex.euclid":"🧱 MCD de Euclides: baldosas cuadradas","ex.search":"🔍 Buscar un número de lista en el registro","ex.sort":"📏 Formarse por estatura en el acto escolar","ex.sum":"🍊 1 + 2 + … + n: bucle o fórmula","ex.flow":"🍵 Preparar té: un diagrama de flujo",
  "v.steps":"pasos de división","v.n":"nombres en la lista","v.find":"número a buscar","v.lin":"revisiones uno por uno","v.bin":"revisiones por mitades","v.cmp":"comparaciones del método burbuja","v.mer":"ordenamiento por mezcla (aprox.)","v.loop":"sumas en un bucle","v.form":"operaciones con la fórmula","v.cups":"tazas","v.spoons":"cucharadas de azúcar","v.acts":"acciones realizadas",
  "t1.euclid":"Divide {a} entre {b}: {a} = {q} × {b} + {r}. Luego haz lo mismo con {b} y el resto {r}.",
  "t2.euclid":"El resto se hace más pequeño cada vez, así que el algoritmo debe terminar: aquí tras {n} pasos, con MCD = {h}. Las baldosas de {h} × {h} son los cuadrados más grandes que cubren el piso exactamente.",
  "t3.euclid":"Pregunta: ¿por qué MCD(a, b) es igual a MCD(b, r)? (Todo número que divide a a y a b también divide a r = a − q × b.) Compáralo con la factorización en primos para números grandes.",
  "t1.search":"Uno por uno: empezando desde arriba, encontrar el número {g} en una lista de {a} lleva {l} revisiones.",
  "t2.search":"Por mitades (búsqueda binaria): en una lista ordenada, revisa el centro y descarta la mitad donde no puede estar. Aquí solo {k} revisiones.",
  "t3.search":"Pregunta: ¿cuántas revisiones necesita la búsqueda por mitades para 1000 nombres? (Unas 10, porque 2 × 2 × … diez veces = 1024.) Solo funciona si la lista está ordenada.",
  "t1.sort":"El método burbuja compara dos vecinos y los intercambia si están en mal orden, pasada tras pasada. Para {a} estudiantes son hasta {c} comparaciones.",
  "t2.sort":"Las comparaciones crecen como n²: si la fila se duplica, el trabajo es unas cuatro veces mayor. El ordenamiento por mezcla necesita solo unas {m} para {a} estudiantes.",
  "t3.sort":"Pregunta: después de la primera pasada, ¿dónde queda el más alto? (Al final: el valor mayor «sube» como una burbuja.)",
  "t1.sum":"Bucle: empieza en 0 y suma 1, luego 2, luego 3 … hasta {a}: son {a} sumas.",
  "t2.sum":"Fórmula: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, en solo 3 operaciones. Misma respuesta, muchos menos pasos.",
  "t3.sum":"Pregunta: ¿cuál es más fácil de leer y cuál es más rápido para n = 1 000 000? Elegir la estructura de control adecuada es parte de programar.",
  "t1.flow":"Descompón «preparar té» en tareas pequeñas: hervir, añadir hojas, servir en tazas, endulzar, ofrecer. Para {a} tazas y {b} cucharadas de azúcar son {x} acciones.",
  "t2.flow":"El diagrama de flujo usa los tres bloques básicos: secuencia (cajas en orden), selección (un rombo pregunta sí o no) y repetición (una flecha vuelve atrás).",
  "t3.flow":"Pregunta: escribe los mismos pasos como pseudocódigo con tus palabras, por ejemplo «repetir {a} veces: servir una taza».",
  "t4":"Todo algoritmo necesita un inicio y un fin claros, pasos exactos que no dejen nada a adivinar, y debe terminar. Contar pasos nos dice qué procedimiento es más eficiente.",
  "t5":"Descomposición: divide un problema grande en partes pequeñas, resuelve cada parte y luego únelas. Computadoras, cocineros e ingenieros trabajan así.",
  "q1.euclid":"Usa el algoritmo de Euclides para hallar el MCD de {a} y {b}.",
  "s.stop":"El resto es 0, así que termina: el último divisor es el MCD.",
  "q1.search":"En la pizarra: un registro ordenado tiene {n} números de lista. ¿Cuántas revisiones encuentran el número {g} uno por uno y cuántas por mitades?",
  "s1.lin":"Uno por uno: revisa 1, 2, 3 … hasta {g}.",
  "s1.bin":"Por mitades: revisa el centro cada vez:",
  "a1.search":"uno por uno: {l} revisiones; por mitades: {k} revisiones",
  "q1.sort":"En la pizarra: ¿cuántas comparaciones hace como máximo el método burbuja para formar a {n} estudiantes?",
  "a.cmp":"{c} comparaciones",
  "q1.sum":"Halla 1 + 2 + … + {n} con la fórmula. ¿Cuántas sumas necesitaría un bucle?",
  "s.loop":"Un bucle suma los números de uno en uno: {n} sumas.",
  "a1.sum":"suma = {s}; un bucle necesita {n} sumas, la fórmula 3 operaciones",
  "q1.flow":"En la pizarra: té para {a} tazas con {b} cucharadas de azúcar. ¿Cuántas acciones realiza el diagrama de flujo?",
  "s.flow":"acciones = hervir + añadir hojas + ofrecer + una por cada taza + una por cada cucharada",
  "a.acts":"{s} acciones",
  "q3":"Una lista ordenada tiene {n} nombres. ¿Cuántas revisiones necesita como máximo la búsqueda por mitades (binaria)? ¿Y uno por uno?",
  "s3a":"Cada revisión parte la lista a la mitad; busca el menor k con 2^k mayor que el tamaño de la lista:",
  "s3b":"Uno por uno, el nombre podría ser el último: {n} revisiones.",
  "a3":"por mitades: como máximo {k} revisiones; uno por uno: hasta {n}",
  "q5":"Método burbuja: ¿cuántas comparaciones como máximo para {n} elementos? ¿Y para {m}?",
  "s5":"Duplicar la lista da unas {f} veces más trabajo (crece como n²).",
  "a5":"{c} comparaciones, luego {d} comparaciones",
  "q6":"Un diagrama de flujo: empieza con x = {x}. Repite «x ← x × 2» mientras x ≤ {L}. ¿Cuántas veces se ejecuta el bucle y cuánto vale x al final?",
  "s6":"Cuenta las flechas: el bucle se ejecutó {k} veces y paró en x = {x}.",
  "a6":"{k} veces; x = {x}",
  "c.hcf":"MCD","c.tile":"baldosa cuadrada más grande: {h} × {h}","c.lin":"uno por uno: {n} revisiones","c.bin":"por mitades: {n} revisiones","c.find":"buscar {g}","c.swap":"¡cambio!","c.cmp":"comparaciones: {n}","c.mer":"por mezcla: unas {m}",
  "c.loop":"bucle: {n} sumas","c.form":"fórmula: 3 operaciones",
  "c.start":"Inicio","c.boil":"Hervir agua","c.leaves":"Añadir hojas de té","c.pour":"Servir una taza","c.d1":"¿{a} tazas servidas?","c.sugar":"Añadir una cucharada","c.d2":"¿{b} cucharadas?","c.serve":"Ofrecer","c.end":"Fin","c.yes":"sí","c.no":"no","c.acts":"acciones: {n}",
  "c.seq":"▭ secuencia: un paso tras otro","c.sel":"◇ selección: pregunta sí/no","c.rep":"↺ repetición: volver atrás",
  "ex.growth":"🗺️ Tiempo razonable o no: probar todas las rutas",
  "t1.growth":"Para n = {a} paradas: un algoritmo lineal necesita {l} pasos, uno cuadrático {q}, y probar todos los subconjuntos 2ⁿ = {e}. A mil millones de pasos por segundo, este último tarda {t}.",
  "t2.growth":"Los tiempos polinómicos (n, n², n³) son razonables; los exponenciales (2ⁿ) dejan de serlo al crecer n. Una heurística, como ir siempre a la parada más cercana, da una buena respuesta rápido, pero no siempre la mejor.",
  "t3.growth":"Pregunta: añade una parada más. ¿Qué pasa con n, con n² y con 2ⁿ? (2ⁿ se duplica cada vez.)",
  "t6":"Algunos problemas no los resuelve ningún algoritmo: ningún programa puede decidir, para todo programa y entrada, si terminará (el problema de la parada). Son problemas indecidibles.",
  "t7":"Generaliza: cuando ves un patrón en un problema (buscar en el registro), reutilízalo en otros (contactos, palabras, precios). Los algoritmos nuevos suelen combinar y modificar otros que ya conocemos.",
  "v.time":"tiempo de 2ⁿ a 10⁹ pasos por segundo",
  "c.logscale":"longitud de barra en escala logarítmica",
  "g.lin":"lineal n",
  "g.quad":"cuadrático n²",
  "g.exp":"exponencial 2ⁿ",
  "g.ok":"razonable",
  "g.bad":"no razonable",
  "g.heur":"heurística: la parada más cercana",
  "g.sec":"s",
  "g.min":"min",
  "g.day":"días",
  "g.yr":"años",
  "q1.growth":"En la pizarra: n = {a}. ¿Cuántos pasos necesitan n² y 2ⁿ, y cuánto tarda 2ⁿ a 10⁹ pasos por segundo?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"¿Se puede escribir un programa que mire cualquier programa y su entrada y diga siempre bien si terminará?",
  "s7a":"Turing demostró en 1936 que ese programa se contradiría a sí mismo.",
  "s7b":"Así que el problema de la parada es indecidible: ningún algoritmo resuelve todos los casos.",
  "a7":"no: el problema de la parada es indecidible"
 },
 hi:{
  "sw.idea":"<b>कलन विधि</b> (एल्गोरिदम) सटीक चरणों की एक सूची है जो हमेशा खत्म होती है, जैसे कोई नुस्खा जिसे कंप्यूटर मान सके। हम कलन विधियों की तुलना <b>चरण गिनकर</b> करते हैं।","sw.eu0":"एक फ़र्श {a} गुणा {b} इकाई का है। ठीक-ठीक बैठने वाली सबसे बड़ी वर्ग टाइल कौन-सी है? वह माप {a} और {b} का म.स. (महत्तम समापवर्तक) है।","sw.eu1":"<b>यूक्लिड की विधि</b>: बड़ी संख्या को छोटी से भाग दो और शेष (जो बचता है) रख लो। छोटी संख्या और शेष के साथ यही दोहराओ, जब तक कुछ न बचे।","sw.eu2":"{n} चरणों के बाद शेष 0, इसलिए म.स. <b>{h}</b> है: टाइलें {h} × {h}।","sw.eu2one":"{n} चरण के बाद शेष 0, इसलिए म.स. <b>{h}</b> है: टाइलें {h} × {h}।","sw.eu2h1":"(सिर्फ़ 1: इन संख्याओं का कोई साझा गुणनखंड नहीं है।)","sw.eu3":"करके देखो: ऐसी दो संख्याएँ चुनो जिनमें एक दूसरी का गुणज हो। यूक्लिड एक ही चरण में खत्म हो जाता है।","sw.se0":"एक रजिस्टर में {a} रोल नंबर क्रम से हैं। हम संख्या {g} खोज रहे हैं।","sw.se1":"ऊपर से <b>एक-एक करके</b>: {n} जाँचें।","sw.se1one":"ऊपर से <b>एक-एक करके</b>: {n} जाँच।","sw.se2":"<b>आधा करके</b> (द्विभाजी खोज): बीच वाले को देखो, वह आधा फेंक दो जिसमें संख्या हो ही नहीं सकती, फिर दोहराओ। सिर्फ़ <b>{n} जाँचें</b>। यह तभी काम करता है जब सूची क्रम में हो।","sw.se2one":"<b>आधा करके</b> (द्विभाजी खोज): बीच वाले को देखो, वह आधा फेंक दो जिसमें संख्या हो ही नहीं सकती, फिर दोहराओ। सिर्फ़ <b>{n} जाँच</b>। यह तभी काम करता है जब सूची क्रम में हो।","sw.se3":"करके देखो: सूची दोगुनी करो। एक-एक करके दोगुना समय लग सकता है; आधा करने में बस एक जाँच और लगती है।","sw.so0":"{a} विद्यार्थियों को सबसे छोटे से सबसे लंबे के क्रम में खड़ा होना है।","sw.so1":"<b>बबल छँटाई</b>: दो पड़ोसियों की तुलना करो, अगर लंबा वाला आगे है तो उनकी जगह बदलो, और पंक्ति में बार-बार चलो।","sw.so2":"{a} विद्यार्थियों के लिए यह {a} × {a1} ÷ 2 = <b>{c} तुलनाएँ</b> तक है। एक समझदार विधि (मर्ज छँटाई) को लगभग {m} ही चाहिए।","sw.so3":"करके देखो: विद्यार्थियों की संख्या दोगुनी करो। बबल छँटाई में लगभग चार गुना काम लगता है।","sw.su0":"1 + 2 + 3 + … + {a} को जोड़ो।","sw.su1":"<b>लूप</b>: 0 से शुरू करो और हर संख्या बारी-बारी से जोड़ो: {a} जोड़।","sw.su1one":"<b>लूप</b>: 0 से शुरू करो और हर संख्या बारी-बारी से जोड़ो: {a} जोड़।","sw.su2":"<b>सूत्र</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, सिर्फ़ 3 संक्रियाओं में। वही उत्तर, बहुत कम चरण।","sw.su3":"करके देखो: n बड़ा करो। लूप बढ़ता जाता है; सूत्र 3 चरणों पर ही रहता है।","sw.cup1":"1 कप","sw.cups":"{a} कप","sw.spoon1":"1 चम्मच","sw.spoons":"{b} चम्मच","sw.fl0":"चीनी के {spoons} डालकर चाय के {cups} बनाओ, और इसे प्रवाह चित्र (चरणों की तस्वीर) में बनाओ।","sw.fl1":"प्रवाह चित्र में तीन टुकड़े होते हैं: <b>क्रम</b> से रखे डिब्बे, <b>हाँ/नहीं</b> प्रश्न पूछने वाला एक हीरा, और दोहराने के लिए <b>वापस घूमने</b> वाला तीर।","sw.fl2":"चरण: उबालना, पत्ती डालना, परोसना (3), साथ में {a} बार कप डालना और {b} चम्मच: 3 + {a} + {b} = <b>{n} काम</b>।","sw.fl3":"करके देखो: एक कप और जोड़ो। लूप वाला तीर एक बार और घूमता है।","sw.gr0":"एक वैन को {a} पड़ावों पर जाना है। कुछ कलन विधियाँ {a} चरण लेती हैं, कुछ {q} (वही संख्या खुद से गुणा), और हर विकल्प आज़माने में 2 को {a} बार गुणा = {e}{x}।","sw.gr0x":"(10^{p} का अर्थ है 1 के बाद {p} शून्य)","sw.hund":"एक सेकंड के सौवें हिस्से से भी कम","sw.gr1":"एक सेकंड में एक अरब चरणों की गति से, उस आखिरी वाले में <b>{t}</b> लगते हैं। {a} या {q} की तरह बढ़ना <b>उचित</b> है; हर नए पड़ाव पर दोगुना होना <b>अनुचित</b> है{x}।","sw.gr1x":"(यहाँ अभी भी जल्दी है, पर ज़्यादा देर तक नहीं)","sw.gr2":"एक छोटा नियम (अनुमानी विधि), जैसे \"अगला सबसे पास वाला पड़ाव\", जल्दी एक अच्छा रास्ता देता है, पर हमेशा सबसे अच्छा नहीं।","sw.gr3":"करके देखो: एक पड़ाव और जोड़ो। सबसे धीमी विधि का समय हर बार दोगुना होता है।",
  "name":"कलन विधि (एल्गोरिदम): चरण, यूक्लिड से म.स., खोज और छँटाई",
  "fsub":"एल्गोरिदम सटीक चरणों की सीमित सूची है; यूक्लिड: a को b से भाग दो, शेष r रखो, (b, r) के साथ दोहराओ जब तक r = 0 — अंतिम भाजक ही म.स. है",
  "idea":"एल्गोरिदम एक ऐसी विधि है जिसे व्यक्ति या कंप्यूटर बिल्कुल वैसे ही मान सके: क्रम से चरण (अनुक्रम), निर्णय (यदि … तो) और दोहराव (लूप)। अच्छा एल्गोरिदम हमेशा समाप्त होता है, सही उत्तर देता है और कम चरण लेता है — इसलिए दो विधियों की तुलना के लिए हम चरण गिनते हैं।",
  "p.a":"संख्या a","p.b":"संख्या b",
  "ex.euclid":"🧱 यूक्लिड से म.स.: वर्गाकार फ़र्श टाइलें","ex.search":"🔍 रजिस्टर में रोल नंबर खोजना","ex.sort":"📏 प्रार्थना सभा में लंबाई के क्रम में पंक्ति","ex.sum":"🍊 1 + 2 + … + n: लूप या सूत्र","ex.flow":"🍵 चाय बनाना: प्रवाह चित्र",
  "v.steps":"भाग के चरण","v.n":"सूची में नाम","v.find":"खोजी जाने वाली संख्या","v.lin":"एक-एक करके जाँच","v.bin":"आधा करके जाँच","v.cmp":"बबल छँटाई की तुलनाएँ","v.mer":"मर्ज छँटाई (लगभग)","v.loop":"लूप में जोड़","v.form":"सूत्र में संक्रियाएँ","v.cups":"कप","v.spoons":"चीनी के चम्मच","v.acts":"किए गए काम",
  "t1.euclid":"{a} को {b} से भाग दो: {a} = {q} × {b} + {r}। फिर {b} और शेष {r} के साथ यही करो।",
  "t2.euclid":"शेष हर बार छोटा होता है, इसलिए एल्गोरिदम रुकना ही है: यहाँ {n} चरणों के बाद, म.स. = {h}। {h} × {h} की टाइलें सबसे बड़े वर्ग हैं जो फ़र्श को ठीक-ठीक ढकते हैं।",
  "t3.euclid":"पूछो: म.स.(a, b) और म.स.(b, r) बराबर क्यों हैं? (जो संख्या a और b दोनों को बाँटती है, वह r = a − q × b को भी बाँटती है।) बड़ी संख्याओं के लिए अभाज्य गुणनखंड विधि से तुलना करो।",
  "t1.search":"एक-एक करके: ऊपर से शुरू करके {a} की सूची में संख्या {g} ढूँढने में {l} जाँचें लगती हैं।",
  "t2.search":"आधा करना (द्विभाजन खोज): क्रमबद्ध सूची में बीच वाला देखो और वह आधा हटा दो जिसमें वह हो ही नहीं सकता। यहाँ सिर्फ़ {k} जाँचें।",
  "t3.search":"पूछो: 1000 नामों के लिए आधा करने में लगभग कितनी जाँचें? (लगभग 10, क्योंकि 2 × 2 × … दस बार = 1024।) यह सिर्फ़ क्रमबद्ध सूची में काम करता है।",
  "t1.sort":"बबल छँटाई दो पड़ोसियों की तुलना करती है और गलत क्रम हो तो उन्हें बदल देती है, बार-बार। {a} विद्यार्थियों के लिए अधिकतम {c} तुलनाएँ।",
  "t2.sort":"तुलनाएँ n² की तरह बढ़ती हैं: पंक्ति दोगुनी तो काम लगभग चार गुना। मर्ज छँटाई को {a} विद्यार्थियों के लिए सिर्फ़ लगभग {m} चाहिए।",
  "t3.sort":"पूछो: पहले चक्कर के बाद सबसे लंबा विद्यार्थी कहाँ है? (अंत में — सबसे बड़ा मान बुलबुले की तरह ऊपर आ जाता है।)",
  "t1.sum":"लूप: 0 से शुरू करके 1, फिर 2, फिर 3 … {a} तक जोड़ो: यानी {a} जोड़।",
  "t2.sum":"सूत्र: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, सिर्फ़ 3 संक्रियाओं में। वही उत्तर, बहुत कम चरण।",
  "t3.sum":"पूछो: कौन-सा पढ़ने में आसान है, और n = 1 000 000 के लिए कौन-सा तेज़ है? सही नियंत्रण संरचना चुनना प्रोग्रामिंग का हिस्सा है।",
  "t1.flow":"'चाय बनाना' को छोटे कामों में बाँटो: उबालना, पत्ती डालना, कप में डालना, मीठा करना, परोसना। {a} कप और {b} चम्मच चीनी के लिए {x} काम।",
  "t2.flow":"प्रवाह चित्र में तीनों मूल खंड हैं: अनुक्रम (क्रम से डिब्बे), चयन (हीरा हाँ या नहीं पूछता) और दोहराव (तीर वापस घूमता है)।",
  "t3.flow":"पूछो: यही चरण अपने शब्दों में छद्म कोड की तरह लिखो, जैसे '{a} बार दोहराओ: एक कप डालो'।",
  "t4":"हर एल्गोरिदम को साफ़ शुरुआत और अंत चाहिए, ऐसे सटीक चरण जिनमें अनुमान न लगाना पड़े, और उसे समाप्त होना चाहिए। चरण गिनकर पता चलता है कौन-सी विधि अधिक कुशल है।",
  "t5":"विघटन: बड़ी समस्या को छोटे भागों में बाँटो, हर भाग हल करो, फिर जोड़ो। कंप्यूटर, रसोइये और अभियंता सब ऐसे ही काम करते हैं।",
  "q1.euclid":"यूक्लिड एल्गोरिदम से {a} और {b} का म.स. ज्ञात करो।",
  "s.stop":"शेष 0 है, इसलिए रुको: अंतिम भाजक ही म.स. है।",
  "q1.search":"बोर्ड पर: एक क्रमबद्ध रजिस्टर में {n} रोल नंबर हैं। संख्या {g} एक-एक करके कितनी जाँचों में मिलेगी, और आधा करके कितनी में?",
  "s1.lin":"एक-एक करके: 1, 2, 3 … {g} तक जाँचो।",
  "s1.bin":"आधा करके: हर बार बीच वाला जाँचो:",
  "a1.search":"एक-एक करके: {l} जाँचें; आधा करके: {k} जाँचें",
  "q1.sort":"बोर्ड पर: {n} विद्यार्थियों को पंक्ति में लगाने के लिए बबल छँटाई अधिकतम कितनी तुलनाएँ करती है?",
  "a.cmp":"{c} तुलनाएँ",
  "q1.sum":"सूत्र से 1 + 2 + … + {n} ज्ञात करो। लूप को कितने जोड़ चाहिए?",
  "s.loop":"लूप संख्याएँ एक-एक करके जोड़ता है: {n} जोड़।",
  "a1.sum":"योग = {s}; लूप को {n} जोड़, सूत्र को 3 संक्रियाएँ",
  "q1.flow":"बोर्ड पर: {a} कप चाय, {b} चम्मच चीनी। प्रवाह चित्र कितने काम करता है?",
  "s.flow":"काम = उबालना + पत्ती डालना + परोसना + हर कप के लिए एक + हर चम्मच के लिए एक",
  "a.acts":"{s} काम",
  "q3":"एक क्रमबद्ध सूची में {n} नाम हैं। आधा करके खोज (द्विभाजन) में अधिकतम कितनी जाँचें? और एक-एक करके?",
  "s3a":"हर जाँच सूची को आधा करती है, इसलिए सबसे छोटा k खोजो जिसमें 2^k सूची के आकार से बड़ा हो:",
  "s3b":"एक-एक करके नाम सबसे आख़िर में हो सकता है: {n} जाँचें।",
  "a3":"आधा करके: अधिकतम {k} जाँचें; एक-एक करके: {n} तक",
  "q5":"बबल छँटाई: {n} वस्तुओं के लिए अधिकतम कितनी तुलनाएँ? और {m} के लिए?",
  "s5":"सूची दोगुनी करने पर लगभग {f} गुना काम (यह n² की तरह बढ़ता है)।",
  "a5":"{c} तुलनाएँ, फिर {d} तुलनाएँ",
  "q6":"एक प्रवाह चित्र: x = {x} से शुरू करो। जब तक x ≤ {L} है, 'x ← x × 2' दोहराओ। लूप कितनी बार चलता है और अंत में x कितना है?",
  "s6":"तीर गिनो: लूप {k} बार चला और x = {x} पर रुका।",
  "a6":"{k} बार; x = {x}",
  "c.hcf":"म.स.","c.tile":"सबसे बड़ी वर्ग टाइल: {h} × {h}","c.lin":"एक-एक करके: {n} जाँचें","c.bin":"आधा करके: {n} जाँचें","c.find":"{g} खोजो","c.swap":"अदला-बदली!","c.cmp":"तुलनाएँ: {n}","c.mer":"मर्ज छँटाई: लगभग {m}",
  "c.loop":"लूप: {n} जोड़","c.form":"सूत्र: 3 संक्रियाएँ",
  "c.start":"शुरू","c.boil":"पानी उबालो","c.leaves":"चाय पत्ती डालो","c.pour":"एक कप डालो","c.d1":"{a} कप भरे?","c.sugar":"एक चम्मच चीनी डालो","c.d2":"{b} चम्मच डले?","c.serve":"परोसो","c.end":"समाप्त","c.yes":"हाँ","c.no":"नहीं","c.acts":"काम: {n}",
  "c.seq":"▭ अनुक्रम: एक के बाद एक चरण","c.sel":"◇ चयन: हाँ/नहीं प्रश्न","c.rep":"↺ दोहराव: वापस घूमो",
  "ex.growth":"🗺️ उचित बनाम अनुचित समय: हर रास्ता आज़माना",
  "t1.growth":"n = {a} पड़ावों के लिए: रैखिक एल्गोरिदम को {l} चरण, द्विघाती को {q}, और हर उपसमुच्चय आज़माने को 2ⁿ = {e}। एक अरब चरण प्रति सेकंड पर अंतिम वाला {t} लेता है।",
  "t2.growth":"बहुपदी समय (n, n², n³) उचित हैं; घातांकी समय (2ⁿ) n बढ़ने पर अनुचित हो जाते हैं। अनुमानी विधि, जैसे हमेशा सबसे पास का पड़ाव, जल्दी अच्छा उत्तर देती है, पर हमेशा सबसे अच्छा नहीं।",
  "t3.growth":"पूछो: एक पड़ाव और जोड़ो। n, n² और 2ⁿ का क्या होगा? (2ⁿ हर बार दोगुना।)",
  "t6":"कुछ समस्याएँ कोई एल्गोरिदम हल नहीं कर सकता: कोई प्रोग्राम हर प्रोग्राम और इनपुट के लिए यह तय नहीं कर सकता कि वह रुकेगा या नहीं (रुकने की समस्या)। ऐसी समस्याएँ अनिर्णेय हैं।",
  "t7":"सामान्यीकरण: एक समस्या (रजिस्टर में खोज) में पैटर्न दिखे तो उसे दूसरी में लगाओ (संपर्क, शब्द, दाम)। नए एल्गोरिदम अक्सर जाने-पहचाने एल्गोरिदम जोड़कर और बदलकर बनते हैं।",
  "v.time":"10⁹ चरण प्रति सेकंड पर 2ⁿ का समय",
  "c.logscale":"दंड की लंबाई लघुगणकीय पैमाने पर",
  "g.lin":"रैखिक n",
  "g.quad":"द्विघाती n²",
  "g.exp":"घातांकी 2ⁿ",
  "g.ok":"उचित",
  "g.bad":"अनुचित",
  "g.heur":"अनुमानी: सबसे पास का पड़ाव पहले",
  "g.sec":"सेकंड",
  "g.min":"मिनट",
  "g.day":"दिन",
  "g.yr":"वर्ष",
  "q1.growth":"बोर्ड पर: n = {a}। n² और 2ⁿ को कितने चरण चाहिए, और 10⁹ चरण प्रति सेकंड पर 2ⁿ कितना समय लेगा?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"क्या कोई ऐसा प्रोग्राम लिख सकता है जो किसी भी प्रोग्राम और इनपुट को देखकर हमेशा सही बताए कि वह रुकेगा?",
  "s7a":"ट्यूरिंग ने 1936 में दिखाया कि ऐसा प्रोग्राम स्वयं का खंडन करेगा।",
  "s7b":"इसलिए रुकने की समस्या अनिर्णेय है: कोई एल्गोरिदम हर स्थिति हल नहीं करता।",
  "a7":"नहीं: रुकने की समस्या अनिर्णेय है"
 },
 te:{
  "sw.idea":"<b>అల్గారిథం</b> అంటే ఎప్పుడూ ముగిసే ఖచ్చితమైన దశల జాబితా, కంప్యూటర్ పాటించగల వంటకం పద్ధతిలాంటిది. మనం అల్గారిథంలను <b>దశలు లెక్కించి</b> పోలుస్తాం.","sw.eu0":"ఒక నేల {a} × {b} యూనిట్లు. సరిగ్గా సరిపోయే అతి పెద్ద చతురస్ర టైల్ ఏది? ఆ కొలతే {a}, {b} ల గ.సా.భా. (గరిష్ఠ సామాన్య భాజకం).","sw.eu1":"<b>యూక్లిడ్ పద్ధతి</b>: పెద్ద సంఖ్యను చిన్న సంఖ్యతో భాగించి శేషం (మిగిలినది) ఉంచుకోండి. ఏమీ మిగలనంత వరకు చిన్న సంఖ్య, శేషంతో మళ్ళీ అదే చేయండి.","sw.eu2":"{n} దశల తర్వాత శేషం 0, కాబట్టి గ.సా.భా. <b>{h}</b>: టైల్స్ {h} × {h}.","sw.eu2one":"{n} దశ తర్వాత శేషం 0, కాబట్టి గ.సా.భా. <b>{h}</b>: టైల్స్ {h} × {h}.","sw.eu2h1":"(కేవలం 1: ఈ సంఖ్యలకు ఉమ్మడి కారణాంకం లేదు.)","sw.eu3":"ప్రయత్నించండి: ఒకటి మరొకదాని గుణిజం అయ్యేలా రెండు సంఖ్యలు ఎంచుకోండి. యూక్లిడ్ ఒకే దశలో ముగుస్తుంది.","sw.se0":"ఒక రిజిస్టర్‌లో రోల్ నంబర్లు క్రమంలో ఉన్నాయి, మొత్తం {a}. మనం వెతికే సంఖ్య: {g}.","sw.se1":"పై నుంచి <b>ఒక్కొక్కటిగా</b>: తనిఖీలు {n}.","sw.se1one":"పై నుంచి <b>ఒక్కొక్కటిగా</b>: తనిఖీ {n}.","sw.se2":"<b>సగం చేస్తూ</b> (ద్విభాగ శోధన): మధ్యలో ఉన్నదాన్ని చూడండి, సంఖ్య ఉండలేని సగాన్ని వదిలేయండి, మళ్ళీ చేయండి. కేవలం <b>{n} తనిఖీలు</b>. జాబితా క్రమంలో ఉంటేనే ఇది పనిచేస్తుంది.","sw.se2one":"<b>సగం చేస్తూ</b> (ద్విభాగ శోధన): మధ్యలో ఉన్నదాన్ని చూడండి, సంఖ్య ఉండలేని సగాన్ని వదిలేయండి, మళ్ళీ చేయండి. కేవలం <b>{n} తనిఖీ</b>. జాబితా క్రమంలో ఉంటేనే ఇది పనిచేస్తుంది.","sw.se3":"ప్రయత్నించండి: జాబితాను రెట్టింపు చేయండి. ఒక్కొక్కటిగా చూస్తే రెట్టింపు సమయం పట్టవచ్చు; సగం చేస్తూ చూస్తే ఒక్క తనిఖీ మాత్రమే పెరుగుతుంది.","sw.so0":"విద్యార్థులు పొట్టి నుంచి పొడవు వరకు వరుసగా నిలబడాలి. విద్యార్థుల సంఖ్య: {a}.","sw.so1":"<b>బబుల్ క్రమపరచడం</b>: పక్కపక్కన ఉన్న ఇద్దరిని పోల్చండి, పొడవైనవారు ముందుంటే వారిని మార్చండి, వరుస వెంట మళ్ళీ మళ్ళీ నడవండి.","sw.so2":"{a} మంది విద్యార్థులకు ఇది గరిష్ఠంగా {a} × {a1} ÷ 2 = <b>{c} పోలికలు</b>. తెలివైన పద్ధతి (మెర్జ్ క్రమపరచడం)కి సుమారు {m} చాలు.","sw.so3":"ప్రయత్నించండి: విద్యార్థుల సంఖ్యను రెట్టింపు చేయండి. బబుల్ క్రమపరచడానికి సుమారు నాలుగు రెట్లు పని అవుతుంది.","sw.su0":"1 + 2 + 3 + … + {a} కూడండి.","sw.su1":"<b>లూప్</b>: 0 నుంచి మొదలుపెట్టి ప్రతి సంఖ్యను వరుసగా కలపండి: కూడికలు {a}.","sw.su1one":"<b>లూప్</b>: 0 నుంచి మొదలుపెట్టి ప్రతి సంఖ్యను వరుసగా కలపండి: కూడిక {a}.","sw.su2":"<b>సూత్రం</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, కేవలం 3 పరిక్రియల్లో. అదే జవాబు, చాలా తక్కువ దశలు.","sw.su3":"ప్రయత్నించండి: n ని పెంచండి. లూప్ పెరుగుతూనే ఉంటుంది; సూత్రం 3 దశల దగ్గరే ఉంటుంది.","sw.cup1":"1 కప్పు","sw.cups":"{a} కప్పులు","sw.spoon1":"1 చెంచా","sw.spoons":"{b} చెంచాలు","sw.fl0":"టీ: {cups}. చక్కెర: {spoons}. దీన్ని ప్రవాహ పటంగా (దశల బొమ్మగా) గీయండి.","sw.fl1":"ప్రవాహ పటంలో మూడు భాగాలు: <b>క్రమంలో</b> ఉన్న పెట్టెలు, <b>అవును/కాదు</b> ప్రశ్న అడిగే వజ్రాకారం, మళ్ళీ చేయడానికి <b>వెనక్కి తిరిగే</b> బాణం.","sw.fl2":"దశలు: మరిగించడం, ఆకులు వేయడం, అందించడం (3), వీటితో పాటు కప్పుల్లో పోయడం {a} సార్లు, చెంచాలు {b}: 3 + {a} + {b} = <b>{n} పనులు</b>.","sw.fl3":"ప్రయత్నించండి: ఒక కప్పు పెంచండి. లూప్ బాణం ఇంకోసారి తిరుగుతుంది.","sw.gr0":"ఒక వ్యాన్ వెళ్ళాల్సిన ఆగే చోట్లు: {a}. కొన్ని అల్గారిథంలకు {a} దశలు, కొన్నింటికి {q} (ఆ సంఖ్యను దానితోనే గుణిస్తే), ప్రతి ఎంపికనూ ప్రయత్నిస్తే 2 ని {a} సార్లు గుణించినంత = {e}{x}.","sw.gr0x":"(10^{p} అంటే 1 తర్వాత {p} సున్నాలు)","sw.hund":"సెకనులో వందో వంతు కంటే తక్కువ","sw.gr1":"సెకనుకు వంద కోట్ల దశల వేగంతో, ఆ చివరిదానికి పట్టే సమయం <b>{t}</b>. {a} లేదా {q} లాగా పెరగడం <b>సహేతుకం</b>; ప్రతి అదనపు చోటుకూ రెట్టింపు కావడం <b>అసహేతుకం</b>{x}.","sw.gr1x":"(ఇక్కడ ఇంకా వేగంగానే ఉంది, కానీ ఎక్కువ కాలం కాదు)","sw.gr2":"\"తర్వాత దగ్గరి చోటుకు వెళ్ళు\" లాంటి షార్ట్‌కట్ నియమం (అనుమాన పద్ధతి) మంచి దారిని త్వరగా ఇస్తుంది, కానీ ఎప్పుడూ అత్యుత్తమమైనది కాదు.","sw.gr3":"ప్రయత్నించండి: ఒక చోటు పెంచండి. అత్యంత నెమ్మదైన పద్ధతి సమయం ప్రతిసారీ రెట్టింపు అవుతుంది.",
  "name":"అల్గారిథం: దశలు, యూక్లిడ్ గ.సా.భా., వెతకడం, క్రమపరచడం",
  "fsub":"అల్గారిథం అంటే ఖచ్చితమైన దశల పరిమిత జాబితా; యూక్లిడ్: a ని b తో భాగించు, శేషం r ఉంచు, r = 0 అయ్యే వరకు (b, r) తో మళ్ళీ చెయ్యి — చివరి భాజకమే గ.సా.భా.",
  "idea":"అల్గారిథం అంటే మనిషి గానీ కంప్యూటర్ గానీ ఖచ్చితంగా పాటించగల పద్ధతి: వరుసగా దశలు (క్రమం), నిర్ణయాలు (అయితే … అప్పుడు), పునరావృతం (లూప్). మంచి అల్గారిథం ఎప్పుడూ ముగుస్తుంది, సరైన జవాబు ఇస్తుంది, తక్కువ దశలు తీసుకుంటుంది — అందుకే రెండు పద్ధతులను పోల్చడానికి దశలు లెక్కిస్తాం.",
  "p.a":"సంఖ్య a","p.b":"సంఖ్య b",
  "ex.euclid":"🧱 యూక్లిడ్ గ.సా.భా.: చతురస్ర నేల టైల్స్","ex.search":"🔍 హాజరు రిజిస్టర్‌లో రోల్ నంబర్ వెతకడం","ex.sort":"📏 ప్రార్థనలో ఎత్తు ప్రకారం వరుస","ex.sum":"🍊 1 + 2 + … + n: లూప్ లేదా సూత్రం","ex.flow":"🍵 టీ తయారీ: ప్రవాహ పటం",
  "v.steps":"భాగహార దశలు","v.n":"జాబితాలో పేర్లు","v.find":"వెతకాల్సిన సంఖ్య","v.lin":"ఒక్కొక్కటిగా తనిఖీలు","v.bin":"సగం చేస్తూ తనిఖీలు","v.cmp":"బబుల్ క్రమపరచడం పోలికలు","v.mer":"మెర్జ్ క్రమపరచడం (సుమారు)","v.loop":"లూప్‌లో కూడికలు","v.form":"సూత్రంతో పరిక్రియలు","v.cups":"కప్పులు","v.spoons":"చక్కెర చెంచాలు","v.acts":"చేసిన పనులు",
  "t1.euclid":"{a} ని {b} తో భాగించు: {a} = {q} × {b} + {r}. తర్వాత {b}, శేషం {r} లతో అదే చెయ్యి.",
  "t2.euclid":"శేషం ప్రతిసారీ చిన్నదవుతుంది, కాబట్టి అల్గారిథం ఆగాల్సిందే: ఇక్కడ {n} దశల తర్వాత, గ.సా.భా. = {h}. {h} × {h} టైల్స్ నేలను సరిగ్గా కప్పే అతి పెద్ద చతురస్రాలు.",
  "t3.euclid":"అడగండి: గ.సా.భా.(a, b), గ.సా.భా.(b, r) ఎందుకు సమానం? (a, b రెండింటినీ భాగించే సంఖ్య r = a − q × b ని కూడా భాగిస్తుంది.) పెద్ద సంఖ్యలకు ప్రధాన కారణాంకాల పద్ధతితో పోల్చండి.",
  "t1.search":"ఒక్కొక్కటిగా: పై నుంచి మొదలుపెట్టి {a} జాబితాలో సంఖ్య {g} కనుగొనడానికి {l} తనిఖీలు.",
  "t2.search":"సగం చేయడం (ద్విభాగ శోధన): క్రమంలో ఉన్న జాబితాలో మధ్యది చూసి, అది ఉండలేని సగాన్ని వదిలేయండి. ఇక్కడ {k} తనిఖీలే.",
  "t3.search":"అడగండి: 1000 పేర్లకు సగం చేస్తూ సుమారు ఎన్ని తనిఖీలు? (సుమారు 10, ఎందుకంటే 2 × 2 × … పదిసార్లు = 1024.) జాబితా క్రమంలో ఉంటేనే ఇది పనిచేస్తుంది.",
  "t1.sort":"బబుల్ క్రమపరచడం పక్కపక్కన ఉన్న ఇద్దరిని పోల్చి, తప్పు క్రమంలో ఉంటే మార్చుతుంది, మళ్ళీ మళ్ళీ. {a} విద్యార్థులకు గరిష్ఠంగా {c} పోలికలు.",
  "t2.sort":"పోలికలు n² లాగా పెరుగుతాయి: వరుస రెట్టింపైతే పని సుమారు నాలుగు రెట్లు. మెర్జ్ క్రమపరచడానికి {a} విద్యార్థులకు సుమారు {m} చాలు.",
  "t3.sort":"అడగండి: మొదటి విడత తర్వాత అందరికంటే పొడవైన విద్యార్థి ఎక్కడ ఉంటారు? (చివర — పెద్ద విలువ బుడగలా పైకి వస్తుంది.)",
  "t1.sum":"లూప్: 0 నుంచి మొదలుపెట్టి 1, తర్వాత 2, తర్వాత 3 … {a} వరకు కలుపు: అంటే {a} కూడికలు.",
  "t2.sum":"సూత్రం: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, కేవలం 3 పరిక్రియల్లో. అదే జవాబు, చాలా తక్కువ దశలు.",
  "t3.sum":"అడగండి: ఏది చదవడానికి సులభం, n = 1 000 000 కి ఏది వేగం? సరైన నియంత్రణ నిర్మాణం ఎంచుకోవడం ప్రోగ్రామింగ్‌లో భాగం.",
  "t1.flow":"'టీ తయారీ'ని చిన్న పనులుగా విడగొట్టండి: మరిగించడం, ఆకులు వేయడం, కప్పుల్లో పోయడం, చక్కెర కలపడం, అందించడం. {a} కప్పులు, {b} చెంచాల చక్కెరకు {x} పనులు.",
  "t2.flow":"ప్రవాహ పటంలో మూడు మూల భాగాలూ ఉన్నాయి: క్రమం (వరుసగా పెట్టెలు), ఎంపిక (వజ్రం అవును/కాదు అడుగుతుంది), పునరావృతం (బాణం వెనక్కి తిరుగుతుంది).",
  "t3.flow":"అడగండి: ఇవే దశలను మీ మాటల్లో మారుకోడ్‌గా రాయండి, ఉదా. '{a} సార్లు పునరావృతం: ఒక కప్పు పోయి'.",
  "t4":"ప్రతి అల్గారిథంకి స్పష్టమైన ప్రారంభం, ముగింపు, ఊహించాల్సిన అవసరం లేని ఖచ్చితమైన దశలు కావాలి, అది ముగియాలి. దశలు లెక్కిస్తే ఏ పద్ధతి సమర్థమైనదో తెలుస్తుంది.",
  "t5":"విభజన: పెద్ద సమస్యను చిన్న భాగాలుగా విడగొట్టి, ప్రతి భాగం పరిష్కరించి, తర్వాత కలపండి. కంప్యూటర్లు, వంటవాళ్లు, ఇంజనీర్లు అందరూ ఇలాగే పని చేస్తారు.",
  "q1.euclid":"యూక్లిడ్ అల్గారిథంతో {a}, {b} ల గ.సా.భా. కనుగొనండి.",
  "s.stop":"శేషం 0, కాబట్టి ఆపండి: చివరి భాజకమే గ.సా.భా.",
  "q1.search":"బోర్డుపై: క్రమంలో ఉన్న రిజిస్టర్‌లో {n} రోల్ నంబర్లు ఉన్నాయి. సంఖ్య {g} ఒక్కొక్కటిగా ఎన్ని తనిఖీల్లో, సగం చేస్తూ ఎన్నింటిలో దొరుకుతుంది?",
  "s1.lin":"ఒక్కొక్కటిగా: 1, 2, 3 … {g} వరకు తనిఖీ చెయ్యి.",
  "s1.bin":"సగం చేస్తూ: ప్రతిసారీ మధ్యది తనిఖీ చెయ్యి:",
  "a1.search":"ఒక్కొక్కటిగా: {l} తనిఖీలు; సగం చేస్తూ: {k} తనిఖీలు",
  "q1.sort":"బోర్డుపై: {n} విద్యార్థులను వరుసలో నిలపడానికి బబుల్ క్రమపరచడం గరిష్ఠంగా ఎన్ని పోలికలు చేస్తుంది?",
  "a.cmp":"{c} పోలికలు",
  "q1.sum":"సూత్రంతో 1 + 2 + … + {n} కనుగొనండి. లూప్‌కి ఎన్ని కూడికలు కావాలి?",
  "s.loop":"లూప్ సంఖ్యలను ఒక్కొక్కటిగా కలుపుతుంది: {n} కూడికలు.",
  "a1.sum":"మొత్తం = {s}; లూప్‌కి {n} కూడికలు, సూత్రానికి 3 పరిక్రియలు",
  "q1.flow":"బోర్డుపై: {a} కప్పుల టీ, {b} చెంచాల చక్కెర. ప్రవాహ పటం ఎన్ని పనులు చేస్తుంది?",
  "s.flow":"పనులు = మరిగించడం + ఆకులు + అందించడం + ప్రతి కప్పుకు ఒకటి + ప్రతి చెంచాకు ఒకటి",
  "a.acts":"{s} పనులు",
  "q3":"క్రమంలో ఉన్న జాబితాలో {n} పేర్లు ఉన్నాయి. సగం చేసే శోధనకు గరిష్ఠంగా ఎన్ని తనిఖీలు? ఒక్కొక్కటిగా అయితే?",
  "s3a":"ప్రతి తనిఖీ జాబితాను సగం చేస్తుంది, కాబట్టి 2^k జాబితా పరిమాణం కంటే పెద్దదయ్యే అతి చిన్న k కనుగొను:",
  "s3b":"ఒక్కొక్కటిగా అయితే పేరు చివరిది కావచ్చు: {n} తనిఖీలు.",
  "a3":"సగం చేస్తూ: గరిష్ఠంగా {k} తనిఖీలు; ఒక్కొక్కటిగా: {n} వరకు",
  "q5":"బబుల్ క్రమపరచడం: {n} వస్తువులకు గరిష్ఠంగా ఎన్ని పోలికలు? {m} కి?",
  "s5":"జాబితా రెట్టింపైతే సుమారు {f} రెట్లు పని (ఇది n² లాగా పెరుగుతుంది).",
  "a5":"{c} పోలికలు, తర్వాత {d} పోలికలు",
  "q6":"ఒక ప్రవాహ పటం: x = {x} తో మొదలు. x ≤ {L} ఉన్నంత వరకు 'x ← x × 2' పునరావృతం. లూప్ ఎన్నిసార్లు నడుస్తుంది, చివరికి x ఎంత?",
  "s6":"బాణాలు లెక్కించండి: లూప్ {k} సార్లు నడిచి x = {x} వద్ద ఆగింది.",
  "a6":"{k} సార్లు; x = {x}",
  "c.hcf":"గ.సా.భా.","c.tile":"అతి పెద్ద చతురస్ర టైల్: {h} × {h}","c.lin":"ఒక్కొక్కటిగా: {n} తనిఖీలు","c.bin":"సగం చేస్తూ: {n} తనిఖీలు","c.find":"{g} వెతుకు","c.swap":"మార్పు!","c.cmp":"పోలికలు: {n}","c.mer":"మెర్జ్: సుమారు {m}",
  "c.loop":"లూప్: {n} కూడికలు","c.form":"సూత్రం: 3 పరిక్రియలు",
  "c.start":"ప్రారంభం","c.boil":"నీళ్లు మరిగించు","c.leaves":"టీ ఆకులు వేయి","c.pour":"ఒక కప్పు పోయి","c.d1":"{a} కప్పులు నిండాయా?","c.sugar":"ఒక చెంచా చక్కెర వేయి","c.d2":"{b} చెంచాలు వేశారా?","c.serve":"అందించు","c.end":"ముగింపు","c.yes":"అవును","c.no":"కాదు","c.acts":"పనులు: {n}",
  "c.seq":"▭ క్రమం: ఒకదాని తర్వాత ఒకటి","c.sel":"◇ ఎంపిక: అవును/కాదు ప్రశ్న","c.rep":"↺ పునరావృతం: వెనక్కి",
  "ex.growth":"🗺️ సహేతుక vs అసహేతుక సమయం: ప్రతి దారి ప్రయత్నం",
  "t1.growth":"n = {a} ఆగే చోట్లకు: రేఖీయ అల్గారిథంకు {l} దశలు, వర్గ అల్గారిథంకు {q}, ప్రతి ఉపసమితి ప్రయత్నానికి 2ⁿ = {e}. సెకనుకు వంద కోట్ల దశలతో చివరిదానికి {t}.",
  "t2.growth":"బహుపది సమయాలు (n, n², n³) సహేతుకం; ఘాతాంక సమయాలు (2ⁿ) n పెరిగితే అసహేతుకం. అనుమాన పద్ధతి, ఎప్పుడూ దగ్గరి చోటుకు వెళ్లడం లాంటిది, త్వరగా మంచి జవాబిస్తుంది, కానీ ఎప్పుడూ ఉత్తమం కాదు.",
  "t3.growth":"అడుగు: ఇంకో చోటు జోడించు. n, n², 2ⁿ కి ఏమవుతుంది? (2ⁿ ప్రతిసారీ రెట్టింపు.)",
  "t6":"కొన్ని సమస్యలను ఏ అల్గారిథమూ పరిష్కరించలేదు: ప్రతి ప్రోగ్రామ్, ఇన్‌పుట్‌కు అది ఆగుతుందో లేదో ఏ ప్రోగ్రామూ నిర్ణయించలేదు (ఆగే సమస్య). ఇవి నిర్ణయించలేని సమస్యలు.",
  "t7":"సాధారణీకరణ: ఒక సమస్యలో (రిజిస్టర్‌లో వెతకడం) నమూనా కనిపిస్తే ఇతరాలకు వాడు (పరిచయాలు, పదాలు, ధరలు). కొత్త అల్గారిథంలు తరచుగా తెలిసినవాటిని కలిపి, మార్చి తయారవుతాయి.",
  "v.time":"సెకనుకు 10⁹ దశలతో 2ⁿ సమయం",
  "c.logscale":"కమ్మీ పొడవు సంవర్గమాన స్కేలుపై",
  "g.lin":"రేఖీయ n",
  "g.quad":"వర్గ n²",
  "g.exp":"ఘాతాంక 2ⁿ",
  "g.ok":"సహేతుకం",
  "g.bad":"అసహేతుకం",
  "g.heur":"అనుమాన పద్ధతి: దగ్గరి చోటు ముందు",
  "g.sec":"సె",
  "g.min":"నిమి",
  "g.day":"రోజులు",
  "g.yr":"సంవత్సరాలు",
  "q1.growth":"బోర్డుపై: n = {a}. n², 2ⁿ కి ఎన్ని దశలు, సెకనుకు 10⁹ దశలతో 2ⁿ కి ఎంత సమయం?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"ఏ ప్రోగ్రామ్‌నైనా, దాని ఇన్‌పుట్‌నైనా చూసి అది ఆగుతుందో లేదో ఎప్పుడూ సరిగా చెప్పే ప్రోగ్రామ్ రాయగలమా?",
  "s7a":"అలాంటి ప్రోగ్రామ్ తనను తానే ఖండిస్తుందని 1936లో ట్యూరింగ్ చూపాడు.",
  "s7b":"కాబట్టి ఆగే సమస్య నిర్ణయించలేనిది: ఏ అల్గారిథమూ అన్ని సందర్భాలను పరిష్కరించదు.",
  "a7":"లేదు: ఆగే సమస్య నిర్ణయించలేనిది"
 },
 ta:{
  "sw.idea":"<b>அல்காரிதம்</b> என்பது எப்போதும் முடிவடையும் துல்லியமான படிகளின் பட்டியல், கணினி பின்பற்றக்கூடிய சமையல் குறிப்பு போல. அல்காரிதங்களை <b>படிகளை எண்ணி</b> ஒப்பிடுகிறோம்.","sw.eu0":"ஒரு தரை {a} × {b} அலகுகள். சரியாகப் பொருந்தும் மிகப் பெரிய சதுர ஓடு எது? அந்த அளவுதான் {a}, {b} இன் மீ.பொ.வ. (மீப்பெரு பொது வகுத்தி).","sw.eu1":"<b>யூக்ளிட் முறை</b>: பெரிய எண்ணைச் சிறிய எண்ணால் வகுத்து மீதியை (மிஞ்சுவதை) வைத்துக்கொள்ளுங்கள். எதுவும் மிஞ்சாத வரை சிறிய எண், மீதி இவற்றுடன் அதையே மீண்டும் செய்யுங்கள்.","sw.eu2":"{n} படிகளுக்குப் பிறகு மீதி 0, எனவே மீ.பொ.வ. <b>{h}</b>: ஓடுகள் {h} × {h}.","sw.eu2one":"{n} படிக்குப் பிறகு மீதி 0, எனவே மீ.பொ.வ. <b>{h}</b>: ஓடுகள் {h} × {h}.","sw.eu2h1":"(1 மட்டுமே: இந்த எண்களுக்குப் பொதுக் காரணி இல்லை.)","sw.eu3":"முயன்று பாருங்கள்: ஒன்று மற்றொன்றின் மடங்காக இருக்கும் இரண்டு எண்களைத் தேர்ந்தெடுங்கள். யூக்ளிட் ஒரே படியில் முடிகிறது.","sw.se0":"ஒரு பதிவேட்டில் பதிவு எண்கள் வரிசையாக உள்ளன, மொத்தம் {a}. நாம் தேடும் எண்: {g}.","sw.se1":"மேலிருந்து <b>ஒவ்வொன்றாக</b>: சோதனைகள் {n}.","sw.se1one":"மேலிருந்து <b>ஒவ்வொன்றாக</b>: சோதனை {n}.","sw.se2":"<b>பாதியாக்கி</b> (இருமத் தேடல்): நடுவில் உள்ளதைப் பாருங்கள், எண் இருக்க முடியாத பாதியை விட்டுவிடுங்கள், மீண்டும் செய்யுங்கள். <b>{n} சோதனைகள்</b> மட்டுமே. பட்டியல் வரிசையாக இருந்தால் மட்டுமே இது வேலை செய்யும்.","sw.se2one":"<b>பாதியாக்கி</b> (இருமத் தேடல்): நடுவில் உள்ளதைப் பாருங்கள், எண் இருக்க முடியாத பாதியை விட்டுவிடுங்கள், மீண்டும் செய்யுங்கள். <b>{n} சோதனை</b> மட்டுமே. பட்டியல் வரிசையாக இருந்தால் மட்டுமே இது வேலை செய்யும்.","sw.se3":"முயன்று பாருங்கள்: பட்டியலை இரட்டிப்பாக்குங்கள். ஒவ்வொன்றாகப் பார்த்தால் இரு மடங்கு நேரம் ஆகலாம்; பாதியாக்கினால் ஒரே ஒரு சோதனை மட்டும் கூடும்.","sw.so0":"மாணவர்கள் குள்ளமானவர் முதல் உயரமானவர் வரை வரிசையில் நிற்க வேண்டும். மாணவர்களின் எண்ணிக்கை: {a}.","sw.so1":"<b>குமிழி வரிசைப்படுத்தல்</b>: அடுத்தடுத்த இருவரை ஒப்பிடுங்கள், உயரமானவர் முன்னால் இருந்தால் இடம் மாற்றுங்கள், வரிசையில் மீண்டும் மீண்டும் நடந்து செல்லுங்கள்.","sw.so2":"{a} மாணவர்களுக்கு இது அதிகபட்சம் {a} × {a1} ÷ 2 = <b>{c} ஒப்பீடுகள்</b>. புத்திசாலியான முறைக்கு (இணைப்பு வரிசைப்படுத்தல்) சுமார் {m} போதும்.","sw.so3":"முயன்று பாருங்கள்: மாணவர்களின் எண்ணிக்கையை இரட்டிப்பாக்குங்கள். குமிழி வரிசைப்படுத்தலுக்குச் சுமார் நான்கு மடங்கு வேலை ஆகும்.","sw.su0":"1 + 2 + 3 + … + {a} ஐக் கூட்டுங்கள்.","sw.su1":"<b>சுழற்சி</b>: 0 இலிருந்து தொடங்கி ஒவ்வோர் எண்ணையும் வரிசையாகக் கூட்டுங்கள்: கூட்டல்கள் {a}.","sw.su1one":"<b>சுழற்சி</b>: 0 இலிருந்து தொடங்கி ஒவ்வோர் எண்ணையும் வரிசையாகக் கூட்டுங்கள்: கூட்டல் {a}.","sw.su2":"<b>சூத்திரம்</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, வெறும் 3 செயல்களில். அதே விடை, மிகக் குறைவான படிகள்.","sw.su3":"முயன்று பாருங்கள்: n ஐப் பெரிதாக்குங்கள். சுழற்சி வளர்ந்துகொண்டே போகிறது; சூத்திரம் 3 படிகளிலேயே இருக்கிறது.","sw.cup1":"1 கோப்பை","sw.cups":"{a} கோப்பைகள்","sw.spoon1":"1 கரண்டி","sw.spoons":"{b} கரண்டிகள்","sw.fl0":"தேநீர்: {cups}. சர்க்கரை: {spoons}. இதைப் பாய்வுப்படமாக (படிகளின் படமாக) வரையுங்கள்.","sw.fl1":"பாய்வுப்படத்தில் மூன்று பகுதிகள்: <b>வரிசையாக</b> உள்ள பெட்டிகள், <b>ஆம்/இல்லை</b> கேள்வி கேட்கும் வைர வடிவம், மீண்டும் செய்யப் <b>பின்னோக்கிச் சுற்றும்</b> அம்பு.","sw.fl2":"படிகள்: கொதிக்க வைத்தல், இலை போடுதல், பரிமாறுதல் (3), அதோடு ஊற்றுதல் {a} முறை, கரண்டிகள் {b}: 3 + {a} + {b} = <b>{n} செயல்கள்</b>.","sw.fl3":"முயன்று பாருங்கள்: ஒரு கோப்பை கூட்டுங்கள். சுழற்சி அம்பு இன்னொரு முறை சுற்றுகிறது.","sw.gr0":"ஒரு வேன் செல்ல வேண்டிய நிறுத்தங்கள்: {a}. சில அல்காரிதங்களுக்கு {a} படிகள், சிலவற்றுக்கு {q} (அந்த எண்ணை அதனாலேயே பெருக்கினால்), ஒவ்வொரு தேர்வையும் முயன்றால் 2 ஐ {a} முறை பெருக்கியது = {e}{x}.","sw.gr0x":"(10^{p} என்றால் 1 க்குப் பின் {p} பூஜ்ஜியங்கள்)","sw.hund":"ஒரு வினாடியின் நூறில் ஒரு பங்கை விடக் குறைவு","sw.gr1":"வினாடிக்கு நூறு கோடி படிகள் வேகத்தில், அந்தக் கடைசி முறைக்கு ஆகும் நேரம் <b>{t}</b>. {a} அல்லது {q} போல வளர்வது <b>ஏற்கத்தக்கது</b>; ஒவ்வொரு கூடுதல் நிறுத்தத்துக்கும் இரட்டிப்பாவது <b>ஏற்கத்தகாதது</b>{x}.","sw.gr1x":"(இங்கே இன்னும் வேகமாகத்தான் உள்ளது, ஆனால் நீண்ட காலம் அல்ல)","sw.gr2":"\"அடுத்து அருகிலுள்ள நிறுத்தத்துக்குச் செல்\" போன்ற குறுக்கு வழி விதி (அனுபவ முறை) நல்ல வழியை விரைவாகத் தரும், ஆனால் எப்போதும் சிறந்ததை அல்ல.","sw.gr3":"முயன்று பாருங்கள்: ஒரு நிறுத்தம் கூட்டுங்கள். மிக மெதுவான முறையின் நேரம் ஒவ்வொரு முறையும் இரட்டிப்பாகிறது.",
  "name":"அல்காரிதம்: படிகள், யூக்ளிட் மீ.பொ.வ., தேடல், வரிசைப்படுத்தல்",
  "fsub":"அல்காரிதம் என்பது துல்லியமான படிகளின் முடிவுள்ள பட்டியல்; யூக்ளிட்: a ஐ b ஆல் வகு, மீதி r ஐ வை, r = 0 ஆகும் வரை (b, r) உடன் மீண்டும் செய் — கடைசி வகுத்தியே மீ.பொ.வ.",
  "idea":"அல்காரிதம் என்பது ஒருவரோ கணினியோ அப்படியே பின்பற்றக்கூடிய வழிமுறை: வரிசையாகப் படிகள் (தொடர்), முடிவுகள் (என்றால் … அப்போது), மீண்டும் செய்தல் (சுழற்சி). நல்ல அல்காரிதம் எப்போதும் முடியும், சரியான விடை தரும், குறைந்த படிகள் எடுக்கும் — அதனால் இரண்டு முறைகளை ஒப்பிடப் படிகளை எண்ணுகிறோம்.",
  "p.a":"எண் a","p.b":"எண் b",
  "ex.euclid":"🧱 யூக்ளிட் மீ.பொ.வ.: சதுரத் தரை ஓடுகள்","ex.search":"🔍 வருகைப் பதிவேட்டில் பதிவு எண் தேடுதல்","ex.sort":"📏 வழிபாட்டுக் கூட்டத்தில் உயரப்படி வரிசை","ex.sum":"🍊 1 + 2 + … + n: சுழற்சியா சூத்திரமா","ex.flow":"🍵 தேநீர் தயாரித்தல்: பாய்வுப்படம்",
  "v.steps":"வகுத்தல் படிகள்","v.n":"பட்டியலில் பெயர்கள்","v.find":"தேட வேண்டிய எண்","v.lin":"ஒவ்வொன்றாகச் சோதனைகள்","v.bin":"பாதியாக்கிச் சோதனைகள்","v.cmp":"குமிழி வரிசைப்படுத்தல் ஒப்பீடுகள்","v.mer":"இணைப்பு வரிசைப்படுத்தல் (சுமார்)","v.loop":"சுழற்சியில் கூட்டல்கள்","v.form":"சூத்திரச் செயல்கள்","v.cups":"கோப்பைகள்","v.spoons":"சர்க்கரைக் கரண்டிகள்","v.acts":"செய்த செயல்கள்",
  "t1.euclid":"{a} ஐ {b} ஆல் வகு: {a} = {q} × {b} + {r}. பிறகு {b}, மீதி {r} உடன் அதையே செய்.",
  "t2.euclid":"மீதி ஒவ்வொரு முறையும் சிறிதாகிறது, அதனால் அல்காரிதம் நின்றே ஆக வேண்டும்: இங்கே {n} படிகளுக்குப் பின், மீ.பொ.வ. = {h}. {h} × {h} ஓடுகள் தரையைச் சரியாக மூடும் மிகப் பெரிய சதுரங்கள்.",
  "t3.euclid":"கேளுங்கள்: மீ.பொ.வ.(a, b) உம் மீ.பொ.வ.(b, r) உம் ஏன் சமம்? (a, b இரண்டையும் வகுக்கும் எண் r = a − q × b ஐயும் வகுக்கும்.) பெரிய எண்களுக்குப் பகா காரணிப்படுத்தலுடன் ஒப்பிடுங்கள்.",
  "t1.search":"ஒவ்வொன்றாக: மேலிருந்து தொடங்கி {a} பட்டியலில் எண் {g} ஐக் கண்டுபிடிக்க {l} சோதனைகள்.",
  "t2.search":"பாதியாக்குதல் (இருமத் தேடல்): வரிசைப்படுத்திய பட்டியலில் நடுவைப் பார்த்து, அது இருக்க முடியாத பாதியை விடுங்கள். இங்கே {k} சோதனைகள் மட்டுமே.",
  "t3.search":"கேளுங்கள்: 1000 பெயர்களுக்குப் பாதியாக்கிச் சுமார் எத்தனை சோதனைகள்? (சுமார் 10, ஏனெனில் 2 × 2 × … பத்து முறை = 1024.) பட்டியல் வரிசையில் இருந்தால் மட்டுமே இது வேலை செய்யும்.",
  "t1.sort":"குமிழி வரிசைப்படுத்தல் அடுத்தடுத்த இருவரை ஒப்பிட்டு, தவறான வரிசையில் இருந்தால் இடம் மாற்றும், மீண்டும் மீண்டும். {a} மாணவர்களுக்கு அதிகபட்சம் {c} ஒப்பீடுகள்.",
  "t2.sort":"ஒப்பீடுகள் n² போல வளர்கின்றன: வரிசை இரு மடங்கானால் வேலை சுமார் நான்கு மடங்கு. இணைப்பு வரிசைப்படுத்தலுக்கு {a} மாணவர்களுக்குச் சுமார் {m} போதும்.",
  "t3.sort":"கேளுங்கள்: முதல் சுற்றுக்குப் பின் மிக உயரமான மாணவர் எங்கே? (கடைசியில் — பெரிய மதிப்பு குமிழி போல மேலே வருகிறது.)",
  "t1.sum":"சுழற்சி: 0 இலிருந்து தொடங்கி 1, பிறகு 2, பிறகு 3 … {a} வரை கூட்டு: அதாவது {a} கூட்டல்கள்.",
  "t2.sum":"சூத்திரம்: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, வெறும் 3 செயல்களில். அதே விடை, மிகக் குறைந்த படிகள்.",
  "t3.sum":"கேளுங்கள்: எது படிக்க எளிது, n = 1 000 000 க்கு எது வேகம்? சரியான கட்டுப்பாட்டு அமைப்பைத் தேர்வதும் நிரலாக்கத்தின் பகுதி.",
  "t1.flow":"'தேநீர் தயாரித்தல்' ஐச் சிறு வேலைகளாகப் பிரியுங்கள்: கொதிக்க வைத்தல், இலை போடுதல், ஊற்றுதல், இனிப்பு சேர்த்தல், பரிமாறுதல். {a} கோப்பைகள், {b} கரண்டி சர்க்கரைக்கு {x} செயல்கள்.",
  "t2.flow":"பாய்வுப்படத்தில் மூன்று அடிப்படைக் கூறுகளும் உள்ளன: தொடர் (வரிசையாகப் பெட்டிகள்), தேர்வு (வைரம் ஆம்/இல்லை கேட்கிறது), மீண்டும் செய்தல் (அம்பு பின்னோக்கித் திரும்புகிறது).",
  "t3.flow":"கேளுங்கள்: இதே படிகளை உங்கள் சொற்களில் போலிக் குறிமுறையாக எழுதுங்கள், எ.கா. '{a} முறை மீண்டும்: ஒரு கோப்பை ஊற்று'.",
  "t4":"ஒவ்வொரு அல்காரிதத்துக்கும் தெளிவான தொடக்கம், முடிவு, ஊகிக்கத் தேவையில்லாத துல்லியமான படிகள் வேண்டும், அது முடிய வேண்டும். படிகளை எண்ணினால் எந்த முறை திறமையானது எனத் தெரியும்.",
  "t5":"பிரித்தல்: பெரிய சிக்கலைச் சிறு பகுதிகளாகப் பிரித்து, ஒவ்வொன்றையும் தீர்த்து, பிறகு இணையுங்கள். கணினிகள், சமையலர்கள், பொறியாளர்கள் எல்லோரும் இப்படியே வேலை செய்கிறார்கள்.",
  "q1.euclid":"யூக்ளிட் அல்காரிதம் மூலம் {a}, {b} இன் மீ.பொ.வ. காண்க.",
  "s.stop":"மீதி 0, எனவே நிறுத்து: கடைசி வகுத்தியே மீ.பொ.வ.",
  "q1.search":"பலகையில்: வரிசைப்படுத்திய பதிவேட்டில் {n} பதிவு எண்கள் உள்ளன. எண் {g} ஒவ்வொன்றாக எத்தனை சோதனைகளில், பாதியாக்கி எத்தனையில் கிடைக்கும்?",
  "s1.lin":"ஒவ்வொன்றாக: 1, 2, 3 … {g} வரை சோதி.",
  "s1.bin":"பாதியாக்கி: ஒவ்வொரு முறையும் நடுவைச் சோதி:",
  "a1.search":"ஒவ்வொன்றாக: {l} சோதனைகள்; பாதியாக்கி: {k} சோதனைகள்",
  "q1.sort":"பலகையில்: {n} மாணவர்களை வரிசைப்படுத்தக் குமிழி வரிசைப்படுத்தல் அதிகபட்சம் எத்தனை ஒப்பீடுகள் செய்யும்?",
  "a.cmp":"{c} ஒப்பீடுகள்",
  "q1.sum":"சூத்திரம் மூலம் 1 + 2 + … + {n} காண்க. சுழற்சிக்கு எத்தனை கூட்டல்கள் தேவை?",
  "s.loop":"சுழற்சி எண்களை ஒவ்வொன்றாகக் கூட்டுகிறது: {n} கூட்டல்கள்.",
  "a1.sum":"கூடுதல் = {s}; சுழற்சிக்கு {n} கூட்டல்கள், சூத்திரத்துக்கு 3 செயல்கள்",
  "q1.flow":"பலகையில்: {a} கோப்பை தேநீர், {b} கரண்டி சர்க்கரை. பாய்வுப்படம் எத்தனை செயல்களைச் செய்கிறது?",
  "s.flow":"செயல்கள் = கொதிக்க வைத்தல் + இலை + பரிமாறல் + ஒவ்வொரு கோப்பைக்கும் ஒன்று + ஒவ்வொரு கரண்டிக்கும் ஒன்று",
  "a.acts":"{s} செயல்கள்",
  "q3":"வரிசைப்படுத்திய பட்டியலில் {n} பெயர்கள் உள்ளன. பாதியாக்கித் தேடலுக்கு அதிகபட்சம் எத்தனை சோதனைகள்? ஒவ்வொன்றாக என்றால்?",
  "s3a":"ஒவ்வொரு சோதனையும் பட்டியலைப் பாதியாக்கும், எனவே 2^k பட்டியல் அளவை விடப் பெரிதாகும் மிகச் சிறிய k ஐக் காண்:",
  "s3b":"ஒவ்வொன்றாக என்றால் பெயர் கடைசியாக இருக்கலாம்: {n} சோதனைகள்.",
  "a3":"பாதியாக்கி: அதிகபட்சம் {k} சோதனைகள்; ஒவ்வொன்றாக: {n} வரை",
  "q5":"குமிழி வரிசைப்படுத்தல்: {n} பொருட்களுக்கு அதிகபட்சம் எத்தனை ஒப்பீடுகள்? {m} க்கு?",
  "s5":"பட்டியல் இரு மடங்கானால் சுமார் {f} மடங்கு வேலை (இது n² போல வளரும்).",
  "a5":"{c} ஒப்பீடுகள், பிறகு {d} ஒப்பீடுகள்",
  "q6":"ஒரு பாய்வுப்படம்: x = {x} இல் தொடங்கு. x ≤ {L} ஆக இருக்கும் வரை 'x ← x × 2' ஐ மீண்டும் செய். சுழற்சி எத்தனை முறை ஓடும், இறுதியில் x என்ன?",
  "s6":"அம்புகளை எண்ணுங்கள்: சுழற்சி {k} முறை ஓடி x = {x} இல் நின்றது.",
  "a6":"{k} முறை; x = {x}",
  "c.hcf":"மீ.பொ.வ.","c.tile":"மிகப் பெரிய சதுர ஓடு: {h} × {h}","c.lin":"ஒவ்வொன்றாக: {n} சோதனைகள்","c.bin":"பாதியாக்கி: {n} சோதனைகள்","c.find":"{g} ஐத் தேடு","c.swap":"இடமாற்றம்!","c.cmp":"ஒப்பீடுகள்: {n}","c.mer":"இணைப்பு: சுமார் {m}",
  "c.loop":"சுழற்சி: {n} கூட்டல்கள்","c.form":"சூத்திரம்: 3 செயல்கள்",
  "c.start":"தொடக்கம்","c.boil":"நீரைக் கொதிக்க வை","c.leaves":"தேயிலை போடு","c.pour":"ஒரு கோப்பை ஊற்று","c.d1":"{a} கோப்பைகள் நிரம்பினவா?","c.sugar":"ஒரு கரண்டி சர்க்கரை","c.d2":"{b} கரண்டிகள் ஆனதா?","c.serve":"பரிமாறு","c.end":"முடிவு","c.yes":"ஆம்","c.no":"இல்லை","c.acts":"செயல்கள்: {n}",
  "c.seq":"▭ தொடர்: ஒன்றன்பின் ஒன்று","c.sel":"◇ தேர்வு: ஆம்/இல்லை கேள்வி","c.rep":"↺ மீண்டும்: பின்னோக்கி",
  "ex.growth":"🗺️ ஏற்கத்தக்க, ஏற்கத்தகாத நேரம்: எல்லா வழிகளையும் முயல்தல்",
  "t1.growth":"n = {a} நிறுத்தங்களுக்கு: நேரியல் அல்காரிதத்துக்கு {l} படிகள், இருபடிக்கு {q}, எல்லா உட்கணங்களையும் முயல 2ⁿ = {e}. வினாடிக்கு நூறு கோடி படிகளில் கடைசிக்கு {t}.",
  "t2.growth":"பல்லுறுப்பு நேரங்கள் (n, n², n³) ஏற்கத்தக்கவை; அடுக்கு நேரங்கள் (2ⁿ) n கூடும்போது ஏற்கத்தகாதவை. எப்போதும் அருகிலுள்ள நிறுத்தத்துக்குச் செல்வது போன்ற அனுபவ முறை விரைவில் நல்ல விடை தரும், ஆனால் எப்போதும் சிறந்தது அல்ல.",
  "t3.growth":"கேள்: இன்னொரு நிறுத்தம் சேர். n, n², 2ⁿ க்கு என்ன ஆகும்? (2ⁿ ஒவ்வொரு முறையும் இருமடங்கு.)",
  "t6":"சில சிக்கல்களை எந்த அல்காரிதமும் தீர்க்காது: ஒவ்வொரு நிரலும் உள்ளீடும் நிற்குமா என எந்த நிரலும் தீர்மானிக்க முடியாது (நிறுத்தச் சிக்கல்). இவை தீர்மானிக்க இயலாத சிக்கல்கள்.",
  "t7":"பொதுமைப்படுத்து: ஒரு சிக்கலில் (பதிவேட்டில் தேடல்) அமைப்பைக் கண்டால் மற்றவற்றில் பயன்படுத்து (தொடர்புகள், சொற்கள், விலைகள்). புதிய அல்காரிதங்கள் பெரும்பாலும் தெரிந்தவற்றை இணைத்து மாற்றி உருவாகின்றன.",
  "v.time":"வினாடிக்கு 10⁹ படிகளில் 2ⁿ நேரம்",
  "c.logscale":"மடக்கை அளவில் பட்டை நீளம்",
  "g.lin":"நேரியல் n",
  "g.quad":"இருபடி n²",
  "g.exp":"அடுக்கு 2ⁿ",
  "g.ok":"ஏற்கத்தக்கது",
  "g.bad":"ஏற்கத்தகாதது",
  "g.heur":"அனுபவ முறை: அருகிலுள்ளது முதலில்",
  "g.sec":"வி",
  "g.min":"நிமி",
  "g.day":"நாட்கள்",
  "g.yr":"ஆண்டுகள்",
  "q1.growth":"பலகையில்: n = {a}. n², 2ⁿ க்கு எத்தனை படிகள், வினாடிக்கு 10⁹ படிகளில் 2ⁿ க்கு எவ்வளவு நேரம்?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"எந்த நிரலையும் அதன் உள்ளீட்டையும் பார்த்து அது நிற்குமா என எப்போதும் சரியாகச் சொல்லும் நிரலை எழுத முடியுமா?",
  "s7a":"அத்தகைய நிரல் தன்னையே முரண்படும் என 1936 இல் டியூரிங் காட்டினார்.",
  "s7b":"எனவே நிறுத்தச் சிக்கல் தீர்மானிக்க இயலாதது: எந்த அல்காரிதமும் எல்லா நிலைகளையும் தீர்க்காது.",
  "a7":"இல்லை: நிறுத்தச் சிக்கல் தீர்மானிக்க இயலாதது"
 },
 kn:{
  "sw.idea":"<b>ಅಲ್ಗಾರಿದಮ್</b> ಎಂದರೆ ಯಾವಾಗಲೂ ಮುಗಿಯುವ ನಿಖರ ಹಂತಗಳ ಪಟ್ಟಿ, ಕಂಪ್ಯೂಟರ್ ಪಾಲಿಸಬಹುದಾದ ಅಡುಗೆ ವಿಧಾನದಂತೆ. ನಾವು ಅಲ್ಗಾರಿದಮ್‌ಗಳನ್ನು <b>ಹಂತಗಳನ್ನು ಎಣಿಸಿ</b> ಹೋಲಿಸುತ್ತೇವೆ.","sw.eu0":"ಒಂದು ನೆಲ {a} × {b} ಏಕಮಾನ. ಸರಿಯಾಗಿ ಹೊಂದುವ ಅತಿ ದೊಡ್ಡ ಚೌಕ ಟೈಲ್ ಯಾವುದು? ಆ ಅಳತೆಯೇ {a} ಮತ್ತು {b} ರ ಮ.ಸಾ.ಅ. (ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ).","sw.eu1":"<b>ಯೂಕ್ಲಿಡ್ ವಿಧಾನ</b>: ದೊಡ್ಡ ಸಂಖ್ಯೆಯನ್ನು ಚಿಕ್ಕ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ ಶೇಷವನ್ನು (ಉಳಿದದ್ದನ್ನು) ಇಟ್ಟುಕೊಳ್ಳಿ. ಏನೂ ಉಳಿಯದವರೆಗೆ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಮತ್ತು ಶೇಷದೊಂದಿಗೆ ಇದನ್ನೇ ಮತ್ತೆ ಮಾಡಿ.","sw.eu2":"{n} ಹಂತಗಳ ನಂತರ ಶೇಷ 0, ಆದ್ದರಿಂದ ಮ.ಸಾ.ಅ. <b>{h}</b>: ಟೈಲ್‌ಗಳು {h} × {h}.","sw.eu2one":"{n} ಹಂತದ ನಂತರ ಶೇಷ 0, ಆದ್ದರಿಂದ ಮ.ಸಾ.ಅ. <b>{h}</b>: ಟೈಲ್‌ಗಳು {h} × {h}.","sw.eu2h1":"(ಕೇವಲ 1: ಈ ಸಂಖ್ಯೆಗಳಿಗೆ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ಇಲ್ಲ.)","sw.eu3":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಇನ್ನೊಂದರ ಅಪವರ್ತ್ಯವಾಗಿರುವ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಆರಿಸಿ. ಯೂಕ್ಲಿಡ್ ಒಂದೇ ಹಂತದಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.","sw.se0":"ಒಂದು ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಹಾಜರಿ ಸಂಖ್ಯೆಗಳು ಕ್ರಮವಾಗಿವೆ, ಒಟ್ಟು {a}. ನಾವು ಹುಡುಕುವ ಸಂಖ್ಯೆ: {g}.","sw.se1":"ಮೇಲಿನಿಂದ <b>ಒಂದೊಂದಾಗಿ</b>: ಪರಿಶೀಲನೆಗಳು {n}.","sw.se1one":"ಮೇಲಿನಿಂದ <b>ಒಂದೊಂದಾಗಿ</b>: ಪರಿಶೀಲನೆ {n}.","sw.se2":"<b>ಅರ್ಧ ಮಾಡುತ್ತಾ</b> (ದ್ವಿಭಾಗ ಹುಡುಕಾಟ): ಮಧ್ಯದ್ದನ್ನು ನೋಡಿ, ಸಂಖ್ಯೆ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲದ ಅರ್ಧವನ್ನು ಬಿಡಿ, ಮತ್ತೆ ಮಾಡಿ. ಕೇವಲ <b>{n} ಪರಿಶೀಲನೆಗಳು</b>. ಪಟ್ಟಿ ಕ್ರಮದಲ್ಲಿದ್ದರೆ ಮಾತ್ರ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.se2one":"<b>ಅರ್ಧ ಮಾಡುತ್ತಾ</b> (ದ್ವಿಭಾಗ ಹುಡುಕಾಟ): ಮಧ್ಯದ್ದನ್ನು ನೋಡಿ, ಸಂಖ್ಯೆ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲದ ಅರ್ಧವನ್ನು ಬಿಡಿ, ಮತ್ತೆ ಮಾಡಿ. ಕೇವಲ <b>{n} ಪರಿಶೀಲನೆ</b>. ಪಟ್ಟಿ ಕ್ರಮದಲ್ಲಿದ್ದರೆ ಮಾತ್ರ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.se3":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ. ಒಂದೊಂದಾಗಿ ನೋಡಿದರೆ ಎರಡು ಪಟ್ಟು ಸಮಯ ಬೇಕಾಗಬಹುದು; ಅರ್ಧ ಮಾಡುತ್ತಾ ನೋಡಿದರೆ ಒಂದೇ ಒಂದು ಪರಿಶೀಲನೆ ಹೆಚ್ಚುತ್ತದೆ.","sw.so0":"ವಿದ್ಯಾರ್ಥಿಗಳು ಕುಳ್ಳರಿಂದ ಎತ್ತರದವರವರೆಗೆ ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲಬೇಕು. ವಿದ್ಯಾರ್ಥಿಗಳ ಸಂಖ್ಯೆ: {a}.","sw.so1":"<b>ಬಬಲ್ ವಿಂಗಡಣೆ</b>: ಪಕ್ಕಪಕ್ಕದ ಇಬ್ಬರನ್ನು ಹೋಲಿಸಿ, ಎತ್ತರದವರು ಮುಂದೆ ಇದ್ದರೆ ಅದಲು ಬದಲು ಮಾಡಿ, ಸಾಲಿನುದ್ದಕ್ಕೂ ಮತ್ತೆ ಮತ್ತೆ ನಡೆಯಿರಿ.","sw.so2":"{a} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಇದು ಗರಿಷ್ಠ {a} × {a1} ÷ 2 = <b>{c} ಹೋಲಿಕೆಗಳು</b>. ಜಾಣ ವಿಧಾನಕ್ಕೆ (ಮರ್ಜ್ ವಿಂಗಡಣೆ) ಸುಮಾರು {m} ಸಾಕು.","sw.so3":"ಪ್ರಯತ್ನಿಸಿ: ವಿದ್ಯಾರ್ಥಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ. ಬಬಲ್ ವಿಂಗಡಣೆಗೆ ಸುಮಾರು ನಾಲ್ಕು ಪಟ್ಟು ಕೆಲಸ ಬೇಕು.","sw.su0":"1 + 2 + 3 + … + {a} ಕೂಡಿಸಿ.","sw.su1":"<b>ಲೂಪ್</b>: 0 ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು ಸರದಿಯಾಗಿ ಕೂಡಿಸಿ: ಕೂಡುವಿಕೆಗಳು {a}.","sw.su1one":"<b>ಲೂಪ್</b>: 0 ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು ಸರದಿಯಾಗಿ ಕೂಡಿಸಿ: ಕೂಡುವಿಕೆ {a}.","sw.su2":"<b>ಸೂತ್ರ</b>: {a} × {a1} ÷ 2 = <b>{s}</b>, ಕೇವಲ 3 ಕ್ರಿಯೆಗಳಲ್ಲಿ. ಅದೇ ಉತ್ತರ, ಬಹಳ ಕಡಿಮೆ ಹಂತಗಳು.","sw.su3":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು ದೊಡ್ಡದು ಮಾಡಿ. ಲೂಪ್ ಬೆಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ; ಸೂತ್ರ 3 ಹಂತಗಳಲ್ಲೇ ಇರುತ್ತದೆ.","sw.cup1":"1 ಕಪ್","sw.cups":"{a} ಕಪ್","sw.spoon1":"1 ಚಮಚ","sw.spoons":"{b} ಚಮಚ","sw.fl0":"ಚಹಾ: {cups}. ಸಕ್ಕರೆ: {spoons}. ಇದನ್ನು ಹರಿವು ನಕ್ಷೆಯಾಗಿ (ಹಂತಗಳ ಚಿತ್ರವಾಗಿ) ಬರೆಯಿರಿ.","sw.fl1":"ಹರಿವು ನಕ್ಷೆಯಲ್ಲಿ ಮೂರು ಭಾಗಗಳು: <b>ಕ್ರಮವಾಗಿ</b> ಇರುವ ಪೆಟ್ಟಿಗೆಗಳು, <b>ಹೌದು/ಇಲ್ಲ</b> ಪ್ರಶ್ನೆ ಕೇಳುವ ವಜ್ರಾಕಾರ, ಮತ್ತೆ ಮಾಡಲು <b>ಹಿಂದಕ್ಕೆ ತಿರುಗುವ</b> ಬಾಣ.","sw.fl2":"ಹಂತಗಳು: ಕುದಿಸುವುದು, ಎಲೆ ಹಾಕುವುದು, ಬಡಿಸುವುದು (3), ಜೊತೆಗೆ ಸುರಿಯುವುದು {a} ಬಾರಿ, ಚಮಚ {b}: 3 + {a} + {b} = <b>{n} ಕೆಲಸಗಳು</b>.","sw.fl3":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಕಪ್ ಹೆಚ್ಚಿಸಿ. ಲೂಪ್ ಬಾಣ ಇನ್ನೊಮ್ಮೆ ತಿರುಗುತ್ತದೆ.","sw.gr0":"ಒಂದು ವ್ಯಾನ್ ಹೋಗಬೇಕಾದ ನಿಲ್ದಾಣಗಳು: {a}. ಕೆಲವು ಅಲ್ಗಾರಿದಮ್‌ಗಳಿಗೆ {a} ಹಂತಗಳು, ಕೆಲವಕ್ಕೆ {q} (ಆ ಸಂಖ್ಯೆಯನ್ನು ಅದರಿಂದಲೇ ಗುಣಿಸಿದರೆ), ಪ್ರತಿ ಆಯ್ಕೆಯನ್ನೂ ಪ್ರಯತ್ನಿಸಿದರೆ 2 ಅನ್ನು {a} ಬಾರಿ ಗುಣಿಸಿದಷ್ಟು = {e}{x}.","sw.gr0x":"(10^{p} ಎಂದರೆ 1 ರ ನಂತರ {p} ಸೊನ್ನೆಗಳು)","sw.hund":"ಒಂದು ಸೆಕೆಂಡಿನ ನೂರನೇ ಒಂದು ಭಾಗಕ್ಕಿಂತ ಕಡಿಮೆ","sw.gr1":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಹಂತಗಳ ವೇಗದಲ್ಲಿ, ಆ ಕೊನೆಯದಕ್ಕೆ ಬೇಕಾಗುವ ಸಮಯ <b>{t}</b>. {a} ಅಥವಾ {q} ನಂತೆ ಬೆಳೆಯುವುದು <b>ಸಮಂಜಸ</b>; ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ನಿಲ್ದಾಣಕ್ಕೂ ಎರಡು ಪಟ್ಟಾಗುವುದು <b>ಅಸಮಂಜಸ</b>{x}.","sw.gr1x":"(ಇಲ್ಲಿ ಇನ್ನೂ ವೇಗವಾಗಿದೆ, ಆದರೆ ಹೆಚ್ಚು ಕಾಲ ಅಲ್ಲ)","sw.gr2":"\"ಮುಂದೆ ಹತ್ತಿರದ ನಿಲ್ದಾಣಕ್ಕೆ ಹೋಗು\" ಎಂಬಂತಹ ಸುಲಭ ನಿಯಮ (ಅನುಭವ ವಿಧಾನ) ಒಳ್ಳೆಯ ದಾರಿಯನ್ನು ಬೇಗ ಕೊಡುತ್ತದೆ, ಆದರೆ ಯಾವಾಗಲೂ ಅತ್ಯುತ್ತಮವಾದದ್ದನ್ನಲ್ಲ.","sw.gr3":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ನಿಲ್ದಾಣ ಹೆಚ್ಚಿಸಿ. ಅತ್ಯಂತ ನಿಧಾನ ವಿಧಾನದ ಸಮಯ ಪ್ರತಿ ಬಾರಿ ಎರಡು ಪಟ್ಟಾಗುತ್ತದೆ.",
  "name":"ಅಲ್ಗಾರಿದಮ್: ಹಂತಗಳು, ಯೂಕ್ಲಿಡ್ ಮ.ಸಾ.ಅ., ಹುಡುಕುವುದು, ವಿಂಗಡಿಸುವುದು",
  "fsub":"ಅಲ್ಗಾರಿದಮ್ ಎಂದರೆ ನಿಖರ ಹಂತಗಳ ಸೀಮಿತ ಪಟ್ಟಿ; ಯೂಕ್ಲಿಡ್: a ಅನ್ನು b ಇಂದ ಭಾಗಿಸಿ, ಶೇಷ r ಇಟ್ಟುಕೊಳ್ಳಿ, r = 0 ಆಗುವವರೆಗೆ (b, r) ನೊಂದಿಗೆ ಮತ್ತೆ ಮಾಡಿ — ಕೊನೆಯ ಭಾಜಕವೇ ಮ.ಸಾ.ಅ.",
  "idea":"ಅಲ್ಗಾರಿದಮ್ ಎಂದರೆ ವ್ಯಕ್ತಿ ಅಥವಾ ಕಂಪ್ಯೂಟರ್ ನಿಖರವಾಗಿ ಪಾಲಿಸಬಹುದಾದ ವಿಧಾನ: ಕ್ರಮವಾಗಿ ಹಂತಗಳು (ಅನುಕ್ರಮ), ನಿರ್ಧಾರಗಳು (ಆದರೆ … ಆಗ), ಪುನರಾವರ್ತನೆ (ಲೂಪ್). ಒಳ್ಳೆಯ ಅಲ್ಗಾರಿದಮ್ ಯಾವಾಗಲೂ ಮುಗಿಯುತ್ತದೆ, ಸರಿಯಾದ ಉತ್ತರ ಕೊಡುತ್ತದೆ, ಕಡಿಮೆ ಹಂತ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ — ಅದಕ್ಕೇ ಎರಡು ವಿಧಾನಗಳನ್ನು ಹೋಲಿಸಲು ಹಂತಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ.",
  "p.a":"ಸಂಖ್ಯೆ a","p.b":"ಸಂಖ್ಯೆ b",
  "ex.euclid":"🧱 ಯೂಕ್ಲಿಡ್ ಮ.ಸಾ.ಅ.: ಚೌಕ ನೆಲದ ಟೈಲ್","ex.search":"🔍 ಹಾಜರಾತಿ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಹಾಜರಿ ಸಂಖ್ಯೆ ಹುಡುಕುವುದು","ex.sort":"📏 ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ಎತ್ತರದ ಕ್ರಮದಲ್ಲಿ ಸಾಲು","ex.sum":"🍊 1 + 2 + … + n: ಲೂಪ್ ಅಥವಾ ಸೂತ್ರ","ex.flow":"🍵 ಚಹಾ ಮಾಡುವುದು: ಹರಿವು ನಕ್ಷೆ",
  "v.steps":"ಭಾಗಾಕಾರದ ಹಂತಗಳು","v.n":"ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರುಗಳು","v.find":"ಹುಡುಕಬೇಕಾದ ಸಂಖ್ಯೆ","v.lin":"ಒಂದೊಂದಾಗಿ ಪರಿಶೀಲನೆ","v.bin":"ಅರ್ಧ ಮಾಡುತ್ತಾ ಪರಿಶೀಲನೆ","v.cmp":"ಬಬಲ್ ವಿಂಗಡಣೆ ಹೋಲಿಕೆಗಳು","v.mer":"ಮರ್ಜ್ ವಿಂಗಡಣೆ (ಸುಮಾರು)","v.loop":"ಲೂಪ್‌ನಲ್ಲಿ ಕೂಡುವಿಕೆ","v.form":"ಸೂತ್ರದ ಕ್ರಿಯೆಗಳು","v.cups":"ಕಪ್‌ಗಳು","v.spoons":"ಸಕ್ಕರೆ ಚಮಚ","v.acts":"ಮಾಡಿದ ಕೆಲಸಗಳು",
  "t1.euclid":"{a} ಅನ್ನು {b} ಇಂದ ಭಾಗಿಸಿ: {a} = {q} × {b} + {r}. ನಂತರ {b} ಮತ್ತು ಶೇಷ {r} ನೊಂದಿಗೆ ಅದನ್ನೇ ಮಾಡಿ.",
  "t2.euclid":"ಶೇಷ ಪ್ರತಿ ಬಾರಿ ಚಿಕ್ಕದಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಲ್ಗಾರಿದಮ್ ನಿಲ್ಲಲೇಬೇಕು: ಇಲ್ಲಿ {n} ಹಂತಗಳ ನಂತರ, ಮ.ಸಾ.ಅ. = {h}. {h} × {h} ಟೈಲ್‌ಗಳು ನೆಲವನ್ನು ಸರಿಯಾಗಿ ಮುಚ್ಚುವ ಅತಿ ದೊಡ್ಡ ಚೌಕಗಳು.",
  "t3.euclid":"ಕೇಳಿ: ಮ.ಸಾ.ಅ.(a, b) ಮತ್ತು ಮ.ಸಾ.ಅ.(b, r) ಏಕೆ ಸಮ? (a, b ಎರಡನ್ನೂ ಭಾಗಿಸುವ ಸಂಖ್ಯೆ r = a − q × b ಅನ್ನೂ ಭಾಗಿಸುತ್ತದೆ.) ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳಿಗೆ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ ವಿಧಾನದೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  "t1.search":"ಒಂದೊಂದಾಗಿ: ಮೇಲಿನಿಂದ ಆರಂಭಿಸಿ {a} ಪಟ್ಟಿಯಲ್ಲಿ ಸಂಖ್ಯೆ {g} ಹುಡುಕಲು {l} ಪರಿಶೀಲನೆಗಳು.",
  "t2.search":"ಅರ್ಧ ಮಾಡುವುದು (ದ್ವಿಭಾಗ ಹುಡುಕಾಟ): ಕ್ರಮದಲ್ಲಿರುವ ಪಟ್ಟಿಯಲ್ಲಿ ಮಧ್ಯದ್ದನ್ನು ನೋಡಿ, ಅದು ಇರಲು ಸಾಧ್ಯವಿಲ್ಲದ ಅರ್ಧವನ್ನು ಬಿಡಿ. ಇಲ್ಲಿ ಕೇವಲ {k} ಪರಿಶೀಲನೆಗಳು.",
  "t3.search":"ಕೇಳಿ: 1000 ಹೆಸರುಗಳಿಗೆ ಅರ್ಧ ಮಾಡುತ್ತಾ ಸುಮಾರು ಎಷ್ಟು ಪರಿಶೀಲನೆ? (ಸುಮಾರು 10, ಏಕೆಂದರೆ 2 × 2 × … ಹತ್ತು ಬಾರಿ = 1024.) ಪಟ್ಟಿ ಕ್ರಮದಲ್ಲಿದ್ದರೆ ಮಾತ್ರ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t1.sort":"ಬಬಲ್ ವಿಂಗಡಣೆ ಪಕ್ಕದ ಇಬ್ಬರನ್ನು ಹೋಲಿಸಿ, ತಪ್ಪು ಕ್ರಮದಲ್ಲಿದ್ದರೆ ಅದಲು ಬದಲು ಮಾಡುತ್ತದೆ, ಮತ್ತೆ ಮತ್ತೆ. {a} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಗರಿಷ್ಠ {c} ಹೋಲಿಕೆಗಳು.",
  "t2.sort":"ಹೋಲಿಕೆಗಳು n² ನಂತೆ ಬೆಳೆಯುತ್ತವೆ: ಸಾಲು ಎರಡರಷ್ಟಾದರೆ ಕೆಲಸ ಸುಮಾರು ನಾಲ್ಕರಷ್ಟು. ಮರ್ಜ್ ವಿಂಗಡಣೆಗೆ {a} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸುಮಾರು {m} ಸಾಕು.",
  "t3.sort":"ಕೇಳಿ: ಮೊದಲ ಸುತ್ತಿನ ನಂತರ ಅತಿ ಎತ್ತರದ ವಿದ್ಯಾರ್ಥಿ ಎಲ್ಲಿ? (ಕೊನೆಯಲ್ಲಿ — ದೊಡ್ಡ ಮೌಲ್ಯ ಗುಳ್ಳೆಯಂತೆ ಮೇಲೆ ಬರುತ್ತದೆ.)",
  "t1.sum":"ಲೂಪ್: 0 ಇಂದ ಆರಂಭಿಸಿ 1, ನಂತರ 2, ನಂತರ 3 … {a} ವರೆಗೆ ಕೂಡಿಸಿ: ಅಂದರೆ {a} ಕೂಡುವಿಕೆಗಳು.",
  "t2.sum":"ಸೂತ್ರ: n(n + 1) ÷ 2 = {a} × {n1} ÷ 2 = {s}, ಕೇವಲ 3 ಕ್ರಿಯೆಗಳಲ್ಲಿ. ಅದೇ ಉತ್ತರ, ತುಂಬಾ ಕಡಿಮೆ ಹಂತಗಳು.",
  "t3.sum":"ಕೇಳಿ: ಯಾವುದು ಓದಲು ಸುಲಭ, n = 1 000 000 ಕ್ಕೆ ಯಾವುದು ವೇಗ? ಸರಿಯಾದ ನಿಯಂತ್ರಣ ರಚನೆ ಆರಿಸುವುದು ಪ್ರೋಗ್ರಾಮಿಂಗ್‌ನ ಭಾಗ.",
  "t1.flow":"'ಚಹಾ ಮಾಡುವುದು' ಅನ್ನು ಸಣ್ಣ ಕೆಲಸಗಳಾಗಿ ವಿಭಜಿಸಿ: ಕುದಿಸುವುದು, ಎಲೆ ಹಾಕುವುದು, ಸುರಿಯುವುದು, ಸಿಹಿ ಮಾಡುವುದು, ಬಡಿಸುವುದು. {a} ಕಪ್ ಮತ್ತು {b} ಚಮಚ ಸಕ್ಕರೆಗೆ {x} ಕೆಲಸಗಳು.",
  "t2.flow":"ಹರಿವು ನಕ್ಷೆಯಲ್ಲಿ ಮೂರೂ ಮೂಲ ಘಟಕಗಳಿವೆ: ಅನುಕ್ರಮ (ಕ್ರಮವಾಗಿ ಪೆಟ್ಟಿಗೆಗಳು), ಆಯ್ಕೆ (ವಜ್ರ ಹೌದು/ಇಲ್ಲ ಕೇಳುತ್ತದೆ), ಪುನರಾವರ್ತನೆ (ಬಾಣ ಹಿಂದೆ ತಿರುಗುತ್ತದೆ).",
  "t3.flow":"ಕೇಳಿ: ಇದೇ ಹಂತಗಳನ್ನು ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಹುಸಿಸಂಕೇತವಾಗಿ ಬರೆಯಿರಿ, ಉದಾ. '{a} ಬಾರಿ ಪುನರಾವರ್ತಿಸಿ: ಒಂದು ಕಪ್ ಸುರಿಯಿರಿ'.",
  "t4":"ಪ್ರತಿ ಅಲ್ಗಾರಿದಮ್‌ಗೆ ಸ್ಪಷ್ಟ ಆರಂಭ ಮತ್ತು ಅಂತ್ಯ, ಊಹಿಸುವ ಅಗತ್ಯವಿಲ್ಲದ ನಿಖರ ಹಂತಗಳು ಬೇಕು, ಮತ್ತು ಅದು ಮುಗಿಯಬೇಕು. ಹಂತಗಳನ್ನು ಎಣಿಸಿದರೆ ಯಾವ ವಿಧಾನ ಹೆಚ್ಚು ದಕ್ಷ ಎಂದು ತಿಳಿಯುತ್ತದೆ.",
  "t5":"ವಿಭಜನೆ: ದೊಡ್ಡ ಸಮಸ್ಯೆಯನ್ನು ಸಣ್ಣ ಭಾಗಗಳಾಗಿ ಒಡೆದು, ಪ್ರತಿ ಭಾಗ ಬಗೆಹರಿಸಿ, ನಂತರ ಸೇರಿಸಿ. ಕಂಪ್ಯೂಟರ್‌ಗಳು, ಅಡುಗೆಯವರು, ಎಂಜಿನಿಯರ್‌ಗಳು ಎಲ್ಲರೂ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.",
  "q1.euclid":"ಯೂಕ್ಲಿಡ್ ಅಲ್ಗಾರಿದಮ್ ಬಳಸಿ {a} ಮತ್ತು {b} ಯ ಮ.ಸಾ.ಅ. ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.stop":"ಶೇಷ 0, ಆದ್ದರಿಂದ ನಿಲ್ಲಿಸಿ: ಕೊನೆಯ ಭಾಜಕವೇ ಮ.ಸಾ.ಅ.",
  "q1.search":"ಫಲಕದಲ್ಲಿ: ಕ್ರಮದಲ್ಲಿರುವ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ {n} ಹಾಜರಿ ಸಂಖ್ಯೆಗಳಿವೆ. ಸಂಖ್ಯೆ {g} ಒಂದೊಂದಾಗಿ ಎಷ್ಟು ಪರಿಶೀಲನೆಯಲ್ಲಿ, ಅರ್ಧ ಮಾಡುತ್ತಾ ಎಷ್ಟರಲ್ಲಿ ಸಿಗುತ್ತದೆ?",
  "s1.lin":"ಒಂದೊಂದಾಗಿ: 1, 2, 3 … {g} ವರೆಗೆ ಪರಿಶೀಲಿಸಿ.",
  "s1.bin":"ಅರ್ಧ ಮಾಡುತ್ತಾ: ಪ್ರತಿ ಬಾರಿ ಮಧ್ಯದ್ದನ್ನು ಪರಿಶೀಲಿಸಿ:",
  "a1.search":"ಒಂದೊಂದಾಗಿ: {l} ಪರಿಶೀಲನೆ; ಅರ್ಧ ಮಾಡುತ್ತಾ: {k} ಪರಿಶೀಲನೆ",
  "q1.sort":"ಫಲಕದಲ್ಲಿ: {n} ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸಲು ಬಬಲ್ ವಿಂಗಡಣೆ ಗರಿಷ್ಠ ಎಷ್ಟು ಹೋಲಿಕೆ ಮಾಡುತ್ತದೆ?",
  "a.cmp":"{c} ಹೋಲಿಕೆಗಳು",
  "q1.sum":"ಸೂತ್ರದಿಂದ 1 + 2 + … + {n} ಕಂಡುಹಿಡಿಯಿರಿ. ಲೂಪ್‌ಗೆ ಎಷ್ಟು ಕೂಡುವಿಕೆ ಬೇಕು?",
  "s.loop":"ಲೂಪ್ ಸಂಖ್ಯೆಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಕೂಡಿಸುತ್ತದೆ: {n} ಕೂಡುವಿಕೆಗಳು.",
  "a1.sum":"ಮೊತ್ತ = {s}; ಲೂಪ್‌ಗೆ {n} ಕೂಡುವಿಕೆ, ಸೂತ್ರಕ್ಕೆ 3 ಕ್ರಿಯೆಗಳು",
  "q1.flow":"ಫಲಕದಲ್ಲಿ: {a} ಕಪ್ ಚಹಾ, {b} ಚಮಚ ಸಕ್ಕರೆ. ಹರಿವು ನಕ್ಷೆ ಎಷ್ಟು ಕೆಲಸ ಮಾಡುತ್ತದೆ?",
  "s.flow":"ಕೆಲಸಗಳು = ಕುದಿಸುವುದು + ಎಲೆ + ಬಡಿಸುವುದು + ಪ್ರತಿ ಕಪ್‌ಗೆ ಒಂದು + ಪ್ರತಿ ಚಮಚಕ್ಕೆ ಒಂದು",
  "a.acts":"{s} ಕೆಲಸಗಳು",
  "q3":"ಕ್ರಮದಲ್ಲಿರುವ ಪಟ್ಟಿಯಲ್ಲಿ {n} ಹೆಸರುಗಳಿವೆ. ಅರ್ಧ ಮಾಡುವ ಹುಡುಕಾಟಕ್ಕೆ ಗರಿಷ್ಠ ಎಷ್ಟು ಪರಿಶೀಲನೆ? ಒಂದೊಂದಾಗಿ ಆದರೆ?",
  "s3a":"ಪ್ರತಿ ಪರಿಶೀಲನೆ ಪಟ್ಟಿಯನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ 2^k ಪಟ್ಟಿಯ ಗಾತ್ರಕ್ಕಿಂತ ದೊಡ್ಡದಾಗುವ ಅತಿ ಚಿಕ್ಕ k ಕಂಡುಹಿಡಿಯಿರಿ:",
  "s3b":"ಒಂದೊಂದಾಗಿ ಆದರೆ ಹೆಸರು ಕೊನೆಯದಾಗಿರಬಹುದು: {n} ಪರಿಶೀಲನೆ.",
  "a3":"ಅರ್ಧ ಮಾಡುತ್ತಾ: ಗರಿಷ್ಠ {k} ಪರಿಶೀಲನೆ; ಒಂದೊಂದಾಗಿ: {n} ವರೆಗೆ",
  "q5":"ಬಬಲ್ ವಿಂಗಡಣೆ: {n} ವಸ್ತುಗಳಿಗೆ ಗರಿಷ್ಠ ಎಷ್ಟು ಹೋಲಿಕೆ? {m} ಕ್ಕೆ?",
  "s5":"ಪಟ್ಟಿ ಎರಡರಷ್ಟಾದರೆ ಸುಮಾರು {f} ರಷ್ಟು ಕೆಲಸ (ಇದು n² ನಂತೆ ಬೆಳೆಯುತ್ತದೆ).",
  "a5":"{c} ಹೋಲಿಕೆಗಳು, ನಂತರ {d} ಹೋಲಿಕೆಗಳು",
  "q6":"ಒಂದು ಹರಿವು ನಕ್ಷೆ: x = {x} ಇಂದ ಆರಂಭಿಸಿ. x ≤ {L} ಇರುವವರೆಗೆ 'x ← x × 2' ಪುನರಾವರ್ತಿಸಿ. ಲೂಪ್ ಎಷ್ಟು ಬಾರಿ ಓಡುತ್ತದೆ, ಕೊನೆಗೆ x ಎಷ್ಟು?",
  "s6":"ಬಾಣಗಳನ್ನು ಎಣಿಸಿ: ಲೂಪ್ {k} ಬಾರಿ ಓಡಿ x = {x} ನಲ್ಲಿ ನಿಂತಿತು.",
  "a6":"{k} ಬಾರಿ; x = {x}",
  "c.hcf":"ಮ.ಸಾ.ಅ.","c.tile":"ಅತಿ ದೊಡ್ಡ ಚೌಕ ಟೈಲ್: {h} × {h}","c.lin":"ಒಂದೊಂದಾಗಿ: {n} ಪರಿಶೀಲನೆ","c.bin":"ಅರ್ಧ ಮಾಡುತ್ತಾ: {n} ಪರಿಶೀಲನೆ","c.find":"{g} ಹುಡುಕಿ","c.swap":"ಅದಲು ಬದಲು!","c.cmp":"ಹೋಲಿಕೆಗಳು: {n}","c.mer":"ಮರ್ಜ್: ಸುಮಾರು {m}",
  "c.loop":"ಲೂಪ್: {n} ಕೂಡುವಿಕೆ","c.form":"ಸೂತ್ರ: 3 ಕ್ರಿಯೆಗಳು",
  "c.start":"ಆರಂಭ","c.boil":"ನೀರು ಕುದಿಸಿ","c.leaves":"ಚಹಾ ಎಲೆ ಹಾಕಿ","c.pour":"ಒಂದು ಕಪ್ ಸುರಿಯಿರಿ","c.d1":"{a} ಕಪ್ ತುಂಬಿತೇ?","c.sugar":"ಒಂದು ಚಮಚ ಸಕ್ಕರೆ","c.d2":"{b} ಚಮಚ ಆಯಿತೇ?","c.serve":"ಬಡಿಸಿ","c.end":"ಅಂತ್ಯ","c.yes":"ಹೌದು","c.no":"ಇಲ್ಲ","c.acts":"ಕೆಲಸಗಳು: {n}",
  "c.seq":"▭ ಅನುಕ್ರಮ: ಒಂದರ ನಂತರ ಒಂದು","c.sel":"◇ ಆಯ್ಕೆ: ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆ","c.rep":"↺ ಪುನರಾವರ್ತನೆ: ಹಿಂದಕ್ಕೆ",
  "ex.growth":"🗺️ ಸಮಂಜಸ ಮತ್ತು ಅಸಮಂಜಸ ಸಮಯ: ಎಲ್ಲ ದಾರಿ ಪ್ರಯತ್ನ",
  "t1.growth":"n = {a} ನಿಲ್ದಾಣಗಳಿಗೆ: ರೇಖೀಯ ಅಲ್ಗಾರಿದಮ್‌ಗೆ {l} ಹಂತ, ವರ್ಗದಕ್ಕೆ {q}, ಎಲ್ಲ ಉಪಗಣ ಪ್ರಯತ್ನಕ್ಕೆ 2ⁿ = {e}. ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಹಂತಗಳಲ್ಲಿ ಕೊನೆಯದಕ್ಕೆ {t}.",
  "t2.growth":"ಬಹುಪದ ಸಮಯಗಳು (n, n², n³) ಸಮಂಜಸ; ಘಾತೀಯ ಸಮಯಗಳು (2ⁿ) n ಹೆಚ್ಚಿದಂತೆ ಅಸಮಂಜಸ. ಯಾವಾಗಲೂ ಹತ್ತಿರದ ನಿಲ್ದಾಣಕ್ಕೆ ಹೋಗುವಂತಹ ಅನುಭವ ವಿಧಾನ ಬೇಗ ಒಳ್ಳೆಯ ಉತ್ತರ ಕೊಡುತ್ತದೆ, ಆದರೆ ಯಾವಾಗಲೂ ಉತ್ತಮವಲ್ಲ.",
  "t3.growth":"ಕೇಳು: ಇನ್ನೊಂದು ನಿಲ್ದಾಣ ಸೇರಿಸು. n, n², 2ⁿ ಗೆ ಏನಾಗುತ್ತದೆ? (2ⁿ ಪ್ರತಿ ಬಾರಿ ಇಮ್ಮಡಿ.)",
  "t6":"ಕೆಲವು ಸಮಸ್ಯೆಗಳನ್ನು ಯಾವ ಅಲ್ಗಾರಿದಮ್ ಕೂಡ ಬಿಡಿಸಲಾರದು: ಪ್ರತಿ ಪ್ರೋಗ್ರಾಂ, ಒಳಹರಿವು ನಿಲ್ಲುತ್ತದೆಯೇ ಎಂದು ಯಾವ ಪ್ರೋಗ್ರಾಂ ಕೂಡ ನಿರ್ಧರಿಸಲಾರದು (ನಿಲುಗಡೆ ಸಮಸ್ಯೆ). ಇವು ನಿರ್ಧರಿಸಲಾಗದ ಸಮಸ್ಯೆಗಳು.",
  "t7":"ಸಾಮಾನ್ಯೀಕರಣ: ಒಂದು ಸಮಸ್ಯೆಯಲ್ಲಿ (ಹಾಜರಿಯಲ್ಲಿ ಹುಡುಕು) ಮಾದರಿ ಕಂಡರೆ ಇತರದಲ್ಲೂ ಬಳಸು (ಸಂಪರ್ಕ, ಪದ, ಬೆಲೆ). ಹೊಸ ಅಲ್ಗಾರಿದಮ್‌ಗಳು ಹೆಚ್ಚಾಗಿ ತಿಳಿದವನ್ನು ಜೋಡಿಸಿ, ಬದಲಿಸಿ ಹುಟ್ಟುತ್ತವೆ.",
  "v.time":"ಸೆಕೆಂಡಿಗೆ 10⁹ ಹಂತದಲ್ಲಿ 2ⁿ ಸಮಯ",
  "c.logscale":"ಲಘುಗಣಕ ಮಾಪನದಲ್ಲಿ ಪಟ್ಟಿಯ ಉದ್ದ",
  "g.lin":"ರೇಖೀಯ n",
  "g.quad":"ವರ್ಗ n²",
  "g.exp":"ಘಾತೀಯ 2ⁿ",
  "g.ok":"ಸಮಂಜಸ",
  "g.bad":"ಅಸಮಂಜಸ",
  "g.heur":"ಅನುಭವ ವಿಧಾನ: ಹತ್ತಿರದ ನಿಲ್ದಾಣ ಮೊದಲು",
  "g.sec":"ಸೆ",
  "g.min":"ನಿಮಿ",
  "g.day":"ದಿನಗಳು",
  "g.yr":"ವರ್ಷಗಳು",
  "q1.growth":"ಫಲಕದಲ್ಲಿ: n = {a}. n², 2ⁿ ಗೆ ಎಷ್ಟು ಹಂತ, ಸೆಕೆಂಡಿಗೆ 10⁹ ಹಂತದಲ್ಲಿ 2ⁿ ಗೆ ಎಷ್ಟು ಸಮಯ?",
  "a1.growth":"n² = {q}, 2ⁿ = {e}: {t}",
  "q7":"ಯಾವುದೇ ಪ್ರೋಗ್ರಾಂ ಮತ್ತು ಅದರ ಒಳಹರಿವು ನೋಡಿ ಅದು ನಿಲ್ಲುತ್ತದೆಯೇ ಎಂದು ಯಾವಾಗಲೂ ಸರಿಯಾಗಿ ಹೇಳುವ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಬಹುದೇ?",
  "s7a":"ಅಂತಹ ಪ್ರೋಗ್ರಾಂ ತನ್ನನ್ನೇ ವಿರೋಧಿಸುತ್ತದೆ ಎಂದು 1936 ರಲ್ಲಿ ಟ್ಯೂರಿಂಗ್ ತೋರಿಸಿದರು.",
  "s7b":"ಆದ್ದರಿಂದ ನಿಲುಗಡೆ ಸಮಸ್ಯೆ ನಿರ್ಧರಿಸಲಾಗದ್ದು: ಯಾವ ಅಲ್ಗಾರಿದಮ್ ಎಲ್ಲ ಸಂದರ್ಭ ಬಿಡಿಸದು.",
  "a7":"ಇಲ್ಲ: ನಿಲುಗಡೆ ಸಮಸ್ಯೆ ನಿರ್ಧರಿಸಲಾಗದ್ದು"
 }
},
kw:{
  en:{law:["algorithm","flowchart","flow chart","pseudocode","pseudo-code","euclid's algorithm","euclidean algorithm","euclid algorithm","division algorithm","binary search","linear search","bubble sort","selection sort","sorting algorithm","step count","decompos"],
    ex:{growth:["reasonable time", "unreasonable time", "exponential time", "polynomial time", "heuristic", "halting problem", "every route"],euclid:["euclid's algorithm","euclidean algorithm","euclid algorithm","division steps"],search:["binary search","linear search","roll number","register"],sort:["bubble sort","line up","by height","assembly","sorting"],sum:["loop or formula","loop vs formula","stack of oranges","1 + 2 +","1+2+"],flow:["making tea","make tea","cup of tea","chai","spoons of sugar"]},
    alg:["algorithm","flowchart","flow chart","algoritmo","diagrama de flujo","एल्गोरिदम","फ़्लोचार्ट","फ्लोचार्ट","प्रवाह चित्र","अल्गारिथ","అల్గారిథం","ఫ్లోచార్ట్","ప్రవాహ పటం","அல்காரிதம்","பாய்வுப்படம்","ಅಲ್ಗಾರಿದಮ್","ಫ್ಲೋಚಾರ್ಟ್","ಹರಿವು ನಕ್ಷೆ"],
    param:{a:["number"],b:["second"]}},
  es:{law:["algoritmo","diagrama de flujo","pseudocódigo","algoritmo de euclides","búsqueda binaria","búsqueda lineal","método burbuja","ordenamiento","descomponer el problema"],
    ex:{growth:["tiempo razonable", "tiempo exponencial", "heurística", "todas las rutas"],euclid:["algoritmo de euclides","pasos de división"],search:["búsqueda binaria","número de lista","registro"],sort:["método burbuja","por estatura","formarse","acto escolar"],sum:["bucle o fórmula","pila de naranjas","1 + 2 +"],flow:["preparar té","taza de té","cucharada de azúcar","cucharadas de azúcar"]},
    param:{a:["número a"],b:["número b"]}},
  hi:{law:["एल्गोरिदम","कलन विधि","कलनविधि","फ़्लोचार्ट","फ्लोचार्ट","प्रवाह चित्र","यूक्लिड विभाजन","यूक्लिड एल्गोरिदम","द्विभाजन खोज","बाइनरी सर्च","बबल छँटाई","छद्म कोड"],
    ex:{growth:["उचित समय", "घातांकी समय", "अनुमानी", "हर रास्ता"],euclid:["यूक्लिड विभाजन","यूक्लिड एल्गोरिदम"],search:["रोल नंबर","रजिस्टर","बाइनरी सर्च"],sort:["लंबाई के क्रम","प्रार्थना सभा","बबल छँटाई"],sum:["लूप या सूत्र","संतरे"],flow:["चाय बनाना","चाय","चीनी"]},
    param:{a:["संख्या a"],b:["संख्या b"]}},
  te:{law:["అల్గారిథం","అల్గోరిథం","ఫ్లోచార్ట్","ప్రవాహ పటం","యూక్లిడ్ భాగహార","ద్విభాగ శోధన","బబుల్ క్రమ","మారుకోడ్"],
    ex:{growth:["సహేతుక సమయం", "ఘాతాంక సమయం", "ప్రతి దారి"],euclid:["యూక్లిడ్ భాగహార","యూక్లిడ్ అల్గా"],search:["రోల్ నంబర్","రిజిస్టర్"],sort:["ఎత్తు ప్రకారం","ప్రార్థన","బబుల్ క్రమ"],sum:["లూప్ లేదా సూత్రం","నారింజ"],flow:["టీ తయారీ","టీ","చక్కెర"]},
    param:{a:["సంఖ్య a"],b:["సంఖ్య b"]}},
  ta:{law:["அல்காரிதம்","அல்காரித","பாய்வுப்படம்","பாய்வு படம்","யூக்ளிட் வகுத்தல்","இருமத் தேடல்","குமிழி வரிசை","போலிக் குறிமுறை"],
    ex:{growth:["ஏற்கத்தக்க நேரம்", "அடுக்கு நேரம்", "எல்லா வழிகளையும்"],euclid:["யூக்ளிட் வகுத்தல்","யூக்ளிட் அல்கா"],search:["பதிவு எண்","வருகைப் பதிவேடு"],sort:["உயரப்படி","வழிபாட்டுக் கூட்டம்","குமிழி வரிசை"],sum:["சுழற்சியா சூத்திரமா","ஆரஞ்சு"],flow:["தேநீர்","சர்க்கரை"]},
    param:{a:["எண் a"],b:["எண் b"]}},
  kn:{law:["ಅಲ್ಗಾರಿದಮ್","ಫ್ಲೋಚಾರ್ಟ್","ಹರಿವು ನಕ್ಷೆ","ಯೂಕ್ಲಿಡ್ ಭಾಗಾಕಾರ","ದ್ವಿಭಾಗ ಹುಡುಕಾಟ","ಬಬಲ್ ವಿಂಗಡಣೆ","ಹುಸಿಸಂಕೇತ"],
    ex:{growth:["ಸಮಂಜಸ ಸಮಯ", "ಘಾತೀಯ ಸಮಯ", "ಎಲ್ಲ ದಾರಿ"],euclid:["ಯೂಕ್ಲಿಡ್ ಭಾಗಾಕಾರ","ಯೂಕ್ಲಿಡ್ ಅಲ್ಗಾ"],search:["ಹಾಜರಿ ಸಂಖ್ಯೆ","ಹಾಜರಾತಿ ರಿಜಿಸ್ಟರ್"],sort:["ಎತ್ತರದ ಕ್ರಮ","ಪ್ರಾರ್ಥನೆ","ಬಬಲ್ ವಿಂಗಡಣೆ"],sum:["ಲೂಪ್ ಅಥವಾ ಸೂತ್ರ","ಕಿತ್ತಳೆ"],flow:["ಚಹಾ","ಸಕ್ಕರೆ"]},
    param:{a:["ಸಂಖ್ಯೆ a"],b:["ಸಂಖ್ಯೆ b"]}}
}
});
})(window.TB);
