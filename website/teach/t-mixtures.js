// Elements, Compounds & Mixtures — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint,exT}=TB;
const ID='mixtures', tx=TB.tr(ID);
const J='⁠', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas (NaCl, FeS) so they never read as English words
// each example: kind (cmp = two elements that a teacher can join in a fixed mass ratio; hom / het = mixtures in any ratio), symbols and colours
const K={iron:{k:'het',A:'Fe',B:'S',ra:7,rb:4,P:'FeS',cA:'#8d9096',cB:'#fdd835'},sugar:{k:'hom',A:'C₁₂H₂₂O₁₁',B:'H₂O',cA:'#ffffff',cB:'#4fc3f7'},
  sand:{k:'het',A:'SiO₂',B:'H₂O',cA:'#c8a165',cB:'#4fc3f7'},air:{k:'hom',A:'O₂',B:'N₂',cA:'#ef5350',cB:'#42a5f5'},brass:{k:'hom',A:'Cu',B:'Zn',cA:'#d9822b',cB:'#b0bec5'}};
const hs=k=>{ const x=Math.sin(k*12.9898+7.1)*43758.5453; return x-Math.floor(x); };   // fixed scatter positions
const CMP=[['H₂O','H','O',1,8],['Mg'+J+'O','Mg','O',3,2],['CO₂','C','O',3,8],['Fe'+J+'S','Fe','S',7,4],['Cu'+J+'O','Cu','O',4,1]];
const ITEMS=[['cu','el'],['o2','el'],['dw','cmp'],['nacl','cmp'],['co2','cmp'],['sea','hom'],['steel','hom'],['mud','het'],['oil','het']];
const ELS=[['Cu','m'],['Al','m'],['Hg','m'],['S','n'],['I','n'],['Si','md'],['B','md']];
const fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };   // formulas in every string get word joiners
TB.topic(fixDef({
id:ID, subj:'chem', ord:76,
hint:["mass"],
route:[{re:'element(s)?,? compound(s)? (and|or|&) mixture|pure substances?|homogeneous mixture|heterogeneous mixture|mixture or (a )?compound|compound or (a )?mixture|mezcla homog|mezcla heterog|sustancia pura|mezcla o compuesto', kw:'rb', s:20}],
formula:'mass % of A = m(A) ÷ (m(A) + m(B)) × 100',
params:{ a:{l:'p.a',u:'g',min:0.5,max:200,step:0.5,kind:'mass'}, b:{l:'p.b',u:'g',min:0.5,max:200,step:0.5,kind:'mass'} },
examples:[
  {id:'iron',set:{a:14,b:6}},
  {id:'sugar',set:{a:20,b:180}},
  {id:'sand',set:{a:50,b:150}},
  {id:'air',set:{a:23,b:76}},
  {id:'brass',set:{a:65,b:35}}
],
calc(p){ const pa=100*p.a/(p.a+p.b), uA=Math.min(p.a,p.b*7/4), uB=uA*4/7, lA=p.a-uA, lB=p.b-uB;
  return {pa,uA,uB,P:uA+uB,lA:lA<1e-9?0:lA,lB:lB<1e-9?0:lB}; },
vals(p,r,ex){ const k=K[ex.id], v=[[exT(this,ex,'a')+' ('+F(k.A)+')',fmt(p.a)+' g'],[exT(this,ex,'b')+' ('+F(k.B)+')',fmt(p.b)+' g'],[tx('v.type'),tx('k.'+k.k)],[tx('v.pct',{x:exT(this,ex,'a')}),fmt(r.pa,1)+' %']];
  if(ex.id==='iron') v.push([tx('v.P'),fmt(r.P)+' g'],[tx('v.L'),this.left(r)]); return v; },
left(r){ return r.lA>0.005?tx('l.x',{m:fmt(r.lA),x:'Fe'}):r.lB>0.005?tx('l.x',{m:fmt(r.lB),x:'S'}):tx('l.none'); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), k=K[ex.id], x=exT(this,ex,'a'), a=fmt(p.a), b=fmt(p.b), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('i.'+ex.id,{a,b}));
  out.push(S('idea'));
  out.push(S('share',{x,a,b,pa:fmt(r.pa,1)}));
  if(ex.id==='iron'){ const lo=r.lA>0.005?S('leftFe',{l:fmt(r.lA)}):r.lB>0.005?S('leftS',{l:fmt(r.lB)}):S('leftNone');
    out.push(S('heat'));
    out.push(S('recipe',{P:fmt(r.P),lo})); }
  else if(k.k==='hom') out.push(S('hom'));
  else out.push(S('het'));
  out.push(ex.id==='iron'?S('tryFe'):S('try'));
  return out; },
talk(p,r,ex){ const k=K[ex.id], x=exT(this,ex,'a'), y=exT(this,ex,'b');
  const t2=ex.id==='iron'?tx('t2c',{p:fmt(r.P),l:this.left(r)}):tx(k.k==='hom'?'t2hom':'t2het');
  return [tx('t1',{a:fmt(p.a),b:fmt(p.b),x,y,pa:fmt(r.pa,1)}),t2,tx('t3'),tx('t4.'+ex.id),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const k=K[ex.id], fin=t>=999, N=36, nA=clamp(Math.round(N*r.pa/100),1,N-1);
  const dot=(x,y,col,rad)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; c.stroke(); };
  const panel=(x,y,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); };
  // ---- left: the sample, seen as particles ----
  if(ex.id==='iron'){
    const bx=[30,250], by=70, bw=200, bh=230;
    bx.forEach(x=>{ panel(x,by,bw,bh); c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,x,by,bw,bh,14); c.stroke(); });
    label(c,tx('c.mix'),130,by-22,THEME.ink,15); label(c,tx('c.heat'),350,by-22,THEME.gold,14);
    // mixture: separate Fe (grey) and S (yellow) particles; a magnet lifts some Fe out
    const lift=fin?1:clamp(Math.sin(t*0.9)*1.4,0,1);
    c.fillStyle='#c62828'; rr(c,95,by+8,70,22,6); c.fill(); c.fillStyle='#eceff1'; c.fillRect(95,by+8,14,22); c.fillRect(151,by+8,14,22);
    c.fillStyle='#fff'; c.font='800 12px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N   S',130,by+19);
    for(let i=0;i<N;i++){ const isA=i<nA, x0=48+hs(i)*164, y0=by+60+hs(i+50)*150, j=1.5*Math.sin(t*3+i);
      const up=isA&&i%3===0?lift:0, x=x0+(130-x0)*up*0.8, y=y0+(by+40-y0)*up; dot(x+j,y,isA?k.cA:k.cB,6); }
    // after heating: FeS pairs (dark) and whatever is left over
    const pairs=Math.round(N*r.P/(p.a+p.b)/2), lo=N-2*pairs, loA=r.lA>0.005;
    for(let i=0;i<pairs;i++){ const x=272+(i%5)*34+hs(i+90)*6, y=by+40+Math.floor(i/5)*34+1.5*Math.sin(t*2+i); dot(x,y,'#5d4037',8); dot(x+9,y+5,'#8d6e63',6); }
    for(let i=0;i<lo;i++){ const x=268+hs(i+200)*160, y=by+170+hs(i+300)*50+1.5*Math.sin(t*3+i); dot(x,y,loA?k.cA:k.cB,6); }
    label(c,F('FeS'),350,by+bh+18,THEME.ink,14); label(c,tx('c.magnet'),130,by+bh+18,THEME.muted,13);
  } else if(ex.id==='sugar'||ex.id==='sand'){
    const gx=110, gy=70, gw=230, gh=260;
    c.fillStyle='rgba(79,195,247,0.25)'; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+20,gy+gh); c.lineTo(gx+gw-20,gy+gh); c.lineTo(gx+gw,gy); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    if(ex.id==='sugar'){ const dis=fin?1:clamp((t%8)/5,0,1);
      for(let i=0;i<Math.round(nA*2);i++){ const tx0=gx+gw/2+(hs(i)-0.5)*30, ty0=gy+gh-20, x1=gx+30+hs(i+7)*(gw-60), y1=gy+30+hs(i+19)*(gh-60), x=tx0+(x1-tx0)*dis, y=ty0+(y1-ty0)*dis+2*Math.sin(t*2+i); dot(x,y,'#fafafa',4); }
      if(dis<1){ c.fillStyle='#fafafa'; c.globalAlpha=1-dis; rr(c,gx+gw/2-20,gy+gh-40,40,30,4); c.fill(); c.globalAlpha=1; }
      label(c,tx('c.even'),gx+gw/2,gy+gh+24,THEME.good,14);
    } else { const s=fin?1:clamp((t%8)/5,0,1), layer=clamp(8+60*r.pa/100,8,90);
      c.fillStyle='rgba(141,110,99,'+(0.35*(1-s))+')'; c.fillRect(gx+8,gy+10,gw-16,gh-14);
      for(let i=0;i<Math.round(nA*2);i++){ const x=gx+30+hs(i+3)*(gw-60), y0=gy+20+hs(i+11)*(gh-60), y1=gy+gh-8-hs(i+29)*layer, y=y0+(y1-y0)*s; dot(x,y,k.cA,5); }
      label(c,tx('c.settle'),gx+gw/2,gy+gh+24,THEME.gold,14); }
  } else if(ex.id==='air'){
    c.fillStyle='rgba(255,255,255,0.08)'; rr(c,30,60,420,280,20); c.fill();
    for(let i=0;i<N;i++){ const isA=i<nA, x=50+((hs(i)*380+t*20*(0.5+hs(i+40)))%380), y=80+hs(i+60)*240+6*Math.sin(t+i);
      dot(x,y,isA?k.cA:k.cB,7); dot(x+11,y,isA?k.cA:k.cB,7); }
    dot(120+((t*25)%250),300,'#9e9e9e',7); dot(330,100+((t*15)%150),'#424242',6); dot(342,100+((t*15)%150),'#ef5350',5); dot(318,100+((t*15)%150),'#ef5350',5);
    label(c,F('O₂ · N₂ · Ar · CO₂ · H₂O'),240,360,THEME.ink,14);
  } else {
    // brass: a trumpet bell and a zoomed view of mixed Cu and Zn atoms
    c.fillStyle='#d4a017'; c.beginPath(); c.moveTo(40,200); c.lineTo(160,190); c.quadraticCurveTo(210,150,230,110); c.lineTo(230,290); c.quadraticCurveTo(210,250,160,210); c.lineTo(40,215); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(330,200,110,0,7); c.stroke(); c.fillStyle=THEME.panel; c.fill();
    c.setLineDash([4,4]); c.beginPath(); c.moveTo(225,180); c.lineTo(225+30,170); c.stroke(); c.setLineDash([]);
    let i=0; for(let row=0;row<7;row++) for(let col=0;col<7;col++){ const x=264+col*22+(row%2)*11, y=140+row*20; if(Math.hypot(x-330,y-200)>98) continue;
      const isA=hs(i+500)<r.pa/100; dot(x+1.2*Math.sin(t*4+i),y,isA?k.cA:k.cB,9); i++; }
    label(c,tx('c.zoom'),330,330,THEME.muted,13);
  }
  // key for the two particle colours
  const ky=400; dotKey(c,30,ky,k.cA,exT(this,ex,'a')+' '+F(k.A)); dotKey(c,250,ky,ex.id==='iron'?k.cB:k.cB,exT(this,ex,'b')+' '+F(k.B));
  function dotKey(c,x,y,col,s){ c.fillStyle=col; c.beginPath(); c.arc(x+8,y,7,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1; c.stroke();
    c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,x+20,y,190); }
  // ---- right: where this sample sits in the family tree of matter ----
  const tx0=480, ty0=40; panel(tx0,ty0,460,330);
  const nodes={matter:[710,70],pure:[600,150],mixt:[820,150],el:[545,240],cmp:[655,240],hom:[765,240],het:[875,240]};
  const on={matter:1,[k.k==='hom'?'hom':'het']:1,mixt:1}; const on2=ex.id==='iron'?{cmp:1,pure:1}:{};
  const edges=[['matter','pure'],['matter','mixt'],['pure','el'],['pure','cmp'],['mixt','hom'],['mixt','het']];
  const pulse=0.5+0.5*Math.sin(t*3);
  edges.forEach(([a,b])=>{ const A=nodes[a], B=nodes[b], hot=(on[a]&&on[b])||(on2[b]&&(on2[a]||a==='matter')); c.strokeStyle=hot?(on[b]?THEME.good:THEME.gold):THEME.muted; c.lineWidth=hot?4:2; c.beginPath(); c.moveTo(A[0],A[1]+14); c.lineTo(B[0],B[1]-14); c.stroke(); });
  const NM={matter:'c.matter',pure:'c.pure',mixt:'c.mixt',el:'c.el',cmp:'c.cmp',hom:'c.hom',het:'c.het'};
  Object.entries(nodes).forEach(([id,[x,y]])=>{ const a=on[id], b=on2[id], w=id==='matter'?150:104;
    c.fillStyle=a?THEME.good:b?THEME.gold:'rgba(127,127,127,0.25)'; c.globalAlpha=a||b?0.55+0.45*pulse:1; rr(c,x-w/2,y-15,w,30,9); c.fill(); c.globalAlpha=1;
    c.fillStyle=a||b?'#10131f':THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx(NM[id]),x,y+1,w-8); });
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center';
  c.fillText(F('Fe · O₂ · Cu'),545,280,104); c.fillText(F('H₂O · NaCl'),655,280,104); c.fillText(tx('c.egHom'),765,280,104); c.fillText(tx('c.egHet'),875,280,104);
  if(ex.id==='iron'){ label(c,tx('c.before'),765,320,THEME.good,13); label(c,tx('c.after'),600,320,THEME.gold,13); }
  else label(c,exName(this,ex),710,325,THEME.good,14);
  // ---- bottom: mass make-up ----
  const bx=30, by=440, bw=900, bh=30, f=r.pa/100;
  c.fillStyle=k.cA; c.fillRect(bx,by,bw*f,bh); c.fillStyle=k.cB; c.fillRect(bx+bw*f,by,bw*(1-f),bh); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,bw,bh);
  const mk=bx+bw*f*(fin?1:clamp((t%6)/3,0,1)); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(mk,by-4); c.lineTo(mk,by+bh+4); c.stroke();
  label(c,fmt(r.pa,1)+' % '+exT(this,ex,'a'),clamp(bx+bw*f/2,90,870),by+bh+22,THEME.ink,14);
  label(c,fmt(100-r.pa,1)+' % '+exT(this,ex,'b'),clamp(bx+bw*(1+f)/2,90,870),by-20,THEME.ink,14);
  if(ex.id==='iron') label(c,tx('c.ratio',{p:fmt(r.P)}),480,by+bh+50>530?520:by+bh+50,THEME.gold,14);
  function exName(L,ex){ return tx('ex.'+ex.id).replace(/^\S+\s/,''); }
},
problems(p,r,ex){ const k=K[ex.id], x=exT(this,ex,'a'), y=exT(this,ex,'b');
  const cur=ex.id==='iron'?{from:true,q:tx('q1c',{a:fmt(p.a),b:fmt(p.b)}),steps:[tx('s1a',{a:fmt(p.a),n:fmt(p.a*4/7)}),tx(p.b>=p.a*4/7?'s1s':'s1i',{b:fmt(p.b),u:fmt(r.uA)}),tx('s1c',{u:fmt(r.uA),v:fmt(r.uB),p:fmt(r.P)})],ans:tx('a1c',{p:fmt(r.P),l:this.left(r)})}
    :{from:true,q:tx('q1m',{a:fmt(p.a),b:fmt(p.b),x,y}),steps:[tx('s3a'),`${fmt(p.a)} ÷ (${fmt(p.a)} + ${fmt(p.b)}) × 100 = ${fmt(r.pa,1)} %`],ans:fmt(r.pa,1)+' % '+x};
  const [cc,xa,xb,ra,rb]=pick(CMP), m=pick([2,3,6,9,12,15,21]), n=m*rb/ra;
  const q2={q:tx('q2',{c:cc,x:xa,y:xb,rx:ra,ry:rb,m}),steps:[`${xb} = ${m} × ${rb} ÷ ${ra} = ${fmt(n)} g`,`${cc} = ${m} + ${fmt(n)} = ${fmt(m+n)} g`],ans:tx('a2',{n:fmt(n),y:xb,t:fmt(m+n),c:cc})};
  const s=pick([5,10,20,25,40]), w=pick([45,90,95,100,160,200]);
  const q3={q:tx('q3',{s,w}),steps:[tx('s3a'),`${s} ÷ (${s} + ${w}) × 100 = ${fmt(100*s/(s+w),1)} %`],ans:fmt(100*s/(s+w),1)+' %'};
  const [it,kk]=pick(ITEMS);
  const q4={q:tx('q4',{x:tx('i.'+it)}),steps:[tx('w.'+it),tx('s4b',{k:tx('k.'+kk)})],ans:tx('k.'+kk)};
  const [el,ek]=pick(ELS);
  const q5={q:tx('q5',{x:el,c:tx('e.'+el)}),steps:[tx('s5a'),el+': '+tx('m.'+ek)],ans:tx('m.'+ek)};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const m=x.byKind('mass'), bw=(x.KW&&x.KW.bw)||[], raw=x.raw.toLowerCase();
  // a number belongs to the second substance (water, sulphur, nitrogen, zinc) when that word stands just before or just after it
  const isB=n=>{ const tk=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').split(/\s+/), aft=/[,.:;!?]$/.test(tk[0]||'')?'':(tk[1]||''), bef=(raw.slice(0,n.at).trim().split(/[\s,.:;!?]+/).pop())||'';
    return bw.some(w=>aft.startsWith(w)||bef.startsWith(w)); };
  const B=m.filter(isB), A=m.filter(n=>!B.includes(n)), g=n=>n.v*n.f*1000;
  let a=A[0], b=B[0]; if(!b&&A[1]) b=A[1]; if(!a&&B[1]) a=B[1];
  if(a) setP('a',g(a),exT(this,x.ex,'a')+' = '+fmt(g(a))+' g'); if(b) setP('b',g(b),exT(this,x.ex,'b')+' = '+fmt(g(b))+' g'); },
