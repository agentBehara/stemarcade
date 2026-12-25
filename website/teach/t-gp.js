// Geometric Progressions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='gp', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const one=r=>Math.abs(r-1)<1e-9;
// example 'pond': linear recurrence uₙ₊₁ = r·uₙ + B (B = 100 restocked each year; with B = 0 it is a G.P.); limit L = B ÷ (1 − r) when −1 < r < 1
const RB=100, recOf=(a,r,n)=>{ const u=[a]; for(let i=1;i<n;i++) u.push(r*u[i-1]+RB); return {u,L:r<1?RB/(1-r):Infinity}; };
TB.topic({
id:ID, subj:'math', ord:21, short:"aₙ = a·rⁿ⁻¹",
hint:[],
// "geometric / common ratio / times the previous / each bounce": multiply each time (G.P.), not add (A.P.) or a single power (exponents)
route:[{kw:'gpw',s:8},{re:'recurrence relation|u\\s*\\(?\\s*n\\s*\\+\\s*1\\s*\\)?\\s*=|uₙ₊₁|relaci[oó]n de recurrencia|पुनरावृत्ति संबंध|పునరావృత సంబంధ|மறுநிகழ்வுத் தொடர்பு|ಪುನರಾವರ್ತನ ಸಂಬಂಧ',s:28}],
formula:'aₙ = a × rⁿ⁻¹',
params:{ a:{l:'p.a',u:'',min:0.05,max:100000,step:0.05}, r:{l:'p.r',u:'',min:0.1,max:4,step:0.05}, n:{l:'p.n',u:'',min:1,max:30,step:1} },
examples:[
  {id:'chess',set:{a:1,r:2,n:10}},
  {id:'salary',set:{a:30000,r:1.1,n:5}},
  {id:'ball',set:{a:8,r:0.6,n:6}},
  {id:'chain',set:{a:3,r:3,n:6}},
  {id:'paper',set:{a:0.1,r:2,n:8}},
  {id:'pond',set:{a:200,r:0.8,n:12}}
],
calc(p){ const n=Math.max(1,Math.round(p.n)), an=p.a*Math.pow(p.r,n-1), S=one(p.r)?n*p.a:p.a*(Math.pow(p.r,n)-1)/(p.r-1), Si=p.r<1?p.a/(1-p.r):Infinity;
  const L=[]; for(let i=0;i<Math.min(n,5);i++) L.push(fmt(p.a*Math.pow(p.r,i))); return {rc:recOf(p.a,p.r,n),n,an,S,Si,list:L.join(', ')+(n>5?', …':''),path:p.r<1?2*Si-p.a:Infinity,inc:p.a*(p.r-1)}; },
vals(p,r,ex){ const u=exT(this,ex,'u'), w=v=>fmt(v)+(u?' '+u:'');
  if(ex.id==='pond'){ const U=r.rc.u; return [['u₁',w(p.a)],[tx('rc.rule'),'uₙ₊₁ = '+fmt(p.r)+'uₙ + '+RB],[tx('v.list'),U.slice(0,5).map(v=>fmt(v,1)).join(', ')+(U.length>5?', …':'')],['u'+sub(r.n),fmt(U[r.n-1],2)+(u?' '+u:'')],['L = b ÷ (1 − a)',p.r<1?RB+' ÷ (1 − '+fmt(p.r)+') = '+fmt(r.rc.L,2):tx('rc.nolim')]]; }
  const o=[[exT(this,ex,'la')+' a',w(p.a)],[tx('p.r'),fmt(p.r)],[exT(this,ex,'ln')+' n',fmt(r.n)],[tx('v.list'),r.list],[tx('v.an')+' = a·rⁿ⁻¹',w(r.an)],[tx('v.S')+' Sₙ',w(r.S)]];
  if(p.r<1) o.push([tx('v.Si')+' S∞ = a/(1 − r)',w(r.Si)]); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const N=v=>+String(fmt(v)).replace(/,/g,''), Q=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', out=[], f=v=>fmt(v), id=ex.id, a=f(p.a), rr=f(p.r), n=r.n, u=exT(this,ex,'u'), w=v=>f(v)+(u?' '+u:'');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); "10 squares"-type counts are keys too (…1 = one, …N = more).
  const S=(k,v)=>tx('sw.'+k,v), cnt=k=>S(k+(n===1?'1':'N'),{n});
  if(id==='pond'){ const U=r.rc.u;
    out.push(p.r<=1?S('pd1s',{a,r:rr,pc:fmt(100*p.r)}):S('pd1b',{a,r:rr}));
    out.push(S('pd2',{r:rr}));
    out.push(S(n===1?'pd3one':'pd3',{a,r:rr,y2:fmt(U[1]??p.a*p.r+100,1),n,yn:fmt(U[n-1],1)}));
    out.push(p.r<1?S('pd4',{r:rr,e:Math.abs(100/(1-N(p.r))-+fmt(r.rc.L,1))<1e-9?'=':'≈',l:fmt(r.rc.L,1)}):S('pd4no',{r:rr}));
    out.push(S('pdTry')); return out; }
  out.push(id==='chess'?S('in_chess',{g:S(p.a===1?'gr1':'grN',{a}),r:rr,c:cnt('sq')}):id==='salary'?S('in_salary',{a,r:rr,pc:fmt(100*(p.r-1)),c:cnt('yr')})
    :id==='ball'?S('in_ball',{a,r:rr,c:cnt('bn')}):id==='chain'?S('in_chain',{a,r:rr,c:cnt('rd')}):id==='paper'?S('in_paper',{a,r:rr,c:cnt('st')}):S('in_def',{a,r:rr,n}));
  out.push(S('idea',{list:r.list,dot:/…$/.test(r.list)?'':'.'}));
  out.push(n===1?S('term0',{w:w(p.a)}):S(n===2?'term1':'term',{n,r:rr,k:n-1,a,dots:n-1>1?' × … ':' ',q:Q(N(p.a)*Math.pow(N(p.r),n-1),r.an),an:w(r.an)}));
  const e=Math.abs(r.S-N(r.S))<1e-9?'=':'≈';
  out.push(id==='paper'?S('sumPaper',{n,w:w(r.an),r:rr}):one(p.r)?S('sumOne',{a,n,s:w(r.S)}):p.r>1?S('sumUp',{n,e,s:w(r.S)})
    :S('sumDown',{n,e,s:w(r.S),a,r:rr,si:w(r.Si)}));
  if(id==='ball'&&p.r>=1) out.push(S('ballNo'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='pond'){ const U=r.rc.u, L=r.rc.L, q={r:fmt(p.r),pc:fmt(100*p.r),a:fmt(p.a),L:fmt(L,1),n:r.n,un:fmt(U[r.n-1],1)};
    return [tx('rc.t1',q),tx(p.r<1?'rc.t2':'rc.t2x',q),tx(p.r>=1?'rc.t3g':Math.abs(p.a-L)<0.5?'rc.t3e':p.a<L?'rc.t3u':'rc.t3d',q),tx('rc.t4'),tx('t4.pond')]; }
  const o={list:r.list,r:fmt(p.r),a:fmt(p.a),n1:r.n-1,an:fmt(r.an),S:fmt(r.S),Si:fmt(r.Si),n:r.n,path:fmt(r.path),inc:fmt(r.inc)};
  const t3=one(p.r)?'t3e':p.r>1?'t3g':'t3s', t4=ex.id==='ball'&&p.r>=1?'t4.ballx':'t4.'+ex.id;
  return [tx('t1',o),tx('t2',o),tx(t3,o),tx(t4,o),tx('t5',{a:fmt(p.a),r:fmt(p.r),b:fmt(p.a*p.r),c:fmt(p.a*p.r*p.r)})]; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='pond') return this.drawRec(c,W,H,p,r,t);
  sky(c,W,H);
  const n=r.n, ph=t>=999?1:(t%9)/9, shown=clamp(Math.floor(ph/0.7*n)+1,1,n), T=i=>p.a*Math.pow(p.r,i);
  const gx=70, gw=520, top=150, bot=480, big=Math.max(p.a,p.a*Math.pow(p.r,shown-1),1e-9), cw=gw/n, bw=Math.max(2,cw*0.7), H_=v=>v/big*(bot-top);
  c.save();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx-6,bot); c.lineTo(gx+gw+6,bot); c.stroke();
  if(ex.id==='ball'){ // bounce arcs: each arc as high as its term
    c.strokeStyle=THEME.path; c.lineWidth=2; c.setLineDash([5,5]);
    for(let i=0;i<shown;i++){ const x1=gx+i*cw, x2=x1+cw, h=H_(T(i)); c.beginPath(); c.moveTo(x1,bot); c.quadraticCurveTo((x1+x2)/2,bot-2*h,x2,bot); c.stroke(); }
    c.setLineDash([]); const k=shown-1, fr=t>=999?0.5:(ph/0.7*n)%1, x1=gx+k*cw, hb=H_(T(k)), bx=x1+cw*fr, by=bot-4*hb*fr*(1-fr);
    c.fillStyle='#ff7043'; c.beginPath(); c.arc(bx,Math.min(by,bot)-9,9,0,7); c.fill(); }
  else { for(let i=0;i<shown;i++){ const v=T(i), x=gx+i*cw+(cw-bw)/2, h=Math.max(1,H_(v));
      c.fillStyle=ex.id==='chess'?(i%2?'#f5deb3':'#c8a165'):ex.id==='salary'?'#43a047':'#7e57c2'; c.fillRect(x,bot-h,bw,h);
      if(ex.id==='salary'&&h>12){ c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=1; for(let yy=bot-6;yy>bot-h;yy-=8){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+bw,yy); c.stroke(); } } } }
  if(ex.id==='chess'){ const s=13, bx0=gx+6, by0=top-118; for(let i=0;i<8;i++) for(let j=0;j<8;j++){ const q=i*8+j; c.fillStyle=(i+j)%2?'#6d4c41':'#efe0c0'; c.fillRect(bx0+j*s,by0+i*s,s,s); if(q<shown){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(bx0+j*s+s/2,by0+i*s+s/2,3,0,7); c.fill(); } } }
  if(ex.id==='chain'){ const lv=Math.min(shown,4); for(let L=0;L<lv;L++){ const cnt=Math.min(Math.round(T(L)),27); for(let j=0;j<cnt;j++){ const xx=gx+20+(j+0.5)*(240/cnt), yy=top-110+L*26; c.fillStyle=THEME.vel; c.beginPath(); c.arc(xx,yy,Math.max(2,Math.min(6,120/cnt)),0,7); c.fill(); } } }
  const k=shown-1, xk=gx+k*cw+cw/2, ti=exT(this,ex,'ti');
  label(c,`${ti} 1: ${fmt(p.a)}`,gx+cw/2,Math.max(bot-H_(p.a)*(ex.id==='ball'?1.5:1)-18,top-8),THEME.vel,14);
  if(k>0) label(c,`${ti} ${k+1}: ${fmt(T(k))}`,xk,Math.max(bot-H_(T(k))*(ex.id==='ball'?1.5:1)-44,top-8),THEME.gold,16);
  label(c,'× '+fmt(p.r),gx+gw-10,bot+26,THEME.force,15,'right');
  const L=['a₁ = '+fmt(p.a)+',  aₙ₊₁ = '+fmt(p.r)+' × aₙ','aₙ = a × rⁿ⁻¹',`a${sub(n)} = ${fmt(p.a)} × ${fmt(p.r)}${sup(n-1)} = ${fmt(r.an)}`];
  if(one(p.r)) L.push(`r = 1: Sₙ = n × a = ${fmt(r.S)}`); else L.push(p.r>1?'Sₙ = a(rⁿ − 1)/(r − 1)':'Sₙ = a(1 − rⁿ)/(1 − r)',`S${sub(n)} = ${fmt(r.S)}`);
  if(p.r<1) L.push(`S∞ = ${fmt(p.a)}/(1 − ${fmt(p.r)}) = ${fmt(r.Si)}`);
  readout(c,L,W-330,24);
  c.restore();
},
drawRec(c,W,H,p,r,t){ sky(c,W,H); const U=r.rc.u, L=r.rc.L, n=r.n, fin=t>=999, sh=fin?n:Math.min(n,1+Math.floor((t%8)/6*n)), x0=70, x1=600, y0=80, y1=460;
  const hi=Math.max(...U,isFinite(L)?L:0)*1.12||1, X=i=>x0+(i+0.5)/n*(x1-x0), Y=v=>y1-v/hi*(y1-y0);
  c.fillStyle=THEME.panel; c.fillRect(x0,y0,x1-x0,y1-y0); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0,y1); c.lineTo(x1,y1); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; for(let i=0;i<n;i+=Math.ceil(n/12)) c.fillText(String(i+1),X(i),y1+16);
  if(isFinite(L)&&L<hi){ c.strokeStyle=THEME.good; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(x0,Y(L)); c.lineTo(x1,Y(L)); c.stroke(); c.setLineDash([]); label(c,'L = '+fmt(L,1),x1-60,Y(L)-16,THEME.good,14); }
  const bw=Math.min(30,(x1-x0)/n*0.6);
  for(let i=0;i<sh;i++){ c.fillStyle=i===sh-1?THEME.gold:'rgba(79,195,247,0.75)'; c.fillRect(X(i)-bw/2,Y(U[i]),bw,y1-Y(U[i]));
    if(i>0&&i<sh){ c.strokeStyle=THEME.fric; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(i-1)+bw/2,Y(U[i-1])); c.lineTo(X(i)-bw/2,Y(U[i])); c.stroke(); } }
  label(c,'u'+sub(sh)+' = '+fmt(U[sh-1],1),X(sh-1),Y(U[sh-1])-18,THEME.gold,13);
  label(c,'🐟 '+tx('rc.title'),x0+180,36,THEME.gold,16); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText('n',x1+14,y1+4);
  // the step: × r, then + 100
  const k=sh-1, prev=k>0?U[k-1]:null;
  readout(c,['uₙ₊₁ = '+fmt(p.r)+' uₙ + '+RB,'u₁ = '+fmt(p.a),...(prev!=null?['u'+sub(k+1)+' = '+fmt(p.r)+' × '+fmt(prev,1)+' + '+RB+' = '+fmt(U[k],1)]:[]),p.r<1?'L = '+RB+' ÷ (1 − '+fmt(p.r)+') = '+fmt(L,1):tx('rc.nolim'),tx(p.r>=1?'rc.grow':p.a<L?'rc.up':'rc.down')],620,90);
  for(let i=0;i<6;i++){ const fx=700+((i*53+t*30)%200), fy=380+20*Math.sin(i*1.7+t); c.save(); c.font='24px '+CF; c.textAlign='center'; c.fillText('🐟',fx,fy); c.restore(); }
  c.fillStyle='rgba(79,195,247,0.25)'; rr(c,640,340,300,120,30); c.fill(); },
