// Quantum Numbers & Orbitals — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='quantum', tx=TB.tr(ID);
// n = 1…7, l = 0…n−1 (s p d f), m = −l…+l, s = ±½; hydrogen: Eₙ = −13.6/n² eV, 1/λ = R(1/n₁² − 1/n₂²)
const J='⁠', LET='spdf', RH=1.097e7;
const num=(v,d)=>isFinite(+v)?+v:d;
const lam=(hi,lo)=>1e9/(RH*(1/(lo*lo)-1/(hi*hi)));
const reg=l=>l<380?'uv':l<=750?'vis':'ir';
const wcol=l=>l<380?'#b388ff':l>750?'#ff8a80':'hsl('+Math.round(clamp(270*(700-l)/300,0,270))+',100%,58%)';
const mlist=l=>{ const a=[]; for(let k=-l;k<=l;k++) a.push(k>0?'+'+k:k<0?'−'+(-k):'0'); return a.join(', '); };
const ms=m=>m>0?'+'+m:m<0?'−'+(-m):'0';
const ONAME={'1,0':'p'+J+'z','1,1':'p'+J+'x','1,-1':'p'+J+'y','2,0':'d'+J+'z²','2,1':'d'+J+'x'+J+'z','2,-1':'d'+J+'y'+J+'z','2,2':'d'+J+'x²−y²','2,-2':'d'+J+'x'+J+'y'};
function calc(p){ const n=clamp(Math.round(num(p.n,1)),1,7), l=clamp(Math.round(num(p.l,0)),0,Math.min(3,n-1)), m=clamp(Math.round(num(p.m,0)),-l,l);
  const o=2*l+1, lo=n>=3?2:n===2?1:0, L=lam(n,lo||1);
  return {n,l,m,L:LET[l],sub:n+LET[l],o,e:2*o,no:n*n,ne:2*n*n,an:l,rn:n-l-1,E:-13.6/(n*n),lo,lam:lo?L:0,reg:lo?reg(L):'',
    fixed:l!==Math.round(num(p.l,0))||m!==Math.round(num(p.m,0)),on:ONAME[l+','+m]||''}; }
