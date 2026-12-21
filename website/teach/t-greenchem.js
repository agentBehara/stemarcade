// Green Chemistry: atom economy, percentage yield, life-cycle assessment, reuse vs recycling, finite vs renewable resources — STEM
// Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6
// languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js. Balancing and reacting
// masses are taught in t-stoich.js; this topic adds atom economy and yield on top of them.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='greenchem', tx=TB.tr(ID);
const WJ='⁠';
// reactions: equation, Mr of the useful product(s), Mr of all reactants, Mr of the reactant whose mass is set (as written), product key
const RX=[
  {eq:'C₂H₄ + H₂O → C₂H₅OH',use:46,all:46,m1:28,p:'eth'},
  {eq:'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',use:92,all:180,m1:180,p:'eth'},
  {eq:'Ca'+WJ+'CO₃ → Ca'+WJ+'O + CO₂',use:56,all:100,m1:100,p:'lime'},
  {eq:'Fe₂O₃ + 3CO → 2Fe + 3CO₂',use:112,all:244,m1:160,p:'iron'},
  {eq:'N₂ + 3H₂ → 2NH₃',use:34,all:34,m1:28,p:'nh3'},
  {eq:'CH₄ + H₂O → CO + 3H₂',use:6,all:34,m1:16,p:'h2'}];
const RXS=RX.map(x=>x.eq), R1K=['r0','r1','r2','r3','r4','r5'];
const MODES=['⚛️ %','⚖️ %','🛍️ 1 · 2 · 3 · 4','🔁 ♻️','🛢️ 🌱'], MK=['ae','yield','lca','reuse','res'];
// life-cycle example numbers (impact units per bag) and bottle energy units
const BAG={pl:2,pa:6,co:270}, SPLIT={pl:[0.5,0.35,0,0.15],pa:[0.4,0.5,0,0.1],co:[0.7,0.28,0,0.02]}, BNEW=10, BREC=7, BREU=1;
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), i=Math.max(0,RXS.indexOf(p.rx)), R=RX[i], g=clamp(+p.g||1,1,500), y=clamp(+p.y||1,1,100), n=clamp(Math.round(+p.n||1),1,200);
  const ae=100*R.use/R.all, th=g*R.use/R.m1, act=th*y/100;
  const co=BAG.co/n, be=Math.ceil(BAG.co/BAG.pl), tNew=BNEW*n, tRec=BNEW+BREC*(n-1), tReu=BNEW+BREU*(n-1);
  return {m,mode:MK[m],i,R,g,y,n,ae,waste:100-ae,th,act,co,be,tNew,tRec,tReu}; }
