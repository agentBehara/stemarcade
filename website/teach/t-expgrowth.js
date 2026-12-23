// Exponential Growth & Decay vs Linear Change — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='expgrowth', tx=TB.tr(ID);
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const S=pick([[[2,6,18,54],'exp','÷ = 3'],[[5,8,11,14],'lin','− = 3'],[[1,4,9,16],'quad','Δ² = 2'],[[80,40,20,10],'exp','÷ = ½'],[[30,25,20,15],'lin','− = −5']]);
  return [{q:tx('qm',{y:S[0].join(', ')}),steps:[tx('sm1'),S[2]],ans:tx('m.'+S[1])}]; };
const V=['⤴','▤','⇄'];   // race (linear vs exponential), table (differences vs ratios), exponential and its logarithm
const vi=v=>Math.max(0,V.indexOf(v));
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).split('').map(ch=>ch==='-'?'⁻':SUP[+ch]).join('');
const big=v=>{ if(!isFinite(v)) return '—'; const a=Math.abs(v); if(a<1e6) return fmt(v); const e=Math.floor(Math.log10(a)); return fmt(v/Math.pow(10,e),2)+' × 10'+sup(e); };   // short form for huge values
const sg=v=>(v<0?'− ':'+ ')+big(Math.abs(v));
TB.topic({
id:ID, subj:'math', ord:21.5, short:"y = a · bˣ",
hint:[],
route:[{re:'exponential (growth|decay|function|model)|growth factor|decay factor|linear (vs|versus|or|and) exponential|exponential (vs|versus|or|and) linear|y\\s*=\\s*\\d*\\.?\\d*\\s*[·*×]?\\s*\\(?\\d+\\.?\\d*\\)?\\s*\\^\\s*[xt]|crecimiento exponencial|decaimiento exponencial|चरघातांकी|ఘాతీయ|அடுக்குக்குறி வளர்ச்சி|அடுக்குக்குறி சிதைவு|ಘಾತೀಯ',s:16}],
formula:'y = a · bˣ,  b = 1 + r',
params:{ v:{l:'p.v',choice:V}, a:{l:'p.a',u:'',min:0.1,max:20000,step:0.1}, r:{l:'p.r',u:'%',min:-60,max:150,step:1}, d:{l:'p.d',u:'',min:-500,max:2000,step:1}, x:{l:'p.x',u:'',min:1,max:30,step:1} },
examples:[
  {id:'bacteria',set:{v:V[0],a:50,r:100,d:60,x:8},col:'#7cb342'},
  {id:'savings',set:{v:V[1],a:1000,r:8,d:80,x:15},col:'#ffb300'},
  {id:'medicine',set:{v:V[0],a:500,r:-20,d:-40,x:10},col:'#ec407a'},
  {id:'car',set:{v:V[2],a:12,r:-15,d:-1,x:10},col:'#42a5f5'}
],
calc(p){ const a=Math.max(0.1,+p.a||0.1), r=clamp(+p.r||0,-60,150), d=+p.d||0, x=clamp(Math.round(+p.x||1),1,30), b=1+r/100, view=vi(p.v);
  const E=k=>a*Math.pow(b,k), L=k=>a+d*k, y=E(x), lin=L(x);
  let cross=-1; if(b>1) for(let k=1;k<=200;k++){ if(E(k)>L(k)&&E(k-1)<=L(k-1)){ cross=k; } if(cross>0) break; }
  const dbl=b>1?Math.log(2)/Math.log(b):b<1?Math.log(0.5)/Math.log(b):NaN;
  return {a,r,d,x,b,view,E,L,y,lin,cross,dbl,grow:b>1,flat:Math.abs(r)<0.5,bm:Math.pow(b,1/12)}; },
vals(p,r,ex){ const u=exT(this,ex,'u');
  return [[tx('v.model'),'y = '+fmt(r.a)+' · '+fmt(r.b,3)+'ˣ'],[tx('v.b'),fmt(r.b,3)+' ('+(r.r>=0?'+':'')+fmt(r.r)+' %)'],[tx('v.y',{x:r.x}),big(r.y)+u],[tx('v.lin'),'y = '+fmt(r.a)+' '+sg(r.d)+'x → '+big(r.lin)+u],
    [tx(r.grow?'v.dbl':'v.half'),r.flat?'—':fmt(r.dbl,2)+' '+exT(this,ex,'step')],[tx('v.cross'),r.cross>0?String(r.cross):'—'],[tx('v.sub'),fmt(r.bm,4)+' ('+fmt((r.bm-1)*100,2)+' %)']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=ex.id, a=fmt(r.a), b=fmt(r.b,3), R=fmt(Math.abs(r.r)), x=r.x, D=fmt(Math.abs(r.d)), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  // H = steps of one hour (bacteria, medicine), Y = steps of one year (savings, car).
  const T={bacteria:'H',savings:'Y',medicine:'H',car:'Y'}[id]||'H', u=id==='savings'?'':S('u_'+id), ab=S('about');
  const ap=v=>Math.abs(v*10-Math.round(v*10))<1e-9?'':ab, sg=r.r>=0?'+':'−';
  out.push(S('start_'+id,{a})+' '+S((r.flat?'flat':r.grow?'grow':'shrink')+T,{R})+' '+S((r.d>=0?'add':'take')+T,{D,u}));
  out.push(S('idea'));
  out.push(r.flat?S('mulFlat',{a,u}):S('mul'+T+(x===1?'1':'N'),{sg,R,b,x,a,u,Y:big(r.y),ab:Math.abs(r.y*100-Math.round(r.y*100))<1e-6&&r.y<1e6?'':ab}));
  const one=Math.abs(r.dbl-1)<1e-9, hl=r.flat?'':' '+S((r.grow?'dbl':'half')+T+(one?'1':'N'),{ap:ap(r.dbl),n:fmt(r.dbl,1)});
  if(r.view===0){ out.push(S(r.lin<0?'lineNeg':'line',{a,sg:r.d>=0?'+':'−',D,x,L:big(r.lin).replace('-','−'),u})+' '+(r.grow?(r.cross>0?S('cross'+T,{k:r.cross}):S('ahead')):'')+hl);
    out.push(S('try0')); }
  else if(r.view===1){ out.push(S('table',{D,b})+hl);
    out.push(S('try1')); }
  else { out.push(S('mirror'+T)+hl);
    out.push(S('try2')); }
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const u=exT(this,ex,'u'), o={a:fmt(r.a),b:fmt(r.b,3),r:fmt(Math.abs(r.r)),x:r.x,y:big(r.y),d:fmt(r.d),L:big(r.lin),u,c:r.cross,h:fmt(r.dbl,2),st:exT(this,ex,'step'),bm:fmt(r.bm,4),rm:fmt((r.bm-1)*100,2)};
  const t1=r.flat?tx('t1.flat',o):tx(r.grow?'t1.g':'t1.d',o);
  const t3=r.flat?tx('t3.flat',o):r.grow?(r.cross>0?tx('t3.g',o):tx('t3.g0',o)):tx('t3.d',o);
  return [t1,tx('t2',o),t3,tx('t4.'+r.view,o),tx('t5.'+ex.id,o),tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){ const ph=t>=999?1:(t%8)/8, view=r.view, u=exT(this,ex,'u');
  sky(c,W,H); c.save();
  label(c,exT(this,ex,'what'),30,28,THEME.ink,16,'left'); label(c,tx('c.v'+view),30,60,THEME.gold,15,'left');
  if(view===0){ // race: exponential vs linear over the steps
    const X0=90, X1=900, Y0=470, Y1=120, n=r.x, xe=n*clamp(ph*1.25,0,1);
    let ymax=0, ymin=0; for(let k=0;k<=n;k++){ ymax=Math.max(ymax,r.E(k),r.L(k)); ymin=Math.min(ymin,r.L(k)); } if(ymax-ymin<1e-9) ymax=ymin+1;
    const X=k=>X0+k/n*(X1-X0), Y=v=>Y0-(v-ymin)/(ymax-ymin)*(Y0-Y1);
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right';
    for(let i=0;i<=4;i++){ const v=ymin+(ymax-ymin)*i/4; c.beginPath(); c.moveTo(X0,Y(v)); c.lineTo(X1,Y(v)); c.stroke(); c.fillText(big(v),X0-6,Y(v)+4); }
    c.textAlign='center'; const sk=Math.max(1,Math.ceil(n/10)); for(let k=0;k<=n;k+=sk) c.fillText(String(k),X(k),Y0+18);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y1); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
    if(ymin<0){ c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(X0,Y(0)); c.lineTo(X1,Y(0)); c.stroke(); }
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(exT(this,ex,'xl'),(X0+X1)/2,Y0+40,X1-X0);
    const curve=(f,col,dash)=>{ c.strokeStyle=col; c.lineWidth=3.5; c.setLineDash(dash||[]); c.beginPath(); for(let s=0;s<=xe+1e-9;s+=n/200){ const x=X(s), y=Y(f(s)); s?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); c.setLineDash([]); };
    curve(r.L,THEME.vel,[10,7]); curve(r.E,ex.col);
    for(let k=0;k<=Math.floor(xe);k++){ c.fillStyle=ex.col; c.beginPath(); c.arc(X(k),Y(r.E(k)),4.5,0,7); c.fill(); }
    if(ph>=0.8||t>=999){ const yA=Math.max(Y1+30,Y(r.E(n))+(r.E(n)>r.L(n)?-18:18)), yB=Math.max(Y1+30,Y(r.L(n))+(r.E(n)>r.L(n)?18:-18)); label(c,'y = '+fmt(r.a)+' · '+fmt(r.b,3)+'ˣ',X(n)-14,yA,ex.col,14,'right'); label(c,'y = '+fmt(r.a)+' '+sg(r.d)+'x',X(n)-14,Math.abs(yB-yA)<26?yA+28:yB,THEME.vel,14,'right'); }
    if(r.cross>0&&r.cross<=n){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(X(r.cross),Y(r.E(r.cross)),10,0,7); c.stroke(); label(c,tx('c.cross',{k:r.cross}),X(r.cross),Y(r.E(r.cross))-24,THEME.gold,13); } }
  if(view===1){ // table: equal differences vs equal ratios
    const rows=Math.min(r.x,8), x0=60, y0=100, rh=40, cw=[90,130,120,110,130,120];
    const heads=[tx('c.step'),tx('c.exp'),tx('c.diff'),tx('c.ratio'),tx('c.lin'),tx('c.diff')];
    let xx=x0; heads.forEach((h,i)=>{ c.fillStyle=THEME.panel; c.fillRect(xx+1,y0,cw[i]-2,rh-2); c.fillStyle=i===3?THEME.gold:i===5?THEME.vel:THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(h,xx+cw[i]/2,y0+24,cw[i]-8); xx+=cw[i]; });
    const shown=t>=999?rows+1:Math.min(rows+1,Math.floor(ph*1.4*(rows+2)));
    for(let k=0;k<shown;k++){ const y=y0+(k+1)*rh, E0=r.E(k), cells=[String(k),big(E0),k?sg(E0-r.E(k-1)):'',k?'× '+fmt(E0/r.E(k-1),3):'',big(r.L(k)),k?sg(r.d):''];
      xx=x0; cells.forEach((s,i)=>{ c.fillStyle=k%2?'rgba(57,208,255,0.06)':'rgba(57,208,255,0.12)'; c.fillRect(xx+1,y,cw[i]-2,rh-2); c.fillStyle=i===3?THEME.gold:i===5?THEME.vel:THEME.ink; c.font='700 15px '+CF; c.textAlign='center'; c.fillText(s,xx+cw[i]/2,y+25,cw[i]-8); xx+=cw[i]; }); }
    label(c,tx('c.rule'),x0,y0+(rows+2)*rh+18,THEME.good,14,'left'); }
  if(view===2){ // y = bˣ and its inverse y = log_b x, mirrored in y = x
    const X0=200, X1=760, Y0=500, Y1=100, lo=-4, hi=8, X=v=>X0+(v-lo)/(hi-lo)*(X1-X0), Y=v=>Y0-(v-lo)/(hi-lo)*(Y0-Y1);
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=lo;v<=hi;v+=2){ c.beginPath(); c.moveTo(X(v),Y1); c.lineTo(X(v),Y0); c.moveTo(X0,Y(v)); c.lineTo(X1,Y(v)); c.stroke(); }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),Y1); c.lineTo(X(0),Y0); c.moveTo(X0,Y(0)); c.lineTo(X1,Y(0)); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; for(let v=lo;v<=hi;v+=2) if(v) { c.fillText(String(v),X(v),Y(0)+16); c.fillText(String(v),X(0)-12,Y(v)+4); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.moveTo(X(lo),Y(lo)); c.lineTo(X(hi),Y(hi)); c.stroke(); c.setLineDash([]);
    const kk=clamp(ph*1.3,0,1), b=r.b;
    const plot=(f,col,from,to)=>{ c.strokeStyle=col; c.lineWidth=3.5; c.beginPath(); let on=false; for(let s=from;s<=from+(to-from)*kk;s+=0.02){ const v=f(s); if(!isFinite(v)||v<lo-1||v>hi+1){ on=false; continue; } const px=X(s), py=Y(v); on?c.lineTo(px,py):c.moveTo(px,py); on=true; } c.stroke(); };
    c.save(); c.beginPath(); c.rect(X0,Y1,X1-X0,Y0-Y1); c.clip();
    plot(s=>Math.pow(b,s),ex.col,lo,hi);
    if(!r.flat) plot(s=>Math.log(s)/Math.log(b),THEME.force,0.02,hi);
    c.restore();
    c.fillStyle=ex.col; c.beginPath(); c.arc(X(0),Y(1),6,0,7); c.fill(); label(c,'(0, 1)',X(0)+12,Y(1)-14,ex.col,13,'left');
    if(!r.flat){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(1),Y(0),6,0,7); c.fill(); label(c,'(1, 0)',X(1)+8,Y(0)+18,THEME.force,13,'left'); }
    label(c,'y = '+fmt(b,3)+'ˣ',X1+10,140,ex.col,15,'left'); label(c,r.flat?tx('c.nolog'):'y = log₍'+fmt(b,3)+'₎ x',X1+10,172,THEME.force,15,'left'); label(c,'y = x',X1+10,204,THEME.muted,14,'left');
    label(c,tx('c.asym'),X1+10,250,THEME.muted,13,'left'); }
  readout(c,['y = '+fmt(r.a)+' · '+fmt(r.b,3)+'ˣ','x = '+r.x+' → y = '+big(r.y)+u,tx(r.grow?'c.dbl':'c.half')+' ≈ '+(r.flat?'—':fmt(r.dbl,2)+' '+exT(this,ex,'step'))],W-300,14);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ const u=exT(this,ex,'u'), st=exT(this,ex,'step');
  const cur={from:true,q:tx('q1.'+ex.id,{a:fmt(r.a),r:fmt(Math.abs(r.r)),x:r.x}),steps:[`b = 1 ${r.r>=0?'+':'−'} ${fmt(Math.abs(r.r)/100,3)} = ${fmt(r.b,3)}`,`y = ${fmt(r.a)} × ${fmt(r.b,3)}^${r.x} = ${big(r.y)}`,r.flat?tx('s1f'):tx(r.grow?'s1g':'s1d',{h:fmt(r.dbl,2),st})],ans:big(r.y)+u};
  // 2: linear or exponential from a table
  const isExp=pick([true,false]), s0=pick([2,3,5,10]), f=pick([2,3]), dd=pick([3,4,6]);
  const seq=[0,1,2,3].map(k=>isExp?s0*Math.pow(f,k):s0+dd*k);
  const q2={q:tx('q2',{s:seq.join(', ')}),steps:[tx('s2a',{d:[1,2,3].map(k=>seq[k]-seq[k-1]).join(', ')}),tx('s2b',{q:[1,2,3].map(k=>fmt(seq[k]/seq[k-1],3)).join(', ')})],ans:tx(isExp?'a2e':'a2l',{f,d:dd})};
  // 3: exponential through two points
  const a3=pick([2,3,5,10]), b3=pick([2,3,1.5]), n3=pick([2,3]), y3=a3*Math.pow(b3,n3);
  const q3={q:tx('q3',{a:a3,n:n3,y:fmt(y3)}),steps:[`a = ${a3}`,`${a3} · b^${n3} = ${fmt(y3)} → b^${n3} = ${fmt(y3/a3)} → b = ${fmt(b3)}`],ans:`y = ${a3} · ${fmt(b3)}ˣ`};
  // 4: annual rate → monthly rate
  const r4=pick([6,9,12,15]), bm=Math.pow(1+r4/100,1/12);
  const q4={q:tx('q4',{r:r4}),steps:[`b = 1.${r4<10?'0'+r4:r4}`,`b^(1/12) = 1.${r4<10?'0'+r4:r4}^(1/12) = ${fmt(bm,5)}`],ans:tx('a4',{m:fmt((bm-1)*100,3)})};
  // 5: read the parameters of a model
  const a5=pick([200,500,800]), r5=pick([-30,-20,-10,5,10,25]), b5=1+r5/100;
  const q5={q:tx('q5',{a:a5,b:fmt(b5,2)}),steps:[tx('s5a',{a:a5}),tx(r5<0?'s5d':'s5g',{b:fmt(b5,2),r:Math.abs(r5)})],ans:tx(r5<0?'a5d':'a5g',{a:a5,r:Math.abs(r5)})};
  // 6: when does doubling pass adding?
  const a6=pick([1,2,5]), d6=pick([20,30,50]); let k6=1; while(a6*Math.pow(2,k6)<=a6+d6*k6) k6++;
  const q6={q:tx('q6',{a:a6,d:d6}),steps:[tx('s6',{k:k6-1,e:a6*Math.pow(2,k6-1),l:a6+d6*(k6-1)}),tx('s6',{k:k6,e:a6*Math.pow(2,k6),l:a6+d6*k6})],ans:tx('a6',{k:k6})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  if(x.has(q,K.vlog)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vtab)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vrace)) setP('v',V[0],tx('c.v0'));
  const dec=x.has(q,K.decw), dbl=x.has(q,K.dblw), half=x.has(q,K.halfw);
  if(dbl) setP('r',100,tx('u.dbl')); if(half) setP('r',-50,tx('u.half'));
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ const bef=low.slice(Math.max(0,n.at-22),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,20);
    if(/^\s*%/.test(aft)){ n.kind='used'; setP('r',dec?-n.v:n.v); return; }
    const sc={a:Math.max(last(bef,K.aw),x.has(aft.slice(0,8),K.aa)?0:-1),d:last(bef,K.dw),x:Math.max(last(bef,K.xw),x.has(aft,K.xa)?0:-1)};
    const k=Object.keys(sc).filter(k=>sc[k]>=0).sort((a,b)=>sc[b]-sc[a])[0]; if(!k) return; n.kind='used'; setP(k,k==='d'&&dec?-n.v:n.v); }); },