problems(p,r,ex){
  if(ex.id==='pond'){ const U=r.rc.u, L=r.rc.L;
    const cur={from:true,q:tx('rc.q1',{a:fmt(p.a),r:fmt(p.r)}),steps:[1,2,3].map(i=>`u${sub(i+1)} = ${fmt(p.r)} × ${fmt(U[i-1]!==undefined?U[i-1]:recOf(p.a,p.r,4).u[i-1],2)} + ${RB} = ${fmt(recOf(p.a,p.r,4).u[i],2)}`),ans:p.r<1?'L = '+fmt(L,2):tx('rc.nolim')};
    const a2=pick([0.5,0.6,0.75,0.9]), b2=pick([12,30,45,60]), L2=b2/(1-a2);
    const q2={q:tx('rc.q2',{a:a2,b:b2}),steps:[tx('rc.s2',{a:a2}),`L = ${a2}L + ${b2} ⇒ L = ${b2} ÷ (1 − ${a2}) = ${fmt(L2,2)}`],ans:'L = '+fmt(L2,2)};
    const a3=pick([2,3,0.5]), b3=pick([1,4,-2,6]), u1=pick([2,4,8]), u2=a3*u1+b3, u3=a3*u2+b3;
    const q3={q:tx('rc.q3',{u1,u2:fmt(u2),u3:fmt(u3)}),steps:[`${fmt(u2)} = ${u1}a + b,  ${fmt(u3)} = ${fmt(u2)}a + b`,`${fmt(u3-u2)} = ${fmt(u2-u1)}a ⇒ a = ${fmt(a3)}, b = ${fmt(b3)}`],ans:`a = ${fmt(a3)}, b = ${fmt(b3)}`};
    const a4=pick([0.7,0.8]), b4=pick([20,40]), L4=b4/(1-a4), t4=Math.round(L4*0.9), u4=[0]; while(u4[u4.length-1]<t4&&u4.length<60) u4.push(a4*u4[u4.length-1]+b4);
    const q4={q:tx('rc.q4',{a:a4,b:b4,t:t4}),steps:[u4.slice(1,5).map(v=>fmt(v,1)).join(', ')+', …',tx('rc.s4',{n:u4.length-1,v:fmt(u4[u4.length-1],1)})],ans:'n = '+(u4.length-1)};
    return [cur,q2,q3,q4]; }
  const st=[`a${sub(r.n)} = ${fmt(p.a)} × ${fmt(p.r)}${sup(r.n-1)} = ${fmt(r.an)}`];
  if(one(p.r)) st.push(`r = 1 → S${sub(r.n)} = ${r.n} × ${fmt(p.a)} = ${fmt(r.S)}`);
  else st.push(`S${sub(r.n)} = ${fmt(p.a)} × (${fmt(p.r)}${sup(r.n)} − 1) ÷ (${fmt(p.r)} − 1) = ${fmt(r.S)}`);
  if(p.r<1) st.push(`S∞ = ${fmt(p.a)} ÷ (1 − ${fmt(p.r)}) = ${fmt(r.Si)}`);
  const cur={from:true,q:tx('q1',{a:fmt(p.a),r:fmt(p.r),n:r.n}),steps:st,ans:`a${sub(r.n)} = ${fmt(r.an)}, S${sub(r.n)} = ${fmt(r.S)}`};
  const a2=pick([2,3,5]), r2=pick([2,3]), k2=pick([5,6,7]), v2=a2*Math.pow(r2,k2-1);
  const q2={q:tx('q2',{k:k2,t1:a2,t2:a2*r2,t3:a2*r2*r2}),steps:[`r = ${a2*r2} ÷ ${a2} = ${r2}`,`a${sub(k2)} = ${a2} × ${r2}${sup(k2-1)} = ${fmt(v2)}`],ans:`a${sub(k2)} = ${fmt(v2)}`};
  const a3=pick([1,2,3,4]), r3=pick([2,3]), n3=pick([5,6,7,8]), S3=a3*(Math.pow(r3,n3)-1)/(r3-1);
  const q3={q:tx('q3',{n:n3,t1:a3,t2:a3*r3,t3:a3*r3*r3}),steps:[`r = ${r3}`,`S${sub(n3)} = ${a3} × (${r3}${sup(n3)} − 1) ÷ (${r3} − 1) = ${fmt(S3)}`],ans:`S${sub(n3)} = ${fmt(S3)}`};
  const h4=pick([10,20,25]), p4=pick([50,80]), k4=pick([2,3,4]), v4=h4*Math.pow(p4/100,k4);
  const q4={q:tx('q4',{h:h4,p:p4,k:k4}),steps:[tx('s4a',{p:p4,r:fmt(p4/100)}),`${h4} × ${fmt(p4/100)}${sup(k4)} = ${fmt(v4)} m`],ans:`${fmt(v4)} m`};
  const a5=pick([2,3,5]), r5=pick([2,3,4]);
  const q5={q:tx('q5',{a:a5,r:r5}),steps:[`a₂ = ${r5} × ${a5} = ${a5*r5}`,`a₃ = ${r5} × ${a5*r5} = ${a5*r5*r5}`,`a₄ = ${r5} × ${a5*r5*r5} = ${a5*r5**3}`],ans:`${a5}, ${a5*r5}, ${a5*r5*r5}, ${a5*r5**3}; aₙ = ${a5} × ${r5}ⁿ⁻¹`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ if(x.ex&&x.ex.id==='pond'){ const low=x.raw.toLowerCase(), m=low.match(/=\s*(\d*\.\d+|\d+)\s*[u×x*]/); if(m){ setP('r',+m[1]); nums.forEach(n=>{ if(Math.abs(n.v-+m[1])<1e-9) n.kind='used'; }); }
    const v=nums.filter(n=>!n.kind&&n.v>1&&n.v!==RB); if(v[0]){ setP('a',v[0].v); v[0].kind='used'; } if(v[1]&&Number.isInteger(v[1].v)&&v[1].v<=30){ setP('n',v[1].v); v[1].kind='used'; } nums.forEach(n=>{ if(!n.kind) n.kind='used'; }); return; }
  if(x.ex&&x.ex.id==='paper'){ const v=nums.filter(n=>n.v>0); v.forEach(n=>{ if(!n.kind) n.kind='used'; }); if(v[0]) setP('a',v[0].v); if(v[1]) setP('n',v[1].v); return; }
  const K=x.KW, low=x.raw.toLowerCase(), got={};
  let s=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  const set=(k,v)=>{ if(got[k]) return; setP(k,v); got[k]=v; };
  const ball=x.ex&&x.ex.id==='ball';
  nums.forEach(n=>{ const cl=clause(n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart();
    if(aft.startsWith('%')||(K.pct||[]).some(w=>aft.startsWith(w))){ n.kind='used'; set('r',ball||x.has(cl,K.ofw)?n.v/100:x.has(cl,K.neg)?1-n.v/100:1+n.v/100); return; }
    if(x.has(cl,K.rw)){ n.kind='used'; set('r',n.v); return; }
    if(x.has(cl,K.first)){ n.kind='used'; set('a',n.v); return; }
    if(x.has(cl,K.nw)){ n.kind='used'; set('n',n.v); return; } });
  if(!got.r){ if(x.has(q,K.dbl)) set('r',2); else if(x.has(q,K.tri)) set('r',3); else if(x.has(q,K.half)) set('r',0.5); }
  if(!got.a&&got.r&&x.ex&&x.ex.id==='chain') setP('a',got.r,tx('und.a',{a:fmt(got.r)})); },
tests:[
  ["en","recurrence relation u(n+1) = 0.8u(n) + 100: a fish pond starts with 200 fish, find the limit","pond",{"r":0.8,"a":200}],
  ["es","relación de recurrencia: un estanque con 300 peces, cada año queda el 0.7 y se añaden 100","pond",{"a":300}],
  ["hi","पुनरावृत्ति संबंध: मछली तालाब में 200 मछलियाँ, हर साल 100 डाली जाती हैं, सीमा","pond",{"a":200}],
  ["te","పునరావృత సంబంధం: చేపల చెరువులో 200 చేపలు, ఏటా 100 చేర్చుతారు, పరిమితి","pond",{"a":200}],
  ["ta","மறுநிகழ்வுத் தொடர்பு: மீன் குளத்தில் 200 மீன்கள், ஆண்டுதோறும் 100 சேர்க்கப்படும், எல்லை","pond",{"a":200}],
  ["kn","ಪುನರಾವರ್ತನ ಸಂಬಂಧ: ಮೀನಿನ ಕೊಳದಲ್ಲಿ 200 ಮೀನುಗಳು, ಪ್ರತಿ ವರ್ಷ 100 ಸೇರಿಸುತ್ತಾರೆ, ಮಿತಿ","pond",{"a":200}],
  ["en","chessboard: 1 grain on the first square, doubling on each square, 10 squares","chess",{"a":1,"r":2,"n":10}],
  ["en","salary starts at 30000 and rises 10 % every year: total pay over 5 years","salary",{"a":30000,"r":1.1,"n":5}],
  ["en","a ball dropped from 8 m bounces back to 60 % of its height each time, 6 bounces","ball",{"a":8,"r":0.6,"n":6}],
  ["en","chain message: each person forwards it to 3 friends, 6 rounds","chain",{"a":3,"r":3,"n":6}],
  ["en","geometric progression with first term 5 and common ratio 2, 8 terms","chain",{"a":5,"r":2,"n":8}],
  ["es","sueldo inicial de 30000 que sube un 10 % cada año, durante 5 años","salary",{"a":30000,"r":1.1,"n":5}],
  ["es","tablero de ajedrez: 1 grano en la primera casilla, el doble en cada casilla, 12 casillas","chess",{"a":1,"r":2,"n":12}],
  ["hi","शतरंज की बिसात: पहले खाने पर 1 दाना, हर खाने पर दोगुना, 12 खाने","chess",{"a":1,"r":2,"n":12}],
  ["hi","वेतन पहले साल 30000, हर साल 10 प्रतिशत बढ़ता है, 5 साल","salary",{"a":30000,"r":1.1,"n":5}],
  ["te","బంతి 8 మీటర్ల ఎత్తు నుంచి పడి, ప్రతిసారి 60 % ఎత్తుకు ఎగురుతుంది, 6 సార్లు","ball",{"a":8,"r":0.6,"n":6}],
  ["te","గుణశ్రేఢి: మొదటి పదం 2, సామాన్య నిష్పత్తి 3, 6 పదాలు","ball",{"a":2,"r":3,"n":6}],
  ["ta","சங்கிலிச் செய்தி: ஒவ்வொருவரும் 3 நண்பர்களுக்கு அனுப்புகிறார்கள், 5 சுற்றுகள்","chain",{"a":3,"r":3,"n":5}],
  ["ta","சம்பளம் முதல் ஆண்டு 30000, ஒவ்வொரு ஆண்டும் 10 % உயர்வு, 5 ஆண்டுகள்","salary",{"a":30000,"r":1.1,"n":5}],
  ["kn","ಚದುರಂಗ ಫಲಕ: ಮೊದಲ ಚೌಕದಲ್ಲಿ 1 ಕಾಳು, ಪ್ರತಿ ಚೌಕಕ್ಕೆ ಎರಡರಷ್ಟು, 10 ಚೌಕಗಳು","chess",{"a":1,"r":2,"n":10}],
  ["kn","ಚೆಂಡು 8 ಮೀಟರ್ ಎತ್ತರದಿಂದ ಬಿದ್ದು ಪ್ರತಿ ಬಾರಿ 60 % ಎತ್ತರಕ್ಕೆ ಪುಟಿಯುತ್ತದೆ, 6 ಪುಟಿತಗಳು","ball",{"a":8,"r":0.6,"n":6}],
  ["en","fold a sheet of paper 0.1 mm thick 8 times: thickness doubles each fold","paper",{"a":0.1,"r":2,"n":8}],
  ["es","doblar una hoja de papel de 0.1 mm 8 veces: el grosor se duplica","paper",{"a":0.1,"n":8}],
  ["hi","0.1 mm मोटा कागज़ 8 बार मोड़ना: हर मोड़ पर मोटाई दोगुनी","paper",{"a":0.1,"n":8}],
  ["te","0.1 mm మందం కాగితాన్ని 8 సార్లు మడవడం: ప్రతి మడతకు మందం రెట్టింపు","paper",{"a":0.1,"n":8}],
  ["ta","0.1 mm தடிமன் காகிதத்தை 8 முறை மடித்தல்: ஒவ்வொரு மடிப்பிலும் தடிமன் இருமடங்கு","paper",{"a":0.1,"n":8}],
  ["kn","0.1 mm ದಪ್ಪದ ಕಾಗದವನ್ನು 8 ಬಾರಿ ಮಡಚುವುದು: ಪ್ರತಿ ಮಡಿಕೆಗೆ ದಪ್ಪ ಎರಡರಷ್ಟು","paper",{"a":0.1,"n":8}]
],
i18n:{
 en:{
   "sw.pd1s":"A pond starts with {a} fish. Each year the fish are multiplied by {r} ({pc}% survive), then 100 new fish are added.","sw.pd1b":"A pond starts with {a} fish. Each year the fish are multiplied by {r} (more than all of them: they breed), then 100 new fish are added.","sw.pd2":"A <b>recurrence</b> is a rule that makes each year from the year before: next = this year × {r} + 100.","sw.pd3":"Year 2: {a} × {r} + 100 = {y2}. After {n} years: about <b>{yn}</b> fish.","sw.pd3one":"Year 2: {a} × {r} + 100 = {y2}. After {n} year: about <b>{yn}</b> fish.","sw.pd4":"The numbers settle toward a <b>limit</b>: 100 ÷ (1 − {r}) {e} {l} fish, where the fish lost each year equal the 100 added.","sw.pd4no":"With {r} or more surviving, the pond <b>never settles</b>: the fish keep growing.","sw.pdTry":"Try it: change the survival ratio r and watch the line level off at a new height.","sw.gr1":"{a} grain","sw.grN":"{a} grains","sw.sq1":"{n} square","sw.sqN":"{n} squares","sw.yr1":"{n} year","sw.yrN":"{n} years","sw.bn1":"{n} bounce","sw.bnN":"{n} bounces","sw.rd1":"{n} round","sw.rdN":"{n} rounds","sw.st1":"{n} step","sw.stN":"{n} steps","sw.in_chess":"Put {g} of rice on the first chess square, then multiply by {r} on each next square, for {c}.","sw.in_salary":"A job pays {a} in year 1, and the pay is multiplied by {r} each year (a {pc}% rise), for {c}.","sw.in_ball":"A ball is dropped from {a} m. Each bounce reaches {r} times the height before, for {c}.","sw.in_chain":"{a} people get a chain message, and each round {r} times as many get it, for {c}.","sw.in_paper":"A sheet of paper is {a} mm thick. Each fold multiplies the thickness by {r}, for {c}.","sw.in_def":"Start at {a}, multiply by {r} each step, for {n} steps.","sw.idea":"Multiplying by the <b>same number</b> each step makes a <b>geometric progression</b> (a multiply pattern): {list}{dot}","sw.term0":"Term 1 is just the start: {w}.","sw.term1":"Term {n}: start × {r}, {k} time: {a} × {r}{dots}{q} <b>{an}</b>.","sw.term":"Term {n}: start × {r}, {k} times: {a} × {r}{dots}{q} <b>{an}</b>.","sw.sumPaper":"After {n} steps the paper is {w} thick: each step multiplies it by {r}.","sw.sumOne":"With ratio 1 nothing changes: every term is {a}, so the total is {n} × {a} = {s}.","sw.sumUp":"All {n} added: {e} <b>{s}</b>. With a ratio above 1 the numbers grow faster and faster.","sw.sumDown":"All {n} added: {e} <b>{s}</b>. With a ratio below 1 the terms shrink, and the total can never pass {a} ÷ (1 − {r}) ≈ {si}.","sw.ballNo":"A real ball can never bounce higher than it fell: that would need extra energy.","sw.try":"Try it: change the ratio r above and below 1 and watch the bars shoot up or shrink away.",
  "ex.pond":"🐟 Fish pond: recurrence uₙ₊₁ = a·uₙ + b","pond.la":"fish at the start","pond.ln":"years","pond.u":"fish","pond.ti":"year","rc.rule":"rule","rc.nolim":"no limit: a ≥ 1","rc.title":"recurrence relation and its limit","rc.grow":"a ≥ 1: the terms keep growing","rc.up":"increases towards L","rc.down":"decreases towards L","rc.t1":"Each year {pc} % of the fish survive (× {r}) and 100 are put in: uₙ₊₁ = {r}uₙ + 100, starting from u₁ = {a}. After {n} years there are {un}.","rc.t2":"Because −1 < {r} < 1 the sequence has a limit L, where L = {r}L + 100, so L = 100 ÷ (1 − {r}) = {L}.","rc.t2x":"With a = {r} ≥ 1 no limit exists: every year adds more than is lost.","rc.t3u":"u₁ = {a} is below L = {L}, so the terms increase towards it, each gap shrinking by × {r}.","rc.t3d":"u₁ = {a} is above L = {L}, so the terms decrease towards it, each gap shrinking by × {r}.","rc.t3e":"u₁ = {a} equals the limit: the sequence stays constant.","rc.t3g":"The terms grow without bound.","rc.t4":"With b = 0 this is a geometric sequence; with a = 1 it is arithmetic. A linear recurrence mixes both.","t4.pond":"Fish farms, medicine doses taken every day and loan repayments all follow uₙ₊₁ = a·uₙ + b.","rc.q1":"On the board: u₁ = {a} and uₙ₊₁ = {r}uₙ + 100. Find u₂, u₃, u₄ and the limit.","rc.q2":"A sequence has uₙ₊₁ = {a}uₙ + {b}. Explain why it has a limit and find it.","rc.s2":"−1 < {a} < 1, so a limit exists","rc.q3":"A sequence uₙ₊₁ = a·uₙ + b has u₁ = {u1}, u₂ = {u2}, u₃ = {u3}. Find a and b.","rc.q4":"uₙ₊₁ = {a}uₙ + {b} with u₀ = 0. After how many steps does uₙ first reach {t}?","rc.s4":"term {n} is {v}",
  "name":"Geometric Progressions",
  "fsub":"a = first term, r = common ratio; Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1; if r < 1 the sum to infinity is S∞ = a/(1 − r)",
  "idea":"In a G.P. each term is the one before multiplied by the same number r. It grows fast when r > 1 and shrinks towards zero when r < 1.",
  "p.a":"a: first term","p.r":"r: common ratio","p.n":"n: number of terms",
  "ex.chess":"♟️ Rice grains on a chessboard","ex.salary":"💼 Salary with a fixed % rise","ex.ball":"⚽ Bouncing ball heights","ex.chain":"📱 Chain message",
  "chess.la":"grains on square 1","chess.ln":"squares","chess.u":"grains","chess.ti":"square",
  "salary.la":"pay in year 1","salary.ln":"years","salary.u":"","salary.ti":"year",
  "ball.la":"first height","ball.ln":"bounces","ball.u":"m","ball.ti":"bounce",
  "chain.la":"people in round 1","chain.ln":"rounds","chain.u":"people","chain.ti":"round",
  "v.list":"the terms","v.an":"term number n","v.S":"sum of n terms","v.Si":"sum to infinity",
  "t1":"The terms go {list}: each is the one before × {r}.",
  "t2":"Term number {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}.",
  "t3g":"Sum of {n} terms: Sₙ = a(rⁿ − 1)/(r − 1) = {S}. With r > 1 the terms keep getting bigger.",
  "t3s":"Sum of {n} terms: Sₙ = a(1 − rⁿ)/(1 − r) = {S}. With r < 1 the sum never passes a/(1 − r) = {Si}.",
  "t3e":"r = 1: every term is the same, so Sₙ = n × a = {S}.",
  "t4.chess":"Story: the inventor of chess asked for 1 grain on square 1, 2 on square 2, 4 on square 3 … All 64 squares would need 2⁶⁴ − 1 grains: more rice than the world grows.",
  "t4.salary":"Ask: a fixed rise of {inc} every year is an A.P.; a fixed % rise is a G.P. Which pays more after many years, and why?",
  "t4.ball":"Ask: the ball goes up and down, so its total path is about 2 × S∞ − a = {path} m. Why does it stop at all?",
  "t4.ballx":"With r ≥ 1 a ball would bounce as high or higher every time: impossible. Real balls have r < 1.",
  "t4.chain":"Ask: in round {n} alone {an} people get the message. Why do rumours and chain messages spread so fast?",
  "q1":"On the board: first term a = {a}, common ratio r = {r}. Find term number {n} and the sum of the first {n} terms.",
  "q2":"Find term number {k} of the G.P. {t1}, {t2}, {t3}, …",
  "q3":"Find the sum of the first {n} terms of the G.P. {t1}, {t2}, {t3}, …",
  "q4":"A ball is dropped from {h} m and each bounce reaches {p} % of the height before. How high does it rise after bounce number {k}?",
  "s4a":"Each bounce: × {p}/100 = × {r}",
  "und.a":"first term a = {a}",
  "ex.paper":"📄 Folding paper: doubling",
  "paper.la":"thickness at the start",
  "paper.ln":"layers counted",
  "paper.u":"mm",
  "paper.ti":"fold",
  "t4.paper":"Each fold doubles the thickness: after 7 folds a 0.1 mm sheet is 128 layers, about 1.3 cm thick. That is why paper is so hard to fold more than 7 times.",
  "t5":"Recursive rule: start at a₁ = {a}, then multiply by {r} each time: {a}, {b}, {c}, … The explicit rule aₙ = a × rⁿ⁻¹ jumps straight to any term.",
  "q5":"A sequence starts at a₁ = {a} and aₙ₊₁ = {r} × aₙ. Write the first four terms and the rule for aₙ."
 },
 es:{
   "sw.pd1s":"Un estanque empieza con {a} peces. Cada año los peces se multiplican por {r} (sobrevive el {pc}%), y luego se añaden 100 peces nuevos.","sw.pd1b":"Un estanque empieza con {a} peces. Cada año los peces se multiplican por {r} (más que todos ellos: se reproducen), y luego se añaden 100 peces nuevos.","sw.pd2":"Una <b>recurrencia</b> es una regla que obtiene cada año a partir del año anterior: siguiente = este año × {r} + 100.","sw.pd3":"Año 2: {a} × {r} + 100 = {y2}. Después de {n} años: unos <b>{yn}</b> peces.","sw.pd3one":"Año 2: {a} × {r} + 100 = {y2}. Después de {n} año: unos <b>{yn}</b> peces.","sw.pd4":"Las cifras se acercan a un <b>límite</b>: 100 ÷ (1 − {r}) {e} {l} peces, donde los peces perdidos cada año igualan a los 100 añadidos.","sw.pd4no":"Si sobrevive {r} o más, el estanque <b>nunca se estabiliza</b>: los peces siguen aumentando.","sw.pdTry":"Pruébalo: cambia la razón de supervivencia r y mira cómo la línea se estabiliza a una nueva altura.","sw.gr1":"{a} grano","sw.grN":"{a} granos","sw.sq1":"{n} casilla","sw.sqN":"{n} casillas","sw.yr1":"{n} año","sw.yrN":"{n} años","sw.bn1":"{n} bote","sw.bnN":"{n} botes","sw.rd1":"{n} ronda","sw.rdN":"{n} rondas","sw.st1":"{n} paso","sw.stN":"{n} pasos","sw.in_chess":"Pon {g} de arroz en la primera casilla del tablero de ajedrez y multiplica por {r} en cada casilla siguiente, durante {c}.","sw.in_salary":"Un trabajo paga {a} el año 1, y el sueldo se multiplica por {r} cada año (una subida del {pc}%), durante {c}.","sw.in_ball":"Se deja caer una pelota desde {a} m. Cada bote alcanza {r} veces la altura anterior, durante {c}.","sw.in_chain":"{a} personas reciben un mensaje en cadena, y en cada ronda lo reciben {r} veces más personas, durante {c}.","sw.in_paper":"Una hoja de papel mide {a} mm de grosor. Cada doblez multiplica el grosor por {r}, durante {c}.","sw.in_def":"Empieza en {a} y multiplica por {r} en cada paso, durante {n} pasos.","sw.idea":"Multiplicar por el <b>mismo número</b> en cada paso da una <b>progresión geométrica</b> (un patrón de multiplicar): {list}{dot}","sw.term0":"El término 1 es solo el inicio: {w}.","sw.term1":"Término {n}: inicio × {r}, {k} vez: {a} × {r}{dots}{q} <b>{an}</b>.","sw.term":"Término {n}: inicio × {r}, {k} veces: {a} × {r}{dots}{q} <b>{an}</b>.","sw.sumPaper":"Después de {n} pasos el papel mide {w} de grosor: cada paso lo multiplica por {r}.","sw.sumOne":"Con razón 1 nada cambia: todos los términos valen {a}, así que el total es {n} × {a} = {s}.","sw.sumUp":"Los {n} sumados: {e} <b>{s}</b>. Con una razón mayor que 1, las cifras crecen cada vez más rápido.","sw.sumDown":"Los {n} sumados: {e} <b>{s}</b>. Con una razón menor que 1, los términos se encogen, y el total nunca puede pasar de {a} ÷ (1 − {r}) ≈ {si}.","sw.ballNo":"Una pelota real nunca puede botar más alto de lo que cayó: necesitaría energía extra.","sw.try":"Pruébalo: cambia la razón r por encima y por debajo de 1 y mira cómo las barras se disparan o se encogen.",
  "ex.pond":"🐟 Estanque de peces: recurrencia uₙ₊₁ = a·uₙ + b","pond.la":"peces al inicio","pond.ln":"años","pond.u":"peces","pond.ti":"año","rc.rule":"regla","rc.nolim":"sin límite: a ≥ 1","rc.title":"relación de recurrencia y su límite","rc.grow":"a ≥ 1: los términos no paran de crecer","rc.up":"crece hacia L","rc.down":"decrece hacia L","rc.t1":"Cada año sobrevive el {pc} % de los peces (× {r}) y se echan 100: uₙ₊₁ = {r}uₙ + 100, empezando en u₁ = {a}. Tras {n} años hay {un}.","rc.t2":"Como −1 < {r} < 1, la sucesión tiene límite L, con L = {r}L + 100, así que L = 100 ÷ (1 − {r}) = {L}.","rc.t2x":"Con a = {r} ≥ 1 no hay límite: cada año se añade más de lo que se pierde.","rc.t3u":"u₁ = {a} está por debajo de L = {L}, así que los términos crecen hacia él y cada distancia se multiplica por {r}.","rc.t3d":"u₁ = {a} está por encima de L = {L}, así que los términos decrecen hacia él y cada distancia se multiplica por {r}.","rc.t3e":"u₁ = {a} es igual al límite: la sucesión es constante.","rc.t3g":"Los términos crecen sin límite.","rc.t4":"Con b = 0 es una progresión geométrica; con a = 1 es aritmética. Una recurrencia lineal mezcla las dos.","t4.pond":"Las piscifactorías, las dosis diarias de un medicamento y la devolución de préstamos siguen uₙ₊₁ = a·uₙ + b.","rc.q1":"En la pizarra: u₁ = {a} y uₙ₊₁ = {r}uₙ + 100. Halla u₂, u₃, u₄ y el límite.","rc.q2":"Una sucesión cumple uₙ₊₁ = {a}uₙ + {b}. Explica por qué tiene límite y hállalo.","rc.s2":"−1 < {a} < 1, así que existe el límite","rc.q3":"Una sucesión uₙ₊₁ = a·uₙ + b tiene u₁ = {u1}, u₂ = {u2}, u₃ = {u3}. Halla a y b.","rc.q4":"uₙ₊₁ = {a}uₙ + {b} con u₀ = 0. ¿Tras cuántos pasos llega uₙ por primera vez a {t}?","rc.s4":"el término {n} vale {v}",
  "name":"Progresiones geométricas",
  "fsub":"a = primer término, r = razón común; Sₙ = a(rⁿ − 1)/(r − 1) si r ≠ 1; si r < 1 la suma infinita es S∞ = a/(1 − r)",
  "idea":"En una progresión geométrica cada término es el anterior multiplicado por el mismo número r. Crece muy rápido si r > 1 y se acerca a cero si r < 1.",
  "p.a":"a: primer término","p.r":"r: razón común","p.n":"n: número de términos",
  "ex.chess":"♟️ Granos de arroz en un tablero de ajedrez","ex.salary":"💼 Sueldo con aumento fijo en %","ex.ball":"⚽ Alturas de una pelota que rebota","ex.chain":"📱 Mensaje en cadena",
  "chess.la":"granos en la casilla 1","chess.ln":"casillas","chess.u":"granos","chess.ti":"casilla",
  "salary.la":"sueldo del año 1","salary.ln":"años","salary.u":"","salary.ti":"año",
  "ball.la":"primera altura","ball.ln":"rebotes","ball.u":"m","ball.ti":"rebote",
  "chain.la":"personas en la ronda 1","chain.ln":"rondas","chain.u":"personas","chain.ti":"ronda",
  "v.list":"los términos","v.an":"término número n","v.S":"suma de n términos","v.Si":"suma infinita",
  "t1":"Los términos van {list}: cada uno es el anterior × {r}.",
  "t2":"Término número {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}.",
  "t3g":"Suma de {n} términos: Sₙ = a(rⁿ − 1)/(r − 1) = {S}. Con r > 1 los términos crecen cada vez más.",
  "t3s":"Suma de {n} términos: Sₙ = a(1 − rⁿ)/(1 − r) = {S}. Con r < 1 la suma nunca pasa de a/(1 − r) = {Si}.",
  "t3e":"r = 1: todos los términos son iguales, así que Sₙ = n × a = {S}.",
  "t4.chess":"Historia: el inventor del ajedrez pidió 1 grano en la casilla 1, 2 en la 2, 4 en la 3… Las 64 casillas necesitarían 2⁶⁴ − 1 granos: más arroz del que produce el mundo.",
  "t4.salary":"Pregunta: un aumento fijo de {inc} cada año es una progresión aritmética; un aumento fijo en % es geométrica. ¿Cuál paga más tras muchos años y por qué?",
  "t4.ball":"Pregunta: la pelota sube y baja, así que su recorrido total es cerca de 2 × S∞ − a = {path} m. ¿Por qué llega a pararse?",
  "t4.ballx":"Con r ≥ 1 la pelota rebotaría igual o más alto cada vez: imposible. Las pelotas reales tienen r < 1.",
  "t4.chain":"Pregunta: solo en la ronda {n} reciben el mensaje {an} personas. ¿Por qué los rumores y las cadenas se extienden tan rápido?",
  "q1":"En la pizarra: primer término a = {a}, razón común r = {r}. Halla el término número {n} y la suma de los primeros {n} términos.",
  "q2":"Halla el término número {k} de la progresión geométrica {t1}, {t2}, {t3}, …",
  "q3":"Halla la suma de los primeros {n} términos de la progresión geométrica {t1}, {t2}, {t3}, …",
  "q4":"Se deja caer una pelota desde {h} m y cada rebote alcanza el {p} % de la altura anterior. ¿Qué altura alcanza tras el rebote número {k}?",
  "s4a":"Cada rebote: × {p}/100 = × {r}",
  "und.a":"primer término a = {a}",
  "ex.paper":"📄 Doblar papel: duplicar",
  "paper.la":"grosor al inicio",
  "paper.ln":"capas contadas",
  "paper.u":"mm",
  "paper.ti":"doblez",
  "t4.paper":"Cada doblez duplica el grosor: tras 7 dobleces una hoja de 0.1 mm tiene 128 capas, unos 1.3 cm. Por eso cuesta tanto doblar un papel más de 7 veces.",
  "t5":"Regla recursiva: empieza en a₁ = {a} y multiplica por {r} cada vez: {a}, {b}, {c}, … La regla explícita aₙ = a × rⁿ⁻¹ salta directo a cualquier término.",
  "q5":"Una sucesión empieza en a₁ = {a} y aₙ₊₁ = {r} × aₙ. Escribe los cuatro primeros términos y la regla de aₙ."
 },
 hi:{
   "sw.pd1s":"एक तालाब में शुरू में {a} मछलियाँ हैं। हर साल मछलियाँ {r} से गुणा होती हैं ({pc}% बचती हैं), फिर 100 नई मछलियाँ डाली जाती हैं।","sw.pd1b":"एक तालाब में शुरू में {a} मछलियाँ हैं। हर साल मछलियाँ {r} से गुणा होती हैं (सबसे भी ज़्यादा: वे बच्चे देती हैं), फिर 100 नई मछलियाँ डाली जाती हैं।","sw.pd2":"<b>पुनरावृत्ति संबंध</b> वह नियम है जो हर साल को पिछले साल से बनाता है: अगला = यह साल × {r} + 100।","sw.pd3":"साल 2: {a} × {r} + 100 = {y2}। {n} साल बाद: लगभग <b>{yn}</b> मछलियाँ।","sw.pd3one":"साल 2: {a} × {r} + 100 = {y2}। {n} साल बाद: लगभग <b>{yn}</b> मछलियाँ।","sw.pd4":"संख्याएँ एक <b>सीमा</b> की ओर टिकती जाती हैं: 100 ÷ (1 − {r}) {e} {l} मछलियाँ, जहाँ हर साल खोई मछलियाँ डाली गई 100 के बराबर होती हैं।","sw.pd4no":"{r} या उससे ज़्यादा के बचने पर तालाब <b>कभी नहीं टिकता</b>: मछलियाँ बढ़ती ही जाती हैं।","sw.pdTry":"करके देखो: जीवित रहने का अनुपात r बदलो और देखो कि रेखा नई ऊँचाई पर टिक जाती है।","sw.gr1":"{a} दाना","sw.grN":"{a} दाने","sw.sq1":"{n} खाने","sw.sqN":"{n} खानों","sw.yr1":"{n} साल","sw.yrN":"{n} साल","sw.bn1":"{n} उछाल","sw.bnN":"{n} उछालों","sw.rd1":"{n} दौर","sw.rdN":"{n} दौरों","sw.st1":"{n} कदम","sw.stN":"{n} कदमों","sw.in_chess":"शतरंज के पहले खाने पर चावल के {g} रखो, फिर हर अगले खाने पर {r} से गुणा करो, {c} तक।","sw.in_salary":"एक नौकरी पहले साल {a} देती है, और वेतन हर साल {r} से गुणा होता है ({pc}% की बढ़त), {c} तक।","sw.in_ball":"एक गेंद {a} m से गिराई जाती है। हर उछाल पिछली ऊँचाई का {r} गुना पहुँचती है, {c} तक।","sw.in_chain":"{a} लोगों को एक चेन संदेश मिलता है, और हर दौर में {r} गुना लोगों को मिलता है, {c} तक।","sw.in_paper":"कागज़ की एक शीट {a} mm मोटी है। हर मोड़ मोटाई को {r} से गुणा करता है, {c} तक।","sw.in_def":"{a} से शुरू करो, हर कदम पर {r} से गुणा करो, {n} कदमों तक।","sw.idea":"हर कदम पर <b>एक ही संख्या</b> से गुणा करने से <b>गुणोत्तर श्रेढ़ी</b> (गुणा का पैटर्न) बनती है: {list}{dot}","sw.term0":"पद 1 बस शुरुआत है: {w}।","sw.term1":"पद {n}: शुरुआत × {r}, {k} बार: {a} × {r}{dots}{q} <b>{an}</b>।","sw.term":"पद {n}: शुरुआत × {r}, {k} बार: {a} × {r}{dots}{q} <b>{an}</b>।","sw.sumPaper":"{n} कदमों के बाद कागज़ {w} मोटा है: हर कदम उसे {r} से गुणा करता है।","sw.sumOne":"अनुपात 1 पर कुछ नहीं बदलता: हर पद {a} है, इसलिए कुल {n} × {a} = {s}।","sw.sumUp":"सभी {n} जोड़ने पर: {e} <b>{s}</b>। 1 से बड़े अनुपात पर संख्याएँ और तेज़ी से बढ़ती जाती हैं।","sw.sumDown":"सभी {n} जोड़ने पर: {e} <b>{s}</b>। 1 से छोटे अनुपात पर पद छोटे होते जाते हैं, और कुल कभी {a} ÷ (1 − {r}) ≈ {si} से आगे नहीं जा सकता।","sw.ballNo":"असली गेंद कभी उतनी ऊँचाई से ज़्यादा नहीं उछल सकती जितने से वह गिरी: उसके लिए अतिरिक्त ऊर्जा चाहिए।","sw.try":"करके देखो: अनुपात r को 1 से ऊपर और नीचे करो और देखो कि छड़ें तेज़ी से बढ़ती हैं या सिकुड़ जाती हैं।",
  "ex.pond":"🐟 मछली तालाब: पुनरावृत्ति uₙ₊₁ = a·uₙ + b","pond.la":"शुरू में मछलियाँ","pond.ln":"वर्ष","pond.u":"मछलियाँ","pond.ti":"वर्ष","rc.rule":"नियम","rc.nolim":"कोई सीमा नहीं: a ≥ 1","rc.title":"पुनरावृत्ति संबंध और उसकी सीमा","rc.grow":"a ≥ 1: पद बढ़ते ही जाते हैं","rc.up":"L की ओर बढ़ता है","rc.down":"L की ओर घटता है","rc.t1":"हर साल {pc} % मछलियाँ बचती हैं (× {r}) और 100 डाली जाती हैं: uₙ₊₁ = {r}uₙ + 100, शुरुआत u₁ = {a}। {n} वर्षों बाद {un} हैं।","rc.t2":"क्योंकि −1 < {r} < 1, अनुक्रम की सीमा L है, जहाँ L = {r}L + 100, अतः L = 100 ÷ (1 − {r}) = {L}।","rc.t2x":"a = {r} ≥ 1 होने पर कोई सीमा नहीं: हर साल जितना घटता है उससे अधिक जुड़ता है।","rc.t3u":"u₁ = {a}, L = {L} से नीचे है, इसलिए पद उसकी ओर बढ़ते हैं और हर अंतर × {r} से घटता है।","rc.t3d":"u₁ = {a}, L = {L} से ऊपर है, इसलिए पद उसकी ओर घटते हैं और हर अंतर × {r} से घटता है।","rc.t3e":"u₁ = {a} सीमा के बराबर है: अनुक्रम स्थिर रहता है।","rc.t3g":"पद बिना सीमा बढ़ते हैं।","rc.t4":"b = 0 हो तो यह गुणोत्तर श्रेढ़ी है; a = 1 हो तो समांतर। रैखिक पुनरावृत्ति दोनों का मेल है।","t4.pond":"मछली पालन, रोज़ ली जाने वाली दवा की खुराक और ऋण की किश्तें uₙ₊₁ = a·uₙ + b का पालन करती हैं।","rc.q1":"बोर्ड पर: u₁ = {a} और uₙ₊₁ = {r}uₙ + 100। u₂, u₃, u₄ और सीमा निकालो।","rc.q2":"एक अनुक्रम uₙ₊₁ = {a}uₙ + {b} है। समझाओ कि इसकी सीमा क्यों है और निकालो।","rc.s2":"−1 < {a} < 1, अतः सीमा है","rc.q3":"अनुक्रम uₙ₊₁ = a·uₙ + b में u₁ = {u1}, u₂ = {u2}, u₃ = {u3}। a और b निकालो।","rc.q4":"uₙ₊₁ = {a}uₙ + {b}, u₀ = 0। कितने चरणों बाद uₙ पहली बार {t} तक पहुँचता है?","rc.s4":"पद {n} = {v}",
  "name":"गुणोत्तर श्रेढ़ी",
  "fsub":"a = प्रथम पद, r = सार्व अनुपात; r ≠ 1 के लिए Sₙ = a(rⁿ − 1)/(r − 1); r < 1 हो तो अनंत पदों का योग S∞ = a/(1 − r)",
  "idea":"गुणोत्तर श्रेढ़ी में हर पद पिछले पद को एक ही संख्या r से गुणा करने पर बनता है। r > 1 पर यह तेज़ी से बढ़ती है और r < 1 पर शून्य की ओर घटती है।",
  "p.a":"a: प्रथम पद","p.r":"r: सार्व अनुपात","p.n":"n: पदों की संख्या",
  "ex.chess":"♟️ शतरंज की बिसात पर चावल के दाने","ex.salary":"💼 हर साल तय % बढ़ता वेतन","ex.ball":"⚽ उछलती गेंद की ऊँचाइयाँ","ex.chain":"📱 चेन संदेश",
  "chess.la":"पहले खाने पर दाने","chess.ln":"खाने","chess.u":"दाने","chess.ti":"खाना",
  "salary.la":"पहले साल का वेतन","salary.ln":"साल","salary.u":"","salary.ti":"साल",
  "ball.la":"पहली ऊँचाई","ball.ln":"उछाल","ball.u":"m","ball.ti":"उछाल",
  "chain.la":"पहले दौर में लोग","chain.ln":"दौर","chain.u":"लोग","chain.ti":"दौर",
  "v.list":"पद","v.an":"पद संख्या n","v.S":"n पदों का योग","v.Si":"अनंत पदों का योग",
  "t1":"पद इस प्रकार हैं: {list}। हर पद = पिछला पद × {r}।",
  "t2":"पद संख्या {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}।",
  "t3g":"{n} पदों का योग: Sₙ = a(rⁿ − 1)/(r − 1) = {S}। r > 1 पर पद लगातार बड़े होते जाते हैं।",
  "t3s":"{n} पदों का योग: Sₙ = a(1 − rⁿ)/(1 − r) = {S}। r < 1 पर योग कभी a/(1 − r) = {Si} से आगे नहीं जाता।",
  "t3e":"r = 1: सभी पद बराबर हैं, इसलिए Sₙ = n × a = {S}।",
  "t4.chess":"कहानी: शतरंज के आविष्कारक ने पहले खाने पर 1 दाना, दूसरे पर 2, तीसरे पर 4 … माँगे। सभी 64 खानों के लिए 2⁶⁴ − 1 दाने चाहिए: दुनिया में उगने वाले चावल से भी अधिक।",
  "t4.salary":"पूछिए: हर साल {inc} की तय बढ़त समांतर श्रेढ़ी है; तय % बढ़त गुणोत्तर श्रेढ़ी। कई साल बाद कौन अधिक देती है, और क्यों?",
  "t4.ball":"पूछिए: गेंद ऊपर भी जाती है और नीचे भी, इसलिए कुल पथ लगभग 2 × S∞ − a = {path} m है। फिर वह रुकती क्यों है?",
  "t4.ballx":"r ≥ 1 हो तो गेंद हर बार उतनी ही या अधिक ऊँची उछलेगी: असंभव। असली गेंदों में r < 1 होता है।",
  "t4.chain":"पूछिए: केवल दौर {n} में ही {an} लोगों को संदेश मिलता है। अफ़वाहें और चेन संदेश इतनी तेज़ी से क्यों फैलते हैं?",
  "q1":"बोर्ड पर: प्रथम पद a = {a}, सार्व अनुपात r = {r}। पद संख्या {n} और पहले {n} पदों का योग ज्ञात कीजिए।",
  "q2":"गुणोत्तर श्रेढ़ी {t1}, {t2}, {t3}, … का पद संख्या {k} ज्ञात कीजिए।",
  "q3":"गुणोत्तर श्रेढ़ी {t1}, {t2}, {t3}, … के पहले {n} पदों का योग ज्ञात कीजिए।",
  "q4":"एक गेंद {h} m से गिराई जाती है और हर उछाल पिछली ऊँचाई के {p} % तक जाती है। उछाल संख्या {k} के बाद वह कितनी ऊँची जाएगी?",
  "s4a":"हर उछाल: × {p}/100 = × {r}",
  "und.a":"प्रथम पद a = {a}",
  "ex.paper":"📄 कागज़ मोड़ना: दोगुना होना",
  "paper.la":"शुरू की मोटाई",
  "paper.ln":"गिनी गई परतें",
  "paper.u":"mm",
  "paper.ti":"मोड़",
  "t4.paper":"हर मोड़ मोटाई दोगुनी करता है: 7 मोड़ों के बाद 0.1 mm का कागज़ 128 परतों का, लगभग 1.3 cm मोटा हो जाता है। इसीलिए कागज़ को 7 से ज़्यादा बार मोड़ना कठिन है।",
  "t5":"पुनरावर्ती नियम: a₁ = {a} से शुरू कीजिए, फिर हर बार {r} से गुणा: {a}, {b}, {c}, … स्पष्ट नियम aₙ = a × rⁿ⁻¹ सीधे किसी भी पद पर पहुँचता है।",
  "q5":"एक अनुक्रम a₁ = {a} से शुरू होता है और aₙ₊₁ = {r} × aₙ। पहले चार पद और aₙ का नियम लिखिए।"
 },
 te:{
   "sw.pd1s":"ఒక చెరువులో మొదట {a} చేపలు ఉన్నాయి. ప్రతి ఏడాది చేపల సంఖ్య {r} రెట్లు అవుతుంది ({pc}% బతుకుతాయి), తర్వాత 100 కొత్త చేపలు వేస్తారు.","sw.pd1b":"ఒక చెరువులో మొదట {a} చేపలు ఉన్నాయి. ప్రతి ఏడాది చేపల సంఖ్య {r} రెట్లు అవుతుంది (అన్నింటి కంటే ఎక్కువ: అవి పిల్లల్ని పెడతాయి), తర్వాత 100 కొత్త చేపలు వేస్తారు.","sw.pd2":"<b>పునరావృత సంబంధం</b> అంటే ప్రతి ఏడాదిని ముందటి ఏడాది నుంచి తయారుచేసే నియమం: తర్వాతిది = ఈ ఏడాది × {r} + 100.","sw.pd3":"ఏడాది 2: {a} × {r} + 100 = {y2}. {n} ఏళ్ల తర్వాత: సుమారు <b>{yn}</b> చేపలు.","sw.pd3one":"ఏడాది 2: {a} × {r} + 100 = {y2}. {n} ఏడాది తర్వాత: సుమారు <b>{yn}</b> చేపలు.","sw.pd4":"సంఖ్యలు ఒక <b>అవధి</b> వైపు స్థిరపడతాయి: 100 ÷ (1 − {r}) {e} {l} చేపలు, అక్కడ ప్రతి ఏడాది పోయే చేపలు వేసిన 100 చేపలకు సమానం.","sw.pd4no":"{r} లేదా అంతకంటే ఎక్కువ బతికితే, చెరువు <b>ఎప్పటికీ స్థిరపడదు</b>: చేపలు పెరుగుతూనే ఉంటాయి.","sw.pdTry":"ప్రయత్నించు: బతికే నిష్పత్తి r మార్చి, రేఖ కొత్త ఎత్తులో నిలకడగా మారడం చూడు.","sw.gr1":"{a} గింజ","sw.grN":"{a} గింజలు","sw.sq1":"{n} గడి","sw.sqN":"{n} గడుల","sw.yr1":"{n} ఏడాది","sw.yrN":"{n} ఏళ్ల","sw.bn1":"{n} ఎగురు","sw.bnN":"{n} ఎగురుల","sw.rd1":"{n} విడత","sw.rdN":"{n} విడతల","sw.st1":"{n} అడుగు","sw.stN":"{n} అడుగుల","sw.in_chess":"చదరంగం మొదటి గడిలో {g} బియ్యం పెట్టు, తర్వాత ప్రతి గడిలో {r} అనే సంఖ్యతో గుణించు, {c} వరకు.","sw.in_salary":"ఒక ఉద్యోగం మొదటి ఏడాది {a} జీతం ఇస్తుంది, జీతం ప్రతి ఏడాది {r} రెట్లు అవుతుంది ({pc}% పెంపు), {c} పాటు.","sw.in_ball":"ఒక బంతిని {a} m ఎత్తు నుంచి వదులుతారు. ప్రతి ఎగురు ముందటి ఎత్తుకు {r} రెట్లు చేరుతుంది, {c} వరకు.","sw.in_chain":"{a} మందికి ఒక గొలుసు సందేశం వస్తుంది, ప్రతి విడతలో {r} రెట్లు మందికి అది చేరుతుంది, {c} వరకు.","sw.in_paper":"ఒక కాగితం మందం {a} mm. ప్రతి మడత మందాన్ని {r} రెట్లు చేస్తుంది, {c} వరకు.","sw.in_def":"{a} అనే సంఖ్యతో మొదలుపెట్టు, ప్రతి అడుగులో {r} అనే సంఖ్యతో గుణించు, {n} అడుగుల వరకు.","sw.idea":"ప్రతి అడుగులో <b>ఒకే సంఖ్య</b>తో గుణిస్తే <b>గుణశ్రేఢి</b> (గుణకార నమూనా) వస్తుంది: {list}{dot}","sw.term0":"పదం 1 కేవలం మొదలు: {w}.","sw.term1":"పదం {n}: మొదలు × {r}, {k} సారి: {a} × {r}{dots}{q} <b>{an}</b>.","sw.term":"పదం {n}: మొదలు × {r}, {k} సార్లు: {a} × {r}{dots}{q} <b>{an}</b>.","sw.sumPaper":"{n} అడుగుల తర్వాత కాగితం మందం {w}: ప్రతి అడుగు దాన్ని {r} రెట్లు చేస్తుంది.","sw.sumOne":"నిష్పత్తి 1 అయితే ఏమీ మారదు: ప్రతి పదం {a}, కాబట్టి మొత్తం {n} × {a} = {s}.","sw.sumUp":"మొత్తం {n} కలిపితే: {e} <b>{s}</b>. నిష్పత్తి 1 కంటే ఎక్కువైతే సంఖ్యలు మరింత మరింత వేగంగా పెరుగుతాయి.","sw.sumDown":"మొత్తం {n} కలిపితే: {e} <b>{s}</b>. నిష్పత్తి 1 కంటే తక్కువైతే పదాలు చిన్నవవుతాయి, మొత్తం ఎప్పటికీ {a} ÷ (1 − {r}) ≈ {si} దాటలేదు.","sw.ballNo":"నిజమైన బంతి ఎప్పుడూ పడిన ఎత్తు కంటే ఎక్కువ ఎగరదు: దానికి అదనపు శక్తి కావాలి.","sw.try":"ప్రయత్నించు: r అనే నిష్పత్తిని 1 కంటే పైకి, కిందికి మార్చి, పట్టీలు దూసుకెళ్లడం లేదా కుంచించుకుపోవడం చూడు.",
  "ex.pond":"🐟 చేపల చెరువు: పునరావృతం uₙ₊₁ = a·uₙ + b","pond.la":"మొదట చేపలు","pond.ln":"సంవత్సరాలు","pond.u":"చేపలు","pond.ti":"సంవత్సరం","rc.rule":"నియమం","rc.nolim":"పరిమితి లేదు: a ≥ 1","rc.title":"పునరావృత సంబంధం, దాని పరిమితి","rc.grow":"a ≥ 1: పదాలు పెరుగుతూనే ఉంటాయి","rc.up":"L వైపు పెరుగుతుంది","rc.down":"L వైపు తగ్గుతుంది","rc.t1":"ప్రతి ఏడాది {pc} % చేపలు బతుకుతాయి (× {r}), 100 వేస్తారు: uₙ₊₁ = {r}uₙ + 100, మొదలు u₁ = {a}. {n} ఏళ్ల తర్వాత {un} ఉంటాయి.","rc.t2":"−1 < {r} < 1 కాబట్టి అనుక్రమానికి పరిమితి L ఉంది, L = {r}L + 100, కాబట్టి L = 100 ÷ (1 − {r}) = {L}.","rc.t2x":"a = {r} ≥ 1 అయితే పరిమితి లేదు: ఏటా పోయేదానికంటే ఎక్కువ చేరుతుంది.","rc.t3u":"u₁ = {a}, L = {L} కంటే తక్కువ, కాబట్టి పదాలు దాని వైపు పెరుగుతాయి, ప్రతి అంతరం × {r} తో తగ్గుతుంది.","rc.t3d":"u₁ = {a}, L = {L} కంటే ఎక్కువ, కాబట్టి పదాలు దాని వైపు తగ్గుతాయి, ప్రతి అంతరం × {r} తో తగ్గుతుంది.","rc.t3e":"u₁ = {a} పరిమితికి సమానం: అనుక్రమం స్థిరంగా ఉంటుంది.","rc.t3g":"పదాలు హద్దు లేకుండా పెరుగుతాయి.","rc.t4":"b = 0 అయితే ఇది గుణశ్రేఢి; a = 1 అయితే అంకశ్రేఢి. రేఖీయ పునరావృతం రెండింటి కలయిక.","t4.pond":"చేపల పెంపకం, రోజూ వేసుకునే మందు మోతాదు, రుణ వాయిదాలు uₙ₊₁ = a·uₙ + b ను పాటిస్తాయి.","rc.q1":"బోర్డుపై: u₁ = {a}, uₙ₊₁ = {r}uₙ + 100. u₂, u₃, u₄, పరిమితి కనుగొనండి.","rc.q2":"ఒక అనుక్రమం uₙ₊₁ = {a}uₙ + {b}. దానికి పరిమితి ఎందుకు ఉందో వివరించి కనుగొనండి.","rc.s2":"−1 < {a} < 1, కాబట్టి పరిమితి ఉంది","rc.q3":"అనుక్రమం uₙ₊₁ = a·uₙ + b లో u₁ = {u1}, u₂ = {u2}, u₃ = {u3}. a, b కనుగొనండి.","rc.q4":"uₙ₊₁ = {a}uₙ + {b}, u₀ = 0. ఎన్ని దశల తర్వాత uₙ మొదటిసారి {t} చేరుతుంది?","rc.s4":"పదం {n} = {v}",
  "name":"గుణశ్రేఢి",
  "fsub":"a = మొదటి పదం, r = సామాన్య నిష్పత్తి; r ≠ 1 అయితే Sₙ = a(rⁿ − 1)/(r − 1); r < 1 అయితే అనంత పదాల మొత్తం S∞ = a/(1 − r)",
  "idea":"గుణశ్రేఢిలో ప్రతి పదం ముందటి పదాన్ని ఒకే సంఖ్య rతో గుణిస్తే వస్తుంది. r > 1 అయితే వేగంగా పెరుగుతుంది, r < 1 అయితే సున్నా వైపు తగ్గుతుంది.",
  "p.a":"a: మొదటి పదం","p.r":"r: సామాన్య నిష్పత్తి","p.n":"n: పదాల సంఖ్య",
  "ex.chess":"♟️ చదరంగం బల్లపై బియ్యపు గింజలు","ex.salary":"💼 ఏటా స్థిర % పెరిగే జీతం","ex.ball":"⚽ ఎగిరే బంతి ఎత్తులు","ex.chain":"📱 గొలుసు సందేశం",
  "chess.la":"1వ గడిలో గింజలు","chess.ln":"గడులు","chess.u":"గింజలు","chess.ti":"గడి",
  "salary.la":"1వ ఏడాది జీతం","salary.ln":"సంవత్సరాలు","salary.u":"","salary.ti":"ఏడాది",
  "ball.la":"మొదటి ఎత్తు","ball.ln":"ఎగురుళ్లు","ball.u":"m","ball.ti":"ఎగురు",
  "chain.la":"1వ విడతలో వ్యక్తులు","chain.ln":"విడతలు","chain.u":"మంది","chain.ti":"విడత",
  "v.list":"పదాలు","v.an":"పదం సంఖ్య n","v.S":"n పదాల మొత్తం","v.Si":"అనంత పదాల మొత్తం",
  "t1":"పదాలు ఇలా సాగుతాయి: {list}. ప్రతి పదం = ముందటి పదం × {r}.",
  "t2":"పదం సంఖ్య {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}.",
  "t3g":"{n} పదాల మొత్తం: Sₙ = a(rⁿ − 1)/(r − 1) = {S}. r > 1 అయితే పదాలు పెరుగుతూనే ఉంటాయి.",
  "t3s":"{n} పదాల మొత్తం: Sₙ = a(1 − rⁿ)/(1 − r) = {S}. r < 1 అయితే మొత్తం ఎప్పటికీ a/(1 − r) = {Si} దాటదు.",
  "t3e":"r = 1: అన్ని పదాలు సమానం, కాబట్టి Sₙ = n × a = {S}.",
  "t4.chess":"కథ: చదరంగం కనిపెట్టిన వ్యక్తి 1వ గడిలో 1 గింజ, 2వ గడిలో 2, 3వ గడిలో 4 … అడిగాడు. 64 గడులకు 2⁶⁴ − 1 గింజలు కావాలి: ప్రపంచం పండించే బియ్యం కంటే ఎక్కువ.",
  "t4.salary":"అడగండి: ఏటా {inc} స్థిర పెంపు అంకశ్రేఢి; స్థిర % పెంపు గుణశ్రేఢి. చాలా ఏళ్ల తర్వాత ఏది ఎక్కువ ఇస్తుంది, ఎందుకు?",
  "t4.ball":"అడగండి: బంతి పైకీ కిందకీ వెళ్తుంది, కాబట్టి మొత్తం దారి దాదాపు 2 × S∞ − a = {path} m. అయినా అది ఎందుకు ఆగుతుంది?",
  "t4.ballx":"r ≥ 1 అయితే బంతి ప్రతిసారీ అంతే లేదా ఇంకా ఎత్తుకు ఎగురుతుంది: అసాధ్యం. నిజమైన బంతులకు r < 1.",
  "t4.chain":"అడగండి: ఒక్క విడత {n}లోనే {an} మందికి సందేశం చేరుతుంది. పుకార్లు, గొలుసు సందేశాలు ఇంత వేగంగా ఎందుకు వ్యాపిస్తాయి?",
  "q1":"బోర్డుపై: మొదటి పదం a = {a}, సామాన్య నిష్పత్తి r = {r}. పదం సంఖ్య {n}ను, మొదటి {n} పదాల మొత్తాన్ని కనుగొనండి.",
  "q2":"గుణశ్రేఢి {t1}, {t2}, {t3}, … లో పదం సంఖ్య {k} కనుగొనండి.",
  "q3":"గుణశ్రేఢి {t1}, {t2}, {t3}, … లో మొదటి {n} పదాల మొత్తం కనుగొనండి.",
  "q4":"ఒక బంతిని {h} m నుంచి జారవిడిచారు; ప్రతి ఎగురు ముందటి ఎత్తులో {p} % వరకు వెళ్తుంది. ఎగురు సంఖ్య {k} తర్వాత అది ఎంత ఎత్తుకు వెళ్తుంది?",
  "s4a":"ప్రతి ఎగురు: × {p}/100 = × {r}",
  "und.a":"మొదటి పదం a = {a}",
  "ex.paper":"📄 కాగితం మడత: రెట్టింపు",
  "paper.la":"మొదటి మందం",
  "paper.ln":"లెక్కించిన పొరలు",
  "paper.u":"mm",
  "paper.ti":"మడత",
  "t4.paper":"ప్రతి మడత మందాన్ని రెట్టింపు చేస్తుంది: 7 మడతల తర్వాత 0.1 mm కాగితం 128 పొరలు, సుమారు 1.3 cm మందం. అందుకే కాగితాన్ని 7 సార్ల కంటే ఎక్కువ మడవడం కష్టం.",
  "t5":"పునరావృత నియమం: a₁ = {a} తో మొదలుపెట్టి ప్రతిసారి {r} తో గుణించండి: {a}, {b}, {c}, … స్పష్ట నియమం aₙ = a × rⁿ⁻¹ నేరుగా ఏ పదానికైనా చేరుస్తుంది.",
  "q5":"ఒక శ్రేణి a₁ = {a} తో మొదలై aₙ₊₁ = {r} × aₙ. మొదటి నాలుగు పదాలు, aₙ నియమం రాయండి."
 },
 ta:{
   "sw.pd1s":"ஒரு குளத்தில் தொடக்கத்தில் {a} மீன்கள் உள்ளன. ஒவ்வொரு ஆண்டும் மீன்களின் எண்ணிக்கை {r} மடங்காகிறது ({pc}% பிழைக்கின்றன), பிறகு 100 புதிய மீன்கள் சேர்க்கப்படுகின்றன.","sw.pd1b":"ஒரு குளத்தில் தொடக்கத்தில் {a} மீன்கள் உள்ளன. ஒவ்வொரு ஆண்டும் மீன்களின் எண்ணிக்கை {r} மடங்காகிறது (எல்லாவற்றையும் விட அதிகம்: அவை குஞ்சு பொரிக்கின்றன), பிறகு 100 புதிய மீன்கள் சேர்க்கப்படுகின்றன.","sw.pd2":"<b>மீள்வரு தொடர்பு</b> என்பது ஒவ்வொரு ஆண்டையும் முந்தைய ஆண்டிலிருந்து உருவாக்கும் விதி: அடுத்தது = இந்த ஆண்டு × {r} + 100.","sw.pd3":"ஆண்டு 2: {a} × {r} + 100 = {y2}. {n} ஆண்டுகள் கழித்து: சுமார் <b>{yn}</b> மீன்கள்.","sw.pd3one":"ஆண்டு 2: {a} × {r} + 100 = {y2}. {n} ஆண்டு கழித்து: சுமார் <b>{yn}</b> மீன்கள்.","sw.pd4":"எண்கள் ஒரு <b>எல்லை</b>யை நோக்கி நிலைபெறுகின்றன: 100 ÷ (1 − {r}) {e} {l} மீன்கள், அங்கே ஒவ்வொரு ஆண்டும் இழக்கும் மீன்கள் சேர்க்கும் 100 மீன்களுக்குச் சமம்.","sw.pd4no":"{r} அல்லது அதற்கு மேல் பிழைத்தால், குளம் <b>ஒருபோதும் நிலைபெறாது</b>: மீன்கள் பெருகிக்கொண்டே இருக்கும்.","sw.pdTry":"செய்து பார்: பிழைக்கும் r என்ற விகிதத்தை மாற்றி, கோடு புதிய உயரத்தில் நிலைபெறுவதைப் பார்.","sw.gr1":"{a} மணி","sw.grN":"{a} மணிகள்","sw.sq1":"{n} கட்டம்","sw.sqN":"{n} கட்டங்கள்","sw.yr1":"{n} ஆண்டு","sw.yrN":"{n} ஆண்டுகள்","sw.bn1":"{n} துள்ளல்","sw.bnN":"{n} துள்ளல்கள்","sw.rd1":"{n} சுற்று","sw.rdN":"{n} சுற்றுகள்","sw.st1":"{n} படி","sw.stN":"{n} படிகள்","sw.in_chess":"சதுரங்கப் பலகையின் முதல் கட்டத்தில் {g} அரிசி வை, பிறகு ஒவ்வொரு அடுத்த கட்டத்திலும் {r} என்ற எண்ணால் பெருக்கு, {c} வரை.","sw.in_salary":"ஒரு வேலை முதல் ஆண்டில் {a} சம்பளம் தருகிறது, சம்பளம் ஒவ்வொரு ஆண்டும் {r} மடங்காகிறது ({pc}% உயர்வு), {c} வரை.","sw.in_ball":"ஒரு பந்து {a} m உயரத்திலிருந்து போடப்படுகிறது. ஒவ்வொரு துள்ளலும் முந்தைய உயரத்தின் {r} மடங்கு எட்டுகிறது, {c} வரை.","sw.in_chain":"{a} பேருக்கு ஒரு சங்கிலிச் செய்தி வருகிறது, ஒவ்வொரு சுற்றிலும் {r} மடங்கு பேருக்கு அது போகிறது, {c} வரை.","sw.in_paper":"ஒரு காகிதத்தின் தடிமன் {a} mm. ஒவ்வொரு மடிப்பும் தடிமனை {r} மடங்காக்குகிறது, {c} வரை.","sw.in_def":"{a} என்ற எண்ணிலிருந்து தொடங்கு, ஒவ்வொரு படியிலும் {r} என்ற எண்ணால் பெருக்கு, {n} படிகள் வரை.","sw.idea":"ஒவ்வொரு படியிலும் <b>ஒரே எண்ணால்</b> பெருக்கினால் <b>பெருக்குத் தொடர்வரிசை</b> (பெருக்கல் அமைப்பு) கிடைக்கிறது: {list}{dot}","sw.term0":"உறுப்பு 1 வெறும் தொடக்கம்: {w}.","sw.term1":"உறுப்பு {n}: தொடக்கம் × {r}, {k} முறை: {a} × {r}{dots}{q} <b>{an}</b>.","sw.term":"உறுப்பு {n}: தொடக்கம் × {r}, {k} முறை: {a} × {r}{dots}{q} <b>{an}</b>.","sw.sumPaper":"{n} படிகளுக்குப் பிறகு காகிதத்தின் தடிமன் {w}: ஒவ்வொரு படியும் அதை {r} மடங்காக்குகிறது.","sw.sumOne":"விகிதம் 1 என்றால் எதுவும் மாறாது: ஒவ்வொரு உறுப்பும் {a}, எனவே மொத்தம் {n} × {a} = {s}.","sw.sumUp":"{n} உறுப்புகளையும் கூட்டினால்: {e} <b>{s}</b>. விகிதம் 1 என்ற அளவை விடப் பெரிதானால் எண்கள் மேலும் மேலும் வேகமாக வளர்கின்றன.","sw.sumDown":"{n} உறுப்புகளையும் கூட்டினால்: {e} <b>{s}</b>. விகிதம் 1 என்ற அளவை விடச் சிறிதானால் உறுப்புகள் சுருங்குகின்றன, மொத்தம் ஒருபோதும் {a} ÷ (1 − {r}) ≈ {si} என்ற அளவைத் தாண்டாது.","sw.ballNo":"உண்மையான பந்து விழுந்த உயரத்தை விட ஒருபோதும் அதிகமாகத் துள்ளாது: அதற்குக் கூடுதல் ஆற்றல் தேவை.","sw.try":"செய்து பார்: விகிதம் r ஐ 1 என்ற அளவுக்கு மேலும் கீழும் மாற்றி, பட்டைகள் சீறி உயர்வதையோ சுருங்கி மறைவதையோ பார்.",
  "ex.pond":"🐟 மீன் குளம்: மறுநிகழ்வு uₙ₊₁ = a·uₙ + b","pond.la":"தொடக்கத்தில் மீன்கள்","pond.ln":"ஆண்டுகள்","pond.u":"மீன்கள்","pond.ti":"ஆண்டு","rc.rule":"விதி","rc.nolim":"எல்லை இல்லை: a ≥ 1","rc.title":"மறுநிகழ்வுத் தொடர்பும் அதன் எல்லையும்","rc.grow":"a ≥ 1: உறுப்புகள் வளர்ந்துகொண்டே இருக்கும்","rc.up":"L ஐ நோக்கி ஏறுகிறது","rc.down":"L ஐ நோக்கி இறங்குகிறது","rc.t1":"ஒவ்வோர் ஆண்டும் {pc} % மீன்கள் பிழைக்கின்றன (× {r}), 100 விடப்படுகின்றன: uₙ₊₁ = {r}uₙ + 100, தொடக்கம் u₁ = {a}. {n} ஆண்டுகளுக்குப் பின் {un} உள்ளன.","rc.t2":"−1 < {r} < 1 என்பதால் தொடருக்கு எல்லை L உண்டு, L = {r}L + 100, எனவே L = 100 ÷ (1 − {r}) = {L}.","rc.t2x":"a = {r} ≥ 1 எனில் எல்லை இல்லை: ஆண்டுதோறும் இழப்பதைவிட அதிகம் சேர்கிறது.","rc.t3u":"u₁ = {a}, L = {L} ஐ விடக் குறைவு, எனவே உறுப்புகள் அதை நோக்கி ஏறுகின்றன; ஒவ்வோர் இடைவெளியும் × {r} ஆகச் சுருங்கும்.","rc.t3d":"u₁ = {a}, L = {L} ஐ விட அதிகம், எனவே உறுப்புகள் அதை நோக்கி இறங்குகின்றன; ஒவ்வோர் இடைவெளியும் × {r} ஆகச் சுருங்கும்.","rc.t3e":"u₁ = {a} எல்லைக்குச் சமம்: தொடர் மாறாமல் இருக்கும்.","rc.t3g":"உறுப்புகள் எல்லையின்றி வளர்கின்றன.","rc.t4":"b = 0 எனில் இது பெருக்குத் தொடர்; a = 1 எனில் கூட்டுத் தொடர். நேரியல் மறுநிகழ்வு இரண்டின் கலவை.","t4.pond":"மீன் பண்ணைகள், தினமும் எடுக்கும் மருந்து அளவு, கடன் தவணைகள் எல்லாம் uₙ₊₁ = a·uₙ + b ஐப் பின்பற்றுகின்றன.","rc.q1":"பலகையில்: u₁ = {a}, uₙ₊₁ = {r}uₙ + 100. u₂, u₃, u₄ மற்றும் எல்லையைக் காண்க.","rc.q2":"ஒரு தொடர் uₙ₊₁ = {a}uₙ + {b}. அதற்கு ஏன் எல்லை உண்டு என விளக்கி அதைக் காண்க.","rc.s2":"−1 < {a} < 1, எனவே எல்லை உண்டு","rc.q3":"uₙ₊₁ = a·uₙ + b என்ற தொடரில் u₁ = {u1}, u₂ = {u2}, u₃ = {u3}. a, b ஐக் காண்க.","rc.q4":"uₙ₊₁ = {a}uₙ + {b}, u₀ = 0. எத்தனை படிகளுக்குப் பின் uₙ முதன்முறையாக {t} ஐ அடையும்?","rc.s4":"உறுப்பு {n} = {v}",
  "name":"பெருக்குத் தொடர்வரிசை",
  "fsub":"a = முதல் உறுப்பு, r = பொது விகிதம்; r ≠ 1 எனில் Sₙ = a(rⁿ − 1)/(r − 1); r < 1 எனில் முடிவிலி வரை கூடுதல் S∞ = a/(1 − r)",
  "idea":"பெருக்குத் தொடர்வரிசையில் ஒவ்வொரு உறுப்பும் முந்தைய உறுப்பை அதே எண் r-ஆல் பெருக்கினால் கிடைக்கும். r > 1 எனில் வேகமாக வளரும்; r < 1 எனில் பூஜ்ஜியத்தை நோக்கிக் குறையும்.",
  "p.a":"a: முதல் உறுப்பு","p.r":"r: பொது விகிதம்","p.n":"n: உறுப்புகளின் எண்ணிக்கை",
  "ex.chess":"♟️ சதுரங்கப் பலகையில் அரிசி மணிகள்","ex.salary":"💼 ஆண்டுதோறும் நிலையான % உயரும் சம்பளம்","ex.ball":"⚽ துள்ளும் பந்தின் உயரங்கள்","ex.chain":"📱 சங்கிலிச் செய்தி",
  "chess.la":"1-ஆம் கட்டத்தில் மணிகள்","chess.ln":"கட்டங்கள்","chess.u":"மணிகள்","chess.ti":"கட்டம்",
  "salary.la":"1-ஆம் ஆண்டுச் சம்பளம்","salary.ln":"ஆண்டுகள்","salary.u":"","salary.ti":"ஆண்டு",
  "ball.la":"முதல் உயரம்","ball.ln":"துள்ளல்கள்","ball.u":"m","ball.ti":"துள்ளல்",
  "chain.la":"1-ஆம் சுற்றில் நபர்கள்","chain.ln":"சுற்றுகள்","chain.u":"பேர்","chain.ti":"சுற்று",
  "v.list":"உறுப்புகள்","v.an":"உறுப்பு எண் n","v.S":"n உறுப்புகளின் கூடுதல்","v.Si":"முடிவிலிக் கூடுதல்",
  "t1":"உறுப்புகள்: {list}. ஒவ்வொன்றும் முந்தையது × {r}.",
  "t2":"உறுப்பு எண் {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}.",
  "t3g":"{n} உறுப்புகளின் கூடுதல்: Sₙ = a(rⁿ − 1)/(r − 1) = {S}. r > 1 எனில் உறுப்புகள் பெரிதாகிக்கொண்டே போகும்.",
  "t3s":"{n} உறுப்புகளின் கூடுதல்: Sₙ = a(1 − rⁿ)/(1 − r) = {S}. r < 1 எனில் கூடுதல் a/(1 − r) = {Si}-ஐ ஒருபோதும் தாண்டாது.",
  "t3e":"r = 1: எல்லா உறுப்புகளும் சமம், எனவே Sₙ = n × a = {S}.",
  "t4.chess":"கதை: சதுரங்கத்தைக் கண்டுபிடித்தவர் 1-ஆம் கட்டத்தில் 1 மணி, 2-ஆம் கட்டத்தில் 2, 3-ஆம் கட்டத்தில் 4 … கேட்டார். 64 கட்டங்களுக்கும் 2⁶⁴ − 1 மணிகள் தேவை: உலகம் விளைவிக்கும் அரிசியை விட அதிகம்.",
  "t4.salary":"கேளுங்கள்: ஆண்டுக்கு {inc} நிலையான உயர்வு கூட்டுத் தொடர்வரிசை; நிலையான % உயர்வு பெருக்குத் தொடர்வரிசை. பல ஆண்டுகளுக்குப் பின் எது அதிகம் தரும், ஏன்?",
  "t4.ball":"கேளுங்கள்: பந்து மேலும் கீழும் செல்வதால் மொத்தப் பாதை ஏறக்குறைய 2 × S∞ − a = {path} m. அப்படியும் அது ஏன் நிற்கிறது?",
  "t4.ballx":"r ≥ 1 எனில் பந்து ஒவ்வொரு முறையும் அதே அல்லது அதிக உயரம் துள்ளும்: சாத்தியமில்லை. உண்மையான பந்துகளுக்கு r < 1.",
  "t4.chain":"கேளுங்கள்: சுற்று {n}-இல் மட்டுமே {an} பேருக்குச் செய்தி சேர்கிறது. வதந்திகளும் சங்கிலிச் செய்திகளும் ஏன் இவ்வளவு வேகமாகப் பரவுகின்றன?",
  "q1":"பலகையில்: முதல் உறுப்பு a = {a}, பொது விகிதம் r = {r}. உறுப்பு எண் {n}-ஐயும் முதல் {n} உறுப்புகளின் கூடுதலையும் காண்க.",
  "q2":"பெருக்குத் தொடர்வரிசை {t1}, {t2}, {t3}, … இன் உறுப்பு எண் {k} காண்க.",
  "q3":"பெருக்குத் தொடர்வரிசை {t1}, {t2}, {t3}, … இன் முதல் {n} உறுப்புகளின் கூடுதல் காண்க.",
  "q4":"ஒரு பந்து {h} m உயரத்திலிருந்து விடப்படுகிறது; ஒவ்வொரு துள்ளலும் முந்தைய உயரத்தின் {p} % வரை செல்கிறது. துள்ளல் எண் {k}-க்குப் பின் அது எவ்வளவு உயரம் செல்லும்?",
  "s4a":"ஒவ்வொரு துள்ளலும்: × {p}/100 = × {r}",
  "und.a":"முதல் உறுப்பு a = {a}",
  "ex.paper":"📄 காகிதம் மடித்தல்: இருமடங்காதல்",
  "paper.la":"தொடக்கத் தடிமன்",
  "paper.ln":"எண்ணிய அடுக்குகள்",
  "paper.u":"mm",
  "paper.ti":"மடிப்பு",
  "t4.paper":"ஒவ்வொரு மடிப்பும் தடிமனை இருமடங்காக்கும்: 7 மடிப்புகளுக்குப் பின் 0.1 mm காகிதம் 128 அடுக்குகள், சுமார் 1.3 cm தடிமன். அதனால்தான் காகிதத்தை 7 முறைக்கு மேல் மடிப்பது கடினம்.",
  "t5":"மீள்வரு விதி: a₁ = {a} இல் தொடங்கி ஒவ்வொரு முறையும் {r} ஆல் பெருக்குக: {a}, {b}, {c}, … வெளிப்படை விதி aₙ = a × rⁿ⁻¹ எந்த உறுப்புக்கும் நேரடியாகச் செல்லும்.",
  "q5":"ஒரு தொடர் a₁ = {a} இல் தொடங்கி aₙ₊₁ = {r} × aₙ. முதல் நான்கு உறுப்புகளையும் aₙ விதியையும் எழுதுக."
 },
 kn:{
   "sw.pd1s":"ಒಂದು ಕೊಳದಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {a} ಮೀನುಗಳಿವೆ. ಪ್ರತಿ ವರ್ಷ ಮೀನುಗಳ ಸಂಖ್ಯೆ {r} ಪಟ್ಟು ಆಗುತ್ತದೆ ({pc}% ಬದುಕುತ್ತವೆ), ನಂತರ 100 ಹೊಸ ಮೀನುಗಳನ್ನು ಸೇರಿಸುತ್ತಾರೆ.","sw.pd1b":"ಒಂದು ಕೊಳದಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {a} ಮೀನುಗಳಿವೆ. ಪ್ರತಿ ವರ್ಷ ಮೀನುಗಳ ಸಂಖ್ಯೆ {r} ಪಟ್ಟು ಆಗುತ್ತದೆ (ಎಲ್ಲಕ್ಕಿಂತ ಹೆಚ್ಚು: ಅವು ಮರಿ ಹಾಕುತ್ತವೆ), ನಂತರ 100 ಹೊಸ ಮೀನುಗಳನ್ನು ಸೇರಿಸುತ್ತಾರೆ.","sw.pd2":"<b>ಪುನರಾವರ್ತನ ಸಂಬಂಧ</b> ಎಂದರೆ ಪ್ರತಿ ವರ್ಷವನ್ನು ಹಿಂದಿನ ವರ್ಷದಿಂದ ಮಾಡುವ ನಿಯಮ: ಮುಂದಿನದು = ಈ ವರ್ಷ × {r} + 100.","sw.pd3":"ವರ್ಷ 2: {a} × {r} + 100 = {y2}. {n} ವರ್ಷ ಕಳೆದ ಮೇಲೆ: ಸುಮಾರು <b>{yn}</b> ಮೀನುಗಳು.","sw.pd3one":"ವರ್ಷ 2: {a} × {r} + 100 = {y2}. {n} ವರ್ಷ ಕಳೆದ ಮೇಲೆ: ಸುಮಾರು <b>{yn}</b> ಮೀನುಗಳು.","sw.pd4":"ಸಂಖ್ಯೆಗಳು ಒಂದು <b>ಮಿತಿ</b>ಯತ್ತ ಸ್ಥಿರವಾಗುತ್ತವೆ: 100 ÷ (1 − {r}) {e} {l} ಮೀನುಗಳು, ಅಲ್ಲಿ ಪ್ರತಿ ವರ್ಷ ಕಳೆದುಹೋಗುವ ಮೀನುಗಳು ಸೇರಿಸುವ 100 ಮೀನುಗಳಿಗೆ ಸಮ.","sw.pd4no":"{r} ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬದುಕಿದರೆ, ಕೊಳ <b>ಎಂದಿಗೂ ಸ್ಥಿರವಾಗುವುದಿಲ್ಲ</b>: ಮೀನುಗಳು ಹೆಚ್ಚುತ್ತಲೇ ಇರುತ್ತವೆ.","sw.pdTry":"ಮಾಡಿ ನೋಡು: ಬದುಕುಳಿಯುವ ಅನುಪಾತ r ಬದಲಿಸಿ, ರೇಖೆ ಹೊಸ ಎತ್ತರದಲ್ಲಿ ಸ್ಥಿರವಾಗುವುದನ್ನು ನೋಡು.","sw.gr1":"{a} ಕಾಳು","sw.grN":"{a} ಕಾಳುಗಳು","sw.sq1":"{n} ಚೌಕದ","sw.sqN":"{n} ಚೌಕಗಳ","sw.yr1":"{n} ವರ್ಷದ","sw.yrN":"{n} ವರ್ಷಗಳ","sw.bn1":"{n} ಪುಟಿತದ","sw.bnN":"{n} ಪುಟಿತಗಳ","sw.rd1":"{n} ಸುತ್ತಿನ","sw.rdN":"{n} ಸುತ್ತುಗಳ","sw.st1":"{n} ಹಂತದ","sw.stN":"{n} ಹಂತಗಳ","sw.in_chess":"ಚದುರಂಗದ ಮೊದಲ ಚೌಕದಲ್ಲಿ {g} ಅಕ್ಕಿ ಇಡು, ನಂತರ ಪ್ರತಿ ಮುಂದಿನ ಚೌಕದಲ್ಲಿ {r} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸು, {c} ತನಕ.","sw.in_salary":"ಒಂದು ಕೆಲಸ ಮೊದಲ ವರ್ಷ {a} ಸಂಬಳ ಕೊಡುತ್ತದೆ, ಸಂಬಳ ಪ್ರತಿ ವರ್ಷ {r} ಪಟ್ಟು ಆಗುತ್ತದೆ ({pc}% ಏರಿಕೆ), {c} ತನಕ.","sw.in_ball":"ಒಂದು ಚೆಂಡನ್ನು {a} m ಎತ್ತರದಿಂದ ಬೀಳಿಸುತ್ತಾರೆ. ಪ್ರತಿ ಪುಟಿತ ಹಿಂದಿನ ಎತ್ತರದ {r} ಪಟ್ಟು ತಲುಪುತ್ತದೆ, {c} ತನಕ.","sw.in_chain":"{a} ಜನರಿಗೆ ಒಂದು ಸರಪಳಿ ಸಂದೇಶ ಬರುತ್ತದೆ, ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ {r} ಪಟ್ಟು ಜನರಿಗೆ ಅದು ತಲುಪುತ್ತದೆ, {c} ತನಕ.","sw.in_paper":"ಒಂದು ಕಾಗದದ ದಪ್ಪ {a} mm. ಪ್ರತಿ ಮಡಿಕೆ ದಪ್ಪವನ್ನು {r} ಪಟ್ಟು ಮಾಡುತ್ತದೆ, {c} ತನಕ.","sw.in_def":"{a} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಶುರುಮಾಡು, ಪ್ರತಿ ಹಂತದಲ್ಲಿ {r} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸು, {n} ಹಂತಗಳ ತನಕ.","sw.idea":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ <b>ಒಂದೇ ಸಂಖ್ಯೆಯಿಂದ</b> ಗುಣಿಸಿದರೆ <b>ಗುಣೋತ್ತರ ಶ್ರೇಢಿ</b> (ಗುಣಾಕಾರದ ನಮೂನೆ) ಸಿಗುತ್ತದೆ: {list}{dot}","sw.term0":"ಪದ 1 ಕೇವಲ ಆರಂಭ: {w}.","sw.term1":"ಪದ {n}: ಆರಂಭ × {r}, {k} ಬಾರಿ: {a} × {r}{dots}{q} <b>{an}</b>.","sw.term":"ಪದ {n}: ಆರಂಭ × {r}, {k} ಬಾರಿ: {a} × {r}{dots}{q} <b>{an}</b>.","sw.sumPaper":"{n} ಹಂತಗಳ ನಂತರ ಕಾಗದದ ದಪ್ಪ {w}: ಪ್ರತಿ ಹಂತ ಅದನ್ನು {r} ಪಟ್ಟು ಮಾಡುತ್ತದೆ.","sw.sumOne":"ಅನುಪಾತ 1 ಆದರೆ ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ: ಪ್ರತಿ ಪದ {a}, ಆದ್ದರಿಂದ ಒಟ್ಟು {n} × {a} = {s}.","sw.sumUp":"ಎಲ್ಲ {n} ಪದಗಳನ್ನು ಕೂಡಿಸಿದರೆ: {e} <b>{s}</b>. ಅನುಪಾತ 1 ಮಟ್ಟಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಸಂಖ್ಯೆಗಳು ಇನ್ನಷ್ಟು ಇನ್ನಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ.","sw.sumDown":"ಎಲ್ಲ {n} ಪದಗಳನ್ನು ಕೂಡಿಸಿದರೆ: {e} <b>{s}</b>. ಅನುಪಾತ 1 ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಪದಗಳು ಕುಗ್ಗುತ್ತವೆ, ಒಟ್ಟು ಎಂದಿಗೂ {a} ÷ (1 − {r}) ≈ {si} ಮೀರಲಾರದು.","sw.ballNo":"ನಿಜವಾದ ಚೆಂಡು ಬಿದ್ದ ಎತ್ತರಕ್ಕಿಂತ ಹೆಚ್ಚು ಎಂದಿಗೂ ಪುಟಿಯಲಾರದು: ಅದಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ಬೇಕು.","sw.try":"ಮಾಡಿ ನೋಡು: r ಎಂಬ ಅನುಪಾತವನ್ನು 1 ಮಟ್ಟಕ್ಕಿಂತ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಬದಲಿಸಿ, ಪಟ್ಟಿಗಳು ಚಿಮ್ಮುವುದನ್ನು ಅಥವಾ ಕುಗ್ಗುವುದನ್ನು ನೋಡು.",
  "ex.pond":"🐟 ಮೀನಿನ ಕೊಳ: ಪುನರಾವರ್ತನೆ uₙ₊₁ = a·uₙ + b","pond.la":"ಆರಂಭದ ಮೀನುಗಳು","pond.ln":"ವರ್ಷಗಳು","pond.u":"ಮೀನುಗಳು","pond.ti":"ವರ್ಷ","rc.rule":"ನಿಯಮ","rc.nolim":"ಮಿತಿ ಇಲ್ಲ: a ≥ 1","rc.title":"ಪುನರಾವರ್ತನ ಸಂಬಂಧ ಮತ್ತು ಅದರ ಮಿತಿ","rc.grow":"a ≥ 1: ಪದಗಳು ಬೆಳೆಯುತ್ತಲೇ ಇರುತ್ತವೆ","rc.up":"L ಕಡೆಗೆ ಏರುತ್ತದೆ","rc.down":"L ಕಡೆಗೆ ಇಳಿಯುತ್ತದೆ","rc.t1":"ಪ್ರತಿ ವರ್ಷ {pc} % ಮೀನುಗಳು ಉಳಿಯುತ್ತವೆ (× {r}), 100 ಬಿಡಲಾಗುತ್ತದೆ: uₙ₊₁ = {r}uₙ + 100, ಆರಂಭ u₁ = {a}. {n} ವರ್ಷಗಳ ನಂತರ {un} ಇವೆ.","rc.t2":"−1 < {r} < 1 ಆದ್ದರಿಂದ ಅನುಕ್ರಮಕ್ಕೆ ಮಿತಿ L ಇದೆ, L = {r}L + 100, ಆದ್ದರಿಂದ L = 100 ÷ (1 − {r}) = {L}.","rc.t2x":"a = {r} ≥ 1 ಆದರೆ ಮಿತಿ ಇಲ್ಲ: ಪ್ರತಿ ವರ್ಷ ಕಳೆದುಕೊಳ್ಳುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸೇರುತ್ತದೆ.","rc.t3u":"u₁ = {a}, L = {L} ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಪದಗಳು ಅದರ ಕಡೆಗೆ ಏರುತ್ತವೆ; ಪ್ರತಿ ಅಂತರ × {r} ಆಗಿ ಕುಗ್ಗುತ್ತದೆ.","rc.t3d":"u₁ = {a}, L = {L} ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಪದಗಳು ಅದರ ಕಡೆಗೆ ಇಳಿಯುತ್ತವೆ; ಪ್ರತಿ ಅಂತರ × {r} ಆಗಿ ಕುಗ್ಗುತ್ತದೆ.","rc.t3e":"u₁ = {a} ಮಿತಿಗೆ ಸಮ: ಅನುಕ್ರಮ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ.","rc.t3g":"ಪದಗಳು ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತವೆ.","rc.t4":"b = 0 ಆದರೆ ಇದು ಗುಣೋತ್ತರ ಶ್ರೇಢಿ; a = 1 ಆದರೆ ಸಮಾಂತರ. ರೇಖೀಯ ಪುನರಾವರ್ತನೆ ಎರಡರ ಮಿಶ್ರಣ.","t4.pond":"ಮೀನು ಸಾಕಣೆ, ಪ್ರತಿದಿನ ತೆಗೆದುಕೊಳ್ಳುವ ಔಷಧದ ಪ್ರಮಾಣ, ಸಾಲದ ಕಂತುಗಳು uₙ₊₁ = a·uₙ + b ಪಾಲಿಸುತ್ತವೆ.","rc.q1":"ಫಲಕದಲ್ಲಿ: u₁ = {a}, uₙ₊₁ = {r}uₙ + 100. u₂, u₃, u₄ ಮತ್ತು ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","rc.q2":"ಒಂದು ಅನುಕ್ರಮ uₙ₊₁ = {a}uₙ + {b}. ಅದಕ್ಕೆ ಮಿತಿ ಏಕೆ ಇದೆ ಎಂದು ವಿವರಿಸಿ ಕಂಡುಹಿಡಿಯಿರಿ.","rc.s2":"−1 < {a} < 1, ಆದ್ದರಿಂದ ಮಿತಿ ಇದೆ","rc.q3":"ಅನುಕ್ರಮ uₙ₊₁ = a·uₙ + b ಯಲ್ಲಿ u₁ = {u1}, u₂ = {u2}, u₃ = {u3}. a, b ಕಂಡುಹಿಡಿಯಿರಿ.","rc.q4":"uₙ₊₁ = {a}uₙ + {b}, u₀ = 0. ಎಷ್ಟು ಹಂತಗಳ ನಂತರ uₙ ಮೊದಲ ಬಾರಿಗೆ {t} ತಲುಪುತ್ತದೆ?","rc.s4":"ಪದ {n} = {v}",
  "name":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿ",
  "fsub":"a = ಮೊದಲ ಪದ, r = ಸಾಮಾನ್ಯ ಅನುಪಾತ; r ≠ 1 ಆದರೆ Sₙ = a(rⁿ − 1)/(r − 1); r < 1 ಆದರೆ ಅನಂತ ಪದಗಳ ಮೊತ್ತ S∞ = a/(1 − r)",
  "idea":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿಯಲ್ಲಿ ಪ್ರತಿ ಪದವೂ ಹಿಂದಿನ ಪದವನ್ನು ಅದೇ ಸಂಖ್ಯೆ r ನಿಂದ ಗುಣಿಸಿದಾಗ ಸಿಗುತ್ತದೆ. r > 1 ಆದರೆ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ; r < 1 ಆದರೆ ಸೊನ್ನೆಯ ಕಡೆಗೆ ಇಳಿಯುತ್ತದೆ.",
  "p.a":"a: ಮೊದಲ ಪದ","p.r":"r: ಸಾಮಾನ್ಯ ಅನುಪಾತ","p.n":"n: ಪದಗಳ ಸಂಖ್ಯೆ",
  "ex.chess":"♟️ ಚದುರಂಗ ಫಲಕದ ಮೇಲೆ ಅಕ್ಕಿ ಕಾಳುಗಳು","ex.salary":"💼 ಪ್ರತಿ ವರ್ಷ ಸ್ಥಿರ % ಏರುವ ಸಂಬಳ","ex.ball":"⚽ ಪುಟಿಯುವ ಚೆಂಡಿನ ಎತ್ತರಗಳು","ex.chain":"📱 ಸರಪಳಿ ಸಂದೇಶ",
  "chess.la":"1ನೇ ಚೌಕದಲ್ಲಿ ಕಾಳುಗಳು","chess.ln":"ಚೌಕಗಳು","chess.u":"ಕಾಳುಗಳು","chess.ti":"ಚೌಕ",
  "salary.la":"1ನೇ ವರ್ಷದ ಸಂಬಳ","salary.ln":"ವರ್ಷಗಳು","salary.u":"","salary.ti":"ವರ್ಷ",
  "ball.la":"ಮೊದಲ ಎತ್ತರ","ball.ln":"ಪುಟಿತಗಳು","ball.u":"m","ball.ti":"ಪುಟಿತ",
  "chain.la":"1ನೇ ಸುತ್ತಿನಲ್ಲಿ ಜನರು","chain.ln":"ಸುತ್ತುಗಳು","chain.u":"ಜನರು","chain.ti":"ಸುತ್ತು",
  "v.list":"ಪದಗಳು","v.an":"ಪದ ಸಂಖ್ಯೆ n","v.S":"n ಪದಗಳ ಮೊತ್ತ","v.Si":"ಅನಂತ ಪದಗಳ ಮೊತ್ತ",
  "t1":"ಪದಗಳು: {list}. ಪ್ರತಿಯೊಂದೂ ಹಿಂದಿನದು × {r}.",
  "t2":"ಪದ ಸಂಖ್ಯೆ {n}: a × rⁿ⁻¹ = {a} × {r}^{n1} = {an}.",
  "t3g":"{n} ಪದಗಳ ಮೊತ್ತ: Sₙ = a(rⁿ − 1)/(r − 1) = {S}. r > 1 ಆದರೆ ಪದಗಳು ದೊಡ್ಡದಾಗುತ್ತಲೇ ಹೋಗುತ್ತವೆ.",
  "t3s":"{n} ಪದಗಳ ಮೊತ್ತ: Sₙ = a(1 − rⁿ)/(1 − r) = {S}. r < 1 ಆದರೆ ಮೊತ್ತ ಎಂದಿಗೂ a/(1 − r) = {Si} ದಾಟುವುದಿಲ್ಲ.",
  "t3e":"r = 1: ಎಲ್ಲಾ ಪದಗಳು ಸಮ, ಆದ್ದರಿಂದ Sₙ = n × a = {S}.",
  "t4.chess":"ಕಥೆ: ಚದುರಂಗ ಕಂಡುಹಿಡಿದವನು 1ನೇ ಚೌಕಕ್ಕೆ 1 ಕಾಳು, 2ನೇದಕ್ಕೆ 2, 3ನೇದಕ್ಕೆ 4 … ಕೇಳಿದ. 64 ಚೌಕಗಳಿಗೆ 2⁶⁴ − 1 ಕಾಳುಗಳು ಬೇಕು: ಜಗತ್ತು ಬೆಳೆಯುವ ಅಕ್ಕಿಗಿಂತ ಹೆಚ್ಚು.",
  "t4.salary":"ಕೇಳಿ: ಪ್ರತಿ ವರ್ಷ {inc} ಸ್ಥಿರ ಏರಿಕೆ ಸಮಾಂತರ ಶ್ರೇಢಿ; ಸ್ಥಿರ % ಏರಿಕೆ ಗುಣೋತ್ತರ ಶ್ರೇಢಿ. ಹಲವು ವರ್ಷಗಳ ನಂತರ ಯಾವುದು ಹೆಚ್ಚು ಕೊಡುತ್ತದೆ, ಏಕೆ?",
  "t4.ball":"ಕೇಳಿ: ಚೆಂಡು ಮೇಲೂ ಕೆಳಗೂ ಹೋಗುವುದರಿಂದ ಒಟ್ಟು ದಾರಿ ಸುಮಾರು 2 × S∞ − a = {path} m. ಆದರೂ ಅದು ಏಕೆ ನಿಲ್ಲುತ್ತದೆ?",
  "t4.ballx":"r ≥ 1 ಆದರೆ ಚೆಂಡು ಪ್ರತಿ ಬಾರಿ ಅಷ್ಟೇ ಅಥವಾ ಹೆಚ್ಚು ಎತ್ತರ ಪುಟಿಯುತ್ತದೆ: ಅಸಾಧ್ಯ. ನಿಜವಾದ ಚೆಂಡುಗಳಿಗೆ r < 1.",
  "t4.chain":"ಕೇಳಿ: ಸುತ್ತು {n} ಒಂದರಲ್ಲೇ {an} ಜನರಿಗೆ ಸಂದೇಶ ತಲುಪುತ್ತದೆ. ವದಂತಿಗಳು ಮತ್ತು ಸರಪಳಿ ಸಂದೇಶಗಳು ಏಕೆ ಇಷ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತವೆ?",
  "q1":"ಫಲಕದಲ್ಲಿ: ಮೊದಲ ಪದ a = {a}, ಸಾಮಾನ್ಯ ಅನುಪಾತ r = {r}. ಪದ ಸಂಖ್ಯೆ {n} ಮತ್ತು ಮೊದಲ {n} ಪದಗಳ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿ {t1}, {t2}, {t3}, … ರ ಪದ ಸಂಖ್ಯೆ {k} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿ {t1}, {t2}, {t3}, … ರ ಮೊದಲ {n} ಪದಗಳ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಚೆಂಡನ್ನು {h} m ಎತ್ತರದಿಂದ ಬಿಡಲಾಗಿದೆ; ಪ್ರತಿ ಪುಟಿತ ಹಿಂದಿನ ಎತ್ತರದ {p} % ವರೆಗೆ ಹೋಗುತ್ತದೆ. ಪುಟಿತ ಸಂಖ್ಯೆ {k} ನಂತರ ಅದು ಎಷ್ಟು ಎತ್ತರ ಏರುತ್ತದೆ?",
  "s4a":"ಪ್ರತಿ ಪುಟಿತ: × {p}/100 = × {r}",
  "und.a":"ಮೊದಲ ಪದ a = {a}",
  "ex.paper":"📄 ಕಾಗದ ಮಡಚುವುದು: ಎರಡರಷ್ಟು",
  "paper.la":"ಆರಂಭದ ದಪ್ಪ",
  "paper.ln":"ಎಣಿಸಿದ ಪದರಗಳು",
  "paper.u":"mm",
  "paper.ti":"ಮಡಿಕೆ",
  "t4.paper":"ಪ್ರತಿ ಮಡಿಕೆ ದಪ್ಪವನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ: 7 ಮಡಿಕೆಗಳ ನಂತರ 0.1 mm ಕಾಗದ 128 ಪದರಗಳು, ಸುಮಾರು 1.3 cm ದಪ್ಪ. ಅದಕ್ಕೇ ಕಾಗದವನ್ನು 7 ಬಾರಿಗಿಂತ ಹೆಚ್ಚು ಮಡಚುವುದು ಕಷ್ಟ.",
  "t5":"ಪುನರಾವರ್ತಿತ ನಿಯಮ: a₁ = {a} ಇಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಬಾರಿ {r} ಇಂದ ಗುಣಿಸಿ: {a}, {b}, {c}, … ಸ್ಪಷ್ಟ ನಿಯಮ aₙ = a × rⁿ⁻¹ ನೇರವಾಗಿ ಯಾವುದೇ ಪದಕ್ಕೆ ತಲುಪುತ್ತದೆ.",
  "q5":"ಒಂದು ಅನುಕ್ರಮ a₁ = {a} ಇಂದ ಆರಂಭವಾಗಿ aₙ₊₁ = {r} × aₙ. ಮೊದಲ ನಾಲ್ಕು ಪದಗಳು ಮತ್ತು aₙ ನಿಯಮ ಬರೆಯಿರಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; gpw = route boost; the other groups are read by parse()
kw:{
  en:{law:["recurrence relation","geometric","g.p.","common ratio","sum to infinity","multiplied by"],
    ex:{pond:["recurrence relation", "fish pond", "restock", "u(n+1)"],paper:["fold","folding","paper","thickness"],chess:["chessboard","chess board","grain","square"],salary:["salary","pay rise","increment"],ball:["bounce","bounces","dropped from"],chain:["chain message","forwards","friends","rounds"]},
    param:{a:["term"],r:["ratio"]},
    gpw:["geometric","g.p.","common ratio","times the previous","times the one before","each bounce","bounces back","% of its height","chessboard","chess board","forwards it","chain message","sum to infinity","rises 10 %","salary starts"],
    pct:["%","percent","per cent"],ofw:["of its","of the","of previous"],neg:["less","falls","drops","decreas","loses"],
    rw:["ratio","times","multipl","forwards","sends","friends"],first:["first","start","initial","dropped from","from "],nw:["terms","squares","years","bounces","rounds","levels","steps","months","generations"],
    dbl:["doubl","twice"],tri:["tripl"],half:["halv","half"],split:["and"]},
  es:{law:["relación de recurrencia","geométrica","geometrica","razón común","suma infinita","progresión geométrica"],
    ex:{pond:["relación de recurrencia", "estanque", "peces"],paper:["doblar","papel","grosor"],chess:["ajedrez","tablero","grano","casilla"],salary:["sueldo","salario","aumento"],ball:["rebota","rebote","pelota"],chain:["cadena","reenvía","amigos","rondas"]},
    param:{r:["razón"]},
    gpw:["geométrica","razón común","tablero de ajedrez","cada rebote","mensaje en cadena","sueldo inicial","suma infinita"],
    pct:["%","por ciento"],ofw:["de su altura","de la altura","del anterior"],neg:["baja","menos","disminuye","pierde"],
    rw:["razón","veces","multiplica","reenvía","envía","amigos"],first:["primer","primera","inicial","desde"],nw:["términos","casillas","años","rebotes","rondas","meses"],
    dbl:["doble","duplica"],tri:["triple","triplica"],half:["mitad"],split:["y"]},
  hi:{law:["पुनरावृत्ति संबंध","गुणोत्तर श्रेढ़ी","गुणोत्तर श्रेढी","गुणोत्तर","सार्व अनुपात","अनंत पदों"],
    ex:{pond:["पुनरावृत्ति संबंध", "मछली तालाब"],paper:["मोड़","कागज़","कागज","मोटाई"],chess:["शतरंज","बिसात","दाना","दाने"],salary:["वेतन","तनख्वाह"],ball:["गेंद","उछल"],chain:["चेन संदेश","संदेश","दोस्तों"]},
    param:{r:["सार्व अनुपात"]},
    gpw:["गुणोत्तर","सार्व अनुपात","शतरंज","हर उछाल","चेन संदेश","वेतन पहले"],
    pct:["%","प्रतिशत"],ofw:["ऊँचाई के","ऊंचाई के"],neg:["घट","कम"],
    rw:["अनुपात","गुना","दोस्तों","भेज"],first:["पहले","पहली","प्रथम","शुरू","से गिर"],nw:["खाने","साल","वर्ष","पद","उछाल","दौर","महीने"],
    dbl:["दोगुना","दुगना","दोगुने"],tri:["तिगुना"],half:["आधा"],split:["और"]},
  te:{law:["పునరావృత సంబంధం","గుణశ్రేఢి","గుణ శ్రేఢి","సామాన్య నిష్పత్తి","అనంత పదాల"],
    ex:{pond:["పునరావృత సంబంధం", "చేపల చెరువు"],paper:["మడ","కాగితం","కాగితాన్ని","మందం"],chess:["చదరంగం","గడి","గింజ"],salary:["జీతం","వేతనం"],ball:["బంతి","ఎగురు"],chain:["గొలుసు సందేశం","సందేశం","స్నేహితుల"]},
    param:{r:["నిష్పత్తి"]},
    gpw:["గుణశ్రేఢి","గుణ శ్రేఢి","సామాన్య నిష్పత్తి","చదరంగం","ప్రతిసారి","గొలుసు సందేశం"],
    pct:["%","శాతం"],ofw:["ఎత్తులో"],neg:["తగ్గ"],
    rw:["నిష్పత్తి","రెట్లు","స్నేహితుల","పంపు"],first:["మొదటి","ప్రారంభ","నుంచి","నుండి"],nw:["పదాలు","గడులు","సంవత్సరాలు","ఏళ్లు","సార్లు","విడతలు","నెలలు"],
    dbl:["రెట్టింపు"],tri:["మూడు రెట్లు"],half:["సగం"],split:["మరియు"]},
  ta:{law:["மறுநிகழ்வுத் தொடர்பு","பெருக்குத் தொடர்","பெருக்குத் தொடர்வரிசை","பொது விகிதம்","முடிவிலி"],
    ex:{pond:["மறுநிகழ்வுத் தொடர்பு", "மீன் குளம்", "மீன் குளத்தில்"],paper:["மடி","காகித","தடிமன்"],chess:["சதுரங்க","கட்டத்தில்","அரிசி மணி"],salary:["சம்பளம்","ஊதியம்"],ball:["பந்து","துள்ள"],chain:["சங்கிலிச் செய்தி","நண்பர்களுக்கு"]},
    param:{r:["விகிதம்"]},
    gpw:["பெருக்குத் தொடர்","பொது விகிதம்","சதுரங்க","ஒவ்வொரு துள்ளல்","சங்கிலிச் செய்தி","சம்பளம் முதல்"],
    pct:["%","சதவீத"],ofw:["உயரத்தின்"],neg:["குறை"],
    rw:["விகிதம்","மடங்கு","நண்பர்","அனுப்பு"],first:["முதல்","தொடக்க","இருந்து"],nw:["உறுப்புகள்","கட்டங்கள்","ஆண்டுகள்","துள்ளல்கள்","சுற்று","மாதங்கள்"],
    dbl:["இரு மடங்கு","இரட்டிப்பு"],tri:["மும்மடங்கு"],half:["பாதி"],split:["மற்றும்"]},
  kn:{law:["ಪುನರಾವರ್ತನ ಸಂಬಂಧ","ಗುಣೋತ್ತರ ಶ್ರೇಢಿ","ಗುಣೋತ್ತರ","ಸಾಮಾನ್ಯ ಅನುಪಾತ","ಅನಂತ ಪದಗಳ"],
    ex:{pond:["ಪುನರಾವರ್ತನ ಸಂಬಂಧ", "ಮೀನಿನ ಕೊಳ"],paper:["ಮಡಚು","ಕಾಗದ","ದಪ್ಪ"],chess:["ಚದುರಂಗ","ಚೌಕ","ಕಾಳು"],salary:["ಸಂಬಳ","ವೇತನ"],ball:["ಚೆಂಡು","ಪುಟಿ"],chain:["ಸರಪಳಿ ಸಂದೇಶ","ಸ್ನೇಹಿತರಿಗೆ"]},
    param:{r:["ಅನುಪಾತ"]},
    gpw:["ಗುಣೋತ್ತರ","ಸಾಮಾನ್ಯ ಅನುಪಾತ","ಚದುರಂಗ","ಪ್ರತಿ ಬಾರಿ","ಸರಪಳಿ ಸಂದೇಶ","ಪುಟಿಯು"],
    pct:["%","ಶೇಕಡ"],ofw:["ಎತ್ತರದ"],neg:["ಇಳಿ","ಕಡಿಮೆ"],
    rw:["ಅನುಪಾತ","ಪಟ್ಟು","ಸ್ನೇಹಿತ","ಕಳುಹಿಸು"],first:["ಮೊದಲ","ಆರಂಭ","ಎತ್ತರದಿಂದ"],nw:["ಪದಗಳು","ಚೌಕಗಳು","ವರ್ಷಗಳು","ಪುಟಿತಗಳು","ಸುತ್ತು","ತಿಂಗಳು"],
    dbl:["ಎರಡರಷ್ಟು","ದುಪ್ಪಟ್ಟು"],tri:["ಮೂರರಷ್ಟು"],half:["ಅರ್ಧ"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
