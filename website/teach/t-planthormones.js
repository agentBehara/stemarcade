// Plant Growth Regulators (auxin, gibberellin, cytokinin, ethylene, ABA) — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='planthormones', tx=TB.tr(ID);
// each example uses one regulator; a typical dose–response curve E = C ÷ (C + C₅₀) (teaching model, C₅₀ in mg/L of the spray or dip)
const C50={eth:250,ga:20,aux:300,aba:20}, HEX={banana:'eth',grapes:'ga',cutting:'aux',seeds:'aba'};
const HALL=['aux','ga','ck','eth','aba'], HICON={aux:'🌱',ga:'🍇',ck:'🍃',eth:'🍌',aba:'💤'}, HCOL={aux:'#66bb6a',ga:'#ab47bc',ck:'#26a69a',eth:'#fbc02d',aba:'#8d6e63'};
const hOf=ex=>HEX[ex&&ex.id]||'eth';
const out=(h,r)=> h==='eth'?tx('o.eth',{rp:fmt(r.rp,0),dr:fmt(r.dr,1)}):h==='ga'?tx('o.ga',{m:fmt(r.mass,1)}):h==='aux'?tx('o.aux',{n:fmt(r.roots),f:fmt(r.nr,0)}):tx('o.aba',{g:fmt(r.germ,0),g0:fmt(r.germ0,0)}); 
const fix=p=>{ let C=+p.C; if(!isFinite(C)) C=100; p.C=clamp(C,0,1000); let d=+p.d; if(!isFinite(d)) d=7; p.d=clamp(Math.round(d),0,14); return p; };
TB.topic({
id:ID, subj:'bio', ord:63, short:'E = C ÷ (C + C₅₀)',
hint:[],
// regulator names, ripening, seedless, rooting-powder, dormancy words: beat tropisms (auxin), germination (dormancy) and fermentation
route:[{kw:'pgr',s:20},{re:'(ethylene|etileno|एथिलीन|ఇథిలీన్|எத்திலீன்|ಎಥಿಲೀನ್)[\\s\\S]*(banana|plátano|केल|అరటి|வாழை|ಬಾಳೆ)|(banana|plátano|केल|అరటి|வாழை|ಬಾಳೆ)[\\s\\S]*(ethylene|etileno|एथिलीन|ఇథిలీన్|எத்திலீன்|ಎಥಿಲೀನ್)',s:16}],
formula:'E = Eₘₐₓ × C ÷ (C + C₅₀)',
params:{ C:{l:'p.C',u:'mg/L',min:0,max:1000,step:10}, d:{l:'p.d',min:0,max:14,step:1} },
examples:[
  {id:'banana',set:{C:500,d:3}},
  {id:'grapes',set:{C:40,d:14}},
  {id:'cutting',set:{C:500,d:10}},
  {id:'seeds',set:{C:50,d:7}}
],
calc(p){ fix(p); const C=p.C, d=p.d, E={}; Object.keys(C50).forEach(h=>{ E[h]=C/(C+C50[h]); });
  const dr=8-5*E.eth, rp=clamp(d/dr,0,1)*100, mass=2*(1+E.ga*Math.min(d,14)/14), nr=2+18*E.aux, roots=d<5?0:Math.round(nr*clamp((d-5)/5,0,1)),
    germ0=95*clamp((d-2)/4,0,1), germ=germ0*(1-E.aba);
  return {C,d,E,dr,rp,mass,nr,roots,germ0,germ}; },
vals(p,r,ex){ const h=hOf(ex); return [[tx('v.h'),tx('h.'+h)],[tx('p.C'),fmt(r.C)+' mg/L'],[tx('p.d'),fmt(r.d)],[tx('v.c50'),fmt(C50[h])+' mg/L'],[tx('v.E'),fmt(r.E[h]*100,0)+' %'],[tx('v.o.'+h),out(h,r)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], h=hOf(ex), C=fmt(r.C), d=fmt(r.d), E=fmt(r.E[h]*100,0), c50=fmt(C50[h]), S=(k,v)=>tx('sw.'+k,v), unit=S('unit'), days=r.d===1?S('day1'):S('days',{d});
  out.push(S('q.'+ex.id,{C,u:unit,days}));
  out.push(S('idea'));
  out.push(r.C===0?S('e0'):S('e',{C,c:c50,E}));
  const mx=r.roots<Math.round(r.nr);
  out.push(h==='eth'?S('eth',{dr:fmt(r.dr,1),d,rp:fmt(r.rp,0)}):h==='ga'?S('ga',{m:fmt(r.mass,1)}):h==='aux'?(r.roots===0?S('aux0',{nr:fmt(r.nr,0)}):S('aux'+(r.roots===1?'1':'')+(mx?'':'max'),{n:fmt(r.roots),nr:fmt(r.nr,0)}))
    :(r.germ0===0?S('aba0',{d}):S('aba',{g:fmt(r.germ,0),g0:fmt(r.germ0,0)})));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const h=hOf(ex); return [tx('t1',{h:tx('h.'+h),C:fmt(r.C),e:fmt(r.E[h]*100,0),c:fmt(C50[h]),o:out(h,r)}),tx('t2.'+h),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, h=hOf(ex), fin=t>=999, tt=fin?0:t, grow=fin?1:clamp((t%8)/5,0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='banana'){ c.fillStyle='#fff8e1'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,330,320,20); c.fillRect(30,350,16,180); c.fillRect(294,350,16,180);
    c.fillStyle='#e57373'; c.beginPath(); c.moveTo(10,64); c.lineTo(330,64); c.lineTo(330,110); c.lineTo(10,110); c.fill(); c.fillStyle='#ffffff'; for(let i=0;i<8;i++) c.fillRect(20+i*40,64,20,46);
    [[70,300],[150,300],[230,300]].forEach(([x,y],i)=>{ const k=clamp(r.rp/100+(i-1)*0.15,0,1); c.fillStyle=`rgb(${Math.round(120+130*k)},${Math.round(180+20*k)},${Math.round(60-20*k)})`;
      for(let j=0;j<4;j++){ c.beginPath(); c.ellipse(x+j*10-15,y-20,8,28,0.5-j*0.12,0,7); c.fill(); } });
    c.fillStyle='rgba(255,255,255,0.75)'; for(let i=0;i<6;i++){ const f=((tt*0.3+i/6)%1); c.beginPath(); c.arc(60+i*40,250-f*120,4+2*f,0,7); c.fill(); } }
  else if(id==='grapes'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,460,320,70);
    c.strokeStyle='#6d4c41'; c.lineWidth=5; c.beginPath(); c.moveTo(10,150); c.lineTo(330,150); c.stroke(); for(let x=40;x<330;x+=90){ c.beginPath(); c.moveTo(x,150); c.lineTo(x,470); c.stroke(); }
    c.fillStyle='#7cb342'; for(let i=0;i<7;i++){ c.beginPath(); c.ellipse(30+i*48,150+6*Math.sin(tt+i),24,12,0.3,0,7); c.fill(); }
    c.strokeStyle='#90caf9'; c.lineWidth=2; for(let i=0;i<10;i++){ const f=((tt*0.8+i/10)%1); c.beginPath(); c.moveTo(250+i*3,90+f*60); c.lineTo(250+i*3+12,95+f*60); c.stroke(); }
    c.fillStyle='#78909c'; rr(c,240,60,60,34,8); c.fill(); }
  else if(id==='cutting'){ c.fillStyle='#fffde7'; c.fillRect(10,64,320,466); c.fillStyle='#bcaaa4'; c.fillRect(10,430,320,100);
    c.fillStyle='#ffffff'; rr(c,40,280,90,150,10); c.fill(); c.strokeStyle='#4caf50'; c.lineWidth=3; c.stroke(); c.fillStyle='#4caf50'; c.font='800 16px '+CF; c.textAlign='center'; c.fillText('🌱',85,350);
    c.fillStyle='#e0e0e0'; c.beginPath(); c.arc(85,400,18,0,7); c.fill();
    c.fillStyle='#d84315'; c.beginPath(); c.moveTo(170,430); c.lineTo(300,430); c.lineTo(290,330); c.lineTo(180,330); c.fill();
    const dip=fin?0:Math.max(0,Math.sin(tt*1.2))*30; c.strokeStyle='#558b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(235,180-dip); c.lineTo(235,330); c.stroke();
    c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(255,200-dip,22,9,-0.4,0,7); c.ellipse(215,215-dip,22,9,0.4,0,7); c.fill(); }
  else { c.fillStyle='#eceff1'; c.fillRect(10,64,320,466); c.fillStyle='#90a4ae'; for(let s=0;s<3;s++) c.fillRect(20,170+s*120,300,10);
    for(let s=0;s<3;s++) for(let j=0;j<4;j++){ const x=40+j*72, y=110+s*120; c.fillStyle=['#ffcc80','#c5e1a5','#ffe082','#bcaaa4'][(s+j)%4]; rr(c,x,y,52,58,8); c.fill(); c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(x+8,y+16,36,10); }
    c.fillStyle='rgba(144,202,249,'+(0.3+0.2*Math.sin(tt*2))+')'; c.fillRect(10,64,320,466); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: the effect
  c.fillStyle=THEME.panel; rr(c,340,76,300,454,14); c.fill();
  label(c,tx('c.day',{d:fmt(r.d)}),490,100,THEME.ink,14);
  if(h==='eth'){ const k=r.rp/100;
    for(let i=0;i<5;i++){ const x=420+i*34, col=k<0.5?`rgb(${Math.round(110+240*k)},${Math.round(170+40*k)},50)`:`rgb(${Math.round(230+20*(k-0.5))},${Math.round(190+20*(k-0.5))},${Math.round(40)})`;
      c.fillStyle=col; c.beginPath(); c.ellipse(x,300,16,70,0.25-i*0.12,0,7); c.fill(); if(k>0.9){ c.fillStyle='#5d4037'; for(let s=0;s<4;s++){ c.beginPath(); c.arc(x-4+s*3,270+s*16,2.5,0,7); c.fill(); } } }
    c.fillStyle='#6d4c41'; c.fillRect(480,210,20,28);
    c.fillStyle=THEME.grid; c.fillRect(370,420,240,20); c.fillStyle=THEME.gold; c.fillRect(370,420,240*k*grow,20);
    label(c,tx('c.ripe',{x:fmt(r.rp*grow,0)}),490,460,THEME.gold,13); label(c,tx('c.dr',{x:fmt(r.dr,1)}),490,495,THEME.muted,12); }
  else if(h==='ga'){ const rad=m=>8*Math.sqrt(m/2)*(fin?1:0.6+0.4*grow), bunch=(cx,m,n,lab)=>{ const R=rad(m); let k=0;
      for(let row=0;row<5;row++) for(let j=0;j<5-row&&k<n;j++,k++){ const x=cx+(j-(4-row)/2)*R*1.9, y=170+row*R*1.7; c.fillStyle='#8bc34a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.fillStyle='rgba(255,255,255,0.5)'; c.beginPath(); c.arc(x-R*0.3,y-R*0.3,R*0.25,0,7); c.fill(); }
      label(c,lab,cx,420,THEME.ink,12); };
    bunch(420,2,15,tx('c.ctrl')+' 2 g'); bunch(555,r.mass,15,fmt(r.mass,1)+' g');
    label(c,tx('c.berry'),490,470,THEME.gold,13); }
  else if(h==='aux'){ const pot=(cx,n,lab)=>{ c.fillStyle='#8d6e63'; c.fillRect(cx-55,250,110,180); c.strokeStyle='#558b2f'; c.lineWidth=5; c.beginPath(); c.moveTo(cx,150); c.lineTo(cx,300); c.stroke();
      c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(cx+16,165,16,7,-0.4,0,7); c.fill(); c.strokeStyle='#fff3e0'; c.lineWidth=2;
      const L=Math.max(0,r.d-5)*10*grow; for(let i=0;i<n;i++){ const a=Math.PI*(0.15+0.7*i/Math.max(1,n-1)); c.beginPath(); c.moveTo(cx,300); c.lineTo(cx+Math.cos(a)*Math.min(L,60)*(i%2?0.8:1),300+Math.sin(a)*Math.min(L,110)); c.stroke(); }
      label(c,lab,cx,455,THEME.ink,12); };
    const nc=r.d<5?0:Math.round(2*clamp((r.d-5)/5,0,1)); pot(420,nc,tx('c.ctrl')+': '+nc); pot(560,r.roots,tx('c.roots',{n:fmt(r.roots)}));
    label(c,tx('c.dip'),490,500,THEME.gold,12); }
  else { const n=20, ok=Math.round(n*r.germ/100), ok0=Math.round(n*r.germ0/100);
    const tray=(x0,k,lab)=>{ c.fillStyle='#6d4c41'; rr(c,x0,160,120,190,10); c.fill(); for(let i=0;i<n;i++){ const x=x0+18+(i%4)*28, y=185+Math.floor(i/4)*36;
        c.fillStyle='#ffe0b2'; c.beginPath(); c.ellipse(x,y,7,5,0,0,7); c.fill(); if(i<k){ const s=fin?1:0.5+0.5*grow; c.strokeStyle='#7cb342'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,y-3); c.lineTo(x,y-3-16*s); c.stroke(); c.fillStyle='#9ccc65'; c.beginPath(); c.ellipse(x+4,y-3-16*s,5,3,-0.4,0,7); c.fill(); } }
      label(c,lab,x0+60,380,THEME.ink,12); };
    tray(360,ok0,tx('c.ctrl')+': '+fmt(r.germ0,0)+' %'); tray(500,ok,fmt(r.germ,0)+' %');
    label(c,tx('c.germ'),490,430,THEME.gold,13); label(c,tx('c.ga'),490,470,THEME.muted,12); }
  // ---- right: the five regulators and the dose–response curve
  c.fillStyle=THEME.panel; rr(c,650,76,300,454,14); c.fill();
  HALL.forEach((k,i)=>{ const y=108+i*54, on=k===h; if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; rr(c,658,y-22,284,46,10); c.stroke(); }
    label(c,HICON[k]+' '+tx('h.'+k),668,y-8,on?THEME.gold:HCOL[k],13,'left'); label(c,tx('he.'+k),668,y+12,on?THEME.ink:THEME.muted,11,'left'); });
  const gx=690, gy=505, gw=240, gh=100; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.strokeStyle=HCOL[h]; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const C=1000*i/60, y=gy-gh*C/(C+C50[h]); i?c.lineTo(gx+gw*i/60,y):c.moveTo(gx,y); } c.stroke();
  const px=gx+gw*r.C/1000, py=gy-gh*r.E[h]; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,6+(fin?0:1.5*Math.sin(tt*4)),0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText('C (mg/L)',gx+gw/2,gy+14,gw); c.textAlign='left'; c.fillText('E',gx-14,gy-gh+4);
  readout(c,[tx('h.'+h)+': '+fmt(r.C)+' mg/L',tx('c.E',{e:fmt(r.E[h]*100,0)})],560,8);
},
problems(p,r,ex){ fix(p); const h=hOf(ex);
  const cur={from:true,q:tx('q1',{h:tx('h.'+h),C:fmt(r.C),c:fmt(C50[h])}),steps:[`E = ${fmt(r.C)} ÷ (${fmt(r.C)} + ${fmt(C50[h])}) = ${fmt(r.E[h],3)}`,tx('s1b',{o:out(h,r)})],ans:tx('a1',{e:fmt(r.E[h]*100,0)})};
  const tg=pick([20,40,100,250,500]);
  const q2={q:tx('q2',{t:tg}),steps:[tx('s2a'),`V₁ = ${tg} × 1000 ÷ 10000 = ${fmt(tg/10)} mL`],ans:tx('a2',{v:fmt(tg/10)})};
  const c5=pick([10,20,50]), k=pick([1,3,4,9]), C=c5*k, E=k/(k+1)*100;
  const q3={q:tx('q3',{c:c5,C}),steps:['E = C ÷ (C + C₅₀)',`${C} ÷ (${C} + ${c5}) = ${fmt(E/100,2)}`],ans:tx('a3',{e:fmt(E,0)})};
  const u=pick(['ripen','seedless','root','dormant','fresh']), ah={ripen:'eth',seedless:'ga',root:'aux',dormant:'aba',fresh:'ck'}[u];
  const q4={q:tx('q4.'+u),steps:[tx('s4.'+u),tx('s4b')],ans:tx('h.'+ah)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach(n=>{ if(n.kind) return; const s=String(n.v), after=raw.slice(n.at+s.length,n.at+s.length+20).replace(/^\s+/,'');
    if(/^(mg|ppm|मि\.?ग्रा|మి\.?గ్రా|மி\.?கி|ಮಿ\.?ಗ್ರಾಂ)/.test(after)){ setP('C',n.v); n.kind='used'; return; }
    if(x.has(' '+after.slice(0,14)+' ',K.days||[])&&n.v<=14){ setP('d',n.v); n.kind='used'; } }); },
tests:[
  ["en","ripening bananas with ethylene (ethephon 500 mg/L), after 3 days","banana",{"C":500,"d":3}],
  ["en","seedless grapes sprayed with gibberellin 40 mg/L, berries after 14 days","grapes",{"C":40,"d":14}],
  ["en","rooting powder for cuttings: auxin dip 500 mg/L, roots after 10 days","cutting",{"C":500,"d":10}],
  ["en","seed dormancy: abscisic acid 50 mg/L keeps seeds from germinating for 7 days","seeds",{"C":50,"d":7}],
  ["es","maduración de plátanos con etileno 500 mg/L, 3 días","banana",{"C":500,"d":3}],
  ["es","uvas sin semillas con giberelina 40 mg/L, 14 días","grapes",{"C":40,"d":14}],
  ["hi","केले पकाना: एथिलीन 500 mg/L, 3 दिन","banana",{"C":500,"d":3}],
  ["hi","कलम में जड़ें: ऑक्सिन चूर्ण 500 mg/L, 10 दिन","cutting",{"C":500,"d":10}],
  ["te","విత్తనాల సుప్తావస్థ: అబ్సిసిక్ ఆమ్లం 50 mg/L, 7 రోజులు","seeds",{"C":50,"d":7}],
  ["te","విత్తనాలు లేని ద్రాక్ష: జిబ్బరెల్లిన్ 40 mg/L, 14 రోజులు","grapes",{"C":40,"d":14}],
  ["ta","வாழைப்பழம் பழுக்க எத்திலீன் 500 mg/L, 3 நாட்கள்","banana",{"C":500,"d":3}],
  ["ta","விதை உறக்கநிலை: அப்சிசிக் அமிலம் 50 mg/L, 7 நாட்கள்","seeds",{"C":50,"d":7}],
  ["kn","ಕತ್ತರಿಸಿದ ಕಾಂಡದಲ್ಲಿ ಬೇರು: ಆಕ್ಸಿನ್ 500 mg/L, 10 ದಿನ","cutting",{"C":500,"d":10}],
  ["kn","ಬೀಜರಹಿತ ದ್ರಾಕ್ಷಿ: ಜಿಬ್ಬರೆಲಿನ್ 40 mg/L, 14 ದಿನ","grapes",{"C":40,"d":14}]
],
i18n:{
 en:{
   "sw.unit":"mg/L (milligrams in each litre: how strong)","sw.day1":"1 day","sw.days":"{d} days","sw.q.banana":"At the market, green bananas sit in a ripening room with ethylene gas at {C} {u}. It is {days} later.","sw.q.grapes":"In a vineyard, grape bunches are sprayed with gibberellin at {C} {u}. It is {days} later.","sw.q.cutting":"At home, the cut end of a plant cutting is dipped in rooting powder (auxin) at {C} {u}. It is {days} later.","sw.q.seeds":"In a seed store, seeds are treated with abscisic acid (ABA) at {C} {u}. It is {days} later.","sw.idea":"<b>Plant hormones</b> are tiny amounts of chemical messengers that control growth. More hormone gives a bigger effect, but it levels off: after a point, adding more barely helps.","sw.e0":"With 0 mg/L there is no hormone at all, so the effect is <b>0 %</b>: the plant behaves like an untreated one.","sw.e":"Effect = {C} ÷ ({C} + {c}) ≈ <b>{E} %</b> of the biggest possible effect. ({c} mg/L is the strength that gives half the effect.)","sw.eth":"Ethylene ripens fruit. With it the bananas are fully ripe in {dr} days (8 without), so by day {d} they are <b>{rp} % ripe</b>.","sw.ga":"Gibberellin makes berries grow bigger: each berry is now about <b>{m} g</b> (untreated berries stay about 2 g).","sw.aux0":"Auxin helps roots grow, but roots take about 5 days to start, so there are <b>0 roots</b> yet (up to {nr} later).","sw.aux":"Auxin helps roots grow: the cutting has <b>{n} roots</b> now (up to {nr} later).","sw.aux1":"Auxin helps roots grow: the cutting has <b>{n} root</b> now (up to {nr} later).","sw.auxmax":"Auxin helps roots grow: the cutting has <b>{n} roots</b> now, the most it will grow.","sw.aux1max":"Auxin helps roots grow: the cutting has <b>{n} root</b> now, the most it will grow.","sw.aba0":"ABA keeps seeds asleep (dormant). On day {d} it is too early: even untreated seeds have not sprouted yet (<b>0 %</b>).","sw.aba":"ABA keeps seeds asleep (dormant): <b>{g} %</b> have sprouted, against {g0} % of untreated seeds.","sw.try":"Try it: drag the concentration slider from 0 to the top and watch the effect grow fast at first, then hardly at all.",
  "name":"Plant Growth Regulators (auxin, gibberellin, cytokinin, ethylene, ABA)",
  "fsub":"a typical dose–response curve: the effect E rises with the concentration C and levels off; C₅₀ is the concentration that gives half the maximum effect",
  "idea":"Plants control growth with tiny amounts of chemical messengers. Auxin makes roots on cuttings and bends shoots to light; gibberellin lengthens stems and enlarges fruit; cytokinin drives cell division and keeps leaves green; ethylene ripens fruit; abscisic acid (ABA) keeps seeds dormant and closes stomata in drought. Farmers use small, measured doses of them.",
  "p.C":"concentration (C)","p.d":"days after treatment",
  "ex.banana":"🍌 Ripening bananas at the market","ex.grapes":"🍇 Seedless grapes in a vineyard","ex.cutting":"🌱 Rooting powder for a cutting at home","ex.seeds":"💤 Dormant seeds in a seed store",
  "h.aux":"auxin","h.ga":"gibberellin","h.ck":"cytokinin","h.eth":"ethylene","h.aba":"abscisic acid (ABA)",
  "he.aux":"roots on cuttings, bending to light","he.ga":"longer stems, bigger fruit","he.ck":"cell division, green leaves","he.eth":"ripens fruit","he.aba":"dormancy, closes stomata",
  "v.h":"regulator used","v.c50":"C₅₀ (half effect)","v.E":"effect (of maximum)",
  "v.o.eth":"ripening","v.o.ga":"berry mass","v.o.aux":"roots per cutting","v.o.aba":"seeds germinated",
  "o.eth":"{rp} % ripe; ripe in {dr} days","o.ga":"{m} g per berry","o.aux":"{n} roots now (up to {f})","o.aba":"{g} % (untreated {g0} %)",
  "t1":"{h} at {C} mg/L gives {e} % of its maximum effect (half effect at {c} mg/L): {o}.",
  "t2.eth":"Ethylene is a gas made by ripening fruit itself. It switches on enzymes that turn starch into sugar, soften the fruit and change its colour; one ripe fruit can ripen the others.",
  "t2.ga":"Gibberellin makes cells elongate and divide. Sprayed on seedless grape bunches, it lengthens the stalks and makes the berries grow bigger.",
  "t2.aux":"Auxin made at the shoot tip moves down the stem; at the cut end of a cutting it starts new roots. Too much, however, harms the plant: some auxin-like chemicals are used as weedkillers.",
  "t2.aba":"Abscisic acid keeps seeds dormant until conditions are right and closes stomata during drought. Gibberellin works against it and breaks dormancy.",
  "t3.banana":"Traders ripen green bananas evenly in closed ripening rooms with a little ethylene gas; ethephon, a liquid that releases ethylene, is also used on fruit in a measured dose.",
  "t3.grapes":"Grape growers spray gibberellin on seedless varieties at flowering and fruit set, so bunches are looser and berries larger.",
  "t3.cutting":"Gardeners dip the cut end of a rose or hibiscus stem in rooting powder that contains a synthetic auxin, so roots form in about one to two weeks.",
  "t3.seeds":"Many fresh seeds will not sprout even with water because of ABA; cold, light or washing lowers it, and gibberellin breaks dormancy. This stops seeds sprouting on the parent plant.",
  "t4":"Ask: why do one or two ripe bananas in a bag make the others ripen faster? Which regulator would you use to make a cutting root, and which to keep stored potatoes from sprouting?",
  "c.set.banana":"Market: ripening room","c.set.grapes":"Vineyard: spraying","c.set.cutting":"Home: cutting in a pot","c.set.seeds":"Seed store",
  "c.day":"day {d}","c.ripe":"ripeness: {x} %","c.dr":"fully ripe in {x} days","c.ctrl":"untreated","c.berry":"bigger berries","c.roots":"treated: {n} roots","c.dip":"cut end dipped",
  "c.germ":"seeds germinated","c.ga":"gibberellin breaks dormancy","c.E":"effect E = {e} %",
  "q1":"On the board: {h} at C = {C} mg/L, with C₅₀ = {c} mg/L. What fraction of the maximum effect does it give?",
  "s1b":"On the board this means: {o}",
  "a1":"E ≈ {e} % of the maximum",
  "q2":"A rooting solution is sold at 10000 mg/L. How many mL of it must be mixed into 1 L of water to get {t} mg/L?",
  "s2a":"C₁V₁ = C₂V₂, so V₁ = C₂ × V₂ ÷ C₁",
  "a2":"{v} mL in 1 L",
  "q3":"For a regulator, C₅₀ = {c} mg/L. What percentage of the maximum effect does a dose of {C} mg/L give?",
  "a3":"{e} %",
  "q4.ripen":"Which regulator, a gas, is used in ripening rooms to ripen mangoes and bananas evenly?",
  "q4.seedless":"Which regulator is sprayed on seedless grape bunches to make the berries bigger?",
  "q4.root":"Which regulator is in rooting powder for stem cuttings?",
  "q4.dormant":"Which regulator keeps seeds dormant and closes stomata in a drought?",
  "q4.fresh":"Which regulator delays the yellowing of cut leafy vegetables and is used with auxin in plant tissue culture?",
  "s4.ripen":"It is made by ripening fruit and triggers softening, sweetening and colour change",
  "s4.seedless":"It makes cells elongate and divide, so the stalks and berries grow",
  "s4.root":"It starts root formation at the cut end of a stem",
  "s4.dormant":"It is the stress hormone; gibberellin works against it",
  "s4.fresh":"It drives cell division and keeps leaves green longer",
  "s4b":"So the regulator is:"
 },
 es:{
   "sw.unit":"mg/L (miligramos en cada litro: qué tan concentrado)","sw.day1":"1 día","sw.days":"{d} días","sw.q.banana":"En el mercado, unos plátanos verdes están en una cámara de maduración con gas etileno a {C} {u}. Han pasado {days}.","sw.q.grapes":"En un viñedo, los racimos de uva se rocían con giberelina a {C} {u}. Han pasado {days}.","sw.q.cutting":"En casa, el extremo cortado de un esqueje se moja en polvo enraizante (auxina) a {C} {u}. Han pasado {days}.","sw.q.seeds":"En un almacén de semillas, las semillas se tratan con ácido abscísico (ABA) a {C} {u}. Han pasado {days}.","sw.idea":"Las <b>hormonas vegetales</b> son cantidades diminutas de mensajeros químicos que controlan el crecimiento. Más hormona da más efecto, pero se estabiliza: a partir de cierto punto, añadir más apenas ayuda.","sw.e0":"Con 0 mg/L no hay nada de hormona, así que el efecto es <b>0 %</b>: la planta se comporta como una sin tratar.","sw.e":"Efecto = {C} ÷ ({C} + {c}) ≈ <b>{E} %</b> del mayor efecto posible. ({c} mg/L es la concentración que da la mitad del efecto.)","sw.eth":"El etileno madura la fruta. Con él los plátanos maduran del todo en {dr} días (8 sin él), así que el día {d} están <b>{rp} % maduros</b>.","sw.ga":"La giberelina hace que las uvas crezcan más: cada uva pesa ahora unos <b>{m} g</b> (las uvas sin tratar se quedan en unos 2 g).","sw.aux0":"La auxina ayuda a que crezcan raíces, pero las raíces tardan unos 5 días en empezar, así que todavía hay <b>0 raíces</b> (hasta {nr} más adelante).","sw.aux":"La auxina ayuda a que crezcan raíces: el esqueje tiene ahora <b>{n} raíces</b> (hasta {nr} más adelante).","sw.aux1":"La auxina ayuda a que crezcan raíces: el esqueje tiene ahora <b>{n} raíz</b> (hasta {nr} más adelante).","sw.auxmax":"La auxina ayuda a que crezcan raíces: el esqueje tiene ahora <b>{n} raíces</b>, lo máximo que tendrá.","sw.aux1max":"La auxina ayuda a que crezcan raíces: el esqueje tiene ahora <b>{n} raíz</b>, lo máximo que tendrá.","sw.aba0":"El ABA mantiene dormidas las semillas (latencia). El día {d} es demasiado pronto: ni las semillas sin tratar han brotado aún (<b>0 %</b>).","sw.aba":"El ABA mantiene dormidas las semillas (latencia): ha brotado el <b>{g} %</b>, frente al {g0} % de las semillas sin tratar.","sw.try":"Pruébalo: lleva el control de concentración de 0 hasta arriba y mira cómo el efecto crece rápido al principio y luego casi nada.",
  "name":"Reguladores del crecimiento vegetal (auxina, giberelina, citoquinina, etileno, ABA)",
  "fsub":"una curva dosis–respuesta típica: el efecto E sube con la concentración C y se estabiliza; C₅₀ es la concentración que da la mitad del efecto máximo",
  "idea":"Las plantas controlan su crecimiento con cantidades mínimas de mensajeros químicos. La auxina forma raíces en los esquejes y curva los tallos hacia la luz; la giberelina alarga los tallos y agranda el fruto; la citoquinina impulsa la división celular y mantiene verdes las hojas; el etileno madura la fruta; el ácido abscísico (ABA) mantiene las semillas latentes y cierra los estomas en la sequía. Los agricultores usan dosis pequeñas y medidas.",
  "p.C":"concentración (C)","p.d":"días tras el tratamiento",
  "ex.banana":"🍌 Plátanos madurando en el mercado","ex.grapes":"🍇 Uvas sin semillas en un viñedo","ex.cutting":"🌱 Hormona de enraizamiento para un esqueje en casa","ex.seeds":"💤 Semillas latentes en un almacén",
  "h.aux":"auxina","h.ga":"giberelina","h.ck":"citoquinina","h.eth":"etileno","h.aba":"ácido abscísico (ABA)",
  "he.aux":"raíces en esquejes, curvatura a la luz","he.ga":"tallos más largos, fruto mayor","he.ck":"división celular, hojas verdes","he.eth":"madura la fruta","he.aba":"latencia, cierra estomas",
  "v.h":"regulador usado","v.c50":"C₅₀ (mitad del efecto)","v.E":"efecto (del máximo)",
  "v.o.eth":"maduración","v.o.ga":"masa de cada uva","v.o.aux":"raíces por esqueje","v.o.aba":"semillas germinadas",
  "o.eth":"{rp} % madura; madura en {dr} días","o.ga":"{m} g por uva","o.aux":"{n} raíces ahora (hasta {f})","o.aba":"{g} % (sin tratar {g0} %)",
  "t1":"El/la {h} a {C} mg/L da el {e} % de su efecto máximo (mitad del efecto a {c} mg/L): {o}.",
  "t2.eth":"El etileno es un gas que produce la propia fruta al madurar. Activa enzimas que convierten el almidón en azúcar, ablandan la fruta y cambian su color; una fruta madura hace madurar a las demás.",
  "t2.ga":"La giberelina hace que las células se alarguen y dividan. Rociada sobre racimos de uva sin semillas, alarga los tallos y agranda las uvas.",
  "t2.aux":"La auxina que se forma en el ápice baja por el tallo; en el extremo cortado de un esqueje inicia raíces nuevas. En exceso daña la planta: algunas sustancias parecidas a la auxina se usan como herbicidas.",
  "t2.aba":"El ácido abscísico mantiene las semillas latentes hasta que las condiciones son buenas y cierra los estomas en la sequía. La giberelina actúa en su contra y rompe la latencia.",
  "t3.banana":"Los comerciantes maduran los plátanos verdes de forma pareja en cámaras cerradas con un poco de gas etileno; también se usa el etefón, un líquido que libera etileno, en dosis medidas.",
  "t3.grapes":"Los viticultores rocían giberelina en variedades sin semillas en la floración y el cuajado, para que los racimos queden más sueltos y las uvas sean más grandes.",
  "t3.cutting":"Los jardineros mojan el extremo cortado de un tallo de rosa o de hibisco en polvo enraizante con una auxina sintética; las raíces salen en una o dos semanas.",
  "t3.seeds":"Muchas semillas frescas no germinan ni con agua por el ABA; el frío, la luz o el lavado lo reducen, y la giberelina rompe la latencia. Así las semillas no brotan en la planta madre.",
  "t4":"Pregunta: ¿por qué uno o dos plátanos maduros en una bolsa hacen madurar antes a los demás? ¿Qué regulador usarías para enraizar un esqueje y cuál para que las papas almacenadas no broten?",
  "c.set.banana":"Mercado: cámara de maduración","c.set.grapes":"Viñedo: pulverización","c.set.cutting":"Casa: esqueje en maceta","c.set.seeds":"Almacén de semillas",
  "c.day":"día {d}","c.ripe":"madurez: {x} %","c.dr":"madura del todo en {x} días","c.ctrl":"sin tratar","c.berry":"uvas más grandes","c.roots":"tratado: {n} raíces","c.dip":"extremo cortado mojado",
  "c.germ":"semillas germinadas","c.ga":"la giberelina rompe la latencia","c.E":"efecto E = {e} %",
  "q1":"En la pizarra: {h} a C = {C} mg/L, con C₅₀ = {c} mg/L. ¿Qué fracción del efecto máximo da?",
  "s1b":"En la pizarra significa: {o}",
  "a1":"E ≈ {e} % del máximo",
  "q2":"Una solución enraizante se vende a 10000 mg/L. ¿Cuántos mL hay que mezclar en 1 L de agua para obtener {t} mg/L?",
  "s2a":"C₁V₁ = C₂V₂, así que V₁ = C₂ × V₂ ÷ C₁",
  "a2":"{v} mL en 1 L",
  "q3":"Para un regulador, C₅₀ = {c} mg/L. ¿Qué porcentaje del efecto máximo da una dosis de {C} mg/L?",
  "a3":"{e} %",
  "q4.ripen":"¿Qué regulador, que es un gas, se usa en cámaras de maduración para madurar mangos y plátanos de forma pareja?",
  "q4.seedless":"¿Qué regulador se rocía sobre racimos de uva sin semillas para agrandar las uvas?",
  "q4.root":"¿Qué regulador lleva el polvo enraizante para esquejes?",
  "q4.dormant":"¿Qué regulador mantiene las semillas latentes y cierra los estomas en una sequía?",
  "q4.fresh":"¿Qué regulador retrasa el amarilleo de las verduras de hoja cortadas y se usa con la auxina en el cultivo de tejidos?",
  "s4.ripen":"Lo produce la fruta al madurar y desencadena el ablandamiento, el dulzor y el cambio de color",
  "s4.seedless":"Hace que las células se alarguen y dividan, así crecen los tallos y las uvas",
  "s4.root":"Inicia la formación de raíces en el extremo cortado del tallo",
  "s4.dormant":"Es la hormona del estrés; la giberelina actúa en su contra",
  "s4.fresh":"Impulsa la división celular y mantiene las hojas verdes más tiempo",
  "s4b":"Así que el regulador es:"
 },
 hi:{
   "sw.unit":"mg/L (हर लीटर में मिलीग्राम: कितना तेज़)","sw.day1":"1 दिन","sw.days":"{d} दिन","sw.q.banana":"बाज़ार में हरे केले एक पकाने वाले कमरे में {C} {u} एथिलीन गैस के साथ रखे हैं। अब {days} बाद।","sw.q.grapes":"एक अंगूर के बाग़ में अंगूर के गुच्छों पर {C} {u} जिबरेलिन छिड़का जाता है। अब {days} बाद।","sw.q.cutting":"घर पर पौधे की कलम के कटे सिरे को {C} {u} जड़ वाले पाउडर (ऑक्सिन) में डुबोया जाता है। अब {days} बाद।","sw.q.seeds":"एक बीज भंडार में बीजों को {C} {u} एब्सिसिक अम्ल से उपचारित किया जाता है। अब {days} बाद।","sw.idea":"<b>पादप हॉर्मोन</b> रासायनिक संदेशवाहकों की बहुत थोड़ी मात्राएँ हैं जो वृद्धि नियंत्रित करती हैं। अधिक हॉर्मोन बड़ा प्रभाव देता है, पर प्रभाव ठहर जाता है: एक बिंदु के बाद और डालने से मुश्किल से फ़ायदा होता है।","sw.e0":"0 mg/L पर कोई हॉर्मोन नहीं, इसलिए प्रभाव <b>0 %</b> है: पौधा बिना उपचार वाले पौधे जैसा व्यवहार करता है।","sw.e":"प्रभाव = {C} ÷ ({C} + {c}) ≈ सबसे बड़े संभव प्रभाव का <b>{E} %</b>। ({c} mg/L वह तीव्रता है जो आधा प्रभाव देती है।)","sw.eth":"एथिलीन फल पकाती है। इसके साथ केले {dr} दिन में पूरे पकते हैं (बिना इसके 8), इसलिए दिन {d} तक वे <b>{rp} % पके</b> हैं।","sw.ga":"जिबरेलिन अंगूर के दानों को बड़ा करता है: अब हर दाना लगभग <b>{m} g</b> है (बिना उपचार वाले दाने लगभग 2 g रहते हैं)।","sw.aux0":"ऑक्सिन जड़ें बढ़ाने में मदद करता है, पर जड़ें शुरू होने में लगभग 5 दिन लगते हैं, इसलिए अभी <b>0 जड़ें</b> हैं (बाद में {nr} तक)।","sw.aux":"ऑक्सिन जड़ें बढ़ाने में मदद करता है: अभी कलम पर <b>{n} जड़ें</b> हैं (बाद में {nr} तक)।","sw.aux1":"ऑक्सिन जड़ें बढ़ाने में मदद करता है: अभी कलम पर <b>{n} जड़</b> है (बाद में {nr} तक)।","sw.auxmax":"ऑक्सिन जड़ें बढ़ाने में मदद करता है: अभी कलम पर <b>{n} जड़ें</b> हैं, जितनी अधिकतम उगेंगी।","sw.aux1max":"ऑक्सिन जड़ें बढ़ाने में मदद करता है: अभी कलम पर <b>{n} जड़</b> है, जितनी अधिकतम उगेगी।","sw.aba0":"एब्सिसिक अम्ल बीजों को सुलाए (प्रसुप्त) रखता है। दिन {d} पर अभी बहुत जल्दी है: बिना उपचार वाले बीज भी अभी नहीं अंकुरित हुए (<b>0 %</b>)।","sw.aba":"एब्सिसिक अम्ल बीजों को सुलाए (प्रसुप्त) रखता है: <b>{g} %</b> अंकुरित हुए, जबकि बिना उपचार वाले {g0} %।","sw.try":"करके देखिए: सांद्रता स्लाइडर को 0 से ऊपर तक खिसकाइए और प्रभाव को पहले तेज़ी से, फिर लगभग नहीं बढ़ते देखिए।",
  "name":"पादप वृद्धि नियामक (ऑक्सिन, जिबरेलिन, साइटोकाइनिन, एथिलीन, एब्सिसिक अम्ल)",
  "fsub":"एक सामान्य मात्रा–प्रतिक्रिया वक्र: प्रभाव E सांद्रता C के साथ बढ़ता है और फिर स्थिर हो जाता है; C₅₀ वह सांद्रता है जो अधिकतम का आधा प्रभाव देती है",
  "idea":"पौधे बहुत कम मात्रा वाले रासायनिक संदेशवाहकों से अपनी वृद्धि नियंत्रित करते हैं। ऑक्सिन कलम में जड़ें बनाता है और तने को प्रकाश की ओर मोड़ता है; जिबरेलिन तना लंबा और फल बड़ा करता है; साइटोकाइनिन कोशिका विभाजन बढ़ाता है और पत्तियाँ हरी रखता है; एथिलीन फल पकाता है; एब्सिसिक अम्ल बीजों को प्रसुप्त रखता है और सूखे में रंध्र बंद करता है। किसान इनकी छोटी, नपी-तुली मात्रा उपयोग करते हैं।",
  "p.C":"सांद्रता (C)","p.d":"उपचार के बाद दिन",
  "ex.banana":"🍌 बाज़ार में पकते केले","ex.grapes":"🍇 अंगूर के बाग़ में बीजरहित अंगूर","ex.cutting":"🌱 घर पर कलम के लिए जड़ चूर्ण","ex.seeds":"💤 बीज भंडार में प्रसुप्त बीज",
  "h.aux":"ऑक्सिन","h.ga":"जिबरेलिन","h.ck":"साइटोकाइनिन","h.eth":"एथिलीन","h.aba":"एब्सिसिक अम्ल",
  "he.aux":"कलम में जड़ें, प्रकाश की ओर मुड़ना","he.ga":"लंबे तने, बड़े फल","he.ck":"कोशिका विभाजन, हरी पत्तियाँ","he.eth":"फल पकाता है","he.aba":"प्रसुप्ति, रंध्र बंद",
  "v.h":"प्रयुक्त नियामक","v.c50":"C₅₀ (आधा प्रभाव)","v.E":"प्रभाव (अधिकतम का)",
  "v.o.eth":"पकना","v.o.ga":"एक अंगूर का द्रव्यमान","v.o.aux":"प्रति कलम जड़ें","v.o.aba":"अंकुरित बीज",
  "o.eth":"{rp} % पका; {dr} दिन में पूरा पका","o.ga":"प्रति अंगूर {m} g","o.aux":"अभी {n} जड़ें ({f} तक)","o.aba":"{g} % (बिना उपचार {g0} %)",
  "t1":"{C} mg/L पर {h} अपने अधिकतम प्रभाव का {e} % देता है ({c} mg/L पर आधा प्रभाव): {o}।",
  "t2.eth":"एथिलीन एक गैस है जो पकता फल ख़ुद बनाता है। यह ऐसे एंज़ाइम चालू करता है जो मंड को शर्करा में बदलते हैं, फल को नरम करते हैं और रंग बदलते हैं; एक पका फल बाकी को भी पका देता है।",
  "t2.ga":"जिबरेलिन कोशिकाओं को लंबा और विभाजित करता है। बीजरहित अंगूर के गुच्छों पर छिड़कने से डंठल लंबे और अंगूर बड़े होते हैं।",
  "t2.aux":"तने के शीर्ष पर बना ऑक्सिन नीचे की ओर जाता है; कलम के कटे सिरे पर यह नई जड़ें शुरू करता है। पर अधिक मात्रा पौधे को हानि पहुँचाती है: ऑक्सिन जैसे कुछ रसायन खरपतवारनाशी के रूप में उपयोग होते हैं।",
  "t2.aba":"एब्सिसिक अम्ल बीजों को अनुकूल परिस्थिति आने तक प्रसुप्त रखता है और सूखे में रंध्र बंद करता है। जिबरेलिन इसके विपरीत काम करके प्रसुप्ति तोड़ता है।",
  "t3.banana":"व्यापारी हरे केलों को बंद पकाने वाले कक्षों में थोड़ी एथिलीन गैस से समान रूप से पकाते हैं; एथिलीन छोड़ने वाला द्रव एथेफ़ॉन भी नपी मात्रा में उपयोग होता है।",
  "t3.grapes":"अंगूर उत्पादक बीजरहित किस्मों पर फूल आने और फल बनने के समय जिबरेलिन छिड़कते हैं, ताकि गुच्छे खुले और अंगूर बड़े हों।",
  "t3.cutting":"माली गुलाब या गुड़हल की कलम का कटा सिरा कृत्रिम ऑक्सिन वाले जड़ चूर्ण में डुबोते हैं; एक-दो सप्ताह में जड़ें निकल आती हैं।",
  "t3.seeds":"कई ताज़े बीज एब्सिसिक अम्ल के कारण पानी मिलने पर भी नहीं उगते; ठंड, प्रकाश या धुलाई इसे घटाते हैं और जिबरेलिन प्रसुप्ति तोड़ता है। इससे बीज मातृ पौधे पर ही नहीं उगते।",
  "t4":"पूछिए: थैले में एक-दो पके केले बाकी को जल्दी क्यों पका देते हैं? कलम में जड़ें लाने के लिए आप कौन सा नियामक लेंगे, और रखे आलुओं को अंकुरित होने से रोकने के लिए कौन सा?",
  "c.set.banana":"बाज़ार: पकाने का कक्ष","c.set.grapes":"अंगूर का बाग़: छिड़काव","c.set.cutting":"घर: गमले में कलम","c.set.seeds":"बीज भंडार",
  "c.day":"दिन {d}","c.ripe":"पकना: {x} %","c.dr":"{x} दिन में पूरा पका","c.ctrl":"बिना उपचार","c.berry":"बड़े अंगूर","c.roots":"उपचारित: {n} जड़ें","c.dip":"कटा सिरा डुबोया",
  "c.germ":"अंकुरित बीज","c.ga":"जिबरेलिन प्रसुप्ति तोड़ता है","c.E":"प्रभाव E = {e} %",
  "q1":"बोर्ड पर: C = {C} mg/L पर {h}, C₅₀ = {c} mg/L। यह अधिकतम प्रभाव का कितना भाग देता है?",
  "s1b":"बोर्ड पर इसका अर्थ: {o}",
  "a1":"E ≈ अधिकतम का {e} %",
  "q2":"एक जड़ घोल 10000 mg/L का बिकता है। {t} mg/L पाने के लिए 1 L पानी में इसके कितने mL मिलाने होंगे?",
  "s2a":"C₁V₁ = C₂V₂, इसलिए V₁ = C₂ × V₂ ÷ C₁",
  "a2":"1 L में {v} mL",
  "q3":"एक नियामक के लिए C₅₀ = {c} mg/L है। {C} mg/L की मात्रा अधिकतम प्रभाव का कितना प्रतिशत देगी?",
  "a3":"{e} %",
  "q4.ripen":"आम और केले समान रूप से पकाने के लिए पकाने वाले कक्षों में कौन सा गैसीय नियामक उपयोग होता है?",
  "q4.seedless":"बीजरहित अंगूर के गुच्छों पर अंगूर बड़े करने के लिए कौन सा नियामक छिड़का जाता है?",
  "q4.root":"तने की कलमों के जड़ चूर्ण में कौन सा नियामक होता है?",
  "q4.dormant":"कौन सा नियामक बीजों को प्रसुप्त रखता है और सूखे में रंध्र बंद करता है?",
  "q4.fresh":"कौन सा नियामक कटी पत्तेदार सब्ज़ियों का पीलापन देर से लाता है और ऊतक संवर्धन में ऑक्सिन के साथ उपयोग होता है?",
  "s4.ripen":"इसे पकता फल बनाता है और यह नरमी, मिठास और रंग परिवर्तन शुरू करता है",
  "s4.seedless":"यह कोशिकाओं को लंबा और विभाजित करता है, जिससे डंठल और अंगूर बढ़ते हैं",
  "s4.root":"यह तने के कटे सिरे पर जड़ बनना शुरू करता है",
  "s4.dormant":"यह तनाव हॉर्मोन है; जिबरेलिन इसके विपरीत काम करता है",
  "s4.fresh":"यह कोशिका विभाजन बढ़ाता है और पत्तियों को देर तक हरा रखता है",
  "s4b":"इसलिए नियामक है:"
 },
 te:{
   "sw.unit":"mg/L (ప్రతి లీటరులో మిల్లీగ్రాములు: ఎంత గాఢం)","sw.day1":"1 రోజు","sw.days":"{d} రోజులు","sw.q.banana":"సంతలో పచ్చి అరటిపండ్లు {C} {u} ఇథిలీన్ వాయువు ఉన్న మాగబెట్టే గదిలో ఉన్నాయి. ఇప్పటికి {days} అయింది.","sw.q.grapes":"ఒక ద్రాక్ష తోటలో ద్రాక్ష గుత్తులపై {C} {u} జిబ్బరెల్లిన్ పిచికారీ చేస్తారు. ఇప్పటికి {days} అయింది.","sw.q.cutting":"ఇంట్లో మొక్క కొమ్మ కత్తిరించిన చివరను {C} {u} వేరు పొడి (ఆక్సిన్) లో ముంచుతారు. ఇప్పటికి {days} అయింది.","sw.q.seeds":"ఒక విత్తన దుకాణంలో విత్తనాలను {C} {u} అబ్సిసిక్ ఆమ్లంతో శుద్ధి చేస్తారు. ఇప్పటికి {days} అయింది.","sw.idea":"<b>మొక్కల హార్మోన్లు</b> పెరుగుదలను నియంత్రించే రసాయన సందేశవాహకాల చిన్న మొత్తాలు. ఎక్కువ హార్మోన్ పెద్ద ప్రభావం ఇస్తుంది, కానీ అది స్థిరపడుతుంది: ఒక స్థాయి తర్వాత ఇంకా కలిపినా దాదాపు లాభం లేదు.","sw.e0":"0 mg/L వద్ద హార్మోన్ అసలే లేదు, కాబట్టి ప్రభావం <b>0 %</b>: మొక్క శుద్ధి చేయని మొక్కలాగే ప్రవర్తిస్తుంది.","sw.e":"ప్రభావం = {C} ÷ ({C} + {c}) ≈ సాధ్యమైన అతి పెద్ద ప్రభావంలో <b>{E} %</b>. ({c} mg/L సగం ప్రభావం ఇచ్చే గాఢత.)","sw.eth":"ఇథిలీన్ పండ్లను మాగబెడుతుంది. దానితో అరటిపండ్లు {dr} రోజుల్లో పూర్తిగా పండుతాయి (అది లేకుండా 8), కాబట్టి {d} వ రోజుకు అవి <b>{rp} % పండాయి</b>.","sw.ga":"జిబ్బరెల్లిన్ ద్రాక్ష పండ్లను పెద్దవి చేస్తుంది: ఇప్పుడు ప్రతి పండు సుమారు <b>{m} g</b> (శుద్ధి చేయనివి సుమారు 2 g).","sw.aux0":"ఆక్సిన్ వేర్లు పెరగడానికి సహాయపడుతుంది, కానీ వేర్లు మొదలవడానికి సుమారు 5 రోజులు పడుతుంది, కాబట్టి ఇంకా <b>0 వేర్లు</b> (తర్వాత {nr} వరకు).","sw.aux":"ఆక్సిన్ వేర్లు పెరగడానికి సహాయపడుతుంది: ఇప్పుడు కొమ్మకు <b>వేర్లు {n}</b> (తర్వాత {nr} వరకు).","sw.aux1":"ఆక్సిన్ వేర్లు పెరగడానికి సహాయపడుతుంది: ఇప్పుడు కొమ్మకు <b>వేరు {n}</b> (తర్వాత {nr} వరకు).","sw.auxmax":"ఆక్సిన్ వేర్లు పెరగడానికి సహాయపడుతుంది: ఇప్పుడు కొమ్మకు <b>వేర్లు {n}</b>, ఇదే గరిష్ఠం.","sw.aux1max":"ఆక్సిన్ వేర్లు పెరగడానికి సహాయపడుతుంది: ఇప్పుడు కొమ్మకు <b>వేరు {n}</b>, ఇదే గరిష్ఠం.","sw.aba0":"అబ్సిసిక్ ఆమ్లం విత్తనాలను నిద్రలో (సుప్తావస్థలో) ఉంచుతుంది. {d} వ రోజు ఇంకా చాలా తొందర: శుద్ధి చేయని విత్తనాలు కూడా ఇంకా మొలకెత్తలేదు (<b>0 %</b>).","sw.aba":"అబ్సిసిక్ ఆమ్లం విత్తనాలను నిద్రలో (సుప్తావస్థలో) ఉంచుతుంది: <b>{g} %</b> మొలకెత్తాయి, శుద్ధి చేయనివి {g0} %.","sw.try":"ప్రయత్నించండి: గాఢత స్లైడర్‌ను 0 నుండి పై వరకు జరిపి, ప్రభావం మొదట వేగంగా, తర్వాత దాదాపు పెరగకపోవడం చూడండి.",
  "name":"మొక్కల పెరుగుదల నియంత్రకాలు (ఆక్సిన్, జిబ్బరెల్లిన్, సైటోకైనిన్, ఇథిలీన్, అబ్సిసిక్ ఆమ్లం)",
  "fsub":"సాధారణ మోతాదు–ప్రతిస్పందన వక్రం: ప్రభావం E గాఢత C తో పెరిగి తర్వాత స్థిరమవుతుంది; గరిష్ఠ ప్రభావంలో సగం ఇచ్చే గాఢతే C₅₀",
  "idea":"మొక్కలు అతి తక్కువ పరిమాణంలోని రసాయన సందేశవాహకాలతో పెరుగుదలను నియంత్రిస్తాయి. ఆక్సిన్ కొమ్మ కత్తిరింపులకు వేర్లు తెస్తుంది, కాండాన్ని కాంతి వైపు వంచుతుంది; జిబ్బరెల్లిన్ కాండాన్ని పొడవుగా, పండును పెద్దగా చేస్తుంది; సైటోకైనిన్ కణ విభజనను పెంచి ఆకులను పచ్చగా ఉంచుతుంది; ఇథిలీన్ పండ్లను పండిస్తుంది; అబ్సిసిక్ ఆమ్లం విత్తనాలను సుప్తావస్థలో ఉంచి కరువులో పత్రరంధ్రాలను మూస్తుంది. రైతులు వీటిని చిన్న, కొలిచిన మోతాదుల్లో వాడతారు.",
  "p.C":"గాఢత (C)","p.d":"చికిత్స తర్వాత రోజులు",
  "ex.banana":"🍌 మార్కెట్‌లో పండుతున్న అరటిపండ్లు","ex.grapes":"🍇 ద్రాక్ష తోటలో విత్తనాలు లేని ద్రాక్ష","ex.cutting":"🌱 ఇంట్లో కొమ్మకు వేరు పొడి","ex.seeds":"💤 విత్తన గిడ్డంగిలో సుప్త విత్తనాలు",
  "h.aux":"ఆక్సిన్","h.ga":"జిబ్బరెల్లిన్","h.ck":"సైటోకైనిన్","h.eth":"ఇథిలీన్","h.aba":"అబ్సిసిక్ ఆమ్లం",
  "he.aux":"కొమ్మలకు వేర్లు, కాంతి వైపు వంగడం","he.ga":"పొడవైన కాండం, పెద్ద పండు","he.ck":"కణ విభజన, పచ్చని ఆకులు","he.eth":"పండ్లను పండిస్తుంది","he.aba":"సుప్తావస్థ, పత్రరంధ్రాలు మూత",
  "v.h":"వాడిన నియంత్రకం","v.c50":"C₅₀ (సగం ప్రభావం)","v.E":"ప్రభావం (గరిష్ఠంలో)",
  "v.o.eth":"పండడం","v.o.ga":"ఒక ద్రాక్ష ద్రవ్యరాశి","v.o.aux":"ఒక కొమ్మకు వేర్లు","v.o.aba":"మొలకెత్తిన విత్తనాలు",
  "o.eth":"{rp} % పండింది; {dr} రోజుల్లో పూర్తిగా","o.ga":"ఒక ద్రాక్షకు {m} g","o.aux":"ఇప్పుడు {n} వేర్లు ({f} వరకు)","o.aba":"{g} % (చికిత్స లేకుండా {g0} %)",
  "t1":"{C} mg/L వద్ద {h} తన గరిష్ఠ ప్రభావంలో {e} % ఇస్తుంది ({c} mg/L వద్ద సగం ప్రభావం): {o}.",
  "t2.eth":"ఇథిలీన్ పండుతున్న పండే తయారుచేసే వాయువు. ఇది పిండిపదార్థాన్ని చక్కెరగా మార్చే, పండును మెత్తబరిచే, రంగు మార్చే ఎంజైములను ప్రారంభిస్తుంది; ఒక పండిన పండు మిగతావాటినీ పండిస్తుంది.",
  "t2.ga":"జిబ్బరెల్లిన్ కణాలను పొడవుగా చేసి విభజింపజేస్తుంది. విత్తనాలు లేని ద్రాక్ష గుత్తులపై పిచికారీ చేస్తే కాడలు పొడవై ద్రాక్షలు పెద్దవవుతాయి.",
  "t2.aux":"కాండం కొనలో తయారైన ఆక్సిన్ కిందికి ప్రయాణిస్తుంది; కొమ్మ కత్తిరించిన చివర కొత్త వేర్లను ప్రారంభిస్తుంది. కానీ ఎక్కువైతే మొక్కకు హాని: ఆక్సిన్ లాంటి కొన్ని రసాయనాలను కలుపు నాశనులుగా వాడతారు.",
  "t2.aba":"అబ్సిసిక్ ఆమ్లం అనుకూల పరిస్థితులు వచ్చేవరకు విత్తనాలను సుప్తావస్థలో ఉంచుతుంది, కరువులో పత్రరంధ్రాలను మూస్తుంది. జిబ్బరెల్లిన్ దీనికి వ్యతిరేకంగా పనిచేసి సుప్తావస్థను ఛేదిస్తుంది.",
  "t3.banana":"వ్యాపారులు పచ్చి అరటిపండ్లను మూసిన పండించే గదుల్లో కొద్దిగా ఇథిలీన్ వాయువుతో సమానంగా పండిస్తారు; ఇథిలీన్‌ను విడుదల చేసే ద్రవం ఎథెఫాన్‌ను కూడా కొలిచిన మోతాదులో వాడతారు.",
  "t3.grapes":"ద్రాక్ష రైతులు విత్తనాలు లేని రకాలపై పూత, పిందె దశల్లో జిబ్బరెల్లిన్ పిచికారీ చేస్తారు; గుత్తులు వదులుగా, ద్రాక్షలు పెద్దగా వస్తాయి.",
  "t3.cutting":"తోటమాలులు గులాబీ లేదా మందార కొమ్మ కత్తిరించిన చివరను కృత్రిమ ఆక్సిన్ ఉన్న వేరు పొడిలో ముంచుతారు; ఒకటి రెండు వారాల్లో వేర్లు వస్తాయి.",
  "t3.seeds":"చాలా తాజా విత్తనాలు అబ్సిసిక్ ఆమ్లం వల్ల నీరు ఉన్నా మొలకెత్తవు; చలి, కాంతి లేదా కడగడం దాన్ని తగ్గిస్తాయి, జిబ్బరెల్లిన్ సుప్తావస్థను ఛేదిస్తుంది. దీనివల్ల విత్తనాలు తల్లి మొక్కపైనే మొలకెత్తవు.",
  "t4":"అడగండి: సంచిలో ఒకటి రెండు పండిన అరటిపండ్లు మిగతావాటిని ఎందుకు త్వరగా పండిస్తాయి? కొమ్మకు వేర్లు తేవడానికి ఏ నియంత్రకం, నిల్వ బంగాళాదుంపలు మొలకెత్తకుండా ఏది వాడతారు?",
  "c.set.banana":"మార్కెట్: పండించే గది","c.set.grapes":"ద్రాక్ష తోట: పిచికారీ","c.set.cutting":"ఇల్లు: కుండీలో కొమ్మ","c.set.seeds":"విత్తన గిడ్డంగి",
  "c.day":"{d}వ రోజు","c.ripe":"పక్వత: {x} %","c.dr":"{x} రోజుల్లో పూర్తిగా పండుతుంది","c.ctrl":"చికిత్స లేనిది","c.berry":"పెద్ద ద్రాక్షలు","c.roots":"చికిత్స చేసినది: {n} వేర్లు","c.dip":"కత్తిరించిన చివర ముంచారు",
  "c.germ":"మొలకెత్తిన విత్తనాలు","c.ga":"జిబ్బరెల్లిన్ సుప్తావస్థను ఛేదిస్తుంది","c.E":"ప్రభావం E = {e} %",
  "q1":"బోర్డుపై: C = {C} mg/L వద్ద {h}, C₅₀ = {c} mg/L. ఇది గరిష్ఠ ప్రభావంలో ఎంత భాగం ఇస్తుంది?",
  "s1b":"బోర్డుపై దీని అర్థం: {o}",
  "a1":"E ≈ గరిష్ఠంలో {e} %",
  "q2":"ఒక వేరు ద్రావణం 10000 mg/L గాఢతతో అమ్ముతారు. {t} mg/L పొందడానికి 1 L నీటిలో దాన్ని ఎన్ని mL కలపాలి?",
  "s2a":"C₁V₁ = C₂V₂, కాబట్టి V₁ = C₂ × V₂ ÷ C₁",
  "a2":"1 L లో {v} mL",
  "q3":"ఒక నియంత్రకానికి C₅₀ = {c} mg/L. {C} mg/L మోతాదు గరిష్ఠ ప్రభావంలో ఎంత శాతం ఇస్తుంది?",
  "a3":"{e} %",
  "q4.ripen":"మామిడి, అరటిని సమానంగా పండించడానికి పండించే గదుల్లో వాడే వాయు నియంత్రకం ఏది?",
  "q4.seedless":"విత్తనాలు లేని ద్రాక్ష గుత్తులపై ద్రాక్షలు పెద్దవి చేయడానికి పిచికారీ చేసే నియంత్రకం ఏది?",
  "q4.root":"కొమ్మ కత్తిరింపుల వేరు పొడిలో ఉండే నియంత్రకం ఏది?",
  "q4.dormant":"విత్తనాలను సుప్తావస్థలో ఉంచి కరువులో పత్రరంధ్రాలను మూసే నియంత్రకం ఏది?",
  "q4.fresh":"కోసిన ఆకుకూరలు పసుపు రంగుకు మారడాన్ని ఆలస్యం చేసే, కణజాల వర్ధనంలో ఆక్సిన్‌తో వాడే నియంత్రకం ఏది?",
  "s4.ripen":"పండుతున్న పండు దీన్ని తయారుచేస్తుంది; మెత్తబడటం, తీపి, రంగు మార్పును ఇది ప్రారంభిస్తుంది",
  "s4.seedless":"ఇది కణాలను పొడవుగా చేసి విభజింపజేస్తుంది; కాడలు, ద్రాక్షలు పెరుగుతాయి",
  "s4.root":"ఇది కాండం కత్తిరించిన చివర వేర్లు ఏర్పడటాన్ని ప్రారంభిస్తుంది",
  "s4.dormant":"ఇది ఒత్తిడి హార్మోను; జిబ్బరెల్లిన్ దీనికి వ్యతిరేకం",
  "s4.fresh":"ఇది కణ విభజనను పెంచి ఆకులను ఎక్కువ కాలం పచ్చగా ఉంచుతుంది",
  "s4b":"కాబట్టి నియంత్రకం:"
 },
 ta:{
   "sw.unit":"mg/L (ஒவ்வொரு லிட்டரிலும் மில்லிகிராம்: எவ்வளவு செறிவு)","sw.day1":"1 நாள்","sw.days":"{d} நாள்கள்","sw.q.banana":"சந்தையில் பச்சை வாழைப்பழங்கள் {C} {u} எத்திலீன் வாயு உள்ள பழுக்க வைக்கும் அறையில் உள்ளன. இப்போது {days} ஆகிறது.","sw.q.grapes":"ஒரு திராட்சைத் தோட்டத்தில் திராட்சைக் கொத்துகள் மீது {C} {u} ஜிப்ரல்லின் தெளிக்கப்படுகிறது. இப்போது {days} ஆகிறது.","sw.q.cutting":"வீட்டில் ஒரு தாவரத் துண்டின் வெட்டிய முனை {C} {u} வேர்ப் பொடியில் (ஆக்சின்) நனைக்கப்படுகிறது. இப்போது {days} ஆகிறது.","sw.q.seeds":"ஒரு விதைக் கடையில் விதைகள் {C} {u} அப்சிசிக் அமிலத்தால் பதப்படுத்தப்படுகின்றன. இப்போது {days} ஆகிறது.","sw.idea":"<b>தாவர ஹார்மோன்கள்</b> வளர்ச்சியைக் கட்டுப்படுத்தும் வேதித் தூதர்களின் மிகச் சிறிய அளவுகள். அதிக ஹார்மோன் பெரிய விளைவு தரும், ஆனால் அது நிலைபெறும்: ஒரு அளவுக்குப் பின் மேலும் சேர்த்தால் பயன் மிகக் குறைவு.","sw.e0":"0 mg/L இல் ஹார்மோனே இல்லை, எனவே விளைவு <b>0 %</b>: தாவரம் பதப்படுத்தாத ஒன்று போலவே நடந்துகொள்கிறது.","sw.e":"விளைவு = {C} ÷ ({C} + {c}) ≈ இயன்ற மிகப்பெரிய விளைவின் <b>{E} %</b>. ({c} mg/L என்பது பாதி விளைவைத் தரும் செறிவு.)","sw.eth":"எத்திலீன் பழங்களைப் பழுக்க வைக்கிறது. அதனுடன் வாழைப்பழங்கள் {dr} நாள்களில் முழுவதும் பழுக்கின்றன (அது இல்லாமல் 8), எனவே நாள் {d} ஆகும்போது அவை <b>{rp} % பழுத்துள்ளன</b>.","sw.ga":"ஜிப்ரல்லின் திராட்சைகளைப் பெரிதாக்குகிறது: இப்போது ஒவ்வொரு திராட்சையும் சுமார் <b>{m} g</b> (பதப்படுத்தாதவை சுமார் 2 g).","sw.aux0":"ஆக்சின் வேர் வளர உதவுகிறது, ஆனால் வேர்கள் தொடங்க சுமார் 5 நாள்கள் ஆகும், எனவே இன்னும் <b>0 வேர்கள்</b> (பின்னர் {nr} வரை).","sw.aux":"ஆக்சின் வேர் வளர உதவுகிறது: இப்போது துண்டில் <b>வேர்கள் {n}</b> (பின்னர் {nr} வரை).","sw.aux1":"ஆக்சின் வேர் வளர உதவுகிறது: இப்போது துண்டில் <b>வேர் {n}</b> (பின்னர் {nr} வரை).","sw.auxmax":"ஆக்சின் வேர் வளர உதவுகிறது: இப்போது துண்டில் <b>வேர்கள் {n}</b>, இதுவே அதிகபட்சம்.","sw.aux1max":"ஆக்சின் வேர் வளர உதவுகிறது: இப்போது துண்டில் <b>வேர் {n}</b>, இதுவே அதிகபட்சம்.","sw.aba0":"அப்சிசிக் அமிலம் விதைகளை உறங்க (உறங்குநிலையில்) வைக்கிறது. நாள் {d} இன்னும் மிக முன்கூட்டியே: பதப்படுத்தாத விதைகள் கூட இன்னும் முளைக்கவில்லை (<b>0 %</b>).","sw.aba":"அப்சிசிக் அமிலம் விதைகளை உறங்க (உறங்குநிலையில்) வைக்கிறது: <b>{g} %</b> முளைத்துள்ளன, பதப்படுத்தாதவை {g0} %.","sw.try":"செய்து பாருங்கள்: செறிவு நழுவியை 0 முதல் மேல் வரை இழுத்து, விளைவு முதலில் வேகமாகவும் பின் அரிதாகவும் வளர்வதைப் பாருங்கள்.",
  "name":"தாவர வளர்ச்சி ஒழுங்குபடுத்திகள் (ஆக்சின், ஜிப்ரல்லின், சைட்டோகைனின், எத்திலீன், அப்சிசிக் அமிலம்)",
  "fsub":"வழக்கமான அளவு–விளைவு வளைவு: விளைவு E செறிவு C உடன் உயர்ந்து பின் நிலைபெறுகிறது; அதிகபட்ச விளைவில் பாதியைத் தரும் செறிவே C₅₀",
  "idea":"தாவரங்கள் மிகச் சிறிய அளவிலான வேதித் தூதுவர்களால் வளர்ச்சியைக் கட்டுப்படுத்துகின்றன. ஆக்சின் தண்டுத் துண்டுகளில் வேர் உண்டாக்கி, தண்டை ஒளியை நோக்கி வளைக்கிறது; ஜிப்ரல்லின் தண்டை நீட்டிப் பழத்தைப் பெரிதாக்குகிறது; சைட்டோகைனின் செல் பகுப்பைத் தூண்டி இலைகளைப் பசுமையாக வைக்கிறது; எத்திலீன் பழங்களைப் பழுக்க வைக்கிறது; அப்சிசிக் அமிலம் விதைகளை உறக்கநிலையில் வைத்து வறட்சியில் இலைத்துளைகளை மூடுகிறது. விவசாயிகள் இவற்றைச் சிறிய, அளந்த அளவில் பயன்படுத்துகின்றனர்.",
  "p.C":"செறிவு (C)","p.d":"சிகிச்சைக்குப் பின் நாட்கள்",
  "ex.banana":"🍌 சந்தையில் பழுக்கும் வாழைப்பழங்கள்","ex.grapes":"🍇 திராட்சைத் தோட்டத்தில் விதையில்லாத் திராட்சை","ex.cutting":"🌱 வீட்டில் தண்டுத் துண்டுக்கு வேர்ப் பொடி","ex.seeds":"💤 விதைக் கிடங்கில் உறக்கநிலை விதைகள்",
  "h.aux":"ஆக்சின்","h.ga":"ஜிப்ரல்லின்","h.ck":"சைட்டோகைனின்","h.eth":"எத்திலீன்","h.aba":"அப்சிசிக் அமிலம்",
  "he.aux":"துண்டுகளில் வேர், ஒளி நோக்கி வளைவு","he.ga":"நீண்ட தண்டு, பெரிய பழம்","he.ck":"செல் பகுப்பு, பச்சை இலைகள்","he.eth":"பழங்களைப் பழுக்கவைக்கும்","he.aba":"உறக்கநிலை, இலைத்துளை மூடல்",
  "v.h":"பயன்படுத்திய ஒழுங்குபடுத்தி","v.c50":"C₅₀ (பாதி விளைவு)","v.E":"விளைவு (அதிகபட்சத்தில்)",
  "v.o.eth":"பழுத்தல்","v.o.ga":"ஒரு திராட்சையின் நிறை","v.o.aux":"ஒரு துண்டுக்கு வேர்கள்","v.o.aba":"முளைத்த விதைகள்",
  "o.eth":"{rp} % பழுத்தது; {dr} நாளில் முழுதும்","o.ga":"ஒரு திராட்சைக்கு {m} g","o.aux":"இப்போது {n} வேர்கள் ({f} வரை)","o.aba":"{g} % (சிகிச்சையின்றி {g0} %)",
  "t1":"{C} mg/L இல் {h} தன் அதிகபட்ச விளைவில் {e} % தருகிறது ({c} mg/L இல் பாதி விளைவு): {o}.",
  "t2.eth":"எத்திலீன் பழுக்கும் பழமே உருவாக்கும் வாயு. இது மாவுச்சத்தைச் சர்க்கரையாக்கி, பழத்தை மென்மையாக்கி, நிறத்தை மாற்றும் நொதிகளைத் தொடங்குகிறது; ஒரு பழுத்த பழம் மற்றவற்றையும் பழுக்கவைக்கும்.",
  "t2.ga":"ஜிப்ரல்லின் செல்களை நீளச் செய்து பகுக்கச் செய்கிறது. விதையில்லாத் திராட்சைக் கொத்துகளில் தெளித்தால் காம்புகள் நீண்டு திராட்சைகள் பெரிதாகின்றன.",
  "t2.aux":"தண்டு நுனியில் உருவாகும் ஆக்சின் கீழ்நோக்கிச் செல்கிறது; தண்டுத் துண்டின் வெட்டிய முனையில் புதிய வேர்களைத் தொடங்குகிறது. ஆனால் அதிகமானால் தாவரத்துக்குத் தீங்கு: ஆக்சின் போன்ற சில வேதிப்பொருட்கள் களைக்கொல்லிகளாகப் பயன்படுகின்றன.",
  "t2.aba":"அப்சிசிக் அமிலம் சாதகமான சூழல் வரும்வரை விதைகளை உறக்கநிலையில் வைத்து, வறட்சியில் இலைத்துளைகளை மூடுகிறது. ஜிப்ரல்லின் இதற்கு எதிராகச் செயல்பட்டு உறக்கநிலையை உடைக்கிறது.",
  "t3.banana":"வணிகர்கள் பச்சை வாழைப்பழங்களை மூடிய பழுக்கவைக்கும் அறைகளில் சிறிது எத்திலீன் வாயுவுடன் சீராகப் பழுக்கவைக்கின்றனர்; எத்திலீனை வெளியிடும் திரவமான எத்திஃபானும் அளந்த அளவில் பயன்படுகிறது.",
  "t3.grapes":"திராட்சை விவசாயிகள் விதையில்லா ரகங்களில் பூக்கும், காய் பிடிக்கும் பருவத்தில் ஜிப்ரல்லின் தெளிக்கின்றனர்; கொத்துகள் தளர்வாகவும் திராட்சைகள் பெரிதாகவும் இருக்கும்.",
  "t3.cutting":"தோட்டக்காரர்கள் ரோஜா அல்லது செம்பருத்தித் தண்டின் வெட்டிய முனையைச் செயற்கை ஆக்சின் உள்ள வேர்ப் பொடியில் தோய்க்கின்றனர்; ஒன்று இரண்டு வாரங்களில் வேர்கள் வருகின்றன.",
  "t3.seeds":"பல புதிய விதைகள் அப்சிசிக் அமிலத்தால் நீர் இருந்தும் முளைப்பதில்லை; குளிர், ஒளி அல்லது கழுவுதல் அதைக் குறைக்கும், ஜிப்ரல்லின் உறக்கநிலையை உடைக்கும். இதனால் விதைகள் தாய்த் தாவரத்திலேயே முளைப்பதில்லை.",
  "t4":"கேளுங்கள்: பையில் ஒன்றிரண்டு பழுத்த வாழைப்பழங்கள் மற்றவற்றை ஏன் விரைவில் பழுக்கவைக்கின்றன? தண்டுத் துண்டில் வேர் வர எந்த ஒழுங்குபடுத்தி, சேமித்த உருளைக்கிழங்கு முளைக்காமல் இருக்க எது?",
  "c.set.banana":"சந்தை: பழுக்கவைக்கும் அறை","c.set.grapes":"திராட்சைத் தோட்டம்: தெளிப்பு","c.set.cutting":"வீடு: தொட்டியில் துண்டு","c.set.seeds":"விதைக் கிடங்கு",
  "c.day":"நாள் {d}","c.ripe":"பழுப்பு: {x} %","c.dr":"{x} நாளில் முழுதும் பழுக்கும்","c.ctrl":"சிகிச்சையின்றி","c.berry":"பெரிய திராட்சைகள்","c.roots":"சிகிச்சையுடன்: {n} வேர்கள்","c.dip":"வெட்டிய முனை தோய்த்தது",
  "c.germ":"முளைத்த விதைகள்","c.ga":"ஜிப்ரல்லின் உறக்கநிலையை உடைக்கும்","c.E":"விளைவு E = {e} %",
  "q1":"பலகையில்: C = {C} mg/L இல் {h}, C₅₀ = {c} mg/L. இது அதிகபட்ச விளைவில் எவ்வளவு பங்கு தருகிறது?",
  "s1b":"பலகையில் இதன் பொருள்: {o}",
  "a1":"E ≈ அதிகபட்சத்தில் {e} %",
  "q2":"ஒரு வேர் கரைசல் 10000 mg/L செறிவில் விற்கப்படுகிறது. {t} mg/L பெற 1 L நீரில் அதை எத்தனை mL கலக்க வேண்டும்?",
  "s2a":"C₁V₁ = C₂V₂, எனவே V₁ = C₂ × V₂ ÷ C₁",
  "a2":"1 L இல் {v} mL",
  "q3":"ஓர் ஒழுங்குபடுத்திக்கு C₅₀ = {c} mg/L. {C} mg/L அளவு அதிகபட்ச விளைவில் எத்தனை சதவீதம் தரும்?",
  "a3":"{e} %",
  "q4.ripen":"மாம்பழம், வாழைப்பழங்களைச் சீராகப் பழுக்கவைக்கப் பழுக்கவைக்கும் அறைகளில் பயன்படும் வாயு ஒழுங்குபடுத்தி எது?",
  "q4.seedless":"விதையில்லாத் திராட்சைக் கொத்துகளில் திராட்சைகளைப் பெரிதாக்கத் தெளிக்கப்படும் ஒழுங்குபடுத்தி எது?",
  "q4.root":"தண்டுத் துண்டுகளுக்கான வேர்ப் பொடியில் உள்ள ஒழுங்குபடுத்தி எது?",
  "q4.dormant":"விதைகளை உறக்கநிலையில் வைத்து வறட்சியில் இலைத்துளைகளை மூடும் ஒழுங்குபடுத்தி எது?",
  "q4.fresh":"வெட்டிய கீரைகள் மஞ்சளாவதைத் தாமதப்படுத்தும், திசு வளர்ப்பில் ஆக்சினுடன் பயன்படும் ஒழுங்குபடுத்தி எது?",
  "s4.ripen":"இதைப் பழுக்கும் பழம் உருவாக்குகிறது; மென்மை, இனிப்பு, நிற மாற்றத்தை இது தொடங்குகிறது",
  "s4.seedless":"இது செல்களை நீளச் செய்து பகுக்கச் செய்வதால் காம்பும் திராட்சையும் வளர்கின்றன",
  "s4.root":"இது தண்டின் வெட்டிய முனையில் வேர் உருவாக்கத்தைத் தொடங்குகிறது",
  "s4.dormant":"இது அழுத்த ஹார்மோன்; ஜிப்ரல்லின் இதற்கு எதிரானது",
  "s4.fresh":"இது செல் பகுப்பைத் தூண்டி இலைகளை நீண்ட நாள் பசுமையாக வைக்கிறது",
  "s4b":"எனவே ஒழுங்குபடுத்தி:"
 },
 kn:{
   "sw.unit":"mg/L (ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ ಮಿಲಿಗ್ರಾಂ: ಎಷ್ಟು ಸಾಂದ್ರ)","sw.day1":"1 ದಿನ","sw.days":"{d} ದಿನಗಳು","sw.q.banana":"ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಹಸಿರು ಬಾಳೆಹಣ್ಣುಗಳು {C} {u} ಎಥಿಲೀನ್ ಅನಿಲವಿರುವ ಹಣ್ಣು ಮಾಡುವ ಕೋಣೆಯಲ್ಲಿವೆ. ಈಗ {days} ಕಳೆದಿವೆ.","sw.q.grapes":"ಒಂದು ದ್ರಾಕ್ಷಿ ತೋಟದಲ್ಲಿ ದ್ರಾಕ್ಷಿ ಗೊಂಚಲುಗಳಿಗೆ {C} {u} ಜಿಬ್ಬರೆಲಿನ್ ಸಿಂಪಡಿಸಲಾಗುತ್ತದೆ. ಈಗ {days} ಕಳೆದಿವೆ.","sw.q.cutting":"ಮನೆಯಲ್ಲಿ ಸಸ್ಯದ ತುಂಡಿನ ಕತ್ತರಿಸಿದ ತುದಿಯನ್ನು {C} {u} ಬೇರು ಪುಡಿಯಲ್ಲಿ (ಆಕ್ಸಿನ್) ಅದ್ದಲಾಗುತ್ತದೆ. ಈಗ {days} ಕಳೆದಿವೆ.","sw.q.seeds":"ಒಂದು ಬೀಜದ ಅಂಗಡಿಯಲ್ಲಿ ಬೀಜಗಳನ್ನು {C} {u} ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲದಿಂದ ಸಂಸ್ಕರಿಸಲಾಗುತ್ತದೆ. ಈಗ {days} ಕಳೆದಿವೆ.","sw.idea":"<b>ಸಸ್ಯ ಹಾರ್ಮೋನ್‌ಗಳು</b> ಬೆಳವಣಿಗೆಯನ್ನು ನಿಯಂತ್ರಿಸುವ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳ ಬಹಳ ಸಣ್ಣ ಪ್ರಮಾಣಗಳು. ಹೆಚ್ಚು ಹಾರ್ಮೋನ್ ದೊಡ್ಡ ಪರಿಣಾಮ ಕೊಡುತ್ತದೆ, ಆದರೆ ಅದು ನಿಂತುಹೋಗುತ್ತದೆ: ಒಂದು ಹಂತದ ನಂತರ ಇನ್ನಷ್ಟು ಸೇರಿಸಿದರೂ ಹೆಚ್ಚು ಲಾಭವಿಲ್ಲ.","sw.e0":"0 mg/L ನಲ್ಲಿ ಹಾರ್ಮೋನ್ ಇಲ್ಲವೇ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಪರಿಣಾಮ <b>0 %</b>: ಸಸ್ಯ ಸಂಸ್ಕರಿಸದ ಸಸ್ಯದಂತೆಯೇ ವರ್ತಿಸುತ್ತದೆ.","sw.e":"ಪರಿಣಾಮ = {C} ÷ ({C} + {c}) ≈ ಸಾಧ್ಯವಿರುವ ಅತಿ ದೊಡ್ಡ ಪರಿಣಾಮದ <b>{E} %</b>. ({c} mg/L ಅರ್ಧ ಪರಿಣಾಮ ಕೊಡುವ ಸಾಂದ್ರತೆ.)","sw.eth":"ಎಥಿಲೀನ್ ಹಣ್ಣುಗಳನ್ನು ಹಣ್ಣಾಗಿಸುತ್ತದೆ. ಅದರಿಂದ ಬಾಳೆಹಣ್ಣುಗಳು {dr} ದಿನಗಳಲ್ಲಿ ಪೂರ್ತಿ ಹಣ್ಣಾಗುತ್ತವೆ (ಅದಿಲ್ಲದೆ 8), ಆದ್ದರಿಂದ ದಿನ {d} ರ ಹೊತ್ತಿಗೆ ಅವು <b>{rp} % ಹಣ್ಣಾಗಿವೆ</b>.","sw.ga":"ಜಿಬ್ಬರೆಲಿನ್ ದ್ರಾಕ್ಷಿಗಳನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ: ಈಗ ಪ್ರತಿ ದ್ರಾಕ್ಷಿ ಸುಮಾರು <b>{m} g</b> (ಸಂಸ್ಕರಿಸದವು ಸುಮಾರು 2 g).","sw.aux0":"ಆಕ್ಸಿನ್ ಬೇರು ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಆದರೆ ಬೇರುಗಳು ಆರಂಭವಾಗಲು ಸುಮಾರು 5 ದಿನ ಬೇಕು, ಆದ್ದರಿಂದ ಇನ್ನೂ <b>0 ಬೇರುಗಳು</b> (ನಂತರ {nr} ವರೆಗೆ).","sw.aux":"ಆಕ್ಸಿನ್ ಬೇರು ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ: ಈಗ ತುಂಡಿಗೆ <b>ಬೇರುಗಳು {n}</b> (ನಂತರ {nr} ವರೆಗೆ).","sw.aux1":"ಆಕ್ಸಿನ್ ಬೇರು ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ: ಈಗ ತುಂಡಿಗೆ <b>ಬೇರು {n}</b> (ನಂತರ {nr} ವರೆಗೆ).","sw.auxmax":"ಆಕ್ಸಿನ್ ಬೇರು ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ: ಈಗ ತುಂಡಿಗೆ <b>ಬೇರುಗಳು {n}</b>, ಇದೇ ಗರಿಷ್ಠ.","sw.aux1max":"ಆಕ್ಸಿನ್ ಬೇರು ಬೆಳೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ: ಈಗ ತುಂಡಿಗೆ <b>ಬೇರು {n}</b>, ಇದೇ ಗರಿಷ್ಠ.","sw.aba0":"ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ ಬೀಜಗಳನ್ನು ನಿದ್ರೆಯಲ್ಲಿ (ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿ) ಇಡುತ್ತದೆ. ದಿನ {d} ಇನ್ನೂ ತುಂಬಾ ಬೇಗ: ಸಂಸ್ಕರಿಸದ ಬೀಜಗಳೂ ಇನ್ನೂ ಮೊಳಕೆಯೊಡೆದಿಲ್ಲ (<b>0 %</b>).","sw.aba":"ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ ಬೀಜಗಳನ್ನು ನಿದ್ರೆಯಲ್ಲಿ (ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿ) ಇಡುತ್ತದೆ: <b>{g} %</b> ಮೊಳಕೆಯೊಡೆದಿವೆ, ಸಂಸ್ಕರಿಸದವು {g0} %.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಸಾಂದ್ರತೆ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಯಿಂದ ಮೇಲಿನವರೆಗೆ ಎಳೆದು, ಪರಿಣಾಮ ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ಬಹುತೇಕ ಬೆಳೆಯದಿರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಸ್ಯ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕಗಳು (ಆಕ್ಸಿನ್, ಜಿಬ್ಬರೆಲಿನ್, ಸೈಟೋಕೈನಿನ್, ಎಥಿಲೀನ್, ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ)",
  "fsub":"ಸಾಮಾನ್ಯ ಪ್ರಮಾಣ–ಪ್ರತಿಕ್ರಿಯೆ ವಕ್ರ: ಪರಿಣಾಮ E ಸಾಂದ್ರತೆ C ಜೊತೆ ಏರಿ ನಂತರ ಸ್ಥಿರವಾಗುತ್ತದೆ; ಗರಿಷ್ಠ ಪರಿಣಾಮದ ಅರ್ಧ ಕೊಡುವ ಸಾಂದ್ರತೆಯೇ C₅₀",
  "idea":"ಸಸ್ಯಗಳು ಅತಿ ಕಡಿಮೆ ಪ್ರಮಾಣದ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳಿಂದ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ. ಆಕ್ಸಿನ್ ಕಾಂಡದ ತುಂಡುಗಳಲ್ಲಿ ಬೇರು ತರುತ್ತದೆ, ಕಾಂಡವನ್ನು ಬೆಳಕಿನ ಕಡೆ ಬಾಗಿಸುತ್ತದೆ; ಜಿಬ್ಬರೆಲಿನ್ ಕಾಂಡ ಉದ್ದ, ಹಣ್ಣು ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ; ಸೈಟೋಕೈನಿನ್ ಜೀವಕೋಶ ವಿಭಜನೆ ಹೆಚ್ಚಿಸಿ ಎಲೆಗಳನ್ನು ಹಸಿರಾಗಿಡುತ್ತದೆ; ಎಥಿಲೀನ್ ಹಣ್ಣು ಮಾಗಿಸುತ್ತದೆ; ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ ಬೀಜಗಳನ್ನು ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿಟ್ಟು ಬರದಲ್ಲಿ ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ. ರೈತರು ಇವನ್ನು ಸಣ್ಣ, ಅಳೆದ ಪ್ರಮಾಣದಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.",
  "p.C":"ಸಾಂದ್ರತೆ (C)","p.d":"ಚಿಕಿತ್ಸೆಯ ನಂತರ ದಿನಗಳು",
  "ex.banana":"🍌 ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಮಾಗುತ್ತಿರುವ ಬಾಳೆಹಣ್ಣು","ex.grapes":"🍇 ದ್ರಾಕ್ಷಿ ತೋಟದಲ್ಲಿ ಬೀಜರಹಿತ ದ್ರಾಕ್ಷಿ","ex.cutting":"🌱 ಮನೆಯಲ್ಲಿ ಕಾಂಡದ ತುಂಡಿಗೆ ಬೇರು ಪುಡಿ","ex.seeds":"💤 ಬೀಜ ಉಗ್ರಾಣದಲ್ಲಿ ಸುಪ್ತ ಬೀಜಗಳು",
  "h.aux":"ಆಕ್ಸಿನ್","h.ga":"ಜಿಬ್ಬರೆಲಿನ್","h.ck":"ಸೈಟೋಕೈನಿನ್","h.eth":"ಎಥಿಲೀನ್","h.aba":"ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ",
  "he.aux":"ತುಂಡುಗಳಲ್ಲಿ ಬೇರು, ಬೆಳಕಿನ ಕಡೆ ಬಾಗುವಿಕೆ","he.ga":"ಉದ್ದ ಕಾಂಡ, ದೊಡ್ಡ ಹಣ್ಣು","he.ck":"ಜೀವಕೋಶ ವಿಭಜನೆ, ಹಸಿರು ಎಲೆ","he.eth":"ಹಣ್ಣು ಮಾಗಿಸುತ್ತದೆ","he.aba":"ಸುಪ್ತಾವಸ್ಥೆ, ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುವಿಕೆ",
  "v.h":"ಬಳಸಿದ ನಿಯಂತ್ರಕ","v.c50":"C₅₀ (ಅರ್ಧ ಪರಿಣಾಮ)","v.E":"ಪರಿಣಾಮ (ಗರಿಷ್ಠದ)",
  "v.o.eth":"ಮಾಗುವಿಕೆ","v.o.ga":"ಒಂದು ದ್ರಾಕ್ಷಿಯ ದ್ರವ್ಯರಾಶಿ","v.o.aux":"ಪ್ರತಿ ತುಂಡಿಗೆ ಬೇರುಗಳು","v.o.aba":"ಮೊಳಕೆಯೊಡೆದ ಬೀಜಗಳು",
  "o.eth":"{rp} % ಮಾಗಿದೆ; {dr} ದಿನದಲ್ಲಿ ಪೂರ್ಣ","o.ga":"ಪ್ರತಿ ದ್ರಾಕ್ಷಿಗೆ {m} g","o.aux":"ಈಗ {n} ಬೇರುಗಳು ({f} ವರೆಗೆ)","o.aba":"{g} % (ಚಿಕಿತ್ಸೆ ಇಲ್ಲದೆ {g0} %)",
  "t1":"{C} mg/L ನಲ್ಲಿ {h} ತನ್ನ ಗರಿಷ್ಠ ಪರಿಣಾಮದ {e} % ಕೊಡುತ್ತದೆ ({c} mg/L ನಲ್ಲಿ ಅರ್ಧ ಪರಿಣಾಮ): {o}.",
  "t2.eth":"ಎಥಿಲೀನ್ ಮಾಗುತ್ತಿರುವ ಹಣ್ಣೇ ಮಾಡುವ ಅನಿಲ. ಇದು ಪಿಷ್ಟವನ್ನು ಸಕ್ಕರೆಯಾಗಿಸುವ, ಹಣ್ಣನ್ನು ಮೃದುಗೊಳಿಸುವ, ಬಣ್ಣ ಬದಲಿಸುವ ಕಿಣ್ವಗಳನ್ನು ಆರಂಭಿಸುತ್ತದೆ; ಒಂದು ಮಾಗಿದ ಹಣ್ಣು ಉಳಿದವನ್ನೂ ಮಾಗಿಸುತ್ತದೆ.",
  "t2.ga":"ಜಿಬ್ಬರೆಲಿನ್ ಜೀವಕೋಶಗಳನ್ನು ಉದ್ದವಾಗಿಸಿ ವಿಭಜಿಸುತ್ತದೆ. ಬೀಜರಹಿತ ದ್ರಾಕ್ಷಿ ಗೊಂಚಲುಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಿದರೆ ತೊಟ್ಟು ಉದ್ದವಾಗಿ ದ್ರಾಕ್ಷಿಗಳು ದೊಡ್ಡದಾಗುತ್ತವೆ.",
  "t2.aux":"ಕಾಂಡದ ತುದಿಯಲ್ಲಿ ಆಗುವ ಆಕ್ಸಿನ್ ಕೆಳಗೆ ಸಾಗುತ್ತದೆ; ತುಂಡಿನ ಕತ್ತರಿಸಿದ ತುದಿಯಲ್ಲಿ ಹೊಸ ಬೇರುಗಳನ್ನು ಆರಂಭಿಸುತ್ತದೆ. ಆದರೆ ಹೆಚ್ಚಾದರೆ ಸಸ್ಯಕ್ಕೆ ಹಾನಿ: ಆಕ್ಸಿನ್‌ನಂತಹ ಕೆಲವು ರಾಸಾಯನಿಕಗಳನ್ನು ಕಳೆನಾಶಕಗಳಾಗಿ ಬಳಸುತ್ತಾರೆ.",
  "t2.aba":"ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ ಅನುಕೂಲ ಸ್ಥಿತಿ ಬರುವವರೆಗೆ ಬೀಜಗಳನ್ನು ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿಡುತ್ತದೆ, ಬರದಲ್ಲಿ ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ. ಜಿಬ್ಬರೆಲಿನ್ ಇದಕ್ಕೆ ವಿರುದ್ಧವಾಗಿ ಕೆಲಸ ಮಾಡಿ ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ.",
  "t3.banana":"ವ್ಯಾಪಾರಿಗಳು ಹಸಿ ಬಾಳೆಹಣ್ಣುಗಳನ್ನು ಮುಚ್ಚಿದ ಮಾಗಿಸುವ ಕೋಣೆಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಎಥಿಲೀನ್ ಅನಿಲದಿಂದ ಸಮನಾಗಿ ಮಾಗಿಸುತ್ತಾರೆ; ಎಥಿಲೀನ್ ಬಿಡುಗಡೆ ಮಾಡುವ ದ್ರವ ಎಥೆಫಾನ್ ಕೂಡ ಅಳೆದ ಪ್ರಮಾಣದಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತದೆ.",
  "t3.grapes":"ದ್ರಾಕ್ಷಿ ಬೆಳೆಗಾರರು ಬೀಜರಹಿತ ತಳಿಗಳ ಮೇಲೆ ಹೂಬಿಡುವ, ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ಜಿಬ್ಬರೆಲಿನ್ ಸಿಂಪಡಿಸುತ್ತಾರೆ; ಗೊಂಚಲು ಸಡಿಲವಾಗಿ ದ್ರಾಕ್ಷಿ ದೊಡ್ಡದಾಗುತ್ತದೆ.",
  "t3.cutting":"ತೋಟಗಾರರು ಗುಲಾಬಿ ಅಥವಾ ದಾಸವಾಳದ ಕಾಂಡದ ಕತ್ತರಿಸಿದ ತುದಿಯನ್ನು ಕೃತಕ ಆಕ್ಸಿನ್ ಇರುವ ಬೇರು ಪುಡಿಯಲ್ಲಿ ಅದ್ದುತ್ತಾರೆ; ಒಂದೆರಡು ವಾರದಲ್ಲಿ ಬೇರು ಬರುತ್ತದೆ.",
  "t3.seeds":"ಅನೇಕ ಹೊಸ ಬೀಜಗಳು ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲದಿಂದ ನೀರಿದ್ದರೂ ಮೊಳಕೆಯೊಡೆಯುವುದಿಲ್ಲ; ಚಳಿ, ಬೆಳಕು ಅಥವಾ ತೊಳೆಯುವಿಕೆ ಅದನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ಜಿಬ್ಬರೆಲಿನ್ ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ. ಹೀಗಾಗಿ ಬೀಜಗಳು ತಾಯಿ ಸಸ್ಯದ ಮೇಲೆಯೇ ಮೊಳೆಯುವುದಿಲ್ಲ.",
  "t4":"ಕೇಳಿ: ಚೀಲದಲ್ಲಿ ಒಂದೆರಡು ಮಾಗಿದ ಬಾಳೆಹಣ್ಣು ಉಳಿದವನ್ನು ಏಕೆ ಬೇಗ ಮಾಗಿಸುತ್ತವೆ? ಕಾಂಡದ ತುಂಡಿಗೆ ಬೇರು ತರಲು ಯಾವ ನಿಯಂತ್ರಕ, ಸಂಗ್ರಹಿಸಿದ ಆಲೂಗಡ್ಡೆ ಮೊಳೆಯದಂತೆ ಯಾವುದು?",
  "c.set.banana":"ಮಾರುಕಟ್ಟೆ: ಮಾಗಿಸುವ ಕೋಣೆ","c.set.grapes":"ದ್ರಾಕ್ಷಿ ತೋಟ: ಸಿಂಪಡಣೆ","c.set.cutting":"ಮನೆ: ಕುಂಡದಲ್ಲಿ ತುಂಡು","c.set.seeds":"ಬೀಜ ಉಗ್ರಾಣ",
  "c.day":"ದಿನ {d}","c.ripe":"ಮಾಗುವಿಕೆ: {x} %","c.dr":"{x} ದಿನದಲ್ಲಿ ಪೂರ್ಣ ಮಾಗುತ್ತದೆ","c.ctrl":"ಚಿಕಿತ್ಸೆ ಇಲ್ಲದ","c.berry":"ದೊಡ್ಡ ದ್ರಾಕ್ಷಿಗಳು","c.roots":"ಚಿಕಿತ್ಸೆಯ: {n} ಬೇರುಗಳು","c.dip":"ಕತ್ತರಿಸಿದ ತುದಿ ಅದ್ದಿದೆ",
  "c.germ":"ಮೊಳಕೆಯೊಡೆದ ಬೀಜಗಳು","c.ga":"ಜಿಬ್ಬರೆಲಿನ್ ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ","c.E":"ಪರಿಣಾಮ E = {e} %",
  "q1":"ಫಲಕದಲ್ಲಿ: C = {C} mg/L ನಲ್ಲಿ {h}, C₅₀ = {c} mg/L. ಇದು ಗರಿಷ್ಠ ಪರಿಣಾಮದ ಎಷ್ಟು ಭಾಗ ಕೊಡುತ್ತದೆ?",
  "s1b":"ಫಲಕದಲ್ಲಿ ಇದರ ಅರ್ಥ: {o}",
  "a1":"E ≈ ಗರಿಷ್ಠದ {e} %",
  "q2":"ಒಂದು ಬೇರು ದ್ರಾವಣ 10000 mg/L ಸಾಂದ್ರತೆಯಲ್ಲಿ ಮಾರಾಟವಾಗುತ್ತದೆ. {t} mg/L ಪಡೆಯಲು 1 L ನೀರಿಗೆ ಅದನ್ನು ಎಷ್ಟು mL ಸೇರಿಸಬೇಕು?",
  "s2a":"C₁V₁ = C₂V₂, ಹಾಗಾಗಿ V₁ = C₂ × V₂ ÷ C₁",
  "a2":"1 L ನಲ್ಲಿ {v} mL",
  "q3":"ಒಂದು ನಿಯಂತ್ರಕಕ್ಕೆ C₅₀ = {c} mg/L. {C} mg/L ಪ್ರಮಾಣ ಗರಿಷ್ಠ ಪರಿಣಾಮದ ಎಷ್ಟು ಶೇಕಡ ಕೊಡುತ್ತದೆ?",
  "a3":"{e} %",
  "q4.ripen":"ಮಾವು, ಬಾಳೆಯನ್ನು ಸಮನಾಗಿ ಮಾಗಿಸಲು ಮಾಗಿಸುವ ಕೋಣೆಗಳಲ್ಲಿ ಬಳಸುವ ಅನಿಲ ನಿಯಂತ್ರಕ ಯಾವುದು?",
  "q4.seedless":"ಬೀಜರಹಿತ ದ್ರಾಕ್ಷಿ ಗೊಂಚಲುಗಳ ಮೇಲೆ ದ್ರಾಕ್ಷಿ ದೊಡ್ಡದಾಗಿಸಲು ಸಿಂಪಡಿಸುವ ನಿಯಂತ್ರಕ ಯಾವುದು?",
  "q4.root":"ಕಾಂಡದ ತುಂಡುಗಳ ಬೇರು ಪುಡಿಯಲ್ಲಿ ಇರುವ ನಿಯಂತ್ರಕ ಯಾವುದು?",
  "q4.dormant":"ಬೀಜಗಳನ್ನು ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿಟ್ಟು ಬರದಲ್ಲಿ ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುವ ನಿಯಂತ್ರಕ ಯಾವುದು?",
  "q4.fresh":"ಕತ್ತರಿಸಿದ ಸೊಪ್ಪು ಹಳದಿಯಾಗುವುದನ್ನು ತಡಮಾಡುವ, ಅಂಗಾಂಶ ಕೃಷಿಯಲ್ಲಿ ಆಕ್ಸಿನ್ ಜೊತೆ ಬಳಸುವ ನಿಯಂತ್ರಕ ಯಾವುದು?",
  "s4.ripen":"ಮಾಗುತ್ತಿರುವ ಹಣ್ಣು ಇದನ್ನು ಮಾಡುತ್ತದೆ; ಮೃದುತ್ವ, ಸಿಹಿ, ಬಣ್ಣ ಬದಲಾವಣೆ ಆರಂಭಿಸುತ್ತದೆ",
  "s4.seedless":"ಇದು ಜೀವಕೋಶಗಳನ್ನು ಉದ್ದವಾಗಿಸಿ ವಿಭಜಿಸುವುದರಿಂದ ತೊಟ್ಟು, ದ್ರಾಕ್ಷಿ ಬೆಳೆಯುತ್ತವೆ",
  "s4.root":"ಇದು ಕಾಂಡದ ಕತ್ತರಿಸಿದ ತುದಿಯಲ್ಲಿ ಬೇರು ರಚನೆ ಆರಂಭಿಸುತ್ತದೆ",
  "s4.dormant":"ಇದು ಒತ್ತಡದ ಹಾರ್ಮೋನ್; ಜಿಬ್ಬರೆಲಿನ್ ಇದಕ್ಕೆ ವಿರುದ್ಧ",
  "s4.fresh":"ಇದು ಜೀವಕೋಶ ವಿಭಜನೆ ಹೆಚ್ಚಿಸಿ ಎಲೆಗಳನ್ನು ಹೆಚ್ಚು ಕಾಲ ಹಸಿರಾಗಿಡುತ್ತದೆ",
  "s4b":"ಹಾಗಾಗಿ ನಿಯಂತ್ರಕ:"
 }
},
kw:{
  en:{law:["plant hormone","growth regulator","phytohormone","gibberellin","cytokinin","ethylene","ethephon","abscisic","rooting powder","rooting hormone","seedless","ripening"],
    ex:{banana:["banana","ripening","ripen","mango"],grapes:["grape","seedless"],cutting:["cutting","rooting powder","rooting hormone"],seeds:["dormancy","dormant","seed store","abscisic"]},
    param:{C:["concentration","dose"],d:["days"]},
    pgr:["plant hormone","growth regulator","phytohormone","gibberellin","cytokinin","ethephon","abscisic","rooting powder","rooting hormone","seedless"],
    days:["day"]},
  es:{law:["hormona vegetal","fitohormona","regulador del crecimiento","giberelina","citoquinina","etileno","etefón","abscísico","enraizante","sin semillas","maduración"],
    ex:{banana:["plátano","banana","madura"],grapes:["uva","sin semillas"],cutting:["esqueje","enraizante"],seeds:["latencia","latente","almacén de semillas","abscísico"]},
    param:{C:["concentración","dosis"],d:["días"]},
    pgr:["hormona vegetal","fitohormona","regulador del crecimiento","giberelina","citoquinina","etefón","abscísico","enraizante","sin semillas"],
    days:["día","dias"]},
  hi:{law:["पादप हॉर्मोन","वृद्धि नियामक","जिबरेलिन","साइटोकाइनिन","एथिलीन","एब्सिसिक","जड़ चूर्ण","बीजरहित","पकाना"],
    ex:{banana:["केले","केला","पकाना","पकते"],grapes:["अंगूर","बीजरहित"],cutting:["कलम","जड़ चूर्ण","जड़ें"],seeds:["प्रसुप्ति","प्रसुप्त","बीज भंडार","एब्सिसिक"]},
    param:{C:["सांद्रता"],d:["दिन"]},
    pgr:["पादप हॉर्मोन","वृद्धि नियामक","जिबरेलिन","साइटोकाइनिन","एब्सिसिक","जड़ चूर्ण","ऑक्सिन चूर्ण","बीजरहित","केले पकाना"],
    days:["दिन"]},
  te:{law:["మొక్కల హార్మోన","పెరుగుదల నియంత్రక","జిబ్బరెల్లిన్","సైటోకైనిన్","ఇథిలీన్","అబ్సిసిక్","వేరు పొడి","విత్తనాలు లేని","పండించ"],
    ex:{banana:["అరటి","పండించ"],grapes:["ద్రాక్ష","విత్తనాలు లేని"],cutting:["కొమ్మ","వేరు పొడి","కత్తిరింపు"],seeds:["సుప్తావస్థ","సుప్త","విత్తన గిడ్డంగి","అబ్సిసిక్"]},
    param:{C:["గాఢత"],d:["రోజు"]},
    pgr:["మొక్కల హార్మోన","పెరుగుదల నియంత్రక","జిబ్బరెల్లిన్","సైటోకైనిన్","అబ్సిసిక్","వేరు పొడి","విత్తనాలు లేని"],
    days:["రోజు"]},
  ta:{law:["தாவர ஹார்மோன்","வளர்ச்சி ஒழுங்குபடுத்தி","ஜிப்ரல்லின்","சைட்டோகைனின்","எத்திலீன்","அப்சிசிக்","வேர்ப் பொடி","விதையில்லா","பழுக்க"],
    ex:{banana:["வாழைப்பழ","பழுக்க"],grapes:["திராட்சை","விதையில்லா"],cutting:["தண்டுத் துண்டு","வேர்ப் பொடி"],seeds:["உறக்கநிலை","விதைக் கிடங்கு","அப்சிசிக்"]},
    param:{C:["செறிவு"],d:["நாள்"]},
    pgr:["தாவர ஹார்மோன்","வளர்ச்சி ஒழுங்குபடுத்தி","ஜிப்ரல்லின்","சைட்டோகைனின்","அப்சிசிக்","வேர்ப் பொடி","விதையில்லா","விதை உறக்க"],
    days:["நாள்","நாட்கள்"]},
  kn:{law:["ಸಸ್ಯ ಹಾರ್ಮೋನ್","ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕ","ಜಿಬ್ಬರೆಲಿನ್","ಸೈಟೋಕೈನಿನ್","ಎಥಿಲೀನ್","ಅಬ್ಸಿಸಿಕ್","ಬೇರು ಪುಡಿ","ಬೀಜರಹಿತ","ಮಾಗಿಸ"],
    ex:{banana:["ಬಾಳೆ","ಮಾಗಿಸ"],grapes:["ದ್ರಾಕ್ಷಿ","ಬೀಜರಹಿತ"],cutting:["ಕತ್ತರಿಸಿದ ಕಾಂಡ","ಕಾಂಡದ ತುಂಡು","ಬೇರು ಪುಡಿ"],seeds:["ಸುಪ್ತಾವಸ್ಥೆ","ಸುಪ್ತ","ಬೀಜ ಉಗ್ರಾಣ","ಅಬ್ಸಿಸಿಕ್"]},
    param:{C:["ಸಾಂದ್ರತೆ"],d:["ದಿನ"]},
    pgr:["ಸಸ್ಯ ಹಾರ್ಮೋನ್","ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕ","ಜಿಬ್ಬರೆಲಿನ್","ಸೈಟೋಕೈನಿನ್","ಅಬ್ಸಿಸಿಕ್","ಬೇರು ಪುಡಿ","ಬೀಜರಹಿತ","ಕಾಂಡದಲ್ಲಿ ಬೇರು"],
    days:["ದಿನ"]}
}
});
})(window.TB);
