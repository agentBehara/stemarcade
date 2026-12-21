// Metals & Non-metals (properties) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='metals', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.l1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const A=pick([['Fe',126,'C',77],['Cu',128,'Zn',134],['Cu',128,'Sn',140],['Fe',126,'Cr',128]]), q=A[3]/A[1], it=q<0.6;
  return {q:tx('gb.lq',{a:A[0],ra:A[1],b:A[2],rb:A[3]}),steps:[A[3]+' ÷ '+A[1]+' = '+fmt(q,2),tx('gb.ls')],ans:tx(it?'gb.li':'gb.lsub')}; })()]; }
const J='⁠'; // word joiner: MgO, CaO … are formulas, not English words
const F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J), fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };
// school data (room temperature): m = metal, d = density g/cm³, mp = melting point °C, e = electrical conductivity MS/m, k = heat conductivity W/(m·K), ox = oxide type
const EL={Cu:{m:1,d:8.96,mp:1085,e:59.6,k:401,ox:'b',col:'#d9822b'},Al:{m:1,d:2.7,mp:660,e:37.7,k:237,ox:'am',col:'#c9ced6'},Fe:{m:1,d:7.87,mp:1538,e:10,k:80,ox:'b',col:'#8d9096'},
  Au:{m:1,d:19.3,mp:1064,e:45.2,k:318,ox:'n',col:'#f2c230'},Mg:{m:1,d:1.74,mp:650,e:22.6,k:156,ox:'b',col:'#e3e7ec'},Hg:{m:1,d:13.53,mp:-39,e:1.04,k:8.3,ox:'b',col:'#b8c2cc',liq:1},
  S:{m:0,d:2.07,mp:115,e:0,k:0.27,ox:'a',col:'#f5d90a'},C:{m:0,d:2.2,mp:3600,e:0.1,k:150,ox:'a',col:'#3a3a3a'},'I₂':{m:0,d:4.93,mp:114,e:0,k:0.45,ox:'a',col:'#5b2a86'}};
