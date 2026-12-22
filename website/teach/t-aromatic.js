// Benzene & Aromatic Compounds — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='aromatic', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "COOH" from reading as an English word in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>d==='-'?'⁻':SUP[+d]).join('');
const sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); const e=Math.floor(Math.log10(x)); return fmt(x/Math.pow(10,e),2)+' × 10'+sup(e); };
const nice=x=>(x>=0.01&&x<1e5)||x===0?fmt(x):sci(x);
const NA=6.022e23;
// compounds: key, atoms, aromatic rings, π electrons in those rings, ring layout, substituent labels
const CMP=['C₆H₆','C₁₀H₈','C₉H₈O₄','C₁₆H₁₀N₂O₂','C₈H₈','C₇H₈','C₆H₆O','C₆H₅Cl','C₆H₅NO₂'];
// dir = where a new group goes in electrophilic substitution (all / ortho-para / meta), rel = nitration rate compared with benzene
const D={'C₆H₆':{k:'bz',C:6,H:6,O:0,N:0,r:1,pi:6,lay:'one',sub:[],dir:'all',rel:1},
  'C₇H₈':{k:'tol',C:7,H:8,O:0,N:0,r:1,pi:6,lay:'one',sub:['–CH₃'],dir:'op',rel:25},
  'C₆H₆O':{k:'phe',C:6,H:6,O:1,N:0,r:1,pi:6,lay:'one',sub:['–OH'],dir:'op',rel:1000},
  'C₆H₅Cl':{k:'clb',C:6,H:5,O:0,N:0,Cl:1,r:1,pi:6,lay:'one',sub:['–Cl'],dir:'op',rel:0.03},
  'C₆H₅NO₂':{k:'nbz',C:6,H:5,O:2,N:1,r:1,pi:6,lay:'one',sub:['–NO₂'],dir:'m',rel:6e-8},
  'C₁₀H₈':{k:'nap',C:10,H:8,O:0,N:0,r:2,pi:10,lay:'fused',sub:[]},
  'C₉H₈O₄':{k:'asp',C:9,H:8,O:4,N:0,r:1,pi:6,lay:'one',sub:['–COOH','–OCOCH₃']},
  'C₁₆H₁₀N₂O₂':{k:'ind',C:16,H:10,O:2,N:2,r:2,pi:12,lay:'two',sub:['C=O','N–H']},
  'C₈H₈':{k:'sty',C:8,H:8,O:0,N:0,r:1,pi:6,lay:'one',sub:['–CH=CH₂'],dir:'op'}};
const ACT=['C₆H₆O','C₇H₈','C₆H₆','C₆H₅Cl','C₆H₅NO₂'];   // fastest → slowest to nitrate
const Mof=d=>+(12*d.C+d.H+16*d.O+14*d.N+35.5*(d.Cl||0)).toFixed(1);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p){ const c=D[p.c]?p.c:'C₆H₆', d=D[c], M=Mof(d), m=isFinite(+p.m)?+p.m:0, n=m/M;
  return {c,d,M,m,n,N:n*NA,pc:1200*d.C/M,name:tx('cmp.'+d.k)}; }
