// Significance Tests (hypotheses, p-values, Type I/II errors, power, z and t tests) — STEM Arcade Teacher Board topic. One file = one
// topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='hyptest', tx=TB.tr(ID);
const AL=['0.01','0.05','0.10'], HA=['≠','>','<'];
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
// normal and t distributions
const erf=x=>{ const s=x<0?-1:1; x=Math.abs(x); const t=1/(1+0.3275911*x); return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x)); };
const Phi=z=>0.5*(1+erf(z/Math.SQRT2));
const lgam=x=>{ const g=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5]; let y=x, t=x+5.5; t-=(x+0.5)*Math.log(t); let s=1.000000000190015; for(const c of g) s+=c/++y; return -t+Math.log(2.5066282746310005*s/x); };
const bcf=(a,b,x)=>{ let c=1, d=1-(a+b)*x/(a+1); if(Math.abs(d)<1e-30) d=1e-30; d=1/d; let h=d;
  for(let m=1;m<=200;m++){ const m2=2*m; let aa=m*(b-m)*x/((a+m2-1)*(a+m2)); d=1+aa*d; if(Math.abs(d)<1e-30) d=1e-30; c=1+aa/c; if(Math.abs(c)<1e-30) c=1e-30; d=1/d; h*=d*c;
    aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+m2+1)); d=1+aa*d; if(Math.abs(d)<1e-30) d=1e-30; c=1+aa/c; if(Math.abs(c)<1e-30) c=1e-30; d=1/d; const de=d*c; h*=de; if(Math.abs(de-1)<3e-12) break; } return h; };
const ibeta=(a,b,x)=>{ if(x<=0) return 0; if(x>=1) return 1; const bt=Math.exp(lgam(a+b)-lgam(a)-lgam(b)+a*Math.log(x)+b*Math.log(1-x));
  return x<(a+1)/(a+b+2)?bt*bcf(a,b,x)/a:1-bt*bcf(b,a,1-x)/b; };
