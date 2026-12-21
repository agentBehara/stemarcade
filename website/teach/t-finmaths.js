// Financial Maths: Loans, Annuities and the TVM Solver — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='finmaths', tx=TB.tr(ID), J='⁠';
// modes: compound interest, reducing-balance depreciation, loan + amortisation table, annuity (regular saving), inflation (real value)
const MD=['💰 (1 + r/k)ⁿᵏ','📉 (1 − r)ⁿ','🏠 📋','🐷 Σ','🛒 ÷ (1 + i)ⁿ'], MK=['cmp','dep','loan','ann','inf'], mi=v=>Math.max(0,MD.indexOf(v));
const m2=v=>fmt(v,2), PMT='PM'+J+'T';
TB.topic({
id:ID, subj:'math', ord:178, short:"FV = PV(1 + i)ᴺ",
hint:[],
route:[{re:'amorti[sz]|annuit|\\btvm\\b|time value of money|inflation|mortgage|home loan|present value|future value|reducing[- ]balance|sinking fund|anualidad|amortizaci|inflaci[oó]n|hipoteca|valor presente|valor futuro|pr[eé]stamo hipotecario',kw:'fmw',s:30}],
formula:'FV = PV(1 + i)ᴺ,  PMT = PV·i ÷ (1 − (1 + i)⁻ᴺ),  i = r ÷ (100k), N = nk',
params:{ md:{l:'p.md',choice:MD}, P:{l:'p.P',u:'',min:100,max:500000,step:100}, r:{l:'p.r',u:'%',min:0.5,max:25,step:0.5},
  n:{l:'p.n',u:'',min:1,max:40,step:1}, k:{l:'p.k',u:'',min:1,max:12,step:1}, m:{l:'p.m',u:'',min:10,max:10000,step:10}, i:{l:'p.i',u:'%',min:0,max:12,step:0.5} },
examples:[
  {id:'savings',set:{md:MD[0],P:10000,r:6,n:5,k:4,m:100,i:3}},
  {id:'car',set:{md:MD[1],P:20000,r:15,n:6,k:1,m:100,i:3}},
  {id:'home',set:{md:MD[2],P:200000,r:7.5,n:20,k:12,m:100,i:3}},
  {id:'pension',set:{md:MD[3],P:1000,r:6,n:25,k:12,m:200,i:3}},
  {id:'prices',set:{md:MD[4],P:1000,r:5,n:10,k:1,m:100,i:6}}
],
calc(p){ const mo=mi(p.md), k=Math.round(p.k), n=Math.round(p.n), N=n*k, ip=p.r/100/k, P=p.P;
  const g=Math.pow(1+ip,N), ear=Math.pow(1+ip,k)-1, R={mo,k,n,N,ip,g,ear,bars:[]};
  if(mo===0){ R.FV=P*g; for(let y=0;y<=n;y++) R.bars.push(P*Math.pow(1+ip,y*k)); R.gain=R.FV-P; }
  else if(mo===1){ const d=Math.min(0.99,p.r/100); R.FV=P*Math.pow(1-d,n); for(let y=0;y<=n;y++) R.bars.push(P*Math.pow(1-d,y)); R.lost=P-R.FV; R.half=Math.log(0.5)/Math.log(1-d); }
  else if(mo===2){ R.pmt=P*ip/(1-1/g); R.tot=R.pmt*N; R.int=R.tot-P; let b=P; R.rows=[];
    for(let j=1;j<=N;j++){ const it=b*ip, pr=R.pmt-it; b=Math.max(0,b-pr); if(j<=3||j===N) R.rows.push([j,it,pr,b]); if(j%k===0) R.bars.push(b); }
    R.bars.unshift(P); R.first=R.rows[0]; }
  else if(mo===3){ R.FV=p.m*(g-1)/ip; R.PV=p.m*(1-1/g)/ip; R.dep=p.m*N; R.gain=R.FV-R.dep; for(let y=0;y<=n;y++){ const gy=Math.pow(1+ip,y*k); R.bars.push(p.m*(gy-1)/ip); } }
  else { R.FV=P*g; const inf=Math.pow(1+p.i/100,n); R.real=R.FV/inf; R.cost=P*inf; R.rr=((1+ear)/(1+p.i/100)-1)*100; for(let y=0;y<=n;y++) R.bars.push(P*Math.pow(1+ip,y*k)/Math.pow(1+p.i/100,y)); }
  return R; },
vals(p,r,ex){ const a=[['N = n × k',String(r.N)],[tx('v.ip'),fmt(r.ip*100,4)+' %']];
  if(r.mo===0) a.push(['FV',m2(r.FV)],[tx('v.gain'),m2(r.gain)],[tx('v.ear'),fmt(r.ear*100,3)+' %']);
  else if(r.mo===1){ a[0]=['N = n',String(r.n)]; a[1]=[tx('v.ip'),fmt(p.r)+' %']; a.push([tx('v.after'),m2(r.FV)],[tx('v.lost'),m2(r.lost)],[tx('v.half'),fmt(r.half,1)]); }
  else if(r.mo===2) a.push([tx('v.pmt'),m2(r.pmt)],[tx('v.tot'),m2(r.tot)],[tx('v.int'),m2(r.int)]);
  else if(r.mo===3) a.push(['FV',m2(r.FV)],[tx('v.dep'),m2(r.dep)],['PV',m2(r.PV)]);
  else a.push(['FV',m2(r.FV)],[tx('v.real'),m2(r.real)],[tx('v.rr'),fmt(r.rr,2)+' %']);
  return a; },
simple(p,r,ex){ const out=[], mo=r.mo, P=m2(p.P), R=fmt(p.r), n=r.n, yr=n===1?'year':'years', k=r.k, per=k===1?'once a year':k===12?'every month':k===4?'every 3 months':k+' times a year';
  if(mo===0){ out.push(`You save ${P} at ${R}% (per cent: out of 100) a year. The bank adds interest ${per}, for ${n} ${yr}.`);
    out.push('<b>Compound interest</b>: each time interest is added, the next interest is worked out on the new, bigger amount. Interest earns interest.');
    out.push(`Each time: ${R} ÷ ${k} ${Math.abs(+fmt(r.ip*100,3)-r.ip*100)<1e-9?'=':'≈'} ${fmt(r.ip*100,3)}% of the amount is added. That happens ${n} × ${k} = ${r.N} ${r.N===1?'time':'times'}.`);
    out.push(`The savings grow to <b>${m2(r.FV)}</b>, so you earn ${m2(r.gain)}.`);
    out.push('Try it: raise the periods per year. The total grows a little, because interest starts earning sooner.'); return out; }
  if(mo===1){ out.push(`A car costs ${P}. It loses ${R}% (per cent: out of 100) of its value every year, for ${n} ${yr}.`);
    out.push('<b>Reducing balance</b>: each year it loses the same percentage of what it is worth <b>now</b>, so the yearly loss gets smaller.');
    out.push(`Each year multiply by 1 − ${R} ÷ 100 = ${fmt(1-Math.min(0.99,p.r/100),3)}. After ${n} ${yr}: <b>${m2(r.FV)}</b>, a loss of ${m2(r.lost)}.`);
    out.push(`It halves in about ${fmt(r.half,1)} years, and it never quite reaches 0.`);
    out.push('Try it: raise the rate. The value drops fastest in the first years.'); return out; }
  if(mo===2){ out.push(`A family borrows ${P} for a home at ${R}% (per cent: out of 100) a year, and pays it back ${per} for ${n} ${yr}.`);
    out.push('Each payment is the same. It first pays the <b>interest</b> on what is still owed; the rest cuts the amount owed.');
    out.push(`Payment: <b>${m2(r.pmt)}</b>, ${r.N} ${r.N===1?'time':'times'}, so ${m2(r.tot)} in total. That is ${P} borrowed + <b>${m2(r.int)}</b> interest.`);
    out.push(`Payment 1 is ${m2(r.first[1])} interest + ${m2(r.first[2])} paying back the loan. Later payments pay back more, because less is owed.`);
    out.push('Try it: make the loan shorter. Each payment grows, but the total interest falls a lot.'); return out; }
  if(mo===3){ out.push(`You save ${m2(p.m)} ${per} for ${n} ${yr}, and the savings earn ${R}% (per cent: out of 100) a year.`);
    out.push('Saving the same amount regularly is an <b>annuity</b>. Every deposit earns interest from the day it goes in, so the early ones grow the most.');
    out.push(`You put in ${m2(p.m)} × ${r.N} = ${m2(r.dep)}.`);
    out.push(`The pot grows to <b>${m2(r.FV)}</b>: ${m2(r.gain)} of that is interest.`);
    out.push('Try it: add more years. The pot grows faster and faster, because of interest on interest.'); return out; }
  out.push(`${P} is saved at ${R}% (per cent: out of 100) a year for ${n} ${yr}, but prices rise ${fmt(p.i)}% a year (inflation).`);
  out.push('<b>Inflation</b> means the same money buys less each year. What matters is the <b>real value</b>: what the money can buy in today\'s prices.');
  out.push(`The savings grow to ${m2(r.FV)}. But something costing ${P} today will cost ${m2(r.cost)} by then.`);
  out.push(`In today's money the savings are worth <b>${m2(r.real)}</b>. Real growth: about ${fmt(r.rr,2).replace('-','−')}% a year${r.rr<0?', below 0: the savings are losing buying power':''}.`);
  out.push('Try it: set inflation above the interest rate. The real value shrinks even though the number grows.'); return out; },
talk(p,r,ex){ const o={P:m2(p.P),r:fmt(p.r),n:r.n,k:r.k,N:r.N,FV:m2(r.FV),pmt:m2(r.pmt),tot:m2(r.tot),int:m2(r.int),m:m2(p.m),dep:m2(r.dep),PV:m2(r.PV),real:m2(r.real),i:fmt(p.i),rr:fmt(r.rr,2),cost:m2(r.cost),half:fmt(r.half,1),ear:fmt(r.ear*100,3),
    i1:r.first?m2(r.first[1]):'',p1:r.first?m2(r.first[2]):''};
  return [tx('t1.'+MK[r.mo],o),tx('t2.'+MK[r.mo],o),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo;
  // bar chart of the value year by year (left)
  const x0=60, x1=560, y0=96, y1=470, B=r.bars, nb=B.length, mx=Math.max(...B,1,mo===4?r.FV:0);
  const show=fin?nb:Math.min(nb,1+Math.floor((t%(0.35*nb+2))/0.35));
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,y0-10); c.lineTo(x0,y1); c.lineTo(x1,y1); c.stroke();
  const bw=(x1-x0)/nb;
  for(let j=0;j<show;j++){ const h=(y1-y0)*B[j]/mx, col=mo===1||mo===2?THEME.force:mo===4?THEME.fric:THEME.good;
    c.fillStyle=col; c.globalAlpha=j===show-1?1:0.7; c.fillRect(x0+j*bw+bw*0.12,y1-h,bw*0.76,h); c.globalAlpha=1; }
  if(mo===4){ // nominal value line for comparison with the real value bars
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); for(let j=0;j<show;j++){ const v=p.P*Math.pow(1+r.ip,j*r.k), yy=y1-(y1-y0)*v/mx; j?c.lineTo(x0+(j+0.5)*bw,yy):c.moveTo(x0+(j+0.5)*bw,yy); } c.stroke();
    label(c,'— '+tx('c.nom'),x0+330,40,THEME.good,13); label(c,'▮ '+tx('c.real'),x0+450,40,THEME.fric,13); }
  const lastV=B[Math.max(0,show-1)]; label(c,m2(lastV),clamp(x0+(show-0.5)*bw,x0+40,x1-30),Math.max(y0-14,y1-(y1-y0)*lastV/mx-16),THEME.ink,14);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center';
  const stepL=Math.max(1,Math.ceil(nb/10)); for(let j=0;j<nb;j+=stepL) c.fillText(String(j),x0+(j+0.5)*bw,y1+16);
  label(c,tx('c.year'),(x0+x1)/2,y1+38,THEME.muted,13);
  label(c,{savings:'🏦',car:'🚗',home:'🏠',pension:'🐷',prices:'🛒'}[ex.id]+' '+tx('c.title.'+MK[mo]),x0+150,40,THEME.gold,16);
  // TVM solver panel (right)
  const px=600, py=24, pw=340; c.fillStyle=THEME.panel; rr(c,px,py,pw,200,12); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,px,py,pw,200,12); c.stroke();
  const L=mo===0?[['N',r.N],['I%',fmt(p.r)],['PV',m2(-p.P)],[PMT,'0'],['FV',m2(r.FV)]]
    :mo===1?[['N',r.n],['I%',fmt(-p.r)],['PV',m2(-p.P)],[PMT,'0'],['FV',m2(r.FV)]]
    :mo===2?[['N',r.N],['I%',fmt(p.r)],['PV',m2(p.P)],[PMT,m2(-r.pmt)],['FV','0']]
    :mo===3?[['N',r.N],['I%',fmt(p.r)],['PV','0'],[PMT,m2(-p.m)],['FV',m2(r.FV)]]
    :[['N',r.N],['I%',fmt(p.r)],['PV',m2(-p.P)],[PMT,'0'],['FV',m2(r.FV)]];
  L.push(['P/Y = C/Y',mo===1?1:r.k]);
  const unk=mo===2?3:4, blink=fin||Math.floor(t*2)%2===0;
  c.font='800 17px '+CF; c.textBaseline='middle';
  L.forEach((row,j)=>{ const yy=py+22+j*30; if(j===unk&&blink){ c.fillStyle='rgba(255,201,77,0.28)'; rr(c,px+8,yy-13,pw-16,26,6); c.fill(); }
    c.textAlign='left'; c.fillStyle=j===unk?THEME.gold:THEME.ink; c.fillText(row[0]+' =',px+18,yy); c.textAlign='right'; c.fillText(String(row[1]),px+pw-18,yy); });
  c.textAlign='left'; c.textBaseline='alphabetic';
  if(mo===2){ // amortisation table
    const tx0=600, ty=244, cw=[44,92,92,112]; c.fillStyle=THEME.panel; rr(c,tx0,ty,340,4+30*(r.rows.length+1),10); c.fill();
    const hd=[tx('c.k'),tx('c.int'),tx('c.prin'),tx('c.bal')]; c.font='800 13px '+CF; c.textAlign='right'; let xx=tx0+6;
    hd.forEach((h,j)=>{ xx+=cw[j]; c.fillStyle=THEME.muted; c.fillText(h,xx-6,ty+20,cw[j]-8); });
    const rowsShown=fin?r.rows.length:Math.min(r.rows.length,1+Math.floor(t%6));
    r.rows.slice(0,rowsShown).forEach((row,j)=>{ let xx=tx0+6; const yy=ty+50+j*30; [String(row[0]),m2(row[1]),m2(row[2]),m2(row[3])].forEach((s,q)=>{ xx+=cw[q]; c.fillStyle=q===1?THEME.force:q===2?THEME.good:THEME.ink; c.font='700 14px '+CF; c.fillText(s,xx-6,yy,cw[q]-8); }); });
    c.textAlign='left';
  } else {
    const lines=mo===0?['FV = PV(1 + r ÷ 100k)ⁿᵏ',`= ${m2(p.P)} × ${fmt(1+r.ip,5)}^${r.N}`,`= ${m2(r.FV)}`]
      :mo===1?['V = PV(1 − r ÷ 100)ⁿ',`= ${m2(p.P)} × ${fmt(1-Math.min(0.99,p.r/100),3)}^${r.n}`,`= ${m2(r.FV)}`]
      :mo===3?['FV = '+PMT+'((1 + i)ᴺ − 1) ÷ i',`= ${m2(p.m)} × (${fmt(r.g,4)} − 1) ÷ ${fmt(r.ip,5)}`,`= ${m2(r.FV)}`]
      :[`FV = ${m2(r.FV)}`,`÷ (1 + ${fmt(p.i/100,3)})^${r.n} = ${m2(r.real)}`,`(1 + r) ÷ (1 + i) − 1 = ${fmt(r.rr,2)} %`];
    readout(c,lines,600,250); }
  c.restore(); },
