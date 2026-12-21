// Geologic Time & Radiometric Dating (relative dating rules, parent–daughter ratios, choosing a dating method, the geologic time scale)
// — STEM Arcade Teacher Board topic. One file = one topic (English only). Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='geotime', tx=TB.tr(ID);
// Age from the parent left: t = T½ × log₂(100 ÷ parent %) = T½ × log₂(1 + D/P). Half-lives: C-14 5730 y, K-40 1.25 billion y, U-238 4.47 billion y.
// Usable ranges (usual textbook values): radiocarbon ≈ 100–50 000 y; K–Ar ≈ 100 000 y to 4.6 billion y; U–Pb ≈ 1 million to 4.6 billion y.
// Time scale boundaries (ICS chart, rounded, million years ago): Archean 4031, Proterozoic 2500, Paleozoic 538.8, Mesozoic 251.9, Cenozoic 66.
const TAU=Math.PI*2, EARTH=4.6e9;
const ISO={'C-14':{T:5730,d:'N-14',lo:100,hi:5e4},'K-40':{T:1.25e9,d:'Ar-40',lo:1e5,hi:EARTH},'U-238':{T:4.47e9,d:'Pb-206',lo:1e6,hi:EARTH}};
const EONS=[['hadean',4600,4031,'#6d1b1b'],['archean',4031,2500,'#c2185b'],['proterozoic',2500,538.8,'#ef6c8f'],['phanerozoic',538.8,0,'#7cb342']];
const PER=[['cambrian',538.8,'#7fa056'],['ordovician',485.4,'#009270'],['silurian',443.8,'#b3e1b6'],['devonian',419.2,'#cb8c37'],['carboniferous',358.9,'#67a599'],['permian',298.9,'#f04028'],
  ['triassic',251.9,'#812b92'],['jurassic',201.4,'#34b2c9'],['cretaceous',145,'#7fc64e'],['paleogene',66,'#fd9a52'],['neogene',23.03,'#ffe619'],['quaternary',2.58,'#f9f97f']];
