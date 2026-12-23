// Transition Metals (d-block) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='dblock', tx=TB.tr(ID);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[+d]).join('');
const EL=['sc','ti','v','cr','mn','fe','co','ni','cu','zn'], SYM=['Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn'];
const OX=[[3],[2,3,4],[2,3,4,5],[2,3,6],[2,3,4,6,7],[2,3],[2,3],[2],[1,2],[2]];   // common oxidation states (school tables)
const ION=['Sc³⁺','Ti³⁺','V³⁺','Cr³⁺','Mn²⁺','Fe²⁺','Fe³⁺','Co²⁺','Ni²⁺','Cu²⁺','Zn²⁺'];
// i: element, o: oxidation state, k: colour of the solution (aqua ion), col: drawn colour, ab: colour absorbed, eps: about, in L per mol per cm
const D={'Sc³⁺':{i:0,o:3,k:'none',col:null,ab:'none',eps:0},'Ti³⁺':{i:1,o:3,k:'purple',col:'#8e24aa',ab:'green',eps:4},
 'V³⁺':{i:2,o:3,k:'green',col:'#2e7d32',ab:'violet',eps:7},'Cr³⁺':{i:3,o:3,k:'violet',col:'#6a1b9a',ab:'yellow',eps:15},
 'Mn²⁺':{i:4,o:2,k:'pink',col:'#f48fb1',ab:'green',eps:0.03},'Fe²⁺':{i:5,o:2,k:'green',col:'#9ccc65',ab:'red',eps:1.5},
 'Fe³⁺':{i:5,o:3,k:'yellow',col:'#f9a825',ab:'violet',eps:5},'Co²⁺':{i:6,o:2,k:'pink',col:'#ec407a',ab:'green',eps:5},
 'Ni²⁺':{i:7,o:2,k:'green',col:'#43a047',ab:'red',eps:5},'Cu²⁺':{i:8,o:2,k:'blue',col:'#1e88e5',ab:'orange',eps:12},
 'Zn²⁺':{i:9,o:2,k:'none',col:null,ab:'none',eps:0}};
const atomCfg=i=>i===3?'3d⁵ 4s¹':i===8?'3d¹⁰ 4s¹':'3d'+sup(i+1)+' 4s²';
function info(p){ const ion=D[p.ion]?p.ion:'Cu²⁺', d=D[ion], g=d.i+3, dn=g-d.o, n=dn<=5?dn:10-dn, c=clamp(isFinite(+p.c)?+p.c:0.1,0.001,2), A=d.eps*c;
  return {ion,d,g,dn,n,mu:Math.sqrt(n*(n+2)),c,A,T:100*Math.pow(10,-A),el:tx('el.'+EL[d.i]),sym:SYM[d.i],atom:atomCfg(d.i),cfg:'3d'+sup(dn),
    colr:dn>0&&dn<10,cn:tx('col.'+d.k),an:tx('col.'+d.ab)}; }
const J='⁠', jf=f=>f.replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner between element symbols: K⁠Mn⁠O₄ is a formula, not an English word
const V0='x · 3d', V1='r · IE₁ · m.p.', V2='Cr₂O₇²⁻ · Mn⁠O₄⁻', VW=[V0,V1,V2], vwOf=p=>VW.includes(p&&p.vw)?p.vw:V0;
// 3d series trends (NCERT tables): metallic radius in pm, first ionisation enthalpy in kJ/mol, melting point in °C
const RAD=[164,147,135,129,137,126,125,125,128,137], IE1=[631,656,650,653,717,762,758,736,745,906], MP=[1541,1668,1910,1907,1246,1538,1495,1455,1085,420];
// how K₂Cr₂O₇ and KMnO₄ are made: [formula, oxidation state of the metal, colour]
const CRP=[[jf('FeCr₂O₄'),3,'#424242'],[jf('Na₂CrO₄'),6,'#fdd835'],[jf('Na₂Cr₂O₇'),6,'#fb8c00'],[jf('K₂Cr₂O₇'),6,'#ef6c00']], MNP=[[jf('MnO₂'),4,'#3e2723'],[jf('K₂MnO₄'),6,'#2e7d32'],[jf('KMnO₄'),7,'#6a1b9a']];
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// trends across the 3d series: radius, first ionisation enthalpy, melting point (the ion's element highlighted)
function drawTrends(c,ei,t,fin){ const X=i=>110+i*84, g=fin?1:clamp((t%6)/2.5,0,1);
  const rows=[[RAD,120,170,'#4fc3f7',tx('c.r')+' (pm)'],[IE1,600,920,'#ffb74d','IE₁ ('+tx('u.kj')+')'],[MP,400,2000,'#ef5350',tx('c.mp')+' (°C)']];
  EL.forEach((e,i)=>{ const on=i===ei; c.fillStyle=on?THEME.gold:'rgba(120,144,156,0.35)'; rr(c,X(i)-34,24,68,30,8); c.fill(); c.fillStyle=on?'#1e2240':THEME.ink; c.textAlign='center'; c.textBaseline='middle'; c.font='900 17px '+CF; c.fillText(SYM[i],X(i),39); });
  rows.forEach(([A,lo,hi,col,nm],k)=>{ const y0=110+k*52, Y=v=>y0+20-40*clamp((v-lo)/(hi-lo),0,1);
    c.strokeStyle=col; c.lineWidth=3; c.beginPath(); A.forEach((v,i)=>{ if(i>9*g+0.001) return; i?c.lineTo(X(i),Y(v)):c.moveTo(X(i),Y(v)); }); c.stroke();
    A.forEach((v,i)=>{ if(i>9*g+0.001) return; c.fillStyle=col; c.beginPath(); c.arc(X(i),Y(v),i===ei?7:4,0,7); c.fill(); });
    c.fillStyle=col; c.font='800 12px '+CF; c.textAlign='left'; c.fillText(nm,24,y0-14,150); label(c,String(A[ei]),X(ei)+(ei>7?-30:30),Y(A[ei]),col,13); });
}
// how K₂Cr₂O₇ (from chromite ore) and KMnO₄ (from pyrolusite) are made: done in industry, shown as a flow chart
function drawPrep(c,ei,t,fin){ const st=fin?9:Math.floor((t%8)/1.2), crOn=ei===3, mnOn=ei===4;
  [[CRP,62,crOn,tx('c.crstep')],[MNP,162,mnOn,tx('c.mnstep')]].forEach(([P,y,on,cap],row)=>{ const gap=P.length===4?224:300, x0=row?150:110;
    P.forEach(([f,o,col],i)=>{ const x=x0+i*gap, shown=i<=st; c.globalAlpha=shown?1:0.25; c.fillStyle=col; rr(c,x-70,y-24,140,48,10); c.fill(); c.globalAlpha=1;
      c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=on?3:1.5; rr(c,x-70,y-24,140,48,10); c.stroke();
      c.fillStyle='#ffffff'; c.font='900 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(f,x,y-6,130); c.font='800 12px '+CF; c.fillText('+'+o,x,y+13);
      if(i){ const a=x-gap+72, b=x-74; c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.beginPath(); c.moveTo(a,y); c.lineTo(b,y); c.lineTo(b-8,y-6); c.moveTo(b,y); c.lineTo(b-8,y+6); c.stroke(); } });
    label(c,cap,480,y+40,on?THEME.gold:THEME.muted,12); });
  label(c,tx('c.ind'),480,224,THEME.ink,12);
}
TB.topic({
id:ID, subj:'chem', ord:47, short:'d = g − x · μ = √(n(n + 2))',
hint:[],
route:[{kw:'dbp', s:16},{re:'transition (metal|element)|d-?block|\\bd block|d[- ]electrons?|3d\\s?[⁰¹²³⁴⁵⁶⁷⁸⁹0-9]|oxidation states?|magnetic moment|unpaired|bohr magneton|metal(es)? de transici|elementos? de transici|bloque d|estados? de oxidaci|momento magn', kw:'db', s:10}],
formula:'d = g − x · μ = √(n(n + 2)) BM · A = ε c l',
params:{ ion:{l:'p.ion',choice:ION}, c:{l:'p.c',u:'M',min:0.001,max:2,step:0.001}, vw:{l:'p.vw',choice:VW} },
examples:[
  {id:'gem',set:{ion:'Cr³⁺',c:0.05,vw:V0}},
  {id:'steel',set:{ion:'Fe³⁺',c:0.1,vw:V0}},
  {id:'lab',set:{ion:'Cu²⁺',c:0.5,vw:V0}},
  {id:'exhaust',set:{ion:'Ni²⁺',c:0.2,vw:V0}},
  {id:'cycle',set:{ion:'Ti³⁺',c:0.05,vw:V1}},
  {id:'tanning',set:{ion:'Cr³⁺',c:0.1,vw:V2}},
  {id:'pinki',set:{ion:'Mn²⁺',c:0.01,vw:V2}}
],
calc(p){ const I=info(p); return {dn:I.dn,n:I.n,mu:I.mu,A:I.A,vw:vwOf(p)}; },
vals(p,r,ex){ const I=info(p);
  return [[tx('v.ion'),I.ion+' ('+I.el+')'],[tx('v.ox'),'+'+I.d.o],[tx('v.atom'),'[Ar] '+I.atom],[tx('v.cfg'),'[Ar] '+I.cfg],[tx('v.n'),String(I.n)],['μ',fmt(I.mu,2)+' BM'],
    [tx('v.col'),I.cn],[tx('v.ab'),I.an],['c',fmt(I.c)+' M'],['A = ε c l',fmt(I.A,3)],[tx('v.T'),fmt(I.T)+' %'],
    ...(r.vw===V1?[[tx('v.r'),RAD[I.d.i]+' pm'],['IE₁',IE1[I.d.i]+' '+tx('u.kj')],[tx('v.mp'),MP[I.d.i]+' °C']]:[]),
    ...(r.vw===V2?[['Cr',CRP.map(a=>a[0]+' ('+(a[1]>0?'+':'')+a[1]+')').join(' → ')],['Mn',MNP.map(a=>a[0]+' ('+'+'+a[1]+')').join(' → ')]]:[])]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p), d=I.d, out=[], S=(k,v)=>tx('sw.'+k,v), conc=I.c<0.1?S('concMm',{c:fmt(I.c*1000)}):S('concM',{c:fmt(I.c)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, ions and colours are filled in with {placeholders}.
  out.push(S('ex_'+(['gem','steel','lab','exhaust','cycle','tanning','pinki'].includes(ex.id)?ex.id:'lab'))+' '+S('board',{ion:I.ion,el:I.el,o:d.o,conc}));
  out.push(S('idea'));
  out.push(S(!I.n?'eNone':I.n===I.dn?(I.n===1?'e1':'eAll'):'eSome',{El:I.el[0].toUpperCase()+I.el.slice(1),g:I.g,o:d.o,dn:I.dn,n:I.n}));
  out.push(I.colr?S(I.T<1?'colDark':I.T>90?'colPale':'colMid',{an:I.an,cn:I.cn,T:fmt(I.T)}):S(I.dn===0?'c0':'c10'));
  if(r.vw===V1) out.push(S('trends',{sym:I.sym,rad:RAD[d.i],mp:MP[d.i]}));
  if(r.vw===V2) out.push(S('factory'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p);
  const t2=I.colr?tx('t2',{d:I.dn,n:I.n,mu:fmt(I.mu,2),ab:I.an,col:I.cn}):tx('t2z',{d:I.dn,mu:fmt(I.mu,2)});
  const out=[tx('t1',{ion:I.ion,el:I.el,o:I.d.o,atom:I.atom,cfg:I.cfg}),t2+' '+tx('t2c',{c:fmt(I.c),A:fmt(I.A,3),T:fmt(I.T)}),tx('t3'),tx('t4.'+ex.id)];
  if(r.vw===V1){ const i=I.d.i; out.push(tx('t5r',{el:I.el,r:RAD[i],ie:IE1[i],mp:MP[i]})); out.push(tx('t6r')); out.push(tx('t7cat')); }
  if(r.vw===V2){ out.push(tx('t5k',{cr:CRP.map(a=>a[0]).join(' → '),mn:MNP.map(a=>a[0]).join(' → ')})); out.push(tx('t6k')); out.push(tx('t7k')); }
  return out; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const I=info(p), d=I.d, fin=t>=999, pulse=fin?1:0.75+0.25*Math.sin(t*4);
  // the 3d row with its common oxidation states (or the trends / the K₂Cr₂O₇ and KMnO₄ flow in the other views)
  c.fillStyle=THEME.panel; rr(c,16,16,928,222,14); c.fill();
  if(r.vw===V1) drawTrends(c,d.i,t,fin); else if(r.vw===V2) drawPrep(c,d.i,t,fin); else {
  const X=i=>110+i*84, Y=s=>226-s*19;
  c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillStyle=THEME.muted;
  for(let s=1;s<=7;s++){ c.fillText('+'+s,64,Y(s)); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(72,Y(s)); c.lineTo(916,Y(s)); c.stroke(); }
  c.fillStyle='rgba(255,201,77,0.18)'; rr(c,X(d.i)-40,22,80,212,10); c.fill();
  c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); OX.forEach((o,i)=>{ const m=Math.max(...o); i?c.lineTo(X(i),Y(m)):c.moveTo(X(i),Y(m)); }); c.stroke(); c.setLineDash([]);
  EL.forEach((e,i)=>{ const on=i===d.i; c.fillStyle=on?THEME.gold:'rgba(120,144,156,0.35)'; rr(c,X(i)-34,26,68,46,8); c.fill();
    c.fillStyle=on?'#1e2240':THEME.ink; c.textAlign='center'; c.font='900 21px '+CF; c.fillText(SYM[i],X(i),44); c.font='700 11px '+CF; c.fillText(String(21+i),X(i),63);
    OX[i].forEach(s=>{ const me=on&&s===d.o; c.fillStyle=me?THEME.force:THEME.vel; c.beginPath(); c.arc(X(i),Y(s),me?9*pulse:5,0,7); c.fill(); }); });
  label(c,tx('c.title'),480,226,THEME.ink,13); }
  // the 3d boxes filling (Hund's rule: one each first, then pairs)
  c.fillStyle=THEME.panel; rr(c,16,250,456,274,14); c.fill();
  label(c,I.ion+': [Ar] '+I.cfg,244,276,THEME.gold,17);
  const shown=fin?I.dn:Math.min(I.dn,Math.floor((t%7)/0.45));
  for(let b=0;b<5;b++){ const bx=60+b*76; c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.strokeRect(bx,312,64,56);
    const up=shown>b, dn=shown>b+5;
    if(up){ c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(bx+22,360); c.lineTo(bx+22,320); c.moveTo(bx+14,330); c.lineTo(bx+22,320); c.lineTo(bx+30,330); c.stroke(); }
    if(dn){ c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(bx+42,320); c.lineTo(bx+42,360); c.moveTo(bx+34,350); c.lineTo(bx+42,360); c.lineTo(bx+50,350); c.stroke(); } }
  label(c,'3d',40,340,THEME.muted,14);
  label(c,I.sym+': [Ar] '+I.atom+'  →  '+I.ion,244,396,THEME.muted,14);
  label(c,tx('c.unp',{n:I.n}),134,438,THEME.vel,16); label(c,'μ = '+fmt(I.mu,2)+' BM',350,438,THEME.good,16);
  label(c,tx('c.ox',{o:I.d.o}),244,482,THEME.force,15);
  // a test tube of the ion in water: colour and how much light gets through
  c.fillStyle=THEME.panel; rr(c,484,250,220,274,14); c.fill();
  const tx0=560, tw=64, ty=300, th=170, alpha=I.colr?clamp(1-Math.pow(10,-I.A),0.06,0.92):0.1;
  c.fillStyle=d.col||'#cfd8dc'; c.globalAlpha=alpha; const lv=ty+30+(fin?0:3*Math.sin(t*2));
  c.beginPath(); c.moveTo(tx0,lv); c.lineTo(tx0+tw,lv); c.lineTo(tx0+tw,ty+th-tw/2); c.arc(tx0+tw/2,ty+th-tw/2,tw/2,0,Math.PI); c.closePath(); c.fill(); c.globalAlpha=1;
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(tx0,ty); c.lineTo(tx0,ty+th-tw/2); c.arc(tx0+tw/2,ty+th-tw/2,tw/2,Math.PI,0,true); c.lineTo(tx0+tw,ty); c.stroke();
  const beam=fin?1:clamp(((t%3)/1.2),0,1); c.strokeStyle='#ffffff'; c.lineWidth=6; c.beginPath(); c.moveTo(494,400); c.lineTo(494+60*beam,400); c.stroke();
  if(beam>=1){ c.strokeStyle=I.colr?(d.col||'#fff'):'#ffffff'; c.globalAlpha=clamp(0.25+I.T/100,0.25,1); c.lineWidth=2+4*I.T/100; c.beginPath(); c.moveTo(630,400); c.lineTo(694,400); c.stroke(); c.globalAlpha=1; }
  label(c,I.cn,594,276,I.colr?THEME.ink:THEME.muted,15);
  label(c,fmt(I.c)+' M · A = '+fmt(I.A,2),594,488,THEME.ink,13);
  // the everyday setting
  c.fillStyle=THEME.panel; rr(c,716,250,228,274,14); c.fill(); const vx=830, vy=380;
  if(ex.id==='gem'){ const R=58, sp=fin?0:t*0.6; c.fillStyle='#d81b60'; c.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3+Math.PI/6; c.lineTo(vx+R*Math.cos(a),vy-10+R*Math.sin(a)); } c.closePath(); c.fill();
    c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2; c.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3+Math.PI/6; c.moveTo(vx,vy-10); c.lineTo(vx+R*Math.cos(a),vy-10+R*Math.sin(a)); } c.stroke();
    const sx=vx+40*Math.cos(sp*3), sy=vy-30+20*Math.sin(sp*2); c.fillStyle='#fff'; c.beginPath(); c.arc(sx,sy,4+2*Math.sin(t*6),0,7); c.fill();
    c.fillStyle='#2e7d32'; rr(c,vx+56,vy+40,26,18,4); c.fill(); }
  else if(ex.id==='steel'){ const sw=fin?0:0.12*Math.sin(t*1.5); c.save(); c.translate(vx,300); c.rotate(sw); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(0,-30); c.lineTo(0,40); c.stroke();
    c.fillStyle='#78909c'; c.fillRect(-80,40,160,10); c.fillRect(-80,82,160,10); c.fillRect(-6,50,12,32); c.fillStyle='#bf5b21'; [[-60,44],[30,86],[56,44]].forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); }); c.restore(); }
  else if(ex.id==='lab'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(vx-50,320); c.lineTo(vx-50,430); c.lineTo(vx+50,430); c.lineTo(vx+50,320); c.stroke();
    c.fillStyle='#1e88e5'; c.globalAlpha=0.75; c.fillRect(vx-47,350,94,78); c.globalAlpha=1; c.fillStyle='#64b5f6'; for(let k=0;k<5;k++){ c.fillRect(vx-36+k*16,418-(k%2)*4,10,8); }
    const a=fin?0.4:t*2; c.strokeStyle='#bdbdbd'; c.lineWidth=4; c.beginPath(); c.moveTo(vx+20*Math.cos(a),330); c.lineTo(vx+14*Math.cos(a),420); c.stroke(); }
  else if(ex.id==='cycle'){ const a=fin?0:t*3; c.strokeStyle='#b0bec5'; c.lineWidth=5; [[vx-52,410],[vx+52,410]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,32,0,7); c.stroke();
      c.lineWidth=1.5; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+32*Math.cos(a+k*1.05),y+32*Math.sin(a+k*1.05)); c.stroke(); } c.lineWidth=5; });
    c.strokeStyle='#90a4ae'; c.lineWidth=6; c.beginPath(); c.moveTo(vx-52,410); c.lineTo(vx-10,350); c.lineTo(vx+40,350); c.lineTo(vx+52,410); c.moveTo(vx-10,350); c.lineTo(vx,410); c.lineTo(vx+40,350); c.stroke(); }
  else if(ex.id==='tanning'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(vx-70,330); c.quadraticCurveTo(vx,310,vx+70,330); c.lineTo(vx+60,430); c.quadraticCurveTo(vx,446,vx-60,430); c.closePath(); c.fill();
    c.fillStyle='rgba(0,137,123,0.5)'; rr(c,vx-90,400+(fin?0:4*Math.sin(t*2)),180,50,8); c.fill(); }
  else if(ex.id==='pinki'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(vx-50,320); c.lineTo(vx-50,440); c.lineTo(vx+50,440); c.lineTo(vx+50,320); c.stroke();
    c.fillStyle='rgba(206,147,216,0.5)'; c.fillRect(vx-47,350,94,88); for(let k=0;k<4;k++){ const u=fin?0.6:((t*0.5+k/4)%1); c.fillStyle='rgba(106,27,154,'+(0.8*(1-u))+')'; c.beginPath(); c.arc(vx-20+k*14,360+u*70,4+6*u,0,7); c.fill(); } }
  else { c.fillStyle='#546e7a'; rr(c,vx-90,330,120,40,12); c.fill(); c.fillStyle='#37474f'; c.beginPath(); c.arc(vx-62,372,13,0,7); c.arc(vx+6,372,13,0,7); c.fill();
    c.fillStyle='#90a4ae'; rr(c,vx+30,352,40,18,5); c.fill(); c.strokeStyle='#607d8b'; c.lineWidth=1; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(vx+30+k*8,352); c.lineTo(vx+30+k*8,370); c.stroke(); }
    for(let k=0;k<4;k++){ const u=fin?k/4:((t*0.6+k/4)%1); c.globalAlpha=0.7*(1-u); c.fillStyle=u<0.15?'#616161':'#e0f2f1'; c.beginPath(); c.arc(vx+76+u*50,360-u*20,6+u*8,0,7); c.fill(); } c.globalAlpha=1; }
  label(c,tx('c.'+ex.id),vx,276,THEME.ink,13);
  label(c,tx('ex.'+ex.id).replace(/^\S+\s/,''),vx,488,THEME.muted,12);
},
problems(p,r,ex){
  const I=info(p);
  const cur={from:true,q:tx('q1',{ion:I.ion,el:I.el,c:fmt(I.c),eps:fmt(I.d.eps)}),steps:[tx('s1a',{ion:I.ion,o:I.d.o,atom:I.atom,cfg:I.cfg}),
    `d = ${I.g} − ${I.d.o} = ${I.dn} → n = ${I.n}, μ = √(${I.n} × ${I.n+2}) = ${fmt(I.mu,2)} BM`,`A = ε c l = ${fmt(I.d.eps)} × ${fmt(I.c)} × 1 = ${fmt(I.A,3)}`],
    ans:'[Ar] '+I.cfg+' · n = '+I.n+' · μ = '+fmt(I.mu,2)+' BM · A = '+fmt(I.A,3)};
  const i2=pick(ION.filter(z=>z!==I.ion)), d2=D[i2], g2=d2.i+3, n2=g2-d2.o, col2=n2>0&&n2<10;
  const q2={q:tx('q2',{ion:i2}),steps:[tx('s2a',{g:g2,el:tx('el.'+EL[d2.i])}),`d = ${g2} − ${d2.o} = ${n2} → [Ar] 3d${sup(n2)}`,tx(col2?'s2y':'s2n')],ans:tx('a2',{cfg:'3d'+sup(n2),c:tx('col.'+d2.k)})};
  const n3=rint(1,5), mu3=Math.sqrt(n3*(n3+2));
  const q3={q:tx('q3',{mu:fmt(mu3,2)}),steps:['μ = √(n(n + 2)) → μ² = n(n + 2)',`${fmt(mu3*mu3,1)} = ${n3} × ${n3+2} → n = ${n3}`],ans:tx('a3',{n:n3})};
  const e4=pick([4,5,10,12,15]), A4=pick([0.3,0.45,0.6,0.9,1.2]), c4=A4/e4;
  const q4={q:tx('q4',{eps:e4,A:A4}),steps:['c = A ÷ (ε l)',`c = ${A4} ÷ (${e4} × 1) = ${fmt(c4,3)} M`],ans:'c = '+fmt(c4,3)+' M'};
  // trends: pick two elements and one property
  const ia=rint(0,9), ib=(ia+rint(1,9))%10, pr=pick(['r','ie','mp']), PA=pr==='r'?RAD:pr==='ie'?IE1:MP, u5=pr==='r'?' pm':pr==='ie'?' '+tx('u.kj'):' °C', big=PA[ia]>=PA[ib]?ia:ib;
  const q5={q:tx('q5.'+pr,{a:tx('el.'+EL[ia]),b:tx('el.'+EL[ib])}),steps:[`${SYM[ia]}: ${PA[ia]}${u5} · ${SYM[ib]}: ${PA[ib]}${u5}`,tx('s5.'+pr)],ans:tx('el.'+EL[big])+' ('+PA[big]+u5+')'};
  // K₂Cr₂O₇ from chromite: FeCr₂O₄ (224 g/mol) → 2 Na₂CrO₄ → Na₂Cr₂O₇ → K₂Cr₂O₇ (294 g/mol): 1 mol ore gives 1 mol dichromate
  const m6=pick([112,224,448,672]), n6=m6/224;
  const q6={q:tx('q6',{m:m6,ore:jf('FeCr₂O₄'),k:jf('K₂Cr₂O₇')}),steps:[`n = ${m6} ÷ 224 = ${fmt(n6)} ${tx('u.mol')}`,tx('s6b',{ore:jf('FeCr₂O₄'),k:jf('K₂Cr₂O₇'),na:jf('Na₂CrO₄')}),`m = ${fmt(n6)} × 294 = ${fmt(n6*294)} g`],ans:fmt(n6*294)+' g'};
  // KMnO₄ from MnO₂ (87 g/mol) → K₂MnO₄ → KMnO₄ (158 g/mol), electrolytic oxidation 1 : 1
  const m7=pick([87,174,261,435]), n7=m7/87;
  const q7={q:tx('q7',{m:m7,o2:jf('MnO₂'),k:jf('KMnO₄')}),steps:[`n = ${m7} ÷ 87 = ${fmt(n7)} ${tx('u.mol')}`,tx('s7b',{o2:jf('MnO₂'),m4:jf('K₂MnO₄'),k:jf('KMnO₄')}),`m = ${fmt(n7)} × 158 = ${fmt(n7*158)} g`],ans:fmt(n7*158)+' g'};
  // oxidation state of the metal in an oxo-ion / oxide
  const [f8,M8,nM,nO,z8]=pick([['CrO₄²⁻','Cr',1,4,-2],['Cr₂O₇²⁻','Cr',2,7,-2],['MnO₄⁻','Mn',1,4,-1],['MnO₄²⁻','Mn',1,4,-2],['MnO₂','Mn',1,2,0],['Cr₂O₃','Cr',2,3,0],['V₂O₅','V',2,5,0]]), o8=(z8+2*nO)/nM;
  const q8={q:tx('q8',{f:jf(f8),m:M8}),steps:[`${nM}x + ${nO} × (−2) = ${z8}`,`x = (${z8} + ${2*nO}) ÷ ${nM} = +${o8}`],ans:M8+' +'+o8};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  let ei=-1, best=0; EL.forEach((e,i)=>(KW['e'+e]||[]).forEach(w=>{ if(q.includes(w)&&w.length>best){ best=w.length; ei=i; } }));
  const m=q.match(/(?:^|[^a-z])(sc|ti|v|cr|mn|fe|co|ni|cu|zn)\s?(?:(\d)\s?\+|\(\s?(iv|i{1,3})\s?\)|([²³])⁺)/); let ox=0;
  if(m){ ei=SYM.findIndex(s=>s.toLowerCase()===m[1]); ox=m[2]?+m[2]:m[3]?{i:1,ii:2,iii:3,iv:4}[m[3]]:m[4]==='²'?2:3; }
  if(!ox) ox=has(q,KW.ox3)?3:has(q,KW.ox2)?2:has(q,KW.ox1)?1:0;
  if(has(q,KW.vprep)) setP('vw',V2,tx('p.vw')+': '+tx('vw.2')); else if(has(q,KW.vtrend)) setP('vw',V1,tx('p.vw')+': '+tx('vw.1'));
  if(ei>=0){ const ion=ION.find(z=>D[z].i===ei&&D[z].o===ox)||ION.find(z=>D[z].i===ei); setP('ion',ion,tx('p.ion')+': '+ion+' ('+tx('el.'+EL[ei])+')'); }
  nums.forEach(n=>{ const a=after(x,n); if(/^\+/.test(a)||/^[²³]/.test(a)){ n.kind='used'; return; }
    if((/^(m\b|mol|molar)/.test(a)||has(a.slice(0,10),KW.mol))&&n.v>0&&n.v<=2){ n.kind='used'; setP('c',n.v); } }); },
