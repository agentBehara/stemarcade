// Simple Chemical Cells (fruit cells, metal pairs, electrochemical series, ion bridge, batteries, fuel cells) — STEM Arcade Teacher Board
// topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js. Safety: fruit cells and metal pairs are
// teacher-supervised demonstrations or this simulation; nothing here takes a battery apart.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='chemcell', tx=TB.tr(ID);
// school electrochemical series (V, standard values, most reactive first); a real fruit cell gives about 80 % of the series value
const MET=['Mg','Zn','Fe','Pb','Cu','Ag'], E={Mg:-2.37,Zn:-0.76,Fe:-0.44,Pb:-0.13,Cu:0.34,Ag:0.80}, ION={Mg:'Mg²⁺',Zn:'Zn²⁺',Fe:'Fe²⁺',Pb:'Pb²⁺',Cu:'Cu²⁺',Ag:'Ag⁺'};
const COL={Mg:'#cfd8dc',Zn:'#90a4ae',Fe:'#8d6e63',Pb:'#607d8b',Cu:'#e67e22',Ag:'#eceff1'};
const MODES=['🍋 🥔','🔩 ΔV','🪜 E','🌉 ‖','🔋 ×n','⛽ H₂ + O₂'], MK=['fruit','pair','series','bridge','batt','fuel'];
const FR=0.8, FUEL=1.23, FUELW=0.7;
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), mode=MK[m], a=MET.includes(p.a)?p.a:'Zn', b=MET.includes(p.b)?p.b:'Cu';
  const n=(mode==='fruit'||mode==='batt'||mode==='fuel')?clamp(Math.round(+p.n||1),1,6):1;
  const ea=E[a], eb=E[b], neg=ea<=eb?a:b, pos=ea<=eb?b:a, same=a===b&&mode!=='fuel';
  const v1=mode==='fuel'?FUEL:Math.abs(eb-ea), real=mode==='fuel'?FUELW:mode==='fruit'?v1*FR:v1;
  return {m,mode,a,b,n,ea,eb,en:E[neg],ep:E[pos],neg,pos,same,v1,real,tot:n*real}; }
const sg=v=>(v>0?'+':'')+fmt(v);
function strip(c,x,y0,y1,s){ c.fillStyle=COL[s]; c.fillRect(x-8,y0,16,y1-y0); c.strokeStyle='#37474f'; c.lineWidth=2; c.strokeRect(x-8,y0,16,y1-y0); }
function line(c,pts,col,w){ c.strokeStyle=col; c.lineWidth=w||4; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); }
function dots(c,pts,u,k,col){ let L=0; const seg=[]; for(let i=1;i<pts.length;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d; }
  for(let j=0;j<k;j++){ let s=((j/k+u)%1)*L, i=0; while(i<seg.length-1&&s>seg[i]){ s-=seg[i]; i++; } const f=seg[i]?Math.min(1,s/seg[i]):0;
    c.fillStyle=col; c.beginPath(); c.arc(pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f,5,0,7); c.fill(); } }
function meter(c,x,y,v){ c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,36,0,7); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=4; c.stroke();
  c.fillStyle=THEME.ink; c.font='900 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(v)+' V',x,y); }
