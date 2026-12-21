// Minerals & Rock Identification (Mohs hardness, streak, luster, density by water displacement, uses of minerals)
// — STEM Arcade Teacher Board topic. One file = one topic (English only). Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='minerals', tx=TB.tr(ID);
// Mineral data (standard reference values): [id, Mohs hardness, density g/cm³, streak colour, specimen colour, luster]
// Field tools (usual teaching values): fingernail 2.5, copper coin 3.5, steel nail / glass plate 5.5, streak plate (unglazed porcelain) 6.5.
const TAU=Math.PI*2;
const MIN=[['talc',1,2.75,'#f5f5f5','#c8e6c9','pearl'],['gypsum',2,2.32,'#ffffff','#eeeeee','glass'],['halite',2.5,2.17,'#ffffff','#fce4ec','glass'],['mica',2.5,2.83,'#ffffff','#d7ccc8','pearl'],
  ['gold',2.75,19.3,'#e6b422','#ffd54f','metal'],['galena',2.5,7.5,'#5f6a72','#90a4ae','metal'],['calcite',3,2.71,'#ffffff','#fff8e1','glass'],['fluorite',4,3.18,'#ffffff','#b39ddb','glass'],
  ['apatite',5,3.19,'#ffffff','#80cbc4','glass'],['hematite',6,5.26,'#8b3a2b','#546e7a','metal'],['magnetite',6,5.18,'#222222','#37474f','metal'],['pyrite',6.3,5.0,'#2f3b2a','#e0c25a','metal'],
  ['feldspar',6,2.56,'#ffffff','#ffccbc','glass'],['quartz',7,2.65,'#ffffff','#e3f2fd','glass'],['topaz',8,3.53,'#ffffff','#ffe082','glass'],['corundum',9,4.0,'#ffffff','#ef9a9a','glass'],['diamond',10,3.52,'#ffffff','#e1f5fe','adam']];
const MOHS=['talc','gypsum','calcite','fluorite','apatite','feldspar','quartz','topaz','corundum','diamond'];
const TOOLS=[['fingernail',2.5],['coin',3.5],['nail',5.5],['glass',5.5],['plate',6.5]];
const ident=(H,rho)=>{ let best=MIN[0],bd=1e9; MIN.forEach(m=>{ const d=((m[1]-H)/1.2)**2+(Math.log(m[2]/Math.max(rho,0.01))/0.12)**2; if(d<bd){bd=d;best=m;} }); return best; };
function specimen(c,x,y,s,col,t,shine){ c.fillStyle=col; c.beginPath(); c.moveTo(x-30*s,y); c.lineTo(x-18*s,y-28*s); c.lineTo(x+10*s,y-34*s); c.lineTo(x+32*s,y-10*s); c.lineTo(x+20*s,y+12*s); c.lineTo(x-16*s,y+14*s); c.closePath(); c.fill();
  c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1.5; c.stroke(); if(shine){ c.fillStyle='rgba(255,255,255,'+(0.35+0.35*Math.abs(Math.sin(t*1.5)))+')'; c.beginPath(); c.moveTo(x-10*s,y-24*s); c.lineTo(x+4*s,y-28*s); c.lineTo(x-4*s,y-12*s); c.fill(); } }
