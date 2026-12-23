// Origin of Life & Evolution (theories, Miller's experiment, adaptive radiation, human evolution, Hardy–Weinberg link) — STEM Arcade Teacher Board
// topic. NCERT class 12 level: Earth's history on a 24-hour clock and a classroom rope. One file = one topic, every string in 6 languages.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='origin', tx=TB.tr(ID);
const AGE=4500;   // Earth's age, million years
// textbook events (million years ago) and the key of their short name
const EV=[[4500,'earth'],[4000,'life'],[2000,'cell'],[500,'inv'],[350,'fish'],[65,'dino'],[15,'dryo'],[2,'habi'],[1.5,'erec'],[0.1,'nean'],[0.01,'agri']];
const near=a=>{ let b=EV[0], d=1e9; EV.forEach(e=>{ const x=Math.abs(Math.log10(e[0])-Math.log10(Math.max(0.005,a))); if(x<d){ d=x; b=e; } }); return b; };
const hm=h=>{ let H=Math.floor(h), M=Math.round((h-H)*60); if(M===60){ H++; M=0; } return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0'); };
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const EXS=['miller','pasteur','marsup','human','day','oxygen','rocks'];
// oxygen in the air (% by volume, rounded textbook reconstruction) and radiometric ages of the oldest samples (million years)
const O2T=[[4500,0],[2450,0],[2300,1],[850,2],[540,10],[420,17],[300,30],[250,18],[100,25],[0,21]];
const o2at=a=>{ for(let i=1;i<O2T.length;i++){ const [x0,y0]=O2T[i-1],[x1,y1]=O2T[i]; if(a>=x1) return y0+(y1-y0)*(x0-a)/(x0-x1); } return 21; };
const RK=[['met',4567],['moon',4460],['zir',4400],['aca',4030],['sing',3500]], HL=1250;
const exId=ex=>EXS.includes(ex&&ex.id)?ex.id:'miller';
// cranial capacity (cc, textbook values) of the stages shown in the human-evolution scene
const HUM=[['dryo',15,null],['aust',2,500],['habi',2,700],['erec',1.5,900],['nean',0.1,1400],['sap',0.01,1350]];
TB.topic({
id:ID, subj:'bio', ord:82, short:'t = 24 h × (1 − T ÷ 4500)',
hint:['length'],
// origin-of-life, Miller, Oparin, Pasteur, marsupial radiation and human-evolution words beat natural selection, fossils and Hardy–Weinberg
route:[{kw:'og',s:16}],
formula:'t = 24 h × (1 − T ÷ 4500 My);  d = L × T ÷ 4500 My',
params:{ a:{l:'p.a',u:'My',min:0.01,max:4500,step:0.01}, L:{l:'p.L',u:'m',min:1,max:100,step:1,kind:'length'} },
examples:[
  {id:'miller',set:{a:4000,L:45}},
  {id:'pasteur',set:{a:3800,L:10}},
  {id:'marsup',set:{a:50,L:45}},
  {id:'human',set:{a:2,L:45}},
  {id:'day',set:{a:500,L:100}},
  {id:'oxygen',set:{a:2400,L:45}},
  {id:'rocks',set:{a:4400,L:45}}
],
calc(p){ const a=N(p.a,4000,0.001,AGE), L=N(p.L,45,0.1,1000), f=a/AGE, h=24*(1-f), d=L*f, ev=near(a);
  return {a,L,f,h,clk:hm(h),d,yrs:a*1e6,ev:ev[1],o2:o2at(a),k40:Math.pow(0.5,a/HL)}; },
vals(p,r,ex){ const v=[[tx('p.a'),fmt(r.a,2)+' My'],[tx('v.yrs'),fmt(r.yrs,0)],[tx('v.f'),fmt(r.f*100,3)+' %'],[tx('v.clk'),r.clk],[tx('v.d'),fmt(r.d,3)+' m'],[tx('v.ev'),tx('ev.'+r.ev)]], id=exId(ex);
  if(id==='oxygen') v.push([tx('v.o2'),fmt(r.o2,1)+' %']); if(id==='rocks') v.push([tx('v.k40'),fmt(r.k40*100,1)+' %']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=exId(ex), a=fmt(r.a,2), out=[], sec=r.f*86400, S=(k,v)=>tx('sw.'+k,v), sh=r.f*100<0.001?S('lt.pc'):fmt(r.f*100,3)+' %';
  const dist=r.d>=1?fmt(r.d,2)+' m':r.d>=0.01?fmt(r.d*100,1)+' cm':r.d>=0.001?fmt(r.d*1000,1)+' mm':S('lt.mm');
  out.push(S('q.'+id)+' '+S('look',{a,ev:tx('ev.'+r.ev)}));
  out.push(S('idea',{L:fmt(r.L)}));
  out.push(S(sec<60?(sec>=0.995&&sec<1.5?'clk.s1':'clk.s'):'clk',{a,sh,c:r.clk,s:fmt(sec,sec<1?2:0)}));
  out.push(S('rope',{d:dist})+(r.f<0.01?' '+S('long'):''));
  if(id==='oxygen') out.push(S('o2',{o:fmt(r.o2,1)}));
  if(id==='rocks') out.push(S('k40',{a,k:fmt(r.k40*100,1)}));
  out.push(S(id==='human'?'try.h':'try'));
  return out; },
talk(p,r,ex){ const id=exId(ex);
  return [tx('t1',{a:fmt(r.a,2),clk:r.clk,L:fmt(r.L),d:fmt(r.d,3),e:tx('ev.'+r.ev)}),tx('t2'),tx('t3.'+id),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), T=fin?99:t%8;
  const BG={miller:['#e3f2fd','#bbdefb'],pasteur:['#fff8e1','#ffecb3'],marsup:['#fbe9e7','#ffccbc'],human:['#efebe9','#d7ccc8'],day:['#e8f5e9','#c8e6c9'],oxygen:['#e0f7fa','#b2ebf2'],rocks:['#ede7f6','#d1c4e9']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),300,26,'#1e2240',15);
  c.fillStyle=THEME.panel; rr(c,12,48,588,480,14); c.fill();
  const txt=(s,x,y,col,f,al,mw)=>{ c.fillStyle=col; c.font=f+' '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw||540); };
  if(id==='miller'){ // Miller's apparatus: boiling water → gases + spark → condenser → trap with amino acids
    c.strokeStyle=THEME.muted; c.lineWidth=4;
    c.fillStyle='rgba(144,202,249,0.25)'; c.beginPath(); c.arc(400,170,78,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(144,202,249,0.5)'; c.beginPath(); c.arc(130,400,52,0,Math.PI); c.fill(); c.beginPath(); c.arc(130,380,58,0,7); c.stroke();
    c.beginPath(); c.moveTo(130,322); c.lineTo(130,150); c.lineTo(322,150); c.moveTo(478,170); c.lineTo(530,170); c.lineTo(530,360); c.lineTo(310,420); c.lineTo(188,400); c.stroke();
    c.strokeStyle='#4fc3f7'; c.lineWidth=10; c.beginPath(); c.moveTo(530,230); c.lineTo(530,330); c.stroke();
    c.fillStyle='#ff7043'; for(let i=0;i<3;i++){ const fl=fin?0:Math.sin(t*9+i)*4; c.beginPath(); c.moveTo(105+i*25,470); c.lineTo(115+i*25,448+fl); c.lineTo(125+i*25,470); c.fill(); }
    c.strokeStyle='#90a4ae'; c.lineWidth=5; c.beginPath(); c.moveTo(370,90); c.lineTo(385,160); c.moveTo(430,90); c.lineTo(415,160); c.stroke();
    if(fin||Math.floor(t*6)%2){ c.strokeStyle='#ffeb3b'; c.lineWidth=3; c.beginPath(); c.moveTo(385,160); c.lineTo(395,150); c.lineTo(402,166); c.lineTo(415,160); c.stroke(); }
    for(let i=0;i<10;i++){ const k=fin?i/10:((t*0.25+i/10)%1), x=130+k*(i%2?40:-30), y=320-k*160; c.fillStyle='rgba(255,255,255,0.6)'; c.beginPath(); c.arc(x,y,3,0,7); c.fill(); }
    c.fillStyle='#ffb74d'; const lvl=fin?1:clamp(T/5,0,1); c.fillRect(300,396-18*lvl,30,18*lvl+2);
    txt(tx('c.gas'),400,268,THEME.ink,'800 13px','center',300); txt(tx('c.spark'),400,72,'#f9a825','800 12px'); txt(tx('c.boil'),130,494,THEME.ink,'700 12px');
    txt(tx('c.cond'),518,280,'#4fc3f7','700 11px','right',120); txt(tx('c.amino'),316,446,'#ef6c00','800 12px'); txt(tx('c.mil'),300,508,THEME.muted,'700 12px'); }
  else if(id==='pasteur'){ // two flasks of boiled broth: swan neck stays clear, broken neck turns cloudy
    const fl=(x,broken)=>{ c.strokeStyle=THEME.muted; c.lineWidth=4; c.fillStyle=broken?'rgba(161,136,127,0.55)':'rgba(255,224,130,0.45)'; c.beginPath(); c.arc(x,360,80,0,7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x-12,282); c.lineTo(x-12,230); if(!broken){ c.quadraticCurveTo(x-12,170,x+40,190); c.quadraticCurveTo(x+80,210,x+90,150); } c.moveTo(x+12,282); c.lineTo(x+12,236); if(!broken){ c.quadraticCurveTo(x+16,196,x+44,206); c.quadraticCurveTo(x+92,224,x+102,152); } c.stroke();
      if(broken){ const n=fin?24:Math.floor(4+T*3); for(let i=0;i<Math.min(24,n);i++){ c.fillStyle='#6d4c41'; c.beginPath(); c.arc(x-50+(i*37)%100,330+(i*23)%60,3,0,7); c.fill(); } }
      else { c.fillStyle='#8d6e63'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(x+38+i*3,196+i*2,2.5,0,7); c.fill(); } } };
    fl(160,false); fl(440,true);
    for(let i=0;i<8;i++){ const k=fin?0.5:((t*0.3+i/8)%1); c.fillStyle='rgba(120,120,120,0.7)'; c.beginPath(); c.arc(400+i*12,90+k*150,2.5,0,7); c.fill(); }
    txt(tx('c.swan'),160,468,THEME.good,'800 13px','center',260); txt(tx('c.brok'),440,468,'#ef5350','800 13px','center',260); txt(tx('c.dust'),430,72,THEME.muted,'700 12px','center',300);
    txt(tx('c.past'),300,506,THEME.ink,'800 13px','center',560); }
  else if(id==='marsup'){ // adaptive radiation: one ancestral stock, many marsupials in different habitats
    const cx=300, cy=300; c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx,cy,30,0,7); c.fill(); txt(tx('c.anc'),cx,cy+48,THEME.gold,'800 12px','center',180);
    const M=['kang','koala','twolf','glid','mole','womb'], E=['🦘','🐨','🐺','🐿️','🕳️','🐻'], k=fin?6:Math.min(6,1+Math.floor(T*1.2));
    M.forEach((m,i)=>{ const a=-Math.PI/2+(i-2.5)*0.55, x=cx+Math.cos(a)*200, y=cy+Math.sin(a)*190+(i===0||i===5?60:0); if(i>=k) return;
      c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(x,y); c.stroke();
      c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(E[i],x,y);
      txt(tx('mp.'+m),x,y+36,THEME.ink,'700 12px','center',150); });
    txt(tx('c.conv'),300,506,THEME.muted,'700 12px','center',560); }
  else if(id==='human'){ // stages of human evolution with cranial capacity bars (textbook values)
    const x0=60, bw=78, base=420, sel=HUM.reduce((b,h,i)=>Math.abs(Math.log10(h[1])-Math.log10(r.a))<=Math.abs(Math.log10(HUM[b][1])-Math.log10(r.a))?i:b,0);
    HUM.forEach(([k,my,cc],i)=>{ const x=x0+i*90, g=fin?1:clamp(T/3,0,1), hh=cc?cc/1400*220*g:0, on=i===sel;
      c.fillStyle=on?THEME.gold:'#a1887f'; if(cc) { rr(c,x,base-hh,bw,Math.max(2,hh),6); c.fill(); }
      c.fillStyle=on?THEME.gold:'#8d6e63'; c.beginPath(); c.arc(x+bw/2,120,18,0,7); c.fill(); c.fillRect(x+bw/2-6,138,12,30);
      txt(cc?fmt(cc)+' cc':'—',x+bw/2,cc?base-hh-12:base-12,THEME.ink,'800 12px','center',bw+8);
      txt(tx('hn.'+k),x+bw/2,base+18,on?THEME.gold:THEME.ink,'700 11px','center',bw+10); txt(fmt(my)+' My',x+bw/2,base+38,THEME.muted,'700 11px','center',bw+8); });
    txt(tx('c.cc'),300,74,THEME.ink,'800 13px','center',540); txt(tx('c.hnote'),300,500,THEME.muted,'700 12px','center',560); }
  else if(id==='oxygen'){ // oxygen in the air through Earth's history, the Great Oxidation Event and the life that made it
    const X=my=>70+(1-my/AGE)*500, Y=o=>420-o/35*300, g=fin?1:clamp(T/4,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(70,110); c.lineTo(70,420); c.lineTo(575,420); c.stroke();
    [0,10,20,30].forEach(o=>{ c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(70,Y(o)); c.lineTo(575,Y(o)); c.stroke(); txt(o+' %',62,Y(o),THEME.muted,'700 11px','right',50); });
    [4000,3000,2000,1000,0].forEach(my=>txt(fmt(my),X(my),436,THEME.muted,'700 11px','center',60)); txt(tx('c.myax'),320,456,THEME.muted,'700 11px','center',500);
    c.fillStyle='rgba(239,83,80,0.18)'; c.fillRect(X(2450),110,X(2300)-X(2450),310); txt(tx('c.goe'),X(2380),96,'#c62828','800 12px','center',200);
    c.strokeStyle='#0097a7'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=120;i++){ const my=AGE*(1-i/120*g); i?c.lineTo(X(my),Y(o2at(my))):c.moveTo(X(my),Y(o2at(my))); } c.stroke();
    // banded iron, stromatolites, land plants
    for(let i=0;i<6;i++){ c.fillStyle=i%2?'#b71c1c':'#78909c'; c.fillRect(X(2600),340+i*8,60,8); } txt(tx('c.bif'),X(2600)+30,322,THEME.ink,'700 11px','center',150);
    c.fillStyle='#558b2f'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(X(3500)+i*22,404,10+i*2,Math.PI,0); c.fill(); } txt(tx('c.stro'),X(3500)+22,374,THEME.ink,'700 11px','center',150);
    c.fillStyle='#2e7d32'; c.beginPath(); c.moveTo(X(450),Y(15)+6); c.lineTo(X(450)-8,Y(15)+26); c.lineTo(X(450)+8,Y(15)+26); c.fill(); txt(tx('c.land'),X(450)-12,Y(15)-60,THEME.ink,'700 11px','right',200);
    const ya=Y(r.o2), xa=X(r.a), pu=fin?0:Math.sin(t*4)*2; c.fillStyle=THEME.force; c.beginPath(); c.arc(xa,ya,7+pu,0,7); c.fill(); txt(fmt(r.o2,1)+' %',clamp(xa,110,540),ya-18,THEME.force,'800 13px','center',120);
    txt(tx('c.o2ax'),300,74,THEME.ink,'800 13px','center',540); txt(tx('c.o2note'),300,506,THEME.muted,'700 12px','center',560); }
  else if(id==='rocks'){ // ages of the oldest samples, and a potassium-40 clock for the time T
    const X=my=>200+my/4600*360; txt(tx('c.rkh'),300,74,THEME.ink,'800 13px','center',540);
    RK.forEach(([k,my],i)=>{ const y=104+i*44, g=fin?1:clamp(T/3-i*0.1,0,1); c.fillStyle=['#8d6e63','#90a4ae','#f9a825','#7e57c2','#43a047'][i]; rr(c,200,y,(X(my)-200)*g+2,18,5); c.fill();
      txt(tx('rk.'+k),190,y+9,THEME.ink,'700 11px','right',176); txt(fmt(my),X(my)*g+200*(1-g)+6,y+9,THEME.ink,'800 11px','left',60); });
    const xm=X(r.a); c.strokeStyle=THEME.force; c.setLineDash([5,4]); c.lineWidth=2; c.beginPath(); c.moveTo(xm,96); c.lineTo(xm,326); c.stroke(); c.setLineDash([]);
    // decay box: 64 potassium-40 atoms, half-life 1250 My
    const kk=fin?r.k40:1-(1-r.k40)*clamp(T/4,0,1), np=Math.round(64*kk); txt(tx('c.k40',{a:fmt(r.a,0)}),300,346,THEME.ink,'800 12px','center',540);
    for(let i=0;i<64;i++){ const x=150+(i%16)*20, y=366+Math.floor(i/16)*20; c.fillStyle=i<np?THEME.gold:'#90a4ae'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
    txt(tx('c.parent',{n:np}),150,452,THEME.gold,'800 12px','left',200); txt(tx('c.daughter',{n:64-np}),450,452,'#607d8b','800 12px','right',220);
    txt(tx('c.rknote'),300,500,THEME.muted,'700 12px','center',560); }
  else { // Earth's history squeezed into one day: a clock face with the events
    const cx=300, cy=290, R=180; c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    for(let h=0;h<24;h++){ const a=-Math.PI/2+h/24*2*Math.PI; c.beginPath(); c.moveTo(cx+Math.cos(a)*(R-10),cy+Math.sin(a)*(R-10)); c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); c.stroke(); if(h%6===0) txt(String(h).padStart(2,'0')+':00',cx+Math.cos(a)*(R-30),cy+Math.sin(a)*(R-30),THEME.muted,'700 11px'); }
    [[4000,'life'],[2400,'oxy'],[2000,'cell'],[500,'inv'],[65,'dino']].forEach(([my,k],i)=>{ const a=-Math.PI/2+(1-my/AGE)*2*Math.PI; c.fillStyle=THEME.vel; c.beginPath(); c.arc(cx+Math.cos(a)*R,cy+Math.sin(a)*R,6,0,7); c.fill();
      txt(tx('ev.'+k),cx+Math.cos(a)*(R+18),cy+Math.sin(a)*(R+18)+(i===4?-10:i===1?14:0),THEME.ink,'700 11px',Math.cos(a)>0.3?'left':Math.cos(a)<-0.3?'right':'center',150); });
    const hh=fin?r.h:r.h*clamp(T/3,0,1), a=-Math.PI/2+hh/24*2*Math.PI; c.strokeStyle=THEME.force; c.lineWidth=5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*(R-24),cy+Math.sin(a)*(R-24)); c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(cx,cy,8,0,7); c.fill(); label(c,r.clk,cx,cy+44,THEME.force,16);
    txt(tx('c.daynote'),300,508,THEME.muted,'700 12px','center',560); }
  // ---- right: readout and a log timeline of the events, T marked
  readout(c,[tx('c.T',{a:fmt(r.a,2)}),tx('c.clk',{clk:r.clk}),tx('c.rope',{L:fmt(r.L),d:fmt(r.d,3)})],614,12);
  c.fillStyle=THEME.panel; rr(c,612,104,338,424,12); c.fill();
  label(c,tx('c.tl'),781,124,THEME.gold,12);
  const y0=152, y1=508, Y=v=>y0+(y1-y0)*(Math.log10(AGE)-Math.log10(Math.max(0.01,v)))/(Math.log10(AGE)-Math.log10(0.01));
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(690,y0); c.lineTo(690,y1); c.stroke();
  EV.forEach(([my,k],i)=>{ const y=Y(my), L2=(i%2===1&&my<3)||k==='life'; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(684,y); c.lineTo(696,y); c.stroke();
    if(k!=='life') txt(fmt(my),678,y,THEME.muted,'700 10px','right',60); txt(tx('ev.'+k),L2?812:704,y,THEME.ink,'600 11px','left',L2?132:236); });
  const ya=Y(r.a)+(fin?0:Math.sin(t*4)*2); c.fillStyle=THEME.force; c.beginPath(); c.moveTo(688,ya); c.lineTo(668,ya-8); c.lineTo(668,ya+8); c.fill();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{a:fmt(r.a,2),L:fmt(r.L)}),steps:[`${fmt(r.a,2)} ÷ 4500 = ${fmt(r.f,5)}`,`24 h × (1 − ${fmt(r.f,5)}) = ${fmt(r.h,3)} h → ${r.clk}`,`d = ${fmt(r.L)} m × ${fmt(r.f,5)} = ${fmt(r.d,3)} m`],ans:tx('a1',{clk:r.clk,d:fmt(r.d,3)})};
  const [m2,k2]=pick([[4000,'life'],[2000,'cell'],[500,'inv'],[350,'fish'],[65,'dino'],[15,'dryo']]), h2=24*(1-m2/AGE);
  const q2={q:tx('q2',{e:tx('ev.'+k2),a:m2}),steps:[`${m2} ÷ 4500 = ${fmt(m2/AGE,4)}`,`24 × (1 − ${fmt(m2/AGE,4)}) = ${fmt(h2,3)} h`],ans:tx('a2',{clk:hm(h2)})};
  const L3=pick([9,18,45,90]), [m3,k3]=pick([[65,'dino'],[2,'habi'],[500,'inv'],[350,'fish']]), d3=L3*m3/AGE;
  const q3={q:tx('q3',{L:L3,e:tx('ev.'+k3),a:m3}),steps:[`d = ${L3} m × ${m3} ÷ 4500`,`= ${fmt(d3,4)} m = ${fmt(d3*100,2)} cm`],ans:tx('a3',{d:fmt(d3*100,2)})};
  const hb=pick([650,700,800]), [k4,c4]=pick([['erec',900],['nean',1400]]);
  const q4={q:tx('q4',{b:hb,n:tx('hn.'+k4),c:c4}),steps:[`${c4} − ${hb} = ${c4-hb} cc`,`${c4} ÷ ${hb} = ${fmt(c4/hb,2)}`],ans:tx('a4',{x:c4-hb,r:fmt(c4/hb,2)})};
  const [qa,qb]=pick([[0.3,0.4],[0.2,0.2],[0.5,0.4],[0.1,0.1],[0.6,0.7]]), ev5=qa!==qb;
  const q5={q:tx('q5',{qa:fmt(qa,1),qb:fmt(qb,1)}),steps:[`p = 1 − ${fmt(qa,1)} = ${fmt(1-qa,1)} · aa = ${fmt(qa*qa,2)}`,`p = 1 − ${fmt(qb,1)} = ${fmt(1-qb,1)} · aa = ${fmt(qb*qb,2)}`,tx(ev5?'s5.y':'s5.n')],ans:tx(ev5?'a5.y':'a5.n')};
  const k6=pick([0,1,2,3,4]);
  const q6={q:tx('q6',{s:tx('th.'+k6)}),steps:[tx('s6a'),tx('ts.'+k6)],ans:tx('tn.'+k6)};
  const n7=pick([1,2,3]), f7=Math.pow(0.5,n7);
  const q7={q:tx('q7',{f:fmt(f7*100,1)}),steps:[tx('s7',{f:fmt(f7*100,1),n:n7}),`${n7} × 1250 My = ${fmt(n7*HL)} My`],ans:fmt(n7*HL)+' My'};
  return [cur,q2,q3,q4,q5,q6,q7];
},
// "4000 million years", "2 mya", "4.5 billion years", "18000 years ago" → T; a length ("45 m rope") → L
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  x.byKind('length').forEach(n=>{ setP('L',n.v*n.f); n.kind='used'; });
  nums.forEach(n=>{ if(n.kind) return; const a=' '+raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').replace(/^[\s-]+/,'').slice(0,24);
    if(x.has(a,K.byw||[])){ setP('a',n.v*1000); n.kind='used'; }
    else if(x.has(a,K.myw||[])){ setP('a',n.v); n.kind='used'; }
    else if(x.has(a,K.kyw||[])){ setP('a',n.v/1000); n.kind='used'; }
    else if(x.has(a,K.yw||[])&&n.v>=1000){ setP('a',n.v/1e6); n.kind='used'; } }); },