const tcdf=(t,df)=>{ const ib=ibeta(df/2,0.5,df/(df+t*t)); return t>0?1-0.5*ib:0.5*ib; };
const tpdf=(t,df)=>Math.exp(lgam((df+1)/2)-lgam(df/2)-0.5*Math.log(df*Math.PI)-(df+1)/2*Math.log(1+t*t/df));
const npdf=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const inv=(F,p)=>{ let lo=-50, hi=50; for(let i=0;i<70;i++){ const m=(lo+hi)/2; if(F(m)<p) lo=m; else hi=m; } return (lo+hi)/2; };
const pv=p=>p<0.0001?'< 0.0001':fmt(p,4);
const PROP={freethrow:1}, UNIT={freethrow:'%',juice:'mL',tutor:'',seeds:'cm'};
let memo={k:'',v:null};
TB.topic({
id:ID, subj:'math', ord:10.87, short:"z = (p̂ − p₀) ÷ √(p₀(1 − p₀) ÷ n)",
hint:[],
route:[{re:'significance test|hypothesis test|test of significance|null hypothesis|alternative hypothesis|p-value|p value|type (i|ii|1|2) error|power of (a|the) test|t-test|t test|z-test|z test|reject h|fail to reject|prueba de hip[oó]tesis|prueba de significaci[oó]n|hip[oó]tesis nula|valor p|error de tipo|परिकल्पना परीक्षण|शून्य परिकल्पना|सार्थकता परीक्षण|p-मान|పరికల్పన పరీక్ష|శూన్య పరికల్పన|సార్థకత పరీక్ష|கருதுகோள் சோதனை|இன்மைக் கருதுகோள்|ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ|ಶೂನ್ಯ ಪರಿಕಲ್ಪನೆ|ಮಹತ್ವ ಪರೀಕ್ಷೆ|paired t-test|युग्मित t परीक्षण|జత t పరీక్ష|இணை t சோதனை|ಜೋಡಿ t ಪರೀಕ್ಷೆ|வகைப் பிழை|சோதனையின் திறன்|परीक्षण की शक्ति|ಪರೀಕ್ಷೆಯ ಶಕ್ತಿ|పరీక్ష సామర్థ్యం',s:16}],
formula:'statistic = (estimate − H₀ value) ÷ SE → p-value → compare with α',
params:{ A:{l:'p.A',choice:AL}, T:{l:'p.T',choice:HA}, n:{l:'p.n',u:'',min:2,max:2000,step:1}, h:{l:'p.h',u:'',min:0,max:500,step:0.1}, o:{l:'p.o',u:'',min:0,max:500,step:0.1}, s:{l:'p.s',u:'',min:0.1,max:100,step:0.1} },
examples:[
  {id:'freethrow',set:{A:AL[1],T:HA[2],n:50,h:70,o:60,s:1}},
  {id:'juice',set:{A:AL[1],T:HA[0],n:16,h:500,o:497.2,s:4}},
  {id:'tutor',set:{A:AL[1],T:HA[1],n:20,h:0,o:4.5,s:8}},
  {id:'seeds',set:{A:AL[1],T:HA[1],n:16,h:20,o:23,s:6}}
],
calc(p){ const al=[0.01,0.05,0.1][Math.max(0,AL.indexOf(p.A))], tail=Math.max(0,HA.indexOf(p.T)), n=clamp(Math.round(+p.n||2),2,2000), h=clamp(+p.h||0,0,500), o=clamp(+p.o||0,0,500), s=clamp(+p.s||1,0.1,100);
  const key=[al,tail,n,h,o,s].join('|'); if(memo.k===key) return memo.v;
  const p0=clamp(h,0.5,99.5)/100, ph=clamp(o,0,100)/100, df=n-1;
  const seP=Math.sqrt(p0*(1-p0)/n), z=(ph-p0)/seP, seM=s/Math.sqrt(n), t=(o-h)/seM;
  const F=x=>tcdf(x,df), pz=tail===0?2*(1-Phi(Math.abs(z))):tail===1?1-Phi(z):Phi(z), pt=tail===0?2*(1-F(Math.abs(t))):tail===1?1-F(t):F(t);
  const zc=tail===0?inv(Phi,1-al/2):inv(Phi,1-al), tc=tail===0?inv(F,1-al/2):inv(F,1-al);
  // power (z approximation on the x̄ scale): reject when x̄ beyond the cut under H₀
  const cutHi=h+zc*seM, cutLo=h-zc*seM; let pw;
  if(tail===1) pw=1-Phi((cutHi-o)/seM); else if(tail===2) pw=Phi((cutLo-o)/seM); else pw=1-Phi((cutHi-o)/seM)+Phi((cutLo-o)/seM);
  memo={k:key,v:{al,tail,n,h,o,s,p0,ph,df,seP,z,seM,t,pz,pt,zc,tc,cutHi,cutLo,pw}}; return memo.v; },
vals(p,r,ex){ const id=ex.id, u=UNIT[id];
  if(id==='freethrow') return [['H₀ · Hₐ','p = '+fmt(r.p0*100,1)+' % · p '+HA[r.tail]+' '+fmt(r.p0*100,1)+' %'],['z',fmt(r.z,3)],[tx('v.p'),pv(r.pz)],[tx('v.dec'),tx(r.pz<r.al?'c.rej':'c.keep')]];
  if(id==='seeds') return [['H₀ · μ',fmt(r.h,1)+' · '+fmt(r.o,1)+' '+u],['α',fmt(r.al,2)],[tx('v.pw'),fmt(r.pw*100,1)+' %'],['β',fmt((1-r.pw)*100,1)+' %']];
  return [['H₀ · Hₐ','μ'+(id==='tutor'?'_d':'')+' = '+fmt(r.h,1)+' · μ '+HA[r.tail]+' '+fmt(r.h,1)],['t (df = '+fmt(r.df)+')',fmt(r.t,3)],[tx('v.p'),pv(r.pt)],[tx('v.dec'),tx(r.pt<r.al?'c.rej':'c.keep')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, out=[], S=(k,v)=>tx('sw.'+k,v), PV=v=>v<0.0001?S('pvSmall'):fmt(v,4), f=v=>fmt(v,2).replace(/^-/,'−'), n=fmt(r.n), a=fmt(r.al,2);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='seeds'){ const pw=fmt(r.pw*100,1), b=fmt((1-r.pw)*100,1);
    out.push(S('seeds',{h:fmt(r.h,1),o:fmt(r.o,1),n}));
    out.push(S('errs',{al:fmt(r.al*100)}));
    out.push(S('power',{pw,b}));
    out.push(S(r.pw>=0.8?'good':'low'));
    out.push(S('trySeeds')); return out; }
  const pp=id==='freethrow'?r.pz:r.pt, st=id==='freethrow'?r.z:r.t, rej=pp<r.al, h=id==='freethrow'?fmt(r.p0*100,1)+' %':fmt(r.h,1)+(id==='juice'?' mL':''), o=id==='freethrow'?fmt(r.ph*100,1)+' %':fmt(r.o,1)+(id==='juice'?' mL':'');
  const claim=id==='tutor'?(r.h===0?S('cl.tut0'):S('cl.tutGain',{h})):h;
  out.push(({freethrow:S('ex.freethrow',{h,n,o}),juice:S('ex.juice',{h,n,o}),tutor:S('ex.tutor',{n,o})}[id])+' '+S('q'+r.tail,{claim}));
  out.push(S('pretend'));
  out.push(S(Math.abs(st)<0.005?'resFrom':st>0?'resAbove':'resBelow',{se:fmt(Math.abs(st),2),pv:PV(pp)}));
  out.push(S(rej?'rej':'keep',{pv:PV(pp),a}));
  out.push(S('try',{m:id==='freethrow'?'z':'t'}));
  return out; },
talk(p,r,ex){ const id=ex.id, u=UNIT[id];
  if(id==='seeds'){ const v={a:fmt(r.al*100),pw:fmt(r.pw*100,1),b:fmt((1-r.pw)*100,1),n:fmt(r.n),h:fmt(r.h,1),o:fmt(r.o,1)};
    return [tx('t1.seeds',v),tx('t2.seeds'),tx('t3.seeds',v),tx('t4'),tx('t6')]; }
  const pp=id==='freethrow'?r.pz:r.pt, st=id==='freethrow'?r.z:r.t, rej=pp<r.al;
  const v={st:fmt(st,2),p:pv(pp),a:fmt(r.al,2),h:fmt(id==='freethrow'?r.p0*100:r.h,1),o:fmt(r.o,1),n:fmt(r.n),df:fmt(r.df)};
  return [tx('t1.'+id,v),tx(rej?'t2rej.'+id:'t2keep.'+id,v),tx('t3'),tx('t5.'+(id==='freethrow'?'z':'t')),tx('t4'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, u=UNIT[id];
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  const x0=40, w=540, base=430, HH=280;
  const g=done?1:Math.min(1,(t%8)/2.5);
  if(id==='seeds'){
    const se=r.seM, lo=Math.min(r.h,r.o)-4*se, hi=Math.max(r.h,r.o)+4*se, X=v=>x0+(v-lo)/(hi-lo)*w, pk=npdf(0);
    const curve=(m,col,fill,from,to)=>{ c.beginPath(); let first=true;
      for(let i=0;i<=160;i++){ const v=lo+(hi-lo)*i/160; if(v<from||v>to) continue; const y=base-HH*npdf((v-m)/se)/pk; if(first){ c.moveTo(X(v),base); c.lineTo(X(v),y); first=false; } else c.lineTo(X(v),y); }
      if(fill){ c.lineTo(X(Math.min(to,hi)),base); c.closePath(); c.fillStyle=fill; c.fill(); } else { c.strokeStyle=col; c.lineWidth=3; c.stroke(); } };
    const L=r.tail===2?r.cutLo:r.cutHi;
    const rejFrom=r.tail===2?lo:L, rejTo=r.tail===2?L:hi;
    curve(r.h,'',`rgba(255,95,168,${0.55*g})`,rejFrom,rejTo);
    if(r.tail===0) curve(r.h,'',`rgba(255,95,168,${0.55*g})`,lo,r.cutLo);
    const accFrom=r.tail===2?L:(r.tail===0?r.cutLo:lo), accTo=r.tail===2?hi:L;
    curve(r.o,'',`rgba(255,179,71,${0.45*g})`,accFrom,accTo);
    curve(r.h,THEME.muted,null,lo,hi); curve(r.o,THEME.good,null,lo,hi);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([6,5]); [r.tail===2?r.cutLo:r.cutHi].concat(r.tail===0?[r.cutLo]:[]).forEach(v=>{ c.beginPath(); c.moveTo(X(v),base-HH-10); c.lineTo(X(v),base); c.stroke(); }); c.setLineDash([]);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,base); c.lineTo(x0+w,base); c.stroke();
    for(let i=0;i<=4;i++){ const v=lo+(hi-lo)*i/4; txt(c,fmt(v,1),X(v),base+14,THEME.muted,12); }
    label(c,'H₀: μ = '+fmt(r.h,1),X(r.h),base-HH-26,THEME.muted,14,'right');
    label(c,tx('c.truth')+' μ = '+fmt(r.o,1),X(r.o),base-HH-26,THEME.good,14,'left');
    txt(c,'x̄ ('+u+')',x0+w/2,base+34,THEME.muted,13);
    readout(c,['α = '+fmt(r.al,2)+'  ('+tx('c.t1')+')','β = '+fmt((1-r.pw)*100,1)+' %  ('+tx('c.t2')+')',tx('v.pw')+' = 1 − β = '+fmt(r.pw*100,1)+' %','SE = '+fmt(r.s)+' ÷ √'+fmt(r.n)+' = '+fmt(r.seM,3)],600,70);
    c.fillStyle='rgba(255,95,168,0.6)'; c.fillRect(620,250,22,14); txt(c,tx('c.t1'),652,257,ink,14,'left',290);
    c.fillStyle='rgba(255,179,71,0.6)'; c.fillRect(620,280,22,14); txt(c,tx('c.t2'),652,287,ink,14,'left',290);
    label(c,tx('c.more'),770,340,THEME.good,14);
    return;
  }
  const isZ=id==='freethrow', st=isZ?r.z:r.t, df=r.df, pd=x=>isZ?npdf(x):tpdf(x,df), crit=isZ?r.zc:r.tc, pp=isZ?r.pz:r.pt, rej=pp<r.al;
  const lim=Math.max(4,Math.min(8,Math.abs(st)+0.6)), X=v=>x0+(v+lim)/(2*lim)*w, pk=pd(0);
  const area=(from,to,fill)=>{ from=Math.max(from,-lim); to=Math.min(to,lim); if(to<=from) return; c.beginPath(); c.moveTo(X(from),base);
    for(let i=0;i<=80;i++){ const v=from+(to-from)*i/80; c.lineTo(X(v),base-HH*pd(v)/pk); } c.lineTo(X(to),base); c.closePath(); c.fillStyle=fill; c.fill(); };
  const sv=st*g, a2=Math.abs(sv);
  if(r.tail===0){ area(-lim,-a2,'rgba(255,95,168,0.5)'); area(a2,lim,'rgba(255,95,168,0.5)'); }
  else if(r.tail===1) area(sv,lim,'rgba(255,95,168,0.5)'); else area(-lim,sv,'rgba(255,95,168,0.5)');
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=200;i++){ const v=-lim+2*lim*i/200, y=base-HH*pd(v)/pk; if(i) c.lineTo(X(v),y); else c.moveTo(X(v),y); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,base); c.lineTo(x0+w,base); c.stroke();
  for(let v=-Math.floor(lim);v<=Math.floor(lim);v+=2) txt(c,String(v),X(v),base+14,THEME.muted,12);
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([6,5]); (r.tail===0?[-crit,crit]:r.tail===1?[crit]:[-crit]).forEach(v=>{ if(Math.abs(v)<lim){ c.beginPath(); c.moveTo(X(v),base-HH*0.6); c.lineTo(X(v),base); c.stroke(); } }); c.setLineDash([]);
  arrow(c,X(clamp(sv,-lim,lim)),base-HH-20,X(clamp(sv,-lim,lim)),base-6,THEME.force,'',4);
  label(c,(isZ?'z':'t')+' = '+fmt(sv,2),X(clamp(sv,-lim,lim)),base-HH-34,THEME.force,16);
  label(c,tx('c.crit')+' '+fmt(r.tail===2?-crit:crit,3),X(r.tail===2?-crit:crit),base-HH*0.6-16,THEME.gold,13);
  txt(c,isZ?tx('c.zcurve'):tx('c.tcurve',{df:fmt(df)}),x0+w/2,base+36,THEME.muted,13,'center',w);
  const hv=isZ?fmt(r.p0*100,1)+' %':fmt(r.h,1)+(u?' '+u:''), sym=isZ?'p':id==='tutor'?'μ_d':'μ';
  const L=['H₀: '+sym+' = '+hv,'Hₐ: '+sym+' '+HA[r.tail]+' '+hv,
    isZ?'z = ('+fmt(r.ph,3)+' − '+fmt(r.p0,3)+') ÷ '+fmt(r.seP,4)+' = '+fmt(r.z,3):'t = ('+fmt(r.o,2)+' − '+fmt(r.h,1)+') ÷ ('+fmt(r.s)+' ÷ √'+fmt(r.n)+') = '+fmt(r.t,3),
    tx('v.p')+' = '+pv(pp)+'   α = '+fmt(r.al,2)];
  readout(c,L,600,70);
  if(g>=1) label(c,rej?tx('c.rej'):tx('c.keep'),770,240,rej?THEME.good:THEME.fric,17);
  label(c,tx('c.area'),770,285,THEME.force,14);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='freethrow') cur={from:true,q:tx('q1.ft',{h:fmt(r.p0*100,1),n:fmt(r.n),o:fmt(r.ph*100,1),T:HA[r.tail],a:fmt(r.al,2)}),
    steps:['H₀: p = '+fmt(r.p0,3)+',  Hₐ: p '+HA[r.tail]+' '+fmt(r.p0,3),`SE = √(${fmt(r.p0,3)} × ${fmt(1-r.p0,3)} ÷ ${fmt(r.n)}) = ${fmt(r.seP,4)}`,`z = (${fmt(r.ph,3)} − ${fmt(r.p0,3)}) ÷ ${fmt(r.seP,4)} = ${fmt(r.z,3)}`,tx('s.pv',{p:pv(r.pz),a:fmt(r.al,2)})],
    ans:tx(r.pz<r.al?'a.rej':'a.keep',{p:pv(r.pz)})};
  else if(id==='seeds') cur={from:true,q:tx('q1.seeds',{h:fmt(r.h,1),o:fmt(r.o,1),s:fmt(r.s),n:fmt(r.n),a:fmt(r.al,2)}),
    steps:[`SE = ${fmt(r.s)} ÷ √${fmt(r.n)} = ${fmt(r.seM,3)}`,tx('s.cut',{c:fmt(r.tail===2?r.cutLo:r.cutHi,2)}),tx('s.pw',{pw:fmt(r.pw*100,1)})],ans:tx('a.pw',{pw:fmt(r.pw*100,1),b:fmt((1-r.pw)*100,1)})};
  else cur={from:true,q:tx('q1.'+id,{h:fmt(r.h,1),n:fmt(r.n),o:fmt(r.o,2),s:fmt(r.s),T:HA[r.tail],a:fmt(r.al,2)}),
    steps:['H₀: μ = '+fmt(r.h,1)+',  Hₐ: μ '+HA[r.tail]+' '+fmt(r.h,1),`t = (${fmt(r.o,2)} − ${fmt(r.h,1)}) ÷ (${fmt(r.s)} ÷ √${fmt(r.n)}) = ${fmt(r.t,3)},  df = ${fmt(r.df)}`,tx('s.pv',{p:pv(r.pt),a:fmt(r.al,2)})],
    ans:tx(r.pt<r.al?'a.rej':'a.keep',{p:pv(r.pt)})};
  const p2=pick([0.5,0.6,0.7,0.8]), n2=pick([100,200,400]), k2=pick([-2.6,-1.2,1.5,2.4,3.1]), se2=Math.sqrt(p2*(1-p2)/n2), x2=Math.round((p2+k2*se2)*n2), ph2=x2/n2, z2=(ph2-p2)/se2, pv2=2*(1-Phi(Math.abs(z2)));
  const q2={q:tx('q2',{p:fmt(p2*100),n:n2,x:x2}),steps:[`p̂ = ${x2} ÷ ${n2} = ${fmt(ph2,3)},  SE = √(${p2} × ${fmt(1-p2,1)} ÷ ${n2}) = ${fmt(se2,4)}`,`z = (${fmt(ph2,3)} − ${p2}) ÷ ${fmt(se2,4)} = ${fmt(z2,2)}`,tx('s.pv',{p:pv(pv2),a:'0.05'})],ans:tx(pv2<0.05?'a.rej':'a.keep',{p:pv(pv2)})};
  const v3=pick([0,1,2,3]);
  const q3={q:tx('q3.'+v3),steps:[tx('s3a'),tx('s3b')],ans:tx(v3<2?'a3.1':'a3.2')};
  const n4=pick([10,16,25]), m4=pick([50,120,500]), s4=pick([4,6,10]), k4=pick([0.8,1.6,2.6,3.2]), x4=+(m4+k4*s4/Math.sqrt(n4)).toFixed(1), t4=(x4-m4)/(s4/Math.sqrt(n4)), tc4={10:2.262,16:2.131,25:2.064}[n4];
  const q4={q:tx('q4',{m:m4,n:n4,x:fmt(x4,1),s:s4}),steps:[`t = (${fmt(x4,1)} − ${m4}) ÷ (${s4} ÷ √${n4}) = ${fmt(t4,2)},  df = ${n4-1}`,tx('s4',{c:tc4})],ans:tx(Math.abs(t4)>tc4?'a4r':'a4k',{t:fmt(t4,2),c:tc4})};
  const a5=pick([0.62,0.55,0.48]), b5=pick([0.5,0.45,0.4]), n5=pick([100,150,200]), pp5=(a5+b5)/2, se5=Math.sqrt(pp5*(1-pp5)*2/n5), z5=(a5-b5)/se5;
  const q5={q:tx('q5',{a:fmt(a5*100),b:fmt(b5*100),n:n5}),steps:[`p̂ = (${fmt(a5,2)} + ${fmt(b5,2)}) ÷ 2 = ${fmt(pp5,3)}`,`SE = √(${fmt(pp5,3)} × ${fmt(1-pp5,3)} × (1 ÷ ${n5} + 1 ÷ ${n5})) = ${fmt(se5,4)}`,`z = (${fmt(a5,2)} − ${fmt(b5,2)}) ÷ ${fmt(se5,4)} = ${fmt(z5,2)}`],ans:tx(Math.abs(z5)>1.96?'a5r':'a5k',{z:fmt(z5,2)})};
  const w6=pick(['n','a','d']);
  const q6={q:tx('q6.'+w6),steps:[tx('s6.'+w6),tx('s6b')],ans:tx('a6')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), hs=(s,l)=>(l||[]).some(w=>s.includes(w)); let gotN=false, gotO=false;
  if(hs(q,K.lt)) setP('T',HA[2]); else if(hs(q,K.gt)) setP('T',HA[1]); else if(hs(q,K.ne)) setP('T',HA[0]);
  nums.forEach(n=>{ if(n.kind==='volume'){ const v=/m/i.test(n.u||'')?n.v:n.v*1000; n.kind='used'; const b0=low.slice(Math.max(0,n.at-14),n.at); setP(hs(b0,K.ow)?'o':'h',v); return; }
    if(n.kind) return; const bef=low.slice(Math.max(0,n.at-14),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,16);
    if([0.01,0.05,0.1].includes(n.v)&&(hs(bef,K.aw)||hs(aft,K.aw))){ n.kind='used'; setP('A',AL[[0.01,0.05,0.1].indexOf(n.v)]); return; }
    if(hs(bef,K.hw)||hs(aft,K.hw)){ n.kind='used'; setP('h',n.v); return; }
    if(hs(bef,K.sw)){ n.kind='used'; setP('s',n.v); return; }
    if(/^\s*%/.test(aft)||(hs(bef,K.ow)&&!gotO)){ n.kind='used'; gotO=true; setP('o',n.v); return; }
    if(!gotN){ n.kind='used'; gotN=true; setP('n',n.v); return; }
    n.kind='used'; setP('o',n.v); }); },
tests:[
  ["en","significance test for a proportion: player claims 70% free throws, makes 60% of 50 shots","freethrow",{"h":70,"o":60,"n":50}],
  ["en","t-test: juice bottles labelled 500 mL, 16 bottles, mean 497.2, sd 4","juice",{"h":500,"n":16,"o":497.2,"s":4}],
  ["en","paired t-test: test scores after tutoring, 20 students, mean gain 4.5","tutor",{"n":20,"o":4.5}],
  ["en","Type I and Type II errors and power: new fertiliser for seeds","seeds",{}],
  ["es","prueba de hipótesis para una proporción: tiros libres, 50 tiros","freethrow",{"n":50}],
  ["es","prueba t: botellas de jugo de 500 mL, 16 botellas","juice",{"h":500,"n":16}],
  ["hi","परिकल्पना परीक्षण: जूस की बोतलें 500 mL, 16 बोतलें","juice",{"h":500,"n":16}],
  ["hi","टाइप I और टाइप II त्रुटि, परीक्षण की शक्ति: बीज और उर्वरक","seeds",{}],
  ["te","పరికల్పన పరీక్ష: ఫ్రీ త్రో అనుపాతం, 50 ప్రయత్నాలు","freethrow",{"n":50}],
  ["te","జత t పరీక్ష: ట్యూషన్ తర్వాత మార్కులు, 20 విద్యార్థులు","tutor",{"n":20}],
  ["ta","கருதுகோள் சோதனை: பழச்சாறு புட்டிகள் 500 mL","juice",{"h":500}],
  ["ta","முதல், இரண்டாம் வகைப் பிழை, சோதனையின் திறன்: விதைகள் உரம்","seeds",{}],
  ["kn","ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ: ಫ್ರೀ ಥ್ರೋ ಅನುಪಾತ","freethrow",{}],
  ["kn","ಜೋಡಿ t ಪರೀಕ್ಷೆ: ಮನೆಪಾಠದ ನಂತರ ಅಂಕಗಳು","tutor",{}]
],
i18n:{
 en:{
   "sw.pvSmall":"less than 0.0001","sw.seeds":"Old seeds grow {h} cm on average. A new fertiliser really makes them grow {o} cm. We test {n} plants to see if we notice.","sw.errs":"A test can be wrong in two ways: shouting \"it works!\" when it doesn't (<b>Type I</b>, chance {al} %), or missing a real change (<b>Type II</b>).","sw.power":"<b>Power</b> is the chance the test catches the real change. Here power = <b>{pw} %</b>, so it misses it {b} % of the time.","sw.good":"That is good power (80 % or more).","sw.low":"That is low power. A bigger sample or a bigger real change would help.","sw.trySeeds":"Try it: drag the sample size n up and watch the power number in the box grow as the two curves pull apart.","sw.cl.tut0":"tutoring does nothing (gain 0)","sw.cl.tutGain":"the mean gain is {h}","sw.ex.freethrow":"A player says she scores {h} of free throws. In {n} shots she scores {o}.","sw.ex.juice":"Juice bottles say {h}. We measure {n} bottles: the average is {o}.","sw.ex.tutor":"{n} students get tutoring. Their scores go up by {o} points on average.","sw.q0":"Is the claim \"{claim}\" still believable, or is the true value different from it?","sw.q1":"Is the claim \"{claim}\" still believable, or is the true value more than it?","sw.q2":"Is the claim \"{claim}\" still believable, or is the true value less than it?","sw.pretend":"We <b>pretend the claim is true</b> and ask: how surprising is our result? A very surprising result means the claim is probably wrong.","sw.resFrom":"Our result is {se} \"standard errors\" (usual wobbles) from the claim. The chance of a result at least this surprising is the <b>p-value</b>: {pv}.","sw.resAbove":"Our result is {se} \"standard errors\" (usual wobbles) above the claim. The chance of a result at least this surprising is the <b>p-value</b>: {pv}.","sw.resBelow":"Our result is {se} \"standard errors\" (usual wobbles) below the claim. The chance of a result at least this surprising is the <b>p-value</b>: {pv}.","sw.rej":"{pv} is smaller than our cut-off {a}, so we <b>reject the claim</b>: the evidence is strong.","sw.keep":"{pv} is not smaller than our cut-off {a}, so we <b>keep the claim</b>: the result could easily be luck. (That does not prove it true.)","sw.try":"Try it: make the sample size n bigger and watch the red {m} marker move further into the tail.",
  "name":"Significance Tests: p-values, Errors and Power",
  "fsub":"H₀ is the claim of no change; Hₐ is what we look for. Assume H₀, find how unusual the sample is (p-value), reject H₀ when p-value < α",
  "idea":"A significance test asks: if the claim H₀ were true, how surprising is our sample? The test statistic counts standard errors from the claim; the p-value is the chance of a result at least that extreme when H₀ is true. A small p-value (below α) is evidence against H₀. Tests can be wrong in two ways: Type I and Type II errors.",
  "p.A":"significance level α","p.T":"alternative Hₐ","p.n":"sample size n","p.h":"value in H₀","p.o":"sample result (p̂ % or x̄)","p.s":"sample SD s",
  "ex.freethrow":"🏀 Free-throw claim (proportion)","ex.juice":"🧃 Juice bottle fill (t-test)","ex.tutor":"📚 Tutoring gain (paired t)","ex.seeds":"🌱 Errors and power",
  "v.p":"p-value","v.dec":"decision","v.pw":"power",
  "c.rej":"reject H₀ ✔","c.keep":"fail to reject H₀","c.crit":"critical","c.zcurve":"standard normal curve (if H₀ true)","c.tcurve":"t curve, df = {df} (if H₀ true)","c.area":"shaded area = p-value",
  "c.truth":"true","c.t1":"Type I error","c.t2":"Type II error","c.more":"power ↑: larger n, larger α, bigger effect",
  "t1.freethrow":"The player claims {h} % but made {o} % of {n} shots. If the claim were true, z = {st}: the p-value is {p}.",
  "t1.juice":"Bottles say {h} mL. A sample of {n} has x̄ = {o} mL. If the fill were really {h} mL, t = {st} with df = {df}; p-value = {p}.",
  "t1.tutor":"Each of {n} students has a gain (after − before). Mean gain {o}; if tutoring did nothing (μ_d = 0), t = {st}, p-value = {p}.",
  "t2rej.freethrow":"p-value {p} < α = {a}: reject H₀. There is convincing evidence the true rate is lower than claimed.","t2keep.freethrow":"p-value {p} ≥ α = {a}: fail to reject H₀. A rate like this could easily happen by chance; the claim stands (not proven).",
  "t2rej.juice":"p-value {p} < α = {a}: reject H₀. The mean fill differs from the label; the factory should check the machine.","t2keep.juice":"p-value {p} ≥ α = {a}: fail to reject H₀. The sample is consistent with a mean of {h} mL.",
  "t2rej.tutor":"p-value {p} < α = {a}: reject H₀. Convincing evidence that tutoring raises the mean score.","t2keep.tutor":"p-value {p} ≥ α = {a}: fail to reject H₀. The gain could be chance variation.",
  "t3":"Ask: what does the p-value mean in words? (The chance of a sample at least this extreme IF H₀ is true. It is not the chance that H₀ is true.)",
  "t5.z":"Conditions: random sample, n ≤ 10 % of all shots, np₀ ≥ 10 and n(1 − p₀) ≥ 10. Two proportions use a pooled p̂ in the SE.",
  "t5.t":"Conditions: random sample; data roughly normal or n ≥ 30. Use t with df = n − 1. Two independent samples use SE = √(s₁² ÷ n₁ + s₂² ÷ n₂).",
  "t4":"Type I error: rejecting a true H₀ (chance α). Type II error: failing to reject a false H₀ (chance β). Power = 1 − β, the chance of catching a real effect.",
  "t6":"Counts in several categories (eye colour, blood group, genetics crosses)? Use a chi-square test: the same steps, statistic → p-value → decision.",
  "t1.seeds":"H₀: mean growth {h} cm, but the fertiliser really gives {o} cm. With n = {n} and α = {a} %, the test catches this with power {pw} %; it misses it (Type II) {b} % of the time.",
  "t2.seeds":"Pink area: under H₀ we would still reject by bad luck (Type I error, size α). Orange area: under the truth we fail to reject (Type II error, β).",
  "t3.seeds":"Ask: drag n up. Why does power grow? (SE = s ÷ √n shrinks, so the two curves overlap less.)",
  "q1.ft":"On the board: a player claims {h} % free throws. In {n} shots she makes {o} %. Test H₀: p = {h} % against Hₐ: p {T} {h} % at α = {a}.",
  "q1.juice":"On the board: label {h} mL; {n} bottles give x̄ = {o} mL, s = {s} mL. Test Hₐ: μ {T} {h} at α = {a}.",
  "q1.tutor":"On the board: {n} students, mean gain x̄_d = {o}, s_d = {s}. Test H₀: μ_d = {h} against Hₐ: μ_d {T} {h} at α = {a}.",
  "q1.seeds":"On the board: H₀: μ = {h} cm, true μ = {o} cm, s = {s} cm, n = {n}, α = {a}. Find the power of the test.",
  "s.pv":"p-value = {p}; compare with α = {a}","s.cut":"reject H₀ when x̄ is beyond {c}","s.pw":"power = chance x̄ is beyond the cut when μ is the true value = {pw} %",
  "a.rej":"p-value {p}: reject H₀","a.keep":"p-value {p}: fail to reject H₀","a.pw":"power ≈ {pw} %, β ≈ {b} %",
  "q2":"A company says {p} % of customers are satisfied. In a random sample of {n}, {x} are satisfied. Test H₀ against Hₐ: p ≠ {p} % at α = 0.05.",
  "q3.0":"A coach tests H₀: the new drill does not help. In fact it does not help, but the test rejects H₀. Which error is this?",
  "q3.1":"A factory tests H₀: the machine is filling correctly. It is filling correctly, but the test says it is not. Which error?",
  "q3.2":"A doctor's screening test assumes H₀: no problem. There is a problem, but the test fails to reject H₀. Which error?",
  "q3.3":"A school tests H₀: the new timetable makes no difference. It really helps, but the test fails to reject H₀. Which error?",
  "s3a":"Type I: H₀ is true but we reject it.","s3b":"Type II: H₀ is false but we do not reject it.","a3.1":"Type I error","a3.2":"Type II error",
  "q4":"H₀: μ = {m}. A random sample of {n} gives x̄ = {x}, s = {s}. Test Hₐ: μ ≠ {m} at α = 0.05.","s4":"critical t* (two-sided, 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: reject H₀","a4k":"t = {t}, |t| ≤ {c}: fail to reject H₀",
  "q5":"Two notices are tried on two random groups of {n} students: {a} % and {b} % sign up. Test H₀: p₁ = p₂ (two-proportion z test, α = 0.05).",
  "a5r":"z = {z}, |z| > 1.96: reject H₀","a5k":"z = {z}, |z| ≤ 1.96: fail to reject H₀",
  "q6.n":"The sample size is doubled. What happens to the power of the test?","q6.a":"α is raised from 0.01 to 0.05. What happens to the power?","q6.d":"The true effect is larger. What happens to the power?",
  "s6.n":"bigger n → smaller SE → curves overlap less","s6.a":"bigger α → a bigger rejection region (but more Type I errors)","s6.d":"bigger effect → the true curve sits further from H₀","s6b":"so a false H₀ is rejected more often","a6":"power increases"
 },
 es:{
   "sw.pvSmall":"menos de 0.0001","sw.seeds":"Las semillas viejas crecen {h} cm de media. Un fertilizante nuevo de verdad las hace crecer {o} cm. Probamos {n} plantas para ver si lo notamos.","sw.errs":"Una prueba puede fallar de dos maneras: gritar \"¡funciona!\" cuando no funciona (<b>tipo I</b>, probabilidad {al} %), o no ver un cambio real (<b>tipo II</b>).","sw.power":"La <b>potencia</b> es la probabilidad de que la prueba detecte el cambio real. Aquí potencia = <b>{pw} %</b>, así que no lo ve el {b} % de las veces.","sw.good":"Es una buena potencia (80 % o más).","sw.low":"Es una potencia baja. Una muestra más grande o un cambio real más grande ayudaría.","sw.trySeeds":"Pruébalo: sube el tamaño de muestra n y mira cómo crece el número de potencia en el cuadro mientras las dos curvas se separan.","sw.cl.tut0":"las clases de apoyo no sirven de nada (ganancia 0)","sw.cl.tutGain":"la ganancia media es {h}","sw.ex.freethrow":"Una jugadora dice que encesta el {h} de los tiros libres. En {n} tiros encesta el {o}.","sw.ex.juice":"Las botellas de zumo dicen {h}. Medimos {n} botellas: la media es {o}.","sw.ex.tutor":"{n} estudiantes reciben clases de apoyo. Sus notas suben {o} puntos de media.","sw.q0":"¿Sigue siendo creíble la afirmación \"{claim}\", o el valor real es distinto?","sw.q1":"¿Sigue siendo creíble la afirmación \"{claim}\", o el valor real es mayor?","sw.q2":"¿Sigue siendo creíble la afirmación \"{claim}\", o el valor real es menor?","sw.pretend":"<b>Suponemos que la afirmación es cierta</b> y preguntamos: ¿cuánto sorprende nuestro resultado? Un resultado muy sorprendente indica que la afirmación probablemente es falsa.","sw.resFrom":"Nuestro resultado está a {se} \"errores estándar\" (vaivenes normales) de la afirmación. La probabilidad de un resultado al menos así de sorprendente es el <b>valor p</b>: {pv}.","sw.resAbove":"Nuestro resultado está {se} \"errores estándar\" (vaivenes normales) por encima de la afirmación. La probabilidad de un resultado al menos así de sorprendente es el <b>valor p</b>: {pv}.","sw.resBelow":"Nuestro resultado está {se} \"errores estándar\" (vaivenes normales) por debajo de la afirmación. La probabilidad de un resultado al menos así de sorprendente es el <b>valor p</b>: {pv}.","sw.rej":"{pv} es menor que nuestro límite {a}, así que <b>rechazamos la afirmación</b>: la evidencia es fuerte.","sw.keep":"{pv} no es menor que nuestro límite {a}, así que <b>mantenemos la afirmación</b>: el resultado podría ser pura suerte. (Eso no demuestra que sea cierta.)","sw.try":"Pruébalo: aumenta el tamaño de muestra n y mira cómo la marca roja {m} se adentra más en la cola.",
  "name":"Pruebas de significación: valor p, errores y potencia",
  "fsub":"H₀ es la afirmación de que no hay cambio; Hₐ es lo que buscamos. Supón H₀, mide lo raro que es la muestra (valor p) y rechaza H₀ si el valor p < α",
  "idea":"Una prueba de significación pregunta: si la afirmación H₀ fuera cierta, ¿qué tan sorprendente es nuestra muestra? El estadístico cuenta errores estándar desde la afirmación; el valor p es la probabilidad de un resultado al menos así de extremo si H₀ es cierta. Un valor p pequeño (menor que α) es evidencia contra H₀. Una prueba puede fallar de dos maneras: errores de tipo I y de tipo II.",
  "p.A":"nivel de significación α","p.T":"alternativa Hₐ","p.n":"tamaño de muestra n","p.h":"valor en H₀","p.o":"resultado de la muestra (p̂ % o x̄)","p.s":"desviación típica s",
  "ex.freethrow":"🏀 Afirmación de tiros libres (proporción)","ex.juice":"🧃 Llenado de botellas (prueba t)","ex.tutor":"📚 Mejora con tutorías (t pareada)","ex.seeds":"🌱 Errores y potencia",
  "v.p":"valor p","v.dec":"decisión","v.pw":"potencia",
  "c.rej":"rechazar H₀ ✔","c.keep":"no rechazar H₀","c.crit":"crítico","c.zcurve":"curva normal estándar (si H₀ es cierta)","c.tcurve":"curva t, gl = {df} (si H₀ es cierta)","c.area":"área sombreada = valor p",
  "c.truth":"verdadera","c.t1":"error de tipo I","c.t2":"error de tipo II","c.more":"potencia ↑: n mayor, α mayor, efecto mayor",
  "t1.freethrow":"La jugadora afirma un {h} % pero encestó el {o} % de {n} tiros. Si la afirmación fuera cierta, z = {st}: el valor p es {p}.",
  "t1.juice":"Las botellas dicen {h} mL. Una muestra de {n} tiene x̄ = {o} mL. Si el llenado fuera {h} mL, t = {st} con gl = {df}; valor p = {p}.",
  "t1.tutor":"Cada uno de {n} alumnos tiene una mejora (después − antes). Mejora media {o}; si la tutoría no hiciera nada (μ_d = 0), t = {st}, valor p = {p}.",
  "t2rej.freethrow":"Valor p {p} < α = {a}: se rechaza H₀. Hay pruebas convincentes de que el acierto real es menor que el afirmado.","t2keep.freethrow":"Valor p {p} ≥ α = {a}: no se rechaza H₀. Un resultado así puede darse por azar; la afirmación se mantiene (no queda probada).",
  "t2rej.juice":"Valor p {p} < α = {a}: se rechaza H₀. El llenado medio no coincide con la etiqueta; la fábrica debe revisar la máquina.","t2keep.juice":"Valor p {p} ≥ α = {a}: no se rechaza H₀. La muestra es coherente con una media de {h} mL.",
  "t2rej.tutor":"Valor p {p} < α = {a}: se rechaza H₀. Pruebas convincentes de que la tutoría sube la nota media.","t2keep.tutor":"Valor p {p} ≥ α = {a}: no se rechaza H₀. La mejora podría ser variación por azar.",
  "t3":"Pregunta: ¿qué significa el valor p con palabras? (La probabilidad de una muestra al menos así de extrema SI H₀ es cierta. No es la probabilidad de que H₀ sea cierta.)",
  "t5.z":"Condiciones: muestra aleatoria, n ≤ 10 % de todos los tiros, np₀ ≥ 10 y n(1 − p₀) ≥ 10. Dos proporciones usan una p̂ combinada en el SE.",
  "t5.t":"Condiciones: muestra aleatoria; datos más o menos normales o n ≥ 30. Se usa t con gl = n − 1. Dos muestras independientes usan SE = √(s₁² ÷ n₁ + s₂² ÷ n₂).",
  "t4":"Error de tipo I: rechazar una H₀ verdadera (probabilidad α). Error de tipo II: no rechazar una H₀ falsa (probabilidad β). Potencia = 1 − β, la probabilidad de detectar un efecto real.",
  "t6":"¿Conteos en varias categorías (color de ojos, grupo sanguíneo, cruces genéticos)? Usa una prueba de chi cuadrado: los mismos pasos, estadístico → valor p → decisión.",
  "t1.seeds":"H₀: crecimiento medio {h} cm, pero el abono da en realidad {o} cm. Con n = {n} y α = {a} %, la prueba lo detecta con potencia {pw} %; no lo detecta (tipo II) el {b} % de las veces.",
  "t2.seeds":"Área rosa: bajo H₀ aún rechazaríamos por mala suerte (error de tipo I, tamaño α). Área naranja: con la verdad no rechazamos (error de tipo II, β).",
  "t3.seeds":"Pregunta: sube n. ¿Por qué crece la potencia? (SE = s ÷ √n se achica y las dos curvas se solapan menos.)",
  "q1.ft":"En la pizarra: una jugadora afirma un {h} % de tiros libres. En {n} tiros encesta el {o} %. Contrasta H₀: p = {h} % frente a Hₐ: p {T} {h} % con α = {a}.",
  "q1.juice":"En la pizarra: etiqueta {h} mL; {n} botellas dan x̄ = {o} mL, s = {s} mL. Contrasta Hₐ: μ {T} {h} con α = {a}.",
  "q1.tutor":"En la pizarra: {n} alumnos, mejora media x̄_d = {o}, s_d = {s}. Contrasta H₀: μ_d = {h} frente a Hₐ: μ_d {T} {h} con α = {a}.",
  "q1.seeds":"En la pizarra: H₀: μ = {h} cm, μ verdadera = {o} cm, s = {s} cm, n = {n}, α = {a}. Halla la potencia de la prueba.",
  "s.pv":"valor p = {p}; compáralo con α = {a}","s.cut":"se rechaza H₀ cuando x̄ pasa de {c}","s.pw":"potencia = probabilidad de que x̄ pase el corte cuando μ es la verdadera = {pw} %",
  "a.rej":"valor p {p}: rechazar H₀","a.keep":"valor p {p}: no rechazar H₀","a.pw":"potencia ≈ {pw} %, β ≈ {b} %",
  "q2":"Una empresa dice que el {p} % de los clientes está satisfecho. En una muestra aleatoria de {n}, {x} lo están. Contrasta H₀ frente a Hₐ: p ≠ {p} % con α = 0.05.",
  "q3.0":"Un entrenador contrasta H₀: el nuevo ejercicio no ayuda. De verdad no ayuda, pero la prueba rechaza H₀. ¿Qué error es?",
  "q3.1":"Una fábrica contrasta H₀: la máquina llena bien. Llena bien, pero la prueba dice que no. ¿Qué error es?",
  "q3.2":"Una prueba médica de detección supone H₀: no hay problema. Hay un problema, pero la prueba no rechaza H₀. ¿Qué error es?",
  "q3.3":"Una escuela contrasta H₀: el nuevo horario no cambia nada. En realidad ayuda, pero la prueba no rechaza H₀. ¿Qué error es?",
  "s3a":"Tipo I: H₀ es cierta pero la rechazamos.","s3b":"Tipo II: H₀ es falsa pero no la rechazamos.","a3.1":"error de tipo I","a3.2":"error de tipo II",
  "q4":"H₀: μ = {m}. Una muestra aleatoria de {n} da x̄ = {x}, s = {s}. Contrasta Hₐ: μ ≠ {m} con α = 0.05.","s4":"t* crítico (bilateral, 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: rechazar H₀","a4k":"t = {t}, |t| ≤ {c}: no rechazar H₀",
  "q5":"Se prueban dos avisos en dos grupos aleatorios de {n} alumnos: se apunta el {a} % y el {b} %. Contrasta H₀: p₁ = p₂ (prueba z de dos proporciones, α = 0.05).",
  "a5r":"z = {z}, |z| > 1.96: rechazar H₀","a5k":"z = {z}, |z| ≤ 1.96: no rechazar H₀",
  "q6.n":"Se duplica el tamaño de muestra. ¿Qué pasa con la potencia?","q6.a":"α sube de 0.01 a 0.05. ¿Qué pasa con la potencia?","q6.d":"El efecto real es mayor. ¿Qué pasa con la potencia?",
  "s6.n":"n mayor → SE menor → las curvas se solapan menos","s6.a":"α mayor → región de rechazo mayor (pero más errores de tipo I)","s6.d":"efecto mayor → la curva verdadera queda más lejos de H₀","s6b":"así una H₀ falsa se rechaza más a menudo","a6":"la potencia aumenta"
 },
 hi:{
   "sw.pvSmall":"0.0001 से कम","sw.seeds":"पुराने बीज औसतन {h} cm बढ़ते हैं। एक नई खाद सच में उन्हें {o} cm बढ़ाती है। हम {n} पौधों की जाँच करते हैं कि क्या हमें फ़र्क दिखता है।","sw.errs":"परीक्षण दो तरह से गलत हो सकता है: काम न करने पर भी \"यह काम करता है!\" चिल्लाना (<b>टाइप I</b>, संभावना {al} %), या असली बदलाव को चूक जाना (<b>टाइप II</b>)।","sw.power":"<b>शक्ति</b> वह संभावना है कि परीक्षण असली बदलाव पकड़ ले। यहाँ शक्ति = <b>{pw} %</b>, इसलिए यह {b} % बार उसे चूक जाता है।","sw.good":"यह अच्छी शक्ति है (80 % या अधिक)।","sw.low":"यह कम शक्ति है। बड़ा नमूना या बड़ा असली बदलाव मदद करेगा।","sw.trySeeds":"करके देखो: नमूना आकार n बढ़ाओ और देखो दोनों वक्र अलग होते हुए डिब्बे में शक्ति की संख्या बढ़ती है।","sw.cl.tut0":"ट्यूशन से कुछ नहीं होता (लाभ 0)","sw.cl.tutGain":"औसत लाभ {h} है","sw.ex.freethrow":"एक खिलाड़ी कहती है कि वह {h} फ्री थ्रो में अंक लेती है। {n} शॉट में वह {o} अंक लेती है।","sw.ex.juice":"जूस की बोतलों पर {h} लिखा है। हम {n} बोतलें मापते हैं: औसत {o} है।","sw.ex.tutor":"{n} विद्यार्थियों को ट्यूशन मिलती है। उनके अंक औसतन {o} बढ़ते हैं।","sw.q0":"क्या दावा \"{claim}\" अब भी मानने लायक है, या असली मान उससे अलग है?","sw.q1":"क्या दावा \"{claim}\" अब भी मानने लायक है, या असली मान उससे अधिक है?","sw.q2":"क्या दावा \"{claim}\" अब भी मानने लायक है, या असली मान उससे कम है?","sw.pretend":"हम <b>मान लेते हैं कि दावा सही है</b> और पूछते हैं: हमारा परिणाम कितना चौंकाने वाला है? बहुत चौंकाने वाला परिणाम बताता है कि दावा शायद गलत है।","sw.resFrom":"हमारा परिणाम दावे से {se} \"मानक त्रुटि\" (सामान्य उतार-चढ़ाव) दूर है। कम से कम इतने चौंकाने वाले परिणाम की संभावना <b>p-मान</b> है: {pv}।","sw.resAbove":"हमारा परिणाम दावे से {se} \"मानक त्रुटि\" (सामान्य उतार-चढ़ाव) ऊपर है। कम से कम इतने चौंकाने वाले परिणाम की संभावना <b>p-मान</b> है: {pv}।","sw.resBelow":"हमारा परिणाम दावे से {se} \"मानक त्रुटि\" (सामान्य उतार-चढ़ाव) नीचे है। कम से कम इतने चौंकाने वाले परिणाम की संभावना <b>p-मान</b> है: {pv}।","sw.rej":"p-मान {pv} हमारी सीमा {a} से छोटा है, इसलिए हम <b>दावा अस्वीकार करते हैं</b>: प्रमाण मज़बूत है।","sw.keep":"p-मान {pv} हमारी सीमा {a} से छोटा नहीं है, इसलिए हम <b>दावा बनाए रखते हैं</b>: परिणाम आसानी से संयोग हो सकता है। (इससे दावा सही साबित नहीं होता।)","sw.try":"करके देखो: नमूना आकार n बड़ा करो और देखो लाल {m} निशान पूँछ में और आगे जाता है।",
  "name":"सार्थकता परीक्षण: p-मान, त्रुटियाँ और शक्ति",
  "fsub":"H₀ 'कोई बदलाव नहीं' का दावा है; Hₐ वह जो हम खोजते हैं। H₀ मानकर देखो प्रतिदर्श कितना असामान्य है (p-मान); p-मान < α हो तो H₀ अस्वीकार",
  "idea":"सार्थकता परीक्षण पूछता है: यदि दावा H₀ सही हो, तो हमारा प्रतिदर्श कितना चौंकाने वाला है? परीक्षण प्रतिदर्शज दावे से मानक त्रुटियाँ गिनता है; p-मान वह प्रायिकता है कि H₀ सही होने पर परिणाम कम से कम इतना चरम आए। छोटा p-मान (α से कम) H₀ के विरुद्ध प्रमाण है। परीक्षण दो तरह से ग़लत हो सकता है: टाइप I और टाइप II त्रुटि।",
  "p.A":"सार्थकता स्तर α","p.T":"वैकल्पिक Hₐ","p.n":"प्रतिदर्श आकार n","p.h":"H₀ का मान","p.o":"प्रतिदर्श परिणाम (p̂ % या x̄)","p.s":"प्रतिदर्श मानक विचलन s",
  "ex.freethrow":"🏀 फ़्री थ्रो का दावा (अनुपात)","ex.juice":"🧃 जूस बोतल भराई (t परीक्षण)","ex.tutor":"📚 ट्यूशन से सुधार (युग्मित t)","ex.seeds":"🌱 त्रुटियाँ और शक्ति",
  "v.p":"p-मान","v.dec":"निर्णय","v.pw":"शक्ति",
  "c.rej":"H₀ अस्वीकार ✔","c.keep":"H₀ अस्वीकार नहीं","c.crit":"क्रांतिक","c.zcurve":"मानक प्रसामान्य वक्र (यदि H₀ सही)","c.tcurve":"t वक्र, स्वातंत्र्य कोटि = {df} (यदि H₀ सही)","c.area":"छायांकित क्षेत्र = p-मान",
  "c.truth":"सही","c.t1":"टाइप I त्रुटि","c.t2":"टाइप II त्रुटि","c.more":"शक्ति ↑: बड़ा n, बड़ा α, बड़ा प्रभाव",
  "t1.freethrow":"खिलाड़ी {h} % का दावा करती है पर {n} में से {o} % थ्रो सफल हुए। यदि दावा सही होता, z = {st}: p-मान {p} है।",
  "t1.juice":"बोतलों पर {h} mL लिखा है। {n} के प्रतिदर्श में x̄ = {o} mL। यदि भराई सचमुच {h} mL होती, t = {st}, स्वातंत्र्य कोटि {df}; p-मान = {p}।",
  "t1.tutor":"{n} विद्यार्थियों में हर एक का सुधार (बाद − पहले) है। माध्य सुधार {o}; यदि ट्यूशन का कोई असर न हो (μ_d = 0), t = {st}, p-मान = {p}।",
  "t2rej.freethrow":"p-मान {p} < α = {a}: H₀ अस्वीकार। ठोस प्रमाण है कि सही दर दावे से कम है।","t2keep.freethrow":"p-मान {p} ≥ α = {a}: H₀ अस्वीकार नहीं। ऐसा परिणाम संयोग से आसानी से हो सकता है; दावा बना रहता है (सिद्ध नहीं)।",
  "t2rej.juice":"p-मान {p} < α = {a}: H₀ अस्वीकार। माध्य भराई लेबल से अलग है; कारख़ाना मशीन जाँचे।","t2keep.juice":"p-मान {p} ≥ α = {a}: H₀ अस्वीकार नहीं। प्रतिदर्श {h} mL माध्य से मेल खाता है।",
  "t2rej.tutor":"p-मान {p} < α = {a}: H₀ अस्वीकार। ठोस प्रमाण कि ट्यूशन माध्य अंक बढ़ाता है।","t2keep.tutor":"p-मान {p} ≥ α = {a}: H₀ अस्वीकार नहीं। सुधार संयोगवश भिन्नता हो सकता है।",
  "t3":"पूछो: p-मान का शब्दों में अर्थ क्या है? (यदि H₀ सही हो, तो कम से कम इतना चरम प्रतिदर्श मिलने की प्रायिकता। यह H₀ के सही होने की प्रायिकता नहीं है।)",
  "t5.z":"शर्तें: यादृच्छिक प्रतिदर्श, n सभी थ्रो का अधिकतम 10 %, np₀ ≥ 10 और n(1 − p₀) ≥ 10। दो अनुपातों में SE के लिए संयुक्त p̂ लेते हैं।",
  "t5.t":"शर्तें: यादृच्छिक प्रतिदर्श; आँकड़े लगभग प्रसामान्य या n ≥ 30। t स्वातंत्र्य कोटि n − 1 के साथ। दो स्वतंत्र प्रतिदर्शों में SE = √(s₁² ÷ n₁ + s₂² ÷ n₂)।",
  "t4":"टाइप I त्रुटि: सही H₀ को अस्वीकार करना (प्रायिकता α)। टाइप II त्रुटि: ग़लत H₀ को अस्वीकार न करना (प्रायिकता β)। शक्ति = 1 − β, असली प्रभाव पकड़ने की प्रायिकता।",
  "t6":"कई श्रेणियों में गिनती (आँखों का रंग, रक्त समूह, आनुवंशिक संकरण)? काई-वर्ग परीक्षण लो: वही चरण, प्रतिदर्शज → p-मान → निर्णय।",
  "t1.seeds":"H₀: माध्य वृद्धि {h} cm, पर उर्वरक सचमुच {o} cm देता है। n = {n} और α = {a} % पर परीक्षण इसे {pw} % शक्ति से पकड़ता है; {b} % बार चूकता है (टाइप II)।",
  "t2.seeds":"गुलाबी क्षेत्र: H₀ के अंतर्गत भी दुर्भाग्य से अस्वीकार कर देते (टाइप I त्रुटि, आकार α)। नारंगी क्षेत्र: सच के अंतर्गत अस्वीकार नहीं करते (टाइप II त्रुटि, β)।",
  "t3.seeds":"पूछो: n बढ़ाओ। शक्ति क्यों बढ़ती है? (SE = s ÷ √n घटती है, दोनों वक्र कम ढकते हैं।)",
  "q1.ft":"बोर्ड पर: खिलाड़ी {h} % फ़्री थ्रो का दावा करती है। {n} थ्रो में {o} % सफल। α = {a} पर H₀: p = {h} % बनाम Hₐ: p {T} {h} % की जाँच करो।",
  "q1.juice":"बोर्ड पर: लेबल {h} mL; {n} बोतलों से x̄ = {o} mL, s = {s} mL। α = {a} पर Hₐ: μ {T} {h} की जाँच करो।",
  "q1.tutor":"बोर्ड पर: {n} विद्यार्थी, माध्य सुधार x̄_d = {o}, s_d = {s}। α = {a} पर H₀: μ_d = {h} बनाम Hₐ: μ_d {T} {h} की जाँच करो।",
  "q1.seeds":"बोर्ड पर: H₀: μ = {h} cm, सही μ = {o} cm, s = {s} cm, n = {n}, α = {a}। परीक्षण की शक्ति ज्ञात करो।",
  "s.pv":"p-मान = {p}; α = {a} से तुलना करो","s.cut":"x̄ यदि {c} से आगे हो तो H₀ अस्वीकार","s.pw":"शक्ति = सही μ होने पर x̄ के सीमा पार करने की प्रायिकता = {pw} %",
  "a.rej":"p-मान {p}: H₀ अस्वीकार","a.keep":"p-मान {p}: H₀ अस्वीकार नहीं","a.pw":"शक्ति ≈ {pw} %, β ≈ {b} %",
  "q2":"एक कंपनी कहती है {p} % ग्राहक संतुष्ट हैं। {n} के यादृच्छिक प्रतिदर्श में {x} संतुष्ट हैं। α = 0.05 पर H₀ बनाम Hₐ: p ≠ {p} % की जाँच करो।",
  "q3.0":"एक कोच H₀ जाँचता है: नया अभ्यास मदद नहीं करता। सचमुच मदद नहीं करता, पर परीक्षण H₀ अस्वीकार करता है। कौन-सी त्रुटि?",
  "q3.1":"एक कारख़ाना H₀ जाँचता है: मशीन ठीक भर रही है। वह ठीक भर रही है, पर परीक्षण कहता है नहीं। कौन-सी त्रुटि?",
  "q3.2":"एक चिकित्सा जाँच H₀ मानती है: कोई समस्या नहीं। समस्या है, पर परीक्षण H₀ अस्वीकार नहीं करता। कौन-सी त्रुटि?",
  "q3.3":"एक स्कूल H₀ जाँचता है: नई समय-सारणी से कोई अंतर नहीं। वह सचमुच मदद करती है, पर परीक्षण H₀ अस्वीकार नहीं करता। कौन-सी त्रुटि?",
  "s3a":"टाइप I: H₀ सही है पर हम अस्वीकार करते हैं।","s3b":"टाइप II: H₀ ग़लत है पर हम अस्वीकार नहीं करते।","a3.1":"टाइप I त्रुटि","a3.2":"टाइप II त्रुटि",
  "q4":"H₀: μ = {m}। {n} के यादृच्छिक प्रतिदर्श से x̄ = {x}, s = {s}। α = 0.05 पर Hₐ: μ ≠ {m} की जाँच करो।","s4":"क्रांतिक t* (दोनों ओर, 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: H₀ अस्वीकार","a4k":"t = {t}, |t| ≤ {c}: H₀ अस्वीकार नहीं",
  "q5":"दो सूचनाएँ {n} विद्यार्थियों के दो यादृच्छिक समूहों पर आज़माई गईं: {a} % और {b} % ने नाम लिखाया। H₀: p₁ = p₂ जाँचो (दो-अनुपात z परीक्षण, α = 0.05)।",
  "a5r":"z = {z}, |z| > 1.96: H₀ अस्वीकार","a5k":"z = {z}, |z| ≤ 1.96: H₀ अस्वीकार नहीं",
  "q6.n":"प्रतिदर्श आकार दोगुना किया गया। परीक्षण की शक्ति का क्या होगा?","q6.a":"α को 0.01 से 0.05 किया गया। शक्ति का क्या होगा?","q6.d":"सही प्रभाव बड़ा है। शक्ति का क्या होगा?",
  "s6.n":"बड़ा n → छोटी SE → वक्र कम ढकते हैं","s6.a":"बड़ा α → बड़ा अस्वीकृति क्षेत्र (पर टाइप I त्रुटियाँ अधिक)","s6.d":"बड़ा प्रभाव → सही वक्र H₀ से दूर","s6b":"इसलिए ग़लत H₀ अधिक बार अस्वीकार होती है","a6":"शक्ति बढ़ती है"
 },
 te:{
   "sw.pvSmall":"0.0001 కంటే తక్కువ","sw.seeds":"పాత విత్తనాలు సగటున {h} cm పెరుగుతాయి. కొత్త ఎరువు నిజంగా వాటిని {o} cm పెంచుతుంది. మనం గుర్తిస్తామో లేదో చూడటానికి {n} మొక్కలను పరీక్షిస్తాం.","sw.errs":"పరీక్ష రెండు రకాలుగా తప్పు కావచ్చు: పనిచేయనప్పుడు \"పనిచేస్తోంది!\" అని అరవడం (<b>మొదటి రకం</b>, అవకాశం {al} %), లేదా నిజమైన మార్పును పట్టుకోలేకపోవడం (<b>రెండో రకం</b>).","sw.power":"<b>సామర్థ్యం</b> అంటే పరీక్ష నిజమైన మార్పును పట్టుకునే అవకాశం. ఇక్కడ సామర్థ్యం = <b>{pw} %</b>, కాబట్టి {b} % సార్లు దాన్ని తప్పిపోతుంది.","sw.good":"ఇది మంచి సామర్థ్యం (80 % లేదా ఎక్కువ).","sw.low":"ఇది తక్కువ సామర్థ్యం. పెద్ద నమూనా లేదా పెద్ద నిజమైన మార్పు సహాయపడుతుంది.","sw.trySeeds":"ప్రయత్నించు: నమూనా పరిమాణం n పెంచి, రెండు వక్రాలు దూరమవుతుంటే పెట్టెలో సామర్థ్యం సంఖ్య పెరగడం చూడు.","sw.cl.tut0":"ట్యూషన్ వల్ల ఏమీ మారదు (లాభం 0)","sw.cl.tutGain":"సగటు లాభం {h}","sw.ex.freethrow":"ఒక క్రీడాకారిణి తాను ఫ్రీ త్రోలలో {h} వేస్తానని అంటుంది. {n} షాట్లలో ఆమె {o} వేసింది.","sw.ex.juice":"జ్యూస్ సీసాలపై {h} అని ఉంది. మనం {n} సీసాలు కొలుస్తాం: సగటు {o}.","sw.ex.tutor":"{n} విద్యార్థులకు ట్యూషన్ ఇస్తారు. వారి మార్కులు సగటున {o} పెరుగుతాయి.","sw.q0":"\"{claim}\" అనే వాదన ఇంకా నమ్మదగినదా, లేక నిజమైన విలువ దానికి భిన్నంగా ఉందా?","sw.q1":"\"{claim}\" అనే వాదన ఇంకా నమ్మదగినదా, లేక నిజమైన విలువ దానికంటే ఎక్కువా?","sw.q2":"\"{claim}\" అనే వాదన ఇంకా నమ్మదగినదా, లేక నిజమైన విలువ దానికంటే తక్కువా?","sw.pretend":"మనం <b>వాదన నిజమని అనుకుని</b> అడుగుతాం: మన ఫలితం ఎంత ఆశ్చర్యకరం? చాలా ఆశ్చర్యకరమైన ఫలితం అంటే వాదన బహుశా తప్పు.","sw.resFrom":"మన ఫలితం వాదన నుంచి {se} \"ప్రామాణిక దోషాలు\" (సాధారణ ఊగిసలాటలు) దూరంలో ఉంది. కనీసం ఇంత ఆశ్చర్యకరమైన ఫలితం వచ్చే అవకాశమే <b>p-విలువ</b>: {pv}.","sw.resAbove":"మన ఫలితం వాదన కంటే {se} \"ప్రామాణిక దోషాలు\" (సాధారణ ఊగిసలాటలు) పైన ఉంది. కనీసం ఇంత ఆశ్చర్యకరమైన ఫలితం వచ్చే అవకాశమే <b>p-విలువ</b>: {pv}.","sw.resBelow":"మన ఫలితం వాదన కంటే {se} \"ప్రామాణిక దోషాలు\" (సాధారణ ఊగిసలాటలు) కింద ఉంది. కనీసం ఇంత ఆశ్చర్యకరమైన ఫలితం వచ్చే అవకాశమే <b>p-విలువ</b>: {pv}.","sw.rej":"p-విలువ {pv}, మన హద్దు {a} కంటే చిన్నది, కాబట్టి మనం <b>వాదనను తిరస్కరిస్తాం</b>: సాక్ష్యం బలంగా ఉంది.","sw.keep":"p-విలువ {pv}, మన హద్దు {a} కంటే చిన్నది కాదు, కాబట్టి మనం <b>వాదనను ఉంచుతాం</b>: ఫలితం సులభంగా అదృష్టం కావచ్చు. (దానివల్ల వాదన నిజమని రుజువు కాదు.)","sw.try":"ప్రయత్నించు: నమూనా పరిమాణం n పెద్దది చేసి, ఎరుపు {m} గుర్తు తోకలోకి ఇంకా దూరం వెళ్లడం చూడు.",
  "name":"సార్థకత పరీక్షలు: p-విలువ, దోషాలు, సామర్థ్యం",
  "fsub":"H₀ 'మార్పు లేదు' అనే వాదన; Hₐ మనం వెతికేది. H₀ నిజమనుకుని నమూనా ఎంత అసాధారణమో చూడు (p-విలువ); p-విలువ < α అయితే H₀ తిరస్కరించు",
  "idea":"సార్థకత పరీక్ష అడుగుతుంది: వాదన H₀ నిజమైతే మన నమూనా ఎంత ఆశ్చర్యకరం? పరీక్షా గణాంకం వాదన నుంచి ఎన్ని ప్రామాణిక దోషాలో లెక్కిస్తుంది; H₀ నిజమైనప్పుడు కనీసం అంత తీవ్ర ఫలితం వచ్చే సంభావ్యతే p-విలువ. చిన్న p-విలువ (α కంటే తక్కువ) H₀ కి వ్యతిరేక సాక్ష్యం. పరీక్ష రెండు రకాలుగా తప్పవచ్చు: మొదటి రకం, రెండో రకం దోషాలు.",
  "p.A":"సార్థకత స్థాయి α","p.T":"ప్రత్యామ్నాయ Hₐ","p.n":"నమూనా పరిమాణం n","p.h":"H₀ లో విలువ","p.o":"నమూనా ఫలితం (p̂ % లేదా x̄)","p.s":"నమూనా ప్రామాణిక విచలనం s",
  "ex.freethrow":"🏀 ఫ్రీ త్రో వాదన (అనుపాతం)","ex.juice":"🧃 జ్యూస్ సీసా నింపడం (t పరీక్ష)","ex.tutor":"📚 ట్యూషన్ లాభం (జత t)","ex.seeds":"🌱 దోషాలు, సామర్థ్యం",
  "v.p":"p-విలువ","v.dec":"నిర్ణయం","v.pw":"సామర్థ్యం",
  "c.rej":"H₀ తిరస్కరించు ✔","c.keep":"H₀ తిరస్కరించలేం","c.crit":"క్రాంతిక","c.zcurve":"ప్రామాణిక సాధారణ వక్రం (H₀ నిజమైతే)","c.tcurve":"t వక్రం, స్వేచ్ఛా పరిమాణం = {df} (H₀ నిజమైతే)","c.area":"నీడ వైశాల్యం = p-విలువ",
  "c.truth":"నిజ","c.t1":"మొదటి రకం దోషం","c.t2":"రెండో రకం దోషం","c.more":"సామర్థ్యం ↑: పెద్ద n, పెద్ద α, పెద్ద ప్రభావం",
  "t1.freethrow":"ఆటగాడు {h} % అని వాదిస్తుంది కానీ {n} లో {o} % త్రోలు సఫలం. వాదన నిజమైతే z = {st}: p-విలువ {p}.",
  "t1.juice":"సీసాలపై {h} mL ఉంది. {n} నమూనాలో x̄ = {o} mL. నింపడం నిజంగా {h} mL అయితే t = {st}, స్వేచ్ఛా పరిమాణం {df}; p-విలువ = {p}.",
  "t1.tutor":"{n} విద్యార్థుల్లో ప్రతి ఒక్కరికీ లాభం (తర్వాత − ముందు). సగటు లాభం {o}; ట్యూషన్ ఏమీ చేయకపోతే (μ_d = 0), t = {st}, p-విలువ = {p}.",
  "t2rej.freethrow":"p-విలువ {p} < α = {a}: H₀ తిరస్కరించు. నిజ రేటు వాదన కంటే తక్కువని బలమైన సాక్ష్యం ఉంది.","t2keep.freethrow":"p-విలువ {p} ≥ α = {a}: H₀ తిరస్కరించలేం. ఇలాంటి ఫలితం యాదృచ్ఛికంగా రావచ్చు; వాదన నిలుస్తుంది (రుజువు కాదు).",
  "t2rej.juice":"p-విలువ {p} < α = {a}: H₀ తిరస్కరించు. సగటు నింపడం లేబుల్‌కు వేరు; కర్మాగారం యంత్రాన్ని తనిఖీ చేయాలి.","t2keep.juice":"p-విలువ {p} ≥ α = {a}: H₀ తిరస్కరించలేం. నమూనా {h} mL సగటుతో సరిపోతుంది.",
  "t2rej.tutor":"p-విలువ {p} < α = {a}: H₀ తిరస్కరించు. ట్యూషన్ సగటు మార్కులు పెంచుతుందని బలమైన సాక్ష్యం.","t2keep.tutor":"p-విలువ {p} ≥ α = {a}: H₀ తిరస్కరించలేం. లాభం యాదృచ్ఛిక మార్పు కావచ్చు.",
  "t3":"అడుగు: p-విలువకు మాటల్లో అర్థం ఏమిటి? (H₀ నిజమైతే కనీసం ఇంత తీవ్ర నమూనా వచ్చే సంభావ్యత. H₀ నిజమయ్యే సంభావ్యత కాదు.)",
  "t5.z":"షరతులు: యాదృచ్ఛిక నమూనా, n అన్ని త్రోల్లో గరిష్ఠం 10 %, np₀ ≥ 10, n(1 − p₀) ≥ 10. రెండు అనుపాతాలకు SE లో కలిపిన p̂ వాడతాం.",
  "t5.t":"షరతులు: యాదృచ్ఛిక నమూనా; దత్తాంశం దాదాపు సాధారణం లేదా n ≥ 30. స్వేచ్ఛా పరిమాణం n − 1 తో t. రెండు స్వతంత్ర నమూనాలకు SE = √(s₁² ÷ n₁ + s₂² ÷ n₂).",
  "t4":"మొదటి రకం దోషం: నిజమైన H₀ ని తిరస్కరించడం (సంభావ్యత α). రెండో రకం దోషం: తప్పు H₀ ని తిరస్కరించకపోవడం (సంభావ్యత β). సామర్థ్యం = 1 − β, నిజ ప్రభావాన్ని పట్టుకునే సంభావ్యత.",
  "t6":"చాలా వర్గాల్లో లెక్కలా (కంటి రంగు, రక్త వర్గం, జన్యు సంకరణాలు)? కై-వర్గ పరీక్ష వాడు: అవే దశలు, గణాంకం → p-విలువ → నిర్ణయం.",
  "t1.seeds":"H₀: సగటు పెరుగుదల {h} cm, కానీ ఎరువు నిజంగా {o} cm ఇస్తుంది. n = {n}, α = {a} % తో పరీక్ష దీనిని {pw} % సామర్థ్యంతో పట్టుకుంటుంది; {b} % సార్లు తప్పిపోతుంది (రెండో రకం).",
  "t2.seeds":"గులాబీ ప్రాంతం: H₀ కింద కూడా దురదృష్టం వల్ల తిరస్కరిస్తాం (మొదటి రకం దోషం, పరిమాణం α). నారింజ ప్రాంతం: నిజం కింద తిరస్కరించం (రెండో రకం దోషం, β).",
  "t3.seeds":"అడుగు: n పెంచు. సామర్థ్యం ఎందుకు పెరుగుతుంది? (SE = s ÷ √n తగ్గుతుంది, రెండు వక్రాలు తక్కువగా కలుస్తాయి.)",
  "q1.ft":"బోర్డుపై: ఆటగాడు {h} % ఫ్రీ త్రోలు అని వాదిస్తుంది. {n} త్రోల్లో {o} % సఫలం. α = {a} వద్ద H₀: p = {h} %, ప్రత్యామ్నాయం Hₐ: p {T} {h} % పరీక్షించు.",
  "q1.juice":"బోర్డుపై: లేబుల్ {h} mL; {n} సీసాల x̄ = {o} mL, s = {s} mL. α = {a} వద్ద Hₐ: μ {T} {h} పరీక్షించు.",
  "q1.tutor":"బోర్డుపై: {n} విద్యార్థులు, సగటు లాభం x̄_d = {o}, s_d = {s}. α = {a} వద్ద H₀: μ_d = {h}, ప్రత్యామ్నాయం Hₐ: μ_d {T} {h} పరీక్షించు.",
  "q1.seeds":"బోర్డుపై: H₀: μ = {h} cm, నిజ μ = {o} cm, s = {s} cm, n = {n}, α = {a}. పరీక్ష సామర్థ్యం కనుగొను.",
  "s.pv":"p-విలువ = {p}; α = {a} తో పోల్చు","s.cut":"x̄ {c} దాటితే H₀ తిరస్కరించు","s.pw":"సామర్థ్యం = నిజ μ వద్ద x̄ హద్దు దాటే సంభావ్యత = {pw} %",
  "a.rej":"p-విలువ {p}: H₀ తిరస్కరించు","a.keep":"p-విలువ {p}: H₀ తిరస్కరించలేం","a.pw":"సామర్థ్యం ≈ {pw} %, β ≈ {b} %",
  "q2":"ఒక సంస్థ {p} % వినియోగదారులు సంతృప్తిగా ఉన్నారంటుంది. {n} యాదృచ్ఛిక నమూనాలో {x} సంతృప్తి. α = 0.05 వద్ద H₀, ప్రత్యామ్నాయం Hₐ: p ≠ {p} % పరీక్షించు.",
  "q3.0":"ఒక కోచ్ H₀ పరీక్షిస్తాడు: కొత్త అభ్యాసం సహాయపడదు. నిజంగా సహాయపడదు, కానీ పరీక్ష H₀ ని తిరస్కరిస్తుంది. ఏ దోషం?",
  "q3.1":"ఒక కర్మాగారం H₀ పరీక్షిస్తుంది: యంత్రం సరిగా నింపుతోంది. సరిగానే నింపుతోంది, కానీ పరీక్ష కాదంటుంది. ఏ దోషం?",
  "q3.2":"ఒక వైద్య పరీక్ష H₀ ఊహిస్తుంది: సమస్య లేదు. సమస్య ఉంది, కానీ పరీక్ష H₀ ని తిరస్కరించదు. ఏ దోషం?",
  "q3.3":"ఒక పాఠశాల H₀ పరీక్షిస్తుంది: కొత్త సమయపట్టిక తేడా చేయదు. అది నిజంగా సహాయపడుతుంది, కానీ పరీక్ష H₀ ని తిరస్కరించదు. ఏ దోషం?",
  "s3a":"మొదటి రకం: H₀ నిజం, కానీ తిరస్కరిస్తాం.","s3b":"రెండో రకం: H₀ తప్పు, కానీ తిరస్కరించం.","a3.1":"మొదటి రకం దోషం","a3.2":"రెండో రకం దోషం",
  "q4":"H₀: μ = {m}. {n} యాదృచ్ఛిక నమూనా x̄ = {x}, s = {s} ఇస్తుంది. α = 0.05 వద్ద Hₐ: μ ≠ {m} పరీక్షించు.","s4":"క్రాంతిక t* (రెండు వైపులా, 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: H₀ తిరస్కరించు","a4k":"t = {t}, |t| ≤ {c}: H₀ తిరస్కరించలేం",
  "q5":"రెండు ప్రకటనలను {n} మంది విద్యార్థుల రెండు యాదృచ్ఛిక సమూహాలపై ప్రయత్నించారు: {a} %, {b} % పేర్లు నమోదు చేశారు. H₀: p₁ = p₂ పరీక్షించు (రెండు అనుపాతాల z పరీక్ష, α = 0.05).",
  "a5r":"z = {z}, |z| > 1.96: H₀ తిరస్కరించు","a5k":"z = {z}, |z| ≤ 1.96: H₀ తిరస్కరించలేం",
  "q6.n":"నమూనా పరిమాణం రెట్టింపు చేశారు. పరీక్ష సామర్థ్యం ఏమవుతుంది?","q6.a":"α ని 0.01 నుంచి 0.05 కి పెంచారు. సామర్థ్యం ఏమవుతుంది?","q6.d":"నిజ ప్రభావం పెద్దది. సామర్థ్యం ఏమవుతుంది?",
  "s6.n":"పెద్ద n → చిన్న SE → వక్రాలు తక్కువగా కలుస్తాయి","s6.a":"పెద్ద α → పెద్ద తిరస్కరణ ప్రాంతం (కానీ మొదటి రకం దోషాలు ఎక్కువ)","s6.d":"పెద్ద ప్రభావం → నిజ వక్రం H₀ కి దూరం","s6b":"కాబట్టి తప్పు H₀ ఎక్కువసార్లు తిరస్కరించబడుతుంది","a6":"సామర్థ్యం పెరుగుతుంది"
 },
 ta:{
   "sw.pvSmall":"0.0001 ஐ விடக் குறைவு","sw.seeds":"பழைய விதைகள் சராசரியாக {h} cm வளர்கின்றன. ஒரு புதிய உரம் உண்மையில் அவற்றை {o} cm வளர்க்கிறது. நாம் கவனிக்கிறோமா என்று பார்க்க {n} செடிகளைச் சோதிக்கிறோம்.","sw.errs":"ஒரு சோதனை இரண்டு வழிகளில் தவறலாம்: வேலை செய்யாதபோது \"வேலை செய்கிறது!\" என்று கத்துவது (<b>முதல் வகை</b>, வாய்ப்பு {al} %), அல்லது உண்மையான மாற்றத்தைத் தவறவிடுவது (<b>இரண்டாம் வகை</b>).","sw.power":"<b>திறன்</b> என்பது சோதனை உண்மையான மாற்றத்தைப் பிடிக்கும் வாய்ப்பு. இங்கு திறன் = <b>{pw} %</b>, எனவே {b} % முறை அதைத் தவறவிடுகிறது.","sw.good":"இது நல்ல திறன் (80 % அல்லது அதற்கு மேல்).","sw.low":"இது குறைந்த திறன். பெரிய மாதிரி அல்லது பெரிய உண்மையான மாற்றம் உதவும்.","sw.trySeeds":"முயன்று பார்: மாதிரி அளவு n ஐக் கூட்டு; இரண்டு வளைவுகளும் விலகும்போது பெட்டியில் திறன் எண் வளர்வதைப் பார்.","sw.cl.tut0":"தனிப்பயிற்சியால் எந்தப் பயனும் இல்லை (ஆதாயம் 0)","sw.cl.tutGain":"சராசரி ஆதாயம் {h}","sw.ex.freethrow":"ஒரு வீராங்கனை தான் ஃப்ரீ த்ரோக்களில் {h} அடிப்பதாகச் சொல்கிறார். {n} ஷாட்களில் அவர் {o} அடிக்கிறார்.","sw.ex.juice":"பழச்சாறு பாட்டில்களில் {h} என்று உள்ளது. நாம் {n} பாட்டில்களை அளக்கிறோம்: சராசரி {o}.","sw.ex.tutor":"{n} மாணவர்கள் தனிப்பயிற்சி பெறுகிறார்கள். அவர்களின் மதிப்பெண்கள் சராசரியாக {o} கூடுகின்றன.","sw.q0":"\"{claim}\" என்ற கூற்று இன்னும் நம்பத்தக்கதா, அல்லது உண்மை மதிப்பு அதிலிருந்து வேறுபட்டதா?","sw.q1":"\"{claim}\" என்ற கூற்று இன்னும் நம்பத்தக்கதா, அல்லது உண்மை மதிப்பு அதைவிட அதிகமா?","sw.q2":"\"{claim}\" என்ற கூற்று இன்னும் நம்பத்தக்கதா, அல்லது உண்மை மதிப்பு அதைவிடக் குறைவா?","sw.pretend":"நாம் <b>கூற்று உண்மை என்று வைத்துக்கொண்டு</b> கேட்கிறோம்: நம் முடிவு எவ்வளவு வியப்பானது? மிக வியப்பான முடிவு என்றால் கூற்று பெரும்பாலும் தவறு.","sw.resFrom":"நம் முடிவு கூற்றிலிருந்து {se} \"திட்டப் பிழைகள்\" (வழக்கமான தள்ளாட்டங்கள்) தொலைவில் உள்ளது. குறைந்தது இவ்வளவு வியப்பான முடிவு வரும் வாய்ப்பே <b>p-மதிப்பு</b>: {pv}.","sw.resAbove":"நம் முடிவு கூற்றைவிட {se} \"திட்டப் பிழைகள்\" (வழக்கமான தள்ளாட்டங்கள்) மேலே உள்ளது. குறைந்தது இவ்வளவு வியப்பான முடிவு வரும் வாய்ப்பே <b>p-மதிப்பு</b>: {pv}.","sw.resBelow":"நம் முடிவு கூற்றைவிட {se} \"திட்டப் பிழைகள்\" (வழக்கமான தள்ளாட்டங்கள்) கீழே உள்ளது. குறைந்தது இவ்வளவு வியப்பான முடிவு வரும் வாய்ப்பே <b>p-மதிப்பு</b>: {pv}.","sw.rej":"p-மதிப்பு {pv}, நம் வரம்பு {a} ஐ விடச் சிறியது, எனவே நாம் <b>கூற்றை நிராகரிக்கிறோம்</b>: சான்று வலுவானது.","sw.keep":"p-மதிப்பு {pv}, நம் வரம்பு {a} ஐ விடச் சிறியதல்ல, எனவே நாம் <b>கூற்றை வைத்துக்கொள்கிறோம்</b>: முடிவு எளிதில் அதிர்ஷ்டமாக இருக்கலாம். (அது கூற்றை உண்மை என நிரூபிக்கவில்லை.)","sw.try":"முயன்று பார்: மாதிரி அளவு n ஐப் பெரிதாக்கி, சிவப்பு {m} குறி வாலுக்குள் மேலும் செல்வதைப் பார்.",
  "name":"முக்கியத்துவச் சோதனைகள்: p-மதிப்பு, பிழைகள், திறன்",
  "fsub":"H₀ 'மாற்றம் இல்லை' என்ற கூற்று; Hₐ நாம் தேடுவது. H₀ ஐ உண்மை எனக் கொண்டு மாதிரி எவ்வளவு அசாதாரணம் எனக் காண் (p-மதிப்பு); p-மதிப்பு < α எனில் H₀ நிராகரி",
  "idea":"முக்கியத்துவச் சோதனை கேட்கிறது: கூற்று H₀ உண்மையானால் நம் மாதிரி எவ்வளவு வியப்பானது? சோதனைப் புள்ளியியல் கூற்றிலிருந்து எத்தனை திட்டப் பிழைகள் எனக் கணக்கிடும்; H₀ உண்மையாக இருக்கும்போது குறைந்தது அவ்வளவு தீவிர விளைவு வரும் நிகழ்தகவே p-மதிப்பு. சிறிய p-மதிப்பு (α க்குக் கீழ்) H₀ க்கு எதிரான சான்று. சோதனை இரண்டு வகையில் தவறலாம்: முதல் வகை, இரண்டாம் வகைப் பிழைகள்.",
  "p.A":"முக்கியத்துவ நிலை α","p.T":"மாற்று Hₐ","p.n":"மாதிரி அளவு n","p.h":"H₀ இல் மதிப்பு","p.o":"மாதிரி விளைவு (p̂ % அல்லது x̄)","p.s":"மாதிரி திட்ட விலக்கம் s",
  "ex.freethrow":"🏀 தண்டனை எறிதல் கூற்று (விகிதம்)","ex.juice":"🧃 பழச்சாறு புட்டி நிரப்பல் (t சோதனை)","ex.tutor":"📚 தனிப்பயிற்சி முன்னேற்றம் (இணை t)","ex.seeds":"🌱 பிழைகளும் திறனும்",
  "v.p":"p-மதிப்பு","v.dec":"முடிவு","v.pw":"திறன்",
  "c.rej":"H₀ நிராகரி ✔","c.keep":"H₀ ஐ நிராகரிக்க இயலாது","c.crit":"மாறுநிலை","c.zcurve":"திட்ட இயல்நிலை வளைவரை (H₀ உண்மையானால்)","c.tcurve":"t வளைவரை, கட்டின்மை அளவு = {df} (H₀ உண்மையானால்)","c.area":"நிழலிட்ட பரப்பு = p-மதிப்பு",
  "c.truth":"உண்மை","c.t1":"முதல் வகைப் பிழை","c.t2":"இரண்டாம் வகைப் பிழை","c.more":"திறன் ↑: பெரிய n, பெரிய α, பெரிய விளைவு",
  "t1.freethrow":"வீராங்கனை {h} % எனக் கூறுகிறார், ஆனால் {n} எறிதல்களில் {o} % வெற்றி. கூற்று உண்மையானால் z = {st}: p-மதிப்பு {p}.",
  "t1.juice":"புட்டிகளில் {h} mL என உள்ளது. {n} மாதிரியில் x̄ = {o} mL. நிரப்பல் உண்மையில் {h} mL ஆனால் t = {st}, கட்டின்மை அளவு {df}; p-மதிப்பு = {p}.",
  "t1.tutor":"{n} மாணவர்களில் ஒவ்வொருவருக்கும் முன்னேற்றம் (பின் − முன்). சராசரி முன்னேற்றம் {o}; பயிற்சி எதுவும் செய்யாவிட்டால் (μ_d = 0), t = {st}, p-மதிப்பு = {p}.",
  "t2rej.freethrow":"p-மதிப்பு {p} < α = {a}: H₀ நிராகரி. உண்மை வீதம் கூற்றைவிடக் குறைவு என்பதற்கு வலுவான சான்று உண்டு.","t2keep.freethrow":"p-மதிப்பு {p} ≥ α = {a}: H₀ ஐ நிராகரிக்க இயலாது. இத்தகைய விளைவு வாய்ப்பால் எளிதில் வரலாம்; கூற்று நிற்கிறது (நிரூபிக்கப்படவில்லை).",
  "t2rej.juice":"p-மதிப்பு {p} < α = {a}: H₀ நிராகரி. சராசரி நிரப்பல் குறிப்பிலிருந்து வேறுபடுகிறது; தொழிற்சாலை இயந்திரத்தைச் சோதிக்க வேண்டும்.","t2keep.juice":"p-மதிப்பு {p} ≥ α = {a}: H₀ ஐ நிராகரிக்க இயலாது. மாதிரி {h} mL சராசரியுடன் பொருந்துகிறது.",
  "t2rej.tutor":"p-மதிப்பு {p} < α = {a}: H₀ நிராகரி. தனிப்பயிற்சி சராசரி மதிப்பெண்ணை உயர்த்துகிறது என்பதற்கு வலுவான சான்று.","t2keep.tutor":"p-மதிப்பு {p} ≥ α = {a}: H₀ ஐ நிராகரிக்க இயலாது. முன்னேற்றம் வாய்ப்பு மாறுபாடாக இருக்கலாம்.",
  "t3":"கேள்: p-மதிப்பின் பொருள் சொற்களில் என்ன? (H₀ உண்மையானால் குறைந்தது இவ்வளவு தீவிர மாதிரி கிடைக்கும் நிகழ்தகவு. H₀ உண்மையாக இருக்கும் நிகழ்தகவு அல்ல.)",
  "t5.z":"நிபந்தனைகள்: சமவாய்ப்பு மாதிரி, n எல்லா எறிதல்களின் 10 % க்குள், np₀ ≥ 10, n(1 − p₀) ≥ 10. இரு விகிதங்களுக்கு SE இல் இணைத்த p̂ பயன்படும்.",
  "t5.t":"நிபந்தனைகள்: சமவாய்ப்பு மாதிரி; தரவு ஏறக்குறைய இயல்நிலை அல்லது n ≥ 30. கட்டின்மை அளவு n − 1 உடன் t. இரு சார்பற்ற மாதிரிகளுக்கு SE = √(s₁² ÷ n₁ + s₂² ÷ n₂).",
  "t4":"முதல் வகைப் பிழை: உண்மையான H₀ ஐ நிராகரித்தல் (நிகழ்தகவு α). இரண்டாம் வகைப் பிழை: தவறான H₀ ஐ நிராகரிக்காமை (நிகழ்தகவு β). திறன் = 1 − β, உண்மையான விளைவைப் பிடிக்கும் நிகழ்தகவு.",
  "t6":"பல வகைகளில் எண்ணிக்கைகளா (கண் நிறம், இரத்த வகை, மரபியல் கலப்புகள்)? கை-வர்க்கச் சோதனையைப் பயன்படுத்து: அதே படிகள், புள்ளியியல் → p-மதிப்பு → முடிவு.",
  "t1.seeds":"H₀: சராசரி வளர்ச்சி {h} cm, ஆனால் உரம் உண்மையில் {o} cm தருகிறது. n = {n}, α = {a} % இல் சோதனை இதை {pw} % திறனுடன் பிடிக்கும்; {b} % முறை தவறவிடும் (இரண்டாம் வகை).",
  "t2.seeds":"இளஞ்சிவப்புப் பரப்பு: H₀ இன் கீழும் துரதிருஷ்டத்தால் நிராகரிப்போம் (முதல் வகைப் பிழை, அளவு α). ஆரஞ்சுப் பரப்பு: உண்மையின் கீழ் நிராகரிக்க மாட்டோம் (இரண்டாம் வகைப் பிழை, β).",
  "t3.seeds":"கேள்: n ஐக் கூட்டு. திறன் ஏன் கூடுகிறது? (SE = s ÷ √n குறைகிறது; இரு வளைவரைகளும் குறைவாக மேற்பொருந்தும்.)",
  "q1.ft":"பலகையில்: வீராங்கனை {h} % தண்டனை எறிதல் எனக் கூறுகிறார். {n} எறிதல்களில் {o} % வெற்றி. α = {a} இல் H₀: p = {h} % எதிர் Hₐ: p {T} {h} % சோதி.",
  "q1.juice":"பலகையில்: குறிப்பு {h} mL; {n} புட்டிகளில் x̄ = {o} mL, s = {s} mL. α = {a} இல் Hₐ: μ {T} {h} சோதி.",
  "q1.tutor":"பலகையில்: {n} மாணவர்கள், சராசரி முன்னேற்றம் x̄_d = {o}, s_d = {s}. α = {a} இல் H₀: μ_d = {h} எதிர் Hₐ: μ_d {T} {h} சோதி.",
  "q1.seeds":"பலகையில்: H₀: μ = {h} cm, உண்மை μ = {o} cm, s = {s} cm, n = {n}, α = {a}. சோதனையின் திறனைக் காண்க.",
  "s.pv":"p-மதிப்பு = {p}; α = {a} உடன் ஒப்பிடு","s.cut":"x̄ {c} ஐத் தாண்டினால் H₀ நிராகரி","s.pw":"திறன் = உண்மை μ இல் x̄ எல்லையைத் தாண்டும் நிகழ்தகவு = {pw} %",
  "a.rej":"p-மதிப்பு {p}: H₀ நிராகரி","a.keep":"p-மதிப்பு {p}: H₀ ஐ நிராகரிக்க இயலாது","a.pw":"திறன் ≈ {pw} %, β ≈ {b} %",
  "q2":"ஒரு நிறுவனம் {p} % வாடிக்கையாளர்கள் திருப்தி என்கிறது. {n} பேர் சமவாய்ப்பு மாதிரியில் {x} பேர் திருப்தி. α = 0.05 இல் H₀ எதிர் Hₐ: p ≠ {p} % சோதி.",
  "q3.0":"ஒரு பயிற்சியாளர் H₀ சோதிக்கிறார்: புதிய பயிற்சி உதவாது. உண்மையில் உதவாது, ஆனால் சோதனை H₀ ஐ நிராகரிக்கிறது. எந்தப் பிழை?",
  "q3.1":"ஒரு தொழிற்சாலை H₀ சோதிக்கிறது: இயந்திரம் சரியாக நிரப்புகிறது. சரியாகவே நிரப்புகிறது, ஆனால் சோதனை இல்லை என்கிறது. எந்தப் பிழை?",
  "q3.2":"ஒரு மருத்துவச் சோதனை H₀ எனக் கொள்கிறது: பிரச்சினை இல்லை. பிரச்சினை உள்ளது, ஆனால் சோதனை H₀ ஐ நிராகரிக்கவில்லை. எந்தப் பிழை?",
  "q3.3":"ஒரு பள்ளி H₀ சோதிக்கிறது: புதிய கால அட்டவணை மாற்றம் தராது. அது உண்மையில் உதவுகிறது, ஆனால் சோதனை H₀ ஐ நிராகரிக்கவில்லை. எந்தப் பிழை?",
  "s3a":"முதல் வகை: H₀ உண்மை, ஆனால் நிராகரிக்கிறோம்.","s3b":"இரண்டாம் வகை: H₀ தவறு, ஆனால் நிராகரிக்கவில்லை.","a3.1":"முதல் வகைப் பிழை","a3.2":"இரண்டாம் வகைப் பிழை",
  "q4":"H₀: μ = {m}. {n} சமவாய்ப்பு மாதிரி x̄ = {x}, s = {s} தருகிறது. α = 0.05 இல் Hₐ: μ ≠ {m} சோதி.","s4":"மாறுநிலை t* (இருபக்கம், 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: H₀ நிராகரி","a4k":"t = {t}, |t| ≤ {c}: H₀ ஐ நிராகரிக்க இயலாது",
  "q5":"இரண்டு அறிவிப்புகள் {n} மாணவர்களின் இரு சமவாய்ப்புக் குழுக்களில் சோதிக்கப்பட்டன: {a} %, {b} % பதிவு செய்தனர். H₀: p₁ = p₂ சோதி (இரு-விகித z சோதனை, α = 0.05).",
  "a5r":"z = {z}, |z| > 1.96: H₀ நிராகரி","a5k":"z = {z}, |z| ≤ 1.96: H₀ ஐ நிராகரிக்க இயலாது",
  "q6.n":"மாதிரி அளவு இருமடங்காக்கப்பட்டது. சோதனையின் திறனுக்கு என்ன ஆகும்?","q6.a":"α 0.01 இலிருந்து 0.05 ஆக உயர்த்தப்பட்டது. திறனுக்கு என்ன ஆகும்?","q6.d":"உண்மை விளைவு பெரியது. திறனுக்கு என்ன ஆகும்?",
  "s6.n":"பெரிய n → சிறிய SE → வளைவரைகள் குறைவாக மேற்பொருந்தும்","s6.a":"பெரிய α → பெரிய நிராகரிப்புப் பகுதி (ஆனால் முதல் வகைப் பிழைகள் அதிகம்)","s6.d":"பெரிய விளைவு → உண்மை வளைவரை H₀ இலிருந்து தொலைவில்","s6b":"எனவே தவறான H₀ அடிக்கடி நிராகரிக்கப்படும்","a6":"திறன் கூடும்"
 },
 kn:{
   "sw.pvSmall":"0.0001 ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.seeds":"ಹಳೆಯ ಬೀಜಗಳು ಸರಾಸರಿ {h} cm ಬೆಳೆಯುತ್ತವೆ. ಹೊಸ ಗೊಬ್ಬರ ನಿಜವಾಗಿ ಅವನ್ನು {o} cm ಬೆಳೆಸುತ್ತದೆ. ನಾವು ಗಮನಿಸುತ್ತೇವೆಯೇ ಎಂದು ನೋಡಲು {n} ಗಿಡಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.errs":"ಪರೀಕ್ಷೆ ಎರಡು ರೀತಿಯಲ್ಲಿ ತಪ್ಪಾಗಬಹುದು: ಕೆಲಸ ಮಾಡದಿದ್ದಾಗ \"ಕೆಲಸ ಮಾಡುತ್ತದೆ!\" ಎಂದು ಕೂಗುವುದು (<b>ಮೊದಲ ಬಗೆ</b>, ಸಂಭವನೀಯತೆ {al} %), ಅಥವಾ ನಿಜವಾದ ಬದಲಾವಣೆಯನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳುವುದು (<b>ಎರಡನೇ ಬಗೆ</b>).","sw.power":"<b>ಶಕ್ತಿ</b> ಎಂದರೆ ಪರೀಕ್ಷೆ ನಿಜವಾದ ಬದಲಾವಣೆಯನ್ನು ಹಿಡಿಯುವ ಸಂಭವನೀಯತೆ. ಇಲ್ಲಿ ಶಕ್ತಿ = <b>{pw} %</b>, ಆದ್ದರಿಂದ {b} % ಬಾರಿ ಅದನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತದೆ.","sw.good":"ಇದು ಒಳ್ಳೆಯ ಶಕ್ತಿ (80 % ಅಥವಾ ಹೆಚ್ಚು).","sw.low":"ಇದು ಕಡಿಮೆ ಶಕ್ತಿ. ದೊಡ್ಡ ಮಾದರಿ ಅಥವಾ ದೊಡ್ಡ ನಿಜವಾದ ಬದಲಾವಣೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.","sw.trySeeds":"ಪ್ರಯತ್ನಿಸಿ: ಮಾದರಿ ಗಾತ್ರ n ಹೆಚ್ಚಿಸಿ; ಎರಡು ವಕ್ರಗಳು ದೂರವಾದಂತೆ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಶಕ್ತಿಯ ಸಂಖ್ಯೆ ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.","sw.cl.tut0":"ಟ್ಯೂಷನ್‌ನಿಂದ ಏನೂ ಆಗುವುದಿಲ್ಲ (ಲಾಭ 0)","sw.cl.tutGain":"ಸರಾಸರಿ ಲಾಭ {h}","sw.ex.freethrow":"ಒಬ್ಬ ಆಟಗಾರ್ತಿ ತಾನು ಫ್ರೀ ಥ್ರೋಗಳಲ್ಲಿ {h} ಹಾಕುತ್ತೇನೆ ಎನ್ನುತ್ತಾಳೆ. {n} ಶಾಟ್‌ಗಳಲ್ಲಿ ಅವಳು {o} ಹಾಕುತ್ತಾಳೆ.","sw.ex.juice":"ಜ್ಯೂಸ್ ಬಾಟಲಿಗಳ ಮೇಲೆ {h} ಎಂದಿದೆ. ನಾವು {n} ಬಾಟಲಿಗಳನ್ನು ಅಳೆಯುತ್ತೇವೆ: ಸರಾಸರಿ {o}.","sw.ex.tutor":"{n} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಟ್ಯೂಷನ್ ಸಿಗುತ್ತದೆ. ಅವರ ಅಂಕಗಳು ಸರಾಸರಿ {o} ಹೆಚ್ಚುತ್ತವೆ.","sw.q0":"\"{claim}\" ಎಂಬ ಹೇಳಿಕೆ ಇನ್ನೂ ನಂಬಲರ್ಹವೇ, ಅಥವಾ ನಿಜವಾದ ಮೌಲ್ಯ ಅದಕ್ಕಿಂತ ಬೇರೆಯೇ?","sw.q1":"\"{claim}\" ಎಂಬ ಹೇಳಿಕೆ ಇನ್ನೂ ನಂಬಲರ್ಹವೇ, ಅಥವಾ ನಿಜವಾದ ಮೌಲ್ಯ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚೇ?","sw.q2":"\"{claim}\" ಎಂಬ ಹೇಳಿಕೆ ಇನ್ನೂ ನಂಬಲರ್ಹವೇ, ಅಥವಾ ನಿಜವಾದ ಮೌಲ್ಯ ಅದಕ್ಕಿಂತ ಕಡಿಮೆಯೇ?","sw.pretend":"ನಾವು <b>ಹೇಳಿಕೆ ನಿಜ ಎಂದು ಭಾವಿಸಿ</b> ಕೇಳುತ್ತೇವೆ: ನಮ್ಮ ಫಲಿತಾಂಶ ಎಷ್ಟು ಅಚ್ಚರಿಯದು? ತುಂಬಾ ಅಚ್ಚರಿಯ ಫಲಿತಾಂಶ ಎಂದರೆ ಹೇಳಿಕೆ ಬಹುಶಃ ತಪ್ಪು.","sw.resFrom":"ನಮ್ಮ ಫಲಿತಾಂಶ ಹೇಳಿಕೆಯಿಂದ {se} \"ಪ್ರಮಾಣಿತ ದೋಷಗಳು\" (ಸಾಮಾನ್ಯ ಏರಿಳಿತಗಳು) ದೂರದಲ್ಲಿದೆ. ಕನಿಷ್ಠ ಇಷ್ಟು ಅಚ್ಚರಿಯ ಫಲಿತಾಂಶ ಬರುವ ಸಂಭವನೀಯತೆಯೇ <b>p-ಮೌಲ್ಯ</b>: {pv}.","sw.resAbove":"ನಮ್ಮ ಫಲಿತಾಂಶ ಹೇಳಿಕೆಗಿಂತ {se} \"ಪ್ರಮಾಣಿತ ದೋಷಗಳು\" (ಸಾಮಾನ್ಯ ಏರಿಳಿತಗಳು) ಮೇಲಿದೆ. ಕನಿಷ್ಠ ಇಷ್ಟು ಅಚ್ಚರಿಯ ಫಲಿತಾಂಶ ಬರುವ ಸಂಭವನೀಯತೆಯೇ <b>p-ಮೌಲ್ಯ</b>: {pv}.","sw.resBelow":"ನಮ್ಮ ಫಲಿತಾಂಶ ಹೇಳಿಕೆಗಿಂತ {se} \"ಪ್ರಮಾಣಿತ ದೋಷಗಳು\" (ಸಾಮಾನ್ಯ ಏರಿಳಿತಗಳು) ಕೆಳಗಿದೆ. ಕನಿಷ್ಠ ಇಷ್ಟು ಅಚ್ಚರಿಯ ಫಲಿತಾಂಶ ಬರುವ ಸಂಭವನೀಯತೆಯೇ <b>p-ಮೌಲ್ಯ</b>: {pv}.","sw.rej":"p-ಮೌಲ್ಯ {pv}, ನಮ್ಮ ಮಿತಿ {a} ಕ್ಕಿಂತ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ನಾವು <b>ಹೇಳಿಕೆಯನ್ನು ತಿರಸ್ಕರಿಸುತ್ತೇವೆ</b>: ಸಾಕ್ಷ್ಯ ಬಲವಾಗಿದೆ.","sw.keep":"p-ಮೌಲ್ಯ {pv}, ನಮ್ಮ ಮಿತಿ {a} ಕ್ಕಿಂತ ಚಿಕ್ಕದಲ್ಲ, ಆದ್ದರಿಂದ ನಾವು <b>ಹೇಳಿಕೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತೇವೆ</b>: ಫಲಿತಾಂಶ ಸುಲಭವಾಗಿ ಅದೃಷ್ಟವಾಗಿರಬಹುದು. (ಅದು ಹೇಳಿಕೆ ನಿಜ ಎಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ.)","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಮಾದರಿ ಗಾತ್ರ n ದೊಡ್ಡದು ಮಾಡಿ, ಕೆಂಪು {m} ಗುರುತು ಬಾಲದೊಳಗೆ ಇನ್ನಷ್ಟು ಹೋಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಮಹತ್ವ ಪರೀಕ್ಷೆಗಳು: p-ಮೌಲ್ಯ, ದೋಷಗಳು, ಶಕ್ತಿ",
  "fsub":"H₀ 'ಬದಲಾವಣೆ ಇಲ್ಲ' ಎಂಬ ಹೇಳಿಕೆ; Hₐ ನಾವು ಹುಡುಕುವುದು. H₀ ನಿಜವೆಂದು ಭಾವಿಸಿ ಮಾದರಿ ಎಷ್ಟು ಅಸಾಮಾನ್ಯ ಎಂದು ನೋಡು (p-ಮೌಲ್ಯ); p-ಮೌಲ್ಯ < α ಆದರೆ H₀ ತಿರಸ್ಕರಿಸು",
  "idea":"ಮಹತ್ವ ಪರೀಕ್ಷೆ ಕೇಳುತ್ತದೆ: ಹೇಳಿಕೆ H₀ ನಿಜವಾಗಿದ್ದರೆ ನಮ್ಮ ಮಾದರಿ ಎಷ್ಟು ಅಚ್ಚರಿಯದು? ಪರೀಕ್ಷಾ ಅಂಕಿಅಂಶ ಹೇಳಿಕೆಯಿಂದ ಎಷ್ಟು ಪ್ರಮಾಣಿತ ದೋಷ ದೂರ ಎಂದು ಎಣಿಸುತ್ತದೆ; H₀ ನಿಜವಾಗಿರುವಾಗ ಕನಿಷ್ಠ ಅಷ್ಟು ತೀವ್ರ ಫಲಿತಾಂಶ ಬರುವ ಸಂಭವನೀಯತೆಯೇ p-ಮೌಲ್ಯ. ಚಿಕ್ಕ p-ಮೌಲ್ಯ (α ಗಿಂತ ಕಡಿಮೆ) H₀ ವಿರುದ್ಧ ಸಾಕ್ಷ್ಯ. ಪರೀಕ್ಷೆ ಎರಡು ರೀತಿಯಲ್ಲಿ ತಪ್ಪಬಹುದು: ಮೊದಲ ಬಗೆ ಮತ್ತು ಎರಡನೇ ಬಗೆಯ ದೋಷ.",
  "p.A":"ಮಹತ್ವ ಮಟ್ಟ α","p.T":"ಪರ್ಯಾಯ Hₐ","p.n":"ಮಾದರಿ ಗಾತ್ರ n","p.h":"H₀ ದಲ್ಲಿನ ಮೌಲ್ಯ","p.o":"ಮಾದರಿ ಫಲಿತಾಂಶ (p̂ % ಅಥವಾ x̄)","p.s":"ಮಾದರಿ ಪ್ರಮಾಣಿತ ವಿಚಲನ s",
  "ex.freethrow":"🏀 ಫ್ರೀ ಥ್ರೋ ಹೇಳಿಕೆ (ಅನುಪಾತ)","ex.juice":"🧃 ಜ್ಯೂಸ್ ಬಾಟಲಿ ತುಂಬುವಿಕೆ (t ಪರೀಕ್ಷೆ)","ex.tutor":"📚 ಮನೆಪಾಠದ ಲಾಭ (ಜೋಡಿ t)","ex.seeds":"🌱 ದೋಷಗಳು ಮತ್ತು ಶಕ್ತಿ",
  "v.p":"p-ಮೌಲ್ಯ","v.dec":"ನಿರ್ಧಾರ","v.pw":"ಶಕ್ತಿ",
  "c.rej":"H₀ ತಿರಸ್ಕರಿಸು ✔","c.keep":"H₀ ತಿರಸ್ಕರಿಸಲಾಗದು","c.crit":"ನಿರ್ಣಾಯಕ","c.zcurve":"ಪ್ರಮಾಣಿತ ಸಾಮಾನ್ಯ ವಕ್ರ (H₀ ನಿಜವಾದರೆ)","c.tcurve":"t ವಕ್ರ, ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ = {df} (H₀ ನಿಜವಾದರೆ)","c.area":"ನೆರಳಿನ ವಿಸ್ತೀರ್ಣ = p-ಮೌಲ್ಯ",
  "c.truth":"ನಿಜ","c.t1":"ಮೊದಲ ಬಗೆಯ ದೋಷ","c.t2":"ಎರಡನೇ ಬಗೆಯ ದೋಷ","c.more":"ಶಕ್ತಿ ↑: ದೊಡ್ಡ n, ದೊಡ್ಡ α, ದೊಡ್ಡ ಪರಿಣಾಮ",
  "t1.freethrow":"ಆಟಗಾರ್ತಿ {h} % ಎಂದು ಹೇಳುತ್ತಾಳೆ ಆದರೆ {n} ಎಸೆತಗಳಲ್ಲಿ {o} % ಯಶಸ್ವಿ. ಹೇಳಿಕೆ ನಿಜವಾಗಿದ್ದರೆ z = {st}: p-ಮೌಲ್ಯ {p}.",
  "t1.juice":"ಬಾಟಲಿಗಳ ಮೇಲೆ {h} mL ಇದೆ. {n} ಮಾದರಿಯಲ್ಲಿ x̄ = {o} mL. ತುಂಬುವಿಕೆ ನಿಜವಾಗಿ {h} mL ಆಗಿದ್ದರೆ t = {st}, ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ {df}; p-ಮೌಲ್ಯ = {p}.",
  "t1.tutor":"{n} ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಲಾಭ (ನಂತರ − ಮೊದಲು). ಸರಾಸರಿ ಲಾಭ {o}; ಮನೆಪಾಠ ಏನೂ ಮಾಡದಿದ್ದರೆ (μ_d = 0), t = {st}, p-ಮೌಲ್ಯ = {p}.",
  "t2rej.freethrow":"p-ಮೌಲ್ಯ {p} < α = {a}: H₀ ತಿರಸ್ಕರಿಸು. ನಿಜ ದರ ಹೇಳಿಕೆಗಿಂತ ಕಡಿಮೆ ಎಂಬುದಕ್ಕೆ ಬಲವಾದ ಸಾಕ್ಷ್ಯವಿದೆ.","t2keep.freethrow":"p-ಮೌಲ್ಯ {p} ≥ α = {a}: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು. ಇಂತಹ ಫಲಿತಾಂಶ ಆಕಸ್ಮಿಕವಾಗಿ ಬರಬಹುದು; ಹೇಳಿಕೆ ಉಳಿಯುತ್ತದೆ (ಸಾಬೀತಾಗಿಲ್ಲ).",
  "t2rej.juice":"p-ಮೌಲ್ಯ {p} < α = {a}: H₀ ತಿರಸ್ಕರಿಸು. ಸರಾಸರಿ ತುಂಬುವಿಕೆ ಲೇಬಲ್‌ಗಿಂತ ಬೇರೆ; ಕಾರ್ಖಾನೆ ಯಂತ್ರ ಪರೀಕ್ಷಿಸಬೇಕು.","t2keep.juice":"p-ಮೌಲ್ಯ {p} ≥ α = {a}: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು. ಮಾದರಿ {h} mL ಸರಾಸರಿಗೆ ಹೊಂದುತ್ತದೆ.",
  "t2rej.tutor":"p-ಮೌಲ್ಯ {p} < α = {a}: H₀ ತಿರಸ್ಕರಿಸು. ಮನೆಪಾಠ ಸರಾಸರಿ ಅಂಕ ಹೆಚ್ಚಿಸುತ್ತದೆ ಎಂಬುದಕ್ಕೆ ಬಲವಾದ ಸಾಕ್ಷ್ಯ.","t2keep.tutor":"p-ಮೌಲ್ಯ {p} ≥ α = {a}: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು. ಲಾಭ ಆಕಸ್ಮಿಕ ವ್ಯತ್ಯಾಸವಿರಬಹುದು.",
  "t3":"ಕೇಳು: p-ಮೌಲ್ಯದ ಅರ್ಥ ಮಾತಿನಲ್ಲಿ ಏನು? (H₀ ನಿಜವಾದರೆ ಕನಿಷ್ಠ ಇಷ್ಟು ತೀವ್ರ ಮಾದರಿ ಸಿಗುವ ಸಂಭವನೀಯತೆ. H₀ ನಿಜವಾಗಿರುವ ಸಂಭವನೀಯತೆ ಅಲ್ಲ.)",
  "t5.z":"ಷರತ್ತುಗಳು: ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ, n ಎಲ್ಲ ಎಸೆತಗಳ ಗರಿಷ್ಠ 10 %, np₀ ≥ 10, n(1 − p₀) ≥ 10. ಎರಡು ಅನುಪಾತಗಳಿಗೆ SE ಯಲ್ಲಿ ಒಗ್ಗೂಡಿಸಿದ p̂ ಬಳಸುತ್ತೇವೆ.",
  "t5.t":"ಷರತ್ತುಗಳು: ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ; ದತ್ತಾಂಶ ಬಹುತೇಕ ಸಾಮಾನ್ಯ ಅಥವಾ n ≥ 30. ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ n − 1 ಜೊತೆ t. ಎರಡು ಸ್ವತಂತ್ರ ಮಾದರಿಗಳಿಗೆ SE = √(s₁² ÷ n₁ + s₂² ÷ n₂).",
  "t4":"ಮೊದಲ ಬಗೆಯ ದೋಷ: ನಿಜವಾದ H₀ ತಿರಸ್ಕರಿಸುವುದು (ಸಂಭವನೀಯತೆ α). ಎರಡನೇ ಬಗೆಯ ದೋಷ: ತಪ್ಪಾದ H₀ ತಿರಸ್ಕರಿಸದಿರುವುದು (ಸಂಭವನೀಯತೆ β). ಶಕ್ತಿ = 1 − β, ನಿಜ ಪರಿಣಾಮವನ್ನು ಹಿಡಿಯುವ ಸಂಭವನೀಯತೆ.",
  "t6":"ಅನೇಕ ವರ್ಗಗಳಲ್ಲಿ ಎಣಿಕೆಗಳೇ (ಕಣ್ಣಿನ ಬಣ್ಣ, ರಕ್ತದ ಗುಂಪು, ಆನುವಂಶಿಕ ಸಂಕರಣ)? ಕೈ-ವರ್ಗ ಪರೀಕ್ಷೆ ಬಳಸು: ಅದೇ ಹಂತಗಳು, ಅಂಕಿಅಂಶ → p-ಮೌಲ್ಯ → ನಿರ್ಧಾರ.",
  "t1.seeds":"H₀: ಸರಾಸರಿ ಬೆಳವಣಿಗೆ {h} cm, ಆದರೆ ಗೊಬ್ಬರ ನಿಜವಾಗಿ {o} cm ಕೊಡುತ್ತದೆ. n = {n}, α = {a} % ನಲ್ಲಿ ಪರೀಕ್ಷೆ ಇದನ್ನು {pw} % ಶಕ್ತಿಯಿಂದ ಹಿಡಿಯುತ್ತದೆ; {b} % ಬಾರಿ ತಪ್ಪಿಸುತ್ತದೆ (ಎರಡನೇ ಬಗೆ).",
  "t2.seeds":"ಗುಲಾಬಿ ಭಾಗ: H₀ ಅಡಿಯಲ್ಲೂ ದುರದೃಷ್ಟದಿಂದ ತಿರಸ್ಕರಿಸುತ್ತೇವೆ (ಮೊದಲ ಬಗೆಯ ದೋಷ, ಗಾತ್ರ α). ಕಿತ್ತಳೆ ಭಾಗ: ನಿಜದ ಅಡಿಯಲ್ಲಿ ತಿರಸ್ಕರಿಸುವುದಿಲ್ಲ (ಎರಡನೇ ಬಗೆಯ ದೋಷ, β).",
  "t3.seeds":"ಕೇಳು: n ಹೆಚ್ಚಿಸು. ಶಕ್ತಿ ಏಕೆ ಹೆಚ್ಚುತ್ತದೆ? (SE = s ÷ √n ಕಡಿಮೆಯಾಗುತ್ತದೆ; ಎರಡು ವಕ್ರಗಳು ಕಡಿಮೆ ಒಂದರ ಮೇಲೊಂದು ಬರುತ್ತವೆ.)",
  "q1.ft":"ಫಲಕದಲ್ಲಿ: ಆಟಗಾರ್ತಿ {h} % ಫ್ರೀ ಥ್ರೋ ಎಂದು ಹೇಳುತ್ತಾಳೆ. {n} ಎಸೆತಗಳಲ್ಲಿ {o} % ಯಶಸ್ವಿ. α = {a} ನಲ್ಲಿ H₀: p = {h} % ವಿರುದ್ಧ Hₐ: p {T} {h} % ಪರೀಕ್ಷಿಸು.",
  "q1.juice":"ಫಲಕದಲ್ಲಿ: ಲೇಬಲ್ {h} mL; {n} ಬಾಟಲಿಗಳ x̄ = {o} mL, s = {s} mL. α = {a} ನಲ್ಲಿ Hₐ: μ {T} {h} ಪರೀಕ್ಷಿಸು.",
  "q1.tutor":"ಫಲಕದಲ್ಲಿ: {n} ವಿದ್ಯಾರ್ಥಿಗಳು, ಸರಾಸರಿ ಲಾಭ x̄_d = {o}, s_d = {s}. α = {a} ನಲ್ಲಿ H₀: μ_d = {h} ವಿರುದ್ಧ Hₐ: μ_d {T} {h} ಪರೀಕ್ಷಿಸು.",
  "q1.seeds":"ಫಲಕದಲ್ಲಿ: H₀: μ = {h} cm, ನಿಜ μ = {o} cm, s = {s} cm, n = {n}, α = {a}. ಪರೀಕ್ಷೆಯ ಶಕ್ತಿ ಕಂಡುಹಿಡಿ.",
  "s.pv":"p-ಮೌಲ್ಯ = {p}; α = {a} ಜೊತೆ ಹೋಲಿಸು","s.cut":"x̄ {c} ದಾಟಿದರೆ H₀ ತಿರಸ್ಕರಿಸು","s.pw":"ಶಕ್ತಿ = ನಿಜ μ ನಲ್ಲಿ x̄ ಗಡಿ ದಾಟುವ ಸಂಭವನೀಯತೆ = {pw} %",
  "a.rej":"p-ಮೌಲ್ಯ {p}: H₀ ತಿರಸ್ಕರಿಸು","a.keep":"p-ಮೌಲ್ಯ {p}: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು","a.pw":"ಶಕ್ತಿ ≈ {pw} %, β ≈ {b} %",
  "q2":"ಒಂದು ಕಂಪನಿ {p} % ಗ್ರಾಹಕರು ತೃಪ್ತರು ಎನ್ನುತ್ತದೆ. {n} ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ {x} ತೃಪ್ತರು. α = 0.05 ನಲ್ಲಿ H₀ ವಿರುದ್ಧ Hₐ: p ≠ {p} % ಪರೀಕ್ಷಿಸು.",
  "q3.0":"ಒಬ್ಬ ತರಬೇತುದಾರ H₀ ಪರೀಕ್ಷಿಸುತ್ತಾನೆ: ಹೊಸ ಅಭ್ಯಾಸ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ. ನಿಜವಾಗಿ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ, ಆದರೆ ಪರೀಕ್ಷೆ H₀ ತಿರಸ್ಕರಿಸುತ್ತದೆ. ಯಾವ ದೋಷ?",
  "q3.1":"ಒಂದು ಕಾರ್ಖಾನೆ H₀ ಪರೀಕ್ಷಿಸುತ್ತದೆ: ಯಂತ್ರ ಸರಿಯಾಗಿ ತುಂಬುತ್ತಿದೆ. ಸರಿಯಾಗಿಯೇ ತುಂಬುತ್ತಿದೆ, ಆದರೆ ಪರೀಕ್ಷೆ ಇಲ್ಲ ಎನ್ನುತ್ತದೆ. ಯಾವ ದೋಷ?",
  "q3.2":"ಒಂದು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ H₀ ಭಾವಿಸುತ್ತದೆ: ಸಮಸ್ಯೆ ಇಲ್ಲ. ಸಮಸ್ಯೆ ಇದೆ, ಆದರೆ ಪರೀಕ್ಷೆ H₀ ತಿರಸ್ಕರಿಸುವುದಿಲ್ಲ. ಯಾವ ದೋಷ?",
  "q3.3":"ಒಂದು ಶಾಲೆ H₀ ಪರೀಕ್ಷಿಸುತ್ತದೆ: ಹೊಸ ವೇಳಾಪಟ್ಟಿ ವ್ಯತ್ಯಾಸ ತರುವುದಿಲ್ಲ. ಅದು ನಿಜವಾಗಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಆದರೆ ಪರೀಕ್ಷೆ H₀ ತಿರಸ್ಕರಿಸುವುದಿಲ್ಲ. ಯಾವ ದೋಷ?",
  "s3a":"ಮೊದಲ ಬಗೆ: H₀ ನಿಜ, ಆದರೆ ತಿರಸ್ಕರಿಸುತ್ತೇವೆ.","s3b":"ಎರಡನೇ ಬಗೆ: H₀ ತಪ್ಪು, ಆದರೆ ತಿರಸ್ಕರಿಸುವುದಿಲ್ಲ.","a3.1":"ಮೊದಲ ಬಗೆಯ ದೋಷ","a3.2":"ಎರಡನೇ ಬಗೆಯ ದೋಷ",
  "q4":"H₀: μ = {m}. {n} ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ x̄ = {x}, s = {s} ಕೊಡುತ್ತದೆ. α = 0.05 ನಲ್ಲಿ Hₐ: μ ≠ {m} ಪರೀಕ್ಷಿಸು.","s4":"ನಿರ್ಣಾಯಕ t* (ಎರಡೂ ಕಡೆ, 0.05) = {c}",
  "a4r":"t = {t}, |t| > {c}: H₀ ತಿರಸ್ಕರಿಸು","a4k":"t = {t}, |t| ≤ {c}: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು",
  "q5":"ಎರಡು ಸೂಚನೆಗಳನ್ನು {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಎರಡು ಯಾದೃಚ್ಛಿಕ ಗುಂಪುಗಳಲ್ಲಿ ಪ್ರಯೋಗಿಸಲಾಯಿತು: {a} %, {b} % ಹೆಸರು ನೋಂದಿಸಿದರು. H₀: p₁ = p₂ ಪರೀಕ್ಷಿಸು (ಎರಡು-ಅನುಪಾತ z ಪರೀಕ್ಷೆ, α = 0.05).",
  "a5r":"z = {z}, |z| > 1.96: H₀ ತಿರಸ್ಕರಿಸು","a5k":"z = {z}, |z| ≤ 1.96: H₀ ತಿರಸ್ಕರಿಸಲಾಗದು",
  "q6.n":"ಮಾದರಿ ಗಾತ್ರ ಇಮ್ಮಡಿ ಮಾಡಲಾಯಿತು. ಪರೀಕ್ಷೆಯ ಶಕ್ತಿಗೆ ಏನಾಗುತ್ತದೆ?","q6.a":"α ಅನ್ನು 0.01 ರಿಂದ 0.05 ಕ್ಕೆ ಏರಿಸಲಾಯಿತು. ಶಕ್ತಿಗೆ ಏನಾಗುತ್ತದೆ?","q6.d":"ನಿಜ ಪರಿಣಾಮ ದೊಡ್ಡದು. ಶಕ್ತಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "s6.n":"ದೊಡ್ಡ n → ಚಿಕ್ಕ SE → ವಕ್ರಗಳು ಕಡಿಮೆ ಒಂದರ ಮೇಲೊಂದು","s6.a":"ದೊಡ್ಡ α → ದೊಡ್ಡ ತಿರಸ್ಕಾರ ಪ್ರದೇಶ (ಆದರೆ ಮೊದಲ ಬಗೆಯ ದೋಷ ಹೆಚ್ಚು)","s6.d":"ದೊಡ್ಡ ಪರಿಣಾಮ → ನಿಜ ವಕ್ರ H₀ ದಿಂದ ದೂರ","s6b":"ಆದ್ದರಿಂದ ತಪ್ಪಾದ H₀ ಹೆಚ್ಚು ಬಾರಿ ತಿರಸ್ಕೃತವಾಗುತ್ತದೆ","a6":"ಶಕ್ತಿ ಹೆಚ್ಚುತ್ತದೆ"
 }
},
kw:{
  en:{law:["significance test","hypothesis test","null hypothesis","alternative hypothesis","p-value","p value","type i error","type ii error","power of","t-test","t test","z test","reject h0"],
    ex:{freethrow:["free throw","free-throw","claims 70","for a proportion"],juice:["juice","bottles","labelled 500","fill"],tutor:["paired t","tutoring","after tutoring","mean gain"],seeds:["type i and type ii","errors and power","fertiliser for seeds","power of the test"]},
    param:{n:["sample"],s:["sd"]},hw:["claim","h0","h₀","labelled","label "],sw:["sd ","s = ","standard deviation"],ow:["mean","x̄","makes","made"],aw:["α","alpha","level"],lt:["less than","lower than","fewer than","below the claim"],gt:["more than","greater than","higher than","mean gain","improve"],ne:["different","not equal","≠"]},
  es:{law:["prueba de hipótesis","prueba de significación","hipótesis nula","valor p","error de tipo","prueba t","potencia de la prueba"],
    ex:{freethrow:["tiros libres","tiro libre"],juice:["botellas de jugo","jugo","zumo"],tutor:["tutoría","t pareada","mejora media"],seeds:["errores y potencia","tipo i y tipo ii","abono"]},
    param:{n:["tamaño de muestra"]},hw:["afirma","etiqueta"],sw:["desviación"],ow:["media"],aw:["α","nivel"],lt:["menos que","menor que"],gt:["más que","mayor que"],ne:["distinto","diferente"]},
  hi:{law:["परिकल्पना परीक्षण","शून्य परिकल्पना","सार्थकता परीक्षण","p-मान","टाइप i","टाइप ii","परीक्षण की शक्ति"],
    ex:{freethrow:["फ़्री थ्रो","फ्री थ्रो"],juice:["जूस","बोतलें"],tutor:["ट्यूशन","युग्मित t"],seeds:["बीज और उर्वरक","त्रुटियाँ और शक्ति","त्रुटि, परीक्षण की शक्ति"]},
    param:{n:["प्रतिदर्श आकार"]},hw:["दावा","लेबल"],sw:["मानक विचलन"],ow:["माध्य"],aw:["α"],lt:["से कम"],gt:["से अधिक"],ne:["भिन्न"]},
  te:{law:["పరికల్పన పరీక్ష","శూన్య పరికల్పన","సార్థకత పరీక్ష","p-విలువ","మొదటి రకం దోషం","రెండో రకం దోషం"],
    ex:{freethrow:["ఫ్రీ త్రో"],juice:["జ్యూస్","సీసాలు"],tutor:["ట్యూషన్","జత t"],seeds:["విత్తనాలు ఎరువు","దోషాలు, సామర్థ్యం"]},
    param:{n:["నమూనా పరిమాణం"]},hw:["వాదన","లేబుల్"],sw:["ప్రామాణిక విచలనం"],ow:["సగటు"],aw:["α"],lt:["కంటే తక్కువ"],gt:["కంటే ఎక్కువ"],ne:["వేరు"]},
  ta:{law:["கருதுகோள் சோதனை","இன்மைக் கருதுகோள்","முக்கியத்துவச் சோதனை","p-மதிப்பு","முதல் வகைப் பிழை","இரண்டாம் வகைப் பிழை","சோதனையின் திறன்"],
    ex:{freethrow:["தண்டனை எறிதல்","ஃப்ரீ த்ரோ"],juice:["பழச்சாறு","புட்டிகள்"],tutor:["தனிப்பயிற்சி","இணை t"],seeds:["விதைகள் உரம்","பிழைகளும் திறனும்","இரண்டாம் வகைப் பிழை, சோதனையின் திறன்"]},
    param:{n:["மாதிரி அளவு"]},hw:["கூற்று","குறிப்பு"],sw:["திட்ட விலக்கம்"],ow:["சராசரி"],aw:["α"],lt:["விடக் குறைவு"],gt:["விட அதிகம்"],ne:["வேறுபட்ட"]},
  kn:{law:["ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","ಶೂನ್ಯ ಪರಿಕಲ್ಪನೆ","ಮಹತ್ವ ಪರೀಕ್ಷೆ","p-ಮೌಲ್ಯ","ಮೊದಲ ಬಗೆಯ ದೋಷ","ಎರಡನೇ ಬಗೆಯ ದೋಷ"],
    ex:{freethrow:["ಫ್ರೀ ಥ್ರೋ"],juice:["ಜ್ಯೂಸ್","ಬಾಟಲಿ"],tutor:["ಮನೆಪಾಠ","ಜೋಡಿ t"],seeds:["ಬೀಜ ಗೊಬ್ಬರ","ದೋಷಗಳು ಮತ್ತು ಶಕ್ತಿ"]},
    param:{n:["ಮಾದರಿ ಗಾತ್ರ"]},hw:["ಹೇಳಿಕೆ","ಲೇಬಲ್"],sw:["ಪ್ರಮಾಣಿತ ವಿಚಲನ"],ow:["ಸರಾಸರಿ"],aw:["α"],lt:["ಗಿಂತ ಕಡಿಮೆ"],gt:["ಗಿಂತ ಹೆಚ್ಚು"],ne:["ಬೇರೆ"]}
}
});
})(window.TB);
