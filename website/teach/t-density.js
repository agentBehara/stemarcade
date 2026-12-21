// Density — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='density', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// reference materials (g/cm³) for the density ladder and "closest material"
const MATS=[['cork',0.24],['wood',0.6],['ice',0.92],['water',1],['alu',2.7],['brass',8.5],['gold',19.3]];
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const ease=u=>u*u*(3-2*u);
const LO=0.1, HI=30, YB=500, YT=168, LY=r=>YB-(Math.log10(clamp(r,LO,HI))-Math.log10(LO))/(Math.log10(HI)-Math.log10(LO))*(YB-YT);
function ladder(c,rho,k){
  const x=760; c.fillStyle=THEME.panel; rr(c,x-14,YT-8,28,YB-YT+16,12); c.fill();
  const yw=LY(1); c.fillStyle='rgba(66,165,245,0.28)'; c.fillRect(x-10,yw,20,YB-yw);
  c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([6,4]); c.beginPath(); c.moveTo(x-40,yw); c.lineTo(x+14,yw); c.stroke(); c.setLineDash([]);
  let prev=1e9; MATS.forEach(([id,v])=>{ const y0=LY(v); const y=Math.min(y0,prev-21); prev=y;
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+10,y0); c.lineTo(x+22,y); c.stroke();
    label(c,tx('c.'+id)+' '+fmt(v),x+26,y,id==='water'?THEME.vel:THEME.ink,13,'left'); });
  label(c,'↑ '+tx('c.sink'),x,YT-24,THEME.fric,13); label(c,'↓ '+tx('c.float'),x,YB+24,THEME.good,13);
  const yv=LY(rho), y=YB+(yv-YB)*k; c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x-22,y-9); c.lineTo(x-22,y+9); c.closePath(); c.fill();
  label(c,'ρ = '+fm(rho)+(rho>HI?' ↑':rho<LO?' ↓':''),x-28,y,THEME.gold,15,'right');
}
function glass(c,x,y,w,h){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y+h); c.lineTo(x+w-6,y+h); c.lineTo(x+w,y); c.stroke(); }
TB.topic({
id:ID, subj:'phy', ord:5.2, short:"ρ = m/V",
hint:["mass","volume"],
route:[{re:'\\b(densit|dense|denser|densidad|densa|denso)|\\d\\s*(g\\s*/\\s*(cm|ml)|kg\\s*/\\s*m(³|3))', s:6},{kw:'db', s:5},{re:'\\d\\s*g\\s[\\s\\S]*\\d\\s*(cm³|cm3)', s:8}],   // a mass and a volume together = density
formula:'ρ = m ÷ V',
params:{ m:{l:'p.m',u:'g',min:0.1,max:50000,step:0.1,kind:'mass'}, V:{l:'p.V',u:'cm³',min:0.1,max:100000,step:0.1,kind:'volume'} },
examples:[   // cap = the volume (cm³) drawn full size in this scene
  {id:'bangle',set:{m:38.6,V:2},cap:2},
  {id:'oil',set:{m:91,V:100},cap:100},
  {id:'ice',set:{m:27.5,V:30},cap:30},
  {id:'suitcase',set:{m:23000,V:60000},cap:60000}
],
calc(p){ const rho=p.m/p.V; let near=MATS[0], best=1e9; MATS.forEach(M=>{ const d=Math.abs(Math.log(rho/M[1])); if(d<best){ best=d; near=M; } });
  return {rho,kg:rho*1000,near:near[0],st:rho<0.995?'float':rho>1.005?'sink':'hang',under:Math.min(rho,1)*100}; },
vals(p,r,ex){ return [[tx('v.m'),fm(p.m)+' g ('+fm(p.m/1000)+' kg)'],[tx('v.V'),fm(p.V)+' cm³ = '+fm(p.V)+' mL'],[tx('v.rho'),fm(r.rho)+' g/cm³'],[tx('v.kg'),fm(r.kg)+' kg/m³'],
  [tx('v.near'),tx('c.'+r.near)],[tx('v.water'),tx('v.'+r.st)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const m=fm(p.m), V=fm(p.V), d=fm(r.rho), out=[];
  out.push({bangle:`A bangle has a mass of ${m} g (grams: how much stuff is in it) and takes up ${V} cm³ of space (cubic centimetres, the same as mL). Is it real gold?`,
    oil:`${V} mL of cooking oil (mL: how much space it fills, the same as cm³) has a mass of ${m} g (grams: how much stuff is in it).`,
    ice:`An ice cube takes up ${V} cm³ of space (cubic centimetres, the same as mL) and has a mass of ${m} g (grams: how much stuff is in it).`,
    suitcase:`A packed suitcase has a mass of ${m} g, that is ${fm(p.m/1000)} kg, and it fills ${V} cm³, that is ${fm(p.V/1000)} litres.`}[ex.id]);
  out.push(`<b>Density</b> tells how tightly stuff is packed into a space. Find it by sharing the mass over the space: mass ÷ volume. Water's density is 1 g/cm³.`);
  out.push(`${m} ÷ ${V} = <b>${d} g/cm³</b>.`+(r.rho>23?` No real material is that dense (the densest metal is about 22.6), so these numbers could not happen in real life.`:r.rho<0.1?` That is lighter than everything on the ladder, even cork.`:ex.id==="oil"?"":` On the ladder, that is closest to ${tx("c."+r.near)}.`));
  out.push(r.st==='float'?`${d} is less than water's 1, so it <b>floats</b>, with about ${fmt(r.under,0)}% of it under the surface.`:r.st==='sink'?`${d} is more than water's 1, so it <b>sinks</b> in water.`:`${d} is the same as water, so it neither floats nor sinks: it stays where you put it.`);
  if(ex.id==='bangle') out.push(Math.abs(r.rho-19.3)/19.3<0.04?`Pure gold is 19.3 g/cm³, so this bangle matches gold.`:`Pure gold is 19.3 g/cm³, so this bangle is not pure gold.`);
  out.push(`Try it: move the mass slider and watch the gold arrow on the density ladder climb toward "sinks" or drop toward "floats".`);
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fm(p.m),V:fm(p.V),d:fm(r.rho),kg:fm(r.kg)}),
  tx('t2.'+r.st,{d:fm(r.rho),u:fmt(r.under,0)}),
  tx('t3',{d:fm(r.rho)}), tx('t4.'+ex.id,{V:fm(p.m/8.5),L:fm(p.V/1000),lim:fm(23000/p.V)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, ink=THEME.ink, ms='m = '+fm(p.m)+' g', Vs='V = '+fm(p.V)+' cm³';
  const big=clamp(p.V/ex.cap,0.05,1.6);
  if(ex.id==='bangle'){
    c.fillStyle='#8d6e63'; c.fillRect(0,482,W,58);
    const x=110,y=170,w=120,h=300, L0=380, rise=big*60, u=done?1:(t%6)/6;
    const by=110+(452-110)*ease(clamp((u-0.08)/0.4,0,1)), fr=clamp((by-L0)/(452-L0),0,1), lev=L0-rise*fr;
    c.fillStyle='rgba(100,181,246,0.45)'; c.fillRect(x,lev,w,y+h-lev);
    c.strokeStyle='#e6b422'; c.lineWidth=9; c.beginPath(); c.ellipse(x+w/2,by,36,10,0,0,7); c.stroke();
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+h); c.lineTo(x+w,y+h); c.lineTo(x+w,y); c.stroke();
    c.fillStyle=THEME.muted; for(let i=1;i<=12;i++) c.fillRect(x+w-16,y+h-i*24,i%4?8:16,2);
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x+w,L0); c.lineTo(x+w+40,L0); c.moveTo(x+w,lev); c.lineTo(x+w+40,lev); c.stroke(); c.setLineDash([]);
    label(c,'+'+fm(p.V)+' mL',x+w+46,L0-rise/2-6,THEME.vel,16,'left');
    c.fillStyle='#455a64'; rr(c,320,430,180,52,10); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(335,420,150,10);
    label(c,ms,410,456,THEME.gold,17);
    const real=Math.abs(r.rho-19.3)/19.3<0.04; label(c,real?tx('c.real'):tx('c.fake'),290,130,real?THEME.good:THEME.fric,17);
  } else if(ex.id==='oil'){
    c.fillStyle='#a1887f'; c.fillRect(0,480,W,60); c.fillStyle='#6d4c41'; c.fillRect(0,480,W,8);
    const x=120,w=210,bot=476, wh=150, th=big*55+10, sinkOil=r.rho>1;
    const wTop=sinkOil?bot-th-wh:bot-wh, wBot=sinkOil?bot-th:bot, oTop=sinkOil?bot-th:bot-wh-th, oBot=oTop+th;
    c.fillStyle='rgba(100,181,246,0.5)'; c.fillRect(x+3,wTop,w-6,wBot-wTop);
    c.fillStyle='rgba(244,197,66,0.85)'; c.fillRect(x+3,oTop,w-6,th);
    if(!done) for(let k=0;k<5;k++){ const ph=(t*0.3+k/5)%1, dx=x+30+k*36, dy=sinkOil?wTop+8+ph*(wBot-wTop-16):wBot-8-ph*(wBot-wTop-16);
      c.fillStyle='#f4c542'; c.beginPath(); c.arc(dx,dy,6+2*Math.sin(k),0,7); c.fill(); }
    glass(c,x,170,w,bot-170+4);
    label(c,tx('c.oil'),x+w+14,oTop+th/2,'#e0a800',15,'left'); label(c,tx('c.water'),x+w+14,(wTop+wBot)/2,THEME.vel,15,'left');
    c.fillStyle='#f9a825'; rr(c,430,330,56,140,12); c.fill(); c.fillStyle='#c62828'; c.fillRect(446,300,24,32);
    label(c,ms+' · '+Vs,230,136,ink,16);
  } else if(ex.id==='ice'){
    c.fillStyle='#bcaaa4'; c.fillRect(0,482,W,58);
    const x=110,w=230,bot=476,surf=250, s=clamp(Math.cbrt(p.V)*18,26,120), bob=done?0:4*Math.sin(2.2*t);
    let top; if(r.rho<1) top=surf-s*(1-r.rho)+bob; else { const u=done?1:clamp((t%6)/3,0,1); top=surf-s*0.4+(bot-4-s-(surf-s*0.4))*ease(u); }
    c.fillStyle='rgba(225,245,254,0.95)'; rr(c,x+w/2-s/2,top,s,s,6); c.fill();
    c.fillStyle='rgba(129,212,250,0.38)'; c.fillRect(x+4,surf,w-8,bot-surf);
    c.strokeStyle='#ffffff'; c.lineWidth=2.5; rr(c,x+w/2-s/2,top,s,s,6); c.stroke();
    c.strokeStyle='#81d4fa'; c.lineWidth=2; c.beginPath(); c.moveTo(x+4,surf); c.lineTo(x+w-4,surf); c.stroke();
    c.strokeStyle='#e53935'; c.lineWidth=7; c.beginPath(); c.moveTo(x+w-50,bot-20); c.lineTo(x+w+10,130); c.stroke();
    glass(c,x,170,w,bot-170+4);
    label(c,r.rho<1?tx('c.under',{u:fmt(r.under,0)}):tx('c.sinks'),x+w/2,150,r.rho<1?THEME.good:THEME.fric,16);
    label(c,ms+' · '+Vs,x+w/2,512,ink,15);
  } else {
    c.fillStyle='#90a4ae'; c.fillRect(0,470,W,70);
    const sh=clamp(Math.cbrt(p.V)*4.6,60,220), x=80, w=320, yb=440, yt=yb-sh, n=8, k=done?n:Math.floor(clamp((t%7)/4.5,0,1)*n);
    c.fillStyle='#37474f'; rr(c,50,yb,380,30,8); c.fill();
    const lh=sh*0.45; c.fillStyle='#0d47a1'; rr(c,x+8,yt-lh,w-16,lh+10,14); c.fill(); c.fillStyle='rgba(255,255,255,0.18)'; rr(c,x+22,yt-lh+12,w-44,lh-20,10); c.fill();
    c.fillStyle='#1565c0'; rr(c,x,yt,w,sh,14); c.fill(); c.fillStyle='rgba(0,0,0,0.25)'; rr(c,x+10,yt+10,w-20,sh-20,10); c.fill();
    const rows=4, cols=2, ih=(sh-28)/rows, iw=(w-28)/cols;
    for(let i=0;i<k;i++){ const row=Math.floor(i/cols), col=i%cols; c.fillStyle=i%3===0?'#6d4c41':i%3===1?'#f48fb1':'#aed581'; rr(c,x+14+col*iw+2,yb-14-(row+1)*ih+2,iw-4,ih-4,6); c.fill(); }
    if(!done&&k<n){ const fy=yt-lh+((t*1.6)%1)*(lh+20); c.fillStyle='#f48fb1'; rr(c,x+w/2-40,fy,80,26,6); c.fill(); }
    label(c,fm(p.m/1000*k/n)+' kg',240,yb+15,THEME.gold,16);
    label(c,'V = '+fm(p.V/1000)+' L',240,Math.max(20,yt-lh-22),ink,16);
  }
  ladder(c,r.rho,done?1:ease(clamp((t%8)/2.5,0,1)));
  readout(c,[ms,Vs,'ρ = m ÷ V = '+fm(r.rho)+' g/cm³','ρ = '+fm(r.kg)+' kg/m³'],W-300,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fm(p.m),V:fm(p.V)}),steps:['ρ = m ÷ V',`ρ = ${fm(p.m)} ÷ ${fm(p.V)} = ${fm(r.rho)} g/cm³`,tx('s1c')],ans:`ρ = ${fm(r.rho)} g/cm³ = ${fm(r.kg)} kg/m³ · ${tx('v.'+r.st)}`};
  const d2=pick([2.7,7.9,8.9,11.3,19.3]), V2=pick([10,20,50]), m2=+(d2*V2).toFixed(2);
  const q2={q:tx('q2',{m:fmt(m2),V:V2}),steps:['ρ = m ÷ V',`ρ = ${fmt(m2)} ÷ ${V2} = ${fmt(d2)} g/cm³`,tx('s2b',{d:fmt(d2),kg:fmt(d2*1000)})],ans:`ρ = ${fmt(d2)} g/cm³ = ${fmt(d2*1000)} kg/m³`};
  const d3=pick([0.8,0.9,1.03,1.26]), V3=pick([50,200,500,1000]), m3=d3*V3;
  const q3={q:tx('q3',{d:d3,V:V3}),steps:['m = ρ × V',`m = ${d3} × ${V3}`],ans:`m = ${fmt(m3)} g (${fmt(m3/1000)} kg)`};
  const d4=pick([2,2.5,4,5]), m4=pick([100,200,300,500]), V4=m4/d4;
  const q4={q:tx('q4',{m:m4,d:d4}),steps:['V = m ÷ ρ',`V = ${m4} ÷ ${d4} = ${fmt(V4)} cm³`],ans:tx('a4',{V:fmt(V4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  let m=null, V=null, d=null; const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const dm=/(\d+(?:\.\d+)?)\s*(g\s*\/\s*(?:cm³|cm3|cm\^3|cc|ml)|kg\s*\/\s*(?:m³|m3|m\^3|l\b))/.exec(q);
  if(dm){ d=+dm[1]*(/^kg\s*\/\s*m/.test(dm[2])?0.001:1); take(+dm[1]); }
  const cc=/(\d+(?:\.\d+)?)\s*(cm³|cm\^3|cc\b|सेमी³|సెం\.?మీ³|செ\.?மீ³|ಸೆಂ\.?ಮೀ³)/.exec(q); if(cc){ V=+cc[1]; take(V); }
  const lit=/(\d+(?:\.\d+)?)\s*(litros?|लीटर|लिटर|లీటర్|லிட்டர்|ಲೀಟರ್)/.exec(q); if(V==null&&lit){ V=+lit[1]*1000; take(+lit[1]); }
  const grm=/(\d+(?:\.\d+)?)\s*(ग्राम|గ్రాము|గ్రాముల|గ్రాం|கிராம்|ಗ್ರಾಂ|gramos?)/.exec(q); if(grm){ m=+grm[1]; take(m); }
  const ms=x.byKind('mass'), vs=x.byKind('volume');
  if(m==null&&ms[0]) m=ms[0].v*ms[0].f*1000; if(V==null&&vs[0]) V=vs[0].v*vs[0].f;
  if(d!=null){ const D=fm(d);
    if(m!=null&&V==null){ setP('m',m); setP('V',m/d,tx('und.dV',{d:D,V:fm(m/d)})); }
    else if(V!=null&&m==null){ setP('V',V); setP('m',d*V,tx('und.dm',{d:D,m:fm(d*V)})); }
    else if(m==null&&V==null) setP('m',d*x.p.V,tx('und.dm',{d:D,m:fm(d*x.p.V)}));
    else { setP('m',m); setP('V',V); }
    return; }
  if(m!=null) setP('m',m); if(V!=null) setP('V',V);
},
tests:[
  ["en","a gold bangle of 38.6 g pushes up 2 cm³ of water","bangle",{"m":38.6,"V":2}],
  ["en","is this bangle real gold? 30 g with a volume of 3.5 cm³","bangle",{"m":30,"V":3.5}],
  ["en","oil floating on water: 91 g of oil fills 100 mL","oil",{"m":91,"V":100}],
  ["en","an ice cube of 30 cm³ with a density of 0.92 g/cm³","ice",{"V":30,"m":27.6}],
  ["en","packing a suitcase: 23 kg in a 60 litre case","suitcase",{"m":23000,"V":60000}],
  ["es","brazalete de oro de 38.6 g que desplaza 2 cm³ de agua","bangle",{"m":38.6,"V":2}],
  ["es","maleta de 23 kilos y 60 litros, ¿qué densidad tiene?","suitcase",{"m":23000,"V":60000}],
  ["hi","सोने का कंगन 38.6 ग्राम, पानी 2 मिली ऊपर चढ़ा","bangle",{"m":38.6,"V":2}],
  ["hi","पानी पर तेल: 100 मिली तेल का द्रव्यमान 91 ग्राम, घनत्व बताओ","oil",{"m":91,"V":100}],
  ["te","ఐస్ ముక్క 30 మి.లీ, సాంద్రత 0.92 g/cm³","ice",{"V":30,"m":27.6}],
  ["te","23 కిలోల సూట్‌కేస్, 60 లీటర్లు","suitcase",{"m":23000,"V":60000}],
  ["ta","தங்க வளையல் 38.6 கிராம், பருமன் 2 மி.லி","bangle",{"m":38.6,"V":2}],
  ["ta","நீரின் மேல் எண்ணெய்: 100 மி.லி எண்ணெய் 91 கிராம்","oil",{"m":91,"V":100}],
  ["kn","ಚಿನ್ನದ ಬಳೆ 38.6 ಗ್ರಾಂ, ಗಾತ್ರ 2 ಮಿ.ಲೀ","bangle",{"m":38.6,"V":2}],
  ["kn","ಸೂಟ್‌ಕೇಸ್ 23 ಕಿಲೋ, 60 ಲೀಟರ್, ಸಾಂದ್ರತೆ ಎಷ್ಟು","suitcase",{"m":23000,"V":60000}]
],
i18n:{
 en:{
  "name":"Density",
  "fsub":"density = mass ÷ volume; water is 1 g/cm³ (1000 kg/m³)",
  "idea":"Density tells how tightly mass is packed into a space. Things less dense than a liquid float on it; denser things sink.",
  "p.m":"mass m","p.V":"volume V",
  "ex.bangle":"💍 Gold or fake bangle","ex.oil":"🫗 Oil on water","ex.ice":"🧊 Ice in a drink","ex.suitcase":"🧳 Packing a suitcase",
  "v.m":"mass","v.V":"volume","v.rho":"density ρ","v.kg":"density (SI)","v.near":"closest material","v.water":"in water it",
  "v.float":"floats","v.sink":"sinks","v.hang":"neither floats nor sinks",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, which is {kg} kg/m³.",
  "t2.float":"{d} g/cm³ is less than water's 1 g/cm³, so it floats, with about {u}% of it under the surface.",
  "t2.sink":"{d} g/cm³ is more than water's 1 g/cm³, so it sinks.",
  "t2.hang":"{d} g/cm³ is the same as water, so it stays wherever it is put in the water.",
  "t3":"Ask: if we cut it in half, what is the density of each half? (Mass and volume both halve, so it is still {d} g/cm³.)",
  "t4.bangle":"Pure gold is 19.3 g/cm³. A fake brass bangle (8.5 g/cm³) of the same mass would push up {V} cm³ of water, more than twice as much.",
  "t4.oil":"Cooking oil (about 0.91 g/cm³) is less dense than water, so it rises and spreads as a layer on top. That is why oil spills float on the sea.",
  "t4.ice":"Water expands when it freezes, so ice (about 0.92 g/cm³) is less dense than water. Ice floats and ponds freeze from the top, so fish live on below.",
  "t4.suitcase":"Airlines limit mass as well as size: {L} L at the 23 kg limit allows an average of only {lim} g/cm³. Books fill the mass limit fast; clothes fill the space first.",
  "q1":"On the board: an object has a mass of {m} g and a volume of {V} cm³. What is its density? Does it float in water?",
  "s1c":"Compare with water, 1 g/cm³: less floats, more sinks.",
  "q2":"A metal block has a mass of {m} g and a volume of {V} cm³. Find its density in g/cm³ and in kg/m³.",
  "s2b":"1 g/cm³ = 1000 kg/m³, so {d} g/cm³ = {kg} kg/m³",
  "q3":"A liquid has a density of {d} g/cm³. What is the mass of {V} mL of it? (1 mL = 1 cm³)",
  "q4":"A stone of mass {m} g with a density of {d} g/cm³ is lowered into a measuring cylinder of water. By how much does the water level rise?",
  "a4":"V = {V} cm³: the level rises by {V} mL",
  "und.dm":"density {d} g/cm³ → m = ρV = {m} g","und.dV":"density {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"cork","c.wood":"wood","c.ice":"ice","c.water":"water","c.alu":"aluminium","c.brass":"brass","c.gold":"gold","c.oil":"oil",
  "c.float":"floats in water","c.sink":"sinks in water","c.real":"✔ matches gold","c.fake":"✘ not pure gold","c.under":"{u}% under the surface","c.sinks":"it sinks"
 },
 es:{
  "name":"Densidad",
  "fsub":"densidad = masa ÷ volumen; el agua tiene 1 g/cm³ (1000 kg/m³)",
  "idea":"La densidad dice cuánta masa cabe en un espacio. Lo menos denso que un líquido flota en él; lo más denso se hunde.",
  "p.m":"masa m","p.V":"volumen V",
  "ex.bangle":"💍 Pulsera de oro o falsa","ex.oil":"🫗 Aceite sobre agua","ex.ice":"🧊 Hielo en una bebida","ex.suitcase":"🧳 Hacer la maleta",
  "v.m":"masa","v.V":"volumen","v.rho":"densidad ρ","v.kg":"densidad (SI)","v.near":"material más parecido","v.water":"en agua",
  "v.float":"flota","v.sink":"se hunde","v.hang":"ni flota ni se hunde",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, es decir, {kg} kg/m³.",
  "t2.float":"{d} g/cm³ es menos que el 1 g/cm³ del agua: flota, con cerca del {u}% bajo la superficie.",
  "t2.sink":"{d} g/cm³ es más que el 1 g/cm³ del agua: se hunde.",
  "t2.hang":"{d} g/cm³ es igual que el agua: se queda donde se le pone dentro del agua.",
  "t3":"Pregunta: si lo cortamos por la mitad, ¿qué densidad tiene cada mitad? (La masa y el volumen se reducen a la mitad: sigue siendo {d} g/cm³.)",
  "t4.bangle":"El oro puro tiene 19.3 g/cm³. Una pulsera falsa de latón (8.5 g/cm³) con la misma masa desplazaría {V} cm³ de agua, más del doble.",
  "t4.oil":"El aceite de cocina (unos 0.91 g/cm³) es menos denso que el agua: sube y forma una capa arriba. Por eso los derrames de petróleo flotan en el mar.",
  "t4.ice":"El agua se expande al congelarse, así que el hielo (unos 0.92 g/cm³) es menos denso que el agua. El hielo flota y los estanques se congelan por arriba: los peces siguen vivos debajo.",
  "t4.suitcase":"Las aerolíneas limitan la masa además del tamaño: {L} L con el límite de 23 kg permiten una media de solo {lim} g/cm³. Los libros llenan el límite de masa enseguida; la ropa llena antes el espacio.",
  "q1":"En la pizarra: un objeto tiene una masa de {m} g y un volumen de {V} cm³. ¿Cuál es su densidad? ¿Flota en el agua?",
  "s1c":"Compara con el agua, 1 g/cm³: si es menor flota, si es mayor se hunde.",
  "q2":"Un bloque de metal tiene una masa de {m} g y un volumen de {V} cm³. Halla su densidad en g/cm³ y en kg/m³.",
  "s2b":"1 g/cm³ = 1000 kg/m³, así que {d} g/cm³ = {kg} kg/m³",
  "q3":"Un líquido tiene una densidad de {d} g/cm³. ¿Qué masa tienen {V} mL de él? (1 mL = 1 cm³)",
  "q4":"Una piedra de {m} g y densidad {d} g/cm³ se mete en una probeta con agua. ¿Cuánto sube el nivel del agua?",
  "a4":"V = {V} cm³: el nivel sube {V} mL",
  "und.dm":"densidad {d} g/cm³ → m = ρV = {m} g","und.dV":"densidad {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"corcho","c.wood":"madera","c.ice":"hielo","c.water":"agua","c.alu":"aluminio","c.brass":"latón","c.gold":"oro","c.oil":"aceite",
  "c.float":"flota en agua","c.sink":"se hunde en agua","c.real":"✔ coincide con el oro","c.fake":"✘ no es oro puro","c.under":"{u}% bajo la superficie","c.sinks":"se hunde"
 },
 hi:{
  "name":"घनत्व",
  "fsub":"घनत्व = द्रव्यमान ÷ आयतन; पानी का घनत्व 1 g/cm³ (1000 kg/m³) है",
  "idea":"घनत्व बताता है कि किसी जगह में कितना द्रव्यमान भरा है। द्रव से कम घनत्व वाली चीज़ उस पर तैरती है; ज़्यादा घनत्व वाली डूबती है।",
  "p.m":"द्रव्यमान m","p.V":"आयतन V",
  "ex.bangle":"💍 असली या नकली सोने का कंगन","ex.oil":"🫗 पानी पर तेल","ex.ice":"🧊 शरबत में बर्फ़","ex.suitcase":"🧳 सूटकेस में सामान",
  "v.m":"द्रव्यमान","v.V":"आयतन","v.rho":"घनत्व ρ","v.kg":"घनत्व (SI मात्रक)","v.near":"सबसे मिलता पदार्थ","v.water":"पानी में यह",
  "v.float":"तैरता है","v.sink":"डूबता है","v.hang":"न तैरता है, न डूबता है",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, यानी {kg} kg/m³।",
  "t2.float":"{d} g/cm³ पानी के 1 g/cm³ से कम है, इसलिए यह तैरता है और लगभग {u}% भाग सतह के नीचे रहता है।",
  "t2.sink":"{d} g/cm³ पानी के 1 g/cm³ से अधिक है, इसलिए यह डूब जाता है।",
  "t2.hang":"{d} g/cm³ पानी के बराबर है, इसलिए पानी में जहाँ रखो वहीं रुका रहता है।",
  "t3":"पूछिए: इसे आधा काट दें तो हर आधे का घनत्व कितना होगा? (द्रव्यमान और आयतन दोनों आधे होते हैं, घनत्व {d} g/cm³ ही रहता है।)",
  "t4.bangle":"शुद्ध सोने का घनत्व 19.3 g/cm³ है। उतने ही द्रव्यमान का नकली पीतल का कंगन (8.5 g/cm³) {V} cm³ पानी ऊपर चढ़ाएगा, दोगुने से भी ज़्यादा।",
  "t4.oil":"खाने का तेल (लगभग 0.91 g/cm³) पानी से कम घना है, इसलिए ऊपर उठकर परत बना लेता है। इसीलिए समुद्र में फैला तेल ऊपर तैरता है।",
  "t4.ice":"जमने पर पानी फैलता है, इसलिए बर्फ़ (लगभग 0.92 g/cm³) पानी से कम घनी है। बर्फ़ तैरती है और तालाब ऊपर से जमता है, नीचे मछलियाँ जीवित रहती हैं।",
  "t4.suitcase":"हवाई यात्रा में आकार के साथ द्रव्यमान की भी सीमा होती है: {L} L के सूटकेस में 23 kg की सीमा पर औसत घनत्व केवल {lim} g/cm³ हो सकता है। किताबें जल्दी भार-सीमा भर देती हैं; कपड़े पहले जगह भरते हैं।",
  "q1":"बोर्ड पर: एक वस्तु का द्रव्यमान {m} g और आयतन {V} cm³ है। इसका घनत्व कितना है? क्या यह पानी में तैरेगी?",
  "s1c":"पानी (1 g/cm³) से तुलना करें: कम हो तो तैरती है, अधिक हो तो डूबती है।",
  "q2":"धातु के एक गुटके का द्रव्यमान {m} g और आयतन {V} cm³ है। इसका घनत्व g/cm³ और kg/m³ में ज्ञात कीजिए।",
  "s2b":"1 g/cm³ = 1000 kg/m³, इसलिए {d} g/cm³ = {kg} kg/m³",
  "q3":"एक द्रव का घनत्व {d} g/cm³ है। इसके {V} mL का द्रव्यमान कितना होगा? (1 mL = 1 cm³)",
  "q4":"{m} g द्रव्यमान और {d} g/cm³ घनत्व वाला पत्थर पानी भरे मापक सिलिंडर में डाला गया। पानी का तल कितना ऊपर उठेगा?",
  "a4":"V = {V} cm³: तल {V} mL ऊपर उठता है",
  "und.dm":"घनत्व {d} g/cm³ → m = ρV = {m} g","und.dV":"घनत्व {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"कॉर्क","c.wood":"लकड़ी","c.ice":"बर्फ़","c.water":"पानी","c.alu":"एल्युमिनियम","c.brass":"पीतल","c.gold":"सोना","c.oil":"तेल",
  "c.float":"पानी में तैरे","c.sink":"पानी में डूबे","c.real":"✔ सोने से मेल","c.fake":"✘ शुद्ध सोना नहीं","c.under":"{u}% सतह के नीचे","c.sinks":"डूब जाता है"
 },
 te:{
  "name":"సాంద్రత",
  "fsub":"సాంద్రత = ద్రవ్యరాశి ÷ ఘనపరిమాణం; నీటి సాంద్రత 1 g/cm³ (1000 kg/m³)",
  "idea":"ఒక స్థలంలో ఎంత ద్రవ్యరాశి కుదించబడి ఉందో సాంద్రత చెబుతుంది. ద్రవం కంటే తక్కువ సాంద్రత ఉన్నవి దానిపై తేలుతాయి; ఎక్కువ ఉన్నవి మునుగుతాయి.",
  "p.m":"ద్రవ్యరాశి m","p.V":"ఘనపరిమాణం V",
  "ex.bangle":"💍 అసలు లేదా నకిలీ బంగారు గాజు","ex.oil":"🫗 నీటిపై నూనె","ex.ice":"🧊 పానీయంలో ఐస్","ex.suitcase":"🧳 సూట్‌కేస్ సర్దడం",
  "v.m":"ద్రవ్యరాశి","v.V":"ఘనపరిమాణం","v.rho":"సాంద్రత ρ","v.kg":"సాంద్రత (SI ప్రమాణం)","v.near":"దగ్గరి పదార్థం","v.water":"నీటిలో ఇది",
  "v.float":"తేలుతుంది","v.sink":"మునుగుతుంది","v.hang":"తేలదు, మునగదు",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, అంటే {kg} kg/m³.",
  "t2.float":"{d} g/cm³ నీటి 1 g/cm³ కంటే తక్కువ, కాబట్టి ఇది తేలుతుంది; దాదాపు {u}% భాగం ఉపరితలం కింద ఉంటుంది.",
  "t2.sink":"{d} g/cm³ నీటి 1 g/cm³ కంటే ఎక్కువ, కాబట్టి ఇది మునుగుతుంది.",
  "t2.hang":"{d} g/cm³ నీటి సాంద్రతకు సమానం, కాబట్టి నీటిలో ఎక్కడ ఉంచితే అక్కడే ఉంటుంది.",
  "t3":"అడగండి: దీన్ని సగానికి కోస్తే ఒక్కో సగం సాంద్రత ఎంత? (ద్రవ్యరాశి, ఘనపరిమాణం రెండూ సగమవుతాయి, సాంద్రత {d} g/cm³ గానే ఉంటుంది.)",
  "t4.bangle":"స్వచ్ఛమైన బంగారం సాంద్రత 19.3 g/cm³. అదే ద్రవ్యరాశి గల ఇత్తడి నకిలీ గాజు (8.5 g/cm³) {V} cm³ నీటిని పైకి నెడుతుంది, రెట్టింపు కంటే ఎక్కువ.",
  "t4.oil":"వంట నూనె (సుమారు 0.91 g/cm³) నీటి కంటే తక్కువ సాంద్రత గలది, అందుకే పైకి లేచి పొరగా పరుచుకుంటుంది. సముద్రంలో ఒలికిన నూనె తేలేది ఇందుకే.",
  "t4.ice":"గడ్డకట్టినప్పుడు నీరు వ్యాకోచిస్తుంది, అందుకే మంచు (సుమారు 0.92 g/cm³) నీటి కంటే తక్కువ సాంద్రత గలది. మంచు తేలుతుంది, చెరువు పైనుంచి గడ్డకడుతుంది, కింద చేపలు బతుకుతాయి.",
  "t4.suitcase":"విమానయాన సంస్థలు పరిమాణంతో పాటు ద్రవ్యరాశినీ పరిమితం చేస్తాయి: {L} L సూట్‌కేస్‌లో 23 kg పరిమితి వద్ద సగటు సాంద్రత {lim} g/cm³ మాత్రమే. పుస్తకాలు త్వరగా బరువు పరిమితి చేరుతాయి; బట్టలు ముందుగా స్థలం నింపుతాయి.",
  "q1":"బోర్డుపై: ఒక వస్తువు ద్రవ్యరాశి {m} g, ఘనపరిమాణం {V} cm³. దాని సాంద్రత ఎంత? అది నీటిలో తేలుతుందా?",
  "s1c":"నీటితో (1 g/cm³) పోల్చండి: తక్కువైతే తేలుతుంది, ఎక్కువైతే మునుగుతుంది.",
  "q2":"ఒక లోహపు దిమ్మె ద్రవ్యరాశి {m} g, ఘనపరిమాణం {V} cm³. దాని సాంద్రతను g/cm³ లో, kg/m³ లో కనుగొనండి.",
  "s2b":"1 g/cm³ = 1000 kg/m³, కాబట్టి {d} g/cm³ = {kg} kg/m³",
  "q3":"ఒక ద్రవం సాంద్రత {d} g/cm³. దానిలో {V} mL ద్రవ్యరాశి ఎంత? (1 mL = 1 cm³)",
  "q4":"{m} g ద్రవ్యరాశి, {d} g/cm³ సాంద్రత గల రాయిని నీరు ఉన్న కొలపాత్రలో వేశారు. నీటి మట్టం ఎంత పెరుగుతుంది?",
  "a4":"V = {V} cm³: మట్టం {V} mL పెరుగుతుంది",
  "und.dm":"సాంద్రత {d} g/cm³ → m = ρV = {m} g","und.dV":"సాంద్రత {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"బెండు","c.wood":"చెక్క","c.ice":"మంచు","c.water":"నీరు","c.alu":"అల్యూమినియం","c.brass":"ఇత్తడి","c.gold":"బంగారం","c.oil":"నూనె",
  "c.float":"నీటిలో తేలుతుంది","c.sink":"నీటిలో మునుగుతుంది","c.real":"✔ బంగారంతో సరిపోయింది","c.fake":"✘ స్వచ్ఛ బంగారం కాదు","c.under":"{u}% ఉపరితలం కింద","c.sinks":"మునుగుతుంది"
 },
 ta:{
  "name":"அடர்த்தி",
  "fsub":"அடர்த்தி = நிறை ÷ பருமன்; நீரின் அடர்த்தி 1 g/cm³ (1000 kg/m³)",
  "idea":"ஓர் இடத்தில் எவ்வளவு நிறை நெருக்கமாக உள்ளது என்பதை அடர்த்தி சொல்கிறது. திரவத்தைவிட அடர்த்தி குறைந்தவை அதில் மிதக்கும்; அதிகமானவை மூழ்கும்.",
  "p.m":"நிறை m","p.V":"பருமன் V",
  "ex.bangle":"💍 உண்மையா போலியா தங்க வளையல்","ex.oil":"🫗 நீரின் மேல் எண்ணெய்","ex.ice":"🧊 பானத்தில் பனிக்கட்டி","ex.suitcase":"🧳 பயணப் பெட்டியை அடுக்குதல்",
  "v.m":"நிறை","v.V":"பருமன்","v.rho":"அடர்த்தி ρ","v.kg":"அடர்த்தி (SI அலகு)","v.near":"நெருங்கிய பொருள்","v.water":"நீரில் இது",
  "v.float":"மிதக்கும்","v.sink":"மூழ்கும்","v.hang":"மிதக்காது, மூழ்காது",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, அதாவது {kg} kg/m³.",
  "t2.float":"{d} g/cm³ நீரின் 1 g/cm³ ஐவிடக் குறைவு, எனவே இது மிதக்கும்; சுமார் {u}% பகுதி மேற்பரப்புக்குக் கீழே இருக்கும்.",
  "t2.sink":"{d} g/cm³ நீரின் 1 g/cm³ ஐவிட அதிகம், எனவே இது மூழ்கும்.",
  "t2.hang":"{d} g/cm³ நீருக்குச் சமம், எனவே நீரில் வைத்த இடத்திலேயே நிற்கும்.",
  "t3":"கேளுங்கள்: இதைப் பாதியாக வெட்டினால் ஒவ்வொரு பாதியின் அடர்த்தி என்ன? (நிறையும் பருமனும் பாதியாகும், அடர்த்தி {d} g/cm³ ஆகவே இருக்கும்.)",
  "t4.bangle":"தூய தங்கத்தின் அடர்த்தி 19.3 g/cm³. அதே நிறையுள்ள பித்தளைப் போலி வளையல் (8.5 g/cm³) {V} cm³ நீரை மேலே தள்ளும், இருமடங்குக்கும் மேல்.",
  "t4.oil":"சமையல் எண்ணெய் (சுமார் 0.91 g/cm³) நீரைவிட அடர்த்தி குறைந்தது, எனவே மேலே எழுந்து அடுக்காகப் பரவுகிறது. கடலில் கொட்டிய எண்ணெய் மிதப்பது இதனால்தான்.",
  "t4.ice":"உறையும்போது நீர் விரிவடைகிறது, எனவே பனிக்கட்டி (சுமார் 0.92 g/cm³) நீரைவிட அடர்த்தி குறைந்தது. பனிக்கட்டி மிதக்கிறது, குளம் மேலிருந்து உறைகிறது, கீழே மீன்கள் உயிர் வாழ்கின்றன.",
  "t4.suitcase":"விமான நிறுவனங்கள் அளவோடு நிறைக்கும் வரம்பு வைக்கின்றன: {L} L பெட்டியில் 23 kg வரம்பில் சராசரி அடர்த்தி {lim} g/cm³ மட்டுமே. புத்தகங்கள் விரைவில் நிறை வரம்பை நிரப்பும்; துணிகள் முதலில் இடத்தை நிரப்பும்.",
  "q1":"பலகையில்: ஒரு பொருளின் நிறை {m} g, பருமன் {V} cm³. அதன் அடர்த்தி என்ன? அது நீரில் மிதக்குமா?",
  "s1c":"நீருடன் (1 g/cm³) ஒப்பிடுக: குறைவு என்றால் மிதக்கும், அதிகம் என்றால் மூழ்கும்.",
  "q2":"ஓர் உலோகக் கட்டியின் நிறை {m} g, பருமன் {V} cm³. அதன் அடர்த்தியை g/cm³ இலும் kg/m³ இலும் காண்க.",
  "s2b":"1 g/cm³ = 1000 kg/m³, எனவே {d} g/cm³ = {kg} kg/m³",
  "q3":"ஒரு திரவத்தின் அடர்த்தி {d} g/cm³. அதில் {V} mL இன் நிறை என்ன? (1 mL = 1 cm³)",
  "q4":"{m} g நிறையும் {d} g/cm³ அடர்த்தியும் கொண்ட கல் நீருள்ள அளவுஜாடியில் இடப்படுகிறது. நீர்மட்டம் எவ்வளவு உயரும்?",
  "a4":"V = {V} cm³: நீர்மட்டம் {V} mL உயரும்",
  "und.dm":"அடர்த்தி {d} g/cm³ → m = ρV = {m} g","und.dV":"அடர்த்தி {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"தக்கை","c.wood":"மரம்","c.ice":"பனிக்கட்டி","c.water":"நீர்","c.alu":"அலுமினியம்","c.brass":"பித்தளை","c.gold":"தங்கம்","c.oil":"எண்ணெய்",
  "c.float":"நீரில் மிதக்கும்","c.sink":"நீரில் மூழ்கும்","c.real":"✔ தங்கத்துடன் பொருந்துகிறது","c.fake":"✘ தூய தங்கம் அல்ல","c.under":"{u}% மேற்பரப்புக்குக் கீழ்","c.sinks":"மூழ்குகிறது"
 },
 kn:{
  "name":"ಸಾಂದ್ರತೆ",
  "fsub":"ಸಾಂದ್ರತೆ = ದ್ರವ್ಯರಾಶಿ ÷ ಗಾತ್ರ; ನೀರಿನ ಸಾಂದ್ರತೆ 1 g/cm³ (1000 kg/m³)",
  "idea":"ಒಂದು ಸ್ಥಳದಲ್ಲಿ ಎಷ್ಟು ದ್ರವ್ಯರಾಶಿ ಒತ್ತಾಗಿ ತುಂಬಿದೆ ಎಂಬುದನ್ನು ಸಾಂದ್ರತೆ ಹೇಳುತ್ತದೆ. ದ್ರವಕ್ಕಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರತೆಯವು ಅದರ ಮೇಲೆ ತೇಲುತ್ತವೆ; ಹೆಚ್ಚಿನವು ಮುಳುಗುತ್ತವೆ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.V":"ಗಾತ್ರ V",
  "ex.bangle":"💍 ಅಸಲಿ ಅಥವಾ ನಕಲಿ ಚಿನ್ನದ ಬಳೆ","ex.oil":"🫗 ನೀರಿನ ಮೇಲೆ ಎಣ್ಣೆ","ex.ice":"🧊 ಪಾನೀಯದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ","ex.suitcase":"🧳 ಸೂಟ್‌ಕೇಸ್ ತುಂಬುವುದು",
  "v.m":"ದ್ರವ್ಯರಾಶಿ","v.V":"ಗಾತ್ರ","v.rho":"ಸಾಂದ್ರತೆ ρ","v.kg":"ಸಾಂದ್ರತೆ (SI ಏಕಮಾನ)","v.near":"ಹತ್ತಿರದ ವಸ್ತು","v.water":"ನೀರಿನಲ್ಲಿ ಇದು",
  "v.float":"ತೇಲುತ್ತದೆ","v.sink":"ಮುಳುಗುತ್ತದೆ","v.hang":"ತೇಲುವುದೂ ಇಲ್ಲ, ಮುಳುಗುವುದೂ ಇಲ್ಲ",
  "t1":"ρ = m ÷ V = {m} g ÷ {V} cm³ = {d} g/cm³, ಅಂದರೆ {kg} kg/m³.",
  "t2.float":"{d} g/cm³ ನೀರಿನ 1 g/cm³ ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು ತೇಲುತ್ತದೆ; ಸುಮಾರು {u}% ಭಾಗ ಮೇಲ್ಮೈಯ ಕೆಳಗಿರುತ್ತದೆ.",
  "t2.sink":"{d} g/cm³ ನೀರಿನ 1 g/cm³ ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಮುಳುಗುತ್ತದೆ.",
  "t2.hang":"{d} g/cm³ ನೀರಿಗೆ ಸಮ, ಆದ್ದರಿಂದ ನೀರಿನಲ್ಲಿ ಇಟ್ಟಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಇದನ್ನು ಅರ್ಧಕ್ಕೆ ಕತ್ತರಿಸಿದರೆ ಪ್ರತಿ ಅರ್ಧದ ಸಾಂದ್ರತೆ ಎಷ್ಟು? (ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ಗಾತ್ರ ಎರಡೂ ಅರ್ಧವಾಗುತ್ತವೆ, ಸಾಂದ್ರತೆ {d} g/cm³ ಆಗಿಯೇ ಇರುತ್ತದೆ.)",
  "t4.bangle":"ಶುದ್ಧ ಚಿನ್ನದ ಸಾಂದ್ರತೆ 19.3 g/cm³. ಅದೇ ದ್ರವ್ಯರಾಶಿಯ ಹಿತ್ತಾಳೆಯ ನಕಲಿ ಬಳೆ (8.5 g/cm³) {V} cm³ ನೀರನ್ನು ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತದೆ, ಎರಡರಷ್ಟಕ್ಕಿಂತ ಹೆಚ್ಚು.",
  "t4.oil":"ಅಡುಗೆ ಎಣ್ಣೆ (ಸುಮಾರು 0.91 g/cm³) ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರ, ಆದ್ದರಿಂದ ಮೇಲೆದ್ದು ಪದರವಾಗಿ ಹರಡುತ್ತದೆ. ಸಮುದ್ರದಲ್ಲಿ ಚೆಲ್ಲಿದ ಎಣ್ಣೆ ತೇಲುವುದು ಇದಕ್ಕೇ.",
  "t4.ice":"ಹೆಪ್ಪುಗಟ್ಟುವಾಗ ನೀರು ಹಿಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಂಜುಗಡ್ಡೆ (ಸುಮಾರು 0.92 g/cm³) ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರ. ಮಂಜುಗಡ್ಡೆ ತೇಲುತ್ತದೆ, ಕೆರೆ ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, ಕೆಳಗೆ ಮೀನುಗಳು ಬದುಕುತ್ತವೆ.",
  "t4.suitcase":"ವಿಮಾನ ಸಂಸ್ಥೆಗಳು ಗಾತ್ರದ ಜೊತೆಗೆ ದ್ರವ್ಯರಾಶಿಗೂ ಮಿತಿ ಇಡುತ್ತವೆ: {L} L ಸೂಟ್‌ಕೇಸ್‌ನಲ್ಲಿ 23 kg ಮಿತಿಯಲ್ಲಿ ಸರಾಸರಿ ಸಾಂದ್ರತೆ ಕೇವಲ {lim} g/cm³. ಪುಸ್ತಕಗಳು ಬೇಗ ತೂಕದ ಮಿತಿ ತುಂಬುತ್ತವೆ; ಬಟ್ಟೆಗಳು ಮೊದಲು ಜಾಗ ತುಂಬುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ವಸ್ತುವಿನ ದ್ರವ್ಯರಾಶಿ {m} g, ಗಾತ್ರ {V} cm³. ಅದರ ಸಾಂದ್ರತೆ ಎಷ್ಟು? ಅದು ನೀರಿನಲ್ಲಿ ತೇಲುತ್ತದೆಯೇ?",
  "s1c":"ನೀರಿನೊಂದಿಗೆ (1 g/cm³) ಹೋಲಿಸಿ: ಕಡಿಮೆಯಾದರೆ ತೇಲುತ್ತದೆ, ಹೆಚ್ಚಾದರೆ ಮುಳುಗುತ್ತದೆ.",
  "q2":"ಒಂದು ಲೋಹದ ತುಂಡಿನ ದ್ರವ್ಯರಾಶಿ {m} g, ಗಾತ್ರ {V} cm³. ಅದರ ಸಾಂದ್ರತೆಯನ್ನು g/cm³ ಮತ್ತು kg/m³ ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2b":"1 g/cm³ = 1000 kg/m³, ಆದ್ದರಿಂದ {d} g/cm³ = {kg} kg/m³",
  "q3":"ಒಂದು ದ್ರವದ ಸಾಂದ್ರತೆ {d} g/cm³. ಅದರ {V} mL ನ ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು? (1 mL = 1 cm³)",
  "q4":"{m} g ದ್ರವ್ಯರಾಶಿ ಮತ್ತು {d} g/cm³ ಸಾಂದ್ರತೆಯ ಕಲ್ಲನ್ನು ನೀರಿರುವ ಅಳತೆ ಜಾಡಿಗೆ ಹಾಕಲಾಗಿದೆ. ನೀರಿನ ಮಟ್ಟ ಎಷ್ಟು ಏರುತ್ತದೆ?",
  "a4":"V = {V} cm³: ಮಟ್ಟ {V} mL ಏರುತ್ತದೆ",
  "und.dm":"ಸಾಂದ್ರತೆ {d} g/cm³ → m = ρV = {m} g","und.dV":"ಸಾಂದ್ರತೆ {d} g/cm³ → V = m ÷ ρ = {V} cm³",
  "c.cork":"ಬೆಂಡು","c.wood":"ಮರ","c.ice":"ಮಂಜುಗಡ್ಡೆ","c.water":"ನೀರು","c.alu":"ಅಲ್ಯೂಮಿನಿಯಂ","c.brass":"ಹಿತ್ತಾಳೆ","c.gold":"ಚಿನ್ನ","c.oil":"ಎಣ್ಣೆ",
  "c.float":"ನೀರಿನಲ್ಲಿ ತೇಲುತ್ತದೆ","c.sink":"ನೀರಿನಲ್ಲಿ ಮುಳುಗುತ್ತದೆ","c.real":"✔ ಚಿನ್ನಕ್ಕೆ ಹೊಂದುತ್ತದೆ","c.fake":"✘ ಶುದ್ಧ ಚಿನ್ನವಲ್ಲ","c.under":"{u}% ಮೇಲ್ಮೈ ಕೆಳಗೆ","c.sinks":"ಮುಳುಗುತ್ತದೆ"
 }
},
kw:{
  en:{law:["density","dense","denser","g/cm³","g/cm3","kg/m³","kg/m3","mass per unit volume"],
    ex:{bangle:["bangle","gold bangle","fake gold","real gold","pure gold"],oil:["oil on water","oil floating","oil float","oil and water","oil layer"],ice:["ice cube","ice in a drink","floating ice","ice floats"],suitcase:["suitcase","luggage","baggage","packing"]},
    param:{m:["mass"],V:["volume"]},db:["density","bangle","suitcase","luggage","oil on water","oil floating","ice cube"]},
  es:{law:["densidad","denso","densa","g/cm³"],
    ex:{bangle:["brazalete","pulsera","oro falso","oro de verdad","oro puro"],oil:["aceite sobre","aceite flota","aceite y agua","capa de aceite"],ice:["cubito de hielo","cubo de hielo","hielo flota","hielo en"],suitcase:["maleta","equipaje"]},
    param:{m:["masa"],V:["volumen"]},db:["densidad","pulsera","brazalete","maleta","equipaje","aceite sobre","cubito de hielo"]},
  hi:{law:["घनत्व","सघन"],
    ex:{bangle:["कंगन","चूड़ी","नकली सोना","असली सोना","शुद्ध सोना"],oil:["पानी पर तेल","तेल तैर","तेल की परत","तेल और पानी"],ice:["बर्फ का टुकड़ा","बर्फ़ का टुकड़ा","बर्फ के टुकड़े","बर्फ़ के टुकड़े","शरबत में बर्फ"],suitcase:["सूटकेस","अटैची","सामान"]},
    param:{m:["द्रव्यमान"],V:["आयतन"]},db:["घनत्व","कंगन","सूटकेस","अटैची","पानी पर तेल","बर्फ का टुकड़ा","बर्फ़ का टुकड़ा"]},
  te:{law:["సాంద్రత"],
    ex:{bangle:["బంగారు గాజు","కంకణ","నకిలీ బంగారం","అసలు బంగారం"],oil:["నీటిపై నూనె","నీటి మీద నూనె","నూనె తేల","నూనె పొర"],ice:["ఐస్ ముక్క","మంచు ముక్క","ఐస్ క్యూబ్"],suitcase:["సూట్‌కేస్","సూట్కేస్","లగేజీ","సామాను"]},
    param:{m:["ద్రవ్యరాశి"],V:["ఘనపరిమాణం"]},db:["సాంద్రత","బంగారు గాజు","సూట్‌కేస్","నీటిపై నూనె","ఐస్ ముక్క"]},
  ta:{law:["அடர்த்தி"],
    ex:{bangle:["வளையல்","போலித் தங்க","தூய தங்க"],oil:["நீரின் மேல் எண்ணெய்","எண்ணெய் மிதக்","எண்ணெய் அடுக்கு"],ice:["பனிக்கட்டித் துண்டு","ஐஸ் கட்டி","ஐஸ் க்யூப்"],suitcase:["சூட்கேஸ்","பயணப் பெட்டி","லக்கேஜ்"]},
    param:{m:["நிறை"],V:["பருமன்","கன அளவு"]},db:["அடர்த்தி","வளையல்","சூட்கேஸ்","பயணப் பெட்டி","நீரின் மேல் எண்ணெய்","ஐஸ் கட்டி"]},
  kn:{law:["ಸಾಂದ್ರತೆ"],
    ex:{bangle:["ಬಳೆ","ನಕಲಿ ಚಿನ್ನ","ಅಸಲಿ ಚಿನ್ನ"],oil:["ನೀರಿನ ಮೇಲೆ ಎಣ್ಣೆ","ಎಣ್ಣೆ ತೇಲ","ಎಣ್ಣೆಯ ಪದರ"],ice:["ಮಂಜುಗಡ್ಡೆಯ ತುಂಡು","ಐಸ್ ಕ್ಯೂಬ್","ಐಸ್ ತುಂಡು"],suitcase:["ಸೂಟ್‌ಕೇಸ್","ಸೂಟ್ಕೇಸ್","ಲಗೇಜ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],V:["ಗಾತ್ರ"]},db:["ಸಾಂದ್ರತೆ","ಬಳೆ","ಸೂಟ್‌ಕೇಸ್","ನೀರಿನ ಮೇಲೆ ಎಣ್ಣೆ","ಐಸ್ ತುಂಡು"]}
}
});
})(window.TB);
