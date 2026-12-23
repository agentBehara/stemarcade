// Relations & Functions: Types, One-one/Onto, Composition & Inverse — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='relations', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const [a,b]=pick([[2,3],[3,-1],[4,5],[5,2]]), sb=b<0?'− '+(-b):'+ '+b, ib=b<0?'+ '+(-b):'− '+b;
  const qa={q:tx('qi',{f:`${a}x ${sb}`,g:`(x ${ib}) ÷ ${a}`}),steps:[`f(g(x)) = ${a} × (x ${ib}) ÷ ${a} ${sb} = x`,`g(f(x)) = (${a}x ${sb} ${ib}) ÷ ${a} = x`],ans:tx('ai')};
  const [m,c]=pick([[2,1],[3,2],[2,5],[4,-1]]), xs=[1,2,3,4], ys=xs.map(x=>m*x+c), k=pick([1,2,3]);
  const qb={q:tx('qt',{x:xs.join(', '),y:ys.join(', '),v:ys[k]}),steps:[tx('st1',{v:ys[k]}),`f(${xs[k]}) = ${ys[k]}`],ans:`f⁻¹(${ys[k]}) = ${xs[k]}`};
  return [qa,qb]; };
const VIEW=['f','f⁻¹','g∘f','R ⊆ A × A','f⁻¹ ⇄ y = x','(ℤₙ, +ₙ)','(ℤₙ*, ×ₙ)'];
// views 6–7 (A-level FM groups): ℤₙ under + mod n, or the units mod n under × mod n; g = m mod n. Cayley table, identity, inverses, ⟨g⟩, Lagrange, cyclic
const SUB='₀₁₂₃₄₅₆₇₈₉', subs=v=>String(v).split('').map(d=>SUB[+d]).join('');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const grpOf=(n,m,mul)=>{ n=clamp(Math.round(n)||2,2,8); const E=[]; for(let a=mul?1:0;a<n;a++) if(!mul||gcd(a,n)===1) E.push(a);
  const op=(a,b)=>mul?(a*b)%n:(a+b)%n, e=mul?1:0; let g=Math.round(m)%n; if(!E.includes(g)) g=E.find(v=>v>=g)!=null?E.find(v=>v>=g):E[E.length-1];
  const T=E.map(a=>E.map(b=>op(a,b))), inv=a=>E.find(b=>op(a,b)===e), pw=x=>{ const S=[x]; let y=x; while(y!==e&&S.length<20){ y=op(y,x); S.push(y); } return S; };
  const S=pw(g), ord=x=>pw(x).length, gens=E.filter(x=>ord(x)===E.length);
  return {n,mul,E,T,e,g,gi:inv(g),S,o:S.length,N:E.length,gens,cyc:gens.length>0,inv,ord,Gs:mul?'ℤ'+subs(n)+'*':'ℤ'+subs(n),ops:(mul?'×':'+')+subs(n),set:'⦃'+E.join(', ')+'⦄'}; };
function drawGrp(c,W,H,r,t){ const G=r.G, k=G.N, fin=t>=999, cs=Math.min(46,330/(k+1)), gx=40, gy=86, st=fin?G.o:Math.floor(t*1.2)%(G.o+2), hiS=new Set(G.S.slice(0,Math.min(st,G.o)));
  label(c,'('+G.Gs+', '+G.ops+')  '+G.set,gx+cs*(k+1)/2,40,THEME.ink,17);
  c.font='800 '+Math.round(cs*0.42)+'px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=-1;i<k;i++) for(let j=-1;j<k;j++){ const x=gx+(j+1)*cs, y=gy+(i+1)*cs; if(i<0&&j<0){ c.fillStyle=THEME.gold; c.fillText(G.ops,x+cs/2,y+cs/2); continue; }
    const hdr=i<0||j<0, v=hdr?(i<0?G.E[j]:G.E[i]):G.T[i][j], gRow=i>=0&&G.E[i]===G.g;
    c.fillStyle=hdr?'rgba(255,255,255,0.08)':v===G.e?'rgba(61,220,151,0.28)':gRow?'rgba(255,201,77,0.22)':THEME.panel; c.fillRect(x+1,y+1,cs-2,cs-2);
    if(gRow&&j>=0&&hiS.has(G.E[j])&&G.S.includes(v)){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(x+2,y+2,cs-4,cs-4); }
    c.fillStyle=hdr?THEME.gold:THEME.ink; c.fillText(String(v),x+cs/2,y+cs/2+1); }
  c.fillStyle=THEME.good; c.font='800 14px '+CF; c.textAlign='left'; c.fillText('e = '+G.e+' · '+tx('gc.pair'),gx,gy+cs*(k+1)+24,370);
  // cycle of g: elements on a circle, jumps × g (or + g)
  const cx=560, cy=190, R=96, pos=i=>[cx+R*Math.sin(2*Math.PI*i/k),cy-R*Math.cos(2*Math.PI*i/k)];
  c.strokeStyle=THEME.grid; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  for(let i=0;i<Math.min(st,G.o);i++){ const a=i?G.E.indexOf(G.S[i-1]):G.E.indexOf(G.e), b=G.E.indexOf(G.S[i]); const [x1,y1]=pos(a), [x2,y2]=pos(b); if(a!==b) arrow(c,x1,y1,x2,y2,THEME.gold,'',2.5); }
  G.E.forEach((v,i)=>{ const [x,y]=pos(i), on=hiS.has(v)||v===G.e; c.fillStyle=on?THEME.gold:THEME.panel; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.stroke();
    c.fillStyle=on?'#1e2240':THEME.ink; c.font='800 15px '+CF; c.fillText(String(v),x,y+1); });
  label(c,'⟨'+G.g+'⟩ = ⦃'+G.S.slice(0,Math.min(Math.max(st,1),G.o)).join(', ')+(st<G.o?', …':'')+'⦄',cx,cy+R+34,THEME.gold,15);
  readout(c,['✓ '+tx('gc.closed'),'✓ '+tx('gc.assoc'),'e = '+G.e+',  '+G.g+'⁻¹ = '+G.gi,'|G| = '+G.N+',  |⟨'+G.g+'⟩| = '+G.o,tx('gc.lag',{o:G.o,n:G.N}),(G.cyc?'✓ ':'✗ ')+tx(G.cyc?'gc.cyc':'gc.ncyc',{g:G.gens.join(', '),n:G.N})],420,350);
  c.save(); c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(G.mul?'✖️':'🕒',880,70+(fin?0:4*Math.sin(t*2))); c.restore(); }
// view 5 (US HS Precalculus, F-BF.B.4c): read inverse values from a graph or a table — f(x) = x²/4 (x ≥ 0), f⁻¹(x) = 2√x, mirror in y = x  GRAPHINV_DONE
const FG=x=>x*x/4, F4=v=>fmt(v,4);
function drawGI(c,W,H,p,r,t){ const fin=t>=999, x=r.gx, y=FG(x), O=[80,480], S=42, P=(a,b)=>[O[0]+a*S,O[1]-b*S], k=fin?1:clamp(((t%7)/7-0.1)/0.5,0,1);
  c.save();
  // grid and axes 0 … 9
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=9;i++){ c.beginPath(); c.moveTo(...P(i,0)); c.lineTo(...P(i,9)); c.moveTo(...P(0,i)); c.lineTo(...P(9,i)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(...P(0,9.3)); c.lineTo(...P(0,0)); c.lineTo(...P(9.3,0)); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<=9;i+=3){ c.fillText(String(i),...P(i,-0.15)); } c.textAlign='right'; c.textBaseline='middle'; for(let i=3;i<=9;i+=3) c.fillText(String(i),O[0]-6,P(0,i)[1]);
  // y = x, f and f⁻¹
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([7,6]); c.beginPath(); c.moveTo(...P(0,0)); c.lineTo(...P(9,9)); c.stroke(); c.setLineDash([]); label(c,'y = x',...P(9.1,8.4),THEME.muted,13);
  const curve=(g,col)=>{ c.strokeStyle=col; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=60;i++){ const u=6*i/60, [a,b]=g(u); i?c.lineTo(...P(a,b)):c.moveTo(...P(a,b)); } c.stroke(); };
  curve(u=>[u,FG(u)],THEME.vel); curve(u=>[FG(u),u],THEME.force);
  label(c,'f(x) = x²/4',...P(5.2,8.4),THEME.vel,14); label(c,'f⁻¹(x) = 2√x',...P(7.6,4.6),THEME.force,14);
  // the point on f, its mirror image on f⁻¹ (moving across y = x), and the read-off lines
  const A=P(x,y), B=P(y,x), M=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k];
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(...A,7,0,7); c.fill(); label(c,'('+F4(x)+', '+F4(y)+')',A[0]+12,A[1]+18,THEME.vel,13,'left');
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(...M,6+(fin?0:2*Math.sin(t*5)),0,7); c.fill();
  if(k>=1){ c.fillStyle=THEME.force; c.beginPath(); c.arc(...B,7,0,7); c.fill(); label(c,'('+F4(y)+', '+F4(x)+')',B[0]-10,B[1]-20,THEME.force,13,'right');
    c.strokeStyle=THEME.force; c.lineWidth=1.5; c.setLineDash([3,4]); c.beginPath(); c.moveTo(B[0],O[1]); c.lineTo(...B); c.lineTo(O[0],B[1]); c.stroke(); c.setLineDash([]); }
  // table of f, the matching column highlighted: read f(x) in the bottom row, x above it
  const tx0=520, ty0=86, cw=56, rh=36, xs=[0,1,2,3,4,5,6], hit=xs.findIndex(v=>Math.abs(v-x)<1e-9);
  c.fillStyle=THEME.panel; rr(c,tx0-80,ty0-40,cw*7+96,rh*2+70,12); c.fill(); label(c,tx('c.tab'),tx0+cw*3.5,ty0-20,THEME.ink,14);
  c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle';
  [['x',THEME.vel],['f(x)',THEME.force]].forEach(([h,col],j)=>{ c.fillStyle=col; c.fillText(h,tx0-40,ty0+rh*j+rh/2); });
  xs.forEach((v,i)=>{ if(i===hit){ c.fillStyle=THEME.gold; c.globalAlpha=0.35; c.fillRect(tx0+i*cw+2,ty0+2,cw-4,rh*2-4); c.globalAlpha=1; }
    c.fillStyle=THEME.ink; c.fillText(String(v),tx0+i*cw+cw/2,ty0+rh/2); c.fillText(F4(FG(v)),tx0+i*cw+cw/2,ty0+rh*1.5); c.strokeStyle=THEME.grid; c.strokeRect(tx0+i*cw,ty0,cw,rh*2); });
  if(hit>=0) arrow(c,tx0+hit*cw+cw/2+20,ty0+rh*1.6,tx0+hit*cw+cw/2+20,ty0+rh*0.4,THEME.gold,'',2.5);
  label(c,hit>=0?tx('c.readup'):tx('c.between'),tx0+cw*3.5,ty0+rh*2+18,THEME.gold,13);
  readout(c,['f('+F4(x)+') = '+F4(x)+'² ÷ 4 = '+F4(y),'f⁻¹('+F4(y)+') = 2√'+F4(y)+' = '+F4(x),'('+F4(x)+', '+F4(y)+') ⇄ ('+F4(y)+', '+F4(x)+')',tx('c.mirror')],540,290);
  c.restore(); }
// view 4: a relation R on A = {1 … n}; REL = which relation (a safe default when missing)
const REL=['a ~ b','a ≤ b','a < b','a ≠ b'], RK=['eq','le','lt','ne'];
const relOf=(p,n,g)=>{ const k=Math.max(0,REL.indexOf(p.rel)), grp=i=>Math.floor(i*g/n), M=[];
  for(let a=0;a<n;a++){ M.push([]); for(let b=0;b<n;b++) M[a].push(k===0?grp(a)===grp(b):k===1?a<=b:k===2?a<b:a!==b); }
  let refl=true, sym=true, tran=true, pairs=0;
  for(let a=0;a<n;a++){ if(!M[a][a]) refl=false; for(let b=0;b<n;b++){ if(M[a][b]){ pairs++; if(!M[b][a]) sym=false; for(let c=0;c<n;c++) if(M[b][c]&&!M[a][c]) tran=false; } } }
  const eqv=refl&&sym&&tran; return {k,key:RK[k],M,refl,sym,tran,eqv,pairs,cls:k===0?g:eqv?n:0,grp}; };
const KID=['👧','👦','🧒','👩','🧑','👨','👱','🧕'], FOOD=['🍎','🍌','🥛','🍞','🧃','🥚','🧀','🍫'], AMT=[1,2,5,10,20,50,100,200];
// what the elements of A, B, C are in each example, and the second function g: B → C (as an index map)
const EXD={
  roll:{A:i=>KID[i],B:j=>String(j+1),g:j=>j>>1,C:k=>String(k+1)},
  shirt:{A:i=>KID[i],B:j=>String(36+2*j),g:j=>j,C:k=>String(300+50*k)},
  money:{A:i=>String(AMT[i]),B:j=>String(80*AMT[j]),g:j=>j,C:k=>String(80*AMT[k]+20)},
  bill:{A:i=>FOOD[i],B:j=>String(20+10*j),g:j=>j,C:k=>fmt((20+10*k)*1.1)}
};
const exd=ex=>EXD[ex&&ex.id]||EXD.roll;
const fact=k=>{ let f=1; for(let i=2;i<=k;i++) f*=i; return f; };
const kindOf=(one,onto)=>one&&onto?'bij':one?'one':onto?'onto':'many';
// g∘f for the board: g from the example, composite images, one-one / onto
const comp=(r,ex)=>{ const d=exd(ex), g=[]; for(let j=0;j<r.m;j++) g.push(d.g(j)); const cs=Math.max(...g)+1, h=r.f.map(j=>g[j]);
  const one=new Set(h).size===h.length, onto=new Set(h).size===cs; return {g,cs,h,one,onto,kind:kindOf(one,onto)}; };