function bar(c,x,y,w,h,f,col){ c.fillStyle='rgba(128,128,128,0.2)'; rr(c,x,y,w,h,6); c.fill(); c.fillStyle=col; rr(c,x,y,Math.max(6,w*clamp(f,0,1)),h,6); c.fill(); }
TB.topic({
id:ID, subj:'chem', ord:83, short:'AE % · Y %',
hint:[],
route:[{re:'atom economy|percentage yield|percent yield|% yield|actual yield|theoretical yield|life[- ]cycle assessment|\\blca\\b|green chemistry|reuse (or|vs|versus) recycl|recycl\\w* (or|vs|versus) reus|finite (or|vs|versus) renewable|economía atómica|rendimiento porcentual|análisis del ciclo de vida|química verde|परमाणु अर्थव्यवस्था|प्रतिशत लब्धि|जीवन चक्र मूल्यांकन|हरित रसायन|పరమాణు ఆర్థిక|శాత దిగుబడి|జీవిత చక్ర అంచనా|హరిత రసాయన|அணுச் சிக்கனம்|சதவீத விளைச்சல்|வாழ்க்கைச் சுழற்சி மதிப்பீடு|பசுமை வேதியியல்|ಪರಮಾಣು ಮಿತವ್ಯಯ|ಶೇಕಡಾ ಇಳುವರಿ|ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ|ಹಸಿರು ರಸಾಯನಶಾಸ್ತ್ರ',kw:'gc',s:12}],
formula:'atom economy = Mr(useful) ÷ Mr(all reactants) × 100 % &nbsp;·&nbsp; yield = actual ÷ theoretical × 100 %',
params:{ m:{l:'p.m',choice:MODES}, rx:{l:'p.rx',choice:RXS}, g:{l:'p.g',u:'g',min:1,max:500,step:1,kind:'mass'}, y:{l:'p.y',u:'%',min:1,max:100,step:1}, n:{l:'p.n',u:'',min:1,max:200,step:1} },
examples:[
  {id:'sugar',set:{m:MODES[0],rx:RXS[1],g:180,y:80,n:10}},
  {id:'hydrogen',set:{m:MODES[0],rx:RXS[5],g:16,y:70,n:10}},
  {id:'kiln',set:{m:MODES[1],rx:RXS[2],g:100,y:85,n:10}},
  {id:'furnace',set:{m:MODES[1],rx:RXS[3],g:320,y:90,n:10}},
  {id:'bags',set:{m:MODES[2],rx:RXS[0],g:28,y:95,n:50}},
  {id:'bottle',set:{m:MODES[3],rx:RXS[0],g:28,y:95,n:20}},
  {id:'fuel',set:{m:MODES[4],rx:RXS[0],g:28,y:95,n:10}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.m'),tx('mode.'+r.mode)]];
  if(r.mode==='lca') return v.concat([[tx('p.n'),String(r.n)],[tx('b.pl'),fmt(BAG.pl)+' / '+tx('u.use')],[tx('b.pa'),fmt(BAG.pa)+' / '+tx('u.use')],[tx('b.co'),'270 ÷ '+r.n+' = '+fmt(r.co)+' / '+tx('u.use')],[tx('v.be'),String(r.be)]]);
  if(r.mode==='reuse') return v.concat([[tx('p.n'),String(r.n)],[tx('o.new'),fmt(r.tNew)],[tx('o.rec'),fmt(r.tRec)],[tx('o.reu'),fmt(r.tReu)]]);
  return v.concat([[tx('p.rx'),r.R.eq],[tx('v.ae'),r.R.use+' ÷ '+r.R.all+' × 100 = '+fmt(r.ae,1)+' %'],[tx('v.th'),fmt(r.th)+' g'],[tx('v.act'),fmt(r.act)+' g ('+fmt(r.y)+' %)']]); },
simple(p,r,ex){ const md=r.mode, out=[], own={sugar:'ae',hydrogen:'ae',kiln:'yield',furnace:'yield',bags:'lca',bottle:'reuse',fuel:'res'}[ex.id]===md,
    RW=['ethene + water → ethanol','sugar → ethanol + carbon dioxide','limestone → quicklime + carbon dioxide','iron ore + carbon monoxide → iron + carbon dioxide','nitrogen + hydrogen → ammonia','methane + steam → carbon monoxide + hydrogen'],
    IN=['ethene','sugar','limestone','iron ore','nitrogen','methane'], OUT=['ethanol','ethanol','quicklime','iron','ammonia','hydrogen'], i=r.i, R=r.R;
  if(md==='ae'||md==='yield'){
    out.push((own?{sugar:'A fuel plant turns sugar into ethanol, a fuel.',hydrogen:'A refinery makes hydrogen from natural gas (methane).',kiln:'A lime kiln heats limestone to make quicklime for cement.',furnace:'A blast furnace makes iron from iron ore.'}[ex.id]+' ':'')
      +`The reaction on the board: ${RW[i]} (${R.eq}). The useful product is ${OUT[i]}.`);
    if(md==='ae'){ out.push('<b>Atom economy</b> asks: of all the atoms that go in, what share ends up in the product we want? The rest is waste. <b>Green chemistry</b> tries to waste as little as possible.');
      out.push(`From the equation, the useful part weighs ${R.use} out of ${R.all} for everything that goes in: ${R.use} ÷ ${R.all} × 100 = <b>${fmt(r.ae,1)}%</b>.`+(r.ae>99.9?' Nothing is wasted: every atom ends up in the product.':` So ${fmt(r.waste,1)}% of the atoms end up as waste or by-products.`)); }
    else { out.push('<b>Percentage yield</b> = what you really made ÷ the most you could make × 100. It is below 100% because some reactant does not react, some product is lost when pouring or filtering, and side reactions make other things.');
    }
    out.push(`${fmt(r.g)} g of ${IN[i]} could make at most ${fmt(r.th)} g of ${OUT[i]} (from the equation: ${fmt(r.g)} × ${R.use} ÷ ${R.m1}).`);
    out.push(`With ${/^(8|11$|18$)/.test(fmt(r.y))?'an':'a'} ${fmt(r.y)}% yield you really get ${fmt(r.th)} × ${fmt(r.y)} ÷ 100 = <b>${fmt(r.act)} g</b>.`+(r.y>=100?' A perfect 100% yield never quite happens in real factories.':''));
    out.push(md==='ae'?'Try it: pick another reaction and watch the green atom-economy bar grow or shrink.':'Try it: drag the yield and watch the blue bar fill the dashed box (the most you could make).'); }
  else if(md==='lca'){
    out.push(`${own?'Shopping bags: which is greenest? ':''}A <b>life-cycle assessment</b> adds up the harm a product does from start to end: getting raw materials, making it, using it, and throwing it away.`);
    out.push('On the board, harm is counted in "impact units". A plastic bag is about 2 per use and a paper bag 6. A cotton bag costs 270 to make, but it can be used many times.');
    out.push(`Used ${r.n} time${r.n>1?'s':''}, the cotton bag costs 270 ÷ ${r.n} ≈ <b>${fmt(r.co)} per use</b>. It needs at least ${r.be} uses to beat plastic (270 ÷ 2 = 135).`);
    out.push(r.n>=r.be?`${r.n} uses is enough: the cotton bag is now the greener choice.`:`${r.n} uses is not enough yet: the plastic bag still does less harm per use.`);
    out.push(`Try it: drag "number of uses" past ${r.be} and watch the cotton bag's bar drop below plastic.`); }
  else if(md==='reuse'){
    out.push(`${own?'Milk bottles at home. ':''}What is best for a glass bottle used ${r.n} time${r.n>1?'s':''}: a new one each time, recycling, or washing and refilling?`);
    out.push('<b>Reduce, reuse, recycle</b>: using less is best, reusing saves the most energy, and recycling still beats making new things from raw materials.');
    out.push(`Energy units: a new bottle each time costs 10 × ${r.n} = <b>${fmt(r.tNew)}</b>. Recycling costs 10 for the first, then 7 each: <b>${fmt(r.tRec)}</b>. Wash and refill: 10, then 1 each: <b>${fmt(r.tReu)}</b>.`);
    out.push(r.n<2?'With only one use, all three cost the same: 10.':`So refilling saves ${fmt(r.tNew-r.tReu)} units compared with new bottles.`);
    out.push('Try it: drag "number of uses" and watch the gap between the bars grow.'); }
  else {
    out.push(`${own?'Fuel ethanol can be made two ways. ':''}Ethanol from <b>crude oil</b> (via ethene), or from <b>sugar cane</b> (via sugar and yeast).`);
    out.push('A <b>finite</b> resource, like crude oil, will run out one day. A <b>renewable</b> one, like sugar cane, can be grown again every year.');
    out.push('From ethene: 46 ÷ 46 × 100 = 100% atom economy, nothing wasted. From sugar: 92 ÷ 180 × 100 ≈ 51.1%, because carbon dioxide is given off too.');
    out.push('So the oil route wastes fewer atoms but the oil runs out; the sugar route wastes more atoms but can go on for ever. Green choices often weigh both.');
    out.push('Try it: switch "what to show" to atom economy and test the other reactions.'); }
  return out; },
talk(p,r,ex){ const a={eq:r.R.eq,u:r.R.use,t:r.R.all,ae:fmt(r.ae,1),w:fmt(r.waste,1),g:fmt(r.g),th:fmt(r.th),act:fmt(r.act),y:fmt(r.y),n:r.n,co:fmt(r.co),be:r.be,tn:fmt(r.tNew),tr:fmt(r.tRec),tu:fmt(r.tReu)};
  const first=r.mode==='lca'?tx('t.lca',a):r.mode==='reuse'?tx('t.reuse',a):tx('t.ae',a);
  return [first,r.mode==='lca'||r.mode==='reuse'?tx('k.'+r.mode):tx('t.yield',a),tx(r.mode==='lca'||r.mode==='reuse'?'t.ae':'k.'+r.mode,a),tx('q.'+r.mode),tx('x.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const md=r.mode, done=t>=999, u=done?1:(t%5)/5, grow=done?1:clamp(u*1.6,0.1,1);
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+md),316,38,THEME.gold,15);
  // right: the chosen reaction's atom economy and yield
  if(md==='lca'||md==='reuse'){ label(c,tx('c.best'),788,38,THEME.gold,15);
    [['cl.red','#43a047'],['cl.reu','#7cb342'],['cl.rec','#ffb300'],['c.land','#e53935']].forEach(([k,col],i)=>{ const w=240-i*44, on=(md==='reuse'&&i>0&&i<3)||(md==='lca'&&i<2); c.fillStyle=col; c.globalAlpha=on?0.9:0.45; rr(c,788-w/2,80+i*80,w,58,10); c.fill(); c.globalAlpha=1; label(c,(i+1)+'. '+tx(k),788,109+i*80,THEME.ink,14); });
  } else {
  label(c,tx('c.green'),788,38,THEME.gold,15); label(c,r.R.eq,788,76,THEME.ink,13);
  label(c,tx('v.ae'),788,118,THEME.ink,13); bar(c,660,134,256,24,r.ae/100,THEME.good); label(c,fmt(r.ae,1)+' %',788,178,THEME.good,15);
  label(c,tx('v.yl'),788,222,THEME.ink,13); bar(c,660,238,256,24,r.y/100,'#42a5f5'); label(c,fmt(r.y)+' %',788,282,'#42a5f5',15);
  label(c,tx('c.waste',{w:fmt(r.waste,1)}),788,332,THEME.force,13); label(c,fmt(r.act)+' g / '+fmt(r.th)+' g',788,370,THEME.muted,13); }
  if(md==='ae'||md==='res'){
    if(md==='ae'){ label(c,r.R.eq,316,84,THEME.ink,17);
      const x0=60, w=500, f=r.R.use/r.R.all*grow; c.fillStyle='rgba(128,128,128,0.35)'; rr(c,x0,140,w,60,10); c.fill(); c.fillStyle=THEME.good; rr(c,x0,140,Math.max(10,w*f),60,10); c.fill();
      label(c,tx('c.all',{t:r.R.all}),316,226,THEME.ink,13); label(c,tx('c.useful',{u:r.R.use}),x0+Math.max(80,w*f/2),170,THEME.ink,13);
      for(let k=0;k<12;k++){ const useful=k<Math.round(12*r.R.use/r.R.all), x=70+k*42, y=290+(done?0:Math.sin(t*2+k)*5); c.fillStyle=useful?THEME.good:'#9e9e9e'; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); }
      label(c,'● '+tx('c.keep'),190,340,THEME.good,13); label(c,'● '+tx('c.lost'),440,340,THEME.muted,13); label(c,'AE = '+fmt(r.ae,1)+' %',316,396,THEME.gold,18); }
    else { [[160,'c.oil','🛢️',100,'c.oilb'],[470,'c.cane','🌾',51.1,'c.caneb']].forEach(([x,k1,e,a,k2],j)=>{ c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(e,x,110+(done?0:Math.sin(t*2+j)*4));
        label(c,tx(k1),x,160,j?THEME.good:THEME.force,14); label(c,j?tx('c.renew'):tx('c.finite'),x,190,THEME.muted,13); bar(c,x-110,220,220,22,a/100*grow,THEME.good); label(c,'AE '+fmt(a,1)+' %',x,262,THEME.ink,13);
        label(c,tx(k2),x,300,THEME.ink,12); label(c,tx(k2+'2'),x,328,THEME.muted,12); label(c,j?'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂':'C₂H₄ + H₂O → C₂H₅OH',x,370,THEME.ink,12); }); }
  } else if(md==='yield'){
    const x=90, w=440, fy=r.y/100*grow; label(c,tx('c.th',{th:fmt(r.th)}),316,90,THEME.ink,14); c.strokeStyle=THEME.ink; c.setLineDash([8,6]); c.lineWidth=3; rr(c,x,110,w,60,10); c.stroke(); c.setLineDash([]);
    c.fillStyle='#42a5f5'; rr(c,x,110,Math.max(10,w*fy),60,10); c.fill(); label(c,tx('c.act',{a:fmt(r.act)}),316,196,'#42a5f5',14);
    label(c,fmt(r.act)+' ÷ '+fmt(r.th)+' × 100 = '+fmt(r.y)+' %',316,236,THEME.gold,16);
    ['c.why1','c.why2','c.why3'].forEach((k,i)=>label(c,'• '+tx(k),316,290+i*36,THEME.ink,13));
  } else if(md==='lca'){
    const S=['c.st1','c.st2','c.st3','c.st4'], SC=['#8d6e63','#ffb74d','#4fc3f7','#9e9e9e'], vals=[['pl',BAG.pl],['pa',BAG.pa],['co',r.co]], mx=Math.max(BAG.pa,r.co,BAG.pl)*1.1, base=360;
    vals.forEach(([k,v],j)=>{ const x=90+j*170, h=v/mx*240*grow; let y=base; SPLIT[k].forEach((f,si)=>{ const hh=h*f; c.fillStyle=SC[si]; c.fillRect(x,y-hh,90,hh); y-=hh; });
      label(c,tx('b.'+k),x+45,base+20,THEME.ink,13); label(c,fmt(v)+' / '+tx('u.use'),x+45,Math.max(70,base-h-16),THEME.ink,13); });
    S.forEach((k,i)=>{ c.fillStyle=SC[i]; c.fillRect(40+i*140,400,14,14); label(c,tx(k),112+i*140,407,THEME.muted,11); });
    label(c,tx('c.uses',{n:r.n,be:r.be}),316,70,r.n>=r.be?THEME.good:THEME.force,13);
  } else {
    const vals=[['o.new',r.tNew,'#ef5350'],['o.rec',r.tRec,'#ffb74d'],['o.reu',r.tReu,THEME.good]], mx=Math.max(r.tNew,1)*1.05, base=350;
    vals.forEach(([k,v,col],j)=>{ const x=80+j*170, h=v/mx*250*grow; c.fillStyle=col; rr(c,x,base-h,110,Math.max(4,h),8); c.fill(); label(c,tx(k),x+55,base+22,THEME.ink,13); label(c,fmt(v),x+55,Math.max(70,base-h-16),THEME.ink,14); });
    label(c,tx('c.trips',{n:r.n}),316,400,THEME.muted,13);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  const sum=md==='lca'?tx('c.suml',{n:r.n,co:fmt(r.co)}):md==='reuse'?tx('c.sumr',{n:r.n,tn:fmt(r.tNew),tr:fmt(r.tRec),tu:fmt(r.tReu)}):tx('c.sum',{ae:fmt(r.ae,1),y:fmt(r.y),act:fmt(r.act)});
  c.fillText(sum,480,486,900);
},
problems(p,r,ex){ const cur={from:true};
  if(r.mode==='lca'){ cur.q=tx('q1l',{n:r.n}); cur.steps=['270 ÷ '+r.n+' = '+fmt(r.co),'270 ÷ 2 = 135 → '+r.be]; cur.ans=tx('a1l',{co:fmt(r.co),be:r.be}); }
  else if(r.mode==='reuse'){ cur.q=tx('q1r',{n:r.n}); cur.steps=['10 × '+r.n+' = '+fmt(r.tNew),'10 + 7 × '+(r.n-1)+' = '+fmt(r.tRec),'10 + 1 × '+(r.n-1)+' = '+fmt(r.tReu)]; cur.ans=tx('a1r',{tn:fmt(r.tNew),tr:fmt(r.tRec),tu:fmt(r.tReu)}); }
  else { cur.q=tx('q1',{eq:r.R.eq,u:r.R.use,t:r.R.all,g:fmt(r.g),th:fmt(r.th),act:fmt(r.act)}); cur.steps=[r.R.use+' ÷ '+r.R.all+' × 100 = '+fmt(r.ae,1)+' %',fmt(r.act)+' ÷ '+fmt(r.th)+' × 100 = '+fmt(r.y)+' %']; cur.ans=tx('a1',{ae:fmt(r.ae,1),y:fmt(r.y)}); }
  const th=pick([20,40,50,80,200]), fr=pick([0.6,0.75,0.8,0.9]), ac=th*fr;
  const q2={q:tx('q2',{th,a:fmt(ac)}),steps:[fmt(ac)+' ÷ '+th+' × 100 = '+fmt(fr*100)+' %',tx('s2')],ans:fmt(fr*100)+' %'};
  const k=pick([0,1,2,3,4,5]), R=RX[k];
  const q3={q:tx('q3',{eq:R.eq,u:R.use,t:R.all}),steps:[tx('s3'),R.use+' ÷ '+R.all+' × 100 = '+fmt(100*R.use/R.all,1)+' %'],ans:fmt(100*R.use/R.all,1)+' %'};
  const k4=pick(['1','2','3','4','5','6']), c4={1:'reu',2:'rec',3:'red',4:'reu',5:'rec',6:'red'}[k4];
  const q4={q:tx('q4',{s:tx('rr.'+k4)}),steps:[tx('s4a'),tx('s4b')],ans:tx('cl.'+c4)};
  const k5=pick(['oil','gas','cane','wood','ore','cotton']), fin=['oil','gas','ore'].includes(k5);
  const q5={q:tx('q5',{s:tx('rs.'+k5)}),steps:[tx('s5a'),tx('s5b')],ans:tx(fin?'c.finite':'c.renew')};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const ri=R1K.findIndex(k=>has(q,KW[k])); if(ri>=0) setP('rx',RXS[ri],tx('p.rx')+' = '+RXS[ri]);
  const ms=x.byKind('mass')[0]; if(ms){ setP('g',ms.v*ms.f*1000); }
  const after=n=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
  nums.filter(n=>!n.kind).forEach(n=>{ const a=after(n); if(/^(%|percent|por ?ciento|प्रतिशत|శాతం|சதவீ|ಶೇ)/.test(a)){ n.kind='used'; setP('y',n.v); } else if(has(a.split(/\d/)[0].slice(0,24),KW.uses)){ n.kind='used'; setP('n',n.v); } }); },
tests:[
  ["en","atom economy of making ethanol by fermentation of sugar","sugar",{"m":"⚛️ %","rx":"C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"}],
  ["en","atom economy of hydrogen from methane and steam","hydrogen",{"m":"⚛️ %","rx":"CH₄ + H₂O → CO + 3H₂"}],
  ["en","percentage yield of quicklime from 200 g of limestone in a lime kiln, 85% yield","kiln",{"m":"⚖️ %","g":200,"y":85}],
  ["en","percentage yield of iron in a blast furnace, 320 g of iron oxide","furnace",{"m":"⚖️ %","rx":"Fe₂O₃ + 3CO → 2Fe + 3CO₂","g":320}],
  ["en","life cycle assessment of shopping bags: cotton bag used 100 times","bags",{"m":"🛍️ 1 · 2 · 3 · 4","n":100}],
  ["en","reuse or recycle glass milk bottles: 30 trips","bottle",{"m":"🔁 ♻️","n":30}],
  ["en","green chemistry: ethanol from crude oil vs sugar cane, finite vs renewable","fuel",{"m":"🛢️ 🌱"}],
  ["es","economía atómica del etanol por fermentación del azúcar","sugar",{"m":"⚛️ %"}],
  ["es","análisis del ciclo de vida de bolsas de la compra: bolsa de algodón usada 150 veces","bags",{"m":"🛍️ 1 · 2 · 3 · 4","n":150}],
  ["hi","चूने के भट्ठे में चूना पत्थर से बिना बुझे चूने की प्रतिशत लब्धि, 90 प्रतिशत","kiln",{"m":"⚖️ %","y":90}],
  ["hi","काँच की दूध की बोतलें: पुन: उपयोग या पुनर्चक्रण, हरित रसायन","bottle",{"m":"🔁 ♻️"}],
  ["te","చక్కెర కిణ్వనంతో ఇథనాల్ పరమాణు ఆర్థికత","sugar",{"m":"⚛️ %"}],
  ["te","హరిత రసాయన శాస్త్రం: ముడి చమురు నుంచి లేదా చెరకు నుంచి ఇథనాల్","fuel",{"m":"🛢️ 🌱"}],
  ["ta","ஊது உலையில் இரும்பின் சதவீத விளைச்சல்","furnace",{"m":"⚖️ %"}],
  ["ta","கடைப் பைகளின் வாழ்க்கைச் சுழற்சி மதிப்பீடு","bags",{"m":"🛍️ 1 · 2 · 3 · 4"}],
  ["kn","ಮೀಥೇನ್ ಮತ್ತು ಹಬೆಯಿಂದ ಹೈಡ್ರೋಜನ್: ಪರಮಾಣು ಮಿತವ್ಯಯ","hydrogen",{"m":"⚛️ %"}],
  ["kn","ಗಾಜಿನ ಹಾಲಿನ ಬಾಟಲಿ: ಮರುಬಳಕೆ ಅಥವಾ ಪುನರ್ಚಕ್ರೀಕರಣ, ಹಸಿರು ರಸಾಯನಶಾಸ್ತ್ರ","bottle",{"m":"🔁 ♻️"}]
],
i18n:{
 en:{
  "c.best":"best first","c.land":"landfill",
  "name":"Green Chemistry: Atom Economy, Yield & Life Cycles",
  "fsub":"atom economy shows how much of the reactants ends up in the useful product; percentage yield shows how much product you really got; a life-cycle assessment adds up a product's impact from raw materials to disposal",
  "idea":"A green process wastes as little as possible. Atom economy = mass of useful product ÷ mass of all reactants × 100 %, straight from the balanced equation. Percentage yield = actual mass made ÷ theoretical mass × 100 %; it is less than 100 % because reactions may not finish, product is lost when separating, or side reactions happen. A life-cycle assessment (LCA) looks at four stages: raw materials, making, using and disposal. Reusing usually saves more than recycling, and renewable resources can be regrown while finite ones run out.",
  "p.m":"what to show","p.rx":"reaction","p.g":"mass of reactant","p.y":"percentage yield","p.n":"number of uses",
  "mode.ae":"atom economy","mode.yield":"percentage yield","mode.lca":"life-cycle assessment","mode.reuse":"reuse or recycle?","mode.res":"finite or renewable?",
  "ex.sugar":"🍬 Ethanol from sugar (fuel plant)","ex.hydrogen":"⛽ Hydrogen from natural gas (refinery)","ex.kiln":"🏭 Quicklime from limestone (lime kiln)","ex.furnace":"🔥 Iron in a blast furnace (steelworks)","ex.bags":"🛍️ Shopping bags: plastic, paper or cotton? (market)","ex.bottle":"🥛 Milk bottles: reuse or recycle? (home)","ex.fuel":"🌾 Ethanol: crude oil or sugar cane?",
  "v.ae":"atom economy","v.yl":"percentage yield","v.th":"theoretical mass","v.act":"mass actually made","v.be":"cotton bag uses to beat plastic","u.use":"use",
  "b.pl":"plastic bag","b.pa":"paper bag","b.co":"cotton bag","o.new":"new bottle each time","o.rec":"recycle each time","o.reu":"wash and refill",
  "t.ae":"In {eq} the useful product has Mr {u} out of {t} for all the reactants: atom economy = {ae} %. The other {w} % of atoms end up as waste or by-products.",
  "t.yield":"{g} g of reactant could make {th} g in theory, but only {act} g was made: yield = {act} ÷ {th} × 100 = {y} %.",
  "t.lca":"A cotton bag costs about 270 impact units to make; used {n} times that is {co} per use. A plastic bag is about 2 per use, so the cotton bag needs at least {be} uses to be better.",
  "t.reuse":"For {n} uses: a new bottle each time costs {tn} energy units, recycling costs {tr}, and washing and refilling costs only {tu}.",
  "k.ae":"High atom economy means less waste, fewer raw materials and often more profit. Reactions with one product (like making ammonia) have 100 % atom economy.",
  "k.yield":"Yield is below 100 % because the reaction may be reversible, some product is lost when it is filtered or poured, and side reactions make other products.",
  "k.lca":"An LCA looks at four stages: getting the raw materials, making the product, using it, and getting rid of it. Some parts are hard to measure, so LCAs can be biased.",
  "k.reuse":"Reduce, reuse, recycle: using less is best, reusing saves the most energy, and recycling still beats making new from raw materials.",
  "k.res":"Crude oil is finite: it will run out. Sugar cane is renewable: it can be grown again. Making ethanol from ethene has 100 % atom economy, but from sugar it is renewable.",
  "q.ae":"Ask: can a reaction have 100 % atom economy but a low yield?","q.yield":"Ask: why can a yield never be more than 100 %? What does 105 % tell you?","q.lca":"Ask: who might want to leave a stage out of an LCA, and why?","q.reuse":"Ask: why is reusing better than recycling for glass bottles?","q.res":"Ask: is ethanol from sugar cane completely carbon neutral?",
  "x.sugar":"Brazil makes fuel ethanol from sugar cane; India blends ethanol from sugar cane into petrol.","x.hydrogen":"Most hydrogen today comes from natural gas and steam, which also makes a lot of carbon monoxide and carbon dioxide.","x.kiln":"Lime kilns heat limestone to about 900 °C. Quicklime is used in cement, steel making and treating acidic soil.","x.furnace":"A blast furnace runs day and night for years; the carbon dioxide made is a big part of steel's carbon footprint.","x.bags":"These are example numbers in the style of real LCA studies: a cotton bag must be reused many times before it beats a thin plastic bag.","x.bottle":"Milk is still delivered in refillable glass bottles in some towns; each bottle can make dozens of trips.","x.fuel":"Fermentation works at about 30 °C with yeast; ethene hydration needs about 300 °C, high pressure and a catalyst.",
  "c.green":"how green is it?","c.waste":"atoms wasted: {w} %","c.all":"all reactants: Mr {t}","c.useful":"useful: {u}","c.keep":"atoms in useful product","c.lost":"atoms wasted",
  "c.oil":"crude oil → ethene","c.cane":"sugar cane → sugar","c.finite":"finite","c.renew":"renewable","c.oilb":"continuous, fast","c.oilb2":"300 °C, high pressure","c.caneb":"batch, slow","c.caneb2":"30 °C, yeast",
  "c.th":"theoretical: {th} g","c.act":"actual: {a} g","c.why1":"the reaction may be reversible","c.why2":"some product is lost when separating","c.why3":"side reactions make other products",
  "c.st1":"raw materials","c.st2":"making","c.st3":"use","c.st4":"disposal","c.uses":"{n} uses (cotton beats plastic from {be})","c.trips":"energy units for {n} uses",
  "c.sum":"atom economy {ae} % · yield {y} % · made {act} g","c.suml":"{n} uses: cotton bag {co} per use","c.sumr":"{n} uses: new {tn} · recycle {tr} · reuse {tu}",
  "q1":"For {eq}, the useful product has Mr {u} and all the reactants have Mr {t}. {g} g of reactant could make {th} g, but {act} g was made. Find the atom economy and the percentage yield.",
  "a1":"atom economy {ae} %; yield {y} %",
  "q1l":"A cotton bag costs 270 impact units to make and a plastic bag costs 2 per use. Find the cotton bag's impact per use after {n} uses, and the uses needed to beat plastic.","a1l":"{co} per use; at least {be} uses",
  "q1r":"A new glass bottle costs 10 energy units, recycling it into a new one costs 7, and washing and refilling costs 1. Find the total for {n} uses for each choice.","a1r":"new {tn}, recycle {tr}, reuse {tu}",
  "q2":"A reaction could make {th} g of product, but only {a} g was collected. What is the percentage yield?","s2":"percentage yield = actual ÷ theoretical × 100",
  "q3":"Find the atom economy of {eq}. The useful product has Mr {u}; all the reactants together have Mr {t}.","s3":"atom economy = Mr(useful product) ÷ Mr(all reactants) × 100",
  "q4":"Reduce, reuse or recycle? “{s}”","s4a":"Reduce: use less. Reuse: use the same thing again.","s4b":"Recycle: break it down and make something new.",
  "rr.1":"refilling a glass milk bottle","rr.2":"melting old cans to make new cans","rr.3":"buying loose fruit instead of packed fruit","rr.4":"using an old jar as a pencil pot","rr.5":"turning plastic bottles into fleece","rr.6":"printing on both sides of the paper",
  "cl.reu":"reuse","cl.rec":"recycle","cl.red":"reduce",
  "q5":"Finite or renewable? {s}","s5a":"Finite resources took millions of years to form and will run out.","s5b":"Renewable resources can be grown or replaced in a human lifetime.",
  "rs.oil":"crude oil","rs.gas":"natural gas","rs.cane":"sugar cane","rs.wood":"wood from a managed forest","rs.ore":"copper ore","rs.cotton":"cotton"
 },
 es:{
  "c.best":"lo mejor primero","c.land":"vertedero",
  "name":"Química verde: economía atómica, rendimiento y ciclo de vida",
  "fsub":"la economía atómica indica cuánto de los reactivos acaba en el producto útil; el rendimiento porcentual, cuánto producto se obtuvo de verdad; un análisis del ciclo de vida suma el impacto de un producto desde las materias primas hasta que se desecha",
  "idea":"Un proceso verde desperdicia lo mínimo. Economía atómica = masa del producto útil ÷ masa de todos los reactivos × 100 %, directamente de la ecuación ajustada. Rendimiento porcentual = masa obtenida ÷ masa teórica × 100 %; es menor que 100 % porque la reacción puede no completarse, se pierde producto al separarlo o hay reacciones secundarias. Un análisis del ciclo de vida (ACV) estudia cuatro etapas: materias primas, fabricación, uso y eliminación. Reutilizar suele ahorrar más que reciclar, y los recursos renovables se pueden regenerar, mientras que los finitos se agotan.",
  "p.m":"qué mostrar","p.rx":"reacción","p.g":"masa de reactivo","p.y":"rendimiento porcentual","p.n":"número de usos",
  "mode.ae":"economía atómica","mode.yield":"rendimiento porcentual","mode.lca":"análisis del ciclo de vida","mode.reuse":"¿reutilizar o reciclar?","mode.res":"¿finito o renovable?",
  "ex.sugar":"🍬 Etanol a partir de azúcar (planta de combustible)","ex.hydrogen":"⛽ Hidrógeno a partir de gas natural (refinería)","ex.kiln":"🏭 Cal viva a partir de caliza (horno de cal)","ex.furnace":"🔥 Hierro en un alto horno (acería)","ex.bags":"🛍️ Bolsas de la compra: ¿plástico, papel o algodón? (mercado)","ex.bottle":"🥛 Botellas de leche: ¿reutilizar o reciclar? (casa)","ex.fuel":"🌾 Etanol: ¿petróleo o caña de azúcar?",
  "v.ae":"economía atómica","v.yl":"rendimiento porcentual","v.th":"masa teórica","v.act":"masa obtenida","v.be":"usos de la bolsa de algodón para superar al plástico","u.use":"uso",
  "b.pl":"bolsa de plástico","b.pa":"bolsa de papel","b.co":"bolsa de algodón","o.new":"botella nueva cada vez","o.rec":"reciclar cada vez","o.reu":"lavar y rellenar",
  "t.ae":"En {eq} el producto útil tiene Mr {u} de un total de {t} para todos los reactivos: economía atómica = {ae} %. El otro {w} % de los átomos acaba como residuo o subproducto.",
  "t.yield":"{g} g de reactivo podrían dar {th} g en teoría, pero solo se obtuvieron {act} g: rendimiento = {act} ÷ {th} × 100 = {y} %.",
  "t.lca":"Fabricar una bolsa de algodón cuesta unas 270 unidades de impacto; usada {n} veces son {co} por uso. Una bolsa de plástico cuesta unas 2 por uso, así que la de algodón necesita al menos {be} usos para ser mejor.",
  "t.reuse":"Para {n} usos: una botella nueva cada vez cuesta {tn} unidades de energía, reciclar cuesta {tr} y lavar y rellenar solo {tu}.",
  "k.ae":"Una economía atómica alta significa menos residuos, menos materias primas y, a menudo, más beneficio. Las reacciones con un solo producto (como la del amoníaco) tienen un 100 % de economía atómica.",
  "k.yield":"El rendimiento es menor que 100 % porque la reacción puede ser reversible, se pierde producto al filtrar o trasvasar y hay reacciones secundarias que forman otros productos.",
  "k.lca":"Un ACV estudia cuatro etapas: obtener las materias primas, fabricar el producto, usarlo y desecharlo. Algunas partes son difíciles de medir, así que un ACV puede estar sesgado.",
  "k.reuse":"Reducir, reutilizar, reciclar: usar menos es lo mejor, reutilizar ahorra más energía y reciclar sigue siendo mejor que fabricar con materias primas nuevas.",
  "k.res":"El petróleo es finito: se agotará. La caña de azúcar es renovable: se puede volver a cultivar. El etanol a partir de eteno tiene un 100 % de economía atómica, pero el del azúcar es renovable.",
  "q.ae":"Pregunta: ¿puede una reacción tener un 100 % de economía atómica y un rendimiento bajo?","q.yield":"Pregunta: ¿por qué un rendimiento nunca supera el 100 %? ¿Qué indica un 105 %?","q.lca":"Pregunta: ¿a quién le podría interesar dejar fuera una etapa del ACV, y por qué?","q.reuse":"Pregunta: ¿por qué reutilizar es mejor que reciclar en las botellas de vidrio?","q.res":"Pregunta: ¿el etanol de caña de azúcar es totalmente neutro en carbono?",
  "x.sugar":"Brasil produce etanol combustible a partir de caña de azúcar; la India lo mezcla con la gasolina.","x.hydrogen":"Hoy casi todo el hidrógeno sale del gas natural y del vapor, lo que también produce mucho monóxido y dióxido de carbono.","x.kiln":"Los hornos de cal calientan la caliza a unos 900 °C. La cal viva se usa en el cemento, en la siderurgia y para corregir suelos ácidos.","x.furnace":"Un alto horno funciona día y noche durante años; el dióxido de carbono que produce es gran parte de la huella del acero.","x.bags":"Son números de ejemplo al estilo de estudios reales de ACV: una bolsa de algodón debe reutilizarse muchas veces para superar a una bolsa de plástico fina.","x.bottle":"En algunos pueblos la leche aún se reparte en botellas de vidrio retornables; cada botella hace decenas de viajes.","x.fuel":"La fermentación funciona a unos 30 °C con levadura; la hidratación del eteno necesita unos 300 °C, alta presión y un catalizador.",
  "c.green":"¿qué tan verde es?","c.waste":"átomos desperdiciados: {w} %","c.all":"todos los reactivos: Mr {t}","c.useful":"útil: {u}","c.keep":"átomos en el producto útil","c.lost":"átomos desperdiciados",
  "c.oil":"petróleo → eteno","c.cane":"caña → azúcar","c.finite":"finito","c.renew":"renovable","c.oilb":"continuo, rápido","c.oilb2":"300 °C, alta presión","c.caneb":"por lotes, lento","c.caneb2":"30 °C, levadura",
  "c.th":"teórico: {th} g","c.act":"obtenido: {a} g","c.why1":"la reacción puede ser reversible","c.why2":"se pierde producto al separarlo","c.why3":"reacciones secundarias dan otros productos",
  "c.st1":"materias primas","c.st2":"fabricación","c.st3":"uso","c.st4":"eliminación","c.uses":"{n} usos (el algodón gana desde {be})","c.trips":"unidades de energía para {n} usos",
  "c.sum":"economía atómica {ae} % · rendimiento {y} % · obtenido {act} g","c.suml":"{n} usos: bolsa de algodón {co} por uso","c.sumr":"{n} usos: nueva {tn} · reciclar {tr} · reutilizar {tu}",
  "q1":"En {eq}, el producto útil tiene Mr {u} y todos los reactivos Mr {t}. {g} g de reactivo podrían dar {th} g, pero se obtuvieron {act} g. Halla la economía atómica y el rendimiento porcentual.",
  "a1":"economía atómica {ae} %; rendimiento {y} %",
  "q1l":"Fabricar una bolsa de algodón cuesta 270 unidades de impacto y una de plástico cuesta 2 por uso. Halla el impacto por uso de la de algodón tras {n} usos y los usos necesarios para superar al plástico.","a1l":"{co} por uso; al menos {be} usos",
  "q1r":"Una botella de vidrio nueva cuesta 10 unidades de energía, reciclarla en otra cuesta 7 y lavarla y rellenarla cuesta 1. Halla el total de {n} usos para cada opción.","a1r":"nueva {tn}, reciclar {tr}, reutilizar {tu}",
  "q2":"Una reacción podría dar {th} g de producto, pero solo se recogieron {a} g. ¿Cuál es el rendimiento porcentual?","s2":"rendimiento porcentual = obtenido ÷ teórico × 100",
  "q3":"Halla la economía atómica de {eq}. El producto útil tiene Mr {u}; todos los reactivos juntos tienen Mr {t}.","s3":"economía atómica = Mr(producto útil) ÷ Mr(todos los reactivos) × 100",
  "q4":"¿Reducir, reutilizar o reciclar? «{s}»","s4a":"Reducir: usar menos. Reutilizar: volver a usar lo mismo.","s4b":"Reciclar: deshacerlo y fabricar algo nuevo.",
  "rr.1":"rellenar una botella de leche de vidrio","rr.2":"fundir latas viejas para hacer latas nuevas","rr.3":"comprar fruta suelta en vez de envasada","rr.4":"usar un frasco viejo como lapicero","rr.5":"convertir botellas de plástico en forro polar","rr.6":"imprimir por las dos caras del papel",
  "cl.reu":"reutilizar","cl.rec":"reciclar","cl.red":"reducir",
  "q5":"¿Finito o renovable? {s}","s5a":"Los recursos finitos tardaron millones de años en formarse y se agotarán.","s5b":"Los renovables se pueden cultivar o reponer durante una vida humana.",
  "rs.oil":"petróleo","rs.gas":"gas natural","rs.cane":"caña de azúcar","rs.wood":"madera de un bosque gestionado","rs.ore":"mineral de cobre","rs.cotton":"algodón"
 },
 hi:{
  "c.best":"सबसे अच्छा पहले","c.land":"कचरा भराव स्थल",
  "name":"हरित रसायन: परमाणु अर्थव्यवस्था, लब्धि और जीवन चक्र",
  "fsub":"परमाणु अर्थव्यवस्था बताती है कि अभिकारकों का कितना भाग उपयोगी उत्पाद में पहुँचा; प्रतिशत लब्धि बताती है कि वास्तव में कितना उत्पाद मिला; जीवन चक्र मूल्यांकन कच्चे माल से निपटान तक किसी उत्पाद का प्रभाव जोड़ता है",
  "idea":"हरित प्रक्रिया कम से कम बर्बादी करती है। परमाणु अर्थव्यवस्था = उपयोगी उत्पाद का द्रव्यमान ÷ सभी अभिकारकों का द्रव्यमान × 100 %, जो संतुलित समीकरण से सीधे मिलती है। प्रतिशत लब्धि = वास्तव में बना द्रव्यमान ÷ सैद्धांतिक द्रव्यमान × 100 %; यह 100 % से कम होती है क्योंकि अभिक्रिया पूरी न हो, अलग करते समय उत्पाद खो जाए, या पार्श्व अभिक्रियाएँ हों। जीवन चक्र मूल्यांकन चार चरण देखता है: कच्चा माल, निर्माण, उपयोग और निपटान। पुन: उपयोग प्रायः पुनर्चक्रण से अधिक बचत करता है; नवीकरणीय संसाधन फिर उगाए जा सकते हैं, सीमित संसाधन खत्म हो जाते हैं।",
  "p.m":"क्या दिखाएँ","p.rx":"अभिक्रिया","p.g":"अभिकारक का द्रव्यमान","p.y":"प्रतिशत लब्धि","p.n":"उपयोग की संख्या",
  "mode.ae":"परमाणु अर्थव्यवस्था","mode.yield":"प्रतिशत लब्धि","mode.lca":"जीवन चक्र मूल्यांकन","mode.reuse":"पुन: उपयोग या पुनर्चक्रण?","mode.res":"सीमित या नवीकरणीय?",
  "ex.sugar":"🍬 चीनी से एथेनॉल (ईंधन संयंत्र)","ex.hydrogen":"⛽ प्राकृतिक गैस से हाइड्रोजन (रिफ़ाइनरी)","ex.kiln":"🏭 चूना पत्थर से बिना बुझा चूना (चूने का भट्ठा)","ex.furnace":"🔥 वात्या भट्टी में लोहा (इस्पात कारखाना)","ex.bags":"🛍️ थैले: प्लास्टिक, कागज़ या सूती? (बाज़ार)","ex.bottle":"🥛 दूध की बोतलें: पुन: उपयोग या पुनर्चक्रण? (घर)","ex.fuel":"🌾 एथेनॉल: कच्चा तेल या गन्ना?",
  "v.ae":"परमाणु अर्थव्यवस्था","v.yl":"प्रतिशत लब्धि","v.th":"सैद्धांतिक द्रव्यमान","v.act":"वास्तव में बना द्रव्यमान","v.be":"प्लास्टिक से आगे निकलने को सूती थैले के उपयोग","u.use":"उपयोग",
  "b.pl":"प्लास्टिक थैला","b.pa":"कागज़ का थैला","b.co":"सूती थैला","o.new":"हर बार नई बोतल","o.rec":"हर बार पुनर्चक्रण","o.reu":"धोकर फिर भरना",
  "t.ae":"{eq} में उपयोगी उत्पाद का Mr {u} है और सभी अभिकारकों का {t}: परमाणु अर्थव्यवस्था = {ae} %। बाकी {w} % परमाणु अपशिष्ट या उप-उत्पाद बनते हैं।",
  "t.yield":"{g} g अभिकारक से सिद्धांततः {th} g बनना चाहिए, पर केवल {act} g बना: लब्धि = {act} ÷ {th} × 100 = {y} %।",
  "t.lca":"एक सूती थैला बनाने में लगभग 270 प्रभाव इकाइयाँ लगती हैं; {n} बार उपयोग पर प्रति उपयोग {co}। प्लास्टिक थैला लगभग 2 प्रति उपयोग है, इसलिए सूती थैले को बेहतर होने के लिए कम से कम {be} उपयोग चाहिए।",
  "t.reuse":"{n} उपयोगों के लिए: हर बार नई बोतल में {tn} ऊर्जा इकाइयाँ, पुनर्चक्रण में {tr}, और धोकर फिर भरने में केवल {tu}।",
  "k.ae":"अधिक परमाणु अर्थव्यवस्था का अर्थ है कम अपशिष्ट, कम कच्चा माल और प्रायः अधिक लाभ। एक ही उत्पाद वाली अभिक्रियाओं (जैसे अमोनिया बनाना) में यह 100 % होती है।",
  "k.yield":"लब्धि 100 % से कम होती है क्योंकि अभिक्रिया उत्क्रमणीय हो सकती है, छानते या उड़ेलते समय कुछ उत्पाद खो जाता है, और पार्श्व अभिक्रियाएँ दूसरे उत्पाद बनाती हैं।",
  "k.lca":"जीवन चक्र मूल्यांकन चार चरण देखता है: कच्चा माल पाना, उत्पाद बनाना, उसका उपयोग, और निपटान। कुछ भाग मापना कठिन है, इसलिए यह पक्षपाती भी हो सकता है।",
  "k.reuse":"कम करें, पुन: उपयोग करें, पुनर्चक्रण करें: कम उपयोग सबसे अच्छा, पुन: उपयोग सबसे अधिक ऊर्जा बचाता है, और पुनर्चक्रण भी नए कच्चे माल से बनाने से बेहतर है।",
  "k.res":"कच्चा तेल सीमित है: यह खत्म हो जाएगा। गन्ना नवीकरणीय है: इसे फिर उगाया जा सकता है। एथीन से एथेनॉल में परमाणु अर्थव्यवस्था 100 % है, पर चीनी वाला तरीका नवीकरणीय है।",
  "q.ae":"पूछें: क्या किसी अभिक्रिया की परमाणु अर्थव्यवस्था 100 % पर लब्धि कम हो सकती है?","q.yield":"पूछें: लब्धि 100 % से अधिक क्यों नहीं हो सकती? 105 % क्या बताता है?","q.lca":"पूछें: जीवन चक्र मूल्यांकन से कोई चरण कौन हटाना चाहेगा, और क्यों?","q.reuse":"पूछें: काँच की बोतलों के लिए पुन: उपयोग पुनर्चक्रण से बेहतर क्यों है?","q.res":"पूछें: क्या गन्ने का एथेनॉल पूरी तरह कार्बन-तटस्थ है?",
  "x.sugar":"ब्राज़ील गन्ने से ईंधन एथेनॉल बनाता है; भारत गन्ने के एथेनॉल को पेट्रोल में मिलाता है।","x.hydrogen":"आज अधिकांश हाइड्रोजन प्राकृतिक गैस और भाप से बनती है, जिसमें कार्बन मोनोऑक्साइड और कार्बन डाइऑक्साइड भी बहुत बनती है।","x.kiln":"चूने के भट्ठे चूना पत्थर को लगभग 900 °C तक गर्म करते हैं। बिना बुझा चूना सीमेंट, इस्पात और अम्लीय मिट्टी सुधारने में काम आता है।","x.furnace":"वात्या भट्टी वर्षों तक दिन-रात चलती है; उससे बनी कार्बन डाइऑक्साइड इस्पात के कार्बन पदचिह्न का बड़ा भाग है।","x.bags":"ये असली जीवन चक्र अध्ययनों जैसे उदाहरण अंक हैं: सूती थैले को पतले प्लास्टिक थैले से आगे निकलने के लिए कई बार उपयोग करना पड़ता है।","x.bottle":"कुछ कस्बों में आज भी दूध दोबारा भरी जाने वाली काँच की बोतलों में आता है; हर बोतल दर्जनों चक्कर लगाती है।","x.fuel":"किण्वन खमीर के साथ लगभग 30 °C पर होता है; एथीन के जलयोजन को लगभग 300 °C, उच्च दाब और उत्प्रेरक चाहिए।",
  "c.green":"यह कितना हरित है?","c.waste":"बर्बाद परमाणु: {w} %","c.all":"सभी अभिकारक: Mr {t}","c.useful":"उपयोगी: {u}","c.keep":"उपयोगी उत्पाद में परमाणु","c.lost":"बर्बाद परमाणु",
  "c.oil":"कच्चा तेल → एथीन","c.cane":"गन्ना → चीनी","c.finite":"सीमित","c.renew":"नवीकरणीय","c.oilb":"लगातार, तेज़","c.oilb2":"300 °C, उच्च दाब","c.caneb":"खेप में, धीमा","c.caneb2":"30 °C, खमीर",
  "c.th":"सैद्धांतिक: {th} g","c.act":"वास्तविक: {a} g","c.why1":"अभिक्रिया उत्क्रमणीय हो सकती है","c.why2":"अलग करते समय उत्पाद खोता है","c.why3":"पार्श्व अभिक्रियाएँ दूसरे उत्पाद बनाती हैं",
  "c.st1":"कच्चा माल","c.st2":"निर्माण","c.st3":"उपयोग","c.st4":"निपटान","c.uses":"{n} उपयोग (सूती {be} से आगे)","c.trips":"{n} उपयोगों की ऊर्जा इकाइयाँ",
  "c.sum":"परमाणु अर्थव्यवस्था {ae} % · लब्धि {y} % · बना {act} g","c.suml":"{n} उपयोग: सूती थैला प्रति उपयोग {co}","c.sumr":"{n} उपयोग: नई {tn} · पुनर्चक्रण {tr} · पुन: उपयोग {tu}",
  "q1":"{eq} में उपयोगी उत्पाद का Mr {u} और सभी अभिकारकों का Mr {t} है। {g} g अभिकारक से {th} g बन सकता था, पर {act} g बना। परमाणु अर्थव्यवस्था और प्रतिशत लब्धि ज्ञात करें।",
  "a1":"परमाणु अर्थव्यवस्था {ae} %; लब्धि {y} %",
  "q1l":"एक सूती थैला बनाने में 270 प्रभाव इकाइयाँ लगती हैं और प्लास्टिक थैला प्रति उपयोग 2। {n} उपयोग के बाद सूती थैले का प्रति उपयोग प्रभाव और प्लास्टिक से आगे निकलने के लिए उपयोग ज्ञात करें।","a1l":"प्रति उपयोग {co}; कम से कम {be} उपयोग",
  "q1r":"नई काँच की बोतल में 10 ऊर्जा इकाइयाँ, उसे पुनर्चक्रित कर नई बनाने में 7, और धोकर फिर भरने में 1 लगती है। हर विकल्प के लिए {n} उपयोगों का कुल ज्ञात करें।","a1r":"नई {tn}, पुनर्चक्रण {tr}, पुन: उपयोग {tu}",
  "q2":"एक अभिक्रिया से {th} g उत्पाद बन सकता था, पर केवल {a} g मिला। प्रतिशत लब्धि क्या है?","s2":"प्रतिशत लब्धि = वास्तविक ÷ सैद्धांतिक × 100",
  "q3":"{eq} की परमाणु अर्थव्यवस्था ज्ञात करें। उपयोगी उत्पाद का Mr {u} है; सभी अभिकारकों का कुल Mr {t} है।","s3":"परमाणु अर्थव्यवस्था = Mr(उपयोगी उत्पाद) ÷ Mr(सभी अभिकारक) × 100",
  "q4":"कम करना, पुन: उपयोग या पुनर्चक्रण? “{s}”","s4a":"कम करना: कम उपयोग। पुन: उपयोग: वही चीज़ फिर से उपयोग।","s4b":"पुनर्चक्रण: तोड़कर कुछ नया बनाना।",
  "rr.1":"काँच की दूध की बोतल फिर से भरना","rr.2":"पुराने डिब्बे पिघलाकर नए डिब्बे बनाना","rr.3":"पैक फल की जगह खुले फल खरीदना","rr.4":"पुराने जार को पेन-स्टैंड बनाना","rr.5":"प्लास्टिक बोतलों से ऊनी जैसा कपड़ा बनाना","rr.6":"कागज़ के दोनों ओर छापना",
  "cl.reu":"पुन: उपयोग","cl.rec":"पुनर्चक्रण","cl.red":"कम करना",
  "q5":"सीमित या नवीकरणीय? {s}","s5a":"सीमित संसाधन लाखों वर्षों में बने और खत्म हो जाएँगे।","s5b":"नवीकरणीय संसाधन मनुष्य के जीवनकाल में उगाए या बदले जा सकते हैं।",
  "rs.oil":"कच्चा तेल","rs.gas":"प्राकृतिक गैस","rs.cane":"गन्ना","rs.wood":"प्रबंधित वन की लकड़ी","rs.ore":"ताँबे का अयस्क","rs.cotton":"कपास"
 },
 te:{
  "c.best":"ముందుగా ఉత్తమమైనది","c.land":"చెత్త పూడిక స్థలం",
  "name":"హరిత రసాయన శాస్త్రం: పరమాణు ఆర్థికత, దిగుబడి, జీవిత చక్రం",
  "fsub":"చర్యాజనకాల్లో ఎంత భాగం ఉపయోగకర ఉత్పన్నంలోకి చేరిందో పరమాణు ఆర్థికత చూపుతుంది; నిజంగా ఎంత ఉత్పన్నం వచ్చిందో శాత దిగుబడి చూపుతుంది; ముడి పదార్థాల నుంచి పారవేయడం వరకు ఒక వస్తువు ప్రభావాన్ని జీవిత చక్ర అంచనా కలుపుతుంది",
  "idea":"హరిత ప్రక్రియ వీలైనంత తక్కువ వృథా చేస్తుంది. పరమాణు ఆర్థికత = ఉపయోగకర ఉత్పన్న ద్రవ్యరాశి ÷ అన్ని చర్యాజనకాల ద్రవ్యరాశి × 100 %, తుల్య సమీకరణం నుంచి నేరుగా వస్తుంది. శాత దిగుబడి = నిజంగా వచ్చిన ద్రవ్యరాశి ÷ సైద్ధాంతిక ద్రవ్యరాశి × 100 %; చర్య పూర్తి కాకపోవడం, వేరు చేసేటప్పుడు ఉత్పన్నం పోవడం, పక్క చర్యలు జరగడం వల్ల ఇది 100 % కంటే తక్కువ. జీవిత చక్ర అంచనా నాలుగు దశలు చూస్తుంది: ముడి పదార్థాలు, తయారీ, వాడకం, పారవేయడం. తిరిగి వాడటం సాధారణంగా పునఃచక్రీయం కంటే ఎక్కువ ఆదా చేస్తుంది; పునరుత్పాదక వనరులను మళ్లీ పెంచవచ్చు, పరిమిత వనరులు అయిపోతాయి.",
  "p.m":"ఏమి చూపాలి","p.rx":"చర్య","p.g":"చర్యాజనక ద్రవ్యరాశి","p.y":"శాత దిగుబడి","p.n":"వాడకాల సంఖ్య",
  "mode.ae":"పరమాణు ఆర్థికత","mode.yield":"శాత దిగుబడి","mode.lca":"జీవిత చక్ర అంచనా","mode.reuse":"తిరిగి వాడటమా, పునఃచక్రీయమా?","mode.res":"పరిమితమా, పునరుత్పాదకమా?",
  "ex.sugar":"🍬 చక్కెర నుంచి ఇథనాల్ (ఇంధన కర్మాగారం)","ex.hydrogen":"⛽ సహజ వాయువు నుంచి హైడ్రోజన్ (శుద్ధి కర్మాగారం)","ex.kiln":"🏭 సున్నపురాయి నుంచి పొడి సున్నం (సున్నపు బట్టీ)","ex.furnace":"🔥 బ్లాస్ట్ కొలిమిలో ఇనుము (ఉక్కు కర్మాగారం)","ex.bags":"🛍️ సంచులు: ప్లాస్టిక్, కాగితం లేదా నూలు? (మార్కెట్)","ex.bottle":"🥛 పాల సీసాలు: తిరిగి వాడటమా, పునఃచక్రీయమా? (ఇల్లు)","ex.fuel":"🌾 ఇథనాల్: ముడి చమురా, చెరకా?",
  "v.ae":"పరమాణు ఆర్థికత","v.yl":"శాత దిగుబడి","v.th":"సైద్ధాంతిక ద్రవ్యరాశి","v.act":"నిజంగా వచ్చిన ద్రవ్యరాశి","v.be":"ప్లాస్టిక్‌ను దాటడానికి నూలు సంచి వాడకాలు","u.use":"వాడకం",
  "b.pl":"ప్లాస్టిక్ సంచి","b.pa":"కాగితపు సంచి","b.co":"నూలు సంచి","o.new":"ప్రతిసారీ కొత్త సీసా","o.rec":"ప్రతిసారీ పునఃచక్రీయం","o.reu":"కడిగి మళ్లీ నింపడం",
  "t.ae":"{eq} లో ఉపయోగకర ఉత్పన్నం Mr {u}, అన్ని చర్యాజనకాల Mr {t}: పరమాణు ఆర్థికత = {ae} %. మిగిలిన {w} % పరమాణువులు వ్యర్థం లేదా ఉప ఉత్పన్నాలు అవుతాయి.",
  "t.yield":"{g} g చర్యాజనకం సిద్ధాంతపరంగా {th} g ఇవ్వాలి, కానీ {act} g మాత్రమే వచ్చింది: దిగుబడి = {act} ÷ {th} × 100 = {y} %.",
  "t.lca":"ఒక నూలు సంచి తయారీకి సుమారు 270 ప్రభావ ప్రమాణాలు; {n} సార్లు వాడితే ఒక్కో వాడకానికి {co}. ప్లాస్టిక్ సంచి వాడకానికి సుమారు 2, కాబట్టి నూలు సంచి మెరుగవ్వడానికి కనీసం {be} వాడకాలు కావాలి.",
  "t.reuse":"{n} వాడకాలకు: ప్రతిసారీ కొత్త సీసాకు {tn} శక్తి ప్రమాణాలు, పునఃచక్రీయానికి {tr}, కడిగి నింపడానికి కేవలం {tu}.",
  "k.ae":"ఎక్కువ పరమాణు ఆర్థికత అంటే తక్కువ వ్యర్థం, తక్కువ ముడి పదార్థాలు, తరచుగా ఎక్కువ లాభం. ఒకే ఉత్పన్నం ఉన్న చర్యలకు (అమ్మోనియా తయారీ వంటివి) ఇది 100 %.",
  "k.yield":"చర్య ఉత్క్రమణీయం కావచ్చు, వడపోసేటప్పుడు లేదా పోసేటప్పుడు కొంత ఉత్పన్నం పోతుంది, పక్క చర్యలు ఇతర ఉత్పన్నాలు ఇస్తాయి; అందుకే దిగుబడి 100 % కంటే తక్కువ.",
  "k.lca":"జీవిత చక్ర అంచనా నాలుగు దశలు చూస్తుంది: ముడి పదార్థాలు పొందడం, వస్తువు తయారీ, వాడకం, పారవేయడం. కొన్ని భాగాలు కొలవడం కష్టం, కాబట్టి ఇది పక్షపాతంగా ఉండవచ్చు.",
  "k.reuse":"తగ్గించు, తిరిగి వాడు, పునఃచక్రీయం చేయి: తక్కువ వాడటం ఉత్తమం, తిరిగి వాడటం ఎక్కువ శక్తిని ఆదా చేస్తుంది, పునఃచక్రీయం కూడా కొత్త ముడి పదార్థాల కంటే మేలు.",
  "k.res":"ముడి చమురు పరిమితం: అది అయిపోతుంది. చెరకు పునరుత్పాదకం: మళ్లీ పండించవచ్చు. ఇథీన్ నుంచి ఇథనాల్‌కు పరమాణు ఆర్థికత 100 %, కానీ చక్కెర మార్గం పునరుత్పాదకం.",
  "q.ae":"అడగండి: ఒక చర్యకు పరమాణు ఆర్థికత 100 % ఉండి దిగుబడి తక్కువగా ఉండవచ్చా?","q.yield":"అడగండి: దిగుబడి 100 % కంటే ఎందుకు ఎక్కువ కాదు? 105 % అంటే ఏమిటి?","q.lca":"అడగండి: జీవిత చక్ర అంచనా నుంచి ఒక దశను ఎవరు వదిలేయాలనుకుంటారు, ఎందుకు?","q.reuse":"అడగండి: గాజు సీసాలకు పునఃచక్రీయం కంటే తిరిగి వాడటం ఎందుకు మేలు?","q.res":"అడగండి: చెరకు ఇథనాల్ పూర్తిగా కార్బన్ తటస్థమా?",
  "x.sugar":"బ్రెజిల్ చెరకు నుంచి ఇంధన ఇథనాల్ తయారు చేస్తుంది; భారత్ చెరకు ఇథనాల్‌ను పెట్రోల్‌లో కలుపుతుంది.","x.hydrogen":"నేడు ఎక్కువ హైడ్రోజన్ సహజ వాయువు, ఆవిరి నుంచి వస్తుంది; దీనిలో కార్బన్ మోనాక్సైడ్, కార్బన్ డయాక్సైడ్ కూడా చాలా వస్తాయి.","x.kiln":"సున్నపు బట్టీలు సున్నపురాయిని సుమారు 900 °C కి వేడి చేస్తాయి. పొడి సున్నాన్ని సిమెంట్, ఉక్కు తయారీ, ఆమ్ల నేలల సవరణకు వాడతారు.","x.furnace":"బ్లాస్ట్ కొలిమి ఏళ్ల తరబడి రాత్రింబవళ్లు నడుస్తుంది; దాని కార్బన్ డయాక్సైడ్ ఉక్కు కార్బన్ పాదముద్రలో పెద్ద భాగం.","x.bags":"ఇవి నిజమైన జీవిత చక్ర అధ్యయనాల తరహా ఉదాహరణ సంఖ్యలు: పలుచని ప్లాస్టిక్ సంచిని దాటాలంటే నూలు సంచిని చాలాసార్లు వాడాలి.","x.bottle":"కొన్ని పట్టణాల్లో ఇప్పటికీ పాలు తిరిగి నింపే గాజు సీసాల్లో వస్తాయి; ఒక్కో సీసా డజన్ల సార్లు తిరుగుతుంది.","x.fuel":"కిణ్వనం ఈస్ట్‌తో సుమారు 30 °C వద్ద జరుగుతుంది; ఇథీన్ జలయోజనానికి సుమారు 300 °C, అధిక పీడనం, ఉత్ప్రేరకం కావాలి.",
  "c.green":"ఇది ఎంత హరితం?","c.waste":"వృథా పరమాణువులు: {w} %","c.all":"అన్ని చర్యాజనకాలు: Mr {t}","c.useful":"ఉపయోగకరం: {u}","c.keep":"ఉపయోగకర ఉత్పన్నంలో పరమాణువులు","c.lost":"వృథా పరమాణువులు",
  "c.oil":"ముడి చమురు → ఇథీన్","c.cane":"చెరకు → చక్కెర","c.finite":"పరిమితం","c.renew":"పునరుత్పాదకం","c.oilb":"నిరంతరం, వేగం","c.oilb2":"300 °C, అధిక పీడనం","c.caneb":"విడతలుగా, నెమ్మది","c.caneb2":"30 °C, ఈస్ట్",
  "c.th":"సైద్ధాంతికం: {th} g","c.act":"నిజం: {a} g","c.why1":"చర్య ఉత్క్రమణీయం కావచ్చు","c.why2":"వేరు చేసేటప్పుడు ఉత్పన్నం పోతుంది","c.why3":"పక్క చర్యలు ఇతర ఉత్పన్నాలు ఇస్తాయి",
  "c.st1":"ముడి పదార్థాలు","c.st2":"తయారీ","c.st3":"వాడకం","c.st4":"పారవేయడం","c.uses":"{n} వాడకాలు ({be} నుంచి నూలు మెరుగు)","c.trips":"{n} వాడకాలకు శక్తి ప్రమాణాలు",
  "c.sum":"పరమాణు ఆర్థికత {ae} % · దిగుబడి {y} % · వచ్చింది {act} g","c.suml":"{n} వాడకాలు: నూలు సంచి ఒక్కో వాడకానికి {co}","c.sumr":"{n} వాడకాలు: కొత్తది {tn} · పునఃచక్రీయం {tr} · తిరిగి వాడకం {tu}",
  "q1":"{eq} లో ఉపయోగకర ఉత్పన్నం Mr {u}, అన్ని చర్యాజనకాల Mr {t}. {g} g చర్యాజనకం {th} g ఇవ్వగలదు, కానీ {act} g వచ్చింది. పరమాణు ఆర్థికత, శాత దిగుబడి కనుగొనండి.",
  "a1":"పరమాణు ఆర్థికత {ae} %; దిగుబడి {y} %",
  "q1l":"నూలు సంచి తయారీకి 270 ప్రభావ ప్రమాణాలు, ప్లాస్టిక్ సంచికి వాడకానికి 2. {n} వాడకాల తర్వాత నూలు సంచి ఒక్కో వాడకపు ప్రభావం, ప్లాస్టిక్‌ను దాటడానికి కావాల్సిన వాడకాలు కనుగొనండి.","a1l":"వాడకానికి {co}; కనీసం {be} వాడకాలు",
  "q1r":"కొత్త గాజు సీసాకు 10 శక్తి ప్రమాణాలు, దాన్ని పునఃచక్రీయం చేసి కొత్తది చేయడానికి 7, కడిగి నింపడానికి 1. ప్రతి ఎంపికకు {n} వాడకాల మొత్తం కనుగొనండి.","a1r":"కొత్తది {tn}, పునఃచక్రీయం {tr}, తిరిగి వాడకం {tu}",
  "q2":"ఒక చర్య {th} g ఉత్పన్నం ఇవ్వగలదు, కానీ {a} g మాత్రమే సేకరించారు. శాత దిగుబడి ఎంత?","s2":"శాత దిగుబడి = నిజం ÷ సైద్ధాంతికం × 100",
  "q3":"{eq} పరమాణు ఆర్థికత కనుగొనండి. ఉపయోగకర ఉత్పన్నం Mr {u}; అన్ని చర్యాజనకాలు కలిపి Mr {t}.","s3":"పరమాణు ఆర్థికత = Mr(ఉపయోగకర ఉత్పన్నం) ÷ Mr(అన్ని చర్యాజనకాలు) × 100",
  "q4":"తగ్గించడమా, తిరిగి వాడటమా, పునఃచక్రీయమా? “{s}”","s4a":"తగ్గించడం: తక్కువ వాడటం. తిరిగి వాడటం: అదే వస్తువును మళ్లీ వాడటం.","s4b":"పునఃచక్రీయం: విడగొట్టి కొత్తది తయారు చేయడం.",
  "rr.1":"గాజు పాల సీసాను మళ్లీ నింపడం","rr.2":"పాత డబ్బాలను కరిగించి కొత్త డబ్బాలు చేయడం","rr.3":"ప్యాక్ చేసిన పండ్లకు బదులు విడి పండ్లు కొనడం","rr.4":"పాత జాడీని కలాల డబ్బాగా వాడటం","rr.5":"ప్లాస్టిక్ సీసాలను ఉన్ని లాంటి వస్త్రంగా మార్చడం","rr.6":"కాగితానికి రెండు వైపులా ముద్రించడం",
  "cl.reu":"తిరిగి వాడటం","cl.rec":"పునఃచక్రీయం","cl.red":"తగ్గించడం",
  "q5":"పరిమితమా, పునరుత్పాదకమా? {s}","s5a":"పరిమిత వనరులు ఏర్పడటానికి లక్షల ఏళ్లు పట్టింది, అవి అయిపోతాయి.","s5b":"పునరుత్పాదక వనరులను మనిషి జీవితకాలంలో పెంచవచ్చు లేదా తిరిగి పొందవచ్చు.",
  "rs.oil":"ముడి చమురు","rs.gas":"సహజ వాయువు","rs.cane":"చెరకు","rs.wood":"నిర్వహించిన అడవి కలప","rs.ore":"రాగి ధాతువు","rs.cotton":"పత్తి"
 },
 ta:{
  "c.best":"சிறந்தது முதலில்","c.land":"குப்பைக் கிடங்கு",
  "name":"பசுமை வேதியியல்: அணுச் சிக்கனம், விளைச்சல், வாழ்க்கைச் சுழற்சி",
  "fsub":"வினைபடுபொருள்களில் எவ்வளவு பயனுள்ள விளைபொருளில் சேர்கிறது என்பதை அணுச் சிக்கனம் காட்டுகிறது; உண்மையில் எவ்வளவு விளைபொருள் கிடைத்தது என்பதைச் சதவீத விளைச்சல் காட்டுகிறது; மூலப்பொருள் முதல் அகற்றல் வரை ஒரு பொருளின் தாக்கத்தை வாழ்க்கைச் சுழற்சி மதிப்பீடு கூட்டுகிறது",
  "idea":"பசுமைச் செயல்முறை முடிந்தவரை குறைவாக வீணாக்கும். அணுச் சிக்கனம் = பயனுள்ள விளைபொருளின் நிறை ÷ எல்லா வினைபடுபொருள்களின் நிறை × 100 %, சமன்செய்த சமன்பாட்டிலிருந்து நேரடியாக. சதவீத விளைச்சல் = உண்மையில் கிடைத்த நிறை ÷ கொள்கை நிறை × 100 %; வினை முழுமையாக நடக்காதது, பிரிக்கும்போது இழப்பு, பக்க வினைகள் ஆகியவற்றால் இது 100 % க்குக் குறைவு. வாழ்க்கைச் சுழற்சி மதிப்பீடு நான்கு நிலைகளைப் பார்க்கிறது: மூலப்பொருள், உற்பத்தி, பயன்பாடு, அகற்றல். மறுபயன்பாடு பொதுவாக மறுசுழற்சியை விட அதிகம் சேமிக்கிறது; புதுப்பிக்கத்தக்க வளங்களை மீண்டும் வளர்க்கலாம், வரம்புள்ள வளங்கள் தீர்ந்துவிடும்.",
  "p.m":"எதைக் காட்ட","p.rx":"வினை","p.g":"வினைபடுபொருளின் நிறை","p.y":"சதவீத விளைச்சல்","p.n":"பயன்பாடுகளின் எண்ணிக்கை",
  "mode.ae":"அணுச் சிக்கனம்","mode.yield":"சதவீத விளைச்சல்","mode.lca":"வாழ்க்கைச் சுழற்சி மதிப்பீடு","mode.reuse":"மறுபயன்பாடா, மறுசுழற்சியா?","mode.res":"வரம்புள்ளதா, புதுப்பிக்கத்தக்கதா?",
  "ex.sugar":"🍬 சர்க்கரையிலிருந்து எத்தனால் (எரிபொருள் ஆலை)","ex.hydrogen":"⛽ இயற்கை வாயுவிலிருந்து ஹைட்ரஜன் (சுத்திகரிப்பு ஆலை)","ex.kiln":"🏭 சுண்ணாம்புக்கல்லிலிருந்து சுட்ட சுண்ணாம்பு (சுண்ணாம்புச் சூளை)","ex.furnace":"🔥 ஊது உலையில் இரும்பு (எஃகு ஆலை)","ex.bags":"🛍️ கடைப் பைகள்: நெகிழி, காகிதம் அல்லது பருத்தி? (சந்தை)","ex.bottle":"🥛 பால் புட்டிகள்: மறுபயன்பாடா, மறுசுழற்சியா? (வீடு)","ex.fuel":"🌾 எத்தனால்: கச்சா எண்ணெயா, கரும்பா?",
  "v.ae":"அணுச் சிக்கனம்","v.yl":"சதவீத விளைச்சல்","v.th":"கொள்கை நிறை","v.act":"உண்மையில் கிடைத்த நிறை","v.be":"நெகிழியை வெல்லப் பருத்திப் பை பயன்பாடுகள்","u.use":"பயன்பாடு",
  "b.pl":"நெகிழிப் பை","b.pa":"காகிதப் பை","b.co":"பருத்திப் பை","o.new":"ஒவ்வொரு முறையும் புதிய புட்டி","o.rec":"ஒவ்வொரு முறையும் மறுசுழற்சி","o.reu":"கழுவி மீண்டும் நிரப்பு",
  "t.ae":"{eq} இல் பயனுள்ள விளைபொருளின் Mr {u}, எல்லா வினைபடுபொருள்களின் Mr {t}: அணுச் சிக்கனம் = {ae} %. மீதமுள்ள {w} % அணுக்கள் கழிவு அல்லது உடன் விளைபொருள்கள் ஆகின்றன.",
  "t.yield":"{g} g வினைபடுபொருள் கொள்கைப்படி {th} g தர வேண்டும், ஆனால் {act} g மட்டுமே கிடைத்தது: விளைச்சல் = {act} ÷ {th} × 100 = {y} %.",
  "t.lca":"ஒரு பருத்திப் பை தயாரிக்கச் சுமார் 270 தாக்க அலகுகள்; {n} முறை பயன்படுத்தினால் ஒரு பயன்பாட்டுக்கு {co}. நெகிழிப் பை ஒரு பயன்பாட்டுக்குச் சுமார் 2; எனவே பருத்திப் பை சிறப்பாக இருக்கக் குறைந்தது {be} பயன்பாடுகள் வேண்டும்.",
  "t.reuse":"{n} பயன்பாடுகளுக்கு: ஒவ்வொரு முறையும் புதிய புட்டிக்கு {tn} ஆற்றல் அலகுகள், மறுசுழற்சிக்கு {tr}, கழுவி நிரப்ப வெறும் {tu}.",
  "k.ae":"அதிக அணுச் சிக்கனம் என்றால் குறைந்த கழிவு, குறைந்த மூலப்பொருள், பெரும்பாலும் அதிக லாபம். ஒரே விளைபொருள் உள்ள வினைகளுக்கு (அம்மோனியா தயாரிப்பு போல) இது 100 %.",
  "k.yield":"வினை மீளக்கூடியதாக இருக்கலாம், வடிகட்டும்போது அல்லது ஊற்றும்போது சிறிது இழக்கப்படும், பக்க வினைகள் வேறு விளைபொருள்களைத் தரும்; எனவே விளைச்சல் 100 % க்குக் குறைவு.",
  "k.lca":"வாழ்க்கைச் சுழற்சி மதிப்பீடு நான்கு நிலைகளைப் பார்க்கிறது: மூலப்பொருள் பெறுதல், பொருளைத் தயாரித்தல், பயன்படுத்துதல், அகற்றுதல். சில பகுதிகளை அளப்பது கடினம்; எனவே இது சார்புடையதாக இருக்கலாம்.",
  "k.reuse":"குறை, மறுபயன்படுத்து, மறுசுழற்சி செய்: குறைவாகப் பயன்படுத்துவதே சிறந்தது, மறுபயன்பாடு அதிக ஆற்றலைச் சேமிக்கிறது, மறுசுழற்சியும் புதிய மூலப்பொருளை விடச் சிறந்தது.",
  "k.res":"கச்சா எண்ணெய் வரம்புள்ளது: தீர்ந்துவிடும். கரும்பு புதுப்பிக்கத்தக்கது: மீண்டும் வளர்க்கலாம். எத்திலீனிலிருந்து எத்தனாலுக்கு அணுச் சிக்கனம் 100 %, ஆனால் சர்க்கரை வழி புதுப்பிக்கத்தக்கது.",
  "q.ae":"கேளுங்கள்: ஒரு வினைக்கு அணுச் சிக்கனம் 100 % ஆக இருந்தும் விளைச்சல் குறைவாக இருக்க முடியுமா?","q.yield":"கேளுங்கள்: விளைச்சல் ஏன் 100 % ஐத் தாண்ட முடியாது? 105 % என்றால் என்ன?","q.lca":"கேளுங்கள்: வாழ்க்கைச் சுழற்சி மதிப்பீட்டிலிருந்து ஒரு நிலையை யார் விட்டுவிட விரும்புவார், ஏன்?","q.reuse":"கேளுங்கள்: கண்ணாடிப் புட்டிகளுக்கு மறுசுழற்சியை விட மறுபயன்பாடு ஏன் சிறந்தது?","q.res":"கேளுங்கள்: கரும்பு எத்தனால் முழுமையாகக் கார்பன் சமநிலையானதா?",
  "x.sugar":"பிரேசில் கரும்பிலிருந்து எரிபொருள் எத்தனால் தயாரிக்கிறது; இந்தியா கரும்பு எத்தனாலைப் பெட்ரோலில் கலக்கிறது.","x.hydrogen":"இன்று பெரும்பாலான ஹைட்ரஜன் இயற்கை வாயு, நீராவியிலிருந்து வருகிறது; இதில் கார்பன் மோனாக்சைடும் கார்பன் டைஆக்சைடும் நிறைய உருவாகின்றன.","x.kiln":"சுண்ணாம்புச் சூளைகள் சுண்ணாம்புக்கல்லைச் சுமார் 900 °C வரை சூடாக்குகின்றன. சுட்ட சுண்ணாம்பு சிமெண்ட், எஃகு, அமில மண் சீரமைப்பில் பயன்படுகிறது.","x.furnace":"ஊது உலை பல ஆண்டுகள் இரவும் பகலும் இயங்குகிறது; அதன் கார்பன் டைஆக்சைடு எஃகின் கார்பன் தடத்தின் பெரும் பகுதி.","x.bags":"இவை உண்மையான வாழ்க்கைச் சுழற்சி ஆய்வுகளைப் போன்ற எடுத்துக்காட்டு எண்கள்: மெல்லிய நெகிழிப் பையை வெல்லப் பருத்திப் பையைப் பல முறை பயன்படுத்த வேண்டும்.","x.bottle":"சில ஊர்களில் இன்றும் பால் மீண்டும் நிரப்பும் கண்ணாடிப் புட்டிகளில் வருகிறது; ஒவ்வொரு புட்டியும் பல டஜன் முறை சுற்றுகிறது.","x.fuel":"நொதித்தல் ஈஸ்டுடன் சுமார் 30 °C இல் நடக்கிறது; எத்திலீன் நீரேற்றத்துக்குச் சுமார் 300 °C, உயர் அழுத்தம், வினையூக்கி தேவை.",
  "c.green":"இது எவ்வளவு பசுமை?","c.waste":"வீணான அணுக்கள்: {w} %","c.all":"எல்லா வினைபடுபொருள்கள்: Mr {t}","c.useful":"பயனுள்ளது: {u}","c.keep":"பயனுள்ள விளைபொருளில் அணுக்கள்","c.lost":"வீணான அணுக்கள்",
  "c.oil":"கச்சா எண்ணெய் → எத்திலீன்","c.cane":"கரும்பு → சர்க்கரை","c.finite":"வரம்புள்ளது","c.renew":"புதுப்பிக்கத்தக்கது","c.oilb":"தொடர்ச்சி, வேகம்","c.oilb2":"300 °C, உயர் அழுத்தம்","c.caneb":"தொகுதியாக, மெதுவாக","c.caneb2":"30 °C, ஈஸ்ட்",
  "c.th":"கொள்கை: {th} g","c.act":"உண்மை: {a} g","c.why1":"வினை மீளக்கூடியதாக இருக்கலாம்","c.why2":"பிரிக்கும்போது விளைபொருள் இழப்பு","c.why3":"பக்க வினைகள் வேறு விளைபொருள்கள் தரும்",
  "c.st1":"மூலப்பொருள்","c.st2":"உற்பத்தி","c.st3":"பயன்பாடு","c.st4":"அகற்றல்","c.uses":"{n} பயன்பாடுகள் ({be} முதல் பருத்தி சிறந்தது)","c.trips":"{n} பயன்பாடுகளுக்கு ஆற்றல் அலகுகள்",
  "c.sum":"அணுச் சிக்கனம் {ae} % · விளைச்சல் {y} % · கிடைத்தது {act} g","c.suml":"{n} பயன்பாடுகள்: பருத்திப் பை ஒரு பயன்பாட்டுக்கு {co}","c.sumr":"{n} பயன்பாடுகள்: புதியது {tn} · மறுசுழற்சி {tr} · மறுபயன்பாடு {tu}",
  "q1":"{eq} இல் பயனுள்ள விளைபொருளின் Mr {u}, எல்லா வினைபடுபொருள்களின் Mr {t}. {g} g வினைபடுபொருள் {th} g தரலாம், ஆனால் {act} g கிடைத்தது. அணுச் சிக்கனத்தையும் சதவீத விளைச்சலையும் கண்டறிக.",
  "a1":"அணுச் சிக்கனம் {ae} %; விளைச்சல் {y} %",
  "q1l":"ஒரு பருத்திப் பை தயாரிக்க 270 தாக்க அலகுகள், நெகிழிப் பைக்கு ஒரு பயன்பாட்டுக்கு 2. {n} பயன்பாடுகளுக்குப் பின் பருத்திப் பையின் ஒரு பயன்பாட்டுத் தாக்கத்தையும், நெகிழியை வெல்லத் தேவையான பயன்பாடுகளையும் கண்டறிக.","a1l":"ஒரு பயன்பாட்டுக்கு {co}; குறைந்தது {be} பயன்பாடுகள்",
  "q1r":"புதிய கண்ணாடிப் புட்டிக்கு 10 ஆற்றல் அலகுகள், அதை மறுசுழற்சி செய்து புதியதாக்க 7, கழுவி நிரப்ப 1. ஒவ்வொரு வழிக்கும் {n} பயன்பாடுகளின் மொத்தத்தைக் கண்டறிக.","a1r":"புதியது {tn}, மறுசுழற்சி {tr}, மறுபயன்பாடு {tu}",
  "q2":"ஒரு வினை {th} g விளைபொருள் தரலாம், ஆனால் {a} g மட்டுமே சேகரிக்கப்பட்டது. சதவீத விளைச்சல் என்ன?","s2":"சதவீத விளைச்சல் = உண்மை ÷ கொள்கை × 100",
  "q3":"{eq} இன் அணுச் சிக்கனத்தைக் கண்டறிக. பயனுள்ள விளைபொருளின் Mr {u}; எல்லா வினைபடுபொருள்களும் சேர்ந்து Mr {t}.","s3":"அணுச் சிக்கனம் = Mr(பயனுள்ள விளைபொருள்) ÷ Mr(எல்லா வினைபடுபொருள்கள்) × 100",
  "q4":"குறைத்தலா, மறுபயன்பாடா, மறுசுழற்சியா? “{s}”","s4a":"குறைத்தல்: குறைவாகப் பயன்படுத்து. மறுபயன்பாடு: அதையே மீண்டும் பயன்படுத்து.","s4b":"மறுசுழற்சி: உடைத்துப் புதிதாகத் தயாரி.",
  "rr.1":"கண்ணாடிப் பால் புட்டியை மீண்டும் நிரப்புதல்","rr.2":"பழைய கேன்களை உருக்கிப் புதிய கேன்கள் செய்தல்","rr.3":"பொதிந்த பழத்துக்குப் பதில் தளர்வான பழம் வாங்குதல்","rr.4":"பழைய ஜாடியைப் பேனா கிண்ணமாகப் பயன்படுத்துதல்","rr.5":"நெகிழிப் புட்டிகளைக் கம்பளி போன்ற துணியாக்குதல்","rr.6":"காகிதத்தின் இரு பக்கமும் அச்சிடுதல்",
  "cl.reu":"மறுபயன்பாடு","cl.rec":"மறுசுழற்சி","cl.red":"குறைத்தல்",
  "q5":"வரம்புள்ளதா, புதுப்பிக்கத்தக்கதா? {s}","s5a":"வரம்புள்ள வளங்கள் உருவாகப் பல மில்லியன் ஆண்டுகள் ஆனது; அவை தீர்ந்துவிடும்.","s5b":"புதுப்பிக்கத்தக்க வளங்களை ஒரு மனித வாழ்நாளில் வளர்க்கலாம் அல்லது மாற்றலாம்.",
  "rs.oil":"கச்சா எண்ணெய்","rs.gas":"இயற்கை வாயு","rs.cane":"கரும்பு","rs.wood":"மேலாண்மைக் காட்டின் மரம்","rs.ore":"தாமிரத் தாது","rs.cotton":"பருத்தி"
 },
 kn:{
  "c.best":"ಉತ್ತಮವಾದದ್ದು ಮೊದಲು","c.land":"ಕಸದ ಭೂಭರ್ತಿ",
  "name":"ಹಸಿರು ರಸಾಯನಶಾಸ್ತ್ರ: ಪರಮಾಣು ಮಿತವ್ಯಯ, ಇಳುವರಿ, ಜೀವನ ಚಕ್ರ",
  "fsub":"ಪ್ರತಿಕಾರಕಗಳ ಎಷ್ಟು ಭಾಗ ಉಪಯುಕ್ತ ಉತ್ಪನ್ನಕ್ಕೆ ಸೇರುತ್ತದೆ ಎಂದು ಪರಮಾಣು ಮಿತವ್ಯಯ ತೋರಿಸುತ್ತದೆ; ನಿಜವಾಗಿ ಎಷ್ಟು ಉತ್ಪನ್ನ ಸಿಕ್ಕಿತು ಎಂದು ಶೇಕಡಾ ಇಳುವರಿ ತೋರಿಸುತ್ತದೆ; ಕಚ್ಚಾ ವಸ್ತುವಿನಿಂದ ವಿಲೇವಾರಿವರೆಗೆ ಒಂದು ವಸ್ತುವಿನ ಪರಿಣಾಮವನ್ನು ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ ಕೂಡಿಸುತ್ತದೆ",
  "idea":"ಹಸಿರು ಪ್ರಕ್ರಿಯೆ ಸಾಧ್ಯವಾದಷ್ಟು ಕಡಿಮೆ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ. ಪರಮಾಣು ಮಿತವ್ಯಯ = ಉಪಯುಕ್ತ ಉತ್ಪನ್ನದ ರಾಶಿ ÷ ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳ ರಾಶಿ × 100 %, ಸಮತೋಲಿತ ಸಮೀಕರಣದಿಂದ ನೇರವಾಗಿ. ಶೇಕಡಾ ಇಳುವರಿ = ನಿಜವಾಗಿ ಸಿಕ್ಕ ರಾಶಿ ÷ ಸೈದ್ಧಾಂತಿಕ ರಾಶಿ × 100 %; ಕ್ರಿಯೆ ಪೂರ್ಣವಾಗದಿರುವುದು, ಬೇರ್ಪಡಿಸುವಾಗ ನಷ್ಟ, ಉಪ ಕ್ರಿಯೆಗಳಿಂದ ಇದು 100 % ಕ್ಕಿಂತ ಕಡಿಮೆ. ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ ನಾಲ್ಕು ಹಂತ ನೋಡುತ್ತದೆ: ಕಚ್ಚಾ ವಸ್ತು, ತಯಾರಿಕೆ, ಬಳಕೆ, ವಿಲೇವಾರಿ. ಮರುಬಳಕೆ ಸಾಮಾನ್ಯವಾಗಿ ಪುನರ್ಚಕ್ರೀಕರಣಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಳಿಸುತ್ತದೆ; ನವೀಕರಿಸಬಹುದಾದ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಮತ್ತೆ ಬೆಳೆಸಬಹುದು, ಸೀಮಿತವಾದವು ಮುಗಿಯುತ್ತವೆ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.rx":"ಕ್ರಿಯೆ","p.g":"ಪ್ರತಿಕಾರಕದ ರಾಶಿ","p.y":"ಶೇಕಡಾ ಇಳುವರಿ","p.n":"ಬಳಕೆಗಳ ಸಂಖ್ಯೆ",
  "mode.ae":"ಪರಮಾಣು ಮಿತವ್ಯಯ","mode.yield":"ಶೇಕಡಾ ಇಳುವರಿ","mode.lca":"ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ","mode.reuse":"ಮರುಬಳಕೆಯೇ, ಪುನರ್ಚಕ್ರೀಕರಣವೇ?","mode.res":"ಸೀಮಿತವೇ, ನವೀಕರಿಸಬಹುದಾದ್ದೇ?",
  "ex.sugar":"🍬 ಸಕ್ಕರೆಯಿಂದ ಎಥೆನಾಲ್ (ಇಂಧನ ಘಟಕ)","ex.hydrogen":"⛽ ನೈಸರ್ಗಿಕ ಅನಿಲದಿಂದ ಹೈಡ್ರೋಜನ್ (ಸಂಸ್ಕರಣಾಗಾರ)","ex.kiln":"🏭 ಸುಣ್ಣದ ಕಲ್ಲಿನಿಂದ ಸುಟ್ಟ ಸುಣ್ಣ (ಸುಣ್ಣದ ಗೂಡು)","ex.furnace":"🔥 ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಕಬ್ಬಿಣ (ಉಕ್ಕಿನ ಕಾರ್ಖಾನೆ)","ex.bags":"🛍️ ಚೀಲಗಳು: ಪ್ಲಾಸ್ಟಿಕ್, ಕಾಗದ ಅಥವಾ ಹತ್ತಿ? (ಮಾರುಕಟ್ಟೆ)","ex.bottle":"🥛 ಹಾಲಿನ ಬಾಟಲಿ: ಮರುಬಳಕೆಯೇ, ಪುನರ್ಚಕ್ರೀಕರಣವೇ? (ಮನೆ)","ex.fuel":"🌾 ಎಥೆನಾಲ್: ಕಚ್ಚಾ ತೈಲವೇ, ಕಬ್ಬೇ?",
  "v.ae":"ಪರಮಾಣು ಮಿತವ್ಯಯ","v.yl":"ಶೇಕಡಾ ಇಳುವರಿ","v.th":"ಸೈದ್ಧಾಂತಿಕ ರಾಶಿ","v.act":"ನಿಜವಾಗಿ ಸಿಕ್ಕ ರಾಶಿ","v.be":"ಪ್ಲಾಸ್ಟಿಕ್ ಮೀರಲು ಹತ್ತಿ ಚೀಲದ ಬಳಕೆಗಳು","u.use":"ಬಳಕೆ",
  "b.pl":"ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ","b.pa":"ಕಾಗದದ ಚೀಲ","b.co":"ಹತ್ತಿ ಚೀಲ","o.new":"ಪ್ರತಿ ಬಾರಿ ಹೊಸ ಬಾಟಲಿ","o.rec":"ಪ್ರತಿ ಬಾರಿ ಪುನರ್ಚಕ್ರೀಕರಣ","o.reu":"ತೊಳೆದು ಮತ್ತೆ ತುಂಬು",
  "t.ae":"{eq} ನಲ್ಲಿ ಉಪಯುಕ್ತ ಉತ್ಪನ್ನದ Mr {u}, ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳ Mr {t}: ಪರಮಾಣು ಮಿತವ್ಯಯ = {ae} %. ಉಳಿದ {w} % ಪರಮಾಣುಗಳು ತ್ಯಾಜ್ಯ ಅಥವಾ ಉಪ ಉತ್ಪನ್ನಗಳಾಗುತ್ತವೆ.",
  "t.yield":"{g} g ಪ್ರತಿಕಾರಕ ಸಿದ್ಧಾಂತದಲ್ಲಿ {th} g ಕೊಡಬೇಕು, ಆದರೆ {act} g ಮಾತ್ರ ಸಿಕ್ಕಿತು: ಇಳುವರಿ = {act} ÷ {th} × 100 = {y} %.",
  "t.lca":"ಒಂದು ಹತ್ತಿ ಚೀಲ ತಯಾರಿಕೆಗೆ ಸುಮಾರು 270 ಪರಿಣಾಮ ಘಟಕಗಳು; {n} ಬಾರಿ ಬಳಸಿದರೆ ಪ್ರತಿ ಬಳಕೆಗೆ {co}. ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ ಪ್ರತಿ ಬಳಕೆಗೆ ಸುಮಾರು 2; ಆದ್ದರಿಂದ ಹತ್ತಿ ಚೀಲ ಉತ್ತಮವಾಗಲು ಕನಿಷ್ಠ {be} ಬಳಕೆ ಬೇಕು.",
  "t.reuse":"{n} ಬಳಕೆಗಳಿಗೆ: ಪ್ರತಿ ಬಾರಿ ಹೊಸ ಬಾಟಲಿಗೆ {tn} ಶಕ್ತಿ ಘಟಕಗಳು, ಪುನರ್ಚಕ್ರೀಕರಣಕ್ಕೆ {tr}, ತೊಳೆದು ತುಂಬಲು ಕೇವಲ {tu}.",
  "k.ae":"ಹೆಚ್ಚು ಪರಮಾಣು ಮಿತವ್ಯಯ ಎಂದರೆ ಕಡಿಮೆ ತ್ಯಾಜ್ಯ, ಕಡಿಮೆ ಕಚ್ಚಾ ವಸ್ತು, ಹಲವು ಬಾರಿ ಹೆಚ್ಚು ಲಾಭ. ಒಂದೇ ಉತ್ಪನ್ನವಿರುವ ಕ್ರಿಯೆಗಳಿಗೆ (ಅಮೋನಿಯಾ ತಯಾರಿಕೆಯಂತೆ) ಇದು 100 %.",
  "k.yield":"ಕ್ರಿಯೆ ಹಿಮ್ಮುಖವಾಗಬಹುದು, ಸೋಸುವಾಗ ಅಥವಾ ಸುರಿಯುವಾಗ ಸ್ವಲ್ಪ ನಷ್ಟ, ಉಪ ಕ್ರಿಯೆಗಳು ಬೇರೆ ಉತ್ಪನ್ನ ಕೊಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಇಳುವರಿ 100 % ಕ್ಕಿಂತ ಕಡಿಮೆ.",
  "k.lca":"ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ ನಾಲ್ಕು ಹಂತ ನೋಡುತ್ತದೆ: ಕಚ್ಚಾ ವಸ್ತು ಪಡೆಯುವುದು, ವಸ್ತು ತಯಾರಿಕೆ, ಬಳಕೆ, ವಿಲೇವಾರಿ. ಕೆಲವು ಭಾಗ ಅಳೆಯುವುದು ಕಷ್ಟ; ಆದ್ದರಿಂದ ಇದು ಪಕ್ಷಪಾತಿಯಾಗಬಹುದು.",
  "k.reuse":"ಕಡಿಮೆಗೊಳಿಸು, ಮರುಬಳಸು, ಪುನರ್ಚಕ್ರೀಕರಿಸು: ಕಡಿಮೆ ಬಳಸುವುದು ಉತ್ತಮ, ಮರುಬಳಕೆ ಹೆಚ್ಚು ಶಕ್ತಿ ಉಳಿಸುತ್ತದೆ, ಪುನರ್ಚಕ್ರೀಕರಣವೂ ಹೊಸ ಕಚ್ಚಾ ವಸ್ತುವಿಗಿಂತ ಉತ್ತಮ.",
  "k.res":"ಕಚ್ಚಾ ತೈಲ ಸೀಮಿತ: ಮುಗಿಯುತ್ತದೆ. ಕಬ್ಬು ನವೀಕರಿಸಬಹುದಾದದ್ದು: ಮತ್ತೆ ಬೆಳೆಸಬಹುದು. ಎಥೀನ್‌ನಿಂದ ಎಥೆನಾಲ್‌ಗೆ ಪರಮಾಣು ಮಿತವ್ಯಯ 100 %, ಆದರೆ ಸಕ್ಕರೆ ಮಾರ್ಗ ನವೀಕರಿಸಬಹುದಾದದ್ದು.",
  "q.ae":"ಕೇಳಿ: ಒಂದು ಕ್ರಿಯೆಗೆ ಪರಮಾಣು ಮಿತವ್ಯಯ 100 % ಇದ್ದೂ ಇಳುವರಿ ಕಡಿಮೆ ಇರಬಹುದೇ?","q.yield":"ಕೇಳಿ: ಇಳುವರಿ 100 % ಮೀರಲು ಏಕೆ ಸಾಧ್ಯವಿಲ್ಲ? 105 % ಎಂದರೆ ಏನು?","q.lca":"ಕೇಳಿ: ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನದಿಂದ ಒಂದು ಹಂತ ಬಿಡಲು ಯಾರು ಬಯಸಬಹುದು, ಏಕೆ?","q.reuse":"ಕೇಳಿ: ಗಾಜಿನ ಬಾಟಲಿಗಳಿಗೆ ಪುನರ್ಚಕ್ರೀಕರಣಕ್ಕಿಂತ ಮರುಬಳಕೆ ಏಕೆ ಉತ್ತಮ?","q.res":"ಕೇಳಿ: ಕಬ್ಬಿನ ಎಥೆನಾಲ್ ಸಂಪೂರ್ಣ ಇಂಗಾಲ ತಟಸ್ಥವೇ?",
  "x.sugar":"ಬ್ರೆಜಿಲ್ ಕಬ್ಬಿನಿಂದ ಇಂಧನ ಎಥೆನಾಲ್ ತಯಾರಿಸುತ್ತದೆ; ಭಾರತ ಕಬ್ಬಿನ ಎಥೆನಾಲ್ ಅನ್ನು ಪೆಟ್ರೋಲ್‌ಗೆ ಬೆರೆಸುತ್ತದೆ.","x.hydrogen":"ಇಂದು ಹೆಚ್ಚಿನ ಹೈಡ್ರೋಜನ್ ನೈಸರ್ಗಿಕ ಅನಿಲ ಮತ್ತು ಹಬೆಯಿಂದ ಬರುತ್ತದೆ; ಇದರಲ್ಲಿ ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್, ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಕೂಡ ಹೆಚ್ಚು ಉಂಟಾಗುತ್ತವೆ.","x.kiln":"ಸುಣ್ಣದ ಗೂಡುಗಳು ಸುಣ್ಣದ ಕಲ್ಲನ್ನು ಸುಮಾರು 900 °C ಗೆ ಕಾಯಿಸುತ್ತವೆ. ಸುಟ್ಟ ಸುಣ್ಣ ಸಿಮೆಂಟ್, ಉಕ್ಕು, ಆಮ್ಲೀಯ ಮಣ್ಣಿನ ಸುಧಾರಣೆಗೆ ಬಳಕೆಯಾಗುತ್ತದೆ.","x.furnace":"ಊದು ಕುಲುಮೆ ವರ್ಷಗಟ್ಟಲೆ ಹಗಲು ರಾತ್ರಿ ನಡೆಯುತ್ತದೆ; ಅದರ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಉಕ್ಕಿನ ಇಂಗಾಲ ಹೆಜ್ಜೆಗುರುತಿನ ದೊಡ್ಡ ಭಾಗ.","x.bags":"ಇವು ನಿಜವಾದ ಜೀವನ ಚಕ್ರ ಅಧ್ಯಯನಗಳಂತಹ ಉದಾಹರಣೆ ಸಂಖ್ಯೆಗಳು: ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲವನ್ನು ಮೀರಲು ಹತ್ತಿ ಚೀಲವನ್ನು ಹಲವು ಬಾರಿ ಬಳಸಬೇಕು.","x.bottle":"ಕೆಲವು ಊರುಗಳಲ್ಲಿ ಇಂದಿಗೂ ಹಾಲು ಮತ್ತೆ ತುಂಬುವ ಗಾಜಿನ ಬಾಟಲಿಗಳಲ್ಲಿ ಬರುತ್ತದೆ; ಪ್ರತಿ ಬಾಟಲಿ ಹತ್ತಾರು ಬಾರಿ ಸುತ್ತುತ್ತದೆ.","x.fuel":"ಹುದುಗುವಿಕೆ ಯೀಸ್ಟ್‌ನೊಂದಿಗೆ ಸುಮಾರು 30 °C ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ; ಎಥೀನ್ ಜಲಯೋಜನೆಗೆ ಸುಮಾರು 300 °C, ಹೆಚ್ಚು ಒತ್ತಡ, ವೇಗವರ್ಧಕ ಬೇಕು.",
  "c.green":"ಇದು ಎಷ್ಟು ಹಸಿರು?","c.waste":"ವ್ಯರ್ಥ ಪರಮಾಣುಗಳು: {w} %","c.all":"ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳು: Mr {t}","c.useful":"ಉಪಯುಕ್ತ: {u}","c.keep":"ಉಪಯುಕ್ತ ಉತ್ಪನ್ನದಲ್ಲಿನ ಪರಮಾಣುಗಳು","c.lost":"ವ್ಯರ್ಥ ಪರಮಾಣುಗಳು",
  "c.oil":"ಕಚ್ಚಾ ತೈಲ → ಎಥೀನ್","c.cane":"ಕಬ್ಬು → ಸಕ್ಕರೆ","c.finite":"ಸೀಮಿತ","c.renew":"ನವೀಕರಿಸಬಹುದಾದ","c.oilb":"ನಿರಂತರ, ವೇಗ","c.oilb2":"300 °C, ಹೆಚ್ಚು ಒತ್ತಡ","c.caneb":"ತಂಡಗಳಲ್ಲಿ, ನಿಧಾನ","c.caneb2":"30 °C, ಯೀಸ್ಟ್",
  "c.th":"ಸೈದ್ಧಾಂತಿಕ: {th} g","c.act":"ನಿಜ: {a} g","c.why1":"ಕ್ರಿಯೆ ಹಿಮ್ಮುಖವಾಗಬಹುದು","c.why2":"ಬೇರ್ಪಡಿಸುವಾಗ ಉತ್ಪನ್ನ ನಷ್ಟ","c.why3":"ಉಪ ಕ್ರಿಯೆಗಳು ಬೇರೆ ಉತ್ಪನ್ನ ಕೊಡುತ್ತವೆ",
  "c.st1":"ಕಚ್ಚಾ ವಸ್ತು","c.st2":"ತಯಾರಿಕೆ","c.st3":"ಬಳಕೆ","c.st4":"ವಿಲೇವಾರಿ","c.uses":"{n} ಬಳಕೆಗಳು ({be} ರಿಂದ ಹತ್ತಿ ಉತ್ತಮ)","c.trips":"{n} ಬಳಕೆಗಳಿಗೆ ಶಕ್ತಿ ಘಟಕಗಳು",
  "c.sum":"ಪರಮಾಣು ಮಿತವ್ಯಯ {ae} % · ಇಳುವರಿ {y} % · ಸಿಕ್ಕಿದ್ದು {act} g","c.suml":"{n} ಬಳಕೆಗಳು: ಹತ್ತಿ ಚೀಲ ಪ್ರತಿ ಬಳಕೆಗೆ {co}","c.sumr":"{n} ಬಳಕೆಗಳು: ಹೊಸದು {tn} · ಪುನರ್ಚಕ್ರೀಕರಣ {tr} · ಮರುಬಳಕೆ {tu}",
  "q1":"{eq} ನಲ್ಲಿ ಉಪಯುಕ್ತ ಉತ್ಪನ್ನದ Mr {u}, ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳ Mr {t}. {g} g ಪ್ರತಿಕಾರಕ {th} g ಕೊಡಬಹುದು, ಆದರೆ {act} g ಸಿಕ್ಕಿತು. ಪರಮಾಣು ಮಿತವ್ಯಯ ಮತ್ತು ಶೇಕಡಾ ಇಳುವರಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"ಪರಮಾಣು ಮಿತವ್ಯಯ {ae} %; ಇಳುವರಿ {y} %",
  "q1l":"ಹತ್ತಿ ಚೀಲ ತಯಾರಿಕೆಗೆ 270 ಪರಿಣಾಮ ಘಟಕಗಳು, ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಕ್ಕೆ ಪ್ರತಿ ಬಳಕೆಗೆ 2. {n} ಬಳಕೆಗಳ ನಂತರ ಹತ್ತಿ ಚೀಲದ ಪ್ರತಿ ಬಳಕೆಯ ಪರಿಣಾಮ ಮತ್ತು ಪ್ಲಾಸ್ಟಿಕ್ ಮೀರಲು ಬೇಕಾದ ಬಳಕೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","a1l":"ಪ್ರತಿ ಬಳಕೆಗೆ {co}; ಕನಿಷ್ಠ {be} ಬಳಕೆಗಳು",
  "q1r":"ಹೊಸ ಗಾಜಿನ ಬಾಟಲಿಗೆ 10 ಶಕ್ತಿ ಘಟಕಗಳು, ಅದನ್ನು ಪುನರ್ಚಕ್ರೀಕರಿಸಿ ಹೊಸದು ಮಾಡಲು 7, ತೊಳೆದು ತುಂಬಲು 1. ಪ್ರತಿ ಆಯ್ಕೆಗೆ {n} ಬಳಕೆಗಳ ಒಟ್ಟು ಕಂಡುಹಿಡಿಯಿರಿ.","a1r":"ಹೊಸದು {tn}, ಪುನರ್ಚಕ್ರೀಕರಣ {tr}, ಮರುಬಳಕೆ {tu}",
  "q2":"ಒಂದು ಕ್ರಿಯೆ {th} g ಉತ್ಪನ್ನ ಕೊಡಬಹುದು, ಆದರೆ {a} g ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಯಿತು. ಶೇಕಡಾ ಇಳುವರಿ ಎಷ್ಟು?","s2":"ಶೇಕಡಾ ಇಳುವರಿ = ನಿಜ ÷ ಸೈದ್ಧಾಂತಿಕ × 100",
  "q3":"{eq} ನ ಪರಮಾಣು ಮಿತವ್ಯಯ ಕಂಡುಹಿಡಿಯಿರಿ. ಉಪಯುಕ್ತ ಉತ್ಪನ್ನದ Mr {u}; ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳು ಸೇರಿ Mr {t}.","s3":"ಪರಮಾಣು ಮಿತವ್ಯಯ = Mr(ಉಪಯುಕ್ತ ಉತ್ಪನ್ನ) ÷ Mr(ಎಲ್ಲ ಪ್ರತಿಕಾರಕಗಳು) × 100",
  "q4":"ಕಡಿಮೆಗೊಳಿಸುವುದೇ, ಮರುಬಳಕೆಯೇ, ಪುನರ್ಚಕ್ರೀಕರಣವೇ? “{s}”","s4a":"ಕಡಿಮೆಗೊಳಿಸು: ಕಡಿಮೆ ಬಳಸು. ಮರುಬಳಕೆ: ಅದೇ ವಸ್ತುವನ್ನು ಮತ್ತೆ ಬಳಸು.","s4b":"ಪುನರ್ಚಕ್ರೀಕರಣ: ವಿಭಜಿಸಿ ಹೊಸದು ಮಾಡು.",
  "rr.1":"ಗಾಜಿನ ಹಾಲಿನ ಬಾಟಲಿಯನ್ನು ಮತ್ತೆ ತುಂಬುವುದು","rr.2":"ಹಳೆಯ ಡಬ್ಬಿಗಳನ್ನು ಕರಗಿಸಿ ಹೊಸ ಡಬ್ಬಿ ಮಾಡುವುದು","rr.3":"ಪ್ಯಾಕ್ ಮಾಡಿದ ಹಣ್ಣಿನ ಬದಲು ಬಿಡಿ ಹಣ್ಣು ಕೊಳ್ಳುವುದು","rr.4":"ಹಳೆಯ ಜಾಡಿಯನ್ನು ಪೆನ್ನಿನ ಡಬ್ಬಿಯಾಗಿ ಬಳಸುವುದು","rr.5":"ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿಗಳನ್ನು ಉಣ್ಣೆಯಂತಹ ಬಟ್ಟೆಯಾಗಿಸುವುದು","rr.6":"ಕಾಗದದ ಎರಡೂ ಬದಿ ಮುದ್ರಿಸುವುದು",
  "cl.reu":"ಮರುಬಳಕೆ","cl.rec":"ಪುನರ್ಚಕ್ರೀಕರಣ","cl.red":"ಕಡಿಮೆಗೊಳಿಸುವುದು",
  "q5":"ಸೀಮಿತವೇ, ನವೀಕರಿಸಬಹುದಾದ್ದೇ? {s}","s5a":"ಸೀಮಿತ ಸಂಪನ್ಮೂಲಗಳು ರೂಪುಗೊಳ್ಳಲು ಲಕ್ಷಾಂತರ ವರ್ಷ ಬೇಕಾಯಿತು; ಅವು ಮುಗಿಯುತ್ತವೆ.","s5b":"ನವೀಕರಿಸಬಹುದಾದ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಮನುಷ್ಯನ ಜೀವಿತಾವಧಿಯಲ್ಲಿ ಬೆಳೆಸಬಹುದು ಅಥವಾ ಬದಲಿಸಬಹುದು.",
  "rs.oil":"ಕಚ್ಚಾ ತೈಲ","rs.gas":"ನೈಸರ್ಗಿಕ ಅನಿಲ","rs.cane":"ಕಬ್ಬು","rs.wood":"ನಿರ್ವಹಿತ ಕಾಡಿನ ಮರ","rs.ore":"ತಾಮ್ರದ ಅದಿರು","rs.cotton":"ಹತ್ತಿ"
 }
},
kw:{
  en:{law:["atom economy","percentage yield","percent yield","theoretical yield","actual yield","life cycle assessment","life-cycle assessment","green chemistry"],
    ex:{sugar:["fermentation","sugar"],hydrogen:["hydrogen from","methane and steam","natural gas"],kiln:["quicklime","limestone","lime kiln"],furnace:["blast furnace","iron oxide"],bags:["shopping bag","cotton bag","plastic bag"],bottle:["milk bottle","glass bottle"],fuel:["crude oil vs","sugar cane","finite vs renewable"]},
    param:{},
    gc:["atom economy","percentage yield","life cycle assessment","green chemistry","reuse or recycle"],
    mae:["atom economy"],myield:["yield"],mlca:["life cycle","life-cycle","shopping bag"],mreuse:["reuse","recycl"],mres:["finite","renewable","crude oil vs"],
    r0:["hydration","from ethene","crude oil"],r1:["fermentation","sugar"],r2:["limestone","quicklime"],r3:["blast furnace","iron oxide"],r4:["ammonia","haber"],r5:["hydrogen from","methane and steam"],
    uses:["use","times","trips"]},
  es:{law:["economía atómica","rendimiento porcentual","rendimiento teórico","análisis del ciclo de vida","química verde"],
    ex:{sugar:["fermentación","azúcar"],hydrogen:["hidrógeno a partir","gas natural"],kiln:["cal viva","caliza","horno de cal"],furnace:["alto horno","óxido de hierro"],bags:["bolsas de la compra","bolsa de algodón","bolsa de plástico"],bottle:["botellas de leche","botella de vidrio"],fuel:["petróleo o","caña de azúcar"]},
    param:{},
    gc:["economía atómica","rendimiento porcentual","análisis del ciclo de vida","química verde"],
    mae:["economía atómica"],myield:["rendimiento"],mlca:["ciclo de vida","bolsas"],mreuse:["reutiliz","recicl"],mres:["finito","renovable"],
    r0:["hidratación","eteno","petróleo"],r1:["fermentación","azúcar"],r2:["caliza","cal viva"],r3:["alto horno","óxido de hierro"],r4:["amoníaco","haber"],r5:["hidrógeno a partir","metano"],
    uses:["uso","veces","viajes"]},
  hi:{law:["परमाणु अर्थव्यवस्था","प्रतिशत लब्धि","सैद्धांतिक लब्धि","जीवन चक्र मूल्यांकन","हरित रसायन"],
    ex:{sugar:["किण्वन","चीनी"],hydrogen:["प्राकृतिक गैस","मीथेन"],kiln:["बिना बुझे चूने","चूना पत्थर","चूने के भट्ठे"],furnace:["वात्या भट्टी","आयरन ऑक्साइड"],bags:["थैले","सूती थैला"],bottle:["दूध की बोतल","काँच की"],fuel:["कच्चा तेल","गन्ना","गन्ने"]},
    param:{},
    gc:["परमाणु अर्थव्यवस्था","प्रतिशत लब्धि","जीवन चक्र मूल्यांकन","हरित रसायन"],
    mae:["परमाणु अर्थव्यवस्था"],myield:["लब्धि"],mlca:["जीवन चक्र","थैले"],mreuse:["पुन: उपयोग","पुनर्चक्रण"],mres:["सीमित","नवीकरणीय","कच्चा तेल"],
    r0:["जलयोजन","एथीन","कच्चा तेल"],r1:["किण्वन","चीनी"],r2:["चूना पत्थर","बिना बुझे चूने"],r3:["वात्या भट्टी","आयरन ऑक्साइड"],r4:["अमोनिया","हेबर"],r5:["मीथेन","प्राकृतिक गैस"],
    uses:["उपयोग","बार"]},
  te:{law:["పరమాణు ఆర్థిక","శాత దిగుబడి","సైద్ధాంతిక దిగుబడి","జీవిత చక్ర అంచనా","హరిత రసాయన"],
    ex:{sugar:["కిణ్వన","చక్కెర"],hydrogen:["సహజ వాయువు","మీథేన్"],kiln:["పొడి సున్నం","సున్నపురాయి","సున్నపు బట్టీ"],furnace:["బ్లాస్ట్ కొలిమి","ఐరన్ ఆక్సైడ్"],bags:["సంచులు","నూలు సంచి"],bottle:["పాల సీసా","గాజు సీసా"],fuel:["ముడి చమురు","చెరకు"]},
    param:{},
    gc:["పరమాణు ఆర్థిక","శాత దిగుబడి","జీవిత చక్ర అంచనా","హరిత రసాయన"],
    mae:["పరమాణు ఆర్థిక"],myield:["దిగుబడి"],mlca:["జీవిత చక్ర","సంచులు"],mreuse:["తిరిగి వాడ","పునఃచక్రీయ"],mres:["పరిమిత","పునరుత్పాదక","ముడి చమురు"],
    r0:["జలయోజన","ఇథీన్","ముడి చమురు"],r1:["కిణ్వన","చక్కెర"],r2:["సున్నపురాయి","పొడి సున్నం"],r3:["బ్లాస్ట్ కొలిమి","ఐరన్ ఆక్సైడ్"],r4:["అమ్మోనియా","హేబర్"],r5:["మీథేన్","సహజ వాయువు"],
    uses:["వాడకా","సార్లు"]},
  ta:{law:["அணுச் சிக்கனம்","சதவீத விளைச்சல்","கொள்கை விளைச்சல்","வாழ்க்கைச் சுழற்சி மதிப்பீடு","பசுமை வேதியியல்"],
    ex:{sugar:["நொதித்தல்","சர்க்கரை"],hydrogen:["இயற்கை வாயு","மீத்தேன்"],kiln:["சுட்ட சுண்ணாம்பு","சுண்ணாம்புக்கல்","சுண்ணாம்புச் சூளை"],furnace:["ஊது உலை","இரும்பு ஆக்சைடு"],bags:["கடைப் பை","பருத்திப் பை"],bottle:["பால் புட்டி","கண்ணாடிப் புட்டி"],fuel:["கச்சா எண்ணெய்","கரும்பு"]},
    param:{},
    gc:["அணுச் சிக்கனம்","சதவீத விளைச்சல்","வாழ்க்கைச் சுழற்சி மதிப்பீடு","பசுமை வேதியியல்"],
    mae:["அணுச் சிக்கனம்"],myield:["விளைச்சல்"],mlca:["வாழ்க்கைச் சுழற்சி","கடைப் பை"],mreuse:["மறுபயன்பா","மறுசுழற்சி"],mres:["வரம்புள்ள","புதுப்பிக்கத்தக்க","கச்சா எண்ணெய்"],
    r0:["நீரேற்ற","எத்திலீன்","கச்சா எண்ணெய்"],r1:["நொதித்தல்","சர்க்கரை"],r2:["சுண்ணாம்புக்கல்","சுட்ட சுண்ணாம்பு"],r3:["ஊது உலை","இரும்பு ஆக்சைடு"],r4:["அம்மோனியா","ஹேபர்"],r5:["மீத்தேன்","இயற்கை வாயு"],
    uses:["பயன்பா","முறை"]},
  kn:{law:["ಪರಮಾಣು ಮಿತವ್ಯಯ","ಶೇಕಡಾ ಇಳುವರಿ","ಸೈದ್ಧಾಂತಿಕ ಇಳುವರಿ","ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ","ಹಸಿರು ರಸಾಯನ"],
    ex:{sugar:["ಹುದುಗುವಿಕೆ","ಸಕ್ಕರೆ"],hydrogen:["ನೈಸರ್ಗಿಕ ಅನಿಲ","ಮೀಥೇನ್","ಹಬೆಯಿಂದ"],kiln:["ಸುಟ್ಟ ಸುಣ್ಣ","ಸುಣ್ಣದ ಕಲ್ಲು","ಸುಣ್ಣದ ಗೂಡು"],furnace:["ಊದು ಕುಲುಮೆ","ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್"],bags:["ಚೀಲಗಳು","ಹತ್ತಿ ಚೀಲ"],bottle:["ಹಾಲಿನ ಬಾಟಲಿ","ಗಾಜಿನ"],fuel:["ಕಚ್ಚಾ ತೈಲ","ಕಬ್ಬು"]},
    param:{},
    gc:["ಪರಮಾಣು ಮಿತವ್ಯಯ","ಶೇಕಡಾ ಇಳುವರಿ","ಜೀವನ ಚಕ್ರ ಮೌಲ್ಯಮಾಪನ","ಹಸಿರು ರಸಾಯನ"],
    mae:["ಪರಮಾಣು ಮಿತವ್ಯಯ"],myield:["ಇಳುವರಿ"],mlca:["ಜೀವನ ಚಕ್ರ","ಚೀಲಗಳು"],mreuse:["ಮರುಬಳಕೆ","ಪುನರ್ಚಕ್ರೀಕರಣ"],mres:["ಸೀಮಿತ","ನವೀಕರಿಸಬಹುದಾದ","ಕಚ್ಚಾ ತೈಲ"],
    r0:["ಜಲಯೋಜನೆ","ಎಥೀನ್","ಕಚ್ಚಾ ತೈಲ"],r1:["ಹುದುಗುವಿಕೆ","ಸಕ್ಕರೆ"],r2:["ಸುಣ್ಣದ ಕಲ್ಲು","ಸುಟ್ಟ ಸುಣ್ಣ"],r3:["ಊದು ಕುಲುಮೆ","ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್"],r4:["ಅಮೋನಿಯಾ","ಹೇಬರ್"],r5:["ಮೀಥೇನ್","ನೈಸರ್ಗಿಕ ಅನಿಲ"],
    uses:["ಬಳಕೆ","ಬಾರಿ"]}
}
});
})(window.TB);