tests:[
  ["en","exponential growth of bacteria: start with 50, doubles every hour, after 8 hours, compare with adding 60 per hour","bacteria",{"v":"⤴","a":50,"r":100,"x":8,"d":60}],
  ["en","savings grow 8% per year as an exponential function, start 1000, table of differences and ratios, after 15 years","savings",{"v":"▤","a":1000,"r":8,"x":15}],
  ["en","exponential decay of medicine in the blood: 500 mg, loses 20% each hour, after 10 hours","medicine",{"a":500,"r":-20,"x":10}],
  ["en","car value exponential decay, loses 15% per year, start 12 thousand, logarithm graph","car",{"v":"⇄","r":-15,"a":12}],
  ["es","crecimiento exponencial de bacterias: empiezan 50 y se duplican cada hora","bacteria",{"a":50,"r":100}],
  ["es","decaimiento exponencial de un medicamento: pierde 20% cada hora","medicine",{"r":-20}],
  ["hi","बैक्टीरिया की चरघातांकी वृद्धि, हर घंटे दोगुने","bacteria",{"r":100}],
  ["hi","बचत की चरघातांकी वृद्धि 8% प्रति वर्ष","savings",{"r":8}],
  ["te","మందు ఘాతీయ క్షయం, ప్రతి గంటకు 20% తగ్గుతుంది","medicine",{"r":-20}],
  ["te","పొదుపు ఘాతీయ వృద్ధి 8% ప్రతి సంవత్సరం","savings",{"r":8}],
  ["ta","கார் மதிப்பு அடுக்குக்குறி சிதைவு, ஆண்டுக்கு 15% குறைவு","car",{"r":-15}],
  ["ta","பாக்டீரியா அடுக்குக்குறி வளர்ச்சி","bacteria",{}],
  ["kn","ಕಾರಿನ ಮೌಲ್ಯ ಘಾತೀಯ ಕ್ಷಯ, ವರ್ಷಕ್ಕೆ 15% ಕಡಿಮೆ","car",{"r":-15}],
  ["kn","ಔಷಧಿ ಘಾತೀಯ ಕ್ಷಯ ರಕ್ತದಲ್ಲಿ","medicine",{}]
],
i18n:{
 en:{
  "sw.u_bacteria":" bacteria","sw.u_medicine":" mg","sw.u_car":" thousand","sw.about":"about ","sw.start_bacteria":"A school lab dish starts with {a} bacteria.","sw.start_savings":"You save {a}.","sw.start_medicine":"A patient gets {a} mg (milligrams) of a medicine.","sw.start_car":"A new car is worth {a} thousand.","sw.flatH":"Each hour the amount stays the same (per cent means \"out of 100\").","sw.growH":"Each hour the amount grows by {R}% (per cent means \"out of 100\").","sw.shrinkH":"Each hour the amount shrinks by {R}% (per cent means \"out of 100\").","sw.flatY":"Each year the amount stays the same (per cent means \"out of 100\").","sw.growY":"Each year the amount grows by {R}% (per cent means \"out of 100\").","sw.shrinkY":"Each year the amount shrinks by {R}% (per cent means \"out of 100\").","sw.addH":"We compare it with a plan that adds the same {D}{u} each hour.","sw.takeH":"We compare it with a plan that takes away the same {D}{u} each hour.","sw.addY":"We compare it with a plan that adds the same {D}{u} each year.","sw.takeY":"We compare it with a plan that takes away the same {D}{u} each year.","sw.idea":"<b>Linear</b> change adds the same amount every step. <b>Exponential</b> change multiplies by the same number every step.","sw.mulFlat":"At 0% the multiplier is exactly 1, so the amount stays at <b>{a}{u}</b>.","sw.mulH1":"Multiplier: 1 {sg} {R} ÷ 100 = {b}. After {x} hour: multiply {a} by {b}, {x} time: {ab}<b>{Y}{u}</b>.","sw.mulHN":"Multiplier: 1 {sg} {R} ÷ 100 = {b}. After {x} hours: multiply {a} by {b}, {x} times: {ab}<b>{Y}{u}</b>.","sw.mulY1":"Multiplier: 1 {sg} {R} ÷ 100 = {b}. After {x} year: multiply {a} by {b}, {x} time: {ab}<b>{Y}{u}</b>.","sw.mulYN":"Multiplier: 1 {sg} {R} ÷ 100 = {b}. After {x} years: multiply {a} by {b}, {x} times: {ab}<b>{Y}{u}</b>.","sw.dblH1":"It doubles {ap}every hour.","sw.dblHN":"It doubles {ap}every {n} hours.","sw.dblY1":"It doubles {ap}every year.","sw.dblYN":"It doubles {ap}every {n} years.","sw.halfH1":"It halves {ap}every hour.","sw.halfHN":"It halves {ap}every {n} hours.","sw.halfY1":"It halves {ap}every year.","sw.halfYN":"It halves {ap}every {n} years.","sw.line":"The straight line: {a} {sg} {D} × {x} = {L}{u}.","sw.lineNeg":"The straight line: {a} {sg} {D} × {x} = {L}{u} (below 0, which a real amount cannot be).","sw.crossH":"The curve passes the line at hour {k} (gold circle), then races ahead.","sw.crossY":"The curve passes the line at year {k} (gold circle), then races ahead.","sw.ahead":"The curve is ahead of the line the whole time.","sw.try0":"Try it: raise the rate. The curve bends up faster and passes the straight line sooner.","sw.table":"In the table, the linear column changes by the same {D} each row. The exponential column is multiplied by the same {b} each row.","sw.try1":"Try it: set the rate to 0. The exponential column stops changing.","sw.mirrorH":"The dashed line y = x is a mirror. The curve's mirror image is the <b>logarithm</b>: it answers \"how many hours to reach this amount?\"","sw.mirrorY":"The dashed line y = x is a mirror. The curve's mirror image is the <b>logarithm</b>: it answers \"how many years to reach this amount?\"","sw.try2":"Try it: move the rate below 0 and above 0. The curve and its mirror image flip direction.",
  "g1":"Choosing a model: equal differences → linear; equal ratios → exponential; differences that change by equal amounts → quadratic (a polynomial); a rule that changes at a breakpoint → piecewise. Every model has limits: real growth slows when food or space runs out, and a fitted model is only trusted inside the range of the data.","qm":"A quantity measured at equal time steps reads {y}. Which model fits best: linear, exponential or quadratic?","sm1":"Check differences, ratios and second differences","m.exp":"exponential (equal ratios)","m.lin":"linear (equal differences)","m.quad":"quadratic (equal second differences)",
  "name":"Exponential Growth & Decay vs Linear Change",
  "fsub":"growth factor b = 1 + r (r = rate per step);  b > 1 grows, 0 < b < 1 decays;  linear adds the same amount each step, exponential multiplies by the same factor",
  "idea":"Linear change adds the same amount every step; exponential change multiplies by the same factor every step. Exponential growth starts slowly but always overtakes any linear growth in the end.",
  "p.v":"view","p.a":"starting amount a","p.r":"rate per step r","p.d":"linear model: add per step","p.x":"steps x",
  "ex.bacteria":"🦠 Bacteria in a lab dish","ex.savings":"🏦 Savings with compound growth","ex.medicine":"💊 Medicine in the blood","ex.car":"🚗 Value of a car",
  "bacteria.what":"🦠 bacteria doubling every hour (school lab)","savings.what":"🏦 savings growing every year","medicine.what":"💊 medicine left in the blood each hour (mg)","car.what":"🚗 car value each year (thousands)",
  "bacteria.u":" bacteria","savings.u":"","medicine.u":" mg","car.u":" thousand","bacteria.step":"hours","savings.step":"years","medicine.step":"hours","car.step":"years",
  "bacteria.xl":"hours","savings.xl":"years","medicine.xl":"hours","car.xl":"years",
  "v.model":"exponential model","v.b":"growth factor b","v.y":"after {x} steps","v.lin":"linear model","v.dbl":"doubling time","v.half":"half-life","v.cross":"exponential passes linear at step","v.sub":"factor per twelfth b^(1/12)",
  "t1.g":"Start at {a} and multiply by b = {b} each step (+{r} %). After {x} steps: {a} × {b}^{x} = {y}{u}.",
  "t1.d":"Start at {a} and multiply by b = {b} each step (−{r} %). After {x} steps: {a} × {b}^{x} = {y}{u}.",
  "t1.flat":"With r = 0 the factor is b = 1: the amount stays at {a}{u}. That is neither growth nor decay.",
  "t2":"The linear model adds the same amount ({d}) each step: after {x} steps it is {L}{u}. Linear: equal differences. Exponential: equal ratios.",
  "t3.g":"The exponential model passes the linear one at step {c} and then leaves it far behind. Doubling time ≈ {h} {st}.",
  "t3.g0":"Here the exponential is already ahead from the start. Doubling time ≈ {h} {st}: every {h} {st} the amount doubles.",
  "t3.d":"Decay: half-life ≈ {h} {st}. The amount gets closer and closer to 0 but never reaches it (the asymptote is y = 0).",
  "t3.flat":"Slide r above 0 for growth or below 0 for decay and watch the curve bend.",
  "t4.0":"Race: the dashed line is linear, the curve is exponential. Exponential starts slower but ends far ahead.",
  "t4.1":"Table: the linear column has equal differences; the exponential column has equal ratios (× {b} each step).",
  "t4.2":"y = bˣ always passes (0, 1); its mirror image in y = x is the logarithm y = log_b x, which passes (1, 0). The logarithm answers 'how many steps to reach a value?'",
  "t5.bacteria":"Bacteria split in two, so the number doubles: 50 become 12,800 in 8 hours. That is why hand washing matters!",
  "t5.savings":"Compound growth earns growth on growth. Simple growth (linear) adds the same amount every year.",
  "t5.medicine":"Doctors use the half-life to plan doses: after a few half-lives very little medicine is left.",
  "t5.car":"A car loses the same percentage each year, so it loses the most value in the first years.",
  "t6":"Change the step: if the rate is {r} % per year, the factor per month is b^(1/12) = {bm}, about {rm} % per month.",
  "q1.bacteria":"On the board: {a} bacteria double ({r} % growth) every hour. How many after {x} hours? Find the doubling time.",
  "q1.savings":"On the board: savings of {a} grow by {r} % per year. How much after {x} years? Find the doubling time.",
  "q1.medicine":"On the board: {a} mg of medicine decreases by {r} % per hour. How much is left after {x} hours? Find the half-life.",
  "q1.car":"On the board: a car worth {a} thousand loses {r} % per year. What is it worth after {x} years? Find the half-life.",
  "s1g":"Doubling time = ln 2 ÷ ln b ≈ {h} {st}","s1d":"Half-life = ln 0.5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: no change",
  "q2":"Is this table linear or exponential? y = {s}","s2a":"Differences: {d}","s2b":"Ratios: {q}","a2e":"exponential: equal ratios (× {f})","a2l":"linear: equal differences (+{d})",
  "q3":"An exponential function y = a · bˣ passes through (0, {a}) and ({n}, {y}). Find a and b.",
  "q4":"Savings grow by {r} % per year. What is the equivalent growth rate per month?","a4":"about {m} % per month",
  "q5":"A model is y = {a} · {b}ˣ. What do {a} and {b} mean?","s5a":"a = {a}: the amount at the start (x = 0)","s5g":"b = {b} > 1: growth of {r} % per step","s5d":"b = {b} < 1: decay of {r} % per step",
  "a5g":"starts at {a}, grows {r} % per step","a5d":"starts at {a}, decays {r} % per step",
  "q6":"Plan A starts at {a} and doubles every week. Plan B starts at {a} and adds {d} every week. In which week is plan A first bigger?","s6":"Week {k}: A = {e}, B = {l}","a6":"week {k}",
  "c.v0":"linear vs exponential race","c.v1":"table: differences and ratios","c.v2":"exponential and logarithm","c.cross":"passes at step {k}","c.step":"step","c.exp":"exponential","c.diff":"difference","c.ratio":"ratio","c.lin":"linear",
  "c.rule":"linear: equal differences · exponential: equal ratios","c.nolog":"b = 1: no logarithm","c.asym":"asymptotes: y = 0 and x = 0","c.dbl":"doubling time","c.half":"half-life",
  "u.dbl":"doubles each step: r = 100 %","u.half":"halves each step: r = −50 %"
 },
 es:{
  "sw.u_bacteria":" bacterias","sw.u_medicine":" mg","sw.u_car":" mil","sw.about":"unos ","sw.start_bacteria":"Una placa del laboratorio escolar empieza con {a} bacterias.","sw.start_savings":"Ahorras {a}.","sw.start_medicine":"Un paciente recibe {a} mg (miligramos) de un medicamento.","sw.start_car":"Un coche nuevo vale {a} mil.","sw.flatH":"Cada hora la cantidad se queda igual (por ciento significa \"de cada 100\").","sw.growH":"Cada hora la cantidad crece un {R}% (por ciento significa \"de cada 100\").","sw.shrinkH":"Cada hora la cantidad baja un {R}% (por ciento significa \"de cada 100\").","sw.flatY":"Cada año la cantidad se queda igual (por ciento significa \"de cada 100\").","sw.growY":"Cada año la cantidad crece un {R}% (por ciento significa \"de cada 100\").","sw.shrinkY":"Cada año la cantidad baja un {R}% (por ciento significa \"de cada 100\").","sw.addH":"Lo comparamos con un plan que suma los mismos {D}{u} cada hora.","sw.takeH":"Lo comparamos con un plan que resta los mismos {D}{u} cada hora.","sw.addY":"Lo comparamos con un plan que suma los mismos {D}{u} cada año.","sw.takeY":"Lo comparamos con un plan que resta los mismos {D}{u} cada año.","sw.idea":"El cambio <b>lineal</b> suma la misma cantidad en cada paso. El cambio <b>exponencial</b> multiplica por el mismo número en cada paso.","sw.mulFlat":"Al 0% el multiplicador es exactamente 1, así que la cantidad se queda en <b>{a}{u}</b>.","sw.mulH1":"Multiplicador: 1 {sg} {R} ÷ 100 = {b}. Tras {x} hora: multiplica {a} por {b}, {x} vez: {ab}<b>{Y}{u}</b>.","sw.mulHN":"Multiplicador: 1 {sg} {R} ÷ 100 = {b}. Tras {x} horas: multiplica {a} por {b}, {x} veces: {ab}<b>{Y}{u}</b>.","sw.mulY1":"Multiplicador: 1 {sg} {R} ÷ 100 = {b}. Tras {x} año: multiplica {a} por {b}, {x} vez: {ab}<b>{Y}{u}</b>.","sw.mulYN":"Multiplicador: 1 {sg} {R} ÷ 100 = {b}. Tras {x} años: multiplica {a} por {b}, {x} veces: {ab}<b>{Y}{u}</b>.","sw.dblH1":"Se duplica {ap}cada hora.","sw.dblHN":"Se duplica {ap}cada {n} horas.","sw.dblY1":"Se duplica {ap}cada año.","sw.dblYN":"Se duplica {ap}cada {n} años.","sw.halfH1":"Se reduce a la mitad {ap}cada hora.","sw.halfHN":"Se reduce a la mitad {ap}cada {n} horas.","sw.halfY1":"Se reduce a la mitad {ap}cada año.","sw.halfYN":"Se reduce a la mitad {ap}cada {n} años.","sw.line":"La recta: {a} {sg} {D} × {x} = {L}{u}.","sw.lineNeg":"La recta: {a} {sg} {D} × {x} = {L}{u} (por debajo de 0, algo imposible para una cantidad real).","sw.crossH":"La curva pasa a la recta en la hora {k} (círculo dorado) y luego se escapa hacia arriba.","sw.crossY":"La curva pasa a la recta en el año {k} (círculo dorado) y luego se escapa hacia arriba.","sw.ahead":"La curva va por delante de la recta todo el tiempo.","sw.try0":"Pruébalo: sube la tasa. La curva se dobla hacia arriba más rápido y pasa antes a la recta.","sw.table":"En la tabla, la columna lineal cambia en los mismos {D} en cada fila. La columna exponencial se multiplica por el mismo {b} en cada fila.","sw.try1":"Pruébalo: pon la tasa en 0. La columna exponencial deja de cambiar.","sw.mirrorH":"La recta discontinua y = x es un espejo. La imagen de la curva en el espejo es el <b>logaritmo</b>: responde a \"¿cuántas horas hacen falta para llegar a esta cantidad?\"","sw.mirrorY":"La recta discontinua y = x es un espejo. La imagen de la curva en el espejo es el <b>logaritmo</b>: responde a \"¿cuántos años hacen falta para llegar a esta cantidad?\"","sw.try2":"Pruébalo: mueve la tasa por debajo y por encima de 0. La curva y su imagen en el espejo cambian de sentido.",
  "g1":"Elegir un modelo: diferencias iguales → lineal; razones iguales → exponencial; diferencias que cambian en cantidades iguales → cuadrático (un polinomio); una regla que cambia en un punto de corte → por tramos. Todo modelo tiene límites: el crecimiento real se frena cuando falta comida o espacio, y un modelo ajustado solo es fiable dentro del rango de los datos.","qm":"Una magnitud medida a intervalos iguales da {y}. ¿Qué modelo se ajusta mejor: lineal, exponencial o cuadrático?","sm1":"Revisa diferencias, razones y segundas diferencias","m.exp":"exponencial (razones iguales)","m.lin":"lineal (diferencias iguales)","m.quad":"cuadrático (segundas diferencias iguales)",
  "name":"Crecimiento y decaimiento exponencial frente a cambio lineal",
  "fsub":"factor de crecimiento b = 1 + r (r = tasa por paso);  b > 1 crece, 0 < b < 1 decae;  lo lineal suma lo mismo cada paso, lo exponencial multiplica por el mismo factor",
  "idea":"El cambio lineal suma la misma cantidad en cada paso; el exponencial multiplica por el mismo factor. El crecimiento exponencial empieza despacio pero al final siempre supera a cualquier crecimiento lineal.",
  "p.v":"vista","p.a":"cantidad inicial a","p.r":"tasa por paso r","p.d":"modelo lineal: suma por paso","p.x":"pasos x",
  "ex.bacteria":"🦠 Bacterias en una placa","ex.savings":"🏦 Ahorros con crecimiento compuesto","ex.medicine":"💊 Medicamento en la sangre","ex.car":"🚗 Valor de un auto",
  "bacteria.what":"🦠 bacterias que se duplican cada hora (laboratorio escolar)","savings.what":"🏦 ahorros que crecen cada año","medicine.what":"💊 medicamento que queda en la sangre cada hora (mg)","car.what":"🚗 valor del auto cada año (miles)",
  "bacteria.u":" bacterias","savings.u":"","medicine.u":" mg","car.u":" mil","bacteria.step":"horas","savings.step":"años","medicine.step":"horas","car.step":"años",
  "bacteria.xl":"horas","savings.xl":"años","medicine.xl":"horas","car.xl":"años",
  "v.model":"modelo exponencial","v.b":"factor de crecimiento b","v.y":"tras {x} pasos","v.lin":"modelo lineal","v.dbl":"tiempo de duplicación","v.half":"vida media","v.cross":"lo exponencial supera a lo lineal en el paso","v.sub":"factor por doceavo b^(1/12)",
  "t1.g":"Empieza en {a} y multiplica por b = {b} cada paso (+{r} %). Tras {x} pasos: {a} × {b}^{x} = {y}{u}.",
  "t1.d":"Empieza en {a} y multiplica por b = {b} cada paso (−{r} %). Tras {x} pasos: {a} × {b}^{x} = {y}{u}.",
  "t1.flat":"Con r = 0 el factor es b = 1: la cantidad se queda en {a}{u}. No hay crecimiento ni decaimiento.",
  "t2":"El modelo lineal suma la misma cantidad ({d}) cada paso: tras {x} pasos vale {L}{u}. Lineal: diferencias iguales. Exponencial: razones iguales.",
  "t3.g":"El modelo exponencial supera al lineal en el paso {c} y luego lo deja muy atrás. Tiempo de duplicación ≈ {h} {st}.",
  "t3.g0":"Aquí lo exponencial va por delante desde el inicio. Tiempo de duplicación ≈ {h} {st}: cada {h} {st} la cantidad se duplica.",
  "t3.d":"Decaimiento: vida media ≈ {h} {st}. La cantidad se acerca cada vez más a 0 pero nunca llega (la asíntota es y = 0).",
  "t3.flat":"Mueve r por encima de 0 para crecer o por debajo de 0 para decaer y mira cómo se curva la gráfica.",
  "t4.0":"Carrera: la línea discontinua es lineal y la curva es exponencial. La exponencial empieza más lenta pero termina muy por delante.",
  "t4.1":"Tabla: la columna lineal tiene diferencias iguales; la exponencial tiene razones iguales (× {b} cada paso).",
  "t4.2":"y = bˣ siempre pasa por (0, 1); su reflejo en y = x es el logaritmo y = log_b x, que pasa por (1, 0). El logaritmo responde «¿cuántos pasos para llegar a un valor?».",
  "t5.bacteria":"Las bacterias se dividen en dos, así que su número se duplica: 50 se vuelven 12 800 en 8 horas. ¡Por eso importa lavarse las manos!",
  "t5.savings":"El crecimiento compuesto gana crecimiento sobre el crecimiento. El simple (lineal) suma lo mismo cada año.",
  "t5.medicine":"Los médicos usan la vida media para planear las dosis: tras unas pocas vidas medias queda muy poco medicamento.",
  "t5.car":"Un auto pierde el mismo porcentaje cada año, así que pierde más valor en los primeros años.",
  "t6":"Cambia el paso: si la tasa es {r} % al año, el factor mensual es b^(1/12) = {bm}, unos {rm} % al mes.",
  "q1.bacteria":"En la pizarra: {a} bacterias se duplican ({r} % de crecimiento) cada hora. ¿Cuántas hay tras {x} horas? Halla el tiempo de duplicación.",
  "q1.savings":"En la pizarra: unos ahorros de {a} crecen un {r} % al año. ¿Cuánto hay tras {x} años? Halla el tiempo de duplicación.",
  "q1.medicine":"En la pizarra: {a} mg de medicamento bajan un {r} % por hora. ¿Cuánto queda tras {x} horas? Halla la vida media.",
  "q1.car":"En la pizarra: un auto que vale {a} mil pierde un {r} % al año. ¿Cuánto vale tras {x} años? Halla la vida media.",
  "s1g":"Tiempo de duplicación = ln 2 ÷ ln b ≈ {h} {st}","s1d":"Vida media = ln 0,5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: no hay cambio",
  "q2":"¿Esta tabla es lineal o exponencial? y = {s}","s2a":"Diferencias: {d}","s2b":"Razones: {q}","a2e":"exponencial: razones iguales (× {f})","a2l":"lineal: diferencias iguales (+{d})",
  "q3":"Una función exponencial y = a · bˣ pasa por (0, {a}) y ({n}, {y}). Halla a y b.",
  "q4":"Unos ahorros crecen un {r} % al año. ¿Cuál es la tasa equivalente por mes?","a4":"cerca del {m} % al mes",
  "q5":"Un modelo es y = {a} · {b}ˣ. ¿Qué significan {a} y {b}?","s5a":"a = {a}: la cantidad al inicio (x = 0)","s5g":"b = {b} > 1: crecimiento del {r} % por paso","s5d":"b = {b} < 1: decaimiento del {r} % por paso",
  "a5g":"empieza en {a} y crece un {r} % por paso","a5d":"empieza en {a} y decae un {r} % por paso",
  "q6":"El plan A empieza en {a} y se duplica cada semana. El plan B empieza en {a} y suma {d} cada semana. ¿En qué semana es A mayor por primera vez?","s6":"Semana {k}: A = {e}, B = {l}","a6":"semana {k}",
  "c.v0":"carrera lineal frente a exponencial","c.v1":"tabla: diferencias y razones","c.v2":"exponencial y logaritmo","c.cross":"supera en el paso {k}","c.step":"paso","c.exp":"exponencial","c.diff":"diferencia","c.ratio":"razón","c.lin":"lineal",
  "c.rule":"lineal: diferencias iguales · exponencial: razones iguales","c.nolog":"b = 1: sin logaritmo","c.asym":"asíntotas: y = 0 y x = 0","c.dbl":"tiempo de duplicación","c.half":"vida media",
  "u.dbl":"se duplica cada paso: r = 100 %","u.half":"se reduce a la mitad cada paso: r = −50 %"
 },
 hi:{
  "sw.u_bacteria":" जीवाणु","sw.u_medicine":" mg","sw.u_car":" हज़ार","sw.about":"लगभग ","sw.start_bacteria":"स्कूल की प्रयोगशाला की एक तश्तरी में शुरुआत में {a} जीवाणु हैं।","sw.start_savings":"आप {a} बचाते हैं।","sw.start_medicine":"एक मरीज़ को किसी दवा की {a} mg (मिलीग्राम) खुराक मिलती है।","sw.start_car":"एक नई कार की कीमत {a} हज़ार है।","sw.flatH":"हर घंटे मात्रा वैसी ही रहती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.growH":"हर घंटे मात्रा {R}% बढ़ती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.shrinkH":"हर घंटे मात्रा {R}% घटती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.flatY":"हर साल मात्रा वैसी ही रहती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.growY":"हर साल मात्रा {R}% बढ़ती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.shrinkY":"हर साल मात्रा {R}% घटती है (प्रतिशत का अर्थ है \"100 में से\")।","sw.addH":"हम इसकी तुलना एक ऐसी योजना से करते हैं जो हर घंटे बराबर मात्रा जोड़ती है: {D}{u}।","sw.takeH":"हम इसकी तुलना एक ऐसी योजना से करते हैं जो हर घंटे बराबर मात्रा घटाती है: {D}{u}।","sw.addY":"हम इसकी तुलना एक ऐसी योजना से करते हैं जो हर साल बराबर मात्रा जोड़ती है: {D}{u}।","sw.takeY":"हम इसकी तुलना एक ऐसी योजना से करते हैं जो हर साल बराबर मात्रा घटाती है: {D}{u}।","sw.idea":"<b>रैखिक</b> परिवर्तन हर चरण में बराबर मात्रा जोड़ता है। <b>चरघातांकी</b> परिवर्तन हर चरण में एक ही संख्या से गुणा करता है।","sw.mulFlat":"0% पर गुणक ठीक 1 है, इसलिए मात्रा इतनी ही रहती है: <b>{a}{u}</b>।","sw.mulH1":"गुणक: 1 {sg} {R} ÷ 100 = {b}। {x} घंटे बाद: शुरुआती मात्रा {a} को गुणक {b} से {x} बार गुणा कीजिए: {ab}<b>{Y}{u}</b>।","sw.mulHN":"गुणक: 1 {sg} {R} ÷ 100 = {b}। {x} घंटे बाद: शुरुआती मात्रा {a} को गुणक {b} से {x} बार गुणा कीजिए: {ab}<b>{Y}{u}</b>।","sw.mulY1":"गुणक: 1 {sg} {R} ÷ 100 = {b}। {x} साल बाद: शुरुआती मात्रा {a} को गुणक {b} से {x} बार गुणा कीजिए: {ab}<b>{Y}{u}</b>।","sw.mulYN":"गुणक: 1 {sg} {R} ÷ 100 = {b}। {x} साल बाद: शुरुआती मात्रा {a} को गुणक {b} से {x} बार गुणा कीजिए: {ab}<b>{Y}{u}</b>।","sw.dblH1":"यह {ap}हर घंटे दोगुना हो जाता है।","sw.dblHN":"यह {ap}हर {n} घंटे में दोगुना हो जाता है।","sw.dblY1":"यह {ap}हर साल दोगुना हो जाता है।","sw.dblYN":"यह {ap}हर {n} साल में दोगुना हो जाता है।","sw.halfH1":"यह {ap}हर घंटे आधा हो जाता है।","sw.halfHN":"यह {ap}हर {n} घंटे में आधा हो जाता है।","sw.halfY1":"यह {ap}हर साल आधा हो जाता है।","sw.halfYN":"यह {ap}हर {n} साल में आधा हो जाता है।","sw.line":"सीधी रेखा: {a} {sg} {D} × {x} = {L}{u}।","sw.lineNeg":"सीधी रेखा: {a} {sg} {D} × {x} = {L}{u} (0 से नीचे, जो किसी असली मात्रा के लिए संभव नहीं)।","sw.crossH":"वक्र घंटा {k} पर रेखा से आगे निकलता है (सुनहरा घेरा), फिर तेज़ी से आगे भागता है।","sw.crossY":"वक्र साल {k} पर रेखा से आगे निकलता है (सुनहरा घेरा), फिर तेज़ी से आगे भागता है।","sw.ahead":"वक्र पूरे समय रेखा से आगे रहता है।","sw.try0":"करके देखिए: दर बढ़ाइए। वक्र और तेज़ी से ऊपर मुड़ता है और सीधी रेखा से जल्दी आगे निकलता है।","sw.table":"सारणी में रैखिक स्तंभ हर पंक्ति में बराबर मात्रा से बदलता है: {D}। चरघातांकी स्तंभ हर पंक्ति में एक ही गुणक से गुणा होता है: {b}।","sw.try1":"करके देखिए: दर 0 कीजिए। चरघातांकी स्तंभ बदलना बंद कर देता है।","sw.mirrorH":"टूटी रेखा y = x एक दर्पण है। वक्र का दर्पण प्रतिबिंब <b>लघुगणक</b> है: यह बताता है \"इस मात्रा तक पहुँचने में कितने घंटे लगेंगे?\"","sw.mirrorY":"टूटी रेखा y = x एक दर्पण है। वक्र का दर्पण प्रतिबिंब <b>लघुगणक</b> है: यह बताता है \"इस मात्रा तक पहुँचने में कितने साल लगेंगे?\"","sw.try2":"करके देखिए: दर को 0 से नीचे और 0 से ऊपर ले जाइए। वक्र और उसका दर्पण प्रतिबिंब दिशा पलट देते हैं।",
  "g1":"मॉडल चुनना: बराबर अंतर → रैखिक; बराबर अनुपात → घातांकीय; बराबर मात्रा से बदलते अंतर → द्विघाती (बहुपद); किसी बिंदु पर बदलता नियम → खंडशः। हर मॉडल की सीमाएँ हैं: भोजन या स्थान कम होने पर वास्तविक वृद्धि धीमी होती है, और बैठाया गया मॉडल केवल आँकड़ों की सीमा के भीतर भरोसेमंद है।","qm":"बराबर समय अंतराल पर मापी गई राशि {y} है। कौन-सा मॉडल सबसे उपयुक्त है: रैखिक, घातांकीय या द्विघाती?","sm1":"अंतर, अनुपात और दूसरे अंतर जाँचिए","m.exp":"घातांकीय (बराबर अनुपात)","m.lin":"रैखिक (बराबर अंतर)","m.quad":"द्विघाती (बराबर दूसरे अंतर)",
  "name":"चरघातांकी वृद्धि और क्षय बनाम रैखिक परिवर्तन",
  "fsub":"वृद्धि गुणक b = 1 + r (r = प्रति चरण दर);  b > 1 पर वृद्धि, 0 < b < 1 पर क्षय;  रैखिक में हर चरण समान मात्रा जुड़ती है, चरघातांकी में समान गुणक से गुणा होता है",
  "idea":"रैखिक परिवर्तन हर चरण में समान मात्रा जोड़ता है; चरघातांकी परिवर्तन हर चरण में समान गुणक से गुणा करता है। चरघातांकी वृद्धि धीरे शुरू होती है पर अंत में हमेशा रैखिक वृद्धि से आगे निकल जाती है।",
  "p.v":"दृश्य","p.a":"प्रारंभिक मात्रा a","p.r":"प्रति चरण दर r","p.d":"रैखिक मॉडल: प्रति चरण जोड़","p.x":"चरण x",
  "ex.bacteria":"🦠 प्रयोगशाला की तश्तरी में बैक्टीरिया","ex.savings":"🏦 चक्रवृद्धि बचत","ex.medicine":"💊 रक्त में दवा","ex.car":"🚗 कार का मूल्य",
  "bacteria.what":"🦠 हर घंटे दोगुने होते बैक्टीरिया (स्कूल प्रयोगशाला)","savings.what":"🏦 हर वर्ष बढ़ती बचत","medicine.what":"💊 हर घंटे रक्त में बची दवा (mg)","car.what":"🚗 हर वर्ष कार का मूल्य (हज़ार)",
  "bacteria.u":" बैक्टीरिया","savings.u":"","medicine.u":" mg","car.u":" हज़ार","bacteria.step":"घंटे","savings.step":"वर्ष","medicine.step":"घंटे","car.step":"वर्ष",
  "bacteria.xl":"घंटे","savings.xl":"वर्ष","medicine.xl":"घंटे","car.xl":"वर्ष",
  "v.model":"चरघातांकी मॉडल","v.b":"वृद्धि गुणक b","v.y":"{x} चरणों के बाद","v.lin":"रैखिक मॉडल","v.dbl":"दोगुना होने का समय","v.half":"अर्धायु","v.cross":"चरघातांकी रैखिक से आगे, चरण","v.sub":"बारहवें भाग का गुणक b^(1/12)",
  "t1.g":"{a} से शुरू कर हर चरण b = {b} से गुणा कीजिए (+{r} %)। {x} चरणों के बाद: {a} × {b}^{x} = {y}{u}।",
  "t1.d":"{a} से शुरू कर हर चरण b = {b} से गुणा कीजिए (−{r} %)। {x} चरणों के बाद: {a} × {b}^{x} = {y}{u}।",
  "t1.flat":"r = 0 पर गुणक b = 1 है: मात्रा {a}{u} पर ही रहती है। न वृद्धि, न क्षय।",
  "t2":"रैखिक मॉडल हर चरण समान मात्रा ({d}) जोड़ता है: {x} चरणों के बाद {L}{u}। रैखिक: समान अंतर। चरघातांकी: समान अनुपात।",
  "t3.g":"चरघातांकी मॉडल चरण {c} पर रैखिक से आगे निकलता है और फिर उसे बहुत पीछे छोड़ देता है। दोगुना होने का समय ≈ {h} {st}।",
  "t3.g0":"यहाँ चरघातांकी शुरू से ही आगे है। दोगुना होने का समय ≈ {h} {st}: हर {h} {st} में मात्रा दोगुनी होती है।",
  "t3.d":"क्षय: अर्धायु ≈ {h} {st}। मात्रा 0 के और पास आती जाती है पर कभी 0 नहीं होती (अनंतस्पर्शी y = 0)।",
  "t3.flat":"वृद्धि के लिए r को 0 से ऊपर या क्षय के लिए 0 से नीचे खिसकाइए और वक्र को मुड़ते देखिए।",
  "t4.0":"दौड़: बिंदुदार रेखा रैखिक है, वक्र चरघातांकी। चरघातांकी धीमे शुरू होकर बहुत आगे निकलता है।",
  "t4.1":"सारणी: रैखिक स्तंभ में अंतर समान हैं; चरघातांकी स्तंभ में अनुपात समान हैं (हर चरण × {b})।",
  "t4.2":"y = bˣ हमेशा (0, 1) से गुज़रता है; y = x में उसका प्रतिबिंब लघुगणक y = log_b x है, जो (1, 0) से गुज़रता है। लघुगणक बताता है: किसी मान तक पहुँचने में कितने चरण?",
  "t5.bacteria":"बैक्टीरिया दो में बँटते हैं, इसलिए संख्या दोगुनी होती है: 8 घंटों में 50 से 12,800। इसीलिए हाथ धोना ज़रूरी है!",
  "t5.savings":"चक्रवृद्धि में वृद्धि पर भी वृद्धि मिलती है। साधारण वृद्धि (रैखिक) हर वर्ष समान राशि जोड़ती है।",
  "t5.medicine":"डॉक्टर खुराक तय करने में अर्धायु का प्रयोग करते हैं: कुछ अर्धायु के बाद बहुत कम दवा बचती है।",
  "t5.car":"कार हर वर्ष समान प्रतिशत मूल्य खोती है, इसलिए शुरुआती वर्षों में सबसे अधिक मूल्य घटता है।",
  "t6":"चरण बदलिए: यदि दर {r} % प्रति वर्ष है, तो प्रति माह गुणक b^(1/12) = {bm}, लगभग {rm} % प्रति माह।",
  "q1.bacteria":"बोर्ड पर: {a} बैक्टीरिया हर घंटे दोगुने ({r} % वृद्धि) होते हैं। {x} घंटे बाद कितने? दोगुना होने का समय ज्ञात कीजिए।",
  "q1.savings":"बोर्ड पर: {a} की बचत {r} % प्रति वर्ष बढ़ती है। {x} वर्ष बाद कितनी? दोगुना होने का समय ज्ञात कीजिए।",
  "q1.medicine":"बोर्ड पर: {a} mg दवा हर घंटे {r} % घटती है। {x} घंटे बाद कितनी बची? अर्धायु ज्ञात कीजिए।",
  "q1.car":"बोर्ड पर: {a} हज़ार मूल्य की कार हर वर्ष {r} % मूल्य खोती है। {x} वर्ष बाद मूल्य कितना? अर्धायु ज्ञात कीजिए।",
  "s1g":"दोगुना होने का समय = ln 2 ÷ ln b ≈ {h} {st}","s1d":"अर्धायु = ln 0.5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: कोई परिवर्तन नहीं",
  "q2":"यह सारणी रैखिक है या चरघातांकी? y = {s}","s2a":"अंतर: {d}","s2b":"अनुपात: {q}","a2e":"चरघातांकी: समान अनुपात (× {f})","a2l":"रैखिक: समान अंतर (+{d})",
  "q3":"चरघातांकी फलन y = a · bˣ बिंदुओं (0, {a}) और ({n}, {y}) से गुज़रता है। a और b ज्ञात कीजिए।",
  "q4":"बचत {r} % प्रति वर्ष बढ़ती है। समतुल्य मासिक वृद्धि दर कितनी है?","a4":"लगभग {m} % प्रति माह",
  "q5":"एक मॉडल y = {a} · {b}ˣ है। {a} और {b} का अर्थ क्या है?","s5a":"a = {a}: शुरुआत (x = 0) में मात्रा","s5g":"b = {b} > 1: प्रति चरण {r} % वृद्धि","s5d":"b = {b} < 1: प्रति चरण {r} % क्षय",
  "a5g":"{a} से शुरू, प्रति चरण {r} % वृद्धि","a5d":"{a} से शुरू, प्रति चरण {r} % क्षय",
  "q6":"योजना A {a} से शुरू होकर हर सप्ताह दोगुनी होती है। योजना B {a} से शुरू होकर हर सप्ताह {d} जोड़ती है। किस सप्ताह A पहली बार बड़ी होगी?","s6":"सप्ताह {k}: A = {e}, B = {l}","a6":"सप्ताह {k}",
  "c.v0":"रैखिक बनाम चरघातांकी दौड़","c.v1":"सारणी: अंतर और अनुपात","c.v2":"चरघातांकी और लघुगणक","c.cross":"चरण {k} पर आगे","c.step":"चरण","c.exp":"चरघातांकी","c.diff":"अंतर","c.ratio":"अनुपात","c.lin":"रैखिक",
  "c.rule":"रैखिक: समान अंतर · चरघातांकी: समान अनुपात","c.nolog":"b = 1: लघुगणक नहीं","c.asym":"अनंतस्पर्शी: y = 0 और x = 0","c.dbl":"दोगुना होने का समय","c.half":"अर्धायु",
  "u.dbl":"हर चरण दोगुना: r = 100 %","u.half":"हर चरण आधा: r = −50 %"
 },
 te:{
  "sw.u_bacteria":" బ్యాక్టీరియా","sw.u_medicine":" mg","sw.u_car":" వేలు","sw.about":"సుమారు ","sw.start_bacteria":"పాఠశాల ప్రయోగశాలలో ఒక పళ్లెంలో మొదట {a} బ్యాక్టీరియా ఉన్నాయి.","sw.start_savings":"మీరు {a} పొదుపు చేస్తారు.","sw.start_medicine":"ఒక రోగికి ఒక మందు {a} mg (మిల్లీగ్రాములు) ఇస్తారు.","sw.start_car":"ఒక కొత్త కారు విలువ {a} వేలు.","sw.flatH":"ప్రతి గంటకు మొత్తం అలాగే ఉంటుంది (శాతం అంటే \"100 లో\").","sw.growH":"ప్రతి గంటకు మొత్తం {R}% పెరుగుతుంది (శాతం అంటే \"100 లో\").","sw.shrinkH":"ప్రతి గంటకు మొత్తం {R}% తగ్గుతుంది (శాతం అంటే \"100 లో\").","sw.flatY":"ప్రతి సంవత్సరం మొత్తం అలాగే ఉంటుంది (శాతం అంటే \"100 లో\").","sw.growY":"ప్రతి సంవత్సరం మొత్తం {R}% పెరుగుతుంది (శాతం అంటే \"100 లో\").","sw.shrinkY":"ప్రతి సంవత్సరం మొత్తం {R}% తగ్గుతుంది (శాతం అంటే \"100 లో\").","sw.addH":"దీన్ని ప్రతి గంటకు ఒకే మొత్తం కలిపే ప్రణాళికతో పోలుస్తాం: {D}{u}.","sw.takeH":"దీన్ని ప్రతి గంటకు ఒకే మొత్తం తీసివేసే ప్రణాళికతో పోలుస్తాం: {D}{u}.","sw.addY":"దీన్ని ప్రతి సంవత్సరం ఒకే మొత్తం కలిపే ప్రణాళికతో పోలుస్తాం: {D}{u}.","sw.takeY":"దీన్ని ప్రతి సంవత్సరం ఒకే మొత్తం తీసివేసే ప్రణాళికతో పోలుస్తాం: {D}{u}.","sw.idea":"<b>రేఖీయ</b> మార్పు ప్రతి దశలో ఒకే మొత్తాన్ని కలుపుతుంది. <b>ఘాతీయ</b> మార్పు ప్రతి దశలో ఒకే సంఖ్యతో గుణిస్తుంది.","sw.mulFlat":"0% వద్ద గుణకం సరిగ్గా 1, కాబట్టి మొత్తం ఇంతే ఉంటుంది: <b>{a}{u}</b>.","sw.mulH1":"గుణకం: 1 {sg} {R} ÷ 100 = {b}. {x} గంట తర్వాత: మొదటి మొత్తం {a}, దాన్ని గుణకంతో {x} సారి గుణించండి (గుణకం = {b}): {ab}<b>{Y}{u}</b>.","sw.mulHN":"గుణకం: 1 {sg} {R} ÷ 100 = {b}. {x} గంటల తర్వాత: మొదటి మొత్తం {a}, దాన్ని గుణకంతో {x} సార్లు గుణించండి (గుణకం = {b}): {ab}<b>{Y}{u}</b>.","sw.mulY1":"గుణకం: 1 {sg} {R} ÷ 100 = {b}. {x} సంవత్సరం తర్వాత: మొదటి మొత్తం {a}, దాన్ని గుణకంతో {x} సారి గుణించండి (గుణకం = {b}): {ab}<b>{Y}{u}</b>.","sw.mulYN":"గుణకం: 1 {sg} {R} ÷ 100 = {b}. {x} సంవత్సరాల తర్వాత: మొదటి మొత్తం {a}, దాన్ని గుణకంతో {x} సార్లు గుణించండి (గుణకం = {b}): {ab}<b>{Y}{u}</b>.","sw.dblH1":"ఇది {ap}ప్రతి గంటకు రెట్టింపవుతుంది.","sw.dblHN":"ఇది {ap}ప్రతి {n} గంటలకు రెట్టింపవుతుంది.","sw.dblY1":"ఇది {ap}ప్రతి సంవత్సరం రెట్టింపవుతుంది.","sw.dblYN":"ఇది {ap}ప్రతి {n} సంవత్సరాలకు రెట్టింపవుతుంది.","sw.halfH1":"ఇది {ap}ప్రతి గంటకు సగమవుతుంది.","sw.halfHN":"ఇది {ap}ప్రతి {n} గంటలకు సగమవుతుంది.","sw.halfY1":"ఇది {ap}ప్రతి సంవత్సరం సగమవుతుంది.","sw.halfYN":"ఇది {ap}ప్రతి {n} సంవత్సరాలకు సగమవుతుంది.","sw.line":"సరళ రేఖ: {a} {sg} {D} × {x} = {L}{u}.","sw.lineNeg":"సరళ రేఖ: {a} {sg} {D} × {x} = {L}{u} (0 కంటే తక్కువ, నిజమైన మొత్తానికి ఇది సాధ్యం కాదు).","sw.crossH":"వక్రం గంట {k} వద్ద రేఖను దాటుతుంది (బంగారు వృత్తం), తర్వాత వేగంగా ముందుకు దూసుకెళ్తుంది.","sw.crossY":"వక్రం సంవత్సరం {k} వద్ద రేఖను దాటుతుంది (బంగారు వృత్తం), తర్వాత వేగంగా ముందుకు దూసుకెళ్తుంది.","sw.ahead":"వక్రం మొత్తం సమయం రేఖ కంటే ముందే ఉంటుంది.","sw.try0":"ప్రయత్నించండి: రేటును పెంచండి. వక్రం ఇంకా వేగంగా పైకి వంగి, సరళ రేఖను త్వరగా దాటుతుంది.","sw.table":"పట్టికలో రేఖీయ నిలువు వరుస ప్రతి అడ్డు వరుసలో ఒకే మొత్తంతో మారుతుంది: {D}. ఘాతీయ నిలువు వరుస ప్రతి అడ్డు వరుసలో ఒకే గుణకంతో గుణించబడుతుంది: {b}.","sw.try1":"ప్రయత్నించండి: రేటును 0 చేయండి. ఘాతీయ నిలువు వరుస మారడం ఆగిపోతుంది.","sw.mirrorH":"చుక్కల రేఖ y = x ఒక అద్దం. వక్రం యొక్క అద్దపు ప్రతిబింబమే <b>సంవర్గమానం</b>: అది \"ఈ మొత్తం చేరడానికి ఎన్ని గంటలు?\" అనే ప్రశ్నకు జవాబిస్తుంది.","sw.mirrorY":"చుక్కల రేఖ y = x ఒక అద్దం. వక్రం యొక్క అద్దపు ప్రతిబింబమే <b>సంవర్గమానం</b>: అది \"ఈ మొత్తం చేరడానికి ఎన్ని సంవత్సరాలు?\" అనే ప్రశ్నకు జవాబిస్తుంది.","sw.try2":"ప్రయత్నించండి: రేటును 0 కంటే తక్కువకు, 0 కంటే ఎక్కువకు జరపండి. వక్రం, దాని అద్దపు ప్రతిబింబం దిశ మార్చుకుంటాయి.",
  "g1":"నమూనా ఎంపిక: సమాన భేదాలు → రేఖీయ; సమాన నిష్పత్తులు → ఘాతాంక; సమాన మొత్తాలతో మారే భేదాలు → వర్గ (బహుపది); ఒక బిందువు వద్ద మారే నియమం → ఖండశః. ప్రతి నమూనాకు పరిమితులు ఉన్నాయి: ఆహారం లేదా స్థలం తగ్గితే నిజ వృద్ధి మందగిస్తుంది, సరిపోల్చిన నమూనా దత్తాంశ పరిధిలోనే నమ్మదగినది.","qm":"సమాన కాల వ్యవధుల్లో కొలిచిన రాశి {y}. ఏ నమూనా బాగా సరిపోతుంది: రేఖీయ, ఘాతాంక లేదా వర్గ?","sm1":"భేదాలు, నిష్పత్తులు, రెండవ భేదాలు పరిశీలించండి","m.exp":"ఘాతాంక (సమాన నిష్పత్తులు)","m.lin":"రేఖీయ (సమాన భేదాలు)","m.quad":"వర్గ (సమాన రెండవ భేదాలు)",
  "name":"ఘాతీయ వృద్ధి, క్షయం vs రేఖీయ మార్పు",
  "fsub":"వృద్ధి గుణకం b = 1 + r (r = ప్రతి దశ రేటు);  b > 1 అయితే వృద్ధి, 0 < b < 1 అయితే క్షయం;  రేఖీయం ప్రతి దశ ఒకే మొత్తం కలుపుతుంది, ఘాతీయం ఒకే గుణకంతో గుణిస్తుంది",
  "idea":"రేఖీయ మార్పు ప్రతి దశలో ఒకే మొత్తాన్ని కలుపుతుంది; ఘాతీయ మార్పు ప్రతి దశలో ఒకే గుణకంతో గుణిస్తుంది. ఘాతీయ వృద్ధి నెమ్మదిగా మొదలైనా చివరకు ఏ రేఖీయ వృద్ధినైనా దాటుతుంది.",
  "p.v":"దృశ్యం","p.a":"ప్రారంభ మొత్తం a","p.r":"ప్రతి దశ రేటు r","p.d":"రేఖీయ నమూనా: ప్రతి దశ కలిపేది","p.x":"దశలు x",
  "ex.bacteria":"🦠 ప్రయోగశాల పళ్ళెంలో బ్యాక్టీరియా","ex.savings":"🏦 చక్రవృద్ధి పొదుపు","ex.medicine":"💊 రక్తంలో మందు","ex.car":"🚗 కారు విలువ",
  "bacteria.what":"🦠 ప్రతి గంటకు రెట్టింపయ్యే బ్యాక్టీరియా (బడి ప్రయోగశాల)","savings.what":"🏦 ప్రతి సంవత్సరం పెరిగే పొదుపు","medicine.what":"💊 ప్రతి గంటకు రక్తంలో మిగిలిన మందు (mg)","car.what":"🚗 ప్రతి సంవత్సరం కారు విలువ (వేలలో)",
  "bacteria.u":" బ్యాక్టీరియా","savings.u":"","medicine.u":" mg","car.u":" వేలు","bacteria.step":"గంటలు","savings.step":"సంవత్సరాలు","medicine.step":"గంటలు","car.step":"సంవత్సరాలు",
  "bacteria.xl":"గంటలు","savings.xl":"సంవత్సరాలు","medicine.xl":"గంటలు","car.xl":"సంవత్సరాలు",
  "v.model":"ఘాతీయ నమూనా","v.b":"వృద్ధి గుణకం b","v.y":"{x} దశల తర్వాత","v.lin":"రేఖీయ నమూనా","v.dbl":"రెట్టింపు సమయం","v.half":"అర్ధ జీవితకాలం","v.cross":"ఘాతీయం రేఖీయాన్ని దాటే దశ","v.sub":"పన్నెండో భాగ గుణకం b^(1/12)",
  "t1.g":"{a} తో మొదలుపెట్టి ప్రతి దశ b = {b} తో గుణించండి (+{r} %). {x} దశల తర్వాత: {a} × {b}^{x} = {y}{u}.",
  "t1.d":"{a} తో మొదలుపెట్టి ప్రతి దశ b = {b} తో గుణించండి (−{r} %). {x} దశల తర్వాత: {a} × {b}^{x} = {y}{u}.",
  "t1.flat":"r = 0 అయితే గుణకం b = 1: మొత్తం {a}{u} వద్దే ఉంటుంది. వృద్ధీ లేదు, క్షయమూ లేదు.",
  "t2":"రేఖీయ నమూనా ప్రతి దశ ఒకే మొత్తం ({d}) కలుపుతుంది: {x} దశల తర్వాత {L}{u}. రేఖీయం: సమాన భేదాలు. ఘాతీయం: సమాన నిష్పత్తులు.",
  "t3.g":"ఘాతీయ నమూనా {c}వ దశలో రేఖీయాన్ని దాటి, తర్వాత చాలా వెనక్కి నెడుతుంది. రెట్టింపు సమయం ≈ {h} {st}.",
  "t3.g0":"ఇక్కడ ఘాతీయం మొదటి నుండే ముందుంది. రెట్టింపు సమయం ≈ {h} {st}: ప్రతి {h} {st} కి మొత్తం రెట్టింపు.",
  "t3.d":"క్షయం: అర్ధ జీవితకాలం ≈ {h} {st}. మొత్తం 0 కి దగ్గరవుతూనే ఉంటుంది కానీ ఎప్పుడూ 0 కాదు (అనంత స్పర్శరేఖ y = 0).",
  "t3.flat":"వృద్ధికి r ను 0 పైకి, క్షయానికి 0 కిందికి జరపండి; వక్రం వంగడం చూడండి.",
  "t4.0":"పోటీ: చుక్కల రేఖ రేఖీయం, వక్రం ఘాతీయం. ఘాతీయం నెమ్మదిగా మొదలై చాలా ముందుకు వెళ్తుంది.",
  "t4.1":"పట్టిక: రేఖీయ నిలువువరుసలో భేదాలు సమానం; ఘాతీయ నిలువువరుసలో నిష్పత్తులు సమానం (ప్రతి దశ × {b}).",
  "t4.2":"y = bˣ ఎప్పుడూ (0, 1) గుండా పోతుంది; y = x లో దాని ప్రతిబింబం సంవర్గమానం y = log_b x, ఇది (1, 0) గుండా పోతుంది. ఒక విలువను చేరడానికి ఎన్ని దశలో సంవర్గమానం చెబుతుంది.",
  "t5.bacteria":"బ్యాక్టీరియా రెండుగా విడిపోతాయి, కాబట్టి సంఖ్య రెట్టింపు: 8 గంటల్లో 50 నుండి 12,800. అందుకే చేతులు కడుక్కోవడం ముఖ్యం!",
  "t5.savings":"చక్రవృద్ధిలో వృద్ధిపై కూడా వృద్ధి వస్తుంది. సాధారణ వృద్ధి (రేఖీయం) ప్రతి సంవత్సరం ఒకే మొత్తం కలుపుతుంది.",
  "t5.medicine":"వైద్యులు మోతాదు ప్రణాళికకు అర్ధ జీవితకాలం వాడతారు: కొన్ని అర్ధ జీవితకాలాల తర్వాత చాలా తక్కువ మందు మిగులుతుంది.",
  "t5.car":"కారు ప్రతి సంవత్సరం ఒకే శాతం విలువ కోల్పోతుంది, కాబట్టి మొదటి సంవత్సరాల్లో ఎక్కువ విలువ తగ్గుతుంది.",
  "t6":"దశను మార్చండి: రేటు సంవత్సరానికి {r} % అయితే, నెలకు గుణకం b^(1/12) = {bm}, దాదాపు నెలకు {rm} %.",
  "q1.bacteria":"బోర్డుపై: {a} బ్యాక్టీరియా ప్రతి గంటకు రెట్టింపు ({r} % వృద్ధి). {x} గంటల తర్వాత ఎన్ని? రెట్టింపు సమయం కనుగొనండి.",
  "q1.savings":"బోర్డుపై: {a} పొదుపు సంవత్సరానికి {r} % పెరుగుతుంది. {x} సంవత్సరాల తర్వాత ఎంత? రెట్టింపు సమయం కనుగొనండి.",
  "q1.medicine":"బోర్డుపై: {a} mg మందు గంటకు {r} % తగ్గుతుంది. {x} గంటల తర్వాత ఎంత మిగులుతుంది? అర్ధ జీవితకాలం కనుగొనండి.",
  "q1.car":"బోర్డుపై: {a} వేల విలువ గల కారు సంవత్సరానికి {r} % విలువ కోల్పోతుంది. {x} సంవత్సరాల తర్వాత విలువ ఎంత? అర్ధ జీవితకాలం కనుగొనండి.",
  "s1g":"రెట్టింపు సమయం = ln 2 ÷ ln b ≈ {h} {st}","s1d":"అర్ధ జీవితకాలం = ln 0.5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: మార్పు లేదు",
  "q2":"ఈ పట్టిక రేఖీయమా, ఘాతీయమా? y = {s}","s2a":"భేదాలు: {d}","s2b":"నిష్పత్తులు: {q}","a2e":"ఘాతీయం: సమాన నిష్పత్తులు (× {f})","a2l":"రేఖీయం: సమాన భేదాలు (+{d})",
  "q3":"ఘాతీయ ప్రమేయం y = a · bˣ బిందువులు (0, {a}), ({n}, {y}) గుండా పోతుంది. a, b కనుగొనండి.",
  "q4":"పొదుపు సంవత్సరానికి {r} % పెరుగుతుంది. సమానమైన నెలవారీ వృద్ధి రేటు ఎంత?","a4":"దాదాపు నెలకు {m} %",
  "q5":"ఒక నమూనా y = {a} · {b}ˣ. {a}, {b} అర్థం ఏమిటి?","s5a":"a = {a}: ప్రారంభంలో (x = 0) మొత్తం","s5g":"b = {b} > 1: ప్రతి దశ {r} % వృద్ధి","s5d":"b = {b} < 1: ప్రతి దశ {r} % క్షయం",
  "a5g":"{a} తో మొదలై ప్రతి దశ {r} % పెరుగుతుంది","a5d":"{a} తో మొదలై ప్రతి దశ {r} % తగ్గుతుంది",
  "q6":"పథకం A {a} తో మొదలై ప్రతి వారం రెట్టింపవుతుంది. పథకం B {a} తో మొదలై ప్రతి వారం {d} కలుపుతుంది. ఏ వారంలో A మొదటిసారి పెద్దది?","s6":"వారం {k}: A = {e}, B = {l}","a6":"వారం {k}",
  "c.v0":"రేఖీయ vs ఘాతీయ పోటీ","c.v1":"పట్టిక: భేదాలు, నిష్పత్తులు","c.v2":"ఘాతీయం, సంవర్గమానం","c.cross":"{k}వ దశలో దాటింది","c.step":"దశ","c.exp":"ఘాతీయం","c.diff":"భేదం","c.ratio":"నిష్పత్తి","c.lin":"రేఖీయం",
  "c.rule":"రేఖీయం: సమాన భేదాలు · ఘాతీయం: సమాన నిష్పత్తులు","c.nolog":"b = 1: సంవర్గమానం లేదు","c.asym":"అనంత స్పర్శరేఖలు: y = 0, x = 0","c.dbl":"రెట్టింపు సమయం","c.half":"అర్ధ జీవితకాలం",
  "u.dbl":"ప్రతి దశ రెట్టింపు: r = 100 %","u.half":"ప్రతి దశ సగం: r = −50 %"
 },
 ta:{
  "sw.u_bacteria":" பாக்டீரியா","sw.u_medicine":" mg","sw.u_car":" ஆயிரம்","sw.about":"சுமார் ","sw.start_bacteria":"பள்ளி ஆய்வகத் தட்டில் தொடக்கத்தில் {a} பாக்டீரியா உள்ளன.","sw.start_savings":"நீங்கள் சேமிக்கும் தொகை: {a}.","sw.start_medicine":"ஒரு நோயாளிக்கு ஒரு மருந்து {a} mg (மில்லிகிராம்) கொடுக்கப்படுகிறது.","sw.start_car":"ஒரு புதிய காரின் மதிப்பு {a} ஆயிரம்.","sw.flatH":"ஒவ்வொரு மணி நேரமும் அளவு மாறாமல் இருக்கிறது (சதவீதம் என்றால் \"100 இல்\").","sw.growH":"ஒவ்வொரு மணி நேரமும் அளவு {R}% கூடுகிறது (சதவீதம் என்றால் \"100 இல்\").","sw.shrinkH":"ஒவ்வொரு மணி நேரமும் அளவு {R}% குறைகிறது (சதவீதம் என்றால் \"100 இல்\").","sw.flatY":"ஒவ்வோர் ஆண்டும் அளவு மாறாமல் இருக்கிறது (சதவீதம் என்றால் \"100 இல்\").","sw.growY":"ஒவ்வோர் ஆண்டும் அளவு {R}% கூடுகிறது (சதவீதம் என்றால் \"100 இல்\").","sw.shrinkY":"ஒவ்வோர் ஆண்டும் அளவு {R}% குறைகிறது (சதவீதம் என்றால் \"100 இல்\").","sw.addH":"இதை ஒவ்வொரு மணி நேரமும் அதே அளவைக் கூட்டும் ஒரு திட்டத்துடன் ஒப்பிடுகிறோம்: {D}{u}.","sw.takeH":"இதை ஒவ்வொரு மணி நேரமும் அதே அளவைக் கழிக்கும் ஒரு திட்டத்துடன் ஒப்பிடுகிறோம்: {D}{u}.","sw.addY":"இதை ஒவ்வோர் ஆண்டும் அதே அளவைக் கூட்டும் ஒரு திட்டத்துடன் ஒப்பிடுகிறோம்: {D}{u}.","sw.takeY":"இதை ஒவ்வோர் ஆண்டும் அதே அளவைக் கழிக்கும் ஒரு திட்டத்துடன் ஒப்பிடுகிறோம்: {D}{u}.","sw.idea":"<b>நேரியல்</b> மாற்றம் ஒவ்வொரு படியிலும் அதே அளவைக் கூட்டுகிறது. <b>அடுக்குக்குறி</b> மாற்றம் ஒவ்வொரு படியிலும் அதே எண்ணால் பெருக்குகிறது.","sw.mulFlat":"0% இல் பெருக்கி சரியாக 1, எனவே அளவு இவ்வளவாகவே இருக்கிறது: <b>{a}{u}</b>.","sw.mulH1":"பெருக்கி: 1 {sg} {R} ÷ 100 = {b}. {x} மணி நேரத்துக்குப் பின்: தொடக்க அளவு {a}, அதைப் பெருக்கியால் {x} முறை பெருக்குங்கள் (பெருக்கி = {b}): {ab}<b>{Y}{u}</b>.","sw.mulHN":"பெருக்கி: 1 {sg} {R} ÷ 100 = {b}. {x} மணி நேரத்துக்குப் பின்: தொடக்க அளவு {a}, அதைப் பெருக்கியால் {x} முறை பெருக்குங்கள் (பெருக்கி = {b}): {ab}<b>{Y}{u}</b>.","sw.mulY1":"பெருக்கி: 1 {sg} {R} ÷ 100 = {b}. {x} ஆண்டுக்குப் பின்: தொடக்க அளவு {a}, அதைப் பெருக்கியால் {x} முறை பெருக்குங்கள் (பெருக்கி = {b}): {ab}<b>{Y}{u}</b>.","sw.mulYN":"பெருக்கி: 1 {sg} {R} ÷ 100 = {b}. {x} ஆண்டுகளுக்குப் பின்: தொடக்க அளவு {a}, அதைப் பெருக்கியால் {x} முறை பெருக்குங்கள் (பெருக்கி = {b}): {ab}<b>{Y}{u}</b>.","sw.dblH1":"இது {ap}ஒவ்வொரு மணி நேரமும் இரட்டிப்பாகிறது.","sw.dblHN":"இது {ap}ஒவ்வொரு {n} மணி நேரத்திலும் இரட்டிப்பாகிறது.","sw.dblY1":"இது {ap}ஒவ்வோர் ஆண்டும் இரட்டிப்பாகிறது.","sw.dblYN":"இது {ap}ஒவ்வொரு {n} ஆண்டுகளிலும் இரட்டிப்பாகிறது.","sw.halfH1":"இது {ap}ஒவ்வொரு மணி நேரமும் பாதியாகிறது.","sw.halfHN":"இது {ap}ஒவ்வொரு {n} மணி நேரத்திலும் பாதியாகிறது.","sw.halfY1":"இது {ap}ஒவ்வோர் ஆண்டும் பாதியாகிறது.","sw.halfYN":"இது {ap}ஒவ்வொரு {n} ஆண்டுகளிலும் பாதியாகிறது.","sw.line":"நேர்கோடு: {a} {sg} {D} × {x} = {L}{u}.","sw.lineNeg":"நேர்கோடு: {a} {sg} {D} × {x} = {L}{u} (0 க்குக் கீழே, உண்மையான அளவுக்கு இது சாத்தியமில்லை).","sw.crossH":"வளைவு கோட்டைக் கடக்கும் மணி: {k} (தங்க வட்டம்). பிறகு அது வேகமாக முன்னேறுகிறது.","sw.crossY":"வளைவு கோட்டைக் கடக்கும் ஆண்டு: {k} (தங்க வட்டம்). பிறகு அது வேகமாக முன்னேறுகிறது.","sw.ahead":"வளைவு முழு நேரமும் கோட்டுக்கு முன்னால் இருக்கிறது.","sw.try0":"முயன்று பாருங்கள்: வீதத்தை உயர்த்துங்கள். வளைவு இன்னும் வேகமாக மேலே வளைந்து, நேர்கோட்டை சீக்கிரம் கடக்கிறது.","sw.table":"அட்டவணையில் நேரியல் நிரல் ஒவ்வொரு வரிசையிலும் அதே அளவால் மாறுகிறது: {D}. அடுக்குக்குறி நிரல் ஒவ்வொரு வரிசையிலும் அதே பெருக்கியால் பெருக்கப்படுகிறது: {b}.","sw.try1":"முயன்று பாருங்கள்: வீதத்தை 0 ஆக்குங்கள். அடுக்குக்குறி நிரல் மாறுவதை நிறுத்துகிறது.","sw.mirrorH":"புள்ளிக்கோடு y = x ஒரு கண்ணாடி. வளைவின் கண்ணாடிப் பிம்பம் <b>மடக்கை</b>: அது \"இந்த அளவை அடைய எத்தனை மணி நேரம்?\" என்ற கேள்விக்குப் பதில் சொல்கிறது.","sw.mirrorY":"புள்ளிக்கோடு y = x ஒரு கண்ணாடி. வளைவின் கண்ணாடிப் பிம்பம் <b>மடக்கை</b>: அது \"இந்த அளவை அடைய எத்தனை ஆண்டுகள்?\" என்ற கேள்விக்குப் பதில் சொல்கிறது.","sw.try2":"முயன்று பாருங்கள்: வீதத்தை 0 க்குக் கீழும் 0 க்கு மேலும் நகர்த்துங்கள். வளைவும் அதன் கண்ணாடிப் பிம்பமும் திசை மாறுகின்றன.",
  "g1":"மாதிரியைத் தேர்தல்: சம வேறுபாடுகள் → நேரியல்; சம விகிதங்கள் → அடுக்குக்குறி; சம அளவில் மாறும் வேறுபாடுகள் → இருபடி (பல்லுறுப்புக்கோவை); ஒரு புள்ளியில் மாறும் விதி → துண்டுவாரி. ஒவ்வொரு மாதிரிக்கும் வரம்பு உண்டு: உணவு அல்லது இடம் குறைந்தால் உண்மை வளர்ச்சி மெதுவாகும்; பொருத்திய மாதிரி தரவின் வரம்புக்குள் மட்டுமே நம்பத்தக்கது.","qm":"சம கால இடைவெளிகளில் அளந்த அளவு {y}. எந்த மாதிரி சிறப்பாகப் பொருந்தும்: நேரியல், அடுக்குக்குறி அல்லது இருபடி?","sm1":"வேறுபாடுகள், விகிதங்கள், இரண்டாம் வேறுபாடுகளைச் சரிபார்க்கவும்","m.exp":"அடுக்குக்குறி (சம விகிதங்கள்)","m.lin":"நேரியல் (சம வேறுபாடுகள்)","m.quad":"இருபடி (சம இரண்டாம் வேறுபாடுகள்)",
  "name":"அடுக்குக்குறி வளர்ச்சி, சிதைவு மற்றும் நேரியல் மாற்றம்",
  "fsub":"வளர்ச்சிக் காரணி b = 1 + r (r = ஒவ்வொரு படிக்குமான வீதம்);  b > 1 வளர்ச்சி, 0 < b < 1 சிதைவு;  நேரியல் ஒவ்வொரு படியிலும் அதே அளவைக் கூட்டும், அடுக்குக்குறி அதே காரணியால் பெருக்கும்",
  "idea":"நேரியல் மாற்றம் ஒவ்வொரு படியிலும் அதே அளவைக் கூட்டுகிறது; அடுக்குக்குறி மாற்றம் அதே காரணியால் பெருக்குகிறது. அடுக்குக்குறி வளர்ச்சி மெதுவாகத் தொடங்கினாலும் இறுதியில் எந்த நேரியல் வளர்ச்சியையும் முந்திவிடும்.",
  "p.v":"காட்சி","p.a":"தொடக்க அளவு a","p.r":"ஒரு படிக்கான வீதம் r","p.d":"நேரியல் மாதிரி: ஒரு படிக்குக் கூட்டல்","p.x":"படிகள் x",
  "ex.bacteria":"🦠 ஆய்வகத் தட்டில் பாக்டீரியா","ex.savings":"🏦 கூட்டு வளர்ச்சிச் சேமிப்பு","ex.medicine":"💊 இரத்தத்தில் மருந்து","ex.car":"🚗 காரின் மதிப்பு",
  "bacteria.what":"🦠 ஒவ்வொரு மணிநேரமும் இரட்டிக்கும் பாக்டீரியா (பள்ளி ஆய்வகம்)","savings.what":"🏦 ஆண்டுதோறும் வளரும் சேமிப்பு","medicine.what":"💊 ஒவ்வொரு மணிநேரமும் இரத்தத்தில் மீதமுள்ள மருந்து (mg)","car.what":"🚗 ஆண்டுதோறும் கார் மதிப்பு (ஆயிரங்களில்)",
  "bacteria.u":" பாக்டீரியா","savings.u":"","medicine.u":" mg","car.u":" ஆயிரம்","bacteria.step":"மணிநேரம்","savings.step":"ஆண்டுகள்","medicine.step":"மணிநேரம்","car.step":"ஆண்டுகள்",
  "bacteria.xl":"மணிநேரம்","savings.xl":"ஆண்டுகள்","medicine.xl":"மணிநேரம்","car.xl":"ஆண்டுகள்",
  "v.model":"அடுக்குக்குறி மாதிரி","v.b":"வளர்ச்சிக் காரணி b","v.y":"{x} படிகளுக்குப் பின்","v.lin":"நேரியல் மாதிரி","v.dbl":"இரட்டிப்பு நேரம்","v.half":"அரை ஆயுள்","v.cross":"அடுக்குக்குறி நேரியலை முந்தும் படி","v.sub":"பன்னிரண்டில் ஒரு பங்குக் காரணி b^(1/12)",
  "t1.g":"{a} இல் தொடங்கி ஒவ்வொரு படியிலும் b = {b} ஆல் பெருக்குங்கள் (+{r} %). {x} படிகளுக்குப் பின்: {a} × {b}^{x} = {y}{u}.",
  "t1.d":"{a} இல் தொடங்கி ஒவ்வொரு படியிலும் b = {b} ஆல் பெருக்குங்கள் (−{r} %). {x} படிகளுக்குப் பின்: {a} × {b}^{x} = {y}{u}.",
  "t1.flat":"r = 0 எனில் காரணி b = 1: அளவு {a}{u} இலேயே இருக்கும். வளர்ச்சியும் இல்லை, சிதைவும் இல்லை.",
  "t2":"நேரியல் மாதிரி ஒவ்வொரு படியிலும் அதே அளவை ({d}) கூட்டுகிறது: {x} படிகளுக்குப் பின் {L}{u}. நேரியல்: சம வேறுபாடுகள். அடுக்குக்குறி: சம விகிதங்கள்.",
  "t3.g":"அடுக்குக்குறி மாதிரி {c}ஆவது படியில் நேரியலை முந்தி, பின் வெகு பின்னால் விடுகிறது. இரட்டிப்பு நேரம் ≈ {h} {st}.",
  "t3.g0":"இங்கே அடுக்குக்குறி தொடக்கத்திலிருந்தே முன்னால் உள்ளது. இரட்டிப்பு நேரம் ≈ {h} {st}: ஒவ்வொரு {h} {st} க்கும் அளவு இரட்டிக்கும்.",
  "t3.d":"சிதைவு: அரை ஆயுள் ≈ {h} {st}. அளவு 0-க்கு மேலும் மேலும் அருகில் வரும், ஆனால் ஒருபோதும் 0 ஆகாது (தொலைத் தொடுகோடு y = 0).",
  "t3.flat":"வளர்ச்சிக்கு r ஐ 0-க்கு மேலும், சிதைவுக்கு 0-க்குக் கீழும் நகர்த்தி வளைவைப் பாருங்கள்.",
  "t4.0":"பந்தயம்: புள்ளிக்கோடு நேரியல், வளைவு அடுக்குக்குறி. அடுக்குக்குறி மெதுவாகத் தொடங்கி வெகு முன்னால் முடிகிறது.",
  "t4.1":"அட்டவணை: நேரியல் நிரலில் வேறுபாடுகள் சமம்; அடுக்குக்குறி நிரலில் விகிதங்கள் சமம் (ஒவ்வொரு படியிலும் × {b}).",
  "t4.2":"y = bˣ எப்போதும் (0, 1) வழியே செல்லும்; y = x இல் அதன் பிம்பம் மடக்கை y = log_b x, அது (1, 0) வழியே செல்லும். ஒரு மதிப்பை அடைய எத்தனை படிகள் என்பதை மடக்கை சொல்லும்.",
  "t5.bacteria":"பாக்டீரியா இரண்டாகப் பிரிவதால் எண்ணிக்கை இரட்டிக்கிறது: 8 மணிநேரத்தில் 50 → 12,800. அதனால்தான் கை கழுவுதல் முக்கியம்!",
  "t5.savings":"கூட்டு வளர்ச்சியில் வளர்ச்சியின் மீதும் வளர்ச்சி கிடைக்கும். எளிய வளர்ச்சி (நேரியல்) ஆண்டுதோறும் அதே தொகையைக் கூட்டும்.",
  "t5.medicine":"மருத்துவர்கள் மருந்தளவைத் திட்டமிட அரை ஆயுளைப் பயன்படுத்துகிறார்கள்: சில அரை ஆயுள்களுக்குப் பின் மிகக் குறைந்த மருந்தே மீதமிருக்கும்.",
  "t5.car":"கார் ஆண்டுதோறும் அதே சதவீத மதிப்பை இழக்கிறது; எனவே முதல் ஆண்டுகளில் அதிக மதிப்பை இழக்கிறது.",
  "t6":"படியை மாற்றுங்கள்: வீதம் ஆண்டுக்கு {r} % எனில், மாதக் காரணி b^(1/12) = {bm}, மாதத்துக்குச் சுமார் {rm} %.",
  "q1.bacteria":"பலகையில்: {a} பாக்டீரியா ஒவ்வொரு மணிநேரமும் இரட்டிக்கின்றன ({r} % வளர்ச்சி). {x} மணிநேரத்துக்குப் பின் எத்தனை? இரட்டிப்பு நேரம் காண்க.",
  "q1.savings":"பலகையில்: {a} சேமிப்பு ஆண்டுக்கு {r} % வளர்கிறது. {x} ஆண்டுகளுக்குப் பின் எவ்வளவு? இரட்டிப்பு நேரம் காண்க.",
  "q1.medicine":"பலகையில்: {a} mg மருந்து மணிநேரத்துக்கு {r} % குறைகிறது. {x} மணிநேரத்துக்குப் பின் எவ்வளவு மீதம்? அரை ஆயுள் காண்க.",
  "q1.car":"பலகையில்: {a} ஆயிரம் மதிப்புள்ள கார் ஆண்டுக்கு {r} % மதிப்பை இழக்கிறது. {x} ஆண்டுகளுக்குப் பின் மதிப்பு என்ன? அரை ஆயுள் காண்க.",
  "s1g":"இரட்டிப்பு நேரம் = ln 2 ÷ ln b ≈ {h} {st}","s1d":"அரை ஆயுள் = ln 0.5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: மாற்றம் இல்லை",
  "q2":"இந்த அட்டவணை நேரியலா அடுக்குக்குறியா? y = {s}","s2a":"வேறுபாடுகள்: {d}","s2b":"விகிதங்கள்: {q}","a2e":"அடுக்குக்குறி: சம விகிதங்கள் (× {f})","a2l":"நேரியல்: சம வேறுபாடுகள் (+{d})",
  "q3":"அடுக்குக்குறிச் சார்பு y = a · bˣ, (0, {a}) மற்றும் ({n}, {y}) வழியே செல்கிறது. a, b காண்க.",
  "q4":"சேமிப்பு ஆண்டுக்கு {r} % வளர்கிறது. சமமான மாத வளர்ச்சி வீதம் என்ன?","a4":"மாதத்துக்குச் சுமார் {m} %",
  "q5":"ஒரு மாதிரி y = {a} · {b}ˣ. {a}, {b} இன் பொருள் என்ன?","s5a":"a = {a}: தொடக்கத்தில் (x = 0) அளவு","s5g":"b = {b} > 1: ஒவ்வொரு படிக்கும் {r} % வளர்ச்சி","s5d":"b = {b} < 1: ஒவ்வொரு படிக்கும் {r} % சிதைவு",
  "a5g":"{a} இல் தொடங்கி ஒவ்வொரு படிக்கும் {r} % வளர்கிறது","a5d":"{a} இல் தொடங்கி ஒவ்வொரு படிக்கும் {r} % சிதைகிறது",
  "q6":"திட்டம் A {a} இல் தொடங்கி வாரந்தோறும் இரட்டிக்கிறது. திட்டம் B {a} இல் தொடங்கி வாரந்தோறும் {d} கூட்டுகிறது. எந்த வாரத்தில் A முதன்முறை பெரியது?","s6":"வாரம் {k}: A = {e}, B = {l}","a6":"வாரம் {k}",
  "c.v0":"நேரியல் vs அடுக்குக்குறி பந்தயம்","c.v1":"அட்டவணை: வேறுபாடு, விகிதம்","c.v2":"அடுக்குக்குறி, மடக்கை","c.cross":"{k}ஆவது படியில் முந்தியது","c.step":"படி","c.exp":"அடுக்குக்குறி","c.diff":"வேறுபாடு","c.ratio":"விகிதம்","c.lin":"நேரியல்",
  "c.rule":"நேரியல்: சம வேறுபாடுகள் · அடுக்குக்குறி: சம விகிதங்கள்","c.nolog":"b = 1: மடக்கை இல்லை","c.asym":"தொலைத் தொடுகோடுகள்: y = 0, x = 0","c.dbl":"இரட்டிப்பு நேரம்","c.half":"அரை ஆயுள்",
  "u.dbl":"ஒவ்வொரு படியிலும் இரட்டிப்பு: r = 100 %","u.half":"ஒவ்வொரு படியிலும் பாதி: r = −50 %"
 },
 kn:{
  "sw.u_bacteria":" ಬ್ಯಾಕ್ಟೀರಿಯಾ","sw.u_medicine":" mg","sw.u_car":" ಸಾವಿರ","sw.about":"ಸುಮಾರು ","sw.start_bacteria":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದ ಒಂದು ತಟ್ಟೆಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {a} ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇವೆ.","sw.start_savings":"ನೀವು ಉಳಿಸುವ ಮೊತ್ತ: {a}.","sw.start_medicine":"ಒಬ್ಬ ರೋಗಿಗೆ ಒಂದು ಔಷಧಿಯ {a} mg (ಮಿಲಿಗ್ರಾಂ) ಕೊಡಲಾಗುತ್ತದೆ.","sw.start_car":"ಒಂದು ಹೊಸ ಕಾರಿನ ಬೆಲೆ {a} ಸಾವಿರ.","sw.flatH":"ಪ್ರತಿ ಗಂಟೆಗೆ ಮೊತ್ತ ಹಾಗೆಯೇ ಇರುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.growH":"ಪ್ರತಿ ಗಂಟೆಗೆ ಮೊತ್ತ {R}% ಹೆಚ್ಚುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.shrinkH":"ಪ್ರತಿ ಗಂಟೆಗೆ ಮೊತ್ತ {R}% ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.flatY":"ಪ್ರತಿ ವರ್ಷ ಮೊತ್ತ ಹಾಗೆಯೇ ಇರುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.growY":"ಪ್ರತಿ ವರ್ಷ ಮೊತ್ತ {R}% ಹೆಚ್ಚುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.shrinkY":"ಪ್ರತಿ ವರ್ಷ ಮೊತ್ತ {R}% ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಶೇಕಡಾ ಎಂದರೆ \"100 ರಲ್ಲಿ\").","sw.addH":"ಇದನ್ನು ಪ್ರತಿ ಗಂಟೆಗೆ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುವ ಒಂದು ಯೋಜನೆಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ: {D}{u}.","sw.takeH":"ಇದನ್ನು ಪ್ರತಿ ಗಂಟೆಗೆ ಅದೇ ಮೊತ್ತ ಕಳೆಯುವ ಒಂದು ಯೋಜನೆಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ: {D}{u}.","sw.addY":"ಇದನ್ನು ಪ್ರತಿ ವರ್ಷ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುವ ಒಂದು ಯೋಜನೆಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ: {D}{u}.","sw.takeY":"ಇದನ್ನು ಪ್ರತಿ ವರ್ಷ ಅದೇ ಮೊತ್ತ ಕಳೆಯುವ ಒಂದು ಯೋಜನೆಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ: {D}{u}.","sw.idea":"<b>ರೇಖೀಯ</b> ಬದಲಾವಣೆ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುತ್ತದೆ. <b>ಘಾತೀಯ</b> ಬದಲಾವಣೆ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುತ್ತದೆ.","sw.mulFlat":"0% ನಲ್ಲಿ ಗುಣಕ ನಿಖರವಾಗಿ 1, ಆದ್ದರಿಂದ ಮೊತ್ತ ಇಷ್ಟೇ ಇರುತ್ತದೆ: <b>{a}{u}</b>.","sw.mulH1":"ಗುಣಕ: 1 {sg} {R} ÷ 100 = {b}. {x} ಗಂಟೆಯ ನಂತರ: ಆರಂಭದ ಮೊತ್ತ {a}, ಅದನ್ನು ಗುಣಕದಿಂದ {x} ಬಾರಿ ಗುಣಿಸಿ (ಗುಣಕ = {b}): {ab}<b>{Y}{u}</b>.","sw.mulHN":"ಗುಣಕ: 1 {sg} {R} ÷ 100 = {b}. {x} ಗಂಟೆಗಳ ನಂತರ: ಆರಂಭದ ಮೊತ್ತ {a}, ಅದನ್ನು ಗುಣಕದಿಂದ {x} ಬಾರಿ ಗುಣಿಸಿ (ಗುಣಕ = {b}): {ab}<b>{Y}{u}</b>.","sw.mulY1":"ಗುಣಕ: 1 {sg} {R} ÷ 100 = {b}. {x} ವರ್ಷದ ನಂತರ: ಆರಂಭದ ಮೊತ್ತ {a}, ಅದನ್ನು ಗುಣಕದಿಂದ {x} ಬಾರಿ ಗುಣಿಸಿ (ಗುಣಕ = {b}): {ab}<b>{Y}{u}</b>.","sw.mulYN":"ಗುಣಕ: 1 {sg} {R} ÷ 100 = {b}. {x} ವರ್ಷಗಳ ನಂತರ: ಆರಂಭದ ಮೊತ್ತ {a}, ಅದನ್ನು ಗುಣಕದಿಂದ {x} ಬಾರಿ ಗುಣಿಸಿ (ಗುಣಕ = {b}): {ab}<b>{Y}{u}</b>.","sw.dblH1":"ಇದು {ap}ಪ್ರತಿ ಗಂಟೆಗೆ ಎರಡರಷ್ಟಾಗುತ್ತದೆ.","sw.dblHN":"ಇದು {ap}ಪ್ರತಿ {n} ಗಂಟೆಗಳಿಗೆ ಎರಡರಷ್ಟಾಗುತ್ತದೆ.","sw.dblY1":"ಇದು {ap}ಪ್ರತಿ ವರ್ಷ ಎರಡರಷ್ಟಾಗುತ್ತದೆ.","sw.dblYN":"ಇದು {ap}ಪ್ರತಿ {n} ವರ್ಷಗಳಿಗೆ ಎರಡರಷ್ಟಾಗುತ್ತದೆ.","sw.halfH1":"ಇದು {ap}ಪ್ರತಿ ಗಂಟೆಗೆ ಅರ್ಧವಾಗುತ್ತದೆ.","sw.halfHN":"ಇದು {ap}ಪ್ರತಿ {n} ಗಂಟೆಗಳಿಗೆ ಅರ್ಧವಾಗುತ್ತದೆ.","sw.halfY1":"ಇದು {ap}ಪ್ರತಿ ವರ್ಷ ಅರ್ಧವಾಗುತ್ತದೆ.","sw.halfYN":"ಇದು {ap}ಪ್ರತಿ {n} ವರ್ಷಗಳಿಗೆ ಅರ್ಧವಾಗುತ್ತದೆ.","sw.line":"ಸರಳ ರೇಖೆ: {a} {sg} {D} × {x} = {L}{u}.","sw.lineNeg":"ಸರಳ ರೇಖೆ: {a} {sg} {D} × {x} = {L}{u} (0 ಕ್ಕಿಂತ ಕಡಿಮೆ, ನಿಜವಾದ ಮೊತ್ತಕ್ಕೆ ಇದು ಸಾಧ್ಯವಿಲ್ಲ).","sw.crossH":"ವಕ್ರರೇಖೆ ರೇಖೆಯನ್ನು ದಾಟುವ ಗಂಟೆ: {k} (ಚಿನ್ನದ ವೃತ್ತ). ನಂತರ ಅದು ವೇಗವಾಗಿ ಮುನ್ನುಗ್ಗುತ್ತದೆ.","sw.crossY":"ವಕ್ರರೇಖೆ ರೇಖೆಯನ್ನು ದಾಟುವ ವರ್ಷ: {k} (ಚಿನ್ನದ ವೃತ್ತ). ನಂತರ ಅದು ವೇಗವಾಗಿ ಮುನ್ನುಗ್ಗುತ್ತದೆ.","sw.ahead":"ವಕ್ರರೇಖೆ ಪೂರ್ತಿ ಸಮಯ ರೇಖೆಗಿಂತ ಮುಂದೆಯೇ ಇರುತ್ತದೆ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: ದರವನ್ನು ಹೆಚ್ಚಿಸಿ. ವಕ್ರರೇಖೆ ಇನ್ನಷ್ಟು ವೇಗವಾಗಿ ಮೇಲೆ ಬಾಗಿ, ಸರಳ ರೇಖೆಯನ್ನು ಬೇಗ ದಾಟುತ್ತದೆ.","sw.table":"ಕೋಷ್ಟಕದಲ್ಲಿ ರೇಖೀಯ ಕಾಲಮ್ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಅದೇ ಮೊತ್ತದಿಂದ ಬದಲಾಗುತ್ತದೆ: {D}. ಘಾತೀಯ ಕಾಲಮ್ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಅದೇ ಗುಣಕದಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ: {b}.","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: ದರವನ್ನು 0 ಮಾಡಿ. ಘಾತೀಯ ಕಾಲಮ್ ಬದಲಾಗುವುದು ನಿಲ್ಲುತ್ತದೆ.","sw.mirrorH":"ಚುಕ್ಕೆ ರೇಖೆ y = x ಒಂದು ಕನ್ನಡಿ. ವಕ್ರರೇಖೆಯ ಕನ್ನಡಿ ಬಿಂಬವೇ <b>ಲಘುಗಣಕ</b>: ಅದು \"ಈ ಮೊತ್ತ ತಲುಪಲು ಎಷ್ಟು ಗಂಟೆ?\" ಎಂಬ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುತ್ತದೆ.","sw.mirrorY":"ಚುಕ್ಕೆ ರೇಖೆ y = x ಒಂದು ಕನ್ನಡಿ. ವಕ್ರರೇಖೆಯ ಕನ್ನಡಿ ಬಿಂಬವೇ <b>ಲಘುಗಣಕ</b>: ಅದು \"ಈ ಮೊತ್ತ ತಲುಪಲು ಎಷ್ಟು ವರ್ಷ?\" ಎಂಬ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುತ್ತದೆ.","sw.try2":"ಪ್ರಯತ್ನಿಸಿ: ದರವನ್ನು 0 ಕ್ಕಿಂತ ಕೆಳಗೆ ಮತ್ತು 0 ಕ್ಕಿಂತ ಮೇಲೆ ಸರಿಸಿ. ವಕ್ರರೇಖೆ ಮತ್ತು ಅದರ ಕನ್ನಡಿ ಬಿಂಬ ದಿಕ್ಕು ಬದಲಿಸುತ್ತವೆ.",
  "g1":"ಮಾದರಿ ಆಯ್ಕೆ: ಸಮ ವ್ಯತ್ಯಾಸಗಳು → ರೇಖೀಯ; ಸಮ ಅನುಪಾತಗಳು → ಘಾತೀಯ; ಸಮ ಪ್ರಮಾಣದಲ್ಲಿ ಬದಲಾಗುವ ವ್ಯತ್ಯಾಸಗಳು → ವರ್ಗ (ಬಹುಪದ); ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಬದಲಾಗುವ ನಿಯಮ → ಖಂಡಶಃ. ಪ್ರತಿ ಮಾದರಿಗೂ ಮಿತಿಗಳಿವೆ: ಆಹಾರ ಅಥವಾ ಸ್ಥಳ ಕಡಿಮೆಯಾದಾಗ ನಿಜವಾದ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ, ಹೊಂದಿಸಿದ ಮಾದರಿ ದತ್ತಾಂಶದ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಮಾತ್ರ ನಂಬಲರ್ಹ.","qm":"ಸಮ ಕಾಲಾಂತರಗಳಲ್ಲಿ ಅಳೆದ ಪರಿಮಾಣ {y}. ಯಾವ ಮಾದರಿ ಉತ್ತಮವಾಗಿ ಹೊಂದುತ್ತದೆ: ರೇಖೀಯ, ಘಾತೀಯ ಅಥವಾ ವರ್ಗ?","sm1":"ವ್ಯತ್ಯಾಸಗಳು, ಅನುಪಾತಗಳು ಮತ್ತು ಎರಡನೇ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಿ","m.exp":"ಘಾತೀಯ (ಸಮ ಅನುಪಾತಗಳು)","m.lin":"ರೇಖೀಯ (ಸಮ ವ್ಯತ್ಯಾಸಗಳು)","m.quad":"ವರ್ಗ (ಸಮ ಎರಡನೇ ವ್ಯತ್ಯಾಸಗಳು)",
  "name":"ಘಾತೀಯ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕ್ಷಯ ಹಾಗೂ ರೇಖೀಯ ಬದಲಾವಣೆ",
  "fsub":"ಬೆಳವಣಿಗೆ ಅಂಶ b = 1 + r (r = ಪ್ರತಿ ಹಂತದ ದರ);  b > 1 ಬೆಳವಣಿಗೆ, 0 < b < 1 ಕ್ಷಯ;  ರೇಖೀಯ ಪ್ರತಿ ಹಂತ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುತ್ತದೆ, ಘಾತೀಯ ಅದೇ ಅಂಶದಿಂದ ಗುಣಿಸುತ್ತದೆ",
  "idea":"ರೇಖೀಯ ಬದಲಾವಣೆ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುತ್ತದೆ; ಘಾತೀಯ ಬದಲಾವಣೆ ಅದೇ ಅಂಶದಿಂದ ಗುಣಿಸುತ್ತದೆ. ಘಾತೀಯ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗಿ ಆರಂಭವಾದರೂ ಕೊನೆಗೆ ಯಾವುದೇ ರೇಖೀಯ ಬೆಳವಣಿಗೆಯನ್ನು ಮೀರುತ್ತದೆ.",
  "p.v":"ನೋಟ","p.a":"ಆರಂಭಿಕ ಮೊತ್ತ a","p.r":"ಪ್ರತಿ ಹಂತದ ದರ r","p.d":"ರೇಖೀಯ ಮಾದರಿ: ಪ್ರತಿ ಹಂತ ಸೇರಿಸುವುದು","p.x":"ಹಂತಗಳು x",
  "ex.bacteria":"🦠 ಪ್ರಯೋಗಾಲಯದ ತಟ್ಟೆಯಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ex.savings":"🏦 ಚಕ್ರಬಡ್ಡಿ ಉಳಿತಾಯ","ex.medicine":"💊 ರಕ್ತದಲ್ಲಿ ಔಷಧಿ","ex.car":"🚗 ಕಾರಿನ ಮೌಲ್ಯ",
  "bacteria.what":"🦠 ಪ್ರತಿ ಗಂಟೆ ದ್ವಿಗುಣಗೊಳ್ಳುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","savings.what":"🏦 ಪ್ರತಿ ವರ್ಷ ಬೆಳೆಯುವ ಉಳಿತಾಯ","medicine.what":"💊 ಪ್ರತಿ ಗಂಟೆ ರಕ್ತದಲ್ಲಿ ಉಳಿದ ಔಷಧಿ (mg)","car.what":"🚗 ಪ್ರತಿ ವರ್ಷ ಕಾರಿನ ಮೌಲ್ಯ (ಸಾವಿರಗಳಲ್ಲಿ)",
  "bacteria.u":" ಬ್ಯಾಕ್ಟೀರಿಯಾ","savings.u":"","medicine.u":" mg","car.u":" ಸಾವಿರ","bacteria.step":"ಗಂಟೆಗಳು","savings.step":"ವರ್ಷಗಳು","medicine.step":"ಗಂಟೆಗಳು","car.step":"ವರ್ಷಗಳು",
  "bacteria.xl":"ಗಂಟೆಗಳು","savings.xl":"ವರ್ಷಗಳು","medicine.xl":"ಗಂಟೆಗಳು","car.xl":"ವರ್ಷಗಳು",
  "v.model":"ಘಾತೀಯ ಮಾದರಿ","v.b":"ಬೆಳವಣಿಗೆ ಅಂಶ b","v.y":"{x} ಹಂತಗಳ ನಂತರ","v.lin":"ರೇಖೀಯ ಮಾದರಿ","v.dbl":"ದ್ವಿಗುಣ ಸಮಯ","v.half":"ಅರ್ಧಾಯುಷ್ಯ","v.cross":"ಘಾತೀಯ ರೇಖೀಯವನ್ನು ಮೀರುವ ಹಂತ","v.sub":"ಹನ್ನೆರಡನೇ ಭಾಗದ ಅಂಶ b^(1/12)",
  "t1.g":"{a} ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಹಂತ b = {b} ಯಿಂದ ಗುಣಿಸಿ (+{r} %). {x} ಹಂತಗಳ ನಂತರ: {a} × {b}^{x} = {y}{u}.",
  "t1.d":"{a} ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಹಂತ b = {b} ಯಿಂದ ಗುಣಿಸಿ (−{r} %). {x} ಹಂತಗಳ ನಂತರ: {a} × {b}^{x} = {y}{u}.",
  "t1.flat":"r = 0 ಆದಾಗ ಅಂಶ b = 1: ಮೊತ್ತ {a}{u} ನಲ್ಲೇ ಇರುತ್ತದೆ. ಬೆಳವಣಿಗೆಯೂ ಇಲ್ಲ, ಕ್ಷಯವೂ ಇಲ್ಲ.",
  "t2":"ರೇಖೀಯ ಮಾದರಿ ಪ್ರತಿ ಹಂತ ಅದೇ ಮೊತ್ತ ({d}) ಸೇರಿಸುತ್ತದೆ: {x} ಹಂತಗಳ ನಂತರ {L}{u}. ರೇಖೀಯ: ಸಮ ವ್ಯತ್ಯಾಸಗಳು. ಘಾತೀಯ: ಸಮ ಅನುಪಾತಗಳು.",
  "t3.g":"ಘಾತೀಯ ಮಾದರಿ {c}ನೇ ಹಂತದಲ್ಲಿ ರೇಖೀಯವನ್ನು ಮೀರಿ ನಂತರ ಬಹಳ ಹಿಂದೆ ಬಿಡುತ್ತದೆ. ದ್ವಿಗುಣ ಸಮಯ ≈ {h} {st}.",
  "t3.g0":"ಇಲ್ಲಿ ಘಾತೀಯ ಆರಂಭದಿಂದಲೇ ಮುಂದಿದೆ. ದ್ವಿಗುಣ ಸಮಯ ≈ {h} {st}: ಪ್ರತಿ {h} {st} ಗೆ ಮೊತ್ತ ದ್ವಿಗುಣ.",
  "t3.d":"ಕ್ಷಯ: ಅರ್ಧಾಯುಷ್ಯ ≈ {h} {st}. ಮೊತ್ತ 0 ಗೆ ಹತ್ತಿರವಾಗುತ್ತಲೇ ಇರುತ್ತದೆ, ಆದರೆ ಎಂದೂ 0 ಆಗದು (ಅನಂತಸ್ಪರ್ಶಿ y = 0).",
  "t3.flat":"ಬೆಳವಣಿಗೆಗೆ r ಅನ್ನು 0 ಮೇಲೆ, ಕ್ಷಯಕ್ಕೆ 0 ಕೆಳಗೆ ಸರಿಸಿ ವಕ್ರ ಬಾಗುವುದನ್ನು ನೋಡಿ.",
  "t4.0":"ಓಟ: ಚುಕ್ಕೆ ರೇಖೆ ರೇಖೀಯ, ವಕ್ರ ಘಾತೀಯ. ಘಾತೀಯ ನಿಧಾನವಾಗಿ ಆರಂಭಿಸಿ ಬಹಳ ಮುಂದೆ ಮುಗಿಸುತ್ತದೆ.",
  "t4.1":"ಕೋಷ್ಟಕ: ರೇಖೀಯ ಕಾಲಂನಲ್ಲಿ ವ್ಯತ್ಯಾಸಗಳು ಸಮ; ಘಾತೀಯ ಕಾಲಂನಲ್ಲಿ ಅನುಪಾತಗಳು ಸಮ (ಪ್ರತಿ ಹಂತ × {b}).",
  "t4.2":"y = bˣ ಯಾವಾಗಲೂ (0, 1) ಮೂಲಕ ಹೋಗುತ್ತದೆ; y = x ನಲ್ಲಿ ಅದರ ಪ್ರತಿಬಿಂಬ ಲಘುಗಣಕ y = log_b x, ಅದು (1, 0) ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಒಂದು ಮೌಲ್ಯ ತಲುಪಲು ಎಷ್ಟು ಹಂತಗಳು ಎಂದು ಲಘುಗಣಕ ಹೇಳುತ್ತದೆ.",
  "t5.bacteria":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎರಡಾಗಿ ಒಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಸಂಖ್ಯೆ ದ್ವಿಗುಣ: 8 ಗಂಟೆಗಳಲ್ಲಿ 50 → 12,800. ಅದಕ್ಕೇ ಕೈ ತೊಳೆಯುವುದು ಮುಖ್ಯ!",
  "t5.savings":"ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಬೆಳವಣಿಗೆಯ ಮೇಲೂ ಬೆಳವಣಿಗೆ. ಸರಳ ಬೆಳವಣಿಗೆ (ರೇಖೀಯ) ಪ್ರತಿ ವರ್ಷ ಅದೇ ಮೊತ್ತ ಸೇರಿಸುತ್ತದೆ.",
  "t5.medicine":"ವೈದ್ಯರು ಔಷಧಿ ಪ್ರಮಾಣ ಯೋಜಿಸಲು ಅರ್ಧಾಯುಷ್ಯ ಬಳಸುತ್ತಾರೆ: ಕೆಲವು ಅರ್ಧಾಯುಷ್ಯಗಳ ನಂತರ ಬಹಳ ಕಡಿಮೆ ಔಷಧಿ ಉಳಿಯುತ್ತದೆ.",
  "t5.car":"ಕಾರು ಪ್ರತಿ ವರ್ಷ ಅದೇ ಶೇಕಡಾ ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ಮೊದಲ ವರ್ಷಗಳಲ್ಲಿ ಹೆಚ್ಚು ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t6":"ಹಂತ ಬದಲಿಸಿ: ದರ ವರ್ಷಕ್ಕೆ {r} % ಆದರೆ, ತಿಂಗಳ ಅಂಶ b^(1/12) = {bm}, ಸುಮಾರು ತಿಂಗಳಿಗೆ {rm} %.",
  "q1.bacteria":"ಫಲಕದಲ್ಲಿ: {a} ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ ಗಂಟೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ ({r} % ಬೆಳವಣಿಗೆ). {x} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು? ದ್ವಿಗುಣ ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.savings":"ಫಲಕದಲ್ಲಿ: {a} ಉಳಿತಾಯ ವರ್ಷಕ್ಕೆ {r} % ಬೆಳೆಯುತ್ತದೆ. {x} ವರ್ಷಗಳ ನಂತರ ಎಷ್ಟು? ದ್ವಿಗುಣ ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.medicine":"ಫಲಕದಲ್ಲಿ: {a} mg ಔಷಧಿ ಗಂಟೆಗೆ {r} % ಕಡಿಮೆಯಾಗುತ್ತದೆ. {x} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ? ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.car":"ಫಲಕದಲ್ಲಿ: {a} ಸಾವಿರ ಮೌಲ್ಯದ ಕಾರು ವರ್ಷಕ್ಕೆ {r} % ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. {x} ವರ್ಷಗಳ ನಂತರ ಮೌಲ್ಯ ಎಷ್ಟು? ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1g":"ದ್ವಿಗುಣ ಸಮಯ = ln 2 ÷ ln b ≈ {h} {st}","s1d":"ಅರ್ಧಾಯುಷ್ಯ = ln 0.5 ÷ ln b ≈ {h} {st}","s1f":"b = 1: ಬದಲಾವಣೆ ಇಲ್ಲ",
  "q2":"ಈ ಕೋಷ್ಟಕ ರೇಖೀಯವೇ ಘಾತೀಯವೇ? y = {s}","s2a":"ವ್ಯತ್ಯಾಸಗಳು: {d}","s2b":"ಅನುಪಾತಗಳು: {q}","a2e":"ಘಾತೀಯ: ಸಮ ಅನುಪಾತಗಳು (× {f})","a2l":"ರೇಖೀಯ: ಸಮ ವ್ಯತ್ಯಾಸಗಳು (+{d})",
  "q3":"ಘಾತೀಯ ಉತ್ಪನ್ನ y = a · bˣ, (0, {a}) ಮತ್ತು ({n}, {y}) ಮೂಲಕ ಹೋಗುತ್ತದೆ. a ಮತ್ತು b ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಉಳಿತಾಯ ವರ್ಷಕ್ಕೆ {r} % ಬೆಳೆಯುತ್ತದೆ. ಸಮಾನ ತಿಂಗಳ ಬೆಳವಣಿಗೆ ದರ ಎಷ್ಟು?","a4":"ಸುಮಾರು ತಿಂಗಳಿಗೆ {m} %",
  "q5":"ಒಂದು ಮಾದರಿ y = {a} · {b}ˣ. {a} ಮತ್ತು {b} ಅರ್ಥವೇನು?","s5a":"a = {a}: ಆರಂಭದಲ್ಲಿ (x = 0) ಮೊತ್ತ","s5g":"b = {b} > 1: ಪ್ರತಿ ಹಂತ {r} % ಬೆಳವಣಿಗೆ","s5d":"b = {b} < 1: ಪ್ರತಿ ಹಂತ {r} % ಕ್ಷಯ",
  "a5g":"{a} ಯಿಂದ ಆರಂಭ, ಪ್ರತಿ ಹಂತ {r} % ಬೆಳವಣಿಗೆ","a5d":"{a} ಯಿಂದ ಆರಂಭ, ಪ್ರತಿ ಹಂತ {r} % ಕ್ಷಯ",
  "q6":"ಯೋಜನೆ A {a} ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ವಾರ ದ್ವಿಗುಣವಾಗುತ್ತದೆ. ಯೋಜನೆ B {a} ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ವಾರ {d} ಸೇರಿಸುತ್ತದೆ. ಯಾವ ವಾರದಲ್ಲಿ A ಮೊದಲ ಬಾರಿ ದೊಡ್ಡದು?","s6":"ವಾರ {k}: A = {e}, B = {l}","a6":"ವಾರ {k}",
  "c.v0":"ರೇಖೀಯ ಮತ್ತು ಘಾತೀಯ ಓಟ","c.v1":"ಕೋಷ್ಟಕ: ವ್ಯತ್ಯಾಸ ಮತ್ತು ಅನುಪಾತ","c.v2":"ಘಾತೀಯ ಮತ್ತು ಲಘುಗಣಕ","c.cross":"{k}ನೇ ಹಂತದಲ್ಲಿ ಮೀರಿತು","c.step":"ಹಂತ","c.exp":"ಘಾತೀಯ","c.diff":"ವ್ಯತ್ಯಾಸ","c.ratio":"ಅನುಪಾತ","c.lin":"ರೇಖೀಯ",
  "c.rule":"ರೇಖೀಯ: ಸಮ ವ್ಯತ್ಯಾಸ · ಘಾತೀಯ: ಸಮ ಅನುಪಾತ","c.nolog":"b = 1: ಲಘುಗಣಕ ಇಲ್ಲ","c.asym":"ಅನಂತಸ್ಪರ್ಶಿಗಳು: y = 0, x = 0","c.dbl":"ದ್ವಿಗುಣ ಸಮಯ","c.half":"ಅರ್ಧಾಯುಷ್ಯ",
  "u.dbl":"ಪ್ರತಿ ಹಂತ ದ್ವಿಗುಣ: r = 100 %","u.half":"ಪ್ರತಿ ಹಂತ ಅರ್ಧ: r = −50 %"
 }
},
kw:{
  en:{law:["exponential growth","exponential decay","exponential function","exponential model","growth factor","decay factor","linear vs exponential","linear or exponential","percent per year","doubling time"],
    ex:{bacteria:["bacteria doubl","lab dish","petri"],savings:["savings grow","savings"],medicine:["medicine","drug in the blood"],car:["car value","value of a car","depreciat"]},
    vrace:["race","compare with adding","linear vs"],vtab:["table","differences and ratios"],vlog:["logarithm","log graph","inverse"],
    decw:["decay","loses","decreases","falls","depreciat","less each"],dblw:["doubles","doubling"],halfw:["halves"],aw:["start with","starts at","start ","initial","worth"],dw:["adding","add ","plus"],xw:["after"],xa:["hours","years","weeks","steps"],aa:["mg","bacteria","thousand"],param:{a:["start"],x:["steps"]}},
  es:{law:["crecimiento exponencial","decaimiento exponencial","función exponencial","factor de crecimiento","lineal o exponencial"],
    ex:{bacteria:["bacterias"],savings:["ahorros"],medicine:["medicamento"],car:["valor del auto","valor del coche"]},
    vrace:["carrera"],vtab:["tabla"],vlog:["logaritmo"],decw:["pierde","decaimiento","baja"],dblw:["se duplican","se duplica"],halfw:["mitad"],aw:["empiezan","empieza","inicial"],dw:["suma"],xw:["tras","después de"],xa:["horas","años"],aa:["mg"],param:{a:["inicial"]}},
  hi:{law:["चरघातांकी वृद्धि","चरघातांकी क्षय","चरघातांकी फलन","वृद्धि गुणक"],
    ex:{bacteria:["बैक्टीरिया"],savings:["बचत"],medicine:["दवा"],car:["कार का मूल्य","कार की कीमत"]},
    vrace:["दौड़"],vtab:["सारणी"],vlog:["लघुगणक"],decw:["क्षय","घटती","घटता"],dblw:["दोगुने","दोगुना"],halfw:["आधा"],aw:["शुरुआत"],dw:["जोड़"],xw:["बाद"],xa:["घंटे","वर्ष"],aa:["mg"],param:{a:["शुरुआत"]}},
  te:{law:["ఘాతీయ వృద్ధి","ఘాతీయ క్షయం","ఘాతీయ ప్రమేయం","వృద్ధి గుణకం"],
    ex:{bacteria:["బ్యాక్టీరియా"],savings:["పొదుపు"],medicine:["మందు"],car:["కారు విలువ"]},
    vrace:["పోటీ"],vtab:["పట్టిక"],vlog:["సంవర్గమానం"],decw:["క్షయం","తగ్గుతుంది"],dblw:["రెట్టింపు"],halfw:["సగం"],aw:["ప్రారంభ"],dw:["కలుపు"],xw:["తర్వాత"],xa:["గంటలు","సంవత్సరాలు"],aa:["mg"],param:{a:["ప్రారంభ"]}},
  ta:{law:["அடுக்குக்குறி வளர்ச்சி","அடுக்குக்குறி சிதைவு","அடுக்குக்குறிச் சார்பு","வளர்ச்சிக் காரணி"],
    ex:{bacteria:["பாக்டீரியா"],savings:["சேமிப்பு"],medicine:["மருந்து"],car:["கார் மதிப்பு"]},
    vrace:["பந்தயம்"],vtab:["அட்டவணை"],vlog:["மடக்கை"],decw:["சிதைவு","குறைவு","குறைகிறது"],dblw:["இரட்டிப்பு","இரட்டிக்கும்"],halfw:["பாதி"],aw:["தொடக்க"],dw:["கூட்டு"],xw:["பின்"],xa:["மணிநேர","ஆண்டு"],aa:["mg"],param:{a:["தொடக்க"]}},
  kn:{law:["ಘಾತೀಯ ಬೆಳವಣಿಗೆ","ಘಾತೀಯ ಕ್ಷಯ","ಘಾತೀಯ ಉತ್ಪನ್ನ","ಬೆಳವಣಿಗೆ ಅಂಶ"],
    ex:{bacteria:["ಬ್ಯಾಕ್ಟೀರಿಯಾ"],savings:["ಉಳಿತಾಯ"],medicine:["ಔಷಧಿ"],car:["ಕಾರಿನ ಮೌಲ್ಯ"]},
    vrace:["ಓಟ"],vtab:["ಕೋಷ್ಟಕ"],vlog:["ಲಘುಗಣಕ"],decw:["ಕ್ಷಯ","ಕಡಿಮೆ"],dblw:["ದ್ವಿಗುಣ"],halfw:["ಅರ್ಧ"],aw:["ಆರಂಭ"],dw:["ಸೇರಿಸ"],xw:["ನಂತರ"],xa:["ಗಂಟೆ","ವರ್ಷ"],aa:["mg"],param:{a:["ಆರಂಭ"]}}
}
});
})(window.TB);