TB.topic({
id:ID, subj:'math', ord:97, short:"f: A → B, g∘f, f⁻¹",
hint:[],
// one-one / onto / bijection / inverse function / g∘f words beat Functions (function, f(x), domain) and Inverse Trig (inverse)
route:[{re:'lagrange.?s? (theorem|teorema)[^.?]*(sub)?group|(sub)?group[^.?]*lagrange|teorema de lagrange[^.?]*grupo|grupo[^.?]*lagrange|लाग्रांज[^.?]*समूह|समूह[^.?]*लाग्रांज|లాగ్రాంజ్[^.?]*సమూహ|సమూహ[^.?]*లాగ్రాంజ్|லக்ராஞ்சி[^.?]*குல|குல[^.?]*லக்ராஞ்சி|ಲಗ್ರಾಂಜ್[^.?]*ಗುಂಪ|ಗುಂಪ[^.?]*ಲಗ್ರಾಂಜ್', s:46},{re:'group theory|cayley table|tabla de cayley|cyclic (sub)?group|grupo c[ií]clico|lagrange.?s theorem (for|on|in) (groups|group theory)|identity element|teor[ií]a de grupos|समूह सिद्धांत|केली सारणी|సమూహ సిద్ధాంత|కేలీ పట్టిక|குலக் கோட்பாடு|கேலி அட்டவணை|ಗುಂಪು ಸಿದ್ಧಾಂತ|ಕೇಲಿ ಕೋಷ್ಟಕ', kw:'grpw', s:30},{re:'one[- ]one|one[- ]to[- ]one|injecti|surjecti|bijecti|many[- ](one|to[- ]one)|\\bonto (function|map)|\\b(is|not|and|or) onto\\b|invertible|inverse (of a |of the |of )?(function|map|conversion)|composite function|composition of functions|\\bg\\s*∘\\s*f\\b|\\bgof\\b|\\bf\\s*∘\\s*g\\b|arrow diagram|equivalence relation|reflexive|transitive relation|inyectiva|sobreyectiva|biyectiva|funci[oó]n (inversa|compuesta)|relaci[oó]n de equivalencia', kw:'rlb', s:26},
  {re:'(प्रतिलोम फलन|व्युत्क्रम फलन|విలోమ ప్రమేయ|நேர்மாறு சார்ப|ವಿಲೋಮ ಫಲನ|inverse function|función inversa)[^.?]*(y\\s*=\\s*x|ग्राफ|గ్రాఫ్|வரைபட|ನಕ್ಷೆ|graph|gráfica|table|tabla)|(y\\s*=\\s*x|दर्पण|దర్పణ|ஆடி|ಕನ್ನಡಿ|mirror|reflejo)[^.?]*(प्रतिलोम|व्युत्क्रम|విలోమ|நேர்மாறு|ವಿಲೋಮ|inverse|inversa)', s:26}],   // inverse read from a graph / table, mirror in y = x
formula:'one-one: f(x₁) = f(x₂) ⇒ x₁ = x₂ · onto: range = B · (g∘f)(x) = g(f(x)) · f⁻¹ exists ⇔ f is one-one and onto',
params:{ n:{l:'p.n',u:'',min:1,max:8,step:1}, m:{l:'p.m',u:'',min:1,max:8,step:1}, r:{l:'p.r',u:'',min:1,max:8,step:1}, view:{l:'p.view',choice:VIEW}, rel:{l:'p.rel',choice:REL}, x:{l:'p.x',u:'',min:0,max:6,step:0.5} },
examples:[
  {id:'roll',set:{n:6,m:8,r:6,view:'f',x:3}},
  {id:'shirt',set:{n:8,m:5,r:4,view:'f',x:2}},
  {id:'money',set:{n:5,m:5,r:5,view:'f⁻¹',x:3}},
  {id:'bill',set:{n:4,m:4,r:4,view:'g∘f',x:4}},
  {id:'clock',set:{n:6,m:4,r:4,view:'(ℤₙ, +ₙ)',x:3}}
],
calc(p){ const ci=(k,d)=>{ const v=Math.round(+p[k]); return isFinite(v)?clamp(v,1,8):d; };
  const n=ci('n',4), m=ci('m',4), r=Math.min(ci('r',4),n,m), vi=Math.max(0,VIEW.indexOf(p.view)), f=[];
  for(let i=0;i<n;i++) f.push(Math.floor(i*r/n));
  const one=r===n, onto=r===m, tot=Math.pow(m,n), inj=n<=m?fact(m)/fact(m-n):0, bij=n===m?fact(n):0;
  const g=Math.min(ci('r',4),n), R=relOf(p,n,g);   // the relation view: r = number of groups for a ~ b
  const gx=isFinite(+p.x)?clamp(+p.x,0,6):3, G=vi>=5?grpOf(n,ci('m',4),vi===6):null; return {G,n,m,r,f,one,onto,bij:one&&onto,kind:kindOf(one,onto),vi,view:VIEW[vi],tot,inj,nb:bij,g,R,gx,gy:FG(gx)}; },
vals(p,r,ex){ const yn=b=>tx(b?'v.yes':'v.no');
  if(r.vi>=5){ const G=r.G; return [[tx('gv.G'),'('+G.Gs+', '+G.ops+') = '+G.set],['|G|',String(G.N)],[tx('gv.e'),String(G.e)],[tx('gv.inv')+' '+G.g,String(G.gi)],['⟨'+G.g+'⟩','⦃'+G.S.join(', ')+'⦄'],[tx('gv.og')+' '+G.g,String(G.o)],['|G| ÷ |⟨'+G.g+'⟩|',G.N+' ÷ '+G.o+' = '+G.N/G.o],[tx('gv.cyc'),G.cyc?tx('v.yes')+' ('+G.gens.join(', ')+')':tx('v.no')]]; }
  if(r.vi===4) return [['f(x)','x²/4, x ≥ 0'],['f⁻¹(x)','2√x'],['x',F4(r.gx)],['f(x)',F4(r.gy)],['f⁻¹('+F4(r.gy)+')',F4(r.gx)],[tx('v.mir'),'('+F4(r.gx)+', '+F4(r.gy)+') ⇄ ('+F4(r.gy)+', '+F4(r.gx)+')']];
  if(r.vi===3){ const R=r.R; return [['n(A)',String(r.n)],['R',REL[R.k]],[tx('v.pairs'),R.pairs+' / '+r.n*r.n],[tx('k.refl'),yn(R.refl)],[tx('k.sym'),yn(R.sym)],[tx('k.tran'),yn(R.tran)],[tx('k.eqv'),yn(R.eqv)],[tx('v.rels'),'2^'+r.n*r.n]]; }
  const out=[['n(A), n(B)',r.n+', '+r.m],[tx('v.range'),r.r+' / '+r.m],[tx('v.one'),yn(r.one)],[tx('v.onto'),yn(r.onto)],
    [tx('v.type'),tx('k.'+r.kind)],[tx('v.inv'),yn(r.bij)],[tx('v.tot'),r.m+'^'+r.n+' = '+fmt(r.tot,0)],[tx('v.inj'),fmt(r.inj,0)]];
  if(r.vi===2){ const C=comp(r,ex); out.push(['g∘f',tx('k.'+C.kind)]); } return out; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), q=v=>v===1?'1':'N';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}. Keys ending in 1/N pick the singular/plural sentence.
  if(r.vi>=5){ const G=r.G, v={n:r.n,N:G.N,set:G.set,e:G.e,g:G.g,gi:G.gi,S:G.S.join(', '),o:G.o};
    out.push(S(r.vi===6?'g1m'+q(G.N):'g1a',v));
    out.push(S('g2',v));
    out.push(S('g3'+q(G.o),v)+(G.cyc?' '+S('cyc'):''));
    out.push(S('gtry')); return out; }
  if(r.vi===4){ const v={gx:F4(r.gx),gy:F4(r.gy)}; out.push(S('inv1',v));
    out.push(S('inv2',v));
    out.push(S('invtry')); return out; }
  if(r.vi===3){ const R=r.R, yn=b=>S(b?'yes':'no');
    out.push(S('rel1',{n:r.n,rule:REL[R.k],pairs:R.pairs,nn:r.n*r.n}));
    out.push(S('rel2'));
    out.push(S('rel3',{a:yn(R.refl),b:yn(R.sym),c:yn(R.tran)})+' '+S(R.eqv?'eqv':'neqv'));
    out.push(S('reltry')); return out; }
  const v={n:r.n,m:r.m,r:r.r,u:r.m-r.r};
  out.push(ex.id==='roll'?S('roll'+q(r.n),v):['shirt','money','bill'].includes(ex.id)?S(ex.id+q(r.n)+q(r.m),v):S('rule',v));
  out.push(S('fdef'));
  out.push(S(r.r===r.m?'all'+q(r.m):'only'+q(r.r),v)+' '+(r.one?S(r.n===1?'oneOnly':'oneAll'):S('notOne'+q(r.r),v))+' '+(r.onto?S('onto'):S('notOnto'+q(r.m-r.r),v)));
  out.push(S(r.bij?'bij':'nbij'));
  if(r.vi===2) out.push(S('comp',{kind:tx('k.'+comp(r,ex).kind)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.vi>=5){ const G=r.G, o={G:G.Gs+' = '+G.set,op:G.ops,e:G.e,g:G.g,gi:G.gi,S:'⦃'+G.S.join(', ')+'⦄',o:G.o,n:G.N,gens:G.gens.join(', ')};
    return [tx('tg.1',o),tx('tg.2',o),tx('tg.3',o),tx(G.cyc?'tg.4c':'tg.4n',o),tx('t5')]; }
  return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const o={n:r.n,m:r.m,r:r.r,tot:fmt(r.tot,0),inj:fmt(r.inj,0),left:r.m-r.r,ct:r.vi===2?tx('k.'+comp(r,ex).kind):tx('k.'+r.kind)};
  const id=EXD[ex&&ex.id]?ex.id:'roll';
  if(r.vi===4){ const g={x:F4(r.gx),y:F4(r.gy)}; return [tx('gr.t1',g),tx('gr.t2',g),tx('gr.t3',g),tx('t4.inv',o)]; }
  if(r.vi===3){ const R=r.R, yn=b=>tx(b?'v.yes':'v.no'), fails=[['refl','k.refl'],['sym','k.sym'],['tran','k.tran']].filter(([k])=>!R[k]).map(([,s])=>tx(s)).join(', ');
    const q={n:r.n,nn:r.n*r.n,p:R.pairs,rel:REL[R.k],R:yn(R.refl),S:yn(R.sym),T:yn(R.tran),g:R.cls,fail:fails};
    return [tx('t1r',q),tx(R.eqv?'t2r':'t2rn',q),tx('t3r.'+R.key,q),tx('t4r'),tx('t5')]; }
  return [tx('t1.'+r.kind,o),tx('t2',o),tx('t3.'+id,o),tx('t4.'+['f','inv','gf'][r.vi],o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const d=exd(ex), id=EXD[ex&&ex.id]?ex.id:'roll', fin=t>=999, gf=r.vi===2, inv=r.vi===1;
  sky(c,W,H);
  const bg={roll:'rgba(255,183,77,0.10)',shirt:'rgba(129,199,132,0.12)',money:'rgba(255,213,79,0.12)',bill:'rgba(240,98,146,0.10)'}[id];
  c.fillStyle=bg; c.fillRect(0,0,W,H);
  if(r.vi===3){ this._drawR(c,W,H,r,t,d); return; }
  if(r.vi>=5){ drawGrp(c,W,H,r,t); return; }
  if(r.vi===4){ drawGI(c,W,H,p,r,t); return; }
  const C=gf?comp(r,ex):null, xs=gf?[100,320,540]:[160,450], cy=290;
  const pos=(k,i)=>{ const sp=Math.min(48,380/k); return cy+(i-(k-1)/2)*sp; };
  const set=(x,k,lab,name,lf)=>{ const ry=Math.max(70,Math.min(48,380/k)*k/2+26);
    c.fillStyle='rgba(255,255,255,0.07)'; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.ellipse(x,cy,62,ry,0,0,7); c.fill(); c.stroke();
    label(c,name,x,cy-ry-34,THEME.ink,15); label(c,lab,x,cy-ry-10,THEME.muted,13);
    for(let i=0;i<k;i++){ const y=pos(k,i); c.fillStyle=THEME.panel; rr(c,x-34,y-17,68,34,9); c.fill();
      c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lf(i),x,y+1,62); } };
  // a progress that draws the arrows one by one
  const nA=r.n+(gf?r.m:0), u=fin?1e9:(t%7)/5*nA;
  const fArr=(x1,x2,from,to,k1,k2,col,i)=>{ if(i>u) return; arrow(c,x1+36,pos(k1,from),x2-38,pos(k2,to),col,'',3); };
  set(xs[0],r.n,exT(this,ex,'A'),'A',d.A); set(xs[1],r.m,exT(this,ex,'B'),'B',d.B);
  if(gf) set(xs[2],C.cs,exT(this,ex,'C'),'C',d.C);
  // rings on B: elements never hit (into) and elements hit more than once (many-one)
  const hits=new Array(r.m).fill(0); r.f.forEach(j=>hits[j]++);
  hits.forEach((h,j)=>{ if(h===1) return; const y=pos(r.m,j); c.strokeStyle=h?THEME.gold:THEME.force; c.lineWidth=3; c.setLineDash(h?[]:[5,4]); rr(c,xs[1]-39,y-21,78,42,11); c.stroke(); c.setLineDash([]); });
  if(inv&&r.bij){ r.f.forEach((j,i)=>{ if(i>u) return; arrow(c,xs[1]-38,pos(r.m,j),xs[0]+36,pos(r.n,i),THEME.good,'',3); });
    label(c,'f⁻¹: B → A',(xs[0]+xs[1])/2,60,THEME.good,17); }
  else { r.f.forEach((j,i)=>fArr(xs[0],xs[1],i,j,r.n,r.m,THEME.vel,i)); label(c,'f: A → B',(xs[0]+xs[1])/2,60,THEME.vel,17); }
  if(gf){ C.g.forEach((k,j)=>fArr(xs[1],xs[2],j,k,r.m,C.cs,THEME.force,r.n+j)); label(c,'g: B → C',(xs[1]+xs[2])/2,60,THEME.force,17);
    // the composite path of the first element of A, highlighted
    const i0=fin?0:Math.floor(t/2)%r.n, j0=r.f[i0], k0=C.g[j0];
    c.strokeStyle=THEME.gold; c.lineWidth=5; c.globalAlpha=0.6; c.beginPath(); c.moveTo(xs[0]+36,pos(r.n,i0)); c.lineTo(xs[1]-38,pos(r.m,j0)); c.moveTo(xs[1]+36,pos(r.m,j0)); c.lineTo(xs[2]-38,pos(C.cs,k0)); c.stroke(); c.globalAlpha=1;
    label(c,'(g∘f)('+d.A(i0)+') = '+d.C(k0),xs[1],515,THEME.gold,15); }
  if(inv&&!r.bij) label(c,'✗ f⁻¹ · '+tx('c.noinv'),(xs[0]+xs[1])/2,515,THEME.force,16);
  // right panel
  const px=gf?640:600;
  readout(c,['n(A) = '+r.n+', n(B) = '+r.m,tx('c.range')+' = '+r.r,(r.one?'✓ ':'✗ ')+tx('k.oneone'),(r.onto?'✓ ':'✗ ')+tx('k.ontos'),
    (r.bij?'✓ ':'✗ ')+'f⁻¹'],px,90);
  label(c,tx('k.'+r.kind),px+150,300,r.bij?THEME.good:THEME.gold,17);
  if(gf) label(c,'g∘f: '+tx('k.'+C.kind),px+150,340,THEME.gold,15);
  if(hits.some(h=>h===0)) label(c,'◌ '+tx('c.unused'),px+150,gf?380:340,THEME.force,14);
  if(hits.some(h=>h>1)) label(c,'◯ '+tx('c.shared'),px+150,gf?415:375,THEME.gold,14);
  const ic={roll:'📋',shirt:'👕',money:'🔄',bill:'🧾'}[id];
  c.save(); c.font='50px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,px+150,470+(fin?0:5*Math.sin(t*2))); c.restore();
},
// the relation view: the n × n grid of ordered pairs (a, b), filled where a R b; the diagonal shows reflexivity
_drawR(c,W,H,r,t,d){ const R=r.R, n=r.n, fin=t>=999, cs=Math.min(48,340/n), gx=110, gy=120, u=fin?1e9:(t%7)/5*n*n;
  const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#26c6da','#ff7043','#8d6e63'];
  label(c,'R = ⦃(a, b) : '+REL[R.k]+'⦄',gx+cs*n/2,34,THEME.ink,17); label(c,tx('rd.'+R.key),gx+cs*n/2,62,THEME.muted,13);
  c.font='800 '+Math.round(cs*0.42)+'px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<n;i++){ c.fillStyle=THEME.ink; c.fillText(d.A(i),gx-cs/2-4,gy+cs*i+cs/2,cs); c.fillText(d.A(i),gx+cs*i+cs/2,gy-cs/2+4,cs); }
  for(let a=0;a<n;a++) for(let b=0;b<n;b++){ const x=gx+b*cs, y=gy+a*cs; c.strokeStyle=a===b?THEME.gold:THEME.grid; c.lineWidth=a===b?2.5:1; c.strokeRect(x+1,y+1,cs-2,cs-2);
    if(R.M[a][b]&&a*n+b<=u){ c.fillStyle=R.k===0?COL[R.grp(a)%8]:R.M[b][a]?THEME.good:THEME.vel; c.beginPath(); c.arc(x+cs/2,y+cs/2,cs*0.3,0,7); c.fill(); } }
  label(c,'a↓ b→',gx-cs/2-6,gy-cs/2+2,THEME.muted,11);
  const px=gx+cs*n+60;
  readout(c,[(R.refl?'✓ ':'✗ ')+tx('k.refl'),(R.sym?'✓ ':'✗ ')+tx('k.sym'),(R.tran?'✓ ':'✗ ')+tx('k.tran'),(R.eqv?'✓ ':'✗ ')+tx('k.eqv')],Math.min(px,620),110);
  if(R.eqv&&R.k===0){ let y=330; for(let g=0;g<R.cls&&g<6;g++){ const mem=[]; for(let i=0;i<n;i++) if(R.grp(i)===g) mem.push(d.A(i));
      c.fillStyle=COL[g%8]; c.beginPath(); c.arc(Math.min(px,620)+10,y,8,0,7); c.fill(); label(c,'⦃'+mem.join(', ')+'⦄',Math.min(px,620)+30,y,THEME.ink,14,'left'); y+=30; }
    label(c,tx('c.cls')+': '+R.cls,Math.min(px,620)+120,300,THEME.gold,15); }
  else label(c,tx('c.pairs')+': '+R.pairs+' / '+n*n,Math.min(px,620)+120,320,THEME.gold,15);
  c.save(); c.font='46px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🔗',870,470+(fin?0:5*Math.sin(t*2))); c.restore(); },
problems(p,r,ex){ const B=this.problemsB(p,r,ex); return r.vi>=5?B:B.concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const ans=tx('k.'+r.kind)+' · '+tx(r.bij?'a.inv':'a.noinv');
  const cur={from:true,q:tx('q1',{n:r.n,m:r.m,r:r.r}),
    steps:[tx('s1a',{n:r.n,r:r.r,v:tx(r.one?'k.oneone':'k.notone')}),tx('s1b',{m:r.m,r:r.r,v:tx(r.onto?'k.ontos':'k.into')}),tx(r.bij?'s1c':'s1d')],ans};
  // 2: how many functions, how many one-one
  const a2=rint(2,3), b2=rint(a2,5), t2=Math.pow(b2,a2), i2=fact(b2)/fact(b2-a2);
  const q2={q:tx('q2',{a:a2,b:b2}),steps:[`${b2} × ${b2}${a2===3?' × '+b2:''} = ${b2}^${a2} = ${t2}`,`${b2}!/(${b2} − ${a2})! = ${i2}`],ans:tx('a2',{t:t2,i:i2})};
  // 3: g∘f and f∘g at a point
  const a3=rint(2,4), b3=rint(-3,5), c3=rint(1,6), k3=rint(1,4), sb=b3<0?'− '+(-b3):'+ '+b3;
  const fk=a3*k3+b3, gfk=fk*fk+c3, gk=k3*k3+c3, fgk=a3*gk+b3;
  const q3={q:tx('q3',{f:`${a3}x ${sb}`,g:`x² + ${c3}`,k:k3}),steps:[`f(${k3}) = ${fk}, (g∘f)(${k3}) = g(${fk}) = ${fk}² + ${c3} = ${gfk}`,`g(${k3}) = ${gk}, (f∘g)(${k3}) = f(${gk}) = ${a3} × ${gk} ${sb} = ${fgk}`],
    ans:`(g∘f)(${k3}) = ${gfk}, (f∘g)(${k3}) = ${fgk}`};
  // 4: inverse of a linear map (a conversion with a fixed fee)
  const a4=pick([2,3,4,5,10]), b4=rint(1,9)*pick([1,-1]), y4=rint(2,12), v4=a4*y4+b4, s4=b4<0?'− '+(-b4):'+ '+b4, s4r=b4<0?'+ '+(-b4):'− '+b4;
  const q4={q:tx('q4',{f:`${a4}x ${s4}`,v:v4}),steps:[`y = ${a4}x ${s4} ⇒ x = (y ${s4r}) ÷ ${a4}`,`f⁻¹(x) = (x ${s4r}) ÷ ${a4}`,`f⁻¹(${v4}) = (${v4} ${s4r}) ÷ ${a4} = ${y4}`],ans:`f⁻¹(${v4}) = ${y4}`};
  // 5: a binary operation on ℤ — evaluate, commutative?, associative?
  const OPS=[['a + b + k',(a,b,k)=>a+b+k,1,1],['ab + k',(a,b,k)=>a*b+k,1,0],['a − b + k',(a,b,k)=>a-b+k,0,0],['|a − b| + k',(a,b,k)=>Math.abs(a-b)+k,1,0],['a + b − kab',(a,b,k)=>a+b-k*a*b,1,1]];
  const [oe,of,oc,oa]=pick(OPS), k5=rint(1,4), x5=rint(1,6), y5=x5+rint(1,4), ex5=oe.replace('kab',k5===1?'ab':k5+'ab').replace('k',String(k5)), yn=b=>tx(b?'v.yes':'v.no');
  let T5=[1,2,3]; if(!oa) for(const a of [1,2,3]) for(const b of [1,2,3]) for(const c of [1,2,3]) if(of(of(a,b,k5),c,k5)!==of(a,of(b,c,k5),k5)&&T5[0]===1&&T5[1]===2&&T5[2]===3&&of(of(1,2,k5),3,k5)===of(1,of(2,3,k5),k5)) T5=[a,b,c];
  const [a5,b5,c5]=T5;
  const q5={q:tx('q5',{e:ex5,x:x5,y:y5}),steps:[`${x5} * ${y5} = ${of(x5,y5,k5)}, ${y5} * ${x5} = ${of(y5,x5,k5)}`,`(${a5} * ${b5}) * ${c5} = ${of(of(a5,b5,k5),c5,k5)}, ${a5} * (${b5} * ${c5}) = ${of(a5,of(b5,c5,k5),k5)}`],
    ans:tx('a5',{x:x5,y:y5,v:of(x5,y5,k5),c:yn(oc),s:yn(oa)})};
  if(r.vi===3){ const R=r.R, yn2=b=>tx(b?'v.yes':'v.no');
    const c1={from:true,q:tx('q1r',{n:r.n,rel:REL[R.k]}),steps:[tx('s1r',{n:r.n,v:yn2(R.refl)}),tx('s2r',{v:yn2(R.sym)}),tx('s3r',{v:yn2(R.tran)})],ans:tx(R.eqv?'a.eqv':'a.neqv',{g:R.cls})};
    // 6: congruence mod k on {1 … N}: classes
    const k6=rint(2,5), N6=k6*rint(2,3)+rint(0,k6-1), cl=[]; for(let v=1;v<=N6;v+=k6) cl.push(v);
    const q6={q:tx('q6',{k:k6,N:N6}),steps:[tx('s6',{k:k6}),`[1] = ⦃${cl.join(', ')}⦄`],ans:tx('a6',{k:k6,c:cl.join(', ')})};
    // 7: how many relations on a set
    const n7=rint(2,4), t7=Math.pow(2,n7*n7), r7=Math.pow(2,n7*n7-n7);
    const q7={q:tx('q7',{n:n7}),steps:[`n(A × A) = ${n7}² = ${n7*n7} ⇒ 2^${n7*n7} = ${t7}`,`${tx('k.refl')}: ${n7} (a, a) ⇒ 2^${n7*n7-n7} = ${r7}`],ans:tx('a7',{t:t7,r:r7})};
    return [c1,q5,q6,q7]; }
  if(r.vi>=5){ const G=r.G, gi=G.E.indexOf(G.g);
    const c1={from:true,q:tx('qg1',{G:G.Gs+' = '+G.set,op:G.ops,g:G.g}),steps:[tx('sg1',{g:G.g,row:G.T[gi].join(', ')}),'e = '+G.e+', '+G.g+' '+G.ops.charAt(0)+' '+G.gi+' = '+G.e+' ⇒ '+G.g+'⁻¹ = '+G.gi,'⟨'+G.g+'⟩ = ⦃'+G.S.join(', ')+'⦄ ⇒ '+tx('gv.og')+' '+G.g+' = '+G.o],ans:'e = '+G.e+', '+G.g+'⁻¹ = '+G.gi+', |'+G.g+'| = '+G.o};
    const n2=pick([6,8,10,12,15]), dv=[]; for(let d=1;d<=n2;d++) if(n2%d===0) dv.push(d); const k2=pick([4,5,7].filter(v=>v!==n2));
    const q2g={q:tx('qg2',{n:n2,k:k2}),steps:[tx('sg2',{n:n2,d:dv.join(', ')}),tx(n2%k2===0?'sg2y':'sg2n',{k:k2,n:n2})],ans:tx(n2%k2===0?'ag2y':'ag2n',{d:dv.join(', '),k:k2})};
    const n3=pick([6,8,9,10,12]), g3=pick([2,3,4,6].filter(v=>v<n3)), o3=n3/gcd(n3,g3), M3=[]; for(let i=1;i<=o3;i++) M3.push((g3*i)%n3);
    const q3g={q:tx('qg3',{n:n3,g:g3,Z:'ℤ'+subs(n3),op:'+'+subs(n3)}),steps:[M3.join(', '),tx('sg3',{n:n3,g:g3,h:gcd(n3,g3),o:o3})],ans:String(o3)};
    return [c1,q2g,q3g,q5]; }
  if(r.vi===4){ const g={x:F4(r.gx),y:F4(r.gy)}; const c1={from:true,q:tx('gr.q1',g),steps:[tx('gr.s1',g),`f⁻¹(x) = 2√x ⇒ f⁻¹(${g.y}) = 2 × √${g.y} = ${g.x}`],ans:`f⁻¹(${g.y}) = ${g.x}`};
    return [c1,q4,q3,q2]; }
  return [cur,q2,q3,pick([q4,q5])]; },
// a relation prompt (equivalence, reflexive …) starts from the students example
pickEx(x){ const K=this.KW||{}; return ['relw','req','rle','rlt','rne'].some(g=>(K[g]||[]).some(w=>x.q.includes(w)))?this.examples[0]:null; },
// "6 students", "8 roll numbers", "only 4 sizes are bought" → n, m, r; one-one / onto / bijection / inverse / g∘f words → r, m, view
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), K=x.KW||{};
  if(x.has(q,K.grpw)){ const mul=x.has(q,K.gmul)||/[×x*]\s*(mod|ₙ)|multipl/.test(raw); setP('view',VIEW[mul?6:5]);
    const nm=raw.match(/(?:mod(?:ulo)?|ℤ|\bz)\s*_?\s*(\d)/), gm=raw.match(/(?:element|order of|generated by|generator|⟨|elemento|orden de)\s*(\d)/); let n0=nm?+nm[1]:null, g0=gm?+gm[1]:null;
    nums.forEach(u=>{ if(u.kind==='used'||!Number.isInteger(u.v)) return; if(n0==null){ n0=u.v; u.kind='used'; } else if(u.v===n0&&nm) u.kind='used'; else if(g0==null){ g0=u.v; u.kind='used'; } else if(u.v===g0) u.kind='used'; });
    if(n0!=null) setP('n',n0); if(g0!=null) setP('m',g0); return; }
  if(x.has(q,K.grw)){ setP('view',VIEW[4]); const xm=raw.match(/\bx\s*=\s*(\d+(?:\.\d+)?)/); if(xm){ nums.forEach(u=>{ if(u.at>=xm.index&&u.at<xm.index+xm[0].length) u.kind='used'; }); setP('x',+xm[1]); } return; }
  const after=n=>{ const s=raw.slice(n.at).replace(/^\d+(\.\d+)?/,''), k=s.search(/\d/); return k<0?s:s.slice(0,k); };
  const starts=(s,list)=>(list||[]).some(w=>s.trimStart().startsWith(w)), inside=(s,list)=>(list||[]).some(w=>s.includes(w));
  let n=null, m=null, r=null; const set=(k,v)=>{ setP(k,v); return v; };
  const na=/n\s*\(\s*a\s*\)\s*=\s*(\d+)|\ba\s+has\s+(\d+)/.exec(raw), nb=/n\s*\(\s*b\s*\)\s*=\s*(\d+)|\bb\s+has\s+(\d+)/.exec(raw);
  if(na) n=set('n',+(na[1]||na[2])); if(nb) m=set('m',+(nb[1]||nb[2]));
  nums.forEach(u=>{ if(u.kind==='used'||!Number.isInteger(u.v)) return; const s=after(u);
    if(r==null&&starts(s,K.grp)){ r=set('r',u.v); u.kind='used'; }
    else if(r==null&&inside(s,K.nr)){ r=set('r',u.v); u.kind='used'; }
    else if(n==null&&starts(s,K.na)){ n=set('n',u.v); u.kind='used'; }
    else if(m==null&&starts(s,K.nb)){ m=set('m',u.v); u.kind='used'; } });
  nums.forEach(u=>{ if(u.kind!=='used'&&(na&&u.v===+(na[1]||na[2])||nb&&u.v===+(nb[1]||nb[2]))) u.kind='used'; });
  const P=x.p||{}, N=n!=null?n:+P.n||4, M=m!=null?m:+P.m||4;
  const iv=x.has(q,K.inv)||/f\s*⁻¹|f\s*\^\s*-\s*1|f-1\b/.test(raw), cp=x.has(q,K.comp)||/\bg\s*∘\s*f\b|\bgof\b/.test(raw);
  if(x.has(q,K.bij)||(iv&&m==null)){ if(m==null) set('m',N); set('r',N); }
  else { const one=x.has(q,K.one), onto=x.has(q,K.onto);
    if(one&&r==null){ if(M<N) set('m',N); set('r',N); }
    if(onto&&r==null){ if(N<M) set('n',M); set('r',M); } }
  const rk=[['req',0],['rle',1],['rlt',2],['rne',3]].find(([g])=>x.has(q,K[g]));
  if(rk||x.has(q,K.relw)){ setP('view',VIEW[3]); if(rk) setP('rel',REL[rk[1]]); return; }
  if(iv) setP('view','f⁻¹'); else if(cp) setP('view','g∘f'); else if(x.has(q,K.one)||x.has(q,K.onto)||x.has(q,K.many)||x.has(q,K.bij)) setP('view','f'); },
