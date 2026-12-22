// Similar Triangles & Scale — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='similar', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const F={cm:0.01,m:1,km:1000};
// scale factor k (no units), and the unknown side B in the large figure's unit
const sc=(p,ex)=>{ const k=p.A*F[ex.ul]/(p.a*F[ex.us]); return {k,B:p.b*p.A/p.a,k2:k*k}; };
TB.topic({
id:ID, subj:'math', ord:9, short:"a ÷ A = b ÷ B",
hint:["length"],
route:[{kw:'stk',s:3}],   // a measuring stick next to a shadow = the similar-triangle shadow method
formula:'B = b × A ÷ a',
params:{ a:{l:'p.a',u:'',min:0.1,max:100,step:0.1}, b:{l:'p.b',u:'',min:0.1,max:100,step:0.1}, A:{l:'p.A',u:'',min:0.1,max:1000,step:0.1} },
examples:[
  {id:'shadow',set:{a:2,b:1.5,A:40},us:'m',ul:'m'},
  {id:'map',set:{a:4,b:3,A:20},us:'cm',ul:'km'},
  {id:'photo',set:{a:10,b:15,A:20},us:'cm',ul:'cm'},
  {id:'model',set:{a:25,b:8,A:4.5},us:'cm',ul:'m'},
  {id:'roof',set:{a:2,b:3,A:2.4},us:'m',ul:'m'}
],
calc(p){ return {r:p.A/p.a,B:p.b*p.A/p.a}; },
drawBPT(c,W,H,p,t){ const fin=t>=999, ph=fin?1:(t%8)/8, g=fin?1:clamp(ph/0.5,0,1), EC=p.b*p.A/p.a, AB=p.a+p.b, AC=p.A+EC, f=p.a/AB;
  sky(c,W,H); const sc=Math.min(380/(AB*Math.sin(60*RAD)),380/(AC*Math.sin(60*RAD)),420/(AB*0.5+AC*0.5));
  const A=[300,60], B=[A[0]-AB*sc*Math.cos(60*RAD),A[1]+AB*sc*Math.sin(60*RAD)], C=[A[0]+AC*sc*Math.cos(60*RAD),A[1]+AC*sc*Math.sin(60*RAD)];
  const D=[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f], E=[A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f];
  c.save(); c.fillStyle='#d7a86e'; c.globalAlpha=0.4; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.fill(); c.globalAlpha=1;
  c.strokeStyle='#8d6e63'; c.lineWidth=8; c.beginPath(); c.moveTo(...B); c.lineTo(...A); c.lineTo(...C); c.moveTo(...B); c.lineTo(...C); c.stroke();
  const yy=A[1]+(D[1]-A[1])*g, xl=A[0]+(D[0]-A[0])*g, xr=A[0]+(E[0]-A[0])*g; c.strokeStyle=THEME.gold; c.lineWidth=5; c.beginPath(); c.moveTo(xl,yy); c.lineTo(xr,yy); c.stroke();
  [[A,'A',0,-18],[B,'B',-14,16],[C,'C',14,16],[D,'D',-18,0],[E,'E',18,0]].forEach(([P,L,dx,dy])=>label(c,L,P[0]+dx,P[1]+dy,THEME.ink,14));
  label(c,'AD = '+fmt(p.a),(A[0]+D[0])/2-50,(A[1]+D[1])/2,THEME.vel,14); label(c,'DB = '+fmt(p.b),(D[0]+B[0])/2-50,(D[1]+B[1])/2,THEME.vel,14);
  label(c,'AE = '+fmt(p.A),(A[0]+E[0])/2+50,(A[1]+E[1])/2,THEME.force,14); label(c,'EC = '+(g>=1?fmt(EC):'?'),(E[0]+C[0])/2+50,(E[1]+C[1])/2,THEME.force,14);
  label(c,'DE ∥ BC',(D[0]+E[0])/2,D[1]-16,THEME.gold,14);
  readout(c,['AD ÷ DB = AE ÷ EC',fmt(p.a)+' ÷ '+fmt(p.b)+' = '+fmt(p.A)+' ÷ EC','EC = '+(g>=1?fmt(EC)+' m':'…')],W-330,24); c.restore(); },
vals(p,r,ex){ if(ex.id==='roof') return [['AD, DB',fmt(p.a)+', '+fmt(p.b)+' m'],['AE',fmt(p.A)+' m'],['EC',fmt(r.B)+' m'],['AD ÷ DB = AE ÷ EC',fmt(p.a/p.b,3)]];
  const S=sc(p,ex), u1=' '+ex.us, u2=' '+ex.ul, L=k=>exT(this,ex,k);
  const rows=[[L('la')+' a',fmt(p.a)+u1],[L('lb')+' b',fmt(p.b)+u1],[L('lA')+' A',fmt(p.A)+u2],[tx('v.k')+' k',fmt(S.k)],[L('lB')+' B',fmt(S.B)+u2]];
  if(ex.id==='map'||ex.id==='model') rows.push([tx('v.scale'),'1 : '+fmt(S.k)]); else rows.push([tx('v.area')+' k²',fmt(S.k2)]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, N=v=>+String(fmt(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const a=f(p.a), b=f(p.b), A=f(p.A), B=f(r.B), per=f(r.r);
  if(ex.id==='roof'){
    out.push(S('roof',{a,b,A}));
    out.push(S('bpt'));
    out.push(S('roofRatio',{A,a,e:eq(N(p.A)/N(p.a),r.r),per}));
    out.push(S('roofEC',{b,per,e:eq(N(p.b)*N(r.r),r.B),B}));
    out.push(S('roofTry')); return out; }
  const Sc=sc(p,ex), us=ex.us, ul=ex.ul;
  out.push(S('q.'+ex.id,{a,b,A}));
  out.push(S('idea'));
  out.push(S('match.'+ex.id,{A,a,e:eq(N(p.A)/N(p.a),r.r),per,us,ul}));
  out.push(S('then',{b,per,e:eq(N(p.b)*N(r.r),r.B),B,ul})+(ex.id==='shadow'?' '+S('sameTime'):''));
  if(us!==ul) out.push(S((ex.id==='map'?'scaleMap':'scaleModel')+(Sc.k>=1?'':'Small'),{k:f(Sc.k)}));
  else if(ex.id==='photo') out.push(S('area',{k:f(Sc.k),e:eq(N(Sc.k)*N(Sc.k),Sc.k2),k2:f(Sc.k2)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='roof') return [tx('t1.bpt',{a:fmt(p.a),b:fmt(p.b),A:fmt(p.A),B:fmt(r.B)}),tx('t2.bpt'),tx('t5'),tx('t6')];
  const S=sc(p,ex), L=k=>exT(this,ex,k);
  const t1=tx('t1',{A:fmt(p.A),a:fmt(p.a),us:ex.us,ul:ex.ul,k:fmt(S.k)});
  const t2=tx('t2',{lB:L('lB'),b:fmt(p.b),A:fmt(p.A),a:fmt(p.a),B:fmt(S.B),u:ex.ul});
  const t3=tx('t3.'+ex.id,{per:fmt(p.A/p.a),k:fmt(S.k),k2:fmt(S.k2),w:fmt(3.5*S.k)});
  return [t1,t2,t3,tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='roof') return this.drawBPT(c,W,H,p,t);
  const S=sc(p,ex), id=ex.id, gy=470, ph=t>=999?1:(t%8)/8, g=clamp(ph/0.5,0,1), done=g>=1;
  if(id==='shadow') sky(c,W,H); else sky(c,W,H,THEME.sky,THEME.sky);
  c.save();
  // drawn sizes: the small figure in a 250 × 290 box, the large one in 560 × 290, drawn ratio = k (limited to 1/3 … 3, else "not to scale")
  const rd=clamp(S.k,1/3,3), s1=Math.min(250/p.a,290/p.b,560/(p.a*rd),290/(p.b*rd));
  const aw=Math.max(p.a*s1,3), bh=Math.max(p.b*s1,3), Aw=Math.max(p.a*s1*rd,3), Bh=Math.max(p.b*s1*rd,3);
  const x1=60, x2=Math.max(360,x1+aw+60);
  // backgrounds
  if(id==='shadow'){ c.fillStyle='#6aa84f'; c.fillRect(0,gy,W,H-gy); const sx=880+Math.sin(t*0.5)*10; c.fillStyle='#ffd23f'; c.beginPath(); c.arc(sx,150,24,0,7); c.fill(); }
  else if(id==='map'){ c.fillStyle='#f1e3b8'; c.fillRect(x1-30,gy-bh-50,aw+60,bh+80); c.strokeStyle='rgba(120,90,40,0.35)'; c.lineWidth=1; for(let i=0;i<6;i++){ const yy=gy-bh-50+(bh+80)*i/6; c.beginPath(); c.moveTo(x1-30,yy); c.lineTo(x1+aw+30,yy); c.stroke(); }
    c.fillStyle='#7cb86a'; c.fillRect(x2-30,gy-Bh-50,Aw+60,Bh+80); }
  else { c.fillStyle=id==='model'?'#8d8d8d':'#b98b5e'; c.fillRect(0,gy,W,H-gy); }
  // one figure: right angle at the bottom left, vertical side = b (or B), base = a (or A)
  const fig=(x,w,h,big)=>{
    if(id==='shadow'){ c.fillStyle='rgba(0,0,0,0.35)'; c.fillRect(x,gy+2,w,9);
      if(big){ const tw=Math.max(10,Math.min(46,w*0.12)); c.fillStyle='#9e9e9e'; c.fillRect(x-tw,gy-h,tw,h); c.fillStyle='#757575'; c.fillRect(x-tw-4,gy-h-6,tw+8,8); }
      else { c.strokeStyle='#8d5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-h); c.stroke(); }
      c.strokeStyle='rgba(255,210,63,0.9)'; c.lineWidth=2; c.setLineDash([8,7]); c.lineDashOffset=-t*30; c.beginPath(); c.moveTo(x,gy-h); c.lineTo(x+w,gy); c.stroke(); c.setLineDash([]); c.lineDashOffset=0; }
    else if(id==='map'){ c.strokeStyle=big?'#8d6e63':'#c0392b'; c.lineWidth=big?5:3; c.beginPath(); c.moveTo(x,gy-h); c.lineTo(x,gy); c.lineTo(x+w,gy); c.lineTo(x,gy-h); c.stroke();
      [[x,gy,'Q'],[x+w,gy,'P'],[x,gy-h,'R']].forEach(([px,py,n])=>{ c.fillStyle=big?'#5d4037':'#c0392b'; c.beginPath(); c.arc(px,py,big?9:6,0,7); c.fill(); label(c,n,px+(n==='P'?14:-14),py-14,THEME.ink,13); }); }
    else if(id==='photo'){ c.fillStyle='#87ceeb'; c.fillRect(x,gy-h,w,h); c.fillStyle='#4caf50'; c.beginPath(); c.moveTo(x,gy); c.lineTo(x+w*0.45,gy-h*0.55); c.lineTo(x+w,gy-h*0.2); c.lineTo(x+w,gy); c.closePath(); c.fill();
      c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(x+w*0.75,gy-h*0.75,Math.max(2,Math.min(w,h)*0.1),0,7); c.fill(); c.strokeStyle='#ffffff'; c.lineWidth=big?6:3; c.strokeRect(x,gy-h,w,h); }
    else { const bw=Math.max(2,h*0.28); c.fillStyle=big?'#1e88e5':'#e53935'; rr(c,x,gy-h,w,h*0.72,Math.min(8,h*0.2)); c.fill(); c.fillStyle='rgba(255,255,255,0.7)'; c.fillRect(x+w*0.25,gy-h*0.95,w*0.45,h*0.3);
      c.fillStyle='#212121'; [x+w*0.22,x+w*0.78].forEach(wx=>{ c.beginPath(); c.arc(wx,gy-bw,bw,0,7); c.fill(); }); }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.setLineDash(id==='map'?[]:[6,5]); c.beginPath(); c.moveTo(x,gy-h); c.lineTo(x,gy); c.lineTo(x+w,gy); c.closePath(); c.stroke(); c.setLineDash([]);
    const q=Math.min(14,w/3,h/3); c.strokeRect(x,gy-q,q,q); };
  fig(x1,aw,bh,false); fig(x2,Aw,Bh,true);
  // the enlargement: a ghost of the small triangle grows into the large one
  if(!done){ const gx=x1+(x2-x1)*g, gw=aw+(Aw-aw)*g, gh=bh+(Bh-bh)*g; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.closePath(); c.stroke(); }
  // labels: the given sides always, the unknown B once the ghost arrives
  const L=k=>exT(this,ex,k);
  label(c,'a = '+fmt(p.a)+' '+ex.us,x1+aw/2,gy+24,THEME.vel,15); label(c,'b = '+fmt(p.b)+' '+ex.us,x1-8,gy-bh/2,THEME.force,15,'right');
  label(c,'A = '+fmt(p.A)+' '+ex.ul,x2+Aw/2,gy+24,THEME.vel,15); label(c,'B = '+(done?fmt(S.B)+' '+ex.ul:'?'),x2-(id==='shadow'?Math.max(10,Math.min(46,Aw*0.12))+8:8),gy-Bh/2,THEME.force,15,'right');
  label(c,L('ns'),x1+aw/2,Math.max(gy-bh-28,130),THEME.muted,14); label(c,L('nl'),x2+Aw/2,Math.max(gy-Bh-28,130),THEME.muted,14);
  if(rd!==S.k) label(c,tx('c.nts'),(x1+x2)/2+60,gy+52,THEME.muted,13);
  const R=[`k = ${fmt(p.A)} ${ex.ul} ÷ ${fmt(p.a)} ${ex.us} = ${fmt(S.k)}`,`B = b × A ÷ a = ${done?fmt(S.B)+' '+ex.ul:'…'}`];
  R.push(id==='map'||id==='model'?'1 : '+fmt(S.k):tx('c.area',{k2:fmt(S.k2)}));
  readout(c,R,W-330,24);
  c.restore();
},
problems(p,r,ex){ if(ex.id==='roof') return this.probBPT(p,r); const S=sc(p,ex), u1=ex.us, u2=ex.ul;
  const st=[ex.us===ex.ul?`k = A ÷ a = ${fmt(p.A)} ÷ ${fmt(p.a)} = ${fmt(S.k)}`:`k = ${fmt(p.A)} ${u2} ÷ ${fmt(p.a)} ${u1} = ${fmt(p.A*F[u2]/F[u1])} ${u1} ÷ ${fmt(p.a)} ${u1} = ${fmt(S.k)}`,
    `B = b × A ÷ a = ${fmt(p.b)} × ${fmt(p.A)} ÷ ${fmt(p.a)} = ${fmt(S.B)} ${u2}`];
  let ans=`B = ${fmt(S.B)} ${u2}`;
  if(ex.id==='photo'){ st.push(tx('s.area',{k:fmt(S.k),k2:fmt(S.k2)})); ans+=', × '+fmt(S.k2); }
  if(ex.id==='map'||ex.id==='model'){ st.push(tx('s.scale',{k:fmt(S.k)})); ans+=', 1 : '+fmt(S.k); }
  const cur={from:true,q:tx('q1.'+ex.id,{a:fmt(p.a),b:fmt(p.b),A:fmt(p.A)}),steps:st,ans};
  const h=pick([1,1.5,2,3]), s=pick([1.2,2,2.5,4]), S2=pick([12,20,30,36]), H2=h*S2/s;
  const q2={q:tx('q2',{h,s,S:S2}),steps:[tx('s2'),`H ÷ ${h} = ${S2} ÷ ${s}`,`H = ${h} × ${S2} ÷ ${s} = ${fmt(H2)} m`],ans:`${fmt(H2)} m`};
  const sca=pick([25000,50000,100000,200000]), d=pick([3,4,6,8,12]), km=d*sca/100000;
  const q3={q:tx('q3',{s:fmt(sca),d}),steps:[tx('s3',{s:fmt(sca)}),`${d} × ${fmt(sca)} = ${fmt(d*sca)} cm`,`${fmt(d*sca)} cm ÷ 100,000 = ${fmt(km)} km`],ans:`${fmt(km)} km`};
  const ab=pick([3,4,6]), bc=pick([5,7,8]), k4=pick([2,3,1.5]), pq=ab*k4, qr=bc*k4;
  const q4={q:tx('q4',{ab,bc,pq:fmt(pq)}),steps:[`k = PQ ÷ AB = ${fmt(pq)} ÷ ${ab} = ${fmt(k4)}`,`QR = BC × k = ${bc} × ${fmt(k4)} = ${fmt(qr)} cm`,tx('s4',{k:fmt(k4),k2:fmt(k4*k4)})],ans:`QR = ${fmt(qr)} cm; × ${fmt(k4*k4)}`};
  const T5=pick([[[3,4,5],[6,8,10]],[[2,3,4],[4,6,8]],[[3,5,7],[6,10,13]],[[4,5,6],[8,10,12]]]), ok=T5[1][0]/T5[0][0]===T5[1][1]/T5[0][1]&&T5[1][1]/T5[0][1]===T5[1][2]/T5[0][2];
  const q5={q:tx('q5',{s:T5[0].join(', '),t:T5[1].join(', ')}),steps:[tx('s5'),T5[1].map((v,i)=>v+' ÷ '+T5[0][i]+' = '+fmt(v/T5[0][i],2)).join(',  ')],ans:tx(ok?'a5y':'a5n')};
  const a6=pick([2,3,4]), b6=pick([3,4,6]), c6=pick([3,5,6]);
  const q6={q:tx('q6',{a:a6,b:b6,c:c6}),steps:['AD ÷ DB = AE ÷ EC',`EC = ${b6} × ${c6} ÷ ${a6}`],ans:`EC = ${fmt(b6*c6/a6)} cm`};
  return [cur,q2,q3,q4,q5,q6]; },
probBPT(p,r){ const EC=r.B, cur={from:true,q:tx('q1.roof',{a:fmt(p.a),b:fmt(p.b),A:fmt(p.A)}),steps:[tx('s.bpt'),`${fmt(p.a)} ÷ ${fmt(p.b)} = ${fmt(p.A)} ÷ EC`,`EC = ${fmt(p.b)} × ${fmt(p.A)} ÷ ${fmt(p.a)}`],ans:`EC = ${fmt(EC)} m`};
  const a6=pick([2,3,4]), b6=pick([3,4,6]), c6=pick([3,5,6]);
  const q2={q:tx('q6',{a:a6,b:b6,c:c6}),steps:['AD ÷ DB = AE ÷ EC',`EC = ${b6} × ${c6} ÷ ${a6}`],ans:`EC = ${fmt(b6*c6/a6)} cm`};
  const T5=pick([[[3,4,5],[6,8,10]],[[2,3,4],[4,6,8]],[[3,5,7],[6,10,13]]]), ok=T5[1][0]/T5[0][0]===T5[1][1]/T5[0][1]&&T5[1][1]/T5[0][1]===T5[1][2]/T5[0][2];
  const q3={q:tx('q5',{s:T5[0].join(', '),t:T5[1].join(', ')}),steps:[tx('s5'),T5[1].map((v,i)=>v+' ÷ '+T5[0][i]+' = '+fmt(v/T5[0][i],2)).join(',  ')],ans:tx(ok?'a5y':'a5n')};
  const p4=pick([[3,4],[6,8],[5,12]]), c4=Math.hypot(...p4);
  const q4={q:tx('q7',{a:p4[0],b:p4[1]}),steps:[tx('s7'),`AB² = ${p4[0]}² + ${p4[1]}² = ${c4*c4}`],ans:`AB = ${c4} cm`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  const after=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const starts=(s,list)=>(list||[]).some(w=>s.startsWith(w));
  const unit=n=>{ const a=after(n); if(starts(a,K.cm)) return 'cm'; if(n.u==='km'||starts(a,K.km)) return 'km'; if(n.kind==='length'&&n.f===1) return 'm'; return null; };
  // each number's own words: from the previous number (or clause start) to the next number (or clause end)
  let s=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const L=nums.map(n=>({n,u:unit(n)})).filter(o=>o.u);
  L.forEach((o,i)=>{ const at=o.n.at, cs=s.lastIndexOf('|',at)+1; o.before=low.slice(Math.max(cs,i?L[i-1].n.at+1:0),at);
    o.next=after(o.n).split(/[,;:]/)[0].split(/\s+/).slice(0,2).join(' '); o.v=o.n.v*F[o.u]; o.n.kind='used'; });
  const conv=(o,u)=>o.v/F[u]; let a=null,b=null,A=null;
  if(ex.id==='shadow'){ L.forEach(o=>{ const big=x.has(o.before+' '+o.next,K.tall), sh=x.has(o.next,K.shadoww)||x.has(o.before,K.shadoww);
      if(sh&&big&&A==null) A=conv(o,'m'); else if(sh&&!big&&a==null) a=conv(o,'m'); else if(!sh&&!big&&b==null) b=conv(o,'m'); }); }
  else if(ex.id==='photo'){ const c=L.map(o=>conv(o,'cm')); if(c.length>=3){ a=c[0]; b=c[1]; A=c[2]; } else if(c.length===2&&L.some(o=>x.has(o.before,K.big))){ a=c[0]; A=c[1]; } else { a=c[0]!=null?c[0]:null; b=c[1]!=null?c[1]:null; } }
  else if(ex.id==='roof'){ const c=L.map(o=>conv(o,'m')); if(c[0]!=null) a=c[0]; if(c[1]!=null) b=c[1]; if(c[2]!=null) A=c[2]; }
  else { const sm=L.filter(o=>o.u===ex.us), lg=L.filter(o=>o.u!==ex.us); a=sm[0]?conv(sm[0],ex.us):null; b=sm[1]?conv(sm[1],ex.us):null; A=lg[0]?conv(lg[0],ex.ul):null; }
  const lab=k=>exT(this,ex,k);
  if(a!=null) setP('a',a,lab('la')+' = '+fmt(a)+' '+ex.us); if(b!=null) setP('b',b,lab('lb')+' = '+fmt(b)+' '+ex.us); if(A!=null) setP('A',A,lab('lA')+' = '+fmt(A)+' '+ex.ul); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","a 1.5 m stick has a 2 m shadow, a tower's shadow is 40 m","shadow",{"a":2,"b":1.5,"A":40}],
  ["en","on the map two towns are 4 cm apart and 3 cm from a third town; the real distance is 20 km","map",{"a":4,"b":3,"A":20}],
  ["en","photo 10 cm by 15 cm enlarged to 20 cm wide","photo",{"a":10,"b":15,"A":20}],
  ["en","model car 25 cm long and 8 cm high, the real car is 4.5 m long","model",{"a":25,"b":8,"A":4.5}],
  ["es","foto de 10 cm por 15 cm ampliada a 25 cm de ancho","photo",{"a":10,"b":15,"A":25}],
  ["es","un palo de 1 m da una sombra de 1.6 m; la sombra del edificio es 24 m","shadow",{"a":1.6,"b":1,"A":24}],
  ["hi","समरूप त्रिभुज: छड़ी की ऊँचाई 1.5 मीटर, उसकी छाया 2 मीटर, मीनार की छाया 40 मीटर","shadow",{"a":2,"b":1.5,"A":40}],
  ["hi","मॉडल कार 20 सेमी लंबी, 6 सेमी ऊँची; असली कार 4 मीटर लंबी","model",{"a":20,"b":6,"A":4}],
  ["te","పటంలో రెండు ఊళ్ళ మధ్య 4 సెం.మీ, మరో దూరం 3 సెం.మీ; అసలు దూరం 20 కి.మీ","map",{"a":4,"b":3,"A":20}],
  ["te","సరూప త్రిభుజాలు: కర్ర ఎత్తు 2 మీటర్లు, దాని నీడ 3 మీటర్లు, గోపురం నీడ 45 మీటర్లు","shadow",{"a":3,"b":2,"A":45}],
  ["ta","புகைப்படம் 10 செ.மீ, 15 செ.மீ; 30 செ.மீ அகலத்துக்கு பெரிதாக்கப்பட்டது","photo",{"a":10,"b":15,"A":30}],
  ["ta","வரைபடத்தில் 5 செ.மீ, 2 செ.மீ; உண்மையான தூரம் 25 கி.மீ","map",{"a":5,"b":2,"A":25}],
  ["kn","ಆಟಿಕೆ ಕಾರು ಮಾದರಿ 25 ಸೆಂ.ಮೀ ಉದ್ದ, 8 ಸೆಂ.ಮೀ ಎತ್ತರ; ನಿಜವಾದ ಕಾರು 4.5 ಮೀಟರ್ ಉದ್ದ","model",{"a":25,"b":8,"A":4.5}],
  ["kn","ಸಮರೂಪ ತ್ರಿಭುಜ: ಕೋಲಿನ ಎತ್ತರ 1.5 ಮೀಟರ್, ಅದರ ನೆರಳು 2 ಮೀಟರ್, ಕಟ್ಟಡದ ನೆರಳು 30 ಮೀಟರ್","shadow",{"a":2,"b":1.5,"A":30}],
  ["en","basic proportionality theorem: roof beam parallel to the base, AD 2 m, DB 3 m, AE 2.4 m","roof",{"a":2,"b":3,"A":2.4}],
  ["es","teorema de Tales: viga del techo paralela a la base, AD 2 m, DB 3 m, AE 2.4 m","roof",{"a":2,"b":3,"A":2.4}],
  ["hi","आधारभूत समानुपातिकता प्रमेय: छत की कड़ी आधार के समांतर, 2 मीटर, 3 मीटर, 2.4 मीटर","roof",{"a":2,"b":3,"A":2.4}],
  ["te","ప్రాథమిక అనుపాత సిద్ధాంతం: పైకప్పు దూలం భూమికి సమాంతరం, 2 మీటర్లు, 3 మీటర్లు, 2.4 మీటర్లు","roof",{"a":2,"b":3,"A":2.4}],
  ["ta","அடிப்படை விகிதசமத் தேற்றம்: கூரை உத்தரம் அடிப்பக்கத்துக்கு இணை, 2 மீட்டர், 3 மீட்டர், 2.4 மீட்டர்","roof",{"a":2,"b":3,"A":2.4}],
  ["kn","ಮೂಲ ಸಮಾನುಪಾತ ಪ್ರಮೇಯ: ಛಾವಣಿಯ ತೊಲೆ ಪಾದಕ್ಕೆ ಸಮಾಂತರ, 2 ಮೀಟರ್, 3 ಮೀಟರ್, 2.4 ಮೀಟರ್","roof",{"a":2,"b":3,"A":2.4}]
],
// every string, by language; keys are written without the "similar." prefix
i18n:{
 en:{
   "sw.roof":"A roof is a triangle ABC with a beam DE fixed across it, parallel to the bottom BC (always the same distance apart). Along one side, AD = {a} m and DB = {b} m; along the other, AE = {A} m. How long is EC?","sw.bpt":"A line parallel to one side of a triangle cuts the other two sides in the <b>same ratio</b> (the same \"how many times bigger\").","sw.roofRatio":"So AE ÷ AD = {A} ÷ {a} {e} {per}: side AC is stretched {per} times compared with AB.","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>.","sw.roofTry":"Try it: change AE and watch the pink EC grow in the same proportion.","sw.q.shadow":"A stick {b} m tall casts a shadow {a} m long. At the same moment a tower's shadow is {A} m. How tall is the tower?","sw.q.map":"On a map, P to Q is {a} cm and Q to R is {b} cm. The real distance P to Q is {A} km. How far is Q to R?","sw.q.photo":"A photo is {a} cm wide and {b} cm tall. It is enlarged to {A} cm wide. How tall is the print?","sw.q.model":"A model car is {a} cm long and {b} cm high. The real car is {A} m long. How high is it?","sw.idea":"<b>Similar</b> shapes have the same angles; one is just an enlarged (or shrunk) copy, so <b>every length</b> is multiplied by the same number.","sw.match.shadow":"Matching sides: {A} ÷ {a} {e} {per}, so each 1 {us} on the stick shadow matches {per} {ul} on the tower shadow.","sw.match.map":"Matching sides: {A} ÷ {a} {e} {per}, so each 1 {us} on the map matches {per} {ul} on the ground.","sw.match.photo":"Matching sides: {A} ÷ {a} {e} {per}, so each 1 {us} on the photo matches {per} {ul} on the print.","sw.match.model":"Matching sides: {A} ÷ {a} {e} {per}, so each 1 {us} on the model matches {per} {ul} on the real car.","sw.then":"Then {b} × {per} {e} <b>{B} {ul}</b>.","sw.sameTime":"Both shadows must be measured at the same time, so the sun's angle is the same.","sw.scaleMap":"In the same units, the scale is 1 : {k}: the real land is {k} times bigger than the map.","sw.scaleMapSmall":"In the same units, the scale is 1 : {k}: the real land is smaller than the map (impossible for a real map or model: check the numbers).","sw.scaleModel":"In the same units, the scale is 1 : {k}: the real car is {k} times bigger than the model.","sw.scaleModelSmall":"In the same units, the scale is 1 : {k}: the real car is smaller than the model (impossible for a real map or model: check the numbers).","sw.area":"Lengths grew {k} times, but the paper area grows {k} × {k} {e} {k2} times.","sw.try":"Try it: change A (the big side) and watch the pink side B grow in the same proportion.",
  "name":"Similar Triangles & Scale",
  "fsub":"similar figures: equal angles, so matching sides are in one ratio: a ÷ A = b ÷ B = 1 ÷ k;  areas grow by k²",
  "idea":"Enlarge or shrink a shape without changing its angles and every length is multiplied by the same scale factor k.",
  "p.a":"a: side of the small figure","p.b":"b: other side of the small figure","p.A":"A: matching side of the large figure",
  "ex.shadow":"🗼 Shadow method for a tower","ex.map":"🗺️ Map scale","ex.photo":"🖼️ Photo enlargement","ex.model":"🚗 Model car",
  "shadow.la":"stick's shadow","shadow.lb":"stick height","shadow.lA":"tower's shadow","shadow.lB":"tower height","shadow.ns":"stick","shadow.nl":"tower",
  "map.la":"map distance PQ","map.lb":"map distance QR","map.lA":"real distance PQ","map.lB":"real distance QR","map.ns":"on the map","map.nl":"on the ground",
  "photo.la":"photo width","photo.lb":"photo height","photo.lA":"print width","photo.lB":"print height","photo.ns":"photo","photo.nl":"enlarged print",
  "model.la":"model length","model.lb":"model height","model.lA":"real length","model.lB":"real height","model.ns":"model","model.nl":"real car",
  "v.k":"scale factor","v.scale":"scale","v.area":"area grows",
  "t1":"Scale factor k = {A} {ul} ÷ {a} {us} = {k} (in the same units). Every length of the large figure is k times the matching small one.",
  "t2":"So {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}.",
  "t3.shadow":"Ask: why must both shadows be measured at the same time? (The sun's angle is the same, so the two triangles are similar.)",
  "t3.map":"Ask: on this map, how many km does 1 cm show? ({per} km)",
  "t3.photo":"Ask: the sides grew {k} times. How many times more paper does the print need? (k² = {k2})",
  "t3.model":"Ask: the model is 1 : {k}. If a model wheel is 3.5 cm across, how big is the real wheel? ({w} cm)",
  "t4":"Two triangles are similar when their angles are equal (AA). Then a ÷ A = b ÷ B: lengths scale by k, areas by k² and volumes by k³.",
  "q1.shadow":"On the board: a stick {b} m tall casts a shadow {a} m long. At the same time a tower's shadow is {A} m long. How tall is the tower?",
  "q1.map":"On the board: on a map, P is {a} cm from Q and Q is {b} cm from R. The real distance PQ is {A} km. Find the real distance QR and the scale.",
  "q1.photo":"On the board: a photo {a} cm wide and {b} cm high is enlarged to {A} cm wide. How high is the print, and how many times the area?",
  "q1.model":"On the board: a model car is {a} cm long and {b} cm high. The real car is {A} m long. How high is the real car, and what is the scale?",
  "s.area":"Area grows by k² = {k}² = {k2}","s.scale":"Scale = 1 : {k}",
  "q2":"A pole {h} m tall casts a shadow {s} m long. At the same time a building casts a shadow {S} m long. Find the height H of the building.",
  "s2":"The sun's rays make the same angle, so the triangles are similar: H ÷ h = shadow ÷ shadow.",
  "q3":"A map has a scale of 1 : {s}. Two villages are {d} cm apart on the map. How far apart are they in km?",
  "s3":"1 cm on the map = {s} cm on the ground",
  "q4":"Two triangles are similar. In the first, AB = {ab} cm and BC = {bc} cm; in the second, the matching side PQ = {pq} cm. Find QR, and how many times larger the area of the second triangle is.",
  "s4":"Area ratio = k² = {k}² = {k2}",
  "c.nts":"not to scale","c.area":"area × {k2}",
  "ex.roof":"🏠 Roof beam: basic proportionality theorem",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"The beam DE is parallel to BC, so it cuts both rafters in the same ratio: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (basic proportionality theorem, also called Thales' theorem).",
  "t2.bpt":"Converse: if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.",
  "t5":"Similarity tests: AA (two equal angles), SSS (all three sides in the same ratio) and SAS (two sides in the same ratio with the included angle equal).",
  "t6":"Pythagoras by similarity: the altitude to the hypotenuse splits a right triangle into two triangles similar to it, so AC² = AD × AB and BC² = BD × AB; adding gives AC² + BC² = AB².",
  "q1.roof":"On the board: DE ∥ BC with AD = {a} m, DB = {b} m and AE = {A} m. Find EC.",
  "s.bpt":"Basic proportionality theorem: AD ÷ DB = AE ÷ EC",
  "q5":"Triangle 1 has sides {s} cm; triangle 2 has sides {t} cm. Are they similar?",
  "s5":"SSS similarity: compare the three ratios",
  "a5y":"Yes: all three ratios are equal (SSS)",
  "a5n":"No: the ratios are not all equal",
  "q6":"In △A⁠B⁠C, DE ∥ BC with AD = {a} cm, DB = {b} cm and AE = {c} cm. Find EC.",
  "q7":"In a right triangle, the legs are {a} cm and {b} cm. Use similar triangles (or Pythagoras) to find the hypotenuse.",
  "s7":"The altitude to the hypotenuse makes similar triangles, which gives a² + b² = c²"
 },
 es:{
   "sw.roof":"Un techo es un triángulo ABC con una viga DE fija de lado a lado, paralela a la base BC (siempre a la misma distancia). En un lado, AD = {a} m y DB = {b} m; en el otro, AE = {A} m. ¿Cuánto mide EC?","sw.bpt":"Una recta paralela a un lado de un triángulo corta los otros dos lados en la <b>misma razón</b> (el mismo \"cuántas veces más grande\").","sw.roofRatio":"Así que AE ÷ AD = {A} ÷ {a} {e} {per}: el lado AC está estirado {per} veces respecto a AB.","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>.","sw.roofTry":"Pruébalo: cambia AE y mira cómo el lado rosa EC crece en la misma proporción.","sw.q.shadow":"Un palo de {b} m de alto da una sombra de {a} m. En ese mismo momento la sombra de una torre mide {A} m. ¿Qué altura tiene la torre?","sw.q.map":"En un mapa, de P a Q hay {a} cm y de Q a R hay {b} cm. La distancia real de P a Q es {A} km. ¿Cuánto hay de Q a R?","sw.q.photo":"Una foto mide {a} cm de ancho y {b} cm de alto. Se amplía hasta {A} cm de ancho. ¿Qué altura tiene la copia?","sw.q.model":"Un carro a escala mide {a} cm de largo y {b} cm de alto. El carro real mide {A} m de largo. ¿Qué altura tiene?","sw.idea":"Las figuras <b>semejantes</b> tienen los mismos ángulos; una es solo una copia ampliada (o reducida), así que <b>cada longitud</b> se multiplica por el mismo número.","sw.match.shadow":"Lados correspondientes: {A} ÷ {a} {e} {per}, así que cada 1 {us} de la sombra del palo corresponde a {per} {ul} de la sombra de la torre.","sw.match.map":"Lados correspondientes: {A} ÷ {a} {e} {per}, así que cada 1 {us} del mapa corresponde a {per} {ul} del terreno.","sw.match.photo":"Lados correspondientes: {A} ÷ {a} {e} {per}, así que cada 1 {us} de la foto corresponde a {per} {ul} de la copia.","sw.match.model":"Lados correspondientes: {A} ÷ {a} {e} {per}, así que cada 1 {us} del carro a escala corresponde a {per} {ul} del carro real.","sw.then":"Entonces {b} × {per} {e} <b>{B} {ul}</b>.","sw.sameTime":"Las dos sombras deben medirse a la misma hora, para que el ángulo del sol sea el mismo.","sw.scaleMap":"En las mismas unidades, la escala es 1 : {k}: el terreno real es {k} veces más grande que el mapa.","sw.scaleMapSmall":"En las mismas unidades, la escala es 1 : {k}: el terreno real es más pequeño que el mapa (imposible en un mapa o modelo real: revisa los números).","sw.scaleModel":"En las mismas unidades, la escala es 1 : {k}: el carro real es {k} veces más grande que el modelo.","sw.scaleModelSmall":"En las mismas unidades, la escala es 1 : {k}: el carro real es más pequeño que el modelo (imposible en un mapa o modelo real: revisa los números).","sw.area":"Las longitudes crecieron {k} veces, pero el área del papel crece {k} × {k} {e} {k2} veces.","sw.try":"Pruébalo: cambia A (el lado grande) y mira cómo el lado rosa B crece en la misma proporción.",
  "name":"Triángulos semejantes y escala",
  "fsub":"figuras semejantes: ángulos iguales, así que los lados correspondientes están en una razón: a ÷ A = b ÷ B = 1 ÷ k;  las áreas crecen k²",
  "idea":"Si se amplía o reduce una figura sin cambiar sus ángulos, cada longitud se multiplica por el mismo factor de escala k.",
  "p.a":"a: lado de la figura pequeña","p.b":"b: otro lado de la figura pequeña","p.A":"A: lado correspondiente de la figura grande",
  "ex.shadow":"🗼 Método de la sombra para una torre","ex.map":"🗺️ Escala de un mapa","ex.photo":"🖼️ Ampliación de una foto","ex.model":"🚗 Carro a escala",
  "shadow.la":"sombra del palo","shadow.lb":"altura del palo","shadow.lA":"sombra de la torre","shadow.lB":"altura de la torre","shadow.ns":"palo","shadow.nl":"torre",
  "map.la":"distancia PQ en el mapa","map.lb":"distancia QR en el mapa","map.lA":"distancia real PQ","map.lB":"distancia real QR","map.ns":"en el mapa","map.nl":"en el terreno",
  "photo.la":"ancho de la foto","photo.lb":"alto de la foto","photo.lA":"ancho de la copia","photo.lB":"alto de la copia","photo.ns":"foto","photo.nl":"copia ampliada",
  "model.la":"largo del modelo","model.lb":"alto del modelo","model.lA":"largo real","model.lB":"alto real","model.ns":"modelo","model.nl":"carro real",
  "v.k":"factor de escala","v.scale":"escala","v.area":"el área crece",
  "t1":"Factor de escala k = {A} {ul} ÷ {a} {us} = {k} (en las mismas unidades). Cada longitud de la figura grande es k veces la correspondiente de la pequeña.",
  "t2":"Entonces {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}.",
  "t3.shadow":"Pregunta: ¿por qué hay que medir las dos sombras a la misma hora? (El ángulo del sol es el mismo, así que los triángulos son semejantes.)",
  "t3.map":"Pregunta: en este mapa, ¿cuántos km representa 1 cm? ({per} km)",
  "t3.photo":"Pregunta: los lados crecieron {k} veces. ¿Cuántas veces más papel necesita la copia? (k² = {k2})",
  "t3.model":"Pregunta: el modelo es 1 : {k}. Si una rueda del modelo mide 3.5 cm, ¿cuánto mide la rueda real? ({w} cm)",
  "t4":"Dos triángulos son semejantes si sus ángulos son iguales (AA). Entonces a ÷ A = b ÷ B: las longitudes cambian k veces, las áreas k² y los volúmenes k³.",
  "q1.shadow":"En la pizarra: un palo de {b} m da una sombra de {a} m. A la misma hora la sombra de una torre mide {A} m. ¿Cuánto mide la torre?",
  "q1.map":"En la pizarra: en un mapa, P está a {a} cm de Q y Q a {b} cm de R. La distancia real PQ es {A} km. Halla la distancia real QR y la escala.",
  "q1.photo":"En la pizarra: una foto de {a} cm de ancho y {b} cm de alto se amplía a {A} cm de ancho. ¿Qué alto tiene la copia y cuántas veces el área?",
  "q1.model":"En la pizarra: un carro a escala mide {a} cm de largo y {b} cm de alto. El carro real mide {A} m de largo. ¿Qué alto tiene el carro real y cuál es la escala?",
  "s.area":"El área crece k² = {k}² = {k2}","s.scale":"Escala = 1 : {k}",
  "q2":"Un poste de {h} m da una sombra de {s} m. A la misma hora un edificio da una sombra de {S} m. Halla la altura H del edificio.",
  "s2":"Los rayos del sol forman el mismo ángulo, así que los triángulos son semejantes: H ÷ h = sombra ÷ sombra.",
  "q3":"Un mapa tiene escala 1 : {s}. Dos pueblos están a {d} cm en el mapa. ¿A cuántos km están en realidad?",
  "s3":"1 cm en el mapa = {s} cm en el terreno",
  "q4":"Dos triángulos son semejantes. En el primero, AB = {ab} cm y BC = {bc} cm; en el segundo, el lado correspondiente PQ = {pq} cm. Halla QR y cuántas veces mayor es el área del segundo triángulo.",
  "s4":"Razón de áreas = k² = {k}² = {k2}",
  "c.nts":"no está a escala","c.area":"área × {k2}",
  "ex.roof":"🏠 Viga del techo: teorema de Tales",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"La viga DE es paralela a BC, así que corta los dos pares en la misma razón: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (teorema de Tales o de proporcionalidad).",
  "t2.bpt":"Recíproco: si una recta divide dos lados de un triángulo en la misma razón, es paralela al tercer lado.",
  "t5":"Criterios de semejanza: AA (dos ángulos iguales), LLL (los tres lados en la misma razón) y LAL (dos lados en la misma razón con el ángulo comprendido igual).",
  "t6":"Pitágoras por semejanza: la altura sobre la hipotenusa divide el triángulo rectángulo en dos semejantes a él, así que AC² = AD × AB y BC² = BD × AB; al sumar, AC² + BC² = AB².",
  "q1.roof":"En la pizarra: DE ∥ BC con AD = {a} m, DB = {b} m y AE = {A} m. Halla EC.",
  "s.bpt":"Teorema de Tales: AD ÷ DB = AE ÷ EC",
  "q5":"El triángulo 1 tiene lados {s} cm; el triángulo 2, {t} cm. ¿Son semejantes?",
  "s5":"Semejanza LLL: compara las tres razones",
  "a5y":"Sí: las tres razones son iguales (LLL)",
  "a5n":"No: las razones no son todas iguales",
  "q6":"En △A⁠B⁠C, DE ∥ BC con AD = {a} cm, DB = {b} cm y AE = {c} cm. Halla EC.",
  "q7":"En un triángulo rectángulo los catetos miden {a} cm y {b} cm. Usa triángulos semejantes (o Pitágoras) para hallar la hipotenusa.",
  "s7":"La altura sobre la hipotenusa forma triángulos semejantes, de donde a² + b² = c²"
 },
 hi:{
   "sw.roof":"एक छत त्रिभुज ABC है, जिसके आर-पार एक कड़ी DE लगी है, जो नीचे की भुजा BC के समांतर है (हमेशा बराबर दूरी पर)। एक तरफ़ AD = {a} m और DB = {b} m है; दूसरी तरफ़ AE = {A} m है। EC कितना लंबा है?","sw.bpt":"त्रिभुज की एक भुजा के समांतर रेखा बाकी दो भुजाओं को <b>एक ही अनुपात</b> में काटती है (उतने ही \"गुना बड़ा\")।","sw.roofRatio":"तो AE ÷ AD = {A} ÷ {a} {e} {per}: भुजा AC, AB की तुलना में {per} गुना खिंची हुई है।","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>।","sw.roofTry":"करके देखिए: AE बदलिए और गुलाबी EC को उसी अनुपात में बढ़ते देखिए।","sw.q.shadow":"{b} m ऊँची एक छड़ी की छाया {a} m लंबी है। ठीक उसी समय एक मीनार की छाया {A} m है। मीनार कितनी ऊँची है?","sw.q.map":"मानचित्र पर P से Q तक {a} cm और Q से R तक {b} cm है। P से Q की असली दूरी {A} km है। Q से R कितनी दूर है?","sw.q.photo":"एक फ़ोटो {a} cm चौड़ी और {b} cm ऊँची है। उसे बड़ा करके {A} cm चौड़ा किया गया। बड़ी फ़ोटो कितनी ऊँची है?","sw.q.model":"एक मॉडल कार {a} cm लंबी और {b} cm ऊँची है। असली कार {A} m लंबी है। वह कितनी ऊँची है?","sw.idea":"<b>समरूप</b> आकृतियों के कोण बराबर होते हैं; एक आकृति दूसरी की बस बड़ी (या छोटी) नकल होती है, इसलिए <b>हर लंबाई</b> एक ही संख्या से गुणा होती है।","sw.match.shadow":"संगत भुजाएँ: {A} ÷ {a} {e} {per}, इसलिए छड़ी की छाया का हर 1 {us}, मीनार की छाया के {per} {ul} के बराबर है।","sw.match.map":"संगत भुजाएँ: {A} ÷ {a} {e} {per}, इसलिए मानचित्र का हर 1 {us}, ज़मीन पर {per} {ul} के बराबर है।","sw.match.photo":"संगत भुजाएँ: {A} ÷ {a} {e} {per}, इसलिए फ़ोटो का हर 1 {us}, बड़ी फ़ोटो के {per} {ul} के बराबर है।","sw.match.model":"संगत भुजाएँ: {A} ÷ {a} {e} {per}, इसलिए मॉडल का हर 1 {us}, असली कार के {per} {ul} के बराबर है।","sw.then":"फिर {b} × {per} {e} <b>{B} {ul}</b>।","sw.sameTime":"दोनों छायाएँ एक ही समय पर नापनी चाहिए, ताकि सूरज का कोण एक जैसा रहे।","sw.scaleMap":"एक ही इकाई में पैमाना 1 : {k} है: असली ज़मीन मानचित्र से {k} गुना बड़ी है।","sw.scaleMapSmall":"एक ही इकाई में पैमाना 1 : {k} है: असली ज़मीन मानचित्र से छोटी है (असली मानचित्र या मॉडल में यह असंभव है: संख्याएँ जाँचिए)।","sw.scaleModel":"एक ही इकाई में पैमाना 1 : {k} है: असली कार मॉडल से {k} गुना बड़ी है।","sw.scaleModelSmall":"एक ही इकाई में पैमाना 1 : {k} है: असली कार मॉडल से छोटी है (असली मानचित्र या मॉडल में यह असंभव है: संख्याएँ जाँचिए)।","sw.area":"लंबाइयाँ {k} गुना बढ़ीं, पर कागज़ का क्षेत्रफल {k} × {k} {e} {k2} गुना बढ़ता है।","sw.try":"करके देखिए: A (बड़ी भुजा) बदलिए और गुलाबी भुजा B को उसी अनुपात में बढ़ते देखिए।",
  "name":"समरूप त्रिभुज और पैमाना",
  "fsub":"समरूप आकृतियाँ: कोण बराबर, इसलिए संगत भुजाएँ एक ही अनुपात में: a ÷ A = b ÷ B = 1 ÷ k;  क्षेत्रफल k² गुना",
  "idea":"किसी आकृति को कोण बदले बिना बड़ा या छोटा करें तो हर लंबाई उसी स्केल गुणक k से गुणा हो जाती है।",
  "p.a":"a: छोटी आकृति की भुजा","p.b":"b: छोटी आकृति की दूसरी भुजा","p.A":"A: बड़ी आकृति की संगत भुजा",
  "ex.shadow":"🗼 छाया विधि से मीनार की ऊँचाई","ex.map":"🗺️ मानचित्र का पैमाना","ex.photo":"🖼️ फ़ोटो बड़ा करना","ex.model":"🚗 मॉडल कार",
  "shadow.la":"छड़ी की छाया","shadow.lb":"छड़ी की ऊँचाई","shadow.lA":"मीनार की छाया","shadow.lB":"मीनार की ऊँचाई","shadow.ns":"छड़ी","shadow.nl":"मीनार",
  "map.la":"मानचित्र पर दूरी PQ","map.lb":"मानचित्र पर दूरी QR","map.lA":"वास्तविक दूरी PQ","map.lB":"वास्तविक दूरी QR","map.ns":"मानचित्र पर","map.nl":"ज़मीन पर",
  "photo.la":"फ़ोटो की चौड़ाई","photo.lb":"फ़ोटो की ऊँचाई","photo.lA":"प्रिंट की चौड़ाई","photo.lB":"प्रिंट की ऊँचाई","photo.ns":"फ़ोटो","photo.nl":"बड़ा प्रिंट",
  "model.la":"मॉडल की लंबाई","model.lb":"मॉडल की ऊँचाई","model.lA":"असली लंबाई","model.lB":"असली ऊँचाई","model.ns":"मॉडल","model.nl":"असली कार",
  "v.k":"स्केल गुणक","v.scale":"पैमाना","v.area":"क्षेत्रफल गुना",
  "t1":"स्केल गुणक k = {A} {ul} ÷ {a} {us} = {k} (एक ही इकाई में)। बड़ी आकृति की हर लंबाई छोटी आकृति की संगत लंबाई की k गुना है।",
  "t2":"इसलिए {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}।",
  "t3.shadow":"पूछिए: दोनों छायाएँ एक ही समय क्यों नापनी चाहिए? (सूर्य का कोण वही रहता है, इसलिए दोनों त्रिभुज समरूप हैं।)",
  "t3.map":"पूछिए: इस मानचित्र पर 1 cm कितने km दिखाता है? ({per} km)",
  "t3.photo":"पूछिए: भुजाएँ {k} गुना हुईं। प्रिंट में कितने गुना कागज़ लगेगा? (k² = {k2})",
  "t3.model":"पूछिए: मॉडल 1 : {k} है। मॉडल का पहिया 3.5 cm का हो तो असली पहिया कितना बड़ा है? ({w} cm)",
  "t4":"दो त्रिभुज समरूप होते हैं जब उनके कोण बराबर हों (AA)। तब a ÷ A = b ÷ B: लंबाइयाँ k गुना, क्षेत्रफल k² गुना और आयतन k³ गुना।",
  "q1.shadow":"बोर्ड पर: {b} m ऊँची छड़ी की छाया {a} m लंबी है। उसी समय एक मीनार की छाया {A} m है। मीनार कितनी ऊँची है?",
  "q1.map":"बोर्ड पर: मानचित्र पर P से Q की दूरी {a} cm और Q से R की दूरी {b} cm है। वास्तविक दूरी PQ = {A} km। वास्तविक दूरी QR और पैमाना ज्ञात कीजिए।",
  "q1.photo":"बोर्ड पर: {a} cm चौड़े और {b} cm ऊँचे फ़ोटो को {A} cm चौड़ा किया गया। प्रिंट कितना ऊँचा है, और क्षेत्रफल कितने गुना है?",
  "q1.model":"बोर्ड पर: मॉडल कार {a} cm लंबी और {b} cm ऊँची है। असली कार {A} m लंबी है। असली कार कितनी ऊँची है, और पैमाना क्या है?",
  "s.area":"क्षेत्रफल k² = {k}² = {k2} गुना","s.scale":"पैमाना = 1 : {k}",
  "q2":"{h} m ऊँचे खंभे की छाया {s} m है। उसी समय एक इमारत की छाया {S} m है। इमारत की ऊँचाई H ज्ञात कीजिए।",
  "s2":"सूर्य की किरणें एक ही कोण बनाती हैं, इसलिए त्रिभुज समरूप हैं: H ÷ h = छाया ÷ छाया।",
  "q3":"एक मानचित्र का पैमाना 1 : {s} है। मानचित्र पर दो गाँव {d} cm दूर हैं। वास्तव में वे कितने km दूर हैं?",
  "s3":"मानचित्र पर 1 cm = ज़मीन पर {s} cm",
  "q4":"दो त्रिभुज समरूप हैं। पहले में AB = {ab} cm और BC = {bc} cm; दूसरे में संगत भुजा PQ = {pq} cm। QR ज्ञात कीजिए, और दूसरे त्रिभुज का क्षेत्रफल कितने गुना है?",
  "s4":"क्षेत्रफलों का अनुपात = k² = {k}² = {k2}",
  "c.nts":"पैमाने पर नहीं","c.area":"क्षेत्रफल × {k2}",
  "ex.roof":"🏠 छत की कड़ी: आधारभूत समानुपातिकता प्रमेय",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"कड़ी DE, BC के समांतर है, इसलिए वह दोनों धरनों को एक ही अनुपात में काटती है: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (आधारभूत समानुपातिकता प्रमेय, थेल्स प्रमेय)।",
  "t2.bpt":"विलोम: यदि कोई रेखा त्रिभुज की दो भुजाओं को एक ही अनुपात में बाँटे, तो वह तीसरी भुजा के समांतर होती है।",
  "t5":"समरूपता की कसौटियाँ: कोण-कोण (दो बराबर कोण), भुजा-भुजा-भुजा (तीनों भुजाएँ एक अनुपात में) और भुजा-कोण-भुजा (दो भुजाएँ एक अनुपात में और बीच का कोण बराबर)।",
  "t6":"समरूपता से पाइथागोरस: कर्ण पर डाला लंब समकोण त्रिभुज को दो समरूप त्रिभुजों में बाँटता है, इसलिए AC² = AD × AB और BC² = BD × AB; जोड़ने पर AC² + BC² = AB²।",
  "q1.roof":"बोर्ड पर: DE ∥ BC, AD = {a} m, DB = {b} m और AE = {A} m। EC ज्ञात कीजिए।",
  "s.bpt":"आधारभूत समानुपातिकता प्रमेय: AD ÷ DB = AE ÷ EC",
  "q5":"त्रिभुज 1 की भुजाएँ {s} cm हैं; त्रिभुज 2 की {t} cm। क्या वे समरूप हैं?",
  "s5":"भुजा-भुजा-भुजा समरूपता: तीनों अनुपातों की तुलना कीजिए",
  "a5y":"हाँ: तीनों अनुपात बराबर हैं",
  "a5n":"नहीं: सभी अनुपात बराबर नहीं हैं",
  "q6":"△A⁠B⁠C में DE ∥ BC, AD = {a} cm, DB = {b} cm और AE = {c} cm। EC ज्ञात कीजिए।",
  "q7":"एक समकोण त्रिभुज की भुजाएँ {a} cm और {b} cm हैं। समरूप त्रिभुजों (या पाइथागोरस) से कर्ण ज्ञात कीजिए।",
  "s7":"कर्ण पर लंब समरूप त्रिभुज बनाता है, जिससे a² + b² = c² मिलता है"
 },
 te:{
   "sw.roof":"ఒక పైకప్పు త్రిభుజం ABC, దానికి అడ్డంగా ఒక దూలం DE బిగించి ఉంది, అది కింది భుజం BC కి సమాంతరం (ఎప్పుడూ ఒకే దూరంలో). ఒక వైపు AD = {a} m, DB = {b} m; మరో వైపు AE = {A} m. EC పొడవు ఎంత?","sw.bpt":"త్రిభుజంలో ఒక భుజానికి సమాంతరంగా ఉన్న రేఖ మిగతా రెండు భుజాలను <b>ఒకే నిష్పత్తిలో</b> విభజిస్తుంది (అన్నే \"రెట్లు పెద్దది\").","sw.roofRatio":"కాబట్టి AE ÷ AD = {A} ÷ {a} {e} {per}: భుజం AC, AB తో పోలిస్తే {per} రెట్లు సాగింది.","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>.","sw.roofTry":"ప్రయత్నించండి: AE మార్చి, గులాబీ రంగు EC అదే నిష్పత్తిలో పెరగడం చూడండి.","sw.q.shadow":"ఎత్తు {b} m ఉన్న కర్ర నీడ పొడవు {a} m. అదే సమయంలో ఒక గోపురం నీడ {A} m. గోపురం ఎత్తు ఎంత?","sw.q.map":"పటంలో P నుంచి Q కు {a} cm, Q నుంచి R కు {b} cm. P నుంచి Q కు అసలు దూరం {A} km. Q నుంచి R కు ఎంత దూరం?","sw.q.photo":"ఒక ఫోటో వెడల్పు {a} cm, ఎత్తు {b} cm. దాన్ని వెడల్పు {A} cm అయ్యేలా పెద్దది చేశారు. పెద్ద ఫోటో ఎత్తు ఎంత?","sw.q.model":"ఒక నమూనా కారు పొడవు {a} cm, ఎత్తు {b} cm. అసలు కారు పొడవు {A} m. దాని ఎత్తు ఎంత?","sw.idea":"<b>సరూప</b> ఆకారాలకు కోణాలు ఒకటే; ఒకటి మరొకదానికి పెద్దది (లేదా చిన్నది) చేసిన నకలు మాత్రమే, కాబట్టి <b>ప్రతి పొడవూ</b> ఒకే సంఖ్యతో గుణించబడుతుంది.","sw.match.shadow":"అనురూప భుజాలు: {A} ÷ {a} {e} {per}, కాబట్టి కర్ర నీడలోని ప్రతి 1 {us} గోపురం నీడలో {per} {ul} కి సమానం.","sw.match.map":"అనురూప భుజాలు: {A} ÷ {a} {e} {per}, కాబట్టి పటంలోని ప్రతి 1 {us} నేలపై {per} {ul} కి సమానం.","sw.match.photo":"అనురూప భుజాలు: {A} ÷ {a} {e} {per}, కాబట్టి ఫోటోలోని ప్రతి 1 {us} పెద్ద ఫోటోలో {per} {ul} కి సమానం.","sw.match.model":"అనురూప భుజాలు: {A} ÷ {a} {e} {per}, కాబట్టి నమూనాలోని ప్రతి 1 {us} అసలు కారులో {per} {ul} కి సమానం.","sw.then":"తర్వాత {b} × {per} {e} <b>{B} {ul}</b>.","sw.sameTime":"రెండు నీడలనూ ఒకే సమయంలో కొలవాలి, అప్పుడు సూర్యుని కోణం ఒకటే ఉంటుంది.","sw.scaleMap":"ఒకే ప్రమాణాల్లో స్కేలు 1 : {k}: అసలు నేల పటం కంటే {k} రెట్లు పెద్దది.","sw.scaleMapSmall":"ఒకే ప్రమాణాల్లో స్కేలు 1 : {k}: అసలు నేల పటం కంటే చిన్నది (నిజమైన పటం లేదా నమూనాకు ఇది అసాధ్యం: సంఖ్యలను సరిచూడండి).","sw.scaleModel":"ఒకే ప్రమాణాల్లో స్కేలు 1 : {k}: అసలు కారు నమూనా కంటే {k} రెట్లు పెద్దది.","sw.scaleModelSmall":"ఒకే ప్రమాణాల్లో స్కేలు 1 : {k}: అసలు కారు నమూనా కంటే చిన్నది (నిజమైన పటం లేదా నమూనాకు ఇది అసాధ్యం: సంఖ్యలను సరిచూడండి).","sw.area":"పొడవులు {k} రెట్లు పెరిగాయి, కానీ కాగితం వైశాల్యం {k} × {k} {e} {k2} రెట్లు పెరుగుతుంది.","sw.try":"ప్రయత్నించండి: A (పెద్ద భుజం) మార్చి, గులాబీ రంగు భుజం B అదే నిష్పత్తిలో పెరగడం చూడండి.",
  "name":"సరూప త్రిభుజాలు, స్కేలు",
  "fsub":"సరూప పటాలు: కోణాలు సమానం, కాబట్టి అనురూప భుజాలు ఒకే నిష్పత్తిలో: a ÷ A = b ÷ B = 1 ÷ k;  వైశాల్యాలు k² రెట్లు",
  "idea":"ఒక ఆకారాన్ని కోణాలు మార్చకుండా పెద్దది లేదా చిన్నది చేస్తే ప్రతి పొడవు అదే స్కేలు కారకం k తో గుణించబడుతుంది.",
  "p.a":"a: చిన్న పటం భుజం","p.b":"b: చిన్న పటం మరో భుజం","p.A":"A: పెద్ద పటం అనురూప భుజం",
  "ex.shadow":"🗼 నీడ పద్ధతితో గోపురం ఎత్తు","ex.map":"🗺️ పటం స్కేలు","ex.photo":"🖼️ ఫోటో పెద్దది చేయడం","ex.model":"🚗 నమూనా కారు",
  "shadow.la":"కర్ర నీడ","shadow.lb":"కర్ర ఎత్తు","shadow.lA":"గోపురం నీడ","shadow.lB":"గోపురం ఎత్తు","shadow.ns":"కర్ర","shadow.nl":"గోపురం",
  "map.la":"పటంపై దూరం PQ","map.lb":"పటంపై దూరం QR","map.lA":"అసలు దూరం PQ","map.lB":"అసలు దూరం QR","map.ns":"పటంపై","map.nl":"నేలపై",
  "photo.la":"ఫోటో వెడల్పు","photo.lb":"ఫోటో ఎత్తు","photo.lA":"ప్రింట్ వెడల్పు","photo.lB":"ప్రింట్ ఎత్తు","photo.ns":"ఫోటో","photo.nl":"పెద్ద ప్రింట్",
  "model.la":"నమూనా పొడవు","model.lb":"నమూనా ఎత్తు","model.lA":"అసలు పొడవు","model.lB":"అసలు ఎత్తు","model.ns":"నమూనా","model.nl":"అసలు కారు",
  "v.k":"స్కేలు కారకం","v.scale":"స్కేలు","v.area":"వైశాల్యం పెరుగుదల",
  "t1":"స్కేలు కారకం k = {A} {ul} ÷ {a} {us} = {k} (ఒకే ప్రమాణాల్లో). పెద్ద పటంలో ప్రతి పొడవు చిన్న పటంలోని అనురూప పొడవుకు k రెట్లు.",
  "t2":"కాబట్టి {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}.",
  "t3.shadow":"అడగండి: రెండు నీడలను ఒకే సమయంలో ఎందుకు కొలవాలి? (సూర్యుని కోణం ఒకటే, కాబట్టి రెండు త్రిభుజాలు సరూపాలు.)",
  "t3.map":"అడగండి: ఈ పటంలో 1 cm ఎన్ని km ను చూపుతుంది? ({per} km)",
  "t3.photo":"అడగండి: భుజాలు {k} రెట్లు పెరిగాయి. ప్రింట్‌కు ఎన్ని రెట్లు కాగితం కావాలి? (k² = {k2})",
  "t3.model":"అడగండి: నమూనా 1 : {k}. నమూనా చక్రం 3.5 cm అయితే అసలు చక్రం ఎంత? ({w} cm)",
  "t4":"కోణాలు సమానమైతే (AA) రెండు త్రిభుజాలు సరూపాలు. అప్పుడు a ÷ A = b ÷ B: పొడవులు k రెట్లు, వైశాల్యాలు k² రెట్లు, ఘనపరిమాణాలు k³ రెట్లు.",
  "q1.shadow":"బోర్డుపై: {b} m ఎత్తైన కర్ర నీడ {a} m. అదే సమయంలో ఒక గోపురం నీడ {A} m. గోపురం ఎత్తు ఎంత?",
  "q1.map":"బోర్డుపై: పటంపై P నుండి Q కు {a} cm, Q నుండి R కు {b} cm. అసలు దూరం PQ = {A} km. అసలు దూరం QR, స్కేలు కనుగొనండి.",
  "q1.photo":"బోర్డుపై: {a} cm వెడల్పు, {b} cm ఎత్తు ఉన్న ఫోటోను {A} cm వెడల్పుకు పెద్దది చేశారు. ప్రింట్ ఎత్తు ఎంత, వైశాల్యం ఎన్ని రెట్లు?",
  "q1.model":"బోర్డుపై: నమూనా కారు పొడవు {a} cm, ఎత్తు {b} cm. అసలు కారు పొడవు {A} m. అసలు కారు ఎత్తు ఎంత, స్కేలు ఎంత?",
  "s.area":"వైశాల్యం k² = {k}² = {k2} రెట్లు","s.scale":"స్కేలు = 1 : {k}",
  "q2":"{h} m ఎత్తైన స్తంభం నీడ {s} m. అదే సమయంలో ఒక భవనం నీడ {S} m. భవనం ఎత్తు H కనుగొనండి.",
  "s2":"సూర్యకిరణాలు ఒకే కోణం చేస్తాయి, కాబట్టి త్రిభుజాలు సరూపాలు: H ÷ h = నీడ ÷ నీడ.",
  "q3":"ఒక పటం స్కేలు 1 : {s}. పటంపై రెండు గ్రామాల మధ్య దూరం {d} cm. అసలు దూరం ఎన్ని km?",
  "s3":"పటంపై 1 cm = నేలపై {s} cm",
  "q4":"రెండు త్రిభుజాలు సరూపాలు. మొదటిదానిలో AB = {ab} cm, BC = {bc} cm; రెండోదానిలో అనురూప భుజం PQ = {pq} cm. QR కనుగొనండి; రెండో త్రిభుజం వైశాల్యం ఎన్ని రెట్లు?",
  "s4":"వైశాల్యాల నిష్పత్తి = k² = {k}² = {k2}",
  "c.nts":"స్కేలు ప్రకారం కాదు","c.area":"వైశాల్యం × {k2}",
  "ex.roof":"🏠 పైకప్పు దూలం: ప్రాథమిక అనుపాత సిద్ధాంతం",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"దూలం DE, BC కి సమాంతరం, కాబట్టి రెండు వాసాలను ఒకే నిష్పత్తిలో విభజిస్తుంది: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (ప్రాథమిక అనుపాత సిద్ధాంతం, థేల్స్ సిద్ధాంతం).",
  "t2.bpt":"విపర్యయం: ఒక రేఖ త్రిభుజంలో రెండు భుజాలను ఒకే నిష్పత్తిలో విభజిస్తే అది మూడో భుజానికి సమాంతరం.",
  "t5":"సరూపత నియమాలు: కో.కో (రెండు సమాన కోణాలు), భు.భు.భు (మూడు భుజాలు ఒకే నిష్పత్తిలో), భు.కో.భు (రెండు భుజాలు ఒకే నిష్పత్తిలో, మధ్య కోణం సమానం).",
  "t6":"సరూపతతో పైథాగరస్: కర్ణంపై లంబం లంబకోణ త్రిభుజాన్ని దానికి సరూపమైన రెండు త్రిభుజాలుగా విభజిస్తుంది, కాబట్టి AC² = AD × AB, BC² = BD × AB; కలిపితే AC² + BC² = AB².",
  "q1.roof":"బోర్డుపై: DE ∥ BC, AD = {a} m, DB = {b} m, AE = {A} m. EC కనుక్కోండి.",
  "s.bpt":"ప్రాథమిక అనుపాత సిద్ధాంతం: AD ÷ DB = AE ÷ EC",
  "q5":"త్రిభుజం 1 భుజాలు {s} cm; త్రిభుజం 2 భుజాలు {t} cm. అవి సరూపాలా?",
  "s5":"భు.భు.భు సరూపత: మూడు నిష్పత్తులను పోల్చండి",
  "a5y":"అవును: మూడు నిష్పత్తులు సమానం",
  "a5n":"కాదు: నిష్పత్తులన్నీ సమానం కావు",
  "q6":"△A⁠B⁠C లో DE ∥ BC, AD = {a} cm, DB = {b} cm, AE = {c} cm. EC కనుక్కోండి.",
  "q7":"ఒక లంబకోణ త్రిభుజ భుజాలు {a} cm, {b} cm. సరూప త్రిభుజాలతో (లేదా పైథాగరస్‌తో) కర్ణం కనుక్కోండి.",
  "s7":"కర్ణంపై లంబం సరూప త్రిభుజాలను ఇస్తుంది, దాని నుండి a² + b² = c²"
 },
 ta:{
   "sw.roof":"ஒரு கூரை முக்கோணம் ABC; அதன் குறுக்கே உத்தரம் DE பொருத்தப்பட்டுள்ளது, அது அடிப்பக்கம் BC க்கு இணை (எப்போதும் அதே இடைவெளி). ஒரு பக்கத்தில் AD = {a} m, DB = {b} m; மறு பக்கத்தில் AE = {A} m. EC எவ்வளவு நீளம்?","sw.bpt":"முக்கோணத்தின் ஒரு பக்கத்துக்கு இணையான கோடு மற்ற இரண்டு பக்கங்களையும் <b>ஒரே விகிதத்தில்</b> பிரிக்கிறது (அதே \"எத்தனை மடங்கு பெரியது\").","sw.roofRatio":"எனவே AE ÷ AD = {A} ÷ {a} {e} {per}: பக்கம் AC, AB ஐ விட {per} மடங்கு நீண்டுள்ளது.","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>.","sw.roofTry":"முயன்று பாருங்கள்: AE ஐ மாற்றி, இளஞ்சிவப்பு EC அதே விகிதத்தில் வளர்வதைப் பாருங்கள்.","sw.q.shadow":"{b} m உயரமுள்ள குச்சியின் நிழல் {a} m நீளம். அதே நேரத்தில் ஒரு கோபுரத்தின் நிழல் {A} m. கோபுரம் எவ்வளவு உயரம்?","sw.q.map":"வரைபடத்தில் P இலிருந்து Q வரை {a} cm, Q இலிருந்து R வரை {b} cm. P இலிருந்து Q வரை உண்மையான தூரம் {A} km. Q இலிருந்து R வரை எவ்வளவு தூரம்?","sw.q.photo":"ஒரு புகைப்படம் {a} cm அகலம், {b} cm உயரம். அதை {A} cm அகலத்துக்குப் பெரிதாக்குகிறார்கள். பெரிய படம் எவ்வளவு உயரம்?","sw.q.model":"ஒரு மாதிரிக் கார் {a} cm நீளம், {b} cm உயரம். உண்மையான கார் {A} m நீளம். அது எவ்வளவு உயரம்?","sw.idea":"<b>வடிவொத்த</b> உருவங்களுக்குக் கோணங்கள் ஒன்றே; ஒன்று மற்றதன் பெரிதாக்கிய (அல்லது சிறிதாக்கிய) நகல் மட்டுமே, எனவே <b>ஒவ்வொரு நீளமும்</b> அதே எண்ணால் பெருக்கப்படுகிறது.","sw.match.shadow":"ஒத்த பக்கங்கள்: {A} ÷ {a} {e} {per}, எனவே குச்சியின் நிழலில் ஒவ்வொரு 1 {us} உம் கோபுர நிழலில் {per} {ul} க்குச் சமம்.","sw.match.map":"ஒத்த பக்கங்கள்: {A} ÷ {a} {e} {per}, எனவே வரைபடத்தில் ஒவ்வொரு 1 {us} உம் தரையில் {per} {ul} க்குச் சமம்.","sw.match.photo":"ஒத்த பக்கங்கள்: {A} ÷ {a} {e} {per}, எனவே புகைப்படத்தில் ஒவ்வொரு 1 {us} உம் பெரிய படத்தில் {per} {ul} க்குச் சமம்.","sw.match.model":"ஒத்த பக்கங்கள்: {A} ÷ {a} {e} {per}, எனவே மாதிரியில் ஒவ்வொரு 1 {us} உம் உண்மையான காரில் {per} {ul} க்குச் சமம்.","sw.then":"பிறகு {b} × {per} {e} <b>{B} {ul}</b>.","sw.sameTime":"இரண்டு நிழல்களையும் ஒரே நேரத்தில் அளக்க வேண்டும், அப்போதுதான் சூரியனின் கோணம் ஒன்றாக இருக்கும்.","sw.scaleMap":"ஒரே அலகுகளில் அளவுகோல் 1 : {k}: உண்மையான நிலம் வரைபடத்தை விட {k} மடங்கு பெரியது.","sw.scaleMapSmall":"ஒரே அலகுகளில் அளவுகோல் 1 : {k}: உண்மையான நிலம் வரைபடத்தை விடச் சிறியது (உண்மையான வரைபடம் அல்லது மாதிரிக்கு இது இயலாது: எண்களைச் சரிபாருங்கள்).","sw.scaleModel":"ஒரே அலகுகளில் அளவுகோல் 1 : {k}: உண்மையான கார் மாதிரியை விட {k} மடங்கு பெரியது.","sw.scaleModelSmall":"ஒரே அலகுகளில் அளவுகோல் 1 : {k}: உண்மையான கார் மாதிரியை விடச் சிறியது (உண்மையான வரைபடம் அல்லது மாதிரிக்கு இது இயலாது: எண்களைச் சரிபாருங்கள்).","sw.area":"நீளங்கள் {k} மடங்கு வளர்ந்தன, ஆனால் காகிதத்தின் பரப்பு {k} × {k} {e} {k2} மடங்கு வளர்கிறது.","sw.try":"முயன்று பாருங்கள்: A (பெரிய பக்கம்) ஐ மாற்றி, இளஞ்சிவப்புப் பக்கம் B அதே விகிதத்தில் வளர்வதைப் பாருங்கள்.",
  "name":"வடிவொத்த முக்கோணங்களும் அளவுகோலும்",
  "fsub":"வடிவொத்த உருவங்கள்: கோணங்கள் சமம், எனவே ஒத்த பக்கங்கள் ஒரே விகிதத்தில்: a ÷ A = b ÷ B = 1 ÷ k;  பரப்புகள் k² மடங்கு",
  "idea":"ஓர் உருவத்தின் கோணங்களை மாற்றாமல் பெரிதாக்கினால் அல்லது சிறிதாக்கினால், ஒவ்வொரு நீளமும் அதே அளவுக் காரணி k ஆல் பெருக்கப்படும்.",
  "p.a":"a: சிறிய உருவத்தின் பக்கம்","p.b":"b: சிறிய உருவத்தின் மற்றொரு பக்கம்","p.A":"A: பெரிய உருவத்தின் ஒத்த பக்கம்",
  "ex.shadow":"🗼 நிழல் முறையில் கோபுர உயரம்","ex.map":"🗺️ வரைபட அளவுகோல்","ex.photo":"🖼️ புகைப்படத்தைப் பெரிதாக்குதல்","ex.model":"🚗 மாதிரிக் கார்",
  "shadow.la":"குச்சியின் நிழல்","shadow.lb":"குச்சியின் உயரம்","shadow.lA":"கோபுரத்தின் நிழல்","shadow.lB":"கோபுரத்தின் உயரம்","shadow.ns":"குச்சி","shadow.nl":"கோபுரம்",
  "map.la":"வரைபடத்தில் தூரம் PQ","map.lb":"வரைபடத்தில் தூரம் QR","map.lA":"உண்மைத் தூரம் PQ","map.lB":"உண்மைத் தூரம் QR","map.ns":"வரைபடத்தில்","map.nl":"நிலத்தில்",
  "photo.la":"புகைப்பட அகலம்","photo.lb":"புகைப்பட உயரம்","photo.lA":"பிரதியின் அகலம்","photo.lB":"பிரதியின் உயரம்","photo.ns":"புகைப்படம்","photo.nl":"பெரிய பிரதி",
  "model.la":"மாதிரியின் நீளம்","model.lb":"மாதிரியின் உயரம்","model.lA":"உண்மை நீளம்","model.lB":"உண்மை உயரம்","model.ns":"மாதிரி","model.nl":"உண்மைக் கார்",
  "v.k":"அளவுக் காரணி","v.scale":"அளவுகோல்","v.area":"பரப்பு பெருக்கம்",
  "t1":"அளவுக் காரணி k = {A} {ul} ÷ {a} {us} = {k} (ஒரே அலகில்). பெரிய உருவத்தின் ஒவ்வொரு நீளமும் சிறியதன் ஒத்த நீளத்தின் k மடங்கு.",
  "t2":"எனவே {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}.",
  "t3.shadow":"கேளுங்கள்: இரண்டு நிழல்களையும் ஏன் ஒரே நேரத்தில் அளக்க வேண்டும்? (சூரியனின் கோணம் ஒன்றே, எனவே முக்கோணங்கள் வடிவொத்தவை.)",
  "t3.map":"கேளுங்கள்: இந்த வரைபடத்தில் 1 cm எத்தனை km ஐக் காட்டுகிறது? ({per} km)",
  "t3.photo":"கேளுங்கள்: பக்கங்கள் {k} மடங்கு ஆயின. பிரதிக்கு எத்தனை மடங்கு காகிதம் வேண்டும்? (k² = {k2})",
  "t3.model":"கேளுங்கள்: மாதிரி 1 : {k}. மாதிரிச் சக்கரம் 3.5 cm எனில் உண்மைச் சக்கரம் எவ்வளவு? ({w} cm)",
  "t4":"கோணங்கள் சமமெனில் (AA) இரண்டு முக்கோணங்கள் வடிவொத்தவை. அப்போது a ÷ A = b ÷ B: நீளங்கள் k மடங்கு, பரப்புகள் k² மடங்கு, கனஅளவுகள் k³ மடங்கு.",
  "q1.shadow":"பலகையில்: {b} m உயரக் குச்சியின் நிழல் {a} m. அதே நேரத்தில் ஒரு கோபுரத்தின் நிழல் {A} m. கோபுரத்தின் உயரம் என்ன?",
  "q1.map":"பலகையில்: வரைபடத்தில் P இலிருந்து Q {a} cm, Q இலிருந்து R {b} cm. உண்மைத் தூரம் PQ = {A} km. உண்மைத் தூரம் QR, அளவுகோல் காண்க.",
  "q1.photo":"பலகையில்: {a} cm அகலம், {b} cm உயரம் உள்ள புகைப்படம் {A} cm அகலத்துக்குப் பெரிதாக்கப்பட்டது. பிரதியின் உயரம் என்ன, பரப்பு எத்தனை மடங்கு?",
  "q1.model":"பலகையில்: மாதிரிக் கார் {a} cm நீளம், {b} cm உயரம். உண்மைக் கார் {A} m நீளம். உண்மைக் காரின் உயரம் என்ன, அளவுகோல் என்ன?",
  "s.area":"பரப்பு k² = {k}² = {k2} மடங்கு","s.scale":"அளவுகோல் = 1 : {k}",
  "q2":"{h} m உயரக் கம்பத்தின் நிழல் {s} m. அதே நேரத்தில் ஒரு கட்டடத்தின் நிழல் {S} m. கட்டடத்தின் உயரம் H காண்க.",
  "s2":"சூரியக் கதிர்கள் ஒரே கோணம் அமைக்கின்றன, எனவே முக்கோணங்கள் வடிவொத்தவை: H ÷ h = நிழல் ÷ நிழல்.",
  "q3":"ஒரு வரைபடத்தின் அளவுகோல் 1 : {s}. வரைபடத்தில் இரண்டு ஊர்கள் {d} cm இடைவெளியில் உள்ளன. உண்மையில் எத்தனை km?",
  "s3":"வரைபடத்தில் 1 cm = நிலத்தில் {s} cm",
  "q4":"இரண்டு முக்கோணங்கள் வடிவொத்தவை. முதலாவதில் AB = {ab} cm, BC = {bc} cm; இரண்டாவதில் ஒத்த பக்கம் PQ = {pq} cm. QR காண்க; இரண்டாவது முக்கோணத்தின் பரப்பு எத்தனை மடங்கு?",
  "s4":"பரப்புகளின் விகிதம் = k² = {k}² = {k2}",
  "c.nts":"அளவுப்படி இல்லை","c.area":"பரப்பு × {k2}",
  "ex.roof":"🏠 கூரை உத்தரம்: அடிப்படை விகிதசமத் தேற்றம்",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"உத்தரம் DE, BC க்கு இணை, எனவே இரண்டு கைமரங்களையும் ஒரே விகிதத்தில் பிரிக்கும்: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (அடிப்படை விகிதசமத் தேற்றம், தேல்ஸ் தேற்றம்).",
  "t2.bpt":"மறுதலை: ஒரு கோடு முக்கோணத்தின் இரண்டு பக்கங்களை ஒரே விகிதத்தில் பிரித்தால் அது மூன்றாம் பக்கத்துக்கு இணை.",
  "t5":"வடிவொப்புச் சோதனைகள்: கோ.கோ (இரண்டு சம கோணங்கள்), ப.ப.ப (மூன்று பக்கங்களும் ஒரே விகிதத்தில்), ப.கோ.ப (இரண்டு பக்கங்கள் ஒரே விகிதத்தில், இடைக்கோணம் சமம்).",
  "t6":"வடிவொப்பால் பித்தாகரஸ்: கர்ணத்தின் மேல் வரையும் குத்துயரம் செங்கோண முக்கோணத்தை அதற்கு வடிவொத்த இரண்டு முக்கோணங்களாகப் பிரிக்கும், எனவே AC² = AD × AB, BC² = BD × AB; கூட்டினால் AC² + BC² = AB².",
  "q1.roof":"பலகையில்: DE ∥ BC, AD = {a} m, DB = {b} m, AE = {A} m. EC காண்க.",
  "s.bpt":"அடிப்படை விகிதசமத் தேற்றம்: AD ÷ DB = AE ÷ EC",
  "q5":"முக்கோணம் 1 இன் பக்கங்கள் {s} cm; முக்கோணம் 2 இன் பக்கங்கள் {t} cm. அவை வடிவொத்தவையா?",
  "s5":"ப.ப.ப வடிவொப்பு: மூன்று விகிதங்களை ஒப்பிடுக",
  "a5y":"ஆம்: மூன்று விகிதங்களும் சமம்",
  "a5n":"இல்லை: எல்லா விகிதங்களும் சமமில்லை",
  "q6":"△A⁠B⁠C இல் DE ∥ BC, AD = {a} cm, DB = {b} cm, AE = {c} cm. EC காண்க.",
  "q7":"ஒரு செங்கோண முக்கோணத்தின் பக்கங்கள் {a} cm, {b} cm. வடிவொத்த முக்கோணங்களால் (அல்லது பித்தாகரஸால்) கர்ணத்தைக் காண்க.",
  "s7":"கர்ணத்தின் மேல் குத்துயரம் வடிவொத்த முக்கோணங்களைத் தரும், அதிலிருந்து a² + b² = c²"
 },
 kn:{
   "sw.roof":"ಒಂದು ಛಾವಣಿ ತ್ರಿಭುಜ ABC; ಅದರ ಅಡ್ಡಲಾಗಿ ತೊಲೆ DE ಜೋಡಿಸಲಾಗಿದೆ, ಅದು ಕೆಳಗಿನ ಬಾಹು BC ಗೆ ಸಮಾಂತರ (ಯಾವಾಗಲೂ ಅದೇ ಅಂತರದಲ್ಲಿ). ಒಂದು ಬದಿಯಲ್ಲಿ AD = {a} m, DB = {b} m; ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ AE = {A} m. EC ಎಷ್ಟು ಉದ್ದ?","sw.bpt":"ತ್ರಿಭುಜದ ಒಂದು ಬಾಹುವಿಗೆ ಸಮಾಂತರವಾದ ರೇಖೆ ಉಳಿದ ಎರಡು ಬಾಹುಗಳನ್ನು <b>ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ</b> ವಿಭಾಗಿಸುತ್ತದೆ (ಅಷ್ಟೇ \"ಪಟ್ಟು ದೊಡ್ಡದು\").","sw.roofRatio":"ಆದ್ದರಿಂದ AE ÷ AD = {A} ÷ {a} {e} {per}: ಬಾಹು AC, AB ಗೆ ಹೋಲಿಸಿದರೆ {per} ಪಟ್ಟು ಹಿಗ್ಗಿದೆ.","sw.roofEC":"EC = DB × {per}: {b} × {per} {e} <b>{B} m</b>.","sw.roofTry":"ಪ್ರಯತ್ನಿಸಿ: AE ಬದಲಿಸಿ, ಗುಲಾಬಿ ಬಣ್ಣದ EC ಅದೇ ಅನುಪಾತದಲ್ಲಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.q.shadow":"{b} m ಎತ್ತರದ ಕೋಲಿನ ನೆರಳು {a} m ಉದ್ದ. ಅದೇ ಸಮಯದಲ್ಲಿ ಒಂದು ಗೋಪುರದ ನೆರಳು {A} m. ಗೋಪುರ ಎಷ್ಟು ಎತ್ತರ?","sw.q.map":"ನಕ್ಷೆಯಲ್ಲಿ P ಯಿಂದ Q ಗೆ {a} cm, Q ಯಿಂದ R ಗೆ {b} cm. P ಯಿಂದ Q ಗೆ ನಿಜವಾದ ದೂರ {A} km. Q ಯಿಂದ R ಗೆ ಎಷ್ಟು ದೂರ?","sw.q.photo":"ಒಂದು ಫೋಟೋ {a} cm ಅಗಲ, {b} cm ಎತ್ತರ. ಅದನ್ನು {A} cm ಅಗಲಕ್ಕೆ ದೊಡ್ಡದು ಮಾಡಲಾಗಿದೆ. ದೊಡ್ಡ ಫೋಟೋ ಎಷ್ಟು ಎತ್ತರ?","sw.q.model":"ಒಂದು ಮಾದರಿ ಕಾರು {a} cm ಉದ್ದ, {b} cm ಎತ್ತರ. ನಿಜವಾದ ಕಾರು {A} m ಉದ್ದ. ಅದು ಎಷ್ಟು ಎತ್ತರ?","sw.idea":"<b>ಸಮರೂಪ</b> ಆಕೃತಿಗಳ ಕೋನಗಳು ಒಂದೇ; ಒಂದು ಇನ್ನೊಂದರ ದೊಡ್ಡದು (ಅಥವಾ ಚಿಕ್ಕದು) ಮಾಡಿದ ನಕಲು ಮಾತ್ರ, ಆದ್ದರಿಂದ <b>ಪ್ರತಿ ಉದ್ದವೂ</b> ಒಂದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ.","sw.match.shadow":"ಅನುರೂಪ ಬಾಹುಗಳು: {A} ÷ {a} {e} {per}, ಆದ್ದರಿಂದ ಕೋಲಿನ ನೆರಳಿನ ಪ್ರತಿ 1 {us} ಗೋಪುರದ ನೆರಳಿನ {per} {ul} ಗೆ ಸಮ.","sw.match.map":"ಅನುರೂಪ ಬಾಹುಗಳು: {A} ÷ {a} {e} {per}, ಆದ್ದರಿಂದ ನಕ್ಷೆಯ ಪ್ರತಿ 1 {us} ನೆಲದ ಮೇಲೆ {per} {ul} ಗೆ ಸಮ.","sw.match.photo":"ಅನುರೂಪ ಬಾಹುಗಳು: {A} ÷ {a} {e} {per}, ಆದ್ದರಿಂದ ಫೋಟೋದ ಪ್ರತಿ 1 {us} ದೊಡ್ಡ ಫೋಟೋದ {per} {ul} ಗೆ ಸಮ.","sw.match.model":"ಅನುರೂಪ ಬಾಹುಗಳು: {A} ÷ {a} {e} {per}, ಆದ್ದರಿಂದ ಮಾದರಿಯ ಪ್ರತಿ 1 {us} ನಿಜವಾದ ಕಾರಿನ {per} {ul} ಗೆ ಸಮ.","sw.then":"ನಂತರ {b} × {per} {e} <b>{B} {ul}</b>.","sw.sameTime":"ಎರಡೂ ನೆರಳುಗಳನ್ನು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಅಳೆಯಬೇಕು, ಆಗ ಸೂರ್ಯನ ಕೋನ ಒಂದೇ ಇರುತ್ತದೆ.","sw.scaleMap":"ಒಂದೇ ಏಕಮಾನಗಳಲ್ಲಿ ಪ್ರಮಾಣ 1 : {k}: ನಿಜವಾದ ನೆಲ ನಕ್ಷೆಗಿಂತ {k} ಪಟ್ಟು ದೊಡ್ಡದು.","sw.scaleMapSmall":"ಒಂದೇ ಏಕಮಾನಗಳಲ್ಲಿ ಪ್ರಮಾಣ 1 : {k}: ನಿಜವಾದ ನೆಲ ನಕ್ಷೆಗಿಂತ ಚಿಕ್ಕದು (ನಿಜವಾದ ನಕ್ಷೆ ಅಥವಾ ಮಾದರಿಗೆ ಇದು ಅಸಾಧ್ಯ: ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ).","sw.scaleModel":"ಒಂದೇ ಏಕಮಾನಗಳಲ್ಲಿ ಪ್ರಮಾಣ 1 : {k}: ನಿಜವಾದ ಕಾರು ಮಾದರಿಗಿಂತ {k} ಪಟ್ಟು ದೊಡ್ಡದು.","sw.scaleModelSmall":"ಒಂದೇ ಏಕಮಾನಗಳಲ್ಲಿ ಪ್ರಮಾಣ 1 : {k}: ನಿಜವಾದ ಕಾರು ಮಾದರಿಗಿಂತ ಚಿಕ್ಕದು (ನಿಜವಾದ ನಕ್ಷೆ ಅಥವಾ ಮಾದರಿಗೆ ಇದು ಅಸಾಧ್ಯ: ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ).","sw.area":"ಉದ್ದಗಳು {k} ಪಟ್ಟು ಬೆಳೆದವು, ಆದರೆ ಕಾಗದದ ವಿಸ್ತೀರ್ಣ {k} × {k} {e} {k2} ಪಟ್ಟು ಬೆಳೆಯುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: A (ದೊಡ್ಡ ಬಾಹು) ಬದಲಿಸಿ, ಗುಲಾಬಿ ಬಣ್ಣದ ಬಾಹು B ಅದೇ ಅನುಪಾತದಲ್ಲಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಮರೂಪ ತ್ರಿಭುಜಗಳು ಮತ್ತು ಪ್ರಮಾಣ",
  "fsub":"ಸಮರೂಪ ಆಕೃತಿಗಳು: ಕೋನಗಳು ಸಮ, ಆದ್ದರಿಂದ ಅನುರೂಪ ಬಾಹುಗಳು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ: a ÷ A = b ÷ B = 1 ÷ k;  ವಿಸ್ತೀರ್ಣ k² ಪಟ್ಟು",
  "idea":"ಆಕೃತಿಯ ಕೋನಗಳನ್ನು ಬದಲಿಸದೆ ದೊಡ್ಡದು ಅಥವಾ ಚಿಕ್ಕದು ಮಾಡಿದರೆ, ಪ್ರತಿ ಉದ್ದವೂ ಅದೇ ಪ್ರಮಾಣ ಅಂಶ k ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ.",
  "p.a":"a: ಚಿಕ್ಕ ಆಕೃತಿಯ ಬಾಹು","p.b":"b: ಚಿಕ್ಕ ಆಕೃತಿಯ ಇನ್ನೊಂದು ಬಾಹು","p.A":"A: ದೊಡ್ಡ ಆಕೃತಿಯ ಅನುರೂಪ ಬಾಹು",
  "ex.shadow":"🗼 ನೆರಳಿನ ವಿಧಾನದಿಂದ ಗೋಪುರದ ಎತ್ತರ","ex.map":"🗺️ ನಕ್ಷೆಯ ಪ್ರಮಾಣ","ex.photo":"🖼️ ಫೋಟೋ ದೊಡ್ಡದು ಮಾಡುವುದು","ex.model":"🚗 ಮಾದರಿ ಕಾರು",
  "shadow.la":"ಕೋಲಿನ ನೆರಳು","shadow.lb":"ಕೋಲಿನ ಎತ್ತರ","shadow.lA":"ಗೋಪುರದ ನೆರಳು","shadow.lB":"ಗೋಪುರದ ಎತ್ತರ","shadow.ns":"ಕೋಲು","shadow.nl":"ಗೋಪುರ",
  "map.la":"ನಕ್ಷೆಯಲ್ಲಿ ದೂರ PQ","map.lb":"ನಕ್ಷೆಯಲ್ಲಿ ದೂರ QR","map.lA":"ನಿಜವಾದ ದೂರ PQ","map.lB":"ನಿಜವಾದ ದೂರ QR","map.ns":"ನಕ್ಷೆಯಲ್ಲಿ","map.nl":"ನೆಲದ ಮೇಲೆ",
  "photo.la":"ಫೋಟೋ ಅಗಲ","photo.lb":"ಫೋಟೋ ಎತ್ತರ","photo.lA":"ಮುದ್ರಣದ ಅಗಲ","photo.lB":"ಮುದ್ರಣದ ಎತ್ತರ","photo.ns":"ಫೋಟೋ","photo.nl":"ದೊಡ್ಡ ಮುದ್ರಣ",
  "model.la":"ಮಾದರಿಯ ಉದ್ದ","model.lb":"ಮಾದರಿಯ ಎತ್ತರ","model.lA":"ನಿಜವಾದ ಉದ್ದ","model.lB":"ನಿಜವಾದ ಎತ್ತರ","model.ns":"ಮಾದರಿ","model.nl":"ನಿಜವಾದ ಕಾರು",
  "v.k":"ಪ್ರಮಾಣ ಅಂಶ","v.scale":"ಪ್ರಮಾಣ","v.area":"ವಿಸ್ತೀರ್ಣದ ಹೆಚ್ಚಳ",
  "t1":"ಪ್ರಮಾಣ ಅಂಶ k = {A} {ul} ÷ {a} {us} = {k} (ಒಂದೇ ಏಕಮಾನದಲ್ಲಿ). ದೊಡ್ಡ ಆಕೃತಿಯ ಪ್ರತಿ ಉದ್ದವೂ ಚಿಕ್ಕದರ ಅನುರೂಪ ಉದ್ದದ k ಪಟ್ಟು.",
  "t2":"ಆದ್ದರಿಂದ {lB}: B = b × A ÷ a = {b} × {A} ÷ {a} = {B} {u}.",
  "t3.shadow":"ಕೇಳಿ: ಎರಡೂ ನೆರಳುಗಳನ್ನು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಏಕೆ ಅಳೆಯಬೇಕು? (ಸೂರ್ಯನ ಕೋನ ಒಂದೇ, ಆದ್ದರಿಂದ ತ್ರಿಭುಜಗಳು ಸಮರೂಪ.)",
  "t3.map":"ಕೇಳಿ: ಈ ನಕ್ಷೆಯಲ್ಲಿ 1 cm ಎಷ್ಟು km ತೋರಿಸುತ್ತದೆ? ({per} km)",
  "t3.photo":"ಕೇಳಿ: ಬಾಹುಗಳು {k} ಪಟ್ಟು ಆದವು. ಮುದ್ರಣಕ್ಕೆ ಎಷ್ಟು ಪಟ್ಟು ಕಾಗದ ಬೇಕು? (k² = {k2})",
  "t3.model":"ಕೇಳಿ: ಮಾದರಿ 1 : {k}. ಮಾದರಿಯ ಚಕ್ರ 3.5 cm ಆದರೆ ನಿಜವಾದ ಚಕ್ರ ಎಷ್ಟು? ({w} cm)",
  "t4":"ಕೋನಗಳು ಸಮವಾದರೆ (AA) ಎರಡು ತ್ರಿಭುಜಗಳು ಸಮರೂಪ. ಆಗ a ÷ A = b ÷ B: ಉದ್ದಗಳು k ಪಟ್ಟು, ವಿಸ್ತೀರ್ಣಗಳು k² ಪಟ್ಟು, ಘನಫಲಗಳು k³ ಪಟ್ಟು.",
  "q1.shadow":"ಫಲಕದಲ್ಲಿ: {b} m ಎತ್ತರದ ಕೋಲಿನ ನೆರಳು {a} m. ಅದೇ ಸಮಯದಲ್ಲಿ ಒಂದು ಗೋಪುರದ ನೆರಳು {A} m. ಗೋಪುರದ ಎತ್ತರ ಎಷ್ಟು?",
  "q1.map":"ಫಲಕದಲ್ಲಿ: ನಕ್ಷೆಯಲ್ಲಿ P ಯಿಂದ Q ಗೆ {a} cm, Q ಯಿಂದ R ಗೆ {b} cm. ನಿಜವಾದ ದೂರ PQ = {A} km. ನಿಜವಾದ ದೂರ QR ಮತ್ತು ಪ್ರಮಾಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.photo":"ಫಲಕದಲ್ಲಿ: {a} cm ಅಗಲ, {b} cm ಎತ್ತರದ ಫೋಟೋವನ್ನು {A} cm ಅಗಲಕ್ಕೆ ದೊಡ್ಡದು ಮಾಡಲಾಗಿದೆ. ಮುದ್ರಣದ ಎತ್ತರ ಎಷ್ಟು, ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು ಪಟ್ಟು?",
  "q1.model":"ಫಲಕದಲ್ಲಿ: ಮಾದರಿ ಕಾರು {a} cm ಉದ್ದ, {b} cm ಎತ್ತರ. ನಿಜವಾದ ಕಾರು {A} m ಉದ್ದ. ನಿಜವಾದ ಕಾರಿನ ಎತ್ತರ ಎಷ್ಟು, ಪ್ರಮಾಣ ಏನು?",
  "s.area":"ವಿಸ್ತೀರ್ಣ k² = {k}² = {k2} ಪಟ್ಟು","s.scale":"ಪ್ರಮಾಣ = 1 : {k}",
  "q2":"{h} m ಎತ್ತರದ ಕಂಬದ ನೆರಳು {s} m. ಅದೇ ಸಮಯದಲ್ಲಿ ಒಂದು ಕಟ್ಟಡದ ನೆರಳು {S} m. ಕಟ್ಟಡದ ಎತ್ತರ H ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2":"ಸೂರ್ಯನ ಕಿರಣಗಳು ಒಂದೇ ಕೋನ ಮಾಡುತ್ತವೆ, ಆದ್ದರಿಂದ ತ್ರಿಭುಜಗಳು ಸಮರೂಪ: H ÷ h = ನೆರಳು ÷ ನೆರಳು.",
  "q3":"ಒಂದು ನಕ್ಷೆಯ ಪ್ರಮಾಣ 1 : {s}. ನಕ್ಷೆಯಲ್ಲಿ ಎರಡು ಹಳ್ಳಿಗಳ ನಡುವೆ {d} cm. ನಿಜವಾಗಿ ಎಷ್ಟು km ದೂರ?",
  "s3":"ನಕ್ಷೆಯಲ್ಲಿ 1 cm = ನೆಲದ ಮೇಲೆ {s} cm",
  "q4":"ಎರಡು ತ್ರಿಭುಜಗಳು ಸಮರೂಪ. ಮೊದಲನೆಯದರಲ್ಲಿ AB = {ab} cm, BC = {bc} cm; ಎರಡನೆಯದರಲ್ಲಿ ಅನುರೂಪ ಬಾಹು PQ = {pq} cm. QR ಕಂಡುಹಿಡಿಯಿರಿ; ಎರಡನೆಯ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು ಪಟ್ಟು?",
  "s4":"ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತ = k² = {k}² = {k2}",
  "c.nts":"ಅಳತೆ ಪ್ರಮಾಣದಲ್ಲಿಲ್ಲ","c.area":"ವಿಸ್ತೀರ್ಣ × {k2}",
  "ex.roof":"🏠 ಛಾವಣಿಯ ತೊಲೆ: ಮೂಲ ಸಮಾನುಪಾತ ಪ್ರಮೇಯ",
  "roof.la":"AD",
  "roof.lb":"DB",
  "roof.lA":"AE",
  "roof.lB":"EC",
  "t1.bpt":"ತೊಲೆ DE, BC ಗೆ ಸಮಾಂತರ, ಆದ್ದರಿಂದ ಎರಡು ಜಂತಿಗಳನ್ನು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುತ್ತದೆ: AD ÷ DB = {a} ÷ {b} = AE ÷ EC = {A} ÷ {B} (ಮೂಲ ಸಮಾನುಪಾತ ಪ್ರಮೇಯ, ಥೇಲ್ಸ್ ಪ್ರಮೇಯ).",
  "t2.bpt":"ವಿಲೋಮ: ಒಂದು ರೇಖೆ ತ್ರಿಭುಜದ ಎರಡು ಬಾಹುಗಳನ್ನು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸಿದರೆ ಅದು ಮೂರನೇ ಬಾಹುವಿಗೆ ಸಮಾಂತರ.",
  "t5":"ಸಮರೂಪತೆಯ ನಿಯಮಗಳು: ಕೋ.ಕೋ (ಎರಡು ಸಮ ಕೋನಗಳು), ಬಾ.ಬಾ.ಬಾ (ಮೂರು ಬಾಹುಗಳು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ), ಬಾ.ಕೋ.ಬಾ (ಎರಡು ಬಾಹುಗಳು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ, ನಡುವಿನ ಕೋನ ಸಮ).",
  "t6":"ಸಮರೂಪತೆಯಿಂದ ಪೈಥಾಗೊರಸ್: ವಿಕರ್ಣಕ್ಕೆ ಎಳೆದ ಲಂಬವು ಲಂಬಕೋನ ತ್ರಿಭುಜವನ್ನು ಅದಕ್ಕೆ ಸಮರೂಪವಾದ ಎರಡು ತ್ರಿಭುಜಗಳಾಗಿ ವಿಭಾಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ AC² = AD × AB, BC² = BD × AB; ಕೂಡಿಸಿದರೆ AC² + BC² = AB².",
  "q1.roof":"ಫಲಕದಲ್ಲಿ: DE ∥ BC, AD = {a} m, DB = {b} m, AE = {A} m. EC ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.bpt":"ಮೂಲ ಸಮಾನುಪಾತ ಪ್ರಮೇಯ: AD ÷ DB = AE ÷ EC",
  "q5":"ತ್ರಿಭುಜ 1 ರ ಬಾಹುಗಳು {s} cm; ತ್ರಿಭುಜ 2 ರ ಬಾಹುಗಳು {t} cm. ಅವು ಸಮರೂಪವೇ?",
  "s5":"ಬಾ.ಬಾ.ಬಾ ಸಮರೂಪತೆ: ಮೂರು ಅನುಪಾತಗಳನ್ನು ಹೋಲಿಸಿ",
  "a5y":"ಹೌದು: ಮೂರೂ ಅನುಪಾತಗಳು ಸಮ",
  "a5n":"ಇಲ್ಲ: ಎಲ್ಲಾ ಅನುಪಾತಗಳು ಸಮವಲ್ಲ",
  "q6":"△A⁠B⁠C ಯಲ್ಲಿ DE ∥ BC, AD = {a} cm, DB = {b} cm, AE = {c} cm. EC ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಬಾಹುಗಳು {a} cm ಮತ್ತು {b} cm. ಸಮರೂಪ ತ್ರಿಭುಜಗಳಿಂದ (ಅಥವಾ ಪೈಥಾಗೊರಸ್‌ನಿಂದ) ವಿಕರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7":"ವಿಕರ್ಣಕ್ಕೆ ಲಂಬವು ಸಮರೂಪ ತ್ರಿಭುಜಗಳನ್ನು ಕೊಡುತ್ತದೆ, ಅದರಿಂದ a² + b² = c²"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["similar triangle","similar figure","similar shape","similarity","scale factor","scale drawing","to scale","scale of 1","enlargement","map scale","scale model"],
    ex:{roof:["basic proportionality","thales","parallel to the base","roof beam","bpt"],shadow:["stick","shadow method","metre stick","meter stick","tower's shadow","building's shadow"],map:["map","on the map","atlas","km apart","real distance"],photo:["photo","photograph","enlarged","print","poster"],model:["model car","scale model","toy car","miniature","model"]},
    param:{a:["side"]},
    cm:["cm","centimet"],km:["km","kilomet"],big:["enlarged","print","new ","to "],tall:["tower","building"],stk:["stick"],shadoww:["shadow"],split:["and","with"]},
  es:{law:["triángulos semejantes","figuras semejantes","semejante","semejanza","factor de escala","a escala","escala 1","ampliación"],
    ex:{roof:["proporcionalidad","tales","paralela a la base","viga"],shadow:["palo","vara","estaca","sombra de la torre","sombra del edificio"],map:["mapa","plano de la ciudad"],photo:["foto","fotografía","ampliada","póster"],model:["maqueta","modelo a escala","carro de juguete","coche de juguete","modelo"]},
    param:{a:["lado"]},
    cm:["centímetro"],km:["kilómetro"],big:["ampliada","copia"," a "],tall:["torre","edificio"],stk:["palo","vara","estaca"],shadoww:["sombra"],split:["y","con"]},
  hi:{law:["समरूप","समरूप त्रिभुज","स्केल गुणक","पैमाना","पैमाने"],
    ex:{roof:["आधारभूत समानुपातिकता","समानुपातिकता प्रमेय","आधार के समांतर","कड़ी"],shadow:["छड़ी","डंडा","डंडे","मीनार की छाया","इमारत की छाया"],map:["मानचित्र","नक्शा","नक्शे"],photo:["फ़ोटो","फोटो","तस्वीर","बड़ा कर"],model:["मॉडल","खिलौना कार","खिलौने"]},
    param:{a:["भुजा"]},
    cm:["सेमी","से.मी","सेंटीमीटर"],km:["किमी","किलोमीटर"],big:["बड़ा"],tall:["मीनार","इमारत","भवन"],stk:["छड़ी","डंडा","डंडे"],shadoww:["छाया","परछाई"],split:["और"]},
  te:{law:["సరూప","సరూప త్రిభుజ","స్కేలు కారకం","స్కేలు"],
    ex:{roof:["ప్రాథమిక అనుపాత","అనుపాత సిద్ధాంత","భూమికి సమాంతర","దూలం"],shadow:["కర్ర","గోపురం నీడ","భవనం నీడ"],map:["పటంలో","పటంపై","మ్యాప్","అసలు దూరం"],photo:["ఫోటో","ఛాయాచిత్ర","పెద్దది చేసి"],model:["నమూనా","మోడల్","బొమ్మ కారు"]},
    param:{a:["భుజం"]},
    cm:["సెం.మీ","సెంమీ","సెంటీమీటర్"],km:["కి.మీ","కిలోమీటర్"],big:["పెద్ద"],tall:["గోపురం","భవనం"],stk:["కర్ర"],shadoww:["నీడ"],split:["మరియు"]},
  ta:{law:["வடிவொத்த","வடிவொத்த முக்கோண","அளவுக் காரணி","அளவுகோல்"],
    ex:{roof:["அடிப்படை விகிதசம","விகிதசமத் தேற்ற","அடிப்பக்கத்துக்கு இணை","உத்தரம்"],shadow:["குச்சி","கோபுரத்தின் நிழல்","கட்டடத்தின் நிழல்"],map:["வரைபடத்தில்","நிலவரைபட","வரைபடம்","உண்மையான தூரம்"],photo:["புகைப்பட","பெரிதாக்க"],model:["மாதிரிக் கார்","மாதிரி கார்","பொம்மைக் கார்","பொம்மை கார்"]},
    param:{a:["பக்கம்"]},
    cm:["செ.மீ","சென்டிமீட்டர்"],km:["கி.மீ","கிலோமீட்டர்"],big:["பெரிதாக்க"],tall:["கோபுர","கட்டட"],stk:["குச்சி"],shadoww:["நிழல்"],split:["மற்றும்"]},
  kn:{law:["ಸಮರೂಪ","ಸಮರೂಪ ತ್ರಿಭುಜ","ಪ್ರಮಾಣ ಅಂಶ"],
    ex:{roof:["ಮೂಲ ಸಮಾನುಪಾತ","ಸಮಾನುಪಾತ ಪ್ರಮೇಯ","ಪಾದಕ್ಕೆ ಸಮಾಂತರ","ತೊಲೆ"],shadow:["ಕೋಲು","ಕೋಲಿನ","ಗೋಪುರದ ನೆರಳು","ಕಟ್ಟಡದ ನೆರಳು"],map:["ನಕ್ಷೆಯಲ್ಲಿ","ಭೂಪಟ"],photo:["ಫೋಟೋ","ಛಾಯಾಚಿತ್ರ","ದೊಡ್ಡದು ಮಾಡ"],model:["ಮಾದರಿ","ಆಟಿಕೆ ಕಾರು","ನಿಜವಾದ ಕಾರು"]},
    param:{a:["ಬಾಹು"]},
    cm:["ಸೆಂ.ಮೀ","ಸೆಂಮೀ","ಸೆಂಟಿಮೀಟರ್"],km:["ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್"],big:["ದೊಡ್ಡ"],tall:["ಗೋಪುರ","ಕಟ್ಟಡ"],stk:["ಕೋಲು","ಕೋಲಿನ"],shadoww:["ನೆರಳು"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