tests:[
  ["en","transition metal ions in gemstones: a ruby gets its red colour from Cr3+","gem",{"ion":"Cr³⁺"}],
  ["en","iron in steel: the d-block ion Fe3+ at 0.1 M","steel",{"ion":"Fe³⁺","c":0.1}],
  ["en","blue copper sulphate solution, 0.5 M, in the school lab: why is the Cu2+ ion coloured? d-block","lab",{"ion":"Cu²⁺","c":0.5}],
  ["en","transition metal catalysts in a car exhaust: nickel(II) ion, 0.2 M","exhaust",{"ion":"Ni²⁺","c":0.2}],
  ["es","metales de transición: el rubí y la esmeralda deben su color al Cr3+","gem",{"ion":"Cr³⁺"}],
  ["es","sulfato de cobre azul 0.5 M en el laboratorio escolar, metal de transición","lab",{"ion":"Cu²⁺","c":0.5}],
  ["hi","संक्रमण तत्व: स्टील में लोहा, Fe3+ आयन","steel",{"ion":"Fe³⁺"}],
  ["te","పరివర్తన మూలకాలు: రత్నాలలో క్రోమియం రంగు","gem",{"ion":"Cr³⁺"}],
  ["ta","இடைநிலைத் தனிமங்கள்: ஆய்வகத்தில் நீல காப்பர் சல்பேட் கரைசல்","lab",{"ion":"Cu²⁺"}],
  ["kn","ಸಂಕ್ರಮಣ ಧಾತುಗಳು: ವಾಹನದ ಹೊಗೆ ಕೊಳವೆಯ ವೇಗವರ್ಧಕ, ನಿಕ್ಕಲ್","exhaust",{"ion":"Ni²⁺"}],
  ["en","titanium bicycle frame: transition metal trends in atomic radius, ionisation enthalpy and melting point","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["en","leather tanning: how potassium dichromate is made from chromite ore, d-block","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["en","pink potassium permanganate crystals for washing vegetables: preparation from pyrolusite, transition metal","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["en","steel girder: d-block trends, atomic radius and ionisation enthalpy of iron, Fe3+","steel",{"ion":"Fe³⁺","vw":"r · IE₁ · m.p."}],
  ["es","cuadro de bicicleta de titanio: tendencias de radio atómico y entalpía de ionización, metales de transición","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["es","curtido de cuero: cómo se obtiene el dicromato de potasio de la cromita","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["es","permanganato de potasio para lavar verduras: obtención a partir de la pirolusita","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["hi","टाइटेनियम साइकिल फ्रेम: संक्रमण तत्वों में परमाणु त्रिज्या और आयनन एन्थैल्पी","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["hi","चमड़ा कमाना: क्रोमाइट अयस्क से पोटैशियम डाइक्रोमेट बनाना","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["hi","सब्ज़ी धोने के लिए लाल दवा पोटैशियम परमैंगनेट: पायरोलुसाइट से बनाना","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["te","టైటానియం సైకిల్ ఫ్రేమ్: పరివర్తన మూలకాల పరమాణు వ్యాసార్థం, అయనీకరణ ఎంథాల్పీ","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["te","తోళ్ల పరిశ్రమ: క్రోమైట్ ధాతువు నుండి పొటాషియం డైక్రోమేట్ తయారీ","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["te","కూరగాయలు కడగడానికి పొటాషియం పర్మాంగనేట్: పైరోలుసైట్ నుండి తయారీ","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["ta","டைட்டானியம் மிதிவண்டிச் சட்டம்: இடைநிலைத் தனிமங்களின் அணு ஆரம், அயனியாக்கும் என்தால்பி","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["ta","தோல் பதனிடுதல்: குரோமைட் தாதுவிலிருந்து பொட்டாசியம் டைகுரோமேட் தயாரிப்பு","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["ta","காய்கறி கழுவ பொட்டாசியம் பெர்மாங்கனேட்: பைரோலுசைட்டிலிருந்து தயாரிப்பு","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["kn","ಟೈಟಾನಿಯಂ ಸೈಕಲ್ ಚೌಕಟ್ಟು: ಸಂಕ್ರಮಣ ಧಾತುಗಳ ಪರಮಾಣು ತ್ರಿಜ್ಯ, ಅಯಾನೀಕರಣ ಎಂಥಾಲ್ಪಿ","cycle",{"ion":"Ti³⁺","vw":"r · IE₁ · m.p."}],
  ["kn","ಚರ್ಮ ಹದಮಾಡುವಿಕೆ: ಕ್ರೋಮೈಟ್ ಅದಿರಿನಿಂದ ಪೊಟ್ಯಾಸಿಯಮ್ ಡೈಕ್ರೋಮೇಟ್ ತಯಾರಿಕೆ","tanning",{"ion":"Cr³⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}],
  ["kn","ತರಕಾರಿ ತೊಳೆಯಲು ಪೊಟ್ಯಾಸಿಯಮ್ ಪರ್ಮಾಂಗನೇಟ್: ಪೈರೋಲುಸೈಟ್‌ನಿಂದ ತಯಾರಿಕೆ","pinki",{"ion":"Mn²⁺","vw":"Cr₂O₇²⁻ · Mn⁠O₄⁻"}]
],
i18n:{
 en:{
   "sw.ex_gem":"Rubies get their red colour from a little chromium.","sw.ex_steel":"Steel is mostly iron.","sw.ex_lab":"Copper sulfate solution is bright blue (school lab, with a teacher).","sw.ex_exhaust":"Car exhaust cleaners use metals from the same family as nickel.","sw.ex_cycle":"Light, strong bike frames use titanium.","sw.ex_tanning":"Tanneries make leather with chromium salts (strict safety: some chromium compounds are toxic).","sw.ex_pinki":"A pale pink permanganate wash is made by adults, only as the pack says.","sw.concMm":"{c} millimoles per litre","sw.concM":"{c} M (moles per litre)","sw.board":"On the board: <b>{ion}</b> ions ({el} that has lost {o} electrons), dissolved at {conc}.","sw.idea":"<b>Transition metals</b> sit in the middle block of the periodic table. Their outer electrons sit in five <b>d-slots</b> (d-orbitals) that hold up to 10. If the slots are part-filled, an electron can soak up one colour of light and jump up, so we see the colours left over.","sw.e1":"{El} has {g} outer electrons; losing {o} leaves <b>{dn} d-electron</b>, and it is unpaired (alone in a slot, which makes the ion slightly magnetic).","sw.eAll":"{El} has {g} outer electrons; losing {o} leaves <b>{dn} d-electrons</b>, all unpaired (alone in a slot, which makes the ion slightly magnetic).","sw.eSome":"{El} has {g} outer electrons; losing {o} leaves <b>{dn} d-electrons</b>, {n} of them unpaired (alone in a slot, which makes the ion slightly magnetic).","sw.eNone":"{El} has {g} outer electrons; losing {o} leaves <b>{dn} d-electrons</b>, none of them unpaired, so the ion is not magnetic.","sw.colDark":"So it soaks up {an} light and the solution looks <b>{cn}</b>. At this strength almost none of that light gets through 1 cm of it, so it looks deep and dark.","sw.colPale":"So it soaks up {an} light and the solution looks <b>{cn}</b>. At this strength {T}% of that light gets through 1 cm of it, so the colour is very pale.","sw.colMid":"So it soaks up {an} light and the solution looks <b>{cn}</b>. At this strength {T}% of that light gets through 1 cm of it; a stronger solution looks darker.","sw.c0":"With no d-slots filled, no jump is possible, so the solution is <b>colourless</b>.","sw.c10":"With all 10 d-slots full, no jump is possible, so the solution is <b>colourless</b>.","sw.trends":"Trends view: {sym} atoms are {rad} pm across (picometres: very tiny) and the metal melts at {mp} °C. Most transition metals are hard with high melting points.","sw.factory":"Factory view: chromium ore is turned into orange potassium dichromate, and manganese ore into purple potassium permanganate. These are made only in industry.","sw.try":"Try it: pick another metal ion and watch the colour of the solution change.",
  "name":"Transition Metals (d-block)",
  "fsub":"d = d-electrons, g = group, x = oxidation state; 3d series Sc → Zn; in an ion the 4s electrons leave first; n = unpaired electrons; ε c l with l = 1 cm",
  "idea":"Transition metals fill their 3d subshell. They show several oxidation states, because 4s and 3d electrons have similar energies. Their ions are often coloured: a d-electron absorbs one colour of light to jump to a higher d-level, and we see the rest. Unpaired d-electrons make them magnetic.",
  "p.ion":"metal ion in water","p.c":"concentration",
  "ex.gem":"💎 Coloured gemstones","ex.steel":"🏗️ Iron in steel","ex.lab":"🧪 Copper sulphate blue (lab)","ex.exhaust":"🚗 Catalysts in car exhaust",
  "v.ion":"ion","v.ox":"oxidation state","v.atom":"atom","v.cfg":"ion","v.n":"unpaired electrons","v.col":"colour in water","v.ab":"colour absorbed","v.T":"light let through",
  "t1":"{ion} is {el} in the +{o} state. The atom ([Ar] {atom}) loses {o} electrons, 4s first, leaving [Ar] {cfg}.",
  "t2":"With {d} d-electrons ({n} unpaired, μ = {mu} BM), a d-electron can jump to a higher d-level by absorbing {ab} light, so the solution looks {col}.",
  "t2z":"With {d} d-electrons the d-subshell is empty or full: no d–d jump is possible, so the solution is colourless and μ = {mu} BM.",
  "t2c":"At {c} M the absorbance is A ≈ {A}: {T}% of that light gets through.",
  "t3":"Ask: why are Sc³⁺ (3d⁰) and Zn²⁺ (3d¹⁰) colourless while Cu²⁺ (3d⁹) is blue? Should Zn count as a transition element?",
  "t4.gem":"Gem colours come from traces of d-block ions: Cr³⁺ in Al₂O₃ makes ruby red, and Cr³⁺ in another crystal makes emerald green. What surrounds the ion decides which light it absorbs.",
  "t4.steel":"Steel is iron with a little carbon; stainless steel adds Cr and Ni. Iron shows +2 and +3, and rust is Fe³⁺ in Fe₂O₃·xH₂O.",
  "t4.lab":"Copper sulphate crystals are blue because water molecules surround Cu²⁺. Heating drives the water off and leaves a white powder. School lab only, with a teacher.",
  "t4.exhaust":"Catalytic converters use Pt, Pd and Rh, d-block metals in the same columns as Fe, Co and Ni. Their surfaces and changing oxidation states help turn CO and NOₓ into CO₂ and N₂.",
  "c.title":"3d series: common oxidation states","c.unp":"unpaired: {n}","c.ox":"oxidation state +{o}",
  "c.gem":"ruby: Cr³⁺ in Al₂O₃","c.steel":"iron: Fe²⁺ and Fe³⁺","c.lab":"Cu²⁺ with water: blue","c.exhaust":"Pt, Pd, Rh catalyst",
  "el.sc":"scandium","el.ti":"titanium","el.v":"vanadium","el.cr":"chromium","el.mn":"manganese","el.fe":"iron","el.co":"cobalt","el.ni":"nickel","el.cu":"copper","el.zn":"zinc",
  "col.none":"colourless","col.purple":"purple","col.violet":"violet","col.green":"green","col.pink":"pink","col.yellow":"yellow","col.blue":"blue","col.red":"red","col.orange":"orange",
  "q1":"On the board: {ion} ({el}) at {c} M. Find its d-electrons, unpaired electrons, magnetic moment and absorbance (ε ≈ {eps}, l = 1 cm).",
  "s1a":"{ion} loses {o} electrons, 4s first: [Ar] {atom} → [Ar] {cfg}",
  "q2":"How many d-electrons does {ion} have, and is its solution coloured?",
  "s2a":"{el} is in group {g}","s2y":"partly filled d-subshell: a d–d jump absorbs light, so it is coloured","s2n":"empty or full d-subshell: no d–d jump, so it is colourless",
  "a2":"{cfg}: {c}",
  "q3":"An ion has a magnetic moment of {mu} BM. How many unpaired electrons does it have?",
  "a3":"{n} unpaired electron(s)",
  "q4":"A coloured solution has ε = {eps} (in a 1 cm cell) and an absorbance of {A}. What is its concentration?",
  "p.vw":"view",
  "vw.1":"trends",
  "vw.2":"K₂Cr₂O₇ and K⁠Mn⁠O₄",
  "ex.cycle":"🚲 Titanium bicycle frame",
  "ex.tanning":"🏭 Leather tanning (chromium salts)",
  "ex.pinki":"🥬 Potassium permanganate wash (general)",
  "t4.cycle":"Light, strong bicycle frames use titanium and chrome-moly steel: transition metals are hard, melt at high temperatures and form alloys, because their d-electrons join the metallic bonding.",
  "t4.tanning":"Tanneries turn hides into leather with chromium(I⁠I⁠I) salts made from sodium dichromate. Chromium(V⁠I) compounds are toxic, so this is done in factories with strict safety rules and waste treatment.",
  "t4.pinki":"A few crystals of potassium permanganate in a lot of water make a pale pink wash for vegetables or wells. Adults make it, only in the amount printed on the pack, and never mix it with other chemicals. General information only.",
  "c.cycle":"Ti: light, strong, high m.p.",
  "c.tanning":"Cr³⁺ salts tan leather",
  "c.pinki":"Mn⁠O₄⁻: purple (+7)",
  "v.r":"metallic radius",
  "v.mp":"melting point",
  "t5r":"{el}: metallic radius {r} pm, I⁠E₁ = {ie} k⁠J/mol, melting point {mp} °C. Across the 3d series the radius first falls and then stays nearly the same: each new electron goes into the inner 3d shell, which screens the growing nuclear charge.",
  "t6r":"Ionisation enthalpies rise only slowly across the series. Melting points are highest in the middle (V, Cr), where many unpaired d-electrons join the metallic bonding; Mn (3d⁵) dips and Zn (3d¹⁰) melts lowest. Ask: why do Cu and Zn have the smallest radius drop?",
  "t7cat":"More general properties: transition metals and their compounds are good catalysts (Fe in the Haber process, V₂O₅ in the contact process, Ni for hardening oils) because they change oxidation state and hold molecules on their surface. They also form complexes, interstitial compounds (small C, H, N atoms in the metal lattice, as in steel) and alloys.",
  "t5k":"Potassium dichromate: {cr}. Chromite is roasted with sodium carbonate in air, the yellow chromate is acidified to orange dichromate, and K⁠Cl swaps Na⁺ for K⁺. Potassium permanganate: {mn}. Mn⁠O₂ is fused with K⁠O⁠H in air to green manganate, which is oxidised to purple permanganate.",
  "t6k":"Chromate and dichromate turn into each other with p⁠H: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (yellow ⇌ orange). In acid both are strong oxidising agents: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O and Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
  "t7k":"Permanganate (Mn +7, 3d⁰) is purple with no d-electrons: its colour comes from charge transfer, not a d–d jump. Both compounds are made in industry and used by teachers as titrants; students never handle the solids or mix them with other chemicals.",
  "c.r":"radius",
  "c.mp":"melting point",
  "c.crstep":"chromite + Na₂C⁠O₃, air → acid → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, air → oxidise → K⁠Mn⁠O₄",
  "c.ind":"made in industry: a flow chart",
  "q5.r":"Which has the larger metallic radius: {a} or {b}?",
  "q5.ie":"Which has the higher first ionisation enthalpy: {a} or {b}?",
  "q5.mp":"Which has the higher melting point: {a} or {b}?",
  "s5.r":"Across the series the radius falls, then levels off (3d electrons screen the nucleus).",
  "s5.ie":"I⁠E₁ rises slowly as the nuclear charge grows; Zn (3d¹⁰ 4s²) is the highest.",
  "s5.mp":"More unpaired d-electrons → stronger metallic bonding → higher melting point.",
  "q6":"In industry, chromite ore ({ore}, 224 g/mol) is turned into {k} (294 g/mol). How much {k} can {m} g of ore give?",
  "s6b":"{ore} → 2 {na} → {k}: 1 mol of ore gives 1 mol of {k}",
  "q7":"In industry, {m} g of {o2} (87 g/mol) is turned into {k} (158 g/mol), the manganate being oxidised electrolytically. How much {k} is formed?",
  "s7b":"{o2} → {m4} → {k}: 1 mol gives 1 mol",
  "q8":"What is the oxidation state of {m} in {f}?",
  "u.kj":"kJ/mol",
  "u.mol":"mol"
 },
 es:{
   "sw.ex_gem":"Los rubíes deben su color rojo a un poco de cromo.","sw.ex_steel":"El acero es casi todo hierro.","sw.ex_lab":"La disolución de sulfato de cobre es azul brillante (laboratorio escolar, con un profesor).","sw.ex_exhaust":"Los filtros del escape de los coches usan metales de la misma familia que el níquel.","sw.ex_cycle":"Los cuadros de bici ligeros y fuertes usan titanio.","sw.ex_tanning":"Las curtidurías hacen cuero con sales de cromo (seguridad estricta: algunos compuestos de cromo son tóxicos).","sw.ex_pinki":"Un lavado rosa pálido de permanganato lo preparan los adultos, solo como dice el envase.","sw.concMm":"{c} milimoles por litro","sw.concM":"{c} M (moles por litro)","sw.board":"En la pizarra: iones <b>{ion}</b> ({el} que ha perdido {o} electrones), disueltos a {conc}.","sw.idea":"Los <b>metales de transición</b> están en el bloque central de la tabla periódica. Sus electrones exteriores ocupan cinco <b>huecos d</b> (orbitales d) que caben hasta 10. Si los huecos están medio llenos, un electrón puede absorber un color de la luz y saltar, así que vemos los colores que quedan.","sw.e1":"{El} tiene {g} electrones exteriores; al perder {o} quedan <b>{dn} electrón d</b>, y no está apareado (solo en un hueco, lo que hace al ion un poco magnético).","sw.eAll":"{El} tiene {g} electrones exteriores; al perder {o} quedan <b>{dn} electrones d</b>, todos sin aparear (solos en un hueco, lo que hace al ion un poco magnético).","sw.eSome":"{El} tiene {g} electrones exteriores; al perder {o} quedan <b>{dn} electrones d</b>, {n} de ellos sin aparear (solos en un hueco, lo que hace al ion un poco magnético).","sw.eNone":"{El} tiene {g} electrones exteriores; al perder {o} quedan <b>{dn} electrones d</b>, ninguno sin aparear, así que el ion no es magnético.","sw.colDark":"Así que absorbe luz de color {an} y la disolución se ve <b>{cn}</b>. A esta concentración casi nada de esa luz atraviesa 1 cm, así que se ve intensa y oscura.","sw.colPale":"Así que absorbe luz de color {an} y la disolución se ve <b>{cn}</b>. A esta concentración el {T}% de esa luz atraviesa 1 cm, así que el color es muy pálido.","sw.colMid":"Así que absorbe luz de color {an} y la disolución se ve <b>{cn}</b>. A esta concentración el {T}% de esa luz atraviesa 1 cm; una disolución más concentrada se ve más oscura.","sw.c0":"Sin ningún hueco d ocupado, no hay salto posible, así que la disolución es <b>incolora</b>.","sw.c10":"Con los 10 huecos d llenos, no hay salto posible, así que la disolución es <b>incolora</b>.","sw.trends":"Vista de tendencias: los átomos de {sym} miden {rad} pm (picómetros: diminutos) y el metal se funde a {mp} °C. La mayoría de los metales de transición son duros y con puntos de fusión altos.","sw.factory":"Vista de fábrica: el mineral de cromo se convierte en dicromato de potasio naranja, y el de manganeso en permanganato de potasio púrpura. Solo se fabrican en la industria.","sw.try":"Pruébalo: elige otro ion metálico y mira cómo cambia el color de la disolución.",
  "name":"Metales de transición (bloque d)",
  "fsub":"d = electrones d, g = grupo, x = estado de oxidación; serie 3d Sc → Zn; en un ion salen primero los electrones 4s; n = electrones desapareados; ε c l con l = 1 cm",
  "idea":"Los metales de transición llenan su subnivel 3d. Muestran varios estados de oxidación, porque los electrones 4s y 3d tienen energías parecidas. Sus iones suelen tener color: un electrón d absorbe un color de la luz para saltar a un nivel d más alto, y vemos el resto. Los electrones d desapareados los hacen magnéticos.",
  "p.ion":"ion metálico en agua","p.c":"concentración",
  "ex.gem":"💎 Gemas de colores","ex.steel":"🏗️ Hierro en el acero","ex.lab":"🧪 Sulfato de cobre azul (laboratorio)","ex.exhaust":"🚗 Catalizadores del escape del coche",
  "v.ion":"ion","v.ox":"estado de oxidación","v.atom":"átomo","v.cfg":"ion","v.n":"electrones desapareados","v.col":"color en agua","v.ab":"color absorbido","v.T":"luz que atraviesa",
  "t1":"{ion} es {el} en estado +{o}. El átomo ([Ar] {atom}) pierde {o} electrones, primero los 4s, y queda [Ar] {cfg}.",
  "t2":"Con {d} electrones d ({n} desapareados, μ = {mu} BM), un electrón d puede saltar a un nivel d más alto absorbiendo luz {ab}, por eso la disolución se ve {col}.",
  "t2z":"Con {d} electrones d el subnivel d está vacío o lleno: no hay salto d–d, así que la disolución es incolora y μ = {mu} BM.",
  "t2c":"A {c} M la absorbancia es A ≈ {A}: pasa el {T}% de esa luz.",
  "t3":"Pregunta: ¿por qué Sc³⁺ (3d⁰) y Zn²⁺ (3d¹⁰) son incoloros y Cu²⁺ (3d⁹) es azul? ¿Debe contar el Zn como elemento de transición?",
  "t4.gem":"Los colores de las gemas vienen de trazas de iones del bloque d: el Cr³⁺ en Al₂O₃ da el rojo del rubí, y el Cr³⁺ en otro cristal da el verde de la esmeralda. Lo que rodea al ion decide qué luz absorbe.",
  "t4.steel":"El acero es hierro con un poco de carbono; el acero inoxidable añade Cr y Ni. El hierro muestra +2 y +3, y el óxido es Fe³⁺ en Fe₂O₃·xH₂O.",
  "t4.lab":"Los cristales de sulfato de cobre son azules porque las moléculas de agua rodean al Cu²⁺. Al calentarlos pierden el agua y queda un polvo blanco. Solo en el laboratorio escolar, con un docente.",
  "t4.exhaust":"Los catalizadores de los coches usan Pt, Pd y Rh, metales del bloque d en las mismas columnas que Fe, Co y Ni. Su superficie y sus estados de oxidación cambiantes ayudan a convertir CO y NOₓ en CO₂ y N₂.",
  "c.title":"serie 3d: estados de oxidación","c.unp":"desapareados: {n}","c.ox":"estado de oxidación +{o}",
  "c.gem":"rubí: Cr³⁺ en Al₂O₃","c.steel":"hierro: Fe²⁺ y Fe³⁺","c.lab":"Cu²⁺ con agua: azul","c.exhaust":"catalizador de Pt, Pd, Rh",
  "el.sc":"escandio","el.ti":"titanio","el.v":"vanadio","el.cr":"cromo","el.mn":"manganeso","el.fe":"hierro","el.co":"cobalto","el.ni":"níquel","el.cu":"cobre","el.zn":"cinc",
  "col.none":"incoloro","col.purple":"púrpura","col.violet":"violeta","col.green":"verde","col.pink":"rosa","col.yellow":"amarillo","col.blue":"azul","col.red":"roja","col.orange":"naranja",
  "q1":"En la pizarra: {ion} ({el}) a {c} M. Halla sus electrones d, electrones desapareados, momento magnético y absorbancia (ε ≈ {eps}, l = 1 cm).",
  "s1a":"{ion} pierde {o} electrones, primero los 4s: [Ar] {atom} → [Ar] {cfg}",
  "q2":"¿Cuántos electrones d tiene el {ion} y su disolución tiene color?",
  "s2a":"el {el} está en el grupo {g}","s2y":"subnivel d a medio llenar: un salto d–d absorbe luz, así que tiene color","s2n":"subnivel d vacío o lleno: no hay salto d–d, así que es incolora",
  "a2":"{cfg}: {c}",
  "q3":"Un ion tiene un momento magnético de {mu} BM. ¿Cuántos electrones desapareados tiene?",
  "a3":"{n} electrón(es) desapareado(s)",
  "q4":"Una disolución coloreada tiene ε = {eps} (en una celda de 1 cm) y una absorbancia de {A}. ¿Cuál es su concentración?",
  "p.vw":"vista",
  "vw.1":"tendencias",
  "vw.2":"K₂Cr₂O₇ y K⁠Mn⁠O₄",
  "ex.cycle":"🚲 Cuadro de bicicleta de titanio",
  "ex.tanning":"🏭 Curtido de cuero (sales de cromo)",
  "ex.pinki":"🥬 Lavado con permanganato de potasio (general)",
  "t4.cycle":"Los cuadros de bicicleta ligeros y fuertes usan titanio y acero al cromo-molibdeno: los metales de transición son duros, funden a temperaturas altas y forman aleaciones, porque sus electrones d participan en el enlace metálico.",
  "t4.tanning":"Las curtiembres convierten pieles en cuero con sales de cromo(I⁠I⁠I) obtenidas del dicromato de sodio. Los compuestos de cromo(V⁠I) son tóxicos, así que se hace en fábricas con normas de seguridad estrictas y tratamiento de residuos.",
  "t4.pinki":"Unos pocos cristales de permanganato de potasio en mucha agua dan un lavado rosa pálido para verduras o pozos. Lo preparan adultos, solo en la cantidad indicada en el envase, y nunca se mezcla con otros productos. Solo información general.",
  "c.cycle":"Ti: ligero, fuerte, alto p.f.",
  "c.tanning":"sales de Cr³⁺ curten el cuero",
  "c.pinki":"Mn⁠O₄⁻: púrpura (+7)",
  "v.r":"radio metálico",
  "v.mp":"punto de fusión",
  "t5r":"{el}: radio metálico {r} pm, I⁠E₁ = {ie} k⁠J/mol, punto de fusión {mp} °C. A lo largo de la serie 3d el radio primero baja y luego casi no cambia: cada electrón nuevo entra en la capa interna 3d, que apantalla la carga nuclear creciente.",
  "t6r":"Las entalpías de ionización suben solo un poco a lo largo de la serie. Los puntos de fusión son máximos en el centro (V, Cr), donde muchos electrones d desapareados participan en el enlace metálico; el Mn (3d⁵) baja y el Zn (3d¹⁰) funde a la temperatura más baja. Pregunta: ¿por qué el radio de Cu y Zn vuelve a crecer?",
  "t7cat":"Más propiedades generales: los metales de transición y sus compuestos son buenos catalizadores (Fe en el proceso Haber, V₂O₅ en el proceso de contacto, Ni para endurecer aceites) porque cambian de estado de oxidación y retienen moléculas en su superficie. También forman complejos, compuestos intersticiales (átomos pequeños de C, H, N en la red metálica, como en el acero) y aleaciones.",
  "t5k":"Dicromato de potasio: {cr}. La cromita se calcina con carbonato de sodio al aire, el cromato amarillo se acidifica a dicromato naranja y el K⁠Cl cambia Na⁺ por K⁺. Permanganato de potasio: {mn}. El Mn⁠O₂ se funde con K⁠O⁠H al aire y da manganato verde, que se oxida a permanganato púrpura.",
  "t6k":"Cromato y dicromato se transforman uno en otro según el p⁠H: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (amarillo ⇌ naranja). En medio ácido ambos son oxidantes fuertes: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O y Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
  "t7k":"El permanganato (Mn +7, 3d⁰) es púrpura sin electrones d: su color viene de una transferencia de carga, no de un salto d–d. Ambos compuestos se fabrican en la industria y los docentes los usan como valorantes; los estudiantes nunca manipulan los sólidos ni los mezclan con otros productos.",
  "c.r":"radio",
  "c.mp":"punto de fusión",
  "c.crstep":"cromita + Na₂C⁠O₃, aire → ácido → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, aire → oxidar → K⁠Mn⁠O₄",
  "c.ind":"se fabrica en la industria: diagrama",
  "q5.r":"¿Cuál tiene mayor radio metálico: {a} o {b}?",
  "q5.ie":"¿Cuál tiene mayor primera entalpía de ionización: {a} o {b}?",
  "q5.mp":"¿Cuál tiene mayor punto de fusión: {a} o {b}?",
  "s5.r":"A lo largo de la serie el radio baja y luego se estabiliza (los electrones 3d apantallan el núcleo).",
  "s5.ie":"La I⁠E₁ sube despacio al crecer la carga nuclear; el Zn (3d¹⁰ 4s²) es el mayor.",
  "s5.mp":"Más electrones d desapareados → enlace metálico más fuerte → punto de fusión más alto.",
  "q6":"En la industria, la cromita ({ore}, 224 g/mol) se transforma en {k} (294 g/mol). ¿Cuánto {k} se obtiene de {m} g de mineral?",
  "s6b":"{ore} → 2 {na} → {k}: 1 mol de mineral da 1 mol de {k}",
  "q7":"En la industria, {m} g de {o2} (87 g/mol) se transforman en {k} (158 g/mol), oxidando el manganato por electrólisis. ¿Cuánto {k} se forma?",
  "s7b":"{o2} → {m4} → {k}: 1 mol da 1 mol",
  "q8":"¿Cuál es el estado de oxidación del {m} en {f}?",
  "u.kj":"kJ/mol",
  "u.mol":"mol"
 },
 hi:{
   "sw.ex_gem":"माणिक को लाल रंग थोड़े से क्रोमियम से मिलता है।","sw.ex_steel":"इस्पात ज़्यादातर लोहा है।","sw.ex_lab":"कॉपर सल्फेट का विलयन चमकीला नीला होता है (स्कूल प्रयोगशाला, शिक्षक के साथ)।","sw.ex_exhaust":"कार के धुएँ को साफ़ करने वाले यंत्र निकल के परिवार की धातुएँ इस्तेमाल करते हैं।","sw.ex_cycle":"हल्के, मज़बूत साइकिल फ्रेम में टाइटेनियम लगता है।","sw.ex_tanning":"चर्मशोधन कारखाने क्रोमियम लवणों से चमड़ा बनाते हैं (कड़ी सुरक्षा: कुछ क्रोमियम यौगिक विषैले होते हैं)।","sw.ex_pinki":"हल्का गुलाबी परमैंगनेट घोल केवल बड़े बनाते हैं, ठीक वैसे जैसे पैकेट पर लिखा है।","sw.concMm":"{c} मिलीमोल प्रति लीटर","sw.concM":"{c} M (मोल प्रति लीटर)","sw.board":"बोर्ड पर: <b>{ion}</b> आयन ({el} जिसने {o} इलेक्ट्रॉन खो दिए हैं), {conc} पर घुले हुए।","sw.idea":"<b>संक्रमण धातुएँ</b> आवर्त सारणी के बीच वाले खंड में होती हैं। उनके बाहरी इलेक्ट्रॉन पाँच <b>d-खानों</b> (d-कक्षकों) में रहते हैं, जिनमें 10 तक आ सकते हैं। अगर खाने आधे-अधूरे भरे हों, तो इलेक्ट्रॉन प्रकाश का एक रंग सोखकर ऊपर कूद सकता है, इसलिए हमें बचे हुए रंग दिखते हैं।","sw.e1":"{El} के {g} बाहरी इलेक्ट्रॉन हैं; {o} खोने पर <b>{dn} d-इलेक्ट्रॉन</b> बचते हैं, और वह अयुग्मित है (खाने में अकेला, जिससे आयन थोड़ा चुंबकीय होता है)।","sw.eAll":"{El} के {g} बाहरी इलेक्ट्रॉन हैं; {o} खोने पर <b>{dn} d-इलेक्ट्रॉन</b> बचते हैं, सभी अयुग्मित (खाने में अकेले, जिससे आयन थोड़ा चुंबकीय होता है)।","sw.eSome":"{El} के {g} बाहरी इलेक्ट्रॉन हैं; {o} खोने पर <b>{dn} d-इलेक्ट्रॉन</b> बचते हैं, उनमें से {n} अयुग्मित (खाने में अकेले, जिससे आयन थोड़ा चुंबकीय होता है)।","sw.eNone":"{El} के {g} बाहरी इलेक्ट्रॉन हैं; {o} खोने पर <b>{dn} d-इलेक्ट्रॉन</b> बचते हैं, उनमें से कोई अयुग्मित नहीं, इसलिए आयन चुंबकीय नहीं है।","sw.colDark":"इसलिए यह {an} प्रकाश सोखता है और विलयन <b>{cn}</b> दिखता है। इस सांद्रता पर वह प्रकाश 1 cm से लगभग बिल्कुल नहीं निकलता, इसलिए यह गहरा और गाढ़ा दिखता है।","sw.colPale":"इसलिए यह {an} प्रकाश सोखता है और विलयन <b>{cn}</b> दिखता है। इस सांद्रता पर उस प्रकाश का {T}% 1 cm से निकल जाता है, इसलिए रंग बहुत हल्का है।","sw.colMid":"इसलिए यह {an} प्रकाश सोखता है और विलयन <b>{cn}</b> दिखता है। इस सांद्रता पर उस प्रकाश का {T}% 1 cm से निकल जाता है; ज़्यादा सांद्र विलयन गहरा दिखता है।","sw.c0":"कोई d-खाना भरा न होने से कोई छलाँग संभव नहीं, इसलिए विलयन <b>रंगहीन</b> है।","sw.c10":"सभी 10 d-खाने भरे होने से कोई छलाँग संभव नहीं, इसलिए विलयन <b>रंगहीन</b> है।","sw.trends":"प्रवृत्ति दृश्य: {sym} परमाणुओं का आकार {rad} pm है (पिकोमीटर: बहुत छोटे) और धातु {mp} °C पर पिघलती है। ज़्यादातर संक्रमण धातुएँ कठोर होती हैं और ऊँचे तापमान पर पिघलती हैं।","sw.factory":"कारखाना दृश्य: क्रोमियम अयस्क से नारंगी पोटैशियम डाइक्रोमेट बनता है, और मैंगनीज़ अयस्क से बैंगनी पोटैशियम परमैंगनेट। ये केवल उद्योग में बनते हैं।","sw.try":"करके देखो: दूसरा धातु आयन चुनो और विलयन का रंग बदलते देखो।",
  "name":"संक्रमण धातुएँ (d-खंड)",
  "fsub":"d = d-इलेक्ट्रॉन, g = समूह, x = ऑक्सीकरण अवस्था; 3d श्रेणी Sc → Zn; आयन बनते समय पहले 4s इलेक्ट्रॉन निकलते हैं; n = अयुग्मित इलेक्ट्रॉन; ε c l में l = 1 cm",
  "idea":"संक्रमण धातुएँ अपना 3d उपकोश भरती हैं। वे कई ऑक्सीकरण अवस्थाएँ दिखाती हैं, क्योंकि 4s और 3d इलेक्ट्रॉनों की ऊर्जा लगभग बराबर होती है। इनके आयन प्रायः रंगीन होते हैं: एक d-इलेक्ट्रॉन प्रकाश का एक रंग सोखकर ऊँचे d-स्तर पर कूदता है, और हमें बाकी रंग दिखता है। अयुग्मित d-इलेक्ट्रॉन इन्हें चुंबकीय बनाते हैं।",
  "p.ion":"पानी में धातु आयन","p.c":"सांद्रता",
  "ex.gem":"💎 रंगीन रत्न","ex.steel":"🏗️ स्टील में लोहा","ex.lab":"🧪 नीला कॉपर सल्फेट (प्रयोगशाला)","ex.exhaust":"🚗 कार के धुएँ में उत्प्रेरक",
  "v.ion":"आयन","v.ox":"ऑक्सीकरण अवस्था","v.atom":"परमाणु","v.cfg":"आयन","v.n":"अयुग्मित इलेक्ट्रॉन","v.col":"पानी में रंग","v.ab":"सोखा गया रंग","v.T":"पार जाने वाला प्रकाश",
  "t1":"{ion} यानी +{o} अवस्था में {el}। परमाणु ([Ar] {atom}) {o} इलेक्ट्रॉन खोता है, पहले 4s से, और बचता है [Ar] {cfg}।",
  "t2":"{d} d-इलेक्ट्रॉनों के साथ ({n} अयुग्मित, μ = {mu} BM) एक d-इलेक्ट्रॉन {ab} प्रकाश सोखकर ऊँचे d-स्तर पर कूद सकता है, इसलिए विलयन {col} दिखता है।",
  "t2z":"{d} d-इलेक्ट्रॉनों के साथ d-उपकोश खाली या पूरा भरा है: d–d छलाँग संभव नहीं, इसलिए विलयन रंगहीन है और μ = {mu} BM।",
  "t2c":"{c} M पर अवशोषकता A ≈ {A} है: उस प्रकाश का {T}% पार जाता है।",
  "t3":"पूछिए: Sc³⁺ (3d⁰) और Zn²⁺ (3d¹⁰) रंगहीन क्यों हैं, जबकि Cu²⁺ (3d⁹) नीला है? क्या Zn को संक्रमण तत्व मानना चाहिए?",
  "t4.gem":"रत्नों के रंग d-खंड आयनों की थोड़ी मात्रा से आते हैं: Al₂O₃ में Cr³⁺ माणिक को लाल बनाता है, और दूसरे क्रिस्टल में वही Cr³⁺ पन्ने को हरा बनाता है। आयन के आसपास क्या है, यही तय करता है कि वह कौन-सा प्रकाश सोखेगा।",
  "t4.steel":"स्टील थोड़े कार्बन वाला लोहा है; जंगरोधी स्टील में Cr और Ni भी मिलाते हैं। लोहा +2 और +3 दिखाता है, और जंग Fe₂O₃·xH₂O में Fe³⁺ है।",
  "t4.lab":"कॉपर सल्फेट के क्रिस्टल नीले होते हैं क्योंकि पानी के अणु Cu²⁺ को घेरते हैं। गरम करने पर पानी निकल जाता है और सफ़ेद चूर्ण बचता है। केवल विद्यालय की प्रयोगशाला में, शिक्षक के साथ।",
  "t4.exhaust":"कार के उत्प्रेरक परिवर्तक में Pt, Pd और Rh होते हैं, जो Fe, Co और Ni वाले स्तंभों की d-खंड धातुएँ हैं। इनकी सतह और बदलती ऑक्सीकरण अवस्थाएँ CO और NOₓ को CO₂ और N₂ में बदलने में मदद करती हैं।",
  "c.title":"3d श्रेणी: सामान्य ऑक्सीकरण अवस्थाएँ","c.unp":"अयुग्मित: {n}","c.ox":"ऑक्सीकरण अवस्था +{o}",
  "c.gem":"माणिक: Al₂O₃ में Cr³⁺","c.steel":"लोहा: Fe²⁺ और Fe³⁺","c.lab":"पानी के साथ Cu²⁺: नीला","c.exhaust":"Pt, Pd, Rh उत्प्रेरक",
  "el.sc":"स्कैंडियम","el.ti":"टाइटेनियम","el.v":"वैनेडियम","el.cr":"क्रोमियम","el.mn":"मैंगनीज़","el.fe":"लोहा","el.co":"कोबाल्ट","el.ni":"निकेल","el.cu":"ताँबा","el.zn":"जस्ता",
  "col.none":"रंगहीन","col.purple":"बैंगनी","col.violet":"जामुनी","col.green":"हरा","col.pink":"गुलाबी","col.yellow":"पीला","col.blue":"नीला","col.red":"लाल","col.orange":"नारंगी",
  "q1":"बोर्ड पर: {c} M पर {ion} ({el})। इसके d-इलेक्ट्रॉन, अयुग्मित इलेक्ट्रॉन, चुंबकीय आघूर्ण और अवशोषकता ज्ञात कीजिए (ε ≈ {eps}, l = 1 cm)।",
  "s1a":"{ion} {o} इलेक्ट्रॉन खोता है, पहले 4s से: [Ar] {atom} → [Ar] {cfg}",
  "q2":"{ion} में कितने d-इलेक्ट्रॉन हैं, और क्या उसका विलयन रंगीन है?",
  "s2a":"{el} समूह {g} में है","s2y":"आंशिक भरा d-उपकोश: d–d छलाँग प्रकाश सोखती है, इसलिए रंगीन","s2n":"खाली या पूरा भरा d-उपकोश: d–d छलाँग नहीं, इसलिए रंगहीन",
  "a2":"{cfg}: {c}",
  "q3":"एक आयन का चुंबकीय आघूर्ण {mu} BM है। उसमें कितने अयुग्मित इलेक्ट्रॉन हैं?",
  "a3":"{n} अयुग्मित इलेक्ट्रॉन",
  "q4":"एक रंगीन विलयन का ε = {eps} (1 cm सेल में) और अवशोषकता {A} है। उसकी सांद्रता क्या है?",
  "p.vw":"दृश्य",
  "vw.1":"प्रवृत्तियाँ",
  "vw.2":"K₂Cr₂O₇ और K⁠Mn⁠O₄",
  "ex.cycle":"🚲 टाइटेनियम साइकिल फ्रेम",
  "ex.tanning":"🏭 चमड़ा कमाना (क्रोमियम लवण)",
  "ex.pinki":"🥬 पोटैशियम परमैंगनेट से धोना (सामान्य)",
  "t4.cycle":"हल्के और मज़बूत साइकिल फ्रेम में टाइटेनियम और क्रोम-मॉली इस्पात लगता है: संक्रमण धातुएँ कठोर होती हैं, ऊँचे ताप पर पिघलती हैं और मिश्रधातु बनाती हैं, क्योंकि उनके d-इलेक्ट्रॉन धात्विक आबंध में भाग लेते हैं।",
  "t4.tanning":"चर्मशोधन कारखाने सोडियम डाइक्रोमेट से बने क्रोमियम(Ⅲ) लवणों से खाल को चमड़ा बनाते हैं। क्रोमियम(Ⅵ) यौगिक विषैले हैं, इसलिए यह कारखानों में कड़े सुरक्षा नियमों और अपशिष्ट उपचार के साथ होता है।",
  "t4.pinki":"ढेर सारे पानी में पोटैशियम परमैंगनेट के कुछ क्रिस्टल हल्का गुलाबी घोल बनाते हैं, जिससे सब्ज़ियाँ या कुएँ धोए जाते हैं। इसे वयस्क ही, पैकेट पर लिखी मात्रा में बनाते हैं और कभी दूसरे रसायनों में नहीं मिलाते। केवल सामान्य जानकारी।",
  "c.cycle":"Ti: हल्का, मज़बूत, ऊँचा गलनांक",
  "c.tanning":"Cr³⁺ लवण चमड़ा कमाते हैं",
  "c.pinki":"Mn⁠O₄⁻: बैंगनी (+7)",
  "v.r":"धात्विक त्रिज्या",
  "v.mp":"गलनांक",
  "t5r":"{el}: धात्विक त्रिज्या {r} pm, I⁠E₁ = {ie} kJ/मोल, गलनांक {mp} °C। 3d श्रेणी में त्रिज्या पहले घटती है, फिर लगभग स्थिर रहती है: हर नया इलेक्ट्रॉन भीतरी 3d कोश में जाता है, जो बढ़ते नाभिकीय आवेश को परिरक्षित करता है।",
  "t6r":"श्रेणी में आयनन एन्थैल्पी धीरे-धीरे ही बढ़ती है। गलनांक बीच में (V, Cr) सबसे ऊँचे हैं, जहाँ कई अयुग्मित d-इलेक्ट्रॉन धात्विक आबंध में भाग लेते हैं; Mn (3d⁵) पर गिरावट है और Zn (3d¹⁰) सबसे कम ताप पर पिघलता है। पूछिए: Cu और Zn की त्रिज्या फिर क्यों बढ़ती है?",
  "t7cat":"और सामान्य गुण: संक्रमण धातुएँ और उनके यौगिक अच्छे उत्प्रेरक हैं (हाबर प्रक्रम में Fe, संपर्क प्रक्रम में V₂O₅, तेलों के हाइड्रोजनीकरण में Ni), क्योंकि वे ऑक्सीकरण अवस्था बदलते हैं और अणुओं को सतह पर रोकते हैं। वे संकुल, अंतराकाशी यौगिक (धातु जालक में छोटे C, H, N परमाणु, जैसे इस्पात में) और मिश्रधातु भी बनाते हैं।",
  "t5k":"पोटैशियम डाइक्रोमेट: {cr}। क्रोमाइट को वायु में सोडियम कार्बोनेट के साथ भूना जाता है, पीले क्रोमेट को अम्लीय करके नारंगी डाइक्रोमेट बनता है, और K⁠Cl से Na⁺ की जगह K⁺ आता है। पोटैशियम परमैंगनेट: {mn}। Mn⁠O₂ को वायु में K⁠O⁠H के साथ गलाने पर हरा मैंगनेट बनता है, जो ऑक्सीकृत होकर बैंगनी परमैंगनेट बनता है।",
  "t6k":"p⁠H के साथ क्रोमेट और डाइक्रोमेट एक-दूसरे में बदलते हैं: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (पीला ⇌ नारंगी)। अम्ल में दोनों प्रबल ऑक्सीकारक हैं: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O और Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O।",
  "t7k":"परमैंगनेट (Mn +7, 3d⁰) में d-इलेक्ट्रॉन नहीं, फिर भी बैंगनी है: इसका रंग आवेश स्थानांतरण से है, d–d संक्रमण से नहीं। दोनों यौगिक उद्योग में बनते हैं और शिक्षक इन्हें अनुमापक के रूप में उपयोग करते हैं; विद्यार्थी ठोस को न छूते हैं, न दूसरे रसायनों में मिलाते हैं।",
  "c.r":"त्रिज्या",
  "c.mp":"गलनांक",
  "c.crstep":"क्रोमाइट + Na₂C⁠O₃, वायु → अम्ल → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, वायु → ऑक्सीकरण → K⁠Mn⁠O₄",
  "c.ind":"उद्योग में बनते हैं: प्रवाह चित्र",
  "q5.r":"किसकी धात्विक त्रिज्या बड़ी है: {a} या {b}?",
  "q5.ie":"किसकी प्रथम आयनन एन्थैल्पी अधिक है: {a} या {b}?",
  "q5.mp":"किसका गलनांक अधिक है: {a} या {b}?",
  "s5.r":"श्रेणी में त्रिज्या घटती है, फिर लगभग स्थिर हो जाती है (3d इलेक्ट्रॉन नाभिक को परिरक्षित करते हैं)।",
  "s5.ie":"नाभिकीय आवेश बढ़ने से I⁠E₁ धीरे बढ़ती है; Zn (3d¹⁰ 4s²) सबसे अधिक है।",
  "s5.mp":"अधिक अयुग्मित d-इलेक्ट्रॉन → प्रबल धात्विक आबंध → ऊँचा गलनांक।",
  "q6":"उद्योग में क्रोमाइट अयस्क ({ore}, 224 g/मोल) से {k} (294 g/मोल) बनाया जाता है। {m} g अयस्क से कितना {k} मिलेगा?",
  "s6b":"{ore} → 2 {na} → {k}: 1 मोल अयस्क से 1 मोल {k}",
  "q7":"उद्योग में {m} g {o2} (87 g/मोल) से {k} (158 g/मोल) बनता है, मैंगनेट को विद्युत-अपघटन से ऑक्सीकृत करके। कितना {k} बनेगा?",
  "s7b":"{o2} → {m4} → {k}: 1 मोल से 1 मोल",
  "q8":"{f} में {m} की ऑक्सीकरण अवस्था क्या है?",
  "u.kj":"kJ/मोल",
  "u.mol":"मोल"
 },
 te:{
   "sw.ex_gem":"కెంపులకు ఎరుపు రంగు కొద్దిగా ఉన్న క్రోమియం వల్ల వస్తుంది.","sw.ex_steel":"ఉక్కు ఎక్కువగా ఇనుమే.","sw.ex_lab":"కాపర్ సల్ఫేట్ ద్రావణం ప్రకాశవంతమైన నీలం (పాఠశాల ప్రయోగశాల, ఉపాధ్యాయుడితో).","sw.ex_exhaust":"కారు పొగ శుద్ధి పరికరాలు నికెల్ కుటుంబానికి చెందిన లోహాలను వాడతాయి.","sw.ex_cycle":"తేలికైన, బలమైన సైకిల్ చట్రాలకు టైటానియం వాడతారు.","sw.ex_tanning":"చర్మశుద్ధి కర్మాగారాలు క్రోమియం లవణాలతో తోలు తయారు చేస్తాయి (కఠిన భద్రత: కొన్ని క్రోమియం సమ్మేళనాలు విషపూరితం).","sw.ex_pinki":"లేత గులాబీ పర్మాంగనేట్ ద్రావణాన్ని పెద్దలే, ప్యాకెట్‌పై చెప్పినట్టే తయారు చేస్తారు.","sw.concMm":"లీటరుకు {c} మిల్లీమోల్‌లు","sw.concM":"{c} M (లీటరుకు మోల్‌లు)","sw.board":"బోర్డుపై: <b>{ion}</b> అయాన్‌లు ({o} ఎలక్ట్రాన్‌లు కోల్పోయిన {el}), గాఢత {conc}.","sw.idea":"<b>పరివర్తన లోహాలు</b> ఆవర్తన పట్టిక మధ్య భాగంలో ఉంటాయి. వాటి బయటి ఎలక్ట్రాన్‌లు ఐదు <b>d-గదుల్లో</b> (d-కక్ష్యల్లో) ఉంటాయి, వాటిలో 10 వరకు పడతాయి. గదులు కొంతవరకే నిండితే, ఒక ఎలక్ట్రాన్ కాంతిలోని ఒక రంగును పీల్చుకుని పైకి దూకగలదు, కాబట్టి మిగిలిన రంగులు మనకు కనిపిస్తాయి.","sw.e1":"{El} కు {g} బయటి ఎలక్ట్రాన్‌లు ఉన్నాయి; {o} కోల్పోతే <b>{dn} d-ఎలక్ట్రాన్</b> మిగులుతాయి, అది జత లేనిది (గదిలో ఒంటరిగా, దీంతో అయాన్ కొద్దిగా అయస్కాంతంలా ఉంటుంది).","sw.eAll":"{El} కు {g} బయటి ఎలక్ట్రాన్‌లు ఉన్నాయి; {o} కోల్పోతే <b>{dn} d-ఎలక్ట్రాన్‌లు</b> మిగులుతాయి, అన్నీ జత లేనివి (గదిలో ఒంటరిగా, దీంతో అయాన్ కొద్దిగా అయస్కాంతంలా ఉంటుంది).","sw.eSome":"{El} కు {g} బయటి ఎలక్ట్రాన్‌లు ఉన్నాయి; {o} కోల్పోతే <b>{dn} d-ఎలక్ట్రాన్‌లు</b> మిగులుతాయి, వాటిలో {n} జత లేనివి (గదిలో ఒంటరిగా, దీంతో అయాన్ కొద్దిగా అయస్కాంతంలా ఉంటుంది).","sw.eNone":"{El} కు {g} బయటి ఎలక్ట్రాన్‌లు ఉన్నాయి; {o} కోల్పోతే <b>{dn} d-ఎలక్ట్రాన్‌లు</b> మిగులుతాయి, వాటిలో ఏదీ జత లేనిది కాదు, కాబట్టి అయాన్ అయస్కాంతం కాదు.","sw.colDark":"కాబట్టి ఇది {an} కాంతిని పీల్చుకుంటుంది, ద్రావణం <b>{cn}</b> గా కనిపిస్తుంది. ఈ గాఢత వద్ద ఆ కాంతి 1 cm గుండా దాదాపు అస్సలు వెళ్లదు, కాబట్టి ఇది ముదురుగా కనిపిస్తుంది.","sw.colPale":"కాబట్టి ఇది {an} కాంతిని పీల్చుకుంటుంది, ద్రావణం <b>{cn}</b> గా కనిపిస్తుంది. ఈ గాఢత వద్ద ఆ కాంతిలో {T}% 1 cm గుండా వెళ్తుంది, కాబట్టి రంగు చాలా లేతగా ఉంటుంది.","sw.colMid":"కాబట్టి ఇది {an} కాంతిని పీల్చుకుంటుంది, ద్రావణం <b>{cn}</b> గా కనిపిస్తుంది. ఈ గాఢత వద్ద ఆ కాంతిలో {T}% 1 cm గుండా వెళ్తుంది; ఎక్కువ గాఢమైన ద్రావణం ముదురుగా కనిపిస్తుంది.","sw.c0":"ఏ d-గదీ నిండనందున దూకడం సాధ్యం కాదు, కాబట్టి ద్రావణం <b>రంగులేనిది</b>.","sw.c10":"మొత్తం 10 d-గదులు నిండినందున దూకడం సాధ్యం కాదు, కాబట్టి ద్రావణం <b>రంగులేనిది</b>.","sw.trends":"ధోరణుల దృశ్యం: {sym} పరమాణువుల పరిమాణం {rad} pm (పికోమీటర్లు: చాలా చిన్నవి), లోహం {mp} °C వద్ద కరుగుతుంది. చాలా పరివర్తన లోహాలు గట్టివి, ఎక్కువ ద్రవీభవన స్థానాలు ఉంటాయి.","sw.factory":"కర్మాగార దృశ్యం: క్రోమియం ఖనిజం నుంచి నారింజ రంగు పొటాషియం డైక్రోమేట్, మాంగనీస్ ఖనిజం నుంచి ఊదా రంగు పొటాషియం పర్మాంగనేట్ తయారవుతాయి. ఇవి పరిశ్రమలో మాత్రమే తయారవుతాయి.","sw.try":"ప్రయత్నించు: వేరే లోహ అయాన్‌ను ఎంచుకుని ద్రావణం రంగు మారడం చూడు.",
  "name":"పరివర్తన లోహాలు (d-బ్లాక్)",
  "fsub":"d = d-ఎలక్ట్రాన్లు, g = సమూహం, x = ఆక్సీకరణ స్థితి; 3d శ్రేణి Sc → Zn; అయాన్‌లో ముందుగా 4s ఎలక్ట్రాన్లు వెళ్తాయి; n = జతకాని ఎలక్ట్రాన్లు; ε c l లో l = 1 cm",
  "idea":"పరివర్తన లోహాలు తమ 3d ఉపకర్పరాన్ని నింపుతాయి. 4s, 3d ఎలక్ట్రాన్ల శక్తులు దాదాపు సమానం కాబట్టి అవి అనేక ఆక్సీకరణ స్థితులు చూపుతాయి. వాటి అయాన్లు తరచుగా రంగులో ఉంటాయి: ఒక d-ఎలక్ట్రాన్ కాంతిలో ఒక రంగును శోషించి పై d-స్థాయికి దూకుతుంది, మిగిలిన రంగు మనకు కనిపిస్తుంది. జతకాని d-ఎలక్ట్రాన్లు వాటిని అయస్కాంతంగా చేస్తాయి.",
  "p.ion":"నీటిలో లోహ అయాన్","p.c":"గాఢత",
  "ex.gem":"💎 రంగుల రత్నాలు","ex.steel":"🏗️ ఉక్కులో ఇనుము","ex.lab":"🧪 నీలి కాపర్ సల్ఫేట్ (ప్రయోగశాల)","ex.exhaust":"🚗 కారు పొగలో ఉత్ప్రేరకాలు",
  "v.ion":"అయాన్","v.ox":"ఆక్సీకరణ స్థితి","v.atom":"పరమాణువు","v.cfg":"అయాన్","v.n":"జతకాని ఎలక్ట్రాన్లు","v.col":"నీటిలో రంగు","v.ab":"శోషించిన రంగు","v.T":"దాటే కాంతి",
  "t1":"{ion} అంటే +{o} స్థితిలో {el}. పరమాణువు ([Ar] {atom}) {o} ఎలక్ట్రాన్లు కోల్పోతుంది, ముందుగా 4s నుండి, మిగిలేది [Ar] {cfg}.",
  "t2":"{d} d-ఎలక్ట్రాన్లతో ({n} జతకానివి, μ = {mu} BM) ఒక d-ఎలక్ట్రాన్ {ab} కాంతిని శోషించి పై d-స్థాయికి దూకగలదు, కాబట్టి ద్రావణం {col} గా కనిపిస్తుంది.",
  "t2z":"{d} d-ఎలక్ట్రాన్లతో d-ఉపకర్పరం ఖాళీగా లేదా పూర్తిగా నిండి ఉంది: d–d దూకుడు సాధ్యం కాదు, కాబట్టి ద్రావణం రంగులేనిది, μ = {mu} BM.",
  "t2c":"{c} M వద్ద శోషణ A ≈ {A}: ఆ కాంతిలో {T}% దాటుతుంది.",
  "t3":"అడగండి: Sc³⁺ (3d⁰), Zn²⁺ (3d¹⁰) రంగులేనివి ఎందుకు, Cu²⁺ (3d⁹) నీలం ఎందుకు? Zn ను పరివర్తన మూలకంగా లెక్కించాలా?",
  "t4.gem":"రత్నాల రంగులు d-బ్లాక్ అయాన్ల చిన్న మొత్తాల నుండి వస్తాయి: Al₂O₃ లో Cr³⁺ కెంపును ఎరుపుగా, మరో స్ఫటికంలో అదే Cr³⁺ పచ్చను ఆకుపచ్చగా చేస్తుంది. అయాన్ చుట్టూ ఉన్నదే అది ఏ కాంతిని శోషిస్తుందో నిర్ణయిస్తుంది.",
  "t4.steel":"ఉక్కు అంటే కొంచెం కార్బన్ ఉన్న ఇనుము; తుప్పుపట్టని ఉక్కులో Cr, Ni కూడా కలుపుతారు. ఇనుము +2, +3 చూపుతుంది; తుప్పు అంటే Fe₂O₃·xH₂O లోని Fe³⁺.",
  "t4.lab":"నీటి అణువులు Cu²⁺ చుట్టూ ఉండటం వల్ల కాపర్ సల్ఫేట్ స్ఫటికాలు నీలంగా ఉంటాయి. వేడి చేస్తే నీరు పోయి తెల్లని పొడి మిగులుతుంది. పాఠశాల ప్రయోగశాలలో మాత్రమే, ఉపాధ్యాయుని సమక్షంలో.",
  "t4.exhaust":"కారు ఉత్ప్రేరక పరివర్తకాలలో Pt, Pd, Rh ఉంటాయి; ఇవి Fe, Co, Ni ఉన్న నిలువు వరుసల d-బ్లాక్ లోహాలు. వాటి ఉపరితలం, మారే ఆక్సీకరణ స్థితులు CO, NOₓ లను CO₂, N₂ గా మార్చడంలో సహాయపడతాయి.",
  "c.title":"3d శ్రేణి: సాధారణ ఆక్సీకరణ స్థితులు","c.unp":"జతకానివి: {n}","c.ox":"ఆక్సీకరణ స్థితి +{o}",
  "c.gem":"కెంపు: Al₂O₃ లో Cr³⁺","c.steel":"ఇనుము: Fe²⁺, Fe³⁺","c.lab":"నీటితో Cu²⁺: నీలం","c.exhaust":"Pt, Pd, Rh ఉత్ప్రేరకం",
  "el.sc":"స్కాండియం","el.ti":"టైటానియం","el.v":"వెనేడియం","el.cr":"క్రోమియం","el.mn":"మాంగనీస్","el.fe":"ఇనుము","el.co":"కోబాల్ట్","el.ni":"నికెల్","el.cu":"రాగి","el.zn":"జింక్",
  "col.none":"రంగులేని","col.purple":"ఊదా","col.violet":"వంకాయ రంగు","col.green":"ఆకుపచ్చ","col.pink":"గులాబీ","col.yellow":"పసుపు","col.blue":"నీలం","col.red":"ఎరుపు","col.orange":"నారింజ",
  "q1":"బోర్డుపై: {c} M వద్ద {ion} ({el}). దాని d-ఎలక్ట్రాన్లు, జతకాని ఎలక్ట్రాన్లు, అయస్కాంత భ్రామకం, శోషణ కనుగొనండి (ε ≈ {eps}, l = 1 cm).",
  "s1a":"{ion} {o} ఎలక్ట్రాన్లు కోల్పోతుంది, ముందుగా 4s నుండి: [Ar] {atom} → [Ar] {cfg}",
  "q2":"{ion} లో ఎన్ని d-ఎలక్ట్రాన్లు ఉన్నాయి, దాని ద్రావణం రంగులో ఉంటుందా?",
  "s2a":"{el} సమూహం {g} లో ఉంది","s2y":"పాక్షికంగా నిండిన d-ఉపకర్పరం: d–d దూకుడు కాంతిని శోషిస్తుంది, కాబట్టి రంగు ఉంటుంది","s2n":"ఖాళీ లేదా నిండిన d-ఉపకర్పరం: d–d దూకుడు లేదు, కాబట్టి రంగులేనిది",
  "a2":"{cfg}: {c}",
  "q3":"ఒక అయాన్ అయస్కాంత భ్రామకం {mu} BM. దానిలో ఎన్ని జతకాని ఎలక్ట్రాన్లు ఉన్నాయి?",
  "a3":"{n} జతకాని ఎలక్ట్రాన్(లు)",
  "q4":"ఒక రంగు ద్రావణానికి ε = {eps} (1 cm గదిలో), శోషణ {A}. దాని గాఢత ఎంత?",
  "p.vw":"దృశ్యం",
  "vw.1":"ధోరణులు",
  "vw.2":"K₂Cr₂O₇, K⁠Mn⁠O₄",
  "ex.cycle":"🚲 టైటానియం సైకిల్ ఫ్రేమ్",
  "ex.tanning":"🏭 తోళ్ల పరిశ్రమ (క్రోమియం లవణాలు)",
  "ex.pinki":"🥬 పొటాషియం పర్మాంగనేట్ కడుగు (సాధారణ)",
  "t4.cycle":"తేలికైన, బలమైన సైకిల్ ఫ్రేమ్‌లలో టైటానియం, క్రోమ్-మాలీ ఉక్కు వాడతారు: పరివర్తన లోహాలు గట్టివి, అధిక ఉష్ణోగ్రత వద్ద కరుగుతాయి, మిశ్రమ లోహాలు ఏర్పరుస్తాయి; వాటి d-ఎలక్ట్రాన్లు లోహ బంధంలో పాల్గొంటాయి.",
  "t4.tanning":"తోళ్ల కర్మాగారాలు సోడియం డైక్రోమేట్ నుండి చేసిన క్రోమియం(Ⅲ) లవణాలతో చర్మాలను తోలుగా మారుస్తాయి. క్రోమియం(Ⅵ) సమ్మేళనాలు విషపూరితం, కాబట్టి ఇది కర్మాగారాల్లో కఠిన భద్రతా నియమాలు, వ్యర్థ శుద్ధితో జరుగుతుంది.",
  "t4.pinki":"చాలా నీటిలో కొన్ని పొటాషియం పర్మాంగనేట్ స్ఫటికాలు లేత గులాబీ ద్రావణం ఇస్తాయి; దీంతో కూరగాయలు లేదా బావులు కడుగుతారు. పెద్దలే, ప్యాకెట్‌పై ఉన్న మోతాదులోనే తయారు చేస్తారు; ఇతర రసాయనాలతో ఎప్పుడూ కలపరు. సాధారణ సమాచారం మాత్రమే.",
  "c.cycle":"Ti: తేలిక, బలం, అధిక ద్రవీభవనం",
  "c.tanning":"Cr³⁺ లవణాలు తోలును శుద్ధి చేస్తాయి",
  "c.pinki":"Mn⁠O₄⁻: ఊదా (+7)",
  "v.r":"లోహ వ్యాసార్థం",
  "v.mp":"ద్రవీభవన స్థానం",
  "t5r":"{el}: లోహ వ్యాసార్థం {r} pm, I⁠E₁ = {ie} kJ/మోల్, ద్రవీభవన స్థానం {mp} °C. 3d శ్రేణిలో వ్యాసార్థం మొదట తగ్గి, తర్వాత దాదాపు స్థిరంగా ఉంటుంది: ప్రతి కొత్త ఎలక్ట్రాన్ లోపలి 3d కక్ష్యలోకి వెళ్లి, పెరిగే కేంద్రక ఆవేశాన్ని పరిరక్షిస్తుంది.",
  "t6r":"శ్రేణిలో అయనీకరణ ఎంథాల్పీలు నెమ్మదిగానే పెరుగుతాయి. ద్రవీభవన స్థానాలు మధ్యలో (V, Cr) అత్యధికం; అక్కడ ఎక్కువ జతకాని d-ఎలక్ట్రాన్లు లోహ బంధంలో పాల్గొంటాయి; Mn (3d⁵) వద్ద తగ్గుదల, Zn (3d¹⁰) అతి తక్కువ. అడగండి: Cu, Zn వ్యాసార్థం మళ్లీ ఎందుకు పెరుగుతుంది?",
  "t7cat":"మరిన్ని సాధారణ ధర్మాలు: పరివర్తన లోహాలు, వాటి సమ్మేళనాలు మంచి ఉత్ప్రేరకాలు (హేబర్ పద్ధతిలో Fe, స్పర్శ పద్ధతిలో V₂O₅, నూనెల హైడ్రోజనీకరణలో Ni); అవి ఆక్సీకరణ స్థితి మార్చుకుని, అణువులను ఉపరితలంపై పట్టుకుంటాయి. అవి సంక్లిష్టాలు, అంతరాళ సమ్మేళనాలు (లోహ జాలకంలో చిన్న C, H, N పరమాణువులు, ఉక్కులాగా), మిశ్రమ లోహాలు కూడా ఏర్పరుస్తాయి.",
  "t5k":"పొటాషియం డైక్రోమేట్: {cr}. క్రోమైట్‌ను గాలిలో సోడియం కార్బొనేట్‌తో భర్జనం చేస్తారు, పసుపు క్రోమేట్‌ను ఆమ్లీకరిస్తే నారింజ డైక్రోమేట్, తర్వాత K⁠Cl తో Na⁺ బదులు K⁺. పొటాషియం పర్మాంగనేట్: {mn}. Mn⁠O₂ ను గాలిలో K⁠O⁠H తో కరిగిస్తే ఆకుపచ్చ మాంగనేట్, దాన్ని ఆక్సీకరిస్తే ఊదా పర్మాంగనేట్.",
  "t6k":"p⁠H తో క్రోమేట్, డైక్రోమేట్ ఒకదానికొకటి మారతాయి: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (పసుపు ⇌ నారింజ). ఆమ్లంలో రెండూ బలమైన ఆక్సీకారకాలు: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
  "t7k":"పర్మాంగనేట్ (Mn +7, 3d⁰) కు d-ఎలక్ట్రాన్లు లేకపోయినా ఊదా రంగు: దాని రంగు ఆవేశ బదిలీ వల్ల, d–d దూకుడు వల్ల కాదు. రెండు సమ్మేళనాలు పరిశ్రమలో తయారవుతాయి, ఉపాధ్యాయులు టైట్రెంట్లుగా వాడతారు; విద్యార్థులు ఘనపదార్థాలను తాకరు, ఇతర రసాయనాలతో కలపరు.",
  "c.r":"వ్యాసార్థం",
  "c.mp":"ద్రవీభవన స్థానం",
  "c.crstep":"క్రోమైట్ + Na₂C⁠O₃, గాలి → ఆమ్లం → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, గాలి → ఆక్సీకరణ → K⁠Mn⁠O₄",
  "c.ind":"పరిశ్రమలో తయారీ: ప్రవాహ చిత్రం",
  "q5.r":"దేని లోహ వ్యాసార్థం ఎక్కువ: {a} లేదా {b}?",
  "q5.ie":"దేని మొదటి అయనీకరణ ఎంథాల్పీ ఎక్కువ: {a} లేదా {b}?",
  "q5.mp":"దేని ద్రవీభవన స్థానం ఎక్కువ: {a} లేదా {b}?",
  "s5.r":"శ్రేణిలో వ్యాసార్థం తగ్గి, తర్వాత స్థిరమవుతుంది (3d ఎలక్ట్రాన్లు కేంద్రకాన్ని పరిరక్షిస్తాయి).",
  "s5.ie":"కేంద్రక ఆవేశం పెరిగే కొద్దీ I⁠E₁ నెమ్మదిగా పెరుగుతుంది; Zn (3d¹⁰ 4s²) అత్యధికం.",
  "s5.mp":"ఎక్కువ జతకాని d-ఎలక్ట్రాన్లు → బలమైన లోహ బంధం → అధిక ద్రవీభవన స్థానం.",
  "q6":"పరిశ్రమలో క్రోమైట్ ధాతువు ({ore}, 224 g/మోల్) ను {k} (294 g/మోల్) గా మారుస్తారు. {m} g ధాతువు నుండి ఎంత {k} వస్తుంది?",
  "s6b":"{ore} → 2 {na} → {k}: 1 మోల్ ధాతువు నుండి 1 మోల్ {k}",
  "q7":"పరిశ్రమలో {m} g {o2} (87 g/మోల్) ను {k} (158 g/మోల్) గా మారుస్తారు; మాంగనేట్‌ను విద్యుద్విశ్లేషణతో ఆక్సీకరిస్తారు. ఎంత {k} ఏర్పడుతుంది?",
  "s7b":"{o2} → {m4} → {k}: 1 మోల్ నుండి 1 మోల్",
  "q8":"{f} లో {m} ఆక్సీకరణ స్థితి ఎంత?",
  "u.kj":"kJ/మోల్",
  "u.mol":"మోల్"
 },
 ta:{
   "sw.ex_gem":"மாணிக்கங்களுக்குச் சிவப்பு நிறம் சிறிதளவு குரோமியத்தால் வருகிறது.","sw.ex_steel":"எஃகு பெரும்பாலும் இரும்புதான்.","sw.ex_lab":"காப்பர் சல்பேட் கரைசல் பளிச்சென்ற நீலம் (பள்ளி ஆய்வகம், ஆசிரியருடன்).","sw.ex_exhaust":"கார் புகை சுத்திகரிப்பான்கள் நிக்கலின் அதே குடும்ப உலோகங்களைப் பயன்படுத்துகின்றன.","sw.ex_cycle":"இலகுவான, வலுவான மிதிவண்டிச் சட்டங்களில் டைட்டானியம் பயன்படுகிறது.","sw.ex_tanning":"தோல் பதனிடும் ஆலைகள் குரோமிய உப்புகளால் தோல் செய்கின்றன (கடுமையான பாதுகாப்பு: சில குரோமியச் சேர்மங்கள் நச்சுத்தன்மை கொண்டவை).","sw.ex_pinki":"வெளிர் இளஞ்சிவப்பு பெர்மாங்கனேட் கரைசலைப் பெரியவர்களே, பொதியில் சொன்னபடி மட்டுமே தயாரிக்கிறார்கள்.","sw.concMm":"லிட்டருக்கு {c} மில்லிமோல்","sw.concM":"{c} M (லிட்டருக்கு மோல்)","sw.board":"பலகையில்: <b>{ion}</b> அயனிகள் ({o} எலக்ட்ரான்களை இழந்த {el}), செறிவு {conc}.","sw.idea":"<b>இடைநிலை உலோகங்கள்</b> தனிம அட்டவணையின் நடுப் பகுதியில் உள்ளன. அவற்றின் வெளி எலக்ட்ரான்கள் ஐந்து <b>d-அறைகளில்</b> (d-ஆர்பிட்டால்கள்) உள்ளன, அவற்றில் 10 வரை இருக்கலாம். அறைகள் பகுதியாக நிரம்பியிருந்தால், ஒரு எலக்ட்ரான் ஒளியின் ஒரு நிறத்தை உறிஞ்சி மேலே தாவ முடியும், எனவே மீதமுள்ள நிறங்கள் நமக்குத் தெரிகின்றன.","sw.e1":"{El} க்கு {g} வெளி எலக்ட்ரான்கள் உள்ளன; {o} ஐ இழந்தால் <b>{dn} d-எலக்ட்ரான்</b> மீதம், அது இணையற்றது (அறையில் தனியாக, இதனால் அயனி சற்றுக் காந்தத்தன்மை பெறுகிறது).","sw.eAll":"{El} க்கு {g} வெளி எலக்ட்ரான்கள் உள்ளன; {o} ஐ இழந்தால் <b>{dn} d-எலக்ட்ரான்கள்</b> மீதம், அனைத்தும் இணையற்றவை (அறையில் தனியாக, இதனால் அயனி சற்றுக் காந்தத்தன்மை பெறுகிறது).","sw.eSome":"{El} க்கு {g} வெளி எலக்ட்ரான்கள் உள்ளன; {o} ஐ இழந்தால் <b>{dn} d-எலக்ட்ரான்கள்</b> மீதம், அவற்றில் {n} இணையற்றவை (அறையில் தனியாக, இதனால் அயனி சற்றுக் காந்தத்தன்மை பெறுகிறது).","sw.eNone":"{El} க்கு {g} வெளி எலக்ட்ரான்கள் உள்ளன; {o} ஐ இழந்தால் <b>{dn} d-எலக்ட்ரான்கள்</b> மீதம், அவற்றில் எதுவும் இணையற்றது அல்ல, எனவே அயனி காந்தத்தன்மை அற்றது.","sw.colDark":"எனவே இது {an} ஒளியை உறிஞ்சுகிறது, கரைசல் <b>{cn}</b> ஆகத் தெரிகிறது. இந்தச் செறிவில் அந்த ஒளி 1 cm வழியே கிட்டத்தட்டச் செல்வதே இல்லை, எனவே இது அடர்த்தியாகத் தெரிகிறது.","sw.colPale":"எனவே இது {an} ஒளியை உறிஞ்சுகிறது, கரைசல் <b>{cn}</b> ஆகத் தெரிகிறது. இந்தச் செறிவில் அந்த ஒளியில் {T}% 1 cm வழியே செல்கிறது, எனவே நிறம் மிக வெளிர்.","sw.colMid":"எனவே இது {an} ஒளியை உறிஞ்சுகிறது, கரைசல் <b>{cn}</b> ஆகத் தெரிகிறது. இந்தச் செறிவில் அந்த ஒளியில் {T}% 1 cm வழியே செல்கிறது; அதிகச் செறிவுள்ள கரைசல் அடர்த்தியாகத் தெரியும்.","sw.c0":"எந்த d-அறையும் நிரம்பாததால் தாவல் சாத்தியமில்லை, எனவே கரைசல் <b>நிறமற்றது</b>.","sw.c10":"எல்லா 10 d-அறைகளும் நிரம்பியதால் தாவல் சாத்தியமில்லை, எனவே கரைசல் <b>நிறமற்றது</b>.","sw.trends":"போக்குக் காட்சி: {sym} அணுக்களின் அளவு {rad} pm (பிகோமீட்டர்: மிகச் சிறியவை), உலோகம் {mp} °C இல் உருகுகிறது. பெரும்பாலான இடைநிலை உலோகங்கள் கடினமானவை, உயர் உருகுநிலை கொண்டவை.","sw.factory":"தொழிற்சாலைக் காட்சி: குரோமியத் தாது ஆரஞ்சு பொட்டாசியம் டைகுரோமேட்டாகவும், மாங்கனீசு தாது ஊதா பொட்டாசியம் பெர்மாங்கனேட்டாகவும் மாற்றப்படுகின்றன. இவை தொழிற்சாலைகளில் மட்டுமே செய்யப்படுகின்றன.","sw.try":"செய்து பார்: வேறு உலோக அயனியைத் தேர்ந்தெடுத்து கரைசலின் நிறம் மாறுவதைப் பார்.",
  "name":"இடைநிலை உலோகங்கள் (d-தொகுதி)",
  "fsub":"d = d-எலக்ட்ரான்கள், g = தொகுதி, x = ஆக்சிஜனேற்ற நிலை; 3d வரிசை Sc → Zn; அயனியாகும்போது முதலில் 4s எலக்ட்ரான்கள் வெளியேறும்; n = இணையாகாத எலக்ட்ரான்கள்; ε c l இல் l = 1 cm",
  "idea":"இடைநிலை உலோகங்கள் தங்கள் 3d துணைக்கூட்டை நிரப்புகின்றன. 4s, 3d எலக்ட்ரான்களின் ஆற்றல்கள் கிட்டத்தட்ட சமம் என்பதால் அவை பல ஆக்சிஜனேற்ற நிலைகளைக் காட்டுகின்றன. அவற்றின் அயனிகள் பெரும்பாலும் நிறமுடையவை: ஒரு d-எலக்ட்ரான் ஒளியின் ஒரு நிறத்தை உறிஞ்சி உயர் d-மட்டத்துக்குத் தாவுகிறது, மீதி நிறம் நமக்குத் தெரிகிறது. இணையாகாத d-எலக்ட்ரான்கள் அவற்றைக் காந்தத்தன்மை கொண்டவையாக்குகின்றன.",
  "p.ion":"நீரில் உலோக அயனி","p.c":"செறிவு",
  "ex.gem":"💎 நிற இரத்தினங்கள்","ex.steel":"🏗️ எஃகில் இரும்பு","ex.lab":"🧪 நீல காப்பர் சல்பேட் (ஆய்வகம்)","ex.exhaust":"🚗 கார் புகையில் வினைவேக மாற்றிகள்",
  "v.ion":"அயனி","v.ox":"ஆக்சிஜனேற்ற நிலை","v.atom":"அணு","v.cfg":"அயனி","v.n":"இணையாகாத எலக்ட்ரான்கள்","v.col":"நீரில் நிறம்","v.ab":"உறிஞ்சிய நிறம்","v.T":"கடந்து செல்லும் ஒளி",
  "t1":"{ion} என்பது +{o} நிலையில் உள்ள {el}. அணு ([Ar] {atom}) {o} எலக்ட்ரான்களை இழக்கிறது, முதலில் 4s இலிருந்து; மீதம் [Ar] {cfg}.",
  "t2":"{d} d-எலக்ட்ரான்களுடன் ({n} இணையாகாதவை, μ = {mu} BM) ஒரு d-எலக்ட்ரான் {ab} ஒளியை உறிஞ்சி உயர் d-மட்டத்துக்குத் தாவ முடியும், எனவே கரைசல் {col} ஆகத் தெரிகிறது.",
  "t2z":"{d} d-எலக்ட்ரான்களுடன் d-துணைக்கூடு காலியாக அல்லது முழுதாக நிரம்பியுள்ளது: d–d தாவல் இல்லை, எனவே கரைசல் நிறமற்றது, μ = {mu} BM.",
  "t2c":"{c} M இல் உறிஞ்சல் A ≈ {A}: அந்த ஒளியில் {T}% கடந்து செல்கிறது.",
  "t3":"கேளுங்கள்: Sc³⁺ (3d⁰), Zn²⁺ (3d¹⁰) ஏன் நிறமற்றவை, Cu²⁺ (3d⁹) ஏன் நீலம்? Zn ஐ இடைநிலைத் தனிமமாகக் கருதலாமா?",
  "t4.gem":"இரத்தினங்களின் நிறங்கள் சிறிதளவு d-தொகுதி அயனிகளால் வருகின்றன: Al₂O₃ இல் Cr³⁺ மாணிக்கத்தைச் சிவப்பாக்குகிறது, வேறு படிகத்தில் அதே Cr³⁺ மரகதத்தைப் பச்சையாக்குகிறது. அயனியைச் சூழ்ந்திருப்பதே எந்த ஒளியை அது உறிஞ்சும் என்பதை முடிவு செய்கிறது.",
  "t4.steel":"எஃகு என்பது சிறிது கார்பன் கலந்த இரும்பு; துருப்பிடிக்காத எஃகில் Cr, Ni சேர்க்கப்படுகின்றன. இரும்பு +2, +3 நிலைகளைக் காட்டுகிறது; துரு என்பது Fe₂O₃·xH₂O இல் உள்ள Fe³⁺.",
  "t4.lab":"நீர் மூலக்கூறுகள் Cu²⁺ ஐச் சூழ்ந்திருப்பதால் காப்பர் சல்பேட் படிகங்கள் நீலமாக உள்ளன. சூடாக்கினால் நீர் வெளியேறி வெள்ளைத் தூள் மிஞ்சும். பள்ளி ஆய்வகத்தில் மட்டும், ஆசிரியருடன்.",
  "t4.exhaust":"கார்களின் வினைவேக மாற்றிகளில் Pt, Pd, Rh உள்ளன; இவை Fe, Co, Ni உள்ள நெடுவரிசைகளின் d-தொகுதி உலோகங்கள். அவற்றின் பரப்பும் மாறும் ஆக்சிஜனேற்ற நிலைகளும் CO, NOₓ ஐ CO₂, N₂ ஆக மாற்ற உதவுகின்றன.",
  "c.title":"3d வரிசை: பொதுவான ஆக்சிஜனேற்ற நிலைகள்","c.unp":"இணையாகாதவை: {n}","c.ox":"ஆக்சிஜனேற்ற நிலை +{o}",
  "c.gem":"மாணிக்கம்: Al₂O₃ இல் Cr³⁺","c.steel":"இரும்பு: Fe²⁺, Fe³⁺","c.lab":"நீருடன் Cu²⁺: நீலம்","c.exhaust":"Pt, Pd, Rh வினைவேக மாற்றி",
  "el.sc":"ஸ்காண்டியம்","el.ti":"டைட்டானியம்","el.v":"வனேடியம்","el.cr":"குரோமியம்","el.mn":"மாங்கனீசு","el.fe":"இரும்பு","el.co":"கோபால்ட்","el.ni":"நிக்கல்","el.cu":"தாமிரம்","el.zn":"துத்தநாகம்",
  "col.none":"நிறமற்றது","col.purple":"ஊதா","col.violet":"கருஞ்சிவப்பு ஊதா","col.green":"பச்சை","col.pink":"இளஞ்சிவப்பு","col.yellow":"மஞ்சள்","col.blue":"நீலம்","col.red":"சிவப்பு","col.orange":"ஆரஞ்சு",
  "q1":"பலகையில்: {c} M இல் {ion} ({el}). அதன் d-எலக்ட்ரான்கள், இணையாகாத எலக்ட்ரான்கள், காந்தத் திருப்புத்திறன், உறிஞ்சல் ஆகியவற்றைக் காண்க (ε ≈ {eps}, l = 1 cm).",
  "s1a":"{ion} {o} எலக்ட்ரான்களை இழக்கிறது, முதலில் 4s இலிருந்து: [Ar] {atom} → [Ar] {cfg}",
  "q2":"{ion} இல் எத்தனை d-எலக்ட்ரான்கள் உள்ளன, அதன் கரைசல் நிறமுடையதா?",
  "s2a":"{el} தொகுதி {g} இல் உள்ளது","s2y":"பகுதி நிரம்பிய d-துணைக்கூடு: d–d தாவல் ஒளியை உறிஞ்சுகிறது, எனவே நிறமுடையது","s2n":"காலியான அல்லது நிரம்பிய d-துணைக்கூடு: d–d தாவல் இல்லை, எனவே நிறமற்றது",
  "a2":"{cfg}: {c}",
  "q3":"ஒரு அயனியின் காந்தத் திருப்புத்திறன் {mu} BM. அதில் எத்தனை இணையாகாத எலக்ட்ரான்கள் உள்ளன?",
  "a3":"{n} இணையாகாத எலக்ட்ரான்(கள்)",
  "q4":"ஒரு நிறக் கரைசலின் ε = {eps} (1 cm கலத்தில்), உறிஞ்சல் {A}. அதன் செறிவு என்ன?",
  "p.vw":"காட்சி",
  "vw.1":"போக்குகள்",
  "vw.2":"K₂Cr₂O₇, K⁠Mn⁠O₄",
  "ex.cycle":"🚲 டைட்டானியம் மிதிவண்டிச் சட்டம்",
  "ex.tanning":"🏭 தோல் பதனிடுதல் (குரோமியம் உப்புகள்)",
  "ex.pinki":"🥬 பொட்டாசியம் பெர்மாங்கனேட் கழுவல் (பொது)",
  "t4.cycle":"இலேசான, வலிமையான மிதிவண்டிச் சட்டங்களில் டைட்டானியமும் குரோம்-மாலி எஃகும் பயன்படுகின்றன: இடைநிலை உலோகங்கள் கடினமானவை, உயர் வெப்பநிலையில் உருகுபவை, உலோகக் கலவைகளை உருவாக்குபவை; அவற்றின் d-எலக்ட்ரான்கள் உலோகப் பிணைப்பில் பங்கேற்கின்றன.",
  "t4.tanning":"தோல் பதனிடும் ஆலைகள் சோடியம் டைகுரோமேட்டிலிருந்து செய்த குரோமியம்(Ⅲ) உப்புகளால் தோலைப் பதனிடுகின்றன. குரோமியம்(Ⅵ) சேர்மங்கள் நச்சுத்தன்மை உள்ளவை; எனவே இது ஆலைகளில் கடுமையான பாதுகாப்பு விதிகளுடனும் கழிவு சுத்திகரிப்புடனும் நடக்கிறது.",
  "t4.pinki":"நிறைய நீரில் சில பொட்டாசியம் பெர்மாங்கனேட் படிகங்கள் வெளிர் இளஞ்சிவப்புக் கரைசலைத் தருகின்றன; அதனால் காய்கறிகள் அல்லது கிணறுகள் கழுவப்படுகின்றன. பெரியவர்களே, பொதியில் உள்ள அளவில் மட்டும் தயாரிப்பர்; பிற வேதிப்பொருட்களுடன் ஒருபோதும் கலக்கமாட்டார். பொதுத் தகவல் மட்டும்.",
  "c.cycle":"Ti: இலேசு, வலிமை, உயர் உருகுநிலை",
  "c.tanning":"Cr³⁺ உப்புகள் தோலைப் பதனிடும்",
  "c.pinki":"Mn⁠O₄⁻: ஊதா (+7)",
  "v.r":"உலோக ஆரம்",
  "v.mp":"உருகுநிலை",
  "t5r":"{el}: உலோக ஆரம் {r} pm, I⁠E₁ = {ie} kJ/மோல், உருகுநிலை {mp} °C. 3d வரிசையில் ஆரம் முதலில் குறைந்து பின் கிட்டத்தட்ட மாறாமல் இருக்கிறது: ஒவ்வொரு புதிய எலக்ட்ரானும் உள் 3d கூட்டுக்குச் சென்று, வளரும் அணுக்கரு மின்சுமையைத் திரையிடுகிறது.",
  "t6r":"வரிசையில் அயனியாக்கும் என்தால்பிகள் மெதுவாகவே உயர்கின்றன. உருகுநிலைகள் நடுவில் (V, Cr) அதிகம்; அங்கு பல இணையாகாத d-எலக்ட்ரான்கள் உலோகப் பிணைப்பில் பங்கேற்கின்றன; Mn (3d⁵) இல் சரிவு, Zn (3d¹⁰) மிகக் குறைவு. கேளுங்கள்: Cu, Zn இன் ஆரம் மீண்டும் ஏன் கூடுகிறது?",
  "t7cat":"மேலும் பொதுப் பண்புகள்: இடைநிலை உலோகங்களும் அவற்றின் சேர்மங்களும் சிறந்த வினையூக்கிகள் (ஹேபர் முறையில் Fe, தொடு முறையில் V₂O₅, எண்ணெய் ஹைட்ரஜனேற்றத்தில் Ni); அவை ஆக்சிஜனேற்ற நிலையை மாற்றி, மூலக்கூறுகளைப் பரப்பில் பிடிக்கின்றன. அவை அணைவுகள், இடைச்செருகல் சேர்மங்கள் (உலோகப் படிகக்கூட்டில் சிறிய C, H, N அணுக்கள், எஃகில் போல), உலோகக் கலவைகளையும் உருவாக்குகின்றன.",
  "t5k":"பொட்டாசியம் டைகுரோமேட்: {cr}. குரோமைட் காற்றில் சோடியம் கார்பனேட்டுடன் வறுக்கப்படுகிறது; மஞ்சள் குரோமேட்டை அமிலமாக்கினால் ஆரஞ்சு டைகுரோமேட்; பின் K⁠Cl, Na⁺ க்குப் பதில் K⁺ தருகிறது. பொட்டாசியம் பெர்மாங்கனேட்: {mn}. Mn⁠O₂ ஐக் காற்றில் K⁠O⁠H உடன் உருக்கினால் பச்சை மாங்கனேட்; அதை ஆக்சிஜனேற்றினால் ஊதா பெர்மாங்கனேட்.",
  "t6k":"p⁠H க்கு ஏற்ப குரோமேட்டும் டைகுரோமேட்டும் ஒன்றுக்கொன்று மாறுகின்றன: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (மஞ்சள் ⇌ ஆரஞ்சு). அமிலத்தில் இரண்டும் வலிய ஆக்சிஜனேற்றிகள்: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
  "t7k":"பெர்மாங்கனேட் (Mn +7, 3d⁰) இல் d-எலக்ட்ரான் இல்லாவிட்டாலும் ஊதா நிறம்: அதன் நிறம் மின்சுமை இடமாற்றத்தால், d–d தாவலால் அல்ல. இரண்டு சேர்மங்களும் தொழிற்சாலையில் தயாராகின்றன; ஆசிரியர்கள் தரம்பார்த்தலில் பயன்படுத்துகின்றனர்; மாணவர்கள் திடப்பொருளைத் தொடுவதோ பிற வேதிப்பொருட்களுடன் கலப்பதோ இல்லை.",
  "c.r":"ஆரம்",
  "c.mp":"உருகுநிலை",
  "c.crstep":"குரோமைட் + Na₂C⁠O₃, காற்று → அமிலம் → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, காற்று → ஆக்சிஜனேற்றம் → K⁠Mn⁠O₄",
  "c.ind":"தொழிற்சாலைத் தயாரிப்பு: ஓட்டப் படம்",
  "q5.r":"எதன் உலோக ஆரம் பெரியது: {a} அல்லது {b}?",
  "q5.ie":"எதன் முதல் அயனியாக்கும் என்தால்பி அதிகம்: {a} அல்லது {b}?",
  "q5.mp":"எதன் உருகுநிலை அதிகம்: {a} அல்லது {b}?",
  "s5.r":"வரிசையில் ஆரம் குறைந்து பின் நிலைப்படுகிறது (3d எலக்ட்ரான்கள் அணுக்கருவைத் திரையிடுகின்றன).",
  "s5.ie":"அணுக்கரு மின்சுமை கூடக் கூட I⁠E₁ மெதுவாக உயர்கிறது; Zn (3d¹⁰ 4s²) மிக அதிகம்.",
  "s5.mp":"அதிக இணையாகாத d-எலக்ட்ரான்கள் → வலிய உலோகப் பிணைப்பு → உயர் உருகுநிலை.",
  "q6":"தொழிற்சாலையில் குரோமைட் தாது ({ore}, 224 g/மோல்) {k} (294 g/மோல்) ஆக மாற்றப்படுகிறது. {m} g தாதுவிலிருந்து எவ்வளவு {k} கிடைக்கும்?",
  "s6b":"{ore} → 2 {na} → {k}: 1 மோல் தாது 1 மோல் {k} தருகிறது",
  "q7":"தொழிற்சாலையில் {m} g {o2} (87 g/மோல்) {k} (158 g/மோல்) ஆக மாற்றப்படுகிறது; மாங்கனேட் மின்னாற்பகுப்பால் ஆக்சிஜனேற்றப்படுகிறது. எவ்வளவு {k} உருவாகும்?",
  "s7b":"{o2} → {m4} → {k}: 1 மோல் 1 மோல் தருகிறது",
  "q8":"{f} இல் {m} இன் ஆக்சிஜனேற்ற நிலை என்ன?",
  "u.kj":"kJ/மோல்",
  "u.mol":"மோல்"
 },
 kn:{
   "sw.ex_gem":"ಮಾಣಿಕ್ಯಗಳಿಗೆ ಕೆಂಪು ಬಣ್ಣ ಸ್ವಲ್ಪ ಕ್ರೋಮಿಯಂನಿಂದ ಬರುತ್ತದೆ.","sw.ex_steel":"ಉಕ್ಕು ಹೆಚ್ಚಾಗಿ ಕಬ್ಬಿಣವೇ.","sw.ex_lab":"ಕಾಪರ್ ಸಲ್ಫೇಟ್ ದ್ರಾವಣ ಪ್ರಕಾಶಮಾನ ನೀಲಿ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ, ಶಿಕ್ಷಕರೊಂದಿಗೆ).","sw.ex_exhaust":"ಕಾರಿನ ಹೊಗೆ ಶುದ್ಧೀಕಾರಕಗಳು ನಿಕ್ಕಲ್‌ನ ಕುಟುಂಬದ ಲೋಹಗಳನ್ನು ಬಳಸುತ್ತವೆ.","sw.ex_cycle":"ಹಗುರ, ಬಲವಾದ ಸೈಕಲ್ ಚೌಕಟ್ಟುಗಳಿಗೆ ಟೈಟಾನಿಯಂ ಬಳಸುತ್ತಾರೆ.","sw.ex_tanning":"ಚರ್ಮ ಹದಮಾಡುವ ಕಾರ್ಖಾನೆಗಳು ಕ್ರೋಮಿಯಂ ಲವಣಗಳಿಂದ ಚರ್ಮ ತಯಾರಿಸುತ್ತವೆ (ಕಟ್ಟುನಿಟ್ಟಿನ ಸುರಕ್ಷತೆ: ಕೆಲವು ಕ್ರೋಮಿಯಂ ಸಂಯುಕ್ತಗಳು ವಿಷಕಾರಿ).","sw.ex_pinki":"ತಿಳಿ ಗುಲಾಬಿ ಪರ್ಮಾಂಗನೇಟ್ ದ್ರಾವಣವನ್ನು ದೊಡ್ಡವರೇ, ಪೊಟ್ಟಣದಲ್ಲಿ ಹೇಳಿದಂತೆ ಮಾತ್ರ ತಯಾರಿಸುತ್ತಾರೆ.","sw.concMm":"ಲೀಟರ್‌ಗೆ {c} ಮಿಲಿಮೋಲ್","sw.concM":"{c} M (ಲೀಟರ್‌ಗೆ ಮೋಲ್)","sw.board":"ಫಲಕದಲ್ಲಿ: <b>{ion}</b> ಅಯಾನುಗಳು ({o} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಂಡ {el}), ಸಾಂದ್ರತೆ {conc}.","sw.idea":"<b>ಸಂಕ್ರಮಣ ಲೋಹಗಳು</b> ಆವರ್ತ ಕೋಷ್ಟಕದ ಮಧ್ಯದ ಭಾಗದಲ್ಲಿವೆ. ಅವುಗಳ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಐದು <b>d-ಕೋಣೆಗಳಲ್ಲಿ</b> (d-ಕಕ್ಷೆಗಳು) ಇರುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ 10 ರವರೆಗೆ ಹಿಡಿಸುತ್ತವೆ. ಕೋಣೆಗಳು ಭಾಗಶಃ ತುಂಬಿದ್ದರೆ, ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಬೆಳಕಿನ ಒಂದು ಬಣ್ಣವನ್ನು ಹೀರಿ ಮೇಲಕ್ಕೆ ಹಾರಬಹುದು, ಆದ್ದರಿಂದ ಉಳಿದ ಬಣ್ಣಗಳು ನಮಗೆ ಕಾಣುತ್ತವೆ.","sw.e1":"{El} ಗೆ {g} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ; {o} ಕಳೆದುಕೊಂಡರೆ <b>{dn} d-ಎಲೆಕ್ಟ್ರಾನ್</b> ಉಳಿಯುತ್ತವೆ, ಅದು ಜೋಡಿಯಿಲ್ಲದ್ದು (ಕೋಣೆಯಲ್ಲಿ ಒಂಟಿ, ಇದರಿಂದ ಅಯಾನು ಸ್ವಲ್ಪ ಕಾಂತೀಯವಾಗುತ್ತದೆ).","sw.eAll":"{El} ಗೆ {g} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ; {o} ಕಳೆದುಕೊಂಡರೆ <b>{dn} d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> ಉಳಿಯುತ್ತವೆ, ಎಲ್ಲವೂ ಜೋಡಿಯಿಲ್ಲದವು (ಕೋಣೆಯಲ್ಲಿ ಒಂಟಿ, ಇದರಿಂದ ಅಯಾನು ಸ್ವಲ್ಪ ಕಾಂತೀಯವಾಗುತ್ತದೆ).","sw.eSome":"{El} ಗೆ {g} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ; {o} ಕಳೆದುಕೊಂಡರೆ <b>{dn} d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> ಉಳಿಯುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ {n} ಜೋಡಿಯಿಲ್ಲದವು (ಕೋಣೆಯಲ್ಲಿ ಒಂಟಿ, ಇದರಿಂದ ಅಯಾನು ಸ್ವಲ್ಪ ಕಾಂತೀಯವಾಗುತ್ತದೆ).","sw.eNone":"{El} ಗೆ {g} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ; {o} ಕಳೆದುಕೊಂಡರೆ <b>{dn} d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> ಉಳಿಯುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ ಯಾವುದೂ ಜೋಡಿಯಿಲ್ಲದ್ದಲ್ಲ, ಆದ್ದರಿಂದ ಅಯಾನು ಕಾಂತೀಯವಲ್ಲ.","sw.colDark":"ಆದ್ದರಿಂದ ಇದು {an} ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ, ದ್ರಾವಣ <b>{cn}</b> ಆಗಿ ಕಾಣುತ್ತದೆ. ಈ ಸಾಂದ್ರತೆಯಲ್ಲಿ ಆ ಬೆಳಕು 1 cm ಮೂಲಕ ಬಹುತೇಕ ಹಾದುಹೋಗುವುದೇ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಗಾಢವಾಗಿ ಕಾಣುತ್ತದೆ.","sw.colPale":"ಆದ್ದರಿಂದ ಇದು {an} ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ, ದ್ರಾವಣ <b>{cn}</b> ಆಗಿ ಕಾಣುತ್ತದೆ. ಈ ಸಾಂದ್ರತೆಯಲ್ಲಿ ಆ ಬೆಳಕಿನ {T}% 1 cm ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಣ್ಣ ತುಂಬಾ ತಿಳಿ.","sw.colMid":"ಆದ್ದರಿಂದ ಇದು {an} ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ, ದ್ರಾವಣ <b>{cn}</b> ಆಗಿ ಕಾಣುತ್ತದೆ. ಈ ಸಾಂದ್ರತೆಯಲ್ಲಿ ಆ ಬೆಳಕಿನ {T}% 1 cm ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ; ಹೆಚ್ಚು ಸಾಂದ್ರ ದ್ರಾವಣ ಗಾಢವಾಗಿ ಕಾಣುತ್ತದೆ.","sw.c0":"ಯಾವ d-ಕೋಣೆಯೂ ತುಂಬಿಲ್ಲದ ಕಾರಣ ಹಾರುವಿಕೆ ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ದ್ರಾವಣ <b>ಬಣ್ಣರಹಿತ</b>.","sw.c10":"ಎಲ್ಲಾ 10 d-ಕೋಣೆಗಳು ತುಂಬಿರುವುದರಿಂದ ಹಾರುವಿಕೆ ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ದ್ರಾವಣ <b>ಬಣ್ಣರಹಿತ</b>.","sw.trends":"ಪ್ರವೃತ್ತಿ ನೋಟ: {sym} ಪರಮಾಣುಗಳ ಗಾತ್ರ {rad} pm (ಪಿಕೋಮೀಟರ್: ತುಂಬಾ ಚಿಕ್ಕವು), ಲೋಹ {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ. ಹೆಚ್ಚಿನ ಸಂಕ್ರಮಣ ಲೋಹಗಳು ಗಟ್ಟಿಯಾಗಿದ್ದು ಹೆಚ್ಚಿನ ದ್ರವನ ಬಿಂದುಗಳನ್ನು ಹೊಂದಿವೆ.","sw.factory":"ಕಾರ್ಖಾನೆ ನೋಟ: ಕ್ರೋಮಿಯಂ ಅದಿರಿನಿಂದ ಕಿತ್ತಳೆ ಬಣ್ಣದ ಪೊಟ್ಯಾಸಿಯಂ ಡೈಕ್ರೋಮೇಟ್, ಮ್ಯಾಂಗನೀಸ್ ಅದಿರಿನಿಂದ ನೇರಳೆ ಪೊಟ್ಯಾಸಿಯಂ ಪರ್ಮಾಂಗನೇಟ್ ತಯಾರಾಗುತ್ತವೆ. ಇವುಗಳನ್ನು ಉದ್ಯಮದಲ್ಲಿ ಮಾತ್ರ ತಯಾರಿಸುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಲೋಹದ ಅಯಾನನ್ನು ಆರಿಸಿ ದ್ರಾವಣದ ಬಣ್ಣ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸಂಕ್ರಮಣ ಲೋಹಗಳು (d-ಖಂಡ)",
  "fsub":"d = d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, g = ಗುಂಪು, x = ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ; 3d ಶ್ರೇಣಿ Sc → Zn; ಅಯಾನಿನಲ್ಲಿ ಮೊದಲು 4s ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಡುತ್ತವೆ; n = ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು; ε c l ನಲ್ಲಿ l = 1 cm",
  "idea":"ಸಂಕ್ರಮಣ ಲೋಹಗಳು ತಮ್ಮ 3d ಉಪಕವಚವನ್ನು ತುಂಬುತ್ತವೆ. 4s ಮತ್ತು 3d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಶಕ್ತಿ ಬಹುತೇಕ ಸಮಾನವಾದ್ದರಿಂದ ಅವು ಹಲವು ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳನ್ನು ತೋರಿಸುತ್ತವೆ. ಅವುಗಳ ಅಯಾನುಗಳು ಹೆಚ್ಚಾಗಿ ಬಣ್ಣದವು: ಒಂದು d-ಎಲೆಕ್ಟ್ರಾನ್ ಬೆಳಕಿನ ಒಂದು ಬಣ್ಣವನ್ನು ಹೀರಿ ಮೇಲಿನ d-ಮಟ್ಟಕ್ಕೆ ಜಿಗಿಯುತ್ತದೆ, ಉಳಿದ ಬಣ್ಣ ನಮಗೆ ಕಾಣುತ್ತದೆ. ಜೋಡಿಯಾಗದ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಅವನ್ನು ಕಾಂತೀಯವಾಗಿಸುತ್ತವೆ.",
  "p.ion":"ನೀರಿನಲ್ಲಿ ಲೋಹದ ಅಯಾನು","p.c":"ಸಾರತೆ",
  "ex.gem":"💎 ಬಣ್ಣದ ರತ್ನಗಳು","ex.steel":"🏗️ ಉಕ್ಕಿನಲ್ಲಿ ಕಬ್ಬಿಣ","ex.lab":"🧪 ನೀಲಿ ಕಾಪರ್ ಸಲ್ಫೇಟ್ (ಪ್ರಯೋಗಾಲಯ)","ex.exhaust":"🚗 ಕಾರಿನ ಹೊಗೆಯಲ್ಲಿ ವೇಗವರ್ಧಕಗಳು",
  "v.ion":"ಅಯಾನು","v.ox":"ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ","v.atom":"ಪರಮಾಣು","v.cfg":"ಅಯಾನು","v.n":"ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.col":"ನೀರಿನಲ್ಲಿ ಬಣ್ಣ","v.ab":"ಹೀರಿದ ಬಣ್ಣ","v.T":"ದಾಟುವ ಬೆಳಕು",
  "t1":"{ion} ಎಂದರೆ +{o} ಸ್ಥಿತಿಯಲ್ಲಿರುವ {el}. ಪರಮಾಣು ([Ar] {atom}) {o} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಮೊದಲು 4s ನಿಂದ; ಉಳಿಯುವುದು [Ar] {cfg}.",
  "t2":"{d} d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳೊಂದಿಗೆ ({n} ಜೋಡಿಯಾಗದವು, μ = {mu} BM) ಒಂದು d-ಎಲೆಕ್ಟ್ರಾನ್ {ab} ಬೆಳಕನ್ನು ಹೀರಿ ಮೇಲಿನ d-ಮಟ್ಟಕ್ಕೆ ಜಿಗಿಯಬಹುದು, ಆದ್ದರಿಂದ ದ್ರಾವಣ {col} ಆಗಿ ಕಾಣುತ್ತದೆ.",
  "t2z":"{d} d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳೊಂದಿಗೆ d-ಉಪಕವಚ ಖಾಲಿ ಅಥವಾ ಪೂರ್ತಿ ತುಂಬಿದೆ: d–d ಜಿಗಿತ ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ದ್ರಾವಣ ಬಣ್ಣರಹಿತ, μ = {mu} BM.",
  "t2c":"{c} M ನಲ್ಲಿ ಹೀರಿಕೆ A ≈ {A}: ಆ ಬೆಳಕಿನ {T}% ದಾಟುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: Sc³⁺ (3d⁰) ಮತ್ತು Zn²⁺ (3d¹⁰) ಏಕೆ ಬಣ್ಣರಹಿತ, Cu²⁺ (3d⁹) ಏಕೆ ನೀಲಿ? Zn ಅನ್ನು ಸಂಕ್ರಮಣ ಧಾತು ಎಂದು ಪರಿಗಣಿಸಬೇಕೇ?",
  "t4.gem":"ರತ್ನಗಳ ಬಣ್ಣಗಳು ಸ್ವಲ್ಪ ಪ್ರಮಾಣದ d-ಖಂಡ ಅಯಾನುಗಳಿಂದ ಬರುತ್ತವೆ: Al₂O₃ ನಲ್ಲಿ Cr³⁺ ಮಾಣಿಕ್ಯವನ್ನು ಕೆಂಪಾಗಿಸುತ್ತದೆ, ಬೇರೆ ಹರಳಿನಲ್ಲಿ ಅದೇ Cr³⁺ ಪಚ್ಚೆಯನ್ನು ಹಸಿರಾಗಿಸುತ್ತದೆ. ಅಯಾನಿನ ಸುತ್ತ ಏನಿದೆ ಎಂಬುದೇ ಅದು ಯಾವ ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t4.steel":"ಉಕ್ಕು ಎಂದರೆ ಸ್ವಲ್ಪ ಕಾರ್ಬನ್ ಇರುವ ಕಬ್ಬಿಣ; ತುಕ್ಕುರಹಿತ ಉಕ್ಕಿಗೆ Cr ಮತ್ತು Ni ಸೇರಿಸುತ್ತಾರೆ. ಕಬ್ಬಿಣ +2 ಮತ್ತು +3 ತೋರಿಸುತ್ತದೆ; ತುಕ್ಕು ಎಂದರೆ Fe₂O₃·xH₂O ನಲ್ಲಿರುವ Fe³⁺.",
  "t4.lab":"ನೀರಿನ ಅಣುಗಳು Cu²⁺ ಸುತ್ತ ಇರುವುದರಿಂದ ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಹರಳುಗಳು ನೀಲಿಯಾಗಿವೆ. ಬಿಸಿ ಮಾಡಿದಾಗ ನೀರು ಹೋಗಿ ಬಿಳಿ ಪುಡಿ ಉಳಿಯುತ್ತದೆ. ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ, ಶಿಕ್ಷಕರೊಂದಿಗೆ.",
  "t4.exhaust":"ಕಾರುಗಳ ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕಗಳಲ್ಲಿ Pt, Pd, Rh ಇರುತ್ತವೆ; ಇವು Fe, Co, Ni ಇರುವ ಕಂಬಸಾಲುಗಳ d-ಖಂಡ ಲೋಹಗಳು. ಅವುಗಳ ಮೇಲ್ಮೈ ಮತ್ತು ಬದಲಾಗುವ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳು CO ಮತ್ತು NOₓ ಅನ್ನು CO₂ ಮತ್ತು N₂ ಆಗಿ ಬದಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "c.title":"3d ಶ್ರೇಣಿ: ಸಾಮಾನ್ಯ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳು","c.unp":"ಜೋಡಿಯಾಗದವು: {n}","c.ox":"ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ +{o}",
  "c.gem":"ಮಾಣಿಕ್ಯ: Al₂O₃ ನಲ್ಲಿ Cr³⁺","c.steel":"ಕಬ್ಬಿಣ: Fe²⁺, Fe³⁺","c.lab":"ನೀರಿನೊಂದಿಗೆ Cu²⁺: ನೀಲಿ","c.exhaust":"Pt, Pd, Rh ವೇಗವರ್ಧಕ",
  "el.sc":"ಸ್ಕ್ಯಾಂಡಿಯಂ","el.ti":"ಟೈಟಾನಿಯಂ","el.v":"ವನೇಡಿಯಂ","el.cr":"ಕ್ರೋಮಿಯಂ","el.mn":"ಮ್ಯಾಂಗನೀಸ್","el.fe":"ಕಬ್ಬಿಣ","el.co":"ಕೋಬಾಲ್ಟ್","el.ni":"ನಿಕ್ಕಲ್","el.cu":"ತಾಮ್ರ","el.zn":"ಸತು",
  "col.none":"ಬಣ್ಣರಹಿತ","col.purple":"ನೇರಳೆ","col.violet":"ಊದಾ","col.green":"ಹಸಿರು","col.pink":"ಗುಲಾಬಿ","col.yellow":"ಹಳದಿ","col.blue":"ನೀಲಿ","col.red":"ಕೆಂಪು","col.orange":"ಕಿತ್ತಳೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {c} M ನಲ್ಲಿ {ion} ({el}). ಅದರ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಕಾಂತೀಯ ಭ್ರಾಮಕ ಮತ್ತು ಹೀರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ (ε ≈ {eps}, l = 1 cm).",
  "s1a":"{ion} {o} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಮೊದಲು 4s ನಿಂದ: [Ar] {atom} → [Ar] {cfg}",
  "q2":"{ion} ನಲ್ಲಿ ಎಷ್ಟು d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ, ಅದರ ದ್ರಾವಣ ಬಣ್ಣದ್ದೇ?",
  "s2a":"{el} ಗುಂಪು {g} ರಲ್ಲಿದೆ","s2y":"ಭಾಗಶಃ ತುಂಬಿದ d-ಉಪಕವಚ: d–d ಜಿಗಿತ ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಣ್ಣದ್ದು","s2n":"ಖಾಲಿ ಅಥವಾ ತುಂಬಿದ d-ಉಪಕವಚ: d–d ಜಿಗಿತ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಬಣ್ಣರಹಿತ",
  "a2":"{cfg}: {c}",
  "q3":"ಒಂದು ಅಯಾನಿನ ಕಾಂತೀಯ ಭ್ರಾಮಕ {mu} BM. ಅದರಲ್ಲಿ ಎಷ್ಟು ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ?",
  "a3":"{n} ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್(ಗಳು)",
  "q4":"ಒಂದು ಬಣ್ಣದ ದ್ರಾವಣದ ε = {eps} (1 cm ಕೋಶದಲ್ಲಿ), ಹೀರಿಕೆ {A}. ಅದರ ಸಾರತೆ ಎಷ್ಟು?",
  "p.vw":"ನೋಟ",
  "vw.1":"ಪ್ರವೃತ್ತಿಗಳು",
  "vw.2":"K₂Cr₂O₇ ಮತ್ತು K⁠Mn⁠O₄",
  "ex.cycle":"🚲 ಟೈಟಾನಿಯಂ ಸೈಕಲ್ ಚೌಕಟ್ಟು",
  "ex.tanning":"🏭 ಚರ್ಮ ಹದಮಾಡುವಿಕೆ (ಕ್ರೋಮಿಯಂ ಲವಣಗಳು)",
  "ex.pinki":"🥬 ಪೊಟ್ಯಾಸಿಯಮ್ ಪರ್ಮಾಂಗನೇಟ್ ತೊಳೆತ (ಸಾಮಾನ್ಯ)",
  "t4.cycle":"ಹಗುರ, ಬಲವಾದ ಸೈಕಲ್ ಚೌಕಟ್ಟುಗಳಲ್ಲಿ ಟೈಟಾನಿಯಂ ಮತ್ತು ಕ್ರೋಮ್-ಮಾಲಿ ಉಕ್ಕು ಬಳಸುತ್ತಾರೆ: ಸಂಕ್ರಮಣ ಲೋಹಗಳು ಗಟ್ಟಿ, ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕರಗುತ್ತವೆ, ಮಿಶ್ರಲೋಹಗಳನ್ನು ರೂಪಿಸುತ್ತವೆ; ಅವುಗಳ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಲೋಹೀಯ ಬಂಧದಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತವೆ.",
  "t4.tanning":"ಚರ್ಮ ಕಾರ್ಖಾನೆಗಳು ಸೋಡಿಯಂ ಡೈಕ್ರೋಮೇಟ್‌ನಿಂದ ಮಾಡಿದ ಕ್ರೋಮಿಯಂ(Ⅲ) ಲವಣಗಳಿಂದ ಚರ್ಮವನ್ನು ಹದ ಮಾಡುತ್ತವೆ. ಕ್ರೋಮಿಯಂ(Ⅵ) ಸಂಯುಕ್ತಗಳು ವಿಷಕಾರಿ; ಆದ್ದರಿಂದ ಇದು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಕಟ್ಟುನಿಟ್ಟಾದ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಮತ್ತು ತ್ಯಾಜ್ಯ ಸಂಸ್ಕರಣೆಯೊಂದಿಗೆ ನಡೆಯುತ್ತದೆ.",
  "t4.pinki":"ಸಾಕಷ್ಟು ನೀರಿನಲ್ಲಿ ಕೆಲವು ಪೊಟ್ಯಾಸಿಯಮ್ ಪರ್ಮಾಂಗನೇಟ್ ಹರಳುಗಳು ತಿಳಿ ಗುಲಾಬಿ ದ್ರಾವಣ ಕೊಡುತ್ತವೆ; ಅದರಿಂದ ತರಕಾರಿ ಅಥವಾ ಬಾವಿ ತೊಳೆಯುತ್ತಾರೆ. ವಯಸ್ಕರೇ, ಪೊಟ್ಟಣದ ಮೇಲಿನ ಪ್ರಮಾಣದಲ್ಲಿ ಮಾತ್ರ ತಯಾರಿಸುತ್ತಾರೆ; ಬೇರೆ ರಾಸಾಯನಿಕಗಳೊಂದಿಗೆ ಎಂದಿಗೂ ಬೆರೆಸುವುದಿಲ್ಲ. ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ.",
  "c.cycle":"Ti: ಹಗುರ, ಬಲ, ಹೆಚ್ಚು ದ್ರವನ ಬಿಂದು",
  "c.tanning":"Cr³⁺ ಲವಣಗಳು ಚರ್ಮ ಹದ ಮಾಡುತ್ತವೆ",
  "c.pinki":"Mn⁠O₄⁻: ನೇರಳೆ (+7)",
  "v.r":"ಲೋಹೀಯ ತ್ರಿಜ್ಯ",
  "v.mp":"ದ್ರವನ ಬಿಂದು",
  "t5r":"{el}: ಲೋಹೀಯ ತ್ರಿಜ್ಯ {r} pm, I⁠E₁ = {ie} kJ/ಮೋಲ್, ದ್ರವನ ಬಿಂದು {mp} °C. 3d ಶ್ರೇಣಿಯಲ್ಲಿ ತ್ರಿಜ್ಯ ಮೊದಲು ಕಡಿಮೆಯಾಗಿ ನಂತರ ಬಹುತೇಕ ಸ್ಥಿರವಾಗುತ್ತದೆ: ಪ್ರತಿ ಹೊಸ ಎಲೆಕ್ಟ್ರಾನ್ ಒಳಗಿನ 3d ಕವಚಕ್ಕೆ ಹೋಗಿ, ಹೆಚ್ಚುತ್ತಿರುವ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶವನ್ನು ಮರೆಮಾಡುತ್ತದೆ.",
  "t6r":"ಶ್ರೇಣಿಯಲ್ಲಿ ಅಯಾನೀಕರಣ ಎಂಥಾಲ್ಪಿಗಳು ನಿಧಾನವಾಗಿ ಮಾತ್ರ ಹೆಚ್ಚುತ್ತವೆ. ದ್ರವನ ಬಿಂದುಗಳು ಮಧ್ಯದಲ್ಲಿ (V, Cr) ಅತಿ ಹೆಚ್ಚು; ಅಲ್ಲಿ ಹಲವು ಜೋಡಿಯಾಗದ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಲೋಹೀಯ ಬಂಧದಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತವೆ; Mn (3d⁵) ನಲ್ಲಿ ಇಳಿಕೆ, Zn (3d¹⁰) ಅತಿ ಕಡಿಮೆ. ಕೇಳಿ: Cu, Zn ತ್ರಿಜ್ಯ ಮತ್ತೆ ಏಕೆ ಹೆಚ್ಚುತ್ತದೆ?",
  "t7cat":"ಇನ್ನಷ್ಟು ಸಾಮಾನ್ಯ ಗುಣಗಳು: ಸಂಕ್ರಮಣ ಲೋಹಗಳು ಮತ್ತು ಅವುಗಳ ಸಂಯುಕ್ತಗಳು ಉತ್ತಮ ವೇಗವರ್ಧಕಗಳು (ಹೇಬರ್ ಕ್ರಮದಲ್ಲಿ Fe, ಸಂಪರ್ಕ ಕ್ರಮದಲ್ಲಿ V₂O₅, ಎಣ್ಣೆಗಳ ಹೈಡ್ರೋಜನೀಕರಣದಲ್ಲಿ Ni); ಅವು ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ ಬದಲಿಸಿ, ಅಣುಗಳನ್ನು ಮೇಲ್ಮೈಯಲ್ಲಿ ಹಿಡಿಯುತ್ತವೆ. ಅವು ಸಂಕೀರ್ಣಗಳು, ಅಂತರಾಳ ಸಂಯುಕ್ತಗಳು (ಲೋಹ ಜಾಲರಿಯಲ್ಲಿ ಚಿಕ್ಕ C, H, N ಪರಮಾಣುಗಳು, ಉಕ್ಕಿನಂತೆ) ಮತ್ತು ಮಿಶ್ರಲೋಹಗಳನ್ನೂ ರೂಪಿಸುತ್ತವೆ.",
  "t5k":"ಪೊಟ್ಯಾಸಿಯಮ್ ಡೈಕ್ರೋಮೇಟ್: {cr}. ಕ್ರೋಮೈಟ್ ಅನ್ನು ಗಾಳಿಯಲ್ಲಿ ಸೋಡಿಯಂ ಕಾರ್ಬೊನೇಟ್‌ನೊಂದಿಗೆ ಹುರಿಯುತ್ತಾರೆ; ಹಳದಿ ಕ್ರೋಮೇಟ್ ಆಮ್ಲೀಕರಿಸಿದರೆ ಕಿತ್ತಳೆ ಡೈಕ್ರೋಮೇಟ್; ನಂತರ K⁠Cl, Na⁺ ಬದಲು K⁺ ಕೊಡುತ್ತದೆ. ಪೊಟ್ಯಾಸಿಯಮ್ ಪರ್ಮಾಂಗನೇಟ್: {mn}. Mn⁠O₂ ಅನ್ನು ಗಾಳಿಯಲ್ಲಿ K⁠O⁠H ಜೊತೆ ಕರಗಿಸಿದರೆ ಹಸಿರು ಮ್ಯಾಂಗನೇಟ್; ಅದನ್ನು ಉತ್ಕರ್ಷಿಸಿದರೆ ನೇರಳೆ ಪರ್ಮಾಂಗನೇಟ್.",
  "t6k":"p⁠H ಗೆ ತಕ್ಕಂತೆ ಕ್ರೋಮೇಟ್ ಮತ್ತು ಡೈಕ್ರೋಮೇಟ್ ಪರಸ್ಪರ ಬದಲಾಗುತ್ತವೆ: 2Cr⁠O₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (ಹಳದಿ ⇌ ಕಿತ್ತಳೆ). ಆಮ್ಲದಲ್ಲಿ ಎರಡೂ ಪ್ರಬಲ ಉತ್ಕರ್ಷಕಗಳು: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, Mn⁠O₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
  "t7k":"ಪರ್ಮಾಂಗನೇಟ್ (Mn +7, 3d⁰) ನಲ್ಲಿ d-ಎಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲದಿದ್ದರೂ ನೇರಳೆ ಬಣ್ಣ: ಅದರ ಬಣ್ಣ ಆವೇಶ ವರ್ಗಾವಣೆಯಿಂದ, d–d ಜಿಗಿತದಿಂದಲ್ಲ. ಎರಡೂ ಸಂಯುಕ್ತಗಳು ಕೈಗಾರಿಕೆಯಲ್ಲಿ ತಯಾರಾಗುತ್ತವೆ; ಶಿಕ್ಷಕರು ಟೈಟ್ರೇಶನ್‌ನಲ್ಲಿ ಬಳಸುತ್ತಾರೆ; ವಿದ್ಯಾರ್ಥಿಗಳು ಘನವನ್ನು ಮುಟ್ಟುವುದಿಲ್ಲ, ಬೇರೆ ರಾಸಾಯನಿಕಗಳೊಂದಿಗೆ ಬೆರೆಸುವುದಿಲ್ಲ.",
  "c.r":"ತ್ರಿಜ್ಯ",
  "c.mp":"ದ್ರವನ ಬಿಂದು",
  "c.crstep":"ಕ್ರೋಮೈಟ್ + Na₂C⁠O₃, ಗಾಳಿ → ಆಮ್ಲ → + K⁠Cl",
  "c.mnstep":"Mn⁠O₂ + K⁠O⁠H, ಗಾಳಿ → ಉತ್ಕರ್ಷಣ → K⁠Mn⁠O₄",
  "c.ind":"ಕೈಗಾರಿಕೆಯಲ್ಲಿ ತಯಾರಿಕೆ: ಹರಿವಿನ ಚಿತ್ರ",
  "q5.r":"ಯಾವುದರ ಲೋಹೀಯ ತ್ರಿಜ್ಯ ದೊಡ್ಡದು: {a} ಅಥವಾ {b}?",
  "q5.ie":"ಯಾವುದರ ಮೊದಲ ಅಯಾನೀಕರಣ ಎಂಥಾಲ್ಪಿ ಹೆಚ್ಚು: {a} ಅಥವಾ {b}?",
  "q5.mp":"ಯಾವುದರ ದ್ರವನ ಬಿಂದು ಹೆಚ್ಚು: {a} ಅಥವಾ {b}?",
  "s5.r":"ಶ್ರೇಣಿಯಲ್ಲಿ ತ್ರಿಜ್ಯ ಕಡಿಮೆಯಾಗಿ ನಂತರ ಸ್ಥಿರವಾಗುತ್ತದೆ (3d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ನ್ಯೂಕ್ಲಿಯಸ್ ಅನ್ನು ಮರೆಮಾಡುತ್ತವೆ).",
  "s5.ie":"ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶ ಹೆಚ್ಚಿದಂತೆ I⁠E₁ ನಿಧಾನವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ; Zn (3d¹⁰ 4s²) ಅತಿ ಹೆಚ್ಚು.",
  "s5.mp":"ಹೆಚ್ಚು ಜೋಡಿಯಾಗದ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು → ಬಲವಾದ ಲೋಹೀಯ ಬಂಧ → ಹೆಚ್ಚು ದ್ರವನ ಬಿಂದು.",
  "q6":"ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಕ್ರೋಮೈಟ್ ಅದಿರು ({ore}, 224 g/ಮೋಲ್) ಅನ್ನು {k} (294 g/ಮೋಲ್) ಆಗಿ ಮಾಡುತ್ತಾರೆ. {m} g ಅದಿರಿನಿಂದ ಎಷ್ಟು {k} ಸಿಗುತ್ತದೆ?",
  "s6b":"{ore} → 2 {na} → {k}: 1 ಮೋಲ್ ಅದಿರು 1 ಮೋಲ್ {k} ಕೊಡುತ್ತದೆ",
  "q7":"ಕೈಗಾರಿಕೆಯಲ್ಲಿ {m} g {o2} (87 g/ಮೋಲ್) ಅನ್ನು {k} (158 g/ಮೋಲ್) ಆಗಿ ಮಾಡುತ್ತಾರೆ; ಮ್ಯಾಂಗನೇಟ್ ಅನ್ನು ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಉತ್ಕರ್ಷಿಸುತ್ತಾರೆ. ಎಷ್ಟು {k} ಉಂಟಾಗುತ್ತದೆ?",
  "s7b":"{o2} → {m4} → {k}: 1 ಮೋಲ್‌ನಿಂದ 1 ಮೋಲ್",
  "q8":"{f} ನಲ್ಲಿ {m} ನ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ ಎಷ್ಟು?",
  "u.kj":"kJ/ಮೋಲ್",
  "u.mol":"ಮೋಲ್"
 }
},
kw:{
  en:{law:["transition metal","transition element","d-block","d block","d-electron","oxidation state","magnetic moment","unpaired electron","coloured ion","colored ion"],
    ex:{gem:["gemstone","gem","ruby","emerald","sapphire","jewel"],steel:["steel","stainless","girder","iron beam"],lab:["copper sulphate","copper sulfate","blue vitriol","blue crystals"],exhaust:["car exhaust","exhaust","platinum","palladium","rhodium"],cycle:["bicycle frame", "bike frame", "titanium frame", "cycle frame"],tanning:["leather tanning", "tanning", "tannery",  "chromite"],pinki:[ "pinki", "pyrolusite", "washing vegetables"]},
    param:{c:["concentration"]},db:["chromite","pyrolusite"],
    esc:["scandium"],eti:["titanium"],ev:["vanadium"],ecr:["chromium","chrome"],emn:["manganese"],efe:["iron","ferrous","ferric"],eco:["cobalt"],eni:["nickel"],ecu:["copper","cupric","cuprous"],ezn:["zinc"],
    ox1:["(i)","cuprous"],ox2:["(ii)","2+","+2","ferrous","cupric"],ox3:["(iii)","3+","+3","ferric"],dbp:["chromite", "pyrolusite", "leather tanning", "tannery", "washing vegetables"],mol:["mol"],vtrend:["atomic radius", "atomic radii", "ionisation enthalp", "ionization enthalp", "ionization energ", "ionisation energ", "melting point", "trend"],vprep:["preparation", "how is", "made from", "chromite", "pyrolusite", "manufactur"]},
  es:{law:["metal de transición","metales de transición","elemento de transición","bloque d","estado de oxidación","momento magnético","electrones desapareados"],
    ex:{gem:["gema","piedra preciosa","rubí","esmeralda","zafiro","joya"],steel:["acero","inoxidable","viga"],lab:["sulfato de cobre","vitriolo azul","cristales azules"],exhaust:["tubo de escape","escape del coche","platino","paladio","rodio"],cycle:["cuadro de bicicleta", "bicicleta de titanio"],tanning:["curtido", "curtiembre",  "cromita"],pinki:[ "pirolusita", "lavar verduras"]},
    param:{c:["concentración"]},db:["cromita","pirolusita"],
    esc:["escandio"],eti:["titanio"],ev:["vanadio"],ecr:["cromo"],emn:["manganeso"],efe:["hierro","ferroso","férrico"],eco:["cobalto"],eni:["níquel"],ecu:["cobre","cúprico","cuproso"],ezn:["cinc","zinc"],
    ox1:["cuproso"],ox2:["ferroso","cúprico"],ox3:["férrico"],dbp:["cromita", "pirolusita", "curtido de cuero", "curtiembre", "lavar verduras"],mol:["mol"],vtrend:["radio atómico", "radios atómicos", "entalpía de ionización", "energía de ionización", "punto de fusión", "tendencia"],vprep:["obtención", "preparación", "se obtiene", "cromita", "pirolusita", "fabricación"]},
  hi:{law:["संक्रमण धातु","संक्रमण तत्व","d-खंड","डी-ब्लॉक","ऑक्सीकरण अवस्था","चुंबकीय आघूर्ण","अयुग्मित इलेक्ट्रॉन"],
    ex:{gem:["रत्न","माणिक","पन्ना","नीलम"],steel:["स्टील","इस्पात","जंगरोधी"],lab:["कॉपर सल्फेट","नीला थोथा","तूतिया","नीले क्रिस्टल"],exhaust:["कार का धुआँ","धुएँ","उत्प्रेरक परिवर्तक","प्लैटिनम"],cycle:["साइकिल फ्रेम", "साइकिल का फ्रेम", "टाइटेनियम साइकिल"],tanning:["चमड़ा कमा", "चर्मशोधन",  "क्रोमाइट"],pinki:[ "लाल दवा", "पायरोलुसाइट", "सब्ज़ी धो"]},
    param:{c:["सांद्रता"]},db:["क्रोमाइट","पायरोलुसाइट","संक्रमण धातु","संक्रमण तत्व","d-खंड","डी-ब्लॉक","ऑक्सीकरण अवस्था","चुंबकीय आघूर्ण","अयुग्मित"],
    esc:["स्कैंडियम"],eti:["टाइटेनियम"],ev:["वैनेडियम"],ecr:["क्रोमियम"],emn:["मैंगनीज़","मैंगनीज"],efe:["लोहा","लोहे","लौह","आयरन"],eco:["कोबाल्ट"],eni:["निकेल","निकल"],ecu:["ताँबा","तांबा","ताँबे","तांबे","कॉपर"],ezn:["जस्ता","जस्ते","जिंक","ज़िंक"],
    ox1:[],ox2:[],ox3:[],dbp:["क्रोमाइट", "पायरोलुसाइट", "चमड़ा कमा", "सब्ज़ी धो"],mol:["मोल"],vtrend:["परमाणु त्रिज्या", "आयनन एन्थैल्पी", "आयनन ऊर्जा", "गलनांक", "प्रवृत्ति"],vprep:["बनाना", "बनाने", "विरचन", "क्रोमाइट", "पायरोलुसाइट"]},
  te:{law:["పరివర్తన మూలక","పరివర్తన లోహ","d-బ్లాక్","ఆక్సీకరణ స్థితి","అయస్కాంత భ్రామక","జతకాని ఎలక్ట్రాన్"],
    ex:{gem:["రత్న","కెంపు","పచ్చ","నీలమణి"],steel:["ఉక్కు","స్టీల్"],lab:["కాపర్ సల్ఫేట్","మైలుతుత్తం","నీలి స్ఫటిక"],exhaust:["కారు పొగ","పొగ గొట్టం","ఉత్ప్రేరక పరివర్తక","ప్లాటినం"],cycle:["సైకిల్ ఫ్రేమ్", "టైటానియం సైకిల్"],tanning:["తోళ్ల పరిశ్రమ", "తోలు శుద్ధి",  "క్రోమైట్"],pinki:[ "పైరోలుసైట్", "కూరగాయలు కడ"]},
    param:{c:["గాఢత"]},db:["క్రోమైట్","పైరోలుసైట్","పరివర్తన మూలక","పరివర్తన లోహ","d-బ్లాక్","ఆక్సీకరణ స్థితి","అయస్కాంత భ్రామక","జతకాని ఎలక్ట్రాన్"],
    esc:["స్కాండియం"],eti:["టైటానియం"],ev:["వెనేడియం"],ecr:["క్రోమియం"],emn:["మాంగనీస్"],efe:["ఇనుము","ఇనుప"],eco:["కోబాల్ట్"],eni:["నికెల్"],ecu:["రాగి","కాపర్"],ezn:["జింక్","యశదం"],
    ox1:[],ox2:[],ox3:[],dbp:["క్రోమైట్", "పైరోలుసైట్", "తోళ్ల పరిశ్రమ", "కూరగాయలు కడ"],mol:["మోల్"],vtrend:["పరమాణు వ్యాసార్థ", "అయనీకరణ ఎంథాల్పీ", "అయనీకరణ శక్తి", "ద్రవీభవన స్థాన", "ధోరణి"],vprep:["తయారీ", "తయారు", "క్రోమైట్", "పైరోలుసైట్"]},
  ta:{law:["இடைநிலைத் தனிம","இடைநிலை தனிம","இடைநிலை உலோக","d-தொகுதி","ஆக்சிஜனேற்ற நிலை","காந்தத் திருப்புத்திறன்","இணையாகாத எலக்ட்ரான்"],
    ex:{gem:["இரத்தின","மாணிக்க","மரகத","நீலக்கல்"],steel:["எஃகு","ஸ்டீல்"],lab:["காப்பர் சல்பேட்","மயில்துத்த","நீலப் படிக"],exhaust:["கார் புகை","புகைக்குழாய்","வினைவேக மாற்றி","பிளாட்டினம்"],cycle:["மிதிவண்டிச் சட்ட", "மிதிவண்டி சட்ட", "டைட்டானியம் மிதிவண்டி"],tanning:["தோல் பதனி",  "குரோமைட்"],pinki:[ "பைரோலுசைட்", "காய்கறி கழுவ"]},
    param:{c:["செறிவு"]},db:["குரோமைட்","பைரோலுசைட்","இடைநிலைத் தனிம","இடைநிலை தனிம","இடைநிலை உலோக","d-தொகுதி","ஆக்சிஜனேற்ற நிலை","காந்தத் திருப்புத்திறன்","இணையாகாத"],
    esc:["ஸ்காண்டியம்"],eti:["டைட்டானியம்"],ev:["வனேடியம்"],ecr:["குரோமியம்"],emn:["மாங்கனீசு"],efe:["இரும்பு"],eco:["கோபால்ட்"],eni:["நிக்கல்"],ecu:["தாமிர","செம்பு","காப்பர்"],ezn:["துத்தநாக","ஜிங்க்"],
    ox1:[],ox2:[],ox3:[],dbp:["குரோமைட்", "பைரோலுசைட்", "தோல் பதனி", "காய்கறி கழுவ"],mol:["மோல்"],vtrend:["அணு ஆரம்", "அயனியாக்கும் என்தால்பி", "அயனியாக்கும் ஆற்றல்", "உருகுநிலை", "போக்கு"],vprep:["தயாரிப்பு", "தயாரிக்க", "குரோமைட்", "பைரோலுசைட்"]},
  kn:{law:["ಸಂಕ್ರಮಣ ಧಾತು","ಸಂಕ್ರಮಣ ಲೋಹ","d-ಖಂಡ","ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ","ಕಾಂತೀಯ ಭ್ರಾಮಕ","ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್"],
    ex:{gem:["ರತ್ನ","ಮಾಣಿಕ್ಯ","ಪಚ್ಚೆ","ನೀಲಮಣಿ"],steel:["ಉಕ್ಕು","ಉಕ್ಕಿನ","ಸ್ಟೀಲ್"],lab:["ಕಾಪರ್ ಸಲ್ಫೇಟ್","ಮೈಲುತುತ್ತ","ನೀಲಿ ಹರಳು"],exhaust:["ವಾಹನದ ಹೊಗೆ","ಕಾರಿನ ಹೊಗೆ","ಹೊಗೆ ಕೊಳವೆ","ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ","ಪ್ಲಾಟಿನಂ"],cycle:["ಸೈಕಲ್ ಚೌಕಟ್ಟು", "ಟೈಟಾನಿಯಂ ಸೈಕಲ್"],tanning:["ಚರ್ಮ ಹದ",  "ಕ್ರೋಮೈಟ್"],pinki:[ "ಪೈರೋಲುಸೈಟ್", "ತರಕಾರಿ ತೊಳೆ"]},
    param:{c:["ಸಾರತೆ"]},db:["ಕ್ರೋಮೈಟ್","ಪೈರೋಲುಸೈಟ್","ಸಂಕ್ರಮಣ ಧಾತು","ಸಂಕ್ರಮಣ ಲೋಹ","d-ಖಂಡ","ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ","ಕಾಂತೀಯ ಭ್ರಾಮಕ","ಜೋಡಿಯಾಗದ"],
    esc:["ಸ್ಕ್ಯಾಂಡಿಯಂ"],eti:["ಟೈಟಾನಿಯಂ"],ev:["ವನೇಡಿಯಂ"],ecr:["ಕ್ರೋಮಿಯಂ"],emn:["ಮ್ಯಾಂಗನೀಸ್"],efe:["ಕಬ್ಬಿಣ"],eco:["ಕೋಬಾಲ್ಟ್"],eni:["ನಿಕ್ಕಲ್","ನಿಕಲ್"],ecu:["ತಾಮ್ರ","ಕಾಪರ್"],ezn:["ಸತು","ಜಿಂಕ್"],
    ox1:[],ox2:[],ox3:[],dbp:["ಕ್ರೋಮೈಟ್", "ಪೈರೋಲುಸೈಟ್", "ಚರ್ಮ ಹದ", "ತರಕಾರಿ ತೊಳೆ"],mol:["ಮೋಲ್"],vtrend:["ಪರಮಾಣು ತ್ರಿಜ್ಯ", "ಅಯಾನೀಕರಣ ಎಂಥಾಲ್ಪಿ", "ಅಯಾನೀಕರಣ ಶಕ್ತಿ", "ದ್ರವನ ಬಿಂದು", "ಪ್ರವೃತ್ತಿ"],vprep:["ತಯಾರಿಕೆ", "ತಯಾರಿಸ", "ಕ್ರೋಮೈಟ್", "ಪೈರೋಲುಸೈಟ್"]}
}
});
})(window.TB);
