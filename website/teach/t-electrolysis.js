// Electrolysis & Faraday's Laws — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='electrolysis', tx=TB.tr(ID);
const F=96500, VM=24; // C per mol of electrons; L per mol of gas at room temperature
const IONS=['Ag⁺','Cu²⁺','H⁺','Al³⁺'], MM=[108,63.5,2,27], Z=[1,2,2,3];   // H⁺: the product is H₂ (M = 2, 2 electrons)
const HE=['Ag⁺ + e⁻ → Ag','Cu²⁺ + 2e⁻ → Cu','2H⁺ + 2e⁻ → H₂','Al³⁺ + 3e⁻ → Al'];
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const num=x=>x>=0.01?fmt(x):fmt(x,4);
TB.topic({
id:ID, subj:'chem', ord:8, short:"m = M·I·t ÷ (n·F)",
hint:["amp"],
formula:'m = M × I × t ÷ (n × F)',
params:{ ion:{l:'p.ion',choice:IONS}, I:{l:'p.I',u:'A',min:0.1,max:1000,step:0.1,kind:'amp'}, t:{l:'p.t',u:'h',min:0.05,max:24,step:0.05} },
examples:[
  {id:'plating',set:{ion:'Ag⁺',I:2,t:0.5}},
  {id:'refining',set:{ion:'Cu²⁺',I:10,t:2}},
  {id:'water',set:{ion:'H⁺',I:2,t:1}},
  {id:'smelting',set:{ion:'Al³⁺',I:1000,t:24}}
],
calc(p){ const i=Math.max(0,IONS.indexOf(p.ion)), s=p.t*3600, Q=p.I*s, ne=Q/F, nM=ne/Z[i], m=nM*MM[i];
  return {i,s,Q,ne,nM,m,M:MM[i],z:Z[i],VH:i===2?nM*VM:0}; },
vals(p,r){ const mol=tx('u.mol'); const v=[['I',fmt(p.I)+' A'],['t',fmt(p.t)+' h = '+fmt(r.s)+' s'],[tx('v.Q'),fmt(r.Q)+' C'],[tx('v.ne'),num(r.ne)+' '+mol],
    [tx('v.M'),r.M+' g/'+mol+', n = '+r.z],[tx('v.m'),fmt(r.m)+' g'+(r.m>=1000?' = '+fmt(r.m/1000)+' kg':'')]];
  if(r.i===2) v.push([tx('v.vol'),'H₂ '+fmt(r.VH)+' L + O₂ '+fmt(r.VH/2)+' L']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const sb=tx('sb.'+r.i), I=fmt(p.I), out=[], S=(k,v)=>tx('sw.'+k,v), amt=x=>x<0.1?S('amtMm',{x:fmt(x*1000)}):S('amtMol',{x:fmt(x)}),
    mass=r.m>=1000?`${fmt(r.m)} g = ${fmt(r.m/1000)} kg`:r.m<0.1?`${fmt(r.m*1000)} mg`:`${fmt(r.m)} g`;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and substances are filled in with {placeholders}.
  out.push(S('ex_'+(['plating','refining','water','smelting'].includes(ex.id)?ex.id:'plating'))+' '+S(p.t===1?'cur1':'curN',{I,t:fmt(p.t)}));
  out.push(r.i===2?S('cathH',{ion:IONS[r.i],sb}):S(r.z>1?'cathN':'cath1',{ion:IONS[r.i],sb,z:r.z}));
  out.push(S('charge',{I,s:fmt(r.s),Q:fmt(r.Q),amt:amt(r.ne)}));
  out.push(S(r.i===2?'mkH':r.z>1?'mkN':'mk1',{z:r.z,sb})+': '+(r.nM<0.1?S(r.m>=0.1?'mSmallG':'mSmall',{x:fmt(r.nM*1000),sb,M:r.M,mg:fmt(r.m*1000),g:fmt(r.m)}):S('mBig',{x:fmt(r.nM),sb,M:r.M,mass}))
    +(r.i===2?' '+(r.VH<1?S('gasMl',{v:fmt(r.VH*1000),o:fmt(r.VH*500)}):S('gasL',{v:fmt(r.VH),o:fmt(r.VH/2)})):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{I:fmt(p.I),s:fmt(r.s),Q:fmt(r.Q),ne:num(r.ne)}),tx('t2',{he:HE[r.i],nM:num(r.nM),sb:tx('sb.'+r.i),M:r.M,m:fmt(r.m)}),tx('t3'),
  tx('t4.'+ex.id,{m:fmt(r.m),VH:fmt(r.VH),VO:fmt(r.VH/2)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const i=r.i, e=t>=999?1:clamp((t%6)/4.5,0,1), sp=0.5+0.25*Math.log10(1+p.I), th=clamp(2+5*Math.log10(1+r.m),2,26);
  const bx=80, by=150, bw=470, bh=300, ly=185, yb=by+bh, CX=195, AX=435;
  const fr=u=>u-Math.floor(u);
  // cell
  if(i===3){ c.fillStyle='#546e7a'; c.fillRect(bx-12,by,bw+24,bh+12); c.fillStyle='#263238'; c.fillRect(bx,by,bw,bh); }
  c.fillStyle=['rgba(200,220,240,0.5)','rgba(30,120,220,0.5)','rgba(170,220,255,0.45)','rgba(255,130,30,0.8)'][i]; c.fillRect(bx+4,ly,bw-8,yb-ly-4);
  if(i!==3){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,yb); c.lineTo(bx+bw,yb); c.lineTo(bx+bw,by); c.stroke(); }
  // power supply and wires: − terminal feeds the cathode, + terminal the anode
  c.fillStyle=THEME.panel; rr(c,240,30,160,62,10); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,240,30,160,62,10); c.stroke();
  c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.vel; c.fillText('−',265,62); c.fillStyle=THEME.force; c.fillText('+',375,62); c.textBaseline='alphabetic';
  label(c,fmt(p.I)+' A',320,61,THEME.gold,17);
  const catTop=i===3?yb-6:i===2?205:120, wire=[[AX,i===3?160:120],[AX,100],[375,100],[375,92]], wire2=[[265,92],[265,100],[i===3?bx-30:CX,100],[i===3?bx-30:CX,i===3?yb-20:catTop]];
  c.strokeStyle=THEME.ink; c.lineWidth=3; [wire,wire2].forEach(w=>{ c.beginPath(); w.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); });
  if(i===3){ c.beginPath(); c.moveTo(bx-30,yb-20); c.lineTo(bx+4,yb-20); c.stroke(); c.beginPath(); c.moveTo(AX-150,120); c.lineTo(AX,120); c.moveTo(AX-150,120); c.lineTo(AX-150,160); c.stroke(); }
  // electrons run along the wires: anode → supply → cathode
  const along=(w,u)=>{ let L=0; const seg=[]; for(let k=1;k<w.length;k++){ const d=Math.hypot(w[k][0]-w[k-1][0],w[k][1]-w[k-1][1]); seg.push(d); L+=d; } let s=u*L;
    for(let k=1;k<w.length;k++){ if(s<=seg[k-1]){ const f=s/seg[k-1]; return [w[k-1][0]+(w[k][0]-w[k-1][0])*f,w[k-1][1]+(w[k][1]-w[k-1][1])*f]; } s-=seg[k-1]; } return w[w.length-1]; };
  c.fillStyle=THEME.gold; for(let k=0;k<5;k++){ const u=fr(k/5+t*0.25*sp); [along(wire,u),along(wire2,u)].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }); }
  label(c,'e⁻',(i===3?bx-30:CX)-22,112,THEME.gold,14);
  // ions: positive ions drift to the cathode, negative ions to the anode
  const ion=(x,y,col,s)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.fillStyle='#111'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y+1); c.textBaseline='alphabetic'; };
  for(let k=0;k<8;k++){ const u=fr(k*0.137+t*0.12*sp), y0=215+((k*41)%200);
    if(i===3){ ion(160+k*45,250+u*(yb-60-250),'#ffe082','+'); ion(150+k*45+20,yb-70-u*(yb-70-290),'#90caf9','−'); }
    else { ion(AX-30-(AX-CX-60)*u,y0+5*Math.sin(t*2+k),'#ffe082','+'); ion(CX+30+(AX-CX-60)*u,((y0+97)%200)+215,'#90caf9','−'); } }
  // electrodes
  if(i===0){ const g=Math.round(140+110*e); c.fillStyle='#cfd8dc'; c.fillRect(AX-16,120,32-10*e*clamp(r.m/40,0,1),280);
    c.fillStyle=`rgb(${g},${g+5},${g+10})`; c.fillRect(CX-6,120,12,170); c.beginPath(); c.ellipse(CX,330,32,50,0,0,7); c.fill();
    c.strokeStyle='#fff'; c.lineWidth=1+th*0.25*e; c.beginPath(); c.ellipse(CX,330,32,50,0,0,7); c.stroke(); }
  else if(i===1){ const aw=46*(1-0.35*e*clamp(r.m/50,0.2,1)); c.fillStyle='#8d5a3b'; c.fillRect(AX-aw/2,120,aw,300); c.fillStyle='#4e342e'; for(let k=0;k<6;k++) c.fillRect(AX-aw/2+4+((k*13)%Math.max(4,aw-10)),150+k*40,5,5);
    const cw=6+th*e; c.fillStyle='#e07b39'; c.fillRect(CX-cw/2,120,cw,300);
    c.fillStyle='#5d4037'; for(let k=0;k<Math.round(10*e);k++){ c.beginPath(); c.arc(AX-30+k*7,yb-10-(k%2)*4,4,0,7); c.fill(); }
    label(c,tx('c.mud'),AX+60,yb-26,THEME.muted,13); }
  else if(i===2){ const fH=clamp(0.2+0.2*Math.log10(1+r.VH*10),0.2,0.95)*e, tube=(x,f,g)=>{ c.fillStyle='rgba(255,255,255,0.18)'; c.fillRect(x-24,200,48,230);
      c.fillStyle='rgba(255,255,255,0.7)'; c.fillRect(x-22,202,44,226*f); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x-24,430); c.lineTo(x-24,200); c.lineTo(x+24,200); c.lineTo(x+24,430); c.stroke();
      c.fillStyle='rgba(255,255,255,0.85)'; for(let k=0;k<6;k++){ const y=420-fr(k/6+t*0.5*sp)*(220-226*f); c.beginPath(); c.arc(x-8+(k%3)*8,y,3,0,7); c.fill(); } };
    c.fillStyle='#424242'; c.fillRect(CX-5,330,10,110); c.fillRect(AX-5,330,10,110); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(CX,205); c.lineTo(CX,330); c.moveTo(AX,120); c.lineTo(AX,330); c.stroke();
    tube(CX,fH,'H₂'); tube(AX,fH/2,'O₂');
    label(c,'H₂ · '+fmt(r.VH)+' L',CX,175,THEME.vel,15); label(c,'O₂ · '+fmt(r.VH/2)+' L',AX,175,THEME.force,15); }
  else { const al=8+th*1.3*e; c.fillStyle='#cfd8dc'; c.fillRect(bx+4,yb-4-al,bw-8,al);
    c.fillStyle='#212121'; [AX-150,AX].forEach(x=>{ c.fillRect(x-45,160,90,110); });
    c.fillStyle='rgba(255,255,255,0.5)'; for(let k=0;k<8;k++){ const x=(k<4?AX-150:AX)-30+(k%4)*20, y=275-fr(k*0.23+t*0.4*sp)*90; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    label(c,tx('c.melt')+' Al',bx+bw/2,yb-14-al,THEME.ink,13); }
  label(c,HE[i],(bx+bx+bw)/2,i===2?140:i===3?140:138,THEME.good,16);
  label(c,tx('c.cat'),i===3?bx+90:CX,488,THEME.vel,15); label(c,tx('c.an'),AX,520,THEME.force,15);
  // the working
  const mol=tx('u.mol');
  readout(c,['Q = I × t = '+fmt(p.I)+' × '+fmt(r.s)+' = '+fmt(r.Q)+' C',tx('c.ne',{n:num(r.ne)}),'m = M × I × t ÷ (n × F)','= '+r.M+' × '+fmt(p.I)+' × '+fmt(r.s)+' ÷ ('+r.z+' × 96,500)','= '+fmt(r.m)+' g'],590,40);
  label(c,'m = '+(r.m>=1000?fmt(r.m/1000)+' kg':fmt(r.m)+' g')+' '+(i===2?'H₂':['Ag','Cu','','Al'][i]),770,250,THEME.gold,24);
  const px=620, pw=300, py=330; c.fillStyle=THEME.panel; rr(c,px-10,py-30,pw+20,90,10); c.fill();
  c.fillStyle=THEME.grid; c.fillRect(px,py,pw,18); c.fillStyle=THEME.good; c.fillRect(px,py,pw*e,18); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(px,py,pw,18);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.time')+': '+fmt(p.t*e,2)+' / '+fmt(p.t)+' h',px,py-10,pw);
  c.fillText('m ≈ '+fmt(r.m*e)+' g',px,py+44,pw);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{I:fmt(p.I),t:fmt(p.t),sb:tx('sb.'+r.i)}),steps:[tx('sQ',{t:fmt(p.t),s:fmt(r.s),Q:fmt(r.Q)}),'m = M × I × t ÷ (n × F)',`m = ${r.M} × ${fmt(p.I)} × ${fmt(r.s)} ÷ (${r.z} × 96,500)`],ans:`m = ${fmt(r.m)} g`};
  const I2=pick([0.5,1,2]), mn=pick([10,30,60]), m2=108*I2*mn*60/F;
  const q2={q:tx('q2',{I:I2,min:mn}),steps:[tx('sQ',{t:fmt(mn/60,3),s:mn*60,Q:fmt(I2*mn*60)}),'m = M × I × t ÷ (n × F)',`m = 108 × ${I2} × ${mn*60} ÷ (1 × 96,500)`],ans:`m = ${fmt(m2)} g`};
  const nc=pick([0.25,0.5,1]), m3=nc*63.5, I3=pick([2,5,10]), s3=m3*2*F/(63.5*I3);
  const q3={q:tx('q3',{I:I3,m:fmt(m3)}),steps:['t = m × n × F ÷ (M × I)',`t = ${fmt(m3)} × 2 × 96,500 ÷ (63.5 × ${I3}) = ${fmt(s3)} s`,tx('s3b',{s:fmt(s3),h:fmt(s3/3600,2)})],ans:tx('a3',{h:fmt(s3/3600,2)})};
  const kg=pick([1,2,5]), I4=kg*1000*3*F/(27*86400);
  const q4={q:tx('q4',{kg}),steps:['t = 24 × 3600 = 86,400 s','I = m × n × F ÷ (M × t)',`I = ${kg*1000} × 3 × 96,500 ÷ (27 × 86,400)`],ans:`I ≈ ${fmt(I4)} A`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const S=[['alu',3],['hyd',2],['copper',1],['silver',0]].find(([g])=>x.has(q,KW[g]));
  if(S) setP('ion',IONS[S[1]],tx('p.ion')+': '+IONS[S[1]]+' ('+tx('sb.'+S[1])+')');
  let I=null,T=null,m=null; const am=x.byKind('amp'); if(am[0]) I=am[0].v*am[0].f;
  nums.forEach(n=>{ if(n.kind) return; const a=after(x,n);
    if(/^(h\b|hrs?\b|hours?)/.test(a)||starts(a,KW.hour)){ T=n.v; n.kind='used'; }
    else if(/^min/.test(a)||starts(a,KW.minute)){ T=n.v/60; n.kind='used'; }
    else if(/^(s\b|secs?\b|seconds?)/.test(a)||starts(a,KW.second)){ T=n.v/3600; n.kind='used'; } });
  const ms=x.byKind('mass'); if(ms[0]) m=ms[0].v*ms[0].f*1000;
  if(I!=null) setP('I',I); if(T!=null) setP('t',T);
  if(m!=null){ const i=Math.max(0,IONS.indexOf(x.p.ion)), k=MM[i]/(Z[i]*F);   // grams per coulomb
    if(T==null){ const v=m/(k*x.p.I)/3600; setP('t',v,tx('und.t',{m:fmt(m),t:fmt(v,3)})); }
    else if(I==null){ const v=m/(k*x.p.t*3600); setP('I',v,tx('und.I',{m:fmt(m),I:fmt(v)})); } } },