tests:[
  ["en","one-one function: 6 students get roll numbers from 8 roll numbers","roll",{"n":6,"m":8,"r":6,"view":"f"}],
  ["en","many-one function: 8 students choose from 5 shirt sizes, only 4 sizes are bought","shirt",{"n":8,"m":5,"r":4,"view":"f"}],
  ["en","inverse of a currency conversion: 5 amounts, one-one and onto","money",{"n":5,"m":5,"r":5,"view":"f⁻¹"}],
  ["en","composition g∘f on a bill: 4 items, first the price then the tax","bill",{"n":4,"view":"g∘f"}],
  ["es","función biyectiva: 6 estudiantes y 6 números de lista","roll",{"n":6,"m":6,"r":6,"view":"f"}],
  ["hi","एकैकी फलन: 5 विद्यार्थी, 7 अनुक्रमांक","roll",{"n":5,"m":7,"r":5,"view":"f"}],
  ["te","అనేకైక ప్రమేయం: 7 విద్యార్థులు, 4 చొక్కా సైజులు","shirt",{"n":7,"m":4,"view":"f"}],
  ["ta","இருபுறச் சார்பின் நேர்மாறு: நாணய மாற்றம், 6 தொகைகள்","money",{"n":6,"m":6,"r":6,"view":"f⁻¹"}],
  ["kn","ಸಂಯೋಜಿತ ಫಲನ g∘f: 3 ವಸ್ತುಗಳ ಬೆಲೆ ಮತ್ತು ತೆರಿಗೆ ಬಿಲ್","bill",{"n":3,"view":"g∘f"}],
  ["en","equivalence relation: 8 students in 4 houses, a ~ b if they are in the same house","roll",{"n":8,"r":4,"view":"R ⊆ A × A","rel":"a ~ b"}],
  ["en","is the relation less than or equal to on 5 students reflexive, symmetric, transitive?","roll",{"n":5,"view":"R ⊆ A × A","rel":"a ≤ b"}],
  ["es","relación de equivalencia: 6 estudiantes en 3 grupos, el mismo grupo","roll",{"n":6,"r":3,"view":"R ⊆ A × A","rel":"a ~ b"}],
  ["hi","तुल्यता संबंध: 6 विद्यार्थी 2 समूहों में, एक ही समूह","roll",{"n":6,"r":2,"view":"R ⊆ A × A","rel":"a ~ b"}],
  ["te","స్వవాచక, సౌష్ఠవ, సంక్రమణ సంబంధం: 4 విద్యార్థులు, a < b","roll",{"n":4,"view":"R ⊆ A × A","rel":"a < b"}],
  ["ta","சமான உறவு: 6 மாணவர்கள் 3 குழுக்களில், ஒரே குழு","roll",{"n":6,"r":3,"view":"R ⊆ A × A","rel":"a ~ b"}],
  ["en","inverse function from a graph: currency converter, mirror in the line y = x, x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["es","función inversa en una gráfica: cambio de moneda, reflejo en la recta y = x, x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["hi","प्रतिलोम फलन का ग्राफ़: मुद्रा विनिमय, रेखा y = x में दर्पण प्रतिबिंब, x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["te","విలోమ ప్రమేయం గ్రాఫ్: కరెన్సీ మార్పిడి, y = x రేఖలో దర్పణ ప్రతిబింబం, x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["ta","நேர்மாறு சார்பின் வரைபடம்: நாணய மாற்றம், y = x கோட்டில் ஆடி பிம்பம், x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["kn","ವಿಲೋಮ ಫಲನದ ನಕ್ಷೆ: ಹಣ ವಿನಿಮಯ, y = x ರೇಖೆಯಲ್ಲಿ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ, x = 3","money",{"x":3,"view":"f⁻¹ ⇄ y = x"}],
  ["kn","ಸಮಾನತಾ ಸಂಬಂಧ: 8 ವಿದ್ಯಾರ್ಥಿಗಳು 4 ಗುಂಪುಗಳಲ್ಲಿ, ಒಂದೇ ಗುಂಪು","roll",{"n":8,"r":4,"view":"R ⊆ A × A","rel":"a ~ b"}],
  ["en","group theory: Cayley table of the group Z6 under addition mod 6, order of the element 4","clock",{"n":6,"m":4,"view":"(ℤₙ, +ₙ)"}],
  ["en","Lagrange's theorem for groups: cyclic group, Cayley table for multiplication mod 8 on {1, 3, 5, 7}","clock",{"n":8,"view":"(ℤₙ*, ×ₙ)"}],
  ["es","teoría de grupos: tabla de Cayley del grupo Z5 con la suma módulo 5","clock",{"n":5,"view":"(ℤₙ, +ₙ)"}],
  ["hi","समूह सिद्धांत: मॉड 6 योग के अंतर्गत समूह की केली सारणी","clock",{"n":6,"view":"(ℤₙ, +ₙ)"}],
  ["te","సమూహ సిద్ధాంతం: మాడ్ 7 కూడిక కింద సమూహం కేలీ పట్టిక","clock",{"n":7,"view":"(ℤₙ, +ₙ)"}],
  ["ta","குலக் கோட்பாடு: மட்டு 4 கூட்டலின் கீழ் குலத்தின் கேலி அட்டவணை","clock",{"n":4,"view":"(ℤₙ, +ₙ)"}],
  ["kn","ಗುಂಪು ಸಿದ್ಧಾಂತ: ಮಾಡ್ 6 ಕೂಡುವಿಕೆಯಡಿ ಗುಂಪಿನ ಕೇಲಿ ಕೋಷ್ಟಕ","clock",{"n":6,"view":"(ℤₙ, +ₙ)"}]
],
i18n:{
 en:{
   "sw.g1a":"Clock arithmetic: on a {n}-hour clock we add and wrap around past {n}. These numbers with this rule form a <b>group</b>.","sw.g1m1":"Clock arithmetic: on a {n}-hour clock we multiply and wrap around past {n}. We keep only the {N} number that can be undone: {set}. These numbers with this rule form a <b>group</b>.","sw.g1mN":"Clock arithmetic: on a {n}-hour clock we multiply and wrap around past {n}. We keep only the {N} numbers that can be undone: {set}. These numbers with this rule form a <b>group</b>.","sw.g2":"A group needs a \"do nothing\" number (here {e}) and an \"undo\" for every number: the undo of {g} is {gi}.","sw.g31":"Starting from {g} and repeating the rule, we reach {S}: {o} number. {o} divides {N} exactly (Lagrange's rule).","sw.g3N":"Starting from {g} and repeating the rule, we reach {S}: {o} numbers. {o} divides {N} exactly (Lagrange's rule).","sw.cyc":"One number can reach them all, so the group is cyclic.","sw.gtry":"Try it: change m (the starting number) and watch which cells of the table light up.","sw.inv1":"The rule f(x) = x × x ÷ 4 turns {gx} into {gy}. The <b>inverse</b> f⁻¹ runs it backwards: {gy} goes back to {gx}.","sw.inv2":"On a graph, the inverse is the <b>mirror image</b> in the line y = x: the point ({gx}, {gy}) flips to ({gy}, {gx}).","sw.invtry":"Try it: move x and watch the two dots stay mirror images across the dashed line.","sw.rel1":"A <b>relation</b> on the numbers 1 to {n} picks some pairs (a, b) by a rule: \"{rule}\". It picks {pairs} of the {nn} pairs.","sw.rel2":"Three tests: <b>reflexive</b> (every number relates to itself), <b>symmetric</b> (if a~b then b~a), <b>transitive</b> (if a~b and b~c then a~c).","sw.yes":"yes","sw.no":"no","sw.rel3":"Here: reflexive {a}, symmetric {b}, transitive {c}.","sw.eqv":"All three pass: an <b>equivalence relation</b>, which sorts things into groups.","sw.neqv":"Not all pass, so it is not an equivalence relation.","sw.reltry":"Try it: switch the rule and watch which tests pass.","sw.roll1":"{n} student gets a roll number from {m} numbers.","sw.rollN":"{n} students get a roll number from {m} numbers.","sw.shirt11":"{n} student picks a shirt size from {m} size.","sw.money11":"{n} amount is converted to amounts in another currency ({m} possible result).","sw.bill11":"{n} price gets tax added to make a bill total ({m} possible total).","sw.shirt1N":"{n} student picks a shirt size from {m} sizes.","sw.money1N":"{n} amount is converted to amounts in another currency ({m} possible results).","sw.bill1N":"{n} price gets tax added to make a bill total ({m} possible totals).","sw.shirtN1":"{n} students pick a shirt size from {m} size.","sw.moneyN1":"{n} amounts are converted to amounts in another currency ({m} possible result).","sw.billN1":"{n} prices get tax added to make a bill total ({m} possible total).","sw.shirtNN":"{n} students pick a shirt size from {m} sizes.","sw.moneyNN":"{n} amounts are converted to amounts in another currency ({m} possible results).","sw.billNN":"{n} prices get tax added to make a bill total ({m} possible totals).","sw.rule":"A rule sends each of {n} things to one of {m} things.","sw.fdef":"A <b>function</b> sends every item in set A to exactly one item in set B. <b>One-one</b>: no two share an answer. <b>Onto</b>: every item of B is used.","sw.all1":"All {m} item of B is used.","sw.allN":"All {m} items of B are used.","sw.only1":"Only {r} of the {m} items of B is used.","sw.onlyN":"Only {r} of the {m} items of B are used.","sw.oneOnly":"There is only one item, so nothing is shared: one-one.","sw.oneAll":"All answers are different, so it is one-one.","sw.notOne1":"{n} items share only {r} answer, so it is not one-one.","sw.notOneN":"{n} items share only {r} answers, so it is not one-one.","sw.onto":"So it is onto.","sw.notOnto1":"{u} item is unused, so it is not onto.","sw.notOntoN":"{u} items are unused, so it is not onto.","sw.bij":"Both: a perfect pairing (<b>bijection</b>), so it can be run backwards (an inverse exists).","sw.nbij":"Not both, so it cannot be run backwards (no inverse).","sw.comp":"Doing one rule and then another (written g∘f, \"g after f\") makes a new function. Here g∘f is {kind}.","sw.try":"Try it: make n(A) equal to n(B) and r equal to both, and watch the arrows pair up perfectly.",
  "clock.A":"hours","clock.B":"hours later","clock.C":"hour (g)",
  "sg3":"order = {n} ÷ hcf({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 Groups: clock arithmetic and Cayley tables","gv.G":"group","gv.e":"identity e","gv.inv":"inverse of","gv.og":"order of","gv.cyc":"cyclic? (generators)","gc.pair":"each row holds e once, so every element has an inverse","gc.closed":"closed: every entry is in G","gc.assoc":"associative, like ordinary + and ×","gc.lag":"Lagrange: {o} divides {n}","gc.cyc":"cyclic, generated by {g}","gc.ncyc":"not cyclic: no element of order {n}","tg.1":"(G, *) is a group when * is closed, associative, has an identity e and every element has an inverse. Here G = {G} under {op}: every entry of the Cayley table is in G, and e = {e}.","tg.2":"Inverses: each row of the Cayley table contains e exactly once. The inverse of {g} is {gi}, because {g} combined with {gi} gives {e}.","tg.3":"Powers of {g} give the cyclic subgroup ⟨{g}⟩ = {S}, so {g} has order {o}. Lagrange's theorem: the order of a subgroup divides the order of the group, and {o} divides {n}.","tg.4c":"This group is cyclic: a single element generates all {n} elements (generators: {gens}).","tg.4n":"This group is not cyclic: every element has order smaller than {n}, so no single element generates it.","qg1":"On the board: make the Cayley table of {G} under {op}. Find the identity, the inverse of {g} and the order of {g}.","sg1":"row of {g}: {row}","qg2":"A group has order {n}. Which orders can its subgroups have? Can it have an element of order {k}?","sg2":"Lagrange: a subgroup's order divides {n}: {d}","sg2y":"{k} divides {n}, so order {k} is allowed","sg2n":"{k} does not divide {n}","ag2y":"orders {d}; order {k} is possible","ag2n":"orders {d}; no element of order {k}","qg3":"In ({Z}, {op}), find the order of the element {g}.",
  "p.x":"x (graph view)",
  "v.mir":"mirror points",
  "c.tab":"table of f(x) = x²/4",
  "c.readup":"find f(x) in the bottom row, read x above it",
  "c.between":"x is between table columns: read the graph",
  "c.mirror":"f⁻¹ = mirror image of f in y = x",
  "gr.t1":"On the board f(x) = x²/4 for x ≥ 0. The point ({x}, {y}) is on f, so ({y}, {x}) is on f⁻¹: f⁻¹({y}) = {x}.",
  "gr.t2":"The graph of f⁻¹ is the mirror image of f in the line y = x: swap every x and y. To read f⁻¹(v) from the graph of f, go across from v on the y-axis to the curve, then down to the x-axis.",
  "gr.t3":"From a table: find the value in the f(x) row and read the x above it. This works only when f is one-one (no f(x) value appears twice); x²/4 is one-one because we keep x ≥ 0.",
  "gr.q1":"On the board f(x) = x²/4 for x ≥ 0, and f({x}) = {y}. Find f⁻¹({y}) and a point on the graph of f⁻¹.",
  "gr.s1":"({x}, {y}) is on f, so the mirror point ({y}, {x}) is on f⁻¹",
  "g1":"Inverse on a graph: the graph of f⁻¹ is the mirror image of the graph of f in the line y = x, because each point (a, b) of f becomes (b, a). To read f⁻¹(5) from a graph or table of f, find the input where f gives 5. Check an inverse by composition: f(f⁻¹(x)) = x and f⁻¹(f(x)) = x.","qi":"Show by composition that f(x) = {f} and g(x) = {g} are inverses of each other.","ai":"Both compositions give x, so g = f⁻¹","qt":"A table of f gives x = {x} → f(x) = {y}. Find f⁻¹({v}).","st1":"f⁻¹({v}) is the input whose output is {v}: look along the f(x) row",
  "p.rel":"relation R on A",
  "v.pairs":"pairs in R",
  "v.rels":"relations on A",
  "k.refl":"reflexive",
  "k.sym":"symmetric",
  "k.tran":"transitive",
  "k.eqv":"equivalence relation",
  "rd.eq":"a and b are in the same group (r groups)",
  "rd.le":"a comes at or before b in the list",
  "rd.lt":"a comes before b in the list",
  "rd.ne":"a and b are different",
  "t1r":"R = ⦃(a, b) : {rel}⦄ on a set of {n} elements holds {p} of the {nn} ordered pairs. Reflexive: {R}; symmetric: {S}; transitive: {T}.",
  "t2r":"R is reflexive, symmetric and transitive, so it is an equivalence relation. It splits A into {g} equivalence classes that never overlap and leave nothing out.",
  "t2rn":"R is not an equivalence relation: it fails the test for: {fail}.",
  "t3r.eq":"Ask: is every student in the same house as themself? If a and b share a house, do b and a? If a, b and b, c share one, do a and c? Why does that give {g} separate houses?",
  "t3r.le":"Ask: a ≤ a is always true, and a ≤ b with b ≤ c gives a ≤ c. But 2 ≤ 5 does not give 5 ≤ 2: why is ≤ not symmetric?",
  "t3r.lt":"Ask: why is a < a false? Then < is not reflexive. It is transitive, but is it symmetric?",
  "t3r.ne":"Ask: a ≠ b gives b ≠ a (symmetric). But 1 ≠ 2 and 2 ≠ 1 would need 1 ≠ 1: why is ≠ not transitive?",
  "t4r":"Equivalence relations in real life: same birthday month, same remainder when divided by k (a − b divisible by k), parallel lines, similar triangles. Each splits a set into separate classes.",
  "t5":"A binary operation * on a set A takes two elements and gives one element of A: + and × on ℕ are binary operations, but − is not (3 − 5 ∉ ℕ). It is commutative if a * b = b * a and associative if (a * b) * c = a * (b * c); 0 is the identity for + and 1 for ×.",
  "c.cls":"equivalence classes",
  "c.pairs":"pairs in R",
  "q1r":"On the board: A has {n} elements and a R b means {rel}. Is R reflexive? Symmetric? Transitive? Is it an equivalence relation?",
  "s1r":"(a, a) ∈ R for all {n} elements? ⇒ reflexive: {v}",
  "s2r":"(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ symmetric: {v}",
  "s3r":"(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ transitive: {v}",
  "a.eqv":"an equivalence relation with {g} classes",
  "a.neqv":"not an equivalence relation",
  "q5":"On ℤ, a binary operation is a * b = {e}. Find {x} * {y}. Is * commutative? Is it associative?",
  "a5":"{x} * {y} = {v}; commutative: {c}; associative: {s}",
  "q6":"R = ⦃(a, b) : a − b is divisible by {k}⦄ on A = ⦃1, 2, …, {N}⦄. Show that R is an equivalence relation and find the class of 1.",
  "s6":"a − a = 0, b − a = −(a − b), and (a − b) + (b − c) = a − c: if the first parts are divisible by {k}, so is the result",
  "a6":"equivalence relation with {k} classes; [1] = ⦃{c}⦄",
  "q7":"A set A has {n} elements. How many relations on A are there? How many of them are reflexive?",
  "a7":"{t} relations, {r} reflexive",
  "name":"Relations & Functions: One-one, Onto, Composition & Inverse","fsub":"a function gives every element of A exactly one image in B; one-one: no shared images; onto: every element of B is used",
  "idea":"Draw an arrow from each element of A to its image in B. If no two arrows meet, f is one-one; if every element of B gets an arrow, f is onto. Only a one-one and onto function (a bijection) can be reversed: f⁻¹. Doing f and then g gives the composite g∘f.",
  "p.n":"n(A): elements in A","p.m":"n(B): elements in B","p.r":"images used (range size)","p.view":"show",
  "ex.roll":"📋 Roll numbers for students","ex.shirt":"👕 Students and shirt sizes","ex.money":"🔄 Currency conversion and back","ex.bill":"🧾 Price, then tax on a bill",
  "roll.A":"students","roll.B":"roll numbers","roll.C":"bench (g)","shirt.A":"students","shirt.B":"shirt sizes","shirt.C":"price (g)",
  "money.A":"amount","money.B":"converted (×80)","money.C":"plus fee 20 (g)","bill.A":"items","bill.B":"price","bill.C":"with 10% tax (g)",
  "v.range":"range: images used","v.one":"one-one?","v.onto":"onto?","v.type":"type of f","v.inv":"f⁻¹ exists?","v.tot":"functions A → B","v.inj":"one-one functions A → B","v.yes":"yes","v.no":"no",
  "k.bij":"bijection (one-one and onto)","k.one":"one-one, into (not onto)","k.onto":"onto, many-one","k.many":"many-one, into","k.oneone":"one-one","k.notone":"not one-one (many-one)","k.ontos":"onto","k.into":"into (not onto)",
  "t1.bij":"Each of the {n} elements of A has its own image and all {m} elements of B are used: f is one-one and onto, a bijection, so f⁻¹ exists.",
  "t1.one":"The {n} images are all different, so f is one-one. But only {r} of the {m} elements of B are used ({left} left over): f is into, so f⁻¹ cannot be defined on all of B.",
  "t1.onto":"All {m} elements of B are used, so f is onto. But {n} elements of A share only {r} images: f is many-one, so f⁻¹ does not exist.",
  "t1.many":"{n} elements of A share {r} images, and {left} of the {m} elements of B are never used: f is many-one and into, neither one-one nor onto.",
  "t2":"Every element of A has exactly one arrow, so this relation is a function. From a set of {n} to a set of {m} there are {m}^{n} = {tot} functions; {inj} of them are one-one.",
  "t3.roll":"Ask: why must two students never share a roll number? With {n} students and {m} roll numbers, how many roll numbers are left over?",
  "t3.shirt":"Ask: why is it fine for many students to wear the same size? Is every size on the list bought by someone?",
  "t3.money":"Ask: converting an amount there and back gives the same amount. Why does that need a one-one and onto conversion?",
  "t3.bill":"Ask: we find the price first, then add the tax. Why is that g∘f and not f∘g?",
  "t4.f":"One-one means f(x₁) = f(x₂) ⇒ x₁ = x₂. Onto means the range equals the codomain B.",
  "t4.inv":"f⁻¹ reverses every arrow, so f⁻¹(f(x)) = x. It exists only when f is a bijection.",
  "t4.gf":"(g∘f)(x) = g(f(x)): first f, then g. On the board g∘f is {ct}.",
  "q1":"On the board, A has {n} elements, B has {m}, and f uses {r} elements of B. Is f one-one? Is it onto? Does f⁻¹ exist?",
  "s1a":"{n} elements of A, {r} different images ⇒ {v}","s1b":"{r} of the {m} elements of B are used ⇒ {v}","s1c":"one-one and onto ⇒ f⁻¹ exists","s1d":"not both one-one and onto ⇒ no f⁻¹",
  "a.inv":"f⁻¹ exists","a.noinv":"no f⁻¹",
  "q2":"A has {a} elements and B has {b}. How many functions from A to B are there? How many of them are one-one?",
  "a2":"{t} functions, {i} one-one",
  "q3":"f(x) = {f} and g(x) = {g}. Find (g∘f)({k}) and (f∘g)({k}).",
  "q4":"A conversion is f(x) = {f}, one-one and onto from ℝ to ℝ. Find f⁻¹(x) and f⁻¹({v}).",
  "c.range":"images used","c.noinv":"not a bijection","c.unused":"never used","c.shared":"shared image"
 },
 es:{
   "sw.g1a":"Aritmética del reloj: en un reloj de {n} horas sumamos y damos la vuelta al pasar de {n}. Estos números con esta regla forman un <b>grupo</b>.","sw.g1m1":"Aritmética del reloj: en un reloj de {n} horas multiplicamos y damos la vuelta al pasar de {n}. Solo guardamos el {N} número que se puede deshacer: {set}. Estos números con esta regla forman un <b>grupo</b>.","sw.g1mN":"Aritmética del reloj: en un reloj de {n} horas multiplicamos y damos la vuelta al pasar de {n}. Solo guardamos los {N} números que se pueden deshacer: {set}. Estos números con esta regla forman un <b>grupo</b>.","sw.g2":"Un grupo necesita un número que \"no hace nada\" (aquí {e}) y un \"deshacer\" para cada número: el deshacer de {g} es {gi}.","sw.g31":"Empezando en {g} y repitiendo la regla, llegamos a {S}: {o} número. {o} divide a {N} exactamente (regla de Lagrange).","sw.g3N":"Empezando en {g} y repitiendo la regla, llegamos a {S}: {o} números. {o} divide a {N} exactamente (regla de Lagrange).","sw.cyc":"Un solo número puede llegar a todos, así que el grupo es cíclico.","sw.gtry":"Pruébalo: cambia m (el número de inicio) y mira qué casillas de la tabla se iluminan.","sw.inv1":"La regla f(x) = x × x ÷ 4 convierte {gx} en {gy}. La <b>inversa</b> f⁻¹ lo hace al revés: {gy} vuelve a {gx}.","sw.inv2":"En una gráfica, la inversa es la <b>imagen en el espejo</b> respecto a la recta y = x: el punto ({gx}, {gy}) pasa a ({gy}, {gx}).","sw.invtry":"Pruébalo: mueve x y mira cómo los dos puntos siguen siendo imágenes en espejo a través de la línea discontinua.","sw.rel1":"Una <b>relación</b> en los números del 1 al {n} elige algunos pares (a, b) con una regla: \"{rule}\". Elige {pairs} de los {nn} pares.","sw.rel2":"Tres pruebas: <b>reflexiva</b> (cada número se relaciona consigo mismo), <b>simétrica</b> (si a~b entonces b~a), <b>transitiva</b> (si a~b y b~c entonces a~c).","sw.yes":"sí","sw.no":"no","sw.rel3":"Aquí: reflexiva {a}, simétrica {b}, transitiva {c}.","sw.eqv":"Las tres se cumplen: una <b>relación de equivalencia</b>, que clasifica las cosas en grupos.","sw.neqv":"No se cumplen todas, así que no es una relación de equivalencia.","sw.reltry":"Pruébalo: cambia la regla y mira qué pruebas se cumplen.","sw.roll1":"{n} alumno recibe un número de lista de entre {m} números.","sw.rollN":"{n} alumnos reciben un número de lista de entre {m} números.","sw.shirt11":"{n} alumno elige una talla de camiseta entre {m} talla.","sw.money11":"{n} cantidad se convierte en cantidades de otra moneda ({m} resultado posible).","sw.bill11":"A {n} precio se le suma el impuesto para dar el total de la cuenta ({m} total posible).","sw.shirt1N":"{n} alumno elige una talla de camiseta entre {m} tallas.","sw.money1N":"{n} cantidad se convierte en cantidades de otra moneda ({m} resultados posibles).","sw.bill1N":"A {n} precio se le suma el impuesto para dar el total de la cuenta ({m} totales posibles).","sw.shirtN1":"{n} alumnos eligen una talla de camiseta entre {m} talla.","sw.moneyN1":"{n} cantidades se convierten en cantidades de otra moneda ({m} resultado posible).","sw.billN1":"A {n} precios se les suma el impuesto para dar el total de la cuenta ({m} total posible).","sw.shirtNN":"{n} alumnos eligen una talla de camiseta entre {m} tallas.","sw.moneyNN":"{n} cantidades se convierten en cantidades de otra moneda ({m} resultados posibles).","sw.billNN":"A {n} precios se les suma el impuesto para dar el total de la cuenta ({m} totales posibles).","sw.rule":"Una regla envía cada una de {n} cosas a una de {m} cosas.","sw.fdef":"Una <b>función</b> envía cada elemento del conjunto A a exactamente un elemento del conjunto B. <b>Inyectiva</b>: ningún par comparte respuesta. <b>Sobreyectiva</b>: se usan todos los elementos de B.","sw.all1":"Se usa el único elemento de B ({m}).","sw.allN":"Se usan los {m} elementos de B.","sw.only1":"Solo se usa {r} de los {m} elementos de B.","sw.onlyN":"Solo se usan {r} de los {m} elementos de B.","sw.oneOnly":"Solo hay un elemento, así que nada se comparte: inyectiva.","sw.oneAll":"Todas las respuestas son distintas, así que es inyectiva.","sw.notOne1":"{n} elementos comparten solo {r} respuesta, así que no es inyectiva.","sw.notOneN":"{n} elementos comparten solo {r} respuestas, así que no es inyectiva.","sw.onto":"Así que es sobreyectiva.","sw.notOnto1":"{u} elemento no se usa, así que no es sobreyectiva.","sw.notOntoN":"{u} elementos no se usan, así que no es sobreyectiva.","sw.bij":"Las dos: un emparejamiento perfecto (<b>biyección</b>), así que se puede hacer al revés (existe una inversa).","sw.nbij":"No las dos, así que no se puede hacer al revés (no hay inversa).","sw.comp":"Aplicar una regla y luego otra (se escribe g∘f, \"g después de f\") da una función nueva. Aquí g∘f es {kind}.","sw.try":"Pruébalo: haz n(A) igual a n(B) y r igual a ambos, y mira cómo las flechas se emparejan perfectamente.",
  "clock.A":"horas","clock.B":"horas después","clock.C":"hora (g)",
  "sg3":"orden = {n} ÷ mcd({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 Grupos: aritmética del reloj y tablas de Cayley","gv.G":"grupo","gv.e":"neutro e","gv.inv":"inverso de","gv.og":"orden de","gv.cyc":"¿cíclico? (generadores)","gc.pair":"cada fila tiene e una vez: todo elemento tiene inverso","gc.closed":"cerrado: cada casilla está en G","gc.assoc":"asociativa, como + y × habituales","gc.lag":"Lagrange: {o} divide a {n}","gc.cyc":"cíclico, generado por {g}","gc.ncyc":"no cíclico: ningún elemento de orden {n}","tg.1":"(G, *) es un grupo si * es cerrada, asociativa, tiene neutro e y todo elemento tiene inverso. Aquí G = {G} con {op}: cada casilla de la tabla de Cayley está en G, y e = {e}.","tg.2":"Inversos: cada fila de la tabla de Cayley contiene e exactamente una vez. El inverso de {g} es {gi}, porque {g} combinado con {gi} da {e}.","tg.3":"Las potencias de {g} dan el subgrupo cíclico ⟨{g}⟩ = {S}, así que {g} tiene orden {o}. Teorema de Lagrange: el orden de un subgrupo divide al orden del grupo, y {o} divide a {n}.","tg.4c":"Este grupo es cíclico: un solo elemento genera los {n} elementos (generadores: {gens}).","tg.4n":"Este grupo no es cíclico: todo elemento tiene orden menor que {n}, así que ningún elemento lo genera solo.","qg1":"En la pizarra: haz la tabla de Cayley de {G} con {op}. Halla el neutro, el inverso de {g} y el orden de {g}.","sg1":"fila de {g}: {row}","qg2":"Un grupo tiene orden {n}. ¿Qué órdenes pueden tener sus subgrupos? ¿Puede tener un elemento de orden {k}?","sg2":"Lagrange: el orden de un subgrupo divide a {n}: {d}","sg2y":"{k} divide a {n}, así que el orden {k} es posible","sg2n":"{k} no divide a {n}","ag2y":"órdenes {d}; el orden {k} es posible","ag2n":"órdenes {d}; ningún elemento de orden {k}","qg3":"En ({Z}, {op}), halla el orden del elemento {g}.",
  "p.x":"x (vista de gráfica)",
  "v.mir":"puntos simétricos",
  "c.tab":"tabla de f(x) = x²/4",
  "c.readup":"busca f(x) en la fila de abajo y lee la x de arriba",
  "c.between":"x está entre dos columnas: lee la gráfica",
  "c.mirror":"f⁻¹ = reflejo de f en y = x",
  "gr.t1":"En la pizarra f(x) = x²/4 para x ≥ 0. El punto ({x}, {y}) está en f, así que ({y}, {x}) está en f⁻¹: f⁻¹({y}) = {x}.",
  "gr.t2":"La gráfica de f⁻¹ es el reflejo de f en la recta y = x: se intercambian x e y. Para leer f⁻¹(v) en la gráfica de f, ve desde v en el eje y hasta la curva y baja al eje x.",
  "gr.t3":"En una tabla: busca el valor en la fila de f(x) y lee la x de arriba. Solo funciona si f es inyectiva (ningún valor de f(x) se repite); x²/4 lo es porque tomamos x ≥ 0.",
  "gr.q1":"En la pizarra f(x) = x²/4 para x ≥ 0, y f({x}) = {y}. Halla f⁻¹({y}) y un punto de la gráfica de f⁻¹.",
  "gr.s1":"({x}, {y}) está en f, así que el punto simétrico ({y}, {x}) está en f⁻¹",
  "g1":"Inversa en una gráfica: la gráfica de f⁻¹ es la imagen de la de f en el espejo de la recta y = x, porque cada punto (a, b) de f pasa a (b, a). Para leer f⁻¹(5) en una gráfica o tabla de f, busca la entrada que da 5. Comprueba una inversa por composición: f(f⁻¹(x)) = x y f⁻¹(f(x)) = x.","qi":"Demuestra por composición que f(x) = {f} y g(x) = {g} son inversas entre sí.","ai":"Ambas composiciones dan x, así que g = f⁻¹","qt":"Una tabla de f da x = {x} → f(x) = {y}. Halla f⁻¹({v}).","st1":"f⁻¹({v}) es la entrada cuya salida es {v}: búscala en la fila de f(x)",
  "p.rel":"relación R en A",
  "v.pairs":"pares en R",
  "v.rels":"relaciones en A",
  "k.refl":"reflexiva",
  "k.sym":"simétrica",
  "k.tran":"transitiva",
  "k.eqv":"relación de equivalencia",
  "rd.eq":"a y b están en el mismo grupo (r grupos)",
  "rd.le":"a va antes de b o es b en la lista",
  "rd.lt":"a va antes de b en la lista",
  "rd.ne":"a y b son distintos",
  "t1r":"R = ⦃(a, b) : {rel}⦄ en un conjunto de {n} elementos contiene {p} de los {nn} pares ordenados. Reflexiva: {R}; simétrica: {S}; transitiva: {T}.",
  "t2r":"R es reflexiva, simétrica y transitiva: es una relación de equivalencia. Divide A en {g} clases de equivalencia que no se solapan y no dejan nada fuera.",
  "t2rn":"R no es una relación de equivalencia: falla la prueba de: {fail}.",
  "t3r.eq":"Pregunta: ¿cada estudiante está en su propio grupo? Si a y b comparten grupo, ¿también b y a? Si a, b y b, c lo comparten, ¿también a y c? ¿Por qué salen {g} grupos separados?",
  "t3r.le":"Pregunta: a ≤ a siempre es cierto, y a ≤ b con b ≤ c da a ≤ c. Pero 2 ≤ 5 no da 5 ≤ 2: ¿por qué ≤ no es simétrica?",
  "t3r.lt":"Pregunta: ¿por qué a < a es falso? Entonces < no es reflexiva. Es transitiva, pero ¿es simétrica?",
  "t3r.ne":"Pregunta: a ≠ b da b ≠ a (simétrica). Pero 1 ≠ 2 y 2 ≠ 1 exigirían 1 ≠ 1: ¿por qué ≠ no es transitiva?",
  "t4r":"Relaciones de equivalencia reales: mismo mes de cumpleaños, mismo resto al dividir entre k (a − b divisible entre k), rectas paralelas, triángulos semejantes. Cada una divide un conjunto en clases separadas.",
  "t5":"Una operación binaria * en un conjunto A toma dos elementos y da un elemento de A: + y × en ℕ lo son, pero − no (3 − 5 ∉ ℕ). Es conmutativa si a * b = b * a y asociativa si (a * b) * c = a * (b * c); 0 es el neutro de + y 1 el de ×.",
  "c.cls":"clases de equivalencia",
  "c.pairs":"pares en R",
  "q1r":"En la pizarra: A tiene {n} elementos y a R b significa {rel}. ¿Es R reflexiva? ¿Simétrica? ¿Transitiva? ¿Es de equivalencia?",
  "s1r":"¿(a, a) ∈ R para los {n} elementos? ⇒ reflexiva: {v}",
  "s2r":"¿(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ simétrica: {v}",
  "s3r":"¿(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ transitiva: {v}",
  "a.eqv":"relación de equivalencia con {g} clases",
  "a.neqv":"no es relación de equivalencia",
  "q5":"En ℤ, una operación binaria es a * b = {e}. Halla {x} * {y}. ¿Es * conmutativa? ¿Es asociativa?",
  "a5":"{x} * {y} = {v}; conmutativa: {c}; asociativa: {s}",
  "q6":"R = ⦃(a, b) : a − b es divisible entre {k}⦄ en A = ⦃1, 2, …, {N}⦄. Demuestra que R es de equivalencia y halla la clase de 1.",
  "s6":"a − a = 0, b − a = −(a − b) y (a − b) + (b − c) = a − c: si las primeras son divisibles entre {k}, el resultado también",
  "a6":"relación de equivalencia con {k} clases; [1] = ⦃{c}⦄",
  "q7":"Un conjunto A tiene {n} elementos. ¿Cuántas relaciones hay en A? ¿Cuántas son reflexivas?",
  "a7":"{t} relaciones, {r} reflexivas",
  "name":"Relaciones y funciones: inyectiva, sobreyectiva, composición e inversa","fsub":"una función da a cada elemento de A exactamente una imagen en B; inyectiva: sin imágenes compartidas; sobreyectiva: se usan todos los elementos de B",
  "idea":"Dibuja una flecha de cada elemento de A a su imagen en B. Si no se juntan dos flechas, f es inyectiva; si cada elemento de B recibe una flecha, f es sobreyectiva. Solo una función biyectiva se puede invertir: f⁻¹. Aplicar f y luego g da la compuesta g∘f.",
  "p.n":"n(A): elementos de A","p.m":"n(B): elementos de B","p.r":"imágenes usadas (rango)","p.view":"mostrar",
  "ex.roll":"📋 Números de lista para estudiantes","ex.shirt":"👕 Estudiantes y tallas de camisa","ex.money":"🔄 Cambio de moneda, ida y vuelta","ex.bill":"🧾 Precio y luego impuesto en una cuenta",
  "roll.A":"estudiantes","roll.B":"números de lista","roll.C":"pupitre (g)","shirt.A":"estudiantes","shirt.B":"tallas","shirt.C":"precio (g)",
  "money.A":"cantidad","money.B":"cambiada (×80)","money.C":"más comisión 20 (g)","bill.A":"artículos","bill.B":"precio","bill.C":"con 10% de impuesto (g)",
  "v.range":"rango: imágenes usadas","v.one":"¿inyectiva?","v.onto":"¿sobreyectiva?","v.type":"tipo de f","v.inv":"¿existe f⁻¹?","v.tot":"funciones A → B","v.inj":"funciones inyectivas A → B","v.yes":"sí","v.no":"no",
  "k.bij":"biyectiva (inyectiva y sobreyectiva)","k.one":"inyectiva, no sobreyectiva","k.onto":"sobreyectiva, no inyectiva","k.many":"ni inyectiva ni sobreyectiva","k.oneone":"inyectiva","k.notone":"no inyectiva","k.ontos":"sobreyectiva","k.into":"no sobreyectiva",
  "t1.bij":"Cada uno de los {n} elementos de A tiene su propia imagen y se usan los {m} elementos de B: f es biyectiva, así que existe f⁻¹.",
  "t1.one":"Las {n} imágenes son distintas, así que f es inyectiva. Pero solo se usan {r} de los {m} elementos de B ({left} sobran): f no es sobreyectiva y f⁻¹ no se puede definir en todo B.",
  "t1.onto":"Se usan los {m} elementos de B, así que f es sobreyectiva. Pero {n} elementos de A comparten solo {r} imágenes: f no es inyectiva y no existe f⁻¹.",
  "t1.many":"{n} elementos de A comparten {r} imágenes y {left} de los {m} elementos de B nunca se usan: f no es ni inyectiva ni sobreyectiva.",
  "t2":"Cada elemento de A tiene exactamente una flecha, así que esta relación es una función. De un conjunto de {n} a uno de {m} hay {m}^{n} = {tot} funciones; {inj} son inyectivas.",
  "t3.roll":"Pregunta: ¿por qué dos estudiantes nunca deben compartir número de lista? Con {n} estudiantes y {m} números, ¿cuántos números sobran?",
  "t3.shirt":"Pregunta: ¿por qué está bien que muchos estudiantes usen la misma talla? ¿Alguien compra cada talla de la lista?",
  "t3.money":"Pregunta: cambiar una cantidad de ida y vuelta da la misma cantidad. ¿Por qué eso exige un cambio biyectivo?",
  "t3.bill":"Pregunta: primero hallamos el precio y luego sumamos el impuesto. ¿Por qué es g∘f y no f∘g?",
  "t4.f":"Inyectiva: f(x₁) = f(x₂) ⇒ x₁ = x₂. Sobreyectiva: el rango es igual al codominio B.",
  "t4.inv":"f⁻¹ invierte cada flecha, así que f⁻¹(f(x)) = x. Solo existe si f es biyectiva.",
  "t4.gf":"(g∘f)(x) = g(f(x)): primero f, luego g. En la pizarra g∘f es {ct}.",
  "q1":"En la pizarra, A tiene {n} elementos, B tiene {m} y f usa {r} elementos de B. ¿Es f inyectiva? ¿Es sobreyectiva? ¿Existe f⁻¹?",
  "s1a":"{n} elementos de A, {r} imágenes distintas ⇒ {v}","s1b":"se usan {r} de los {m} elementos de B ⇒ {v}","s1c":"inyectiva y sobreyectiva ⇒ existe f⁻¹","s1d":"no es biyectiva ⇒ no hay f⁻¹",
  "a.inv":"existe f⁻¹","a.noinv":"no hay f⁻¹",
  "q2":"A tiene {a} elementos y B tiene {b}. ¿Cuántas funciones de A en B hay? ¿Cuántas son inyectivas?",
  "a2":"{t} funciones, {i} inyectivas",
  "q3":"f(x) = {f} y g(x) = {g}. Halla (g∘f)({k}) y (f∘g)({k}).",
  "q4":"Un cambio es f(x) = {f}, biyectiva de ℝ en ℝ. Halla f⁻¹(x) y f⁻¹({v}).",
  "c.range":"imágenes usadas","c.noinv":"no es biyectiva","c.unused":"nunca usado","c.shared":"imagen compartida"
 },
 hi:{
   "sw.g1a":"घड़ी अंकगणित: {n} घंटे की घड़ी पर हम जोड़ते हैं और {n} के बाद फिर शुरू से गिनते हैं। इस नियम के साथ ये संख्याएँ एक <b>समूह</b> बनाती हैं।","sw.g1m1":"घड़ी अंकगणित: {n} घंटे की घड़ी पर हम गुणा करते हैं और {n} के बाद फिर शुरू से गिनते हैं। हम केवल वे {N} संख्याएँ रखते हैं जिन्हें उलटा जा सकता है: {set}। इस नियम के साथ ये संख्याएँ एक <b>समूह</b> बनाती हैं।","sw.g1mN":"घड़ी अंकगणित: {n} घंटे की घड़ी पर हम गुणा करते हैं और {n} के बाद फिर शुरू से गिनते हैं। हम केवल वे {N} संख्याएँ रखते हैं जिन्हें उलटा जा सकता है: {set}। इस नियम के साथ ये संख्याएँ एक <b>समूह</b> बनाती हैं।","sw.g2":"समूह को एक \"कुछ न करने वाली\" संख्या (यहाँ {e}) और हर संख्या के लिए एक \"उलटने वाली\" संख्या चाहिए: {g} की उलटने वाली संख्या {gi} है।","sw.g31":"{g} से शुरू करके नियम दोहराने पर हम {S} तक पहुँचते हैं: {o} संख्याएँ। {o}, {N} को पूरा-पूरा भाग देता है (लाग्रांज का नियम)।","sw.g3N":"{g} से शुरू करके नियम दोहराने पर हम {S} तक पहुँचते हैं: {o} संख्याएँ। {o}, {N} को पूरा-पूरा भाग देता है (लाग्रांज का नियम)।","sw.cyc":"एक ही संख्या सब तक पहुँच सकती है, इसलिए समूह चक्रीय है।","sw.gtry":"करके देखो: m (शुरुआती संख्या) बदलो और देखो कि तालिका के कौन से खाने जगमगाते हैं।","sw.inv1":"नियम f(x) = x × x ÷ 4, {gx} को {gy} में बदलता है। <b>व्युत्क्रम</b> f⁻¹ इसे उलटा चलाता है: {gy} वापस {gx} बन जाता है।","sw.inv2":"ग्राफ़ पर व्युत्क्रम रेखा y = x में <b>दर्पण प्रतिबिंब</b> है: बिंदु ({gx}, {gy}) पलटकर ({gy}, {gx}) हो जाता है।","sw.invtry":"करके देखो: x हिलाओ और देखो कि दोनों बिंदु टूटी रेखा के आर-पार दर्पण प्रतिबिंब बने रहते हैं।","sw.rel1":"1 से {n} तक की संख्याओं पर एक <b>संबंध</b> किसी नियम से कुछ जोड़े (a, b) चुनता है: \"{rule}\"। यह {nn} जोड़ों में से {pairs} चुनता है।","sw.rel2":"तीन जाँचें: <b>स्वतुल्य</b> (हर संख्या स्वयं से संबंधित), <b>सममित</b> (यदि a~b तो b~a), <b>संक्रामक</b> (यदि a~b और b~c तो a~c)।","sw.yes":"हाँ","sw.no":"नहीं","sw.rel3":"यहाँ: स्वतुल्य {a}, सममित {b}, संक्रामक {c}।","sw.eqv":"तीनों पास: एक <b>तुल्यता संबंध</b>, जो चीज़ों को समूहों में बाँटता है।","sw.neqv":"सभी पास नहीं, इसलिए यह तुल्यता संबंध नहीं है।","sw.reltry":"करके देखो: नियम बदलो और देखो कि कौन सी जाँचें पास होती हैं।","sw.roll1":"{n} विद्यार्थी को {m} संख्याओं में से एक रोल नंबर मिलता है।","sw.rollN":"{n} विद्यार्थियों को {m} संख्याओं में से रोल नंबर मिलते हैं।","sw.shirt11":"{n} विद्यार्थी {m} साइज़ में से कमीज़ का साइज़ चुनता है।","sw.money11":"{n} राशि दूसरी मुद्रा की राशियों में बदली जाती है ({m} संभव नतीजे)।","sw.bill11":"{n} कीमत में कर जोड़कर बिल का कुल बनता है ({m} संभव कुल)।","sw.shirt1N":"{n} विद्यार्थी {m} साइज़ों में से कमीज़ का साइज़ चुनता है।","sw.money1N":"{n} राशि दूसरी मुद्रा की राशियों में बदली जाती है ({m} संभव नतीजे)।","sw.bill1N":"{n} कीमत में कर जोड़कर बिल का कुल बनता है ({m} संभव कुल)।","sw.shirtN1":"{n} विद्यार्थी {m} साइज़ में से कमीज़ का साइज़ चुनते हैं।","sw.moneyN1":"{n} राशियाँ दूसरी मुद्रा की राशियों में बदली जाती हैं ({m} संभव नतीजे)।","sw.billN1":"{n} कीमतों में कर जोड़कर बिल का कुल बनता है ({m} संभव कुल)।","sw.shirtNN":"{n} विद्यार्थी {m} साइज़ों में से कमीज़ का साइज़ चुनते हैं।","sw.moneyNN":"{n} राशियाँ दूसरी मुद्रा की राशियों में बदली जाती हैं ({m} संभव नतीजे)।","sw.billNN":"{n} कीमतों में कर जोड़कर बिल का कुल बनता है ({m} संभव कुल)।","sw.rule":"एक नियम {n} चीज़ों में से हर एक को {m} चीज़ों में से किसी एक पर भेजता है।","sw.fdef":"<b>फलन</b> समुच्चय A की हर वस्तु को समुच्चय B की ठीक एक वस्तु पर भेजता है। <b>एकैकी</b>: कोई दो एक ही उत्तर नहीं बाँटते। <b>आच्छादक</b>: B की हर वस्तु इस्तेमाल होती है।","sw.all1":"B की सभी {m} वस्तुएँ इस्तेमाल होती हैं।","sw.allN":"B की सभी {m} वस्तुएँ इस्तेमाल होती हैं।","sw.only1":"B की {m} वस्तुओं में से केवल {r} इस्तेमाल होती है।","sw.onlyN":"B की {m} वस्तुओं में से केवल {r} इस्तेमाल होती हैं।","sw.oneOnly":"केवल एक वस्तु है, इसलिए कुछ नहीं बँटता: एकैकी।","sw.oneAll":"सभी उत्तर अलग हैं, इसलिए यह एकैकी है।","sw.notOne1":"{n} वस्तुएँ केवल {r} उत्तर बाँटती हैं, इसलिए यह एकैकी नहीं है।","sw.notOneN":"{n} वस्तुएँ केवल {r} उत्तर बाँटती हैं, इसलिए यह एकैकी नहीं है।","sw.onto":"इसलिए यह आच्छादक है।","sw.notOnto1":"{u} वस्तु इस्तेमाल नहीं होती, इसलिए यह आच्छादक नहीं है।","sw.notOntoN":"{u} वस्तुएँ इस्तेमाल नहीं होतीं, इसलिए यह आच्छादक नहीं है।","sw.bij":"दोनों: एक पूरी जोड़ी (<b>एकैकी आच्छादी</b>), इसलिए इसे उलटा चलाया जा सकता है (व्युत्क्रम मौजूद है)।","sw.nbij":"दोनों नहीं, इसलिए इसे उलटा नहीं चलाया जा सकता (व्युत्क्रम नहीं)।","sw.comp":"एक नियम के बाद दूसरा लगाना (लिखते हैं g∘f, \"f के बाद g\") एक नया फलन बनाता है। यहाँ g∘f: {kind}।","sw.try":"करके देखो: n(A) को n(B) के बराबर और r को दोनों के बराबर करो, और तीरों को पूरी तरह जोड़ी बनाते देखो।",
  "clock.A":"घंटे","clock.B":"बाद के घंटे","clock.C":"घंटा (g)",
  "sg3":"कोटि = {n} ÷ म.स.({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 समूह: घड़ी अंकगणित और केली सारणी","gv.G":"समूह","gv.e":"तत्समक e","gv.inv":"का प्रतिलोम","gv.og":"की कोटि","gv.cyc":"चक्रीय? (जनक)","gc.pair":"हर पंक्ति में e एक बार: हर अवयव का प्रतिलोम है","gc.closed":"संवृत: हर प्रविष्टि G में है","gc.assoc":"साहचर्य, सामान्य + और × की तरह","gc.lag":"लाग्रांज: {o} से {n} विभाज्य","gc.cyc":"चक्रीय, जनक {g}","gc.ncyc":"चक्रीय नहीं: कोटि {n} का कोई अवयव नहीं","tg.1":"(G, *) एक समूह है जब * संवृत और साहचर्य हो, तत्समक e हो और हर अवयव का प्रतिलोम हो। यहाँ G = {G}, संक्रिया {op}: केली सारणी की हर प्रविष्टि G में है, और e = {e}।","tg.2":"प्रतिलोम: केली सारणी की हर पंक्ति में e ठीक एक बार है। {g} का प्रतिलोम {gi} है, क्योंकि {g} और {gi} मिलकर {e} देते हैं।","tg.3":"{g} की घातें चक्रीय उपसमूह ⟨{g}⟩ = {S} देती हैं, इसलिए {g} की कोटि {o} है। लाग्रांज प्रमेय: उपसमूह की कोटि समूह की कोटि को विभाजित करती है, और {o} से {n} विभाज्य है।","tg.4c":"यह समूह चक्रीय है: एक ही अवयव सभी {n} अवयव बनाता है (जनक: {gens})।","tg.4n":"यह समूह चक्रीय नहीं है: हर अवयव की कोटि {n} से कम है, इसलिए कोई एक अवयव इसे नहीं बनाता।","qg1":"बोर्ड पर: {op} के अंतर्गत {G} की केली सारणी बनाओ। तत्समक, {g} का प्रतिलोम और {g} की कोटि निकालो।","sg1":"{g} की पंक्ति: {row}","qg2":"एक समूह की कोटि {n} है। उसके उपसमूहों की कौन-सी कोटियाँ संभव हैं? क्या कोटि {k} का अवयव हो सकता है?","sg2":"लाग्रांज: उपसमूह की कोटि {n} को विभाजित करती है: {d}","sg2y":"{k} से {n} विभाज्य है, अतः कोटि {k} संभव","sg2n":"{k} से {n} विभाज्य नहीं","ag2y":"कोटियाँ {d}; कोटि {k} संभव","ag2n":"कोटियाँ {d}; कोटि {k} का कोई अवयव नहीं","qg3":"({Z}, {op}) में अवयव {g} की कोटि निकालो।",
  "p.x":"x (ग्राफ़ दृश्य)",
  "v.mir":"दर्पण बिंदु",
  "c.tab":"f(x) = x²/4 की सारणी",
  "c.readup":"नीचे की पंक्ति में f(x) ढूँढिए, ऊपर का x पढ़िए",
  "c.between":"x सारणी के स्तंभों के बीच है: ग्राफ़ पढ़िए",
  "c.mirror":"f⁻¹ = रेखा y = x में f का दर्पण प्रतिबिंब",
  "gr.t1":"बोर्ड पर f(x) = x²/4, x ≥ 0। बिंदु ({x}, {y}) f पर है, इसलिए ({y}, {x}) f⁻¹ पर है: f⁻¹({y}) = {x}।",
  "gr.t2":"f⁻¹ का ग्राफ़ रेखा y = x में f का दर्पण प्रतिबिंब है: हर x और y की अदला-बदली कीजिए। f के ग्राफ़ से f⁻¹(v) पढ़ने के लिए y-अक्ष पर v से वक्र तक जाइए, फिर नीचे x-अक्ष तक।",
  "gr.t3":"सारणी से: f(x) वाली पंक्ति में मान ढूँढिए और उसके ऊपर का x पढ़िए। यह तभी काम करता है जब f एकैकी हो (कोई f(x) मान दो बार न आए); x ≥ 0 रखने से x²/4 एकैकी है।",
  "gr.q1":"बोर्ड पर f(x) = x²/4, x ≥ 0, और f({x}) = {y}। f⁻¹({y}) और f⁻¹ के ग्राफ़ पर एक बिंदु ज्ञात कीजिए।",
  "gr.s1":"({x}, {y}) f पर है, इसलिए दर्पण बिंदु ({y}, {x}) f⁻¹ पर है",
  "g1":"ग्राफ़ पर प्रतिलोम: f⁻¹ का ग्राफ़, रेखा y = x में f के ग्राफ़ का दर्पण प्रतिबिंब है, क्योंकि f का हर बिंदु (a, b), (b, a) बन जाता है। f के ग्राफ़ या सारणी से f⁻¹(5) पढ़ने के लिए वह निवेश खोजिए जिस पर f का मान 5 हो। प्रतिलोम की जाँच संयोजन से: f(f⁻¹(x)) = x और f⁻¹(f(x)) = x।","qi":"संयोजन से दिखाइए कि f(x) = {f} और g(x) = {g} एक-दूसरे के प्रतिलोम हैं।","ai":"दोनों संयोजन x देते हैं, अतः g = f⁻¹","qt":"f की सारणी: x = {x} → f(x) = {y}। f⁻¹({v}) ज्ञात कीजिए।","st1":"f⁻¹({v}) वह निवेश है जिसका निर्गत {v} है: f(x) वाली पंक्ति में देखिए",
  "p.rel":"A पर संबंध R",
  "v.pairs":"R में युग्म",
  "v.rels":"A पर संबंध",
  "k.refl":"स्वतुल्य",
  "k.sym":"सममित",
  "k.tran":"संक्रामक",
  "k.eqv":"तुल्यता संबंध",
  "rd.eq":"a और b एक ही समूह में हैं (r समूह)",
  "rd.le":"सूची में a, b से पहले या b ही है",
  "rd.lt":"सूची में a, b से पहले है",
  "rd.ne":"a और b भिन्न हैं",
  "t1r":"{n} अवयवों के समुच्चय पर R = ⦃(a, b) : {rel}⦄ में {nn} क्रमित युग्मों में से {p} हैं। स्वतुल्य: {R}; सममित: {S}; संक्रामक: {T}।",
  "t2r":"R स्वतुल्य, सममित और संक्रामक है, अतः यह तुल्यता संबंध है। यह A को {g} तुल्यता वर्गों में बाँटता है जो आपस में नहीं मिलते और कुछ नहीं छोड़ते।",
  "t2rn":"R तुल्यता संबंध नहीं है: यह इस परीक्षण में विफल है: {fail}।",
  "t3r.eq":"पूछिए: क्या हर विद्यार्थी अपने ही समूह में है? यदि a और b एक समूह में हैं, तो क्या b और a भी? यदि a, b और b, c एक समूह में हैं, तो क्या a और c भी? इससे {g} अलग समूह क्यों बनते हैं?",
  "t3r.le":"पूछिए: a ≤ a हमेशा सत्य है, और a ≤ b, b ≤ c से a ≤ c मिलता है। पर 2 ≤ 5 से 5 ≤ 2 नहीं मिलता: ≤ सममित क्यों नहीं है?",
  "t3r.lt":"पूछिए: a < a असत्य क्यों है? तब < स्वतुल्य नहीं है। यह संक्रामक है, पर क्या सममित है?",
  "t3r.ne":"पूछिए: a ≠ b से b ≠ a मिलता है (सममित)। पर 1 ≠ 2 और 2 ≠ 1 से 1 ≠ 1 चाहिए होगा: ≠ संक्रामक क्यों नहीं है?",
  "t4r":"जीवन में तुल्यता संबंध: एक ही जन्म-माह, k से भाग देने पर एक ही शेष (a − b, k से विभाज्य), समांतर रेखाएँ, समरूप त्रिभुज। हर एक समुच्चय को अलग वर्गों में बाँटता है।",
  "t5":"समुच्चय A पर द्विआधारी संक्रिया * दो अवयव लेकर A का एक अवयव देती है: ℕ पर + और × द्विआधारी संक्रियाएँ हैं, पर − नहीं (3 − 5 ∉ ℕ)। यदि a * b = b * a हो तो यह क्रमविनिमेय है, और (a * b) * c = a * (b * c) हो तो साहचर्य; + का तत्समक 0 और × का 1 है।",
  "c.cls":"तुल्यता वर्ग",
  "c.pairs":"R में युग्म",
  "q1r":"बोर्ड पर: A में {n} अवयव हैं और a R b का अर्थ {rel} है। क्या R स्वतुल्य है? सममित? संक्रामक? क्या यह तुल्यता संबंध है?",
  "s1r":"क्या सभी {n} अवयवों के लिए (a, a) ∈ R? ⇒ स्वतुल्य: {v}",
  "s2r":"(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ सममित: {v}",
  "s3r":"(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ संक्रामक: {v}",
  "a.eqv":"{g} वर्गों वाला तुल्यता संबंध",
  "a.neqv":"तुल्यता संबंध नहीं",
  "q5":"ℤ पर द्विआधारी संक्रिया a * b = {e} है। {x} * {y} ज्ञात कीजिए। क्या * क्रमविनिमेय है? क्या साहचर्य है?",
  "a5":"{x} * {y} = {v}; क्रमविनिमेय: {c}; साहचर्य: {s}",
  "q6":"A = ⦃1, 2, …, {N}⦄ पर R = ⦃(a, b) : a − b, {k} से विभाज्य है⦄। दिखाइए कि R तुल्यता संबंध है और 1 का वर्ग ज्ञात कीजिए।",
  "s6":"a − a = 0, b − a = −(a − b), और (a − b) + (b − c) = a − c: यदि पहले वाले {k} से विभाज्य हैं, तो परिणाम भी",
  "a6":"{k} वर्गों वाला तुल्यता संबंध; [1] = ⦃{c}⦄",
  "q7":"समुच्चय A में {n} अवयव हैं। A पर कितने संबंध हैं? उनमें से कितने स्वतुल्य हैं?",
  "a7":"{t} संबंध, {r} स्वतुल्य",
  "name":"संबंध एवं फलन: एकैकी, आच्छादक, संयोजन और व्युत्क्रम","fsub":"फलन A के हर अवयव को B में ठीक एक प्रतिबिंब देता है; एकैकी: कोई साझा प्रतिबिंब नहीं; आच्छादक: B का हर अवयव प्रयुक्त",
  "idea":"A के हर अवयव से B में उसके प्रतिबिंब तक तीर खींचिए। यदि कोई दो तीर एक जगह न मिलें तो f एकैकी है; यदि B के हर अवयव तक तीर पहुँचे तो f आच्छादक है। केवल एकैकी आच्छादी फलन को उलटा जा सकता है: f⁻¹। पहले f और फिर g करने से संयुक्त फलन g∘f मिलता है।",
  "p.n":"n(A): A के अवयव","p.m":"n(B): B के अवयव","p.r":"प्रयुक्त प्रतिबिंब (परिसर)","p.view":"दिखाएँ",
  "ex.roll":"📋 विद्यार्थियों के अनुक्रमांक","ex.shirt":"👕 विद्यार्थी और कमीज़ के माप","ex.money":"🔄 मुद्रा बदलना और वापस","ex.bill":"🧾 बिल में पहले मूल्य, फिर कर",
  "roll.A":"विद्यार्थी","roll.B":"अनुक्रमांक","roll.C":"बेंच (g)","shirt.A":"विद्यार्थी","shirt.B":"कमीज़ के माप","shirt.C":"मूल्य (g)",
  "money.A":"राशि","money.B":"बदली राशि (×80)","money.C":"शुल्क 20 जोड़कर (g)","bill.A":"वस्तुएँ","bill.B":"मूल्य","bill.C":"10% कर सहित (g)",
  "v.range":"परिसर: प्रयुक्त प्रतिबिंब","v.one":"एकैकी?","v.onto":"आच्छादक?","v.type":"f का प्रकार","v.inv":"f⁻¹ है?","v.tot":"फलन A → B","v.inj":"एकैकी फलन A → B","v.yes":"हाँ","v.no":"नहीं",
  "k.bij":"एकैकी आच्छादी (द्विअंतरक)","k.one":"एकैकी, अंतःक्षेपी (आच्छादक नहीं)","k.onto":"आच्छादक, बहुएकी","k.many":"बहुएकी, अंतःक्षेपी","k.oneone":"एकैकी","k.notone":"एकैकी नहीं (बहुएकी)","k.ontos":"आच्छादक","k.into":"अंतःक्षेपी (आच्छादक नहीं)",
  "t1.bij":"A के सभी {n} अवयवों के अपने-अपने प्रतिबिंब हैं और B के सभी {m} अवयव प्रयुक्त हैं: f एकैकी आच्छादी है, इसलिए f⁻¹ का अस्तित्व है।",
  "t1.one":"सभी {n} प्रतिबिंब अलग हैं, इसलिए f एकैकी है। पर B के {m} में से केवल {r} अवयव प्रयुक्त हैं ({left} बचे): f आच्छादक नहीं, इसलिए पूरे B पर f⁻¹ परिभाषित नहीं।",
  "t1.onto":"B के सभी {m} अवयव प्रयुक्त हैं, इसलिए f आच्छादक है। पर A के {n} अवयव केवल {r} प्रतिबिंब बाँटते हैं: f बहुएकी है, इसलिए f⁻¹ नहीं है।",
  "t1.many":"A के {n} अवयव {r} प्रतिबिंब बाँटते हैं और B के {m} में से {left} अवयव कभी प्रयुक्त नहीं होते: f न एकैकी है, न आच्छादक।",
  "t2":"A के हर अवयव से ठीक एक तीर निकलता है, इसलिए यह संबंध एक फलन है। {n} अवयवों वाले समुच्चय से {m} अवयवों वाले समुच्चय तक {m}^{n} = {tot} फलन हैं; इनमें {inj} एकैकी हैं।",
  "t3.roll":"पूछिए: दो विद्यार्थियों का एक ही अनुक्रमांक क्यों नहीं हो सकता? {n} विद्यार्थियों और {m} अनुक्रमांकों में कितने अनुक्रमांक बचेंगे?",
  "t3.shirt":"पूछिए: कई विद्यार्थियों का एक ही माप होना ठीक क्यों है? क्या सूची का हर माप कोई खरीदता है?",
  "t3.money":"पूछिए: राशि बदलकर फिर वापस बदलने पर वही राशि मिलती है। इसके लिए बदलाव का एकैकी आच्छादी होना क्यों ज़रूरी है?",
  "t3.bill":"पूछिए: पहले मूल्य निकालते हैं, फिर कर जोड़ते हैं। यह g∘f क्यों है, f∘g क्यों नहीं?",
  "t4.f":"एकैकी: f(x₁) = f(x₂) ⇒ x₁ = x₂। आच्छादक: परिसर = सहप्रांत B।",
  "t4.inv":"f⁻¹ हर तीर को उलट देता है, इसलिए f⁻¹(f(x)) = x। यह केवल एकैकी आच्छादी f के लिए होता है।",
  "t4.gf":"(g∘f)(x) = g(f(x)): पहले f, फिर g। बोर्ड पर g∘f {ct} है।",
  "q1":"बोर्ड पर A में {n} अवयव, B में {m} हैं, और f B के {r} अवयवों का प्रयोग करता है। क्या f एकैकी है? क्या आच्छादक है? क्या f⁻¹ है?",
  "s1a":"A के {n} अवयव, {r} अलग प्रतिबिंब ⇒ {v}","s1b":"B के {m} में से {r} अवयव प्रयुक्त ⇒ {v}","s1c":"एकैकी और आच्छादक ⇒ f⁻¹ है","s1d":"एकैकी आच्छादी नहीं ⇒ f⁻¹ नहीं",
  "a.inv":"f⁻¹ है","a.noinv":"f⁻¹ नहीं",
  "q2":"A में {a} अवयव और B में {b} हैं। A से B तक कितने फलन हैं? उनमें कितने एकैकी हैं?",
  "a2":"{t} फलन, {i} एकैकी",
  "q3":"f(x) = {f} और g(x) = {g}। (g∘f)({k}) और (f∘g)({k}) ज्ञात कीजिए।",
  "q4":"एक रूपांतरण f(x) = {f} है, जो ℝ से ℝ पर एकैकी आच्छादी है। f⁻¹(x) और f⁻¹({v}) ज्ञात कीजिए।",
  "c.range":"प्रयुक्त प्रतिबिंब","c.noinv":"एकैकी आच्छादी नहीं","c.unused":"कभी प्रयुक्त नहीं","c.shared":"साझा प्रतिबिंब"
 },
 te:{
   "sw.g1a":"గడియార అంకగణితం: {n} గంటల గడియారంపై మనం కూడి, {n} దాటగానే మళ్లీ మొదటికి వస్తాం. ఈ నియమంతో ఈ సంఖ్యలు ఒక <b>సమూహం</b> ఏర్పరుస్తాయి.","sw.g1m1":"గడియార అంకగణితం: {n} గంటల గడియారంపై మనం గుణించి, {n} దాటగానే మళ్లీ మొదటికి వస్తాం. రద్దు చేయగల {N} సంఖ్యలను మాత్రమే ఉంచుతాం: {set}. ఈ నియమంతో ఈ సంఖ్యలు ఒక <b>సమూహం</b> ఏర్పరుస్తాయి.","sw.g1mN":"గడియార అంకగణితం: {n} గంటల గడియారంపై మనం గుణించి, {n} దాటగానే మళ్లీ మొదటికి వస్తాం. రద్దు చేయగల {N} సంఖ్యలను మాత్రమే ఉంచుతాం: {set}. ఈ నియమంతో ఈ సంఖ్యలు ఒక <b>సమూహం</b> ఏర్పరుస్తాయి.","sw.g2":"సమూహానికి \"ఏమీ చేయని\" సంఖ్య (ఇక్కడ {e}), ప్రతి సంఖ్యకు ఒక \"రద్దు\" సంఖ్య కావాలి: {g} యొక్క రద్దు సంఖ్య {gi}.","sw.g31":"{g} నుంచి మొదలుపెట్టి నియమాన్ని పదే పదే వాడితే {S} చేరుతాం: {o} సంఖ్యలు. {o}, {N} ని సరిగ్గా భాగిస్తుంది (లాగ్రాంజ్ నియమం).","sw.g3N":"{g} నుంచి మొదలుపెట్టి నియమాన్ని పదే పదే వాడితే {S} చేరుతాం: {o} సంఖ్యలు. {o}, {N} ని సరిగ్గా భాగిస్తుంది (లాగ్రాంజ్ నియమం).","sw.cyc":"ఒక్క సంఖ్యే అన్నింటినీ చేరగలదు, కాబట్టి సమూహం చక్రీయం.","sw.gtry":"ప్రయత్నించు: m (మొదటి సంఖ్య) మార్చు, పట్టికలో ఏ గడులు వెలుగుతాయో చూడు.","sw.inv1":"నియమం f(x) = x × x ÷ 4, {gx} ని {gy} గా మారుస్తుంది. <b>విలోమం</b> f⁻¹ దాన్ని వెనక్కి నడుపుతుంది: {gy} తిరిగి {gx} అవుతుంది.","sw.inv2":"గ్రాఫ్‌పై విలోమం y = x గీతలో <b>అద్దం ప్రతిబింబం</b>: బిందువు ({gx}, {gy}) తిరగబడి ({gy}, {gx}) అవుతుంది.","sw.invtry":"ప్రయత్నించు: x ని జరుపు, రెండు చుక్కలు గీతల గీతకు ఇరువైపులా అద్దం ప్రతిబింబాలుగానే ఉండడం చూడు.","sw.rel1":"1 నుంచి {n} వరకు సంఖ్యలపై ఒక <b>సంబంధం</b> ఒక నియమంతో కొన్ని జతలను (a, b) ఎంచుకుంటుంది: \"{rule}\". ఇది {nn} జతల్లో {pairs} ఎంచుకుంటుంది.","sw.rel2":"మూడు పరీక్షలు: <b>స్వవాచకం</b> (ప్రతి సంఖ్య తనతో తానే సంబంధం కలిగి ఉంటుంది), <b>సౌష్ఠవం</b> (a~b అయితే b~a), <b>సంక్రమణం</b> (a~b, b~c అయితే a~c).","sw.yes":"అవును","sw.no":"కాదు","sw.rel3":"ఇక్కడ: స్వవాచకం {a}, సౌష్ఠవం {b}, సంక్రమణం {c}.","sw.eqv":"మూడూ నెగ్గాయి: ఇది <b>తుల్యతా సంబంధం</b>, ఇది వస్తువులను గుంపులుగా విభజిస్తుంది.","sw.neqv":"అన్నీ నెగ్గలేదు, కాబట్టి ఇది తుల్యతా సంబంధం కాదు.","sw.reltry":"ప్రయత్నించు: నియమాన్ని మార్చు, ఏ పరీక్షలు నెగ్గుతాయో చూడు.","sw.roll1":"{n} విద్యార్థికి {m} సంఖ్యల నుంచి ఒక హాజరు సంఖ్య వస్తుంది.","sw.rollN":"{n} మంది విద్యార్థులకు {m} సంఖ్యల నుంచి హాజరు సంఖ్యలు వస్తాయి.","sw.shirt11":"{n} విద్యార్థి {m} సైజుల నుంచి చొక్కా సైజు ఎంచుకుంటాడు.","sw.money11":"{n} మొత్తాలు మరో కరెన్సీ మొత్తాలుగా మారుతాయి ({m} సాధ్యమైన ఫలితాలు).","sw.bill11":"{n} ధరలకు పన్ను కలిపి బిల్లు మొత్తం తయారవుతుంది ({m} సాధ్యమైన మొత్తాలు).","sw.shirt1N":"{n} విద్యార్థి {m} సైజుల నుంచి చొక్కా సైజు ఎంచుకుంటాడు.","sw.money1N":"{n} మొత్తాలు మరో కరెన్సీ మొత్తాలుగా మారుతాయి ({m} సాధ్యమైన ఫలితాలు).","sw.bill1N":"{n} ధరలకు పన్ను కలిపి బిల్లు మొత్తం తయారవుతుంది ({m} సాధ్యమైన మొత్తాలు).","sw.shirtN1":"{n} మంది విద్యార్థులు {m} సైజుల నుంచి చొక్కా సైజు ఎంచుకుంటారు.","sw.moneyN1":"{n} మొత్తాలు మరో కరెన్సీ మొత్తాలుగా మారుతాయి ({m} సాధ్యమైన ఫలితాలు).","sw.billN1":"{n} ధరలకు పన్ను కలిపి బిల్లు మొత్తం తయారవుతుంది ({m} సాధ్యమైన మొత్తాలు).","sw.shirtNN":"{n} మంది విద్యార్థులు {m} సైజుల నుంచి చొక్కా సైజు ఎంచుకుంటారు.","sw.moneyNN":"{n} మొత్తాలు మరో కరెన్సీ మొత్తాలుగా మారుతాయి ({m} సాధ్యమైన ఫలితాలు).","sw.billNN":"{n} ధరలకు పన్ను కలిపి బిల్లు మొత్తం తయారవుతుంది ({m} సాధ్యమైన మొత్తాలు).","sw.rule":"ఒక నియమం {n} వస్తువుల్లో ప్రతిదాన్ని {m} వస్తువుల్లో ఒకదానికి పంపుతుంది.","sw.fdef":"<b>ప్రమేయం</b> సమితి A లోని ప్రతి అంశాన్ని సమితి B లోని సరిగ్గా ఒక అంశానికి పంపుతుంది. <b>అన్వేకం</b>: ఏ రెండూ ఒకే జవాబును పంచుకోవు. <b>సంగ్రస్తం</b>: B లోని ప్రతి అంశం వాడబడుతుంది.","sw.all1":"B లోని అన్ని {m} అంశాలూ వాడబడతాయి.","sw.allN":"B లోని అన్ని {m} అంశాలూ వాడబడతాయి.","sw.only1":"B లోని {m} అంశాల్లో {r} మాత్రమే వాడబడుతుంది.","sw.onlyN":"B లోని {m} అంశాల్లో {r} మాత్రమే వాడబడతాయి.","sw.oneOnly":"ఒక్కటే అంశం ఉంది, కాబట్టి ఏదీ పంచుకోబడదు: అన్వేకం.","sw.oneAll":"అన్ని జవాబులూ వేర్వేరు, కాబట్టి ఇది అన్వేకం.","sw.notOne1":"{n} అంశాలు {r} జవాబును మాత్రమే పంచుకుంటాయి, కాబట్టి ఇది అన్వేకం కాదు.","sw.notOneN":"{n} అంశాలు {r} జవాబులను మాత్రమే పంచుకుంటాయి, కాబట్టి ఇది అన్వేకం కాదు.","sw.onto":"కాబట్టి ఇది సంగ్రస్తం.","sw.notOnto1":"{u} అంశం వాడబడలేదు, కాబట్టి ఇది సంగ్రస్తం కాదు.","sw.notOntoN":"{u} అంశాలు వాడబడలేదు, కాబట్టి ఇది సంగ్రస్తం కాదు.","sw.bij":"రెండూ: సంపూర్ణ జతకూర్పు (<b>అన్వేక సంగ్రస్త ప్రమేయం</b>), కాబట్టి దాన్ని వెనక్కి నడపవచ్చు (విలోమం ఉంది).","sw.nbij":"రెండూ కావు, కాబట్టి దాన్ని వెనక్కి నడపలేం (విలోమం లేదు).","sw.comp":"ఒక నియమం తర్వాత మరొకటి వాడడం (g∘f అని రాస్తాం, \"f తర్వాత g\") కొత్త ప్రమేయాన్ని ఇస్తుంది. ఇక్కడ g∘f: {kind}.","sw.try":"ప్రయత్నించు: n(A) ని n(B) కి సమానం చేయి, r ని రెండింటికీ సమానం చేయి, బాణాలు సరిగ్గా జతకట్టడం చూడు.",
  "clock.A":"గంటలు","clock.B":"తర్వాతి గంటలు","clock.C":"గంట (g)",
  "sg3":"కోటి = {n} ÷ గ.సా.భా.({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 సమూహాలు: గడియార అంకగణితం, కేలీ పట్టిక","gv.G":"సమూహం","gv.e":"తత్సమం e","gv.inv":"విలోమం","gv.og":"కోటి","gv.cyc":"చక్రీయమా? (జనకాలు)","gc.pair":"ప్రతి వరుసలో e ఒక్కసారి: ప్రతి మూలకానికి విలోమం ఉంది","gc.closed":"సంవృతం: ప్రతి గడి G లోనే","gc.assoc":"సహచర, సాధారణ + , × లాగే","gc.lag":"లాగ్రాంజ్: {o} తో {n} భాగించబడుతుంది","gc.cyc":"చక్రీయం, జనకం {g}","gc.ncyc":"చక్రీయం కాదు: కోటి {n} మూలకం లేదు","tg.1":"* సంవృతం, సహచరం అయి, తత్సమం e ఉండి, ప్రతి మూలకానికి విలోమం ఉంటే (G, *) ఒక సమూహం. ఇక్కడ G = {G}, పరిక్రియ {op}: కేలీ పట్టికలో ప్రతి గడి G లోనే ఉంది, e = {e}.","tg.2":"విలోమాలు: కేలీ పట్టికలో ప్రతి వరుసలో e సరిగ్గా ఒక్కసారి ఉంటుంది. {g} విలోమం {gi}, ఎందుకంటే {g}, {gi} కలిస్తే {e}.","tg.3":"{g} ఘాతాలు చక్రీయ ఉపసమూహం ⟨{g}⟩ = {S} ఇస్తాయి, కాబట్టి {g} కోటి {o}. లాగ్రాంజ్ సిద్ధాంతం: ఉపసమూహపు కోటి సమూహపు కోటిని భాగిస్తుంది, {o} తో {n} భాగించబడుతుంది.","tg.4c":"ఈ సమూహం చక్రీయం: ఒక్క మూలకమే మొత్తం {n} మూలకాలను సృష్టిస్తుంది (జనకాలు: {gens}).","tg.4n":"ఈ సమూహం చక్రీయం కాదు: ప్రతి మూలకం కోటి {n} కంటే తక్కువ, కాబట్టి ఏ ఒక్క మూలకమూ దాన్ని సృష్టించదు.","qg1":"బోర్డుపై: {op} కింద {G} కేలీ పట్టిక తయారు చేయండి. తత్సమం, {g} విలోమం, {g} కోటి కనుగొనండి.","sg1":"{g} వరుస: {row}","qg2":"ఒక సమూహం కోటి {n}. దాని ఉపసమూహాలకు ఏ కోటులు సాధ్యం? కోటి {k} మూలకం ఉండగలదా?","sg2":"లాగ్రాంజ్: ఉపసమూహపు కోటి {n} ని భాగిస్తుంది: {d}","sg2y":"{k} తో {n} భాగించబడుతుంది, కాబట్టి కోటి {k} సాధ్యం","sg2n":"{k} తో {n} భాగించబడదు","ag2y":"కోటులు {d}; కోటి {k} సాధ్యం","ag2n":"కోటులు {d}; కోటి {k} మూలకం లేదు","qg3":"({Z}, {op}) లో మూలకం {g} కోటి కనుగొనండి.",
  "p.x":"x (గ్రాఫ్ దృశ్యం)",
  "v.mir":"దర్పణ బిందువులు",
  "c.tab":"f(x) = x²/4 పట్టిక",
  "c.readup":"కింది వరుసలో f(x) వెతకండి, పైన ఉన్న x చదవండి",
  "c.between":"x పట్టిక నిలువు వరుసల మధ్య ఉంది: గ్రాఫ్ చదవండి",
  "c.mirror":"f⁻¹ = y = x రేఖలో f దర్పణ ప్రతిబింబం",
  "gr.t1":"బోర్డుపై f(x) = x²/4, x ≥ 0. బిందువు ({x}, {y}) f పై ఉంది, కాబట్టి ({y}, {x}) f⁻¹ పై ఉంటుంది: f⁻¹({y}) = {x}.",
  "gr.t2":"f⁻¹ గ్రాఫ్ y = x రేఖలో f యొక్క దర్పణ ప్రతిబింబం: ప్రతి x, y లను తారుమారు చేయండి. f గ్రాఫ్ నుండి f⁻¹(v) చదవడానికి y-అక్షంపై v నుండి వక్రం వరకు వెళ్ళి, అక్కడి నుండి x-అక్షానికి దిగండి.",
  "gr.t3":"పట్టిక నుండి: f(x) వరుసలో విలువను వెతికి దాని పైన ఉన్న x చదవండి. f అన్వేకం అయితేనే ఇది పనిచేస్తుంది (ఏ f(x) విలువా రెండుసార్లు రాదు); x ≥ 0 తీసుకోవడం వల్ల x²/4 అన్వేకం.",
  "gr.q1":"బోర్డుపై f(x) = x²/4, x ≥ 0, f({x}) = {y}. f⁻¹({y}) మరియు f⁻¹ గ్రాఫ్‌పై ఒక బిందువు కనుగొనండి.",
  "gr.s1":"({x}, {y}) f పై ఉంది, కాబట్టి దర్పణ బిందువు ({y}, {x}) f⁻¹ పై ఉంటుంది",
  "g1":"గ్రాఫ్‌పై విలోమం: f⁻¹ గ్రాఫ్, y = x రేఖలో f గ్రాఫ్ దర్పణ ప్రతిబింబం, ఎందుకంటే f లోని ప్రతి బిందువు (a, b), (b, a) అవుతుంది. f గ్రాఫ్ లేదా పట్టిక నుంచి f⁻¹(5) చదవాలంటే f విలువ 5 అయ్యే ఇన్‌పుట్‌ను కనుగొనండి. సంయోగంతో విలోమాన్ని సరిచూడండి: f(f⁻¹(x)) = x, f⁻¹(f(x)) = x.","qi":"f(x) = {f}, g(x) = {g} ఒకదానికొకటి విలోమాలని సంయోగంతో చూపండి.","ai":"రెండు సంయోగాలూ x ఇస్తాయి, కాబట్టి g = f⁻¹","qt":"f పట్టిక: x = {x} → f(x) = {y}. f⁻¹({v}) కనుగొనండి.","st1":"f⁻¹({v}) అంటే ఫలితం {v} ఇచ్చే ఇన్‌పుట్: f(x) వరుసలో చూడండి",
  "p.rel":"A పై సంబంధం R",
  "v.pairs":"R లో జతలు",
  "v.rels":"A పై సంబంధాలు",
  "k.refl":"స్వవాచకం",
  "k.sym":"సౌష్ఠవం",
  "k.tran":"సంక్రమణం",
  "k.eqv":"తుల్యతా సంబంధం",
  "rd.eq":"a, b ఒకే సమూహంలో ఉన్నాయి (r సమూహాలు)",
  "rd.le":"జాబితాలో a, b కంటే ముందు లేదా b నే",
  "rd.lt":"జాబితాలో a, b కంటే ముందు",
  "rd.ne":"a, b వేర్వేరు",
  "t1r":"{n} మూలకాల సమితిపై R = ⦃(a, b) : {rel}⦄ లో {nn} క్రమయుగ్మాలలో {p} ఉన్నాయి. స్వవాచకం: {R}; సౌష్ఠవం: {S}; సంక్రమణం: {T}.",
  "t2r":"R స్వవాచకం, సౌష్ఠవం, సంక్రమణం, కాబట్టి ఇది తుల్యతా సంబంధం. ఇది A ను ఒకదానితో ఒకటి కలవని, దేన్నీ వదలని {g} తుల్యతా తరగతులుగా విభజిస్తుంది.",
  "t2rn":"R తుల్యతా సంబంధం కాదు: ఈ పరీక్షలో విఫలం: {fail}.",
  "t3r.eq":"అడగండి: ప్రతి విద్యార్థి తన సమూహంలోనే ఉన్నాడా? a, b ఒకే సమూహమైతే b, a కూడా? a, b మరియు b, c ఒకే సమూహమైతే a, c కూడా? దీనివల్ల {g} వేర్వేరు సమూహాలు ఎందుకు వస్తాయి?",
  "t3r.le":"అడగండి: a ≤ a ఎప్పుడూ సత్యం, a ≤ b, b ≤ c నుండి a ≤ c వస్తుంది. కానీ 2 ≤ 5 నుండి 5 ≤ 2 రాదు: ≤ సౌష్ఠవం ఎందుకు కాదు?",
  "t3r.lt":"అడగండి: a < a ఎందుకు అసత్యం? అప్పుడు < స్వవాచకం కాదు. ఇది సంక్రమణం, కానీ సౌష్ఠవమా?",
  "t3r.ne":"అడగండి: a ≠ b నుండి b ≠ a వస్తుంది (సౌష్ఠవం). కానీ 1 ≠ 2, 2 ≠ 1 నుండి 1 ≠ 1 కావాలి: ≠ సంక్రమణం ఎందుకు కాదు?",
  "t4r":"నిజ జీవితంలో తుల్యతా సంబంధాలు: ఒకే పుట్టిన నెల, k తో భాగిస్తే ఒకే శేషం (a − b, k తో భాజ్యం), సమాంతర రేఖలు, సరూప త్రిభుజాలు. ప్రతిదీ సమితిని వేర్వేరు తరగతులుగా విభజిస్తుంది.",
  "t5":"సమితి A పై ద్విపద పరిక్రియ * రెండు మూలకాలను తీసుకొని A లోని ఒక మూలకాన్ని ఇస్తుంది: ℕ పై +, × ద్విపద పరిక్రియలు, కానీ − కాదు (3 − 5 ∉ ℕ). a * b = b * a అయితే వినిమయం, (a * b) * c = a * (b * c) అయితే సహచరం; + కు తత్సమకం 0, × కు 1.",
  "c.cls":"తుల్యతా తరగతులు",
  "c.pairs":"R లో జతలు",
  "q1r":"బోర్డుపై: A లో {n} మూలకాలు, a R b అంటే {rel}. R స్వవాచకమా? సౌష్ఠవమా? సంక్రమణమా? ఇది తుల్యతా సంబంధమా?",
  "s1r":"అన్ని {n} మూలకాలకు (a, a) ∈ R? ⇒ స్వవాచకం: {v}",
  "s2r":"(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ సౌష్ఠవం: {v}",
  "s3r":"(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ సంక్రమణం: {v}",
  "a.eqv":"{g} తరగతుల తుల్యతా సంబంధం",
  "a.neqv":"తుల్యతా సంబంధం కాదు",
  "q5":"ℤ పై ద్విపద పరిక్రియ a * b = {e}. {x} * {y} కనుగొనండి. * వినిమయమా? సహచరమా?",
  "a5":"{x} * {y} = {v}; వినిమయం: {c}; సహచరం: {s}",
  "q6":"A = ⦃1, 2, …, {N}⦄ పై R = ⦃(a, b) : a − b, {k} తో భాజ్యం⦄. R తుల్యతా సంబంధమని చూపి 1 యొక్క తరగతిని కనుగొనండి.",
  "s6":"a − a = 0, b − a = −(a − b), (a − b) + (b − c) = a − c: మొదటివి {k} తో భాజ్యమైతే ఫలితం కూడా",
  "a6":"{k} తరగతుల తుల్యతా సంబంధం; [1] = ⦃{c}⦄",
  "q7":"సమితి A లో {n} మూలకాలు ఉన్నాయి. A పై ఎన్ని సంబంధాలు ఉన్నాయి? వాటిలో ఎన్ని స్వవాచకాలు?",
  "a7":"{t} సంబంధాలు, {r} స్వవాచకాలు",
  "name":"సంబంధాలు, ప్రమేయాలు: అన్వేక, సంగ్రస్త, సంయోగం, విలోమం","fsub":"ప్రమేయం A లోని ప్రతి మూలకానికి B లో సరిగ్గా ఒక ప్రతిబింబం ఇస్తుంది; అన్వేకం: పంచుకున్న ప్రతిబింబాలు లేవు; సంగ్రస్తం: B లోని ప్రతి మూలకం వాడబడుతుంది",
  "idea":"A లోని ప్రతి మూలకం నుండి B లోని దాని ప్రతిబింబానికి బాణం గీయండి. ఏ రెండు బాణాలూ ఒకచోట కలవకపోతే f అన్వేకం; B లోని ప్రతి మూలకానికి బాణం చేరితే f సంగ్రస్తం. అన్వేక సంగ్రస్త ప్రమేయాన్ని మాత్రమే తిప్పగలం: f⁻¹. ముందు f, తర్వాత g చేస్తే సంయోగ ప్రమేయం g∘f వస్తుంది.",
  "p.n":"n(A): A లోని మూలకాలు","p.m":"n(B): B లోని మూలకాలు","p.r":"వాడిన ప్రతిబింబాలు (వ్యాప్తి)","p.view":"చూపించు",
  "ex.roll":"📋 విద్యార్థులకు క్రమ సంఖ్యలు","ex.shirt":"👕 విద్యార్థులు, చొక్కా సైజులు","ex.money":"🔄 కరెన్సీ మార్పిడి, తిరిగి మార్పిడి","ex.bill":"🧾 బిల్లులో ముందు ధర, తర్వాత పన్ను",
  "roll.A":"విద్యార్థులు","roll.B":"క్రమ సంఖ్యలు","roll.C":"బెంచి (g)","shirt.A":"విద్యార్థులు","shirt.B":"చొక్కా సైజులు","shirt.C":"ధర (g)",
  "money.A":"మొత్తం","money.B":"మార్చిన మొత్తం (×80)","money.C":"రుసుము 20 కలిపి (g)","bill.A":"వస్తువులు","bill.B":"ధర","bill.C":"10% పన్నుతో (g)",
  "v.range":"వ్యాప్తి: వాడిన ప్రతిబింబాలు","v.one":"అన్వేకమా?","v.onto":"సంగ్రస్తమా?","v.type":"f రకం","v.inv":"f⁻¹ ఉందా?","v.tot":"ప్రమేయాలు A → B","v.inj":"అన్వేక ప్రమేయాలు A → B","v.yes":"అవును","v.no":"కాదు",
  "k.bij":"అన్వేక సంగ్రస్త ప్రమేయం","k.one":"అన్వేకం, అంతర్వేశ (సంగ్రస్తం కాదు)","k.onto":"సంగ్రస్తం, అనేకైక","k.many":"అనేకైక, అంతర్వేశ","k.oneone":"అన్వేకం","k.notone":"అన్వేకం కాదు (అనేకైక)","k.ontos":"సంగ్రస్తం","k.into":"అంతర్వేశ (సంగ్రస్తం కాదు)",
  "t1.bij":"A లోని {n} మూలకాలకూ వేర్వేరు ప్రతిబింబాలు ఉన్నాయి, B లోని {m} మూలకాలూ వాడబడ్డాయి: f అన్వేకం, సంగ్రస్తం, కాబట్టి f⁻¹ ఉంది.",
  "t1.one":"{n} ప్రతిబింబాలూ వేరు, కాబట్టి f అన్వేకం. కానీ B లోని {m} లో {r} మాత్రమే వాడబడ్డాయి ({left} మిగిలాయి): f సంగ్రస్తం కాదు, కాబట్టి B అంతటా f⁻¹ నిర్వచించలేం.",
  "t1.onto":"B లోని {m} మూలకాలూ వాడబడ్డాయి, కాబట్టి f సంగ్రస్తం. కానీ A లోని {n} మూలకాలు {r} ప్రతిబింబాలనే పంచుకుంటాయి: f అనేకైక, కాబట్టి f⁻¹ లేదు.",
  "t1.many":"A లోని {n} మూలకాలు {r} ప్రతిబింబాలను పంచుకుంటాయి, B లోని {m} లో {left} ఎప్పుడూ వాడబడవు: f అన్వేకమూ కాదు, సంగ్రస్తమూ కాదు.",
  "t2":"A లోని ప్రతి మూలకం నుండి సరిగ్గా ఒక బాణం ఉంది, కాబట్టి ఈ సంబంధం ఒక ప్రమేయం. {n} మూలకాల సమితి నుండి {m} మూలకాల సమితికి {m}^{n} = {tot} ప్రమేయాలు; వాటిలో {inj} అన్వేకాలు.",
  "t3.roll":"అడగండి: ఇద్దరు విద్యార్థులకు ఒకే క్రమ సంఖ్య ఎందుకు ఉండకూడదు? {n} విద్యార్థులు, {m} క్రమ సంఖ్యలతో ఎన్ని సంఖ్యలు మిగులుతాయి?",
  "t3.shirt":"అడగండి: చాలా మంది విద్యార్థులకు ఒకే సైజు ఉండటం ఎందుకు సరైనదే? జాబితాలోని ప్రతి సైజును ఎవరైనా కొంటారా?",
  "t3.money":"అడగండి: మొత్తాన్ని మార్చి తిరిగి మారిస్తే అదే మొత్తం వస్తుంది. దానికి మార్పిడి అన్వేక సంగ్రస్తం కావడం ఎందుకు అవసరం?",
  "t3.bill":"అడగండి: ముందు ధర కనుగొని, తర్వాత పన్ను కలుపుతాం. ఇది g∘f ఎందుకు, f∘g ఎందుకు కాదు?",
  "t4.f":"అన్వేకం: f(x₁) = f(x₂) ⇒ x₁ = x₂. సంగ్రస్తం: వ్యాప్తి = సహ ప్రదేశం B.",
  "t4.inv":"f⁻¹ ప్రతి బాణాన్ని తిప్పుతుంది, కాబట్టి f⁻¹(f(x)) = x. ఇది f అన్వేక సంగ్రస్తం అయినప్పుడే ఉంటుంది.",
  "t4.gf":"(g∘f)(x) = g(f(x)): ముందు f, తర్వాత g. బోర్డుపై g∘f {ct}.",
  "q1":"బోర్డుపై A లో {n} మూలకాలు, B లో {m}, f B లోని {r} మూలకాలను వాడుతుంది. f అన్వేకమా? సంగ్రస్తమా? f⁻¹ ఉందా?",
  "s1a":"A లో {n} మూలకాలు, {r} వేర్వేరు ప్రతిబింబాలు ⇒ {v}","s1b":"B లోని {m} లో {r} వాడబడ్డాయి ⇒ {v}","s1c":"అన్వేకం, సంగ్రస్తం ⇒ f⁻¹ ఉంది","s1d":"అన్వేక సంగ్రస్తం కాదు ⇒ f⁻¹ లేదు",
  "a.inv":"f⁻¹ ఉంది","a.noinv":"f⁻¹ లేదు",
  "q2":"A లో {a} మూలకాలు, B లో {b} ఉన్నాయి. A నుండి B కి ఎన్ని ప్రమేయాలు? వాటిలో ఎన్ని అన్వేకాలు?",
  "a2":"{t} ప్రమేయాలు, {i} అన్వేకాలు",
  "q3":"f(x) = {f}, g(x) = {g}. (g∘f)({k}), (f∘g)({k}) కనుగొనండి.",
  "q4":"ఒక మార్పిడి f(x) = {f}, ℝ నుండి ℝ కి అన్వేక సంగ్రస్తం. f⁻¹(x), f⁻¹({v}) కనుగొనండి.",
  "c.range":"వాడిన ప్రతిబింబాలు","c.noinv":"అన్వేక సంగ్రస్తం కాదు","c.unused":"వాడబడలేదు","c.shared":"పంచుకున్న ప్రతిబింబం"
 },
 ta:{
   "sw.g1a":"கடிகாரக் கணிதம்: {n} மணி நேரக் கடிகாரத்தில் நாம் கூட்டி, {n} ஐத் தாண்டியதும் மீண்டும் தொடக்கத்துக்கு வருகிறோம். இந்த விதியுடன் இந்த எண்கள் ஒரு <b>குலம்</b> அமைக்கின்றன.","sw.g1m1":"கடிகாரக் கணிதம்: {n} மணி நேரக் கடிகாரத்தில் நாம் பெருக்கி, {n} ஐத் தாண்டியதும் மீண்டும் தொடக்கத்துக்கு வருகிறோம். திருப்பக்கூடிய {N} எண்களை மட்டுமே வைக்கிறோம்: {set}. இந்த விதியுடன் இந்த எண்கள் ஒரு <b>குலம்</b> அமைக்கின்றன.","sw.g1mN":"கடிகாரக் கணிதம்: {n} மணி நேரக் கடிகாரத்தில் நாம் பெருக்கி, {n} ஐத் தாண்டியதும் மீண்டும் தொடக்கத்துக்கு வருகிறோம். திருப்பக்கூடிய {N} எண்களை மட்டுமே வைக்கிறோம்: {set}. இந்த விதியுடன் இந்த எண்கள் ஒரு <b>குலம்</b> அமைக்கின்றன.","sw.g2":"குலத்துக்கு \"எதுவும் செய்யாத\" எண் (இங்கே {e}) ஒன்றும், ஒவ்வொரு எண்ணுக்கும் ஒரு \"திருப்பும்\" எண்ணும் தேவை: {g} இன் திருப்பும் எண் {gi}.","sw.g31":"{g} இலிருந்து தொடங்கி விதியை மீண்டும் மீண்டும் பயன்படுத்தினால் {S} ஐ அடைகிறோம்: {o} எண்கள். {o}, {N} ஐ மீதியின்றி வகுக்கிறது (லாக்ராஞ்ச் விதி).","sw.g3N":"{g} இலிருந்து தொடங்கி விதியை மீண்டும் மீண்டும் பயன்படுத்தினால் {S} ஐ அடைகிறோம்: {o} எண்கள். {o}, {N} ஐ மீதியின்றி வகுக்கிறது (லாக்ராஞ்ச் விதி).","sw.cyc":"ஒரே எண் அனைத்தையும் அடைய முடியும், எனவே குலம் சுழற்குலம்.","sw.gtry":"செய்து பார்: m (தொடக்க எண்) ஐ மாற்றி, அட்டவணையின் எந்தக் கட்டங்கள் ஒளிர்கின்றன எனப் பார்.","sw.inv1":"விதி f(x) = x × x ÷ 4, {gx} ஐ {gy} ஆக மாற்றுகிறது. <b>நேர்மாறு</b> f⁻¹ அதைப் பின்னோக்கி இயக்குகிறது: {gy} மீண்டும் {gx} ஆகிறது.","sw.inv2":"வரைபடத்தில் நேர்மாறு என்பது y = x கோட்டில் உள்ள <b>ஆடிப் பிம்பம்</b>: புள்ளி ({gx}, {gy}) புரண்டு ({gy}, {gx}) ஆகிறது.","sw.invtry":"செய்து பார்: x ஐ நகர்த்தி, இரண்டு புள்ளிகளும் புள்ளிக்கோட்டின் இருபுறமும் ஆடிப் பிம்பங்களாகவே இருப்பதைப் பார்.","sw.rel1":"1 முதல் {n} வரையிலான எண்கள் மீது ஓர் <b>உறவு</b> ஒரு விதிப்படி சில இணைகளை (a, b) தேர்ந்தெடுக்கிறது: \"{rule}\". அது {nn} இணைகளில் {pairs} ஐத் தேர்ந்தெடுக்கிறது.","sw.rel2":"மூன்று சோதனைகள்: <b>தற்சுட்டு</b> (ஒவ்வொரு எண்ணும் தன்னுடன் தொடர்புடையது), <b>சமச்சீர்</b> (a~b என்றால் b~a), <b>கடப்பு</b> (a~b, b~c என்றால் a~c).","sw.yes":"ஆம்","sw.no":"இல்லை","sw.rel3":"இங்கே: தற்சுட்டு {a}, சமச்சீர் {b}, கடப்பு {c}.","sw.eqv":"மூன்றும் வெற்றி: இது ஒரு <b>சமான உறவு</b>, இது பொருள்களைக் குழுக்களாகப் பிரிக்கிறது.","sw.neqv":"எல்லாம் வெற்றி பெறவில்லை, எனவே இது சமான உறவு அல்ல.","sw.reltry":"செய்து பார்: விதியை மாற்றி, எந்தச் சோதனைகள் வெற்றி பெறுகின்றன எனப் பார்.","sw.roll1":"{n} மாணவருக்கு {m} எண்களிலிருந்து ஒரு வரிசை எண் கிடைக்கிறது.","sw.rollN":"{n} மாணவர்களுக்கு {m} எண்களிலிருந்து வரிசை எண்கள் கிடைக்கின்றன.","sw.shirt11":"{n} மாணவர் {m} அளவுகளிலிருந்து சட்டை அளவைத் தேர்ந்தெடுக்கிறார்.","sw.money11":"{n} தொகைகள் வேறு நாணயத் தொகைகளாக மாற்றப்படுகின்றன ({m} இயலும் முடிவுகள்).","sw.bill11":"{n} விலைகளுடன் வரி சேர்த்து ரசீதின் மொத்தம் உருவாகிறது ({m} இயலும் மொத்தங்கள்).","sw.shirt1N":"{n} மாணவர் {m} அளவுகளிலிருந்து சட்டை அளவைத் தேர்ந்தெடுக்கிறார்.","sw.money1N":"{n} தொகைகள் வேறு நாணயத் தொகைகளாக மாற்றப்படுகின்றன ({m} இயலும் முடிவுகள்).","sw.bill1N":"{n} விலைகளுடன் வரி சேர்த்து ரசீதின் மொத்தம் உருவாகிறது ({m} இயலும் மொத்தங்கள்).","sw.shirtN1":"{n} மாணவர்கள் {m} அளவுகளிலிருந்து சட்டை அளவைத் தேர்ந்தெடுக்கின்றனர்.","sw.moneyN1":"{n} தொகைகள் வேறு நாணயத் தொகைகளாக மாற்றப்படுகின்றன ({m} இயலும் முடிவுகள்).","sw.billN1":"{n} விலைகளுடன் வரி சேர்த்து ரசீதின் மொத்தம் உருவாகிறது ({m} இயலும் மொத்தங்கள்).","sw.shirtNN":"{n} மாணவர்கள் {m} அளவுகளிலிருந்து சட்டை அளவைத் தேர்ந்தெடுக்கின்றனர்.","sw.moneyNN":"{n} தொகைகள் வேறு நாணயத் தொகைகளாக மாற்றப்படுகின்றன ({m} இயலும் முடிவுகள்).","sw.billNN":"{n} விலைகளுடன் வரி சேர்த்து ரசீதின் மொத்தம் உருவாகிறது ({m} இயலும் மொத்தங்கள்).","sw.rule":"ஒரு விதி {n} பொருள்களில் ஒவ்வொன்றையும் {m} பொருள்களில் ஒன்றுக்கு அனுப்புகிறது.","sw.fdef":"<b>சார்பு</b> கணம் A இன் ஒவ்வொரு உறுப்பையும் கணம் B இன் சரியாக ஓர் உறுப்புக்கு அனுப்புகிறது. <b>ஒன்றுக்கொன்றானது</b>: எந்த இரண்டும் ஒரே பதிலைப் பகிர்வதில்லை. <b>மேல் சார்பு</b>: B இன் ஒவ்வொரு உறுப்பும் பயன்படுகிறது.","sw.all1":"B இன் எல்லா {m} உறுப்புகளும் பயன்படுகின்றன.","sw.allN":"B இன் எல்லா {m} உறுப்புகளும் பயன்படுகின்றன.","sw.only1":"B இன் {m} உறுப்புகளில் {r} மட்டுமே பயன்படுகிறது.","sw.onlyN":"B இன் {m} உறுப்புகளில் {r} மட்டுமே பயன்படுகின்றன.","sw.oneOnly":"ஒரே ஓர் உறுப்புதான் உள்ளது, எனவே எதுவும் பகிரப்படவில்லை: ஒன்றுக்கொன்றானது.","sw.oneAll":"எல்லாப் பதில்களும் வேறுவேறு, எனவே இது ஒன்றுக்கொன்றானது.","sw.notOne1":"{n} உறுப்புகள் {r} பதிலை மட்டுமே பகிர்கின்றன, எனவே இது ஒன்றுக்கொன்றானது அல்ல.","sw.notOneN":"{n} உறுப்புகள் {r} பதில்களை மட்டுமே பகிர்கின்றன, எனவே இது ஒன்றுக்கொன்றானது அல்ல.","sw.onto":"எனவே இது மேல் சார்பு.","sw.notOnto1":"{u} உறுப்பு பயன்படவில்லை, எனவே இது மேல் சார்பு அல்ல.","sw.notOntoN":"{u} உறுப்புகள் பயன்படவில்லை, எனவே இது மேல் சார்பு அல்ல.","sw.bij":"இரண்டும்: சரியான இணைப்பு (<b>இருபுறச் சார்பு</b>), எனவே அதைப் பின்னோக்கி இயக்கலாம் (நேர்மாறு உண்டு).","sw.nbij":"இரண்டும் இல்லை, எனவே அதைப் பின்னோக்கி இயக்க முடியாது (நேர்மாறு இல்லை).","sw.comp":"ஒரு விதிக்குப் பின் இன்னொன்றைச் செய்வது (g∘f என எழுதுகிறோம், \"f க்குப் பின் g\") புதிய சார்பைத் தருகிறது. இங்கே g∘f: {kind}.","sw.try":"செய்து பார்: n(A) ஐ n(B) க்குச் சமமாக்கி, r ஐ இரண்டுக்கும் சமமாக்கு, அம்புகள் சரியாக இணைவதைப் பார்.",
  "clock.A":"மணிகள்","clock.B":"பின்னர் மணிகள்","clock.C":"மணி (g)",
  "sg3":"வரிசை = {n} ÷ மீ.பொ.வ.({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 குலங்கள்: கடிகாரக் கணிதம், கேலி அட்டவணை","gv.G":"குலம்","gv.e":"சமனி e","gv.inv":"நேர்மாறு","gv.og":"வரிசை","gv.cyc":"சுழற்சியா? (பிறப்பாக்கிகள்)","gc.pair":"ஒவ்வொரு நிரையிலும் e ஒருமுறை: ஒவ்வோர் உறுப்புக்கும் நேர்மாறு உண்டு","gc.closed":"அடைவு: ஒவ்வொரு கட்டமும் G இல்","gc.assoc":"சேர்ப்பு, வழக்கமான + , × போல","gc.lag":"லக்ராஞ்சி: {o} ஆல் {n} வகுபடும்","gc.cyc":"சுழற்சி, பிறப்பாக்கி {g}","gc.ncyc":"சுழற்சி அல்ல: வரிசை {n} உறுப்பு இல்லை","tg.1":"* அடைவு, சேர்ப்பு உடையதாய், சமனி e கொண்டு, ஒவ்வோர் உறுப்புக்கும் நேர்மாறு இருந்தால் (G, *) ஒரு குலம். இங்கு G = {G}, செயலி {op}: கேலி அட்டவணையின் ஒவ்வொரு கட்டமும் G இல் உள்ளது, e = {e}.","tg.2":"நேர்மாறுகள்: கேலி அட்டவணையின் ஒவ்வொரு நிரையிலும் e சரியாக ஒருமுறை உள்ளது. {g} இன் நேர்மாறு {gi}, ஏனெனில் {g}, {gi} சேர்ந்தால் {e}.","tg.3":"{g} இன் அடுக்குகள் சுழற்சி உட்குலம் ⟨{g}⟩ = {S} தருகின்றன, எனவே {g} இன் வரிசை {o}. லக்ராஞ்சி தேற்றம்: உட்குலத்தின் வரிசை குலத்தின் வரிசையை வகுக்கும்; {o} ஆல் {n} வகுபடும்.","tg.4c":"இந்தக் குலம் சுழற்சியானது: ஒரே உறுப்பு எல்லா {n} உறுப்புகளையும் பிறப்பிக்கிறது (பிறப்பாக்கிகள்: {gens}).","tg.4n":"இந்தக் குலம் சுழற்சியானது அல்ல: ஒவ்வோர் உறுப்பின் வரிசையும் {n} ஐ விடக் குறைவு, எனவே எந்த ஓர் உறுப்பும் அதைப் பிறப்பிக்காது.","qg1":"பலகையில்: {op} இன் கீழ் {G} இன் கேலி அட்டவணையை அமைக்கவும். சமனி, {g} இன் நேர்மாறு, {g} இன் வரிசையைக் காண்க.","sg1":"{g} இன் நிரை: {row}","qg2":"ஒரு குலத்தின் வரிசை {n}. அதன் உட்குலங்களுக்கு என்ன வரிசைகள் இருக்கலாம்? வரிசை {k} உறுப்பு இருக்க முடியுமா?","sg2":"லக்ராஞ்சி: உட்குலத்தின் வரிசை {n} ஐ வகுக்கும்: {d}","sg2y":"{k} ஆல் {n} வகுபடும், எனவே வரிசை {k} சாத்தியம்","sg2n":"{k} ஆல் {n} வகுபடாது","ag2y":"வரிசைகள் {d}; வரிசை {k} சாத்தியம்","ag2n":"வரிசைகள் {d}; வரிசை {k} உறுப்பு இல்லை","qg3":"({Z}, {op}) இல் உறுப்பு {g} இன் வரிசையைக் காண்க.",
  "p.x":"x (வரைபடக் காட்சி)",
  "v.mir":"ஆடிப் புள்ளிகள்",
  "c.tab":"f(x) = x²/4 அட்டவணை",
  "c.readup":"கீழ் வரிசையில் f(x) ஐத் தேடி, மேலே உள்ள x ஐப் படிக்கவும்",
  "c.between":"x அட்டவணை நிரல்களுக்கு இடையில் உள்ளது: வரைபடத்தைப் படிக்கவும்",
  "c.mirror":"f⁻¹ = y = x கோட்டில் f இன் ஆடி பிம்பம்",
  "gr.t1":"பலகையில் f(x) = x²/4, x ≥ 0. புள்ளி ({x}, {y}) f இல் உள்ளது, எனவே ({y}, {x}) f⁻¹ இல் உள்ளது: f⁻¹({y}) = {x}.",
  "gr.t2":"f⁻¹ இன் வரைபடம் y = x கோட்டில் f இன் ஆடி பிம்பம்: ஒவ்வொரு x, y ஐயும் இடமாற்றுக. f இன் வரைபடத்திலிருந்து f⁻¹(v) படிக்க, y-அச்சில் v இலிருந்து வளைவரை வரை சென்று, பிறகு x-அச்சுக்கு இறங்குக.",
  "gr.t3":"அட்டவணையிலிருந்து: f(x) வரிசையில் மதிப்பைத் தேடி அதற்கு மேலே உள்ள x ஐப் படிக்கவும். f ஒன்றுக்கொன்றானதாக இருந்தால் மட்டுமே இது வேலை செய்யும் (எந்த f(x) மதிப்பும் இருமுறை வராது); x ≥ 0 என்பதால் x²/4 ஒன்றுக்கொன்றானது.",
  "gr.q1":"பலகையில் f(x) = x²/4, x ≥ 0, மேலும் f({x}) = {y}. f⁻¹({y}) மற்றும் f⁻¹ இன் வரைபடத்தில் ஒரு புள்ளியைக் கண்டுபிடிக்கவும்.",
  "gr.s1":"({x}, {y}) f இல் உள்ளது, எனவே ஆடிப் புள்ளி ({y}, {x}) f⁻¹ இல் உள்ளது",
  "g1":"வரைபடத்தில் நேர்மாறு: f⁻¹ இன் வரைபடம் y = x கோட்டில் f இன் வரைபடத்தின் ஆடிப் பிம்பம், ஏனெனில் f இன் ஒவ்வொரு புள்ளி (a, b) யும் (b, a) ஆகிறது. f இன் வரைபடம் அல்லது அட்டவணையிலிருந்து f⁻¹(5) படிக்க, f மதிப்பு 5 தரும் உள்ளீட்டைக் காண்க. சேர்ப்பு மூலம் நேர்மாறைச் சரிபார்க்க: f(f⁻¹(x)) = x, f⁻¹(f(x)) = x.","qi":"f(x) = {f}, g(x) = {g} ஒன்றுக்கொன்று நேர்மாறுகள் எனச் சேர்ப்பு மூலம் காட்டுக.","ai":"இரண்டு சேர்ப்புகளும் x தருகின்றன; எனவே g = f⁻¹","qt":"f இன் அட்டவணை: x = {x} → f(x) = {y}. f⁻¹({v}) காண்க.","st1":"f⁻¹({v}) என்பது வெளியீடு {v} தரும் உள்ளீடு: f(x) வரிசையில் பார்க்கவும்",
  "p.rel":"A மீது உறவு R",
  "v.pairs":"R இல் சோடிகள்",
  "v.rels":"A மீது உறவுகள்",
  "k.refl":"தற்சுட்டு",
  "k.sym":"சமச்சீர்",
  "k.tran":"கடப்பு",
  "k.eqv":"சமான உறவு",
  "rd.eq":"a, b ஒரே குழுவில் உள்ளன (r குழுக்கள்)",
  "rd.le":"பட்டியலில் a, b க்கு முன் அல்லது b யே",
  "rd.lt":"பட்டியலில் a, b க்கு முன்",
  "rd.ne":"a, b வேறுபட்டவை",
  "t1r":"{n} உறுப்புகள் உள்ள கணத்தின் மீது R = ⦃(a, b) : {rel}⦄ இல் {nn} வரிசைச் சோடிகளில் {p} உள்ளன. தற்சுட்டு: {R}; சமச்சீர்: {S}; கடப்பு: {T}.",
  "t2r":"R தற்சுட்டு, சமச்சீர், கடப்பு உடையது, எனவே இது சமான உறவு. இது A ஐ ஒன்றோடொன்று சேராத, எதையும் விடாத {g} சமானப் பிரிவுகளாகப் பிரிக்கிறது.",
  "t2rn":"R சமான உறவு அல்ல: இந்தச் சோதனையில் தோல்வி: {fail}.",
  "t3r.eq":"கேளுங்கள்: ஒவ்வொரு மாணவரும் தன் குழுவிலேயே உள்ளாரா? a, b ஒரே குழு எனில் b, a உம்? a, b மற்றும் b, c ஒரே குழு எனில் a, c உம்? இதனால் {g} தனிக் குழுக்கள் ஏன் வருகின்றன?",
  "t3r.le":"கேளுங்கள்: a ≤ a எப்போதும் உண்மை, a ≤ b, b ≤ c இலிருந்து a ≤ c. ஆனால் 2 ≤ 5 இலிருந்து 5 ≤ 2 வராது: ≤ ஏன் சமச்சீர் அல்ல?",
  "t3r.lt":"கேளுங்கள்: a < a ஏன் பொய்? எனவே < தற்சுட்டு அல்ல. இது கடப்பு உடையது, ஆனால் சமச்சீரா?",
  "t3r.ne":"கேளுங்கள்: a ≠ b இலிருந்து b ≠ a வரும் (சமச்சீர்). ஆனால் 1 ≠ 2, 2 ≠ 1 இலிருந்து 1 ≠ 1 வேண்டும்: ≠ ஏன் கடப்பு அல்ல?",
  "t4r":"வாழ்வில் சமான உறவுகள்: ஒரே பிறந்த மாதம், k ஆல் வகுத்தால் ஒரே மீதி (a − b, k ஆல் வகுபடும்), இணைகோடுகள், வடிவொத்த முக்கோணங்கள். ஒவ்வொன்றும் கணத்தைத் தனிப் பிரிவுகளாகப் பிரிக்கிறது.",
  "t5":"கணம் A மீது ஈருறுப்புச் செயலி * இரண்டு உறுப்புகளை எடுத்து A இன் ஓர் உறுப்பைத் தருகிறது: ℕ மீது +, × ஈருறுப்புச் செயலிகள், ஆனால் − அல்ல (3 − 5 ∉ ℕ). a * b = b * a எனில் பரிமாற்று, (a * b) * c = a * (b * c) எனில் சேர்ப்பு; + இன் சமனி 0, × இன் சமனி 1.",
  "c.cls":"சமானப் பிரிவுகள்",
  "c.pairs":"R இல் சோடிகள்",
  "q1r":"பலகையில்: A இல் {n} உறுப்புகள், a R b என்பது {rel}. R தற்சுட்டா? சமச்சீரா? கடப்பா? இது சமான உறவா?",
  "s1r":"எல்லா {n} உறுப்புகளுக்கும் (a, a) ∈ R? ⇒ தற்சுட்டு: {v}",
  "s2r":"(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ சமச்சீர்: {v}",
  "s3r":"(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ கடப்பு: {v}",
  "a.eqv":"{g} பிரிவுகள் உள்ள சமான உறவு",
  "a.neqv":"சமான உறவு அல்ல",
  "q5":"ℤ மீது ஈருறுப்புச் செயலி a * b = {e}. {x} * {y} காண்க. * பரிமாற்றுப் பண்பு உடையதா? சேர்ப்புப் பண்பு உடையதா?",
  "a5":"{x} * {y} = {v}; பரிமாற்று: {c}; சேர்ப்பு: {s}",
  "q6":"A = ⦃1, 2, …, {N}⦄ மீது R = ⦃(a, b) : a − b, {k} ஆல் வகுபடும்⦄. R சமான உறவு எனக் காட்டி 1 இன் பிரிவைக் காண்க.",
  "s6":"a − a = 0, b − a = −(a − b), (a − b) + (b − c) = a − c: முதலாவை {k} ஆல் வகுபட்டால் விடையும் வகுபடும்",
  "a6":"{k} பிரிவுகள் உள்ள சமான உறவு; [1] = ⦃{c}⦄",
  "q7":"கணம் A இல் {n} உறுப்புகள். A மீது எத்தனை உறவுகள்? அவற்றில் எத்தனை தற்சுட்டு?",
  "a7":"{t} உறவுகள், {r} தற்சுட்டு",
  "name":"உறவுகளும் சார்புகளும்: ஒன்றுக்கொன்று, மேல், சேர்ப்பு, நேர்மாறு","fsub":"சார்பு A-இன் ஒவ்வொரு உறுப்புக்கும் B-இல் சரியாக ஒரு நிழலுரு தருகிறது; ஒன்றுக்கொன்றான: பகிர்ந்த நிழலுரு இல்லை; மேல் சார்பு: B-இன் ஒவ்வொரு உறுப்பும் பயன்படுகிறது",
  "idea":"A-இன் ஒவ்வொரு உறுப்பிலிருந்தும் B-இல் அதன் நிழலுருவுக்கு அம்புக்குறி வரையுங்கள். இரு அம்புகள் ஒரே இடத்தில் சேரவில்லை எனில் f ஒன்றுக்கொன்றானது; B-இன் ஒவ்வொரு உறுப்புக்கும் அம்பு வந்தால் f மேல் சார்பு. இருபுறச் சார்பை மட்டுமே திருப்ப முடியும்: f⁻¹. முதலில் f, பிறகு g செய்தால் சேர்ப்புச் சார்பு g∘f கிடைக்கும்.",
  "p.n":"n(A): A-இன் உறுப்புகள்","p.m":"n(B): B-இன் உறுப்புகள்","p.r":"பயன்பட்ட நிழலுருக்கள் (வீச்சு)","p.view":"காட்டு",
  "ex.roll":"📋 மாணவர்களுக்கு வரிசை எண்கள்","ex.shirt":"👕 மாணவர்களும் சட்டை அளவுகளும்","ex.money":"🔄 நாணய மாற்றமும் திரும்ப மாற்றமும்","ex.bill":"🧾 பில்லில் முதலில் விலை, பிறகு வரி",
  "roll.A":"மாணவர்கள்","roll.B":"வரிசை எண்கள்","roll.C":"இருக்கை (g)","shirt.A":"மாணவர்கள்","shirt.B":"சட்டை அளவுகள்","shirt.C":"விலை (g)",
  "money.A":"தொகை","money.B":"மாற்றிய தொகை (×80)","money.C":"கட்டணம் 20 சேர்த்து (g)","bill.A":"பொருள்கள்","bill.B":"விலை","bill.C":"10% வரியுடன் (g)",
  "v.range":"வீச்சு: பயன்பட்ட நிழலுருக்கள்","v.one":"ஒன்றுக்கொன்றானதா?","v.onto":"மேல் சார்பா?","v.type":"f-இன் வகை","v.inv":"f⁻¹ உண்டா?","v.tot":"சார்புகள் A → B","v.inj":"ஒன்றுக்கொன்றான சார்புகள் A → B","v.yes":"ஆம்","v.no":"இல்லை",
  "k.bij":"இருபுறச் சார்பு (ஒன்றுக்கொன்று, மேல்)","k.one":"ஒன்றுக்கொன்றானது, உள்நோக்கியது (மேல் அல்ல)","k.onto":"மேல் சார்பு, பலவற்றுக்கு ஒன்று","k.many":"பலவற்றுக்கு ஒன்று, உள்நோக்கியது","k.oneone":"ஒன்றுக்கொன்றானது","k.notone":"ஒன்றுக்கொன்றானது அல்ல","k.ontos":"மேல் சார்பு","k.into":"உள்நோக்கியது (மேல் அல்ல)",
  "t1.bij":"A-இன் {n} உறுப்புகளுக்கும் தனித்தனி நிழலுருக்கள், B-இன் {m} உறுப்புகளும் பயன்படுகின்றன: f இருபுறச் சார்பு, எனவே f⁻¹ உண்டு.",
  "t1.one":"{n} நிழலுருக்களும் வேறுவேறு, எனவே f ஒன்றுக்கொன்றானது. ஆனால் B-இன் {m}-இல் {r} மட்டுமே பயன்படுகின்றன ({left} மீதம்): f மேல் சார்பு அல்ல, எனவே B முழுவதும் f⁻¹ வரையறுக்க முடியாது.",
  "t1.onto":"B-இன் {m} உறுப்புகளும் பயன்படுகின்றன, எனவே f மேல் சார்பு. ஆனால் A-இன் {n} உறுப்புகள் {r} நிழலுருக்களையே பகிர்கின்றன: f பலவற்றுக்கு ஒன்று, எனவே f⁻¹ இல்லை.",
  "t1.many":"A-இன் {n} உறுப்புகள் {r} நிழலுருக்களைப் பகிர்கின்றன, B-இன் {m}-இல் {left} ஒருபோதும் பயன்படவில்லை: f ஒன்றுக்கொன்றானதும் அல்ல, மேல் சார்பும் அல்ல.",
  "t2":"A-இன் ஒவ்வொரு உறுப்பிலிருந்தும் சரியாக ஒரு அம்பு, எனவே இந்த உறவு ஒரு சார்பு. {n} உறுப்புகள் கொண்ட கணத்திலிருந்து {m} உறுப்புகள் கொண்ட கணத்துக்கு {m}^{n} = {tot} சார்புகள்; அவற்றில் {inj} ஒன்றுக்கொன்றானவை.",
  "t3.roll":"கேளுங்கள்: இரு மாணவர்களுக்கு ஒரே வரிசை எண் ஏன் இருக்கக் கூடாது? {n} மாணவர்கள், {m} எண்களில் எத்தனை எண்கள் மீதம்?",
  "t3.shirt":"கேளுங்கள்: பல மாணவர்கள் ஒரே அளவு அணிவது ஏன் சரி? பட்டியலின் ஒவ்வொரு அளவையும் யாராவது வாங்குகிறார்களா?",
  "t3.money":"கேளுங்கள்: ஒரு தொகையை மாற்றித் திரும்ப மாற்றினால் அதே தொகை வரும். அதற்கு மாற்றம் இருபுறச் சார்பாக இருக்க ஏன் வேண்டும்?",
  "t3.bill":"கேளுங்கள்: முதலில் விலை கண்டு, பிறகு வரி சேர்க்கிறோம். இது ஏன் g∘f, f∘g அல்ல?",
  "t4.f":"ஒன்றுக்கொன்றானது: f(x₁) = f(x₂) ⇒ x₁ = x₂. மேல் சார்பு: வீச்சு = துணையகம் B.",
  "t4.inv":"f⁻¹ ஒவ்வொரு அம்பையும் திருப்புகிறது, எனவே f⁻¹(f(x)) = x. f இருபுறச் சார்பாக இருந்தால் மட்டுமே இது உண்டு.",
  "t4.gf":"(g∘f)(x) = g(f(x)): முதலில் f, பிறகு g. பலகையில் g∘f {ct}.",
  "q1":"பலகையில் A-இல் {n} உறுப்புகள், B-இல் {m}, f B-இன் {r} உறுப்புகளைப் பயன்படுத்துகிறது. f ஒன்றுக்கொன்றானதா? மேல் சார்பா? f⁻¹ உண்டா?",
  "s1a":"A-இல் {n} உறுப்புகள், {r} வேறுவேறு நிழலுருக்கள் ⇒ {v}","s1b":"B-இன் {m}-இல் {r} பயன்படுகின்றன ⇒ {v}","s1c":"ஒன்றுக்கொன்று, மேல் ⇒ f⁻¹ உண்டு","s1d":"இருபுறச் சார்பு அல்ல ⇒ f⁻¹ இல்லை",
  "a.inv":"f⁻¹ உண்டு","a.noinv":"f⁻¹ இல்லை",
  "q2":"A-இல் {a} உறுப்புகள், B-இல் {b} உள்ளன. A-இலிருந்து B-க்கு எத்தனை சார்புகள்? அவற்றில் எத்தனை ஒன்றுக்கொன்றானவை?",
  "a2":"{t} சார்புகள், {i} ஒன்றுக்கொன்றானவை",
  "q3":"f(x) = {f}, g(x) = {g}. (g∘f)({k}), (f∘g)({k}) காண்க.",
  "q4":"ஒரு மாற்றம் f(x) = {f}, ℝ-இலிருந்து ℝ-க்கு இருபுறச் சார்பு. f⁻¹(x), f⁻¹({v}) காண்க.",
  "c.range":"பயன்பட்ட நிழலுருக்கள்","c.noinv":"இருபுறச் சார்பு அல்ல","c.unused":"பயன்படவில்லை","c.shared":"பகிர்ந்த நிழலுரு"
 },
 kn:{
   "sw.g1a":"ಗಡಿಯಾರ ಅಂಕಗಣಿತ: {n} ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ನಾವು ಕೂಡಿಸಿ, {n} ದಾಟಿದಾಗ ಮತ್ತೆ ಮೊದಲಿಗೆ ಬರುತ್ತೇವೆ. ಈ ನಿಯಮದೊಂದಿಗೆ ಈ ಸಂಖ್ಯೆಗಳು ಒಂದು <b>ಸಮೂಹ</b> ರಚಿಸುತ್ತವೆ.","sw.g1m1":"ಗಡಿಯಾರ ಅಂಕಗಣಿತ: {n} ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ನಾವು ಗುಣಿಸಿ, {n} ದಾಟಿದಾಗ ಮತ್ತೆ ಮೊದಲಿಗೆ ಬರುತ್ತೇವೆ. ಹಿಂತಿರುಗಿಸಬಹುದಾದ {N} ಸಂಖ್ಯೆಗಳನ್ನು ಮಾತ್ರ ಇಡುತ್ತೇವೆ: {set}. ಈ ನಿಯಮದೊಂದಿಗೆ ಈ ಸಂಖ್ಯೆಗಳು ಒಂದು <b>ಸಮೂಹ</b> ರಚಿಸುತ್ತವೆ.","sw.g1mN":"ಗಡಿಯಾರ ಅಂಕಗಣಿತ: {n} ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ನಾವು ಗುಣಿಸಿ, {n} ದಾಟಿದಾಗ ಮತ್ತೆ ಮೊದಲಿಗೆ ಬರುತ್ತೇವೆ. ಹಿಂತಿರುಗಿಸಬಹುದಾದ {N} ಸಂಖ್ಯೆಗಳನ್ನು ಮಾತ್ರ ಇಡುತ್ತೇವೆ: {set}. ಈ ನಿಯಮದೊಂದಿಗೆ ಈ ಸಂಖ್ಯೆಗಳು ಒಂದು <b>ಸಮೂಹ</b> ರಚಿಸುತ್ತವೆ.","sw.g2":"ಸಮೂಹಕ್ಕೆ \"ಏನೂ ಮಾಡದ\" ಸಂಖ್ಯೆ (ಇಲ್ಲಿ {e}) ಮತ್ತು ಪ್ರತಿ ಸಂಖ್ಯೆಗೆ ಒಂದು \"ಹಿಂತಿರುಗಿಸುವ\" ಸಂಖ್ಯೆ ಬೇಕು: {g} ಯ ಹಿಂತಿರುಗಿಸುವ ಸಂಖ್ಯೆ {gi}.","sw.g31":"{g} ಯಿಂದ ಆರಂಭಿಸಿ ನಿಯಮವನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಬಳಸಿದರೆ {S} ತಲುಪುತ್ತೇವೆ: {o} ಸಂಖ್ಯೆಗಳು. {o}, {N} ಅನ್ನು ನಿಖರವಾಗಿ ಭಾಗಿಸುತ್ತದೆ (ಲಾಗ್ರಾಂಜ್ ನಿಯಮ).","sw.g3N":"{g} ಯಿಂದ ಆರಂಭಿಸಿ ನಿಯಮವನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಬಳಸಿದರೆ {S} ತಲುಪುತ್ತೇವೆ: {o} ಸಂಖ್ಯೆಗಳು. {o}, {N} ಅನ್ನು ನಿಖರವಾಗಿ ಭಾಗಿಸುತ್ತದೆ (ಲಾಗ್ರಾಂಜ್ ನಿಯಮ).","sw.cyc":"ಒಂದೇ ಸಂಖ್ಯೆ ಎಲ್ಲವನ್ನೂ ತಲುಪಬಲ್ಲದು, ಆದ್ದರಿಂದ ಸಮೂಹ ಆವರ್ತಕ.","sw.gtry":"ಮಾಡಿ ನೋಡು: m (ಆರಂಭದ ಸಂಖ್ಯೆ) ಬದಲಿಸು, ಕೋಷ್ಟಕದ ಯಾವ ಚೌಕಗಳು ಬೆಳಗುತ್ತವೆ ಎಂದು ನೋಡು.","sw.inv1":"ನಿಯಮ f(x) = x × x ÷ 4, {gx} ಅನ್ನು {gy} ಆಗಿ ಬದಲಿಸುತ್ತದೆ. <b>ವಿಲೋಮ</b> f⁻¹ ಅದನ್ನು ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಸುತ್ತದೆ: {gy} ಮತ್ತೆ {gx} ಆಗುತ್ತದೆ.","sw.inv2":"ಗ್ರಾಫ್‌ನಲ್ಲಿ ವಿಲೋಮ y = x ಗೆರೆಯಲ್ಲಿನ <b>ಕನ್ನಡಿ ಬಿಂಬ</b>: ಬಿಂದು ({gx}, {gy}) ತಿರುಗಿ ({gy}, {gx}) ಆಗುತ್ತದೆ.","sw.invtry":"ಮಾಡಿ ನೋಡು: x ಸರಿಸು, ಎರಡು ಚುಕ್ಕೆಗಳು ಚುಕ್ಕೆಗೆರೆಯ ಆಚೀಚೆ ಕನ್ನಡಿ ಬಿಂಬಗಳಾಗಿಯೇ ಉಳಿಯುವುದನ್ನು ನೋಡು.","sw.rel1":"1 ರಿಂದ {n} ವರೆಗಿನ ಸಂಖ್ಯೆಗಳ ಮೇಲೆ ಒಂದು <b>ಸಂಬಂಧ</b> ಒಂದು ನಿಯಮದಿಂದ ಕೆಲವು ಜೋಡಿಗಳನ್ನು (a, b) ಆರಿಸುತ್ತದೆ: \"{rule}\". ಅದು {nn} ಜೋಡಿಗಳಲ್ಲಿ {pairs} ಆರಿಸುತ್ತದೆ.","sw.rel2":"ಮೂರು ಪರೀಕ್ಷೆಗಳು: <b>ಸ್ವವಾಚಕ</b> (ಪ್ರತಿ ಸಂಖ್ಯೆ ತನ್ನೊಂದಿಗೇ ಸಂಬಂಧಿಸಿದೆ), <b>ಸಮಮಿತ</b> (a~b ಆದರೆ b~a), <b>ಸಂಕ್ರಮಣ</b> (a~b ಮತ್ತು b~c ಆದರೆ a~c).","sw.yes":"ಹೌದು","sw.no":"ಇಲ್ಲ","sw.rel3":"ಇಲ್ಲಿ: ಸ್ವವಾಚಕ {a}, ಸಮಮಿತ {b}, ಸಂಕ್ರಮಣ {c}.","sw.eqv":"ಮೂರೂ ಪಾಸಾದವು: ಇದು <b>ಸಮಾನತಾ ಸಂಬಂಧ</b>, ಇದು ವಸ್ತುಗಳನ್ನು ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ.","sw.neqv":"ಎಲ್ಲವೂ ಪಾಸಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಸಮಾನತಾ ಸಂಬಂಧ ಅಲ್ಲ.","sw.reltry":"ಮಾಡಿ ನೋಡು: ನಿಯಮ ಬದಲಿಸು, ಯಾವ ಪರೀಕ್ಷೆಗಳು ಪಾಸಾಗುತ್ತವೆ ಎಂದು ನೋಡು.","sw.roll1":"{n} ವಿದ್ಯಾರ್ಥಿಗೆ {m} ಸಂಖ್ಯೆಗಳಿಂದ ಒಂದು ಹಾಜರಿ ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ.","sw.rollN":"{n} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ {m} ಸಂಖ್ಯೆಗಳಿಂದ ಹಾಜರಿ ಸಂಖ್ಯೆಗಳು ಸಿಗುತ್ತವೆ.","sw.shirt11":"{n} ವಿದ್ಯಾರ್ಥಿ {m} ಅಳತೆಗಳಿಂದ ಅಂಗಿಯ ಅಳತೆ ಆರಿಸುತ್ತಾನೆ.","sw.money11":"{n} ಮೊತ್ತಗಳನ್ನು ಇನ್ನೊಂದು ಕರೆನ್ಸಿಯ ಮೊತ್ತಗಳಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಫಲಿತಾಂಶಗಳು).","sw.bill11":"{n} ಬೆಲೆಗಳಿಗೆ ತೆರಿಗೆ ಸೇರಿಸಿ ಬಿಲ್ಲಿನ ಒಟ್ಟು ತಯಾರಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಒಟ್ಟುಗಳು).","sw.shirt1N":"{n} ವಿದ್ಯಾರ್ಥಿ {m} ಅಳತೆಗಳಿಂದ ಅಂಗಿಯ ಅಳತೆ ಆರಿಸುತ್ತಾನೆ.","sw.money1N":"{n} ಮೊತ್ತಗಳನ್ನು ಇನ್ನೊಂದು ಕರೆನ್ಸಿಯ ಮೊತ್ತಗಳಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಫಲಿತಾಂಶಗಳು).","sw.bill1N":"{n} ಬೆಲೆಗಳಿಗೆ ತೆರಿಗೆ ಸೇರಿಸಿ ಬಿಲ್ಲಿನ ಒಟ್ಟು ತಯಾರಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಒಟ್ಟುಗಳು).","sw.shirtN1":"{n} ವಿದ್ಯಾರ್ಥಿಗಳು {m} ಅಳತೆಗಳಿಂದ ಅಂಗಿಯ ಅಳತೆ ಆರಿಸುತ್ತಾರೆ.","sw.moneyN1":"{n} ಮೊತ್ತಗಳನ್ನು ಇನ್ನೊಂದು ಕರೆನ್ಸಿಯ ಮೊತ್ತಗಳಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಫಲಿತಾಂಶಗಳು).","sw.billN1":"{n} ಬೆಲೆಗಳಿಗೆ ತೆರಿಗೆ ಸೇರಿಸಿ ಬಿಲ್ಲಿನ ಒಟ್ಟು ತಯಾರಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಒಟ್ಟುಗಳು).","sw.shirtNN":"{n} ವಿದ್ಯಾರ್ಥಿಗಳು {m} ಅಳತೆಗಳಿಂದ ಅಂಗಿಯ ಅಳತೆ ಆರಿಸುತ್ತಾರೆ.","sw.moneyNN":"{n} ಮೊತ್ತಗಳನ್ನು ಇನ್ನೊಂದು ಕರೆನ್ಸಿಯ ಮೊತ್ತಗಳಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಫಲಿತಾಂಶಗಳು).","sw.billNN":"{n} ಬೆಲೆಗಳಿಗೆ ತೆರಿಗೆ ಸೇರಿಸಿ ಬಿಲ್ಲಿನ ಒಟ್ಟು ತಯಾರಾಗುತ್ತದೆ ({m} ಸಾಧ್ಯ ಒಟ್ಟುಗಳು).","sw.rule":"ಒಂದು ನಿಯಮ {n} ವಸ್ತುಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದನ್ನು {m} ವಸ್ತುಗಳಲ್ಲಿ ಒಂದಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ.","sw.fdef":"<b>ಫಲನ</b> ಗಣ A ಯ ಪ್ರತಿ ಅಂಶವನ್ನು ಗಣ B ಯ ನಿಖರವಾಗಿ ಒಂದು ಅಂಶಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ. <b>ಏಕೈಕ</b>: ಯಾವ ಎರಡೂ ಒಂದೇ ಉತ್ತರ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ. <b>ಮೇಲ್ಫಲನ</b>: B ಯ ಪ್ರತಿ ಅಂಶ ಬಳಕೆಯಾಗುತ್ತದೆ.","sw.all1":"B ಯ ಎಲ್ಲ {m} ಅಂಶಗಳೂ ಬಳಕೆಯಾಗುತ್ತವೆ.","sw.allN":"B ಯ ಎಲ್ಲ {m} ಅಂಶಗಳೂ ಬಳಕೆಯಾಗುತ್ತವೆ.","sw.only1":"B ಯ {m} ಅಂಶಗಳಲ್ಲಿ {r} ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತದೆ.","sw.onlyN":"B ಯ {m} ಅಂಶಗಳಲ್ಲಿ {r} ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತವೆ.","sw.oneOnly":"ಒಂದೇ ಅಂಶ ಇದೆ, ಆದ್ದರಿಂದ ಏನೂ ಹಂಚಿಕೆಯಾಗಿಲ್ಲ: ಏಕೈಕ.","sw.oneAll":"ಎಲ್ಲ ಉತ್ತರಗಳೂ ಬೇರೆ ಬೇರೆ, ಆದ್ದರಿಂದ ಇದು ಏಕೈಕ.","sw.notOne1":"{n} ಅಂಶಗಳು {r} ಉತ್ತರವನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ಏಕೈಕ ಅಲ್ಲ.","sw.notOneN":"{n} ಅಂಶಗಳು {r} ಉತ್ತರಗಳನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ಏಕೈಕ ಅಲ್ಲ.","sw.onto":"ಆದ್ದರಿಂದ ಇದು ಮೇಲ್ಫಲನ.","sw.notOnto1":"{u} ಅಂಶ ಬಳಕೆಯಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಮೇಲ್ಫಲನ ಅಲ್ಲ.","sw.notOntoN":"{u} ಅಂಶಗಳು ಬಳಕೆಯಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಮೇಲ್ಫಲನ ಅಲ್ಲ.","sw.bij":"ಎರಡೂ: ಪರಿಪೂರ್ಣ ಜೋಡಣೆ (<b>ದ್ವಿಮುಖ ಫಲನ</b>), ಆದ್ದರಿಂದ ಅದನ್ನು ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಸಬಹುದು (ವಿಲೋಮ ಇದೆ).","sw.nbij":"ಎರಡೂ ಅಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಸಲಾಗದು (ವಿಲೋಮ ಇಲ್ಲ).","sw.comp":"ಒಂದು ನಿಯಮದ ನಂತರ ಇನ್ನೊಂದನ್ನು ಮಾಡುವುದು (g∘f ಎಂದು ಬರೆಯುತ್ತೇವೆ, \"f ನಂತರ g\") ಹೊಸ ಫಲನ ಕೊಡುತ್ತದೆ. ಇಲ್ಲಿ g∘f: {kind}.","sw.try":"ಮಾಡಿ ನೋಡು: n(A) ಅನ್ನು n(B) ಗೆ ಸಮ ಮಾಡು, r ಅನ್ನು ಎರಡಕ್ಕೂ ಸಮ ಮಾಡು, ಬಾಣಗಳು ಸರಿಯಾಗಿ ಜೋಡಿಯಾಗುವುದನ್ನು ನೋಡು.",
  "clock.A":"ಗಂಟೆಗಳು","clock.B":"ನಂತರದ ಗಂಟೆಗಳು","clock.C":"ಗಂಟೆ (g)",
  "sg3":"ಕ್ರಮಾಂಕ = {n} ÷ ಮ.ಸಾ.ಅ.({n}, {g}) = {n} ÷ {h} = {o}",
  "ex.clock":"🕒 ಗುಂಪುಗಳು: ಗಡಿಯಾರ ಅಂಕಗಣಿತ, ಕೇಲಿ ಕೋಷ್ಟಕ","gv.G":"ಗುಂಪು","gv.e":"ತಾದಾತ್ಮ್ಯ e","gv.inv":"ವಿಲೋಮ","gv.og":"ಕ್ರಮಾಂಕ","gv.cyc":"ಚಕ್ರೀಯವೇ? (ಜನಕಗಳು)","gc.pair":"ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ e ಒಮ್ಮೆ: ಪ್ರತಿ ಅಂಶಕ್ಕೂ ವಿಲೋಮವಿದೆ","gc.closed":"ಸಂವೃತ: ಪ್ರತಿ ಕೋಶವೂ G ಯಲ್ಲಿ","gc.assoc":"ಸಹವರ್ತಿ, ಸಾಮಾನ್ಯ + , × ನಂತೆ","gc.lag":"ಲಗ್ರಾಂಜ್: {o} ಇಂದ {n} ಭಾಗವಾಗುತ್ತದೆ","gc.cyc":"ಚಕ್ರೀಯ, ಜನಕ {g}","gc.ncyc":"ಚಕ್ರೀಯವಲ್ಲ: ಕ್ರಮಾಂಕ {n} ರ ಅಂಶವಿಲ್ಲ","tg.1":"* ಸಂವೃತ, ಸಹವರ್ತಿಯಾಗಿದ್ದು, ತಾದಾತ್ಮ್ಯ e ಇದ್ದು, ಪ್ರತಿ ಅಂಶಕ್ಕೂ ವಿಲೋಮವಿದ್ದರೆ (G, *) ಒಂದು ಗುಂಪು. ಇಲ್ಲಿ G = {G}, ಸಂಕ್ರಿಯೆ {op}: ಕೇಲಿ ಕೋಷ್ಟಕದ ಪ್ರತಿ ಕೋಶವೂ G ಯಲ್ಲಿದೆ, e = {e}.","tg.2":"ವಿಲೋಮಗಳು: ಕೇಲಿ ಕೋಷ್ಟಕದ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ e ನಿಖರವಾಗಿ ಒಮ್ಮೆ ಇದೆ. {g} ರ ವಿಲೋಮ {gi}, ಏಕೆಂದರೆ {g}, {gi} ಸೇರಿದರೆ {e}.","tg.3":"{g} ರ ಘಾತಗಳು ಚಕ್ರೀಯ ಉಪಗುಂಪು ⟨{g}⟩ = {S} ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ {g} ರ ಕ್ರಮಾಂಕ {o}. ಲಗ್ರಾಂಜ್ ಪ್ರಮೇಯ: ಉಪಗುಂಪಿನ ಕ್ರಮಾಂಕ ಗುಂಪಿನ ಕ್ರಮಾಂಕವನ್ನು ಭಾಗಿಸುತ್ತದೆ; {o} ಇಂದ {n} ಭಾಗವಾಗುತ್ತದೆ.","tg.4c":"ಈ ಗುಂಪು ಚಕ್ರೀಯ: ಒಂದೇ ಅಂಶ ಎಲ್ಲ {n} ಅಂಶಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ (ಜನಕಗಳು: {gens}).","tg.4n":"ಈ ಗುಂಪು ಚಕ್ರೀಯವಲ್ಲ: ಪ್ರತಿ ಅಂಶದ ಕ್ರಮಾಂಕ {n} ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಯಾವ ಒಂದು ಅಂಶವೂ ಅದನ್ನು ಉಂಟುಮಾಡುವುದಿಲ್ಲ.","qg1":"ಫಲಕದಲ್ಲಿ: {op} ಅಡಿಯಲ್ಲಿ {G} ಯ ಕೇಲಿ ಕೋಷ್ಟಕ ರಚಿಸಿ. ತಾದಾತ್ಮ್ಯ, {g} ರ ವಿಲೋಮ ಮತ್ತು {g} ರ ಕ್ರಮಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.","sg1":"{g} ರ ಸಾಲು: {row}","qg2":"ಒಂದು ಗುಂಪಿನ ಕ್ರಮಾಂಕ {n}. ಅದರ ಉಪಗುಂಪುಗಳಿಗೆ ಯಾವ ಕ್ರಮಾಂಕಗಳು ಸಾಧ್ಯ? ಕ್ರಮಾಂಕ {k} ರ ಅಂಶ ಇರಬಹುದೇ?","sg2":"ಲಗ್ರಾಂಜ್: ಉಪಗುಂಪಿನ ಕ್ರಮಾಂಕ {n} ಅನ್ನು ಭಾಗಿಸುತ್ತದೆ: {d}","sg2y":"{k} ಇಂದ {n} ಭಾಗವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ರಮಾಂಕ {k} ಸಾಧ್ಯ","sg2n":"{k} ಇಂದ {n} ಭಾಗವಾಗುವುದಿಲ್ಲ","ag2y":"ಕ್ರಮಾಂಕಗಳು {d}; ಕ್ರಮಾಂಕ {k} ಸಾಧ್ಯ","ag2n":"ಕ್ರಮಾಂಕಗಳು {d}; ಕ್ರಮಾಂಕ {k} ರ ಅಂಶವಿಲ್ಲ","qg3":"({Z}, {op}) ನಲ್ಲಿ ಅಂಶ {g} ರ ಕ್ರಮಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "p.x":"x (ನಕ್ಷೆ ದೃಶ್ಯ)",
  "v.mir":"ಕನ್ನಡಿ ಬಿಂದುಗಳು",
  "c.tab":"f(x) = x²/4 ಕೋಷ್ಟಕ",
  "c.readup":"ಕೆಳಗಿನ ಸಾಲಿನಲ್ಲಿ f(x) ಹುಡುಕಿ, ಮೇಲಿನ x ಓದಿ",
  "c.between":"x ಕೋಷ್ಟಕದ ಕಾಲಂಗಳ ನಡುವೆ ಇದೆ: ನಕ್ಷೆಯನ್ನು ಓದಿ",
  "c.mirror":"f⁻¹ = y = x ರೇಖೆಯಲ್ಲಿ f ನ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ",
  "gr.t1":"ಫಲಕದಲ್ಲಿ f(x) = x²/4, x ≥ 0. ಬಿಂದು ({x}, {y}) f ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ({y}, {x}) f⁻¹ ಮೇಲಿದೆ: f⁻¹({y}) = {x}.",
  "gr.t2":"f⁻¹ ನ ನಕ್ಷೆ y = x ರೇಖೆಯಲ್ಲಿ f ನ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ: ಪ್ರತಿ x ಮತ್ತು y ಅನ್ನು ಅದಲುಬದಲು ಮಾಡಿ. f ನ ನಕ್ಷೆಯಿಂದ f⁻¹(v) ಓದಲು y-ಅಕ್ಷದ ಮೇಲಿನ v ಯಿಂದ ವಕ್ರರೇಖೆಯವರೆಗೆ ಹೋಗಿ, ನಂತರ x-ಅಕ್ಷಕ್ಕೆ ಇಳಿಯಿರಿ.",
  "gr.t3":"ಕೋಷ್ಟಕದಿಂದ: f(x) ಸಾಲಿನಲ್ಲಿ ಬೆಲೆಯನ್ನು ಹುಡುಕಿ ಅದರ ಮೇಲಿನ x ಓದಿ. f ಏಕೈಕ ಆಗಿದ್ದರೆ ಮಾತ್ರ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ (ಯಾವ f(x) ಬೆಲೆಯೂ ಎರಡು ಬಾರಿ ಬರುವುದಿಲ್ಲ); x ≥ 0 ಇಟ್ಟಿರುವುದರಿಂದ x²/4 ಏಕೈಕ.",
  "gr.q1":"ಫಲಕದಲ್ಲಿ f(x) = x²/4, x ≥ 0, ಮತ್ತು f({x}) = {y}. f⁻¹({y}) ಮತ್ತು f⁻¹ ನ ನಕ್ಷೆಯ ಮೇಲಿನ ಒಂದು ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gr.s1":"({x}, {y}) f ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಕನ್ನಡಿ ಬಿಂದು ({y}, {x}) f⁻¹ ಮೇಲಿದೆ",
  "g1":"ನಕ್ಷೆಯ ಮೇಲೆ ವಿಲೋಮ: f⁻¹ ನ ನಕ್ಷೆ, y = x ರೇಖೆಯಲ್ಲಿ f ನ ನಕ್ಷೆಯ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ, ಏಕೆಂದರೆ f ನ ಪ್ರತಿ ಬಿಂದು (a, b), (b, a) ಆಗುತ್ತದೆ. f ನ ನಕ್ಷೆ ಅಥವಾ ಕೋಷ್ಟಕದಿಂದ f⁻¹(5) ಓದಲು f ಮೌಲ್ಯ 5 ಕೊಡುವ ಒಳಹರಿವನ್ನು ಹುಡುಕಿ. ಸಂಯೋಜನೆಯಿಂದ ವಿಲೋಮ ಪರೀಕ್ಷಿಸಿ: f(f⁻¹(x)) = x ಮತ್ತು f⁻¹(f(x)) = x.","qi":"f(x) = {f} ಮತ್ತು g(x) = {g} ಪರಸ್ಪರ ವಿಲೋಮಗಳು ಎಂದು ಸಂಯೋಜನೆಯಿಂದ ತೋರಿಸಿ.","ai":"ಎರಡೂ ಸಂಯೋಜನೆಗಳು x ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ g = f⁻¹","qt":"f ನ ಕೋಷ್ಟಕ: x = {x} → f(x) = {y}. f⁻¹({v}) ಕಂಡುಹಿಡಿಯಿರಿ.","st1":"f⁻¹({v}) ಎಂದರೆ ಫಲಿತ {v} ಕೊಡುವ ಒಳಹರಿವು: f(x) ಸಾಲಿನಲ್ಲಿ ನೋಡಿ",
  "p.rel":"A ಮೇಲೆ ಸಂಬಂಧ R",
  "v.pairs":"R ನಲ್ಲಿ ಜೋಡಿಗಳು",
  "v.rels":"A ಮೇಲೆ ಸಂಬಂಧಗಳು",
  "k.refl":"ಸ್ವವಾಚಕ",
  "k.sym":"ಸಮಮಿತ",
  "k.tran":"ಸಂಕ್ರಮಣ",
  "k.eqv":"ಸಮಾನತಾ ಸಂಬಂಧ",
  "rd.eq":"a ಮತ್ತು b ಒಂದೇ ಗುಂಪಿನಲ್ಲಿವೆ (r ಗುಂಪುಗಳು)",
  "rd.le":"ಪಟ್ಟಿಯಲ್ಲಿ a, b ಗಿಂತ ಮೊದಲು ಅಥವಾ b ಯೇ",
  "rd.lt":"ಪಟ್ಟಿಯಲ್ಲಿ a, b ಗಿಂತ ಮೊದಲು",
  "rd.ne":"a ಮತ್ತು b ಬೇರೆ ಬೇರೆ",
  "t1r":"{n} ಧಾತುಗಳ ಗಣದ ಮೇಲೆ R = ⦃(a, b) : {rel}⦄ ನಲ್ಲಿ {nn} ಕ್ರಮಯುಗ್ಮಗಳಲ್ಲಿ {p} ಇವೆ. ಸ್ವವಾಚಕ: {R}; ಸಮಮಿತ: {S}; ಸಂಕ್ರಮಣ: {T}.",
  "t2r":"R ಸ್ವವಾಚಕ, ಸಮಮಿತ ಮತ್ತು ಸಂಕ್ರಮಣ, ಆದ್ದರಿಂದ ಇದು ಸಮಾನತಾ ಸಂಬಂಧ. ಇದು A ಅನ್ನು ಪರಸ್ಪರ ಸೇರದ, ಏನನ್ನೂ ಬಿಡದ {g} ಸಮಾನತಾ ವರ್ಗಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ.",
  "t2rn":"R ಸಮಾನತಾ ಸಂಬಂಧವಲ್ಲ: ಈ ಪರೀಕ್ಷೆಯಲ್ಲಿ ವಿಫಲ: {fail}.",
  "t3r.eq":"ಕೇಳಿ: ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿ ತನ್ನದೇ ಗುಂಪಿನಲ್ಲಿದ್ದಾನೆಯೇ? a, b ಒಂದೇ ಗುಂಪಾದರೆ b, a ಸಹ? a, b ಮತ್ತು b, c ಒಂದೇ ಗುಂಪಾದರೆ a, c ಸಹ? ಇದರಿಂದ {g} ಬೇರೆ ಗುಂಪುಗಳು ಏಕೆ ಬರುತ್ತವೆ?",
  "t3r.le":"ಕೇಳಿ: a ≤ a ಯಾವಾಗಲೂ ಸತ್ಯ, a ≤ b ಮತ್ತು b ≤ c ಇಂದ a ≤ c. ಆದರೆ 2 ≤ 5 ಇಂದ 5 ≤ 2 ಬರುವುದಿಲ್ಲ: ≤ ಏಕೆ ಸಮಮಿತವಲ್ಲ?",
  "t3r.lt":"ಕೇಳಿ: a < a ಏಕೆ ಅಸತ್ಯ? ಆಗ < ಸ್ವವಾಚಕವಲ್ಲ. ಇದು ಸಂಕ್ರಮಣ, ಆದರೆ ಸಮಮಿತವೇ?",
  "t3r.ne":"ಕೇಳಿ: a ≠ b ಇಂದ b ≠ a ಬರುತ್ತದೆ (ಸಮಮಿತ). ಆದರೆ 1 ≠ 2, 2 ≠ 1 ಇಂದ 1 ≠ 1 ಬೇಕಾಗುತ್ತದೆ: ≠ ಏಕೆ ಸಂಕ್ರಮಣವಲ್ಲ?",
  "t4r":"ಜೀವನದಲ್ಲಿ ಸಮಾನತಾ ಸಂಬಂಧಗಳು: ಒಂದೇ ಹುಟ್ಟಿದ ತಿಂಗಳು, k ಇಂದ ಭಾಗಿಸಿದಾಗ ಒಂದೇ ಶೇಷ (a − b, k ಇಂದ ಭಾಜ್ಯ), ಸಮಾಂತರ ರೇಖೆಗಳು, ಸಮರೂಪ ತ್ರಿಭುಜಗಳು. ಪ್ರತಿಯೊಂದೂ ಗಣವನ್ನು ಬೇರೆ ವರ್ಗಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ.",
  "t5":"ಗಣ A ಮೇಲಿನ ದ್ವಿಮಾನ ಕ್ರಿಯೆ * ಎರಡು ಧಾತುಗಳನ್ನು ತೆಗೆದುಕೊಂಡು A ಯ ಒಂದು ಧಾತುವನ್ನು ನೀಡುತ್ತದೆ: ℕ ಮೇಲೆ + ಮತ್ತು × ದ್ವಿಮಾನ ಕ್ರಿಯೆಗಳು, ಆದರೆ − ಅಲ್ಲ (3 − 5 ∉ ℕ). a * b = b * a ಆದರೆ ಪರಿವರ್ತನೀಯ, (a * b) * c = a * (b * c) ಆದರೆ ಸಹವರ್ತನೀಯ; + ಗೆ ಅನನ್ಯತಾ ಧಾತು 0, × ಗೆ 1.",
  "c.cls":"ಸಮಾನತಾ ವರ್ಗಗಳು",
  "c.pairs":"R ನಲ್ಲಿ ಜೋಡಿಗಳು",
  "q1r":"ಫಲಕದಲ್ಲಿ: A ಯಲ್ಲಿ {n} ಧಾತುಗಳು, a R b ಎಂದರೆ {rel}. R ಸ್ವವಾಚಕವೇ? ಸಮಮಿತವೇ? ಸಂಕ್ರಮಣವೇ? ಇದು ಸಮಾನತಾ ಸಂಬಂಧವೇ?",
  "s1r":"ಎಲ್ಲಾ {n} ಧಾತುಗಳಿಗೆ (a, a) ∈ R? ⇒ ಸ್ವವಾಚಕ: {v}",
  "s2r":"(a, b) ∈ R ⇒ (b, a) ∈ R? ⇒ ಸಮಮಿತ: {v}",
  "s3r":"(a, b), (b, c) ∈ R ⇒ (a, c) ∈ R? ⇒ ಸಂಕ್ರಮಣ: {v}",
  "a.eqv":"{g} ವರ್ಗಗಳ ಸಮಾನತಾ ಸಂಬಂಧ",
  "a.neqv":"ಸಮಾನತಾ ಸಂಬಂಧವಲ್ಲ",
  "q5":"ℤ ಮೇಲೆ ದ್ವಿಮಾನ ಕ್ರಿಯೆ a * b = {e}. {x} * {y} ಕಂಡುಹಿಡಿಯಿರಿ. * ಪರಿವರ್ತನೀಯವೇ? ಸಹವರ್ತನೀಯವೇ?",
  "a5":"{x} * {y} = {v}; ಪರಿವರ್ತನೀಯ: {c}; ಸಹವರ್ತನೀಯ: {s}",
  "q6":"A = ⦃1, 2, …, {N}⦄ ಮೇಲೆ R = ⦃(a, b) : a − b, {k} ಇಂದ ಭಾಜ್ಯ⦄. R ಸಮಾನತಾ ಸಂಬಂಧ ಎಂದು ತೋರಿಸಿ 1 ರ ವರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"a − a = 0, b − a = −(a − b), (a − b) + (b − c) = a − c: ಮೊದಲವು {k} ಇಂದ ಭಾಜ್ಯವಾದರೆ ಫಲಿತಾಂಶವೂ",
  "a6":"{k} ವರ್ಗಗಳ ಸಮಾನತಾ ಸಂಬಂಧ; [1] = ⦃{c}⦄",
  "q7":"ಗಣ A ಯಲ್ಲಿ {n} ಧಾತುಗಳಿವೆ. A ಮೇಲೆ ಎಷ್ಟು ಸಂಬಂಧಗಳಿವೆ? ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಸ್ವವಾಚಕ?",
  "a7":"{t} ಸಂಬಂಧಗಳು, {r} ಸ್ವವಾಚಕ",
  "name":"ಸಂಬಂಧಗಳು ಮತ್ತು ಫಲನಗಳು: ಏಕೈಕ, ಮೇಲ್ಫಲನ, ಸಂಯೋಜನೆ, ವಿಲೋಮ","fsub":"ಫಲನವು A ಯ ಪ್ರತಿ ಧಾತುವಿಗೆ B ಯಲ್ಲಿ ನಿಖರವಾಗಿ ಒಂದು ಪ್ರತಿಬಿಂಬ ಕೊಡುತ್ತದೆ; ಏಕೈಕ: ಹಂಚಿಕೊಂಡ ಪ್ರತಿಬಿಂಬವಿಲ್ಲ; ಮೇಲ್ಫಲನ: B ಯ ಪ್ರತಿ ಧಾತು ಬಳಕೆಯಾಗಿದೆ",
  "idea":"A ಯ ಪ್ರತಿ ಧಾತುವಿನಿಂದ B ಯಲ್ಲಿನ ಅದರ ಪ್ರತಿಬಿಂಬಕ್ಕೆ ಬಾಣ ಎಳೆಯಿರಿ. ಯಾವ ಎರಡು ಬಾಣಗಳೂ ಒಂದೆಡೆ ಸೇರದಿದ್ದರೆ f ಏಕೈಕ; B ಯ ಪ್ರತಿ ಧಾತುವಿಗೆ ಬಾಣ ತಲುಪಿದರೆ f ಮೇಲ್ಫಲನ. ದ್ವಿಮುಖ ಫಲನವನ್ನು ಮಾತ್ರ ತಿರುಗಿಸಬಹುದು: f⁻¹. ಮೊದಲು f, ನಂತರ g ಮಾಡಿದರೆ ಸಂಯೋಜಿತ ಫಲನ g∘f ಸಿಗುತ್ತದೆ.",
  "p.n":"n(A): A ಯ ಧಾತುಗಳು","p.m":"n(B): B ಯ ಧಾತುಗಳು","p.r":"ಬಳಸಿದ ಪ್ರತಿಬಿಂಬಗಳು (ವ್ಯಾಪ್ತಿ)","p.view":"ತೋರಿಸು",
  "ex.roll":"📋 ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹಾಜರಿ ಸಂಖ್ಯೆಗಳು","ex.shirt":"👕 ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಅಂಗಿ ಅಳತೆಗಳು","ex.money":"🔄 ಹಣ ವಿನಿಮಯ ಮತ್ತು ಹಿಂದಕ್ಕೆ","ex.bill":"🧾 ಬಿಲ್‌ನಲ್ಲಿ ಮೊದಲು ಬೆಲೆ, ನಂತರ ತೆರಿಗೆ",
  "roll.A":"ವಿದ್ಯಾರ್ಥಿಗಳು","roll.B":"ಹಾಜರಿ ಸಂಖ್ಯೆಗಳು","roll.C":"ಬೆಂಚು (g)","shirt.A":"ವಿದ್ಯಾರ್ಥಿಗಳು","shirt.B":"ಅಂಗಿ ಅಳತೆಗಳು","shirt.C":"ಬೆಲೆ (g)",
  "money.A":"ಮೊತ್ತ","money.B":"ವಿನಿಮಯ ಮೊತ್ತ (×80)","money.C":"ಶುಲ್ಕ 20 ಸೇರಿಸಿ (g)","bill.A":"ವಸ್ತುಗಳು","bill.B":"ಬೆಲೆ","bill.C":"10% ತೆರಿಗೆ ಸಹಿತ (g)",
  "v.range":"ವ್ಯಾಪ್ತಿ: ಬಳಸಿದ ಪ್ರತಿಬಿಂಬಗಳು","v.one":"ಏಕೈಕವೇ?","v.onto":"ಮೇಲ್ಫಲನವೇ?","v.type":"f ನ ಬಗೆ","v.inv":"f⁻¹ ಇದೆಯೇ?","v.tot":"ಫಲನಗಳು A → B","v.inj":"ಏಕೈಕ ಫಲನಗಳು A → B","v.yes":"ಹೌದು","v.no":"ಇಲ್ಲ",
  "k.bij":"ದ್ವಿಮುಖ ಫಲನ (ಏಕೈಕ ಮತ್ತು ಮೇಲ್ಫಲನ)","k.one":"ಏಕೈಕ, ಒಳಫಲನ (ಮೇಲ್ಫಲನವಲ್ಲ)","k.onto":"ಮೇಲ್ಫಲನ, ಅನೇಕೈಕ","k.many":"ಅನೇಕೈಕ, ಒಳಫಲನ","k.oneone":"ಏಕೈಕ","k.notone":"ಏಕೈಕವಲ್ಲ (ಅನೇಕೈಕ)","k.ontos":"ಮೇಲ್ಫಲನ","k.into":"ಒಳಫಲನ (ಮೇಲ್ಫಲನವಲ್ಲ)",
  "t1.bij":"A ಯ ಎಲ್ಲ {n} ಧಾತುಗಳಿಗೂ ತಮ್ಮದೇ ಪ್ರತಿಬಿಂಬಗಳಿವೆ ಮತ್ತು B ಯ ಎಲ್ಲ {m} ಧಾತುಗಳೂ ಬಳಕೆಯಾಗಿವೆ: f ದ್ವಿಮುಖ ಫಲನ, ಆದ್ದರಿಂದ f⁻¹ ಇದೆ.",
  "t1.one":"ಎಲ್ಲ {n} ಪ್ರತಿಬಿಂಬಗಳೂ ಬೇರೆ, ಆದ್ದರಿಂದ f ಏಕೈಕ. ಆದರೆ B ಯ {m} ರಲ್ಲಿ {r} ಮಾತ್ರ ಬಳಕೆಯಾಗಿವೆ ({left} ಉಳಿದಿವೆ): f ಮೇಲ್ಫಲನವಲ್ಲ, ಆದ್ದರಿಂದ ಇಡೀ B ಮೇಲೆ f⁻¹ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗದು.",
  "t1.onto":"B ಯ ಎಲ್ಲ {m} ಧಾತುಗಳೂ ಬಳಕೆಯಾಗಿವೆ, ಆದ್ದರಿಂದ f ಮೇಲ್ಫಲನ. ಆದರೆ A ಯ {n} ಧಾತುಗಳು {r} ಪ್ರತಿಬಿಂಬಗಳನ್ನೇ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: f ಅನೇಕೈಕ, ಆದ್ದರಿಂದ f⁻¹ ಇಲ್ಲ.",
  "t1.many":"A ಯ {n} ಧಾತುಗಳು {r} ಪ್ರತಿಬಿಂಬಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ, B ಯ {m} ರಲ್ಲಿ {left} ಎಂದೂ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ: f ಏಕೈಕವೂ ಅಲ್ಲ, ಮೇಲ್ಫಲನವೂ ಅಲ್ಲ.",
  "t2":"A ಯ ಪ್ರತಿ ಧಾತುವಿನಿಂದ ನಿಖರವಾಗಿ ಒಂದು ಬಾಣವಿದೆ, ಆದ್ದರಿಂದ ಈ ಸಂಬಂಧ ಒಂದು ಫಲನ. {n} ಧಾತುಗಳ ಗಣದಿಂದ {m} ಧಾತುಗಳ ಗಣಕ್ಕೆ {m}^{n} = {tot} ಫಲನಗಳಿವೆ; ಅವುಗಳಲ್ಲಿ {inj} ಏಕೈಕ.",
  "t3.roll":"ಕೇಳಿ: ಇಬ್ಬರು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಒಂದೇ ಹಾಜರಿ ಸಂಖ್ಯೆ ಏಕೆ ಇರಬಾರದು? {n} ವಿದ್ಯಾರ್ಥಿಗಳು, {m} ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಎಷ್ಟು ಸಂಖ್ಯೆಗಳು ಉಳಿಯುತ್ತವೆ?",
  "t3.shirt":"ಕೇಳಿ: ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಒಂದೇ ಅಳತೆ ಇರುವುದು ಏಕೆ ಸರಿ? ಪಟ್ಟಿಯ ಪ್ರತಿ ಅಳತೆಯನ್ನು ಯಾರಾದರೂ ಕೊಳ್ಳುತ್ತಾರೆಯೇ?",
  "t3.money":"ಕೇಳಿ: ಮೊತ್ತವನ್ನು ವಿನಿಮಯಿಸಿ ಮತ್ತೆ ಹಿಂದಕ್ಕೆ ವಿನಿಮಯಿಸಿದರೆ ಅದೇ ಮೊತ್ತ ಸಿಗುತ್ತದೆ. ಅದಕ್ಕೆ ವಿನಿಮಯ ದ್ವಿಮುಖ ಫಲನವಾಗಿರಬೇಕು ಏಕೆ?",
  "t3.bill":"ಕೇಳಿ: ಮೊದಲು ಬೆಲೆ ಕಂಡು, ನಂತರ ತೆರಿಗೆ ಸೇರಿಸುತ್ತೇವೆ. ಇದು g∘f ಏಕೆ, f∘g ಏಕೆ ಅಲ್ಲ?",
  "t4.f":"ಏಕೈಕ: f(x₁) = f(x₂) ⇒ x₁ = x₂. ಮೇಲ್ಫಲನ: ವ್ಯಾಪ್ತಿ = ಸಹಪ್ರದೇಶ B.",
  "t4.inv":"f⁻¹ ಪ್ರತಿ ಬಾಣವನ್ನು ತಿರುಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ f⁻¹(f(x)) = x. f ದ್ವಿಮುಖ ಫಲನವಾದಾಗ ಮಾತ್ರ ಇದು ಇರುತ್ತದೆ.",
  "t4.gf":"(g∘f)(x) = g(f(x)): ಮೊದಲು f, ನಂತರ g. ಬೋರ್ಡ್‌ನಲ್ಲಿ g∘f {ct}.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ A ಯಲ್ಲಿ {n} ಧಾತುಗಳು, B ಯಲ್ಲಿ {m}, ಮತ್ತು f B ಯ {r} ಧಾತುಗಳನ್ನು ಬಳಸುತ್ತದೆ. f ಏಕೈಕವೇ? ಮೇಲ್ಫಲನವೇ? f⁻¹ ಇದೆಯೇ?",
  "s1a":"A ಯಲ್ಲಿ {n} ಧಾತುಗಳು, {r} ಬೇರೆ ಪ್ರತಿಬಿಂಬಗಳು ⇒ {v}","s1b":"B ಯ {m} ರಲ್ಲಿ {r} ಬಳಕೆಯಾಗಿವೆ ⇒ {v}","s1c":"ಏಕೈಕ ಮತ್ತು ಮೇಲ್ಫಲನ ⇒ f⁻¹ ಇದೆ","s1d":"ದ್ವಿಮುಖ ಫಲನವಲ್ಲ ⇒ f⁻¹ ಇಲ್ಲ",
  "a.inv":"f⁻¹ ಇದೆ","a.noinv":"f⁻¹ ಇಲ್ಲ",
  "q2":"A ಯಲ್ಲಿ {a} ಧಾತುಗಳು, B ಯಲ್ಲಿ {b} ಇವೆ. A ಯಿಂದ B ಗೆ ಎಷ್ಟು ಫಲನಗಳಿವೆ? ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಏಕೈಕ?",
  "a2":"{t} ಫಲನಗಳು, {i} ಏಕೈಕ",
  "q3":"f(x) = {f} ಮತ್ತು g(x) = {g}. (g∘f)({k}) ಮತ್ತು (f∘g)({k}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ವಿನಿಮಯ f(x) = {f}, ℝ ನಿಂದ ℝ ಗೆ ದ್ವಿಮುಖ ಫಲನ. f⁻¹(x) ಮತ್ತು f⁻¹({v}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.range":"ಬಳಸಿದ ಪ್ರತಿಬಿಂಬಗಳು","c.noinv":"ದ್ವಿಮುಖ ಫಲನವಲ್ಲ","c.unused":"ಬಳಕೆಯಾಗಿಲ್ಲ","c.shared":"ಹಂಚಿದ ಪ್ರತಿಬಿಂಬ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; rlb = route boost; parse(): na = words after the size of A, nb = after the
// size of B, nr = "used / bought" (the range), one / onto / bij / many = kind words, inv = inverse, comp = composition
kw:{
  en:{gmul:["multiplication mod", "multiplication modulo", "under multiplication", "× mod"],grpw:["group theory", "cayley table", "cyclic group", "cyclic subgroup", "lagrange's theorem", "identity element", "order of the element", "binary operation"],grw:["y = x", "mirror in the line", "from a graph", "from the graph", "from a table"],relw:["equivalence relation","reflexive","symmetric relation","transitive","equivalence class","relation on a set"],req:["equivalence relation","same house","same group","a ~ b"],rle:["less than or equal","a ≤ b"],rlt:["a < b","less than"],rne:["not equal","a ≠ b"],grp:["houses","groups","house","group"],law:["one-one","one to one","onto function","bijection","bijective","injective","surjective","many-one","inverse function","composite function","composition of functions","arrow diagram","equivalence relation"],
    ex:{clock:["cayley table", "group theory", "cyclic group", "clock arithmetic", "addition mod", "mod 6"],roll:["roll number","roll no"],shirt:["shirt size","shirt"],money:["currency","exchange rate","converter"],bill:["bill","sales tax","price and tax","the tax"]},
    param:{n:["domain"],m:["codomain"]},
    rlb:["equivalence relation","reflexive","symmetric relation","transitive","binary operation","one-one","one to one","bijection","injective","surjective","many-one","inverse function","composite function"],
    na:["students","student","items","item","amounts","amount","elements in a"],nb:["roll number","roll no","shirt size","sizes","size","prices","elements in b"],nr:["bought","used","taken","hit"],
    one:["one-one","one to one","one-to-one","injective"],onto:["onto","surjective"],bij:["bijection","bijective","one-one and onto"],many:["many-one","many to one"],inv:["inverse","invert","back again"],comp:["composition","composite","g∘f","gof"]},
  es:{gmul:["producto módulo", "multiplicación módulo"],grpw:["teoría de grupos", "tabla de cayley", "grupo cíclico", "subgrupo", "elemento neutro"],grw:["y = x", "reflejo en la recta", "en una gráfica", "de la gráfica"],relw:["relación de equivalencia","reflexiva","relación simétrica","transitiva","clase de equivalencia"],req:["relación de equivalencia","mismo grupo","a ~ b"],rle:["menor o igual","a ≤ b"],rlt:["a < b","menor que"],rne:["distinto","a ≠ b"],grp:["grupos","grupo","casas"],law:["función inyectiva","función sobreyectiva","función biyectiva","inyectiva","sobreyectiva","biyectiva","función inversa","función compuesta","relación de equivalencia"],
    ex:{clock:["tabla de cayley", "teoría de grupos", "grupo cíclico", "suma módulo"],roll:["número de lista","números de lista"],shirt:["talla","camisa"],money:["moneda","tipo de cambio","divisa"],bill:["impuesto","factura"]},
    param:{n:["dominio"],m:["codominio"]},
    rlb:["relación de equivalencia","reflexiva","relación simétrica","transitiva","operación binaria","inyectiva","sobreyectiva","biyectiva","función inversa","función compuesta"],
    na:["estudiantes","alumnos","artículos","cantidades"],nb:["números de lista","número de lista","tallas","precios"],nr:["compradas","usad"],
    one:["inyectiva"],onto:["sobreyectiva"],bij:["biyectiva"],many:["no inyectiva"],inv:["inversa"],comp:["compuesta","composición"]},
  hi:{gmul:["मॉड गुणन", "गुणन के अंतर्गत"],grpw:["समूह सिद्धांत", "केली सारणी", "चक्रीय समूह", "उपसमूह", "तत्समक अवयव"],grw:["y = x", "ग्राफ़ से", "दर्पण प्रतिबिंब"],relw:["तुल्यता संबंध","स्वतुल्य","सममित संबंध","संक्रामक","तुल्यता वर्ग"],req:["तुल्यता संबंध","एक ही समूह","a ~ b"],rle:["a ≤ b","से छोटा या बराबर"],rlt:["a < b"],rne:["a ≠ b"],grp:["समूह"],law:["एकैकी","आच्छादक","आच्छादी","बहुएकी","व्युत्क्रमणीय","संयुक्त फलन","फलनों का संयोजन","तुल्यता संबंध"],
    ex:{clock:["केली सारणी", "समूह सिद्धांत", "चक्रीय समूह", "घड़ी अंकगणित"],roll:["अनुक्रमांक","रोल नंबर"],shirt:["कमीज़","कमीज"],money:["मुद्रा","विनिमय"],bill:["बिल","कर सहित"]},
    param:{n:["प्रांत"],m:["सहप्रांत"]},
    rlb:["तुल्यता संबंध","स्वतुल्य","सममित संबंध","संक्रामक","द्विआधारी संक्रिया","एकैकी","आच्छादक","आच्छादी","बहुएकी","व्युत्क्रमणीय","संयुक्त फलन","फलनों का संयोजन"],
    na:["विद्यार्थी","छात्र","वस्तु","राशि"],nb:["अनुक्रमांक","रोल नंबर","माप","मूल्य"],nr:["खरीद","प्रयुक्त"],
    one:["एकैकी"],onto:["आच्छादक","आच्छादी"],bij:["एकैकी आच्छादी","द्विअंतरक"],many:["बहुएकी"],inv:["व्युत्क्रम","उलट"],comp:["संयुक्त","संयोजन"]},
  te:{gmul:["మాడ్ గుణకారం", "గుణకారం కింద"],grpw:["సమూహ సిద్ధాంతం", "కేలీ పట్టిక", "చక్రీయ సమూహం", "ఉపసమూహం", "తత్సమ మూలకం"],grw:["y = x", "దర్పణ ప్రతిబింబ"],relw:["తుల్యతా సంబంధ","స్వవాచక సంబంధ","సౌష్ఠవ సంబంధ","సంక్రమణ సంబంధ","తుల్యతా తరగతి"],req:["తుల్యతా సంబంధ","ఒకే సమూహ","a ~ b"],rle:["a ≤ b"],rlt:["a < b"],rne:["a ≠ b"],grp:["సమూహా","సమూహ"],law:["అన్వేక","సంగ్రస్త","అనేకైక","సంయోగ ప్రమేయ","తుల్యతా సంబంధ"],
    ex:{clock:["కేలీ పట్టిక", "సమూహ సిద్ధాంతం", "చక్రీయ సమూహం", "గడియార అంకగణితం"],roll:["క్రమ సంఖ్య","రోల్ నంబర్"],shirt:["చొక్కా","సైజు"],money:["కరెన్సీ","మార్పిడి"],bill:["బిల్లు","పన్ను"]},
    param:{n:["ప్రదేశం"],m:["సహ ప్రదేశం"]},
    rlb:["తుల్యతా సంబంధ","స్వవాచక సంబంధ","సౌష్ఠవ సంబంధ","సంక్రమణ సంబంధ","ద్విపద పరిక్రియ","అన్వేక","సంగ్రస్త","అనేకైక","సంయోగ ప్రమేయ"],
    na:["విద్యార్థు","వస్తువు","మొత్తాలు"],nb:["క్రమ సంఖ్య","చొక్కా సైజు","సైజు","ధరలు"],nr:["కొన్న","వాడిన"],
    one:["అన్వేక"],onto:["సంగ్రస్త"],bij:["అన్వేక సంగ్రస్త","అన్వేకం, సంగ్రస్త"],many:["అనేకైక"],inv:["విలోమ"],comp:["సంయోగ"]},
  ta:{gmul:["மட்டு பெருக்கல்", "பெருக்கலின் கீழ்"],grpw:["குலக் கோட்பாடு", "கேலி அட்டவணை", "சுழற்சிக் குலம்", "உட்குலம்", "சமனி உறுப்பு"],grw:["y = x", "ஆடி பிம்ப"],relw:["சமான உறவு","தற்சுட்டு","சமச்சீர் உறவு","கடப்பு","சமானப் பிரிவு"],req:["சமான உறவு","ஒரே குழு","a ~ b"],rle:["a ≤ b"],rlt:["a < b"],rne:["a ≠ b"],grp:["குழுக்கள்","குழு"],law:["ஒன்றுக்கொன்றான","மேல் சார்ப","இருபுறச் சார்ப","பலவற்றுக்கு ஒன்று","சேர்ப்புச் சார்ப","சமான உறவு"],
    ex:{clock:["கேலி அட்டவணை", "குலக் கோட்பாடு", "சுழற்சிக் குலம்", "கடிகாரக் கணிதம்"],roll:["வரிசை எண்"],shirt:["சட்டை"],money:["நாணய","பண மாற்ற"],bill:["பில்","விற்பனை வரி"]},
    param:{n:["சார்பகம்"],m:["துணையகம்"]},
    rlb:["சமான உறவு","தற்சுட்டு","சமச்சீர் உறவு","கடப்பு","ஈருறுப்புச் செயல்","ஒன்றுக்கொன்றான","மேல் சார்ப","இருபுறச் சார்ப","பலவற்றுக்கு ஒன்று","சேர்ப்புச் சார்ப"],
    na:["மாணவர்","பொருள்","தொகை"],nb:["வரிசை எண்","சட்டை அளவு","அளவு","விலை"],nr:["வாங்க","பயன்பட"],
    one:["ஒன்றுக்கொன்றான"],onto:["மேல் சார்ப"],bij:["இருபுறச் சார்ப"],many:["பலவற்றுக்கு ஒன்று"],inv:["நேர்மாறு"],comp:["சேர்ப்பு"]},
  kn:{gmul:["ಮಾಡ್ ಗುಣಾಕಾರ", "ಗುಣಾಕಾರದಡಿ"],grpw:["ಗುಂಪು ಸಿದ್ಧಾಂತ", "ಕೇಲಿ ಕೋಷ್ಟಕ", "ಚಕ್ರೀಯ ಗುಂಪು", "ಉಪಗುಂಪು", "ತಾದಾತ್ಮ್ಯ ಅಂಶ"],grw:["y = x", "ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ"],relw:["ಸಮಾನತಾ ಸಂಬಂಧ","ಸ್ವವಾಚಕ","ಸಮಮಿತ ಸಂಬಂಧ","ಸಂಕ್ರಮಣ ಸಂಬಂಧ","ಸಮಾನತಾ ವರ್ಗ"],req:["ಸಮಾನತಾ ಸಂಬಂಧ","ಒಂದೇ ಗುಂಪು","a ~ b"],rle:["a ≤ b"],rlt:["a < b"],rne:["a ≠ b"],grp:["ಗುಂಪುಗಳ","ಗುಂಪು"],law:["ಏಕೈಕ ಫಲನ","ಮೇಲ್ಫಲನ","ದ್ವಿಮುಖ ಫಲನ","ಅನೇಕೈಕ","ಸಂಯೋಜಿತ ಫಲನ","ಸಮಾನತಾ ಸಂಬಂಧ"],
    ex:{clock:["ಕೇಲಿ ಕೋಷ್ಟಕ", "ಗುಂಪು ಸಿದ್ಧಾಂತ", "ಚಕ್ರೀಯ ಗುಂಪು", "ಗಡಿಯಾರ ಅಂಕಗಣಿತ"],roll:["ಹಾಜರಿ ಸಂಖ್ಯೆ","ರೋಲ್ ನಂಬರ್"],shirt:["ಅಂಗಿ","ಶರ್ಟ್"],money:["ಹಣ ವಿನಿಮಯ","ಕರೆನ್ಸಿ"],bill:["ಬಿಲ್","ತೆರಿಗೆ"]},
    param:{n:["ಪ್ರದೇಶ"],m:["ಸಹಪ್ರದೇಶ"]},
    rlb:["ಸಮಾನತಾ ಸಂಬಂಧ","ಸ್ವವಾಚಕ","ಸಮಮಿತ ಸಂಬಂಧ","ಸಂಕ್ರಮಣ ಸಂಬಂಧ","ದ್ವಿಮಾನ ಕ್ರಿಯೆ","ಏಕೈಕ ಫಲನ","ಮೇಲ್ಫಲನ","ದ್ವಿಮುಖ ಫಲನ","ಅನೇಕೈಕ","ಸಂಯೋಜಿತ ಫಲನ"],
    na:["ವಿದ್ಯಾರ್ಥಿ","ವಸ್ತು","ಮೊತ್ತ"],nb:["ಹಾಜರಿ ಸಂಖ್ಯೆ","ಅಳತೆ","ಬೆಲೆ"],nr:["ಕೊಂಡ","ಬಳಸಿದ"],
    one:["ಏಕೈಕ"],onto:["ಮೇಲ್ಫಲನ"],bij:["ದ್ವಿಮುಖ"],many:["ಅನೇಕೈಕ"],inv:["ವಿಲೋಮ"],comp:["ಸಂಯೋಜಿತ","ಸಂಯೋಜನೆ"]}
}
});
})(window.TB);