Object.assign(EL.Cu,{ac:'n',wa:'none'}); Object.assign(EL.Al,{ac:'m',wa:'steam'}); Object.assign(EL.Fe,{ac:'s',wa:'steam'}); Object.assign(EL.Au,{ac:'n',wa:'none'});
Object.assign(EL.Mg,{ac:'v',wa:'hot'}); Object.assign(EL.Hg,{ac:'n',wa:'none'}); ['S','C','I₂'].forEach(k=>Object.assign(EL[k],{ac:'n',wa:'none'}));   // teacher-demo reactions
const RATE={v:14,m:8,s:3,n:0};
const SYM=Object.keys(EL), key=s=>s==='I₂'?'I':s, nm=s=>tx('e.'+key(s)), kind=s=>tx(EL[s].m?'k.m':'k.n');
const eTxt=v=>v===0?'≈ 0':fmt(v);
TB.topic(fixDef({
id:ID, subj:'chem', ord:26,
hint:["mass"],
route:[{re:'non-?metal|malleab|ductil|lust(re|er)|sonorous|metallic|metal(es)? y no metal|no metal', kw:'mb', s:6},{re:'metals? (in|with|and) (water|dilute)|in dilute (hydrochloric|sulph?f?uric) acid|en ácido clorhídrico diluido', kw:'md', s:12}],   // property words beat Reactivity / Extraction / Corrosion metal words
formula:'ρ = m ÷ V',
params:{ a:{l:'p.a',choice:SYM}, b:{l:'p.b',choice:SYM}, m:{l:'p.m',u:'g',min:1,max:1000,step:1,kind:'mass'} },
examples:[
  {id:'wire',set:{a:'Cu',b:'S',m:100}},
  {id:'foil',set:{a:'Al',b:'Fe',m:10}},
  {id:'charcoal',set:{a:'S',b:'C',m:20}},
  {id:'thermo',set:{a:'Hg',b:'Fe',m:5}},
  {id:'demo',set:{a:'Mg',b:'Cu',m:5}}
],
calc(p){ const A=EL[p.a], B=EL[p.b]; return {A,B,va:p.m/A.d,vb:p.m/B.d}; },
vals(p,r,ex){ return [[nm(p.a),kind(p.a)],[nm(p.b),kind(p.b)],[tx('v.d'),fmt(r.A.d)+' · '+fmt(r.B.d)+' g/cm³'],[tx('v.vol',{m:fmt(p.m)}),fmt(r.va)+' · '+fmt(r.vb)+' cm³'],
  [tx('v.e'),eTxt(r.A.e)+' · '+eTxt(r.B.e)+' MS/m'],[tx('v.mp'),fmt(r.A.mp)+' · '+fmt(r.B.mp)+' °C'],[tx('v.ox'),tx('ox.'+r.A.ox)+' · '+tx('ox.'+r.B.ox)],[tx('v.acid'),tx('ac.'+r.A.ac)+' · '+tx('ac.'+r.B.ac)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), A=nm(p.a), B=nm(p.b), m=fmt(p.m), cap=w=>w.charAt(0).toUpperCase()+w.slice(1), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['wire','foil','charcoal','thermo','demo'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('cmp',{m,A,B}));
  out.push(S('idea'));
  if(p.a===p.b) out.push(S('same',{A,k:kind(p.a)}));
  else if(r.A.m&&r.B.m){ const hi=r.A.e>=r.B.e, rt=hi?r.A.e/r.B.e:r.B.e/r.A.e; out.push(S('bothM',{Hi:cap(hi?A:B),lo:hi?B:A,rt:fmt(rt)})); }
  else if(r.A.m||r.B.m){ const M=r.A.m?A:B, N=r.A.m?B:A, Nk=r.A.m?p.b:p.a; out.push(S(key(Nk)==='C'?'oneMC':'oneM',{M:cap(M),N:cap(N)})); }
  else out.push(S(key(p.a)==='C'||key(p.b)==='C'?'bothNC':'bothN',{Ac:cap(A),B}));
  out.push(S('mass',{m,A,B,va:fmt(r.va),vb:fmt(r.vb)})+' '+(Math.abs(r.A.d-r.B.d)<1e-9?S('eqD'):S('denser',{D:cap(r.A.d>r.B.d?A:B)})));
  if(p.a==='Hg'||p.b==='Hg') out.push(S('hg'));
  else if(ex.id==='demo'){ const ac=e=>tx('ac.'+e.ac).replace(': H₂',' ('+S('h2')+')'); out.push(S('demo',{A,B,a:ac(r.A),b:ac(r.B)})); }
  out.push(S('try',{c:tx('c.ec')}));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const A=nm(p.a), B=nm(p.b); let t2;
  if(r.A.m&&r.B.m){ const hi=r.A.e>=r.B.e, rt=hi?r.A.e/r.B.e:r.B.e/r.A.e; t2=tx('t2mm',{X:hi?A:B,Y:hi?B:A,r:fmt(rt)}); }
  else if(r.A.m||r.B.m){ const M=r.A.m?p.a:p.b, N=r.A.m?p.b:p.a; t2=tx(N==='C'?'t2c':'t2mn',{M:nm(M),N:nm(N)}); }
  else t2=tx('t2nn',{A,B});
  return [tx('t1',{m:fmt(p.m),A,B,va:fmt(r.va),vb:fmt(r.vb),da:fmt(r.A.d),db:fmt(r.B.d)}),t2,tx('t3'),tx('t4.'+ex.id),tx('t5',{A,B,ra:tx('ac.'+r.A.ac),rb:tx('ac.'+r.B.ac),wa:tx('wa.'+r.A.wa)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/1.5,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,320,300,14); c.fill();
  // the everyday setting
  if(ex.id==='wire'){ const sB=(t%6)>=3, s=sB?p.b:p.a, E=EL[s], on=E.e>0.05, br=E.e>1?1:0.45;   // a conductivity tester: A, then B, in the gap
    c.strokeStyle='#d9822b'; c.lineWidth=6; c.beginPath(); c.moveTo(140,90); c.lineTo(60,90); c.lineTo(60,240); c.lineTo(140,240); c.moveTo(220,240); c.lineTo(290,240); c.lineTo(290,90); c.lineTo(214,90); c.stroke();
    c.fillStyle=E.col; rr(c,140,74,74,32,6); c.fill(); c.fillStyle=E.col==='#3a3a3a'||E.col==='#5b2a86'?'#fff':'#222'; c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,177,90);
    c.fillStyle='#455a64'; c.fillRect(140,222,80,36); c.fillStyle='#ffca28'; c.fillRect(150,228,26,24); c.fillStyle='#fff'; c.font='800 16px '+CF; c.fillText('+  −',180,240);
    c.fillStyle=on?'rgba(255,225,80,'+(br*(0.75+0.25*Math.sin(t*6)))+')':'#78909c'; c.beginPath(); c.arc(60,165,24,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke();
    if(on){ c.fillStyle='#4fc3f7'; for(let k=0;k<10;k++){ const d=((t*0.25+k/10)%1)*560; const P=d<150?[60,240-d]:d<380?[60+d-150,90]:[290,90+d-380]; c.beginPath(); c.arc(P[0],P[1],4,0,7); c.fill(); } }
    label(c,s+': '+tx(on?'c.on':'c.off'),175,290,on?THEME.good:THEME.muted,15); }
  else if(ex.id==='foil'){ const th=10-6*((t%3)/3); c.fillStyle='#78909c'; c.beginPath(); c.arc(130,120,34,0,7); c.arc(130,196,34,0,7); c.fill();
    c.strokeStyle='#cfd8dc'; c.lineWidth=3; for(const y of [120,196]){ const a=t*3; c.beginPath(); c.moveTo(130,y); c.lineTo(130+30*Math.cos(a),y+30*Math.sin(a)); c.stroke(); }
    c.fillStyle='#c9ced6'; c.fillRect(30,150,100,22); c.fillRect(130,158-th/2+3,180,Math.max(2,th/3)); label(c,tx('c.roll'),175,270,THEME.ink,15); }
  else if(ex.id==='charcoal'){ c.fillStyle='#f5d90a'; c.beginPath(); c.moveTo(40,250); c.quadraticCurveTo(100,150,160,250); c.fill();
    c.fillStyle='#3a3a3a'; [[210,230,26],[255,245,20],[230,200,18],[280,215,15]].forEach(([x,y,s])=>{ c.beginPath(); c.moveTo(x-s,y); c.lineTo(x-s/2,y-s); c.lineTo(x+s,y-s/2); c.lineTo(x+s/2,y+s/2); c.fill(); });
    const f=(t%2)/2; c.fillStyle='#f5d90a'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(100+(k-2.5)*14*f*2,120+f*90+k%2*8,4,0,7); c.fill(); }
    c.strokeStyle='#8d6e63'; c.lineWidth=8; c.beginPath(); c.moveTo(100,40+20*Math.abs(Math.sin(t*3))); c.lineTo(100,100+20*Math.abs(Math.sin(t*3))); c.stroke(); label(c,tx('c.brittle'),175,290,THEME.ink,15); }
  else if(ex.id==='demo'){ // teacher demo: A and B in dilute hydrochloric acid; bubbles show how fast hydrogen forms
    [[p.a,r.A,110],[p.b,r.B,240]].forEach(([s,E,x])=>{ c.fillStyle='rgba(225,245,254,0.55)'; c.beginPath(); c.moveTo(x-26,110); c.lineTo(x-26,240); c.arc(x,240,26,Math.PI,0,true); c.lineTo(x+26,110); c.fill();
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x-28,60); c.lineTo(x-28,240); c.arc(x,240,28,Math.PI,0,true); c.lineTo(x+28,60); c.stroke();
      c.fillStyle=E.col; rr(c,x-14,236,28,18,4); c.fill(); const n=RATE[E.ac];
      for(let k=0;k<n;k++){ const u=(t*(0.4+n/20)+k/n)%1; c.fillStyle='rgba(255,255,255,0.85)'; c.beginPath(); c.arc(x-12+((k*7)%24),240-u*130,2.5+(k%3),0,7); c.fill(); }
      c.fillStyle=THEME.ink; c.font='900 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,40);
      label(c,tx(n?'c.h2':'c.nor'),x,286,n?THEME.good:THEME.muted,13); });
    label(c,tx('c.demo'),176,302,THEME.gold,12); }
  else { const h=60+40*(0.5+0.5*Math.sin(t*1.5)); c.fillStyle='#eceff1'; rr(c,150,50,40,230,20); c.fill(); c.fillStyle='#b8c2cc'; c.beginPath(); c.arc(170,262,22,0,7); c.fill(); c.fillRect(162,262-h-60,16,h+60);
    c.strokeStyle='#607d8b'; c.lineWidth=2; for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(190,80+k*22); c.lineTo(202,80+k*22); c.stroke(); } label(c,tx('c.hg'),175,300,THEME.ink,15); }
  // equal masses as cubes: side ∝ ∛V
  const cube=(x,s,col,v)=>{ const L=clamp(Math.cbrt(v)*10,8,70); c.fillStyle=col; c.fillRect(x-L/2,430-L,L,L); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(x-L/2,430-L,L,L);
    label(c,s+': '+fmt(v)+' cm³',x,452,THEME.ink,14); };
  label(c,tx('c.same',{m:fmt(p.m)}),176,336,THEME.gold,15); cube(96,p.a,r.A.col,r.va); cube(256,p.b,r.B.col,r.vb);
  // element tiles: free electrons drift in metals
  [[p.a,r.A,360],[p.b,r.B,660]].forEach(([s,E,x])=>{ c.fillStyle=THEME.panel; rr(c,x,16,284,118,14); c.fill(); c.fillStyle=E.col; rr(c,x+12,28,94,94,12); c.fill();
    c.fillStyle=E.col==='#3a3a3a'||E.col==='#5b2a86'?'#fff':'#222'; c.font='900 40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x+59,75);
    if(E.m){ c.fillStyle='#4fc3f7'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x+18+((k*17+t*40)%82),36+((k*29)%80),3.5,0,7); c.fill(); } }
    c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 18px '+CF; c.fillText(nm(s),x+116,44,160);
    c.fillStyle=E.m?THEME.good:THEME.fric; c.font='800 16px '+CF; c.fillText(tx(E.m?'k.m':'k.n')+(E.liq?' · '+tx('st.l'):''),x+116,72,160);
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.fillText(tx(E.m?'c.e':'c.none'),x+116,100,160); c.fillText(tx('ox.'+E.ox),x+116,120,160); });
  // property bars: A on top, B below
  const rows=[['c.dens',E=>E.d/20,E=>fmt(E.d)+' g/cm³'],['c.mp',E=>(E.mp+100)/3800,E=>fmt(E.mp)+' °C'],['c.ec',E=>E.e/60,E=>eTxt(E.e)+' MS/m'],['c.hc',E=>E.k/401,E=>fmt(E.k)+' W/(m·K)']];
  c.fillStyle=THEME.panel; rr(c,360,146,584,300,14); c.fill();
  rows.forEach(([k,f,v],i)=>{ const y=160+i*72; c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx(k),376,y+6,300);
    [[r.A,p.a,0],[r.B,p.b,1]].forEach(([E,s,j])=>{ const yy=y+24+j*22, w=Math.max(3,330*clamp(f(E),0,1)*gg); c.fillStyle=E.col; rr(c,410,yy-8,w,16,5); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; c.stroke();
      c.fillStyle=THEME.muted; c.font='800 13px '+CF; c.textAlign='right'; c.fillText(s,402,yy); c.textAlign='left'; c.fillStyle=THEME.ink; c.fillText(v(E),Math.min(410+w+8,760),yy,180); }); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){ const A=nm(p.a), B=nm(p.b), big=r.va>=r.vb, rt=big?r.va/r.vb:r.vb/r.va;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),A,B,da:fmt(r.A.d),db:fmt(r.B.d)}),
    steps:['V = m ÷ ρ',`V(${p.a}) = ${fmt(p.m)} ÷ ${fmt(r.A.d)} = ${fmt(r.va)} cm³`,`V(${p.b}) = ${fmt(p.m)} ÷ ${fmt(r.B.d)} = ${fmt(r.vb)} cm³`],
    ans:p.a===p.b?tx('a1s'):tx('a1',{X:big?A:B,r:fmt(rt)})};
  const mt=pick([['Al',2.7],['Fe',7.87],['Cu',8.96],['Au',19.3]]), V=pick([5,10,20,50]), M=+(mt[1]*V).toFixed(2);
  const q2={q:tx('q2',{V,M:fmt(M)}),steps:['ρ = m ÷ V',`ρ = ${fmt(M)} ÷ ${V} = ${fmt(mt[1])} g/cm³`,tx('s2c',{X:nm(mt[0])})],ans:`ρ = ${fmt(mt[1])} g/cm³ · ${nm(mt[0])}`};
  const o=pick([['Mg','Mg'+J+'O','b'],['Ca','Ca'+J+'O','b'],['Na','Na₂O','b'],['S','SO₂','a'],['C','CO₂','a'],['P','P₂O₅','a']]);
  const q3={q:tx('q3',{X:o[0],ox:o[1],lit:tx('lit.'+o[2])}),steps:[tx('s3a',{lit:tx('lit.'+o[2])}),tx(o[2]==='b'?'s3b':'s3n',{ox:o[1]})],ans:tx(o[2]==='b'?'a3m':'a3n',{X:o[0]})};
  const pr=pick([['Cu','Fe'],['Al','Fe'],['Cu','Hg'],['Au','Fe'],['Cu','Mg'],['Mg','Hg']]), ea=EL[pr[0]].e, eb=EL[pr[1]].e;
  const q4={q:tx('q4',{A:nm(pr[0]),B:nm(pr[1]),ea:fmt(ea),eb:fmt(eb)}),steps:['σ(A) ÷ σ(B)',`${fmt(ea)} ÷ ${fmt(eb)} = ${fmt(ea/eb)}`],ans:tx('a4',{r:fmt(ea/eb)})};
  const bp=pick([60,65,70]), bm=pick([200,300,500]), cu=bm*bp/100;
  const q5={q:tx('q5',{m:bm,p:bp}),steps:[tx('s5a',{m:bm,p:bp,c:fmt(cu)}),tx('s5b',{m:bm,c:fmt(cu),z:fmt(bm-cu)})],ans:tx('a5',{c:fmt(cu),z:fmt(bm-cu)})};
  const [mx,up]=pick([['Mg',1],['Zn',1],['Fe',1],['Al',1],['Cu',0],['Ag',0],['Au',0]]);
  const q6={q:tx('q6',{X:tx('e.'+mx)}),steps:[tx('s6a'),tx(up?'s6y':'s6n',{X:tx('e.'+mx)})],ans:tx(up?'a6y':'a6n')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW, found=[];
  SYM.forEach(s=>{ let at=-1; (KW['e'+key(s)]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(at<0||i<at)) at=i; }); if(at>=0) found.push([at,s]); });
  found.sort((u,v)=>u[0]-v[0]); if(found[0]) setP('a',found[0][1]); if(found[1]) setP('b',found[1][1]);
  nums.forEach(n=>{ const a=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(n.kind==='mass') setP('m',n.v*n.f*1000); else if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","copper wire vs sulphur, 100 g of each","wire",{"a":"Cu","b":"S","m":100}],
  ["en","aluminium foil compared with iron, 10 g each","foil",{"a":"Al","b":"Fe","m":10}],
  ["en","sulphur and charcoal are non-metals: 20 g","charcoal",{"a":"S","b":"C","m":20}],
  ["en","mercury in an old thermometer vs iron, 5 g","thermo",{"a":"Hg","b":"Fe","m":5}],
  ["es","alambre de cobre y azufre, 100 g de cada uno","wire",{"a":"Cu","b":"S","m":100}],
  ["es","papel de aluminio frente a hierro, 10 g","foil",{"a":"Al","b":"Fe","m":10}],
  ["hi","ताँबे का तार और गंधक, 100 g","wire",{"a":"Cu","b":"S","m":100}],
  ["hi","पुराने थर्मामीटर का पारा और लोहा, 5 g","thermo",{"a":"Hg","b":"Fe","m":5}],
  ["te","అల్యూమినియం రేకు, ఇనుము 10 g","foil",{"a":"Al","b":"Fe","m":10}],
  ["te","గంధకం, కర్ర బొగ్గు అలోహాలు 20 g","charcoal",{"a":"S","b":"C","m":20}],
  ["ta","செப்புக் கம்பி, கந்தகம் 100 g","wire",{"a":"Cu","b":"S","m":100}],
  ["ta","பழைய வெப்பமானியில் பாதரசம், இரும்பு 5 g","thermo",{"a":"Hg","b":"Fe","m":5}],
  ["kn","ಅಲ್ಯೂಮಿನಿಯಂ ಹಾಳೆ ಮತ್ತು ಕಬ್ಬಿಣ 10 g","foil",{"a":"Al","b":"Fe","m":10}],
  ["kn","ಗಂಧಕ ಮತ್ತು ಇದ್ದಿಲು ಅಲೋಹಗಳು 20 g","charcoal",{"a":"S","b":"C","m":20}],
  ["en","metals in dilute hydrochloric acid, teacher demo: magnesium and copper, 5 g each","demo",{"a":"Mg","b":"Cu","m":5}],
  ["es","demostración: magnesio y cobre en ácido clorhídrico diluido, 5 g","demo",{"a":"Mg","b":"Cu","m":5}],
  ["hi","शिक्षक प्रदर्शन: तनु हाइड्रोक्लोरिक अम्ल में मैग्नीशियम और ताँबा, 5 g","demo",{"a":"Mg","b":"Cu","m":5}],
  ["te","ఉపాధ్యాయ ప్రదర్శన: విలీన హైడ్రోక్లోరిక్ ఆమ్లంలో మెగ్నీషియం, రాగి 5 g","demo",{"a":"Mg","b":"Cu","m":5}],
  ["ta","ஆசிரியர் செய்முறை: நீர்த்த ஹைட்ரோகுளோரிக் அமிலத்தில் மெக்னீசியம், தாமிரம் 5 g","demo",{"a":"Mg","b":"Cu","m":5}],
  ["kn","ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದಲ್ಲಿ ಮೆಗ್ನೀಸಿಯಮ್ ಮತ್ತು ತಾಮ್ರ 5 g","demo",{"a":"Mg","b":"Cu","m":5}]
],
i18n:{
 en:{
  "sw.i.wire":"Electric wires are made of copper. Why not sulphur?","sw.i.foil":"Kitchen foil is aluminium. How is it different from iron?","sw.i.charcoal":"Sulphur and charcoal look and feel nothing like metals.","sw.i.thermo":"Old thermometers hold mercury, a metal that is liquid.","sw.i.demo":"The teacher compares metals in water and dilute acid.","sw.cmp":"We compare {m} g (grams) of {A} with {m} g of {B}.","sw.idea":"<b>Metals</b> have loose electrons (tiny charged bits), so they conduct electricity and heat, shine and bend. <b>Non-metals</b> hold their electrons tight: most are dull, brittle and do not conduct.","sw.same":"Both are {A} (a {k}), so they behave the same.","sw.bothM":"Both are <b>metals</b>. {Hi} carries electricity {rt} times better than {lo}.","sw.oneM":"{M} is a <b>metal</b>, so it carries electricity. {N} is a <b>non-metal</b>, so it does not.","sw.oneMC":"{M} is a <b>metal</b>, so it carries electricity. {N} is a <b>non-metal</b>: but graphite (carbon) still conducts a little, the famous exception.","sw.bothN":"{Ac} and {B} are both <b>non-metals</b>: they break instead of bending, and they hardly conduct.","sw.bothNC":"{Ac} and {B} are both <b>non-metals</b>: they break instead of bending, and only graphite (carbon) conducts a little, the famous exception.","sw.mass":"Same mass, different size: {m} g of {A} fills {va} cm³, but {m} g of {B} fills {vb} cm³.","sw.eqD":"They are equally dense.","sw.denser":"{D} is <b>denser</b>: it packs more mass into the same space.","sw.hg":"Mercury is poisonous: never touch spilled mercury, tell an adult.","sw.h2":"hydrogen gas","sw.demo":"Teacher demo only, with goggles. In dilute acid, {A}: {a}; {B}: {b}.","sw.try":"Try it: pick a metal and a non-metal and compare their \"{c}\" bars.",
  "gb.l1":"Alloy structure: in brass, zinc atoms replace copper atoms of similar size (substitutional alloy); in steel, small carbon atoms fit into the gaps between iron atoms (interstitial alloy). Either way the layers slide less easily, so the alloy is harder and stronger than the pure metal.",
  "gb.lq":"Atom radii: {a} {ra} pm and {b} {rb} pm. Will {b} form a substitutional or an interstitial alloy with {a}?",
  "gb.ls":"radius ratio below about 0.6 → small atoms fit in the gaps (interstitial); similar sizes → atoms swap places (substitutional)",
  "gb.li":"interstitial alloy",
  "gb.lsub":"substitutional alloy",
  "name":"Metals & Non-metals","short":"metal vs non-metal",
  "fsub":"metals: shiny, conduct, malleable, basic oxides · non-metals: dull, insulate, brittle, acidic oxides",
  "idea":"Metals have free electrons that carry electricity and heat, so they conduct, shine and can be hammered into sheets. Non-metals hold their electrons tightly: most are poor conductors and brittle. Metal oxides are basic; non-metal oxides are acidic.",
  "p.a":"element A","p.b":"element B","p.m":"mass of each",
  "ex.wire":"🔌 Copper wire vs sulphur","ex.foil":"🍫 Aluminium foil vs iron","ex.charcoal":"🔥 Sulphur and charcoal","ex.thermo":"🌡️ Mercury in an old thermometer",
  "e.Cu":"copper","e.Al":"aluminium","e.Fe":"iron","e.Au":"gold","e.Mg":"magnesium","e.Hg":"mercury","e.S":"sulphur","e.C":"carbon (graphite)","e.I":"iodine",
  "k.m":"metal","k.n":"non-metal","st.l":"liquid",
  "ox.b":"basic oxide","ox.a":"acidic oxide","ox.am":"amphoteric oxide","ox.n":"hardly forms an oxide",
  "lit.b":"red litmus blue","lit.a":"blue litmus red",
  "v.d":"density A · B","v.vol":"volume of {m} g","v.e":"electrical conductivity","v.mp":"melting point","v.ox":"oxide",
  "t1":"{m} g of {A} fills {va} cm³, but {m} g of {B} fills {vb} cm³: their densities are {da} and {db} g/cm³.",
  "t2mm":"Both are metals with free electrons. {X} conducts electricity {r} times better than {Y}.",
  "t2mn":"{M} is a metal: its free electrons carry current and heat. {N} is a non-metal: its electrons are held tightly, so it insulates.",
  "t2c":"{M} is a metal and conducts well. {N} is a non-metal, yet graphite conducts a little: its layers have loose electrons. That is the famous exception.",
  "t2nn":"{A} and {B} are both non-metals: almost no free electrons, so they are poor conductors and break instead of bending.",
  "t3":"Ask: why are cooking pots made of metal, but their handles of plastic or wood?",
  "t4.wire":"Electric wires are copper: it conducts about 60 million siemens per metre, second only to silver. The plastic coat is an insulator that keeps the current inside.",
  "t4.foil":"Aluminium is malleable: rollers press it thinner than a hair to make kitchen foil. It is light (2.7 g/cm³) and reflects heat.",
  "t4.charcoal":"Sulphur and charcoal are non-metals: dull and brittle. A hammer turns them into powder instead of a sheet.",
  "t4.thermo":"Mercury is the only metal that is liquid at room temperature. It is toxic, so modern thermometers are digital or use coloured alcohol. Never touch spilled mercury: tell an adult.",
  "c.on":"bulb glows","c.off":"bulb stays off","c.roll":"rolled into thin foil","c.brittle":"hammer: it shatters","c.hg":"liquid metal",
  "c.same":"{m} g of each","c.e":"free electrons","c.none":"no free electrons",
  "c.dens":"density","c.mp":"melting point","c.ec":"conducts electricity","c.hc":"conducts heat",
  "q1":"On the board: {m} g of {A} (density {da} g/cm³) and {m} g of {B} (density {db} g/cm³). Find the volume of each. Which takes more space?",
  "a1":"{X} takes {r} times more space","a1s":"Same element: same volume",
  "q2":"A metal block is {V} cm³ and has a mass of {M} g. Find its density. Is it aluminium, iron, copper or gold?",
  "s2c":"Closest in the table: {X}",
  "q3":"Element {X} forms the oxide {ox}. Its solution in water turns {lit}. Is {X} a metal or a non-metal?",
  "s3a":"The solution turns {lit}",
  "s3b":"{ox} gives a base in water: a basic oxide","s3n":"{ox} gives an acid in water: an acidic oxide",
  "a3m":"{X} is a metal","a3n":"{X} is a non-metal",
  "q4":"Electrical conductivity: {A} {ea} MS/m, {B} {eb} MS/m. How many times better does {A} conduct?",
  "a4":"{r} times better",
  "ex.demo":"🥽 Metals in water and dilute acid (teacher demo)","t4.demo":"Teacher demo with goggles: magnesium ribbon fizzes in dilute hydrochloric acid, copper does not. A burning splint held at the mouth of the tube goes out with a 'pop': the gas is hydrogen.",
  "e.Zn":"zinc","e.Ag":"silver","v.acid":"with dilute acid",
  "ac.v":"fizzes fast: H₂","ac.m":"fizzes: H₂","ac.s":"slow bubbles: H₂","ac.n":"no reaction",
  "wa.hot":"reacts with hot water","wa.steam":"reacts only with steam","wa.none":"no reaction with water",
  "t5":"With dilute acid, {A}: {ra}; {B}: {rb}. Metals above hydrogen in the reactivity series give hydrogen gas (Mg + 2HCl → MgCl₂ + H₂). With water, {A}: {wa}. Sodium and potassium react so violently with cold water that they are kept under kerosene.",
  "t6":"Minerals are compounds found in the Earth's crust; an ore is a mineral from which a metal can be extracted profitably. India mines iron ore in Odisha, Jharkhand, Chhattisgarh and Karnataka, bauxite (aluminium) in Odisha and copper at Khetri in Rajasthan; the US mines iron ore in Minnesota and copper in Arizona.",
  "t7":"Alloys are mixtures of a metal with other metals or a non-metal: brass (copper + zinc), bronze (copper + tin), steel (iron + a little carbon), stainless steel (iron + chromium + nickel), solder (tin + lead or copper). An alloy is usually harder and resists corrosion better; 22-carat gold is 22 parts gold in 24.",
  "c.h2":"bubbles: H₂ (pop test)","c.nor":"no bubbles","c.demo":"🥽 teacher demo · dilute HCl",
  "q5":"A brass tap has a mass of {m} g and is {p} % copper; the rest is zinc. Find the mass of each metal.",
  "s5a":"Copper: {m} × {p} ÷ 100 = {c} g","s5b":"Zinc: {m} − {c} = {z} g","a5":"{c} g copper, {z} g zinc",
  "q6":"In a teacher demo, dilute hydrochloric acid is poured on {X}. Will hydrogen gas form?",
  "s6a":"Metals above hydrogen in the reactivity series push hydrogen out of dilute acids: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au.",
  "s6y":"{X} is above hydrogen, so it reacts.","s6n":"{X} is below hydrogen, so it does not react.","a6y":"Yes: hydrogen bubbles (burns with a pop)","a6n":"No reaction"
 },
 es:{
  "sw.i.wire":"Los cables eléctricos son de cobre. ¿Por qué no de azufre?","sw.i.foil":"El papel de cocina es de aluminio. ¿En qué se diferencia del hierro?","sw.i.charcoal":"El azufre y el carbón vegetal no se parecen en nada a los metales.","sw.i.thermo":"Los termómetros antiguos tienen mercurio, un metal que es líquido.","sw.i.demo":"El docente compara metales en agua y en ácido diluido.","sw.cmp":"Comparamos {m} g (gramos) de {A} con {m} g de {B}.","sw.idea":"Los <b>metales</b> tienen electrones sueltos (trocitos diminutos con carga), así que conducen la electricidad y el calor, brillan y se doblan. Los <b>no metales</b> sujetan fuerte sus electrones: casi todos son mates, frágiles y no conducen.","sw.same":"Los dos son {A} (un {k}), así que se comportan igual.","sw.bothM":"Los dos son <b>metales</b>. {Hi} conduce la electricidad {rt} veces mejor que {lo}.","sw.oneM":"{M} es un <b>metal</b>, así que conduce la electricidad. {N} es un <b>no metal</b>, así que no conduce.","sw.oneMC":"{M} es un <b>metal</b>, así que conduce la electricidad. {N} es un <b>no metal</b>: pero el grafito (carbono) conduce un poco, la famosa excepción.","sw.bothN":"{Ac} y {B} son los dos <b>no metales</b>: se rompen en vez de doblarse, y casi no conducen.","sw.bothNC":"{Ac} y {B} son los dos <b>no metales</b>: se rompen en vez de doblarse, y solo el grafito (carbono) conduce un poco, la famosa excepción.","sw.mass":"Misma masa, distinto tamaño: {m} g de {A} ocupan {va} cm³, pero {m} g de {B} ocupan {vb} cm³.","sw.eqD":"Tienen la misma densidad.","sw.denser":"{D} es <b>más denso</b>: mete más masa en el mismo espacio.","sw.hg":"El mercurio es venenoso: nunca toques mercurio derramado, avisa a un adulto.","sw.h2":"gas hidrógeno","sw.demo":"Solo demostración del docente, con gafas. En ácido diluido, {A}: {a}; {B}: {b}.","sw.try":"Pruébalo: elige un metal y un no metal y compara sus barras de \"{c}\".",
  "gb.l1":"Estructura de las aleaciones: en el latón, átomos de zinc reemplazan a átomos de cobre de tamaño parecido (aleación de sustitución); en el acero, pequeños átomos de carbono encajan en los huecos entre átomos de hierro (aleación intersticial). En ambos casos las capas se deslizan peor, así que la aleación es más dura y resistente que el metal puro.",
  "gb.lq":"Radios atómicos: {a} {ra} pm y {b} {rb} pm. ¿Formará {b} con {a} una aleación de sustitución o intersticial?",
  "gb.ls":"razón de radios menor de unos 0.6 → los átomos pequeños caben en los huecos (intersticial); tamaños parecidos → los átomos se intercambian (sustitución)",
  "gb.li":"aleación intersticial",
  "gb.lsub":"aleación de sustitución",
  "name":"Metales y no metales","short":"metal vs no metal",
  "fsub":"metales: brillan, conducen, maleables, óxidos básicos · no metales: opacos, aíslan, frágiles, óxidos ácidos",
  "idea":"Los metales tienen electrones libres que llevan la electricidad y el calor: por eso conducen, brillan y se pueden laminar. Los no metales sujetan fuerte sus electrones: casi todos conducen mal y son frágiles. Los óxidos metálicos son básicos; los de no metales son ácidos.",
  "p.a":"elemento A","p.b":"elemento B","p.m":"masa de cada uno",
  "ex.wire":"🔌 Alambre de cobre vs azufre","ex.foil":"🍫 Papel de aluminio vs hierro","ex.charcoal":"🔥 Azufre y carbón vegetal","ex.thermo":"🌡️ Mercurio de un termómetro antiguo",
  "e.Cu":"cobre","e.Al":"aluminio","e.Fe":"hierro","e.Au":"oro","e.Mg":"magnesio","e.Hg":"mercurio","e.S":"azufre","e.C":"carbono (grafito)","e.I":"yodo",
  "k.m":"metal","k.n":"no metal","st.l":"líquido",
  "ox.b":"óxido básico","ox.a":"óxido ácido","ox.am":"óxido anfótero","ox.n":"casi no forma óxido",
  "lit.b":"el tornasol rojo en azul","lit.a":"el tornasol azul en rojo",
  "v.d":"densidad A · B","v.vol":"volumen de {m} g","v.e":"conductividad eléctrica","v.mp":"punto de fusión","v.ox":"óxido",
  "t1":"{m} g de {A} ocupan {va} cm³, pero {m} g de {B} ocupan {vb} cm³: sus densidades son {da} y {db} g/cm³.",
  "t2mm":"Los dos son metales con electrones libres. El {X} conduce la electricidad {r} veces mejor que el {Y}.",
  "t2mn":"El {M} es un metal: sus electrones libres llevan corriente y calor. El {N} es un no metal: sujeta sus electrones, así que aísla.",
  "t2c":"El {M} es un metal y conduce bien. El {N} es un no metal, pero el grafito conduce un poco: sus capas tienen electrones sueltos. Es la famosa excepción.",
  "t2nn":"{A} y {B} son no metales: casi sin electrones libres, conducen mal y se rompen en vez de doblarse.",
  "t3":"Pregunta: ¿por qué las ollas son de metal, pero sus mangos de plástico o madera?",
  "t4.wire":"Los cables eléctricos son de cobre: conduce unos 60 millones de siemens por metro, solo superado por la plata. La funda de plástico aísla y mantiene la corriente dentro.",
  "t4.foil":"El aluminio es maleable: unos rodillos lo dejan más fino que un pelo para hacer papel de cocina. Es ligero (2.7 g/cm³) y refleja el calor.",
  "t4.charcoal":"El azufre y el carbón vegetal son no metales: opacos y frágiles. Un martillo los vuelve polvo en lugar de lámina.",
  "t4.thermo":"El mercurio es el único metal líquido a temperatura ambiente. Es tóxico, por eso los termómetros modernos son digitales o de alcohol teñido. Nunca toques mercurio derramado: avisa a un adulto.",
  "c.on":"la bombilla brilla","c.off":"la bombilla no enciende","c.roll":"laminado muy fino","c.brittle":"martillo: se rompe","c.hg":"metal líquido",
  "c.same":"{m} g de cada uno","c.e":"electrones libres","c.none":"sin electrones libres",
  "c.dens":"densidad","c.mp":"punto de fusión","c.ec":"conduce electricidad","c.hc":"conduce calor",
  "q1":"En la pizarra: {m} g de {A} (densidad {da} g/cm³) y {m} g de {B} (densidad {db} g/cm³). Halla el volumen de cada uno. ¿Cuál ocupa más espacio?",
  "a1":"El {X} ocupa {r} veces más espacio","a1s":"Mismo elemento: mismo volumen",
  "q2":"Un bloque de metal mide {V} cm³ y tiene una masa de {M} g. Halla su densidad. ¿Es aluminio, hierro, cobre u oro?",
  "s2c":"El más cercano en la tabla: {X}",
  "q3":"El elemento {X} forma el óxido {ox}. Su disolución en agua cambia {lit}. ¿{X} es metal o no metal?",
  "s3a":"La disolución cambia {lit}",
  "s3b":"{ox} da una base en agua: óxido básico","s3n":"{ox} da un ácido en agua: óxido ácido",
  "a3m":"{X} es un metal","a3n":"{X} es un no metal",
  "q4":"Conductividad eléctrica: {A} {ea} MS/m, {B} {eb} MS/m. ¿Cuántas veces mejor conduce el {A}?",
  "a4":"{r} veces mejor",
  "ex.demo":"🥽 Metales en agua y ácido diluido (demostración)","t4.demo":"Demostración del profesor con gafas: la cinta de magnesio burbujea en ácido clorhídrico diluido y el cobre no. Una astilla encendida en la boca del tubo se apaga con un 'pop': el gas es hidrógeno.",
  "e.Zn":"zinc","e.Ag":"plata","v.acid":"con ácido diluido",
  "ac.v":"burbujea mucho: H₂","ac.m":"burbujea: H₂","ac.s":"pocas burbujas: H₂","ac.n":"no reacciona",
  "wa.hot":"reacciona con agua caliente","wa.steam":"solo reacciona con vapor","wa.none":"no reacciona con el agua",
  "t5":"Con ácido diluido, {A}: {ra}; {B}: {rb}. Los metales por encima del hidrógeno en la serie de reactividad desprenden hidrógeno (Mg + 2HCl → MgCl₂ + H₂). Con agua, {A}: {wa}. El sodio y el potasio reaccionan tan violentamente con agua fría que se guardan en queroseno.",
  "t6":"Los minerales son compuestos de la corteza terrestre; una mena es un mineral del que se extrae un metal de forma rentable. India extrae mineral de hierro en Odisha, Jharkhand, Chhattisgarh y Karnataka, bauxita (aluminio) en Odisha y cobre en Khetri (Rajastán); EE. UU. extrae hierro en Minnesota y cobre en Arizona.",
  "t7":"Las aleaciones son mezclas de un metal con otros metales o con un no metal: latón (cobre + zinc), bronce (cobre + estaño), acero (hierro + algo de carbono), acero inoxidable (hierro + cromo + níquel), soldadura (estaño + plomo o cobre). Una aleación suele ser más dura y resistir mejor la corrosión; el oro de 22 quilates tiene 22 partes de oro de 24.",
  "c.h2":"burbujas: H₂ (prueba del pop)","c.nor":"sin burbujas","c.demo":"🥽 demostración · HCl diluido",
  "q5":"Un grifo de latón tiene una masa de {m} g y es {p} % cobre; el resto es zinc. Halla la masa de cada metal.",
  "s5a":"Cobre: {m} × {p} ÷ 100 = {c} g","s5b":"Zinc: {m} − {c} = {z} g","a5":"{c} g de cobre, {z} g de zinc",
  "q6":"En una demostración, se vierte ácido clorhídrico diluido sobre {X}. ¿Se forma hidrógeno?",
  "s6a":"Los metales por encima del hidrógeno en la serie de reactividad desplazan el hidrógeno de los ácidos diluidos: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au.",
  "s6y":"El {X} está por encima del hidrógeno, así que reacciona.","s6n":"El {X} está por debajo del hidrógeno, así que no reacciona.","a6y":"Sí: burbujas de hidrógeno (arde con un pop)","a6n":"No reacciona"
 },
 hi:{
  "sw.i.wire":"बिजली के तार ताँबे के बने होते हैं। गंधक के क्यों नहीं?","sw.i.foil":"रसोई की पन्नी ऐलुमिनियम की होती है। यह लोहे से कैसे अलग है?","sw.i.charcoal":"गंधक और लकड़ी का कोयला देखने और छूने में बिल्कुल धातुओं जैसे नहीं लगते।","sw.i.thermo":"पुराने थर्मामीटरों में पारा होता है, एक धातु जो द्रव है।","sw.i.demo":"शिक्षक पानी और तनु अम्ल में धातुओं की तुलना करते हैं।","sw.cmp":"हम {m} g (ग्राम) {A} की तुलना {m} g {B} से करते हैं।","sw.idea":"<b>धातुओं</b> में ढीले इलेक्ट्रॉन (आवेश वाले नन्हे कण) होते हैं, इसलिए वे बिजली और ऊष्मा का चालन करती हैं, चमकती हैं और मुड़ती हैं। <b>अधातुएँ</b> अपने इलेक्ट्रॉन कसकर पकड़ती हैं: ज़्यादातर फीकी, भंगुर होती हैं और चालन नहीं करतीं।","sw.same":"दोनों {A} ({k}) हैं, इसलिए दोनों एक जैसा व्यवहार करते हैं।","sw.bothM":"दोनों <b>धातुएँ</b> हैं। {Hi}, {lo} से {rt} गुना बेहतर बिजली ले जाता है।","sw.oneM":"{M} एक <b>धातु</b> है, इसलिए वह बिजली ले जाता है। {N} एक <b>अधातु</b> है, इसलिए नहीं ले जाता।","sw.oneMC":"{M} एक <b>धातु</b> है, इसलिए वह बिजली ले जाता है। {N} एक <b>अधातु</b> है: पर ग्रेफाइट (कार्बन) फिर भी थोड़ा चालन करता है, यह मशहूर अपवाद है।","sw.bothN":"{Ac} और {B} दोनों <b>अधातुएँ</b> हैं: वे मुड़ने के बजाय टूट जाती हैं, और मुश्किल से चालन करती हैं।","sw.bothNC":"{Ac} और {B} दोनों <b>अधातुएँ</b> हैं: वे मुड़ने के बजाय टूट जाती हैं, और सिर्फ़ ग्रेफाइट (कार्बन) थोड़ा चालन करता है, यह मशहूर अपवाद है।","sw.mass":"द्रव्यमान बराबर, आकार अलग: {m} g {A} {va} cm³ जगह घेरता है, पर {m} g {B} {vb} cm³ जगह घेरता है।","sw.eqD":"दोनों का घनत्व बराबर है।","sw.denser":"{D} <b>अधिक घना</b> है: वह उतनी ही जगह में ज़्यादा द्रव्यमान भरता है।","sw.hg":"पारा ज़हरीला है: गिरे हुए पारे को कभी मत छुइए, किसी बड़े को बताइए।","sw.h2":"हाइड्रोजन गैस","sw.demo":"केवल शिक्षक प्रदर्शन, चश्मा पहनकर। तनु अम्ल में, {A}: {a}; {B}: {b}।","sw.try":"करके देखिए: एक धातु और एक अधातु चुनिए और उनकी \"{c}\" वाली पट्टियों की तुलना कीजिए।",
  "gb.l1":"मिश्रधातु की संरचना: पीतल में जस्ते के परमाणु समान आकार के ताँबे के परमाणुओं की जगह लेते हैं (प्रतिस्थापनीय मिश्रधातु); इस्पात में छोटे कार्बन परमाणु लोहे के परमाणुओं के बीच रिक्तियों में बैठते हैं (अंतराकाशी मिश्रधातु)। दोनों में परतें कम आसानी से खिसकती हैं, इसलिए मिश्रधातु शुद्ध धातु से कठोर और मज़बूत होती है।",
  "gb.lq":"परमाणु त्रिज्याएँ: {a} {ra} pm और {b} {rb} pm। {b}, {a} के साथ प्रतिस्थापनीय मिश्रधातु बनाएगा या अंतराकाशी?",
  "gb.ls":"त्रिज्या अनुपात लगभग 0.6 से कम → छोटे परमाणु रिक्तियों में बैठते हैं (अंतराकाशी); समान आकार → परमाणु जगह बदलते हैं (प्रतिस्थापनीय)",
  "gb.li":"अंतराकाशी मिश्रधातु",
  "gb.lsub":"प्रतिस्थापनीय मिश्रधातु",
  "name":"धातु और अधातु","short":"धातु बनाम अधातु",
  "fsub":"धातु: चमकीली, चालक, आघातवर्ध्य, क्षारीय ऑक्साइड · अधातु: मंद, कुचालक, भंगुर, अम्लीय ऑक्साइड",
  "idea":"धातुओं में मुक्त इलेक्ट्रॉन होते हैं जो विद्युत और ऊष्मा ले जाते हैं, इसलिए वे चालक, चमकीली और पीटकर चादर बनने वाली होती हैं। अधातुएँ अपने इलेक्ट्रॉन कसकर पकड़ती हैं: अधिकतर कुचालक और भंगुर हैं। धातु ऑक्साइड क्षारीय और अधातु ऑक्साइड अम्लीय होते हैं।",
  "p.a":"तत्व A","p.b":"तत्व B","p.m":"हर एक का द्रव्यमान",
  "ex.wire":"🔌 ताँबे का तार और गंधक","ex.foil":"🍫 ऐलुमिनियम पन्नी और लोहा","ex.charcoal":"🔥 गंधक और लकड़ी का कोयला","ex.thermo":"🌡️ पुराने थर्मामीटर का पारा",
  "e.Cu":"ताँबा","e.Al":"ऐलुमिनियम","e.Fe":"लोहा","e.Au":"सोना","e.Mg":"मैग्नीशियम","e.Hg":"पारा","e.S":"गंधक","e.C":"कार्बन (ग्रेफाइट)","e.I":"आयोडीन",
  "k.m":"धातु","k.n":"अधातु","st.l":"द्रव",
  "ox.b":"क्षारीय ऑक्साइड","ox.a":"अम्लीय ऑक्साइड","ox.am":"उभयधर्मी ऑक्साइड","ox.n":"मुश्किल से ऑक्साइड बनाता है",
  "lit.b":"लाल लिटमस को नीला","lit.a":"नीले लिटमस को लाल",
  "v.d":"घनत्व A · B","v.vol":"{m} g का आयतन","v.e":"विद्युत चालकता","v.mp":"गलनांक","v.ox":"ऑक्साइड",
  "t1":"{m} g {A} {va} cm³ घेरता है, पर {m} g {B} {vb} cm³ घेरता है: इनके घनत्व {da} और {db} g/cm³ हैं।",
  "t2mm":"दोनों मुक्त इलेक्ट्रॉन वाली धातुएँ हैं। {X} विद्युत को {Y} से {r} गुना बेहतर चलाता है।",
  "t2mn":"{M} धातु है: इसके मुक्त इलेक्ट्रॉन धारा और ऊष्मा ले जाते हैं। {N} अधातु है: इसके इलेक्ट्रॉन कसकर बँधे हैं, इसलिए यह कुचालक है।",
  "t2c":"{M} धातु है और अच्छा चालक है। {N} अधातु है, फिर भी ग्रेफाइट थोड़ा चालक है: इसकी परतों में ढीले इलेक्ट्रॉन हैं। यही प्रसिद्ध अपवाद है।",
  "t2nn":"{A} और {B} दोनों अधातु हैं: लगभग कोई मुक्त इलेक्ट्रॉन नहीं, इसलिए ये कुचालक हैं और मुड़ने के बजाय टूट जाते हैं।",
  "t3":"पूछिए: खाना पकाने के बर्तन धातु के, पर उनके हत्थे प्लास्टिक या लकड़ी के क्यों होते हैं?",
  "t4.wire":"बिजली के तार ताँबे के होते हैं: यह लगभग 6 करोड़ सीमेंस प्रति मीटर चालकता रखता है, चाँदी के बाद सबसे अधिक। प्लास्टिक का आवरण कुचालक है और धारा को अंदर रखता है।",
  "t4.foil":"ऐलुमिनियम आघातवर्ध्य है: बेलन इसे बाल से भी पतला दबाकर रसोई की पन्नी बनाते हैं। यह हल्का (2.7 g/cm³) है और ऊष्मा परावर्तित करता है।",
  "t4.charcoal":"गंधक और लकड़ी का कोयला अधातु हैं: मंद और भंगुर। हथौड़ा इन्हें चादर नहीं, चूर्ण बना देता है।",
  "t4.thermo":"पारा कमरे के ताप पर द्रव रहने वाली एकमात्र धातु है। यह विषैला है, इसलिए नए थर्मामीटर डिजिटल या रंगीन ऐल्कोहॉल वाले होते हैं। गिरे पारे को कभी न छुएँ: किसी बड़े को बताएँ।",
  "c.on":"बल्ब जलता है","c.off":"बल्ब नहीं जलता","c.roll":"बेलकर पतली पन्नी","c.brittle":"हथौड़ा: टूट जाता है","c.hg":"द्रव धातु",
  "c.same":"हर एक {m} g","c.e":"मुक्त इलेक्ट्रॉन","c.none":"मुक्त इलेक्ट्रॉन नहीं",
  "c.dens":"घनत्व","c.mp":"गलनांक","c.ec":"विद्युत चालकता","c.hc":"ऊष्मा चालकता",
  "q1":"बोर्ड पर: {m} g {A} (घनत्व {da} g/cm³) और {m} g {B} (घनत्व {db} g/cm³)। दोनों का आयतन ज्ञात कीजिए। कौन अधिक जगह घेरता है?",
  "a1":"{X} {r} गुना अधिक जगह घेरता है","a1s":"एक ही तत्व: आयतन बराबर",
  "q2":"एक धातु के गुटके का आयतन {V} cm³ और द्रव्यमान {M} g है। घनत्व ज्ञात कीजिए। यह ऐलुमिनियम, लोहा, ताँबा या सोना है?",
  "s2c":"तालिका में सबसे निकट: {X}",
  "q3":"तत्व {X} ऑक्साइड {ox} बनाता है। इसका जलीय विलयन {lit} कर देता है। {X} धातु है या अधातु?",
  "s3a":"विलयन {lit} कर देता है",
  "s3b":"{ox} पानी में क्षारक देता है: क्षारीय ऑक्साइड","s3n":"{ox} पानी में अम्ल देता है: अम्लीय ऑक्साइड",
  "a3m":"{X} धातु है","a3n":"{X} अधातु है",
  "q4":"विद्युत चालकता: {A} {ea} MS/m, {B} {eb} MS/m। {A} कितने गुना बेहतर चालक है?",
  "a4":"{r} गुना बेहतर",
  "ex.demo":"🥽 पानी और तनु अम्ल में धातुएँ (शिक्षक प्रदर्शन)","t4.demo":"चश्मा पहनकर शिक्षक प्रदर्शन: तनु हाइड्रोक्लोरिक अम्ल में मैग्नीशियम का फीता बुलबुले देता है, ताँबा नहीं। नली के मुँह पर जलती तीली 'पॉप' की आवाज़ के साथ बुझती है: गैस हाइड्रोजन है।",
  "e.Zn":"जस्ता","e.Ag":"चाँदी","v.acid":"तनु अम्ल के साथ",
  "ac.v":"तेज़ बुलबुले: H₂","ac.m":"बुलबुले: H₂","ac.s":"धीमे बुलबुले: H₂","ac.n":"कोई अभिक्रिया नहीं",
  "wa.hot":"गरम पानी से अभिक्रिया","wa.steam":"केवल भाप से अभिक्रिया","wa.none":"पानी से कोई अभिक्रिया नहीं",
  "t5":"तनु अम्ल के साथ, {A}: {ra}; {B}: {rb}। अभिक्रियाशीलता श्रेणी में हाइड्रोजन से ऊपर की धातुएँ हाइड्रोजन गैस देती हैं (Mg + 2H⁠Cl → MgCl₂ + H₂)। पानी के साथ, {A}: {wa}। सोडियम और पोटैशियम ठंडे पानी से इतनी तेज़ी से अभिक्रिया करते हैं कि उन्हें मिट्टी के तेल में रखा जाता है।",
  "t6":"खनिज पृथ्वी की पर्पटी में पाए जाने वाले यौगिक हैं; अयस्क वह खनिज है जिससे धातु लाभ के साथ निकाली जा सके। भारत में लौह अयस्क ओडिशा, झारखंड, छत्तीसगढ़ और कर्नाटक में, बॉक्साइट (ऐलुमिनियम) ओडिशा में और ताँबा राजस्थान के खेतड़ी में निकाला जाता है; अमेरिका में लौह अयस्क मिनेसोटा और ताँबा एरिज़ोना में।",
  "t7":"मिश्रधातु किसी धातु का दूसरी धातुओं या एक अधातु के साथ मिश्रण है: पीतल (ताँबा + जस्ता), काँसा (ताँबा + टिन), इस्पात (लोहा + थोड़ा कार्बन), स्टेनलेस स्टील (लोहा + क्रोमियम + निकेल), टाँका (टिन + सीसा या ताँबा)। मिश्रधातु प्रायः अधिक कठोर होती है और संक्षारण कम होता है; 22 कैरेट सोने में 24 में से 22 भाग सोना है।",
  "c.h2":"बुलबुले: H₂ (पॉप परीक्षण)","c.nor":"बुलबुले नहीं","c.demo":"🥽 शिक्षक प्रदर्शन · तनु H⁠Cl",
  "q5":"पीतल की एक टोंटी का द्रव्यमान {m} g है और उसमें {p} % ताँबा है; बाकी जस्ता है। हर धातु का द्रव्यमान ज्ञात कीजिए।",
  "s5a":"ताँबा: {m} × {p} ÷ 100 = {c} g","s5b":"जस्ता: {m} − {c} = {z} g","a5":"{c} g ताँबा, {z} g जस्ता",
  "q6":"शिक्षक प्रदर्शन में {X} पर तनु हाइड्रोक्लोरिक अम्ल डाला जाता है। क्या हाइड्रोजन गैस बनेगी?",
  "s6a":"अभिक्रियाशीलता श्रेणी में हाइड्रोजन से ऊपर की धातुएँ तनु अम्लों से हाइड्रोजन विस्थापित करती हैं: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au।",
  "s6y":"{X} हाइड्रोजन से ऊपर है, इसलिए अभिक्रिया करता है।","s6n":"{X} हाइड्रोजन से नीचे है, इसलिए अभिक्रिया नहीं करता।","a6y":"हाँ: हाइड्रोजन के बुलबुले (पॉप के साथ जलती है)","a6n":"कोई अभिक्रिया नहीं"
 },
 te:{
  "sw.i.wire":"విద్యుత్ తీగలు రాగితో చేస్తారు. గంధకంతో ఎందుకు చేయరు?","sw.i.foil":"వంటింటి రేకు అల్యూమినియం. ఇది ఇనుము నుంచి ఎలా భిన్నం?","sw.i.charcoal":"గంధకం, బొగ్గు చూడటానికి, తాకడానికి లోహాల్లా అస్సలు ఉండవు.","sw.i.thermo":"పాత థర్మామీటర్లలో పాదరసం ఉంటుంది, అది ద్రవంగా ఉండే లోహం.","sw.i.demo":"ఉపాధ్యాయులు నీటిలో, విలీన ఆమ్లంలో లోహాలను పోల్చి చూపిస్తారు.","sw.cmp":"మనం {m} g (గ్రాములు) {A} ను {m} g {B} తో పోలుస్తున్నాం.","sw.idea":"<b>లోహాలలో</b> వదులుగా ఉండే ఎలక్ట్రాన్లు (ఆవేశం ఉన్న చిన్న కణాలు) ఉంటాయి, కాబట్టి అవి విద్యుత్తును, వేడిని ప్రసరింపజేస్తాయి, మెరుస్తాయి, వంగుతాయి. <b>అలోహాలు</b> తమ ఎలక్ట్రాన్లను గట్టిగా పట్టుకుంటాయి: చాలావరకు మెరుపు లేనివి, పెళుసైనవి, ప్రసరింపజేయవు.","sw.same":"రెండూ {A} ({k}), కాబట్టి రెండూ ఒకేలా ప్రవర్తిస్తాయి.","sw.bothM":"రెండూ <b>లోహాలే</b>. {Hi}, {lo} కంటే {rt} రెట్లు బాగా విద్యుత్తును మోస్తుంది.","sw.oneM":"{M} ఒక <b>లోహం</b>, కాబట్టి అది విద్యుత్తును మోస్తుంది. {N} ఒక <b>అలోహం</b>, కాబట్టి మోయదు.","sw.oneMC":"{M} ఒక <b>లోహం</b>, కాబట్టి అది విద్యుత్తును మోస్తుంది. {N} ఒక <b>అలోహం</b>: కానీ గ్రాఫైట్ (కార్బన్) కొంచెం ప్రసరింపజేస్తుంది, ఇది ప్రసిద్ధ మినహాయింపు.","sw.bothN":"{Ac}, {B} రెండూ <b>అలోహాలు</b>: అవి వంగకుండా విరిగిపోతాయి, దాదాపు ప్రసరింపజేయవు.","sw.bothNC":"{Ac}, {B} రెండూ <b>అలోహాలు</b>: అవి వంగకుండా విరిగిపోతాయి, గ్రాఫైట్ (కార్బన్) మాత్రమే కొంచెం ప్రసరింపజేస్తుంది, ఇది ప్రసిద్ధ మినహాయింపు.","sw.mass":"ద్రవ్యరాశి ఒకటే, పరిమాణం వేరు: {m} g {A} {va} cm³ స్థలం ఆక్రమిస్తుంది, కానీ {m} g {B} {vb} cm³ స్థలం ఆక్రమిస్తుంది.","sw.eqD":"రెండింటి సాంద్రత సమానం.","sw.denser":"{D} <b>ఎక్కువ సాంద్రత</b> కలది: అదే స్థలంలో ఎక్కువ ద్రవ్యరాశిని నింపుతుంది.","sw.hg":"పాదరసం విషపూరితం: ఒలికిన పాదరసాన్ని ఎప్పుడూ తాకకండి, పెద్దవారికి చెప్పండి.","sw.h2":"హైడ్రోజన్ వాయువు","sw.demo":"కళ్లద్దాలతో చేసే ఉపాధ్యాయ ప్రదర్శన మాత్రమే. విలీన ఆమ్లంలో, {A}: {a}; {B}: {b}.","sw.try":"ప్రయత్నించండి: ఒక లోహాన్ని, ఒక అలోహాన్ని ఎంచుకుని వాటి \"{c}\" పట్టీలను పోల్చండి.",
  "gb.l1":"మిశ్రలోహ నిర్మాణం: ఇత్తడిలో జింక్ పరమాణువులు ఒకే పరిమాణం గల రాగి పరమాణువుల స్థానాన్ని తీసుకుంటాయి (ప్రతిక్షేపక మిశ్రలోహం); ఉక్కులో చిన్న కార్బన్ పరమాణువులు ఇనుప పరమాణువుల మధ్య ఖాళీలలో కూర్చుంటాయి (అంతరాళ మిశ్రలోహం). రెండింట్లోనూ పొరలు సులభంగా జారవు, కాబట్టి మిశ్రలోహం శుద్ధ లోహం కంటే గట్టిగా, బలంగా ఉంటుంది.",
  "gb.lq":"పరమాణు వ్యాసార్ధాలు: {a} {ra} pm, {b} {rb} pm. {b}, {a} తో ప్రతిక్షేపక మిశ్రలోహం ఏర్పరుస్తుందా, అంతరాళ మిశ్రలోహమా?",
  "gb.ls":"వ్యాసార్ధ నిష్పత్తి సుమారు 0.6 కంటే తక్కువ → చిన్న పరమాణువులు ఖాళీలలో కూర్చుంటాయి (అంతరాళ); ఒకే పరిమాణం → పరమాణువులు స్థానం మార్చుకుంటాయి (ప్రతిక్షేపక)",
  "gb.li":"అంతరాళ మిశ్రలోహం",
  "gb.lsub":"ప్రతిక్షేపక మిశ్రలోహం",
  "name":"లోహాలు, అలోహాలు","short":"లోహం vs అలోహం",
  "fsub":"లోహాలు: మెరుపు, వాహకాలు, స్తరణీయత, క్షార ఆక్సైడ్లు · అలోహాలు: మెరుపు లేదు, అవాహకాలు, పెళుసు, ఆమ్ల ఆక్సైడ్లు",
  "idea":"లోహాలలో స్వేచ్ఛా ఎలక్ట్రాన్లు విద్యుత్తును, ఉష్ణాన్ని మోస్తాయి: అందుకే అవి వాహకాలు, మెరుస్తాయి, రేకులుగా సాగుతాయి. అలోహాలు ఎలక్ట్రాన్లను గట్టిగా పట్టుకుంటాయి: చాలావరకు అవాహకాలు, పెళుసు. లోహ ఆక్సైడ్లు క్షారాలు, అలోహ ఆక్సైడ్లు ఆమ్లాలు.",
  "p.a":"మూలకం A","p.b":"మూలకం B","p.m":"ఒక్కొక్కటి ద్రవ్యరాశి",
  "ex.wire":"🔌 రాగి తీగ, గంధకం","ex.foil":"🍫 అల్యూమినియం రేకు, ఇనుము","ex.charcoal":"🔥 గంధకం, బొగ్గు","ex.thermo":"🌡️ పాత థర్మామీటర్‌లో పాదరసం",
  "e.Cu":"రాగి","e.Al":"అల్యూమినియం","e.Fe":"ఇనుము","e.Au":"బంగారం","e.Mg":"మెగ్నీషియం","e.Hg":"పాదరసం","e.S":"గంధకం","e.C":"కార్బన్ (గ్రాఫైట్)","e.I":"అయోడిన్",
  "k.m":"లోహం","k.n":"అలోహం","st.l":"ద్రవం",
  "ox.b":"క్షార ఆక్సైడ్","ox.a":"ఆమ్ల ఆక్సైడ్","ox.am":"ద్విస్వభావ ఆక్సైడ్","ox.n":"ఆక్సైడ్ దాదాపు ఏర్పడదు",
  "lit.b":"ఎరుపు లిట్మస్‌ను నీలంగా","lit.a":"నీలి లిట్మస్‌ను ఎరుపుగా",
  "v.d":"సాంద్రత A · B","v.vol":"{m} g ఘనపరిమాణం","v.e":"విద్యుత్ వాహకత","v.mp":"ద్రవీభవన స్థానం","v.ox":"ఆక్సైడ్",
  "t1":"{m} g {A} {va} cm³ ఆక్రమిస్తుంది, కానీ {m} g {B} {vb} cm³ ఆక్రమిస్తుంది: వాటి సాంద్రతలు {da}, {db} g/cm³.",
  "t2mm":"రెండూ స్వేచ్ఛా ఎలక్ట్రాన్లు ఉన్న లోహాలే. {X} విద్యుత్తును {Y} కంటే {r} రెట్లు బాగా ప్రవహింపజేస్తుంది.",
  "t2mn":"{M} లోహం: దాని స్వేచ్ఛా ఎలక్ట్రాన్లు విద్యుత్తును, ఉష్ణాన్ని మోస్తాయి. {N} అలోహం: ఎలక్ట్రాన్లు గట్టిగా బంధించబడి ఉంటాయి, అందుకే అది అవాహకం.",
  "t2c":"{M} లోహం, మంచి వాహకం. {N} అలోహం, అయినా గ్రాఫైట్ కొంచెం విద్యుత్తును ప్రవహింపజేస్తుంది: దాని పొరల్లో వదులు ఎలక్ట్రాన్లు ఉన్నాయి. ఇదే ప్రసిద్ధ మినహాయింపు.",
  "t2nn":"{A}, {B} రెండూ అలోహాలు: స్వేచ్ఛా ఎలక్ట్రాన్లు దాదాపు లేవు, కాబట్టి అవాహకాలు; వంగకుండా విరిగిపోతాయి.",
  "t3":"అడగండి: వంట పాత్రలు లోహంతో, కానీ వాటి పిడులు ప్లాస్టిక్ లేదా చెక్కతో ఎందుకు చేస్తారు?",
  "t4.wire":"విద్యుత్ తీగలు రాగితో చేస్తారు: దాని వాహకత సుమారు 6 కోట్ల సీమెన్స్ ప్రతి మీటరు, వెండి తర్వాత అత్యధికం. ప్లాస్టిక్ పూత అవాహకం, విద్యుత్తును లోపలే ఉంచుతుంది.",
  "t4.foil":"అల్యూమినియం స్తరణీయం: రోలర్లు దాన్ని వెంట్రుక కంటే పలుచగా నొక్కి వంటింటి రేకు చేస్తాయి. ఇది తేలిక (2.7 g/cm³), ఉష్ణాన్ని పరావర్తనం చేస్తుంది.",
  "t4.charcoal":"గంధకం, బొగ్గు అలోహాలు: మెరుపు లేదు, పెళుసు. సుత్తి దెబ్బకు అవి రేకుగా కాక పొడిగా మారతాయి.",
  "t4.thermo":"గది ఉష్ణోగ్రత వద్ద ద్రవంగా ఉండే ఏకైక లోహం పాదరసం. ఇది విషపూరితం, అందుకే కొత్త థర్మామీటర్లు డిజిటల్ లేదా రంగు ఆల్కహాల్‌తో ఉంటాయి. ఒలికిన పాదరసాన్ని ఎప్పుడూ తాకవద్దు: పెద్దవారికి చెప్పండి.",
  "c.on":"బల్బు వెలుగుతుంది","c.off":"బల్బు వెలగదు","c.roll":"పలుచని రేకుగా","c.brittle":"సుత్తి: ముక్కలవుతుంది","c.hg":"ద్రవ లోహం",
  "c.same":"ఒక్కొక్కటి {m} g","c.e":"స్వేచ్ఛా ఎలక్ట్రాన్లు","c.none":"స్వేచ్ఛా ఎలక్ట్రాన్లు లేవు",
  "c.dens":"సాంద్రత","c.mp":"ద్రవీభవన స్థానం","c.ec":"విద్యుత్ వాహకత","c.hc":"ఉష్ణ వాహకత",
  "q1":"బోర్డుపై: {m} g {A} (సాంద్రత {da} g/cm³), {m} g {B} (సాంద్రత {db} g/cm³). ఒక్కొక్కదాని ఘనపరిమాణం కనుగొనండి. ఏది ఎక్కువ స్థలం ఆక్రమిస్తుంది?",
  "a1":"{X} {r} రెట్లు ఎక్కువ స్థలం ఆక్రమిస్తుంది","a1s":"ఒకే మూలకం: ఘనపరిమాణం సమానం",
  "q2":"ఒక లోహపు దిమ్మె ఘనపరిమాణం {V} cm³, ద్రవ్యరాశి {M} g. దాని సాంద్రత కనుగొనండి. అది అల్యూమినియమా, ఇనుమా, రాగియా, బంగారమా?",
  "s2c":"పట్టికలో దగ్గరగా ఉన్నది: {X}",
  "q3":"మూలకం {X} ఆక్సైడ్ {ox} ను ఏర్పరుస్తుంది. దాని జల ద్రావణం {lit} మారుస్తుంది. {X} లోహమా, అలోహమా?",
  "s3a":"ద్రావణం {lit} మారుస్తుంది",
  "s3b":"{ox} నీటిలో క్షారం ఇస్తుంది: క్షార ఆక్సైడ్","s3n":"{ox} నీటిలో ఆమ్లం ఇస్తుంది: ఆమ్ల ఆక్సైడ్",
  "a3m":"{X} లోహం","a3n":"{X} అలోహం",
  "q4":"విద్యుత్ వాహకత: {A} {ea} MS/m, {B} {eb} MS/m. {A} ఎన్ని రెట్లు బాగా ప్రవహింపజేస్తుంది?",
  "a4":"{r} రెట్లు మెరుగు",
  "ex.demo":"🥽 నీటిలో, విలీన ఆమ్లంలో లోహాలు (ఉపాధ్యాయ ప్రదర్శన)","t4.demo":"కళ్లద్దాలతో ఉపాధ్యాయ ప్రదర్శన: విలీన హైడ్రోక్లోరిక్ ఆమ్లంలో మెగ్నీషియం రిబ్బను బుడగలు ఇస్తుంది, రాగి ఇవ్వదు. గొట్టం మూతి వద్ద మండే పుల్ల 'టప్' అనే శబ్దంతో ఆరిపోతుంది: వాయువు హైడ్రోజన్.",
  "e.Zn":"జింక్","e.Ag":"వెండి","v.acid":"విలీన ఆమ్లంతో",
  "ac.v":"వేగంగా బుడగలు: H₂","ac.m":"బుడగలు: H₂","ac.s":"నెమ్మదిగా బుడగలు: H₂","ac.n":"చర్య లేదు",
  "wa.hot":"వేడి నీటితో చర్య","wa.steam":"నీటి ఆవిరితో మాత్రమే చర్య","wa.none":"నీటితో చర్య లేదు",
  "t5":"విలీన ఆమ్లంతో, {A}: {ra}; {B}: {rb}. చర్యాశీలత శ్రేణిలో హైడ్రోజన్ కంటే పైన ఉన్న లోహాలు హైడ్రోజన్ వాయువు ఇస్తాయి (Mg + 2H⁠Cl → MgCl₂ + H₂). నీటితో, {A}: {wa}. సోడియం, పొటాషియం చల్లని నీటితో ఎంత తీవ్రంగా చర్య జరుపుతాయంటే వాటిని కిరోసిన్‌లో ఉంచుతారు.",
  "t6":"ఖనిజాలు భూపటలంలో దొరికే సమ్మేళనాలు; లాభదాయకంగా లోహాన్ని తీయగలిగే ఖనిజం ధాతువు. భారతదేశంలో ఇనుప ధాతువును ఒడిశా, జార్ఖండ్, ఛత్తీస్‌గఢ్, కర్ణాటకల్లో, బాక్సైట్ (అల్యూమినియం) ఒడిశాలో, రాగిని రాజస్థాన్‌లోని ఖేత్రిలో తవ్వుతారు; అమెరికాలో ఇనుప ధాతువు మిన్నెసోటాలో, రాగి అరిజోనాలో.",
  "t7":"మిశ్రలోహాలు ఒక లోహాన్ని ఇతర లోహాలతో లేదా ఒక అలోహంతో కలిపిన మిశ్రమాలు: ఇత్తడి (రాగి + జింక్), కంచు (రాగి + తగరం), ఉక్కు (ఇనుము + కొంచెం కార్బన్), స్టెయిన్‌లెస్ స్టీల్ (ఇనుము + క్రోమియం + నికెల్), టంకం (తగరం + సీసం లేదా రాగి). మిశ్రలోహం సాధారణంగా గట్టిది, క్షయానికి తట్టుకుంటుంది; 22 క్యారెట్ బంగారంలో 24 లో 22 భాగాలు బంగారం.",
  "c.h2":"బుడగలు: H₂ (టప్ పరీక్ష)","c.nor":"బుడగలు లేవు","c.demo":"🥽 ఉపాధ్యాయ ప్రదర్శన · విలీన H⁠Cl",
  "q5":"ఒక ఇత్తడి కుళాయి ద్రవ్యరాశి {m} g, అందులో {p} % రాగి; మిగతాది జింక్. ఒక్కో లోహం ద్రవ్యరాశి కనుగొనండి.",
  "s5a":"రాగి: {m} × {p} ÷ 100 = {c} g","s5b":"జింక్: {m} − {c} = {z} g","a5":"{c} g రాగి, {z} g జింక్",
  "q6":"ఉపాధ్యాయ ప్రదర్శనలో {X} పై విలీన హైడ్రోక్లోరిక్ ఆమ్లం పోస్తారు. హైడ్రోజన్ వాయువు ఏర్పడుతుందా?",
  "s6a":"చర్యాశీలత శ్రేణిలో హైడ్రోజన్ కంటే పైన ఉన్న లోహాలు విలీన ఆమ్లాల నుండి హైడ్రోజన్‌ను స్థానభ్రంశం చేస్తాయి: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au.",
  "s6y":"{X} హైడ్రోజన్ కంటే పైన ఉంది, కాబట్టి చర్య జరుపుతుంది.","s6n":"{X} హైడ్రోజన్ కంటే కింద ఉంది, కాబట్టి చర్య జరపదు.","a6y":"అవును: హైడ్రోజన్ బుడగలు (టప్ మని మండుతుంది)","a6n":"చర్య లేదు"
 },
 ta:{
  "sw.i.wire":"மின் கம்பிகள் தாமிரத்தால் ஆனவை. கந்தகத்தால் ஏன் இல்லை?","sw.i.foil":"சமையலறைத் தாள் அலுமினியம். அது இரும்பிலிருந்து எப்படி வேறுபடுகிறது?","sw.i.charcoal":"கந்தகமும் கரியும் பார்க்கவும் தொடவும் உலோகங்களைப் போல இல்லவே இல்லை.","sw.i.thermo":"பழைய வெப்பமானிகளில் பாதரசம் உள்ளது, அது திரவமாக இருக்கும் ஓர் உலோகம்.","sw.i.demo":"ஆசிரியர் நீரிலும் நீர்த்த அமிலத்திலும் உலோகங்களை ஒப்பிடுகிறார்.","sw.cmp":"நாம் {m} g (கிராம்) {A} ஐ {m} g {B} உடன் ஒப்பிடுகிறோம்.","sw.idea":"<b>உலோகங்களில்</b> தளர்வான எலக்ட்ரான்கள் (மின்சுமை கொண்ட சிறு துகள்கள்) உள்ளன, எனவே அவை மின்சாரத்தையும் வெப்பத்தையும் கடத்துகின்றன, பளபளக்கின்றன, வளைகின்றன. <b>அலோகங்கள்</b> தங்கள் எலக்ட்ரான்களை இறுக்கமாகப் பிடிக்கின்றன: பெரும்பாலானவை மங்கலானவை, நொறுங்கக்கூடியவை, கடத்தாதவை.","sw.same":"இரண்டும் {A} ({k}), எனவே இரண்டும் ஒரே மாதிரி நடந்துகொள்கின்றன.","sw.bothM":"இரண்டும் <b>உலோகங்கள்</b>. {Hi}, {lo} ஐ விட {rt} மடங்கு நன்றாக மின்சாரத்தைக் கடத்துகிறது.","sw.oneM":"{M} ஓர் <b>உலோகம்</b>, எனவே அது மின்சாரத்தைக் கடத்துகிறது. {N} ஓர் <b>அலோகம்</b>, எனவே கடத்தாது.","sw.oneMC":"{M} ஓர் <b>உலோகம்</b>, எனவே அது மின்சாரத்தைக் கடத்துகிறது. {N} ஓர் <b>அலோகம்</b>: ஆனால் கிராஃபைட் (கார்பன்) சிறிது கடத்துகிறது, இது புகழ்பெற்ற விதிவிலக்கு.","sw.bothN":"{Ac}, {B} இரண்டும் <b>அலோகங்கள்</b>: அவை வளையாமல் உடைகின்றன, அரிதாகவே கடத்துகின்றன.","sw.bothNC":"{Ac}, {B} இரண்டும் <b>அலோகங்கள்</b>: அவை வளையாமல் உடைகின்றன, கிராஃபைட் (கார்பன்) மட்டுமே சிறிது கடத்துகிறது, இது புகழ்பெற்ற விதிவிலக்கு.","sw.mass":"நிறை ஒன்றே, அளவு வேறு: {m} g {A} {va} cm³ இடத்தை நிரப்புகிறது, ஆனால் {m} g {B} {vb} cm³ இடத்தை நிரப்புகிறது.","sw.eqD":"இரண்டின் அடர்த்தியும் சமம்.","sw.denser":"{D} <b>அதிக அடர்த்தி</b> கொண்டது: அதே இடத்தில் அதிக நிறையை அடைக்கிறது.","sw.hg":"பாதரசம் நச்சானது: சிந்திய பாதரசத்தை ஒருபோதும் தொடாதீர்கள், பெரியவரிடம் சொல்லுங்கள்.","sw.h2":"ஹைட்ரஜன் வாயு","sw.demo":"கண்ணாடி அணிந்து செய்யும் ஆசிரியர் செய்முறை மட்டும். நீர்த்த அமிலத்தில், {A}: {a}; {B}: {b}.","sw.try":"முயன்று பாருங்கள்: ஓர் உலோகத்தையும் ஓர் அலோகத்தையும் தேர்ந்தெடுத்து அவற்றின் \"{c}\" பட்டைகளை ஒப்பிடுங்கள்.",
  "gb.l1":"உலோகக் கலவை அமைப்பு: பித்தளையில் துத்தநாக அணுக்கள் ஒத்த அளவுள்ள செம்பு அணுக்களின் இடத்தைப் பிடிக்கின்றன (பதிலீட்டுக் கலவை); எஃகில் சிறிய கார்பன் அணுக்கள் இரும்பு அணுக்களுக்கிடையே உள்ள இடைவெளிகளில் அமர்கின்றன (இடைச்செருகல் கலவை). இரண்டிலும் அடுக்குகள் எளிதில் நழுவுவதில்லை, எனவே கலவை தூய உலோகத்தைவிடக் கடினமானது, வலிமையானது.",
  "gb.lq":"அணு ஆரங்கள்: {a} {ra} pm, {b} {rb} pm. {b}, {a} உடன் பதிலீட்டுக் கலவையா, இடைச்செருகல் கலவையா உருவாக்கும்?",
  "gb.ls":"ஆர விகிதம் சுமார் 0.6 க்குக் குறைவு → சிறிய அணுக்கள் இடைவெளிகளில் அமரும் (இடைச்செருகல்); ஒத்த அளவு → அணுக்கள் இடம் மாறும் (பதிலீடு)",
  "gb.li":"இடைச்செருகல் கலவை",
  "gb.lsub":"பதிலீட்டுக் கலவை",
  "name":"உலோகங்களும் அலோகங்களும்","short":"உலோகம் vs அலோகம்",
  "fsub":"உலோகங்கள்: பளபளப்பு, கடத்திகள், தகடாகும், கார ஆக்சைடுகள் · அலோகங்கள்: மங்கல், அரிதிற்கடத்திகள், நொறுங்கும், அமில ஆக்சைடுகள்",
  "idea":"உலோகங்களில் உள்ள கட்டற்ற எலக்ட்ரான்கள் மின்சாரத்தையும் வெப்பத்தையும் கடத்துகின்றன: அதனால் அவை கடத்திகள், பளபளக்கும், தகடாக அடிக்கலாம். அலோகங்கள் எலக்ட்ரான்களை இறுக்கமாகப் பிடிக்கின்றன: பெரும்பாலும் அரிதிற்கடத்திகள், நொறுங்கும். உலோக ஆக்சைடுகள் காரத்தன்மை, அலோக ஆக்சைடுகள் அமிலத்தன்மை கொண்டவை.",
  "p.a":"தனிமம் A","p.b":"தனிமம் B","p.m":"ஒவ்வொன்றின் நிறை",
  "ex.wire":"🔌 செப்புக் கம்பியும் கந்தகமும்","ex.foil":"🍫 அலுமினியத் தாளும் இரும்பும்","ex.charcoal":"🔥 கந்தகமும் கரியும்","ex.thermo":"🌡️ பழைய வெப்பமானியில் பாதரசம்",
  "e.Cu":"தாமிரம்","e.Al":"அலுமினியம்","e.Fe":"இரும்பு","e.Au":"தங்கம்","e.Mg":"மெக்னீசியம்","e.Hg":"பாதரசம்","e.S":"கந்தகம்","e.C":"கார்பன் (கிராஃபைட்)","e.I":"அயோடின்",
  "k.m":"உலோகம்","k.n":"அலோகம்","st.l":"திரவம்",
  "ox.b":"கார ஆக்சைடு","ox.a":"அமில ஆக்சைடு","ox.am":"ஈரியல்பு ஆக்சைடு","ox.n":"ஆக்சைடு அரிதாகவே உருவாகும்",
  "lit.b":"சிவப்பு லிட்மஸை நீலமாக","lit.a":"நீல லிட்மஸைச் சிவப்பாக",
  "v.d":"அடர்த்தி A · B","v.vol":"{m} g இன் கனஅளவு","v.e":"மின் கடத்துத்திறன்","v.mp":"உருகுநிலை","v.ox":"ஆக்சைடு",
  "t1":"{m} g {A} {va} cm³ இடம் எடுக்கிறது, ஆனால் {m} g {B} {vb} cm³ இடம் எடுக்கிறது: அவற்றின் அடர்த்திகள் {da}, {db} g/cm³.",
  "t2mm":"இரண்டும் கட்டற்ற எலக்ட்ரான்கள் கொண்ட உலோகங்கள். {X}, {Y} ஐவிட {r} மடங்கு நன்றாக மின்சாரத்தைக் கடத்துகிறது.",
  "t2mn":"{M} ஓர் உலோகம்: அதன் கட்டற்ற எலக்ட்ரான்கள் மின்னோட்டத்தையும் வெப்பத்தையும் கடத்துகின்றன. {N} ஓர் அலோகம்: எலக்ட்ரான்கள் இறுக்கமாகப் பிணைந்துள்ளன, அதனால் அது அரிதிற்கடத்தி.",
  "t2c":"{M} ஓர் உலோகம், நன்றாகக் கடத்தும். {N} ஓர் அலோகம், ஆனாலும் கிராஃபைட் சிறிது கடத்தும்: அதன் அடுக்குகளில் தளர்வான எலக்ட்ரான்கள் உள்ளன. இதுவே புகழ்பெற்ற விதிவிலக்கு.",
  "t2nn":"{A}, {B} இரண்டும் அலோகங்கள்: கட்டற்ற எலக்ட்ரான்கள் கிட்டத்தட்ட இல்லை, எனவே அரிதிற்கடத்திகள்; வளையாமல் உடைகின்றன.",
  "t3":"கேளுங்கள்: சமையல் பாத்திரங்கள் உலோகத்தால், ஆனால் அவற்றின் கைப்பிடிகள் பிளாஸ்டிக் அல்லது மரத்தால் ஏன் செய்யப்படுகின்றன?",
  "t4.wire":"மின் கம்பிகள் தாமிரத்தால் ஆனவை: அதன் கடத்துத்திறன் சுமார் 6 கோடி சீமென்ஸ் ஒரு மீட்டருக்கு, வெள்ளிக்கு அடுத்தது. பிளாஸ்டிக் உறை அரிதிற்கடத்தி, மின்னோட்டத்தை உள்ளே வைக்கிறது.",
  "t4.foil":"அலுமினியம் தகடாகும் தன்மை கொண்டது: உருளைகள் அதை முடியைவிட மெலிதாக அழுத்திச் சமையலறைத் தாளாக்குகின்றன. இது இலேசானது (2.7 g/cm³), வெப்பத்தை எதிரொளிக்கும்.",
  "t4.charcoal":"கந்தகமும் கரியும் அலோகங்கள்: மங்கலானவை, நொறுங்கும். சுத்தியால் அடித்தால் தகடாகாமல் தூளாகின்றன.",
  "t4.thermo":"அறை வெப்பநிலையில் திரவமாக உள்ள ஒரே உலோகம் பாதரசம். இது நச்சுத்தன்மை கொண்டது, எனவே புதிய வெப்பமானிகள் டிஜிட்டல் அல்லது வண்ண ஆல்கஹால் கொண்டவை. சிந்திய பாதரசத்தைத் தொடாதீர்கள்: பெரியவரிடம் சொல்லுங்கள்.",
  "c.on":"விளக்கு எரிகிறது","c.off":"விளக்கு எரியவில்லை","c.roll":"மெல்லிய தாளாக","c.brittle":"சுத்தி: நொறுங்குகிறது","c.hg":"திரவ உலோகம்",
  "c.same":"ஒவ்வொன்றும் {m} g","c.e":"கட்டற்ற எலக்ட்ரான்கள்","c.none":"கட்டற்ற எலக்ட்ரான் இல்லை",
  "c.dens":"அடர்த்தி","c.mp":"உருகுநிலை","c.ec":"மின் கடத்தல்","c.hc":"வெப்பக் கடத்தல்",
  "q1":"பலகையில்: {m} g {A} (அடர்த்தி {da} g/cm³), {m} g {B} (அடர்த்தி {db} g/cm³). ஒவ்வொன்றின் கனஅளவைக் காண்க. எது அதிக இடம் எடுக்கும்?",
  "a1":"{X} {r} மடங்கு அதிக இடம் எடுக்கும்","a1s":"ஒரே தனிமம்: கனஅளவு சமம்",
  "q2":"ஓர் உலோகக் கட்டியின் கனஅளவு {V} cm³, நிறை {M} g. அதன் அடர்த்தியைக் காண்க. அது அலுமினியமா, இரும்பா, தாமிரமா, தங்கமா?",
  "s2c":"அட்டவணையில் மிக அருகில்: {X}",
  "q3":"தனிமம் {X} ஆக்சைடு {ox} ஐ உருவாக்குகிறது. அதன் நீர்க் கரைசல் {lit} மாற்றுகிறது. {X} உலோகமா, அலோகமா?",
  "s3a":"கரைசல் {lit} மாற்றுகிறது",
  "s3b":"{ox} நீரில் காரம் தருகிறது: கார ஆக்சைடு","s3n":"{ox} நீரில் அமிலம் தருகிறது: அமில ஆக்சைடு",
  "a3m":"{X} ஓர் உலோகம்","a3n":"{X} ஓர் அலோகம்",
  "q4":"மின் கடத்துத்திறன்: {A} {ea} MS/m, {B} {eb} MS/m. {A} எத்தனை மடங்கு நன்றாகக் கடத்தும்?",
  "a4":"{r} மடங்கு நன்று",
  "ex.demo":"🥽 நீரிலும் நீர்த்த அமிலத்திலும் உலோகங்கள் (ஆசிரியர் செய்முறை)","t4.demo":"கண்ணாடி அணிந்து ஆசிரியர் செய்முறை: நீர்த்த ஹைட்ரோகுளோரிக் அமிலத்தில் மெக்னீசியம் நாடா குமிழ்கிறது, தாமிரம் குமிழ்வதில்லை. குழாய் வாயில் எரியும் குச்சி 'பாப்' ஒலியுடன் அணைகிறது: வாயு ஹைட்ரஜன்.",
  "e.Zn":"துத்தநாகம்","e.Ag":"வெள்ளி","v.acid":"நீர்த்த அமிலத்துடன்",
  "ac.v":"வேகமான குமிழ்கள்: H₂","ac.m":"குமிழ்கள்: H₂","ac.s":"மெதுவான குமிழ்கள்: H₂","ac.n":"வினை இல்லை",
  "wa.hot":"சூடான நீருடன் வினை","wa.steam":"நீராவியுடன் மட்டும் வினை","wa.none":"நீருடன் வினை இல்லை",
  "t5":"நீர்த்த அமிலத்துடன், {A}: {ra}; {B}: {rb}. வினைத்திறன் வரிசையில் ஹைட்ரஜனுக்கு மேலுள்ள உலோகங்கள் ஹைட்ரஜன் வாயுவைத் தருகின்றன (Mg + 2H⁠Cl → MgCl₂ + H₂). நீருடன், {A}: {wa}. சோடியமும் பொட்டாசியமும் குளிர்ந்த நீருடன் மிகத் தீவிரமாக வினைபுரிவதால் மண்ணெண்ணெயில் வைக்கப்படுகின்றன.",
  "t6":"கனிமங்கள் புவி மேலோட்டில் காணப்படும் சேர்மங்கள்; இலாபகரமாக உலோகத்தைப் பிரித்தெடுக்கக்கூடிய கனிமம் தாது. இந்தியா இரும்புத் தாதுவை ஒடிசா, ஜார்க்கண்ட், சத்தீஸ்கர், கர்நாடகாவிலும், பாக்சைட்டை (அலுமினியம்) ஒடிசாவிலும், தாமிரத்தை ராஜஸ்தானின் கேத்ரியிலும் வெட்டி எடுக்கிறது; அமெரிக்கா இரும்புத் தாதுவை மினசோட்டாவிலும் தாமிரத்தை அரிசோனாவிலும்.",
  "t7":"உலோகக்கலவைகள் ஒரு உலோகத்தைப் பிற உலோகங்களுடன் அல்லது ஒரு அலோகத்துடன் கலந்தவை: பித்தளை (தாமிரம் + துத்தநாகம்), வெண்கலம் (தாமிரம் + வெள்ளீயம்), எஃகு (இரும்பு + சிறிது கார்பன்), துருப்பிடிக்காத எஃகு (இரும்பு + குரோமியம் + நிக்கல்), பற்றாசு (வெள்ளீயம் + காரீயம் அல்லது தாமிரம்). உலோகக்கலவை பொதுவாகக் கடினமானது, அரிமானத்தைத் தாங்கும்; 22 காரட் தங்கத்தில் 24 இல் 22 பங்கு தங்கம்.",
  "c.h2":"குமிழ்கள்: H₂ (பாப் சோதனை)","c.nor":"குமிழ்கள் இல்லை","c.demo":"🥽 ஆசிரியர் செய்முறை · நீர்த்த H⁠Cl",
  "q5":"ஒரு பித்தளைக் குழாயின் நிறை {m} g, அதில் {p} % தாமிரம்; மீதி துத்தநாகம். ஒவ்வொரு உலோகத்தின் நிறையையும் காண்க.",
  "s5a":"தாமிரம்: {m} × {p} ÷ 100 = {c} g","s5b":"துத்தநாகம்: {m} − {c} = {z} g","a5":"{c} g தாமிரம், {z} g துத்தநாகம்",
  "q6":"ஆசிரியர் செய்முறையில் {X} மீது நீர்த்த ஹைட்ரோகுளோரிக் அமிலம் ஊற்றப்படுகிறது. ஹைட்ரஜன் வாயு உருவாகுமா?",
  "s6a":"வினைத்திறன் வரிசையில் ஹைட்ரஜனுக்கு மேலுள்ள உலோகங்கள் நீர்த்த அமிலங்களிலிருந்து ஹைட்ரஜனை இடப்பெயர்ச்சி செய்கின்றன: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au.",
  "s6y":"{X} ஹைட்ரஜனுக்கு மேலே உள்ளது, எனவே வினைபுரிகிறது.","s6n":"{X} ஹைட்ரஜனுக்குக் கீழே உள்ளது, எனவே வினைபுரிவதில்லை.","a6y":"ஆம்: ஹைட்ரஜன் குமிழ்கள் (பாப் ஒலியுடன் எரியும்)","a6n":"வினை இல்லை"
 },
 kn:{
  "sw.i.wire":"ವಿದ್ಯುತ್ ತಂತಿಗಳನ್ನು ತಾಮ್ರದಿಂದ ಮಾಡುತ್ತಾರೆ. ಗಂಧಕದಿಂದ ಏಕೆ ಮಾಡುವುದಿಲ್ಲ?","sw.i.foil":"ಅಡುಗೆಮನೆಯ ಹಾಳೆ ಅಲ್ಯೂಮಿನಿಯಂ. ಅದು ಕಬ್ಬಿಣಕ್ಕಿಂತ ಹೇಗೆ ಬೇರೆ?","sw.i.charcoal":"ಗಂಧಕ ಮತ್ತು ಇದ್ದಿಲು ನೋಡಲು, ಮುಟ್ಟಲು ಲೋಹಗಳಂತೆ ಇಲ್ಲವೇ ಇಲ್ಲ.","sw.i.thermo":"ಹಳೆಯ ಉಷ್ಣಮಾಪಕಗಳಲ್ಲಿ ಪಾದರಸ ಇರುತ್ತದೆ, ಅದು ದ್ರವವಾಗಿರುವ ಲೋಹ.","sw.i.demo":"ಶಿಕ್ಷಕರು ನೀರು ಮತ್ತು ದುರ್ಬಲ ಆಮ್ಲದಲ್ಲಿ ಲೋಹಗಳನ್ನು ಹೋಲಿಸುತ್ತಾರೆ.","sw.cmp":"ನಾವು {m} g (ಗ್ರಾಂ) {A} ಅನ್ನು {m} g {B} ಜೊತೆ ಹೋಲಿಸುತ್ತೇವೆ.","sw.idea":"<b>ಲೋಹಗಳಲ್ಲಿ</b> ಸಡಿಲ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು (ಆವೇಶವಿರುವ ಪುಟ್ಟ ಕಣಗಳು) ಇವೆ, ಆದ್ದರಿಂದ ಅವು ವಿದ್ಯುತ್ ಮತ್ತು ಶಾಖವನ್ನು ವಹಿಸುತ್ತವೆ, ಹೊಳೆಯುತ್ತವೆ, ಬಾಗುತ್ತವೆ. <b>ಅಲೋಹಗಳು</b> ತಮ್ಮ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಗಿಯಾಗಿ ಹಿಡಿದಿರುತ್ತವೆ: ಹೆಚ್ಚಿನವು ಮಂಕಾದವು, ಸುಲಭವಾಗಿ ಒಡೆಯುವಂಥವು, ವಹಿಸುವುದಿಲ್ಲ.","sw.same":"ಎರಡೂ {A} ({k}), ಆದ್ದರಿಂದ ಎರಡೂ ಒಂದೇ ರೀತಿ ವರ್ತಿಸುತ್ತವೆ.","sw.bothM":"ಎರಡೂ <b>ಲೋಹಗಳು</b>. {Hi}, {lo} ಗಿಂತ {rt} ಪಟ್ಟು ಉತ್ತಮವಾಗಿ ವಿದ್ಯುತ್ ಸಾಗಿಸುತ್ತದೆ.","sw.oneM":"{M} ಒಂದು <b>ಲೋಹ</b>, ಆದ್ದರಿಂದ ಅದು ವಿದ್ಯುತ್ ಸಾಗಿಸುತ್ತದೆ. {N} ಒಂದು <b>ಅಲೋಹ</b>, ಆದ್ದರಿಂದ ಸಾಗಿಸುವುದಿಲ್ಲ.","sw.oneMC":"{M} ಒಂದು <b>ಲೋಹ</b>, ಆದ್ದರಿಂದ ಅದು ವಿದ್ಯುತ್ ಸಾಗಿಸುತ್ತದೆ. {N} ಒಂದು <b>ಅಲೋಹ</b>: ಆದರೆ ಗ್ರಾಫೈಟ್ (ಇಂಗಾಲ) ಸ್ವಲ್ಪ ವಹಿಸುತ್ತದೆ, ಇದು ಪ್ರಸಿದ್ಧ ಅಪವಾದ.","sw.bothN":"{Ac} ಮತ್ತು {B} ಎರಡೂ <b>ಅಲೋಹಗಳು</b>: ಅವು ಬಾಗುವ ಬದಲು ಒಡೆಯುತ್ತವೆ, ಬಹುತೇಕ ವಹಿಸುವುದಿಲ್ಲ.","sw.bothNC":"{Ac} ಮತ್ತು {B} ಎರಡೂ <b>ಅಲೋಹಗಳು</b>: ಅವು ಬಾಗುವ ಬದಲು ಒಡೆಯುತ್ತವೆ, ಗ್ರಾಫೈಟ್ (ಇಂಗಾಲ) ಮಾತ್ರ ಸ್ವಲ್ಪ ವಹಿಸುತ್ತದೆ, ಇದು ಪ್ರಸಿದ್ಧ ಅಪವಾದ.","sw.mass":"ರಾಶಿ ಒಂದೇ, ಗಾತ್ರ ಬೇರೆ: {m} g {A} {va} cm³ ಜಾಗ ತುಂಬುತ್ತದೆ, ಆದರೆ {m} g {B} {vb} cm³ ಜಾಗ ತುಂಬುತ್ತದೆ.","sw.eqD":"ಎರಡರ ಸಾಂದ್ರತೆಯೂ ಸಮ.","sw.denser":"{D} <b>ಹೆಚ್ಚು ಸಾಂದ್ರ</b>: ಅದೇ ಜಾಗದಲ್ಲಿ ಹೆಚ್ಚು ರಾಶಿಯನ್ನು ತುಂಬುತ್ತದೆ.","sw.hg":"ಪಾದರಸ ವಿಷಕಾರಿ: ಚೆಲ್ಲಿದ ಪಾದರಸವನ್ನು ಎಂದಿಗೂ ಮುಟ್ಟಬೇಡಿ, ದೊಡ್ಡವರಿಗೆ ತಿಳಿಸಿ.","sw.h2":"ಹೈಡ್ರೋಜನ್ ಅನಿಲ","sw.demo":"ಕನ್ನಡಕ ಧರಿಸಿ ಮಾಡುವ ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ. ದುರ್ಬಲ ಆಮ್ಲದಲ್ಲಿ, {A}: {a}; {B}: {b}.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಲೋಹ ಮತ್ತು ಒಂದು ಅಲೋಹವನ್ನು ಆರಿಸಿ, ಅವುಗಳ \"{c}\" ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ.",
  "gb.l1":"ಮಿಶ್ರಲೋಹದ ರಚನೆ: ಹಿತ್ತಾಳೆಯಲ್ಲಿ ಸತುವಿನ ಪರಮಾಣುಗಳು ಸಮ ಗಾತ್ರದ ತಾಮ್ರ ಪರಮಾಣುಗಳ ಸ್ಥಾನ ಪಡೆಯುತ್ತವೆ (ಪ್ರತಿಸ್ಥಾಪನ ಮಿಶ್ರಲೋಹ); ಉಕ್ಕಿನಲ್ಲಿ ಸಣ್ಣ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು ಕಬ್ಬಿಣದ ಪರಮಾಣುಗಳ ನಡುವಿನ ಖಾಲಿ ಜಾಗಗಳಲ್ಲಿ ಕೂರುತ್ತವೆ (ಅಂತರಾಳ ಮಿಶ್ರಲೋಹ). ಎರಡರಲ್ಲೂ ಪದರಗಳು ಸುಲಭವಾಗಿ ಜಾರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಮಿಶ್ರಲೋಹ ಶುದ್ಧ ಲೋಹಕ್ಕಿಂತ ಗಟ್ಟಿ ಮತ್ತು ಬಲಿಷ್ಠ.",
  "gb.lq":"ಪರಮಾಣು ತ್ರಿಜ್ಯಗಳು: {a} {ra} pm, {b} {rb} pm. {b}, {a} ಜೊತೆ ಪ್ರತಿಸ್ಥಾಪನ ಮಿಶ್ರಲೋಹ ರೂಪಿಸುತ್ತದೆಯೇ, ಅಂತರಾಳವೇ?",
  "gb.ls":"ತ್ರಿಜ್ಯ ಅನುಪಾತ ಸುಮಾರು 0.6 ಕ್ಕಿಂತ ಕಡಿಮೆ → ಸಣ್ಣ ಪರಮಾಣುಗಳು ಖಾಲಿ ಜಾಗದಲ್ಲಿ ಕೂರುತ್ತವೆ (ಅಂತರಾಳ); ಸಮ ಗಾತ್ರ → ಪರಮಾಣುಗಳು ಸ್ಥಾನ ಬದಲಿಸುತ್ತವೆ (ಪ್ರತಿಸ್ಥಾಪನ)",
  "gb.li":"ಅಂತರಾಳ ಮಿಶ್ರಲೋಹ",
  "gb.lsub":"ಪ್ರತಿಸ್ಥಾಪನ ಮಿಶ್ರಲೋಹ",
  "name":"ಲೋಹಗಳು ಮತ್ತು ಅಲೋಹಗಳು","short":"ಲೋಹ vs ಅಲೋಹ",
  "fsub":"ಲೋಹಗಳು: ಹೊಳಪು, ವಾಹಕಗಳು, ತಗಡಾಗುವಿಕೆ, ಪ್ರತ್ಯಾಮ್ಲೀಯ ಆಕ್ಸೈಡ್‌ಗಳು · ಅಲೋಹಗಳು: ಮಂದ, ಅವಾಹಕಗಳು, ಸುಲಭಭಂಜಕ, ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್‌ಗಳು",
  "idea":"ಲೋಹಗಳಲ್ಲಿರುವ ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವಿದ್ಯುತ್ ಮತ್ತು ಉಷ್ಣವನ್ನು ಸಾಗಿಸುತ್ತವೆ: ಆದ್ದರಿಂದ ಅವು ವಾಹಕಗಳು, ಹೊಳೆಯುತ್ತವೆ, ತಗಡಾಗಿ ಬಡಿಯಬಹುದು. ಅಲೋಹಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತವೆ: ಹೆಚ್ಚಿನವು ಅವಾಹಕಗಳು ಮತ್ತು ಸುಲಭಭಂಜಕ. ಲೋಹದ ಆಕ್ಸೈಡ್‌ಗಳು ಪ್ರತ್ಯಾಮ್ಲೀಯ, ಅಲೋಹದ ಆಕ್ಸೈಡ್‌ಗಳು ಆಮ್ಲೀಯ.",
  "p.a":"ಧಾತು A","p.b":"ಧಾತು B","p.m":"ಪ್ರತಿಯೊಂದರ ರಾಶಿ",
  "ex.wire":"🔌 ತಾಮ್ರದ ತಂತಿ ಮತ್ತು ಗಂಧಕ","ex.foil":"🍫 ಅಲ್ಯೂಮಿನಿಯಂ ಹಾಳೆ ಮತ್ತು ಕಬ್ಬಿಣ","ex.charcoal":"🔥 ಗಂಧಕ ಮತ್ತು ಇದ್ದಿಲು","ex.thermo":"🌡️ ಹಳೆಯ ಉಷ್ಣಮಾಪಕದ ಪಾದರಸ",
  "e.Cu":"ತಾಮ್ರ","e.Al":"ಅಲ್ಯೂಮಿನಿಯಂ","e.Fe":"ಕಬ್ಬಿಣ","e.Au":"ಚಿನ್ನ","e.Mg":"ಮೆಗ್ನೀಸಿಯಮ್","e.Hg":"ಪಾದರಸ","e.S":"ಗಂಧಕ","e.C":"ಇಂಗಾಲ (ಗ್ರಾಫೈಟ್)","e.I":"ಅಯೋಡಿನ್",
  "k.m":"ಲೋಹ","k.n":"ಅಲೋಹ","st.l":"ದ್ರವ",
  "ox.b":"ಪ್ರತ್ಯಾಮ್ಲೀಯ ಆಕ್ಸೈಡ್","ox.a":"ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್","ox.am":"ಉಭಯವರ್ತಿ ಆಕ್ಸೈಡ್","ox.n":"ಆಕ್ಸೈಡ್ ಅಷ್ಟೇನೂ ಆಗದು",
  "lit.b":"ಕೆಂಪು ಲಿಟ್ಮಸ್ ಅನ್ನು ನೀಲಿಯಾಗಿ","lit.a":"ನೀಲಿ ಲಿಟ್ಮಸ್ ಅನ್ನು ಕೆಂಪಾಗಿ",
  "v.d":"ಸಾಂದ್ರತೆ A · B","v.vol":"{m} g ಗಾತ್ರ","v.e":"ವಿದ್ಯುತ್ ವಾಹಕತೆ","v.mp":"ದ್ರವನ ಬಿಂದು","v.ox":"ಆಕ್ಸೈಡ್",
  "t1":"{m} g {A} {va} cm³ ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದರೆ {m} g {B} {vb} cm³ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಅವುಗಳ ಸಾಂದ್ರತೆ {da} ಮತ್ತು {db} g/cm³.",
  "t2mm":"ಎರಡೂ ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್ ಇರುವ ಲೋಹಗಳು. {X}, {Y} ಗಿಂತ {r} ಪಟ್ಟು ಉತ್ತಮವಾಗಿ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ.",
  "t2mn":"{M} ಲೋಹ: ಅದರ ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವಿದ್ಯುತ್ ಮತ್ತು ಉಷ್ಣ ಸಾಗಿಸುತ್ತವೆ. {N} ಅಲೋಹ: ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬಿಗಿಯಾಗಿ ಬಂಧಿತ, ಆದ್ದರಿಂದ ಅದು ಅವಾಹಕ.",
  "t2c":"{M} ಲೋಹ, ಉತ್ತಮ ವಾಹಕ. {N} ಅಲೋಹ, ಆದರೂ ಗ್ರಾಫೈಟ್ ಸ್ವಲ್ಪ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ: ಅದರ ಪದರಗಳಲ್ಲಿ ಸಡಿಲ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಇದೇ ಪ್ರಸಿದ್ಧ ಅಪವಾದ.",
  "t2nn":"{A} ಮತ್ತು {B} ಎರಡೂ ಅಲೋಹಗಳು: ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬಹುತೇಕ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅವಾಹಕಗಳು; ಬಾಗದೆ ಒಡೆಯುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಅಡುಗೆ ಪಾತ್ರೆಗಳು ಲೋಹದವು, ಆದರೆ ಅವುಗಳ ಹಿಡಿಕೆಗಳು ಪ್ಲಾಸ್ಟಿಕ್ ಅಥವಾ ಮರದವು ಏಕೆ?",
  "t4.wire":"ವಿದ್ಯುತ್ ತಂತಿಗಳು ತಾಮ್ರದವು: ಅದರ ವಾಹಕತೆ ಸುಮಾರು 6 ಕೋಟಿ ಸೀಮೆನ್ಸ್ ಪ್ರತಿ ಮೀಟರ್, ಬೆಳ್ಳಿಯ ನಂತರ ಅತಿ ಹೆಚ್ಚು. ಪ್ಲಾಸ್ಟಿಕ್ ಹೊದಿಕೆ ಅವಾಹಕ, ವಿದ್ಯುತ್ತನ್ನು ಒಳಗೇ ಇಡುತ್ತದೆ.",
  "t4.foil":"ಅಲ್ಯೂಮಿನಿಯಂ ತಗಡಾಗುವ ಗುಣ ಹೊಂದಿದೆ: ರೋಲರ್‌ಗಳು ಅದನ್ನು ಕೂದಲಿಗಿಂತ ತೆಳುವಾಗಿ ಒತ್ತಿ ಅಡುಗೆಮನೆಯ ಹಾಳೆ ಮಾಡುತ್ತವೆ. ಇದು ಹಗುರ (2.7 g/cm³), ಉಷ್ಣವನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "t4.charcoal":"ಗಂಧಕ ಮತ್ತು ಇದ್ದಿಲು ಅಲೋಹಗಳು: ಮಂದ, ಸುಲಭಭಂಜಕ. ಸುತ್ತಿಗೆಯ ಏಟಿಗೆ ಅವು ಹಾಳೆಯಾಗದೆ ಪುಡಿಯಾಗುತ್ತವೆ.",
  "t4.thermo":"ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ದ್ರವವಾಗಿರುವ ಏಕೈಕ ಲೋಹ ಪಾದರಸ. ಇದು ವಿಷಕಾರಿ, ಆದ್ದರಿಂದ ಹೊಸ ಉಷ್ಣಮಾಪಕಗಳು ಡಿಜಿಟಲ್ ಅಥವಾ ಬಣ್ಣದ ಆಲ್ಕೋಹಾಲ್‌ನವು. ಚೆಲ್ಲಿದ ಪಾದರಸವನ್ನು ಮುಟ್ಟಬೇಡಿ: ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.",
  "c.on":"ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ","c.off":"ಬಲ್ಬ್ ಉರಿಯದು","c.roll":"ತೆಳು ಹಾಳೆಯಾಗಿ","c.brittle":"ಸುತ್ತಿಗೆ: ಒಡೆಯುತ್ತದೆ","c.hg":"ದ್ರವ ಲೋಹ",
  "c.same":"ಪ್ರತಿಯೊಂದು {m} g","c.e":"ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","c.none":"ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲ",
  "c.dens":"ಸಾಂದ್ರತೆ","c.mp":"ದ್ರವನ ಬಿಂದು","c.ec":"ವಿದ್ಯುತ್ ವಹನ","c.hc":"ಉಷ್ಣ ವಹನ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {A} (ಸಾಂದ್ರತೆ {da} g/cm³) ಮತ್ತು {m} g {B} (ಸಾಂದ್ರತೆ {db} g/cm³). ಪ್ರತಿಯೊಂದರ ಗಾತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ. ಯಾವುದು ಹೆಚ್ಚು ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "a1":"{X} {r} ಪಟ್ಟು ಹೆಚ್ಚು ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ","a1s":"ಒಂದೇ ಧಾತು: ಗಾತ್ರ ಸಮ",
  "q2":"ಒಂದು ಲೋಹದ ಗಟ್ಟಿಯ ಗಾತ್ರ {V} cm³, ರಾಶಿ {M} g. ಅದರ ಸಾಂದ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ. ಅದು ಅಲ್ಯೂಮಿನಿಯಂ, ಕಬ್ಬಿಣ, ತಾಮ್ರ ಅಥವಾ ಚಿನ್ನವೇ?",
  "s2c":"ಕೋಷ್ಟಕದಲ್ಲಿ ಹತ್ತಿರದ್ದು: {X}",
  "q3":"ಧಾತು {X} ಆಕ್ಸೈಡ್ {ox} ಅನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ. ಅದರ ಜಲೀಯ ದ್ರಾವಣ {lit} ಬದಲಿಸುತ್ತದೆ. {X} ಲೋಹವೇ ಅಲೋಹವೇ?",
  "s3a":"ದ್ರಾವಣ {lit} ಬದಲಿಸುತ್ತದೆ",
  "s3b":"{ox} ನೀರಿನಲ್ಲಿ ಪ್ರತ್ಯಾಮ್ಲ ನೀಡುತ್ತದೆ: ಪ್ರತ್ಯಾಮ್ಲೀಯ ಆಕ್ಸೈಡ್","s3n":"{ox} ನೀರಿನಲ್ಲಿ ಆಮ್ಲ ನೀಡುತ್ತದೆ: ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್",
  "a3m":"{X} ಲೋಹ","a3n":"{X} ಅಲೋಹ",
  "q4":"ವಿದ್ಯುತ್ ವಾಹಕತೆ: {A} {ea} MS/m, {B} {eb} MS/m. {A} ಎಷ್ಟು ಪಟ್ಟು ಉತ್ತಮ ವಾಹಕ?",
  "a4":"{r} ಪಟ್ಟು ಉತ್ತಮ",
  "ex.demo":"🥽 ನೀರು ಮತ್ತು ಸಾರರಿಕ್ತ ಆಮ್ಲದಲ್ಲಿ ಲೋಹಗಳು (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ)","t4.demo":"ಕನ್ನಡಕ ಧರಿಸಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದಲ್ಲಿ ಮೆಗ್ನೀಸಿಯಮ್ ಪಟ್ಟಿ ಗುಳ್ಳೆ ಬಿಡುತ್ತದೆ, ತಾಮ್ರ ಬಿಡುವುದಿಲ್ಲ. ನಳಿಕೆಯ ಬಾಯಿಯಲ್ಲಿ ಉರಿಯುವ ಕಡ್ಡಿ 'ಪಾಪ್' ಶಬ್ದದೊಂದಿಗೆ ಆರುತ್ತದೆ: ಅನಿಲ ಜಲಜನಕ.",
  "e.Zn":"ಸತು","e.Ag":"ಬೆಳ್ಳಿ","v.acid":"ಸಾರರಿಕ್ತ ಆಮ್ಲದೊಂದಿಗೆ",
  "ac.v":"ವೇಗದ ಗುಳ್ಳೆಗಳು: H₂","ac.m":"ಗುಳ್ಳೆಗಳು: H₂","ac.s":"ನಿಧಾನ ಗುಳ್ಳೆಗಳು: H₂","ac.n":"ಕ್ರಿಯೆ ಇಲ್ಲ",
  "wa.hot":"ಬಿಸಿ ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯೆ","wa.steam":"ಹಬೆಯೊಂದಿಗೆ ಮಾತ್ರ ಕ್ರಿಯೆ","wa.none":"ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯೆ ಇಲ್ಲ",
  "t5":"ಸಾರರಿಕ್ತ ಆಮ್ಲದೊಂದಿಗೆ, {A}: {ra}; {B}: {rb}. ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ ಜಲಜನಕಕ್ಕಿಂತ ಮೇಲಿನ ಲೋಹಗಳು ಜಲಜನಕ ಅನಿಲ ಕೊಡುತ್ತವೆ (Mg + 2H⁠Cl → MgCl₂ + H₂). ನೀರಿನೊಂದಿಗೆ, {A}: {wa}. ಸೋಡಿಯಂ ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ ತಣ್ಣೀರಿನೊಂದಿಗೆ ತೀವ್ರವಾಗಿ ಕ್ರಿಯೆ ನಡೆಸುವುದರಿಂದ ಸೀಮೆಎಣ್ಣೆಯಲ್ಲಿ ಇಡುತ್ತಾರೆ.",
  "t6":"ಖನಿಜಗಳು ಭೂಹೊರಪದರದಲ್ಲಿ ಸಿಗುವ ಸಂಯುಕ್ತಗಳು; ಲಾಭದಾಯಕವಾಗಿ ಲೋಹ ಹೊರತೆಗೆಯಬಹುದಾದ ಖನಿಜವೇ ಅದಿರು. ಭಾರತದಲ್ಲಿ ಕಬ್ಬಿಣದ ಅದಿರನ್ನು ಒಡಿಶಾ, ಜಾರ್ಖಂಡ್, ಛತ್ತೀಸ್‌ಗಢ ಮತ್ತು ಕರ್ನಾಟಕದಲ್ಲಿ, ಬಾಕ್ಸೈಟ್ (ಅಲ್ಯೂಮಿನಿಯಂ) ಒಡಿಶಾದಲ್ಲಿ, ತಾಮ್ರವನ್ನು ರಾಜಸ್ಥಾನದ ಖೇತ್ರಿಯಲ್ಲಿ ಗಣಿಗಾರಿಕೆ ಮಾಡುತ್ತಾರೆ; ಅಮೆರಿಕದಲ್ಲಿ ಕಬ್ಬಿಣದ ಅದಿರು ಮಿನೆಸೋಟಾದಲ್ಲಿ, ತಾಮ್ರ ಅರಿಜೋನಾದಲ್ಲಿ.",
  "t7":"ಮಿಶ್ರಲೋಹಗಳು ಒಂದು ಲೋಹವನ್ನು ಇತರ ಲೋಹಗಳು ಅಥವಾ ಒಂದು ಅಲೋಹದೊಂದಿಗೆ ಬೆರೆಸಿದವು: ಹಿತ್ತಾಳೆ (ತಾಮ್ರ + ಸತು), ಕಂಚು (ತಾಮ್ರ + ತವರ), ಉಕ್ಕು (ಕಬ್ಬಿಣ + ಸ್ವಲ್ಪ ಇಂಗಾಲ), ತುಕ್ಕು ಹಿಡಿಯದ ಉಕ್ಕು (ಕಬ್ಬಿಣ + ಕ್ರೋಮಿಯಂ + ನಿಕ್ಕಲ್), ಬೆಸುಗೆ (ತವರ + ಸೀಸ ಅಥವಾ ತಾಮ್ರ). ಮಿಶ್ರಲೋಹ ಸಾಮಾನ್ಯವಾಗಿ ಗಟ್ಟಿ, ಸವೆತ ತಡೆಯುತ್ತದೆ; 22 ಕ್ಯಾರೆಟ್ ಚಿನ್ನದಲ್ಲಿ 24 ರಲ್ಲಿ 22 ಭಾಗ ಚಿನ್ನ.",
  "c.h2":"ಗುಳ್ಳೆಗಳು: H₂ (ಪಾಪ್ ಪರೀಕ್ಷೆ)","c.nor":"ಗುಳ್ಳೆಗಳಿಲ್ಲ","c.demo":"🥽 ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ · ಸಾರರಿಕ್ತ H⁠Cl",
  "q5":"ಹಿತ್ತಾಳೆಯ ನಲ್ಲಿಯ ರಾಶಿ {m} g, ಅದರಲ್ಲಿ {p} % ತಾಮ್ರ; ಉಳಿದದ್ದು ಸತು. ಪ್ರತಿ ಲೋಹದ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ತಾಮ್ರ: {m} × {p} ÷ 100 = {c} g","s5b":"ಸತು: {m} − {c} = {z} g","a5":"{c} g ತಾಮ್ರ, {z} g ಸತು",
  "q6":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ {X} ಮೇಲೆ ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಸುರಿಯುತ್ತಾರೆ. ಜಲಜನಕ ಅನಿಲ ಉಂಟಾಗುತ್ತದೆಯೇ?",
  "s6a":"ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ ಜಲಜನಕಕ್ಕಿಂತ ಮೇಲಿನ ಲೋಹಗಳು ಸಾರರಿಕ್ತ ಆಮ್ಲಗಳಿಂದ ಜಲಜನಕವನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತವೆ: K, Na, Ca, Mg, Al, Zn, Fe, Pb > H > Cu, Hg, Ag, Au.",
  "s6y":"{X} ಜಲಜನಕಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","s6n":"{X} ಜಲಜನಕಕ್ಕಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ.","a6y":"ಹೌದು: ಜಲಜನಕದ ಗುಳ್ಳೆಗಳು (ಪಾಪ್ ಶಬ್ದದೊಂದಿಗೆ ಉರಿಯುತ್ತದೆ)","a6n":"ಕ್ರಿಯೆ ಇಲ್ಲ"
 }
},
kw:{
  en:{md:[],law:["metals and non-metals","metals and nonmetals","non-metal","nonmetal","metallic","malleab","ductil","lustre","luster","sonorous","good conductor","poor conductor"],
    ex:{wire:["copper wire","electric wire","wiring","cable"],foil:["aluminium foil","aluminum foil","foil","kitchen foil"],charcoal:["charcoal","sulphur and","sulfur and"],thermo:["thermometer","mercury"],demo:["dilute hydrochloric","dilute acid","pop test","teacher demo"]},
    param:{m:["mass"]},mb:["non-metal","nonmetal","malleab","ductil","lustre","luster","sonorous","charcoal"],gram:["gram"],
    eCu:["copper"],eAl:["aluminium","aluminum"],eFe:["iron"],eAu:["gold"],eMg:["magnesium"],eHg:["mercury"],eS:["sulphur","sulfur"],eC:["charcoal","graphite","carbon"],eI:["iodine"]},
  es:{md:["ácido diluido"],law:["metales y no metales","no metal","metálic","maleab","dúctil","brillo metálico","buen conductor","mal conductor"],
    ex:{wire:["alambre de cobre","cable"],foil:["papel de aluminio","papel aluminio","lámina de aluminio"],charcoal:["carbón vegetal","azufre y"],thermo:["termómetro","mercurio"],demo:["ácido clorhídrico diluido","ácido diluido","demostración"]},
    param:{m:["masa"]},mb:["no metal","maleab","dúctil","carbón vegetal"],gram:["gramo"],
    eCu:["cobre"],eAl:["aluminio"],eFe:["hierro"],eAu:["oro "],eMg:["magnesio"],eHg:["mercurio"],eS:["azufre"],eC:["carbón","grafito","carbono"],eI:["yodo"]},
  hi:{md:["तनु हाइड्रोक्लोरिक अम्ल में","तनु अम्ल में"],law:["धातु और अधातु","अधातु","धात्विक","आघातवर्ध्य","तन्य","चमक","सुचालक","कुचालक"],
    ex:{wire:["ताँबे का तार","ताँबे के तार","बिजली का तार"],foil:["पन्नी","ऐलुमिनियम फॉयल"],charcoal:["लकड़ी का कोयला","गंधक और"],thermo:["थर्मामीटर","तापमापी","पारा"],demo:["तनु हाइड्रोक्लोरिक","तनु अम्ल","शिक्षक प्रदर्शन"]},
    param:{m:["द्रव्यमान"]},mb:["अधातु","आघातवर्ध्य","तन्य","लकड़ी का कोयला"],gram:["ग्राम"],
    eCu:["ताँबा","ताँबे","तांबा","तांबे"],eAl:["ऐलुमिनियम","एल्युमिनियम"],eFe:["लोहा","लोहे"],eAu:["सोना","सोने"],eMg:["मैग्नीशियम"],eHg:["पारा","पारे"],eS:["गंधक","सल्फर"],eC:["कोयला","कोयले","ग्रेफाइट","कार्बन"],eI:["आयोडीन"]},
  te:{md:["విలీన హైడ్రోక్లోరిక్ ఆమ్లంలో","విలీన ఆమ్లంలో"],law:["లోహాలు, అలోహాలు","అలోహ","లోహ గుణ","స్తరణీయ","తాంతవ","మెరుపు","మంచి వాహక","అవాహక"],
    ex:{wire:["రాగి తీగ","విద్యుత్ తీగ"],foil:["రేకు","ఫాయిల్"],charcoal:["కర్ర బొగ్గు","కట్టె బొగ్గు","గంధకం,"],thermo:["థర్మామీటర్","ఉష్ణమాపకం","పాదరసం"],demo:["విలీన హైడ్రోక్లోరిక్","విలీన ఆమ్ల","ఉపాధ్యాయ ప్రదర్శన"]},
    param:{m:["ద్రవ్యరాశి"]},mb:["అలోహ","స్తరణీయ","తాంతవ","కర్ర బొగ్గు","కట్టె బొగ్గు"],gram:["గ్రాము","గ్రాం"],
    eCu:["రాగి"],eAl:["అల్యూమినియం"],eFe:["ఇనుము","ఇనుప"],eAu:["బంగార"],eMg:["మెగ్నీషియం"],eHg:["పాదరస"],eS:["గంధక","సల్ఫర్"],eC:["బొగ్గు","గ్రాఫైట్","కార్బన్"],eI:["అయోడిన్"]},
  ta:{md:["நீர்த்த ஹைட்ரோகுளோரிக் அமிலத்தில்","நீர்த்த அமிலத்தில்"],law:["உலோகங்களும் அலோகங்களும்","அலோக","தகடாகும்","கம்பியாக","பளபளப்பு","நற்கடத்தி","அரிதிற்கடத்தி"],
    ex:{wire:["செப்புக் கம்பி","மின் கம்பி"],foil:["அலுமினியத் தாள்","தாள்"],charcoal:["மரக்கரி","கந்தகமும்"],thermo:["வெப்பமானி","பாதரசம்"],demo:["நீர்த்த ஹைட்ரோகுளோரிக்","நீர்த்த அமில","ஆசிரியர் செய்முறை"]},
    param:{m:["நிறை"]},mb:["அலோக","தகடாகும்","மரக்கரி"],gram:["கிராம்"],
    eCu:["தாமிரம்","செம்பு","செப்பு"],eAl:["அலுமினிய"],eFe:["இரும்பு"],eAu:["தங்க"],eMg:["மெக்னீசிய"],eHg:["பாதரச"],eS:["கந்தக"],eC:["மரக்கரி","கரி","கிராஃபைட்","கார்பன்"],eI:["அயோடின்"]},
  kn:{md:["ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದಲ್ಲಿ","ಸಾರರಿಕ್ತ ಆಮ್ಲದಲ್ಲಿ"],law:["ಲೋಹಗಳು ಮತ್ತು ಅಲೋಹಗಳು","ಅಲೋಹ","ಲೋಹೀಯ","ತಗಡಾಗುವ","ತಂತಿಯಾಗುವ","ಹೊಳಪು","ಉತ್ತಮ ವಾಹಕ","ಅವಾಹಕ"],
    ex:{wire:["ತಾಮ್ರದ ತಂತಿ","ವಿದ್ಯುತ್ ತಂತಿ"],foil:["ಹಾಳೆ","ಫಾಯಿಲ್"],charcoal:["ಇದ್ದಿಲು","ಗಂಧಕ ಮತ್ತು"],thermo:["ಉಷ್ಣಮಾಪಕ","ಥರ್ಮಾಮೀಟರ್","ಪಾದರಸ"],demo:["ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್","ಸಾರರಿಕ್ತ ಆಮ್ಲ","ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ"]},
    param:{m:["ರಾಶಿ"]},mb:["ಅಲೋಹ","ತಗಡಾಗುವ","ಇದ್ದಿಲು"],gram:["ಗ್ರಾಂ"],
    eCu:["ತಾಮ್ರ"],eAl:["ಅಲ್ಯೂಮಿನಿಯಂ"],eFe:["ಕಬ್ಬಿಣ"],eAu:["ಚಿನ್ನ"],eMg:["ಮೆಗ್ನೀಸಿಯಮ್"],eHg:["ಪಾದರಸ"],eS:["ಗಂಧಕ"],eC:["ಇದ್ದಿಲು","ಗ್ರಾಫೈಟ್","ಇಂಗಾಲ"],eI:["ಅಯೋಡಿನ್"]}
}
}));
})(window.TB);
