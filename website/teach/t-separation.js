// Separation Techniques (evaporation, filtration & decantation, chromatography, distillation) — STEM Arcade Teacher Board topic. One file = one
// topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,pick}=TB;
const ID='separation', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.s1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return []; }
// school model: present P = m × w ÷ 100; progress = min(1, t ÷ t_full); collected C = P × progress × (1 − loss ÷ 100); R = C ÷ P × 100
const DYES=[['#1e88e5',0.8],['#e53935',0.55],['#fdd835',0.3]];
const FR=[['c.gas','< 40 °C','#b3e5fc'],['c.petrol','40–200 °C','#fff59d'],['c.kero','180–260 °C','#ffcc80'],['c.diesel','250–350 °C','#ffab91'],['c.bitumen','> 350 °C','#5d4037']];
function full(p,ex){ const mp=p.m*p.w/100, pr=Math.min(1,p.t/ex.tf), mc=mp*pr*(1-p.loss/100); return {mp,pr,mc,R:mp>0?100*mc/mp:0}; }
const J='⁠', AGCL='Ag'+J+'Cl', AGBR='Ag'+J+'Br';
const LAS=[['pb','N'],['vi','S'],['red','N + S'],['wh','Cl'],['py','Br'],['ye','I']];   // Lassaigne's test: observation → element
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
TB.topic({
id:ID, subj:'chem', ord:15, short:"R = C ÷ P × 100 %",
hint:[],
route:[{re:'winnow|thresh|centrifug|churn|aventa|trilla|kjeldahl|lassaigne|carius|sodium fusion|separat|filter paper|decant|chromatograph|distil|sediment|separación|destilación|cromatograf|decantación', kw:'rb', s:6}],
formula:'R = C ÷ P × 100 %',
params:{ m:{l:'p.m',u:'g',min:0.5,max:5000,step:0.5,kind:'mass'}, w:{l:'p.w',u:'%',min:0.5,max:95,step:0.5}, t:{l:'p.t',u:'',min:0,max:120,step:1}, loss:{l:'p.loss',u:'%',min:0,max:50,step:1} },
examples:[
  {id:'salt',set:{m:1000,w:3.5,t:60,loss:5},tf:60},
  {id:'water',set:{m:1000,w:95,t:20,loss:10},tf:20},
  {id:'ink',set:{m:0.5,w:20,t:15,loss:20},tf:15},
  {id:'crude',set:{m:1000,w:25,t:90,loss:5},tf:90},
  {id:'kjeldahl',set:{m:1,w:3,t:30,loss:2},tf:30},
  {id:'farm',set:{m:5000,w:80,t:30,loss:5},tf:30},
  {id:'dairy',set:{m:1000,w:6,t:10,loss:10},tf:10}
],
calc(p){ return {}; },
vals(p,r,ex){ const f=full(p,ex), v=[[tx('v.meth'),tx('m.'+ex.id)],[tx('v.mp',{x:tx('x.'+ex.id)}),fmt(p.m)+' × '+fmt(p.w)+' % = '+fmt(f.mp)+' g'],[tx('v.pr'),fmt(100*f.pr)+' %'],
    [tx('v.mc'),fmt(f.mc)+' g'],[tx('v.R'),fmt(f.R)+' %']];
  if(ex.id==='ink') v.push([tx('v.front'),fmt(10*f.pr)+' cm · Rf 0.8 / 0.55 / 0.3']);
  if(ex.id==='crude') v.push([tx('v.frac'),'40–200 °C']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), f=full(p,ex), x=tx('x.'+ex.id), m=fmt(p.m), w=fmt(p.w), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ids=['salt','water','ink','crude','kjeldahl','farm','dairy'], what=S('w.'+(ids.includes(ex.id)?ex.id:'mix'));
  out.push(S(p.w<50?'haveOnly':'have',{m,what,w,x,t:fmt(p.t)}));
  if(ids.includes(ex.id)) out.push(S('how.'+ex.id));
  out.push(S('much',{x,m,w,mp:fmt(f.mp)}));
  const lost=p.loss>0?S('lostSome',{loss:fmt(p.loss)}):S('lostNone');
  out.push(p.t<=0?S('notYet')
    :(f.pr<1?S('partly',{t:fmt(p.t),pc:fmt(100*f.pr),lost}):S('done',{t:fmt(p.t),lost}))+' '+S('collect',{mc:fmt(f.mc),R:fmt(f.R),x}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const f=full(p,ex), x=tx('x.'+ex.id);
  return [tx('t1',{m:fmt(p.m),w:fmt(p.w),x,mp:fmt(f.mp),t:fmt(p.t),mc:fmt(f.mc),R:fmt(f.R)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id,{loss:fmt(p.loss)}),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const f=full(p,ex), pr=f.pr, ink=THEME.ink;
  const flame=(x,y,s)=>{ for(let k=0;k<3;k++){ const h=s*(26+8*Math.sin(t*10+k*2)); c.fillStyle=k===1?'#ffcc80':'#ff9800'; c.beginPath(); c.moveTo(x-10+k*10-6,y); c.lineTo(x-10+k*10,y-h); c.lineTo(x-10+k*10+6,y); c.fill(); } };
  const ax=20, aw=590; c.fillStyle=THEME.panel; rr(c,ax,16,aw,508,14); c.fill();
  if(ex.id==='salt'){ // evaporating dish on a tripod: water level falls, salt crystals grow
    const cx=300, cy=300; c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); c.moveTo(cx-90,cy+20); c.lineTo(cx-110,cy+170); c.moveTo(cx+90,cy+20); c.lineTo(cx+110,cy+170); c.moveTo(cx,cy+20); c.lineTo(cx,cy+170); c.stroke();
    c.fillStyle='#90a4ae'; c.fillRect(cx-100,cy+14,200,8); flame(cx,cy+150,1.2); c.fillStyle='#455a64'; c.fillRect(cx-16,cy+150,32,24);
    c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(cx,cy-10,130,40,0,0,Math.PI); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.ellipse(cx,cy-10,130,12,0,0,7); c.stroke();
    const lev=1-pr; if(lev>0.02){ c.fillStyle='rgba(100,180,255,0.6)'; c.beginPath(); c.ellipse(cx,cy+4,120*Math.sqrt(lev),14*Math.sqrt(lev),0,0,7); c.fill(); }
    const nc=Math.round(4+40*pr); c.fillStyle='#ffffff'; for(let k=0;k<nc;k++){ const a=k*2.4, rr0=8+((k*37)%90); c.fillRect(cx+Math.cos(a)*rr0*1.1-3,cy+8+Math.sin(a)*rr0*0.15-3,6,6); }
    if(pr<1) for(let k=0;k<7;k++){ const u=(t*0.5+k/7)%1; c.strokeStyle=`rgba(200,220,255,${0.7-0.6*u})`; c.lineWidth=3; c.beginPath(); c.arc(cx-80+k*27+8*Math.sin(t*2+k),cy-30-u*170,6+10*u,0,7); c.stroke(); }
    label(c,tx('c.vapour'),cx,90,THEME.vel,15); label(c,tx('c.crystals'),cx,cy+48,ink,14); }
  else if(ex.id==='water'){ // decant the muddy water, then filter it; clear filtrate drips into the beaker
    c.fillStyle='rgba(141,110,99,0.7)'; c.save(); c.translate(130,130); c.rotate(0.5); c.fillRect(-50,-40,100,130); c.fillStyle='#5d4037'; c.fillRect(-50,60,100,30); c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(-50,-60,100,150); c.restore();
    const pour=(t*0.8)%1; c.fillStyle='rgba(141,110,99,0.75)'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(205+k*12,100+k*18+pour*10,5,0,7); c.fill(); }
    const fx=320, fy=150; c.fillStyle='rgba(141,110,99,0.55)'; c.beginPath(); c.moveTo(fx-90,fy); c.lineTo(fx+90,fy); c.lineTo(fx+12,fy+110); c.lineTo(fx-12,fy+110); c.closePath(); c.fill();
    c.fillStyle='#f5f5f5'; c.beginPath(); c.moveTo(fx-80,fy+8); c.lineTo(fx+80,fy+8); c.lineTo(fx,fy+105); c.closePath(); c.globalAlpha=0.35; c.fill(); c.globalAlpha=1;
    c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(fx-12-30*pr,fy+90-30*pr); c.lineTo(fx+12+30*pr,fy+90-30*pr); c.lineTo(fx,fy+108); c.closePath(); c.fill();
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(fx-95,fy-4); c.lineTo(fx-8,fy+110); c.lineTo(fx-8,fy+170); c.moveTo(fx+95,fy-4); c.lineTo(fx+8,fy+110); c.lineTo(fx+8,fy+170); c.stroke();
    if(pr<1) for(let k=0;k<3;k++){ const u=(t*1.4+k/3)%1; c.fillStyle='rgba(120,200,255,0.9)'; c.beginPath(); c.arc(fx,fy+175+u*80,4,0,7); c.fill(); }
    c.fillStyle='rgba(120,200,255,0.5)'; c.fillRect(fx-70,480-150*pr,140,150*pr); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(fx-74,320); c.lineTo(fx-74,482); c.lineTo(fx+74,482); c.lineTo(fx+74,320); c.stroke();
    label(c,tx('c.decant'),130,48,THEME.fric,14); label(c,tx('c.residue'),fx+150,fy+70,'#a1887f',14); label(c,tx('c.filtrate'),fx+170,440,THEME.vel,14); }
  else if(ex.id==='ink'){ // paper chromatography: the solvent front rises and carries each dye a different distance
    const px=230, pw=140, base=440, top=90, front=base-(base-top-30)*pr, wig=3*Math.sin(t*3);
    c.fillStyle='rgba(120,200,255,0.3)'; c.fillRect(170,450,260,60); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(170,330); c.lineTo(170,512); c.lineTo(430,512); c.lineTo(430,330); c.stroke();
    c.fillStyle='#fafafa'; c.fillRect(px,top,pw,base-top+60); c.fillStyle='rgba(120,200,255,0.35)'; c.fillRect(px,front+wig,pw,base+60-front-wig);
    c.strokeStyle=THEME.muted; c.setLineDash([5,4]); c.lineWidth=2; c.beginPath(); c.moveTo(px,base); c.lineTo(px+pw,base); c.stroke(); c.beginPath(); c.moveTo(px,front+wig); c.lineTo(px+pw,front+wig); c.stroke(); c.setLineDash([]);
    c.fillStyle='#333'; c.beginPath(); c.arc(px+pw/2,base,6,0,7); c.fill();
    DYES.forEach(([col,rf],i)=>{ const y=base-(base-front)*rf; c.fillStyle=col; c.globalAlpha=0.85; c.beginPath(); c.ellipse(px+pw/2,y,14,9,0,0,7); c.fill(); c.globalAlpha=1; label(c,'Rf '+rf,px+pw+12+i*0,y,col,13,'left'); });
    label(c,tx('c.front')+' '+fmt(10*pr)+' cm',px-10,front-14,THEME.vel,13,'right'); label(c,tx('c.base'),px-10,base,THEME.muted,13,'right'); }
  else if(ex.id==='kjeldahl'){ // Kjeldahl: digest with conc. H₂SO₄, then NaOH frees NH₃, which is distilled into a measured volume of acid
    const fx=170, fy=330; flame(fx,fy+92,1); c.fillStyle='rgba(255,224,178,0.55)'; c.beginPath(); c.arc(fx,fy+40,52,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.arc(fx,fy+40,52,0,7); c.stroke();
    c.fillStyle='rgba(255,224,178,0.25)'; c.fillRect(fx-12,fy-170,24,162); c.strokeRect(fx-12,fy-170,24,162);
    c.strokeStyle='#90a4ae'; c.lineWidth=6; c.beginPath(); c.moveTo(fx,fy-170); c.lineTo(fx,fy-200); c.lineTo(fx+220,fy-200); c.lineTo(fx+220,fy+10); c.stroke();
    for(let k=0;k<4;k++){ const u=(t*0.5+k/4)%1; c.fillStyle='rgba(206,147,216,0.9)'; c.beginPath(); c.arc(fx+220*Math.min(1,u*2),u<0.5?fy-200:fy-200+(u-0.5)*2*200,5,0,7); c.fill(); }
    const bx=fx+170, by=fy+10; c.fillStyle='rgba(129,212,250,0.35)'; c.fillRect(bx,by+90-80*(0.4+0.6*pr),100,80*(0.4+0.6*pr)); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+90); c.lineTo(bx+100,by+90); c.lineTo(bx+100,by); c.stroke();
    for(let k=0;k<5;k++){ const u=(t*0.9+k/5)%1; c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=1.5; c.beginPath(); c.arc(bx+50+((k*13)%30)-15,by+86-u*60,3,0,7); c.stroke(); }
    label(c,tx('c.digest'),fx,fy+150,THEME.fric,14); label(c,'NH₃ →',fx+110,fy-224,'#ce93d8',15); label(c,tx('c.acid'),bx+50,by+116,THEME.vel,14); }
  else if(ex.id==='farm'){ // threshing, winnowing (wind blows the light husk away) and sieving; hand-picking the stones
    const wx=200, wy=110; c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(wx-70,wy); c.lineTo(wx+70,wy); c.lineTo(wx+40,wy+40); c.lineTo(wx-40,wy+40); c.closePath(); c.fill();
    for(let k=0;k<5;k++){ const u=(t*0.6+k/5)%1; arrow(c,40,180+k*18,40+120*u+40,180+k*18,THEME.vel,'',2); }
    for(let k=0;k<14;k++){ const u=(t*0.8+k/14)%1, y=wy+40+u*260; c.fillStyle='#e0b050'; c.beginPath(); c.ellipse(wx-6+((k*7)%12),y,4,6,0,0,7); c.fill();
      const hx=wx+u*220, hy=wy+40+u*200; c.fillStyle='rgba(215,204,160,0.8)'; c.fillRect(hx+((k*13)%20),hy,8,3); }
    const hp=30+60*pr; c.fillStyle='#e0b050'; c.beginPath(); c.moveTo(wx-80,450); c.quadraticCurveTo(wx,450-hp,wx+80,450); c.fill();
    c.fillStyle='rgba(215,204,160,0.9)'; c.beginPath(); c.moveTo(wx+170,450); c.quadraticCurveTo(wx+230,430,wx+290,450); c.fill();
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.ellipse(470,250,70,16,0,0,7); c.stroke(); for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(470+k*18,236); c.lineTo(470+k*18,264); c.stroke(); }
    for(let k=0;k<4;k++){ const u=(t*0.7+k/4)%1; c.fillStyle='#d7ccc8'; c.beginPath(); c.arc(450+k*12,266+u*90,3,0,7); c.fill(); }
    c.fillStyle='#757575'; [[110,470],[150,474]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,7,0,7); c.fill(); });
    label(c,tx('c.winnow'),wx,60,THEME.gold,14); label(c,tx('c.husk'),wx+240,480,THEME.muted,13); label(c,tx('c.grain'),wx,490,'#e0b050',13); label(c,tx('c.sieve'),470,200,ink,13); }
  else if(ex.id==='dairy'){ // a centrifuge spins tubes: heavier parts go to the bottom; a churner separates butter from buttermilk
    const cx=200, cy=250, R0=110, a0=t>=999?0:t*6; c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R0+20,0,7); c.stroke();
    for(let k=0;k<4;k++){ const a=a0+k*Math.PI/2; c.save(); c.translate(cx+Math.cos(a)*R0*0.55,cy+Math.sin(a)*R0*0.55); c.rotate(a);
      c.fillStyle='#fff8e1'; c.fillRect(-36,-10,72,20); c.fillStyle='#ffe082'; c.fillRect(-36,-10,72*0.5*(1-0.6*pr)+10*pr,20); c.fillStyle='#fafafa'; c.fillRect(36-36*pr*0.6,-10,36*pr*0.6,20); c.strokeStyle=ink; c.lineWidth=1.5; c.strokeRect(-36,-10,72,20); c.restore(); }
    c.fillStyle=ink; c.beginPath(); c.arc(cx,cy,8,0,7); c.fill();
    const bx=460, by=200; c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(bx-60,by); c.lineTo(bx+60,by); c.lineTo(bx+50,by+160); c.lineTo(bx-50,by+160); c.closePath(); c.fill(); c.fillStyle='#fffde7'; c.fillRect(bx-52,by+20,104,134);
    for(let k=0;k<Math.round(4+16*pr);k++){ c.fillStyle='#fff176'; c.beginPath(); c.arc(bx-40+((k*23)%80),by+28+((k*7)%14),5,0,7); c.fill(); }
    c.strokeStyle='#5d4037'; c.lineWidth=6; const tw=12*Math.sin(t*8); c.beginPath(); c.moveTo(bx+tw,by-60); c.lineTo(bx+tw,by+120); c.stroke();
    label(c,tx('c.spin'),cx,70,THEME.gold,14); label(c,tx('c.cream'),cx,400,'#ffe082',13); label(c,tx('c.butter'),bx,by-80,ink,13); }
  else { // fractional distillation: crude oil heated, vapour rises, fractions leave at different heights
    const colx=250, colw=90, top=50, bot=400; c.fillStyle='#78909c'; rr(c,colx,top,colw,bot-top,12); c.fill(); c.strokeStyle=ink; c.lineWidth=2; rr(c,colx,top,colw,bot-top,12); c.stroke();
    const hot=c.createLinearGradient(0,top,0,bot); hot.addColorStop(0,'rgba(100,180,255,0.35)'); hot.addColorStop(1,'rgba(255,90,40,0.45)'); c.fillStyle=hot; c.fillRect(colx+6,top+6,colw-12,bot-top-12);
    FR.forEach(([k,range,col],i)=>{ const y=top+40+i*(bot-top-60)/4; c.strokeStyle='#cfd8dc'; c.lineWidth=2; c.beginPath(); c.moveTo(colx+6,y+12); c.lineTo(colx+colw-6,y+12); c.stroke();
      c.strokeStyle=col; c.lineWidth=6; c.beginPath(); c.moveTo(colx+colw,y); c.lineTo(colx+colw+50,y); c.stroke();
      const on=i===1; label(c,tx(k)+' · '+range,colx+colw+58,y,on?THEME.gold:ink,on?15:13,'left');
      if(i<4){ const u=(t*0.6+i*0.2)%1; c.fillStyle=col; c.beginPath(); c.arc(colx+colw+u*50,y,4,0,7); c.fill(); } });
    c.fillStyle='#3e2723'; c.beginPath(); c.arc(colx+colw/2,bot+40,50,0,7); c.fill(); flame(colx+colw/2,bot+118,0.9);
    for(let k=0;k<6;k++){ const u=(t*0.4+k/6)%1; c.fillStyle='rgba(255,255,255,'+(0.5-0.4*u)+')'; c.beginPath(); c.arc(colx+20+((k*29)%50),bot-u*(bot-top-20),5,0,7); c.fill(); }
    const rx=60, ry=200; c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(rx,ry,90,120); c.fillStyle='#fff59d'; c.fillRect(rx+2,ry+118-116*pr,86,116*pr);
    c.strokeStyle='#fff59d'; c.lineWidth=4; c.beginPath(); c.moveTo(rx+90,ry+20); c.lineTo(colx,top+40+(bot-top-60)/4); c.stroke();
    label(c,tx('c.petrol'),rx+45,ry-18,THEME.gold,14); label(c,tx('c.crude'),colx+colw/2,bot+40,'#ffccbc',14); }
  // numbers (right)
  const gx=626, gw=316; c.fillStyle=THEME.panel; rr(c,gx,16,gw,508,14); c.fill();
  c.fillStyle=THEME.gold; c.font='800 20px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('m.'+ex.id),gx+gw/2,44,gw-24);
  const rows=[[tx('c.present'),fmt(f.mp)+' g'],[tx('c.time'),fmt(p.t)+' '+tx('u.min')],[tx('c.lost'),fmt(p.loss)+' %'],[tx('c.collected'),fmt(f.mc)+' g']];
  c.font='700 15px '+CF; rows.forEach(([a,b],i)=>{ c.textAlign='left'; c.fillStyle=THEME.muted; c.fillText(a,gx+20,90+i*32,gw-130); c.textAlign='right'; c.fillStyle=ink; c.fillText(b,gx+gw-20,90+i*32,110); });
  // the % recovered gauge
  const cx=gx+gw/2, cy=345, R=86; c.lineWidth=18; c.strokeStyle=THEME.grid; c.beginPath(); c.arc(cx,cy,R,Math.PI,2*Math.PI); c.stroke();
  const shown=f.R*(t>=999?1:clamp(0.6+0.4*((t%4)/2),0,1)); c.strokeStyle=THEME.good; c.beginPath(); c.arc(cx,cy,R,Math.PI,Math.PI+Math.PI*clamp(shown/100,0,1)); c.stroke();
  c.fillStyle=THEME.good; c.font='800 30px '+CF; c.textAlign='center'; c.fillText(fmt(f.R)+' %',cx,cy-20); c.fillStyle=ink; c.font='800 15px '+CF; c.fillText(tx('c.R'),cx,cy+22,gw-30);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('c.prog',{p:fmt(100*pr)}),cx,cy+60,gw-30);
  c.fillStyle=THEME.fric; c.fillText(tx('c.safe.'+ex.id),cx,cy+150,gw-24); c.textBaseline='alphabetic';
},
problems(p,r,ex){ const f=full(p,ex), x=tx('x.'+ex.id);
  const cur={from:true,q:tx('q1',{m:fmt(p.m),w:fmt(p.w),x,t:fmt(p.t),loss:fmt(p.loss),tf:ex.tf}),
    steps:[`P = ${fmt(p.m)} × ${fmt(p.w)} ÷ 100 = ${fmt(f.mp)} g`,tx('s1b',{t:fmt(p.t),tf:ex.tf,pr:fmt(100*f.pr)}),`C = ${fmt(f.mp)} × ${fmt(f.pr,3)} × (1 − ${fmt(p.loss)} ÷ 100) = ${fmt(f.mc)} g`,`R = ${fmt(f.mc)} ÷ ${fmt(f.mp)} × 100 = ${fmt(f.R)} %`],
    ans:`${fmt(f.mc)} g · R = ${fmt(f.R)} %`};
  const V=pick([2,5,10,20]), cc=pick([30,35,40]), l=pick([0,5,10,20]), s0=V*cc, s1=s0*(1-l/100);
  const q2={q:tx('q2',{V,c:cc,l}),steps:[tx('s2a',{V,c:cc,s:fmt(s0)}),`${fmt(s0)} × (1 − ${l} ÷ 100) = ${fmt(s1)} g`],ans:`${fmt(s1)} g`};
  const sd=pick([8,10,12,15]), rf=pick([0.25,0.4,0.5,0.6,0.75,0.8]), dd=sd*rf;
  const q3={q:tx('q3',{s:sd,d:fmt(dd)}),steps:[tx('s3a'),`Rf = ${fmt(dd)} ÷ ${sd} = ${rf}`],ans:`Rf = ${rf}`};
  const m4=pick([20,40,50,80]), w4=pick([25,40,50]), k4=pick([0.8,0.85,0.9,0.95]), p4=m4*w4/100, g4=p4*k4;
  const q4={q:tx('q4',{m:m4,w:w4,g:fmt(g4)}),steps:[`P = ${m4} × ${w4} ÷ 100 = ${fmt(p4)} g`,`R = ${fmt(g4)} ÷ ${fmt(p4)} × 100 = ${fmt(100*k4)} %`],ans:`R = ${fmt(100*k4)} %`};
  const [m5,M5,V5]=pick([[0.5,0.5,10],[1,0.5,20],[0.5,0.1,20],[0.25,0.1,25],[1,0.1,30],[0.5,0.5,15]]), n5=2*M5*V5/1000, N5=100*14*n5/m5;
  const q5={q:tx('q5',{m:m5,M:M5,V:V5}),steps:[tx('s5a',{M:M5,V:V5,n:fmt(n5,4)}),`m(N) = ${fmt(n5,4)} × 14 = ${fmt(14*n5,4)} g`,`% N = ${fmt(14*n5,4)} ÷ ${m5} × 100 = ${fmt(N5)} %`],ans:`${fmt(N5)} % N`};
  const [s6,X6,A6,M6]=pick([[AGCL,'Cl',35.5,143.5],[AGBR,'Br',80,188]]), m6=pick([0.15,0.2,0.25]), w6=pick([0.1,0.12,0.2]), P6=100*A6/M6*w6/m6;
  const q6={q:tx('q6',{m:m6,w:w6,s:s6,X:X6}),steps:[tx('s6a',{s:s6,X:X6,A:A6,M:M6}),`% ${X6} = ${A6} ÷ ${M6} × ${w6} ÷ ${m6} × 100 = ${fmt(P6)} %`],ans:`${fmt(P6)} % ${X6}`};
  const [o7,e7]=pick(LAS);
  const q7={q:tx('q7',{o:tx('ob.'+o7)}),steps:[tx('s7a'),tx('s7b',{e:e7})],ans:e7};
  const k8=pick(['husk','stone','cream','blood','iron','butter','chaff']);
  const q8={q:tx('q8',{x:tx('mx.'+k8)}),steps:[tx('my.'+k8)],ans:tx('ma.'+k8)};
  q8.steps.unshift(tx('s8a'));
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW, pcs=[];
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='mass'){ setP('m',n.v*n.f*1000); }
    else if(n.kind==='volume'){ setP('m',n.v*n.f,tx('und.vol',{v:fmt(n.v*n.f)})); }
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; }
    else if(!n.kind&&starts(a,KW.litre)){ setP('m',n.v*1000,tx('und.vol',{v:fmt(n.v*1000)})); n.kind='used'; }
    else if(!n.kind&&starts(a,KW.minute)){ setP('t',n.v); n.kind='used'; }
    else if(!n.kind&&a.startsWith('%')){ pcs.push([n.v,x.has(a.slice(0,24),KW.lost)]); n.kind='used'; } });
  pcs.forEach(([v,lost])=>{ if(lost) setP('loss',v); else setP('w',v); }); },
