// Lab Safety: Hazard Symbols & Risk Assessment (GHS pictograms, hazard / risk / control, risk = likelihood × severity, safe habits,
// what to do after an accident) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
// Safety: protective and general only; it never explains how to make or mix anything hazardous.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='labsafety', tx=TB.tr(ID);
const MODES=['⚠️ ◆','🎲 × 💥','🥽 ✔','🚑 1 · 2 · 3'], MK=['sym','risk','safe','acc'];
const G=['💥','🔥','⭕🔥','🛢️','🧪✋','☠️','❗','🫁','🐟'];
const lev=r=>r<=4?'low':r<=9?'med':'high', LCOL={low:'#43a047',med:'#ffa000',high:'#e53935'};
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), g=Math.max(0,G.indexOf(p.g)), L=clamp(Math.round(+p.L||1),1,5), S=clamp(Math.round(+p.S||1),1,5), k=clamp(Math.round(+p.k||0),0,3);
  const L2=Math.max(1,L-k), r1=L*S, r2=L2*S; return {m,mode:MK[m],g,L,S,k,L2,r1,r2,lv1:lev(r1),lv2:lev(r2)}; }
// a GHS-style pictogram: red diamond, white inside, black symbol
function picto(c,x,y,s,g){ c.save(); c.translate(x,y); c.fillStyle='#fff'; c.strokeStyle='#d32f2f'; c.lineWidth=s*0.1; c.beginPath(); c.moveTo(0,-s); c.lineTo(s,0); c.lineTo(0,s); c.lineTo(-s,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#111'; c.strokeStyle='#111'; c.lineWidth=s*0.06; const u=s/10;
  const flame=(fx,fy,k)=>{ c.beginPath(); c.moveTo(fx,fy+3*k); c.bezierCurveTo(fx-3.2*k,fy+2*k,fx-2.4*k,fy-1.5*k,fx-0.4*k,fy-4*k); c.bezierCurveTo(fx,fy-2*k,fx+1.2*k,fy-1.6*k,fx+1.4*k,fy-2.6*k); c.bezierCurveTo(fx+3.2*k,fy-0.4*k,fx+3*k,fy+2*k,fx,fy+3*k); c.fill(); };
  if(g===0){ c.beginPath(); c.arc(0,1.5*u,2.6*u,0,7); c.fill(); for(let i=0;i<8;i++){ const a=i*0.785; c.beginPath(); c.moveTo(Math.cos(a)*3.4*u,1.5*u+Math.sin(a)*3.4*u); c.lineTo(Math.cos(a)*5.4*u,1.5*u+Math.sin(a)*5.4*u); c.stroke(); } }
  else if(g===1){ flame(0,1*u,1.6*u); c.fillRect(-4*u,5*u,8*u,0.9*u); }
  else if(g===2){ c.beginPath(); c.arc(0,3*u,2.2*u,0,7); c.lineWidth=u*0.9; c.stroke(); flame(0,-1.2*u,1.2*u); c.fillRect(-4*u,6*u,8*u,0.8*u); }
  else if(g===3){ c.save(); c.rotate(-0.5); rr(c,-4.6*u,-1.4*u,9.2*u,2.8*u,1.2*u); c.fill(); c.fillRect(4.4*u,-0.6*u,1.2*u,1.2*u); c.restore(); }
  else if(g===4){ [[-2.6,-0.5],[2.6,0.5]].forEach(([dx,a])=>{ c.save(); c.translate(dx*u,-3.2*u); c.rotate(a); c.fillRect(-0.8*u,-2.4*u,1.6*u,3.8*u); c.restore(); c.beginPath(); c.arc(dx*u*0.55,0.4*u,0.45*u,0,7); c.fill(); c.beginPath(); c.arc(dx*u*0.55,1.8*u,0.35*u,0,7); c.fill(); });
    c.fillRect(-5.2*u,3*u,4.4*u,1.6*u); c.fillRect(0.8*u,3*u,4.4*u,1.6*u); c.fillStyle='#fff'; c.beginPath(); c.arc(-2.9*u,3*u,0.8*u,0,7); c.arc(2.9*u,3*u,0.8*u,0,7); c.fill(); }
  else if(g===5){ c.beginPath(); c.arc(0,-1.2*u,2.6*u,0,7); c.fill(); c.fillRect(-1.4*u,0.8*u,2.8*u,1.6*u); c.fillStyle='#fff'; c.beginPath(); c.arc(-1*u,-1.4*u,0.75*u,0,7); c.arc(1*u,-1.4*u,0.75*u,0,7); c.fill();
    c.lineWidth=u*0.9; c.beginPath(); c.moveTo(-3.4*u,3*u); c.lineTo(3.4*u,5.2*u); c.moveTo(3.4*u,3*u); c.lineTo(-3.4*u,5.2*u); c.stroke(); }
  else if(g===6){ c.fillRect(-0.8*u,-5*u,1.6*u,6.4*u); c.beginPath(); c.arc(0,3.2*u,1*u,0,7); c.fill(); }
  else if(g===7){ c.beginPath(); c.arc(0,-3.2*u,1.6*u,0,7); c.fill(); rr(c,-3*u,-1.2*u,6*u,6*u,1.5*u); c.fill(); c.fillStyle='#fff'; for(let i=0;i<8;i++){ const a=i*0.785, r=i%2?0.7*u:1.8*u; c.beginPath(); c.moveTo(0,1.6*u); c.lineTo(Math.cos(a)*r,1.6*u+Math.sin(a)*r); c.lineTo(Math.cos(a+0.4)*0.5*u,1.6*u+Math.sin(a+0.4)*0.5*u); c.fill(); } }
  else { c.lineWidth=u*0.7; c.beginPath(); c.moveTo(-3*u,4*u); c.lineTo(-3*u,-3.5*u); c.moveTo(-3*u,-1*u); c.lineTo(-4.6*u,-2.6*u); c.moveTo(-3*u,-1.8*u); c.lineTo(-1.6*u,-3.4*u); c.stroke(); c.fillRect(-5*u,4*u,10*u,0.7*u);
    c.beginPath(); c.ellipse(1.8*u,2.6*u,2.4*u,1*u,0,0,7); c.fill(); c.beginPath(); c.moveTo(4*u,2.6*u); c.lineTo(5*u,1.6*u); c.lineTo(5*u,3.6*u); c.fill(); }
  c.restore(); }
TB.topic({
id:ID, subj:'chem', ord:82, short:'R = L × S',
hint:[],
route:[{re:'hazard (symbols?|pictograms?|labels?|warning signs?)|ghs|hazard pictograms?|risk assessments?|lab(oratory)? safety|safety (rules|goggles|in the lab)|safe practice|chemical spill|first aid in the lab|símbolos? de peligro|pictogramas? de peligro|evaluación de riesgos|seguridad en el laboratorio|खतरे के (प्रतीक|चिह्न)|जोखिम आकलन|प्रयोगशाला (में )?सुरक्षा|ప్రమాద (చిహ్న|సంకేత)|ప్రమాద అంచనా|ప్రయోగశాల భద్రత|அபாயக் குறி|இடர் மதிப்பீடு|ஆய்வக பாதுகாப்பு|ಅಪಾಯ (ಚಿಹ್ನೆ|ಸಂಕೇತ)|ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ|ಪ್ರಯೋಗಾಲಯ ಸುರಕ್ಷತೆ',kw:'ls',s:12}],
formula:'risk = likelihood × severity &nbsp;·&nbsp; 1–4 low · 5–9 medium · 10–25 high',
params:{ m:{l:'p.m',choice:MODES}, g:{l:'p.g',choice:G}, L:{l:'p.L',u:'',min:1,max:5,step:1}, S:{l:'p.S',u:'',min:1,max:5,step:1}, k:{l:'p.k',u:'',min:0,max:3,step:1} },
examples:[
  {id:'bunsen',set:{m:MODES[1],g:G[1],L:4,S:3,k:2}},
  {id:'bleach',set:{m:MODES[0],g:G[4],L:3,S:4,k:2}},
  {id:'petrol',set:{m:MODES[0],g:G[1],L:2,S:5,k:2}},
  {id:'farm',set:{m:MODES[0],g:G[5],L:3,S:4,k:3}},
  {id:'oxygen',set:{m:MODES[0],g:G[3],L:2,S:4,k:1}},
  {id:'habits',set:{m:MODES[2],g:G[6],L:3,S:3,k:3}},
  {id:'spill',set:{m:MODES[3],g:G[4],L:3,S:3,k:1}}
],
calc,
vals(p,r,ex){ return [[tx('p.m'),tx('mode.'+r.mode)],[tx('p.g'),G[r.g]+' '+tx('g.'+r.g)],[tx('v.before'),r.L+' × '+r.S+' = '+r.r1+' ('+tx('lv.'+r.lv1)+')'],
  [tx('v.after',{k:r.k}),r.L2+' × '+r.S+' = '+r.r2+' ('+tx('lv.'+r.lv2)+')']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), gn=tx('g.'+r.g), lv=v=>tx('lv.'+v), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['bunsen','bleach','petrol','farm','oxygen','habits','spill'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('diamond',{gn,s:tx('s.'+r.g)}));
  out.push(S('idea'));
  out.push(S('score',{L:r.L,S:r.S,r1:r.r1,lv:lv(r.lv1)}));
  out.push(r.k===0?S('noCtl',{r1:r.r1})
    :S(r.k>1?'ctlN':'ctl1',{fl:r.L-r.k<1?S('floor'):'',k:r.k,L2:r.L2,S:r.S,r2:r.r2,lv:lv(r.lv2)}));
  if(r.mode==='acc'||ex.id==='spill') out.push(S('acc'));
  else out.push(S('safe',{d:tx('d.'+r.g)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const a={L:r.L,S:r.S,r1:r.r1,k:r.k,L2:r.L2,r2:r.r2,l1:tx('lv.'+r.lv1),l2:tx('lv.'+r.lv2),g:tx('g.'+r.g)};
  return [tx('k.'+r.mode),tx('risk',a),tx('m.'+r.g,a),tx('q.'+r.mode),tx('x.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const md=r.mode, done=t>=999, u=done?1:(t%5)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+md),316,38,THEME.gold,15);
  // right: the risk meter, before and after the controls
  label(c,tx('c.meter'),788,38,THEME.gold,15);
  [[r.r1,r.lv1,'c.before',90],[r.r2,r.lv2,'c.after',230]].forEach(([v,l,k2,y],i)=>{ label(c,tx(k2,{k:r.k}),788,y,THEME.ink,13);
    c.fillStyle='rgba(128,128,128,0.2)'; rr(c,660,y+20,256,26,8); c.fill(); const w=256*v/25*(i===0||done?1:clamp(0.3+u,0,1)); c.fillStyle=LCOL[l]; rr(c,660,y+20,Math.max(12,w),26,8); c.fill();
    label(c,(i?r.L2:r.L)+' × '+r.S+' = '+v,720,y+72,THEME.ink,15); label(c,tx('lv.'+l),860,y+72,LCOL[l],15); });
  label(c,'🛡️ × '+r.k,788,370,THEME.good,16); label(c,tx('c.ctrl'),788,402,THEME.muted,12);
  if(md==='sym'){
    const pul=done?1:1+0.04*Math.sin(t*3); picto(c,150,190,96*pul,r.g);
    label(c,G[r.g]+' '+tx('g.'+r.g),420,120,THEME.gold,16); label(c,tx('c.means'),420,160,THEME.muted,12); label(c,tx('s.'+r.g),420,190,THEME.ink,13);
    label(c,tx('c.do'),420,236,THEME.muted,12); label(c,tx('d.'+r.g),420,266,THEME.good,13);
    G.forEach((e,i)=>{ const x=52+i*63, y=360, on=i===r.g; picto(c,x,y,on?26:21,i); if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(x,y,32,0,7); c.stroke(); } });
    label(c,tx('c.nine'),316,408,THEME.muted,12);
  } else if(md==='risk'){
    const x0=110, y0=80, cs=58;
    for(let i=1;i<=5;i++) for(let j=1;j<=5;j++){ const v=i*j; c.fillStyle=LCOL[lev(v)]; c.globalAlpha=0.55; c.fillRect(x0+(i-1)*cs,y0+(5-j)*cs,cs-3,cs-3); c.globalAlpha=1;
      c.fillStyle='#fff'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(v),x0+(i-0.5)*cs,y0+(5.5-j)*cs); }
    label(c,tx('c.like')+' →',x0+2.5*cs,y0+5*cs+24,THEME.ink,13); label(c,tx('c.sev')+' ↑',x0+2.5*cs,y0-16,THEME.ink,13);
    const px=L=>x0+(L-0.5)*cs, py=y0+(5.5-r.S)*cs, f=done?1:clamp(u*1.4,0,1), mx=px(r.L)+(px(r.L2)-px(r.L))*f;
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(px(r.L),py,22,0,7); c.stroke(); if(r.k>0) TB.arrow(c,px(r.L)-24,py,px(r.L2)+24,py,THEME.good,null,4);
    c.fillStyle=THEME.good; c.beginPath(); c.arc(mx,py,12,0,7); c.fill();
    label(c,tx('c.hz.'+ex.id),508,120,THEME.ink,12); label(c,tx('c.rk.'+ex.id),508,180,THEME.ink,12); label(c,tx('c.ct.'+ex.id),508,240,THEME.good,12);
  } else if(md==='safe'){
    const items=['h1','h2','h3','h4','h5','h6'], n=done?6:Math.floor(u*7);
    items.forEach((k2,i)=>{ const x=i%2?330:40, y=80+Math.floor(i/2)*110, on=i<n; c.fillStyle=on?'rgba(102,187,106,0.25)':'rgba(128,128,128,0.12)'; rr(c,x,y,250,88,12); c.fill();
      c.font='34px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(['🥽','💇','🎒','🚫','🏷️','🧼'][i],x+12,y+44); label(c,(on?'✔ ':'')+tx('c.'+k2),x+160,y+44,on?THEME.ink:THEME.muted,12); });
  } else {
    const st=['a1','a2','a3','a4'], n=done?4:Math.floor(u*5);
    st.forEach((k2,i)=>{ const y=78+i*86, on=i<n; c.fillStyle=on?'rgba(239,83,80,0.22)':'rgba(128,128,128,0.12)'; rr(c,40,y,540,70,12); c.fill();
      label(c,(i+1)+'',70,y+35,THEME.gold,18); label(c,tx('c.'+k2),320,y+24,on?THEME.ink:THEME.muted,13); label(c,tx('c.'+k2+'b'),320,y+50,THEME.muted,11); });
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.sum',{r1:r.r1,l1:tx('lv.'+r.lv1),k:r.k,r2:r.r2,l2:tx('lv.'+r.lv2)}),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:r.L,S:r.S,k:r.k}),steps:[r.L+' × '+r.S+' = '+r.r1+' → '+tx('lv.'+r.lv1),tx('s1',{L:r.L,k:r.k,L2:r.L2}),r.L2+' × '+r.S+' = '+r.r2+' → '+tx('lv.'+r.lv2)],ans:tx('a1',{r1:r.r1,r2:r.r2,l2:tx('lv.'+r.lv2)})};
  const L=pick([1,2,3,4,5]), S=pick([2,3,4,5]), v=L*S;
  const q2={q:tx('q2',{L,S}),steps:[L+' × '+S+' = '+v,tx('s2')],ans:v+' ('+tx('lv.'+lev(v))+')'};
  const g=pick([0,1,2,3,4,5,6,7,8]);
  const q3={q:tx('q3',{e:G[g]}),steps:[tx('s.'+g),tx('d.'+g)],ans:tx('g.'+g)};
  const k4=pick(['1','2','3','4','5','6']), cls={1:'hz',2:'rk',3:'ct',4:'hz',5:'rk',6:'ct'}[k4];
  const q4={q:tx('q4',{s:tx('st.'+k4)}),steps:[tx('s4a'),tx('s4b')],ans:tx('cl.'+cls)};
  const k5=pick(['eye','burn','glass','spill']);
  const q5={q:tx('q5',{s:tx('ac.'+k5)}),steps:[tx('s5'),tx('ad.'+k5)],ans:tx('aa.'+k5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const gi=G.findIndex((e,i)=>has(q,KW['g'+i])); if(gi>=0) setP('g',G[gi],tx('p.g')+' = '+tx('g.'+gi));
  const before=n=>x.raw.slice(Math.max(0,n.at-24),n.at).toLowerCase(), after=n=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'').slice(0,24);
  const last=(b,l)=>Math.max(-1,...(l||[]).map(w=>b.lastIndexOf(w))), keys=[['L',KW.lk],['S',KW.sv],['k',KW.ct]];
  nums.filter(n=>!n.kind&&n.v>=0&&n.v<=5).forEach(n=>{ const b=before(n), a=after(n).trimStart();
    let key=(keys.find(([,l])=>(l||[]).some(w=>a.startsWith(w)))||[])[0];
    if(!key){ let best=-1; keys.forEach(([k2,l])=>{ const i=last(b,l); if(i>best){ best=i; key=k2; } }); if(best<0) key=null; }
    if(key){ n.kind='used'; setP(key,n.v); } }); },
tests:[
  ["en","risk assessment for a Bunsen burner: likelihood 4, severity 3, 2 controls","bunsen",{"m":"🎲 × 💥","L":4,"S":3,"k":2}],
  ["en","hazard symbols: corrosive pictogram on bleach under the kitchen sink","bleach",{"m":"⚠️ ◆","g":"🧪✋"}],
  ["en","hazard symbol: flammable pictogram on a petrol can in the garage","petrol",{"m":"⚠️ ◆","g":"🔥"}],
  ["en","pesticide on a farm: toxic skull hazard symbol","farm",{"m":"⚠️ ◆","g":"☠️"}],
  ["en","hazard symbol for gas under pressure on a hospital oxygen cylinder","oxygen",{"m":"⚠️ ◆","g":"🛢️"}],
  ["en","lab safety rules before a practical: goggles, tie hair back","habits",{"m":"🥽 ✔"}],
  ["en","chemical spill in the lab: what to do in an accident","spill",{"m":"🚑 1 · 2 · 3"}],
  ["es","evaluación de riesgos del mechero Bunsen: probabilidad 3, gravedad 4","bunsen",{"m":"🎲 × 💥","L":3,"S":4}],
  ["es","símbolo de peligro corrosivo en la lejía de la cocina","bleach",{"m":"⚠️ ◆","g":"🧪✋"}],
  ["hi","प्रयोगशाला सुरक्षा: गॉगल्स पहनें, बाल बाँधें","habits",{"m":"🥽 ✔"}],
  ["hi","खतरे के प्रतीक: पेट्रोल के डिब्बे पर ज्वलनशील चिह्न","petrol",{"m":"⚠️ ◆","g":"🔥"}],
  ["te","ప్రమాద అంచనా: బన్సెన్ బర్నర్, సంభావ్యత 2, తీవ్రత 5","bunsen",{"m":"🎲 × 💥","L":2,"S":5}],
  ["te","ప్రయోగశాలలో రసాయనం ఒలికింది: ప్రమాదం జరిగితే ఏమి చేయాలి, ప్రయోగశాల భద్రత","spill",{"m":"🚑 1 · 2 · 3"}],
  ["ta","அபாயக் குறி: மருத்துவமனை ஆக்சிஜன் உருளையில் அழுத்த வாயு","oxygen",{"m":"⚠️ ◆","g":"🛢️"}],
  ["ta","இடர் மதிப்பீடு: புன்சன் சுடர், வாய்ப்பு 4, தீவிரம் 3","bunsen",{"m":"🎲 × 💥","L":4,"S":3}],
  ["kn","ಅಪಾಯ ಚಿಹ್ನೆ: ಹೊಲದಲ್ಲಿ ಕೀಟನಾಶಕದ ವಿಷ ತಲೆಬುರುಡೆ","farm",{"m":"⚠️ ◆","g":"☠️"}],
  ["kn","ಪ್ರಯೋಗಾಲಯ ಸುರಕ್ಷತೆ ನಿಯಮಗಳು: ಕನ್ನಡಕ ಧರಿಸಿ, ಕೂದಲು ಕಟ್ಟಿ","habits",{"m":"🥽 ✔"}]
],
i18n:{
 en:{
  "sw.i.bunsen":"In the school lab you light a Bunsen burner: a gas burner with a very hot flame.","sw.i.bleach":"At home, a bottle of bleach (a strong cleaner) sits under the kitchen sink.","sw.i.petrol":"In a garage there is a can of petrol.","sw.i.farm":"On a farm, a farmer sprays pesticide (a poison for insects) on the crops.","sw.i.oxygen":"In a hospital, oxygen is kept in a tall metal cylinder.","sw.i.habits":"You are about to start a practical (a hands-on experiment) in the lab.","sw.i.spill":"A bottle tips over in the lab and spills.","sw.diamond":"The red diamond shown means <b>{gn}</b>: it {s}.","sw.idea":"A <b>hazard</b> could hurt you. The <b>risk</b> is how likely and how bad the harm is. A control, like goggles, makes it smaller.","sw.score":"Score the risk: likelihood {L} (how likely, 1 to 5) × severity {S} (how bad, 1 to 5) = <b>{r1}</b>, which is {lv}.","sw.noCtl":"With no controls in place, the risk stays at {r1}.","sw.floor":" (but never below 1)","sw.ctl1":"Each control lowers the likelihood by 1{fl}. With {k} control: {L2} × {S} = <b>{r2}</b>, now {lv}. The severity stays the same.","sw.ctlN":"Each control lowers the likelihood by 1{fl}. With {k} controls: {L2} × {S} = <b>{r2}</b>, now {lv}. The severity stays the same.","sw.acc":"If an accident happens: stop, tell the teacher at once, keep others back, and do only what the teacher says.","sw.safe":"Stay safe: {d}.","sw.try":"Try it: move \"controls in place\" and watch the risk meter fall.",
  "name":"Lab Safety: Hazard Symbols & Risk",
  "fsub":"a hazard is something that could cause harm; the risk is how likely and how bad the harm is (risk = likelihood × severity); controls make the risk smaller",
  "idea":"Hazard symbols (red diamonds) warn what a substance can do: catch fire, burn skin, poison or harm the environment. Before a practical we do a risk assessment: name each hazard, say what could go wrong (the risk), score it as likelihood × severity, and add controls such as goggles or a heatproof mat to make it smaller. If an accident happens: stop, tell the teacher, and follow their instructions.",
  "p.m":"what to show","p.g":"hazard symbol","p.L":"likelihood (1–5)","p.S":"severity (1–5)","p.k":"controls in place",
  "mode.sym":"hazard symbols","mode.risk":"risk assessment","mode.safe":"safe habits","mode.acc":"what to do in an accident",
  "ex.bunsen":"🔥 Bunsen burner (school lab)","ex.bleach":"🧴 Bleach under the kitchen sink (home)","ex.petrol":"⛽ Petrol can in a garage","ex.farm":"🌾 Pesticide spray on a farm","ex.oxygen":"🏥 Oxygen cylinder in a hospital","ex.habits":"🥽 Safe habits before a practical","ex.spill":"🧪 A spill in the lab: what to do",
  "g.0":"explosive","g.1":"flammable","g.2":"oxidising","g.3":"gas under pressure","g.4":"corrosive","g.5":"toxic","g.6":"harmful or irritant","g.7":"serious health hazard","g.8":"hazardous to the environment",
  "s.0":"can explode with heat or a knock","s.1":"catches fire easily","s.2":"makes other things burn more fiercely","s.3":"holds gas stored under pressure","s.4":"burns skin and eyes, damages metal","s.5":"can poison, even in small amounts","s.6":"can irritate skin, eyes or lungs","s.7":"can harm organs over time","s.8":"harms living things in water",
  "d.0":"only experts handle it","d.1":"keep away from flames and heat","d.2":"keep away from fuels","d.3":"keep upright and secured","d.4":"wear goggles and gloves","d.5":"gloves; never taste; wash hands","d.6":"avoid contact; open windows","d.7":"follow the label; use protection","d.8":"never pour down the drain",
  "m.0":"The explosive symbol: such substances are kept and used only by trained experts.","m.1":"The flame symbol means flammable: keep it away from flames, sparks and heat.","m.2":"The flame over a circle means oxidising: it can make a fire much fiercer.","m.3":"The gas cylinder means gas under pressure: a damaged cylinder can burst or shoot off.","m.4":"The corrosive symbol: it can burn skin and eyes, so goggles and gloves are needed.","m.5":"The skull means toxic: even a little can poison, so never taste and always wash hands.","m.6":"The exclamation mark means harmful or irritant: it can irritate skin, eyes or lungs.","m.7":"The person with a star means a serious health hazard: it can harm organs over time.","m.8":"The dead tree and fish mean hazardous to the environment: never pour it down the drain.",
  "lv.low":"low","lv.med":"medium","lv.high":"high","v.before":"risk before controls","v.after":"risk with controls ({k})",
  "risk":"Before controls: likelihood {L} × severity {S} = {r1} ({l1}). With {k} controls the likelihood drops to {L2}: {L2} × {S} = {r2} ({l2}).",
  "k.sym":"Hazard symbols are red diamonds with a black picture. Each one tells you the kind of harm, and the label says how to stay safe.",
  "k.risk":"A hazard is what could cause harm. The risk is the chance of harm and how bad it would be. A control is what we do to make the risk smaller.",
  "k.safe":"Good habits make every practical safer: goggles on, hair tied back, bags away, no food or drink, read the labels, wash your hands.",
  "k.acc":"In an accident: stop, tell the teacher at once, keep others back, and do only what the teacher says. Do not try to clear up glass or spills yourself.",
  "q.sym":"Ask: where at home can you find a hazard symbol?","q.risk":"Ask: which control lowers the severity, not just the likelihood?","q.safe":"Ask: why do we stand up during practicals with heat?","q.acc":"Ask: why should only the teacher clear up broken glass?",
  "x.bunsen":"Hazard: a hot flame. Risk: hair or a sleeve catches fire. Controls: tie hair back, use the safety flame when not heating, use a heatproof mat.",
  "x.bleach":"Bleach is corrosive. Keep it in its own bottle, high up and closed, and never mix it with other cleaners.",
  "x.petrol":"Petrol is flammable, and its vapour can catch fire from a spark. It is stored in a closed, labelled can away from heat.",
  "x.farm":"Farmers spray pesticides wearing gloves and a mask, keep children away, and wash afterwards.",
  "x.oxygen":"Oxygen cylinders are chained upright, and nobody smokes nearby, because oxygen makes fires fiercer.",
  "x.habits":"Most school accidents are small and avoidable: goggles, tidy benches and listening to instructions prevent most of them.",
  "x.spill":"A spill is reported at once. The teacher decides how to clear it; others step back.",
  "c.meter":"risk meter","c.before":"before controls","c.after":"with controls: {k}","c.ctrl":"each control lowers the likelihood by 1","c.means":"it means:","c.do":"stay safe:","c.nine":"the 9 hazard symbols",
  "c.like":"likelihood","c.sev":"severity",
  "c.hz.bunsen":"hazard: hot flame","c.rk.bunsen":"risk: hair catches fire","c.ct.bunsen":"control: tie hair, safety flame",
  "c.hz.bleach":"hazard: corrosive liquid","c.rk.bleach":"risk: splash in the eyes","c.ct.bleach":"control: goggles, closed cap",
  "c.hz.petrol":"hazard: flammable liquid","c.rk.petrol":"risk: vapour catches fire","c.ct.petrol":"control: closed can, no flames",
  "c.hz.farm":"hazard: toxic spray","c.rk.farm":"risk: breathing it in","c.ct.farm":"control: mask, gloves, washing",
  "c.hz.oxygen":"hazard: gas under pressure","c.rk.oxygen":"risk: cylinder falls","c.ct.oxygen":"control: chain it upright",
  "c.hz.habits":"hazard: many at once","c.rk.habits":"risk: careless mistakes","c.ct.habits":"control: good habits",
  "c.hz.spill":"hazard: spilled chemical","c.rk.spill":"risk: skin contact, slipping","c.ct.spill":"control: tell the teacher",
  "c.h1":"goggles on","c.h2":"long hair tied back","c.h3":"bags and stools away","c.h4":"no food or drink","c.h5":"read hazard labels","c.h6":"wash hands after",
  "c.a1":"stop and tell the teacher","c.a1b":"straight away, even if it seems small","c.a2":"keep others back","c.a2b":"make space; do not touch the spill or glass","c.a3":"follow the teacher's instructions","c.a3b":"e.g. rinse skin or eyes with cold running water","c.a4":"report it afterwards","c.a4b":"so it does not happen again",
  "c.sum":"risk {r1} ({l1}) → controls: {k} → {r2} ({l2})",
  "q1":"A practical has likelihood {L} and severity {S}. What is the risk score? {k} controls each lower the likelihood by 1. What is the new score and level?",
  "s1":"Likelihood {L} − {k} controls = {L2} (never below 1).","a1":"{r1} → {r2} ({l2})",
  "q2":"An activity has likelihood {L} and severity {S}. Find the risk score and its level.","s2":"Levels: 1–4 low, 5–9 medium, 10–25 high.",
  "q3":"What does the hazard symbol {e} mean, and how do you stay safe?",
  "q4":"Hazard, risk or control? “{s}”","s4a":"Hazard: something that could cause harm. Risk: what could go wrong, and how likely.","s4b":"Control: an action that makes the risk smaller.",
  "st.1":"Concentrated acid is corrosive.","st.2":"Acid could splash into your eyes while pouring.","st.3":"Wear goggles and pour slowly.","st.4":"A Bunsen flame is very hot.","st.5":"Long hair could catch fire.","st.6":"Tie long hair back.",
  "cl.hz":"a hazard","cl.rk":"a risk","cl.ct":"a control",
  "q5":"In the lab: {s}. What should you do first?","s5":"First: stop and tell the teacher straight away.",
  "ac.eye":"a chemical splashes into a classmate's eye","ac.burn":"you touch a hot tripod","ac.glass":"a beaker breaks on the floor","ac.spill":"a bottle tips over and spills",
  "ad.eye":"The teacher will have the eye rinsed with plenty of clean cold running water.","ad.burn":"Cool the burn under cold running water, as the teacher directs.","ad.glass":"Do not pick it up: the teacher clears it with a brush and pan.","ad.spill":"Step back and keep others away while the teacher deals with it.",
  "aa.eye":"tell the teacher; rinse with cold running water","aa.burn":"tell the teacher; cold running water","aa.glass":"tell the teacher; do not touch","aa.spill":"tell the teacher; keep back"
 },
 es:{
  "sw.i.bunsen":"En el laboratorio del colegio enciendes un mechero Bunsen: un quemador de gas con una llama muy caliente.","sw.i.bleach":"En casa, una botella de lejía (un limpiador fuerte) está bajo el fregadero.","sw.i.petrol":"En un garaje hay una lata de gasolina.","sw.i.farm":"En una granja, un agricultor rocía pesticida (un veneno para insectos) sobre los cultivos.","sw.i.oxygen":"En un hospital, el oxígeno se guarda en una bombona alta de metal.","sw.i.habits":"Vas a empezar una práctica (un experimento con las manos) en el laboratorio.","sw.i.spill":"En el laboratorio se vuelca una botella y se derrama.","sw.diamond":"El rombo rojo que se ve significa <b>{gn}</b>: {s}.","sw.idea":"Un <b>peligro</b> podría hacerte daño. El <b>riesgo</b> es lo probable y lo grave que es ese daño. Una medida de control, como las gafas, lo reduce.","sw.score":"Puntúa el riesgo: probabilidad {L} (lo probable, de 1 a 5) × gravedad {S} (lo grave, de 1 a 5) = <b>{r1}</b>, que es {lv}.","sw.noCtl":"Sin medidas de control, el riesgo se queda en {r1}.","sw.floor":" (pero nunca por debajo de 1)","sw.ctl1":"Cada medida baja la probabilidad en 1{fl}. Con {k} medida: {L2} × {S} = <b>{r2}</b>, ahora {lv}. La gravedad no cambia.","sw.ctlN":"Cada medida baja la probabilidad en 1{fl}. Con {k} medidas: {L2} × {S} = <b>{r2}</b>, ahora {lv}. La gravedad no cambia.","sw.acc":"Si hay un accidente: para, avisa al docente enseguida, aparta a los demás y haz solo lo que diga el docente.","sw.safe":"Para estar seguro: {d}.","sw.try":"Pruébalo: mueve \"medidas de control\" y mira cómo baja el medidor de riesgo.",
  "name":"Seguridad en el laboratorio: símbolos de peligro y riesgo",
  "fsub":"un peligro es algo que puede causar daño; el riesgo es lo probable y lo grave que es ese daño (riesgo = probabilidad × gravedad); las medidas de control reducen el riesgo",
  "idea":"Los símbolos de peligro (rombos rojos) avisan de lo que puede hacer una sustancia: arder, quemar la piel, envenenar o dañar el medio ambiente. Antes de una práctica se hace una evaluación de riesgos: se nombra cada peligro, se dice qué puede salir mal (el riesgo), se puntúa como probabilidad × gravedad y se añaden medidas, como gafas o una placa resistente al calor, para reducirlo. Si hay un accidente: para, avisa al docente y sigue sus instrucciones.",
  "p.m":"qué mostrar","p.g":"símbolo de peligro","p.L":"probabilidad (1–5)","p.S":"gravedad (1–5)","p.k":"medidas de control",
  "mode.sym":"símbolos de peligro","mode.risk":"evaluación de riesgos","mode.safe":"hábitos seguros","mode.acc":"qué hacer en un accidente",
  "ex.bunsen":"🔥 Mechero Bunsen (laboratorio escolar)","ex.bleach":"🧴 Lejía bajo el fregadero (casa)","ex.petrol":"⛽ Bidón de gasolina en un garaje","ex.farm":"🌾 Pesticida en una granja","ex.oxygen":"🏥 Bombona de oxígeno en un hospital","ex.habits":"🥽 Hábitos seguros antes de una práctica","ex.spill":"🧪 Un derrame en el laboratorio: qué hacer",
  "g.0":"explosivo","g.1":"inflamable","g.2":"comburente","g.3":"gas a presión","g.4":"corrosivo","g.5":"tóxico","g.6":"nocivo o irritante","g.7":"peligro grave para la salud","g.8":"peligroso para el medio ambiente",
  "s.0":"puede explotar con calor o un golpe","s.1":"arde con facilidad","s.2":"hace que otras cosas ardan con más fuerza","s.3":"gas guardado a presión","s.4":"quema piel y ojos, daña metales","s.5":"puede envenenar, incluso en poca cantidad","s.6":"puede irritar piel, ojos o pulmones","s.7":"puede dañar órganos con el tiempo","s.8":"daña a los seres vivos del agua",
  "d.0":"solo lo manejan expertos","d.1":"lejos de llamas y calor","d.2":"lejos de combustibles","d.3":"de pie y bien sujeta","d.4":"gafas y guantes","d.5":"guantes; nunca probar; lavarse las manos","d.6":"evitar el contacto; ventilar","d.7":"seguir la etiqueta; protegerse","d.8":"nunca tirarlo por el desagüe",
  "m.0":"El símbolo de explosivo: estas sustancias solo las guardan y usan expertos formados.","m.1":"La llama significa inflamable: mantenlo lejos de llamas, chispas y calor.","m.2":"La llama sobre un círculo significa comburente: puede hacer un fuego mucho más intenso.","m.3":"La bombona significa gas a presión: una bombona dañada puede reventar o salir disparada.","m.4":"El símbolo de corrosivo: puede quemar piel y ojos, así que hacen falta gafas y guantes.","m.5":"La calavera significa tóxico: un poco puede envenenar; nunca se prueba y siempre hay que lavarse las manos.","m.6":"La exclamación significa nocivo o irritante: puede irritar la piel, los ojos o los pulmones.","m.7":"La persona con una estrella significa peligro grave para la salud: puede dañar órganos con el tiempo.","m.8":"El árbol y el pez muertos significan peligroso para el medio ambiente: nunca por el desagüe.",
  "lv.low":"bajo","lv.med":"medio","lv.high":"alto","v.before":"riesgo sin medidas","v.after":"riesgo con {k} medidas",
  "risk":"Sin medidas: probabilidad {L} × gravedad {S} = {r1} ({l1}). Con {k} medidas la probabilidad baja a {L2}: {L2} × {S} = {r2} ({l2}).",
  "k.sym":"Los símbolos de peligro son rombos rojos con un dibujo negro. Cada uno indica el tipo de daño, y la etiqueta explica cómo protegerse.",
  "k.risk":"Un peligro es lo que puede causar daño. El riesgo es la probabilidad de daño y su gravedad. Una medida de control es lo que hacemos para reducir el riesgo.",
  "k.safe":"Los buenos hábitos hacen más segura cada práctica: gafas puestas, pelo recogido, mochilas fuera, nada de comida ni bebida, leer las etiquetas y lavarse las manos.",
  "k.acc":"En un accidente: para, avisa enseguida al docente, aparta a los demás y haz solo lo que él diga. No intentes recoger vidrios ni derrames tú solo.",
  "q.sym":"Pregunta: ¿dónde puedes encontrar un símbolo de peligro en casa?","q.risk":"Pregunta: ¿qué medida baja la gravedad y no solo la probabilidad?","q.safe":"Pregunta: ¿por qué trabajamos de pie en las prácticas con calor?","q.acc":"Pregunta: ¿por qué solo el docente debe recoger el vidrio roto?",
  "x.bunsen":"Peligro: una llama caliente. Riesgo: que el pelo o una manga ardan. Medidas: recoger el pelo, usar la llama de seguridad cuando no se calienta y una placa resistente al calor.",
  "x.bleach":"La lejía es corrosiva. Se guarda en su propio envase, alta y cerrada, y nunca se mezcla con otros limpiadores.",
  "x.petrol":"La gasolina es inflamable y sus vapores pueden arder con una chispa. Se guarda en un bidón cerrado y etiquetado, lejos del calor.",
  "x.farm":"Los agricultores aplican pesticidas con guantes y mascarilla, mantienen lejos a los niños y se lavan después.",
  "x.oxygen":"Las bombonas de oxígeno se sujetan de pie con cadenas y nadie fuma cerca, porque el oxígeno aviva el fuego.",
  "x.habits":"La mayoría de los accidentes escolares son pequeños y evitables: gafas, mesas ordenadas y escuchar las instrucciones evitan casi todos.",
  "x.spill":"Un derrame se avisa enseguida. El docente decide cómo recogerlo; los demás se apartan.",
  "c.meter":"medidor de riesgo","c.before":"sin medidas","c.after":"con {k} medidas","c.ctrl":"cada medida baja la probabilidad en 1","c.means":"significa:","c.do":"cómo protegerse:","c.nine":"los 9 símbolos de peligro",
  "c.like":"probabilidad","c.sev":"gravedad",
  "c.hz.bunsen":"peligro: llama caliente","c.rk.bunsen":"riesgo: arde el pelo","c.ct.bunsen":"medida: recoger pelo, llama segura",
  "c.hz.bleach":"peligro: líquido corrosivo","c.rk.bleach":"riesgo: salpica a los ojos","c.ct.bleach":"medida: gafas, tapón cerrado",
  "c.hz.petrol":"peligro: líquido inflamable","c.rk.petrol":"riesgo: arden los vapores","c.ct.petrol":"medida: bidón cerrado, sin llamas",
  "c.hz.farm":"peligro: espray tóxico","c.rk.farm":"riesgo: respirarlo","c.ct.farm":"medida: mascarilla, guantes, lavado",
  "c.hz.oxygen":"peligro: gas a presión","c.rk.oxygen":"riesgo: la bombona cae","c.ct.oxygen":"medida: sujetarla con cadena",
  "c.hz.habits":"peligro: muchos a la vez","c.rk.habits":"riesgo: descuidos","c.ct.habits":"medida: buenos hábitos",
  "c.hz.spill":"peligro: sustancia derramada","c.rk.spill":"riesgo: contacto, resbalones","c.ct.spill":"medida: avisar al docente",
  "c.h1":"gafas puestas","c.h2":"pelo largo recogido","c.h3":"mochilas y taburetes fuera","c.h4":"sin comida ni bebida","c.h5":"leer las etiquetas","c.h6":"lavarse las manos",
  "c.a1":"parar y avisar al docente","c.a1b":"enseguida, aunque parezca poco","c.a2":"apartar a los demás","c.a2b":"dejar espacio; no tocar el derrame ni el vidrio","c.a3":"seguir las instrucciones del docente","c.a3b":"p. ej., enjuagar piel u ojos con agua fría corriente","c.a4":"informar después","c.a4b":"para que no se repita",
  "c.sum":"riesgo {r1} ({l1}) → con {k} medidas → {r2} ({l2})",
  "q1":"Una práctica tiene probabilidad {L} y gravedad {S}. ¿Cuál es el riesgo? {k} medidas bajan cada una la probabilidad en 1. ¿Cuál es el nuevo valor y su nivel?",
  "s1":"Probabilidad {L} − {k} medidas = {L2} (nunca menos de 1).","a1":"{r1} → {r2} ({l2})",
  "q2":"Una actividad tiene probabilidad {L} y gravedad {S}. Halla el riesgo y su nivel.","s2":"Niveles: 1–4 bajo, 5–9 medio, 10–25 alto.",
  "q3":"¿Qué significa el símbolo de peligro {e} y cómo te proteges?",
  "q4":"¿Peligro, riesgo o medida de control? «{s}»","s4a":"Peligro: algo que puede causar daño. Riesgo: qué puede salir mal y con qué probabilidad.","s4b":"Medida de control: una acción que reduce el riesgo.",
  "st.1":"El ácido concentrado es corrosivo.","st.2":"El ácido podría salpicar a los ojos al verterlo.","st.3":"Ponerse gafas y verter despacio.","st.4":"La llama del mechero está muy caliente.","st.5":"El pelo largo podría arder.","st.6":"Recogerse el pelo largo.",
  "cl.hz":"un peligro","cl.rk":"un riesgo","cl.ct":"una medida de control",
  "q5":"En el laboratorio: {s}. ¿Qué haces primero?","s5":"Primero: parar y avisar enseguida al docente.",
  "ac.eye":"una sustancia salpica al ojo de un compañero","ac.burn":"tocas un trípode caliente","ac.glass":"un vaso de precipitados se rompe en el suelo","ac.spill":"un frasco se vuelca y se derrama",
  "ad.eye":"El docente hará enjuagar el ojo con mucha agua fría y limpia corriente.","ad.burn":"Enfría la quemadura con agua fría corriente, como indique el docente.","ad.glass":"No lo recojas: el docente lo retira con cepillo y recogedor.","ad.spill":"Apártate y aleja a los demás mientras el docente se ocupa.",
  "aa.eye":"avisar al docente; enjuagar con agua fría corriente","aa.burn":"avisar al docente; agua fría corriente","aa.glass":"avisar al docente; no tocar","aa.spill":"avisar al docente; apartarse"
 },
 hi:{
  "sw.i.bunsen":"स्कूल की प्रयोगशाला में आप बुन्सन बर्नर जलाते हैं: बहुत गरम लौ वाला गैस बर्नर।","sw.i.bleach":"घर पर रसोई के सिंक के नीचे ब्लीच (एक तेज़ सफ़ाई वाला द्रव) की बोतल रखी है।","sw.i.petrol":"एक गैराज में पेट्रोल का डिब्बा है।","sw.i.farm":"खेत पर एक किसान फ़सलों पर कीटनाशक (कीड़ों का ज़हर) छिड़कता है।","sw.i.oxygen":"अस्पताल में ऑक्सीजन धातु के एक ऊँचे सिलेंडर में रखी जाती है।","sw.i.habits":"आप प्रयोगशाला में एक प्रायोगिक कार्य (हाथ से किया जाने वाला प्रयोग) शुरू करने वाले हैं।","sw.i.spill":"प्रयोगशाला में एक बोतल गिरकर छलक जाती है।","sw.diamond":"दिखाया गया लाल हीरा <b>{gn}</b> का संकेत है: {s}।","sw.idea":"<b>खतरा</b> वह है जो आपको चोट पहुँचा सकता है। <b>जोखिम</b> बताता है कि नुकसान कितना संभव और कितना गंभीर है। चश्मे जैसा नियंत्रण इसे कम करता है।","sw.score":"जोखिम का अंक: संभावना {L} (कितना संभव, 1 से 5) × गंभीरता {S} (कितना गंभीर, 1 से 5) = <b>{r1}</b>, यानी {lv}।","sw.noCtl":"कोई नियंत्रण न हो तो जोखिम {r1} ही रहता है।","sw.floor":" (पर कभी 1 से नीचे नहीं)","sw.ctl1":"हर नियंत्रण संभावना को 1 घटाता है{fl}। {k} नियंत्रण के साथ: {L2} × {S} = <b>{r2}</b>, अब {lv}। गंभीरता वही रहती है।","sw.ctlN":"हर नियंत्रण संभावना को 1 घटाता है{fl}। {k} नियंत्रणों के साथ: {L2} × {S} = <b>{r2}</b>, अब {lv}। गंभीरता वही रहती है।","sw.acc":"अगर दुर्घटना हो जाए: रुकिए, तुरंत शिक्षक को बताइए, दूसरों को दूर रखिए, और वही कीजिए जो शिक्षक कहें।","sw.safe":"सुरक्षित रहिए: {d}।","sw.try":"करके देखिए: \"लागू नियंत्रण\" खिसकाइए और जोखिम मीटर को गिरते देखिए।",
  "name":"प्रयोगशाला सुरक्षा: खतरे के प्रतीक और जोखिम",
  "fsub":"खतरा वह है जो हानि पहुँचा सकता है; जोखिम बताता है कि हानि कितनी संभावित और कितनी गंभीर है (जोखिम = संभावना × गंभीरता); नियंत्रण जोखिम को घटाते हैं",
  "idea":"खतरे के प्रतीक (लाल हीरे) बताते हैं कि कोई पदार्थ क्या कर सकता है: आग पकड़ना, त्वचा जलाना, विष देना या पर्यावरण को हानि। प्रयोग से पहले जोखिम आकलन करते हैं: हर खतरे का नाम, क्या गलत हो सकता है (जोखिम), उसका अंक संभावना × गंभीरता, और उसे घटाने के नियंत्रण जैसे गॉगल्स या ऊष्मारोधी चटाई। दुर्घटना हो तो रुकें, शिक्षक को बताएँ और उनके निर्देश मानें।",
  "p.m":"क्या दिखाएँ","p.g":"खतरे का प्रतीक","p.L":"संभावना (1–5)","p.S":"गंभीरता (1–5)","p.k":"लागू नियंत्रण",
  "mode.sym":"खतरे के प्रतीक","mode.risk":"जोखिम आकलन","mode.safe":"सुरक्षित आदतें","mode.acc":"दुर्घटना में क्या करें",
  "ex.bunsen":"🔥 बुनसेन बर्नर (विद्यालय प्रयोगशाला)","ex.bleach":"🧴 रसोई के सिंक के नीचे ब्लीच (घर)","ex.petrol":"⛽ गैराज में पेट्रोल का डिब्बा","ex.farm":"🌾 खेत में कीटनाशक का छिड़काव","ex.oxygen":"🏥 अस्पताल में ऑक्सीजन सिलिंडर","ex.habits":"🥽 प्रयोग से पहले सुरक्षित आदतें","ex.spill":"🧪 प्रयोगशाला में रसायन गिरा: क्या करें",
  "g.0":"विस्फोटक","g.1":"ज्वलनशील","g.2":"ऑक्सीकारक","g.3":"दाब में गैस","g.4":"संक्षारक","g.5":"विषैला","g.6":"हानिकारक या उत्तेजक","g.7":"गंभीर स्वास्थ्य खतरा","g.8":"पर्यावरण के लिए खतरनाक",
  "s.0":"ऊष्मा या झटके से फट सकता है","s.1":"आसानी से आग पकड़ता है","s.2":"दूसरी चीज़ों को और तेज़ जलाता है","s.3":"दाब में भरी गैस","s.4":"त्वचा व आँखें जलाता है, धातु गलाता है","s.5":"थोड़ी मात्रा भी विष दे सकती है","s.6":"त्वचा, आँख या फेफड़ों में जलन","s.7":"समय के साथ अंगों को हानि","s.8":"पानी के जीवों को हानि",
  "d.0":"केवल विशेषज्ञ संभालें","d.1":"लौ और ऊष्मा से दूर रखें","d.2":"ईंधन से दूर रखें","d.3":"सीधा और बँधा रखें","d.4":"गॉगल्स और दस्ताने पहनें","d.5":"दस्ताने; कभी न चखें; हाथ धोएँ","d.6":"संपर्क से बचें; खिड़कियाँ खोलें","d.7":"लेबल मानें; सुरक्षा पहनें","d.8":"नाली में कभी न बहाएँ",
  "m.0":"विस्फोटक प्रतीक: ऐसे पदार्थ केवल प्रशिक्षित विशेषज्ञ रखते और उपयोग करते हैं।","m.1":"लौ का प्रतीक यानी ज्वलनशील: इसे लौ, चिंगारी और ऊष्मा से दूर रखें।","m.2":"गोले पर लौ यानी ऑक्सीकारक: यह आग को बहुत तेज़ कर सकता है।","m.3":"सिलिंडर का प्रतीक यानी दाब में गैस: टूटा सिलिंडर फट या उछल सकता है।","m.4":"संक्षारक प्रतीक: यह त्वचा और आँखें जला सकता है, इसलिए गॉगल्स और दस्ताने चाहिए।","m.5":"खोपड़ी यानी विषैला: थोड़ा-सा भी विष दे सकता है; कभी न चखें, हमेशा हाथ धोएँ।","m.6":"विस्मयादिबोधक चिह्न यानी हानिकारक या उत्तेजक: त्वचा, आँख या फेफड़ों में जलन दे सकता है।","m.7":"तारे वाला व्यक्ति यानी गंभीर स्वास्थ्य खतरा: समय के साथ अंगों को हानि पहुँचा सकता है।","m.8":"मरा पेड़ और मछली यानी पर्यावरण के लिए खतरनाक: इसे नाली में कभी न बहाएँ।",
  "lv.low":"कम","lv.med":"मध्यम","lv.high":"अधिक","v.before":"नियंत्रण से पहले जोखिम","v.after":"{k} नियंत्रणों के साथ जोखिम",
  "risk":"नियंत्रण से पहले: संभावना {L} × गंभीरता {S} = {r1} ({l1})। {k} नियंत्रणों से संभावना {L2} हो जाती है: {L2} × {S} = {r2} ({l2})।",
  "k.sym":"खतरे के प्रतीक लाल हीरे होते हैं जिनमें काला चित्र होता है। हर प्रतीक हानि का प्रकार बताता है, और लेबल बताता है कि सुरक्षित कैसे रहें।",
  "k.risk":"खतरा वह है जो हानि पहुँचा सकता है। जोखिम हानि की संभावना और उसकी गंभीरता है। नियंत्रण वह है जो हम जोखिम घटाने के लिए करते हैं।",
  "k.safe":"अच्छी आदतें हर प्रयोग को सुरक्षित बनाती हैं: गॉगल्स पहनें, बाल बाँधें, बस्ते दूर रखें, खाना-पीना नहीं, लेबल पढ़ें, हाथ धोएँ।",
  "k.acc":"दुर्घटना में: रुकें, तुरंत शिक्षक को बताएँ, दूसरों को दूर रखें, और केवल वही करें जो शिक्षक कहें। काँच या गिरा रसायन खुद साफ़ न करें।",
  "q.sym":"पूछें: घर में खतरे का प्रतीक कहाँ मिल सकता है?","q.risk":"पूछें: कौन-सा नियंत्रण केवल संभावना नहीं, गंभीरता भी घटाता है?","q.safe":"पूछें: ऊष्मा वाले प्रयोग में हम खड़े होकर क्यों काम करते हैं?","q.acc":"पूछें: टूटा काँच केवल शिक्षक ही क्यों साफ़ करें?",
  "x.bunsen":"खतरा: गर्म लौ। जोखिम: बाल या आस्तीन में आग। नियंत्रण: बाल बाँधें, गर्म न करते समय सुरक्षा लौ रखें, ऊष्मारोधी चटाई लगाएँ।",
  "x.bleach":"ब्लीच संक्षारक है। इसे अपनी ही बोतल में, ऊँचाई पर और बंद रखें, और कभी दूसरे क्लीनरों से न मिलाएँ।",
  "x.petrol":"पेट्रोल ज्वलनशील है और उसकी वाष्प चिंगारी से आग पकड़ सकती है। इसे बंद, लेबल वाले डिब्बे में ऊष्मा से दूर रखते हैं।",
  "x.farm":"किसान दस्ताने और मास्क पहनकर कीटनाशक छिड़कते हैं, बच्चों को दूर रखते हैं और बाद में नहाते-धोते हैं।",
  "x.oxygen":"ऑक्सीजन सिलिंडर सीधे ज़ंजीर से बँधे रहते हैं और पास में कोई धूम्रपान नहीं करता, क्योंकि ऑक्सीजन आग को तेज़ करती है।",
  "x.habits":"विद्यालय की ज़्यादातर दुर्घटनाएँ छोटी और टाली जा सकने वाली होती हैं: गॉगल्स, साफ़ मेज़ और निर्देश सुनना इन्हें रोकते हैं।",
  "x.spill":"रसायन गिरे तो तुरंत बताएँ। उसे कैसे साफ़ करना है, यह शिक्षक तय करते हैं; बाकी पीछे हटें।",
  "c.meter":"जोखिम मीटर","c.before":"नियंत्रण से पहले","c.after":"{k} नियंत्रणों के साथ","c.ctrl":"हर नियंत्रण संभावना 1 घटाता है","c.means":"अर्थ:","c.do":"सुरक्षित रहें:","c.nine":"खतरे के 9 प्रतीक",
  "c.like":"संभावना","c.sev":"गंभीरता",
  "c.hz.bunsen":"खतरा: गर्म लौ","c.rk.bunsen":"जोखिम: बालों में आग","c.ct.bunsen":"नियंत्रण: बाल बाँधें, सुरक्षा लौ",
  "c.hz.bleach":"खतरा: संक्षारक द्रव","c.rk.bleach":"जोखिम: आँखों में छींटे","c.ct.bleach":"नियंत्रण: गॉगल्स, बंद ढक्कन",
  "c.hz.petrol":"खतरा: ज्वलनशील द्रव","c.rk.petrol":"जोखिम: वाष्प में आग","c.ct.petrol":"नियंत्रण: बंद डिब्बा, लौ नहीं",
  "c.hz.farm":"खतरा: विषैला छिड़काव","c.rk.farm":"जोखिम: साँस में जाना","c.ct.farm":"नियंत्रण: मास्क, दस्ताने, धुलाई",
  "c.hz.oxygen":"खतरा: दाब में गैस","c.rk.oxygen":"जोखिम: सिलिंडर गिरना","c.ct.oxygen":"नियंत्रण: सीधा बाँधें",
  "c.hz.habits":"खतरा: एक साथ कई","c.rk.habits":"जोखिम: लापरवाही","c.ct.habits":"नियंत्रण: अच्छी आदतें",
  "c.hz.spill":"खतरा: गिरा हुआ रसायन","c.rk.spill":"जोखिम: त्वचा पर लगना, फिसलना","c.ct.spill":"नियंत्रण: शिक्षक को बताएँ",
  "c.h1":"गॉगल्स पहनें","c.h2":"लंबे बाल बाँधें","c.h3":"बस्ते, स्टूल दूर","c.h4":"खाना-पीना नहीं","c.h5":"खतरे के लेबल पढ़ें","c.h6":"बाद में हाथ धोएँ",
  "c.a1":"रुकें और शिक्षक को बताएँ","c.a1b":"तुरंत, चाहे छोटा लगे","c.a2":"दूसरों को दूर रखें","c.a2b":"जगह बनाएँ; रसायन या काँच न छुएँ","c.a3":"शिक्षक के निर्देश मानें","c.a3b":"जैसे त्वचा या आँख को ठंडे बहते पानी से धोना","c.a4":"बाद में सूचना दें","c.a4b":"ताकि फिर न हो",
  "c.sum":"जोखिम {r1} ({l1}) → {k} नियंत्रणों से → {r2} ({l2})",
  "q1":"एक प्रयोग की संभावना {L} और गंभीरता {S} है। जोखिम अंक क्या है? {k} नियंत्रण हर एक संभावना 1 घटाता है। नया अंक और स्तर क्या है?",
  "s1":"संभावना {L} − {k} नियंत्रण = {L2} (1 से कम नहीं)।","a1":"{r1} → {r2} ({l2})",
  "q2":"एक गतिविधि की संभावना {L} और गंभीरता {S} है। जोखिम अंक और उसका स्तर ज्ञात करें।","s2":"स्तर: 1–4 कम, 5–9 मध्यम, 10–25 अधिक।",
  "q3":"खतरे का प्रतीक {e} क्या बताता है, और सुरक्षित कैसे रहें?",
  "q4":"खतरा, जोखिम या नियंत्रण? “{s}”","s4a":"खतरा: जो हानि पहुँचा सकता है। जोखिम: क्या गलत हो सकता है और कितनी संभावना से।","s4b":"नियंत्रण: वह कार्य जो जोखिम घटाता है।",
  "st.1":"सांद्र अम्ल संक्षारक है।","st.2":"डालते समय अम्ल आँखों में छिटक सकता है।","st.3":"गॉगल्स पहनें और धीरे डालें।","st.4":"बुनसेन की लौ बहुत गर्म है।","st.5":"लंबे बालों में आग लग सकती है।","st.6":"लंबे बाल बाँधें।",
  "cl.hz":"खतरा","cl.rk":"जोखिम","cl.ct":"नियंत्रण",
  "q5":"प्रयोगशाला में: {s}। सबसे पहले क्या करें?","s5":"पहले: रुकें और तुरंत शिक्षक को बताएँ।",
  "ac.eye":"सहपाठी की आँख में रसायन छिटक गया","ac.burn":"आपने गर्म तिपाई छू ली","ac.glass":"फ़र्श पर बीकर टूट गया","ac.spill":"बोतल लुढ़ककर गिर गई",
  "ad.eye":"शिक्षक आँख को खूब साफ़ ठंडे बहते पानी से धुलवाएँगे।","ad.burn":"शिक्षक के बताए अनुसार जले को ठंडे बहते पानी में ठंडा करें।","ad.glass":"इसे न उठाएँ: शिक्षक ब्रश और पैन से हटाएँगे।","ad.spill":"पीछे हटें और दूसरों को दूर रखें, शिक्षक संभालेंगे।",
  "aa.eye":"शिक्षक को बताएँ; ठंडे बहते पानी से धोएँ","aa.burn":"शिक्षक को बताएँ; ठंडा बहता पानी","aa.glass":"शिक्षक को बताएँ; न छुएँ","aa.spill":"शिक्षक को बताएँ; दूर रहें"
 },
 te:{
  "sw.i.bunsen":"పాఠశాల ప్రయోగశాలలో మీరు బున్సెన్ బర్నర్ వెలిగిస్తారు: చాలా వేడి మంట ఉన్న గ్యాస్ బర్నర్.","sw.i.bleach":"ఇంట్లో వంటింటి సింక్ కింద బ్లీచ్ (గాఢమైన శుభ్రపరిచే ద్రవం) సీసా ఉంది.","sw.i.petrol":"ఒక గ్యారేజ్‌లో పెట్రోల్ డబ్బా ఉంది.","sw.i.farm":"పొలంలో ఒక రైతు పంటలపై పురుగుమందు (కీటకాలకు విషం) చల్లుతాడు.","sw.i.oxygen":"ఆసుపత్రిలో ఆక్సిజన్‌ను పొడవైన లోహపు సిలిండర్‌లో ఉంచుతారు.","sw.i.habits":"మీరు ప్రయోగశాలలో ఒక ప్రయోగం (చేతులతో చేసే ప్రయోగం) మొదలుపెట్టబోతున్నారు.","sw.i.spill":"ప్రయోగశాలలో ఒక సీసా ఒరిగి ఒలికిపోతుంది.","sw.diamond":"చూపిన ఎర్రని వజ్రాకారం అర్థం <b>{gn}</b>: {s}.","sw.idea":"<b>ప్రమాదకారి</b> మీకు హాని చేయగలదు. <b>ప్రమాద స్థాయి</b> అంటే హాని ఎంత జరిగే అవకాశం ఉంది, ఎంత తీవ్రం అని. కళ్లద్దాల వంటి నియంత్రణ దాన్ని తగ్గిస్తుంది.","sw.score":"ప్రమాదానికి స్కోరు: సంభావ్యత {L} (ఎంత అవకాశం, 1 నుంచి 5) × తీవ్రత {S} (ఎంత తీవ్రం, 1 నుంచి 5) = <b>{r1}</b>, అంటే {lv}.","sw.noCtl":"ఏ నియంత్రణలూ లేకపోతే ప్రమాద స్థాయి {r1} వద్దే ఉంటుంది.","sw.floor":" (కానీ ఎప్పుడూ 1 కంటే తగ్గదు)","sw.ctl1":"ప్రతి నియంత్రణ సంభావ్యతను 1 తగ్గిస్తుంది{fl}. {k} నియంత్రణతో: {L2} × {S} = <b>{r2}</b>, ఇప్పుడు {lv}. తీవ్రత మారదు.","sw.ctlN":"ప్రతి నియంత్రణ సంభావ్యతను 1 తగ్గిస్తుంది{fl}. {k} నియంత్రణలతో: {L2} × {S} = <b>{r2}</b>, ఇప్పుడు {lv}. తీవ్రత మారదు.","sw.acc":"ప్రమాదం జరిగితే: ఆగండి, వెంటనే ఉపాధ్యాయులకు చెప్పండి, ఇతరులను దూరంగా ఉంచండి, ఉపాధ్యాయులు చెప్పింది మాత్రమే చేయండి.","sw.safe":"సురక్షితంగా ఉండండి: {d}.","sw.try":"ప్రయత్నించండి: \"అమలులో నియంత్రణలు\" కదిలించి ప్రమాద మీటర్ పడిపోవడం చూడండి.",
  "name":"ప్రయోగశాల భద్రత: ప్రమాద చిహ్నాలు, ప్రమాద స్థాయి",
  "fsub":"హాని కలిగించగలిగేది అపాయం; ఆ హాని ఎంత సంభావ్యమో, ఎంత తీవ్రమో అదే ప్రమాద స్థాయి (ప్రమాదం = సంభావ్యత × తీవ్రత); నియంత్రణలు ప్రమాదాన్ని తగ్గిస్తాయి",
  "idea":"ప్రమాద చిహ్నాలు (ఎర్ర వజ్రాకారాలు) ఒక పదార్థం ఏమి చేయగలదో హెచ్చరిస్తాయి: మంట అంటుకోవడం, చర్మం కాలడం, విషం లేదా పర్యావరణానికి హాని. ప్రయోగానికి ముందు ప్రమాద అంచనా చేస్తాం: ప్రతి అపాయాన్ని పేర్కొనాలి, ఏమి తప్పు జరగవచ్చో (ప్రమాదం) చెప్పాలి, సంభావ్యత × తీవ్రతగా అంకం ఇవ్వాలి, తగ్గించడానికి కళ్లద్దాలు లేదా వేడి నిరోధక చాప వంటి నియంత్రణలు చేర్చాలి. ప్రమాదం జరిగితే ఆగి, ఉపాధ్యాయునికి చెప్పి, వారి సూచనలు పాటించాలి.",
  "p.m":"ఏమి చూపాలి","p.g":"ప్రమాద చిహ్నం","p.L":"సంభావ్యత (1–5)","p.S":"తీవ్రత (1–5)","p.k":"అమలులో నియంత్రణలు",
  "mode.sym":"ప్రమాద చిహ్నాలు","mode.risk":"ప్రమాద అంచనా","mode.safe":"సురక్షిత అలవాట్లు","mode.acc":"ప్రమాదం జరిగితే ఏమి చేయాలి",
  "ex.bunsen":"🔥 బన్సెన్ బర్నర్ (పాఠశాల ప్రయోగశాల)","ex.bleach":"🧴 వంటింటి సింక్ కింద బ్లీచ్ (ఇల్లు)","ex.petrol":"⛽ గ్యారేజీలో పెట్రోల్ డబ్బా","ex.farm":"🌾 పొలంలో పురుగుమందు పిచికారీ","ex.oxygen":"🏥 ఆసుపత్రిలో ఆక్సిజన్ సిలిండర్","ex.habits":"🥽 ప్రయోగానికి ముందు సురక్షిత అలవాట్లు","ex.spill":"🧪 ప్రయోగశాలలో రసాయనం ఒలికింది: ఏమి చేయాలి",
  "g.0":"పేలుడు పదార్థం","g.1":"మండే స్వభావం","g.2":"ఆక్సీకరణి","g.3":"పీడనంలో వాయువు","g.4":"క్షయకారి","g.5":"విషపూరితం","g.6":"హానికరం లేదా చికాకు","g.7":"తీవ్ర ఆరోగ్య ప్రమాదం","g.8":"పర్యావరణానికి ప్రమాదం",
  "s.0":"వేడి లేదా దెబ్బతో పేలవచ్చు","s.1":"సులభంగా మంట అంటుకుంటుంది","s.2":"ఇతర వస్తువులను మరింత తీవ్రంగా మండిస్తుంది","s.3":"పీడనంలో నిల్వ చేసిన వాయువు","s.4":"చర్మం, కళ్లు కాలుస్తుంది, లోహాన్ని దెబ్బతీస్తుంది","s.5":"కొద్ది మొత్తమైనా విషం","s.6":"చర్మం, కళ్లు లేదా ఊపిరితిత్తుల్లో చికాకు","s.7":"కాలక్రమంలో అవయవాలకు హాని","s.8":"నీటిలోని జీవులకు హాని",
  "d.0":"నిపుణులు మాత్రమే వాడాలి","d.1":"మంట, వేడికి దూరంగా","d.2":"ఇంధనాలకు దూరంగా","d.3":"నిలువుగా, కట్టి ఉంచాలి","d.4":"కళ్లద్దాలు, చేతి తొడుగులు","d.5":"తొడుగులు; ఎప్పుడూ రుచి చూడకండి; చేతులు కడగండి","d.6":"తాకవద్దు; కిటికీలు తెరవండి","d.7":"లేబుల్ పాటించండి; రక్షణ వాడండి","d.8":"కాలువలో ఎప్పుడూ పోయకండి",
  "m.0":"పేలుడు చిహ్నం: ఇలాంటి పదార్థాలను శిక్షణ పొందిన నిపుణులే ఉంచుతారు, వాడతారు.","m.1":"మంట చిహ్నం అంటే మండే స్వభావం: మంటలు, నిప్పురవ్వలు, వేడికి దూరంగా ఉంచండి.","m.2":"వృత్తం పైన మంట అంటే ఆక్సీకరణి: అది మంటను చాలా తీవ్రం చేయగలదు.","m.3":"సిలిండర్ చిహ్నం అంటే పీడనంలో వాయువు: దెబ్బతిన్న సిలిండర్ పేలవచ్చు లేదా ఎగిరిపడవచ్చు.","m.4":"క్షయకారి చిహ్నం: చర్మం, కళ్లను కాల్చగలదు, కాబట్టి కళ్లద్దాలు, తొడుగులు అవసరం.","m.5":"పుర్రె అంటే విషపూరితం: కొంచెమైనా విషం కావచ్చు; ఎప్పుడూ రుచి చూడకండి, చేతులు కడగండి.","m.6":"ఆశ్చర్యార్థక గుర్తు అంటే హానికరం లేదా చికాకు: చర్మం, కళ్లు, ఊపిరితిత్తుల్లో చికాకు కలిగించవచ్చు.","m.7":"నక్షత్రం ఉన్న వ్యక్తి అంటే తీవ్ర ఆరోగ్య ప్రమాదం: కాలక్రమంలో అవయవాలకు హాని చేయవచ్చు.","m.8":"ఎండిన చెట్టు, చచ్చిన చేప అంటే పర్యావరణానికి ప్రమాదం: కాలువలో ఎప్పుడూ పోయకండి.",
  "lv.low":"తక్కువ","lv.med":"మధ్యస్థం","lv.high":"ఎక్కువ","v.before":"నియంత్రణలకు ముందు ప్రమాదం","v.after":"{k} నియంత్రణలతో ప్రమాదం",
  "risk":"నియంత్రణలకు ముందు: సంభావ్యత {L} × తీవ్రత {S} = {r1} ({l1}). {k} నియంత్రణలతో సంభావ్యత {L2} కి తగ్గుతుంది: {L2} × {S} = {r2} ({l2}).",
  "k.sym":"ప్రమాద చిహ్నాలు నల్లని బొమ్మ ఉన్న ఎర్ర వజ్రాకారాలు. ప్రతిదీ హాని రకాన్ని చెబుతుంది; సురక్షితంగా ఎలా ఉండాలో లేబుల్ చెబుతుంది.",
  "k.risk":"హాని కలిగించగలిగేది అపాయం. హాని జరిగే అవకాశం, దాని తీవ్రత ప్రమాదం. ప్రమాదాన్ని తగ్గించడానికి మనం చేసేది నియంత్రణ.",
  "k.safe":"మంచి అలవాట్లు ప్రతి ప్రయోగాన్ని సురక్షితం చేస్తాయి: కళ్లద్దాలు, జుట్టు కట్టడం, సంచులు దూరంగా, తినడం తాగడం వద్దు, లేబుళ్లు చదవడం, చేతులు కడగడం.",
  "k.acc":"ప్రమాదంలో: ఆగండి, వెంటనే ఉపాధ్యాయునికి చెప్పండి, ఇతరులను దూరంగా ఉంచండి, ఉపాధ్యాయుడు చెప్పినదే చేయండి. గాజు ముక్కలు లేదా ఒలికిన రసాయనాన్ని మీరే శుభ్రం చేయకండి.",
  "q.sym":"అడగండి: ఇంట్లో ప్రమాద చిహ్నం ఎక్కడ కనిపిస్తుంది?","q.risk":"అడగండి: ఏ నియంత్రణ సంభావ్యతనే కాక తీవ్రతనూ తగ్గిస్తుంది?","q.safe":"అడగండి: వేడితో చేసే ప్రయోగాల్లో మనం ఎందుకు నిలబడి పనిచేస్తాం?","q.acc":"అడగండి: పగిలిన గాజును ఉపాధ్యాయుడే ఎందుకు తీయాలి?",
  "x.bunsen":"అపాయం: వేడి మంట. ప్రమాదం: జుట్టు లేదా చొక్కా చేతికి మంట. నియంత్రణలు: జుట్టు కట్టడం, వేడి చేయనప్పుడు భద్రతా మంట, వేడి నిరోధక చాప.",
  "x.bleach":"బ్లీచ్ క్షయకారి. దాన్ని దాని సొంత సీసాలోనే, ఎత్తులో, మూసి ఉంచాలి; ఇతర శుభ్రపరిచే ద్రవాలతో ఎప్పుడూ కలపకూడదు.",
  "x.petrol":"పెట్రోల్ మండే స్వభావం గలది; దాని ఆవిరి నిప్పురవ్వతో మండవచ్చు. మూసిన, లేబుల్ ఉన్న డబ్బాలో వేడికి దూరంగా ఉంచుతారు.",
  "x.farm":"రైతులు చేతి తొడుగులు, ముసుగు వేసుకుని పురుగుమందు పిచికారీ చేస్తారు, పిల్లలను దూరంగా ఉంచుతారు, తర్వాత స్నానం చేస్తారు.",
  "x.oxygen":"ఆక్సిజన్ సిలిండర్లను నిలువుగా గొలుసులతో కడతారు; దగ్గర ఎవరూ పొగ తాగరు, ఎందుకంటే ఆక్సిజన్ మంటను పెంచుతుంది.",
  "x.habits":"పాఠశాల ప్రమాదాల్లో చాలావరకు చిన్నవి, నివారించగలిగేవి: కళ్లద్దాలు, శుభ్రమైన బల్లలు, సూచనలు వినడం వాటిని ఆపుతాయి.",
  "x.spill":"రసాయనం ఒలికితే వెంటనే చెప్పాలి. ఎలా శుభ్రం చేయాలో ఉపాధ్యాయుడే నిర్ణయిస్తారు; మిగతావారు వెనక్కి జరగాలి.",
  "c.meter":"ప్రమాద మీటర్","c.before":"నియంత్రణలకు ముందు","c.after":"{k} నియంత్రణలతో","c.ctrl":"ప్రతి నియంత్రణ సంభావ్యతను 1 తగ్గిస్తుంది","c.means":"అర్థం:","c.do":"సురక్షితంగా:","c.nine":"9 ప్రమాద చిహ్నాలు",
  "c.like":"సంభావ్యత","c.sev":"తీవ్రత",
  "c.hz.bunsen":"అపాయం: వేడి మంట","c.rk.bunsen":"ప్రమాదం: జుట్టుకు మంట","c.ct.bunsen":"నియంత్రణ: జుట్టు కట్టు, భద్రతా మంట",
  "c.hz.bleach":"అపాయం: క్షయకారి ద్రవం","c.rk.bleach":"ప్రమాదం: కళ్లలో చిమ్మడం","c.ct.bleach":"నియంత్రణ: కళ్లద్దాలు, మూత",
  "c.hz.petrol":"అపాయం: మండే ద్రవం","c.rk.petrol":"ప్రమాదం: ఆవిరికి మంట","c.ct.petrol":"నియంత్రణ: మూసిన డబ్బా, మంట వద్దు",
  "c.hz.farm":"అపాయం: విష పిచికారీ","c.rk.farm":"ప్రమాదం: పీల్చడం","c.ct.farm":"నియంత్రణ: ముసుగు, తొడుగులు, కడగడం",
  "c.hz.oxygen":"అపాయం: పీడనంలో వాయువు","c.rk.oxygen":"ప్రమాదం: సిలిండర్ పడటం","c.ct.oxygen":"నియంత్రణ: నిలువుగా కట్టడం",
  "c.hz.habits":"అపాయం: ఒకేసారి చాలా","c.rk.habits":"ప్రమాదం: అజాగ్రత్త","c.ct.habits":"నియంత్రణ: మంచి అలవాట్లు",
  "c.hz.spill":"అపాయం: ఒలికిన రసాయనం","c.rk.spill":"ప్రమాదం: చర్మానికి తగలడం, జారడం","c.ct.spill":"నియంత్రణ: ఉపాధ్యాయునికి చెప్పు",
  "c.h1":"కళ్లద్దాలు ధరించు","c.h2":"పొడవాటి జుట్టు కట్టు","c.h3":"సంచులు, స్టూళ్లు దూరం","c.h4":"తినడం, తాగడం వద్దు","c.h5":"ప్రమాద లేబుళ్లు చదువు","c.h6":"తర్వాత చేతులు కడుగు",
  "c.a1":"ఆగి ఉపాధ్యాయునికి చెప్పు","c.a1b":"వెంటనే, చిన్నదిగా అనిపించినా","c.a2":"ఇతరులను దూరంగా ఉంచు","c.a2b":"చోటు ఇవ్వు; రసాయనం, గాజు తాకకు","c.a3":"ఉపాధ్యాయుని సూచనలు పాటించు","c.a3b":"ఉదా. చర్మం లేదా కళ్లను చల్లని పారే నీటితో కడగడం","c.a4":"తర్వాత నివేదించు","c.a4b":"మళ్లీ జరగకుండా",
  "c.sum":"ప్రమాదం {r1} ({l1}) → {k} నియంత్రణలతో → {r2} ({l2})",
  "q1":"ఒక ప్రయోగానికి సంభావ్యత {L}, తీవ్రత {S}. ప్రమాద అంకం ఎంత? {k} నియంత్రణలు ఒక్కొక్కటీ సంభావ్యతను 1 తగ్గిస్తాయి. కొత్త అంకం, స్థాయి ఏమిటి?",
  "s1":"సంభావ్యత {L} − {k} నియంత్రణలు = {L2} (1 కంటే తక్కువ కాదు).","a1":"{r1} → {r2} ({l2})",
  "q2":"ఒక కార్యకలాపానికి సంభావ్యత {L}, తీవ్రత {S}. ప్రమాద అంకం, దాని స్థాయి కనుగొనండి.","s2":"స్థాయిలు: 1–4 తక్కువ, 5–9 మధ్యస్థం, 10–25 ఎక్కువ.",
  "q3":"ప్రమాద చిహ్నం {e} అర్థం ఏమిటి, సురక్షితంగా ఎలా ఉండాలి?",
  "q4":"అపాయమా, ప్రమాదమా, నియంత్రణా? “{s}”","s4a":"అపాయం: హాని కలిగించగలిగేది. ప్రమాదం: ఏమి తప్పు జరగవచ్చు, ఎంత అవకాశం.","s4b":"నియంత్రణ: ప్రమాదాన్ని తగ్గించే చర్య.",
  "st.1":"గాఢ ఆమ్లం క్షయకారి.","st.2":"పోసేటప్పుడు ఆమ్లం కళ్లలో చిమ్మవచ్చు.","st.3":"కళ్లద్దాలు పెట్టుకుని నెమ్మదిగా పోయండి.","st.4":"బన్సెన్ మంట చాలా వేడిగా ఉంటుంది.","st.5":"పొడవాటి జుట్టుకు మంట అంటుకోవచ్చు.","st.6":"పొడవాటి జుట్టును కట్టండి.",
  "cl.hz":"అపాయం","cl.rk":"ప్రమాదం","cl.ct":"నియంత్రణ",
  "q5":"ప్రయోగశాలలో: {s}. మొదట ఏమి చేయాలి?","s5":"మొదట: ఆగి వెంటనే ఉపాధ్యాయునికి చెప్పాలి.",
  "ac.eye":"సహవిద్యార్థి కంటిలో రసాయనం చిమ్మింది","ac.burn":"మీరు వేడి త్రిపాదిని తాకారు","ac.glass":"నేలపై బీకర్ పగిలింది","ac.spill":"సీసా పడి ఒలికింది",
  "ad.eye":"ఉపాధ్యాయుడు కంటిని శుభ్రమైన చల్లని పారే నీటితో బాగా కడిగిస్తారు.","ad.burn":"ఉపాధ్యాయుడు చెప్పినట్లు కాలిన చోటును చల్లని పారే నీటి కింద చల్లబరచండి.","ad.glass":"దాన్ని తీయకండి: ఉపాధ్యాయుడు బ్రష్, పాన్‌తో తీస్తారు.","ad.spill":"వెనక్కి జరిగి ఇతరులను దూరంగా ఉంచండి; ఉపాధ్యాయుడు చూసుకుంటారు.",
  "aa.eye":"ఉపాధ్యాయునికి చెప్పు; చల్లని పారే నీటితో కడుగు","aa.burn":"ఉపాధ్యాయునికి చెప్పు; చల్లని పారే నీరు","aa.glass":"ఉపాధ్యాయునికి చెప్పు; తాకకు","aa.spill":"ఉపాధ్యాయునికి చెప్పు; దూరంగా ఉండు"
 },
 ta:{
  "sw.i.bunsen":"பள்ளி ஆய்வகத்தில் நீங்கள் பன்சன் சுடரடுப்பைப் பற்ற வைக்கிறீர்கள்: மிகச் சூடான சுடர் கொண்ட எரிவாயு அடுப்பு.","sw.i.bleach":"வீட்டில் சமையலறைத் தொட்டியின் கீழ் ப்ளீச் (வலிய சுத்திகரிப்பான்) பாட்டில் உள்ளது.","sw.i.petrol":"ஒரு கேரேஜில் பெட்ரோல் கேன் உள்ளது.","sw.i.farm":"வயலில் ஒரு விவசாயி பயிர்களின் மீது பூச்சிக்கொல்லி (பூச்சிகளுக்கான நச்சு) தெளிக்கிறார்.","sw.i.oxygen":"மருத்துவமனையில் ஆக்சிஜன் உயரமான உலோக உருளையில் வைக்கப்படுகிறது.","sw.i.habits":"நீங்கள் ஆய்வகத்தில் ஒரு செய்முறையை (கையால் செய்யும் சோதனை) தொடங்கப் போகிறீர்கள்.","sw.i.spill":"ஆய்வகத்தில் ஒரு பாட்டில் சாய்ந்து சிந்துகிறது.","sw.diamond":"காட்டப்பட்ட சிவப்பு வைரக் குறியின் பொருள் <b>{gn}</b>: {s}.","sw.idea":"<b>அபாயம்</b> உங்களைக் காயப்படுத்தக்கூடும். <b>இடர்</b> என்பது தீங்கு எவ்வளவு நிகழக்கூடும், எவ்வளவு மோசம் என்பது. கண்ணாடி போன்ற கட்டுப்பாடு அதைக் குறைக்கிறது.","sw.score":"இடருக்கு மதிப்பெண்: வாய்ப்பு {L} (எவ்வளவு நிகழக்கூடும், 1 முதல் 5) × தீவிரம் {S} (எவ்வளவு மோசம், 1 முதல் 5) = <b>{r1}</b>, அதாவது {lv}.","sw.noCtl":"எந்தக் கட்டுப்பாடும் இல்லாவிட்டால் இடர் {r1} இலேயே இருக்கும்.","sw.floor":" (ஆனால் ஒருபோதும் 1 க்குக் கீழ் இல்லை)","sw.ctl1":"ஒவ்வொரு கட்டுப்பாடும் வாய்ப்பை 1 குறைக்கிறது{fl}. {k} கட்டுப்பாட்டுடன்: {L2} × {S} = <b>{r2}</b>, இப்போது {lv}. தீவிரம் மாறாது.","sw.ctlN":"ஒவ்வொரு கட்டுப்பாடும் வாய்ப்பை 1 குறைக்கிறது{fl}. {k} கட்டுப்பாடுகளுடன்: {L2} × {S} = <b>{r2}</b>, இப்போது {lv}. தீவிரம் மாறாது.","sw.acc":"விபத்து நடந்தால்: நில்லுங்கள், உடனே ஆசிரியரிடம் சொல்லுங்கள், மற்றவர்களைத் தள்ளி வையுங்கள், ஆசிரியர் சொல்வதை மட்டும் செய்யுங்கள்.","sw.safe":"பாதுகாப்பாக இருங்கள்: {d}.","sw.try":"முயன்று பாருங்கள்: \"உள்ள கட்டுப்பாடுகள்\" ஐ நகர்த்தி இடர் அளவி இறங்குவதைப் பாருங்கள்.",
  "name":"ஆய்வக பாதுகாப்பு: அபாயக் குறிகளும் இடரும்",
  "fsub":"தீங்கு விளைவிக்கக்கூடியது அபாயம்; அந்தத் தீங்கு எவ்வளவு வாய்ப்புள்ளது, எவ்வளவு கடுமையானது என்பதே இடர் (இடர் = வாய்ப்பு × தீவிரம்); கட்டுப்பாடுகள் இடரைக் குறைக்கின்றன",
  "idea":"அபாயக் குறிகள் (சிவப்பு வைர வடிவங்கள்) ஒரு பொருள் என்ன செய்யும் என்று எச்சரிக்கின்றன: தீப்பற்றுதல், தோலை எரித்தல், நச்சு, சூழலுக்குத் தீங்கு. செய்முறைக்கு முன் இடர் மதிப்பீடு செய்கிறோம்: ஒவ்வொரு அபாயத்தையும் குறிப்பிடு, என்ன தவறு நடக்கலாம் (இடர்) என்று சொல், வாய்ப்பு × தீவிரம் என மதிப்பெண் இடு, பாதுகாப்புக் கண்ணாடி அல்லது வெப்பம் தாங்கும் தட்டு போன்ற கட்டுப்பாடுகளைச் சேர். விபத்து நடந்தால்: நில், ஆசிரியரிடம் சொல், அவர் சொல்வதைப் பின்பற்று.",
  "p.m":"எதைக் காட்ட","p.g":"அபாயக் குறி","p.L":"வாய்ப்பு (1–5)","p.S":"தீவிரம் (1–5)","p.k":"உள்ள கட்டுப்பாடுகள்",
  "mode.sym":"அபாயக் குறிகள்","mode.risk":"இடர் மதிப்பீடு","mode.safe":"பாதுகாப்பான பழக்கங்கள்","mode.acc":"விபத்தில் என்ன செய்வது",
  "ex.bunsen":"🔥 புன்சன் சுடர் (பள்ளி ஆய்வகம்)","ex.bleach":"🧴 சமையலறைத் தொட்டியின் கீழ் வெளுப்பான் (வீடு)","ex.petrol":"⛽ வாகனக் கொட்டகையில் பெட்ரோல் கேன்","ex.farm":"🌾 வயலில் பூச்சிக்கொல்லி தெளிப்பு","ex.oxygen":"🏥 மருத்துவமனை ஆக்சிஜன் உருளை","ex.habits":"🥽 செய்முறைக்கு முன் பாதுகாப்பான பழக்கங்கள்","ex.spill":"🧪 ஆய்வகத்தில் சிந்துதல்: என்ன செய்வது",
  "g.0":"வெடிபொருள்","g.1":"எளிதில் தீப்பற்றும்","g.2":"ஆக்சிஜனேற்றி","g.3":"அழுத்த வாயு","g.4":"அரிக்கும் பொருள்","g.5":"நச்சு","g.6":"தீங்கு அல்லது எரிச்சல்","g.7":"கடும் உடல்நல அபாயம்","g.8":"சூழலுக்கு அபாயம்",
  "s.0":"வெப்பம் அல்லது அடியால் வெடிக்கலாம்","s.1":"எளிதில் தீப்பற்றும்","s.2":"மற்றவற்றை இன்னும் கடுமையாக எரிக்கும்","s.3":"அழுத்தத்தில் சேமித்த வாயு","s.4":"தோல், கண்களை எரிக்கும், உலோகத்தைச் சேதப்படுத்தும்","s.5":"சிறிதளவும் நச்சாகலாம்","s.6":"தோல், கண், நுரையீரலில் எரிச்சல்","s.7":"காலப்போக்கில் உறுப்புகளுக்குத் தீங்கு","s.8":"நீர் உயிரினங்களுக்குத் தீங்கு",
  "d.0":"நிபுணர்கள் மட்டும் கையாள்வர்","d.1":"சுடர், வெப்பத்திலிருந்து தள்ளி","d.2":"எரிபொருள்களிலிருந்து தள்ளி","d.3":"நிமிர்த்தி, கட்டி வை","d.4":"கண்ணாடி, கையுறை அணி","d.5":"கையுறை; சுவைக்காதே; கை கழுவு","d.6":"தொடாதே; சன்னல் திற","d.7":"குறிப்பைப் பின்பற்று; பாதுகாப்பு அணி","d.8":"சாக்கடையில் ஊற்றாதே",
  "m.0":"வெடிபொருள் குறி: இத்தகைய பொருள்களைப் பயிற்சி பெற்ற நிபுணர்கள் மட்டுமே வைத்துப் பயன்படுத்துவர்.","m.1":"சுடர்க் குறி என்றால் எளிதில் தீப்பற்றும்: சுடர், தீப்பொறி, வெப்பத்திலிருந்து தள்ளி வை.","m.2":"வட்டத்தின் மேல் சுடர் என்றால் ஆக்சிஜனேற்றி: அது தீயை மிகக் கடுமையாக்கும்.","m.3":"உருளைக் குறி என்றால் அழுத்த வாயு: சேதமான உருளை வெடிக்கலாம் அல்லது பாயலாம்.","m.4":"அரிக்கும் பொருள் குறி: தோலையும் கண்களையும் எரிக்கும்; எனவே கண்ணாடியும் கையுறையும் தேவை.","m.5":"மண்டையோடு என்றால் நச்சு: சிறிதளவும் நச்சாகலாம்; சுவைக்காதே, எப்போதும் கை கழுவு.","m.6":"வியப்புக் குறி என்றால் தீங்கு அல்லது எரிச்சல்: தோல், கண், நுரையீரலில் எரிச்சல் தரலாம்.","m.7":"நட்சத்திரம் உள்ள மனிதன் என்றால் கடும் உடல்நல அபாயம்: காலப்போக்கில் உறுப்புகளைப் பாதிக்கலாம்.","m.8":"பட்ட மரமும் செத்த மீனும் என்றால் சூழலுக்கு அபாயம்: சாக்கடையில் ஒருபோதும் ஊற்றாதே.",
  "lv.low":"குறைவு","lv.med":"நடுத்தரம்","lv.high":"அதிகம்","v.before":"கட்டுப்பாட்டுக்கு முன் இடர்","v.after":"{k} கட்டுப்பாடுகளுடன் இடர்",
  "risk":"கட்டுப்பாட்டுக்கு முன்: வாய்ப்பு {L} × தீவிரம் {S} = {r1} ({l1}). {k} கட்டுப்பாடுகளால் வாய்ப்பு {L2} ஆகக் குறைகிறது: {L2} × {S} = {r2} ({l2}).",
  "k.sym":"அபாயக் குறிகள் கருப்புப் படம் கொண்ட சிவப்பு வைர வடிவங்கள். ஒவ்வொன்றும் தீங்கின் வகையைச் சொல்கிறது; பாதுகாப்பாக இருப்பது எப்படி என்று குறிப்புச்சீட்டு சொல்கிறது.",
  "k.risk":"தீங்கு விளைவிக்கக்கூடியது அபாயம். தீங்கின் வாய்ப்பும் அதன் கடுமையும் இடர். இடரைக் குறைக்க நாம் செய்வது கட்டுப்பாடு.",
  "k.safe":"நல்ல பழக்கங்கள் ஒவ்வொரு செய்முறையையும் பாதுகாப்பாக்குகின்றன: கண்ணாடி அணி, முடியைக் கட்டு, பைகளைத் தள்ளி வை, உணவு, பானம் இல்லை, குறிப்புகளைப் படி, கை கழுவு.",
  "k.acc":"விபத்தில்: நில், உடனே ஆசிரியரிடம் சொல், மற்றவர்களைத் தள்ளி வை, ஆசிரியர் சொல்வதை மட்டும் செய். கண்ணாடித் துண்டுகளையோ சிந்திய வேதிப்பொருளையோ நீயே சுத்தம் செய்யாதே.",
  "q.sym":"கேளுங்கள்: வீட்டில் அபாயக் குறியை எங்கே பார்க்கலாம்?","q.risk":"கேளுங்கள்: எந்தக் கட்டுப்பாடு வாய்ப்பை மட்டுமல்ல, தீவிரத்தையும் குறைக்கிறது?","q.safe":"கேளுங்கள்: வெப்பம் உள்ள செய்முறைகளில் நாம் ஏன் நின்று வேலை செய்கிறோம்?","q.acc":"கேளுங்கள்: உடைந்த கண்ணாடியை ஆசிரியர் மட்டும் ஏன் அகற்ற வேண்டும்?",
  "x.bunsen":"அபாயம்: சூடான சுடர். இடர்: முடி அல்லது சட்டைக் கை தீப்பற்றுதல். கட்டுப்பாடுகள்: முடியைக் கட்டு, சூடாக்காதபோது பாதுகாப்புச் சுடர், வெப்பம் தாங்கும் தட்டு.",
  "x.bleach":"வெளுப்பான் அரிக்கும் பொருள். அதன் சொந்தப் புட்டியிலேயே, உயரத்தில், மூடி வை; மற்ற சுத்திகரிப்பான்களுடன் ஒருபோதும் கலக்காதே.",
  "x.petrol":"பெட்ரோல் எளிதில் தீப்பற்றும்; அதன் ஆவி ஒரு தீப்பொறியால் பற்றலாம். மூடிய, குறிப்பிட்ட கேனில் வெப்பத்திலிருந்து தள்ளி வைக்கப்படுகிறது.",
  "x.farm":"விவசாயிகள் கையுறையும் முகமூடியும் அணிந்து பூச்சிக்கொல்லி தெளிக்கிறார்கள், குழந்தைகளைத் தள்ளி வைக்கிறார்கள், பிறகு குளிக்கிறார்கள்.",
  "x.oxygen":"ஆக்சிஜன் உருளைகள் நிமிர்த்திச் சங்கிலியால் கட்டப்படுகின்றன; அருகில் யாரும் புகைப்பதில்லை, ஏனெனில் ஆக்சிஜன் தீயை அதிகரிக்கிறது.",
  "x.habits":"பெரும்பாலான பள்ளி விபத்துகள் சிறியவை, தவிர்க்கக்கூடியவை: கண்ணாடி, ஒழுங்கான மேசை, அறிவுரைகளைக் கேட்பது இவை பெரும்பாலானவற்றைத் தடுக்கின்றன.",
  "x.spill":"சிந்தினால் உடனே சொல்ல வேண்டும். எப்படிச் சுத்தம் செய்வது என்று ஆசிரியர் முடிவு செய்வார்; மற்றவர்கள் பின்வாங்க வேண்டும்.",
  "c.meter":"இடர் அளவி","c.before":"கட்டுப்பாட்டுக்கு முன்","c.after":"{k} கட்டுப்பாடுகளுடன்","c.ctrl":"ஒவ்வொரு கட்டுப்பாடும் வாய்ப்பை 1 குறைக்கும்","c.means":"பொருள்:","c.do":"பாதுகாப்பாக:","c.nine":"9 அபாயக் குறிகள்",
  "c.like":"வாய்ப்பு","c.sev":"தீவிரம்",
  "c.hz.bunsen":"அபாயம்: சூடான சுடர்","c.rk.bunsen":"இடர்: முடி தீப்பற்றுதல்","c.ct.bunsen":"கட்டுப்பாடு: முடி கட்டு, பாதுகாப்புச் சுடர்",
  "c.hz.bleach":"அபாயம்: அரிக்கும் திரவம்","c.rk.bleach":"இடர்: கண்ணில் தெறித்தல்","c.ct.bleach":"கட்டுப்பாடு: கண்ணாடி, மூடி",
  "c.hz.petrol":"அபாயம்: தீப்பற்றும் திரவம்","c.rk.petrol":"இடர்: ஆவி தீப்பற்றுதல்","c.ct.petrol":"கட்டுப்பாடு: மூடிய கேன், சுடர் இல்லை",
  "c.hz.farm":"அபாயம்: நச்சுத் தெளிப்பு","c.rk.farm":"இடர்: சுவாசித்தல்","c.ct.farm":"கட்டுப்பாடு: முகமூடி, கையுறை, கழுவுதல்",
  "c.hz.oxygen":"அபாயம்: அழுத்த வாயு","c.rk.oxygen":"இடர்: உருளை விழுதல்","c.ct.oxygen":"கட்டுப்பாடு: நிமிர்த்திக் கட்டு",
  "c.hz.habits":"அபாயம்: ஒரே நேரத்தில் பல","c.rk.habits":"இடர்: கவனக்குறைவு","c.ct.habits":"கட்டுப்பாடு: நல்ல பழக்கங்கள்",
  "c.hz.spill":"அபாயம்: சிந்திய வேதிப்பொருள்","c.rk.spill":"இடர்: தோலில் படுதல், வழுக்குதல்","c.ct.spill":"கட்டுப்பாடு: ஆசிரியரிடம் சொல்",
  "c.h1":"கண்ணாடி அணி","c.h2":"நீண்ட முடியைக் கட்டு","c.h3":"பைகள், இருக்கைகள் தள்ளி","c.h4":"உணவு, பானம் இல்லை","c.h5":"அபாயக் குறிப்புகளைப் படி","c.h6":"பிறகு கை கழுவு",
  "c.a1":"நின்று ஆசிரியரிடம் சொல்","c.a1b":"உடனே, சிறியதாகத் தோன்றினாலும்","c.a2":"மற்றவர்களைத் தள்ளி வை","c.a2b":"இடம் கொடு; சிந்தியதையோ கண்ணாடியையோ தொடாதே","c.a3":"ஆசிரியர் சொல்வதைப் பின்பற்று","c.a3b":"எ.கா. தோல் அல்லது கண்ணைக் குளிர்ந்த ஓடும் நீரில் கழுவுதல்","c.a4":"பின்னர் தெரிவி","c.a4b":"மீண்டும் நடக்காமல் இருக்க",
  "c.sum":"இடர் {r1} ({l1}) → {k} கட்டுப்பாடுகளுடன் → {r2} ({l2})",
  "q1":"ஒரு செய்முறையின் வாய்ப்பு {L}, தீவிரம் {S}. இடர் மதிப்பெண் என்ன? {k} கட்டுப்பாடுகள் ஒவ்வொன்றும் வாய்ப்பை 1 குறைக்கின்றன. புதிய மதிப்பெண்ணும் நிலையும் என்ன?",
  "s1":"வாய்ப்பு {L} − {k} கட்டுப்பாடுகள் = {L2} (1 க்குக் கீழ் இல்லை).","a1":"{r1} → {r2} ({l2})",
  "q2":"ஒரு செயல்பாட்டின் வாய்ப்பு {L}, தீவிரம் {S}. இடர் மதிப்பெண்ணையும் அதன் நிலையையும் கண்டறிக.","s2":"நிலைகள்: 1–4 குறைவு, 5–9 நடுத்தரம், 10–25 அதிகம்.",
  "q3":"அபாயக் குறி {e} என்ன சொல்கிறது, பாதுகாப்பாக இருப்பது எப்படி?",
  "q4":"அபாயமா, இடரா, கட்டுப்பாடா? “{s}”","s4a":"அபாயம்: தீங்கு விளைவிக்கக்கூடியது. இடர்: என்ன தவறு நடக்கலாம், எவ்வளவு வாய்ப்பு.","s4b":"கட்டுப்பாடு: இடரைக் குறைக்கும் செயல்.",
  "st.1":"அடர் அமிலம் அரிக்கும் பொருள்.","st.2":"ஊற்றும்போது அமிலம் கண்ணில் தெறிக்கலாம்.","st.3":"கண்ணாடி அணிந்து மெதுவாக ஊற்று.","st.4":"புன்சன் சுடர் மிகச் சூடானது.","st.5":"நீண்ட முடி தீப்பற்றலாம்.","st.6":"நீண்ட முடியைக் கட்டு.",
  "cl.hz":"அபாயம்","cl.rk":"இடர்","cl.ct":"கட்டுப்பாடு",
  "q5":"ஆய்வகத்தில்: {s}. முதலில் என்ன செய்ய வேண்டும்?","s5":"முதலில்: நின்று உடனே ஆசிரியரிடம் சொல்.",
  "ac.eye":"ஒரு வகுப்புத் தோழரின் கண்ணில் வேதிப்பொருள் தெறித்தது","ac.burn":"நீ சூடான முக்காலியைத் தொட்டாய்","ac.glass":"தரையில் முகவை உடைந்தது","ac.spill":"புட்டி சாய்ந்து சிந்தியது",
  "ad.eye":"ஆசிரியர் கண்ணைத் தூய குளிர்ந்த ஓடும் நீரில் நன்கு கழுவச் செய்வார்.","ad.burn":"ஆசிரியர் சொன்னபடி தீக்காயத்தைக் குளிர்ந்த ஓடும் நீரில் குளிர்விக்கவும்.","ad.glass":"அதை எடுக்காதே: ஆசிரியர் தூரிகையும் முறமும் கொண்டு அகற்றுவார்.","ad.spill":"பின்வாங்கி மற்றவர்களைத் தள்ளி வை; ஆசிரியர் கவனிப்பார்.",
  "aa.eye":"ஆசிரியரிடம் சொல்; குளிர்ந்த ஓடும் நீரில் கழுவு","aa.burn":"ஆசிரியரிடம் சொல்; குளிர்ந்த ஓடும் நீர்","aa.glass":"ஆசிரியரிடம் சொல்; தொடாதே","aa.spill":"ஆசிரியரிடம் சொல்; தள்ளி நில்"
 },
 kn:{
  "sw.i.bunsen":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೀವು ಬನ್ಸೆನ್ ಬರ್ನರ್ ಹಚ್ಚುತ್ತೀರಿ: ತುಂಬಾ ಬಿಸಿ ಜ್ವಾಲೆಯ ಗ್ಯಾಸ್ ಬರ್ನರ್.","sw.i.bleach":"ಮನೆಯಲ್ಲಿ ಅಡುಗೆಮನೆಯ ಸಿಂಕ್ ಕೆಳಗೆ ಬ್ಲೀಚ್ (ಪ್ರಬಲ ಸ್ವಚ್ಛಕಾರಕ) ಬಾಟಲಿ ಇದೆ.","sw.i.petrol":"ಒಂದು ಗ್ಯಾರೇಜ್‌ನಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಡಬ್ಬಿ ಇದೆ.","sw.i.farm":"ಹೊಲದಲ್ಲಿ ರೈತನೊಬ್ಬ ಬೆಳೆಗಳ ಮೇಲೆ ಕೀಟನಾಶಕ (ಕೀಟಗಳಿಗೆ ವಿಷ) ಸಿಂಪಡಿಸುತ್ತಾನೆ.","sw.i.oxygen":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಅನ್ನು ಎತ್ತರದ ಲೋಹದ ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ.","sw.i.habits":"ನೀವು ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಪ್ರಾಯೋಗಿಕ ಕೆಲಸ (ಕೈಯಾರೆ ಮಾಡುವ ಪ್ರಯೋಗ) ಆರಂಭಿಸಲಿದ್ದೀರಿ.","sw.i.spill":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಬಾಟಲಿ ಉರುಳಿ ಚೆಲ್ಲುತ್ತದೆ.","sw.diamond":"ತೋರಿಸಿದ ಕೆಂಪು ವಜ್ರಾಕಾರದ ಅರ್ಥ <b>{gn}</b>: {s}.","sw.idea":"<b>ಅಪಾಯಕಾರಿ</b> ನಿಮಗೆ ಹಾನಿ ಮಾಡಬಹುದು. <b>ಅಪಾಯದ ಮಟ್ಟ</b> ಎಂದರೆ ಹಾನಿ ಎಷ್ಟು ಸಂಭವನೀಯ, ಎಷ್ಟು ಗಂಭೀರ ಎಂಬುದು. ಕನ್ನಡಕದಂತಹ ನಿಯಂತ್ರಣ ಅದನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.","sw.score":"ಅಪಾಯಕ್ಕೆ ಅಂಕ: ಸಂಭವನೀಯತೆ {L} (ಎಷ್ಟು ಸಂಭವನೀಯ, 1 ರಿಂದ 5) × ತೀವ್ರತೆ {S} (ಎಷ್ಟು ಗಂಭೀರ, 1 ರಿಂದ 5) = <b>{r1}</b>, ಅಂದರೆ {lv}.","sw.noCtl":"ಯಾವುದೇ ನಿಯಂತ್ರಣ ಇಲ್ಲದಿದ್ದರೆ ಅಪಾಯ {r1} ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.","sw.floor":" (ಆದರೆ ಎಂದಿಗೂ 1 ಕ್ಕಿಂತ ಕೆಳಗಿಲ್ಲ)","sw.ctl1":"ಪ್ರತಿ ನಿಯಂತ್ರಣ ಸಂಭವನೀಯತೆಯನ್ನು 1 ಇಳಿಸುತ್ತದೆ{fl}. {k} ನಿಯಂತ್ರಣದೊಂದಿಗೆ: {L2} × {S} = <b>{r2}</b>, ಈಗ {lv}. ತೀವ್ರತೆ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.ctlN":"ಪ್ರತಿ ನಿಯಂತ್ರಣ ಸಂಭವನೀಯತೆಯನ್ನು 1 ಇಳಿಸುತ್ತದೆ{fl}. {k} ನಿಯಂತ್ರಣಗಳೊಂದಿಗೆ: {L2} × {S} = <b>{r2}</b>, ಈಗ {lv}. ತೀವ್ರತೆ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.acc":"ಅಪಘಾತವಾದರೆ: ನಿಲ್ಲಿ, ತಕ್ಷಣ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ, ಇತರರನ್ನು ದೂರವಿಡಿ, ಶಿಕ್ಷಕರು ಹೇಳಿದ್ದನ್ನು ಮಾತ್ರ ಮಾಡಿ.","sw.safe":"ಸುರಕ್ಷಿತವಾಗಿರಿ: {d}.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಜಾರಿಯಲ್ಲಿರುವ ನಿಯಂತ್ರಣಗಳು\" ಸರಿಸಿ, ಅಪಾಯದ ಮಾಪಕ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪ್ರಯೋಗಾಲಯ ಸುರಕ್ಷತೆ: ಅಪಾಯ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಅಪಾಯದ ಮಟ್ಟ",
  "fsub":"ಹಾನಿ ಮಾಡಬಹುದಾದದ್ದು ಅಪಾಯಕಾರಿ ಅಂಶ; ಆ ಹಾನಿ ಎಷ್ಟು ಸಂಭವನೀಯ, ಎಷ್ಟು ತೀವ್ರ ಎಂಬುದೇ ಅಪಾಯದ ಮಟ್ಟ (ಅಪಾಯ = ಸಂಭವನೀಯತೆ × ತೀವ್ರತೆ); ನಿಯಂತ್ರಣಗಳು ಅಪಾಯವನ್ನು ತಗ್ಗಿಸುತ್ತವೆ",
  "idea":"ಅಪಾಯ ಚಿಹ್ನೆಗಳು (ಕೆಂಪು ವಜ್ರಾಕಾರಗಳು) ಒಂದು ವಸ್ತು ಏನು ಮಾಡಬಹುದು ಎಂದು ಎಚ್ಚರಿಸುತ್ತವೆ: ಬೆಂಕಿ ಹತ್ತುವುದು, ಚರ್ಮ ಸುಡುವುದು, ವಿಷ ಅಥವಾ ಪರಿಸರಕ್ಕೆ ಹಾನಿ. ಪ್ರಯೋಗಕ್ಕೆ ಮೊದಲು ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ ಮಾಡುತ್ತೇವೆ: ಪ್ರತಿ ಅಪಾಯಕಾರಿ ಅಂಶವನ್ನು ಹೆಸರಿಸಿ, ಏನು ತಪ್ಪಾಗಬಹುದು (ಅಪಾಯ) ಎಂದು ಹೇಳಿ, ಸಂಭವನೀಯತೆ × ತೀವ್ರತೆ ಎಂದು ಅಂಕ ಕೊಡಿ, ಅದನ್ನು ತಗ್ಗಿಸಲು ಕನ್ನಡಕ ಅಥವಾ ಶಾಖ ನಿರೋಧಕ ಹಾಸು ಮುಂತಾದ ನಿಯಂತ್ರಣಗಳನ್ನು ಸೇರಿಸಿ. ಅಪಘಾತವಾದರೆ: ನಿಲ್ಲಿ, ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ, ಅವರ ಸೂಚನೆ ಪಾಲಿಸಿ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.g":"ಅಪಾಯ ಚಿಹ್ನೆ","p.L":"ಸಂಭವನೀಯತೆ (1–5)","p.S":"ತೀವ್ರತೆ (1–5)","p.k":"ಜಾರಿಯಲ್ಲಿರುವ ನಿಯಂತ್ರಣಗಳು",
  "mode.sym":"ಅಪಾಯ ಚಿಹ್ನೆಗಳು","mode.risk":"ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ","mode.safe":"ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸಗಳು","mode.acc":"ಅಪಘಾತದಲ್ಲಿ ಏನು ಮಾಡಬೇಕು",
  "ex.bunsen":"🔥 ಬನ್ಸೆನ್ ಬರ್ನರ್ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.bleach":"🧴 ಅಡುಗೆಮನೆ ಸಿಂಕ್ ಕೆಳಗೆ ಬ್ಲೀಚ್ (ಮನೆ)","ex.petrol":"⛽ ಗ್ಯಾರೇಜಿನಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಡಬ್ಬ","ex.farm":"🌾 ಹೊಲದಲ್ಲಿ ಕೀಟನಾಶಕ ಸಿಂಪಡಣೆ","ex.oxygen":"🏥 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಆಮ್ಲಜನಕ ಸಿಲಿಂಡರ್","ex.habits":"🥽 ಪ್ರಯೋಗಕ್ಕೆ ಮೊದಲು ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸಗಳು","ex.spill":"🧪 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಚೆಲ್ಲಿದಾಗ: ಏನು ಮಾಡಬೇಕು",
  "g.0":"ಸ್ಫೋಟಕ","g.1":"ಸುಲಭವಾಗಿ ಉರಿಯುವ","g.2":"ಆಕ್ಸಿಡೀಕಾರಕ","g.3":"ಒತ್ತಡದಲ್ಲಿನ ಅನಿಲ","g.4":"ಸವೆಸುವ","g.5":"ವಿಷಕಾರಿ","g.6":"ಹಾನಿಕಾರಕ ಅಥವಾ ಕಿರಿಕಿರಿ","g.7":"ಗಂಭೀರ ಆರೋಗ್ಯ ಅಪಾಯ","g.8":"ಪರಿಸರಕ್ಕೆ ಅಪಾಯಕಾರಿ",
  "s.0":"ಶಾಖ ಅಥವಾ ಹೊಡೆತದಿಂದ ಸ್ಫೋಟಿಸಬಹುದು","s.1":"ಸುಲಭವಾಗಿ ಬೆಂಕಿ ಹತ್ತುತ್ತದೆ","s.2":"ಇತರ ವಸ್ತುಗಳನ್ನು ಇನ್ನಷ್ಟು ತೀವ್ರವಾಗಿ ಉರಿಸುತ್ತದೆ","s.3":"ಒತ್ತಡದಲ್ಲಿ ತುಂಬಿದ ಅನಿಲ","s.4":"ಚರ್ಮ, ಕಣ್ಣು ಸುಡುತ್ತದೆ, ಲೋಹ ಹಾಳುಮಾಡುತ್ತದೆ","s.5":"ಸ್ವಲ್ಪವೂ ವಿಷವಾಗಬಹುದು","s.6":"ಚರ್ಮ, ಕಣ್ಣು, ಶ್ವಾಸಕೋಶದಲ್ಲಿ ಕಿರಿಕಿರಿ","s.7":"ಕಾಲಕ್ರಮೇಣ ಅಂಗಗಳಿಗೆ ಹಾನಿ","s.8":"ನೀರಿನ ಜೀವಿಗಳಿಗೆ ಹಾನಿ",
  "d.0":"ತಜ್ಞರು ಮಾತ್ರ ನಿರ್ವಹಿಸುತ್ತಾರೆ","d.1":"ಜ್ವಾಲೆ, ಶಾಖದಿಂದ ದೂರ","d.2":"ಇಂಧನಗಳಿಂದ ದೂರ","d.3":"ನೇರವಾಗಿ, ಕಟ್ಟಿ ಇಡಿ","d.4":"ಕನ್ನಡಕ, ಕೈಗವಸು ಧರಿಸಿ","d.5":"ಕೈಗವಸು; ರುಚಿ ನೋಡಬೇಡಿ; ಕೈ ತೊಳೆಯಿರಿ","d.6":"ಸ್ಪರ್ಶ ತಪ್ಪಿಸಿ; ಕಿಟಕಿ ತೆರೆಯಿರಿ","d.7":"ಚೀಟಿ ಪಾಲಿಸಿ; ರಕ್ಷಣೆ ಬಳಸಿ","d.8":"ಚರಂಡಿಗೆ ಎಂದಿಗೂ ಸುರಿಯಬೇಡಿ",
  "m.0":"ಸ್ಫೋಟಕ ಚಿಹ್ನೆ: ಇಂಥ ವಸ್ತುಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ತಜ್ಞರು ಮಾತ್ರ ಇಡುತ್ತಾರೆ, ಬಳಸುತ್ತಾರೆ.","m.1":"ಜ್ವಾಲೆ ಚಿಹ್ನೆ ಎಂದರೆ ಸುಲಭವಾಗಿ ಉರಿಯುವ: ಜ್ವಾಲೆ, ಕಿಡಿ, ಶಾಖದಿಂದ ದೂರ ಇಡಿ.","m.2":"ವೃತ್ತದ ಮೇಲೆ ಜ್ವಾಲೆ ಎಂದರೆ ಆಕ್ಸಿಡೀಕಾರಕ: ಬೆಂಕಿಯನ್ನು ಬಹಳ ತೀವ್ರಗೊಳಿಸಬಹುದು.","m.3":"ಸಿಲಿಂಡರ್ ಚಿಹ್ನೆ ಎಂದರೆ ಒತ್ತಡದಲ್ಲಿನ ಅನಿಲ: ಹಾಳಾದ ಸಿಲಿಂಡರ್ ಸಿಡಿಯಬಹುದು ಅಥವಾ ಹಾರಬಹುದು.","m.4":"ಸವೆಸುವ ಚಿಹ್ನೆ: ಚರ್ಮ ಮತ್ತು ಕಣ್ಣು ಸುಡಬಹುದು; ಆದ್ದರಿಂದ ಕನ್ನಡಕ, ಕೈಗವಸು ಬೇಕು.","m.5":"ತಲೆಬುರುಡೆ ಎಂದರೆ ವಿಷಕಾರಿ: ಸ್ವಲ್ಪವೂ ವಿಷವಾಗಬಹುದು; ರುಚಿ ನೋಡಬೇಡಿ, ಯಾವಾಗಲೂ ಕೈ ತೊಳೆಯಿರಿ.","m.6":"ಆಶ್ಚರ್ಯ ಚಿಹ್ನೆ ಎಂದರೆ ಹಾನಿಕಾರಕ ಅಥವಾ ಕಿರಿಕಿರಿ: ಚರ್ಮ, ಕಣ್ಣು, ಶ್ವಾಸಕೋಶಕ್ಕೆ ಕಿರಿಕಿರಿ ಮಾಡಬಹುದು.","m.7":"ನಕ್ಷತ್ರವಿರುವ ವ್ಯಕ್ತಿ ಎಂದರೆ ಗಂಭೀರ ಆರೋಗ್ಯ ಅಪಾಯ: ಕಾಲಕ್ರಮೇಣ ಅಂಗಗಳಿಗೆ ಹಾನಿ ಮಾಡಬಹುದು.","m.8":"ಒಣಗಿದ ಮರ, ಸತ್ತ ಮೀನು ಎಂದರೆ ಪರಿಸರಕ್ಕೆ ಅಪಾಯಕಾರಿ: ಚರಂಡಿಗೆ ಎಂದಿಗೂ ಸುರಿಯಬೇಡಿ.",
  "lv.low":"ಕಡಿಮೆ","lv.med":"ಮಧ್ಯಮ","lv.high":"ಹೆಚ್ಚು","v.before":"ನಿಯಂತ್ರಣಕ್ಕೆ ಮೊದಲು ಅಪಾಯ","v.after":"{k} ನಿಯಂತ್ರಣಗಳೊಂದಿಗೆ ಅಪಾಯ",
  "risk":"ನಿಯಂತ್ರಣಕ್ಕೆ ಮೊದಲು: ಸಂಭವನೀಯತೆ {L} × ತೀವ್ರತೆ {S} = {r1} ({l1}). {k} ನಿಯಂತ್ರಣಗಳಿಂದ ಸಂಭವನೀಯತೆ {L2} ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ: {L2} × {S} = {r2} ({l2}).",
  "k.sym":"ಅಪಾಯ ಚಿಹ್ನೆಗಳು ಕಪ್ಪು ಚಿತ್ರವಿರುವ ಕೆಂಪು ವಜ್ರಾಕಾರಗಳು. ಪ್ರತಿಯೊಂದೂ ಹಾನಿಯ ಬಗೆಯನ್ನು ಹೇಳುತ್ತದೆ; ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ ಎಂದು ಚೀಟಿ ಹೇಳುತ್ತದೆ.",
  "k.risk":"ಹಾನಿ ಮಾಡಬಹುದಾದದ್ದು ಅಪಾಯಕಾರಿ ಅಂಶ. ಹಾನಿಯ ಸಾಧ್ಯತೆ ಮತ್ತು ಅದರ ತೀವ್ರತೆ ಅಪಾಯ. ಅಪಾಯ ತಗ್ಗಿಸಲು ನಾವು ಮಾಡುವುದು ನಿಯಂತ್ರಣ.",
  "k.safe":"ಉತ್ತಮ ಅಭ್ಯಾಸಗಳು ಪ್ರತಿ ಪ್ರಯೋಗವನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುತ್ತವೆ: ಕನ್ನಡಕ ಧರಿಸಿ, ಕೂದಲು ಕಟ್ಟಿ, ಚೀಲ ದೂರವಿಡಿ, ತಿನ್ನುವುದು ಕುಡಿಯುವುದು ಬೇಡ, ಚೀಟಿ ಓದಿ, ಕೈ ತೊಳೆಯಿರಿ.",
  "k.acc":"ಅಪಘಾತದಲ್ಲಿ: ನಿಲ್ಲಿ, ತಕ್ಷಣ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ, ಇತರರನ್ನು ದೂರವಿಡಿ, ಶಿಕ್ಷಕರು ಹೇಳಿದ್ದನ್ನು ಮಾತ್ರ ಮಾಡಿ. ಗಾಜು ಅಥವಾ ಚೆಲ್ಲಿದ ರಾಸಾಯನಿಕವನ್ನು ನೀವೇ ಶುಚಿಗೊಳಿಸಬೇಡಿ.",
  "q.sym":"ಕೇಳಿ: ಮನೆಯಲ್ಲಿ ಅಪಾಯ ಚಿಹ್ನೆ ಎಲ್ಲಿ ಕಾಣಬಹುದು?","q.risk":"ಕೇಳಿ: ಯಾವ ನಿಯಂತ್ರಣ ಸಂಭವನೀಯತೆಯನ್ನಷ್ಟೇ ಅಲ್ಲ, ತೀವ್ರತೆಯನ್ನೂ ತಗ್ಗಿಸುತ್ತದೆ?","q.safe":"ಕೇಳಿ: ಶಾಖವಿರುವ ಪ್ರಯೋಗಗಳಲ್ಲಿ ನಾವು ಏಕೆ ನಿಂತು ಕೆಲಸ ಮಾಡುತ್ತೇವೆ?","q.acc":"ಕೇಳಿ: ಒಡೆದ ಗಾಜನ್ನು ಶಿಕ್ಷಕರೇ ಏಕೆ ತೆಗೆಯಬೇಕು?",
  "x.bunsen":"ಅಪಾಯಕಾರಿ ಅಂಶ: ಬಿಸಿ ಜ್ವಾಲೆ. ಅಪಾಯ: ಕೂದಲು ಅಥವಾ ತೋಳಿಗೆ ಬೆಂಕಿ. ನಿಯಂತ್ರಣಗಳು: ಕೂದಲು ಕಟ್ಟಿ, ಕಾಯಿಸದಿರುವಾಗ ಸುರಕ್ಷತಾ ಜ್ವಾಲೆ, ಶಾಖ ನಿರೋಧಕ ಹಾಸು.",
  "x.bleach":"ಬ್ಲೀಚ್ ಸವೆಸುವ ವಸ್ತು. ಅದರದೇ ಬಾಟಲಿಯಲ್ಲಿ, ಎತ್ತರದಲ್ಲಿ, ಮುಚ್ಚಿ ಇಡಿ; ಬೇರೆ ಶುಚಿಕಾರಕಗಳೊಂದಿಗೆ ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ.",
  "x.petrol":"ಪೆಟ್ರೋಲ್ ಸುಲಭವಾಗಿ ಉರಿಯುತ್ತದೆ; ಅದರ ಆವಿ ಒಂದು ಕಿಡಿಯಿಂದ ಹೊತ್ತಿಕೊಳ್ಳಬಹುದು. ಮುಚ್ಚಿದ, ಚೀಟಿ ಅಂಟಿಸಿದ ಡಬ್ಬದಲ್ಲಿ ಶಾಖದಿಂದ ದೂರ ಇಡುತ್ತಾರೆ.",
  "x.farm":"ರೈತರು ಕೈಗವಸು ಮತ್ತು ಮುಖಗವಸು ಧರಿಸಿ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸುತ್ತಾರೆ, ಮಕ್ಕಳನ್ನು ದೂರವಿಡುತ್ತಾರೆ, ನಂತರ ಸ್ನಾನ ಮಾಡುತ್ತಾರೆ.",
  "x.oxygen":"ಆಮ್ಲಜನಕ ಸಿಲಿಂಡರ್‌ಗಳನ್ನು ನೇರವಾಗಿ ಸರಪಳಿಯಿಂದ ಕಟ್ಟುತ್ತಾರೆ; ಹತ್ತಿರ ಯಾರೂ ಧೂಮಪಾನ ಮಾಡುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಆಮ್ಲಜನಕ ಬೆಂಕಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "x.habits":"ಶಾಲೆಯ ಹೆಚ್ಚಿನ ಅಪಘಾತಗಳು ಸಣ್ಣವು, ತಪ್ಪಿಸಬಹುದಾದವು: ಕನ್ನಡಕ, ಅಚ್ಚುಕಟ್ಟಾದ ಮೇಜು, ಸೂಚನೆಗಳನ್ನು ಕೇಳುವುದು ಬಹುತೇಕವನ್ನು ತಡೆಯುತ್ತವೆ.",
  "x.spill":"ಚೆಲ್ಲಿದರೆ ತಕ್ಷಣ ತಿಳಿಸಬೇಕು. ಹೇಗೆ ಶುಚಿಗೊಳಿಸಬೇಕು ಎಂದು ಶಿಕ್ಷಕರು ನಿರ್ಧರಿಸುತ್ತಾರೆ; ಉಳಿದವರು ಹಿಂದೆ ಸರಿಯಬೇಕು.",
  "c.meter":"ಅಪಾಯ ಮಾಪಕ","c.before":"ನಿಯಂತ್ರಣಕ್ಕೆ ಮೊದಲು","c.after":"{k} ನಿಯಂತ್ರಣಗಳೊಂದಿಗೆ","c.ctrl":"ಪ್ರತಿ ನಿಯಂತ್ರಣ ಸಂಭವನೀಯತೆಯನ್ನು 1 ತಗ್ಗಿಸುತ್ತದೆ","c.means":"ಅರ್ಥ:","c.do":"ಸುರಕ್ಷಿತವಾಗಿ:","c.nine":"9 ಅಪಾಯ ಚಿಹ್ನೆಗಳು",
  "c.like":"ಸಂಭವನೀಯತೆ","c.sev":"ತೀವ್ರತೆ",
  "c.hz.bunsen":"ಅಂಶ: ಬಿಸಿ ಜ್ವಾಲೆ","c.rk.bunsen":"ಅಪಾಯ: ಕೂದಲಿಗೆ ಬೆಂಕಿ","c.ct.bunsen":"ನಿಯಂತ್ರಣ: ಕೂದಲು ಕಟ್ಟಿ, ಸುರಕ್ಷತಾ ಜ್ವಾಲೆ",
  "c.hz.bleach":"ಅಂಶ: ಸವೆಸುವ ದ್ರವ","c.rk.bleach":"ಅಪಾಯ: ಕಣ್ಣಿಗೆ ಸಿಡಿಯುವುದು","c.ct.bleach":"ನಿಯಂತ್ರಣ: ಕನ್ನಡಕ, ಮುಚ್ಚಳ",
  "c.hz.petrol":"ಅಂಶ: ಉರಿಯುವ ದ್ರವ","c.rk.petrol":"ಅಪಾಯ: ಆವಿಗೆ ಬೆಂಕಿ","c.ct.petrol":"ನಿಯಂತ್ರಣ: ಮುಚ್ಚಿದ ಡಬ್ಬ, ಜ್ವಾಲೆ ಬೇಡ",
  "c.hz.farm":"ಅಂಶ: ವಿಷದ ಸಿಂಪಡಣೆ","c.rk.farm":"ಅಪಾಯ: ಉಸಿರಾಡುವುದು","c.ct.farm":"ನಿಯಂತ್ರಣ: ಮುಖಗವಸು, ಕೈಗವಸು, ತೊಳೆಯುವುದು",
  "c.hz.oxygen":"ಅಂಶ: ಒತ್ತಡದ ಅನಿಲ","c.rk.oxygen":"ಅಪಾಯ: ಸಿಲಿಂಡರ್ ಬೀಳುವುದು","c.ct.oxygen":"ನಿಯಂತ್ರಣ: ನೇರವಾಗಿ ಕಟ್ಟಿ",
  "c.hz.habits":"ಅಂಶ: ಒಮ್ಮೆಗೆ ಹಲವರು","c.rk.habits":"ಅಪಾಯ: ಅಜಾಗರೂಕತೆ","c.ct.habits":"ನಿಯಂತ್ರಣ: ಉತ್ತಮ ಅಭ್ಯಾಸ",
  "c.hz.spill":"ಅಂಶ: ಚೆಲ್ಲಿದ ರಾಸಾಯನಿಕ","c.rk.spill":"ಅಪಾಯ: ಚರ್ಮಕ್ಕೆ ತಾಗುವುದು, ಜಾರುವುದು","c.ct.spill":"ನಿಯಂತ್ರಣ: ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ",
  "c.h1":"ಕನ್ನಡಕ ಧರಿಸಿ","c.h2":"ಉದ್ದ ಕೂದಲು ಕಟ್ಟಿ","c.h3":"ಚೀಲ, ಸ್ಟೂಲ್ ದೂರ","c.h4":"ತಿನ್ನುವುದು, ಕುಡಿಯುವುದು ಬೇಡ","c.h5":"ಅಪಾಯ ಚೀಟಿ ಓದಿ","c.h6":"ನಂತರ ಕೈ ತೊಳೆಯಿರಿ",
  "c.a1":"ನಿಲ್ಲಿ, ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ","c.a1b":"ತಕ್ಷಣ, ಸಣ್ಣದಾಗಿ ಕಂಡರೂ","c.a2":"ಇತರರನ್ನು ದೂರವಿಡಿ","c.a2b":"ಜಾಗ ಕೊಡಿ; ಚೆಲ್ಲಿದ್ದು, ಗಾಜು ಮುಟ್ಟಬೇಡಿ","c.a3":"ಶಿಕ್ಷಕರ ಸೂಚನೆ ಪಾಲಿಸಿ","c.a3b":"ಉದಾ. ಚರ್ಮ ಅಥವಾ ಕಣ್ಣನ್ನು ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತೊಳೆಯುವುದು","c.a4":"ನಂತರ ವರದಿ ಮಾಡಿ","c.a4b":"ಮತ್ತೆ ಆಗದಂತೆ",
  "c.sum":"ಅಪಾಯ {r1} ({l1}) → {k} ನಿಯಂತ್ರಣಗಳಿಂದ → {r2} ({l2})",
  "q1":"ಒಂದು ಪ್ರಯೋಗದ ಸಂಭವನೀಯತೆ {L}, ತೀವ್ರತೆ {S}. ಅಪಾಯದ ಅಂಕ ಎಷ್ಟು? {k} ನಿಯಂತ್ರಣಗಳು ಪ್ರತಿಯೊಂದೂ ಸಂಭವನೀಯತೆಯನ್ನು 1 ತಗ್ಗಿಸುತ್ತವೆ. ಹೊಸ ಅಂಕ ಮತ್ತು ಮಟ್ಟ ಏನು?",
  "s1":"ಸಂಭವನೀಯತೆ {L} − {k} ನಿಯಂತ್ರಣಗಳು = {L2} (1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಲ್ಲ).","a1":"{r1} → {r2} ({l2})",
  "q2":"ಒಂದು ಚಟುವಟಿಕೆಯ ಸಂಭವನೀಯತೆ {L}, ತೀವ್ರತೆ {S}. ಅಪಾಯದ ಅಂಕ ಮತ್ತು ಅದರ ಮಟ್ಟ ಕಂಡುಹಿಡಿಯಿರಿ.","s2":"ಮಟ್ಟಗಳು: 1–4 ಕಡಿಮೆ, 5–9 ಮಧ್ಯಮ, 10–25 ಹೆಚ್ಚು.",
  "q3":"ಅಪಾಯ ಚಿಹ್ನೆ {e} ಏನು ಹೇಳುತ್ತದೆ, ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ?",
  "q4":"ಅಪಾಯಕಾರಿ ಅಂಶವೇ, ಅಪಾಯವೇ, ನಿಯಂತ್ರಣವೇ? “{s}”","s4a":"ಅಪಾಯಕಾರಿ ಅಂಶ: ಹಾನಿ ಮಾಡಬಹುದಾದದ್ದು. ಅಪಾಯ: ಏನು ತಪ್ಪಾಗಬಹುದು, ಎಷ್ಟು ಸಾಧ್ಯತೆ.","s4b":"ನಿಯಂತ್ರಣ: ಅಪಾಯ ತಗ್ಗಿಸುವ ಕ್ರಮ.",
  "st.1":"ಸಾಂದ್ರ ಆಮ್ಲ ಸವೆಸುವ ವಸ್ತು.","st.2":"ಸುರಿಯುವಾಗ ಆಮ್ಲ ಕಣ್ಣಿಗೆ ಸಿಡಿಯಬಹುದು.","st.3":"ಕನ್ನಡಕ ಧರಿಸಿ ನಿಧಾನವಾಗಿ ಸುರಿಯಿರಿ.","st.4":"ಬನ್ಸೆನ್ ಜ್ವಾಲೆ ತುಂಬಾ ಬಿಸಿ.","st.5":"ಉದ್ದ ಕೂದಲಿಗೆ ಬೆಂಕಿ ಹತ್ತಬಹುದು.","st.6":"ಉದ್ದ ಕೂದಲು ಕಟ್ಟಿ.",
  "cl.hz":"ಅಪಾಯಕಾರಿ ಅಂಶ","cl.rk":"ಅಪಾಯ","cl.ct":"ನಿಯಂತ್ರಣ",
  "q5":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ: {s}. ಮೊದಲು ಏನು ಮಾಡಬೇಕು?","s5":"ಮೊದಲು: ನಿಲ್ಲಿ, ತಕ್ಷಣ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ.",
  "ac.eye":"ಸಹಪಾಠಿಯ ಕಣ್ಣಿಗೆ ರಾಸಾಯನಿಕ ಸಿಡಿಯಿತು","ac.burn":"ನೀವು ಬಿಸಿ ತ್ರಿಪಾದಿ ಮುಟ್ಟಿದಿರಿ","ac.glass":"ನೆಲದ ಮೇಲೆ ಬೀಕರ್ ಒಡೆಯಿತು","ac.spill":"ಬಾಟಲಿ ಉರುಳಿ ಚೆಲ್ಲಿತು",
  "ad.eye":"ಶಿಕ್ಷಕರು ಕಣ್ಣನ್ನು ಶುದ್ಧ ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ತೊಳೆಸುತ್ತಾರೆ.","ad.burn":"ಶಿಕ್ಷಕರು ಹೇಳಿದಂತೆ ಸುಟ್ಟ ಭಾಗವನ್ನು ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತಣಿಸಿ.","ad.glass":"ಅದನ್ನು ಎತ್ತಬೇಡಿ: ಶಿಕ್ಷಕರು ಪೊರಕೆ ಮತ್ತು ಮೊರದಿಂದ ತೆಗೆಯುತ್ತಾರೆ.","ad.spill":"ಹಿಂದೆ ಸರಿದು ಇತರರನ್ನು ದೂರವಿಡಿ; ಶಿಕ್ಷಕರು ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "aa.eye":"ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ; ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತೊಳೆಯಿರಿ","aa.burn":"ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ; ತಣ್ಣನೆಯ ಹರಿಯುವ ನೀರು","aa.glass":"ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ; ಮುಟ್ಟಬೇಡಿ","aa.spill":"ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ; ದೂರ ನಿಲ್ಲಿ"
 }
},
kw:{
  en:{law:["hazard symbol","hazard pictogram","risk assessment","lab safety","laboratory safety","safety rules"],
    ex:{bunsen:["bunsen"],bleach:["bleach","kitchen sink"],petrol:["petrol","gasoline","garage"],farm:["pesticide","farm"],oxygen:["oxygen cylinder","hospital"],habits:["goggles","tie hair","safety rules","safe habits"],spill:["spill","accident","what to do"]},
    param:{},
    ls:["hazard symbol","risk assessment","lab safety","hazard pictogram","safety rules"],
    msym:["hazard symbol","hazard pictogram","pictogram on"],mrisk:["risk assessment","likelihood","severity"],msafe:["safety rules","goggles","safe habits"],macc:["accident","spill","first aid"],
    g0:["explosive"],g1:["flammable"],g2:["oxidising","oxidizing"],g3:["gas under pressure","compressed gas"],g4:["corrosive"],g5:["toxic","skull"],g6:["irritant","exclamation"],g7:["health hazard"],g8:["environment"],
    lk:["likelihood","chance"],sv:["severity","harm"],ct:["control"]},
  es:{law:["símbolo de peligro","pictograma de peligro","evaluación de riesgos","seguridad en el laboratorio"],
    ex:{bunsen:["mechero","bunsen"],bleach:["lejía","cloro","fregadero"],petrol:["gasolina","garaje"],farm:["pesticida","granja"],oxygen:["bombona de oxígeno","hospital"],habits:["gafas","recoger el pelo","normas de seguridad"],spill:["derrame","accidente","qué hacer"]},
    param:{},
    ls:["símbolo de peligro","evaluación de riesgos","seguridad en el laboratorio","pictograma de peligro"],
    msym:["símbolo de peligro","pictograma de peligro"],mrisk:["evaluación de riesgos","probabilidad","gravedad"],msafe:["normas de seguridad","gafas"],macc:["accidente","derrame","primeros auxilios"],
    g0:["explosivo"],g1:["inflamable"],g2:["comburente"],g3:["gas a presión"],g4:["corrosivo"],g5:["tóxico","calavera"],g6:["irritante","nocivo"],g7:["peligro grave para la salud"],g8:["medio ambiente"],
    lk:["probabilidad"],sv:["gravedad"],ct:["medidas","control"]},
  hi:{law:["खतरे के प्रतीक","खतरे का प्रतीक","जोखिम आकलन","प्रयोगशाला सुरक्षा"],
    ex:{bunsen:["बुनसेन","बर्नर"],bleach:["ब्लीच"],petrol:["पेट्रोल"],farm:["कीटनाशक","खेत"],oxygen:["ऑक्सीजन सिलिंडर","अस्पताल"],habits:["गॉगल्स","बाल बाँधें","सुरक्षा नियम"],spill:["रसायन गिर","दुर्घटना"]},
    param:{},
    ls:["खतरे के प्रतीक","खतरे का प्रतीक","जोखिम आकलन","प्रयोगशाला सुरक्षा"],
    msym:["खतरे के प्रतीक","खतरे का प्रतीक","चिह्न"],mrisk:["जोखिम आकलन","संभावना","गंभीरता"],msafe:["गॉगल्स","सुरक्षा नियम","प्रयोगशाला सुरक्षा"],macc:["दुर्घटना","रसायन गिर"],
    g0:["विस्फोटक"],g1:["ज्वलनशील"],g2:["ऑक्सीकारक"],g3:["दाब में गैस"],g4:["संक्षारक"],g5:["विषैला","खोपड़ी"],g6:["उत्तेजक","हानिकारक"],g7:["स्वास्थ्य खतरा"],g8:["पर्यावरण"],
    lk:["संभावना"],sv:["गंभीरता"],ct:["नियंत्रण"]},
  te:{law:["ప్రమాద చిహ్న","ప్రమాద అంచనా","ప్రయోగశాల భద్రత"],
    ex:{bunsen:["బన్సెన్"],bleach:["బ్లీచ్"],petrol:["పెట్రోల్"],farm:["పురుగుమందు","పొలం"],oxygen:["ఆక్సిజన్ సిలిండర్","ఆసుపత్రి"],habits:["కళ్లద్దాలు","జుట్టు కట్టు","భద్రతా నియమాలు"],spill:["ఒలికింది","ప్రమాదం జరిగితే"]},
    param:{},
    ls:["ప్రమాద చిహ్న","ప్రమాద అంచనా","ప్రయోగశాల భద్రత"],
    msym:["ప్రమాద చిహ్న"],mrisk:["ప్రమాద అంచనా","సంభావ్యత","తీవ్రత"],msafe:["కళ్లద్దాలు","భద్రతా నియమాలు"],macc:["ప్రమాదం జరిగితే","ఒలికింది"],
    g0:["పేలుడు"],g1:["మండే"],g2:["ఆక్సీకరణి"],g3:["పీడనంలో వాయువు"],g4:["క్షయకారి"],g5:["విష","పుర్రె"],g6:["చికాకు","హానికరం"],g7:["ఆరోగ్య ప్రమాదం"],g8:["పర్యావరణ"],
    lk:["సంభావ్యత"],sv:["తీవ్రత"],ct:["నియంత్రణ"]},
  ta:{law:["அபாயக் குறி","இடர் மதிப்பீடு","ஆய்வக பாதுகாப்பு"],
    ex:{bunsen:["புன்சன்"],bleach:["வெளுப்பான்"],petrol:["பெட்ரோல்"],farm:["பூச்சிக்கொல்லி","வயல்"],oxygen:["ஆக்சிஜன் உருளை","மருத்துவமனை"],habits:["கண்ணாடி அணி","முடியைக் கட்டு","பாதுகாப்பு விதி"],spill:["சிந்த","விபத்து"]},
    param:{},
    ls:["அபாயக் குறி","இடர் மதிப்பீடு","ஆய்வக பாதுகாப்பு"],
    msym:["அபாயக் குறி"],mrisk:["இடர் மதிப்பீடு","வாய்ப்பு","தீவிரம்"],msafe:["பாதுகாப்பு விதி","கண்ணாடி அணி"],macc:["விபத்து","சிந்த"],
    g0:["வெடிபொருள்"],g1:["தீப்பற்றும்"],g2:["ஆக்சிஜனேற்றி"],g3:["அழுத்த வாயு"],g4:["அரிக்கும்"],g5:["நச்சு","மண்டையோடு"],g6:["எரிச்சல்"],g7:["உடல்நல அபாயம்"],g8:["சூழலுக்கு"],
    lk:["வாய்ப்பு"],sv:["தீவிரம்"],ct:["கட்டுப்பாடு"]},
  kn:{law:["ಅಪಾಯ ಚಿಹ್ನೆ","ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ","ಪ್ರಯೋಗಾಲಯ ಸುರಕ್ಷತೆ"],
    ex:{bunsen:["ಬನ್ಸೆನ್"],bleach:["ಬ್ಲೀಚ್"],petrol:["ಪೆಟ್ರೋಲ್"],farm:["ಕೀಟನಾಶಕ","ಹೊಲ"],oxygen:["ಆಮ್ಲಜನಕ ಸಿಲಿಂಡರ್","ಆಸ್ಪತ್ರೆ"],habits:["ಕನ್ನಡಕ","ಕೂದಲು ಕಟ್ಟಿ","ಸುರಕ್ಷತೆ ನಿಯಮ"],spill:["ಚೆಲ್ಲಿ","ಅಪಘಾತ"]},
    param:{},
    ls:["ಅಪಾಯ ಚಿಹ್ನೆ","ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ","ಪ್ರಯೋಗಾಲಯ ಸುರಕ್ಷತೆ"],
    msym:["ಅಪಾಯ ಚಿಹ್ನೆ"],mrisk:["ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ","ಸಂಭವನೀಯತೆ","ತೀವ್ರತೆ"],msafe:["ಸುರಕ್ಷತೆ ನಿಯಮ","ಕನ್ನಡಕ"],macc:["ಅಪಘಾತ","ಚೆಲ್ಲಿ"],
    g0:["ಸ್ಫೋಟಕ"],g1:["ಉರಿಯುವ"],g2:["ಆಕ್ಸಿಡೀಕಾರಕ"],g3:["ಒತ್ತಡದ ಅನಿಲ","ಒತ್ತಡದಲ್ಲಿನ ಅನಿಲ"],g4:["ಸವೆಸುವ"],g5:["ವಿಷ","ತಲೆಬುರುಡೆ"],g6:["ಕಿರಿಕಿರಿ"],g7:["ಆರೋಗ್ಯ ಅಪಾಯ"],g8:["ಪರಿಸರ"],
    lk:["ಸಂಭವನೀಯತೆ"],sv:["ತೀವ್ರತೆ"],ct:["ನಿಯಂತ್ರಣ"]}
}
});
})(window.TB);