TB.topic({
id:ID, subj:'earth', ord:12, enOnly:true, short:'ρ = m ÷ V · Mohs 1–10',
hint:['mass','volume'],
route:[{kw:'mn',s:12}],
formula:'ρ = m ÷ V  (g/cm³),   a harder mineral scratches a softer one',
params:{ m:{l:'p.m',u:'g',min:1,max:500,step:1}, V:{l:'p.V',u:'mL',min:0.5,max:100,step:0.5,kind:'volume'}, H:{l:'p.H',u:'',min:1,max:10,step:0.5} },
examples:[
  {id:'mohs',set:{m:53,V:20,H:7}},
  {id:'gold',set:{m:100,V:20,H:6.5}},
  {id:'streak',set:{m:131.5,V:25,H:6}},
  {id:'uses',set:{m:55,V:20,H:3}}
],
calc(p){ const m=clamp(+p.m||0,0,5000), V=clamp(+p.V||0,0.01,1000), H=clamp(+p.H||1,1,10), rho=m/V, M=ident(H,rho), tools=TOOLS.filter(x=>x[1]>H).map(x=>x[0]);
  return {m,V,H,rho,M,id:M[0],mH:M[1],mR:M[2],tools,below:MOHS.filter((k,i)=>i+1<H),above:MOHS.filter((k,i)=>i+1>H)}; },
vals(p,r,ex){ return [[tx('p.m'),fmt(r.m)+' g'],[tx('p.V'),fmt(r.V)+' mL = '+fmt(r.V)+' cm³'],[tx('v.rho'),fmt(r.rho,2)+' g/cm³'],[tx('p.H'),fmt(r.H,1)],
  [tx('v.scr'),r.tools.length?r.tools.map(k=>tx('tool.'+k)).join(', '):tx('v.none')],[tx('v.id'),tx('m.'+r.id)+' ('+fmt(r.mH,1)+', '+fmt(r.mR,2)+' g/cm³)'],[tx('v.streak'),tx('s.'+r.id)],[tx('v.luster'),tx('l.'+r.M[5])]]; },
simple(p,r,ex){ const m=fmt(r.m,1), V=fmt(r.V), rho=fmt(r.rho,2), H=fmt(r.H,1), min=tx('m.'+r.id), id=ex.id, out=[];
  const tools=r.tools.map(k=>tx('tool.'+k));
  out.push({mohs:`In the lab you test a mineral sample: it has mass ${m} g (grams) and hardness ${H} on the Mohs scale.`,
    gold:`You find a shiny golden nugget of ${m} g (grams). Is it real gold or pyrite, "fool's gold"?`,
    streak:`On a field trip you pick up a dark rock of ${m} g and rub it on a rough white tile (a <b>streak plate</b>).`,
    uses:`Here is a mineral sample of ${m} g with hardness ${H}. Which everyday things is it used for?`}[id]);
  out.push(id==='mohs'?`<b>Hardness</b>: a harder mineral scratches a softer one. The Mohs scale goes from 1 (talc, softest) to 10 (diamond, hardest).`
    :id==='gold'?`<b>Density</b> is how heavy a mineral is for its size: mass ÷ volume. It stays the same for big and small pieces, so it gives the mineral away.`
    :id==='streak'?`The <b>streak</b> (colour of a mineral's powder) and <b>luster</b> (how it shines) help name it, even when two minerals look alike.`
    :`<b>Minerals</b> are natural solids with a fixed recipe and neat crystals. Rocks are mixtures of them, and we dig them up to make everyday things.`);
  out.push(`Dropped in water it pushes up ${V} mL (1 mL = 1 cm³), so density = ${m} ÷ ${V} ≈ <b>${rho} g/cm³</b>.${r.rho>22?' No real mineral is that dense (gold, one of the densest, is 19.3): check the measurements.':r.rho<1.5?' That is too light for a real mineral: check the measurements.':''}`);
  out.push(id==='mohs'?(tools.length?`With hardness ${H}, it is scratched by: ${tools.join(', ')}. Best match: <b>${min}</b>.`:`With hardness ${H}, none of the field tools can scratch it. Best match: <b>${min}</b>.`)
    :id==='gold'?`Gold is 19.3 g/cm³, pyrite only about 5. The best match here is <b>${min}</b> (${fmt(r.mR,2)} g/cm³).`
    :id==='streak'?`Best match: <b>${min}</b>, streak: ${tx('s.'+r.id)}; luster: ${tx('l.'+r.M[5])}.`
    :`Best match: <b>${min}</b>. It is used for: ${tx('u.'+r.id)}.`);
  if(id==='mohs') out.push(`Safety: scratch an unseen spot and wear eye protection.`);
  out.push(`Try it: ${id==='mohs'?'move the hardness slider and watch which tools can still scratch it':'change the water displaced slider and watch the best match change'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(r.m),V:fmt(r.V),rho:fmt(r.rho,2),H:fmt(r.H,1),min:tx('m.'+r.id),st:tx('s.'+r.id)}),tx('t2.'+ex.id),tx('t3.'+ex.id),ex.id==='uses'?tx('t4.uses',{min:tx('m.'+r.id),u:tx('u.'+r.id)}):tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?3:t, RO=[], M=r.M;
  if(id==='mohs'){
    sky(c,W,H,THEME.sky2,THEME.sky); c.fillStyle=THEME.panel; rr(c,20,130,330,400,14); c.fill(); const Y=h=>505-(h-1)*40;
    c.font='800 13px '+CF; c.textAlign='left'; MOHS.forEach((k,i)=>{ const y=Y(i+1), on=i+1<=r.H; c.fillStyle=on?THEME.vel:THEME.grid; c.fillRect(40,y-12,(i+1)*14,22); c.fillStyle=THEME.ink; c.fillText((i+1)+'  '+tx('m.'+k),40+(i+1)*14+8,y+4,150); });
    TOOLS.forEach(([k,h],i)=>{ const y=Y(h)+(k==='glass'?14:0); c.fillStyle=THEME.gold; c.fillRect(300,y-1,30,2); c.textAlign='right'; c.fillText(tx('tool.'+k),296,y+4); });
    c.textAlign='left'; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(34,Y(r.H)); c.lineTo(340,Y(r.H)); c.stroke(); label(c,tx('c.here',{h:fmt(r.H,1)}),190,Y(r.H)-20,THEME.force,12);
    // the scratch test: tools take turns; a tool harder than the specimen leaves a groove
    const k=fin?TOOLS.length-1:Math.floor(T/1.6)%TOOLS.length, f=fin?1:(T%1.6)/1.6, tl=TOOLS[k], hard=tl[1]>r.H;
    c.fillStyle='#795548'; rr(c,420,330,500,40,8); c.fill(); specimen(c,660,330,3,M[4],T,M[5]==='metal'||M[5]==='adam');
    const x0=560, x1=560+200*clamp(f*1.3,0,1); if(hard){ c.strokeStyle='rgba(0,0,0,0.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(x0,262); c.lineTo(x1,256); c.stroke(); }
    else { c.fillStyle='rgba(150,150,150,0.8)'; c.fillRect(x0,262,Math.max(0,x1-x0),3); }
    c.fillStyle=THEME.gold; c.save(); c.translate(x1,250); c.rotate(-0.5); c.fillRect(-6,-70,12,70); c.restore();
    label(c,tx('tool.'+tl[0])+' ('+fmt(tl[1],1)+')',x1,170,THEME.gold,13); label(c,hard?tx('c.yes'):tx('c.no'),660,420,hard?THEME.good:THEME.force,14);
    RO.push(tx('p.H')+': '+fmt(r.H,1),tx('v.scr')+': '+(r.tools.length?r.tools.map(k=>tx('tool.'+k)).join(', '):tx('v.none')));
  } else if(id==='gold'){
    sky(c,W,H,'#4e342e','#8d6e63'); c.fillStyle='rgba(255,255,255,0.08)'; c.fillRect(0,420,W,120);
    // measuring cylinder: the water rises by the specimen's volume
    const cx=170, base=470, top=110, W0=40, ml=clamp(r.V,0,100), drop=fin?1:clamp(((T%5)-0.5)/1.2,0,1), lvl=base-(W0+ml*drop)*2.2;
    c.fillStyle='rgba(79,195,247,0.55)'; c.fillRect(cx-50,lvl,100,base-lvl); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(cx-50,top,100,base-top);
    c.font='800 11px '+CF; c.textAlign='right'; c.fillStyle=THEME.ink; for(let v=0;v<=160;v+=20){ const y=base-v*2.2; if(y<top) break; c.fillRect(cx-50,y,12,1.5); c.fillText(v+'',cx-56,y+4); }
    const sy=fin?base-20:top-40+(base-20-(top-40))*clamp(((T%5)-0.2)/1.3,0,1); specimen(c,cx,sy,0.7+clamp(r.V/100,0,1)*0.5,M[4],T,M[5]==='metal');
    label(c,tx('c.rise',{V:fmt(r.V)}),cx,top-70,THEME.ink,12);
    // balance
    c.fillStyle='#455a64'; rr(c,330,400,160,50,8); c.fill(); c.fillStyle='#b2dfdb'; rr(c,350,412,120,26,4); c.fill(); c.fillStyle='#263238'; c.font='800 18px '+CF; c.textAlign='center'; c.fillText(fmt(r.m)+' g',410,432);
    specimen(c,410,392,0.8,M[4],T,M[5]==='metal'); c.fillStyle='#90a4ae'; c.fillRect(350,396,120,6);
    // density bar chart
    c.fillStyle=THEME.panel; rr(c,540,150,410,370,14); c.fill(); const X=d=>600+d/20*320; c.font='800 12px '+CF; c.textAlign='left';
    [['quartz',2.65],['pyrite',5.0],['galena',7.5],['gold',19.3]].forEach(([k,d],i)=>{ const y=210+i*64; c.fillStyle=k==='gold'?'#ffd54f':THEME.muted; c.fillRect(600,y,X(d)-600,26); c.fillStyle=THEME.ink; c.fillText(tx('m.'+k)+' '+fmt(d,2),606,y+44); });
    const xm=X(clamp(r.rho,0,20)); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(xm,190); c.lineTo(xm,470); c.stroke(); label(c,'ρ = '+fmt(r.rho,2),xm,490,THEME.force,13);
    label(c,r.id==='gold'?tx('c.real'):tx('c.fake',{min:tx('m.'+r.id)}),745,170,r.id==='gold'?THEME.good:THEME.gold,13);
    RO.push('ρ = '+fmt(r.m)+' ÷ '+fmt(r.V)+' = '+fmt(r.rho,2)+' g/cm³',tx('v.id')+': '+tx('m.'+r.id),tx('v.streak')+': '+tx('s.'+r.id));
  } else if(id==='streak'){
    sky(c,W,H,'#8bc34a','#558b2f'); c.fillStyle='#a1887f'; c.beginPath(); c.ellipse(240,560,360,130,0,Math.PI,TAU); c.fill();
    // streak plate: rub the mineral; the powder colour is the streak
    c.fillStyle='#fafafa'; rr(c,80,250,420,140,10); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2; c.stroke();
    const f=fin?1:clamp((T%4)/3,0,1), sx=120+340*f; if(r.H<6.5){ c.strokeStyle=M[3]; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(120,320); c.lineTo(sx,320+6*Math.sin(f*9)); c.stroke(); c.lineCap='butt'; }
    specimen(c,sx,300,1.2,M[4],T,M[5]==='metal'||M[5]==='adam'); label(c,tx('c.plate'),290,410,THEME.ink,12);
    label(c,r.H<6.5?tx('c.streakis',{s:tx('s.'+r.id)}):tx('c.harder'),290,226,THEME.ink,13);
    // specimen card
    c.fillStyle=THEME.panel; rr(c,560,150,390,300,14); c.fill(); specimen(c,650,260,1.6,M[4],T,M[5]==='metal'||M[5]==='adam'); c.fillStyle=M[3]; rr(c,740,220,60,60,6); c.fill(); c.strokeStyle=THEME.muted; c.stroke();
    c.font='800 13px '+CF; c.textAlign='center'; c.fillStyle=THEME.ink; c.fillText(tx('c.colour'),650,310,150); c.fillText(tx('c.streak'),770,300,150);
    c.textAlign='left'; [[tx('v.id'),tx('m.'+r.id)],[tx('v.luster'),tx('l.'+M[5])],[tx('p.H'),fmt(r.mH,1)],['ρ',fmt(r.mR,2)+' g/cm³']].forEach(([a,b],i)=>{ c.fillStyle=THEME.muted; c.fillText(a,580,350+i*24,170); c.fillStyle=THEME.ink; c.fillText(b,760,350+i*24,180); });
    RO.push(tx('v.id')+': '+tx('m.'+r.id),tx('v.streak')+': '+tx('s.'+r.id),'ρ = '+fmt(r.rho,2)+' g/cm³ · '+tx('p.H')+' '+fmt(r.H,1));
  } else { // uses
    sky(c,W,H,THEME.sky2,THEME.sky); c.fillStyle='#9e9e9e'; c.fillRect(0,440,W,100);
    const items=[['talc','🧴'],['gypsum','🧱'],['halite','🧂'],['calcite','🏗️'],['quartz','⌚'],['hematite','🔩'],['corundum','🪚'],['diamond','💎'],['mica','💡'],['fluorite','🦷'],['feldspar','🍽️'],['gold','📱']];
    c.font='34px '+CF; c.textAlign='center'; items.forEach(([k,e],i)=>{ const x=70+(i%6)*95, y=150+Math.floor(i/6)*150, on=k===r.id, b=on&&!fin?6*Math.sin(T*4):0;
      c.fillStyle=on?THEME.gold:THEME.panel; rr(c,x-40,y-40+b,80,80,14); c.fill(); c.fillStyle=THEME.ink; c.fillText(e,x,y+12+b); c.font='800 11px '+CF; c.fillText(tx('m.'+k),x,y+56,90); c.font='34px '+CF; });
    // the identified mineral heads off to its use on a conveyor
    const cxp=fin?400:80+((T*80)%640); c.fillStyle='#616161'; c.fillRect(40,450,620,14); for(let x=50;x<660;x+=30){ c.fillStyle='#424242'; c.beginPath(); c.arc(x+((fin?0:T*80)%30),457,5,0,TAU); c.fill(); }
    specimen(c,cxp,438,0.9,M[4],T,M[5]==='metal'); label(c,tx('m.'+r.id)+': '+tx('u.'+r.id),360,510,THEME.ink,13);
    c.fillStyle=THEME.panel; rr(c,690,150,260,260,14); c.fill(); c.font='800 13px '+CF; c.textAlign='left'; c.fillStyle=THEME.ink; c.fillText(tx('c.why'),704,178,232);
    [[tx('p.H'),fmt(r.mH,1)],['ρ',fmt(r.mR,2)],[tx('v.luster'),tx('l.'+M[5])]].forEach(([a,b],i)=>{ c.fillStyle=THEME.muted; c.fillText(a,704,214+i*30,120); c.fillStyle=THEME.ink; c.fillText(b,830,214+i*30,110); });
    c.fillStyle=THEME.gold; c.fillText(r.mH>=7?tx('c.hard'):r.mH<=2.5?tx('c.soft'):tx('c.mid'),704,330,232);
    RO.push(tx('v.id')+': '+tx('m.'+r.id),'ρ = '+fmt(r.rho,2)+' g/cm³ · '+tx('p.H')+' '+fmt(r.H,1));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(r.m),V:fmt(r.V),H:fmt(r.H,1)}),steps:[`ρ = m ÷ V = ${fmt(r.m)} g ÷ ${fmt(r.V)} cm³ = ${fmt(r.rho,2)} g/cm³`,
    tx('s1b',{H:fmt(r.H,1),t:r.tools.length?r.tools.map(k=>tx('tool.'+k)).join(', '):tx('v.none')}),tx('s1c',{min:tx('m.'+r.id),h:fmt(r.mH,1),d:fmt(r.mR,2)})],ans:tx('a1',{rho:fmt(r.rho,2),min:tx('m.'+r.id)})};
  const M2=pick(MIN.filter(m=>['quartz','calcite','galena','pyrite','fluorite','hematite'].includes(m[0]))), V2=pick([4,5,10,20]), m2=+(M2[2]*V2).toFixed(1);
  const q2={q:tx('q2',{m:fmt(m2),a:50,b:50+V2}),steps:[`V = ${50+V2} − 50 = ${V2} mL = ${V2} cm³`,`ρ = ${fmt(m2)} ÷ ${V2} = ${fmt(M2[2],2)} g/cm³`,tx('s2c',{min:tx('m.'+M2[0])})],ans:tx('a2',{d:fmt(M2[2],2),min:tx('m.'+M2[0])})};
  const k3=pick(['gypsum','calcite','fluorite','apatite','feldspar','quartz']), h3=MOHS.indexOf(k3)+1, t3=TOOLS.filter(x=>x[1]>h3).map(x=>tx('tool.'+x[0]));
  const q3={q:tx('q3',{min:tx('m.'+k3)}),steps:[tx('s3a',{min:tx('m.'+k3),h:h3}),tx('s3b')],ans:t3.length?t3.join(', '):tx('v.none')};
  const isG=pick([true,false]), V4=pick([2,3,5]), m4=+((isG?19.3:5.0)*V4).toFixed(1);
  const q4={q:tx('q4',{m:fmt(m4),V:V4}),steps:[`ρ = ${fmt(m4)} ÷ ${V4} = ${fmt(m4/V4,2)} g/cm³`,tx('s4b')],ans:isG?tx('a4g'):tx('a4p')};
  return [cur,q2,q3,q4];
},
// "53 g" → mass; "20 mL" / "20 cm3" → volume; "hardness 7" / "mohs 7" → hardness
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const b=raw.slice(0,n.at);
    if(n.kind==='mass'){ setP('m',n.v*n.f*1000); n.kind='used'; return; }
    if(n.kind==='volume'){ setP('V',n.v*n.f); n.kind='used'; return; }
    if(/(hardness|mohs)\s*(of\s*)?(about\s*)?[-=]?\s*$/.test(b)||/^\s*on the mohs/.test(raw.slice(n.at).replace(/^[\d.]+/,''))){ setP('H',n.v); n.kind='used'; } }); },
tests:[
  ["en","mohs hardness scratch test: a mineral of hardness 7, 53 g and 20 mL","mohs",{"H":7,"m":53,"V":20}],
  ["en","is it real gold or fool's gold? the nugget is 100 g and pushes the water up 20 mL","gold",{"m":100,"V":20}],
  ["en","streak plate test on a mineral with hardness 6, 131.5 g and 25 cm3","streak",{"H":6,"m":131.5,"V":25}],
  ["en","uses of minerals at home: hardness 2, 46 g, 20 mL","uses",{"H":2,"m":46,"V":20}],
  ["en","now test a mineral of hardness 2.5 with the same sample","uses",{"H":2.5,"m":46,"V":20}]
],
i18n:{
 en:{
  "name":"Minerals & Rock Identification: Hardness, Streak & Density",
  "fsub":"ρ = density (g/cm³), m = mass on a balance (g), V = volume by water displacement (1 mL = 1 cm³); Mohs hardness 1 (talc) to 10 (diamond): a harder mineral scratches a softer one",
  "idea":"Minerals are natural, solid, inorganic substances with a definite chemical make-up and an orderly crystal structure; rocks are mixtures of minerals. Geologists identify a mineral with simple tests: hardness (what scratches it), streak (the colour of its powder), luster (how it shines), cleavage, and density, found by weighing it and measuring how much water it pushes up.",
  "p.m":"mass of the sample","p.V":"water displaced (volume)","p.H":"hardness (Mohs)",
  "ex.mohs":"🧪 Mohs scratch test in the school lab","ex.gold":"🪙 Real gold or fool's gold? (density test)","ex.streak":"🥾 Field trip: streak & luster","ex.uses":"🏠 Minerals we use every day",
  "v.rho":"density ρ","v.scr":"scratched by","v.none":"none of the field tools","v.id":"best match","v.streak":"streak","v.luster":"luster",
  "tool.fingernail":"fingernail","tool.coin":"copper coin","tool.nail":"steel nail","tool.glass":"glass plate","tool.plate":"streak plate",
  "m.talc":"talc","m.gypsum":"gypsum","m.halite":"halite (rock salt)","m.mica":"mica (muscovite)","m.gold":"gold","m.galena":"galena","m.calcite":"calcite","m.fluorite":"fluorite","m.apatite":"apatite",
  "m.hematite":"hematite","m.magnetite":"magnetite","m.pyrite":"pyrite (fool's gold)","m.feldspar":"feldspar (orthoclase)","m.quartz":"quartz","m.topaz":"topaz","m.corundum":"corundum","m.diamond":"diamond",
  "s.talc":"white","s.gypsum":"white","s.halite":"white","s.mica":"white","s.gold":"golden yellow","s.galena":"lead grey","s.calcite":"white","s.fluorite":"white","s.apatite":"white",
  "s.hematite":"reddish brown","s.magnetite":"black","s.pyrite":"greenish black","s.feldspar":"white","s.quartz":"colourless (harder than the plate)","s.topaz":"colourless (harder than the plate)","s.corundum":"colourless (harder than the plate)","s.diamond":"none (harder than the plate)",
  "l.metal":"metallic","l.glass":"glassy (vitreous)","l.pearl":"pearly","l.adam":"brilliant (adamantine)",
  "u.talc":"talcum powder, paint, paper","u.gypsum":"plaster of Paris, wallboard, cement","u.halite":"table salt, de-icing roads","u.mica":"electrical insulators, glittery paint","u.gold":"electronics, jewellery, coins",
  "u.galena":"main ore of lead (batteries)","u.calcite":"cement, lime, chalk, antacids","u.fluorite":"fluoride for toothpaste, steel making","u.apatite":"phosphate fertiliser","u.hematite":"main ore of iron (steel)",
  "u.magnetite":"iron ore, magnetic sand","u.pyrite":"sulfuric acid (once), fool's gold","u.feldspar":"porcelain, tiles, glass","u.quartz":"glass, sand, quartz watches, computer chips (silicon)",
  "u.topaz":"gemstones","u.corundum":"sandpaper, grinding (ruby and sapphire)","u.diamond":"drill bits, cutting tools, gems",
  "t1":"The sample has {m} g and pushes up {V} mL of water, so ρ = {rho} g/cm³. With hardness {H}, the best match is {min} (streak: {st}).",
  "t2.mohs":"How the Mohs scale works: a mineral scratches every mineral softer than itself and is scratched by every harder one. The scale only ranks order: diamond (10) is about 4 times harder than corundum (9), far more than one step.",
  "t3.mohs":"Ask: a mineral is scratched by a steel nail but not by a copper coin. Between which two numbers is its hardness? Which minerals could it be?",
  "t4.mohs":"Field kit: fingernail ≈ 2.5, copper coin ≈ 3.5, steel nail and glass ≈ 5.5, streak plate ≈ 6.5. Quartz (7) scratches glass, which is why wind-blown sand frosts old windows. Always scratch an unseen spot and wear eye protection.",
  "t2.gold":"Why density works: density depends on what the mineral is made of, not on its size, so a small and a large piece give the same value. Gold is very dense (19.3 g/cm³); pyrite looks golden but is only about 5.0 g/cm³ and leaves a greenish-black streak.",
  "t3.gold":"Ask: two golden nuggets both weigh 100 g. One pushes up 5 mL of water, the other 20 mL. Which one is gold?",
  "t4.gold":"Archimedes is said to have used the same idea to test a gold crown. Jewellers today still check density, and gold purity is given in karats (24 karat = pure gold).",
  "t2.streak":"Colour can fool you: impurities change a mineral's colour, but the powder (streak) stays the same. Hematite can look silver or black, yet its streak is always reddish brown. Minerals harder than the plate (about 6.5) leave no streak.",
  "t3.streak":"Ask: two grey, shiny samples look identical. One gives a black streak and is pulled by a magnet; the other gives a reddish-brown streak. What are they?",
  "t4.streak":"Other clues: luster (metallic, glassy, pearly), cleavage (breaking along flat planes, like mica's sheets), crystal shape, magnetism (magnetite) and the fizz of calcite in weak acid. See The Rock Cycle for how minerals make up rocks.",
  "t2.uses":"Each use matches a property: hard minerals cut and grind, soft ones make powders, minerals rich in a metal are ores. India has large reserves of iron ore (hematite) and mica; the USA mines large amounts of gypsum and phosphate (apatite).",
  "t3.uses":"Ask: look around the classroom. Which objects came from minerals? (Chalk, glass windows, the metal in the chairs, the graphite in pencils.)",
  "t4.uses":"{min} is used for: {u}. Mining minerals needs energy and water and changes the land, so recycling metals and glass saves resources. See Natural Resources.",
  "q1":"On the board: a sample has a mass of {m} g, displaces {V} mL of water and has hardness {H}. Find its density, which field tools scratch it, and identify it.",
  "s1b":"hardness {H}: scratched by tools harder than it: {t}","s1c":"closest match: {min} (hardness {h}, ρ = {d} g/cm³)","a1":"ρ = {rho} g/cm³; probably {min}",
  "q2":"A {m} g mineral is lowered into a measuring cylinder. The water rises from {a} mL to {b} mL. What is its density, and which mineral could it be?",
  "s2c":"compare with the table: {min}","a2":"{d} g/cm³: {min}",
  "q3":"Which field tools (fingernail 2.5, copper coin 3.5, steel nail 5.5, glass 5.5, streak plate 6.5) will scratch {min}?",
  "s3a":"{min} is {h} on the Mohs scale","s3b":"only tools harder than the mineral leave a scratch",
  "q4":"A golden nugget has a mass of {m} g and a volume of {V} cm³. Is it gold (19.3 g/cm³) or pyrite (5.0 g/cm³)?",
  "s4b":"compare with gold 19.3 g/cm³ and pyrite 5.0 g/cm³","a4g":"gold (19.3 g/cm³)","a4p":"pyrite, fool's gold (5.0 g/cm³)",
  "c.here":"hardness {h}","c.yes":"scratch! the tool is harder","c.no":"no scratch: the mineral is harder",
  "c.rise":"water rises {V} mL","c.real":"real gold!","c.fake":"not gold: {min}",
  "c.plate":"streak plate (unglazed porcelain)","c.streakis":"streak: {s}","c.harder":"harder than the plate: no streak","c.colour":"colour","c.streak":"streak",
  "c.why":"why it fits the job","c.hard":"very hard: cuts and grinds","c.soft":"soft: makes powders","c.mid":"medium: building and industry"
 }
},
kw:{
  en:{law:["mineral","minerals","mohs","hardness scale","streak","luster","lustre","cleavage","fool's gold","pyrite","rock identification","identify a mineral","identify the mineral","specific gravity"],
    ex:{mohs:["mohs","scratch","scratch test"],gold:["real gold","fool's gold","pyrite","nugget","gold or"],streak:["streak","luster","lustre","field trip","streak plate","hematite","magnetite"],
      uses:["uses of minerals","minerals we use","mineral uses","minerals at home","ores"]},
    param:{m:["mass"],V:["volume"],H:["hardness"]},
    mn:["mineral","mohs","streak plate","streak test","fool's gold","pyrite","calcite","feldspar","talc","gypsum","hematite","galena","magnetite","specific gravity","rock identification"]}
}
});
})(window.TB);
