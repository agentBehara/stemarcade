// Animal Morphology & Anatomy (earthworm, cockroach, frog) — STEM Arcade Teacher Board topic. One file = one topic: scene, talk points,
// problems, prompt parsing and every string in 6 languages (NCERT class 11, Zoology ch 2). Schematic labelled diagrams only — no dissection.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='animalmorph', tx=TB.tr(ID);
const ORGS=['🪱','🪳','🐸'], SYS=['🔎','🍴','🫀','🧠','🥚'], PRE=['ew','cr','fr'];
const oi=p=>Math.max(0,ORGS.indexOf(p.org)), si=p=>Math.max(0,SYS.indexOf(p.sys));
// earthworm: the first 30 segments are drawn enlarged, the rest squeezed (schematic)
const sx=k=>k<=30?300+14*k:720+180*(Math.min(k,110)-30)/80;
const BL=[600,540,540];   // drawn body length (px) of each animal, for the scale bar
// labelled parts: [system, key, anchor x, anchor y, label x, label y]
const PARTS=[
 [[0,'pro',292,262,330,122],[0,'cli',sx(15),250,450,166],[0,'set',sx(22),297,500,410],[0,'anus',904,270,850,410],
  [1,'ph',sx(2.5),270,330,166],[1,'giz',sx(8.8),270,430,122],[1,'st',sx(12),270,560,166],[1,'int',sx(40),270,760,122],
  [2,'dv',sx(40),252,700,122],[2,'hrt',sx(10),272,420,122],[2,'neph',sx(60),282,780,410],[2,'skin',sx(20),292,480,410],
  [3,'brain',sx(2.5),256,330,122],[3,'ring',sx(3.5),282,420,410],[3,'vnc',sx(50),286,700,410],
  [4,'spt',sx(7.5),262,360,122],[4,'tes',sx(11),262,500,122],[4,'ov',sx(12.9),278,470,410],[4,'gp',sx(16.5),292,640,410]],
 [[0,'ant',330,150,380,104],[0,'eye',336,250,350,430],[0,'leg',470,160,520,104],[0,'wing',640,240,680,150],[0,'cerci',845,254,850,410],
  [1,'crop',440,256,420,150],[1,'giz',492,282,480,410],[1,'hc',508,256,580,104],[1,'mt',626,292,650,430],[1,'rec',780,262,800,150],
  [2,'hrt',600,270,600,150],[2,'hae',700,296,730,410],[2,'spi',563,214,540,104],[2,'tra',650,242,770,104],
  [3,'brain',345,262,380,104],[3,'vnc',560,282,600,410],[3,'omm',338,298,380,440],
  [4,'tes',650,242,650,150],[4,'ov',620,300,620,410],[4,'oot',880,330,850,440]],
 [[0,'eye',380,226,360,104],[0,'tym',420,214,500,104],[0,'web',800,140,800,104],[0,'skin',560,300,590,430],
  [1,'tng',345,270,340,430],[1,'st',470,250,440,104],[1,'liv',450,300,470,410],[1,'int',560,270,600,104],[1,'clo',680,270,720,430],
  [2,'hrt',445,270,400,104],[2,'lung',500,225,560,104],[2,'kid',620,290,650,430],
  [3,'brain',360,270,350,104],[3,'cn',352,250,500,104],[3,'sc',560,270,590,430],
  [4,'tes',600,248,600,104],[4,'clo',680,270,700,430],[4,'spawn',860,300,850,160]]];