tests:[
  ["en","Miller's experiment on the origin of life: spark in methane, ammonia and hydrogen, first life 4000 million years ago, 45 m rope timeline","miller",{"a":4000,"L":45}],
  ["en","Pasteur's swan-neck flask disproves spontaneous generation; early life 3800 million years ago, 10 m rope","pasteur",{"a":3800,"L":10}],
  ["en","adaptive radiation of Australian marsupials, 50 million years ago, 45 m rope","marsup",{"a":50,"L":45}],
  ["en","human evolution: Homo habilis 2 million years ago, cranial capacity, 45 m rope","human",{"a":2,"L":45}],
  ["en","Earth's history as a 24-hour clock: invertebrates 500 million years ago, 100 m rope on the sports ground","day",{"a":500,"L":100}],
  ["es","experimento de Miller sobre el origen de la vida: primera vida hace 4000 millones de años, cuerda de 45 m","miller",{"a":4000,"L":45}],
  ["es","matraz de cuello de cisne de Pasteur contra la generación espontánea: hace 3800 millones de años, cuerda de 10 m","pasteur",{"a":3800,"L":10}],
  ["es","radiación adaptativa de los marsupiales australianos, hace 50 millones de años","marsup",{"a":50}],
  ["es","evolución humana: Homo habilis hace 2 millones de años, capacidad craneal","human",{"a":2}],
  ["es","historia de la Tierra en un reloj de 24 horas: invertebrados hace 500 millones de años, cuerda de 100 m","day",{"a":500,"L":100}],
  ["hi","जीवन की उत्पत्ति पर मिलर का प्रयोग: पहला जीवन 4000 मिलियन वर्ष पहले, 45 मीटर रस्सी","miller",{"a":4000,"L":45}],
  ["hi","पाश्चर का हंस-ग्रीवा फ्लास्क, स्वतः जनन का खंडन: 3800 मिलियन वर्ष पहले","pasteur",{"a":3800}],
  ["hi","ऑस्ट्रेलियाई शिशुधानी प्राणियों का अनुकूली विकिरण: 50 मिलियन वर्ष पहले","marsup",{"a":50}],
  ["hi","मानव विकास: होमो हैबिलिस 2 मिलियन वर्ष पहले, कपाल क्षमता","human",{"a":2}],
  ["hi","पृथ्वी का इतिहास 24 घंटे की घड़ी पर: अकशेरुकी 500 मिलियन वर्ष पहले, 100 मीटर रस्सी","day",{"a":500,"L":100}],
  ["te","జీవోత్పత్తిపై మిల్లర్ ప్రయోగం: మొదటి జీవం 4000 మిలియన్ సంవత్సరాల క్రితం, 45 మీటర్ల తాడు","miller",{"a":4000,"L":45}],
  ["te","పాశ్చర్ హంస మెడ ఫ్లాస్క్, స్వయంజనన ఖండన: 3800 మిలియన్ సంవత్సరాల క్రితం","pasteur",{"a":3800}],
  ["te","ఆస్ట్రేలియా శిశుకోశ క్షీరదాల అనుకూల వికిరణం: 50 మిలియన్ సంవత్సరాల క్రితం","marsup",{"a":50}],
  ["te","మానవ పరిణామం: హోమో హాబిలిస్ 2 మిలియన్ సంవత్సరాల క్రితం, కపాల సామర్థ్యం","human",{"a":2}],
  ["te","భూమి చరిత్ర 24 గంటల గడియారంపై: అకశేరుకాలు 500 మిలియన్ సంవత్సరాల క్రితం, 100 మీటర్ల తాడు","day",{"a":500,"L":100}],
  ["ta","உயிர்த் தோற்றம் பற்றிய மில்லர் சோதனை: முதல் உயிர் 4000 மில்லியன் ஆண்டுகளுக்கு முன், 45 மீட்டர் கயிறு","miller",{"a":4000,"L":45}],
  ["ta","பாஸ்டரின் அன்னக்கழுத்துக் குடுவை, தன்னிச்சைத் தோற்ற மறுப்பு: 3800 மில்லியன் ஆண்டுகளுக்கு முன்","pasteur",{"a":3800}],
  ["ta","ஆஸ்திரேலியப் பை பாலூட்டிகளின் தகவமைப்புப் பரவல்: 50 மில்லியன் ஆண்டுகளுக்கு முன்","marsup",{"a":50}],
  ["ta","மனிதப் பரிணாமம்: ஹோமோ ஹாபிலிஸ் 2 மில்லியன் ஆண்டுகளுக்கு முன், மண்டையோட்டுக் கொள்ளளவு","human",{"a":2}],
  ["ta","புவியின் வரலாறு 24 மணி நேரக் கடிகாரத்தில்: முதுகெலும்பிலிகள் 500 மில்லியன் ஆண்டுகளுக்கு முன், 100 மீட்டர் கயிறு","day",{"a":500,"L":100}],
  ["kn","ಜೀವದ ಉಗಮದ ಮೇಲೆ ಮಿಲ್ಲರ್ ಪ್ರಯೋಗ: ಮೊದಲ ಜೀವ 4000 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ, 45 ಮೀಟರ್ ಹಗ್ಗ","miller",{"a":4000,"L":45}],
  ["kn","ಪಾಶ್ಚರ್‌ನ ಹಂಸಕಂಠ ಫ್ಲಾಸ್ಕ್, ಸ್ವಯಂಜನನ ಖಂಡನೆ: 3800 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ","pasteur",{"a":3800}],
  ["kn","ಆಸ್ಟ್ರೇಲಿಯಾದ ಚೀಲ ಸಸ್ತನಿಗಳ ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ: 50 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ","marsup",{"a":50}],
  ["kn","ಮಾನವ ವಿಕಾಸ: ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್ 2 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ, ಕಪಾಲ ಸಾಮರ್ಥ್ಯ","human",{"a":2}],
  ["kn","ಭೂಮಿಯ ಇತಿಹಾಸ 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ: ಅಕಶೇರುಕಗಳು 500 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ, 100 ಮೀಟರ್ ಹಗ್ಗ","day",{"a":500,"L":100}],
  ["en","Great Oxidation Event: cyanobacteria put oxygen in the air 2400 million years ago","oxygen",{"a":2400}],
  ["en","Moon rocks and meteorites: evidence for Earth's early history, Moon rocks up to 4460 million years old","rocks",{"a":4460}],
  ["es","Gran Oxidación: las cianobacterias llenan el aire de oxígeno hace 2400 millones de años","oxygen",{"a":2400}],
  ["es","rocas lunares y meteoritos: pruebas de la historia temprana de la Tierra","rocks",{}],
  ["hi","महा ऑक्सीकरण घटना: 2400 मिलियन वर्ष पहले सायनोबैक्टीरिया ने हवा में ऑक्सीजन भरी","oxygen",{"a":2400}],
  ["hi","चंद्र चट्टानें और उल्कापिंड: पृथ्वी के आरंभिक इतिहास के प्रमाण","rocks",{}],
  ["te","మహా ఆక్సీకరణ ఘటన: 2400 మిలియన్ సంవత్సరాల క్రితం సయనోబాక్టీరియా గాలిలో ఆక్సిజన్ నింపాయి","oxygen",{"a":2400}],
  ["te","చంద్ర శిలలు, ఉల్కలు: భూమి తొలి చరిత్రకు సాక్ష్యం","rocks",{}],
  ["ta","பெரும் ஆக்சிஜனேற்ற நிகழ்வு: 2400 மில்லியன் ஆண்டுகளுக்கு முன் சயனோபாக்டீரியா காற்றில் ஆக்சிஜனை நிரப்பின","oxygen",{"a":2400}],
  ["ta","நிலவுப் பாறைகளும் விண்கற்களும்: புவியின் தொடக்க வரலாற்றுக்குச் சான்று","rocks",{}],
  ["kn","ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ ಘಟನೆ: 2400 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಸಯನೊಬ್ಯಾಕ್ಟೀರಿಯಾ ಗಾಳಿಯಲ್ಲಿ ಆಮ್ಲಜನಕ ತುಂಬಿದವು","oxygen",{"a":2400}],
  ["kn","ಚಂದ್ರನ ಶಿಲೆಗಳು ಮತ್ತು ಉಲ್ಕಾಶಿಲೆಗಳು: ಭೂಮಿಯ ಆರಂಭಿಕ ಇತಿಹಾಸಕ್ಕೆ ಸಾಕ್ಷ್ಯ","rocks",{}]
],
i18n:{
 en:{
   "sw.lt.pc":"less than 0.001 %","sw.lt.mm":"less than 1 mm","sw.q.miller":"Scientists made a model of the early Earth in a flask and got the building blocks of life.","sw.q.pasteur":"Pasteur showed that living things only come from other living things.","sw.q.marsup":"In Australia, one early pouched animal spread into many kinds, like koalas and kangaroos.","sw.q.human":"Our human family tree grew over millions of years.","sw.q.day":"Earth is about 4,500 million years old. That is too long to imagine, so we squeeze it into one day.","sw.q.oxygen":"Tiny green bacteria slowly filled the air with oxygen.","sw.q.rocks":"Very old rocks from Earth, the Moon and meteorites tell us how old Earth is.","sw.look":"We look at a time {a} million years ago (nearest big event: {ev}).","sw.idea":"Idea: make Earth's whole history fit into <b>24 hours</b>, or into a {L} m rope, to see how long ago things really were.","sw.clk":"Share of history: {a} ÷ 4,500 = {sh}. On the 24-hour clock that is <b>{c}</b>.","sw.clk.s":"Share of history: {a} ÷ 4,500 = {sh}. On the 24-hour clock that is <b>{c}</b>, only {s} seconds before midnight.","sw.clk.s1":"Share of history: {a} ÷ 4,500 = {sh}. On the 24-hour clock that is <b>{c}</b>, only {s} second before midnight.","sw.rope":"On the rope, it sits <b>{d}</b> from the \"today\" end.","sw.long":"Almost all of history happened long before this.","sw.o2":"At that time the air had about <b>{o} %</b> oxygen (today: 21 %).","sw.k40":"Rocks can be dated: radioactive potassium slowly turns into argon. After {a} million years, about <b>{k} %</b> of it is left.","sw.try.h":"Try it: set the time to 65 million years (dinosaurs vanish) and watch the red time on the clock move back.","sw.try":"Try it: set the time to 2 million years (early humans) and see how close to midnight the red time on the clock gets.",
  "name":"Origin of Life & Evolution",
  "fsub":"Earth's 4500 million years squeezed into one day or one rope: T million years ago sits at 24 h × (1 − T ÷ 4500) on the clock and L × T ÷ 4500 from today's end of the rope","idea":"Life began about 4000 million years ago from non-living molecules (chemical evolution), and has been changing ever since by natural selection. Put the events on a 24-hour clock: almost everything we know happened in the last few hours, and humans appear in the last minute.",
  "p.a":"time ago T (million years)","p.L":"rope length L",
  "ex.miller":"⚡ Miller's experiment (school lab)","ex.pasteur":"🍲 Pasteur's swan-neck flask",
  "ex.marsup":"🦘 Adaptive radiation: marsupials","ex.human":"🦴 Human evolution (museum)",
  "ex.day":"🕛 Earth's history in one day","c.set.miller":"school lab: making the early Earth in a flask",
  "c.set.pasteur":"kitchen science: boiled broth","c.set.marsup":"Australia: one ancestor, many forms",
  "c.set.human":"museum: skulls and brain size","c.set.day":"sports ground: a 24-hour clock",
  "v.yrs":"years ago","v.f":"share of Earth's history",
  "v.clk":"time on the 24-hour clock","v.d":"distance on the rope from today",
  "v.ev":"nearest textbook event","ev.earth":"Earth forms",
  "ev.life":"first life","ev.cell":"first cellular forms",
  "ev.inv":"invertebrates","ev.fish":"jawless fish",
  "ev.dino":"dinosaurs vanish","ev.dryo":"Dryopithecus, Ramapithecus",
  "ev.habi":"Homo habilis","ev.erec":"Homo erectus",
  "ev.nean":"Neanderthal man","ev.agri":"agriculture begins",
  "t1":"T = {a} million years ago ({e}). On a 24-hour clock of Earth's history that is {clk}; on a {L} m rope it is {d} m from today's end.","t2":"Theories of the origin of life: special creation (all forms created as they are; rejected), spontaneous generation (life from decaying matter; Louis Pasteur's swan-neck flasks showed life comes only from pre-existing life), panspermia (spores from space), and Oparin and Haldane's chemical evolution: the first life formed from non-living organic molecules (RNA, protein) in the hot early Earth.",
  "t3.miller":"In 1953 S. L. Miller made an electric discharge in a closed flask of CH₄, H₂, NH₃ and water vapour at 800 °C and found amino acids. Others later found sugars, nitrogen bases, pigments and fats: evidence that chemical evolution could happen.","t3.pasteur":"Pasteur boiled broth in flasks. With the swan-shaped neck, dust and microbes stuck in the bend and the broth stayed clear; once the neck was broken, microbes grew. Life does not arise from non-living matter today.",
  "t3.marsup":"Adaptive radiation: Australian marsupials evolved from one ancestral stock into many forms, each fitting a habitat. Placental mammals radiated the same way, and some pairs look alike, such as the Tasmanian wolf and the wolf: convergent evolution. Darwin's finches are another example.","t3.human":"Brain size grew along the human line: Homo habilis about 650–800 cc, Homo erectus about 900 cc, Neanderthal man about 1400 cc. Ask: why is brain size only one clue, and why do scientists also study teeth, tools and fossils?",
  "t3.day":"Squeeze 4500 million years into one day: first life before 03:00, cellular life around 13:00, invertebrates after 21:00, the dinosaurs vanish at about 23:39 and humans appear in the last minute before midnight.","t4":"Link to Hardy–Weinberg: evolution is a change in allele frequencies over generations. In a large, randomly mating population with no gene flow, drift, mutation, recombination or selection, p² + 2pq + q² = 1 stays constant; a measured change in p or q shows that evolution is happening.",
  "t5":"Evidence for evolution: fossils in rock layers, homologous and analogous organs, embryology and molecular similarity; natural selection seen today in industrial melanism and in resistance to antibiotics and pesticides. Adaptive radiation and convergent evolution show how one stock spreads into many forms.","t6":"Human evolution: about 15 million years ago Dryopithecus and Ramapithecus were hairy and walked like gorillas; about 3–4 million years ago man-like primates walked upright in East Africa; then came Australopithecines, Homo habilis (did not eat meat), Homo erectus (probably ate meat), Neanderthal man (buried the dead, 100,000–40,000 years ago) and Homo sapiens; cave art about 18,000 years ago and agriculture about 10,000 years ago.",
  "c.gas":"CH₄ + NH₃ + H₂ + water vapour","c.spark":"electric spark",
  "c.boil":"boiling water","c.cond":"condenser",
  "c.amino":"amino acids","c.mil":"Miller, 1953: 800 °C, one week",
  "c.swan":"swan neck: stays clear","c.brok":"neck broken: microbes grow",
  "c.dust":"dust and microbes in the air","c.past":"life comes only from pre-existing life",
  "c.anc":"ancestral marsupial","mp.kang":"kangaroo",
  "mp.koala":"koala","mp.twolf":"Tasmanian wolf",
  "mp.glid":"sugar glider","mp.mole":"marsupial mole",
  "mp.womb":"wombat","c.conv":"Tasmanian wolf ≈ wolf: convergent evolution",
  "hn.dryo":"Dryopithecus","hn.aust":"Australopithecus",
  "hn.habi":"Homo habilis","hn.erec":"Homo erectus",
  "hn.nean":"Neanderthal","hn.sap":"Homo sapiens",
  "c.cc":"cranial capacity (brain size)","c.hnote":"skulls compared in a museum; ages in million years",
  "c.daynote":"the hand shows the time of T on the day's clock","c.T":"T = {a} My ago",
  "c.clk":"24-hour clock: {clk}","c.rope":"rope {L} m: {d} m from today",
  "c.tl":"time ago (million years)","q1":"On the board: T = {a} million years ago. Where is it on a 24-hour clock of Earth's history (4500 million years), and on a {L} m rope?",
  "a1":"{clk}; {d} m from today's end","q2":"{e} happened about {a} million years ago. At what time is that on a 24-hour clock of Earth's history?",
  "a2":"about {clk}","q3":"A class lays Earth's history on a {L} m rope. How far from today's end is the mark for {e} ({a} million years ago)?",
  "a3":"about {d} cm","q4":"Homo habilis had a brain of about {b} cc and {n} about {c} cc. Find the difference and how many times larger.",
  "a4":"{x} cc more, about {r} times","q5":"In a population, q (allele a) changes from {qa} to {qb} over some generations. Find p and the aa share each time. Is the population evolving?",
  "s5.y":"The allele frequencies changed.","s5.n":"The allele frequencies did not change.",
  "a5.y":"yes: allele frequencies changed, so it is evolving","a5.n":"no: in Hardy–Weinberg equilibrium for this gene",
  "q6":"Which idea of the origin of life is this? {s}","s6a":"Ask: does it say life was created, came from non-living matter today, came from space, or formed by chemical evolution?",
  "th.0":"Life came from decaying and moist matter, such as straw and mud.","th.1":"Units of life (spores) came to Earth from other planets.",
  "th.2":"All living forms were created as they are, at one time, and have never changed.","th.3":"The first life formed from non-living organic molecules such as RNA and protein, made in the early Earth.",
  "th.4":"An electric discharge in a flask of CH₄, H₂, NH₃ and water vapour produced amino acids.","ts.0":"Disproved by Pasteur's swan-neck flasks.",
  "ts.1":"Life arriving from space.","ts.2":"No change over time: rejected by the evidence for evolution.",
  "ts.3":"Oparin and Haldane's idea of life from chemicals.","ts.4":"An experiment that supports chemical evolution.",
  "tn.0":"spontaneous generation","tn.1":"panspermia",
  "tn.2":"special creation","tn.3":"chemical evolution (Oparin–Haldane)",
  "tn.4":"Miller's experiment",
  "ex.oxygen":"🫧 Great Oxidation Event: oxygen enters the air",
  "ex.rocks":"☄️ Moon rocks and meteorites: dating early Earth",
  "c.set.oxygen":"life changes the air: oxygen through time",
  "c.set.rocks":"the oldest rocks: how we know Earth's age",
  "ev.oxy":"Great Oxidation Event",
  "v.o2":"oxygen in the air at T (approx.)",
  "v.k40":"potassium-40 left in a rock formed at T",
  "t3.oxygen":"About 2400 million years ago cyanobacteria (blue-green bacteria) had been making oxygen by photosynthesis long enough that it built up in the air: the Great Oxidation Event. Evidence: banded iron formations (dissolved iron rusted out of the oceans) stop forming, and red beds appear on land. Life and Earth changed each other: oxygen made the ozone layer possible, which let plants reach land about 470 million years ago; their roots and remains turned broken rock into soil, and the plants added still more oxygen.",
  "t3.rocks":"Earth's surface keeps being recycled by plate tectonics and erosion, so its oldest rocks (about 4000 million years, Acasta gneiss in Canada) are younger than Earth. Meteorites and Moon rocks have barely changed since they formed: radiometric dating gives about 4567 million years for the oldest meteorite grains and up to about 4460 million years for Moon rocks brought back by Apollo. Together with tiny zircon crystals from Australia (4400 million years), they fix the age of Earth and the solar system at about 4500–4600 million years.",
  "c.myax":"million years ago",
  "c.goe":"Great Oxidation Event",
  "c.bif":"banded iron rock",
  "c.stro":"stromatolites (cyanobacteria)",
  "c.land":"plants on land: soils form",
  "c.o2ax":"oxygen in the air (% by volume)",
  "c.o2note":"approximate reconstruction from rocks and fossils; today 21 %",
  "c.rkh":"radiometric ages of the oldest samples (million years)",
  "rk.met":"meteorite grains",
  "rk.moon":"Moon rocks (Apollo)",
  "rk.zir":"zircon, Australia",
  "rk.aca":"Acasta gneiss, Canada",
  "rk.sing":"Singhbhum rocks, India",
  "c.k40":"a rock formed {a} million years ago: potassium-40 atoms (half-life 1250 million years)",
  "c.parent":"potassium-40 left: {n}",
  "c.daughter":"turned into argon and calcium: {n}",
  "c.rknote":"Earth recycles its crust; meteorites and the Moon keep the oldest record",
  "q7":"A mineral still has {f} % of the potassium-40 it started with. The half-life of potassium-40 is 1250 million years. How old is the mineral?",
  "s7":"{f} % = (1/2)ⁿ with n = {n} half-lives"
 },
 es:{
   "sw.lt.pc":"menos del 0.001 %","sw.lt.mm":"menos de 1 mm","sw.q.miller":"Unos científicos hicieron un modelo de la Tierra primitiva en un matraz y obtuvieron las piezas básicas de la vida.","sw.q.pasteur":"Pasteur demostró que los seres vivos solo vienen de otros seres vivos.","sw.q.marsup":"En Australia, un antiguo animal con bolsa se diversificó en muchas especies, como koalas y canguros.","sw.q.human":"Nuestro árbol familiar humano creció durante millones de años.","sw.q.day":"La Tierra tiene unos 4,500 millones de años. Es demasiado tiempo para imaginarlo, así que lo comprimimos en un día.","sw.q.oxygen":"Unas diminutas bacterias verdes llenaron poco a poco el aire de oxígeno.","sw.q.rocks":"Rocas muy antiguas de la Tierra, la Luna y los meteoritos nos dicen la edad de la Tierra.","sw.look":"Miramos un momento de hace {a} millones de años (suceso importante más cercano: {ev}).","sw.idea":"Idea: meter toda la historia de la Tierra en <b>24 horas</b>, o en una cuerda de {L} m, para ver cuánto tiempo hace de verdad que pasaron las cosas.","sw.clk":"Parte de la historia: {a} ÷ 4,500 = {sh}. En el reloj de 24 horas eso es <b>{c}</b>.","sw.clk.s":"Parte de la historia: {a} ÷ 4,500 = {sh}. En el reloj de 24 horas eso es <b>{c}</b>, solo {s} segundos antes de medianoche.","sw.clk.s1":"Parte de la historia: {a} ÷ 4,500 = {sh}. En el reloj de 24 horas eso es <b>{c}</b>, solo {s} segundo antes de medianoche.","sw.rope":"En la cuerda, está a <b>{d}</b> del extremo de \"hoy\".","sw.long":"Casi toda la historia ocurrió mucho antes.","sw.o2":"En esa época el aire tenía cerca de un <b>{o} %</b> de oxígeno (hoy: 21 %).","sw.k40":"Las rocas se pueden fechar: el potasio radiactivo se convierte poco a poco en argón. Después de {a} millones de años queda cerca del <b>{k} %</b>.","sw.try.h":"Pruébalo: pon el tiempo en 65 millones de años (desaparecen los dinosaurios) y mira cómo la hora roja del reloj retrocede.","sw.try":"Pruébalo: pon el tiempo en 2 millones de años (primeros humanos) y mira lo cerca de medianoche que queda la hora roja del reloj.",
  "name":"Origen de la vida y evolución",
  "fsub":"los 4500 millones de años de la Tierra metidos en un día o en una cuerda: hace T millones de años cae en 24 h × (1 − T ÷ 4500) del reloj y a L × T ÷ 4500 del extremo de hoy de la cuerda","idea":"La vida empezó hace unos 4000 millones de años a partir de moléculas sin vida (evolución química) y ha cambiado desde entonces por selección natural. Pon los sucesos en un reloj de 24 horas: casi todo lo que conocemos ocurrió en las últimas horas, y los humanos aparecen en el último minuto.",
  "p.a":"hace T (millones de años)","p.L":"longitud de la cuerda L",
  "ex.miller":"⚡ Experimento de Miller (laboratorio escolar)","ex.pasteur":"🍲 Matraz de cuello de cisne de Pasteur",
  "ex.marsup":"🦘 Radiación adaptativa: marsupiales","ex.human":"🦴 Evolución humana (museo)",
  "ex.day":"🕛 La historia de la Tierra en un día","c.set.miller":"laboratorio escolar: la Tierra primitiva en un matraz",
  "c.set.pasteur":"ciencia en la cocina: caldo hervido","c.set.marsup":"Australia: un antepasado, muchas formas",
  "c.set.human":"museo: cráneos y tamaño del cerebro","c.set.day":"campo de deportes: un reloj de 24 horas",
  "v.yrs":"años atrás","v.f":"fracción de la historia de la Tierra",
  "v.clk":"hora en el reloj de 24 horas","v.d":"distancia en la cuerda desde hoy",
  "v.ev":"suceso del libro más cercano","ev.earth":"se forma la Tierra",
  "ev.life":"primera vida","ev.cell":"primeras formas celulares",
  "ev.inv":"invertebrados","ev.fish":"peces sin mandíbula",
  "ev.dino":"desaparecen los dinosaurios","ev.dryo":"Dryopithecus, Ramapithecus",
  "ev.habi":"Homo habilis","ev.erec":"Homo erectus",
  "ev.nean":"hombre de Neandertal","ev.agri":"empieza la agricultura",
  "t1":"T = hace {a} millones de años ({e}). En un reloj de 24 horas de la historia de la Tierra son las {clk}; en una cuerda de {L} m está a {d} m del extremo de hoy.","t2":"Teorías del origen de la vida: creación especial (todas las formas creadas tal como son; rechazada), generación espontánea (vida a partir de materia en descomposición; los matraces de cuello de cisne de Louis Pasteur mostraron que la vida solo viene de vida previa), panspermia (esporas del espacio) y la evolución química de Oparin y Haldane: la primera vida se formó a partir de moléculas orgánicas sin vida (RNA, proteínas) en la Tierra primitiva caliente.",
  "t3.miller":"En 1953 S. L. Miller hizo una descarga eléctrica en un matraz cerrado con CH₄, H₂, NH₃ y vapor de agua a 800 °C y obtuvo aminoácidos. Después otros obtuvieron azúcares, bases nitrogenadas, pigmentos y grasas: pruebas de que la evolución química era posible.","t3.pasteur":"Pasteur hirvió caldo en matraces. Con el cuello en forma de cisne, el polvo y los microbios quedaban en la curva y el caldo seguía claro; al romper el cuello, crecían microbios. Hoy la vida no surge de la materia sin vida.",
  "t3.marsup":"Radiación adaptativa: los marsupiales australianos evolucionaron desde un tronco común hacia muchas formas, cada una adaptada a un hábitat. Los mamíferos placentarios se diversificaron igual, y algunas parejas se parecen, como el lobo de Tasmania y el lobo: evolución convergente. Los pinzones de Darwin son otro ejemplo.","t3.human":"El tamaño del cerebro creció en la línea humana: Homo habilis unos 650–800 cc, Homo erectus unos 900 cc, el hombre de Neandertal unos 1400 cc. Pregunta: ¿por qué el tamaño del cerebro es solo una pista y también se estudian dientes, herramientas y fósiles?",
  "t3.day":"Mete 4500 millones de años en un día: la primera vida antes de las 03:00, la vida celular hacia las 13:00, los invertebrados después de las 21:00, los dinosaurios desaparecen hacia las 23:39 y los humanos aparecen en el último minuto antes de medianoche.","t4":"Relación con Hardy-Weinberg: la evolución es un cambio de las frecuencias alélicas a lo largo de las generaciones. En una población grande con apareamiento al azar, sin flujo génico, deriva, mutación, recombinación ni selección, p² + 2pq + q² = 1 se mantiene; un cambio medido en p o q muestra que hay evolución.",
  "t5":"Pruebas de la evolución: fósiles en capas de roca, órganos homólogos y análogos, embriología y semejanza molecular; la selección natural se ve hoy en el melanismo industrial y en la resistencia a antibióticos y plaguicidas. La radiación adaptativa y la evolución convergente muestran cómo un tronco se extiende en muchas formas.","t6":"Evolución humana: hace unos 15 millones de años Dryopithecus y Ramapithecus eran peludos y caminaban como gorilas; hace 3–4 millones de años primates parecidos al hombre caminaban erguidos en África oriental; luego vinieron los australopitecos, Homo habilis (no comía carne), Homo erectus (probablemente comía carne), el hombre de Neandertal (enterraba a sus muertos, hace 100 000–40 000 años) y Homo sapiens; arte rupestre hace unos 18 000 años y agricultura hace unos 10 000 años.",
  "c.gas":"CH₄ + NH₃ + H₂ + vapor de agua","c.spark":"chispa eléctrica",
  "c.boil":"agua hirviendo","c.cond":"condensador",
  "c.amino":"aminoácidos","c.mil":"Miller, 1953: 800 °C, una semana",
  "c.swan":"cuello de cisne: sigue claro","c.brok":"cuello roto: crecen microbios",
  "c.dust":"polvo y microbios del aire","c.past":"la vida solo viene de vida previa",
  "c.anc":"marsupial ancestral","mp.kang":"canguro",
  "mp.koala":"koala","mp.twolf":"lobo de Tasmania",
  "mp.glid":"petauro del azúcar","mp.mole":"topo marsupial",
  "mp.womb":"wómbat","c.conv":"lobo de Tasmania ≈ lobo: evolución convergente",
  "hn.dryo":"Dryopithecus","hn.aust":"australopiteco",
  "hn.habi":"Homo habilis","hn.erec":"Homo erectus",
  "hn.nean":"neandertal","hn.sap":"Homo sapiens",
  "c.cc":"capacidad craneal (tamaño del cerebro)","c.hnote":"cráneos comparados en un museo; edades en millones de años",
  "c.daynote":"la aguja marca la hora de T en el reloj del día","c.T":"T = hace {a} My",
  "c.clk":"reloj de 24 horas: {clk}","c.rope":"cuerda {L} m: {d} m desde hoy",
  "c.tl":"hace (millones de años)","q1":"En la pizarra: T = hace {a} millones de años. ¿Dónde cae en un reloj de 24 horas de la historia de la Tierra (4500 millones de años) y en una cuerda de {L} m?",
  "a1":"{clk}; a {d} m del extremo de hoy","q2":"{e} ocurrió hace unos {a} millones de años. ¿Qué hora es en un reloj de 24 horas de la historia de la Tierra?",
  "a2":"hacia las {clk}","q3":"Una clase extiende la historia de la Tierra en una cuerda de {L} m. ¿A qué distancia del extremo de hoy va la marca de {e} (hace {a} millones de años)?",
  "a3":"a unos {d} cm","q4":"Homo habilis tenía un cerebro de unos {b} cc y {n} de unos {c} cc. Halla la diferencia y cuántas veces es mayor.",
  "a4":"{x} cc más, unas {r} veces","q5":"En una población, q (alelo a) pasa de {qa} a {qb} en unas generaciones. Halla p y la fracción aa cada vez. ¿Está evolucionando la población?",
  "s5.y":"Las frecuencias alélicas cambiaron.","s5.n":"Las frecuencias alélicas no cambiaron.",
  "a5.y":"sí: cambiaron las frecuencias alélicas, así que evoluciona","a5.n":"no: está en equilibrio de Hardy-Weinberg para este gen",
  "q6":"¿Qué idea del origen de la vida es esta? {s}","s6a":"Pregunta: ¿dice que la vida fue creada, que sale hoy de materia sin vida, que vino del espacio o que se formó por evolución química?",
  "th.0":"La vida salió de materia húmeda en descomposición, como paja y barro.","th.1":"Unidades de vida (esporas) llegaron a la Tierra desde otros planetas.",
  "th.2":"Todas las formas vivas se crearon tal como son, de una vez, y nunca han cambiado.","th.3":"La primera vida se formó a partir de moléculas orgánicas sin vida, como RNA y proteínas, en la Tierra primitiva.",
  "th.4":"Una descarga eléctrica en un matraz con CH₄, H₂, NH₃ y vapor de agua produjo aminoácidos.","ts.0":"Refutada por los matraces de cuello de cisne de Pasteur.",
  "ts.1":"Vida que llega del espacio.","ts.2":"Sin cambio con el tiempo: rechazada por las pruebas de la evolución.",
  "ts.3":"La idea de Oparin y Haldane de vida a partir de sustancias químicas.","ts.4":"Un experimento que apoya la evolución química.",
  "tn.0":"generación espontánea","tn.1":"panspermia",
  "tn.2":"creación especial","tn.3":"evolución química (Oparin-Haldane)",
  "tn.4":"experimento de Miller",
  "ex.oxygen":"🫧 Gran Oxidación: el oxígeno llega al aire",
  "ex.rocks":"☄️ Rocas lunares y meteoritos: datar la Tierra primitiva",
  "c.set.oxygen":"la vida cambia el aire: el oxígeno a lo largo del tiempo",
  "c.set.rocks":"las rocas más antiguas: cómo sabemos la edad de la Tierra",
  "ev.oxy":"Gran Oxidación",
  "v.o2":"oxígeno en el aire en T (aprox.)",
  "v.k40":"potasio-40 que queda en una roca formada en T",
  "t3.oxygen":"Hace unos 2400 millones de años, las cianobacterias llevaban tanto tiempo produciendo oxígeno por fotosíntesis que este se acumuló en el aire: la Gran Oxidación. Pruebas: dejan de formarse las formaciones de hierro bandeado (el hierro disuelto se oxidó y salió de los océanos) y aparecen capas rojas en tierra. La vida y la Tierra se cambiaron mutuamente: el oxígeno permitió la capa de ozono, que dejó a las plantas llegar a tierra hace unos 470 millones de años; sus raíces y restos convirtieron la roca rota en suelo, y las plantas añadieron aún más oxígeno.",
  "t3.rocks":"La superficie de la Tierra se recicla sin parar por la tectónica de placas y la erosión, así que sus rocas más antiguas (unos 4000 millones de años, gneis de Acasta en Canadá) son más jóvenes que la Tierra. Los meteoritos y las rocas lunares apenas han cambiado desde que se formaron: la datación radiométrica da unos 4567 millones de años a los granos de meteorito más antiguos y hasta unos 4460 millones a las rocas lunares traídas por el Apolo. Junto con diminutos cristales de circón de Australia (4400 millones de años), fijan la edad de la Tierra y del sistema solar en unos 4500–4600 millones de años.",
  "c.myax":"millones de años atrás",
  "c.goe":"Gran Oxidación",
  "c.bif":"roca de hierro bandeado",
  "c.stro":"estromatolitos (cianobacterias)",
  "c.land":"plantas en tierra: se forma el suelo",
  "c.o2ax":"oxígeno en el aire (% en volumen)",
  "c.o2note":"reconstrucción aproximada a partir de rocas y fósiles; hoy 21 %",
  "c.rkh":"edades radiométricas de las muestras más antiguas (millones de años)",
  "rk.met":"granos de meteorito",
  "rk.moon":"rocas lunares (Apolo)",
  "rk.zir":"circón, Australia",
  "rk.aca":"gneis de Acasta, Canadá",
  "rk.sing":"rocas de Singhbhum, India",
  "c.k40":"roca formada hace {a} millones de años: átomos de potasio-40 (semivida 1250 millones de años)",
  "c.parent":"potasio-40 restante: {n}",
  "c.daughter":"convertidos en argón y calcio: {n}",
  "c.rknote":"la Tierra recicla su corteza; los meteoritos y la Luna guardan el registro más antiguo",
  "q7":"Un mineral conserva el {f} % del potasio-40 inicial. La semivida del potasio-40 es de 1250 millones de años. ¿Qué edad tiene el mineral?",
  "s7":"{f} % = (1/2)ⁿ con n = {n} semividas"
 },
 hi:{
   "sw.lt.pc":"0.001 % से कम","sw.lt.mm":"1 mm से कम","sw.q.miller":"वैज्ञानिकों ने एक फ़्लास्क में आरंभिक पृथ्वी का मॉडल बनाया और जीवन की मूल इकाइयाँ पाईं।","sw.q.pasteur":"पाश्चर ने दिखाया कि जीव केवल दूसरे जीवों से ही आते हैं।","sw.q.marsup":"ऑस्ट्रेलिया में एक आरंभिक थैलीधारी जानवर कई प्रकारों में फैल गया, जैसे कोआला और कंगारू।","sw.q.human":"हमारा मानव वंश-वृक्ष लाखों वर्षों में बढ़ा।","sw.q.day":"पृथ्वी लगभग 4,500 मिलियन वर्ष पुरानी है। यह कल्पना से बहुत लंबा है, इसलिए हम इसे एक दिन में समेटते हैं।","sw.q.oxygen":"नन्हे हरे जीवाणुओं ने धीरे-धीरे हवा को ऑक्सीजन से भर दिया।","sw.q.rocks":"पृथ्वी, चंद्रमा और उल्कापिंडों की बहुत पुरानी चट्टानें बताती हैं कि पृथ्वी कितनी पुरानी है।","sw.look":"हम {a} मिलियन वर्ष पहले के समय को देखते हैं (निकटतम बड़ी घटना: {ev})।","sw.idea":"विचार: पृथ्वी के पूरे इतिहास को <b>24 घंटों</b> में, या {L} m की रस्सी में समेटिए, ताकि दिखे कि चीज़ें सच में कितने पहले हुईं।","sw.clk":"इतिहास का भाग: {a} ÷ 4,500 = {sh}। 24 घंटे की घड़ी पर यह <b>{c}</b> है।","sw.clk.s":"इतिहास का भाग: {a} ÷ 4,500 = {sh}। 24 घंटे की घड़ी पर यह <b>{c}</b> है, आधी रात से केवल {s} सेकंड पहले।","sw.clk.s1":"इतिहास का भाग: {a} ÷ 4,500 = {sh}। 24 घंटे की घड़ी पर यह <b>{c}</b> है, आधी रात से केवल {s} सेकंड पहले।","sw.rope":"रस्सी पर यह \"आज\" वाले सिरे से <b>{d}</b> दूर है।","sw.long":"लगभग पूरा इतिहास इससे बहुत पहले घटा।","sw.o2":"उस समय हवा में लगभग <b>{o} %</b> ऑक्सीजन थी (आज: 21 %)।","sw.k40":"चट्टानों की आयु पता की जा सकती है: रेडियोधर्मी पोटैशियम धीरे-धीरे आर्गन में बदलता है। {a} मिलियन वर्ष बाद उसका लगभग <b>{k} %</b> बचता है।","sw.try.h":"करके देखिए: समय 65 मिलियन वर्ष (डायनासोर लुप्त) पर रखिए और घड़ी पर लाल समय को पीछे जाते देखिए।","sw.try":"करके देखिए: समय 2 मिलियन वर्ष (आरंभिक मानव) पर रखिए और देखिए घड़ी पर लाल समय आधी रात के कितने पास पहुँचता है।",
  "name":"जीवन की उत्पत्ति और विकास",
  "fsub":"पृथ्वी के 4500 मिलियन वर्ष एक दिन या एक रस्सी में: T मिलियन वर्ष पहले घड़ी पर 24 घंटे × (1 − T ÷ 4500) पर और रस्सी के आज वाले सिरे से L × T ÷ 4500 पर आता है","idea":"जीवन लगभग 4000 मिलियन वर्ष पहले निर्जीव अणुओं से शुरू हुआ (रासायनिक विकास) और तब से प्राकृतिक वरण से बदलता आ रहा है। घटनाओं को 24 घंटे की घड़ी पर रखिए: लगभग सब कुछ आख़िरी कुछ घंटों में हुआ, और मनुष्य आख़िरी मिनट में आता है।",
  "p.a":"समय पहले T (मिलियन वर्ष)","p.L":"रस्सी की लंबाई L",
  "ex.miller":"⚡ मिलर का प्रयोग (विद्यालय प्रयोगशाला)","ex.pasteur":"🍲 पाश्चर का हंस-ग्रीवा फ्लास्क",
  "ex.marsup":"🦘 अनुकूली विकिरण: शिशुधानी प्राणी","ex.human":"🦴 मानव विकास (संग्रहालय)",
  "ex.day":"🕛 एक दिन में पृथ्वी का इतिहास","c.set.miller":"विद्यालय प्रयोगशाला: फ्लास्क में आदि पृथ्वी",
  "c.set.pasteur":"रसोई विज्ञान: उबला शोरबा","c.set.marsup":"ऑस्ट्रेलिया: एक पूर्वज, अनेक रूप",
  "c.set.human":"संग्रहालय: खोपड़ियाँ और मस्तिष्क का आकार","c.set.day":"खेल का मैदान: 24 घंटे की घड़ी",
  "v.yrs":"वर्ष पहले","v.f":"पृथ्वी के इतिहास का भाग",
  "v.clk":"24 घंटे की घड़ी पर समय","v.d":"आज से रस्सी पर दूरी",
  "v.ev":"निकटतम पाठ्यपुस्तक घटना","ev.earth":"पृथ्वी बनी",
  "ev.life":"पहला जीवन","ev.cell":"पहले कोशिकीय रूप",
  "ev.inv":"अकशेरुकी","ev.fish":"जबड़ा-रहित मछलियाँ",
  "ev.dino":"डायनासोर लुप्त","ev.dryo":"ड्रायोपिथेकस, रामापिथेकस",
  "ev.habi":"होमो हैबिलिस","ev.erec":"होमो इरेक्टस",
  "ev.nean":"निएंडरथल मानव","ev.agri":"कृषि का आरंभ",
  "t1":"T = {a} मिलियन वर्ष पहले ({e})। पृथ्वी के इतिहास की 24 घंटे की घड़ी पर यह {clk} है; {L} मीटर की रस्सी पर यह आज वाले सिरे से {d} मीटर पर है।","t2":"जीवन की उत्पत्ति के सिद्धांत: विशेष सृष्टि (सभी रूप जैसे हैं वैसे ही रचे गए; अस्वीकृत), स्वतः जनन (सड़ते पदार्थ से जीवन; लुई पाश्चर के हंस-ग्रीवा फ्लास्क ने दिखाया कि जीवन केवल पूर्व-स्थित जीवन से आता है), पैनस्पर्मिया (अंतरिक्ष से बीजाणु), और ओपेरिन व हाल्डेन का रासायनिक विकास: पहला जीवन गर्म आदि पृथ्वी पर निर्जीव कार्बनिक अणुओं (आरएनए, प्रोटीन) से बना।",
  "t3.miller":"1953 में एस. एल. मिलर ने बंद फ्लास्क में 800 °C पर CH₄, H₂, NH₃ और जलवाष्प में विद्युत विसर्जन किया और ऐमीनो अम्ल पाए। बाद में दूसरों ने शर्करा, नाइट्रोजन क्षारक, वर्णक और वसा पाए: रासायनिक विकास संभव होने का प्रमाण।","t3.pasteur":"पाश्चर ने फ्लास्कों में शोरबा उबाला। हंस जैसी गर्दन में धूल और सूक्ष्मजीव मोड़ पर अटक गए और शोरबा साफ़ रहा; गर्दन तोड़ते ही सूक्ष्मजीव उग आए। आज जीवन निर्जीव पदार्थ से नहीं बनता।",
  "t3.marsup":"अनुकूली विकिरण: ऑस्ट्रेलियाई शिशुधानी प्राणी एक पूर्वज वंश से अनेक रूपों में विकसित हुए, हर एक अपने आवास के अनुकूल। अपरा स्तनधारी भी ऐसे ही फैले, और कुछ जोड़े एक जैसे दिखते हैं, जैसे तस्मानियाई भेड़िया और भेड़िया: अभिसारी विकास। डार्विन की फिंच दूसरा उदाहरण है।","t3.human":"मानव वंश में मस्तिष्क का आकार बढ़ा: होमो हैबिलिस लगभग 650–800 घन सेमी, होमो इरेक्टस लगभग 900 घन सेमी, निएंडरथल मानव लगभग 1400 घन सेमी। पूछिए: मस्तिष्क का आकार केवल एक संकेत क्यों है, और वैज्ञानिक दाँत, औज़ार और जीवाश्म भी क्यों देखते हैं?",
  "t3.day":"4500 मिलियन वर्षों को एक दिन में समेटिए: पहला जीवन 03:00 से पहले, कोशिकीय जीवन लगभग 13:00, अकशेरुकी 21:00 के बाद, डायनासोर लगभग 23:39 पर लुप्त और मनुष्य आधी रात से पहले आख़िरी मिनट में।","t4":"हार्डी-वेनबर्ग से संबंध: विकास पीढ़ियों में युग्मविकल्पी आवृत्तियों का बदलना है। बड़ी, यादृच्छिक संगम वाली समष्टि में, जहाँ जीन प्रवाह, विचलन, उत्परिवर्तन, पुनर्योजन या वरण नहीं, p² + 2pq + q² = 1 स्थिर रहता है; p या q में मापा गया बदलाव दिखाता है कि विकास हो रहा है।",
  "t5":"विकास के प्रमाण: चट्टानों की परतों में जीवाश्म, समजात और समवृत्ति अंग, भ्रूणविज्ञान और आण्विक समानता; आज भी औद्योगिक मेलेनिनता और प्रतिजैविकों व पीड़कनाशियों के प्रति प्रतिरोध में प्राकृतिक वरण दिखता है। अनुकूली विकिरण और अभिसारी विकास दिखाते हैं कि एक वंश कैसे अनेक रूपों में फैलता है।","t6":"मानव विकास: लगभग 15 मिलियन वर्ष पहले ड्रायोपिथेकस और रामापिथेकस बालों वाले थे और गोरिल्ला जैसे चलते थे; लगभग 3–4 मिलियन वर्ष पहले पूर्वी अफ़्रीका में मानव जैसे प्राइमेट सीधे चलते थे; फिर ऑस्ट्रेलोपिथेकस, होमो हैबिलिस (मांस नहीं खाते थे), होमो इरेक्टस (संभवतः मांस खाते थे), निएंडरथल मानव (मृतकों को दफ़नाते थे, 1,00,000–40,000 वर्ष पहले) और होमो सेपियंस आए; गुफा चित्र लगभग 18,000 वर्ष पहले और कृषि लगभग 10,000 वर्ष पहले।",
  "c.gas":"CH₄ + NH₃ + H₂ + जलवाष्प","c.spark":"विद्युत स्फुलिंग",
  "c.boil":"उबलता पानी","c.cond":"संघनित्र",
  "c.amino":"ऐमीनो अम्ल","c.mil":"मिलर, 1953: 800 °C, एक सप्ताह",
  "c.swan":"हंस-ग्रीवा: साफ़ रहता है","c.brok":"गर्दन टूटी: सूक्ष्मजीव उगे",
  "c.dust":"हवा में धूल और सूक्ष्मजीव","c.past":"जीवन केवल पूर्व-स्थित जीवन से",
  "c.anc":"पूर्वज शिशुधानी","mp.kang":"कंगारू",
  "mp.koala":"कोआला","mp.twolf":"तस्मानियाई भेड़िया",
  "mp.glid":"शुगर ग्लाइडर","mp.mole":"शिशुधानी छछूंदर",
  "mp.womb":"वोम्बैट","c.conv":"तस्मानियाई भेड़िया ≈ भेड़िया: अभिसारी विकास",
  "hn.dryo":"ड्रायोपिथेकस","hn.aust":"ऑस्ट्रेलोपिथेकस",
  "hn.habi":"होमो हैबिलिस","hn.erec":"होमो इरेक्टस",
  "hn.nean":"निएंडरथल","hn.sap":"होमो सेपियंस",
  "c.cc":"कपाल क्षमता (मस्तिष्क का आकार)","c.hnote":"संग्रहालय में खोपड़ियों की तुलना; आयु मिलियन वर्ष में",
  "c.daynote":"सुई दिन की घड़ी पर T का समय दिखाती है","c.T":"T = {a} My पहले",
  "c.clk":"24 घंटे की घड़ी: {clk}","c.rope":"रस्सी {L} m: आज से {d} m",
  "c.tl":"समय पहले (मिलियन वर्ष)","q1":"बोर्ड पर: T = {a} मिलियन वर्ष पहले। पृथ्वी के इतिहास (4500 मिलियन वर्ष) की 24 घंटे की घड़ी पर और {L} मीटर की रस्सी पर यह कहाँ है?",
  "a1":"{clk}; आज वाले सिरे से {d} m","q2":"{e} लगभग {a} मिलियन वर्ष पहले हुआ। पृथ्वी के इतिहास की 24 घंटे की घड़ी पर यह कितने बजे है?",
  "a2":"लगभग {clk}","q3":"एक कक्षा पृथ्वी का इतिहास {L} मीटर की रस्सी पर बिछाती है। {e} ({a} मिलियन वर्ष पहले) का निशान आज वाले सिरे से कितनी दूर है?",
  "a3":"लगभग {d} सेमी","q4":"होमो हैबिलिस का मस्तिष्क लगभग {b} घन सेमी और {n} का लगभग {c} घन सेमी था। अंतर और कितने गुना बड़ा, ज्ञात कीजिए।",
  "a4":"{x} घन सेमी अधिक, लगभग {r} गुना","q5":"एक समष्टि में कुछ पीढ़ियों में q (युग्मविकल्पी a) {qa} से {qb} हो जाता है। हर बार p और aa का भाग ज्ञात कीजिए। क्या समष्टि में विकास हो रहा है?",
  "s5.y":"युग्मविकल्पी आवृत्तियाँ बदल गईं।","s5.n":"युग्मविकल्पी आवृत्तियाँ नहीं बदलीं।",
  "a5.y":"हाँ: आवृत्तियाँ बदलीं, इसलिए विकास हो रहा है","a5.n":"नहीं: इस जीन के लिए हार्डी-वेनबर्ग साम्य में",
  "q6":"जीवन की उत्पत्ति का यह कौन सा विचार है? {s}","s6a":"पूछिए: क्या यह कहता है कि जीवन रचा गया, आज निर्जीव पदार्थ से आता है, अंतरिक्ष से आया, या रासायनिक विकास से बना?",
  "th.0":"जीवन सड़ते और नम पदार्थ, जैसे पुआल और कीचड़, से आया।","th.1":"जीवन की इकाइयाँ (बीजाणु) दूसरे ग्रहों से पृथ्वी पर आईं।",
  "th.2":"सभी जीव एक ही समय में जैसे हैं वैसे ही रचे गए और कभी नहीं बदले।","th.3":"पहला जीवन आदि पृथ्वी पर बने आरएनए और प्रोटीन जैसे निर्जीव कार्बनिक अणुओं से बना।",
  "th.4":"CH₄, H₂, NH₃ और जलवाष्प वाले फ्लास्क में विद्युत विसर्जन से ऐमीनो अम्ल बने।","ts.0":"पाश्चर के हंस-ग्रीवा फ्लास्कों ने इसका खंडन किया।",
  "ts.1":"अंतरिक्ष से आया जीवन।","ts.2":"समय के साथ कोई बदलाव नहीं: विकास के प्रमाणों ने इसे अस्वीकार किया।",
  "ts.3":"रसायनों से जीवन का ओपेरिन और हाल्डेन का विचार।","ts.4":"रासायनिक विकास का समर्थन करने वाला प्रयोग।",
  "tn.0":"स्वतः जनन","tn.1":"पैनस्पर्मिया",
  "tn.2":"विशेष सृष्टि","tn.3":"रासायनिक विकास (ओपेरिन-हाल्डेन)",
  "tn.4":"मिलर का प्रयोग",
  "ex.oxygen":"🫧 महा ऑक्सीकरण घटना: हवा में ऑक्सीजन",
  "ex.rocks":"☄️ चंद्र चट्टानें और उल्कापिंड: आरंभिक पृथ्वी की आयु",
  "c.set.oxygen":"जीवन ने हवा बदली: समय के साथ ऑक्सीजन",
  "c.set.rocks":"सबसे पुरानी चट्टानें: पृथ्वी की आयु कैसे जानते हैं",
  "ev.oxy":"महा ऑक्सीकरण घटना",
  "v.o2":"T पर हवा में ऑक्सीजन (लगभग)",
  "v.k40":"T पर बनी चट्टान में बचा पोटैशियम-40",
  "t3.oxygen":"लगभग 2400 मिलियन वर्ष पहले सायनोबैक्टीरिया (नील-हरित जीवाणु) प्रकाश-संश्लेषण से इतने समय से ऑक्सीजन बना रहे थे कि वह हवा में जमा होने लगी: महा ऑक्सीकरण घटना। प्रमाण: पट्टीदार लौह शैलें (महासागरों का घुला लोहा जंग बनकर बैठ गया) बनना बंद होती हैं और स्थल पर लाल परतें दिखती हैं। जीवन और पृथ्वी ने एक-दूसरे को बदला: ऑक्सीजन से ओज़ोन परत बनी, जिससे लगभग 470 मिलियन वर्ष पहले पौधे स्थल पर आ सके; उनकी जड़ों और अवशेषों ने टूटी चट्टान को मिट्टी में बदला, और पौधों ने और ऑक्सीजन जोड़ी।",
  "t3.rocks":"प्लेट विवर्तनिकी और अपरदन पृथ्वी की सतह को लगातार बदलते रहते हैं, इसलिए उसकी सबसे पुरानी चट्टानें (लगभग 4000 मिलियन वर्ष, कनाडा का अकास्टा नाइस) पृथ्वी से कम आयु की हैं। उल्कापिंड और चंद्र चट्टानें बनने के बाद लगभग नहीं बदलीं: रेडियोमितीय काल-निर्धारण सबसे पुराने उल्कापिंड कणों की आयु लगभग 4567 मिलियन वर्ष और अपोलो द्वारा लाई चंद्र चट्टानों की लगभग 4460 मिलियन वर्ष तक देता है। ऑस्ट्रेलिया के सूक्ष्म ज़िरकॉन क्रिस्टलों (4400 मिलियन वर्ष) के साथ ये पृथ्वी और सौरमंडल की आयु लगभग 4500–4600 मिलियन वर्ष तय करते हैं।",
  "c.myax":"मिलियन वर्ष पहले",
  "c.goe":"महा ऑक्सीकरण घटना",
  "c.bif":"पट्टीदार लौह शैल",
  "c.stro":"स्ट्रोमैटोलाइट (सायनोबैक्टीरिया)",
  "c.land":"स्थल पर पौधे: मिट्टी बनती है",
  "c.o2ax":"हवा में ऑक्सीजन (आयतन %)",
  "c.o2note":"चट्टानों और जीवाश्मों से अनुमानित; आज 21 %",
  "c.rkh":"सबसे पुराने नमूनों की रेडियोमितीय आयु (मिलियन वर्ष)",
  "rk.met":"उल्कापिंड कण",
  "rk.moon":"चंद्र चट्टानें (अपोलो)",
  "rk.zir":"ज़िरकॉन, ऑस्ट्रेलिया",
  "rk.aca":"अकास्टा नाइस, कनाडा",
  "rk.sing":"सिंहभूम चट्टानें, भारत",
  "c.k40":"{a} मिलियन वर्ष पहले बनी चट्टान: पोटैशियम-40 परमाणु (अर्ध-आयु 1250 मिलियन वर्ष)",
  "c.parent":"बचा पोटैशियम-40: {n}",
  "c.daughter":"आर्गन और कैल्शियम बने: {n}",
  "c.rknote":"पृथ्वी अपनी पर्पटी बदलती रहती है; उल्कापिंड और चंद्रमा सबसे पुराना अभिलेख रखते हैं",
  "q7":"एक खनिज में आरंभ के पोटैशियम-40 का {f} % बचा है। पोटैशियम-40 की अर्ध-आयु 1250 मिलियन वर्ष है। खनिज की आयु कितनी है?",
  "s7":"{f} % = (1/2)ⁿ, जहाँ n = {n} अर्ध-आयु"
 },
 te:{
   "sw.lt.pc":"0.001 % కన్నా తక్కువ","sw.lt.mm":"1 mm కన్నా తక్కువ","sw.q.miller":"శాస్త్రవేత్తలు ఒక ఫ్లాస్క్‌లో తొలి భూమి నమూనా చేసి, జీవానికి మూల భాగాలు పొందారు.","sw.q.pasteur":"జీవులు ఇతర జీవుల నుండి మాత్రమే వస్తాయని పాశ్చర్ చూపించారు.","sw.q.marsup":"ఆస్ట్రేలియాలో ఒక తొలి సంచి జంతువు కోలాలు, కంగారూల వంటి చాలా రకాలుగా విస్తరించింది.","sw.q.human":"మన మానవ వంశవృక్షం లక్షల సంవత్సరాలుగా పెరిగింది.","sw.q.day":"భూమి వయసు సుమారు 4,500 మిలియన్ సంవత్సరాలు. ఊహించడానికి అది చాలా ఎక్కువ, కాబట్టి దాన్ని ఒక రోజులోకి కుదిస్తాం.","sw.q.oxygen":"చిన్న ఆకుపచ్చ బ్యాక్టీరియా నెమ్మదిగా గాలిని ఆక్సిజన్‌తో నింపింది.","sw.q.rocks":"భూమి, చంద్రుడు, ఉల్కల నుండి వచ్చిన చాలా పాత రాళ్ళు భూమి వయసు చెబుతాయి.","sw.look":"{a} మిలియన్ సంవత్సరాల క్రితం సమయాన్ని చూద్దాం (దగ్గరి పెద్ద సంఘటన: {ev}).","sw.idea":"ఆలోచన: భూమి మొత్తం చరిత్రను <b>24 గంటల్లో</b>, లేదా {L} m తాడులో సరిపెట్టండి, విషయాలు నిజంగా ఎంత క్రితం జరిగాయో చూడటానికి.","sw.clk":"చరిత్రలో భాగం: {a} ÷ 4,500 = {sh}. 24 గంటల గడియారంపై అది <b>{c}</b>.","sw.clk.s":"చరిత్రలో భాగం: {a} ÷ 4,500 = {sh}. 24 గంటల గడియారంపై అది <b>{c}</b>, అర్ధరాత్రికి కేవలం {s} సెకన్ల ముందు.","sw.clk.s1":"చరిత్రలో భాగం: {a} ÷ 4,500 = {sh}. 24 గంటల గడియారంపై అది <b>{c}</b>, అర్ధరాత్రికి కేవలం {s} సెకను ముందు.","sw.rope":"తాడుపై ఇది \"ఈ రోజు\" చివర నుండి <b>{d}</b> దూరంలో ఉంది.","sw.long":"దాదాపు చరిత్ర అంతా దీనికి చాలా ముందే జరిగింది.","sw.o2":"ఆ కాలంలో గాలిలో సుమారు <b>{o} %</b> ఆక్సిజన్ ఉండేది (ఈ రోజు: 21 %).","sw.k40":"రాళ్ళ వయసు కనుక్కోవచ్చు: రేడియోధార్మిక పొటాషియం నెమ్మదిగా ఆర్గాన్‌గా మారుతుంది. {a} మిలియన్ సంవత్సరాల తర్వాత దానిలో సుమారు <b>{k} %</b> మిగులుతుంది.","sw.try.h":"ప్రయత్నించండి: సమయాన్ని 65 మిలియన్ సంవత్సరాలకు (డైనోసార్లు అంతరించాయి) పెట్టి, గడియారంపై ఎర్ర సమయం వెనక్కి వెళ్ళడం చూడండి.","sw.try":"ప్రయత్నించండి: సమయాన్ని 2 మిలియన్ సంవత్సరాలకు (తొలి మానవులు) పెట్టి, గడియారంపై ఎర్ర సమయం అర్ధరాత్రికి ఎంత దగ్గరవుతుందో చూడండి.",
  "name":"జీవోత్పత్తి, పరిణామం",
  "fsub":"భూమి 4500 మిలియన్ సంవత్సరాలను ఒక రోజులో లేదా ఒక తాడులో: T మిలియన్ సంవత్సరాల క్రితం గడియారంలో 24 గం × (1 − T ÷ 4500) వద్ద, తాడు ఈనాటి చివర నుంచి L × T ÷ 4500 వద్ద ఉంటుంది","idea":"జీవం సుమారు 4000 మిలియన్ సంవత్సరాల క్రితం నిర్జీవ అణువుల నుంచి మొదలైంది (రసాయన పరిణామం), అప్పటి నుంచి ప్రకృతి వరణంతో మారుతూ వస్తోంది. సంఘటనలను 24 గంటల గడియారంపై ఉంచండి: దాదాపు అన్నీ చివరి కొన్ని గంటల్లోనే జరిగాయి, మనిషి చివరి నిమిషంలో కనిపిస్తాడు.",
  "p.a":"ఎంత క్రితం T (మిలియన్ సంవత్సరాలు)","p.L":"తాడు పొడవు L",
  "ex.miller":"⚡ మిల్లర్ ప్రయోగం (పాఠశాల ప్రయోగశాల)","ex.pasteur":"🍲 పాశ్చర్ హంస మెడ ఫ్లాస్క్",
  "ex.marsup":"🦘 అనుకూల వికిరణం: శిశుకోశ క్షీరదాలు","ex.human":"🦴 మానవ పరిణామం (మ్యూజియం)",
  "ex.day":"🕛 ఒక రోజులో భూమి చరిత్ర","c.set.miller":"పాఠశాల ప్రయోగశాల: ఫ్లాస్క్‌లో తొలి భూమి",
  "c.set.pasteur":"వంటగది విజ్ఞానం: మరిగించిన రసం","c.set.marsup":"ఆస్ట్రేలియా: ఒక పూర్వీకుడు, అనేక రూపాలు",
  "c.set.human":"మ్యూజియం: పుర్రెలు, మెదడు పరిమాణం","c.set.day":"ఆట మైదానం: 24 గంటల గడియారం",
  "v.yrs":"సంవత్సరాల క్రితం","v.f":"భూమి చరిత్రలో భాగం",
  "v.clk":"24 గంటల గడియారంపై సమయం","v.d":"ఈ రోజు నుంచి తాడుపై దూరం",
  "v.ev":"దగ్గరి పాఠ్యపుస్తక సంఘటన","ev.earth":"భూమి ఏర్పడింది",
  "ev.life":"మొదటి జీవం","ev.cell":"మొదటి కణ రూపాలు",
  "ev.inv":"అకశేరుకాలు","ev.fish":"దవడలు లేని చేపలు",
  "ev.dino":"డైనోసార్లు అంతరించాయి","ev.dryo":"డ్రయోపిథికస్, రామాపిథికస్",
  "ev.habi":"హోమో హాబిలిస్","ev.erec":"హోమో ఎరెక్టస్",
  "ev.nean":"నియాండర్తల్ మానవుడు","ev.agri":"వ్యవసాయం మొదలు",
  "t1":"T = {a} మిలియన్ సంవత్సరాల క్రితం ({e}). భూమి చరిత్ర 24 గంటల గడియారంపై అది {clk}; {L} మీటర్ల తాడుపై ఈనాటి చివర నుంచి {d} మీటర్లు.","t2":"జీవోత్పత్తి సిద్ధాంతాలు: ప్రత్యేక సృష్టి (అన్ని రూపాలు ఉన్నట్టే సృష్టించబడ్డాయి; తిరస్కృతం), స్వయంజననం (కుళ్లే పదార్థం నుంచి జీవం; లూయీ పాశ్చర్ హంస మెడ ఫ్లాస్క్‌లు జీవం ముందున్న జీవం నుంచే వస్తుందని చూపాయి), పాన్‌స్పెర్మియా (అంతరిక్షం నుంచి సిద్ధబీజాలు), ఒపారిన్, హాల్డేన్ రసాయన పరిణామం: వేడి తొలి భూమిపై నిర్జీవ కర్బన అణువుల (ఆర్‌ఎన్‌ఏ, ప్రోటీన్) నుంచి మొదటి జీవం ఏర్పడింది.",
  "t3.miller":"1953లో ఎస్. ఎల్. మిల్లర్ మూసిన ఫ్లాస్క్‌లో 800 °C వద్ద CH₄, H₂, NH₃, నీటి ఆవిరిలో విద్యుత్ ఉత్సర్గం చేసి అమైనో ఆమ్లాలు పొందారు. తర్వాత ఇతరులు చక్కెరలు, నత్రజని క్షారాలు, వర్ణకాలు, కొవ్వులు పొందారు: రసాయన పరిణామం సాధ్యమని ఆధారం.","t3.pasteur":"పాశ్చర్ ఫ్లాస్క్‌లలో రసం మరిగించారు. హంస ఆకారపు మెడలో దుమ్ము, సూక్ష్మజీవులు వంపులో చిక్కుకుని రసం స్వచ్ఛంగా ఉంది; మెడ విరగ్గొట్టగానే సూక్ష్మజీవులు పెరిగాయి. ఈ రోజు నిర్జీవ పదార్థం నుంచి జీవం పుట్టదు.",
  "t3.marsup":"అనుకూల వికిరణం: ఆస్ట్రేలియా శిశుకోశ క్షీరదాలు ఒకే పూర్వీక వంశం నుంచి అనేక రూపాలుగా పరిణామం చెందాయి, ప్రతిదీ ఒక ఆవాసానికి సరిపోయేలా. జరాయు క్షీరదాలు కూడా అలాగే విస్తరించాయి; కొన్ని జంటలు ఒకేలా ఉంటాయి, టాస్మేనియన్ తోడేలు, తోడేలు లాగా: అభిసారి పరిణామం. డార్విన్ ఫించ్‌లు మరో ఉదాహరణ.","t3.human":"మానవ వంశంలో మెదడు పరిమాణం పెరిగింది: హోమో హాబిలిస్ సుమారు 650–800 ఘ.సెం.మీ, హోమో ఎరెక్టస్ సుమారు 900 ఘ.సెం.మీ, నియాండర్తల్ మానవుడు సుమారు 1400 ఘ.సెం.మీ. అడగండి: మెదడు పరిమాణం ఒక ఆధారం మాత్రమే ఎందుకు, శాస్త్రవేత్తలు పళ్లు, పనిముట్లు, శిలాజాలు కూడా ఎందుకు చూస్తారు?",
  "t3.day":"4500 మిలియన్ సంవత్సరాలను ఒక రోజులో కుదించండి: మొదటి జీవం 03:00 కి ముందు, కణ జీవం సుమారు 13:00, అకశేరుకాలు 21:00 తర్వాత, డైనోసార్లు సుమారు 23:39 కి అంతరిస్తాయి, మనిషి అర్ధరాత్రికి ముందు చివరి నిమిషంలో.","t4":"హార్డీ-వైన్‌బర్గ్‌తో సంబంధం: పరిణామం అంటే తరాలలో యుగ్మ వికల్ప పౌనఃపున్యాల మార్పు. జన్యు ప్రవాహం, విచలనం, ఉత్పరివర్తనం, పునఃసంయోజనం, వరణం లేని పెద్ద యాదృచ్ఛిక సంగమ జనాభాలో p² + 2pq + q² = 1 స్థిరంగా ఉంటుంది; p లేదా q లో కొలిచిన మార్పు పరిణామం జరుగుతోందని చూపుతుంది.",
  "t5":"పరిణామానికి ఆధారాలు: రాతి పొరల్లో శిలాజాలు, సమజాత, సమవృత్తి అవయవాలు, పిండోత్పత్తి శాస్త్రం, అణు సారూప్యత; పారిశ్రామిక మెలనిజంలో, యాంటీబయోటిక్‌లు, పురుగుమందులకు నిరోధకతలో ఈ రోజు కూడా ప్రకృతి వరణం కనిపిస్తుంది. అనుకూల వికిరణం, అభిసారి పరిణామం ఒక వంశం అనేక రూపాలుగా ఎలా విస్తరిస్తుందో చూపుతాయి.","t6":"మానవ పరిణామం: సుమారు 15 మిలియన్ సంవత్సరాల క్రితం డ్రయోపిథికస్, రామాపిథికస్ వెంట్రుకలతో ఉండి గొరిల్లాల్లా నడిచేవి; 3–4 మిలియన్ సంవత్సరాల క్రితం తూర్పు ఆఫ్రికాలో మనిషిలాంటి ప్రైమేట్లు నిటారుగా నడిచాయి; తర్వాత ఆస్ట్రలోపిథికస్, హోమో హాబిలిస్ (మాంసం తినలేదు), హోమో ఎరెక్టస్ (బహుశా మాంసం తిన్నారు), నియాండర్తల్ మానవుడు (మృతులను పాతిపెట్టారు, 1,00,000–40,000 సంవత్సరాల క్రితం), హోమో సేపియన్స్ వచ్చారు; గుహ చిత్రాలు సుమారు 18,000 సంవత్సరాల క్రితం, వ్యవసాయం సుమారు 10,000 సంవత్సరాల క్రితం.",
  "c.gas":"CH₄ + NH₃ + H₂ + నీటి ఆవిరి","c.spark":"విద్యుత్ స్ఫులింగం",
  "c.boil":"మరిగే నీరు","c.cond":"సాంద్రకం",
  "c.amino":"అమైనో ఆమ్లాలు","c.mil":"మిల్లర్, 1953: 800 °C, ఒక వారం",
  "c.swan":"హంస మెడ: స్వచ్ఛంగా ఉంటుంది","c.brok":"మెడ విరిగింది: సూక్ష్మజీవులు పెరిగాయి",
  "c.dust":"గాలిలో దుమ్ము, సూక్ష్మజీవులు","c.past":"జీవం ముందున్న జీవం నుంచే",
  "c.anc":"పూర్వీక శిశుకోశి","mp.kang":"కంగారూ",
  "mp.koala":"కోఆలా","mp.twolf":"టాస్మేనియన్ తోడేలు",
  "mp.glid":"షుగర్ గ్లైడర్","mp.mole":"శిశుకోశ పుట్టెలుక",
  "mp.womb":"వోంబాట్","c.conv":"టాస్మేనియన్ తోడేలు ≈ తోడేలు: అభిసారి పరిణామం",
  "hn.dryo":"డ్రయోపిథికస్","hn.aust":"ఆస్ట్రలోపిథికస్",
  "hn.habi":"హోమో హాబిలిస్","hn.erec":"హోమో ఎరెక్టస్",
  "hn.nean":"నియాండర్తల్","hn.sap":"హోమో సేపియన్స్",
  "c.cc":"కపాల సామర్థ్యం (మెదడు పరిమాణం)","c.hnote":"మ్యూజియంలో పుర్రెల పోలిక; వయసు మిలియన్ సంవత్సరాలలో",
  "c.daynote":"ముల్లు రోజు గడియారంపై T సమయాన్ని చూపుతుంది","c.T":"T = {a} My క్రితం",
  "c.clk":"24 గంటల గడియారం: {clk}","c.rope":"తాడు {L} m: ఈ రోజు నుంచి {d} m",
  "c.tl":"ఎంత క్రితం (మిలియన్ సంవత్సరాలు)","q1":"బోర్డుపై: T = {a} మిలియన్ సంవత్సరాల క్రితం. భూమి చరిత్ర (4500 మిలియన్ సంవత్సరాలు) 24 గంటల గడియారంపై, {L} మీటర్ల తాడుపై ఇది ఎక్కడ?",
  "a1":"{clk}; ఈనాటి చివర నుంచి {d} m","q2":"{e} సుమారు {a} మిలియన్ సంవత్సరాల క్రితం జరిగింది. భూమి చరిత్ర 24 గంటల గడియారంపై అది ఎన్ని గంటలు?",
  "a2":"సుమారు {clk}","q3":"ఒక తరగతి భూమి చరిత్రను {L} మీటర్ల తాడుపై పరుస్తుంది. {e} ({a} మిలియన్ సంవత్సరాల క్రితం) గుర్తు ఈనాటి చివర నుంచి ఎంత దూరం?",
  "a3":"సుమారు {d} సెం.మీ","q4":"హోమో హాబిలిస్ మెదడు సుమారు {b} ఘ.సెం.మీ, {n} మెదడు సుమారు {c} ఘ.సెం.మీ. తేడా, ఎన్ని రెట్లు పెద్దది కనుగొనండి.",
  "a4":"{x} ఘ.సెం.మీ ఎక్కువ, సుమారు {r} రెట్లు","q5":"ఒక జనాభాలో కొన్ని తరాల్లో q (యుగ్మ వికల్పం a) {qa} నుంచి {qb} కి మారుతుంది. ప్రతిసారీ p, aa వాటా కనుగొనండి. జనాభా పరిణామం చెందుతోందా?",
  "s5.y":"యుగ్మ వికల్ప పౌనఃపున్యాలు మారాయి.","s5.n":"యుగ్మ వికల్ప పౌనఃపున్యాలు మారలేదు.",
  "a5.y":"అవును: పౌనఃపున్యాలు మారాయి, కాబట్టి పరిణామం జరుగుతోంది","a5.n":"లేదు: ఈ జన్యువుకు హార్డీ-వైన్‌బర్గ్ సమతాస్థితిలో ఉంది",
  "q6":"జీవోత్పత్తి గురించి ఇది ఏ భావన? {s}","s6a":"అడగండి: జీవం సృష్టించబడిందనా, ఈ రోజు నిర్జీవ పదార్థం నుంచి వస్తుందనా, అంతరిక్షం నుంచి వచ్చిందనా, లేక రసాయన పరిణామంతో ఏర్పడిందనా?",
  "th.0":"జీవం కుళ్లుతున్న, తేమ పదార్థం నుంచి వచ్చింది, గడ్డి, బురద లాంటివి.","th.1":"జీవ ప్రమాణాలు (సిద్ధబీజాలు) ఇతర గ్రహాల నుంచి భూమికి వచ్చాయి.",
  "th.2":"అన్ని జీవ రూపాలు ఒకేసారి ఉన్నట్టే సృష్టించబడ్డాయి, ఎప్పుడూ మారలేదు.","th.3":"తొలి భూమిపై ఏర్పడిన ఆర్‌ఎన్‌ఏ, ప్రోటీన్ వంటి నిర్జీవ కర్బన అణువుల నుంచి మొదటి జీవం ఏర్పడింది.",
  "th.4":"CH₄, H₂, NH₃, నీటి ఆవిరి ఉన్న ఫ్లాస్క్‌లో విద్యుత్ ఉత్సర్గం అమైనో ఆమ్లాలను తయారుచేసింది.","ts.0":"పాశ్చర్ హంస మెడ ఫ్లాస్క్‌లు దీన్ని ఖండించాయి.",
  "ts.1":"అంతరిక్షం నుంచి వచ్చిన జీవం.","ts.2":"కాలంతో మార్పు లేదు: పరిణామ ఆధారాలు దీన్ని తిరస్కరించాయి.",
  "ts.3":"రసాయనాల నుంచి జీవం అనే ఒపారిన్, హాల్డేన్ భావన.","ts.4":"రసాయన పరిణామాన్ని సమర్థించే ప్రయోగం.",
  "tn.0":"స్వయంజననం","tn.1":"పాన్‌స్పెర్మియా",
  "tn.2":"ప్రత్యేక సృష్టి","tn.3":"రసాయన పరిణామం (ఒపారిన్-హాల్డేన్)",
  "tn.4":"మిల్లర్ ప్రయోగం",
  "ex.oxygen":"🫧 మహా ఆక్సీకరణ ఘటన: గాలిలోకి ఆక్సిజన్",
  "ex.rocks":"☄️ చంద్ర శిలలు, ఉల్కలు: తొలి భూమి వయసు",
  "c.set.oxygen":"జీవం గాలిని మార్చింది: కాలక్రమంలో ఆక్సిజన్",
  "c.set.rocks":"అత్యంత పురాతన శిలలు: భూమి వయసు ఎలా తెలుసు",
  "ev.oxy":"మహా ఆక్సీకరణ ఘటన",
  "v.o2":"T వద్ద గాలిలో ఆక్సిజన్ (సుమారు)",
  "v.k40":"T వద్ద ఏర్పడిన శిలలో మిగిలిన పొటాషియం-40",
  "t3.oxygen":"సుమారు 2400 మిలియన్ సంవత్సరాల క్రితం సయనోబాక్టీరియా (నీలి-ఆకుపచ్చ బాక్టీరియా) కిరణజన్య సంయోగక్రియతో చాలాకాలం ఆక్సిజన్ తయారుచేయడంతో అది గాలిలో పేరుకుంది: మహా ఆక్సీకరణ ఘటన. సాక్ష్యం: పట్టీల ఇనుప శిలలు (సముద్రాల్లో కరిగిన ఇనుము తుప్పుగా అడుగుకు చేరింది) ఏర్పడటం ఆగుతుంది, నేలపై ఎర్రని పొరలు కనిపిస్తాయి. జీవం, భూమి ఒకదాన్నొకటి మార్చాయి: ఆక్సిజన్ వల్ల ఓజోన్ పొర ఏర్పడి సుమారు 470 మిలియన్ సంవత్సరాల క్రితం మొక్కలు నేలపైకి వచ్చాయి; వాటి వేర్లు, అవశేషాలు విరిగిన శిలను మట్టిగా మార్చాయి, మొక్కలు ఇంకా ఆక్సిజన్ కలిపాయి.",
  "t3.rocks":"ఫలకాల కదలిక, క్రమక్షయం భూ ఉపరితలాన్ని నిరంతరం మారుస్తాయి, కాబట్టి దాని అత్యంత పురాతన శిలలు (సుమారు 4000 మిలియన్ సంవత్సరాలు, కెనడాలోని అకాస్టా నైస్) భూమి కంటే చిన్నవి. ఉల్కలు, చంద్ర శిలలు ఏర్పడినప్పటి నుండి దాదాపు మారలేదు: రేడియోమితి కాలనిర్ణయం అత్యంత పురాతన ఉల్కా కణాలకు సుమారు 4567 మిలియన్ సంవత్సరాలు, అపోలో తెచ్చిన చంద్ర శిలలకు సుమారు 4460 మిలియన్ సంవత్సరాల వరకు ఇస్తుంది. ఆస్ట్రేలియాలోని సూక్ష్మ జిర్కాన్ స్ఫటికాలతో (4400 మిలియన్ సంవత్సరాలు) కలిసి ఇవి భూమి, సౌరకుటుంబ వయసును సుమారు 4500–4600 మిలియన్ సంవత్సరాలుగా నిర్ణయిస్తాయి.",
  "c.myax":"మిలియన్ సంవత్సరాల క్రితం",
  "c.goe":"మహా ఆక్సీకరణ ఘటన",
  "c.bif":"పట్టీల ఇనుప శిల",
  "c.stro":"స్ట్రోమాటోలైట్లు (సయనోబాక్టీరియా)",
  "c.land":"నేలపై మొక్కలు: మట్టి ఏర్పడుతుంది",
  "c.o2ax":"గాలిలో ఆక్సిజన్ (ఘనపరిమాణ %)",
  "c.o2note":"శిలలు, శిలాజాల నుండి సుమారు అంచనా; నేడు 21 %",
  "c.rkh":"అత్యంత పురాతన నమూనాల రేడియోమితి వయసులు (మిలియన్ సంవత్సరాలు)",
  "rk.met":"ఉల్కా కణాలు",
  "rk.moon":"చంద్ర శిలలు (అపోలో)",
  "rk.zir":"జిర్కాన్, ఆస్ట్రేలియా",
  "rk.aca":"అకాస్టా నైస్, కెనడా",
  "rk.sing":"సింఘ్‌భూమ్ శిలలు, భారత్",
  "c.k40":"{a} మిలియన్ సంవత్సరాల క్రితం ఏర్పడిన శిల: పొటాషియం-40 పరమాణువులు (అర్ధ జీవితకాలం 1250 మిలియన్ సంవత్సరాలు)",
  "c.parent":"మిగిలిన పొటాషియం-40: {n}",
  "c.daughter":"ఆర్గాన్, కాల్షియంగా మారినవి: {n}",
  "c.rknote":"భూమి తన పటలాన్ని పునర్వినియోగిస్తుంది; ఉల్కలు, చంద్రుడు అత్యంత పాత రికార్డును దాచుకుంటాయి",
  "q7":"ఒక ఖనిజంలో మొదటి పొటాషియం-40 లో {f} % మిగిలి ఉంది. పొటాషియం-40 అర్ధ జీవితకాలం 1250 మిలియన్ సంవత్సరాలు. ఖనిజం వయసు ఎంత?",
  "s7":"{f} % = (1/2)ⁿ, n = {n} అర్ధ జీవితకాలాలు"
 },
 ta:{
   "sw.lt.pc":"0.001 % என்பதைவிடக் குறைவு","sw.lt.mm":"1 mm என்பதைவிடக் குறைவு","sw.q.miller":"அறிவியலாளர்கள் ஒரு குடுவையில் தொடக்கக்காலப் புவியின் மாதிரியை உருவாக்கி, உயிரின் அடிப்படைக் கூறுகளைப் பெற்றனர்.","sw.q.pasteur":"உயிரினங்கள் மற்ற உயிரினங்களிலிருந்து மட்டுமே வருகின்றன என்று பாஸ்டர் காட்டினார்.","sw.q.marsup":"ஆஸ்திரேலியாவில் ஒரு தொடக்கக்காலப் பை விலங்கு கோலா, கங்காரு போன்ற பல வகைகளாகப் பரவியது.","sw.q.human":"நம் மனித குடும்ப மரம் பல லட்சம் ஆண்டுகளில் வளர்ந்தது.","sw.q.day":"புவியின் வயது சுமார் 4,500 மில்லியன் ஆண்டுகள். கற்பனை செய்ய அது மிக நீளம், எனவே அதை ஒரு நாளுக்குள் சுருக்குகிறோம்.","sw.q.oxygen":"சிறிய பச்சை பாக்டீரியாக்கள் மெல்லக் காற்றை ஆக்சிஜனால் நிரப்பின.","sw.q.rocks":"புவி, நிலா, விண்கற்களிலிருந்து வந்த மிகப் பழைய பாறைகள் புவியின் வயதைச் சொல்கின்றன.","sw.look":"{a} மில்லியன் ஆண்டுகளுக்கு முந்தைய காலத்தைப் பார்க்கிறோம் (அருகிலுள்ள பெரிய நிகழ்வு: {ev}).","sw.idea":"யோசனை: புவியின் முழு வரலாற்றையும் <b>24 மணி நேரத்தில்</b>, அல்லது {L} m கயிற்றில் அடக்குங்கள்; அப்போது நிகழ்வுகள் உண்மையில் எவ்வளவு காலம் முன் நடந்தன என்று தெரியும்.","sw.clk":"வரலாற்றின் பங்கு: {a} ÷ 4,500 = {sh}. 24 மணி நேரக் கடிகாரத்தில் அது <b>{c}</b>.","sw.clk.s":"வரலாற்றின் பங்கு: {a} ÷ 4,500 = {sh}. 24 மணி நேரக் கடிகாரத்தில் அது <b>{c}</b>, நள்ளிரவுக்கு வெறும் {s} வினாடிகள் முன்பு.","sw.clk.s1":"வரலாற்றின் பங்கு: {a} ÷ 4,500 = {sh}. 24 மணி நேரக் கடிகாரத்தில் அது <b>{c}</b>, நள்ளிரவுக்கு வெறும் {s} வினாடி முன்பு.","sw.rope":"கயிற்றில் இது \"இன்று\" முனையிலிருந்து <b>{d}</b> தொலைவில் உள்ளது.","sw.long":"ஏறக்குறைய முழு வரலாறும் இதற்கு வெகு முன்பே நடந்தது.","sw.o2":"அப்போது காற்றில் சுமார் <b>{o} %</b> ஆக்சிஜன் இருந்தது (இன்று: 21 %).","sw.k40":"பாறைகளின் வயதைக் கணிக்கலாம்: கதிரியக்கப் பொட்டாசியம் மெல்ல ஆர்கானாக மாறுகிறது. {a} மில்லியன் ஆண்டுகளுக்குப் பின் அதில் சுமார் <b>{k} %</b> மீதமிருக்கும்.","sw.try.h":"செய்து பாருங்கள்: நேரத்தை 65 மில்லியன் ஆண்டுகள் (டைனோசர்கள் மறைவு) என அமைத்து, கடிகாரத்தில் சிவப்பு நேரம் பின்னோக்கி நகர்வதைப் பாருங்கள்.","sw.try":"செய்து பாருங்கள்: நேரத்தை 2 மில்லியன் ஆண்டுகள் (தொடக்கக்கால மனிதர்கள்) என அமைத்து, கடிகாரத்தில் சிவப்பு நேரம் நள்ளிரவுக்கு எவ்வளவு அருகில் வருகிறது என்று பாருங்கள்.",
  "name":"உயிரின் தோற்றமும் பரிணாமமும்",
  "fsub":"புவியின் 4500 மில்லியன் ஆண்டுகள் ஒரு நாளில் அல்லது ஒரு கயிற்றில்: T மில்லியன் ஆண்டுகளுக்கு முன் கடிகாரத்தில் 24 மணி × (1 − T ÷ 4500) இலும், கயிற்றின் இன்றைய முனையிலிருந்து L × T ÷ 4500 இலும் வருகிறது","idea":"உயிர் சுமார் 4000 மில்லியன் ஆண்டுகளுக்கு முன் உயிரற்ற மூலக்கூறுகளிலிருந்து தொடங்கியது (வேதிப் பரிணாமம்); அன்றிலிருந்து இயற்கைத் தேர்வால் மாறி வருகிறது. நிகழ்வுகளை 24 மணி நேரக் கடிகாரத்தில் வையுங்கள்: கிட்டத்தட்ட எல்லாமே கடைசி சில மணி நேரங்களில் நடந்தன; மனிதன் கடைசி நிமிடத்தில் தோன்றுகிறான்.",
  "p.a":"எவ்வளவு காலம் முன் T (மில்லியன் ஆண்டுகள்)","p.L":"கயிற்றின் நீளம் L",
  "ex.miller":"⚡ மில்லர் சோதனை (பள்ளி ஆய்வகம்)","ex.pasteur":"🍲 பாஸ்டரின் அன்னக்கழுத்துக் குடுவை",
  "ex.marsup":"🦘 தகவமைப்புப் பரவல்: பை பாலூட்டிகள்","ex.human":"🦴 மனிதப் பரிணாமம் (அருங்காட்சியகம்)",
  "ex.day":"🕛 ஒரே நாளில் புவியின் வரலாறு","c.set.miller":"பள்ளி ஆய்வகம்: குடுவையில் தொடக்க கால புவி",
  "c.set.pasteur":"சமையலறை அறிவியல்: கொதிக்க வைத்த சாறு","c.set.marsup":"ஆஸ்திரேலியா: ஒரு மூதாதை, பல வடிவங்கள்",
  "c.set.human":"அருங்காட்சியகம்: மண்டையோடுகளும் மூளை அளவும்","c.set.day":"விளையாட்டுத் திடல்: 24 மணி நேரக் கடிகாரம்",
  "v.yrs":"ஆண்டுகளுக்கு முன்","v.f":"புவி வரலாற்றின் பங்கு",
  "v.clk":"24 மணி நேரக் கடிகார நேரம்","v.d":"இன்றிலிருந்து கயிற்றில் தொலைவு",
  "v.ev":"அருகிலுள்ள பாடநூல் நிகழ்வு","ev.earth":"புவி உருவானது",
  "ev.life":"முதல் உயிர்","ev.cell":"முதல் செல் வடிவங்கள்",
  "ev.inv":"முதுகெலும்பிலிகள்","ev.fish":"தாடையற்ற மீன்கள்",
  "ev.dino":"டைனோசர்கள் மறைவு","ev.dryo":"டிரையோபித்தேகஸ், ராமாபித்தேகஸ்",
  "ev.habi":"ஹோமோ ஹாபிலிஸ்","ev.erec":"ஹோமோ எரக்டஸ்",
  "ev.nean":"நியாண்டர்தால் மனிதன்","ev.agri":"வேளாண்மை தொடக்கம்",
  "t1":"T = {a} மில்லியன் ஆண்டுகளுக்கு முன் ({e}). புவி வரலாற்றின் 24 மணி நேரக் கடிகாரத்தில் அது {clk}; {L} மீட்டர் கயிற்றில் இன்றைய முனையிலிருந்து {d} மீட்டர்.","t2":"உயிர்த் தோற்றக் கொள்கைகள்: சிறப்புப் படைப்பு (எல்லா வடிவங்களும் இருப்பது போலவே படைக்கப்பட்டன; நிராகரிக்கப்பட்டது), தன்னிச்சைத் தோற்றம் (அழுகும் பொருளிலிருந்து உயிர்; லூயி பாஸ்டரின் அன்னக்கழுத்துக் குடுவைகள் உயிர் முன்பிருந்த உயிரிலிருந்தே வரும் எனக் காட்டின), பான்ஸ்பெர்மியா (விண்வெளியிலிருந்து வித்துகள்), ஒப்பாரின், ஹால்டேனின் வேதிப் பரிணாமம்: வெப்பமான தொடக்க கால புவியில் உயிரற்ற கரிம மூலக்கூறுகளிலிருந்து (ஆர்என்ஏ, புரதம்) முதல் உயிர் உருவானது.",
  "t3.miller":"1953-இல் எஸ். எல். மில்லர் மூடிய குடுவையில் 800 °C இல் CH₄, H₂, NH₃, நீராவி ஆகியவற்றில் மின்னிறக்கம் செய்து அமினோ அமிலங்களைக் கண்டார். பின்னர் மற்றவர்கள் சர்க்கரைகள், நைட்ரஜன் காரங்கள், நிறமிகள், கொழுப்புகளைக் கண்டனர்: வேதிப் பரிணாமம் சாத்தியம் என்பதற்கான சான்று.","t3.pasteur":"பாஸ்டர் குடுவைகளில் சாறைக் கொதிக்க வைத்தார். அன்னம் போன்ற கழுத்தில் தூசும் நுண்ணுயிரிகளும் வளைவில் சிக்கிச் சாறு தெளிவாக இருந்தது; கழுத்தை உடைத்ததும் நுண்ணுயிரிகள் வளர்ந்தன. இன்று உயிரற்ற பொருளிலிருந்து உயிர் தோன்றுவதில்லை.",
  "t3.marsup":"தகவமைப்புப் பரவல்: ஆஸ்திரேலியப் பை பாலூட்டிகள் ஒரே மூதாதை வழியிலிருந்து பல வடிவங்களாகப் பரிணமித்தன, ஒவ்வொன்றும் ஒரு வாழிடத்துக்கு ஏற்ப. நஞ்சுக்கொடிப் பாலூட்டிகளும் அவ்வாறே பரவின; டாஸ்மேனிய ஓநாய், ஓநாய் போன்ற சில இணைகள் ஒத்துத் தோன்றுகின்றன: குவிப் பரிணாமம். டார்வின் குருவிகள் மற்றொரு எடுத்துக்காட்டு.","t3.human":"மனித வழியில் மூளையின் அளவு பெருகியது: ஹோமோ ஹாபிலிஸ் சுமார் 650–800 க.செ.மீ, ஹோமோ எரக்டஸ் சுமார் 900 க.செ.மீ, நியாண்டர்தால் மனிதன் சுமார் 1400 க.செ.மீ. கேளுங்கள்: மூளை அளவு ஏன் ஒரு குறிப்பு மட்டுமே, அறிவியலாளர்கள் ஏன் பற்கள், கருவிகள், புதைபடிவங்களையும் ஆராய்கின்றனர்?",
  "t3.day":"4500 மில்லியன் ஆண்டுகளை ஒரு நாளில் சுருக்குங்கள்: முதல் உயிர் 03:00-க்கு முன், செல் உயிர் சுமார் 13:00, முதுகெலும்பிலிகள் 21:00-க்குப் பின், டைனோசர்கள் சுமார் 23:39-இல் மறைகின்றன, மனிதன் நள்ளிரவுக்கு முந்தைய கடைசி நிமிடத்தில்.","t4":"ஹார்டி-வீன்பெர்க்குடன் தொடர்பு: பரிணாமம் என்பது தலைமுறைகளில் அல்லீல் நிகழ்வெண்கள் மாறுவது. மரபணு ஓட்டம், நகர்வு, சடுதிமாற்றம், மறுசேர்க்கை, தேர்வு இல்லாத பெரிய தற்செயல் இனக்கலப்பு இனத்தொகையில் p² + 2pq + q² = 1 மாறாது; p அல்லது q இல் அளந்த மாற்றம் பரிணாமம் நடக்கிறது எனக் காட்டுகிறது.",
  "t5":"பரிணாமத்தின் சான்றுகள்: பாறை அடுக்குகளில் புதைபடிவங்கள், அமைப்பொத்த, செயலொத்த உறுப்புகள், கருவியல், மூலக்கூறு ஒற்றுமை; தொழிற்சாலை மெலனிசத்திலும் நுண்ணுயிர் எதிர்ப்பிகள், பூச்சிக்கொல்லிகளுக்கான எதிர்ப்புத்திறனிலும் இன்றும் இயற்கைத் தேர்வு தெரிகிறது. தகவமைப்புப் பரவலும் குவிப் பரிணாமமும் ஒரு வழி பல வடிவங்களாகப் பரவுவதைக் காட்டுகின்றன.","t6":"மனிதப் பரிணாமம்: சுமார் 15 மில்லியன் ஆண்டுகளுக்கு முன் டிரையோபித்தேகஸ், ராமாபித்தேகஸ் முடியுடன் கொரில்லாக்களைப் போல நடந்தன; சுமார் 3–4 மில்லியன் ஆண்டுகளுக்கு முன் கிழக்கு ஆப்பிரிக்காவில் மனிதனைப் போன்ற முதனிகள் நிமிர்ந்து நடந்தன; பின்னர் ஆஸ்ட்ரலோபித்தேகஸ், ஹோமோ ஹாபிலிஸ் (இறைச்சி உண்ணவில்லை), ஹோமோ எரக்டஸ் (இறைச்சி உண்டிருக்கலாம்), நியாண்டர்தால் மனிதன் (இறந்தோரைப் புதைத்தனர், 1,00,000–40,000 ஆண்டுகளுக்கு முன்), ஹோமோ சேப்பியன்ஸ் வந்தனர்; குகை ஓவியங்கள் சுமார் 18,000 ஆண்டுகளுக்கு முன், வேளாண்மை சுமார் 10,000 ஆண்டுகளுக்கு முன்.",
  "c.gas":"CH₄ + NH₃ + H₂ + நீராவி","c.spark":"மின்பொறி",
  "c.boil":"கொதிக்கும் நீர்","c.cond":"குளிர்விப்பான்",
  "c.amino":"அமினோ அமிலங்கள்","c.mil":"மில்லர், 1953: 800 °C, ஒரு வாரம்",
  "c.swan":"அன்னக்கழுத்து: தெளிவாக உள்ளது","c.brok":"கழுத்து உடைந்தது: நுண்ணுயிர்கள் வளர்கின்றன",
  "c.dust":"காற்றில் தூசும் நுண்ணுயிர்களும்","c.past":"உயிர் முன்பிருந்த உயிரிலிருந்தே",
  "c.anc":"மூதாதைப் பை பாலூட்டி","mp.kang":"கங்காரு",
  "mp.koala":"கோலா","mp.twolf":"டாஸ்மேனிய ஓநாய்",
  "mp.glid":"சுகர் கிளைடர்","mp.mole":"பை மூஞ்சூறு",
  "mp.womb":"வோம்பாட்","c.conv":"டாஸ்மேனிய ஓநாய் ≈ ஓநாய்: குவிப் பரிணாமம்",
  "hn.dryo":"டிரையோபித்தேகஸ்","hn.aust":"ஆஸ்ட்ரலோபித்தேகஸ்",
  "hn.habi":"ஹோமோ ஹாபிலிஸ்","hn.erec":"ஹோமோ எரக்டஸ்",
  "hn.nean":"நியாண்டர்தால்","hn.sap":"ஹோமோ சேப்பியன்ஸ்",
  "c.cc":"மண்டையோட்டுக் கொள்ளளவு (மூளை அளவு)","c.hnote":"அருங்காட்சியகத்தில் மண்டையோடுகள் ஒப்பீடு; வயது மில்லியன் ஆண்டுகளில்",
  "c.daynote":"முள் நாள் கடிகாரத்தில் T இன் நேரத்தைக் காட்டுகிறது","c.T":"T = {a} My முன்",
  "c.clk":"24 மணி நேரக் கடிகாரம்: {clk}","c.rope":"கயிறு {L} m: இன்றிலிருந்து {d} m",
  "c.tl":"எவ்வளவு காலம் முன் (மில்லியன் ஆண்டுகள்)","q1":"பலகையில்: T = {a} மில்லியன் ஆண்டுகளுக்கு முன். புவி வரலாற்றின் (4500 மில்லியன் ஆண்டுகள்) 24 மணி நேரக் கடிகாரத்திலும் {L} மீட்டர் கயிற்றிலும் இது எங்கே?",
  "a1":"{clk}; இன்றைய முனையிலிருந்து {d} m","q2":"{e} சுமார் {a} மில்லியன் ஆண்டுகளுக்கு முன் நடந்தது. புவி வரலாற்றின் 24 மணி நேரக் கடிகாரத்தில் அது என்ன நேரம்?",
  "a2":"சுமார் {clk}","q3":"ஒரு வகுப்பு புவி வரலாற்றை {L} மீட்டர் கயிற்றில் விரிக்கிறது. {e} ({a} மில்லியன் ஆண்டுகளுக்கு முன்) குறி இன்றைய முனையிலிருந்து எவ்வளவு தொலைவு?",
  "a3":"சுமார் {d} செ.மீ","q4":"ஹோமோ ஹாபிலிஸின் மூளை சுமார் {b} க.செ.மீ, {n} இன் மூளை சுமார் {c} க.செ.மீ. வேறுபாட்டையும் எத்தனை மடங்கு பெரியது என்பதையும் காண்க.",
  "a4":"{x} க.செ.மீ அதிகம், சுமார் {r} மடங்கு","q5":"ஒரு இனத்தொகையில் சில தலைமுறைகளில் q (அல்லீல் a) {qa} இலிருந்து {qb} ஆக மாறுகிறது. ஒவ்வொரு முறையும் p, aa பங்கைக் காண்க. இனத்தொகை பரிணமிக்கிறதா?",
  "s5.y":"அல்லீல் நிகழ்வெண்கள் மாறின.","s5.n":"அல்லீல் நிகழ்வெண்கள் மாறவில்லை.",
  "a5.y":"ஆம்: நிகழ்வெண்கள் மாறின, எனவே பரிணமிக்கிறது","a5.n":"இல்லை: இந்த மரபணுவுக்கு ஹார்டி-வீன்பெர்க் சமநிலையில் உள்ளது",
  "q6":"உயிர்த் தோற்றம் பற்றிய இது எந்தக் கருத்து? {s}","s6a":"கேளுங்கள்: உயிர் படைக்கப்பட்டது என்கிறதா, இன்று உயிரற்ற பொருளிலிருந்து வருகிறது என்கிறதா, விண்வெளியிலிருந்து வந்தது என்கிறதா, அல்லது வேதிப் பரிணாமத்தால் உருவானது என்கிறதா?",
  "th.0":"அழுகும், ஈரமான பொருள்களிலிருந்து, வைக்கோல், சேறு போன்றவற்றிலிருந்து உயிர் வந்தது.","th.1":"உயிர் அலகுகள் (வித்துகள்) பிற கோள்களிலிருந்து புவிக்கு வந்தன.",
  "th.2":"எல்லா உயிர் வடிவங்களும் ஒரே நேரத்தில் இருப்பது போலவே படைக்கப்பட்டு, ஒருபோதும் மாறவில்லை.","th.3":"தொடக்க கால புவியில் உருவான ஆர்என்ஏ, புரதம் போன்ற உயிரற்ற கரிம மூலக்கூறுகளிலிருந்து முதல் உயிர் உருவானது.",
  "th.4":"CH₄, H₂, NH₃, நீராவி உள்ள குடுவையில் மின்னிறக்கம் அமினோ அமிலங்களை உருவாக்கியது.","ts.0":"பாஸ்டரின் அன்னக்கழுத்துக் குடுவைகள் இதை மறுத்தன.",
  "ts.1":"விண்வெளியிலிருந்து வந்த உயிர்.","ts.2":"காலப்போக்கில் மாற்றமில்லை: பரிணாமச் சான்றுகள் இதை நிராகரித்தன.",
  "ts.3":"வேதிப்பொருள்களிலிருந்து உயிர் என்ற ஒப்பாரின், ஹால்டேனின் கருத்து.","ts.4":"வேதிப் பரிணாமத்தை ஆதரிக்கும் சோதனை.",
  "tn.0":"தன்னிச்சைத் தோற்றம்","tn.1":"பான்ஸ்பெர்மியா",
  "tn.2":"சிறப்புப் படைப்பு","tn.3":"வேதிப் பரிணாமம் (ஒப்பாரின்-ஹால்டேன்)",
  "tn.4":"மில்லர் சோதனை",
  "ex.oxygen":"🫧 பெரும் ஆக்சிஜனேற்ற நிகழ்வு: காற்றில் ஆக்சிஜன்",
  "ex.rocks":"☄️ நிலவுப் பாறைகளும் விண்கற்களும்: தொடக்கப் புவியின் வயது",
  "c.set.oxygen":"உயிர் காற்றை மாற்றியது: காலந்தோறும் ஆக்சிஜன்",
  "c.set.rocks":"மிகப் பழமையான பாறைகள்: புவியின் வயதை எப்படி அறிகிறோம்",
  "ev.oxy":"பெரும் ஆக்சிஜனேற்ற நிகழ்வு",
  "v.o2":"T இல் காற்றில் ஆக்சிஜன் (தோராயம்)",
  "v.k40":"T இல் உருவான பாறையில் மீதமுள்ள பொட்டாசியம்-40",
  "t3.oxygen":"சுமார் 2400 மில்லியன் ஆண்டுகளுக்கு முன் சயனோபாக்டீரியா (நீலப்பச்சைப் பாக்டீரியா) ஒளிச்சேர்க்கையால் நீண்டகாலம் ஆக்சிஜனை உருவாக்கியதால் அது காற்றில் சேர்ந்தது: பெரும் ஆக்சிஜனேற்ற நிகழ்வு. சான்று: பட்டை இரும்புப் பாறைகள் (கடலில் கரைந்த இரும்பு துருவாகப் படிந்தது) உருவாவது நிற்கிறது, நிலத்தில் சிவப்பு அடுக்குகள் தோன்றுகின்றன. உயிரும் புவியும் ஒன்றையொன்று மாற்றின: ஆக்சிஜனால் ஓசோன் படலம் உருவாகி, சுமார் 470 மில்லியன் ஆண்டுகளுக்கு முன் தாவரங்கள் நிலத்துக்கு வந்தன; அவற்றின் வேர்களும் எச்சங்களும் உடைந்த பாறையை மண்ணாக்கின, தாவரங்கள் மேலும் ஆக்சிஜனைச் சேர்த்தன.",
  "t3.rocks":"தட்டு நகர்வும் அரிப்பும் புவியின் மேற்பரப்பைத் தொடர்ந்து புதுப்பிப்பதால், அதன் மிகப் பழமையான பாறைகள் (சுமார் 4000 மில்லியன் ஆண்டுகள், கனடாவின் அகாஸ்டா நைஸ்) புவியைவிட இளையவை. விண்கற்களும் நிலவுப் பாறைகளும் உருவானதிலிருந்து அரிதாகவே மாறியுள்ளன: கதிரியக்கக் காலக்கணிப்பு மிகப் பழைய விண்கல் துகள்களுக்குச் சுமார் 4567 மில்லியன் ஆண்டுகளும், அப்பல்லோ கொண்டுவந்த நிலவுப் பாறைகளுக்குச் சுமார் 4460 மில்லியன் ஆண்டுகள் வரையும் தருகிறது. ஆஸ்திரேலியாவின் நுண்ணிய சிர்கான் படிகங்களுடன் (4400 மில்லியன் ஆண்டுகள்) சேர்ந்து, இவை புவி மற்றும் சூரியக் குடும்பத்தின் வயதைச் சுமார் 4500–4600 மில்லியன் ஆண்டுகள் என நிறுவுகின்றன.",
  "c.myax":"மில்லியன் ஆண்டுகளுக்கு முன்",
  "c.goe":"பெரும் ஆக்சிஜனேற்ற நிகழ்வு",
  "c.bif":"பட்டை இரும்புப் பாறை",
  "c.stro":"ஸ்ட்ரோமட்டோலைட்டுகள் (சயனோபாக்டீரியா)",
  "c.land":"நிலத்தில் தாவரங்கள்: மண் உருவாகிறது",
  "c.o2ax":"காற்றில் ஆக்சிஜன் (கனஅளவு %)",
  "c.o2note":"பாறைகள், புதைபடிவங்களிலிருந்து தோராய மதிப்பீடு; இன்று 21 %",
  "c.rkh":"மிகப் பழைய மாதிரிகளின் கதிரியக்க வயது (மில்லியன் ஆண்டுகள்)",
  "rk.met":"விண்கல் துகள்கள்",
  "rk.moon":"நிலவுப் பாறைகள் (அப்பல்லோ)",
  "rk.zir":"சிர்கான், ஆஸ்திரேலியா",
  "rk.aca":"அகாஸ்டா நைஸ், கனடா",
  "rk.sing":"சிங்பூம் பாறைகள், இந்தியா",
  "c.k40":"{a} மில்லியன் ஆண்டுகளுக்கு முன் உருவான பாறை: பொட்டாசியம்-40 அணுக்கள் (அரை ஆயுள் 1250 மில்லியன் ஆண்டுகள்)",
  "c.parent":"மீதமுள்ள பொட்டாசியம்-40: {n}",
  "c.daughter":"ஆர்கான், கால்சியமாக மாறியவை: {n}",
  "c.rknote":"புவி தன் மேலோட்டைப் புதுப்பிக்கிறது; விண்கற்களும் நிலவும் மிகப் பழைய பதிவைக் காக்கின்றன",
  "q7":"ஒரு கனிமத்தில் தொடக்கப் பொட்டாசியம்-40 இல் {f} % மீதமுள்ளது. பொட்டாசியம்-40 இன் அரை ஆயுள் 1250 மில்லியன் ஆண்டுகள். கனிமத்தின் வயது என்ன?",
  "s7":"{f} % = (1/2)ⁿ, n = {n} அரை ஆயுள்கள்"
 },
 kn:{
   "sw.lt.pc":"0.001 % ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.lt.mm":"1 mm ಗಿಂತ ಕಡಿಮೆ","sw.q.miller":"ವಿಜ್ಞಾನಿಗಳು ಒಂದು ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಆದಿಮ ಭೂಮಿಯ ಮಾದರಿ ಮಾಡಿ ಜೀವದ ಮೂಲ ಘಟಕಗಳನ್ನು ಪಡೆದರು.","sw.q.pasteur":"ಜೀವಿಗಳು ಇತರ ಜೀವಿಗಳಿಂದ ಮಾತ್ರ ಬರುತ್ತವೆ ಎಂದು ಪಾಶ್ಚರ್ ತೋರಿಸಿದರು.","sw.q.marsup":"ಆಸ್ಟ್ರೇಲಿಯಾದಲ್ಲಿ ಒಂದು ಆದಿಮ ಚೀಲದ ಪ್ರಾಣಿ ಕೋಆಲಾ, ಕಾಂಗರೂಗಳಂತಹ ಅನೇಕ ಬಗೆಗಳಾಗಿ ಹರಡಿತು.","sw.q.human":"ನಮ್ಮ ಮಾನವ ವಂಶವೃಕ್ಷ ಲಕ್ಷಾಂತರ ವರ್ಷಗಳಲ್ಲಿ ಬೆಳೆಯಿತು.","sw.q.day":"ಭೂಮಿಯ ವಯಸ್ಸು ಸುಮಾರು 4,500 ಮಿಲಿಯನ್ ವರ್ಷ. ಕಲ್ಪಿಸಲು ಅದು ತುಂಬಾ ದೀರ್ಘ, ಆದ್ದರಿಂದ ಅದನ್ನು ಒಂದು ದಿನಕ್ಕೆ ಕುಗ್ಗಿಸುತ್ತೇವೆ.","sw.q.oxygen":"ಸಣ್ಣ ಹಸಿರು ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ನಿಧಾನವಾಗಿ ಗಾಳಿಯನ್ನು ಆಕ್ಸಿಜನ್‌ನಿಂದ ತುಂಬಿದವು.","sw.q.rocks":"ಭೂಮಿ, ಚಂದ್ರ ಮತ್ತು ಉಲ್ಕೆಗಳ ಬಹಳ ಹಳೆಯ ಬಂಡೆಗಳು ಭೂಮಿಯ ವಯಸ್ಸನ್ನು ಹೇಳುತ್ತವೆ.","sw.look":"{a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದಿನ ಸಮಯವನ್ನು ನೋಡೋಣ (ಹತ್ತಿರದ ದೊಡ್ಡ ಘಟನೆ: {ev}).","sw.idea":"ಆಲೋಚನೆ: ಭೂಮಿಯ ಇಡೀ ಇತಿಹಾಸವನ್ನು <b>24 ಗಂಟೆಗಳಲ್ಲಿ</b>, ಅಥವಾ {L} m ಹಗ್ಗದಲ್ಲಿ ಹಿಡಿಸಿ; ಆಗ ಘಟನೆಗಳು ನಿಜವಾಗಿ ಎಷ್ಟು ಹಿಂದೆ ನಡೆದವು ಎಂದು ತಿಳಿಯುತ್ತದೆ.","sw.clk":"ಇತಿಹಾಸದ ಪಾಲು: {a} ÷ 4,500 = {sh}. 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಅದು <b>{c}</b>.","sw.clk.s":"ಇತಿಹಾಸದ ಪಾಲು: {a} ÷ 4,500 = {sh}. 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಅದು <b>{c}</b>, ಮಧ್ಯರಾತ್ರಿಗೆ ಕೇವಲ {s} ಸೆಕೆಂಡುಗಳ ಮೊದಲು.","sw.clk.s1":"ಇತಿಹಾಸದ ಪಾಲು: {a} ÷ 4,500 = {sh}. 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಅದು <b>{c}</b>, ಮಧ್ಯರಾತ್ರಿಗೆ ಕೇವಲ {s} ಸೆಕೆಂಡ್ ಮೊದಲು.","sw.rope":"ಹಗ್ಗದ ಮೇಲೆ ಇದು \"ಇಂದು\" ತುದಿಯಿಂದ <b>{d}</b> ದೂರದಲ್ಲಿದೆ.","sw.long":"ಬಹುತೇಕ ಇಡೀ ಇತಿಹಾಸ ಇದಕ್ಕಿಂತ ಬಹಳ ಮೊದಲೇ ನಡೆಯಿತು.","sw.o2":"ಆಗ ಗಾಳಿಯಲ್ಲಿ ಸುಮಾರು <b>{o} %</b> ಆಕ್ಸಿಜನ್ ಇತ್ತು (ಇಂದು: 21 %).","sw.k40":"ಬಂಡೆಗಳ ವಯಸ್ಸನ್ನು ಕಂಡುಹಿಡಿಯಬಹುದು: ವಿಕಿರಣಶೀಲ ಪೊಟ್ಯಾಸಿಯಮ್ ನಿಧಾನವಾಗಿ ಆರ್ಗಾನ್ ಆಗಿ ಬದಲಾಗುತ್ತದೆ. {a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ನಂತರ ಅದರ ಸುಮಾರು <b>{k} %</b> ಉಳಿಯುತ್ತದೆ.","sw.try.h":"ಮಾಡಿ ನೋಡಿ: ಸಮಯವನ್ನು 65 ಮಿಲಿಯನ್ ವರ್ಷಕ್ಕೆ (ಡೈನೋಸಾರ್‌ಗಳ ಅಳಿವು) ಇಟ್ಟು, ಗಡಿಯಾರದಲ್ಲಿ ಕೆಂಪು ಸಮಯ ಹಿಂದೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಸಮಯವನ್ನು 2 ಮಿಲಿಯನ್ ವರ್ಷಕ್ಕೆ (ಆದಿಮ ಮಾನವರು) ಇಟ್ಟು, ಗಡಿಯಾರದಲ್ಲಿ ಕೆಂಪು ಸಮಯ ಮಧ್ಯರಾತ್ರಿಗೆ ಎಷ್ಟು ಹತ್ತಿರ ಬರುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "name":"ಜೀವದ ಉಗಮ ಮತ್ತು ವಿಕಾಸ",
  "fsub":"ಭೂಮಿಯ 4500 ಮಿಲಿಯನ್ ವರ್ಷಗಳು ಒಂದು ದಿನದಲ್ಲಿ ಅಥವಾ ಒಂದು ಹಗ್ಗದಲ್ಲಿ: T ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಗಡಿಯಾರದಲ್ಲಿ 24 ಗಂ × (1 − T ÷ 4500) ನಲ್ಲಿ, ಹಗ್ಗದ ಇಂದಿನ ತುದಿಯಿಂದ L × T ÷ 4500 ನಲ್ಲಿ ಬರುತ್ತದೆ","idea":"ಜೀವ ಸುಮಾರು 4000 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ನಿರ್ಜೀವ ಅಣುಗಳಿಂದ ಆರಂಭವಾಯಿತು (ರಾಸಾಯನಿಕ ವಿಕಾಸ), ಅಂದಿನಿಂದ ನೈಸರ್ಗಿಕ ಆಯ್ಕೆಯಿಂದ ಬದಲಾಗುತ್ತ ಬಂದಿದೆ. ಘಟನೆಗಳನ್ನು 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಇಡಿ: ಬಹುತೇಕ ಎಲ್ಲವೂ ಕೊನೆಯ ಕೆಲವು ಗಂಟೆಗಳಲ್ಲಿ ನಡೆದವು, ಮನುಷ್ಯ ಕೊನೆಯ ನಿಮಿಷದಲ್ಲಿ ಕಾಣಿಸುತ್ತಾನೆ.",
  "p.a":"ಎಷ್ಟು ಹಿಂದೆ T (ಮಿಲಿಯನ್ ವರ್ಷ)","p.L":"ಹಗ್ಗದ ಉದ್ದ L",
  "ex.miller":"⚡ ಮಿಲ್ಲರ್ ಪ್ರಯೋಗ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.pasteur":"🍲 ಪಾಶ್ಚರ್‌ನ ಹಂಸಕಂಠ ಫ್ಲಾಸ್ಕ್",
  "ex.marsup":"🦘 ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ: ಚೀಲ ಸಸ್ತನಿಗಳು","ex.human":"🦴 ಮಾನವ ವಿಕಾಸ (ವಸ್ತುಸಂಗ್ರಹಾಲಯ)",
  "ex.day":"🕛 ಒಂದೇ ದಿನದಲ್ಲಿ ಭೂಮಿಯ ಇತಿಹಾಸ","c.set.miller":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಆದಿ ಭೂಮಿ",
  "c.set.pasteur":"ಅಡುಗೆಮನೆ ವಿಜ್ಞಾನ: ಕುದಿಸಿದ ಸಾರು","c.set.marsup":"ಆಸ್ಟ್ರೇಲಿಯಾ: ಒಬ್ಬ ಪೂರ್ವಜ, ಹಲವು ರೂಪಗಳು",
  "c.set.human":"ವಸ್ತುಸಂಗ್ರಹಾಲಯ: ತಲೆಬುರುಡೆಗಳು, ಮಿದುಳಿನ ಗಾತ್ರ","c.set.day":"ಆಟದ ಮೈದಾನ: 24 ಗಂಟೆಯ ಗಡಿಯಾರ",
  "v.yrs":"ವರ್ಷಗಳ ಹಿಂದೆ","v.f":"ಭೂಮಿಯ ಇತಿಹಾಸದ ಪಾಲು",
  "v.clk":"24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಸಮಯ","v.d":"ಇಂದಿನಿಂದ ಹಗ್ಗದ ಮೇಲಿನ ದೂರ",
  "v.ev":"ಹತ್ತಿರದ ಪಠ್ಯಪುಸ್ತಕ ಘಟನೆ","ev.earth":"ಭೂಮಿ ರೂಪುಗೊಂಡಿತು",
  "ev.life":"ಮೊದಲ ಜೀವ","ev.cell":"ಮೊದಲ ಕೋಶೀಯ ರೂಪಗಳು",
  "ev.inv":"ಅಕಶೇರುಕಗಳು","ev.fish":"ದವಡೆರಹಿತ ಮೀನುಗಳು",
  "ev.dino":"ಡೈನೋಸಾರ್‌ಗಳು ಅಳಿದವು","ev.dryo":"ಡ್ರಯೋಪಿಥೆಕಸ್, ರಾಮಾಪಿಥೆಕಸ್",
  "ev.habi":"ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್","ev.erec":"ಹೋಮೋ ಇರೆಕ್ಟಸ್",
  "ev.nean":"ನಿಯಾಂಡರ್ತಾಲ್ ಮಾನವ","ev.agri":"ಕೃಷಿಯ ಆರಂಭ",
  "t1":"T = {a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ({e}). ಭೂಮಿಯ ಇತಿಹಾಸದ 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಅದು {clk}; {L} ಮೀಟರ್ ಹಗ್ಗದಲ್ಲಿ ಇಂದಿನ ತುದಿಯಿಂದ {d} ಮೀಟರ್.","t2":"ಜೀವದ ಉಗಮದ ಸಿದ್ಧಾಂತಗಳು: ವಿಶೇಷ ಸೃಷ್ಟಿ (ಎಲ್ಲಾ ರೂಪಗಳು ಇದ್ದಂತೆಯೇ ಸೃಷ್ಟಿಯಾದವು; ತಿರಸ್ಕೃತ), ಸ್ವಯಂಜನನ (ಕೊಳೆಯುವ ವಸ್ತುವಿನಿಂದ ಜೀವ; ಲೂಯಿ ಪಾಶ್ಚರ್‌ನ ಹಂಸಕಂಠ ಫ್ಲಾಸ್ಕ್‌ಗಳು ಜೀವ ಹಿಂದಿನ ಜೀವದಿಂದಲೇ ಬರುತ್ತದೆ ಎಂದು ತೋರಿಸಿದವು), ಪ್ಯಾನ್‌ಸ್ಪರ್ಮಿಯಾ (ಅಂತರಿಕ್ಷದಿಂದ ಬೀಜಕಗಳು), ಒಪಾರಿನ್ ಮತ್ತು ಹಾಲ್ಡೇನ್‌ರ ರಾಸಾಯನಿಕ ವಿಕಾಸ: ಬಿಸಿಯಾದ ಆದಿ ಭೂಮಿಯಲ್ಲಿ ನಿರ್ಜೀವ ಸಾವಯವ ಅಣುಗಳಿಂದ (ಆರ್‌ಎನ್‌ಎ, ಪ್ರೋಟೀನ್) ಮೊದಲ ಜೀವ ರೂಪುಗೊಂಡಿತು.",
  "t3.miller":"1953ರಲ್ಲಿ ಎಸ್. ಎಲ್. ಮಿಲ್ಲರ್ ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ 800 °C ನಲ್ಲಿ CH₄, H₂, NH₃ ಮತ್ತು ನೀರಾವಿಯಲ್ಲಿ ವಿದ್ಯುತ್ ವಿಸರ್ಜನೆ ಮಾಡಿ ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಕಂಡರು. ನಂತರ ಇತರರು ಸಕ್ಕರೆಗಳು, ಸಾರಜನಕ ಪ್ರತ್ಯಾಮ್ಲಗಳು, ವರ್ಣಕಗಳು, ಕೊಬ್ಬುಗಳನ್ನು ಕಂಡರು: ರಾಸಾಯನಿಕ ವಿಕಾಸ ಸಾಧ್ಯ ಎಂಬುದಕ್ಕೆ ಪುರಾವೆ.","t3.pasteur":"ಪಾಶ್ಚರ್ ಫ್ಲಾಸ್ಕ್‌ಗಳಲ್ಲಿ ಸಾರು ಕುದಿಸಿದರು. ಹಂಸದಂತಹ ಕಂಠದಲ್ಲಿ ಧೂಳು ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ತಿರುವಿನಲ್ಲಿ ಸಿಕ್ಕಿಕೊಂಡು ಸಾರು ಸ್ವಚ್ಛವಾಗಿ ಉಳಿಯಿತು; ಕಂಠ ಮುರಿದ ಕೂಡಲೇ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಬೆಳೆದವು. ಇಂದು ನಿರ್ಜೀವ ವಸ್ತುವಿನಿಂದ ಜೀವ ಹುಟ್ಟುವುದಿಲ್ಲ.",
  "t3.marsup":"ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ: ಆಸ್ಟ್ರೇಲಿಯಾದ ಚೀಲ ಸಸ್ತನಿಗಳು ಒಂದೇ ಪೂರ್ವಜ ವಂಶದಿಂದ ಹಲವು ರೂಪಗಳಾಗಿ ವಿಕಾಸಗೊಂಡವು, ಪ್ರತಿಯೊಂದೂ ಒಂದು ಆವಾಸಕ್ಕೆ ಹೊಂದುವಂತೆ. ಜರಾಯು ಸಸ್ತನಿಗಳೂ ಹಾಗೆಯೇ ಹರಡಿದವು; ಟ್ಯಾಸ್ಮೇನಿಯನ್ ತೋಳ ಮತ್ತು ತೋಳದಂತಹ ಕೆಲವು ಜೋಡಿಗಳು ಒಂದೇ ತರಹ ಕಾಣುತ್ತವೆ: ಅಭಿಸರಣ ವಿಕಾಸ. ಡಾರ್ವಿನ್‌ನ ಫಿಂಚ್‌ಗಳು ಇನ್ನೊಂದು ಉದಾಹರಣೆ.","t3.human":"ಮಾನವ ವಂಶದಲ್ಲಿ ಮಿದುಳಿನ ಗಾತ್ರ ಹೆಚ್ಚಿತು: ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್ ಸುಮಾರು 650–800 ಘ.ಸೆಂ.ಮೀ, ಹೋಮೋ ಇರೆಕ್ಟಸ್ ಸುಮಾರು 900 ಘ.ಸೆಂ.ಮೀ, ನಿಯಾಂಡರ್ತಾಲ್ ಮಾನವ ಸುಮಾರು 1400 ಘ.ಸೆಂ.ಮೀ. ಕೇಳಿ: ಮಿದುಳಿನ ಗಾತ್ರ ಏಕೆ ಒಂದು ಸುಳಿವು ಮಾತ್ರ, ವಿಜ್ಞಾನಿಗಳು ಹಲ್ಲು, ಉಪಕರಣ, ಪಳೆಯುಳಿಕೆಗಳನ್ನೂ ಏಕೆ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?",
  "t3.day":"4500 ಮಿಲಿಯನ್ ವರ್ಷಗಳನ್ನು ಒಂದು ದಿನಕ್ಕೆ ಸಂಕುಚಿಸಿ: ಮೊದಲ ಜೀವ 03:00 ಮೊದಲು, ಕೋಶೀಯ ಜೀವ ಸುಮಾರು 13:00, ಅಕಶೇರುಕಗಳು 21:00 ನಂತರ, ಡೈನೋಸಾರ್‌ಗಳು ಸುಮಾರು 23:39 ಕ್ಕೆ ಅಳಿಯುತ್ತವೆ, ಮನುಷ್ಯ ಮಧ್ಯರಾತ್ರಿಗೆ ಮೊದಲ ಕೊನೆಯ ನಿಮಿಷದಲ್ಲಿ.","t4":"ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್ ಜೊತೆ ಸಂಬಂಧ: ವಿಕಾಸ ಎಂದರೆ ಪೀಳಿಗೆಗಳಲ್ಲಿ ಆಲೀಲ್ ಆವರ್ತನಗಳ ಬದಲಾವಣೆ. ಜೀನ್ ಹರಿವು, ದಿಕ್ಚ್ಯುತಿ, ಉತ್ಪರಿವರ್ತನೆ, ಪುನಸ್ಸಂಯೋಜನೆ, ಆಯ್ಕೆ ಇಲ್ಲದ ದೊಡ್ಡ ಯಾದೃಚ್ಛಿಕ ಸಂಯೋಗದ ಜನಸಂಖ್ಯೆಯಲ್ಲಿ p² + 2pq + q² = 1 ಸ್ಥಿರವಾಗಿರುತ್ತದೆ; p ಅಥವಾ q ಯಲ್ಲಿ ಅಳೆದ ಬದಲಾವಣೆ ವಿಕಾಸ ನಡೆಯುತ್ತಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.",
  "t5":"ವಿಕಾಸದ ಪುರಾವೆಗಳು: ಬಂಡೆ ಪದರಗಳಲ್ಲಿ ಪಳೆಯುಳಿಕೆಗಳು, ಸಮರೂಪ ಮತ್ತು ಸಮವೃತ್ತಿ ಅಂಗಗಳು, ಭ್ರೂಣಶಾಸ್ತ್ರ, ಆಣ್ವಿಕ ಹೋಲಿಕೆ; ಕೈಗಾರಿಕಾ ಮೆಲನಿಸಂ ಮತ್ತು ಪ್ರತಿಜೀವಕ, ಕೀಟನಾಶಕಗಳಿಗೆ ನಿರೋಧಕತೆಯಲ್ಲಿ ಇಂದೂ ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ ಕಾಣುತ್ತದೆ. ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ ಮತ್ತು ಅಭಿಸರಣ ವಿಕಾಸ ಒಂದು ವಂಶ ಹಲವು ರೂಪಗಳಾಗಿ ಹೇಗೆ ಹರಡುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.","t6":"ಮಾನವ ವಿಕಾಸ: ಸುಮಾರು 15 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಡ್ರಯೋಪಿಥೆಕಸ್ ಮತ್ತು ರಾಮಾಪಿಥೆಕಸ್ ಕೂದಲುಳ್ಳವು, ಗೊರಿಲ್ಲಾಗಳಂತೆ ನಡೆಯುತ್ತಿದ್ದವು; ಸುಮಾರು 3–4 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಪೂರ್ವ ಆಫ್ರಿಕಾದಲ್ಲಿ ಮನುಷ್ಯನಂತಹ ಪ್ರೈಮೇಟ್‌ಗಳು ನೇರವಾಗಿ ನಡೆದವು; ನಂತರ ಆಸ್ಟ್ರಲೋಪಿಥೆಕಸ್, ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್ (ಮಾಂಸ ತಿನ್ನುತ್ತಿರಲಿಲ್ಲ), ಹೋಮೋ ಇರೆಕ್ಟಸ್ (ಬಹುಶಃ ಮಾಂಸ ತಿನ್ನುತ್ತಿದ್ದರು), ನಿಯಾಂಡರ್ತಾಲ್ ಮಾನವ (ಮೃತರನ್ನು ಹೂಳುತ್ತಿದ್ದರು, 1,00,000–40,000 ವರ್ಷಗಳ ಹಿಂದೆ) ಮತ್ತು ಹೋಮೋ ಸೇಪಿಯನ್ಸ್ ಬಂದರು; ಗುಹಾ ಚಿತ್ರಗಳು ಸುಮಾರು 18,000 ವರ್ಷಗಳ ಹಿಂದೆ, ಕೃಷಿ ಸುಮಾರು 10,000 ವರ್ಷಗಳ ಹಿಂದೆ.",
  "c.gas":"CH₄ + NH₃ + H₂ + ನೀರಾವಿ","c.spark":"ವಿದ್ಯುತ್ ಕಿಡಿ",
  "c.boil":"ಕುದಿಯುವ ನೀರು","c.cond":"ಸಾಂದ್ರಕ",
  "c.amino":"ಅಮೈನೋ ಆಮ್ಲಗಳು","c.mil":"ಮಿಲ್ಲರ್, 1953: 800 °C, ಒಂದು ವಾರ",
  "c.swan":"ಹಂಸಕಂಠ: ಸ್ವಚ್ಛವಾಗಿ ಉಳಿಯುತ್ತದೆ","c.brok":"ಕಂಠ ಮುರಿದಿದೆ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಬೆಳೆಯುತ್ತವೆ",
  "c.dust":"ಗಾಳಿಯಲ್ಲಿ ಧೂಳು ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿಗಳು","c.past":"ಜೀವ ಹಿಂದಿನ ಜೀವದಿಂದಲೇ",
  "c.anc":"ಪೂರ್ವಜ ಚೀಲ ಸಸ್ತನಿ","mp.kang":"ಕಾಂಗರೂ",
  "mp.koala":"ಕೋಆಲಾ","mp.twolf":"ಟ್ಯಾಸ್ಮೇನಿಯನ್ ತೋಳ",
  "mp.glid":"ಶುಗರ್ ಗ್ಲೈಡರ್","mp.mole":"ಚೀಲ ಮೋಲ್",
  "mp.womb":"ವೊಂಬ್ಯಾಟ್","c.conv":"ಟ್ಯಾಸ್ಮೇನಿಯನ್ ತೋಳ ≈ ತೋಳ: ಅಭಿಸರಣ ವಿಕಾಸ",
  "hn.dryo":"ಡ್ರಯೋಪಿಥೆಕಸ್","hn.aust":"ಆಸ್ಟ್ರಲೋಪಿಥೆಕಸ್",
  "hn.habi":"ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್","hn.erec":"ಹೋಮೋ ಇರೆಕ್ಟಸ್",
  "hn.nean":"ನಿಯಾಂಡರ್ತಾಲ್","hn.sap":"ಹೋಮೋ ಸೇಪಿಯನ್ಸ್",
  "c.cc":"ಕಪಾಲ ಸಾಮರ್ಥ್ಯ (ಮಿದುಳಿನ ಗಾತ್ರ)","c.hnote":"ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ತಲೆಬುರುಡೆಗಳ ಹೋಲಿಕೆ; ವಯಸ್ಸು ಮಿಲಿಯನ್ ವರ್ಷಗಳಲ್ಲಿ",
  "c.daynote":"ಮುಳ್ಳು ದಿನದ ಗಡಿಯಾರದಲ್ಲಿ T ಯ ಸಮಯ ತೋರಿಸುತ್ತದೆ","c.T":"T = {a} My ಹಿಂದೆ",
  "c.clk":"24 ಗಂಟೆಯ ಗಡಿಯಾರ: {clk}","c.rope":"ಹಗ್ಗ {L} m: ಇಂದಿನಿಂದ {d} m",
  "c.tl":"ಎಷ್ಟು ಹಿಂದೆ (ಮಿಲಿಯನ್ ವರ್ಷ)","q1":"ಫಲಕದಲ್ಲಿ: T = {a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ. ಭೂಮಿಯ ಇತಿಹಾಸದ (4500 ಮಿಲಿಯನ್ ವರ್ಷ) 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಮತ್ತು {L} ಮೀಟರ್ ಹಗ್ಗದಲ್ಲಿ ಇದು ಎಲ್ಲಿ?",
  "a1":"{clk}; ಇಂದಿನ ತುದಿಯಿಂದ {d} m","q2":"{e} ಸುಮಾರು {a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ನಡೆಯಿತು. ಭೂಮಿಯ ಇತಿಹಾಸದ 24 ಗಂಟೆಯ ಗಡಿಯಾರದಲ್ಲಿ ಅದು ಎಷ್ಟು ಗಂಟೆ?",
  "a2":"ಸುಮಾರು {clk}","q3":"ಒಂದು ತರಗತಿ ಭೂಮಿಯ ಇತಿಹಾಸವನ್ನು {L} ಮೀಟರ್ ಹಗ್ಗದ ಮೇಲೆ ಹರಡುತ್ತದೆ. {e} ({a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ) ಗುರುತು ಇಂದಿನ ತುದಿಯಿಂದ ಎಷ್ಟು ದೂರ?",
  "a3":"ಸುಮಾರು {d} ಸೆಂ.ಮೀ","q4":"ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್‌ನ ಮಿದುಳು ಸುಮಾರು {b} ಘ.ಸೆಂ.ಮೀ, {n} ನದು ಸುಮಾರು {c} ಘ.ಸೆಂ.ಮೀ. ವ್ಯತ್ಯಾಸ ಮತ್ತು ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a4":"{x} ಘ.ಸೆಂ.ಮೀ ಹೆಚ್ಚು, ಸುಮಾರು {r} ಪಟ್ಟು","q5":"ಒಂದು ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಕೆಲವು ಪೀಳಿಗೆಗಳಲ್ಲಿ q (ಆಲೀಲ್ a) {qa} ಯಿಂದ {qb} ಗೆ ಬದಲಾಗುತ್ತದೆ. ಪ್ರತಿ ಬಾರಿ p ಮತ್ತು aa ಪಾಲು ಕಂಡುಹಿಡಿಯಿರಿ. ಜನಸಂಖ್ಯೆ ವಿಕಾಸಗೊಳ್ಳುತ್ತಿದೆಯೇ?",
  "s5.y":"ಆಲೀಲ್ ಆವರ್ತನಗಳು ಬದಲಾದವು.","s5.n":"ಆಲೀಲ್ ಆವರ್ತನಗಳು ಬದಲಾಗಲಿಲ್ಲ.",
  "a5.y":"ಹೌದು: ಆವರ್ತನಗಳು ಬದಲಾದವು, ಆದ್ದರಿಂದ ವಿಕಾಸಗೊಳ್ಳುತ್ತಿದೆ","a5.n":"ಇಲ್ಲ: ಈ ಜೀನ್‌ಗೆ ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್ ಸಮತೋಲನದಲ್ಲಿದೆ",
  "q6":"ಜೀವದ ಉಗಮದ ಬಗ್ಗೆ ಇದು ಯಾವ ವಿಚಾರ? {s}","s6a":"ಕೇಳಿ: ಜೀವ ಸೃಷ್ಟಿಯಾಯಿತು ಎನ್ನುತ್ತದೆಯೇ, ಇಂದು ನಿರ್ಜೀವ ವಸ್ತುವಿನಿಂದ ಬರುತ್ತದೆ ಎನ್ನುತ್ತದೆಯೇ, ಅಂತರಿಕ್ಷದಿಂದ ಬಂತು ಎನ್ನುತ್ತದೆಯೇ, ಅಥವಾ ರಾಸಾಯನಿಕ ವಿಕಾಸದಿಂದ ರೂಪುಗೊಂಡಿತು ಎನ್ನುತ್ತದೆಯೇ?",
  "th.0":"ಕೊಳೆಯುವ, ತೇವದ ವಸ್ತುಗಳಿಂದ, ಹುಲ್ಲು ಮತ್ತು ಕೆಸರಿನಂತಹವುಗಳಿಂದ ಜೀವ ಬಂತು.","th.1":"ಜೀವದ ಘಟಕಗಳು (ಬೀಜಕಗಳು) ಇತರ ಗ್ರಹಗಳಿಂದ ಭೂಮಿಗೆ ಬಂದವು.",
  "th.2":"ಎಲ್ಲಾ ಜೀವರೂಪಗಳು ಒಂದೇ ಬಾರಿ ಇದ್ದಂತೆಯೇ ಸೃಷ್ಟಿಯಾದವು ಮತ್ತು ಎಂದೂ ಬದಲಾಗಿಲ್ಲ.","th.3":"ಆದಿ ಭೂಮಿಯಲ್ಲಿ ರೂಪುಗೊಂಡ ಆರ್‌ಎನ್‌ಎ, ಪ್ರೋಟೀನ್‌ನಂತಹ ನಿರ್ಜೀವ ಸಾವಯವ ಅಣುಗಳಿಂದ ಮೊದಲ ಜೀವ ರೂಪುಗೊಂಡಿತು.",
  "th.4":"CH₄, H₂, NH₃ ಮತ್ತು ನೀರಾವಿ ಇರುವ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ವಿದ್ಯುತ್ ವಿಸರ್ಜನೆ ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಉಂಟುಮಾಡಿತು.","ts.0":"ಪಾಶ್ಚರ್‌ನ ಹಂಸಕಂಠ ಫ್ಲಾಸ್ಕ್‌ಗಳು ಇದನ್ನು ಖಂಡಿಸಿದವು.",
  "ts.1":"ಅಂತರಿಕ್ಷದಿಂದ ಬಂದ ಜೀವ.","ts.2":"ಕಾಲದೊಂದಿಗೆ ಬದಲಾವಣೆ ಇಲ್ಲ: ವಿಕಾಸದ ಪುರಾವೆಗಳು ಇದನ್ನು ತಿರಸ್ಕರಿಸಿದವು.",
  "ts.3":"ರಾಸಾಯನಿಕಗಳಿಂದ ಜೀವ ಎಂಬ ಒಪಾರಿನ್ ಮತ್ತು ಹಾಲ್ಡೇನ್‌ರ ವಿಚಾರ.","ts.4":"ರಾಸಾಯನಿಕ ವಿಕಾಸವನ್ನು ಬೆಂಬಲಿಸುವ ಪ್ರಯೋಗ.",
  "tn.0":"ಸ್ವಯಂಜನನ","tn.1":"ಪ್ಯಾನ್‌ಸ್ಪರ್ಮಿಯಾ",
  "tn.2":"ವಿಶೇಷ ಸೃಷ್ಟಿ","tn.3":"ರಾಸಾಯನಿಕ ವಿಕಾಸ (ಒಪಾರಿನ್-ಹಾಲ್ಡೇನ್)",
  "tn.4":"ಮಿಲ್ಲರ್ ಪ್ರಯೋಗ",
  "ex.oxygen":"🫧 ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ ಘಟನೆ: ಗಾಳಿಗೆ ಆಮ್ಲಜನಕ",
  "ex.rocks":"☄️ ಚಂದ್ರನ ಶಿಲೆಗಳು ಮತ್ತು ಉಲ್ಕಾಶಿಲೆಗಳು: ಆರಂಭಿಕ ಭೂಮಿಯ ವಯಸ್ಸು",
  "c.set.oxygen":"ಜೀವ ಗಾಳಿಯನ್ನು ಬದಲಿಸಿತು: ಕಾಲದೊಂದಿಗೆ ಆಮ್ಲಜನಕ",
  "c.set.rocks":"ಅತ್ಯಂತ ಹಳೆಯ ಶಿಲೆಗಳು: ಭೂಮಿಯ ವಯಸ್ಸು ಹೇಗೆ ತಿಳಿಯುತ್ತೇವೆ",
  "ev.oxy":"ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ ಘಟನೆ",
  "v.o2":"T ಯಲ್ಲಿ ಗಾಳಿಯಲ್ಲಿ ಆಮ್ಲಜನಕ (ಅಂದಾಜು)",
  "v.k40":"T ಯಲ್ಲಿ ಆದ ಶಿಲೆಯಲ್ಲಿ ಉಳಿದ ಪೊಟ್ಯಾಸಿಯಂ-40",
  "t3.oxygen":"ಸುಮಾರು 2400 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಸಯನೊಬ್ಯಾಕ್ಟೀರಿಯಾ (ನೀಲಿ-ಹಸಿರು ಬ್ಯಾಕ್ಟೀರಿಯಾ) ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯಿಂದ ಬಹುಕಾಲ ಆಮ್ಲಜನಕ ತಯಾರಿಸಿದ್ದರಿಂದ ಅದು ಗಾಳಿಯಲ್ಲಿ ಸಂಗ್ರಹವಾಯಿತು: ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ ಘಟನೆ. ಸಾಕ್ಷ್ಯ: ಪಟ್ಟೆ ಕಬ್ಬಿಣ ಶಿಲೆಗಳು (ಸಾಗರದಲ್ಲಿ ಕರಗಿದ ಕಬ್ಬಿಣ ತುಕ್ಕಾಗಿ ತಳ ಸೇರಿತು) ಆಗುವುದು ನಿಲ್ಲುತ್ತದೆ, ನೆಲದಲ್ಲಿ ಕೆಂಪು ಪದರಗಳು ಕಾಣುತ್ತವೆ. ಜೀವ ಮತ್ತು ಭೂಮಿ ಪರಸ್ಪರ ಬದಲಿಸಿದವು: ಆಮ್ಲಜನಕದಿಂದ ಓಝೋನ್ ಪದರ ಆಗಿ ಸುಮಾರು 470 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಸಸ್ಯಗಳು ನೆಲಕ್ಕೆ ಬಂದವು; ಅವುಗಳ ಬೇರುಗಳು ಮತ್ತು ಅವಶೇಷಗಳು ಒಡೆದ ಶಿಲೆಯನ್ನು ಮಣ್ಣಾಗಿಸಿದವು, ಸಸ್ಯಗಳು ಇನ್ನಷ್ಟು ಆಮ್ಲಜನಕ ಸೇರಿಸಿದವು.",
  "t3.rocks":"ಫಲಕ ಚಲನೆ ಮತ್ತು ಸವೆತ ಭೂಮಿಯ ಮೇಲ್ಮೈಯನ್ನು ನಿರಂತರ ಬದಲಿಸುವುದರಿಂದ ಅದರ ಅತ್ಯಂತ ಹಳೆಯ ಶಿಲೆಗಳು (ಸುಮಾರು 4000 ಮಿಲಿಯನ್ ವರ್ಷ, ಕೆನಡಾದ ಅಕಾಸ್ಟಾ ನೈಸ್) ಭೂಮಿಗಿಂತ ಕಿರಿಯವು. ಉಲ್ಕಾಶಿಲೆಗಳು ಮತ್ತು ಚಂದ್ರನ ಶಿಲೆಗಳು ಆದಾಗಿನಿಂದ ಹೆಚ್ಚು ಬದಲಾಗಿಲ್ಲ: ವಿಕಿರಣಮಾಪನ ಕಾಲನಿರ್ಣಯ ಅತ್ಯಂತ ಹಳೆಯ ಉಲ್ಕಾ ಕಣಗಳಿಗೆ ಸುಮಾರು 4567 ಮಿಲಿಯನ್ ವರ್ಷ, ಅಪೋಲೋ ತಂದ ಚಂದ್ರನ ಶಿಲೆಗಳಿಗೆ ಸುಮಾರು 4460 ಮಿಲಿಯನ್ ವರ್ಷದವರೆಗೆ ನೀಡುತ್ತದೆ. ಆಸ್ಟ್ರೇಲಿಯಾದ ಸೂಕ್ಷ್ಮ ಜಿರ್ಕಾನ್ ಹರಳುಗಳೊಂದಿಗೆ (4400 ಮಿಲಿಯನ್ ವರ್ಷ) ಇವು ಭೂಮಿ ಮತ್ತು ಸೌರವ್ಯೂಹದ ವಯಸ್ಸನ್ನು ಸುಮಾರು 4500–4600 ಮಿಲಿಯನ್ ವರ್ಷ ಎಂದು ನಿರ್ಧರಿಸುತ್ತವೆ.",
  "c.myax":"ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ",
  "c.goe":"ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ ಘಟನೆ",
  "c.bif":"ಪಟ್ಟೆ ಕಬ್ಬಿಣ ಶಿಲೆ",
  "c.stro":"ಸ್ಟ್ರೊಮ್ಯಾಟೊಲೈಟ್‌ಗಳು (ಸಯನೊಬ್ಯಾಕ್ಟೀರಿಯಾ)",
  "c.land":"ನೆಲದಲ್ಲಿ ಸಸ್ಯಗಳು: ಮಣ್ಣು ಆಗುತ್ತದೆ",
  "c.o2ax":"ಗಾಳಿಯಲ್ಲಿ ಆಮ್ಲಜನಕ (ಗಾತ್ರ %)",
  "c.o2note":"ಶಿಲೆ ಮತ್ತು ಪಳೆಯುಳಿಕೆಗಳಿಂದ ಅಂದಾಜು; ಇಂದು 21 %",
  "c.rkh":"ಅತ್ಯಂತ ಹಳೆಯ ಮಾದರಿಗಳ ವಿಕಿರಣಮಾಪನ ವಯಸ್ಸು (ಮಿಲಿಯನ್ ವರ್ಷ)",
  "rk.met":"ಉಲ್ಕಾಶಿಲೆ ಕಣಗಳು",
  "rk.moon":"ಚಂದ್ರನ ಶಿಲೆಗಳು (ಅಪೋಲೋ)",
  "rk.zir":"ಜಿರ್ಕಾನ್, ಆಸ್ಟ್ರೇಲಿಯಾ",
  "rk.aca":"ಅಕಾಸ್ಟಾ ನೈಸ್, ಕೆನಡಾ",
  "rk.sing":"ಸಿಂಗ್‌ಭೂಮ್ ಶಿಲೆಗಳು, ಭಾರತ",
  "c.k40":"{a} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಆದ ಶಿಲೆ: ಪೊಟ್ಯಾಸಿಯಂ-40 ಪರಮಾಣುಗಳು (ಅರ್ಧಾಯುಷ್ಯ 1250 ಮಿಲಿಯನ್ ವರ್ಷ)",
  "c.parent":"ಉಳಿದ ಪೊಟ್ಯಾಸಿಯಂ-40: {n}",
  "c.daughter":"ಆರ್ಗಾನ್, ಕ್ಯಾಲ್ಸಿಯಂ ಆದವು: {n}",
  "c.rknote":"ಭೂಮಿ ತನ್ನ ಹೊರಪದರವನ್ನು ಮರುಬಳಸುತ್ತದೆ; ಉಲ್ಕಾಶಿಲೆಗಳು ಮತ್ತು ಚಂದ್ರ ಅತ್ಯಂತ ಹಳೆಯ ದಾಖಲೆ ಉಳಿಸಿಕೊಂಡಿವೆ",
  "q7":"ಒಂದು ಖನಿಜದಲ್ಲಿ ಆರಂಭದ ಪೊಟ್ಯಾಸಿಯಂ-40 ನ {f} % ಉಳಿದಿದೆ. ಪೊಟ್ಯಾಸಿಯಂ-40 ಅರ್ಧಾಯುಷ್ಯ 1250 ಮಿಲಿಯನ್ ವರ್ಷ. ಖನಿಜದ ವಯಸ್ಸು ಎಷ್ಟು?",
  "s7":"{f} % = (1/2)ⁿ, n = {n} ಅರ್ಧಾಯುಷ್ಯಗಳು"
 }
},
kw:{
  en:{law:["origin of life","miller","urey","oparin","haldane","spontaneous generation","special creation","panspermia","chemical evolution","adaptive radiation","marsupial","human evolution","evolution of man","dryopithecus","ramapithecus","australopith","homo habilis","homo erectus","neanderthal","homo sapiens","cranial capacity","earth's history","geological time"],
    ex:{miller:["miller","urey","spark","methane","ammonia"],pasteur:["pasteur","swan-neck","swan neck","broth"],marsup:["marsupial","kangaroo","koala","adaptive radiation"],human:["human evolution","homo habilis","homo erectus","neanderthal","dryopithecus","cranial"],day:["24-hour clock","24 hour clock","one day","sports ground","rope timeline"],oxygen:["great oxidation", "oxygen in the air", "cyanobacteria", "banded iron", "stromatolite"],rocks:["moon rock", "meteorite", "oldest rock", "oldest mineral", "radiometric dating", "zircon"]},
    param:{a:["age"],L:["rope"]},
    og:["origin of life","miller","oparin","spontaneous generation","special creation","panspermia","chemical evolution","adaptive radiation","marsupial","human evolution","homo habilis","homo erectus","neanderthal","dryopithecus","24-hour clock","earth's history","swan-neck","swan neck","great oxidation","oxygen in the air","moon rock","meteorite"],
    byw:["billion year"],myw:["million year","mya","my ","myr"],kyw:["thousand year"],yw:["years ago","year ago"]},
  es:{law:["origen de la vida","miller","oparin","haldane","generación espontánea","creación especial","panspermia","evolución química","radiación adaptativa","marsupial","evolución humana","homo habilis","neandertal","capacidad craneal","historia de la tierra"],
    ex:{miller:["miller","chispa","metano","amoníaco"],pasteur:["pasteur","cuello de cisne","caldo"],marsup:["marsupial","canguro","koala","radiación adaptativa"],human:["evolución humana","homo habilis","neandertal","capacidad craneal"],day:["reloj de 24 horas","un solo día","cuerda de"],oxygen:["gran oxidación", "cianobacterias", "oxígeno del aire", "hierro bandeado"],rocks:["rocas lunares", "roca lunar", "meteorito", "rocas más antiguas", "datación radiométrica"]},
    param:{a:["edad"],L:["cuerda"]},
    og:["origen de la vida","oparin","generación espontánea","creación especial","evolución química","radiación adaptativa","marsupiales","evolución humana","homo habilis","neandertal","reloj de 24 horas","historia de la tierra","cuello de cisne","gran oxidación","cianobacterias","rocas lunares","roca lunar"],
    byw:["mil millones de años"],myw:["millones de años","millón de años"],kyw:["mil años"]},
  hi:{law:["जीवन की उत्पत्ति","मिलर","ओपेरिन","हाल्डेन","स्वतः जनन","विशेष सृष्टि","अनुकूली विकिरण","शिशुधानी","मानव विकास","होमो हैबिलिस","होमो इरेक्टस","निएंडरथल","कपाल क्षमता","पृथ्वी का इतिहास"],
    ex:{miller:["मिलर","विद्युत स्फुलिंग","मीथेन"],pasteur:["पाश्चर","हंस-ग्रीवा","हंस ग्रीवा"],marsup:["शिशुधानी","कंगारू","कोआला","अनुकूली विकिरण"],human:["मानव विकास","होमो हैबिलिस","निएंडरथल","कपाल क्षमता"],day:["24 घंटे की घड़ी","रस्सी"],oxygen:["महा ऑक्सीकरण", "सायनोबैक्टीरिया", "हवा में ऑक्सीजन"],rocks:["चंद्र चट्टान", "उल्कापिंड", "सबसे पुरानी चट्टान", "रेडियोमितीय"]},
    param:{L:["रस्सी"]},
    og:["जीवन की उत्पत्ति","मिलर","ओपेरिन","स्वतः जनन","अनुकूली विकिरण","शिशुधानी","मानव विकास","होमो हैबिलिस","निएंडरथल","24 घंटे की घड़ी","पृथ्वी का इतिहास","पाश्चर","महा ऑक्सीकरण","सायनोबैक्टीरिया","चंद्र चट्टान","उल्कापिंड"],
    byw:["अरब वर्ष"],myw:["मिलियन वर्ष","मिलियन साल"],kyw:["हज़ार वर्ष","हजार वर्ष"]},
  te:{law:["జీవోత్పత్తి","మిల్లర్","ఒపారిన్","హాల్డేన్","స్వయంజనన","ప్రత్యేక సృష్టి","అనుకూల వికిరణ","శిశుకోశ","మానవ పరిణామ","హోమో హాబిలిస్","హోమో ఎరెక్టస్","నియాండర్తల్","కపాల సామర్థ్య","భూమి చరిత్ర"],
    ex:{miller:["మిల్లర్","విద్యుత్ స్ఫులింగ","మీథేన్"],pasteur:["పాశ్చర్","హంస మెడ"],marsup:["శిశుకోశ","కంగారూ","కోఆలా","అనుకూల వికిరణ"],human:["మానవ పరిణామ","హోమో హాబిలిస్","నియాండర్తల్","కపాల సామర్థ్య"],day:["24 గంటల గడియార","తాడు"],oxygen:["మహా ఆక్సీకరణ", "సయనోబాక్టీరియా", "గాలిలో ఆక్సిజన్"],rocks:["చంద్ర శిల", "ఉల్కలు", "ఉల్కా", "అత్యంత పురాతన శిల"]},
    param:{L:["తాడు"]},
    og:["జీవోత్పత్తి","మిల్లర్","ఒపారిన్","స్వయంజనన","అనుకూల వికిరణ","శిశుకోశ","మానవ పరిణామ","హోమో హాబిలిస్","నియాండర్తల్","24 గంటల గడియార","భూమి చరిత్ర","పాశ్చర్","మహా ఆక్సీకరణ","సయనోబాక్టీరియా","చంద్ర శిల","ఉల్కలు"],
    byw:["బిలియన్ సంవత్సర"],myw:["మిలియన్ సంవత్సర","మిలియన్ ఏళ్ల"],kyw:["వేల సంవత్సర"]},
  ta:{law:["உயிர்த் தோற்றம்","உயிரின் தோற்றம்","மில்லர்","ஒப்பாரின்","ஹால்டேன்","தன்னிச்சைத் தோற்ற","சிறப்புப் படைப்பு","தகவமைப்புப் பரவல்","பை பாலூட்டி","மனிதப் பரிணாம","ஹோமோ ஹாபிலிஸ்","ஹோமோ எரக்டஸ்","நியாண்டர்தால்","மண்டையோட்டுக் கொள்ளளவு","புவியின் வரலாறு"],
    ex:{miller:["மில்லர்","மின்பொறி","மீத்தேன்"],pasteur:["பாஸ்டர்","அன்னக்கழுத்து"],marsup:["பை பாலூட்டி","கங்காரு","கோலா","தகவமைப்புப் பரவல்"],human:["மனிதப் பரிணாம","ஹோமோ ஹாபிலிஸ்","நியாண்டர்தால்","மண்டையோட்டுக் கொள்ளளவு"],day:["24 மணி நேரக் கடிகார","கயிறு"],oxygen:["பெரும் ஆக்சிஜனேற்ற", "சயனோபாக்டீரியா", "காற்றில் ஆக்சிஜன்"],rocks:["நிலவுப் பாறை", "விண்கல்", "விண்கற்", "மிகப் பழமையான பாறை"]},
    param:{L:["கயிறு"]},
    og:["உயிர்த் தோற்றம்","உயிரின் தோற்றம்","மில்லர்","ஒப்பாரின்","தன்னிச்சைத் தோற்ற","தகவமைப்புப் பரவல்","பை பாலூட்டி","மனிதப் பரிணாம","ஹோமோ ஹாபிலிஸ்","நியாண்டர்தால்","24 மணி நேரக் கடிகார","புவியின் வரலாறு","பாஸ்டர்","பெரும் ஆக்சிஜனேற்ற","சயனோபாக்டீரியா","நிலவுப் பாறை","விண்கல்"],
    byw:["பில்லியன் ஆண்டு"],myw:["மில்லியன் ஆண்டு"],kyw:["ஆயிரம் ஆண்டு"]},
  kn:{law:["ಜೀವದ ಉಗಮ","ಮಿಲ್ಲರ್","ಒಪಾರಿನ್","ಹಾಲ್ಡೇನ್","ಸ್ವಯಂಜನನ","ವಿಶೇಷ ಸೃಷ್ಟಿ","ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ","ಚೀಲ ಸಸ್ತನಿ","ಮಾನವ ವಿಕಾಸ","ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್","ಹೋಮೋ ಇರೆಕ್ಟಸ್","ನಿಯಾಂಡರ್ತಾಲ್","ಕಪಾಲ ಸಾಮರ್ಥ್ಯ","ಭೂಮಿಯ ಇತಿಹಾಸ"],
    ex:{miller:["ಮಿಲ್ಲರ್","ವಿದ್ಯುತ್ ಕಿಡಿ","ಮೀಥೇನ್"],pasteur:["ಪಾಶ್ಚರ್","ಹಂಸಕಂಠ"],marsup:["ಚೀಲ ಸಸ್ತನಿ","ಕಾಂಗರೂ","ಕೋಆಲಾ","ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ"],human:["ಮಾನವ ವಿಕಾಸ","ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್","ನಿಯಾಂಡರ್ತಾಲ್","ಕಪಾಲ ಸಾಮರ್ಥ್ಯ"],day:["24 ಗಂಟೆಯ ಗಡಿಯಾರ","ಹಗ್ಗ"],oxygen:["ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ", "ಸಯನೊಬ್ಯಾಕ್ಟೀರಿಯಾ", "ಗಾಳಿಯಲ್ಲಿ ಆಮ್ಲಜನಕ"],rocks:["ಚಂದ್ರನ ಶಿಲೆ", "ಉಲ್ಕಾಶಿಲೆ", "ಅತ್ಯಂತ ಹಳೆಯ ಶಿಲೆ"]},
    param:{L:["ಹಗ್ಗ"]},
    og:["ಜೀವದ ಉಗಮ","ಮಿಲ್ಲರ್","ಒಪಾರಿನ್","ಸ್ವಯಂಜನನ","ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ","ಚೀಲ ಸಸ್ತನಿ","ಮಾನವ ವಿಕಾಸ","ಹೋಮೋ ಹ್ಯಾಬಿಲಿಸ್","ನಿಯಾಂಡರ್ತಾಲ್","24 ಗಂಟೆಯ ಗಡಿಯಾರ","ಭೂಮಿಯ ಇತಿಹಾಸ","ಪಾಶ್ಚರ್","ಮಹಾ ಆಕ್ಸಿಡೀಕರಣ","ಸಯನೊಬ್ಯಾಕ್ಟೀರಿಯಾ","ಚಂದ್ರನ ಶಿಲೆ","ಉಲ್ಕಾಶಿಲೆ"],
    byw:["ಬಿಲಿಯನ್ ವರ್ಷ"],myw:["ಮಿಲಿಯನ್ ವರ್ಷ"],kyw:["ಸಾವಿರ ವರ್ಷ"]}
}
});
})(window.TB);
