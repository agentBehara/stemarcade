// Sets & Venn Diagrams — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='venn', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const COL={a:'#42a5f5',b:'#ef5350'};
// set view: counting (default), roster/set-builder, subset/equal/power set, complement (any unknown value → counting)
const VM=['n(A ∪ B)','｛1, 2, 3｝','A ⊆ B',"A′"], mOf=p=>Math.max(0,VM.indexOf(p.m));
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).replace(/\d/g,d=>SUP[d]);
const ros=(a,b)=>b<a?'∅':b-a<5?'｛'+Array.from({length:b-a+1},(_,i)=>a+i).join(', ')+'｝':`｛${a}, ${a+1}, ${a+2}, …, ${b}｝`;   // roster form of the whole numbers a … b
const sbf=(a,b)=>b<a?'∅':`｛x ∈ ℕ : ${a} ≤ x ≤ ${b}｝`;   // set-builder form
const pw2=n=>n<=30?fmt(Math.pow(2,n)):'2'+sup(n);
TB.topic({
id:ID, subj:'math', ord:20, short:"n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
hint:[],
// "venn / neither / union / play both": a two-set counting question, not probability
route:[{kw:'vnw',s:8}],
formula:'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
params:{ U:{l:'p.U',u:'',min:1,max:200,step:1}, A:{l:'p.A',u:'',min:0,max:200,step:1}, B:{l:'p.B',u:'',min:0,max:200,step:1}, AB:{l:'p.AB',u:'',min:0,max:200,step:1}, m:{l:'p.m',choice:VM} },
examples:[
  {id:'sport',set:{U:40,A:25,B:18,AB:8,m:VM[0]}},
  {id:'drinks',set:{U:100,A:60,B:45,AB:20,m:VM[0]}},
  {id:'clubs',set:{U:35,A:15,B:12,AB:4,m:VM[0]}},
  {id:'library',set:{U:80,A:50,B:40,AB:25,m:VM[0]}}
],
calc(p){ const m=mOf(p), U=p.U, A=Math.min(p.A,U), B=Math.min(p.B,U), lo=Math.max(0,A+B-U), hi=Math.min(A,B), X=m===2?hi:clamp(p.AB,lo,hi);
  const un=A+B-X, oa=A-X; return {m,U,A,B,X,lo,hi,oa,ob:B-X,un,ne:U-un,adj:(m!==2&&X!==p.AB)||A!==p.A||B!==p.B,ex1:A+B-2*X,pc:un/U*100,
    sm:A<=B?'A':'B',bg:A<=B?'B':'A',ns:Math.min(A,B),nb:Math.max(A,B),eq:A===B,
    rU:ros(1,U),rA:ros(1,A),rB:ros(oa+1,oa+B),rI:ros(oa+1,A),sA:sbf(1,A),sB:sbf(oa+1,oa+B),sI:sbf(oa+1,A),pA:pw2(A),pS:pw2(Math.min(A,B))}; },
vals(p,r,ex){ const a=exT(this,ex,'a'), b=exT(this,ex,'b');
  const rows=[[tx('v.U')+' ('+exT(this,ex,'u')+')',fmt(r.U)],['A = '+a,fmt(r.A)],['B = '+b,fmt(r.B)],['A ∩ B',fmt(r.X)],[tx('v.oa'),fmt(r.oa)],[tx('v.ob'),fmt(r.ob)],['A ∪ B',fmt(r.un)],[tx('v.ne'),fmt(r.ne)]];
  if(r.m===1) rows.push(['A',r.rA],['A',r.sA],['B',r.sB],['A ∩ B',r.rI]);
  else if(r.m===2) rows.push([tx('v.rel'),r.eq?'A = B':r.sm+' ⊆ '+r.bg],['n(P(A))','2'+sup(r.A)+' = '+r.pA]);
  else if(r.m===3) rows.push(["n(A′)",fmt(r.U-r.A)],["n(B′)",fmt(r.U-r.B)],["n(A′ ∩ B′)",fmt(r.ne)],["n(A′ ∪ B′)",fmt(r.U-r.X)]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, a=exT(this,ex,'a'), b=exT(this,ex,'b'), u0=exT(this,ex,'u'), u=r.U===1?(u0==='people'?'person':u0.replace(/s$/,'')):u0, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['sport','drinks','clubs','library'].includes(ex.id)?ex.id:'other';
  out.push(S('intro.'+id+(r.X===1?'1':'N'),{U:f(r.U),u,A:f(r.A),a,B:f(r.B),b,X:f(r.X)}));
  out.push(S('idea'));
  if(r.adj) out.push(S('adj',{lo:f(r.lo),hi:f(r.hi),X:f(r.X)}));
  out.push(S('only',{a,A:f(r.A),X:f(r.X),oa:f(r.oa),b,B:f(r.B),ob:f(r.ob),un:f(r.un)}));
  out.push(S(r.ne===0?'neither0':'neitherN',{U:f(r.U),un:f(r.un),ne:f(r.ne)}));
  if(r.m===1) out.push(r.A===0?S('emptyA'):S(r.A>4?'listDots':'list',{a,rA:r.rA,A:f(r.A)}));
  else if(r.m===2) out.push(r.eq?S('equal'):S('sub',{ns:f(r.ns),sm:r.sm,bg:r.bg})+' '+(r.A<=30?S('pow',{pA:r.pA,A:f(r.A)}):S('powBig',{A:f(r.A)})));
  else if(r.m===3) out.push(S('comp',{a,U:f(r.U),A:f(r.A),na:f(r.U-r.A),b,B:f(r.B),nb:f(r.U-r.B)}));
  out.push(S(r.m===2?'try2':'try'));
  return out; },
talk(p,r,ex){ const o={U:fmt(r.U),A:fmt(r.A),B:fmt(r.B),X:fmt(r.X),oa:fmt(r.oa),ob:fmt(r.ob),u:fmt(r.un),n:fmt(r.ne),lo:fmt(r.lo),hi:fmt(r.hi),e:fmt(r.ex1),pc:fmt(r.pc)};
  const base=[tx('t1',o),tx('t2',o),tx(r.adj?'t3adj':'t3',o),tx('t4.'+ex.id,o)];
  Object.assign(o,{ra:r.rA,sa:r.sA,ri:r.rI,s:r.sm,b:r.bg,ns:fmt(r.ns),pa:r.pA,pw:'2'+sup(r.A),ca:fmt(r.U-r.A),cb:fmt(r.U-r.B),cx:fmt(r.U-r.X)});
  if(r.m===1) base.push(tx('t5.ros',o),tx('t6.ros',o));
  else if(r.m===2) base.push(tx(r.eq?'t5.eq':'t5.sub',o),tx('t6.sub',o));
  else if(r.m===3) base.push(tx('t5.cmp',o),tx('t6.cmp',o));
  return base; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const M=r.m, ph=t>=999?1:(t%9)/9, show=clamp(ph/0.45,0,1), hl=t>=999||ph<0.5?-1:Math.floor(clamp((ph-0.5)/0.5,0,0.999)*4);
  const rx=30, ry=70, rw=570, rh=420;
  // circles: side by side, or (subset view) the smaller set drawn inside the larger one
  let ca={x:225,y:290,R:145}, cb={x:405,y:290,R:145};
  if(M===2){ const big={x:315,y:285,R:172}, Rs=r.eq?172:clamp(172*Math.sqrt(r.ns/Math.max(r.nb,1)),42,150), sml={x:315-(172-Rs)*0.55,y:285,R:Rs};
    if(r.sm==='A'){ ca=sml; cb=big; } else { ca=big; cb=sml; } }
  c.save();
  c.fillStyle='rgba(255,255,255,0.04)'; rr(c,rx,ry,rw,rh,14); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  const inA=(x,y)=>(x-ca.x)**2+(y-ca.y)**2<ca.R*ca.R, inB=(x,y)=>(x-cb.x)**2+(y-cb.y)**2<cb.R*cb.R;
  [[ca,COL.a],[cb,COL.b]].forEach(([cc,col],i)=>{ c.globalAlpha=0.16; c.fillStyle=col; c.beginPath(); c.arc(cc.x,cc.y,cc.R,0,7); c.fill(); c.globalAlpha=1; c.strokeStyle=col; c.lineWidth=4; if(M===2&&r.eq&&i) c.setLineDash([10,8]); c.beginPath(); c.arc(cc.x,cc.y,cc.R,0,7); c.stroke(); c.setLineDash([]); });
  const hole=(cc)=>{ c.beginPath(); c.rect(rx,ry,rw,rh); c.moveTo(cc.x+cc.R,cc.y); c.arc(cc.x,cc.y,cc.R,0,Math.PI*2); };
  // highlighted region: counting/roster/subset views cycle only A, A ∩ B, only B, neither; the complement view cycles A′, B′, (A ∪ B)′
  const hc=M===3?(t>=999?0:Math.floor((t%9)/3)):-1;
  if(hl>=0||hc>=0){ c.save(); c.globalAlpha=0.28+0.12*Math.sin(t*5); c.fillStyle=THEME.gold;
    if(hc===0||hc===1){ hole(hc?cb:ca); c.fill('evenodd'); }
    else if(hl===3||hc===2){ hole(ca); c.clip('evenodd'); hole(cb); c.fill('evenodd'); }
    else if(hl===1){ c.beginPath(); c.arc(ca.x,ca.y,ca.R,0,7); c.clip(); c.beginPath(); c.arc(cb.x,cb.y,cb.R,0,7); c.fill(); }
    else { const me=hl===0?ca:cb, ot=hl===0?cb:ca; c.beginPath(); c.arc(me.x,me.y,me.R,0,7); c.clip(); hole(ot); c.fill('evenodd'); }
    c.restore(); }
  // count labels: only A, both, only B
  const LP=M===2?(r.sm==='A'?[null,[ca.x,ca.y],[cb.x+cb.R*0.72,cb.y]]:[[ca.x+ca.R*0.72,ca.y],[cb.x,cb.y],null]):[[ca.x-45,ca.y],[(ca.x+cb.x)/2,ca.y],[cb.x+45,cb.y]];
  if(M===2&&r.eq) LP[0]=LP[2]=null;
  // dots (or, in the roster view with few elements, the element numbers) dropping into their region (at most 200)
  const want=[r.oa,r.X,r.ob,r.ne], got=[0,0,0,0], base=[1,r.oa+1,r.A+1,r.un+1], tot=r.U, k=Math.round(tot*show), num=M===1&&tot<=40, g=num?21:13;
  let drawn=0; c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let gy=ry+(num?50:14);gy<ry+rh-6&&drawn<k;gy+=g) for(let gx=rx+12;gx<rx+rw-6&&drawn<k;gx+=g){ const j=num?0:(gx*7+gy*13)%5-2, x=gx+j, y=gy+(num?0:((gx*3)%5)-2);
    const a=inA(x,y), b=inB(x,y), reg=a&&b?1:a?0:b?2:3; if(got[reg]>=want[reg]) continue;
    if(reg!==3&&LP.some(q=>q&&Math.abs(x-q[0])<40&&Math.abs(y-q[1])<26)) continue;
    if(y>ry+rh-40&&(x<rx+170||x>rx+rw-200)) continue;
    if(num){ c.globalAlpha=0.85; c.fillText(String(base[reg]+got[reg]),x,y); } else { c.globalAlpha=0.55; c.beginPath(); c.arc(x,y,3.2,0,7); c.fill(); }
    got[reg]++; drawn++; }
  c.globalAlpha=1;
  // counts in the regions and set names
  if(LP[0]) label(c,fmt(r.oa),LP[0][0],LP[0][1],COL.a,26); if(LP[1]) label(c,fmt(r.X),LP[1][0],LP[1][1],THEME.gold,26); if(LP[2]) label(c,fmt(r.ob),LP[2][0],LP[2][1],COL.b,26);
  label(c,tx('c.ne')+': '+fmt(r.ne),rx+rw-12,ry+rh-22,THEME.ink,16,'right');
  label(c,'A: '+exT(this,ex,'a')+' ('+fmt(r.A)+')',M===2?rx+150:ca.x-40,ry+28,COL.a,16); label(c,'B: '+exT(this,ex,'b')+' ('+fmt(r.B)+')',M===2?rx+rw-150:cb.x+40,ry+28,COL.b,16);
  label(c,'U = '+fmt(r.U)+' '+exT(this,ex,'u'),rx+10,ry+rh-22,THEME.muted,15,'left');
  if(hc>=0) label(c,["A′","B′","(A ∪ B)′ = A′ ∩ B′"][hc],(rx+rw)/2,ry+rh+24,THEME.gold,17);
  else if(hl>=0) label(c,[tx('c.oa'),'A ∩ B',tx('c.ob'),tx('c.ne')][hl],(rx+rw)/2,ry+rh+24,THEME.gold,17);
  if(r.adj) label(c,tx('c.adj',{v:fmt(r.X)}),(rx+rw)/2,ry-30,THEME.force,15);
  else if(M===2) label(c,r.eq?'A = B':r.sm+' ⊆ '+r.bg,(rx+rw)/2,ry-30,THEME.gold,17);
  const RO=M===1?['U = '+r.rU,'A = '+r.rA,'A = '+r.sA,'B = '+r.sB,'A ∩ B = '+r.rI]
    :M===2?[(r.eq?'A = B':r.sm+' ⊆ '+r.bg),`n(${r.sm} ∩ ${r.bg}) = n(${r.sm}) = ${fmt(r.ns)}`,`n(${r.sm} ∪ ${r.bg}) = n(${r.bg}) = ${fmt(r.nb)}`,`n(P(A)) = 2${sup(r.A)} = ${r.pA}`]
    :M===3?[`n(A′) = ${fmt(r.U)} − ${fmt(r.A)} = ${fmt(r.U-r.A)}`,`n(B′) = ${fmt(r.U)} − ${fmt(r.B)} = ${fmt(r.U-r.B)}`,`n(A′ ∩ B′) = n((A ∪ B)′) = ${fmt(r.ne)}`,`n(A′ ∪ B′) = n((A ∩ B)′) = ${fmt(r.U-r.X)}`,"A ∪ A′ = U,  A ∩ A′ = ∅"]
    :['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',`= ${fmt(r.A)} + ${fmt(r.B)} − ${fmt(r.X)} = ${fmt(r.un)}`,`n(A − B) = ${fmt(r.A)} − ${fmt(r.X)} = ${fmt(r.oa)}`,`n(B − A) = ${fmt(r.B)} − ${fmt(r.X)} = ${fmt(r.ob)}`,`U − n(A ∪ B) = ${fmt(r.U)} − ${fmt(r.un)} = ${fmt(r.ne)}`];
  readout(c,RO,620,150);
  c.restore();
},
problems(p,r,ex){
  let cur={from:true,q:tx('q1',{U:fmt(r.U),A:fmt(r.A),B:fmt(r.B),X:fmt(r.X)}),
    steps:[`n(A ∪ B) = ${fmt(r.A)} + ${fmt(r.B)} − ${fmt(r.X)} = ${fmt(r.un)}`,tx('s1b',{U:fmt(r.U),u:fmt(r.un),n:fmt(r.ne)}),tx('s1c',{A:fmt(r.A),X:fmt(r.X),oa:fmt(r.oa)})],
    ans:tx('a1',{u:fmt(r.un),n:fmt(r.ne),oa:fmt(r.oa)})};
  if(r.m===1) cur={from:true,q:tx('q1r',{ra:r.rA,rb:r.rB}),steps:['A = '+r.sA,'B = '+r.sB,tx('s1r',{ri:r.rI,X:fmt(r.X)})],ans:'A ∩ B = '+r.rI+(r.X?'':' ('+tx('c.empty')+')')};
  else if(r.m===2) cur={from:true,q:tx('q1s',{s:r.sm,b:r.bg,ns:fmt(r.ns),nb:fmt(r.nb)}),steps:[`n(${r.sm} ∩ ${r.bg}) = n(${r.sm}) = ${fmt(r.ns)}`,`n(${r.sm} ∪ ${r.bg}) = n(${r.bg}) = ${fmt(r.nb)}`,`n(P(${r.sm})) = 2${sup(r.ns)} = ${r.pS}`],
    ans:`${fmt(r.ns)}, ${fmt(r.nb)}, ${r.pS}`};
  else if(r.m===3) cur={from:true,q:tx('q1c',{U:fmt(r.U),A:fmt(r.A),B:fmt(r.B),X:fmt(r.X)}),steps:[`n(A′) = n(U) − n(A) = ${fmt(r.U)} − ${fmt(r.A)} = ${fmt(r.U-r.A)}`,`n(B′) = ${fmt(r.U)} − ${fmt(r.B)} = ${fmt(r.U-r.B)}`,
    `n(A′ ∩ B′) = n((A ∪ B)′) = ${fmt(r.U)} − ${fmt(r.un)} = ${fmt(r.ne)}`],ans:`n(A′) = ${fmt(r.U-r.A)}, n(B′) = ${fmt(r.U-r.B)}, n(A′ ∩ B′) = ${fmt(r.ne)}`};
  const U2=pick([40,45,50]), a2=rint(12,20), b2=rint(10,18), x2=rint(3,8), u2=a2+b2-x2;
  const q2={q:tx('q2',{U:U2,a:a2,b:b2,x:x2}),steps:[`n(A ∪ B) = ${a2} + ${b2} − ${x2} = ${u2}`,tx('s1b',{U:U2,u:u2,n:U2-u2})],ans:tx('a2',{n:U2-u2})};
  const a3=pick([20,24,30,35]), b3=pick([15,18,22]), x3=rint(4,12), u3=a3+b3-x3;
  const q3={q:tx('q3',{a:a3,b:b3,u:u3}),steps:['n(A ∩ B) = n(A) + n(B) − n(A ∪ B)',`n(A ∩ B) = ${a3} + ${b3} − ${u3} = ${x3}`],ans:`n(A ∩ B) = ${x3}`};
  const x4=rint(5,15), a4=rint(30,50), b4=rint(25,45), n4=rint(5,15), U4=a4+b4-x4+n4;
  const q4={q:tx('q4',{U:U4,a:a4,b:b4,n:n4}),steps:[tx('s4a',{U:U4,n:n4,u:U4-n4}),`n(A ∩ B) = ${a4} + ${b4} − ${U4-n4} = ${x4}`],ans:tx('a4',{x:x4})};
  const a5=rint(2,9), b5=a5+rint(3,9), n5=b5-a5+1;
  const q5={q:tx('q5',{s:sbf(a5,b5)}),steps:[tx('s5a',{r:ros(a5,b5),n:n5}),tx('s5b')],ans:tx('a5',{n:n5})};
  const k6=rint(2,5), A6=ros(1,k6).replace(/\d+/g,d=>'abcdefgh'[d-1]);
  const q6={q:tx('q6',{A:A6}),steps:[`n(P(A)) = 2${sup(k6)} = ${Math.pow(2,k6)}`,tx('s6b',{n:Math.pow(2,k6)-1})],ans:tx('a6',{n:Math.pow(2,k6),m:Math.pow(2,k6)-1})};
  const U7=pick([50,60,80,100]), a7=rint(15,30), b7=rint(10,25), x7=rint(3,9), n7=U7-(a7+b7-x7);
  const q7={q:tx('q7',{U:U7,a:a7,b:b7,x:x7}),steps:[`n(A′) = ${U7} − ${a7} = ${U7-a7}`,`n(A ∪ B) = ${a7} + ${b7} − ${x7} = ${a7+b7-x7}`,`n(A′ ∩ B′) = n((A ∪ B)′) = ${U7} − ${a7+b7-x7} = ${n7}`],ans:tx('a7',{c:U7-a7,n:n7})};
  return [cur,q2,q3,[pick([q4,q5,q6,q7]),q5,q6,q7][r.m]]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  if(x.has(q,K.rosw)) setP('m',VM[1]); else if(x.has(q,K.subw)||/[⊆⊂]/.test(q)) setP('m',VM[2]); else if(x.has(q,K.cmpw)||/(^|[^a-z])[ab]\s*′/.test(q)) setP('m',VM[3]);
  let s=low.replace(/[,;:.]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  let X=null,N=null,Ut=null; const rest=[];
  nums.forEach(n=>{ if(n.v<0||n.v!==Math.round(n.v)) return; const cl=clause(n.at);
    if(x.has(cl,K.neither)){ N=n.v; n.kind='used'; return; }
    if(x.has(cl,K.both)){ X=n.v; n.kind='used'; return; }
    if(x.has(cl,K.total)){ Ut=n.v; n.kind='used'; return; }
    rest.push(n); });
  let U=Ut; if(U==null&&rest.length>=3){ const m=rest.reduce((a,b)=>b.v>a.v?b:a); U=m.v; m.kind='used'; rest.splice(rest.indexOf(m),1); }
  const A=rest[0]?rest[0].v:null, B=rest[1]?rest[1].v:null; rest.slice(0,2).forEach(n=>n.kind='used');
  if(A!=null) setP('A',A); if(B!=null) setP('B',B); if(X!=null) setP('AB',X);
  if(U==null&&N!=null&&A!=null&&B!=null&&X!=null){ U=A+B-X+N; setP('U',U,tx('und.U',{u:fmt(A+B-X),n:fmt(N),U:fmt(U)})); }
  else if(U!=null) setP('U',U); },
tests:[
  ["en","40 students: 25 play cricket, 18 play football, 8 play both","sport",{"U":40,"A":25,"B":18,"AB":8}],
  ["en","survey of 100 people: 60 drink tea, 45 drink coffee, 20 drink both","drinks",{"U":100,"A":60,"B":45,"AB":20}],
  ["en","class of 35: 15 in the science club, 12 in the art club, 4 in both clubs","clubs",{"U":35,"A":15,"B":12,"AB":4}],
  ["en","library members: 50 read fiction, 40 read non-fiction, 25 read both, 15 read neither","library",{"U":80,"A":50,"B":40,"AB":25}],
  ["en","venn diagram: 30 like tea, 20 like coffee, 10 like both, out of 50 people","drinks",{"U":50,"A":30,"B":20,"AB":10}],
  ["es","40 alumnos: 25 juegan al críquet, 18 juegan al fútbol y 8 juegan a ambos","sport",{"U":40,"A":25,"B":18,"AB":8}],
  ["es","encuesta a 100 personas: 60 toman té, 45 toman café, 20 toman los dos","drinks",{"U":100,"A":60,"B":45,"AB":20}],
  ["hi","40 छात्र: 25 क्रिकेट खेलते हैं, 18 फुटबॉल खेलते हैं, 8 दोनों खेलते हैं","sport",{"U":40,"A":25,"B":18,"AB":8}],
  ["hi","पुस्तकालय के 80 सदस्य: 50 कहानियाँ पढ़ते हैं, 40 ज्ञान की किताबें, 25 दोनों","library",{"U":80,"A":50,"B":40,"AB":25}],
  ["te","100 మందిపై సర్వే: 60 మంది టీ, 45 మంది కాఫీ, 20 మంది రెండూ తాగుతారు","drinks",{"U":100,"A":60,"B":45,"AB":20}],
  ["te","35 మంది విద్యార్థులు: సైన్స్ క్లబ్‌లో 15, ఆర్ట్ క్లబ్‌లో 12, రెండింటిలో 4","clubs",{"U":35,"A":15,"B":12,"AB":4}],
  ["ta","40 மாணவர்கள்: 25 கிரிக்கெட், 18 கால்பந்து, 8 இரண்டும் விளையாடுகிறார்கள்","sport",{"U":40,"A":25,"B":18,"AB":8}],
  ["ta","நூலக உறுப்பினர்கள் 80: 50 கதை நூல், 40 அறிவியல் நூல், 25 இரண்டும்","library",{"U":80,"A":50,"B":40,"AB":25}],
  ["kn","35 ವಿದ್ಯಾರ್ಥಿಗಳು: ವಿಜ್ಞಾನ ಸಂಘದಲ್ಲಿ 15, ಕಲಾ ಸಂಘದಲ್ಲಿ 12, ಎರಡರಲ್ಲೂ 4","clubs",{"U":35,"A":15,"B":12,"AB":4}],
  ["kn","100 ಜನರ ಸಮೀಕ್ಷೆ: 60 ಚಹಾ, 45 ಕಾಫಿ, 20 ಎರಡೂ ಕುಡಿಯುತ್ತಾರೆ","drinks",{"U":100,"A":60,"B":45,"AB":20}],
  ["en","roster and set-builder form: 20 students, 8 play cricket, 6 play football, 3 play both","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["en","subset and power set: 40 students, 12 play cricket, 30 play football, 12 play both","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["en","complement of a set: survey of 100 people, 60 drink tea, 45 drink coffee, 20 drink both","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}],
  ["es","forma de lista y por comprensión: 20 alumnos, 8 juegan al críquet, 6 juegan al fútbol y 3 juegan a ambos","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["es","subconjunto y conjunto potencia: 40 alumnos, 12 juegan al críquet, 30 juegan al fútbol y 12 juegan a ambos","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["es","complemento de un conjunto: encuesta a 100 personas, 60 toman té, 45 toman café, 20 toman los dos","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}],
  ["hi","सूची रूप: 20 छात्र, 8 क्रिकेट खेलते हैं, 6 फुटबॉल खेलते हैं, 3 दोनों खेलते हैं","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["hi","उपसमुच्चय और घात समुच्चय: 40 छात्र, 12 क्रिकेट खेलते हैं, 30 फुटबॉल खेलते हैं, 12 दोनों खेलते हैं","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["hi","पूरक समुच्चय: 100 लोगों का सर्वेक्षण, 60 चाय पीते हैं, 45 कॉफ़ी पीते हैं, 20 दोनों पीते हैं","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}],
  ["te","జాబితా రూపం: 20 మంది విద్యార్థులు, 8 మంది క్రికెట్, 6 మంది ఫుట్‌బాల్, 3 మంది రెండూ ఆడతారు","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["te","ఉపసమితి, ఘాత సమితి: 40 మంది విద్యార్థులు, 12 మంది క్రికెట్, 30 మంది ఫుట్‌బాల్, 12 మంది రెండూ ఆడతారు","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["te","పూరక సమితి: 100 మందిపై సర్వే, 60 మంది టీ, 45 మంది కాఫీ, 20 మంది రెండూ తాగుతారు","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}],
  ["ta","பட்டியல் முறை: 20 மாணவர்கள், 8 கிரிக்கெட், 6 கால்பந்து, 3 இரண்டும் விளையாடுகிறார்கள்","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["ta","உட்கணம், அடுக்குக் கணம்: 40 மாணவர்கள், 12 கிரிக்கெட், 30 கால்பந்து, 12 இரண்டும் விளையாடுகிறார்கள்","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["ta","நிரப்புக் கணம்: 100 பேர், 60 தேநீர், 45 காபி, 20 இரண்டும் குடிக்கிறார்கள்","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}],
  ["kn","ಪಟ್ಟಿ ರೂಪ: 20 ವಿದ್ಯಾರ್ಥಿಗಳು, 8 ಕ್ರಿಕೆಟ್, 6 ಫುಟ್‌ಬಾಲ್, 3 ಎರಡೂ ಆಡುತ್ತಾರೆ","sport",{"U":20,"A":8,"B":6,"AB":3,"m":"｛1, 2, 3｝"}],
  ["kn","ಉಪಗಣ ಮತ್ತು ಘಾತ ಗಣ: 40 ವಿದ್ಯಾರ್ಥಿಗಳು, 12 ಕ್ರಿಕೆಟ್, 30 ಫುಟ್‌ಬಾಲ್, 12 ಎರಡೂ ಆಡುತ್ತಾರೆ","sport",{"U":40,"A":12,"B":30,"AB":12,"m":"A ⊆ B"}],
  ["kn","ಪೂರಕ ಗಣ: 100 ಜನರ ಸಮೀಕ್ಷೆ, 60 ಚಹಾ, 45 ಕಾಫಿ, 20 ಎರಡೂ ಕುಡಿಯುತ್ತಾರೆ","drinks",{"U":100,"A":60,"B":45,"AB":20,"m":"A′"}]
],
i18n:{
 en:{
   "sw.intro.sport1":"Count {U} {u} in all. {A} play {a} (blue circle A) and {B} play {b} (red circle B); {X} is in <b>both</b>.","sw.intro.sportN":"Count {U} {u} in all. {A} play {a} (blue circle A) and {B} play {b} (red circle B); {X} are in <b>both</b>.","sw.intro.drinks1":"Count {U} {u} in all. {A} drink {a} (blue circle A) and {B} drink {b} (red circle B); {X} is in <b>both</b>.","sw.intro.drinksN":"Count {U} {u} in all. {A} drink {a} (blue circle A) and {B} drink {b} (red circle B); {X} are in <b>both</b>.","sw.intro.clubs1":"Count {U} {u} in all. {A} are in the {a} (blue circle A) and {B} are in the {b} (red circle B); {X} is in <b>both</b>.","sw.intro.clubsN":"Count {U} {u} in all. {A} are in the {a} (blue circle A) and {B} are in the {b} (red circle B); {X} are in <b>both</b>.","sw.intro.library1":"Count {U} {u} in all. {A} read {a} (blue circle A) and {B} read {b} (red circle B); {X} is in <b>both</b>.","sw.intro.libraryN":"Count {U} {u} in all. {A} read {a} (blue circle A) and {B} read {b} (red circle B); {X} are in <b>both</b>.","sw.intro.other1":"Count {U} {u} in all. {A} like {a} (blue circle A) and {B} like {b} (red circle B); {X} is in <b>both</b>.","sw.intro.otherN":"Count {U} {u} in all. {A} like {a} (blue circle A) and {B} like {b} (red circle B); {X} are in <b>both</b>.","sw.idea":"A <b>Venn diagram</b> draws each group as a circle inside a box of everyone; the overlap holds those in both. Just adding the two groups counts the overlap twice.","sw.adj":"Careful: with these numbers \"both\" can only be from {lo} to {hi} (no group can be bigger than the total), so the board uses {X}.","sw.only":"Only {a}: {A} − {X} = {oa}. Only {b}: {B} − {X} = {ob}. In at least one: {A} + {B} − {X} = <b>{un}</b>.","sw.neither0":"Neither: {U} − {un} = <b>{ne}</b>, so everyone is in at least one circle.","sw.neitherN":"Neither: {U} − {un} = <b>{ne}</b>, outside both circles.","sw.emptyA":"Group A is empty (no members), written ∅.","sw.list":"Number the {a} group 1, 2, 3 …: as a <b>list</b> in curly brackets, A = {rA}; as a <b>rule</b>, \"the whole numbers from 1 to {A}\".","sw.listDots":"Number the {a} group 1, 2, 3 …: as a <b>list</b> in curly brackets, A = {rA} (dots mean \"and so on\"); as a <b>rule</b>, \"the whole numbers from 1 to {A}\".","sw.equal":"Here A and B have exactly the same members, so they are <b>equal sets</b>.","sw.sub":"All {ns} in {sm} are also in {bg}: {sm} is a <b>subset</b> of {bg} (a group inside a bigger one).","sw.pow":"A has {pA} sub-groups (2 multiplied by itself {A} times), counting the empty one.","sw.powBig":"A has 2 multiplied by itself {A} times sub-groups: too many to write.","sw.comp":"The <b>complement</b> (written with a dash, like A′) is everyone in the box not in that group. Not {a}: {U} − {A} = {na}. Not {b}: {U} − {B} = {nb}.","sw.try2":"Try it: in this view the overlap is as big as it can be. Move the n(A) or n(B) slider and watch which circle sits inside the other.","sw.try":"Try it: move the \"in both\" slider and watch the gold number in the middle grow while the blue and red \"only\" numbers shrink.",
  "p.m":"set view",
  "v.rel":"relation",
  "c.empty":"empty set",
  "t5.ros":"Roster form lists the elements: A = {ra}. Set-builder form gives the rule: A = {sa}. Both name the same set.",
  "t6.ros":"A is finite: it has {A} elements. ℕ = ｛1, 2, 3, …｝ never ends, so it is infinite. A set with no elements is the empty set ∅. Here A ∩ B = {ri}.",
  "t5.sub":"{s} ⊆ {b}: every element of {s} is also in {b}, so n({s} ∩ {b}) = n({s}) = {ns}. The empty set ∅ is a subset of every set.",
  "t5.eq":"n(A) = n(B) = {A}, and A ⊆ B and B ⊆ A, so A = B: equal sets have exactly the same elements.",
  "t6.sub":"The power set P(A) is the set of all subsets of A. With n(A) = {A}, n(P(A)) = {pw} = {pa}. The universal set U contains every set in the question.",
  "t5.cmp":"Complement: A′ = U − A is everything in U that is not in A: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}.",
  "t6.cmp":"De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ has {n} elements, and (A ∩ B)′ = A′ ∪ B′ has {cx}. Also A ∪ A′ = U, A ∩ A′ = ∅ and (A′)′ = A.",
  "q1r":"On the board: A = {ra} and B = {rb}. Write A and B in set-builder form and find A ∩ B.",
  "s1r":"A ∩ B = {ri}: the elements in both sets ({X} of them)",
  "q1s":"On the board: n({s}) = {ns}, n({b}) = {nb} and {s} ⊆ {b}. Find n({s} ∩ {b}), n({s} ∪ {b}) and the number of subsets of {s}.",
  "q1c":"On the board: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. Find n(A′), n(B′) and n(A′ ∩ B′).",
  "q5":"Write {s} in roster form. How many elements does it have? Is ｛x ∈ ℕ : x < 1｝ empty, finite or infinite?",
  "s5a":"Roster form: {r}, so it has {n} elements.",
  "s5b":"No natural number is less than 1, so ｛x ∈ ℕ : x < 1｝ = ∅, the empty set (finite, with 0 elements).",
  "a5":"{n} elements; the second set is ∅",
  "q6":"A = {A}. How many subsets does A have, and how many of them are proper subsets?",
  "s6b":"Every subset except A itself is a proper subset: {n}",
  "a6":"{n} subsets, {m} proper subsets",
  "q7":"In a group of {U} people, {a} like tea (A), {b} like coffee (B) and {x} like both. Find n(A′) and n(A′ ∩ B′), the number who like neither.",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"Sets & Venn Diagrams",
  "fsub":"U = everyone counted; A ∩ B = in both sets; A ∪ B = in at least one; neither = U − n(A ∪ B); only A = n(A) − n(A ∩ B)",
  "idea":"Adding n(A) and n(B) counts the overlap twice, so we subtract it once. A Venn diagram shows every region at a glance.",
  "p.U":"U: total","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): in both",
  "ex.sport":"🏏 Cricket and football players","ex.drinks":"☕ Tea and coffee survey","ex.clubs":"🔬 School clubs","ex.library":"📚 Library readers",
  "sport.a":"cricket","sport.b":"football","sport.u":"students","drinks.a":"tea","drinks.b":"coffee","drinks.u":"people",
  "clubs.a":"science club","clubs.b":"art club","clubs.u":"students","library.a":"stories","library.b":"science books","library.u":"members",
  "v.U":"total U","v.oa":"only A","v.ob":"only B","v.ne":"neither",
  "t1":"Only A = {A} − {X} = {oa}; only B = {B} − {X} = {ob}; both = {X}.",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}. The {X} in the middle were counted twice, so we take them away once.",
  "t3":"Neither = {U} − {u} = {n}. Check: {oa} + {X} + {ob} + {n} = {U}.",
  "t3adj":"With these totals n(A ∩ B) must be between {lo} and {hi}, so the board uses {X}. Neither = {U} − {u} = {n}.",
  "t4.sport":"Ask: how many play exactly one of the two games? ({e})",
  "t4.drinks":"Ask: what percent drink at least one of the two? ({pc} %)",
  "t4.clubs":"Real life: the {X} students in both clubs need a timetable where the two meetings do not clash.",
  "t4.library":"Ask: a member is picked at random. What is the chance they read both? ({X} out of {U})",
  "q1":"On the board: {U} in all, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. Find n(A ∪ B), the number in neither set, and the number in only A.",
  "s1b":"Neither = {U} − {u} = {n}","s1c":"Only A = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, neither = {n}, only A = {oa}",
  "q2":"In a class of {U} students, {a} like maths, {b} like science and {x} like both. How many like neither?",
  "a2":"{n} students",
  "q3":"n(A) = {a}, n(B) = {b} and n(A ∪ B) = {u}. Find n(A ∩ B).",
  "q4":"In a survey of {U} families, {a} read newspaper A, {b} read newspaper B and {n} read neither. How many read both?",
  "s4a":"At least one: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} families",
  "und.U":"U = {u} + {n} (neither) = {U}",
  "c.oa":"only A","c.ob":"only B","c.ne":"neither","c.adj":"n(A ∩ B) adjusted to {v}"
 },
 es:{
   "sw.intro.sport1":"Cuenta {U} {u} en total. {A} juegan {a} (círculo azul A) y {B} juegan {b} (círculo rojo B); {X} está en <b>los dos</b>.","sw.intro.sportN":"Cuenta {U} {u} en total. {A} juegan {a} (círculo azul A) y {B} juegan {b} (círculo rojo B); {X} están en <b>los dos</b>.","sw.intro.drinks1":"Cuenta {U} {u} en total. {A} toman {a} (círculo azul A) y {B} toman {b} (círculo rojo B); {X} está en <b>los dos</b>.","sw.intro.drinksN":"Cuenta {U} {u} en total. {A} toman {a} (círculo azul A) y {B} toman {b} (círculo rojo B); {X} están en <b>los dos</b>.","sw.intro.clubs1":"Cuenta {U} {u} en total. {A} están en el {a} (círculo azul A) y {B} están en el {b} (círculo rojo B); {X} está en <b>los dos</b>.","sw.intro.clubsN":"Cuenta {U} {u} en total. {A} están en el {a} (círculo azul A) y {B} están en el {b} (círculo rojo B); {X} están en <b>los dos</b>.","sw.intro.library1":"Cuenta {U} {u} en total. {A} leen {a} (círculo azul A) y {B} leen {b} (círculo rojo B); {X} está en <b>los dos</b>.","sw.intro.libraryN":"Cuenta {U} {u} en total. {A} leen {a} (círculo azul A) y {B} leen {b} (círculo rojo B); {X} están en <b>los dos</b>.","sw.intro.other1":"Cuenta {U} {u} en total. A {A} les gusta {a} (círculo azul A) y a {B} les gusta {b} (círculo rojo B); {X} está en <b>los dos</b>.","sw.intro.otherN":"Cuenta {U} {u} en total. A {A} les gusta {a} (círculo azul A) y a {B} les gusta {b} (círculo rojo B); {X} están en <b>los dos</b>.","sw.idea":"Un <b>diagrama de Venn</b> dibuja cada grupo como un círculo dentro de una caja con todos; la parte común contiene a los que están en los dos. Si solo sumas los dos grupos, cuentas la parte común dos veces.","sw.adj":"Cuidado: con estos números \"los dos\" solo puede ir de {lo} a {hi} (ningún grupo puede ser mayor que el total), así que la pizarra usa {X}.","sw.only":"Solo {a}: {A} − {X} = {oa}. Solo {b}: {B} − {X} = {ob}. En al menos uno: {A} + {B} − {X} = <b>{un}</b>.","sw.neither0":"Ninguno: {U} − {un} = <b>{ne}</b>, así que todos están en al menos un círculo.","sw.neitherN":"Ninguno: {U} − {un} = <b>{ne}</b>, fuera de los dos círculos.","sw.emptyA":"El grupo A está vacío (sin elementos); se escribe ∅.","sw.list":"Numera el grupo de {a} 1, 2, 3 …: como <b>lista</b> entre llaves, A = {rA}; como <b>regla</b>, \"los números enteros del 1 al {A}\".","sw.listDots":"Numera el grupo de {a} 1, 2, 3 …: como <b>lista</b> entre llaves, A = {rA} (los puntos significan \"y así sucesivamente\"); como <b>regla</b>, \"los números enteros del 1 al {A}\".","sw.equal":"Aquí A y B tienen exactamente los mismos elementos, así que son <b>conjuntos iguales</b>.","sw.sub":"Los {ns} de {sm} también están en {bg}: {sm} es un <b>subconjunto</b> de {bg} (un grupo dentro de otro más grande).","sw.pow":"A tiene {pA} subgrupos (2 multiplicado por sí mismo {A} veces), contando el vacío.","sw.powBig":"A tiene tantos subgrupos como 2 multiplicado por sí mismo {A} veces: demasiados para escribirlos.","sw.comp":"El <b>complemento</b> (se escribe con una comilla, como A′) son todos los de la caja que no están en ese grupo. No {a}: {U} − {A} = {na}. No {b}: {U} − {B} = {nb}.","sw.try2":"Pruébalo: en esta vista la parte común es lo más grande posible. Mueve el control n(A) o n(B) y mira qué círculo queda dentro del otro.","sw.try":"Pruébalo: mueve el control \"en los dos\" y mira cómo crece el número dorado del medio mientras bajan los números \"solo\" azul y rojo.",
  "p.m":"vista del conjunto",
  "v.rel":"relación",
  "c.empty":"conjunto vacío",
  "t5.ros":"La forma de lista (tabular) enumera los elementos: A = {ra}. La forma por comprensión da la regla: A = {sa}. Las dos nombran el mismo conjunto.",
  "t6.ros":"A es finito: tiene {A} elementos. ℕ = ｛1, 2, 3, …｝ no termina nunca, así que es infinito. Un conjunto sin elementos es el conjunto vacío ∅. Aquí A ∩ B = {ri}.",
  "t5.sub":"{s} ⊆ {b}: todo elemento de {s} está también en {b}, así que n({s} ∩ {b}) = n({s}) = {ns}. El conjunto vacío ∅ es subconjunto de todo conjunto.",
  "t5.eq":"n(A) = n(B) = {A}, y A ⊆ B y B ⊆ A, así que A = B: los conjuntos iguales tienen exactamente los mismos elementos.",
  "t6.sub":"El conjunto potencia P(A) es el conjunto de todos los subconjuntos de A. Con n(A) = {A}, n(P(A)) = {pw} = {pa}. El conjunto universal U contiene todos los conjuntos del problema.",
  "t5.cmp":"Complemento: A′ = U − A es todo lo de U que no está en A: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}.",
  "t6.cmp":"Leyes de De Morgan: (A ∪ B)′ = A′ ∩ B′ tiene {n} elementos y (A ∩ B)′ = A′ ∪ B′ tiene {cx}. Además A ∪ A′ = U, A ∩ A′ = ∅ y (A′)′ = A.",
  "q1r":"En la pizarra: A = {ra} y B = {rb}. Escribe A y B por comprensión y halla A ∩ B.",
  "s1r":"A ∩ B = {ri}: los elementos de los dos conjuntos ({X} en total)",
  "q1s":"En la pizarra: n({s}) = {ns}, n({b}) = {nb} y {s} ⊆ {b}. Halla n({s} ∩ {b}), n({s} ∪ {b}) y el número de subconjuntos de {s}.",
  "q1c":"En la pizarra: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. Halla n(A′), n(B′) y n(A′ ∩ B′).",
  "q5":"Escribe {s} en forma de lista. ¿Cuántos elementos tiene? ¿｛x ∈ ℕ : x < 1｝ es vacío, finito o infinito?",
  "s5a":"En forma de lista: {r}, así que tiene {n} elementos.",
  "s5b":"Ningún número natural es menor que 1, así que ｛x ∈ ℕ : x < 1｝ = ∅, el conjunto vacío (finito, con 0 elementos).",
  "a5":"{n} elementos; el segundo conjunto es ∅",
  "q6":"A = {A}. ¿Cuántos subconjuntos tiene A y cuántos de ellos son subconjuntos propios?",
  "s6b":"Todo subconjunto menos el propio A es propio: {n}",
  "a6":"{n} subconjuntos, {m} subconjuntos propios",
  "q7":"En un grupo de {U} personas, a {a} les gusta el té (A), a {b} el café (B) y a {x} los dos. Halla n(A′) y n(A′ ∩ B′), los que no toman ninguno.",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"Conjuntos y diagramas de Venn",
  "fsub":"U = todos los contados; A ∩ B = en los dos conjuntos; A ∪ B = en al menos uno; ninguno = U − n(A ∪ B); solo A = n(A) − n(A ∩ B)",
  "idea":"Al sumar n(A) y n(B) la parte común se cuenta dos veces, así que se resta una vez. El diagrama de Venn muestra todas las regiones de un vistazo.",
  "p.U":"U: total","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): en los dos",
  "ex.sport":"🏏 Jugadores de críquet y fútbol","ex.drinks":"☕ Encuesta de té y café","ex.clubs":"🔬 Clubes escolares","ex.library":"📚 Lectores de la biblioteca",
  "sport.a":"críquet","sport.b":"fútbol","sport.u":"alumnos","drinks.a":"té","drinks.b":"café","drinks.u":"personas",
  "clubs.a":"club de ciencias","clubs.b":"club de arte","clubs.u":"alumnos","library.a":"cuentos","library.b":"libros de ciencia","library.u":"socios",
  "v.U":"total U","v.oa":"solo A","v.ob":"solo B","v.ne":"ninguno",
  "t1":"Solo A = {A} − {X} = {oa}; solo B = {B} − {X} = {ob}; los dos = {X}.",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}. Los {X} del centro se contaron dos veces, así que se restan una vez.",
  "t3":"Ninguno = {U} − {u} = {n}. Comprueba: {oa} + {X} + {ob} + {n} = {U}.",
  "t3adj":"Con estos totales n(A ∩ B) debe estar entre {lo} y {hi}, así que la pizarra usa {X}. Ninguno = {U} − {u} = {n}.",
  "t4.sport":"Pregunta: ¿cuántos juegan exactamente uno de los dos deportes? ({e})",
  "t4.drinks":"Pregunta: ¿qué porcentaje toma al menos una de las dos bebidas? ({pc} %)",
  "t4.clubs":"En la vida real: los {X} alumnos de los dos clubes necesitan un horario en el que las reuniones no coincidan.",
  "t4.library":"Pregunta: se elige un socio al azar. ¿Qué probabilidad hay de que lea las dos cosas? ({X} de {U})",
  "q1":"En la pizarra: {U} en total, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. Halla n(A ∪ B), cuántos no están en ningún conjunto y cuántos están solo en A.",
  "s1b":"Ninguno = {U} − {u} = {n}","s1c":"Solo A = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, ninguno = {n}, solo A = {oa}",
  "q2":"En una clase de {U} alumnos, a {a} les gustan las matemáticas, a {b} las ciencias y a {x} las dos. ¿A cuántos no les gusta ninguna?",
  "a2":"{n} alumnos",
  "q3":"n(A) = {a}, n(B) = {b} y n(A ∪ B) = {u}. Halla n(A ∩ B).",
  "q4":"En una encuesta a {U} familias, {a} leen el periódico A, {b} leen el periódico B y {n} no leen ninguno. ¿Cuántas leen los dos?",
  "s4a":"Al menos uno: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} familias",
  "und.U":"U = {u} + {n} (ninguno) = {U}",
  "c.oa":"solo A","c.ob":"solo B","c.ne":"ninguno","c.adj":"n(A ∩ B) ajustado a {v}"
 },
 hi:{
   "sw.intro.sport1":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.sportN":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.drinks1":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.drinksN":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.clubs1":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.clubsN":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.library1":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.libraryN":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.other1":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.intro.otherN":"कुल {U} {u} गिनिए। नीला घेरा A ({a}): {A}; लाल घेरा B ({b}): {B}; <b>दोनों में</b>: {X}।","sw.idea":"<b>वेन आरेख</b> हर समूह को सब लोगों वाले डिब्बे के अंदर एक घेरे की तरह दिखाता है; दोनों घेरों का साझा भाग उन्हें रखता है जो दोनों में हैं। दोनों समूहों को सीधे जोड़ने पर साझा भाग दो बार गिना जाता है।","sw.adj":"ध्यान दें: इन संख्याओं के साथ \"दोनों में\" केवल {lo} से {hi} तक हो सकता है (कोई समूह कुल से बड़ा नहीं हो सकता), इसलिए बोर्ड {X} लेता है।","sw.only":"केवल {a}: {A} − {X} = {oa}। केवल {b}: {B} − {X} = {ob}। कम से कम एक में: {A} + {B} − {X} = <b>{un}</b>।","sw.neither0":"किसी में नहीं: {U} − {un} = <b>{ne}</b>, यानी हर कोई कम से कम एक घेरे में है।","sw.neitherN":"किसी में नहीं: {U} − {un} = <b>{ne}</b>, दोनों घेरों के बाहर।","sw.emptyA":"समूह A खाली है (कोई सदस्य नहीं), इसे ∅ लिखते हैं।","sw.list":"{a} वाले समूह को 1, 2, 3 … क्रमांक दीजिए: कोष्ठक में <b>सूची</b> की तरह, A = {rA}; <b>नियम</b> की तरह, \"1 से {A} तक की पूर्ण संख्याएँ\"।","sw.listDots":"{a} वाले समूह को 1, 2, 3 … क्रमांक दीजिए: कोष्ठक में <b>सूची</b> की तरह, A = {rA} (बिंदुओं का मतलब है \"इसी तरह आगे\"); <b>नियम</b> की तरह, \"1 से {A} तक की पूर्ण संख्याएँ\"।","sw.equal":"यहाँ A और B के सदस्य बिल्कुल एक जैसे हैं, इसलिए वे <b>समान समुच्चय</b> हैं।","sw.sub":"{sm} के सभी {ns} सदस्य {bg} में भी हैं: {sm}, {bg} का <b>उपसमुच्चय</b> है (बड़े समूह के अंदर एक समूह)।","sw.pow":"A के {pA} उपसमूह हैं (2 को खुद से {A} बार गुणा करके), खाली समूह गिनकर।","sw.powBig":"A के उपसमूहों की संख्या 2 को खुद से {A} बार गुणा करने जितनी है: लिखने के लिए बहुत ज़्यादा।","sw.comp":"<b>पूरक</b> (डैश से लिखा जाता है, जैसे A′) डिब्बे के वे सब हैं जो उस समूह में नहीं हैं। {a} नहीं: {U} − {A} = {na}। {b} नहीं: {U} − {B} = {nb}।","sw.try2":"करके देखिए: इस रूप में साझा भाग जितना हो सके उतना बड़ा है। n(A) या n(B) स्लाइडर खिसकाइए और देखिए कौन-सा घेरा दूसरे के अंदर बैठता है।","sw.try":"करके देखिए: \"दोनों में\" वाला स्लाइडर खिसकाइए और बीच की सुनहरी संख्या को बढ़ते, जबकि नीली और लाल \"केवल\" संख्याओं को घटते देखिए।",
  "p.m":"समुच्चय का रूप",
  "v.rel":"संबंध",
  "c.empty":"रिक्त समुच्चय",
  "t5.ros":"सूची रूप (रोस्टर) अवयवों को गिनाता है: A = {ra}। समुच्चय निर्माण रूप नियम बताता है: A = {sa}। दोनों एक ही समुच्चय हैं।",
  "t6.ros":"A परिमित है: इसमें {A} अवयव हैं। ℕ = ｛1, 2, 3, …｝ कभी समाप्त नहीं होता, इसलिए यह अपरिमित है। बिना अवयव वाला समुच्चय रिक्त समुच्चय ∅ है। यहाँ A ∩ B = {ri}।",
  "t5.sub":"{s} ⊆ {b}: {s} का हर अवयव {b} में भी है, इसलिए n({s} ∩ {b}) = n({s}) = {ns}। रिक्त समुच्चय ∅ हर समुच्चय का उपसमुच्चय है।",
  "t5.eq":"n(A) = n(B) = {A}, और A ⊆ B तथा B ⊆ A, इसलिए A = B: समान समुच्चयों में ठीक वही अवयव होते हैं।",
  "t6.sub":"घात समुच्चय P(A), A के सभी उपसमुच्चयों का समुच्चय है। n(A) = {A} हो तो n(P(A)) = {pw} = {pa}। सार्वत्रिक समुच्चय U में प्रश्न के सभी समुच्चय होते हैं।",
  "t5.cmp":"पूरक: A′ = U − A में U के वे सब अवयव हैं जो A में नहीं हैं: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}।",
  "t6.cmp":"डी मॉर्गन के नियम: (A ∪ B)′ = A′ ∩ B′ में {n} अवयव और (A ∩ B)′ = A′ ∪ B′ में {cx} अवयव। साथ ही A ∪ A′ = U, A ∩ A′ = ∅ और (A′)′ = A।",
  "q1r":"बोर्ड पर: A = {ra} और B = {rb}। A और B को समुच्चय निर्माण रूप में लिखिए और A ∩ B ज्ञात कीजिए।",
  "s1r":"A ∩ B = {ri}: दोनों समुच्चयों में आने वाले अवयव ({X})",
  "q1s":"बोर्ड पर: n({s}) = {ns}, n({b}) = {nb} और {s} ⊆ {b}। n({s} ∩ {b}), n({s} ∪ {b}) और {s} के उपसमुच्चयों की संख्या ज्ञात कीजिए।",
  "q1c":"बोर्ड पर: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}। n(A′), n(B′) और n(A′ ∩ B′) ज्ञात कीजिए।",
  "q5":"{s} को सूची रूप में लिखिए। इसमें कितने अवयव हैं? क्या ｛x ∈ ℕ : x < 1｝ रिक्त, परिमित या अपरिमित है?",
  "s5a":"सूची रूप: {r}, इसलिए इसमें {n} अवयव हैं।",
  "s5b":"कोई भी प्राकृत संख्या 1 से छोटी नहीं है, इसलिए ｛x ∈ ℕ : x < 1｝ = ∅, रिक्त समुच्चय (परिमित, 0 अवयव)।",
  "a5":"{n} अवयव; दूसरा समुच्चय ∅ है",
  "q6":"A = {A}। A के कितने उपसमुच्चय हैं, और उनमें से कितने उचित उपसमुच्चय हैं?",
  "s6b":"A को छोड़कर हर उपसमुच्चय उचित उपसमुच्चय है: {n}",
  "a6":"{n} उपसमुच्चय, {m} उचित उपसमुच्चय",
  "q7":"{U} लोगों के समूह में {a} को चाय (A), {b} को कॉफ़ी (B) और {x} को दोनों पसंद हैं। n(A′) और n(A′ ∩ B′), यानी दोनों में से कुछ भी पसंद न करने वाले, ज्ञात कीजिए।",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"समुच्चय और वेन आरेख",
  "fsub":"U = सभी गिने गए; A ∩ B = दोनों समुच्चयों में; A ∪ B = कम से कम एक में; किसी में नहीं = U − n(A ∪ B); केवल A = n(A) − n(A ∩ B)",
  "idea":"n(A) और n(B) जोड़ने पर साझा भाग दो बार गिना जाता है, इसलिए उसे एक बार घटाते हैं। वेन आरेख हर भाग एक साथ दिखाता है।",
  "p.U":"U: कुल","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): दोनों में",
  "ex.sport":"🏏 क्रिकेट और फुटबॉल खिलाड़ी","ex.drinks":"☕ चाय और कॉफ़ी का सर्वेक्षण","ex.clubs":"🔬 स्कूल के क्लब","ex.library":"📚 पुस्तकालय के पाठक",
  "sport.a":"क्रिकेट","sport.b":"फुटबॉल","sport.u":"छात्र","drinks.a":"चाय","drinks.b":"कॉफ़ी","drinks.u":"लोग",
  "clubs.a":"विज्ञान क्लब","clubs.b":"कला क्लब","clubs.u":"छात्र","library.a":"कहानियाँ","library.b":"विज्ञान की किताबें","library.u":"सदस्य",
  "v.U":"कुल U","v.oa":"केवल A","v.ob":"केवल B","v.ne":"किसी में नहीं",
  "t1":"केवल A = {A} − {X} = {oa}; केवल B = {B} − {X} = {ob}; दोनों = {X}।",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}। बीच वाले {X} दो बार गिने गए थे, इसलिए उन्हें एक बार घटाते हैं।",
  "t3":"किसी में नहीं = {U} − {u} = {n}। जाँच: {oa} + {X} + {ob} + {n} = {U}।",
  "t3adj":"इन कुल संख्याओं के साथ n(A ∩ B) को {lo} और {hi} के बीच होना चाहिए, इसलिए बोर्ड {X} लेता है। किसी में नहीं = {U} − {u} = {n}।",
  "t4.sport":"पूछिए: ठीक एक ही खेल कितने छात्र खेलते हैं? ({e})",
  "t4.drinks":"पूछिए: कितने प्रतिशत लोग दोनों में से कम से कम एक पीते हैं? ({pc} %)",
  "t4.clubs":"वास्तविक जीवन: दोनों क्लबों वाले {X} छात्रों के लिए ऐसी समय-सारणी चाहिए जिसमें दोनों बैठकें एक साथ न हों।",
  "t4.library":"पूछिए: एक सदस्य यादृच्छिक चुना गया। उसके दोनों पढ़ने की प्रायिकता क्या है? ({U} में से {X})",
  "q1":"बोर्ड पर: कुल {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}। n(A ∪ B), किसी भी समुच्चय में न होने वालों की संख्या और केवल A वालों की संख्या ज्ञात कीजिए।",
  "s1b":"किसी में नहीं = {U} − {u} = {n}","s1c":"केवल A = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, किसी में नहीं = {n}, केवल A = {oa}",
  "q2":"{U} छात्रों की कक्षा में {a} को गणित, {b} को विज्ञान और {x} को दोनों पसंद हैं। कितनों को दोनों में से कोई पसंद नहीं?",
  "a2":"{n} छात्र",
  "q3":"n(A) = {a}, n(B) = {b} और n(A ∪ B) = {u}। n(A ∩ B) ज्ञात कीजिए।",
  "q4":"{U} परिवारों के सर्वेक्षण में {a} अख़बार A, {b} अख़बार B पढ़ते हैं और {n} कोई नहीं पढ़ते। कितने दोनों पढ़ते हैं?",
  "s4a":"कम से कम एक: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} परिवार",
  "und.U":"U = {u} + {n} (किसी में नहीं) = {U}",
  "c.oa":"केवल A","c.ob":"केवल B","c.ne":"किसी में नहीं","c.adj":"n(A ∩ B) को {v} किया गया"
 },
 te:{
   "sw.intro.sport1":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.sportN":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.drinks1":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.drinksN":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.clubs1":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.clubsN":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.library1":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.libraryN":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.other1":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.intro.otherN":"లెక్కించండి: మొత్తం {U} {u}. నీలి వృత్తం A ({a}): {A}; ఎరుపు వృత్తం B ({b}): {B}; <b>రెండింటిలోనూ</b>: {X}.","sw.idea":"<b>వెన్ చిత్రం</b> ప్రతి గుంపును అందరూ ఉన్న పెట్టె లోపల ఒక వృత్తంగా గీస్తుంది; రెండు వృత్తాలు కలిసే భాగంలో రెండింటిలోనూ ఉన్నవారు ఉంటారు. రెండు గుంపులను నేరుగా కలిపితే ఆ ఉమ్మడి భాగం రెండుసార్లు లెక్కకు వస్తుంది.","sw.adj":"జాగ్రత్త: ఈ సంఖ్యలతో \"రెండింటిలోనూ\" {lo} నుంచి {hi} వరకు మాత్రమే ఉండగలదు (ఏ గుంపూ మొత్తం కంటే పెద్దది కాదు), కాబట్టి బోర్డు {X} తీసుకుంటుంది.","sw.only":"{a} మాత్రమే: {A} − {X} = {oa}. {b} మాత్రమే: {B} − {X} = {ob}. కనీసం ఒకదానిలో: {A} + {B} − {X} = <b>{un}</b>.","sw.neither0":"దేనిలోనూ లేనివారు: {U} − {un} = <b>{ne}</b>, అంటే ప్రతి ఒక్కరూ కనీసం ఒక వృత్తంలో ఉన్నారు.","sw.neitherN":"దేనిలోనూ లేనివారు: {U} − {un} = <b>{ne}</b>, రెండు వృత్తాల బయట.","sw.emptyA":"గుంపు A ఖాళీ (సభ్యులు లేరు), దాన్ని ∅ అని రాస్తాం.","sw.list":"{a} గుంపు సభ్యులకు 1, 2, 3 … అని సంఖ్యలు ఇవ్వండి: కుండలీకరణాల్లో <b>జాబితా</b>గా, A = {rA}; <b>నియమం</b>గా, \"1 నుంచి {A} వరకు పూర్ణ సంఖ్యలు\".","sw.listDots":"{a} గుంపు సభ్యులకు 1, 2, 3 … అని సంఖ్యలు ఇవ్వండి: కుండలీకరణాల్లో <b>జాబితా</b>గా, A = {rA} (చుక్కలు అంటే \"ఇలాగే కొనసాగుతుంది\"); <b>నియమం</b>గా, \"1 నుంచి {A} వరకు పూర్ణ సంఖ్యలు\".","sw.equal":"ఇక్కడ A, B లకు సరిగ్గా ఒకే సభ్యులు ఉన్నారు, కాబట్టి అవి <b>సమాన సమితులు</b>.","sw.sub":"{sm} లోని మొత్తం {ns} మంది {bg} లో కూడా ఉన్నారు: {sm}, {bg} కి <b>ఉపసమితి</b> (పెద్ద గుంపు లోపల ఒక గుంపు).","sw.pow":"A కి {pA} ఉపగుంపులు ఉన్నాయి (2 ను దానితోనే {A} సార్లు గుణిస్తే), ఖాళీ గుంపుతో కలిపి.","sw.powBig":"A ఉపగుంపుల సంఖ్య 2 ను దానితోనే {A} సార్లు గుణించినంత: రాయడానికి చాలా ఎక్కువ.","sw.comp":"<b>పూరక సమితి</b> (A′ లాగా డాష్‌తో రాస్తాం) అంటే పెట్టెలో ఆ గుంపులో లేనివారందరూ. {a} కానివారు: {U} − {A} = {na}. {b} కానివారు: {U} − {B} = {nb}.","sw.try2":"ప్రయత్నించండి: ఈ రూపంలో ఉమ్మడి భాగం సాధ్యమైనంత పెద్దది. n(A) లేదా n(B) స్లైడర్‌ను కదిలించి, ఏ వృత్తం మరోదాని లోపల కూర్చుంటుందో చూడండి.","sw.try":"ప్రయత్నించండి: \"రెండింటిలో\" స్లైడర్‌ను కదిలించి, మధ్యలోని బంగారు సంఖ్య పెరుగుతుంటే నీలి, ఎరుపు \"మాత్రమే\" సంఖ్యలు తగ్గడం చూడండి.",
  "p.m":"సమితి రూపం",
  "v.rel":"సంబంధం",
  "c.empty":"శూన్య సమితి",
  "t5.ros":"జాబితా రూపం మూలకాలను వరుసగా రాస్తుంది: A = {ra}. సమితి నిర్మాణ రూపం నియమాన్ని చెబుతుంది: A = {sa}. రెండూ ఒకే సమితి.",
  "t6.ros":"A పరిమిత సమితి: దానిలో {A} మూలకాలు ఉన్నాయి. ℕ = ｛1, 2, 3, …｝ ఎప్పటికీ ముగియదు, కనుక అది అపరిమిత సమితి. మూలకాలు లేని సమితి శూన్య సమితి ∅. ఇక్కడ A ∩ B = {ri}.",
  "t5.sub":"{s} ⊆ {b}: {s}లోని ప్రతి మూలకం {b}లో కూడా ఉంది, కనుక n({s} ∩ {b}) = n({s}) = {ns}. శూన్య సమితి ∅ ప్రతి సమితికీ ఉపసమితి.",
  "t5.eq":"n(A) = n(B) = {A}, A ⊆ B మరియు B ⊆ A, కనుక A = B: సమాన సమితులలో సరిగ్గా అవే మూలకాలు ఉంటాయి.",
  "t6.sub":"ఘాత సమితి P(A) అంటే A యొక్క అన్ని ఉపసమితుల సమితి. n(A) = {A} అయితే n(P(A)) = {pw} = {pa}. విశ్వ సమితి U లో ప్రశ్నలోని అన్ని సమితులు ఉంటాయి.",
  "t5.cmp":"పూరక సమితి: A′ = U − A లో Aలో లేని U మూలకాలన్నీ ఉంటాయి: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}.",
  "t6.cmp":"డి మోర్గాన్ నియమాలు: (A ∪ B)′ = A′ ∩ B′ లో {n} మూలకాలు, (A ∩ B)′ = A′ ∪ B′ లో {cx} మూలకాలు. అలాగే A ∪ A′ = U, A ∩ A′ = ∅, (A′)′ = A.",
  "q1r":"బోర్డుపై: A = {ra}, B = {rb}. A, B లను సమితి నిర్మాణ రూపంలో రాసి A ∩ B కనుగొనండి.",
  "s1r":"A ∩ B = {ri}: రెండు సమితులలో ఉన్న మూలకాలు ({X})",
  "q1s":"బోర్డుపై: n({s}) = {ns}, n({b}) = {nb}, {s} ⊆ {b}. n({s} ∩ {b}), n({s} ∪ {b}), {s} యొక్క ఉపసమితుల సంఖ్య కనుగొనండి.",
  "q1c":"బోర్డుపై: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A′), n(B′), n(A′ ∩ B′) కనుగొనండి.",
  "q5":"{s} ను జాబితా రూపంలో రాయండి. దానిలో ఎన్ని మూలకాలు ఉన్నాయి? ｛x ∈ ℕ : x < 1｝ శూన్యమా, పరిమితమా, అపరిమితమా?",
  "s5a":"జాబితా రూపం: {r}, కనుక దానిలో {n} మూలకాలు ఉన్నాయి.",
  "s5b":"1 కంటే చిన్న సహజ సంఖ్య లేదు, కనుక ｛x ∈ ℕ : x < 1｝ = ∅, శూన్య సమితి (పరిమితం, 0 మూలకాలు).",
  "a5":"{n} మూలకాలు; రెండో సమితి ∅",
  "q6":"A = {A}. A కి ఎన్ని ఉపసమితులు ఉన్నాయి, వాటిలో ఎన్ని సముచిత ఉపసమితులు?",
  "s6b":"A తప్ప మిగిలిన ప్రతి ఉపసమితి సముచిత ఉపసమితి: {n}",
  "a6":"{n} ఉపసమితులు, {m} సముచిత ఉపసమితులు",
  "q7":"{U} మంది సమూహంలో {a} మందికి టీ (A), {b} మందికి కాఫీ (B), {x} మందికి రెండూ ఇష్టం. n(A′), n(A′ ∩ B′) (ఏదీ ఇష్టం లేనివారు) కనుగొనండి.",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"సమితులు, వెన్ చిత్రాలు",
  "fsub":"U = లెక్కించిన అందరూ; A ∩ B = రెండు సమితులలో; A ∪ B = కనీసం ఒక దానిలో; ఏదీ కాని వారు = U − n(A ∪ B); A మాత్రమే = n(A) − n(A ∩ B)",
  "idea":"n(A), n(B) కలిపితే ఉమ్మడి భాగం రెండుసార్లు లెక్కకు వస్తుంది, అందుకే ఒకసారి తీసివేస్తాం. వెన్ చిత్రం అన్ని భాగాలను ఒకేసారి చూపిస్తుంది.",
  "p.U":"U: మొత్తం","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): రెండింటిలో",
  "ex.sport":"🏏 క్రికెట్, ఫుట్‌బాల్ ఆటగాళ్లు","ex.drinks":"☕ టీ, కాఫీ సర్వే","ex.clubs":"🔬 పాఠశాల క్లబ్‌లు","ex.library":"📚 గ్రంథాలయ పాఠకులు",
  "sport.a":"క్రికెట్","sport.b":"ఫుట్‌బాల్","sport.u":"విద్యార్థులు","drinks.a":"టీ","drinks.b":"కాఫీ","drinks.u":"మంది",
  "clubs.a":"సైన్స్ క్లబ్","clubs.b":"ఆర్ట్ క్లబ్","clubs.u":"విద్యార్థులు","library.a":"కథలు","library.b":"విజ్ఞాన పుస్తకాలు","library.u":"సభ్యులు",
  "v.U":"మొత్తం U","v.oa":"A మాత్రమే","v.ob":"B మాత్రమే","v.ne":"దేనిలోనూ లేనివారు",
  "t1":"A మాత్రమే = {A} − {X} = {oa}; B మాత్రమే = {B} − {X} = {ob}; రెండూ = {X}.",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}. మధ్యలోని {X} రెండుసార్లు లెక్కించబడ్డారు, అందుకే ఒకసారి తీసివేస్తాం.",
  "t3":"దేనిలోనూ లేనివారు = {U} − {u} = {n}. సరిచూడండి: {oa} + {X} + {ob} + {n} = {U}.",
  "t3adj":"ఈ మొత్తాలతో n(A ∩ B) {lo}, {hi} మధ్య ఉండాలి, అందుకే బోర్డు {X} తీసుకుంటుంది. దేనిలోనూ లేనివారు = {U} − {u} = {n}.",
  "t4.sport":"అడగండి: సరిగ్గా ఒక ఆట మాత్రమే ఆడేవారు ఎంతమంది? ({e})",
  "t4.drinks":"అడగండి: రెండింటిలో కనీసం ఒకటి తాగేవారు ఎంత శాతం? ({pc} %)",
  "t4.clubs":"నిజ జీవితంలో: రెండు క్లబ్‌లలో ఉన్న {X} మందికి రెండు సమావేశాలు ఒకేసారి రాని కాలపట్టిక కావాలి.",
  "t4.library":"అడగండి: ఒక సభ్యుణ్ణి యాదృచ్ఛికంగా ఎంచుకుంటే, వారు రెండూ చదివే సంభావ్యత ఎంత? ({U}లో {X})",
  "q1":"బోర్డుపై: మొత్తం {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A ∪ B), ఏ సమితిలోనూ లేనివారి సంఖ్య, A మాత్రమే ఉన్నవారి సంఖ్య కనుగొనండి.",
  "s1b":"దేనిలోనూ లేనివారు = {U} − {u} = {n}","s1c":"A మాత్రమే = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, దేనిలోనూ లేనివారు = {n}, A మాత్రమే = {oa}",
  "q2":"{U} మంది విద్యార్థుల తరగతిలో {a} మందికి గణితం, {b} మందికి సైన్స్, {x} మందికి రెండూ ఇష్టం. ఏదీ ఇష్టం లేనివారు ఎంతమంది?",
  "a2":"{n} మంది విద్యార్థులు",
  "q3":"n(A) = {a}, n(B) = {b}, n(A ∪ B) = {u}. n(A ∩ B) కనుగొనండి.",
  "q4":"{U} కుటుంబాల సర్వేలో {a} కుటుంబాలు పత్రిక A, {b} పత్రిక B చదువుతాయి, {n} ఏదీ చదవవు. రెండూ చదివేవి ఎన్ని?",
  "s4a":"కనీసం ఒకటి: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} కుటుంబాలు",
  "und.U":"U = {u} + {n} (దేనిలోనూ లేనివారు) = {U}",
  "c.oa":"A మాత్రమే","c.ob":"B మాత్రమే","c.ne":"ఏదీ కాదు","c.adj":"n(A ∩ B)ని {v}గా మార్చాం"
 },
 ta:{
   "sw.intro.sport1":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.sportN":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.drinks1":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.drinksN":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.clubs1":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.clubsN":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.library1":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.libraryN":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.other1":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.intro.otherN":"எண்ணுங்கள்: மொத்தம் {U} {u}. நீல வட்டம் A ({a}): {A}; சிவப்பு வட்டம் B ({b}): {B}; <b>இரண்டிலும்</b>: {X}.","sw.idea":"<b>வென் படம்</b> ஒவ்வொரு குழுவையும் அனைவரும் உள்ள பெட்டிக்குள் ஒரு வட்டமாக வரைகிறது; இரண்டு வட்டங்களும் சேரும் பகுதியில் இரண்டிலும் உள்ளவர்கள் இருப்பார்கள். இரண்டு குழுக்களையும் நேரடியாகக் கூட்டினால் அந்தப் பொதுப் பகுதி இருமுறை எண்ணப்படும்.","sw.adj":"கவனம்: இந்த எண்களுடன் \"இரண்டிலும்\" {lo} முதல் {hi} வரை மட்டுமே இருக்க முடியும் (எந்தக் குழுவும் மொத்தத்தை விடப் பெரிதாக இருக்க முடியாது), எனவே பலகை {X} எடுத்துக்கொள்கிறது.","sw.only":"{a} மட்டும்: {A} − {X} = {oa}. {b} மட்டும்: {B} − {X} = {ob}. குறைந்தது ஒன்றில்: {A} + {B} − {X} = <b>{un}</b>.","sw.neither0":"எதிலும் இல்லாதவர்: {U} − {un} = <b>{ne}</b>, அதாவது ஒவ்வொருவரும் குறைந்தது ஒரு வட்டத்தில் உள்ளனர்.","sw.neitherN":"எதிலும் இல்லாதவர்: {U} − {un} = <b>{ne}</b>, இரண்டு வட்டங்களுக்கும் வெளியே.","sw.emptyA":"குழு A காலி (உறுப்பினர் இல்லை), அதை ∅ என எழுதுகிறோம்.","sw.list":"{a} குழு உறுப்பினர்களுக்கு 1, 2, 3 … என எண் இடுங்கள்: அடைப்புக்குறிக்குள் <b>பட்டியலாக</b>, A = {rA}; <b>விதியாக</b>, \"1 முதல் {A} வரையிலான முழு எண்கள்\".","sw.listDots":"{a} குழு உறுப்பினர்களுக்கு 1, 2, 3 … என எண் இடுங்கள்: அடைப்புக்குறிக்குள் <b>பட்டியலாக</b>, A = {rA} (புள்ளிகள் என்றால் \"இப்படியே தொடரும்\"); <b>விதியாக</b>, \"1 முதல் {A} வரையிலான முழு எண்கள்\".","sw.equal":"இங்கே A, B இரண்டிலும் சரியாக ஒரே உறுப்பினர்கள் உள்ளனர், எனவே அவை <b>சம கணங்கள்</b>.","sw.sub":"{sm} இல் உள்ள {ns} பேரும் {bg} இலும் உள்ளனர்: {sm}, {bg} இன் <b>உட்கணம்</b> (பெரிய குழுவுக்குள் ஒரு குழு).","sw.pow":"A க்கு {pA} உட்குழுக்கள் உள்ளன (2 ஐ அதனாலேயே {A} முறை பெருக்கினால்), காலிக் குழுவையும் சேர்த்து.","sw.powBig":"A இன் உட்குழுக்களின் எண்ணிக்கை 2 ஐ அதனாலேயே {A} முறை பெருக்கிய அளவு: எழுத முடியாத அளவு அதிகம்.","sw.comp":"<b>நிரப்புக் கணம்</b> (A′ போலக் கோடிட்டு எழுதப்படுகிறது) என்பது பெட்டியில் அந்தக் குழுவில் இல்லாத அனைவரும். {a} அல்லாதவர்: {U} − {A} = {na}. {b} அல்லாதவர்: {U} − {B} = {nb}.","sw.try2":"முயன்று பாருங்கள்: இந்த வடிவில் பொதுப் பகுதி முடிந்த அளவு பெரியது. n(A) அல்லது n(B) நகர்த்தியை நகர்த்தி, எந்த வட்டம் மற்றதற்குள் அமர்கிறது என்று பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: \"இரண்டிலும்\" நகர்த்தியை நகர்த்தி, நடுவிலுள்ள தங்க எண் வளரும்போது நீல, சிவப்பு \"மட்டும்\" எண்கள் குறைவதைப் பாருங்கள்.",
  "p.m":"கண வடிவம்",
  "v.rel":"தொடர்பு",
  "c.empty":"வெற்றுக் கணம்",
  "t5.ros":"பட்டியல் முறை உறுப்புகளை வரிசையாக எழுதுகிறது: A = {ra}. கணக் கட்டமைப்பு முறை விதியைச் சொல்கிறது: A = {sa}. இரண்டும் ஒரே கணம்.",
  "t6.ros":"A முடிவுறு கணம்: அதில் {A} உறுப்புகள் உள்ளன. ℕ = ｛1, 2, 3, …｝ முடிவதில்லை, எனவே அது முடிவுறாக் கணம். உறுப்பு இல்லாத கணம் வெற்றுக் கணம் ∅. இங்கே A ∩ B = {ri}.",
  "t5.sub":"{s} ⊆ {b}: {s}-இன் ஒவ்வொரு உறுப்பும் {b}-யிலும் உள்ளது, எனவே n({s} ∩ {b}) = n({s}) = {ns}. வெற்றுக் கணம் ∅ ஒவ்வொரு கணத்துக்கும் உட்கணம்.",
  "t5.eq":"n(A) = n(B) = {A}, A ⊆ B மற்றும் B ⊆ A, எனவே A = B: சம கணங்களில் அதே உறுப்புகள் மட்டுமே இருக்கும்.",
  "t6.sub":"அடுக்குக் கணம் P(A) என்பது A-இன் எல்லா உட்கணங்களின் கணம். n(A) = {A} எனில் n(P(A)) = {pw} = {pa}. அனைத்துக் கணம் U கேள்வியின் எல்லாக் கணங்களையும் கொண்டது.",
  "t5.cmp":"நிரப்புக் கணம்: A′ = U − A என்பது A-இல் இல்லாத U-இன் எல்லா உறுப்புகளும்: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}.",
  "t6.cmp":"டி மார்கன் விதிகள்: (A ∪ B)′ = A′ ∩ B′ இல் {n} உறுப்புகள், (A ∩ B)′ = A′ ∪ B′ இல் {cx} உறுப்புகள். மேலும் A ∪ A′ = U, A ∩ A′ = ∅, (A′)′ = A.",
  "q1r":"பலகையில்: A = {ra}, B = {rb}. A, B-ஐக் கணக் கட்டமைப்பு முறையில் எழுதி A ∩ B காண்க.",
  "s1r":"A ∩ B = {ri}: இரு கணங்களிலும் உள்ள உறுப்புகள் ({X})",
  "q1s":"பலகையில்: n({s}) = {ns}, n({b}) = {nb}, {s} ⊆ {b}. n({s} ∩ {b}), n({s} ∪ {b}), {s}-இன் உட்கணங்களின் எண்ணிக்கை காண்க.",
  "q1c":"பலகையில்: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A′), n(B′), n(A′ ∩ B′) காண்க.",
  "q5":"{s}-ஐப் பட்டியல் முறையில் எழுதுக. அதில் எத்தனை உறுப்புகள்? ｛x ∈ ℕ : x < 1｝ வெற்றா, முடிவுறுவா, முடிவுறாததா?",
  "s5a":"பட்டியல் முறை: {r}, எனவே அதில் {n} உறுப்புகள்.",
  "s5b":"1-ஐ விடச் சிறிய இயல் எண் இல்லை, எனவே ｛x ∈ ℕ : x < 1｝ = ∅, வெற்றுக் கணம் (முடிவுறு, 0 உறுப்புகள்).",
  "a5":"{n} உறுப்புகள்; இரண்டாவது கணம் ∅",
  "q6":"A = {A}. A-க்கு எத்தனை உட்கணங்கள், அவற்றில் எத்தனை தகு உட்கணங்கள்?",
  "s6b":"A-ஐத் தவிர மற்ற ஒவ்வொரு உட்கணமும் தகு உட்கணம்: {n}",
  "a6":"{n} உட்கணங்கள், {m} தகு உட்கணங்கள்",
  "q7":"{U} பேர் உள்ள குழுவில் {a} பேருக்குத் தேநீர் (A), {b} பேருக்குக் காபி (B), {x} பேருக்கு இரண்டும் பிடிக்கும். n(A′), n(A′ ∩ B′) (எதுவும் பிடிக்காதவர்) காண்க.",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"கணங்கள், வென் படங்கள்",
  "fsub":"U = எண்ணப்பட்ட அனைவரும்; A ∩ B = இரு கணங்களிலும்; A ∪ B = குறைந்தது ஒன்றில்; எதிலும் இல்லாதவர் = U − n(A ∪ B); A மட்டும் = n(A) − n(A ∩ B)",
  "idea":"n(A), n(B) கூட்டும்போது பொதுப் பகுதி இருமுறை எண்ணப்படுகிறது; எனவே அதை ஒருமுறை கழிக்கிறோம். வென் படம் எல்லாப் பகுதிகளையும் ஒரே பார்வையில் காட்டுகிறது.",
  "p.U":"U: மொத்தம்","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): இரண்டிலும்",
  "ex.sport":"🏏 கிரிக்கெட், கால்பந்து வீரர்கள்","ex.drinks":"☕ தேநீர், காபி கணக்கெடுப்பு","ex.clubs":"🔬 பள்ளி மன்றங்கள்","ex.library":"📚 நூலக வாசகர்கள்",
  "sport.a":"கிரிக்கெட்","sport.b":"கால்பந்து","sport.u":"மாணவர்கள்","drinks.a":"தேநீர்","drinks.b":"காபி","drinks.u":"பேர்",
  "clubs.a":"அறிவியல் மன்றம்","clubs.b":"கலை மன்றம்","clubs.u":"மாணவர்கள்","library.a":"கதைகள்","library.b":"அறிவியல் நூல்கள்","library.u":"உறுப்பினர்கள்",
  "v.U":"மொத்தம் U","v.oa":"A மட்டும்","v.ob":"B மட்டும்","v.ne":"எதிலும் இல்லாதவர்",
  "t1":"A மட்டும் = {A} − {X} = {oa}; B மட்டும் = {B} − {X} = {ob}; இரண்டும் = {X}.",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}. நடுவில் உள்ள {X} பேர் இருமுறை எண்ணப்பட்டனர், எனவே ஒருமுறை கழிக்கிறோம்.",
  "t3":"எதிலும் இல்லாதவர் = {U} − {u} = {n}. சரிபார்: {oa} + {X} + {ob} + {n} = {U}.",
  "t3adj":"இந்த மொத்தங்களுடன் n(A ∩ B) {lo}-க்கும் {hi}-க்கும் இடையில் இருக்க வேண்டும், எனவே பலகை {X} எடுக்கிறது. எதிலும் இல்லாதவர் = {U} − {u} = {n}.",
  "t4.sport":"கேளுங்கள்: சரியாக ஒரே ஒரு விளையாட்டு மட்டும் ஆடுபவர் எத்தனை பேர்? ({e})",
  "t4.drinks":"கேளுங்கள்: இரண்டில் குறைந்தது ஒன்றைக் குடிப்பவர் எத்தனை சதவீதம்? ({pc} %)",
  "t4.clubs":"நிஜ வாழ்வில்: இரு மன்றங்களிலும் உள்ள {X} மாணவர்களுக்கு இரு கூட்டங்களும் ஒரே நேரத்தில் வராத கால அட்டவணை தேவை.",
  "t4.library":"கேளுங்கள்: ஒரு உறுப்பினரைச் சமவாய்ப்பில் தேர்ந்தெடுத்தால், அவர் இரண்டும் படிக்கும் நிகழ்தகவு என்ன? ({U}-இல் {X})",
  "q1":"பலகையில்: மொத்தம் {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A ∪ B), எந்தக் கணத்திலும் இல்லாதவர் எண்ணிக்கை, A மட்டும் உள்ளவர் எண்ணிக்கை காண்க.",
  "s1b":"எதிலும் இல்லாதவர் = {U} − {u} = {n}","s1c":"A மட்டும் = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, எதிலும் இல்லாதவர் = {n}, A மட்டும் = {oa}",
  "q2":"{U} மாணவர்கள் உள்ள வகுப்பில் {a} பேருக்குக் கணிதம், {b} பேருக்கு அறிவியல், {x} பேருக்கு இரண்டும் பிடிக்கும். எதுவும் பிடிக்காதவர் எத்தனை பேர்?",
  "a2":"{n} மாணவர்கள்",
  "q3":"n(A) = {a}, n(B) = {b}, n(A ∪ B) = {u}. n(A ∩ B) காண்க.",
  "q4":"{U} குடும்பங்களின் கணக்கெடுப்பில் {a} குடும்பங்கள் நாளிதழ் A, {b} நாளிதழ் B படிக்கின்றன, {n} எதுவும் படிப்பதில்லை. இரண்டும் படிப்பவை எத்தனை?",
  "s4a":"குறைந்தது ஒன்று: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} குடும்பங்கள்",
  "und.U":"U = {u} + {n} (எதிலும் இல்லாதவர்) = {U}",
  "c.oa":"A மட்டும்","c.ob":"B மட்டும்","c.ne":"எதிலும் இல்லை","c.adj":"n(A ∩ B) = {v} ஆக மாற்றப்பட்டது"
 },
 kn:{
   "sw.intro.sport1":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.sportN":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.drinks1":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.drinksN":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.clubs1":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.clubsN":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.library1":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.libraryN":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.other1":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.intro.otherN":"ಎಣಿಸಿ: ಒಟ್ಟು {U} {u}. ನೀಲಿ ವೃತ್ತ A ({a}): {A}; ಕೆಂಪು ವೃತ್ತ B ({b}): {B}; <b>ಎರಡರಲ್ಲೂ</b>: {X}.","sw.idea":"<b>ವೆನ್ ನಕ್ಷೆ</b> ಪ್ರತಿ ಗುಂಪನ್ನು ಎಲ್ಲರೂ ಇರುವ ಪೆಟ್ಟಿಗೆಯೊಳಗೆ ಒಂದು ವೃತ್ತವಾಗಿ ಎಳೆಯುತ್ತದೆ; ಎರಡು ವೃತ್ತಗಳು ಸೇರುವ ಭಾಗದಲ್ಲಿ ಎರಡರಲ್ಲೂ ಇರುವವರು ಇರುತ್ತಾರೆ. ಎರಡು ಗುಂಪುಗಳನ್ನು ನೇರವಾಗಿ ಕೂಡಿಸಿದರೆ ಆ ಸಾಮಾನ್ಯ ಭಾಗ ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾಗುತ್ತದೆ.","sw.adj":"ಎಚ್ಚರ: ಈ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ \"ಎರಡರಲ್ಲೂ\" {lo} ರಿಂದ {hi} ರವರೆಗೆ ಮಾತ್ರ ಇರಬಹುದು (ಯಾವ ಗುಂಪೂ ಒಟ್ಟಿಗಿಂತ ದೊಡ್ಡದಾಗಲಾರದು), ಆದ್ದರಿಂದ ಬೋರ್ಡ್ {X} ಬಳಸುತ್ತದೆ.","sw.only":"{a} ಮಾತ್ರ: {A} − {X} = {oa}. {b} ಮಾತ್ರ: {B} − {X} = {ob}. ಕನಿಷ್ಠ ಒಂದರಲ್ಲಿ: {A} + {B} − {X} = <b>{un}</b>.","sw.neither0":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು: {U} − {un} = <b>{ne}</b>, ಅಂದರೆ ಪ್ರತಿಯೊಬ್ಬರೂ ಕನಿಷ್ಠ ಒಂದು ವೃತ್ತದಲ್ಲಿದ್ದಾರೆ.","sw.neitherN":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು: {U} − {un} = <b>{ne}</b>, ಎರಡೂ ವೃತ್ತಗಳ ಹೊರಗೆ.","sw.emptyA":"ಗುಂಪು A ಖಾಲಿ (ಸದಸ್ಯರಿಲ್ಲ), ಅದನ್ನು ∅ ಎಂದು ಬರೆಯುತ್ತೇವೆ.","sw.list":"{a} ಗುಂಪಿನ ಸದಸ್ಯರಿಗೆ 1, 2, 3 … ಎಂದು ಸಂಖ್ಯೆ ಕೊಡಿ: ಆವರಣದೊಳಗೆ <b>ಪಟ್ಟಿ</b>ಯಾಗಿ, A = {rA}; <b>ನಿಯಮ</b>ವಾಗಿ, \"1 ರಿಂದ {A} ರವರೆಗಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳು\".","sw.listDots":"{a} ಗುಂಪಿನ ಸದಸ್ಯರಿಗೆ 1, 2, 3 … ಎಂದು ಸಂಖ್ಯೆ ಕೊಡಿ: ಆವರಣದೊಳಗೆ <b>ಪಟ್ಟಿ</b>ಯಾಗಿ, A = {rA} (ಚುಕ್ಕೆಗಳು ಎಂದರೆ \"ಹೀಗೆಯೇ ಮುಂದುವರಿಯುತ್ತದೆ\"); <b>ನಿಯಮ</b>ವಾಗಿ, \"1 ರಿಂದ {A} ರವರೆಗಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳು\".","sw.equal":"ಇಲ್ಲಿ A ಮತ್ತು B ಗೆ ನಿಖರವಾಗಿ ಒಂದೇ ಸದಸ್ಯರಿದ್ದಾರೆ, ಆದ್ದರಿಂದ ಅವು <b>ಸಮ ಗಣಗಳು</b>.","sw.sub":"{sm} ನ ಎಲ್ಲ {ns} ಸದಸ್ಯರೂ {bg} ನಲ್ಲೂ ಇದ್ದಾರೆ: {sm}, {bg} ನ <b>ಉಪಗಣ</b> (ದೊಡ್ಡ ಗುಂಪಿನೊಳಗಿನ ಒಂದು ಗುಂಪು).","sw.pow":"A ಗೆ {pA} ಉಪಗುಂಪುಗಳಿವೆ (2 ಅನ್ನು ಅದರಿಂದಲೇ {A} ಬಾರಿ ಗುಣಿಸಿದರೆ), ಖಾಲಿ ಗುಂಪನ್ನೂ ಸೇರಿಸಿ.","sw.powBig":"A ಯ ಉಪಗುಂಪುಗಳ ಸಂಖ್ಯೆ 2 ಅನ್ನು ಅದರಿಂದಲೇ {A} ಬಾರಿ ಗುಣಿಸಿದಷ್ಟು: ಬರೆಯಲು ತುಂಬಾ ಹೆಚ್ಚು.","sw.comp":"<b>ಪೂರಕ ಗಣ</b> (A′ ನಂತೆ ಡ್ಯಾಶ್‌ನಿಂದ ಬರೆಯಲಾಗುತ್ತದೆ) ಎಂದರೆ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಆ ಗುಂಪಿನಲ್ಲಿ ಇಲ್ಲದ ಎಲ್ಲರೂ. {a} ಅಲ್ಲದವರು: {U} − {A} = {na}. {b} ಅಲ್ಲದವರು: {U} − {B} = {nb}.","sw.try2":"ಪ್ರಯತ್ನಿಸಿ: ಈ ರೂಪದಲ್ಲಿ ಸಾಮಾನ್ಯ ಭಾಗ ಸಾಧ್ಯವಾದಷ್ಟು ದೊಡ್ಡದು. n(A) ಅಥವಾ n(B) ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಯಾವ ವೃತ್ತ ಇನ್ನೊಂದರೊಳಗೆ ಕೂರುತ್ತದೆ ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಎರಡರಲ್ಲೂ\" ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಮಧ್ಯದ ಚಿನ್ನದ ಸಂಖ್ಯೆ ಬೆಳೆಯುತ್ತಿದ್ದಂತೆ ನೀಲಿ ಮತ್ತು ಕೆಂಪು \"ಮಾತ್ರ\" ಸಂಖ್ಯೆಗಳು ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "p.m":"ಗಣದ ರೂಪ",
  "v.rel":"ಸಂಬಂಧ",
  "c.empty":"ಶೂನ್ಯ ಗಣ",
  "t5.ros":"ಪಟ್ಟಿ ರೂಪ ಅಂಶಗಳನ್ನು ಸಾಲಾಗಿ ಬರೆಯುತ್ತದೆ: A = {ra}. ಗಣ ನಿರ್ಮಾಣ ರೂಪ ನಿಯಮವನ್ನು ಹೇಳುತ್ತದೆ: A = {sa}. ಎರಡೂ ಒಂದೇ ಗಣ.",
  "t6.ros":"A ಪರಿಮಿತ ಗಣ: ಅದರಲ್ಲಿ {A} ಅಂಶಗಳಿವೆ. ℕ = ｛1, 2, 3, …｝ ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ಅಪರಿಮಿತ ಗಣ. ಅಂಶಗಳೇ ಇಲ್ಲದ ಗಣ ಶೂನ್ಯ ಗಣ ∅. ಇಲ್ಲಿ A ∩ B = {ri}.",
  "t5.sub":"{s} ⊆ {b}: {s}ನ ಪ್ರತಿಯೊಂದು ಅಂಶವೂ {b}ಯಲ್ಲಿದೆ, ಆದ್ದರಿಂದ n({s} ∩ {b}) = n({s}) = {ns}. ಶೂನ್ಯ ಗಣ ∅ ಪ್ರತಿಯೊಂದು ಗಣದ ಉಪಗಣ.",
  "t5.eq":"n(A) = n(B) = {A}, A ⊆ B ಮತ್ತು B ⊆ A, ಆದ್ದರಿಂದ A = B: ಸಮಾನ ಗಣಗಳಲ್ಲಿ ಅವೇ ಅಂಶಗಳಿರುತ್ತವೆ.",
  "t6.sub":"ಘಾತ ಗಣ P(A) ಎಂದರೆ A ಯ ಎಲ್ಲಾ ಉಪಗಣಗಳ ಗಣ. n(A) = {A} ಆದರೆ n(P(A)) = {pw} = {pa}. ವಿಶ್ವ ಗಣ U ಪ್ರಶ್ನೆಯ ಎಲ್ಲಾ ಗಣಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.",
  "t5.cmp":"ಪೂರಕ ಗಣ: A′ = U − A ಎಂದರೆ A ಯಲ್ಲಿ ಇಲ್ಲದ U ನ ಎಲ್ಲಾ ಅಂಶಗಳು: n(A′) = {U} − {A} = {ca}, n(B′) = {U} − {B} = {cb}.",
  "t6.cmp":"ಡಿ ಮಾರ್ಗನ್ ನಿಯಮಗಳು: (A ∪ B)′ = A′ ∩ B′ ನಲ್ಲಿ {n} ಅಂಶಗಳು, (A ∩ B)′ = A′ ∪ B′ ನಲ್ಲಿ {cx} ಅಂಶಗಳು. ಹಾಗೆಯೇ A ∪ A′ = U, A ∩ A′ = ∅, (A′)′ = A.",
  "q1r":"ಫಲಕದಲ್ಲಿ: A = {ra}, B = {rb}. A ಮತ್ತು B ಯನ್ನು ಗಣ ನಿರ್ಮಾಣ ರೂಪದಲ್ಲಿ ಬರೆದು A ∩ B ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1r":"A ∩ B = {ri}: ಎರಡೂ ಗಣಗಳಲ್ಲಿರುವ ಅಂಶಗಳು ({X})",
  "q1s":"ಫಲಕದಲ್ಲಿ: n({s}) = {ns}, n({b}) = {nb}, {s} ⊆ {b}. n({s} ∩ {b}), n({s} ∪ {b}) ಮತ್ತು {s} ನ ಉಪಗಣಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1c":"ಫಲಕದಲ್ಲಿ: n(U) = {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A′), n(B′) ಮತ್ತು n(A′ ∩ B′) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"{s} ಅನ್ನು ಪಟ್ಟಿ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ. ಅದರಲ್ಲಿ ಎಷ್ಟು ಅಂಶಗಳಿವೆ? ｛x ∈ ℕ : x < 1｝ ಶೂನ್ಯವೇ, ಪರಿಮಿತವೇ, ಅಪರಿಮಿತವೇ?",
  "s5a":"ಪಟ್ಟಿ ರೂಪ: {r}, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ {n} ಅಂಶಗಳಿವೆ.",
  "s5b":"1 ಕ್ಕಿಂತ ಚಿಕ್ಕ ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ｛x ∈ ℕ : x < 1｝ = ∅, ಶೂನ್ಯ ಗಣ (ಪರಿಮಿತ, 0 ಅಂಶಗಳು).",
  "a5":"{n} ಅಂಶಗಳು; ಎರಡನೇ ಗಣ ∅",
  "q6":"A = {A}. A ಗೆ ಎಷ್ಟು ಉಪಗಣಗಳಿವೆ, ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಉಚಿತ ಉಪಗಣಗಳು?",
  "s6b":"A ಹೊರತುಪಡಿಸಿ ಉಳಿದ ಪ್ರತಿಯೊಂದು ಉಪಗಣವೂ ಉಚಿತ ಉಪಗಣ: {n}",
  "a6":"{n} ಉಪಗಣಗಳು, {m} ಉಚಿತ ಉಪಗಣಗಳು",
  "q7":"{U} ಜನರ ಗುಂಪಿನಲ್ಲಿ {a} ಜನರಿಗೆ ಚಹಾ (A), {b} ಜನರಿಗೆ ಕಾಫಿ (B), {x} ಜನರಿಗೆ ಎರಡೂ ಇಷ್ಟ. n(A′) ಮತ್ತು n(A′ ∩ B′) (ಯಾವುದೂ ಇಷ್ಟವಿಲ್ಲದವರು) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a7":"n(A′) = {c}, n(A′ ∩ B′) = {n}",
  "name":"ಗಣಗಳು ಮತ್ತು ವೆನ್ ನಕ್ಷೆಗಳು",
  "fsub":"U = ಎಣಿಸಿದ ಎಲ್ಲರೂ; A ∩ B = ಎರಡೂ ಗಣಗಳಲ್ಲಿ; A ∪ B = ಕನಿಷ್ಠ ಒಂದರಲ್ಲಿ; ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು = U − n(A ∪ B); A ಮಾತ್ರ = n(A) − n(A ∩ B)",
  "idea":"n(A) ಮತ್ತು n(B) ಕೂಡಿಸಿದಾಗ ಸಾಮಾನ್ಯ ಭಾಗ ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಮ್ಮೆ ಕಳೆಯುತ್ತೇವೆ. ವೆನ್ ನಕ್ಷೆ ಎಲ್ಲಾ ಭಾಗಗಳನ್ನು ಒಮ್ಮೆಗೇ ತೋರಿಸುತ್ತದೆ.",
  "p.U":"U: ಒಟ್ಟು","p.A":"n(A)","p.B":"n(B)","p.AB":"n(A ∩ B): ಎರಡರಲ್ಲೂ",
  "ex.sport":"🏏 ಕ್ರಿಕೆಟ್ ಮತ್ತು ಫುಟ್‌ಬಾಲ್ ಆಟಗಾರರು","ex.drinks":"☕ ಚಹಾ ಮತ್ತು ಕಾಫಿ ಸಮೀಕ್ಷೆ","ex.clubs":"🔬 ಶಾಲಾ ಸಂಘಗಳು","ex.library":"📚 ಗ್ರಂಥಾಲಯದ ಓದುಗರು",
  "sport.a":"ಕ್ರಿಕೆಟ್","sport.b":"ಫುಟ್‌ಬಾಲ್","sport.u":"ವಿದ್ಯಾರ್ಥಿಗಳು","drinks.a":"ಚಹಾ","drinks.b":"ಕಾಫಿ","drinks.u":"ಜನರು",
  "clubs.a":"ವಿಜ್ಞಾನ ಸಂಘ","clubs.b":"ಕಲಾ ಸಂಘ","clubs.u":"ವಿದ್ಯಾರ್ಥಿಗಳು","library.a":"ಕಥೆಗಳು","library.b":"ವಿಜ್ಞಾನ ಪುಸ್ತಕಗಳು","library.u":"ಸದಸ್ಯರು",
  "v.U":"ಒಟ್ಟು U","v.oa":"A ಮಾತ್ರ","v.ob":"B ಮಾತ್ರ","v.ne":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು",
  "t1":"A ಮಾತ್ರ = {A} − {X} = {oa}; B ಮಾತ್ರ = {B} − {X} = {ob}; ಎರಡೂ = {X}.",
  "t2":"n(A ∪ B) = {A} + {B} − {X} = {u}. ಮಧ್ಯದ {X} ಜನರು ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾದರು, ಆದ್ದರಿಂದ ಒಮ್ಮೆ ಕಳೆಯುತ್ತೇವೆ.",
  "t3":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು = {U} − {u} = {n}. ಪರಿಶೀಲಿಸಿ: {oa} + {X} + {ob} + {n} = {U}.",
  "t3adj":"ಈ ಒಟ್ಟುಗಳೊಂದಿಗೆ n(A ∩ B) {lo} ಮತ್ತು {hi} ನಡುವೆ ಇರಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ {X} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು = {U} − {u} = {n}.",
  "t4.sport":"ಕೇಳಿ: ನಿಖರವಾಗಿ ಒಂದೇ ಆಟ ಆಡುವವರು ಎಷ್ಟು? ({e})",
  "t4.drinks":"ಕೇಳಿ: ಎರಡರಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದನ್ನು ಕುಡಿಯುವವರು ಶೇಕಡಾ ಎಷ್ಟು? ({pc} %)",
  "t4.clubs":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಎರಡೂ ಸಂಘಗಳಲ್ಲಿರುವ {X} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಎರಡು ಸಭೆಗಳು ಒಂದೇ ಸಮಯಕ್ಕೆ ಬಾರದ ವೇಳಾಪಟ್ಟಿ ಬೇಕು.",
  "t4.library":"ಕೇಳಿ: ಒಬ್ಬ ಸದಸ್ಯನನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದರೆ, ಅವರು ಎರಡನ್ನೂ ಓದುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು? ({U}ರಲ್ಲಿ {X})",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಟ್ಟು {U}, n(A) = {A}, n(B) = {B}, n(A ∩ B) = {X}. n(A ∪ B), ಯಾವ ಗಣದಲ್ಲೂ ಇಲ್ಲದವರ ಸಂಖ್ಯೆ ಮತ್ತು A ಮಾತ್ರ ಇರುವವರ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು = {U} − {u} = {n}","s1c":"A ಮಾತ್ರ = {A} − {X} = {oa}",
  "a1":"n(A ∪ B) = {u}, ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು = {n}, A ಮಾತ್ರ = {oa}",
  "q2":"{U} ವಿದ್ಯಾರ್ಥಿಗಳ ತರಗತಿಯಲ್ಲಿ {a} ಜನರಿಗೆ ಗಣಿತ, {b} ಜನರಿಗೆ ವಿಜ್ಞಾನ, {x} ಜನರಿಗೆ ಎರಡೂ ಇಷ್ಟ. ಯಾವುದೂ ಇಷ್ಟವಿಲ್ಲದವರು ಎಷ್ಟು?",
  "a2":"{n} ವಿದ್ಯಾರ್ಥಿಗಳು",
  "q3":"n(A) = {a}, n(B) = {b} ಮತ್ತು n(A ∪ B) = {u}. n(A ∩ B) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{U} ಕುಟುಂಬಗಳ ಸಮೀಕ್ಷೆಯಲ್ಲಿ {a} ಕುಟುಂಬಗಳು ಪತ್ರಿಕೆ A, {b} ಪತ್ರಿಕೆ B ಓದುತ್ತವೆ, {n} ಯಾವುದನ್ನೂ ಓದುವುದಿಲ್ಲ. ಎರಡನ್ನೂ ಓದುವವು ಎಷ್ಟು?",
  "s4a":"ಕನಿಷ್ಠ ಒಂದು: n(A ∪ B) = {U} − {n} = {u}","a4":"{x} ಕುಟುಂಬಗಳು",
  "und.U":"U = {u} + {n} (ಯಾವುದರಲ್ಲೂ ಇಲ್ಲದವರು) = {U}",
  "c.oa":"A ಮಾತ್ರ","c.ob":"B ಮಾತ್ರ","c.ne":"ಯಾವುದರಲ್ಲೂ ಇಲ್ಲ","c.adj":"n(A ∩ B) ಅನ್ನು {v} ಮಾಡಲಾಗಿದೆ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; vnw = route boost; both/neither/total/split are read by parse()
kw:{
  en:{law:["venn","sets","union","intersection","neither","a ∩ b","a ∪ b","in both","play both","roster form","set-builder","set builder","subset","power set","complement of a set","empty set","finite set","infinite set","equal sets","universal set","de morgan"],
    rosw:["roster","set-builder","set builder","empty set","finite","infinite"],subw:["subset","power set","equal sets"],cmpw:["complement","de morgan","do not play","does not"],
    ex:{sport:["cricket","football","play both"],drinks:["tea","coffee","survey"],clubs:["club"],library:["library","fiction","read both"]},
    param:{U:["total"],AB:["overlap"]},
    vnw:["venn","neither","union","intersection","play both","like both","drink both","read both","in both","both clubs","both games","a ∩ b","a ∪ b"],
    both:["both"],neither:["neither","none"],total:["out of","class of","survey of","in all","total","members:"],split:["and"]},
  es:{law:["venn","conjunto","unión","intersección","ninguno","ambos","los dos","forma de lista","por comprensión","subconjunto","conjunto potencia","complemento","conjunto vacío","de morgan"],
    rosw:["forma de lista","por comprensión","tabular","conjunto vacío","finito","infinito"],subw:["subconjunto","conjunto potencia","conjuntos iguales"],cmpw:["complement","de morgan"],
    ex:{sport:["críquet","fútbol"],drinks:["té","café","encuesta"],clubs:["club"],library:["biblioteca","novela","cuentos"]},
    param:{U:["total"]},
    vnw:["venn","ninguno","unión","intersección","a ambos","los dos"],
    both:["ambos","los dos","las dos"],neither:["ninguno","ninguna"],total:["de un total","en total","encuesta a","clase de"],split:["y"]},
  hi:{law:["वेन","समुच्चय","सम्मिलन","सर्वनिष्ठ","दोनों","किसी में नहीं","सूची रूप","उपसमुच्चय","घात समुच्चय","पूरक समुच्चय","रिक्त समुच्चय"],
    rosw:["सूची रूप","रोस्टर","समुच्चय निर्माण","रिक्त समुच्चय","परिमित","अपरिमित"],subw:["उपसमुच्चय","घात समुच्चय","समान समुच्चय"],cmpw:["पूरक","डी मॉर्गन"],
    ex:{sport:["क्रिकेट","फुटबॉल"],drinks:["चाय","कॉफ़ी","कॉफी","सर्वेक्षण"],clubs:["क्लब"],library:["पुस्तकालय","कहानियाँ","किताब"]},
    param:{U:["कुल"]},
    vnw:["वेन","समुच्चय","सम्मिलन","सर्वनिष्ठ","किसी में नहीं","दोनों खेल","दोनों पी","दोनों पढ़"],
    both:["दोनों"],neither:["किसी में नहीं","कोई नहीं","कुछ नहीं"],total:["कुल","में से","सदस्य"],split:["और"]},
  te:{law:["వెన్","సమితి","సమితుల","సమ్మేళనం","ఛేదనం","రెండూ","రెండింటిలో","జాబితా రూప","ఉపసమితి","ఘాత సమితి","పూరక సమితి","శూన్య సమితి"],
    rosw:["జాబితా రూప","సమితి నిర్మాణ","శూన్య సమితి","పరిమిత","అపరిమిత"],subw:["ఉపసమితి","ఘాత సమితి","సమాన సమితు"],cmpw:["పూరక","డి మోర్గాన్"],
    ex:{sport:["క్రికెట్","ఫుట్‌బాల్"],drinks:["టీ","కాఫీ","సర్వే"],clubs:["క్లబ్"],library:["గ్రంథాలయ","కథలు","పుస్తకాలు"]},
    param:{U:["మొత్తం"]},
    vnw:["వెన్","సమితి","సమ్మేళనం","ఛేదనం","రెండూ తాగ","రెండూ ఆడ","రెండింటిలో","దేనిలోనూ"],
    both:["రెండూ","రెండింటిలో","రెండింటి"],neither:["దేనిలోనూ","ఏదీ"],total:["మొత్తం","సర్వే","తరగతి"],split:["మరియు"]},
  ta:{law:["வென்","கணம்","கணங்கள்","சேர்ப்பு","வெட்டு","இரண்டும்","இரண்டிலும்","பட்டியல் முறை","உட்கணம்","அடுக்குக் கணம்","நிரப்புக் கண","வெற்றுக் கணம்"],
    rosw:["பட்டியல் முறை","கணக் கட்டமைப்பு","வெற்றுக் கணம்","முடிவுறு","முடிவுறா"],subw:["உட்கணம்","உட்கணங்","அடுக்குக் கணம்","சம கணங்"],cmpw:["நிரப்புக் கண","டி மார்கன்"],
    ex:{sport:["கிரிக்கெட்","கால்பந்து"],drinks:["தேநீர்","காபி","கணக்கெடுப்பு"],clubs:["மன்ற"],library:["நூலக","கதை நூல்"]},
    param:{U:["மொத்தம்"]},
    vnw:["வென்","கணங்கள்","சேர்ப்பு","இரண்டும் விளையாட","இரண்டும் குடி","இரண்டும் படி","இரண்டிலும்","எதிலும்","நூலக உறுப்பினர்"],
    both:["இரண்டும்","இரண்டிலும்"],neither:["எதிலும்","எதுவும்"],total:["மொத்தம்","உறுப்பினர்கள்"],split:["மற்றும்"]},
  kn:{law:["ವೆನ್","ಗಣಗಳು","ಸಂಯೋಗ","ಛೇದನ","ಎರಡೂ","ಎರಡರಲ್ಲೂ","ಪಟ್ಟಿ ರೂಪ","ಉಪಗಣ","ಘಾತ ಗಣ","ಪೂರಕ ಗಣ","ಶೂನ್ಯ ಗಣ"],
    rosw:["ಪಟ್ಟಿ ರೂಪ","ಗಣ ನಿರ್ಮಾಣ","ಶೂನ್ಯ ಗಣ","ಪರಿಮಿತ","ಅಪರಿಮಿತ"],subw:["ಉಪಗಣ","ಘಾತ ಗಣ","ಸಮಾನ ಗಣ"],cmpw:["ಪೂರಕ ಗಣ","ಡಿ ಮಾರ್ಗನ್"],
    ex:{sport:["ಕ್ರಿಕೆಟ್","ಫುಟ್‌ಬಾಲ್"],drinks:["ಚಹಾ","ಕಾಫಿ","ಸಮೀಕ್ಷೆ"],clubs:["ಸಂಘ"],library:["ಗ್ರಂಥಾಲಯ","ಕಥೆ"]},
    param:{U:["ಒಟ್ಟು"]},
    vnw:["ವೆನ್","ಸಂಯೋಗ","ಛೇದನ","ಎರಡೂ ಕುಡಿ","ಎರಡೂ ಆಡ","ಎರಡರಲ್ಲೂ","ಯಾವುದರಲ್ಲೂ"],
    both:["ಎರಡೂ","ಎರಡರಲ್ಲೂ"],neither:["ಯಾವುದರಲ್ಲೂ","ಯಾವುದೂ"],total:["ಒಟ್ಟು","ಸಮೀಕ್ಷೆ"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