const ANIM=[0,1,1,2,1,0], PT=['typh','hc','mt','nict','oot','set'];
// an animal of this topic AND an anatomy / organ-system word (any order, any language) → strong boost
const RA='earthworm|earth worm|cockroach|frog|pheretima|periplaneta|lombriz|cucaracha|\\brana\\b|केंचु|तिलचट्ट|मेंढक|వానపాము|బొద్దింక|కప్ప|மண்புழு|கரப்பான்|தவளை|ಎರೆಹುಳು|ಜಿರಳೆ|ಕಪ್ಪೆ';
const RB='anatom|morpholog|system|extern|feature|digest|nervous|reproduct|circulat|heart|lung|brain|sistema|rasgos|morfolog|शारीरिकी|आकारिकी|तंत्र|बाहरी|అంతర్నిర్మాణ|స్వరూప|వ్యవస్థ|బాహ్య|உள்ளமைப்பு|புற அமைப்பு|மண்டல|ಅಂಗರಚನೆ|ಬಾಹ್ಯ|ವ್ಯೂಹ|ಹೃದಯ|ಶ್ವಾಸಕೋಶ';
const SEG={6:'6',8:'8',10:'10',12:'12',15:'15',18:'18'};
TB.topic({
id:ID, subj:'bio', ord:71.5,
hint:[],
// anatomy words + one of the three animals beat Animal Kingdom (body plan) and the plant morphology / anatomy topics
route:[{re:'('+RA+').*('+RB+')|('+RB+').*('+RA+')', kw:'am', s:20}],   // 20: also beats Decomposition's earthworm boost (14 + example) for "earthworm digestive system"
formula:'body → organ systems → organs',
params:{ org:{l:'p.org',choice:ORGS}, sys:{l:'p.sys',choice:SYS}, L:{l:'p.L',u:'cm',min:1,max:30,step:0.5,kind:'length'} },
examples:[
  {id:'farm',set:{org:'🪱',sys:'🔎',L:15}},
  {id:'kitchen',set:{org:'🪳',sys:'🔎',L:4}},
  {id:'pond',set:{org:'🐸',sys:'🔎',L:9}},
  {id:'chart',set:{org:'🪱',sys:'🍴',L:15}},
  {id:'museum',set:{org:'🪳',sys:'🧠',L:4.5}},
  {id:'fair',set:{org:'🐸',sys:'🫀',L:9}}
],
calc(p){ const o=oi(p), s=si(p), L=clamp(+p.L||1,1,30); return {o,s,L,seg:L*10/110,ppc:BL[o]/L}; },
vals(p,r){ return [[tx('v.org'),tx('o.'+r.o)],[tx('v.sys'),tx('sy.'+r.s)],[tx('p.L'),fmt(r.L)+' cm'],[tx('v.plan'),tx('k.'+r.o)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), v={L:fmt(r.L),sys:tx('sy.'+r.s),mm:fmt(r.L*10),seg:fmt(r.seg,1)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['farm','kitchen','pond','chart','museum','fair'].includes(ex.id)?S(ex.id):'')+' '+S('b'+r.o,v));
  out.push(S('levels'));
  out.push(S('g'+r.o,v));
  out.push(S('d'+r.s+r.o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1.'+r.o,{L:fmt(r.L),s:fmt(r.seg,1)}),tx('d.'+r.o+'.'+r.s),tx('t3.'+ex.id),tx('t4.'+r.s)]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, o=r.o, s=r.s, id=ex.id, pu=fin?1:0.65+0.35*Math.sin(t*3);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: where the animal is met (setting of the example)
  const BG={farm:['#a5d6a7','#6d4c41'],kitchen:['#37474f','#263238'],pond:['#81d4fa','#1565c0'],chart:['#fff8e1','#8d6e63'],museum:['#d7ccc8','#5d4037'],fair:['#e1bee7','#7b1fa2']}[id]||['#a5d6a7','#6d4c41'];
  c.fillStyle=BG[0]; rr(c,12,48,228,484,14); c.fill(); c.fillStyle=BG[1]; rr(c,12,330,228,202,14); c.fill();
  c.font='64px '+CF; c.textAlign='center'; c.textBaseline='middle';
  const bob=fin?0:Math.sin(t*2)*6; c.fillText({farm:'🌾',kitchen:'🍽',pond:'🪷',chart:'📋',museum:'🏛',fair:'🏆'}[id]||'🌾',126,170);
  c.font='56px '+CF; c.fillText(ORGS[o],126,300+bob);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; label(c,tx('c.set.'+id),126,72,THEME.ink,13);
  label(c,tx('o.'+o),126,400,THEME.ink,12); label(c,tx('c.sch'),126,430,THEME.muted,11);
  // ---- main panel: schematic body (head on the left)
  c.fillStyle=THEME.panel; rr(c,252,48,696,484,14); c.fill();
  label(c,tx('sy.'+s),600,72,THEME.gold,15);
  const ink=THEME.ink, mut=THEME.muted;
  c.lineCap='round'; c.lineJoin='round';
  if(o===0){ // ===== earthworm (drawn 1.6× taller about y = 270)
    c.save(); c.translate(0,270); c.scale(1,1.6); c.translate(0,-270);
    c.fillStyle='#e8a39a'; rr(c,296,248,608,44,22); c.fill(); c.fillStyle='#e8a39a'; c.beginPath(); c.ellipse(292,270,10,12,0,0,7); c.fill();
    if(s===0){ c.fillStyle='#8d3b2f'; c.fillRect(sx(13),248,sx(16)-sx(13),44); }
    c.strokeStyle='rgba(90,40,30,0.55)'; c.lineWidth=1.2; c.beginPath(); for(let k=1;k<=30;k++){ c.moveTo(sx(k),250); c.lineTo(sx(k),290); } for(let k=32;k<108;k+=3){ c.moveTo(sx(k),252); c.lineTo(sx(k),288); } c.stroke();
    if(s===0){ c.strokeStyle='#4e342e'; c.lineWidth=2; c.beginPath(); for(let k=2;k<29;k++){ if(k>=14&&k<=16) continue; c.moveTo(sx(k+0.5),292); c.lineTo(sx(k+0.5)+3,298); } c.stroke(); }
    if(s===1){ c.fillStyle='#ffcc80'; rr(c,sx(0.3),258,sx(4)-sx(0.3),24,10); c.fill(); c.fillRect(sx(4),266,sx(7.8)-sx(4),8);
      c.fillStyle='#795548'; c.beginPath(); c.ellipse(sx(8.8),270,sx(9.8)-sx(8.8)+2,14,0,0,7); c.fill();
      c.fillStyle='#ffb74d'; rr(c,sx(9.8),262,sx(14.8)-sx(9.8),16,7); c.fill(); c.fillStyle='#ffe0b2'; rr(c,sx(15),260,896-sx(15),20,9); c.fill();
      c.strokeStyle='#e65100'; c.lineWidth=2; c.beginPath(); c.moveTo(sx(26),270); c.lineTo(sx(35),270); c.stroke();
      c.fillStyle='#5d4037'; for(let i=0;i<8;i++){ const f=fin?i/8:((t*0.08+i/8)%1), x=300+f*596; c.beginPath(); c.arc(x,270,3.5,0,7); c.fill(); } }
    if(s===2){ c.strokeStyle='#c62828'; c.lineWidth=4; c.beginPath(); c.moveTo(300,253); c.lineTo(900,253); c.stroke(); c.lineWidth=2.5; c.beginPath(); c.moveTo(300,287); c.lineTo(900,287); c.stroke();
      c.lineWidth=5; c.globalAlpha=pu; c.beginPath(); for(const k of [7,9,12,13]){ c.moveTo(sx(k+0.5),254); c.lineTo(sx(k+0.5),286); } c.stroke(); c.globalAlpha=1;
      c.fillStyle='#ffcdd2'; for(let i=0;i<10;i++){ const f=fin?i/10:((i/10-t*0.06)%1+1)%1; c.beginPath(); c.arc(300+f*600,253,2.5,0,7); c.fill(); }
      c.fillStyle='#2e7d32'; for(let k=16;k<108;k+=(k<30?2:6)){ c.beginPath(); c.arc(sx(k+0.5),280,2.6,0,7); c.fill(); }
      c.strokeStyle='#1e88e5'; c.lineWidth=2; c.setLineDash([4,5]); rr(c,294,246,612,48,24); c.stroke(); c.setLineDash([]); }
    if(s===3){ c.fillStyle='#fdd835'; c.beginPath(); c.arc(sx(2.2),256,4.5,0,7); c.arc(sx(2.9),256,4.5,0,7); c.fill();
      c.strokeStyle='#fdd835'; c.lineWidth=2.5; c.beginPath(); c.ellipse(sx(3.5),270,6,15,0,0,7); c.stroke(); c.beginPath(); c.moveTo(sx(4),286); c.lineTo(896,286); c.stroke();
      c.fillStyle='#f9a825'; for(let k=4;k<108;k+=(k<30?1:3)){ c.beginPath(); c.arc(sx(k+0.5),286,2.6,0,7); c.fill(); }
      const f=fin?0.4:(t*0.25)%1; c.fillStyle=THEME.force; c.beginPath(); c.arc(sx(4)+f*(896-sx(4)),286,5,0,7); c.fill(); }
    if(s===4){ c.globalAlpha=pu; c.fillStyle='#7e57c2'; for(let k=6;k<=9;k++){ c.beginPath(); c.arc(sx(k+0.5),261,4.5,0,7); c.fill(); }
      c.fillStyle='#29b6f6'; for(const k of [10,11]){ c.beginPath(); c.ellipse(sx(k+0.5),263,5,8,0,0,7); c.fill(); }
      c.fillStyle='#ec407a'; c.beginPath(); c.arc(sx(12.9),278,5,0,7); c.fill(); c.globalAlpha=1;
      c.fillStyle='#4a148c'; c.beginPath(); c.arc(sx(14.5),292,3.5,0,7); c.arc(sx(18.5)-4,292,3,0,7); c.arc(sx(18.5)+4,292,3,0,7); c.fill(); }
    c.restore(); c.fillStyle=mut; c.font='600 12px '+CF; c.textAlign='right'; c.fillText(tx('c.nts'),936,476,300);
  } else if(o===1){ // ===== cockroach
    c.strokeStyle='#5d4037'; c.lineWidth=3; const wv=fin?0:Math.sin(t*2.5)*8;
    c.beginPath(); c.moveTo(322,256); c.quadraticCurveTo(290,170+wv,330,150); c.quadraticCurveTo(380,120,450,112+wv); c.stroke();
    c.beginPath(); c.moveTo(322,284); c.quadraticCurveTo(290,370-wv,330,390); c.quadraticCurveTo(380,420,450,428-wv); c.stroke();
    c.lineWidth=4; const LEG=[[410,214,400,170,370,150],[464,216,470,160,450,128],[500,214,540,160,590,140]];
    c.beginPath(); for(const [a,b,d,e,f,g] of LEG){ c.moveTo(a,b); c.lineTo(d,e); c.lineTo(f,g); c.moveTo(a,540-b); c.lineTo(d,540-e); c.lineTo(f,540-g); } c.stroke();
    c.fillStyle='#8d6e63'; for(let i=0;i<10;i++){ const x=518+i*30, h=60-i*3.6; rr(c,x,270-h,30,2*h,8); c.fill(); }
    c.strokeStyle='rgba(60,30,20,0.5)'; c.lineWidth=1.2; c.beginPath(); for(let i=1;i<10;i++){ const x=518+i*30, h=60-i*3.6; c.moveTo(x,270-h); c.lineTo(x,270+h); } c.stroke();
    c.fillStyle='#6d4c41'; c.beginPath(); c.ellipse(410,270,36,58,0,0,7); c.fill(); rr(c,446,216,36,108,8); c.fill(); rr(c,482,214,36,112,8); c.fill();
    c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(345,270,32,34,0,0,7); c.fill();
    c.strokeStyle='#5d4037'; c.lineWidth=3; c.beginPath(); c.moveTo(816,262); c.lineTo(852,248); c.moveTo(816,278); c.lineTo(852,292); c.stroke();
    c.fillStyle='#212121'; c.beginPath(); c.ellipse(336,246,9,7,0,0,7); c.ellipse(336,294,9,7,0,0,7); c.fill();
    if(s===0){ c.fillStyle='rgba(161,110,60,0.55)'; c.beginPath(); c.ellipse(610,236,170,30,-0.05,0,7); c.fill(); c.beginPath(); c.ellipse(610,304,170,30,0.05,0,7); c.fill(); }
    if(s===1){ c.fillStyle='#ffcc80'; c.fillRect(350,266,60,8); c.beginPath(); c.ellipse(440,270,38,22,0,0,7); c.fill();
      c.fillStyle='#795548'; c.beginPath(); c.arc(492,270,12,0,7); c.fill();
      c.strokeStyle='#ffb74d'; c.lineWidth=4; c.beginPath(); for(let i=0;i<7;i++){ const a=-1.3+i*0.43; c.moveTo(506,270); c.lineTo(506+Math.cos(a)*6+4,270+Math.sin(a)*22); } c.stroke();
      c.fillStyle='#ffe0b2'; c.fillRect(506,264,118,12); c.fillRect(624,265,160,10); c.beginPath(); c.ellipse(780,270,22,12,0,0,7); c.fill();
      c.strokeStyle='#fdd835'; c.lineWidth=1.3; c.beginPath(); for(let i=0;i<12;i++){ const y0=250+i*3.5; c.moveTo(626,270); c.bezierCurveTo(600,y0-30,660,y0+(i%2?40:-40),640+i*3,y0+(i<6?-38:38)); } c.stroke();
      c.fillStyle='#5d4037'; for(let i=0;i<6;i++){ const f=fin?i/6:((t*0.1+i/6)%1), x=350+f*456; c.beginPath(); c.arc(x,270,3.5,0,7); c.fill(); } }
    if(s===2){ c.strokeStyle='#c8e6c9'; c.lineWidth=1.5; c.beginPath(); for(let i=0;i<10;i++){ const x=i<2?464+i*36:533+(i-2)*30, h=i<2?52:60-(i-2)*3.6;
        c.moveTo(x,270-h+6); c.lineTo(x+8,270-h/2); c.lineTo(x+14,262); c.moveTo(x,270+h-6); c.lineTo(x+8,270+h/2); c.lineTo(x+14,278); } c.stroke();
      c.fillStyle='#1b5e20'; for(let i=0;i<10;i++){ const x=i<2?464+i*36:533+(i-2)*30, h=i<2?52:60-(i-2)*3.6; c.beginPath(); c.arc(x,270-h+6,4,0,7); c.arc(x,270+h-6,4,0,7); c.fill(); }
      c.fillStyle='#ef9a9a'; c.globalAlpha=pu; for(let i=0;i<13;i++){ c.beginPath(); c.ellipse(430+i*28.5,270,13,8,0,0,7); c.fill(); } c.globalAlpha=1;
      c.fillStyle='#fff59d'; for(let i=0;i<12;i++){ const f=fin?i/12:((i/12-t*0.07)%1+1)%1; c.beginPath(); c.arc(420+f*380,270,2.5,0,7); c.fill();
        const g=fin?i/12:((i/12+t*0.05)%1), yy=i%2?298:242; c.beginPath(); c.arc(430+g*370,yy,2.5,0,7); c.fill(); } }
    if(s===3){ c.fillStyle='#fdd835'; c.beginPath(); c.arc(340,262,7,0,7); c.arc(352,262,7,0,7); c.fill();
      c.strokeStyle='#fdd835'; c.lineWidth=2.5; c.beginPath(); c.moveTo(346,268); c.lineTo(700,282); c.stroke();
      c.fillStyle='#f9a825'; for(const x of [410,464,500,533,563,593,623,653,683]){ c.beginPath(); c.arc(x,268+(x-346)*14/354,5,0,7); c.fill(); }
      c.fillStyle='#90caf9'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(331+(i%3)*5,288+Math.floor(i/3)*5,2,0,7); c.fill(); }
      const f=fin?0.5:(t*0.3)%1; c.fillStyle=THEME.force; c.beginPath(); c.arc(346+f*354,268+f*14,5,0,7); c.fill(); }
    if(s===4){ c.globalAlpha=pu; c.fillStyle='#29b6f6'; c.beginPath(); c.ellipse(650,242,30,9,0,0,7); c.fill(); c.fillStyle='#ec407a'; c.beginPath(); c.ellipse(620,300,60,11,0,0,7); c.fill(); c.globalAlpha=1;
      c.fillStyle='#4e342e'; rr(c,866,318,30,22,6); c.fill(); c.strokeStyle='#a1887f'; c.lineWidth=1.2; c.beginPath(); for(let i=1;i<6;i++){ c.moveTo(866+i*5,318); c.lineTo(866+i*5,340); } c.stroke(); }
  } else { // ===== frog
    c.fillStyle='#689f38'; const kk=fin?0:Math.sin(t*1.6)*6;
    c.strokeStyle='#558b2f'; c.lineWidth=14; c.beginPath(); c.moveTo(670,215); c.lineTo(760,170+kk); c.lineTo(700,150); c.moveTo(670,325); c.lineTo(760,370-kk); c.lineTo(700,390); c.stroke();
    c.lineWidth=8; c.beginPath(); c.moveTo(450,205); c.lineTo(430,160); c.lineTo(410,148); c.moveTo(450,335); c.lineTo(430,380); c.lineTo(410,392); c.stroke();
    c.fillStyle='#7cb342'; for(const sg of [1,-1]){ c.beginPath(); c.moveTo(700,270-120*sg); c.lineTo(810,270-150*sg); c.lineTo(820,270-118*sg); c.lineTo(805,270-100*sg); c.closePath(); c.fill(); }
    c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(540,270,150,88,0,0,7); c.fill(); c.beginPath(); c.ellipse(390,270,62,64,0,0,7); c.fill();
    c.fillStyle='#33691e'; for(const [x,y] of [[520,230],[600,300],[560,250],[480,310],[640,240]]){ c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
    c.fillStyle='#c5e1a5'; c.beginPath(); c.arc(380,226,14,0,7); c.arc(380,314,14,0,7); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(382,226,6,0,7); c.arc(382,314,6,0,7); c.fill();
    c.fillStyle='#212121'; c.beginPath(); c.arc(336,258,2.5,0,7); c.arc(336,282,2.5,0,7); c.fill();
    if(s===0){ c.fillStyle='#a1887f'; c.beginPath(); c.arc(420,214,10,0,7); c.arc(420,326,10,0,7); c.fill(); c.strokeStyle='rgba(144,202,249,0.9)'; c.lineWidth=3; c.beginPath(); c.arc(380,226,15,3.6,5.8); c.stroke();
      c.fillStyle='rgba(179,229,252,0.8)'; for(let i=0;i<6;i++){ const f=fin?i/6:((t*0.2+i/6)%1); c.beginPath(); c.arc(470+i*30,215+f*110,2.5,0,7); c.fill(); } }
    if(s===1){ c.strokeStyle='#f48fb1'; c.lineWidth=4; c.beginPath(); c.moveTo(332,270); c.lineTo(360,270); c.moveTo(332,270); c.lineTo(324,262); c.moveTo(332,270); c.lineTo(324,278); c.stroke();
      c.fillStyle='#ffcc80'; c.fillRect(360,266,80,8); c.beginPath(); c.ellipse(470,250,42,18,-0.25,0,7); c.fill();
      c.fillStyle='#8d4b3c'; c.beginPath(); c.ellipse(450,300,42,22,0.2,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(470,306,6,0,7); c.fill();
      c.strokeStyle='#ffe0b2'; c.lineWidth=7; c.beginPath(); for(let a=0;a<12;a+=0.3){ const rad=6+a*2; const x=560+Math.cos(a)*rad, y=270+Math.sin(a)*rad*0.8; a?c.lineTo(x,y):c.moveTo(x,y); } c.lineTo(680,270); c.stroke();
      c.fillStyle='#4e342e'; c.beginPath(); c.arc(680,270,6,0,7); c.fill();
      const f=fin?0.5:(t*0.2)%1; c.fillStyle='#5d4037'; c.beginPath(); c.arc(360+f*320,f<0.4?270:270+Math.sin(f*30)*8,4,0,7); c.fill(); }
    if(s===2){ c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(500,225,40,17,0.2,0,7); c.ellipse(500,315,40,17,-0.2,0,7); c.fill();
      c.fillStyle='#8e2b2b'; c.beginPath(); c.ellipse(620,250,24,10,0,0,7); c.ellipse(620,290,24,10,0,0,7); c.fill();
      c.globalAlpha=pu; c.fillStyle='#3949ab'; c.beginPath(); c.arc(430,258,9,0,7); c.fill(); c.fillStyle='#c62828'; c.beginPath(); c.arc(430,282,9,0,7); c.fill();
      c.fillStyle='#8e24aa'; c.beginPath(); c.moveTo(440,254); c.lineTo(468,270); c.lineTo(440,286); c.closePath(); c.fill(); c.globalAlpha=1;
      c.strokeStyle='rgba(198,40,40,0.5)'; c.lineWidth=2; c.beginPath(); c.ellipse(540,270,120,62,0,0,7); c.stroke();
      c.fillStyle='#ffcdd2'; for(let i=0;i<10;i++){ const a=fin?i*0.63:t*0.8+i*0.63; c.beginPath(); c.arc(540+Math.cos(a)*120,270+Math.sin(a)*62,3,0,7); c.fill(); } }
    if(s===3){ c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(345,270,9,12,0,0,7); c.ellipse(365,270,8,10,0,0,7); c.ellipse(385,270,8,9,0,0,7); c.fill();
      c.strokeStyle='#fdd835'; c.lineWidth=3; c.beginPath(); c.moveTo(393,270); c.lineTo(680,270); c.stroke(); c.lineWidth=1.5; c.beginPath();
      for(let i=0;i<5;i++){ c.moveTo(345+i*10,262); c.lineTo(340+i*12,240-i*2); c.moveTo(345+i*10,278); c.lineTo(340+i*12,300+i*2); }
      for(let x=420;x<680;x+=26){ c.moveTo(x,270); c.lineTo(x+10,250); c.moveTo(x,270); c.lineTo(x+10,290); } c.stroke();
      const f=fin?0.5:(t*0.3)%1; c.fillStyle=THEME.force; c.beginPath(); c.arc(393+f*287,270,5,0,7); c.fill(); }
    if(s===4){ c.fillStyle='rgba(142,43,43,0.35)'; c.beginPath(); c.ellipse(620,250,24,10,0,0,7); c.ellipse(620,290,24,10,0,0,7); c.fill();
      c.globalAlpha=pu; c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(600,248,16,8,0,0,7); c.ellipse(600,292,16,8,0,0,7); c.fill(); c.globalAlpha=1;
      c.fillStyle='#4e342e'; c.beginPath(); c.arc(680,270,6,0,7); c.fill();
      c.fillStyle='rgba(129,212,250,0.6)'; c.beginPath(); c.ellipse(866,300,40,30,0,0,7); c.fill(); c.fillStyle='#263238';
      for(let i=0;i<14;i++){ c.beginPath(); c.arc(842+(i%5)*12,284+Math.floor(i/5)*14,3,0,7); c.fill(); } }
  }
  // labels of the chosen system, with leader lines (every frame, so they are never hidden)
  for(const [sy,k,ax,ay0,lx,ly] of PARTS[o]){ if(sy!==s) continue; const ay=o===0?270+(ay0-270)*1.6:ay0;
    c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(ax,ay); c.lineTo(lx,ly); c.stroke(); c.fillStyle=THEME.gold; c.beginPath(); c.arc(ax,ay,3,0,7); c.fill();
    label(c,tx(PRE[o]+'.'+k),lx,ly,THEME.ink,13); }
  // scale bar: the drawn body is L cm long
  const ns=[0.5,1,2,5,10].find(n=>n*r.ppc>=40)||10, bw=Math.min(ns*r.ppc,300);
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(276,500); c.lineTo(276+bw,500); c.moveTo(276,492); c.lineTo(276,508); c.moveTo(276+bw,492); c.lineTo(276+bw,508); c.stroke();
  c.fillStyle=ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(fmt(ns)+' cm',284+bw,501,120);
  c.fillStyle=mut; c.font='700 12px '+CF; c.textAlign='right'; c.fillText(tx('o.'+o)+' · '+fmt(r.L)+' cm',936,501,340);
},
problems(p,r){
  const parts=PARTS[r.o].filter(a=>a[0]===r.s).map(a=>tx(PRE[r.o]+'.'+a[1])).join(', ');
  const cur={from:true,q:tx('q1',{o:tx('o.'+r.o),L:fmt(r.L),sy:tx('sy.'+r.s)}),steps:[tx('s1a',{parts}),tx('d.'+r.o+'.'+r.s)],ans:tx('a1',{parts})};
  const sg=pick([6,8,10,12,15,18]);
  const q2={q:tx('q2',{s:sg}),steps:[tx('s2a'),tx('s2b',{s:sg,x:tx('sg.'+SEG[sg])})],ans:tx('sg.'+SEG[sg])};
  const n=rint(3,12);
  const q3={q:tx('q3',{n}),steps:[tx('s3a'),tx('s3b',{n,l:6*n,w:4*n,sp:20*n})],ans:tx('a3',{l:6*n,w:4*n,sp:20*n})};
  const i=pick([0,1,2,3,4,5]), an=tx('o.'+ANIM[i]), pt=tx('pt.'+PT[i]), fn=tx('pa.'+PT[i]);
  const q4={q:tx('q4',{pt}),steps:[tx('s4a',{pt,an}),fn],ans:tx('a4',{an,fn})};
  const w=pick([4,6,8,10,12]);
  const q5={q:tx('q5',{w}),steps:[tx('s5a'),tx('s5b')],ans:tx('a5')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const K=x.KW||{};
  const o=['ew','cr','fr'].findIndex(g=>x.has(q,K[g]||[])); if(o>=0) setP('org',ORGS[o],tx('o.'+o));
  for(const [g,s] of [['sd',1],['sr',4],['sn',3],['sc',2],['sx',0]]){ if(x.has(q,K[g]||[])){ setP('sys',SYS[s],tx('sy.'+s)); break; } }
  x.byKind('length').forEach(n=>{ const cm=n.v*n.f*100; if(cm>=1&&cm<=30){ setP('L',cm); n.kind='used'; } }); },
tests:[
  ["en","earthworm digestive system","farm",{"org":"🪱","sys":"🍴"}],
  ["en","earthworm anatomy in farm soil, 15 cm long","farm",{"org":"🪱","sys":"🔎","L":15}],
  ["en","cockroach in the kitchen at night: external features, 4 cm","kitchen",{"org":"🪳","sys":"🔎","L":4}],
  ["en","frog morphology at the pond in the monsoon, 9 cm","pond",{"org":"🐸","sys":"🔎","L":9}],
  ["en","digestive system of the earthworm on a school lab chart","chart",{"org":"🪱","sys":"🍴","L":15}],
  ["en","cockroach nervous system on a museum model","museum",{"org":"🪳","sys":"🧠","L":4.5}],
  ["en","frog heart and lungs on a science fair model","fair",{"org":"🐸","sys":"🫀","L":9}],
  ["en","reproductive system of the cockroach and its ootheca, kitchen","kitchen",{"org":"🪳","sys":"🥚"}],
  ["es","anatomía de la lombriz en la tierra de cultivo, 15 cm","farm",{"org":"🪱","sys":"🔎","L":15}],
  ["es","sistema digestivo de la rana en una maqueta de feria de ciencias","fair",{"org":"🐸","sys":"🍴"}],
  ["hi","रसोई में रात को तिलचट्टे की बाहरी आकारिकी","kitchen",{"org":"🪳","sys":"🔎"}],
  ["hi","तालाब में मेंढक का पाचन तंत्र","pond",{"org":"🐸","sys":"🍴"}],
  ["te","మ్యూజియం నమూనాలో బొద్దింక నాడీ వ్యవస్థ","museum",{"org":"🪳","sys":"🧠"}],
  ["te","పొలం మట్టిలో వానపాము బాహ్య లక్షణాలు","farm",{"org":"🪱","sys":"🔎"}],
  ["ta","குளத்தில் தவளையின் புற அமைப்பு","pond",{"org":"🐸","sys":"🔎"}],
  ["ta","பள்ளி ஆய்வக விளக்கப்படத்தில் மண்புழுவின் செரிமான மண்டலம்","chart",{"org":"🪱","sys":"🍴"}],
  ["kn","ವಿಜ್ಞಾನ ಮೇಳದ ಮಾದರಿಯಲ್ಲಿ ಕಪ್ಪೆಯ ಹೃದಯ ಮತ್ತು ಶ್ವಾಸಕೋಶ","fair",{"org":"🐸","sys":"🫀"}],
  ["kn","ರಾತ್ರಿ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಜಿರಳೆಯ ಬಾಹ್ಯ ಲಕ್ಷಣಗಳು","kitchen",{"org":"🪳","sys":"🔎"}]
],
i18n:{
 en:{
  "sw.farm":"An earthworm is dug up from farm soil.","sw.kitchen":"A cockroach runs across the kitchen at night.","sw.pond":"A frog sits by a pond in the monsoon.","sw.chart":"A school lab chart shows the inside of an earthworm.","sw.museum":"A museum has a big model of a cockroach.","sw.fair":"A science fair poster shows a frog.","sw.b0":"The board shows an <b>earthworm</b> {L} cm long, and its {sys}.","sw.b1":"The board shows a <b>cockroach</b> {L} cm long, and its {sys}.","sw.b2":"The board shows a <b>frog</b> {L} cm long, and its {sys}.","sw.levels":"An animal body is built in levels: cells → tissues → <b>organs</b> (like the heart) → <b>organ systems</b> (organs working as a team, like the digestive system).","sw.g0":"An earthworm has about 110 ring-like segments. {L} cm = {mm} mm, and {mm} ÷ 110 ≈ <b>{seg} mm</b> per segment.","sw.g1":"A cockroach has a head, a thorax (3 segments) and an abdomen (10 segments), all inside a hard outer skeleton.","sw.g2":"A frog has only a head and a trunk: <b>no neck and no tail</b>.","sw.d00":"Outside: ring segments, tiny bristles (setae) to grip the soil, and a thick band (clitellum).","sw.d01":"Outside: feelers (antennae), big compound eyes, 3 pairs of jointed legs and 2 pairs of wings.","sw.d02":"Outside: bulging eyes, an eardrum behind each eye, webbed back feet and moist skin. A frog never drinks: its skin soaks up water.","sw.d10":"Food path: mouth → throat → gizzard (grinds soil) → stomach → long intestine.","sw.d11":"Food path: mouth → crop (stores food) → gizzard (grinds) → midgut → rectum.","sw.d12":"Food path: sticky tongue catches insects → stomach → intestine → cloaca (shared exit).","sw.d20":"Blood stays in tubes, pumped by several small hearts. No lungs: it breathes through its moist skin. Tiny tubes (nephridia) remove waste.","sw.d21":"Blood flows loose in the body; air enters through 10 pairs of side holes (spiracles) into air tubes. Thin tubes remove waste.","sw.d22":"A 3-chamber heart pumps blood in tubes. It breathes through its skin in water and with lungs on land. Kidneys remove waste.","sw.d30":"A small brain above the throat and a nerve cord along the belly, with a knot of nerves in each segment.","sw.d31":"A brain in the head and a nerve cord along the belly. Each eye has about 2000 tiny units.","sw.d32":"A brain inside the skull and a spinal cord along the back, like ours.","sw.d40":"Each worm has both male and female parts, but two worms still swap sperm. A cocoon forms and young worms hatch.","sw.d41":"Males and females are separate. Eggs are laid in a case (ootheca); young nymphs grow by shedding their skin.","sw.d42":"Males and females are separate. Eggs are fertilised outside the body, in water: egg → tadpole → frog.","sw.try":"Try it: switch the organ system and watch different labelled parts appear on the animal.",
  "name":"Animal Morphology & Anatomy: Earthworm, Cockroach, Frog",
  "short":"body → organ systems",
  "fsub":"three textbook animals, one organ system at a time: external features, digestion, circulation · breathing · excretion, nerves, reproduction",
  "idea":"Morphology is the study of outer form; anatomy is the study of inner organs. The earthworm (an annelid), the cockroach (an insect) and the frog (an amphibian) show how the same jobs — eating, moving blood, breathing, removing waste, sensing and reproducing — are done by different organ systems. These are schematic diagrams: no dissection is needed.",
  "p.org":"animal","p.sys":"organ system","p.L":"body length",
  "ex.farm":"🌾 Earthworm in farm soil","ex.kitchen":"🍽 Cockroach in a kitchen","ex.pond":"🪷 Frog at a pond","ex.chart":"📋 School lab chart","ex.museum":"🏛 Museum model","ex.fair":"🏆 Science fair model",
  "o.0":"earthworm (Pheretima)","o.1":"cockroach (Periplaneta)","o.2":"frog (Rana tigrina)",
  "sy.0":"external features","sy.1":"digestive system","sy.2":"circulation, breathing, excretion","sy.3":"nervous system and senses","sy.4":"reproductive system",
  "k.0":"100–120 ring-like segments","k.1":"head + thorax (3) + abdomen (10)","k.2":"head + trunk; no neck, no tail",
  "v.org":"animal","v.sys":"system shown","v.plan":"body plan",
  "c.set.farm":"Farm soil","c.set.kitchen":"Kitchen at night","c.set.pond":"Pond in the monsoon","c.set.chart":"School lab chart","c.set.museum":"Museum model","c.set.fair":"Science fair",
  "c.sch":"schematic, not to scale","c.nts":"front segments drawn larger",
  "ew.pro":"prostomium, mouth","ew.cli":"clitellum (14–16)","ew.set":"setae","ew.anus":"anus","ew.ph":"pharynx","ew.giz":"gizzard (8–9)","ew.st":"stomach (9–14)","ew.int":"intestine, typhlosole",
  "ew.dv":"dorsal blood vessel","ew.hrt":"hearts","ew.neph":"nephridia: excretion","ew.skin":"moist skin: gas exchange","ew.brain":"cerebral ganglia","ew.ring":"nerve ring","ew.vnc":"ventral nerve cord",
  "ew.spt":"spermathecae (6–9)","ew.tes":"testes (10–11)","ew.ov":"ovaries (12–13)","ew.gp":"genital pores (14, 18)",
  "cr.ant":"antennae","cr.eye":"compound eye","cr.leg":"3 pairs of legs","cr.wing":"2 pairs of wings","cr.cerci":"anal cerci","cr.crop":"crop","cr.giz":"gizzard","cr.hc":"hepatic caeca","cr.mt":"Malpighian tubules","cr.rec":"rectum",
  "cr.hrt":"heart: 13 chambers","cr.hae":"haemolymph (open)","cr.spi":"spiracles: 10 pairs","cr.tra":"tracheae","cr.brain":"brain","cr.vnc":"ventral nerve cord","cr.omm":"ommatidia","cr.tes":"testes (male)","cr.ov":"ovaries (female)","cr.oot":"ootheca",
  "fr.eye":"eye, nictitating membrane","fr.tym":"tympanum","fr.web":"webbed hind foot","fr.skin":"moist skin","fr.tng":"bilobed tongue","fr.st":"stomach","fr.liv":"liver","fr.int":"intestine","fr.clo":"cloaca",
  "fr.hrt":"heart: 3 chambers","fr.lung":"lungs","fr.kid":"kidneys","fr.brain":"brain","fr.cn":"10 pairs cranial nerves","fr.sc":"spinal cord","fr.tes":"testes on kidneys","fr.spawn":"eggs in water",
  "t1.0":"This earthworm is {L} cm long with about 110 segments, so each segment is about {s} mm.",
  "t1.1":"This cockroach is {L} cm long (the textbook range is 3.4–5.3 cm): head, thorax of 3 segments and abdomen of 10 segments, all in a chitin exoskeleton.",
  "t1.2":"This frog is {L} cm long: its body has only a head and a trunk, with no neck and no tail.",
  "d.0.0":"Earthworm: long, cylindrical body of 100–120 segments (metameres). The prostomium covers the mouth; the clitellum (segments 14–16) makes the cocoon; S-shaped setae in each segment help it crawl.",
  "d.0.1":"Food path: mouth → pharynx → oesophagus (5–7) → muscular gizzard (8–9) grinds soil and leaves → stomach (9–14) → intestine from 15; the typhlosole fold increases absorption.",
  "d.0.2":"Closed blood system with vessels and hearts. No lungs: gases pass through the moist skin. Nephridia (septal, integumentary, pharyngeal) remove wastes and balance water.",
  "d.0.3":"Cerebral ganglia lie above the pharynx, a nerve ring goes round it, and a ventral nerve cord has a ganglion in each segment. Receptors in the skin sense light and touch.",
  "d.0.4":"Hermaphrodite: testes in segments 10–11, ovaries at 12–13, four pairs of spermathecae in 6–9. Two worms exchange sperm; the clitellum makes a cocoon and young worms hatch (direct development).",
  "d.1.0":"Cockroach: head with thread-like antennae and compound eyes; 3 thoracic segments each carry a pair of legs; wings: leathery tegmina in front, thin hind wings for flight; 10 abdominal segments end in anal cerci.",
  "d.1.1":"Food path: mouth → oesophagus → crop (stores food) → gizzard (chitin teeth grind) → 6–8 hepatic caeca add juices → midgut → Malpighian tubules join → hindgut, rectum → anus.",
  "d.1.2":"Open circulation: a 13-chambered tube heart on the back pumps colourless haemolymph into the body cavity. Air enters 10 pairs of spiracles into tracheae. Malpighian tubules remove uric acid.",
  "d.1.3":"The brain (a ganglion above the oesophagus) joins a ventral nerve cord with 3 thoracic and 6 abdominal ganglia. Each compound eye has about 2000 ommatidia, giving mosaic vision.",
  "d.1.4":"Sexes are separate. Male: testes in abdominal segments 4–6. Female: ovaries in segments 2–6 and a spermatheca. Eggs are laid in an ootheca (14–16 eggs); nymphs moult into adults.",
  "d.2.0":"Frog: bulging eyes with a nictitating membrane, a tympanum behind each eye, webbed hind feet for swimming. Its moist skin absorbs water — a frog never drinks. Cold-blooded: summer sleep (aestivation), winter sleep (hibernation).",
  "d.2.1":"Food path: a sticky bilobed tongue catches insects → buccal cavity → oesophagus → stomach → intestine → rectum → cloaca. Bile from the liver is stored in the gall bladder.",
  "d.2.2":"Closed circulation with a 3-chambered heart (2 atria, 1 ventricle); red cells have nuclei. Breathing: through the skin in water; lungs, mouth lining and skin on land. Kidneys excrete urea (ureotelic).",
  "d.2.3":"Brain (fore-, mid- and hindbrain) inside the cranium, spinal cord, and 10 pairs of cranial nerves. Senses: eyes, tympanum with inner ear, taste buds, nose, touch papillae.",
  "d.2.4":"Sexes are separate. Yellow testes lie on the kidneys; ovaries lie near the kidneys. Eggs and sperm leave through the cloaca; fertilisation is outside the body, in water; eggs become tadpoles, then frogs (metamorphosis).",
  "t3.farm":"In farm soil the earthworm eats soil and leaves castings (vermicompost). Watch one move, then put it back gently.",
  "t3.kitchen":"Cockroaches come out at night in warm, damp kitchens and can carry germs onto food: keep food covered. Learn the parts from the chart, not by catching one.",
  "t3.pond":"In the monsoon frogs gather at ponds to breed. Watch from the bank: the male's vocal sacs make the croaking sound.",
  "t3.chart":"Anatomy can be learnt from charts, models and videos — no dissection is needed. Ask a student to trace the food path on the chart.",
  "t3.museum":"A museum model opens to show the inside. Notice the nerve cord on the belly side of the cockroach; ours runs along the back.",
  "t3.fair":"A science fair model shows the frog's 3-chambered heart: one ventricle receives both kinds of blood, so some mixing happens.",
  "t4.0":"Compare the outsides: ring-like segments and setae (earthworm), a jointed chitin skeleton (cockroach), moist slippery skin (frog). Ask: which could survive in a dry desert?",
  "t4.1":"All three have a complete gut. The earthworm and the cockroach grind food in a gizzard; the frog swallows its prey whole.",
  "t4.2":"Blood: closed (earthworm), open (cockroach), closed with a 3-chambered heart (frog). Breathing: skin / tracheae / lungs and skin. Excretion: nephridia / Malpighian tubules / kidneys.",
  "t4.3":"The main nerve cord is on the belly side in the earthworm and cockroach, but on the back (the spinal cord) in the frog: a key difference between non-chordates and chordates.",
  "t4.4":"Earthworm: hermaphrodite but still exchanges sperm. Cockroach: sexes separate, eggs in an ootheca, young are nymphs. Frog: sexes separate, fertilisation in water, tadpole → frog.",
  "q1":"On the board: {o}, {L} cm long, {sy}. Name the labelled parts and say what this system does.",
  "s1a":"Labelled parts: {parts}","a1":"{parts}",
  "q2":"On an earthworm chart, a pointer is at segment {s}. What lies in that segment?",
  "s2a":"Map: 1–4 pharynx · 5–7 oesophagus · 8–9 gizzard · 9–14 stomach · 14–16 clitellum · from 15 intestine",
  "s2b":"Segment {s} → {x}",
  "sg.6":"spermathecae (4 pairs in segments 6–9)","sg.8":"the gizzard (segments 8–9)","sg.10":"testes (segments 10–11)","sg.12":"ovaries (on the septum of segments 12–13)","sg.15":"the clitellum (14–16); the intestine starts here","sg.18":"the pair of male genital pores",
  "q3":"A school chart shows {n} cockroaches. How many walking legs, wings and spiracles do they have altogether?",
  "s3a":"One cockroach: 3 pairs of legs = 6, 2 pairs of wings = 4, 10 pairs of spiracles = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} legs, {w} wings, {sp} spiracles",
  "q4":"Which of the three animals has the {pt}, and what does it do?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"typhlosole","pt.hc":"hepatic caeca","pt.mt":"Malpighian tubules","pt.nict":"nictitating membrane","pt.oot":"ootheca","pt.set":"setae",
  "pa.typh":"a fold in the intestine that increases the area for absorption","pa.hc":"finger-like tubes at the start of the midgut that secrete digestive juice","pa.mt":"thin tubes that remove nitrogen waste (uric acid) from the haemolymph",
  "pa.nict":"a clear third eyelid that protects the eye under water","pa.oot":"a hard egg case that holds 14–16 fertilised eggs","pa.set":"tiny S-shaped bristles that grip the soil during crawling",
  "q5":"In winter a frog stays buried in mud for {w} weeks (hibernation). How does it get oxygen?",
  "s5a":"The lungs need air, so they are not used under mud or water.",
  "s5b":"The moist skin is rich in blood vessels and exchanges gases: cutaneous respiration.",
  "a5":"through its moist skin"
 },
 es:{
  "sw.farm":"Se saca una lombriz de la tierra de cultivo.","sw.kitchen":"Una cucaracha cruza la cocina de noche.","sw.pond":"Una rana está junto a un estanque en la temporada de lluvias.","sw.chart":"Un cartel del laboratorio escolar muestra el interior de una lombriz.","sw.museum":"Un museo tiene un gran modelo de una cucaracha.","sw.fair":"Un póster de feria de ciencias muestra una rana.","sw.b0":"La pizarra muestra una <b>lombriz</b> de {L} cm de largo y su {sys}.","sw.b1":"La pizarra muestra una <b>cucaracha</b> de {L} cm de largo y su {sys}.","sw.b2":"La pizarra muestra una <b>rana</b> de {L} cm de largo y su {sys}.","sw.levels":"El cuerpo de un animal se construye por niveles: células → tejidos → <b>órganos</b> (como el corazón) → <b>sistemas de órganos</b> (órganos que trabajan en equipo, como el sistema digestivo).","sw.g0":"Una lombriz tiene unos 110 segmentos en forma de anillo. {L} cm = {mm} mm, y {mm} ÷ 110 ≈ <b>{seg} mm</b> por segmento.","sw.g1":"Una cucaracha tiene cabeza, tórax (3 segmentos) y abdomen (10 segmentos), todo dentro de un esqueleto externo duro.","sw.g2":"Una rana tiene solo cabeza y tronco: <b>ni cuello ni cola</b>.","sw.d00":"Por fuera: segmentos en anillo, cerdas diminutas (quetas) para agarrarse al suelo y una banda gruesa (clitelo).","sw.d01":"Por fuera: antenas, grandes ojos compuestos, 3 pares de patas articuladas y 2 pares de alas.","sw.d02":"Por fuera: ojos saltones, un tímpano detrás de cada ojo, patas traseras palmeadas y piel húmeda. Una rana nunca bebe: su piel absorbe el agua.","sw.d10":"Camino de la comida: boca → faringe → molleja (muele la tierra) → estómago → intestino largo.","sw.d11":"Camino de la comida: boca → buche (guarda la comida) → molleja (muele) → intestino medio → recto.","sw.d12":"Camino de la comida: la lengua pegajosa atrapa insectos → estómago → intestino → cloaca (salida común).","sw.d20":"La sangre se queda en tubos, impulsada por varios corazones pequeños. Sin pulmones: respira por su piel húmeda. Unos tubitos (nefridios) eliminan los desechos.","sw.d21":"La sangre fluye suelta por el cuerpo; el aire entra por 10 pares de agujeros laterales (espiráculos) a unos tubos de aire. Unos tubos finos eliminan los desechos.","sw.d22":"Un corazón de 3 cámaras bombea sangre por tubos. Respira por la piel en el agua y con pulmones en tierra. Los riñones eliminan los desechos.","sw.d30":"Un cerebro pequeño sobre la faringe y un cordón nervioso por el vientre, con un nudo de nervios en cada segmento.","sw.d31":"Un cerebro en la cabeza y un cordón nervioso por el vientre. Cada ojo tiene unas 2000 unidades diminutas.","sw.d32":"Un cerebro dentro del cráneo y una médula espinal a lo largo de la espalda, como la nuestra.","sw.d40":"Cada lombriz tiene partes masculinas y femeninas, pero dos lombrices igual intercambian esperma. Se forma un capullo y nacen lombrices jóvenes.","sw.d41":"Machos y hembras son distintos. Los huevos se ponen en una cápsula (ooteca); las ninfas crecen cambiando de piel.","sw.d42":"Machos y hembras son distintos. Los huevos se fecundan fuera del cuerpo, en el agua: huevo → renacuajo → rana.","sw.try":"Pruébalo: cambia el sistema de órganos y mira cómo aparecen distintas partes rotuladas en el animal.",
  "name":"Morfología y anatomía animal: lombriz, cucaracha, rana",
  "short":"cuerpo → sistemas de órganos",
  "fsub":"tres animales del libro de texto, un sistema a la vez: rasgos externos, digestión, circulación · respiración · excreción, nervios, reproducción",
  "idea":"La morfología estudia la forma externa; la anatomía, los órganos internos. La lombriz (un anélido), la cucaracha (un insecto) y la rana (un anfibio) muestran cómo las mismas tareas — comer, mover la sangre, respirar, eliminar desechos, percibir y reproducirse — las hacen sistemas de órganos distintos. Son esquemas: no hace falta disección.",
  "p.org":"animal","p.sys":"sistema de órganos","p.L":"longitud del cuerpo",
  "ex.farm":"🌾 Lombriz en la tierra de cultivo","ex.kitchen":"🍽 Cucaracha en una cocina","ex.pond":"🪷 Rana en un estanque","ex.chart":"📋 Lámina del laboratorio escolar","ex.museum":"🏛 Maqueta de museo","ex.fair":"🏆 Maqueta de feria de ciencias",
  "o.0":"lombriz (Pheretima)","o.1":"cucaracha (Periplaneta)","o.2":"rana (Rana tigrina)",
  "sy.0":"rasgos externos","sy.1":"sistema digestivo","sy.2":"circulación, respiración, excreción","sy.3":"sistema nervioso y sentidos","sy.4":"sistema reproductor",
  "k.0":"100–120 segmentos en anillo","k.1":"cabeza + tórax (3) + abdomen (10)","k.2":"cabeza + tronco; sin cuello ni cola",
  "v.org":"animal","v.sys":"sistema mostrado","v.plan":"plan corporal",
  "c.set.farm":"Tierra de cultivo","c.set.kitchen":"Cocina de noche","c.set.pond":"Estanque en lluvias","c.set.chart":"Lámina escolar","c.set.museum":"Maqueta de museo","c.set.fair":"Feria de ciencias",
  "c.sch":"esquema, sin escala","c.nts":"segmentos delanteros ampliados",
  "ew.pro":"prostomio, boca","ew.cli":"clitelo (14–16)","ew.set":"quetas","ew.anus":"ano","ew.ph":"faringe","ew.giz":"molleja (8–9)","ew.st":"estómago (9–14)","ew.int":"intestino, tiflosolis",
  "ew.dv":"vaso sanguíneo dorsal","ew.hrt":"corazones","ew.neph":"nefridios: excreción","ew.skin":"piel húmeda: intercambio de gases","ew.brain":"ganglios cerebrales","ew.ring":"anillo nervioso","ew.vnc":"cordón nervioso ventral",
  "ew.spt":"espermatecas (6–9)","ew.tes":"testículos (10–11)","ew.ov":"ovarios (12–13)","ew.gp":"poros genitales (14, 18)",
  "cr.ant":"antenas","cr.eye":"ojo compuesto","cr.leg":"3 pares de patas","cr.wing":"2 pares de alas","cr.cerci":"cercos anales","cr.crop":"buche","cr.giz":"molleja","cr.hc":"ciegos hepáticos","cr.mt":"túbulos de Malpighi","cr.rec":"recto",
  "cr.hrt":"corazón: 13 cámaras","cr.hae":"hemolinfa (abierto)","cr.spi":"espiráculos: 10 pares","cr.tra":"tráqueas","cr.brain":"cerebro","cr.vnc":"cordón nervioso ventral","cr.omm":"omatidios","cr.tes":"testículos (macho)","cr.ov":"ovarios (hembra)","cr.oot":"ooteca",
  "fr.eye":"ojo, membrana nictitante","fr.tym":"tímpano","fr.web":"pata trasera palmeada","fr.skin":"piel húmeda","fr.tng":"lengua bilobulada","fr.st":"estómago","fr.liv":"hígado","fr.int":"intestino","fr.clo":"cloaca",
  "fr.hrt":"corazón: 3 cámaras","fr.lung":"pulmones","fr.kid":"riñones","fr.brain":"encéfalo","fr.cn":"10 pares de nervios craneales","fr.sc":"médula espinal","fr.tes":"testículos sobre los riñones","fr.spawn":"huevos en el agua",
  "t1.0":"Esta lombriz mide {L} cm y tiene unos 110 segmentos, así que cada segmento mide unos {s} mm.",
  "t1.1":"Esta cucaracha mide {L} cm (el libro da 3,4–5,3 cm): cabeza, tórax de 3 segmentos y abdomen de 10, todo dentro de un exoesqueleto de quitina.",
  "t1.2":"Esta rana mide {L} cm: su cuerpo tiene solo cabeza y tronco, sin cuello ni cola.",
  "d.0.0":"Lombriz: cuerpo largo y cilíndrico de 100–120 segmentos (metámeros). El prostomio cubre la boca; el clitelo (segmentos 14–16) forma el capullo; las quetas en forma de S de cada segmento la ayudan a reptar.",
  "d.0.1":"Camino del alimento: boca → faringe → esófago (5–7) → molleja muscular (8–9) que tritura tierra y hojas → estómago (9–14) → intestino desde el 15; el pliegue tiflosolis aumenta la absorción.",
  "d.0.2":"Circulación cerrada con vasos y corazones. Sin pulmones: los gases pasan por la piel húmeda. Los nefridios (septales, tegumentarios, faríngeos) eliminan desechos y regulan el agua.",
  "d.0.3":"Los ganglios cerebrales están sobre la faringe, un anillo nervioso la rodea y un cordón nervioso ventral tiene un ganglio en cada segmento. Receptores de la piel detectan luz y tacto.",
  "d.0.4":"Hermafrodita: testículos en los segmentos 10–11, ovarios en 12–13, cuatro pares de espermatecas en 6–9. Dos lombrices intercambian espermatozoides; el clitelo forma un capullo y nacen lombrices jóvenes (desarrollo directo).",
  "d.1.0":"Cucaracha: cabeza con antenas filiformes y ojos compuestos; cada uno de los 3 segmentos torácicos lleva un par de patas; alas: tegminas coriáceas delante y alas traseras finas para volar; 10 segmentos abdominales que terminan en cercos anales.",
  "d.1.1":"Camino del alimento: boca → esófago → buche (almacena) → molleja (dientes de quitina trituran) → 6–8 ciegos hepáticos añaden jugos → intestino medio → se unen los túbulos de Malpighi → intestino posterior, recto → ano.",
  "d.1.2":"Circulación abierta: un corazón tubular de 13 cámaras en el dorso bombea hemolinfa incolora a la cavidad del cuerpo. El aire entra por 10 pares de espiráculos a las tráqueas. Los túbulos de Malpighi eliminan ácido úrico.",
  "d.1.3":"El cerebro (un ganglio sobre el esófago) se une a un cordón nervioso ventral con 3 ganglios torácicos y 6 abdominales. Cada ojo compuesto tiene unos 2000 omatidios: visión en mosaico.",
  "d.1.4":"Sexos separados. Macho: testículos en los segmentos abdominales 4–6. Hembra: ovarios en los segmentos 2–6 y una espermateca. Los huevos se ponen en una ooteca (14–16 huevos); las ninfas mudan hasta ser adultas.",
  "d.2.0":"Rana: ojos saltones con membrana nictitante, un tímpano detrás de cada ojo, patas traseras palmeadas para nadar. Su piel húmeda absorbe agua: la rana nunca bebe. Es de sangre fría: estiva en verano e hiberna en invierno.",
  "d.2.1":"Camino del alimento: una lengua bilobulada y pegajosa atrapa insectos → cavidad bucal → esófago → estómago → intestino → recto → cloaca. La bilis del hígado se guarda en la vesícula biliar.",
  "d.2.2":"Circulación cerrada con corazón de 3 cámaras (2 aurículas, 1 ventrículo); sus glóbulos rojos tienen núcleo. Respira por la piel en el agua; en tierra, con pulmones, la boca y la piel. Los riñones excretan urea (ureotélica).",
  "d.2.3":"Encéfalo (prosencéfalo, mesencéfalo y rombencéfalo) dentro del cráneo, médula espinal y 10 pares de nervios craneales. Sentidos: ojos, tímpano con oído interno, papilas gustativas, nariz, papilas táctiles.",
  "d.2.4":"Sexos separados. Los testículos amarillos están sobre los riñones; los ovarios, cerca de ellos. Óvulos y espermatozoides salen por la cloaca; la fecundación es externa, en el agua; los huevos dan renacuajos y luego ranas (metamorfosis).",
  "t3.farm":"En la tierra de cultivo la lombriz come tierra y deja excrementos (vermicompost). Mírala moverse y luego devuélvela con cuidado.",
  "t3.kitchen":"Las cucarachas salen de noche en cocinas cálidas y húmedas y pueden llevar gérmenes a la comida: tápala. Aprende las partes con la lámina, no atrapando una.",
  "t3.pond":"En la temporada de lluvias las ranas se reúnen en los estanques para reproducirse. Observa desde la orilla: los sacos vocales del macho producen el croar.",
  "t3.chart":"La anatomía se aprende con láminas, maquetas y videos: no hace falta disección. Pide a un estudiante que siga el camino del alimento en la lámina.",
  "t3.museum":"La maqueta del museo se abre para mostrar el interior. Fíjate: el cordón nervioso de la cucaracha va por el vientre; el nuestro, por la espalda.",
  "t3.fair":"Una maqueta de feria de ciencias muestra el corazón de 3 cámaras de la rana: un solo ventrículo recibe ambos tipos de sangre, así que se mezclan un poco.",
  "t4.0":"Compara el exterior: segmentos en anillo y quetas (lombriz), esqueleto articulado de quitina (cucaracha), piel húmeda y resbaladiza (rana). Pregunta: ¿cuál sobreviviría en un desierto seco?",
  "t4.1":"Los tres tienen un tubo digestivo completo. La lombriz y la cucaracha trituran la comida en una molleja; la rana traga a su presa entera.",
  "t4.2":"Sangre: cerrada (lombriz), abierta (cucaracha), cerrada con corazón de 3 cámaras (rana). Respiración: piel / tráqueas / pulmones y piel. Excreción: nefridios / túbulos de Malpighi / riñones.",
  "t4.3":"El cordón nervioso principal va por el vientre en la lombriz y la cucaracha, pero por la espalda (la médula espinal) en la rana: una diferencia clave entre no cordados y cordados.",
  "t4.4":"Lombriz: hermafrodita, pero intercambia espermatozoides. Cucaracha: sexos separados, huevos en una ooteca, crías llamadas ninfas. Rana: sexos separados, fecundación en el agua, renacuajo → rana.",
  "q1":"En la pizarra: {o}, de {L} cm, {sy}. Nombra las partes señaladas y di qué hace este sistema.",
  "s1a":"Partes señaladas: {parts}","a1":"{parts}",
  "q2":"En una lámina de la lombriz, el puntero está en el segmento {s}. ¿Qué hay en ese segmento?",
  "s2a":"Mapa: 1–4 faringe · 5–7 esófago · 8–9 molleja · 9–14 estómago · 14–16 clitelo · desde el 15 intestino",
  "s2b":"Segmento {s} → {x}",
  "sg.6":"espermatecas (4 pares en los segmentos 6–9)","sg.8":"la molleja (segmentos 8–9)","sg.10":"testículos (segmentos 10–11)","sg.12":"ovarios (en el septo de los segmentos 12–13)","sg.15":"el clitelo (14–16); aquí empieza el intestino","sg.18":"el par de poros genitales masculinos",
  "q3":"Una lámina escolar muestra {n} cucarachas. ¿Cuántas patas, alas y espiráculos tienen en total?",
  "s3a":"Una cucaracha: 3 pares de patas = 6, 2 pares de alas = 4, 10 pares de espiráculos = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} patas, {w} alas, {sp} espiráculos",
  "q4":"¿Cuál de los tres animales tiene {pt} y para qué sirve?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"el tiflosolis","pt.hc":"ciegos hepáticos","pt.mt":"túbulos de Malpighi","pt.nict":"membrana nictitante","pt.oot":"ooteca","pt.set":"quetas",
  "pa.typh":"un pliegue del intestino que aumenta la superficie de absorción","pa.hc":"tubitos en forma de dedo al inicio del intestino medio que segregan jugo digestivo","pa.mt":"tubos finos que eliminan los desechos nitrogenados (ácido úrico) de la hemolinfa",
  "pa.nict":"un tercer párpado transparente que protege el ojo bajo el agua","pa.oot":"una cápsula dura que guarda 14–16 huevos fecundados","pa.set":"cerdas diminutas en forma de S que se agarran al suelo al reptar",
  "q5":"En invierno una rana pasa {w} semanas enterrada en el barro (hibernación). ¿Cómo obtiene oxígeno?",
  "s5a":"Los pulmones necesitan aire, así que no se usan bajo el barro ni bajo el agua.",
  "s5b":"La piel húmeda tiene muchos vasos sanguíneos e intercambia gases: respiración cutánea.",
  "a5":"a través de su piel húmeda"
 },
 hi:{
  "sw.farm":"खेत की मिट्टी से एक केंचुआ खोदकर निकाला गया है।","sw.kitchen":"रात में एक तिलचट्टा रसोई में दौड़ता है।","sw.pond":"बरसात में एक मेंढक तालाब के पास बैठा है।","sw.chart":"स्कूल की प्रयोगशाला का एक चार्ट केंचुए के अंदर का भाग दिखाता है।","sw.museum":"एक संग्रहालय में तिलचट्टे का बड़ा मॉडल है।","sw.fair":"विज्ञान मेले का एक पोस्टर मेंढक दिखाता है।","sw.b0":"बोर्ड पर {L} cm लंबा एक <b>केंचुआ</b> है। दिखाया गया तंत्र: {sys}।","sw.b1":"बोर्ड पर {L} cm लंबा एक <b>तिलचट्टा</b> है। दिखाया गया तंत्र: {sys}।","sw.b2":"बोर्ड पर {L} cm लंबा एक <b>मेंढक</b> है। दिखाया गया तंत्र: {sys}।","sw.levels":"जंतु का शरीर स्तरों में बनता है: कोशिकाएँ → ऊतक → <b>अंग</b> (जैसे हृदय) → <b>अंग तंत्र</b> (टीम की तरह काम करने वाले अंग, जैसे पाचन तंत्र)।","sw.g0":"केंचुए में लगभग 110 छल्ले जैसे खंड होते हैं। {L} cm = {mm} mm, और {mm} ÷ 110 ≈ <b>{seg} mm</b> प्रति खंड।","sw.g1":"तिलचट्टे में सिर, वक्ष (3 खंड) और उदर (10 खंड) होते हैं, सब एक कठोर बाहरी कंकाल के अंदर।","sw.g2":"मेंढक में केवल सिर और धड़ होते हैं: <b>न गर्दन, न पूँछ</b>।","sw.d00":"बाहर: छल्लेदार खंड, मिट्टी पकड़ने के लिए छोटे-छोटे शूक (सीटी), और एक मोटी पट्टी (क्लाइटेलम)।","sw.d01":"बाहर: स्पर्शक (ऐंटेना), बड़ी संयुक्त आँखें, जोड़दार टाँगों के 3 जोड़े और पंखों के 2 जोड़े।","sw.d02":"बाहर: उभरी आँखें, हर आँख के पीछे कर्णपटह, झिल्लीदार पिछले पैर और नम त्वचा। मेंढक कभी पानी नहीं पीता: उसकी त्वचा पानी सोख लेती है।","sw.d10":"भोजन का रास्ता: मुँह → ग्रसनी → पेषणी (मिट्टी पीसती है) → आमाशय → लंबी आँत।","sw.d11":"भोजन का रास्ता: मुँह → अन्नपुट (भोजन जमा करता है) → पेषणी (पीसती है) → मध्यांत्र → मलाशय।","sw.d12":"भोजन का रास्ता: चिपचिपी जीभ कीड़े पकड़ती है → आमाशय → आँत → अवस्कर (साझा निकास)।","sw.d20":"रक्त नलियों में रहता है, जिसे कई छोटे हृदय पंप करते हैं। फेफड़े नहीं: यह अपनी नम त्वचा से साँस लेता है। छोटी नलिकाएँ (वृक्कक) अपशिष्ट निकालती हैं।","sw.d21":"रक्त शरीर में खुला बहता है; हवा बगल के 10 जोड़ी छेदों (श्वासरंध्र) से वायु नलियों में जाती है। पतली नलिकाएँ अपशिष्ट निकालती हैं।","sw.d22":"3 कक्षों वाला हृदय नलियों में रक्त पंप करता है। यह पानी में त्वचा से और ज़मीन पर फेफड़ों से साँस लेता है। वृक्क अपशिष्ट निकालते हैं।","sw.d30":"ग्रसनी के ऊपर एक छोटा मस्तिष्क और पेट की ओर एक तंत्रिका रज्जु, हर खंड में तंत्रिकाओं की एक गाँठ के साथ।","sw.d31":"सिर में मस्तिष्क और पेट की ओर तंत्रिका रज्जु। हर आँख में लगभग 2000 छोटी इकाइयाँ होती हैं।","sw.d32":"खोपड़ी के अंदर मस्तिष्क और पीठ के साथ मेरुरज्जु, हमारी तरह।","sw.d40":"हर केंचुए में नर और मादा दोनों भाग होते हैं, फिर भी दो केंचुए शुक्राणु बदलते हैं। एक कोकून बनता है और छोटे केंचुए निकलते हैं।","sw.d41":"नर और मादा अलग होते हैं। अंडे एक खोल (अंडकवच) में दिए जाते हैं; छोटे निम्फ़ त्वचा उतारकर बढ़ते हैं।","sw.d42":"नर और मादा अलग होते हैं। अंडों का निषेचन शरीर के बाहर, पानी में होता है: अंडा → टैडपोल → मेंढक।","sw.try":"करके देखें: अंग तंत्र बदलें और जंतु पर अलग-अलग नाम वाले भाग दिखते देखें।",
  "name":"जंतु आकारिकी और शारीरिकी: केंचुआ, तिलचट्टा, मेंढक",
  "short":"शरीर → अंग तंत्र",
  "fsub":"पाठ्यपुस्तक के तीन जंतु, एक बार में एक अंग तंत्र: बाहरी लक्षण, पाचन, परिसंचरण · श्वसन · उत्सर्जन, तंत्रिका, जनन",
  "idea":"आकारिकी बाहरी रूप का अध्ययन है; शारीरिकी भीतरी अंगों का। केंचुआ (ऐनेलिड), तिलचट्टा (कीट) और मेंढक (उभयचर) दिखाते हैं कि खाना, रक्त चलाना, साँस लेना, अपशिष्ट निकालना, संवेदना और जनन — ये ही काम अलग-अलग अंग तंत्र कैसे करते हैं। ये योजनाबद्ध चित्र हैं: विच्छेदन की ज़रूरत नहीं।",
  "p.org":"जंतु","p.sys":"अंग तंत्र","p.L":"शरीर की लंबाई",
  "ex.farm":"🌾 खेत की मिट्टी में केंचुआ","ex.kitchen":"🍽 रसोई में तिलचट्टा","ex.pond":"🪷 तालाब पर मेंढक","ex.chart":"📋 विद्यालय प्रयोगशाला का चार्ट","ex.museum":"🏛 संग्रहालय का मॉडल","ex.fair":"🏆 विज्ञान मेले का मॉडल",
  "o.0":"केंचुआ (फेरेटिमा)","o.1":"तिलचट्टा (पेरिप्लैनेटा)","o.2":"मेंढक (राना टिग्रिना)",
  "sy.0":"बाहरी लक्षण","sy.1":"पाचन तंत्र","sy.2":"परिसंचरण, श्वसन, उत्सर्जन","sy.3":"तंत्रिका तंत्र और संवेदी अंग","sy.4":"जनन तंत्र",
  "k.0":"100–120 वलय जैसे खंड","k.1":"सिर + वक्ष (3) + उदर (10)","k.2":"सिर + धड़; गर्दन और पूँछ नहीं",
  "v.org":"जंतु","v.sys":"दिखाया गया तंत्र","v.plan":"शरीर की रचना",
  "c.set.farm":"खेत की मिट्टी","c.set.kitchen":"रात में रसोई","c.set.pond":"बरसात में तालाब","c.set.chart":"विद्यालय का चार्ट","c.set.museum":"संग्रहालय का मॉडल","c.set.fair":"विज्ञान मेला",
  "c.sch":"योजनाबद्ध, पैमाने पर नहीं","c.nts":"आगे के खंड बड़े बनाए",
  "ew.pro":"पुरोमुख, मुख","ew.cli":"पर्याणिका (14–16)","ew.set":"शूक","ew.anus":"गुदा","ew.ph":"ग्रसनी","ew.giz":"पेषणी (8–9)","ew.st":"आमाशय (9–14)","ew.int":"आंत्र, आंत्रवलन",
  "ew.dv":"पृष्ठ रुधिर वाहिका","ew.hrt":"हृदय","ew.neph":"वृक्कक: उत्सर्जन","ew.skin":"नम त्वचा: गैस विनिमय","ew.brain":"प्रमस्तिष्क गुच्छिकाएँ","ew.ring":"तंत्रिका वलय","ew.vnc":"अधर तंत्रिका रज्जु",
  "ew.spt":"शुक्रग्राहिकाएँ (6–9)","ew.tes":"वृषण (10–11)","ew.ov":"अंडाशय (12–13)","ew.gp":"जनन छिद्र (14, 18)",
  "cr.ant":"शृंगिकाएँ","cr.eye":"संयुक्त नेत्र","cr.leg":"3 जोड़ी टाँगें","cr.wing":"2 जोड़ी पंख","cr.cerci":"गुदा लूम","cr.crop":"अन्नपुट","cr.giz":"पेषणी","cr.hc":"यकृतीय अंधनाल","cr.mt":"मैलपीगी नलिकाएँ","cr.rec":"मलाशय",
  "cr.hrt":"हृदय: 13 कक्ष","cr.hae":"रुधिर लसीका (खुला)","cr.spi":"श्वासरंध्र: 10 जोड़ी","cr.tra":"श्वासनलिकाएँ","cr.brain":"मस्तिष्क","cr.vnc":"अधर तंत्रिका रज्जु","cr.omm":"नेत्रांशक","cr.tes":"वृषण (नर)","cr.ov":"अंडाशय (मादा)","cr.oot":"अंडकवच",
  "fr.eye":"नेत्र, निमेषक पटल","fr.tym":"कर्णपटह","fr.web":"जालयुक्त पिछला पैर","fr.skin":"नम त्वचा","fr.tng":"द्विपालित जीभ","fr.st":"आमाशय","fr.liv":"यकृत","fr.int":"आंत्र","fr.clo":"अवस्कर",
  "fr.hrt":"हृदय: 3 कक्ष","fr.lung":"फेफड़े","fr.kid":"वृक्क","fr.brain":"मस्तिष्क","fr.cn":"10 जोड़ी कपाल तंत्रिकाएँ","fr.sc":"मेरुरज्जु","fr.tes":"वृक्क पर वृषण","fr.spawn":"पानी में अंडे",
  "t1.0":"यह केंचुआ {L} cm लंबा है और इसमें लगभग 110 खंड हैं, इसलिए हर खंड लगभग {s} मिमी का है।",
  "t1.1":"यह तिलचट्टा {L} cm लंबा है (पुस्तक में 3.4–5.3 cm): सिर, 3 खंडों का वक्ष और 10 खंडों का उदर, सब काइटिन के बाह्यकंकाल में।",
  "t1.2":"यह मेंढक {L} cm लंबा है: इसके शरीर में केवल सिर और धड़ है, न गर्दन, न पूँछ।",
  "d.0.0":"केंचुआ: 100–120 खंडों (विखंडों) का लंबा, बेलनाकार शरीर। पुरोमुख मुख को ढकता है; पर्याणिका (खंड 14–16) कोकून बनाती है; हर खंड के S-आकार के शूक रेंगने में मदद करते हैं।",
  "d.0.1":"भोजन का मार्ग: मुख → ग्रसनी → ग्रासनली (5–7) → पेशीय पेषणी (8–9) मिट्टी और पत्तियाँ पीसती है → आमाशय (9–14) → खंड 15 से आंत्र; आंत्रवलन अवशोषण बढ़ाता है।",
  "d.0.2":"वाहिकाओं और हृदयों वाला बंद रुधिर तंत्र। फेफड़े नहीं: गैसें नम त्वचा से आती-जाती हैं। वृक्कक (पटीय, अध्यावरणी, ग्रसनीय) अपशिष्ट निकालते हैं और जल संतुलन रखते हैं।",
  "d.0.3":"प्रमस्तिष्क गुच्छिकाएँ ग्रसनी के ऊपर हैं, तंत्रिका वलय उसे घेरता है और अधर तंत्रिका रज्जु में हर खंड में एक गुच्छिका है। त्वचा के ग्राही प्रकाश और स्पर्श पहचानते हैं।",
  "d.0.4":"उभयलिंगी: वृषण खंड 10–11 में, अंडाशय 12–13 पर, चार जोड़ी शुक्रग्राहिकाएँ 6–9 में। दो केंचुए शुक्राणुओं का आदान-प्रदान करते हैं; पर्याणिका कोकून बनाती है और छोटे केंचुए निकलते हैं (प्रत्यक्ष परिवर्धन)।",
  "d.1.0":"तिलचट्टा: सिर पर धागे जैसी शृंगिकाएँ और संयुक्त नेत्र; वक्ष के 3 खंडों में से हर एक पर एक जोड़ी टाँगें; पंख: आगे चमड़े जैसे अग्रपंख, उड़ने के लिए पतले पश्चपंख; उदर के 10 खंड गुदा लूमों पर समाप्त।",
  "d.1.1":"भोजन का मार्ग: मुख → ग्रासनली → अन्नपुट (भंडार) → पेषणी (काइटिन के दाँत पीसते हैं) → 6–8 यकृतीय अंधनाल रस डालती हैं → मध्यांत्र → मैलपीगी नलिकाएँ जुड़ती हैं → पश्चांत्र, मलाशय → गुदा।",
  "d.1.2":"खुला परिसंचरण: पीठ पर 13 कक्षों वाला नलिका जैसा हृदय रंगहीन रुधिर लसीका को देहगुहा में पंप करता है। हवा 10 जोड़ी श्वासरंध्रों से श्वासनलिकाओं में जाती है। मैलपीगी नलिकाएँ यूरिक अम्ल निकालती हैं।",
  "d.1.3":"मस्तिष्क (ग्रासनली के ऊपर की गुच्छिका) अधर तंत्रिका रज्जु से जुड़ा है, जिसमें वक्ष की 3 और उदर की 6 गुच्छिकाएँ हैं। हर संयुक्त नेत्र में लगभग 2000 नेत्रांशक हैं: चित्रवत (मोज़ेक) दृष्टि।",
  "d.1.4":"नर और मादा अलग। नर: वृषण उदर के खंड 4–6 में। मादा: अंडाशय खंड 2–6 में और एक शुक्रग्राहिका। अंडे अंडकवच में दिए जाते हैं (14–16 अंडे); अर्भक निर्मोचन करके वयस्क बनते हैं।",
  "d.2.0":"मेंढक: निमेषक पटल वाली उभरी आँखें, हर आँख के पीछे कर्णपटह, तैरने के लिए जालयुक्त पिछले पैर। नम त्वचा पानी सोखती है — मेंढक पानी पीता नहीं। असमतापी: गर्मी में ग्रीष्मनिद्रा, सर्दी में शीतनिद्रा।",
  "d.2.1":"भोजन का मार्ग: चिपचिपी द्विपालित जीभ कीट पकड़ती है → मुखगुहा → ग्रासनली → आमाशय → आंत्र → मलाशय → अवस्कर। यकृत का पित्त पित्ताशय में जमा होता है।",
  "d.2.2":"3 कक्षों (2 अलिंद, 1 निलय) वाले हृदय के साथ बंद परिसंचरण; लाल रुधिर कणिकाओं में केंद्रक होता है। पानी में त्वचा से श्वसन; ज़मीन पर फेफड़ों, मुख की परत और त्वचा से। वृक्क यूरिया निकालते हैं (यूरिया-उत्सर्जी)।",
  "d.2.3":"कपाल के भीतर मस्तिष्क (अग्र, मध्य और पश्च मस्तिष्क), मेरुरज्जु और 10 जोड़ी कपाल तंत्रिकाएँ। संवेदी अंग: आँखें, अंतःकर्ण सहित कर्णपटह, स्वाद कलिकाएँ, नाक, स्पर्श अंकुर।",
  "d.2.4":"नर और मादा अलग। पीले वृषण वृक्कों पर टिके होते हैं; अंडाशय वृक्कों के पास होते हैं। अंडे और शुक्राणु अवस्कर से बाहर आते हैं; निषेचन शरीर के बाहर, पानी में; अंडों से टैडपोल, फिर मेंढक (कायांतरण)।",
  "t3.farm":"खेत की मिट्टी में केंचुआ मिट्टी खाता है और विष्ठा (वर्मीकम्पोस्ट) छोड़ता है। उसे चलते देखिए, फिर धीरे से वापस रख दीजिए।",
  "t3.kitchen":"तिलचट्टे रात में गर्म, नम रसोई में निकलते हैं और भोजन पर रोगाणु ला सकते हैं: भोजन ढककर रखिए। अंग चार्ट से सीखिए, किसी को पकड़कर नहीं।",
  "t3.pond":"बरसात में मेंढक प्रजनन के लिए तालाबों पर जमा होते हैं। किनारे से देखिए: नर की स्वर कोशें टर्राने की आवाज़ बनाती हैं।",
  "t3.chart":"शारीरिकी चार्ट, मॉडल और वीडियो से सीखी जा सकती है — विच्छेदन ज़रूरी नहीं। किसी विद्यार्थी से चार्ट पर भोजन का मार्ग दिखाने को कहिए।",
  "t3.museum":"संग्रहालय का मॉडल खुलकर भीतरी भाग दिखाता है। देखिए: तिलचट्टे की तंत्रिका रज्जु पेट की ओर है; हमारी पीठ की ओर।",
  "t3.fair":"विज्ञान मेले का मॉडल मेंढक का 3 कक्षों वाला हृदय दिखाता है: एक ही निलय में दोनों प्रकार का रक्त आता है, इसलिए कुछ मिश्रण होता है।",
  "t4.0":"बाहरी रूप की तुलना कीजिए: वलय जैसे खंड और शूक (केंचुआ), जोड़दार काइटिन कंकाल (तिलचट्टा), नम चिकनी त्वचा (मेंढक)। पूछिए: सूखे रेगिस्तान में कौन बच सकता है?",
  "t4.1":"तीनों की आहार नाल पूर्ण है। केंचुआ और तिलचट्टा भोजन को पेषणी में पीसते हैं; मेंढक शिकार को पूरा निगल जाता है।",
  "t4.2":"रक्त: बंद (केंचुआ), खुला (तिलचट्टा), 3 कक्षों वाले हृदय के साथ बंद (मेंढक)। श्वसन: त्वचा / श्वासनलिकाएँ / फेफड़े और त्वचा। उत्सर्जन: वृक्कक / मैलपीगी नलिकाएँ / वृक्क।",
  "t4.3":"मुख्य तंत्रिका रज्जु केंचुए और तिलचट्टे में पेट की ओर (अधर) है, पर मेंढक में पीठ की ओर (मेरुरज्जु): अरज्जुकी और रज्जुकी जंतुओं का एक मुख्य अंतर।",
  "t4.4":"केंचुआ: उभयलिंगी, फिर भी शुक्राणुओं का आदान-प्रदान। तिलचट्टा: नर-मादा अलग, अंडे अंडकवच में, बच्चे अर्भक। मेंढक: नर-मादा अलग, निषेचन पानी में, टैडपोल → मेंढक।",
  "q1":"बोर्ड पर: {o}, {L} cm लंबा, {sy}। चिह्नित भागों के नाम बताइए और यह तंत्र क्या करता है।",
  "s1a":"चिह्नित भाग: {parts}","a1":"{parts}",
  "q2":"केंचुए के चार्ट पर संकेतक खंड {s} पर है। उस खंड में क्या है?",
  "s2a":"नक्शा: 1–4 ग्रसनी · 5–7 ग्रासनली · 8–9 पेषणी · 9–14 आमाशय · 14–16 पर्याणिका · 15 से आंत्र",
  "s2b":"खंड {s} → {x}",
  "sg.6":"शुक्रग्राहिकाएँ (खंड 6–9 में 4 जोड़ी)","sg.8":"पेषणी (खंड 8–9)","sg.10":"वृषण (खंड 10–11)","sg.12":"अंडाशय (खंड 12–13 के पट पर)","sg.15":"पर्याणिका (14–16); आंत्र यहीं से शुरू","sg.18":"नर जनन छिद्रों की जोड़ी",
  "q3":"विद्यालय के चार्ट पर {n} तिलचट्टे हैं। उनकी कुल कितनी टाँगें, पंख और श्वासरंध्र हैं?",
  "s3a":"एक तिलचट्टा: 3 जोड़ी टाँगें = 6, 2 जोड़ी पंख = 4, 10 जोड़ी श्वासरंध्र = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} टाँगें, {w} पंख, {sp} श्वासरंध्र",
  "q4":"तीनों में से किस जंतु में {pt} होता है, और वह क्या करता है?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"आंत्रवलन","pt.hc":"यकृतीय अंधनाल","pt.mt":"मैलपीगी नलिकाएँ","pt.nict":"निमेषक पटल","pt.oot":"अंडकवच","pt.set":"शूक",
  "pa.typh":"आंत्र की एक तह जो अवशोषण का क्षेत्र बढ़ाती है","pa.hc":"मध्यांत्र के आरंभ में उँगली जैसी नलिकाएँ जो पाचक रस स्रावित करती हैं","pa.mt":"पतली नलिकाएँ जो रुधिर लसीका से नाइट्रोजनी अपशिष्ट (यूरिक अम्ल) निकालती हैं",
  "pa.nict":"पारदर्शी तीसरी पलक जो पानी में आँख की रक्षा करती है","pa.oot":"कठोर अंड-आवरण जिसमें 14–16 निषेचित अंडे रहते हैं","pa.set":"छोटे S-आकार के शूक जो रेंगते समय मिट्टी पकड़ते हैं",
  "q5":"सर्दी में एक मेंढक {w} सप्ताह कीचड़ में दबा रहता है (शीतनिद्रा)। उसे ऑक्सीजन कैसे मिलती है?",
  "s5a":"फेफड़ों को हवा चाहिए, इसलिए कीचड़ या पानी के नीचे वे काम नहीं आते।",
  "s5b":"नम त्वचा में बहुत रक्त वाहिकाएँ हैं और वह गैसों का विनिमय करती है: त्वचीय श्वसन।",
  "a5":"अपनी नम त्वचा से"
 },
 te:{
  "sw.farm":"పొలం మట్టి నుంచి ఒక వానపామును తవ్వి తీశారు.","sw.kitchen":"రాత్రి ఒక బొద్దింక వంటగదిలో పరిగెడుతుంది.","sw.pond":"వర్షాకాలంలో ఒక కప్ప చెరువు దగ్గర కూర్చుంది.","sw.chart":"బడి ప్రయోగశాల చార్టు ఒకటి వానపాము లోపలి భాగాన్ని చూపిస్తుంది.","sw.museum":"ఒక మ్యూజియంలో బొద్దింక పెద్ద నమూనా ఉంది.","sw.fair":"సైన్స్ ఫెయిర్ పోస్టర్ ఒకటి కప్పను చూపిస్తుంది.","sw.b0":"బోర్డులో {L} cm పొడవున్న <b>వానపాము</b> ఉంది. చూపిన వ్యవస్థ: {sys}.","sw.b1":"బోర్డులో {L} cm పొడవున్న <b>బొద్దింక</b> ఉంది. చూపిన వ్యవస్థ: {sys}.","sw.b2":"బోర్డులో {L} cm పొడవున్న <b>కప్ప</b> ఉంది. చూపిన వ్యవస్థ: {sys}.","sw.levels":"జంతువు శరీరం స్థాయిల్లో నిర్మితమవుతుంది: కణాలు → కణజాలాలు → <b>అవయవాలు</b> (గుండె లాంటివి) → <b>అవయవ వ్యవస్థలు</b> (జట్టుగా పనిచేసే అవయవాలు, జీర్ణ వ్యవస్థ లాంటివి).","sw.g0":"వానపాముకు సుమారు 110 ఉంగరాల లాంటి ఖండాలు ఉంటాయి. {L} cm = {mm} mm, {mm} ÷ 110 ≈ ఒక్కో ఖండానికి <b>{seg} mm</b>.","sw.g1":"బొద్దింకకు తల, ఉరం (3 ఖండాలు), ఉదరం (10 ఖండాలు) ఉంటాయి, అన్నీ గట్టి బాహ్య అస్థిపంజరం లోపల.","sw.g2":"కప్పకు తల, మొండెం మాత్రమే ఉంటాయి: <b>మెడ లేదు, తోక లేదు</b>.","sw.d00":"బయట: ఉంగరాల ఖండాలు, మట్టిని పట్టుకునే చిన్న రోమాలు (శూకాలు), ఒక మందమైన పట్టీ (క్లైటెల్లం).","sw.d01":"బయట: స్పర్శశృంగాలు (యాంటెన్నాలు), పెద్ద సంయుక్త నేత్రాలు, 3 జతల కీళ్ళ కాళ్ళు, 2 జతల రెక్కలు.","sw.d02":"బయట: ఉబ్బిన కళ్ళు, ప్రతి కంటి వెనుక కర్ణభేరి, జాలపాదాలున్న వెనుక కాళ్ళు, తడి చర్మం. కప్ప ఎప్పుడూ నీళ్ళు తాగదు: దాని చర్మం నీటిని పీల్చుకుంటుంది.","sw.d10":"ఆహార మార్గం: నోరు → గ్రసని → అంతర్జఠరం (మట్టిని నూరుతుంది) → జీర్ణాశయం → పొడవైన పేగు.","sw.d11":"ఆహార మార్గం: నోరు → అన్నాశయం (ఆహారం నిల్వ) → అంతర్జఠరం (నూరుతుంది) → మధ్యాంత్రం → పురీషనాళం.","sw.d12":"ఆహార మార్గం: జిగురు నాలుక కీటకాలను పట్టుకుంటుంది → జీర్ణాశయం → పేగు → అవస్కరం (ఉమ్మడి బయటి ద్వారం).","sw.d20":"రక్తం నాళాల్లోనే ఉంటుంది, చాలా చిన్న గుండెలు దాన్ని పంపు చేస్తాయి. ఊపిరితిత్తులు లేవు: తడి చర్మం ద్వారా శ్వాసిస్తుంది. చిన్న నాళికలు (వృక్కకాలు) వ్యర్థాలను తొలగిస్తాయి.","sw.d21":"రక్తం శరీరంలో వదులుగా ప్రవహిస్తుంది; గాలి పక్కన ఉన్న 10 జతల రంధ్రాల (శ్వాసరంధ్రాలు) ద్వారా గాలి నాళాల్లోకి వెళ్తుంది. సన్నని నాళికలు వ్యర్థాలను తొలగిస్తాయి.","sw.d22":"3 గదుల గుండె నాళాల్లో రక్తాన్ని పంపు చేస్తుంది. నీటిలో చర్మం ద్వారా, నేల మీద ఊపిరితిత్తులతో శ్వాసిస్తుంది. మూత్రపిండాలు వ్యర్థాలను తొలగిస్తాయి.","sw.d30":"గ్రసని పైన చిన్న మెదడు, పొట్ట వెంట నాడీ దండం, ప్రతి ఖండంలో నాడుల ముడి.","sw.d31":"తలలో మెదడు, పొట్ట వెంట నాడీ దండం. ప్రతి కంటిలో సుమారు 2000 చిన్న యూనిట్లు ఉంటాయి.","sw.d32":"పుర్రె లోపల మెదడు, వీపు వెంట వెన్నుపాము, మనలాగే.","sw.d40":"ప్రతి వానపాముకు మగ, ఆడ భాగాలు రెండూ ఉంటాయి, అయినా రెండు వానపాములు శుక్రకణాలను మార్చుకుంటాయి. ఒక గూడు (కకూన్) ఏర్పడి చిన్న వానపాములు బయటికి వస్తాయి.","sw.d41":"మగ, ఆడ వేర్వేరు. గుడ్లను ఒక తొడుగులో (ఊథీకా) పెడతాయి; చిన్న నింఫ్‌లు చర్మం విడిచి పెరుగుతాయి.","sw.d42":"మగ, ఆడ వేర్వేరు. గుడ్లు శరీరం బయట, నీటిలో ఫలదీకరణం చెందుతాయి: గుడ్డు → తోకకప్ప → కప్ప.","sw.try":"ప్రయత్నించండి: అవయవ వ్యవస్థను మార్చి, జంతువుపై వేర్వేరు పేర్లున్న భాగాలు కనిపించడం చూడండి.",
  "name":"జంతు స్వరూపం, అంతర్నిర్మాణం: వానపాము, బొద్దింక, కప్ప",
  "short":"శరీరం → అవయవ వ్యవస్థలు",
  "fsub":"పాఠ్యపుస్తకంలోని మూడు జంతువులు, ఒకసారి ఒక వ్యవస్థ: బాహ్య లక్షణాలు, జీర్ణక్రియ, ప్రసరణ · శ్వాస · విసర్జన, నాడులు, ప్రత్యుత్పత్తి",
  "idea":"స్వరూప శాస్త్రం బయటి రూపాన్ని, అంతర్నిర్మాణ శాస్త్రం లోపలి అవయవాలను అధ్యయనం చేస్తాయి. వానపాము (అనెలిడ్), బొద్దింక (కీటకం), కప్ప (ఉభయచరం) — తినడం, రక్తాన్ని నడపడం, శ్వాసించడం, వ్యర్థాలు తొలగించడం, గ్రహించడం, ప్రత్యుత్పత్తి — ఇవే పనులను వేర్వేరు అవయవ వ్యవస్థలు ఎలా చేస్తాయో చూపుతాయి. ఇవి నమూనా చిత్రాలు: విచ్ఛేదనం అవసరం లేదు.",
  "p.org":"జంతువు","p.sys":"అవయవ వ్యవస్థ","p.L":"శరీరం పొడవు",
  "ex.farm":"🌾 పొలం మట్టిలో వానపాము","ex.kitchen":"🍽 వంటగదిలో బొద్దింక","ex.pond":"🪷 చెరువు వద్ద కప్ప","ex.chart":"📋 పాఠశాల ప్రయోగశాల చార్టు","ex.museum":"🏛 మ్యూజియం నమూనా","ex.fair":"🏆 సైన్స్ ఫెయిర్ నమూనా",
  "o.0":"వానపాము (ఫెరిటిమా)","o.1":"బొద్దింక (పెరిప్లానెటా)","o.2":"కప్ప (రానా టైగ్రినా)",
  "sy.0":"బాహ్య లక్షణాలు","sy.1":"జీర్ణ వ్యవస్థ","sy.2":"ప్రసరణ, శ్వాస, విసర్జన","sy.3":"నాడీ వ్యవస్థ, జ్ఞానేంద్రియాలు","sy.4":"ప్రత్యుత్పత్తి వ్యవస్థ",
  "k.0":"100–120 ఉంగరాల వంటి ఖండితాలు","k.1":"తల + వక్షం (3) + ఉదరం (10)","k.2":"తల + మొండెం; మెడ, తోక లేవు",
  "v.org":"జంతువు","v.sys":"చూపిన వ్యవస్థ","v.plan":"శరీర ప్రణాళిక",
  "c.set.farm":"పొలం మట్టి","c.set.kitchen":"రాత్రి వంటగది","c.set.pond":"వానాకాలంలో చెరువు","c.set.chart":"పాఠశాల చార్టు","c.set.museum":"మ్యూజియం నమూనా","c.set.fair":"సైన్స్ ఫెయిర్",
  "c.sch":"నమూనా చిత్రం, కొలత ప్రకారం కాదు","c.nts":"ముందు ఖండితాలు పెద్దగా గీశాం",
  "ew.pro":"పూర్వ ముఖభాగం, నోరు","ew.cli":"క్లైటెల్లమ్ (14–16)","ew.set":"శూకాలు","ew.anus":"పాయువు","ew.ph":"గ్రసని","ew.giz":"అంతర జఠరం (8–9)","ew.st":"జఠరం (9–14)","ew.int":"ప్రేగు, టిఫ్లోసోల్",
  "ew.dv":"పృష్ఠ రక్తనాళం","ew.hrt":"హృదయాలు","ew.neph":"వృక్కికలు: విసర్జన","ew.skin":"తేమ చర్మం: వాయు మార్పిడి","ew.brain":"మస్తిష్క నాడీసంధులు","ew.ring":"నాడీ వలయం","ew.vnc":"ఉదర నాడీదండం",
  "ew.spt":"శుక్రగ్రాహికలు (6–9)","ew.tes":"ముష్కాలు (10–11)","ew.ov":"అండాశయాలు (12–13)","ew.gp":"జనన రంధ్రాలు (14, 18)",
  "cr.ant":"స్పర్శశృంగాలు","cr.eye":"సంయుక్త నేత్రం","cr.leg":"3 జతల కాళ్లు","cr.wing":"2 జతల రెక్కలు","cr.cerci":"పాయు శూకికలు","cr.crop":"అన్నాశయం","cr.giz":"అంతర జఠరం","cr.hc":"కాలేయ ఉండుకాలు","cr.mt":"మాల్ఫీజియన్ నాళికలు","cr.rec":"పురీషనాళం",
  "cr.hrt":"హృదయం: 13 గదులు","cr.hae":"హీమోలింఫ్ (వివృత)","cr.spi":"శ్వాసరంధ్రాలు: 10 జతలు","cr.tra":"వాయు నాళాలు","cr.brain":"మెదడు","cr.vnc":"ఉదర నాడీదండం","cr.omm":"నేత్రాంశాలు","cr.tes":"ముష్కాలు (మగ)","cr.ov":"అండాశయాలు (ఆడ)","cr.oot":"గుడ్ల తిత్తి",
  "fr.eye":"కన్ను, నిమేషక పటలం","fr.tym":"కర్ణభేరి","fr.web":"జాలయుత వెనుక పాదం","fr.skin":"తేమ చర్మం","fr.tng":"రెండు తమ్మెల నాలుక","fr.st":"జఠరం","fr.liv":"కాలేయం","fr.int":"ప్రేగు","fr.clo":"అవస్కరం",
  "fr.hrt":"హృదయం: 3 గదులు","fr.lung":"ఊపిరితిత్తులు","fr.kid":"మూత్రపిండాలు","fr.brain":"మెదడు","fr.cn":"10 జతల కపాల నాడులు","fr.sc":"వెన్నుపాము","fr.tes":"మూత్రపిండాలపై ముష్కాలు","fr.spawn":"నీటిలో గుడ్లు",
  "t1.0":"ఈ వానపాము {L} cm పొడవు, సుమారు 110 ఖండితాలు ఉన్నాయి; కాబట్టి ఒక్కో ఖండితం సుమారు {s} మి.మీ.",
  "t1.1":"ఈ బొద్దింక {L} cm పొడవు (పుస్తకంలో 3.4–5.3 cm): తల, 3 ఖండితాల వక్షం, 10 ఖండితాల ఉదరం — అన్నీ కైటిన్ బాహ్యాస్థిపంజరంలో.",
  "t1.2":"ఈ కప్ప {L} cm పొడవు: దాని శరీరంలో తల, మొండెం మాత్రమే; మెడ, తోక లేవు.",
  "d.0.0":"వానపాము: 100–120 ఖండితాల (ఖండాల) పొడవైన స్థూపాకార శరీరం. పూర్వ ముఖభాగం నోటిని కప్పుతుంది; క్లైటెల్లమ్ (ఖండితాలు 14–16) కకూన్‌ను తయారుచేస్తుంది; ప్రతి ఖండితంలోని S-ఆకార శూకాలు పాకడానికి సాయపడతాయి.",
  "d.0.1":"ఆహార మార్గం: నోరు → గ్రసని → ఆహారవాహిక (5–7) → కండర అంతర జఠరం (8–9) మట్టి, ఆకులను నూరుతుంది → జఠరం (9–14) → 15 నుండి ప్రేగు; టిఫ్లోసోల్ ముడత శోషణను పెంచుతుంది.",
  "d.0.2":"నాళాలు, హృదయాలతో సంవృత రక్త ప్రసరణ. ఊపిరితిత్తులు లేవు: వాయువులు తేమ చర్మం ద్వారా మారుతాయి. వృక్కికలు (విభాజక, చర్మీయ, గ్రసనీయ) వ్యర్థాలను తొలగించి నీటి సమతుల్యత కాపాడతాయి.",
  "d.0.3":"మస్తిష్క నాడీసంధులు గ్రసని పైన ఉంటాయి, నాడీ వలయం దాన్ని చుడుతుంది, ఉదర నాడీదండంలో ప్రతి ఖండితానికి ఒక నాడీసంధి ఉంటుంది. చర్మంలోని గ్రాహకాలు కాంతి, స్పర్శను గ్రహిస్తాయి.",
  "d.0.4":"ద్విలింగి: ముష్కాలు 10–11 ఖండితాల్లో, అండాశయాలు 12–13 వద్ద, నాలుగు జతల శుక్రగ్రాహికలు 6–9 లో. రెండు వానపాములు శుక్రకణాలను మార్చుకుంటాయి; క్లైటెల్లమ్ కకూన్ తయారుచేస్తుంది, చిన్న వానపాములు బయటకు వస్తాయి (ప్రత్యక్ష అభివృద్ధి).",
  "d.1.0":"బొద్దింక: తలపై దారం వంటి స్పర్శశృంగాలు, సంయుక్త నేత్రాలు; వక్షంలోని 3 ఖండితాల్లో ఒక్కోదానికి ఒక జత కాళ్లు; రెక్కలు: ముందు తోలు వంటి టెగ్మినా, ఎగరడానికి పలుచని వెనుక రెక్కలు; ఉదరంలోని 10 ఖండితాలు పాయు శూకికలతో ముగుస్తాయి.",
  "d.1.1":"ఆహార మార్గం: నోరు → ఆహారవాహిక → అన్నాశయం (నిల్వ) → అంతర జఠరం (కైటిన్ దంతాలు నూరుతాయి) → 6–8 కాలేయ ఉండుకాలు రసాలు కలుపుతాయి → మధ్య ఆంత్రం → మాల్ఫీజియన్ నాళికలు కలుస్తాయి → పశ్చ ఆంత్రం, పురీషనాళం → పాయువు.",
  "d.1.2":"వివృత ప్రసరణ: వీపుపై 13 గదుల నాళం వంటి హృదయం రంగులేని హీమోలింఫ్‌ను శరీర కుహరంలోకి పంపుతుంది. గాలి 10 జతల శ్వాసరంధ్రాల ద్వారా వాయు నాళాల్లోకి వెళ్తుంది. మాల్ఫీజియన్ నాళికలు యూరిక్ ఆమ్లాన్ని తొలగిస్తాయి.",
  "d.1.3":"మెదడు (ఆహారవాహిక పైని నాడీసంధి) ఉదర నాడీదండంతో కలుస్తుంది; దానిలో వక్షంలో 3, ఉదరంలో 6 నాడీసంధులు. ఒక్కో సంయుక్త నేత్రంలో సుమారు 2000 నేత్రాంశాలు: మొజాయిక్ దృష్టి.",
  "d.1.4":"మగ, ఆడ వేరు. మగ: ఉదర ఖండితాలు 4–6 లో ముష్కాలు. ఆడ: ఖండితాలు 2–6 లో అండాశయాలు, ఒక శుక్రగ్రాహిక. గుడ్లు గుడ్ల తిత్తిలో పెడతాయి (14–16 గుడ్లు); అర్భకాలు నిర్మోచనం చెంది ప్రౌఢ జీవులవుతాయి.",
  "d.2.0":"కప్ప: నిమేషక పటలం ఉన్న ఉబ్బిన కళ్లు, ప్రతి కంటి వెనుక కర్ణభేరి, ఈదడానికి జాలయుత వెనుక పాదాలు. తేమ చర్మం నీటిని పీల్చుకుంటుంది — కప్ప నీరు తాగదు. శీతల రక్త జీవి: వేసవిలో గ్రీష్మనిద్ర, శీతాకాలంలో శీతనిద్ర.",
  "d.2.1":"ఆహార మార్గం: జిగురుగా ఉండే రెండు తమ్మెల నాలుక కీటకాలను పట్టుకుంటుంది → ఆస్యకుహరం → ఆహారవాహిక → జఠరం → ప్రేగు → పురీషనాళం → అవస్కరం. కాలేయం నుండి పైత్యరసం పిత్తాశయంలో నిల్వ ఉంటుంది.",
  "d.2.2":"3 గదుల (2 కర్ణికలు, 1 జఠరిక) హృదయంతో సంవృత ప్రసరణ; ఎర్ర రక్తకణాల్లో కేంద్రకం ఉంటుంది. నీటిలో చర్మం ద్వారా శ్వాస; నేలపై ఊపిరితిత్తులు, నోటి లోపలి పొర, చర్మం ద్వారా. మూత్రపిండాలు యూరియాను విసర్జిస్తాయి.",
  "d.2.3":"కపాలంలో మెదడు (పూర్వ, మధ్య, పశ్చ మెదడు), వెన్నుపాము, 10 జతల కపాల నాడులు. జ్ఞానేంద్రియాలు: కళ్లు, లోపలి చెవితో కర్ణభేరి, రుచి మొగ్గలు, ముక్కు, స్పర్శ అంకురాలు.",
  "d.2.4":"మగ, ఆడ వేరు. పసుపు రంగు ముష్కాలు మూత్రపిండాలపై ఉంటాయి; అండాశయాలు మూత్రపిండాల దగ్గర ఉంటాయి. గుడ్లు, శుక్రకణాలు అవస్కరం ద్వారా బయటకు వస్తాయి; ఫలదీకరణం శరీరం బయట, నీటిలో; గుడ్ల నుండి టాడ్‌పోల్‌లు, తర్వాత కప్పలు (రూపవిక్రియ).",
  "t3.farm":"పొలం మట్టిలో వానపాము మట్టిని తిని విసర్జకాలను (వర్మీకంపోస్ట్) వదులుతుంది. అది కదలడం చూసి, మెల్లగా తిరిగి వదిలేయండి.",
  "t3.kitchen":"బొద్దింకలు రాత్రి వెచ్చని, తేమగల వంటగదుల్లో బయటకు వస్తాయి, ఆహారంపై సూక్ష్మక్రిములను తేగలవు: ఆహారాన్ని మూసి ఉంచండి. భాగాలను చార్టు నుండి నేర్చుకోండి, ఒకదాన్ని పట్టుకుని కాదు.",
  "t3.pond":"వానాకాలంలో కప్పలు సంతానోత్పత్తికి చెరువుల వద్ద చేరతాయి. గట్టు నుండి చూడండి: మగ కప్ప స్వరకోశాలు బెకబెక శబ్దం చేస్తాయి.",
  "t3.chart":"అంతర్నిర్మాణాన్ని చార్టులు, నమూనాలు, వీడియోలతో నేర్చుకోవచ్చు — విచ్ఛేదనం అవసరం లేదు. చార్టుపై ఆహార మార్గాన్ని చూపమని ఒక విద్యార్థిని అడగండి.",
  "t3.museum":"మ్యూజియం నమూనా తెరిస్తే లోపలి భాగం కనిపిస్తుంది. గమనించండి: బొద్దింక నాడీదండం పొట్ట వైపు ఉంటుంది; మనది వీపు వైపు.",
  "t3.fair":"సైన్స్ ఫెయిర్ నమూనా కప్ప 3 గదుల హృదయాన్ని చూపుతుంది: ఒకే జఠరికలోకి రెండు రకాల రక్తం వస్తుంది, కాబట్టి కొంత కలుస్తుంది.",
  "t4.0":"బయటి రూపం పోల్చండి: ఉంగరాల ఖండితాలు, శూకాలు (వానపాము), కీళ్లున్న కైటిన్ అస్థిపంజరం (బొద్దింక), తేమగా జారే చర్మం (కప్ప). అడగండి: పొడి ఎడారిలో ఏది బతకగలదు?",
  "t4.1":"మూడింటికీ సంపూర్ణ ఆహారనాళం ఉంది. వానపాము, బొద్దింక ఆహారాన్ని అంతర జఠరంలో నూరుతాయి; కప్ప ఎరను పూర్తిగా మింగుతుంది.",
  "t4.2":"రక్తం: సంవృత (వానపాము), వివృత (బొద్దింక), 3 గదుల హృదయంతో సంవృత (కప్ప). శ్వాస: చర్మం / వాయు నాళాలు / ఊపిరితిత్తులు, చర్మం. విసర్జన: వృక్కికలు / మాల్ఫీజియన్ నాళికలు / మూత్రపిండాలు.",
  "t4.3":"ప్రధాన నాడీదండం వానపాము, బొద్దింకల్లో పొట్ట వైపు (ఉదర), కప్పలో వీపు వైపు (వెన్నుపాము): అకశేరుకాలు, సకశేరుకాల మధ్య ముఖ్య తేడా.",
  "t4.4":"వానపాము: ద్విలింగి అయినా శుక్రకణాలను మార్చుకుంటుంది. బొద్దింక: మగ, ఆడ వేరు, గుడ్లు గుడ్ల తిత్తిలో, పిల్లలు అర్భకాలు. కప్ప: మగ, ఆడ వేరు, నీటిలో ఫలదీకరణం, టాడ్‌పోల్ → కప్ప.",
  "q1":"బోర్డుపై: {o}, {L} cm పొడవు, {sy}. గుర్తించిన భాగాల పేర్లు చెప్పి, ఈ వ్యవస్థ ఏం చేస్తుందో వివరించండి.",
  "s1a":"గుర్తించిన భాగాలు: {parts}","a1":"{parts}",
  "q2":"వానపాము చార్టుపై సూచిక ఖండితం {s} వద్ద ఉంది. ఆ ఖండితంలో ఏముంది?",
  "s2a":"పటం: 1–4 గ్రసని · 5–7 ఆహారవాహిక · 8–9 అంతర జఠరం · 9–14 జఠరం · 14–16 క్లైటెల్లమ్ · 15 నుండి ప్రేగు",
  "s2b":"ఖండితం {s} → {x}",
  "sg.6":"శుక్రగ్రాహికలు (6–9 ఖండితాల్లో 4 జతలు)","sg.8":"అంతర జఠరం (ఖండితాలు 8–9)","sg.10":"ముష్కాలు (ఖండితాలు 10–11)","sg.12":"అండాశయాలు (12–13 ఖండితాల విభాజకంపై)","sg.15":"క్లైటెల్లమ్ (14–16); ప్రేగు ఇక్కడే మొదలు","sg.18":"మగ జనన రంధ్రాల జత",
  "q3":"పాఠశాల చార్టులో {n} బొద్దింకలు ఉన్నాయి. వాటికి మొత్తం ఎన్ని కాళ్లు, రెక్కలు, శ్వాసరంధ్రాలు?",
  "s3a":"ఒక బొద్దింక: 3 జతల కాళ్లు = 6, 2 జతల రెక్కలు = 4, 10 జతల శ్వాసరంధ్రాలు = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} కాళ్లు, {w} రెక్కలు, {sp} శ్వాసరంధ్రాలు",
  "q4":"మూడు జంతువుల్లో దేనికి {pt} ఉంటుంది, అది ఏం చేస్తుంది?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"టిఫ్లోసోల్","pt.hc":"కాలేయ ఉండుకాలు","pt.mt":"మాల్ఫీజియన్ నాళికలు","pt.nict":"నిమేషక పటలం","pt.oot":"గుడ్ల తిత్తి","pt.set":"శూకాలు",
  "pa.typh":"శోషణ వైశాల్యాన్ని పెంచే ప్రేగు ముడత","pa.hc":"మధ్య ఆంత్రం మొదట్లో జీర్ణరసాన్ని స్రవించే వేళ్ల వంటి నాళాలు","pa.mt":"హీమోలింఫ్ నుండి నత్రజని వ్యర్థం (యూరిక్ ఆమ్లం) తొలగించే పలుచని నాళాలు",
  "pa.nict":"నీటిలో కంటిని కాపాడే పారదర్శక మూడో కనురెప్ప","pa.oot":"14–16 ఫలదీకరణ గుడ్లను ఉంచే గట్టి తొడుగు","pa.set":"పాకేటప్పుడు మట్టిని పట్టుకునే చిన్న S-ఆకార శూకాలు",
  "q5":"శీతాకాలంలో ఒక కప్ప {w} వారాలు బురదలో కూరుకుపోయి ఉంటుంది (శీతనిద్ర). దానికి ఆక్సిజన్ ఎలా అందుతుంది?",
  "s5a":"ఊపిరితిత్తులకు గాలి కావాలి, కాబట్టి బురద లేదా నీటి కింద అవి పనిచేయవు.",
  "s5b":"తేమ చర్మంలో చాలా రక్తనాళాలు ఉండి వాయువులను మార్చుకుంటుంది: చర్మ శ్వాసక్రియ.",
  "a5":"తన తేమ చర్మం ద్వారా"
 },
 ta:{
  "sw.farm":"வயல் மண்ணிலிருந்து ஒரு மண்புழு தோண்டி எடுக்கப்படுகிறது.","sw.kitchen":"இரவில் ஒரு கரப்பான் சமையலறையில் ஓடுகிறது.","sw.pond":"மழைக்காலத்தில் ஒரு தவளை குளத்தருகே அமர்ந்திருக்கிறது.","sw.chart":"பள்ளி ஆய்வக வரைபடம் ஒன்று மண்புழுவின் உட்பகுதியைக் காட்டுகிறது.","sw.museum":"ஓர் அருங்காட்சியகத்தில் கரப்பானின் பெரிய மாதிரி உள்ளது.","sw.fair":"அறிவியல் கண்காட்சிச் சுவரொட்டி ஒன்று தவளையைக் காட்டுகிறது.","sw.b0":"பலகையில் {L} cm நீளமுள்ள <b>மண்புழு</b> உள்ளது. காட்டப்படும் மண்டலம்: {sys}.","sw.b1":"பலகையில் {L} cm நீளமுள்ள <b>கரப்பான்</b> உள்ளது. காட்டப்படும் மண்டலம்: {sys}.","sw.b2":"பலகையில் {L} cm நீளமுள்ள <b>தவளை</b> உள்ளது. காட்டப்படும் மண்டலம்: {sys}.","sw.levels":"விலங்கின் உடல் நிலைகளாகக் கட்டப்படுகிறது: செல்கள் → திசுக்கள் → <b>உறுப்புகள்</b> (இதயம் போல) → <b>உறுப்பு மண்டலங்கள்</b> (குழுவாக வேலை செய்யும் உறுப்புகள், செரிமான மண்டலம் போல).","sw.g0":"மண்புழுவுக்கு ஏறக்குறைய 110 வளைய வடிவக் கண்டங்கள் உள்ளன. {L} cm = {mm} mm, {mm} ÷ 110 ≈ ஒவ்வொரு கண்டத்துக்கும் <b>{seg} mm</b>.","sw.g1":"கரப்பானுக்குத் தலை, மார்பு (3 கண்டங்கள்), வயிறு (10 கண்டங்கள்) உள்ளன, அனைத்தும் கடினமான புறச்சட்டகத்துக்குள்.","sw.g2":"தவளைக்குத் தலையும் உடலும் மட்டுமே: <b>கழுத்தும் இல்லை, வாலும் இல்லை</b>.","sw.d00":"வெளியே: வளையக் கண்டங்கள், மண்ணைப் பற்ற சிறிய முட்கள் (சீட்டாக்கள்), ஒரு தடித்த பட்டை (கிளைட்டெல்லம்).","sw.d01":"வெளியே: உணர்கொம்புகள், பெரிய கூட்டுக் கண்கள், 3 இணை மூட்டுக் கால்கள், 2 இணை இறக்கைகள்.","sw.d02":"வெளியே: புடைத்த கண்கள், ஒவ்வொரு கண்ணுக்கும் பின்னால் செவிப்பறை, விரலிடைச் சவ்வுள்ள பின்னங்கால்கள், ஈரமான தோல். தவளை ஒருபோதும் நீர் குடிப்பதில்லை: அதன் தோல் நீரை உறிஞ்சுகிறது.","sw.d10":"உணவுப் பாதை: வாய் → தொண்டை → அரவைப்பை (மண்ணை அரைக்கிறது) → இரைப்பை → நீண்ட குடல்.","sw.d11":"உணவுப் பாதை: வாய் → தீனிப்பை (உணவைச் சேமிக்கிறது) → அரவைப்பை (அரைக்கிறது) → நடுக்குடல் → மலக்குடல்.","sw.d12":"உணவுப் பாதை: ஒட்டும் நாக்கு பூச்சிகளைப் பிடிக்கிறது → இரைப்பை → குடல் → கழிவறை (பொது வெளியேற்ற வழி).","sw.d20":"இரத்தம் குழாய்களுக்குள் இருக்கிறது, பல சிறிய இதயங்கள் அதை உந்துகின்றன. நுரையீரல் இல்லை: ஈரமான தோல் வழியாகச் சுவாசிக்கிறது. சிறிய குழாய்கள் (நெஃப்ரீடியாக்கள்) கழிவை நீக்குகின்றன.","sw.d21":"இரத்தம் உடலில் தளர்வாகப் பாய்கிறது; காற்று பக்கவாட்டு 10 இணைத் துளைகள் (சுவாசத் துளைகள்) வழியாகக் காற்றுக் குழாய்களுக்குள் செல்கிறது. மெல்லிய குழாய்கள் கழிவை நீக்குகின்றன.","sw.d22":"3 அறை இதயம் குழாய்களில் இரத்தத்தை உந்துகிறது. நீரில் தோல் வழியாகவும் நிலத்தில் நுரையீரல்களாலும் சுவாசிக்கிறது. சிறுநீரகங்கள் கழிவை நீக்குகின்றன.","sw.d30":"தொண்டைக்கு மேல் சிறிய மூளை, வயிற்றுப் பக்கம் நரம்பு வடம், ஒவ்வொரு கண்டத்திலும் நரம்பு முடிச்சு.","sw.d31":"தலையில் மூளை, வயிற்றுப் பக்கம் நரம்பு வடம். ஒவ்வொரு கண்ணிலும் ஏறக்குறைய 2000 சிறிய அலகுகள் உள்ளன.","sw.d32":"மண்டையோட்டுக்குள் மூளை, முதுகு நெடுக தண்டுவடம், நம்மைப் போலவே.","sw.d40":"ஒவ்வொரு மண்புழுவுக்கும் ஆண், பெண் பாகங்கள் இரண்டும் உண்டு, இருந்தும் இரண்டு புழுக்கள் விந்தணுக்களைப் பரிமாறுகின்றன. ஒரு கூடு (கக்கூன்) உருவாகி இளம் புழுக்கள் வெளிவருகின்றன.","sw.d41":"ஆணும் பெண்ணும் தனித்தனி. முட்டைகள் ஓர் உறையில் (ஊத்தீக்கா) இடப்படுகின்றன; இளம் நிம்ஃப்கள் தோலை உரித்து வளர்கின்றன.","sw.d42":"ஆணும் பெண்ணும் தனித்தனி. முட்டைகள் உடலுக்கு வெளியே, நீரில் கருவுறுகின்றன: முட்டை → தலைப்பிரட்டை → தவளை.","sw.try":"முயன்று பாருங்கள்: உறுப்பு மண்டலத்தை மாற்றி, விலங்கின் மீது வெவ்வேறு பெயரிட்ட பாகங்கள் தோன்றுவதைப் பாருங்கள்.",
  "name":"விலங்கு புற அமைப்பு மற்றும் உள்ளமைப்பு: மண்புழு, கரப்பான், தவளை",
  "short":"உடல் → உறுப்பு மண்டலங்கள்",
  "fsub":"பாடநூலின் மூன்று விலங்குகள், ஒரு நேரத்தில் ஒரு மண்டலம்: புற அமைப்பு, செரிமானம், சுற்றோட்டம் · சுவாசம் · கழிவு நீக்கம், நரம்பு, இனப்பெருக்கம்",
  "idea":"புற அமைப்பியல் வெளி வடிவத்தையும், உள்ளமைப்பியல் உள் உறுப்புகளையும் படிக்கிறது. மண்புழு (வளைதசைப் புழு), கரப்பான் (பூச்சி), தவளை (இருவாழ்வி) — உண்ணுதல், இரத்தத்தைச் செலுத்துதல், சுவாசித்தல், கழிவை நீக்குதல், உணர்தல், இனப்பெருக்கம் — இதே வேலைகளை வெவ்வேறு உறுப்பு மண்டலங்கள் எப்படிச் செய்கின்றன என்று காட்டுகின்றன. இவை மாதிரிப் படங்கள்: அறுத்துப் பார்க்கத் தேவையில்லை.",
  "p.org":"விலங்கு","p.sys":"உறுப்பு மண்டலம்","p.L":"உடல் நீளம்",
  "ex.farm":"🌾 வயல் மண்ணில் மண்புழு","ex.kitchen":"🍽 சமையலறையில் கரப்பான்","ex.pond":"🪷 குளத்தில் தவளை","ex.chart":"📋 பள்ளி ஆய்வக விளக்கப்படம்","ex.museum":"🏛 அருங்காட்சியக மாதிரி","ex.fair":"🏆 அறிவியல் கண்காட்சி மாதிரி",
  "o.0":"மண்புழு (ஃபெரிடிமா)","o.1":"கரப்பான் பூச்சி (பெரிப்ளனேட்டா)","o.2":"தவளை (ரானா டைக்ரினா)",
  "sy.0":"புற அமைப்பு","sy.1":"செரிமான மண்டலம்","sy.2":"சுற்றோட்டம், சுவாசம், கழிவு நீக்கம்","sy.3":"நரம்பு மண்டலம், உணர் உறுப்புகள்","sy.4":"இனப்பெருக்க மண்டலம்",
  "k.0":"100–120 வளையம் போன்ற கண்டங்கள்","k.1":"தலை + மார்பு (3) + வயிறு (10)","k.2":"தலை + உடல்; கழுத்தும் வாலும் இல்லை",
  "v.org":"விலங்கு","v.sys":"காட்டப்படும் மண்டலம்","v.plan":"உடல் திட்டம்",
  "c.set.farm":"வயல் மண்","c.set.kitchen":"இரவில் சமையலறை","c.set.pond":"மழைக்காலக் குளம்","c.set.chart":"பள்ளி விளக்கப்படம்","c.set.museum":"அருங்காட்சியக மாதிரி","c.set.fair":"அறிவியல் கண்காட்சி",
  "c.sch":"மாதிரிப் படம், அளவுப்படி இல்லை","c.nts":"முன் கண்டங்கள் பெரிதாக வரையப்பட்டன",
  "ew.pro":"முன்வாய் மடல், வாய்","ew.cli":"கிளைடெல்லம் (14–16)","ew.set":"சீட்டாக்கள்","ew.anus":"மலவாய்","ew.ph":"தொண்டை","ew.giz":"அரைவைப்பை (8–9)","ew.st":"இரைப்பை (9–14)","ew.int":"குடல், டிப்லோசோல்",
  "ew.dv":"முதுகுப்புற இரத்தக்குழாய்","ew.hrt":"இதயங்கள்","ew.neph":"நெஃப்ரிடியா: கழிவு நீக்கம்","ew.skin":"ஈரத் தோல்: வாயு பரிமாற்றம்","ew.brain":"மூளை நரம்புமுடிச்சுகள்","ew.ring":"நரம்பு வளையம்","ew.vnc":"வயிற்றுப்புற நரம்பு நாண்",
  "ew.spt":"விந்து கொள்பைகள் (6–9)","ew.tes":"விந்தகங்கள் (10–11)","ew.ov":"அண்டகங்கள் (12–13)","ew.gp":"இனத் துளைகள் (14, 18)",
  "cr.ant":"உணர்கொம்புகள்","cr.eye":"கூட்டுக் கண்","cr.leg":"3 இணை கால்கள்","cr.wing":"2 இணை இறக்கைகள்","cr.cerci":"குத உணர் இழைகள்","cr.crop":"தீனிப்பை","cr.giz":"அரைவைப்பை","cr.hc":"கல்லீரல் குடல்வால்கள்","cr.mt":"மால்பீஜியன் குழல்கள்","cr.rec":"மலக்குடல்",
  "cr.hrt":"இதயம்: 13 அறைகள்","cr.hae":"ஹீமோலிம்ஃப் (திறந்த)","cr.spi":"சுவாசத் துளைகள்: 10 இணை","cr.tra":"மூச்சுக்குழல்கள்","cr.brain":"மூளை","cr.vnc":"வயிற்றுப்புற நரம்பு நாண்","cr.omm":"ஒம்மாட்டிடியா","cr.tes":"விந்தகங்கள் (ஆண்)","cr.ov":"அண்டகங்கள் (பெண்)","cr.oot":"முட்டைக்கூடு",
  "fr.eye":"கண், நிமிட்டும் சவ்வு","fr.tym":"செவிப்பறை","fr.web":"விரலிடைச் சவ்வுப் பின்னங்கால்","fr.skin":"ஈரத் தோல்","fr.tng":"இரு பிளவு நாக்கு","fr.st":"இரைப்பை","fr.liv":"கல்லீரல்","fr.int":"குடல்","fr.clo":"பொதுப்புழை",
  "fr.hrt":"இதயம்: 3 அறைகள்","fr.lung":"நுரையீரல்கள்","fr.kid":"சிறுநீரகங்கள்","fr.brain":"மூளை","fr.cn":"10 இணை மூளை நரம்புகள்","fr.sc":"தண்டுவடம்","fr.tes":"சிறுநீரகம் மேல் விந்தகங்கள்","fr.spawn":"நீரில் முட்டைகள்",
  "t1.0":"இந்த மண்புழு {L} cm நீளம், சுமார் 110 கண்டங்கள் உள்ளன; எனவே ஒவ்வொரு கண்டமும் சுமார் {s} மி.மீ.",
  "t1.1":"இந்தக் கரப்பான் {L} cm நீளம் (நூலில் 3.4–5.3 cm): தலை, 3 கண்ட மார்பு, 10 கண்ட வயிறு — அனைத்தும் கைட்டின் புறச்சட்டகத்தில்.",
  "t1.2":"இந்தத் தவளை {L} cm நீளம்: அதன் உடலில் தலையும் உடற்பகுதியும் மட்டுமே; கழுத்தும் வாலும் இல்லை.",
  "d.0.0":"மண்புழு: 100–120 கண்டங்களாலான (மெட்டாமியர்) நீண்ட உருளை உடல். முன்வாய் மடல் வாயை மூடுகிறது; கிளைடெல்லம் (கண்டங்கள் 14–16) கூட்டை உருவாக்குகிறது; ஒவ்வொரு கண்டத்திலும் உள்ள S-வடிவ சீட்டாக்கள் ஊர்ந்து செல்ல உதவுகின்றன.",
  "d.0.1":"உணவுப் பாதை: வாய் → தொண்டை → உணவுக்குழல் (5–7) → தசையாலான அரைவைப்பை (8–9) மண்ணையும் இலைகளையும் அரைக்கிறது → இரைப்பை (9–14) → 15 முதல் குடல்; டிப்லோசோல் மடிப்பு உறிஞ்சுதலை அதிகரிக்கிறது.",
  "d.0.2":"குழாய்களும் இதயங்களும் உள்ள மூடிய இரத்த ஓட்டம். நுரையீரல் இல்லை: வாயுக்கள் ஈரத் தோல் வழியே செல்கின்றன. நெஃப்ரிடியாக்கள் (இடைச்சுவர், தோல், தொண்டை) கழிவை நீக்கி நீர்ச் சமநிலையைக் காக்கின்றன.",
  "d.0.3":"மூளை நரம்புமுடிச்சுகள் தொண்டைக்கு மேல் உள்ளன, நரம்பு வளையம் அதைச் சுற்றுகிறது, வயிற்றுப்புற நரம்பு நாணில் ஒவ்வொரு கண்டத்திலும் ஒரு நரம்புமுடிச்சு உள்ளது. தோலின் உணர்விகள் ஒளியையும் தொடுதலையும் உணர்கின்றன.",
  "d.0.4":"இருபால் உயிரி: விந்தகங்கள் கண்டங்கள் 10–11 இல், அண்டகங்கள் 12–13 இல், நான்கு இணை விந்து கொள்பைகள் 6–9 இல். இரண்டு புழுக்கள் விந்தணுக்களைப் பரிமாறிக்கொள்கின்றன; கிளைடெல்லம் கூட்டை உருவாக்கும், இளம் புழுக்கள் வெளிவரும் (நேரடி வளர்ச்சி).",
  "d.1.0":"கரப்பான்: தலையில் நூல் போன்ற உணர்கொம்புகள், கூட்டுக் கண்கள்; மார்பின் 3 கண்டங்களிலும் ஒவ்வொன்றுக்கும் ஓர் இணை கால்கள்; இறக்கைகள்: முன்னே தோல் போன்ற டெக்மினா, பறக்க மெல்லிய பின் இறக்கைகள்; வயிற்றின் 10 கண்டங்கள் குத உணர் இழைகளில் முடிகின்றன.",
  "d.1.1":"உணவுப் பாதை: வாய் → உணவுக்குழல் → தீனிப்பை (சேமிப்பு) → அரைவைப்பை (கைட்டின் பற்கள் அரைக்கின்றன) → 6–8 கல்லீரல் குடல்வால்கள் சாறு சேர்க்கின்றன → நடுக்குடல் → மால்பீஜியன் குழல்கள் இணைகின்றன → பின்குடல், மலக்குடல் → மலவாய்.",
  "d.1.2":"திறந்த சுற்றோட்டம்: முதுகில் உள்ள 13 அறைக் குழாய் இதயம் நிறமற்ற ஹீமோலிம்ஃபை உடற்குழிக்குள் செலுத்துகிறது. காற்று 10 இணை சுவாசத் துளைகள் வழியே மூச்சுக்குழல்களுக்குச் செல்கிறது. மால்பீஜியன் குழல்கள் யூரிக் அமிலத்தை நீக்குகின்றன.",
  "d.1.3":"மூளை (உணவுக்குழலுக்கு மேல் உள்ள நரம்புமுடிச்சு) வயிற்றுப்புற நரம்பு நாணுடன் இணைகிறது; அதில் மார்பில் 3, வயிற்றில் 6 நரம்புமுடிச்சுகள். ஒவ்வொரு கூட்டுக் கண்ணிலும் சுமார் 2000 ஒம்மாட்டிடியா: பல்லுருப் பார்வை.",
  "d.1.4":"ஆண், பெண் தனித்தனி. ஆண்: வயிற்றுக் கண்டங்கள் 4–6 இல் விந்தகங்கள். பெண்: கண்டங்கள் 2–6 இல் அண்டகங்கள், ஒரு விந்து கொள்பை. முட்டைகள் முட்டைக்கூட்டில் இடப்படுகின்றன (14–16 முட்டைகள்); இளவுயிரிகள் தோலுரித்து முதிர்ந்தவையாகின்றன.",
  "d.2.0":"தவளை: நிமிட்டும் சவ்வுள்ள புடைத்த கண்கள், ஒவ்வொரு கண்ணின் பின்னும் செவிப்பறை, நீந்த விரலிடைச் சவ்வுள்ள பின்னங்கால்கள். ஈரத் தோல் நீரை உறிஞ்சும் — தவளை நீர் குடிப்பதில்லை. குளிர் இரத்த விலங்கு: கோடையில் கோடைத்தூக்கம், குளிரில் குளிர்கால உறக்கம்.",
  "d.2.1":"உணவுப் பாதை: ஒட்டும் இரு பிளவு நாக்கு பூச்சிகளைப் பிடிக்கிறது → வாய்க்குழி → உணவுக்குழல் → இரைப்பை → குடல் → மலக்குடல் → பொதுப்புழை. கல்லீரலின் பித்தநீர் பித்தப்பையில் சேமிக்கப்படுகிறது.",
  "d.2.2":"3 அறை (2 ஆரிக்கிள், 1 வென்ட்ரிக்கிள்) இதயத்துடன் மூடிய சுற்றோட்டம்; சிவப்பணுக்களில் உட்கரு உண்டு. நீரில் தோல் வழியே சுவாசம்; நிலத்தில் நுரையீரல்கள், வாய் உட்புறம், தோல் வழியே. சிறுநீரகங்கள் யூரியாவை வெளியேற்றுகின்றன.",
  "d.2.3":"மண்டையோட்டினுள் மூளை (முன், நடு, பின் மூளை), தண்டுவடம், 10 இணை மூளை நரம்புகள். உணர் உறுப்புகள்: கண்கள், உள்செவியுடன் செவிப்பறை, சுவை மொட்டுகள், மூக்கு, தொடு உணர் புடைப்புகள்.",
  "d.2.4":"ஆண், பெண் தனித்தனி. மஞ்சள் விந்தகங்கள் சிறுநீரகங்கள் மேல் உள்ளன; அண்டகங்கள் சிறுநீரகங்கள் அருகே உள்ளன. முட்டைகளும் விந்தணுக்களும் பொதுப்புழை வழியே வெளிவருகின்றன; கருவுறுதல் உடலுக்கு வெளியே, நீரில்; முட்டைகள் தலைப்பிரட்டைகளாகி பின் தவளைகளாகின்றன (உருமாற்றம்).",
  "t3.farm":"வயல் மண்ணில் மண்புழு மண்ணை உண்டு எச்சங்களை (மண்புழு உரம்) விடுகிறது. அது நகர்வதைப் பார்த்து, மெதுவாகத் திரும்ப விடுங்கள்.",
  "t3.kitchen":"கரப்பான்கள் இரவில் வெப்பமான, ஈரமான சமையலறைகளில் வெளிவந்து உணவின் மேல் கிருமிகளைக் கொண்டுவரலாம்: உணவை மூடி வையுங்கள். பாகங்களை விளக்கப்படத்திலிருந்து கற்றுக்கொள்ளுங்கள், ஒன்றைப் பிடித்து அல்ல.",
  "t3.pond":"மழைக்காலத்தில் தவளைகள் இனப்பெருக்கத்துக்காகக் குளங்களில் கூடுகின்றன. கரையிலிருந்து பாருங்கள்: ஆண் தவளையின் குரல் பைகள் கத்தும் ஒலியை உண்டாக்குகின்றன.",
  "t3.chart":"உள்ளமைப்பை விளக்கப்படங்கள், மாதிரிகள், காணொளிகள் மூலம் கற்கலாம் — அறுத்துப் பார்க்கத் தேவையில்லை. விளக்கப்படத்தில் உணவுப் பாதையைக் காட்ட ஒரு மாணவரைக் கேளுங்கள்.",
  "t3.museum":"அருங்காட்சியக மாதிரியைத் திறந்தால் உள்ளே தெரியும். கவனியுங்கள்: கரப்பானின் நரம்பு நாண் வயிற்றுப் பக்கம்; நம்முடையது முதுகுப் பக்கம்.",
  "t3.fair":"அறிவியல் கண்காட்சி மாதிரி தவளையின் 3 அறை இதயத்தைக் காட்டுகிறது: ஒரே வென்ட்ரிக்கிளில் இரு வகை இரத்தமும் வருவதால் சிறிது கலக்கிறது.",
  "t4.0":"வெளித்தோற்றத்தை ஒப்பிடுங்கள்: வளையக் கண்டங்களும் சீட்டாக்களும் (மண்புழு), மூட்டுள்ள கைட்டின் சட்டகம் (கரப்பான்), ஈரமான வழுக்கும் தோல் (தவளை). கேளுங்கள்: வறண்ட பாலைவனத்தில் எது பிழைக்கும்?",
  "t4.1":"மூன்றுக்கும் முழுமையான உணவுப்பாதை உண்டு. மண்புழுவும் கரப்பானும் உணவை அரைவைப்பையில் அரைக்கின்றன; தவளை இரையை முழுதாக விழுங்குகிறது.",
  "t4.2":"இரத்தம்: மூடிய (மண்புழு), திறந்த (கரப்பான்), 3 அறை இதயத்துடன் மூடிய (தவளை). சுவாசம்: தோல் / மூச்சுக்குழல்கள் / நுரையீரல், தோல். கழிவு நீக்கம்: நெஃப்ரிடியா / மால்பீஜியன் குழல்கள் / சிறுநீரகங்கள்.",
  "t4.3":"முதன்மை நரம்பு நாண் மண்புழுவிலும் கரப்பானிலும் வயிற்றுப் பக்கம், தவளையில் முதுகுப் பக்கம் (தண்டுவடம்): முதுகுநாணற்றவை, முதுகுநாணிகள் இடையிலான முக்கிய வேறுபாடு.",
  "t4.4":"மண்புழு: இருபால் உயிரி, இருந்தும் விந்தணுக்களைப் பரிமாறும். கரப்பான்: ஆண், பெண் தனி, முட்டைக்கூட்டில் முட்டைகள், குஞ்சுகள் இளவுயிரிகள். தவளை: ஆண், பெண் தனி, நீரில் கருவுறுதல், தலைப்பிரட்டை → தவளை.",
  "q1":"பலகையில்: {o}, {L} cm நீளம், {sy}. குறிக்கப்பட்ட பாகங்களின் பெயர்களைக் கூறி, இந்த மண்டலம் என்ன செய்கிறது என்று விளக்குங்கள்.",
  "s1a":"குறிக்கப்பட்ட பாகங்கள்: {parts}","a1":"{parts}",
  "q2":"மண்புழு விளக்கப்படத்தில் சுட்டி கண்டம் {s} இல் உள்ளது. அந்தக் கண்டத்தில் என்ன உள்ளது?",
  "s2a":"வரைபடம்: 1–4 தொண்டை · 5–7 உணவுக்குழல் · 8–9 அரைவைப்பை · 9–14 இரைப்பை · 14–16 கிளைடெல்லம் · 15 முதல் குடல்",
  "s2b":"கண்டம் {s} → {x}",
  "sg.6":"விந்து கொள்பைகள் (6–9 கண்டங்களில் 4 இணை)","sg.8":"அரைவைப்பை (கண்டங்கள் 8–9)","sg.10":"விந்தகங்கள் (கண்டங்கள் 10–11)","sg.12":"அண்டகங்கள் (12–13 கண்டங்களின் இடைச்சுவரில்)","sg.15":"கிளைடெல்லம் (14–16); குடல் இங்கே தொடங்குகிறது","sg.18":"ஆண் இனத் துளைகளின் இணை",
  "q3":"பள்ளி விளக்கப்படத்தில் {n} கரப்பான்கள் உள்ளன. அவற்றுக்கு மொத்தம் எத்தனை கால்கள், இறக்கைகள், சுவாசத் துளைகள்?",
  "s3a":"ஒரு கரப்பான்: 3 இணை கால்கள் = 6, 2 இணை இறக்கைகள் = 4, 10 இணை சுவாசத் துளைகள் = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} கால்கள், {w} இறக்கைகள், {sp} சுவாசத் துளைகள்",
  "q4":"மூன்று விலங்குகளில் எதற்கு {pt} உள்ளது, அது என்ன செய்கிறது?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"டிப்லோசோல்","pt.hc":"கல்லீரல் குடல்வால்கள்","pt.mt":"மால்பீஜியன் குழல்கள்","pt.nict":"நிமிட்டும் சவ்வு","pt.oot":"முட்டைக்கூடு","pt.set":"சீட்டாக்கள்",
  "pa.typh":"உறிஞ்சும் பரப்பை அதிகரிக்கும் குடல் மடிப்பு","pa.hc":"நடுக்குடலின் தொடக்கத்தில் செரிமானச் சாற்றைச் சுரக்கும் விரல் போன்ற குழல்கள்","pa.mt":"ஹீமோலிம்ஃபிலிருந்து நைட்ரஜன் கழிவை (யூரிக் அமிலம்) நீக்கும் மெல்லிய குழல்கள்",
  "pa.nict":"நீருக்கடியில் கண்ணைக் காக்கும் ஒளிபுகும் மூன்றாவது இமை","pa.oot":"14–16 கருவுற்ற முட்டைகளைக் கொண்ட கடினமான உறை","pa.set":"ஊரும்போது மண்ணைப் பற்றும் சிறிய S-வடிவ முட்கள்",
  "q5":"குளிர்காலத்தில் ஒரு தவளை {w} வாரங்கள் சேற்றில் புதைந்திருக்கிறது (குளிர்கால உறக்கம்). அதற்கு ஆக்சிஜன் எப்படிக் கிடைக்கிறது?",
  "s5a":"நுரையீரல்களுக்குக் காற்று தேவை; எனவே சேற்றுக்குள் அல்லது நீருக்குள் அவை பயன்படாது.",
  "s5b":"ஈரத் தோலில் நிறைய இரத்தக்குழாய்கள் உள்ளன, அது வாயுக்களைப் பரிமாறுகிறது: தோல் வழி சுவாசம்.",
  "a5":"தன் ஈரத் தோல் வழியாக"
 },
 kn:{
  "sw.farm":"ಹೊಲದ ಮಣ್ಣಿನಿಂದ ಒಂದು ಎರೆಹುಳುವನ್ನು ಅಗೆದು ತೆಗೆಯಲಾಗಿದೆ.","sw.kitchen":"ರಾತ್ರಿ ಒಂದು ಜಿರಳೆ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಓಡುತ್ತದೆ.","sw.pond":"ಮಳೆಗಾಲದಲ್ಲಿ ಒಂದು ಕಪ್ಪೆ ಕೊಳದ ಬಳಿ ಕುಳಿತಿದೆ.","sw.chart":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಚಾರ್ಟ್ ಒಂದು ಎರೆಹುಳುವಿನ ಒಳಭಾಗವನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.museum":"ಒಂದು ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ಜಿರಳೆಯ ದೊಡ್ಡ ಮಾದರಿ ಇದೆ.","sw.fair":"ವಿಜ್ಞಾನ ಮೇಳದ ಪೋಸ್ಟರ್ ಒಂದು ಕಪ್ಪೆಯನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.b0":"ಫಲಕದಲ್ಲಿ {L} cm ಉದ್ದದ <b>ಎರೆಹುಳು</b> ಇದೆ. ತೋರಿಸಿದ ವ್ಯೂಹ: {sys}.","sw.b1":"ಫಲಕದಲ್ಲಿ {L} cm ಉದ್ದದ <b>ಜಿರಳೆ</b> ಇದೆ. ತೋರಿಸಿದ ವ್ಯೂಹ: {sys}.","sw.b2":"ಫಲಕದಲ್ಲಿ {L} cm ಉದ್ದದ <b>ಕಪ್ಪೆ</b> ಇದೆ. ತೋರಿಸಿದ ವ್ಯೂಹ: {sys}.","sw.levels":"ಪ್ರಾಣಿಯ ದೇಹ ಹಂತಗಳಲ್ಲಿ ಕಟ್ಟಲ್ಪಡುತ್ತದೆ: ಜೀವಕೋಶಗಳು → ಅಂಗಾಂಶಗಳು → <b>ಅಂಗಗಳು</b> (ಹೃದಯದಂತೆ) → <b>ಅಂಗವ್ಯೂಹಗಳು</b> (ತಂಡವಾಗಿ ಕೆಲಸ ಮಾಡುವ ಅಂಗಗಳು, ಜೀರ್ಣಾಂಗ ವ್ಯೂಹದಂತೆ).","sw.g0":"ಎರೆಹುಳುವಿಗೆ ಸುಮಾರು 110 ಉಂಗುರದಂತಹ ಖಂಡಗಳಿವೆ. {L} cm = {mm} mm, ಮತ್ತು {mm} ÷ 110 ≈ ಪ್ರತಿ ಖಂಡಕ್ಕೆ <b>{seg} mm</b>.","sw.g1":"ಜಿರಳೆಗೆ ತಲೆ, ಎದೆ (3 ಖಂಡಗಳು) ಮತ್ತು ಹೊಟ್ಟೆ (10 ಖಂಡಗಳು) ಇವೆ, ಎಲ್ಲವೂ ಗಟ್ಟಿಯಾದ ಹೊರ ಅಸ್ಥಿಪಂಜರದೊಳಗೆ.","sw.g2":"ಕಪ್ಪೆಗೆ ತಲೆ ಮತ್ತು ಮುಂಡ ಮಾತ್ರ: <b>ಕುತ್ತಿಗೆಯೂ ಇಲ್ಲ, ಬಾಲವೂ ಇಲ್ಲ</b>.","sw.d00":"ಹೊರಗೆ: ಉಂಗುರ ಖಂಡಗಳು, ಮಣ್ಣನ್ನು ಹಿಡಿಯಲು ಸಣ್ಣ ಬಿರುಗೂದಲುಗಳು (ಸೀಟೆ), ಮತ್ತು ಒಂದು ದಪ್ಪ ಪಟ್ಟಿ (ಕ್ಲೈಟೆಲಮ್).","sw.d01":"ಹೊರಗೆ: ಸ್ಪರ್ಶಾಂಗಗಳು (ಆಂಟೆನಾ), ದೊಡ್ಡ ಸಂಯುಕ್ತ ಕಣ್ಣುಗಳು, 3 ಜೋಡಿ ಕೀಲುಕಾಲುಗಳು ಮತ್ತು 2 ಜೋಡಿ ರೆಕ್ಕೆಗಳು.","sw.d02":"ಹೊರಗೆ: ಉಬ್ಬಿದ ಕಣ್ಣುಗಳು, ಪ್ರತಿ ಕಣ್ಣಿನ ಹಿಂದೆ ಕಿವಿತಮಟೆ, ಜಾಲಪಾದದ ಹಿಂಗಾಲುಗಳು ಮತ್ತು ತೇವದ ಚರ್ಮ. ಕಪ್ಪೆ ಎಂದಿಗೂ ನೀರು ಕುಡಿಯುವುದಿಲ್ಲ: ಅದರ ಚರ್ಮ ನೀರನ್ನು ಹೀರುತ್ತದೆ.","sw.d10":"ಆಹಾರದ ದಾರಿ: ಬಾಯಿ → ಗಂಟಲು → ಅರೆಗೂಡು (ಮಣ್ಣನ್ನು ಅರೆಯುತ್ತದೆ) → ಜಠರ → ಉದ್ದ ಕರುಳು.","sw.d11":"ಆಹಾರದ ದಾರಿ: ಬಾಯಿ → ಅನ್ನಕೋಶ (ಆಹಾರ ಸಂಗ್ರಹ) → ಅರೆಗೂಡು (ಅರೆಯುತ್ತದೆ) → ಮಧ್ಯಕರುಳು → ಗುದನಾಳ.","sw.d12":"ಆಹಾರದ ದಾರಿ: ಅಂಟು ನಾಲಿಗೆ ಕೀಟಗಳನ್ನು ಹಿಡಿಯುತ್ತದೆ → ಜಠರ → ಕರುಳು → ಅವಸ್ಕರ (ಸಾಮಾನ್ಯ ನಿರ್ಗಮನ).","sw.d20":"ರಕ್ತ ನಾಳಗಳಲ್ಲೇ ಇರುತ್ತದೆ, ಹಲವು ಸಣ್ಣ ಹೃದಯಗಳು ಅದನ್ನು ಪಂಪ್ ಮಾಡುತ್ತವೆ. ಶ್ವಾಸಕೋಶಗಳಿಲ್ಲ: ತೇವದ ಚರ್ಮದ ಮೂಲಕ ಉಸಿರಾಡುತ್ತದೆ. ಸಣ್ಣ ನಾಳಗಳು (ನೆಫ್ರಿಡಿಯಾ) ತ್ಯಾಜ್ಯ ತೆಗೆಯುತ್ತವೆ.","sw.d21":"ರಕ್ತ ದೇಹದಲ್ಲಿ ಸಡಿಲವಾಗಿ ಹರಿಯುತ್ತದೆ; ಗಾಳಿ ಪಕ್ಕದ 10 ಜೋಡಿ ರಂಧ್ರಗಳ (ಶ್ವಾಸರಂಧ್ರಗಳು) ಮೂಲಕ ಗಾಳಿನಾಳಗಳಿಗೆ ಹೋಗುತ್ತದೆ. ತೆಳು ನಾಳಗಳು ತ್ಯಾಜ್ಯ ತೆಗೆಯುತ್ತವೆ.","sw.d22":"3 ಕೋಣೆಗಳ ಹೃದಯ ನಾಳಗಳಲ್ಲಿ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತದೆ. ನೀರಿನಲ್ಲಿ ಚರ್ಮದಿಂದ, ನೆಲದ ಮೇಲೆ ಶ್ವಾಸಕೋಶಗಳಿಂದ ಉಸಿರಾಡುತ್ತದೆ. ಮೂತ್ರಪಿಂಡಗಳು ತ್ಯಾಜ್ಯ ತೆಗೆಯುತ್ತವೆ.","sw.d30":"ಗಂಟಲಿನ ಮೇಲೆ ಸಣ್ಣ ಮಿದುಳು ಮತ್ತು ಹೊಟ್ಟೆಯ ಉದ್ದಕ್ಕೂ ನರಹಗ್ಗ, ಪ್ರತಿ ಖಂಡದಲ್ಲೂ ನರಗಳ ಗಂಟು.","sw.d31":"ತಲೆಯಲ್ಲಿ ಮಿದುಳು ಮತ್ತು ಹೊಟ್ಟೆಯ ಉದ್ದಕ್ಕೂ ನರಹಗ್ಗ. ಪ್ರತಿ ಕಣ್ಣಿನಲ್ಲಿ ಸುಮಾರು 2000 ಸಣ್ಣ ಘಟಕಗಳಿವೆ.","sw.d32":"ತಲೆಬುರುಡೆಯೊಳಗೆ ಮಿದುಳು ಮತ್ತು ಬೆನ್ನಿನ ಉದ್ದಕ್ಕೂ ಮೆದುಳುಬಳ್ಳಿ, ನಮ್ಮಂತೆಯೇ.","sw.d40":"ಪ್ರತಿ ಎರೆಹುಳುವಿನಲ್ಲಿ ಗಂಡು ಮತ್ತು ಹೆಣ್ಣು ಭಾಗಗಳೆರಡೂ ಇವೆ, ಆದರೂ ಎರಡು ಹುಳುಗಳು ವೀರ್ಯಾಣುಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳುತ್ತವೆ. ಒಂದು ಕೋಶ (ಕೊಕೂನ್) ರೂಪುಗೊಂಡು ಮರಿ ಹುಳುಗಳು ಹೊರಬರುತ್ತವೆ.","sw.d41":"ಗಂಡು ಮತ್ತು ಹೆಣ್ಣು ಬೇರೆ ಬೇರೆ. ಮೊಟ್ಟೆಗಳನ್ನು ಒಂದು ಕವಚದಲ್ಲಿ (ಊಥೀಕಾ) ಇಡುತ್ತವೆ; ಮರಿ ನಿಂಫ್‌ಗಳು ಚರ್ಮ ಕಳಚುತ್ತಾ ಬೆಳೆಯುತ್ತವೆ.","sw.d42":"ಗಂಡು ಮತ್ತು ಹೆಣ್ಣು ಬೇರೆ ಬೇರೆ. ಮೊಟ್ಟೆಗಳು ದೇಹದ ಹೊರಗೆ, ನೀರಿನಲ್ಲಿ ಫಲೀಕರಣಗೊಳ್ಳುತ್ತವೆ: ಮೊಟ್ಟೆ → ಗೊದಮೊಟ್ಟೆ → ಕಪ್ಪೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಅಂಗವ್ಯೂಹವನ್ನು ಬದಲಿಸಿ, ಪ್ರಾಣಿಯ ಮೇಲೆ ಬೇರೆ ಬೇರೆ ಹೆಸರಿನ ಭಾಗಗಳು ಕಾಣುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪ್ರಾಣಿ ಬಾಹ್ಯರೂಪ ಮತ್ತು ಅಂಗರಚನೆ: ಎರೆಹುಳು, ಜಿರಳೆ, ಕಪ್ಪೆ",
  "short":"ದೇಹ → ಅಂಗ ವ್ಯೂಹಗಳು",
  "fsub":"ಪಠ್ಯಪುಸ್ತಕದ ಮೂರು ಪ್ರಾಣಿಗಳು, ಒಂದು ಬಾರಿಗೆ ಒಂದು ವ್ಯೂಹ: ಬಾಹ್ಯ ಲಕ್ಷಣಗಳು, ಜೀರ್ಣಕ್ರಿಯೆ, ಪರಿಚಲನೆ · ಉಸಿರಾಟ · ವಿಸರ್ಜನೆ, ನರಗಳು, ಸಂತಾನೋತ್ಪತ್ತಿ",
  "idea":"ಬಾಹ್ಯರೂಪ ಶಾಸ್ತ್ರ ಹೊರಗಿನ ರೂಪವನ್ನು, ಅಂಗರಚನಾ ಶಾಸ್ತ್ರ ಒಳಗಿನ ಅಂಗಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತವೆ. ಎರೆಹುಳು (ಅನೆಲಿಡ್), ಜಿರಳೆ (ಕೀಟ), ಕಪ್ಪೆ (ಉಭಯವಾಸಿ) — ತಿನ್ನುವುದು, ರಕ್ತ ಹರಿಸುವುದು, ಉಸಿರಾಡುವುದು, ತ್ಯಾಜ್ಯ ತೆಗೆಯುವುದು, ಗ್ರಹಿಸುವುದು, ಸಂತಾನೋತ್ಪತ್ತಿ — ಇದೇ ಕೆಲಸಗಳನ್ನು ಬೇರೆ ಬೇರೆ ಅಂಗ ವ್ಯೂಹಗಳು ಹೇಗೆ ಮಾಡುತ್ತವೆ ಎಂದು ತೋರಿಸುತ್ತವೆ. ಇವು ರೇಖಾಚಿತ್ರಗಳು: ಛೇದನ ಬೇಕಿಲ್ಲ.",
  "p.org":"ಪ್ರಾಣಿ","p.sys":"ಅಂಗ ವ್ಯೂಹ","p.L":"ದೇಹದ ಉದ್ದ",
  "ex.farm":"🌾 ಹೊಲದ ಮಣ್ಣಿನಲ್ಲಿ ಎರೆಹುಳು","ex.kitchen":"🍽 ಅಡುಗೆಮನೆಯಲ್ಲಿ ಜಿರಳೆ","ex.pond":"🪷 ಕೊಳದ ಬಳಿ ಕಪ್ಪೆ","ex.chart":"📋 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಚಾರ್ಟ್","ex.museum":"🏛 ವಸ್ತುಸಂಗ್ರಹಾಲಯದ ಮಾದರಿ","ex.fair":"🏆 ವಿಜ್ಞಾನ ಮೇಳದ ಮಾದರಿ",
  "o.0":"ಎರೆಹುಳು (ಫೆರಿಟಿಮಾ)","o.1":"ಜಿರಳೆ (ಪೆರಿಪ್ಲಾನೆಟಾ)","o.2":"ಕಪ್ಪೆ (ರಾನಾ ಟೈಗ್ರಿನಾ)",
  "sy.0":"ಬಾಹ್ಯ ಲಕ್ಷಣಗಳು","sy.1":"ಜೀರ್ಣಾಂಗ ವ್ಯೂಹ","sy.2":"ಪರಿಚಲನೆ, ಉಸಿರಾಟ, ವಿಸರ್ಜನೆ","sy.3":"ನರವ್ಯೂಹ ಮತ್ತು ಜ್ಞಾನೇಂದ್ರಿಯಗಳು","sy.4":"ಸಂತಾನೋತ್ಪತ್ತಿ ವ್ಯೂಹ",
  "k.0":"100–120 ಉಂಗುರದಂತಹ ಖಂಡಗಳು","k.1":"ತಲೆ + ಎದೆ (3) + ಹೊಟ್ಟೆ (10)","k.2":"ತಲೆ + ಮುಂಡ; ಕತ್ತು, ಬಾಲ ಇಲ್ಲ",
  "v.org":"ಪ್ರಾಣಿ","v.sys":"ತೋರಿಸಿದ ವ್ಯೂಹ","v.plan":"ದೇಹದ ಯೋಜನೆ",
  "c.set.farm":"ಹೊಲದ ಮಣ್ಣು","c.set.kitchen":"ರಾತ್ರಿ ಅಡುಗೆಮನೆ","c.set.pond":"ಮಳೆಗಾಲದ ಕೊಳ","c.set.chart":"ಶಾಲಾ ಚಾರ್ಟ್","c.set.museum":"ವಸ್ತುಸಂಗ್ರಹಾಲಯದ ಮಾದರಿ","c.set.fair":"ವಿಜ್ಞಾನ ಮೇಳ",
  "c.sch":"ರೇಖಾಚಿತ್ರ, ಅಳತೆಗೆ ತಕ್ಕಂತಿಲ್ಲ","c.nts":"ಮುಂದಿನ ಖಂಡಗಳನ್ನು ದೊಡ್ಡದಾಗಿ ಬರೆದಿದೆ",
  "ew.pro":"ಪೂರ್ವಮುಖ ಹಾಲೆ, ಬಾಯಿ","ew.cli":"ಕ್ಲೈಟೆಲಮ್ (14–16)","ew.set":"ಸೀಟೆಗಳು","ew.anus":"ಗುದ","ew.ph":"ಗಂಟಲು","ew.giz":"ಅರೆಯುವ ಚೀಲ (8–9)","ew.st":"ಜಠರ (9–14)","ew.int":"ಕರುಳು, ಟಿಫ್ಲೋಸೋಲ್",
  "ew.dv":"ಬೆನ್ನಿನ ರಕ್ತನಾಳ","ew.hrt":"ಹೃದಯಗಳು","ew.neph":"ನೆಫ್ರೀಡಿಯಾ: ವಿಸರ್ಜನೆ","ew.skin":"ತೇವದ ಚರ್ಮ: ಅನಿಲ ವಿನಿಮಯ","ew.brain":"ಮಿದುಳು ನರಗಂಟುಗಳು","ew.ring":"ನರ ಉಂಗುರ","ew.vnc":"ಉದರದ ನರಹುರಿ",
  "ew.spt":"ವೀರ್ಯಗ್ರಾಹಕಗಳು (6–9)","ew.tes":"ವೃಷಣಗಳು (10–11)","ew.ov":"ಅಂಡಾಶಯಗಳು (12–13)","ew.gp":"ಜನನ ರಂಧ್ರಗಳು (14, 18)",
  "cr.ant":"ಸ್ಪರ್ಶಾಂಗಗಳು","cr.eye":"ಸಂಯುಕ್ತ ಕಣ್ಣು","cr.leg":"3 ಜೊತೆ ಕಾಲುಗಳು","cr.wing":"2 ಜೊತೆ ರೆಕ್ಕೆಗಳು","cr.cerci":"ಗುದ ಸರ್ಸೈ","cr.crop":"ಆಹಾರ ಚೀಲ","cr.giz":"ಅರೆಯುವ ಚೀಲ","cr.hc":"ಯಕೃತ್ ಅಂಧನಾಳಗಳು","cr.mt":"ಮಾಲ್ಪಿಜಿಯನ್ ನಳಿಕೆಗಳು","cr.rec":"ಗುದನಾಳ",
  "cr.hrt":"ಹೃದಯ: 13 ಕೋಣೆಗಳು","cr.hae":"ಹೀಮೋಲಿಂಫ್ (ತೆರೆದ)","cr.spi":"ಉಸಿರು ರಂಧ್ರಗಳು: 10 ಜೊತೆ","cr.tra":"ಶ್ವಾಸನಾಳಗಳು","cr.brain":"ಮಿದುಳು","cr.vnc":"ಉದರದ ನರಹುರಿ","cr.omm":"ಒಮ್ಯಾಟಿಡಿಯಾ","cr.tes":"ವೃಷಣಗಳು (ಗಂಡು)","cr.ov":"ಅಂಡಾಶಯಗಳು (ಹೆಣ್ಣು)","cr.oot":"ಮೊಟ್ಟೆ ಚೀಲ",
  "fr.eye":"ಕಣ್ಣು, ನಿಮೇಷಕ ಪೊರೆ","fr.tym":"ಕಿವಿತಮಟೆ","fr.web":"ಜಾಲಪಾದದ ಹಿಂಗಾಲು","fr.skin":"ತೇವದ ಚರ್ಮ","fr.tng":"ಎರಡು ಹಾಲೆಯ ನಾಲಿಗೆ","fr.st":"ಜಠರ","fr.liv":"ಯಕೃತ್ತು","fr.int":"ಕರುಳು","fr.clo":"ಅವಸ್ಕರ",
  "fr.hrt":"ಹೃದಯ: 3 ಕೋಣೆಗಳು","fr.lung":"ಶ್ವಾಸಕೋಶಗಳು","fr.kid":"ಮೂತ್ರಪಿಂಡಗಳು","fr.brain":"ಮಿದುಳು","fr.cn":"10 ಜೊತೆ ಕಪಾಲ ನರಗಳು","fr.sc":"ಮಿದುಳುಬಳ್ಳಿ","fr.tes":"ಮೂತ್ರಪಿಂಡದ ಮೇಲೆ ವೃಷಣ","fr.spawn":"ನೀರಿನಲ್ಲಿ ಮೊಟ್ಟೆಗಳು",
  "t1.0":"ಈ ಎರೆಹುಳು {L} cm ಉದ್ದ, ಸುಮಾರು 110 ಖಂಡಗಳಿವೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ ಖಂಡ ಸುಮಾರು {s} ಮಿ.ಮೀ.",
  "t1.1":"ಈ ಜಿರಳೆ {L} cm ಉದ್ದ (ಪುಸ್ತಕದಲ್ಲಿ 3.4–5.3 cm): ತಲೆ, 3 ಖಂಡಗಳ ಎದೆ, 10 ಖಂಡಗಳ ಹೊಟ್ಟೆ — ಎಲ್ಲವೂ ಕೈಟಿನ್ ಹೊರಕವಚದಲ್ಲಿ.",
  "t1.2":"ಈ ಕಪ್ಪೆ {L} cm ಉದ್ದ: ಅದರ ದೇಹದಲ್ಲಿ ತಲೆ ಮತ್ತು ಮುಂಡ ಮಾತ್ರ; ಕತ್ತು, ಬಾಲ ಇಲ್ಲ.",
  "d.0.0":"ಎರೆಹುಳು: 100–120 ಖಂಡಗಳ (ಮೆಟಾಮಿಯರ್) ಉದ್ದ, ಉರುಳೆಯಾಕಾರದ ದೇಹ. ಪೂರ್ವಮುಖ ಹಾಲೆ ಬಾಯಿಯನ್ನು ಮುಚ್ಚುತ್ತದೆ; ಕ್ಲೈಟೆಲಮ್ (ಖಂಡ 14–16) ಕೋಶವನ್ನು (ಕೊಕೂನ್) ಮಾಡುತ್ತದೆ; ಪ್ರತಿ ಖಂಡದ S-ಆಕಾರದ ಸೀಟೆಗಳು ತೆವಳಲು ನೆರವಾಗುತ್ತವೆ.",
  "d.0.1":"ಆಹಾರದ ದಾರಿ: ಬಾಯಿ → ಗಂಟಲು → ಅನ್ನನಾಳ (5–7) → ಸ್ನಾಯುಯುಕ್ತ ಅರೆಯುವ ಚೀಲ (8–9) ಮಣ್ಣು, ಎಲೆ ಅರೆಯುತ್ತದೆ → ಜಠರ (9–14) → 15 ರಿಂದ ಕರುಳು; ಟಿಫ್ಲೋಸೋಲ್ ಮಡಿಕೆ ಹೀರಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "d.0.2":"ನಾಳಗಳು ಮತ್ತು ಹೃದಯಗಳಿರುವ ಮುಚ್ಚಿದ ರಕ್ತ ಪರಿಚಲನೆ. ಶ್ವಾಸಕೋಶ ಇಲ್ಲ: ಅನಿಲಗಳು ತೇವದ ಚರ್ಮದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತವೆ. ನೆಫ್ರೀಡಿಯಾಗಳು (ಪಟಲೀಯ, ಚರ್ಮೀಯ, ಗಂಟಲಿನ) ತ್ಯಾಜ್ಯ ತೆಗೆದು ನೀರಿನ ಸಮತೋಲನ ಕಾಯುತ್ತವೆ.",
  "d.0.3":"ಮಿದುಳು ನರಗಂಟುಗಳು ಗಂಟಲಿನ ಮೇಲಿವೆ, ನರ ಉಂಗುರ ಅದನ್ನು ಸುತ್ತುತ್ತದೆ, ಉದರದ ನರಹುರಿಯಲ್ಲಿ ಪ್ರತಿ ಖಂಡಕ್ಕೆ ಒಂದು ನರಗಂಟು ಇದೆ. ಚರ್ಮದ ಗ್ರಾಹಕಗಳು ಬೆಳಕು ಮತ್ತು ಸ್ಪರ್ಶ ಗ್ರಹಿಸುತ್ತವೆ.",
  "d.0.4":"ದ್ವಿಲಿಂಗಿ: ವೃಷಣಗಳು ಖಂಡ 10–11 ರಲ್ಲಿ, ಅಂಡಾಶಯಗಳು 12–13 ರಲ್ಲಿ, ನಾಲ್ಕು ಜೊತೆ ವೀರ್ಯಗ್ರಾಹಕಗಳು 6–9 ರಲ್ಲಿ. ಎರಡು ಹುಳುಗಳು ವೀರ್ಯಾಣು ವಿನಿಮಯ ಮಾಡುತ್ತವೆ; ಕ್ಲೈಟೆಲಮ್ ಕೋಶ ಮಾಡುತ್ತದೆ, ಮರಿ ಹುಳುಗಳು ಹೊರಬರುತ್ತವೆ (ನೇರ ಬೆಳವಣಿಗೆ).",
  "d.1.0":"ಜಿರಳೆ: ತಲೆಯಲ್ಲಿ ದಾರದಂತಹ ಸ್ಪರ್ಶಾಂಗಗಳು, ಸಂಯುಕ್ತ ಕಣ್ಣುಗಳು; ಎದೆಯ 3 ಖಂಡಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ ಒಂದು ಜೊತೆ ಕಾಲು; ರೆಕ್ಕೆಗಳು: ಮುಂದೆ ಚರ್ಮದಂತಹ ಟೆಗ್ಮಿನಾ, ಹಾರಲು ತೆಳು ಹಿಂರೆಕ್ಕೆಗಳು; ಹೊಟ್ಟೆಯ 10 ಖಂಡಗಳು ಗುದ ಸರ್ಸೈಯಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತವೆ.",
  "d.1.1":"ಆಹಾರದ ದಾರಿ: ಬಾಯಿ → ಅನ್ನನಾಳ → ಆಹಾರ ಚೀಲ (ಸಂಗ್ರಹ) → ಅರೆಯುವ ಚೀಲ (ಕೈಟಿನ್ ಹಲ್ಲುಗಳು ಅರೆಯುತ್ತವೆ) → 6–8 ಯಕೃತ್ ಅಂಧನಾಳಗಳು ರಸ ಸೇರಿಸುತ್ತವೆ → ಮಧ್ಯಕರುಳು → ಮಾಲ್ಪಿಜಿಯನ್ ನಳಿಕೆಗಳು ಸೇರುತ್ತವೆ → ಹಿಂಗರುಳು, ಗುದನಾಳ → ಗುದ.",
  "d.1.2":"ತೆರೆದ ಪರಿಚಲನೆ: ಬೆನ್ನಿನ ಮೇಲಿನ 13 ಕೋಣೆಗಳ ನಳಿಕೆಯಂತಹ ಹೃದಯ ಬಣ್ಣರಹಿತ ಹೀಮೋಲಿಂಫ್ ಅನ್ನು ದೇಹಕುಹರಕ್ಕೆ ಪಂಪ್ ಮಾಡುತ್ತದೆ. ಗಾಳಿ 10 ಜೊತೆ ಉಸಿರು ರಂಧ್ರಗಳ ಮೂಲಕ ಶ್ವಾಸನಾಳಗಳಿಗೆ ಹೋಗುತ್ತದೆ. ಮಾಲ್ಪಿಜಿಯನ್ ನಳಿಕೆಗಳು ಯೂರಿಕ್ ಆಮ್ಲ ತೆಗೆಯುತ್ತವೆ.",
  "d.1.3":"ಮಿದುಳು (ಅನ್ನನಾಳದ ಮೇಲಿನ ನರಗಂಟು) ಉದರದ ನರಹುರಿಗೆ ಸೇರುತ್ತದೆ; ಅದರಲ್ಲಿ ಎದೆಯಲ್ಲಿ 3, ಹೊಟ್ಟೆಯಲ್ಲಿ 6 ನರಗಂಟುಗಳು. ಪ್ರತಿ ಸಂಯುಕ್ತ ಕಣ್ಣಿನಲ್ಲಿ ಸುಮಾರು 2000 ಒಮ್ಯಾಟಿಡಿಯಾ: ಮೊಸಾಯಿಕ್ ದೃಷ್ಟಿ.",
  "d.1.4":"ಗಂಡು, ಹೆಣ್ಣು ಬೇರೆ. ಗಂಡು: ಹೊಟ್ಟೆಯ ಖಂಡ 4–6 ರಲ್ಲಿ ವೃಷಣಗಳು. ಹೆಣ್ಣು: ಖಂಡ 2–6 ರಲ್ಲಿ ಅಂಡಾಶಯಗಳು, ಒಂದು ವೀರ್ಯಗ್ರಾಹಕ. ಮೊಟ್ಟೆಗಳನ್ನು ಮೊಟ್ಟೆ ಚೀಲದಲ್ಲಿ ಇಡುತ್ತದೆ (14–16 ಮೊಟ್ಟೆ); ಮರಿಗಳು ಪೊರೆ ಕಳಚಿ ಪ್ರೌಢವಾಗುತ್ತವೆ.",
  "d.2.0":"ಕಪ್ಪೆ: ನಿಮೇಷಕ ಪೊರೆಯಿರುವ ಉಬ್ಬಿದ ಕಣ್ಣುಗಳು, ಪ್ರತಿ ಕಣ್ಣಿನ ಹಿಂದೆ ಕಿವಿತಮಟೆ, ಈಜಲು ಜಾಲಪಾದದ ಹಿಂಗಾಲುಗಳು. ತೇವದ ಚರ್ಮ ನೀರು ಹೀರುತ್ತದೆ — ಕಪ್ಪೆ ನೀರು ಕುಡಿಯುವುದಿಲ್ಲ. ಶೀತರಕ್ತ ಪ್ರಾಣಿ: ಬೇಸಿಗೆಯಲ್ಲಿ ಗ್ರೀಷ್ಮನಿದ್ರೆ, ಚಳಿಗಾಲದಲ್ಲಿ ಶೀತನಿದ್ರೆ.",
  "d.2.1":"ಆಹಾರದ ದಾರಿ: ಅಂಟಾದ ಎರಡು ಹಾಲೆಯ ನಾಲಿಗೆ ಕೀಟ ಹಿಡಿಯುತ್ತದೆ → ಬಾಯಿಕುಹರ → ಅನ್ನನಾಳ → ಜಠರ → ಕರುಳು → ಗುದನಾಳ → ಅವಸ್ಕರ. ಯಕೃತ್ತಿನ ಪಿತ್ತರಸ ಪಿತ್ತಕೋಶದಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.",
  "d.2.2":"3 ಕೋಣೆಗಳ (2 ಹೃತ್ಕರ್ಣ, 1 ಹೃತ್ಕುಕ್ಷಿ) ಹೃದಯದೊಂದಿಗೆ ಮುಚ್ಚಿದ ಪರಿಚಲನೆ; ಕೆಂಪು ರಕ್ತಕಣಗಳಲ್ಲಿ ಕೋಶಕೇಂದ್ರ ಇದೆ. ನೀರಿನಲ್ಲಿ ಚರ್ಮದ ಮೂಲಕ ಉಸಿರಾಟ; ನೆಲದ ಮೇಲೆ ಶ್ವಾಸಕೋಶ, ಬಾಯಿಯ ಒಳಪದರ, ಚರ್ಮದ ಮೂಲಕ. ಮೂತ್ರಪಿಂಡಗಳು ಯೂರಿಯಾ ವಿಸರ್ಜಿಸುತ್ತವೆ.",
  "d.2.3":"ಕಪಾಲದೊಳಗೆ ಮಿದುಳು (ಮುಂ, ಮಧ್ಯ, ಹಿಂ ಮಿದುಳು), ಮಿದುಳುಬಳ್ಳಿ, 10 ಜೊತೆ ಕಪಾಲ ನರಗಳು. ಜ್ಞಾನೇಂದ್ರಿಯಗಳು: ಕಣ್ಣು, ಒಳಕಿವಿಯೊಂದಿಗೆ ಕಿವಿತಮಟೆ, ರುಚಿ ಮೊಗ್ಗುಗಳು, ಮೂಗು, ಸ್ಪರ್ಶ ಉಬ್ಬುಗಳು.",
  "d.2.4":"ಗಂಡು, ಹೆಣ್ಣು ಬೇರೆ. ಹಳದಿ ವೃಷಣಗಳು ಮೂತ್ರಪಿಂಡಗಳ ಮೇಲಿವೆ; ಅಂಡಾಶಯಗಳು ಮೂತ್ರಪಿಂಡಗಳ ಬಳಿ ಇವೆ. ಅಂಡಾಣು, ವೀರ್ಯಾಣುಗಳು ಅವಸ್ಕರದ ಮೂಲಕ ಹೊರಬರುತ್ತವೆ; ಫಲೀಕರಣ ದೇಹದ ಹೊರಗೆ, ನೀರಿನಲ್ಲಿ; ಮೊಟ್ಟೆಗಳು ಗೊದಮೊಟ್ಟೆಗಳಾಗಿ ನಂತರ ಕಪ್ಪೆಗಳಾಗುತ್ತವೆ (ರೂಪಾಂತರ).",
  "t3.farm":"ಹೊಲದ ಮಣ್ಣಿನಲ್ಲಿ ಎರೆಹುಳು ಮಣ್ಣು ತಿಂದು ಹಿಕ್ಕೆ (ಎರೆಗೊಬ್ಬರ) ಬಿಡುತ್ತದೆ. ಅದು ಚಲಿಸುವುದನ್ನು ನೋಡಿ, ನಂತರ ಮೆಲ್ಲಗೆ ಮರಳಿ ಬಿಡಿ.",
  "t3.kitchen":"ಜಿರಳೆಗಳು ರಾತ್ರಿ ಬೆಚ್ಚಗಿನ, ತೇವದ ಅಡುಗೆಮನೆಗಳಲ್ಲಿ ಹೊರಬಂದು ಆಹಾರದ ಮೇಲೆ ರೋಗಾಣು ತರಬಹುದು: ಆಹಾರ ಮುಚ್ಚಿಡಿ. ಭಾಗಗಳನ್ನು ಚಾರ್ಟ್‌ನಿಂದ ಕಲಿಯಿರಿ, ಒಂದನ್ನು ಹಿಡಿದು ಅಲ್ಲ.",
  "t3.pond":"ಮಳೆಗಾಲದಲ್ಲಿ ಕಪ್ಪೆಗಳು ಸಂತಾನೋತ್ಪತ್ತಿಗೆ ಕೊಳಗಳ ಬಳಿ ಸೇರುತ್ತವೆ. ದಡದಿಂದ ನೋಡಿ: ಗಂಡು ಕಪ್ಪೆಯ ಧ್ವನಿಚೀಲಗಳು ವಟಗುಟ್ಟುವ ಶಬ್ದ ಮಾಡುತ್ತವೆ.",
  "t3.chart":"ಅಂಗರಚನೆಯನ್ನು ಚಾರ್ಟ್, ಮಾದರಿ, ವಿಡಿಯೋಗಳಿಂದ ಕಲಿಯಬಹುದು — ಛೇದನ ಬೇಕಿಲ್ಲ. ಚಾರ್ಟ್‌ನಲ್ಲಿ ಆಹಾರದ ದಾರಿ ತೋರಿಸಲು ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಯನ್ನು ಕೇಳಿ.",
  "t3.museum":"ವಸ್ತುಸಂಗ್ರಹಾಲಯದ ಮಾದರಿ ತೆರೆದರೆ ಒಳಭಾಗ ಕಾಣುತ್ತದೆ. ಗಮನಿಸಿ: ಜಿರಳೆಯ ನರಹುರಿ ಹೊಟ್ಟೆಯ ಕಡೆ; ನಮ್ಮದು ಬೆನ್ನಿನ ಕಡೆ.",
  "t3.fair":"ವಿಜ್ಞಾನ ಮೇಳದ ಮಾದರಿ ಕಪ್ಪೆಯ 3 ಕೋಣೆಗಳ ಹೃದಯ ತೋರಿಸುತ್ತದೆ: ಒಂದೇ ಹೃತ್ಕುಕ್ಷಿಗೆ ಎರಡೂ ಬಗೆಯ ರಕ್ತ ಬರುವುದರಿಂದ ಸ್ವಲ್ಪ ಬೆರೆಯುತ್ತದೆ.",
  "t4.0":"ಹೊರರೂಪ ಹೋಲಿಸಿ: ಉಂಗುರದ ಖಂಡಗಳು ಮತ್ತು ಸೀಟೆಗಳು (ಎರೆಹುಳು), ಕೀಲುಗಳಿರುವ ಕೈಟಿನ್ ಕವಚ (ಜಿರಳೆ), ತೇವದ ಜಾರುವ ಚರ್ಮ (ಕಪ್ಪೆ). ಕೇಳಿ: ಒಣ ಮರುಭೂಮಿಯಲ್ಲಿ ಯಾವುದು ಬದುಕಬಲ್ಲದು?",
  "t4.1":"ಮೂರಕ್ಕೂ ಪೂರ್ಣ ಆಹಾರನಾಳ ಇದೆ. ಎರೆಹುಳು ಮತ್ತು ಜಿರಳೆ ಆಹಾರವನ್ನು ಅರೆಯುವ ಚೀಲದಲ್ಲಿ ಅರೆಯುತ್ತವೆ; ಕಪ್ಪೆ ಬೇಟೆಯನ್ನು ಪೂರ್ತಿ ನುಂಗುತ್ತದೆ.",
  "t4.2":"ರಕ್ತ: ಮುಚ್ಚಿದ (ಎರೆಹುಳು), ತೆರೆದ (ಜಿರಳೆ), 3 ಕೋಣೆ ಹೃದಯದೊಂದಿಗೆ ಮುಚ್ಚಿದ (ಕಪ್ಪೆ). ಉಸಿರಾಟ: ಚರ್ಮ / ಶ್ವಾಸನಾಳಗಳು / ಶ್ವಾಸಕೋಶ, ಚರ್ಮ. ವಿಸರ್ಜನೆ: ನೆಫ್ರೀಡಿಯಾ / ಮಾಲ್ಪಿಜಿಯನ್ ನಳಿಕೆಗಳು / ಮೂತ್ರಪಿಂಡಗಳು.",
  "t4.3":"ಮುಖ್ಯ ನರಹುರಿ ಎರೆಹುಳು, ಜಿರಳೆಗಳಲ್ಲಿ ಹೊಟ್ಟೆಯ ಕಡೆ (ಉದರ), ಕಪ್ಪೆಯಲ್ಲಿ ಬೆನ್ನಿನ ಕಡೆ (ಮಿದುಳುಬಳ್ಳಿ): ಅಕಶೇರುಕ ಮತ್ತು ಕಶೇರುಕಗಳ ನಡುವಿನ ಮುಖ್ಯ ವ್ಯತ್ಯಾಸ.",
  "t4.4":"ಎರೆಹುಳು: ದ್ವಿಲಿಂಗಿ, ಆದರೂ ವೀರ್ಯಾಣು ವಿನಿಮಯ. ಜಿರಳೆ: ಗಂಡು, ಹೆಣ್ಣು ಬೇರೆ, ಮೊಟ್ಟೆ ಚೀಲದಲ್ಲಿ ಮೊಟ್ಟೆ, ಮರಿಗಳು ನಿಂಫ್‌ಗಳು. ಕಪ್ಪೆ: ಗಂಡು, ಹೆಣ್ಣು ಬೇರೆ, ನೀರಿನಲ್ಲಿ ಫಲೀಕರಣ, ಗೊದಮೊಟ್ಟೆ → ಕಪ್ಪೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {o}, {L} cm ಉದ್ದ, {sy}. ಗುರುತಿಸಿದ ಭಾಗಗಳನ್ನು ಹೆಸರಿಸಿ, ಈ ವ್ಯೂಹ ಏನು ಮಾಡುತ್ತದೆ ಎಂದು ಹೇಳಿ.",
  "s1a":"ಗುರುತಿಸಿದ ಭಾಗಗಳು: {parts}","a1":"{parts}",
  "q2":"ಎರೆಹುಳುವಿನ ಚಾರ್ಟ್‌ನಲ್ಲಿ ಸೂಚಕ ಖಂಡ {s} ರಲ್ಲಿದೆ. ಆ ಖಂಡದಲ್ಲಿ ಏನಿದೆ?",
  "s2a":"ನಕ್ಷೆ: 1–4 ಗಂಟಲು · 5–7 ಅನ್ನನಾಳ · 8–9 ಅರೆಯುವ ಚೀಲ · 9–14 ಜಠರ · 14–16 ಕ್ಲೈಟೆಲಮ್ · 15 ರಿಂದ ಕರುಳು",
  "s2b":"ಖಂಡ {s} → {x}",
  "sg.6":"ವೀರ್ಯಗ್ರಾಹಕಗಳು (6–9 ಖಂಡಗಳಲ್ಲಿ 4 ಜೊತೆ)","sg.8":"ಅರೆಯುವ ಚೀಲ (ಖಂಡ 8–9)","sg.10":"ವೃಷಣಗಳು (ಖಂಡ 10–11)","sg.12":"ಅಂಡಾಶಯಗಳು (12–13 ಖಂಡಗಳ ಪಟಲದ ಮೇಲೆ)","sg.15":"ಕ್ಲೈಟೆಲಮ್ (14–16); ಕರುಳು ಇಲ್ಲಿಂದ ಆರಂಭ","sg.18":"ಗಂಡು ಜನನ ರಂಧ್ರಗಳ ಜೊತೆ",
  "q3":"ಶಾಲಾ ಚಾರ್ಟ್‌ನಲ್ಲಿ {n} ಜಿರಳೆಗಳಿವೆ. ಅವುಗಳಿಗೆ ಒಟ್ಟು ಎಷ್ಟು ಕಾಲುಗಳು, ರೆಕ್ಕೆಗಳು, ಉಸಿರು ರಂಧ್ರಗಳು?",
  "s3a":"ಒಂದು ಜಿರಳೆ: 3 ಜೊತೆ ಕಾಲು = 6, 2 ಜೊತೆ ರೆಕ್ಕೆ = 4, 10 ಜೊತೆ ಉಸಿರು ರಂಧ್ರ = 20",
  "s3b":"{n} × 6 = {l}; {n} × 4 = {w}; {n} × 20 = {sp}",
  "a3":"{l} ಕಾಲುಗಳು, {w} ರೆಕ್ಕೆಗಳು, {sp} ಉಸಿರು ರಂಧ್ರಗಳು",
  "q4":"ಮೂರು ಪ್ರಾಣಿಗಳಲ್ಲಿ ಯಾವುದಕ್ಕೆ {pt} ಇದೆ, ಅದು ಏನು ಮಾಡುತ್ತದೆ?",
  "s4a":"{pt} → {an}","a4":"{an}: {fn}",
  "pt.typh":"ಟಿಫ್ಲೋಸೋಲ್","pt.hc":"ಯಕೃತ್ ಅಂಧನಾಳಗಳು","pt.mt":"ಮಾಲ್ಪಿಜಿಯನ್ ನಳಿಕೆಗಳು","pt.nict":"ನಿಮೇಷಕ ಪೊರೆ","pt.oot":"ಮೊಟ್ಟೆ ಚೀಲ","pt.set":"ಸೀಟೆಗಳು",
  "pa.typh":"ಹೀರಿಕೆಯ ವಿಸ್ತೀರ್ಣ ಹೆಚ್ಚಿಸುವ ಕರುಳಿನ ಮಡಿಕೆ","pa.hc":"ಮಧ್ಯಕರುಳಿನ ಆರಂಭದಲ್ಲಿ ಜೀರ್ಣರಸ ಸ್ರವಿಸುವ ಬೆರಳಿನಂತಹ ನಳಿಕೆಗಳು","pa.mt":"ಹೀಮೋಲಿಂಫ್‌ನಿಂದ ಸಾರಜನಕ ತ್ಯಾಜ್ಯ (ಯೂರಿಕ್ ಆಮ್ಲ) ತೆಗೆಯುವ ತೆಳು ನಳಿಕೆಗಳು",
  "pa.nict":"ನೀರಿನಡಿ ಕಣ್ಣನ್ನು ಕಾಪಾಡುವ ಪಾರದರ್ಶಕ ಮೂರನೇ ರೆಪ್ಪೆ","pa.oot":"14–16 ಫಲಿತ ಮೊಟ್ಟೆಗಳನ್ನು ಇಡುವ ಗಟ್ಟಿ ಕವಚ","pa.set":"ತೆವಳುವಾಗ ಮಣ್ಣನ್ನು ಹಿಡಿಯುವ ಸಣ್ಣ S-ಆಕಾರದ ಬಿರುಗೂದಲು",
  "q5":"ಚಳಿಗಾಲದಲ್ಲಿ ಒಂದು ಕಪ್ಪೆ {w} ವಾರ ಕೆಸರಿನಲ್ಲಿ ಹೂತುಕೊಂಡಿರುತ್ತದೆ (ಶೀತನಿದ್ರೆ). ಅದಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಹೇಗೆ ಸಿಗುತ್ತದೆ?",
  "s5a":"ಶ್ವಾಸಕೋಶಗಳಿಗೆ ಗಾಳಿ ಬೇಕು; ಆದ್ದರಿಂದ ಕೆಸರು ಅಥವಾ ನೀರಿನಡಿ ಅವು ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "s5b":"ತೇವದ ಚರ್ಮದಲ್ಲಿ ಹೆಚ್ಚು ರಕ್ತನಾಳಗಳಿದ್ದು ಅನಿಲ ವಿನಿಮಯ ಮಾಡುತ್ತದೆ: ಚರ್ಮ ಉಸಿರಾಟ.",
  "a5":"ತನ್ನ ತೇವದ ಚರ್ಮದ ಮೂಲಕ"
 }
},
kw:{
  en:{law:["cockroach","frog","pheretima","periplaneta","rana tigrina","earthworm anatomy","animal morphology","ootheca","malpighian","nephridi","clitellum","typhlosole"],
    ex:{farm:["farm","soil","field"],kitchen:["kitchen","night"],pond:["pond","monsoon"],chart:["chart","lab chart","school lab"],museum:["museum"],fair:["science fair","fair"]},
    param:{L:["length"]},
    am:["ootheca","malpighian","nephridi","clitellum","typhlosole","spiracle","nictitating","hepatic caeca"],
    org:["cockroach","frog","earthworm","pheretima","periplaneta"],
    ew:["earthworm","earth worm","pheretima"],cr:["cockroach","periplaneta","ootheca"],fr:["frog","rana ","tadpole"],
    sx:["external","morpholog","outside","features"],sd:["digest","gut","food path","alimentary"],sc:["circulat","heart","lung","blood","breath","respirat","excret"],sn:["nervous","nerve","brain","sense"],sr:["reproduct","ootheca","eggs","testes","ovar"]},
  es:{law:["cucaracha","rana","pheretima","periplaneta","anatomía de la lombriz","morfología animal","ooteca","malpighi","nefridio","clitelo","tiflosolis"],
    ex:{farm:["tierra de cultivo","cultivo","campo"],kitchen:["cocina","noche"],pond:["estanque","lluvias"],chart:["lámina","laboratorio escolar"],museum:["museo"],fair:["feria de ciencias","feria"]},
    param:{L:["longitud"]},
    am:["ooteca","malpighi","nefridio","clitelo","tiflosolis","espiráculo","nictitante"],
    org:["cucaracha","rana","lombriz"],
    ew:["lombriz","pheretima"],cr:["cucaracha","periplaneta","ooteca"],fr:["rana","renacuajo"],
    sx:["extern","morfolog"],sd:["digest"],sc:["circulat","circulación","corazón","pulmon","respira","excre"],sn:["nervios","cerebro","sentidos"],sr:["reproduct","huevo"]},
  hi:{law:["तिलचट्टा","तिलचट्टे","मेंढक","फेरेटिमा","केंचुए की शारीरिकी","जंतु आकारिकी","अंडकवच","मैलपीगी","वृक्कक","पर्याणिका"],
    ex:{farm:["खेत","मिट्टी"],kitchen:["रसोई"],pond:["तालाब","बरसात"],chart:["चार्ट","प्रयोगशाला"],museum:["संग्रहालय"],fair:["विज्ञान मेल"]},
    param:{L:["लंबाई"]},
    am:["अंडकवच","मैलपीगी","वृक्कक","पर्याणिका","श्वासरंध्र"],
    org:["तिलचट्ट","मेंढक","केंचु"],
    ew:["केंचुआ","केंचुए","फेरेटिमा"],cr:["तिलचट्टा","तिलचट्टे","कॉकरोच"],fr:["मेंढक","टैडपोल"],
    sx:["बाहरी","आकारिकी"],sd:["पाचन","आहार नाल"],sc:["परिसंचरण","हृदय","फेफड़","श्वसन","उत्सर्जन"],sn:["तंत्रिका","मस्तिष्क"],sr:["जनन","अंडे","वृषण"]},
  te:{law:["బొద్దింక","కప్ప","ఫెరిటిమా","జంతు స్వరూపం","అంతర్నిర్మాణం","మాల్ఫీజియన్","వృక్కిక","క్లైటెల్లమ్"],
    ex:{farm:["పొలం","మట్టి"],kitchen:["వంటగది","వంటింట"],pond:["చెరువు","వానాకాల"],chart:["చార్టు","ప్రయోగశాల"],museum:["మ్యూజియం"],fair:["సైన్స్ ఫెయిర్","ఫెయిర్"]},
    param:{L:["పొడవు"]},
    am:["మాల్ఫీజియన్","వృక్కిక","క్లైటెల్లమ్","శ్వాసరంధ్ర"],
    org:["బొద్దింక","కప్ప","వానపాము"],
    ew:["వానపాము"],cr:["బొద్దింక"],fr:["కప్ప"],
    sx:["బాహ్య"],sd:["జీర్ణ"],sc:["ప్రసరణ","గుండె","హృదయ","ఊపిరితిత్తు","శ్వాస","విసర్జన"],sn:["నాడీ","మెదడు"],sr:["ప్రత్యుత్పత్తి","గుడ్ల"]},
  ta:{law:["கரப்பான்","தவளை","ஃபெரிடிமா","புற அமைப்பு","உள்ளமைப்பு","மால்பீஜியன்","நெஃப்ரிடியா","கிளைடெல்லம்"],
    ex:{farm:["வயல்","மண்ணில்"],kitchen:["சமையலறை"],pond:["குளம்","குளத்தில்","மழைக்கால"],chart:["விளக்கப்பட","ஆய்வக"],museum:["அருங்காட்சியக"],fair:["அறிவியல் கண்காட்சி","கண்காட்சி"]},
    param:{L:["நீளம்"]},
    am:["மால்பீஜியன்","நெஃப்ரிடியா","கிளைடெல்லம்","சுவாசத் துளை"],
    org:["கரப்பான்","தவளை","மண்புழு"],
    ew:["மண்புழு"],cr:["கரப்பான்"],fr:["தவளை"],
    sx:["புற அமைப்பு","வெளித்தோற்ற"],sd:["செரிமான"],sc:["சுற்றோட்ட","இதய","நுரையீரல்","சுவாச","கழிவு நீக்க"],sn:["நரம்பு","மூளை"],sr:["இனப்பெருக்க","முட்டை"]},
  kn:{law:["ಜಿರಳೆ","ಕಪ್ಪೆ","ಫೆರಿಟಿಮಾ","ಬಾಹ್ಯರೂಪ","ಮಾಲ್ಪಿಜಿಯನ್","ನೆಫ್ರೀಡಿಯಾ","ಕ್ಲೈಟೆಲಮ್"],
    ex:{farm:["ಹೊಲ","ಮಣ್ಣಿನ"],kitchen:["ಅಡುಗೆಮನೆ"],pond:["ಕೊಳ","ಮಳೆಗಾಲ"],chart:["ಚಾರ್ಟ್","ಪ್ರಯೋಗಾಲಯ"],museum:["ವಸ್ತುಸಂಗ್ರಹಾಲಯ"],fair:["ವಿಜ್ಞಾನ ಮೇಳ","ಮೇಳ"]},
    param:{L:["ಉದ್ದ"]},
    am:["ಮಾಲ್ಪಿಜಿಯನ್","ನೆಫ್ರೀಡಿಯಾ","ಕ್ಲೈಟೆಲಮ್","ಉಸಿರು ರಂಧ್ರ"],
    org:["ಜಿರಳೆ","ಕಪ್ಪೆ","ಎರೆಹುಳು"],
    ew:["ಎರೆಹುಳು"],cr:["ಜಿರಳೆ"],fr:["ಕಪ್ಪೆ"],
    sx:["ಬಾಹ್ಯ"],sd:["ಜೀರ್ಣ"],sc:["ಪರಿಚಲನೆ","ಹೃದಯ","ಶ್ವಾಸಕೋಶ","ಉಸಿರಾಟ","ವಿಸರ್ಜನೆ"],sn:["ನರವ್ಯೂಹ","ಮಿದುಳು"],sr:["ಸಂತಾನೋತ್ಪತ್ತಿ","ಮೊಟ್ಟೆ"]}
}
});
})(window.TB);