TB.topic({
id:ID, subj:'chem', ord:81, short:'Zn | Cu ≈ 1.1 V',
hint:[],
route:[{re:'fruit cells?|potato (cells?|clocks?)|metal pairs?|pairs? of metals|two different metals|electrochemical series|ion bridge|simple (chemical )?cells?|chemical cells? (and|&) batter|pila de fruta|par de metales|dos metales distintos|serie electroquímica|puente iónico|celda simple|फल सेल|धातु युग्म|विद्युत रासायनिक श्रेणी|आयन सेतु|పండు ఘట|లోహ జంట|విద్యుత్ రసాయన శ్రేణి|అయాన్ వారధి|பழ மின்கல|உலோக இணை|மின்வேதி வரிசை|அயனிப் பால|ಹಣ್ಣಿನ ಕೋಶ|ಲೋಹ ಜೋಡಿ|ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ|ಅಯಾನ್ ಸೇತುವೆ',kw:'cc',s:12}],
formula:'V = E₊ − E₋ &nbsp;·&nbsp; n cells: V = n × V₁',
params:{ m:{l:'p.m',choice:MODES}, a:{l:'p.a',choice:MET}, b:{l:'p.b',choice:MET}, n:{l:'p.n',u:'',min:1,max:6,step:1} },
examples:[
  {id:'lemon',set:{m:MODES[0],a:'Zn',b:'Cu',n:1}},
  {id:'potato',set:{m:MODES[0],a:'Zn',b:'Cu',n:3}},
  {id:'pair',set:{m:MODES[1],a:'Mg',b:'Cu',n:1}},
  {id:'series',set:{m:MODES[2],a:'Fe',b:'Cu',n:1}},
  {id:'bridge',set:{m:MODES[3],a:'Zn',b:'Cu',n:1}},
  {id:'watch',set:{m:MODES[4],a:'Zn',b:'Ag',n:1}},
  {id:'fuel',set:{m:MODES[5],a:'Zn',b:'Cu',n:4}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.m'),tx('mode.'+r.mode)]];
  if(r.mode==='fuel') return v.concat([[tx('v.eq'),'2H₂ + O₂ → 2H₂O'],[tx('v.cell'),'1.23 V'],[tx('v.work'),'≈ 0.7 V'],[tx('p.n'),String(r.n)],[tx('v.tot'),'≈ '+fmt(r.tot)+' V']]);
  v.push([tx('v.metals'),tx('mt.'+r.a)+' + '+tx('mt.'+r.b)]);
  if(r.same) return v.concat([[tx('v.tot'),'0 V']]);
  v.push([tx('v.neg'),tx('mt.'+r.neg)],[tx('v.cell'),fmt(r.ep)+' − ('+fmt(r.en)+') = '+fmt(r.v1)+' V']);
  if(r.mode==='fruit') v.push([tx('v.fruit'),'≈ '+fmt(r.real)+' V']);
  if(r.n>1||r.mode==='batt') v.push([tx('p.n'),String(r.n)]);
  v.push([tx('v.tot'),(r.mode==='fruit'?'≈ ':'')+fmt(r.tot)+' V']); return v; },
simple(p,r,ex){ const mt=k=>tx('mt.'+k), A=mt(r.a), B=mt(r.b), out=[], fr=ex.id==='potato'?'potato':'lemon';
  out.push({fruit:`Strips of ${A} and ${B} are pushed into ${r.n===1?'a '+fr:r.n+' '+fr+(fr==='potato'?'es':'s')+' joined in a row'} and linked by a wire.`,
    pair:`Strips of ${A} and ${B} stand in salt water, joined by a wire and a voltmeter (a meter for electric push).`,
    series:`To rank metals, each one is tested against copper in salt water. Here: ${A} and ${B}.`,
    bridge:`${A.replace(/^./,c=>c.toUpperCase())} and ${B} stand in two beakers, joined by a wire and an ion bridge (paper soaked in salt water).`,
    batt:r.n>1?`A battery is made of ${r.n} cells in a row, each with ${A} and ${B}.`:`A watch button cell is one cell made with ${A} and ${B}.`,
    fuel:r.n>1?`A hydrogen bus runs on a stack of ${r.n} fuel cells.`:'A hydrogen bus runs on fuel cells. Here we look at just one.'}[r.mode]);
  if(r.mode==='fuel'){
    out.push('A <b>fuel cell</b> joins hydrogen gas with oxygen from the air to make only water. The <b>electrons</b> (tiny charged bits) it frees flow round a wire as electricity.');
    out.push(`One cell pushes about ${fmt(FUELW)} V (volts: how hard the electricity is pushed) while working.`+(r.n>1?` ${r.n} cells in a row add up: ${r.n} × ${fmt(FUELW)} = <b>about ${fmt(r.tot)} V</b>.`:''));
    out.push('It keeps working as long as hydrogen is supplied; the only exhaust is water vapour.');
    out.push('Try it: change "cells in series" and watch the total voltage add up.'); return out; }
  out.push('A <b>cell</b> needs two different metals in a liquid that conducts (like lemon juice). The more reactive metal gives away <b>electrons</b> (tiny charged bits), which flow through the wire.');
  if(r.same){ out.push(`Both strips are ${A}: there is no difference, so the cell gives <b>0 V</b> (volts). A cell needs two different metals.`);
    out.push('Try it: change one metal and watch the voltage appear.'); return out; }
  out.push(`${mt(r.neg).replace(/^./,c=>c.toUpperCase())} is more reactive than ${mt(r.pos)}, so it gives away electrons: it is the <b>negative (−)</b> end.`);
  out.push(`Each metal has a number on the reactivity ladder: ${mt(r.neg)} ${fmt(r.en)} V, ${mt(r.pos)} ${fmt(r.ep)} V. The gap is ${fmt(r.ep)} − (${fmt(r.en)}) = <b>${fmt(r.v1)} V</b> (volts: the push of the electricity).`
    +(r.mode==='fruit'?` A real ${fr} gives a bit less, about ${fmt(r.real)} V.`:''));
  if(r.n>1) out.push(`${r.n} cells in a row add up: ${r.n} × ${fmt(r.real)} = <b>${r.mode==='fruit'?'about ':''}${fmt(r.tot)} V</b>.`);
  if(r.mode==='batt') out.push('Used cells go to battery recycling. Never cut open a real battery.');
  out.push(r.mode==='fruit'||r.mode==='batt'?'Try it: change "cells in series" and watch the total voltage add up; or pick metals further apart on the ladder.'
    :'Try it: pick two metals far apart on the ladder, like magnesium and silver, and watch the voltage grow.');
  return out; },
talk(p,r,ex){ const a={a:tx('mt.'+r.a),neg:tx('mt.'+r.neg),pos:tx('mt.'+r.pos),en:fmt(r.en),ep:fmt(r.ep),v:fmt(r.v1),r:fmt(r.real),n:r.n,tot:fmt(r.tot)};
  const first=r.mode==='fuel'?[tx('fuel1'),tx('fuel2',a)]:r.same?[tx('t.same',a),tx('k.pair')]:[tx('t1',a),tx(r.mode==='fruit'?'t2.fruit':r.n>1?'t2n':'t2',a)];
  return first.concat([tx('k.'+r.mode),tx('q.'+r.mode),tx('x.'+ex.id)]); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const md=r.mode, u=t>=999?0.35:(t*0.35)%1, live=!r.same, ecol='#29b6f6';
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  // right: the electrochemical series, the two chosen metals highlighted
  label(c,tx('c.series'),788,38,THEME.gold,15);
  MET.forEach((s,i)=>{ const y=84+i*46, on=md!=='fuel'&&(s===r.a||s===r.b); c.fillStyle=on?'rgba(255,193,7,0.38)':'rgba(128,128,128,0.14)'; rr(c,652,y-18,272,36,8); c.fill();
    c.fillStyle=COL[s]; c.beginPath(); c.arc(674,y,11,0,7); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=1.5; c.stroke();
    c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,694,y); c.textAlign='right'; c.fillText(sg(E[s])+' V',910,y); });
  if(md!=='fuel'&&!r.same){ const y1=84+MET.indexOf(r.neg)*46, y2=84+MET.indexOf(r.pos)*46; c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(938,y1); c.lineTo(938,y2); c.stroke();
    label(c,'ΔV = '+fmt(r.v1)+' V',788,350,THEME.good,15); }
  label(c,'↑ '+tx('c.more'),788,386,THEME.muted,13); label(c,'↓ '+tx('c.less'),788,416,THEME.muted,13);
  label(c,tx('mode.'+md),316,38,THEME.gold,15);
  if(md==='fruit'){
    const n=r.n, w=560/n, rx=Math.min(80,w*0.42), ry=Math.min(64,rx*0.8), cy=340, top=cy-ry-34, pot=ex.id==='potato';
    const nx=i=>36+w*(i+0.5)-rx*0.42, px=i=>36+w*(i+0.5)+rx*0.42;
    for(let i=0;i<n;i++){ const cx=36+w*(i+0.5); c.fillStyle=pot?'#a1887f':'#fdd835'; c.beginPath(); c.ellipse(cx,cy,rx,ry,0,0,7); c.fill(); c.strokeStyle=pot?'#6d4c41':'#f9a825'; c.lineWidth=3; c.stroke();
      strip(c,nx(i),top,cy+ry*0.4,r.neg); strip(c,px(i),top,cy+ry*0.4,r.pos);
      if(i<n-1) line(c,[[px(i),top],[px(i),top-18],[nx(i+1),top-18],[nx(i+1),top]],THEME.ink,3); }
    const pts=[[nx(0),top],[nx(0),96],[px(n-1),96],[px(n-1),top]]; line(c,pts,THEME.ink,4); if(live) dots(c,pts,u,10,ecol); meter(c,316,96,r.tot);
    label(c,'− '+r.neg,nx(0),cy+ry+22,THEME.vel,14); label(c,r.pos+' +',px(n-1),cy+ry+22,THEME.force,14);
  } else if(md==='pair'||md==='series'){
    if(md==='pair'){ c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(160,250,312,150); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(156,210); c.lineTo(156,404); c.lineTo(476,404); c.lineTo(476,210); c.stroke();
      const xa=r.a===r.neg?240:392, xb=r.a===r.neg?392:240; strip(c,xa,190,380,r.a); strip(c,xb,190,380,r.b);
      const xn=240, xp=392, pts=[[xn,190],[xn,100],[xp,100],[xp,190]]; line(c,pts,THEME.ink,4); if(live) dots(c,pts,u,8,ecol); meter(c,316,100,r.tot);
      label(c,tx('c.salt'),316,384,THEME.vel,14); label(c,'− '+(r.same?r.a:r.neg),xn,150,THEME.vel,14); label(c,(r.same?r.b:r.pos)+' +',xp,150,THEME.force,14); }
    else { // each metal paired with copper: bar = voltage with copper
      label(c,tx('c.vsCu'),316,74,THEME.ink,14); const base=380;
      MET.forEach((s,i)=>{ const v=Math.abs(E.Cu-E[s]), h=v/2.71*230*(t>=999?1:clamp(0.4+u*1.2,0.4,1)), x=60+i*92, on=s===r.a||s===r.b;
        c.fillStyle=on?THEME.gold:s==='Ag'?'rgba(239,83,80,0.6)':'rgba(79,195,247,0.6)'; c.fillRect(x,base-h,56,h);
        if(on){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x,base-h,56,h); }
        label(c,s,x+28,base+20,THEME.ink,15); label(c,fmt(v)+' V',x+28,Math.max(100,base-h-16),THEME.ink,13); });
      line(c,[[44,base],[596,base]],THEME.muted,2); label(c,tx('c.cuneg'),316,base+48,THEME.force,13); }
  } else if(md==='bridge'){
    [[56,r.neg],[356,r.pos]].forEach(([x,s],k)=>{ c.fillStyle=k?'rgba(66,165,245,0.35)':'rgba(176,190,197,0.4)'; c.fillRect(x+4,270,192,130); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(x,230); c.lineTo(x,404); c.lineTo(x+200,404); c.lineTo(x+200,230); c.stroke();
      strip(c,x+60,190,380,s); label(c,ION[s],x+140,370,THEME.ink,14); });
    c.strokeStyle='rgba(255,255,255,0.75)'; c.lineWidth=18; c.beginPath(); c.moveTo(196,330); c.lineTo(196,236); c.lineTo(416,236); c.lineTo(416,330); c.stroke();
    c.strokeStyle='#bcaaa4'; c.lineWidth=12; c.stroke(); if(live) dots(c,[[416,320],[416,236],[196,236],[196,320]],(u*0.7)%1,6,'#ab47bc');
    label(c,tx('c.bridge'),306,212,'#ab47bc',14);
    const pts=[[116,190],[116,96],[416,96],[416,190]]; line(c,[[116,190],[116,96],[282,96]],THEME.ink,4); line(c,[[350,96],[416,96],[416,190]],THEME.ink,4); if(live) dots(c,pts,u,8,ecol); meter(c,316,96,r.tot);
    label(c,'− '+(r.same?r.a:r.neg),116,150,THEME.vel,14); label(c,'+ '+(r.same?r.b:r.pos),476,150,THEME.force,14);
  } else if(md==='batt'){
    const n=r.n, w=Math.min(110,520/n), x0=316-n*w/2, y=270;
    for(let i=0;i<n;i++){ const x=x0+i*w; c.fillStyle='#455a64'; rr(c,x+4,y-40,w-14,80,10); c.fill(); c.fillStyle='#c0a060'; c.fillRect(x+w-10,y-12,8,24);
      c.fillStyle='#fff'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(r.real)+' V',x+w/2-4,y); c.fillText('−',x+16,y-26); c.fillText('+',x+w-22,y-26); }
    const pts=[[x0+4,y],[x0-20,y],[x0-20,110],[x0+n*w+16,110],[x0+n*w+16,y],[x0+n*w-2,y]]; line(c,pts,THEME.ink,4);
    const glow=clamp(r.tot/9,0,1); c.fillStyle='rgba(255,235,59,'+(0.15+0.75*glow*(t>=999?1:0.8+0.2*Math.sin(t*5)))+')'; c.beginPath(); c.arc(316,110,30,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    if(live) dots(c,pts,1-u,10,ecol);
    label(c,'= '+fmt(r.tot)+' V',316,380,THEME.gold,18); label(c,r.neg+' | '+r.pos,316,410,THEME.muted,13);
  } else { // fuel cell outline: H₂ in, air in, water out, electrons round the wire
    c.fillStyle='#546e7a'; rr(c,150,200,330,180,16); c.fill(); c.fillStyle='rgba(129,212,250,0.35)'; c.fillRect(300,212,30,156);
    c.fillStyle='#90a4ae'; c.fillRect(170,212,110,156); c.fillRect(350,212,110,156);
    label(c,'H₂ →',96,250,THEME.ink,15); label(c,'← O₂ ('+tx('c.air')+')',540,250,THEME.ink,14); label(c,'H₂O ↓',480,410,'#29b6f6',15);
    for(let k=0;k<6;k++){ const q=t>=999?k/6:((t*0.6+k/6)%1); c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(190+q*80,240+(k%3)*40,6,0,7); c.fill(); c.beginPath(); c.arc(440-q*80,260+(k%3)*36,6,0,7); c.fill();
      c.fillStyle='#29b6f6'; c.beginPath(); c.arc(410,384+q*30,4,0,7); c.fill(); }
    const pts=[[226,200],[226,100],[404,100],[404,200]]; line(c,[[226,200],[226,100],[282,100]],THEME.ink,4); line(c,[[350,100],[404,100],[404,200]],THEME.ink,4); dots(c,pts,u,8,ecol); meter(c,316,100,r.tot);
    label(c,'× '+r.n,520,330,THEME.gold,16);
  }
  if(live&&md!=='batt') label(c,'e⁻ → '+tx('c.elec'),118,58,ecol,13);
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 21px '+CF; c.textAlign='center'; c.textBaseline='middle';
  const sum=md==='fuel'?tx('c.sumf',{v:'0.7',n:r.n,tot:fmt(r.tot)}):r.same?tx('c.none'):tx('c.sum',{neg:r.neg,pos:r.pos,v:fmt(r.real),n:r.n,tot:fmt(r.tot)});
  c.fillText(sum,480,486,900);
},
problems(p,r,ex){ const cur={from:true};
  if(r.mode==='fuel'){ cur.q=tx('q1f',{n:r.n}); cur.steps=[tx('s1f'),'V = '+r.n+' × 0.7 = '+fmt(r.tot)+' V']; cur.ans='≈ '+fmt(r.tot)+' V'; }
  else { cur.q=tx('q1',{a:tx('mt.'+r.a),b:tx('mt.'+r.b),ea:sg(r.ea),eb:sg(r.eb),n:r.n});
    if(r.same){ cur.steps=[fmt(r.ea)+' − ('+fmt(r.eb)+') = 0 V',tx('a.same')]; cur.ans='0 V'; }
    else { cur.steps=[tx('s1a',{neg:tx('mt.'+r.neg)}),'V₁ = '+fmt(r.ep)+' − ('+fmt(r.en)+') = '+fmt(r.v1)+' V'];
      if(r.mode==='fruit') cur.steps.push(tx('s.fruit',{v:fmt(r.v1),r:fmt(r.real)}));
      cur.steps.push('V = '+r.n+' × '+fmt(r.real)+' = '+fmt(r.tot)+' V'); cur.ans=r.neg+' (−); '+(r.mode==='fruit'?'≈ ':'')+fmt(r.tot)+' V'; } }
  const prs=[['Mg','Cu'],['Zn','Cu'],['Fe','Cu'],['Pb','Cu'],['Zn','Ag'],['Mg','Zn'],['Zn','Fe'],['Fe','Ag']], i1=pick([0,1,2,3,4,5,6,7]), i2=(i1+pick([1,2,3,4,5]))%8;
  const P=k=>{ const [x,y]=prs[k]; return {s:tx('mt.'+x)+' + '+tx('mt.'+y),v:Math.abs(E[y]-E[x]),x,y}; }, A=P(i1), B=P(i2), big=A.v>=B.v?A:B;
  const q2={q:tx('q2',{p1:A.s,p2:B.s}),steps:[A.s+': '+fmt(E[A.y])+' − ('+fmt(E[A.x])+') = '+fmt(A.v)+' V',B.s+': '+fmt(E[B.y])+' − ('+fmt(E[B.x])+') = '+fmt(B.v)+' V'],ans:tx('a2',{p:big.s})};
  const [v3,need]=pick([[1.5,3],[1.5,6],[1.5,9],[2,6],[2,12],[1.2,6],[1.2,12],[1.5,4.5]]), k3=Math.round(need/v3);
  const q3={q:tx('q3',{need:fmt(need),v:fmt(v3)}),steps:[tx('s3'),fmt(need)+' ÷ '+fmt(v3)+' = '+k3],ans:tx('a3',{k:k3})};
  const xs=pick([['Mg','Fe'],['Zn','Pb'],['Fe','Zn'],['Pb','Mg'],['Zn','Fe'],['Fe','Pb']]), vx=E.Cu-E[xs[0]], vy=E.Cu-E[xs[1]];
  const q4={q:tx('q4',{vx:fmt(vx),vy:fmt(vy)}),steps:[tx('s4'),'X: '+fmt(vx)+' V, Y: '+fmt(vy)+' V'],ans:tx('a4',{m:vx>vy?'X':'Y'})};
  const k5=pick(['1','2','3','4']), A5={1:'ans.fc',2:'ans.bt',3:'ans.both',4:'ans.fc'}[k5];
  const q5={q:tx('q5',{s:tx('f.'+k5)}),steps:[tx('s5a'),tx('s5b')],ans:tx(A5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const raw=' '+x.raw.toLowerCase()+' ', found=[];
  MET.forEach(s=>{ let at=-1; (KW['n'+s]||[]).forEach(w=>{ const i=raw.indexOf(w); if(i>=0&&(at<0||i<at)) at=i; });
    const m=raw.match(new RegExp('(^|[^a-z])'+s.toLowerCase()+'(?![a-z])')); if(m){ const i=m.index; if(at<0||i<at) at=i; } if(at>=0) found.push([at,s]); });
  found.sort((u,v)=>u[0]-v[0]);
  if(found[0]) setP('a',found[0][1],tx('p.a')+' = '+tx('mt.'+found[0][1])); if(found[1]) setP('b',found[1][1],tx('p.b')+' = '+tx('mt.'+found[1][1]));
  const cnt=nums.find(n=>!n.kind&&n.v>=1&&n.v<=6&&Number.isInteger(n.v)&&has(raw.slice(n.at+1,n.at+40),KW.cnt)); if(cnt){ cnt.kind='used'; setP('n',cnt.v); } },
tests:[
  ["en","fruit cell demo: a lemon with zinc and copper strips","lemon",{"m":"🍋 🥔","a":"Zn","b":"Cu","n":1}],
  ["en","potato clock: 3 potatoes in series with zinc and copper, fruit cells","potato",{"m":"🍋 🥔","n":3,"a":"Zn","b":"Cu"}],
  ["en","metal pair in salt water: magnesium and copper, voltage vs reactivity","pair",{"m":"🔩 ΔV","a":"Mg","b":"Cu"}],
  ["en","electrochemical series from experiments: iron and copper","series",{"m":"🪜 E","a":"Fe","b":"Cu"}],
  ["en","two beakers joined by an ion bridge, zinc and copper","bridge",{"m":"🌉 ‖","a":"Zn","b":"Cu"}],
  ["en","watch button cell: zinc and silver, simple cells in series","watch",{"m":"🔋 ×n","a":"Zn","b":"Ag"}],
  ["en","simple cells outline: hydrogen and oxygen cell, only water comes out, 4 cells","fuel",{"m":"⛽ H₂ + O₂","n":4}],
  ["es","pila de fruta: limón con tiras de zinc y cobre","lemon",{"m":"🍋 🥔","a":"Zn","b":"Cu"}],
  ["es","par de metales en agua salada: magnesio y cobre","pair",{"m":"🔩 ΔV","a":"Mg","b":"Cu"}],
  ["es","puente iónico entre dos vasos, zinc y cobre","bridge",{"m":"🌉 ‖"}],
  ["hi","फल सेल: नींबू में जस्ता और ताँबा","lemon",{"m":"🍋 🥔","a":"Zn","b":"Cu"}],
  ["hi","धातु युग्म: मैग्नीशियम और ताँबा नमक के पानी में","pair",{"m":"🔩 ΔV","a":"Mg","b":"Cu"}],
  ["te","పండు ఘటం: బంగాళదుంప గడియారం, 3 బంగాళదుంపలు","potato",{"m":"🍋 🥔","n":3}],
  ["te","విద్యుత్ రసాయన శ్రేణి: ఇనుము మరియు రాగి","series",{"m":"🪜 E","a":"Fe","b":"Cu"}],
  ["ta","பழ மின்கலம்: எலுமிச்சையில் துத்தநாகம், தாமிரம்","lemon",{"m":"🍋 🥔","a":"Zn","b":"Cu"}],
  ["ta","அயனிப் பாலம் கொண்ட இரண்டு முகவைகள்","bridge",{"m":"🌉 ‖"}],
  ["kn","ಲೋಹ ಜೋಡಿ: ಮೆಗ್ನೀಸಿಯಮ್ ಮತ್ತು ತಾಮ್ರ ಉಪ್ಪು ನೀರಿನಲ್ಲಿ","pair",{"m":"🔩 ΔV","a":"Mg","b":"Cu"}],
  ["kn","ಗಡಿಯಾರದ ಗುಂಡಿ ಕೋಶ: ಸತು ಮತ್ತು ಬೆಳ್ಳಿ","watch",{"a":"Zn","b":"Ag"}],
  ["es","celdas simples: celda de hidrógeno y oxígeno, solo sale agua","fuel",{"m":"⛽ H₂ + O₂"}]
],
i18n:{
 en:{
  "name":"Simple Chemical Cells & Batteries",
  "fsub":"two different metals in an electrolyte make a cell; the more reactive metal is the negative terminal, and the further apart the metals are in the electrochemical series, the bigger the voltage",
  "idea":"Put two different metals into a liquid that conducts (an electrolyte, such as lemon juice or salt water) and join them with a wire: that is a cell. The more reactive metal loses electrons, and they flow through the wire to the less reactive metal. The further apart the two metals are in the electrochemical series, the bigger the voltage. Cells joined in series make a battery, and their voltages add up.",
  "p.m":"what to show","p.a":"metal 1","p.b":"metal 2","p.n":"cells in series",
  "mode.fruit":"fruit cell","mode.pair":"metal pair and voltage","mode.series":"electrochemical series","mode.bridge":"two beakers and an ion bridge","mode.batt":"battery: cells in series","mode.fuel":"hydrogen fuel cell (outline)",
  "ex.lemon":"🍋 Lemon cell (class demo)","ex.potato":"🥔 Potato clock (science fair)","ex.pair":"🔩 Metal pairs in salt water (lab)","ex.series":"🪜 Ranking metals with a voltmeter","ex.bridge":"🌉 Two beakers and an ion bridge","ex.watch":"⌚ Watch button cell","ex.fuel":"🚌 Hydrogen bus (fuel cell outline)",
  "mt.Mg":"magnesium","mt.Zn":"zinc","mt.Fe":"iron","mt.Pb":"lead","mt.Cu":"copper","mt.Ag":"silver",
  "v.metals":"metals","v.neg":"negative terminal (−)","v.cell":"one cell (series values)","v.fruit":"one real fruit cell (about 80 %)","v.tot":"total voltage","v.work":"one cell while working","v.eq":"reaction",
  "t.same":"Both strips are {a}: 0 V. A cell needs two different metals.",
  "t1":"{neg} is more reactive than {pos}, so {neg} loses electrons and becomes the negative terminal (−). Electrons flow through the wire from {neg} to {pos}.",
  "t2":"In the series {neg} is {en} V and {pos} is {ep} V, so the cell gives {ep} − ({en}) = {v} V.",
  "t2n":"One cell gives {ep} − ({en}) = {v} V. {n} cells in series give {n} × {v} = {tot} V.",
  "t2.fruit":"The series values give {v} V; a real fruit cell gives a bit less, about {r} V. {n} fruit cells in series give about {tot} V.",
  "fuel1":"Hydrogen goes in on one side and oxygen from the air on the other. They react to make only water, and the electrons go round the outside wire.",
  "fuel2":"One cell gives at most 1.23 V, about 0.7 V while working. A stack of {n} cells gives about {tot} V; a bus uses hundreds of cells.",
  "k.fruit":"The fruit juice is the electrolyte: it lets charged particles (ions) move between the metals. The metals, not the fruit, decide the voltage.",
  "k.pair":"The bigger the difference in reactivity, the bigger the voltage: magnesium and copper give more than iron and copper.",
  "k.series":"Pair each metal with copper and measure the voltage. Ranking the metals by it gives the electrochemical series.",
  "k.bridge":"Electrons travel through the wire; ions travel through the ion bridge (paper soaked in salt solution) to complete the circuit.",
  "k.batt":"A battery is cells joined in series. A battery stops when a reactant is used up. Rechargeable cells can be reversed by charging; others cannot.",
  "k.fuel":"A fuel cell does not run flat like a battery: it keeps working while hydrogen and oxygen are supplied. Making hydrogen and storing it safely are the hard parts.",
  "q.fruit":"Ask: does a bigger lemon give a bigger voltage? (No: the metals decide the voltage; size changes how much current it can give.)",
  "q.pair":"Ask: what voltage would two copper strips give, and why?",
  "q.series":"Ask: with silver, copper becomes the negative terminal. What does that tell you about silver?",
  "q.bridge":"Ask: what happens to the reading if the ion bridge is lifted out? (It drops to 0: the circuit is broken.)",
  "q.batt":"Ask: how many 1.5 V cells make a 9 V battery?",
  "q.fuel":"Ask: why is a hydrogen bus clean at the exhaust, but not always clean overall?",
  "x.lemon":"Class demo set up by the teacher, with clean strips; nobody eats the fruit afterwards. Never cut open a real battery.",
  "x.potato":"Three potatoes in series can run a small clock that needs very little current.",
  "x.pair":"Salt water works as the electrolyte. The more reactive metal slowly corrodes as it gives up electrons.",
  "x.series":"This is how the series is built in school: the same copper partner, a different metal each time, and compare the readings.",
  "x.bridge":"Each metal sits in a solution of its own ions. The ion bridge stops the two solutions mixing but lets ions flow.",
  "x.watch":"A watch button cell (zinc and silver oxide) gives about 1.55 V for years. Used cells go to battery recycling, never in the bin or a fire.",
  "x.fuel":"Hydrogen buses already run in some cities. The only exhaust is water vapour.",
  "c.series":"electrochemical series","c.more":"more reactive","c.less":"less reactive","c.salt":"salt water","c.bridge":"ion bridge","c.elec":"electrons","c.air":"air","c.vsCu":"voltage with copper","c.cuneg":"with silver, copper is (−)",
  "c.none":"same metal on both sides: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: about {v} V × {n} = {tot} V",
  "q1":"A cell is made from {a} ({ea} V) and {b} ({eb} V). Which metal is the negative terminal, and what voltage do {n} such cells in series give?",
  "q1f":"A stack of {n} hydrogen fuel cells works at about 0.7 V per cell. What is the total voltage?",
  "s1f":"Cells in series: add the voltages.","s1a":"The more reactive metal ({neg}) is the negative terminal.","s.fruit":"A fruit cell gives about 80 %: {v} × 0.8 ≈ {r} V.","a.same":"Both strips are the same metal, so there is no voltage.",
  "q2":"Which pair gives the bigger voltage: {p1} or {p2}?","a2":"{p}: these metals are further apart in the series",
  "q3":"A toy needs {need} V. Each cell gives {v} V. How many cells must be joined in series?","s3":"Cells in series add their voltages, so divide.","a3":"{k} cells",
  "q4":"Paired with copper, metal X gives {vx} V and metal Y gives {vy} V. Which metal is more reactive?","s4":"A bigger voltage with copper means the metal is further above copper in the series.","a4":"metal {m}",
  "q5":"Fuel cell, battery or both? “{s}”","f.1":"It keeps working as long as fuel is supplied.","f.2":"It goes flat when its chemicals are used up.","f.3":"It turns chemical energy into electrical energy.","f.4":"Its only waste product is water.",
  "s5a":"A fuel cell is fed all the time; a battery holds a fixed amount of chemicals.","s5b":"Both use a reaction that pushes electrons round a circuit.","ans.fc":"a fuel cell","ans.bt":"a battery","ans.both":"both"
 },
 es:{
  "name":"Pilas químicas sencillas y baterías",
  "fsub":"dos metales distintos en un electrolito forman una pila; el metal más reactivo es el polo negativo, y cuanto más separados estén en la serie electroquímica, mayor es el voltaje",
  "idea":"Pon dos metales distintos en un líquido que conduzca (un electrolito, como zumo de limón o agua salada) y únelos con un cable: eso es una pila. El metal más reactivo pierde electrones, que viajan por el cable hasta el metal menos reactivo. Cuanto más separados estén los dos metales en la serie electroquímica, mayor es el voltaje. Varias pilas en serie forman una batería y sus voltajes se suman.",
  "p.m":"qué mostrar","p.a":"metal 1","p.b":"metal 2","p.n":"pilas en serie",
  "mode.fruit":"pila de fruta","mode.pair":"par de metales y voltaje","mode.series":"serie electroquímica","mode.bridge":"dos vasos y un puente iónico","mode.batt":"batería: pilas en serie","mode.fuel":"pila de combustible de hidrógeno (idea general)",
  "ex.lemon":"🍋 Pila de limón (demostración en clase)","ex.potato":"🥔 Reloj de papas (feria de ciencias)","ex.pair":"🔩 Pares de metales en agua salada (laboratorio)","ex.series":"🪜 Ordenar metales con un voltímetro","ex.bridge":"🌉 Dos vasos y un puente iónico","ex.watch":"⌚ Pila de botón de reloj","ex.fuel":"🚌 Autobús de hidrógeno (idea general)",
  "mt.Mg":"magnesio","mt.Zn":"zinc","mt.Fe":"hierro","mt.Pb":"plomo","mt.Cu":"cobre","mt.Ag":"plata",
  "v.metals":"metales","v.neg":"polo negativo (−)","v.cell":"una pila (valores de la serie)","v.fruit":"una pila de fruta real (≈ 80 %)","v.tot":"voltaje total","v.work":"una celda en funcionamiento","v.eq":"reacción",
  "t.same":"Las dos tiras son de {a}: 0 V. Una pila necesita dos metales distintos.",
  "t1":"El {neg} es más reactivo que el {pos}, así que el {neg} pierde electrones y es el polo negativo (−). Los electrones viajan por el cable del {neg} al {pos}.",
  "t2":"En la serie el {neg} vale {en} V y el {pos} vale {ep} V, así que la pila da {ep} − ({en}) = {v} V.",
  "t2n":"Una pila da {ep} − ({en}) = {v} V. {n} pilas en serie dan {n} × {v} = {tot} V.",
  "t2.fruit":"Los valores de la serie dan {v} V; una pila de fruta real da algo menos, unos {r} V. {n} pilas de fruta en serie dan unos {tot} V.",
  "fuel1":"El hidrógeno entra por un lado y el oxígeno del aire por el otro. Reaccionan y solo forman agua; los electrones recorren el cable exterior.",
  "fuel2":"Una celda da como máximo 1.23 V, unos 0.7 V mientras trabaja. Una pila de {n} celdas da unos {tot} V; un autobús usa cientos de celdas.",
  "k.fruit":"El zumo de la fruta es el electrolito: deja que las partículas con carga (iones) se muevan entre los metales. Los metales, no la fruta, deciden el voltaje.",
  "k.pair":"Cuanto mayor es la diferencia de reactividad, mayor es el voltaje: magnesio y cobre dan más que hierro y cobre.",
  "k.series":"Une cada metal con cobre y mide el voltaje. Al ordenar los metales por ese valor se obtiene la serie electroquímica.",
  "k.bridge":"Los electrones viajan por el cable; los iones viajan por el puente iónico (papel empapado en disolución salina) y cierran el circuito.",
  "k.batt":"Una batería son pilas unidas en serie. Deja de funcionar cuando se gasta un reactivo. Las recargables se invierten al cargarlas; las demás no.",
  "k.fuel":"Una pila de combustible no se agota como una batería: sigue funcionando mientras reciba hidrógeno y oxígeno. Lo difícil es producir el hidrógeno y almacenarlo con seguridad.",
  "q.fruit":"Pregunta: ¿un limón más grande da más voltaje? (No: los metales deciden el voltaje; el tamaño cambia cuánta corriente puede dar.)",
  "q.pair":"Pregunta: ¿qué voltaje darían dos tiras de cobre y por qué?",
  "q.series":"Pregunta: con plata, el cobre pasa a ser el polo negativo. ¿Qué nos dice eso de la plata?",
  "q.bridge":"Pregunta: ¿qué pasa con la lectura si se quita el puente iónico? (Baja a 0: el circuito se abre.)",
  "q.batt":"Pregunta: ¿cuántas pilas de 1.5 V forman una batería de 9 V?",
  "q.fuel":"Pregunta: ¿por qué un autobús de hidrógeno es limpio en el escape, pero no siempre en total?",
  "x.lemon":"Demostración preparada por el docente, con tiras limpias; nadie se come la fruta después. Nunca abras una batería real.",
  "x.potato":"Tres papas en serie pueden hacer funcionar un relojito que necesita muy poca corriente.",
  "x.pair":"El agua salada sirve de electrolito. El metal más reactivo se corroe poco a poco al ceder electrones.",
  "x.series":"Así se construye la serie en el colegio: siempre el mismo compañero de cobre, un metal distinto cada vez, y se comparan las lecturas.",
  "x.bridge":"Cada metal está en una disolución de sus propios iones. El puente iónico evita que se mezclen, pero deja pasar iones.",
  "x.watch":"Una pila de botón de reloj (zinc y óxido de plata) da unos 1.55 V durante años. Las pilas usadas van al reciclaje, nunca a la basura ni al fuego.",
  "x.fuel":"Ya hay autobuses de hidrógeno en algunas ciudades. Por el escape solo sale vapor de agua.",
  "c.series":"serie electroquímica","c.more":"más reactivo","c.less":"menos reactivo","c.salt":"agua salada","c.bridge":"puente iónico","c.elec":"electrones","c.air":"aire","c.vsCu":"voltaje con cobre","c.cuneg":"con plata, el cobre es (−)",
  "c.none":"el mismo metal a ambos lados: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: unos {v} V × {n} = {tot} V",
  "q1":"Una pila se hace con {a} ({ea} V) y {b} ({eb} V). ¿Qué metal es el polo negativo y qué voltaje dan {n} pilas iguales en serie?",
  "q1f":"Un conjunto de {n} pilas de combustible de hidrógeno trabaja a unos 0.7 V por celda. ¿Cuál es el voltaje total?",
  "s1f":"Celdas en serie: se suman los voltajes.","s1a":"El metal más reactivo ({neg}) es el polo negativo.","s.fruit":"Una pila de fruta da cerca del 80 %: {v} × 0.8 ≈ {r} V.","a.same":"Las dos tiras son del mismo metal, así que no hay voltaje.",
  "q2":"¿Qué par da más voltaje: {p1} o {p2}?","a2":"{p}: estos metales están más separados en la serie",
  "q3":"Un juguete necesita {need} V. Cada pila da {v} V. ¿Cuántas pilas hay que unir en serie?","s3":"Las pilas en serie suman sus voltajes: se divide.","a3":"{k} pilas",
  "q4":"Junto al cobre, el metal X da {vx} V y el metal Y da {vy} V. ¿Qué metal es más reactivo?","s4":"Más voltaje con cobre significa que el metal está más arriba del cobre en la serie.","a4":"el metal {m}",
  "q5":"¿Pila de combustible, batería o ambas? «{s}»","f.1":"Sigue funcionando mientras reciba combustible.","f.2":"Se agota cuando se gastan sus sustancias.","f.3":"Transforma energía química en energía eléctrica.","f.4":"Su único residuo es agua.",
  "s5a":"Una pila de combustible se alimenta todo el tiempo; una batería guarda una cantidad fija de sustancias.","s5b":"Ambas usan una reacción que empuja electrones por un circuito.","ans.fc":"una pila de combustible","ans.bt":"una batería","ans.both":"ambas"
 },
 hi:{
  "name":"सरल रासायनिक सेल और बैटरियाँ",
  "fsub":"विद्युत-अपघट्य में दो अलग धातुएँ एक सेल बनाती हैं; अधिक अभिक्रियाशील धातु ऋण टर्मिनल होती है, और विद्युत रासायनिक श्रेणी में धातुएँ जितनी दूर हों, वोल्टता उतनी अधिक",
  "idea":"दो अलग धातुओं को चालक द्रव (विद्युत-अपघट्य, जैसे नींबू का रस या नमक का पानी) में रखकर तार से जोड़ें: यही सेल है। अधिक अभिक्रियाशील धातु इलेक्ट्रॉन खोती है, जो तार से होकर कम अभिक्रियाशील धातु तक जाते हैं। विद्युत रासायनिक श्रेणी में दोनों धातुएँ जितनी दूर हों, वोल्टता उतनी अधिक होती है। श्रेणी में जुड़े सेल बैटरी बनाते हैं और उनकी वोल्टता जुड़ जाती है।",
  "p.m":"क्या दिखाएँ","p.a":"धातु 1","p.b":"धातु 2","p.n":"श्रेणी में सेल",
  "mode.fruit":"फल सेल","mode.pair":"धातु युग्म और वोल्टता","mode.series":"विद्युत रासायनिक श्रेणी","mode.bridge":"दो बीकर और आयन सेतु","mode.batt":"बैटरी: श्रेणी में सेल","mode.fuel":"हाइड्रोजन ईंधन सेल (रूपरेखा)",
  "ex.lemon":"🍋 नींबू का सेल (कक्षा प्रदर्शन)","ex.potato":"🥔 आलू की घड़ी (विज्ञान मेला)","ex.pair":"🔩 नमक के पानी में धातु युग्म (प्रयोगशाला)","ex.series":"🪜 वोल्टमीटर से धातुओं का क्रम","ex.bridge":"🌉 दो बीकर और आयन सेतु","ex.watch":"⌚ घड़ी का बटन सेल","ex.fuel":"🚌 हाइड्रोजन बस (ईंधन सेल की रूपरेखा)",
  "mt.Mg":"मैग्नीशियम","mt.Zn":"जस्ता","mt.Fe":"लोहा","mt.Pb":"सीसा","mt.Cu":"ताँबा","mt.Ag":"चाँदी",
  "v.metals":"धातुएँ","v.neg":"ऋण टर्मिनल (−)","v.cell":"एक सेल (श्रेणी के मान)","v.fruit":"एक वास्तविक फल सेल (लगभग 80 %)","v.tot":"कुल वोल्टता","v.work":"काम करते समय एक सेल","v.eq":"अभिक्रिया",
  "t.same":"दोनों पट्टियाँ {a} की हैं: 0 V। सेल के लिए दो अलग धातुएँ चाहिए।",
  "t1":"{neg}, {pos} से अधिक अभिक्रियाशील है, इसलिए {neg} इलेक्ट्रॉन खोता है और ऋण टर्मिनल (−) बनता है। इलेक्ट्रॉन तार में {neg} से {pos} की ओर बहते हैं।",
  "t2":"श्रेणी में {neg} का मान {en} V और {pos} का {ep} V है, इसलिए सेल {ep} − ({en}) = {v} V देता है।",
  "t2n":"एक सेल {ep} − ({en}) = {v} V देता है। श्रेणी में {n} सेल {n} × {v} = {tot} V देते हैं।",
  "t2.fruit":"श्रेणी के मानों से {v} V आता है; असली फल सेल थोड़ा कम, लगभग {r} V देता है। श्रेणी में {n} फल सेल लगभग {tot} V देते हैं।",
  "fuel1":"एक ओर से हाइड्रोजन और दूसरी ओर से वायु की ऑक्सीजन जाती है। ये मिलकर केवल पानी बनाती हैं, और इलेक्ट्रॉन बाहर के तार में घूमते हैं।",
  "fuel2":"एक सेल अधिकतम 1.23 V देता है, काम करते समय लगभग 0.7 V। {n} सेलों का ढेर लगभग {tot} V देता है; एक बस में सैकड़ों सेल होते हैं।",
  "k.fruit":"फल का रस विद्युत-अपघट्य है: यह आवेशित कणों (आयनों) को धातुओं के बीच चलने देता है। वोल्टता फल नहीं, धातुएँ तय करती हैं।",
  "k.pair":"अभिक्रियाशीलता में अंतर जितना बड़ा, वोल्टता उतनी अधिक: मैग्नीशियम और ताँबा, लोहे और ताँबे से अधिक वोल्टता देते हैं।",
  "k.series":"हर धातु को ताँबे के साथ जोड़कर वोल्टता मापें। इसी मान से धातुओं को क्रम में रखने पर विद्युत रासायनिक श्रेणी मिलती है।",
  "k.bridge":"इलेक्ट्रॉन तार से जाते हैं; आयन, आयन सेतु (नमक के घोल में भीगा कागज़) से जाकर परिपथ पूरा करते हैं।",
  "k.batt":"श्रेणी में जुड़े सेलों को बैटरी कहते हैं। कोई अभिकारक खत्म होने पर बैटरी रुक जाती है। रिचार्ज होने वाले सेल चार्ज करने पर उलट जाते हैं; बाकी नहीं।",
  "k.fuel":"ईंधन सेल बैटरी की तरह खत्म नहीं होता: हाइड्रोजन और ऑक्सीजन मिलती रहें तो चलता रहता है। हाइड्रोजन बनाना और उसे सुरक्षित रखना कठिन काम है।",
  "q.fruit":"पूछें: क्या बड़ा नींबू अधिक वोल्टता देगा? (नहीं: वोल्टता धातुएँ तय करती हैं; आकार से केवल धारा बदलती है।)",
  "q.pair":"पूछें: ताँबे की दो पट्टियाँ कितनी वोल्टता देंगी, और क्यों?",
  "q.series":"पूछें: चाँदी के साथ ताँबा ऋण टर्मिनल बन जाता है। इससे चाँदी के बारे में क्या पता चलता है?",
  "q.bridge":"पूछें: आयन सेतु हटा दें तो पाठ्यांक का क्या होगा? (0 हो जाएगा: परिपथ टूट जाता है।)",
  "q.batt":"पूछें: 9 V की बैटरी के लिए 1.5 V के कितने सेल चाहिए?",
  "q.fuel":"पूछें: हाइड्रोजन बस का धुआँ साफ़ है, पर कुल मिलाकर हमेशा साफ़ क्यों नहीं?",
  "x.lemon":"शिक्षक द्वारा तैयार कक्षा प्रदर्शन, साफ़ पट्टियों के साथ; बाद में फल कोई नहीं खाता। असली बैटरी कभी न खोलें।",
  "x.potato":"श्रेणी में तीन आलू एक छोटी घड़ी चला सकते हैं, जिसे बहुत कम धारा चाहिए।",
  "x.pair":"नमक का पानी विद्युत-अपघट्य का काम करता है। अधिक अभिक्रियाशील धातु इलेक्ट्रॉन देते हुए धीरे-धीरे संक्षारित होती है।",
  "x.series":"विद्यालय में श्रेणी ऐसे बनती है: साथी हमेशा ताँबा, धातु हर बार अलग, और पाठ्यांकों की तुलना।",
  "x.bridge":"हर धातु अपने ही आयनों के घोल में है। आयन सेतु दोनों घोलों को मिलने नहीं देता, पर आयनों को जाने देता है।",
  "x.watch":"घड़ी का बटन सेल (जस्ता और सिल्वर ऑक्साइड) वर्षों तक लगभग 1.55 V देता है। पुराने सेल पुनर्चक्रण में दें, कूड़े या आग में नहीं।",
  "x.fuel":"कुछ शहरों में हाइड्रोजन बसें चल रही हैं। उनसे केवल जलवाष्प निकलती है।",
  "c.series":"विद्युत रासायनिक श्रेणी","c.more":"अधिक अभिक्रियाशील","c.less":"कम अभिक्रियाशील","c.salt":"नमक का पानी","c.bridge":"आयन सेतु","c.elec":"इलेक्ट्रॉन","c.air":"वायु","c.vsCu":"ताँबे के साथ वोल्टता","c.cuneg":"चाँदी के साथ ताँबा (−)",
  "c.none":"दोनों ओर एक ही धातु: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: लगभग {v} V × {n} = {tot} V",
  "q1":"एक सेल {a} ({ea} V) और {b} ({eb} V) से बना है। कौन-सी धातु ऋण टर्मिनल है, और श्रेणी में ऐसे {n} सेल कितनी वोल्टता देंगे?",
  "q1f":"{n} हाइड्रोजन ईंधन सेलों का ढेर प्रति सेल लगभग 0.7 V पर काम करता है। कुल वोल्टता कितनी है?",
  "s1f":"श्रेणी में सेल: वोल्टता जोड़ें।","s1a":"अधिक अभिक्रियाशील धातु ({neg}) ऋण टर्मिनल है।","s.fruit":"फल सेल लगभग 80 % देता है: {v} × 0.8 ≈ {r} V।","a.same":"दोनों पट्टियाँ एक ही धातु की हैं, इसलिए वोल्टता नहीं है।",
  "q2":"कौन-सा युग्म अधिक वोल्टता देता है: {p1} या {p2}?","a2":"{p}: ये धातुएँ श्रेणी में अधिक दूर हैं",
  "q3":"एक खिलौने को {need} V चाहिए। हर सेल {v} V देता है। श्रेणी में कितने सेल जोड़ने होंगे?","s3":"श्रेणी में सेलों की वोल्टता जुड़ती है, इसलिए भाग दें।","a3":"{k} सेल",
  "q4":"ताँबे के साथ धातु X {vx} V और धातु Y {vy} V देती है। कौन-सी धातु अधिक अभिक्रियाशील है?","s4":"ताँबे के साथ अधिक वोल्टता का अर्थ है कि धातु श्रेणी में ताँबे से अधिक ऊपर है।","a4":"धातु {m}",
  "q5":"ईंधन सेल, बैटरी या दोनों? “{s}”","f.1":"जब तक ईंधन मिलता रहे, यह चलता रहता है।","f.2":"इसके रसायन खत्म होने पर यह खत्म हो जाती है।","f.3":"यह रासायनिक ऊर्जा को विद्युत ऊर्जा में बदलता है।","f.4":"इसका एकमात्र अपशिष्ट पानी है।",
  "s5a":"ईंधन सेल को लगातार ईंधन मिलता है; बैटरी में रसायनों की मात्रा तय होती है।","s5b":"दोनों एक अभिक्रिया से इलेक्ट्रॉनों को परिपथ में धकेलते हैं।","ans.fc":"ईंधन सेल","ans.bt":"बैटरी","ans.both":"दोनों"
 },
 te:{
  "name":"సరళ రసాయన ఘటాలు, బ్యాటరీలు",
  "fsub":"విద్యుద్విశ్లేష్యంలో రెండు వేర్వేరు లోహాలు ఒక ఘటం అవుతాయి; ఎక్కువ చర్యాశీల లోహం ఋణ ధ్రువం, విద్యుత్ రసాయన శ్రేణిలో లోహాలు ఎంత దూరం ఉంటే వోల్టేజి అంత ఎక్కువ",
  "idea":"విద్యుత్ ప్రవహించే ద్రవంలో (విద్యుద్విశ్లేష్యం, ఉదా. నిమ్మరసం లేదా ఉప్పు నీరు) రెండు వేర్వేరు లోహాలను ఉంచి తీగతో కలపండి: అదే ఘటం. ఎక్కువ చర్యాశీల లోహం ఎలక్ట్రాన్లను కోల్పోతుంది, అవి తీగ ద్వారా తక్కువ చర్యాశీల లోహానికి వెళ్తాయి. విద్యుత్ రసాయన శ్రేణిలో రెండు లోహాలు ఎంత దూరం ఉంటే వోల్టేజి అంత ఎక్కువ. శ్రేణిలో కలిపిన ఘటాలు బ్యాటరీ అవుతాయి, వాటి వోల్టేజిలు కలుస్తాయి.",
  "p.m":"ఏమి చూపాలి","p.a":"లోహం 1","p.b":"లోహం 2","p.n":"శ్రేణిలో ఘటాలు",
  "mode.fruit":"పండు ఘటం","mode.pair":"లోహ జంట, వోల్టేజి","mode.series":"విద్యుత్ రసాయన శ్రేణి","mode.bridge":"రెండు బీకర్లు, అయాన్ వారధి","mode.batt":"బ్యాటరీ: శ్రేణిలో ఘటాలు","mode.fuel":"హైడ్రోజన్ ఇంధన ఘటం (స్థూలంగా)",
  "ex.lemon":"🍋 నిమ్మకాయ ఘటం (తరగతి ప్రదర్శన)","ex.potato":"🥔 బంగాళదుంప గడియారం (సైన్స్ ఫెయిర్)","ex.pair":"🔩 ఉప్పు నీటిలో లోహ జంటలు (ప్రయోగశాల)","ex.series":"🪜 వోల్ట్‌మీటర్‌తో లోహాల క్రమం","ex.bridge":"🌉 రెండు బీకర్లు, అయాన్ వారధి","ex.watch":"⌚ గడియారం బటన్ ఘటం","ex.fuel":"🚌 హైడ్రోజన్ బస్సు (ఇంధన ఘటం స్థూలంగా)",
  "mt.Mg":"మెగ్నీషియం","mt.Zn":"జింక్","mt.Fe":"ఇనుము","mt.Pb":"సీసం","mt.Cu":"రాగి","mt.Ag":"వెండి",
  "v.metals":"లోహాలు","v.neg":"ఋణ ధ్రువం (−)","v.cell":"ఒక ఘటం (శ్రేణి విలువలు)","v.fruit":"ఒక నిజమైన పండు ఘటం (సుమారు 80 %)","v.tot":"మొత్తం వోల్టేజి","v.work":"పనిచేసేటప్పుడు ఒక ఘటం","v.eq":"చర్య",
  "t.same":"రెండు పట్టీలూ {a}: 0 V. ఘటానికి రెండు వేర్వేరు లోహాలు కావాలి.",
  "t1":"{neg}, {pos} కంటే ఎక్కువ చర్యాశీలం, కాబట్టి {neg} ఎలక్ట్రాన్లను కోల్పోయి ఋణ ధ్రువం (−) అవుతుంది. ఎలక్ట్రాన్లు తీగలో {neg} నుంచి {pos} వైపు ప్రవహిస్తాయి.",
  "t2":"శ్రేణిలో {neg} విలువ {en} V, {pos} విలువ {ep} V, కాబట్టి ఘటం {ep} − ({en}) = {v} V ఇస్తుంది.",
  "t2n":"ఒక ఘటం {ep} − ({en}) = {v} V ఇస్తుంది. శ్రేణిలో {n} ఘటాలు {n} × {v} = {tot} V ఇస్తాయి.",
  "t2.fruit":"శ్రేణి విలువలతో {v} V వస్తుంది; నిజమైన పండు ఘటం కొంచెం తక్కువ, సుమారు {r} V ఇస్తుంది. శ్రేణిలో {n} పండు ఘటాలు సుమారు {tot} V ఇస్తాయి.",
  "fuel1":"ఒక వైపు హైడ్రోజన్, మరో వైపు గాలిలోని ఆక్సిజన్ లోపలికి వెళ్తాయి. అవి కలిసి నీటిని మాత్రమే ఏర్పరుస్తాయి; ఎలక్ట్రాన్లు బయటి తీగలో తిరుగుతాయి.",
  "fuel2":"ఒక ఘటం గరిష్ఠంగా 1.23 V, పనిచేసేటప్పుడు సుమారు 0.7 V ఇస్తుంది. {n} ఘటాల దొంతర సుమారు {tot} V ఇస్తుంది; బస్సులో వందల ఘటాలు ఉంటాయి.",
  "k.fruit":"పండు రసమే విద్యుద్విశ్లేష్యం: ఆవేశిత కణాలు (అయాన్లు) లోహాల మధ్య కదలడానికి సహాయపడుతుంది. వోల్టేజిని పండు కాదు, లోహాలు నిర్ణయిస్తాయి.",
  "k.pair":"చర్యాశీలతలో తేడా ఎంత ఎక్కువైతే వోల్టేజి అంత ఎక్కువ: మెగ్నీషియం, రాగి జంట ఇనుము, రాగి జంట కంటే ఎక్కువ ఇస్తుంది.",
  "k.series":"ప్రతి లోహాన్ని రాగితో జత చేసి వోల్టేజి కొలవండి. ఆ విలువతో లోహాలను క్రమంలో పెడితే విద్యుత్ రసాయన శ్రేణి వస్తుంది.",
  "k.bridge":"ఎలక్ట్రాన్లు తీగ ద్వారా, అయాన్లు అయాన్ వారధి (ఉప్పు ద్రావణంలో నానిన కాగితం) ద్వారా వెళ్లి వలయాన్ని పూర్తి చేస్తాయి.",
  "k.batt":"శ్రేణిలో కలిపిన ఘటాలే బ్యాటరీ. ఒక చర్యాజనకం అయిపోతే బ్యాటరీ ఆగిపోతుంది. రీఛార్జ్ ఘటాలను ఛార్జ్ చేసి వెనక్కి మార్చవచ్చు; మిగతావాటిని కాదు.",
  "k.fuel":"ఇంధన ఘటం బ్యాటరీలా అయిపోదు: హైడ్రోజన్, ఆక్సిజన్ అందుతున్నంత కాలం పనిచేస్తుంది. హైడ్రోజన్ తయారీ, సురక్షిత నిల్వ కష్టమైన పనులు.",
  "q.fruit":"అడగండి: పెద్ద నిమ్మకాయ ఎక్కువ వోల్టేజి ఇస్తుందా? (లేదు: వోల్టేజిని లోహాలు నిర్ణయిస్తాయి; పరిమాణం ప్రవాహాన్ని మాత్రమే మారుస్తుంది.)",
  "q.pair":"అడగండి: రెండు రాగి పట్టీలు ఎంత వోల్టేజి ఇస్తాయి, ఎందుకు?",
  "q.series":"అడగండి: వెండితో జత చేస్తే రాగి ఋణ ధ్రువం అవుతుంది. దీని వల్ల వెండి గురించి ఏమి తెలుస్తుంది?",
  "q.bridge":"అడగండి: అయాన్ వారధిని తీసేస్తే రీడింగ్ ఏమవుతుంది? (0 అవుతుంది: వలయం తెగిపోతుంది.)",
  "q.batt":"అడగండి: 9 V బ్యాటరీకి 1.5 V ఘటాలు ఎన్ని కావాలి?",
  "q.fuel":"అడగండి: హైడ్రోజన్ బస్సు పొగగొట్టం దగ్గర శుభ్రం, కానీ మొత్తంగా ఎప్పుడూ శుభ్రం కాదు ఎందుకు?",
  "x.lemon":"ఉపాధ్యాయుడు ఏర్పాటు చేసే తరగతి ప్రదర్శన, శుభ్రమైన పట్టీలతో; తర్వాత పండును ఎవరూ తినరు. నిజమైన బ్యాటరీని ఎప్పుడూ కోయకండి.",
  "x.potato":"శ్రేణిలో మూడు బంగాళదుంపలు చాలా తక్కువ ప్రవాహం కావాల్సిన చిన్న గడియారాన్ని నడపగలవు.",
  "x.pair":"ఉప్పు నీరు విద్యుద్విశ్లేష్యంగా పనిచేస్తుంది. ఎక్కువ చర్యాశీల లోహం ఎలక్ట్రాన్లు ఇస్తూ నెమ్మదిగా క్షయమవుతుంది.",
  "x.series":"పాఠశాలలో శ్రేణిని ఇలా తయారు చేస్తారు: జత ఎప్పుడూ రాగి, లోహం ప్రతిసారీ వేరు, రీడింగ్‌లను పోల్చాలి.",
  "x.bridge":"ప్రతి లోహం తన సొంత అయాన్ల ద్రావణంలో ఉంటుంది. అయాన్ వారధి రెండు ద్రావణాలు కలవకుండా ఆపి, అయాన్లను మాత్రం పంపుతుంది.",
  "x.watch":"గడియారం బటన్ ఘటం (జింక్, సిల్వర్ ఆక్సైడ్) ఏళ్ల తరబడి సుమారు 1.55 V ఇస్తుంది. వాడిన ఘటాలను రీసైక్లింగ్‌కు ఇవ్వండి, చెత్తలో లేదా మంటలో వేయకండి.",
  "x.fuel":"కొన్ని నగరాల్లో హైడ్రోజన్ బస్సులు ఇప్పటికే నడుస్తున్నాయి. వాటి నుంచి నీటి ఆవిరి మాత్రమే వస్తుంది.",
  "c.series":"విద్యుత్ రసాయన శ్రేణి","c.more":"ఎక్కువ చర్యాశీలం","c.less":"తక్కువ చర్యాశీలం","c.salt":"ఉప్పు నీరు","c.bridge":"అయాన్ వారధి","c.elec":"ఎలక్ట్రాన్లు","c.air":"గాలి","c.vsCu":"రాగితో వోల్టేజి","c.cuneg":"వెండితో రాగి (−)",
  "c.none":"రెండు వైపులా ఒకే లోహం: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: సుమారు {v} V × {n} = {tot} V",
  "q1":"ఒక ఘటం {a} ({ea} V), {b} ({eb} V) లతో చేశారు. ఏ లోహం ఋణ ధ్రువం? శ్రేణిలో అలాంటి {n} ఘటాలు ఎంత వోల్టేజి ఇస్తాయి?",
  "q1f":"{n} హైడ్రోజన్ ఇంధన ఘటాల దొంతర ఒక్కో ఘటానికి సుమారు 0.7 V తో పనిచేస్తుంది. మొత్తం వోల్టేజి ఎంత?",
  "s1f":"శ్రేణిలో ఘటాలు: వోల్టేజిలను కలపండి.","s1a":"ఎక్కువ చర్యాశీల లోహం ({neg}) ఋణ ధ్రువం.","s.fruit":"పండు ఘటం సుమారు 80 % ఇస్తుంది: {v} × 0.8 ≈ {r} V.","a.same":"రెండు పట్టీలూ ఒకే లోహం, కాబట్టి వోల్టేజి లేదు.",
  "q2":"ఏ జంట ఎక్కువ వోల్టేజి ఇస్తుంది: {p1} లేదా {p2}?","a2":"{p}: ఈ లోహాలు శ్రేణిలో ఎక్కువ దూరంలో ఉన్నాయి",
  "q3":"ఒక బొమ్మకు {need} V కావాలి. ఒక్కో ఘటం {v} V ఇస్తుంది. శ్రేణిలో ఎన్ని ఘటాలు కలపాలి?","s3":"శ్రేణిలో ఘటాల వోల్టేజిలు కలుస్తాయి, కాబట్టి భాగించండి.","a3":"{k} ఘటాలు",
  "q4":"రాగితో జత చేస్తే లోహం X {vx} V, లోహం Y {vy} V ఇస్తాయి. ఏ లోహం ఎక్కువ చర్యాశీలం?","s4":"రాగితో ఎక్కువ వోల్టేజి అంటే ఆ లోహం శ్రేణిలో రాగికి ఇంకా పైన ఉంది.","a4":"లోహం {m}",
  "q5":"ఇంధన ఘటమా, బ్యాటరీయా, రెండూనా? “{s}”","f.1":"ఇంధనం అందుతున్నంత కాలం పనిచేస్తూనే ఉంటుంది.","f.2":"దానిలోని రసాయనాలు అయిపోతే ఖాళీ అవుతుంది.","f.3":"రసాయన శక్తిని విద్యుత్ శక్తిగా మారుస్తుంది.","f.4":"దాని ఏకైక వ్యర్థం నీరు.",
  "s5a":"ఇంధన ఘటానికి నిరంతరం ఇంధనం అందుతుంది; బ్యాటరీలో రసాయనాలు నిర్ణీత పరిమాణంలో ఉంటాయి.","s5b":"రెండూ ఒక చర్యతో ఎలక్ట్రాన్లను వలయంలో నెడతాయి.","ans.fc":"ఇంధన ఘటం","ans.bt":"బ్యాటరీ","ans.both":"రెండూ"
 },
 ta:{
  "name":"எளிய வேதி மின்கலங்களும் மின்கலத் தொகுப்புகளும்",
  "fsub":"மின்பகுளியில் இரண்டு வேறு உலோகங்கள் ஒரு மின்கலம் ஆகின்றன; வினைத்திறன் மிக்க உலோகம் எதிர் முனை, மின்வேதி வரிசையில் உலோகங்கள் எவ்வளவு தொலைவோ அவ்வளவு மின்னழுத்தம் அதிகம்",
  "idea":"மின்சாரம் கடத்தும் திரவத்தில் (மின்பகுளி, எ.கா. எலுமிச்சைச் சாறு அல்லது உப்பு நீர்) இரண்டு வேறு உலோகங்களை வைத்துக் கம்பியால் இணையுங்கள்: அதுவே மின்கலம். வினைத்திறன் மிக்க உலோகம் எலக்ட்ரான்களை இழக்கிறது; அவை கம்பி வழியே குறைந்த வினைத்திறன் உலோகத்துக்குச் செல்கின்றன. மின்வேதி வரிசையில் இரண்டு உலோகங்களும் எவ்வளவு தொலைவோ அவ்வளவு மின்னழுத்தம் அதிகம். தொடரில் இணைத்த மின்கலங்கள் ஒரு தொகுப்பு ஆகின்றன; அவற்றின் மின்னழுத்தங்கள் கூடுகின்றன.",
  "p.m":"எதைக் காட்ட","p.a":"உலோகம் 1","p.b":"உலோகம் 2","p.n":"தொடரில் மின்கலங்கள்",
  "mode.fruit":"பழ மின்கலம்","mode.pair":"உலோக இணையும் மின்னழுத்தமும்","mode.series":"மின்வேதி வரிசை","mode.bridge":"இரண்டு முகவைகளும் அயனிப் பாலமும்","mode.batt":"மின்கலத் தொகுப்பு: தொடரில் மின்கலங்கள்","mode.fuel":"ஹைட்ரஜன் எரிபொருள் மின்கலம் (சுருக்கம்)",
  "ex.lemon":"🍋 எலுமிச்சை மின்கலம் (வகுப்புச் செய்முறை)","ex.potato":"🥔 உருளைக்கிழங்குக் கடிகாரம் (அறிவியல் கண்காட்சி)","ex.pair":"🔩 உப்பு நீரில் உலோக இணைகள் (ஆய்வகம்)","ex.series":"🪜 மின்னழுத்தமானியால் உலோக வரிசை","ex.bridge":"🌉 இரண்டு முகவைகளும் அயனிப் பாலமும்","ex.watch":"⌚ கைக்கடிகாரப் பொத்தான் மின்கலம்","ex.fuel":"🚌 ஹைட்ரஜன் பேருந்து (எரிபொருள் மின்கலச் சுருக்கம்)",
  "mt.Mg":"மெக்னீசியம்","mt.Zn":"துத்தநாகம்","mt.Fe":"இரும்பு","mt.Pb":"ஈயம்","mt.Cu":"தாமிரம்","mt.Ag":"வெள்ளி",
  "v.metals":"உலோகங்கள்","v.neg":"எதிர் முனை (−)","v.cell":"ஒரு மின்கலம் (வரிசை மதிப்புகள்)","v.fruit":"ஒரு உண்மையான பழ மின்கலம் (சுமார் 80 %)","v.tot":"மொத்த மின்னழுத்தம்","v.work":"இயங்கும்போது ஒரு மின்கலம்","v.eq":"வினை",
  "t.same":"இரண்டு பட்டைகளும் {a}: 0 V. மின்கலத்துக்கு இரண்டு வேறு உலோகங்கள் தேவை.",
  "t1":"{neg}, {pos} ஐ விட வினைத்திறன் மிக்கது; எனவே {neg} எலக்ட்ரான்களை இழந்து எதிர் முனை (−) ஆகிறது. எலக்ட்ரான்கள் கம்பியில் {neg} இலிருந்து {pos} க்குச் செல்கின்றன.",
  "t2":"வரிசையில் {neg} மதிப்பு {en} V, {pos} மதிப்பு {ep} V; எனவே மின்கலம் {ep} − ({en}) = {v} V தருகிறது.",
  "t2n":"ஒரு மின்கலம் {ep} − ({en}) = {v} V தருகிறது. தொடரில் {n} மின்கலங்கள் {n} × {v} = {tot} V தருகின்றன.",
  "t2.fruit":"வரிசை மதிப்புகளால் {v} V; உண்மையான பழ மின்கலம் சற்றுக் குறைவாக, சுமார் {r} V தருகிறது. தொடரில் {n} பழ மின்கலங்கள் சுமார் {tot} V தருகின்றன.",
  "fuel1":"ஒரு பக்கம் ஹைட்ரஜனும் மறு பக்கம் காற்றின் ஆக்சிஜனும் உள்ளே செல்கின்றன. அவை வினைபுரிந்து நீரை மட்டுமே உருவாக்குகின்றன; எலக்ட்ரான்கள் வெளிக் கம்பியில் சுற்றுகின்றன.",
  "fuel2":"ஒரு மின்கலம் அதிகபட்சம் 1.23 V, இயங்கும்போது சுமார் 0.7 V தருகிறது. {n} மின்கல அடுக்கு சுமார் {tot} V தருகிறது; ஒரு பேருந்தில் நூற்றுக்கணக்கான மின்கலங்கள் உள்ளன.",
  "k.fruit":"பழச்சாறுதான் மின்பகுளி: மின்னூட்டத் துகள்கள் (அயனிகள்) உலோகங்களுக்கு இடையே நகர உதவுகிறது. மின்னழுத்தத்தைப் பழம் அல்ல, உலோகங்களே தீர்மானிக்கின்றன.",
  "k.pair":"வினைத்திறன் வேறுபாடு அதிகமானால் மின்னழுத்தம் அதிகம்: மெக்னீசியம்-தாமிரம், இரும்பு-தாமிரத்தை விட அதிகம் தருகிறது.",
  "k.series":"ஒவ்வொரு உலோகத்தையும் தாமிரத்துடன் இணைத்து மின்னழுத்தத்தை அளவிடுங்கள். அதன்படி உலோகங்களை வரிசைப்படுத்தினால் மின்வேதி வரிசை கிடைக்கிறது.",
  "k.bridge":"எலக்ட்ரான்கள் கம்பி வழியே செல்கின்றன; அயனிகள் அயனிப் பாலம் (உப்புக் கரைசலில் நனைந்த தாள்) வழியே சென்று சுற்றை நிறைவு செய்கின்றன.",
  "k.batt":"தொடரில் இணைத்த மின்கலங்களே தொகுப்பு. ஒரு வினைபடுபொருள் தீர்ந்ததும் அது நின்றுவிடும். மீள்மின்னேற்ற மின்கலங்களை மின்னேற்றித் திருப்பலாம்; மற்றவற்றை முடியாது.",
  "k.fuel":"எரிபொருள் மின்கலம் தொகுப்பு போலத் தீர்ந்துவிடாது: ஹைட்ரஜனும் ஆக்சிஜனும் கிடைக்கும் வரை இயங்கும். ஹைட்ரஜனை உருவாக்குவதும் பாதுகாப்பாகச் சேமிப்பதுமே கடினம்.",
  "q.fruit":"கேளுங்கள்: பெரிய எலுமிச்சை அதிக மின்னழுத்தம் தருமா? (இல்லை: மின்னழுத்தத்தை உலோகங்கள் தீர்மானிக்கின்றன; அளவு மின்னோட்டத்தை மட்டும் மாற்றும்.)",
  "q.pair":"கேளுங்கள்: இரண்டு தாமிரப் பட்டைகள் எவ்வளவு மின்னழுத்தம் தரும், ஏன்?",
  "q.series":"கேளுங்கள்: வெள்ளியுடன் தாமிரம் எதிர் முனை ஆகிறது. இது வெள்ளியைப் பற்றி என்ன சொல்கிறது?",
  "q.bridge":"கேளுங்கள்: அயனிப் பாலத்தை எடுத்துவிட்டால் அளவீடு என்ன ஆகும்? (0 ஆகும்: சுற்று உடைகிறது.)",
  "q.batt":"கேளுங்கள்: 9 V தொகுப்புக்கு 1.5 V மின்கலங்கள் எத்தனை வேண்டும்?",
  "q.fuel":"கேளுங்கள்: ஹைட்ரஜன் பேருந்தின் புகைக்குழாய் தூய்மை, ஆனால் மொத்தத்தில் எப்போதும் தூய்மை இல்லை, ஏன்?",
  "x.lemon":"ஆசிரியர் அமைக்கும் வகுப்புச் செய்முறை, தூய பட்டைகளுடன்; பிறகு பழத்தை யாரும் உண்பதில்லை. உண்மையான மின்கலத்தை ஒருபோதும் திறக்காதீர்கள்.",
  "x.potato":"தொடரில் மூன்று உருளைக்கிழங்குகள் மிகக் குறைந்த மின்னோட்டம் தேவைப்படும் சிறிய கடிகாரத்தை இயக்க முடியும்.",
  "x.pair":"உப்பு நீர் மின்பகுளியாகச் செயல்படுகிறது. வினைத்திறன் மிக்க உலோகம் எலக்ட்ரான்களைக் கொடுத்தபடி மெதுவாக அரிக்கப்படுகிறது.",
  "x.series":"பள்ளியில் வரிசை இப்படி உருவாகிறது: இணை எப்போதும் தாமிரம், உலோகம் ஒவ்வொரு முறையும் வேறு, அளவீடுகளை ஒப்பிடுக.",
  "x.bridge":"ஒவ்வொரு உலோகமும் தன் சொந்த அயனிகளின் கரைசலில் உள்ளது. அயனிப் பாலம் இரு கரைசல்களும் கலக்காமல் தடுத்து, அயனிகளை மட்டும் செல்ல விடுகிறது.",
  "x.watch":"கைக்கடிகாரப் பொத்தான் மின்கலம் (துத்தநாகம், வெள்ளி ஆக்சைடு) பல ஆண்டுகள் சுமார் 1.55 V தருகிறது. பயன்படுத்திய மின்கலங்களை மறுசுழற்சிக்குக் கொடுங்கள்; குப்பையிலோ தீயிலோ போடாதீர்கள்.",
  "x.fuel":"சில நகரங்களில் ஹைட்ரஜன் பேருந்துகள் ஏற்கனவே ஓடுகின்றன. அவற்றிலிருந்து நீராவி மட்டுமே வெளியேறுகிறது.",
  "c.series":"மின்வேதி வரிசை","c.more":"வினைத்திறன் அதிகம்","c.less":"வினைத்திறன் குறைவு","c.salt":"உப்பு நீர்","c.bridge":"அயனிப் பாலம்","c.elec":"எலக்ட்ரான்கள்","c.air":"காற்று","c.vsCu":"தாமிரத்துடன் மின்னழுத்தம்","c.cuneg":"வெள்ளியுடன் தாமிரம் (−)",
  "c.none":"இரு பக்கமும் ஒரே உலோகம்: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: சுமார் {v} V × {n} = {tot} V",
  "q1":"ஒரு மின்கலம் {a} ({ea} V), {b} ({eb} V) கொண்டு செய்யப்பட்டது. எந்த உலோகம் எதிர் முனை? தொடரில் இத்தகைய {n} மின்கலங்கள் எவ்வளவு மின்னழுத்தம் தரும்?",
  "q1f":"{n} ஹைட்ரஜன் எரிபொருள் மின்கல அடுக்கு ஒவ்வொன்றும் சுமார் 0.7 V இல் இயங்குகிறது. மொத்த மின்னழுத்தம் என்ன?",
  "s1f":"தொடரில் மின்கலங்கள்: மின்னழுத்தங்களைக் கூட்டுக.","s1a":"வினைத்திறன் மிக்க உலோகம் ({neg}) எதிர் முனை.","s.fruit":"பழ மின்கலம் சுமார் 80 % தருகிறது: {v} × 0.8 ≈ {r} V.","a.same":"இரண்டு பட்டைகளும் ஒரே உலோகம்; எனவே மின்னழுத்தம் இல்லை.",
  "q2":"எந்த இணை அதிக மின்னழுத்தம் தரும்: {p1} அல்லது {p2}?","a2":"{p}: இந்த உலோகங்கள் வரிசையில் அதிகத் தொலைவில் உள்ளன",
  "q3":"ஒரு பொம்மைக்கு {need} V தேவை. ஒவ்வொரு மின்கலமும் {v} V தருகிறது. தொடரில் எத்தனை மின்கலங்கள் இணைக்க வேண்டும்?","s3":"தொடரில் மின்கலங்களின் மின்னழுத்தங்கள் கூடுகின்றன; எனவே வகுக்கவும்.","a3":"{k} மின்கலங்கள்",
  "q4":"தாமிரத்துடன் இணைத்தால் உலோகம் X {vx} V, உலோகம் Y {vy} V தருகின்றன. எந்த உலோகம் வினைத்திறன் மிக்கது?","s4":"தாமிரத்துடன் அதிக மின்னழுத்தம் என்றால் அந்த உலோகம் வரிசையில் தாமிரத்துக்கு மேலும் உயரத்தில் உள்ளது.","a4":"உலோகம் {m}",
  "q5":"எரிபொருள் மின்கலமா, தொகுப்பா, இரண்டுமா? “{s}”","f.1":"எரிபொருள் கிடைக்கும் வரை இயங்கிக்கொண்டே இருக்கும்.","f.2":"அதன் வேதிப்பொருள்கள் தீர்ந்ததும் தீர்ந்துவிடும்.","f.3":"வேதி ஆற்றலை மின் ஆற்றலாக மாற்றுகிறது.","f.4":"அதன் ஒரே கழிவு நீர்.",
  "s5a":"எரிபொருள் மின்கலத்துக்குத் தொடர்ந்து எரிபொருள் கிடைக்கிறது; தொகுப்பில் வேதிப்பொருள்கள் நிலையான அளவே.","s5b":"இரண்டும் ஒரு வினையால் எலக்ட்ரான்களைச் சுற்றில் தள்ளுகின்றன.","ans.fc":"எரிபொருள் மின்கலம்","ans.bt":"மின்கலத் தொகுப்பு","ans.both":"இரண்டும்"
 },
 kn:{
  "name":"ಸರಳ ರಾಸಾಯನಿಕ ಕೋಶಗಳು ಮತ್ತು ಬ್ಯಾಟರಿಗಳು",
  "fsub":"ವಿದ್ಯುದ್ವಿಭಾಜ್ಯದಲ್ಲಿ ಎರಡು ಬೇರೆ ಲೋಹಗಳು ಒಂದು ಕೋಶವಾಗುತ್ತವೆ; ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ಋಣ ಧ್ರುವ, ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿಯಲ್ಲಿ ಲೋಹಗಳು ಎಷ್ಟು ದೂರವೋ ವೋಲ್ಟೇಜ್ ಅಷ್ಟು ಹೆಚ್ಚು",
  "idea":"ವಿದ್ಯುತ್ ಹರಿಯುವ ದ್ರವದಲ್ಲಿ (ವಿದ್ಯುದ್ವಿಭಾಜ್ಯ, ಉದಾ. ನಿಂಬೆರಸ ಅಥವಾ ಉಪ್ಪು ನೀರು) ಎರಡು ಬೇರೆ ಲೋಹಗಳನ್ನು ಇಟ್ಟು ತಂತಿಯಿಂದ ಜೋಡಿಸಿ: ಅದೇ ಕೋಶ. ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ; ಅವು ತಂತಿಯ ಮೂಲಕ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಲೋಹಕ್ಕೆ ಹೋಗುತ್ತವೆ. ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿಯಲ್ಲಿ ಎರಡು ಲೋಹಗಳು ಎಷ್ಟು ದೂರವೋ ವೋಲ್ಟೇಜ್ ಅಷ್ಟು ಹೆಚ್ಚು. ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಿದ ಕೋಶಗಳು ಬ್ಯಾಟರಿ; ಅವುಗಳ ವೋಲ್ಟೇಜ್ ಕೂಡುತ್ತದೆ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.a":"ಲೋಹ 1","p.b":"ಲೋಹ 2","p.n":"ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳು",
  "mode.fruit":"ಹಣ್ಣಿನ ಕೋಶ","mode.pair":"ಲೋಹ ಜೋಡಿ ಮತ್ತು ವೋಲ್ಟೇಜ್","mode.series":"ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ","mode.bridge":"ಎರಡು ಬೀಕರ್ ಮತ್ತು ಅಯಾನ್ ಸೇತುವೆ","mode.batt":"ಬ್ಯಾಟರಿ: ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳು","mode.fuel":"ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶ (ಸ್ಥೂಲವಾಗಿ)",
  "ex.lemon":"🍋 ನಿಂಬೆಹಣ್ಣಿನ ಕೋಶ (ತರಗತಿ ಪ್ರದರ್ಶನ)","ex.potato":"🥔 ಆಲೂಗಡ್ಡೆ ಗಡಿಯಾರ (ವಿಜ್ಞಾನ ಮೇಳ)","ex.pair":"🔩 ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ಲೋಹ ಜೋಡಿಗಳು (ಪ್ರಯೋಗಾಲಯ)","ex.series":"🪜 ವೋಲ್ಟ್‌ಮೀಟರ್‌ನಿಂದ ಲೋಹಗಳ ಕ್ರಮ","ex.bridge":"🌉 ಎರಡು ಬೀಕರ್ ಮತ್ತು ಅಯಾನ್ ಸೇತುವೆ","ex.watch":"⌚ ಗಡಿಯಾರದ ಗುಂಡಿ ಕೋಶ","ex.fuel":"🚌 ಹೈಡ್ರೋಜನ್ ಬಸ್ (ಇಂಧನ ಕೋಶ ಸ್ಥೂಲವಾಗಿ)",
  "mt.Mg":"ಮೆಗ್ನೀಸಿಯಮ್","mt.Zn":"ಸತು","mt.Fe":"ಕಬ್ಬಿಣ","mt.Pb":"ಸೀಸ","mt.Cu":"ತಾಮ್ರ","mt.Ag":"ಬೆಳ್ಳಿ",
  "v.metals":"ಲೋಹಗಳು","v.neg":"ಋಣ ಧ್ರುವ (−)","v.cell":"ಒಂದು ಕೋಶ (ಶ್ರೇಣಿ ಮೌಲ್ಯಗಳು)","v.fruit":"ಒಂದು ನಿಜವಾದ ಹಣ್ಣಿನ ಕೋಶ (ಸುಮಾರು 80 %)","v.tot":"ಒಟ್ಟು ವೋಲ್ಟೇಜ್","v.work":"ಕೆಲಸ ಮಾಡುವಾಗ ಒಂದು ಕೋಶ","v.eq":"ಕ್ರಿಯೆ",
  "t.same":"ಎರಡೂ ಪಟ್ಟಿಗಳು {a}: 0 V. ಕೋಶಕ್ಕೆ ಎರಡು ಬೇರೆ ಲೋಹಗಳು ಬೇಕು.",
  "t1":"{neg}, {pos} ಗಿಂತ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ; ಆದ್ದರಿಂದ {neg} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡು ಋಣ ಧ್ರುವ (−) ಆಗುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ತಂತಿಯಲ್ಲಿ {neg} ನಿಂದ {pos} ಕಡೆಗೆ ಹರಿಯುತ್ತವೆ.",
  "t2":"ಶ್ರೇಣಿಯಲ್ಲಿ {neg} ಮೌಲ್ಯ {en} V, {pos} ಮೌಲ್ಯ {ep} V; ಆದ್ದರಿಂದ ಕೋಶ {ep} − ({en}) = {v} V ಕೊಡುತ್ತದೆ.",
  "t2n":"ಒಂದು ಕೋಶ {ep} − ({en}) = {v} V ಕೊಡುತ್ತದೆ. ಸರಣಿಯಲ್ಲಿ {n} ಕೋಶಗಳು {n} × {v} = {tot} V ಕೊಡುತ್ತವೆ.",
  "t2.fruit":"ಶ್ರೇಣಿ ಮೌಲ್ಯಗಳಿಂದ {v} V; ನಿಜವಾದ ಹಣ್ಣಿನ ಕೋಶ ಸ್ವಲ್ಪ ಕಡಿಮೆ, ಸುಮಾರು {r} V ಕೊಡುತ್ತದೆ. ಸರಣಿಯಲ್ಲಿ {n} ಹಣ್ಣಿನ ಕೋಶಗಳು ಸುಮಾರು {tot} V ಕೊಡುತ್ತವೆ.",
  "fuel1":"ಒಂದು ಬದಿಯಿಂದ ಹೈಡ್ರೋಜನ್, ಇನ್ನೊಂದು ಬದಿಯಿಂದ ಗಾಳಿಯ ಆಮ್ಲಜನಕ ಒಳಗೆ ಹೋಗುತ್ತವೆ. ಅವು ಸೇರಿ ನೀರನ್ನು ಮಾತ್ರ ಉಂಟುಮಾಡುತ್ತವೆ; ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಗಿನ ತಂತಿಯಲ್ಲಿ ಸುತ್ತುತ್ತವೆ.",
  "fuel2":"ಒಂದು ಕೋಶ ಗರಿಷ್ಠ 1.23 V, ಕೆಲಸ ಮಾಡುವಾಗ ಸುಮಾರು 0.7 V ಕೊಡುತ್ತದೆ. {n} ಕೋಶಗಳ ಪೇರಿಕೆ ಸುಮಾರು {tot} V ಕೊಡುತ್ತದೆ; ಬಸ್‌ನಲ್ಲಿ ನೂರಾರು ಕೋಶಗಳಿರುತ್ತವೆ.",
  "k.fruit":"ಹಣ್ಣಿನ ರಸವೇ ವಿದ್ಯುದ್ವಿಭಾಜ್ಯ: ಆವೇಶಿತ ಕಣಗಳು (ಅಯಾನ್‌ಗಳು) ಲೋಹಗಳ ನಡುವೆ ಚಲಿಸಲು ಬಿಡುತ್ತದೆ. ವೋಲ್ಟೇಜ್ ಅನ್ನು ಹಣ್ಣಲ್ಲ, ಲೋಹಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ.",
  "k.pair":"ಕ್ರಿಯಾಶೀಲತೆಯ ವ್ಯತ್ಯಾಸ ಹೆಚ್ಚಾದಷ್ಟೂ ವೋಲ್ಟೇಜ್ ಹೆಚ್ಚು: ಮೆಗ್ನೀಸಿಯಮ್-ತಾಮ್ರ, ಕಬ್ಬಿಣ-ತಾಮ್ರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೊಡುತ್ತದೆ.",
  "k.series":"ಪ್ರತಿ ಲೋಹವನ್ನು ತಾಮ್ರದೊಂದಿಗೆ ಜೋಡಿಸಿ ವೋಲ್ಟೇಜ್ ಅಳೆಯಿರಿ. ಆ ಮೌಲ್ಯದಂತೆ ಲೋಹಗಳನ್ನು ಕ್ರಮಗೊಳಿಸಿದರೆ ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ ಸಿಗುತ್ತದೆ.",
  "k.bridge":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ತಂತಿಯ ಮೂಲಕ, ಅಯಾನ್‌ಗಳು ಅಯಾನ್ ಸೇತುವೆಯ (ಉಪ್ಪಿನ ದ್ರಾವಣದಲ್ಲಿ ನೆನೆದ ಕಾಗದ) ಮೂಲಕ ಹೋಗಿ ಮಂಡಲವನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತವೆ.",
  "k.batt":"ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಿದ ಕೋಶಗಳೇ ಬ್ಯಾಟರಿ. ಒಂದು ಪ್ರತಿಕಾರಕ ಮುಗಿದಾಗ ಬ್ಯಾಟರಿ ನಿಲ್ಲುತ್ತದೆ. ಮರುಚಾರ್ಜ್ ಕೋಶಗಳನ್ನು ಚಾರ್ಜ್ ಮಾಡಿ ಹಿಂದಿರುಗಿಸಬಹುದು; ಉಳಿದವನ್ನು ಅಲ್ಲ.",
  "k.fuel":"ಇಂಧನ ಕೋಶ ಬ್ಯಾಟರಿಯಂತೆ ಖಾಲಿಯಾಗುವುದಿಲ್ಲ: ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಮ್ಲಜನಕ ಸಿಗುತ್ತಿರುವವರೆಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಹೈಡ್ರೋಜನ್ ತಯಾರಿಕೆ ಮತ್ತು ಸುರಕ್ಷಿತ ಸಂಗ್ರಹವೇ ಕಷ್ಟ.",
  "q.fruit":"ಕೇಳಿ: ದೊಡ್ಡ ನಿಂಬೆಹಣ್ಣು ಹೆಚ್ಚು ವೋಲ್ಟೇಜ್ ಕೊಡುತ್ತದೆಯೇ? (ಇಲ್ಲ: ವೋಲ್ಟೇಜ್ ಅನ್ನು ಲೋಹಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ; ಗಾತ್ರ ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ.)",
  "q.pair":"ಕೇಳಿ: ಎರಡು ತಾಮ್ರದ ಪಟ್ಟಿಗಳು ಎಷ್ಟು ವೋಲ್ಟೇಜ್ ಕೊಡುತ್ತವೆ, ಏಕೆ?",
  "q.series":"ಕೇಳಿ: ಬೆಳ್ಳಿಯೊಂದಿಗೆ ತಾಮ್ರ ಋಣ ಧ್ರುವವಾಗುತ್ತದೆ. ಇದು ಬೆಳ್ಳಿಯ ಬಗ್ಗೆ ಏನು ಹೇಳುತ್ತದೆ?",
  "q.bridge":"ಕೇಳಿ: ಅಯಾನ್ ಸೇತುವೆ ತೆಗೆದರೆ ಓದು ಏನಾಗುತ್ತದೆ? (0 ಆಗುತ್ತದೆ: ಮಂಡಲ ಮುರಿಯುತ್ತದೆ.)",
  "q.batt":"ಕೇಳಿ: 9 V ಬ್ಯಾಟರಿಗೆ 1.5 V ಕೋಶಗಳು ಎಷ್ಟು ಬೇಕು?",
  "q.fuel":"ಕೇಳಿ: ಹೈಡ್ರೋಜನ್ ಬಸ್‌ನ ಹೊಗೆಕೊಳವೆ ಶುದ್ಧ, ಆದರೆ ಒಟ್ಟಾರೆ ಯಾವಾಗಲೂ ಶುದ್ಧವಲ್ಲ, ಏಕೆ?",
  "x.lemon":"ಶಿಕ್ಷಕರು ಸಿದ್ಧಪಡಿಸುವ ತರಗತಿ ಪ್ರದರ್ಶನ, ಶುದ್ಧ ಪಟ್ಟಿಗಳೊಂದಿಗೆ; ನಂತರ ಹಣ್ಣನ್ನು ಯಾರೂ ತಿನ್ನುವುದಿಲ್ಲ. ನಿಜವಾದ ಬ್ಯಾಟರಿಯನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ.",
  "x.potato":"ಸರಣಿಯಲ್ಲಿ ಮೂರು ಆಲೂಗಡ್ಡೆಗಳು ಬಹಳ ಕಡಿಮೆ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಬೇಕಾದ ಸಣ್ಣ ಗಡಿಯಾರವನ್ನು ನಡೆಸಬಲ್ಲವು.",
  "x.pair":"ಉಪ್ಪು ನೀರು ವಿದ್ಯುದ್ವಿಭಾಜ್ಯವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತಾ ನಿಧಾನವಾಗಿ ಸವೆಯುತ್ತದೆ.",
  "x.series":"ಶಾಲೆಯಲ್ಲಿ ಶ್ರೇಣಿಯನ್ನು ಹೀಗೆ ರಚಿಸುತ್ತಾರೆ: ಜೊತೆಗಾರ ಯಾವಾಗಲೂ ತಾಮ್ರ, ಲೋಹ ಪ್ರತಿ ಬಾರಿ ಬೇರೆ, ಓದುಗಳನ್ನು ಹೋಲಿಸಿ.",
  "x.bridge":"ಪ್ರತಿ ಲೋಹ ತನ್ನದೇ ಅಯಾನ್‌ಗಳ ದ್ರಾವಣದಲ್ಲಿದೆ. ಅಯಾನ್ ಸೇತುವೆ ಎರಡು ದ್ರಾವಣಗಳು ಬೆರೆಯದಂತೆ ತಡೆದು, ಅಯಾನ್‌ಗಳನ್ನು ಮಾತ್ರ ಹೋಗಲು ಬಿಡುತ್ತದೆ.",
  "x.watch":"ಗಡಿಯಾರದ ಗುಂಡಿ ಕೋಶ (ಸತು ಮತ್ತು ಬೆಳ್ಳಿ ಆಕ್ಸೈಡ್) ವರ್ಷಗಳ ಕಾಲ ಸುಮಾರು 1.55 V ಕೊಡುತ್ತದೆ. ಬಳಸಿದ ಕೋಶಗಳನ್ನು ಮರುಬಳಕೆಗೆ ಕೊಡಿ; ಕಸ ಅಥವಾ ಬೆಂಕಿಗೆ ಹಾಕಬೇಡಿ.",
  "x.fuel":"ಕೆಲವು ನಗರಗಳಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಬಸ್‌ಗಳು ಈಗಾಗಲೇ ಓಡುತ್ತಿವೆ. ಅವುಗಳಿಂದ ನೀರಾವಿ ಮಾತ್ರ ಹೊರಬರುತ್ತದೆ.",
  "c.series":"ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ","c.more":"ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ","c.less":"ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ","c.salt":"ಉಪ್ಪು ನೀರು","c.bridge":"ಅಯಾನ್ ಸೇತುವೆ","c.elec":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","c.air":"ಗಾಳಿ","c.vsCu":"ತಾಮ್ರದೊಂದಿಗೆ ವೋಲ್ಟೇಜ್","c.cuneg":"ಬೆಳ್ಳಿಯೊಂದಿಗೆ ತಾಮ್ರ (−)",
  "c.none":"ಎರಡೂ ಕಡೆ ಒಂದೇ ಲೋಹ: 0 V","c.sum":"{neg} (−) → {pos} (+): {v} V × {n} = {tot} V","c.sumf":"H₂ + O₂ → H₂O: ಸುಮಾರು {v} V × {n} = {tot} V",
  "q1":"ಒಂದು ಕೋಶವನ್ನು {a} ({ea} V) ಮತ್ತು {b} ({eb} V) ಯಿಂದ ಮಾಡಲಾಗಿದೆ. ಯಾವ ಲೋಹ ಋಣ ಧ್ರುವ? ಸರಣಿಯಲ್ಲಿ ಅಂಥ {n} ಕೋಶಗಳು ಎಷ್ಟು ವೋಲ್ಟೇಜ್ ಕೊಡುತ್ತವೆ?",
  "q1f":"{n} ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶಗಳ ಪೇರಿಕೆ ಪ್ರತಿ ಕೋಶಕ್ಕೆ ಸುಮಾರು 0.7 V ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಒಟ್ಟು ವೋಲ್ಟೇಜ್ ಎಷ್ಟು?",
  "s1f":"ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳು: ವೋಲ್ಟೇಜ್‌ಗಳನ್ನು ಕೂಡಿಸಿ.","s1a":"ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ({neg}) ಋಣ ಧ್ರುವ.","s.fruit":"ಹಣ್ಣಿನ ಕೋಶ ಸುಮಾರು 80 % ಕೊಡುತ್ತದೆ: {v} × 0.8 ≈ {r} V.","a.same":"ಎರಡೂ ಪಟ್ಟಿಗಳು ಒಂದೇ ಲೋಹ, ಆದ್ದರಿಂದ ವೋಲ್ಟೇಜ್ ಇಲ್ಲ.",
  "q2":"ಯಾವ ಜೋಡಿ ಹೆಚ್ಚು ವೋಲ್ಟೇಜ್ ಕೊಡುತ್ತದೆ: {p1} ಅಥವಾ {p2}?","a2":"{p}: ಈ ಲೋಹಗಳು ಶ್ರೇಣಿಯಲ್ಲಿ ಹೆಚ್ಚು ದೂರದಲ್ಲಿವೆ",
  "q3":"ಒಂದು ಆಟಿಕೆಗೆ {need} V ಬೇಕು. ಪ್ರತಿ ಕೋಶ {v} V ಕೊಡುತ್ತದೆ. ಸರಣಿಯಲ್ಲಿ ಎಷ್ಟು ಕೋಶಗಳನ್ನು ಜೋಡಿಸಬೇಕು?","s3":"ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳ ವೋಲ್ಟೇಜ್ ಕೂಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಭಾಗಿಸಿ.","a3":"{k} ಕೋಶಗಳು",
  "q4":"ತಾಮ್ರದೊಂದಿಗೆ ಜೋಡಿಸಿದಾಗ ಲೋಹ X {vx} V, ಲೋಹ Y {vy} V ಕೊಡುತ್ತವೆ. ಯಾವ ಲೋಹ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ?","s4":"ತಾಮ್ರದೊಂದಿಗೆ ಹೆಚ್ಚು ವೋಲ್ಟೇಜ್ ಎಂದರೆ ಆ ಲೋಹ ಶ್ರೇಣಿಯಲ್ಲಿ ತಾಮ್ರಕ್ಕಿಂತ ಇನ್ನೂ ಮೇಲಿದೆ.","a4":"ಲೋಹ {m}",
  "q5":"ಇಂಧನ ಕೋಶವೇ, ಬ್ಯಾಟರಿಯೇ, ಎರಡೂ? “{s}”","f.1":"ಇಂಧನ ಸಿಗುತ್ತಿರುವವರೆಗೆ ಕೆಲಸ ಮಾಡುತ್ತಲೇ ಇರುತ್ತದೆ.","f.2":"ಅದರ ರಾಸಾಯನಿಕಗಳು ಮುಗಿದಾಗ ಖಾಲಿಯಾಗುತ್ತದೆ.","f.3":"ರಾಸಾಯನಿಕ ಶಕ್ತಿಯನ್ನು ವಿದ್ಯುತ್ ಶಕ್ತಿಯಾಗಿ ಬದಲಿಸುತ್ತದೆ.","f.4":"ಅದರ ಏಕೈಕ ತ್ಯಾಜ್ಯ ನೀರು.",
  "s5a":"ಇಂಧನ ಕೋಶಕ್ಕೆ ನಿರಂತರ ಇಂಧನ ಸಿಗುತ್ತದೆ; ಬ್ಯಾಟರಿಯಲ್ಲಿ ರಾಸಾಯನಿಕಗಳ ಪ್ರಮಾಣ ನಿಗದಿತ.","s5b":"ಎರಡೂ ಒಂದು ಕ್ರಿಯೆಯಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಮಂಡಲದಲ್ಲಿ ತಳ್ಳುತ್ತವೆ.","ans.fc":"ಇಂಧನ ಕೋಶ","ans.bt":"ಬ್ಯಾಟರಿ","ans.both":"ಎರಡೂ"
 }
},
kw:{
  en:{law:["simple cell","chemical cell","fruit cell","metal pair","electrochemical series","ion bridge","two different metals"],
    ex:{lemon:["fruit cell demo","lemon with","lemon and"],potato:["potato clock","potatoes"],pair:["salt water","metal pair","magnesium and copper"],series:["electrochemical series","ranking metals","from experiments"],bridge:["ion bridge","two beakers"],watch:["button cell","watch"],fuel:["hydrogen and oxygen cell","only water"]},
    param:{n:["cells"]},
    cc:["fruit cell","metal pair","electrochemical series","ion bridge","simple cell"],
    mfruit:["fruit cell","lemon","potato"],mpair:["metal pair","salt water"],mseries:["electrochemical series","ranking"],mbridge:["ion bridge","two beakers"],mbatt:["button cell","in series","battery"],mfuel:["hydrogen and oxygen","fuel cell"],
    nMg:["magnesium"],nZn:["zinc"],nFe:["iron"],nPb:["lead strip"," lead "],nCu:["copper"],nAg:["silver"],
    cnt:["cell","lemon","potato","fruit"]},
  es:{law:["pila sencilla","pila química","pila de fruta","par de metales","serie electroquímica","puente iónico","dos metales distintos"],
    ex:{lemon:["limón con","pila de fruta"],potato:["reloj de papas","papas"],pair:["agua salada","par de metales"],series:["serie electroquímica","ordenar metales"],bridge:["puente iónico","dos vasos"],watch:["pila de botón","reloj de pulsera"],fuel:["hidrógeno y oxígeno","solo sale agua"]},
    param:{n:["pilas"]},
    cc:["pila de fruta","par de metales","serie electroquímica","puente iónico","celdas simples"],
    mfruit:["pila de fruta","limón","papa"],mpair:["par de metales","agua salada"],mseries:["serie electroquímica"],mbridge:["puente iónico","dos vasos"],mbatt:["pila de botón","en serie","batería"],mfuel:["hidrógeno y oxígeno","pila de combustible"],
    nMg:["magnesio"],nZn:["zinc","cinc"],nFe:["hierro"],nPb:["plomo"],nCu:["cobre"],nAg:["plata"],
    cnt:["pila","limon","limón","papa","celda"]},
  hi:{law:["सरल सेल","रासायनिक सेल","फल सेल","धातु युग्म","विद्युत रासायनिक श्रेणी","आयन सेतु","दो अलग धातु"],
    ex:{lemon:["नींबू में","फल सेल"],potato:["आलू की घड़ी","आलू"],pair:["नमक के पानी","धातु युग्म"],series:["विद्युत रासायनिक श्रेणी","धातुओं का क्रम"],bridge:["आयन सेतु","दो बीकर"],watch:["बटन सेल","घड़ी का सेल"],fuel:["हाइड्रोजन और ऑक्सीजन","केवल पानी"]},
    param:{n:["सेल"]},
    cc:["फल सेल","धातु युग्म","विद्युत रासायनिक श्रेणी","आयन सेतु","सरल सेल"],
    mfruit:["फल सेल","नींबू","आलू"],mpair:["धातु युग्म","नमक के पानी"],mseries:["विद्युत रासायनिक श्रेणी"],mbridge:["आयन सेतु","दो बीकर"],mbatt:["बटन सेल","श्रेणी में","बैटरी"],mfuel:["हाइड्रोजन और ऑक्सीजन","ईंधन सेल"],
    nMg:["मैग्नीशियम"],nZn:["जस्ता","जस्ते","जिंक"],nFe:["लोहा","लोहे"],nPb:["सीसा","सीसे"],nCu:["ताँबा","ताँबे","तांबा","तांबे"],nAg:["चाँदी","चांदी"],
    cnt:["सेल","नींबू","आलू"]},
  te:{law:["సరళ ఘటం","రసాయన ఘటం","పండు ఘట","లోహ జంట","విద్యుత్ రసాయన శ్రేణి","అయాన్ వారధి","రెండు వేర్వేరు లోహాలు"],
    ex:{lemon:["నిమ్మకాయలో","పండు ఘటం"],potato:["బంగాళదుంప గడియార","బంగాళదుంప"],pair:["ఉప్పు నీటి","లోహ జంట"],series:["విద్యుత్ రసాయన శ్రేణి","లోహాల క్రమం"],bridge:["అయాన్ వారధి","రెండు బీకర్"],watch:["బటన్ ఘట","గడియారం ఘట"],fuel:["హైడ్రోజన్, ఆక్సిజన్","నీరు మాత్రమే"]},
    param:{n:["ఘటాల"]},
    cc:["పండు ఘట","లోహ జంట","విద్యుత్ రసాయన శ్రేణి","అయాన్ వారధి","సరళ ఘట"],
    mfruit:["పండు ఘట","నిమ్మకాయ","బంగాళదుంప"],mpair:["లోహ జంట","ఉప్పు నీటి"],mseries:["విద్యుత్ రసాయన శ్రేణి"],mbridge:["అయాన్ వారధి","రెండు బీకర్"],mbatt:["బటన్ ఘట","శ్రేణిలో","బ్యాటరీ"],mfuel:["హైడ్రోజన్, ఆక్సిజన్","ఇంధన ఘట"],
    nMg:["మెగ్నీషియం"],nZn:["జింక్"],nFe:["ఇనుము","ఇనుప"],nPb:["సీసం","సీసపు"],nCu:["రాగి"],nAg:["వెండి"],
    cnt:["ఘట","బంగాళదుంప","నిమ్మకాయ"]},
  ta:{law:["எளிய மின்கல","வேதி மின்கல","பழ மின்கல","உலோக இணை","மின்வேதி வரிசை","அயனிப் பால","இரண்டு வேறு உலோக"],
    ex:{lemon:["எலுமிச்சையில்","பழ மின்கல"],potato:["உருளைக்கிழங்குக் கடிகார","உருளைக்கிழங்கு"],pair:["உப்பு நீரில்","உலோக இணை"],series:["மின்வேதி வரிசை","உலோக வரிசை"],bridge:["அயனிப் பால","இரண்டு முகவை"],watch:["பொத்தான் மின்கல","கைக்கடிகார"],fuel:["ஹைட்ரஜன், ஆக்சிஜன்","நீர் மட்டும்"]},
    param:{n:["மின்கலங்க"]},
    cc:["பழ மின்கல","உலோக இணை","மின்வேதி வரிசை","அயனிப் பால","எளிய மின்கல"],
    mfruit:["பழ மின்கல","எலுமிச்சை","உருளைக்கிழங்கு"],mpair:["உலோக இணை","உப்பு நீர்"],mseries:["மின்வேதி வரிசை"],mbridge:["அயனிப் பால","இரண்டு முகவை"],mbatt:["பொத்தான் மின்கல","தொடரில்","தொகுப்பு"],mfuel:["ஹைட்ரஜன், ஆக்சிஜன்","எரிபொருள் மின்கல"],
    nMg:["மெக்னீசிய"],nZn:["துத்தநாக"],nFe:["இரும்பு"],nPb:["ஈய"],nCu:["தாமிர"],nAg:["வெள்ளி"],
    cnt:["மின்கல","எலுமிச்சை","உருளைக்கிழங்கு"]},
  kn:{law:["ಸರಳ ಕೋಶ","ರಾಸಾಯನಿಕ ಕೋಶ","ಹಣ್ಣಿನ ಕೋಶ","ಲೋಹ ಜೋಡಿ","ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ","ಅಯಾನ್ ಸೇತುವೆ","ಎರಡು ಬೇರೆ ಲೋಹ"],
    ex:{lemon:["ನಿಂಬೆಹಣ್ಣಿನಲ್ಲಿ","ನಿಂಬೆಹಣ್ಣಿನ ಕೋಶ"],potato:["ಆಲೂಗಡ್ಡೆ ಗಡಿಯಾರ","ಆಲೂಗಡ್ಡೆ"],pair:["ಉಪ್ಪು ನೀರಿನ","ಲೋಹ ಜೋಡಿ"],series:["ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ","ಲೋಹಗಳ ಕ್ರಮ"],bridge:["ಅಯಾನ್ ಸೇತುವೆ","ಎರಡು ಬೀಕರ್"],watch:["ಗುಂಡಿ ಕೋಶ","ಗಡಿಯಾರದ ಗುಂಡಿ"],fuel:["ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಮ್ಲಜನಕ","ನೀರು ಮಾತ್ರ"]},
    param:{n:["ಕೋಶಗಳ"]},
    cc:["ಹಣ್ಣಿನ ಕೋಶ","ಲೋಹ ಜೋಡಿ","ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ","ಅಯಾನ್ ಸೇತುವೆ","ಸರಳ ಕೋಶ","ಗುಂಡಿ ಕೋಶ"],
    mfruit:["ಹಣ್ಣಿನ ಕೋಶ ಮಾದರಿ","ನಿಂಬೆಹಣ್ಣಿನಲ್ಲಿ","ಆಲೂಗಡ್ಡೆ"],mpair:["ಲೋಹ ಜೋಡಿ","ಉಪ್ಪು ನೀರು"],mseries:["ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ"],mbridge:["ಅಯಾನ್ ಸೇತುವೆ","ಎರಡು ಬೀಕರ್"],mbatt:["ಗುಂಡಿ ಕೋಶ","ಸರಣಿಯಲ್ಲಿ","ಬ್ಯಾಟರಿ"],mfuel:["ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಮ್ಲಜನಕ","ಇಂಧನ ಕೋಶ"],
    nMg:["ಮೆಗ್ನೀಸಿಯ"],nZn:["ಸತು"],nFe:["ಕಬ್ಬಿಣ"],nPb:["ಸೀಸ"],nCu:["ತಾಮ್ರ"],nAg:["ಬೆಳ್ಳಿ"],
    cnt:["ಕೋಶ","ನಿಂಬೆ","ಆಲೂಗಡ್ಡೆ"]}
}
});
})(window.TB);
