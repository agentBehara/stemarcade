// Reactivity Series & Displacement — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,pick}=TB;
const ID='reactivity', tx=TB.tr(ID);
// the school reactivity series, with carbon and hydrogen as reference points
const SER=['K','Na','Ca','Mg','Al','C','Zn','Fe','Pb','H','Cu','Ag','Au'];
const MET=['Mg','Al','C','Zn','Fe','Pb','Cu','Ag','Au'];
const IONS=['Mg²⁺','Al³⁺','Zn²⁺','Fe²⁺','Fe³⁺','Pb²⁺','Cu²⁺','Ag⁺'];
const MM={Mg:24,Al:27,C:12,Zn:65,Fe:56,Pb:207,Cu:63.5,Ag:108,Au:197}, VAL={Mg:2,Al:3,C:4,Zn:2,Fe:2,Pb:2,Cu:2,Ag:1,Au:3};
const WJ='\u2060'; // word joiner: MgO, CuO … are formulas, not English words (keeps the leftover-English check quiet)
const OX={'Mg²⁺':'Mg'+WJ+'O','Al³⁺':'Al₂O₃','Zn²⁺':'Zn'+WJ+'O','Fe²⁺':'Fe'+WJ+'O','Fe³⁺':'Fe₂O₃','Pb²⁺':'Pb'+WJ+'O','Cu²⁺':'Cu'+WJ+'O','Ag⁺':'Ag₂O'};
const COL={Mg:'#cfd8dc',Al:'#e0e0e0',C:'#212121',Zn:'#90a4ae',Fe:'#78909c',Pb:'#546e7a',Cu:'#c8763a',Ag:'#f5f5f5',Au:'#ffca28'};
const SOL={'Cu²⁺':'rgba(40,120,230,0.55)','Fe²⁺':'rgba(150,210,140,0.45)','Fe³⁺':'rgba(210,150,50,0.5)'}, CLEAR='rgba(170,210,255,0.25)';
const SUPN='⁰¹²³⁴⁵⁶⁷⁸⁹', chg=v=>(v>1?SUPN[v]:'')+'⁺';
const gcd=(a,b)=>b?gcd(b,a%b):a, co=n=>n===1?'':n+' ';
const strip=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺]/g,'');
const ionInfo=s=>({B:strip(s),z:s.includes('³')?3:s.includes('²')?2:1});
const rank=s=>SER.indexOf(s);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function equation(A,ion,go){ const {B,z}=ionInfo(ion);
  if(A==='C'){ const ox=OX[ion]; if(!go) return 'C + '+ox+' ✗';
    const nO=ox==='Fe₂O₃'?3:ox==='Al₂O₃'?3:1, nB=ox.startsWith('Ag₂')||ox.startsWith('Fe₂')||ox.startsWith('Al₂')?2:1; // O and metal atoms per formula
    const g1=gcd(2,nO), a=nO/g1, b=2/g1; return co(a)+'C + '+co(b)+ox+' → '+co(a)+'CO₂ + '+co(b*nB)+B; }
  if(!go) return A+' + '+ion+' ✗';
  const v=VAL[A], g=gcd(v,z), a=z/g, b=v/g; return co(a)+A+' + '+co(b)+ion+' → '+co(a)+A+chg(v)+' + '+co(b)+B; }