TB.topic({
id:ID, subj:'chem', ord:61, short:"n · l · m · s",
hint:[],
route:[{re:'quantum numbers?|azimuthal|\\bn\\s*=\\s*\\d[\\s,;]+l\\s*=|orbital shapes?|shapes? of[a-z ,]{0,24}orbitals?|hydrogen spectrum|spectrum of hydrogen|hydrogen (emission )?lines?|balmer|lyman|rydberg|pauli exclusion|opposite spins?|n[uú]meros? cu[aá]ntico|espectro del hidr[oó]geno|formas? de los orbitales|exclusi[oó]n de pauli|espines opuestos', kw:'qn', s:16}],   // beats Electron Configuration's "orbitals / pauli" and Flame Tests' "sodium lamp"
formula:'l = 0 … n − 1 · m = −l … +l · s = ±½',
params:{ n:{l:'p.n',u:'',min:1,max:7,step:1}, l:{l:'p.l',u:'',min:0,max:3,step:1}, m:{l:'p.m',u:'',min:-3,max:3,step:1} },
examples:[
  {id:'hyd',set:{n:3,l:0,m:0},glow:'#f48fb1'},
  {id:'na',set:{n:3,l:1,m:0},glow:'#ffd54f'},
  {id:'shape',set:{n:3,l:2,m:0}},
  {id:'he',set:{n:1,l:0,m:0}}
],
calc,
vals(p,r,ex){ return [[tx('v.sub'),r.sub+(r.on?' ('+r.on+')':'')],[tx('v.o'),String(r.o)],[tx('v.e'),String(r.e)],[tx('v.no'),String(r.no)],[tx('v.ne'),String(r.ne)],
  [tx('v.nodes'),r.an+', '+r.rn],[tx('v.E'),fmt(r.E,2)+' eV'],[tx('v.lam'),r.lo?fmt(r.lam,0)+' nm ('+tx('reg.'+r.reg)+')':tx('w.none')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), shp=S(['shp0','shp1',r.m===0?'shp2a':'shp2b','shp3'][r.l]);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st={hyd:'hyd',na:'na',shape:'shape',he:'he'}[ex.id], v={n:r.n,l:r.l,m:ms(r.m),sub:r.sub,shp,o:r.o,no:r.no,ne:r.ne};
  out.push((st?S(st):'')+' '+S('here',v));
  out.push(S('idea'));
  if(r.fixed) out.push(S('fixed',{l0:Math.round(+p.l),m0:ms(Math.round(+p.m)),l:r.l,m:ms(r.m)}));
  out.push(S(r.o>1?'orbN':'orb1',v));
  out.push(S(r.no>1?'shellN':'shell1',v));
  if(ex.id==='hyd') out.push(r.lo?S('fall',{n:r.n,lo:r.lo,lam:fmt(r.lam,0),reg:tx('reg.'+r.reg)}):S('bottom'));
  if(ex.id==='na') out.push(S(r.sub==='3p'?'na3p':'naSet'));
  if(ex.id==='he') out.push(S('pauli'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const a=(r.fixed?tx('fix',{l:r.l,m:ms(r.m)})+' ':'')+tx('t1',{n:r.n,l:r.l,m:ms(r.m),sub:r.sub,o:r.o,e:r.e});
  const t4=ex.id==='hyd'?(r.lo?tx('t4.hyd',{n:r.n,lo:r.lo,lam:fmt(r.lam,0),reg:tx('reg.'+r.reg)}):tx('t4.hyd0')):tx('t4.'+ex.id);
  return [a,tx('t2',{n:r.n,no:r.no,ne:r.ne,sub:r.sub,an:r.an,rn:r.rn}),tx('t3'),t4]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:(t%6)/6;
  c.fillStyle=THEME.panel; rr(c,16,16,300,372,14); c.fill(); rr(c,330,16,390,372,14); c.fill(); rr(c,734,16,210,372,14); c.fill();
  c.textBaseline='middle';
  // 1) orbital boxes of shell n (s, p, d, f rows); the chosen orbital holds ↑↓
  label(c,tx('c.box',{n:r.n}),166,36,THEME.ink,15);
  const lmax=Math.min(3,r.n-1);
  for(let L=0;L<=lmax;L++){ const y=88+L*70, on=L===r.l; c.fillStyle=on?THEME.gold:THEME.muted; c.font='900 18px '+CF; c.textAlign='left'; c.fillText(r.n+LET[L],28,y+14);
    for(let k=-L;k<=L;k++){ const x=78+(k+3)*32, sel=on&&k===r.m; c.strokeStyle=sel?THEME.gold:THEME.muted; c.lineWidth=sel?3.5:1.5; c.strokeRect(x,y,28,28);
      c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(ms(k),x+14,y+40);
      if(sel){ c.font='900 18px '+CF; c.fillStyle=THEME.vel; if(g>0.2) c.fillText('↑',x+8,y+15); c.fillStyle=THEME.force; if(g>0.55) c.fillText('↓',x+20,y+15); } } }
  label(c,tx('c.tot',{no:r.no,ne:r.ne}),166,366,THEME.good,15);
  // 2) the shape of the chosen orbital, gently turning, with electron dots in the lobes
  label(c,tx('c.orb')+': '+r.sub+(r.on?' · '+r.on:''),525,36,THEME.ink,15);
  const cx=525, cy=196, R=Math.min(118,72+8*r.n), sp=1+0.03*Math.sin(t*2);
  c.strokeStyle=THEME.grid; c.lineWidth=2; c.beginPath(); c.moveTo(cx-150,cy); c.lineTo(cx+150,cy); c.moveTo(cx,cy-140); c.lineTo(cx,cy+140); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.fillText('x',cx+158,cy); c.fillText('z',cx,cy-148);
  const lobes=[]; let sq=1;
  if(r.l===1) lobes.push(...[0,180].map(d=>({a:(r.m===0?-90:r.m===1?0:-28)+d,len:R,w:R*0.32})));
  else if(r.l===2){ if(r.m===0){ lobes.push({a:-90,len:R,w:R*0.3,ph:0},{a:90,len:R,w:R*0.3,ph:0}); }
    else { const off=Math.abs(r.m)===2?(r.m===2?0:45):45; sq=Math.abs(r.m)===1?(r.m===1?0.62:1):1; for(let k=0;k<4;k++) lobes.push({a:off+90*k,len:R*0.9,w:R*0.26}); } }
  else if(r.l===3){ for(let k=0;k<6;k++) lobes.push({a:r.m*12+60*k,len:R*0.85,w:R*0.2}); }
  c.save(); c.translate(cx,cy); c.rotate(0.12*Math.sin(t*0.7)); c.scale(sp,sp*sq);
  if(r.l===0){ const gr=c.createRadialGradient(0,0,4,0,0,R*0.8); gr.addColorStop(0,'rgba(57,208,255,0.75)'); gr.addColorStop(1,'rgba(57,208,255,0.12)'); c.fillStyle=gr; c.beginPath(); c.arc(0,0,R*0.8,0,7); c.fill();
    c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.lineWidth=2; for(let k=1;k<=r.rn;k++){ c.beginPath(); c.arc(0,0,R*0.8*k/(r.rn+1),0,7); c.stroke(); } c.setLineDash([]); }
  else { if(r.l===2&&r.m===0){ c.strokeStyle='rgba(255,95,168,0.8)'; c.lineWidth=R*0.12; c.beginPath(); c.ellipse(0,0,R*0.5,R*0.14,0,0,7); c.stroke(); }
    lobes.forEach((b,i)=>{ const a=b.a*Math.PI/180; c.save(); c.rotate(a); c.fillStyle=(b.ph!=null?b.ph:i%2)?'rgba(255,95,168,0.55)':'rgba(57,208,255,0.6)'; c.beginPath(); c.ellipse(b.len*0.5,0,b.len*0.5,b.w,0,0,7); c.fill(); c.restore(); }); }
  c.fillStyle=THEME.ink; for(let k=0;k<16;k++){ const f=(t*0.25+k*0.37)%1; let x,y;
    if(r.l===0){ const a=k*2.4+t*0.4, d=R*0.75*Math.sqrt(f); x=d*Math.cos(a); y=d*Math.sin(a); }
    else { const b=lobes[k%lobes.length], a=b.a*Math.PI/180, d=b.len*(0.15+0.75*f), q=b.w*0.6*Math.sin(k*1.7+t); x=d*Math.cos(a)-q*Math.sin(a); y=d*Math.sin(a)+q*Math.cos(a); }
    c.beginPath(); c.arc(x,y,2.6,0,7); c.fill(); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(0,0,5,0,7); c.fill(); c.restore();
  // the everyday setting
  const bx=402, by=300;
  if(ex.id==='hyd'){ const a=0.5+0.4*Math.sin(t*3); c.fillStyle='rgba(244,143,177,'+a+')'; rr(c,bx-46,by-14,92,26,13); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(bx-56,by-8,10,14); c.fillRect(bx+46,by-8,10,14); }
  else if(ex.id==='na'){ c.fillStyle='#78909c'; c.fillRect(bx-3,by-28,6,64); c.fillRect(bx-3,by-30,34,6); const a=0.45+0.35*Math.sin(t*2.5); c.fillStyle='rgba(255,213,79,'+a+')'; c.beginPath(); c.arc(bx+30,by-16,18,0,7); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(bx+30,by-20,7,0,7); c.fill(); }
  else if(ex.id==='shape'){ c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(bx-30,by,12,0,7); c.fill(); c.fillStyle='#f06292'; c.beginPath(); c.ellipse(bx+6,by-12,8,13,0,0,7); c.fill(); c.beginPath(); c.ellipse(bx+6,by+12,8,13,0,0,7); c.fill();
    c.fillStyle='#81c784'; [45,135,225,315].forEach(d=>{ const a=d*Math.PI/180+0.2*Math.sin(t); c.beginPath(); c.ellipse(bx+42+10*Math.cos(a),by+10*Math.sin(a),8,5,a,0,7); c.fill(); }); }
  else { const yy=by-12+5*Math.sin(t*1.6); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(bx,yy+20); c.quadraticCurveTo(bx+8,yy+40,bx,by+36); c.stroke(); c.fillStyle='#ce93d8'; c.beginPath(); c.ellipse(bx,yy,17,21,0,0,7); c.fill();
    c.fillStyle='#4a148c'; c.font='900 13px '+CF; c.textAlign='center'; c.fillText('He',bx,yy+1); }
  label(c,tx('c.x.'+ex.id),bx,366,THEME.muted,13);
  // 3) hydrogen energy levels; the electron falls n → 2 (or 2 → 1) and a photon leaves
  label(c,tx('c.lev'),839,36,THEME.ink,14);
  const Y=n=>352-262*(1-1/(n*n));
  label(c,'E'+String(r.n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])+' = '+fmt(r.E,2)+' eV',839,62,THEME.gold,13);
  for(let n=1;n<=7;n++){ const y=Y(n), on=n===r.n; c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=on?3.5:1.2; c.beginPath(); c.moveTo(770,y); c.lineTo(900,y); c.stroke();
    if(n<=3||on){ c.fillStyle=on?THEME.gold:THEME.muted; c.font='800 12px '+CF; c.textAlign='right'; c.fillText(String(n),764,n>3&&on?y+1:y); } }
  if(r.lo){ const y1=Y(r.n), y2=Y(r.lo), k=g<0.5?g/0.5:1, ey=y1+(y2-y1)*k, col=wcol(r.lam);
    c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(812,y1); c.lineTo(812,ey); c.stroke(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(812,ey,6,0,7); c.fill();
    if(g>=0.5){ const s=(g-0.5)/0.5; c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=40;i++){ const x=820+i*2*s, y=y2-16-6*Math.sin(i*0.9-t*8); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); }
    label(c,'λ = '+fmt(r.lam,0)+' nm',839,372,col,15); }
  else { c.fillStyle=THEME.vel; c.beginPath(); c.arc(812+4*Math.sin(t*3),Y(1),6,0,7); c.fill(); label(c,tx('w.none'),839,372,THEME.muted,13); }
  // 4) the four quantum numbers
  const cards=[[tx('k.n'),'n = '+r.n],[tx('k.l'),'l = '+r.l+' ('+r.L+')'],[tx('k.m'),'m = '+ms(r.m)],[tx('k.s'),'s = +½, −½']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===3?THEME.force:THEME.gold; c.font='900 26px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n:r.n,l:r.l,m:ms(r.m)}),steps:[tx('s1a',{l:r.l,L:r.L,sub:r.sub}),tx('s1b',{o:r.o,e:r.e}),tx('s1c',{no:r.no,ne:r.ne})],
    ans:tx('a1',{sub:r.sub,o:r.o,e:r.e,no:r.no,ne:r.ne})};
  const [n2,l2]=pick([[2,1],[3,2],[4,0],[4,1],[4,2],[4,3],[5,1],[5,3],[6,2]]), s2=n2+LET[l2];
  const q2={q:tx('q2',{sub:s2}),steps:[tx('s2a',{n:n2,L:LET[l2],l:l2}),tx('s2b',{ms:mlist(l2)})],ans:tx('a2',{n:n2,l:l2,ms:mlist(l2),o:2*l2+1})};
  const n3=rint(2,6,1);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3a',{n:n3,no:n3*n3}),tx('s3b')],ans:tx('a3',{no:n3*n3})};
  const [a4,b4]=pick([[3,2],[4,2],[5,2],[6,2],[2,1],[3,1],[4,3]]), L4=lam(a4,b4);
  const q4={q:tx('q4',{a:a4,b:b4}),steps:['1/λ = R (1/n₁² − 1/n₂²)',`1/λ = 1.097 × 10⁷ × (1/${b4}² − 1/${a4}²) = ${fmt(1e9/L4/1e6,3)} × 10⁶ m⁻¹`,`λ = ${fmt(L4,0)} nm`],
    ans:tx('a4',{lam:fmt(L4,0),reg:tx('reg.'+reg(L4))})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const used=[];
  const sub=q.match(/(?:^|[^a-z0-9.])([1-7])\s?([spdf])(?![a-z])/);
  if(sub){ setP('n',+sub[1]); setP('l',LET.indexOf(sub[2]),tx('v.sub')+': '+sub[1]+sub[2]); used.push(+sub[1]); }
  const n=q.match(/(?:^|[^a-z])n\s*=\s*([1-7])/), l=q.match(/(?:^|[^a-z])l\s*=\s*([0-3])/), m=q.match(/(?:^|[^a-z])m[ₗl]?\s*=\s*([+\-−]?)\s*([0-3])/);
  if(n){ setP('n',+n[1]); used.push(+n[1]); } if(l){ setP('l',+l[1]); used.push(+l[1]); }
  if(m){ const v=(m[1]==='-'||m[1]==='−'?-1:1)*(+m[2]); setP('m',v); used.push(v,-v); }
  nums.forEach(k=>{ if(!k.kind&&used.includes(k.v)) k.kind='used'; }); },
tests:[
  ["en","hydrogen spectrum: the electron falls from n = 3, l = 0, m = 0","hyd",{"n":3,"l":0,"m":0}],
  ["en","quantum numbers of the outer electron in a sodium street lamp: 3p, m = 0","na",{"n":3,"l":1,"m":0}],
  ["en","shapes of s, p and d orbitals: show the 3d orbital with m = 0","shape",{"n":3,"l":2,"m":0}],
  ["en","Pauli exclusion in helium: two electrons in 1s with opposite spins","he",{"n":1,"l":0,"m":0}],
  ["en","orbital shapes: a 4f orbital with m = 2","shape",{"n":4,"l":3,"m":2}],
  ["es","espectro del hidrógeno: el electrón cae desde n = 4","hyd",{"n":4,"l":0,"m":0}],
  ["es","números cuánticos del electrón de una lámpara de sodio: 3p, m = 1","na",{"n":3,"l":1,"m":1}],
  ["hi","हाइड्रोजन स्पेक्ट्रम: इलेक्ट्रॉन n = 3 से गिरता है","hyd",{"n":3,"l":0,"m":0}],
  ["hi","हीलियम में पाउली अपवर्जन: 1s में विपरीत चक्रण वाले दो इलेक्ट्रॉन","he",{"n":1,"l":0,"m":0}],
  ["te","సోడియం వీధి దీపంలో ఎలక్ట్రాన్ క్వాంటం సంఖ్యలు: 3p","na",{"n":3,"l":1,"m":0}],
  ["te","ఆర్బిటాళ్ల ఆకారాలు: 3d ఆర్బిటాల్, m = 0","shape",{"n":3,"l":2,"m":0}],
  ["ta","ஹைட்ரஜன் நிறமாலை: எலக்ட்ரான் n = 5 இலிருந்து விழுகிறது","hyd",{"n":5,"l":0,"m":0}],
  ["ta","ஹீலியத்தில் பவுலி தவிர்க்கை: 1s இல் எதிர்ச் சுழற்சி கொண்ட இரு எலக்ட்ரான்கள்","he",{"n":1,"l":0,"m":0}],
  ["kn","ಕಕ್ಷಕಗಳ ಆಕಾರ: 4f ಕಕ್ಷಕ, m = 2","shape",{"n":4,"l":3,"m":2}],
  ["kn","ಸೋಡಿಯಂ ಬೀದಿ ದೀಪದ ಇಲೆಕ್ಟ್ರಾನ್‌ನ ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆಗಳು: 3p","na",{"n":3,"l":1,"m":0}]
],
i18n:{
 en:{
   "sw.shp0":"a ball","sw.shp1":"a dumbbell","sw.shp2a":"a dumbbell with a ring","sw.shp2b":"a four-leaf clover","sw.shp3":"a many-lobed shape","sw.hyd":"A tube of hydrogen glows when its electron jumps between levels.","sw.na":"A sodium street lamp glows yellow when its outer electron jumps between levels.","sw.shape":"Models show the shapes of the \"clouds\" where an electron is likely to be.","sw.he":"A helium atom has two electrons sharing one orbital.","sw.here":"Here n = {n}, l = {l}, m = {m}.","sw.idea":"Each electron has an <b>address</b>, like floor and room: n = shell (bigger is further out), l = shape (0 s, 1 p, 2 d, 3 f), m = which way the shape points.","sw.fixed":"l can be at most n − 1 and m only from −l to +l, so l = {l0}, m = {m0} is impossible: the board uses l = {l}, m = {m}.","sw.orbN":"So it is a <b>{sub}</b> orbital ({shp}). The {sub} group has 2 × {l} + 1 = {o} orbitals; each holds 2 electrons.","sw.orb1":"So it is a <b>{sub}</b> orbital ({shp}). The {sub} group has 2 × {l} + 1 = {o} orbital; each holds 2 electrons.","sw.shellN":"Shell {n} has {n} × {n} = {no} orbitals: room for <b>{ne}</b> electrons.","sw.shell1":"Shell {n} has {n} × {n} = {no} orbital: room for <b>{ne}</b> electrons.","sw.fall":"Falling from level {n} to {lo}, the electron gives out light of {lam} nm (nanometres: sets the colour): {reg}.","sw.bottom":"At level 1 the electron is already at the bottom: it cannot fall, so no light.","sw.na3p":"Falling from 3p back to 3s, it gives out yellow light (589 nm).","sw.naSet":"The lamp's glow comes from 3p falling to 3s: set n = 3, l = 1.","sw.pauli":"Two electrons share one orbital only if they <b>spin</b> opposite ways (Pauli's rule), so 3 never fit.","sw.try":"Try it: raise n and watch the row of orbital boxes grow.",
  "name":"Quantum Numbers & Orbitals",
  "fsub":"n = 1, 2, 3 … (shell) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ or −½; a shell holds n² orbitals and 2n² electrons",
  "idea":"Four quantum numbers give each electron its address in an atom: n is the shell (size and energy), l the subshell (shape: s, p, d, f), m the orientation of the orbital and s the spin. An orbital holds at most two electrons, with opposite spins, so no two electrons in an atom share all four numbers (Pauli exclusion principle).",
  "p.n":"principal quantum number n","p.l":"azimuthal quantum number l","p.m":"magnetic quantum number m",
  "ex.hyd":"🔭 Lines in the hydrogen spectrum","ex.na":"💡 The electron in a sodium street lamp","ex.shape":"📐 Shapes of s, p and d orbitals","ex.he":"🎈 Pauli's rule in a helium balloon",
  "v.sub":"orbital","v.o":"orbitals in the subshell","v.e":"electrons in the subshell","v.no":"orbitals in the shell (n²)","v.ne":"electrons in the shell (2n²)","v.nodes":"nodes (angular, radial)","v.E":"energy level (hydrogen)","v.lam":"light when the electron falls",
  "w.none":"none: lowest level","reg.uv":"ultraviolet","reg.vis":"visible","reg.ir":"infrared",
  "fix":"l can be at most n − 1 and m only −l … +l, so the board uses l = {l}, m = {m}.",
  "t1":"n = {n}, l = {l}, m = {m}: an electron in a {sub} orbital. The {sub} subshell has 2l + 1 = {o} orbitals and holds up to {e} electrons.",
  "t2":"Shell n = {n} has n² = {no} orbitals and holds 2n² = {ne} electrons. A {sub} orbital has {an} angular node(s) and {rn} radial node(s).",
  "t3":"Ask: why is there no 2d orbital? (l goes only up to n − 1, so shell 2 has only s and p.) And why can three electrons never share one orbital?",
  "t4.hyd":"Hydrogen's electron falls from n = {n} to n = {lo} and gives out light of {lam} nm ({reg}). Falls to n = 2 give the visible Balmer lines; 3 → 2 is the red line at 656 nm.",
  "t4.hyd0":"At n = 1 hydrogen's electron is in its lowest level: it cannot fall, so no light comes out. Raise n to see the spectral lines.",
  "t4.na":"In a sodium street lamp the electric discharge lifts the outer electron from 3s to 3p. When it falls back from 3p to 3s it gives out the yellow light of 589 nm.",
  "t4.shape":"s orbitals are spheres, p orbitals are dumbbells along x, y or z, and four of the five d orbitals look like four-leaf clovers. The shape shows where the electron is most likely to be, not a path it follows.",
  "t4.he":"Helium has two electrons, both in 1s: n = 1, l = 0, m = 0. They can share the orbital only because their spins differ: s = +½ and s = −½ (Pauli exclusion principle).",
  "c.box":"orbital boxes of shell n = {n}","c.tot":"{no} orbitals · {ne} e⁻","c.orb":"orbital","c.lev":"hydrogen energy levels",
  "c.x.hyd":"hydrogen tube","c.x.na":"sodium lamp","c.x.shape":"orbital models","c.x.he":"helium balloon",
  "k.n":"principal: shell","k.l":"azimuthal: shape","k.m":"magnetic: direction","k.s":"spin",
  "q1":"On the board: n = {n}, l = {l}, m = {m}. Name the orbital. How many orbitals and electrons are in this subshell, and in the whole shell?",
  "s1a":"l = {l} → {L} subshell, so the orbital is {sub}",
  "s1b":"subshell: 2l + 1 = {o} orbitals, up to {e} electrons",
  "s1c":"shell: n² = {no} orbitals, 2n² = {ne} electrons",
  "a1":"{sub}: {o} orbitals, {e} e⁻ · shell: {no} orbitals, {ne} e⁻",
  "q2":"Give n and l for a {sub} orbital and list the allowed values of m. How many {sub} orbitals are there?",
  "s2a":"n = {n}; the letter {L} means l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} orbitals",
  "q3":"How many electrons in one atom can have n = {n} and s = +½?",
  "s3a":"shell n = {n} has n² = {no} orbitals",
  "s3b":"each orbital holds just one electron with s = +½",
  "a3":"{no} electrons",
  "q4":"A hydrogen electron falls from n = {a} to n = {b}. Find the wavelength of the light given out (R = 1.097 × 10⁷ m⁻¹).",
  "a4":"λ ≈ {lam} nm ({reg})"
 },
 es:{
   "sw.shp0":"una bola","sw.shp1":"una pesa de gimnasio","sw.shp2a":"una pesa con un anillo","sw.shp2b":"un trébol de cuatro hojas","sw.shp3":"una forma de muchos lóbulos","sw.hyd":"Un tubo de hidrógeno brilla cuando su electrón salta entre niveles.","sw.na":"Una farola de sodio brilla en amarillo cuando su electrón exterior salta entre niveles.","sw.shape":"Los modelos muestran las formas de las \"nubes\" donde es probable encontrar un electrón.","sw.he":"Un átomo de helio tiene dos electrones que comparten un orbital.","sw.here":"Aquí n = {n}, l = {l}, m = {m}.","sw.idea":"Cada electrón tiene una <b>dirección</b>, como piso y habitación: n = capa (más grande es más lejos), l = forma (0 s, 1 p, 2 d, 3 f), m = hacia dónde apunta la forma.","sw.fixed":"l puede ser como mucho n − 1 y m solo de −l a +l, así que l = {l0}, m = {m0} es imposible: el tablero usa l = {l}, m = {m}.","sw.orbN":"Así que es un orbital <b>{sub}</b> ({shp}). El grupo {sub} tiene 2 × {l} + 1 = {o} orbitales; cada uno admite 2 electrones.","sw.orb1":"Así que es un orbital <b>{sub}</b> ({shp}). El grupo {sub} tiene 2 × {l} + 1 = {o} orbital; admite 2 electrones.","sw.shellN":"La capa {n} tiene {n} × {n} = {no} orbitales: sitio para <b>{ne}</b> electrones.","sw.shell1":"La capa {n} tiene {n} × {n} = {no} orbital: sitio para <b>{ne}</b> electrones.","sw.fall":"Al caer del nivel {n} al {lo}, el electrón emite luz de {lam} nm (nanómetros: fija el color): {reg}.","sw.bottom":"En el nivel 1 el electrón ya está abajo del todo: no puede caer, así que no hay luz.","sw.na3p":"Al caer de 3p de vuelta a 3s, emite luz amarilla (589 nm).","sw.naSet":"El brillo de la farola viene de 3p cayendo a 3s: pon n = 3, l = 1.","sw.pauli":"Dos electrones comparten un orbital solo si <b>giran</b> en sentidos opuestos (regla de Pauli), así que 3 nunca caben.","sw.try":"Pruébalo: sube n y mira cómo crece la fila de cajitas de orbitales.",
  "name":"Números cuánticos y orbitales",
  "fsub":"n = 1, 2, 3 … (capa) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ o −½; una capa tiene n² orbitales y 2n² electrones",
  "idea":"Cuatro números cuánticos dan a cada electrón su dirección en el átomo: n es la capa (tamaño y energía), l el subnivel (forma: s, p, d, f), m la orientación del orbital y s el espín. Un orbital admite como máximo dos electrones con espines opuestos, así que dos electrones de un átomo nunca comparten los cuatro números (principio de exclusión de Pauli).",
  "p.n":"número cuántico principal n","p.l":"número cuántico azimutal l","p.m":"número cuántico magnético m",
  "ex.hyd":"🔭 Líneas del espectro del hidrógeno","ex.na":"💡 El electrón de una farola de sodio","ex.shape":"📐 Formas de los orbitales s, p y d","ex.he":"🎈 La regla de Pauli en un globo de helio",
  "v.sub":"orbital","v.o":"orbitales del subnivel","v.e":"electrones del subnivel","v.no":"orbitales de la capa (n²)","v.ne":"electrones de la capa (2n²)","v.nodes":"nodos (angulares, radiales)","v.E":"nivel de energía (hidrógeno)","v.lam":"luz al caer el electrón",
  "w.none":"ninguna: nivel más bajo","reg.uv":"ultravioleta","reg.vis":"luz visible","reg.ir":"infrarrojo",
  "fix":"l vale como mucho n − 1 y m solo −l … +l, así que la pizarra usa l = {l}, m = {m}.",
  "t1":"n = {n}, l = {l}, m = {m}: un electrón en un orbital {sub}. El subnivel {sub} tiene 2l + 1 = {o} orbitales y admite hasta {e} electrones.",
  "t2":"La capa n = {n} tiene n² = {no} orbitales y admite 2n² = {ne} electrones. Un orbital {sub} tiene {an} nodo(s) angular(es) y {rn} nodo(s) radial(es).",
  "t3":"Pregunta: ¿por qué no existe el orbital 2d? (l llega solo hasta n − 1, así que la capa 2 tiene solo s y p.) ¿Y por qué tres electrones nunca comparten un orbital?",
  "t4.hyd":"El electrón del hidrógeno cae de n = {n} a n = {lo} y emite luz de {lam} nm ({reg}). Las caídas a n = 2 dan las líneas visibles de Balmer; 3 → 2 es la línea roja de 656 nm.",
  "t4.hyd0":"En n = 1 el electrón del hidrógeno está en su nivel más bajo: no puede caer y no emite luz. Sube n para ver las líneas del espectro.",
  "t4.na":"En una farola de sodio la descarga eléctrica sube el electrón externo de 3s a 3p. Al volver de 3p a 3s emite la luz amarilla de 589 nm.",
  "t4.shape":"Los orbitales s son esferas, los p son halteras a lo largo de x, y o z, y cuatro de los cinco d parecen tréboles de cuatro hojas. La forma indica dónde es más probable hallar el electrón, no una trayectoria.",
  "t4.he":"El helio tiene dos electrones, ambos en 1s: n = 1, l = 0, m = 0. Pueden compartir el orbital solo porque sus espines son distintos: s = +½ y s = −½ (principio de exclusión de Pauli).",
  "c.box":"casillas de la capa n = {n}","c.tot":"{no} orbitales · {ne} e⁻","c.orb":"orbital","c.lev":"niveles del hidrógeno",
  "c.x.hyd":"tubo de hidrógeno","c.x.na":"farola de sodio","c.x.shape":"modelos de orbitales","c.x.he":"globo de helio",
  "k.n":"principal: capa","k.l":"azimutal: forma","k.m":"magnético: dirección","k.s":"espín",
  "q1":"En la pizarra: n = {n}, l = {l}, m = {m}. Nombra el orbital. ¿Cuántos orbitales y electrones hay en este subnivel y en toda la capa?",
  "s1a":"l = {l} → subnivel {L}, así que el orbital es {sub}",
  "s1b":"subnivel: 2l + 1 = {o} orbitales, hasta {e} electrones",
  "s1c":"capa: n² = {no} orbitales, 2n² = {ne} electrones",
  "a1":"{sub}: {o} orbitales, {e} e⁻ · capa: {no} orbitales, {ne} e⁻",
  "q2":"Da n y l de un orbital {sub} y escribe los valores permitidos de m. ¿Cuántos orbitales {sub} hay?",
  "s2a":"n = {n}; la letra {L} significa l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} orbitales",
  "q3":"¿Cuántos electrones de un átomo pueden tener n = {n} y s = +½?",
  "s3a":"la capa n = {n} tiene n² = {no} orbitales",
  "s3b":"cada orbital tiene un solo electrón con s = +½",
  "a3":"{no} electrones",
  "q4":"Un electrón del hidrógeno cae de n = {a} a n = {b}. Halla la longitud de onda de la luz emitida (R = 1.097 × 10⁷ m⁻¹).",
  "a4":"λ ≈ {lam} nm ({reg})"
 },
 hi:{
   "sw.shp0":"एक गेंद","sw.shp1":"एक डम्बल","sw.shp2a":"छल्ले वाला डम्बल","sw.shp2b":"चार पत्ती वाला तिपतिया","sw.shp3":"कई पालियों वाली आकृति","sw.hyd":"हाइड्रोजन की नली तब चमकती है जब उसका इलेक्ट्रॉन स्तरों के बीच कूदता है।","sw.na":"सोडियम की स्ट्रीट लैंप पीली चमकती है जब उसका बाहरी इलेक्ट्रॉन स्तरों के बीच कूदता है।","sw.shape":"मॉडल उन \"बादलों\" की आकृतियाँ दिखाते हैं जहाँ इलेक्ट्रॉन के मिलने की संभावना होती है।","sw.he":"हीलियम परमाणु में दो इलेक्ट्रॉन एक ही कक्षक बाँटते हैं।","sw.here":"यहाँ n = {n}, l = {l}, m = {m}।","sw.idea":"हर इलेक्ट्रॉन का एक <b>पता</b> होता है, जैसे मंज़िल और कमरा: n = कोश (बड़ा मतलब और दूर), l = आकृति (0 s, 1 p, 2 d, 3 f), m = आकृति किस ओर इशारा करती है।","sw.fixed":"l अधिकतम n − 1 हो सकता है और m केवल −l से +l तक, इसलिए l = {l0}, m = {m0} असंभव है: बोर्ड l = {l}, m = {m} लेता है।","sw.orbN":"तो यह एक <b>{sub}</b> कक्षक है ({shp})। {sub} समूह में 2 × {l} + 1 = {o} कक्षक हैं; हर एक में 2 इलेक्ट्रॉन आते हैं।","sw.orb1":"तो यह एक <b>{sub}</b> कक्षक है ({shp})। {sub} समूह में 2 × {l} + 1 = {o} कक्षक है; उसमें 2 इलेक्ट्रॉन आते हैं।","sw.shellN":"कोश {n} में {n} × {n} = {no} कक्षक हैं: <b>{ne}</b> इलेक्ट्रॉनों की जगह।","sw.shell1":"कोश {n} में {n} × {n} = {no} कक्षक है: <b>{ne}</b> इलेक्ट्रॉनों की जगह।","sw.fall":"स्तर {n} से {lo} पर गिरते हुए इलेक्ट्रॉन {lam} nm (नैनोमीटर: रंग तय करता है) का प्रकाश देता है: {reg}।","sw.bottom":"स्तर 1 पर इलेक्ट्रॉन पहले से सबसे नीचे है: वह गिर नहीं सकता, इसलिए कोई प्रकाश नहीं।","sw.na3p":"3p से वापस 3s पर गिरते हुए वह पीला प्रकाश (589 nm) देता है।","sw.naSet":"लैंप की चमक 3p से 3s पर गिरने से आती है: n = 3, l = 1 रखो।","sw.pauli":"दो इलेक्ट्रॉन एक कक्षक तभी बाँटते हैं जब वे उलटी दिशा में <b>चक्रण</b> करें (पाउली का नियम), इसलिए 3 कभी नहीं समाते।","sw.try":"करके देखो: n बढ़ाओ और कक्षकों के डिब्बों की पंक्ति बढ़ती देखो।",
  "name":"क्वांटम संख्याएँ और कक्षक",
  "fsub":"n = 1, 2, 3 … (कोश) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ या −½; एक कोश में n² कक्षक और 2n² इलेक्ट्रॉन",
  "idea":"चार क्वांटम संख्याएँ परमाणु में हर इलेक्ट्रॉन का पता बताती हैं: n कोश (आकार और ऊर्जा), l उपकोश (आकृति: s, p, d, f), m कक्षक का अभिविन्यास और s चक्रण। एक कक्षक में अधिकतम दो इलेक्ट्रॉन विपरीत चक्रण के साथ रहते हैं, इसलिए किसी परमाणु के दो इलेक्ट्रॉनों की चारों संख्याएँ एक जैसी नहीं हो सकतीं (पाउली अपवर्जन नियम)।",
  "p.n":"मुख्य क्वांटम संख्या n","p.l":"दिगंशी क्वांटम संख्या l","p.m":"चुंबकीय क्वांटम संख्या m",
  "ex.hyd":"🔭 हाइड्रोजन स्पेक्ट्रम की रेखाएँ","ex.na":"💡 सोडियम स्ट्रीट लैंप का इलेक्ट्रॉन","ex.shape":"📐 s, p और d कक्षकों की आकृतियाँ","ex.he":"🎈 हीलियम गुब्बारे में पाउली नियम",
  "v.sub":"कक्षक","v.o":"उपकोश में कक्षक","v.e":"उपकोश में इलेक्ट्रॉन","v.no":"कोश में कक्षक (n²)","v.ne":"कोश में इलेक्ट्रॉन (2n²)","v.nodes":"नोड (कोणीय, त्रिज्य)","v.E":"ऊर्जा स्तर (हाइड्रोजन)","v.lam":"इलेक्ट्रॉन गिरने पर प्रकाश",
  "w.none":"कोई नहीं: सबसे निचला स्तर","reg.uv":"पराबैंगनी","reg.vis":"दृश्य","reg.ir":"अवरक्त",
  "fix":"l अधिकतम n − 1 हो सकता है और m केवल −l … +l, इसलिए बोर्ड l = {l}, m = {m} लेता है।",
  "t1":"n = {n}, l = {l}, m = {m}: इलेक्ट्रॉन {sub} कक्षक में है। {sub} उपकोश में 2l + 1 = {o} कक्षक हैं और अधिकतम {e} इलेक्ट्रॉन आते हैं।",
  "t2":"कोश n = {n} में n² = {no} कक्षक हैं और 2n² = {ne} इलेक्ट्रॉन आते हैं। {sub} कक्षक में {an} कोणीय नोड और {rn} त्रिज्य नोड हैं।",
  "t3":"पूछिए: 2d कक्षक क्यों नहीं होता? (l केवल n − 1 तक जाता है, इसलिए कोश 2 में केवल s और p हैं।) और एक कक्षक में तीन इलेक्ट्रॉन कभी क्यों नहीं रह सकते?",
  "t4.hyd":"हाइड्रोजन का इलेक्ट्रॉन n = {n} से n = {lo} पर गिरता है और {lam} nm का प्रकाश ({reg}) देता है। n = 2 पर गिरने से दृश्य बामर रेखाएँ बनती हैं; 3 → 2 से 656 nm की लाल रेखा।",
  "t4.hyd0":"n = 1 पर हाइड्रोजन का इलेक्ट्रॉन सबसे निचले स्तर पर है: यह गिर नहीं सकता, इसलिए कोई प्रकाश नहीं निकलता। स्पेक्ट्रम रेखाएँ देखने के लिए n बढ़ाइए।",
  "t4.na":"सोडियम स्ट्रीट लैंप में विद्युत विसर्जन बाहरी इलेक्ट्रॉन को 3s से 3p पर उठाता है। 3p से 3s पर लौटते समय यह 589 nm का पीला प्रकाश देता है।",
  "t4.shape":"s कक्षक गोलाकार होते हैं, p कक्षक x, y या z अक्ष पर डम्बल जैसे, और पाँच में से चार d कक्षक चार पत्ती वाले तिपतिया जैसे दिखते हैं। आकृति बताती है कि इलेक्ट्रॉन कहाँ सबसे अधिक मिलेगा, यह कोई मार्ग नहीं है।",
  "t4.he":"हीलियम के दोनों इलेक्ट्रॉन 1s में हैं: n = 1, l = 0, m = 0। वे एक कक्षक में तभी रह पाते हैं जब उनके चक्रण अलग हों: s = +½ और s = −½ (पाउली अपवर्जन नियम)।",
  "c.box":"कोश n = {n} के कक्षक खाने","c.tot":"{no} कक्षक · {ne} e⁻","c.orb":"कक्षक","c.lev":"हाइड्रोजन के ऊर्जा स्तर",
  "c.x.hyd":"हाइड्रोजन नली","c.x.na":"सोडियम लैंप","c.x.shape":"कक्षक मॉडल","c.x.he":"हीलियम गुब्बारा",
  "k.n":"मुख्य: कोश","k.l":"दिगंशी: आकृति","k.m":"चुंबकीय: दिशा","k.s":"चक्रण",
  "q1":"बोर्ड पर: n = {n}, l = {l}, m = {m}। कक्षक का नाम बताइए। इस उपकोश में और पूरे कोश में कितने कक्षक और इलेक्ट्रॉन हैं?",
  "s1a":"l = {l} → {L} उपकोश, इसलिए कक्षक {sub} है",
  "s1b":"उपकोश: 2l + 1 = {o} कक्षक, अधिकतम {e} इलेक्ट्रॉन",
  "s1c":"कोश: n² = {no} कक्षक, 2n² = {ne} इलेक्ट्रॉन",
  "a1":"{sub}: {o} कक्षक, {e} e⁻ · कोश: {no} कक्षक, {ne} e⁻",
  "q2":"{sub} कक्षक के लिए n और l बताइए और m के संभव मान लिखिए। कितने {sub} कक्षक हैं?",
  "s2a":"n = {n}; अक्षर {L} का अर्थ है l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} कक्षक",
  "q3":"एक परमाणु में कितने इलेक्ट्रॉनों के लिए n = {n} और s = +½ हो सकता है?",
  "s3a":"कोश n = {n} में n² = {no} कक्षक हैं",
  "s3b":"हर कक्षक में s = +½ वाला केवल एक इलेक्ट्रॉन होता है",
  "a3":"{no} इलेक्ट्रॉन",
  "q4":"हाइड्रोजन का एक इलेक्ट्रॉन n = {a} से n = {b} पर गिरता है। निकले प्रकाश की तरंगदैर्ध्य ज्ञात कीजिए (R = 1.097 × 10⁷ m⁻¹)।",
  "a4":"λ ≈ {lam} nm ({reg})"
 },
 te:{
   "sw.shp0":"ఒక బంతి","sw.shp1":"ఒక డంబెల్","sw.shp2a":"ఉంగరం ఉన్న డంబెల్","sw.shp2b":"నాలుగు ఆకుల క్లోవర్","sw.shp3":"ఎన్నో తమ్మెల ఆకారం","sw.hyd":"హైడ్రోజన్ గొట్టం దాని ఎలక్ట్రాన్ స్థాయిల మధ్య దూకినప్పుడు వెలుగుతుంది.","sw.na":"సోడియం వీధి దీపం దాని బయటి ఎలక్ట్రాన్ స్థాయిల మధ్య దూకినప్పుడు పసుపు రంగులో వెలుగుతుంది.","sw.shape":"ఎలక్ట్రాన్ ఉండే అవకాశం ఉన్న \"మేఘాల\" ఆకారాలను నమూనాలు చూపిస్తాయి.","sw.he":"హీలియం పరమాణువులో రెండు ఎలక్ట్రాన్లు ఒకే ఆర్బిటాల్‌ను పంచుకుంటాయి.","sw.here":"ఇక్కడ n = {n}, l = {l}, m = {m}.","sw.idea":"ప్రతి ఎలక్ట్రాన్‌కు అంతస్తు, గది లాగా ఒక <b>చిరునామా</b> ఉంటుంది: n = కక్ష్య (పెద్దది అంటే మరింత దూరం), l = ఆకారం (0 s, 1 p, 2 d, 3 f), m = ఆకారం ఏ వైపు చూపుతుందో.","sw.fixed":"l గరిష్ఠంగా n − 1, m కేవలం −l నుంచి +l వరకు, కాబట్టి l = {l0}, m = {m0} అసాధ్యం: బోర్డు l = {l}, m = {m} వాడుతుంది.","sw.orbN":"కాబట్టి ఇది <b>{sub}</b> ఆర్బిటాల్ ({shp}). {sub} సమూహంలో 2 × {l} + 1 = {o} ఆర్బిటాళ్లు; ఒక్కోదానిలో 2 ఎలక్ట్రాన్లు.","sw.orb1":"కాబట్టి ఇది <b>{sub}</b> ఆర్బిటాల్ ({shp}). {sub} సమూహంలో 2 × {l} + 1 = {o} ఆర్బిటాల్; దానిలో 2 ఎలక్ట్రాన్లు.","sw.shellN":"కక్ష్య {n} లో {n} × {n} = {no} ఆర్బిటాళ్లు: <b>{ne}</b> ఎలక్ట్రాన్లకు చోటు.","sw.shell1":"కక్ష్య {n} లో {n} × {n} = {no} ఆర్బిటాల్: <b>{ne}</b> ఎలక్ట్రాన్లకు చోటు.","sw.fall":"స్థాయి {n} నుంచి {lo} కి పడుతూ ఎలక్ట్రాన్ {lam} nm (నానోమీటర్లు: రంగును నిర్ణయిస్తుంది) కాంతిని ఇస్తుంది: {reg}.","sw.bottom":"స్థాయి 1 వద్ద ఎలక్ట్రాన్ ఇప్పటికే అడుగున ఉంది: అది పడలేదు, కాబట్టి కాంతి లేదు.","sw.na3p":"3p నుంచి తిరిగి 3s కి పడుతూ అది పసుపు కాంతిని (589 nm) ఇస్తుంది.","sw.naSet":"దీపం వెలుగు 3p నుంచి 3s కి పడడం వల్ల వస్తుంది: n = 3, l = 1 పెట్టు.","sw.pauli":"రెండు ఎలక్ట్రాన్లు వ్యతిరేక దిశల్లో <b>భ్రమిస్తేనే</b> ఒక ఆర్బిటాల్‌ను పంచుకుంటాయి (పౌలీ నియమం), కాబట్టి 3 ఎప్పుడూ పట్టవు.","sw.try":"ప్రయత్నించు: n పెంచు, ఆర్బిటాల్ పెట్టెల వరుస పెరగడం చూడు.",
  "name":"క్వాంటం సంఖ్యలు, ఆర్బిటాళ్లు",
  "fsub":"n = 1, 2, 3 … (కక్ష్య) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ లేదా −½; ఒక కక్ష్యలో n² ఆర్బిటాళ్లు, 2n² ఎలక్ట్రాన్లు",
  "idea":"నాలుగు క్వాంటం సంఖ్యలు పరమాణువులో ప్రతి ఎలక్ట్రాన్ చిరునామాను ఇస్తాయి: n కక్ష్య (పరిమాణం, శక్తి), l ఉపకక్ష్య (ఆకారం: s, p, d, f), m ఆర్బిటాల్ దిశ, s భ్రమణం. ఒక ఆర్బిటాల్‌లో వ్యతిరేక భ్రమణాలతో గరిష్ఠంగా రెండు ఎలక్ట్రాన్లు ఉంటాయి, కాబట్టి ఒక పరమాణువులో రెండు ఎలక్ట్రాన్లకు నాలుగు సంఖ్యలూ ఒకేలా ఉండవు (పౌలీ వర్జన సూత్రం).",
  "p.n":"ప్రధాన క్వాంటం సంఖ్య n","p.l":"ఎజిముతల్ క్వాంటం సంఖ్య l","p.m":"అయస్కాంత క్వాంటం సంఖ్య m",
  "ex.hyd":"🔭 హైడ్రోజన్ వర్ణపటంలో రేఖలు","ex.na":"💡 సోడియం వీధి దీపంలో ఎలక్ట్రాన్","ex.shape":"📐 s, p, d ఆర్బిటాళ్ల ఆకారాలు","ex.he":"🎈 హీలియం బెలూన్‌లో పౌలీ నియమం",
  "v.sub":"ఆర్బిటాల్","v.o":"ఉపకక్ష్యలో ఆర్బిటాళ్లు","v.e":"ఉపకక్ష్యలో ఎలక్ట్రాన్లు","v.no":"కక్ష్యలో ఆర్బిటాళ్లు (n²)","v.ne":"కక్ష్యలో ఎలక్ట్రాన్లు (2n²)","v.nodes":"నోడ్‌లు (కోణీయ, వ్యాసార్ధ)","v.E":"శక్తి స్థాయి (హైడ్రోజన్)","v.lam":"ఎలక్ట్రాన్ పడినప్పుడు కాంతి",
  "w.none":"లేదు: అతి తక్కువ స్థాయి","reg.uv":"అతినీలలోహిత","reg.vis":"దృశ్య","reg.ir":"పరారుణ",
  "fix":"l గరిష్ఠంగా n − 1, m కేవలం −l … +l, కాబట్టి బోర్డు l = {l}, m = {m} తీసుకుంటుంది.",
  "t1":"n = {n}, l = {l}, m = {m}: ఎలక్ట్రాన్ {sub} ఆర్బిటాల్‌లో ఉంది. {sub} ఉపకక్ష్యలో 2l + 1 = {o} ఆర్బిటాళ్లు, గరిష్ఠంగా {e} ఎలక్ట్రాన్లు.",
  "t2":"n = {n} కక్ష్యలో n² = {no} ఆర్బిటాళ్లు, 2n² = {ne} ఎలక్ట్రాన్లు. {sub} ఆర్బిటాల్‌కు {an} కోణీయ నోడ్‌లు, {rn} వ్యాసార్ధ నోడ్‌లు.",
  "t3":"అడగండి: 2d ఆర్బిటాల్ ఎందుకు లేదు? (l కేవలం n − 1 వరకే, కాబట్టి 2వ కక్ష్యలో s, p మాత్రమే.) ఒక ఆర్బిటాల్‌లో మూడు ఎలక్ట్రాన్లు ఎందుకు ఉండలేవు?",
  "t4.hyd":"హైడ్రోజన్ ఎలక్ట్రాన్ n = {n} నుంచి n = {lo} కి పడి {lam} nm కాంతిని ({reg}) ఇస్తుంది. n = 2 కి పడటం వల్ల దృశ్య బామర్ రేఖలు వస్తాయి; 3 → 2 అంటే 656 nm ఎరుపు రేఖ.",
  "t4.hyd0":"n = 1 వద్ద హైడ్రోజన్ ఎలక్ట్రాన్ అతి తక్కువ స్థాయిలో ఉంది: అది పడలేదు, కాంతి రాదు. వర్ణపట రేఖలు చూడటానికి n పెంచండి.",
  "t4.na":"సోడియం వీధి దీపంలో విద్యుత్ ఉత్సర్గం బయటి ఎలక్ట్రాన్‌ను 3s నుంచి 3p కి ఎత్తుతుంది. 3p నుంచి 3s కి తిరిగి పడినప్పుడు 589 nm పసుపు కాంతి వస్తుంది.",
  "t4.shape":"s ఆర్బిటాళ్లు గోళాలు, p ఆర్బిటాళ్లు x, y లేదా z దిశలో డంబెల్ ఆకారం, ఐదు d ఆర్బిటాళ్లలో నాలుగు నాలుగు ఆకుల ఆకారంలో ఉంటాయి. ఆకారం ఎలక్ట్రాన్ ఎక్కువగా ఉండే చోటును చూపుతుంది, అది ప్రయాణ మార్గం కాదు.",
  "t4.he":"హీలియంలో రెండు ఎలక్ట్రాన్లూ 1s లోనే: n = 1, l = 0, m = 0. వాటి భ్రమణాలు వేరు కాబట్టే ఒకే ఆర్బిటాల్‌లో ఉండగలవు: s = +½, s = −½ (పౌలీ వర్జన సూత్రం).",
  "c.box":"n = {n} కక్ష్య ఆర్బిటాల్ గడులు","c.tot":"{no} ఆర్బిటాళ్లు · {ne} e⁻","c.orb":"ఆర్బిటాల్","c.lev":"హైడ్రోజన్ శక్తి స్థాయిలు",
  "c.x.hyd":"హైడ్రోజన్ నాళం","c.x.na":"సోడియం దీపం","c.x.shape":"ఆర్బిటాల్ నమూనాలు","c.x.he":"హీలియం బెలూన్",
  "k.n":"ప్రధాన: కక్ష్య","k.l":"ఎజిముతల్: ఆకారం","k.m":"అయస్కాంత: దిశ","k.s":"భ్రమణం",
  "q1":"బోర్డుపై: n = {n}, l = {l}, m = {m}. ఆర్బిటాల్ పేరు చెప్పండి. ఈ ఉపకక్ష్యలో, మొత్తం కక్ష్యలో ఎన్ని ఆర్బిటాళ్లు, ఎలక్ట్రాన్లు ఉంటాయి?",
  "s1a":"l = {l} → {L} ఉపకక్ష్య, కాబట్టి ఆర్బిటాల్ {sub}",
  "s1b":"ఉపకక్ష్య: 2l + 1 = {o} ఆర్బిటాళ్లు, గరిష్ఠంగా {e} ఎలక్ట్రాన్లు",
  "s1c":"కక్ష్య: n² = {no} ఆర్బిటాళ్లు, 2n² = {ne} ఎలక్ట్రాన్లు",
  "a1":"{sub}: {o} ఆర్బిటాళ్లు, {e} e⁻ · కక్ష్య: {no} ఆర్బిటాళ్లు, {ne} e⁻",
  "q2":"{sub} ఆర్బిటాల్‌కు n, l ఇవ్వండి, m కి అనుమతించిన విలువలు రాయండి. ఎన్ని {sub} ఆర్బిటాళ్లు ఉంటాయి?",
  "s2a":"n = {n}; అక్షరం {L} అంటే l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} ఆర్బిటాళ్లు",
  "q3":"ఒక పరమాణువులో ఎన్ని ఎలక్ట్రాన్లకు n = {n}, s = +½ ఉండవచ్చు?",
  "s3a":"n = {n} కక్ష్యలో n² = {no} ఆర్బిటాళ్లు",
  "s3b":"ప్రతి ఆర్బిటాల్‌లో s = +½ గల ఎలక్ట్రాన్ ఒక్కటే",
  "a3":"{no} ఎలక్ట్రాన్లు",
  "q4":"హైడ్రోజన్ ఎలక్ట్రాన్ n = {a} నుంచి n = {b} కి పడుతుంది. విడుదలైన కాంతి తరంగదైర్ఘ్యం కనుగొనండి (R = 1.097 × 10⁷ m⁻¹).",
  "a4":"λ ≈ {lam} nm ({reg})"
 },
 ta:{
   "sw.shp0":"ஒரு பந்து","sw.shp1":"ஒரு டம்பெல்","sw.shp2a":"வளையத்துடன் ஒரு டம்பெல்","sw.shp2b":"நான்கு இலைக் க்ளோவர்","sw.shp3":"பல மடல்கள் கொண்ட வடிவம்","sw.hyd":"ஹைட்ரஜன் குழாய் அதன் எலக்ட்ரான் நிலைகளுக்கு இடையே தாவும்போது ஒளிர்கிறது.","sw.na":"சோடியம் தெருவிளக்கு அதன் வெளி எலக்ட்ரான் நிலைகளுக்கு இடையே தாவும்போது மஞ்சளாக ஒளிர்கிறது.","sw.shape":"எலக்ட்ரான் இருக்க வாய்ப்புள்ள \"மேகங்களின்\" வடிவங்களை மாதிரிகள் காட்டுகின்றன.","sw.he":"ஹீலியம் அணுவில் இரண்டு எலக்ட்ரான்கள் ஒரே ஆர்பிட்டாலைப் பகிர்கின்றன.","sw.here":"இங்கே n = {n}, l = {l}, m = {m}.","sw.idea":"ஒவ்வொரு எலக்ட்ரானுக்கும் மாடி, அறை போல ஒரு <b>முகவரி</b> உண்டு: n = கூடு (பெரியது என்றால் இன்னும் தொலைவு), l = வடிவம் (0 s, 1 p, 2 d, 3 f), m = வடிவம் எந்தப் பக்கம் காட்டுகிறது.","sw.fixed":"l அதிகபட்சம் n − 1, m −l முதல் +l வரை மட்டுமே, எனவே l = {l0}, m = {m0} இயலாது: பலகை l = {l}, m = {m} ஐப் பயன்படுத்துகிறது.","sw.orbN":"எனவே இது ஒரு <b>{sub}</b> ஆர்பிட்டால் ({shp}). {sub} குழுவில் 2 × {l} + 1 = {o} ஆர்பிட்டால்கள்; ஒவ்வொன்றிலும் 2 எலக்ட்ரான்கள்.","sw.orb1":"எனவே இது ஒரு <b>{sub}</b> ஆர்பிட்டால் ({shp}). {sub} குழுவில் 2 × {l} + 1 = {o} ஆர்பிட்டால்; அதில் 2 எலக்ட்ரான்கள்.","sw.shellN":"கூடு {n} இல் {n} × {n} = {no} ஆர்பிட்டால்கள்: <b>{ne}</b> எலக்ட்ரான்களுக்கு இடம்.","sw.shell1":"கூடு {n} இல் {n} × {n} = {no} ஆர்பிட்டால்: <b>{ne}</b> எலக்ட்ரான்களுக்கு இடம்.","sw.fall":"நிலை {n} இலிருந்து {lo} க்கு விழும்போது எலக்ட்ரான் {lam} nm (நானோமீட்டர்: நிறத்தைத் தீர்மானிக்கிறது) ஒளியைத் தருகிறது: {reg}.","sw.bottom":"நிலை 1 இல் எலக்ட்ரான் ஏற்கனவே அடியில் உள்ளது: அது விழ முடியாது, எனவே ஒளி இல்லை.","sw.na3p":"3p இலிருந்து மீண்டும் 3s க்கு விழும்போது அது மஞ்சள் ஒளியை (589 nm) தருகிறது.","sw.naSet":"விளக்கின் ஒளி 3p இலிருந்து 3s க்கு விழுவதால் வருகிறது: n = 3, l = 1 என வை.","sw.pauli":"இரண்டு எலக்ட்ரான்கள் எதிர்த் திசைகளில் <b>சுழன்றால்</b> மட்டுமே ஒரு ஆர்பிட்டாலைப் பகிரும் (பவுலி விதி), எனவே 3 ஒருபோதும் பொருந்தாது.","sw.try":"செய்து பார்: n ஐ உயர்த்தி, ஆர்பிட்டால் பெட்டிகளின் வரிசை வளர்வதைப் பார்.",
  "name":"குவாண்டம் எண்கள், ஆர்பிட்டால்கள்",
  "fsub":"n = 1, 2, 3 … (கூடு) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ அல்லது −½; ஒரு கூட்டில் n² ஆர்பிட்டால்கள், 2n² எலக்ட்ரான்கள்",
  "idea":"நான்கு குவாண்டம் எண்கள் அணுவில் ஒவ்வொரு எலக்ட்ரானின் முகவரியைத் தருகின்றன: n கூடு (அளவு, ஆற்றல்), l துணைக்கூடு (வடிவம்: s, p, d, f), m ஆர்பிட்டாலின் திசை, s சுழற்சி. ஒரு ஆர்பிட்டாலில் எதிர்ச் சுழற்சியுடன் அதிகபட்சம் இரண்டு எலக்ட்ரான்கள் இருக்கும்; எனவே ஒரு அணுவின் இரு எலக்ட்ரான்களுக்கு நான்கு எண்களும் ஒன்றாக இருக்காது (பவுலி தவிர்க்கைத் தத்துவம்).",
  "p.n":"முதன்மைக் குவாண்டம் எண் n","p.l":"துணைக் குவாண்டம் எண் l","p.m":"காந்தக் குவாண்டம் எண் m",
  "ex.hyd":"🔭 ஹைட்ரஜன் நிறமாலைக் கோடுகள்","ex.na":"💡 சோடியம் தெரு விளக்கின் எலக்ட்ரான்","ex.shape":"📐 s, p, d ஆர்பிட்டால்களின் வடிவங்கள்","ex.he":"🎈 ஹீலியம் பலூனில் பவுலி விதி",
  "v.sub":"ஆர்பிட்டால்","v.o":"துணைக்கூட்டில் ஆர்பிட்டால்கள்","v.e":"துணைக்கூட்டில் எலக்ட்ரான்கள்","v.no":"கூட்டில் ஆர்பிட்டால்கள் (n²)","v.ne":"கூட்டில் எலக்ட்ரான்கள் (2n²)","v.nodes":"கணுக்கள் (கோண, ஆர)","v.E":"ஆற்றல் மட்டம் (ஹைட்ரஜன்)","v.lam":"எலக்ட்ரான் விழும்போது ஒளி",
  "w.none":"இல்லை: மிகத் தாழ்ந்த மட்டம்","reg.uv":"புற ஊதா","reg.vis":"கட்புலனாகும்","reg.ir":"அகச்சிவப்பு",
  "fix":"l அதிகபட்சம் n − 1, m −l … +l மட்டுமே; எனவே பலகை l = {l}, m = {m} எடுக்கிறது.",
  "t1":"n = {n}, l = {l}, m = {m}: எலக்ட்ரான் {sub} ஆர்பிட்டாலில் உள்ளது. {sub} துணைக்கூட்டில் 2l + 1 = {o} ஆர்பிட்டால்கள், அதிகபட்சம் {e} எலக்ட்ரான்கள்.",
  "t2":"n = {n} கூட்டில் n² = {no} ஆர்பிட்டால்கள், 2n² = {ne} எலக்ட்ரான்கள். {sub} ஆர்பிட்டாலில் {an} கோணக் கணுக்கள், {rn} ஆரக் கணுக்கள்.",
  "t3":"கேளுங்கள்: 2d ஆர்பிட்டால் ஏன் இல்லை? (l என்பது n − 1 வரை மட்டுமே; எனவே 2 ஆம் கூட்டில் s, p மட்டும்.) ஒரு ஆர்பிட்டாலில் மூன்று எலக்ட்ரான்கள் ஏன் இருக்க முடியாது?",
  "t4.hyd":"ஹைட்ரஜன் எலக்ட்ரான் n = {n} இலிருந்து n = {lo} க்கு விழுந்து {lam} nm ஒளியை ({reg}) வெளியிடுகிறது. n = 2 க்கு விழுவதால் கட்புலனாகும் பால்மர் கோடுகள்; 3 → 2 என்பது 656 nm சிவப்புக் கோடு.",
  "t4.hyd0":"n = 1 இல் ஹைட்ரஜன் எலக்ட்ரான் மிகத் தாழ்ந்த மட்டத்தில் உள்ளது: அது விழ முடியாது, ஒளி வராது. நிறமாலைக் கோடுகளைக் காண n ஐ உயர்த்துங்கள்.",
  "t4.na":"சோடியம் தெரு விளக்கில் மின்னிறக்கம் வெளி எலக்ட்ரானை 3s இலிருந்து 3p க்கு உயர்த்துகிறது. 3p இலிருந்து 3s க்கு மீண்டும் விழும்போது 589 nm மஞ்சள் ஒளி வருகிறது.",
  "t4.shape":"s ஆர்பிட்டால்கள் கோளங்கள், p ஆர்பிட்டால்கள் x, y அல்லது z திசையில் டம்பெல் வடிவம், ஐந்து d ஆர்பிட்டால்களில் நான்கு நான்கு இலை வடிவம். வடிவம் எலக்ட்ரான் அதிகம் இருக்கும் இடத்தைக் காட்டுகிறது; அது பயணப் பாதை அல்ல.",
  "t4.he":"ஹீலியத்தின் இரு எலக்ட்ரான்களும் 1s இல்: n = 1, l = 0, m = 0. அவற்றின் சுழற்சி வேறுபடுவதால் மட்டுமே ஒரே ஆர்பிட்டாலில் இருக்க முடிகிறது: s = +½, s = −½ (பவுலி தவிர்க்கைத் தத்துவம்).",
  "c.box":"n = {n} கூட்டின் ஆர்பிட்டால் பெட்டிகள்","c.tot":"{no} ஆர்பிட்டால்கள் · {ne} e⁻","c.orb":"ஆர்பிட்டால்","c.lev":"ஹைட்ரஜன் ஆற்றல் மட்டங்கள்",
  "c.x.hyd":"ஹைட்ரஜன் குழாய்","c.x.na":"சோடியம் விளக்கு","c.x.shape":"ஆர்பிட்டால் மாதிரிகள்","c.x.he":"ஹீலியம் பலூன்",
  "k.n":"முதன்மை: கூடு","k.l":"துணை: வடிவம்","k.m":"காந்த: திசை","k.s":"சுழற்சி",
  "q1":"பலகையில்: n = {n}, l = {l}, m = {m}. ஆர்பிட்டாலின் பெயர் என்ன? இந்தத் துணைக்கூட்டிலும் முழுக் கூட்டிலும் எத்தனை ஆர்பிட்டால்கள், எலக்ட்ரான்கள்?",
  "s1a":"l = {l} → {L} துணைக்கூடு, எனவே ஆர்பிட்டால் {sub}",
  "s1b":"துணைக்கூடு: 2l + 1 = {o} ஆர்பிட்டால்கள், அதிகபட்சம் {e} எலக்ட்ரான்கள்",
  "s1c":"கூடு: n² = {no} ஆர்பிட்டால்கள், 2n² = {ne} எலக்ட்ரான்கள்",
  "a1":"{sub}: {o} ஆர்பிட்டால்கள், {e} e⁻ · கூடு: {no} ஆர்பிட்டால்கள், {ne} e⁻",
  "q2":"{sub} ஆர்பிட்டாலுக்கு n, l தருக; m இன் அனுமதிக்கப்பட்ட மதிப்புகளை எழுதுக. எத்தனை {sub} ஆர்பிட்டால்கள் உள்ளன?",
  "s2a":"n = {n}; எழுத்து {L} என்றால் l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} ஆர்பிட்டால்கள்",
  "q3":"ஒரு அணுவில் எத்தனை எலக்ட்ரான்களுக்கு n = {n}, s = +½ இருக்க முடியும்?",
  "s3a":"n = {n} கூட்டில் n² = {no} ஆர்பிட்டால்கள்",
  "s3b":"ஒவ்வொரு ஆர்பிட்டாலிலும் s = +½ உள்ள எலக்ட்ரான் ஒன்றே",
  "a3":"{no} எலக்ட்ரான்கள்",
  "q4":"ஹைட்ரஜன் எலக்ட்ரான் n = {a} இலிருந்து n = {b} க்கு விழுகிறது. வெளியாகும் ஒளியின் அலைநீளம் காண்க (R = 1.097 × 10⁷ m⁻¹).",
  "a4":"λ ≈ {lam} nm ({reg})"
 },
 kn:{
   "sw.shp0":"ಒಂದು ಚೆಂಡು","sw.shp1":"ಒಂದು ಡಂಬೆಲ್","sw.shp2a":"ಉಂಗುರವಿರುವ ಡಂಬೆಲ್","sw.shp2b":"ನಾಲ್ಕು ಎಲೆಯ ಕ್ಲೋವರ್","sw.shp3":"ಹಲವು ಹಾಲೆಗಳ ಆಕಾರ","sw.hyd":"ಹೈಡ್ರೋಜನ್ ಕೊಳವೆ ಅದರ ಇಲೆಕ್ಟ್ರಾನ್ ಮಟ್ಟಗಳ ನಡುವೆ ಜಿಗಿದಾಗ ಹೊಳೆಯುತ್ತದೆ.","sw.na":"ಸೋಡಿಯಂ ಬೀದಿದೀಪ ಅದರ ಹೊರಗಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಮಟ್ಟಗಳ ನಡುವೆ ಜಿಗಿದಾಗ ಹಳದಿಯಾಗಿ ಹೊಳೆಯುತ್ತದೆ.","sw.shape":"ಇಲೆಕ್ಟ್ರಾನ್ ಇರುವ ಸಾಧ್ಯತೆಯಿರುವ \"ಮೋಡಗಳ\" ಆಕಾರಗಳನ್ನು ಮಾದರಿಗಳು ತೋರಿಸುತ್ತವೆ.","sw.he":"ಹೀಲಿಯಂ ಪರಮಾಣುವಿನಲ್ಲಿ ಎರಡು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದೇ ಕಕ್ಷಕವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.","sw.here":"ಇಲ್ಲಿ n = {n}, l = {l}, m = {m}.","sw.idea":"ಪ್ರತಿ ಇಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಮಹಡಿ ಮತ್ತು ಕೋಣೆಯಂತೆ ಒಂದು <b>ವಿಳಾಸ</b> ಇದೆ: n = ಕವಚ (ದೊಡ್ಡದು ಎಂದರೆ ಇನ್ನೂ ದೂರ), l = ಆಕಾರ (0 s, 1 p, 2 d, 3 f), m = ಆಕಾರ ಯಾವ ಕಡೆ ತೋರಿಸುತ್ತದೆ.","sw.fixed":"l ಗರಿಷ್ಠ n − 1 ಆಗಬಹುದು ಮತ್ತು m ಕೇವಲ −l ನಿಂದ +l ವರೆಗೆ, ಆದ್ದರಿಂದ l = {l0}, m = {m0} ಅಸಾಧ್ಯ: ಫಲಕ l = {l}, m = {m} ಬಳಸುತ್ತದೆ.","sw.orbN":"ಆದ್ದರಿಂದ ಇದು <b>{sub}</b> ಕಕ್ಷಕ ({shp}). {sub} ಗುಂಪಿನಲ್ಲಿ 2 × {l} + 1 = {o} ಕಕ್ಷಕಗಳು; ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.orb1":"ಆದ್ದರಿಂದ ಇದು <b>{sub}</b> ಕಕ್ಷಕ ({shp}). {sub} ಗುಂಪಿನಲ್ಲಿ 2 × {l} + 1 = {o} ಕಕ್ಷಕ; ಅದರಲ್ಲಿ 2 ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.shellN":"ಕವಚ {n} ರಲ್ಲಿ {n} × {n} = {no} ಕಕ್ಷಕಗಳು: <b>{ne}</b> ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಜಾಗ.","sw.shell1":"ಕವಚ {n} ರಲ್ಲಿ {n} × {n} = {no} ಕಕ್ಷಕ: <b>{ne}</b> ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಜಾಗ.","sw.fall":"ಮಟ್ಟ {n} ರಿಂದ {lo} ಕ್ಕೆ ಬೀಳುವಾಗ ಇಲೆಕ್ಟ್ರಾನ್ {lam} nm (ನ್ಯಾನೊಮೀಟರ್: ಬಣ್ಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ) ಬೆಳಕನ್ನು ಕೊಡುತ್ತದೆ: {reg}.","sw.bottom":"ಮಟ್ಟ 1 ರಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ ಈಗಾಗಲೇ ತಳದಲ್ಲಿದೆ: ಅದು ಬೀಳಲಾರದು, ಆದ್ದರಿಂದ ಬೆಳಕು ಇಲ್ಲ.","sw.na3p":"3p ಯಿಂದ ಮತ್ತೆ 3s ಗೆ ಬೀಳುವಾಗ ಅದು ಹಳದಿ ಬೆಳಕನ್ನು (589 nm) ಕೊಡುತ್ತದೆ.","sw.naSet":"ದೀಪದ ಹೊಳಪು 3p ಯಿಂದ 3s ಗೆ ಬೀಳುವುದರಿಂದ ಬರುತ್ತದೆ: n = 3, l = 1 ಇಡು.","sw.pauli":"ಎರಡು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ <b>ಗಿರಕಿ</b> ಹೊಡೆದರೆ ಮಾತ್ರ ಒಂದು ಕಕ್ಷಕವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ (ಪೌಲಿ ನಿಯಮ), ಆದ್ದರಿಂದ 3 ಎಂದಿಗೂ ಹಿಡಿಸುವುದಿಲ್ಲ.","sw.try":"ಮಾಡಿ ನೋಡು: n ಹೆಚ್ಚಿಸು, ಕಕ್ಷಕ ಪೆಟ್ಟಿಗೆಗಳ ಸಾಲು ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಕಕ್ಷಕಗಳು",
  "fsub":"n = 1, 2, 3 … (ಕವಚ) · l = 0 … n − 1 (s, p, d, f) · m = −l … +l · s = +½ ಅಥವಾ −½; ಒಂದು ಕವಚದಲ್ಲಿ n² ಕಕ್ಷಕಗಳು, 2n² ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "idea":"ನಾಲ್ಕು ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆಗಳು ಪರಮಾಣುವಿನಲ್ಲಿ ಪ್ರತಿ ಇಲೆಕ್ಟ್ರಾನ್‌ನ ವಿಳಾಸ ನೀಡುತ್ತವೆ: n ಕವಚ (ಗಾತ್ರ, ಶಕ್ತಿ), l ಉಪಕವಚ (ಆಕಾರ: s, p, d, f), m ಕಕ್ಷಕದ ದಿಕ್ಕು, s ಗಿರಕಿ. ಒಂದು ಕಕ್ಷಕದಲ್ಲಿ ವಿರುದ್ಧ ಗಿರಕಿಯೊಂದಿಗೆ ಗರಿಷ್ಠ ಎರಡು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಇರುತ್ತವೆ; ಆದ್ದರಿಂದ ಒಂದು ಪರಮಾಣುವಿನ ಎರಡು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ನಾಲ್ಕೂ ಸಂಖ್ಯೆಗಳು ಒಂದೇ ಆಗಿರುವುದಿಲ್ಲ (ಪೌಲಿ ವರ್ಜನ ತತ್ವ).",
  "p.n":"ಪ್ರಧಾನ ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆ n","p.l":"ದಿಗಂಶೀಯ ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆ l","p.m":"ಕಾಂತೀಯ ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆ m",
  "ex.hyd":"🔭 ಹೈಡ್ರೋಜನ್ ರೋಹಿತದ ರೇಖೆಗಳು","ex.na":"💡 ಸೋಡಿಯಂ ಬೀದಿ ದೀಪದ ಇಲೆಕ್ಟ್ರಾನ್","ex.shape":"📐 s, p, d ಕಕ್ಷಕಗಳ ಆಕಾರಗಳು","ex.he":"🎈 ಹೀಲಿಯಂ ಬಲೂನಿನಲ್ಲಿ ಪೌಲಿ ನಿಯಮ",
  "v.sub":"ಕಕ್ಷಕ","v.o":"ಉಪಕವಚದ ಕಕ್ಷಕಗಳು","v.e":"ಉಪಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.no":"ಕವಚದ ಕಕ್ಷಕಗಳು (n²)","v.ne":"ಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು (2n²)","v.nodes":"ನೋಡ್‌ಗಳು (ಕೋನೀಯ, ತ್ರಿಜ್ಯೀಯ)","v.E":"ಶಕ್ತಿ ಮಟ್ಟ (ಹೈಡ್ರೋಜನ್)","v.lam":"ಇಲೆಕ್ಟ್ರಾನ್ ಬಿದ್ದಾಗ ಬೆಳಕು",
  "w.none":"ಇಲ್ಲ: ಅತಿ ಕೆಳಗಿನ ಮಟ್ಟ","reg.uv":"ನೇರಳಾತೀತ","reg.vis":"ಗೋಚರ","reg.ir":"ಅವಗೆಂಪು",
  "fix":"l ಗರಿಷ್ಠ n − 1, m ಕೇವಲ −l … +l; ಆದ್ದರಿಂದ ಬೋರ್ಡ್ l = {l}, m = {m} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t1":"n = {n}, l = {l}, m = {m}: ಇಲೆಕ್ಟ್ರಾನ್ {sub} ಕಕ್ಷಕದಲ್ಲಿದೆ. {sub} ಉಪಕವಚದಲ್ಲಿ 2l + 1 = {o} ಕಕ್ಷಕಗಳು, ಗರಿಷ್ಠ {e} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು.",
  "t2":"n = {n} ಕವಚದಲ್ಲಿ n² = {no} ಕಕ್ಷಕಗಳು, 2n² = {ne} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು. {sub} ಕಕ್ಷಕಕ್ಕೆ {an} ಕೋನೀಯ ನೋಡ್‌ಗಳು, {rn} ತ್ರಿಜ್ಯೀಯ ನೋಡ್‌ಗಳು.",
  "t3":"ಕೇಳಿ: 2d ಕಕ್ಷಕ ಏಕಿಲ್ಲ? (l ಕೇವಲ n − 1 ವರೆಗೆ; ಆದ್ದರಿಂದ 2ನೇ ಕವಚದಲ್ಲಿ s, p ಮಾತ್ರ.) ಒಂದು ಕಕ್ಷಕದಲ್ಲಿ ಮೂರು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಏಕೆ ಇರಲಾರವು?",
  "t4.hyd":"ಹೈಡ್ರೋಜನ್ ಇಲೆಕ್ಟ್ರಾನ್ n = {n} ಇಂದ n = {lo} ಗೆ ಬಿದ್ದು {lam} nm ಬೆಳಕನ್ನು ({reg}) ಹೊರಸೂಸುತ್ತದೆ. n = 2 ಗೆ ಬೀಳುವುದರಿಂದ ಗೋಚರ ಬಾಮರ್ ರೇಖೆಗಳು; 3 → 2 ಎಂದರೆ 656 nm ಕೆಂಪು ರೇಖೆ.",
  "t4.hyd0":"n = 1 ರಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಇಲೆಕ್ಟ್ರಾನ್ ಅತಿ ಕೆಳಗಿನ ಮಟ್ಟದಲ್ಲಿದೆ: ಅದು ಬೀಳಲಾರದು, ಬೆಳಕು ಬರುವುದಿಲ್ಲ. ರೋಹಿತ ರೇಖೆಗಳನ್ನು ನೋಡಲು n ಹೆಚ್ಚಿಸಿ.",
  "t4.na":"ಸೋಡಿಯಂ ಬೀದಿ ದೀಪದಲ್ಲಿ ವಿದ್ಯುತ್ ವಿಸರ್ಜನೆ ಹೊರಗಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು 3s ಇಂದ 3p ಗೆ ಏರಿಸುತ್ತದೆ. 3p ಇಂದ 3s ಗೆ ಮರಳಿ ಬಿದ್ದಾಗ 589 nm ಹಳದಿ ಬೆಳಕು ಬರುತ್ತದೆ.",
  "t4.shape":"s ಕಕ್ಷಕಗಳು ಗೋಳಗಳು, p ಕಕ್ಷಕಗಳು x, y ಅಥವಾ z ದಿಕ್ಕಿನಲ್ಲಿ ಡಂಬೆಲ್ ಆಕಾರ, ಐದು d ಕಕ್ಷಕಗಳಲ್ಲಿ ನಾಲ್ಕು ನಾಲ್ಕು ಎಲೆಯ ಆಕಾರ. ಆಕಾರವು ಇಲೆಕ್ಟ್ರಾನ್ ಹೆಚ್ಚಾಗಿ ಇರುವ ಜಾಗವನ್ನು ತೋರಿಸುತ್ತದೆ; ಅದು ಚಲನೆಯ ದಾರಿಯಲ್ಲ.",
  "t4.he":"ಹೀಲಿಯಂನ ಎರಡೂ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು 1s ನಲ್ಲಿವೆ: n = 1, l = 0, m = 0. ಅವುಗಳ ಗಿರಕಿ ಬೇರೆಯಾಗಿರುವುದರಿಂದ ಮಾತ್ರ ಒಂದೇ ಕಕ್ಷಕದಲ್ಲಿ ಇರಬಲ್ಲವು: s = +½, s = −½ (ಪೌಲಿ ವರ್ಜನ ತತ್ವ).",
  "c.box":"n = {n} ಕವಚದ ಕಕ್ಷಕ ಪೆಟ್ಟಿಗೆಗಳು","c.tot":"{no} ಕಕ್ಷಕಗಳು · {ne} e⁻","c.orb":"ಕಕ್ಷಕ","c.lev":"ಹೈಡ್ರೋಜನ್ ಶಕ್ತಿ ಮಟ್ಟಗಳು",
  "c.x.hyd":"ಹೈಡ್ರೋಜನ್ ನಳಿಗೆ","c.x.na":"ಸೋಡಿಯಂ ದೀಪ","c.x.shape":"ಕಕ್ಷಕ ಮಾದರಿಗಳು","c.x.he":"ಹೀಲಿಯಂ ಬಲೂನು",
  "k.n":"ಪ್ರಧಾನ: ಕವಚ","k.l":"ದಿಗಂಶೀಯ: ಆಕಾರ","k.m":"ಕಾಂತೀಯ: ದಿಕ್ಕು","k.s":"ಗಿರಕಿ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: n = {n}, l = {l}, m = {m}. ಕಕ್ಷಕದ ಹೆಸರು ಹೇಳಿ. ಈ ಉಪಕವಚದಲ್ಲಿ ಮತ್ತು ಇಡೀ ಕವಚದಲ್ಲಿ ಎಷ್ಟು ಕಕ್ಷಕಗಳು, ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು?",
  "s1a":"l = {l} → {L} ಉಪಕವಚ, ಆದ್ದರಿಂದ ಕಕ್ಷಕ {sub}",
  "s1b":"ಉಪಕವಚ: 2l + 1 = {o} ಕಕ್ಷಕಗಳು, ಗರಿಷ್ಠ {e} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "s1c":"ಕವಚ: n² = {no} ಕಕ್ಷಕಗಳು, 2n² = {ne} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "a1":"{sub}: {o} ಕಕ್ಷಕಗಳು, {e} e⁻ · ಕವಚ: {no} ಕಕ್ಷಕಗಳು, {ne} e⁻",
  "q2":"{sub} ಕಕ್ಷಕಕ್ಕೆ n ಮತ್ತು l ನೀಡಿ, m ನ ಅನುಮತಿತ ಬೆಲೆಗಳನ್ನು ಬರೆಯಿರಿ. ಎಷ್ಟು {sub} ಕಕ್ಷಕಗಳಿವೆ?",
  "s2a":"n = {n}; ಅಕ್ಷರ {L} ಎಂದರೆ l = {l}",
  "s2b":"m = −l … +l: {ms}",
  "a2":"n = {n}, l = {l}, m = {ms} → {o} ಕಕ್ಷಕಗಳು",
  "q3":"ಒಂದು ಪರಮಾಣುವಿನಲ್ಲಿ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ n = {n}, s = +½ ಇರಬಹುದು?",
  "s3a":"n = {n} ಕವಚದಲ್ಲಿ n² = {no} ಕಕ್ಷಕಗಳು",
  "s3b":"ಪ್ರತಿ ಕಕ್ಷಕದಲ್ಲಿ s = +½ ಇರುವ ಇಲೆಕ್ಟ್ರಾನ್ ಒಂದೇ",
  "a3":"{no} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "q4":"ಹೈಡ್ರೋಜನ್ ಇಲೆಕ್ಟ್ರಾನ್ n = {a} ಇಂದ n = {b} ಗೆ ಬೀಳುತ್ತದೆ. ಹೊರಬರುವ ಬೆಳಕಿನ ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ (R = 1.097 × 10⁷ m⁻¹).",
  "a4":"λ ≈ {lam} nm ({reg})"
 }
},
kw:{
  en:{law:["quantum number","principal quantum","azimuthal","magnetic quantum","spin quantum","orbital shape","shapes of orbitals","shape of orbital","pauli exclusion","hydrogen spectrum","balmer","lyman","rydberg"],
    ex:{hyd:["hydrogen spectrum","hydrogen line","spectrum of hydrogen","balmer","discharge tube","hydrogen"],na:["sodium lamp","sodium street","street lamp","streetlight","sodium"],shape:["shapes of","orbital shape","dumbbell","clover","3d orbital","4f orbital","p orbital","d orbital"],he:["helium","balloon","opposite spin","pauli"]},
    param:{},qn:["quantum number","azimuthal","balmer","rydberg"]},
  es:{law:["número cuántico","números cuánticos","azimutal","espín","forma de los orbitales","exclusión de pauli","espectro del hidrógeno","balmer","rydberg"],
    ex:{hyd:["espectro del hidrógeno","hidrógeno","tubo de descarga","balmer"],na:["lámpara de sodio","farola","sodio"],shape:["formas de los orbitales","forma de los orbitales","haltera","trébol"],he:["helio","globo","espines opuestos","pauli"]},
    param:{},qn:["número cuántico","números cuánticos","azimutal","formas de los orbitales"]},
  hi:{law:["क्वांटम संख्या","मुख्य क्वांटम","दिगंशी","चुंबकीय क्वांटम","चक्रण क्वांटम","कक्षकों की आकृति","पाउली अपवर्जन","हाइड्रोजन स्पेक्ट्रम","बामर"],
    ex:{hyd:["हाइड्रोजन स्पेक्ट्रम","हाइड्रोजन","बामर"],na:["सोडियम लैंप","स्ट्रीट लैंप","सोडियम"],shape:["कक्षकों की आकृति","आकृतियाँ","डम्बल"],he:["हीलियम","गुब्बारा","विपरीत चक्रण","पाउली"]},
    param:{n:["मुख्य क्वांटम"],l:["दिगंशी"],m:["चुंबकीय क्वांटम"]},qn:["क्वांटम संख्या","कक्षकों की आकृति","कक्षक की आकृति","दिगंशी","पाउली अपवर्जन","हाइड्रोजन स्पेक्ट्रम"]},
  te:{law:["క్వాంటం సంఖ్య","ప్రధాన క్వాంటం","ఎజిముతల్","అయస్కాంత క్వాంటం","ఆర్బిటాళ్ల ఆకార","పౌలీ వర్జన","హైడ్రోజన్ వర్ణపట","బామర్"],
    ex:{hyd:["హైడ్రోజన్ వర్ణపట","హైడ్రోజన్","బామర్"],na:["సోడియం దీప","వీధి దీప","సోడియం"],shape:["ఆకారాలు","ఆర్బిటాళ్ల ఆకార","డంబెల్"],he:["హీలియం","బెలూన్","వ్యతిరేక భ్రమణ","పౌలీ"]},
    param:{n:["ప్రధాన క్వాంటం"],l:["ఎజిముతల్"],m:["అయస్కాంత క్వాంటం"]},qn:["క్వాంటం సంఖ్య","ఆర్బిటాళ్ల ఆకార","ఆర్బిటాల్ ఆకార","ఎజిముతల్","పౌలీ వర్జన","హైడ్రోజన్ వర్ణపట"]},
  ta:{law:["குவாண்டம் எண்","முதன்மைக் குவாண்டம்","துணைக் குவாண்டம்","காந்தக் குவாண்டம்","ஆர்பிட்டால் வடிவ","பவுலி தவிர்க்கை","ஹைட்ரஜன் நிறமாலை","பால்மர்"],
    ex:{hyd:["ஹைட்ரஜன் நிறமாலை","ஹைட்ரஜன்","பால்மர்"],na:["சோடியம் விளக்கு","தெரு விளக்கு","சோடியம்"],shape:["வடிவங்கள்","ஆர்பிட்டால் வடிவ","டம்பெல்"],he:["ஹீலிய","பலூன்","எதிர்ச் சுழற்சி","பவுலி"]},
    param:{n:["முதன்மைக் குவாண்டம்"],l:["துணைக் குவாண்டம்"],m:["காந்தக் குவாண்டம்"]},qn:["குவாண்டம் எண்","ஆர்பிட்டால் வடிவ","ஆர்பிட்டால்களின் வடிவ","பவுலி தவிர்க்கை","ஹைட்ரஜன் நிறமாலை"]},
  kn:{law:["ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆ","ಪ್ರಧಾನ ಕ್ವಾಂಟಮ್","ದಿಗಂಶೀಯ","ಕಾಂತೀಯ ಕ್ವಾಂಟಮ್","ಕಕ್ಷಕಗಳ ಆಕಾರ","ಪೌಲಿ ವರ್ಜನ","ಹೈಡ್ರೋಜನ್ ರೋಹಿತ","ಬಾಮರ್"],
    ex:{hyd:["ಹೈಡ್ರೋಜನ್ ರೋಹಿತ","ಹೈಡ್ರೋಜನ್","ಬಾಮರ್"],na:["ಸೋಡಿಯಂ ಬೀದಿ","ಬೀದಿ ದೀಪ","ಸೋಡಿಯಂ"],shape:["ಕಕ್ಷಕಗಳ ಆಕಾರ","ಆಕಾರಗಳು","ಡಂಬೆಲ್"],he:["ಹೀಲಿಯಂ","ಬಲೂನ","ವಿರುದ್ಧ ಗಿರಕಿ","ಪೌಲಿ"]},
    param:{n:["ಪ್ರಧಾನ ಕ್ವಾಂಟಮ್"],l:["ದಿಗಂಶೀಯ"],m:["ಕಾಂತೀಯ ಕ್ವಾಂಟಮ್"]},qn:["ಕ್ವಾಂಟಮ್ ಸಂಖ್ಯೆ","ಕಕ್ಷಕಗಳ ಆಕಾರ","ಕಕ್ಷಕದ ಆಕಾರ","ದಿಗಂಶೀಯ","ಪೌಲಿ ವರ್ಜನ","ಹೈಡ್ರೋಜನ್ ರೋಹಿತ"]}
}
});
})(window.TB);
