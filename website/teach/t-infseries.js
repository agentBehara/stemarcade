// Infinite Sequences & Series: Convergence Tests — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='infseries', tx=TB.tr(ID);
const S=['Σ a·rⁿ','Σ a/n','Σ a/nᵖ','Σ (−1)ⁿ⁺¹ a/nᵖ'], ty=v=>Math.max(0,S.indexOf(v));
const term=(k,p,n)=>k===0?p.a*Math.pow(p.r,n-1):k===1?p.a/n:k===2?p.a/Math.pow(n,p.p):(n%2?1:-1)*p.a/Math.pow(n,p.p);
TB.topic({
id:ID, subj:'math', ord:145, short:"Σ aₙ → S ?",
hint:[],
route:[{re:'infinite series|series converge|converges? or diverges?|convergence test|ratio test|integral test|comparison test|alternating series|harmonic series|p-series|nth[- ]term test|partial sums?|absolute(ly)? conver|conditional(ly)? conver|serie infinita|serie arm[oó]nica|criterio de (la raz[oó]n|la integral|comparaci[oó]n)|serie alternada|sumas parciales',kw:'isw',s:30}],
formula:'Sₙ = a₁ + a₂ + … + aₙ,  S = lim Sₙ (n → ∞)',
params:{ ty:{l:'p.ty',choice:S}, a:{l:'p.a',u:'',min:0.5,max:100,step:0.5}, r:{l:'p.r',u:'',min:-1.2,max:1.2,step:0.05}, p:{l:'p.p',u:'',min:0.5,max:3,step:0.1}, N:{l:'p.N',u:'',min:1,max:60,step:1} },
examples:[
  {id:'bounce',set:{ty:S[0],a:10,r:0.6,p:2,N:8}},
  {id:'dose',set:{ty:S[0],a:100,r:0.5,p:2,N:6}},
  {id:'books',set:{ty:S[1],a:0.5,r:0.5,p:1,N:10}},
  {id:'tiles',set:{ty:S[2],a:1,r:0.5,p:2,N:12}},
  {id:'walk',set:{ty:S[3],a:1,r:0.5,p:1,N:15}}
],
calc(p){ const k=ty(p.ty), N=Math.round(p.N); let SN=0; const T=[], Ps=[]; for(let n=1;n<=N;n++){ const t=term(k,p,n); T.push(t); SN+=t; Ps.push(SN); }
  const next=term(k,p,N+1); let conv, L=NaN, absC=false, ratio;
  if(k===0){ conv=Math.abs(p.r)<1; if(conv) L=p.a/(1-p.r); absC=conv; ratio=Math.abs(p.r); }
  else if(k===1){ conv=false; ratio=1; }
  else if(k===2){ conv=p.p>1; absC=conv; ratio=1; if(conv){ let s=0; for(let n=1;n<=2000;n++) s+=1/Math.pow(n,p.p); s+=1/((p.p-1)*Math.pow(2000,p.p-1))-0.5/Math.pow(2000,p.p); L=p.a*s; } }
  else { conv=true; absC=p.p>1; ratio=1; let s=0, s1=0; for(let n=1;n<=4001;n++){ s1=s; s+=(n%2?1:-1)/Math.pow(n,p.p); } L=p.a*(s+s1)/2; }
  const tail=k===2&&p.p>1?[p.a/((p.p-1)*Math.pow(N+1,p.p-1)),p.a/((p.p-1)*Math.pow(N,p.p-1))]:null;
  return {k,N,SN,T,Ps,next,conv,L,absC,ratio,tail,termsToZero:!(k===0&&Math.abs(p.r)>=1)}; },
verdict(r){ return r.conv?(r.k===3&&!r.absC?tx('w.cond'):tx('w.conv')):tx('w.div'); },
vals(p,r,ex){ const o=[[tx('v.an'),'a'+r.N+' = '+fmt(r.T[r.N-1],5)],[tx('v.SN'),'S'+r.N+' = '+fmt(r.SN,5)],[tx('v.res'),this.verdict(r)]];
  if(r.conv) o.push(['S',fmt(r.L,5)],['|S − S'+r.N+'|',fmt(Math.abs(r.L-r.SN),5)]); else o.push(['S','∞ / —']);
  if(r.k===0) o.push(['|r|',fmt(Math.abs(p.r),3)]); if(r.k===3) o.push(['|aₙ₊₁|',fmt(Math.abs(r.next),5)]); if(r.tail) o.push(['∫',fmt(r.tail[0],5)+' … '+fmt(r.tail[1],5)]);
  return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const k=r.k, N=r.N, M=(v,d)=>fmt(v,d).replace(/^-/,'−'), out=[], a=fmt(p.a), first=r.T.slice(0,Math.min(4,N)).map(v=>M(v,3)).join(' + ')+(N>4?' + …':''), W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}. (S is the rule list here, so the helper is W.)
  const v={rule:S[k],a,r:M(p.r),N,first,SN:M(r.SN,3),L:M(r.L,3),p:fmt(p.p)};
  out.push((['bounce','dose','books','tiles','walk'].includes(ex.id)?W('ex.'+ex.id):undefined)+' '+W(k===0?'rule0':'rule',v));
  out.push(W('idea'));
  out.push(W(N===1?'first1':'firstN',v));
  out.push(k===0?W(r.conv?'geoC':'geoD',v):k===1?W('harm'):k===2?W(r.conv?'pC':'pD',v):W(r.absC?'alt':'altCond',v));
  out.push(W(r.conv?'tryC':'tryD'));
  return out; },
talk(p,r,ex){ const o={N:r.N,S:fmt(r.SN,5),L:r.conv?fmt(r.L,5):'∞',g:r.conv?fmt(Math.abs(r.L-r.SN),5):'∞',a:fmt(p.a),r:fmt(p.r),p:fmt(p.p),e:fmt(Math.abs(r.next),5),t0:r.tail?fmt(r.tail[0],5):'',t1:r.tail?fmt(r.tail[1],5):''};
  const t2=r.k===0?tx(Math.abs(p.r)<1?'t2.0c':'t2.0d',o):r.k===1?tx('t2.1',o):r.k===2?tx(p.p>1?'t2.2c':'t2.2d',o):tx(p.p>1?'t2.3a':'t2.3c',o);
  return [tx(r.conv?'t1c':'t1d',o),t2,tx('t3.'+r.k),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, N=r.N, shown=fin?N:Math.max(1,Math.min(N,Math.ceil(((t%6)/6)*1.25*N)));
  const col={bounce:'#ff7043',dose:'#ab47bc',books:'#8d6e63',tiles:'#26a69a',walk:'#66bb6a'}[ex.id];
  // terms (top)
  const tx0=70, tx1=900, ty0=40, ty1=210, tm=Math.max(...r.T.map(Math.abs),1e-9), bw=(tx1-tx0)/Math.max(N,8), mid=r.T.some(v=>v<0)?(ty0+ty1)/2:ty1, hs=(r.T.some(v=>v<0)?(ty1-ty0)/2:(ty1-ty0))/tm;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(tx0,mid); c.lineTo(tx1,mid); c.stroke();
  for(let i=0;i<shown;i++){ const v=r.T[i]; c.fillStyle=col; c.globalAlpha=i===shown-1&&!fin?0.6:0.9; c.fillRect(tx0+i*bw+2,v>=0?mid-v*hs:mid,Math.max(2,bw-4),Math.abs(v)*hs); } c.globalAlpha=1;
  label(c,tx('c.terms'),tx0+60,ty0-14,THEME.muted,13);
  // partial sums (bottom)
  const px0=70, px1=900, py0=260, py1=470, vals=r.Ps.slice(); if(r.conv) vals.push(r.L); vals.push(0); let lo=Math.min(...vals), hi=Math.max(...vals); if(hi-lo<1e-9){ hi+=1; lo-=1; }
  const pad=(hi-lo)*0.1, X=i=>px0+(i+0.5)*(px1-px0)/Math.max(N,8), Y=v=>py1-(v-lo+pad)/(hi-lo+2*pad)*(py1-py0);
  c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(px0,Y(0)); c.lineTo(px1,Y(0)); c.stroke();
  if(r.conv){ c.strokeStyle=THEME.good; c.lineWidth=2.5; c.setLineDash([9,6]); c.beginPath(); c.moveTo(px0,Y(r.L)); c.lineTo(px1,Y(r.L)); c.stroke(); c.setLineDash([]); label(c,'S = '+fmt(r.L,4),px1-70,Y(r.L)+(Y(r.L)>py0+30?-18:18),THEME.good,14); }
  c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<shown;i++){ i?c.lineTo(X(i),Y(r.Ps[i])):c.moveTo(X(i),Y(r.Ps[i])); } c.stroke();
  for(let i=0;i<shown;i++){ c.fillStyle=i===N-1?THEME.force:THEME.vel; c.beginPath(); c.arc(X(i),Y(r.Ps[i]),i===N-1?6:4,0,7); c.fill(); }
  label(c,'S'+N+' = '+fmt(r.SN,4),clamp(X(N-1),140,800),clamp(Y(r.SN)-22,py0,py1),THEME.force,14); label(c,tx('c.sums'),px0+70,py0-16,THEME.muted,13);
  label(c,{bounce:'⚽',dose:'💊',books:'📚',tiles:'🟩',walk:'🚶'}[ex.id],tx1-20,ty0+10,THEME.ink,22);
  readout(c,[S[r.k],'S'+N+' = '+fmt(r.SN,5),this.verdict(r)+(r.conv?':  S = '+fmt(r.L,5):'')],W-330,ty0+30);
  c.restore(); },
problems(p,r,ex){ const N=r.N;
  const cur={from:true,q:tx('q1',{f:S[r.k],a:fmt(p.a),r:fmt(p.r),p:fmt(p.p),N}),steps:[r.k===0?`S${N} = a(1 − rᴺ) ÷ (1 − r) = ${fmt(r.SN,5)}`:`S${N} = ${r.T.slice(0,3).map(v=>fmt(v,4)).join(' + ')}${N>3?' + …':''} = ${fmt(r.SN,5)}`,tx('s1.'+r.k+(r.conv?'c':'d'),{r:fmt(p.r),p:fmt(p.p)})],ans:`S${N} = ${fmt(r.SN,5)}; ${this.verdict(r)}${r.conv?', S = '+fmt(r.L,5):''}`};
  const a2=pick([4,6,8,12,20]), [rn,rd]=pick([[1,2],[1,3],[2,3],[1,4],[3,4]]);
  const q2={q:tx('q2',{a:a2,r:rn+'/'+rd}),steps:[`|r| = ${rn}/${rd} < 1`,`S = ${a2} ÷ (1 − ${rn}/${rd}) = ${a2} × ${rd}/${rd-rn}`],ans:fmt(a2*rd/(rd-rn),4)};
  const p3=pick([0.5,1,1.5,2,3]);
  const q3={q:tx('q3',{p:p3}),steps:[tx('s3a'),p3>1?`p = ${p3} > 1`:`p = ${p3} ≤ 1`],ans:p3>1?tx('w.conv'):tx('w.div')};
  const k4=pick([2,3,4,5]);
  const q4={q:tx('q4',{k:k4}),steps:[`aₙ₊₁ ÷ aₙ = ((n + 1) ÷ ${k4}ⁿ⁺¹) × (${k4}ⁿ ÷ n) = (n + 1) ÷ (${k4}n)`,`n → ∞: → 1/${k4} < 1`],ans:tx('w.conv')+' (L = 1/'+k4+')'};
  const N5=pick([4,5,9,10,19]);
  const q5={q:tx('q5',{N:N5}),steps:[tx('s5a'),`|S − S${N5}| ≤ 1 ÷ ${N5+1}² = ${fmt(1/((N5+1)*(N5+1)),5)}`],ans:'≤ '+fmt(1/((N5+1)*(N5+1)),5)};
  const k6=pick([1,2,3,5]);
  const q6={q:tx('q6',{k:k6}),steps:[`aₙ = n ÷ (n + ${k6}) → 1 ≠ 0`,tx('s6b')],ans:tx('w.div')};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase().replace(/−/g,'-'), K=x.KW, used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  if(x.has(q,K.alw)) setP('ty',S[3],tx('und.3')); else if(x.has(q,K.pw)) setP('ty',S[2],tx('und.2')); else if(x.has(q,K.hw)) setP('ty',S[1],tx('und.1')); else if(x.has(q,K.gw)) setP('ty',S[0],tx('und.0'));
  let m=low.match(/\br\s*=\s*(-?\d+(?:\.\d+)?)/)||low.match(/(?:ratio|razón|अनुपात|నిష్పత్తి|விகிதம்|ಅನುಪಾತ)\D{0,6}(-?\d+(?:\.\d+)?)/); if(m){ setP('r',+m[1],'r = '+m[1]); used(Math.abs(+m[1])); }
  m=low.match(/\bp\s*=\s*(\d+(?:\.\d+)?)/)||low.match(/1\s*\/\s*n\s*(?:\^|\*\*)\s*(\d+(?:\.\d+)?)/); if(m){ setP('p',+m[1],'p = '+m[1]); used(+m[1]); used(1); }
  if(/1\s*\/\s*n\s*²/.test(low)){ setP('p',2,'p = 2'); used(1); }
  m=low.match(/(\d+)\s*(?:terms|términos|पद|పదాలు|உறுப்புகள்|ಪದಗಳು)/)||low.match(/\bn\s*=\s*(\d+)/); if(m){ setP('N',+m[1],'N = '+m[1]); used(+m[1]); }
  m=low.match(/(?:first term|primer término|पहला पद|మొదటి పదం|முதல் உறுப்பு|ಮೊದಲ ಪದ|from|desde|dose of|dosis de)\D{0,6}(\d+(?:\.\d+)?)/); if(m){ setP('a',+m[1],'a = '+m[1]); used(+m[1]); } },
tests:[
  ["en","infinite series: ball dropped from 10 m bounces to 0.6 of its height, r = 0.6, sum of 8 terms","bounce",{"ty":S[0],"a":10,"r":0.6,"N":8}],
  ["en","geometric series for medicine: dose of 100 mg every day, ratio 0.5 stays, partial sums after 6 terms","dose",{"ty":S[0],"a":100,"r":0.5,"N":6}],
  ["en","harmonic series: stacking books over a table edge, overhang with 20 terms","books",{"ty":S[1],"N":20}],
  ["en","p-series test: tiles of side 1/n, total area 1/n^2, 12 terms","tiles",{"ty":S[2],"p":2,"N":12}],
  ["en","alternating series test: walk forward 1, back 1/2, forward 1/3, 15 terms, conditional convergence","walk",{"ty":S[3],"N":15}],
  ["es","serie infinita: pelota que rebota, r = 0.5, 10 términos","bounce",{"r":0.5,"N":10}],
  ["es","serie armónica: libros apilados al borde de la mesa, 30 términos","books",{"ty":S[1],"N":30}],
  ["hi","अनंत श्रेणी: दवा की खुराक, अनुपात 0.4, 8 पद","dose",{"r":0.4,"N":8}],
  ["hi","हरात्मक श्रेणी: मेज़ के किनारे किताबें, 25 पद","books",{"ty":S[1],"N":25}],
  ["te","అనంత శ్రేణి: టైల్స్ 1/n^3, p = 3, 10 పదాలు","tiles",{"ty":S[2],"p":3,"N":10}],
  ["te","ఏకాంతర శ్రేణి: ముందుకు వెనక్కు నడక, 12 పదాలు","walk",{"ty":S[3],"N":12}],
  ["ta","முடிவிலாத் தொடர்: பந்து துள்ளல், r = 0.7, 9 உறுப்புகள்","bounce",{"r":0.7,"N":9}],
  ["ta","இசைத் தொடர்: மேசை விளிம்பில் புத்தகங்கள், 40 உறுப்புகள்","books",{"ty":S[1],"N":40}],
  ["kn","ಅನಂತ ಶ್ರೇಢಿ: ಔಷಧದ ಡೋಸ್, ಅನುಪಾತ 0.3, 5 ಪದಗಳು","dose",{"r":0.3,"N":5}],
  ["kn","ಪರ್ಯಾಯ ಶ್ರೇಢಿ: ಮುಂದೆ ಹಿಂದೆ ನಡಿಗೆ, 20 ಪದಗಳು","walk",{"ty":S[3],"N":20}]
],
i18n:{
 en:{
   "sw.ex.bounce":"A ball bounces; each bounce reaches a fixed share of the last one.","sw.ex.dose":"A medicine dose is taken each day and part of it is still in the body the next day. (General science only: always follow the doctor.)","sw.ex.books":"Books are stacked so each sticks out a bit past the one below.","sw.ex.tiles":"Square tiles get smaller and smaller.","sw.ex.walk":"You walk forward, then back a smaller step, then forward again…","sw.rule0":"The rule on the board is {rule} with first term {a} and ratio r = {r}.","sw.rule":"The rule on the board is {rule}.","sw.idea":"An <b>infinite series</b> adds endless terms. Add them one by one: if the running total settles on a number, it <b>converges</b>; if it keeps growing or swinging, it <b>diverges</b>.","sw.first1":"First {N} term: {first} = <b>{SN}</b>.","sw.firstN":"First {N} terms: {first} = <b>{SN}</b>.","sw.geoC":"r is between −1 and 1, so each term shrinks fast: the total heads for {a} ÷ (1 − {r}) = <b>{L}</b>.","sw.geoD":"r is not between −1 and 1, so the terms don't shrink to 0: the total never settles. It diverges.","sw.harm":"The terms shrink toward 0, yet the total keeps growing forever (slowly). It diverges: shrinking terms are not enough.","sw.pC":"The power {p} is more than 1, so the terms shrink fast enough: the total heads for <b>{L}</b>.","sw.pD":"The power {p} is 1 or less, so the terms shrink too slowly: it diverges.","sw.alt":"The + and − steps cancel more and more, so the total settles near <b>{L}</b>.","sw.altCond":"The + and − steps cancel more and more, so the total settles near <b>{L}</b> (only because of the signs: without them it would diverge).","sw.tryC":"Try it: add more terms with N and watch the red running total creep toward the green line.","sw.tryD":"Try it: add more terms with N and watch the red running total keep moving.",
  "name":"Infinite Series: Convergence Tests",
  "fsub":"add the terms one by one (partial sums); if the partial sums settle on a number the series converges, otherwise it diverges",
  "idea":"An infinite series adds endlessly many terms. Look at the partial sums Sₙ: if they approach a number S, the series converges to S. Tests decide this without adding forever: terms must → 0 (nth-term test), geometric |r| < 1, p-series p > 1, ratio, integral, comparison and alternating series tests.",
  "p.ty":"series","p.a":"a: first term / size","p.r":"r: common ratio","p.p":"p: power","p.N":"N: number of terms",
  "ex.bounce":"⚽ Bouncing ball heights","ex.dose":"💊 Daily medicine doses","ex.books":"📚 Stacking books over a table edge","ex.tiles":"🟩 Tiles of side 1/n","ex.walk":"🚶 Forward and back walk",
  "v.an":"last term","v.SN":"partial sum","v.res":"result",
  "w.conv":"converges","w.div":"diverges","w.cond":"converges conditionally",
  "t1c":"After {N} terms the partial sum is {S}. The series converges to {L}, so only {g} is still missing.",
  "t1d":"After {N} terms the partial sum is {S}, and it keeps growing (or swinging) without settling: the series diverges.",
  "t2.0c":"Geometric with |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}. Ratio test: |aₙ₊₁ ÷ aₙ| = |r| < 1, so it converges absolutely.",
  "t2.0d":"Geometric with |r| = |{r}| ≥ 1: the terms do not → 0, so by the nth-term test the series diverges.",
  "t2.1":"The harmonic series: the terms → 0, yet it diverges. Group them: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + … each group is more than ½. Terms going to 0 is necessary, not enough.",
  "t2.2c":"p-series with p = {p} > 1 converges (integral test: ∫ 1/xᵖ dx from 1 to ∞ is finite). The remainder after {N} terms lies between {t0} and {t1}.",
  "t2.2d":"p-series with p = {p} ≤ 1 diverges: compare with the harmonic series, or note that ∫ 1/xᵖ dx from 1 to ∞ is infinite.",
  "t2.3a":"Alternating, with p = {p} > 1: even Σ |aₙ| converges, so it converges absolutely. Error after {N} terms ≤ next term = {e}.",
  "t2.3c":"Alternating with terms decreasing to 0: it converges, but Σ |aₙ| (p = {p} ≤ 1) diverges, so the convergence is conditional. Error ≤ next term = {e}.",
  "t3.0":"Ask: what happens to the sum when r is close to 1, say 0.99? (It converges, but to a very large a ÷ 0.01.)",
  "t3.1":"Ask: how many books would you need for an overhang of 3 book-lengths? (Huge — the harmonic series grows like ln n.)",
  "t3.2":"Ask: does Σ 1/n² converge faster or slower than Σ 1/n³? Compare the remainders. (1/n³ is faster.)",
  "t3.3":"Ask: why can the alternating sum converge when Σ 1/n does not? (The back-steps cancel most of the forward steps.)",
  "t4.bounce":"A dropped ball rises to a fixed fraction of its height each bounce; the total of all heights is a geometric series with a finite sum.",
  "t4.dose":"Doctors use geometric series: if half the drug remains each day, a daily dose builds up to a steady level of a ÷ (1 − r).",
  "t4.books":"With enough books you can stack them so the top one hangs further than one book-length past the table — because the harmonic series diverges.",
  "t4.tiles":"Tiles of side 1, ½, ⅓, … have total area π²/6 ≈ 1.645 (Euler's Basel problem): an infinite number of tiles, finite floor.",
  "t4.walk":"Walk 1 m forward, ½ m back, ⅓ m forward, …: you end up ln 2 ≈ 0.693 m from the start.",
  "t5":"Other tests: comparison (smaller than a convergent series ⇒ converges), limit comparison, ratio test (L < 1 converges, L > 1 diverges, L = 1 no decision), integral test for positive decreasing terms.",
  "q1":"On the board: {f} with a = {a}, r = {r}, p = {p}. Find S{N} and decide whether the series converges.",
  "s1.0c":"|r| = |{r}| < 1 ⇒ converges to a ÷ (1 − r).","s1.0d":"|r| = |{r}| ≥ 1 ⇒ terms do not → 0 ⇒ diverges.","s1.1d":"Harmonic series ⇒ diverges (p = 1).",
  "s1.2c":"p = {p} > 1 ⇒ converges (p-series test).","s1.2d":"p = {p} ≤ 1 ⇒ diverges (p-series test).","s1.3c":"Terms decrease to 0 with alternating signs ⇒ converges (alternating series test).",
  "q2":"Find the sum of the geometric series {a} + {a}·({r}) + {a}·({r})² + …",
  "q3":"Does Σ 1/nᵖ converge for p = {p}?","s3a":"p-series test: converges only when p > 1.",
  "q4":"Use the ratio test on Σ n ÷ {k}ⁿ.",
  "q5":"Σ (−1)ⁿ⁺¹ ÷ n² is approximated by its first {N} terms. Bound the error.","s5a":"Alternating series: error ≤ first term left out.",
  "q6":"Does Σ n ÷ (n + {k}) converge?","s6b":"nth-term test: the terms do not → 0.",
  "c.terms":"terms aₙ","c.sums":"partial sums Sₙ",
  "und.0":"geometric series","und.1":"harmonic series","und.2":"p-series","und.3":"alternating series"
 },
 es:{
   "sw.ex.bounce":"Una pelota bota; cada bote llega a una parte fija del anterior.","sw.ex.dose":"Se toma una dosis de medicina cada día y parte sigue en el cuerpo al día siguiente. (Solo ciencia general: sigue siempre al médico.)","sw.ex.books":"Se apilan libros de modo que cada uno sobresale un poco del de abajo.","sw.ex.tiles":"Unas baldosas cuadradas se hacen cada vez más pequeñas.","sw.ex.walk":"Caminas hacia delante, luego un paso más corto hacia atrás, luego otra vez hacia delante…","sw.rule0":"La regla del tablero es {rule} con primer término {a} y razón r = {r}.","sw.rule":"La regla del tablero es {rule}.","sw.idea":"Una <b>serie infinita</b> suma términos sin fin. Súmalos uno a uno: si el total acumulado se asienta en un número, <b>converge</b>; si sigue creciendo u oscilando, <b>diverge</b>.","sw.first1":"Primer {N} término: {first} = <b>{SN}</b>.","sw.firstN":"Primeros {N} términos: {first} = <b>{SN}</b>.","sw.geoC":"r está entre −1 y 1, así que cada término se encoge rápido: el total tiende a {a} ÷ (1 − {r}) = <b>{L}</b>.","sw.geoD":"r no está entre −1 y 1, así que los términos no se encogen hasta 0: el total nunca se asienta. Diverge.","sw.harm":"Los términos se encogen hacia 0, pero el total sigue creciendo para siempre (despacio). Diverge: que los términos se encojan no basta.","sw.pC":"La potencia {p} es mayor que 1, así que los términos se encogen lo bastante rápido: el total tiende a <b>{L}</b>.","sw.pD":"La potencia {p} es 1 o menos, así que los términos se encogen demasiado despacio: diverge.","sw.alt":"Los pasos + y − se cancelan cada vez más, así que el total se asienta cerca de <b>{L}</b>.","sw.altCond":"Los pasos + y − se cancelan cada vez más, así que el total se asienta cerca de <b>{L}</b> (solo gracias a los signos: sin ellos divergiría).","sw.tryC":"Pruébalo: añade más términos con N y mira cómo el total rojo se acerca a la línea verde.","sw.tryD":"Pruébalo: añade más términos con N y mira cómo el total rojo sigue moviéndose.",
  "name":"Series infinitas: criterios de convergencia",
  "fsub":"suma los términos uno a uno (sumas parciales); si las sumas parciales se estabilizan en un número, la serie converge; si no, diverge",
  "idea":"Una serie infinita suma infinitos términos. Mira las sumas parciales Sₙ: si se acercan a un número S, la serie converge a S. Los criterios lo deciden sin sumar para siempre: los términos deben → 0 (criterio del término n-ésimo), geométrica |r| < 1, serie p con p > 1, criterios de la razón, de la integral, de comparación y de series alternadas.",
  "p.ty":"serie","p.a":"a: primer término / tamaño","p.r":"r: razón común","p.p":"p: potencia","p.N":"N: número de términos",
  "ex.bounce":"⚽ Alturas de una pelota que rebota","ex.dose":"💊 Dosis diarias de un medicamento","ex.books":"📚 Libros apilados al borde de la mesa","ex.tiles":"🟩 Baldosas de lado 1/n","ex.walk":"🚶 Paseo adelante y atrás",
  "v.an":"último término","v.SN":"suma parcial","v.res":"resultado",
  "w.conv":"converge","w.div":"diverge","w.cond":"converge condicionalmente",
  "t1c":"Tras {N} términos la suma parcial es {S}. La serie converge a {L}, así que solo faltan {g}.",
  "t1d":"Tras {N} términos la suma parcial es {S} y sigue creciendo (u oscilando) sin estabilizarse: la serie diverge.",
  "t2.0c":"Geométrica con |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}. Criterio de la razón: |aₙ₊₁ ÷ aₙ| = |r| < 1, converge absolutamente.",
  "t2.0d":"Geométrica con |r| = |{r}| ≥ 1: los términos no → 0, así que por el criterio del término n-ésimo diverge.",
  "t2.1":"La serie armónica: los términos → 0 y aun así diverge. Agrupa: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + …: cada grupo supera ½. Que los términos tiendan a 0 es necesario, no suficiente.",
  "t2.2c":"Serie p con p = {p} > 1 converge (criterio de la integral: ∫ 1/xᵖ dx de 1 a ∞ es finita). El resto tras {N} términos está entre {t0} y {t1}.",
  "t2.2d":"Serie p con p = {p} ≤ 1 diverge: compárala con la serie armónica, o nota que ∫ 1/xᵖ dx de 1 a ∞ es infinita.",
  "t2.3a":"Alternada con p = {p} > 1: incluso Σ |aₙ| converge, así que converge absolutamente. Error tras {N} términos ≤ siguiente término = {e}.",
  "t2.3c":"Alternada con términos que decrecen a 0: converge, pero Σ |aₙ| (p = {p} ≤ 1) diverge, así que la convergencia es condicional. Error ≤ siguiente término = {e}.",
  "t3.0":"Pregunta: ¿qué pasa con la suma si r está muy cerca de 1, por ejemplo 0.99? (Converge, pero a un número enorme: a ÷ 0.01.)",
  "t3.1":"Pregunta: ¿cuántos libros harían falta para sobresalir 3 largos de libro? (Muchísimos: la serie armónica crece como ln n.)",
  "t3.2":"Pregunta: ¿Σ 1/n² converge más rápido o más lento que Σ 1/n³? Compara los restos. (1/n³ es más rápida.)",
  "t3.3":"Pregunta: ¿por qué la suma alternada converge si Σ 1/n no? (Los pasos hacia atrás cancelan casi todos los de adelante.)",
  "t4.bounce":"Una pelota que se deja caer sube una fracción fija de su altura en cada rebote; la suma de todas las alturas es una serie geométrica finita.",
  "t4.dose":"Los médicos usan series geométricas: si cada día queda la mitad del fármaco, una dosis diaria se acumula hasta un nivel estable a ÷ (1 − r).",
  "t4.books":"Con suficientes libros puedes apilarlos para que el de arriba sobresalga más de un largo de libro: porque la serie armónica diverge.",
  "t4.tiles":"Baldosas de lado 1, ½, ⅓, … suman un área de π²/6 ≈ 1.645 (problema de Basilea de Euler): infinitas baldosas, suelo finito.",
  "t4.walk":"Camina 1 m adelante, ½ m atrás, ⅓ m adelante, …: terminas a ln 2 ≈ 0.693 m del inicio.",
  "t5":"Otros criterios: comparación (menor que una serie convergente ⇒ converge), comparación en el límite, razón (L < 1 converge, L > 1 diverge, L = 1 no decide), integral para términos positivos decrecientes.",
  "q1":"En la pizarra: {f} con a = {a}, r = {r}, p = {p}. Halla S{N} y decide si la serie converge.",
  "s1.0c":"|r| = |{r}| < 1 ⇒ converge a a ÷ (1 − r).","s1.0d":"|r| = |{r}| ≥ 1 ⇒ los términos no → 0 ⇒ diverge.","s1.1d":"Serie armónica ⇒ diverge (p = 1).",
  "s1.2c":"p = {p} > 1 ⇒ converge (criterio de la serie p).","s1.2d":"p = {p} ≤ 1 ⇒ diverge (criterio de la serie p).","s1.3c":"Términos que decrecen a 0 con signos alternados ⇒ converge (criterio de series alternadas).",
  "q2":"Halla la suma de la serie geométrica {a} + {a}·({r}) + {a}·({r})² + …",
  "q3":"¿Converge Σ 1/nᵖ para p = {p}?","s3a":"Criterio de la serie p: converge solo si p > 1.",
  "q4":"Aplica el criterio de la razón a Σ n ÷ {k}ⁿ.",
  "q5":"Se aproxima Σ (−1)ⁿ⁺¹ ÷ n² con sus primeros {N} términos. Acota el error.","s5a":"Serie alternada: error ≤ primer término omitido.",
  "q6":"¿Converge Σ n ÷ (n + {k})?","s6b":"Criterio del término n-ésimo: los términos no → 0.",
  "c.terms":"términos aₙ","c.sums":"sumas parciales Sₙ",
  "und.0":"serie geométrica","und.1":"serie armónica","und.2":"serie p","und.3":"serie alternada"
 },
 hi:{
   "sw.ex.bounce":"एक गेंद उछलती है; हर उछाल पिछली उछाल के एक तय हिस्से तक पहुँचती है।","sw.ex.dose":"दवा की एक खुराक रोज़ ली जाती है और उसका कुछ भाग अगले दिन भी शरीर में रहता है। (केवल सामान्य विज्ञान: हमेशा डॉक्टर की सलाह मानें।)","sw.ex.books":"किताबें ऐसे रखी जाती हैं कि हर किताब नीचे वाली से थोड़ी बाहर निकली रहे।","sw.ex.tiles":"वर्गाकार टाइलें छोटी और छोटी होती जाती हैं।","sw.ex.walk":"तुम आगे चलते हो, फिर छोटा कदम पीछे, फिर फिर से आगे…","sw.rule0":"बोर्ड पर नियम {rule} है, पहला पद {a} और अनुपात r = {r}।","sw.rule":"बोर्ड पर नियम {rule} है।","sw.idea":"<b>अनंत श्रेणी</b> अनगिनत पदों को जोड़ती है। उन्हें एक-एक करके जोड़ो: अगर चलता योग किसी संख्या पर टिक जाए, तो श्रेणी <b>अभिसारी</b> है; अगर बढ़ता या झूलता रहे, तो <b>अपसारी</b> है।","sw.first1":"पहला {N} पद: {first} = <b>{SN}</b>।","sw.firstN":"पहले {N} पद: {first} = <b>{SN}</b>।","sw.geoC":"r, −1 और 1 के बीच है, इसलिए हर पद तेज़ी से छोटा होता है: योग {a} ÷ (1 − {r}) = <b>{L}</b> की ओर जाता है।","sw.geoD":"r, −1 और 1 के बीच नहीं है, इसलिए पद 0 तक छोटे नहीं होते: योग कभी नहीं टिकता। श्रेणी अपसारी है।","sw.harm":"पद 0 की ओर छोटे होते हैं, फिर भी योग हमेशा (धीरे-धीरे) बढ़ता रहता है। श्रेणी अपसारी है: पदों का छोटा होना काफ़ी नहीं।","sw.pC":"घात {p}, 1 से अधिक है, इसलिए पद काफ़ी तेज़ी से छोटे होते हैं: योग <b>{L}</b> की ओर जाता है।","sw.pD":"घात {p}, 1 या उससे कम है, इसलिए पद बहुत धीरे छोटे होते हैं: श्रेणी अपसारी है।","sw.alt":"+ और − कदम एक-दूसरे को ज़्यादा-ज़्यादा काटते हैं, इसलिए योग <b>{L}</b> के पास टिक जाता है।","sw.altCond":"+ और − कदम एक-दूसरे को ज़्यादा-ज़्यादा काटते हैं, इसलिए योग <b>{L}</b> के पास टिक जाता है (सिर्फ़ चिह्नों के कारण: उनके बिना श्रेणी अपसारी होती)।","sw.tryC":"करके देखो: N से और पद जोड़ो और देखो लाल चलता योग धीरे-धीरे हरी रेखा की ओर बढ़ता है।","sw.tryD":"करके देखो: N से और पद जोड़ो और देखो लाल चलता योग चलता ही रहता है।",
  "name":"अनंत श्रेणी: अभिसरण परीक्षण",
  "fsub":"पदों को एक-एक करके जोड़ें (आंशिक योग); आंशिक योग किसी संख्या पर टिकें तो श्रेणी अभिसारी है, वरना अपसारी",
  "idea":"अनंत श्रेणी अनगिनत पदों को जोड़ती है। आंशिक योग Sₙ देखें: वे किसी संख्या S के पास पहुँचें तो श्रेणी S पर अभिसरित होती है। परीक्षण बिना अंतहीन जोड़े यह तय करते हैं: पद → 0 होने चाहिए (n-वाँ पद परीक्षण), गुणोत्तर में |r| < 1, p-श्रेणी में p > 1, अनुपात, समाकल, तुलना और एकांतर श्रेणी परीक्षण।",
  "p.ty":"श्रेणी","p.a":"a: पहला पद / माप","p.r":"r: सार्व अनुपात","p.p":"p: घात","p.N":"N: पदों की संख्या",
  "ex.bounce":"⚽ उछलती गेंद की ऊँचाइयाँ","ex.dose":"💊 दवा की रोज़ की खुराक","ex.books":"📚 मेज़ के किनारे किताबें","ex.tiles":"🟩 1/n भुजा की टाइलें","ex.walk":"🚶 आगे-पीछे की सैर",
  "v.an":"अंतिम पद","v.SN":"आंशिक योग","v.res":"परिणाम",
  "w.conv":"अभिसारी","w.div":"अपसारी","w.cond":"सप्रतिबंध अभिसारी",
  "t1c":"{N} पदों के बाद आंशिक योग {S} है। श्रेणी {L} पर अभिसरित होती है, इसलिए केवल {g} बाकी है।",
  "t1d":"{N} पदों के बाद आंशिक योग {S} है और बिना टिके बढ़ता (या झूलता) रहता है: श्रेणी अपसारी है।",
  "t2.0c":"गुणोत्तर, |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}। अनुपात परीक्षण: |aₙ₊₁ ÷ aₙ| = |r| < 1, इसलिए निरपेक्ष अभिसारी।",
  "t2.0d":"गुणोत्तर, |r| = |{r}| ≥ 1: पद → 0 नहीं होते, इसलिए n-वाँ पद परीक्षण से श्रेणी अपसारी है।",
  "t2.1":"हरात्मक श्रेणी: पद → 0 होते हैं, फिर भी यह अपसारी है। समूह बनाएँ: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + …: हर समूह ½ से अधिक है। पद का 0 की ओर जाना आवश्यक है, पर्याप्त नहीं।",
  "t2.2c":"p = {p} > 1 वाली p-श्रेणी अभिसारी है (समाकल परीक्षण: 1 से ∞ तक ∫ 1/xᵖ dx परिमित है)। {N} पदों के बाद शेष {t0} और {t1} के बीच है।",
  "t2.2d":"p = {p} ≤ 1 वाली p-श्रेणी अपसारी है: हरात्मक श्रेणी से तुलना करें, या देखें कि 1 से ∞ तक ∫ 1/xᵖ dx अनंत है।",
  "t2.3a":"एकांतर, p = {p} > 1: Σ |aₙ| भी अभिसारी है, इसलिए निरपेक्ष अभिसारी। {N} पदों के बाद त्रुटि ≤ अगला पद = {e}।",
  "t2.3c":"एकांतर, पद घटते हुए 0 की ओर: अभिसारी, पर Σ |aₙ| (p = {p} ≤ 1) अपसारी है, इसलिए अभिसरण सप्रतिबंध है। त्रुटि ≤ अगला पद = {e}।",
  "t3.0":"पूछें: r बहुत 1 के पास हो, जैसे 0.99, तो योग का क्या होगा? (अभिसारी, पर बहुत बड़े a ÷ 0.01 पर।)",
  "t3.1":"पूछें: 3 किताब-लंबाई बाहर निकलने के लिए कितनी किताबें चाहिए? (बहुत अधिक — हरात्मक श्रेणी ln n की तरह बढ़ती है।)",
  "t3.2":"पूछें: Σ 1/n², Σ 1/n³ से तेज़ अभिसरित होती है या धीमी? शेष की तुलना करें। (1/n³ तेज़ है।)",
  "t3.3":"पूछें: Σ 1/n अपसारी है, फिर एकांतर योग अभिसारी क्यों? (पीछे के कदम आगे के अधिकांश कदम काट देते हैं।)",
  "t4.bounce":"गिराई गई गेंद हर उछाल में अपनी ऊँचाई का एक निश्चित भाग ऊपर जाती है; सब ऊँचाइयों का योग परिमित गुणोत्तर श्रेणी है।",
  "t4.dose":"डॉक्टर गुणोत्तर श्रेणी का उपयोग करते हैं: हर दिन आधी दवा बचे तो रोज़ की खुराक a ÷ (1 − r) के स्थिर स्तर तक जमा होती है।",
  "t4.books":"पर्याप्त किताबों से ऐसा ढेर बन सकता है कि सबसे ऊपर वाली मेज़ से एक किताब-लंबाई से अधिक बाहर लटके — क्योंकि हरात्मक श्रेणी अपसारी है।",
  "t4.tiles":"1, ½, ⅓, … भुजा वाली टाइलों का कुल क्षेत्रफल π²/6 ≈ 1.645 है (ऑयलर की बेसल समस्या): अनगिनत टाइलें, सीमित फ़र्श।",
  "t4.walk":"1 m आगे, ½ m पीछे, ⅓ m आगे, …: आप शुरुआत से ln 2 ≈ 0.693 m पर पहुँचते हैं।",
  "t5":"अन्य परीक्षण: तुलना (अभिसारी श्रेणी से छोटी ⇒ अभिसारी), सीमा तुलना, अनुपात परीक्षण (L < 1 अभिसारी, L > 1 अपसारी, L = 1 निर्णय नहीं), धनात्मक घटते पदों के लिए समाकल परीक्षण।",
  "q1":"बोर्ड पर: {f}, a = {a}, r = {r}, p = {p}। S{N} ज्ञात करें और बताएँ कि श्रेणी अभिसारी है या नहीं।",
  "s1.0c":"|r| = |{r}| < 1 ⇒ a ÷ (1 − r) पर अभिसारी।","s1.0d":"|r| = |{r}| ≥ 1 ⇒ पद → 0 नहीं ⇒ अपसारी।","s1.1d":"हरात्मक श्रेणी ⇒ अपसारी (p = 1)।",
  "s1.2c":"p = {p} > 1 ⇒ अभिसारी (p-श्रेणी परीक्षण)।","s1.2d":"p = {p} ≤ 1 ⇒ अपसारी (p-श्रेणी परीक्षण)।","s1.3c":"एकांतर चिह्नों के साथ पद घटते हुए 0 ⇒ अभिसारी (एकांतर श्रेणी परीक्षण)।",
  "q2":"गुणोत्तर श्रेणी {a} + {a}·({r}) + {a}·({r})² + … का योग ज्ञात करें।",
  "q3":"क्या p = {p} के लिए Σ 1/nᵖ अभिसारी है?","s3a":"p-श्रेणी परीक्षण: केवल p > 1 पर अभिसारी।",
  "q4":"Σ n ÷ {k}ⁿ पर अनुपात परीक्षण लगाएँ।",
  "q5":"Σ (−1)ⁿ⁺¹ ÷ n² को पहले {N} पदों से अनुमानित किया। त्रुटि की सीमा बताएँ।","s5a":"एकांतर श्रेणी: त्रुटि ≤ छोड़ा गया पहला पद।",
  "q6":"क्या Σ n ÷ (n + {k}) अभिसारी है?","s6b":"n-वाँ पद परीक्षण: पद → 0 नहीं होते।",
  "c.terms":"पद aₙ","c.sums":"आंशिक योग Sₙ",
  "und.0":"गुणोत्तर श्रेणी","und.1":"हरात्मक श्रेणी","und.2":"p-श्रेणी","und.3":"एकांतर श्रेणी"
 },
 te:{
   "sw.ex.bounce":"ఒక బంతి ఎగురుతుంది; ప్రతి ఎగురు ముందుదానిలో ఒక స్థిర భాగం ఎత్తుకు చేరుతుంది.","sw.ex.dose":"రోజూ ఒక మందు మోతాదు తీసుకుంటారు, దానిలో కొంత మరుసటి రోజు కూడా శరీరంలో ఉంటుంది. (సాధారణ విజ్ఞానం మాత్రమే: ఎప్పుడూ డాక్టర్ సలహా పాటించండి.)","sw.ex.books":"ప్రతి పుస్తకం కింది దానికంటే కొంచెం బయటకు ఉండేలా పుస్తకాలు పేర్చారు.","sw.ex.tiles":"చతురస్ర టైల్స్ చిన్నవి, ఇంకా చిన్నవి అవుతాయి.","sw.ex.walk":"నువ్వు ముందుకు నడుస్తావు, తర్వాత చిన్న అడుగు వెనక్కి, మళ్లీ ముందుకు…","sw.rule0":"బోర్డుపై నియమం {rule}, మొదటి పదం {a}, నిష్పత్తి r = {r}.","sw.rule":"బోర్డుపై నియమం {rule}.","sw.idea":"<b>అనంత శ్రేణి</b> అంతులేని పదాలను కలుపుతుంది. వాటిని ఒక్కొక్కటిగా కలుపు: నడుస్తున్న మొత్తం ఒక సంఖ్య వద్ద స్థిరపడితే, అది <b>అభిసరిస్తుంది</b>; పెరుగుతూ లేదా ఊగుతూ ఉంటే, అది <b>అపసరిస్తుంది</b>.","sw.first1":"మొదటి {N} పదం: {first} = <b>{SN}</b>.","sw.firstN":"మొదటి {N} పదాలు: {first} = <b>{SN}</b>.","sw.geoC":"r విలువ −1, 1 మధ్య ఉంది, కాబట్టి ప్రతి పదం వేగంగా తగ్గుతుంది: మొత్తం {a} ÷ (1 − {r}) = <b>{L}</b> వైపు వెళ్తుంది.","sw.geoD":"r విలువ −1, 1 మధ్య లేదు, కాబట్టి పదాలు 0 కి తగ్గవు: మొత్తం ఎప్పటికీ స్థిరపడదు. అది అపసరిస్తుంది.","sw.harm":"పదాలు 0 వైపు తగ్గుతాయి, అయినా మొత్తం ఎప్పటికీ (నెమ్మదిగా) పెరుగుతూనే ఉంటుంది. అది అపసరిస్తుంది: పదాలు తగ్గడం ఒక్కటే చాలదు.","sw.pC":"ఘాతం {p}, 1 కంటే ఎక్కువ, కాబట్టి పదాలు తగినంత వేగంగా తగ్గుతాయి: మొత్తం <b>{L}</b> వైపు వెళ్తుంది.","sw.pD":"ఘాతం {p}, 1 లేదా అంతకంటే తక్కువ, కాబట్టి పదాలు చాలా నెమ్మదిగా తగ్గుతాయి: అది అపసరిస్తుంది.","sw.alt":"+, − అడుగులు ఒకదాన్నొకటి మరింతగా రద్దు చేస్తాయి, కాబట్టి మొత్తం <b>{L}</b> దగ్గర స్థిరపడుతుంది.","sw.altCond":"+, − అడుగులు ఒకదాన్నొకటి మరింతగా రద్దు చేస్తాయి, కాబట్టి మొత్తం <b>{L}</b> దగ్గర స్థిరపడుతుంది (గుర్తుల వల్ల మాత్రమే: అవి లేకపోతే అది అపసరిస్తుంది).","sw.tryC":"ప్రయత్నించు: N తో మరిన్ని పదాలు కలిపి, ఎరుపు నడుస్తున్న మొత్తం ఆకుపచ్చ గీత వైపు జరగడం చూడు.","sw.tryD":"ప్రయత్నించు: N తో మరిన్ని పదాలు కలిపి, ఎరుపు నడుస్తున్న మొత్తం కదులుతూనే ఉండటం చూడు.",
  "name":"అనంత శ్రేణులు: అభిసరణ పరీక్షలు",
  "fsub":"పదాలను ఒక్కొక్కటిగా కలపండి (పాక్షిక మొత్తాలు); పాక్షిక మొత్తాలు ఒక సంఖ్య వద్ద స్థిరపడితే శ్రేణి అభిసరిస్తుంది, లేకపోతే అపసరిస్తుంది",
  "idea":"అనంత శ్రేణి అనంతమైన పదాలను కలుపుతుంది. పాక్షిక మొత్తాలు Sₙ చూడండి: అవి సంఖ్య S ని చేరితే శ్రేణి S కి అభిసరిస్తుంది. అంతులేకుండా కలపకుండానే పరీక్షలు నిర్ణయిస్తాయి: పదాలు → 0 కావాలి (n-వ పద పరీక్ష), గుణ శ్రేఢిలో |r| < 1, p-శ్రేణిలో p > 1, నిష్పత్తి, సమాకలన, పోలిక, ఏకాంతర శ్రేణి పరీక్షలు.",
  "p.ty":"శ్రేణి","p.a":"a: మొదటి పదం / పరిమాణం","p.r":"r: సామాన్య నిష్పత్తి","p.p":"p: ఘాతం","p.N":"N: పదాల సంఖ్య",
  "ex.bounce":"⚽ ఎగిరే బంతి ఎత్తులు","ex.dose":"💊 రోజువారీ మందు మోతాదులు","ex.books":"📚 బల్ల అంచు మీద పుస్తకాలు","ex.tiles":"🟩 1/n భుజం టైల్స్","ex.walk":"🚶 ముందుకు వెనక్కు నడక",
  "v.an":"చివరి పదం","v.SN":"పాక్షిక మొత్తం","v.res":"ఫలితం",
  "w.conv":"అభిసరిస్తుంది","w.div":"అపసరిస్తుంది","w.cond":"షరతుతో అభిసరిస్తుంది",
  "t1c":"{N} పదాల తర్వాత పాక్షిక మొత్తం {S}. శ్రేణి {L} కి అభిసరిస్తుంది, కాబట్టి ఇంకా {g} మాత్రమే తక్కువ.",
  "t1d":"{N} పదాల తర్వాత పాక్షిక మొత్తం {S}, అది స్థిరపడకుండా పెరుగుతూ (లేదా ఊగుతూ) ఉంటుంది: శ్రేణి అపసరిస్తుంది.",
  "t2.0c":"గుణ శ్రేఢి, |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}. నిష్పత్తి పరీక్ష: |aₙ₊₁ ÷ aₙ| = |r| < 1, కాబట్టి పరమ అభిసరణ.",
  "t2.0d":"గుణ శ్రేఢి, |r| = |{r}| ≥ 1: పదాలు → 0 కావు, కాబట్టి n-వ పద పరీక్షతో శ్రేణి అపసరిస్తుంది.",
  "t2.1":"హరాత్మక శ్రేణి: పదాలు → 0, అయినా అపసరిస్తుంది. గుంపులు చేయండి: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + …: ప్రతి గుంపు ½ కంటే ఎక్కువ. పదాలు 0 కి చేరడం అవసరం, సరిపోదు.",
  "t2.2c":"p = {p} > 1 ఉన్న p-శ్రేణి అభిసరిస్తుంది (సమాకలన పరీక్ష: 1 నుంచి ∞ వరకు ∫ 1/xᵖ dx పరిమితం). {N} పదాల తర్వాత శేషం {t0}, {t1} మధ్య ఉంటుంది.",
  "t2.2d":"p = {p} ≤ 1 ఉన్న p-శ్రేణి అపసరిస్తుంది: హరాత్మక శ్రేణితో పోల్చండి, లేదా 1 నుంచి ∞ వరకు ∫ 1/xᵖ dx అనంతం అని గమనించండి.",
  "t2.3a":"ఏకాంతర, p = {p} > 1: Σ |aₙ| కూడా అభిసరిస్తుంది, కాబట్టి పరమ అభిసరణ. {N} పదాల తర్వాత దోషం ≤ తర్వాతి పదం = {e}.",
  "t2.3c":"ఏకాంతర, పదాలు తగ్గుతూ 0 కి: అభిసరిస్తుంది, కానీ Σ |aₙ| (p = {p} ≤ 1) అపసరిస్తుంది, కాబట్టి అభిసరణ షరతుతో. దోషం ≤ తర్వాతి పదం = {e}.",
  "t3.0":"అడగండి: r 1 కి చాలా దగ్గర, ఉదా. 0.99 అయితే మొత్తం ఏమవుతుంది? (అభిసరిస్తుంది, కానీ చాలా పెద్ద a ÷ 0.01 కి.)",
  "t3.1":"అడగండి: 3 పుస్తకాల పొడవు బయటికి రావాలంటే ఎన్ని పుస్తకాలు కావాలి? (చాలా ఎక్కువ — హరాత్మక శ్రేణి ln n లా పెరుగుతుంది.)",
  "t3.2":"అడగండి: Σ 1/n², Σ 1/n³ కంటే వేగంగానా నెమ్మదిగానా అభిసరిస్తుంది? శేషాలను పోల్చండి. (1/n³ వేగం.)",
  "t3.3":"అడగండి: Σ 1/n అపసరిస్తే ఏకాంతర మొత్తం ఎందుకు అభిసరిస్తుంది? (వెనక్కి వేసే అడుగులు ముందుకు వేసినవాటిలో చాలా భాగాన్ని రద్దు చేస్తాయి.)",
  "t4.bounce":"పడేసిన బంతి ప్రతి ఎగురుడులో తన ఎత్తులో స్థిర భాగం పైకి వెళ్తుంది; అన్ని ఎత్తుల మొత్తం పరిమిత గుణ శ్రేఢి.",
  "t4.dose":"వైద్యులు గుణ శ్రేఢిని వాడతారు: ప్రతి రోజు సగం మందు మిగిలితే రోజువారీ మోతాదు a ÷ (1 − r) స్థిర స్థాయికి చేరుతుంది.",
  "t4.books":"తగినన్ని పుస్తకాలతో పై పుస్తకం బల్ల నుంచి ఒక పుస్తకం పొడవు కంటే ఎక్కువ బయటికి వేలాడేలా పేర్చవచ్చు — హరాత్మక శ్రేణి అపసరించడం వల్ల.",
  "t4.tiles":"1, ½, ⅓, … భుజాల టైల్స్ మొత్తం వైశాల్యం π²/6 ≈ 1.645 (ఆయిలర్ బేసెల్ సమస్య): అనంత టైల్స్, పరిమిత నేల.",
  "t4.walk":"1 m ముందుకు, ½ m వెనక్కు, ⅓ m ముందుకు, …: మీరు ప్రారంభం నుంచి ln 2 ≈ 0.693 m వద్ద ఆగుతారు.",
  "t5":"ఇతర పరీక్షలు: పోలిక (అభిసరించే శ్రేణి కంటే చిన్నది ⇒ అభిసరిస్తుంది), అవధి పోలిక, నిష్పత్తి పరీక్ష (L < 1 అభిసరణ, L > 1 అపసరణ, L = 1 నిర్ణయం లేదు), ధన తగ్గే పదాలకు సమాకలన పరీక్ష.",
  "q1":"బోర్డుపై: {f}, a = {a}, r = {r}, p = {p}. S{N} కనుగొని శ్రేణి అభిసరిస్తుందో లేదో నిర్ణయించండి.",
  "s1.0c":"|r| = |{r}| < 1 ⇒ a ÷ (1 − r) కి అభిసరిస్తుంది.","s1.0d":"|r| = |{r}| ≥ 1 ⇒ పదాలు → 0 కావు ⇒ అపసరిస్తుంది.","s1.1d":"హరాత్మక శ్రేణి ⇒ అపసరిస్తుంది (p = 1).",
  "s1.2c":"p = {p} > 1 ⇒ అభిసరిస్తుంది (p-శ్రేణి పరీక్ష).","s1.2d":"p = {p} ≤ 1 ⇒ అపసరిస్తుంది (p-శ్రేణి పరీక్ష).","s1.3c":"ఏకాంతర గుర్తులతో పదాలు తగ్గుతూ 0 ⇒ అభిసరిస్తుంది (ఏకాంతర శ్రేణి పరీక్ష).",
  "q2":"గుణ శ్రేఢి {a} + {a}·({r}) + {a}·({r})² + … మొత్తం కనుగొనండి.",
  "q3":"p = {p} కి Σ 1/nᵖ అభిసరిస్తుందా?","s3a":"p-శ్రేణి పరీక్ష: p > 1 అయితేనే అభిసరిస్తుంది.",
  "q4":"Σ n ÷ {k}ⁿ కి నిష్పత్తి పరీక్ష వాడండి.",
  "q5":"Σ (−1)ⁿ⁺¹ ÷ n² ని మొదటి {N} పదాలతో అంచనా వేశారు. దోషానికి హద్దు ఇవ్వండి.","s5a":"ఏకాంతర శ్రేణి: దోషం ≤ వదిలిన మొదటి పదం.",
  "q6":"Σ n ÷ (n + {k}) అభిసరిస్తుందా?","s6b":"n-వ పద పరీక్ష: పదాలు → 0 కావు.",
  "c.terms":"పదాలు aₙ","c.sums":"పాక్షిక మొత్తాలు Sₙ",
  "und.0":"గుణ శ్రేఢి","und.1":"హరాత్మక శ్రేణి","und.2":"p-శ్రేణి","und.3":"ఏకాంతర శ్రేణి"
 },
 ta:{
   "sw.ex.bounce":"ஒரு பந்து துள்ளுகிறது; ஒவ்வொரு துள்ளலும் முந்தையதன் ஒரு நிலையான பங்கு உயரத்தை அடைகிறது.","sw.ex.dose":"ஒவ்வொரு நாளும் ஒரு மருந்து அளவு எடுக்கப்படுகிறது, அதில் ஒரு பகுதி மறுநாளும் உடலில் இருக்கிறது. (பொது அறிவியல் மட்டும்: எப்போதும் மருத்துவர் சொல்வதைப் பின்பற்றுங்கள்.)","sw.ex.books":"ஒவ்வொரு புத்தகமும் கீழே உள்ளதைவிடச் சற்று வெளியே நீட்டும்படி புத்தகங்கள் அடுக்கப்பட்டுள்ளன.","sw.ex.tiles":"சதுர ஓடுகள் சிறியதாகி மேலும் சிறியதாகின்றன.","sw.ex.walk":"நீ முன்னே நடக்கிறாய், பிறகு சிறிய அடி பின்னே, மீண்டும் முன்னே…","sw.rule0":"பலகையிலுள்ள விதி {rule}, முதல் உறுப்பு {a}, விகிதம் r = {r}.","sw.rule":"பலகையிலுள்ள விதி {rule}.","sw.idea":"<b>முடிவிலாத் தொடர்</b> முடிவில்லாத உறுப்புகளைக் கூட்டுகிறது. அவற்றை ஒவ்வொன்றாகக் கூட்டு: ஓடும் கூட்டுத்தொகை ஒரு எண்ணில் நிலைத்தால், அது <b>ஒருங்குகிறது</b>; வளர்ந்துகொண்டோ ஊசலாடிக்கொண்டோ இருந்தால், அது <b>விரிகிறது</b>.","sw.first1":"முதல் {N} உறுப்பு: {first} = <b>{SN}</b>.","sw.firstN":"முதல் {N} உறுப்புகள்: {first} = <b>{SN}</b>.","sw.geoC":"r, −1 க்கும் 1 க்கும் இடையே உள்ளது, எனவே ஒவ்வொரு உறுப்பும் வேகமாகச் சுருங்குகிறது: கூட்டுத்தொகை {a} ÷ (1 − {r}) = <b>{L}</b> நோக்கிச் செல்கிறது.","sw.geoD":"r, −1 க்கும் 1 க்கும் இடையே இல்லை, எனவே உறுப்புகள் 0 வரை சுருங்குவதில்லை: கூட்டுத்தொகை ஒருபோதும் நிலைக்காது. அது விரிகிறது.","sw.harm":"உறுப்புகள் 0 நோக்கிச் சுருங்குகின்றன, ஆனாலும் கூட்டுத்தொகை என்றென்றும் (மெதுவாக) வளர்கிறது. அது விரிகிறது: உறுப்புகள் சுருங்குவது மட்டும் போதாது.","sw.pC":"அடுக்கு {p}, 1 ஐ விட அதிகம், எனவே உறுப்புகள் போதுமான வேகத்தில் சுருங்குகின்றன: கூட்டுத்தொகை <b>{L}</b> நோக்கிச் செல்கிறது.","sw.pD":"அடுக்கு {p}, 1 அல்லது அதற்குக் குறைவு, எனவே உறுப்புகள் மிக மெதுவாகச் சுருங்குகின்றன: அது விரிகிறது.","sw.alt":"+, − அடிகள் ஒன்றையொன்று மேலும் மேலும் ஈடுசெய்கின்றன, எனவே கூட்டுத்தொகை <b>{L}</b> அருகே நிலைக்கிறது.","sw.altCond":"+, − அடிகள் ஒன்றையொன்று மேலும் மேலும் ஈடுசெய்கின்றன, எனவே கூட்டுத்தொகை <b>{L}</b> அருகே நிலைக்கிறது (குறிகளால் மட்டுமே: அவை இல்லாவிட்டால் அது விரியும்).","sw.tryC":"முயன்று பார்: N மூலம் மேலும் உறுப்புகளைக் கூட்டி, சிவப்பு ஓடும் கூட்டுத்தொகை பச்சைக் கோட்டை நோக்கி நகர்வதைப் பார்.","sw.tryD":"முயன்று பார்: N மூலம் மேலும் உறுப்புகளைக் கூட்டி, சிவப்பு ஓடும் கூட்டுத்தொகை நகர்ந்துகொண்டே இருப்பதைப் பார்.",
  "name":"முடிவிலாத் தொடர்கள்: ஒருங்கல் சோதனைகள்",
  "fsub":"உறுப்புகளை ஒவ்வொன்றாகக் கூட்டுக (பகுதிக் கூட்டல்கள்); பகுதிக் கூட்டல்கள் ஓர் எண்ணில் நிலைத்தால் தொடர் ஒருங்குகிறது, இல்லையெனில் விரிகிறது",
  "idea":"முடிவிலாத் தொடர் எண்ணற்ற உறுப்புகளைக் கூட்டுகிறது. பகுதிக் கூட்டல்கள் Sₙ ஐப் பாருங்கள்: அவை ஓர் எண் S ஐ நெருங்கினால் தொடர் S க்கு ஒருங்குகிறது. முடிவின்றிக் கூட்டாமலேயே சோதனைகள் தீர்மானிக்கின்றன: உறுப்புகள் → 0 ஆக வேண்டும் (n-ஆம் உறுப்புச் சோதனை), பெருக்குத் தொடரில் |r| < 1, p-தொடரில் p > 1, விகிதம், தொகையீடு, ஒப்பீடு, மாறுகுறித் தொடர் சோதனைகள்.",
  "p.ty":"தொடர்","p.a":"a: முதல் உறுப்பு / அளவு","p.r":"r: பொது விகிதம்","p.p":"p: அடுக்கு","p.N":"N: உறுப்புகளின் எண்ணிக்கை",
  "ex.bounce":"⚽ துள்ளும் பந்தின் உயரங்கள்","ex.dose":"💊 தினசரி மருந்து அளவுகள்","ex.books":"📚 மேசை விளிம்பில் புத்தகங்கள்","ex.tiles":"🟩 1/n பக்க ஓடுகள்","ex.walk":"🚶 முன்னும் பின்னும் நடை",
  "v.an":"கடைசி உறுப்பு","v.SN":"பகுதிக் கூட்டல்","v.res":"முடிவு",
  "w.conv":"ஒருங்குகிறது","w.div":"விரிகிறது","w.cond":"நிபந்தனையுடன் ஒருங்குகிறது",
  "t1c":"{N} உறுப்புகளுக்குப் பிறகு பகுதிக் கூட்டல் {S}. தொடர் {L} க்கு ஒருங்குகிறது, எனவே இன்னும் {g} மட்டுமே குறைவு.",
  "t1d":"{N} உறுப்புகளுக்குப் பிறகு பகுதிக் கூட்டல் {S}, அது நிலைக்காமல் வளர்ந்துகொண்டே (அல்லது ஊசலாடிக்கொண்டே) இருக்கிறது: தொடர் விரிகிறது.",
  "t2.0c":"பெருக்குத் தொடர், |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}. விகிதச் சோதனை: |aₙ₊₁ ÷ aₙ| = |r| < 1, எனவே முழுமையாக ஒருங்குகிறது.",
  "t2.0d":"பெருக்குத் தொடர், |r| = |{r}| ≥ 1: உறுப்புகள் → 0 ஆவதில்லை, எனவே n-ஆம் உறுப்புச் சோதனைப்படி தொடர் விரிகிறது.",
  "t2.1":"இசைத் தொடர்: உறுப்புகள் → 0, இருந்தும் விரிகிறது. குழுக்களாக்குக: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + …: ஒவ்வொரு குழுவும் ½ ஐவிட அதிகம். உறுப்புகள் 0 ஐ நெருங்குவது தேவை, போதுமானதல்ல.",
  "t2.2c":"p = {p} > 1 கொண்ட p-தொடர் ஒருங்குகிறது (தொகையீட்டுச் சோதனை: 1 முதல் ∞ வரை ∫ 1/xᵖ dx முடிவுறு). {N} உறுப்புகளுக்குப் பிறகு மீதி {t0}, {t1} இடையே.",
  "t2.2d":"p = {p} ≤ 1 கொண்ட p-தொடர் விரிகிறது: இசைத் தொடருடன் ஒப்பிடுக, அல்லது 1 முதல் ∞ வரை ∫ 1/xᵖ dx முடிவிலி எனக் கவனிக்கவும்.",
  "t2.3a":"மாறுகுறி, p = {p} > 1: Σ |aₙ| உம் ஒருங்குகிறது, எனவே முழுமையாக ஒருங்குகிறது. {N} உறுப்புகளுக்குப் பிறகு பிழை ≤ அடுத்த உறுப்பு = {e}.",
  "t2.3c":"மாறுகுறி, உறுப்புகள் குறைந்து 0 க்கு: ஒருங்குகிறது, ஆனால் Σ |aₙ| (p = {p} ≤ 1) விரிகிறது, எனவே ஒருங்கல் நிபந்தனையுடன். பிழை ≤ அடுத்த உறுப்பு = {e}.",
  "t3.0":"கேளுங்கள்: r 1 க்கு மிக அருகில், எ.கா. 0.99 எனில் கூட்டல் என்னவாகும்? (ஒருங்கும், ஆனால் மிகப் பெரிய a ÷ 0.01 க்கு.)",
  "t3.1":"கேளுங்கள்: 3 புத்தக நீளம் வெளியே நீட்ட எத்தனை புத்தகங்கள் வேண்டும்? (மிக அதிகம் — இசைத் தொடர் ln n போல வளர்கிறது.)",
  "t3.2":"கேளுங்கள்: Σ 1/n², Σ 1/n³ ஐவிட வேகமாகவா மெதுவாகவா ஒருங்குகிறது? மீதிகளை ஒப்பிடுக. (1/n³ வேகம்.)",
  "t3.3":"கேளுங்கள்: Σ 1/n விரிந்தால் மாறுகுறிக் கூட்டல் ஏன் ஒருங்குகிறது? (பின்னோக்கிய அடிகள் முன்னோக்கியவற்றின் பெரும்பகுதியை நீக்குகின்றன.)",
  "t4.bounce":"விழவிட்ட பந்து ஒவ்வொரு துள்ளலிலும் தன் உயரத்தின் நிலையான பங்கு மேலெழுகிறது; எல்லா உயரங்களின் கூட்டல் முடிவுறு பெருக்குத் தொடர்.",
  "t4.dose":"மருத்துவர்கள் பெருக்குத் தொடரைப் பயன்படுத்துகின்றனர்: ஒவ்வொரு நாளும் பாதி மருந்து மீந்தால் தினசரி அளவு a ÷ (1 − r) என்ற நிலையான அளவை அடைகிறது.",
  "t4.books":"போதுமான புத்தகங்களால் மேல் புத்தகம் மேசையிலிருந்து ஒரு புத்தக நீளத்துக்கு மேல் தொங்குமாறு அடுக்கலாம் — இசைத் தொடர் விரிவதால்.",
  "t4.tiles":"1, ½, ⅓, … பக்க ஓடுகளின் மொத்தப் பரப்பு π²/6 ≈ 1.645 (ஆய்லரின் பேசல் கணக்கு): எண்ணற்ற ஓடுகள், முடிவுறு தரை.",
  "t4.walk":"1 m முன்னே, ½ m பின்னே, ⅓ m முன்னே, …: தொடக்கத்திலிருந்து ln 2 ≈ 0.693 m இல் முடிகிறீர்கள்.",
  "t5":"மற்ற சோதனைகள்: ஒப்பீடு (ஒருங்கும் தொடரைவிடச் சிறியது ⇒ ஒருங்கும்), எல்லை ஒப்பீடு, விகிதச் சோதனை (L < 1 ஒருங்கும், L > 1 விரியும், L = 1 முடிவில்லை), நேர் குறையும் உறுப்புகளுக்குத் தொகையீட்டுச் சோதனை.",
  "q1":"பலகையில்: {f}, a = {a}, r = {r}, p = {p}. S{N} காண்க, தொடர் ஒருங்குமா என்று தீர்மானிக்க.",
  "s1.0c":"|r| = |{r}| < 1 ⇒ a ÷ (1 − r) க்கு ஒருங்குகிறது.","s1.0d":"|r| = |{r}| ≥ 1 ⇒ உறுப்புகள் → 0 இல்லை ⇒ விரிகிறது.","s1.1d":"இசைத் தொடர் ⇒ விரிகிறது (p = 1).",
  "s1.2c":"p = {p} > 1 ⇒ ஒருங்குகிறது (p-தொடர் சோதனை).","s1.2d":"p = {p} ≤ 1 ⇒ விரிகிறது (p-தொடர் சோதனை).","s1.3c":"மாறும் குறிகளுடன் உறுப்புகள் குறைந்து 0 ⇒ ஒருங்குகிறது (மாறுகுறித் தொடர் சோதனை).",
  "q2":"பெருக்குத் தொடர் {a} + {a}·({r}) + {a}·({r})² + … இன் கூட்டல் காண்க.",
  "q3":"p = {p} க்கு Σ 1/nᵖ ஒருங்குமா?","s3a":"p-தொடர் சோதனை: p > 1 எனில் மட்டுமே ஒருங்கும்.",
  "q4":"Σ n ÷ {k}ⁿ இல் விகிதச் சோதனையைப் பயன்படுத்துக.",
  "q5":"Σ (−1)ⁿ⁺¹ ÷ n² ஐ முதல் {N} உறுப்புகளால் தோராயமாக்கினோம். பிழைக்கு வரம்பு தருக.","s5a":"மாறுகுறித் தொடர்: பிழை ≤ விடப்பட்ட முதல் உறுப்பு.",
  "q6":"Σ n ÷ (n + {k}) ஒருங்குமா?","s6b":"n-ஆம் உறுப்புச் சோதனை: உறுப்புகள் → 0 ஆவதில்லை.",
  "c.terms":"உறுப்புகள் aₙ","c.sums":"பகுதிக் கூட்டல்கள் Sₙ",
  "und.0":"பெருக்குத் தொடர்","und.1":"இசைத் தொடர்","und.2":"p-தொடர்","und.3":"மாறுகுறித் தொடர்"
 },
 kn:{
   "sw.ex.bounce":"ಒಂದು ಚೆಂಡು ಪುಟಿಯುತ್ತದೆ; ಪ್ರತಿ ಪುಟಿತ ಹಿಂದಿನದರ ಒಂದು ನಿಗದಿತ ಪಾಲು ಎತ್ತರ ತಲುಪುತ್ತದೆ.","sw.ex.dose":"ಪ್ರತಿದಿನ ಒಂದು ಔಷಧ ಡೋಸ್ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ಅದರ ಸ್ವಲ್ಪ ಭಾಗ ಮರುದಿನವೂ ದೇಹದಲ್ಲಿರುತ್ತದೆ. (ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ: ಯಾವಾಗಲೂ ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಿ.)","sw.ex.books":"ಪ್ರತಿ ಪುಸ್ತಕ ಕೆಳಗಿನದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೊರಗೆ ಚಾಚುವಂತೆ ಪುಸ್ತಕಗಳನ್ನು ಜೋಡಿಸಲಾಗಿದೆ.","sw.ex.tiles":"ಚೌಕ ಟೈಲ್‌ಗಳು ಚಿಕ್ಕದಾಗುತ್ತಾ ಇನ್ನೂ ಚಿಕ್ಕದಾಗುತ್ತವೆ.","sw.ex.walk":"ನೀನು ಮುಂದೆ ನಡೆಯುತ್ತೀಯ, ನಂತರ ಚಿಕ್ಕ ಹೆಜ್ಜೆ ಹಿಂದೆ, ಮತ್ತೆ ಮುಂದೆ…","sw.rule0":"ಫಲಕದ ನಿಯಮ {rule}, ಮೊದಲ ಪದ {a} ಮತ್ತು ಅನುಪಾತ r = {r}.","sw.rule":"ಫಲಕದ ನಿಯಮ {rule}.","sw.idea":"<b>ಅನಂತ ಶ್ರೇಢಿ</b> ಕೊನೆಯಿಲ್ಲದ ಪದಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಅವನ್ನು ಒಂದೊಂದಾಗಿ ಕೂಡಿಸಿ: ಸಾಗುತ್ತಿರುವ ಮೊತ್ತ ಒಂದು ಸಂಖ್ಯೆಯಲ್ಲಿ ನೆಲೆಸಿದರೆ ಅದು <b>ಅಭಿಸರಿಸುತ್ತದೆ</b>; ಬೆಳೆಯುತ್ತಾ ಅಥವಾ ತೂಗಾಡುತ್ತಾ ಇದ್ದರೆ ಅದು <b>ಅಪಸರಿಸುತ್ತದೆ</b>.","sw.first1":"ಮೊದಲ {N} ಪದ: {first} = <b>{SN}</b>.","sw.firstN":"ಮೊದಲ {N} ಪದಗಳು: {first} = <b>{SN}</b>.","sw.geoC":"r, −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪದ ವೇಗವಾಗಿ ಕುಗ್ಗುತ್ತದೆ: ಮೊತ್ತ {a} ÷ (1 − {r}) = <b>{L}</b> ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.geoD":"r, −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಪದಗಳು 0 ವರೆಗೆ ಕುಗ್ಗುವುದಿಲ್ಲ: ಮೊತ್ತ ಎಂದಿಗೂ ನೆಲೆಸುವುದಿಲ್ಲ. ಅದು ಅಪಸರಿಸುತ್ತದೆ.","sw.harm":"ಪದಗಳು 0 ಕಡೆಗೆ ಕುಗ್ಗುತ್ತವೆ, ಆದರೂ ಮೊತ್ತ ಎಂದೆಂದಿಗೂ (ನಿಧಾನವಾಗಿ) ಬೆಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ. ಅದು ಅಪಸರಿಸುತ್ತದೆ: ಪದಗಳು ಕುಗ್ಗುವುದು ಮಾತ್ರ ಸಾಲದು.","sw.pC":"ಘಾತ {p}, 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಪದಗಳು ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಕುಗ್ಗುತ್ತವೆ: ಮೊತ್ತ <b>{L}</b> ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.pD":"ಘಾತ {p}, 1 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಪದಗಳು ತುಂಬಾ ನಿಧಾನವಾಗಿ ಕುಗ್ಗುತ್ತವೆ: ಅದು ಅಪಸರಿಸುತ್ತದೆ.","sw.alt":"+ ಮತ್ತು − ಹೆಜ್ಜೆಗಳು ಒಂದನ್ನೊಂದು ಹೆಚ್ಚು ಹೆಚ್ಚು ರದ್ದುಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಮೊತ್ತ <b>{L}</b> ಹತ್ತಿರ ನೆಲೆಸುತ್ತದೆ.","sw.altCond":"+ ಮತ್ತು − ಹೆಜ್ಜೆಗಳು ಒಂದನ್ನೊಂದು ಹೆಚ್ಚು ಹೆಚ್ಚು ರದ್ದುಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಮೊತ್ತ <b>{L}</b> ಹತ್ತಿರ ನೆಲೆಸುತ್ತದೆ (ಚಿಹ್ನೆಗಳಿಂದ ಮಾತ್ರ: ಅವಿಲ್ಲದಿದ್ದರೆ ಅದು ಅಪಸರಿಸುತ್ತಿತ್ತು).","sw.tryC":"ಪ್ರಯತ್ನಿಸಿ: N ನಿಂದ ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ಕೂಡಿಸಿ, ಕೆಂಪು ಸಾಗುವ ಮೊತ್ತ ಹಸಿರು ಗೆರೆಯ ಕಡೆಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: N ನಿಂದ ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ಕೂಡಿಸಿ, ಕೆಂಪು ಸಾಗುವ ಮೊತ್ತ ಚಲಿಸುತ್ತಲೇ ಇರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅನಂತ ಶ್ರೇಢಿಗಳು: ಅಭಿಸರಣ ಪರೀಕ್ಷೆಗಳು",
  "fsub":"ಪದಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಕೂಡಿಸಿ (ಭಾಗಶಃ ಮೊತ್ತಗಳು); ಭಾಗಶಃ ಮೊತ್ತಗಳು ಒಂದು ಸಂಖ್ಯೆಯಲ್ಲಿ ನೆಲೆಸಿದರೆ ಶ್ರೇಢಿ ಅಭಿಸರಿಸುತ್ತದೆ, ಇಲ್ಲದಿದ್ದರೆ ಅಪಸರಿಸುತ್ತದೆ",
  "idea":"ಅನಂತ ಶ್ರೇಢಿ ಅಸಂಖ್ಯ ಪದಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಭಾಗಶಃ ಮೊತ್ತಗಳು Sₙ ನೋಡಿ: ಅವು ಸಂಖ್ಯೆ S ಅನ್ನು ಸಮೀಪಿಸಿದರೆ ಶ್ರೇಢಿ S ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ. ಅಂತ್ಯವಿಲ್ಲದೆ ಕೂಡಿಸದೆಯೇ ಪರೀಕ್ಷೆಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ: ಪದಗಳು → 0 ಆಗಬೇಕು (n-ನೇ ಪದ ಪರೀಕ್ಷೆ), ಗುಣೋತ್ತರದಲ್ಲಿ |r| < 1, p-ಶ್ರೇಢಿಯಲ್ಲಿ p > 1, ಅನುಪಾತ, ಅನುಕಲನ, ಹೋಲಿಕೆ ಮತ್ತು ಪರ್ಯಾಯ ಶ್ರೇಢಿ ಪರೀಕ್ಷೆಗಳು.",
  "p.ty":"ಶ್ರೇಢಿ","p.a":"a: ಮೊದಲ ಪದ / ಗಾತ್ರ","p.r":"r: ಸಾಮಾನ್ಯ ಅನುಪಾತ","p.p":"p: ಘಾತ","p.N":"N: ಪದಗಳ ಸಂಖ್ಯೆ",
  "ex.bounce":"⚽ ಪುಟಿಯುವ ಚೆಂಡಿನ ಎತ್ತರಗಳು","ex.dose":"💊 ದಿನದ ಔಷಧ ಡೋಸ್‌ಗಳು","ex.books":"📚 ಮೇಜಿನ ಅಂಚಿನ ಮೇಲೆ ಪುಸ್ತಕಗಳು","ex.tiles":"🟩 1/n ಬಾಹುವಿನ ಟೈಲ್‌ಗಳು","ex.walk":"🚶 ಮುಂದೆ ಹಿಂದೆ ನಡಿಗೆ",
  "v.an":"ಕೊನೆಯ ಪದ","v.SN":"ಭಾಗಶಃ ಮೊತ್ತ","v.res":"ಫಲಿತಾಂಶ",
  "w.conv":"ಅಭಿಸರಿಸುತ್ತದೆ","w.div":"ಅಪಸರಿಸುತ್ತದೆ","w.cond":"ಷರತ್ತುಬದ್ಧವಾಗಿ ಅಭಿಸರಿಸುತ್ತದೆ",
  "t1c":"{N} ಪದಗಳ ನಂತರ ಭಾಗಶಃ ಮೊತ್ತ {S}. ಶ್ರೇಢಿ {L} ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಇನ್ನು {g} ಮಾತ್ರ ಕಡಿಮೆ.",
  "t1d":"{N} ಪದಗಳ ನಂತರ ಭಾಗಶಃ ಮೊತ್ತ {S}, ಅದು ನೆಲೆಸದೆ ಬೆಳೆಯುತ್ತಲೇ (ಅಥವಾ ತೂಗುತ್ತಲೇ) ಇರುತ್ತದೆ: ಶ್ರೇಢಿ ಅಪಸರಿಸುತ್ತದೆ.",
  "t2.0c":"ಗುಣೋತ್ತರ, |r| = |{r}| < 1: S = a ÷ (1 − r) = {L}. ಅನುಪಾತ ಪರೀಕ್ಷೆ: |aₙ₊₁ ÷ aₙ| = |r| < 1, ಆದ್ದರಿಂದ ನಿರಪೇಕ್ಷವಾಗಿ ಅಭಿಸರಿಸುತ್ತದೆ.",
  "t2.0d":"ಗುಣೋತ್ತರ, |r| = |{r}| ≥ 1: ಪದಗಳು → 0 ಆಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ n-ನೇ ಪದ ಪರೀಕ್ಷೆಯಿಂದ ಶ್ರೇಢಿ ಅಪಸರಿಸುತ್ತದೆ.",
  "t2.1":"ಹರಾತ್ಮಕ ಶ್ರೇಢಿ: ಪದಗಳು → 0, ಆದರೂ ಅಪಸರಿಸುತ್ತದೆ. ಗುಂಪು ಮಾಡಿ: ½ + (⅓ + ¼) + (⅕ + … + ⅛) + …: ಪ್ರತಿ ಗುಂಪು ½ ಕ್ಕಿಂತ ಹೆಚ್ಚು. ಪದಗಳು 0 ಸಮೀಪಿಸುವುದು ಅಗತ್ಯ, ಸಾಕಾಗದು.",
  "t2.2c":"p = {p} > 1 ಇರುವ p-ಶ್ರೇಢಿ ಅಭಿಸರಿಸುತ್ತದೆ (ಅನುಕಲನ ಪರೀಕ್ಷೆ: 1 ರಿಂದ ∞ ವರೆಗೆ ∫ 1/xᵖ dx ಪರಿಮಿತ). {N} ಪದಗಳ ನಂತರ ಶೇಷ {t0} ಮತ್ತು {t1} ನಡುವೆ.",
  "t2.2d":"p = {p} ≤ 1 ಇರುವ p-ಶ್ರೇಢಿ ಅಪಸರಿಸುತ್ತದೆ: ಹರಾತ್ಮಕ ಶ್ರೇಢಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ, ಅಥವಾ 1 ರಿಂದ ∞ ವರೆಗೆ ∫ 1/xᵖ dx ಅನಂತ ಎಂದು ಗಮನಿಸಿ.",
  "t2.3a":"ಪರ್ಯಾಯ, p = {p} > 1: Σ |aₙ| ಕೂಡ ಅಭಿಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿರಪೇಕ್ಷ ಅಭಿಸರಣ. {N} ಪದಗಳ ನಂತರ ದೋಷ ≤ ಮುಂದಿನ ಪದ = {e}.",
  "t2.3c":"ಪರ್ಯಾಯ, ಪದಗಳು ಇಳಿಯುತ್ತ 0 ಗೆ: ಅಭಿಸರಿಸುತ್ತದೆ, ಆದರೆ Σ |aₙ| (p = {p} ≤ 1) ಅಪಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಭಿಸರಣ ಷರತ್ತುಬದ್ಧ. ದೋಷ ≤ ಮುಂದಿನ ಪದ = {e}.",
  "t3.0":"ಕೇಳಿ: r 1 ಕ್ಕೆ ತುಂಬಾ ಹತ್ತಿರ, ಉದಾ. 0.99 ಆದರೆ ಮೊತ್ತ ಏನಾಗುತ್ತದೆ? (ಅಭಿಸರಿಸುತ್ತದೆ, ಆದರೆ ತುಂಬಾ ದೊಡ್ಡ a ÷ 0.01 ಗೆ.)",
  "t3.1":"ಕೇಳಿ: 3 ಪುಸ್ತಕದ ಉದ್ದ ಹೊರಗೆ ಚಾಚಲು ಎಷ್ಟು ಪುಸ್ತಕ ಬೇಕು? (ಬಹಳ — ಹರಾತ್ಮಕ ಶ್ರೇಢಿ ln n ನಂತೆ ಬೆಳೆಯುತ್ತದೆ.)",
  "t3.2":"ಕೇಳಿ: Σ 1/n², Σ 1/n³ ಗಿಂತ ವೇಗವಾಗಿಯೇ ನಿಧಾನವಾಗಿಯೇ ಅಭಿಸರಿಸುತ್ತದೆ? ಶೇಷಗಳನ್ನು ಹೋಲಿಸಿ. (1/n³ ವೇಗ.)",
  "t3.3":"ಕೇಳಿ: Σ 1/n ಅಪಸರಿಸಿದರೆ ಪರ್ಯಾಯ ಮೊತ್ತ ಏಕೆ ಅಭಿಸರಿಸುತ್ತದೆ? (ಹಿಂದಿನ ಹೆಜ್ಜೆಗಳು ಮುಂದಿನವುಗಳ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ರದ್ದುಮಾಡುತ್ತವೆ.)",
  "t4.bounce":"ಬೀಳಿಸಿದ ಚೆಂಡು ಪ್ರತಿ ಪುಟಿತದಲ್ಲಿ ತನ್ನ ಎತ್ತರದ ಸ್ಥಿರ ಭಾಗ ಏರುತ್ತದೆ; ಎಲ್ಲಾ ಎತ್ತರಗಳ ಮೊತ್ತ ಪರಿಮಿತ ಗುಣೋತ್ತರ ಶ್ರೇಢಿ.",
  "t4.dose":"ವೈದ್ಯರು ಗುಣೋತ್ತರ ಶ್ರೇಢಿ ಬಳಸುತ್ತಾರೆ: ಪ್ರತಿ ದಿನ ಅರ್ಧ ಔಷಧ ಉಳಿದರೆ ದಿನದ ಡೋಸ್ a ÷ (1 − r) ಸ್ಥಿರ ಮಟ್ಟಕ್ಕೆ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.",
  "t4.books":"ಸಾಕಷ್ಟು ಪುಸ್ತಕಗಳಿಂದ ಮೇಲಿನ ಪುಸ್ತಕ ಮೇಜಿನಿಂದ ಒಂದು ಪುಸ್ತಕದ ಉದ್ದಕ್ಕಿಂತ ಹೆಚ್ಚು ಹೊರಗೆ ತೂಗುವಂತೆ ಜೋಡಿಸಬಹುದು — ಹರಾತ್ಮಕ ಶ್ರೇಢಿ ಅಪಸರಿಸುವುದರಿಂದ.",
  "t4.tiles":"1, ½, ⅓, … ಬಾಹುಗಳ ಟೈಲ್‌ಗಳ ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ π²/6 ≈ 1.645 (ಆಯ್ಲರ್‌ನ ಬಾಸೆಲ್ ಸಮಸ್ಯೆ): ಅಸಂಖ್ಯ ಟೈಲ್‌ಗಳು, ಪರಿಮಿತ ನೆಲ.",
  "t4.walk":"1 m ಮುಂದೆ, ½ m ಹಿಂದೆ, ⅓ m ಮುಂದೆ, …: ನೀವು ಆರಂಭದಿಂದ ln 2 ≈ 0.693 m ನಲ್ಲಿ ನಿಲ್ಲುತ್ತೀರಿ.",
  "t5":"ಇತರ ಪರೀಕ್ಷೆಗಳು: ಹೋಲಿಕೆ (ಅಭಿಸರಿಸುವ ಶ್ರೇಢಿಗಿಂತ ಚಿಕ್ಕದು ⇒ ಅಭಿಸರಿಸುತ್ತದೆ), ಮಿತಿ ಹೋಲಿಕೆ, ಅನುಪಾತ ಪರೀಕ್ಷೆ (L < 1 ಅಭಿಸರಣ, L > 1 ಅಪಸರಣ, L = 1 ನಿರ್ಧಾರವಿಲ್ಲ), ಧನ ಇಳಿಯುವ ಪದಗಳಿಗೆ ಅನುಕಲನ ಪರೀಕ್ಷೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {f}, a = {a}, r = {r}, p = {p}. S{N} ಕಂಡುಹಿಡಿದು ಶ್ರೇಢಿ ಅಭಿಸರಿಸುತ್ತದೆಯೇ ಎಂದು ನಿರ್ಧರಿಸಿ.",
  "s1.0c":"|r| = |{r}| < 1 ⇒ a ÷ (1 − r) ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ.","s1.0d":"|r| = |{r}| ≥ 1 ⇒ ಪದಗಳು → 0 ಆಗವು ⇒ ಅಪಸರಿಸುತ್ತದೆ.","s1.1d":"ಹರಾತ್ಮಕ ಶ್ರೇಢಿ ⇒ ಅಪಸರಿಸುತ್ತದೆ (p = 1).",
  "s1.2c":"p = {p} > 1 ⇒ ಅಭಿಸರಿಸುತ್ತದೆ (p-ಶ್ರೇಢಿ ಪರೀಕ್ಷೆ).","s1.2d":"p = {p} ≤ 1 ⇒ ಅಪಸರಿಸುತ್ತದೆ (p-ಶ್ರೇಢಿ ಪರೀಕ್ಷೆ).","s1.3c":"ಪರ್ಯಾಯ ಚಿಹ್ನೆಗಳೊಂದಿಗೆ ಪದಗಳು ಇಳಿಯುತ್ತ 0 ⇒ ಅಭಿಸರಿಸುತ್ತದೆ (ಪರ್ಯಾಯ ಶ್ರೇಢಿ ಪರೀಕ್ಷೆ).",
  "q2":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿ {a} + {a}·({r}) + {a}·({r})² + … ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"p = {p} ಗೆ Σ 1/nᵖ ಅಭಿಸರಿಸುತ್ತದೆಯೇ?","s3a":"p-ಶ್ರೇಢಿ ಪರೀಕ್ಷೆ: p > 1 ಆದಾಗ ಮಾತ್ರ ಅಭಿಸರಿಸುತ್ತದೆ.",
  "q4":"Σ n ÷ {k}ⁿ ಗೆ ಅನುಪಾತ ಪರೀಕ್ಷೆ ಬಳಸಿ.",
  "q5":"Σ (−1)ⁿ⁺¹ ÷ n² ಅನ್ನು ಮೊದಲ {N} ಪದಗಳಿಂದ ಅಂದಾಜಿಸಲಾಗಿದೆ. ದೋಷಕ್ಕೆ ಮಿತಿ ಕೊಡಿ.","s5a":"ಪರ್ಯಾಯ ಶ್ರೇಢಿ: ದೋಷ ≤ ಬಿಟ್ಟ ಮೊದಲ ಪದ.",
  "q6":"Σ n ÷ (n + {k}) ಅಭಿಸರಿಸುತ್ತದೆಯೇ?","s6b":"n-ನೇ ಪದ ಪರೀಕ್ಷೆ: ಪದಗಳು → 0 ಆಗುವುದಿಲ್ಲ.",
  "c.terms":"ಪದಗಳು aₙ","c.sums":"ಭಾಗಶಃ ಮೊತ್ತಗಳು Sₙ",
  "und.0":"ಗುಣೋತ್ತರ ಶ್ರೇಢಿ","und.1":"ಹರಾತ್ಮಕ ಶ್ರೇಢಿ","und.2":"p-ಶ್ರೇಢಿ","und.3":"ಪರ್ಯಾಯ ಶ್ರೇಢಿ"
 }
},
kw:{
  en:{law:["infinite series","convergence test","converge or diverge","ratio test","integral test","comparison test","alternating series","harmonic series","p-series","partial sum","nth term test","absolute convergence","conditional convergence"],
    ex:{bounce:["bounc","dropped ball"],dose:["medicine","dose"],books:["stacking books","books over","overhang"],tiles:["tiles of side","basel"],walk:["forward and back","walk forward"]},
    isw:["infinite series","convergence test","harmonic series","alternating series","p-series"],gw:["geometric series","ratio 0","r = "],hw:["harmonic"],pw:["p-series","1/n^","1/n²"],alw:["alternating"],param:{N:["terms"],r:["ratio"]}},
  es:{law:["serie infinita","criterio de convergencia","serie armónica","serie alternada","serie p","sumas parciales","criterio de la razón"],
    ex:{bounce:["pelota que rebota","rebota"],dose:["dosis","medicamento"],books:["libros apilados"],tiles:["baldosas"],walk:["adelante y atrás"]},
    isw:["serie infinita","serie armónica","serie alternada"],gw:["geométrica"],hw:["armónica"],pw:["serie p"],alw:["alternada"],param:{N:["términos"],r:["razón"]}},
  hi:{law:["अनंत श्रेणी","अभिसरण परीक्षण","हरात्मक श्रेणी","एकांतर श्रेणी","आंशिक योग","अनुपात परीक्षण"],
    ex:{bounce:["उछलती गेंद","गेंद"],dose:["दवा","खुराक"],books:["किताबें","मेज़ के किनारे"],tiles:["टाइल"],walk:["आगे-पीछे","आगे पीछे"]},
    isw:["अनंत श्रेणी","हरात्मक श्रेणी","एकांतर श्रेणी"],gw:["गुणोत्तर"],hw:["हरात्मक"],pw:["p-श्रेणी"],alw:["एकांतर"],param:{N:["पद"],r:["अनुपात"]}},
  te:{law:["అనంత శ్రేణి","అభిసరణ పరీక్ష","హరాత్మక శ్రేణి","ఏకాంతర శ్రేణి","పాక్షిక మొత్త","నిష్పత్తి పరీక్ష"],
    ex:{bounce:["ఎగిరే బంతి","బంతి"],dose:["మందు","మోతాదు"],books:["పుస్తకాలు","బల్ల అంచు"],tiles:["టైల్స్"],walk:["ముందుకు వెనక్కు"]},
    isw:["అనంత శ్రేణి","హరాత్మక శ్రేణి","ఏకాంతర శ్రేణి"],gw:["గుణ శ్రేఢి"],hw:["హరాత్మక"],pw:["p-శ్రేణి","1/n^"],alw:["ఏకాంతర"],param:{N:["పదాలు"],r:["నిష్పత్తి"]}},
  ta:{law:["முடிவிலாத் தொடர்","ஒருங்கல் சோதனை","இசைத் தொடர்","மாறுகுறித் தொடர்","பகுதிக் கூட்டல்","விகிதச் சோதனை"],
    ex:{bounce:["துள்ளல்","பந்து"],dose:["மருந்து"],books:["புத்தகங்கள்","மேசை விளிம்பு"],tiles:["ஓடுகள்"],walk:["முன்னும் பின்னும்"]},
    isw:["முடிவிலாத் தொடர்","இசைத் தொடர்","மாறுகுறித் தொடர்"],gw:["பெருக்குத் தொடர்"],hw:["இசைத் தொடர்"],pw:["p-தொடர்"],alw:["மாறுகுறி"],param:{N:["உறுப்புகள்"],r:["விகிதம்"]}},
  kn:{law:["ಅನಂತ ಶ್ರೇಢಿ","ಅಭಿಸರಣ ಪರೀಕ್ಷೆ","ಹರಾತ್ಮಕ ಶ್ರೇಢಿ","ಪರ್ಯಾಯ ಶ್ರೇಢಿ","ಭಾಗಶಃ ಮೊತ್ತ","ಅನುಪಾತ ಪರೀಕ್ಷೆ"],
    ex:{bounce:["ಪುಟಿಯುವ ಚೆಂಡು","ಚೆಂಡು"],dose:["ಔಷಧ","ಡೋಸ್"],books:["ಪುಸ್ತಕ","ಮೇಜಿನ ಅಂಚು"],tiles:["ಟೈಲ್"],walk:["ಮುಂದೆ ಹಿಂದೆ"]},
    isw:["ಅನಂತ ಶ್ರೇಢಿ","ಹರಾತ್ಮಕ ಶ್ರೇಢಿ","ಪರ್ಯಾಯ ಶ್ರೇಢಿ"],gw:["ಗುಣೋತ್ತರ"],hw:["ಹರಾತ್ಮಕ"],pw:["p-ಶ್ರೇಢಿ"],alw:["ಪರ್ಯಾಯ"],param:{N:["ಪದಗಳು"],r:["ಅನುಪಾತ"]}}
}
});
})(window.TB);