tests:[
  ["en","making salt from 2 litres of sea water by evaporation","salt",{"m":2000}],
  ["en","purifying muddy drinking water: decant, then filter paper, 20 min","water",{"t":20}],
  ["en","separating the colours of ink by paper chromatography","ink",{}],
  ["en","fractional distillation of 1000 g crude oil, 25% petrol, 5% lost","crude",{"m":1000,"w":25,"loss":5}],
  ["es","sal de 5 litros de agua de mar por evaporación","salt",{"m":5000}],
  ["es","cromatografía de la tinta de un rotulador","ink",{}],
  ["hi","समुद्री जल से नमक: वाष्पन 3.5% नमक","salt",{"w":3.5}],
  ["hi","कच्चे तेल का प्रभाजी आसवन","crude",{}],
  ["te","బురద నీటిని వడపోత ద్వారా శుద్ధి చేయడం 30 నిమిషాలు","water",{"t":30}],
  ["te","ముడి చమురు అంశిక స్వేదనం","crude",{}],
  ["ta","கடல் நீரிலிருந்து உப்பு ஆவியாதல் மூலம் 2 லிட்டர்","salt",{"m":2000}],
  ["ta","மை வண்ணப்பிரிகை முறை","ink",{}],
  ["kn","ಕೆಸರು ನೀರನ್ನು ಸೋಸುವಿಕೆ ಮೂಲಕ ಶುದ್ಧೀಕರಣ","water",{}],
  ["kn","ಶಾಯಿಯ ಬಣ್ಣಗಳ ವರ್ಣರೇಖನ","ink",{}],
  ["en","Kjeldahl method: 1 g of milk powder with 3 % nitrogen","kjeldahl",{"m":1,"w":3}],
  ["es","método de Kjeldahl: 2 g de leche en polvo con 3 % de nitrógeno","kjeldahl",{"m":2,"w":3}],
  ["hi","केल्डाल विधि: 2 ग्राम दूध पाउडर में 3 % नाइट्रोजन","kjeldahl",{"m":2,"w":3}],
  ["te","కెల్డాల్ పద్ధతి: 2 గ్రాముల పాల పొడిలో 3 % నైట్రోజన్","kjeldahl",{"m":2,"w":3}],
  ["ta","கெல்டால் முறை: 2 கிராம் பால் பவுடரில் 3 % நைட்ரஜன்","kjeldahl",{"m":2,"w":3}],
  ["kn","ಕೆಲ್ಡಾಲ್ ವಿಧಾನ: 2 ಗ್ರಾಂ ಹಾಲಿನ ಪುಡಿಯಲ್ಲಿ 3 % ನೈಟ್ರೋಜನ್","kjeldahl",{"m":2,"w":3}],
  ["en","winnowing and sieving on a farm: 5000 g of threshed wheat","farm",{"m":5000}],
  ["es","aventar y tamizar en la granja: 5000 g de trigo trillado","farm",{"m":5000}],
  ["hi","खेत में थ्रेशिंग और फटकना: 5000 g गेहूँ से भूसा","farm",{"m":5000}],
  ["te","పొలంలో నూర్పిడి, తూర్పార: 5000 g గోధుమలు","farm",{"m":5000}],
  ["ta","வயலில் தூற்றுதல், சலித்தல்: 5000 g கோதுமை","farm",{"m":5000}],
  ["kn","ಹೊಲದಲ್ಲಿ ಒಕ್ಕಣೆ, ತೂರುವುದು: 5000 g ಗೋಧಿ","farm",{"m":5000}],
  ["en","dairy cream separator: centrifuge 1000 g of milk","dairy",{"m":1000}],
  ["es","separadora de nata de la lechería: centrifugar 1000 g de leche","dairy",{"m":1000}],
  ["hi","डेयरी में अपकेंद्री: 1000 g दूध से मलाई","dairy",{"m":1000}],
  ["te","డెయిరీ సెంట్రిఫ్యూజ్: 1000 g పాల నుండి మీగడ","dairy",{"m":1000}],
  ["ta","பால்பண்ணை மையவிலக்கி: 1000 g பாலிலிருந்து பாலாடை","dairy",{"m":1000}],
  ["kn","ಡೈರಿಯ ಕೇಂದ್ರಾಪಗಾಮಿ: 1000 g ಹಾಲಿನಿಂದ ಕೆನೆ","dairy",{"m":1000}]
],
i18n:{
 en:{
  "sw.w.salt":"sea water","sw.w.water":"muddy water","sw.w.ink":"ink","sw.w.crude":"crude oil","sw.w.kjeldahl":"milk powder","sw.w.farm":"harvested grain mixed with husk (the dry outer skin)","sw.w.dairy":"fresh milk","sw.w.mix":"mixture","sw.have":"We have {m} g (grams) of {what}. {w}% of it is the part we want: {x}. The process runs for {t} min.","sw.haveOnly":"We have {m} g (grams) of {what}. Only {w}% of it is the part we want: {x}. The process runs for {t} min.","sw.how.salt":"<b>Evaporation</b>: heat (or the sun) turns the water into vapour that floats away. Salt cannot, so it stays behind as crystals.","sw.how.water":"First let the mud sink and pour off the clear top (<b>decanting</b>). Then a <b>filter</b> paper, full of tiny holes, lets water through but stops the sand.","sw.how.ink":"<b>Chromatography</b>: water creeps up the paper and carries the colours. Each dye sticks to the paper differently, so each stops at its own height.","sw.how.crude":"<b>Distillation</b>: each liquid boils (turns to gas) at its own temperature. The tower is hot at the bottom and cool at the top, so each part turns back to liquid at its own height.","sw.how.kjeldahl":"The teacher heats the powder with strong acid in a safe cupboard. This turns its <b>nitrogen</b> (a part of protein) into ammonia gas, which is caught and measured.","sw.how.farm":"<b>Winnowing</b>: pour the mix from a height in the wind. The light husk blows aside; the heavy grain falls straight down.","sw.how.dairy":"A <b>centrifuge</b> spins the milk very fast. The heavier skimmed milk is flung outward; the light cream stays near the middle.","sw.much":"How much {x} is there? {m} × {w} ÷ 100 = <b>{mp} g</b>.","sw.lostSome":"{loss}% gets lost on the way (stuck, spilt or left behind)","sw.lostNone":"nothing is lost on the way","sw.notYet":"At 0 min the process has not started, so nothing is collected yet: <b>0%</b> recovered.","sw.partly":"After {t} min the job is only {pc}% done, and {lost}.","sw.done":"After {t} min the job is finished, and {lost}.","sw.collect":"So we collect <b>{mc} g</b>, which is {R}% of the {x}: this is the <b>recovery</b>.","sw.try":"Try it: drag the time slider and watch the amount collected grow.",
  "gb.s1":"Chromatography and polarity: Rf = distance moved by the spot ÷ distance moved by the solvent. On polar paper or silica, a polar dye clings to the surface (low Rf) while a less polar one travels with the solvent (high Rf). Distillation separates liquids by boiling point, which comes from their intermolecular forces.",
  "name":"Separation Techniques",
  "fsub":"R = % recovered, C = mass collected, P = mass present = mixture × share ÷ 100. Each method uses a difference: size (filtration), boiling point (evaporation, distillation) or how far a dye travels (chromatography)",
  "idea":"A mixture can be separated by a physical method because its parts keep their own properties. No method is perfect: some of the wanted part always stays behind or is lost, so we compare what we collect with what was there.",
  "p.m":"mass of mixture","p.w":"share of the wanted part","p.t":"time running (min)","p.loss":"lost on the way",
  "ex.salt":"🌊 Salt from sea water (evaporation)","ex.water":"🚰 Clean drinking water (decant + filter)","ex.ink":"🖊️ Colours in ink (chromatography)","ex.crude":"🛢️ Crude oil fractions (distillation)",
  "m.salt":"evaporation","m.water":"decantation + filtration","m.ink":"paper chromatography","m.crude":"fractional distillation",
  "x.salt":"salt","x.water":"water","x.ink":"dye","x.crude":"petrol",
  "v.meth":"method","v.mp":"{x} present","v.pr":"process finished","v.mc":"collected","v.R":"% recovered","v.front":"solvent front","v.frac":"petrol boils at",
  "u.min":"min",
  "t1":"{m} g of mixture with {w}% {x} holds {mp} g of {x}. After {t} min, {mc} g is collected: {R}% recovered.",
  "t2.salt":"Water boils away but salt does not, so heating (or the sun) leaves the salt behind as crystals.",
  "t2.water":"Mud settles first, so the clear top layer is poured off (decanting). The filter paper's tiny holes let water through but stop the sand.",
  "t2.ink":"Each dye sticks to the paper differently: the one that sticks least travels furthest with the solvent, so the colours spread out.",
  "t2.crude":"The column is hot at the bottom and cool at the top. Each fraction condenses at the height where the temperature falls below its boiling range.",
  "t3.salt":"Ask: can filtration get salt out of sea water? (No: dissolved salt passes through the paper. We must evaporate.)",
  "t3.water":"Ask: is filtered water safe to drink? (Not yet: germs and dissolved salts pass through. Boil it, or use chlorine or a purifier.)",
  "t3.ink":"Ask: a black pen gives blue, red and yellow spots. Is black ink one substance? (No: it is a mixture of dyes.)",
  "t3.crude":"Ask: why not just boil crude oil in one pot? (We would get everything at once. The column separates by boiling point.)",
  "t4.salt":"In salt pans on the coasts of Gujarat and Tamil Nadu the sun does the evaporating; it takes days. Here {loss}% of the salt is lost.",
  "t4.water":"Village water plants and home purifiers do the same steps: settle, filter, then kill germs. {loss}% of the water stays wet in the mud and paper.",
  "t4.ink":"Forensic labs use chromatography to compare inks, and food labs check colours. Use water or a little alcohol as the solvent; {loss}% of the dye stays on the paper.",
  "t4.crude":"Teacher note: never heat crude oil or petrol in class (fire risk). A refinery separates LPG, petrol, kerosene, diesel and bitumen this way; {loss}% is lost.",
  "c.vapour":"water vapour ↑","c.crystals":"salt crystals","c.decant":"1. decant","c.residue":"residue","c.filtrate":"filtrate","c.front":"solvent","c.base":"start line",
  "c.gas":"gas (LPG)","c.petrol":"petrol","c.kero":"kerosene","c.diesel":"diesel","c.bitumen":"bitumen","c.crude":"crude oil",
  "c.present":"present","c.time":"time","c.lost":"lost","c.collected":"collected","c.R":"% recovered","c.prog":"process {p}% finished",
  "c.safe.salt":"⚠ hot dish: use tongs","c.safe.water":"⚠ boil before drinking","c.safe.ink":"⚠ no flames near alcohol","c.safe.crude":"⚠ teacher demo only, no open flame",
  "und.vol":"{v} mL of water ≈ {v} g",
  "q1":"On the board: {m} g of mixture contains {w}% {x}. The process needs {tf} min in all and has run {t} min; {loss}% is lost. How much {x} is collected, and what % is recovered?",
  "s1b":"progress = {t} ÷ {tf} = {pr}% (at most 100%)",
  "q2":"Sea water has {c} g of salt in every litre. How much salt do you collect from {V} litres if {l}% is lost?",
  "s2a":"salt present = {V} × {c} = {s} g",
  "q3":"In a chromatogram the solvent moved {s} cm from the start line and a dye moved {d} cm. Find the Rf value of the dye.",
  "s3a":"Rf = distance moved by the dye ÷ distance moved by the solvent",
  "q4":"A student separates {m} g of a sand and salt mixture that is {w}% salt (dissolve, filter, evaporate) and gets {g} g of salt. What percentage is recovered?",
  "ex.kjeldahl":"🥛 Nitrogen in milk powder (Kjeldahl)",
  "m.kjeldahl":"Kjeldahl method",
  "x.kjeldahl":"nitrogen",
  "t2.kjeldahl":"Quantitative analysis: the food is heated with concentrated H₂SO₄, which turns its nitrogen into ammonium sulfate. NaOH then frees NH₃, which is passed into a measured volume of standard acid; titrating the leftover acid gives the nitrogen.",
  "t3.kjeldahl":"Ask: why do food labs measure nitrogen to find protein? (Proteins are about 16% nitrogen; fats and sugars have none.)",
  "t4.kjeldahl":"Dairies test milk this way, so watering down milk or adding fake nitrogen can be caught. Kjeldahl does not work for nitro, azo or ring nitrogen (as in pyridine). Here {loss}% of the ammonia is lost.",
  "c.safe.kjeldahl":"⚠ teacher only: hot conc. acid, fume hood",
  "ex.farm":"🌾 Farm: threshing, winnowing and sieving grain","ex.dairy":"🥛 Dairy: centrifuge and churning",
  "m.farm":"winnowing and sieving","m.dairy":"centrifugation","x.farm":"grain","x.dairy":"cream (milk fat)",
  "t2.farm":"Threshing beats the stalks so the grains come loose. Winnowing pours the mix from a height: the wind blows the light husk aside and the heavy grain falls straight down. Sieving lets fine flour or sand through and keeps bigger bits back.",
  "t3.farm":"Hand-picking removes stones and spoilt grains from rice or dal at home. A magnet pulls iron pieces out of a mixture: scrapyards use big electromagnets the same way.",
  "t4.farm":"Here {loss} % of the grain is lost with the husk or spilt. Combine harvesters now cut, thresh and winnow in one machine on large farms in India and the US.",
  "t2.dairy":"A centrifuge spins a mixture very fast: heavier parts are flung outwards to the bottom of each tube, lighter parts stay near the centre. In a dairy the light cream separates from the heavier skimmed milk.",
  "t3.dairy":"Hospitals spin blood samples in a centrifuge: red cells settle and the clear yellow plasma stays on top for tests. Churning curd or cream (with a mathani or a churner) makes the fat drops stick together as butter, leaving buttermilk.",
  "t4.dairy":"Here {loss} % of the fat stays in the skimmed milk. Washing machines use the same idea when they spin clothes dry.",
  "c.safe.farm":"⚠ dust: cover nose and mouth","c.safe.dairy":"⚠ never open a spinning centrifuge",
  "c.winnow":"winnowing in the wind","c.husk":"light husk","c.grain":"heavy grain","c.sieve":"sieve","c.spin":"spinning centrifuge","c.cream":"cream · skimmed milk","c.butter":"churning: butter",
  "q8":"Which method separates {x}?","s8a":"Ask what is different: size, weight, magnetism, or how they float or settle.",
  "mx.husk":"husk from grain","mx.stone":"small stones from rice","mx.cream":"cream from milk","mx.blood":"blood cells from plasma","mx.iron":"iron filings from sand","mx.butter":"butter from curd","mx.chaff":"flour from bran",
  "my.husk":"The husk is much lighter than the grain, so the wind carries it away.","my.stone":"Stones are few and easy to see.","my.cream":"Cream is lighter than skimmed milk; fast spinning separates them quickly.","my.blood":"Cells are heavier than plasma; spinning makes them settle.","my.iron":"Iron is magnetic; sand is not.","my.butter":"Shaking makes the fat drops join into lumps of butter.","my.chaff":"The bran pieces are bigger than the fine flour.",
  "ma.husk":"winnowing","ma.stone":"hand-picking","ma.cream":"centrifugation","ma.blood":"centrifugation","ma.iron":"a magnet","ma.butter":"churning","ma.chaff":"sieving",
  "c.digest":"sample + conc. H₂SO₄",
  "c.acid":"standard acid",
  "t5":"Lassaigne's test (qualitative): the teacher fuses the compound with sodium metal behind a safety screen, turning N, S and halogens into NaCN, Na₂S and NaX. Then N gives Prussian blue, S a violet colour with sodium nitroprusside, and halogens a precipitate with AgNO₃.",
  "t6":"Quantitative analysis: carbon and hydrogen are burnt to CO₂ and H₂O and weighed; nitrogen by the Dumas (N₂ gas volume) or Kjeldahl (NH₃) method; halogens and sulfur by the Carius method (heated with fuming HNO₃, weighed as AgX or BaSO₄).",
  "t7":"Purification methods: sublimation (camphor, naphthalene), crystallisation, simple, fractional, reduced-pressure and steam distillation, differential extraction with a separating funnel, and chromatography. Purity is checked by a sharp melting or boiling point.",
  "q5":"Kjeldahl: the ammonia from {m} g of an organic compound neutralises {V} mL of {M} M H₂SO₄. Find the percentage of nitrogen.",
  "s5a":"2NH₃ + H₂SO₄: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} mol",
  "q6":"Carius method: {m} g of an organic compound gives {w} g of {s}. Find the percentage of {X}.",
  "s6a":"In {s} ({M} g/mol) the share of {X} is {A} ÷ {M}",
  "q7":"Lassaigne's test: the sodium fusion extract {o}. Which element is present?",
  "ob.pb":"gives Prussian blue with FeSO₄ and acid",
  "ob.vi":"turns violet with sodium nitroprusside",
  "ob.red":"turns blood red with Fe³⁺",
  "ob.wh":"gives a white precipitate with AgNO₃, soluble in ammonia",
  "ob.py":"gives a pale yellow precipitate with AgNO₃, partly soluble in ammonia",
  "ob.ye":"gives a yellow precipitate with AgNO₃, insoluble in ammonia",
  "s7a":"Sodium fusion turns the element into an ion that a simple test detects",
  "s7b":"So the compound contains {e}"
 },
 es:{
  "sw.w.salt":"agua de mar","sw.w.water":"agua turbia","sw.w.ink":"tinta","sw.w.crude":"petróleo crudo","sw.w.kjeldahl":"leche en polvo","sw.w.farm":"grano cosechado mezclado con cascarilla (la piel seca de fuera)","sw.w.dairy":"leche fresca","sw.w.mix":"mezcla","sw.have":"Tenemos {m} g (gramos) de {what}. El {w}% es la parte que queremos: {x}. El proceso dura {t} min.","sw.haveOnly":"Tenemos {m} g (gramos) de {what}. Solo el {w}% es la parte que queremos: {x}. El proceso dura {t} min.","sw.how.salt":"<b>Evaporación</b>: el calor (o el sol) convierte el agua en vapor que se va flotando. La sal no puede, así que se queda como cristales.","sw.how.water":"Primero deja que el barro se hunda y vierte el agua clara de arriba (<b>decantar</b>). Luego un papel de <b>filtro</b>, lleno de agujeritos, deja pasar el agua pero frena la arena.","sw.how.ink":"<b>Cromatografía</b>: el agua sube poco a poco por el papel y arrastra los colores. Cada tinte se pega al papel de forma distinta, así que cada uno se para a su propia altura.","sw.how.crude":"<b>Destilación</b>: cada líquido hierve (se vuelve gas) a su propia temperatura. La torre está caliente abajo y fría arriba, así que cada parte vuelve a ser líquida a su propia altura.","sw.how.kjeldahl":"El docente calienta el polvo con un ácido fuerte en una vitrina de seguridad. Así su <b>nitrógeno</b> (una parte de la proteína) se convierte en gas amoníaco, que se recoge y se mide.","sw.how.farm":"<b>Aventar</b>: echa la mezcla desde lo alto cuando hay viento. La cascarilla ligera vuela a un lado; el grano pesado cae recto.","sw.how.dairy":"Una <b>centrífuga</b> hace girar la leche muy deprisa. La leche desnatada, más pesada, sale hacia fuera; la nata ligera se queda cerca del centro.","sw.much":"¿Qué cantidad de {x} hay? {m} × {w} ÷ 100 = <b>{mp} g</b>.","sw.lostSome":"se pierde un {loss}% por el camino (pegado, derramado o olvidado)","sw.lostNone":"no se pierde nada por el camino","sw.notYet":"A los 0 min el proceso no ha empezado, así que aún no se ha recogido nada: <b>0%</b> recuperado.","sw.partly":"A los {t} min el trabajo solo está hecho en un {pc}%, y {lost}.","sw.done":"A los {t} min el trabajo está terminado, y {lost}.","sw.collect":"Así que recogemos <b>{mc} g</b>, que es el {R}% del total de {x}: esta es la <b>recuperación</b>.","sw.try":"Pruébalo: arrastra el control del tiempo y mira cómo crece la cantidad recogida.",
  "gb.s1":"Cromatografía y polaridad: Rf = distancia recorrida por la mancha ÷ distancia recorrida por el disolvente. En papel o sílice polar, un colorante polar se adhiere a la superficie (Rf bajo) y uno menos polar viaja con el disolvente (Rf alto). La destilación separa líquidos por su punto de ebullición, que depende de sus fuerzas intermoleculares.",
  "name":"Técnicas de separación",
  "fsub":"R = % recuperado, C = masa recogida, P = masa presente = mezcla × proporción ÷ 100. Cada método usa una diferencia: tamaño (filtración), punto de ebullición (evaporación, destilación) o cuánto avanza un tinte (cromatografía)",
  "idea":"Una mezcla puede separarse por un método físico porque sus partes conservan sus propiedades. Ningún método es perfecto: parte de lo que queremos siempre se queda o se pierde, así que comparamos lo recogido con lo que había.",
  "p.m":"masa de la mezcla","p.w":"proporción de la parte deseada","p.t":"tiempo en marcha (min)","p.loss":"perdido en el proceso",
  "ex.salt":"🌊 Sal del agua de mar (evaporación)","ex.water":"🚰 Agua potable limpia (decantar + filtrar)","ex.ink":"🖊️ Colores de la tinta (cromatografía)","ex.crude":"🛢️ Fracciones del petróleo (destilación)",
  "m.salt":"evaporación","m.water":"decantación + filtración","m.ink":"cromatografía en papel","m.crude":"destilación fraccionada",
  "x.salt":"sal","x.water":"agua","x.ink":"tinte","x.crude":"gasolina",
  "v.meth":"método","v.mp":"{x} presente","v.pr":"proceso terminado","v.mc":"recogido","v.R":"% recuperado","v.front":"frente del disolvente","v.frac":"la gasolina hierve a",
  "u.min":"min",
  "t1":"{m} g de mezcla con {w}% de {x} contienen {mp} g de {x}. Tras {t} min se recogen {mc} g: {R}% recuperado.",
  "t2.salt":"El agua se evapora pero la sal no, así que al calentar (o con el sol) la sal queda en forma de cristales.",
  "t2.water":"El barro se asienta primero y se vierte la capa clara de arriba (decantar). Los poros del papel de filtro dejan pasar el agua pero retienen la arena.",
  "t2.ink":"Cada tinte se pega al papel de forma distinta: el que menos se pega avanza más con el disolvente, y los colores se separan.",
  "t2.crude":"La columna está caliente abajo y fría arriba. Cada fracción se condensa a la altura donde la temperatura baja de su rango de ebullición.",
  "t3.salt":"Pregunta: ¿se puede sacar la sal del agua de mar filtrando? (No: la sal disuelta atraviesa el papel. Hay que evaporar.)",
  "t3.water":"Pregunta: ¿el agua filtrada ya se puede beber? (Aún no: los microbios y las sales disueltas pasan. Hay que hervirla o usar cloro o un purificador.)",
  "t3.ink":"Pregunta: un rotulador negro da manchas azul, roja y amarilla. ¿La tinta negra es una sola sustancia? (No: es una mezcla de tintes.)",
  "t3.crude":"Pregunta: ¿por qué no hervir el petróleo en una olla? (Saldría todo junto. La columna separa por punto de ebullición.)",
  "t4.salt":"En las salinas de las costas de Gujarat y Tamil Nadu el sol hace la evaporación y tarda días. Aquí se pierde el {loss}% de la sal.",
  "t4.water":"Las plantas de agua de los pueblos y los purificadores caseros siguen los mismos pasos: asentar, filtrar y eliminar microbios. El {loss}% del agua queda en el barro y el papel.",
  "t4.ink":"Los laboratorios forenses comparan tintas con cromatografía y los de alimentos revisan colorantes. Usa agua o un poco de alcohol como disolvente; el {loss}% del tinte queda en el papel.",
  "t4.crude":"Nota para el docente: nunca calientes petróleo ni gasolina en clase (riesgo de incendio). Una refinería separa así GLP, gasolina, queroseno, diésel y asfalto; se pierde el {loss}%.",
  "c.vapour":"vapor de agua ↑","c.crystals":"cristales de sal","c.decant":"1. decantar","c.residue":"residuo","c.filtrate":"filtrado","c.front":"disolvente","c.base":"línea de inicio",
  "c.gas":"gas (GLP)","c.petrol":"gasolina","c.kero":"queroseno","c.diesel":"diésel","c.bitumen":"asfalto","c.crude":"petróleo crudo",
  "c.present":"presente","c.time":"tiempo","c.lost":"perdido","c.collected":"recogido","c.R":"% recuperado","c.prog":"proceso al {p}%",
  "c.safe.salt":"⚠ plato caliente: usa pinzas","c.safe.water":"⚠ hervir antes de beber","c.safe.ink":"⚠ sin llamas cerca del alcohol","c.safe.crude":"⚠ solo demostración del docente, sin llama",
  "und.vol":"{v} mL de agua ≈ {v} g",
  "q1":"En la pizarra: {m} g de mezcla contienen {w}% de {x}. El proceso necesita {tf} min en total y lleva {t} min; se pierde el {loss}%. ¿Cuánto {x} se recoge y qué % se recupera?",
  "s1b":"avance = {t} ÷ {tf} = {pr}% (como máximo 100%)",
  "q2":"El agua de mar tiene {c} g de sal por litro. ¿Cuánta sal recoges de {V} litros si se pierde el {l}%?",
  "s2a":"sal presente = {V} × {c} = {s} g",
  "q3":"En un cromatograma el disolvente avanzó {s} cm desde la línea de inicio y un tinte avanzó {d} cm. Halla el valor Rf del tinte.",
  "s3a":"Rf = distancia del tinte ÷ distancia del disolvente",
  "q4":"Un alumno separa {m} g de una mezcla de arena y sal con {w}% de sal (disolver, filtrar, evaporar) y obtiene {g} g de sal. ¿Qué porcentaje recupera?",
  "ex.kjeldahl":"🥛 Nitrógeno en leche en polvo (Kjeldahl)",
  "m.kjeldahl":"método de Kjeldahl",
  "x.kjeldahl":"nitrógeno",
  "t2.kjeldahl":"Análisis cuantitativo: el alimento se calienta con H₂SO₄ concentrado, que convierte su nitrógeno en sulfato de amonio. Luego el NaOH libera NH₃, que pasa a un volumen medido de ácido patrón; valorar el ácido sobrante da el nitrógeno.",
  "t3.kjeldahl":"Pregunta: ¿por qué los laboratorios miden nitrógeno para saber la proteína? (Las proteínas tienen cerca de un 16% de nitrógeno; grasas y azúcares, nada.)",
  "t4.kjeldahl":"Las lecherías analizan así la leche, de modo que se detecta si se agua o se le añade nitrógeno falso. Kjeldahl no sirve para nitrógeno nitro, azo o en anillo (como en la piridina). Aquí se pierde un {loss}% del amoníaco.",
  "c.safe.kjeldahl":"⚠ solo el profesor: ácido caliente, campana",
  "ex.farm":"🌾 Granja: trillar, aventar y tamizar el grano","ex.dairy":"🥛 Lechería: centrífuga y batido",
  "m.farm":"aventado y tamizado","m.dairy":"centrifugación","x.farm":"grano","x.dairy":"nata (grasa de la leche)",
  "t2.farm":"La trilla golpea los tallos para soltar los granos. Al aventar se deja caer la mezcla desde lo alto: el viento aparta la cascarilla ligera y el grano pesado cae recto. El tamiz deja pasar la harina o la arena fina y retiene los trozos grandes.",
  "t3.farm":"En casa se quitan a mano las piedras y los granos dañados del arroz o las lentejas. Un imán saca los trozos de hierro de una mezcla: los desguaces usan grandes electroimanes igual.",
  "t4.farm":"Aquí se pierde el {loss} % del grano con la cascarilla o derramado. Las cosechadoras cortan, trillan y avientan en una sola máquina en grandes granjas de la India y EE. UU.",
  "t2.dairy":"Una centrífuga hace girar una mezcla muy rápido: las partes más pesadas van al fondo de cada tubo y las ligeras quedan cerca del centro. En la lechería la nata ligera se separa de la leche desnatada, más pesada.",
  "t3.dairy":"En los hospitales se centrifuga la sangre: los glóbulos rojos se depositan y el plasma amarillo claro queda arriba para los análisis. Batir la cuajada o la nata une las gotas de grasa en mantequilla y deja suero de mantequilla.",
  "t4.dairy":"Aquí el {loss} % de la grasa queda en la leche desnatada. Las lavadoras usan la misma idea al centrifugar la ropa.",
  "c.safe.farm":"⚠ polvo: cubre nariz y boca","c.safe.dairy":"⚠ nunca abras una centrífuga en marcha",
  "c.winnow":"aventar al viento","c.husk":"cascarilla ligera","c.grain":"grano pesado","c.sieve":"tamiz","c.spin":"centrífuga girando","c.cream":"nata · leche desnatada","c.butter":"batido: mantequilla",
  "q8":"¿Qué método separa {x}?","s8a":"Pregunta qué es distinto: tamaño, peso, magnetismo o si flotan o se depositan.",
  "mx.husk":"la cascarilla del grano","mx.stone":"piedrecitas del arroz","mx.cream":"la nata de la leche","mx.blood":"las células de la sangre del plasma","mx.iron":"limaduras de hierro de la arena","mx.butter":"la mantequilla de la cuajada","mx.chaff":"la harina del salvado",
  "my.husk":"La cascarilla es mucho más ligera que el grano: el viento se la lleva.","my.stone":"Hay pocas piedras y se ven fácilmente.","my.cream":"La nata es más ligera que la leche desnatada; al girar rápido se separan pronto.","my.blood":"Las células pesan más que el plasma; al girar se depositan.","my.iron":"El hierro es magnético y la arena no.","my.butter":"Al agitar, las gotas de grasa se juntan en grumos de mantequilla.","my.chaff":"Los trozos de salvado son más grandes que la harina fina.",
  "ma.husk":"aventado","ma.stone":"separación a mano","ma.cream":"centrifugación","ma.blood":"centrifugación","ma.iron":"un imán","ma.butter":"batido","ma.chaff":"tamizado",
  "c.digest":"muestra + H₂SO₄ conc.",
  "c.acid":"ácido patrón",
  "t5":"Prueba de Lassaigne (cualitativa): el profesor funde el compuesto con sodio metálico tras una pantalla de seguridad, y N, S y halógenos pasan a NaCN, Na₂S y NaX. Después el N da azul de Prusia, el S un color violeta con nitroprusiato de sodio y los halógenos un precipitado con AgNO₃.",
  "t6":"Análisis cuantitativo: carbono e hidrógeno se queman a CO₂ y H₂O y se pesan; el nitrógeno por el método de Dumas (volumen de N₂) o de Kjeldahl (NH₃); halógenos y azufre por el método de Carius (calentando con HNO₃ fumante y pesando AgX o BaSO₄).",
  "t7":"Métodos de purificación: sublimación (alcanfor, naftaleno), cristalización, destilación simple, fraccionada, a presión reducida y por arrastre de vapor, extracción con embudo de decantación y cromatografía. La pureza se comprueba con un punto de fusión o de ebullición nítido.",
  "q5":"Kjeldahl: el amoníaco de {m} g de un compuesto orgánico neutraliza {V} mL de H₂SO₄ {M} M. Halla el porcentaje de nitrógeno.",
  "s5a":"cada H₂SO₄ neutraliza 2NH₃: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} mol",
  "q6":"Método de Carius: {m} g de un compuesto orgánico dan {w} g de {s}. Halla el porcentaje de {X}.",
  "s6a":"En el {s} ({M} g/mol) la parte de {X} es {A} ÷ {M}",
  "q7":"Prueba de Lassaigne: el extracto de fusión con sodio {o}. ¿Qué elemento hay?",
  "ob.pb":"da azul de Prusia con FeSO₄ y ácido",
  "ob.vi":"se vuelve violeta con nitroprusiato de sodio",
  "ob.red":"se vuelve rojo sangre con Fe³⁺",
  "ob.wh":"da un precipitado blanco con AgNO₃, soluble en amoníaco",
  "ob.py":"da un precipitado amarillo pálido con AgNO₃, algo soluble en amoníaco",
  "ob.ye":"da un precipitado amarillo con AgNO₃, insoluble en amoníaco",
  "s7a":"La fusión con sodio convierte el elemento en un ion que una prueba sencilla detecta",
  "s7b":"Así que el compuesto contiene {e}"
 },
 hi:{
  "sw.w.salt":"समुद्री जल","sw.w.water":"गंदला पानी","sw.w.ink":"स्याही","sw.w.crude":"कच्चा तेल","sw.w.kjeldahl":"दूध पाउडर","sw.w.farm":"भूसी (सूखा बाहरी छिलका) मिला कटा हुआ अनाज","sw.w.dairy":"ताज़ा दूध","sw.w.mix":"मिश्रण","sw.have":"हमारे पास {m} g (ग्राम) {what} है। इसका {w}% वह भाग है जो हमें चाहिए: {x}। प्रक्रिया {t} min चलती है।","sw.haveOnly":"हमारे पास {m} g (ग्राम) {what} है। इसका सिर्फ़ {w}% वह भाग है जो हमें चाहिए: {x}। प्रक्रिया {t} min चलती है।","sw.how.salt":"<b>वाष्पन</b>: गरमी (या धूप) पानी को भाप बना देती है जो उड़ जाती है। नमक नहीं उड़ सकता, इसलिए वह क्रिस्टल बनकर पीछे रह जाता है।","sw.how.water":"पहले मिट्टी को नीचे बैठने दीजिए और ऊपर का साफ़ पानी धीरे से उड़ेल लीजिए (<b>निथारना</b>)। फिर <b>फ़िल्टर</b> पेपर, जिसमें बहुत छोटे छेद होते हैं, पानी को जाने देता है पर रेत को रोक लेता है।","sw.how.ink":"<b>वर्णलेखन</b>: पानी कागज़ पर धीरे-धीरे चढ़ता है और रंगों को साथ ले जाता है। हर रंजक कागज़ से अलग तरह चिपकता है, इसलिए हर एक अपनी ऊँचाई पर रुकता है।","sw.how.crude":"<b>आसवन</b>: हर द्रव अपने तापमान पर उबलता (गैस बनता) है। मीनार नीचे गरम और ऊपर ठंडी होती है, इसलिए हर भाग अपनी ऊँचाई पर फिर से द्रव बन जाता है।","sw.how.kjeldahl":"शिक्षक पाउडर को तेज़ अम्ल के साथ एक सुरक्षित अलमारी में गरम करते हैं। इससे उसकी <b>नाइट्रोजन</b> (प्रोटीन का एक भाग) अमोनिया गैस बन जाती है, जिसे पकड़कर मापा जाता है।","sw.how.farm":"<b>फटकना</b>: मिश्रण को हवा में ऊँचाई से गिराइए। हल्की भूसी उड़कर एक तरफ़ चली जाती है; भारी अनाज सीधा नीचे गिरता है।","sw.how.dairy":"<b>अपकेंद्रण</b> यंत्र दूध को बहुत तेज़ घुमाता है। भारी मलाई-रहित दूध बाहर की ओर फेंका जाता है; हल्की मलाई बीच के पास रहती है।","sw.much":"कितना {x} है? {m} × {w} ÷ 100 = <b>{mp} g</b>।","sw.lostSome":"{loss}% रास्ते में खो जाता है (चिपककर, छलककर या पीछे छूटकर)","sw.lostNone":"रास्ते में कुछ नहीं खोता","sw.notYet":"0 min पर प्रक्रिया शुरू नहीं हुई है, इसलिए अभी कुछ एकत्रित नहीं हुआ: <b>0%</b> प्राप्ति।","sw.partly":"{t} min बाद काम सिर्फ़ {pc}% हुआ है, और {lost}।","sw.done":"{t} min बाद काम पूरा हो गया है, और {lost}।","sw.collect":"इसलिए हम <b>{mc} g</b> एकत्र करते हैं, जो कुल {x} का {R}% है: यही <b>प्राप्ति</b> है।","sw.try":"करके देखिए: समय वाला स्लाइडर खिसकाइए और एकत्रित मात्रा को बढ़ते देखिए।",
  "gb.s1":"वर्णलेखन और ध्रुवता: Rf = धब्बे द्वारा तय दूरी ÷ विलायक द्वारा तय दूरी। ध्रुवीय कागज़ या सिलिका पर ध्रुवीय रंजक सतह से चिपका रहता है (कम Rf), जबकि कम ध्रुवीय रंजक विलायक के साथ आगे बढ़ता है (अधिक Rf)। आसवन द्रवों को क्वथनांक से अलग करता है, जो उनके अंतराअणुक बलों पर निर्भर है।",
  "name":"पृथक्करण की विधियाँ",
  "fsub":"R = % प्राप्ति, C = एकत्रित द्रव्यमान, P = उपस्थित द्रव्यमान = मिश्रण × अंश ÷ 100। हर विधि किसी अंतर का उपयोग करती है: कणों का आकार (निस्यंदन), क्वथनांक (वाष्पन, आसवन) या रंजक कितनी दूर चलता है (वर्णलेखन)",
  "idea":"मिश्रण को भौतिक विधि से अलग किया जा सकता है क्योंकि उसके अवयव अपने गुण बनाए रखते हैं। कोई विधि पूर्ण नहीं: चाहे गए भाग का कुछ हिस्सा हमेशा पीछे छूटता या नष्ट होता है, इसलिए हम एकत्रित मात्रा की तुलना उपस्थित मात्रा से करते हैं।",
  "p.m":"मिश्रण का द्रव्यमान","p.w":"चाहे गए भाग का अंश","p.t":"चलने का समय (मिनट)","p.loss":"बीच में नष्ट",
  "ex.salt":"🌊 समुद्री जल से नमक (वाष्पन)","ex.water":"🚰 साफ़ पीने का पानी (निथारना + निस्यंदन)","ex.ink":"🖊️ स्याही के रंग (वर्णलेखन)","ex.crude":"🛢️ कच्चे तेल के प्रभाग (आसवन)",
  "m.salt":"वाष्पन","m.water":"निथारना + निस्यंदन","m.ink":"कागज़ वर्णलेखन","m.crude":"प्रभाजी आसवन",
  "x.salt":"नमक","x.water":"पानी","x.ink":"रंजक","x.crude":"पेट्रोल",
  "v.meth":"विधि","v.mp":"उपस्थित {x}","v.pr":"प्रक्रिया पूरी","v.mc":"एकत्रित","v.R":"% प्राप्ति","v.front":"विलायक अग्र","v.frac":"पेट्रोल का क्वथन",
  "u.min":"मिनट",
  "t1":"{m} g मिश्रण में {w}% {x} है, यानी {mp} g {x}। {t} मिनट बाद {mc} g एकत्र होता है: {R}% प्राप्ति।",
  "t2.salt":"पानी उबलकर उड़ जाता है पर नमक नहीं, इसलिए गरम करने (या धूप) से नमक क्रिस्टल के रूप में बचता है।",
  "t2.water":"मिट्टी पहले नीचे बैठ जाती है, इसलिए ऊपर का साफ़ पानी उड़ेल लेते हैं (निथारना)। फ़िल्टर पेपर के बारीक छिद्र पानी को जाने देते हैं पर रेत को रोकते हैं।",
  "t2.ink":"हर रंजक कागज़ से अलग ढंग से चिपकता है: जो सबसे कम चिपकता है वह विलायक के साथ सबसे दूर जाता है, इसलिए रंग अलग हो जाते हैं।",
  "t2.crude":"स्तंभ नीचे गरम और ऊपर ठंडा होता है। हर प्रभाग उस ऊँचाई पर संघनित होता है जहाँ ताप उसके क्वथन परास से नीचे गिरता है।",
  "t3.salt":"पूछिए: क्या निस्यंदन से समुद्री जल का नमक अलग हो सकता है? (नहीं: घुला नमक कागज़ से निकल जाता है। वाष्पन करना होगा।)",
  "t3.water":"पूछिए: क्या छना हुआ पानी पीने योग्य है? (अभी नहीं: कीटाणु और घुले लवण निकल जाते हैं। उबालें, या क्लोरीन या शोधक का उपयोग करें।)",
  "t3.ink":"पूछिए: काले पेन से नीला, लाल और पीला धब्बा बनता है। क्या काली स्याही एक ही पदार्थ है? (नहीं: यह रंजकों का मिश्रण है।)",
  "t3.crude":"पूछिए: कच्चे तेल को एक बर्तन में उबाल क्यों न दें? (सब एक साथ निकलेगा। स्तंभ क्वथनांक के अनुसार अलग करता है।)",
  "t4.salt":"गुजरात और तमिलनाडु के तटों की नमक क्यारियों में धूप वाष्पन करती है; इसमें कई दिन लगते हैं। यहाँ {loss}% नमक नष्ट होता है।",
  "t4.water":"गाँव के जल संयंत्र और घर के शोधक यही चरण करते हैं: बैठाना, छानना, फिर कीटाणु मारना। {loss}% पानी मिट्टी और कागज़ में रह जाता है।",
  "t4.ink":"फ़ॉरेंसिक प्रयोगशालाएँ वर्णलेखन से स्याहियों की तुलना करती हैं, और खाद्य प्रयोगशालाएँ रंग जाँचती हैं। विलायक के रूप में पानी या थोड़ा ऐल्कोहॉल लें; {loss}% रंजक कागज़ पर रह जाता है।",
  "t4.crude":"शिक्षक के लिए: कक्षा में कच्चा तेल या पेट्रोल कभी गरम न करें (आग का खतरा)। रिफ़ाइनरी इसी तरह एलपीजी, पेट्रोल, मिट्टी का तेल, डीज़ल और बिटुमेन अलग करती है; {loss}% नष्ट होता है।",
  "c.vapour":"जलवाष्प ↑","c.crystals":"नमक के क्रिस्टल","c.decant":"1. निथारना","c.residue":"अवशेष","c.filtrate":"निस्यंद","c.front":"विलायक","c.base":"आरंभ रेखा",
  "c.gas":"गैस (एलपीजी)","c.petrol":"पेट्रोल","c.kero":"मिट्टी का तेल","c.diesel":"डीज़ल","c.bitumen":"बिटुमेन","c.crude":"कच्चा तेल",
  "c.present":"उपस्थित","c.time":"समय","c.lost":"नष्ट","c.collected":"एकत्रित","c.R":"% प्राप्ति","c.prog":"प्रक्रिया {p}% पूरी",
  "c.safe.salt":"⚠ गरम प्याली: चिमटा लें","c.safe.water":"⚠ पीने से पहले उबालें","c.safe.ink":"⚠ ऐल्कोहॉल के पास आग नहीं","c.safe.crude":"⚠ केवल शिक्षक प्रदर्शन, खुली लौ नहीं",
  "und.vol":"{v} mL पानी ≈ {v} g",
  "q1":"बोर्ड पर: {m} g मिश्रण में {w}% {x} है। प्रक्रिया को कुल {tf} मिनट चाहिए और {t} मिनट चली है; {loss}% नष्ट होता है। कितना {x} एकत्र होगा और कितने % की प्राप्ति होगी?",
  "s1b":"प्रगति = {t} ÷ {tf} = {pr}% (अधिकतम 100%)",
  "q2":"समुद्री जल के हर लीटर में {c} g नमक है। {V} लीटर से कितना नमक मिलेगा यदि {l}% नष्ट हो?",
  "s2a":"उपस्थित नमक = {V} × {c} = {s} g",
  "q3":"एक वर्णलेख में विलायक आरंभ रेखा से {s} cm चला और एक रंजक {d} cm चला। रंजक का Rf मान ज्ञात कीजिए।",
  "s3a":"Rf = रंजक द्वारा चली दूरी ÷ विलायक द्वारा चली दूरी",
  "q4":"एक विद्यार्थी रेत और नमक के {m} g मिश्रण (जिसमें {w}% नमक है) को अलग करता है (घोलना, छानना, वाष्पन) और {g} g नमक पाता है। कितने प्रतिशत की प्राप्ति हुई?",
  "ex.kjeldahl":"🥛 दूध पाउडर में नाइट्रोजन (केल्डाल)",
  "m.kjeldahl":"केल्डाल विधि",
  "x.kjeldahl":"नाइट्रोजन",
  "t2.kjeldahl":"मात्रात्मक विश्लेषण: भोजन को सांद्र H₂SO₄ के साथ गरम किया जाता है, जो उसकी नाइट्रोजन को अमोनियम सल्फेट में बदल देता है। फिर Na⁠OH से NH₃ निकलती है, जिसे मापे गए मानक अम्ल में भेजा जाता है; बचे अम्ल का अनुमापन नाइट्रोजन बताता है।",
  "t3.kjeldahl":"पूछिए: प्रोटीन जानने के लिए प्रयोगशालाएँ नाइट्रोजन क्यों मापती हैं? (प्रोटीन में लगभग 16% नाइट्रोजन होती है; वसा और शर्करा में नहीं।)",
  "t4.kjeldahl":"डेयरियाँ दूध इसी तरह जाँचती हैं, ताकि पानी मिलाना या नकली नाइट्रोजन डालना पकड़ा जा सके। केल्डाल विधि नाइट्रो, एज़ो या वलय की नाइट्रोजन (जैसे पिरिडीन) पर काम नहीं करती। यहाँ {loss}% अमोनिया नष्ट होती है।",
  "c.safe.kjeldahl":"⚠ केवल शिक्षक: गरम सांद्र अम्ल, धूम-कक्ष",
  "ex.farm":"🌾 खेत: अनाज की थ्रेशिंग, फटकना और छानना","ex.dairy":"🥛 डेयरी: अपकेंद्रण और मथना",
  "m.farm":"फटकना और छानना","m.dairy":"अपकेंद्रण","x.farm":"अनाज","x.dairy":"मलाई (दूध की वसा)",
  "t2.farm":"थ्रेशिंग में डंठलों को पीटकर दाने अलग किए जाते हैं। फटकने (ओसाई) में मिश्रण को ऊँचाई से गिराते हैं: हवा हल्के भूसे को उड़ा ले जाती है और भारी दाने सीधे नीचे गिरते हैं। छलनी महीन आटा या रेत निकाल देती है और बड़े टुकड़े रोक लेती है।",
  "t3.farm":"घर में चावल या दाल से कंकड़ और खराब दाने हाथ से बीने जाते हैं। चुंबक मिश्रण से लोहे के टुकड़े खींच लेता है: कबाड़खाने इसी तरह बड़े विद्युत चुंबक प्रयोग करते हैं।",
  "t4.farm":"यहाँ {loss} % अनाज भूसे के साथ या बिखरकर नष्ट होता है। भारत और अमेरिका के बड़े खेतों में कंबाइन हार्वेस्टर एक ही मशीन में कटाई, थ्रेशिंग और ओसाई करते हैं।",
  "t2.dairy":"अपकेंद्री मिश्रण को बहुत तेज़ घुमाता है: भारी भाग हर नली के तल की ओर फेंके जाते हैं, हल्के भाग केंद्र के पास रहते हैं। डेयरी में हल्की मलाई भारी सप्रेटा दूध से अलग हो जाती है।",
  "t3.dairy":"अस्पतालों में रक्त के नमूने अपकेंद्री में घुमाए जाते हैं: लाल कोशिकाएँ नीचे बैठती हैं और साफ़ पीला प्लाज़्मा जाँच के लिए ऊपर रहता है। दही या मलाई मथने (मथानी से) से वसा की बूँदें जुड़कर मक्खन बनती हैं और छाछ बचती है।",
  "t4.dairy":"यहाँ {loss} % वसा सप्रेटा दूध में रह जाती है। वॉशिंग मशीन कपड़े सुखाने के लिए इसी तरह घुमाती है।",
  "c.safe.farm":"⚠ धूल: नाक और मुँह ढकें","c.safe.dairy":"⚠ घूमता अपकेंद्री कभी न खोलें",
  "c.winnow":"हवा में फटकना","c.husk":"हल्का भूसा","c.grain":"भारी दाने","c.sieve":"छलनी","c.spin":"घूमता अपकेंद्री","c.cream":"मलाई · सप्रेटा दूध","c.butter":"मथना: मक्खन",
  "q8":"{x} को किस विधि से अलग करेंगे?","s8a":"पूछिए क्या अलग है: आकार, भार, चुंबकीय गुण, या तैरना और बैठना।",
  "mx.husk":"अनाज से भूसा","mx.stone":"चावल से छोटे कंकड़","mx.cream":"दूध से मलाई","mx.blood":"प्लाज़्मा से रक्त कोशिकाएँ","mx.iron":"रेत से लोहे का बुरादा","mx.butter":"दही से मक्खन","mx.chaff":"चोकर से आटा",
  "my.husk":"भूसा दाने से बहुत हल्का है, इसलिए हवा उसे उड़ा ले जाती है।","my.stone":"कंकड़ कम हैं और आसानी से दिखते हैं।","my.cream":"मलाई सप्रेटा दूध से हल्की है; तेज़ घुमाने से जल्दी अलग होती है।","my.blood":"कोशिकाएँ प्लाज़्मा से भारी हैं; घुमाने पर नीचे बैठती हैं।","my.iron":"लोहा चुंबकीय है; रेत नहीं।","my.butter":"हिलाने से वसा की बूँदें मिलकर मक्खन के गोले बनाती हैं।","my.chaff":"चोकर के टुकड़े महीन आटे से बड़े हैं।",
  "ma.husk":"फटकना","ma.stone":"हाथ से बीनना","ma.cream":"अपकेंद्रण","ma.blood":"अपकेंद्रण","ma.iron":"चुंबक","ma.butter":"मथना","ma.chaff":"छानना",
  "c.digest":"नमूना + सांद्र H₂SO₄",
  "c.acid":"मानक अम्ल",
  "t5":"लैसें परीक्षण (गुणात्मक): शिक्षक सुरक्षा पर्दे के पीछे यौगिक को सोडियम धातु के साथ संगलित करते हैं, जिससे N, S और हैलोजन Na⁠CN, Na₂S और Na⁠X में बदल जाते हैं। फिर N प्रशियन नीला, S सोडियम नाइट्रोप्रुसाइड के साथ बैंगनी रंग, और हैलोजन Ag⁠NO₃ के साथ अवक्षेप देते हैं।",
  "t6":"मात्रात्मक विश्लेषण: कार्बन और हाइड्रोजन को जलाकर CO₂ और H₂O तौले जाते हैं; नाइट्रोजन ड्यूमा (N₂ गैस का आयतन) या केल्डाल (NH₃) विधि से; हैलोजन और सल्फर केरियस विधि से (धूमायमान H⁠NO₃ के साथ गरम करके Ag⁠X या Ba⁠SO₄ के रूप में तौलकर)।",
  "t7":"शोधन की विधियाँ: ऊर्ध्वपातन (कपूर, नैफ़्थलीन), क्रिस्टलन, साधारण, प्रभाजी, कम दाब पर और भाप आसवन, पृथक्कारी कीप से विभेदी निष्कर्षण, और वर्णलेखन। शुद्धता तीखे गलनांक या क्वथनांक से जाँची जाती है।",
  "q5":"केल्डाल: {m} g कार्बनिक यौगिक से निकली अमोनिया {M} M H₂SO₄ के {V} mL को उदासीन करती है। नाइट्रोजन का प्रतिशत ज्ञात कीजिए।",
  "s5a":"2NH₃ + H₂SO₄: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} मोल",
  "q6":"केरियस विधि: {m} g कार्बनिक यौगिक से {w} g {s} मिलता है। {X} का प्रतिशत ज्ञात कीजिए।",
  "s6a":"{s} ({M} g/मोल) में {X} का भाग {A} ÷ {M} है",
  "q7":"लैसें परीक्षण: सोडियम संगलन निष्कर्ष {o}। कौन सा तत्व उपस्थित है?",
  "ob.pb":"Fe⁠SO₄ और अम्ल के साथ प्रशियन नीला देता है",
  "ob.vi":"सोडियम नाइट्रोप्रुसाइड के साथ बैंगनी हो जाता है",
  "ob.red":"Fe³⁺ के साथ रक्त-लाल हो जाता है",
  "ob.wh":"Ag⁠NO₃ के साथ सफ़ेद अवक्षेप देता है, जो अमोनिया में घुलता है",
  "ob.py":"Ag⁠NO₃ के साथ हल्का पीला अवक्षेप देता है, जो अमोनिया में आंशिक घुलता है",
  "ob.ye":"Ag⁠NO₃ के साथ पीला अवक्षेप देता है, जो अमोनिया में नहीं घुलता",
  "s7a":"सोडियम संगलन तत्व को ऐसे आयन में बदलता है जिसे सरल परीक्षण पहचान लेता है",
  "s7b":"इसलिए यौगिक में {e} है"
 },
 te:{
  "sw.w.salt":"సముద్రపు నీరు","sw.w.water":"బురద నీరు","sw.w.ink":"సిరా","sw.w.crude":"ముడి చమురు","sw.w.kjeldahl":"పాల పొడి","sw.w.farm":"పొట్టు (బయటి ఎండు పొర) కలిసిన కోసిన ధాన్యం","sw.w.dairy":"తాజా పాలు","sw.w.mix":"మిశ్రమం","sw.have":"మన దగ్గర {m} g (గ్రాములు) {what} ఉంది. అందులో {w}% మనకు కావలసిన భాగం: {x}. ప్రక్రియ {t} min సాగుతుంది.","sw.haveOnly":"మన దగ్గర {m} g (గ్రాములు) {what} ఉంది. అందులో కేవలం {w}% మాత్రమే మనకు కావలసిన భాగం: {x}. ప్రక్రియ {t} min సాగుతుంది.","sw.how.salt":"<b>బాష్పీభవనం</b>: వేడి (లేదా ఎండ) నీటిని ఆవిరిగా మారుస్తుంది, అది ఎగిరిపోతుంది. ఉప్పు ఎగరలేదు, కాబట్టి స్ఫటికాలుగా మిగిలిపోతుంది.","sw.how.water":"ముందు బురదను అడుగుకు చేరనిచ్చి పైన ఉన్న తేట నీటిని ఒంపండి (<b>తేర్చడం</b>). తర్వాత చిన్న చిన్న రంధ్రాలున్న <b>వడపోత</b> కాగితం నీటిని పంపి ఇసుకను ఆపుతుంది.","sw.how.ink":"<b>క్రొమటోగ్రఫీ</b>: నీరు కాగితం మీద నెమ్మదిగా పైకి ఎక్కి రంగులను మోసుకెళ్తుంది. ఒక్కో రంగు కాగితానికి వేరేలా అంటుకుంటుంది, కాబట్టి ఒక్కోటి తన ఎత్తులో ఆగుతుంది.","sw.how.crude":"<b>స్వేదనం</b>: ప్రతి ద్రవం తన సొంత ఉష్ణోగ్రత వద్ద మరుగుతుంది (వాయువుగా మారుతుంది). గోపురం కింద వేడిగా, పైన చల్లగా ఉంటుంది, కాబట్టి ఒక్కో భాగం తన ఎత్తులో మళ్లీ ద్రవంగా మారుతుంది.","sw.how.kjeldahl":"ఉపాధ్యాయులు పొడిని గాఢ ఆమ్లంతో సురక్షిత అలమరలో వేడి చేస్తారు. దీనితో దానిలోని <b>నైట్రోజన్</b> (ప్రోటీన్‌లో ఒక భాగం) అమ్మోనియా వాయువుగా మారుతుంది, దాన్ని పట్టి కొలుస్తారు.","sw.how.farm":"<b>తూర్పార పట్టడం</b>: గాలిలో ఎత్తు నుంచి మిశ్రమాన్ని పోయండి. తేలికైన పొట్టు పక్కకు ఎగిరిపోతుంది; బరువైన ధాన్యం నేరుగా కింద పడుతుంది.","sw.how.dairy":"<b>సెంట్రిఫ్యూజ్</b> పాలను చాలా వేగంగా తిప్పుతుంది. బరువైన వెన్న తీసిన పాలు బయటికి విసిరివేయబడతాయి; తేలికైన మీగడ మధ్యలోనే ఉంటుంది.","sw.much":"{x} ఎంత ఉంది? {m} × {w} ÷ 100 = <b>{mp} g</b>.","sw.lostSome":"దారిలో {loss}% పోతుంది (అంటుకుని, ఒలికి లేదా మిగిలిపోయి)","sw.lostNone":"దారిలో ఏమీ పోదు","sw.notYet":"0 min వద్ద ప్రక్రియ ఇంకా మొదలవలేదు, కాబట్టి ఇంకా ఏమీ సేకరించలేదు: <b>0%</b> పొందినది.","sw.partly":"{t} min తర్వాత పని కేవలం {pc}% పూర్తయింది, ఇంకా {lost}.","sw.done":"{t} min తర్వాత పని పూర్తయింది, ఇంకా {lost}.","sw.collect":"కాబట్టి మనం <b>{mc} g</b> సేకరిస్తాం, అది మొత్తం {x} లో {R}%: ఇదే <b>పొందినది</b> (రికవరీ).","sw.try":"ప్రయత్నించండి: సమయం స్లైడర్‌ను లాగి సేకరించిన పరిమాణం పెరగడం చూడండి.",
  "gb.s1":"క్రొమటోగ్రఫీ, ధ్రువత: Rf = మచ్చ ప్రయాణించిన దూరం ÷ ద్రావణి ప్రయాణించిన దూరం. ధ్రువ కాగితం లేదా సిలికాపై ధ్రువ రంగు ఉపరితలానికి అంటుకుంటుంది (తక్కువ Rf), తక్కువ ధ్రువ రంగు ద్రావణితో ముందుకు వెళ్తుంది (ఎక్కువ Rf). స్వేదనం ద్రవాలను బాష్పీభవన స్థానంతో వేరుచేస్తుంది, అది వాటి అంతర అణు బలాలపై ఆధారపడుతుంది.",
  "name":"వేర్పాటు పద్ధతులు",
  "fsub":"R = % పొందినది, C = సేకరించిన ద్రవ్యరాశి, P = ఉన్న ద్రవ్యరాశి = మిశ్రమం × వాటా ÷ 100. ప్రతి పద్ధతి ఒక భేదాన్ని వాడుతుంది: కణ పరిమాణం (వడపోత), మరుగు స్థానం (బాష్పీభవనం, స్వేదనం) లేదా రంగు ఎంత దూరం కదులుతుంది (క్రొమటోగ్రఫీ)",
  "idea":"మిశ్రమంలోని అనుఘటకాలు తమ ధర్మాలను నిలుపుకుంటాయి కాబట్టి దాన్ని భౌతిక పద్ధతితో వేరుచేయవచ్చు. ఏ పద్ధతీ పరిపూర్ణం కాదు: కావలసిన భాగంలో కొంత ఎప్పుడూ మిగిలిపోతుంది లేదా పోతుంది, కాబట్టి సేకరించినదాన్ని ఉన్నదానితో పోలుస్తాం.",
  "p.m":"మిశ్రమ ద్రవ్యరాశి","p.w":"కావలసిన భాగం వాటా","p.t":"నడిచిన సమయం (నిమిషాలు)","p.loss":"మధ్యలో పోయినది",
  "ex.salt":"🌊 సముద్రపు నీటి నుండి ఉప్పు (బాష్పీభవనం)","ex.water":"🚰 శుభ్రమైన తాగునీరు (తేర్చడం + వడపోత)","ex.ink":"🖊️ సిరాలోని రంగులు (క్రొమటోగ్రఫీ)","ex.crude":"🛢️ ముడి చమురు అంశాలు (స్వేదనం)",
  "m.salt":"బాష్పీభవనం","m.water":"తేర్చడం + వడపోత","m.ink":"కాగితపు క్రొమటోగ్రఫీ","m.crude":"అంశిక స్వేదనం",
  "x.salt":"ఉప్పు","x.water":"నీరు","x.ink":"రంగు","x.crude":"పెట్రోల్",
  "v.meth":"పద్ధతి","v.mp":"ఉన్న {x}","v.pr":"పూర్తయిన ప్రక్రియ","v.mc":"సేకరించినది","v.R":"% పొందినది","v.front":"ద్రావణి అగ్రం","v.frac":"పెట్రోల్ మరుగు",
  "u.min":"నిమిషాలు",
  "t1":"{m} g మిశ్రమంలో {w}% {x} ఉంది, అంటే {mp} g {x}. {t} నిమిషాల తర్వాత {mc} g సేకరించాం: {R}% పొందాం.",
  "t2.salt":"నీరు ఆవిరైపోతుంది కానీ ఉప్పు కాదు, కాబట్టి వేడిచేస్తే (లేదా ఎండలో) ఉప్పు స్ఫటికాలుగా మిగులుతుంది.",
  "t2.water":"బురద ముందుగా అడుగున చేరుతుంది, కాబట్టి పైన తేటగా ఉన్న నీటిని వంపుతాం (తేర్చడం). వడపోత కాగితంలోని సూక్ష్మ రంధ్రాలు నీటిని వెళ్లనిస్తాయి కానీ ఇసుకను ఆపుతాయి.",
  "t2.ink":"ప్రతి రంగు కాగితానికి వేరుగా అంటుకుంటుంది: తక్కువగా అంటుకునేది ద్రావణితో ఎక్కువ దూరం వెళ్తుంది, కాబట్టి రంగులు విడిపోతాయి.",
  "t2.crude":"స్తంభం కింద వేడిగా, పైన చల్లగా ఉంటుంది. ప్రతి అంశం తన మరుగు పరిధి కంటే ఉష్ణోగ్రత తగ్గే ఎత్తులో ద్రవీభవిస్తుంది.",
  "t3.salt":"అడగండి: వడపోతతో సముద్రపు నీటి నుండి ఉప్పు వేరవుతుందా? (లేదు: కరిగిన ఉప్పు కాగితం గుండా వెళ్తుంది. బాష్పీభవనం చేయాలి.)",
  "t3.water":"అడగండి: వడపోసిన నీరు తాగడానికి సురక్షితమా? (ఇంకా కాదు: సూక్ష్మజీవులు, కరిగిన లవణాలు వెళ్లిపోతాయి. మరిగించండి, లేదా క్లోరిన్ లేదా శుద్ధి యంత్రం వాడండి.)",
  "t3.ink":"అడగండి: నల్ల పెన్ను నీలం, ఎరుపు, పసుపు మచ్చలు ఇస్తుంది. నల్ల సిరా ఒకే పదార్థమా? (కాదు: ఇది రంగుల మిశ్రమం.)",
  "t3.crude":"అడగండి: ముడి చమురును ఒకే పాత్రలో ఎందుకు మరిగించకూడదు? (అన్నీ ఒకేసారి వస్తాయి. స్తంభం మరుగు స్థానాన్ని బట్టి వేరుచేస్తుంది.)",
  "t4.salt":"గుజరాత్, తమిళనాడు తీరాల ఉప్పు మడుల్లో ఎండే బాష్పీభవనం చేస్తుంది; దానికి రోజులు పడుతుంది. ఇక్కడ {loss}% ఉప్పు పోతుంది.",
  "t4.water":"గ్రామ నీటి కేంద్రాలు, ఇంటి శుద్ధి యంత్రాలు ఇవే దశలు చేస్తాయి: తేర్చడం, వడపోయడం, తర్వాత సూక్ష్మజీవులను చంపడం. {loss}% నీరు బురదలో, కాగితంలో మిగిలిపోతుంది.",
  "t4.ink":"ఫోరెన్సిక్ ప్రయోగశాలలు సిరాలను పోల్చడానికి, ఆహార ప్రయోగశాలలు రంగులను పరీక్షించడానికి క్రొమటోగ్రఫీ వాడతాయి. ద్రావణిగా నీరు లేదా కొద్దిగా ఆల్కహాల్ వాడండి; {loss}% రంగు కాగితంపై మిగులుతుంది.",
  "t4.crude":"ఉపాధ్యాయులకు: తరగతిలో ముడి చమురు లేదా పెట్రోల్ ఎప్పుడూ వేడిచేయవద్దు (అగ్ని ప్రమాదం). శుద్ధి కర్మాగారం ఇలాగే ఎల్‌పీజీ, పెట్రోల్, కిరోసిన్, డీజిల్, తారు వేరుచేస్తుంది; {loss}% పోతుంది.",
  "c.vapour":"నీటి ఆవిరి ↑","c.crystals":"ఉప్పు స్ఫటికాలు","c.decant":"1. తేర్చడం","c.residue":"అవశేషం","c.filtrate":"వడపోసిన ద్రవం","c.front":"ద్రావణి","c.base":"ప్రారంభ రేఖ",
  "c.gas":"వాయువు (ఎల్‌పీజీ)","c.petrol":"పెట్రోల్","c.kero":"కిరోసిన్","c.diesel":"డీజిల్","c.bitumen":"తారు","c.crude":"ముడి చమురు",
  "c.present":"ఉన్నది","c.time":"సమయం","c.lost":"పోయినది","c.collected":"సేకరించినది","c.R":"% పొందినది","c.prog":"ప్రక్రియ {p}% పూర్తి",
  "c.safe.salt":"⚠ వేడి పాత్ర: పట్టకారు వాడండి","c.safe.water":"⚠ తాగే ముందు మరిగించండి","c.safe.ink":"⚠ ఆల్కహాల్ దగ్గర మంట వద్దు","c.safe.crude":"⚠ ఉపాధ్యాయ ప్రదర్శన మాత్రమే, మంట వద్దు",
  "und.vol":"{v} mL నీరు ≈ {v} g",
  "q1":"బోర్డుపై: {m} g మిశ్రమంలో {w}% {x} ఉంది. ప్రక్రియకు మొత్తం {tf} నిమిషాలు కావాలి, {t} నిమిషాలు నడిచింది; {loss}% పోతుంది. ఎంత {x} సేకరిస్తాం, ఎంత % పొందుతాం?",
  "s1b":"పురోగతి = {t} ÷ {tf} = {pr}% (గరిష్ఠం 100%)",
  "q2":"సముద్రపు నీటిలో ప్రతి లీటరుకు {c} g ఉప్పు ఉంది. {l}% పోతే {V} లీటర్ల నుండి ఎంత ఉప్పు సేకరిస్తాం?",
  "s2a":"ఉన్న ఉప్పు = {V} × {c} = {s} g",
  "q3":"ఒక క్రొమటోగ్రామ్‌లో ద్రావణి ప్రారంభ రేఖ నుండి {s} cm, ఒక రంగు {d} cm కదిలాయి. ఆ రంగు Rf విలువ కనుగొనండి.",
  "s3a":"Rf = రంగు కదిలిన దూరం ÷ ద్రావణి కదిలిన దూరం",
  "q4":"ఒక విద్యార్థి {w}% ఉప్పు ఉన్న {m} g ఇసుక-ఉప్పు మిశ్రమాన్ని వేరుచేసి (కరిగించడం, వడపోయడం, బాష్పీభవనం) {g} g ఉప్పు పొందాడు. ఎంత శాతం పొందాడు?",
  "ex.kjeldahl":"🥛 పాల పొడిలో నైట్రోజన్ (కెల్డాల్)",
  "m.kjeldahl":"కెల్డాల్ పద్ధతి",
  "x.kjeldahl":"నైట్రోజన్",
  "t2.kjeldahl":"పరిమాణాత్మక విశ్లేషణ: ఆహారాన్ని గాఢ H₂SO₄ తో వేడి చేస్తారు, అది నైట్రోజన్‌ను అమ్మోనియం సల్ఫేట్‌గా మారుస్తుంది. తర్వాత Na⁠OH NH₃ ను విడుదల చేస్తుంది, దానిని కొలిచిన ప్రమాణ ఆమ్లంలోకి పంపుతారు; మిగిలిన ఆమ్లాన్ని టైట్రేట్ చేస్తే నైట్రోజన్ తెలుస్తుంది.",
  "t3.kjeldahl":"అడగండి: ప్రోటీన్ కోసం ప్రయోగశాలలు నైట్రోజన్‌ను ఎందుకు కొలుస్తాయి? (ప్రోటీన్లలో సుమారు 16% నైట్రోజన్ ఉంటుంది; కొవ్వులు, చక్కెరల్లో ఉండదు.)",
  "t4.kjeldahl":"డెయిరీలు పాలను ఇలాగే పరీక్షిస్తాయి, కాబట్టి నీరు కలపడం లేదా నకిలీ నైట్రోజన్ వేయడం బయటపడుతుంది. నైట్రో, అజో లేదా వలయ నైట్రోజన్ (పిరిడిన్ లాంటివి) కి కెల్డాల్ పనిచేయదు. ఇక్కడ {loss}% అమ్మోనియా పోతుంది.",
  "c.safe.kjeldahl":"⚠ ఉపాధ్యాయుడు మాత్రమే: వేడి గాఢ ఆమ్లం, ధూమ గది",
  "ex.farm":"🌾 పొలం: నూర్పిడి, తూర్పార పట్టడం, జల్లెడ పట్టడం","ex.dairy":"🥛 డెయిరీ: సెంట్రిఫ్యూజ్, చిలకడం",
  "m.farm":"తూర్పార, జల్లెడ","m.dairy":"అపకేంద్రణం","x.farm":"ధాన్యం","x.dairy":"మీగడ (పాల కొవ్వు)",
  "t2.farm":"నూర్పిడిలో కంకులను కొట్టి గింజలను విడదీస్తారు. తూర్పార పట్టడంలో మిశ్రమాన్ని ఎత్తు నుండి పోస్తారు: గాలి తేలికైన పొట్టును పక్కకు తీసుకెళ్తుంది, బరువైన గింజలు నేరుగా కింద పడతాయి. జల్లెడ సన్నని పిండి లేదా ఇసుకను వదిలి పెద్ద ముక్కలను ఆపుతుంది.",
  "t3.farm":"ఇంట్లో బియ్యం లేదా పప్పు నుండి రాళ్లు, పాడైన గింజలను చేతితో ఏరుతారు. అయస్కాంతం మిశ్రమం నుండి ఇనుప ముక్కలను లాగుతుంది: పాత సామాన్ల దుకాణాలు పెద్ద విద్యుదయస్కాంతాలను ఇలాగే వాడతాయి.",
  "t4.farm":"ఇక్కడ {loss} % ధాన్యం పొట్టుతో లేదా చిందిపోయి నష్టమవుతుంది. భారత్, అమెరికాల్లోని పెద్ద పొలాల్లో కంబైన్ హార్వెస్టర్లు కోత, నూర్పిడి, తూర్పార ఒకే యంత్రంలో చేస్తాయి.",
  "t2.dairy":"సెంట్రిఫ్యూజ్ మిశ్రమాన్ని చాలా వేగంగా తిప్పుతుంది: బరువైన భాగాలు ప్రతి గొట్టం అడుగుకు విసిరివేయబడతాయి, తేలికైనవి కేంద్రం దగ్గర ఉంటాయి. డెయిరీలో తేలికైన మీగడ బరువైన వెన్న తీసిన పాల నుండి వేరవుతుంది.",
  "t3.dairy":"ఆసుపత్రుల్లో రక్త నమూనాలను సెంట్రిఫ్యూజ్‌లో తిప్పుతారు: ఎర్ర కణాలు అడుగుకు చేరతాయి, తేటైన పసుపు ప్లాస్మా పరీక్షల కోసం పైన ఉంటుంది. పెరుగు లేదా మీగడను చిలికితే (కవ్వంతో) కొవ్వు బిందువులు కలిసి వెన్న అవుతుంది, మజ్జిగ మిగులుతుంది.",
  "t4.dairy":"ఇక్కడ {loss} % కొవ్వు వెన్న తీసిన పాలలోనే ఉండిపోతుంది. వాషింగ్ మెషిన్ బట్టలను ఆరబెట్టడానికి ఇదే విధంగా తిప్పుతుంది.",
  "c.safe.farm":"⚠ దుమ్ము: ముక్కు, నోరు కప్పుకోండి","c.safe.dairy":"⚠ తిరుగుతున్న సెంట్రిఫ్యూజ్‌ను ఎప్పుడూ తెరవవద్దు",
  "c.winnow":"గాలిలో తూర్పార","c.husk":"తేలికైన పొట్టు","c.grain":"బరువైన గింజలు","c.sieve":"జల్లెడ","c.spin":"తిరిగే సెంట్రిఫ్యూజ్","c.cream":"మీగడ · వెన్న తీసిన పాలు","c.butter":"చిలకడం: వెన్న",
  "q8":"{x} ను ఏ పద్ధతితో వేరు చేస్తారు?","s8a":"ఏది వేరుగా ఉందో అడగండి: పరిమాణం, బరువు, అయస్కాంత గుణం, తేలడం లేదా అడుగుకు చేరడం.",
  "mx.husk":"ధాన్యం నుండి పొట్టు","mx.stone":"బియ్యం నుండి చిన్న రాళ్లు","mx.cream":"పాల నుండి మీగడ","mx.blood":"ప్లాస్మా నుండి రక్త కణాలు","mx.iron":"ఇసుక నుండి ఇనుప రజను","mx.butter":"పెరుగు నుండి వెన్న","mx.chaff":"తవుడు నుండి పిండి",
  "my.husk":"పొట్టు గింజ కంటే చాలా తేలిక, కాబట్టి గాలి దాన్ని తీసుకెళ్తుంది.","my.stone":"రాళ్లు కొద్దిగా ఉంటాయి, సులభంగా కనిపిస్తాయి.","my.cream":"మీగడ వెన్న తీసిన పాల కంటే తేలిక; వేగంగా తిప్పితే త్వరగా వేరవుతాయి.","my.blood":"కణాలు ప్లాస్మా కంటే బరువు; తిప్పితే అడుగుకు చేరతాయి.","my.iron":"ఇనుముకు అయస్కాంత గుణం ఉంది; ఇసుకకు లేదు.","my.butter":"కుదిపితే కొవ్వు బిందువులు కలిసి వెన్న ముద్దలవుతాయి.","my.chaff":"తవుడు ముక్కలు సన్నని పిండి కంటే పెద్దవి.",
  "ma.husk":"తూర్పార పట్టడం","ma.stone":"చేతితో ఏరడం","ma.cream":"అపకేంద్రణం","ma.blood":"అపకేంద్రణం","ma.iron":"అయస్కాంతం","ma.butter":"చిలకడం","ma.chaff":"జల్లెడ పట్టడం",
  "c.digest":"నమూనా + గాఢ H₂SO₄",
  "c.acid":"ప్రమాణ ఆమ్లం",
  "t5":"లాసైన్ పరీక్ష (గుణాత్మక): ఉపాధ్యాయుడు భద్రతా తెర వెనుక సమ్మేళనాన్ని సోడియం లోహంతో గలనం చేస్తారు; N, S, హాలోజన్లు Na⁠CN, Na₂S, Na⁠X గా మారతాయి. తర్వాత N ప్రష్యన్ నీలం, S సోడియం నైట్రోప్రుసైడ్‌తో ఊదా రంగు, హాలోజన్లు Ag⁠NO₃ తో అవక్షేపం ఇస్తాయి.",
  "t6":"పరిమాణాత్మక విశ్లేషణ: కార్బన్, హైడ్రోజన్‌లను మండించి CO₂, H₂O ను తూస్తారు; నైట్రోజన్‌ను డ్యూమా (N₂ వాయు ఘనపరిమాణం) లేదా కెల్డాల్ (NH₃) పద్ధతితో; హాలోజన్లు, సల్ఫర్‌ను కేరియస్ పద్ధతితో (ధూమ H⁠NO₃ తో వేడి చేసి Ag⁠X లేదా Ba⁠SO₄ గా తూచి).",
  "t7":"శుద్ధి పద్ధతులు: ఉత్పతనం (కర్పూరం, నాఫ్తలీన్), స్ఫటికీకరణం, సామాన్య, అంశిక, తగ్గించిన పీడన, నీటి ఆవిరి స్వేదనం, వేరుచేసే గరాటుతో విభేద నిష్కర్షణ, వర్ణలేఖనం. శుద్ధతను నిర్దిష్ట ద్రవీభవన లేదా బాష్పీభవన స్థానంతో పరీక్షిస్తారు.",
  "q5":"కెల్డాల్: {m} g కర్బన సమ్మేళనం నుండి వచ్చిన అమ్మోనియా {M} M H₂SO₄ యొక్క {V} mL ను తటస్థీకరిస్తుంది. నైట్రోజన్ శాతం కనుగొనండి.",
  "s5a":"2NH₃ + H₂SO₄: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} మోల్",
  "q6":"కేరియస్ పద్ధతి: {m} g కర్బన సమ్మేళనం {w} g {s} ఇస్తుంది. {X} శాతం కనుగొనండి.",
  "s6a":"{s} ({M} g/మోల్) లో {X} భాగం {A} ÷ {M}",
  "q7":"లాసైన్ పరీక్ష: సోడియం గలన సారం {o}. ఏ మూలకం ఉంది?",
  "ob.pb":"Fe⁠SO₄, ఆమ్లంతో ప్రష్యన్ నీలం ఇస్తుంది",
  "ob.vi":"సోడియం నైట్రోప్రుసైడ్‌తో ఊదా రంగుకు మారుతుంది",
  "ob.red":"Fe³⁺ తో రక్త ఎరుపుగా మారుతుంది",
  "ob.wh":"Ag⁠NO₃ తో తెల్లని అవక్షేపం ఇస్తుంది, అది అమ్మోనియాలో కరుగుతుంది",
  "ob.py":"Ag⁠NO₃ తో లేత పసుపు అవక్షేపం ఇస్తుంది, అమ్మోనియాలో పాక్షికంగా కరుగుతుంది",
  "ob.ye":"Ag⁠NO₃ తో పసుపు అవక్షేపం ఇస్తుంది, అమ్మోనియాలో కరగదు",
  "s7a":"సోడియం గలనం మూలకాన్ని సులభ పరీక్ష గుర్తించే అయాన్‌గా మారుస్తుంది",
  "s7b":"కాబట్టి సమ్మేళనంలో {e} ఉంది"
 },
 ta:{
  "sw.w.salt":"கடல் நீர்","sw.w.water":"கலங்கல் நீர்","sw.w.ink":"மை","sw.w.crude":"கச்சா எண்ணெய்","sw.w.kjeldahl":"பால் பவுடர்","sw.w.farm":"உமி (உலர்ந்த வெளித்தோல்) கலந்த அறுவடை தானியம்","sw.w.dairy":"புதிய பால்","sw.w.mix":"கலவை","sw.have":"நம்மிடம் {m} g (கிராம்) {what} உள்ளது. அதில் {w}% நமக்கு வேண்டிய பகுதி: {x}. செயல்முறை {t} min நடக்கிறது.","sw.haveOnly":"நம்மிடம் {m} g (கிராம்) {what} உள்ளது. அதில் {w}% மட்டுமே நமக்கு வேண்டிய பகுதி: {x}. செயல்முறை {t} min நடக்கிறது.","sw.how.salt":"<b>ஆவியாதல்</b>: வெப்பம் (அல்லது வெயில்) நீரை ஆவியாக மாற்றுகிறது, அது பறந்து போகிறது. உப்பால் முடியாது, எனவே அது படிகங்களாகத் தங்குகிறது.","sw.how.water":"முதலில் சேற்றை அடியில் படிய விட்டு மேலே உள்ள தெளிந்த நீரை ஊற்றுங்கள் (<b>தெளிய வைத்தல்</b>). பிறகு சிறு சிறு துளைகள் நிறைந்த <b>வடிகட்டி</b>த் தாள் நீரை விடுகிறது, மணலை நிறுத்துகிறது.","sw.how.ink":"<b>வண்ணப்பிரிகை</b>: நீர் தாளில் மெதுவாக மேலேறி வண்ணங்களைச் சுமந்து செல்கிறது. ஒவ்வொரு சாயமும் தாளில் வெவ்வேறு விதமாக ஒட்டுகிறது, எனவே ஒவ்வொன்றும் தன் உயரத்தில் நிற்கிறது.","sw.how.crude":"<b>காய்ச்சி வடித்தல்</b>: ஒவ்வொரு திரவமும் தன் சொந்த வெப்பநிலையில் கொதிக்கிறது (வாயுவாகிறது). கோபுரம் கீழே சூடாகவும் மேலே குளிராகவும் உள்ளது, எனவே ஒவ்வொரு பகுதியும் தன் உயரத்தில் மீண்டும் திரவமாகிறது.","sw.how.kjeldahl":"ஆசிரியர் பவுடரை வலிய அமிலத்துடன் பாதுகாப்பான அலமாரியில் சூடாக்குகிறார். இது அதன் <b>நைட்ரஜனை</b> (புரதத்தின் ஒரு பகுதி) அம்மோனியா வாயுவாக மாற்றுகிறது, அது பிடிக்கப்பட்டு அளக்கப்படுகிறது.","sw.how.farm":"<b>தூற்றுதல்</b>: காற்றில் உயரத்திலிருந்து கலவையைக் கொட்டுங்கள். லேசான உமி பக்கவாட்டில் பறக்கிறது; கனமான தானியம் நேராகக் கீழே விழுகிறது.","sw.how.dairy":"<b>மையவிலக்கி</b> பாலை மிக வேகமாகச் சுழற்றுகிறது. கனமான ஆடை நீக்கிய பால் வெளிப்புறம் வீசப்படுகிறது; லேசான பாலாடை நடுவிலேயே இருக்கிறது.","sw.much":"{x} எவ்வளவு உள்ளது? {m} × {w} ÷ 100 = <b>{mp} g</b>.","sw.lostSome":"வழியில் {loss}% இழக்கப்படுகிறது (ஒட்டியோ, சிந்தியோ, விடுபட்டோ)","sw.lostNone":"வழியில் எதுவும் இழக்கப்படவில்லை","sw.notYet":"0 min இல் செயல்முறை தொடங்கவில்லை, எனவே இன்னும் எதுவும் சேகரிக்கப்படவில்லை: <b>0%</b> மீட்பு.","sw.partly":"{t} min க்குப் பிறகு வேலை {pc}% மட்டுமே முடிந்துள்ளது, மேலும் {lost}.","sw.done":"{t} min க்குப் பிறகு வேலை முடிந்தது, மேலும் {lost}.","sw.collect":"எனவே நாம் <b>{mc} g</b> சேகரிக்கிறோம், அது மொத்த {x} இல் {R}%: இதுவே <b>மீட்பு</b>.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை இழுத்து, சேகரித்த அளவு வளர்வதைப் பாருங்கள்.",
  "gb.s1":"நிறவரைவியலும் முனைவும்: Rf = புள்ளி நகர்ந்த தூரம் ÷ கரைப்பான் நகர்ந்த தூரம். முனைவுள்ள தாள் அல்லது சிலிக்காவில் முனைவுள்ள சாயம் பரப்பில் ஒட்டிக்கொள்கிறது (குறைந்த Rf), முனைவு குறைந்தது கரைப்பானுடன் செல்கிறது (அதிக Rf). காய்ச்சி வடித்தல் நீர்மங்களைக் கொதிநிலையால் பிரிக்கிறது, அது அவற்றின் மூலக்கூறிடை விசைகளைச் சார்ந்தது.",
  "name":"பிரித்தல் முறைகள்",
  "fsub":"R = % மீட்பு, C = சேகரித்த நிறை, P = உள்ள நிறை = கலவை × பங்கு ÷ 100. ஒவ்வொரு முறையும் ஒரு வேறுபாட்டைப் பயன்படுத்துகிறது: துகள் அளவு (வடிகட்டுதல்), கொதிநிலை (ஆவியாதல், காய்ச்சி வடித்தல்) அல்லது சாயம் எவ்வளவு தூரம் செல்கிறது (வண்ணப்பிரிகை)",
  "idea":"கலவையின் கூறுகள் தம் பண்புகளைத் தக்கவைப்பதால் அதை இயற்பியல் முறையில் பிரிக்கலாம். எந்த முறையும் முழுமையானது அல்ல: வேண்டிய பகுதியில் சிறிது எப்போதும் தங்கிவிடும் அல்லது இழக்கப்படும், எனவே சேகரித்ததை இருந்ததுடன் ஒப்பிடுகிறோம்.",
  "p.m":"கலவையின் நிறை","p.w":"வேண்டிய பகுதியின் பங்கு","p.t":"ஓடிய நேரம் (நிமிடம்)","p.loss":"இடையில் இழப்பு",
  "ex.salt":"🌊 கடல் நீரிலிருந்து உப்பு (ஆவியாதல்)","ex.water":"🚰 சுத்தமான குடிநீர் (தெளிய வைத்தல் + வடிகட்டுதல்)","ex.ink":"🖊️ மையின் வண்ணங்கள் (வண்ணப்பிரிகை)","ex.crude":"🛢️ கச்சா எண்ணெய்ப் பகுதிகள் (காய்ச்சி வடித்தல்)",
  "m.salt":"ஆவியாதல்","m.water":"தெளிய வைத்தல் + வடிகட்டுதல்","m.ink":"தாள் வண்ணப்பிரிகை","m.crude":"பின்னக் காய்ச்சி வடித்தல்",
  "x.salt":"உப்பு","x.water":"நீர்","x.ink":"சாயம்","x.crude":"பெட்ரோல்",
  "v.meth":"முறை","v.mp":"உள்ள {x}","v.pr":"முடிந்த செயல்முறை","v.mc":"சேகரித்தது","v.R":"% மீட்பு","v.front":"கரைப்பான் முன்முனை","v.frac":"பெட்ரோல் கொதிநிலை",
  "u.min":"நிமிடம்",
  "t1":"{m} g கலவையில் {w}% {x}, அதாவது {mp} g {x}. {t} நிமிடம் கழித்து {mc} g சேகரிக்கப்படுகிறது: {R}% மீட்பு.",
  "t2.salt":"நீர் ஆவியாகிறது, உப்பு ஆவியாவதில்லை; எனவே சூடாக்கும்போது (அல்லது வெயிலில்) உப்பு படிகங்களாக மீதமிருக்கும்.",
  "t2.water":"சேறு முதலில் அடியில் படிகிறது, எனவே மேலே தெளிந்த நீரை ஊற்றி எடுக்கிறோம் (தெளிய வைத்து இறுத்தல்). வடிதாளின் நுண்துளைகள் நீரை விடுகின்றன, மணலைத் தடுக்கின்றன.",
  "t2.ink":"ஒவ்வொரு சாயமும் தாளில் வெவ்வேறு அளவு ஒட்டுகிறது: குறைவாக ஒட்டுவது கரைப்பானுடன் அதிக தூரம் செல்கிறது, எனவே வண்ணங்கள் பிரிகின்றன.",
  "t2.crude":"தூண் கீழே சூடாகவும் மேலே குளிர்ச்சியாகவும் இருக்கும். ஒவ்வொரு பகுதியும் வெப்பநிலை அதன் கொதிநிலை வரம்புக்குக் கீழே இறங்கும் உயரத்தில் சுருங்குகிறது.",
  "t3.salt":"கேளுங்கள்: வடிகட்டுதல் மூலம் கடல் நீரிலிருந்து உப்பைப் பிரிக்க முடியுமா? (இல்லை: கரைந்த உப்பு தாளின் வழியே செல்கிறது. ஆவியாக்க வேண்டும்.)",
  "t3.water":"கேளுங்கள்: வடிகட்டிய நீர் குடிக்கப் பாதுகாப்பானதா? (இன்னும் இல்லை: நுண்ணுயிரிகளும் கரைந்த உப்புகளும் கடந்துவிடும். கொதிக்க வைக்கவும், அல்லது குளோரின் அல்லது சுத்திகரிப்பான் பயன்படுத்தவும்.)",
  "t3.ink":"கேளுங்கள்: கருப்புப் பேனா நீலம், சிவப்பு, மஞ்சள் புள்ளிகளைத் தருகிறது. கருப்பு மை ஒரே பொருளா? (இல்லை: இது சாயங்களின் கலவை.)",
  "t3.crude":"கேளுங்கள்: கச்சா எண்ணெயை ஒரே பாத்திரத்தில் ஏன் கொதிக்க வைக்கக் கூடாது? (எல்லாம் ஒன்றாக வரும். தூண் கொதிநிலைப்படி பிரிக்கிறது.)",
  "t4.salt":"குஜராத், தமிழ்நாடு கடற்கரை உப்பளங்களில் வெயிலே ஆவியாக்குகிறது; பல நாட்கள் ஆகும். இங்கு {loss}% உப்பு இழக்கப்படுகிறது.",
  "t4.water":"கிராம நீர் நிலையங்களும் வீட்டு சுத்திகரிப்பான்களும் இதே படிகளைச் செய்கின்றன: தெளிய வைத்தல், வடிகட்டுதல், பிறகு நுண்ணுயிரிகளை அழித்தல். {loss}% நீர் சேற்றிலும் தாளிலும் தங்குகிறது.",
  "t4.ink":"தடய அறிவியல் ஆய்வகங்கள் மைகளை ஒப்பிடவும், உணவு ஆய்வகங்கள் வண்ணங்களைச் சோதிக்கவும் வண்ணப்பிரிகையைப் பயன்படுத்துகின்றன. கரைப்பானாக நீர் அல்லது சிறிது ஆல்கஹால் பயன்படுத்தவும்; {loss}% சாயம் தாளில் தங்கும்.",
  "t4.crude":"ஆசிரியருக்கு: வகுப்பில் கச்சா எண்ணெய் அல்லது பெட்ரோலை ஒருபோதும் சூடாக்க வேண்டாம் (தீ அபாயம்). சுத்திகரிப்பு ஆலை இப்படியே எல்பிஜி, பெட்ரோல், மண்ணெண்ணெய், டீசல், தார் ஆகியவற்றைப் பிரிக்கிறது; {loss}% இழப்பு.",
  "c.vapour":"நீராவி ↑","c.crystals":"உப்புப் படிகங்கள்","c.decant":"1. தெளிய வைத்தல்","c.residue":"வீழ்படிவு","c.filtrate":"வடிநீர்","c.front":"கரைப்பான்","c.base":"தொடக்கக் கோடு",
  "c.gas":"வாயு (எல்பிஜி)","c.petrol":"பெட்ரோல்","c.kero":"மண்ணெண்ணெய்","c.diesel":"டீசல்","c.bitumen":"தார்","c.crude":"கச்சா எண்ணெய்",
  "c.present":"உள்ளது","c.time":"நேரம்","c.lost":"இழப்பு","c.collected":"சேகரித்தது","c.R":"% மீட்பு","c.prog":"செயல்முறை {p}% முடிந்தது",
  "c.safe.salt":"⚠ சூடான கிண்ணம்: இடுக்கி பயன்படுத்து","c.safe.water":"⚠ குடிக்கும் முன் கொதிக்க வை","c.safe.ink":"⚠ ஆல்கஹால் அருகே தீ வேண்டாம்","c.safe.crude":"⚠ ஆசிரியர் செய்முறை மட்டும், தீ வேண்டாம்",
  "und.vol":"{v} mL நீர் ≈ {v} g",
  "q1":"பலகையில்: {m} g கலவையில் {w}% {x} உள்ளது. செயல்முறைக்கு மொத்தம் {tf} நிமிடம் தேவை, {t} நிமிடம் ஓடியுள்ளது; {loss}% இழப்பு. எவ்வளவு {x} சேகரிக்கப்படும், எத்தனை % மீட்பு?",
  "s1b":"முன்னேற்றம் = {t} ÷ {tf} = {pr}% (அதிகபட்சம் 100%)",
  "q2":"கடல் நீரின் ஒவ்வொரு லிட்டரிலும் {c} g உப்பு உள்ளது. {l}% இழந்தால் {V} லிட்டரிலிருந்து எவ்வளவு உப்பு கிடைக்கும்?",
  "s2a":"உள்ள உப்பு = {V} × {c} = {s} g",
  "q3":"ஒரு வண்ணப்பிரிகைத் தாளில் கரைப்பான் தொடக்கக் கோட்டிலிருந்து {s} cm, ஒரு சாயம் {d} cm சென்றன. சாயத்தின் Rf மதிப்பைக் காண்க.",
  "s3a":"Rf = சாயம் சென்ற தூரம் ÷ கரைப்பான் சென்ற தூரம்",
  "q4":"ஒரு மாணவர் {w}% உப்பு உள்ள {m} g மணல்-உப்புக் கலவையைப் பிரித்து (கரைத்தல், வடிகட்டுதல், ஆவியாக்குதல்) {g} g உப்பு பெறுகிறார். எத்தனை சதவீதம் மீட்கப்பட்டது?",
  "ex.kjeldahl":"🥛 பால் பவுடரில் நைட்ரஜன் (கெல்டால்)",
  "m.kjeldahl":"கெல்டால் முறை",
  "x.kjeldahl":"நைட்ரஜன்",
  "t2.kjeldahl":"அளவறி பகுப்பாய்வு: உணவு அடர் H₂SO₄ உடன் சூடாக்கப்படுகிறது; அது நைட்ரஜனை அம்மோனியம் சல்பேட்டாக மாற்றுகிறது. பின் Na⁠OH NH₃ ஐ விடுவிக்கிறது; அது அளந்த திட்ட அமிலத்துக்குள் செலுத்தப்படுகிறது; மீதி அமிலத்தைத் தரம்பார்த்தால் நைட்ரஜன் தெரியும்.",
  "t3.kjeldahl":"கேளுங்கள்: புரதத்தை அறிய ஆய்வகங்கள் ஏன் நைட்ரஜனை அளக்கின்றன? (புரதங்களில் சுமார் 16% நைட்ரஜன் உள்ளது; கொழுப்பு, சர்க்கரையில் இல்லை.)",
  "t4.kjeldahl":"பால்பண்ணைகள் பாலை இப்படிச் சோதிக்கின்றன; நீர் கலப்பது அல்லது போலி நைட்ரஜன் சேர்ப்பது பிடிபடும். நைட்ரோ, அசோ அல்லது வளைய நைட்ரஜனுக்கு (பிரிடின் போல) கெல்டால் முறை பொருந்தாது. இங்கு {loss}% அம்மோனியா இழக்கப்படுகிறது.",
  "c.safe.kjeldahl":"⚠ ஆசிரியர் மட்டும்: சூடான அடர் அமிலம், புகைக்கூண்டு",
  "ex.farm":"🌾 வயல்: கதிரடித்தல், தூற்றுதல், சலித்தல்","ex.dairy":"🥛 பால்பண்ணை: மையவிலக்கு, கடைதல்",
  "m.farm":"தூற்றுதலும் சலித்தலும்","m.dairy":"மையவிலக்குப் பிரிப்பு","x.farm":"தானியம்","x.dairy":"பாலாடை (பால் கொழுப்பு)",
  "t2.farm":"கதிரடித்தலில் தாள்களை அடித்து மணிகளைப் பிரிக்கிறார்கள். தூற்றுதலில் கலவையை உயரத்திலிருந்து விடுகிறார்கள்: காற்று இலேசான உமியை ஒதுக்கித் தள்ளுகிறது, கனமான தானியம் நேராகக் கீழே விழுகிறது. சல்லடை மெல்லிய மாவு அல்லது மணலை விட்டுப் பெரிய துண்டுகளைத் தடுக்கிறது.",
  "t3.farm":"வீட்டில் அரிசி அல்லது பருப்பிலிருந்து கற்களையும் கெட்ட மணிகளையும் கையால் பொறுக்குகிறோம். காந்தம் கலவையிலிருந்து இரும்புத் துண்டுகளை இழுக்கிறது: பழைய இரும்புக் கடைகள் பெரிய மின்காந்தங்களை இப்படியே பயன்படுத்துகின்றன.",
  "t4.farm":"இங்கு {loss} % தானியம் உமியுடன் அல்லது சிந்தி வீணாகிறது. இந்தியா, அமெரிக்காவின் பெரிய வயல்களில் அறுவடை இயந்திரங்கள் அறுத்தல், கதிரடித்தல், தூற்றுதலை ஒரே இயந்திரத்தில் செய்கின்றன.",
  "t2.dairy":"மையவிலக்கி கலவையை மிக வேகமாகச் சுழற்றுகிறது: கனமான பகுதிகள் ஒவ்வொரு குழாயின் அடிக்கு வீசப்படுகின்றன, இலேசானவை மையத்தருகே இருக்கின்றன. பால்பண்ணையில் இலேசான பாலாடை கனமான கொழுப்பு நீக்கிய பாலிலிருந்து பிரிகிறது.",
  "t3.dairy":"மருத்துவமனைகளில் இரத்த மாதிரிகள் மையவிலக்கியில் சுழற்றப்படுகின்றன: சிவப்பணுக்கள் அடியில் படிகின்றன, தெளிவான மஞ்சள் பிளாஸ்மா சோதனைக்காக மேலே இருக்கிறது. தயிர் அல்லது பாலாடையைக் கடைந்தால் (மத்தால்) கொழுப்புத் துளிகள் சேர்ந்து வெண்ணெயாகின்றன, மோர் மீதமிருக்கிறது.",
  "t4.dairy":"இங்கு {loss} % கொழுப்பு கொழுப்பு நீக்கிய பாலிலேயே இருக்கிறது. சலவை இயந்திரம் துணிகளை உலர்த்த இதே போலச் சுழற்றுகிறது.",
  "c.safe.farm":"⚠ தூசி: மூக்கையும் வாயையும் மூடுங்கள்","c.safe.dairy":"⚠ சுழலும் மையவிலக்கியை ஒருபோதும் திறக்காதீர்கள்",
  "c.winnow":"காற்றில் தூற்றுதல்","c.husk":"இலேசான உமி","c.grain":"கனமான தானியம்","c.sieve":"சல்லடை","c.spin":"சுழலும் மையவிலக்கி","c.cream":"பாலாடை · கொழுப்பு நீக்கிய பால்","c.butter":"கடைதல்: வெண்ணெய்",
  "q8":"{x} ஐ எந்த முறையால் பிரிப்பது?","s8a":"எது வேறுபடுகிறது என்று கேளுங்கள்: அளவு, எடை, காந்தத் தன்மை, மிதத்தல் அல்லது படிதல்.",
  "mx.husk":"தானியத்திலிருந்து உமி","mx.stone":"அரிசியிலிருந்து சிறு கற்கள்","mx.cream":"பாலிலிருந்து பாலாடை","mx.blood":"பிளாஸ்மாவிலிருந்து இரத்த அணுக்கள்","mx.iron":"மணலிலிருந்து இரும்புத் தூள்","mx.butter":"தயிரிலிருந்து வெண்ணெய்","mx.chaff":"தவிட்டிலிருந்து மாவு",
  "my.husk":"உமி தானியத்தை விட மிக இலேசானது; காற்று அதை எடுத்துச் செல்கிறது.","my.stone":"கற்கள் குறைவு, எளிதில் தெரியும்.","my.cream":"பாலாடை கொழுப்பு நீக்கிய பாலை விட இலேசானது; வேகமாகச் சுழற்றினால் விரைவில் பிரிகிறது.","my.blood":"அணுக்கள் பிளாஸ்மாவை விடக் கனமானவை; சுழற்றினால் படிகின்றன.","my.iron":"இரும்பு காந்தத் தன்மை உடையது; மணல் இல்லை.","my.butter":"குலுக்கினால் கொழுப்புத் துளிகள் சேர்ந்து வெண்ணெய்க் கட்டிகளாகின்றன.","my.chaff":"தவிட்டுத் துண்டுகள் மெல்லிய மாவை விடப் பெரியவை.",
  "ma.husk":"தூற்றுதல்","ma.stone":"கையால் பொறுக்குதல்","ma.cream":"மையவிலக்குப் பிரிப்பு","ma.blood":"மையவிலக்குப் பிரிப்பு","ma.iron":"காந்தம்","ma.butter":"கடைதல்","ma.chaff":"சலித்தல்",
  "c.digest":"மாதிரி + அடர் H₂SO₄",
  "c.acid":"திட்ட அமிலம்",
  "t5":"லாசைன் சோதனை (பண்பறி): ஆசிரியர் பாதுகாப்புத் திரைக்குப் பின்னால் சேர்மத்தைச் சோடியம் உலோகத்துடன் உருக்குகிறார்; N, S, ஹாலஜன்கள் Na⁠CN, Na₂S, Na⁠X ஆக மாறுகின்றன. பின் N பிரஷியன் நீலம், S சோடியம் நைட்ரோபுருசைடுடன் ஊதா நிறம், ஹாலஜன்கள் Ag⁠NO₃ உடன் வீழ்படிவு தருகின்றன.",
  "t6":"அளவறி பகுப்பாய்வு: கார்பன், ஹைட்ரஜன் எரிக்கப்பட்டு CO₂, H₂O நிறுக்கப்படுகின்றன; நைட்ரஜன் டூமா (N₂ வாயு கனஅளவு) அல்லது கெல்டால் (NH₃) முறையால்; ஹாலஜன்கள், சல்பர் கேரியஸ் முறையால் (புகையும் H⁠NO₃ உடன் சூடாக்கி Ag⁠X அல்லது Ba⁠SO₄ ஆக நிறுத்து).",
  "t7":"தூய்மையாக்கும் முறைகள்: பதங்கமாதல் (கற்பூரம், நாப்தலீன்), படிகமாக்கல், எளிய, பின்னக், குறைந்த அழுத்த, நீராவி வடித்தல், பிரிபுனலால் வேறுபாட்டுப் பிரித்தெடுத்தல், வண்ணப்பிரிகை. தூய்மை கூர்மையான உருகுநிலை அல்லது கொதிநிலையால் சோதிக்கப்படுகிறது.",
  "q5":"கெல்டால்: {m} g கரிமச் சேர்மத்திலிருந்து வரும் அம்மோனியா {M} M H₂SO₄ இன் {V} mL ஐ நடுநிலையாக்குகிறது. நைட்ரஜன் சதவீதத்தைக் காண்க.",
  "s5a":"2NH₃ + H₂SO₄: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} மோல்",
  "q6":"கேரியஸ் முறை: {m} g கரிமச் சேர்மம் {w} g {s} தருகிறது. {X} சதவீதத்தைக் காண்க.",
  "s6a":"{s} ({M} g/மோல்) இல் {X} இன் பங்கு {A} ÷ {M}",
  "q7":"லாசைன் சோதனை: சோடியம் உருக்குச் சாறு {o}. எந்தத் தனிமம் உள்ளது?",
  "ob.pb":"Fe⁠SO₄, அமிலத்துடன் பிரஷியன் நீலம் தருகிறது",
  "ob.vi":"சோடியம் நைட்ரோபுருசைடுடன் ஊதாவாக மாறுகிறது",
  "ob.red":"Fe³⁺ உடன் இரத்தச் சிவப்பாக மாறுகிறது",
  "ob.wh":"Ag⁠NO₃ உடன் வெள்ளை வீழ்படிவு தருகிறது, அம்மோனியாவில் கரையும்",
  "ob.py":"Ag⁠NO₃ உடன் வெளிர் மஞ்சள் வீழ்படிவு தருகிறது, அம்மோனியாவில் ஓரளவு கரையும்",
  "ob.ye":"Ag⁠NO₃ உடன் மஞ்சள் வீழ்படிவு தருகிறது, அம்மோனியாவில் கரையாது",
  "s7a":"சோடியம் உருக்குதல் தனிமத்தை எளிய சோதனை கண்டறியும் அயனியாக மாற்றுகிறது",
  "s7b":"எனவே சேர்மத்தில் {e} உள்ளது"
 },
 kn:{
  "sw.w.salt":"ಸಮುದ್ರದ ನೀರು","sw.w.water":"ಕೆಸರು ನೀರು","sw.w.ink":"ಶಾಯಿ","sw.w.crude":"ಕಚ್ಚಾ ತೈಲ","sw.w.kjeldahl":"ಹಾಲಿನ ಪುಡಿ","sw.w.farm":"ಹೊಟ್ಟು (ಒಣಗಿದ ಹೊರ ಸಿಪ್ಪೆ) ಬೆರೆತ ಕೊಯ್ದ ಧಾನ್ಯ","sw.w.dairy":"ತಾಜಾ ಹಾಲು","sw.w.mix":"ಮಿಶ್ರಣ","sw.have":"ನಮ್ಮ ಬಳಿ {m} g (ಗ್ರಾಂ) {what} ಇದೆ. ಅದರಲ್ಲಿ {w}% ನಮಗೆ ಬೇಕಾದ ಭಾಗ: {x}. ಪ್ರಕ್ರಿಯೆ {t} min ನಡೆಯುತ್ತದೆ.","sw.haveOnly":"ನಮ್ಮ ಬಳಿ {m} g (ಗ್ರಾಂ) {what} ಇದೆ. ಅದರಲ್ಲಿ ಕೇವಲ {w}% ಮಾತ್ರ ನಮಗೆ ಬೇಕಾದ ಭಾಗ: {x}. ಪ್ರಕ್ರಿಯೆ {t} min ನಡೆಯುತ್ತದೆ.","sw.how.salt":"<b>ಆವಿಯಾಗುವಿಕೆ</b>: ಶಾಖ (ಅಥವಾ ಬಿಸಿಲು) ನೀರನ್ನು ಆವಿಯಾಗಿಸುತ್ತದೆ, ಅದು ಹಾರಿ ಹೋಗುತ್ತದೆ. ಉಪ್ಪಿಗೆ ಆಗದು, ಆದ್ದರಿಂದ ಅದು ಹರಳುಗಳಾಗಿ ಉಳಿಯುತ್ತದೆ.","sw.how.water":"ಮೊದಲು ಕೆಸರು ತಳಕ್ಕೆ ಕೂರಲು ಬಿಟ್ಟು ಮೇಲಿನ ತಿಳಿ ನೀರನ್ನು ಸುರಿಯಿರಿ (<b>ತಿಳಿ ತೆಗೆಯುವಿಕೆ</b>). ನಂತರ ಪುಟ್ಟ ರಂಧ್ರಗಳಿಂದ ತುಂಬಿದ <b>ಸೋಸುವ</b> ಕಾಗದ ನೀರನ್ನು ಬಿಡುತ್ತದೆ, ಮರಳನ್ನು ತಡೆಯುತ್ತದೆ.","sw.how.ink":"<b>ವರ್ಣರೇಖನ</b>: ನೀರು ಕಾಗದದ ಮೇಲೆ ನಿಧಾನವಾಗಿ ಏರಿ ಬಣ್ಣಗಳನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತದೆ. ಪ್ರತಿ ಬಣ್ಣ ಕಾಗದಕ್ಕೆ ಬೇರೆ ಬೇರೆಯಾಗಿ ಅಂಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದೂ ತನ್ನದೇ ಎತ್ತರದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.","sw.how.crude":"<b>ಆಸವನ</b>: ಪ್ರತಿ ದ್ರವ ತನ್ನದೇ ತಾಪಮಾನದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (ಅನಿಲವಾಗುತ್ತದೆ). ಗೋಪುರ ಕೆಳಗೆ ಬಿಸಿ, ಮೇಲೆ ತಂಪು, ಆದ್ದರಿಂದ ಪ್ರತಿ ಭಾಗ ತನ್ನದೇ ಎತ್ತರದಲ್ಲಿ ಮತ್ತೆ ದ್ರವವಾಗುತ್ತದೆ.","sw.how.kjeldahl":"ಶಿಕ್ಷಕರು ಪುಡಿಯನ್ನು ಪ್ರಬಲ ಆಮ್ಲದೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಕಪಾಟಿನಲ್ಲಿ ಕಾಯಿಸುತ್ತಾರೆ. ಇದು ಅದರ <b>ನೈಟ್ರೋಜನ್</b> (ಪ್ರೋಟೀನಿನ ಒಂದು ಭಾಗ) ಅನ್ನು ಅಮೋನಿಯಾ ಅನಿಲವಾಗಿಸುತ್ತದೆ, ಅದನ್ನು ಹಿಡಿದು ಅಳೆಯುತ್ತಾರೆ.","sw.how.farm":"<b>ತೂರುವುದು</b>: ಗಾಳಿಯಲ್ಲಿ ಎತ್ತರದಿಂದ ಮಿಶ್ರಣವನ್ನು ಸುರಿಯಿರಿ. ಹಗುರ ಹೊಟ್ಟು ಪಕ್ಕಕ್ಕೆ ಹಾರುತ್ತದೆ; ಭಾರವಾದ ಧಾನ್ಯ ನೇರವಾಗಿ ಕೆಳಗೆ ಬೀಳುತ್ತದೆ.","sw.how.dairy":"<b>ಕೇಂದ್ರಾಪಗಾಮಿ</b> ಯಂತ್ರ ಹಾಲನ್ನು ತುಂಬಾ ವೇಗವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ. ಭಾರವಾದ ಕೆನೆ ತೆಗೆದ ಹಾಲು ಹೊರಕ್ಕೆ ಎಸೆಯಲ್ಪಡುತ್ತದೆ; ಹಗುರ ಕೆನೆ ಮಧ್ಯದ ಬಳಿಯೇ ಇರುತ್ತದೆ.","sw.much":"{x} ಎಷ್ಟಿದೆ? {m} × {w} ÷ 100 = <b>{mp} g</b>.","sw.lostSome":"ದಾರಿಯಲ್ಲಿ {loss}% ಕಳೆದುಹೋಗುತ್ತದೆ (ಅಂಟಿ, ಚೆಲ್ಲಿ ಅಥವಾ ಉಳಿದು)","sw.lostNone":"ದಾರಿಯಲ್ಲಿ ಏನೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ","sw.notYet":"0 min ನಲ್ಲಿ ಪ್ರಕ್ರಿಯೆ ಇನ್ನೂ ಆರಂಭವಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಏನೂ ಸಂಗ್ರಹವಾಗಿಲ್ಲ: <b>0%</b> ಮರುಪಡೆದದ್ದು.","sw.partly":"{t} min ನಂತರ ಕೆಲಸ ಕೇವಲ {pc}% ಆಗಿದೆ, ಮತ್ತು {lost}.","sw.done":"{t} min ನಂತರ ಕೆಲಸ ಮುಗಿದಿದೆ, ಮತ್ತು {lost}.","sw.collect":"ಆದ್ದರಿಂದ ನಾವು <b>{mc} g</b> ಸಂಗ್ರಹಿಸುತ್ತೇವೆ, ಅದು ಒಟ್ಟು {x} ನ {R}%: ಇದೇ <b>ಮರುಪಡೆಯುವಿಕೆ</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಎಳೆದು ಸಂಗ್ರಹವಾದ ಪ್ರಮಾಣ ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.",
  "gb.s1":"ವರ್ಣಲೇಖನ ಮತ್ತು ಧ್ರುವೀಯತೆ: Rf = ಚುಕ್ಕೆ ಸಾಗಿದ ದೂರ ÷ ದ್ರಾವಕ ಸಾಗಿದ ದೂರ. ಧ್ರುವೀಯ ಕಾಗದ ಅಥವಾ ಸಿಲಿಕಾದ ಮೇಲೆ ಧ್ರುವೀಯ ಬಣ್ಣ ಮೇಲ್ಮೈಗೆ ಅಂಟುತ್ತದೆ (ಕಡಿಮೆ Rf), ಕಡಿಮೆ ಧ್ರುವೀಯ ಬಣ್ಣ ದ್ರಾವಕದೊಂದಿಗೆ ಸಾಗುತ್ತದೆ (ಹೆಚ್ಚು Rf). ಆಸವನ ದ್ರವಗಳನ್ನು ಕುದಿಯುವ ಬಿಂದುವಿನಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ, ಅದು ಅವುಗಳ ಅಂತರ ಅಣು ಬಲಗಳನ್ನು ಅವಲಂಬಿಸಿದೆ.",
  "name":"ಬೇರ್ಪಡಿಸುವ ವಿಧಾನಗಳು",
  "fsub":"R = % ಮರುಪಡೆದದ್ದು, C = ಸಂಗ್ರಹಿಸಿದ ರಾಶಿ, P = ಇರುವ ರಾಶಿ = ಮಿಶ್ರಣ × ಪಾಲು ÷ 100. ಪ್ರತಿ ವಿಧಾನ ಒಂದು ವ್ಯತ್ಯಾಸ ಬಳಸುತ್ತದೆ: ಕಣದ ಗಾತ್ರ (ಸೋಸುವಿಕೆ), ಕುದಿಬಿಂದು (ಆವಿಯಾಗುವಿಕೆ, ಆಸವನ) ಅಥವಾ ಬಣ್ಣ ಎಷ್ಟು ದೂರ ಸಾಗುತ್ತದೆ (ವರ್ಣರೇಖನ)",
  "idea":"ಮಿಶ್ರಣದ ಘಟಕಗಳು ತಮ್ಮ ಗುಣಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುವುದರಿಂದ ಅದನ್ನು ಭೌತಿಕ ವಿಧಾನದಿಂದ ಬೇರ್ಪಡಿಸಬಹುದು. ಯಾವ ವಿಧಾನವೂ ಪರಿಪೂರ್ಣವಲ್ಲ: ಬೇಕಾದ ಭಾಗದಲ್ಲಿ ಸ್ವಲ್ಪ ಯಾವಾಗಲೂ ಉಳಿಯುತ್ತದೆ ಅಥವಾ ನಷ್ಟವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಂಗ್ರಹಿಸಿದ್ದನ್ನು ಇದ್ದದ್ದರೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ.",
  "p.m":"ಮಿಶ್ರಣದ ರಾಶಿ","p.w":"ಬೇಕಾದ ಭಾಗದ ಪಾಲು","p.t":"ನಡೆದ ಸಮಯ (ನಿಮಿಷ)","p.loss":"ಮಧ್ಯೆ ನಷ್ಟ",
  "ex.salt":"🌊 ಸಮುದ್ರದ ನೀರಿನಿಂದ ಉಪ್ಪು (ಆವಿಯಾಗುವಿಕೆ)","ex.water":"🚰 ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು (ತಿಳಿ ತೆಗೆಯುವಿಕೆ + ಸೋಸುವಿಕೆ)","ex.ink":"🖊️ ಶಾಯಿಯ ಬಣ್ಣಗಳು (ವರ್ಣರೇಖನ)","ex.crude":"🛢️ ಕಚ್ಚಾ ತೈಲದ ಭಾಗಗಳು (ಆಸವನ)",
  "m.salt":"ಆವಿಯಾಗುವಿಕೆ","m.water":"ತಿಳಿ ತೆಗೆಯುವಿಕೆ + ಸೋಸುವಿಕೆ","m.ink":"ಕಾಗದ ವರ್ಣರೇಖನ","m.crude":"ಆಂಶಿಕ ಆಸವನ",
  "x.salt":"ಉಪ್ಪು","x.water":"ನೀರು","x.ink":"ಬಣ್ಣ","x.crude":"ಪೆಟ್ರೋಲ್",
  "v.meth":"ವಿಧಾನ","v.mp":"ಇರುವ {x}","v.pr":"ಮುಗಿದ ಪ್ರಕ್ರಿಯೆ","v.mc":"ಸಂಗ್ರಹಿಸಿದ್ದು","v.R":"% ಮರುಪಡೆದದ್ದು","v.front":"ದ್ರಾವಕದ ಮುಂಚೂಣಿ","v.frac":"ಪೆಟ್ರೋಲ್ ಕುದಿಯುವುದು",
  "u.min":"ನಿಮಿಷ",
  "t1":"{m} g ಮಿಶ್ರಣದಲ್ಲಿ {w}% {x}, ಅಂದರೆ {mp} g {x}. {t} ನಿಮಿಷದ ನಂತರ {mc} g ಸಂಗ್ರಹವಾಗಿದೆ: {R}% ಮರುಪಡೆದಿದೆ.",
  "t2.salt":"ನೀರು ಆವಿಯಾಗುತ್ತದೆ, ಉಪ್ಪು ಆಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಕಾಯಿಸಿದಾಗ (ಅಥವಾ ಬಿಸಿಲಿನಲ್ಲಿ) ಉಪ್ಪು ಹರಳುಗಳಾಗಿ ಉಳಿಯುತ್ತದೆ.",
  "t2.water":"ಕೆಸರು ಮೊದಲು ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೇಲಿನ ತಿಳಿ ನೀರನ್ನು ಬಗ್ಗಿಸುತ್ತೇವೆ (ತಿಳಿ ತೆಗೆಯುವಿಕೆ). ಸೋಸುಕಾಗದದ ಸಣ್ಣ ರಂಧ್ರಗಳು ನೀರನ್ನು ಬಿಡುತ್ತವೆ, ಮರಳನ್ನು ತಡೆಯುತ್ತವೆ.",
  "t2.ink":"ಪ್ರತಿ ಬಣ್ಣ ಕಾಗದಕ್ಕೆ ಬೇರೆ ಬೇರೆಯಾಗಿ ಅಂಟುತ್ತದೆ: ಕಡಿಮೆ ಅಂಟುವ ಬಣ್ಣ ದ್ರಾವಕದೊಂದಿಗೆ ಹೆಚ್ಚು ದೂರ ಸಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಣ್ಣಗಳು ಬೇರ್ಪಡುತ್ತವೆ.",
  "t2.crude":"ಸ್ತಂಭ ಕೆಳಗೆ ಬಿಸಿ, ಮೇಲೆ ತಂಪು. ಪ್ರತಿ ಭಾಗ ತನ್ನ ಕುದಿಯುವ ವ್ಯಾಪ್ತಿಗಿಂತ ತಾಪ ಕಡಿಮೆಯಾಗುವ ಎತ್ತರದಲ್ಲಿ ಸಾಂದ್ರೀಕರಿಸುತ್ತದೆ.",
  "t3.salt":"ಕೇಳಿ: ಸೋಸುವಿಕೆಯಿಂದ ಸಮುದ್ರದ ನೀರಿನ ಉಪ್ಪನ್ನು ಬೇರ್ಪಡಿಸಬಹುದೇ? (ಇಲ್ಲ: ಕರಗಿದ ಉಪ್ಪು ಕಾಗದದ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಆವಿಯಾಗಿಸಬೇಕು.)",
  "t3.water":"ಕೇಳಿ: ಸೋಸಿದ ನೀರು ಕುಡಿಯಲು ಸುರಕ್ಷಿತವೇ? (ಇನ್ನೂ ಇಲ್ಲ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು, ಕರಗಿದ ಲವಣಗಳು ಹಾದುಹೋಗುತ್ತವೆ. ಕುದಿಸಿ, ಅಥವಾ ಕ್ಲೋರಿನ್ ಅಥವಾ ಶುದ್ಧೀಕಾರಕ ಬಳಸಿ.)",
  "t3.ink":"ಕೇಳಿ: ಕಪ್ಪು ಪೆನ್ನು ನೀಲಿ, ಕೆಂಪು, ಹಳದಿ ಚುಕ್ಕೆ ಕೊಡುತ್ತದೆ. ಕಪ್ಪು ಶಾಯಿ ಒಂದೇ ವಸ್ತುವೇ? (ಇಲ್ಲ: ಇದು ಬಣ್ಣಗಳ ಮಿಶ್ರಣ.)",
  "t3.crude":"ಕೇಳಿ: ಕಚ್ಚಾ ತೈಲವನ್ನು ಒಂದೇ ಪಾತ್ರೆಯಲ್ಲಿ ಏಕೆ ಕುದಿಸಬಾರದು? (ಎಲ್ಲವೂ ಒಟ್ಟಿಗೆ ಬರುತ್ತದೆ. ಸ್ತಂಭ ಕುದಿಬಿಂದುವಿನ ಪ್ರಕಾರ ಬೇರ್ಪಡಿಸುತ್ತದೆ.)",
  "t4.salt":"ಗುಜರಾತ್, ತಮಿಳುನಾಡು ಕರಾವಳಿಯ ಉಪ್ಪಿನ ಆಗರಗಳಲ್ಲಿ ಬಿಸಿಲೇ ಆವಿಯಾಗಿಸುತ್ತದೆ; ಹಲವು ದಿನ ಬೇಕು. ಇಲ್ಲಿ {loss}% ಉಪ್ಪು ನಷ್ಟವಾಗುತ್ತದೆ.",
  "t4.water":"ಹಳ್ಳಿಯ ನೀರಿನ ಘಟಕಗಳು, ಮನೆಯ ಶುದ್ಧೀಕಾರಕಗಳು ಇದೇ ಹಂತಗಳನ್ನು ಮಾಡುತ್ತವೆ: ಕೂರಿಸುವುದು, ಸೋಸುವುದು, ನಂತರ ಸೂಕ್ಷ್ಮಜೀವಿ ನಾಶ. {loss}% ನೀರು ಕೆಸರು ಮತ್ತು ಕಾಗದದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
  "t4.ink":"ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯಗಳು ಶಾಯಿಗಳನ್ನು ಹೋಲಿಸಲು, ಆಹಾರ ಪ್ರಯೋಗಾಲಯಗಳು ಬಣ್ಣಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ವರ್ಣರೇಖನ ಬಳಸುತ್ತವೆ. ದ್ರಾವಕವಾಗಿ ನೀರು ಅಥವಾ ಸ್ವಲ್ಪ ಆಲ್ಕೋಹಾಲ್ ಬಳಸಿ; {loss}% ಬಣ್ಣ ಕಾಗದದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.",
  "t4.crude":"ಶಿಕ್ಷಕರಿಗೆ: ತರಗತಿಯಲ್ಲಿ ಕಚ್ಚಾ ತೈಲ ಅಥವಾ ಪೆಟ್ರೋಲ್ ಅನ್ನು ಎಂದೂ ಕಾಯಿಸಬೇಡಿ (ಬೆಂಕಿ ಅಪಾಯ). ಸಂಸ್ಕರಣಾಗಾರ ಹೀಗೆಯೇ ಎಲ್‌ಪಿಜಿ, ಪೆಟ್ರೋಲ್, ಸೀಮೆಎಣ್ಣೆ, ಡೀಸೆಲ್, ಡಾಂಬರು ಬೇರ್ಪಡಿಸುತ್ತದೆ; {loss}% ನಷ್ಟ.",
  "c.vapour":"ನೀರಾವಿ ↑","c.crystals":"ಉಪ್ಪಿನ ಹರಳುಗಳು","c.decant":"1. ತಿಳಿ ತೆಗೆಯುವಿಕೆ","c.residue":"ಶೇಷ","c.filtrate":"ಸೋಸಿದ ದ್ರವ","c.front":"ದ್ರಾವಕ","c.base":"ಆರಂಭ ರೇಖೆ",
  "c.gas":"ಅನಿಲ (ಎಲ್‌ಪಿಜಿ)","c.petrol":"ಪೆಟ್ರೋಲ್","c.kero":"ಸೀಮೆಎಣ್ಣೆ","c.diesel":"ಡೀಸೆಲ್","c.bitumen":"ಡಾಂಬರು","c.crude":"ಕಚ್ಚಾ ತೈಲ",
  "c.present":"ಇರುವುದು","c.time":"ಸಮಯ","c.lost":"ನಷ್ಟ","c.collected":"ಸಂಗ್ರಹ","c.R":"% ಮರುಪಡೆದದ್ದು","c.prog":"ಪ್ರಕ್ರಿಯೆ {p}% ಮುಗಿದಿದೆ",
  "c.safe.salt":"⚠ ಬಿಸಿ ಬಟ್ಟಲು: ಇಕ್ಕಳ ಬಳಸಿ","c.safe.water":"⚠ ಕುಡಿಯುವ ಮೊದಲು ಕುದಿಸಿ","c.safe.ink":"⚠ ಆಲ್ಕೋಹಾಲ್ ಹತ್ತಿರ ಬೆಂಕಿ ಬೇಡ","c.safe.crude":"⚠ ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ, ಜ್ವಾಲೆ ಬೇಡ",
  "und.vol":"{v} mL ನೀರು ≈ {v} g",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g ಮಿಶ್ರಣದಲ್ಲಿ {w}% {x} ಇದೆ. ಪ್ರಕ್ರಿಯೆಗೆ ಒಟ್ಟು {tf} ನಿಮಿಷ ಬೇಕು, {t} ನಿಮಿಷ ನಡೆದಿದೆ; {loss}% ನಷ್ಟ. ಎಷ್ಟು {x} ಸಂಗ್ರಹವಾಗುತ್ತದೆ, ಎಷ್ಟು % ಮರುಪಡೆದಂತಾಗುತ್ತದೆ?",
  "s1b":"ಪ್ರಗತಿ = {t} ÷ {tf} = {pr}% (ಗರಿಷ್ಠ 100%)",
  "q2":"ಸಮುದ್ರದ ನೀರಿನ ಪ್ರತಿ ಲೀಟರಿನಲ್ಲಿ {c} g ಉಪ್ಪಿದೆ. {l}% ನಷ್ಟವಾದರೆ {V} ಲೀಟರಿನಿಂದ ಎಷ್ಟು ಉಪ್ಪು ಸಿಗುತ್ತದೆ?",
  "s2a":"ಇರುವ ಉಪ್ಪು = {V} × {c} = {s} g",
  "q3":"ಒಂದು ವರ್ಣರೇಖನದಲ್ಲಿ ದ್ರಾವಕ ಆರಂಭ ರೇಖೆಯಿಂದ {s} cm, ಒಂದು ಬಣ್ಣ {d} cm ಸಾಗಿವೆ. ಬಣ್ಣದ Rf ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"Rf = ಬಣ್ಣ ಸಾಗಿದ ದೂರ ÷ ದ್ರಾವಕ ಸಾಗಿದ ದೂರ",
  "q4":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {w}% ಉಪ್ಪಿರುವ {m} g ಮರಳು-ಉಪ್ಪು ಮಿಶ್ರಣವನ್ನು ಬೇರ್ಪಡಿಸಿ (ಕರಗಿಸಿ, ಸೋಸಿ, ಆವಿಯಾಗಿಸಿ) {g} g ಉಪ್ಪು ಪಡೆಯುತ್ತಾನೆ. ಎಷ್ಟು ಶೇಕಡಾ ಮರುಪಡೆದಿದೆ?",
  "ex.kjeldahl":"🥛 ಹಾಲಿನ ಪುಡಿಯಲ್ಲಿ ನೈಟ್ರೋಜನ್ (ಕೆಲ್ಡಾಲ್)",
  "m.kjeldahl":"ಕೆಲ್ಡಾಲ್ ವಿಧಾನ",
  "x.kjeldahl":"ನೈಟ್ರೋಜನ್",
  "t2.kjeldahl":"ಪರಿಮಾಣಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ: ಆಹಾರವನ್ನು ಸಾರೀಕೃತ H₂SO₄ ಜೊತೆ ಬಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ; ಅದು ನೈಟ್ರೋಜನ್ ಅನ್ನು ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್ ಆಗಿಸುತ್ತದೆ. ನಂತರ Na⁠OH NH₃ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಅದನ್ನು ಅಳತೆ ಮಾಡಿದ ಪ್ರಮಾಣಿತ ಆಮ್ಲಕ್ಕೆ ಕಳುಹಿಸುತ್ತಾರೆ; ಉಳಿದ ಆಮ್ಲದ ಟೈಟ್ರೇಶನ್ ನೈಟ್ರೋಜನ್ ತಿಳಿಸುತ್ತದೆ.",
  "t3.kjeldahl":"ಕೇಳಿ: ಪ್ರೋಟೀನ್ ತಿಳಿಯಲು ಪ್ರಯೋಗಾಲಯಗಳು ನೈಟ್ರೋಜನ್ ಏಕೆ ಅಳೆಯುತ್ತವೆ? (ಪ್ರೋಟೀನ್‌ಗಳಲ್ಲಿ ಸುಮಾರು 16% ನೈಟ್ರೋಜನ್ ಇದೆ; ಕೊಬ್ಬು, ಸಕ್ಕರೆಯಲ್ಲಿ ಇಲ್ಲ.)",
  "t4.kjeldahl":"ಡೈರಿಗಳು ಹಾಲನ್ನು ಹೀಗೆ ಪರೀಕ್ಷಿಸುತ್ತವೆ; ನೀರು ಬೆರೆಸುವುದು ಅಥವಾ ನಕಲಿ ನೈಟ್ರೋಜನ್ ಸೇರಿಸುವುದು ಸಿಕ್ಕಿಬೀಳುತ್ತದೆ. ನೈಟ್ರೋ, ಅಜೋ ಅಥವಾ ಉಂಗುರದ ನೈಟ್ರೋಜನ್‌ಗೆ (ಪಿರಿಡಿನ್‌ನಂತೆ) ಕೆಲ್ಡಾಲ್ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ. ಇಲ್ಲಿ {loss}% ಅಮೋನಿಯಾ ನಷ್ಟವಾಗುತ್ತದೆ.",
  "c.safe.kjeldahl":"⚠ ಶಿಕ್ಷಕರು ಮಾತ್ರ: ಬಿಸಿ ಸಾರೀಕೃತ ಆಮ್ಲ, ಹೊಗೆ ಕೋಣೆ",
  "ex.farm":"🌾 ಹೊಲ: ಒಕ್ಕಣೆ, ತೂರುವುದು ಮತ್ತು ಜರಡಿ ಹಿಡಿಯುವುದು","ex.dairy":"🥛 ಡೈರಿ: ಕೇಂದ್ರಾಪಗಾಮಿ ಮತ್ತು ಕಡೆಯುವುದು",
  "m.farm":"ತೂರುವುದು ಮತ್ತು ಜರಡಿ","m.dairy":"ಕೇಂದ್ರಾಪಗಾಮಿ ಬೇರ್ಪಡಿಕೆ","x.farm":"ಧಾನ್ಯ","x.dairy":"ಕೆನೆ (ಹಾಲಿನ ಕೊಬ್ಬು)",
  "t2.farm":"ಒಕ್ಕಣೆಯಲ್ಲಿ ತೆನೆಗಳನ್ನು ಬಡಿದು ಕಾಳುಗಳನ್ನು ಬಿಡಿಸುತ್ತಾರೆ. ತೂರುವಾಗ ಮಿಶ್ರಣವನ್ನು ಎತ್ತರದಿಂದ ಸುರಿಯುತ್ತಾರೆ: ಗಾಳಿ ಹಗುರ ಹೊಟ್ಟನ್ನು ಪಕ್ಕಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ, ಭಾರದ ಕಾಳು ನೇರವಾಗಿ ಕೆಳಗೆ ಬೀಳುತ್ತದೆ. ಜರಡಿ ನಯವಾದ ಹಿಟ್ಟು ಅಥವಾ ಮರಳನ್ನು ಬಿಟ್ಟು ದೊಡ್ಡ ತುಂಡುಗಳನ್ನು ತಡೆಯುತ್ತದೆ.",
  "t3.farm":"ಮನೆಯಲ್ಲಿ ಅಕ್ಕಿ ಅಥವಾ ಬೇಳೆಯಿಂದ ಕಲ್ಲು, ಕೆಟ್ಟ ಕಾಳುಗಳನ್ನು ಕೈಯಿಂದ ಆರಿಸುತ್ತಾರೆ. ಕಾಂತ ಮಿಶ್ರಣದಿಂದ ಕಬ್ಬಿಣದ ತುಂಡುಗಳನ್ನು ಎಳೆಯುತ್ತದೆ: ಗುಜರಿ ಅಂಗಡಿಗಳು ದೊಡ್ಡ ವಿದ್ಯುತ್ಕಾಂತಗಳನ್ನು ಹೀಗೆಯೇ ಬಳಸುತ್ತವೆ.",
  "t4.farm":"ಇಲ್ಲಿ {loss} % ಧಾನ್ಯ ಹೊಟ್ಟಿನೊಂದಿಗೆ ಅಥವಾ ಚೆಲ್ಲಿ ನಷ್ಟವಾಗುತ್ತದೆ. ಭಾರತ ಮತ್ತು ಅಮೆರಿಕದ ದೊಡ್ಡ ಹೊಲಗಳಲ್ಲಿ ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್‌ಗಳು ಕೊಯ್ಲು, ಒಕ್ಕಣೆ, ತೂರುವುದನ್ನು ಒಂದೇ ಯಂತ್ರದಲ್ಲಿ ಮಾಡುತ್ತವೆ.",
  "t2.dairy":"ಕೇಂದ್ರಾಪಗಾಮಿ ಯಂತ್ರ ಮಿಶ್ರಣವನ್ನು ತುಂಬ ವೇಗವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ: ಭಾರದ ಭಾಗಗಳು ಪ್ರತಿ ನಳಿಕೆಯ ತಳಕ್ಕೆ ಎಸೆಯಲ್ಪಡುತ್ತವೆ, ಹಗುರವಾದವು ಕೇಂದ್ರದ ಬಳಿ ಉಳಿಯುತ್ತವೆ. ಡೈರಿಯಲ್ಲಿ ಹಗುರ ಕೆನೆ ಭಾರದ ಕೆನೆರಹಿತ ಹಾಲಿನಿಂದ ಬೇರೆಯಾಗುತ್ತದೆ.",
  "t3.dairy":"ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ರಕ್ತದ ಮಾದರಿಗಳನ್ನು ಕೇಂದ್ರಾಪಗಾಮಿಯಲ್ಲಿ ತಿರುಗಿಸುತ್ತಾರೆ: ಕೆಂಪು ಕಣಗಳು ತಳಕ್ಕೆ ಕೂರುತ್ತವೆ, ತಿಳಿ ಹಳದಿ ಪ್ಲಾಸ್ಮಾ ಪರೀಕ್ಷೆಗಾಗಿ ಮೇಲೆ ಉಳಿಯುತ್ತದೆ. ಮೊಸರು ಅಥವಾ ಕೆನೆಯನ್ನು (ಕಡಗೋಲಿನಿಂದ) ಕಡೆದರೆ ಕೊಬ್ಬಿನ ಹನಿಗಳು ಸೇರಿ ಬೆಣ್ಣೆಯಾಗುತ್ತದೆ, ಮಜ್ಜಿಗೆ ಉಳಿಯುತ್ತದೆ.",
  "t4.dairy":"ಇಲ್ಲಿ {loss} % ಕೊಬ್ಬು ಕೆನೆರಹಿತ ಹಾಲಿನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಬಟ್ಟೆ ಒಣಗಿಸಲು ಹೀಗೆಯೇ ತಿರುಗಿಸುತ್ತದೆ.",
  "c.safe.farm":"⚠ ಧೂಳು: ಮೂಗು ಬಾಯಿ ಮುಚ್ಚಿ","c.safe.dairy":"⚠ ತಿರುಗುವ ಕೇಂದ್ರಾಪಗಾಮಿಯನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ",
  "c.winnow":"ಗಾಳಿಯಲ್ಲಿ ತೂರುವುದು","c.husk":"ಹಗುರ ಹೊಟ್ಟು","c.grain":"ಭಾರದ ಕಾಳು","c.sieve":"ಜರಡಿ","c.spin":"ತಿರುಗುವ ಕೇಂದ್ರಾಪಗಾಮಿ","c.cream":"ಕೆನೆ · ಕೆನೆರಹಿತ ಹಾಲು","c.butter":"ಕಡೆಯುವುದು: ಬೆಣ್ಣೆ",
  "q8":"{x} ಅನ್ನು ಯಾವ ವಿಧಾನದಿಂದ ಬೇರ್ಪಡಿಸುವುದು?","s8a":"ಯಾವುದು ಬೇರೆ ಎಂದು ಕೇಳಿ: ಗಾತ್ರ, ಭಾರ, ಕಾಂತೀಯ ಗುಣ, ತೇಲುವುದು ಅಥವಾ ತಳಕ್ಕೆ ಕೂರುವುದು.",
  "mx.husk":"ಧಾನ್ಯದಿಂದ ಹೊಟ್ಟು","mx.stone":"ಅಕ್ಕಿಯಿಂದ ಸಣ್ಣ ಕಲ್ಲುಗಳು","mx.cream":"ಹಾಲಿನಿಂದ ಕೆನೆ","mx.blood":"ಪ್ಲಾಸ್ಮಾದಿಂದ ರಕ್ತಕಣಗಳು","mx.iron":"ಮರಳಿನಿಂದ ಕಬ್ಬಿಣದ ಪುಡಿ","mx.butter":"ಮೊಸರಿನಿಂದ ಬೆಣ್ಣೆ","mx.chaff":"ತೌಡಿನಿಂದ ಹಿಟ್ಟು",
  "my.husk":"ಹೊಟ್ಟು ಕಾಳಿಗಿಂತ ತುಂಬ ಹಗುರ, ಆದ್ದರಿಂದ ಗಾಳಿ ಅದನ್ನು ಒಯ್ಯುತ್ತದೆ.","my.stone":"ಕಲ್ಲುಗಳು ಕಡಿಮೆ, ಸುಲಭವಾಗಿ ಕಾಣುತ್ತವೆ.","my.cream":"ಕೆನೆ ಕೆನೆರಹಿತ ಹಾಲಿಗಿಂತ ಹಗುರ; ವೇಗವಾಗಿ ತಿರುಗಿಸಿದರೆ ಬೇಗ ಬೇರೆಯಾಗುತ್ತದೆ.","my.blood":"ಕಣಗಳು ಪ್ಲಾಸ್ಮಾಕ್ಕಿಂತ ಭಾರ; ತಿರುಗಿಸಿದರೆ ತಳಕ್ಕೆ ಕೂರುತ್ತವೆ.","my.iron":"ಕಬ್ಬಿಣ ಕಾಂತೀಯ; ಮರಳು ಅಲ್ಲ.","my.butter":"ಅಲುಗಾಡಿಸಿದರೆ ಕೊಬ್ಬಿನ ಹನಿಗಳು ಸೇರಿ ಬೆಣ್ಣೆಯ ಉಂಡೆಗಳಾಗುತ್ತವೆ.","my.chaff":"ತೌಡಿನ ತುಂಡುಗಳು ನಯವಾದ ಹಿಟ್ಟಿಗಿಂತ ದೊಡ್ಡವು.",
  "ma.husk":"ತೂರುವುದು","ma.stone":"ಕೈಯಿಂದ ಆರಿಸುವುದು","ma.cream":"ಕೇಂದ್ರಾಪಗಾಮಿ ಬೇರ್ಪಡಿಕೆ","ma.blood":"ಕೇಂದ್ರಾಪಗಾಮಿ ಬೇರ್ಪಡಿಕೆ","ma.iron":"ಕಾಂತ","ma.butter":"ಕಡೆಯುವುದು","ma.chaff":"ಜರಡಿ ಹಿಡಿಯುವುದು",
  "c.digest":"ಮಾದರಿ + ಸಾರೀಕೃತ H₂SO₄",
  "c.acid":"ಪ್ರಮಾಣಿತ ಆಮ್ಲ",
  "t5":"ಲಾಸೈನ್ ಪರೀಕ್ಷೆ (ಗುಣಾತ್ಮಕ): ಶಿಕ್ಷಕರು ಸುರಕ್ಷಾ ಪರದೆಯ ಹಿಂದೆ ಸಂಯುಕ್ತವನ್ನು ಸೋಡಿಯಂ ಲೋಹದೊಂದಿಗೆ ಕರಗಿಸುತ್ತಾರೆ; N, S, ಹ್ಯಾಲೋಜನ್‌ಗಳು Na⁠CN, Na₂S, Na⁠X ಆಗುತ್ತವೆ. ನಂತರ N ಪ್ರಷ್ಯನ್ ನೀಲಿ, S ಸೋಡಿಯಂ ನೈಟ್ರೋಪ್ರುಸೈಡ್‌ನೊಂದಿಗೆ ನೇರಳೆ ಬಣ್ಣ, ಹ್ಯಾಲೋಜನ್‌ಗಳು Ag⁠NO₃ ಜೊತೆ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತವೆ.",
  "t6":"ಪರಿಮಾಣಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ: ಕಾರ್ಬನ್, ಹೈಡ್ರೋಜನ್ ಸುಟ್ಟು CO₂, H₂O ತೂಗುತ್ತಾರೆ; ನೈಟ್ರೋಜನ್ ಡ್ಯೂಮಾ (N₂ ಅನಿಲ ಗಾತ್ರ) ಅಥವಾ ಕೆಲ್ಡಾಲ್ (NH₃) ವಿಧಾನದಿಂದ; ಹ್ಯಾಲೋಜನ್ ಮತ್ತು ಸಲ್ಫರ್ ಕೇರಿಯಸ್ ವಿಧಾನದಿಂದ (ಧೂಮಯುಕ್ತ H⁠NO₃ ಜೊತೆ ಬಿಸಿ ಮಾಡಿ Ag⁠X ಅಥವಾ Ba⁠SO₄ ಆಗಿ ತೂಗಿ).",
  "t7":"ಶುದ್ಧೀಕರಣ ವಿಧಾನಗಳು: ಉತ್ಪತನ (ಕರ್ಪೂರ, ನ್ಯಾಫ್ಥಲೀನ್), ಸ್ಫಟಿಕೀಕರಣ, ಸರಳ, ಆಂಶಿಕ, ಕಡಿಮೆ ಒತ್ತಡದ ಮತ್ತು ಹಬೆ ಆಸವನ, ಬೇರ್ಪಡಿಸುವ ಆಲಿಕೆಯಿಂದ ವಿಭೇದಕ ಸಾರತೆಗೆತ, ವರ್ಣರೇಖನ. ಶುದ್ಧತೆಯನ್ನು ನಿಖರ ದ್ರವನ ಅಥವಾ ಕುದಿಯುವ ಬಿಂದುವಿನಿಂದ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "q5":"ಕೆಲ್ಡಾಲ್: {m} g ಸಾವಯವ ಸಂಯುಕ್ತದಿಂದ ಬಂದ ಅಮೋನಿಯಾ {M} M H₂SO₄ ನ {V} mL ಅನ್ನು ತಟಸ್ಥಗೊಳಿಸುತ್ತದೆ. ನೈಟ್ರೋಜನ್ ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"2NH₃ + H₂SO₄: n(NH₃) = 2 × {M} × {V} ÷ 1000 = {n} ಮೋಲ್",
  "q6":"ಕೇರಿಯಸ್ ವಿಧಾನ: {m} g ಸಾವಯವ ಸಂಯುಕ್ತ {w} g {s} ಕೊಡುತ್ತದೆ. {X} ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6a":"{s} ({M} g/ಮೋಲ್) ನಲ್ಲಿ {X} ಪಾಲು {A} ÷ {M}",
  "q7":"ಲಾಸೈನ್ ಪರೀಕ್ಷೆ: ಸೋಡಿಯಂ ಸಂಗಲನ ಸಾರ {o}. ಯಾವ ಧಾತು ಇದೆ?",
  "ob.pb":"Fe⁠SO₄ ಮತ್ತು ಆಮ್ಲದೊಂದಿಗೆ ಪ್ರಷ್ಯನ್ ನೀಲಿ ಕೊಡುತ್ತದೆ",
  "ob.vi":"ಸೋಡಿಯಂ ನೈಟ್ರೋಪ್ರುಸೈಡ್‌ನೊಂದಿಗೆ ನೇರಳೆ ಆಗುತ್ತದೆ",
  "ob.red":"Fe³⁺ ಜೊತೆ ರಕ್ತ ಕೆಂಪು ಆಗುತ್ತದೆ",
  "ob.wh":"Ag⁠NO₃ ಜೊತೆ ಬಿಳಿ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತದೆ, ಅಮೋನಿಯಾದಲ್ಲಿ ಕರಗುತ್ತದೆ",
  "ob.py":"Ag⁠NO₃ ಜೊತೆ ತಿಳಿ ಹಳದಿ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತದೆ, ಅಮೋನಿಯಾದಲ್ಲಿ ಭಾಗಶಃ ಕರಗುತ್ತದೆ",
  "ob.ye":"Ag⁠NO₃ ಜೊತೆ ಹಳದಿ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತದೆ, ಅಮೋನಿಯಾದಲ್ಲಿ ಕರಗುವುದಿಲ್ಲ",
  "s7a":"ಸೋಡಿಯಂ ಸಂಗಲನ ಧಾತುವನ್ನು ಸರಳ ಪರೀಕ್ಷೆ ಗುರುತಿಸುವ ಅಯಾನಾಗಿ ಬದಲಿಸುತ್ತದೆ",
  "s7b":"ಆದ್ದರಿಂದ ಸಂಯುಕ್ತದಲ್ಲಿ {e} ಇದೆ"
 }
},
kw:{
  en:{law:["separation technique","separating mixtures","separate a mixture","separation of mixture","method of separation","filtration","decantation","chromatography","distillation","percentage recovered","% recovered","kjeldahl","lassaigne","carius","qualitative analysis","quantitative analysis","purification"],
    ex:{salt:["sea water","seawater","sea salt","salt pan","salt from","evaporating dish","evaporation"],water:["muddy water","drinking water","filter paper","filtering","decant","purify water","water purifier","sand and water"],ink:["chromatography"," ink","ink colour","ink color","felt pen","sketch pen","marker pen","dyes"],crude:["crude oil","petroleum","fractional distillation","oil refinery","refinery","fractionating column"],kjeldahl:["kjeldahl","estimation of nitrogen","nitrogen estimation","lassaigne","carius","sodium fusion"],farm:["winnow","threshing","sieving","handpick","hand-pick"],dairy:["centrifug","churn","cream separator"]},
    param:{m:["mixture"],t:["time"]},
    gram:["gram"],litre:["litre","liter"],minute:["min"],lost:["lost","loss","wasted"],rb:[]},
  es:{law:["técnicas de separación","separar una mezcla","separación de mezclas","filtración","decantación","cromatografía","destilación","porcentaje recuperado","kjeldahl","lassaigne","carius","análisis cualitativo","análisis cuantitativo","purificación"],
    ex:{salt:["agua de mar","sal marina","salinas","sal de","evaporación"],water:["agua turbia","agua potable","papel de filtro","filtrar","decantar","purificar el agua"],ink:["cromatografía","tinta","rotulador","colorantes"],crude:["petróleo crudo","petróleo","destilación fraccionada","refinería"],kjeldahl:["kjeldahl","lassaigne","carius","determinación de nitrógeno"],farm:["aventar","aventado","trillar","trilla","tamizar"],dairy:["centrifug","batir la mantequilla","lechería","separadora de nata"]},
    param:{m:["mezcla"],t:["tiempo"]},
    gram:["gramo"],litre:["litro"],minute:["min"],lost:["perdid","pérdida"],rb:["aventar","centrifug","trilla","lechería","separación","destilación","kjeldahl","lassaigne","carius"]},
  hi:{law:["पृथक्करण","मिश्रण को अलग","निस्यंदन","निस्पंदन","निथारना","वर्णलेखन","आसवन","प्राप्ति","केल्डाल","लैसें","केरियस","गुणात्मक विश्लेषण","मात्रात्मक विश्लेषण","शोधन"],
    ex:{salt:["समुद्री जल","समुद्र के पानी","समुद्री नमक","नमक की क्यारी","वाष्पन"],water:["गंदा पानी","मटमैला पानी","पीने का पानी","फ़िल्टर पेपर","फिल्टर पेपर","छान","निथार"],ink:["वर्णलेखन","स्याही","स्केच पेन","रंजक"],crude:["कच्चा तेल","कच्चे तेल","पेट्रोलियम","प्रभाजी आसवन","रिफ़ाइनरी","रिफाइनरी"],kjeldahl:["केल्डाल","लैसें","केरियस","नाइट्रोजन का आकलन"],farm:["फटकना","फटकने","थ्रेशिंग","छलनी","बीनना"],dairy:["अपकेंद्र","मथना","मथानी","मलाई"]},
    param:{m:["मिश्रण"],t:["समय"]},
    gram:["ग्राम"],litre:["लीटर"],minute:["मिनट"],lost:["नष्ट","बर्बाद"],rb:["फटकना","अपकेंद्र","मथना","पृथक्करण","निस्यंदन","आसवन","वर्णलेखन","केल्डाल","लैसें","केरियस"]},
  te:{law:["వేర్పాటు","వేరుచేయ","వడపోత","తేర్చడ","క్రొమటోగ్రఫీ","స్వేదన","పొందిన శాతం","కెల్డాల్","లాసైన్","కేరియస్","గుణాత్మక విశ్లేషణ","పరిమాణాత్మక విశ్లేషణ"],
    ex:{salt:["సముద్రపు నీ","సముద్ర నీ","ఉప్పు మడు","బాష్పీభవన"],water:["బురద నీ","తాగునీ","వడపోత కాగిత","శుద్ధి"],ink:["క్రొమటోగ్రఫీ","వర్ణలేఖన","సిరా","స్కెచ్ పెన్"],crude:["ముడి చమురు","పెట్రోలియం","అంశిక స్వేదన","రిఫైనరీ"],kjeldahl:["కెల్డాల్","లాసైన్","కేరియస్"],farm:["తూర్పార","నూర్పిడి","జల్లెడ"],dairy:["సెంట్రిఫ్యూజ్","అపకేంద్రణ","చిలక","మీగడ"]},
    param:{m:["మిశ్రమ"],t:["సమయ"]},
    gram:["గ్రాము","గ్రాం"],litre:["లీటర","లీటరు"],minute:["నిమిష"],lost:["పోయి","నష్ట"],rb:["తూర్పార","సెంట్రిఫ్యూజ్","చిలక","వేర్పాటు","వడపోత","స్వేదన","క్రొమటోగ్రఫీ","కెల్డాల్","లాసైన్","కేరియస్"]},
  ta:{law:["பிரித்தல்","கலவையைப் பிரி","வடிகட்டுதல்","தெளிய வைத்து","வண்ணப்பிரிகை","காய்ச்சி வடித்தல்","மீட்பு","கெல்டால்","லாசைன்","கேரியஸ்","பண்பறி பகுப்பாய்வு","அளவறி பகுப்பாய்வு"],
    ex:{salt:["கடல் நீ","உப்பளம்","கடல் உப்பு","ஆவியாதல்"],water:["சேற்று நீ","குடிநீ","வடிதாள்","சுத்திகரி"],ink:["வண்ணப்பிரிகை","குரோமட்டோகிராபி","மை ","மையின்","ஸ்கெட்ச் பேனா"],crude:["கச்சா எண்ணெய்","பெட்ரோலியம்","பின்னக் காய்ச்சி","சுத்திகரிப்பு ஆலை"],kjeldahl:["கெல்டால்","லாசைன்","கேரியஸ்"],farm:["தூற்றுதல்","கதிரடித்தல்","சலித்தல்","சல்லடை"],dairy:["மையவிலக்","கடைதல்","பாலாடை"]},
    param:{m:["கலவை"],t:["நேரம்"]},
    gram:["கிராம்"],litre:["லிட்டர்"],minute:["நிமிட"],lost:["இழப்","வீண்"],rb:["தூற்றுதல்","மையவிலக்","கடைதல்","பிரித்தல்","வடிகட்டு","காய்ச்சி வடி","வண்ணப்பிரிகை","கெல்டால்","லாசைன்","கேரியஸ்"]},
  kn:{law:["ಬೇರ್ಪಡಿಸು","ಬೇರ್ಪಡಿಕೆ","ಸೋಸುವಿಕೆ","ತಿಳಿ ತೆಗೆ","ವರ್ಣರೇಖನ","ಆಸವನ","ಮರುಪಡೆ","ಕೆಲ್ಡಾಲ್","ಲಾಸೈನ್","ಕೇರಿಯಸ್","ಗುಣಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ","ಪರಿಮಾಣಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ"],
    ex:{salt:["ಸಮುದ್ರದ ನೀರ","ಸಮುದ್ರ ನೀರ","ಉಪ್ಪಿನ ಆಗರ","ಆವಿಯಾಗು"],water:["ಕೆಸರು ನೀರ","ಕುಡಿಯುವ ನೀರ","ಸೋಸುಕಾಗದ","ಶುದ್ಧೀಕರಣ"],ink:["ವರ್ಣರೇಖನ","ಕ್ರೊಮ್ಯಾಟೋಗ್ರಫಿ","ಶಾಯಿ","ಸ್ಕೆಚ್ ಪೆನ್"],crude:["ಕಚ್ಚಾ ತೈಲ","ಪೆಟ್ರೋಲಿಯಂ","ಆಂಶಿಕ ಆಸವನ","ಸಂಸ್ಕರಣಾಗಾರ"],kjeldahl:["ಕೆಲ್ಡಾಲ್","ಲಾಸೈನ್","ಕೇರಿಯಸ್"],farm:["ತೂರುವ","ಒಕ್ಕಣೆ","ಜರಡಿ"],dairy:["ಕೇಂದ್ರಾಪಗಾಮಿ","ಕಡೆಯುವ","ಕೆನೆ"]},
    param:{m:["ಮಿಶ್ರಣ"],t:["ಸಮಯ"]},
    gram:["ಗ್ರಾಂ"],litre:["ಲೀಟರ"],minute:["ನಿಮಿಷ"],lost:["ನಷ್ಟ"],rb:["ತೂರುವ","ಕೇಂದ್ರಾಪಗಾಮಿ","ಕಡೆಯುವ","ಬೇರ್ಪಡಿಸು","ಸೋಸುವಿಕೆ","ಆಸವನ","ವರ್ಣರೇಖನ","ಕೆಲ್ಡಾಲ್","ಲಾಸೈನ್","ಕೇರಿಯಸ್"]}
}
});
})(window.TB);
