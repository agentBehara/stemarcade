// Molarity & Dilution — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='molarity', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "NaCl" from reading as an English word in the language checks
const MR=[180,342,58.5,36.5,42]; // molar mass of each example's solute: glucose, sucrose, salt, hydrochloric acid, sodium fluoride
const COL=['255,152,0','230,120,20','120,170,220','230,220,90','160,200,230'];
// other ways to give the strength of the final solution (dilute water solutions: density taken as 1 g/mL)
const CU=['M','m','χ','p'+WJ+'pm','%'], cuOf=p=>Math.max(0,CU.indexOf(p&&p.cu));
function ways(p,r,ex){ const Mr=MR[ex&&ex.sol!=null?ex.sol:0], ms=r.n*Mr, msol=p.V2, mw=msol-ms, ok=mw>0.001;
  return {ms,msol,mw,ok,molal:ok?r.n/(mw/1000):NaN,x:ok?r.n/(r.n+mw/18):NaN,ppm:1e6*ms/Math.max(msol,ms),pc:100*ms/p.V2}; }
const show=(v,f)=>isFinite(v)?f(v):'—';
const raw=(x,n)=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const num=x=>{ if(!isFinite(x)) return fmt(x); const a=Math.abs(x); if(a===0) return '0'; if(a>=0.001) return fmt(x,a<1?4:undefined); let e=Math.floor(Math.log10(a)), m=x/10**e; if(+Math.abs(m).toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:11, short:"M₁V₁ = M₂V₂",
hint:["volume"],
route:[{re:'molarity|m₁v₁|m1v1|mol/l|molaridad|dilut|dilu[iy]|मोलरता|तनुकरण|మొలారిటీ|మోలారిటీ|మోలారిటీ|மோலாரிட்டி|ಮೋಲಾರಿಟಿ', s:4}],
formula:'M = n ÷ V,  M₁ × V₁ = M₂ × V₂',
params:{ M1:{l:'p.M1',u:'M',min:0.01,max:18,step:0.01}, V1:{l:'p.V1',u:'mL',min:1,max:2000,step:1,kind:'volume'}, V2:{l:'p.V2',u:'mL',min:1,max:5000,step:1,kind:'volume'}, cu:{l:'p.cu',choice:CU} },
examples:[
  {id:'ors',set:{M1:0.375,V1:200,V2:1000,cu:CU[0]},sol:0},
  {id:'juice',set:{M1:1.5,V1:200,V2:1000,cu:CU[0]},sol:1},
  {id:'saline',set:{M1:1.54,V1:100,V2:1000,cu:CU[0]},sol:2},
  {id:'acid',set:{M1:6,V1:50,V2:300,cu:CU[0]},sol:3},
  {id:'fluoride',set:{M1:0.05,V1:2,V2:1000,cu:CU[3]},sol:4}
],
calc(p){ const n=p.M1*p.V1/1000, M2=p.M1*p.V1/p.V2; return {n,M2,f:p.V2/p.V1}; },
vals(p,r,ex){ const mol=tx('u.mol'), Mr=MR[ex.sol], gL=r.M2*Mr;
  return [[tx('v.sol'),tx('sb.'+ex.sol)+' (M = '+Mr+' g/'+mol+')'],[tx('v.n'),num(r.n)+' '+mol+' = '+num(r.n*Mr)+' g'],[tx('v.M2'),num(r.M2)+' M'],
    [tx('v.add'),fmt(p.V2-p.V1)+' mL'],[tx('v.fac'),'× '+fmt(r.f,3)],[tx('v.pc'),num(gL)+' g/L = '+num(gL/10)+' %'],
    ...(()=>{ const w=ways(p,r,ex); return [[tx('v.molal'),show(w.molal,v=>num(v)+' '+tx('u.molal'))],[tx('v.chi'),show(w.x,v=>num(v))],[tx('v.ppm'),num(w.ppm)+' p'+WJ+'pm']]; })()]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const sol=tx('sb.'+ex.sol), Mr=MR[ex.sol], gL=r.M2*Mr, M1=fmt(p.M1), V1=fmt(p.V1), V2=fmt(p.V2), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); solute names come from the topic's sb.* keys.
  out.push((['ors','juice','saline','acid','fluoride'].includes(ex.id)?S('ex_'+ex.id)+' ':'')+S('start',{v1:V1,sol,m1:M1,v2:V2}));
  out.push(S('idea'));
  out.push(S('amt',{sol,m1:M1,l:num(p.V1/1000),n:num(r.n),g:num(r.n*Mr)}));
  out.push(p.V2>p.V1?S('dil',{v2:V2,m1:M1,v1:V1,m2:num(r.M2),f:fmt(r.f,2)}):p.V2<p.V1?S('less',{v2:V2,v1:V1,m2:num(r.M2)}):S('same',{m2:num(r.M2)}));
  out.push(S(gL/10<0.001?'finTiny':'fin',{g:num(gL),sol,pc:fmt(gL/10)})+(gL/10>100?' '+S('imp'):'')+(ex.id==='ors'?' '+S('orsEnd'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const Mr=MR[ex.sol], gL=r.M2*Mr;
  return [tx('t1',{M1:fmt(p.M1),V1L:num(p.V1/1000),n:num(r.n),g:num(r.n*Mr),sol:tx('sb.'+ex.sol)}),
    tx(p.V2>p.V1?'t2d':p.V2<p.V1?'t2c':'t2s',{V2:fmt(p.V2),n:num(r.n),M1:fmt(p.M1),V1:fmt(p.V1),M2:num(r.M2),f:fmt(r.f,2)}),
    tx('t3',{pc:num(gL/10),gL:num(gL)}),tx('t4.'+ex.id),
    ...(()=>{ const w=ways(p,r,ex), k=cuOf(p); return [tx('t5.'+k,{M:num(r.M2),m:show(w.molal,num),x:show(w.x,num),pp:num(w.ppm),pc:num(w.pc),g:num(w.ms),mw:num(Math.max(w.mw,0)),sol:tx('sb.'+ex.sol)}),tx('t6')]; })()]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?5.9:t%6, acid=ex.id==='acid', up=p.V2>=p.V1, add=Math.max(0,p.V2-p.V1), col=COL[ex.sol];
  // acid example: water goes in first, then the acid (acid into water); otherwise stock first, then water (or boil off)
  const eA=ease((ph-0.3)/1.7), eB=ease((ph-2.3)/1.7);
  let vs, vw=0, boil=0;
  if(up){ if(acid){ vw=add*eA; vs=p.V1*eB; } else { vs=p.V1*eA; vw=add*eB; } } else { vs=p.V1*eA; boil=(p.V1-p.V2)*eB; }
  const vcur=vs+vw-boil, Mcur=vcur>0.001?p.M1*vs/vcur:0;
  const cap=Math.max(p.V1,p.V2)*1.2, BH=240, base=430, Y=v=>base-BH*clamp(v/cap,0,1);
  const shade=M=>`rgba(${col},${clamp(0.12+0.28*Math.log10(1+30*M),0.1,0.95)})`;
  const beaker=(x,w,v,M,parts,k0,k1)=>{ const ly=Math.min(Y(v),base-(v>0.001?2:0));
    c.fillStyle=v>0.001?shade(M):'rgba(0,0,0,0)'; c.fillRect(x+3,ly,w-6,base-ly);
    if(v>0.001){ c.fillStyle=`rgba(${col},0.95)`; for(let k=k0;k<k1;k++){ const fx=(k*0.618)%1, fy=(k*0.414)%1; c.beginPath(); c.arc(x+8+fx*(w-16)+2*Math.sin(t*3+k),ly+5+fy*Math.max(0,base-ly-10)+2*Math.cos(t*2.6+k),3.5,0,7); c.fill(); } }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x,base-BH-20); c.lineTo(x,base); c.lineTo(x+w,base); c.lineTo(x+w,base-BH-20); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=1.5;
    for(let q=1;q<=4;q++){ c.beginPath(); c.moveTo(x+w-14,base-BH*q/4); c.lineTo(x+w,base-BH*q/4); c.stroke(); } };
  const N=clamp(Math.round(6+8*Math.log10(1+r.n*50)),6,40), moved=Math.round(N*clamp(vs/p.V1,0,1));
  const sx=70, sw=130, fx=330, fw=210;
  beaker(sx,sw,p.V1-vs,p.M1,N,moved,N); beaker(fx,fw,vcur,Mcur,N,0,moved);
  // streams
  if(eA>0&&eA<1&&!(acid&&up)){ c.strokeStyle=`rgba(${col},0.9)`; c.lineWidth=6; c.beginPath(); c.moveTo(sx+sw,base-BH-20); c.quadraticCurveTo(fx-10,base-BH-70,fx+fw*0.3,Y(vcur)); c.stroke(); }
  if(acid&&up&&eB>0&&eB<1){ c.strokeStyle=`rgba(${col},0.9)`; c.lineWidth=5; c.beginPath(); c.moveTo(sx+sw,base-BH-20); c.quadraticCurveTo(fx-10,base-BH-70,fx+fw*0.3,Y(vcur)); c.stroke(); }
  const wOn=up&&add>0&&(acid?eA>0&&eA<1:eB>0&&eB<1);
  c.fillStyle='#78909c'; c.fillRect(fx+fw-70,40,70,16); c.fillRect(fx+fw-42,56,14,26);
  if(wOn){ c.strokeStyle='rgba(66,165,245,0.85)'; c.lineWidth=5; c.beginPath(); c.moveTo(fx+fw-35,82); c.lineTo(fx+fw-35+2*Math.sin(t*20),Y(vcur)); c.stroke(); }
  label(c,tx('c.water'),fx+fw-70,48,THEME.vel,14,'right');
  if(!up&&eB>0){ c.fillStyle='#ff7043'; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(fx+40+k*40,base+28); c.quadraticCurveTo(fx+50+k*40,base+8-6*Math.sin(t*12+k),fx+60+k*40,base+28); c.fill(); }
    c.strokeStyle='rgba(200,200,200,0.7)'; c.lineWidth=3; for(let k=0;k<3;k++){ const yy=Y(vcur)-20-((t*30+k*20)%60); c.beginPath(); c.moveTo(fx+50+k*50,yy+20); c.quadraticCurveTo(fx+40+k*50,yy+10,fx+50+k*50,yy); c.stroke(); }
    label(c,tx('c.steam'),fx+fw/2,base-BH-72,THEME.fric,13); }
  if(acid) label(c,'⚠️ '+tx('c.aiw'),fx+fw/2,base-BH-48,THEME.force,15);
  // labels (always shown)
  label(c,tx('c.stock'),sx+sw/2,base-BH-48,THEME.muted,13);
  label(c,'M₁ = '+fmt(p.M1)+' M',sx+sw/2,base-BH-22,THEME.gold,16); label(c,'V₁ = '+fmt(p.V1)+' mL',sx+sw/2,base+26,THEME.gold,16);
  label(c,tx('c.final'),fx+fw/2,base-BH-22,THEME.muted,13);
  label(c,'V₂ = '+fmt(p.V2)+' mL',fx+fw/2,base+26,THEME.vel,16); label(c,'M = '+num(Mcur)+' M',fx+fw/2,base+60,THEME.ink,15);
  label(c,tx('sb.'+ex.sol),300,515,THEME.ink,15);
  // working + concentration bars
  const mol=tx('u.mol'), gL=r.M2*MR[ex.sol];
  const w=ways(p,r,ex), k=cuOf(p), alt=k===1?'m = '+show(w.molal,v=>num(v)+' '+tx('u.molal')):k===2?'χ = '+show(w.x,num):k===3?num(w.ppm)+' p'+WJ+'pm':k===4?num(w.pc)+' % (w/V)':null;
  readout(c,['n = M₁ × V₁ = '+fmt(p.M1)+' × '+num(p.V1/1000)+' = '+num(r.n)+' '+mol,'M₁ × V₁ = M₂ × V₂','M₂ = '+fmt(p.M1)+' × '+fmt(p.V1)+' ÷ '+fmt(p.V2),'= '+num(r.M2)+' M',tx('c.pc',{g:num(gL),p:num(gL/10)}),...(alt?[alt]:[])],620,40);
  const bx=680, by=470, bh=200, Hh=M=>bh*clamp(Math.log10(1+30*M)/Math.log10(1+30*18),0.02,1);
  c.fillStyle=THEME.panel; rr(c,bx-40,by-bh-50,300,bh+80,12); c.fill();
  [[p.M1,'M₁',THEME.gold],[r.M2,'M₂',THEME.vel]].forEach(([M,s,cl],k)=>{ const x=bx+k*120, h=Hh(M)*(k?ease(ph/4):1);
    c.fillStyle=THEME.grid; c.fillRect(x,by-bh,70,bh); c.fillStyle=shade(M); c.fillRect(x,by-h,70,h); c.strokeStyle=cl; c.lineWidth=2; c.strokeRect(x,by-bh,70,bh);
    label(c,s+' = '+num(M)+' M',x+35,by-bh-22,cl,14); });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.conc'),bx+95,by+18,280);
},
problems(p,r,ex){ const mol=tx('u.mol');
  const w1=ways(p,r,ex), k1=cuOf(p), ex1=k1===1?[tx('s1m',{g:num(w1.ms),mw:num(Math.max(w1.mw,0)),m:show(w1.molal,num)})]:k1===2?[tx('s1x',{n:num(r.n),nw:num(Math.max(w1.mw,0)/18),x:show(w1.x,num)})]:k1===3?[tx('s1p',{g:num(w1.ms),ms:num(w1.msol),pp:num(w1.ppm)})]:k1===4?[tx('s1c',{g:num(w1.ms),V:fmt(p.V2),pc:num(w1.pc)})]:[];
  const cur={from:true,q:tx('q1',{V1:fmt(p.V1),M1:fmt(p.M1),sol:tx('sb.'+ex.sol),V2:fmt(p.V2)}),steps:['M₁ × V₁ = M₂ × V₂','M₂ = M₁ × V₁ ÷ V₂',`M₂ = ${fmt(p.M1)} × ${fmt(p.V1)} ÷ ${fmt(p.V2)}`,...ex1],ans:`M₂ = ${fmt(r.M2,3)} M`};
  const m2=pick([5.85,11.7,29.25]), V2=pick([100,250,500]), n2=m2/58.5, M2=n2/(V2/1000);
  const q2={q:tx('q2',{m:m2,f:'Na'+WJ+'Cl',V:V2}),steps:[tx('s2a',{m:m2,n:fmt(n2,3)}),tx('s2b',{V:V2,VL:fmt(V2/1000,3),n:fmt(n2,3)})],ans:`M = ${fmt(M2,3)} M`};
  const M31=pick([2,5,10]), M32=pick([0.1,0.25,0.5]), V32=pick([100,250,500]), V31=M32*V32/M31;
  const q3={q:tx('q3',{M1:M31,V2:V32,M2:M32}),steps:['V₁ = M₂ × V₂ ÷ M₁',`V₁ = ${M32} × ${V32} ÷ ${M31} = ${fmt(V31)} mL`,tx('s3b',{V1:fmt(V31),V2:V32})],ans:`V₁ = ${fmt(V31)} mL`};
  const M41=pick([1,2,3]), f4=pick([2,4,5]), V41=pick([50,100,200]), M42=M41/f4, V42=V41*f4;
  const q4={q:tx('q4',{V1:V41,M1:M41,M2:fmt(M42,3)}),steps:['V₂ = M₁ × V₁ ÷ M₂',`V₂ = ${M41} × ${V41} ÷ ${fmt(M42,3)} = ${V42} mL`,tx('s4c',{V2:V42,V1:V41,W:V42-V41})],ans:tx('a4',{W:V42-V41})};
  // molality
  const g5=pick([9,18,36]), W5=pick([0.25,0.5,1]);
  const q5={q:tx('q5',{g:g5,W:W5}),steps:[`n = ${g5} ÷ 180 = ${fmt(g5/180,3)} ${mol}`,`m = ${fmt(g5/180,3)} ÷ ${W5} = ${fmt(g5/180/W5,3)} ${tx('u.molal')}`],ans:'m = '+fmt(g5/180/W5,3)+' '+tx('u.molal')};
  // mole fraction
  const e6=pick([23,46,92]), w6=pick([36,54,90]), ne=e6/46, nw=w6/18;
  const q6={q:tx('q6',{e:e6,w:w6}),steps:[`n(${tx('w.eth')}) = ${e6} ÷ 46 = ${fmt(ne,2)} · n(${tx('w.wat')}) = ${w6} ÷ 18 = ${fmt(nw,2)}`,`χ = ${fmt(ne,2)} ÷ (${fmt(ne,2)} + ${fmt(nw,2)}) = ${fmt(ne/(ne+nw),3)}`],ans:'χ = '+fmt(ne/(ne+nw),3)};
  // ppm
  const mg7=pick([0.7,1,1.5]), L7=pick([1,2,5]);
  const q7={q:tx('q7',{mg:mg7,L:L7}),steps:[tx('s7a',{L:L7,g:fmt(L7*1000)}),`p${WJ}pm = ${fmt(mg7*L7/1000,4)} ÷ ${fmt(L7*1000)} × 10⁶ = ${fmt(mg7,2)}`],ans:fmt(mg7,2)+' p'+WJ+'pm'};
  // volume %
  const v8=pick([70,75,80]), V8=pick([100,250,500]);
  const q8={q:tx('q8',{v:v8,V:V8}),steps:[`V(${tx('w.eth')}) = % × V ÷ 100`,`${v8} × ${V8} ÷ 100 = ${fmt(v8*V8/100)} mL`],ans:fmt(v8*V8/100)+' mL'};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW, concs=[], vols=[];
  [['cumolal',1],['cuchi',2],['cuppm',3],['cupc',4]].forEach(([g,k])=>{ if(x.has(q,KW[g]||[])) setP('cu',CU[k],tx('p.cu')+': '+tx('cu.'+k)); });
  nums.forEach(n=>{ const a=raw(x,n), al=a.toLowerCase();
    if(/^M(?![A-Za-z])/.test(a)||/^(mol\s*\/\s*l|mol per l|molar)/.test(al)||starts(al,KW.molar)){ concs.push(n.v); n.kind='used'; }
    else if(n.kind==='volume') vols.push(n.v*n.f);
    else if(!n.kind&&starts(al,KW.litre)){ vols.push(n.v*1000); n.kind='used'; } });
  if(concs.length>=2&&vols.length===1){ const M1=Math.max(concs[0],concs[1]), M2=Math.min(concs[0],concs[1]); setP('M1',M1);
    if(x.has(q,KW.make)){ setP('V2',vols[0]); const v=M2*vols[0]/M1; setP('V1',v,tx('und.V1',{M2:fmt(M2),V1:fmt(v)})); }
    else { setP('V1',vols[0]); const v=M1*vols[0]/M2; setP('V2',v,tx('und.V2',{M2:fmt(M2),V2:fmt(v)})); } return; }
  if(concs[0]!=null) setP('M1',concs[0]);
  if(vols[0]!=null) setP('V1',vols[0]); if(vols[1]!=null) setP('V2',vols[1]);
  if(concs[1]!=null&&vols.length<2){ const v=x.p.M1*x.p.V1/concs[1]; setP('V2',v,tx('und.V2',{M2:fmt(concs[1]),V2:fmt(v)})); } },
tests:[
  ["en","ORS sachet mixed in 200 mL at 0.375 M, diluted to 1000 mL","ors",{"M1":0.375,"V1":200,"V2":1000}],
  ["en","juice concentrate 1.5 M sugar: 200 mL made up to 1 litre","juice",{"M1":1.5,"V1":200,"V2":1000}],
  ["en","saline drip: 100 mL of 1.54 M salt solution diluted to 1000 mL","saline",{"M1":1.54,"V1":100,"V2":1000}],
  ["en","dilute 50 mL of 6 M hydrochloric acid to 300 mL","acid",{"M1":6,"V1":50,"V2":300}],
  ["en","molarity: make 500 mL of 0.5 M from 2 M stock","acid",{"M1":2,"V1":125,"V2":500}],
  ["es","sobre de suero oral en 200 mL a 0.375 M, diluido a 1000 mL","ors",{"M1":0.375,"V1":200,"V2":1000}],
  ["es","diluir 50 mL de ácido clorhídrico 6 M hasta 300 mL","acid",{"M1":6,"V1":50,"V2":300}],
  ["hi","ओआरएस पैकेट 200 mL में 0.375 M, 1000 mL तक तनु किया","ors",{"M1":0.375,"V1":200,"V2":1000}],
  ["hi","जूस सांद्र 1.5 M, 200 मिलीलीटर से 1 लीटर तक","juice",{"M1":1.5,"V1":200,"V2":1000}],
  ["te","సెలైన్ డ్రిప్: 100 మి.లీ 1.54 M ఉప్పు ద్రావణం, 1000 మి.లీ కు","saline",{"M1":1.54,"V1":100,"V2":1000}],
  ["te","6 M హైడ్రోక్లోరిక్ ఆమ్లం 50 mL ను 300 mL కు విలీనం","acid",{"M1":6,"V1":50,"V2":300}],
  ["ta","பழச்சாறு செறிவு 1.5 M, 200 mL ஐ 1 லிட்டர் ஆக்கு","juice",{"M1":1.5,"V1":200,"V2":1000}],
  ["ta","சலைன் டிரிப் 100 mL, 1.54 M, 1000 mL ஆக நீர்த்தல்","saline",{"M1":1.54,"V1":100,"V2":1000}],
  ["kn","ಒಆರ್‌ಎಸ್ ಪೊಟ್ಟಣ 200 mL ನಲ್ಲಿ 0.375 M, 1000 mL ಗೆ","ors",{"M1":0.375,"V1":200,"V2":1000}],
  ["kn","6 M ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ 50 mL ಅನ್ನು 300 mL ಗೆ","acid",{"M1":6,"V1":50,"V2":300}],
  ["en","fluoride in town drinking water: 2 mL of 0.05 M sodium fluoride made up to 1000 mL, in ppm","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}],
  ["en","saline drip: 100 mL of 1.54 M salt solution diluted to 1000 mL, concentration in mol per kg of water","saline",{"M1":1.54,"V1":100,"V2":1000,"cu":"m"}],
  ["es","molaridad y ppm del flúor en el agua potable: 2 mL de fluoruro de sodio 0.05 M hasta 1000 mL","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}],
  ["hi","पीने के पानी में फ्लोराइड: 0.05 M सोडियम फ्लोराइड 2 mL को 1000 mL तक, पीपीएम में","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}],
  ["te","తాగునీటిలో ఫ్లోరైడ్: 0.05 M సోడియం ఫ్లోరైడ్ 2 mL ను 1000 mL కు, పీపీఎం లో","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}],
  ["ta","குடிநீரில் ஃபுளூரைடு: 0.05 M சோடியம் ஃபுளூரைடு 2 mL ஐ 1000 mL ஆக, பிபிஎம் இல்","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}],
  ["kn","ಕುಡಿಯುವ ನೀರಿನಲ್ಲಿ ಫ್ಲೋರೈಡ್: 0.05 M ಸೋಡಿಯಂ ಫ್ಲೋರೈಡ್ 2 mL ಅನ್ನು 1000 mL ಗೆ, ಪಿಪಿಎಂ ನಲ್ಲಿ","fluoride",{"M1":0.05,"V1":2,"V2":1000,"cu":"p⁠pm"}]
],
i18n:{
 en:{
   "sw.ex_ors":"Making ORS, a drink for a child who has lost water (see a doctor if the child is very ill).","sw.ex_juice":"Diluting juice concentrate with water.","sw.ex_saline":"Working out hospital saline (hospitals use ready-made bags).","sw.ex_acid":"A teacher dilutes strong lab acid (always acid into water, never water into acid).","sw.ex_fluoride":"Water works add a tiny bit of fluoride to drinking water.","sw.start":"We start with {v1} mL (millilitres) of {sol} solution at {m1} M, then add water up to {v2} mL.","sw.idea":"<b>Molarity</b> (M) is how many moles (big packs of particles) are dissolved in each litre. Adding water only spreads them out.","sw.amt":"Amount of {sol}: {m1} M × {l} L = <b>{n} mol</b>, which is {g} g.","sw.dil":"Spread into {v2} mL: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} times more water, so {f} times weaker.","sw.less":"{v2} mL is less than {v1} mL: adding water cannot make it smaller. You would have to boil water away, which makes it <b>stronger</b>: {m2} M.","sw.same":"Same volume, so the same strength: {m2} M.","sw.fin":"The final solution has {g} g of {sol} in each litre ({pc}%).","sw.finTiny":"The final solution has {g} g of {sol} in each litre (less than 0.001%: amounts this tiny are counted in parts per million).","sw.imp":"That is more than water can really hold, so this result is impossible in real life.","sw.orsEnd":"With real ORS, always use the water volume printed on the packet.","sw.try":"Try it: drag the final volume and watch the final solution get paler.",
  "name":"Molarity & Dilution",
  "fsub":"M = moles of solute per litre of solution; in M₁V₁ = M₂V₂ use the same volume unit on both sides",
  "idea":"Molarity tells how many moles of solute are in each litre of solution. Adding water does not change the moles of solute, only the volume, so M₁ × V₁ = M₂ × V₂.",
  "p.M1":"stock concentration M₁","p.V1":"stock volume V₁","p.V2":"final volume V₂",
  "ex.ors":"🩺 ORS for a sick child","ex.juice":"🧃 Diluting juice concentrate","ex.saline":"🏥 Saline drip 0.9 %","ex.acid":"🧪 Lab acid dilution (teacher demo)",
  "u.mol":"mol","sb.0":"glucose","sb.1":"sugar (sucrose)","sb.2":"salt (sodium chloride)","sb.3":"hydrochloric acid",
  "v.sol":"solute","v.n":"solute n = M₁ × V₁","v.M2":"new concentration M₂","v.add":"water added V₂ − V₁","v.fac":"dilution factor V₂ ÷ V₁","v.pc":"strength of the final solution",
  "t1":"Moles of solute: n = M₁ × V₁ = {M1} M × {V1L} L = {n} mol ({g} g of {sol}).",
  "t2d":"Make it up to {V2} mL with water: the same {n} mol is spread out, so M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} times weaker).",
  "t2c":"V₂ is smaller than V₁: you cannot dilute to a smaller volume. You would have to boil water away, which makes it stronger: M₂ = {M2} M.",
  "t2s":"Same volume, same concentration: M₂ = {M2} M.",
  "t3":"Ask: if you add as much water as V₁, is the solution half as strong? (Yes: V₂ = 2 × V₁.) Here the final solution is {pc} % ({gL} g per litre).",
  "t4.ors":"One ORS packet is made for exactly 1 litre of clean water. Mixing it in less water makes it too strong, which can make dehydration worse: always use the volume printed on the packet.",
  "t4.juice":"\"1 part concentrate + 4 parts water\" means V₂ = 5 × V₁, so the sugar concentration drops to one fifth.",
  "t4.saline":"0.9 % saline (0.154 M) matches the salt level of blood. Hospitals use ready-made sterile bags; this is only a calculation.",
  "t4.acid":"Teacher demo only, with goggles and gloves: always add the acid slowly to the water, never water to acid. The heat released can make it boil and spit.",
  "c.stock":"stock solution","c.final":"final solution","c.water":"water","c.aiw":"acid into water","c.steam":"water boiled off","c.conc":"concentration","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"On the board: {V1} mL of {M1} M {sol} is made up to {V2} mL with water. What is the new concentration?",
  "q2":"{m} g of salt ({f}, M = 58.5 g/mol) is dissolved to make {V} mL of solution. What is its molarity?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} mol","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"How many mL of {M1} M stock solution are needed to make {V2} mL of {M2} M solution?",
  "s3b":"Take {V1} mL of stock and add water up to {V2} mL.",
  "q4":"How much water must be added to {V1} mL of {M1} M sugar solution to make it {M2} M?",
  "s4c":"Water to add = {V2} − {V1} = {W} mL","a4":"{W} mL of water",
  "p.cu":"also show as",
  "cu.1":"molality",
  "cu.2":"mole fraction",
  "cu.3":"parts per million",
  "cu.4":"mass by volume %",
  "u.molal":"mol/kg",
  "v.molal":"molality m (per kg of water)",
  "v.chi":"mole fraction χ",
  "v.ppm":"parts per million (by mass)",
  "sb.4":"sodium fluoride",
  "ex.fluoride":"🚰 Fluoride in drinking water (p⁠pm)",
  "t4.fluoride":"Water works add a tiny amount of fluoride to drinking water (about 0.7–1 p⁠pm in many countries) to protect teeth. Too much (above 1.5 p⁠pm, the WHO limit) causes fluorosis, which is found in some parts of India. Dosing is done only by the water works.",
  "t5.0":"Molarity M = {M} mol per litre of solution. It changes a little with temperature, because the volume does; molality does not.",
  "t5.1":"Molality m = moles of solute per kg of solvent: {g} g of {sol} in about {mw} g of water gives m = {m} mol/kg. It does not change with temperature, so it is used for boiling and freezing points.",
  "t5.2":"Mole fraction χ = moles of solute ÷ total moles = {x}; all the mole fractions in a solution add up to 1.",
  "t5.3":"Parts per million = mass of solute ÷ mass of solution × 10⁶ = {pp} p⁠pm. It is used for very small amounts, such as fluoride or pollutants in water (1 p⁠pm ≈ 1 mg per litre).",
  "t5.4":"Mass by volume % = grams of solute per 100 mL of solution = {pc} %. Mass % (w/w) uses the mass of the solution, and volume % (v/v) is used for liquids, such as 70 % ethanol in hand sanitiser.",
  "t6":"Types of solutions: gas in gas (air), gas in liquid (CO₂ in soda water), liquid in liquid (ethanol in water), solid in liquid (salt or sugar in water) and solid in solid (alloys such as brass). The component present in the larger amount is the solvent.",
  "s1m":"m = n ÷ kg of water: {g} g of solute in about {mw} g of water → m = {m} mol/kg",
  "s1x":"χ = n ÷ (n + n(water)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"p⁠pm = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (w/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"{g} g of glucose (180 g/mol) is dissolved in {W} kg of water. What is the molality?",
  "q6":"A mixture has {e} g of ethanol (46 g/mol) and {w} g of water (18 g/mol). What is the mole fraction of ethanol?",
  "w.eth":"ethanol",
  "w.wat":"water",
  "q7":"Tap water contains {mg} mg of fluoride per litre. A {L} L sample is tested. Express the fluoride level in p⁠pm.",
  "s7a":"{L} L of water ≈ {g} g",
  "q8":"Hand sanitiser is {v} % ethanol by volume. How much ethanol is in a {V} mL bottle?"
 },
 es:{
   "sw.ex_ors":"Preparar suero oral, una bebida para un niño que ha perdido agua (ve al médico si el niño está muy enfermo).","sw.ex_juice":"Diluir zumo concentrado con agua.","sw.ex_saline":"Calcular el suero salino del hospital (los hospitales usan bolsas ya preparadas).","sw.ex_acid":"Un profesor diluye ácido fuerte de laboratorio (siempre el ácido en el agua, nunca el agua en el ácido).","sw.ex_fluoride":"La planta potabilizadora añade un poquito de fluoruro al agua de beber.","sw.start":"Empezamos con {v1} mL (mililitros) de disolución de {sol} a {m1} M, y luego añadimos agua hasta {v2} mL.","sw.idea":"La <b>molaridad</b> (M) es cuántos moles (grandes paquetes de partículas) hay disueltos en cada litro. Añadir agua solo los reparte más.","sw.amt":"Cantidad de {sol}: {m1} M × {l} L = <b>{n} mol</b>, que son {g} g.","sw.dil":"Repartido en {v2} mL: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} veces más agua, así que {f} veces más diluido.","sw.less":"{v2} mL es menos que {v1} mL: añadir agua no puede hacerlo más pequeño. Habría que evaporar agua hirviéndola, lo que lo hace <b>más concentrado</b>: {m2} M.","sw.same":"El mismo volumen, así que la misma concentración: {m2} M.","sw.fin":"La disolución final tiene {g} g de {sol} en cada litro ({pc}%).","sw.finTiny":"La disolución final tiene {g} g de {sol} en cada litro (menos de 0.001%: cantidades tan pequeñas se cuentan en partes por millón).","sw.imp":"Eso es más de lo que el agua puede disolver de verdad, así que este resultado es imposible en la vida real.","sw.orsEnd":"Con suero oral de verdad, usa siempre el volumen de agua impreso en el sobre.","sw.try":"Pruébalo: arrastra el volumen final y mira cómo la disolución final se vuelve más pálida.",
  "name":"Molaridad y dilución",
  "fsub":"M = moles de soluto por litro de disolución; en M₁V₁ = M₂V₂ usa la misma unidad de volumen en ambos lados",
  "idea":"La molaridad indica cuántos moles de soluto hay en cada litro de disolución. Al agregar agua los moles de soluto no cambian, solo el volumen, así que M₁ × V₁ = M₂ × V₂.",
  "p.M1":"concentración inicial M₁","p.V1":"volumen inicial V₁","p.V2":"volumen final V₂",
  "ex.ors":"🩺 Suero oral para un niño enfermo","ex.juice":"🧃 Diluir jugo concentrado","ex.saline":"🏥 Suero salino al 0.9 %","ex.acid":"🧪 Dilución de ácido (demostración del docente)",
  "u.mol":"moles","sb.0":"glucosa","sb.1":"azúcar (sacarosa)","sb.2":"sal (cloruro de sodio)","sb.3":"ácido clorhídrico",
  "v.sol":"soluto","v.n":"soluto n = M₁ × V₁","v.M2":"concentración nueva M₂","v.add":"agua agregada V₂ − V₁","v.fac":"factor de dilución V₂ ÷ V₁","v.pc":"concentración de la disolución final",
  "t1":"Moles de soluto: n = M₁ × V₁ = {M1} M × {V1L} L = {n} mol ({g} g de {sol}).",
  "t2d":"Completa con agua hasta {V2} mL: los mismos {n} mol se reparten, así que M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} veces más diluida).",
  "t2c":"V₂ es menor que V₁: no se puede diluir a un volumen menor. Habría que evaporar agua, y eso la hace más concentrada: M₂ = {M2} M.",
  "t2s":"Mismo volumen, misma concentración: M₂ = {M2} M.",
  "t3":"Pregunta: si agregas tanta agua como V₁, ¿la disolución queda a la mitad? (Sí: V₂ = 2 × V₁.) Aquí la disolución final tiene {pc} % ({gL} g por litro).",
  "t4.ors":"Un sobre de suero oral se prepara con exactamente 1 litro de agua limpia. Si se mezcla en menos agua queda demasiado concentrado y puede empeorar la deshidratación: usa siempre el volumen indicado en el sobre.",
  "t4.juice":"\"1 parte de concentrado + 4 partes de agua\" significa V₂ = 5 × V₁, así que la concentración de azúcar baja a la quinta parte.",
  "t4.saline":"El suero salino al 0.9 % (0.154 M) tiene la misma cantidad de sal que la sangre. Los hospitales usan bolsas estériles ya preparadas; esto es solo un cálculo.",
  "t4.acid":"Solo como demostración del docente, con gafas y guantes: agrega siempre el ácido lentamente al agua, nunca agua al ácido. El calor liberado puede hacerlo hervir y salpicar.",
  "c.stock":"disolución inicial","c.final":"disolución final","c.water":"agua","c.aiw":"ácido sobre el agua","c.steam":"agua evaporada","c.conc":"concentración","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"En la pizarra: {V1} mL de {sol} {M1} M se completan con agua hasta {V2} mL. ¿Cuál es la nueva concentración?",
  "q2":"Se disuelven {m} g de sal ({f}, M = 58.5 g/mol) hasta obtener {V} mL de disolución. ¿Cuál es su molaridad?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} moles","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"¿Cuántos mL de disolución {M1} M se necesitan para preparar {V2} mL de disolución {M2} M?",
  "s3b":"Toma {V1} mL de la disolución inicial y agrega agua hasta {V2} mL.",
  "q4":"¿Cuánta agua hay que agregar a {V1} mL de disolución de azúcar {M1} M para que quede {M2} M?",
  "s4c":"Agua que se agrega = {V2} − {V1} = {W} mL","a4":"{W} mL de agua",
  "p.cu":"mostrar también como",
  "cu.1":"molalidad",
  "cu.2":"fracción molar",
  "cu.3":"partes por millón",
  "cu.4":"% masa/volumen",
  "u.molal":"mol·kg⁻¹",
  "v.molal":"molalidad m (por kg de agua)",
  "v.chi":"fracción molar χ",
  "v.ppm":"partes por millón (en masa)",
  "sb.4":"fluoruro de sodio",
  "ex.fluoride":"🚰 Flúor en el agua potable (p⁠pm)",
  "t4.fluoride":"Las potabilizadoras añaden muy poco fluoruro al agua (unos 0.7–1 p⁠pm en muchos países) para proteger los dientes. Demasiado (más de 1.5 p⁠pm, el límite de la OMS) causa fluorosis, que se da en algunas zonas de la India. La dosificación solo la hace la potabilizadora.",
  "t5.0":"Molaridad M = {M} mol por litro de disolución. Cambia un poco con la temperatura, porque cambia el volumen; la molalidad no.",
  "t5.1":"Molalidad m = moles de soluto por kg de disolvente: {g} g de {sol} en unos {mw} g de agua dan m = {m} mol/kg. No cambia con la temperatura, por eso se usa para puntos de ebullición y de congelación.",
  "t5.2":"Fracción molar χ = moles de soluto ÷ moles totales = {x}; todas las fracciones molares de una disolución suman 1.",
  "t5.3":"Partes por millón = masa de soluto ÷ masa de disolución × 10⁶ = {pp} p⁠pm. Se usa para cantidades muy pequeñas, como el fluoruro o contaminantes en el agua (1 p⁠pm ≈ 1 mg por litro).",
  "t5.4":"% masa/volumen = gramos de soluto por 100 mL de disolución = {pc} %. El % en masa (m/m) usa la masa de la disolución, y el % en volumen (v/v) se usa para líquidos, como el 70 % de etanol del gel desinfectante.",
  "t6":"Tipos de disoluciones: gas en gas (aire), gas en líquido (CO₂ en agua con gas), líquido en líquido (etanol en agua), sólido en líquido (sal o azúcar en agua) y sólido en sólido (aleaciones como el latón). El componente en mayor cantidad es el disolvente.",
  "s1m":"m = n ÷ kg de agua: {g} g de soluto en unos {mw} g de agua → m = {m} mol/kg",
  "s1x":"χ = n ÷ (n + n(agua)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"partes por millón = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (m/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"Se disuelven {g} g de glucosa (180 g/mol) en {W} kg de agua. ¿Cuál es la molalidad?",
  "q6":"Una mezcla tiene {e} g de etanol (46 g/mol) y {w} g de agua (18 g/mol). ¿Cuál es la fracción molar del etanol?",
  "w.eth":"etanol",
  "w.wat":"agua",
  "q7":"El agua del grifo contiene {mg} mg de fluoruro por litro. Se analiza una muestra de {L} L. Expresa el nivel de fluoruro en p⁠pm.",
  "s7a":"{L} L de agua ≈ {g} g",
  "q8":"Un gel desinfectante tiene {v} % de etanol en volumen. ¿Cuánto etanol hay en un frasco de {V} mL?"
 },
 hi:{
   "sw.ex_ors":"ओआरएस बनाना, उस बच्चे के लिए पेय जिसके शरीर से पानी निकल गया है (बच्चा बहुत बीमार हो तो डॉक्टर को दिखाओ)।","sw.ex_juice":"गाढ़े जूस को पानी से पतला करना।","sw.ex_saline":"अस्पताल का सलाइन घोल गिनना (अस्पताल बनी-बनाई थैलियाँ इस्तेमाल करते हैं)।","sw.ex_acid":"एक शिक्षक प्रयोगशाला का प्रबल अम्ल पतला करते हैं (हमेशा अम्ल को पानी में, कभी पानी को अम्ल में नहीं)।","sw.ex_fluoride":"जल संयंत्र पीने के पानी में थोड़ा-सा फ्लोराइड मिलाते हैं।","sw.start":"हम {m1} M वाले {sol} घोल के {v1} mL (मिलीलीटर) से शुरू करते हैं, फिर {v2} mL तक पानी मिलाते हैं।","sw.idea":"<b>मोलरता</b> (M) बताती है कि हर लीटर में कितने मोल (कणों के बड़े पैकेट) घुले हैं। पानी मिलाने से वे बस फैल जाते हैं।","sw.amt":"{sol} की मात्रा: {m1} M × {l} L = <b>{n} मोल</b>, यानी {g} g।","sw.dil":"{v2} mL में फैलाने पर: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} गुना ज़्यादा पानी, इसलिए {f} गुना कमज़ोर।","sw.less":"{v2} mL, {v1} mL से कम है: पानी मिलाकर इसे छोटा नहीं किया जा सकता। पानी उबालकर उड़ाना पड़ेगा, जिससे यह <b>गाढ़ा</b> होगा: {m2} M।","sw.same":"आयतन वही, इसलिए गाढ़ापन भी वही: {m2} M।","sw.fin":"अंतिम घोल के हर लीटर में {g} g {sol} है ({pc}%)।","sw.finTiny":"अंतिम घोल के हर लीटर में {g} g {sol} है (0.001% से कम: इतनी छोटी मात्राएँ दस लाख में भाग में गिनी जाती हैं)।","sw.imp":"यह पानी की असली क्षमता से ज़्यादा है, इसलिए असल ज़िंदगी में यह नतीजा असंभव है।","sw.orsEnd":"असली ओआरएस के साथ हमेशा पैकेट पर छपी पानी की मात्रा ही इस्तेमाल करो।","sw.try":"करके देखो: अंतिम आयतन खींचो और अंतिम घोल को फीका होते देखो।",
  "name":"मोलरता और तनुकरण",
  "fsub":"M = प्रति लीटर विलयन में विलेय के मोल; M₁V₁ = M₂V₂ में दोनों ओर आयतन की एक ही इकाई लीजिए",
  "idea":"मोलरता बताती है कि हर लीटर विलयन में विलेय के कितने मोल हैं। पानी मिलाने से विलेय के मोल नहीं बदलते, केवल आयतन बदलता है, इसलिए M₁ × V₁ = M₂ × V₂।",
  "p.M1":"स्टॉक सांद्रता M₁","p.V1":"स्टॉक आयतन V₁","p.V2":"अंतिम आयतन V₂",
  "ex.ors":"🩺 बीमार बच्चे के लिए ओआरएस","ex.juice":"🧃 जूस सांद्र को पतला करना","ex.saline":"🏥 0.9 % सेलाइन ड्रिप","ex.acid":"🧪 प्रयोगशाला में अम्ल का तनुकरण (शिक्षक प्रदर्शन)",
  "u.mol":"मोल","sb.0":"ग्लूकोज़","sb.1":"चीनी (सुक्रोस)","sb.2":"नमक (सोडियम क्लोराइड)","sb.3":"हाइड्रोक्लोरिक अम्ल",
  "v.sol":"विलेय","v.n":"विलेय n = M₁ × V₁","v.M2":"नई सांद्रता M₂","v.add":"मिलाया गया पानी V₂ − V₁","v.fac":"तनुकरण गुणक V₂ ÷ V₁","v.pc":"अंतिम विलयन की सांद्रता",
  "t1":"विलेय के मोल: n = M₁ × V₁ = {M1} M × {V1L} L = {n} मोल ({g} g {sol})।",
  "t2d":"पानी मिलाकर {V2} mL कीजिए: वही {n} मोल फैल जाते हैं, इसलिए M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} गुना पतला)।",
  "t2c":"V₂, V₁ से छोटा है: छोटे आयतन तक तनु नहीं किया जा सकता। इसके लिए पानी उबालकर उड़ाना पड़ेगा, जिससे विलयन गाढ़ा होगा: M₂ = {M2} M।",
  "t2s":"आयतन वही, सांद्रता वही: M₂ = {M2} M।",
  "t3":"पूछिए: V₁ जितना पानी मिलाने पर क्या विलयन आधा तेज़ रह जाता है? (हाँ: V₂ = 2 × V₁।) यहाँ अंतिम विलयन {pc} % है ({gL} g प्रति लीटर)।",
  "t4.ors":"ओआरएस का एक पैकेट ठीक 1 लीटर साफ़ पानी के लिए बना है। कम पानी में घोलने से घोल बहुत गाढ़ा हो जाता है, जिससे निर्जलीकरण बढ़ सकता है: हमेशा पैकेट पर लिखा आयतन ही लीजिए।",
  "t4.juice":"\"1 भाग सांद्र + 4 भाग पानी\" का अर्थ है V₂ = 5 × V₁, इसलिए चीनी की सांद्रता पाँचवाँ भाग रह जाती है।",
  "t4.saline":"0.9 % सेलाइन (0.154 M) में नमक की मात्रा रक्त जितनी होती है। अस्पताल बनी-बनाई जीवाणुरहित थैलियाँ इस्तेमाल करते हैं; यह केवल गणना है।",
  "t4.acid":"केवल शिक्षक प्रदर्शन, चश्मा और दस्ताने पहनकर: हमेशा अम्ल को धीरे-धीरे पानी में डालिए, पानी को अम्ल में कभी नहीं। निकलने वाली ऊष्मा से घोल उबलकर छिटक सकता है।",
  "c.stock":"स्टॉक विलयन","c.final":"अंतिम विलयन","c.water":"पानी","c.aiw":"अम्ल पानी में","c.steam":"पानी उबलकर उड़ा","c.conc":"सांद्रता","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"बोर्ड पर: {M1} M {sol} के {V1} mL में पानी मिलाकर {V2} mL किया जाता है। नई सांद्रता क्या है?",
  "q2":"{m} g नमक ({f}, M = 58.5 g/मोल) घोलकर {V} mL विलयन बनाया जाता है। उसकी मोलरता क्या है?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} मोल","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"{M2} M का {V2} mL विलयन बनाने के लिए {M1} M स्टॉक विलयन के कितने mL चाहिए?",
  "s3b":"स्टॉक के {V1} mL लेकर पानी मिलाकर {V2} mL कीजिए।",
  "q4":"{M1} M चीनी विलयन के {V1} mL में कितना पानी मिलाएँ कि वह {M2} M हो जाए?",
  "s4c":"मिलाने वाला पानी = {V2} − {V1} = {W} mL","a4":"{W} mL पानी",
  "p.cu":"इस रूप में भी",
  "cu.1":"मोललता",
  "cu.2":"मोल अंश",
  "cu.3":"प्रति दस लाख भाग",
  "cu.4":"द्रव्यमान/आयतन %",
  "u.molal":"मोल/kg",
  "v.molal":"मोललता m (प्रति kg पानी)",
  "v.chi":"मोल अंश χ",
  "v.ppm":"प्रति दस लाख भाग (द्रव्यमान से)",
  "sb.4":"सोडियम फ्लोराइड",
  "ex.fluoride":"🚰 पीने के पानी में फ्लोराइड (पीपीएम)",
  "t4.fluoride":"जलकल विभाग दाँतों की रक्षा के लिए पीने के पानी में बहुत थोड़ा फ्लोराइड (कई देशों में लगभग 0.7–1 पीपीएम) मिलाते हैं। अधिक (1.5 पीपीएम से ऊपर, विश्व स्वास्थ्य संगठन की सीमा) से फ्लोरोसिस होता है, जो भारत के कुछ भागों में मिलता है। मात्रा केवल जलकल विभाग तय करता है।",
  "t5.0":"मोलरता M = {M} मोल प्रति लीटर विलयन। यह ताप के साथ थोड़ा बदलती है क्योंकि आयतन बदलता है; मोललता नहीं बदलती।",
  "t5.1":"मोललता m = विलेय के मोल प्रति kg विलायक: लगभग {mw} g पानी में {g} g {sol} से m = {m} मोल/kg। यह ताप से नहीं बदलती, इसलिए क्वथनांक और हिमांक के लिए उपयोग होती है।",
  "t5.2":"मोल अंश χ = विलेय के मोल ÷ कुल मोल = {x}; विलयन के सभी मोल अंशों का योग 1 होता है।",
  "t5.3":"प्रति दस लाख भाग = विलेय का द्रव्यमान ÷ विलयन का द्रव्यमान × 10⁶ = {pp} पीपीएम। यह बहुत कम मात्राओं के लिए है, जैसे पानी में फ्लोराइड या प्रदूषक (1 पीपीएम ≈ 1 mg प्रति लीटर)।",
  "t5.4":"द्रव्यमान/आयतन % = प्रति 100 mL विलयन में विलेय के ग्राम = {pc} %। द्रव्यमान % (w/w) विलयन का द्रव्यमान लेता है, और आयतन % (v/v) द्रवों के लिए है, जैसे हैंड सैनिटाइज़र में 70 % एथेनॉल।",
  "t6":"विलयनों के प्रकार: गैस में गैस (वायु), द्रव में गैस (सोडा पानी में CO₂), द्रव में द्रव (पानी में एथेनॉल), द्रव में ठोस (पानी में नमक या चीनी) और ठोस में ठोस (पीतल जैसी मिश्रधातु)। अधिक मात्रा वाला घटक विलायक है।",
  "s1m":"m = n ÷ पानी के kg: लगभग {mw} g पानी में {g} g विलेय → m = {m} मोल/kg",
  "s1x":"χ = n ÷ (n + n(पानी)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"पीपीएम = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (w/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"{W} kg पानी में {g} g ग्लूकोस (180 g/मोल) घोला गया। मोललता क्या है?",
  "q6":"एक मिश्रण में {e} g एथेनॉल (46 g/मोल) और {w} g पानी (18 g/मोल) है। एथेनॉल का मोल अंश क्या है?",
  "w.eth":"एथेनॉल",
  "w.wat":"पानी",
  "q7":"नल के पानी में प्रति लीटर {mg} mg फ्लोराइड है। {L} लीटर का नमूना जाँचा गया। फ्लोराइड को पीपीएम में बताइए।",
  "s7a":"{L} लीटर पानी ≈ {g} g",
  "q8":"हैंड सैनिटाइज़र में आयतन से {v} % एथेनॉल है। {V} mL की बोतल में कितना एथेनॉल है?"
 },
 te:{
   "sw.ex_ors":"ఓఆర్ఎస్ తయారీ, నీరు కోల్పోయిన పిల్లలకు ఇచ్చే పానీయం (పిల్లలు చాలా అనారోగ్యంగా ఉంటే డాక్టర్‌ను కలవండి).","sw.ex_juice":"గాఢమైన రసాన్ని నీటితో పలుచన చేయడం.","sw.ex_saline":"ఆసుపత్రి సెలైన్‌ను లెక్కించడం (ఆసుపత్రులు తయారుగా ఉన్న సంచులను వాడతాయి).","sw.ex_acid":"ఒక ఉపాధ్యాయుడు ప్రయోగశాల బలమైన ఆమ్లాన్ని పలుచన చేస్తారు (ఎప్పుడూ ఆమ్లాన్ని నీటిలో, ఎప్పుడూ నీటిని ఆమ్లంలో కాదు).","sw.ex_fluoride":"నీటి శుద్ధి కేంద్రాలు తాగునీటిలో కొంచెం ఫ్లోరైడ్ కలుపుతాయి.","sw.start":"మనం {m1} M గాఢత ఉన్న {sol} ద్రావణం {v1} mL (మిల్లీలీటర్లు) తో మొదలుపెట్టి, {v2} mL వరకు నీరు కలుపుతాం.","sw.idea":"<b>మొలారిటీ</b> (M) అంటే ప్రతి లీటరులో ఎన్ని మోల్‌లు (కణాల పెద్ద పొట్లాలు) కరిగి ఉన్నాయో. నీరు కలిపితే అవి కేవలం విస్తరిస్తాయి.","sw.amt":"{sol} పరిమాణం: {m1} M × {l} L = <b>{n} మోల్</b>, అంటే {g} g.","sw.dil":"{v2} mL లోకి విస్తరిస్తే: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} రెట్లు ఎక్కువ నీరు, కాబట్టి {f} రెట్లు పలుచన.","sw.less":"{v2} mL అనేది {v1} mL కంటే తక్కువ: నీరు కలిపి దాన్ని తగ్గించలేం. నీటిని మరిగించి ఆవిరి చేయాలి, అది దాన్ని <b>గాఢంగా</b> చేస్తుంది: {m2} M.","sw.same":"అదే ఘనపరిమాణం, కాబట్టి అదే గాఢత: {m2} M.","sw.fin":"చివరి ద్రావణంలో ప్రతి లీటరుకు {g} g {sol} ఉంటుంది ({pc}%).","sw.finTiny":"చివరి ద్రావణంలో ప్రతి లీటరుకు {g} g {sol} ఉంటుంది (0.001% కంటే తక్కువ: ఇంత చిన్న పరిమాణాలను పది లక్షలకు భాగాల్లో లెక్కిస్తారు).","sw.imp":"అది నీరు నిజంగా పట్టగలిగే దానికంటే ఎక్కువ, కాబట్టి నిజ జీవితంలో ఈ ఫలితం అసాధ్యం.","sw.orsEnd":"నిజమైన ఓఆర్ఎస్‌తో ఎప్పుడూ ప్యాకెట్‌పై ముద్రించిన నీటి పరిమాణాన్నే వాడు.","sw.try":"ప్రయత్నించు: చివరి ఘనపరిమాణాన్ని లాగి, చివరి ద్రావణం లేతగా మారడం చూడు.",
  "name":"మొలారిటీ, విలీనం",
  "fsub":"M = ఒక లీటరు ద్రావణంలో ద్రావితం మోల్‌లు; M₁V₁ = M₂V₂ లో రెండు వైపులా ఒకే ఘనపరిమాణ ప్రమాణం వాడండి",
  "idea":"ప్రతి లీటరు ద్రావణంలో ద్రావితం ఎన్ని మోల్‌లు ఉందో మొలారిటీ చెబుతుంది. నీరు కలిపితే ద్రావితం మోల్‌లు మారవు, ఘనపరిమాణం మాత్రమే మారుతుంది, కాబట్టి M₁ × V₁ = M₂ × V₂.",
  "p.M1":"మూల ద్రావణ గాఢత M₁","p.V1":"మూల ద్రావణ ఘనపరిమాణం V₁","p.V2":"చివరి ఘనపరిమాణం V₂",
  "ex.ors":"🩺 అనారోగ్య పిల్లలకు ఓఆర్ఎస్","ex.juice":"🧃 జ్యూస్ గాఢ ద్రవాన్ని పలుచన చేయడం","ex.saline":"🏥 0.9 % సెలైన్ డ్రిప్","ex.acid":"🧪 ప్రయోగశాలలో ఆమ్లాన్ని విలీనం చేయడం (ఉపాధ్యాయ ప్రదర్శన)",
  "u.mol":"మోల్","sb.0":"గ్లూకోజ్","sb.1":"చక్కెర (సుక్రోజ్)","sb.2":"ఉప్పు (సోడియం క్లోరైడ్)","sb.3":"హైడ్రోక్లోరిక్ ఆమ్లం",
  "v.sol":"ద్రావితం","v.n":"ద్రావితం n = M₁ × V₁","v.M2":"కొత్త గాఢత M₂","v.add":"కలిపిన నీరు V₂ − V₁","v.fac":"విలీన కారకం V₂ ÷ V₁","v.pc":"చివరి ద్రావణ గాఢత",
  "t1":"ద్రావితం మోల్‌లు: n = M₁ × V₁ = {M1} M × {V1L} L = {n} మోల్ ({g} g {sol}).",
  "t2d":"నీరు కలిపి {V2} mL చేయండి: అవే {n} మోల్‌లు విస్తరిస్తాయి, కాబట్టి M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} రెట్లు పలుచన).",
  "t2c":"V₂, V₁ కంటే చిన్నది: చిన్న ఘనపరిమాణానికి విలీనం చేయలేము. నీటిని మరిగించి ఆవిరి చేయాలి, దాంతో ద్రావణం గాఢమవుతుంది: M₂ = {M2} M.",
  "t2s":"అదే ఘనపరిమాణం, అదే గాఢత: M₂ = {M2} M.",
  "t3":"అడగండి: V₁ అంత నీరు కలిపితే ద్రావణం సగం గాఢత అవుతుందా? (అవును: V₂ = 2 × V₁.) ఇక్కడ చివరి ద్రావణం {pc} % ({gL} g ప్రతి లీటరుకు).",
  "t4.ors":"ఒక ఓఆర్ఎస్ ప్యాకెట్ సరిగ్గా 1 లీటరు శుభ్రమైన నీటికే తయారైంది. తక్కువ నీటిలో కలిపితే ద్రావణం మరీ గాఢమై నిర్జలీకరణం పెరగవచ్చు: ప్యాకెట్‌పై రాసిన ఘనపరిమాణమే వాడండి.",
  "t4.juice":"\"1 భాగం గాఢ ద్రవం + 4 భాగాల నీరు\" అంటే V₂ = 5 × V₁, కాబట్టి చక్కెర గాఢత ఐదో వంతుకు తగ్గుతుంది.",
  "t4.saline":"0.9 % సెలైన్ (0.154 M) లో ఉప్పు స్థాయి రక్తంలో ఉన్నంతే. ఆసుపత్రులు సిద్ధంగా ఉన్న క్రిమిరహిత సంచులు వాడతాయి; ఇది కేవలం లెక్క మాత్రమే.",
  "t4.acid":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే, కళ్లద్దాలు, చేతి తొడుగులతో: ఎప్పుడూ ఆమ్లాన్ని నెమ్మదిగా నీటిలో కలపండి, నీటిని ఆమ్లంలో ఎప్పుడూ కాదు. విడుదలయ్యే ఉష్ణం వల్ల ద్రావణం మరిగి చిమ్మవచ్చు.",
  "c.stock":"మూల ద్రావణం","c.final":"చివరి ద్రావణం","c.water":"నీరు","c.aiw":"ఆమ్లం నీటిలోకి","c.steam":"నీరు ఆవిరైంది","c.conc":"గాఢత","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"బోర్డుపై: {M1} M {sol} {V1} mL కు నీరు కలిపి {V2} mL చేశారు. కొత్త గాఢత ఎంత?",
  "q2":"{m} g ఉప్పు ({f}, M = 58.5 g/మోల్) కరిగించి {V} mL ద్రావణం తయారు చేశారు. దాని మొలారిటీ ఎంత?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} మోల్","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"{M2} M ద్రావణం {V2} mL తయారు చేయడానికి {M1} M మూల ద్రావణం ఎన్ని mL కావాలి?",
  "s3b":"మూల ద్రావణం {V1} mL తీసుకుని నీరు కలిపి {V2} mL చేయండి.",
  "q4":"{M1} M చక్కెర ద్రావణం {V1} mL ను {M2} M చేయాలంటే ఎంత నీరు కలపాలి?",
  "s4c":"కలపాల్సిన నీరు = {V2} − {V1} = {W} mL","a4":"{W} mL నీరు",
  "p.cu":"ఇలా కూడా చూపు",
  "cu.1":"మొలాలిటీ",
  "cu.2":"మోల్ భిన్నం",
  "cu.3":"మిలియన్‌కు భాగాలు",
  "cu.4":"ద్రవ్యరాశి/ఘనపరిమాణ %",
  "u.molal":"మోల్/kg",
  "v.molal":"మొలాలిటీ m (ప్రతి kg నీటికి)",
  "v.chi":"మోల్ భిన్నం χ",
  "v.ppm":"మిలియన్‌కు భాగాలు (ద్రవ్యరాశి)",
  "sb.4":"సోడియం ఫ్లోరైడ్",
  "ex.fluoride":"🚰 తాగునీటిలో ఫ్లోరైడ్ (పీపీఎం)",
  "t4.fluoride":"నీటి సరఫరా సంస్థలు దంతాల రక్షణకు తాగునీటిలో చాలా కొద్దిగా ఫ్లోరైడ్ (చాలా దేశాల్లో సుమారు 0.7–1 పీపీఎం) కలుపుతాయి. ఎక్కువైతే (1.5 పీపీఎం పైగా, ప్రపంచ ఆరోగ్య సంస్థ పరిమితి) ఫ్లోరోసిస్ వస్తుంది; ఇది భారతదేశంలోని కొన్ని ప్రాంతాల్లో కనిపిస్తుంది. మోతాదు నీటి సరఫరా సంస్థ మాత్రమే నిర్ణయిస్తుంది.",
  "t5.0":"మొలారిటీ M = లీటరు ద్రావణంలో {M} మోల్. ఘనపరిమాణం మారుతుంది కాబట్టి ఇది ఉష్ణోగ్రతతో కొద్దిగా మారుతుంది; మొలాలిటీ మారదు.",
  "t5.1":"మొలాలిటీ m = ఒక kg ద్రావణిలో ద్రావిత మోల్‌లు: సుమారు {mw} g నీటిలో {g} g {sol} అయితే m = {m} మోల్/kg. ఇది ఉష్ణోగ్రతతో మారదు, అందుకే బాష్పీభవన, ఘనీభవన స్థానాలకు వాడతారు.",
  "t5.2":"మోల్ భిన్నం χ = ద్రావిత మోల్‌లు ÷ మొత్తం మోల్‌లు = {x}; ద్రావణంలోని అన్ని మోల్ భిన్నాల మొత్తం 1.",
  "t5.3":"మిలియన్‌కు భాగాలు = ద్రావిత ద్రవ్యరాశి ÷ ద్రావణ ద్రవ్యరాశి × 10⁶ = {pp} పీపీఎం. నీటిలో ఫ్లోరైడ్, కాలుష్యకాలు వంటి చాలా చిన్న మొత్తాలకు వాడతారు (1 పీపీఎం ≈ లీటరుకు 1 mg).",
  "t5.4":"ద్రవ్యరాశి/ఘనపరిమాణ % = 100 mL ద్రావణంలో ద్రావిత గ్రాములు = {pc} %. ద్రవ్యరాశి % (w/w) ద్రావణ ద్రవ్యరాశిని వాడుతుంది; ఘనపరిమాణ % (v/v) ద్రవాలకు, హ్యాండ్ శానిటైజర్‌లో 70 % ఇథనాల్ లాగా.",
  "t6":"ద్రావణాల రకాలు: వాయువులో వాయువు (గాలి), ద్రవంలో వాయువు (సోడా నీటిలో CO₂), ద్రవంలో ద్రవం (నీటిలో ఇథనాల్), ద్రవంలో ఘనం (నీటిలో ఉప్పు లేదా చక్కెర), ఘనంలో ఘనం (ఇత్తడి వంటి మిశ్రమ లోహాలు). ఎక్కువ మొత్తంలో ఉన్న అంశం ద్రావణి.",
  "s1m":"m = n ÷ నీటి kg: సుమారు {mw} g నీటిలో {g} g ద్రావితం → m = {m} మోల్/kg",
  "s1x":"χ = n ÷ (n + n(నీరు)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"పీపీఎం = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (w/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"{W} kg నీటిలో {g} g గ్లూకోజ్ (180 g/మోల్) కరిగించారు. మొలాలిటీ ఎంత?",
  "q6":"ఒక మిశ్రమంలో {e} g ఇథనాల్ (46 g/మోల్), {w} g నీరు (18 g/మోల్) ఉన్నాయి. ఇథనాల్ మోల్ భిన్నం ఎంత?",
  "w.eth":"ఇథనాల్",
  "w.wat":"నీరు",
  "q7":"కుళాయి నీటిలో లీటరుకు {mg} mg ఫ్లోరైడ్ ఉంది. {L} లీటర్ల నమూనా పరీక్షించారు. ఫ్లోరైడ్‌ను పీపీఎం లో చెప్పండి.",
  "s7a":"{L} లీటర్ల నీరు ≈ {g} g",
  "q8":"హ్యాండ్ శానిటైజర్‌లో ఘనపరిమాణం ప్రకారం {v} % ఇథనాల్ ఉంది. {V} mL సీసాలో ఎంత ఇథనాల్ ఉంది?"
 },
 ta:{
   "sw.ex_ors":"ஓஆர்எஸ் தயாரித்தல், நீர் இழந்த குழந்தைக்கான பானம் (குழந்தை மிகவும் நோயுற்றிருந்தால் மருத்துவரைப் பாருங்கள்).","sw.ex_juice":"அடர்ப் பழச்சாற்றை நீரால் நீர்த்தல்.","sw.ex_saline":"மருத்துவமனை உப்புக் கரைசலைக் கணக்கிடுதல் (மருத்துவமனைகள் தயாரான பைகளைப் பயன்படுத்துகின்றன).","sw.ex_acid":"ஒரு ஆசிரியர் ஆய்வக வலிமையான அமிலத்தை நீர்த்துகிறார் (எப்போதும் அமிலத்தை நீரில், ஒருபோதும் நீரை அமிலத்தில் அல்ல).","sw.ex_fluoride":"நீர் நிலையங்கள் குடிநீரில் சிறிதளவு ஃபுளூரைடு சேர்க்கின்றன.","sw.start":"நாம் {m1} M செறிவுள்ள {sol} கரைசல் {v1} mL (மில்லிலிட்டர்) அளவுடன் தொடங்கி, {v2} mL வரை நீர் சேர்க்கிறோம்.","sw.idea":"<b>மோலாரிட்டி</b> (M) என்பது ஒவ்வொரு லிட்டரிலும் எத்தனை மோல் (துகள்களின் பெரிய பொதிகள்) கரைந்துள்ளன என்பது. நீர் சேர்த்தால் அவை பரவுகின்றன, அவ்வளவே.","sw.amt":"{sol} அளவு: {m1} M × {l} L = <b>{n} மோல்</b>, அதாவது {g} g.","sw.dil":"{v2} mL அளவுக்குப் பரப்பினால்: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} மடங்கு அதிக நீர், எனவே {f} மடங்கு நீர்த்தது.","sw.less":"{v2} mL என்பது {v1} mL அளவை விடக் குறைவு: நீர் சேர்த்து அதைக் குறைக்க முடியாது. நீரைக் கொதிக்க வைத்து ஆவியாக்க வேண்டும், அது கரைசலை <b>அடர்த்தியாக்கும்</b>: {m2} M.","sw.same":"அதே கனஅளவு, எனவே அதே செறிவு: {m2} M.","sw.fin":"இறுதிக் கரைசலின் ஒவ்வொரு லிட்டரிலும் {g} g {sol} உள்ளது ({pc}%).","sw.finTiny":"இறுதிக் கரைசலின் ஒவ்வொரு லிட்டரிலும் {g} g {sol} உள்ளது (0.001% அளவை விடக் குறைவு: இவ்வளவு சிறிய அளவுகள் பத்து லட்சத்தில் பங்குகளாக எண்ணப்படுகின்றன).","sw.imp":"அது நீர் உண்மையில் தாங்கக்கூடியதை விட அதிகம், எனவே நிஜ வாழ்க்கையில் இந்த முடிவு சாத்தியமில்லை.","sw.orsEnd":"உண்மையான ஓஆர்எஸ் உடன் எப்போதும் பொட்டலத்தில் அச்சிட்ட நீர் அளவையே பயன்படுத்து.","sw.try":"செய்து பார்: இறுதிக் கனஅளவை இழுத்து, இறுதிக் கரைசல் வெளிறுவதைப் பார்.",
  "name":"மோலாரிட்டி, நீர்த்தல்",
  "fsub":"M = ஒரு லிட்டர் கரைசலில் உள்ள கரைபொருளின் மோல்கள்; M₁V₁ = M₂V₂ இல் இருபுறமும் ஒரே கனஅளவு அலகு",
  "idea":"ஒவ்வொரு லிட்டர் கரைசலிலும் கரைபொருள் எத்தனை மோல் உள்ளது என்பதை மோலாரிட்டி கூறுகிறது. நீர் சேர்த்தால் கரைபொருளின் மோல்கள் மாறாது, கனஅளவு மட்டுமே மாறும், எனவே M₁ × V₁ = M₂ × V₂.",
  "p.M1":"மூலக் கரைசல் செறிவு M₁","p.V1":"மூலக் கரைசல் கனஅளவு V₁","p.V2":"இறுதிக் கனஅளவு V₂",
  "ex.ors":"🩺 நோயுற்ற குழந்தைக்கு ஓஆர்எஸ்","ex.juice":"🧃 செறிவூட்டிய பழச்சாற்றை நீர்த்தல்","ex.saline":"🏥 0.9 % சலைன் டிரிப்","ex.acid":"🧪 ஆய்வக அமிலம் நீர்த்தல் (ஆசிரியர் செய்துகாட்டல்)",
  "u.mol":"மோல்","sb.0":"குளுக்கோஸ்","sb.1":"சர்க்கரை (சுக்ரோஸ்)","sb.2":"உப்பு (சோடியம் குளோரைடு)","sb.3":"ஹைட்ரோகுளோரிக் அமிலம்",
  "v.sol":"கரைபொருள்","v.n":"கரைபொருள் n = M₁ × V₁","v.M2":"புதிய செறிவு M₂","v.add":"சேர்த்த நீர் V₂ − V₁","v.fac":"நீர்த்தல் காரணி V₂ ÷ V₁","v.pc":"இறுதிக் கரைசலின் செறிவு",
  "t1":"கரைபொருளின் மோல்கள்: n = M₁ × V₁ = {M1} M × {V1L} L = {n} மோல் ({g} g {sol}).",
  "t2d":"நீர் சேர்த்து {V2} mL ஆக்குங்கள்: அதே {n} மோல் பரவுகிறது, எனவே M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} மடங்கு நீர்த்தது).",
  "t2c":"V₂, V₁ ஐ விடச் சிறியது: சிறிய கனஅளவுக்கு நீர்த்த முடியாது. நீரைக் கொதிக்கவைத்து ஆவியாக்க வேண்டும், அது கரைசலை அடர்த்தியாக்கும்: M₂ = {M2} M.",
  "t2s":"அதே கனஅளவு, அதே செறிவு: M₂ = {M2} M.",
  "t3":"கேளுங்கள்: V₁ அளவு நீர் சேர்த்தால் கரைசல் பாதி செறிவாகுமா? (ஆம்: V₂ = 2 × V₁.) இங்கு இறுதிக் கரைசல் {pc} % ({gL} g ஒரு லிட்டருக்கு).",
  "t4.ors":"ஒரு ஓஆர்எஸ் பொட்டலம் சரியாக 1 லிட்டர் சுத்தமான நீருக்கு மட்டுமே. குறைந்த நீரில் கலந்தால் மிகவும் செறிவாகி நீரிழப்பை அதிகரிக்கலாம்: பொட்டலத்தில் அச்சிட்ட அளவையே பயன்படுத்துங்கள்.",
  "t4.juice":"\"1 பங்கு செறிவு + 4 பங்கு நீர்\" என்றால் V₂ = 5 × V₁, எனவே சர்க்கரைச் செறிவு ஐந்தில் ஒரு பங்காகக் குறைகிறது.",
  "t4.saline":"0.9 % சலைன் (0.154 M) இரத்தத்தில் உள்ள உப்பு அளவுக்குச் சமம். மருத்துவமனைகள் தயாரான கிருமிநீக்கப்பட்ட பைகளைப் பயன்படுத்துகின்றன; இது ஒரு கணக்கீடு மட்டுமே.",
  "t4.acid":"ஆசிரியர் செய்துகாட்டல் மட்டும், கண்ணாடி, கையுறையுடன்: எப்போதும் அமிலத்தை மெதுவாக நீரில் சேர்க்கவும், நீரை அமிலத்தில் ஒருபோதும் சேர்க்காதீர்கள். வெளியாகும் வெப்பத்தால் கரைசல் கொதித்துத் தெறிக்கலாம்.",
  "c.stock":"மூலக் கரைசல்","c.final":"இறுதிக் கரைசல்","c.water":"நீர்","c.aiw":"அமிலம் நீரில்","c.steam":"நீர் ஆவியானது","c.conc":"செறிவு","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"பலகையில்: {M1} M {sol} {V1} mL உடன் நீர் சேர்த்து {V2} mL ஆக்கப்படுகிறது. புதிய செறிவு என்ன?",
  "q2":"{m} g உப்பு ({f}, M = 58.5 g/மோல்) கரைத்து {V} mL கரைசல் தயாரிக்கப்படுகிறது. அதன் மோலாரிட்டி என்ன?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} மோல்","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"{M2} M கரைசல் {V2} mL தயாரிக்க {M1} M மூலக் கரைசல் எத்தனை mL தேவை?",
  "s3b":"மூலக் கரைசல் {V1} mL எடுத்து நீர் சேர்த்து {V2} mL ஆக்குங்கள்.",
  "q4":"{M1} M சர்க்கரைக் கரைசல் {V1} mL ஐ {M2} M ஆக்க எவ்வளவு நீர் சேர்க்க வேண்டும்?",
  "s4c":"சேர்க்க வேண்டிய நீர் = {V2} − {V1} = {W} mL","a4":"{W} mL நீர்",
  "p.cu":"இப்படியும் காட்டு",
  "cu.1":"மோலாலிட்டி",
  "cu.2":"மோல் பின்னம்",
  "cu.3":"மில்லியனுக்கு பகுதிகள்",
  "cu.4":"நிறை/கனஅளவு %",
  "u.molal":"மோல்/kg",
  "v.molal":"மோலாலிட்டி m (ஒரு kg நீருக்கு)",
  "v.chi":"மோல் பின்னம் χ",
  "v.ppm":"மில்லியனுக்கு பகுதிகள் (நிறைப்படி)",
  "sb.4":"சோடியம் ஃபுளூரைடு",
  "ex.fluoride":"🚰 குடிநீரில் ஃபுளூரைடு (பிபிஎம்)",
  "t4.fluoride":"குடிநீர் வாரியங்கள் பற்களைக் காக்கக் குடிநீரில் மிகச் சிறிதளவு ஃபுளூரைடு (பல நாடுகளில் சுமார் 0.7–1 பிபிஎம்) சேர்க்கின்றன. அதிகமானால் (1.5 பிபிஎம் க்கு மேல், உலக சுகாதார நிறுவன வரம்பு) ஃபுளூரோசிஸ் வருகிறது; இது இந்தியாவின் சில பகுதிகளில் காணப்படுகிறது. அளவைக் குடிநீர் வாரியமே தீர்மானிக்கிறது.",
  "t5.0":"மோலாரிட்டி M = ஒரு லிட்டர் கரைசலில் {M} மோல். கனஅளவு மாறுவதால் இது வெப்பநிலையுடன் சிறிது மாறும்; மோலாலிட்டி மாறாது.",
  "t5.1":"மோலாலிட்டி m = ஒரு kg கரைப்பானில் உள்ள கரைபொருள் மோல்கள்: சுமார் {mw} g நீரில் {g} g {sol} எனில் m = {m} மோல்/kg. இது வெப்பநிலையுடன் மாறாது; எனவே கொதிநிலை, உறைநிலைக்குப் பயன்படுகிறது.",
  "t5.2":"மோல் பின்னம் χ = கரைபொருள் மோல்கள் ÷ மொத்த மோல்கள் = {x}; கரைசலின் எல்லா மோல் பின்னங்களின் கூட்டுத்தொகை 1.",
  "t5.3":"மில்லியனுக்கு பகுதிகள் = கரைபொருள் நிறை ÷ கரைசல் நிறை × 10⁶ = {pp} பிபிஎம். நீரில் ஃபுளூரைடு, மாசுபடுத்திகள் போன்ற மிகச் சிறிய அளவுகளுக்குப் பயன்படுகிறது (1 பிபிஎம் ≈ லிட்டருக்கு 1 mg).",
  "t5.4":"நிறை/கனஅளவு % = 100 mL கரைசலில் கரைபொருளின் கிராம்கள் = {pc} %. நிறை % (w/w) கரைசலின் நிறையைப் பயன்படுத்துகிறது; கனஅளவு % (v/v) நீர்மங்களுக்கு, கை சுத்திகரிப்பானில் 70 % எத்தனால் போல.",
  "t6":"கரைசல் வகைகள்: வாயுவில் வாயு (காற்று), நீர்மத்தில் வாயு (சோடா நீரில் CO₂), நீர்மத்தில் நீர்மம் (நீரில் எத்தனால்), நீர்மத்தில் திண்மம் (நீரில் உப்பு அல்லது சர்க்கரை), திண்மத்தில் திண்மம் (பித்தளை போன்ற உலோகக் கலவைகள்). அதிக அளவில் உள்ள கூறு கரைப்பான்.",
  "s1m":"m = n ÷ நீரின் kg: சுமார் {mw} g நீரில் {g} g கரைபொருள் → m = {m} மோல்/kg",
  "s1x":"χ = n ÷ (n + n(நீர்)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"பிபிஎம் = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (w/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"{W} kg நீரில் {g} g குளுக்கோஸ் (180 g/மோல்) கரைக்கப்படுகிறது. மோலாலிட்டி என்ன?",
  "q6":"ஒரு கலவையில் {e} g எத்தனால் (46 g/மோல்), {w} g நீர் (18 g/மோல்) உள்ளன. எத்தனாலின் மோல் பின்னம் என்ன?",
  "w.eth":"எத்தனால்",
  "w.wat":"நீர்",
  "q7":"குழாய் நீரில் லிட்டருக்கு {mg} mg ஃபுளூரைடு உள்ளது. {L} லிட்டர் மாதிரி சோதிக்கப்படுகிறது. ஃபுளூரைடு அளவை பிபிஎம் இல் கூறுக.",
  "s7a":"{L} லிட்டர் நீர் ≈ {g} g",
  "q8":"கை சுத்திகரிப்பானில் கனஅளவுப்படி {v} % எத்தனால் உள்ளது. {V} mL புட்டியில் எவ்வளவு எத்தனால் உள்ளது?"
 },
 kn:{
   "sw.ex_ors":"ಒಆರ್‌ಎಸ್ ತಯಾರಿಸುವುದು, ನೀರು ಕಳೆದುಕೊಂಡ ಮಗುವಿಗೆ ಕೊಡುವ ಪಾನೀಯ (ಮಗು ತುಂಬಾ ಅಸ್ವಸ್ಥವಾಗಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ).","sw.ex_juice":"ಗಾಢ ಹಣ್ಣಿನ ರಸವನ್ನು ನೀರಿನಿಂದ ತೆಳು ಮಾಡುವುದು.","sw.ex_saline":"ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್ ಲೆಕ್ಕ ಹಾಕುವುದು (ಆಸ್ಪತ್ರೆಗಳು ಸಿದ್ಧ ಚೀಲಗಳನ್ನು ಬಳಸುತ್ತವೆ).","sw.ex_acid":"ಒಬ್ಬ ಶಿಕ್ಷಕರು ಪ್ರಯೋಗಾಲಯದ ಪ್ರಬಲ ಆಮ್ಲವನ್ನು ತೆಳು ಮಾಡುತ್ತಾರೆ (ಯಾವಾಗಲೂ ಆಮ್ಲವನ್ನು ನೀರಿಗೆ, ಎಂದಿಗೂ ನೀರನ್ನು ಆಮ್ಲಕ್ಕೆ ಅಲ್ಲ).","sw.ex_fluoride":"ನೀರು ಶುದ್ಧೀಕರಣ ಘಟಕಗಳು ಕುಡಿಯುವ ನೀರಿಗೆ ಸ್ವಲ್ಪ ಫ್ಲೋರೈಡ್ ಸೇರಿಸುತ್ತವೆ.","sw.start":"ನಾವು {m1} M ಸಾಂದ್ರತೆಯ {sol} ದ್ರಾವಣದ {v1} mL (ಮಿಲಿಲೀಟರ್) ಪ್ರಮಾಣದೊಂದಿಗೆ ಶುರುಮಾಡಿ, {v2} mL ಆಗುವವರೆಗೆ ನೀರು ಸೇರಿಸುತ್ತೇವೆ.","sw.idea":"<b>ಮೋಲಾರಿಟಿ</b> (M) ಎಂದರೆ ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ ಎಷ್ಟು ಮೋಲ್‌ಗಳು (ಕಣಗಳ ದೊಡ್ಡ ಪೊಟ್ಟಣಗಳು) ಕರಗಿವೆ ಎಂಬುದು. ನೀರು ಸೇರಿಸಿದರೆ ಅವು ಕೇವಲ ಹರಡುತ್ತವೆ.","sw.amt":"{sol} ಪ್ರಮಾಣ: {m1} M × {l} L = <b>{n} ಮೋಲ್</b>, ಅಂದರೆ {g} g.","sw.dil":"{v2} mL ಘನಫಲಕ್ಕೆ ಹರಡಿದರೆ: {m1} × {v1} ÷ {v2} = <b>{m2} M</b>, {f} ಪಟ್ಟು ಹೆಚ್ಚು ನೀರು, ಆದ್ದರಿಂದ {f} ಪಟ್ಟು ತೆಳು.","sw.less":"{v2} mL ಎಂಬುದು {v1} mL ಅಳತೆಗಿಂತ ಕಡಿಮೆ: ನೀರು ಸೇರಿಸಿ ಅದನ್ನು ಕಡಿಮೆ ಮಾಡಲಾಗದು. ನೀರನ್ನು ಕುದಿಸಿ ಆವಿಯಾಗಿಸಬೇಕು, ಅದು ದ್ರಾವಣವನ್ನು <b>ಗಾಢ</b>ಗೊಳಿಸುತ್ತದೆ: {m2} M.","sw.same":"ಅದೇ ಘನಫಲ, ಆದ್ದರಿಂದ ಅದೇ ಸಾಂದ್ರತೆ: {m2} M.","sw.fin":"ಅಂತಿಮ ದ್ರಾವಣದ ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ {g} g {sol} ಇದೆ ({pc}%).","sw.finTiny":"ಅಂತಿಮ ದ್ರಾವಣದ ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ {g} g {sol} ಇದೆ (0.001% ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆ: ಇಷ್ಟು ಚಿಕ್ಕ ಪ್ರಮಾಣಗಳನ್ನು ಹತ್ತು ಲಕ್ಷದಲ್ಲಿ ಭಾಗಗಳಾಗಿ ಎಣಿಸುತ್ತಾರೆ).","sw.imp":"ಅದು ನೀರು ನಿಜವಾಗಿ ಹಿಡಿದಿಡಬಲ್ಲದಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ನಿಜ ಜೀವನದಲ್ಲಿ ಈ ಫಲಿತಾಂಶ ಅಸಾಧ್ಯ.","sw.orsEnd":"ನಿಜವಾದ ಒಆರ್‌ಎಸ್‌ನೊಂದಿಗೆ ಯಾವಾಗಲೂ ಪೊಟ್ಟಣದ ಮೇಲೆ ಮುದ್ರಿಸಿದ ನೀರಿನ ಪ್ರಮಾಣವನ್ನೇ ಬಳಸು.","sw.try":"ಮಾಡಿ ನೋಡು: ಅಂತಿಮ ಘನಫಲ ಎಳೆದು, ಅಂತಿಮ ದ್ರಾವಣ ತಿಳಿಯಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಮೋಲಾರಿಟಿ ಮತ್ತು ದುರ್ಬಲಗೊಳಿಸುವಿಕೆ",
  "fsub":"M = ಒಂದು ಲೀಟರ್ ದ್ರಾವಣದಲ್ಲಿರುವ ದ್ರಾವ್ಯದ ಮೋಲ್‌ಗಳು; M₁V₁ = M₂V₂ ನಲ್ಲಿ ಎರಡೂ ಕಡೆ ಒಂದೇ ಗಾತ್ರದ ಏಕಮಾನ",
  "idea":"ಪ್ರತಿ ಲೀಟರ್ ದ್ರಾವಣದಲ್ಲಿ ದ್ರಾವ್ಯದ ಎಷ್ಟು ಮೋಲ್‌ಗಳಿವೆ ಎಂದು ಮೋಲಾರಿಟಿ ಹೇಳುತ್ತದೆ. ನೀರು ಸೇರಿಸಿದರೆ ದ್ರಾವ್ಯದ ಮೋಲ್‌ಗಳು ಬದಲಾಗುವುದಿಲ್ಲ, ಗಾತ್ರ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ M₁ × V₁ = M₂ × V₂.",
  "p.M1":"ಮೂಲ ದ್ರಾವಣದ ಸಾರತೆ M₁","p.V1":"ಮೂಲ ದ್ರಾವಣದ ಗಾತ್ರ V₁","p.V2":"ಅಂತಿಮ ಗಾತ್ರ V₂",
  "ex.ors":"🩺 ಅನಾರೋಗ್ಯದ ಮಗುವಿಗೆ ಒಆರ್‌ಎಸ್","ex.juice":"🧃 ಸಾರೀಕೃತ ಜ್ಯೂಸ್ ದುರ್ಬಲಗೊಳಿಸುವುದು","ex.saline":"🏥 0.9 % ಸಲೈನ್ ಡ್ರಿಪ್","ex.acid":"🧪 ಪ್ರಯೋಗಾಲಯ ಆಮ್ಲ ದುರ್ಬಲಗೊಳಿಸುವುದು (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)",
  "u.mol":"ಮೋಲ್","sb.0":"ಗ್ಲೂಕೋಸ್","sb.1":"ಸಕ್ಕರೆ (ಸುಕ್ರೋಸ್)","sb.2":"ಉಪ್ಪು (ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್)","sb.3":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ",
  "v.sol":"ದ್ರಾವ್ಯ","v.n":"ದ್ರಾವ್ಯ n = M₁ × V₁","v.M2":"ಹೊಸ ಸಾರತೆ M₂","v.add":"ಸೇರಿಸಿದ ನೀರು V₂ − V₁","v.fac":"ದುರ್ಬಲಗೊಳಿಸುವ ಅಂಶ V₂ ÷ V₁","v.pc":"ಅಂತಿಮ ದ್ರಾವಣದ ಸಾರತೆ",
  "t1":"ದ್ರಾವ್ಯದ ಮೋಲ್‌ಗಳು: n = M₁ × V₁ = {M1} M × {V1L} L = {n} ಮೋಲ್ ({g} g {sol}).",
  "t2d":"ನೀರು ಸೇರಿಸಿ {V2} mL ಮಾಡಿ: ಅದೇ {n} ಮೋಲ್ ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ M₂ = {M1} × {V1} ÷ {V2} = {M2} M ({f} ಪಟ್ಟು ದುರ್ಬಲ).",
  "t2c":"V₂, V₁ ಗಿಂತ ಚಿಕ್ಕದು: ಚಿಕ್ಕ ಗಾತ್ರಕ್ಕೆ ದುರ್ಬಲಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀರನ್ನು ಕುದಿಸಿ ಆವಿಯಾಗಿಸಬೇಕು, ಅದರಿಂದ ದ್ರಾವಣ ಸಾರವಾಗುತ್ತದೆ: M₂ = {M2} M.",
  "t2s":"ಅದೇ ಗಾತ್ರ, ಅದೇ ಸಾರತೆ: M₂ = {M2} M.",
  "t3":"ಕೇಳಿ: V₁ ನಷ್ಟು ನೀರು ಸೇರಿಸಿದರೆ ದ್ರಾವಣ ಅರ್ಧ ಸಾರವಾಗುತ್ತದೆಯೇ? (ಹೌದು: V₂ = 2 × V₁.) ಇಲ್ಲಿ ಅಂತಿಮ ದ್ರಾವಣ {pc} % ({gL} g ಪ್ರತಿ ಲೀಟರ್).",
  "t4.ors":"ಒಂದು ಒಆರ್‌ಎಸ್ ಪೊಟ್ಟಣ ಸರಿಯಾಗಿ 1 ಲೀಟರ್ ಶುದ್ಧ ನೀರಿಗೆ ಮಾತ್ರ. ಕಡಿಮೆ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿದರೆ ತುಂಬಾ ಸಾರವಾಗಿ ನಿರ್ಜಲೀಕರಣ ಹೆಚ್ಚಬಹುದು: ಪೊಟ್ಟಣದ ಮೇಲೆ ಬರೆದ ಗಾತ್ರವನ್ನೇ ಬಳಸಿ.",
  "t4.juice":"\"1 ಭಾಗ ಸಾರ + 4 ಭಾಗ ನೀರು\" ಎಂದರೆ V₂ = 5 × V₁, ಆದ್ದರಿಂದ ಸಕ್ಕರೆಯ ಸಾರತೆ ಐದನೇ ಒಂದು ಭಾಗಕ್ಕೆ ಇಳಿಯುತ್ತದೆ.",
  "t4.saline":"0.9 % ಸಲೈನ್ (0.154 M) ನಲ್ಲಿ ಉಪ್ಪಿನ ಮಟ್ಟ ರಕ್ತದಷ್ಟೇ. ಆಸ್ಪತ್ರೆಗಳು ಸಿದ್ಧ ಕ್ರಿಮಿರಹಿತ ಚೀಲಗಳನ್ನು ಬಳಸುತ್ತವೆ; ಇದು ಕೇವಲ ಲೆಕ್ಕಾಚಾರ.",
  "t4.acid":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ, ಕನ್ನಡಕ ಮತ್ತು ಕೈಗವಸು ಧರಿಸಿ: ಯಾವಾಗಲೂ ಆಮ್ಲವನ್ನು ನಿಧಾನವಾಗಿ ನೀರಿಗೆ ಸೇರಿಸಿ, ನೀರನ್ನು ಆಮ್ಲಕ್ಕೆ ಎಂದಿಗೂ ಅಲ್ಲ. ಬಿಡುಗಡೆಯಾಗುವ ಉಷ್ಣದಿಂದ ದ್ರಾವಣ ಕುದಿದು ಸಿಡಿಯಬಹುದು.",
  "c.stock":"ಮೂಲ ದ್ರಾವಣ","c.final":"ಅಂತಿಮ ದ್ರಾವಣ","c.water":"ನೀರು","c.aiw":"ಆಮ್ಲ ನೀರಿಗೆ","c.steam":"ನೀರು ಆವಿಯಾಯಿತು","c.conc":"ಸಾರತೆ","c.pc":"= {g} g/L = {p} %",
  "und.V1":"M₂ = {M2} M → V₁ = {V1} mL","und.V2":"M₂ = {M2} M → V₂ = {V2} mL",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {M1} M {sol} ನ {V1} mL ಗೆ ನೀರು ಸೇರಿಸಿ {V2} mL ಮಾಡಲಾಗಿದೆ. ಹೊಸ ಸಾರತೆ ಎಷ್ಟು?",
  "q2":"{m} g ಉಪ್ಪು ({f}, M = 58.5 g/ಮೋಲ್) ಕರಗಿಸಿ {V} mL ದ್ರಾವಣ ತಯಾರಿಸಲಾಗಿದೆ. ಅದರ ಮೋಲಾರಿಟಿ ಎಷ್ಟು?",
  "s2a":"n = m ÷ M = {m} ÷ 58.5 = {n} ಮೋಲ್","s2b":"V = {V} mL = {VL} L; M = n ÷ V = {n} ÷ {VL}",
  "q3":"{M2} M ದ್ರಾವಣ {V2} mL ತಯಾರಿಸಲು {M1} M ಮೂಲ ದ್ರಾವಣ ಎಷ್ಟು mL ಬೇಕು?",
  "s3b":"ಮೂಲ ದ್ರಾವಣ {V1} mL ತೆಗೆದುಕೊಂಡು ನೀರು ಸೇರಿಸಿ {V2} mL ಮಾಡಿ.",
  "q4":"{M1} M ಸಕ್ಕರೆ ದ್ರಾವಣದ {V1} mL ಅನ್ನು {M2} M ಮಾಡಲು ಎಷ್ಟು ನೀರು ಸೇರಿಸಬೇಕು?",
  "s4c":"ಸೇರಿಸಬೇಕಾದ ನೀರು = {V2} − {V1} = {W} mL","a4":"{W} mL ನೀರು",
  "p.cu":"ಹೀಗೂ ತೋರಿಸು",
  "cu.1":"ಮೊಲಾಲಿಟಿ",
  "cu.2":"ಮೋಲ್ ಭಿನ್ನರಾಶಿ",
  "cu.3":"ದಶಲಕ್ಷಕ್ಕೆ ಭಾಗಗಳು",
  "cu.4":"ದ್ರವ್ಯರಾಶಿ/ಗಾತ್ರ %",
  "u.molal":"ಮೋಲ್/kg",
  "v.molal":"ಮೊಲಾಲಿಟಿ m (ಪ್ರತಿ kg ನೀರಿಗೆ)",
  "v.chi":"ಮೋಲ್ ಭಿನ್ನರಾಶಿ χ",
  "v.ppm":"ದಶಲಕ್ಷಕ್ಕೆ ಭಾಗಗಳು (ದ್ರವ್ಯರಾಶಿ)",
  "sb.4":"ಸೋಡಿಯಂ ಫ್ಲೋರೈಡ್",
  "ex.fluoride":"🚰 ಕುಡಿಯುವ ನೀರಿನಲ್ಲಿ ಫ್ಲೋರೈಡ್ (ಪಿಪಿಎಂ)",
  "t4.fluoride":"ಜಲಮಂಡಳಿಗಳು ಹಲ್ಲುಗಳ ರಕ್ಷಣೆಗೆ ಕುಡಿಯುವ ನೀರಿಗೆ ಬಹಳ ಸ್ವಲ್ಪ ಫ್ಲೋರೈಡ್ (ಹಲವು ದೇಶಗಳಲ್ಲಿ ಸುಮಾರು 0.7–1 ಪಿಪಿಎಂ) ಸೇರಿಸುತ್ತವೆ. ಹೆಚ್ಚಾದರೆ (1.5 ಪಿಪಿಎಂ ಮೇಲೆ, ವಿಶ್ವ ಆರೋಗ್ಯ ಸಂಸ್ಥೆಯ ಮಿತಿ) ಫ್ಲೋರೋಸಿಸ್ ಬರುತ್ತದೆ; ಇದು ಭಾರತದ ಕೆಲವು ಭಾಗಗಳಲ್ಲಿ ಕಂಡುಬರುತ್ತದೆ. ಪ್ರಮಾಣವನ್ನು ಜಲಮಂಡಳಿ ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t5.0":"ಮೋಲಾರಿಟಿ M = ಒಂದು ಲೀಟರ್ ದ್ರಾವಣದಲ್ಲಿ {M} ಮೋಲ್. ಗಾತ್ರ ಬದಲಾಗುವುದರಿಂದ ಇದು ತಾಪದೊಂದಿಗೆ ಸ್ವಲ್ಪ ಬದಲಾಗುತ್ತದೆ; ಮೊಲಾಲಿಟಿ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t5.1":"ಮೊಲಾಲಿಟಿ m = ಒಂದು kg ದ್ರಾವಕದಲ್ಲಿನ ದ್ರಾವ್ಯದ ಮೋಲ್‌ಗಳು: ಸುಮಾರು {mw} g ನೀರಿನಲ್ಲಿ {g} g {sol} ಆದರೆ m = {m} ಮೋಲ್/kg. ಇದು ತಾಪದೊಂದಿಗೆ ಬದಲಾಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಕುದಿಬಿಂದು, ಘನೀಭವನ ಬಿಂದುಗಳಿಗೆ ಬಳಸುತ್ತಾರೆ.",
  "t5.2":"ಮೋಲ್ ಭಿನ್ನರಾಶಿ χ = ದ್ರಾವ್ಯದ ಮೋಲ್‌ಗಳು ÷ ಒಟ್ಟು ಮೋಲ್‌ಗಳು = {x}; ದ್ರಾವಣದ ಎಲ್ಲಾ ಮೋಲ್ ಭಿನ್ನರಾಶಿಗಳ ಮೊತ್ತ 1.",
  "t5.3":"ದಶಲಕ್ಷಕ್ಕೆ ಭಾಗಗಳು = ದ್ರಾವ್ಯದ ದ್ರವ್ಯರಾಶಿ ÷ ದ್ರಾವಣದ ದ್ರವ್ಯರಾಶಿ × 10⁶ = {pp} ಪಿಪಿಎಂ. ನೀರಿನಲ್ಲಿ ಫ್ಲೋರೈಡ್, ಮಾಲಿನ್ಯಕಾರಕಗಳಂಥ ಬಹಳ ಸಣ್ಣ ಪ್ರಮಾಣಗಳಿಗೆ ಬಳಸುತ್ತಾರೆ (1 ಪಿಪಿಎಂ ≈ ಲೀಟರ್‌ಗೆ 1 mg).",
  "t5.4":"ದ್ರವ್ಯರಾಶಿ/ಗಾತ್ರ % = 100 mL ದ್ರಾವಣದಲ್ಲಿ ದ್ರಾವ್ಯದ ಗ್ರಾಂಗಳು = {pc} %. ದ್ರವ್ಯರಾಶಿ % (w/w) ದ್ರಾವಣದ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಬಳಸುತ್ತದೆ; ಗಾತ್ರ % (v/v) ದ್ರವಗಳಿಗೆ, ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ 70 % ಎಥನಾಲ್‌ನಂತೆ.",
  "t6":"ದ್ರಾವಣಗಳ ಬಗೆಗಳು: ಅನಿಲದಲ್ಲಿ ಅನಿಲ (ಗಾಳಿ), ದ್ರವದಲ್ಲಿ ಅನಿಲ (ಸೋಡಾ ನೀರಿನಲ್ಲಿ CO₂), ದ್ರವದಲ್ಲಿ ದ್ರವ (ನೀರಿನಲ್ಲಿ ಎಥನಾಲ್), ದ್ರವದಲ್ಲಿ ಘನ (ನೀರಿನಲ್ಲಿ ಉಪ್ಪು ಅಥವಾ ಸಕ್ಕರೆ), ಘನದಲ್ಲಿ ಘನ (ಹಿತ್ತಾಳೆಯಂಥ ಮಿಶ್ರಲೋಹಗಳು). ಹೆಚ್ಚು ಪ್ರಮಾಣದ ಘಟಕವೇ ದ್ರಾವಕ.",
  "s1m":"m = n ÷ ನೀರಿನ kg: ಸುಮಾರು {mw} g ನೀರಿನಲ್ಲಿ {g} g ದ್ರಾವ್ಯ → m = {m} ಮೋಲ್/kg",
  "s1x":"χ = n ÷ (n + n(ನೀರು)) = {n} ÷ ({n} + {nw}) = {x}",
  "s1p":"ಪಿಪಿಎಂ = {g} g ÷ {ms} g × 10⁶ = {pp}",
  "s1c":"% (w/V) = {g} g ÷ {V} mL × 100 = {pc} %",
  "q5":"{W} kg ನೀರಿನಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (180 g/ಮೋಲ್) ಕರಗಿಸಲಾಗಿದೆ. ಮೊಲಾಲಿಟಿ ಎಷ್ಟು?",
  "q6":"ಒಂದು ಮಿಶ್ರಣದಲ್ಲಿ {e} g ಎಥನಾಲ್ (46 g/ಮೋಲ್) ಮತ್ತು {w} g ನೀರು (18 g/ಮೋಲ್) ಇವೆ. ಎಥನಾಲ್‌ನ ಮೋಲ್ ಭಿನ್ನರಾಶಿ ಎಷ್ಟು?",
  "w.eth":"ಎಥನಾಲ್",
  "w.wat":"ನೀರು",
  "q7":"ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಲೀಟರ್‌ಗೆ {mg} mg ಫ್ಲೋರೈಡ್ ಇದೆ. {L} ಲೀಟರ್ ಮಾದರಿ ಪರೀಕ್ಷಿಸಲಾಗಿದೆ. ಫ್ಲೋರೈಡ್ ಮಟ್ಟವನ್ನು ಪಿಪಿಎಂ ನಲ್ಲಿ ತಿಳಿಸಿ.",
  "s7a":"{L} ಲೀಟರ್ ನೀರು ≈ {g} g",
  "q8":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ ಗಾತ್ರದಲ್ಲಿ {v} % ಎಥನಾಲ್ ಇದೆ. {V} mL ಬಾಟಲಿಯಲ್ಲಿ ಎಷ್ಟು ಎಥನಾಲ್ ಇದೆ?"
 }
},
kw:{
  en:{law:["molarity","molar solution","dilution","dilute","diluting","diluted","stock solution","m1v1","m₁v₁","mol/l","made up to","make up to","parts per million"],
    ex:{ors:["ors sachet","ors packet","ors solution","oral rehydration","sachet"],juice:["juice concentrate","concentrate","squash","cordial"],saline:["saline","iv drip","drip"],acid:["acid into water","hydrochloric","hcl","lab acid","stock acid"],fluoride:["fluoride", "sodium fluoride", "drinking water"]},
    param:{V2:["volume"]},
    cumolal:["molality", "mol per kg", "per kg of water"],cuchi:["mole fraction"],cuppm:["ppm", "parts per million"],cupc:["mass percent", "mass %", "w/v", "% by mass"],molar:["molar","molaire"],litre:["litro"],make:["make","prepare","need","required","preparar"]},
  es:{law:["molaridad","dilución","diluir","diluido","diluida","disolución madre","mol/l","partes por millón"],
    ex:{ors:["sobre de suero","suero oral","sales de rehidratación"],juice:["jugo concentrado","concentrado de jugo","zumo concentrado"],saline:["suero salino","solución salina","goteo"],acid:["ácido clorhídrico","ácido sobre el agua","ácido de laboratorio"],fluoride:["fluoruro", "flúor", "agua potable"]},
    param:{V2:["volumen"]},
    cumolal:["molalidad", "mol por kg"],cuchi:["fracción molar"],cuppm:["ppm", "partes por millón"],cupc:["porcentaje en masa", "% en masa"],molar:["molar"],litre:["litro"],make:["preparar","hacer"]},
  hi:{law:["मोलरता","सांद्रता","तनुकरण","तनु किया","तनु कर","स्टॉक विलयन","मोलर विलयन","पीपीएम","प्रति दस लाख भाग"],
    ex:{ors:["ओआरएस"],juice:["जूस","शरबत","सांद्र"],saline:["सेलाइन","ड्रिप","लवण घोल"],acid:["हाइड्रोक्लोरिक","अम्ल पानी में","प्रयोगशाला अम्ल"],fluoride:["फ्लोराइड", "पीने के पानी"]},
    param:{V2:["आयतन"]},
    cumolal:["मोललता"],cuchi:["मोल अंश"],cuppm:["पीपीएम", "प्रति दस लाख भाग"],cupc:["द्रव्यमान प्रतिशत"],molar:["मोलर"],litre:["लीटर"],make:["बनाना","बनाने","तैयार"]},
  te:{law:["మొలారిటీ","గాఢత","మోలారిటీ","విలీనం","పలుచన","మూల ద్రావణం","పీపీఎం","మిలియన్‌కు భాగాలు"],
    ex:{ors:["ఓఆర్ఎస్","ఓ.ఆర్.ఎస్"],juice:["జ్యూస్","పండ్ల రసం","గాఢ ద్రవం"],saline:["సెలైన్","డ్రిప్"],acid:["హైడ్రోక్లోరిక్","ఆమ్లం నీటిలో"],fluoride:["ఫ్లోరైడ్", "తాగునీ"]},
    param:{V2:["ఘనపరిమాణం"]},
    cumolal:["మొలాలిటీ", "మోలాలిటీ"],cuchi:["మోల్ భిన్న"],cuppm:["పీపీఎం", "మిలియన్‌కు భాగాలు"],cupc:["ద్రవ్యరాశి శాతం"],molar:["మోలార్","మొలార్"],litre:["లీటర్"],make:["తయారు"]},
  ta:{law:["மோலாரிட்டி","செறிவு","நீர்த்தல்","நீர்த்த","மூலக் கரைசல்","பிபிஎம்","மில்லியனுக்கு பகுதி"],
    ex:{ors:["ஓஆர்எஸ் பொட்டலம்","ஓஆர்எஸ் கரைசல்"],juice:["பழச்சாறு","ஜூஸ்","செறிவூட்டிய சாறு"],saline:["சலைன்","டிரிப்"],acid:["ஹைட்ரோகுளோரிக்","அமிலம் நீரில்"],fluoride:["ஃபுளூரைடு", "குடிநீர்"]},
    param:{V2:["கனஅளவு"]},
    cumolal:["மோலாலிட்டி"],cuchi:["மோல் பின்னம்"],cuppm:["பிபிஎம்", "மில்லியனுக்கு பகுதி"],cupc:["நிறை சதவீத"],molar:["மோலார்"],litre:["லிட்டர்"],make:["தயாரி"]},
  kn:{law:["ಮೋಲಾರಿಟಿ","ದುರ್ಬಲಗೊಳಿಸು","ಮೂಲ ದ್ರಾವಣ","ಸಾರತೆ","ಪಿಪಿಎಂ","ದಶಲಕ್ಷಕ್ಕೆ ಭಾಗ"],
    ex:{ors:["ಒಆರ್‌ಎಸ್","ಒಆರ್ಎಸ್"],juice:["ಜ್ಯೂಸ್","ಹಣ್ಣಿನ ರಸ","ಸಾರೀಕೃತ"],saline:["ಸಲೈನ್","ಡ್ರಿಪ್"],acid:["ಹೈಡ್ರೋಕ್ಲೋರಿಕ್","ಆಮ್ಲ ನೀರಿಗೆ"],fluoride:["ಫ್ಲೋರೈಡ್", "ಕುಡಿಯುವ ನೀರ"]},
    param:{V2:["ಗಾತ್ರ"]},
    cumolal:["ಮೊಲಾಲಿಟಿ"],cuchi:["ಮೋಲ್ ಭಿನ್ನರಾಶಿ"],cuppm:["ಪಿಪಿಎಂ", "ದಶಲಕ್ಷಕ್ಕೆ ಭಾಗ"],cupc:["ದ್ರವ್ಯರಾಶಿ ಶೇಕಡ"],molar:["ಮೋಲಾರ್"],litre:["ಲೀಟರ್"],make:["ತಯಾರಿಸ"]}
}
});
})(window.TB);