const EXT=[444,372,252,201,66];
const yrs=y=>!isFinite(y)?'—':y<1e4?tx('y0',{n:fmt(y,0)}):y<1e6?tx('y1',{n:fmt(y/1e3,1)}):y<1e9?tx('y2',{n:fmt(y/1e6,y<1e7?2:1)}):tx('y3',{n:fmt(y/1e9,2)});
TB.topic({
id:ID, subj:'earth', ord:13, enOnly:true, short:'t = T½ × log₂(1 + D/P)',
hint:[],
route:[{kw:'gt',s:12}],
formula:'t = T<sub>½</sub> × log<sub>2</sub>(100 ÷ parent %) = T<sub>½</sub> × log<sub>2</sub>(1 + D/P)',
params:{ iso:{l:'p.iso',choice:['C-14','K-40','U-238']}, f:{l:'p.f',u:'%',min:0.5,max:100,step:0.5} },
examples:[
  {id:'layers',set:{iso:'K-40',f:90}},
  {id:'ratio',set:{iso:'U-238',f:55}},
  {id:'choose',set:{iso:'C-14',f:30}},
  {id:'timescale',set:{iso:'U-238',f:93}}
],
calc(p){ const I=ISO[p.iso]||ISO['U-238'], f=clamp(+p.f||100,0.01,100), n=Math.log2(100/f), age=n*I.T, DP=(100-f)/f;
  return {iso:ISO[p.iso]?p.iso:'U-238',I,f,n,age,DP,D:100-f,Ma:age/1e6,old:age>EARTH,ok:age>=I.lo&&age<=I.hi}; },
vals(p,r,ex){ return [[tx('p.iso'),r.iso+' → '+r.I.d],[tx('v.T'),yrs(r.I.T)],[tx('p.f'),fmt(r.f,1)+' %'],[tx('v.D'),fmt(r.D,1)+' %'],[tx('v.DP'),fmt(r.DP,2)],
  [tx('v.n'),fmt(r.n,2)],[tx('v.age'),yrs(r.age)],[tx('v.range'),yrs(r.I.lo)+' – '+yrs(r.I.hi)],[tx('v.ok'),r.old?tx('c.old'):r.ok?tx('c.ok'):tx('c.out')]]; },
simple(p,r,ex){ const f=fmt(r.f,1), n=fmt(r.n,2), T=yrs(r.I.T), a=yrs(r.age), id=ex.id, out=[];
  const name={'C-14':'carbon-14','K-40':'potassium-40','U-238':'uranium-238'}[r.iso];
  out.push({layers:`A canyon wall shows rock layers with a volcanic ash bed. We date the ash with the ${name} clock: ${f} % of its ${r.iso} atoms are left.`,
    ratio:`A tiny crystal started with only ${r.iso} atoms (the <b>parent</b>). Now ${f} % are left; the rest, ${fmt(r.D,1)} %, have turned into ${r.I.d} (the <b>daughter</b>).`,
    choose:`A museum wants to date a sample. We try the ${name} clock: ${f} % of the ${r.iso} atoms are left.`,
    timescale:`A rock is dated with the ${name} clock: ${f} % of its ${r.iso} atoms are left. Where does it fit in Earth's 4.6-billion-year story?`}[id]);
  out.push(id==='layers'?`Lower layers are <b>older</b>. For an age in years we use the <b>half-life</b>: the time for half of the radioactive atoms to change. For ${r.iso} it is ${T}.`
    :`Radioactive atoms change at a steady rate. The <b>half-life</b> is the time for half of them to change. For ${r.iso} it is ${T}.`);
  out.push(r.f>=100?`All the parent atoms are still there: no half-lives have passed, so the age is <b>0</b> (it just formed).`
    :`Halving from 100 % down to ${f} % (100 → 50 → 25 …) takes ${n} steps, so ${r.n<1?`less than one half-life has passed (<b>${n}</b> of one)`:r.n<1.005?'<b>1 half-life</b> has passed':`<b>${n} half-lives</b> have passed`}. Age = ${n} × ${T} ≈ <b>${a}</b>.`);
  let chk=r.old?`That is older than Earth itself (4.6 billion years): <b>impossible</b>, so this reading or clock is wrong.`
    :r.ok?`That is inside the range this clock can date (${yrs(r.I.lo)} to ${yrs(r.I.hi)}), so the answer is trustworthy.`
    :`But this clock only works from ${yrs(r.I.lo)} to ${yrs(r.I.hi)}, so we should <b>choose another clock</b>.`;
  if(id==='choose') chk+=` Carbon-14 only works on things that were once alive.`;
  if(id==='layers'&&!r.old) chk+=` Layers below the ash are older than ${a}; layers above are younger.`;
  if(id==='timescale'&&!r.old){ const Ma=r.age/1e6, per=Ma<=538.8?PER.filter(q=>q[1]>=Ma).pop():null, eon=EONS.find(e=>Ma<=e[1]&&Ma>e[2])||EONS[3];
    chk+=per?` It formed in the <b>${tx('pr.'+per[0])}</b> period.`:` It formed in the <b>${tx('e.'+eon[0])}</b> eon, before animals with shells.`; }
  out.push(chk);
  out.push(`Try it: switch the clock to another isotope with the same ${f} % left, and watch the age change a lot.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{f:fmt(r.f,1),iso:r.iso,d:r.I.d,n:fmt(r.n,2),T:yrs(r.I.T),a:yrs(r.age)})+(r.old?' '+tx('t1old'):''),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?99:t, RO=[];
  if(id==='layers'){
    sky(c,W,H,'#ffcc80','#ffe0b2'); const x0=40, x1=620, top=120, lh=48, cols=['#8d6e63','#d7ccc8','#a1887f','#9e9e9e','#bcaaa4','#c8a27a','#e0c097'];
    const shown=fin?7:Math.min(7,Math.floor((T%9)/0.8)+1), dike=fin||(T%9)>6.2;
    for(let i=0;i<shown;i++){ const y=top+(6-i)*lh; c.fillStyle=i===3?'#757575':cols[i]; c.fillRect(x0,y,x1-x0,lh); if(i===3){ c.fillStyle='rgba(255,255,255,0.5)'; for(let k=0;k<40;k++) c.fillRect(x0+((k*37)%(x1-x0)),y+((k*13)%lh),3,3); } }
    if(shown>=3){ c.strokeStyle='#4e342e'; c.lineWidth=3; c.beginPath(); for(let x=x0;x<=x1;x+=10) c.lineTo(x,top+4*lh+5*Math.sin(x*0.05)); c.stroke(); }
    if(shown>=2){ c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(200,top+5.5*lh,16,8,0,0,TAU); c.fill(); for(let k=-2;k<=2;k++) c.fillRect(200+k*5-1,top+5.5*lh-8,2,16); label(c,tx('c.trilo'),200,top+5.5*lh+30,THEME.ink,11); }
    if(shown>=6){ c.strokeStyle='#3e2723'; c.lineWidth=3; c.beginPath(); for(let a=0;a<12;a+=0.3) c.lineTo(460+a*1.4*Math.cos(a),top+1.5*lh+a*1.4*Math.sin(a)); c.stroke(); label(c,tx('c.ammo'),460,top+1.5*lh+34,THEME.ink,11); }
    if(dike){ c.fillStyle='#c62828'; c.beginPath(); c.moveTo(330,top+7*lh); c.lineTo(350,top+7*lh); c.lineTo(362,top+lh); c.lineTo(342,top+lh); c.closePath(); c.fill(); label(c,tx('c.dike'),352,top-20,THEME.force,12); }
    if(shown>=4) label(c,tx('c.ash',{a:yrs(r.age)}),480,top+3.5*lh,THEME.ink,13);
    arrow(c,900,top+7*lh-10,900,top+20,THEME.gold,null,4); label(c,tx('c.younger'),800,top+30,THEME.gold,12); label(c,tx('c.older'),800,top+7*lh-20,THEME.gold,12);
    c.fillStyle=THEME.panel; rr(c,660,200,290,150,12); c.fill(); c.font='800 12px '+CF; c.textAlign='left'; c.fillStyle=THEME.ink;
    [tx('c.above',{a:yrs(r.age)}),tx('c.below',{a:yrs(r.age)}),tx('c.cut'),tx('c.unconf')].forEach((s,i)=>c.fillText(s,672,228+i*32,268));
    RO.push(tx('c.ashbed')+': '+r.iso+' '+fmt(r.f,1)+' %',tx('v.age')+': '+yrs(r.age));
  } else if(id==='ratio'){
    sky(c,W,H,THEME.sky2,THEME.sky);
    // zircon crystal with 64 atoms: parents turn into daughters as time runs to the sample's age
    const N=64, tf=fin?1:clamp(((T%7)/5),0,1), nNow=Math.min(r.n,8)*tf, keep=Math.round(N*Math.pow(0.5,nNow)), cx=210, cy=290;
    c.fillStyle='rgba(255,183,77,0.35)'; c.strokeStyle='#ef6c00'; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy-210); c.lineTo(cx+110,cy-130); c.lineTo(cx+110,cy+130); c.lineTo(cx,cy+210); c.lineTo(cx-110,cy+130); c.lineTo(cx-110,cy-130); c.closePath(); c.fill(); c.stroke();
    for(let i=0;i<N;i++){ const gx=cx-84+(i%8)*24+(fin?0:1.5*Math.sin(T*9+i)), gy=cy-84+Math.floor(i/8)*24+(fin?0:1.5*Math.cos(T*7+i*2)), par=((i*37)%N)<keep; c.fillStyle=par?THEME.gold:THEME.vel; c.beginPath(); c.arc(gx,gy,par?8:6,0,TAU); c.fill(); }
    label(c,tx('c.zircon'),cx,cy+236,THEME.ink,12); label(c,r.iso+' ● '+keep,cx-60,40,THEME.gold,13); label(c,r.I.d+' ● '+(N-keep),cx+70,40,THEME.vel,13);
    // decay graph: parent % against half-lives
    c.fillStyle=THEME.panel; rr(c,400,150,550,370,14); c.fill(); const gx0=450, gy0=470, gw=470, gh=280, X=n=>gx0+n/6*gw, Y=pc=>gy0-pc/100*gh;
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx0,gy0-gh); c.lineTo(gx0,gy0); c.lineTo(gx0+gw,gy0); c.stroke();
    c.font='800 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; for(let k=0;k<=6;k++) c.fillText(k+'',X(k),gy0+18); c.fillText(tx('c.hl'),gx0+gw/2,gy0+38,300);
    c.textAlign='right'; [0,25,50,100].forEach(v=>c.fillText(v+' %',gx0-6,Y(v)+4));
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let n=0;n<=6;n+=0.05) c.lineTo(X(n),Y(100*Math.pow(0.5,n))); c.stroke();
    c.strokeStyle=THEME.vel; c.beginPath(); for(let n=0;n<=6;n+=0.05) c.lineTo(X(n),Y(100-100*Math.pow(0.5,n))); c.stroke();
    const nn=Math.min(r.n,6); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(nn),Y(Math.max(r.f,100*Math.pow(0.5,6))),7,0,TAU); c.fill(); c.setLineDash([4,4]); c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(X(nn),gy0); c.lineTo(X(nn),Y(r.f)); c.stroke(); c.setLineDash([]);
    label(c,tx('c.parent'),gx0+70,Y(92),THEME.gold,12); label(c,tx('c.daughter'),gx0+gw-70,Y(92),THEME.vel,12);
    RO.push('D/P = '+fmt(r.D,1)+' ÷ '+fmt(r.f,1)+' = '+fmt(r.DP,2),tx('v.n')+': '+fmt(r.n,2),tx('v.age')+': '+yrs(r.age));
  } else if(id==='choose'){
    sky(c,W,H,'#263238','#37474f'); const L0=1, L1=10, gx0=170, gw=740, X=y=>gx0+(Math.log10(clamp(y,10,1e10))-L0)/(L1-L0)*gw;
    c.font='800 12px '+CF; c.textAlign='center'; c.fillStyle='#cfd8dc'; for(let e=1;e<=10;e++){ c.fillRect(X(10**e),150,1,300); c.fillText(e<=3?fmt(10**e,0):e<6?fmt(10**(e-3),0)+'k':e<9?fmt(10**(e-6),0)+' M':fmt(10**(e-9),0)+' B',X(10**e),470); }
    c.fillText(tx('c.axis'),gx0+gw/2,495,400);
    const rows=[['C-14','🪵','c.wood'],['K-40','🌋','c.ashs'],['U-238','💎','c.zirc']];
    rows.forEach(([k,e,lab],i)=>{ const I=ISO[k], y=190+i*90, on=k===r.iso; c.fillStyle=on?THEME.gold:'rgba(255,255,255,0.25)'; rr(c,X(I.lo),y,X(I.hi)-X(I.lo),30,8); c.fill();
      c.textAlign='left'; c.font='26px '+CF; c.fillStyle='#fff'; c.fillText(e,20,y+26); c.font='800 13px '+CF; c.fillText(k,56,y+12,110); c.fillStyle='#b0bec5'; c.font='800 11px '+CF; c.fillText(tx(lab),56,y+30,110); });
    c.strokeStyle='#ef9a9a'; c.setLineDash([6,4]); c.lineWidth=2; c.beginPath(); c.moveTo(X(EARTH),140); c.lineTo(X(EARTH),455); c.stroke(); c.setLineDash([]); label(c,tx('c.earth'),X(EARTH)-40,130,'#ef9a9a',11);
    const xm=X(r.age), pul=fin?1:0.6+0.4*Math.sin(T*5); c.strokeStyle=r.old?THEME.force:THEME.good; c.lineWidth=3*pul+1; c.beginPath(); c.moveTo(xm,160); c.lineTo(xm,450); c.stroke();
    const sweep=fin?xm:gx0+((T*120)%gw); c.fillStyle='rgba(255,255,255,0.12)'; c.fillRect(sweep-3,150,6,300);
    label(c,r.old?tx('c.old'):r.ok?tx('c.ok'):tx('c.out'),clamp(xm,200,760),168,r.old||!r.ok?THEME.force:THEME.good,13);
    RO.push(r.iso+': '+fmt(r.f,1)+' % '+tx('c.left'),tx('v.age')+': '+yrs(r.age),tx('v.range')+': '+yrs(r.I.lo)+' – '+yrs(r.I.hi));
  } else { // timescale
    sky(c,W,H,THEME.sky2,THEME.sky); const y0=40, y1=520, Yall=ma=>y0+(4600-ma)/4600*(y1-y0), Yp=ma=>y0+(538.8-ma)/538.8*(y1-y0);
    EONS.forEach(([k,a,b,col])=>{ c.fillStyle=col; c.fillRect(60,Yall(a),90,Yall(b)-Yall(a)); c.fillStyle='#fff'; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(tx('e.'+k),105,(Yall(a)+Yall(b))/2+4,86); });
    c.strokeStyle=THEME.ink; c.lineWidth=1; c.beginPath(); c.moveTo(150,Yall(538.8)); c.lineTo(300,y0); c.moveTo(150,y1); c.lineTo(300,y1); c.stroke();
    PER.forEach(([k,a,col],i)=>{ const b=i<PER.length-1?PER[i+1][1]:0; c.fillStyle=col; c.fillRect(300,Yp(a),110,Math.max(Yp(b)-Yp(a),1)); if(Yp(b)-Yp(a)>14){ c.fillStyle='#212121'; c.font='800 11px '+CF; c.textAlign='center'; c.fillText(tx('pr.'+k),355,(Yp(a)+Yp(b))/2+4,106); } });
    label(c,tx('c.paleo'),470,Yp(400),THEME.ink,11); label(c,tx('c.meso'),470,Yp(160),THEME.ink,11); label(c,tx('c.ceno'),470,Yp(30),THEME.ink,11);
    EXT.forEach(m=>{ c.fillStyle=THEME.force; c.fillRect(296,Yp(m)-1,118,2); }); label(c,tx('c.ext'),560,Yp(252),THEME.force,11);
    // the dated rock: a marker slides down from today to its age
    const ma=Math.min(r.Ma,4600), mv=fin?1:clamp((T%6)/3,0,1), mNow=ma*mv; c.fillStyle=THEME.gold; c.beginPath(); c.arc(56,Yall(mNow),8,0,TAU); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=2; c.globalAlpha=fin?1:0.5+0.5*Math.sin(T*4); c.beginPath(); c.arc(56,Yall(mNow),13,0,TAU); c.stroke(); c.globalAlpha=1; arrow(c,30,Yall(mNow),48,Yall(mNow),THEME.gold,null,3);
    if(ma<=538.8){ c.beginPath(); c.arc(420,Yp(mNow),8,0,TAU); c.fill(); }
    const per=PER.find((q,i)=>ma<=q[1]&&ma>(i<PER.length-1?PER[i+1][1]:-1)), eon=EONS.find(e=>ma<=e[1]&&ma>=e[2]);
    c.fillStyle=THEME.panel; rr(c,620,170,330,200,12); c.fill(); c.font='800 13px '+CF; c.textAlign='left'; c.fillStyle=THEME.ink;
    [tx('v.age')+': '+yrs(r.age),tx('c.eon')+': '+(r.old?'—':tx('e.'+(eon||EONS[0])[0])),tx('c.period')+': '+(ma<=538.8&&per?tx('pr.'+per[0]):'—'),tx('c.frac',{p:fmt(Math.min(r.age/EARTH*100,100),1)})].forEach((s,i)=>c.fillText(s,636,204+i*34,300));
    c.fillStyle=THEME.muted; c.fillText(tx('c.phan'),636,350,300);
    RO.push(r.iso+': '+fmt(r.f,1)+' % '+tx('c.left'),tx('v.age')+': '+yrs(r.age));
  }
  if(r.old) RO.push('⚠ '+tx('c.old'));
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:fmt(r.f,1),iso:r.iso,d:r.I.d,T:yrs(r.I.T)}),steps:[`D/P = ${fmt(r.D,1)} ÷ ${fmt(r.f,1)} = ${fmt(r.DP,2)}`,`n = log₂(1 + ${fmt(r.DP,2)}) = ${fmt(r.n,2)} ${tx('c.hl2')}`,
    tx('s1c',{n:fmt(r.n,2),T:yrs(r.I.T),a:yrs(r.age)})],ans:yrs(r.age)+(r.old?' '+tx('a1old'):'')};
  const m2=pick([80,64,160,200]), k2=pick([1,2,3,4]); const q2={q:tx('q2',{m:m2,k:k2}),steps:[`${m2} × (½)^${k2} = ${m2} ÷ ${2**k2}`,`= ${fmt(m2/2**k2)} g`],ans:fmt(m2/2**k2)+' g'};
  const f3=pick([50,25,12.5,6.25]), n3=Math.log2(100/f3); const q3={q:tx('q3',{f:f3}),steps:[tx('s3a',{f:f3,n:n3}),`${n3} × 5730 = ${fmt(n3*5730,0)}`],ans:yrs(n3*5730)};
  const c4=pick([['U-238',1],['K-40',1],['K-40',3],['K-40',7],['U-238',0.25]]), I4=ISO[c4[0]], n4=Math.log2(1+c4[1]);
  const q4={q:tx('q4',{iso:c4[0],d:I4.d,r:c4[1]}),steps:[`n = log₂(1 + ${c4[1]}) = ${fmt(n4,2)}`,`t = ${fmt(n4,2)} × ${yrs(I4.T)} = ${yrs(n4*I4.T)}`],ans:yrs(n4*I4.T)};
  return [cur,q2,q3,q4];
},
// isotope words pick the clock; "55%" → parent left ("75% decayed" → 25 % left); "3 half-lives" → parent left = 100 ÷ 2³
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  if(/carbon|c-14|c14|radiocarbon/.test(raw)) setP('iso','C-14'); else if(/potassium|k-40|k40|argon/.test(raw)) setP('iso','K-40'); else if(/uranium|u-238|u238|zircon|lead-206|pb-206/.test(raw)) setP('iso','U-238');
  nums.forEach(n=>{ if(n.kind==='used') return; const b=raw.slice(0,n.at), a=raw.slice(n.at).replace(/^-?[\d.]+/,'').trim();
    if([14,40,238,206,235,207,39].includes(Math.abs(n.v))&&/\b(c|k|u|n|pb|ar|carbon|potassium|uranium|argon|lead|nitrogen)\s?$/.test(b)){ n.kind='used'; return; }
    if(/^%/.test(a)){ const dec=/^%[^%\d]{0,40}(decayed|turned into|daughter|gone)/.test(a.replace(/-\d+/g,''))&&!/^%[^%\d]{0,30}(left|remain)/.test(a.replace(/-\d+/g,'')); setP('f',dec?100-n.v:n.v); n.kind='used'; return; }
    if(/^half[- ]?li/.test(a)){ setP('f',100/2**n.v,tx('und.hl',{n:fmt(n.v),f:fmt(100/2**n.v,2)})); n.kind='used'; } }); },
tests:[
  ["en","relative dating of rock layers: law of superposition and a volcanic ash bed with 90% of its potassium-40 left","layers",{"iso":"K-40","f":90}],
  ["en","parent and daughter atoms in a zircon crystal: 55% of the uranium-238 remains","ratio",{"iso":"U-238","f":55}],
  ["en","choosing a dating method by its dating range: a sample with 1% of its carbon-14 left","choose",{"iso":"C-14","f":1}],
  ["en","geologic time scale with eons, eras, periods and mass extinctions: a rock with 93% of its uranium-238 left","timescale",{"iso":"U-238","f":93}],
  ["en","now halve the parent","timescale",{"f":46.5}],
  ["en","radiometric dating of an ash layer where 75% of the potassium-40 has decayed","layers",{"iso":"K-40","f":25}]
],
i18n:{
 en:{
  "name":"Geologic Time & Radiometric Dating",
  "fsub":"t = age, T<sub>½</sub> = half-life of the parent isotope, parent % = parent atoms left, D/P = daughter ÷ parent atoms; each half-life halves what is left",
  "idea":"Geologists date rocks in two ways. Relative dating puts events in order: lower layers are older (superposition), and anything that cuts through rock is younger than it. Absolute dating gives an age in years: radioactive parent atoms in a mineral change into daughter atoms at a steady rate, so the daughter-to-parent ratio works like a clock. Together they built the geologic time scale of eons, eras and periods across Earth's 4.6 billion years.",
  "p.iso":"clock (parent → daughter)","p.f":"parent atoms left",
  "ex.layers":"🏜️ Canyon layers: relative dating","ex.ratio":"🔬 Parent & daughter atoms in a crystal","ex.choose":"🏛️ Museum: choosing the right clock","ex.timescale":"🦕 The geologic time scale",
  "v.T":"half-life","v.D":"daughter atoms","v.DP":"daughter ÷ parent","v.n":"half-lives passed","v.age":"age","v.range":"this clock can date","v.ok":"check",
  "y0":"{n} years","y1":"{n} thousand years","y2":"{n} million years","y3":"{n} billion years",
  "c.old":"older than Earth: impossible!","c.ok":"inside this clock's range","c.out":"outside this clock's range",
  "t1":"{f}% of the {iso} is left, so {n} half-lives have passed. With a half-life of {T}, the age is about {a}.","t1old":"That is older than Earth itself, so this clock and reading cannot be right.",
  "t2.layers":"Rules of relative dating: layers are laid down flat, oldest at the bottom (superposition); a dike or fault is younger than every layer it cuts; a wavy erosion surface (unconformity) marks missing time. Index fossils, which lived for a short time but spread widely, match layers in different places.",
  "t3.layers":"Ask: the ash bed is dated, but the fossils are in sandstone that cannot be dated directly. What can you say about the age of a fossil found just below the ash? Just above it?",
  "t4.layers":"The Grand Canyon (USA) exposes nearly 2 billion years of Earth history in about 1.8 km of cliffs; India's Vindhyan and Cuddapah basins hold layered sedimentary rocks more than a billion years old. See The Rock Cycle for how the layers form.",
  "t2.ratio":"Why the ratio is a clock: each parent atom has a fixed chance of decaying per year, so half of them change in one half-life, half of the rest in the next, and so on. Heat, pressure and chemistry do not change this rate. Counting daughters and parents gives D/P, and t = T½ × log₂(1 + D/P).",
  "t3.ratio":"Ask: a crystal has 3 daughter atoms for every parent atom. How many half-lives have passed? (Parent left = ¼, so 2.)",
  "t4.ratio":"Zircon crystals are ideal: they take in uranium but reject lead when they form, so all the lead-206 inside came from decay. The oldest known zircons, from Western Australia, are about 4.4 billion years old.",
  "t2.choose":"Pick a clock that ticks at the right speed: carbon-14 (half-life 5730 years) only works on things that were once alive and up to about 50 000 years old. Volcanic rocks and crystals millions to billions of years old need potassium-40 or uranium-238.",
  "t3.choose":"Ask: why can't a 70-million-year-old dinosaur bone be carbon-dated? How do scientists date it instead? (Date the volcanic ash layers above and below it.)",
  "t4.choose":"Labs use mass spectrometers to count atoms of each isotope. Results come with an error range, and good studies check one method against another.",
  "t2.timescale":"The time scale is split into eons, eras and periods. Many boundaries mark big changes in life, such as the five mass extinctions; the end of the Cretaceous, 66 million years ago, ended the non-bird dinosaurs. Radiometric dates of ash layers pin each boundary to an age.",
  "t3.timescale":"Ask: animals with shells and skeletons appear only in the last 539 million years. What fraction of Earth's history is that? (About 12%.)",
  "t4.timescale":"Humans (Homo sapiens) appeared only about 300 000 years ago, in the last 0.007% of Earth's history. The International Commission on Stratigraphy keeps the official time scale and updates it as dates improve.",
  "q1":"On the board: a sample has {f}% of its {iso} left (it decays to {d}; half-life {T}). Find D/P, the number of half-lives and the age.",
  "s1c":"t = {n} × {T} = {a}","c.hl2":"half-lives","a1old":"(older than Earth: impossible)",
  "q2":"A rock starts with {m} g of a radioactive parent isotope. How much parent is left after {k} half-lives?",
  "q3":"A piece of charcoal from an ancient fire has {f}% of the carbon-14 of living wood. How old is it? (half-life 5730 years)",
  "s3a":"{f}% left = {n} half-lives",
  "q4":"A volcanic rock has a daughter-to-parent ratio D/P = {r} ({d} atoms per {iso} atom). How old is it?",
  "und.hl":"{n} half-lives → {f}% parent left",
  "c.trilo":"index fossil","c.ammo":"index fossil","c.dike":"dike cuts the layers","c.ash":"ash bed: {a}","c.younger":"younger","c.older":"older","c.ashbed":"ash bed",
  "c.above":"above the ash: younger than {a}","c.below":"below the ash: older than {a}","c.cut":"the dike is younger than all it cuts","c.unconf":"wavy line: erosion, missing time",
  "c.zircon":"zircon crystal","c.hl":"half-lives passed","c.parent":"parent","c.daughter":"daughter",
  "c.axis":"age (years, each step × 10)","c.wood":"once-living things","c.ashs":"volcanic rocks","c.zirc":"crystals, oldest rocks","c.earth":"age of Earth","c.left":"left",
  "e.hadean":"Hadean","e.archean":"Archean","e.proterozoic":"Proterozoic","e.phanerozoic":"Phanerozoic",
  "pr.cambrian":"Cambrian","pr.ordovician":"Ordovician","pr.silurian":"Silurian","pr.devonian":"Devonian","pr.carboniferous":"Carboniferous","pr.permian":"Permian","pr.triassic":"Triassic","pr.jurassic":"Jurassic","pr.cretaceous":"Cretaceous","pr.paleogene":"Paleogene","pr.neogene":"Neogene","pr.quaternary":"Quaternary",
  "c.paleo":"Paleozoic era","c.meso":"Mesozoic era","c.ceno":"Cenozoic era","c.ext":"mass extinctions","c.eon":"eon","c.period":"period","c.frac":"{p}% of Earth's age","c.phan":"Phanerozoic: last 539 million years"
 }
},
kw:{
  en:{law:["geologic time","geological time","time scale","radiometric","relative dating","absolute dating","superposition","index fossil","unconformit","cross-cutting","parent isotope","daughter isotope","mass extinction","eons","age of a rock","dating method"],
    ex:{layers:["rock layers","superposition","relative dating","cross-cutting","unconformit","index fossil","canyon","ash bed","ash layer"],ratio:["parent and daughter","daughter atoms","parent atoms","daughter isotope","zircon"],
      choose:["dating method","which clock","dating range","dinosaur bone"],timescale:["time scale","eons","mass extinction","cambrian","jurassic","cretaceous"]},
    param:{f:["parent"]},
    gt:["geologic time","geological time","time scale","radiometric","relative dating","absolute dating","index fossil","unconformit","cross-cutting","parent and daughter","dating method","dating range","mass extinction","eons","eras and periods"]}
}
});
})(window.TB);
