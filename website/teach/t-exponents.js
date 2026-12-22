// Exponents & Scientific Notation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='exponents', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'}, SUPR={}; Object.entries(SUP).forEach(([k,v])=>{ SUPR[v]=k; });
const sup=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
// scientific notation: m × 10ᵉ with 1 ≤ m < 10 (3 significant figures)
const sciP=v=>{ if(!(v>0)||!isFinite(v)) return {m:NaN,e:0}; let e=Math.floor(Math.log10(v)), m=+(v/Math.pow(10,e)).toPrecision(3); if(m>=10){ m=+(m/10).toPrecision(3); e++; } return {m,e}; };
const sci=v=>{ const s=sciP(v); return isFinite(s.m)?fmt(s.m)+' × 10'+sup(s.e):'—'; };
// standard (ordinary) form, without float noise; very big numbers stay in scientific notation
const std=v=>{ if(!isFinite(v)) return '—'; if(v>=1e15) return sci(v); if(v>=1) return fmt(v,v>=100?0:2);
  const k=Math.min(20,-Math.floor(Math.log10(v))+2); let s=(+v.toPrecision(3)).toFixed(k); if(s.includes('.')) s=s.replace(/0+$/,'').replace(/\.$/,''); return s; };
const U=s=>s?' '+s:'';
// the exponent n/k as text: 2⁷ when k = 1, 2^(7/12) when k > 1 (rational exponents)
const KK=p=>{ const k=+p.k; return k>1?k:1; };
const PW=(B,n,k)=>k>1?B+'^('+n+'/'+k+')':B+sup(n);
const KEYS=[1,0,1,0,1,1,0,1,0,1,0,1];   // piano: white (1) or black (0) key, from C
const REF=[[1e-10,'⚛️'],[1e-6,'🦠'],[3e-3,'🐜'],[1.7,'🧍'],[8.8e3,'🏔️'],[1.27e7,'🌍'],[1.5e11,'☀️']];
TB.topic({
id:ID, subj:'math', ord:15, short:"a × 10ⁿ",
hint:[],
route:[{re:'\\d\\s*\\^\\s*-?\\d|[×x*]\\s*10\\s*\\^|\\d\\s*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]|\\d(\\.\\d+)?e-?\\d|\\d\\s*(nm|nanomet|µm|micromet)\\b',s:3},{kw:'expw',s:6}],   // powers (2^10, 10⁻⁷, 1.5e11), nanometres, "bytes", "scientific notation" belong here
formula:'a × bⁿ  ·  bᵐ × bⁿ = bᵐ⁺ⁿ  ·  b⁻ⁿ = 1 ÷ bⁿ',
params:{ a:{l:'p.a',u:'',min:0.1,max:1000,step:0.1}, b:{l:'p.b',choice:['10','2']}, n:{l:'p.n',u:'',min:-15,max:40,step:1}, k:{l:'p.k',choice:['1','2','3','12']} },
examples:[
  {id:'bacteria',set:{a:1,b:'2',n:10,k:'1'},col:'#7cb342'},
  {id:'sun',set:{a:1.5,b:'10',n:11,k:'1'},col:'#ffb300',len:true},
  {id:'virus',set:{a:1,b:'10',n:-7,k:'1'},col:'#8e24aa',len:true},
  {id:'storage',set:{a:64,b:'2',n:30,k:'1'},col:'#1e88e5'},
  {id:'piano',set:{a:220,b:'2',n:7,k:'12'},col:'#5e35b1'},
  {id:'camera',set:{a:1,b:'2',n:5,k:'2'},col:'#00897b'}
],
calc(p){ const B=p.b==='2'||p.b===2?'2':'10', b=+B, k=KK(p), bn=Math.pow(b,p.n/k), v=p.a*bn; return {B,b,k,bn,v,L:Math.log10(v),pw:PW(B,p.n,k),r1:Math.pow(b,1/k)}; },   // B: the base as text (10 when unset)
vals(p,r,ex){ const u=exT(this,ex,'u');
  const o=[[tx('v.pow'),`${fmt(p.a)} × ${r.pw}`],[r.pw,std(r.bn)],[tx('v.std'),std(r.v)+U(u)],[tx('v.sci'),sci(r.v)+U(u)],[tx('v.dig'),r.v>=1?fmt(Math.floor(r.L)+1):'—']]; if(r.k>1) o.splice(2,0,[`(${r.k===2?'√':r.k===3?'∛':'¹²√'}${r.B})${sup(p.n)}`,std(r.bn)]); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=fmt, u=exT(this,ex,'u'), uu=U(u), B=r.B, n=p.n, k=r.k, out=[], an=Math.abs(n), S=(key,o)=>tx('sw.'+key,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={a:f(p.a),n,pw:r.pw,B,k,an,sn:sup(n),uu,r1:f(r.r1,4)};
  const own=({bacteria:'2/1',sun:'10/1',virus:'10/1',storage:'2/1',piano:'2/12',camera:'2/2'}[ex.id])===B+'/'+k;
  out.push(own?S('st.'+ex.id,o):S(k>1?'genK':'gen',o));
  out.push(k>1?S(k===2?'powK2':k===3?'powK3':'powKn',o)
    :n<0?S('powNeg',o)
    :S(n===0?'pow0':an===1?'pow1':'powN',o));
  if(k>1) out.push(S('stepK'+(an===1?'1':'N')+(n<0?'d':''),Object.assign({bn:std(r.bn),v:std(r.v)},o)));
  else { const sh=+std(r.bn).replace(/,/g,''), sv=+std(r.v).replace(/,/g,''), e=isFinite(sh)&&isFinite(sv)&&Math.abs(p.a*sh-sv)<=1e-9*Math.abs(sv)?'=':'≈';
    const e0=isFinite(sh)&&Math.abs(r.bn-sh)<=1e-12*r.bn?'=':'≈';
    out.push(S(r.bn>=1e15?'resBig':'res',Object.assign({e0,e,bn:std(r.bn),v:std(r.v)},o))+(own&&(ex.id==='bacteria'||ex.id==='storage')&&r.v<1?' '+S(ex.id==='storage'?'lessByte':'lessGerm'):'')+(own&&ex.id==='bacteria'&&Math.abs(p.a-Math.round(p.a))>1e-9?' '+S('wholeGerm'):'')); }
  out.push(S(r.v>=1e5||r.v<1e-3?'sciBig':'sci',{s:sci(r.v),uu}));
  out.push(!own?S('tryGen',o):S('try.'+ex.id));
  return out; },
talk(p,r,ex){ const u=exT(this,ex,'u'), B=r.B;
  const t1=tx('t1',{a:fmt(p.a),pw:r.pw,std:std(r.v)+U(u),sci:sci(r.v)+U(u)});
  const t2=tx('t2',{p:r.pw,q:PW(B,p.n+2*r.k,r.k),b:B});
  let t3; if(ex.id==='sun') t3=tx('t3.sun',{s:std(r.v/3e8)}); else if(ex.id==='virus') t3=tx('t3.virus',{nm:std(r.v/1e-9),k:std(1e-3/r.v)});
  else if(ex.id==='storage') t3=tx('t3.storage',{gb:std(r.v/Math.pow(2,30)),mb:std(r.v/Math.pow(2,20))});
  else if(ex.id==='piano') t3=tx('t3.piano',{f:fmt(2*p.a),r:fmt(r.r1,4)});
  else if(ex.id==='camera') t3=tx('t3.camera',{f:fmt(r.v,2),f2:fmt(r.v*Math.SQRT2,2)});
  else t3=tx('t3.bacteria',{v2:std(2*r.v),v10:std(1024*r.v)});
  const t5=tx('t5',{pw:r.pw,v:std(r.bn)});
  return [t1,t2,t3,tx('t4.'+ex.id),t5,tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const id=ex.id, u=exT(this,ex,'u'), ph=t>=999?1:clamp(((t%8)/8)/0.7,0,1), L=isFinite(r.L)?r.L:0;
  readout(c,[exName(this,ex),`${fmt(p.a)} × ${r.pw} = ${std(r.v)}${U(u)}`,`= ${sci(r.v)}${U(u)}`],20,16);
  // powers-of-ten number line (log scale); a dot hops ×b, n times, from a to the value
  const D0=Math.min(-10,Math.floor(L)-2), D1=Math.max(14,Math.ceil(L)+2), x0=50, x1=910, by=205, X=d=>x0+(d-D0)/(D1-D0)*(x1-x0), step=Math.ceil((D1-D0)/12);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x0,by); c.lineTo(x1,by); c.stroke();
  c.font='700 12px '+CF; c.textAlign='center'; c.fillStyle=THEME.muted;
  for(let d=D0;d<=D1;d++){ const px=X(d); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(px,by-(d%step?4:8)); c.lineTo(px,by+(d%step?4:8)); c.stroke(); if(d%step===0) c.fillText('10'+sup(d),px,by+26); }
  if(ex.len){ c.font='20px '+CF; REF.forEach(([v,ic])=>{ c.fillText(ic,X(Math.log10(v)),by-22); }); }
  else if(id==='storage'){ ['KB','MB','GB','TB'].forEach((k,i)=>{ label(c,k,X(Math.log10(Math.pow(2,10*(i+1)))),by-24,THEME.muted,12); }); }
  const la=Math.log10(p.a), hops=Math.abs(p.n), k=t>=999?hops:Math.min(hops,Math.floor(ph*(hops+1))), lc=la+Math.sign(p.n)*k*Math.log10(r.b)/r.k;
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(la),by,6,0,7); c.fill();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(lc),by-(k<hops?10*Math.abs(Math.sin(t*8)):0),9,0,7); c.fill();
  label(c,(p.n<0?'÷ ':'× ')+(r.k>1?r.B+'^(1/'+r.k+')':r.B)+' : '+k+' / '+hops,clamp(X(lc),70,890),by+50,THEME.force,14);
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(X(L),by-12); c.lineTo(X(L)-9,by-30); c.lineTo(X(L)+9,by-30); c.closePath(); c.fill();
  label(c,sci(r.v)+U(u),clamp(X(L),90,870),by-48,THEME.gold,16);
  // the real thing, bottom half
  const top=285, bot=530;
  if(id==='bacteria'){ const n=Math.max(0,Math.round(p.n)), g=t>=999?n:Math.min(n,Math.floor(ph*(n+1))), cnt=Math.min(Math.round(p.a*Math.pow(2,g)),600);
    c.fillStyle='rgba(255,255,255,0.12)'; c.beginPath(); c.arc(190,410,110,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    c.fillStyle=ex.col; for(let i=0;i<cnt;i++){ const a=i*2.39996, rad=100*Math.sqrt((i+0.5)/Math.max(cnt,1)); c.beginPath(); c.arc(190+rad*Math.cos(a),410+rad*Math.sin(a),cnt>200?2.5:cnt>40?4:7,0,7); c.fill(); }
    label(c,tx('c.gen',{g}),560,330,THEME.ink,17); label(c,`${fmt(p.a)} × 2${sup(g)} = ${std(p.a*Math.pow(2,g))}`,560,375,THEME.good,18);
    const nb=Math.min(n,40), bw=Math.min(24,560/Math.max(nb,1)-2); for(let i=0;i<nb;i++){ c.fillStyle=i<g?ex.col:THEME.grid; c.fillRect(340+i*(bw+2),430,bw,26); }
    label(c,tx('c.dbl',{n}),560,490,THEME.muted,15); }
  else if(id==='storage'){ const lv=Math.log2(Math.max(r.v,1))/10, names=['B','KB','MB','GB','TB','PB'];
    c.fillStyle='#263238'; rr(c,60,300,110,210,16); c.fill(); c.fillStyle='#90caf9'; rr(c,70,315,90,180,8); c.fill(); c.fillStyle=ex.col; c.fillRect(74,495-172*clamp(ph*lv/5,0,1),82,172*clamp(ph*lv/5,0,1));
    names.forEach((nm,i)=>{ const bx=230+i*120, on=Math.floor(lv+1e-9)===i; c.fillStyle=on?ex.col:THEME.panel; rr(c,bx,360,84,56,10); c.fill(); label(c,nm,bx+42,388,on?THEME.gold:THEME.ink,16);
      if(i) label(c,'× 2¹⁰',bx-18,345,THEME.muted,12); });
    label(c,tx('c.kb'),550,460,THEME.ink,16); label(c,`${fmt(p.a)} × 2${sup(p.n)} = ${std(r.v)}${U(u)}`,550,500,THEME.good,16); }
  else if(id==='piano'){ // keyboard: each key up multiplies the frequency by 2^(1/12)
    const nk=29, kw=Math.min(30,880/17), x0=480-kw*8.5, y0=330, n=Math.round(p.n), kk=t>=999?Math.abs(n):Math.min(Math.abs(n),Math.floor(ph*(Math.abs(n)+1))), on=12+Math.sign(n)*kk;
    let wx=x0; const pos=[]; for(let i=0;i<nk;i++){ const wht=KEYS[i%12]; if(wht){ pos[i]=wx+kw/2; wx+=kw; } else pos[i]=wx; }
    for(let i=0;i<nk;i++) if(KEYS[i%12]){ c.fillStyle=i===12?'#bbdefb':i===on?'#d1c4e9':'#fafafa'; c.fillRect(pos[i]-kw/2+1,y0,kw-2,150); c.strokeStyle='#455a64'; c.lineWidth=1.5; c.strokeRect(pos[i]-kw/2+1,y0,kw-2,150); }
    for(let i=0;i<nk;i++) if(!KEYS[i%12]){ c.fillStyle=i===on?ex.col:'#263238'; c.fillRect(pos[i]-kw*0.3,y0,kw*0.6,92); }
    const oc=clamp(on,0,nk-1), fx=clamp(pos[oc],40,920); c.fillStyle=ex.col; c.beginPath(); c.arc(fx,y0+(KEYS[oc%12]?130:76),7,0,7); c.fill();
    label(c,fmt(p.a)+' Hz',pos[12],y0+168,THEME.vel,15); label(c,fmt(p.a*Math.pow(2,Math.sign(n)*kk/12),1)+' Hz',fx,y0-16,THEME.gold,16);
    label(c,tx('c.semi',{k:kk}),480,y0+192,THEME.muted,14); }
  else if(id==='camera'){ // aperture: f-number N = 2^(n/2), opening diameter ∝ 1 ÷ N, light ∝ 1 ÷ N²
    const N=Math.max(r.v,0.1), cx=230, cy=410, R0=100, rad=clamp(R0/N*(t>=999?1:1+0.15*Math.sin(t*2)),3,R0);
    c.fillStyle='#37474f'; c.beginPath(); c.arc(cx,cy,R0+18,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.arc(cx,cy,rad,0,7); c.fill();
    c.strokeStyle='#90a4ae'; c.lineWidth=2; for(let i=0;i<6;i++){ const a=i*Math.PI/3+(t>=999?0:t*0.2); c.beginPath(); c.moveTo(cx+rad*Math.cos(a),cy+rad*Math.sin(a)); c.lineTo(cx+(R0+12)*Math.cos(a+0.6),cy+(R0+12)*Math.sin(a+0.6)); c.stroke(); }
    label(c,'f/'+fmt(N,2),cx,cy-R0-36,THEME.gold,18);
    [1,1.4,2,2.8,4,5.6,8,11].forEach((f,i)=>{ const bx=430+i*60, hit=Math.abs(Math.log2(f)-Math.log2(N))<0.12; c.fillStyle=hit?ex.col:THEME.panel; rr(c,bx,350,52,40,8); c.fill(); label(c,'f/'+f,bx+26,370,hit?THEME.gold:THEME.ink,13); });
    label(c,tx('c.stop'),670,440,THEME.ink,15); label(c,tx('c.light2',{l:fmt(1/(N*N),3)}),670,490,THEME.muted,15); }
  else if(id==='sun'){ c.fillStyle='#fdd835'; c.beginPath(); c.arc(860,410,70,0,7); c.fill(); c.fillStyle='#1e88e5'; c.beginPath(); c.arc(110,410,18,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(104,404,7,0,7); c.fill();
    const lx=790-(790-130)*(t>=999?1:(t%4)/4); c.strokeStyle='#ffee58'; c.lineWidth=4; c.beginPath(); c.moveTo(lx+30,410); c.lineTo(lx,410); c.stroke();
    label(c,tx('c.light',{s:std(r.v/3e8)}),480,350,THEME.gold,16); label(c,std(r.v)+U(u),480,470,THEME.ink,16); }
  else { // zoom: squares that shrink ten times each step, from 1 m down to the value
    const q=t>=999?L:L*ph, cx=330, cy=410; for(let i=0;i<4;i++){ const s=180*Math.pow(10,(q%1+1)-i)/10; if(s<4) break; c.strokeStyle=i?THEME.muted:THEME.ink; c.lineWidth=2; c.strokeRect(cx-s/2,cy-s/2,s,s); }
    c.font=(20+40*ph)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🦠',cx,cy); c.textBaseline='alphabetic';
    label(c,tx('c.zoom',{e:'10'+sup(Math.round(q))}),650,350,THEME.ink,16); label(c,std(r.v/1e-9)+' nm',650,410,THEME.gold,18); label(c,tx('c.mm',{k:std(1e-3/r.v)}),650,470,THEME.muted,15); }
},
problems(p,r,ex){ const u=exT(this,ex,'u'), B=r.B;
  const cur={from:true,q:tx('q1',{a:fmt(p.a),pw:r.pw}),steps:[r.k>1?`${r.pw} = (${B}^(1/${r.k}))${sup(p.n)} = ${fmt(r.r1,4)}${sup(p.n)} = ${std(r.bn)}`:`${B}${sup(p.n)} = ${std(r.bn)}`,`${fmt(p.a)} × ${std(r.bn)} = ${std(r.v)}`,tx('s1c',{sci:sci(r.v)})],ans:sci(r.v)+U(u)};
  const x=pick([2,3,5,10]), a=rint(2,6), b=rint(2,6), c=rint(1,4), e=a+b-c, xv=Math.pow(x,e);
  const q2={q:tx('q2',{e:`${x}${sup(a)} × ${x}${sup(b)} ÷ ${x}${sup(c)}`}),steps:[tx('s2a'),`${x}${sup(a)} × ${x}${sup(b)} ÷ ${x}${sup(c)} = ${x}${sup(a)}⁺${sup(b)}⁻${sup(c)} = ${x}${sup(e)}`,`${x}${sup(e)} = ${std(xv)}`],ans:`${x}${sup(e)} = ${std(xv)}`};
  const m=pick([1.2,2.5,3.84,4.5,6.5,7.2]), k=pick([-8,-6,-5,-4,-3,3,4,5,6,8,9]), N=+(m*Math.pow(10,k)).toPrecision(3);
  const q3={q:tx('q3',{N:std(N)}),steps:[tx(k>0?'s3l':'s3r',{k:Math.abs(k)}),`${std(N)} = ${fmt(m)} × 10${sup(k)}`],ans:`${fmt(m)} × 10${sup(k)}`};
  const mn=pick([20,30]), h=pick([2,3,4]), n4=h*60/mn, s=pick([1,2,5,10]), cnt=s*Math.pow(2,n4);
  const q4={q:tx('q4',{m:mn,s,h}),steps:[tx('s4a',{h,min:h*60,m:mn,n:n4}),`${s} × 2${sup(n4)} = ${s} × ${std(Math.pow(2,n4))} = ${std(cnt)}`],ans:tx('a4',{c:std(cnt)})};
  // operations with numbers in scientific notation
  const m5=pick([2,3,4,1.5,2.5]), e5=rint(3,8), m6=pick([2,4,5,6]), e6=rint(-4,6), P5=m5*m6, e7=e5+e6, adj=P5>=10;
  const q5={q:tx('q5',{x:`${fmt(m5)} × 10${sup(e5)}`,y:`${fmt(m6)} × 10${sup(e6)}`}),steps:[tx('s5a'),`(${fmt(m5)} × ${fmt(m6)}) × 10^(${e5} + ${e6<0?'('+e6+')':e6}) = ${fmt(P5)} × 10${sup(e7)}`].concat(adj?[`${fmt(P5)} × 10${sup(e7)} = ${fmt(P5/10)} × 10${sup(e7+1)}`]:[]),ans:adj?`${fmt(P5/10)} × 10${sup(e7+1)}`:`${fmt(P5)} × 10${sup(e7)}`};
  const m8=pick([2,3,4]), d8=pick([2,3]), e8=rint(8,12), e9=rint(2,5);
  const q6={q:tx('q6',{x:`${fmt(m8*d8)} × 10${sup(e8)}`,y:`${d8} × 10${sup(e9)}`}),steps:[tx('s6a'),`(${fmt(m8*d8)} ÷ ${d8}) × 10^(${e8} − ${e9}) = ${fmt(m8)} × 10${sup(e8-e9)}`],ans:`${fmt(m8)} × 10${sup(e8-e9)}`};
  // rational exponents: x^(m/k) = (k-th root of x)^m
  const [x7,k7]=pick([[8,3],[27,3],[16,4],[4,2],[9,2],[64,3],[32,5],[25,2]]), m7=pick([2,3]), rt=Math.round(Math.pow(x7,1/k7)), v7=Math.pow(rt,m7);
  const q7={q:tx('q7',{e:`${x7}^(${m7}/${k7})`}),steps:[tx('s7a',{k:k7}),`${x7}^(1/${k7}) = ${rt}  (${rt}${sup(k7)} = ${x7})`,`${x7}^(${m7}/${k7}) = ${rt}${sup(m7)} = ${v7}`],ans:`${v7}`};
  return [cur,q2,q3,q4,q5,q6,q7]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, law=this;
  let s=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(ch=>SUPR[ch]).join(''));
  nums.forEach(n=>{ n.kind='used'; });
  const set=(a,b,n,txt)=>{ x.p.b=b; x.p.n=clamp(Math.round(n),-15,40); setP('a',a,txt||`${fmt(a)} × ${b}${sup(x.p.n)}`); };
  const setV=(V,txt)=>{ if(!(V>0)) return; const P=sciP(V); set(P.m,'10',P.e,txt); };
  let m=s.match(/(\d+(?:\.\d+)?)\s*(?:×|x|\*)\s*(10|2)\s*(?:\^|\*\*)\s*\(?(-?\d+)\)?/);
  if(m) return set(+m[1],m[2],+m[3]);
  // rational exponent: 2^(7/12), 5 × 10^(3/2)
  if((m=s.match(/(?:(\d+(?:\.\d+)?)\s*(?:×|x|\*)\s*)?(10|2)\s*(?:\^|\*\*)\s*\(\s*(-?\d+)\s*\/\s*(\d+)\s*\)/))&&['1','2','3','12'].includes(m[4])){ x.p.k=m[4]; return set(m[1]?+m[1]:1,m[2],+m[3],`${m[1]?m[1]+' × ':''}${m[2]}^(${m[3]}/${m[4]})`); }
  x.p.k='1';
  if((m=s.match(/(?:^|[^\d.])(10|2)\s*(?:\^|\*\*)\s*\(?(-?\d+)\)?/))) return set(1,m[1],+m[2]);
  if((m=s.match(/(\d+(?:\.\d+)?)e(-?\d+)\b/))) return setV(+m[1]*Math.pow(10,+m[2]));
  const after=(n,len)=>s.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').slice(0,len||40);
  const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
  // phone storage: 64 GB = 64 × 2³⁰ bytes
  if((m=s.match(/(\d+(?:\.\d+)?)\s*(kb|mb|gb|tb)\b/))) return set(+m[1],'2',{kb:10,mb:20,gb:30,tb:40}[m[2]],`${m[1]} ${m[2].toUpperCase()} = ${m[1]} × 2${sup({kb:10,mb:20,gb:30,tb:40}[m[2]])}`);
  if(ex.id==='piano'){ x.p.k='12'; let f=null,st=null; nums.forEach(n=>{ const a=after(n,14); if(x.has(' '+a,K.hz)&&f==null) f=n.v; else if(st==null) st=n.v; });
    set(f!=null?f:220,'2',st!=null?st:7,tx('und.semi',{n:fmt(st!=null?st:7)})); return; }
  if(ex.id==='camera'){ x.p.k='2'; const st=nums.length?nums[0].v:5; set(1,'2',st,tx('und.stop',{n:fmt(st)})); return; }
  if(ex.id==='bacteria'){ let mi=null,h=null,d=null,st=null; nums.forEach(n=>{ const a=after(n,20); if(starts(a,K.mins)&&mi==null) mi=n.v; else if(starts(a,K.hrs)&&h==null) h=n.v; else if(x.has(a,K.dbl)&&d==null) d=n.v; else if(st==null) st=n.v; });
    const nn=d!=null?d:(mi&&h!=null?h*60/mi:null); if(nn!=null) set(st!=null?st:1,'2',nn,tx('und.dbl',{n:fmt(nn)})); return; }
  // a length: number, multiplier word (million, crore …), unit (km, nm …)
  const n0=nums[0]; if(!n0) return; const a=after(n0,40).split(/\d/)[0];
  let V=n0.v; if(x.has(a,K.bil)) V*=1e9; else { Object.entries({mil:1e6,crore:1e7,lakh:1e5,thou:1e3}).forEach(([g,f])=>{ if(x.has(a,K[g])) V*=f; }); }
  if(n0.u==='km'||x.has(a,K.km)) V*=1e3; else if(x.has(a,K.nm)) V*=1e-9; else if(x.has(a,K.um)) V*=1e-6; else if(x.has(a,K.mm)) V*=1e-3;
  if(V!==n0.v||ex.len) setV(V,tx('und.len',{v:sci(V)})); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","what is 2^10?","bacteria",{"a":1,"b":"2","n":10}],
  ["en","rational exponent: what is 10^(3/2)?","bacteria",{"a":1,"b":"10","n":3,"k":"2"}],
  ["en","bacteria double every 20 minutes: how many after 3 hours, starting from 1?","bacteria",{"a":1,"b":"2","n":9}],
  ["en","the distance to the Sun is 150 million km, write it in scientific notation","sun",{"a":1.5,"b":"10","n":11}],
  ["en","a virus is 100 nm across: write its size in metres as a power of ten","virus",{"a":1,"b":"10","n":-7}],
  ["en","how many bytes are in a 64 GB phone?","storage",{"a":64,"b":"2","n":30}],
  ["es","distancia al Sol: 150 millones de km en notación científica","sun",{"a":1.5,"b":"10","n":11}],
  ["es","¿cuántos bytes tiene un teléfono de 128 GB?","storage",{"a":128,"b":"2","n":30}],
  ["hi","बैक्टीरिया हर 20 मिनट में दो में बँटते हैं, 1 से शुरू करके 3 घंटे बाद कितने?","bacteria",{"a":1,"b":"2","n":9}],
  ["hi","64 GB फ़ोन में कितने बाइट?","storage",{"a":64,"b":"2","n":30}],
  ["te","బ్యాక్టీరియా ప్రతి 30 నిమిషాలకు రెండుగా విభజన చెందుతుంది, 1 నుండి 4 గంటల తర్వాత ఎన్ని?","bacteria",{"a":1,"b":"2","n":8}],
  ["te","సూర్యునికి దూరం 15 కోట్ల కి.మీ., ఘాతాంక రూపంలో రాయండి","sun",{"a":1.5,"b":"10","n":11}],
  ["ta","ஒரு வைரஸின் அளவு 100 நானோமீட்டர்","virus",{"a":1,"b":"10","n":-7}],
  ["ta","64 GB கைப்பேசியில் எத்தனை பைட்டுகள்?","storage",{"a":64,"b":"2","n":30}],
  ["kn","ಸೂರ್ಯನಿಗೆ ದೂರ 15 ಕೋಟಿ ಕಿ.ಮೀ","sun",{"a":1.5,"b":"10","n":11}],
  ["en","piano: frequency 7 semitones above 220 Hz","piano",{"a":220,"b":"2","n":7,"k":"12"}],
  ["en","camera lens: f-number after 5 f-stops from f/1","camera",{"a":1,"b":"2","n":5,"k":"2"}],
  ["es","piano: frecuencia 4 semitonos por encima de 440 Hz","piano",{"a":440,"b":"2","n":4,"k":"12"}],
  ["es","cámara: número f tras 4 pasos de diafragma","camera",{"a":1,"b":"2","n":4,"k":"2"}],
  ["hi","पियानो: 220 Hz से 7 कुंजियाँ ऊपर की आवृत्ति","piano",{"a":220,"b":"2","n":7,"k":"12"}],
  ["hi","कैमरा: 6 स्टॉप के बाद f-संख्या","camera",{"a":1,"b":"2","n":6,"k":"2"}],
  ["te","పియానో: 220 Hz నుండి 7 కీలు పైకి పౌనఃపున్యం","piano",{"a":220,"b":"2","n":7,"k":"12"}],
  ["te","కెమెరా: 5 స్టాప్‌ల తర్వాత f-సంఖ్య","camera",{"a":1,"b":"2","n":5,"k":"2"}],
  ["ta","பியானோ: 440 Hz இலிருந்து 3 விசைகள் மேலே அதிர்வெண்","piano",{"a":440,"b":"2","n":3,"k":"12"}],
  ["ta","கேமரா: 5 நிறுத்தங்களுக்குப் பின் f-எண்","camera",{"a":1,"b":"2","n":5,"k":"2"}],
  ["kn","ಪಿಯಾನೋ: 220 Hz ನಿಂದ 7 ಕೀಲಿಗಳು ಮೇಲೆ ಆವೃತ್ತಿ","piano",{"a":220,"b":"2","n":7,"k":"12"}],
  ["kn","ಕ್ಯಾಮೆರಾ: 5 ಸ್ಟಾಪ್ ನಂತರ f-ಸಂಖ್ಯೆ","camera",{"a":1,"b":"2","n":5,"k":"2"}],
  ["kn","ಒಂದು ವೈರಸ್‌ನ ಗಾತ್ರ 100 ನ್ಯಾನೋಮೀಟರ್","virus",{"a":1,"b":"10","n":-7}]
],
// every string, by language; keys are written without the "exponents." prefix
i18n:{
 en:{
  "p.k":"root k (power n/k)",
  "ex.piano":"🎹 Piano keys: 2^(1/12)",
  "ex.camera":"📷 Camera f-stops: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"Twelve keys up doubles the frequency ({f} Hz), so one key multiplies it by 2^(1/12) ≈ {r}.",
  "t3.camera":"Each full stop multiplies the f-number by 2^(1/2) ≈ 1.414: f/{f} → f/{f2}, and lets in half as much light.",
  "t4.piano":"Ask: why 12 equal steps in an octave? Every key-to-key ratio is the same, so a tune sounds right starting from any key.",
  "t4.camera":"Ask: why do the numbers on a lens go 1.4, 2, 2.8, 4, 5.6? (every second number doubles)",
  "t5":"Rational exponents: x^(1/k) is the k-th root of x, because (x^(1/k))^k = x^(k/k) = x. So 8^(1/3) = ∛8 = 2 and 8^(2/3) = 2² = 4. On the board: {pw} = {v}.",
  "t6":"Scientific notation sums: to multiply, multiply the front numbers and add the powers: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹. To divide, divide the front numbers and subtract the powers. Then shift so the front number is from 1 to 10.",
  "c.semi":"{k} keys up, × 2^(1/12) each",
  "c.stop":"each stop: × 2^(1/2) ≈ 1.414",
  "c.light2":"light: {l} of f/1",
  "q5":"Multiply ({x}) × ({y}). Give the answer in scientific notation.",
  "s5a":"Multiply the front numbers; add the powers of 10.",
  "q6":"Divide ({x}) ÷ ({y}). Give the answer in scientific notation.",
  "s6a":"Divide the front numbers; subtract the powers of 10.",
  "q7":"Evaluate {e} without a calculator.",
  "s7a":"The power 1/{k} means the root of index {k}: the number which, raised to the power {k}, gives the base. Then raise it to the top number.",
  "und.semi":"{n} keys up → × 2^({n}/12)",
  "und.stop":"{n} stops → f/2^({n}/2)",
  "name":"Exponents & Scientific Notation",
  "fsub":"bⁿ = b multiplied by itself n times; scientific notation writes any number as m × 10ⁿ with 1 ≤ m < 10",
  "idea":"Powers turn huge and tiny numbers into short ones: count the steps of ×10 (or ×2) instead of writing all the zeros.",
  "p.a":"number in front a","p.b":"base b","p.n":"power (exponent) n",
  "ex.bacteria":"🦠 Bacteria doubling","ex.sun":"☀️ Distance to the Sun","ex.virus":"🔬 Size of a virus","ex.storage":"📱 Phone storage in bytes",
  "bacteria.u":"bacteria","sun.u":"m","virus.u":"m","storage.u":"bytes",
  "v.pow":"in powers","v.std":"standard form","v.sci":"scientific notation","v.dig":"digits before the point",
  "t1":"{a} × {pw} = {std}. In scientific notation: {sci}.",
  "t2":"Laws of exponents: {p} × {b}² = {q} (add the powers when multiplying); {p} ÷ {p} = {b}⁰ = 1; a negative power means dividing: {b}⁻¹ = 1 ÷ {b}.",
  "t3.bacteria":"One more doubling gives {v2}; ten more doublings give about a thousand times as many ({v10}), because 2¹⁰ = 1024.",
  "t3.sun":"Light travels 3 × 10⁸ m every second, so it needs {s} s to cover this distance.",
  "t3.virus":"That is {nm} nm (1 nm = 10⁻⁹ m); about {k} of them side by side make 1 mm.",
  "t3.storage":"That is {gb} GB or {mb} MB, because 1 KB = 2¹⁰ = 1024 bytes, 1 MB = 2²⁰ bytes and 1 GB = 2³⁰ bytes.",
  "t4.bacteria":"Ask: why do doctors say to keep cooked food in the fridge? (doubling every 20 minutes grows very fast)",
  "t4.sun":"Astronomers write 1.5 × 10¹¹ m instead of 150,000,000,000 m: less chance of losing a zero.",
  "t4.virus":"Viruses are smaller than the wavelength of light, so we need electron microscopes to see them.",
  "t4.storage":"Ask: a photo is about 4 MB. How many photos fit in this phone? (divide the powers of 2)",
  "c.gen":"doublings so far: {g}","c.dbl":"{n} doublings","c.kb":"1 KB = 2¹⁰ = 1024 bytes","c.light":"light takes {s} s","c.zoom":"zoom: {e} m","c.mm":"{k} side by side = 1 mm",
  "q1":"On the board: write {a} × {pw} in standard form and in scientific notation.",
  "s1c":"Move the decimal point so one non-zero digit is in front of it: {sci}",
  "q2":"Simplify {e}.",
  "s2a":"When multiplying, add the powers; when dividing, subtract them.",
  "q3":"Write {N} in scientific notation.",
  "s3l":"Move the decimal point {k} places to the left: the power of 10 is +{k}.",
  "s3r":"Move the decimal point {k} places to the right: the power of 10 is −{k}.",
  "q4":"A bacterium splits into 2 every {m} minutes. Starting with {s} bacteria, how many are there after {h} hours?",
  "s4a":"{h} hours = {min} minutes = {n} doublings of {m} minutes",
  "a4":"{c} bacteria",
  "und.dbl":"{n} doublings (× 2 each time)","und.len":"length = {v} m",
  "sw.st.bacteria":"One germ (bacterium) splits into 2, then each of those splits again, and so on. We start with {a} and count {n} doublings.",
  "sw.st.sun":"The Sun is very far away: about {a} × {pw} m (metres) from Earth.",
  "sw.st.virus":"A virus is tiny: about {a} × {pw} m (metres) across.",
  "sw.st.storage":"A phone holds {a} × {pw} bytes (a byte stores one letter).",
  "sw.st.piano":"A piano key sounds at {a} Hz (hertz: shakes per second). We go {n} keys up; each key multiplies the sound by the same small amount.",
  "sw.st.camera":"A camera lens setting (f-number) starts at {a}. We turn it {n} stops (clicks); each stop multiplies by the same amount.",
  "sw.gen":"The board now works out {a} × {pw}.",
  "sw.genK":"The board now works out {a} × {pw} ({B} to the power {n}/{k}).",
  "sw.powK2":"A <b>power</b> means multiplying again and again. Here each step multiplies by the square root of {B} (a number that, multiplied by itself {k} times, gives {B}): about {r1}. {k} steps make ×{B}.",
  "sw.powK3":"A <b>power</b> means multiplying again and again. Here each step multiplies by the cube root of {B} (a number that, multiplied by itself {k} times, gives {B}): about {r1}. {k} steps make ×{B}.",
  "sw.powKn":"A <b>power</b> means multiplying again and again. Here each step multiplies by the {k}th root of {B} (a number that, multiplied by itself {k} times, gives {B}): about {r1}. {k} steps make ×{B}.",
  "sw.powNeg":"A <b>power</b> counts repeated multiplying. A negative power counts <b>dividing</b>: {B}{sn} ({B} to the power {n}) means divide by {B}, {an} times.",
  "sw.pow0":"A <b>power</b> counts repeated multiplying: {B}{sn} ({B} to the power {n}) means multiply by {B} zero times, which leaves 1.",
  "sw.pow1":"A <b>power</b> counts repeated multiplying: {B}{sn} ({B} to the power {n}) means {B} × {B} × … ({an} copy of {B}) multiplied together.",
  "sw.powN":"A <b>power</b> counts repeated multiplying: {B}{sn} ({B} to the power {n}) means {B} × {B} × … ({an} copies of {B}) multiplied together.",
  "sw.stepK1":"{an} step: {B}^({n}/{k}) ≈ {bn}. Then {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKN":"{an} steps: {B}^({n}/{k}) ≈ {bn}. Then {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepK1d":"{an} step down (dividing): {B}^({n}/{k}) ≈ {bn}. Then {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKNd":"{an} steps down (dividing): {B}^({n}/{k}) ≈ {bn}. Then {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.res":"{B}{sn} {e0} {bn}. So {a} × {bn} {e} <b>{v}{uu}</b>.",
  "sw.resBig":"{B}{sn} {e0} {bn}. Times {a} gives <b>{v}{uu}</b>.",
  "sw.lessByte":"(Less than 1 whole byte cannot really exist: the negative power only shows dividing.)",
  "sw.lessGerm":"(Less than 1 whole germ cannot really exist: the negative power only shows dividing.)",
  "sw.wholeGerm":"(Real germs come whole, so start with a whole number.)",
  "sw.sciBig":"That has too many zeros to read easily, so we write it in <b>scientific notation</b>: a number from 1 to 10, times a power of 10: <b>{s}{uu}</b>.",
  "sw.sci":"In <b>scientific notation</b> (a number from 1 to 10, times a power of 10) it is {s}{uu}.",
  "sw.tryGen":"Try it: raise the power by {k}. The answer grows {B} times.",
  "sw.try.bacteria":"Try it: add 10 to the power. The count grows about 1,000 times (2¹⁰ = 1,024).",
  "sw.try.sun":"Try it: lower the power by 1. The distance becomes 10 times smaller.",
  "sw.try.virus":"Try it: make the power more negative. The size shrinks 10 times per step.",
  "sw.try.storage":"Try it: add 10 to the power. The storage grows 1,024 times (from MB to GB).",
  "sw.try.piano":"Try it: set 12 keys up. The sound is exactly twice as high (an octave).",
  "sw.try.camera":"Try it: add 2 stops. The f-number doubles."
 },
 es:{
  "p.k":"raíz k (exponente n/k)",
  "ex.piano":"🎹 Teclas de piano: 2^(1/12)",
  "ex.camera":"📷 Diafragma de cámara: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"Doce teclas más arriba la frecuencia se duplica ({f} Hz); por eso una tecla la multiplica por 2^(1/12) ≈ {r}.",
  "t3.camera":"Cada paso de diafragma multiplica el número f por 2^(1/2) ≈ 1.414: f/{f} → f/{f2}, y deja entrar la mitad de luz.",
  "t4.piano":"Pregunta: ¿por qué 12 pasos iguales en una octava? La razón entre teclas vecinas es siempre la misma, así una melodía suena bien desde cualquier tecla.",
  "t4.camera":"Pregunta: ¿por qué los números de un objetivo van 1.4, 2, 2.8, 4, 5.6? (cada dos números se duplica)",
  "t5":"Exponentes racionales: x^(1/k) es la raíz k-ésima de x, porque (x^(1/k))^k = x^(k/k) = x. Así 8^(1/3) = ∛8 = 2 y 8^(2/3) = 2² = 4. En la pizarra: {pw} = {v}.",
  "t6":"Cuentas en notación científica: para multiplicar, se multiplican los números de delante y se suman los exponentes: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹. Para dividir, se dividen y se restan los exponentes. Luego se ajusta para que el número de delante quede entre 1 y 10.",
  "c.semi":"{k} teclas arriba, × 2^(1/12) cada una",
  "c.stop":"cada paso: × 2^(1/2) ≈ 1.414",
  "c.light2":"luz: {l} de f/1",
  "q5":"Multiplica ({x}) × ({y}). Da el resultado en notación científica.",
  "s5a":"Multiplica los números de delante; suma los exponentes de 10.",
  "q6":"Divide ({x}) ÷ ({y}). Da el resultado en notación científica.",
  "s6a":"Divide los números de delante; resta los exponentes de 10.",
  "q7":"Calcula {e} sin calculadora.",
  "s7a":"El exponente 1/{k} significa la raíz de índice {k}: el número que elevado a {k} da la base. Después se eleva al numerador.",
  "und.semi":"{n} teclas arriba → × 2^({n}/12)",
  "und.stop":"{n} pasos → f/2^({n}/2)",
  "name":"Potencias y notación científica",
  "fsub":"bⁿ = b multiplicado por sí mismo n veces; la notación científica escribe cualquier número como m × 10ⁿ con 1 ≤ m < 10",
  "idea":"Las potencias convierten números enormes y diminutos en números cortos: se cuentan los pasos de ×10 (o ×2) en vez de escribir todos los ceros.",
  "p.a":"número delante a","p.b":"base b","p.n":"exponente n",
  "ex.bacteria":"🦠 Bacterias que se duplican","ex.sun":"☀️ Distancia al Sol","ex.virus":"🔬 Tamaño de un virus","ex.storage":"📱 Memoria del celular en bytes",
  "bacteria.u":"bacterias","sun.u":"m","virus.u":"m","storage.u":"B",
  "v.pow":"en potencias","v.std":"forma decimal","v.sci":"notación científica","v.dig":"cifras antes de la coma",
  "t1":"{a} × {pw} = {std}. En notación científica: {sci}.",
  "t2":"Leyes de los exponentes: {p} × {b}² = {q} (al multiplicar se suman los exponentes); {p} ÷ {p} = {b}⁰ = 1; un exponente negativo significa dividir: {b}⁻¹ = 1 ÷ {b}.",
  "t3.bacteria":"Una duplicación más da {v2}; diez más dan unas mil veces más ({v10}), porque 2¹⁰ = 1024.",
  "t3.sun":"La luz recorre 3 × 10⁸ m cada segundo, así que tarda {s} s en cubrir esta distancia.",
  "t3.virus":"Eso son {nm} nm (1 nm = 10⁻⁹ m); unos {k} de ellos en fila miden 1 mm.",
  "t3.storage":"Eso son {gb} GB o {mb} MB, porque 1 KB = 2¹⁰ = 1024 bytes, 1 MB = 2²⁰ bytes y 1 GB = 2³⁰ bytes.",
  "t4.bacteria":"Pregunta: ¿por qué hay que guardar la comida cocinada en la nevera? (duplicarse cada 20 minutos crece muy rápido)",
  "t4.sun":"Los astrónomos escriben 1.5 × 10¹¹ m en vez de 150,000,000,000 m: así es más difícil perder un cero.",
  "t4.virus":"Los virus son más pequeños que la longitud de onda de la luz; para verlos hace falta un microscopio electrónico.",
  "t4.storage":"Pregunta: una foto ocupa unos 4 MB. ¿Cuántas fotos caben en este teléfono? (divide las potencias de 2)",
  "c.gen":"duplicaciones: {g}","c.dbl":"{n} duplicaciones","c.kb":"1 KB = 2¹⁰ = 1024 B","c.light":"la luz tarda {s} s","c.zoom":"ampliación: {e} m","c.mm":"{k} en fila = 1 mm",
  "q1":"En la pizarra: escribe {a} × {pw} en forma decimal y en notación científica.",
  "s1c":"Mueve la coma decimal hasta dejar una cifra distinta de cero delante: {sci}",
  "q2":"Simplifica {e}.",
  "s2a":"Al multiplicar se suman los exponentes; al dividir se restan.",
  "q3":"Escribe {N} en notación científica.",
  "s3l":"Mueve la coma {k} lugares a la izquierda: el exponente de 10 es +{k}.",
  "s3r":"Mueve la coma {k} lugares a la derecha: el exponente de 10 es −{k}.",
  "q4":"Una bacteria se divide en 2 cada {m} minutos. Si empiezas con {s} bacterias, ¿cuántas hay después de {h} horas?",
  "s4a":"{h} horas = {min} minutos = {n} duplicaciones de {m} minutos",
  "a4":"{c} bacterias",
  "und.dbl":"{n} duplicaciones (× 2 cada vez)","und.len":"longitud = {v} m",
  "sw.st.bacteria":"Un microbio (una bacteria) se divide en 2, luego cada uno de esos vuelve a dividirse, y así sigue. Empezamos con {a} y contamos {n} duplicaciones.",
  "sw.st.sun":"El Sol está muy lejos: a unos {a} × {pw} m (metros) de la Tierra.",
  "sw.st.virus":"Un virus es diminuto: mide unos {a} × {pw} m (metros) de ancho.",
  "sw.st.storage":"Un celular guarda {a} × {pw} bytes (un byte guarda una letra).",
  "sw.st.piano":"Una tecla de piano suena a {a} Hz (hercios: vibraciones por segundo). Subimos {n} teclas; cada tecla multiplica el sonido por la misma pequeña cantidad.",
  "sw.st.camera":"El ajuste del objetivo de una cámara (número f) empieza en {a}. Lo giramos {n} pasos (clics); cada paso multiplica por la misma cantidad.",
  "sw.gen":"La pizarra calcula ahora {a} × {pw}.",
  "sw.genK":"La pizarra calcula ahora {a} × {pw} ({B} elevado a {n}/{k}).",
  "sw.powK2":"Una <b>potencia</b> significa multiplicar una y otra vez. Aquí cada paso multiplica por la raíz cuadrada de {B} (un número que, multiplicado por sí mismo {k} veces, da {B}): unos {r1}. {k} pasos dan ×{B}.",
  "sw.powK3":"Una <b>potencia</b> significa multiplicar una y otra vez. Aquí cada paso multiplica por la raíz cúbica de {B} (un número que, multiplicado por sí mismo {k} veces, da {B}): unos {r1}. {k} pasos dan ×{B}.",
  "sw.powKn":"Una <b>potencia</b> significa multiplicar una y otra vez. Aquí cada paso multiplica por la raíz de índice {k} de {B} (un número que, multiplicado por sí mismo {k} veces, da {B}): unos {r1}. {k} pasos dan ×{B}.",
  "sw.powNeg":"Una <b>potencia</b> cuenta multiplicaciones repetidas. Una potencia negativa cuenta <b>divisiones</b>: {B}{sn} ({B} elevado a {n}) significa dividir entre {B}, {an} veces.",
  "sw.pow0":"Una <b>potencia</b> cuenta multiplicaciones repetidas: {B}{sn} ({B} elevado a {n}) significa multiplicar por {B} cero veces, lo que deja 1.",
  "sw.pow1":"Una <b>potencia</b> cuenta multiplicaciones repetidas: {B}{sn} ({B} elevado a {n}) significa {B} × {B} × … ({an} copia de {B}) multiplicadas.",
  "sw.powN":"Una <b>potencia</b> cuenta multiplicaciones repetidas: {B}{sn} ({B} elevado a {n}) significa {B} × {B} × … ({an} copias de {B}) multiplicadas.",
  "sw.stepK1":"{an} paso: {B}^({n}/{k}) ≈ {bn}. Luego {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKN":"{an} pasos: {B}^({n}/{k}) ≈ {bn}. Luego {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepK1d":"{an} paso hacia abajo (dividiendo): {B}^({n}/{k}) ≈ {bn}. Luego {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKNd":"{an} pasos hacia abajo (dividiendo): {B}^({n}/{k}) ≈ {bn}. Luego {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.res":"{B}{sn} {e0} {bn}. Así que {a} × {bn} {e} <b>{v}{uu}</b>.",
  "sw.resBig":"{B}{sn} {e0} {bn}. Por {a} da <b>{v}{uu}</b>.",
  "sw.lessByte":"(Menos de 1 byte entero no puede existir de verdad: la potencia negativa solo muestra la división.)",
  "sw.lessGerm":"(Menos de 1 microbio entero no puede existir de verdad: la potencia negativa solo muestra la división.)",
  "sw.wholeGerm":"(Los microbios de verdad vienen enteros, así que empieza con un número entero.)",
  "sw.sciBig":"Tiene demasiados ceros para leerlo con facilidad, así que lo escribimos en <b>notación científica</b>: un número del 1 al 10 por una potencia de 10: <b>{s}{uu}</b>.",
  "sw.sci":"En <b>notación científica</b> (un número del 1 al 10 por una potencia de 10) es {s}{uu}.",
  "sw.tryGen":"Pruébalo: sube la potencia en {k}. El resultado se hace {B} veces mayor.",
  "sw.try.bacteria":"Pruébalo: suma 10 a la potencia. La cantidad crece unas 1,000 veces (2¹⁰ = 1,024).",
  "sw.try.sun":"Pruébalo: baja la potencia en 1. La distancia se hace 10 veces menor.",
  "sw.try.virus":"Pruébalo: haz la potencia más negativa. El tamaño se reduce 10 veces en cada paso.",
  "sw.try.storage":"Pruébalo: suma 10 a la potencia. La memoria crece 1,024 veces (de MB a GB).",
  "sw.try.piano":"Pruébalo: sube 12 teclas. El sonido es exactamente el doble de agudo (una octava).",
  "sw.try.camera":"Pruébalo: suma 2 pasos. El número f se duplica."
 },
 hi:{
  "p.k":"मूल k (घात n/k)",
  "ex.piano":"🎹 पियानो की कुंजियाँ: 2^(1/12)",
  "ex.camera":"📷 कैमरे के f-स्टॉप: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"बारह कुंजियाँ ऊपर जाने पर आवृत्ति दोगुनी ({f} Hz) होती है, इसलिए एक कुंजी उसे 2^(1/12) ≈ {r} से गुणा करती है।",
  "t3.camera":"हर पूरा स्टॉप f-संख्या को 2^(1/2) ≈ 1.414 से गुणा करता है: f/{f} → f/{f2}, और आधी रोशनी अंदर आती है।",
  "t4.piano":"पूछिए: एक सप्तक में 12 बराबर कदम क्यों? पड़ोसी कुंजियों का अनुपात हमेशा एक-सा है, इसलिए धुन किसी भी कुंजी से शुरू करके सही लगती है।",
  "t4.camera":"पूछिए: लेंस पर संख्याएँ 1.4, 2, 2.8, 4, 5.6 क्यों चलती हैं? (हर दूसरी संख्या दोगुनी होती है)",
  "t5":"परिमेय घातांक: x^(1/k), x का k वाँ मूल है, क्योंकि (x^(1/k))^k = x^(k/k) = x। इसलिए 8^(1/3) = ∛8 = 2 और 8^(2/3) = 2² = 4। बोर्ड पर: {pw} = {v}।",
  "t6":"वैज्ञानिक संकेतन में गणना: गुणा करने के लिए आगे की संख्याएँ गुणा करें और घातें जोड़ें: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹। भाग में आगे की संख्याएँ भाग करें और घातें घटाएँ। फिर आगे की संख्या 1 से 10 के बीच लाएँ।",
  "c.semi":"{k} कुंजी ऊपर, हर बार × 2^(1/12)",
  "c.stop":"हर स्टॉप: × 2^(1/2) ≈ 1.414",
  "c.light2":"रोशनी: f/1 का {l}",
  "q5":"गुणा कीजिए ({x}) × ({y})। उत्तर वैज्ञानिक संकेतन में दीजिए।",
  "s5a":"आगे की संख्याएँ गुणा करें; 10 की घातें जोड़ें।",
  "q6":"भाग कीजिए ({x}) ÷ ({y})। उत्तर वैज्ञानिक संकेतन में दीजिए।",
  "s6a":"आगे की संख्याएँ भाग करें; 10 की घातें घटाएँ।",
  "q7":"बिना कैलकुलेटर के {e} का मान निकालिए।",
  "s7a":"घात 1/{k} का अर्थ है {k} वाँ मूल: वह संख्या जिसकी घात {k} आधार देती है। फिर उसे ऊपर वाली संख्या की घात तक ले जाएँ।",
  "und.semi":"{n} कुंजी ऊपर → × 2^({n}/12)",
  "und.stop":"{n} स्टॉप → f/2^({n}/2)",
  "name":"घातांक और वैज्ञानिक संकेतन",
  "fsub":"bⁿ = b को स्वयं से n बार गुणा; वैज्ञानिक संकेतन में हर संख्या m × 10ⁿ रूप में लिखी जाती है, जहाँ 1 ≤ m < 10",
  "idea":"घातें बहुत बड़ी और बहुत छोटी संख्याओं को छोटा बना देती हैं: सारे शून्य लिखने के बजाय ×10 (या ×2) के कदम गिनिए।",
  "p.a":"आगे की संख्या a","p.b":"आधार b","p.n":"घातांक n",
  "ex.bacteria":"🦠 जीवाणुओं का दोगुना होना","ex.sun":"☀️ सूर्य की दूरी","ex.virus":"🔬 वायरस का आकार","ex.storage":"📱 फ़ोन की स्टोरेज बाइट में",
  "bacteria.u":"जीवाणु","sun.u":"m","virus.u":"m","storage.u":"बाइट",
  "v.pow":"घात के रूप में","v.std":"सामान्य रूप","v.sci":"वैज्ञानिक संकेतन","v.dig":"दशमलव से पहले अंक",
  "t1":"{a} × {pw} = {std}। वैज्ञानिक संकेतन में: {sci}।",
  "t2":"घातांक के नियम: {p} × {b}² = {q} (गुणा करते समय घातें जोड़ते हैं); {p} ÷ {p} = {b}⁰ = 1; ऋणात्मक घात का अर्थ भाग है: {b}⁻¹ = 1 ÷ {b}।",
  "t3.bacteria":"एक बार और दोगुना होने पर {v2}; दस बार और होने पर लगभग हज़ार गुना ({v10}), क्योंकि 2¹⁰ = 1024।",
  "t3.sun":"प्रकाश हर सेकंड 3 × 10⁸ m चलता है, इसलिए यह दूरी तय करने में उसे {s} s लगते हैं।",
  "t3.virus":"यह {nm} nm है (1 nm = 10⁻⁹ m); लगभग {k} वायरस एक कतार में रखें तो 1 mm बनता है।",
  "t3.storage":"यह {gb} GB या {mb} MB है, क्योंकि 1 KB = 2¹⁰ = 1024 बाइट, 1 MB = 2²⁰ बाइट और 1 GB = 2³⁰ बाइट।",
  "t4.bacteria":"पूछिए: डॉक्टर पका हुआ खाना फ्रिज में रखने को क्यों कहते हैं? (हर 20 मिनट में दोगुना होना बहुत तेज़ वृद्धि है)",
  "t4.sun":"खगोलविद 150,000,000,000 m के बजाय 1.5 × 10¹¹ m लिखते हैं: शून्य छूटने का खतरा कम होता है।",
  "t4.virus":"वायरस प्रकाश की तरंगदैर्ध्य से भी छोटे होते हैं, इसलिए उन्हें देखने के लिए इलेक्ट्रॉन सूक्ष्मदर्शी चाहिए।",
  "t4.storage":"पूछिए: एक फ़ोटो लगभग 4 MB की है। इस फ़ोन में कितनी फ़ोटो आएँगी? (2 की घातों से भाग दीजिए)",
  "c.gen":"अब तक दोगुना: {g} बार","c.dbl":"{n} बार दोगुना","c.kb":"1 KB = 2¹⁰ = 1024 बाइट","c.light":"प्रकाश को {s} s","c.zoom":"ज़ूम: {e} m","c.mm":"{k} एक कतार में = 1 mm",
  "q1":"बोर्ड पर: {a} × {pw} को सामान्य रूप और वैज्ञानिक संकेतन में लिखिए।",
  "s1c":"दशमलव बिंदु को इतना खिसकाइए कि उसके आगे एक शून्येतर अंक रहे: {sci}",
  "q2":"सरल कीजिए: {e}।",
  "s2a":"गुणा करते समय घातें जोड़िए; भाग करते समय घटाइए।",
  "q3":"{N} को वैज्ञानिक संकेतन में लिखिए।",
  "s3l":"दशमलव बिंदु को {k} स्थान बाईं ओर खिसकाइए: 10 की घात +{k} है।",
  "s3r":"दशमलव बिंदु को {k} स्थान दाईं ओर खिसकाइए: 10 की घात −{k} है।",
  "q4":"एक जीवाणु हर {m} मिनट में 2 में बँट जाता है। {s} जीवाणुओं से शुरू करें तो {h} घंटे बाद कितने होंगे?",
  "s4a":"{h} घंटे = {min} मिनट = {m} मिनट के {n} बार दोगुना होना",
  "a4":"{c} जीवाणु",
  "und.dbl":"{n} बार दोगुना (हर बार × 2)","und.len":"लंबाई = {v} m",
  "sw.st.bacteria":"एक जीवाणु 2 में बँटता है, फिर उनमें से हर एक फिर बँटता है, और ऐसे ही चलता है। हम {a} से शुरू करते हैं और {n} बार दोगुना होना गिनते हैं।",
  "sw.st.sun":"सूर्य बहुत दूर है: पृथ्वी से लगभग {a} × {pw} m (मीटर)।",
  "sw.st.virus":"वायरस बहुत छोटा होता है: लगभग {a} × {pw} m (मीटर) चौड़ा।",
  "sw.st.storage":"एक फ़ोन में {a} × {pw} बाइट आते हैं (एक बाइट में एक अक्षर रहता है)।",
  "sw.st.piano":"पियानो की एक कुंजी {a} Hz (हर्ट्ज़: हर सेकंड कितनी बार कंपन) पर बजती है। हम {n} कुंजियाँ ऊपर जाते हैं; हर कुंजी आवाज़ को उसी छोटी मात्रा से गुणा करती है।",
  "sw.st.camera":"कैमरे के लेंस की सेटिंग (f-संख्या) {a} से शुरू होती है। हम उसे {n} स्टॉप (क्लिक) घुमाते हैं; हर स्टॉप उसी मात्रा से गुणा करता है।",
  "sw.gen":"बोर्ड अब {a} × {pw} निकालता है।",
  "sw.genK":"बोर्ड अब {a} × {pw} निकालता है ({B} की घात {n}/{k})।",
  "sw.powK2":"<b>घात</b> का मतलब है बार-बार गुणा करना। यहाँ हर कदम {B} के वर्गमूल से गुणा करता है (वह संख्या जिसे खुद से {k} बार गुणा करने पर {B} मिलता है): लगभग {r1}। {k} कदम मिलकर ×{B} करते हैं।",
  "sw.powK3":"<b>घात</b> का मतलब है बार-बार गुणा करना। यहाँ हर कदम {B} के घनमूल से गुणा करता है (वह संख्या जिसे खुद से {k} बार गुणा करने पर {B} मिलता है): लगभग {r1}। {k} कदम मिलकर ×{B} करते हैं।",
  "sw.powKn":"<b>घात</b> का मतलब है बार-बार गुणा करना। यहाँ हर कदम {B} के {k}वें मूल से गुणा करता है (वह संख्या जिसे खुद से {k} बार गुणा करने पर {B} मिलता है): लगभग {r1}। {k} कदम मिलकर ×{B} करते हैं।",
  "sw.powNeg":"<b>घात</b> बार-बार गुणा करने को गिनती है। ऋणात्मक घात <b>भाग</b> देने को गिनती है: {B}{sn} ({B} की घात {n}) का मतलब है {B} से {an} बार भाग देना।",
  "sw.pow0":"<b>घात</b> बार-बार गुणा करने को गिनती है: {B}{sn} ({B} की घात {n}) का मतलब है {B} से शून्य बार गुणा करना, जिससे 1 बचता है।",
  "sw.pow1":"<b>घात</b> बार-बार गुणा करने को गिनती है: {B}{sn} ({B} की घात {n}) का मतलब है {B} × {B} × … ({B} की {an} प्रति) आपस में गुणा।",
  "sw.powN":"<b>घात</b> बार-बार गुणा करने को गिनती है: {B}{sn} ({B} की घात {n}) का मतलब है {B} × {B} × … ({B} की {an} प्रतियाँ) आपस में गुणा।",
  "sw.stepK1":"{an} कदम: {B}^({n}/{k}) ≈ {bn}। फिर {a} × {bn} ≈ <b>{v}{uu}</b>।",
  "sw.stepKN":"{an} कदम: {B}^({n}/{k}) ≈ {bn}। फिर {a} × {bn} ≈ <b>{v}{uu}</b>।",
  "sw.stepK1d":"{an} कदम नीचे (भाग देते हुए): {B}^({n}/{k}) ≈ {bn}। फिर {a} × {bn} ≈ <b>{v}{uu}</b>।",
  "sw.stepKNd":"{an} कदम नीचे (भाग देते हुए): {B}^({n}/{k}) ≈ {bn}। फिर {a} × {bn} ≈ <b>{v}{uu}</b>।",
  "sw.res":"{B}{sn} {e0} {bn}। तो {a} × {bn} {e} <b>{v}{uu}</b>।",
  "sw.resBig":"{B}{sn} {e0} {bn}। इसे {a} से गुणा करने पर <b>{v}{uu}</b> मिलता है।",
  "sw.lessByte":"(1 पूरे बाइट से कम सच में नहीं हो सकता: ऋणात्मक घात सिर्फ़ भाग देना दिखाती है।)",
  "sw.lessGerm":"(1 पूरे जीवाणु से कम सच में नहीं हो सकता: ऋणात्मक घात सिर्फ़ भाग देना दिखाती है।)",
  "sw.wholeGerm":"(असली जीवाणु पूरे ही होते हैं, इसलिए किसी पूर्ण संख्या से शुरू कीजिए।)",
  "sw.sciBig":"इसमें इतने शून्य हैं कि आसानी से पढ़ा नहीं जाता, इसलिए हम इसे <b>वैज्ञानिक संकेतन</b> में लिखते हैं: 1 से 10 के बीच की एक संख्या, गुणा 10 की कोई घात: <b>{s}{uu}</b>।",
  "sw.sci":"<b>वैज्ञानिक संकेतन</b> में (1 से 10 के बीच की एक संख्या, गुणा 10 की कोई घात) यह {s}{uu} है।",
  "sw.tryGen":"करके देखिए: घात को {k} बढ़ाइए। उत्तर {B} गुना हो जाता है।",
  "sw.try.bacteria":"करके देखिए: घात में 10 जोड़िए। गिनती लगभग 1,000 गुना हो जाती है (2¹⁰ = 1,024)।",
  "sw.try.sun":"करके देखिए: घात 1 घटाइए। दूरी 10 गुना छोटी हो जाती है।",
  "sw.try.virus":"करके देखिए: घात को और ऋणात्मक कीजिए। हर कदम पर आकार 10 गुना छोटा हो जाता है।",
  "sw.try.storage":"करके देखिए: घात में 10 जोड़िए। स्टोरेज 1,024 गुना हो जाती है (MB से GB)।",
  "sw.try.piano":"करके देखिए: 12 कुंजियाँ ऊपर जाइए। आवाज़ ठीक दोगुनी ऊँची हो जाती है (एक सप्तक)।",
  "sw.try.camera":"करके देखिए: 2 स्टॉप जोड़िए। f-संख्या दोगुनी हो जाती है।"
 },
 te:{
  "p.k":"మూలం k (ఘాతం n/k)",
  "ex.piano":"🎹 పియానో కీలు: 2^(1/12)",
  "ex.camera":"📷 కెమెరా f-స్టాప్‌లు: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"పన్నెండు కీలు పైకి వెళ్తే పౌనఃపున్యం రెట్టింపు ({f} Hz) అవుతుంది, కాబట్టి ఒక కీ దాన్ని 2^(1/12) ≈ {r} తో గుణిస్తుంది.",
  "t3.camera":"ప్రతి పూర్తి స్టాప్ f-సంఖ్యను 2^(1/2) ≈ 1.414 తో గుణిస్తుంది: f/{f} → f/{f2}, సగం వెలుతురు మాత్రమే లోపలికి వస్తుంది.",
  "t4.piano":"అడగండి: ఒక స్థాయిలో 12 సమాన అడుగులు ఎందుకు? పక్క కీల నిష్పత్తి ఎప్పుడూ ఒకటే, అందుకే ఏ కీ నుండి మొదలుపెట్టినా రాగం సరిగ్గా వినిపిస్తుంది.",
  "t4.camera":"అడగండి: లెన్స్‌పై సంఖ్యలు 1.4, 2, 2.8, 4, 5.6 గా ఎందుకు వెళ్తాయి? (ప్రతి రెండో సంఖ్య రెట్టింపు)",
  "t5":"అకరణీయ ఘాతాంకాలు: x^(1/k) అంటే x యొక్క k వ మూలం, ఎందుకంటే (x^(1/k))^k = x^(k/k) = x. కాబట్టి 8^(1/3) = ∛8 = 2, 8^(2/3) = 2² = 4. బోర్డుపై: {pw} = {v}.",
  "t6":"శాస్త్రీయ సంకేతంలో లెక్కలు: గుణించాలంటే ముందు సంఖ్యలను గుణించి ఘాతాలను కూడండి: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹. భాగించాలంటే ముందు సంఖ్యలను భాగించి ఘాతాలను తీసివేయండి. తర్వాత ముందు సంఖ్య 1 నుండి 10 మధ్య ఉండేలా సరిచేయండి.",
  "c.semi":"{k} కీలు పైకి, ఒక్కోటి × 2^(1/12)",
  "c.stop":"ప్రతి స్టాప్: × 2^(1/2) ≈ 1.414",
  "c.light2":"వెలుతురు: f/1 లో {l}",
  "q5":"గుణించండి ({x}) × ({y}). జవాబు శాస్త్రీయ సంకేతంలో ఇవ్వండి.",
  "s5a":"ముందు సంఖ్యలను గుణించండి; 10 ఘాతాలను కూడండి.",
  "q6":"భాగించండి ({x}) ÷ ({y}). జవాబు శాస్త్రీయ సంకేతంలో ఇవ్వండి.",
  "s6a":"ముందు సంఖ్యలను భాగించండి; 10 ఘాతాలను తీసివేయండి.",
  "q7":"కాలిక్యులేటర్ లేకుండా {e} విలువ కనుగొనండి.",
  "s7a":"ఘాతం 1/{k} అంటే {k} వ మూలం: ఏ సంఖ్యకు ఘాతం {k} తీసుకుంటే భూమి వస్తుందో ఆ సంఖ్య. తర్వాత దాన్ని పై సంఖ్య ఘాతానికి పెంచండి.",
  "und.semi":"{n} కీలు పైకి → × 2^({n}/12)",
  "und.stop":"{n} స్టాప్‌లు → f/2^({n}/2)",
  "name":"ఘాతాంకాలు, శాస్త్రీయ సంకేతం",
  "fsub":"bⁿ = b ని దానితోనే n సార్లు గుణించడం; శాస్త్రీయ సంకేతంలో ప్రతి సంఖ్యను m × 10ⁿ గా రాస్తాం, ఇక్కడ 1 ≤ m < 10",
  "idea":"ఘాతాలు చాలా పెద్ద, చాలా చిన్న సంఖ్యలను చిన్నవిగా రాయిస్తాయి: సున్నాలన్నీ రాయకుండా ×10 (లేదా ×2) అడుగులను లెక్కించండి.",
  "p.a":"ముందు సంఖ్య a","p.b":"భూమి b","p.n":"ఘాతాంకం n",
  "ex.bacteria":"🦠 బ్యాక్టీరియా రెట్టింపు","ex.sun":"☀️ సూర్యునికి దూరం","ex.virus":"🔬 వైరస్ పరిమాణం","ex.storage":"📱 ఫోన్ నిల్వ బైట్లలో",
  "bacteria.u":"బ్యాక్టీరియా","sun.u":"m","virus.u":"m","storage.u":"బైట్లు",
  "v.pow":"ఘాత రూపంలో","v.std":"సాధారణ రూపం","v.sci":"శాస్త్రీయ సంకేతం","v.dig":"దశాంశ బిందువుకు ముందు అంకెలు",
  "t1":"{a} × {pw} = {std}. శాస్త్రీయ సంకేతంలో: {sci}.",
  "t2":"ఘాతాంక న్యాయాలు: {p} × {b}² = {q} (గుణించేటప్పుడు ఘాతాంకాలు కలుపుతాం); {p} ÷ {p} = {b}⁰ = 1; రుణ ఘాతాంకం అంటే భాగహారం: {b}⁻¹ = 1 ÷ {b}.",
  "t3.bacteria":"ఇంకొకసారి రెట్టింపైతే {v2}; ఇంకో పదిసార్లు అయితే దాదాపు వెయ్యి రెట్లు ({v10}), ఎందుకంటే 2¹⁰ = 1024.",
  "t3.sun":"కాంతి ప్రతి సెకనుకు 3 × 10⁸ m ప్రయాణిస్తుంది, కాబట్టి ఈ దూరానికి {s} s పడుతుంది.",
  "t3.virus":"అది {nm} nm (1 nm = 10⁻⁹ m); సుమారు {k} వైరస్‌లు వరుసగా పెడితే 1 mm.",
  "t3.storage":"అది {gb} GB లేదా {mb} MB, ఎందుకంటే 1 KB = 2¹⁰ = 1024 బైట్లు, 1 MB = 2²⁰ బైట్లు, 1 GB = 2³⁰ బైట్లు.",
  "t4.bacteria":"అడగండి: వండిన ఆహారాన్ని ఫ్రిజ్‌లో పెట్టమని డాక్టర్లు ఎందుకు చెబుతారు? (ప్రతి 20 నిమిషాలకు రెట్టింపు చాలా వేగమైన పెరుగుదల)",
  "t4.sun":"ఖగోళ శాస్త్రవేత్తలు 150,000,000,000 m బదులు 1.5 × 10¹¹ m అని రాస్తారు: సున్నా తప్పిపోయే అవకాశం తక్కువ.",
  "t4.virus":"వైరస్‌లు కాంతి తరంగదైర్ఘ్యం కంటే చిన్నవి, కాబట్టి వాటిని చూడటానికి ఎలక్ట్రాన్ సూక్ష్మదర్శిని కావాలి.",
  "t4.storage":"అడగండి: ఒక ఫోటో దాదాపు 4 MB. ఈ ఫోన్‌లో ఎన్ని ఫోటోలు పడతాయి? (2 ఘాతాలతో భాగించండి)",
  "c.gen":"ఇప్పటివరకు రెట్టింపులు: {g}","c.dbl":"{n} రెట్టింపులు","c.kb":"1 KB = 2¹⁰ = 1024 బైట్లు","c.light":"కాంతికి {s} s","c.zoom":"జూమ్: {e} m","c.mm":"{k} వరుసగా = 1 mm",
  "q1":"బోర్డుపై: {a} × {pw} ను సాధారణ రూపంలో, శాస్త్రీయ సంకేతంలో రాయండి.",
  "s1c":"దశాంశ బిందువు ముందు ఒక సున్నా కాని అంకె ఉండేలా జరపండి: {sci}",
  "q2":"సూక్ష్మీకరించండి: {e}.",
  "s2a":"గుణించేటప్పుడు ఘాతాంకాలు కలపండి; భాగించేటప్పుడు తీసివేయండి.",
  "q3":"{N} ను శాస్త్రీయ సంకేతంలో రాయండి.",
  "s3l":"దశాంశ బిందువును {k} స్థానాలు ఎడమకు జరపండి: 10 ఘాతాంకం +{k}.",
  "s3r":"దశాంశ బిందువును {k} స్థానాలు కుడికి జరపండి: 10 ఘాతాంకం −{k}.",
  "q4":"ఒక బ్యాక్టీరియం ప్రతి {m} నిమిషాలకు 2 గా విభజన చెందుతుంది. {s} బ్యాక్టీరియాతో మొదలుపెడితే {h} గంటల తర్వాత ఎన్ని ఉంటాయి?",
  "s4a":"{h} గంటలు = {min} నిమిషాలు = {m} నిమిషాల చొప్పున {n} రెట్టింపులు",
  "a4":"{c} బ్యాక్టీరియా",
  "und.dbl":"{n} రెట్టింపులు (ప్రతిసారి × 2)","und.len":"పొడవు = {v} m",
  "sw.st.bacteria":"ఒక సూక్ష్మజీవి (బ్యాక్టీరియా) 2 గా విడిపోతుంది, తర్వాత వాటిలో ప్రతిదీ మళ్ళీ విడిపోతుంది, ఇలా కొనసాగుతుంది. ఆరంభ సంఖ్య {a}; రెట్టింపుల సంఖ్య {n}.",
  "sw.st.sun":"సూర్యుడు చాలా దూరంలో ఉన్నాడు: భూమి నుంచి సుమారు {a} × {pw} m (మీటర్లు).",
  "sw.st.virus":"వైరస్ చాలా చిన్నది: సుమారు {a} × {pw} m (మీటర్లు) వెడల్పు.",
  "sw.st.storage":"ఒక ఫోన్‌లో {a} × {pw} బైట్లు పడతాయి (ఒక బైట్ ఒక అక్షరాన్ని నిల్వ చేస్తుంది).",
  "sw.st.piano":"ఒక పియానో కీ {a} Hz (హెర్ట్జ్: సెకనుకు ఎన్ని కంపనాలు) వద్ద మోగుతుంది. మనం పైకి వెళ్ళే కీల సంఖ్య {n}; ప్రతి కీ శబ్దాన్ని అదే చిన్న మొత్తంతో గుణిస్తుంది.",
  "sw.st.camera":"కెమెరా లెన్స్ అమరిక (f-సంఖ్య) {a} వద్ద మొదలవుతుంది. మనం తిప్పే స్టాప్‌ల (క్లిక్‌ల) సంఖ్య {n}; ప్రతి స్టాప్ అదే మొత్తంతో గుణిస్తుంది.",
  "sw.gen":"బోర్డు ఇప్పుడు {a} × {pw} లెక్కిస్తోంది.",
  "sw.genK":"బోర్డు ఇప్పుడు {a} × {pw} లెక్కిస్తోంది ({B} యొక్క ఘాతం {n}/{k}).",
  "sw.powK2":"<b>ఘాతం</b> అంటే మళ్ళీ మళ్ళీ గుణించడం. ఇక్కడ ప్రతి అడుగు {B} యొక్క వర్గమూలంతో గుణిస్తుంది (తనతో తానే {k} సార్లు గుణిస్తే {B} వచ్చే సంఖ్య): సుమారు {r1}. {k} అడుగులు కలిసి ×{B} చేస్తాయి.",
  "sw.powK3":"<b>ఘాతం</b> అంటే మళ్ళీ మళ్ళీ గుణించడం. ఇక్కడ ప్రతి అడుగు {B} యొక్క ఘనమూలంతో గుణిస్తుంది (తనతో తానే {k} సార్లు గుణిస్తే {B} వచ్చే సంఖ్య): సుమారు {r1}. {k} అడుగులు కలిసి ×{B} చేస్తాయి.",
  "sw.powKn":"<b>ఘాతం</b> అంటే మళ్ళీ మళ్ళీ గుణించడం. ఇక్కడ ప్రతి అడుగు {B} యొక్క మూలంతో (మూల క్రమం {k}) గుణిస్తుంది (తనతో తానే {k} సార్లు గుణిస్తే {B} వచ్చే సంఖ్య): సుమారు {r1}. {k} అడుగులు కలిసి ×{B} చేస్తాయి.",
  "sw.powNeg":"<b>ఘాతం</b> మళ్ళీ మళ్ళీ గుణించడాన్ని లెక్కిస్తుంది. రుణ ఘాతం <b>భాగించడాన్ని</b> లెక్కిస్తుంది: {B}{sn} ({B} యొక్క ఘాతం {n}) అంటే {B} అనే సంఖ్యతో {an} సార్లు భాగించడం.",
  "sw.pow0":"<b>ఘాతం</b> మళ్ళీ మళ్ళీ గుణించడాన్ని లెక్కిస్తుంది: {B}{sn} ({B} యొక్క ఘాతం {n}) అంటే {B} అనే సంఖ్యతో సున్నా సార్లు గుణించడం, అప్పుడు 1 మిగులుతుంది.",
  "sw.pow1":"<b>ఘాతం</b> మళ్ళీ మళ్ళీ గుణించడాన్ని లెక్కిస్తుంది: {B}{sn} ({B} యొక్క ఘాతం {n}) అంటే {B} × {B} × … (ప్రతుల సంఖ్య {an}) అన్నీ కలిపి గుణించడం.",
  "sw.powN":"<b>ఘాతం</b> మళ్ళీ మళ్ళీ గుణించడాన్ని లెక్కిస్తుంది: {B}{sn} ({B} యొక్క ఘాతం {n}) అంటే {B} × {B} × … (ప్రతుల సంఖ్య {an}) అన్నీ కలిపి గుణించడం.",
  "sw.stepK1":"అడుగులు {an}: {B}^({n}/{k}) ≈ {bn}. తర్వాత {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKN":"అడుగులు {an}: {B}^({n}/{k}) ≈ {bn}. తర్వాత {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepK1d":"కిందికి అడుగులు {an} (భాగిస్తూ): {B}^({n}/{k}) ≈ {bn}. తర్వాత {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKNd":"కిందికి అడుగులు {an} (భాగిస్తూ): {B}^({n}/{k}) ≈ {bn}. తర్వాత {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.res":"{B}{sn} {e0} {bn}. కాబట్టి {a} × {bn} {e} <b>{v}{uu}</b>.",
  "sw.resBig":"{B}{sn} {e0} {bn}. దీన్ని {a} అనే సంఖ్యతో గుణిస్తే <b>{v}{uu}</b>.",
  "sw.lessByte":"(1 పూర్తి బైట్ కంటే తక్కువ నిజంగా ఉండదు: రుణ ఘాతం భాగించడాన్ని మాత్రమే చూపిస్తుంది.)",
  "sw.lessGerm":"(1 పూర్తి సూక్ష్మజీవి కంటే తక్కువ నిజంగా ఉండదు: రుణ ఘాతం భాగించడాన్ని మాత్రమే చూపిస్తుంది.)",
  "sw.wholeGerm":"(నిజమైన సూక్ష్మజీవులు పూర్తిగానే ఉంటాయి, కాబట్టి పూర్ణ సంఖ్యతో మొదలుపెట్టండి.)",
  "sw.sciBig":"ఇందులో సున్నాలు చాలా ఎక్కువ, సులభంగా చదవలేం, కాబట్టి దీన్ని <b>శాస్త్రీయ సంకేతంలో</b> రాస్తాం: 1 నుంచి 10 మధ్య ఒక సంఖ్య, గుణించు 10 యొక్క ఒక ఘాతం: <b>{s}{uu}</b>.",
  "sw.sci":"<b>శాస్త్రీయ సంకేతంలో</b> (1 నుంచి 10 మధ్య ఒక సంఖ్య, గుణించు 10 యొక్క ఒక ఘాతం) ఇది {s}{uu}.",
  "sw.tryGen":"ప్రయత్నించండి: ఘాతాన్ని {k} పెంచండి. జవాబు {B} రెట్లు పెరుగుతుంది.",
  "sw.try.bacteria":"ప్రయత్నించండి: ఘాతానికి 10 కలపండి. సంఖ్య సుమారు 1,000 రెట్లు పెరుగుతుంది (2¹⁰ = 1,024).",
  "sw.try.sun":"ప్రయత్నించండి: ఘాతాన్ని 1 తగ్గించండి. దూరం 10 రెట్లు చిన్నదవుతుంది.",
  "sw.try.virus":"ప్రయత్నించండి: ఘాతాన్ని ఇంకా రుణం చేయండి. ప్రతి అడుగుకు పరిమాణం 10 రెట్లు తగ్గుతుంది.",
  "sw.try.storage":"ప్రయత్నించండి: ఘాతానికి 10 కలపండి. నిల్వ 1,024 రెట్లు పెరుగుతుంది (MB నుంచి GB).",
  "sw.try.piano":"ప్రయత్నించండి: 12 కీలు పైకి వెళ్ళండి. శబ్దం సరిగ్గా రెట్టింపు ఎత్తు అవుతుంది (ఒక సప్తకం).",
  "sw.try.camera":"ప్రయత్నించండి: 2 స్టాప్‌లు కలపండి. f-సంఖ్య రెట్టింపు అవుతుంది."
 },
 ta:{
  "p.k":"மூலம் k (அடுக்கு n/k)",
  "ex.piano":"🎹 பியானோ விசைகள்: 2^(1/12)",
  "ex.camera":"📷 கேமரா f-நிறுத்தங்கள்: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"பன்னிரண்டு விசைகள் மேலே சென்றால் அதிர்வெண் இருமடங்காகும் ({f} Hz); எனவே ஒரு விசை அதை 2^(1/12) ≈ {r} ஆல் பெருக்குகிறது.",
  "t3.camera":"ஒவ்வொரு முழு நிறுத்தமும் f-எண்ணை 2^(1/2) ≈ 1.414 ஆல் பெருக்குகிறது: f/{f} → f/{f2}; பாதி ஒளி மட்டுமே உள்ளே வரும்.",
  "t4.piano":"கேளுங்கள்: ஒரு எண்மத்தில் 12 சம படிகள் ஏன்? அடுத்தடுத்த விசைகளின் விகிதம் எப்போதும் ஒன்றே, அதனால் எந்த விசையிலிருந்து தொடங்கினாலும் இசை சரியாக ஒலிக்கும்.",
  "t4.camera":"கேளுங்கள்: வில்லையில் எண்கள் 1.4, 2, 2.8, 4, 5.6 என ஏன் செல்கின்றன? (ஒவ்வொரு இரண்டாவது எண்ணும் இருமடங்கு)",
  "t5":"விகிதமுறு அடுக்குகள்: x^(1/k) என்பது x இன் k ஆம் மூலம், ஏனெனில் (x^(1/k))^k = x^(k/k) = x. எனவே 8^(1/3) = ∛8 = 2, 8^(2/3) = 2² = 4. பலகையில்: {pw} = {v}.",
  "t6":"அறிவியல் குறியீட்டில் கணக்கு: பெருக்க, முன் எண்களைப் பெருக்கி அடுக்குகளைக் கூட்டுங்கள்: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹. வகுக்க, முன் எண்களை வகுத்து அடுக்குகளைக் கழியுங்கள். பிறகு முன் எண் 1 முதல் 10 வரை இருக்கும்படி சரிசெய்யுங்கள்.",
  "c.semi":"{k} விசைகள் மேலே, ஒவ்வொன்றும் × 2^(1/12)",
  "c.stop":"ஒவ்வொரு நிறுத்தமும்: × 2^(1/2) ≈ 1.414",
  "c.light2":"ஒளி: f/1 இல் {l}",
  "q5":"பெருக்குக ({x}) × ({y}). விடையை அறிவியல் குறியீட்டில் தருக.",
  "s5a":"முன் எண்களைப் பெருக்குக; 10 இன் அடுக்குகளைக் கூட்டுக.",
  "q6":"வகுக்க ({x}) ÷ ({y}). விடையை அறிவியல் குறியீட்டில் தருக.",
  "s6a":"முன் எண்களை வகுக்க; 10 இன் அடுக்குகளைக் கழிக்க.",
  "q7":"கணிப்பான் இல்லாமல் {e} இன் மதிப்பைக் காண்க.",
  "s7a":"அடுக்கு 1/{k} என்றால் {k} ஆம் மூலம்: எந்த எண்ணின் {k} ஆம் அடுக்கு அடிமானத்தைத் தருமோ அந்த எண். பிறகு அதை மேல் எண்ணின் அடுக்குக்கு உயர்த்துக.",
  "und.semi":"{n} விசைகள் மேலே → × 2^({n}/12)",
  "und.stop":"{n} நிறுத்தங்கள் → f/2^({n}/2)",
  "name":"அடுக்குகளும் அறிவியல் குறியீடும்",
  "fsub":"bⁿ = b ஐ அதனாலேயே n முறை பெருக்குதல்; அறிவியல் குறியீட்டில் எந்த எண்ணும் m × 10ⁿ என எழுதப்படும், இங்கு 1 ≤ m < 10",
  "idea":"அடுக்குகள் மிகப் பெரிய, மிகச் சிறிய எண்களைச் சுருக்கமாக்குகின்றன: எல்லா பூச்சியங்களையும் எழுதாமல் ×10 (அல்லது ×2) படிகளை எண்ணுங்கள்.",
  "p.a":"முன்னுள்ள எண் a","p.b":"அடிமானம் b","p.n":"அடுக்கு n",
  "ex.bacteria":"🦠 பாக்டீரியா இருமடங்காதல்","ex.sun":"☀️ சூரியனுக்கான தொலைவு","ex.virus":"🔬 வைரஸின் அளவு","ex.storage":"📱 கைப்பேசி நினைவகம் பைட்டுகளில்",
  "bacteria.u":"பாக்டீரியா","sun.u":"m","virus.u":"m","storage.u":"பைட்டுகள்",
  "v.pow":"அடுக்கு வடிவில்","v.std":"திட்ட வடிவம்","v.sci":"அறிவியல் குறியீடு","v.dig":"தசமப் புள்ளிக்கு முன் இலக்கங்கள்",
  "t1":"{a} × {pw} = {std}. அறிவியல் குறியீட்டில்: {sci}.",
  "t2":"அடுக்கு விதிகள்: {p} × {b}² = {q} (பெருக்கும்போது அடுக்குகளைக் கூட்டுக); {p} ÷ {p} = {b}⁰ = 1; குறை அடுக்கு என்றால் வகுத்தல்: {b}⁻¹ = 1 ÷ {b}.",
  "t3.bacteria":"இன்னொரு முறை இருமடங்கானால் {v2}; இன்னும் பத்து முறை ஆனால் ஏறக்குறைய ஆயிரம் மடங்கு ({v10}), ஏனெனில் 2¹⁰ = 1024.",
  "t3.sun":"ஒளி ஒவ்வொரு வினாடியும் 3 × 10⁸ m செல்கிறது, எனவே இந்தத் தொலைவைக் கடக்க {s} s ஆகும்.",
  "t3.virus":"அது {nm} nm (1 nm = 10⁻⁹ m); ஏறக்குறைய {k} வைரஸ்களை வரிசையாக வைத்தால் 1 mm.",
  "t3.storage":"அது {gb} GB அல்லது {mb} MB, ஏனெனில் 1 KB = 2¹⁰ = 1024 பைட்டுகள், 1 MB = 2²⁰ பைட்டுகள், 1 GB = 2³⁰ பைட்டுகள்.",
  "t4.bacteria":"கேளுங்கள்: சமைத்த உணவைக் குளிர்சாதனப் பெட்டியில் வைக்கச் சொல்வது ஏன்? (20 நிமிடத்துக்கு ஒருமுறை இருமடங்காவது மிக வேகமான வளர்ச்சி)",
  "t4.sun":"வானியலாளர்கள் 150,000,000,000 m என்பதற்குப் பதில் 1.5 × 10¹¹ m என எழுதுகின்றனர்: பூச்சியம் விடுபடும் வாய்ப்பு குறைவு.",
  "t4.virus":"வைரஸ்கள் ஒளியின் அலைநீளத்தைவிடச் சிறியவை, எனவே அவற்றைக் காண எலக்ட்ரான் நுண்ணோக்கி தேவை.",
  "t4.storage":"கேளுங்கள்: ஒரு புகைப்படம் ஏறக்குறைய 4 MB. இந்தக் கைப்பேசியில் எத்தனை புகைப்படங்கள் அடங்கும்? (2 இன் அடுக்குகளால் வகுக்கவும்)",
  "c.gen":"இதுவரை இருமடங்கு: {g}","c.dbl":"{n} முறை இருமடங்கு","c.kb":"1 KB = 2¹⁰ = 1024 பைட்டுகள்","c.light":"ஒளிக்கு {s} s","c.zoom":"பெரிதாக்கல்: {e} m","c.mm":"{k} வரிசையாக = 1 mm",
  "q1":"பலகையில்: {a} × {pw} ஐத் திட்ட வடிவிலும் அறிவியல் குறியீட்டிலும் எழுதுக.",
  "s1c":"தசமப் புள்ளிக்கு முன் பூச்சியமற்ற ஒரு இலக்கம் இருக்குமாறு நகர்த்துக: {sci}",
  "q2":"சுருக்குக: {e}.",
  "s2a":"பெருக்கும்போது அடுக்குகளைக் கூட்டுக; வகுக்கும்போது கழிக்க.",
  "q3":"{N} ஐ அறிவியல் குறியீட்டில் எழுதுக.",
  "s3l":"தசமப் புள்ளியை {k} இடங்கள் இடப்பக்கம் நகர்த்துக: 10 இன் அடுக்கு +{k}.",
  "s3r":"தசமப் புள்ளியை {k} இடங்கள் வலப்பக்கம் நகர்த்துக: 10 இன் அடுக்கு −{k}.",
  "q4":"ஒரு பாக்டீரியம் ஒவ்வொரு {m} நிமிடத்துக்கும் 2 ஆகப் பிரிகிறது. {s} பாக்டீரியாவுடன் தொடங்கினால் {h} மணி நேரத்துக்குப் பிறகு எத்தனை இருக்கும்?",
  "s4a":"{h} மணி = {min} நிமிடங்கள் = {m} நிமிடத்துக்கு ஒருமுறை என {n} முறை இருமடங்கு",
  "a4":"{c} பாக்டீரியா",
  "und.dbl":"{n} முறை இருமடங்கு (ஒவ்வொரு முறையும் × 2)","und.len":"நீளம் = {v} m",
  "sw.st.bacteria":"ஒரு நுண்ணுயிரி (பாக்டீரியா) 2 ஆகப் பிரிகிறது, பிறகு அவை ஒவ்வொன்றும் மீண்டும் பிரிகின்றன, இப்படியே தொடர்கிறது. தொடக்க எண் {a}; இருமடங்காதல்களின் எண்ணிக்கை {n}.",
  "sw.st.sun":"சூரியன் மிகத் தொலைவில் உள்ளது: பூமியிலிருந்து சுமார் {a} × {pw} m (மீட்டர்).",
  "sw.st.virus":"வைரஸ் மிகச் சிறியது: சுமார் {a} × {pw} m (மீட்டர்) அகலம்.",
  "sw.st.storage":"ஒரு கைப்பேசியில் {a} × {pw} பைட்டுகள் அடங்கும் (ஒரு பைட் ஓர் எழுத்தைச் சேமிக்கிறது).",
  "sw.st.piano":"ஒரு பியானோ விசையின் ஒலி அதிர்வெண் {a} Hz (ஹெர்ட்ஸ்: ஒரு விநாடிக்கு எத்தனை அதிர்வுகள்). மேலே செல்லும் விசைகளின் எண்ணிக்கை {n}; ஒவ்வொரு விசையும் ஒலியை அதே சிறிய அளவால் பெருக்குகிறது.",
  "sw.st.camera":"கேமரா வில்லை அமைப்பு (f-எண்) தொடக்க மதிப்பு {a}. திருப்பும் நிறுத்தங்களின் (கிளிக்குகளின்) எண்ணிக்கை {n}; ஒவ்வொரு நிறுத்தமும் அதே அளவால் பெருக்குகிறது.",
  "sw.gen":"பலகை இப்போது {a} × {pw} கணக்கிடுகிறது.",
  "sw.genK":"பலகை இப்போது {a} × {pw} கணக்கிடுகிறது (அடிமானம் {B}, அடுக்கு {n}/{k}).",
  "sw.powK2":"<b>அடுக்கு</b> என்றால் மீண்டும் மீண்டும் பெருக்குவது. இங்கே ஒவ்வொரு படியும் {B} என்ற எண்ணின் வர்க்கமூலத்தால் பெருக்குகிறது (தன்னைத் தானே {k} முறை பெருக்கினால் {B} தரும் எண்): சுமார் {r1}. {k} படிகள் சேர்ந்து ×{B} ஆக்குகின்றன.",
  "sw.powK3":"<b>அடுக்கு</b> என்றால் மீண்டும் மீண்டும் பெருக்குவது. இங்கே ஒவ்வொரு படியும் {B} என்ற எண்ணின் கனமூலத்தால் பெருக்குகிறது (தன்னைத் தானே {k} முறை பெருக்கினால் {B} தரும் எண்): சுமார் {r1}. {k} படிகள் சேர்ந்து ×{B} ஆக்குகின்றன.",
  "sw.powKn":"<b>அடுக்கு</b> என்றால் மீண்டும் மீண்டும் பெருக்குவது. இங்கே ஒவ்வொரு படியும் {B} என்ற எண்ணின் மூலத்தால் (மூல வரிசை {k}) பெருக்குகிறது (தன்னைத் தானே {k} முறை பெருக்கினால் {B} தரும் எண்): சுமார் {r1}. {k} படிகள் சேர்ந்து ×{B} ஆக்குகின்றன.",
  "sw.powNeg":"<b>அடுக்கு</b> மீண்டும் மீண்டும் பெருக்குவதை எண்ணுகிறது. குறை அடுக்கு <b>வகுத்தலை</b> எண்ணுகிறது: {B}{sn} (அடிமானம் {B}, அடுக்கு {n}) என்றால் {B} என்ற எண்ணால் {an} முறை வகுப்பது.",
  "sw.pow0":"<b>அடுக்கு</b> மீண்டும் மீண்டும் பெருக்குவதை எண்ணுகிறது: {B}{sn} (அடிமானம் {B}, அடுக்கு {n}) என்றால் {B} என்ற எண்ணால் பூஜ்ஜியம் முறை பெருக்குவது, அப்போது 1 மீதமிருக்கும்.",
  "sw.pow1":"<b>அடுக்கு</b> மீண்டும் மீண்டும் பெருக்குவதை எண்ணுகிறது: {B}{sn} (அடிமானம் {B}, அடுக்கு {n}) என்றால் {B} × {B} × … (நகல்களின் எண்ணிக்கை {an}) அனைத்தையும் பெருக்குவது.",
  "sw.powN":"<b>அடுக்கு</b> மீண்டும் மீண்டும் பெருக்குவதை எண்ணுகிறது: {B}{sn} (அடிமானம் {B}, அடுக்கு {n}) என்றால் {B} × {B} × … (நகல்களின் எண்ணிக்கை {an}) அனைத்தையும் பெருக்குவது.",
  "sw.stepK1":"படிகள் {an}: {B}^({n}/{k}) ≈ {bn}. பிறகு {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKN":"படிகள் {an}: {B}^({n}/{k}) ≈ {bn}. பிறகு {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepK1d":"கீழ்நோக்கிப் படிகள் {an} (வகுத்தல்): {B}^({n}/{k}) ≈ {bn}. பிறகு {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKNd":"கீழ்நோக்கிப் படிகள் {an} (வகுத்தல்): {B}^({n}/{k}) ≈ {bn}. பிறகு {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.res":"{B}{sn} {e0} {bn}. எனவே {a} × {bn} {e} <b>{v}{uu}</b>.",
  "sw.resBig":"{B}{sn} {e0} {bn}. இதை {a} என்ற எண்ணால் பெருக்கினால் <b>{v}{uu}</b>.",
  "sw.lessByte":"(1 முழு பைட்டை விடக் குறைவானது உண்மையில் இருக்க முடியாது: குறை அடுக்கு வகுத்தலை மட்டுமே காட்டுகிறது.)",
  "sw.lessGerm":"(1 முழு நுண்ணுயிரியை விடக் குறைவானது உண்மையில் இருக்க முடியாது: குறை அடுக்கு வகுத்தலை மட்டுமே காட்டுகிறது.)",
  "sw.wholeGerm":"(உண்மையான நுண்ணுயிரிகள் முழுமையாகவே இருக்கும், எனவே ஒரு முழு எண்ணிலிருந்து தொடங்குங்கள்.)",
  "sw.sciBig":"இதில் பூஜ்ஜியங்கள் அதிகம், எளிதாகப் படிக்க முடியாது, எனவே இதை <b>அறிவியல் குறியீட்டில்</b> எழுதுகிறோம்: 1 முதல் 10 வரையிலான ஓர் எண், பெருக்கல் 10 இன் ஓர் அடுக்கு: <b>{s}{uu}</b>.",
  "sw.sci":"<b>அறிவியல் குறியீட்டில்</b> (1 முதல் 10 வரையிலான ஓர் எண், பெருக்கல் 10 இன் ஓர் அடுக்கு) இது {s}{uu}.",
  "sw.tryGen":"முயன்று பாருங்கள்: அடுக்கை {k} உயர்த்துங்கள். விடை {B} மடங்கு ஆகிறது.",
  "sw.try.bacteria":"முயன்று பாருங்கள்: அடுக்கில் 10 கூட்டுங்கள். எண்ணிக்கை சுமார் 1,000 மடங்கு ஆகிறது (2¹⁰ = 1,024).",
  "sw.try.sun":"முயன்று பாருங்கள்: அடுக்கை 1 குறையுங்கள். தொலைவு 10 மடங்கு சிறியதாகிறது.",
  "sw.try.virus":"முயன்று பாருங்கள்: அடுக்கை இன்னும் குறையாக்குங்கள். ஒவ்வொரு படிக்கும் அளவு 10 மடங்கு சுருங்குகிறது.",
  "sw.try.storage":"முயன்று பாருங்கள்: அடுக்கில் 10 கூட்டுங்கள். நினைவகம் 1,024 மடங்கு ஆகிறது (MB இலிருந்து GB).",
  "sw.try.piano":"முயன்று பாருங்கள்: 12 விசைகள் மேலே செல்லுங்கள். ஒலி சரியாக இரண்டு மடங்கு உயர்கிறது (ஓர் எண்மம்).",
  "sw.try.camera":"முயன்று பாருங்கள்: 2 நிறுத்தங்கள் கூட்டுங்கள். f-எண் இருமடங்காகிறது."
 },
 kn:{
  "p.k":"ಮೂಲ k (ಘಾತ n/k)",
  "ex.piano":"🎹 ಪಿಯಾನೋ ಕೀಲಿಗಳು: 2^(1/12)",
  "ex.camera":"📷 ಕ್ಯಾಮೆರಾ f-ಸ್ಟಾಪ್‌ಗಳು: 2^(1/2)",
  "piano.u":"Hz",
  "camera.u":"",
  "t3.piano":"ಹನ್ನೆರಡು ಕೀಲಿಗಳು ಮೇಲೆ ಹೋದರೆ ಆವೃತ್ತಿ ದ್ವಿಗುಣವಾಗುತ್ತದೆ ({f} Hz); ಆದ್ದರಿಂದ ಒಂದು ಕೀಲಿ ಅದನ್ನು 2^(1/12) ≈ {r} ರಿಂದ ಗುಣಿಸುತ್ತದೆ.",
  "t3.camera":"ಪ್ರತಿ ಪೂರ್ಣ ಸ್ಟಾಪ್ f-ಸಂಖ್ಯೆಯನ್ನು 2^(1/2) ≈ 1.414 ರಿಂದ ಗುಣಿಸುತ್ತದೆ: f/{f} → f/{f2}; ಅರ್ಧ ಬೆಳಕು ಮಾತ್ರ ಒಳಗೆ ಬರುತ್ತದೆ.",
  "t4.piano":"ಕೇಳಿ: ಒಂದು ಸಪ್ತಕದಲ್ಲಿ 12 ಸಮ ಹೆಜ್ಜೆಗಳು ಏಕೆ? ಪಕ್ಕದ ಕೀಲಿಗಳ ಅನುಪಾತ ಯಾವಾಗಲೂ ಒಂದೇ, ಆದ್ದರಿಂದ ಯಾವ ಕೀಲಿಯಿಂದ ಆರಂಭಿಸಿದರೂ ರಾಗ ಸರಿಯಾಗಿ ಕೇಳುತ್ತದೆ.",
  "t4.camera":"ಕೇಳಿ: ಮಸೂರದ ಮೇಲೆ ಸಂಖ್ಯೆಗಳು 1.4, 2, 2.8, 4, 5.6 ಎಂದು ಏಕೆ ಸಾಗುತ್ತವೆ? (ಪ್ರತಿ ಎರಡನೇ ಸಂಖ್ಯೆ ದ್ವಿಗುಣ)",
  "t5":"ಭಾಗಲಬ್ಧ ಘಾತಾಂಕಗಳು: x^(1/k) ಎಂದರೆ x ನ k ನೇ ಮೂಲ, ಏಕೆಂದರೆ (x^(1/k))^k = x^(k/k) = x. ಆದ್ದರಿಂದ 8^(1/3) = ∛8 = 2 ಮತ್ತು 8^(2/3) = 2² = 4. ಫಲಕದಲ್ಲಿ: {pw} = {v}.",
  "t6":"ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಲೆಕ್ಕ: ಗುಣಿಸಲು ಮುಂದಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ ಘಾತಗಳನ್ನು ಕೂಡಿಸಿ: (3 × 10⁸) × (2 × 10³) = 6 × 10¹¹. ಭಾಗಿಸಲು ಮುಂದಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಭಾಗಿಸಿ ಘಾತಗಳನ್ನು ಕಳೆಯಿರಿ. ನಂತರ ಮುಂದಿನ ಸಂಖ್ಯೆ 1 ರಿಂದ 10 ರ ನಡುವೆ ಇರುವಂತೆ ಸರಿಪಡಿಸಿ.",
  "c.semi":"{k} ಕೀಲಿ ಮೇಲೆ, ಪ್ರತಿಯೊಂದೂ × 2^(1/12)",
  "c.stop":"ಪ್ರತಿ ಸ್ಟಾಪ್: × 2^(1/2) ≈ 1.414",
  "c.light2":"ಬೆಳಕು: f/1 ರ {l}",
  "q5":"ಗುಣಿಸಿ ({x}) × ({y}). ಉತ್ತರವನ್ನು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಕೊಡಿ.",
  "s5a":"ಮುಂದಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ; 10 ರ ಘಾತಗಳನ್ನು ಕೂಡಿಸಿ.",
  "q6":"ಭಾಗಿಸಿ ({x}) ÷ ({y}). ಉತ್ತರವನ್ನು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಕೊಡಿ.",
  "s6a":"ಮುಂದಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಭಾಗಿಸಿ; 10 ರ ಘಾತಗಳನ್ನು ಕಳೆಯಿರಿ.",
  "q7":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ {e} ನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7a":"ಘಾತ 1/{k} ಎಂದರೆ {k} ನೇ ಮೂಲ: ಯಾವ ಸಂಖ್ಯೆಯ {k} ನೇ ಘಾತ ಆಧಾರವನ್ನು ಕೊಡುತ್ತದೋ ಆ ಸಂಖ್ಯೆ. ನಂತರ ಅದನ್ನು ಮೇಲಿನ ಸಂಖ್ಯೆಯ ಘಾತಕ್ಕೆ ಏರಿಸಿ.",
  "und.semi":"{n} ಕೀಲಿ ಮೇಲೆ → × 2^({n}/12)",
  "und.stop":"{n} ಸ್ಟಾಪ್ → f/2^({n}/2)",
  "name":"ಘಾತಾಂಕಗಳು ಮತ್ತು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತ",
  "fsub":"bⁿ = b ಅನ್ನು ಅದರಿಂದಲೇ n ಬಾರಿ ಗುಣಿಸುವುದು; ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಯಾವುದೇ ಸಂಖ್ಯೆಯನ್ನು m × 10ⁿ ಎಂದು ಬರೆಯುತ್ತೇವೆ, ಇಲ್ಲಿ 1 ≤ m < 10",
  "idea":"ಘಾತಗಳು ತುಂಬಾ ದೊಡ್ಡ ಮತ್ತು ತುಂಬಾ ಚಿಕ್ಕ ಸಂಖ್ಯೆಗಳನ್ನು ಚಿಕ್ಕದಾಗಿಸುತ್ತವೆ: ಎಲ್ಲಾ ಸೊನ್ನೆಗಳನ್ನು ಬರೆಯುವ ಬದಲು ×10 (ಅಥವಾ ×2) ಹಂತಗಳನ್ನು ಎಣಿಸಿ.",
  "p.a":"ಮುಂದಿನ ಸಂಖ್ಯೆ a","p.b":"ಆಧಾರ b","p.n":"ಘಾತಾಂಕ n",
  "ex.bacteria":"🦠 ಬ್ಯಾಕ್ಟೀರಿಯಾ ದ್ವಿಗುಣಗೊಳ್ಳುವಿಕೆ","ex.sun":"☀️ ಸೂರ್ಯನಿಗೆ ದೂರ","ex.virus":"🔬 ವೈರಸ್‌ನ ಗಾತ್ರ","ex.storage":"📱 ಫೋನ್ ಸಂಗ್ರಹ ಬೈಟ್‌ಗಳಲ್ಲಿ",
  "bacteria.u":"ಬ್ಯಾಕ್ಟೀರಿಯಾ","sun.u":"m","virus.u":"m","storage.u":"ಬೈಟ್‌ಗಳು",
  "v.pow":"ಘಾತ ರೂಪದಲ್ಲಿ","v.std":"ಸಾಮಾನ್ಯ ರೂಪ","v.sci":"ವೈಜ್ಞಾನಿಕ ಸಂಕೇತ","v.dig":"ದಶಮಾಂಶ ಬಿಂದುವಿನ ಮೊದಲ ಅಂಕಿಗಳು",
  "t1":"{a} × {pw} = {std}. ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ: {sci}.",
  "t2":"ಘಾತಾಂಕ ನಿಯಮಗಳು: {p} × {b}² = {q} (ಗುಣಿಸುವಾಗ ಘಾತಾಂಕಗಳನ್ನು ಕೂಡಿಸಿ); {p} ÷ {p} = {b}⁰ = 1; ಋಣ ಘಾತಾಂಕ ಎಂದರೆ ಭಾಗಾಕಾರ: {b}⁻¹ = 1 ÷ {b}.",
  "t3.bacteria":"ಇನ್ನೊಮ್ಮೆ ದ್ವಿಗುಣಗೊಂಡರೆ {v2}; ಇನ್ನೂ ಹತ್ತು ಬಾರಿ ಆದರೆ ಸುಮಾರು ಸಾವಿರ ಪಟ್ಟು ({v10}), ಏಕೆಂದರೆ 2¹⁰ = 1024.",
  "t3.sun":"ಬೆಳಕು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 3 × 10⁸ m ಚಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ದೂರಕ್ಕೆ {s} s ಬೇಕು.",
  "t3.virus":"ಅದು {nm} nm (1 nm = 10⁻⁹ m); ಸುಮಾರು {k} ವೈರಸ್‌ಗಳನ್ನು ಸಾಲಾಗಿ ಇಟ್ಟರೆ 1 mm.",
  "t3.storage":"ಅದು {gb} GB ಅಥವಾ {mb} MB, ಏಕೆಂದರೆ 1 KB = 2¹⁰ = 1024 ಬೈಟ್‌ಗಳು, 1 MB = 2²⁰ ಬೈಟ್‌ಗಳು, 1 GB = 2³⁰ ಬೈಟ್‌ಗಳು.",
  "t4.bacteria":"ಕೇಳಿ: ಬೇಯಿಸಿದ ಆಹಾರವನ್ನು ಫ್ರಿಜ್‌ನಲ್ಲಿ ಇಡಲು ವೈದ್ಯರು ಏಕೆ ಹೇಳುತ್ತಾರೆ? (ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣ ಅತಿ ವೇಗದ ಬೆಳವಣಿಗೆ)",
  "t4.sun":"ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞರು 150,000,000,000 m ಬದಲು 1.5 × 10¹¹ m ಎಂದು ಬರೆಯುತ್ತಾರೆ: ಸೊನ್ನೆ ತಪ್ಪುವ ಸಾಧ್ಯತೆ ಕಡಿಮೆ.",
  "t4.virus":"ವೈರಸ್‌ಗಳು ಬೆಳಕಿನ ತರಂಗದೂರಕ್ಕಿಂತ ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ಅವನ್ನು ನೋಡಲು ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಬೇಕು.",
  "t4.storage":"ಕೇಳಿ: ಒಂದು ಫೋಟೋ ಸುಮಾರು 4 MB. ಈ ಫೋನ್‌ನಲ್ಲಿ ಎಷ್ಟು ಫೋಟೋಗಳು ಹಿಡಿಸುತ್ತವೆ? (2 ರ ಘಾತಗಳಿಂದ ಭಾಗಿಸಿ)",
  "c.gen":"ಇದುವರೆಗೆ ದ್ವಿಗುಣ: {g}","c.dbl":"{n} ಬಾರಿ ದ್ವಿಗುಣ","c.kb":"1 KB = 2¹⁰ = 1024 ಬೈಟ್‌ಗಳು","c.light":"ಬೆಳಕಿಗೆ {s} s","c.zoom":"ಹಿಗ್ಗಿಸುವಿಕೆ: {e} m","c.mm":"{k} ಸಾಲಾಗಿ = 1 mm",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} × {pw} ಅನ್ನು ಸಾಮಾನ್ಯ ರೂಪದಲ್ಲಿ ಮತ್ತು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "s1c":"ದಶಮಾಂಶ ಬಿಂದುವಿನ ಮುಂದೆ ಸೊನ್ನೆಯಲ್ಲದ ಒಂದು ಅಂಕಿ ಇರುವಂತೆ ಸರಿಸಿ: {sci}",
  "q2":"ಸರಳೀಕರಿಸಿ: {e}.",
  "s2a":"ಗುಣಿಸುವಾಗ ಘಾತಾಂಕಗಳನ್ನು ಕೂಡಿಸಿ; ಭಾಗಿಸುವಾಗ ಕಳೆಯಿರಿ.",
  "q3":"{N} ಅನ್ನು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "s3l":"ದಶಮಾಂಶ ಬಿಂದುವನ್ನು {k} ಸ್ಥಾನ ಎಡಕ್ಕೆ ಸರಿಸಿ: 10 ರ ಘಾತಾಂಕ +{k}.",
  "s3r":"ದಶಮಾಂಶ ಬಿಂದುವನ್ನು {k} ಸ್ಥಾನ ಬಲಕ್ಕೆ ಸರಿಸಿ: 10 ರ ಘಾತಾಂಕ −{k}.",
  "q4":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಪ್ರತಿ {m} ನಿಮಿಷಕ್ಕೆ 2 ಆಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ. {s} ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಆರಂಭಿಸಿದರೆ {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಇರುತ್ತವೆ?",
  "s4a":"{h} ಗಂಟೆ = {min} ನಿಮಿಷ = {m} ನಿಮಿಷಕ್ಕೊಮ್ಮೆ {n} ಬಾರಿ ದ್ವಿಗುಣ",
  "a4":"{c} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "und.dbl":"{n} ಬಾರಿ ದ್ವಿಗುಣ (ಪ್ರತಿ ಬಾರಿ × 2)","und.len":"ಉದ್ದ = {v} m",
  "sw.st.bacteria":"ಒಂದು ಸೂಕ್ಷ್ಮಜೀವಿ (ಬ್ಯಾಕ್ಟೀರಿಯಾ) 2 ಆಗಿ ಒಡೆಯುತ್ತದೆ, ನಂತರ ಅವುಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಮತ್ತೆ ಒಡೆಯುತ್ತದೆ, ಹೀಗೆ ಮುಂದುವರಿಯುತ್ತದೆ. ಆರಂಭದ ಸಂಖ್ಯೆ {a}; ಇಮ್ಮಡಿಗಳ ಸಂಖ್ಯೆ {n}.",
  "sw.st.sun":"ಸೂರ್ಯ ತುಂಬಾ ದೂರದಲ್ಲಿದೆ: ಭೂಮಿಯಿಂದ ಸುಮಾರು {a} × {pw} m (ಮೀಟರ್).",
  "sw.st.virus":"ವೈರಸ್ ತುಂಬಾ ಚಿಕ್ಕದು: ಸುಮಾರು {a} × {pw} m (ಮೀಟರ್) ಅಗಲ.",
  "sw.st.storage":"ಒಂದು ಫೋನ್‌ನಲ್ಲಿ {a} × {pw} ಬೈಟ್‌ಗಳು ಹಿಡಿಸುತ್ತವೆ (ಒಂದು ಬೈಟ್ ಒಂದು ಅಕ್ಷರವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ).",
  "sw.st.piano":"ಒಂದು ಪಿಯಾನೋ ಕೀಲಿ {a} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಕಂಪನಗಳು) ಆವರ್ತನದಲ್ಲಿ ಧ್ವನಿಸುತ್ತದೆ. ಮೇಲೆ ಹೋಗುವ ಕೀಲಿಗಳ ಸಂಖ್ಯೆ {n}; ಪ್ರತಿ ಕೀಲಿ ಧ್ವನಿಯನ್ನು ಅದೇ ಸಣ್ಣ ಪ್ರಮಾಣದಿಂದ ಗುಣಿಸುತ್ತದೆ.",
  "sw.st.camera":"ಕ್ಯಾಮೆರಾ ಮಸೂರದ ಹೊಂದಾಣಿಕೆ (f-ಸಂಖ್ಯೆ) ಆರಂಭದ ಮೌಲ್ಯ {a}. ತಿರುಗಿಸುವ ಸ್ಟಾಪ್‌ಗಳ (ಕ್ಲಿಕ್‌ಗಳ) ಸಂಖ್ಯೆ {n}; ಪ್ರತಿ ಸ್ಟಾಪ್ ಅದೇ ಪ್ರಮಾಣದಿಂದ ಗುಣಿಸುತ್ತದೆ.",
  "sw.gen":"ಫಲಕ ಈಗ {a} × {pw} ಲೆಕ್ಕಹಾಕುತ್ತದೆ.",
  "sw.genK":"ಫಲಕ ಈಗ {a} × {pw} ಲೆಕ್ಕಹಾಕುತ್ತದೆ ({B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘಾತ {n}/{k}).",
  "sw.powK2":"<b>ಘಾತ</b> ಎಂದರೆ ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದು. ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತ {B} ಎಂಬ ಸಂಖ್ಯೆಯ ವರ್ಗಮೂಲದಿಂದ ಗುಣಿಸುತ್ತದೆ (ತನ್ನನ್ನು ತಾನೇ {k} ಬಾರಿ ಗುಣಿಸಿದರೆ {B} ಕೊಡುವ ಸಂಖ್ಯೆ): ಸುಮಾರು {r1}. {k} ಹಂತಗಳು ಸೇರಿ ×{B} ಮಾಡುತ್ತವೆ.",
  "sw.powK3":"<b>ಘಾತ</b> ಎಂದರೆ ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದು. ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತ {B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘನಮೂಲದಿಂದ ಗುಣಿಸುತ್ತದೆ (ತನ್ನನ್ನು ತಾನೇ {k} ಬಾರಿ ಗುಣಿಸಿದರೆ {B} ಕೊಡುವ ಸಂಖ್ಯೆ): ಸುಮಾರು {r1}. {k} ಹಂತಗಳು ಸೇರಿ ×{B} ಮಾಡುತ್ತವೆ.",
  "sw.powKn":"<b>ಘಾತ</b> ಎಂದರೆ ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದು. ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತ {B} ಎಂಬ ಸಂಖ್ಯೆಯ ಮೂಲದಿಂದ (ಮೂಲದ ಕ್ರಮ {k}) ಗುಣಿಸುತ್ತದೆ (ತನ್ನನ್ನು ತಾನೇ {k} ಬಾರಿ ಗುಣಿಸಿದರೆ {B} ಕೊಡುವ ಸಂಖ್ಯೆ): ಸುಮಾರು {r1}. {k} ಹಂತಗಳು ಸೇರಿ ×{B} ಮಾಡುತ್ತವೆ.",
  "sw.powNeg":"<b>ಘಾತ</b> ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದನ್ನು ಎಣಿಸುತ್ತದೆ. ಋಣ ಘಾತ <b>ಭಾಗಿಸುವುದನ್ನು</b> ಎಣಿಸುತ್ತದೆ: {B}{sn} ({B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘಾತ {n}) ಎಂದರೆ {B} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ {an} ಬಾರಿ ಭಾಗಿಸುವುದು.",
  "sw.pow0":"<b>ಘಾತ</b> ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದನ್ನು ಎಣಿಸುತ್ತದೆ: {B}{sn} ({B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘಾತ {n}) ಎಂದರೆ {B} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಸೊನ್ನೆ ಬಾರಿ ಗುಣಿಸುವುದು, ಆಗ 1 ಉಳಿಯುತ್ತದೆ.",
  "sw.pow1":"<b>ಘಾತ</b> ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದನ್ನು ಎಣಿಸುತ್ತದೆ: {B}{sn} ({B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘಾತ {n}) ಎಂದರೆ {B} × {B} × … (ಪ್ರತಿಗಳ ಸಂಖ್ಯೆ {an}) ಎಲ್ಲವನ್ನೂ ಗುಣಿಸುವುದು.",
  "sw.powN":"<b>ಘಾತ</b> ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದನ್ನು ಎಣಿಸುತ್ತದೆ: {B}{sn} ({B} ಎಂಬ ಸಂಖ್ಯೆಯ ಘಾತ {n}) ಎಂದರೆ {B} × {B} × … (ಪ್ರತಿಗಳ ಸಂಖ್ಯೆ {an}) ಎಲ್ಲವನ್ನೂ ಗುಣಿಸುವುದು.",
  "sw.stepK1":"ಹಂತಗಳು {an}: {B}^({n}/{k}) ≈ {bn}. ನಂತರ {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKN":"ಹಂತಗಳು {an}: {B}^({n}/{k}) ≈ {bn}. ನಂತರ {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepK1d":"ಕೆಳಗಿನ ಹಂತಗಳು {an} (ಭಾಗಿಸುತ್ತಾ): {B}^({n}/{k}) ≈ {bn}. ನಂತರ {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.stepKNd":"ಕೆಳಗಿನ ಹಂತಗಳು {an} (ಭಾಗಿಸುತ್ತಾ): {B}^({n}/{k}) ≈ {bn}. ನಂತರ {a} × {bn} ≈ <b>{v}{uu}</b>.",
  "sw.res":"{B}{sn} {e0} {bn}. ಆದ್ದರಿಂದ {a} × {bn} {e} <b>{v}{uu}</b>.",
  "sw.resBig":"{B}{sn} {e0} {bn}. ಇದನ್ನು {a} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ <b>{v}{uu}</b>.",
  "sw.lessByte":"(1 ಪೂರ್ಣ ಬೈಟ್‌ಗಿಂತ ಕಡಿಮೆ ನಿಜವಾಗಿ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ: ಋಣ ಘಾತ ಭಾಗಿಸುವುದನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.)",
  "sw.lessGerm":"(1 ಪೂರ್ಣ ಸೂಕ್ಷ್ಮಜೀವಿಗಿಂತ ಕಡಿಮೆ ನಿಜವಾಗಿ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ: ಋಣ ಘಾತ ಭಾಗಿಸುವುದನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.)",
  "sw.wholeGerm":"(ನಿಜವಾದ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಪೂರ್ಣವಾಗಿಯೇ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ಸಂಖ್ಯೆಯಿಂದ ಆರಂಭಿಸಿ.)",
  "sw.sciBig":"ಇದರಲ್ಲಿ ಸೊನ್ನೆಗಳು ತುಂಬಾ ಹೆಚ್ಚು, ಸುಲಭವಾಗಿ ಓದಲಾಗದು, ಆದ್ದರಿಂದ ಇದನ್ನು <b>ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ</b> ಬರೆಯುತ್ತೇವೆ: 1 ರಿಂದ 10 ರ ನಡುವಿನ ಒಂದು ಸಂಖ್ಯೆ, ಗುಣಿಸು 10 ರ ಒಂದು ಘಾತ: <b>{s}{uu}</b>.",
  "sw.sci":"<b>ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ</b> (1 ರಿಂದ 10 ರ ನಡುವಿನ ಒಂದು ಸಂಖ್ಯೆ, ಗುಣಿಸು 10 ರ ಒಂದು ಘಾತ) ಇದು {s}{uu}.",
  "sw.tryGen":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತವನ್ನು {k} ಹೆಚ್ಚಿಸಿ. ಉತ್ತರ {B} ಪಟ್ಟು ಆಗುತ್ತದೆ.",
  "sw.try.bacteria":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತಕ್ಕೆ 10 ಸೇರಿಸಿ. ಸಂಖ್ಯೆ ಸುಮಾರು 1,000 ಪಟ್ಟು ಆಗುತ್ತದೆ (2¹⁰ = 1,024).",
  "sw.try.sun":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತವನ್ನು 1 ಕಡಿಮೆ ಮಾಡಿ. ದೂರ 10 ಪಟ್ಟು ಚಿಕ್ಕದಾಗುತ್ತದೆ.",
  "sw.try.virus":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತವನ್ನು ಇನ್ನಷ್ಟು ಋಣವಾಗಿಸಿ. ಪ್ರತಿ ಹಂತಕ್ಕೆ ಗಾತ್ರ 10 ಪಟ್ಟು ಕುಗ್ಗುತ್ತದೆ.",
  "sw.try.storage":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತಕ್ಕೆ 10 ಸೇರಿಸಿ. ಸಂಗ್ರಹ 1,024 ಪಟ್ಟು ಆಗುತ್ತದೆ (MB ಇಂದ GB).",
  "sw.try.piano":"ಪ್ರಯತ್ನಿಸಿ: 12 ಕೀಲಿಗಳು ಮೇಲೆ ಹೋಗಿ. ಧ್ವನಿ ನಿಖರವಾಗಿ ಎರಡು ಪಟ್ಟು ಎತ್ತರವಾಗುತ್ತದೆ (ಒಂದು ಸಪ್ತಕ).",
  "sw.try.camera":"ಪ್ರಯತ್ನಿಸಿ: 2 ಸ್ಟಾಪ್ ಸೇರಿಸಿ. f-ಸಂಖ್ಯೆ ಇಮ್ಮಡಿಯಾಗುತ್ತದೆ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words; the other groups are read by parse(); expw = route boost
kw:{
  en:{law:["exponent","scientific notation","standard form","power of 10","power of ten","powers of","laws of indices","indices","to the power"],
    ex:{piano:["piano", "semitone", "keys above", "keys up", "octave"],camera:["camera", "f-stop", "f stop", "aperture", "f-number"],bacteria:["bacteria","bacterium","doubling","double every","doubles every","germs"],sun:["distance to the sun","the sun is","sun's distance","earth to the sun"],virus:["virus","nanomet"," nm "],storage:["bytes","byte","storage","kb","mb","gb"]},
    param:{n:["exponent"]},hz:["hz", "hertz"],
    mins:["min"],hrs:["hour","hr"],dbl:["doubling","times"],mil:["million"],bil:["billion"],crore:["crore"],lakh:["lakh"],thou:["thousand"],
    km:["km","kilomet"],nm:["nm","nanomet"],um:["µm","micromet","micron"],mm:["mm","millimet"],
    expw:["piano key","semitone","f-stop","rational exponent","fractional exponent","exponent","scientific notation","power of 10","power of ten","bytes","double every","doubles every","nanomet","in standard form"]},
  es:{law:["exponente","notación científica","potencia de 10","potencias de","leyes de los exponentes"],
    ex:{piano:["piano", "semitono", "teclas arriba", "octava"],camera:["cámara", "diafragma", "número f", "apertura"],bacteria:["bacteria","se duplican","duplicación","microbios"],sun:["distancia al sol","del sol","al sol"],virus:["virus","nanómetro"],storage:["bytes","memoria","almacenamiento","gb"]},
    param:{n:["exponente"]},hz:["hz", "hercio"],
    mins:["minuto"],hrs:["hora"],dbl:["duplicacion","veces"],mil:["millones","millón"],bil:["mil millones"],crore:["crore"],lakh:["lakh"],thou:["mil "],
    km:["km","kilómetro"],nm:["nm","nanómetro"],um:["µm","micrómetro","micra"],mm:["mm","milímetro"],
    expw:["exponente","notación científica","potencia de 10","bytes","se duplican","nanómetro"]},
  hi:{law:["घातांक","घात","वैज्ञानिक संकेतन","मानक रूप","10 की घात"],
    ex:{piano:["पियानो", "कुंजियाँ ऊपर", "कुंजी ऊपर", "सप्तक"],camera:["कैमरा", "कैमरे", "स्टॉप", "एपर्चर"],bacteria:["बैक्टीरिया","जीवाणु","बँटते","दोगुने"],sun:["सूर्य की दूरी","सूर्य तक","सूरज"],virus:["वायरस","विषाणु","नैनोमीटर"],storage:["बाइट","स्टोरेज","मेमोरी"]},
    param:{n:["घातांक"]},hz:["hz", "हर्ट्ज"],
    mins:["मिनट"],hrs:["घंट"],dbl:["बार"],mil:["मिलियन","दस लाख"],bil:["अरब","बिलियन"],crore:["करोड़","करोड"],lakh:["लाख"],thou:["हज़ार","हजार"],
    km:["किमी","किलोमीटर","km"],nm:["नैनोमीटर","nm"],um:["माइक्रोमीटर","µm"],mm:["मिलीमीटर","mm"],
    expw:["घातांक","वैज्ञानिक संकेतन","बाइट","नैनोमीटर","10 की घात"]},
  te:{law:["ఘాతాంక","ఘాతం","శాస్త్రీయ సంకేత","ప్రామాణిక రూప","10 ఘాత"],
    ex:{piano:["పియానో", "కీలు పైకి", "కీ పైకి", "స్థాయి"],camera:["కెమెరా", "స్టాప్", "ఎపర్చర్"],bacteria:["బ్యాక్టీరియా","సూక్ష్మజీవు","విభజన"],sun:["సూర్యునికి దూరం","సూర్యుని దూరం","సూర్యుడు"],virus:["వైరస్","నానోమీటర్"],storage:["బైట్","నిల్వ","స్టోరేజ్","మెమరీ"]},
    param:{n:["ఘాతాంకం"]},hz:["hz", "హెర్ట్జ్"],
    mins:["నిమిష"],hrs:["గంట"],dbl:["సార్లు"],mil:["మిలియన్","పది లక్షల"],bil:["బిలియన్"],crore:["కోట్ల","కోటి"],lakh:["లక్ష"],thou:["వేల","వెయ్యి"],
    km:["కి.మీ","కిలోమీటర్","km"],nm:["నానోమీటర్","nm"],um:["మైక్రోమీటర్","µm"],mm:["మిల్లీమీటర్","mm"],
    expw:["ఘాతాంక","శాస్త్రీయ సంకేత","బైట్","నానోమీటర్","ఘాతాంక రూప"]},
  ta:{law:["அடுக்கு","அறிவியல் குறியீடு","திட்ட வடிவ","10 இன் அடுக்கு"],
    ex:{piano:["பியானோ", "விசைகள் மேலே", "விசை மேலே", "எண்மம்"],camera:["கேமரா", "நிறுத்தம்", "நிறுத்தங்கள்"],bacteria:["பாக்டீரியா","நுண்ணுயிர்","இருமடங்காக"],sun:["சூரியனுக்கான தொலைவு","சூரியனுக்கு","சூரியன்"],virus:["வைரஸ்","நச்சுயிரி","நானோமீட்டர்"],storage:["பைட்","நினைவகம்","சேமிப்பகம்"]},
    param:{n:["அடுக்கு"]},hz:["hz", "ஹெர்ட்ஸ்"],
    mins:["நிமிட"],hrs:["மணி"],dbl:["முறை"],mil:["மில்லியன்","பத்து லட்சம்"],bil:["பில்லியன்"],crore:["கோடி"],lakh:["லட்சம்"],thou:["ஆயிரம்"],
    km:["கி.மீ","கிலோமீட்டர்","km"],nm:["நானோமீட்டர்","nm"],um:["மைக்ரோமீட்டர்","µm"],mm:["மில்லிமீட்டர்","mm"],
    expw:["அடுக்கு","அறிவியல் குறியீடு","பைட்","நானோமீட்டர்"]},
  kn:{law:["ಘಾತಾಂಕ","ಘಾತ","ವೈಜ್ಞಾನಿಕ ಸಂಕೇತ","ಪ್ರಮಾಣಿತ ರೂಪ","10 ರ ಘಾತ"],
    ex:{piano:["ಪಿಯಾನೋ", "ಕೀಲಿ ಮೇಲೆ", "ಕೀಲಿಗಳು ಮೇಲೆ", "ಸಪ್ತಕ"],camera:["ಕ್ಯಾಮೆರಾ", "ಸ್ಟಾಪ್", "ದ್ಯುತಿರಂಧ್ರ"],bacteria:["ಬ್ಯಾಕ್ಟೀರಿಯ","ಸೂಕ್ಷ್ಮಾಣು","ದ್ವಿಗುಣ"],sun:["ಸೂರ್ಯನಿಗೆ ದೂರ","ಸೂರ್ಯನ ದೂರ","ಸೂರ್ಯ"],virus:["ವೈರಸ್","ನ್ಯಾನೋಮೀಟರ್"],storage:["ಬೈಟ್","ಸಂಗ್ರಹ","ಸ್ಟೋರೇಜ್","ಮೆಮೊರಿ"]},
    param:{n:["ಘಾತಾಂಕ"]},hz:["hz", "ಹರ್ಟ್ಜ್"],
    mins:["ನಿಮಿಷ"],hrs:["ಗಂಟೆ"],dbl:["ಬಾರಿ"],mil:["ಮಿಲಿಯನ್","ಹತ್ತು ಲಕ್ಷ"],bil:["ಬಿಲಿಯನ್"],crore:["ಕೋಟಿ"],lakh:["ಲಕ್ಷ"],thou:["ಸಾವಿರ"],
    km:["ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್","km"],nm:["ನ್ಯಾನೋಮೀಟರ್","nm"],um:["ಮೈಕ್ರೋಮೀಟರ್","µm"],mm:["ಮಿಲಿಮೀಟರ್","mm"],
    expw:["ಘಾತಾಂಕ","ವೈಜ್ಞಾನಿಕ ಸಂಕೇತ","ಬೈಟ್","ನ್ಯಾನೋಮೀಟರ್"]}
}
});
})(window.TB);