tests:[
  ["en","silver plating a spoon with 2 A for 30 minutes","plating",{"ion":"Ag⁺","I":2,"t":0.5}],
  ["en","copper refining: 10 A for 2 hours","refining",{"ion":"Cu²⁺","I":10,"t":2}],
  ["en","splitting water by electrolysis, 2 A for 1 hour","water",{"ion":"H⁺","I":2,"t":1}],
  ["en","aluminium smelting with 1000 A for 24 h","smelting",{"ion":"Al³⁺","I":1000,"t":24}],
  ["en","electroplating: how long to plate 4 g of silver at 2 A","plating",{"ion":"Ag⁺","I":2,"t":0.4964}],
  ["es","plateado de una cuchara con 2 A durante 30 minutos","plating",{"ion":"Ag⁺","I":2,"t":0.5}],
  ["es","refinación de cobre con 10 A por 2 horas","refining",{"ion":"Cu²⁺","I":10,"t":2}],
  ["hi","चम्मच पर चाँदी की परत: 2 A, 30 मिनट","plating",{"ion":"Ag⁺","I":2,"t":0.5}],
  ["hi","पानी का विद्युत अपघटन 2 A पर 1 घंटा","water",{"ion":"H⁺","I":2,"t":1}],
  ["te","చెంచాకు వెండి పూత: 2 A, 30 నిమిషాలు","plating",{"ion":"Ag⁺","I":2,"t":0.5}],
  ["te","అల్యూమినియం ఉత్పత్తి 1000 A, 24 గంటలు","smelting",{"ion":"Al³⁺","I":1000,"t":24}],
  ["ta","தாமிரத் தூய்மையாக்கல் 10 A, 2 மணி நேரம்","refining",{"ion":"Cu²⁺","I":10,"t":2}],
  ["ta","நீரின் மின்னாற்பகுப்பு 2 A, 1 மணி நேரம்","water",{"ion":"H⁺","I":2,"t":1}],
  ["kn","ಚಮಚಕ್ಕೆ ಬೆಳ್ಳಿ ಲೇಪನ 2 A, 30 ನಿಮಿಷ","plating",{"ion":"Ag⁺","I":2,"t":0.5}],
  ["kn","ತಾಮ್ರದ ಶುದ್ಧೀಕರಣ 10 A, 2 ಗಂಟೆ","refining",{"ion":"Cu²⁺","I":10,"t":2}]
],
i18n:{
 en:{
   "sw.ex_plating":"A spoon is being coated with silver.","sw.ex_refining":"Copper is being made extra pure for electric wires.","sw.ex_water":"A teacher splits water into hydrogen and oxygen gas (never at home: the gas mix can explode).","sw.ex_smelting":"A smelter makes aluminium from molten ore at about 950 °C.","sw.cur1":"A current of {I} A (amps: how much electric charge flows each second) runs for {t} hour.","sw.curN":"A current of {I} A (amps: how much electric charge flows each second) runs for {t} hours.","sw.cathH":"<b>Electrolysis</b> uses electricity to split a substance. Electrons flow into the negative <b>cathode</b>; each {ion} ion there grabs electrons and becomes {sb} gas (2 H⁺ ions take 2 electrons to make one H₂).","sw.cath1":"<b>Electrolysis</b> uses electricity to split a substance. Electrons flow into the negative <b>cathode</b>; each {ion} ion there grabs electrons and becomes {sb} (it needs {z} electron).","sw.cathN":"<b>Electrolysis</b> uses electricity to split a substance. Electrons flow into the negative <b>cathode</b>; each {ion} ion there grabs electrons and becomes {sb} (it needs {z} electrons).","sw.amtMm":"{x} millimoles","sw.amtMol":"{x} mol","sw.charge":"Charge = current × time: {I} A × {s} s = <b>{Q} C</b> (coulombs). 96,500 C is one mole (a big, fixed pack) of electrons, so that is {amt} of electrons.","sw.mkH":"Every 2 electrons make one H₂","sw.mkN":"Every {z} electrons make one {sb} atom","sw.mk1":"Each electron makes one {sb} atom","sw.mSmall":"{x} millimoles of {sb}. Each millimole weighs {M} mg, so that is <b>{mg} mg</b>.","sw.mSmallG":"{x} millimoles of {sb}. Each millimole weighs {M} mg, so that is <b>{mg} mg</b> = {g} g.","sw.mBig":"{x} mol of {sb}. Each mole weighs {M} g, so that is <b>{mass}</b>.","sw.gasMl":"As gas that fills about {v} mL (millilitres), with half as much oxygen ({o} mL) at the other electrode.","sw.gasL":"As gas that fills about {v} L, with half as much oxygen ({o} L) at the other electrode.","sw.try":"Try it: double the current or the time and watch the mass made double too.",
  "name":"Electrolysis & Faraday's Laws",
  "fsub":"M = molar mass (g/mol), I in A, t in s, n = electrons per ion, F = 96,500 C/mol",
  "idea":"A direct current drives ions to the electrodes: positive ions take electrons at the cathode and turn into metal or gas. The mass formed is proportional to the charge passed (Q = I × t).",
  "p.ion":"ion at the cathode","p.I":"current I","p.t":"time t (hours)",
  "ex.plating":"🥄 Silver plating a spoon","ex.refining":"🔶 Refining copper","ex.water":"💧 Splitting water (teacher demo)","ex.smelting":"🏭 Aluminium smelting",
  "u.mol":"mol","sb.0":"silver","sb.1":"copper","sb.2":"hydrogen","sb.3":"aluminium",
  "v.Q":"charge Q = I × t","v.ne":"electrons Q ÷ F","v.M":"molar mass M, electrons n","v.m":"mass formed m","v.vol":"gas volumes (room temperature)",
  "t1":"Charge Q = I × t = {I} A × {s} s = {Q} C. That is {ne} mol of electrons (1 mol of electrons = 96,500 C).",
  "t2":"At the cathode: {he}. So {nM} mol of {sb} forms, and m = {nM} × {M} g = {m} g.",
  "t3":"Ask: double the current or the time: what happens to the mass? (It doubles: Faraday's first law.) The same charge gives 3 times more moles of silver than of aluminium. Why? (Ag⁺ needs 1 electron, Al³⁺ needs 3.)",
  "t4.plating":"The spoon is the cathode; the silver bar is the anode and dissolves to replace the Ag⁺ used. {m} g makes a thin, shiny coat. Chrome on taps and bicycle parts is plated the same way.",
  "t4.refining":"The impure copper anode dissolves; pure copper (99.99 %) builds up on the cathode; gold and silver fall as anode mud. Electric wires need copper this pure.",
  "t4.water":"Teacher demo only: hydrogen bubbles at the cathode, oxygen at the anode, 2 : 1 by volume (about {VH} L and {VO} L here). Never try it at home: the gas mixture can explode, and salt water gives poisonous chlorine.",
  "t4.smelting":"Alumina is dissolved in molten cryolite at about 950 °C. Real cells carry about 300,000 A and each makes about 2,400 kg of aluminium a day, so smelters are built near cheap electricity.",
  "c.cat":"cathode (−)","c.an":"anode (+)","c.ne":"electrons: {n} mol","c.time":"time","c.mud":"anode mud","c.melt":"molten",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"On the board: a current of {I} A flows for {t} h. What mass of {sb} forms at the cathode?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"A spoon is silver-plated with a current of {I} A for {min} minutes. What mass of silver is deposited? (Ag: M = 108 g/mol, n = 1)",
  "q3":"How long must a current of {I} A flow to deposit {m} g of pure copper? (Cu: M = 63.5 g/mol, n = 2)",
  "q4":"An aluminium cell makes {kg} kg of aluminium in 24 hours. What current flows? (Al: M = 27 g/mol, n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} hours"
 },
 es:{
   "sw.ex_plating":"Una cuchara se está recubriendo de plata.","sw.ex_refining":"Se está purificando cobre al máximo para cables eléctricos.","sw.ex_water":"Un profesor separa el agua en hidrógeno y oxígeno gaseosos (nunca en casa: la mezcla de gases puede explotar).","sw.ex_smelting":"Una fundición fabrica aluminio a partir de mineral fundido a unos 950 °C.","sw.cur1":"Una corriente de {I} A (amperios: cuánta carga eléctrica pasa cada segundo) circula durante {t} hora.","sw.curN":"Una corriente de {I} A (amperios: cuánta carga eléctrica pasa cada segundo) circula durante {t} horas.","sw.cathH":"La <b>electrólisis</b> usa electricidad para separar una sustancia. Los electrones entran en el <b>cátodo</b> negativo; cada ion {ion} allí toma electrones y se convierte en {sb} gaseoso (2 iones H⁺ toman 2 electrones para formar un H₂).","sw.cath1":"La <b>electrólisis</b> usa electricidad para separar una sustancia. Los electrones entran en el <b>cátodo</b> negativo; cada ion {ion} allí toma electrones y se convierte en {sb} (necesita {z} electrón).","sw.cathN":"La <b>electrólisis</b> usa electricidad para separar una sustancia. Los electrones entran en el <b>cátodo</b> negativo; cada ion {ion} allí toma electrones y se convierte en {sb} (necesita {z} electrones).","sw.amtMm":"{x} milimoles","sw.amtMol":"{x} mol","sw.charge":"Carga = corriente × tiempo: {I} A × {s} s = <b>{Q} C</b> (culombios). 96,500 C es un mol (un paquete grande y fijo) de electrones, así que son {amt} de electrones.","sw.mkH":"Cada 2 electrones forman un H₂","sw.mkN":"Cada {z} electrones forman un átomo de {sb}","sw.mk1":"Cada electrón forma un átomo de {sb}","sw.mSmall":"{x} milimoles de {sb}. Cada milimol pesa {M} mg, así que son <b>{mg} mg</b>.","sw.mSmallG":"{x} milimoles de {sb}. Cada milimol pesa {M} mg, así que son <b>{mg} mg</b> = {g} g.","sw.mBig":"{x} mol de {sb}. Cada mol pesa {M} g, así que son <b>{mass}</b>.","sw.gasMl":"Como gas ocupa unos {v} mL (mililitros), con la mitad de oxígeno ({o} mL) en el otro electrodo.","sw.gasL":"Como gas ocupa unos {v} L, con la mitad de oxígeno ({o} L) en el otro electrodo.","sw.try":"Pruébalo: duplica la corriente o el tiempo y mira cómo también se duplica la masa obtenida.",
  "name":"Electrólisis y leyes de Faraday",
  "fsub":"M = masa molar (g/mol), I en A, t en s, n = electrones por ion, F = 96,500 C/mol",
  "idea":"Una corriente continua lleva los iones a los electrodos: los iones positivos toman electrones en el cátodo y se vuelven metal o gas. La masa formada es proporcional a la carga que pasa (Q = I × t).",
  "p.ion":"ion en el cátodo","p.I":"corriente I","p.t":"tiempo t (horas)",
  "ex.plating":"🥄 Plateado de una cuchara","ex.refining":"🔶 Refinación de cobre","ex.water":"💧 Electrólisis del agua (demostración del docente)","ex.smelting":"🏭 Producción de aluminio",
  "u.mol":"mol","sb.0":"plata","sb.1":"cobre","sb.2":"hidrógeno","sb.3":"aluminio",
  "v.Q":"carga Q = I × t","v.ne":"electrones Q ÷ F","v.M":"masa molar M, electrones n","v.m":"masa formada m","v.vol":"volúmenes de gas (temperatura ambiente)",
  "t1":"Carga Q = I × t = {I} A × {s} s = {Q} C. Son {ne} mol de electrones (1 mol de electrones = 96,500 C).",
  "t2":"En el cátodo: {he}. Se forman {nM} mol de {sb}, y m = {nM} × {M} g = {m} g.",
  "t3":"Pregunta: si duplicas la corriente o el tiempo, ¿qué pasa con la masa? (Se duplica: primera ley de Faraday.) La misma carga da 3 veces más moles de plata que de aluminio. ¿Por qué? (Ag⁺ necesita 1 electrón, Al³⁺ necesita 3.)",
  "t4.plating":"La cuchara es el cátodo; la barra de plata es el ánodo y se disuelve para reponer el Ag⁺ usado. {m} g dan una capa fina y brillante. El cromado de llaves de agua y piezas de bicicleta funciona igual.",
  "t4.refining":"El ánodo de cobre impuro se disuelve; el cobre puro (99.99 %) crece en el cátodo; el oro y la plata caen como lodo anódico. Los cables eléctricos necesitan cobre así de puro.",
  "t4.water":"Solo como demostración del docente: hidrógeno en el cátodo, oxígeno en el ánodo, 2 : 1 en volumen (unos {VH} L y {VO} L aquí). Nunca lo hagas en casa: la mezcla de gases puede explotar y el agua con sal produce cloro venenoso.",
  "t4.smelting":"La alúmina se disuelve en criolita fundida a unos 950 °C. Las celdas reales llevan unos 300,000 A y cada una produce unos 2,400 kg de aluminio al día; por eso las fundidoras se construyen cerca de electricidad barata.",
  "c.cat":"cátodo (−)","c.an":"ánodo (+)","c.ne":"electrones: {n} mol","c.time":"tiempo","c.mud":"lodo anódico","c.melt":"fundido",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"En la pizarra: pasa una corriente de {I} A durante {t} h. ¿Qué masa de {sb} se forma en el cátodo?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"Una cuchara se platea con una corriente de {I} A durante {min} minutos. ¿Qué masa de plata se deposita? (Ag: M = 108 g/mol, n = 1)",
  "q3":"¿Cuánto tiempo debe pasar una corriente de {I} A para depositar {m} g de cobre puro? (Cu: M = 63.5 g/mol, n = 2)",
  "q4":"Una celda de aluminio produce {kg} kg de aluminio en 24 horas. ¿Qué corriente pasa? (Al: M = 27 g/mol, n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} horas"
 },
 hi:{
   "sw.ex_plating":"एक चम्मच पर चाँदी की परत चढ़ाई जा रही है।","sw.ex_refining":"बिजली के तारों के लिए ताँबे को बहुत शुद्ध किया जा रहा है।","sw.ex_water":"एक शिक्षक पानी को हाइड्रोजन और ऑक्सीजन गैस में तोड़ते हैं (घर पर कभी नहीं: गैसों का मिश्रण फट सकता है)।","sw.ex_smelting":"एक प्रगालक लगभग 950 °C पर पिघले अयस्क से ऐलुमिनियम बनाता है।","sw.cur1":"{I} A (ऐम्पियर: हर सेकंड कितना विद्युत आवेश बहता है) की धारा {t} घंटे चलती है।","sw.curN":"{I} A (ऐम्पियर: हर सेकंड कितना विद्युत आवेश बहता है) की धारा {t} घंटे चलती है।","sw.cathH":"<b>विद्युत अपघटन</b> किसी पदार्थ को तोड़ने के लिए बिजली का उपयोग करता है। इलेक्ट्रॉन ऋणात्मक <b>कैथोड</b> में बहते हैं; वहाँ हर {ion} आयन इलेक्ट्रॉन पकड़कर {sb} बन जाता है गैस (2 H⁺ आयन 2 इलेक्ट्रॉन लेकर एक H₂ बनाते हैं)।","sw.cath1":"<b>विद्युत अपघटन</b> किसी पदार्थ को तोड़ने के लिए बिजली का उपयोग करता है। इलेक्ट्रॉन ऋणात्मक <b>कैथोड</b> में बहते हैं; वहाँ हर {ion} आयन इलेक्ट्रॉन पकड़कर {sb} बन जाता है (इसे {z} इलेक्ट्रॉन चाहिए)।","sw.cathN":"<b>विद्युत अपघटन</b> किसी पदार्थ को तोड़ने के लिए बिजली का उपयोग करता है। इलेक्ट्रॉन ऋणात्मक <b>कैथोड</b> में बहते हैं; वहाँ हर {ion} आयन इलेक्ट्रॉन पकड़कर {sb} बन जाता है (इसे {z} इलेक्ट्रॉन चाहिए)।","sw.amtMm":"{x} मिलीमोल","sw.amtMol":"{x} मोल","sw.charge":"आवेश = धारा × समय: {I} A × {s} s = <b>{Q} C</b> (कूलॉम)। 96,500 C इलेक्ट्रॉनों का एक मोल (एक बड़ा, तय पैकेट) है, इसलिए यह {amt} इलेक्ट्रॉन है।","sw.mkH":"हर 2 इलेक्ट्रॉन एक H₂ बनाते हैं","sw.mkN":"हर {z} इलेक्ट्रॉन {sb} का एक परमाणु बनाते हैं","sw.mk1":"हर इलेक्ट्रॉन {sb} का एक परमाणु बनाता है","sw.mSmall":"{sb} के {x} मिलीमोल। हर मिलीमोल का भार {M} mg है, इसलिए यह <b>{mg} mg</b> है।","sw.mSmallG":"{sb} के {x} मिलीमोल। हर मिलीमोल का भार {M} mg है, इसलिए यह <b>{mg} mg</b> = {g} g है।","sw.mBig":"{sb} के {x} मोल। हर मोल का भार {M} g है, इसलिए यह <b>{mass}</b> है।","sw.gasMl":"गैस के रूप में यह लगभग {v} mL (मिलीलीटर) जगह भरती है, और दूसरे इलेक्ट्रोड पर इसकी आधी ऑक्सीजन ({o} mL) बनती है।","sw.gasL":"गैस के रूप में यह लगभग {v} L जगह भरती है, और दूसरे इलेक्ट्रोड पर इसकी आधी ऑक्सीजन ({o} L) बनती है।","sw.try":"करके देखो: धारा या समय दुगुना करो और बनी हुई मात्रा का द्रव्यमान भी दुगुना होते देखो।",
  "name":"विद्युत अपघटन और फैराडे के नियम",
  "fsub":"M = मोलर द्रव्यमान (g/मोल), I ऐम्पियर में, t सेकंड में, n = प्रति आयन इलेक्ट्रॉन, F = 96,500 C/मोल",
  "idea":"दिष्ट धारा आयनों को इलेक्ट्रोडों की ओर ले जाती है: धनायन कैथोड पर इलेक्ट्रॉन लेकर धातु या गैस बनते हैं। बने पदार्थ का द्रव्यमान प्रवाहित आवेश (Q = I × t) के समानुपाती होता है।",
  "p.ion":"कैथोड पर आयन","p.I":"विद्युत धारा I","p.t":"समय t (घंटे)",
  "ex.plating":"🥄 चम्मच पर चाँदी की परत","ex.refining":"🔶 ताँबे का शोधन","ex.water":"💧 जल का विद्युत अपघटन (शिक्षक प्रदर्शन)","ex.smelting":"🏭 ऐलुमिनियम का निष्कर्षण",
  "u.mol":"मोल","sb.0":"चाँदी","sb.1":"ताँबा","sb.2":"हाइड्रोजन","sb.3":"ऐलुमिनियम",
  "v.Q":"आवेश Q = I × t","v.ne":"इलेक्ट्रॉन Q ÷ F","v.M":"मोलर द्रव्यमान M, इलेक्ट्रॉन n","v.m":"बना द्रव्यमान m","v.vol":"गैसों का आयतन (कमरे के ताप पर)",
  "t1":"आवेश Q = I × t = {I} A × {s} s = {Q} C। यह {ne} मोल इलेक्ट्रॉन है (1 मोल इलेक्ट्रॉन = 96,500 C)।",
  "t2":"कैथोड पर: {he}। इसलिए {nM} मोल {sb} बनता है, और m = {nM} × {M} g = {m} g।",
  "t3":"पूछिए: धारा या समय दोगुना करें तो द्रव्यमान का क्या होगा? (दोगुना: फैराडे का पहला नियम।) उसी आवेश से ऐलुमिनियम की तुलना में चाँदी के 3 गुना मोल बनते हैं। क्यों? (Ag⁺ को 1 इलेक्ट्रॉन, Al³⁺ को 3 चाहिए।)",
  "t4.plating":"चम्मच कैथोड है; चाँदी की छड़ ऐनोड है जो घुलकर खर्च हुए Ag⁺ की पूर्ति करती है। {m} g से पतली चमकदार परत बनती है। नल और साइकिल के पुर्ज़ों पर क्रोम भी ऐसे ही चढ़ाया जाता है।",
  "t4.refining":"अशुद्ध ताँबे का ऐनोड घुलता है; शुद्ध ताँबा (99.99 %) कैथोड पर जमता है; सोना और चाँदी ऐनोड पंक के रूप में नीचे गिरते हैं। बिजली के तारों के लिए इतना शुद्ध ताँबा चाहिए।",
  "t4.water":"केवल शिक्षक प्रदर्शन: कैथोड पर हाइड्रोजन, ऐनोड पर ऑक्सीजन, आयतन में 2 : 1 (यहाँ लगभग {VH} L और {VO} L)। घर पर कभी न करें: गैसों का मिश्रण फट सकता है, और नमक के पानी से ज़हरीली क्लोरीन बनती है।",
  "t4.smelting":"ऐलुमिना को लगभग 950 °C पर पिघले क्रायोलाइट में घोला जाता है। असली सेल में लगभग 3,00,000 A धारा बहती है और हर सेल रोज़ लगभग 2,400 kg ऐलुमिनियम बनाता है, इसलिए संयंत्र सस्ती बिजली के पास लगाए जाते हैं।",
  "c.cat":"कैथोड (−)","c.an":"ऐनोड (+)","c.ne":"इलेक्ट्रॉन: {n} मोल","c.time":"समय","c.mud":"ऐनोड पंक","c.melt":"पिघला",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"बोर्ड पर: {I} A की धारा {t} घंटे बहती है। कैथोड पर बने {sb} का द्रव्यमान कितना है?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"एक चम्मच पर {I} A धारा से {min} मिनट तक चाँदी चढ़ाई जाती है। कितनी चाँदी जमती है? (Ag: M = 108 g/मोल, n = 1)",
  "q3":"{m} g शुद्ध ताँबा जमाने के लिए {I} A धारा कितनी देर बहनी चाहिए? (Cu: M = 63.5 g/मोल, n = 2)",
  "q4":"एक ऐलुमिनियम सेल 24 घंटे में {kg} kg ऐलुमिनियम बनाता है। कितनी धारा बहती है? (Al: M = 27 g/मोल, n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} घंटे"
 },
 te:{
   "sw.ex_plating":"ఒక చెంచాకు వెండి పూత పూస్తున్నారు.","sw.ex_refining":"విద్యుత్ తీగల కోసం రాగిని అత్యంత శుద్ధంగా చేస్తున్నారు.","sw.ex_water":"ఒక ఉపాధ్యాయుడు నీటిని హైడ్రోజన్, ఆక్సిజన్ వాయువులుగా విడగొడతారు (ఇంట్లో ఎప్పుడూ వద్దు: ఆ వాయువుల మిశ్రమం పేలవచ్చు).","sw.ex_smelting":"ఒక ద్రావణ కర్మాగారం సుమారు 950 °C వద్ద కరిగిన ఖనిజం నుంచి అల్యూమినియం తయారు చేస్తుంది.","sw.cur1":"{I} A (ఆంపియర్‌లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ఆవేశం ప్రవహిస్తుంది) విద్యుత్ ప్రవాహం {t} గంట నడుస్తుంది.","sw.curN":"{I} A (ఆంపియర్‌లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ఆవేశం ప్రవహిస్తుంది) విద్యుత్ ప్రవాహం {t} గంటలు నడుస్తుంది.","sw.cathH":"<b>విద్యుద్విశ్లేషణ</b> ఒక పదార్థాన్ని విడగొట్టడానికి విద్యుత్తును వాడుతుంది. ఎలక్ట్రాన్‌లు రుణ <b>కాథోడ్</b> లోకి ప్రవహిస్తాయి; అక్కడ ప్రతి {ion} అయాన్ ఎలక్ట్రాన్‌లను పట్టుకుని {sb} గా మారుతుంది వాయువు (2 H⁺ అయాన్‌లు 2 ఎలక్ట్రాన్‌లు తీసుకుని ఒక H₂ ను ఏర్పరుస్తాయి).","sw.cath1":"<b>విద్యుద్విశ్లేషణ</b> ఒక పదార్థాన్ని విడగొట్టడానికి విద్యుత్తును వాడుతుంది. ఎలక్ట్రాన్‌లు రుణ <b>కాథోడ్</b> లోకి ప్రవహిస్తాయి; అక్కడ ప్రతి {ion} అయాన్ ఎలక్ట్రాన్‌లను పట్టుకుని {sb} గా మారుతుంది (దీనికి {z} ఎలక్ట్రాన్ కావాలి).","sw.cathN":"<b>విద్యుద్విశ్లేషణ</b> ఒక పదార్థాన్ని విడగొట్టడానికి విద్యుత్తును వాడుతుంది. ఎలక్ట్రాన్‌లు రుణ <b>కాథోడ్</b> లోకి ప్రవహిస్తాయి; అక్కడ ప్రతి {ion} అయాన్ ఎలక్ట్రాన్‌లను పట్టుకుని {sb} గా మారుతుంది (దీనికి {z} ఎలక్ట్రాన్‌లు కావాలి).","sw.amtMm":"{x} మిల్లీమోల్‌లు","sw.amtMol":"{x} మోల్","sw.charge":"ఆవేశం = విద్యుత్ ప్రవాహం × సమయం: {I} A × {s} s = <b>{Q} C</b> (కూలుంబ్‌లు). 96,500 C అంటే ఒక మోల్ (ఒక పెద్ద, స్థిర పొట్లం) ఎలక్ట్రాన్‌లు, కాబట్టి ఇది {amt} ఎలక్ట్రాన్‌లు.","sw.mkH":"ప్రతి 2 ఎలక్ట్రాన్‌లు ఒక H₂ ను ఏర్పరుస్తాయి","sw.mkN":"ప్రతి {z} ఎలక్ట్రాన్‌లు ఒక {sb} పరమాణువును ఏర్పరుస్తాయి","sw.mk1":"ప్రతి ఎలక్ట్రాన్ ఒక {sb} పరమాణువును ఏర్పరుస్తుంది","sw.mSmall":"{x} మిల్లీమోల్‌ల {sb}. ప్రతి మిల్లీమోల్ బరువు {M} mg, కాబట్టి ఇది <b>{mg} mg</b>.","sw.mSmallG":"{x} మిల్లీమోల్‌ల {sb}. ప్రతి మిల్లీమోల్ బరువు {M} mg, కాబట్టి ఇది <b>{mg} mg</b> = {g} g.","sw.mBig":"{x} మోల్‌ల {sb}. ప్రతి మోల్ బరువు {M} g, కాబట్టి ఇది <b>{mass}</b>.","sw.gasMl":"వాయువుగా ఇది సుమారు {v} mL (మిల్లీలీటర్లు) నింపుతుంది, మరో ఎలక్ట్రోడ్ వద్ద దీనిలో సగం ఆక్సిజన్ ({o} mL) వస్తుంది.","sw.gasL":"వాయువుగా ఇది సుమారు {v} L నింపుతుంది, మరో ఎలక్ట్రోడ్ వద్ద దీనిలో సగం ఆక్సిజన్ ({o} L) వస్తుంది.","sw.try":"ప్రయత్నించు: విద్యుత్ ప్రవాహాన్ని లేదా సమయాన్ని రెట్టింపు చేసి, తయారైన ద్రవ్యరాశి కూడా రెట్టింపు కావడం చూడు.",
  "name":"విద్యుద్విశ్లేషణ, ఫారడే నియమాలు",
  "fsub":"M = మోలార్ ద్రవ్యరాశి (g/మోల్), I ఆంపియర్‌లలో, t సెకన్లలో, n = ప్రతి అయాన్‌కు ఎలక్ట్రాన్‌లు, F = 96,500 C/మోల్",
  "idea":"ఏకముఖ విద్యుత్ ప్రవాహం అయాన్‌లను ఎలక్ట్రోడ్‌ల వైపు నడిపిస్తుంది: ధన అయాన్‌లు కాథోడ్ వద్ద ఎలక్ట్రాన్‌లను తీసుకుని లోహంగా లేదా వాయువుగా మారతాయి. ఏర్పడిన ద్రవ్యరాశి ప్రవహించిన ఆవేశానికి (Q = I × t) అనులోమానుపాతంలో ఉంటుంది.",
  "p.ion":"కాథోడ్ వద్ద అయాన్","p.I":"విద్యుత్ ప్రవాహం I","p.t":"కాలం t (గంటలు)",
  "ex.plating":"🥄 చెంచాకు వెండి పూత","ex.refining":"🔶 రాగి శుద్ధి","ex.water":"💧 నీటి విద్యుద్విశ్లేషణ (ఉపాధ్యాయ ప్రదర్శన)","ex.smelting":"🏭 అల్యూమినియం ఉత్పత్తి",
  "u.mol":"మోల్","sb.0":"వెండి","sb.1":"రాగి","sb.2":"హైడ్రోజన్","sb.3":"అల్యూమినియం",
  "v.Q":"ఆవేశం Q = I × t","v.ne":"ఎలక్ట్రాన్‌లు Q ÷ F","v.M":"మోలార్ ద్రవ్యరాశి M, ఎలక్ట్రాన్‌లు n","v.m":"ఏర్పడిన ద్రవ్యరాశి m","v.vol":"వాయువుల ఘనపరిమాణాలు (గది ఉష్ణోగ్రత)",
  "t1":"ఆవేశం Q = I × t = {I} A × {s} s = {Q} C. ఇది {ne} మోల్ ఎలక్ట్రాన్‌లు (1 మోల్ ఎలక్ట్రాన్‌లు = 96,500 C).",
  "t2":"కాథోడ్ వద్ద: {he}. కాబట్టి {nM} మోల్ {sb} ఏర్పడుతుంది, m = {nM} × {M} g = {m} g.",
  "t3":"అడగండి: ప్రవాహాన్ని లేదా కాలాన్ని రెట్టింపు చేస్తే ద్రవ్యరాశి ఏమవుతుంది? (రెట్టింపు: ఫారడే మొదటి నియమం.) అదే ఆవేశంతో అల్యూమినియం కంటే వెండి 3 రెట్లు ఎక్కువ మోల్‌లు ఏర్పడుతుంది. ఎందుకు? (Ag⁺ కు 1 ఎలక్ట్రాన్, Al³⁺ కు 3 కావాలి.)",
  "t4.plating":"చెంచా కాథోడ్; వెండి కడ్డీ ఆనోడ్, అది కరిగి వాడిన Ag⁺ ను భర్తీ చేస్తుంది. {m} g తో పలుచని మెరిసే పూత వస్తుంది. కుళాయిలు, సైకిల్ భాగాలపై క్రోమ్ పూత కూడా ఇలాగే చేస్తారు.",
  "t4.refining":"అశుద్ధ రాగి ఆనోడ్ కరుగుతుంది; శుద్ధ రాగి (99.99 %) కాథోడ్‌పై పేరుకుంటుంది; బంగారం, వెండి ఆనోడ్ బురదగా అడుగుకు చేరతాయి. విద్యుత్ తీగలకు ఇంత శుద్ధమైన రాగి కావాలి.",
  "t4.water":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: కాథోడ్ వద్ద హైడ్రోజన్, ఆనోడ్ వద్ద ఆక్సిజన్, ఘనపరిమాణంలో 2 : 1 (ఇక్కడ సుమారు {VH} L, {VO} L). ఇంట్లో ఎప్పుడూ చేయవద్దు: ఈ వాయు మిశ్రమం పేలవచ్చు, ఉప్పు నీటి నుండి విషపూరిత క్లోరిన్ వస్తుంది.",
  "t4.smelting":"అల్యూమినాను సుమారు 950 °C వద్ద కరిగిన క్రయోలైట్‌లో కరిగిస్తారు. నిజమైన సెల్‌లలో సుమారు 3,00,000 A ప్రవహిస్తుంది, ఒక్కో సెల్ రోజుకు సుమారు 2,400 kg అల్యూమినియం తయారు చేస్తుంది; అందుకే కర్మాగారాలను చౌక విద్యుత్ దొరికే చోట నిర్మిస్తారు.",
  "c.cat":"కాథోడ్ (−)","c.an":"ఆనోడ్ (+)","c.ne":"ఎలక్ట్రాన్‌లు: {n} మోల్","c.time":"కాలం","c.mud":"ఆనోడ్ బురద","c.melt":"కరిగిన",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"బోర్డుపై: {I} A విద్యుత్ ప్రవాహం {t} గంటలు ప్రవహిస్తుంది. కాథోడ్ వద్ద ఏర్పడే {sb} ద్రవ్యరాశి ఎంత?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"ఒక చెంచాకు {I} A ప్రవాహంతో {min} నిమిషాలు వెండి పూత పూస్తారు. ఎంత వెండి నిక్షేపమవుతుంది? (Ag: M = 108 g/మోల్, n = 1)",
  "q3":"{m} g శుద్ధ రాగిని నిక్షేపించడానికి {I} A ప్రవాహం ఎంత సేపు ప్రవహించాలి? (Cu: M = 63.5 g/మోల్, n = 2)",
  "q4":"ఒక అల్యూమినియం సెల్ 24 గంటల్లో {kg} kg అల్యూమినియం తయారు చేస్తుంది. ఎంత విద్యుత్ ప్రవాహం ప్రవహిస్తుంది? (Al: M = 27 g/మోల్, n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} గంటలు"
 },
 ta:{
   "sw.ex_plating":"ஒரு கரண்டிக்கு வெள்ளி முலாம் பூசப்படுகிறது.","sw.ex_refining":"மின் கம்பிகளுக்காகத் தாமிரம் மிகத் தூய்மையாக்கப்படுகிறது.","sw.ex_water":"ஒரு ஆசிரியர் நீரை ஹைட்ரஜன், ஆக்சிஜன் வாயுக்களாகப் பிரிக்கிறார் (வீட்டில் ஒருபோதும் வேண்டாம்: வாயுக் கலவை வெடிக்கலாம்).","sw.ex_smelting":"ஒரு உருக்காலை சுமார் 950 °C இல் உருகிய தாதுவிலிருந்து அலுமினியம் தயாரிக்கிறது.","sw.cur1":"{I} A (ஆம்பியர்: ஒவ்வொரு வினாடியும் எவ்வளவு மின்னூட்டம் பாய்கிறது) மின்னோட்டம் {t} மணி நேரம் பாய்கிறது.","sw.curN":"{I} A (ஆம்பியர்: ஒவ்வொரு வினாடியும் எவ்வளவு மின்னூட்டம் பாய்கிறது) மின்னோட்டம் {t} மணி நேரம் பாய்கிறது.","sw.cathH":"<b>மின்னாற்பகுப்பு</b> ஒரு பொருளைப் பிரிக்க மின்சாரத்தைப் பயன்படுத்துகிறது. எலக்ட்ரான்கள் எதிர் <b>எதிர்மின்முனைக்குள்</b> பாய்கின்றன; அங்கே ஒவ்வொரு {ion} அயனியும் எலக்ட்ரான்களைப் பற்றி {sb} ஆக மாறுகிறது வாயு (2 H⁺ அயனிகள் 2 எலக்ட்ரான்களை எடுத்து ஒரு H₂ உருவாக்குகின்றன).","sw.cath1":"<b>மின்னாற்பகுப்பு</b> ஒரு பொருளைப் பிரிக்க மின்சாரத்தைப் பயன்படுத்துகிறது. எலக்ட்ரான்கள் எதிர் <b>எதிர்மின்முனைக்குள்</b> பாய்கின்றன; அங்கே ஒவ்வொரு {ion} அயனியும் எலக்ட்ரான்களைப் பற்றி {sb} ஆக மாறுகிறது (இதற்கு {z} எலக்ட்ரான் தேவை).","sw.cathN":"<b>மின்னாற்பகுப்பு</b> ஒரு பொருளைப் பிரிக்க மின்சாரத்தைப் பயன்படுத்துகிறது. எலக்ட்ரான்கள் எதிர் <b>எதிர்மின்முனைக்குள்</b> பாய்கின்றன; அங்கே ஒவ்வொரு {ion} அயனியும் எலக்ட்ரான்களைப் பற்றி {sb} ஆக மாறுகிறது (இதற்கு {z} எலக்ட்ரான்கள் தேவை).","sw.amtMm":"{x} மில்லிமோல்","sw.amtMol":"{x} மோல்","sw.charge":"மின்னூட்டம் = மின்னோட்டம் × நேரம்: {I} A × {s} s = <b>{Q} C</b> (கூலும்). 96,500 C என்பது ஒரு மோல் (ஒரு பெரிய, நிலையான பொதி) எலக்ட்ரான்கள், எனவே இது {amt} எலக்ட்ரான்கள்.","sw.mkH":"ஒவ்வொரு 2 எலக்ட்ரான்களும் ஒரு H₂ உருவாக்குகின்றன","sw.mkN":"ஒவ்வொரு {z} எலக்ட்ரான்களும் ஒரு {sb} அணுவை உருவாக்குகின்றன","sw.mk1":"ஒவ்வொரு எலக்ட்ரானும் ஒரு {sb} அணுவை உருவாக்குகிறது","sw.mSmall":"{x} மில்லிமோல் {sb}. ஒவ்வொரு மில்லிமோலும் {M} mg எடை, எனவே இது <b>{mg} mg</b>.","sw.mSmallG":"{x} மில்லிமோல் {sb}. ஒவ்வொரு மில்லிமோலும் {M} mg எடை, எனவே இது <b>{mg} mg</b> = {g} g.","sw.mBig":"{x} மோல் {sb}. ஒவ்வொரு மோலும் {M} g எடை, எனவே இது <b>{mass}</b>.","sw.gasMl":"வாயுவாக இது சுமார் {v} mL (மில்லிலிட்டர்) இடத்தை நிரப்புகிறது, மற்ற மின்முனையில் இதில் பாதி ஆக்சிஜன் ({o} mL) வருகிறது.","sw.gasL":"வாயுவாக இது சுமார் {v} L இடத்தை நிரப்புகிறது, மற்ற மின்முனையில் இதில் பாதி ஆக்சிஜன் ({o} L) வருகிறது.","sw.try":"செய்து பார்: மின்னோட்டத்தையோ நேரத்தையோ இரு மடங்காக்கி, உருவான நிறையும் இரு மடங்காவதைப் பார்.",
  "name":"மின்னாற்பகுப்பு, ஃபாரடே விதிகள்",
  "fsub":"M = மோலார் நிறை (g/மோல்), I ஆம்பியரில், t வினாடியில், n = ஓர் அயனிக்கு எலக்ட்ரான்கள், F = 96,500 C/மோல்",
  "idea":"நேர் மின்னோட்டம் அயனிகளை மின்வாய்களை நோக்கி இயக்குகிறது: நேர் அயனிகள் எதிர்மின்வாயில் எலக்ட்ரான்களைப் பெற்று உலோகமாகவோ வாயுவாகவோ மாறுகின்றன. உருவாகும் நிறை செலுத்தப்பட்ட மின்னூட்டத்திற்கு (Q = I × t) நேர்விகிதத்தில் இருக்கும்.",
  "p.ion":"எதிர்மின்வாயில் அயனி","p.I":"மின்னோட்டம் I","p.t":"நேரம் t (மணி)",
  "ex.plating":"🥄 கரண்டிக்கு வெள்ளி முலாம்","ex.refining":"🔶 தாமிரத் தூய்மையாக்கல்","ex.water":"💧 நீரின் மின்னாற்பகுப்பு (ஆசிரியர் செய்துகாட்டல்)","ex.smelting":"🏭 அலுமினியம் பிரித்தெடுத்தல்",
  "u.mol":"மோல்","sb.0":"வெள்ளி","sb.1":"தாமிரம்","sb.2":"ஹைட்ரஜன்","sb.3":"அலுமினியம்",
  "v.Q":"மின்னூட்டம் Q = I × t","v.ne":"எலக்ட்ரான்கள் Q ÷ F","v.M":"மோலார் நிறை M, எலக்ட்ரான்கள் n","v.m":"உருவான நிறை m","v.vol":"வாயுக்களின் கனஅளவு (அறை வெப்பநிலை)",
  "t1":"மின்னூட்டம் Q = I × t = {I} A × {s} s = {Q} C. இது {ne} மோல் எலக்ட்ரான்கள் (1 மோல் எலக்ட்ரான் = 96,500 C).",
  "t2":"எதிர்மின்வாயில்: {he}. எனவே {nM} மோல் {sb} உருவாகிறது, m = {nM} × {M} g = {m} g.",
  "t3":"கேளுங்கள்: மின்னோட்டத்தையோ நேரத்தையோ இரட்டிப்பாக்கினால் நிறை என்ன ஆகும்? (இரட்டிப்பாகும்: ஃபாரடேயின் முதல் விதி.) அதே மின்னூட்டம் அலுமினியத்தை விட 3 மடங்கு அதிக மோல் வெள்ளியைத் தரும். ஏன்? (Ag⁺ க்கு 1 எலக்ட்ரான், Al³⁺ க்கு 3 தேவை.)",
  "t4.plating":"கரண்டி எதிர்மின்வாய்; வெள்ளிக் கம்பி நேர்மின்வாய், அது கரைந்து செலவான Ag⁺ ஐ ஈடுசெய்கிறது. {m} g மெல்லிய பளபளப்பான முலாம் தருகிறது. குழாய்கள், மிதிவண்டி பாகங்களில் குரோம் முலாமும் இப்படியே பூசப்படுகிறது.",
  "t4.refining":"தூய்மையற்ற தாமிர நேர்மின்வாய் கரைகிறது; தூய தாமிரம் (99.99 %) எதிர்மின்வாயில் படிகிறது; தங்கம், வெள்ளி நேர்மின்வாய்ச் சேறாகக் கீழே விழுகின்றன. மின்கம்பிகளுக்கு இவ்வளவு தூய தாமிரம் தேவை.",
  "t4.water":"ஆசிரியர் செய்துகாட்டல் மட்டும்: எதிர்மின்வாயில் ஹைட்ரஜன், நேர்மின்வாயில் ஆக்சிஜன், கனஅளவில் 2 : 1 (இங்கு சுமார் {VH} L, {VO} L). வீட்டில் ஒருபோதும் செய்ய வேண்டாம்: இந்த வாயுக் கலவை வெடிக்கலாம், உப்பு நீரிலிருந்து நச்சுக் குளோரின் வரும்.",
  "t4.smelting":"அலுமினா சுமார் 950 °C இல் உருகிய கிரையோலைட்டில் கரைக்கப்படுகிறது. உண்மையான கலன்களில் சுமார் 3,00,000 A பாய்கிறது; ஒவ்வொரு கலனும் நாளொன்றுக்குச் சுமார் 2,400 kg அலுமினியம் தருகிறது, எனவே ஆலைகள் மலிவான மின்சாரம் கிடைக்கும் இடத்தில் அமைக்கப்படுகின்றன.",
  "c.cat":"எதிர்மின்வாய் (−)","c.an":"நேர்மின்வாய் (+)","c.ne":"எலக்ட்ரான்கள்: {n} மோல்","c.time":"நேரம்","c.mud":"நேர்மின்வாய்ச் சேறு","c.melt":"உருகிய",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"பலகையில்: {I} A மின்னோட்டம் {t} மணி நேரம் பாய்கிறது. எதிர்மின்வாயில் உருவாகும் {sb} நிறை என்ன?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"ஒரு கரண்டிக்கு {I} A மின்னோட்டத்தில் {min} நிமிடம் வெள்ளி முலாம் பூசப்படுகிறது. எவ்வளவு வெள்ளி படியும்? (Ag: M = 108 g/மோல், n = 1)",
  "q3":"{m} g தூய தாமிரத்தைப் படியவைக்க {I} A மின்னோட்டம் எவ்வளவு நேரம் பாய வேண்டும்? (Cu: M = 63.5 g/மோல், n = 2)",
  "q4":"ஓர் அலுமினியக் கலன் 24 மணி நேரத்தில் {kg} kg அலுமினியம் தருகிறது. எவ்வளவு மின்னோட்டம் பாய்கிறது? (Al: M = 27 g/மோல், n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} மணி"
 },
 kn:{
   "sw.ex_plating":"ಒಂದು ಚಮಚಕ್ಕೆ ಬೆಳ್ಳಿಯ ಲೇಪನ ಮಾಡಲಾಗುತ್ತಿದೆ.","sw.ex_refining":"ವಿದ್ಯುತ್ ತಂತಿಗಳಿಗಾಗಿ ತಾಮ್ರವನ್ನು ಅತಿ ಶುದ್ಧಗೊಳಿಸಲಾಗುತ್ತಿದೆ.","sw.ex_water":"ಒಬ್ಬ ಶಿಕ್ಷಕರು ನೀರನ್ನು ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಅನಿಲಗಳಾಗಿ ಒಡೆಯುತ್ತಾರೆ (ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಬೇಡ: ಅನಿಲಗಳ ಮಿಶ್ರಣ ಸ್ಫೋಟಿಸಬಹುದು).","sw.ex_smelting":"ಒಂದು ಕರಗಿಸುವ ಘಟಕ ಸುಮಾರು 950 °C ನಲ್ಲಿ ಕರಗಿದ ಅದಿರಿನಿಂದ ಅಲ್ಯೂಮಿನಿಯಂ ತಯಾರಿಸುತ್ತದೆ.","sw.cur1":"{I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಆವೇಶ ಹರಿಯುತ್ತದೆ) ವಿದ್ಯುತ್ ಪ್ರವಾಹ {t} ಗಂಟೆ ಹರಿಯುತ್ತದೆ.","sw.curN":"{I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಆವೇಶ ಹರಿಯುತ್ತದೆ) ವಿದ್ಯುತ್ ಪ್ರವಾಹ {t} ಗಂಟೆಗಳು ಹರಿಯುತ್ತದೆ.","sw.cathH":"<b>ವಿದ್ಯುದ್ವಿಭಜನೆ</b> ಒಂದು ವಸ್ತುವನ್ನು ಒಡೆಯಲು ವಿದ್ಯುತ್ ಬಳಸುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಋಣ <b>ಕ್ಯಾಥೋಡ್</b> ಒಳಗೆ ಹರಿಯುತ್ತವೆ; ಅಲ್ಲಿ ಪ್ರತಿ {ion} ಅಯಾನು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಿಡಿದು {sb} ಆಗುತ್ತದೆ ಅನಿಲ (2 H⁺ ಅಯಾನುಗಳು 2 ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದುಕೊಂಡು ಒಂದು H₂ ಮಾಡುತ್ತವೆ).","sw.cath1":"<b>ವಿದ್ಯುದ್ವಿಭಜನೆ</b> ಒಂದು ವಸ್ತುವನ್ನು ಒಡೆಯಲು ವಿದ್ಯುತ್ ಬಳಸುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಋಣ <b>ಕ್ಯಾಥೋಡ್</b> ಒಳಗೆ ಹರಿಯುತ್ತವೆ; ಅಲ್ಲಿ ಪ್ರತಿ {ion} ಅಯಾನು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಿಡಿದು {sb} ಆಗುತ್ತದೆ (ಇದಕ್ಕೆ {z} ಎಲೆಕ್ಟ್ರಾನ್ ಬೇಕು).","sw.cathN":"<b>ವಿದ್ಯುದ್ವಿಭಜನೆ</b> ಒಂದು ವಸ್ತುವನ್ನು ಒಡೆಯಲು ವಿದ್ಯುತ್ ಬಳಸುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಋಣ <b>ಕ್ಯಾಥೋಡ್</b> ಒಳಗೆ ಹರಿಯುತ್ತವೆ; ಅಲ್ಲಿ ಪ್ರತಿ {ion} ಅಯಾನು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಿಡಿದು {sb} ಆಗುತ್ತದೆ (ಇದಕ್ಕೆ {z} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬೇಕು).","sw.amtMm":"{x} ಮಿಲಿಮೋಲ್","sw.amtMol":"{x} ಮೋಲ್","sw.charge":"ಆವೇಶ = ವಿದ್ಯುತ್ ಪ್ರವಾಹ × ಸಮಯ: {I} A × {s} s = <b>{Q} C</b> (ಕೂಲಂ). 96,500 C ಎಂದರೆ ಒಂದು ಮೋಲ್ (ಒಂದು ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಆದ್ದರಿಂದ ಇದು {amt} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.mkH":"ಪ್ರತಿ 2 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದು H₂ ಮಾಡುತ್ತವೆ","sw.mkN":"ಪ್ರತಿ {z} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದು {sb} ಪರಮಾಣುವನ್ನು ಮಾಡುತ್ತವೆ","sw.mk1":"ಪ್ರತಿ ಎಲೆಕ್ಟ್ರಾನ್ ಒಂದು {sb} ಪರಮಾಣುವನ್ನು ಮಾಡುತ್ತದೆ","sw.mSmall":"{x} ಮಿಲಿಮೋಲ್ {sb}. ಪ್ರತಿ ಮಿಲಿಮೋಲ್ ತೂಕ {M} mg, ಆದ್ದರಿಂದ ಇದು <b>{mg} mg</b>.","sw.mSmallG":"{x} ಮಿಲಿಮೋಲ್ {sb}. ಪ್ರತಿ ಮಿಲಿಮೋಲ್ ತೂಕ {M} mg, ಆದ್ದರಿಂದ ಇದು <b>{mg} mg</b> = {g} g.","sw.mBig":"{x} ಮೋಲ್ {sb}. ಪ್ರತಿ ಮೋಲ್ ತೂಕ {M} g, ಆದ್ದರಿಂದ ಇದು <b>{mass}</b>.","sw.gasMl":"ಅನಿಲವಾಗಿ ಇದು ಸುಮಾರು {v} mL (ಮಿಲಿಲೀಟರ್) ತುಂಬುತ್ತದೆ, ಇನ್ನೊಂದು ಎಲೆಕ್ಟ್ರೋಡ್‌ನಲ್ಲಿ ಇದರ ಅರ್ಧದಷ್ಟು ಆಕ್ಸಿಜನ್ ({o} mL) ಬರುತ್ತದೆ.","sw.gasL":"ಅನಿಲವಾಗಿ ಇದು ಸುಮಾರು {v} L ತುಂಬುತ್ತದೆ, ಇನ್ನೊಂದು ಎಲೆಕ್ಟ್ರೋಡ್‌ನಲ್ಲಿ ಇದರ ಅರ್ಧದಷ್ಟು ಆಕ್ಸಿಜನ್ ({o} L) ಬರುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಅಥವಾ ಸಮಯವನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ, ತಯಾರಾದ ದ್ರವ್ಯರಾಶಿಯೂ ಎರಡು ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ವಿದ್ಯುದ್ವಿಭಜನೆ ಮತ್ತು ಫ್ಯಾರಡೆ ನಿಯಮಗಳು",
  "fsub":"M = ಮೋಲಾರ್ ರಾಶಿ (g/ಮೋಲ್), I ಆಂಪಿಯರ್‌ನಲ್ಲಿ, t ಸೆಕೆಂಡ್‌ನಲ್ಲಿ, n = ಪ್ರತಿ ಅಯಾನಿನ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, F = 96,500 C/ಮೋಲ್",
  "idea":"ನೇರ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಅಯಾನುಗಳನ್ನು ವಿದ್ಯುದ್ವಾರಗಳ ಕಡೆಗೆ ಸಾಗಿಸುತ್ತದೆ: ಧನ ಅಯಾನುಗಳು ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದು ಲೋಹ ಅಥವಾ ಅನಿಲವಾಗುತ್ತವೆ. ಉಂಟಾಗುವ ರಾಶಿ ಹರಿದ ಆವೇಶಕ್ಕೆ (Q = I × t) ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ.",
  "p.ion":"ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಅಯಾನು","p.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","p.t":"ಸಮಯ t (ಗಂಟೆ)",
  "ex.plating":"🥄 ಚಮಚಕ್ಕೆ ಬೆಳ್ಳಿ ಲೇಪನ","ex.refining":"🔶 ತಾಮ್ರದ ಶುದ್ಧೀಕರಣ","ex.water":"💧 ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)","ex.smelting":"🏭 ಅಲ್ಯೂಮಿನಿಯಂ ಉತ್ಪಾದನೆ",
  "u.mol":"ಮೋಲ್","sb.0":"ಬೆಳ್ಳಿ","sb.1":"ತಾಮ್ರ","sb.2":"ಹೈಡ್ರೋಜನ್","sb.3":"ಅಲ್ಯೂಮಿನಿಯಂ",
  "v.Q":"ಆವೇಶ Q = I × t","v.ne":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು Q ÷ F","v.M":"ಮೋಲಾರ್ ರಾಶಿ M, ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು n","v.m":"ಉಂಟಾದ ರಾಶಿ m","v.vol":"ಅನಿಲಗಳ ಗಾತ್ರ (ಕೊಠಡಿ ತಾಪ)",
  "t1":"ಆವೇಶ Q = I × t = {I} A × {s} s = {Q} C. ಇದು {ne} ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು (1 ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್ = 96,500 C).",
  "t2":"ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ: {he}. ಆದ್ದರಿಂದ {nM} ಮೋಲ್ {sb} ಉಂಟಾಗುತ್ತದೆ, m = {nM} × {M} g = {m} g.",
  "t3":"ಕೇಳಿ: ಪ್ರವಾಹ ಅಥವಾ ಸಮಯವನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿದರೆ ರಾಶಿ ಏನಾಗುತ್ತದೆ? (ಇಮ್ಮಡಿ: ಫ್ಯಾರಡೆಯ ಮೊದಲ ನಿಯಮ.) ಅದೇ ಆವೇಶ ಅಲ್ಯೂಮಿನಿಯಂಗಿಂತ 3 ಪಟ್ಟು ಹೆಚ್ಚು ಮೋಲ್ ಬೆಳ್ಳಿ ನೀಡುತ್ತದೆ. ಏಕೆ? (Ag⁺ ಗೆ 1 ಎಲೆಕ್ಟ್ರಾನ್, Al³⁺ ಗೆ 3 ಬೇಕು.)",
  "t4.plating":"ಚಮಚ ಕ್ಯಾಥೋಡ್; ಬೆಳ್ಳಿಯ ಸರಳು ಆನೋಡ್, ಅದು ಕರಗಿ ಬಳಸಿದ Ag⁺ ಅನ್ನು ತುಂಬುತ್ತದೆ. {m} g ತೆಳುವಾದ ಹೊಳೆಯುವ ಲೇಪನ ನೀಡುತ್ತದೆ. ನಲ್ಲಿಗಳು, ಸೈಕಲ್ ಭಾಗಗಳ ಮೇಲಿನ ಕ್ರೋಮ್ ಲೇಪನವೂ ಹೀಗೆಯೇ.",
  "t4.refining":"ಅಶುದ್ಧ ತಾಮ್ರದ ಆನೋಡ್ ಕರಗುತ್ತದೆ; ಶುದ್ಧ ತಾಮ್ರ (99.99 %) ಕ್ಯಾಥೋಡ್ ಮೇಲೆ ಸಂಗ್ರಹವಾಗುತ್ತದೆ; ಚಿನ್ನ, ಬೆಳ್ಳಿ ಆನೋಡ್ ಕೆಸರಾಗಿ ತಳಕ್ಕೆ ಬೀಳುತ್ತವೆ. ವಿದ್ಯುತ್ ತಂತಿಗಳಿಗೆ ಇಷ್ಟು ಶುದ್ಧ ತಾಮ್ರ ಬೇಕು.",
  "t4.water":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ: ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಹೈಡ್ರೋಜನ್, ಆನೋಡ್‌ನಲ್ಲಿ ಆಕ್ಸಿಜನ್, ಗಾತ್ರದಲ್ಲಿ 2 : 1 (ಇಲ್ಲಿ ಸುಮಾರು {VH} L ಮತ್ತು {VO} L). ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಮಾಡಬೇಡಿ: ಈ ಅನಿಲ ಮಿಶ್ರಣ ಸ್ಫೋಟಿಸಬಹುದು, ಉಪ್ಪು ನೀರಿನಿಂದ ವಿಷಕಾರಿ ಕ್ಲೋರಿನ್ ಬರುತ್ತದೆ.",
  "t4.smelting":"ಅಲ್ಯೂಮಿನಾವನ್ನು ಸುಮಾರು 950 °C ನಲ್ಲಿ ಕರಗಿದ ಕ್ರಯೋಲೈಟ್‌ನಲ್ಲಿ ಕರಗಿಸಲಾಗುತ್ತದೆ. ನಿಜವಾದ ಕೋಶಗಳಲ್ಲಿ ಸುಮಾರು 3,00,000 A ಹರಿಯುತ್ತದೆ; ಪ್ರತಿ ಕೋಶ ದಿನಕ್ಕೆ ಸುಮಾರು 2,400 kg ಅಲ್ಯೂಮಿನಿಯಂ ತಯಾರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಘಟಕಗಳನ್ನು ಅಗ್ಗದ ವಿದ್ಯುತ್ ಸಿಗುವಲ್ಲಿ ಸ್ಥಾಪಿಸುತ್ತಾರೆ.",
  "c.cat":"ಕ್ಯಾಥೋಡ್ (−)","c.an":"ಆನೋಡ್ (+)","c.ne":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {n} ಮೋಲ್","c.time":"ಸಮಯ","c.mud":"ಆನೋಡ್ ಕೆಸರು","c.melt":"ಕರಗಿದ",
  "und.t":"m = {m} g → t = {t} h","und.I":"m = {m} g → I = {I} A",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {I} A ವಿದ್ಯುತ್ ಪ್ರವಾಹ {t} ಗಂಟೆ ಹರಿಯುತ್ತದೆ. ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಉಂಟಾಗುವ {sb} ರಾಶಿ ಎಷ್ಟು?",
  "sQ":"t = {t} h = {s} s; Q = I × t = {Q} C",
  "q2":"ಒಂದು ಚಮಚಕ್ಕೆ {I} A ಪ್ರವಾಹದಿಂದ {min} ನಿಮಿಷ ಬೆಳ್ಳಿ ಲೇಪಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಬೆಳ್ಳಿ ಶೇಖರವಾಗುತ್ತದೆ? (Ag: M = 108 g/ಮೋಲ್, n = 1)",
  "q3":"{m} g ಶುದ್ಧ ತಾಮ್ರವನ್ನು ಶೇಖರಿಸಲು {I} A ಪ್ರವಾಹ ಎಷ್ಟು ಹೊತ್ತು ಹರಿಯಬೇಕು? (Cu: M = 63.5 g/ಮೋಲ್, n = 2)",
  "q4":"ಒಂದು ಅಲ್ಯೂಮಿನಿಯಂ ಕೋಶ 24 ಗಂಟೆಗಳಲ್ಲಿ {kg} kg ಅಲ್ಯೂಮಿನಿಯಂ ತಯಾರಿಸುತ್ತದೆ. ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯುತ್ತದೆ? (Al: M = 27 g/ಮೋಲ್, n = 3)",
  "s3b":"t = {s} s ÷ 3600 = {h} h","a3":"t ≈ {h} ಗಂಟೆ"
 }
},
kw:{
  en:{law:["electrolysis","electrolytic","electroplating","electrolyte","cathode","anode","faraday's laws of electrolysis","faraday constant","96500","96,500"],
    ex:{plating:["silver plating","silver-plating","plating","chrome","electroplating","electroplate","plate","silver"],refining:["copper refining","refining copper","refine","impure copper","pure copper","anode mud"],water:["splitting water","split water","electrolysis of water","water into hydrogen"],smelting:["aluminium","aluminum","smelting","smelter","bauxite","alumina"]},
    param:{I:["current"],t:["time"]},
    silver:["silver"],copper:["copper"],hyd:["hydrogen","splitting water","split water","of water"],alu:["aluminium","aluminum","alumina"],hour:["hora"],minute:["minuto"],second:["segundo"]},
  es:{law:["electrólisis","electrolisis","electrolítica","galvanoplastia","electrolito","cátodo","ánodo","leyes de faraday"],
    ex:{plating:["plateado","platear","platea","cromado"],refining:["refinación de cobre","refinar cobre","cobre impuro","cobre puro"],water:["electrólisis del agua","separar el agua","agua en hidrógeno"],smelting:["aluminio","fundición de aluminio","bauxita","alúmina"]},
    param:{I:["corriente"],t:["tiempo"]},
    silver:["plata","plate"],copper:["cobre"],hyd:["hidrógeno","del agua"],alu:["aluminio","alúmina"]},
  hi:{law:["विद्युत अपघटन","वैद्युत अपघटन","विद्युत लेपन","विद्युतलेपन","कैथोड","ऐनोड","एनोड","फैराडे के नियम"],
    ex:{plating:["चाँदी की परत","चांदी की परत","चाँदी चढ़ा","क्रोम"],refining:["ताँबे का शोधन","तांबे का शोधन","शोधन","अशुद्ध ताँबा"],water:["पानी का विद्युत","जल का विद्युत","जल का अपघटन","पानी का अपघटन"],smelting:["ऐलुमिनियम","एल्युमिनियम","एल्यूमीनियम","बॉक्साइट"]},
    param:{I:["धारा"],t:["समय"]},
    silver:["चाँदी","चांदी"],copper:["ताँब","तांब"],hyd:["हाइड्रोजन","पानी का विद्युत","जल का विद्युत","जल का अपघटन","पानी का अपघटन"],alu:["ऐलुमिनियम","एल्युमिनियम","एल्यूमीनियम"],hour:["घंट"],minute:["मिनट"],second:["सेकंड"]},
  te:{law:["విద్యుద్విశ్లేషణ","విద్యుత్ విశ్లేషణ","విద్యుత్ లేపనం","కాథోడ్","ఆనోడ్","ఫారడే నియమ"],
    ex:{plating:["వెండి పూత","క్రోమ్"],refining:["రాగి శుద్ధి","శుద్ధి"],water:["నీటి విద్యుద్విశ్లేషణ","నీటిని విడ"],smelting:["అల్యూమినియం","బాక్సైట్"]},
    param:{I:["ప్రవాహం"],t:["కాలం"]},
    silver:["వెండి"],copper:["రాగి"],hyd:["హైడ్రోజన్","నీటి విద్యుద్విశ్లేషణ","నీటిని విడ"],alu:["అల్యూమినియం"],hour:["గంట"],minute:["నిమిష"],second:["సెకన"]},
  ta:{law:["மின்னாற்பகுப்பு","மின்முலாம்","எதிர்மின்வாய்","நேர்மின்வாய்","ஃபாரடே விதி"],
    ex:{plating:["வெள்ளி முலாம்","குரோம்"],refining:["தாமிரத் தூய்மை","தூய்மையாக்கல்","செம்பு தூய்மை"],water:["நீரின் மின்","நீரைப் பிரித்தல்"],smelting:["அலுமினியம்","பாக்சைட்"]},
    param:{I:["மின்னோட்ட"],t:["நேரம்"]},
    silver:["வெள்ளி"],copper:["தாமிர","செம்பு"],hyd:["ஹைட்ரஜன்","நீரின் மின்","நீரைப் பிரித்தல்"],alu:["அலுமினிய"],hour:["மணி"],minute:["நிமிட"],second:["வினாடி"]},
  kn:{law:["ವಿದ್ಯುದ್ವಿಭಜನೆ","ವಿದ್ಯುತ್ ಲೇಪನ","ಕ್ಯಾಥೋಡ್","ಆನೋಡ್","ಫ್ಯಾರಡೆ ನಿಯಮ"],
    ex:{plating:["ಬೆಳ್ಳಿ ಲೇಪನ","ಕ್ರೋಮ್"],refining:["ತಾಮ್ರದ ಶುದ್ಧೀಕರಣ","ಶುದ್ಧೀಕರಣ"],water:["ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ","ನೀರನ್ನು ವಿಭಜ"],smelting:["ಅಲ್ಯೂಮಿನಿಯಂ","ಬಾಕ್ಸೈಟ್"]},
    param:{I:["ಪ್ರವಾಹ"],t:["ಸಮಯ"]},
    silver:["ಬೆಳ್ಳಿ"],copper:["ತಾಮ್ರ"],hyd:["ಹೈಡ್ರೋಜನ್","ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ","ನೀರನ್ನು ವಿಭಜ"],alu:["ಅಲ್ಯೂಮಿನಿಯಂ"],hour:["ಗಂಟೆ"],minute:["ನಿಮಿಷ"],second:["ಸೆಕೆಂಡ"]}
}
});
})(window.TB);