tests:[
  ["en","iron filings 14 g and sulphur 6 g: mixture or compound?","iron",{"a":14,"b":6}],
  ["en","20 g sugar in 180 g water: homogeneous mixture","sugar",{"a":20,"b":180}],
  ["en","50 g sand in 150 g water at a building site, heterogeneous mixture","sand",{"a":50,"b":150}],
  ["en","air is a mixture: 23 g oxygen and 76 g nitrogen","air",{"a":23,"b":76}],
  ["en","brass alloy with 65 g copper and 35 g zinc: element, compound or mixture","brass",{"a":65,"b":35}],
  ["es","limaduras de hierro 14 g y azufre 6 g: ¿mezcla o compuesto?","iron",{"a":14,"b":6}],
  ["es","latón con 65 g de cobre y 35 g de zinc: mezcla homogénea","brass",{"a":65,"b":35}],
  ["hi","लोहे का बुरादा 14 g और गंधक 6 g: मिश्रण या यौगिक?","iron",{"a":14,"b":6}],
  ["hi","180 g पानी में 20 g चीनी: समांगी मिश्रण","sugar",{"a":20,"b":180}],
  ["te","150 g నీటిలో 50 g ఇసుక: విజాతీయ మిశ్రమం","sand",{"a":50,"b":150}],
  ["te","ఇనుప రజను 14 g, గంధకం 6 g: మిశ్రమమా సమ్మేళనమా?","iron",{"a":14,"b":6}],
  ["ta","காற்று ஒரு கலவை: 23 g ஆக்சிஜன், 76 g நைட்ரஜன்","air",{"a":23,"b":76}],
  ["ta","பித்தளை: 65 g செம்பு, 35 g துத்தநாகம் கலவை","brass",{"a":65,"b":35}],
  ["kn","180 g ನೀರಿನಲ್ಲಿ 20 g ಸಕ್ಕರೆ: ಏಕರೂಪ ಮಿಶ್ರಣ","sugar",{"a":20,"b":180}],
  ["kn","ಕಬ್ಬಿಣದ ಪುಡಿ 14 g ಮತ್ತು ಗಂಧಕ 6 g: ಮಿಶ್ರಣವೇ ಸಂಯುಕ್ತವೇ?","iron",{"a":14,"b":6}]
],
i18n:{
 en:{
  "sw.i.iron":"You stir {a} g (grams) of grey iron filings into {b} g of yellow sulphur powder.","sw.i.sugar":"You stir {a} g (grams) of sugar into {b} g of water to make sharbat, a sweet drink.","sw.i.sand":"At a building site, {a} g (grams) of sand is mixed into {b} g of water.","sw.i.air":"A sample of air holds {a} g (grams) of oxygen and {b} g of nitrogen.","sw.i.brass":"{a} g (grams) of copper is melted together with {b} g of zinc to make brass.","sw.idea":"A <b>mixture</b> is two or more things put together but not joined, like rice and dal on a plate. You can use any amounts, and each part keeps its own properties.","sw.share":"Share of {x}: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>. Any amounts still make a mixture.","sw.leftFe":"{l} g of iron is left over","sw.leftS":"{l} g of sulphur is left over","sw.leftNone":"nothing is left over","sw.heat":"Before heating, a magnet can still pull the iron out. When the teacher heats it, iron and sulphur <b>join</b> into a new substance, iron sulphide: a <b>compound</b>.","sw.recipe":"A compound always uses a fixed recipe: 7 g of iron for every 4 g of sulphur. So {P} g of iron sulphide forms and {lo}.","sw.hom":"It is <b>evenly mixed</b> (homogeneous): every part looks the same and you cannot see the separate substances.","sw.het":"It is <b>not evenly mixed</b> (heterogeneous): you can see the sand in the water, and it sinks when you stop stirring.","sw.tryFe":"Try it: change the two amounts and watch what is left over after heating.","sw.try":"Try it: change the two amounts and watch the % change, while it stays a mixture.",
  "name":"Elements, Compounds & Mixtures","short":"element · compound · mixture",
  "fsub":"a mixture has any ratio;  a compound has a fixed ratio",
  "idea":"A pure substance has only one kind of particle: an element (one kind of atom) or a compound (two or more elements joined in a fixed ratio). A mixture has two or more substances that are not joined, in any ratio.",
  "p.a":"first substance","p.b":"second substance",
  "ex.iron":"🧲 Iron + sulphur: mixture or compound?","ex.sugar":"🥤 Sugar in water (sharbat)","ex.sand":"🏗️ Sand and water at a building site","ex.air":"🌬️ Air: a mixture of gases","ex.brass":"🎺 Brass: a mixture of metals",
  "iron.a":"iron","iron.b":"sulphur","sugar.a":"sugar","sugar.b":"water","sand.a":"sand","sand.b":"water","air.a":"oxygen","air.b":"nitrogen","brass.a":"copper","brass.b":"zinc",
  "k.el":"element","k.cmp":"compound","k.hom":"homogeneous mixture","k.het":"heterogeneous mixture",
  "v.type":"type","v.pct":"mass % of {x}","v.P":"iron sulphide after heating","v.L":"left over",
  "l.x":"{m} g of {x}","l.none":"nothing",
  "t1":"{a} g of {x} with {b} g of {y}: the mixture is {pa} % {x} by mass. Change the amounts and it is still a mixture: a mixture has no fixed ratio.",
  "t2c":"When the teacher heats it (lab demo, safety goggles, fume hood), iron and sulphur join in a fixed mass ratio of 7 : 4. {p} g of iron sulphide (FeS) forms and {l} is left over. FeS is a new substance: not magnetic and not yellow.",
  "t2hom":"Homogeneous: the parts are spread evenly, so every part of the sample looks the same and you cannot see the separate substances. Solutions and alloys are homogeneous.",
  "t2het":"Heterogeneous: you can see the different parts, and the sample is not the same everywhere. Here the sand settles to the bottom.",
  "t3":"Ask: a mixture can have any ratio, but a compound always has the same ratio. Why? (In a compound the atoms are joined in fixed numbers, like one Fe to one S in FeS.)",
  "t4.iron":"In the mixture a magnet still pulls out the iron and the sulphur stays yellow: each part keeps its own properties. After heating, the magnet no longer works: the compound has new properties.",
  "t4.sugar":"Sharbat or lemonade is sugar (a compound, C₁₂H₂₂O₁₁) in water (a compound, H₂O). Together they form a homogeneous mixture: a solution. Evaporate the water and the sugar is left.",
  "t4.sand":"Builders mix sand, cement and water. Sand in water is heterogeneous: stop stirring and it settles. Pour off the water (decantation) or filter it.",
  "t4.air":"Air is a homogeneous mixture: about 78 % nitrogen (N₂) and 21 % oxygen (O₂) by volume (76 % and 23 % by mass), plus argon, carbon dioxide and water vapour. N₂, O₂ and Ar are elements; CO₂ and H₂O are compounds.",
  "t4.brass":"Brass is an alloy: copper and zinc melted together. An alloy is a homogeneous mixture: its make-up can change (about 60–70 % copper), so it has no fixed formula.",
  "t5":"Pure substance or mixture? A pure substance has a fixed make-up and a sharp melting or boiling point (pure water boils at 100 °C at sea level). A mixture's make-up can change, and its parts can be separated by physical methods.",
  "t6":"Elements are grouped as metals (shiny, conduct heat and electricity, bend: Fe, Cu, Al), non-metals (usually dull, brittle, poor conductors: S, C, O₂) and metalloids with in-between properties (Si, B, Ge).",
  "c.mix":"mixture","c.heat":"after heating (teacher demo)","c.magnet":"a magnet pulls iron out","c.even":"spread evenly","c.settle":"sand settles","c.zoom":"zoomed in: atoms",
  "c.matter":"matter","c.pure":"pure substance","c.mixt":"mixture","c.el":"element","c.cmp":"compound","c.hom":"homogeneous","c.het":"heterogeneous",
  "c.egHom":"air · sea water","c.egHet":"soil · muddy water","c.before":"before heating","c.after":"after heating","c.ratio":"Fe : S = 7 : 4 → {p} g FeS",
  "q1c":"On the board: {a} g of iron and {b} g of sulphur are heated by the teacher. Iron and sulphur join in the mass ratio 7 : 4. How much iron sulphide forms, and what is left over?",
  "s1a":"Sulphur needed for all the iron: {a} × 4 ÷ 7 = {n} g",
  "s1s":"There is {b} g of sulphur: enough, so all {u} g of iron reacts.",
  "s1i":"There is only {b} g of sulphur: it runs out first, so only {u} g of iron reacts.",
  "s1c":"Iron sulphide = {u} + {v} = {p} g",
  "a1c":"{p} g of FeS; left over: {l}",
  "q1m":"On the board: {a} g of {x} is mixed with {b} g of {y}. What is the mass percentage of {x} in the mixture?",
  "q2":"{c} always has {x} and {y} in the mass ratio {rx} : {ry}. How much {y} joins with {m} g of {x}? What mass of {c} forms?",
  "a2":"{n} g of {y}; {t} g of {c}",
  "q3":"A solution is made with {s} g of salt in {w} g of water. What is the mass percentage of salt?",
  "s3a":"mass % = mass of the part ÷ total mass × 100",
  "q4":"Is {x} an element, a compound, a homogeneous mixture or a heterogeneous mixture?",
  "s4b":"So it is: {k}",
  "i.cu":"copper wire","i.o2":"oxygen gas","i.dw":"distilled water","i.nacl":"pure table salt","i.co2":"carbon dioxide gas","i.sea":"sea water","i.steel":"stainless steel","i.mud":"muddy water","i.oil":"oil and water",
  "w.cu":"Only one kind of atom (Cu); it cannot be broken into simpler substances.","w.o2":"Only oxygen atoms, joined in pairs (O₂): one element.","w.dw":"Only H₂O particles: hydrogen and oxygen joined in a fixed ratio (1 : 8 by mass).",
  "w.nacl":"Only NaCl: sodium and chlorine joined in a fixed ratio, with new properties.","w.co2":"Only CO₂ particles: carbon and oxygen joined in a fixed ratio (3 : 8 by mass).","w.sea":"Salts dissolved in water: every drop is the same, but the amount of salt can change.",
  "w.steel":"Iron, chromium, nickel and a little carbon melted together: an alloy, the same all through.","w.mud":"You can see bits of soil in it, and they settle when it stands.","w.oil":"Two layers you can see: oil floats on water.",
  "q5":"{x}: {c}. Is it a metal, a non-metal or a metalloid?",
  "s5a":"Metals: shiny, conduct heat and electricity, can be hammered into sheets. Non-metals: usually dull, brittle, poor conductors. Metalloids: some of each.",
  "e.Cu":"shiny, bends without breaking, conducts electricity very well","e.Al":"light and shiny; made into foil and wires","e.Hg":"a shiny liquid at room temperature that conducts electricity",
  "e.S":"a yellow, brittle powder that does not conduct electricity","e.I":"shiny grey-black crystals, but brittle and a poor conductor","e.Si":"shiny grey and brittle; conducts a little (used in computer chips)","e.B":"hard and black; conducts poorly when cold and better when hot",
  "m.m":"metal","m.n":"non-metal","m.md":"metalloid"
 },
 es:{
  "sw.i.iron":"Remueves {a} g (gramos) de limaduras grises de hierro en {b} g de azufre amarillo en polvo.","sw.i.sugar":"Remueves {a} g (gramos) de azúcar en {b} g de agua para hacer sharbat, una bebida dulce.","sw.i.sand":"En una obra, se mezclan {a} g (gramos) de arena con {b} g de agua.","sw.i.air":"Una muestra de aire tiene {a} g (gramos) de oxígeno y {b} g de nitrógeno.","sw.i.brass":"Se funden juntos {a} g (gramos) de cobre y {b} g de zinc para hacer latón.","sw.idea":"Una <b>mezcla</b> son dos o más cosas puestas juntas pero no unidas, como arroz y lentejas en un plato. Puedes usar cualquier cantidad, y cada parte conserva sus propiedades.","sw.share":"Parte de {x}: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>. Con cualquier cantidad sigue siendo una mezcla.","sw.leftFe":"sobran {l} g de hierro","sw.leftS":"sobran {l} g de azufre","sw.leftNone":"no sobra nada","sw.heat":"Antes de calentar, un imán todavía puede sacar el hierro. Cuando el docente lo calienta, el hierro y el azufre <b>se unen</b> en una sustancia nueva, el sulfuro de hierro: un <b>compuesto</b>.","sw.recipe":"Un compuesto siempre sigue una receta fija: 7 g de hierro por cada 4 g de azufre. Así que se forman {P} g de sulfuro de hierro y {lo}.","sw.hom":"Está <b>mezclada por igual</b> (homogénea): todas las partes se ven iguales y no puedes ver las sustancias por separado.","sw.het":"<b>No está mezclada por igual</b> (heterogénea): ves la arena en el agua, y se hunde cuando dejas de remover.","sw.tryFe":"Pruébalo: cambia las dos cantidades y mira qué sobra después de calentar.","sw.try":"Pruébalo: cambia las dos cantidades y mira cómo cambia el %, mientras sigue siendo una mezcla.",
  "name":"Elementos, compuestos y mezclas","short":"elemento · compuesto · mezcla",
  "fsub":"una mezcla tiene cualquier proporción;  un compuesto tiene una proporción fija",
  "idea":"Una sustancia pura tiene un solo tipo de partícula: un elemento (un solo tipo de átomo) o un compuesto (dos o más elementos unidos en una proporción fija). Una mezcla tiene dos o más sustancias que no están unidas, en cualquier proporción.",
  "p.a":"primera sustancia","p.b":"segunda sustancia",
  "ex.iron":"🧲 Hierro + azufre: ¿mezcla o compuesto?","ex.sugar":"🥤 Azúcar en agua (limonada)","ex.sand":"🏗️ Arena y agua en una obra","ex.air":"🌬️ El aire: una mezcla de gases","ex.brass":"🎺 Latón: una mezcla de metales",
  "iron.a":"hierro","iron.b":"azufre","sugar.a":"azúcar","sugar.b":"agua","sand.a":"arena","sand.b":"agua","air.a":"oxígeno","air.b":"nitrógeno","brass.a":"cobre","brass.b":"zinc",
  "k.el":"elemento","k.cmp":"compuesto","k.hom":"mezcla homogénea","k.het":"mezcla heterogénea",
  "v.type":"tipo","v.pct":"% en masa de {x}","v.P":"sulfuro de hierro tras calentar","v.L":"sobrante",
  "l.x":"{m} g de {x}","l.none":"nada",
  "t1":"{a} g de {x} con {b} g de {y}: la mezcla tiene {pa} % de {x} en masa. Cambia las cantidades y sigue siendo una mezcla: una mezcla no tiene proporción fija.",
  "t2c":"Cuando la profesora lo calienta (demostración de laboratorio, gafas de seguridad, campana extractora), el hierro y el azufre se unen en una proporción fija de 7 : 4 en masa. Se forman {p} g de sulfuro de hierro (FeS) y sobra {l}. El FeS es una sustancia nueva: no es magnético ni amarillo.",
  "t2hom":"Homogénea: las partes están repartidas por igual, así que toda la muestra se ve igual y no se distinguen las sustancias. Las disoluciones y las aleaciones son homogéneas.",
  "t2het":"Heterogénea: se ven las distintas partes y la muestra no es igual en todas partes. Aquí la arena se deposita en el fondo.",
  "t3":"Pregunta: una mezcla puede tener cualquier proporción, pero un compuesto siempre tiene la misma. ¿Por qué? (En un compuesto los átomos se unen en números fijos, como un Fe por cada S en el FeS.)",
  "t4.iron":"En la mezcla un imán todavía saca el hierro y el azufre sigue amarillo: cada parte conserva sus propiedades. Después de calentar, el imán ya no funciona: el compuesto tiene propiedades nuevas.",
  "t4.sugar":"La limonada es azúcar (un compuesto, C₁₂H₂₂O₁₁) en agua (un compuesto, H₂O). Juntos forman una mezcla homogénea: una disolución. Si se evapora el agua, queda el azúcar.",
  "t4.sand":"En la obra se mezclan arena, cemento y agua. La arena en agua es heterogénea: si dejas de remover, se deposita. Se puede verter el agua (decantación) o filtrarla.",
  "t4.air":"El aire es una mezcla homogénea: cerca de 78 % de nitrógeno (N₂) y 21 % de oxígeno (O₂) en volumen (76 % y 23 % en masa), más argón, dióxido de carbono y vapor de agua. N₂, O₂ y Ar son elementos; CO₂ y H₂O son compuestos.",
  "t4.brass":"El latón es una aleación: cobre y zinc fundidos juntos. Una aleación es una mezcla homogénea: su composición puede cambiar (entre 60 y 70 % de cobre), así que no tiene fórmula fija.",
  "t5":"¿Sustancia pura o mezcla? Una sustancia pura tiene composición fija y un punto de fusión o ebullición definido (el agua pura hierve a 100 °C al nivel del mar). La composición de una mezcla puede variar y sus partes se separan por métodos físicos.",
  "t6":"Los elementos se agrupan en metales (brillantes, conducen el calor y la electricidad, se doblan: Fe, Cu, Al), no metales (casi siempre opacos, frágiles, malos conductores: S, C, O₂) y metaloides, con propiedades intermedias (Si, B, Ge).",
  "c.mix":"mezcla","c.heat":"tras calentar (demostración)","c.magnet":"un imán saca el hierro","c.even":"repartido por igual","c.settle":"la arena se deposita","c.zoom":"ampliado: átomos",
  "c.matter":"materia","c.pure":"sustancia pura","c.mixt":"mezcla","c.el":"elemento","c.cmp":"compuesto","c.hom":"homogénea","c.het":"heterogénea",
  "c.egHom":"aire · agua de mar","c.egHet":"suelo · agua turbia","c.before":"antes de calentar","c.after":"tras calentar","c.ratio":"Fe : S = 7 : 4 → {p} g de FeS",
  "q1c":"En la pizarra: la profesora calienta {a} g de hierro y {b} g de azufre. El hierro y el azufre se unen en la proporción en masa 7 : 4. ¿Cuánto sulfuro de hierro se forma y qué sobra?",
  "s1a":"Azufre necesario para todo el hierro: {a} × 4 ÷ 7 = {n} g",
  "s1s":"Hay {b} g de azufre: alcanza, así que reaccionan los {u} g de hierro.",
  "s1i":"Solo hay {b} g de azufre: se acaba primero, así que solo reaccionan {u} g de hierro.",
  "s1c":"Sulfuro de hierro = {u} + {v} = {p} g",
  "a1c":"{p} g de FeS; sobra: {l}",
  "q1m":"En la pizarra: se mezclan {a} g de {x} con {b} g de {y}. ¿Cuál es el porcentaje en masa de {x} en la mezcla?",
  "q2":"El {c} siempre tiene {x} y {y} en la proporción en masa {rx} : {ry}. ¿Cuánto {y} se une con {m} g de {x}? ¿Qué masa de {c} se forma?",
  "a2":"{n} g de {y}; {t} g de {c}",
  "q3":"Se prepara una disolución con {s} g de sal en {w} g de agua. ¿Cuál es el porcentaje en masa de sal?",
  "s3a":"% en masa = masa de la parte ÷ masa total × 100",
  "q4":"¿{x} es un elemento, un compuesto, una mezcla homogénea o una mezcla heterogénea?",
  "s4b":"Entonces es: {k}",
  "i.cu":"El alambre de cobre","i.o2":"El oxígeno gaseoso","i.dw":"El agua destilada","i.nacl":"La sal de mesa pura","i.co2":"El dióxido de carbono","i.sea":"El agua de mar","i.steel":"El acero inoxidable","i.mud":"El agua turbia con barro","i.oil":"El aceite con agua",
  "w.cu":"Un solo tipo de átomo (Cu); no se puede descomponer en sustancias más simples.","w.o2":"Solo átomos de oxígeno, unidos en parejas (O₂): un elemento.","w.dw":"Solo partículas de H₂O: hidrógeno y oxígeno unidos en proporción fija (1 : 8 en masa).",
  "w.nacl":"Solo NaCl: sodio y cloro unidos en proporción fija, con propiedades nuevas.","w.co2":"Solo partículas de CO₂: carbono y oxígeno unidos en proporción fija (3 : 8 en masa).","w.sea":"Sales disueltas en agua: cada gota es igual, pero la cantidad de sal puede variar.",
  "w.steel":"Hierro, cromo, níquel y algo de carbono fundidos juntos: una aleación, igual en todas partes.","w.mud":"Se ven trocitos de tierra y se depositan si se deja reposar.","w.oil":"Dos capas que se ven: el aceite flota sobre el agua.",
  "q5":"{x}: {c}. ¿Es un metal, un no metal o un metaloide?",
  "s5a":"Metales: brillantes, conducen el calor y la electricidad, se pueden laminar. No metales: casi siempre opacos, frágiles, malos conductores. Metaloides: un poco de cada.",
  "e.Cu":"brillante, se dobla sin romperse y conduce muy bien la electricidad","e.Al":"ligero y brillante; se hace papel de aluminio y cables","e.Hg":"un líquido brillante a temperatura ambiente que conduce la electricidad",
  "e.S":"un polvo amarillo y frágil que no conduce la electricidad","e.I":"cristales brillantes gris oscuro, pero frágiles y malos conductores","e.Si":"gris brillante y frágil; conduce un poco (se usa en chips)","e.B":"duro y negro; conduce mal en frío y mejor en caliente",
  "m.m":"metal","m.n":"no metal","m.md":"metaloide"
 },
 hi:{
  "sw.i.iron":"आप {a} g (ग्राम) स्लेटी लोहे के बुरादे को {b} g पीले गंधक के चूर्ण में मिलाते हैं।","sw.i.sugar":"आप {a} g (ग्राम) चीनी को {b} g पानी में घोलकर शरबत, एक मीठा पेय, बनाते हैं।","sw.i.sand":"एक निर्माण स्थल पर {a} g (ग्राम) रेत {b} g पानी में मिलाई जाती है।","sw.i.air":"हवा के एक नमूने में {a} g (ग्राम) ऑक्सीजन और {b} g नाइट्रोजन है।","sw.i.brass":"{a} g (ग्राम) ताँबे को {b} g ज़िंक के साथ पिघलाकर पीतल बनाया जाता है।","sw.idea":"<b>मिश्रण</b> दो या अधिक चीज़ें हैं जो साथ रखी गई हैं पर जुड़ी नहीं हैं, जैसे थाली में चावल और दाल। आप कोई भी मात्रा ले सकते हैं, और हर भाग अपने गुण बनाए रखता है।","sw.share":"{x} का हिस्सा: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>। कोई भी मात्रा हो, मिश्रण ही बनता है।","sw.leftFe":"{l} g लोहा बच जाता है","sw.leftS":"{l} g गंधक बच जाता है","sw.leftNone":"कुछ नहीं बचता","sw.heat":"गरम करने से पहले चुंबक अब भी लोहे को खींचकर निकाल सकता है। जब शिक्षक इसे गरम करते हैं, तो लोहा और गंधक <b>जुड़कर</b> एक नया पदार्थ, आयरन सल्फाइड, बनाते हैं: एक <b>यौगिक</b>।","sw.recipe":"यौगिक हमेशा एक तय नुस्खा मानता है: हर 4 g गंधक के लिए 7 g लोहा। इसलिए {P} g आयरन सल्फाइड बनता है और {lo}।","sw.hom":"यह <b>एक-सा मिला हुआ</b> (समांगी) है: हर भाग एक जैसा दिखता है और आप अलग-अलग पदार्थ नहीं देख सकते।","sw.het":"यह <b>एक-सा मिला हुआ नहीं</b> (विषमांगी) है: आप पानी में रेत देख सकते हैं, और हिलाना बंद करने पर वह नीचे बैठ जाती है।","sw.tryFe":"करके देखिए: दोनों मात्राएँ बदलिए और देखिए कि गरम करने के बाद क्या बचता है।","sw.try":"करके देखिए: दोनों मात्राएँ बदलिए और % को बदलते देखिए, जबकि यह मिश्रण ही रहता है।",
  "name":"तत्व, यौगिक और मिश्रण","short":"तत्व · यौगिक · मिश्रण",
  "fsub":"मिश्रण में कोई भी अनुपात;  यौगिक में निश्चित अनुपात",
  "idea":"शुद्ध पदार्थ में केवल एक प्रकार के कण होते हैं: तत्व (एक ही प्रकार के परमाणु) या यौगिक (दो या अधिक तत्व निश्चित अनुपात में जुड़े)। मिश्रण में दो या अधिक पदार्थ होते हैं जो जुड़े नहीं होते, किसी भी अनुपात में।",
  "p.a":"पहला पदार्थ","p.b":"दूसरा पदार्थ",
  "ex.iron":"🧲 लोहा + गंधक: मिश्रण या यौगिक?","ex.sugar":"🥤 पानी में चीनी (शरबत)","ex.sand":"🏗️ निर्माण स्थल पर रेत और पानी","ex.air":"🌬️ वायु: गैसों का मिश्रण","ex.brass":"🎺 पीतल: धातुओं का मिश्रण",
  "iron.a":"लोहा","iron.b":"गंधक","sugar.a":"चीनी","sugar.b":"पानी","sand.a":"रेत","sand.b":"पानी","air.a":"ऑक्सीजन","air.b":"नाइट्रोजन","brass.a":"ताँबा","brass.b":"जस्ता",
  "k.el":"तत्व","k.cmp":"यौगिक","k.hom":"समांगी मिश्रण","k.het":"विषमांगी मिश्रण",
  "v.type":"प्रकार","v.pct":"{x} का द्रव्यमान %","v.P":"गरम करने के बाद आयरन सल्फाइड","v.L":"बचा हुआ",
  "l.x":"{m} g {x}","l.none":"कुछ नहीं",
  "t1":"{a} g {x} के साथ {b} g {y}: मिश्रण में द्रव्यमान से {pa} % {x} है। मात्राएँ बदलिए, फिर भी यह मिश्रण ही है: मिश्रण का कोई निश्चित अनुपात नहीं होता।",
  "t2c":"जब शिक्षक इसे गरम करते हैं (प्रयोगशाला प्रदर्शन, सुरक्षा चश्मा, धूम-निकास), लोहा और गंधक द्रव्यमान के निश्चित अनुपात 7 : 4 में जुड़ते हैं। {p} g आयरन सल्फाइड (FeS) बनता है और {l} बचता है। FeS नया पदार्थ है: न चुंबकीय, न पीला।",
  "t2hom":"समांगी: भाग बराबर फैले होते हैं, इसलिए नमूने का हर भाग एक जैसा दिखता है और अलग पदार्थ दिखाई नहीं देते। विलयन और मिश्रधातु समांगी होते हैं।",
  "t2het":"विषमांगी: अलग-अलग भाग दिखाई देते हैं, और नमूना हर जगह एक जैसा नहीं होता। यहाँ रेत नीचे बैठ जाती है।",
  "t3":"पूछिए: मिश्रण में कोई भी अनुपात हो सकता है, पर यौगिक में अनुपात हमेशा वही रहता है। क्यों? (यौगिक में परमाणु निश्चित संख्या में जुड़े होते हैं, जैसे FeS में एक Fe के साथ एक S।)",
  "t4.iron":"मिश्रण में चुंबक अब भी लोहे को खींच लेता है और गंधक पीला ही रहता है: हर भाग अपने गुण रखता है। गरम करने के बाद चुंबक काम नहीं करता: यौगिक के गुण नए हैं।",
  "t4.sugar":"शरबत या नींबू पानी में चीनी (यौगिक, C₁₂H₂₂O₁₁) पानी (यौगिक, H₂O) में घुली होती है। दोनों मिलकर समांगी मिश्रण बनाते हैं: विलयन। पानी वाष्पित करें तो चीनी बच जाती है।",
  "t4.sand":"मिस्त्री रेत, सीमेंट और पानी मिलाते हैं। पानी में रेत विषमांगी है: हिलाना बंद करें तो वह बैठ जाती है। पानी को निथारें (निस्तारण) या छान लें।",
  "t4.air":"वायु समांगी मिश्रण है: आयतन से लगभग 78 % नाइट्रोजन (N₂) और 21 % ऑक्सीजन (O₂) (द्रव्यमान से 76 % और 23 %), साथ में आर्गन, कार्बन डाइऑक्साइड और जलवाष्प। N₂, O₂ और Ar तत्व हैं; CO₂ और H₂O यौगिक हैं।",
  "t4.brass":"पीतल एक मिश्रधातु है: ताँबा और जस्ता साथ पिघलाकर बनी। मिश्रधातु समांगी मिश्रण है: उसकी बनावट बदल सकती है (लगभग 60–70 % ताँबा), इसलिए उसका कोई निश्चित सूत्र नहीं।",
  "t5":"शुद्ध पदार्थ या मिश्रण? शुद्ध पदार्थ की बनावट निश्चित होती है और गलनांक या क्वथनांक तय होता है (शुद्ध पानी समुद्र तल पर 100 °C पर उबलता है)। मिश्रण की बनावट बदल सकती है, और उसके भाग भौतिक विधियों से अलग किए जा सकते हैं।",
  "t6":"तत्वों के समूह: धातुएँ (चमकीली, ऊष्मा और विद्युत की सुचालक, मुड़ने वाली: Fe, Cu, Al), अधातुएँ (प्रायः मंद, भंगुर, कुचालक: S, C, O₂) और उपधातुएँ, जिनके गुण बीच के होते हैं (Si, B, Ge)।",
  "c.mix":"मिश्रण","c.heat":"गरम करने के बाद (शिक्षक प्रदर्शन)","c.magnet":"चुंबक लोहा खींचता है","c.even":"बराबर फैला","c.settle":"रेत नीचे बैठती है","c.zoom":"बड़ा करके: परमाणु",
  "c.matter":"द्रव्य","c.pure":"शुद्ध पदार्थ","c.mixt":"मिश्रण","c.el":"तत्व","c.cmp":"यौगिक","c.hom":"समांगी","c.het":"विषमांगी",
  "c.egHom":"वायु · समुद्री जल","c.egHet":"मिट्टी · गंदला पानी","c.before":"गरम करने से पहले","c.after":"गरम करने के बाद","c.ratio":"Fe : S = 7 : 4 → {p} g FeS",
  "q1c":"बोर्ड पर: शिक्षक {a} g लोहा और {b} g गंधक गरम करते हैं। लोहा और गंधक द्रव्यमान अनुपात 7 : 4 में जुड़ते हैं। कितना आयरन सल्फाइड बनेगा, और क्या बचेगा?",
  "s1a":"सारे लोहे के लिए आवश्यक गंधक: {a} × 4 ÷ 7 = {n} g",
  "s1s":"गंधक {b} g है: पर्याप्त, इसलिए पूरा {u} g लोहा अभिक्रिया करता है।",
  "s1i":"गंधक केवल {b} g है: वह पहले खत्म होता है, इसलिए केवल {u} g लोहा अभिक्रिया करता है।",
  "s1c":"आयरन सल्फाइड = {u} + {v} = {p} g",
  "a1c":"{p} g FeS; बचा: {l}",
  "q1m":"बोर्ड पर: {a} g {x} को {b} g {y} में मिलाया गया। मिश्रण में {x} का द्रव्यमान प्रतिशत क्या है?",
  "q2":"{c} में {x} और {y} हमेशा द्रव्यमान अनुपात {rx} : {ry} में होते हैं। {m} g {x} के साथ कितना {y} जुड़ेगा? कितना {c} बनेगा?",
  "a2":"{n} g {y}; {t} g {c}",
  "q3":"{w} g पानी में {s} g नमक घोलकर विलयन बनाया गया। नमक का द्रव्यमान प्रतिशत क्या है?",
  "s3a":"द्रव्यमान % = भाग का द्रव्यमान ÷ कुल द्रव्यमान × 100",
  "q4":"{x} तत्व है, यौगिक है, समांगी मिश्रण है या विषमांगी मिश्रण?",
  "s4b":"इसलिए यह है: {k}",
  "i.cu":"ताँबे का तार","i.o2":"ऑक्सीजन गैस","i.dw":"आसुत जल","i.nacl":"शुद्ध खाने का नमक","i.co2":"कार्बन डाइऑक्साइड गैस","i.sea":"समुद्री जल","i.steel":"स्टेनलेस स्टील","i.mud":"गंदला पानी","i.oil":"तेल और पानी",
  "w.cu":"केवल एक प्रकार का परमाणु (Cu); इसे सरल पदार्थों में तोड़ा नहीं जा सकता।","w.o2":"केवल ऑक्सीजन परमाणु, जोड़ों में जुड़े (O₂): एक तत्व।","w.dw":"केवल H₂O कण: हाइड्रोजन और ऑक्सीजन निश्चित अनुपात (द्रव्यमान से 1 : 8) में जुड़े।",
  "w.nacl":"केवल Na⁠Cl: सोडियम और क्लोरीन निश्चित अनुपात में जुड़े, नए गुणों के साथ।","w.co2":"केवल CO₂ कण: कार्बन और ऑक्सीजन निश्चित अनुपात (द्रव्यमान से 3 : 8) में जुड़े।","w.sea":"पानी में घुले लवण: हर बूँद एक जैसी, पर नमक की मात्रा बदल सकती है।",
  "w.steel":"लोहा, क्रोमियम, निकेल और थोड़ा कार्बन साथ पिघलाए गए: मिश्रधातु, हर जगह एक जैसी।","w.mud":"इसमें मिट्टी के कण दिखते हैं, और रखने पर नीचे बैठ जाते हैं।","w.oil":"दो परतें दिखती हैं: तेल पानी पर तैरता है।",
  "q5":"{x}: {c}। यह धातु है, अधातु है या उपधातु?",
  "s5a":"धातुएँ: चमकीली, ऊष्मा और विद्युत की सुचालक, पीटकर चादर बनती हैं। अधातुएँ: प्रायः मंद, भंगुर, कुचालक। उपधातुएँ: दोनों के कुछ गुण।",
  "e.Cu":"चमकीला, बिना टूटे मुड़ता है, विद्युत का बहुत अच्छा सुचालक","e.Al":"हल्का और चमकीला; इससे पन्नी और तार बनते हैं","e.Hg":"कमरे के ताप पर चमकीला द्रव जो विद्युत का चालन करता है",
  "e.S":"पीला, भंगुर चूर्ण जो विद्युत का चालन नहीं करता","e.I":"चमकीले धूसर-काले क्रिस्टल, पर भंगुर और कुचालक","e.Si":"चमकीला धूसर और भंगुर; थोड़ा चालन करता है (कंप्यूटर चिप में)","e.B":"कठोर और काला; ठंडा होने पर कम और गरम होने पर अधिक चालन",
  "m.m":"धातु","m.n":"अधातु","m.md":"उपधातु"
 },
 te:{
  "sw.i.iron":"మీరు {a} g (గ్రాములు) బూడిద రంగు ఇనుప రజనును {b} g పసుపు గంధకపు పొడిలో కలుపుతారు.","sw.i.sugar":"మీరు {a} g (గ్రాములు) చక్కెరను {b} g నీటిలో కలిపి షర్బత్ అనే తీపి పానీయం చేస్తారు.","sw.i.sand":"ఒక నిర్మాణ స్థలంలో {a} g (గ్రాములు) ఇసుకను {b} g నీటిలో కలుపుతారు.","sw.i.air":"గాలి నమూనాలో {a} g (గ్రాములు) ఆక్సిజన్, {b} g నైట్రోజన్ ఉన్నాయి.","sw.i.brass":"ఇత్తడి చేయడానికి {a} g (గ్రాములు) రాగిని {b} g జింక్‌తో కలిపి కరిగిస్తారు.","sw.idea":"<b>మిశ్రమం</b> అంటే కలిపి ఉంచిన కానీ బంధం ఏర్పడని రెండు లేదా ఎక్కువ వస్తువులు, పళ్లెంలో అన్నం, పప్పులా. ఏ పరిమాణాలైనా వాడవచ్చు, ప్రతి భాగం తన గుణాలను నిలుపుకుంటుంది.","sw.share":"{x} వాటా: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>. ఏ పరిమాణాలైనా మిశ్రమమే అవుతుంది.","sw.leftFe":"{l} g ఇనుము మిగులుతుంది","sw.leftS":"{l} g గంధకం మిగులుతుంది","sw.leftNone":"ఏమీ మిగలదు","sw.heat":"వేడి చేసే ముందు అయస్కాంతం ఇంకా ఇనుమును బయటకు లాగగలదు. ఉపాధ్యాయులు దాన్ని వేడి చేసినప్పుడు ఇనుము, గంధకం <b>కలిసి</b> ఐరన్ సల్ఫైడ్ అనే కొత్త పదార్థం అవుతాయి: ఒక <b>సమ్మేళనం</b>.","sw.recipe":"సమ్మేళనం ఎప్పుడూ స్థిరమైన లెక్కనే పాటిస్తుంది: ప్రతి 4 g గంధకానికి 7 g ఇనుము. కాబట్టి {P} g ఐరన్ సల్ఫైడ్ ఏర్పడుతుంది, {lo}.","sw.hom":"ఇది <b>సమానంగా కలిసింది</b> (సజాతీయ): ప్రతి భాగం ఒకేలా కనిపిస్తుంది, వేర్వేరు పదార్థాలు కనిపించవు.","sw.het":"ఇది <b>సమానంగా కలవలేదు</b> (విజాతీయ): నీటిలో ఇసుక కనిపిస్తుంది, కలపడం ఆపితే అది అడుగుకు చేరుతుంది.","sw.tryFe":"ప్రయత్నించండి: రెండు పరిమాణాలను మార్చి వేడి చేశాక ఏమి మిగులుతుందో చూడండి.","sw.try":"ప్రయత్నించండి: రెండు పరిమాణాలను మార్చి % మారడం చూడండి, అయినా అది మిశ్రమమే.",
  "name":"మూలకాలు, సమ్మేళనాలు, మిశ్రమాలు","short":"మూలకం · సమ్మేళనం · మిశ్రమం",
  "fsub":"మిశ్రమంలో ఏ నిష్పత్తైనా;  సమ్మేళనంలో స్థిర నిష్పత్తి",
  "idea":"శుద్ధ పదార్థంలో ఒకే రకమైన కణాలు ఉంటాయి: మూలకం (ఒకే రకమైన పరమాణువులు) లేదా సమ్మేళనం (రెండు లేదా ఎక్కువ మూలకాలు స్థిర నిష్పత్తిలో కలిసినవి). మిశ్రమంలో కలవకుండా ఉన్న రెండు లేదా ఎక్కువ పదార్థాలు ఏ నిష్పత్తిలోనైనా ఉంటాయి.",
  "p.a":"మొదటి పదార్థం","p.b":"రెండవ పదార్థం",
  "ex.iron":"🧲 ఇనుము + గంధకం: మిశ్రమమా సమ్మేళనమా?","ex.sugar":"🥤 నీటిలో చక్కెర (షర్బత్)","ex.sand":"🏗️ నిర్మాణ స్థలంలో ఇసుక, నీరు","ex.air":"🌬️ గాలి: వాయువుల మిశ్రమం","ex.brass":"🎺 ఇత్తడి: లోహాల మిశ్రమం",
  "iron.a":"ఇనుము","iron.b":"గంధకం","sugar.a":"చక్కెర","sugar.b":"నీరు","sand.a":"ఇసుక","sand.b":"నీరు","air.a":"ఆక్సిజన్","air.b":"నైట్రోజన్","brass.a":"రాగి","brass.b":"జింక్",
  "k.el":"మూలకం","k.cmp":"సమ్మేళనం","k.hom":"సజాతీయ మిశ్రమం","k.het":"విజాతీయ మిశ్రమం",
  "v.type":"రకం","v.pct":"{x} ద్రవ్యరాశి %","v.P":"వేడి చేశాక ఐరన్ సల్ఫైడ్","v.L":"మిగిలింది",
  "l.x":"{m} g {x}","l.none":"ఏమీ లేదు",
  "t1":"{a} g {x} తో {b} g {y}: మిశ్రమంలో ద్రవ్యరాశి ప్రకారం {pa} % {x}. పరిమాణాలు మార్చినా అది మిశ్రమమే: మిశ్రమానికి స్థిర నిష్పత్తి లేదు.",
  "t2c":"ఉపాధ్యాయులు దీన్ని వేడి చేసినప్పుడు (ప్రయోగశాల ప్రదర్శన, రక్షణ కళ్లద్దాలు, పొగ గొట్టం) ఇనుము, గంధకం ద్రవ్యరాశి స్థిర నిష్పత్తి 7 : 4 లో కలుస్తాయి. {p} g ఐరన్ సల్ఫైడ్ (FeS) ఏర్పడుతుంది, {l} మిగులుతుంది. FeS కొత్త పదార్థం: అయస్కాంత గుణం లేదు, పసుపు కాదు.",
  "t2hom":"సజాతీయం: భాగాలు సమానంగా వ్యాపించి ఉంటాయి, కాబట్టి నమూనా అంతా ఒకేలా కనిపిస్తుంది, వేర్వేరు పదార్థాలు కనిపించవు. ద్రావణాలు, మిశ్రలోహాలు సజాతీయాలు.",
  "t2het":"విజాతీయం: వేర్వేరు భాగాలు కనిపిస్తాయి, నమూనా అన్నిచోట్లా ఒకేలా ఉండదు. ఇక్కడ ఇసుక అడుగుకు చేరుతుంది.",
  "t3":"అడగండి: మిశ్రమానికి ఏ నిష్పత్తైనా ఉండవచ్చు, కానీ సమ్మేళనానికి ఎప్పుడూ అదే నిష్పత్తి. ఎందుకు? (సమ్మేళనంలో పరమాణువులు స్థిర సంఖ్యలో కలుస్తాయి, FeS లో ఒక Fe కి ఒక S లాగా.)",
  "t4.iron":"మిశ్రమంలో అయస్కాంతం ఇంకా ఇనుమును లాగుతుంది, గంధకం పసుపుగానే ఉంటుంది: ప్రతి భాగం తన గుణాలను నిలుపుకుంటుంది. వేడి చేశాక అయస్కాంతం పనిచేయదు: సమ్మేళనానికి కొత్త గుణాలు.",
  "t4.sugar":"షర్బత్ లేదా నిమ్మరసం అంటే చక్కెర (సమ్మేళనం, C₁₂H₂₂O₁₁) నీటిలో (సమ్మేళనం, H₂O). రెండూ కలిసి సజాతీయ మిశ్రమం: ద్రావణం. నీటిని ఆవిరి చేస్తే చక్కెర మిగులుతుంది.",
  "t4.sand":"మేస్త్రీలు ఇసుక, సిమెంటు, నీరు కలుపుతారు. నీటిలో ఇసుక విజాతీయం: కలపడం ఆపితే అడుగుకు చేరుతుంది. నీటిని వంపేయవచ్చు (తేర్చడం) లేదా వడపోయవచ్చు.",
  "t4.air":"గాలి సజాతీయ మిశ్రమం: ఘనపరిమాణం ప్రకారం సుమారు 78 % నైట్రోజన్ (N₂), 21 % ఆక్సిజన్ (O₂) (ద్రవ్యరాశి ప్రకారం 76 %, 23 %), ఇంకా ఆర్గాన్, కార్బన్ డయాక్సైడ్, నీటి ఆవిరి. N₂, O₂, Ar మూలకాలు; CO₂, H₂O సమ్మేళనాలు.",
  "t4.brass":"ఇత్తడి ఒక మిశ్రలోహం: రాగి, జింక్ కలిపి కరిగించినది. మిశ్రలోహం సజాతీయ మిశ్రమం: దాని కూర్పు మారవచ్చు (సుమారు 60–70 % రాగి), కాబట్టి స్థిర ఫార్ములా లేదు.",
  "t5":"శుద్ధ పదార్థమా మిశ్రమమా? శుద్ధ పదార్థానికి స్థిర కూర్పు, నిర్దిష్ట ద్రవీభవన లేదా బాష్పీభవన స్థానం ఉంటాయి (శుద్ధ నీరు సముద్ర మట్టం వద్ద 100 °C కి మరుగుతుంది). మిశ్రమం కూర్పు మారవచ్చు, దాని భాగాలను భౌతిక పద్ధతులతో వేరు చేయవచ్చు.",
  "t6":"మూలకాల వర్గాలు: లోహాలు (మెరుపు, ఉష్ణ, విద్యుత్ వాహకాలు, వంగుతాయి: Fe, Cu, Al), అలోహాలు (సాధారణంగా మెరుపు లేనివి, పెళుసు, అధమ వాహకాలు: S, C, O₂), మధ్యస్థ గుణాలున్న అర్ధలోహాలు (Si, B, Ge).",
  "c.mix":"మిశ్రమం","c.heat":"వేడి చేశాక (ఉపాధ్యాయ ప్రదర్శన)","c.magnet":"అయస్కాంతం ఇనుమును లాగుతుంది","c.even":"సమానంగా వ్యాపించింది","c.settle":"ఇసుక అడుగుకు","c.zoom":"పెద్దగా చూస్తే: పరమాణువులు",
  "c.matter":"పదార్థం","c.pure":"శుద్ధ పదార్థం","c.mixt":"మిశ్రమం","c.el":"మూలకం","c.cmp":"సమ్మేళనం","c.hom":"సజాతీయ","c.het":"విజాతీయ",
  "c.egHom":"గాలి · సముద్రపు నీరు","c.egHet":"మట్టి · బురద నీరు","c.before":"వేడి చేయక ముందు","c.after":"వేడి చేశాక","c.ratio":"Fe : S = 7 : 4 → {p} g FeS",
  "q1c":"బోర్డుపై: ఉపాధ్యాయులు {a} g ఇనుము, {b} g గంధకం వేడి చేస్తారు. ఇనుము, గంధకం ద్రవ్యరాశి నిష్పత్తి 7 : 4 లో కలుస్తాయి. ఎంత ఐరన్ సల్ఫైడ్ ఏర్పడుతుంది, ఏం మిగులుతుంది?",
  "s1a":"మొత్తం ఇనుముకు కావలసిన గంధకం: {a} × 4 ÷ 7 = {n} g",
  "s1s":"గంధకం {b} g ఉంది: సరిపోతుంది, కాబట్టి మొత్తం {u} g ఇనుము చర్య జరుపుతుంది.",
  "s1i":"గంధకం {b} g మాత్రమే: అది ముందు అయిపోతుంది, కాబట్టి {u} g ఇనుము మాత్రమే చర్య జరుపుతుంది.",
  "s1c":"ఐరన్ సల్ఫైడ్ = {u} + {v} = {p} g",
  "a1c":"{p} g FeS; మిగిలింది: {l}",
  "q1m":"బోర్డుపై: {a} g {x} ను {b} g {y} తో కలిపారు. మిశ్రమంలో {x} ద్రవ్యరాశి శాతం ఎంత?",
  "q2":"{c} లో {x}, {y} ఎప్పుడూ ద్రవ్యరాశి నిష్పత్తి {rx} : {ry} లో ఉంటాయి. {m} g {x} తో ఎంత {y} కలుస్తుంది? ఎంత {c} ఏర్పడుతుంది?",
  "a2":"{n} g {y}; {t} g {c}",
  "q3":"{w} g నీటిలో {s} g ఉప్పు కరిగించి ద్రావణం తయారు చేశారు. ఉప్పు ద్రవ్యరాశి శాతం ఎంత?",
  "s3a":"ద్రవ్యరాశి % = భాగం ద్రవ్యరాశి ÷ మొత్తం ద్రవ్యరాశి × 100",
  "q4":"{x} మూలకమా, సమ్మేళనమా, సజాతీయ మిశ్రమమా లేక విజాతీయ మిశ్రమమా?",
  "s4b":"కాబట్టి ఇది: {k}",
  "i.cu":"రాగి తీగ","i.o2":"ఆక్సిజన్ వాయువు","i.dw":"స్వేదన జలం","i.nacl":"శుద్ధ ఉప్పు","i.co2":"కార్బన్ డయాక్సైడ్ వాయువు","i.sea":"సముద్రపు నీరు","i.steel":"స్టెయిన్‌లెస్ స్టీల్","i.mud":"బురద నీరు","i.oil":"నూనె, నీరు",
  "w.cu":"ఒకే రకమైన పరమాణువు (Cu); దీన్ని సరళ పదార్థాలుగా విడగొట్టలేం.","w.o2":"ఆక్సిజన్ పరమాణువులు మాత్రమే, జతలుగా కలిసి (O₂): ఒక మూలకం.","w.dw":"H₂O కణాలు మాత్రమే: హైడ్రోజన్, ఆక్సిజన్ స్థిర నిష్పత్తిలో (ద్రవ్యరాశి ప్రకారం 1 : 8) కలిసినవి.",
  "w.nacl":"Na⁠Cl మాత్రమే: సోడియం, క్లోరిన్ స్థిర నిష్పత్తిలో కలిసి, కొత్త గుణాలతో.","w.co2":"CO₂ కణాలు మాత్రమే: కార్బన్, ఆక్సిజన్ స్థిర నిష్పత్తిలో (ద్రవ్యరాశి ప్రకారం 3 : 8) కలిసినవి.","w.sea":"నీటిలో కరిగిన లవణాలు: ప్రతి చుక్క ఒకేలా ఉంటుంది, కానీ ఉప్పు పరిమాణం మారవచ్చు.",
  "w.steel":"ఇనుము, క్రోమియం, నికెల్, కొంచెం కార్బన్ కలిపి కరిగించినవి: మిశ్రలోహం, అంతటా ఒకేలా.","w.mud":"మట్టి ముక్కలు కనిపిస్తాయి, ఉంచితే అడుగుకు చేరతాయి.","w.oil":"రెండు పొరలు కనిపిస్తాయి: నూనె నీటిపై తేలుతుంది.",
  "q5":"{x}: {c}. ఇది లోహమా, అలోహమా, అర్ధలోహమా?",
  "s5a":"లోహాలు: మెరుపు, ఉష్ణ, విద్యుత్ వాహకాలు, కొట్టి రేకులుగా చేయవచ్చు. అలోహాలు: సాధారణంగా మెరుపు లేనివి, పెళుసు, అధమ వాహకాలు. అర్ధలోహాలు: రెండింటి గుణాలు కొన్ని.",
  "e.Cu":"మెరుస్తుంది, విరగకుండా వంగుతుంది, విద్యుత్తును చాలా బాగా ప్రసరిస్తుంది","e.Al":"తేలికైనది, మెరుస్తుంది; రేకు, తీగలుగా చేస్తారు","e.Hg":"గది ఉష్ణోగ్రత వద్ద మెరిసే ద్రవం, విద్యుత్తును ప్రసరిస్తుంది",
  "e.S":"పసుపు రంగు పెళుసు పొడి, విద్యుత్తును ప్రసరించదు","e.I":"మెరిసే బూడిద-నలుపు స్ఫటికాలు, కానీ పెళుసు, అధమ వాహకం","e.Si":"మెరిసే బూడిద రంగు, పెళుసు; కొంచెం ప్రసరిస్తుంది (కంప్యూటర్ చిప్‌లలో)","e.B":"గట్టి, నలుపు; చల్లగా ఉన్నప్పుడు తక్కువ, వేడిగా ఉన్నప్పుడు ఎక్కువ ప్రసరిస్తుంది",
  "m.m":"లోహం","m.n":"అలోహం","m.md":"అర్ధలోహం"
 },
 ta:{
  "sw.i.iron":"நீங்கள் {a} g (கிராம்) சாம்பல் நிற இரும்புத் தூளை {b} g மஞ்சள் கந்தகப் பொடியில் கலக்குகிறீர்கள்.","sw.i.sugar":"நீங்கள் {a} g (கிராம்) சர்க்கரையை {b} g நீரில் கலக்கி சர்பத் என்ற இனிப்புப் பானம் செய்கிறீர்கள்.","sw.i.sand":"ஒரு கட்டுமான இடத்தில் {a} g (கிராம்) மணல் {b} g நீரில் கலக்கப்படுகிறது.","sw.i.air":"ஒரு காற்று மாதிரியில் {a} g (கிராம்) ஆக்சிஜனும் {b} g நைட்ரஜனும் உள்ளன.","sw.i.brass":"பித்தளை செய்ய {a} g (கிராம்) தாமிரம் {b} g துத்தநாகத்துடன் சேர்த்து உருக்கப்படுகிறது.","sw.idea":"<b>கலவை</b> என்பது ஒன்றாக வைக்கப்பட்ட ஆனால் இணையாத இரண்டு அல்லது அதற்கு மேற்பட்ட பொருள்கள், தட்டில் சோறும் பருப்பும் போல. எந்த அளவையும் பயன்படுத்தலாம், ஒவ்வொரு பகுதியும் தன் பண்புகளை வைத்திருக்கிறது.","sw.share":"{x} பங்கு: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>. எந்த அளவாக இருந்தாலும் கலவைதான்.","sw.leftFe":"{l} g இரும்பு மீதமுள்ளது","sw.leftS":"{l} g கந்தகம் மீதமுள்ளது","sw.leftNone":"எதுவும் மீதமில்லை","sw.heat":"சூடாக்கும் முன், காந்தம் இன்னும் இரும்பை இழுத்தெடுக்க முடியும். ஆசிரியர் அதைச் சூடாக்கும்போது இரும்பும் கந்தகமும் <b>இணைந்து</b> இரும்பு சல்பைடு என்ற புதிய பொருள் ஆகின்றன: ஒரு <b>சேர்மம்</b>.","sw.recipe":"சேர்மம் எப்போதும் நிலையான கணக்கைப் பின்பற்றுகிறது: ஒவ்வொரு 4 g கந்தகத்துக்கும் 7 g இரும்பு. எனவே {P} g இரும்பு சல்பைடு உருவாகிறது, மேலும் {lo}.","sw.hom":"இது <b>சீராகக் கலந்துள்ளது</b> (ஒருபடித்தான): ஒவ்வொரு பகுதியும் ஒன்றுபோலத் தெரிகிறது, தனித்தனிப் பொருள்களைப் பார்க்க முடியாது.","sw.het":"இது <b>சீராகக் கலக்கவில்லை</b> (பலபடித்தான): நீரில் மணலைப் பார்க்கலாம், கலக்குவதை நிறுத்தினால் அது அடியில் மூழ்குகிறது.","sw.tryFe":"முயன்று பாருங்கள்: இரண்டு அளவுகளையும் மாற்றி, சூடாக்கிய பின் என்ன மீதமிருக்கிறது என்று பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: இரண்டு அளவுகளையும் மாற்றி % மாறுவதைப் பாருங்கள், அது கலவையாகவே இருக்கிறது.",
  "name":"தனிமங்கள், சேர்மங்கள், கலவைகள்","short":"தனிமம் · சேர்மம் · கலவை",
  "fsub":"கலவையில் எந்த விகிதமும்;  சேர்மத்தில் நிலையான விகிதம்",
  "idea":"தூய பொருளில் ஒரே வகைத் துகள்கள் மட்டும் உள்ளன: தனிமம் (ஒரே வகை அணுக்கள்) அல்லது சேர்மம் (இரண்டு அல்லது அதற்கு மேற்பட்ட தனிமங்கள் நிலையான விகிதத்தில் இணைந்தவை). கலவையில் இணையாத இரண்டு அல்லது அதற்கு மேற்பட்ட பொருள்கள் எந்த விகிதத்திலும் இருக்கும்.",
  "p.a":"முதல் பொருள்","p.b":"இரண்டாம் பொருள்",
  "ex.iron":"🧲 இரும்பு + கந்தகம்: கலவையா சேர்மமா?","ex.sugar":"🥤 நீரில் சர்க்கரை (சர்பத்)","ex.sand":"🏗️ கட்டுமான இடத்தில் மணலும் நீரும்","ex.air":"🌬️ காற்று: வாயுக்களின் கலவை","ex.brass":"🎺 பித்தளை: உலோகங்களின் கலவை",
  "iron.a":"இரும்பு","iron.b":"கந்தகம்","sugar.a":"சர்க்கரை","sugar.b":"நீர்","sand.a":"மணல்","sand.b":"நீர்","air.a":"ஆக்சிஜன்","air.b":"நைட்ரஜன்","brass.a":"செம்பு","brass.b":"துத்தநாகம்",
  "k.el":"தனிமம்","k.cmp":"சேர்மம்","k.hom":"ஒருபடித்தான கலவை","k.het":"பலபடித்தான கலவை",
  "v.type":"வகை","v.pct":"{x} நிறை %","v.P":"சூடாக்கிய பின் இரும்பு சல்பைடு","v.L":"மீதம்",
  "l.x":"{m} g {x}","l.none":"ஒன்றுமில்லை",
  "t1":"{a} g {x} உடன் {b} g {y}: கலவையில் நிறைப்படி {pa} % {x}. அளவுகளை மாற்றினாலும் அது கலவையே: கலவைக்கு நிலையான விகிதம் இல்லை.",
  "t2c":"ஆசிரியர் இதைச் சூடாக்கும்போது (ஆய்வக செய்முறை, பாதுகாப்புக் கண்ணாடி, புகைப்போக்கி) இரும்பும் கந்தகமும் நிறையின் நிலையான விகிதம் 7 : 4 இல் இணைகின்றன. {p} g இரும்பு சல்பைடு (FeS) உருவாகிறது, {l} மீதமிருக்கிறது. FeS புதிய பொருள்: காந்தத் தன்மை இல்லை, மஞ்சள் இல்லை.",
  "t2hom":"ஒருபடித்தானது: பகுதிகள் சமமாகப் பரவியுள்ளன; மாதிரியின் எல்லாப் பகுதியும் ஒன்றுபோலத் தெரியும், தனிப் பொருள்கள் தெரியாது. கரைசல்களும் உலோகக்கலவைகளும் ஒருபடித்தானவை.",
  "t2het":"பலபடித்தானது: வெவ்வேறு பகுதிகள் தெரியும், மாதிரி எல்லா இடத்திலும் ஒன்றுபோல இல்லை. இங்கு மணல் அடியில் படிகிறது.",
  "t3":"கேளுங்கள்: கலவைக்கு எந்த விகிதமும் இருக்கலாம், ஆனால் சேர்மத்துக்கு எப்போதும் அதே விகிதம். ஏன்? (சேர்மத்தில் அணுக்கள் நிலையான எண்ணிக்கையில் இணைகின்றன, FeS இல் ஒரு Fe க்கு ஒரு S போல.)",
  "t4.iron":"கலவையில் காந்தம் இன்னும் இரும்பை இழுக்கிறது, கந்தகம் மஞ்சளாகவே இருக்கிறது: ஒவ்வொரு பகுதியும் தன் பண்புகளை வைத்திருக்கிறது. சூடாக்கிய பின் காந்தம் வேலை செய்யாது: சேர்மத்துக்குப் புதிய பண்புகள்.",
  "t4.sugar":"சர்பத் அல்லது எலுமிச்சை நீர் என்பது நீரில் (சேர்மம், H₂O) சர்க்கரை (சேர்மம், C₁₂H₂₂O₁₁). இரண்டும் சேர்ந்து ஒருபடித்தான கலவை: கரைசல். நீரை ஆவியாக்கினால் சர்க்கரை மீதமிருக்கும்.",
  "t4.sand":"கொத்தனார்கள் மணல், சிமெண்ட், நீர் கலக்கிறார்கள். நீரில் மணல் பலபடித்தானது: கலக்குவதை நிறுத்தினால் படிந்துவிடும். நீரைத் தெளிய வைத்து ஊற்றலாம் அல்லது வடிகட்டலாம்.",
  "t4.air":"காற்று ஒருபடித்தான கலவை: பருமனின்படி சுமார் 78 % நைட்ரஜன் (N₂), 21 % ஆக்சிஜன் (O₂) (நிறையின்படி 76 %, 23 %), மேலும் ஆர்கான், கார்பன் டைஆக்சைடு, நீராவி. N₂, O₂, Ar தனிமங்கள்; CO₂, H₂O சேர்மங்கள்.",
  "t4.brass":"பித்தளை ஒரு உலோகக்கலவை: செம்பும் துத்தநாகமும் சேர்த்து உருக்கியது. உலோகக்கலவை ஒருபடித்தான கலவை: அதன் கூறுகள் மாறலாம் (சுமார் 60–70 % செம்பு), எனவே நிலையான வாய்ப்பாடு இல்லை.",
  "t5":"தூய பொருளா கலவையா? தூய பொருளுக்கு நிலையான கூறுகளும் குறிப்பிட்ட உருகுநிலை அல்லது கொதிநிலையும் உண்டு (தூய நீர் கடல் மட்டத்தில் 100 °C இல் கொதிக்கிறது). கலவையின் கூறுகள் மாறலாம்; அதன் பகுதிகளை இயற்பியல் முறைகளால் பிரிக்கலாம்.",
  "t6":"தனிமங்களின் வகைகள்: உலோகங்கள் (பளபளப்பு, வெப்பம் மற்றும் மின்சாரம் கடத்தும், வளையும்: Fe, Cu, Al), அலோகங்கள் (பொதுவாக மங்கலானவை, நொறுங்கும், அரிதிற்கடத்திகள்: S, C, O₂), இடைப்பட்ட பண்புள்ள உலோகப்போலிகள் (Si, B, Ge).",
  "c.mix":"கலவை","c.heat":"சூடாக்கிய பின் (ஆசிரியர் செய்முறை)","c.magnet":"காந்தம் இரும்பை இழுக்கிறது","c.even":"சமமாகப் பரவியது","c.settle":"மணல் படிகிறது","c.zoom":"பெரிதாக்கி: அணுக்கள்",
  "c.matter":"பருப்பொருள்","c.pure":"தூய பொருள்","c.mixt":"கலவை","c.el":"தனிமம்","c.cmp":"சேர்மம்","c.hom":"ஒருபடித்தான","c.het":"பலபடித்தான",
  "c.egHom":"காற்று · கடல் நீர்","c.egHet":"மண் · சேற்று நீர்","c.before":"சூடாக்கும் முன்","c.after":"சூடாக்கிய பின்","c.ratio":"Fe : S = 7 : 4 → {p} g FeS",
  "q1c":"பலகையில்: ஆசிரியர் {a} g இரும்பையும் {b} g கந்தகத்தையும் சூடாக்குகிறார். இரும்பும் கந்தகமும் நிறை விகிதம் 7 : 4 இல் இணைகின்றன. எவ்வளவு இரும்பு சல்பைடு உருவாகும், எது மீதமிருக்கும்?",
  "s1a":"முழு இரும்புக்கும் தேவையான கந்தகம்: {a} × 4 ÷ 7 = {n} g",
  "s1s":"கந்தகம் {b} g உள்ளது: போதும், எனவே முழு {u} g இரும்பும் வினைபுரிகிறது.",
  "s1i":"கந்தகம் {b} g மட்டுமே: அது முதலில் தீர்கிறது, எனவே {u} g இரும்பு மட்டுமே வினைபுரிகிறது.",
  "s1c":"இரும்பு சல்பைடு = {u} + {v} = {p} g",
  "a1c":"{p} g FeS; மீதம்: {l}",
  "q1m":"பலகையில்: {a} g {x} உடன் {b} g {y} கலக்கப்பட்டது. கலவையில் {x} இன் நிறை சதவீதம் என்ன?",
  "q2":"{c} இல் {x}, {y} எப்போதும் நிறை விகிதம் {rx} : {ry} இல் உள்ளன. {m} g {x} உடன் எவ்வளவு {y} இணையும்? எவ்வளவு {c} உருவாகும்?",
  "a2":"{n} g {y}; {t} g {c}",
  "q3":"{w} g நீரில் {s} g உப்பைக் கரைத்துக் கரைசல் தயாரிக்கப்பட்டது. உப்பின் நிறை சதவீதம் என்ன?",
  "s3a":"நிறை % = பகுதியின் நிறை ÷ மொத்த நிறை × 100",
  "q4":"{x} தனிமமா, சேர்மமா, ஒருபடித்தான கலவையா அல்லது பலபடித்தான கலவையா?",
  "s4b":"எனவே இது: {k}",
  "i.cu":"செப்புக் கம்பி","i.o2":"ஆக்சிஜன் வாயு","i.dw":"காய்ச்சி வடித்த நீர்","i.nacl":"தூய சமையல் உப்பு","i.co2":"கார்பன் டைஆக்சைடு வாயு","i.sea":"கடல் நீர்","i.steel":"துருப்பிடிக்காத எஃகு","i.mud":"சேற்று நீர்","i.oil":"எண்ணெயும் நீரும்",
  "w.cu":"ஒரே வகை அணு (Cu); இதை எளிய பொருள்களாகப் பிரிக்க முடியாது.","w.o2":"ஆக்சிஜன் அணுக்கள் மட்டும், இணைகளாக (O₂): ஒரு தனிமம்.","w.dw":"H₂O துகள்கள் மட்டும்: ஹைட்ரஜனும் ஆக்சிஜனும் நிலையான விகிதத்தில் (நிறைப்படி 1 : 8) இணைந்தவை.",
  "w.nacl":"Na⁠Cl மட்டும்: சோடியமும் குளோரினும் நிலையான விகிதத்தில் இணைந்து, புதிய பண்புகளுடன்.","w.co2":"CO₂ துகள்கள் மட்டும்: கார்பனும் ஆக்சிஜனும் நிலையான விகிதத்தில் (நிறைப்படி 3 : 8) இணைந்தவை.","w.sea":"நீரில் கரைந்த உப்புகள்: ஒவ்வொரு துளியும் ஒன்றுபோல, ஆனால் உப்பின் அளவு மாறலாம்.",
  "w.steel":"இரும்பு, குரோமியம், நிக்கல், சிறிது கார்பன் சேர்த்து உருக்கியவை: உலோகக்கலவை, முழுவதும் ஒன்றுபோல.","w.mud":"மண் துகள்கள் தெரிகின்றன, வைத்திருந்தால் படிகின்றன.","w.oil":"இரண்டு அடுக்குகள் தெரிகின்றன: எண்ணெய் நீரின் மேல் மிதக்கிறது.",
  "q5":"{x}: {c}. இது உலோகமா, அலோகமா, உலோகப்போலியா?",
  "s5a":"உலோகங்கள்: பளபளப்பு, வெப்பம் மற்றும் மின்சாரம் கடத்தும், தகடாக அடிக்கலாம். அலோகங்கள்: பொதுவாக மங்கலானவை, நொறுங்கும், அரிதிற்கடத்திகள். உலோகப்போலிகள்: இரண்டின் சில பண்புகள்.",
  "e.Cu":"பளபளப்பானது, உடையாமல் வளையும், மின்சாரத்தை மிக நன்றாகக் கடத்தும்","e.Al":"இலேசானது, பளபளப்பானது; தகடு, கம்பியாகச் செய்யப்படுகிறது","e.Hg":"அறை வெப்பநிலையில் பளபளக்கும் திரவம், மின்சாரம் கடத்தும்",
  "e.S":"மஞ்சள், நொறுங்கும் தூள்; மின்சாரம் கடத்தாது","e.I":"பளபளக்கும் சாம்பல்-கருப்புப் படிகங்கள், ஆனால் நொறுங்கும், அரிதிற்கடத்தி","e.Si":"பளபளக்கும் சாம்பல் நிறம், நொறுங்கும்; சிறிது கடத்தும் (கணினிச் சில்லுகளில்)","e.B":"கடினமான, கருப்பு; குளிர்ந்தால் குறைவாகவும் சூடானால் அதிகமாகவும் கடத்தும்",
  "m.m":"உலோகம்","m.n":"அலோகம்","m.md":"உலோகப்போலி"
 },
 kn:{
  "sw.i.iron":"ನೀವು {a} g (ಗ್ರಾಂ) ಬೂದು ಬಣ್ಣದ ಕಬ್ಬಿಣದ ಪುಡಿಯನ್ನು {b} g ಹಳದಿ ಗಂಧಕದ ಪುಡಿಯಲ್ಲಿ ಬೆರೆಸುತ್ತೀರಿ.","sw.i.sugar":"ನೀವು {a} g (ಗ್ರಾಂ) ಸಕ್ಕರೆಯನ್ನು {b} g ನೀರಿನಲ್ಲಿ ಕಲಕಿ ಶರಬತ್ ಎಂಬ ಸಿಹಿ ಪಾನೀಯ ಮಾಡುತ್ತೀರಿ.","sw.i.sand":"ಕಟ್ಟಡ ನಿರ್ಮಾಣದ ಸ್ಥಳದಲ್ಲಿ {a} g (ಗ್ರಾಂ) ಮರಳನ್ನು {b} g ನೀರಿನಲ್ಲಿ ಬೆರೆಸಲಾಗುತ್ತದೆ.","sw.i.air":"ಗಾಳಿಯ ಒಂದು ಮಾದರಿಯಲ್ಲಿ {a} g (ಗ್ರಾಂ) ಆಕ್ಸಿಜನ್ ಮತ್ತು {b} g ನೈಟ್ರೋಜನ್ ಇದೆ.","sw.i.brass":"ಹಿತ್ತಾಳೆ ಮಾಡಲು {a} g (ಗ್ರಾಂ) ತಾಮ್ರವನ್ನು {b} g ಸತುವಿನೊಂದಿಗೆ ಕರಗಿಸಲಾಗುತ್ತದೆ.","sw.idea":"<b>ಮಿಶ್ರಣ</b> ಎಂದರೆ ಒಟ್ಟಿಗೆ ಇಟ್ಟ ಆದರೆ ಬಂಧಿಸದ ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ವಸ್ತುಗಳು, ತಟ್ಟೆಯಲ್ಲಿ ಅನ್ನ ಮತ್ತು ಬೇಳೆಯಂತೆ. ಯಾವುದೇ ಪ್ರಮಾಣ ಬಳಸಬಹುದು, ಪ್ರತಿ ಭಾಗ ತನ್ನ ಗುಣಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.","sw.share":"{x} ಪಾಲು: {a} ÷ ({a} + {b}) × 100 = <b>{pa}%</b>. ಯಾವುದೇ ಪ್ರಮಾಣವಾದರೂ ಮಿಶ್ರಣವೇ.","sw.leftFe":"{l} g ಕಬ್ಬಿಣ ಉಳಿಯುತ್ತದೆ","sw.leftS":"{l} g ಗಂಧಕ ಉಳಿಯುತ್ತದೆ","sw.leftNone":"ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ","sw.heat":"ಕಾಯಿಸುವ ಮೊದಲು ಆಯಸ್ಕಾಂತ ಇನ್ನೂ ಕಬ್ಬಿಣವನ್ನು ಎಳೆದು ತೆಗೆಯಬಲ್ಲದು. ಶಿಕ್ಷಕರು ಅದನ್ನು ಕಾಯಿಸಿದಾಗ ಕಬ್ಬಿಣ ಮತ್ತು ಗಂಧಕ <b>ಸೇರಿ</b> ಐರನ್ ಸಲ್ಫೈಡ್ ಎಂಬ ಹೊಸ ವಸ್ತುವಾಗುತ್ತವೆ: ಒಂದು <b>ಸಂಯುಕ್ತ</b>.","sw.recipe":"ಸಂಯುಕ್ತ ಯಾವಾಗಲೂ ಸ್ಥಿರ ಲೆಕ್ಕವನ್ನೇ ಪಾಲಿಸುತ್ತದೆ: ಪ್ರತಿ 4 g ಗಂಧಕಕ್ಕೆ 7 g ಕಬ್ಬಿಣ. ಆದ್ದರಿಂದ {P} g ಐರನ್ ಸಲ್ಫೈಡ್ ಉಂಟಾಗುತ್ತದೆ ಮತ್ತು {lo}.","sw.hom":"ಇದು <b>ಸಮವಾಗಿ ಬೆರೆತಿದೆ</b> (ಏಕರೂಪ): ಪ್ರತಿ ಭಾಗ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತದೆ, ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳು ಕಾಣುವುದಿಲ್ಲ.","sw.het":"ಇದು <b>ಸಮವಾಗಿ ಬೆರೆತಿಲ್ಲ</b> (ಭಿನ್ನರೂಪ): ನೀರಿನಲ್ಲಿ ಮರಳು ಕಾಣುತ್ತದೆ, ಕಲಕುವುದನ್ನು ನಿಲ್ಲಿಸಿದರೆ ಅದು ತಳಕ್ಕೆ ಮುಳುಗುತ್ತದೆ.","sw.tryFe":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಪ್ರಮಾಣಗಳನ್ನು ಬದಲಿಸಿ, ಕಾಯಿಸಿದ ನಂತರ ಏನು ಉಳಿಯುತ್ತದೆ ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಪ್ರಮಾಣಗಳನ್ನು ಬದಲಿಸಿ % ಬದಲಾಗುವುದನ್ನು ನೋಡಿ, ಆದರೂ ಅದು ಮಿಶ್ರಣವೇ.",
  "name":"ಧಾತುಗಳು, ಸಂಯುಕ್ತಗಳು ಮತ್ತು ಮಿಶ್ರಣಗಳು","short":"ಧಾತು · ಸಂಯುಕ್ತ · ಮಿಶ್ರಣ",
  "fsub":"ಮಿಶ್ರಣದಲ್ಲಿ ಯಾವುದೇ ಅನುಪಾತ;  ಸಂಯುಕ್ತದಲ್ಲಿ ಸ್ಥಿರ ಅನುಪಾತ",
  "idea":"ಶುದ್ಧ ವಸ್ತುವಿನಲ್ಲಿ ಒಂದೇ ಬಗೆಯ ಕಣಗಳಿರುತ್ತವೆ: ಧಾತು (ಒಂದೇ ಬಗೆಯ ಪರಮಾಣುಗಳು) ಅಥವಾ ಸಂಯುಕ್ತ (ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಧಾತುಗಳು ಸ್ಥಿರ ಅನುಪಾತದಲ್ಲಿ ಸೇರಿದವು). ಮಿಶ್ರಣದಲ್ಲಿ ಸೇರದ ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ವಸ್ತುಗಳು ಯಾವುದೇ ಅನುಪಾತದಲ್ಲಿರುತ್ತವೆ.",
  "p.a":"ಮೊದಲ ವಸ್ತು","p.b":"ಎರಡನೇ ವಸ್ತು",
  "ex.iron":"🧲 ಕಬ್ಬಿಣ + ಗಂಧಕ: ಮಿಶ್ರಣವೇ ಸಂಯುಕ್ತವೇ?","ex.sugar":"🥤 ನೀರಿನಲ್ಲಿ ಸಕ್ಕರೆ (ಶರಬತ್ತು)","ex.sand":"🏗️ ಕಟ್ಟಡ ಸ್ಥಳದಲ್ಲಿ ಮರಳು ಮತ್ತು ನೀರು","ex.air":"🌬️ ಗಾಳಿ: ಅನಿಲಗಳ ಮಿಶ್ರಣ","ex.brass":"🎺 ಹಿತ್ತಾಳೆ: ಲೋಹಗಳ ಮಿಶ್ರಣ",
  "iron.a":"ಕಬ್ಬಿಣ","iron.b":"ಗಂಧಕ","sugar.a":"ಸಕ್ಕರೆ","sugar.b":"ನೀರು","sand.a":"ಮರಳು","sand.b":"ನೀರು","air.a":"ಆಮ್ಲಜನಕ","air.b":"ಸಾರಜನಕ","brass.a":"ತಾಮ್ರ","brass.b":"ಸತು",
  "k.el":"ಧಾತು","k.cmp":"ಸಂಯುಕ್ತ","k.hom":"ಏಕರೂಪ ಮಿಶ್ರಣ","k.het":"ಭಿನ್ನರೂಪ ಮಿಶ್ರಣ",
  "v.type":"ಬಗೆ","v.pct":"{x} ರಾಶಿ %","v.P":"ಕಾಯಿಸಿದ ನಂತರ ಐರನ್ ಸಲ್ಫೈಡ್","v.L":"ಉಳಿದದ್ದು",
  "l.x":"{m} g {x}","l.none":"ಏನೂ ಇಲ್ಲ",
  "t1":"{a} g {x} ಜೊತೆ {b} g {y}: ಮಿಶ್ರಣದಲ್ಲಿ ರಾಶಿಯ ಪ್ರಕಾರ {pa} % {x}. ಪ್ರಮಾಣ ಬದಲಿಸಿದರೂ ಅದು ಮಿಶ್ರಣವೇ: ಮಿಶ್ರಣಕ್ಕೆ ಸ್ಥಿರ ಅನುಪಾತವಿಲ್ಲ.",
  "t2c":"ಶಿಕ್ಷಕರು ಇದನ್ನು ಕಾಯಿಸಿದಾಗ (ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನ, ಸುರಕ್ಷಾ ಕನ್ನಡಕ, ಹೊಗೆ ಕೊಳವೆ) ಕಬ್ಬಿಣ ಮತ್ತು ಗಂಧಕ ರಾಶಿಯ ಸ್ಥಿರ ಅನುಪಾತ 7 : 4 ರಲ್ಲಿ ಸೇರುತ್ತವೆ. {p} g ಐರನ್ ಸಲ್ಫೈಡ್ (FeS) ಉಂಟಾಗುತ್ತದೆ, {l} ಉಳಿಯುತ್ತದೆ. FeS ಹೊಸ ವಸ್ತು: ಕಾಂತೀಯವಲ್ಲ, ಹಳದಿಯಲ್ಲ.",
  "t2hom":"ಏಕರೂಪ: ಭಾಗಗಳು ಸಮವಾಗಿ ಹರಡಿವೆ, ಆದ್ದರಿಂದ ಮಾದರಿಯ ಎಲ್ಲ ಭಾಗವೂ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತದೆ, ಬೇರೆ ವಸ್ತುಗಳು ಕಾಣುವುದಿಲ್ಲ. ದ್ರಾವಣಗಳು ಮತ್ತು ಮಿಶ್ರಲೋಹಗಳು ಏಕರೂಪ.",
  "t2het":"ಭಿನ್ನರೂಪ: ಬೇರೆ ಬೇರೆ ಭಾಗಗಳು ಕಾಣುತ್ತವೆ, ಮಾದರಿ ಎಲ್ಲ ಕಡೆ ಒಂದೇ ರೀತಿ ಇರುವುದಿಲ್ಲ. ಇಲ್ಲಿ ಮರಳು ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಮಿಶ್ರಣಕ್ಕೆ ಯಾವುದೇ ಅನುಪಾತ ಇರಬಹುದು, ಆದರೆ ಸಂಯುಕ್ತಕ್ಕೆ ಯಾವಾಗಲೂ ಅದೇ ಅನುಪಾತ. ಏಕೆ? (ಸಂಯುಕ್ತದಲ್ಲಿ ಪರಮಾಣುಗಳು ಸ್ಥಿರ ಸಂಖ್ಯೆಯಲ್ಲಿ ಸೇರುತ್ತವೆ, FeS ನಲ್ಲಿ ಒಂದು Fe ಗೆ ಒಂದು S ನಂತೆ.)",
  "t4.iron":"ಮಿಶ್ರಣದಲ್ಲಿ ಕಾಂತ ಇನ್ನೂ ಕಬ್ಬಿಣವನ್ನು ಎಳೆಯುತ್ತದೆ, ಗಂಧಕ ಹಳದಿಯಾಗಿಯೇ ಇರುತ್ತದೆ: ಪ್ರತಿ ಭಾಗ ತನ್ನ ಗುಣಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಕಾಯಿಸಿದ ನಂತರ ಕಾಂತ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ: ಸಂಯುಕ್ತಕ್ಕೆ ಹೊಸ ಗುಣಗಳು.",
  "t4.sugar":"ಶರಬತ್ತು ಅಥವಾ ನಿಂಬೆ ಪಾನಕ ಎಂದರೆ ನೀರಿನಲ್ಲಿ (ಸಂಯುಕ್ತ, H₂O) ಸಕ್ಕರೆ (ಸಂಯುಕ್ತ, C₁₂H₂₂O₁₁). ಎರಡೂ ಸೇರಿ ಏಕರೂಪ ಮಿಶ್ರಣ: ದ್ರಾವಣ. ನೀರನ್ನು ಆವಿಯಾಗಿಸಿದರೆ ಸಕ್ಕರೆ ಉಳಿಯುತ್ತದೆ.",
  "t4.sand":"ಗಾರೆಯವರು ಮರಳು, ಸಿಮೆಂಟ್, ನೀರು ಬೆರೆಸುತ್ತಾರೆ. ನೀರಿನಲ್ಲಿ ಮರಳು ಭಿನ್ನರೂಪ: ಕಲಕುವುದನ್ನು ನಿಲ್ಲಿಸಿದರೆ ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ. ನೀರನ್ನು ಬಸಿಯಬಹುದು ಅಥವಾ ಸೋಸಬಹುದು.",
  "t4.air":"ಗಾಳಿ ಏಕರೂಪ ಮಿಶ್ರಣ: ಗಾತ್ರದ ಪ್ರಕಾರ ಸುಮಾರು 78 % ಸಾರಜನಕ (N₂), 21 % ಆಮ್ಲಜನಕ (O₂) (ರಾಶಿಯ ಪ್ರಕಾರ 76 %, 23 %), ಜೊತೆಗೆ ಆರ್ಗಾನ್, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್, ನೀರಾವಿ. N₂, O₂, Ar ಧಾತುಗಳು; CO₂, H₂O ಸಂಯುಕ್ತಗಳು.",
  "t4.brass":"ಹಿತ್ತಾಳೆ ಒಂದು ಮಿಶ್ರಲೋಹ: ತಾಮ್ರ ಮತ್ತು ಸತು ಒಟ್ಟಿಗೆ ಕರಗಿಸಿದ್ದು. ಮಿಶ್ರಲೋಹ ಏಕರೂಪ ಮಿಶ್ರಣ: ಅದರ ಘಟಕಗಳು ಬದಲಾಗಬಹುದು (ಸುಮಾರು 60–70 % ತಾಮ್ರ), ಆದ್ದರಿಂದ ಸ್ಥಿರ ಸೂತ್ರವಿಲ್ಲ.",
  "t5":"ಶುದ್ಧ ವಸ್ತುವೇ ಮಿಶ್ರಣವೇ? ಶುದ್ಧ ವಸ್ತುವಿಗೆ ಸ್ಥಿರ ಘಟಕಗಳು ಮತ್ತು ನಿರ್ದಿಷ್ಟ ದ್ರವನ ಅಥವಾ ಕುದಿಯುವ ಬಿಂದು ಇರುತ್ತದೆ (ಶುದ್ಧ ನೀರು ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ 100 °C ಗೆ ಕುದಿಯುತ್ತದೆ). ಮಿಶ್ರಣದ ಘಟಕಗಳು ಬದಲಾಗಬಹುದು; ಅದರ ಭಾಗಗಳನ್ನು ಭೌತಿಕ ವಿಧಾನಗಳಿಂದ ಬೇರ್ಪಡಿಸಬಹುದು.",
  "t6":"ಧಾತುಗಳ ಗುಂಪುಗಳು: ಲೋಹಗಳು (ಹೊಳಪು, ಶಾಖ ಮತ್ತು ವಿದ್ಯುತ್ ವಾಹಕ, ಬಾಗುತ್ತವೆ: Fe, Cu, Al), ಅಲೋಹಗಳು (ಸಾಮಾನ್ಯವಾಗಿ ಮಂದ, ಭಂಗುರ, ಅವಾಹಕ: S, C, O₂) ಮತ್ತು ಮಧ್ಯಮ ಗುಣಗಳ ಲೋಹಾಭಗಳು (Si, B, Ge).",
  "c.mix":"ಮಿಶ್ರಣ","c.heat":"ಕಾಯಿಸಿದ ನಂತರ (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ)","c.magnet":"ಕಾಂತ ಕಬ್ಬಿಣ ಎಳೆಯುತ್ತದೆ","c.even":"ಸಮವಾಗಿ ಹರಡಿದೆ","c.settle":"ಮರಳು ತಳಕ್ಕೆ","c.zoom":"ಹಿಗ್ಗಿಸಿದಾಗ: ಪರಮಾಣುಗಳು",
  "c.matter":"ದ್ರವ್ಯ","c.pure":"ಶುದ್ಧ ವಸ್ತು","c.mixt":"ಮಿಶ್ರಣ","c.el":"ಧಾತು","c.cmp":"ಸಂಯುಕ್ತ","c.hom":"ಏಕರೂಪ","c.het":"ಭಿನ್ನರೂಪ",
  "c.egHom":"ಗಾಳಿ · ಸಮುದ್ರ ನೀರು","c.egHet":"ಮಣ್ಣು · ಕೆಸರು ನೀರು","c.before":"ಕಾಯಿಸುವ ಮೊದಲು","c.after":"ಕಾಯಿಸಿದ ನಂತರ","c.ratio":"Fe : S = 7 : 4 → {p} g FeS",
  "q1c":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಶಿಕ್ಷಕರು {a} g ಕಬ್ಬಿಣ ಮತ್ತು {b} g ಗಂಧಕ ಕಾಯಿಸುತ್ತಾರೆ. ಕಬ್ಬಿಣ ಮತ್ತು ಗಂಧಕ ರಾಶಿ ಅನುಪಾತ 7 : 4 ರಲ್ಲಿ ಸೇರುತ್ತವೆ. ಎಷ್ಟು ಐರನ್ ಸಲ್ಫೈಡ್ ಉಂಟಾಗುತ್ತದೆ, ಏನು ಉಳಿಯುತ್ತದೆ?",
  "s1a":"ಎಲ್ಲ ಕಬ್ಬಿಣಕ್ಕೆ ಬೇಕಾದ ಗಂಧಕ: {a} × 4 ÷ 7 = {n} g",
  "s1s":"ಗಂಧಕ {b} g ಇದೆ: ಸಾಕು, ಆದ್ದರಿಂದ ಪೂರ್ತಿ {u} g ಕಬ್ಬಿಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.",
  "s1i":"ಗಂಧಕ {b} g ಮಾತ್ರ: ಅದು ಮೊದಲು ಮುಗಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ {u} g ಕಬ್ಬಿಣ ಮಾತ್ರ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.",
  "s1c":"ಐರನ್ ಸಲ್ಫೈಡ್ = {u} + {v} = {p} g",
  "a1c":"{p} g FeS; ಉಳಿದದ್ದು: {l}",
  "q1m":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {a} g {x} ಅನ್ನು {b} g {y} ಜೊತೆ ಬೆರೆಸಲಾಗಿದೆ. ಮಿಶ್ರಣದಲ್ಲಿ {x} ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು?",
  "q2":"{c} ಯಲ್ಲಿ {x} ಮತ್ತು {y} ಯಾವಾಗಲೂ ರಾಶಿ ಅನುಪಾತ {rx} : {ry} ರಲ್ಲಿ ಇರುತ್ತವೆ. {m} g {x} ಜೊತೆ ಎಷ್ಟು {y} ಸೇರುತ್ತದೆ? ಎಷ್ಟು {c} ಉಂಟಾಗುತ್ತದೆ?",
  "a2":"{n} g {y}; {t} g {c}",
  "q3":"{w} g ನೀರಿನಲ್ಲಿ {s} g ಉಪ್ಪು ಕರಗಿಸಿ ದ್ರಾವಣ ತಯಾರಿಸಲಾಗಿದೆ. ಉಪ್ಪಿನ ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು?",
  "s3a":"ರಾಶಿ % = ಭಾಗದ ರಾಶಿ ÷ ಒಟ್ಟು ರಾಶಿ × 100",
  "q4":"{x} ಧಾತುವೇ, ಸಂಯುಕ್ತವೇ, ಏಕರೂಪ ಮಿಶ್ರಣವೇ ಅಥವಾ ಭಿನ್ನರೂಪ ಮಿಶ್ರಣವೇ?",
  "s4b":"ಆದ್ದರಿಂದ ಇದು: {k}",
  "i.cu":"ತಾಮ್ರದ ತಂತಿ","i.o2":"ಆಮ್ಲಜನಕ ಅನಿಲ","i.dw":"ಬಟ್ಟಿ ಇಳಿಸಿದ ನೀರು","i.nacl":"ಶುದ್ಧ ಅಡುಗೆ ಉಪ್ಪು","i.co2":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ","i.sea":"ಸಮುದ್ರ ನೀರು","i.steel":"ತುಕ್ಕು ಹಿಡಿಯದ ಉಕ್ಕು","i.mud":"ಕೆಸರು ನೀರು","i.oil":"ಎಣ್ಣೆ ಮತ್ತು ನೀರು",
  "w.cu":"ಒಂದೇ ಬಗೆಯ ಪರಮಾಣು (Cu); ಇದನ್ನು ಸರಳ ವಸ್ತುಗಳಾಗಿ ಒಡೆಯಲಾಗದು.","w.o2":"ಆಮ್ಲಜನಕ ಪರಮಾಣುಗಳು ಮಾತ್ರ, ಜೋಡಿಯಾಗಿ (O₂): ಒಂದು ಧಾತು.","w.dw":"H₂O ಕಣಗಳು ಮಾತ್ರ: ಜಲಜನಕ ಮತ್ತು ಆಮ್ಲಜನಕ ಸ್ಥಿರ ಅನುಪಾತದಲ್ಲಿ (ರಾಶಿ ಪ್ರಕಾರ 1 : 8) ಸೇರಿದವು.",
  "w.nacl":"Na⁠Cl ಮಾತ್ರ: ಸೋಡಿಯಂ ಮತ್ತು ಕ್ಲೋರಿನ್ ಸ್ಥಿರ ಅನುಪಾತದಲ್ಲಿ ಸೇರಿ, ಹೊಸ ಗುಣಗಳೊಂದಿಗೆ.","w.co2":"CO₂ ಕಣಗಳು ಮಾತ್ರ: ಇಂಗಾಲ ಮತ್ತು ಆಮ್ಲಜನಕ ಸ್ಥಿರ ಅನುಪಾತದಲ್ಲಿ (ರಾಶಿ ಪ್ರಕಾರ 3 : 8) ಸೇರಿದವು.","w.sea":"ನೀರಿನಲ್ಲಿ ಕರಗಿದ ಲವಣಗಳು: ಪ್ರತಿ ಹನಿ ಒಂದೇ, ಆದರೆ ಉಪ್ಪಿನ ಪ್ರಮಾಣ ಬದಲಾಗಬಹುದು.",
  "w.steel":"ಕಬ್ಬಿಣ, ಕ್ರೋಮಿಯಂ, ನಿಕ್ಕಲ್ ಮತ್ತು ಸ್ವಲ್ಪ ಇಂಗಾಲ ಒಟ್ಟಿಗೆ ಕರಗಿಸಿದವು: ಮಿಶ್ರಲೋಹ, ಎಲ್ಲೆಡೆ ಒಂದೇ.","w.mud":"ಮಣ್ಣಿನ ಕಣಗಳು ಕಾಣುತ್ತವೆ, ಇಟ್ಟರೆ ತಳಕ್ಕೆ ಕೂರುತ್ತವೆ.","w.oil":"ಎರಡು ಪದರಗಳು ಕಾಣುತ್ತವೆ: ಎಣ್ಣೆ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ.",
  "q5":"{x}: {c}. ಇದು ಲೋಹವೇ, ಅಲೋಹವೇ, ಲೋಹಾಭವೇ?",
  "s5a":"ಲೋಹಗಳು: ಹೊಳಪು, ಶಾಖ ಮತ್ತು ವಿದ್ಯುತ್ ವಾಹಕ, ತಗಡಾಗಿ ತಟ್ಟಬಹುದು. ಅಲೋಹಗಳು: ಸಾಮಾನ್ಯವಾಗಿ ಮಂದ, ಭಂಗುರ, ಅವಾಹಕ. ಲೋಹಾಭಗಳು: ಎರಡರ ಕೆಲವು ಗುಣಗಳು.",
  "e.Cu":"ಹೊಳೆಯುತ್ತದೆ, ಮುರಿಯದೆ ಬಾಗುತ್ತದೆ, ವಿದ್ಯುತ್ತನ್ನು ತುಂಬ ಚೆನ್ನಾಗಿ ಹರಿಸುತ್ತದೆ","e.Al":"ಹಗುರ ಮತ್ತು ಹೊಳಪು; ಹಾಳೆ, ತಂತಿಗಳಾಗಿ ಮಾಡುತ್ತಾರೆ","e.Hg":"ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಹೊಳೆಯುವ ದ್ರವ, ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ",
  "e.S":"ಹಳದಿ, ಭಂಗುರ ಪುಡಿ; ವಿದ್ಯುತ್ ಹರಿಸುವುದಿಲ್ಲ","e.I":"ಹೊಳೆಯುವ ಬೂದು-ಕಪ್ಪು ಹರಳುಗಳು, ಆದರೆ ಭಂಗುರ, ಅವಾಹಕ","e.Si":"ಹೊಳೆಯುವ ಬೂದು, ಭಂಗುರ; ಸ್ವಲ್ಪ ಹರಿಸುತ್ತದೆ (ಕಂಪ್ಯೂಟರ್ ಚಿಪ್‌ಗಳಲ್ಲಿ)","e.B":"ಗಟ್ಟಿ, ಕಪ್ಪು; ತಣ್ಣಗಿದ್ದಾಗ ಕಡಿಮೆ, ಬಿಸಿಯಾದಾಗ ಹೆಚ್ಚು ಹರಿಸುತ್ತದೆ",
  "m.m":"ಲೋಹ","m.n":"ಅಲೋಹ","m.md":"ಲೋಹಾಭ"
 }
},
kw:{
  en:{rb:[],bw:["water","sulphur","sulfur","nitrogen","zinc"],law:["mixture","pure substance","homogeneous","heterogeneous","metalloid","element or compound","elements and compounds","elements, compounds"],
    ex:{iron:["iron filings","iron and sulphur","iron and sulfur","iron sulphide","iron sulfide"],sugar:["sugar","sharbat","lemonade","sugar and water"],sand:["sand and water","sand in water","building site","muddy water"],air:["air is a mixture","gases in air","composition of air","nitrogen and oxygen"],brass:["brass","copper and zinc"]},
    param:{a:["first"],b:["second"]}},
  es:{rb:["mezcla homogénea","mezcla heterogénea","sustancia pura"],bw:["agua","azufre","nitrógeno","zinc"],law:["mezcla","sustancia pura","homogéne","heterogéne","metaloide","elemento o compuesto","elementos y compuestos"],
    ex:{iron:["limaduras de hierro","hierro y azufre","sulfuro de hierro"],sugar:["azúcar en agua","limonada","agua con azúcar"],sand:["arena y agua","arena en agua","obra"],air:["el aire es una mezcla","gases del aire","composición del aire"],brass:["latón","cobre y zinc"]},
    param:{}},
  hi:{rb:["समांगी मिश्रण","विषमांगी मिश्रण","शुद्ध पदार्थ","मिश्रण या यौगिक"],bw:["पानी","जल","गंधक","नाइट्रोजन","जस्ता"],law:["मिश्रण","यौगिक","शुद्ध पदार्थ","समांगी मिश्रण","विषमांगी मिश्रण","उपधातु"],
    ex:{iron:["लोहे का बुरादा","लोहा और गंधक","गंधक","आयरन सल्फाइड"],sugar:["चीनी","शरबत","शक्कर"],sand:["रेत","बालू"],air:["वायु","हवा"],brass:["पीतल"]},
    param:{}},
  te:{rb:["సజాతీయ మిశ్రమ","విజాతీయ మిశ్రమ","శుద్ధ పదార్థ","మిశ్రమమా సమ్మేళనమా"],bw:["నీ","గంధక","నైట్రోజన్","జింక్"],law:["మిశ్రమ","సమ్మేళన","శుద్ధ పదార్థ","సజాతీయ మిశ్రమ","విజాతీయ మిశ్రమ","అర్ధలోహ"],
    ex:{iron:["ఇనుప రజను","గంధకం","ఐరన్ సల్ఫైడ్"],sugar:["చక్కెర","షర్బత్","పంచదార"],sand:["ఇసుక"],air:["గాలి"],brass:["ఇత్తడి"]},
    param:{}},
  ta:{rb:["ஒருபடித்தான கலவை","பலபடித்தான கலவை","தூய பொருள்","கலவையா சேர்மமா"],bw:["நீர","நீரில்","கந்தக","நைட்ரஜன்","துத்தநாக"],law:["கலவை","சேர்மம","தூய பொருள்","ஒருபடித்தான கலவை","பலபடித்தான கலவை","உலோகப்போலி"],
    ex:{iron:["இரும்புத் தூள்","கந்தகம்","இரும்பு சல்பைடு"],sugar:["சர்க்கரை","சர்பத்"],sand:["மணல்"],air:["காற்று"],brass:["பித்தளை"]},
    param:{}},
  kn:{rb:["ಏಕರೂಪ ಮಿಶ್ರಣ","ಭಿನ್ನರೂಪ ಮಿಶ್ರಣ","ಶುದ್ಧ ವಸ್ತು","ಮಿಶ್ರಣವೇ ಸಂಯುಕ್ತವೇ"],bw:["ನೀರ","ಗಂಧಕ","ಸಾರಜನಕ","ಸತು"],law:["ಮಿಶ್ರಣ","ಸಂಯುಕ್ತ","ಶುದ್ಧ ವಸ್ತು","ಏಕರೂಪ ಮಿಶ್ರಣ","ಭಿನ್ನರೂಪ ಮಿಶ್ರಣ","ಲೋಹಾಭ"],
    ex:{iron:["ಕಬ್ಬಿಣದ ಪುಡಿ","ಗಂಧಕ","ಐರನ್ ಸಲ್ಫೈಡ್"],sugar:["ಸಕ್ಕರೆ","ಶರಬತ್ತು"],sand:["ಮರಳು"],air:["ಗಾಳಿ"],brass:["ಹಿತ್ತಾಳೆ"]},
    param:{}}
}
}));
})(window.TB);