problems(p,r,ex){ const o={P:m2(p.P),r:fmt(p.r),n:r.n,k:r.k,m:m2(p.m),i:fmt(p.i)}; let cur;
  if(r.mo===0) cur={from:true,q:tx('q1.cmp',o),steps:[`i = ${fmt(p.r)} ÷ (100 × ${r.k}) = ${fmt(r.ip,5)},  N = ${r.N}`,`FV = ${m2(p.P)} × ${fmt(1+r.ip,5)}^${r.N} = ${m2(r.FV)}`],ans:m2(r.FV)};
  else if(r.mo===1) cur={from:true,q:tx('q1.dep',o),steps:[`V = ${m2(p.P)} × (1 − ${fmt(p.r/100,3)})^${r.n}`,`V = ${m2(r.FV)}`],ans:m2(r.FV)};
  else if(r.mo===2) cur={from:true,q:tx('q1.loan',o),steps:[`i = ${fmt(r.ip,5)},  N = ${r.N}`,`${PMT} = ${m2(p.P)} × ${fmt(r.ip,5)} ÷ (1 − ${fmt(1+r.ip,5)}^−${r.N}) = ${m2(r.pmt)}`,`${m2(r.pmt)} × ${r.N} − ${m2(p.P)} = ${m2(r.int)}`],ans:`${m2(r.pmt)}; ${m2(r.int)}`};
  else if(r.mo===3) cur={from:true,q:tx('q1.ann',o),steps:[`i = ${fmt(r.ip,5)},  N = ${r.N}`,`FV = ${m2(p.m)} × (${fmt(r.g,5)} − 1) ÷ ${fmt(r.ip,5)} = ${m2(r.FV)}`],ans:m2(r.FV)};
  else cur={from:true,q:tx('q1.inf',o),steps:[`FV = ${m2(p.P)} × ${fmt(1+r.ip,5)}^${r.N} = ${m2(r.FV)}`,`${m2(r.FV)} ÷ ${fmt(1+p.i/100,3)}^${r.n} = ${m2(r.real)}`],ans:m2(r.real)};
  const P2=pick([5000,8000,12000]), r2=pick([4,6,8]), n2=pick([3,5,10]); const f2=P2*Math.pow(1+r2/400,4*n2);
  const q2={q:tx('q2',{P:P2,r:r2,n:n2}),steps:[`i = ${r2} ÷ 400 = ${fmt(r2/400,4)},  N = ${4*n2}`,`FV = ${P2} × ${fmt(1+r2/400,4)}^${4*n2} = ${m2(f2)}`],ans:m2(f2)};
  const P3=pick([15000,24000,30000]), d3=pick([10,20,25]); const y3=Math.ceil(Math.log(0.5)/Math.log(1-d3/100));
  const q3={q:tx('q3',{P:P3,d:d3}),steps:[`${P3} × ${fmt(1-d3/100,2)}ⁿ < ${P3/2}  ⇔  n > ln 0.5 ÷ ln ${fmt(1-d3/100,2)} = ${fmt(Math.log(0.5)/Math.log(1-d3/100),2)}`,`n = ${y3}: ${m2(P3*Math.pow(1-d3/100,y3))}`],ans:String(y3)};
  const P4=pick([10000,50000,100000]), r4=pick([6,9,12]), n4=pick([2,4,5]); const i4=r4/1200, N4=12*n4, e4=P4*i4/(1-Math.pow(1+i4,-N4));
  const q4={q:tx('q4',{P:P4,r:r4,n:n4}),steps:[`i = ${r4} ÷ 1200 = ${fmt(i4,5)},  N = ${N4}`,`${PMT} = ${P4} × ${fmt(i4,5)} ÷ (1 − ${fmt(1+i4,5)}^−${N4}) = ${m2(e4)}`],ans:m2(e4)};
  const m5=pick([50,100,250]), r5=pick([3,5,6]), n5=pick([10,20]); const i5=r5/1200, N5=12*n5, f5=m5*(Math.pow(1+i5,N5)-1)/i5;
  const q5={q:tx('q5',{m:m5,r:r5,n:n5}),steps:[`i = ${fmt(i5,5)},  N = ${N5}`,`FV = ${m5} × (${fmt(Math.pow(1+i5,N5),4)} − 1) ÷ ${fmt(i5,5)} = ${m2(f5)}`],ans:m2(f5)};
  const P6=pick([500,800,1200]), i6=pick([4,5,6]), n6=pick([5,8,10]); const c6=P6*Math.pow(1+i6/100,n6);
  const q6={q:tx('q6',{P:P6,i:i6,n:n6}),steps:[`${P6} × ${fmt(1+i6/100,2)}^${n6}`,`= ${m2(c6)}`],ans:m2(c6)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  const mode=x.ex?mi(x.ex.set.md):mi(x.p.md), infw=/inflation|inflaci|मुद्रास्फीति|महँगाई|ద్రవ్యోల్బణ|பணவீக்க|ಹಣದುಬ್ಬರ/;
  const pc=[...raw.matchAll(/(\d+(?:\.\d+)?)\s*(?:%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)/g)];
  pc.forEach((m,j)=>{ const before=raw.slice(j?pc[j-1].index+pc[j-1][0].length:0,m.index); if(infw.test(before)&&mode===4){ setP('i',+m[1]); } else setP('r',+m[1]); used(+m[1]); });
  let m=raw.match(/(\d+)\s*(?:years?|yrs?|años|वर्ष|साल|సంవత్సర|ఏళ్ల|ஆண்டு|வருட|ವರ್ಷ)/); if(m){ setP('n',+m[1]); used(+m[1]); }
  else { m=raw.match(/(\d+)\s*(?:months|meses|महीन|నెలల|மாத|ತಿಂಗಳ)/); if(m&&(+m[1])%12===0){ setP('n',(+m[1])/12); used(+m[1]); } }
  if(/monthly|every month|per month|each month|mensual|al mes|cada mes|मासिक|हर महीने|प्रति माह|నెలవారీ|ప్రతి నెల|நெலకు|மாதாந்திர|ஒவ்வொரு மாதமும்|மாதந்தோறும்|ಮಾಸಿಕ|ಪ್ರತಿ ತಿಂಗಳು/.test(raw)) setP('k',12);
  else if(/quarterl|trimestral|तिमाही|త్రైమాసిక|காலாண்டு|ತ್ರೈಮಾಸಿಕ/.test(raw)) setP('k',4);
  else if(/half-year|semestral|छमाही|అర్ధ వార్షిక|அரையாண்டு|ಅರ್ಧ ವಾರ್ಷಿಕ/.test(raw)) setP('k',2);
  else if(/annually|yearly|anual|वार्षिक चक्र|ఏటా|ஆண்டுதோறும்|ವಾರ್ಷಿಕವಾಗಿ/.test(raw)) setP('k',1);
  const rest=nums.filter(n=>n.kind!=='used'&&!n.kind&&n.v>=10); if(rest.length){ const v=Math.max(...rest.map(n=>n.v)); setP(mode===3?'m':'P',v); used(v); } },
tests:[
  ["en","savings account: 10000 at 6% compounded quarterly for 5 years, future value","savings",{"md":MD[0],"P":10000,"r":6,"n":5,"k":4}],
  ["en","car value with reducing balance depreciation: 20000, 15% a year for 6 years","car",{"md":MD[1],"P":20000,"r":15,"n":6}],
  ["en","home loan 200000 at 7.5% for 20 years, monthly payments and amortisation table","home",{"md":MD[2],"P":200000,"r":7.5,"n":20,"k":12}],
  ["en","annuity: save 200 every month for 25 years at 6% for a pension","pension",{"md":MD[3],"m":200,"r":6,"n":25,"k":12}],
  ["en","inflation: prices rise with inflation 6% while savings earn 5% over 10 years, real value of 1000","prices",{"md":MD[4],"r":5,"i":6,"n":10,"P":1000}],
  ["es","préstamo hipotecario de 150000 al 8% a 15 años, cuota mensual y tabla de amortización","home",{"md":MD[2],"P":150000,"r":8,"n":15,"k":12}],
  ["es","anualidad: ahorrar 300 cada mes durante 20 años al 5% para la jubilación","pension",{"md":MD[3],"m":300,"r":5,"n":20,"k":12}],
  ["hi","गृह ऋण 300000, ब्याज 9%, 20 वर्ष, मासिक किस्त और परिशोधन तालिका","home",{"md":MD[2],"P":300000,"r":9,"n":20,"k":12}],
  ["hi","बचत खाता: 5000 पर 8% तिमाही चक्रवृद्धि, 10 वर्ष, भावी मूल्य","savings",{"md":MD[0],"P":5000,"r":8,"n":10,"k":4}],
  ["te","కారు విలువ తరుగుదల: 40000, ఏటా 20%, 5 సంవత్సరాలు","car",{"md":MD[1],"P":40000,"r":20,"n":5}],
  ["te","యాన్యుటీ: ప్రతి నెల 500 పొదుపు, 6%, 30 సంవత్సరాలు, పింఛను","pension",{"md":MD[3],"m":500,"r":6,"n":30,"k":12}],
  ["ta","பணவீக்கம் 4% ஆக இருக்கும்போது சேமிப்பு 7%, 12 ஆண்டு, 2000 இன் உண்மை மதிப்பு, விலைவாசி","prices",{"md":MD[4],"i":4,"r":7,"n":12,"P":2000}],
  ["ta","வீட்டுக் கடன் 250000, 8% வட்டி, 25 ஆண்டு, மாதத் தவணை கடன் தீர்வு அட்டவணை","home",{"md":MD[2],"P":250000,"r":8,"n":25,"k":12}],
  ["kn","ಗೃಹ ಸಾಲ 100000, 10% ಬಡ್ಡಿ, 10 ವರ್ಷ, ಮಾಸಿಕ ಕಂತು, ಭೋಗ್ಯ ಪಟ್ಟಿ","home",{"md":MD[2],"P":100000,"r":10,"n":10,"k":12}],
  ["kn","ಕಾರಿನ ಮೌಲ್ಯ ಸವಕಳಿ: 30000, ವರ್ಷಕ್ಕೆ 12%, 8 ವರ್ಷ","car",{"md":MD[1],"P":30000,"r":12,"n":8}]
],
i18n:{
 en:{
  "name":"Financial Maths: Loans, Annuities and the TVM Solver",
  "fsub":"money grows by a factor (1 + i) each period; a loan payment clears the balance after N periods",
  "idea":"A TVM (time value of money) solver links five numbers: N periods, rate I%, present value PV, regular payment and future value FV. Give any four and it finds the fifth. Money you pay out is negative, money you receive is positive.",
  "p.md":"situation","p.P":"amount PV","p.r":"rate r (% per year)","p.n":"years n","p.k":"periods per year k","p.m":"payment each period","p.i":"inflation (% per year)",
  "ex.savings":"🏦 Savings with compound interest","ex.car":"🚗 Car value: reducing-balance depreciation","ex.home":"🏠 Home loan and amortisation table","ex.pension":"🐷 Saving every month (annuity)","ex.prices":"🛒 Prices and inflation",
  "v.ip":"rate per period i","v.gain":"interest earned","v.ear":"effective annual rate","v.after":"value after n years","v.lost":"value lost","v.half":"years to halve","v.pmt":"payment per period","v.tot":"total paid","v.int":"total interest","v.dep":"total deposited","v.real":"real value (today's money)","v.rr":"real rate per year",
  "c.year":"year","c.k":"no.","c.int":"interest","c.prin":"principal","c.bal":"balance","c.nom":"nominal","c.real":"real",
  "c.title.cmp":"compound interest","c.title.dep":"depreciation","c.title.loan":"balance owed","c.title.ann":"savings pot","c.title.inf":"real value",
  "t1.cmp":"{P} at {r} % a year, compounded {k} times a year for {n} years, grows to {FV}. The effective annual rate is {ear} %.",
  "t2.cmp":"More compounding periods give a little more: interest earns interest sooner. The jump from yearly to monthly is bigger than from monthly to daily.",
  "t1.dep":"Losing {r} % of its value each year, {P} falls to {FV} after {n} years. It halves in about {half} years.",
  "t2.dep":"Reducing balance means the same percentage of a smaller value each year, so the yearly loss shrinks: (1 − r)ⁿ, never reaching zero.",
  "t1.loan":"Borrow {P} at {r} % for {n} years with {k} payments a year: each payment is {pmt}, {N} payments, {tot} in total, so {int} is interest.",
  "t2.loan":"The amortisation table shows payment 1 = {i1} interest + {p1} principal. Later payments are mostly principal because the balance is smaller.",
  "t1.ann":"Saving {m} each period ({k} a year) for {n} years at {r} %: you deposit {dep} and end with {FV}.",
  "t2.ann":"An annuity is a stream of equal payments. Its present value {PV} is the lump sum today that would pay the same stream.",
  "t1.inf":"{P} grows to {FV} at {r} %, but prices rise {i} % a year: in today's money it is worth {real}.",
  "t2.inf":"Real rate ≈ interest rate − inflation; exactly (1 + r) ÷ (1 + i) − 1 = {rr} %. Something costing {P} today costs {cost} after {n} years.",
  "t3":"Ask: change one input on the solver (N, I%, PV, payment or FV) and predict which way the unknown moves before you look.",
  "t4.savings":"Banks quote a yearly rate but compound monthly or quarterly; compare offers with the effective annual rate.",
  "t4.car":"Businesses and tax rules use reducing-balance depreciation for vehicles and machines that lose value fastest when new.",
  "t4.home":"A home loan of 20–30 years pays far more interest than its price: a bigger first payment or a shorter term saves a lot.",
  "t4.pension":"Starting a monthly saving plan 10 years earlier can nearly double the final pot, because of compounding.",
  "t4.prices":"Inflation shrinks what money can buy: savings must earn more than inflation just to keep their value.",
  "q1.cmp":"On the board: {P} at {r} % a year, compounded {k} times a year for {n} years. Find the future value.",
  "q1.dep":"On the board: a machine worth {P} depreciates by {r} % a year (reducing balance). Find its value after {n} years.",
  "q1.loan":"On the board: a loan of {P} at {r} % a year over {n} years, {k} payments a year. Find each payment and the total interest.",
  "q1.ann":"On the board: {m} is saved at the end of each period, {k} periods a year, for {n} years at {r} %. Find the final amount.",
  "q1.inf":"On the board: {P} earns {r} % a year for {n} years while inflation is {i} % a year. Find the real value in today's money.",
  "q2":"{P} is invested at {r} % a year compounded quarterly. Find the value after {n} years.",
  "q3":"A van bought for {P} loses {d} % of its value each year. After how many whole years is it first worth less than half its price?",
  "q4":"A loan of {P} at {r} % a year is repaid monthly over {n} years. Find the monthly payment.",
  "q5":"{m} is saved at the end of every month for {n} years at {r} % a year compounded monthly. Find the final amount.",
  "q6":"A basket of food costs {P} today. With inflation {i} % a year, what will it cost in {n} years?"
 },
 es:{
  "name":"Matemática financiera: préstamos, anualidades y el solucionador TVM",
  "fsub":"el dinero crece por un factor (1 + i) en cada periodo; la cuota de un préstamo salda la deuda tras N periodos",
  "idea":"Un solucionador TVM (valor del dinero en el tiempo) relaciona cinco números: N periodos, tasa I%, valor presente PV, pago periódico y valor futuro FV. Con cuatro de ellos halla el quinto. El dinero que pagas es negativo y el que recibes, positivo.",
  "p.md":"situación","p.P":"monto PV","p.r":"tasa r (% anual)","p.n":"años n","p.k":"periodos por año k","p.m":"pago por periodo","p.i":"inflación (% anual)",
  "ex.savings":"🏦 Ahorro con interés compuesto","ex.car":"🚗 Valor del coche: depreciación decreciente","ex.home":"🏠 Préstamo de vivienda y tabla de amortización","ex.pension":"🐷 Ahorro mensual (anualidad)","ex.prices":"🛒 Precios e inflación",
  "v.ip":"tasa por periodo i","v.gain":"interés ganado","v.ear":"tasa efectiva anual","v.after":"valor tras n años","v.lost":"valor perdido","v.half":"años para reducirse a la mitad","v.pmt":"cuota por periodo","v.tot":"total pagado","v.int":"interés total","v.dep":"total depositado","v.real":"valor real (dinero de hoy)","v.rr":"tasa real anual",
  "c.year":"año","c.k":"n.º","c.int":"interés","c.prin":"capital","c.bal":"saldo","c.nom":"valor nominal","c.real":"valor real",
  "c.title.cmp":"interés compuesto","c.title.dep":"depreciación","c.title.loan":"saldo pendiente","c.title.ann":"fondo de ahorro","c.title.inf":"valor real",
  "t1.cmp":"{P} al {r} % anual, capitalizado {k} veces al año durante {n} años, llega a {FV}. La tasa efectiva anual es {ear} %.",
  "t2.cmp":"Más periodos de capitalización dan un poco más: el interés genera interés antes. El salto de anual a mensual es mayor que de mensual a diario.",
  "t1.dep":"Perdiendo el {r} % de su valor cada año, {P} baja a {FV} tras {n} años. Se reduce a la mitad en unos {half} años.",
  "t2.dep":"Saldo decreciente: el mismo porcentaje de un valor cada vez menor, así que la pérdida anual se achica: (1 − r)ⁿ, nunca llega a cero.",
  "t1.loan":"Pides {P} al {r} % durante {n} años con {k} pagos al año: cada cuota es {pmt}, {N} cuotas, {tot} en total; {int} son intereses.",
  "t2.loan":"La tabla de amortización muestra la cuota 1 = {i1} de interés + {p1} de capital. Las cuotas siguientes son casi todo capital porque el saldo es menor.",
  "t1.ann":"Ahorrando {m} por periodo ({k} al año) durante {n} años al {r} %: depositas {dep} y terminas con {FV}.",
  "t2.ann":"Una anualidad es una serie de pagos iguales. Su valor presente {PV} es la suma única de hoy que pagaría la misma serie.",
  "t1.inf":"{P} crece a {FV} al {r} %, pero los precios suben {i} % al año: en dinero de hoy vale {real}.",
  "t2.inf":"Tasa real ≈ tasa de interés − inflación; exactamente (1 + r) ÷ (1 + i) − 1 = {rr} %. Algo que hoy cuesta {P} costará {cost} dentro de {n} años.",
  "t3":"Pregunta: cambia un dato del solucionador (N, I%, PV, pago o FV) y predice hacia dónde se mueve la incógnita antes de mirar.",
  "t4.savings":"Los bancos anuncian una tasa anual pero capitalizan mensual o trimestralmente; compara ofertas con la tasa efectiva anual.",
  "t4.car":"Empresas y normas fiscales usan la depreciación decreciente para vehículos y máquinas, que pierden valor más rápido cuando son nuevos.",
  "t4.home":"Un préstamo de vivienda a 20–30 años paga muchos intereses: una entrada mayor o un plazo más corto ahorra mucho.",
  "t4.pension":"Empezar un plan de ahorro mensual 10 años antes puede casi duplicar el fondo final, gracias al interés compuesto.",
  "t4.prices":"La inflación reduce lo que el dinero puede comprar: el ahorro debe rendir más que la inflación solo para conservar su valor.",
  "q1.cmp":"En la pizarra: {P} al {r} % anual, capitalizado {k} veces al año durante {n} años. Halla el valor futuro.",
  "q1.dep":"En la pizarra: una máquina de {P} se deprecia un {r} % anual (saldo decreciente). Halla su valor tras {n} años.",
  "q1.loan":"En la pizarra: un préstamo de {P} al {r} % anual a {n} años, {k} pagos al año. Halla cada cuota y el interés total.",
  "q1.ann":"En la pizarra: se ahorran {m} al final de cada periodo, {k} periodos al año, durante {n} años al {r} %. Halla el monto final.",
  "q1.inf":"En la pizarra: {P} rinde {r} % anual durante {n} años mientras la inflación es {i} % anual. Halla el valor real en dinero de hoy.",
  "q2":"Se invierten {P} al {r} % anual con capitalización trimestral. Halla el valor tras {n} años.",
  "q3":"Una furgoneta comprada por {P} pierde el {d} % de su valor cada año. ¿Tras cuántos años completos vale por primera vez menos de la mitad?",
  "q4":"Un préstamo de {P} al {r} % anual se paga mensualmente en {n} años. Halla la cuota mensual.",
  "q5":"Se ahorran {m} al final de cada mes durante {n} años al {r} % anual con capitalización mensual. Halla el monto final.",
  "q6":"Una cesta de comida cuesta hoy {P}. Con una inflación del {i} % anual, ¿cuánto costará dentro de {n} años?"
 },
 hi:{
  "name":"वित्तीय गणित: ऋण, वार्षिकी और मुद्रा का समय मूल्य",
  "fsub":"हर अवधि में धन (1 + i) गुना बढ़ता है; ऋण की किस्त N अवधियों के बाद बकाया शून्य कर देती है",
  "idea":"मुद्रा के समय मूल्य का गणक पाँच संख्याएँ जोड़ता है: अवधियाँ N, दर I%, वर्तमान मूल्य PV, नियमित भुगतान और भावी मूल्य FV। कोई चार दें तो पाँचवाँ मिल जाता है। जो पैसा आप देते हैं वह ऋणात्मक, जो पाते हैं वह धनात्मक।",
  "p.md":"स्थिति","p.P":"राशि PV","p.r":"दर r (% प्रति वर्ष)","p.n":"वर्ष n","p.k":"प्रति वर्ष अवधियाँ k","p.m":"हर अवधि का भुगतान","p.i":"मुद्रास्फीति (% प्रति वर्ष)",
  "ex.savings":"🏦 चक्रवृद्धि ब्याज वाली बचत","ex.car":"🚗 कार का मूल्य: ह्रासमान शेष मूल्यह्रास","ex.home":"🏠 गृह ऋण और परिशोधन तालिका","ex.pension":"🐷 हर महीने बचत (वार्षिकी)","ex.prices":"🛒 कीमतें और मुद्रास्फीति",
  "v.ip":"प्रति अवधि दर i","v.gain":"अर्जित ब्याज","v.ear":"प्रभावी वार्षिक दर","v.after":"n वर्ष बाद मूल्य","v.lost":"घटा मूल्य","v.half":"आधा होने में वर्ष","v.pmt":"प्रति अवधि किस्त","v.tot":"कुल भुगतान","v.int":"कुल ब्याज","v.dep":"कुल जमा","v.real":"वास्तविक मूल्य (आज के पैसे में)","v.rr":"वास्तविक वार्षिक दर",
  "c.year":"वर्ष","c.k":"क्र.","c.int":"ब्याज","c.prin":"मूलधन","c.bal":"बकाया","c.nom":"अंकित","c.real":"वास्तविक",
  "c.title.cmp":"चक्रवृद्धि ब्याज","c.title.dep":"मूल्यह्रास","c.title.loan":"बकाया ऋण","c.title.ann":"बचत कोष","c.title.inf":"वास्तविक मूल्य",
  "t1.cmp":"{P} पर {r} % वार्षिक, साल में {k} बार चक्रवृद्धि, {n} वर्ष में {FV} हो जाता है। प्रभावी वार्षिक दर {ear} % है।",
  "t2.cmp":"अधिक चक्रवृद्धि अवधियाँ थोड़ा अधिक देती हैं: ब्याज पर ब्याज जल्दी लगता है। वार्षिक से मासिक की छलाँग मासिक से दैनिक से बड़ी है।",
  "t1.dep":"हर वर्ष {r} % मूल्य घटने पर {P}, {n} वर्ष बाद {FV} रह जाता है। लगभग {half} वर्ष में यह आधा हो जाता है।",
  "t2.dep":"ह्रासमान शेष का अर्थ है हर वर्ष छोटे मूल्य का वही प्रतिशत, इसलिए वार्षिक हानि घटती है: (1 − r)ⁿ, कभी शून्य नहीं।",
  "t1.loan":"{P} उधार {r} % पर {n} वर्ष, साल में {k} किस्तें: हर किस्त {pmt}, कुल {N} किस्तें, कुल {tot}; इसमें {int} ब्याज है।",
  "t2.loan":"परिशोधन तालिका में किस्त 1 = {i1} ब्याज + {p1} मूलधन। बाद की किस्तों में अधिकतर मूलधन होता है क्योंकि बकाया कम है।",
  "t1.ann":"हर अवधि {m} बचत (साल में {k} बार), {n} वर्ष, {r} % पर: आप {dep} जमा करते हैं और {FV} पाते हैं।",
  "t2.ann":"वार्षिकी बराबर भुगतानों की श्रृंखला है। इसका वर्तमान मूल्य {PV} वह एकमुश्त राशि है जो आज वही श्रृंखला दे सके।",
  "t1.inf":"{P}, {r} % पर {FV} हो जाता है, पर कीमतें हर वर्ष {i} % बढ़ती हैं: आज के पैसे में इसका मूल्य {real} है।",
  "t2.inf":"वास्तविक दर ≈ ब्याज दर − मुद्रास्फीति; ठीक-ठीक (1 + r) ÷ (1 + i) − 1 = {rr} %। आज {P} की चीज़ {n} वर्ष बाद {cost} की होगी।",
  "t3":"पूछें: गणक की एक संख्या (N, I%, PV, भुगतान या FV) बदलें और देखने से पहले बताएँ कि अज्ञात किस ओर जाएगा।",
  "t4.savings":"बैंक वार्षिक दर बताते हैं पर मासिक या तिमाही चक्रवृद्धि करते हैं; प्रस्तावों की तुलना प्रभावी वार्षिक दर से करें।",
  "t4.car":"व्यवसाय और कर नियम वाहनों और मशीनों के लिए ह्रासमान शेष मूल्यह्रास लेते हैं, जो नए होने पर सबसे तेज़ मूल्य खोते हैं।",
  "t4.home":"20–30 वर्ष का गृह ऋण बहुत ब्याज देता है: बड़ी पहली राशि या छोटी अवधि बहुत बचाती है।",
  "t4.pension":"मासिक बचत 10 वर्ष पहले शुरू करने से अंतिम कोष लगभग दोगुना हो सकता है — चक्रवृद्धि के कारण।",
  "t4.prices":"मुद्रास्फीति पैसे की क्रय शक्ति घटाती है: मूल्य बचाने के लिए ही बचत को मुद्रास्फीति से अधिक कमाना होगा।",
  "q1.cmp":"बोर्ड पर: {P} पर {r} % वार्षिक, साल में {k} बार चक्रवृद्धि, {n} वर्ष। भावी मूल्य ज्ञात करें।",
  "q1.dep":"बोर्ड पर: {P} की मशीन का हर वर्ष {r} % मूल्यह्रास (ह्रासमान शेष)। {n} वर्ष बाद मूल्य ज्ञात करें।",
  "q1.loan":"बोर्ड पर: {P} का ऋण {r} % वार्षिक पर {n} वर्ष, साल में {k} किस्तें। हर किस्त और कुल ब्याज ज्ञात करें।",
  "q1.ann":"बोर्ड पर: हर अवधि के अंत में {m} बचाए जाते हैं, साल में {k} अवधियाँ, {n} वर्ष, {r} % पर। अंतिम राशि ज्ञात करें।",
  "q1.inf":"बोर्ड पर: {P} पर {n} वर्ष {r} % वार्षिक मिलता है और मुद्रास्फीति {i} % वार्षिक है। आज के पैसे में वास्तविक मूल्य ज्ञात करें।",
  "q2":"{P} को {r} % वार्षिक दर पर तिमाही चक्रवृद्धि से लगाया गया। {n} वर्ष बाद मूल्य ज्ञात करें।",
  "q3":"{P} में खरीदी गई वैन हर वर्ष {d} % मूल्य खोती है। कितने पूरे वर्षों बाद उसका मूल्य पहली बार आधी कीमत से कम होगा?",
  "q4":"{P} का ऋण {r} % वार्षिक पर {n} वर्षों में मासिक चुकाया जाता है। मासिक किस्त ज्ञात करें।",
  "q5":"{n} वर्ष तक हर महीने के अंत में {m} बचाए जाते हैं, {r} % वार्षिक, मासिक चक्रवृद्धि। अंतिम राशि ज्ञात करें।",
  "q6":"भोजन की एक टोकरी आज {P} की है। {i} % वार्षिक मुद्रास्फीति से {n} वर्ष बाद इसकी कीमत क्या होगी?"
 },
 te:{
  "name":"ఆర్థిక గణితం: రుణాలు, యాన్యుటీలు, డబ్బు కాల విలువ",
  "fsub":"ప్రతి కాలంలో డబ్బు (1 + i) రెట్లు పెరుగుతుంది; రుణ వాయిదా N కాలాల తర్వాత బకాయిని తీర్చేస్తుంది",
  "idea":"డబ్బు కాల విలువ గణకం ఐదు సంఖ్యలను కలుపుతుంది: కాలాలు N, రేటు I%, ప్రస్తుత విలువ PV, క్రమ చెల్లింపు, భవిష్యత్ విలువ FV. ఏవైనా నాలుగు ఇస్తే ఐదవది వస్తుంది. మీరు చెల్లించే డబ్బు రుణాత్మకం, పొందేది ధనాత్మకం.",
  "p.md":"సందర్భం","p.P":"మొత్తం PV","p.r":"రేటు r (ఏటా %)","p.n":"సంవత్సరాలు n","p.k":"ఏడాదికి కాలాలు k","p.m":"ప్రతి కాలపు చెల్లింపు","p.i":"ద్రవ్యోల్బణం (ఏటా %)",
  "ex.savings":"🏦 చక్రవడ్డీతో పొదుపు","ex.car":"🚗 కారు విలువ: తగ్గుతున్న నిల్వ తరుగుదల","ex.home":"🏠 గృహ రుణం, రుణ విమోచన పట్టిక","ex.pension":"🐷 ప్రతి నెల పొదుపు (యాన్యుటీ)","ex.prices":"🛒 ధరలు, ద్రవ్యోల్బణం",
  "v.ip":"కాలానికి రేటు i","v.gain":"సంపాదించిన వడ్డీ","v.ear":"ప్రభావ వార్షిక రేటు","v.after":"n ఏళ్ల తర్వాత విలువ","v.lost":"తగ్గిన విలువ","v.half":"సగం కావడానికి ఏళ్లు","v.pmt":"కాలానికి వాయిదా","v.tot":"మొత్తం చెల్లింపు","v.int":"మొత్తం వడ్డీ","v.dep":"మొత్తం జమ","v.real":"వాస్తవ విలువ (నేటి డబ్బులో)","v.rr":"వాస్తవ వార్షిక రేటు",
  "c.year":"సంవత్సరం","c.k":"సం.","c.int":"వడ్డీ","c.prin":"అసలు","c.bal":"బకాయి","c.nom":"నామమాత్ర","c.real":"వాస్తవ",
  "c.title.cmp":"చక్రవడ్డీ","c.title.dep":"తరుగుదల","c.title.loan":"మిగిలిన రుణం","c.title.ann":"పొదుపు నిధి","c.title.inf":"వాస్తవ విలువ",
  "t1.cmp":"{P} పై ఏటా {r} %, ఏడాదికి {k} సార్లు చక్రవడ్డీ, {n} ఏళ్లలో {FV} అవుతుంది. ప్రభావ వార్షిక రేటు {ear} %.",
  "t2.cmp":"ఎక్కువ చక్రవడ్డీ కాలాలు కొంచెం ఎక్కువ ఇస్తాయి: వడ్డీపై వడ్డీ త్వరగా వస్తుంది. వార్షికం నుంచి నెలవారీకి పెరుగుదల, నెలవారీ నుంచి రోజువారీ కంటే పెద్దది.",
  "t1.dep":"ఏటా {r} % విలువ తగ్గితే {P}, {n} ఏళ్ల తర్వాత {FV} అవుతుంది. సుమారు {half} ఏళ్లలో సగం అవుతుంది.",
  "t2.dep":"తగ్గుతున్న నిల్వ అంటే ఏటా చిన్న విలువలో అదే శాతం, కాబట్టి వార్షిక నష్టం తగ్గుతుంది: (1 − r)ⁿ, ఎప్పుడూ సున్నా కాదు.",
  "t1.loan":"{P} అప్పు {r} % పై {n} ఏళ్లు, ఏడాదికి {k} వాయిదాలు: ప్రతి వాయిదా {pmt}, {N} వాయిదాలు, మొత్తం {tot}; అందులో {int} వడ్డీ.",
  "t2.loan":"రుణ విమోచన పట్టికలో వాయిదా 1 = {i1} వడ్డీ + {p1} అసలు. బకాయి తక్కువ కాబట్టి తర్వాతి వాయిదాల్లో ఎక్కువగా అసలు ఉంటుంది.",
  "t1.ann":"ప్రతి కాలం {m} పొదుపు (ఏడాదికి {k}), {n} ఏళ్లు, {r} % పై: మీరు {dep} జమ చేసి {FV} పొందుతారు.",
  "t2.ann":"యాన్యుటీ అంటే సమాన చెల్లింపుల వరుస. దాని ప్రస్తుత విలువ {PV}, అదే వరుసను ఇచ్చే నేటి ఏకమొత్తం.",
  "t1.inf":"{P}, {r} % పై {FV} అవుతుంది, కానీ ధరలు ఏటా {i} % పెరుగుతాయి: నేటి డబ్బులో దాని విలువ {real}.",
  "t2.inf":"వాస్తవ రేటు ≈ వడ్డీ రేటు − ద్రవ్యోల్బణం; ఖచ్చితంగా (1 + r) ÷ (1 + i) − 1 = {rr} %. నేడు {P} ఉన్నది {n} ఏళ్ల తర్వాత {cost} అవుతుంది.",
  "t3":"అడగండి: గణకంలో ఒక సంఖ్య (N, I%, PV, చెల్లింపు లేదా FV) మార్చి, చూసే ముందే తెలియని విలువ ఎటు కదులుతుందో ఊహించండి.",
  "t4.savings":"బ్యాంకులు వార్షిక రేటు చెబుతాయి కానీ నెలకు లేదా త్రైమాసికానికి చక్రవడ్డీ వేస్తాయి; ప్రభావ వార్షిక రేటుతో పోల్చండి.",
  "t4.car":"కొత్తగా ఉన్నప్పుడు వేగంగా విలువ కోల్పోయే వాహనాలు, యంత్రాలకు వ్యాపారాలు, పన్ను నియమాలు తగ్గుతున్న నిల్వ తరుగుదల వాడతాయి.",
  "t4.home":"20–30 ఏళ్ల గృహ రుణంపై చాలా వడ్డీ పడుతుంది: పెద్ద ముందస్తు చెల్లింపు లేదా తక్కువ కాలం చాలా ఆదా చేస్తుంది.",
  "t4.pension":"నెలవారీ పొదుపు 10 ఏళ్లు ముందు మొదలుపెడితే చక్రవడ్డీ వల్ల చివరి నిధి దాదాపు రెట్టింపు అవుతుంది.",
  "t4.prices":"ద్రవ్యోల్బణం డబ్బు కొనుగోలు శక్తిని తగ్గిస్తుంది: విలువ నిలవాలంటే పొదుపు ద్రవ్యోల్బణం కంటే ఎక్కువ సంపాదించాలి.",
  "q1.cmp":"బోర్డుపై: {P} పై ఏటా {r} %, ఏడాదికి {k} సార్లు చక్రవడ్డీ, {n} ఏళ్లు. భవిష్యత్ విలువ కనుగొనండి.",
  "q1.dep":"బోర్డుపై: {P} విలువైన యంత్రం ఏటా {r} % తరుగుతుంది (తగ్గుతున్న నిల్వ). {n} ఏళ్ల తర్వాత విలువ కనుగొనండి.",
  "q1.loan":"బోర్డుపై: {P} రుణం ఏటా {r} % పై {n} ఏళ్లు, ఏడాదికి {k} వాయిదాలు. ప్రతి వాయిదా, మొత్తం వడ్డీ కనుగొనండి.",
  "q1.ann":"బోర్డుపై: ప్రతి కాలం చివర {m} పొదుపు, ఏడాదికి {k} కాలాలు, {n} ఏళ్లు, {r} % పై. చివరి మొత్తం కనుగొనండి.",
  "q1.inf":"బోర్డుపై: {P} పై {n} ఏళ్లు ఏటా {r} % వస్తుంది, ద్రవ్యోల్బణం ఏటా {i} %. నేటి డబ్బులో వాస్తవ విలువ కనుగొనండి.",
  "q2":"{P} ను ఏటా {r} % రేటుకు త్రైమాసిక చక్రవడ్డీకి పెట్టారు. {n} ఏళ్ల తర్వాత విలువ కనుగొనండి.",
  "q3":"{P} కు కొన్న వ్యాన్ ఏటా {d} % విలువ కోల్పోతుంది. ఎన్ని పూర్తి ఏళ్ల తర్వాత మొదటిసారి దాని విలువ సగం ధర కంటే తక్కువ అవుతుంది?",
  "q4":"{P} రుణాన్ని ఏటా {r} % పై {n} ఏళ్లలో నెలవారీ తీర్చాలి. నెలవారీ వాయిదా కనుగొనండి.",
  "q5":"{n} ఏళ్లు ప్రతి నెల చివర {m} పొదుపు, ఏటా {r} %, నెలవారీ చక్రవడ్డీ. చివరి మొత్తం కనుగొనండి.",
  "q6":"ఒక సరుకుల బుట్ట నేడు {P}. ఏటా {i} % ద్రవ్యోల్బణంతో {n} ఏళ్ల తర్వాత దాని ధర ఎంత?"
 },
 ta:{
  "name":"நிதிக் கணிதம்: கடன், ஆண்டுத்தொகை, பணத்தின் கால மதிப்பு",
  "fsub":"ஒவ்வொரு காலத்திலும் பணம் (1 + i) மடங்கு வளர்கிறது; கடன் தவணை N காலங்களுக்குப் பின் நிலுவையைத் தீர்க்கிறது",
  "idea":"பணத்தின் கால மதிப்புக் கணிப்பான் ஐந்து எண்களை இணைக்கிறது: காலங்கள் N, வீதம் I%, தற்போதைய மதிப்பு PV, சீரான செலுத்தம், எதிர்கால மதிப்பு FV. ஏதேனும் நான்கு கொடுத்தால் ஐந்தாவது கிடைக்கும். நீங்கள் செலுத்தும் பணம் குறை, பெறும் பணம் நிறை.",
  "p.md":"சூழல்","p.P":"தொகை PV","p.r":"வீதம் r (ஆண்டுக்கு %)","p.n":"ஆண்டுகள் n","p.k":"ஆண்டுக்குக் காலங்கள் k","p.m":"ஒவ்வொரு காலச் செலுத்தம்","p.i":"பணவீக்கம் (ஆண்டுக்கு %)",
  "ex.savings":"🏦 கூட்டு வட்டியுடன் சேமிப்பு","ex.car":"🚗 காரின் மதிப்பு: குறையும் இருப்புத் தேய்மானம்","ex.home":"🏠 வீட்டுக் கடன், கடன் தீர்வு அட்டவணை","ex.pension":"🐷 மாதந்தோறும் சேமிப்பு (ஆண்டுத்தொகை)","ex.prices":"🛒 விலைவாசி, பணவீக்கம்",
  "v.ip":"காலத்துக்கு வீதம் i","v.gain":"ஈட்டிய வட்டி","v.ear":"பயனுள்ள ஆண்டு வீதம்","v.after":"n ஆண்டுக்குப் பின் மதிப்பு","v.lost":"இழந்த மதிப்பு","v.half":"பாதியாக ஆண்டுகள்","v.pmt":"காலத்துக்குத் தவணை","v.tot":"மொத்தம் செலுத்தியது","v.int":"மொத்த வட்டி","v.dep":"மொத்த வைப்பு","v.real":"உண்மை மதிப்பு (இன்றைய பணத்தில்)","v.rr":"உண்மை ஆண்டு வீதம்",
  "c.year":"ஆண்டு","c.k":"எண்","c.int":"வட்டி","c.prin":"அசல்","c.bal":"நிலுவை","c.nom":"பெயரளவு","c.real":"உண்மை",
  "c.title.cmp":"கூட்டு வட்டி","c.title.dep":"தேய்மானம்","c.title.loan":"மீதக் கடன்","c.title.ann":"சேமிப்பு நிதி","c.title.inf":"உண்மை மதிப்பு",
  "t1.cmp":"{P} ஆண்டுக்கு {r} %, ஆண்டில் {k} முறை கூட்டு வட்டி, {n} ஆண்டில் {FV} ஆகிறது. பயனுள்ள ஆண்டு வீதம் {ear} %.",
  "t2.cmp":"அதிகக் கூட்டுக் காலங்கள் சற்று அதிகம் தரும்: வட்டிக்கு வட்டி விரைவில் வரும். ஆண்டிலிருந்து மாதத்துக்கான தாவல், மாதத்திலிருந்து நாளுக்கானதை விடப் பெரியது.",
  "t1.dep":"ஆண்டுதோறும் {r} % மதிப்பு குறைந்தால் {P}, {n} ஆண்டுக்குப் பின் {FV} ஆகிறது. சுமார் {half} ஆண்டில் பாதியாகும்.",
  "t2.dep":"குறையும் இருப்பு என்றால் ஒவ்வோர் ஆண்டும் சிறிய மதிப்பின் அதே சதவீதம்; எனவே ஆண்டு இழப்பு சுருங்கும்: (1 − r)ⁿ, பூஜ்யம் ஆகாது.",
  "t1.loan":"{P} கடன் {r} % இல் {n} ஆண்டு, ஆண்டுக்கு {k} தவணைகள்: ஒவ்வொரு தவணை {pmt}, {N} தவணைகள், மொத்தம் {tot}; அதில் {int} வட்டி.",
  "t2.loan":"கடன் தீர்வு அட்டவணையில் தவணை 1 = {i1} வட்டி + {p1} அசல். நிலுவை குறைவதால் பின்வரும் தவணைகள் பெரும்பாலும் அசல்.",
  "t1.ann":"ஒவ்வொரு காலமும் {m} சேமிப்பு (ஆண்டுக்கு {k}), {n} ஆண்டு, {r} % இல்: நீங்கள் {dep} வைப்பீர்கள், {FV} பெறுவீர்கள்.",
  "t2.ann":"ஆண்டுத்தொகை என்பது சம செலுத்தங்களின் வரிசை. அதன் தற்போதைய மதிப்பு {PV}, அதே வரிசையைத் தரும் இன்றைய ஒருமுறைத் தொகை.",
  "t1.inf":"{P}, {r} % இல் {FV} ஆகிறது; ஆனால் விலைகள் ஆண்டுக்கு {i} % உயர்கின்றன: இன்றைய பணத்தில் அதன் மதிப்பு {real}.",
  "t2.inf":"உண்மை வீதம் ≈ வட்டி வீதம் − பணவீக்கம்; சரியாக (1 + r) ÷ (1 + i) − 1 = {rr} %. இன்று {P} விலையுள்ளது {n} ஆண்டுக்குப் பின் {cost} ஆகும்.",
  "t3":"கேளுங்கள்: கணிப்பானில் ஒரு எண்ணை (N, I%, PV, செலுத்தம் அல்லது FV) மாற்றி, பார்க்கும் முன் தெரியாதது எந்தப் பக்கம் நகரும் என ஊகியுங்கள்.",
  "t4.savings":"வங்கிகள் ஆண்டு வீதம் சொல்லி மாதம் அல்லது காலாண்டுக்குக் கூட்டுகின்றன; பயனுள்ள ஆண்டு வீதத்தால் ஒப்பிடுங்கள்.",
  "t4.car":"புதிதாக இருக்கும்போது விரைவில் மதிப்பிழக்கும் வாகனங்கள், இயந்திரங்களுக்கு நிறுவனங்களும் வரி விதிகளும் குறையும் இருப்புத் தேய்மானம் பயன்படுத்துகின்றன.",
  "t4.home":"20–30 ஆண்டு வீட்டுக் கடனில் மிக அதிக வட்டி: பெரிய முன்பணம் அல்லது குறுகிய காலம் நிறைய சேமிக்கும்.",
  "t4.pension":"மாதச் சேமிப்பை 10 ஆண்டு முன்பே தொடங்கினால் கூட்டு வட்டியால் இறுதி நிதி ஏறக்குறைய இரட்டிப்பாகும்.",
  "t4.prices":"பணவீக்கம் பணத்தின் வாங்கும் திறனைக் குறைக்கிறது: மதிப்பைக் காக்கவே சேமிப்பு பணவீக்கத்தைவிட அதிகம் ஈட்ட வேண்டும்.",
  "q1.cmp":"பலகையில்: {P} ஆண்டுக்கு {r} %, ஆண்டில் {k} முறை கூட்டு வட்டி, {n} ஆண்டு. எதிர்கால மதிப்பைக் காண்க.",
  "q1.dep":"பலகையில்: {P} மதிப்புள்ள இயந்திரம் ஆண்டுக்கு {r} % தேய்கிறது (குறையும் இருப்பு). {n} ஆண்டுக்குப் பின் மதிப்பைக் காண்க.",
  "q1.loan":"பலகையில்: {P} கடன் ஆண்டுக்கு {r} % இல் {n} ஆண்டு, ஆண்டுக்கு {k} தவணைகள். ஒவ்வொரு தவணையும் மொத்த வட்டியும் காண்க.",
  "q1.ann":"பலகையில்: ஒவ்வொரு காலத்தின் முடிவில் {m} சேமிப்பு, ஆண்டுக்கு {k} காலங்கள், {n} ஆண்டு, {r} %. இறுதித் தொகையைக் காண்க.",
  "q1.inf":"பலகையில்: {P} க்கு {n} ஆண்டு ஆண்டுக்கு {r} % கிடைக்கிறது; பணவீக்கம் ஆண்டுக்கு {i} %. இன்றைய பணத்தில் உண்மை மதிப்பைக் காண்க.",
  "q2":"{P} ஆண்டுக்கு {r} % இல் காலாண்டுக் கூட்டு வட்டியில் முதலிடப்பட்டது. {n} ஆண்டுக்குப் பின் மதிப்பைக் காண்க.",
  "q3":"{P} க்கு வாங்கிய வேன் ஆண்டுக்கு {d} % மதிப்பை இழக்கிறது. எத்தனை முழு ஆண்டுகளுக்குப் பின் முதன்முறையாக அதன் மதிப்பு பாதி விலைக்குக் கீழ் வரும்?",
  "q4":"{P} கடன் ஆண்டுக்கு {r} % இல் {n} ஆண்டுகளில் மாதந்தோறும் செலுத்தப்படுகிறது. மாதத் தவணையைக் காண்க.",
  "q5":"{n} ஆண்டு ஒவ்வொரு மாத முடிவிலும் {m} சேமிப்பு, ஆண்டுக்கு {r} %, மாதக் கூட்டு வட்டி. இறுதித் தொகையைக் காண்க.",
  "q6":"ஒரு உணவுக் கூடை இன்று {P}. ஆண்டுக்கு {i} % பணவீக்கத்தில் {n} ஆண்டுக்குப் பின் அதன் விலை என்ன?"
 },
 kn:{
  "name":"ಹಣಕಾಸು ಗಣಿತ: ಸಾಲ, ವರ್ಷಾಶನ, ಹಣದ ಕಾಲ ಮೌಲ್ಯ",
  "fsub":"ಪ್ರತಿ ಅವಧಿಯಲ್ಲಿ ಹಣ (1 + i) ಪಟ್ಟು ಬೆಳೆಯುತ್ತದೆ; ಸಾಲದ ಕಂತು N ಅವಧಿಗಳ ನಂತರ ಬಾಕಿ ತೀರಿಸುತ್ತದೆ",
  "idea":"ಹಣದ ಕಾಲ ಮೌಲ್ಯದ ಗಣಕ ಐದು ಸಂಖ್ಯೆಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ: ಅವಧಿಗಳು N, ದರ I%, ಪ್ರಸ್ತುತ ಮೌಲ್ಯ PV, ನಿಯಮಿತ ಪಾವತಿ, ಭವಿಷ್ಯ ಮೌಲ್ಯ FV. ಯಾವುದೇ ನಾಲ್ಕು ಕೊಟ್ಟರೆ ಐದನೆಯದು ಸಿಗುತ್ತದೆ. ನೀವು ಕೊಡುವ ಹಣ ಋಣ, ಪಡೆಯುವ ಹಣ ಧನ.",
  "p.md":"ಸಂದರ್ಭ","p.P":"ಮೊತ್ತ PV","p.r":"ದರ r (ವರ್ಷಕ್ಕೆ %)","p.n":"ವರ್ಷಗಳು n","p.k":"ವರ್ಷಕ್ಕೆ ಅವಧಿಗಳು k","p.m":"ಪ್ರತಿ ಅವಧಿಯ ಪಾವತಿ","p.i":"ಹಣದುಬ್ಬರ (ವರ್ಷಕ್ಕೆ %)",
  "ex.savings":"🏦 ಚಕ್ರಬಡ್ಡಿಯ ಉಳಿತಾಯ","ex.car":"🚗 ಕಾರಿನ ಮೌಲ್ಯ: ಇಳಿಯುವ ಶೇಷ ಸವಕಳಿ","ex.home":"🏠 ಗೃಹ ಸಾಲ ಮತ್ತು ಭೋಗ್ಯ ಪಟ್ಟಿ","ex.pension":"🐷 ಪ್ರತಿ ತಿಂಗಳು ಉಳಿತಾಯ (ವರ್ಷಾಶನ)","ex.prices":"🛒 ಬೆಲೆಗಳು ಮತ್ತು ಹಣದುಬ್ಬರ",
  "v.ip":"ಅವಧಿಗೆ ದರ i","v.gain":"ಗಳಿಸಿದ ಬಡ್ಡಿ","v.ear":"ಪರಿಣಾಮಕಾರಿ ವಾರ್ಷಿಕ ದರ","v.after":"n ವರ್ಷದ ನಂತರ ಮೌಲ್ಯ","v.lost":"ಕಳೆದ ಮೌಲ್ಯ","v.half":"ಅರ್ಧವಾಗಲು ವರ್ಷಗಳು","v.pmt":"ಅವಧಿಗೆ ಕಂತು","v.tot":"ಒಟ್ಟು ಪಾವತಿ","v.int":"ಒಟ್ಟು ಬಡ್ಡಿ","v.dep":"ಒಟ್ಟು ಠೇವಣಿ","v.real":"ನೈಜ ಮೌಲ್ಯ (ಇಂದಿನ ಹಣದಲ್ಲಿ)","v.rr":"ನೈಜ ವಾರ್ಷಿಕ ದರ",
  "c.year":"ವರ್ಷ","c.k":"ಸಂ.","c.int":"ಬಡ್ಡಿ","c.prin":"ಅಸಲು","c.bal":"ಬಾಕಿ","c.nom":"ನಾಮಮಾತ್ರ","c.real":"ನೈಜ",
  "c.title.cmp":"ಚಕ್ರಬಡ್ಡಿ","c.title.dep":"ಸವಕಳಿ","c.title.loan":"ಉಳಿದ ಸಾಲ","c.title.ann":"ಉಳಿತಾಯ ನಿಧಿ","c.title.inf":"ನೈಜ ಮೌಲ್ಯ",
  "t1.cmp":"{P} ಮೇಲೆ ವರ್ಷಕ್ಕೆ {r} %, ವರ್ಷಕ್ಕೆ {k} ಬಾರಿ ಚಕ್ರಬಡ್ಡಿ, {n} ವರ್ಷದಲ್ಲಿ {FV} ಆಗುತ್ತದೆ. ಪರಿಣಾಮಕಾರಿ ವಾರ್ಷಿಕ ದರ {ear} %.",
  "t2.cmp":"ಹೆಚ್ಚು ಚಕ್ರಬಡ್ಡಿ ಅವಧಿಗಳು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಕೊಡುತ್ತವೆ: ಬಡ್ಡಿಗೆ ಬಡ್ಡಿ ಬೇಗ ಬರುತ್ತದೆ. ವಾರ್ಷಿಕದಿಂದ ಮಾಸಿಕಕ್ಕೆ ಏರಿಕೆ, ಮಾಸಿಕದಿಂದ ದೈನಿಕಕ್ಕಿಂತ ದೊಡ್ಡದು.",
  "t1.dep":"ಪ್ರತಿ ವರ್ಷ {r} % ಮೌಲ್ಯ ಕಳೆದರೆ {P}, {n} ವರ್ಷದ ನಂತರ {FV} ಆಗುತ್ತದೆ. ಸುಮಾರು {half} ವರ್ಷದಲ್ಲಿ ಅರ್ಧವಾಗುತ್ತದೆ.",
  "t2.dep":"ಇಳಿಯುವ ಶೇಷ ಎಂದರೆ ಪ್ರತಿ ವರ್ಷ ಚಿಕ್ಕ ಮೌಲ್ಯದ ಅದೇ ಶೇಕಡಾ; ಆದ್ದರಿಂದ ವಾರ್ಷಿಕ ನಷ್ಟ ಕುಗ್ಗುತ್ತದೆ: (1 − r)ⁿ, ಎಂದಿಗೂ ಸೊನ್ನೆ ಆಗದು.",
  "t1.loan":"{P} ಸಾಲ {r} % ದರದಲ್ಲಿ {n} ವರ್ಷ, ವರ್ಷಕ್ಕೆ {k} ಕಂತುಗಳು: ಪ್ರತಿ ಕಂತು {pmt}, {N} ಕಂತುಗಳು, ಒಟ್ಟು {tot}; ಅದರಲ್ಲಿ {int} ಬಡ್ಡಿ.",
  "t2.loan":"ಭೋಗ್ಯ ಪಟ್ಟಿಯಲ್ಲಿ ಕಂತು 1 = {i1} ಬಡ್ಡಿ + {p1} ಅಸಲು. ಬಾಕಿ ಕಡಿಮೆ ಆದ್ದರಿಂದ ನಂತರದ ಕಂತುಗಳು ಹೆಚ್ಚಾಗಿ ಅಸಲು.",
  "t1.ann":"ಪ್ರತಿ ಅವಧಿ {m} ಉಳಿತಾಯ (ವರ್ಷಕ್ಕೆ {k}), {n} ವರ್ಷ, {r} % ದರದಲ್ಲಿ: ನೀವು {dep} ಠೇವಣಿ ಇಟ್ಟು {FV} ಪಡೆಯುತ್ತೀರಿ.",
  "t2.ann":"ವರ್ಷಾಶನ ಎಂದರೆ ಸಮಾನ ಪಾವತಿಗಳ ಸರಣಿ. ಅದರ ಪ್ರಸ್ತುತ ಮೌಲ್ಯ {PV}, ಅದೇ ಸರಣಿಯನ್ನು ಕೊಡುವ ಇಂದಿನ ಒಂದೇ ಮೊತ್ತ.",
  "t1.inf":"{P}, {r} % ದರದಲ್ಲಿ {FV} ಆಗುತ್ತದೆ, ಆದರೆ ಬೆಲೆಗಳು ವರ್ಷಕ್ಕೆ {i} % ಏರುತ್ತವೆ: ಇಂದಿನ ಹಣದಲ್ಲಿ ಅದರ ಮೌಲ್ಯ {real}.",
  "t2.inf":"ನೈಜ ದರ ≈ ಬಡ್ಡಿ ದರ − ಹಣದುಬ್ಬರ; ನಿಖರವಾಗಿ (1 + r) ÷ (1 + i) − 1 = {rr} %. ಇಂದು {P} ಬೆಲೆಯದು {n} ವರ್ಷದ ನಂತರ {cost} ಆಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಗಣಕದಲ್ಲಿ ಒಂದು ಸಂಖ್ಯೆ (N, I%, PV, ಪಾವತಿ ಅಥವಾ FV) ಬದಲಿಸಿ, ನೋಡುವ ಮೊದಲೇ ಅಜ್ಞಾತ ಯಾವ ಕಡೆ ಚಲಿಸುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.",
  "t4.savings":"ಬ್ಯಾಂಕುಗಳು ವಾರ್ಷಿಕ ದರ ಹೇಳಿ ಮಾಸಿಕ ಅಥವಾ ತ್ರೈಮಾಸಿಕ ಚಕ್ರಬಡ್ಡಿ ಹಾಕುತ್ತವೆ; ಪರಿಣಾಮಕಾರಿ ವಾರ್ಷಿಕ ದರದಿಂದ ಹೋಲಿಸಿ.",
  "t4.car":"ಹೊಸದಾಗಿದ್ದಾಗ ವೇಗವಾಗಿ ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುವ ವಾಹನ, ಯಂತ್ರಗಳಿಗೆ ವ್ಯಾಪಾರಗಳು ಮತ್ತು ತೆರಿಗೆ ನಿಯಮಗಳು ಇಳಿಯುವ ಶೇಷ ಸವಕಳಿ ಬಳಸುತ್ತವೆ.",
  "t4.home":"20–30 ವರ್ಷದ ಗೃಹ ಸಾಲದಲ್ಲಿ ತುಂಬಾ ಬಡ್ಡಿ: ದೊಡ್ಡ ಮುಂಗಡ ಅಥವಾ ಕಡಿಮೆ ಅವಧಿ ಬಹಳ ಉಳಿಸುತ್ತದೆ.",
  "t4.pension":"ಮಾಸಿಕ ಉಳಿತಾಯವನ್ನು 10 ವರ್ಷ ಮೊದಲೇ ಆರಂಭಿಸಿದರೆ ಚಕ್ರಬಡ್ಡಿಯಿಂದ ಅಂತಿಮ ನಿಧಿ ಸುಮಾರು ದ್ವಿಗುಣವಾಗಬಹುದು.",
  "t4.prices":"ಹಣದುಬ್ಬರ ಹಣದ ಕೊಳ್ಳುವ ಶಕ್ತಿಯನ್ನು ಕುಗ್ಗಿಸುತ್ತದೆ: ಮೌಲ್ಯ ಉಳಿಸಲೇ ಉಳಿತಾಯ ಹಣದುಬ್ಬರಕ್ಕಿಂತ ಹೆಚ್ಚು ಗಳಿಸಬೇಕು.",
  "q1.cmp":"ಫಲಕದಲ್ಲಿ: {P} ಮೇಲೆ ವರ್ಷಕ್ಕೆ {r} %, ವರ್ಷಕ್ಕೆ {k} ಬಾರಿ ಚಕ್ರಬಡ್ಡಿ, {n} ವರ್ಷ. ಭವಿಷ್ಯ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.dep":"ಫಲಕದಲ್ಲಿ: {P} ಮೌಲ್ಯದ ಯಂತ್ರ ವರ್ಷಕ್ಕೆ {r} % ಸವೆಯುತ್ತದೆ (ಇಳಿಯುವ ಶೇಷ). {n} ವರ್ಷದ ನಂತರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.loan":"ಫಲಕದಲ್ಲಿ: {P} ಸಾಲ ವರ್ಷಕ್ಕೆ {r} % ದರದಲ್ಲಿ {n} ವರ್ಷ, ವರ್ಷಕ್ಕೆ {k} ಕಂತುಗಳು. ಪ್ರತಿ ಕಂತು ಮತ್ತು ಒಟ್ಟು ಬಡ್ಡಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.ann":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ಅವಧಿಯ ಕೊನೆಯಲ್ಲಿ {m} ಉಳಿತಾಯ, ವರ್ಷಕ್ಕೆ {k} ಅವಧಿಗಳು, {n} ವರ್ಷ, {r} %. ಅಂತಿಮ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.inf":"ಫಲಕದಲ್ಲಿ: {P} ಗೆ {n} ವರ್ಷ ವರ್ಷಕ್ಕೆ {r} % ಸಿಗುತ್ತದೆ, ಹಣದುಬ್ಬರ ವರ್ಷಕ್ಕೆ {i} %. ಇಂದಿನ ಹಣದಲ್ಲಿ ನೈಜ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{P} ಅನ್ನು ವರ್ಷಕ್ಕೆ {r} % ದರದಲ್ಲಿ ತ್ರೈಮಾಸಿಕ ಚಕ್ರಬಡ್ಡಿಗೆ ಹೂಡಲಾಗಿದೆ. {n} ವರ್ಷದ ನಂತರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{P} ಗೆ ಕೊಂಡ ವ್ಯಾನ್ ವರ್ಷಕ್ಕೆ {d} % ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಎಷ್ಟು ಪೂರ್ಣ ವರ್ಷಗಳ ನಂತರ ಮೊದಲ ಬಾರಿಗೆ ಅದರ ಮೌಲ್ಯ ಅರ್ಧ ಬೆಲೆಗಿಂತ ಕಡಿಮೆ ಆಗುತ್ತದೆ?",
  "q4":"{P} ಸಾಲವನ್ನು ವರ್ಷಕ್ಕೆ {r} % ದರದಲ್ಲಿ {n} ವರ್ಷಗಳಲ್ಲಿ ಮಾಸಿಕವಾಗಿ ತೀರಿಸಲಾಗುತ್ತದೆ. ಮಾಸಿಕ ಕಂತು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"{n} ವರ್ಷ ಪ್ರತಿ ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ {m} ಉಳಿತಾಯ, ವರ್ಷಕ್ಕೆ {r} %, ಮಾಸಿಕ ಚಕ್ರಬಡ್ಡಿ. ಅಂತಿಮ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಒಂದು ಆಹಾರದ ಬುಟ್ಟಿ ಇಂದು {P}. ವರ್ಷಕ್ಕೆ {i} % ಹಣದುಬ್ಬರದಲ್ಲಿ {n} ವರ್ಷದ ನಂತರ ಅದರ ಬೆಲೆ ಎಷ್ಟು?"
 }
},
kw:{
  en:{law:["time value of money","tvm solver","amortisation","amortization","annuity","annuities","inflation","present value","future value","reducing balance"],
    ex:{savings:["savings account","compounded quarterly","compounded monthly","fixed deposit"],car:["car value","reducing balance depreciation","depreciation"],home:["home loan","mortgage","amortisation table","amortization schedule"],pension:["pension","save 200 every month","retirement saving","annuity"],prices:["prices rise","inflation","real value"]},
    fmw:["time value of money","amortisation","annuity"],param:{P:["amount","principal"],r:["rate"],n:["years"],m:["payment"]}},
  es:{law:["valor del dinero en el tiempo","amortización","anualidad","inflación","valor presente","valor futuro","matemática financiera"],
    ex:{savings:["cuenta de ahorro","capitalización trimestral","depósito a plazo"],car:["valor del coche","depreciación"],home:["préstamo hipotecario","hipoteca","tabla de amortización"],pension:["jubilación","pensión","anualidad"],prices:["precios suben","inflación","valor real"]},
    fmw:["matemática financiera","tabla de amortización","anualidad"],param:{P:["monto","capital"],r:["tasa"],n:["años"]}},
  hi:{law:["मुद्रा का समय मूल्य","परिशोधन","वार्षिकी","मुद्रास्फीति","वर्तमान मूल्य","भावी मूल्य","वित्तीय गणित"],
    ex:{savings:["बचत खाता","सावधि जमा"],car:["कार का मूल्य","मूल्यह्रास"],home:["गृह ऋण","परिशोधन तालिका"],pension:["पेंशन","वार्षिकी","सेवानिवृत्ति"],prices:["कीमतें बढ़","मुद्रास्फीति","महँगाई"]},
    fmw:["परिशोधन","वार्षिकी","मुद्रास्फीति","वित्तीय गणित","भावी मूल्य"],param:{P:["राशि","मूलधन"],r:["दर"],n:["वर्ष"]}},
  te:{law:["డబ్బు కాల విలువ","రుణ విమోచన","యాన్యుటీ","ద్రవ్యోల్బణం","ప్రస్తుత విలువ","భవిష్యత్ విలువ","ఆర్థిక గణితం"],
    ex:{savings:["పొదుపు ఖాతా","ఫిక్స్డ్ డిపాజిట్"],car:["కారు విలువ","తరుగుదల"],home:["గృహ రుణం","రుణ విమోచన పట్టిక"],pension:["పింఛను","యాన్యుటీ","పదవీ విరమణ"],prices:["ధరలు పెరుగు","ద్రవ్యోల్బణం"]},
    fmw:["రుణ విమోచన","యాన్యుటీ","ద్రవ్యోల్బణ","తరుగుదల"],param:{P:["మొత్తం","అసలు"],r:["రేటు"],n:["సంవత్సరాలు"]}},
  ta:{law:["பணத்தின் கால மதிப்பு","கடன் தீர்வு","ஆண்டுத்தொகை","பணவீக்கம்","தற்போதைய மதிப்பு","எதிர்கால மதிப்பு","நிதிக் கணிதம்"],
    ex:{savings:["சேமிப்புக் கணக்கு","நிலை வைப்பு"],car:["காரின் மதிப்பு","தேய்மானம்"],home:["வீட்டுக் கடன்","கடன் தீர்வு அட்டவணை"],pension:["ஓய்வூதியம்","ஆண்டுத்தொகை"],prices:["விலைவாசி","பணவீக்க"]},
    fmw:["கடன் தீர்வு","ஆண்டுத்தொகை","பணவீக்க","வீட்டுக் கடன்"],param:{P:["தொகை","அசல்"],r:["வீதம்"],n:["ஆண்டு"]}},
  kn:{law:["ಹಣದ ಕಾಲ ಮೌಲ್ಯ","ಭೋಗ್ಯ","ವರ್ಷಾಶನ","ಹಣದುಬ್ಬರ","ಪ್ರಸ್ತುತ ಮೌಲ್ಯ","ಭವಿಷ್ಯ ಮೌಲ್ಯ","ಹಣಕಾಸು ಗಣಿತ"],
    ex:{savings:["ಉಳಿತಾಯ ಖಾತೆ","ನಿಶ್ಚಿತ ಠೇವಣಿ"],car:["ಕಾರಿನ ಮೌಲ್ಯ","ಸವಕಳಿ"],home:["ಗೃಹ ಸಾಲ","ಭೋಗ್ಯ ಪಟ್ಟಿ"],pension:["ಪಿಂಚಣಿ","ವರ್ಷಾಶನ"],prices:["ಬೆಲೆ ಏರಿಕೆ","ಹಣದುಬ್ಬರ"]},
    fmw:["ಭೋಗ್ಯ","ವರ್ಷಾಶನ","ಹಣದುಬ್ಬರ","ಸವಕಳಿ","ಗೃಹ ಸಾಲ"],param:{P:["ಮೊತ್ತ","ಅಸಲು"],r:["ದರ"],n:["ವರ್ಷ"]}}
}
});
})(window.TB);