function hex(c,cx,cy,R){ c.beginPath(); for(let k=0;k<6;k++){ const a=Math.PI/6+k*Math.PI/3, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a); k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); }
// one ring: hexagon, Kekulé double bonds that flip, the delocalised circle and its orbiting π electrons
function ring(c,cx,cy,R,t,ne,fin){
  c.strokeStyle=THEME.ink; c.lineWidth=4; hex(c,cx,cy,R); c.stroke();
  const flip=fin?0:clamp(Math.sin(t*1.6)*1.4,-1,1), dl=fin?1:0.35+0.3*Math.sin(t*0.8);
  c.globalAlpha=Math.abs(flip)*(1-dl*0.6); c.strokeStyle=THEME.gold; c.lineWidth=3;
  const off=flip>0?0:1;
  for(let k=off;k<6;k+=2){ const a1=Math.PI/6+k*Math.PI/3, a2=a1+Math.PI/3, r2=R*0.78;
    c.beginPath(); c.moveTo(cx+r2*Math.cos(a1),cy+r2*Math.sin(a1)); c.lineTo(cx+r2*Math.cos(a2),cy+r2*Math.sin(a2)); c.stroke(); }
  c.globalAlpha=dl; c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R*0.55,0,7); c.stroke(); c.globalAlpha=1;
  c.fillStyle=THEME.vel; for(let k=0;k<ne;k++){ const a=t*1.4+k*2*Math.PI/ne; c.beginPath(); c.arc(cx+R*0.55*Math.cos(a),cy+R*0.55*Math.sin(a),5,0,7); c.fill(); }
}
TB.topic({
id:ID, subj:'chem', ord:43, short:'C₆H₆ ⌬',
hint:["mass"],
route:[{re:'aromatic|aromátic|benzene|benceno|naphthal|naftal|moth ?ball|bolas? de naftalina|aspirin|aspirina|indigo|índigo|styrene|estireno|delocali|deslocaliz|kekul|h[uü]ckel|π[- ]electr|pi[- ]electr|electrones π', kw:'rb', s:10}],
formula:'C₆H₆ · 6 π e⁻ · 4n + 2',
params:{ c:{l:'p.c',choice:CMP}, m:{l:'p.m',u:'g',min:0.1,max:500,step:0.1,kind:'mass'} },
examples:[
  {id:'mothball',set:{c:'C₁₀H₈',m:5}},
  {id:'aspirin',set:{c:'C₉H₈O₄',m:0.3}},
  {id:'dye',set:{c:'C₁₆H₁₀N₂O₂',m:3}},
  {id:'foam',set:{c:'C₈H₈',m:4}},
  {id:'eas',set:{c:'C₇H₈',m:9.2}}
],
calc(p){ const I=info(p); return {M:I.M,n:I.n,N:I.N}; },
vals(p,r,ex){ const I=info(p), d=I.d;
  return [[tx('v.c'),I.name],[tx('v.F'),I.c],[tx('v.r'),String(d.r)],[tx('v.pi'),String(d.pi)],[tx('v.M'),tx('u.gmol',{M:I.M})],[tx('v.n'),tx('u.mol',{n:nice(I.n)})],
    [tx('v.N'),sci(I.N)],[tx('v.C'),fmt(I.pc)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const I=info(p), d=I.d, m=I.m<1?`${fmt(I.m*1000)} mg`:`${fmt(I.m)} g`, out=[], def={mothball:'C₁₀H₈',aspirin:'C₉H₈O₄',dye:'C₁₆H₁₀N₂O₂',foam:'C₈H₈',eas:'C₇H₈'}[ex.id], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, formulas and names are filled in with {placeholders}.
  const v={m,nm:I.name,Nm:I.name[0].toUpperCase()+I.name.slice(1),c:I.c,r:d.r,pi:d.pi,g1:d.sub[0],g2:d.sub[1],M:I.M,mg:fmt(I.m),mm:fmt(I.n*1000),mol:nice(I.n),N:sci(I.N),pc:fmt(I.pc)};
  out.push((I.c===def?S(ex.id)+' ':'')+S('board',v));
  out.push(S('benz'));
  out.push(S('r'+(d.r>1?'N':'1')+'s'+Math.min(d.sub.length,2),v));
  out.push(S(I.n<0.1?'cntMm':'cnt',v));
  if(ex.id==='eas') out.push(S(d.dir==='all'?'eAll':d.k==='clb'?'eClb':d.dir==='op'?'eOp':d.dir==='m'?'eM':'ePick',v));
  out.push(S('end'));
  return out; },
talk(p,r,ex){ const I=info(p), d=I.d;
  return [tx('t1',{x:I.name,F:I.c,r:d.r,e:d.pi}),tx('t2',{m:fmt(p.m),M:I.M,n:nice(I.n),N:sci(I.N),pc:fmt(I.pc)}),tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6.'+(d.dir||'none'),{x:I.name}),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p), d=I.d, fin=t>=999;
  label(c,I.name+' · '+I.c,330,28,THEME.gold,20);
  c.fillStyle=THEME.panel; rr(c,16,52,628,300,16); c.fill();
  const R=62, cy=200;
  if(ex.id==='eas'&&d.dir){ // electrophilic substitution: NO₂⁺ attacks the positions the group directs to, via the σ-complex, then H⁺ leaves
    const cx=200, cy=215, ok=k=>d.dir==='all'?k>0:d.dir==='op'?(k===1||k===3||k===5):(k===2||k===4), P=k=>[cx+R*Math.cos(-Math.PI/2+k*Math.PI/3),cy+R*Math.sin(-Math.PI/2+k*Math.PI/3)];
    const list=[1,2,3,4,5].filter(ok), ph=fin?0.99:(t/3)%1, cyc=fin?0:Math.floor(t/3)%list.length, tgt=list[cyc], st=ph<0.4?0:ph<0.75?1:2;
    // (positions 1–5 counted round from the group at the top; the target loses its marker once NO₂ sits there)
    ring(c,cx,cy,R,t,st===1?4:6,fin||st!==1);
    if(d.sub.length){ const [x1,y1]=P(0); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1,y1-40); c.stroke(); label(c,F(d.sub[0]),x1,y1-54,THEME.force,16); }
    for(let k=1;k<6;k++){ if(st===2&&k===tgt) continue; const [x,y]=P(k), ux=(x-cx)/R, uy=(y-cy)/R; c.fillStyle=ok(k)?THEME.good:THEME.muted; c.globalAlpha=ok(k)?1:0.5; c.beginPath(); c.arc(x+ux*22,y+uy*22,7,0,7); c.fill(); c.globalAlpha=1;
      label(c,tx(k===1||k===5?'c.o':k===2||k===4?'c.m':'c.p'),x+ux*64,y+uy*44,ok(k)?THEME.good:THEME.muted,13); }
    const [tx0,ty0]=P(tgt), ux=(tx0-cx)/R, uy=(ty0-cy)/R, far=st===0?1-ph/0.4:0;
    if(st<2){ const ex2=tx0+ux*(26+90*far), ey2=ty0+uy*(26+90*far); c.fillStyle='#3949ab'; c.beginPath(); c.arc(ex2,ey2,17,0,7); c.fill(); c.fillStyle='#fff'; c.font='800 12px '+CF; c.fillText('NO₂⁺',ex2,ey2+1,32); }
    else { label(c,'NO₂',tx0+ux*30,ty0+uy*30,'#5c6bc0',15); const hy=(ph-0.75)/0.25; label(c,'H⁺',tx0+ux*(40+60*hy)+30,ty0+uy*(40+60*hy),THEME.force,14); }
    const steps=['c.s1','c.s2','c.s3']; steps.forEach((k,i)=>label(c,(i+1)+'. '+tx(k),470,130+i*44,i===st?THEME.gold:THEME.muted,14));
    label(c,tx(d.dir==='m'?'c.dirm':d.dir==='op'?'c.dirop':'c.dirall'),470,270,THEME.good,15);
    if(d.rel) label(c,tx('c.rel',{x:nice(d.rel)}),470,300,d.rel>=1?THEME.good:THEME.force,14); }
  else if(d.lay==='fused'){ const s=R*Math.sqrt(3)/2; ring(c,330-s,cy,R,t,5,fin); ring(c,330+s,cy,R,t+0.5,5,fin); }
  else if(d.lay==='two'){ ring(c,200,cy,R,t,6,fin); ring(c,460,cy,R,t+0.5,6,fin);
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(200+R*0.87,cy); c.lineTo(305,cy); c.moveTo(355,cy); c.lineTo(460-R*0.87,cy); c.stroke();
    c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(305,cy-5); c.lineTo(355,cy-5); c.moveTo(305,cy+5); c.lineTo(355,cy+5); c.stroke();
    d.sub.forEach((s,i)=>label(c,F(s),330+(i?60:-60),cy+(i?62:-62),THEME.force,15)); }
  else { ring(c,330,cy,R,t,6,fin);
    d.sub.forEach((s,i)=>{ const a=i?Math.PI/6:-Math.PI/2, x1=330+R*Math.cos(a), y1=cy+R*Math.sin(a), x2=330+(R+44)*Math.cos(a), y2=cy+(R+44)*Math.sin(a);
      c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); label(c,F(s),x2+(i?40:0),y2+(i?0:-12),THEME.force,16); }); }
  label(c,tx('c.pi',{e:d.pi}),330,330,THEME.vel,16);
  if(!(ex.id==='eas'&&d.dir)) label(c,tx('c.bond'),330,72,THEME.muted,14);
  // the everyday object
  const ox=660, oy=52; c.fillStyle=THEME.panel; rr(c,ox,oy,284,300,16); c.fill(); const cx=ox+142;
  if(ex.id==='aspirin'){ c.fillStyle='#cfd8dc'; rr(c,cx-90,oy+100,180,130,12); c.fill();
    for(let i=0;i<3;i++) for(let j=0;j<2;j++){ const x=cx-55+i*55, y=oy+135+j*60, on=fin||((t*0.8)%6)<5-i-j*3; c.fillStyle=on?'#fff':'rgba(255,255,255,0.25)'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); c.moveTo(x-12,y); c.lineTo(x+12,y); c.stroke(); } }
  else if(ex.id==='eas'){ c.fillStyle='rgba(255,241,118,0.6)'; c.beginPath(); c.moveTo(cx-16,oy+90); c.lineTo(cx+16,oy+90); c.lineTo(cx+16,oy+150); c.lineTo(cx+70,oy+260); c.lineTo(cx-70,oy+260); c.lineTo(cx-16,oy+150); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke(); for(let k=0;k<5;k++){ const u=((t*0.5)+k/5)%1; c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(cx-30+k*15,oy+250-u*90,4,0,7); c.fill(); }
    label(c,tx('c.lab'),cx,oy+286,THEME.fric,13); }
  else if(ex.id==='dye'){ const u=fin?1:clamp((t%6)/4,0,1); c.fillStyle='#eceff1'; rr(c,cx-70,oy+80,140,190,10); c.fill();
    c.fillStyle='#283593'; rr(c,cx-70,oy+80+190*(1-u),140,190*u,10); c.fill(); c.strokeStyle='#ffb300'; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx-60,oy+120); c.lineTo(cx-60,oy+262); c.moveTo(cx+60,oy+120); c.lineTo(cx+60,oy+262); c.stroke(); c.setLineDash([]); }
  else if(ex.id==='foam'){ c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(cx-60,oy+100); c.lineTo(cx+60,oy+100); c.lineTo(cx+42,oy+260); c.lineTo(cx-42,oy+260); c.closePath(); c.fill();
    c.fillStyle='rgba(144,164,174,0.5)'; for(let k=0;k<14;k++){ c.beginPath(); c.arc(cx-40+(k*37)%80,oy+120+(k*53)%130,4,0,7); c.fill(); }
    c.strokeStyle='rgba(158,158,158,0.8)'; c.lineWidth=3; for(let k=0;k<3;k++){ const u=((t*0.4)+k/3)%1; c.globalAlpha=1-u; c.beginPath(); c.moveTo(cx-20+k*20,oy+92-u*40); c.quadraticCurveTo(cx-30+k*20,oy+80-u*40,cx-20+k*20,oy+68-u*40); c.stroke(); } c.globalAlpha=1; }
  else { c.fillStyle='#8d6e63'; rr(c,cx-100,oy+70,200,210,8); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(cx-2,oy+70,4,210);
    c.strokeStyle='#bdbdbd'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-80,oy+100); c.lineTo(cx+80,oy+100); c.stroke();
    for(let k=0;k<4;k++){ const y=oy+245+2*Math.sin(t*2+k); c.fillStyle='#fafafa'; c.beginPath(); c.arc(cx-60+k*40,y,14,0,7); c.fill(); }
    c.strokeStyle='rgba(200,200,200,0.7)'; c.lineWidth=2; for(let k=0;k<4;k++){ const u=((t*0.5)+k/4)%1; c.globalAlpha=1-u; c.beginPath(); c.arc(cx-60+k*40,oy+225-u*90,4+u*8,0,7); c.stroke(); } c.globalAlpha=1; }
  label(c,tx('ex.'+(['mothball','aspirin','dye','foam','eas'].includes(ex.id)?ex.id:'mothball')).replace(/^\S+\s/,''),cx,oy+28,THEME.ink,14);
  // the amount: moles and molecules, and the three bond lengths (benzene sits between single and double)
  const bx=40, by=376; c.fillStyle=THEME.panel; rr(c,bx-8,by-8,896,140,12); c.fill();
  const bars=[['c.single',154,THEME.muted],['c.ring',139,THEME.vel],['c.double',134,THEME.gold]], grow=fin?1:clamp((t%8)/1.5,0.2,1);
  bars.forEach(([k,v,col],i)=>{ const y=by+10+i*40, w=(v-100)*6*grow; c.fillStyle=col; rr(c,bx+200,y,w,26,6); c.fill(); label(c,tx(k),bx+96,y+13,col,14); label(c,v+' pm',bx+200+w+40,y+13,THEME.ink,14); });
  label(c,tx('c.n',{m:fmt(p.m),M:I.M,n:nice(I.n)}),780,by+30,THEME.ink,15);
  label(c,tx('c.N',{N:sci(I.N)}),780,by+80,THEME.good,15);
},
problems(p,r,ex){
  const I=info(p), d=I.d;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),x:I.name,F:I.c}),steps:[`M = 12 × ${d.C} + 1 × ${d.H}${d.O?' + 16 × '+d.O:''}${d.N?' + 14 × '+d.N:''}${d.Cl?' + 35.5 × '+d.Cl:''} = ${I.M}`,`n = ${fmt(p.m)} ÷ ${I.M} = ${nice(I.n)}`,
    `N = ${nice(I.n)} × 6.02 × 10²³ = ${sci(I.N)}`,`C: 12 × ${d.C} ÷ ${I.M} × 100 = ${fmt(I.pc)} %`],ans:tx('a1',{n:nice(I.n),N:sci(I.N),pc:fmt(I.pc)})};
  const e2=pick([2,4,6,8,10,12,14,18]), k2=(e2-2)/4;
  const q2={q:tx('q2',{e:e2}),steps:[tx('s2a'),`(${e2} − 2) ÷ 4 = ${fmt(k2)}`],ans:Number.isInteger(k2)?tx('a2y',{k:k2}):tx('a2n')};
  const mg=pick([75,150,300,325,500]), n3=mg/1000/180;
  const q3={q:tx('q3',{mg}),steps:[`${mg} mg = ${fmt(mg/1000,3)} g`,`n = ${fmt(mg/1000,3)} ÷ 180 = ${sci(n3)}`,`N = ${sci(n3)} × 6.02 × 10²³ = ${sci(n3*NA)}`],ans:tx('a3',{n:sci(n3),N:sci(n3*NA)})};
  const k4=rint(2,6), g4=pick([3,4,5]), n4=k4*g4/128;
  const q4={q:tx('q4',{k:k4,g:g4}),steps:[`m = ${k4} × ${g4} = ${k4*g4} g`,`n = ${k4*g4} ÷ 128 = ${fmt(n4)}`,`N = ${fmt(n4)} × 6.02 × 10²³ = ${sci(n4*NA)}`],ans:tx('a4',{n:fmt(n4),N:sci(n4*NA)})};
  const c5=pick(['C₇H₈','C₆H₆O','C₆H₅Cl','C₆H₅NO₂']), d5=D[c5];
  const q5={q:tx('q5',{x:tx('cmp.'+d5.k),g:F(d5.sub[0])}),steps:[tx('s5.'+d5.dir,{g:F(d5.sub[0])}),tx(d5.rel>=1?'s5a':'s5d')],ans:tx('a5.'+d5.dir)};
  const i6=rint(0,3), j6=rint(i6+1,4), A6=D[ACT[i6]], B6=D[ACT[j6]];
  const q6={q:tx('q6',{a:tx('cmp.'+B6.k),b:tx('cmp.'+A6.k)}),steps:[tx('s6a'),tx('s6b',{a:tx('cmp.'+A6.k),x:nice(A6.rel),b:tx('cmp.'+B6.k),y:nice(B6.rel)})],ans:tx('cmp.'+A6.k)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW;
  let ci=-1; ['cbz','cnap','casp','cind','csty','ctol','cphe','cclb','cnbz'].forEach((k,i)=>{ if(x.has(q,KW[k]||[])) ci=i; });
  if(ci>=0) setP('c',CMP[ci],tx('p.c')+': '+tx('cmp.'+D[CMP[ci]].k));
  nums.forEach(n=>{ const pre=x.raw.slice(Math.max(0,n.at-1),n.at), a=after(x,n);
    if(/[A-Za-z]/.test(pre)){ n.kind='used'; return; }   // a subscript inside a formula such as C6H6
    if(/^mg\b/.test(a)||starts(a,KW.mg)){ setP('m',n.v/1000); n.kind='used'; }
    else if(n.kind==='mass'&&!/^g\s*\/\s*mol/.test(a)) setP('m',n.v*n.f*1000);
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","mothballs: 5 g of naphthalene in a wardrobe","mothball",{"c":"C₁₀H₈","m":5}],
  ["en","an aspirin tablet with 300 mg of acetylsalicylic acid","aspirin",{"c":"C₉H₈O₄","m":0.3}],
  ["en","indigo dye for blue jeans, 3 g, two benzene rings","dye",{"c":"C₁₆H₁₀N₂O₂","m":3}],
  ["en","polystyrene foam cup of 4 g made from styrene","foam",{"c":"C₈H₈","m":4}],
  ["es","bolas de naftalina en el armario, 10 g","mothball",{"c":"C₁₀H₈","m":10}],
  ["es","benceno y electrones π deslocalizados en un vaso de poliestireno de 2 g","foam",{"m":2}],
  ["hi","अलमारी में नैफ़्थलीन की गोलियाँ, 5 ग्राम","mothball",{"m":5}],
  ["te","ఆస్పిరిన్ మాత్ర 500 mg","aspirin",{"m":0.5}],
  ["ta","நீல ஜீன்ஸ் சாயம் இண்டிகோ, 3 கிராம்","dye",{"m":3}],
  ["kn","ಪಾಲಿಸ್ಟೈರೀನ್ ಫೋಮ್ ಲೋಟ 4 ಗ್ರಾಂ, ಸ್ಟೈರೀನ್","foam",{"c":"C₈H₈","m":4}],
  ["en","electrophilic substitution: nitration of toluene, ortho and para director","eas",{"c":"C₇H₈"}],
  ["en","nitration of nitrobenzene: a meta director","eas",{"c":"C₆H₅NO₂"}],
  ["es","sustitución electrofílica: nitración del tolueno","eas",{"c":"C₇H₈"}],
  ["hi","इलेक्ट्रॉनस्नेही प्रतिस्थापन: टॉलूईन का नाइट्रीकरण","eas",{"c":"C₇H₈"}],
  ["te","ఎలక్ట్రాన్ అభిలాషక ప్రతిక్షేపణ: టోలీన్ నైట్రీకరణం","eas",{"c":"C₇H₈"}],
  ["ta","எலக்ட்ரான் கவர் பதிலீடு: டொலுயீன் நைட்ரோ ஏற்றம்","eas",{"c":"C₇H₈"}],
  ["kn","ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆದೇಶ: ಟೊಲ್ಯೂಯೀನ್ ನೈಟ್ರೀಕರಣ","eas",{"c":"C₇H₈"}]
],
i18n:fixI({
 en:{
  "sw.mothball":"Mothballs are naphthalene (poisonous if swallowed: keep away from children).","sw.aspirin":"Aspirin is a medicine (take it only as a doctor or pharmacist says).","sw.dye":"Blue jeans are dyed with indigo.","sw.foam":"Foam cups are made from styrene.","sw.eas":"Chemists add new groups to benzene rings (teacher demo in a fume cupboard).","sw.board":"On the board: {m} of <b>{nm}</b> ({c}).","sw.benz":"<b>Benzene</b> is a flat ring of 6 carbon atoms. Its ring electrons (π electrons) are not stuck in fixed double bonds: they are shared all round the ring, which makes the ring extra stable. Rings like this are called <b>aromatic</b>.","sw.r1s0":"{Nm} has {r} ring with {pi} shared π electrons.","sw.r1s1":"{Nm} has {r} ring with {pi} shared π electrons, plus extra group {g1}.","sw.r1s2":"{Nm} has {r} ring with {pi} shared π electrons, plus extra groups {g1} and {g2}.","sw.rNs0":"{Nm} has {r} rings with {pi} shared π electrons.","sw.rNs1":"{Nm} has {r} rings with {pi} shared π electrons, plus extra group {g1}.","sw.rNs2":"{Nm} has {r} rings with {pi} shared π electrons, plus extra groups {g1} and {g2}.","sw.cnt":"Count it: one mole (a big, fixed pack) weighs {M} g, so {mg} g ÷ {M} = <b>{mol} mol</b>, about {N} molecules. Carbon is {pc}% of the mass.","sw.cntMm":"Count it: one mole (a big, fixed pack) weighs {M} g, so {mg} g ÷ {M} = <b>{mm} millimoles</b>, about {N} molecules. Carbon is {pc}% of the mass.","sw.eAll":"In benzene all six carbons are the same, so a new group can go on any of them.","sw.eClb":"The chlorine on chlorobenzene slows the ring down, but still sends a new group next to it or opposite it (ortho or para).","sw.eOp":"The group already on {nm} pushes electrons into the ring, so a new group goes next to it or opposite it (ortho or para).","sw.eM":"The group already on nitrobenzene pulls electrons out, so the ring reacts slowly and a new group goes one step away (meta).","sw.ePick":"Pick benzene, toluene, phenol, chlorobenzene or nitrobenzene to see where a new group goes.","sw.end":"Benzene itself is toxic and never used at home. Try it: pick another compound and count its rings and shared electrons.",
  "name":"Benzene & Aromatic Compounds",
  "fsub":"in an aromatic ring the six π electrons are shared round the whole ring (delocalised), so every C–C bond is the same length and the ring is extra stable",
  "idea":"Benzene, C₆H₆, is a flat ring of six carbons. Drawn with three double bonds it should have short and long bonds, but all six bonds are 139 pm: the π electrons spread round the ring. A flat ring with 4n + 2 π electrons (6, 10, 14 …) is aromatic. Mothballs, aspirin, indigo dye and polystyrene all contain benzene rings.",
  "p.c":"compound","p.m":"mass of the sample",
  "ex.mothball":"🧥 Naphthalene mothballs in a wardrobe","ex.aspirin":"💊 Aspirin tablet at the pharmacy","ex.dye":"👖 Indigo dye for blue jeans","ex.foam":"🥤 Polystyrene foam cup",
  "cmp.bz":"benzene","cmp.nap":"naphthalene","cmp.asp":"aspirin","cmp.ind":"indigo","cmp.sty":"styrene",
  "v.c":"compound","v.F":"molecular formula","v.r":"benzene rings","v.pi":"π electrons in the rings","v.M":"molar mass","v.n":"amount","v.N":"molecules","v.C":"carbon by mass",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"{x} ({F}) has {r} benzene ring(s) with {e} π electrons spread round them, not fixed in double bonds.",
  "t2":"{m} g ÷ {M} g/mol = {n} mol = {N} molecules. Carbon is {pc} % of the mass.",
  "t3.mothball":"Ask: a mothball gets smaller without melting. Where does it go? (Naphthalene sublimes: solid straight to vapour.)",
  "t3.aspirin":"Ask: aspirin has an acid group on its ring. Why should the tablet be taken with water and food, only as a doctor advises? (The acid can upset the stomach.)",
  "t3.dye":"Ask: why are dyes like indigo strongly coloured? (Large delocalised systems absorb visible light; indigo absorbs orange, so we see blue.)",
  "t3.foam":"Ask: styrene has a ring and a C=C. Which part joins up to make polystyrene? (The C=C outside the ring; the rings hang off the chain.)",
  "t4.mothball":"Naphthalene mothballs are poisonous if swallowed: keep them away from children and food. Many homes now use camphor or cedar instead.",
  "t4.aspirin":"Aspirin (acetylsalicylic acid) is made in factories from benzene-ring compounds. Medicines are taken only as a doctor or pharmacist advises.",
  "t4.dye":"Indigo once came from the indigo plant grown in India; now most is made in factories. Dye works must clean their waste water.",
  "t4.foam":"Polystyrene (recycling code 6) is light and insulates well, but it does not break down for hundreds of years. Benzene itself is toxic and is never used at home.",
  "q1":"On the board: {m} g of {x} ({F}). Find the amount in moles, the number of molecules and the percentage of carbon by mass.",
  "a1":"{n} mol, {N} molecules, {pc} % carbon",
  "q2":"A flat ring of carbon atoms holds {e} π electrons. Is it aromatic by Hückel's rule?",
  "s2a":"Hückel's rule: a flat ring is aromatic when it has 4n + 2 π electrons, n = 0, 1, 2 …",
  "a2y":"Yes: 4n + 2 with n = {k}","a2n":"No: it is not 4n + 2 for a whole number n",
  "q3":"An aspirin tablet contains {mg} mg of aspirin, C₉H₈O₄ (M = 180 g/mol). How many moles and molecules is that?",
  "a3":"{n} mol, {N} molecules",
  "q4":"A wardrobe holds {k} naphthalene mothballs of {g} g each (C₁₀H₈, M = 128 g/mol). How many moles and molecules of naphthalene are there?",
  "a4":"{n} mol, {N} molecules",
  "c.pi":"{e} π electrons, delocalised","c.bond":"all ring bonds equal: 139 pm","c.single":"C–C single","c.ring":"benzene ring","c.double":"C=C double",
  "c.n":"n = {m} ÷ {M} = {n} mol","c.N":"{N} molecules",
  "cmp.tol":"toluene",
  "cmp.phe":"phenol",
  "cmp.clb":"chlorobenzene",
  "cmp.nbz":"nitrobenzene",
  "ex.eas":"🧪 Nitration: where does the new group go?",
  "t3.eas":"Ask: why does benzene substitute instead of adding like an alkene? (Addition would destroy the stable 6 π-electron ring; substitution keeps it.)",
  "t4.eas":"Nitration (conc. HNO₃ + conc. H₂SO₄, done by a teacher in a fume hood) makes nitrobenzene, the start of aniline, dyes and medicines like paracetamol; nitrating toluene three times gives TNT.",
  "t5":"Electrophilic substitution: 1) an electrophile forms (NO₂⁺ from HNO₃ + H₂SO₄; Br⁺ from Br₂ + FeBr₃; SO₃; R⁺ or RCO⁺ with AlCl₃ in Friedel–Crafts reactions); 2) it attacks the π cloud, giving a carbocation (σ-complex, arenium ion); 3) H⁺ leaves and the aromatic ring comes back.",
  "t6.all":"In {x} all six carbons are the same, so the first new group can go anywhere: one product.",
  "t6.op":"In {x} the group already on the ring pushes electrons in (+R or +I), so new groups go ortho and para to it.",
  "t6.m":"In {x} the group already on the ring pulls electrons out (−R, −I), so the ring reacts slowly and the new group goes meta.",
  "t6.none":"{x} has more than one ring or group, so directive influence is not shown here; pick benzene, toluene, phenol, chlorobenzene or nitrobenzene.",
  "t7":"Health note: benzene and hydrocarbons with several fused rings (such as benzopyrene in tobacco smoke, soot and charred food) are toxic and can cause cancer after long exposure, because they damage DNA. That is why schools use safer solvents and petrol vapour is controlled.",
  "c.o":"ortho",
  "c.m":"meta",
  "c.p":"para",
  "c.s1":"NO₂⁺ attacks",
  "c.s2":"σ-complex (C⁺)",
  "c.s3":"H⁺ leaves",
  "c.dirm":"meta director",
  "c.dirop":"ortho/para director",
  "c.dirall":"all positions equal",
  "c.rel":"{x} × benzene's rate",
  "c.lab":"⚠ teacher only, fume hood",
  "q5":"{x} (ring group {g}) is nitrated. Where does the –NO₂ group go?",
  "s5.op":"{g} gives electrons to the ring: ortho/para director",
  "s5.m":"{g} pulls electrons from the ring: meta director",
  "s5a":"It activates the ring: faster than benzene",
  "s5d":"It deactivates the ring: slower than benzene",
  "a5.op":"ortho and para (mostly para)",
  "a5.m":"meta",
  "q6":"Which is nitrated faster: {a} or {b}?",
  "s6a":"Electron-giving groups speed electrophilic substitution; electron-pulling groups slow it",
  "s6b":"Rates compared with benzene: {a} ≈ {x}, {b} ≈ {y}"
 },
 es:{
  "sw.mothball":"Las bolitas de naftalina son naftaleno (venenosas si se tragan: lejos de los niños).","sw.aspirin":"La aspirina es un medicamento (tómala solo como diga el médico o el farmacéutico).","sw.dye":"Los vaqueros azules se tiñen con índigo.","sw.foam":"Los vasos de espuma se hacen con estireno.","sw.eas":"Los químicos añaden grupos nuevos a los anillos de benceno (demostración del profesor en una campana de gases).","sw.board":"En la pizarra: {m} de <b>{nm}</b> ({c}).","sw.benz":"El <b>benceno</b> es un anillo plano de 6 átomos de carbono. Sus electrones del anillo (electrones π) no están fijos en dobles enlaces: se reparten por todo el anillo, y eso lo hace muy estable. Los anillos así se llaman <b>aromáticos</b>.","sw.r1s0":"{Nm}: {r} anillo con {pi} electrones π compartidos.","sw.r1s1":"{Nm}: {r} anillo con {pi} electrones π compartidos, más el grupo extra {g1}.","sw.r1s2":"{Nm}: {r} anillo con {pi} electrones π compartidos, más los grupos extra {g1} y {g2}.","sw.rNs0":"{Nm}: {r} anillos con {pi} electrones π compartidos.","sw.rNs1":"{Nm}: {r} anillos con {pi} electrones π compartidos, más el grupo extra {g1}.","sw.rNs2":"{Nm}: {r} anillos con {pi} electrones π compartidos, más los grupos extra {g1} y {g2}.","sw.cnt":"Cuéntalo: un mol (un paquete grande y fijo) pesa {M} g, así que {mg} g ÷ {M} = <b>{mol} mol</b>, unas {N} moléculas. El carbono es el {pc}% de la masa.","sw.cntMm":"Cuéntalo: un mol (un paquete grande y fijo) pesa {M} g, así que {mg} g ÷ {M} = <b>{mm} milimoles</b>, unas {N} moléculas. El carbono es el {pc}% de la masa.","sw.eAll":"En el benceno los seis carbonos son iguales, así que un grupo nuevo puede ir en cualquiera.","sw.eClb":"El cloro del clorobenceno frena el anillo, pero aun así manda el grupo nuevo al lado o enfrente (orto o para).","sw.eOp":"El grupo que ya tiene empuja electrones hacia el anillo, así que el grupo nuevo va al lado o enfrente (orto o para).","sw.eM":"El grupo que ya tiene el nitrobenceno saca electrones, así que el anillo reacciona despacio y el grupo nuevo va un paso más allá (meta).","sw.ePick":"Elige benceno, tolueno, fenol, clorobenceno o nitrobenceno para ver dónde va un grupo nuevo.","sw.end":"El benceno en sí es tóxico y nunca se usa en casa. Pruébalo: elige otro compuesto y cuenta sus anillos y electrones compartidos.",
  "name":"Benceno y compuestos aromáticos",
  "fsub":"en un anillo aromático los seis electrones π se reparten por todo el anillo (deslocalizados), así que todos los enlaces C–C miden lo mismo y el anillo es muy estable",
  "idea":"El benceno, C₆H₆, es un anillo plano de seis carbonos. Dibujado con tres dobles enlaces tendría enlaces cortos y largos, pero los seis miden 139 pm: los electrones π se reparten por el anillo. Un anillo plano con 4n + 2 electrones π (6, 10, 14 …) es aromático. La naftalina, la aspirina, el índigo y el poliestireno tienen anillos de benceno.",
  "p.c":"compuesto","p.m":"masa de la muestra",
  "ex.mothball":"🧥 Bolas de naftalina en el armario","ex.aspirin":"💊 Pastilla de aspirina en la farmacia","ex.dye":"👖 Tinte índigo de los vaqueros","ex.foam":"🥤 Vaso de poliestireno expandido",
  "cmp.bz":"benceno","cmp.nap":"naftaleno","cmp.asp":"aspirina","cmp.ind":"índigo","cmp.sty":"estireno",
  "v.c":"compuesto","v.F":"fórmula molecular","v.r":"anillos de benceno","v.pi":"electrones π en los anillos","v.M":"masa molar","v.n":"cantidad","v.N":"moléculas","v.C":"carbono en masa",
  "u.gmol":"{M} g/mol","u.mol":"{n} moles",
  "t1":"El {x} ({F}) tiene {r} anillo(s) de benceno con {e} electrones π repartidos, no fijos en dobles enlaces.",
  "t2":"{m} g ÷ {M} g/mol = {n} mol = {N} moléculas. El carbono es el {pc} % de la masa.",
  "t3.mothball":"Pregunta: una bola de naftalina se hace pequeña sin fundirse. ¿Adónde va? (El naftaleno sublima: pasa de sólido a vapor.)",
  "t3.aspirin":"Pregunta: la aspirina tiene un grupo ácido en su anillo. ¿Por qué se toma con agua y comida, y solo si lo indica un médico? (El ácido puede irritar el estómago.)",
  "t3.dye":"Pregunta: ¿por qué tintes como el índigo tienen tanto color? (Los sistemas deslocalizados grandes absorben luz visible; el índigo absorbe naranja y lo vemos azul.)",
  "t3.foam":"Pregunta: el estireno tiene un anillo y un C=C. ¿Qué parte se une para formar el poliestireno? (El C=C de fuera del anillo; los anillos cuelgan de la cadena.)",
  "t4.mothball":"Las bolas de naftalina son venenosas si se tragan: lejos de niños y alimentos. Muchas casas usan ahora alcanfor o cedro.",
  "t4.aspirin":"La aspirina (ácido acetilsalicílico) se fabrica a partir de compuestos con anillo de benceno. Los medicamentos se toman solo como indique el médico o el farmacéutico.",
  "t4.dye":"El índigo venía de la planta del añil cultivada en la India; hoy casi todo se fabrica. Las fábricas de tintes deben limpiar sus aguas residuales.",
  "t4.foam":"El poliestireno (código de reciclaje 6) es ligero y aísla bien, pero tarda cientos de años en degradarse. El benceno es tóxico y nunca se usa en casa.",
  "q1":"En la pizarra: {m} g de {x} ({F}). Halla la cantidad en moles, el número de moléculas y el porcentaje de carbono en masa.",
  "a1":"{n} mol; {N} moléculas; {pc} % de carbono",
  "q2":"Un anillo plano de carbonos tiene {e} electrones π. ¿Es aromático según la regla de Hückel?",
  "s2a":"Regla de Hückel: un anillo plano es aromático si tiene 4n + 2 electrones π, n = 0, 1, 2 …",
  "a2y":"Sí: 4n + 2 con n = {k}","a2n":"No: no es 4n + 2 para un n entero",
  "q3":"Una pastilla tiene {mg} mg de aspirina, C₉H₈O₄ (M = 180 g/mol). ¿Cuántos moles y moléculas son?",
  "a3":"{n} mol; {N} moléculas",
  "q4":"Un armario tiene {k} bolas de naftalina de {g} g cada una (C₁₀H₈, M = 128 g/mol). ¿Cuántos moles y moléculas de naftaleno hay?",
  "a4":"{n} mol; {N} moléculas",
  "c.pi":"{e} electrones π deslocalizados","c.bond":"enlaces del anillo iguales: 139 pm","c.single":"C–C simple","c.ring":"anillo de benceno","c.double":"C=C doble",
  "c.n":"n = {m} ÷ {M} = {n} mol","c.N":"{N} moléculas",
  "cmp.tol":"tolueno",
  "cmp.phe":"fenol",
  "cmp.clb":"clorobenceno",
  "cmp.nbz":"nitrobenceno",
  "ex.eas":"🧪 Nitración: ¿dónde va el nuevo grupo?",
  "t3.eas":"Pregunta: ¿por qué el benceno sustituye en vez de adicionar como un alqueno? (La adición destruiría el anillo estable de 6 electrones π; la sustitución lo conserva.)",
  "t4.eas":"La nitración (HNO₃ conc. + H₂SO₄ conc., la hace un profesor en una campana) produce nitrobenceno, punto de partida de la anilina, colorantes y medicamentos como el paracetamol; nitrar tres veces el tolueno da TNT.",
  "t5":"Sustitución electrofílica: 1) se forma un electrófilo (NO₂⁺ de HNO₃ + H₂SO₄; Br⁺ de Br₂ + FeBr₃; SO₃; R⁺ o RCO⁺ con AlCl₃ en las reacciones de Friedel–Crafts); 2) ataca la nube π y forma un carbocatión (complejo σ, ion arenio); 3) sale H⁺ y vuelve el anillo aromático.",
  "t6.all":"En el {x} los seis carbonos son iguales, así que el primer grupo nuevo puede ir a cualquiera: un solo producto.",
  "t6.op":"En el {x} el grupo que ya está en el anillo cede electrones (+R o +I), así que los nuevos grupos van a orto y para.",
  "t6.m":"En el {x} el grupo que ya está en el anillo retira electrones (−R, −I), así que el anillo reacciona despacio y el nuevo grupo va a meta.",
  "t6.none":"El {x} tiene más de un anillo o grupo, así que aquí no se muestra el efecto director; elige benceno, tolueno, fenol, clorobenceno o nitrobenceno.",
  "t7":"Nota de salud: el benceno y los hidrocarburos con varios anillos fusionados (como el benzopireno del humo del tabaco, el hollín y la comida quemada) son tóxicos y pueden causar cáncer tras una exposición larga, porque dañan el ADN. Por eso los colegios usan disolventes más seguros y se controlan los vapores de gasolina.",
  "c.o":"orto",
  "c.m":"meta",
  "c.p":"para",
  "c.s1":"ataca el NO₂⁺",
  "c.s2":"complejo σ (C⁺)",
  "c.s3":"sale H⁺",
  "c.dirm":"director meta",
  "c.dirop":"director orto/para",
  "c.dirall":"todas las posiciones iguales",
  "c.rel":"{x} × la velocidad del benceno",
  "c.lab":"⚠ solo profesor, campana",
  "q5":"Se nitra el {x} (grupo en el anillo {g}). ¿Dónde va el grupo –NO₂?",
  "s5.op":"{g} cede electrones al anillo: director orto/para",
  "s5.m":"{g} retira electrones del anillo: director meta",
  "s5a":"Activa el anillo: más rápido que el benceno",
  "s5d":"Desactiva el anillo: más lento que el benceno",
  "a5.op":"orto y para (sobre todo para)",
  "a5.m":"posición meta",
  "q6":"¿Cuál se nitra más rápido: {a} o {b}?",
  "s6a":"Los grupos que ceden electrones aceleran la sustitución electrofílica; los que los retiran la frenan",
  "s6b":"Velocidades respecto al benceno: {a} ≈ {x}, {b} ≈ {y}"
 },
 hi:{
  "sw.mothball":"नैफ़्थलीन की गोलियाँ नैफ़्थलीन होती हैं (निगलने पर ज़हरीली: बच्चों से दूर रखें)।","sw.aspirin":"ऐस्पिरिन एक दवा है (इसे केवल डॉक्टर या फ़ार्मासिस्ट के कहे अनुसार लें)।","sw.dye":"नीली जींस नील से रंगी जाती है।","sw.foam":"फ़ोम के कप स्टाइरीन से बनते हैं।","sw.eas":"रसायनज्ञ बेंज़ीन वलयों पर नए समूह जोड़ते हैं (धूम-कक्ष में शिक्षक का प्रदर्शन)।","sw.board":"बोर्ड पर: <b>{nm}</b> ({c}), मात्रा {m}।","sw.benz":"<b>बेंज़ीन</b> 6 कार्बन परमाणुओं का समतल वलय है। इसके वलय के इलेक्ट्रॉन (π इलेक्ट्रॉन) तय द्विआबंधों में बँधे नहीं रहते: वे पूरे वलय में बँटे रहते हैं, जिससे वलय बहुत स्थिर होता है। ऐसे वलयों को <b>ऐरोमैटिक</b> कहते हैं।","sw.r1s0":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन।","sw.r1s1":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन, और एक अतिरिक्त समूह {g1}।","sw.r1s2":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन, और अतिरिक्त समूह {g1} और {g2}।","sw.rNs0":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन।","sw.rNs1":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन, और एक अतिरिक्त समूह {g1}।","sw.rNs2":"{Nm}: {r} वलय, {pi} साझा π इलेक्ट्रॉन, और अतिरिक्त समूह {g1} और {g2}।","sw.cnt":"गिनिए: एक मोल (एक बड़ा, तय पैकेट) का भार {M} g है, इसलिए {mg} g ÷ {M} = <b>{mol} mol</b>, लगभग {N} अणु। द्रव्यमान का {pc}% कार्बन है।","sw.cntMm":"गिनिए: एक मोल (एक बड़ा, तय पैकेट) का भार {M} g है, इसलिए {mg} g ÷ {M} = <b>{mm} मिलीमोल</b>, लगभग {N} अणु। द्रव्यमान का {pc}% कार्बन है।","sw.eAll":"बेंज़ीन में सभी छह कार्बन एक जैसे हैं, इसलिए नया समूह किसी पर भी जा सकता है।","sw.eClb":"क्लोरोबेंज़ीन पर लगा क्लोरीन वलय को धीमा करता है, पर फिर भी नए समूह को अपने पास या सामने (ऑर्थो या पैरा) भेजता है।","sw.eOp":"पहले से लगा समूह वलय में इलेक्ट्रॉन धकेलता है, इसलिए नया समूह उसके पास या सामने (ऑर्थो या पैरा) जाता है।","sw.eM":"नाइट्रोबेंज़ीन पर पहले से लगा समूह इलेक्ट्रॉन बाहर खींचता है, इसलिए वलय धीरे अभिक्रिया करता है और नया समूह एक कदम दूर (मेटा) जाता है।","sw.ePick":"बेंज़ीन, टॉलूईन, फ़ीनॉल, क्लोरोबेंज़ीन या नाइट्रोबेंज़ीन चुनें और देखें कि नया समूह कहाँ जाता है।","sw.end":"बेंज़ीन ख़ुद ज़हरीली है और घर में कभी इस्तेमाल नहीं होती। करके देखें: कोई दूसरा यौगिक चुनें और उसके वलय और साझा इलेक्ट्रॉन गिनें।",
  "name":"बेंज़ीन और ऐरोमैटिक यौगिक",
  "fsub":"ऐरोमैटिक वलय में छह π इलेक्ट्रॉन पूरे वलय में फैले (विस्थानीकृत) रहते हैं, इसलिए हर C–C आबंध की लंबाई बराबर है और वलय बहुत स्थायी है",
  "idea":"बेंज़ीन, C₆H₆, छह कार्बनों का समतल वलय है। तीन द्विआबंधों से बनाएँ तो छोटे और लंबे आबंध होने चाहिए, पर सभी छह आबंध 139 pm हैं: π इलेक्ट्रॉन वलय में फैले हैं। 4n + 2 π इलेक्ट्रॉन (6, 10, 14 …) वाला समतल वलय ऐरोमैटिक होता है। नैफ़्थलीन की गोलियाँ, ऐस्पिरिन, नील रंजक और पॉलिस्टाइरीन सभी में बेंज़ीन वलय हैं।",
  "p.c":"यौगिक","p.m":"नमूने का द्रव्यमान",
  "ex.mothball":"🧥 अलमारी में नैफ़्थलीन की गोलियाँ","ex.aspirin":"💊 दवा की दुकान पर ऐस्पिरिन की गोली","ex.dye":"👖 नीली जींस का नील रंजक","ex.foam":"🥤 पॉलिस्टाइरीन फोम का कप",
  "cmp.bz":"बेंज़ीन","cmp.nap":"नैफ़्थलीन","cmp.asp":"ऐस्पिरिन","cmp.ind":"नील (इंडिगो)","cmp.sty":"स्टाइरीन",
  "v.c":"यौगिक","v.F":"अणुसूत्र","v.r":"बेंज़ीन वलय","v.pi":"वलयों में π इलेक्ट्रॉन","v.M":"मोलर द्रव्यमान","v.n":"मात्रा","v.N":"अणु","v.C":"द्रव्यमान में कार्बन",
  "u.gmol":"{M} ग्राम/मोल","u.mol":"{n} मोल",
  "t1":"{x} ({F}) में {r} बेंज़ीन वलय हैं, जिनमें {e} π इलेक्ट्रॉन फैले हैं, द्विआबंधों में बँधे नहीं।",
  "t2":"{m} ग्राम ÷ {M} ग्राम/मोल = {n} मोल = {N} अणु। द्रव्यमान का {pc} % कार्बन है।",
  "t3.mothball":"पूछें: नैफ़्थलीन की गोली बिना पिघले छोटी होती जाती है। वह कहाँ जाती है? (नैफ़्थलीन का ऊर्ध्वपातन होता है: ठोस सीधे वाष्प बनता है।)",
  "t3.aspirin":"पूछें: ऐस्पिरिन के वलय पर अम्ल समूह है। गोली पानी और भोजन के साथ, और केवल डॉक्टर की सलाह पर, क्यों लें? (अम्ल पेट को नुकसान पहुँचा सकता है।)",
  "t3.dye":"पूछें: नील जैसे रंजक इतने गहरे रंग के क्यों होते हैं? (बड़े विस्थानीकृत तंत्र दृश्य प्रकाश सोखते हैं; नील नारंगी सोखता है, इसलिए नीला दिखता है।)",
  "t3.foam":"पूछें: स्टाइरीन में एक वलय और एक C=C है। पॉलिस्टाइरीन बनाने में कौन-सा भाग जुड़ता है? (वलय के बाहर का C=C; वलय शृंखला से लटके रहते हैं।)",
  "t4.mothball":"नैफ़्थलीन की गोलियाँ निगलने पर ज़हरीली हैं: बच्चों और भोजन से दूर रखें। कई घर अब कपूर या देवदार की लकड़ी का उपयोग करते हैं।",
  "t4.aspirin":"ऐस्पिरिन (ऐसीटिलसैलिसिलिक अम्ल) कारखानों में बेंज़ीन वलय वाले यौगिकों से बनती है। दवा केवल डॉक्टर या फ़ार्मासिस्ट की सलाह पर लें।",
  "t4.dye":"नील पहले भारत में उगाए गए नील के पौधे से मिलता था; अब अधिकतर कारखानों में बनता है। रंगाई कारखानों को अपना अपशिष्ट जल साफ़ करना चाहिए।",
  "t4.foam":"पॉलिस्टाइरीन (पुनर्चक्रण कोड 6) हल्का और अच्छा ऊष्मारोधी है, पर सैकड़ों वर्षों तक नष्ट नहीं होता। बेंज़ीन स्वयं विषैला है और घर में कभी उपयोग नहीं होता।",
  "q1":"बोर्ड पर: {x} ({F}) के {m} ग्राम। मोल में मात्रा, अणुओं की संख्या और द्रव्यमान में कार्बन का प्रतिशत ज्ञात करें।",
  "a1":"{n} मोल, {N} अणु, {pc} % कार्बन",
  "q2":"कार्बन परमाणुओं के एक समतल वलय में {e} π इलेक्ट्रॉन हैं। क्या यह ह्यूकेल नियम से ऐरोमैटिक है?",
  "s2a":"ह्यूकेल नियम: समतल वलय ऐरोमैटिक है जब उसमें 4n + 2 π इलेक्ट्रॉन हों, n = 0, 1, 2 …",
  "a2y":"हाँ: 4n + 2, जहाँ n = {k}","a2n":"नहीं: किसी पूर्ण संख्या n के लिए यह 4n + 2 नहीं है",
  "q3":"एक गोली में {mg} mg ऐस्पिरिन, C₉H₈O₄ (M = 180 ग्राम/मोल) है। यह कितने मोल और कितने अणु हैं?",
  "a3":"{n} मोल, {N} अणु",
  "q4":"एक अलमारी में {g} ग्राम की {k} नैफ़्थलीन गोलियाँ हैं (C₁₀H₈, M = 128 ग्राम/मोल)। नैफ़्थलीन के कितने मोल और कितने अणु हैं?",
  "a4":"{n} मोल, {N} अणु",
  "c.pi":"{e} π इलेक्ट्रॉन, विस्थानीकृत","c.bond":"वलय के सभी आबंध बराबर: 139 pm","c.single":"C–C एकल","c.ring":"बेंज़ीन वलय","c.double":"C=C द्वि",
  "c.n":"n = {m} ÷ {M} = {n} मोल","c.N":"{N} अणु",
  "cmp.tol":"टॉलूईन",
  "cmp.phe":"फ़ीनॉल",
  "cmp.clb":"क्लोरोबेंज़ीन",
  "cmp.nbz":"नाइट्रोबेंज़ीन",
  "ex.eas":"🧪 नाइट्रीकरण: नया समूह कहाँ जाता है?",
  "t3.eas":"पूछिए: बेंज़ीन एल्कीन की तरह योगज के बजाय प्रतिस्थापन क्यों करती है? (योगज से 6 π इलेक्ट्रॉन वाला स्थायी वलय टूट जाता; प्रतिस्थापन उसे बचाए रखता है।)",
  "t4.eas":"नाइट्रीकरण (सांद्र HNO₃ + सांद्र H₂SO₄, शिक्षक धूम-कक्ष में करते हैं) से नाइट्रोबेंज़ीन बनता है, जिससे ऐनिलीन, रंजक और पैरासिटामोल जैसी दवाएँ बनती हैं; टॉलूईन का तीन बार नाइट्रीकरण TNT देता है।",
  "t5":"इलेक्ट्रॉनस्नेही प्रतिस्थापन: 1) इलेक्ट्रॉनस्नेही बनता है (HNO₃ + H₂SO₄ से NO₂⁺; Br₂ + FeBr₃ से Br⁺; SO₃; फ्रीडेल–क्राफ्ट्स अभिक्रिया में AlCl₃ के साथ R⁺ या RCO⁺); 2) यह π बादल पर आक्रमण कर कार्बधनायन (σ-संकुल, ऐरीनियम आयन) बनाता है; 3) H⁺ निकलता है और ऐरोमैटिक वलय लौट आता है।",
  "t6.all":"{x} में छहों कार्बन समान हैं, इसलिए पहला नया समूह कहीं भी जा सकता है: एक ही उत्पाद।",
  "t6.op":"{x} में वलय पर पहले से लगा समूह इलेक्ट्रॉन देता है (+R या +I), इसलिए नए समूह ऑर्थो और पैरा स्थानों पर जाते हैं।",
  "t6.m":"{x} में वलय पर लगा समूह इलेक्ट्रॉन खींचता है (−R, −I), इसलिए वलय धीरे अभिक्रिया करता है और नया समूह मेटा पर जाता है।",
  "t6.none":"{x} में एक से अधिक वलय या समूह हैं, इसलिए यहाँ निर्देशी प्रभाव नहीं दिखाया गया; बेंज़ीन, टॉलूईन, फ़ीनॉल, क्लोरोबेंज़ीन या नाइट्रोबेंज़ीन चुनिए।",
  "t7":"स्वास्थ्य टिप्पणी: बेंज़ीन और कई जुड़े वलयों वाले हाइड्रोकार्बन (जैसे तंबाकू के धुएँ, कालिख और जले भोजन में बेंज़ोपाइरीन) विषैले हैं और लंबे संपर्क से कैंसर कर सकते हैं, क्योंकि वे डीएनए को क्षति पहुँचाते हैं। इसीलिए विद्यालय सुरक्षित विलायक उपयोग करते हैं और पेट्रोल की वाष्प नियंत्रित की जाती है।",
  "c.o":"ऑर्थो",
  "c.m":"मेटा",
  "c.p":"पैरा",
  "c.s1":"NO₂⁺ का आक्रमण",
  "c.s2":"σ-संकुल (C⁺)",
  "c.s3":"H⁺ निकलता है",
  "c.dirm":"मेटा निर्देशक",
  "c.dirop":"ऑर्थो/पैरा निर्देशक",
  "c.dirall":"सभी स्थान समान",
  "c.rel":"बेंज़ीन की दर का {x} गुना",
  "c.lab":"⚠ केवल शिक्षक, धूम-कक्ष",
  "q5":"{x} (वलय पर समूह {g}) का नाइट्रीकरण किया जाता है। –NO₂ समूह कहाँ जाता है?",
  "s5.op":"{g} वलय को इलेक्ट्रॉन देता है: ऑर्थो/पैरा निर्देशक",
  "s5.m":"{g} वलय से इलेक्ट्रॉन खींचता है: मेटा निर्देशक",
  "s5a":"यह वलय को सक्रिय करता है: बेंज़ीन से तेज़",
  "s5d":"यह वलय को निष्क्रिय करता है: बेंज़ीन से धीमा",
  "a5.op":"ऑर्थो और पैरा (अधिकतर पैरा)",
  "a5.m":"मेटा",
  "q6":"किसका नाइट्रीकरण तेज़ होता है: {a} या {b}?",
  "s6a":"इलेक्ट्रॉन देने वाले समूह इलेक्ट्रॉनस्नेही प्रतिस्थापन को तेज़ करते हैं; इलेक्ट्रॉन खींचने वाले धीमा",
  "s6b":"बेंज़ीन की तुलना में दरें: {a} ≈ {x}, {b} ≈ {y}"
 },
 te:{
  "sw.mothball":"నాఫ్తలీన్ ఉండలు నాఫ్తలీన్‌తో చేసినవి (మింగితే విషం: పిల్లలకు దూరంగా ఉంచండి).","sw.aspirin":"ఆస్పిరిన్ ఒక మందు (డాక్టర్ లేదా ఫార్మసిస్ట్ చెప్పినట్లే వాడండి).","sw.dye":"నీలి జీన్స్‌కు నీలిమందుతో రంగు వేస్తారు.","sw.foam":"ఫోమ్ కప్పులను స్టైరీన్‌తో తయారు చేస్తారు.","sw.eas":"రసాయన శాస్త్రవేత్తలు బెంజీన్ వలయాలకు కొత్త సమూహాలను కలుపుతారు (ఫ్యూమ్ కప్‌బోర్డ్‌లో ఉపాధ్యాయుడి ప్రదర్శన).","sw.board":"బోర్డు మీద: <b>{nm}</b> ({c}), పరిమాణం {m}.","sw.benz":"<b>బెంజీన్</b> 6 కార్బన్ పరమాణువుల సమతల వలయం. దాని వలయ ఎలక్ట్రాన్‌లు (π ఎలక్ట్రాన్‌లు) స్థిరమైన ద్విబంధాల్లో ఇరుక్కుపోవు: అవి వలయమంతా పంచుకోబడతాయి, దాంతో వలయం చాలా స్థిరంగా ఉంటుంది. ఇలాంటి వలయాలను <b>ఆరోమాటిక్</b> అంటారు.","sw.r1s0":"{Nm}: {r} వలయం, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు.","sw.r1s1":"{Nm}: {r} వలయం, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు, అదనంగా {g1} సమూహం.","sw.r1s2":"{Nm}: {r} వలయం, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు, అదనంగా {g1}, {g2} సమూహాలు.","sw.rNs0":"{Nm}: {r} వలయాలు, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు.","sw.rNs1":"{Nm}: {r} వలయాలు, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు, అదనంగా {g1} సమూహం.","sw.rNs2":"{Nm}: {r} వలయాలు, {pi} పంచుకున్న π ఎలక్ట్రాన్‌లు, అదనంగా {g1}, {g2} సమూహాలు.","sw.cnt":"లెక్కించండి: ఒక మోల్ (పెద్ద, నిర్ణీత ప్యాకెట్) బరువు {M} g, కాబట్టి {mg} g ÷ {M} = <b>{mol} mol</b>, సుమారు {N} అణువులు. ద్రవ్యరాశిలో {pc}% కార్బన్.","sw.cntMm":"లెక్కించండి: ఒక మోల్ (పెద్ద, నిర్ణీత ప్యాకెట్) బరువు {M} g, కాబట్టి {mg} g ÷ {M} = <b>{mm} మిల్లీమోల్‌లు</b>, సుమారు {N} అణువులు. ద్రవ్యరాశిలో {pc}% కార్బన్.","sw.eAll":"బెంజీన్‌లో ఆరు కార్బన్‌లూ ఒకేలా ఉంటాయి, కాబట్టి కొత్త సమూహం వాటిలో దేనికైనా చేరవచ్చు.","sw.eClb":"క్లోరోబెంజీన్‌పై ఉన్న క్లోరిన్ వలయాన్ని నెమ్మదింపజేస్తుంది, అయినా కొత్త సమూహాన్ని దాని పక్కకు లేదా ఎదురుకు (ఆర్థో లేదా పారా) పంపుతుంది.","sw.eOp":"ముందే ఉన్న సమూహం వలయంలోకి ఎలక్ట్రాన్‌లను నెడుతుంది, కాబట్టి కొత్త సమూహం దాని పక్కకు లేదా ఎదురుకు (ఆర్థో లేదా పారా) వెళ్తుంది.","sw.eM":"నైట్రోబెంజీన్‌పై ముందే ఉన్న సమూహం ఎలక్ట్రాన్‌లను బయటికి లాగుతుంది, కాబట్టి వలయం నెమ్మదిగా చర్య జరుపుతుంది, కొత్త సమూహం ఒక అడుగు దూరం (మెటా) వెళ్తుంది.","sw.ePick":"కొత్త సమూహం ఎక్కడికి వెళ్తుందో చూడటానికి బెంజీన్, టోలూయీన్, ఫినాల్, క్లోరోబెంజీన్ లేదా నైట్రోబెంజీన్ ఎంచుకోండి.","sw.end":"బెంజీన్ స్వయంగా విషపూరితం, ఇంట్లో ఎప్పుడూ వాడరు. ప్రయత్నించండి: మరో సమ్మేళనాన్ని ఎంచుకుని దాని వలయాలు, పంచుకున్న ఎలక్ట్రాన్‌లు లెక్కించండి.",
  "name":"బెంజీన్, ఆరోమాటిక్ సమ్మేళనాలు",
  "fsub":"ఆరోమాటిక్ వలయంలో ఆరు π ఎలక్ట్రాన్‌లు వలయం అంతటా పంచుకోబడతాయి (విస్థానీకృతం), కాబట్టి ప్రతి C–C బంధం పొడవు సమానం, వలయం చాలా స్థిరమైనది",
  "idea":"బెంజీన్, C₆H₆, ఆరు కార్బన్‌ల సమతల వలయం. మూడు ద్విబంధాలతో గీస్తే పొట్టి, పొడవైన బంధాలు ఉండాలి, కానీ ఆరు బంధాలూ 139 pm: π ఎలక్ట్రాన్‌లు వలయమంతా విస్తరించాయి. 4n + 2 π ఎలక్ట్రాన్‌లు (6, 10, 14 …) ఉన్న సమతల వలయం ఆరోమాటిక్. నాఫ్తలీన్ ఉండలు, ఆస్పిరిన్, నీలిమందు, పాలిస్టైరీన్ అన్నింటిలో బెంజీన్ వలయాలు ఉన్నాయి.",
  "p.c":"సమ్మేళనం","p.m":"నమూనా ద్రవ్యరాశి",
  "ex.mothball":"🧥 బీరువాలో నాఫ్తలీన్ ఉండలు","ex.aspirin":"💊 మందుల దుకాణంలో ఆస్పిరిన్ మాత్ర","ex.dye":"👖 నీలి జీన్స్ కోసం నీలిమందు రంగు","ex.foam":"🥤 పాలిస్టైరీన్ ఫోమ్ కప్పు",
  "cmp.bz":"బెంజీన్","cmp.nap":"నాఫ్తలీన్","cmp.asp":"ఆస్పిరిన్","cmp.ind":"నీలిమందు (ఇండిగో)","cmp.sty":"స్టైరీన్",
  "v.c":"సమ్మేళనం","v.F":"అణు సూత్రం","v.r":"బెంజీన్ వలయాలు","v.pi":"వలయాల్లో π ఎలక్ట్రాన్‌లు","v.M":"మోలార్ ద్రవ్యరాశి","v.n":"పరిమాణం","v.N":"అణువులు","v.C":"ద్రవ్యరాశిలో కార్బన్",
  "u.gmol":"{M} గ్రా/మోల్","u.mol":"{n} మోల్",
  "t1":"{x} ({F})లో {r} బెంజీన్ వలయాలు ఉన్నాయి; వాటిలో {e} π ఎలక్ట్రాన్‌లు విస్తరించి ఉన్నాయి, ద్విబంధాల్లో బంధించబడి లేవు.",
  "t2":"{m} గ్రా ÷ {M} గ్రా/మోల్ = {n} మోల్ = {N} అణువులు. ద్రవ్యరాశిలో {pc} % కార్బన్.",
  "t3.mothball":"అడగండి: నాఫ్తలీన్ ఉండ కరగకుండానే చిన్నదవుతుంది. అది ఎక్కడికి పోతుంది? (నాఫ్తలీన్ ఉత్పతనం చెందుతుంది: ఘనం నేరుగా ఆవిరి అవుతుంది.)",
  "t3.aspirin":"అడగండి: ఆస్పిరిన్ వలయంపై ఆమ్ల సమూహం ఉంది. మాత్రను నీరు, ఆహారంతో, అదీ వైద్యుడు చెబితేనే ఎందుకు వేసుకోవాలి? (ఆమ్లం కడుపును ఇబ్బంది పెట్టవచ్చు.)",
  "t3.dye":"అడగండి: నీలిమందు వంటి రంగులు ఎందుకు గాఢంగా ఉంటాయి? (పెద్ద విస్థానీకృత వ్యవస్థలు దృశ్య కాంతిని శోషిస్తాయి; నీలిమందు నారింజను శోషిస్తుంది, మనకు నీలం కనిపిస్తుంది.)",
  "t3.foam":"అడగండి: స్టైరీన్‌లో ఒక వలయం, ఒక C=C ఉన్నాయి. పాలిస్టైరీన్ తయారీలో ఏ భాగం కలుస్తుంది? (వలయం బయటి C=C; వలయాలు గొలుసుకు వేలాడుతాయి.)",
  "t4.mothball":"నాఫ్తలీన్ ఉండలు మింగితే విషం: పిల్లలకు, ఆహారానికి దూరంగా ఉంచండి. చాలా ఇళ్లలో ఇప్పుడు కర్పూరం లేదా దేవదారు చెక్క వాడుతున్నారు.",
  "t4.aspirin":"ఆస్పిరిన్ (ఎసిటైల్ సాలిసిలిక్ ఆమ్లం) కర్మాగారాల్లో బెంజీన్ వలయ సమ్మేళనాల నుంచి తయారవుతుంది. మందులు వైద్యుడు లేదా ఫార్మసిస్ట్ చెప్పినట్లు మాత్రమే వాడాలి.",
  "t4.dye":"నీలిమందు ఒకప్పుడు భారతదేశంలో పండించిన నీలి మొక్క నుంచి వచ్చేది; ఇప్పుడు ఎక్కువగా కర్మాగారాల్లో తయారవుతుంది. రంగుల కర్మాగారాలు వ్యర్థ నీటిని శుద్ధి చేయాలి.",
  "t4.foam":"పాలిస్టైరీన్ (పునర్వినియోగ సంకేతం 6) తేలికైనది, బాగా ఉష్ణనిరోధకం, కానీ వందల ఏళ్లు నశించదు. బెంజీన్ విషపూరితం, ఇంట్లో ఎప్పుడూ వాడరు.",
  "q1":"బోర్డుపై: {x} ({F}) {m} గ్రా. మోల్‌లలో పరిమాణం, అణువుల సంఖ్య, ద్రవ్యరాశిలో కార్బన్ శాతం కనుగొనండి.",
  "a1":"{n} మోల్, {N} అణువులు, {pc} % కార్బన్",
  "q2":"కార్బన్ పరమాణువుల సమతల వలయంలో {e} π ఎలక్ట్రాన్‌లు ఉన్నాయి. హ్యూకెల్ నియమం ప్రకారం ఇది ఆరోమాటిక్‌నా?",
  "s2a":"హ్యూకెల్ నియమం: సమతల వలయంలో 4n + 2 π ఎలక్ట్రాన్‌లు ఉంటే ఆరోమాటిక్, n = 0, 1, 2 …",
  "a2y":"అవును: 4n + 2, n = {k}","a2n":"కాదు: ఏ పూర్ణసంఖ్య n కీ ఇది 4n + 2 కాదు",
  "q3":"ఒక మాత్రలో {mg} mg ఆస్పిరిన్, C₉H₈O₄ (M = 180 గ్రా/మోల్) ఉంది. అది ఎన్ని మోల్‌లు, ఎన్ని అణువులు?",
  "a3":"{n} మోల్, {N} అణువులు",
  "q4":"బీరువాలో ఒక్కొక్కటి {g} గ్రా ఉన్న {k} నాఫ్తలీన్ ఉండలు ఉన్నాయి (C₁₀H₈, M = 128 గ్రా/మోల్). నాఫ్తలీన్ ఎన్ని మోల్‌లు, ఎన్ని అణువులు?",
  "a4":"{n} మోల్, {N} అణువులు",
  "c.pi":"{e} π ఎలక్ట్రాన్‌లు, విస్థానీకృతం","c.bond":"వలయ బంధాలన్నీ సమానం: 139 pm","c.single":"C–C ఏకబంధం","c.ring":"బెంజీన్ వలయం","c.double":"C=C ద్విబంధం",
  "c.n":"n = {m} ÷ {M} = {n} మోల్","c.N":"{N} అణువులు",
  "cmp.tol":"టోలీన్",
  "cmp.phe":"ఫీనాల్",
  "cmp.clb":"క్లోరోబెంజీన్",
  "cmp.nbz":"నైట్రోబెంజీన్",
  "ex.eas":"🧪 నైట్రీకరణం: కొత్త సమూహం ఎక్కడికి వెళ్తుంది?",
  "t3.eas":"అడగండి: బెంజీన్ ఆల్కీన్ లాగా సంకలనం కాకుండా ప్రతిక్షేపణ ఎందుకు చేస్తుంది? (సంకలనం 6 π ఎలక్ట్రాన్ల స్థిర వలయాన్ని నాశనం చేస్తుంది; ప్రతిక్షేపణ దానిని కాపాడుతుంది.)",
  "t4.eas":"నైట్రీకరణం (గాఢ HNO₃ + గాఢ H₂SO₄, ఉపాధ్యాయుడు ధూమ గదిలో చేస్తారు) నైట్రోబెంజీన్‌ను ఇస్తుంది; దాని నుండి ఎనిలీన్, రంజకాలు, పారాసిటమాల్ వంటి మందులు తయారవుతాయి; టోలీన్‌ను మూడుసార్లు నైట్రీకరిస్తే TNT వస్తుంది.",
  "t5":"ఎలక్ట్రాన్ అభిలాషక ప్రతిక్షేపణ: 1) ఎలక్ట్రాన్ అభిలాషి ఏర్పడుతుంది (HNO₃ + H₂SO₄ నుండి NO₂⁺; Br₂ + FeBr₃ నుండి Br⁺; SO₃; ఫ్రీడెల్–క్రాఫ్ట్స్ చర్యల్లో AlCl₃ తో R⁺ లేదా RCO⁺); 2) అది π మేఘంపై దాడి చేసి కార్బోకాటయాన్ (σ-సంక్లిష్టం, ఎరీనియం అయాన్) ఏర్పరుస్తుంది; 3) H⁺ వెళ్లిపోయి అరోమాటిక్ వలయం తిరిగి వస్తుంది.",
  "t6.all":"{x} లో ఆరు కార్బన్‌లూ ఒకటే, కాబట్టి మొదటి కొత్త సమూహం ఎక్కడైనా చేరవచ్చు: ఒకే ఉత్పన్నం.",
  "t6.op":"{x} లో వలయంపై ఇప్పటికే ఉన్న సమూహం ఎలక్ట్రాన్లను ఇస్తుంది (+R లేదా +I), కాబట్టి కొత్త సమూహాలు ఆర్థో, పారా స్థానాలకు వెళ్తాయి.",
  "t6.m":"{x} లో వలయంపై ఉన్న సమూహం ఎలక్ట్రాన్లను లాగుతుంది (−R, −I), కాబట్టి వలయం నెమ్మదిగా చర్య జరుపుతుంది, కొత్త సమూహం మెటాకు వెళ్తుంది.",
  "t6.none":"{x} లో ఒకటి కంటే ఎక్కువ వలయాలు లేదా సమూహాలు ఉన్నాయి, కాబట్టి ఇక్కడ నిర్దేశక ప్రభావం చూపలేదు; బెంజీన్, టోలీన్, ఫీనాల్, క్లోరోబెంజీన్ లేదా నైట్రోబెంజీన్ ఎంచుకోండి.",
  "t7":"ఆరోగ్య గమనిక: బెంజీన్, అనేక కలిసిన వలయాలున్న హైడ్రోకార్బన్‌లు (పొగాకు పొగ, మసి, మాడిన ఆహారంలోని బెంజోపైరీన్ వంటివి) విషపూరితం; ఎక్కువ కాలం తగిలితే డీఎన్ఏ ను దెబ్బతీసి క్యాన్సర్ కలిగించవచ్చు. అందుకే పాఠశాలలు సురక్షిత ద్రావణులను వాడతాయి, పెట్రోల్ ఆవిరిని నియంత్రిస్తారు.",
  "c.o":"ఆర్థో",
  "c.m":"మెటా",
  "c.p":"పారా",
  "c.s1":"NO₂⁺ దాడి",
  "c.s2":"σ-సంక్లిష్టం (C⁺)",
  "c.s3":"H⁺ వెళ్తుంది",
  "c.dirm":"మెటా నిర్దేశకం",
  "c.dirop":"ఆర్థో/పారా నిర్దేశకం",
  "c.dirall":"అన్ని స్థానాలు సమానం",
  "c.rel":"బెంజీన్ రేటుకు {x} రెట్లు",
  "c.lab":"⚠ ఉపాధ్యాయుడు మాత్రమే, ధూమ గది",
  "q5":"{x} (వలయంపై సమూహం {g}) ను నైట్రీకరిస్తారు. –NO₂ సమూహం ఎక్కడికి వెళ్తుంది?",
  "s5.op":"{g} వలయానికి ఎలక్ట్రాన్లు ఇస్తుంది: ఆర్థో/పారా నిర్దేశకం",
  "s5.m":"{g} వలయం నుండి ఎలక్ట్రాన్లు లాగుతుంది: మెటా నిర్దేశకం",
  "s5a":"ఇది వలయాన్ని ఉత్తేజపరుస్తుంది: బెంజీన్ కంటే వేగం",
  "s5d":"ఇది వలయాన్ని నిరుత్తేజపరుస్తుంది: బెంజీన్ కంటే నెమ్మది",
  "a5.op":"ఆర్థో, పారా (ఎక్కువగా పారా)",
  "a5.m":"మెటా",
  "q6":"దేని నైట్రీకరణం వేగంగా జరుగుతుంది: {a} లేదా {b}?",
  "s6a":"ఎలక్ట్రాన్లు ఇచ్చే సమూహాలు ఎలక్ట్రాన్ అభిలాషక ప్రతిక్షేపణను వేగవంతం చేస్తాయి; లాగేవి నెమ్మది చేస్తాయి",
  "s6b":"బెంజీన్‌తో పోలిస్తే రేట్లు: {a} ≈ {x}, {b} ≈ {y}"
 },
 ta:{
  "sw.mothball":"அந்துருண்டைகள் நாப்தலீனால் ஆனவை (விழுங்கினால் நச்சு: குழந்தைகளிடமிருந்து தள்ளி வையுங்கள்).","sw.aspirin":"ஆஸ்பிரின் ஒரு மருந்து (மருத்துவர் அல்லது மருந்தாளர் சொல்வது போல் மட்டுமே எடுத்துக்கொள்ளுங்கள்).","sw.dye":"நீல ஜீன்ஸ் அவுரி நீலத்தால் சாயமேற்றப்படுகிறது.","sw.foam":"நுரைக் கோப்பைகள் ஸ்டைரீனிலிருந்து செய்யப்படுகின்றன.","sw.eas":"வேதியியலாளர்கள் பென்சீன் வளையங்களில் புதிய தொகுதிகளைச் சேர்க்கிறார்கள் (புகை அலமாரியில் ஆசிரியர் செய்துகாட்டல்).","sw.board":"பலகையில்: <b>{nm}</b> ({c}), அளவு {m}.","sw.benz":"<b>பென்சீன்</b> 6 கார்பன் அணுக்களின் தட்டையான வளையம். அதன் வளைய எலக்ட்ரான்கள் (π எலக்ட்ரான்கள்) நிலையான இரட்டைப் பிணைப்புகளில் சிக்கியிருப்பதில்லை: அவை வளையம் முழுவதும் பகிரப்படுகின்றன, அதனால் வளையம் மிக நிலைப்புடையது. இத்தகைய வளையங்கள் <b>அரோமேட்டிக்</b> எனப்படும்.","sw.r1s0":"{Nm}: {r} வளையம், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள்.","sw.r1s1":"{Nm}: {r} வளையம், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள், கூடுதலாக {g1} தொகுதி.","sw.r1s2":"{Nm}: {r} வளையம், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள், கூடுதலாக {g1}, {g2} தொகுதிகள்.","sw.rNs0":"{Nm}: {r} வளையங்கள், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள்.","sw.rNs1":"{Nm}: {r} வளையங்கள், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள், கூடுதலாக {g1} தொகுதி.","sw.rNs2":"{Nm}: {r} வளையங்கள், {pi} பகிரப்பட்ட π எலக்ட்ரான்கள், கூடுதலாக {g1}, {g2} தொகுதிகள்.","sw.cnt":"எண்ணுங்கள்: ஒரு மோல் (பெரிய, நிலையான தொகுப்பு) எடை {M} g, எனவே {mg} g ÷ {M} = <b>{mol} mol</b>, ஏறக்குறைய {N} மூலக்கூறுகள். நிறையில் {pc}% கார்பன்.","sw.cntMm":"எண்ணுங்கள்: ஒரு மோல் (பெரிய, நிலையான தொகுப்பு) எடை {M} g, எனவே {mg} g ÷ {M} = <b>{mm} மில்லிமோல்</b>, ஏறக்குறைய {N} மூலக்கூறுகள். நிறையில் {pc}% கார்பன்.","sw.eAll":"பென்சீனில் ஆறு கார்பன்களும் ஒன்றே, எனவே புதிய தொகுதி எதிலும் சேரலாம்.","sw.eClb":"குளோரோபென்சீனில் உள்ள குளோரின் வளையத்தை மெதுவாக்குகிறது, இருந்தும் புதிய தொகுதியைத் தன் அருகே அல்லது எதிரே (ஆர்த்தோ அல்லது பாரா) அனுப்புகிறது.","sw.eOp":"ஏற்கனவே உள்ள தொகுதி வளையத்துக்குள் எலக்ட்ரான்களைத் தள்ளுகிறது, எனவே புதிய தொகுதி அதன் அருகே அல்லது எதிரே (ஆர்த்தோ அல்லது பாரா) செல்கிறது.","sw.eM":"நைட்ரோபென்சீனில் ஏற்கனவே உள்ள தொகுதி எலக்ட்ரான்களை வெளியே இழுக்கிறது, எனவே வளையம் மெதுவாக வினைபுரிகிறது, புதிய தொகுதி ஓர் அடி தள்ளி (மெட்டா) செல்கிறது.","sw.ePick":"புதிய தொகுதி எங்கே செல்கிறது என்று பார்க்கப் பென்சீன், டொலுவீன், ஃபீனால், குளோரோபென்சீன் அல்லது நைட்ரோபென்சீனைத் தேருங்கள்.","sw.end":"பென்சீனே நச்சுத்தன்மை உடையது, வீட்டில் ஒருபோதும் பயன்படுத்தப்படுவதில்லை. முயன்று பாருங்கள்: வேறொரு சேர்மத்தைத் தேர்ந்து அதன் வளையங்களையும் பகிரப்பட்ட எலக்ட்ரான்களையும் எண்ணுங்கள்.",
  "name":"பென்சீன் மற்றும் அரோமேட்டிக் சேர்மங்கள்",
  "fsub":"அரோமேட்டிக் வளையத்தில் ஆறு π எலக்ட்ரான்கள் வளையம் முழுவதும் பகிரப்படுகின்றன (உள்ளடங்கா நிலை), எனவே ஒவ்வொரு C–C பிணைப்பின் நீளமும் சமம், வளையம் மிக நிலையானது",
  "idea":"பென்சீன், C₆H₆, ஆறு கார்பன்களின் தட்டையான வளையம். மூன்று இரட்டைப் பிணைப்புகளுடன் வரைந்தால் குட்டையும் நீளமுமான பிணைப்புகள் இருக்க வேண்டும்; ஆனால் ஆறும் 139 pm: π எலக்ட்ரான்கள் வளையம் முழுவதும் பரவியுள்ளன. 4n + 2 π எலக்ட்ரான்கள் (6, 10, 14 …) உள்ள தட்டையான வளையம் அரோமேட்டிக். நாப்தலீன் உருண்டைகள், ஆஸ்பிரின், அவுரி நீலச் சாயம், பாலிஸ்டைரீன் எல்லாவற்றிலும் பென்சீன் வளையங்கள் உள்ளன.",
  "p.c":"சேர்மம்","p.m":"மாதிரியின் நிறை",
  "ex.mothball":"🧥 அலமாரியில் நாப்தலீன் உருண்டைகள்","ex.aspirin":"💊 மருந்தகத்தில் ஆஸ்பிரின் மாத்திரை","ex.dye":"👖 நீல ஜீன்ஸுக்கு அவுரி நீலச் சாயம்","ex.foam":"🥤 பாலிஸ்டைரீன் நுரைக் கோப்பை",
  "cmp.bz":"பென்சீன்","cmp.nap":"நாப்தலீன்","cmp.asp":"ஆஸ்பிரின்","cmp.ind":"அவுரி நீலம் (இண்டிகோ)","cmp.sty":"ஸ்டைரீன்",
  "v.c":"சேர்மம்","v.F":"மூலக்கூறு வாய்பாடு","v.r":"பென்சீன் வளையங்கள்","v.pi":"வளையங்களில் π எலக்ட்ரான்கள்","v.M":"மோலார் நிறை","v.n":"அளவு","v.N":"மூலக்கூறுகள்","v.C":"நிறையில் கார்பன்",
  "u.gmol":"{M} கிராம்/மோல்","u.mol":"{n} மோல்",
  "t1":"{x} ({F}) இல் {r} பென்சீன் வளையங்கள் உள்ளன; அவற்றில் {e} π எலக்ட்ரான்கள் பரவியுள்ளன, இரட்டைப் பிணைப்புகளில் கட்டுப்படவில்லை.",
  "t2":"{m} கிராம் ÷ {M} கிராம்/மோல் = {n} மோல் = {N} மூலக்கூறுகள். நிறையில் {pc} % கார்பன்.",
  "t3.mothball":"கேளுங்கள்: நாப்தலீன் உருண்டை உருகாமலே சிறியதாகிறது. அது எங்கே போகிறது? (நாப்தலீன் பதங்கமாகிறது: திண்மம் நேரடியாக ஆவியாகிறது.)",
  "t3.aspirin":"கேளுங்கள்: ஆஸ்பிரின் வளையத்தில் அமிலத் தொகுதி உள்ளது. மாத்திரையை நீர், உணவுடன், அதுவும் மருத்துவர் சொன்னால் மட்டும் ஏன் எடுக்க வேண்டும்? (அமிலம் வயிற்றைப் பாதிக்கலாம்.)",
  "t3.dye":"கேளுங்கள்: அவுரி நீலம் போன்ற சாயங்கள் ஏன் அடர் நிறமாக உள்ளன? (பெரிய உள்ளடங்கா அமைப்புகள் கண்ணுறு ஒளியை உறிஞ்சுகின்றன; இது ஆரஞ்சை உறிஞ்சுவதால் நீலமாகத் தெரிகிறது.)",
  "t3.foam":"கேளுங்கள்: ஸ்டைரீனில் ஒரு வளையமும் ஒரு C=C உம் உள்ளன. பாலிஸ்டைரீன் உருவாக எந்தப் பகுதி இணைகிறது? (வளையத்துக்கு வெளியே உள்ள C=C; வளையங்கள் சங்கிலியில் தொங்குகின்றன.)",
  "t4.mothball":"நாப்தலீன் உருண்டைகளை விழுங்கினால் நச்சு: குழந்தைகள், உணவிலிருந்து விலக்கி வையுங்கள். பல வீடுகள் இப்போது கற்பூரம் அல்லது தேவதாரு மரத்தைப் பயன்படுத்துகின்றன.",
  "t4.aspirin":"ஆஸ்பிரின் (அசிட்டைல் சாலிசிலிக் அமிலம்) தொழிற்சாலைகளில் பென்சீன் வளையச் சேர்மங்களிலிருந்து தயாரிக்கப்படுகிறது. மருந்துகளை மருத்துவர் அல்லது மருந்தாளர் சொன்னபடி மட்டுமே எடுக்க வேண்டும்.",
  "t4.dye":"அவுரி நீலம் முன்பு இந்தியாவில் வளர்க்கப்பட்ட அவுரிச் செடியிலிருந்து கிடைத்தது; இப்போது பெரும்பாலும் தொழிற்சாலைகளில் செய்யப்படுகிறது. சாயத் தொழிற்சாலைகள் கழிவுநீரைச் சுத்தம் செய்ய வேண்டும்.",
  "t4.foam":"பாலிஸ்டைரீன் (மறுசுழற்சிக் குறியீடு 6) இலேசானது, நல்ல வெப்பக்காப்பு, ஆனால் நூற்றுக்கணக்கான ஆண்டுகள் சிதையாது. பென்சீன் நச்சுத்தன்மை உடையது, வீட்டில் ஒருபோதும் பயன்படுத்தப்படுவதில்லை.",
  "q1":"பலகையில்: {x} ({F}) {m} கிராம். மோல் அளவு, மூலக்கூறுகளின் எண்ணிக்கை, நிறையில் கார்பன் சதவீதம் காண்க.",
  "a1":"{n} மோல், {N} மூலக்கூறுகள், {pc} % கார்பன்",
  "q2":"கார்பன் அணுக்களின் தட்டையான வளையத்தில் {e} π எலக்ட்ரான்கள் உள்ளன. ஹுக்கல் விதிப்படி இது அரோமேட்டிக்கா?",
  "s2a":"ஹுக்கல் விதி: தட்டையான வளையத்தில் 4n + 2 π எலக்ட்ரான்கள் இருந்தால் அது அரோமேட்டிக், n = 0, 1, 2 …",
  "a2y":"ஆம்: 4n + 2, n = {k}","a2n":"இல்லை: எந்த முழு எண் n க்கும் இது 4n + 2 அல்ல",
  "q3":"ஒரு மாத்திரையில் {mg} mg ஆஸ்பிரின், C₉H₈O₄ (M = 180 கிராம்/மோல்) உள்ளது. அது எத்தனை மோல், எத்தனை மூலக்கூறுகள்?",
  "a3":"{n} மோல், {N} மூலக்கூறுகள்",
  "q4":"அலமாரியில் ஒவ்வொன்றும் {g} கிராம் உள்ள {k} நாப்தலீன் உருண்டைகள் உள்ளன (C₁₀H₈, M = 128 கிராம்/மோல்). நாப்தலீன் எத்தனை மோல், எத்தனை மூலக்கூறுகள்?",
  "a4":"{n} மோல், {N} மூலக்கூறுகள்",
  "c.pi":"{e} π எலக்ட்ரான்கள், பரவியவை","c.bond":"வளையப் பிணைப்புகள் சமம்: 139 pm","c.single":"C–C ஒற்றை","c.ring":"பென்சீன் வளையம்","c.double":"C=C இரட்டை",
  "c.n":"n = {m} ÷ {M} = {n} மோல்","c.N":"{N} மூலக்கூறுகள்",
  "cmp.tol":"டொலுயீன்",
  "cmp.phe":"பீனால்",
  "cmp.clb":"குளோரோபென்சீன்",
  "cmp.nbz":"நைட்ரோபென்சீன்",
  "ex.eas":"🧪 நைட்ரோ ஏற்றம்: புதிய தொகுதி எங்கே செல்கிறது?",
  "t3.eas":"கேளுங்கள்: பென்சீன் ஆல்கீன் போலச் சேர்க்கை செய்யாமல் ஏன் பதிலீடு செய்கிறது? (சேர்க்கை 6 π எலக்ட்ரான் நிலையான வளையத்தை அழிக்கும்; பதிலீடு அதைக் காக்கிறது.)",
  "t4.eas":"நைட்ரோ ஏற்றம் (அடர் HNO₃ + அடர் H₂SO₄, ஆசிரியர் புகைக்கூண்டில் செய்கிறார்) நைட்ரோபென்சீனைத் தருகிறது; அதிலிருந்து அனிலீன், சாயங்கள், பாராசிட்டமால் போன்ற மருந்துகள் கிடைக்கின்றன; டொலுயீனை மூன்று முறை நைட்ரோ ஏற்றினால் TNT கிடைக்கிறது.",
  "t5":"எலக்ட்ரான் கவர் பதிலீடு: 1) எலக்ட்ரான் கவரி உருவாகிறது (HNO₃ + H₂SO₄ இலிருந்து NO₂⁺; Br₂ + FeBr₃ இலிருந்து Br⁺; SO₃; பிரீடல்–கிராஃப்ட்ஸ் வினைகளில் AlCl₃ உடன் R⁺ அல்லது RCO⁺); 2) அது π மேகத்தைத் தாக்கிக் கார்போகேட்டயான் (σ-அணைவு, அரீனியம் அயனி) உருவாக்குகிறது; 3) H⁺ வெளியேறி அரோமாட்டிக் வளையம் திரும்புகிறது.",
  "t6.all":"{x} இல் ஆறு கார்பன்களும் ஒன்றே; எனவே முதல் புதிய தொகுதி எங்கும் சேரலாம்: ஒரே விளைபொருள்.",
  "t6.op":"{x} இல் வளையத்தில் ஏற்கனவே உள்ள தொகுதி எலக்ட்ரான்களைத் தருகிறது (+R அல்லது +I); எனவே புதிய தொகுதிகள் ஆர்த்தோ, பாரா இடங்களுக்குச் செல்கின்றன.",
  "t6.m":"{x} இல் வளையத்தில் உள்ள தொகுதி எலக்ட்ரான்களை இழுக்கிறது (−R, −I); எனவே வளையம் மெதுவாக வினைபுரிகிறது, புதிய தொகுதி மெட்டாவுக்குச் செல்கிறது.",
  "t6.none":"{x} இல் ஒன்றுக்கு மேற்பட்ட வளையங்கள் அல்லது தொகுதிகள் உள்ளன; எனவே இங்கு வழிநடத்தும் விளைவு காட்டப்படவில்லை; பென்சீன், டொலுயீன், பீனால், குளோரோபென்சீன் அல்லது நைட்ரோபென்சீனைத் தேர்ந்தெடுங்கள்.",
  "t7":"உடல்நலக் குறிப்பு: பென்சீனும் பல இணைந்த வளையங்கள் கொண்ட ஹைட்ரோகார்பன்களும் (புகையிலைப் புகை, கரி, கருகிய உணவில் உள்ள பென்சோபைரீன் போன்றவை) நச்சுத்தன்மை உடையவை; நீண்ட காலம் படும்போது டிஎன்ஏ ஐச் சேதப்படுத்திப் புற்றுநோயை உண்டாக்கலாம். அதனால்தான் பள்ளிகள் பாதுகாப்பான கரைப்பான்களைப் பயன்படுத்துகின்றன, பெட்ரோல் ஆவி கட்டுப்படுத்தப்படுகிறது.",
  "c.o":"ஆர்த்தோ",
  "c.m":"மெட்டா",
  "c.p":"பாரா",
  "c.s1":"NO₂⁺ தாக்குகிறது",
  "c.s2":"σ-அணைவு (C⁺)",
  "c.s3":"H⁺ வெளியேறுகிறது",
  "c.dirm":"மெட்டா வழிநடத்தி",
  "c.dirop":"ஆர்த்தோ/பாரா வழிநடத்தி",
  "c.dirall":"எல்லா இடங்களும் சமம்",
  "c.rel":"பென்சீன் வேகத்தின் {x} மடங்கு",
  "c.lab":"⚠ ஆசிரியர் மட்டும், புகைக்கூண்டு",
  "q5":"{x} (வளையத் தொகுதி {g}) நைட்ரோ ஏற்றப்படுகிறது. –NO₂ தொகுதி எங்கே செல்கிறது?",
  "s5.op":"{g} வளையத்துக்கு எலக்ட்ரான்களைத் தருகிறது: ஆர்த்தோ/பாரா வழிநடத்தி",
  "s5.m":"{g} வளையத்திலிருந்து எலக்ட்ரான்களை இழுக்கிறது: மெட்டா வழிநடத்தி",
  "s5a":"இது வளையத்தைத் தூண்டுகிறது: பென்சீனை விட வேகம்",
  "s5d":"இது வளையத்தை மந்தமாக்குகிறது: பென்சீனை விட மெதுவு",
  "a5.op":"ஆர்த்தோ, பாரா (பெரும்பாலும் பாரா)",
  "a5.m":"மெட்டா",
  "q6":"எது வேகமாக நைட்ரோ ஏற்றம் அடையும்: {a} அல்லது {b}?",
  "s6a":"எலக்ட்ரான் தரும் தொகுதிகள் எலக்ட்ரான் கவர் பதிலீட்டை வேகப்படுத்துகின்றன; இழுப்பவை மெதுவாக்குகின்றன",
  "s6b":"பென்சீனுடன் ஒப்பிட்ட வேகங்கள்: {a} ≈ {x}, {b} ≈ {y}"
 },
 kn:{
  "sw.mothball":"ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆಗಳು ನ್ಯಾಫ್ತಲೀನ್‌ನಿಂದ ಮಾಡಿದವು (ನುಂಗಿದರೆ ವಿಷ: ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ).","sw.aspirin":"ಆಸ್ಪಿರಿನ್ ಒಂದು ಔಷಧ (ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ).","sw.dye":"ನೀಲಿ ಜೀನ್ಸ್‌ಗೆ ಇಂಡಿಗೋ ನೀಲಿಯಿಂದ ಬಣ್ಣ ಹಾಕಲಾಗುತ್ತದೆ.","sw.foam":"ಫೋಮ್ ಕಪ್‌ಗಳನ್ನು ಸ್ಟೈರೀನ್‌ನಿಂದ ಮಾಡಲಾಗುತ್ತದೆ.","sw.eas":"ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಬೆಂಜೀನ್ ಉಂಗುರಗಳಿಗೆ ಹೊಸ ಗುಂಪುಗಳನ್ನು ಸೇರಿಸುತ್ತಾರೆ (ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ).","sw.board":"ಫಲಕದಲ್ಲಿ: <b>{nm}</b> ({c}), ಪ್ರಮಾಣ {m}.","sw.benz":"<b>ಬೆಂಜೀನ್</b> 6 ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಚಪ್ಪಟೆ ಉಂಗುರ. ಅದರ ಉಂಗುರದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು (π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು) ಸ್ಥಿರ ದ್ವಿಬಂಧಗಳಲ್ಲಿ ಸಿಕ್ಕಿಕೊಂಡಿಲ್ಲ: ಅವು ಉಂಗುರದ ಸುತ್ತಲೂ ಹಂಚಿಕೊಳ್ಳಲ್ಪಟ್ಟಿವೆ, ಇದರಿಂದ ಉಂಗುರ ತುಂಬಾ ಸ್ಥಿರ. ಇಂತಹ ಉಂಗುರಗಳನ್ನು <b>ಆರೋಮ್ಯಾಟಿಕ್</b> ಎನ್ನುತ್ತಾರೆ.","sw.r1s0":"{Nm}: {r} ಉಂಗುರ, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.r1s1":"{Nm}: {r} ಉಂಗುರ, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಜೊತೆಗೆ ಹೆಚ್ಚುವರಿ ಗುಂಪು {g1}.","sw.r1s2":"{Nm}: {r} ಉಂಗುರ, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಜೊತೆಗೆ ಹೆಚ್ಚುವರಿ ಗುಂಪುಗಳು {g1} ಮತ್ತು {g2}.","sw.rNs0":"{Nm}: {r} ಉಂಗುರಗಳು, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.rNs1":"{Nm}: {r} ಉಂಗುರಗಳು, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಜೊತೆಗೆ ಹೆಚ್ಚುವರಿ ಗುಂಪು {g1}.","sw.rNs2":"{Nm}: {r} ಉಂಗುರಗಳು, {pi} ಹಂಚಿಕೊಂಡ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಜೊತೆಗೆ ಹೆಚ್ಚುವರಿ ಗುಂಪುಗಳು {g1} ಮತ್ತು {g2}.","sw.cnt":"ಎಣಿಸಿ: ಒಂದು ಮೋಲ್ (ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ತೂಕ {M} g, ಆದ್ದರಿಂದ {mg} g ÷ {M} = <b>{mol} mol</b>, ಸುಮಾರು {N} ಅಣುಗಳು. ರಾಶಿಯಲ್ಲಿ {pc}% ಕಾರ್ಬನ್.","sw.cntMm":"ಎಣಿಸಿ: ಒಂದು ಮೋಲ್ (ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ತೂಕ {M} g, ಆದ್ದರಿಂದ {mg} g ÷ {M} = <b>{mm} ಮಿಲಿಮೋಲ್</b>, ಸುಮಾರು {N} ಅಣುಗಳು. ರಾಶಿಯಲ್ಲಿ {pc}% ಕಾರ್ಬನ್.","sw.eAll":"ಬೆಂಜೀನ್‌ನಲ್ಲಿ ಆರೂ ಕಾರ್ಬನ್‌ಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ಹೊಸ ಗುಂಪು ಯಾವುದಕ್ಕಾದರೂ ಸೇರಬಹುದು.","sw.eClb":"ಕ್ಲೋರೋಬೆಂಜೀನ್‌ನ ಕ್ಲೋರಿನ್ ಉಂಗುರವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ, ಆದರೂ ಹೊಸ ಗುಂಪನ್ನು ತನ್ನ ಪಕ್ಕಕ್ಕೆ ಅಥವಾ ಎದುರಿಗೆ (ಆರ್ಥೋ ಅಥವಾ ಪ್ಯಾರಾ) ಕಳುಹಿಸುತ್ತದೆ.","sw.eOp":"ಈಗಾಗಲೇ ಇರುವ ಗುಂಪು ಉಂಗುರದೊಳಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊಸ ಗುಂಪು ಅದರ ಪಕ್ಕಕ್ಕೆ ಅಥವಾ ಎದುರಿಗೆ (ಆರ್ಥೋ ಅಥವಾ ಪ್ಯಾರಾ) ಹೋಗುತ್ತದೆ.","sw.eM":"ನೈಟ್ರೋಬೆಂಜೀನ್‌ನಲ್ಲಿ ಈಗಾಗಲೇ ಇರುವ ಗುಂಪು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹೊರಗೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಂಗುರ ನಿಧಾನವಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ ಮತ್ತು ಹೊಸ ಗುಂಪು ಒಂದು ಹೆಜ್ಜೆ ದೂರ (ಮೆಟಾ) ಹೋಗುತ್ತದೆ.","sw.ePick":"ಹೊಸ ಗುಂಪು ಎಲ್ಲಿ ಹೋಗುತ್ತದೆ ಎಂದು ನೋಡಲು ಬೆಂಜೀನ್, ಟೊಲ್ಯೂಯೀನ್, ಫೀನಾಲ್, ಕ್ಲೋರೋಬೆಂಜೀನ್ ಅಥವಾ ನೈಟ್ರೋಬೆಂಜೀನ್ ಆರಿಸಿ.","sw.end":"ಬೆಂಜೀನ್ ಸ್ವತಃ ವಿಷಕಾರಿ, ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಬಳಸುವುದಿಲ್ಲ. ಪ್ರಯತ್ನಿಸಿ: ಇನ್ನೊಂದು ಸಂಯುಕ್ತ ಆರಿಸಿ ಅದರ ಉಂಗುರಗಳು ಮತ್ತು ಹಂಚಿಕೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎಣಿಸಿ.",
  "name":"ಬೆಂಜೀನ್ ಮತ್ತು ಆರೋಮ್ಯಾಟಿಕ್ ಸಂಯುಕ್ತಗಳು",
  "fsub":"ಆರೋಮ್ಯಾಟಿಕ್ ಉಂಗುರದಲ್ಲಿ ಆರು π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಇಡೀ ಉಂಗುರದಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಲ್ಪಟ್ಟಿವೆ (ಸ್ಥಾನಾಂತರಿತ), ಆದ್ದರಿಂದ ಪ್ರತಿ C–C ಬಂಧದ ಉದ್ದ ಸಮ, ಉಂಗುರ ಬಹಳ ಸ್ಥಿರ",
  "idea":"ಬೆಂಜೀನ್, C₆H₆, ಆರು ಕಾರ್ಬನ್‌ಗಳ ಚಪ್ಪಟೆ ಉಂಗುರ. ಮೂರು ದ್ವಿಬಂಧಗಳೊಂದಿಗೆ ಬರೆದರೆ ಚಿಕ್ಕ ಮತ್ತು ಉದ್ದ ಬಂಧಗಳಿರಬೇಕು, ಆದರೆ ಆರೂ 139 pm: π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಉಂಗುರದಲ್ಲೆಲ್ಲಾ ಹರಡಿವೆ. 4n + 2 π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿರುವ (6, 10, 14 …) ಚಪ್ಪಟೆ ಉಂಗುರ ಆರೋಮ್ಯಾಟಿಕ್. ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆ, ಆಸ್ಪಿರಿನ್, ನೀಲಿ ಬಣ್ಣ, ಪಾಲಿಸ್ಟೈರೀನ್ ಎಲ್ಲದರಲ್ಲೂ ಬೆಂಜೀನ್ ಉಂಗುರಗಳಿವೆ.",
  "p.c":"ಸಂಯುಕ್ತ","p.m":"ಮಾದರಿಯ ರಾಶಿ",
  "ex.mothball":"🧥 ಕಪಾಟಿನಲ್ಲಿ ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆಗಳು","ex.aspirin":"💊 ಔಷಧ ಅಂಗಡಿಯಲ್ಲಿ ಆಸ್ಪಿರಿನ್ ಮಾತ್ರೆ","ex.dye":"👖 ನೀಲಿ ಜೀನ್ಸ್‌ಗೆ ನೀಲಿ ಬಣ್ಣ","ex.foam":"🥤 ಪಾಲಿಸ್ಟೈರೀನ್ ಫೋಮ್ ಲೋಟ",
  "cmp.bz":"ಬೆಂಜೀನ್","cmp.nap":"ನ್ಯಾಫ್ತಲೀನ್","cmp.asp":"ಆಸ್ಪಿರಿನ್","cmp.ind":"ನೀಲಿ ಬಣ್ಣ (ಇಂಡಿಗೋ)","cmp.sty":"ಸ್ಟೈರೀನ್",
  "v.c":"ಸಂಯುಕ್ತ","v.F":"ಅಣು ಸೂತ್ರ","v.r":"ಬೆಂಜೀನ್ ಉಂಗುರಗಳು","v.pi":"ಉಂಗುರಗಳಲ್ಲಿ π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.M":"ಮೋಲಾರ್ ರಾಶಿ","v.n":"ಪ್ರಮಾಣ","v.N":"ಅಣುಗಳು","v.C":"ರಾಶಿಯಲ್ಲಿ ಕಾರ್ಬನ್",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್","u.mol":"{n} ಮೋಲ್",
  "t1":"{x} ({F}) ನಲ್ಲಿ {r} ಬೆಂಜೀನ್ ಉಂಗುರಗಳಿವೆ; ಅವುಗಳಲ್ಲಿ {e} π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹರಡಿವೆ, ದ್ವಿಬಂಧಗಳಲ್ಲಿ ಕಟ್ಟಿಲ್ಲ.",
  "t2":"{m} ಗ್ರಾಂ ÷ {M} ಗ್ರಾಂ/ಮೋಲ್ = {n} ಮೋಲ್ = {N} ಅಣುಗಳು. ರಾಶಿಯ {pc} % ಕಾರ್ಬನ್.",
  "t3.mothball":"ಕೇಳಿ: ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆ ಕರಗದೆ ಚಿಕ್ಕದಾಗುತ್ತದೆ. ಅದು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ? (ನ್ಯಾಫ್ತಲೀನ್ ಉತ್ಪತನಗೊಳ್ಳುತ್ತದೆ: ಘನ ನೇರವಾಗಿ ಆವಿಯಾಗುತ್ತದೆ.)",
  "t3.aspirin":"ಕೇಳಿ: ಆಸ್ಪಿರಿನ್ ಉಂಗುರದ ಮೇಲೆ ಆಮ್ಲ ಗುಂಪು ಇದೆ. ಮಾತ್ರೆಯನ್ನು ನೀರು, ಊಟದೊಂದಿಗೆ, ಅದೂ ವೈದ್ಯರು ಹೇಳಿದರೆ ಮಾತ್ರ ಏಕೆ ತೆಗೆದುಕೊಳ್ಳಬೇಕು? (ಆಮ್ಲ ಹೊಟ್ಟೆಗೆ ತೊಂದರೆ ಕೊಡಬಹುದು.)",
  "t3.dye":"ಕೇಳಿ: ನೀಲಿ ಬಣ್ಣದಂತಹ ವರ್ಣಗಳು ಏಕೆ ಗಾಢವಾಗಿವೆ? (ದೊಡ್ಡ ಸ್ಥಾನಾಂತರಿತ ವ್ಯವಸ್ಥೆಗಳು ಗೋಚರ ಬೆಳಕನ್ನು ಹೀರುತ್ತವೆ; ಇದು ಕಿತ್ತಳೆ ಹೀರುವುದರಿಂದ ನೀಲಿ ಕಾಣುತ್ತದೆ.)",
  "t3.foam":"ಕೇಳಿ: ಸ್ಟೈರೀನ್‌ನಲ್ಲಿ ಒಂದು ಉಂಗುರ ಮತ್ತು ಒಂದು C=C ಇದೆ. ಪಾಲಿಸ್ಟೈರೀನ್ ಆಗಲು ಯಾವ ಭಾಗ ಜೋಡಿಸುತ್ತದೆ? (ಉಂಗುರದ ಹೊರಗಿನ C=C; ಉಂಗುರಗಳು ಸರಪಳಿಗೆ ನೇತಾಡುತ್ತವೆ.)",
  "t4.mothball":"ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆಗಳನ್ನು ನುಂಗಿದರೆ ವಿಷ: ಮಕ್ಕಳು ಮತ್ತು ಆಹಾರದಿಂದ ದೂರ ಇಡಿ. ಅನೇಕ ಮನೆಗಳಲ್ಲಿ ಈಗ ಕರ್ಪೂರ ಅಥವಾ ದೇವದಾರು ಮರ ಬಳಸುತ್ತಾರೆ.",
  "t4.aspirin":"ಆಸ್ಪಿರಿನ್ (ಅಸಿಟೈಲ್ ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ) ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಬೆಂಜೀನ್ ಉಂಗುರದ ಸಂಯುಕ್ತಗಳಿಂದ ತಯಾರಾಗುತ್ತದೆ. ಔಷಧವನ್ನು ವೈದ್ಯರು ಅಥವಾ ಔಷಧ ತಜ್ಞರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.",
  "t4.dye":"ನೀಲಿ ಬಣ್ಣ ಹಿಂದೆ ಭಾರತದಲ್ಲಿ ಬೆಳೆದ ನೀಲಿ ಗಿಡದಿಂದ ಬರುತ್ತಿತ್ತು; ಈಗ ಹೆಚ್ಚಾಗಿ ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ತಯಾರಾಗುತ್ತದೆ. ಬಣ್ಣದ ಕಾರ್ಖಾನೆಗಳು ತ್ಯಾಜ್ಯ ನೀರನ್ನು ಶುದ್ಧಗೊಳಿಸಬೇಕು.",
  "t4.foam":"ಪಾಲಿಸ್ಟೈರೀನ್ (ಮರುಬಳಕೆ ಸಂಕೇತ 6) ಹಗುರ, ಉತ್ತಮ ಉಷ್ಣನಿರೋಧಕ, ಆದರೆ ನೂರಾರು ವರ್ಷ ಕೊಳೆಯುವುದಿಲ್ಲ. ಬೆಂಜೀನ್ ವಿಷಕಾರಿ, ಮನೆಯಲ್ಲಿ ಎಂದೂ ಬಳಸುವುದಿಲ್ಲ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {x} ({F}) {m} ಗ್ರಾಂ. ಮೋಲ್‌ಗಳಲ್ಲಿ ಪ್ರಮಾಣ, ಅಣುಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ರಾಶಿಯಲ್ಲಿ ಕಾರ್ಬನ್ ಶೇಕಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"{n} ಮೋಲ್, {N} ಅಣುಗಳು, {pc} % ಕಾರ್ಬನ್",
  "q2":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಚಪ್ಪಟೆ ಉಂಗುರದಲ್ಲಿ {e} π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಹ್ಯೂಕೆಲ್ ನಿಯಮದ ಪ್ರಕಾರ ಇದು ಆರೋಮ್ಯಾಟಿಕ್ ಆಗಿದೆಯೇ?",
  "s2a":"ಹ್ಯೂಕೆಲ್ ನಿಯಮ: ಚಪ್ಪಟೆ ಉಂಗುರದಲ್ಲಿ 4n + 2 π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿದ್ದರೆ ಅದು ಆರೋಮ್ಯಾಟಿಕ್, n = 0, 1, 2 …",
  "a2y":"ಹೌದು: 4n + 2, n = {k}","a2n":"ಇಲ್ಲ: ಯಾವ ಪೂರ್ಣಾಂಕ n ಗೂ ಇದು 4n + 2 ಅಲ್ಲ",
  "q3":"ಒಂದು ಮಾತ್ರೆಯಲ್ಲಿ {mg} mg ಆಸ್ಪಿರಿನ್, C₉H₈O₄ (M = 180 ಗ್ರಾಂ/ಮೋಲ್) ಇದೆ. ಅದು ಎಷ್ಟು ಮೋಲ್, ಎಷ್ಟು ಅಣುಗಳು?",
  "a3":"{n} ಮೋಲ್, {N} ಅಣುಗಳು",
  "q4":"ಕಪಾಟಿನಲ್ಲಿ ತಲಾ {g} ಗ್ರಾಂ ಇರುವ {k} ನ್ಯಾಫ್ತಲೀನ್ ಗುಳಿಗೆಗಳಿವೆ (C₁₀H₈, M = 128 ಗ್ರಾಂ/ಮೋಲ್). ನ್ಯಾಫ್ತಲೀನ್ ಎಷ್ಟು ಮೋಲ್, ಎಷ್ಟು ಅಣುಗಳು?",
  "a4":"{n} ಮೋಲ್, {N} ಅಣುಗಳು",
  "c.pi":"{e} π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಹರಡಿವೆ","c.bond":"ಉಂಗುರದ ಎಲ್ಲಾ ಬಂಧಗಳು ಸಮ: 139 pm","c.single":"C–C ಏಕಬಂಧ","c.ring":"ಬೆಂಜೀನ್ ಉಂಗುರ","c.double":"C=C ದ್ವಿಬಂಧ",
  "c.n":"n = {m} ÷ {M} = {n} ಮೋಲ್","c.N":"{N} ಅಣುಗಳು",
  "cmp.tol":"ಟೊಲ್ಯೂಯೀನ್",
  "cmp.phe":"ಫೀನಾಲ್",
  "cmp.clb":"ಕ್ಲೋರೋಬೆಂಜೀನ್",
  "cmp.nbz":"ನೈಟ್ರೋಬೆಂಜೀನ್",
  "ex.eas":"🧪 ನೈಟ್ರೀಕರಣ: ಹೊಸ ಗುಂಪು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?",
  "t3.eas":"ಕೇಳಿ: ಬೆಂಜೀನ್ ಆಲ್ಕೀನ್‌ನಂತೆ ಸಂಕಲನದ ಬದಲು ಆದೇಶ ಏಕೆ ಮಾಡುತ್ತದೆ? (ಸಂಕಲನ 6 π ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸ್ಥಿರ ಉಂಗುರವನ್ನು ನಾಶ ಮಾಡುತ್ತದೆ; ಆದೇಶ ಅದನ್ನು ಉಳಿಸುತ್ತದೆ.)",
  "t4.eas":"ನೈಟ್ರೀಕರಣ (ಸಾರೀಕೃತ HNO₃ + ಸಾರೀಕೃತ H₂SO₄, ಶಿಕ್ಷಕರು ಹೊಗೆ ಕೋಣೆಯಲ್ಲಿ ಮಾಡುತ್ತಾರೆ) ನೈಟ್ರೋಬೆಂಜೀನ್ ಕೊಡುತ್ತದೆ; ಅದರಿಂದ ಅನಿಲೀನ್, ಬಣ್ಣಗಳು, ಪ್ಯಾರಸಿಟಮಾಲ್‌ನಂತಹ ಔಷಧಗಳು ಆಗುತ್ತವೆ; ಟೊಲ್ಯೂಯೀನ್ ಅನ್ನು ಮೂರು ಬಾರಿ ನೈಟ್ರೀಕರಿಸಿದರೆ TNT ಆಗುತ್ತದೆ.",
  "t5":"ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆದೇಶ: 1) ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆಗುತ್ತದೆ (HNO₃ + H₂SO₄ ನಿಂದ NO₂⁺; Br₂ + FeBr₃ ನಿಂದ Br⁺; SO₃; ಫ್ರೀಡೆಲ್–ಕ್ರಾಫ್ಟ್ಸ್ ಕ್ರಿಯೆಗಳಲ್ಲಿ AlCl₃ ಜೊತೆ R⁺ ಅಥವಾ RCO⁺); 2) ಅದು π ಮೋಡದ ಮೇಲೆ ದಾಳಿ ಮಾಡಿ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ (σ-ಸಂಕೀರ್ಣ, ಅರೀನಿಯಂ ಅಯಾನು) ಆಗುತ್ತದೆ; 3) H⁺ ಹೊರಹೋಗಿ ಆರೋಮ್ಯಾಟಿಕ್ ಉಂಗುರ ಮರಳುತ್ತದೆ.",
  "t6.all":"{x} ನಲ್ಲಿ ಆರೂ ಕಾರ್ಬನ್‌ಗಳು ಒಂದೇ; ಆದ್ದರಿಂದ ಮೊದಲ ಹೊಸ ಗುಂಪು ಎಲ್ಲಿ ಬೇಕಾದರೂ ಸೇರಬಹುದು: ಒಂದೇ ಉತ್ಪನ್ನ.",
  "t6.op":"{x} ನಲ್ಲಿ ಉಂಗುರದ ಮೇಲೆ ಈಗಾಗಲೇ ಇರುವ ಗುಂಪು ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ (+R ಅಥವಾ +I); ಆದ್ದರಿಂದ ಹೊಸ ಗುಂಪುಗಳು ಆರ್ಥೋ ಮತ್ತು ಪ್ಯಾರಾ ಸ್ಥಾನಗಳಿಗೆ ಹೋಗುತ್ತವೆ.",
  "t6.m":"{x} ನಲ್ಲಿ ಉಂಗುರದ ಮೇಲಿನ ಗುಂಪು ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತದೆ (−R, −I); ಆದ್ದರಿಂದ ಉಂಗುರ ನಿಧಾನವಾಗಿ ವರ್ತಿಸುತ್ತದೆ, ಹೊಸ ಗುಂಪು ಮೆಟಾಗೆ ಹೋಗುತ್ತದೆ.",
  "t6.none":"{x} ನಲ್ಲಿ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಂಗುರ ಅಥವಾ ಗುಂಪುಗಳಿವೆ; ಆದ್ದರಿಂದ ಇಲ್ಲಿ ನಿರ್ದೇಶಕ ಪ್ರಭಾವ ತೋರಿಸಿಲ್ಲ; ಬೆಂಜೀನ್, ಟೊಲ್ಯೂಯೀನ್, ಫೀನಾಲ್, ಕ್ಲೋರೋಬೆಂಜೀನ್ ಅಥವಾ ನೈಟ್ರೋಬೆಂಜೀನ್ ಆರಿಸಿ.",
  "t7":"ಆರೋಗ್ಯ ಟಿಪ್ಪಣಿ: ಬೆಂಜೀನ್ ಮತ್ತು ಹಲವು ಜೋಡಿಸಿದ ಉಂಗುರಗಳ ಹೈಡ್ರೋಕಾರ್ಬನ್‌ಗಳು (ತಂಬಾಕು ಹೊಗೆ, ಮಸಿ, ಸುಟ್ಟ ಆಹಾರದಲ್ಲಿನ ಬೆಂಜೋಪೈರೀನ್‌ನಂತಹವು) ವಿಷಕಾರಿ; ದೀರ್ಘಕಾಲ ಸಂಪರ್ಕದಿಂದ ಡಿಎನ್ಎ ಹಾಳುಮಾಡಿ ಕ್ಯಾನ್ಸರ್ ಉಂಟುಮಾಡಬಹುದು. ಅದಕ್ಕೇ ಶಾಲೆಗಳು ಸುರಕ್ಷಿತ ದ್ರಾವಕಗಳನ್ನು ಬಳಸುತ್ತವೆ, ಪೆಟ್ರೋಲ್ ಆವಿಯನ್ನು ನಿಯಂತ್ರಿಸಲಾಗುತ್ತದೆ.",
  "c.o":"ಆರ್ಥೋ",
  "c.m":"ಮೆಟಾ",
  "c.p":"ಪ್ಯಾರಾ",
  "c.s1":"NO₂⁺ ದಾಳಿ",
  "c.s2":"σ-ಸಂಕೀರ್ಣ (C⁺)",
  "c.s3":"H⁺ ಹೊರಹೋಗುತ್ತದೆ",
  "c.dirm":"ಮೆಟಾ ನಿರ್ದೇಶಕ",
  "c.dirop":"ಆರ್ಥೋ/ಪ್ಯಾರಾ ನಿರ್ದೇಶಕ",
  "c.dirall":"ಎಲ್ಲಾ ಸ್ಥಾನಗಳು ಸಮ",
  "c.rel":"ಬೆಂಜೀನ್ ದರದ {x} ಪಟ್ಟು",
  "c.lab":"⚠ ಶಿಕ್ಷಕರು ಮಾತ್ರ, ಹೊಗೆ ಕೋಣೆ",
  "q5":"{x} (ಉಂಗುರದ ಗುಂಪು {g}) ಅನ್ನು ನೈಟ್ರೀಕರಿಸಲಾಗುತ್ತದೆ. –NO₂ ಗುಂಪು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?",
  "s5.op":"{g} ಉಂಗುರಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ: ಆರ್ಥೋ/ಪ್ಯಾರಾ ನಿರ್ದೇಶಕ",
  "s5.m":"{g} ಉಂಗುರದಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತದೆ: ಮೆಟಾ ನಿರ್ದೇಶಕ",
  "s5a":"ಇದು ಉಂಗುರವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ: ಬೆಂಜೀನ್‌ಗಿಂತ ವೇಗ",
  "s5d":"ಇದು ಉಂಗುರವನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ: ಬೆಂಜೀನ್‌ಗಿಂತ ನಿಧಾನ",
  "a5.op":"ಆರ್ಥೋ ಮತ್ತು ಪ್ಯಾರಾ (ಹೆಚ್ಚಾಗಿ ಪ್ಯಾರಾ)",
  "a5.m":"ಮೆಟಾ",
  "q6":"ಯಾವುದು ವೇಗವಾಗಿ ನೈಟ್ರೀಕರಣಗೊಳ್ಳುತ್ತದೆ: {a} ಅಥವಾ {b}?",
  "s6a":"ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುವ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆದೇಶವನ್ನು ವೇಗಗೊಳಿಸುತ್ತವೆ; ಎಳೆಯುವವು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ",
  "s6b":"ಬೆಂಜೀನ್‌ಗೆ ಹೋಲಿಸಿದ ದರಗಳು: {a} ≈ {x}, {b} ≈ {y}"
 }
}),
kw:{
  en:{law:["aromatic","benzene","benzene ring","delocalised","delocalized","pi electron","π electron","kekulé","kekule","hückel","huckel","4n + 2","4n+2","electrophilic substitution","nitration of benzene","carcinogen"],
    ex:{mothball:["mothball","moth ball","naphthalene","wardrobe"],aspirin:["aspirin","acetylsalicylic","aspirin tablet","pharmacy"],dye:["indigo","dye","jeans","denim"],foam:["polystyrene","styrene","foam cup","thermocol","styrofoam"],eas:["electrophilic substitution","nitration","directive influence","meta director","ortho","sulphonation","sulfonation"]},
    param:{c:["compound"],m:["mass","sample"]},cnbz:["nitrobenzene"],cclb:["chlorobenzene"],cphe:["phenol"],ctol:["toluene","methylbenzene"],
    cbz:["benzene"],cnap:["naphthalene","mothball","moth ball"],casp:["aspirin","acetylsalicylic"],cind:["indigo"],csty:["styrene","polystyrene"],
    mg:["milligram"],gram:["gram"],rb:[]},
  es:{law:["aromático","aromáticos","benceno","anillo de benceno","deslocalizado","electrones π","electrones pi","kekulé","hückel","sustitución electrofílica","nitración del benceno","cancerígeno"],
    ex:{mothball:["naftalina","naftaleno","armario"],aspirin:["aspirina","acetilsalicílico","pastilla","farmacia"],dye:["índigo","indigo","tinte","vaqueros","jeans"],foam:["poliestireno","estireno","porexpán","unicel","vaso de espuma"],eas:["sustitución electrofílica","nitración","efecto director"]},
    param:{c:["compuesto"],m:["masa","muestra"]},cnbz:["nitrobenceno"],cclb:["clorobenceno"],cphe:["fenol"],ctol:["tolueno","metilbenceno"],
    cbz:["benceno"],cnap:["naftaleno","naftalina"],casp:["aspirina","acetilsalicílico"],cind:["índigo","indigo"],csty:["estireno","poliestireno"],
    mg:["miligramo"],gram:["gramo"],rb:[]},
  hi:{law:["ऐरोमैटिक","एरोमैटिक","बेंज़ीन","बेंजीन","विस्थानीकृत","ह्यूकेल","इलेक्ट्रॉनस्नेही प्रतिस्थापन","नाइट्रीकरण"],
    ex:{mothball:["नैफ़्थलीन","नैफ्थलीन","नेफ़्थलीन","अलमारी"],aspirin:["ऐस्पिरिन","एस्पिरिन"],dye:["नील रंजक","नील रंग","इंडिगो","रंजक","जींस"],foam:["पॉलिस्टाइरीन","स्टाइरीन","थर्मोकोल","फोम"],eas:["इलेक्ट्रॉनस्नेही प्रतिस्थापन","नाइट्रीकरण","निर्देशी प्रभाव"]},
    param:{c:["यौगिक"],m:["द्रव्यमान"]},cnbz:["नाइट्रोबेंज़ीन","नाइट्रोबेंजीन"],cclb:["क्लोरोबेंज़ीन","क्लोरोबेंजीन"],cphe:["फ़ीनॉल","फीनॉल"],ctol:["टॉलूईन","टॉलुईन"],
    cbz:["बेंज़ीन","बेंजीन"],cnap:["नैफ़्थलीन","नैफ्थलीन","नेफ़्थलीन"],casp:["ऐस्पिरिन","एस्पिरिन"],cind:["नील रंजक","नील रंग","इंडिगो"],csty:["स्टाइरीन"],
    mg:["मिलीग्राम"],gram:["ग्राम"],rb:["ऐरोमैटिक","एरोमैटिक","बेंज़ीन","बेंजीन","नैफ़्थलीन","नैफ्थलीन","ऐस्पिरिन","एस्पिरिन","इंडिगो","स्टाइरीन"]},
  te:{law:["ఆరోమాటిక్","బెంజీన్","విస్థానీకృత","హ్యూకెల్","ఎలక్ట్రాన్ అభిలాషక ప్రతిక్షేపణ","నైట్రీకరణ"],
    ex:{mothball:["నాఫ్తలీన్","కలరా ఉండ","బీరువా"],aspirin:["ఆస్పిరిన్"],dye:["నీలిమందు","ఇండిగో","జీన్స్"],foam:["పాలిస్టైరీన్","స్టైరీన్","థర్మాకోల్","ఫోమ్"],eas:["ఎలక్ట్రాన్ అభిలాషక ప్రతిక్షేపణ","నైట్రీకరణ","నిర్దేశక ప్రభావం"]},
    param:{c:["సమ్మేళన"],m:["ద్రవ్యరాశి"]},cnbz:["నైట్రోబెంజీన్"],cclb:["క్లోరోబెంజీన్"],cphe:["ఫీనాల్"],ctol:["టోలీన్","టొలుయీన్"],
    cbz:["బెంజీన్"],cnap:["నాఫ్తలీన్","కలరా ఉండ"],casp:["ఆస్పిరిన్"],cind:["నీలిమందు","ఇండిగో"],csty:["స్టైరీన్"],
    mg:["మిల్లీగ్రా"],gram:["గ్రా"],rb:["ఆరోమాటిక్","బెంజీన్","నాఫ్తలీన్","ఆస్పిరిన్","ఇండిగో","నీలిమందు","స్టైరీన్"]},
  ta:{law:["அரோமேட்டிக்","பென்சீன்","உள்ளடங்கா","ஹுக்கல்","எலக்ட்ரான் கவர் பதிலீடு","நைட்ரோ ஏற்ற"],
    ex:{mothball:["நாப்தலீன்","அந்துருண்டை","அலமாரி"],aspirin:["ஆஸ்பிரின்"],dye:["அவுரி","இண்டிகோ","ஜீன்ஸ்","சாயம்"],foam:["பாலிஸ்டைரீன்","ஸ்டைரீன்","தெர்மாகோல்","நுரைக் கோப்பை"],eas:["எலக்ட்ரான் கவர் பதிலீடு","நைட்ரோ ஏற்ற","வழிநடத்தும் விளைவு"]},
    param:{c:["சேர்மம்"],m:["நிறை"]},cnbz:["நைட்ரோபென்சீன்"],cclb:["குளோரோபென்சீன்"],cphe:["பீனால்"],ctol:["டொலுயீன்"],
    cbz:["பென்சீன்"],cnap:["நாப்தலீன்","அந்துருண்டை"],casp:["ஆஸ்பிரின்"],cind:["அவுரி","இண்டிகோ"],csty:["ஸ்டைரீன்"],
    mg:["மில்லிகிராம்"],gram:["கிராம்"],rb:["அரோமேட்டிக்","பென்சீன்","நாப்தலீன்","ஆஸ்பிரின்","இண்டிகோ","ஸ்டைரீன்"]},
  kn:{law:["ಆರೋಮ್ಯಾಟಿಕ್","ಬೆಂಜೀನ್","ಸ್ಥಾನಾಂತರಿತ","ಹ್ಯೂಕೆಲ್","ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆದೇಶ","ನೈಟ್ರೀಕರಣ"],
    ex:{mothball:["ನ್ಯಾಫ್ತಲೀನ್","ಡಾಂಬರು ಗುಳಿಗೆ","ಕಪಾಟು"],aspirin:["ಆಸ್ಪಿರಿನ್"],dye:["ನೀಲಿ ಬಣ್ಣ","ಇಂಡಿಗೋ","ಜೀನ್ಸ್"],foam:["ಪಾಲಿಸ್ಟೈರೀನ್","ಸ್ಟೈರೀನ್","ಥರ್ಮಾಕೋಲ್","ಫೋಮ್"],eas:["ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ ಆದೇಶ","ನೈಟ್ರೀಕರಣ","ನಿರ್ದೇಶಕ ಪ್ರಭಾವ"]},
    param:{c:["ಸಂಯುಕ್ತ"],m:["ರಾಶಿ"]},cnbz:["ನೈಟ್ರೋಬೆಂಜೀನ್"],cclb:["ಕ್ಲೋರೋಬೆಂಜೀನ್"],cphe:["ಫೀನಾಲ್"],ctol:["ಟೊಲ್ಯೂಯೀನ್"],
    cbz:["ಬೆಂಜೀನ್"],cnap:["ನ್ಯಾಫ್ತಲೀನ್","ಡಾಂಬರು ಗುಳಿಗೆ"],casp:["ಆಸ್ಪಿರಿನ್"],cind:["ಇಂಡಿಗೋ","ನೀಲಿ ಬಣ್ಣ"],csty:["ಸ್ಟೈರೀನ್"],
    mg:["ಮಿಲಿಗ್ರಾಂ"],gram:["ಗ್ರಾಂ"],rb:["ಆರೋಮ್ಯಾಟಿಕ್","ಬೆಂಜೀನ್","ನ್ಯಾಫ್ತಲೀನ್","ಆಸ್ಪಿರಿನ್","ಇಂಡಿಗೋ","ಸ್ಟೈರೀನ್"]}
}
});
})(window.TB);