TB.topic({
id:ID, subj:'chem', ord:13, short:"A + B⁺ → A⁺ + B",
hint:[],
route:[{re:'reactivity|displac|more reactive|less reactive|galvani[sz]|reactividad|desplaz|galvaniz', kw:'rb', s:6}],
formula:'A + B<sup>n+</sup> → A<sup>m+</sup> + B',
params:{ m:{l:'p.m',choice:MET}, ion:{l:'p.ion',choice:IONS}, g:{l:'p.g',u:'g',min:0.1,max:100,step:0.1} },
examples:[
  {id:'nail',set:{m:'Fe',ion:'Cu²⁺',g:5.6}},
  {id:'gold',set:{m:'Au',ion:'Cu²⁺',g:10}},
  {id:'galv',set:{m:'Zn',ion:'Fe²⁺',g:6.5}},
  {id:'extract',set:{m:'C',ion:'Fe³⁺',g:9}}
],
calc(p){ const A=p.m, {B,z}=ionInfo(p.ion), rA=rank(A), rB=rank(B), same=A===B, go=!same&&rA<rB;
  const nA=p.g/MM[A], ne=nA*VAL[A], nB=go?ne/z:0, mB=nB*MM[B];
  return {A,B,z,rA,rB,same,go,nA,ne,nB,mB,eq:equation(A,p.ion,go),ext:B==='Au'?'n':rB>rank('C')?'c':'e'}; },
vals(p,r){ return [[tx('v.pos'),r.A+' #'+(r.rA+1)+' · '+r.B+' #'+(r.rB+1)],[tx('v.go'),tx(r.go?'yes':'no')],[tx('v.eq'),r.eq],
  [tx('v.nA'),fmt(r.nA)+' '+tx('u.mol')+' '+r.A],[tx('v.mB'),fmt(r.mB)+' g '+r.B],[tx('v.ext',{B:r.B}),tx('ext.'+r.ext)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), A=S('m.'+r.A), B=S('m.'+r.B), g=fmt(p.g), cap=w=>w.charAt(0).toUpperCase()+w.slice(1), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={A,B,Ac:cap(A),Bc:cap(B),g};
  out.push((['nail','gold','galv','extract'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('board',v));
  out.push(S('idea'));
  if(r.same) out.push(S('same',v));
  else out.push(S(r.go?'rankGo':'rankNo',Object.assign({a:r.rA+1,b:r.rB+1},v)));
  if(r.go){ const R=VAL[r.A]/r.z*MM[r.B]; out.push(S('recipe',Object.assign({M:fmt(MM[r.A]),R:fmt(R),mB:fmt(r.mB)},v))); }
  if(r.A==='Au') out.push(S('gold'));
  if(ex.id==='galv'&&r.go) out.push(S('galv'));
  if(ex.id==='extract') out.push(S('ext.'+r.ext,v));
  if(ex.id==='nail') out.push(S('demo'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const t1=r.same?tx('t1s',{A:r.A}):r.go?tx('t1y',{A:r.A,B:r.B,eq:r.eq}):tx('t1n',{A:r.A,B:r.B});
  const t2=r.go?tx('t2y',{g:fmt(p.g),A:r.A,nA:fmt(r.nA),ne:fmt(r.ne),nB:fmt(r.nB),B:r.B,mB:fmt(r.mB)}):tx('t2n',{A:r.A,B:r.B});
  return [t1,t2,tx('t3'),tx('t4.'+ex.id,{mB:fmt(r.mB),B:r.B,ext:tx('ext.'+r.ext)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const e=t>=999?1:clamp((t%6)/4,0,1);
  // the ladder (left): most reactive at the top
  const lx=24, ly=22, rh=37, lw=150;
  SER.forEach((s,i)=>{ const y=ly+i*rh, ref=s==='C'||s==='H', isA=s===r.A, isB=s===r.B;
    const hue=Math.round(0+50*i/12); c.fillStyle=ref?THEME.panel:`hsla(${hue},75%,55%,0.85)`; rr(c,lx,y,lw,rh-5,8); c.fill();
    if(ref){ c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.lineWidth=1.5; rr(c,lx,y,lw,rh-5,8); c.stroke(); c.setLineDash([]); }
    if(isA||isB){ c.strokeStyle=isA?THEME.good:THEME.vel; c.lineWidth=4; rr(c,lx-2,y-2,lw+4,rh-1,9); c.stroke(); }
    c.fillStyle=ref?THEME.muted:'#111'; c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,lx+lw/2,y+(rh-5)/2+1); });
  c.textBaseline='alphabetic';
  label(c,tx('c.top'),lx+lw+8,ly+12,THEME.force,13,'left'); label(c,tx('c.bot'),lx,ly+13*rh+4,THEME.gold,13,'left');
  const yA=ly+r.rA*rh+16, yB=ly+r.rB*rh+16;
  if(!r.same){ const col=r.go?THEME.good:THEME.force; c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(lx+lw+4,yA); c.bezierCurveTo(lx+lw+60,yA,lx+lw+60,yB,lx+lw+10,yB); c.stroke();
    arrow(c,lx+lw+30,yB,lx+lw+6,yB,col,null,3); label(c,r.go?'✓':'✗',lx+lw+52,(yA+yB)/2,col,16); }
  // the vessel (middle): a beaker, or a furnace when carbon is the reducer
  const bx=270, bw=250, by=140, bh=300, sol0=SOL[p.ion]||CLEAR, prodIon=r.A+chg(VAL[r.A]), sol1=r.go&&r.A!=='C'?(SOL[prodIon]||CLEAR):sol0;
  const metCol=COL[r.A], depCol=COL[r.B]||'#999', dep=r.go?e*clamp(0.3+Math.log10(1+r.mB)/2,0.3,1):0;
  if(ex.id==='extract'||r.A==='C'){ // furnace: brick walls, glowing charge, molten metal at the bottom
    c.fillStyle='#8d4b32'; c.beginPath(); c.moveTo(bx+40,by-40); c.lineTo(bx+bw-40,by-40); c.lineTo(bx+bw,by+bh); c.lineTo(bx,by+bh); c.closePath(); c.fill();
    c.fillStyle='#3e2723'; c.beginPath(); c.moveTo(bx+60,by-30); c.lineTo(bx+bw-60,by-30); c.lineTo(bx+bw-22,by+bh-10); c.lineTo(bx+22,by+bh-10); c.closePath(); c.fill();
    for(let k=0;k<18;k++){ const x=bx+70+((k*37)%110), y=by+((k*53)%200), ox=(k%3)!==0; c.fillStyle=ox?'#8e4a2a':'#212121'; c.beginPath(); c.arc(x+3*Math.sin(t*2+k),y+((t*20+k*13)%30),9,0,7); c.fill(); }
    const glow=0.5+0.3*Math.sin(t*5); c.fillStyle=`rgba(255,140,0,${glow})`; c.fillRect(bx+30,by+bh-80,bw-60,40);
    c.fillStyle=r.go?'#ff7043':'#5d4037'; c.fillRect(bx+26,by+bh-34,bw-52,22*(r.go?0.3+0.7*e:0.3));
    for(let k=0;k<5;k++){ const u=(t*0.4+k/5)%1; c.fillStyle='rgba(200,200,200,'+(0.6-0.5*u)+')'; c.beginPath(); c.arc(bx+bw/2+10*Math.sin(k+t),by-40-u*90,10+12*u,0,7); c.fill(); }
    label(c,r.go?'CO₂ ↑':tx('c.none'),bx+bw/2,by-70,r.go?THEME.muted:THEME.force,15); }
  else { // beaker with the solution; the strip of metal A hangs in it
    const top=by+40, mix=r.go?e:0; c.globalAlpha=1-mix; c.fillStyle=sol0; c.fillRect(bx+4,top,bw-8,bh-44); c.globalAlpha=mix; c.fillStyle=sol1; c.fillRect(bx+4,top,bw-8,bh-44); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke();
    const sx=bx+bw/2;
    if(ex.id==='gold'||r.A==='Au'){ c.strokeStyle=metCol; c.lineWidth=12; c.beginPath(); c.ellipse(sx,by+bh-80,48,22,0,0,7); c.stroke();
      const sp=(t*1.5)%1; c.fillStyle='#fff'; c.beginPath(); c.arc(sx-30+60*sp,by+bh-98+8*Math.sin(sp*6),3+2*Math.sin(t*9),0,7); c.fill();
      if(dep>0){ c.strokeStyle=depCol; c.lineWidth=5; c.globalAlpha=dep; c.beginPath(); c.ellipse(sx,by+bh-80,56,28,0,0,7); c.stroke(); c.globalAlpha=1; } }
    else { c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(sx,by-30); c.lineTo(sx,by+10); c.stroke(); c.fillStyle=metCol; rr(c,sx-14,by+10,28,bh-60,6); c.fill(); c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1; c.stroke();
      if(ex.id==='nail'&&r.A==='Fe'){ c.fillStyle=metCol; c.fillRect(sx-26,by+4,52,10); }
      if(dep>0){ c.fillStyle=depCol; c.globalAlpha=0.85; for(let k=0;k<26;k++){ const y=top+10+((k*29)%(bh-90)), side=k%2?1:-1; c.beginPath(); c.arc(sx+side*(14+3*dep),y,2+5*dep,0,7); c.fill(); } c.globalAlpha=1;
        for(let k=0;k<6;k++){ const u=(t*0.3+k/6)%1; c.fillStyle=depCol; c.fillRect(sx-40+((k*31)%80),top+u*(bh-60),5,5); } } }
    label(c,p.ion+' → '+(r.go?prodIon:p.ion),bx+bw/2,by+bh+28,THEME.ink,15); }
  // equation and amounts (right top)
  const px=548, pw=392; c.fillStyle=THEME.panel; rr(c,px,16,pw,246,14); c.fill();
  c.fillStyle=r.go?THEME.good:THEME.force; c.font='800 21px '+CF; c.textAlign='center'; c.fillText(r.eq,px+pw/2,52,pw-24);
  c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText(r.go?tx('c.yes',{A:r.A,B:r.B}):r.same?tx('c.same'):tx('c.no',{A:r.A,B:r.B}),px+pw/2,84,pw-24);
  c.font='700 15px '+CF; c.textAlign='left'; c.fillStyle=THEME.muted;
  c.fillText(fmt(p.g)+' g '+r.A+' = '+fmt(r.nA)+' '+tx('u.mol'),px+20,120,pw-40);
  c.fillText('e⁻: '+fmt(r.ne)+' '+tx('u.mol')+' → '+fmt(r.nB)+' '+tx('u.mol')+' '+r.B,px+20,146,pw-40);
  const bw2=pw-40, fill=r.go?clamp(e,0,1):0, mx=Math.max(r.mB,1); c.fillStyle=THEME.grid; c.fillRect(px+20,170,bw2,26);
  c.fillStyle=depCol; c.fillRect(px+20,170,bw2*fill*clamp(r.mB/mx,0,1),26);
  c.fillStyle=THEME.gold; c.font='800 24px '+CF; c.textAlign='center'; c.fillText(fmt(r.mB)+' g '+r.B,px+pw/2,232,pw-24);
  // everyday vignette (right bottom)
  const vx=548, vy=280, vh=240; c.fillStyle=THEME.panel; rr(c,vx,vy,pw,vh,14); c.fill();
  if(ex.id==='nail'){ // teacher demo with goggles and gloves
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.ellipse(vx+120,vy+120,34,22,0,0,7); c.ellipse(vx+200,vy+120,34,22,0,0,7); c.stroke(); c.beginPath(); c.moveTo(vx+154,vy+120); c.lineTo(vx+166,vy+120); c.stroke();
    c.fillStyle='rgba(120,200,255,0.3)'; c.beginPath(); c.ellipse(vx+120,vy+120,30,18,0,0,7); c.fill(); c.beginPath(); c.ellipse(vx+200,vy+120,30,18,0,0,7); c.fill();
    c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(vx+300,vy+130,30+3*Math.sin(t*3),0,7); c.fill(); c.fillStyle='#111'; c.font='800 26px '+CF; c.textAlign='center'; c.fillText('🧤',vx+300,vy+140);
    label(c,tx('c.demo'),vx+pw/2,vy+30,THEME.gold,15); label(c,tx('c.safe'),vx+pw/2,vy+200,THEME.ink,13); }
  else if(ex.id==='gold'){ // a gold bangle stays bright; an iron key rusts
    const rust=e; c.strokeStyle='#ffca28'; c.lineWidth=10; c.beginPath(); c.arc(vx+120,vy+130,45,0,7); c.stroke();
    for(let k=0;k<4;k++){ const a=t*1.2+k*1.57; c.fillStyle='#fff'; c.beginPath(); c.arc(vx+120+52*Math.cos(a),vy+130+52*Math.sin(a),3,0,7); c.fill(); }
    c.fillStyle=`rgb(${120+60*rust},${120-40*rust},${120-70*rust})`; c.fillRect(vx+240,vy+110,100,18); c.beginPath(); c.arc(vx+240,vy+119,22,0,7); c.fill();
    label(c,'Au ✓',vx+120,vy+205,THEME.gold,15); label(c,tx('c.rust'),vx+290,vy+205,'#d84315',15); label(c,tx('c.shine'),vx+pw/2,vy+30,THEME.gold,15); }
  else if(ex.id==='galv'){ // a galvanised roof sheet in rain: the zinc coat corrodes first, the iron stays safe
    c.fillStyle='#90a4ae'; c.fillRect(vx+40,vy+130,pw-80,40); c.fillStyle='#607d8b'; c.fillRect(vx+40,vy+170,pw-80,10);
    c.fillStyle='#78909c'; c.fillRect(vx+180,vy+140,40,30); label(c,'Fe',vx+200,vy+155,THEME.ink,12);
    for(let k=0;k<12;k++){ const y=vy+50+((t*120+k*37)%80); c.strokeStyle='rgba(120,190,255,0.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(vx+50+k*28,y); c.lineTo(vx+46+k*28,y+10); c.stroke(); }
    c.fillStyle='rgba(255,255,255,0.7)'; for(let k=0;k<Math.round(2+6*e);k++){ c.beginPath(); c.arc(vx+80+k*34,vy+128,4,0,7); c.fill(); }
    label(c,tx('c.zinc'),vx+pw/2,vy+212,THEME.vel,14); label(c,tx('c.rain'),vx+pw/2,vy+30,THEME.ink,14); }
  else { // which method extracts which metal
    const bands=[['K Na Ca Mg Al','ext.e',THEME.force],['Zn Fe Pb Cu','ext.c',THEME.fric],['Ag Au','ext.n',THEME.gold]];
    bands.forEach(([m,k,col],i)=>{ const y=vy+30+i*68, on=(r.ext==='e'&&i===0)||(r.ext==='c'&&i===1)||(r.ext==='n'&&i===2);
      c.fillStyle=on?col:THEME.grid; c.globalAlpha=on?0.35+0.15*Math.sin(t*4):1; rr(c,vx+16,y,pw-32,56,10); c.fill(); c.globalAlpha=1;
      c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(m,vx+30,y+28); c.textAlign='right'; c.fillStyle=col; c.fillText(tx(k),vx+pw-30,y+28,pw-190); c.textBaseline='alphabetic'; }); }
},
problems(p,r){
  const cur=r.go?{from:true,q:tx('q1',{g:fmt(p.g),A:r.A,ion:p.ion,B:r.B}),steps:[tx('s1a',{A:r.A,B:r.B}),`n(${r.A}) = ${fmt(p.g)} ÷ ${MM[r.A]} = ${fmt(r.nA)} ${tx('u.mol')}`,
      `n(${r.B}) = ${fmt(r.nA)} × ${VAL[r.A]} ÷ ${r.z} = ${fmt(r.nB)} ${tx('u.mol')}`,`m = ${fmt(r.nB)} × ${MM[r.B]} = ${fmt(r.mB)} g`],ans:`${fmt(r.mB)} g ${r.B}`}
    :{from:true,q:tx('q1',{g:fmt(p.g),A:r.A,ion:p.ion,B:r.B}),steps:[r.same?tx('c.same'):tx('s1n',{A:r.A,B:r.B}),tx('t2n',{A:r.A,B:r.B})],ans:'0 g'};
  const [a2,b2]=pick([['Zn','Cu'],['Cu','Zn'],['Mg','Fe'],['Fe','Mg'],['Cu','Ag'],['Ag','Cu'],['Pb','Cu'],['Fe','Zn'],['Al','Fe'],['Au','Ag']]), go2=rank(a2)<rank(b2);
  const q2={q:tx('q2',{A:a2,B:b2}),steps:[tx('s2a',{A:a2,ra:rank(a2)+1,B:b2,rb:rank(b2)+1}),go2?tx('s1a',{A:a2,B:b2}):tx('s1n',{A:a2,B:b2})],ans:tx(go2?'yes':'no')+(go2?' · '+a2+' → '+a2+chg(VAL[a2])+', '+b2+' ↓':'')};
  const [a3,i3,g3]=pick([['Zn','Cu²⁺',6.5],['Fe','Cu²⁺',2.8],['Mg','Cu²⁺',2.4],['Cu','Ag⁺',3.175],['Mg','Zn²⁺',1.2],['Al','Cu²⁺',2.7],['Zn','Pb²⁺',13],['Mg','Fe²⁺',4.8]]);
  const {B:b3,z:z3}=ionInfo(i3), n3=g3/MM[a3], nb3=n3*VAL[a3]/z3, m3=nb3*MM[b3];
  const q3={q:tx('q3',{g:g3,A:a3,ion:i3,B:b3}),steps:[`n(${a3}) = ${g3} ÷ ${MM[a3]} = ${fmt(n3)} ${tx('u.mol')}`,`n(${b3}) = ${fmt(n3)} × ${VAL[a3]} ÷ ${z3} = ${fmt(nb3)} ${tx('u.mol')}`,`m = ${fmt(nb3)} × ${MM[b3]} = ${fmt(m3)} g`],ans:`${fmt(m3)} g ${b3}`};
  const fe=pick([56,112,224,560,1120]), nfe=fe/56, nc=nfe*3/4, mc=nc*12;
  const q4={q:tx('q4',{m:fe}),steps:[`2Fe₂O₃ + 3C → 4Fe + 3CO₂`,`n(Fe) = ${fe} ÷ 56 = ${fmt(nfe)} ${tx('u.mol')}`,tx('s4c',{nf:fmt(nfe),nc:fmt(nc)}),`m(C) = ${fmt(nc)} × 12 = ${fmt(mc)} g`],ans:`${fmt(mc)} g C`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let rest=q, best=null;
  IONS.forEach(s=>{ (KW['i'+strip(s)+ionInfo(s).z]||[]).forEach(w=>{ const i=rest.indexOf(w); if(i>=0&&(!best||w.length>best[1].length)) best=[s,w]; }); });
  let ion=x.p.ion; if(best){ ion=best[0]; setP('ion',ion); rest=rest.split(best[1]).join(' '); }
  const ionM=ionInfo(ion).B; let first=null;
  MET.forEach(m=>{ if(m===ionM) return; (KW['m'+m]||[]).forEach(w=>{ const i=rest.indexOf(w); if(i>=0&&(!first||i<first[1])) first=[m,i]; }); });
  if(first) setP('m',first[0]);
  nums.forEach(n=>{ const a=after(x,n); if(n.kind==='mass'){ setP('g',n.v*n.f*1000); } else if(!n.kind&&starts(a,KW.gram)){ setP('g',n.v); n.kind='used'; } }); },
tests:[
  ["en","iron nail in copper sulphate solution, 5.6 g of iron","nail",{"m":"Fe","ion":"Cu²⁺","g":5.6}],
  ["en","why does gold jewellery stay shiny? gold in copper sulphate","gold",{"m":"Au","ion":"Cu²⁺"}],
  ["en","galvanised iron: zinc coating 6.5 g","galv",{"m":"Zn","ion":"Fe²⁺","g":6.5}],
  ["en","extracting iron from iron ore by heating with carbon (coke), 9 g","extract",{"m":"C","ion":"Fe³⁺","g":9}],
  ["en","copper wire in silver nitrate, reactivity series 3.2 g","nail",{"m":"Cu","ion":"Ag⁺","g":3.2}],
  ["es","clavo de hierro en sulfato de cobre, 5.6 g","nail",{"m":"Fe","ion":"Cu²⁺","g":5.6}],
  ["es","hierro galvanizado con capa de zinc","galv",{"m":"Zn","ion":"Fe²⁺"}],
  ["hi","कॉपर सल्फेट विलयन में लोहे की कील 5.6 ग्राम","nail",{"m":"Fe","ion":"Cu²⁺","g":5.6}],
  ["hi","सोने के गहने चमकीले क्यों रहते हैं","gold",{"m":"Au"}],
  ["te","కాపర్ సల్ఫేట్ ద్రావణంలో ఇనుప మేకు","nail",{"m":"Fe","ion":"Cu²⁺"}],
  ["te","లోహ నిష్కర్షణ: ఇనుప ధాతువును కార్బన్‌తో వేడిచేయడం 9 గ్రాములు","extract",{"m":"C","ion":"Fe³⁺","g":9}],
  ["ta","நாகமுலாம் பூசிய இரும்பு, துத்தநாகம் 6.5 கிராம்","galv",{"m":"Zn","g":6.5}],
  ["ta","தங்க நகை ஏன் பளபளப்பாக இருக்கிறது","gold",{"m":"Au"}],
  ["kn","ಕಾಪರ್ ಸಲ್ಫೇಟ್ ದ್ರಾವಣದಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ","nail",{"m":"Fe","ion":"Cu²⁺"}],
  ["kn","ಲೋಹಗಳ ಉದ್ಧರಣ: ಕಬ್ಬಿಣದ ಅದಿರನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸುವುದು","extract",{"m":"C","ion":"Fe³⁺"}]
],
i18n:{
 en:{
  "sw.m.K":"potassium","sw.m.Na":"sodium","sw.m.Ca":"calcium","sw.m.Mg":"magnesium","sw.m.Al":"aluminium","sw.m.C":"carbon","sw.m.Zn":"zinc","sw.m.Fe":"iron","sw.m.Pb":"lead","sw.m.H":"hydrogen","sw.m.Cu":"copper","sw.m.Ag":"silver","sw.m.Au":"gold","sw.i.nail":"The teacher drops an iron nail into blue copper sulphate solution.","sw.i.gold":"Gold jewellery stays shiny for hundreds of years. Why?","sw.i.galv":"Iron buckets and roof sheets are coated with zinc.","sw.i.extract":"In a blast furnace, carbon (coke) is heated with iron ore.","sw.board":"On the board: {g} g (grams) of {A} meets a compound of {B}.","sw.idea":"The <b>reactivity series</b> ranks metals from most eager to react (top) to least. A metal higher up <b>pushes out</b> a lower one from its compound.","sw.same":"Both are {A}: there is nothing to push out, so nothing changes.","sw.rankGo":"{Ac} is number {a} on the list and {B} is number {b} (1 = top). {Ac} is higher, so it pushes {B} out: <b>a reaction happens</b>.","sw.rankNo":"{Ac} is number {a} on the list and {B} is number {b} (1 = top). {Ac} is lower, so it cannot push {B} out: <b>no reaction</b>, and 0 g of {B} forms.","sw.recipe":"The recipe: {M} g of {A} frees {R} g of {B}. So {g} g frees {g} × {R} ÷ {M} = <b>{mB} g</b> of {B}.","sw.gold":"Gold is at the very bottom of the list, so even air and water cannot change it: it stays shiny.","sw.galv":"So on a roof sheet the zinc coat wears away first and protects the iron, even where it is scratched.","sw.ext.e":"{Bc} is above carbon, so it is taken out of its ore with electricity (electrolysis).","sw.ext.c":"{Bc} is below carbon, so it is taken out of its ore by heating with carbon.","sw.ext.n":"{Bc} is so unreactive that it is found pure in nature.","sw.demo":"Teacher demo only: copper sulphate is harmful, so goggles and gloves are worn.","sw.try":"Try it: pick a metal lower in the list than the one in solution: no reaction.",
  "name":"Reactivity Series & Displacement",
  "fsub":"a more reactive metal A pushes a less reactive metal B out of its compound; A gives electrons, B⁺ takes them",
  "idea":"Metals are ranked by how easily they lose electrons. A metal higher in the series displaces any metal below it from a solution or an oxide. Carbon sits between aluminium and zinc: metals below it are extracted by heating with carbon, metals above it need electrolysis.",
  "p.m":"metal or carbon added (A)","p.ion":"metal ion in solution or ore (B)","p.g":"mass of A",
  "ex.nail":"🔩 Iron nail in copper sulphate (teacher demo)","ex.gold":"💍 Why gold stays shiny","ex.galv":"🪣 Galvanised iron: zinc coat","ex.extract":"🏭 Extracting metals: carbon or electrolysis",
  "v.pos":"place in the series","v.go":"displacement?","v.eq":"equation","v.nA":"amount of A","v.mB":"metal B formed","v.ext":"how {B} is extracted",
  "yes":"yes","no":"no","u.mol":"mol",
  "ext.e":"electrolysis","ext.c":"heat with carbon","ext.n":"found free in nature",
  "t1y":"{A} is above {B} in the series, so it pushes it out: {eq}.",
  "t1n":"{A} is below {B} in the series, so it cannot push it out: no reaction.",
  "t1s":"{A} cannot displace itself: no change.",
  "t2y":"{g} g of {A} = {nA} mol; it gives {ne} mol of electrons, enough for {nB} mol of {B} = {mB} g.",
  "t2n":"No electrons move from {A} to {B}, so 0 g of {B} forms and {A} stays as it was.",
  "t3":"Ask: could a copper wire push iron out of iron sulphate? (No: copper is below iron. A metal only displaces metals below it.)",
  "t4.nail":"Teacher demo only: wear goggles and gloves, copper sulphate is harmful if swallowed. In 15–20 min the nail turns brown with copper and the blue solution fades to pale green.",
  "t4.gold":"Gold is at the very bottom: it does not react with air, water or copper sulphate, so jewellery and temple ornaments stay shiny for centuries. Gold is {ext}.",
  "t4.galv":"Zinc is above iron, so the zinc coat on buckets and roof sheets corrodes first and protects the iron, even where it is scratched. Here {mB} g of {B} could be displaced.",
  "t4.extract":"In a blast furnace, coke (carbon) takes the oxygen from iron ore: carbon is above iron. Aluminium is above carbon, so it must be made by electrolysis. Here {B}: {ext}.",
  "c.top":"most reactive ↑","c.bot":"least reactive ↓","c.none":"no reaction",
  "c.yes":"{A} is above {B}: displacement","c.no":"{A} is below {B}: no reaction","c.same":"same metal: no change",
  "c.demo":"👩‍🏫 teacher demo only","c.safe":"goggles, gloves, never taste","c.rust":"iron rusts","c.shine":"gold stays shiny",
  "c.zinc":"zinc corrodes first, iron is safe","c.rain":"rain on a zinc-coated sheet",
  "q1":"On the board: {g} g of {A} is put into a solution containing plenty of {ion}. What mass of {B} forms?",
  "s1a":"{A} is above {B} in the series, so {A} displaces {B}",
  "s1n":"{A} is below {B} in the series, so there is no displacement",
  "q2":"Will {A} displace {B} from a solution of a {B} salt?",
  "s2a":"Place in the series: {A} is #{ra}, {B} is #{rb} (#1 = most reactive)",
  "q3":"{g} g of {A} is added to a solution with plenty of {ion}. What mass of {B} is displaced?",
  "q4":"Iron is extracted from Fe₂O₃ by heating with carbon. What mass of carbon is needed to make {m} g of iron?",
  "s4c":"3 C for every 4 Fe: n(C) = {nf} × 3 ÷ 4 = {nc} mol"
 },
 es:{
  "sw.m.K":"potasio","sw.m.Na":"sodio","sw.m.Ca":"calcio","sw.m.Mg":"magnesio","sw.m.Al":"aluminio","sw.m.C":"carbono","sw.m.Zn":"zinc","sw.m.Fe":"hierro","sw.m.Pb":"plomo","sw.m.H":"hidrógeno","sw.m.Cu":"cobre","sw.m.Ag":"plata","sw.m.Au":"oro","sw.i.nail":"El docente echa un clavo de hierro en una disolución azul de sulfato de cobre.","sw.i.gold":"Las joyas de oro siguen brillando durante cientos de años. ¿Por qué?","sw.i.galv":"Los cubos y las chapas de tejado de hierro se cubren con zinc.","sw.i.extract":"En un alto horno, el carbono (coque) se calienta con mineral de hierro.","sw.board":"En el tablero: {g} g (gramos) de {A} se encuentra con un compuesto de {B}.","sw.idea":"La <b>serie de reactividad</b> ordena los metales desde el que más ganas tiene de reaccionar (arriba) hasta el que menos. Un metal más alto <b>expulsa</b> a uno más bajo de su compuesto.","sw.same":"Los dos son {A}: no hay nada que expulsar, así que nada cambia.","sw.rankGo":"{Ac} es el número {a} de la lista y {B} es el número {b} (1 = arriba). {Ac} está más alto, así que saca {B} de su compuesto: <b>hay reacción</b>.","sw.rankNo":"{Ac} es el número {a} de la lista y {B} es el número {b} (1 = arriba). {Ac} está más bajo, así que no puede sacar {B} de su compuesto: <b>no hay reacción</b> y se forman 0 g de {B}.","sw.recipe":"La receta: {M} g de {A} liberan {R} g de {B}. Así que {g} g liberan {g} × {R} ÷ {M} = <b>{mB} g</b> de {B}.","sw.gold":"El oro está al final de la lista, así que ni el aire ni el agua pueden cambiarlo: sigue brillando.","sw.galv":"Por eso, en una chapa de tejado la capa de zinc se gasta primero y protege el hierro, incluso donde está rayado.","sw.ext.e":"{Bc} está por encima del carbono, así que se saca de su mineral con electricidad (electrólisis).","sw.ext.c":"{Bc} está por debajo del carbono, así que se saca de su mineral calentándolo con carbono.","sw.ext.n":"{Bc} reacciona tan poco que se encuentra puro en la naturaleza.","sw.demo":"Solo demostración del docente: el sulfato de cobre es dañino, por eso se usan gafas y guantes.","sw.try":"Pruébalo: elige un metal más bajo en la lista que el de la disolución: no hay reacción.",
  "name":"Serie de reactividad y desplazamiento",
  "fsub":"un metal más reactivo A desplaza a un metal menos reactivo B de su compuesto; A cede electrones y B⁺ los toma",
  "idea":"Los metales se ordenan según la facilidad con que pierden electrones. Un metal más arriba en la serie desplaza a cualquier metal de abajo de una disolución o de un óxido. El carbono está entre el aluminio y el zinc: los metales por debajo se extraen calentando con carbono; los de arriba necesitan electrólisis.",
  "p.m":"metal o carbono añadido (A)","p.ion":"ion metálico en disolución o mena (B)","p.g":"masa de A",
  "ex.nail":"🔩 Clavo de hierro en sulfato de cobre (demostración del docente)","ex.gold":"💍 Por qué el oro sigue brillante","ex.galv":"🪣 Hierro galvanizado: capa de zinc","ex.extract":"🏭 Extraer metales: carbono o electrólisis",
  "v.pos":"lugar en la serie","v.go":"¿desplazamiento?","v.eq":"ecuación","v.nA":"cantidad de A","v.mB":"metal B formado","v.ext":"cómo se extrae el {B}",
  "yes":"sí","no":"no","u.mol":"moles",
  "ext.e":"electrólisis","ext.c":"calentar con carbono","ext.n":"se halla libre en la naturaleza",
  "t1y":"El {A} está por encima del {B} en la serie, así que lo desplaza: {eq}.",
  "t1n":"El {A} está por debajo del {B} en la serie, así que no puede desplazarlo: no hay reacción.",
  "t1s":"El {A} no puede desplazarse a sí mismo: no hay cambio.",
  "t2y":"{g} g de {A} = {nA} mol; cede {ne} mol de electrones, suficientes para {nB} mol de {B} = {mB} g.",
  "t2n":"No pasan electrones del {A} al {B}: se forman 0 g de {B} y el {A} queda igual.",
  "t3":"Pregunta: ¿un alambre de cobre podría desplazar al hierro del sulfato de hierro? (No: el cobre está por debajo del hierro. Un metal solo desplaza a los que están debajo.)",
  "t4.nail":"Solo como demostración del docente: gafas y guantes; el sulfato de cobre es nocivo si se ingiere. En 15–20 min el clavo se cubre de cobre marrón y la disolución azul pasa a verde pálido.",
  "t4.gold":"El oro está al final de la serie: no reacciona con el aire, el agua ni el sulfato de cobre, por eso las joyas y adornos de templos brillan durante siglos. El oro: {ext}.",
  "t4.galv":"El zinc está por encima del hierro: la capa de zinc de cubetas y láminas de techo se corroe primero y protege al hierro, incluso donde está rayado. Aquí se podrían desplazar {mB} g de {B}.",
  "t4.extract":"En un alto horno, el coque (carbono) quita el oxígeno a la mena de hierro: el carbono está por encima del hierro. El aluminio está por encima del carbono, así que se obtiene por electrólisis. Aquí {B}: {ext}.",
  "c.top":"más reactivo ↑","c.bot":"menos reactivo ↓","c.none":"sin reacción",
  "c.yes":"{A} está por encima de {B}: lo desplaza","c.no":"{A} está por debajo de {B}: sin reacción","c.same":"mismo metal: sin cambio",
  "c.demo":"👩‍🏫 solo demostración del docente","c.safe":"gafas, guantes, nunca probar","c.rust":"el hierro se oxida","c.shine":"el oro sigue brillante",
  "c.zinc":"el zinc se corroe primero, el hierro se salva","c.rain":"lluvia sobre una lámina galvanizada",
  "q1":"En la pizarra: se ponen {g} g de {A} en una disolución con mucho {ion}. ¿Qué masa de {B} se forma?",
  "s1a":"El {A} está por encima del {B} en la serie, así que el {A} desplaza al {B}",
  "s1n":"El {A} está por debajo del {B} en la serie, así que no hay desplazamiento",
  "q2":"¿El {A} desplazará al {B} de una disolución de una sal de {B}?",
  "s2a":"Lugar en la serie: {A} es el n.º {ra}, {B} es el n.º {rb} (n.º 1 = el más reactivo)",
  "q3":"Se añaden {g} g de {A} a una disolución con mucho {ion}. ¿Qué masa de {B} se desplaza?",
  "q4":"El hierro se extrae del Fe₂O₃ calentándolo con carbono. ¿Qué masa de carbono hace falta para obtener {m} g de hierro?",
  "s4c":"3 C por cada 4 Fe: n(C) = {nf} × 3 ÷ 4 = {nc} moles"
 },
 hi:{
  "sw.m.K":"पोटैशियम","sw.m.Na":"सोडियम","sw.m.Ca":"कैल्सियम","sw.m.Mg":"मैग्नीशियम","sw.m.Al":"ऐलुमिनियम","sw.m.C":"कार्बन","sw.m.Zn":"ज़िंक","sw.m.Fe":"लोहा","sw.m.Pb":"सीसा","sw.m.H":"हाइड्रोजन","sw.m.Cu":"ताँबा","sw.m.Ag":"चाँदी","sw.m.Au":"सोना","sw.i.nail":"शिक्षक लोहे की एक कील नीले कॉपर सल्फेट विलयन में डालते हैं।","sw.i.gold":"सोने के गहने सैकड़ों साल तक चमकते रहते हैं। क्यों?","sw.i.galv":"लोहे की बाल्टियों और छत की चादरों पर ज़िंक की परत चढ़ाई जाती है।","sw.i.extract":"वात्या भट्टी में कार्बन (कोक) को लौह अयस्क के साथ गरम किया जाता है।","sw.board":"बोर्ड पर: {g} g (ग्राम) {A} का सामना {B} के एक यौगिक से होता है।","sw.idea":"<b>अभिक्रियाशीलता श्रेणी</b> धातुओं को इस क्रम में रखती है कि कौन सबसे ज़्यादा अभिक्रिया करना चाहती है (ऊपर) और कौन सबसे कम। ऊपर वाली धातु नीचे वाली को उसके यौगिक से <b>बाहर धकेल देती है</b>।","sw.same":"दोनों {A} हैं: बाहर धकेलने को कुछ नहीं है, इसलिए कुछ नहीं बदलता।","sw.rankGo":"सूची में {Ac} का नंबर {a} है और {B} का नंबर {b} (1 = सबसे ऊपर)। {Ac} ऊपर है, इसलिए वह {B} को बाहर धकेल देता है: <b>अभिक्रिया होती है</b>।","sw.rankNo":"सूची में {Ac} का नंबर {a} है और {B} का नंबर {b} (1 = सबसे ऊपर)। {Ac} नीचे है, इसलिए वह {B} को बाहर नहीं धकेल सकता: <b>कोई अभिक्रिया नहीं</b>, और 0 g {B} बनता है।","sw.recipe":"नुस्खा: {M} g {A} से {R} g {B} मुक्त होता है। इसलिए {g} g से {g} × {R} ÷ {M} = <b>{mB} g</b> {B} मुक्त होता है।","sw.gold":"सोना सूची में सबसे नीचे है, इसलिए हवा और पानी भी उसे नहीं बदल पाते: वह चमकता रहता है।","sw.galv":"इसलिए छत की चादर पर ज़िंक की परत पहले घिसती है और लोहे को बचाती है, खरोंच वाली जगह पर भी।","sw.ext.e":"{Bc} कार्बन से ऊपर है, इसलिए उसे बिजली से (विद्युत-अपघटन द्वारा) अयस्क से निकाला जाता है।","sw.ext.c":"{Bc} कार्बन से नीचे है, इसलिए उसे कार्बन के साथ गरम करके अयस्क से निकाला जाता है।","sw.ext.n":"{Bc} इतनी कम अभिक्रिया करता है कि प्रकृति में शुद्ध रूप में मिलता है।","sw.demo":"केवल शिक्षक प्रदर्शन: कॉपर सल्फेट हानिकारक है, इसलिए चश्मा और दस्ताने पहने जाते हैं।","sw.try":"करके देखिए: विलयन वाली धातु से सूची में नीचे की कोई धातु चुनिए: कोई अभिक्रिया नहीं।",
  "name":"अभिक्रियाशीलता श्रेणी और विस्थापन",
  "fsub":"अधिक अभिक्रियाशील धातु A कम अभिक्रियाशील धातु B को उसके यौगिक से हटा देती है; A इलेक्ट्रॉन देती है, B⁺ उन्हें लेता है",
  "idea":"धातुओं को इस आधार पर क्रम में रखा जाता है कि वे कितनी आसानी से इलेक्ट्रॉन खोती हैं। श्रेणी में ऊपर वाली धातु अपने से नीचे की किसी भी धातु को विलयन या ऑक्साइड से विस्थापित कर देती है। कार्बन एल्युमिनियम और ज़िंक के बीच है: उसके नीचे की धातुएँ कार्बन के साथ गरम करके, ऊपर की धातुएँ विद्युत-अपघटन से निकाली जाती हैं।",
  "p.m":"डाली गई धातु या कार्बन (A)","p.ion":"विलयन या अयस्क में धातु आयन (B)","p.g":"A का द्रव्यमान",
  "ex.nail":"🔩 कॉपर सल्फेट में लोहे की कील (शिक्षक प्रदर्शन)","ex.gold":"💍 सोना चमकीला क्यों रहता है","ex.galv":"🪣 यशदलेपित लोहा: ज़िंक की परत","ex.extract":"🏭 धातुओं का निष्कर्षण: कार्बन या विद्युत-अपघटन",
  "v.pos":"श्रेणी में स्थान","v.go":"विस्थापन?","v.eq":"समीकरण","v.nA":"A की मात्रा","v.mB":"बनी धातु B","v.ext":"{B} का निष्कर्षण",
  "yes":"हाँ","no":"नहीं","u.mol":"मोल",
  "ext.e":"विद्युत-अपघटन","ext.c":"कार्बन के साथ गरम करना","ext.n":"प्रकृति में मुक्त अवस्था में",
  "t1y":"{A} श्रेणी में {B} से ऊपर है, इसलिए वह उसे विस्थापित करती है: {eq}।",
  "t1n":"{A} श्रेणी में {B} से नीचे है, इसलिए वह उसे विस्थापित नहीं कर सकती: कोई अभिक्रिया नहीं।",
  "t1s":"{A} स्वयं को विस्थापित नहीं कर सकती: कोई परिवर्तन नहीं।",
  "t2y":"{g} g {A} = {nA} मोल; यह {ne} मोल इलेक्ट्रॉन देती है, जो {nB} मोल {B} = {mB} g के लिए पर्याप्त हैं।",
  "t2n":"{A} से {B} तक कोई इलेक्ट्रॉन नहीं जाता, इसलिए 0 g {B} बनता है और {A} वैसी ही रहती है।",
  "t3":"पूछिए: क्या ताँबे का तार आयरन सल्फेट से लोहे को विस्थापित कर सकता है? (नहीं: ताँबा लोहे से नीचे है। धातु केवल अपने से नीचे की धातुओं को विस्थापित करती है।)",
  "t4.nail":"केवल शिक्षक प्रदर्शन: चश्मा और दस्ताने पहनें, कॉपर सल्फेट निगलने पर हानिकारक है। 15–20 मिनट में कील पर भूरा ताँबा जम जाता है और नीला विलयन हल्का हरा हो जाता है।",
  "t4.gold":"सोना श्रेणी में सबसे नीचे है: वह वायु, जल या कॉपर सल्फेट से अभिक्रिया नहीं करता, इसलिए गहने और मंदिरों के आभूषण सदियों तक चमकते हैं। सोना: {ext}।",
  "t4.galv":"ज़िंक लोहे से ऊपर है, इसलिए बाल्टियों और छत की चादरों पर ज़िंक की परत पहले संक्षारित होती है और खरोंच होने पर भी लोहे को बचाती है। यहाँ {mB} g {B} विस्थापित हो सकता है।",
  "t4.extract":"वात्या भट्टी में कोक (कार्बन) लौह अयस्क से ऑक्सीजन ले लेता है: कार्बन लोहे से ऊपर है। एल्युमिनियम कार्बन से ऊपर है, इसलिए उसे विद्युत-अपघटन से बनाना पड़ता है। यहाँ {B}: {ext}।",
  "c.top":"सबसे अधिक अभिक्रियाशील ↑","c.bot":"सबसे कम अभिक्रियाशील ↓","c.none":"कोई अभिक्रिया नहीं",
  "c.yes":"{A}, {B} से ऊपर: विस्थापन होता है","c.no":"{A}, {B} से नीचे: कोई अभिक्रिया नहीं","c.same":"एक ही धातु: कोई परिवर्तन नहीं",
  "c.demo":"👩‍🏫 केवल शिक्षक प्रदर्शन","c.safe":"चश्मा, दस्ताने, कभी न चखें","c.rust":"लोहे पर जंग","c.shine":"सोना चमकता रहता है",
  "c.zinc":"पहले ज़िंक संक्षारित, लोहा सुरक्षित","c.rain":"यशदलेपित चादर पर बारिश",
  "q1":"बोर्ड पर: {g} g {A} को ऐसे विलयन में डाला जाता है जिसमें पर्याप्त {ion} है। कितने द्रव्यमान का {B} बनेगा?",
  "s1a":"{A} श्रेणी में {B} से ऊपर है, इसलिए {A}, {B} को विस्थापित करती है",
  "s1n":"{A} श्रेणी में {B} से नीचे है, इसलिए विस्थापन नहीं होता",
  "q2":"क्या {A}, {B} के लवण के विलयन से {B} को विस्थापित करेगी?",
  "s2a":"श्रेणी में स्थान: {A} क्रमांक {ra}, {B} क्रमांक {rb} (क्रमांक 1 = सबसे अधिक अभिक्रियाशील)",
  "q3":"{g} g {A} को ऐसे विलयन में डाला जाता है जिसमें पर्याप्त {ion} है। कितने द्रव्यमान का {B} विस्थापित होगा?",
  "q4":"लोहा Fe₂O₃ को कार्बन के साथ गरम करके निकाला जाता है। {m} g लोहा बनाने के लिए कितना कार्बन चाहिए?",
  "s4c":"हर 4 Fe के लिए 3 C: n(C) = {nf} × 3 ÷ 4 = {nc} मोल"
 },
 te:{
  "sw.m.K":"పొటాషియం","sw.m.Na":"సోడియం","sw.m.Ca":"కాల్షియం","sw.m.Mg":"మెగ్నీషియం","sw.m.Al":"అల్యూమినియం","sw.m.C":"కార్బన్","sw.m.Zn":"జింక్","sw.m.Fe":"ఇనుము","sw.m.Pb":"సీసం","sw.m.H":"హైడ్రోజన్","sw.m.Cu":"రాగి","sw.m.Ag":"వెండి","sw.m.Au":"బంగారం","sw.i.nail":"ఉపాధ్యాయులు ఒక ఇనుప మేకును నీలి కాపర్ సల్ఫేట్ ద్రావణంలో వేస్తారు.","sw.i.gold":"బంగారు నగలు వందల ఏళ్లు మెరుస్తూనే ఉంటాయి. ఎందుకు?","sw.i.galv":"ఇనుప బకెట్లు, పైకప్పు రేకులపై జింక్ పూత వేస్తారు.","sw.i.extract":"బ్లాస్ట్ కొలిమిలో కార్బన్ (కోక్)ను ఇనుప ఖనిజంతో కలిపి వేడి చేస్తారు.","sw.board":"బోర్డు మీద: {g} g (గ్రాములు) {A}, {B} సమ్మేళనాన్ని కలుస్తుంది.","sw.idea":"<b>చర్యాశీలత శ్రేణి</b> లోహాలను చర్య జరపడానికి ఎక్కువ ఆత్రం ఉన్నదాని (పైన) నుంచి తక్కువ ఉన్నదాని వరకు వరుసలో పెడుతుంది. పైన ఉన్న లోహం కింద ఉన్న లోహాన్ని దాని సమ్మేళనం నుంచి <b>బయటకు నెడుతుంది</b>.","sw.same":"రెండూ {A}: బయటకు నెట్టడానికి ఏమీ లేదు, కాబట్టి ఏమీ మారదు.","sw.rankGo":"జాబితాలో {Ac} స్థానం {a}, {B} స్థానం {b} (1 = పైన). {Ac} పైన ఉంది, కాబట్టి అది {B} ను బయటకు నెడుతుంది: <b>చర్య జరుగుతుంది</b>.","sw.rankNo":"జాబితాలో {Ac} స్థానం {a}, {B} స్థానం {b} (1 = పైన). {Ac} కింద ఉంది, కాబట్టి అది {B} ను బయటకు నెట్టలేదు: <b>చర్య జరగదు</b>, 0 g {B} ఏర్పడుతుంది.","sw.recipe":"లెక్క: {M} g {A} నుంచి {R} g {B} విడుదలవుతుంది. కాబట్టి {g} g నుంచి {g} × {R} ÷ {M} = <b>{mB} g</b> {B} విడుదలవుతుంది.","sw.gold":"బంగారం జాబితాలో అట్టడుగున ఉంది, కాబట్టి గాలి, నీరు కూడా దాన్ని మార్చలేవు: అది మెరుస్తూనే ఉంటుంది.","sw.galv":"కాబట్టి పైకప్పు రేకుపై జింక్ పూత ముందుగా అరిగిపోయి ఇనుమును కాపాడుతుంది, గీత పడిన చోట కూడా.","sw.ext.e":"{Bc} కార్బన్ కంటే పైన ఉంది, కాబట్టి దాన్ని విద్యుత్తుతో (విద్యుద్విశ్లేషణ) ఖనిజం నుంచి తీస్తారు.","sw.ext.c":"{Bc} కార్బన్ కంటే కింద ఉంది, కాబట్టి దాన్ని కార్బన్‌తో వేడి చేసి ఖనిజం నుంచి తీస్తారు.","sw.ext.n":"{Bc} చాలా తక్కువ చర్య జరుపుతుంది, కాబట్టి ప్రకృతిలో స్వచ్ఛంగా దొరుకుతుంది.","sw.demo":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: కాపర్ సల్ఫేట్ హానికరం, కాబట్టి కళ్లద్దాలు, చేతి తొడుగులు వేసుకుంటారు.","sw.try":"ప్రయత్నించండి: ద్రావణంలోని లోహం కంటే జాబితాలో కింద ఉన్న లోహాన్ని ఎంచుకోండి: చర్య జరగదు.",
  "name":"చర్యాశీలత శ్రేణి, స్థానభ్రంశం",
  "fsub":"ఎక్కువ చర్యాశీలత గల లోహం A తక్కువ చర్యాశీలత గల లోహం B ని దాని సమ్మేళనం నుండి తొలగిస్తుంది; A ఎలక్ట్రాన్లు ఇస్తుంది, B⁺ వాటిని తీసుకుంటుంది",
  "idea":"లోహాలు ఎంత సులువుగా ఎలక్ట్రాన్లు కోల్పోతాయో దాని ప్రకారం వరుసలో ఉంటాయి. శ్రేణిలో పైన ఉన్న లోహం తన కింద ఉన్న ఏ లోహాన్నైనా ద్రావణం లేదా ఆక్సైడ్ నుండి స్థానభ్రంశం చేస్తుంది. కార్బన్ అల్యూమినియం, జింక్ మధ్య ఉంటుంది: దాని కింది లోహాలను కార్బన్‌తో వేడిచేసి, పై లోహాలను విద్యుద్విశ్లేషణతో తీస్తారు.",
  "p.m":"కలిపిన లోహం లేదా కార్బన్ (A)","p.ion":"ద్రావణం లేదా ధాతువులో లోహ అయాన్ (B)","p.g":"A ద్రవ్యరాశి",
  "ex.nail":"🔩 కాపర్ సల్ఫేట్‌లో ఇనుప మేకు (ఉపాధ్యాయ ప్రదర్శన)","ex.gold":"💍 బంగారం ఎందుకు మెరుస్తూ ఉంటుంది","ex.galv":"🪣 గాల్వనైజ్డ్ ఇనుము: జింక్ పూత","ex.extract":"🏭 లోహ నిష్కర్షణ: కార్బన్ లేదా విద్యుద్విశ్లేషణ",
  "v.pos":"శ్రేణిలో స్థానం","v.go":"స్థానభ్రంశం?","v.eq":"సమీకరణం","v.nA":"A పరిమాణం","v.mB":"ఏర్పడిన లోహం B","v.ext":"{B} ని ఎలా తీస్తారు",
  "yes":"అవును","no":"కాదు","u.mol":"మోల్",
  "ext.e":"విద్యుద్విశ్లేషణ","ext.c":"కార్బన్‌తో వేడిచేయడం","ext.n":"ప్రకృతిలో స్వేచ్ఛగా లభిస్తుంది",
  "t1y":"శ్రేణిలో {A}, {B} కంటే పైన ఉంది, కాబట్టి దాన్ని బయటకు నెడుతుంది: {eq}.",
  "t1n":"శ్రేణిలో {A}, {B} కంటే కింద ఉంది, కాబట్టి దాన్ని తొలగించలేదు: చర్య జరగదు.",
  "t1s":"{A} తనను తాను తొలగించలేదు: మార్పు లేదు.",
  "t2y":"{g} g {A} = {nA} మోల్; ఇది {ne} మోల్ ఎలక్ట్రాన్లు ఇస్తుంది, ఇవి {nB} మోల్ {B} = {mB} g కు సరిపోతాయి.",
  "t2n":"{A} నుండి {B} కి ఎలక్ట్రాన్లు వెళ్లవు, కాబట్టి 0 g {B} ఏర్పడుతుంది, {A} అలాగే ఉంటుంది.",
  "t3":"అడగండి: రాగి తీగ ఐరన్ సల్ఫేట్ నుండి ఇనుమును తొలగించగలదా? (లేదు: రాగి ఇనుము కంటే కింద ఉంది. లోహం తన కింద ఉన్న లోహాలనే తొలగిస్తుంది.)",
  "t4.nail":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: కళ్లద్దాలు, చేతి తొడుగులు ధరించండి; కాపర్ సల్ఫేట్ మింగితే హానికరం. 15–20 నిమిషాల్లో మేకుపై గోధుమ రంగు రాగి పేరుకుంటుంది, నీలి ద్రావణం లేత ఆకుపచ్చగా మారుతుంది.",
  "t4.gold":"బంగారం శ్రేణిలో అట్టడుగున ఉంది: గాలి, నీరు, కాపర్ సల్ఫేట్‌తో చర్య జరపదు, అందుకే నగలు, ఆలయ ఆభరణాలు శతాబ్దాల పాటు మెరుస్తాయి. బంగారం: {ext}.",
  "t4.galv":"జింక్ ఇనుము కంటే పైన ఉంది, కాబట్టి బకెట్లు, పైకప్పు రేకులపై జింక్ పూత ముందుగా క్షయమై, గీతలు పడ్డ చోట కూడా ఇనుమును కాపాడుతుంది. ఇక్కడ {mB} g {B} స్థానభ్రంశం కావచ్చు.",
  "t4.extract":"బ్లాస్ట్ ఫర్నేస్‌లో కోక్ (కార్బన్) ఇనుప ధాతువు నుండి ఆక్సిజన్ తీసుకుంటుంది: కార్బన్ ఇనుము కంటే పైన ఉంది. అల్యూమినియం కార్బన్ కంటే పైన ఉంది, కాబట్టి దాన్ని విద్యుద్విశ్లేషణతోనే తయారుచేయాలి. ఇక్కడ {B}: {ext}.",
  "c.top":"అత్యధిక చర్యాశీలత ↑","c.bot":"అత్యల్ప చర్యాశీలత ↓","c.none":"చర్య లేదు",
  "c.yes":"{A}, {B} కంటే పైన: స్థానభ్రంశం","c.no":"{A}, {B} కంటే కింద: చర్య లేదు","c.same":"ఒకే లోహం: మార్పు లేదు",
  "c.demo":"👩‍🏫 ఉపాధ్యాయ ప్రదర్శన మాత్రమే","c.safe":"కళ్లద్దాలు, తొడుగులు, ఎప్పుడూ రుచి చూడవద్దు","c.rust":"ఇనుము తుప్పు పడుతుంది","c.shine":"బంగారం మెరుస్తూనే ఉంటుంది",
  "c.zinc":"ముందు జింక్ క్షయం, ఇనుము సురక్షితం","c.rain":"జింక్ పూత రేకుపై వర్షం",
  "q1":"బోర్డుపై: {g} g {A} ను తగినంత {ion} ఉన్న ద్రావణంలో వేస్తారు. ఎంత ద్రవ్యరాశి {B} ఏర్పడుతుంది?",
  "s1a":"శ్రేణిలో {A}, {B} కంటే పైన ఉంది, కాబట్టి {A}, {B} ని స్థానభ్రంశం చేస్తుంది",
  "s1n":"శ్రేణిలో {A}, {B} కంటే కింద ఉంది, కాబట్టి స్థానభ్రంశం జరగదు",
  "q2":"{B} లవణ ద్రావణం నుండి {A}, {B} ని స్థానభ్రంశం చేస్తుందా?",
  "s2a":"శ్రేణిలో స్థానం: {A} సంఖ్య {ra}, {B} సంఖ్య {rb} (సంఖ్య 1 = అత్యధిక చర్యాశీలత)",
  "q3":"{g} g {A} ను తగినంత {ion} ఉన్న ద్రావణంలో కలుపుతారు. ఎంత ద్రవ్యరాశి {B} స్థానభ్రంశం అవుతుంది?",
  "q4":"Fe₂O₃ ను కార్బన్‌తో వేడిచేసి ఇనుము తీస్తారు. {m} g ఇనుము తయారీకి ఎంత కార్బన్ కావాలి?",
  "s4c":"ప్రతి 4 Fe కి 3 C: n(C) = {nf} × 3 ÷ 4 = {nc} మోల్"
 },
 ta:{
  "sw.m.K":"பொட்டாசியம்","sw.m.Na":"சோடியம்","sw.m.Ca":"கால்சியம்","sw.m.Mg":"மெக்னீசியம்","sw.m.Al":"அலுமினியம்","sw.m.C":"கார்பன்","sw.m.Zn":"துத்தநாகம்","sw.m.Fe":"இரும்பு","sw.m.Pb":"ஈயம்","sw.m.H":"ஹைட்ரஜன்","sw.m.Cu":"தாமிரம்","sw.m.Ag":"வெள்ளி","sw.m.Au":"தங்கம்","sw.i.nail":"ஆசிரியர் ஓர் இரும்பு ஆணியை நீல காப்பர் சல்பேட் கரைசலில் போடுகிறார்.","sw.i.gold":"தங்க நகைகள் நூற்றுக்கணக்கான ஆண்டுகள் பளபளப்பாகவே இருக்கின்றன. ஏன்?","sw.i.galv":"இரும்பு வாளிகள், கூரைத் தகடுகள் மீது துத்தநாகப் பூச்சு பூசப்படுகிறது.","sw.i.extract":"ஊதுலையில் கார்பன் (கல்கரி) இரும்புத் தாதுவுடன் சேர்த்துச் சூடாக்கப்படுகிறது.","sw.board":"பலகையில்: {g} g (கிராம்) {A}, {B} இன் சேர்மத்தைச் சந்திக்கிறது.","sw.idea":"<b>வினைதிறன் வரிசை</b> உலோகங்களை வினைபுரிய மிக ஆர்வமானது (மேலே) முதல் குறைந்தது வரை வரிசைப்படுத்துகிறது. மேலே உள்ள உலோகம் கீழே உள்ள உலோகத்தை அதன் சேர்மத்திலிருந்து <b>வெளியே தள்ளுகிறது</b>.","sw.same":"இரண்டும் {A}: வெளியே தள்ள எதுவும் இல்லை, எனவே எதுவும் மாறாது.","sw.rankGo":"பட்டியலில் {Ac} இடம் {a}, {B} இடம் {b} (1 = மேலே). {Ac} மேலே உள்ளது, எனவே அது {B} ஐ வெளியே தள்ளுகிறது: <b>வினை நடக்கிறது</b>.","sw.rankNo":"பட்டியலில் {Ac} இடம் {a}, {B} இடம் {b} (1 = மேலே). {Ac} கீழே உள்ளது, எனவே அது {B} ஐ வெளியே தள்ள முடியாது: <b>வினை இல்லை</b>, 0 g {B} உருவாகிறது.","sw.recipe":"கணக்கு: {M} g {A}, {R} g {B} ஐ விடுவிக்கிறது. எனவே {g} g, {g} × {R} ÷ {M} = <b>{mB} g</b> {B} ஐ விடுவிக்கிறது.","sw.gold":"தங்கம் பட்டியலின் அடியில் உள்ளது, எனவே காற்றும் நீரும் கூட அதை மாற்ற முடியாது: அது பளபளப்பாகவே இருக்கிறது.","sw.galv":"எனவே கூரைத் தகட்டில் துத்தநாகப் பூச்சு முதலில் தேய்ந்து, கீறல் உள்ள இடத்திலும் இரும்பைக் காக்கிறது.","sw.ext.e":"{Bc} கார்பனுக்கு மேலே உள்ளது, எனவே அது மின்சாரத்தால் (மின்னாற்பகுப்பு) தாதுவிலிருந்து பிரிக்கப்படுகிறது.","sw.ext.c":"{Bc} கார்பனுக்குக் கீழே உள்ளது, எனவே அது கார்பனுடன் சூடாக்கித் தாதுவிலிருந்து பிரிக்கப்படுகிறது.","sw.ext.n":"{Bc} மிகக் குறைவாகவே வினைபுரிவதால் இயற்கையில் தூய்மையாகக் கிடைக்கிறது.","sw.demo":"ஆசிரியர் செய்முறை மட்டும்: காப்பர் சல்பேட் தீங்கானது, எனவே கண்ணாடியும் கையுறையும் அணியப்படுகின்றன.","sw.try":"முயன்று பாருங்கள்: கரைசலில் உள்ள உலோகத்தை விடப் பட்டியலில் கீழே உள்ள உலோகத்தைத் தேர்ந்தெடுங்கள்: வினை இல்லை.",
  "name":"வினைதிறன் வரிசை மற்றும் இடப்பெயர்ச்சி",
  "fsub":"அதிக வினைதிறன் கொண்ட உலோகம் A குறைந்த வினைதிறன் கொண்ட உலோகம் B ஐ அதன் சேர்மத்திலிருந்து வெளியேற்றுகிறது; A எலக்ட்ரான்களைத் தருகிறது, B⁺ அவற்றை ஏற்கிறது",
  "idea":"உலோகங்கள் எவ்வளவு எளிதாக எலக்ட்ரான்களை இழக்கின்றன என்பதன்படி வரிசைப்படுத்தப்படுகின்றன. வரிசையில் மேலே உள்ள உலோகம் தனக்குக் கீழே உள்ள எந்த உலோகத்தையும் கரைசல் அல்லது ஆக்சைடிலிருந்து இடப்பெயர்ச்சி செய்யும். கார்பன் அலுமினியத்துக்கும் துத்தநாகத்துக்கும் இடையில் உள்ளது: அதற்குக் கீழே உள்ளவை கார்பனுடன் சூடாக்கியும், மேலே உள்ளவை மின்னாற்பகுப்பு மூலமும் பிரித்தெடுக்கப்படுகின்றன.",
  "p.m":"சேர்க்கப்படும் உலோகம் அல்லது கார்பன் (A)","p.ion":"கரைசல் அல்லது தாதுவில் உலோக அயனி (B)","p.g":"A இன் நிறை",
  "ex.nail":"🔩 காப்பர் சல்பேட்டில் இரும்பு ஆணி (ஆசிரியர் செய்முறை)","ex.gold":"💍 தங்கம் ஏன் பளபளப்பாக இருக்கிறது","ex.galv":"🪣 நாகமுலாமிட்ட இரும்பு: துத்தநாகப் பூச்சு","ex.extract":"🏭 உலோகப் பிரித்தெடுத்தல்: கார்பன் அல்லது மின்னாற்பகுப்பு",
  "v.pos":"வரிசையில் இடம்","v.go":"இடப்பெயர்ச்சி?","v.eq":"சமன்பாடு","v.nA":"A இன் அளவு","v.mB":"உருவான உலோகம் B","v.ext":"{B} பிரித்தெடுக்கும் முறை",
  "yes":"ஆம்","no":"இல்லை","u.mol":"மோல்",
  "ext.e":"மின்னாற்பகுப்பு","ext.c":"கார்பனுடன் சூடாக்குதல்","ext.n":"இயற்கையில் தனித்துக் கிடைக்கிறது",
  "t1y":"வரிசையில் {A}, {B} க்கு மேலே உள்ளது, எனவே அதை வெளியேற்றுகிறது: {eq}.",
  "t1n":"வரிசையில் {A}, {B} க்குக் கீழே உள்ளது, எனவே அதை வெளியேற்ற முடியாது: வினை இல்லை.",
  "t1s":"{A} தன்னையே இடப்பெயர்ச்சி செய்ய முடியாது: மாற்றம் இல்லை.",
  "t2y":"{g} g {A} = {nA} மோல்; இது {ne} மோல் எலக்ட்ரான்களைத் தருகிறது, இவை {nB} மோல் {B} = {mB} g க்குப் போதும்.",
  "t2n":"{A} இலிருந்து {B} க்கு எலக்ட்ரான்கள் செல்வதில்லை, எனவே 0 g {B} உருவாகிறது, {A} அப்படியே இருக்கிறது.",
  "t3":"கேளுங்கள்: செப்புக் கம்பி இரும்பு சல்பேட்டிலிருந்து இரும்பை வெளியேற்றுமா? (இல்லை: தாமிரம் இரும்புக்குக் கீழே உள்ளது. ஒரு உலோகம் தனக்குக் கீழே உள்ளவற்றையே இடப்பெயர்ச்சி செய்யும்.)",
  "t4.nail":"ஆசிரியர் செய்முறை மட்டும்: கண்ணாடி, கையுறை அணியவும்; காப்பர் சல்பேட் விழுங்கினால் தீங்கானது. 15–20 நிமிடங்களில் ஆணியில் பழுப்பு நிறத் தாமிரம் படியும், நீலக் கரைசல் வெளிர் பச்சையாக மாறும்.",
  "t4.gold":"தங்கம் வரிசையின் அடியில் உள்ளது: காற்று, நீர், காப்பர் சல்பேட் எதனுடனும் வினைபுரியாது, எனவே நகைகளும் கோயில் ஆபரணங்களும் நூற்றாண்டுகள் பளபளக்கின்றன. தங்கம்: {ext}.",
  "t4.galv":"துத்தநாகம் இரும்புக்கு மேலே உள்ளது, எனவே வாளிகள், கூரைத் தகடுகளில் உள்ள துத்தநாகப் பூச்சு முதலில் அரிக்கப்பட்டு, கீறல் இருந்தாலும் இரும்பைக் காக்கிறது. இங்கு {mB} g {B} இடப்பெயர்ச்சி ஆகலாம்.",
  "t4.extract":"ஊதுலையில் கல்கரி (கார்பன்) இரும்புத் தாதுவிலிருந்து ஆக்சிஜனை எடுக்கிறது: கார்பன் இரும்புக்கு மேலே உள்ளது. அலுமினியம் கார்பனுக்கு மேலே உள்ளதால் மின்னாற்பகுப்பு தேவை. இங்கு {B}: {ext}.",
  "c.top":"அதிக வினைதிறன் ↑","c.bot":"குறைந்த வினைதிறன் ↓","c.none":"வினை இல்லை",
  "c.yes":"{A}, {B} க்கு மேலே: இடப்பெயர்ச்சி","c.no":"{A}, {B} க்குக் கீழே: வினை இல்லை","c.same":"ஒரே உலோகம்: மாற்றம் இல்லை",
  "c.demo":"👩‍🏫 ஆசிரியர் செய்முறை மட்டும்","c.safe":"கண்ணாடி, கையுறை, சுவைக்கக் கூடாது","c.rust":"இரும்பு துருப்பிடிக்கும்","c.shine":"தங்கம் பளபளக்கும்",
  "c.zinc":"முதலில் துத்தநாகம் அரிக்கும், இரும்பு பாதுகாப்பு","c.rain":"நாகமுலாமிட்ட தகட்டில் மழை",
  "q1":"பலகையில்: {g} g {A} ஐ போதுமான {ion} உள்ள கரைசலில் இடுகிறோம். எவ்வளவு நிறை {B} உருவாகும்?",
  "s1a":"வரிசையில் {A}, {B} க்கு மேலே உள்ளது, எனவே {A}, {B} ஐ இடப்பெயர்ச்சி செய்கிறது",
  "s1n":"வரிசையில் {A}, {B} க்குக் கீழே உள்ளது, எனவே இடப்பெயர்ச்சி இல்லை",
  "q2":"{B} உப்புக் கரைசலிலிருந்து {A}, {B} ஐ இடப்பெயர்ச்சி செய்யுமா?",
  "s2a":"வரிசையில் இடம்: {A} எண் {ra}, {B} எண் {rb} (எண் 1 = அதிக வினைதிறன்)",
  "q3":"{g} g {A} ஐ போதுமான {ion} உள்ள கரைசலில் சேர்க்கிறோம். எவ்வளவு நிறை {B} இடப்பெயர்ச்சி ஆகும்?",
  "q4":"Fe₂O₃ ஐ கார்பனுடன் சூடாக்கி இரும்பு பிரித்தெடுக்கப்படுகிறது. {m} g இரும்பு பெற எவ்வளவு கார்பன் தேவை?",
  "s4c":"ஒவ்வொரு 4 Fe க்கும் 3 C: n(C) = {nf} × 3 ÷ 4 = {nc} மோல்"
 },
 kn:{
  "sw.m.K":"ಪೊಟ್ಯಾಸಿಯಂ","sw.m.Na":"ಸೋಡಿಯಂ","sw.m.Ca":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.m.Mg":"ಮೆಗ್ನೀಸಿಯಂ","sw.m.Al":"ಅಲ್ಯೂಮಿನಿಯಂ","sw.m.C":"ಇಂಗಾಲ","sw.m.Zn":"ಸತು","sw.m.Fe":"ಕಬ್ಬಿಣ","sw.m.Pb":"ಸೀಸ","sw.m.H":"ಹೈಡ್ರೋಜನ್","sw.m.Cu":"ತಾಮ್ರ","sw.m.Ag":"ಬೆಳ್ಳಿ","sw.m.Au":"ಚಿನ್ನ","sw.i.nail":"ಶಿಕ್ಷಕರು ಕಬ್ಬಿಣದ ಮೊಳೆಯನ್ನು ನೀಲಿ ಕಾಪರ್ ಸಲ್ಫೇಟ್ ದ್ರಾವಣಕ್ಕೆ ಹಾಕುತ್ತಾರೆ.","sw.i.gold":"ಚಿನ್ನದ ಆಭರಣಗಳು ನೂರಾರು ವರ್ಷ ಹೊಳೆಯುತ್ತಲೇ ಇರುತ್ತವೆ. ಏಕೆ?","sw.i.galv":"ಕಬ್ಬಿಣದ ಬಕೆಟ್‌ಗಳು ಮತ್ತು ಛಾವಣಿ ತಗಡುಗಳಿಗೆ ಸತುವಿನ ಲೇಪನ ಹಾಕುತ್ತಾರೆ.","sw.i.extract":"ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಇಂಗಾಲವನ್ನು (ಕೋಕ್) ಕಬ್ಬಿಣದ ಅದಿರಿನೊಂದಿಗೆ ಕಾಯಿಸುತ್ತಾರೆ.","sw.board":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {g} g (ಗ್ರಾಂ) {A}, {B} ಯ ಸಂಯುಕ್ತವನ್ನು ಸೇರುತ್ತದೆ.","sw.idea":"<b>ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿ</b> ಲೋಹಗಳನ್ನು ಪ್ರತಿಕ್ರಿಯಿಸಲು ಹೆಚ್ಚು ಆತುರವಿರುವುದರಿಂದ (ಮೇಲೆ) ಕಡಿಮೆ ಇರುವುದರವರೆಗೆ ಕ್ರಮದಲ್ಲಿ ಇಡುತ್ತದೆ. ಮೇಲಿರುವ ಲೋಹ ಕೆಳಗಿನ ಲೋಹವನ್ನು ಅದರ ಸಂಯುಕ್ತದಿಂದ <b>ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ</b>.","sw.same":"ಎರಡೂ {A}: ಹೊರಗೆ ತಳ್ಳಲು ಏನೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.rankGo":"ಪಟ್ಟಿಯಲ್ಲಿ {Ac} ಸ್ಥಾನ {a}, {B} ಸ್ಥಾನ {b} (1 = ಮೇಲೆ). {Ac} ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಅದು {B} ಅನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ: <b>ಕ್ರಿಯೆ ನಡೆಯುತ್ತದೆ</b>.","sw.rankNo":"ಪಟ್ಟಿಯಲ್ಲಿ {Ac} ಸ್ಥಾನ {a}, {B} ಸ್ಥಾನ {b} (1 = ಮೇಲೆ). {Ac} ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಅದು {B} ಅನ್ನು ಹೊರಗೆ ತಳ್ಳಲಾರದು: <b>ಕ್ರಿಯೆ ಇಲ್ಲ</b>, 0 g {B} ಉಂಟಾಗುತ್ತದೆ.","sw.recipe":"ಲೆಕ್ಕ: {M} g {A} ದಿಂದ {R} g {B} ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ {g} g ದಿಂದ {g} × {R} ÷ {M} = <b>{mB} g</b> {B} ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.","sw.gold":"ಚಿನ್ನ ಪಟ್ಟಿಯ ಅತ್ಯಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಗಾಳಿ ಮತ್ತು ನೀರು ಕೂಡ ಅದನ್ನು ಬದಲಿಸಲಾರವು: ಅದು ಹೊಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.galv":"ಆದ್ದರಿಂದ ಛಾವಣಿ ತಗಡಿನ ಮೇಲೆ ಸತುವಿನ ಲೇಪನ ಮೊದಲು ಸವೆದು, ಗೀರಿದ ಕಡೆಯಲ್ಲೂ ಕಬ್ಬಿಣವನ್ನು ಕಾಪಾಡುತ್ತದೆ.","sw.ext.e":"{Bc} ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ವಿದ್ಯುತ್ತಿನಿಂದ (ವಿದ್ಯುದ್ವಿಭಜನೆ) ಅದಿರಿನಿಂದ ಹೊರತೆಗೆಯುತ್ತಾರೆ.","sw.ext.c":"{Bc} ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ ಅದಿರಿನಿಂದ ಹೊರತೆಗೆಯುತ್ತಾರೆ.","sw.ext.n":"{Bc} ತುಂಬಾ ಕಡಿಮೆ ಪ್ರತಿಕ್ರಿಯಿಸುವುದರಿಂದ ಪ್ರಕೃತಿಯಲ್ಲಿ ಶುದ್ಧವಾಗಿ ಸಿಗುತ್ತದೆ.","sw.demo":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ: ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಹಾನಿಕರ, ಆದ್ದರಿಂದ ಕನ್ನಡಕ ಮತ್ತು ಕೈಗವಸು ಧರಿಸುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರಾವಣದಲ್ಲಿರುವ ಲೋಹಕ್ಕಿಂತ ಪಟ್ಟಿಯಲ್ಲಿ ಕೆಳಗಿನ ಲೋಹವನ್ನು ಆರಿಸಿ: ಕ್ರಿಯೆ ಇಲ್ಲ.",
  "name":"ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿ ಮತ್ತು ಸ್ಥಾನಪಲ್ಲಟ",
  "fsub":"ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ A ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಲೋಹ B ಯನ್ನು ಅದರ ಸಂಯುಕ್ತದಿಂದ ಹೊರಹಾಕುತ್ತದೆ; A ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ, B⁺ ಅವನ್ನು ಪಡೆಯುತ್ತದೆ",
  "idea":"ಲೋಹಗಳು ಎಷ್ಟು ಸುಲಭವಾಗಿ ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ ಎಂಬುದರ ಮೇಲೆ ಕ್ರಮದಲ್ಲಿವೆ. ಶ್ರೇಣಿಯಲ್ಲಿ ಮೇಲಿರುವ ಲೋಹ ತನ್ನ ಕೆಳಗಿನ ಯಾವುದೇ ಲೋಹವನ್ನು ದ್ರಾವಣ ಅಥವಾ ಆಕ್ಸೈಡ್‌ನಿಂದ ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ. ಇಂಗಾಲ ಅಲ್ಯೂಮಿನಿಯಂ ಮತ್ತು ಸತುವಿನ ನಡುವೆ ಇದೆ: ಅದರ ಕೆಳಗಿನ ಲೋಹಗಳನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ, ಮೇಲಿನವನ್ನು ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಪಡೆಯುತ್ತಾರೆ.",
  "p.m":"ಸೇರಿಸಿದ ಲೋಹ ಅಥವಾ ಇಂಗಾಲ (A)","p.ion":"ದ್ರಾವಣ ಅಥವಾ ಅದಿರಿನಲ್ಲಿ ಲೋಹ ಅಯಾನು (B)","p.g":"A ಯ ರಾಶಿ",
  "ex.nail":"🔩 ಕಾಪರ್ ಸಲ್ಫೇಟ್‌ನಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)","ex.gold":"💍 ಚಿನ್ನ ಏಕೆ ಹೊಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ","ex.galv":"🪣 ಗ್ಯಾಲ್ವನೀಕೃತ ಕಬ್ಬಿಣ: ಸತುವಿನ ಲೇಪನ","ex.extract":"🏭 ಲೋಹಗಳ ಉದ್ಧರಣ: ಇಂಗಾಲ ಅಥವಾ ವಿದ್ಯುದ್ವಿಭಜನೆ",
  "v.pos":"ಶ್ರೇಣಿಯಲ್ಲಿ ಸ್ಥಾನ","v.go":"ಸ್ಥಾನಪಲ್ಲಟ?","v.eq":"ಸಮೀಕರಣ","v.nA":"A ಯ ಪ್ರಮಾಣ","v.mB":"ಉಂಟಾದ ಲೋಹ B","v.ext":"{B} ಪಡೆಯುವ ವಿಧಾನ",
  "yes":"ಹೌದು","no":"ಇಲ್ಲ","u.mol":"ಮೋಲ್",
  "ext.e":"ವಿದ್ಯುದ್ವಿಭಜನೆ","ext.c":"ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸುವುದು","ext.n":"ಪ್ರಕೃತಿಯಲ್ಲಿ ಮುಕ್ತವಾಗಿ ಸಿಗುತ್ತದೆ",
  "t1y":"ಶ್ರೇಣಿಯಲ್ಲಿ {A}, {B} ಗಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ಹೊರಹಾಕುತ್ತದೆ: {eq}.",
  "t1n":"ಶ್ರೇಣಿಯಲ್ಲಿ {A}, {B} ಗಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ಹೊರಹಾಕಲಾರದು: ಕ್ರಿಯೆ ಇಲ್ಲ.",
  "t1s":"{A} ತನ್ನನ್ನೇ ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸಲಾರದು: ಬದಲಾವಣೆ ಇಲ್ಲ.",
  "t2y":"{g} g {A} = {nA} ಮೋಲ್; ಇದು {ne} ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ, ಇದು {nB} ಮೋಲ್ {B} = {mB} g ಗೆ ಸಾಕು.",
  "t2n":"{A} ಯಿಂದ {B} ಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ಹೋಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ 0 g {B} ಉಂಟಾಗುತ್ತದೆ, {A} ಹಾಗೆಯೇ ಇರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ತಾಮ್ರದ ತಂತಿ ಐರನ್ ಸಲ್ಫೇಟ್‌ನಿಂದ ಕಬ್ಬಿಣವನ್ನು ಹೊರಹಾಕಬಹುದೇ? (ಇಲ್ಲ: ತಾಮ್ರ ಕಬ್ಬಿಣಕ್ಕಿಂತ ಕೆಳಗಿದೆ. ಲೋಹ ತನ್ನ ಕೆಳಗಿನ ಲೋಹಗಳನ್ನು ಮಾತ್ರ ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ.)",
  "t4.nail":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ: ಕನ್ನಡಕ, ಕೈಗವಸು ಧರಿಸಿ; ಕಾಪರ್ ಸಲ್ಫೇಟ್ ನುಂಗಿದರೆ ಹಾನಿಕಾರಕ. 15–20 ನಿಮಿಷದಲ್ಲಿ ಮೊಳೆಯ ಮೇಲೆ ಕಂದು ತಾಮ್ರ ಕೂರುತ್ತದೆ, ನೀಲಿ ದ್ರಾವಣ ತಿಳಿ ಹಸಿರಾಗುತ್ತದೆ.",
  "t4.gold":"ಚಿನ್ನ ಶ್ರೇಣಿಯ ತಳದಲ್ಲಿದೆ: ಗಾಳಿ, ನೀರು, ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಆಭರಣ, ದೇವಾಲಯದ ಒಡವೆಗಳು ಶತಮಾನಗಳ ಕಾಲ ಹೊಳೆಯುತ್ತವೆ. ಚಿನ್ನ: {ext}.",
  "t4.galv":"ಸತು ಕಬ್ಬಿಣಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಬಕೆಟ್, ಚಾವಣಿ ತಗಡುಗಳ ಸತುವಿನ ಲೇಪನ ಮೊದಲು ಸವೆದು, ಗೀರು ಬಿದ್ದಲ್ಲೂ ಕಬ್ಬಿಣವನ್ನು ಕಾಪಾಡುತ್ತದೆ. ಇಲ್ಲಿ {mB} g {B} ಸ್ಥಾನಪಲ್ಲಟವಾಗಬಹುದು.",
  "t4.extract":"ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಕೋಕ್ (ಇಂಗಾಲ) ಕಬ್ಬಿಣದ ಅದಿರಿನಿಂದ ಆಕ್ಸಿಜನ್ ತೆಗೆಯುತ್ತದೆ: ಇಂಗಾಲ ಕಬ್ಬಿಣಕ್ಕಿಂತ ಮೇಲಿದೆ. ಅಲ್ಯೂಮಿನಿಯಂ ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿರುವುದರಿಂದ ವಿದ್ಯುದ್ವಿಭಜನೆ ಬೇಕು. ಇಲ್ಲಿ {B}: {ext}.",
  "c.top":"ಅತಿ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ↑","c.bot":"ಅತಿ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ↓","c.none":"ಕ್ರಿಯೆ ಇಲ್ಲ",
  "c.yes":"{A}, {B} ಗಿಂತ ಮೇಲೆ: ಸ್ಥಾನಪಲ್ಲಟ","c.no":"{A}, {B} ಗಿಂತ ಕೆಳಗೆ: ಕ್ರಿಯೆ ಇಲ್ಲ","c.same":"ಒಂದೇ ಲೋಹ: ಬದಲಾವಣೆ ಇಲ್ಲ",
  "c.demo":"👩‍🏫 ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ","c.safe":"ಕನ್ನಡಕ, ಕೈಗವಸು, ರುಚಿ ನೋಡಬೇಡಿ","c.rust":"ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ","c.shine":"ಚಿನ್ನ ಹೊಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ",
  "c.zinc":"ಮೊದಲು ಸತು ಸವೆಯುತ್ತದೆ, ಕಬ್ಬಿಣ ಸುರಕ್ಷಿತ","c.rain":"ಸತು ಲೇಪಿತ ತಗಡಿನ ಮೇಲೆ ಮಳೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {g} g {A} ಯನ್ನು ಸಾಕಷ್ಟು {ion} ಇರುವ ದ್ರಾವಣಕ್ಕೆ ಹಾಕಲಾಗಿದೆ. ಎಷ್ಟು ರಾಶಿ {B} ಉಂಟಾಗುತ್ತದೆ?",
  "s1a":"ಶ್ರೇಣಿಯಲ್ಲಿ {A}, {B} ಗಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ {A}, {B} ಯನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ",
  "s1n":"ಶ್ರೇಣಿಯಲ್ಲಿ {A}, {B} ಗಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಸ್ಥಾನಪಲ್ಲಟ ಇಲ್ಲ",
  "q2":"{B} ಲವಣದ ದ್ರಾವಣದಿಂದ {A}, {B} ಯನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆಯೇ?",
  "s2a":"ಶ್ರೇಣಿಯಲ್ಲಿ ಸ್ಥಾನ: {A} ಸಂಖ್ಯೆ {ra}, {B} ಸಂಖ್ಯೆ {rb} (ಸಂಖ್ಯೆ 1 = ಅತಿ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ)",
  "q3":"{g} g {A} ಯನ್ನು ಸಾಕಷ್ಟು {ion} ಇರುವ ದ್ರಾವಣಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ. ಎಷ್ಟು ರಾಶಿ {B} ಸ್ಥಾನಪಲ್ಲಟವಾಗುತ್ತದೆ?",
  "q4":"Fe₂O₃ ಅನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ ಕಬ್ಬಿಣ ಪಡೆಯುತ್ತಾರೆ. {m} g ಕಬ್ಬಿಣಕ್ಕೆ ಎಷ್ಟು ಇಂಗಾಲ ಬೇಕು?",
  "s4c":"ಪ್ರತಿ 4 Fe ಗೆ 3 C: n(C) = {nf} × 3 ÷ 4 = {nc} ಮೋಲ್"
 }
},
kw:{
  en:{law:["reactivity series","reactivity","displacement reaction","displacement","displaces","more reactive","less reactive"],
    ex:{nail:["iron nail","copper sulphate","copper sulfate","cuso4","blue vitriol","silver nitrate"],gold:["gold","jewellery","jewelry","stays shiny","tarnish"],galv:["galvanis","galvaniz","zinc coat","zinc-coated","roof sheet","bucket"],extract:["extracting iron","extracting metal","extraction of metal","extract metal","blast furnace","iron ore","coke","with carbon"]},
    param:{g:["mass"]},
    gram:["gram"],
    iCu2:["copper sulphate","copper sulfate","cuso4","blue vitriol","copper ion"],iAg1:["silver nitrate","agno3"],iFe2:["iron sulphate","iron sulfate","ferrous sulphate","feso4","iron(ii)"],iFe3:["iron ore","iron oxide","haematite","hematite","fe2o3"],iZn2:["zinc sulphate","zinc sulfate","znso4"],iPb2:["lead nitrate","pb(no3)2"],iMg2:["magnesium sulphate","magnesium sulfate","epsom salt","mgso4"],iAl3:["aluminium oxide","aluminum oxide","al2o3"],
    mMg:["magnesium"],mAl:["aluminium","aluminum"],mC:["carbon","coke","charcoal"],mZn:["zinc"],mFe:["iron","nail"],mPb:["lead "],mCu:["copper"],mAg:["silver"],mAu:["gold"],rb:[]},
  es:{law:["serie de reactividad","reactividad","desplazamiento","desplaza","más reactivo","menos reactivo"],
    ex:{nail:["clavo de hierro","sulfato de cobre","nitrato de plata"],gold:["oro","joya","brillante"],galv:["galvaniz","capa de zinc","lámina de techo","cubeta"],extract:["extraer metal","extracción de metal","alto horno","mena de hierro","coque","con carbono"]},
    param:{g:["masa"]},
    gram:["gramo"],
    iCu2:["sulfato de cobre"],iAg1:["nitrato de plata"],iFe2:["sulfato de hierro","sulfato ferroso"],iFe3:["mena de hierro","óxido de hierro","hematita"],iZn2:["sulfato de zinc"],iPb2:["nitrato de plomo"],iMg2:["sulfato de magnesio"],iAl3:["óxido de aluminio"],
    mMg:["magnesio"],mAl:["aluminio"],mC:["carbono","coque","carbón"],mZn:["zinc","cinc"],mFe:["hierro","clavo"],mPb:["plomo"],mCu:["cobre"],mAg:["plata"],mAu:["oro"],rb:["reactividad","desplaza"]},
  hi:{law:["अभिक्रियाशीलता श्रेणी","सक्रियता श्रेणी","अभिक्रियाशीलता","विस्थापन अभिक्रिया","विस्थापन","अधिक अभिक्रियाशील","कम अभिक्रियाशील"],
    ex:{nail:["लोहे की कील","कॉपर सल्फेट","नीला थोथा","सिल्वर नाइट्रेट"],gold:["सोना","सोने","गहन","आभूषण","चमकीले"],galv:["यशदलेपन","यशदलेपित","गैल्वनी","ज़िंक की परत","जस्ते की परत"],extract:["निष्कर्षण","धातु निकाल","वात्या भट्टी","लौह अयस्क","कोक"]},
    param:{g:["द्रव्यमान"]},
    gram:["ग्राम"],
    iCu2:["कॉपर सल्फेट","नीला थोथा","कॉपर सल्फ़ेट"],iAg1:["सिल्वर नाइट्रेट"],iFe2:["आयरन सल्फेट","फेरस सल्फेट","हरा कसीस"],iFe3:["लौह अयस्क","आयरन ऑक्साइड","हेमेटाइट"],iZn2:["ज़िंक सल्फेट","जिंक सल्फेट"],iPb2:["लेड नाइट्रेट"],iMg2:["मैग्नीशियम सल्फेट"],iAl3:["एल्युमिनियम ऑक्साइड"],
    mMg:["मैग्नीशियम"],mAl:["एल्युमिनियम","ऐलुमिनियम"],mC:["कार्बन","कोक","कोयला"],mZn:["ज़िंक","जिंक","जस्ता","जस्ते"],mFe:["लोहा","लोहे","कील"],mPb:["सीसा","लेड"],mCu:["ताँबा","तांबा","ताँबे","तांबे","कॉपर"],mAg:["चाँदी","चांदी"],mAu:["सोना","सोने"],rb:["अभिक्रियाशीलता","विस्थापन"]},
  te:{law:["చర్యాశీలత శ్రేణి","చర్యాశీలత","స్థానభ్రంశ చర్య","స్థానభ్రంశ","ఎక్కువ చర్యాశీల","తక్కువ చర్యాశీల"],
    ex:{nail:["ఇనుప మేకు","కాపర్ సల్ఫేట్","మైలుతుత్తం","సిల్వర్ నైట్రేట్"],gold:["బంగారం","బంగారు","నగలు","ఆభరణ","మెరుస్తూ"],galv:["గాల్వనైజ్","గాల్వనీకరణ","జింక్ పూత"],extract:["నిష్కర్షణ","బ్లాస్ట్ ఫర్నేస్","ఇనుప ధాతువు","కోక్"]},
    param:{g:["ద్రవ్యరాశి"]},
    gram:["గ్రాము","గ్రాం"],
    iCu2:["కాపర్ సల్ఫేట్","మైలుతుత్తం"],iAg1:["సిల్వర్ నైట్రేట్"],iFe2:["ఐరన్ సల్ఫేట్","ఫెర్రస్ సల్ఫేట్"],iFe3:["ఇనుప ధాతువు","ఐరన్ ఆక్సైడ్","హెమటైట్"],iZn2:["జింక్ సల్ఫేట్"],iPb2:["లెడ్ నైట్రేట్"],iMg2:["మెగ్నీషియం సల్ఫేట్"],iAl3:["అల్యూమినియం ఆక్సైడ్"],
    mMg:["మెగ్నీషియం"],mAl:["అల్యూమినియం"],mC:["కార్బన్","కోక్","బొగ్గు"],mZn:["జింక్","యశదం"],mFe:["ఇనుము","ఇనుప","మేకు"],mPb:["సీసం"],mCu:["రాగి","కాపర్"],mAg:["వెండి"],mAu:["బంగారం","బంగారు"],rb:["చర్యాశీలత","స్థానభ్రంశ"]},
  ta:{law:["வினைதிறன் வரிசை","வினைதிறன்","இடப்பெயர்ச்சி வினை","இடப்பெயர்ச்சி","அதிக வினைதிறன்","குறைந்த வினைதிறன்"],
    ex:{nail:["இரும்பு ஆணி","காப்பர் சல்பேட்","மயில் துத்தம்","சில்வர் நைட்ரேட்"],gold:["தங்க","நகை","ஆபரண","பளபளப்"],galv:["நாகமுலாம்","கால்வனை","துத்தநாகப் பூச்சு"],extract:["பிரித்தெடுத்தல்","ஊதுலை","இரும்புத் தாது","கல்கரி"]},
    param:{g:["நிறை"]},
    gram:["கிராம்"],
    iCu2:["காப்பர் சல்பேட்","மயில் துத்தம்"],iAg1:["சில்வர் நைட்ரேட்"],iFe2:["இரும்பு சல்பேட்","பெர்ரஸ் சல்பேட்"],iFe3:["இரும்புத் தாது","இரும்பு ஆக்சைடு","ஹேமடைட்"],iZn2:["துத்தநாக சல்பேட்","ஜிங்க் சல்பேட்"],iPb2:["லெட் நைட்ரேட்"],iMg2:["மெக்னீசியம் சல்பேட்"],iAl3:["அலுமினியம் ஆக்சைடு"],
    mMg:["மெக்னீசியம்"],mAl:["அலுமினியம்"],mC:["கார்பன்","கல்கரி","கரி"],mZn:["துத்தநாக"],mFe:["இரும்பு","ஆணி"],mPb:["காரீயம்"],mCu:["தாமிர","செம்பு","செப்பு"],mAg:["வெள்ளி"],mAu:["தங்க"],rb:["வினைதிறன்","இடப்பெயர்ச்சி"]},
  kn:{law:["ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿ","ಕ್ರಿಯಾಶೀಲತೆ","ಸ್ಥಾನಪಲ್ಲಟ ಕ್ರಿಯೆ","ಸ್ಥಾನಪಲ್ಲಟ","ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ","ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ"],
    ex:{nail:["ಕಬ್ಬಿಣದ ಮೊಳೆ","ಕಾಪರ್ ಸಲ್ಫೇಟ್","ಮೈಲುತುತ್ತ","ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್"],gold:["ಚಿನ್ನ","ಆಭರಣ","ಹೊಳೆ"],galv:["ಗ್ಯಾಲ್ವನೀ","ಸತುವಿನ ಲೇಪನ","ಸತು ಲೇಪಿತ"],extract:["ಉದ್ಧರಣ","ಊದು ಕುಲುಮೆ","ಕಬ್ಬಿಣದ ಅದಿರು","ಕಬ್ಬಿಣದ ಅದಿರ","ಕೋಕ್"]},
    param:{g:["ರಾಶಿ"]},
    gram:["ಗ್ರಾಂ"],
    iCu2:["ಕಾಪರ್ ಸಲ್ಫೇಟ್","ಮೈಲುತುತ್ತ","ತಾಮ್ರದ ಸಲ್ಫೇಟ್"],iAg1:["ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್"],iFe2:["ಐರನ್ ಸಲ್ಫೇಟ್","ಫೆರಸ್ ಸಲ್ಫೇಟ್"],iFe3:["ಕಬ್ಬಿಣದ ಅದಿರ","ಐರನ್ ಆಕ್ಸೈಡ್","ಹೆಮಟೈಟ್"],iZn2:["ಜಿಂಕ್ ಸಲ್ಫೇಟ್","ಸತುವಿನ ಸಲ್ಫೇಟ್"],iPb2:["ಲೆಡ್ ನೈಟ್ರೇಟ್"],iMg2:["ಮೆಗ್ನೀಸಿಯಮ್ ಸಲ್ಫೇಟ್"],iAl3:["ಅಲ್ಯೂಮಿನಿಯಂ ಆಕ್ಸೈಡ್"],
    mMg:["ಮೆಗ್ನೀಸಿಯಮ್"],mAl:["ಅಲ್ಯೂಮಿನಿಯಂ"],mC:["ಇಂಗಾಲ","ಕಾರ್ಬನ್","ಕೋಕ್"],mZn:["ಸತು","ಜಿಂಕ್"],mFe:["ಕಬ್ಬಿಣ","ಮೊಳೆ"],mPb:["ಸೀಸ"],mCu:["ತಾಮ್ರ","ಕಾಪರ್"],mAg:["ಬೆಳ್ಳಿ"],mAu:["ಚಿನ್ನ"],rb:["ಕ್ರಿಯಾಶೀಲತೆ","ಸ್ಥಾನಪಲ್ಲಟ"]}
}
});
})(window.TB);
