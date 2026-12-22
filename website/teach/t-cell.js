// Cell Structure & Organelles — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,exT}=TB;
const ID='cell', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const UM=/(\d+(?:\.\d+)?)\s*(µm|μm|um\b|micr[oó]met|micron|micras?\b|माइक्रोमीटर|माइक्रॉन|మైక్రోమీటర|మైక్రాన|மைக்ரோமீட்டர|மைக்ரான|ಮೈಕ್ರೋಮೀಟರ|ಮೈಕ್ರಾನ)/i;
const MM=/(\d+(?:\.\d+)?)\s*(mm\b|millimet|mil[ií]metro|मिलीमीटर|मिमी|మి\.?\s?మీ|మిల్లీమీటర|மி\.?\s?மீ|மில்லிமீட்டர|ಮಿ\.?\s?ಮೀ|ಮಿಲಿಮೀಟರ|ಮಿಲ್ಲಿಮೀಟರ)/i;
const CM=/(\d+(?:\.\d+)?)\s*(cm\b|centímetro|सेमी|सेंटीमीटर|సెం\.?\s?మీ|సెంటీమీటర|செ\.?\s?மீ|சென்டிமீட்டர|ಸೆಂ\.?\s?ಮೀ|ಸೆಂಟಿಮೀಟರ)/i;
TB.topic({
id:ID, subj:'bio', ord:27, short:'1 mm = 1000 µm',
hint:[],
route:[{re:'organel|orgánul|prokaryot|eukaryot|procariot|eucariot', kw:'cb', s:10}],   // organelle words (cell wall, vacuole, cytoplasm …) beat Microscope's onion/cheek/blood examples
formula:'N = s × 1000 ÷ L',
params:{ L:{l:'p.L',u:'µm',min:1,max:400,step:0.5}, s:{l:'p.s',u:'mm',min:0.1,max:10,step:0.1} },
examples:[
  {id:'onion',set:{L:250,s:2}},
  {id:'cheek',set:{L:60,s:0.6}},
  {id:'bact',set:{L:2,s:0.1}},
  {id:'rbc',set:{L:7.5,s:0.3}},
  {id:'leafcell',set:{L:50,s:1}},
  {id:'trachea',set:{L:20,s:0.5}}
],
calc(p){ const um=p.s*1000; return {um,n:um/p.L,mm:p.L/1000,k:p.L/2}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(p.L)+' µm'],[tx('p.s'),fmt(p.s)+' mm'],[tx('v.N'),fmt(r.n,r.n<10?1:0)],[tx('v.mm'),fmt(r.mm,4)+' mm'],[tx('v.type'),exT(this,ex,'type')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], L=fmt(p.L), n=fmt(r.n,r.n<10?1:0), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['onion','cheek','bact','rbc','leafcell','trachea'].includes(ex.id)?ex.id:'any', v={L,n,s:fmt(p.s),um:fmt(r.um,0)};
  out.push(S('see.'+id,v));
  out.push(S('idea'));
  out.push(id==='any'?'':S('p.'+id));
  out.push(S('row',v)+(r.n<1?' '+S('less'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1.'+ex.id),tx('t2',{s:fmt(p.s),um:fmt(r.um,0),L:fmt(p.L),n:fmt(r.n,r.n<10?1:0)}),tx('t3.'+ex.id),tx('t4',{L:fmt(p.L),mm:fmt(r.mm,4),k:fmt(r.k)}),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, done=t>=999, cx=290, cy=280;
  c.fillStyle=THEME.panel; rr(c,20,40,550,480,18); c.fill();
  const tag=(k,x,y,lx,ly,col)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.lineTo(lx,ly); c.stroke(); c.fillStyle=THEME.ink; c.beginPath(); c.arc(x,y,3,0,7); c.fill(); label(c,tx(k),lx,ly,col||THEME.ink,14); };
  const stream=(n,fx,fy,rx,ry,col)=>{ c.fillStyle=col; for(let i=0;i<n;i++){ const a=(done?0:t*0.6)+i*6.283/n; c.beginPath(); c.arc(fx+Math.cos(a)*rx,fy+Math.sin(a)*ry,3,0,7); c.fill(); } };
  c.save(); c.beginPath(); c.rect(20,40,550,480); c.clip();
  if(id==='onion'){ // brick-shaped plant cells: thick wall, big vacuole, nucleus at the side
    c.strokeStyle='#7cb342'; c.lineWidth=10; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ c.strokeRect(cx+a*230-100,cy+b*150-60,200,120); });
    c.fillStyle='#fff8e1'; c.fillRect(cx-170,cy-90,340,180); c.strokeStyle='#558b2f'; c.lineWidth=12; c.strokeRect(cx-170,cy-90,340,180);
    c.strokeStyle='#ff8a65'; c.lineWidth=2; c.strokeRect(cx-160,cy-80,320,160);
    c.fillStyle='rgba(129,212,250,0.55)'; rr(c,cx-120,cy-62,250,124,40); c.fill();
    stream(14,cx+5,cy,150,74,'#a1887f');
    c.fillStyle='#8e24aa'; c.beginPath(); c.arc(cx-138,cy+40,17,0,7); c.fill(); c.fillStyle='#ce93d8'; c.beginPath(); c.arc(cx-141,cy+36,6,0,7); c.fill();
    tag('c.wall',cx+170,cy-60,cx+190,cy-140,'#7cb342'); tag('c.mem',cx+160,cy+60,cx+150,cy+140); tag('c.vac',cx+20,cy-10,cx-10,cy-140,THEME.vel); tag('c.nuc',cx-138,cy+40,cx-160,cy+140,'#ce93d8'); tag('c.cyto',cx+148,cy,cx+60,cy+180);
  } else if(id==='cheek'){ // flat, irregular animal cells
    const pts=[]; for(let i=0;i<14;i++){ const a=i/14*6.283, rad=150+28*Math.sin(i*2.3)+12*Math.cos(i*5.1); pts.push([cx+Math.cos(a)*rad*1.1,cy+Math.sin(a)*rad*0.8]); }
    c.fillStyle='rgba(255,205,210,0.75)'; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.strokeStyle='#e57373'; c.lineWidth=3; c.stroke();
    stream(10,cx,cy,110,70,'#bcaaa4');
    for(let i=0;i<5;i++){ const a=i*1.3+0.5, x=cx+Math.cos(a)*95, y=cy+Math.sin(a)*60, w=done?0:Math.sin(t*2+i)*0.2; c.save(); c.translate(x,y); c.rotate(a+w); c.fillStyle='#ff8f00'; c.beginPath(); c.ellipse(0,0,15,8,0,0,7); c.fill(); c.strokeStyle='#ffe0b2'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-9,0); for(let k=-9;k<=9;k+=3) c.lineTo(k,(k/3)%2?-3:3); c.stroke(); c.restore(); }
    c.fillStyle='#5e35b1'; c.beginPath(); c.arc(cx+5,cy-5,28,0,7); c.fill(); c.fillStyle='#b39ddb'; c.beginPath(); c.arc(cx,cy-10,9,0,7); c.fill();
    tag('c.nuc',cx+5,cy-5,cx+40,cy-150,'#b39ddb'); tag('c.mem',pts[3][0],pts[3][1],cx-30,cy+165); tag('c.mito',cx+Math.cos(0.5)*95,cy+Math.sin(0.5)*60,cx+200,cy+120,'#ff8f00'); tag('c.cyto',cx-80,cy+20,cx-180,cy-130);
  } else if(id==='bact'){ // a rod-shaped bacterium, beside the outline of a plant cell for scale
    c.strokeStyle='rgba(124,179,66,0.5)'; c.lineWidth=4; c.setLineDash([8,6]); c.strokeRect(60,70,470,250); c.setLineDash([]); label(c,tx('c.plant')+' ≈ 100 µm',295,92,'#7cb342',13);
    const bx=cx-20, by=cy+90;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); for(let x=0;x<=120;x+=4){ const y=Math.sin(x*0.12-(done?0:t*6))*10; x?c.lineTo(bx+130+x,by+y):c.moveTo(bx+130,by+y); } c.stroke();
    c.fillStyle='#a5d6a7'; rr(c,bx-130,by-55,260,110,55); c.fill(); c.strokeStyle='#2e7d32'; c.lineWidth=7; c.stroke(); c.strokeStyle='#ff8a65'; c.lineWidth=2; rr(c,bx-122,by-47,244,94,47); c.stroke();
    c.strokeStyle='#1565c0'; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=40;i++){ const a=i/40*6.283, rd=34+8*Math.sin(a*5+(done?0:t)); c.lineTo(bx-10+Math.cos(a)*rd*1.4,by+Math.sin(a)*rd*0.8); } c.closePath(); c.stroke();
    c.beginPath(); c.arc(bx+80,by-18,10,0,7); c.stroke();
    c.fillStyle='#6d4c41'; for(let i=0;i<16;i++){ c.beginPath(); c.arc(bx-110+hs(i)*220,by-38+hs(i+9)*76,2.6,0,7); c.fill(); }
    tag('c.wall',bx-100,by-50,bx-170,by-140,'#2e7d32'); tag('c.dna',bx+30,by+10,bx+80,by-150,'#64b5f6'); tag('c.ribo',bx-90,by+20,bx-170,by+95); tag('c.flag',bx+200,by,bx+190,by+110); tag('c.mem',bx+118,by-20,bx+180,by-80);
    label(c,'✗ '+tx('c.nuc'),bx-60,by-110,THEME.force,14);
  } else if(id==='leafcell'){ // leaf mesophyll cell: wall, big vacuole, chloroplasts with grana, nucleus, ER, Golgi, mitochondria
    c.fillStyle='#f1f8e9'; c.fillRect(cx-230,cy-170,460,340); c.strokeStyle='#558b2f'; c.lineWidth=12; c.strokeRect(cx-230,cy-170,460,340);
    c.strokeStyle='#ff8a65'; c.lineWidth=2; c.strokeRect(cx-220,cy-160,440,320);
    c.fillStyle='rgba(129,212,250,0.45)'; rr(c,cx-120,cy-95,300,190,50); c.fill(); c.strokeStyle='#4fc3f7'; c.lineWidth=2; rr(c,cx-120,cy-95,300,190,50); c.stroke();
    const sp=done?0:t*0.25; for(let i=0;i<11;i++){ const u=((i/11)+sp)%1, per=2*(440+320), d=u*per; let x,y,a;
      if(d<440){ x=cx-220+d; y=cy-145; a=0; } else if(d<760){ x=cx+205; y=cy-160+(d-440); a=1.57; } else if(d<1200){ x=cx+220-(d-760); y=cy+145; a=0; } else { x=cx-205; y=cy+160-(d-1200); a=1.57; }
      x=clamp(x,cx-200,cx+200); y=clamp(y,cy-145,cy+145); c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#43a047'; c.beginPath(); c.ellipse(0,0,22,11,0,0,7); c.fill();
      c.fillStyle='#1b5e20'; for(let g=-2;g<=2;g++) c.fillRect(g*7-2,-6,4,12); c.restore(); }
    c.fillStyle='#8e24aa'; c.beginPath(); c.arc(cx-165,cy+20,30,0,7); c.fill(); c.strokeStyle='#4a148c'; c.lineWidth=3; c.setLineDash([4,3]); c.beginPath(); c.arc(cx-165,cy+20,30,0,7); c.stroke(); c.setLineDash([]);
    c.fillStyle='#ce93d8'; c.beginPath(); c.arc(cx-170,cy+14,9,0,7); c.fill();
    c.strokeStyle='#5c6bc0'; c.lineWidth=2.5; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(cx-130,cy-10+k*14); c.bezierCurveTo(cx-120,cy-30+k*14,cx-150,cy-50+k*14,cx-140,cy-70+k*14); c.stroke(); }
    c.strokeStyle='#ffb300'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.arc(cx-160,cy-60-k*7,24-k*3,3.6,5.8); c.stroke(); }
    c.fillStyle='#ff8f00'; [[cx-150,cy+95],[cx+60,cy+120]].forEach(([x,y])=>{ c.beginPath(); c.ellipse(x,y,15,8,0.3,0,7); c.fill(); });
    tag('c.wall',cx+230,cy-120,cx+205,cy-200,'#7cb342'); tag('c.chloro',cx+100,cy-145,cx+120,cy-205,'#43a047'); tag('c.vac',cx+60,cy,cx+120,cy+40,THEME.vel);
    tag('c.nuc',cx-165,cy+40,cx-120,cy+200,'#ce93d8'); tag('c.nucleolus',cx-170,cy+14,cx-150,cy+125,'#ce93d8'); tag('c.er',cx-135,cy-40,cx-60,cy-130,'#7986cb'); tag('c.golgi',cx-175,cy-75,cx-170,cy-200,'#ffb300'); tag('c.mito',cx+60,cy+120,cx+170,cy+200,'#ff8f00');
  } else if(id==='trachea'){ // ciliated cell lining the windpipe: cilia, basal bodies, Golgi, lysosomes, rough ER, mitochondria
    c.fillStyle='rgba(255,205,210,0.7)'; rr(c,cx-120,cy-140,240,330,20); c.fill(); c.strokeStyle='#e57373'; c.lineWidth=3; rr(c,cx-120,cy-140,240,330,20); c.stroke();
    [-1,1].forEach(sd=>{ c.fillStyle='rgba(255,205,210,0.35)'; rr(c,cx+sd*250-110,cy-130,220,320,20); c.fill(); });
    for(let i=0;i<14;i++){ const x=cx-104+i*16, ph=done?0.6:Math.sin(t*5-i*0.5), bend=ph*14; c.strokeStyle='#ef9a9a'; c.lineWidth=3; c.beginPath(); c.moveTo(x,cy-140); c.quadraticCurveTo(x+bend*0.4,cy-170,x+bend,cy-200); c.stroke();
      c.fillStyle='#6d4c41'; c.fillRect(x-2,cy-138,4,8); }
    c.strokeStyle='rgba(120,144,156,0.45)'; c.lineWidth=1; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(cx-110+k*40,cy-125); c.lineTo(cx-100+k*36,cy+180); c.stroke(); }
    c.fillStyle='#5e35b1'; c.beginPath(); c.ellipse(cx,cy+110,48,38,0,0,7); c.fill(); c.fillStyle='#b39ddb'; c.beginPath(); c.arc(cx+8,cy+104,11,0,7); c.fill();
    c.strokeStyle='#5c6bc0'; c.lineWidth=2.5; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(cx-90,cy+40+k*14); c.bezierCurveTo(cx-40,cy+20+k*14,cx+40,cy+60+k*14,cx+90,cy+40+k*14); c.stroke(); }
    c.fillStyle='#283593'; for(let k=0;k<24;k++){ c.beginPath(); c.arc(cx-88+(k%8)*25,cy+38+Math.floor(k/8)*14,2,0,7); c.fill(); }
    c.strokeStyle='#ffb300'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.arc(cx,cy-30-k*7,30-k*4,3.5,5.9); c.stroke(); }
    c.fillStyle='#d84315'; [[cx-70,cy-80],[cx+75,cy-60],[cx+60,cy+5]].forEach(([x,y],i)=>{ c.beginPath(); c.arc(x,y+(done?0:Math.sin(t*2+i)*2),9,0,7); c.fill(); });
    c.fillStyle='#ff8f00'; [[cx-80,cy-20],[cx+85,cy-110]].forEach(([x,y])=>{ c.beginPath(); c.ellipse(x,y,14,7,0.4,0,7); c.fill(); });
    c.fillStyle='#455a64'; c.fillRect(cx-40,cy-112,6,12); c.fillRect(cx-32,cy-108,12,5);
    tag('c.cilia',cx-80,cy-190,cx-170,cy-215,'#ef9a9a'); tag('c.centro',cx-37,cy-106,cx-170,cy-150,THEME.ink); tag('c.golgi',cx+28,cy-50,cx+200,cy-200,'#ffb300'); tag('c.lyso',cx+75,cy-60,cx+210,cy-70,'#ff7043');
    tag('c.er',cx+80,cy+45,cx+210,cy+40,'#7986cb'); tag('c.ribo',cx-60,cy+52,cx-170,cy+60); tag('c.nuc',cx+30,cy+125,cx+200,cy+190,'#b39ddb'); tag('c.mito',cx-80,cy-20,cx-170,cy-60,'#ff8f00'); tag('c.cyto2',cx-100,cy+150,cx-170,cy+195,THEME.muted);
  } else { // red blood cells: biconcave discs that tumble, no nucleus
    for(let i=0;i<3;i++){ const x=cx-140+i*140, y=cy-40+(i%2)*120, sq=done?1:Math.abs(Math.cos(t*0.9+i*1.1)), R=i===1?95:60;
      c.save(); c.translate(x,y); c.scale(1,Math.max(0.25,sq));
      const g=c.createRadialGradient(0,0,R*0.15,0,0,R); g.addColorStop(0,'#ef9a9a'); g.addColorStop(0.55,'#e53935'); g.addColorStop(1,'#b71c1c'); c.fillStyle=g; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.restore(); }
    c.fillStyle='#ffcdd2'; for(let i=0;i<10;i++){ const a=i*0.63+(done?0:t*0.3); c.beginPath(); c.arc(cx+Math.cos(a)*70,cy+80+Math.sin(a)*40,2.5,0,7); c.fill(); }
    tag('c.hb',cx+60,cy+80,cx+190,cy+200,'#ef9a9a'); tag('c.mem',cx+95,cy+80,cx+200,cy-150); label(c,'✗ '+tx('c.nuc'),cx-160,cy+190,THEME.force,14);
  }
  c.restore();
  // scale arrow across the main cell
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(70,488); c.lineTo(510,488); c.stroke(); label(c,'↔ ≈ '+fmt(p.L)+' µm',290,488,THEME.gold,15);
  // ---- right: the cells in a row along the ruler
  const rx=610, rw=320, ry=170;
  label(c,tx('c.row'),rx+rw/2,80,THEME.muted,14);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(rx,ry+40); c.lineTo(rx+rw,ry+40); for(let i=0;i<=10;i++){ c.moveTo(rx+i*rw/10,ry+40); c.lineTo(rx+i*rw/10,ry+(i%5?48:56)); } c.stroke();
  label(c,'0',rx,ry+72,THEME.muted,13); label(c,fmt(p.s)+' mm',rx+rw,ry+72,THEME.ink,14);
  const n=r.n, show=done?n:n*clamp((t%5)/3,0.08,1);
  if(n<=80){ const w=rw/n; c.fillStyle=id==='rbc'?'#e53935':id==='bact'?'#66bb6a':id==='cheek'?'#f48fb1':'#aed581'; c.strokeStyle=THEME.ink; c.lineWidth=1;
    for(let i=0;i<Math.floor(show);i++){ const x=rx+i*w; if(id==='onion'){ c.fillRect(x+1,ry,w-2,32); c.strokeRect(x+1,ry,w-2,32); } else { c.beginPath(); c.ellipse(x+w/2,ry+16,Math.max(1,w/2-1),id==='bact'?Math.min(8,w/3):14,0,0,7); c.fill(); } } }
  else { const f=clamp(show/n,0,1); c.fillStyle=id==='bact'?'#66bb6a':id==='rbc'?'#e53935':'#aed581'; for(let x=0;x<rw*f;x+=4) c.fillRect(rx+x,ry+6,2.5,22); }
  readout(c,[tx('r.n',{n:fmt(n,n<10?1:0),s:fmt(p.s)}),tx('r.L',{L:fmt(p.L)})],rx-10,ry+110);
},
problems(p,r){
  const n=fmt(r.n,r.n<10?1:0);
  const cur={from:true,q:tx('q1',{L:fmt(p.L),s:fmt(p.s)}),steps:[`${fmt(p.s)} mm × 1000 = ${fmt(r.um,0)} µm`,`${fmt(r.um,0)} ÷ ${fmt(p.L)} ≈ ${n}`],ans:tx('a1',{n})};
  const L2=pick([40,50,60,80,90]);
  const q2={q:tx('q2',{L:L2}),steps:['1 mm = 1000 µm',`${L2} ÷ 1000 = ${fmt(L2/1000,3)}`],ans:tx('a2',{v:fmt(L2/1000,3)})};
  const d=pick([0.3,0.6,1.5,3]), n3=Math.round(d*1000/7.5);
  const q3={q:tx('q3',{d}),steps:[`${d} mm × 1000 = ${fmt(d*1000,0)} µm`,`${fmt(d*1000,0)} ÷ 7.5 = ${n3}`],ans:tx('a3',{n:n3})};
  const L4=pick([200,250,300,400]), b=pick([1,2,4,5]);
  const q4={q:tx('q4',{L:L4,b}),steps:[tx('s4a'),`${L4} ÷ ${b} = ${fmt(L4/b)}`],ans:tx('a4',{k:fmt(L4/b)})};
  const k5=pick(['rer','ser','golgi','lyso','vac','mito','chloro','ribo','centro','nucleolus']);
  const q5={q:tx('q5',{d:tx('od.'+k5)}),steps:[tx('s5a'),tx('os.'+k5)],ans:tx('on.'+k5)};
  const k6=pick(['70','80']);
  const q6={q:tx('q6',{x:k6}),steps:[tx('s6a'),k6==='70'?'70S = 50S + 30S':'80S = 60S + 40S'],ans:tx('a6.'+k6)};
  const n7=pick([200,250,300,400]);
  const q7={q:tx('q7',{n:n7}),steps:[tx('s7a'),`${n7} × 20 = ${n7*20}`],ans:tx('a7',{x:n7*20})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const used=v=>{ const n=nums.find(n=>n.v===v&&!n.kind); if(n) n.kind='used'; };
  let m=UM.exec(x.raw); if(m){ setP('L',+m[1]); used(+m[1]); }
  if((m=MM.exec(x.raw))){ setP('s',+m[1]); used(+m[1]); }
  else if((m=CM.exec(x.raw))){ setP('s',+m[1]*10,tx('und.cm',{c:m[1],v:fmt(+m[1]*10)})); used(+m[1]); } },
tests:[
  ["en","organelles of a leaf cell: Golgi, endoplasmic reticulum, nucleolus; cells 50 µm in a 1 mm row","leafcell",{"L":50,"s":1}],
  ["en","animal cell organelles in a ciliated cell: centrioles, centrosome and lysosomes, 20 µm cells along 0.5 mm","trachea",{"L":20,"s":0.5}],
  ["es","orgánulos de una célula de hoja: Golgi y retículo endoplásmico, células de 50 µm en 1 mm","leafcell",{"L":50,"s":1}],
  ["es","orgánulos de una célula ciliada: centriolos, centrosoma y lisosomas, 20 µm, fila de 0.5 mm","trachea",{"L":20,"s":0.5}],
  ["hi","पत्ती कोशिका के कोशिकांग: गॉल्जी, अंतर्द्रव्यी जालिका; 50 माइक्रोमीटर की कोशिकाएँ 1 मिमी में","leafcell",{"L":50,"s":1}],
  ["hi","पक्ष्माभी कोशिका के कोशिकांग: तारककेंद्र और लयनकाय, 20 माइक्रोमीटर, 0.5 मिमी","trachea",{"L":20,"s":0.5}],
  ["te","ఆకు కణంలోని కణాంగాలు: గాల్జీ, అంతర్జీవ ద్రవ్యజాలం, 50 మైక్రోమీటర్లు, 1 మి.మీ","leafcell",{"L":50,"s":1}],
  ["te","శైలికామయ కణంలోని కణాంగాలు: సెంట్రియోల్‌లు, లైసోజోమ్‌లు, 20 మైక్రోమీటర్లు, 0.5 మి.మీ","trachea",{"L":20,"s":0.5}],
  ["ta","இலை செல்லின் நுண்ணுறுப்புகள்: கோல்கை, அக பிளாஸ்மா வலை, 50 மைக்ரோமீட்டர், 1 மி.மீ","leafcell",{"L":50,"s":1}],
  ["ta","குறுயிழை செல்லின் நுண்ணுறுப்புகள்: சென்ட்ரியோல், லைசோசோம், 20 மைக்ரோமீட்டர், 0.5 மி.மீ","trachea",{"L":20,"s":0.5}],
  ["kn","ಎಲೆ ಕೋಶದ ಕೋಶಾಂಗಗಳು: ಗಾಲ್ಜಿ, ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ, 50 ಮೈಕ್ರೋಮೀಟರ್, 1 ಮಿ.ಮೀ","leafcell",{"L":50,"s":1}],
  ["kn","ಸೀಲಿಯಾಯುಕ್ತ ಕೋಶದ ಕೋಶಾಂಗಗಳು: ಸೆಂಟ್ರಿಯೋಲ್, ಲೈಸೋಸೋಮ್, 20 ಮೈಕ್ರೋಮೀಟರ್, 0.5 ಮಿ.ಮೀ","trachea",{"L":20,"s":0.5}],
  ["en","onion peel cell with cell wall, nucleus and vacuole: cells 250 µm long along 2 mm","onion",{"L":250,"s":2}],
  ["en","cheek cell structure, no cell wall: cells 60 µm wide along 0.6 mm","cheek",{"L":60,"s":0.6}],
  ["en","bacterium vs plant cell: a prokaryote 2 µm long, how many in a row of 0.1 mm?","bact",{"L":2,"s":0.1}],
  ["en","red blood cell organelles: no nucleus, 7.5 µm across, row of 0.3 mm","rbc",{"L":7.5,"s":0.3}],
  ["es","célula de epidermis de cebolla con pared celular y vacuola: 250 µm, fila de 2 mm","onion",{"L":250,"s":2}],
  ["hi","गाल की कोशिका की संरचना: कोशिका झिल्ली, केंद्रक, 60 µm, 0.6 मिमी","cheek",{"L":60,"s":0.6}],
  ["te","జీవాణువు, వృక్ష కణం పోలిక: కేంద్రకం లేని కణం 2 µm, 0.1 మి.మీ","bact",{"L":2,"s":0.1}],
  ["ta","இரத்தச் சிவப்பணு செல் நுண்ணுறுப்புகள்: உட்கரு இல்லை, 7.5 µm, 0.3 மி.மீ","rbc",{"L":7.5,"s":0.3}],
  ["kn","ಈರುಳ್ಳಿ ಸಿಪ್ಪೆಯ ಜೀವಕೋಶ: ಕೋಶಭಿತ್ತಿ, ರಸದಾನಿ, 250 µm, 2 ಮಿ.ಮೀ","onion",{"L":250,"s":2}]
],
i18n:{
 en:{
  "sw.see.onion":"Under the microscope we see an onion skin cell. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.cheek":"Under the microscope we see a cell scraped from the inside of a cheek. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.bact":"Under the microscope we see a bacterium (a germ made of just one cell). It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.rbc":"Under the microscope we see a red blood cell. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.leafcell":"Under the microscope we see a cell from inside a green leaf. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.trachea":"Under the microscope we see a cell from the lining of the windpipe. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.see.any":"Under the microscope we see a cell. It is {L} µm long (µm = micrometre: one thousandth of a millimetre).","sw.idea":"Every living thing is built of <b>cells</b>, like a wall is built of bricks. Most cells have a thin skin (membrane), jelly inside (cytoplasm) and a control centre (the <b>nucleus</b>).","sw.p.onion":"This plant cell also has a stiff cell wall and a big water bag (vacuole), but no green parts: the bulb grows in the dark.","sw.p.cheek":"This animal cell has no cell wall, so its shape is soft and uneven.","sw.p.bact":"The bacterium has <b>no nucleus</b>: its DNA (the cell's instructions) floats as a loop.","sw.p.rbc":"This cell has <b>lost its nucleus</b> to make room for more oxygen-carrying red stuff (haemoglobin).","sw.p.leafcell":"This plant cell has a cell wall and many green <b>chloroplasts</b>, which make food from sunlight.","sw.p.trachea":"This cell has tiny beating hairs called <b>cilia</b> that sweep dust and mucus up and out of the windpipe.","sw.row":"How many fit in a row {s} mm long? First, {s} × 1000 = {um} µm. Then {um} ÷ {L} ≈ <b>{n} cells</b>.","sw.less":"Less than one: this cell is longer than the row.","sw.try":"Try it: make the cell length slider smaller and watch more cells squeeze into the \"cells in a row\" ruler.",
  "ex.leafcell":"🌿 Leaf cell organelles in the school lab",
  "ex.trachea":"🫁 Ciliated cell lining the windpipe",
  "leafcell.type":"plant cell with chloroplasts",
  "trachea.type":"animal cell with cilia",
  "t1.leafcell":"Leaf (mesophyll) cell: wall, membrane, a big central vacuole bounded by the tonoplast, many chloroplasts, a nucleus with a nucleolus, endoplasmic reticulum, Golgi bodies and mitochondria. Each chloroplast has a double membrane, stacks of thylakoids (grana) in the stroma, its own DNA and 70S ribosomes.",
  "t1.trachea":"Ciliated cell of the windpipe: cilia (9 + 2 microtubules) beat to push mucus and dust up; each grows from a basal body like a centriole (9 triplets). It also has rough ER studded with ribosomes, Golgi bodies, lysosomes full of digestive enzymes, mitochondria and a cytoskeleton of microtubules and microfilaments.",
  "t3.leafcell":"Endomembrane system: rough ER (with ribosomes) makes proteins, smooth ER makes lipids; the Golgi packs and sends them (cis face in, trans face out); lysosomes are Golgi vesicles of hydrolytic enzymes; vacuoles store sap and keep the cell firm. Mitochondria and plastids are not part of it.",
  "t3.trachea":"Ask: why do smokers cough more? (Smoke slows or kills the cilia, so mucus is not cleared.) Animal cells have centrosomes with two centrioles at right angles; most plant cells have none.",
  "t5":"Cell theory: Schleiden and Schwann said all plants and animals are made of cells and their products; Virchow added that all cells arise from pre-existing cells (omnis cellula e cellula). Prokaryotes (bacteria) have no membrane-bound nucleus or organelles; eukaryotes do.",
  "t6":"Fluid mosaic model (Singer and Nicolson, 1972): the membrane is a quasi-fluid lipid bilayer with proteins, some across it (integral), some on its surface (peripheral), moving sideways. Plant walls have a primary wall, a secondary wall and a middle lamella of calcium pectate between cells; plasmodesmata link neighbouring cells.",
  "t7":"Nucleus: a double nuclear envelope with pores, chromatin (DNA wound on histone proteins) that condenses into chromosomes at division, and one or more nucleoli where ribosomal RNA is made. Ribosomes are 70S in prokaryotes and 80S in the cytoplasm of eukaryotes.",
  "c.chloro":"chloroplasts",
  "c.nucleolus":"nucleolus",
  "c.er":"endoplasmic reticulum",
  "c.golgi":"Golgi",
  "c.cilia":"cilia",
  "c.centro":"basal body",
  "c.lyso":"lysosomes",
  "c.cyto2":"cytoskeleton",
  "q5":"Name the cell part: {d}",
  "s5a":"Match the job to the organelle",
  "od.rer":"membranes covered with ribosomes that make proteins for export",
  "od.ser":"tubules without ribosomes that make lipids and steroid hormones",
  "od.golgi":"flat stacked sacs that modify, pack and send proteins and form glycoproteins",
  "od.lyso":"vesicles with acid hydrolase enzymes that digest worn-out parts",
  "od.vac":"a sap-filled space bounded by the tonoplast, up to 90 % of a plant cell",
  "od.mito":"double-membrane bodies with cristae where aerobic respiration makes ATP",
  "od.chloro":"double-membrane plastids with grana and stroma that trap light",
  "od.ribo":"non-membrane granules of RNA and protein where proteins are built",
  "od.centro":"two cylinders of nine triplet microtubules at right angles that organise the spindle",
  "od.nucleolus":"a dense body inside the nucleus where ribosomal RNA is made",
  "os.rer":"ribosomes on the ER → protein synthesis",
  "os.ser":"no ribosomes → lipid synthesis",
  "os.golgi":"cis face receives, trans face sends → packaging",
  "os.lyso":"hydrolases active at acid pH → intracellular digestion",
  "os.vac":"tonoplast, sap, turgor",
  "os.mito":"cristae, matrix, own DNA → power house",
  "os.chloro":"thylakoids stacked into grana → photosynthesis",
  "os.ribo":"70S or 80S, no membrane",
  "os.centro":"cartwheel of 9 triplets; forms basal bodies of cilia",
  "os.nucleolus":"not bounded by a membrane; rRNA synthesis",
  "on.rer":"rough endoplasmic reticulum",
  "on.ser":"smooth endoplasmic reticulum",
  "on.golgi":"Golgi apparatus",
  "on.lyso":"lysosome",
  "on.vac":"vacuole",
  "on.mito":"mitochondrion",
  "on.chloro":"chloroplast",
  "on.ribo":"ribosome",
  "on.centro":"centrosome (centrioles)",
  "on.nucleolus":"nucleolus",
  "q6":"Which two subunits make a {x}S ribosome, and in which cells is it found?",
  "s6a":"S (Svedberg unit) measures how fast a particle settles; it is not additive",
  "a6.70":"50S + 30S; prokaryotes (and inside mitochondria and chloroplasts)",
  "a6.80":"60S + 40S; cytoplasm of eukaryotes",
  "q7":"A ciliated cell has {n} cilia. Each cilium has 9 doublet microtubules around 2 central ones. How many microtubules are there in all its cilia?",
  "s7a":"9 doublets = 18, plus 2 central = 20 per cilium",
  "a7":"{x} microtubules",
  "name":"Cell Structure & Organelles",
  "fsub":"every living thing is made of cells; plant, animal and bacterial cells share some parts and differ in others",
  "idea":"A cell is the basic unit of life. The cell membrane controls what goes in and out, cytoplasm fills the cell and the nucleus holds the DNA. Plant cells also have a cell wall and a large vacuole (and chloroplasts in green parts); bacteria have no nucleus. Cells are measured in micrometres: 1 mm = 1000 µm.",
  "p.L":"cell length","p.s":"length of the row",
  "ex.onion":"🧅 Onion peel cell","ex.cheek":"👄 Cheek cell","ex.bact":"🦠 Bacterium vs plant cell","ex.rbc":"🩸 Red blood cell",
  "onion.type":"plant cell, with a nucleus","cheek.type":"animal cell, with a nucleus","bact.type":"bacterium: no nucleus","rbc.type":"animal cell that has lost its nucleus",
  "v.type":"kind of cell","v.N":"cells in the row","v.mm":"cell length in mm",
  "t1.onion":"Onion peel: cell wall, cell membrane, cytoplasm, nucleus and a large vacuole. No chloroplasts: the bulb grows underground, away from light.",
  "t1.cheek":"Cheek cell: cell membrane, cytoplasm, nucleus and mitochondria, but no cell wall and no large vacuole, so its shape is soft and irregular.",
  "t1.bact":"Bacterium: cell wall, membrane, cytoplasm, ribosomes and a loop of DNA, but no nucleus and no mitochondria. A plant cell is about 50 times longer.",
  "t1.rbc":"Red blood cell: a membrane around cytoplasm packed with haemoglobin. It loses its nucleus as it matures, leaving more room to carry oxygen, and its dented disc shape bends through narrow capillaries.",
  "t2":"1 mm = 1000 µm, so {s} mm = {um} µm, and {um} ÷ {L} ≈ {n} cells fit in the row.",
  "t3.onion":"Ask: why do we add a drop of iodine or safranin stain before looking at the onion peel?",
  "t3.cheek":"Lab note: cheek cells are collected by gently scraping the inside of the cheek with a clean flat toothpick (a new one for each student), then stained with methylene blue.",
  "t3.bact":"Ask: which parts do the bacterium and the plant cell share, and which part is missing from the bacterium?",
  "t3.rbc":"One drop of blood holds millions of red blood cells. Counting them is a lab blood test; questions about a result are for a doctor.",
  "t4":"Size check: {L} µm = {mm} mm, about {k} × the length of a 2 µm bacterium.",
  "und.cm":"{c} cm = {v} mm",
  "c.wall":"cell wall","c.mem":"membrane","c.nuc":"nucleus","c.vac":"vacuole","c.cyto":"cytoplasm","c.mito":"mitochondria","c.ribo":"ribosomes","c.dna":"DNA loop","c.flag":"flagellum","c.hb":"haemoglobin","c.plant":"plant cell","c.row":"cells in a row",
  "r.n":"{n} cells along {s} mm","r.L":"one cell ≈ {L} µm",
  "q1":"On the board: cells {L} µm long lie end to end along {s} mm. About how many cells are in the row?","a1":"about {n} cells",
  "q2":"A cheek cell is {L} µm across. What is that in millimetres?","a2":"{v} mm",
  "q3":"Red blood cells are about 7.5 µm wide. About how many fit side by side across {d} mm?","a3":"about {n} cells",
  "q4":"An onion cell is {L} µm long and a bacterium is {b} µm long. How many times longer is the onion cell?","s4a":"Both lengths are in µm, so divide one by the other","a4":"{k} times longer"
 },
 es:{
  "sw.see.onion":"Al microscopio vemos una célula de la piel de la cebolla. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.cheek":"Al microscopio vemos una célula raspada del interior de la mejilla. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.bact":"Al microscopio vemos una bacteria (un microbio formado por una sola célula). Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.rbc":"Al microscopio vemos un glóbulo rojo. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.leafcell":"Al microscopio vemos una célula del interior de una hoja verde. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.trachea":"Al microscopio vemos una célula del revestimiento de la tráquea. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.see.any":"Al microscopio vemos una célula. Mide {L} µm de largo (µm = micrómetro: la milésima parte de un milímetro).","sw.idea":"Todo ser vivo está hecho de <b>células</b>, como una pared está hecha de ladrillos. La mayoría de las células tienen una piel fina (membrana), una gelatina dentro (citoplasma) y un centro de control (el <b>núcleo</b>).","sw.p.onion":"Esta célula vegetal también tiene una pared celular rígida y una gran bolsa de agua (vacuola), pero no tiene partes verdes: el bulbo crece en la oscuridad.","sw.p.cheek":"Esta célula animal no tiene pared celular, así que su forma es blanda e irregular.","sw.p.bact":"La bacteria <b>no tiene núcleo</b>: su ADN (las instrucciones de la célula) flota en forma de anillo.","sw.p.rbc":"Esta célula <b>ha perdido el núcleo</b> para dejar sitio a más sustancia roja que lleva oxígeno (hemoglobina).","sw.p.leafcell":"Esta célula vegetal tiene pared celular y muchos <b>cloroplastos</b> verdes, que fabrican alimento con la luz del sol.","sw.p.trachea":"Esta célula tiene unos pelillos diminutos que se mueven, llamados <b>cilios</b>, que barren el polvo y el moco hacia arriba y fuera de la tráquea.","sw.row":"¿Cuántas caben en una fila de {s} mm de largo? Primero, {s} × 1000 = {um} µm. Después, {um} ÷ {L} ≈ <b>{n} células</b>.","sw.less":"Menos de una: esta célula es más larga que la fila.","sw.try":"Pruébalo: haz más pequeño el control de longitud de la célula y mira cómo caben más células en la regla de \"células en la fila\".",
  "ex.leafcell":"🌿 Orgánulos de una célula de hoja en el laboratorio",
  "ex.trachea":"🫁 Célula ciliada que tapiza la tráquea",
  "leafcell.type":"célula vegetal con cloroplastos",
  "trachea.type":"célula animal con cilios",
  "t1.leafcell":"Célula de hoja (mesófilo): pared, membrana, una gran vacuola central rodeada por el tonoplasto, muchos cloroplastos, un núcleo con nucléolo, retículo endoplásmico, aparatos de Golgi y mitocondrias. Cada cloroplasto tiene doble membrana, pilas de tilacoides (grana) en el estroma, su propio ADN y ribosomas 70S.",
  "t1.trachea":"Célula ciliada de la tráquea: los cilios (9 + 2 microtúbulos) baten para subir el moco y el polvo; cada uno nace de un cuerpo basal parecido a un centriolo (9 tripletes). También tiene retículo endoplásmico rugoso con ribosomas, aparatos de Golgi, lisosomas llenos de enzimas digestivas, mitocondrias y un citoesqueleto de microtúbulos y microfilamentos.",
  "t3.leafcell":"Sistema de endomembranas: el RE rugoso (con ribosomas) fabrica proteínas, el RE liso fabrica lípidos; el Golgi las empaqueta y envía (cara cis entra, cara trans sale); los lisosomas son vesículas del Golgi con enzimas hidrolíticas; las vacuolas guardan savia y mantienen firme la célula. Mitocondrias y plastos no forman parte de él.",
  "t3.trachea":"Pregunta: ¿por qué los fumadores tosen más? (El humo frena o mata los cilios y el moco no se limpia.) Las células animales tienen centrosomas con dos centriolos en ángulo recto; la mayoría de las vegetales no.",
  "t5":"Teoría celular: Schleiden y Schwann dijeron que plantas y animales están hechos de células y sus productos; Virchow añadió que toda célula nace de otra célula (omnis cellula e cellula). Los procariotas (bacterias) no tienen núcleo ni orgánulos con membrana; los eucariotas sí.",
  "t6":"Modelo del mosaico fluido (Singer y Nicolson, 1972): la membrana es una bicapa lipídica casi fluida con proteínas, unas que la atraviesan (integrales) y otras en su superficie (periféricas), que se mueven de lado. La pared vegetal tiene pared primaria, secundaria y una lámina media de pectato de calcio entre células; los plasmodesmos unen células vecinas.",
  "t7":"Núcleo: una envoltura nuclear doble con poros, cromatina (ADN enrollado en histonas) que se condensa en cromosomas al dividirse, y uno o más nucléolos donde se fabrica el ARN ribosómico. Los ribosomas son 70S en procariotas y 80S en el citoplasma de los eucariotas.",
  "c.chloro":"cloroplastos",
  "c.nucleolus":"nucléolo",
  "c.er":"retículo endoplásmico",
  "c.golgi":"Golgi",
  "c.cilia":"cilios",
  "c.centro":"cuerpo basal",
  "c.lyso":"lisosomas",
  "c.cyto2":"citoesqueleto",
  "q5":"Nombra la parte de la célula: {d}",
  "s5a":"Relaciona la función con el orgánulo",
  "od.rer":"membranas cubiertas de ribosomas que fabrican proteínas para exportar",
  "od.ser":"túbulos sin ribosomas que fabrican lípidos y hormonas esteroides",
  "od.golgi":"sacos planos apilados que modifican, empaquetan y envían proteínas y forman glucoproteínas",
  "od.lyso":"vesículas con hidrolasas ácidas que digieren partes gastadas",
  "od.vac":"un espacio lleno de savia rodeado por el tonoplasto, hasta el 90 % de una célula vegetal",
  "od.mito":"cuerpos de doble membrana con crestas donde la respiración aerobia produce ATP",
  "od.chloro":"plastos de doble membrana con grana y estroma que captan la luz",
  "od.ribo":"gránulos sin membrana de ARN y proteína donde se fabrican proteínas",
  "od.centro":"dos cilindros de nueve tripletes de microtúbulos en ángulo recto que organizan el huso",
  "od.nucleolus":"un cuerpo denso dentro del núcleo donde se fabrica el ARN ribosómico",
  "os.rer":"ribosomas sobre el RE → síntesis de proteínas",
  "os.ser":"sin ribosomas → síntesis de lípidos",
  "os.golgi":"cara cis recibe, cara trans envía → empaquetado",
  "os.lyso":"hidrolasas activas a pH ácido → digestión intracelular",
  "os.vac":"tonoplasto, savia, turgencia",
  "os.mito":"crestas, matriz, ADN propio → central energética",
  "os.chloro":"tilacoides apilados en grana → fotosíntesis",
  "os.ribo":"70S u 80S, sin membrana",
  "os.centro":"rueda de 9 tripletes; forma los cuerpos basales de los cilios",
  "os.nucleolus":"sin membrana; síntesis de ARNr",
  "on.rer":"retículo endoplásmico rugoso",
  "on.ser":"retículo endoplásmico liso",
  "on.golgi":"aparato de Golgi",
  "on.lyso":"lisosoma",
  "on.vac":"vacuola",
  "on.mito":"mitocondria",
  "on.chloro":"cloroplasto",
  "on.ribo":"ribosoma",
  "on.centro":"centrosoma (centriolos)",
  "on.nucleolus":"nucléolo",
  "q6":"¿Qué dos subunidades forman un ribosoma {x}S y en qué células está?",
  "s6a":"S (unidad Svedberg) mide lo rápido que sedimenta una partícula; no se suma",
  "a6.70":"50S + 30S; procariotas (y dentro de mitocondrias y cloroplastos)",
  "a6.80":"60S + 40S; citoplasma de eucariotas",
  "q7":"Una célula ciliada tiene {n} cilios. Cada cilio tiene 9 dobletes de microtúbulos alrededor de 2 centrales. ¿Cuántos microtúbulos hay en todos sus cilios?",
  "s7a":"9 dobletes = 18, más 2 centrales = 20 por cilio",
  "a7":"{x} microtúbulos",
  "name":"Estructura celular y orgánulos",
  "fsub":"todos los seres vivos están formados por células; las células vegetales, animales y bacterianas comparten algunas partes y se diferencian en otras",
  "idea":"La célula es la unidad básica de la vida. La membrana celular controla lo que entra y sale, el citoplasma llena la célula y el núcleo guarda el ADN. Las células vegetales tienen además pared celular y una gran vacuola (y cloroplastos en las partes verdes); las bacterias no tienen núcleo. Las células se miden en micrómetros: 1 mm = 1000 µm.",
  "p.L":"longitud de la célula","p.s":"longitud de la fila",
  "ex.onion":"🧅 Célula de epidermis de cebolla","ex.cheek":"👄 Célula de la mejilla","ex.bact":"🦠 Bacteria frente a célula vegetal","ex.rbc":"🩸 Glóbulo rojo",
  "onion.type":"célula vegetal, con núcleo","cheek.type":"célula animal, con núcleo","bact.type":"bacteria: sin núcleo","rbc.type":"célula animal que ha perdido el núcleo",
  "v.type":"tipo de célula","v.N":"células en la fila","v.mm":"longitud de la célula en mm",
  "t1.onion":"Epidermis de cebolla: pared celular, membrana, citoplasma, núcleo y una gran vacuola. Sin cloroplastos: el bulbo crece bajo tierra, sin luz.",
  "t1.cheek":"Célula de la mejilla: membrana, citoplasma, núcleo y mitocondrias, pero sin pared celular ni gran vacuola, por eso su forma es blanda e irregular.",
  "t1.bact":"Bacteria: pared celular, membrana, citoplasma, ribosomas y un anillo de ADN, pero sin núcleo ni mitocondrias. Una célula vegetal es unas 50 veces más larga.",
  "t1.rbc":"Glóbulo rojo: una membrana alrededor de un citoplasma lleno de hemoglobina. Pierde el núcleo al madurar, lo que deja más sitio para llevar oxígeno, y su forma de disco hundido se dobla al pasar por capilares estrechos.",
  "t2":"1 mm = 1000 µm, así que {s} mm = {um} µm, y {um} ÷ {L} ≈ {n} células caben en la fila.",
  "t3.onion":"Pregunta: ¿por qué añadimos una gota de yodo o safranina antes de mirar la epidermis de cebolla?",
  "t3.cheek":"Nota de laboratorio: las células de la mejilla se toman raspando con suavidad el interior de la mejilla con un palillo plano limpio (uno nuevo por alumno) y se tiñen con azul de metileno.",
  "t3.bact":"Pregunta: ¿qué partes comparten la bacteria y la célula vegetal, y qué parte le falta a la bacteria?",
  "t3.rbc":"Una gota de sangre contiene millones de glóbulos rojos. Contarlos es un análisis de laboratorio; las dudas sobre un resultado son para un médico.",
  "t4":"Comprobación de tamaño: {L} µm = {mm} mm, unas {k} veces la longitud de una bacteria de 2 µm.",
  "und.cm":"{c} cm = {v} mm",
  "c.wall":"pared celular","c.mem":"membrana","c.nuc":"núcleo","c.vac":"vacuola","c.cyto":"citoplasma","c.mito":"mitocondrias","c.ribo":"ribosomas","c.dna":"anillo de ADN","c.flag":"flagelo","c.hb":"hemoglobina","c.plant":"célula vegetal","c.row":"células en fila",
  "r.n":"{n} células en {s} mm","r.L":"una célula ≈ {L} µm",
  "q1":"En la pizarra: células de {L} µm de largo se colocan una tras otra a lo largo de {s} mm. ¿Cuántas células hay, más o menos, en la fila?","a1":"unas {n} células",
  "q2":"Una célula de la mejilla mide {L} µm de ancho. ¿Cuánto es en milímetros?","a2":"{v} mm",
  "q3":"Los glóbulos rojos miden unos 7.5 µm de ancho. ¿Cuántos caben, más o menos, uno al lado del otro en {d} mm?","a3":"unas {n} células",
  "q4":"Una célula de cebolla mide {L} µm y una bacteria {b} µm. ¿Cuántas veces más larga es la célula de cebolla?","s4a":"Las dos longitudes están en µm, así que se dividen directamente","a4":"{k} veces más larga"
 },
 hi:{
  "sw.see.onion":"सूक्ष्मदर्शी में हम प्याज़ की झिल्ली की एक कोशिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.cheek":"सूक्ष्मदर्शी में हम गाल के अंदर से खुरची गई एक कोशिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.bact":"सूक्ष्मदर्शी में हम एक जीवाणु (केवल एक कोशिका से बना रोगाणु) देखते हैं। यह {L} µm लंबा है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.rbc":"सूक्ष्मदर्शी में हम एक लाल रक्त कणिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.leafcell":"सूक्ष्मदर्शी में हम हरी पत्ती के अंदर की एक कोशिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.trachea":"सूक्ष्मदर्शी में हम श्वासनली की भीतरी परत की एक कोशिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.see.any":"सूक्ष्मदर्शी में हम एक कोशिका देखते हैं। यह {L} µm लंबी है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.idea":"हर जीव <b>कोशिकाओं</b> से बना है, जैसे दीवार ईंटों से बनती है। ज़्यादातर कोशिकाओं में एक पतली त्वचा (झिल्ली), अंदर जेली (कोशिकाद्रव्य) और एक नियंत्रण केंद्र (<b>केंद्रक</b>) होता है।","sw.p.onion":"इस पादप कोशिका में एक कड़ी कोशिका भित्ति और पानी की एक बड़ी थैली (रसधानी) भी है, पर कोई हरा भाग नहीं: प्याज़ अँधेरे में बढ़ता है।","sw.p.cheek":"इस जंतु कोशिका में कोशिका भित्ति नहीं होती, इसलिए इसका आकार नरम और बेढंगा होता है।","sw.p.bact":"जीवाणु में <b>केंद्रक नहीं होता</b>: इसका डी.एन.ए. (कोशिका के निर्देश) एक छल्ले के रूप में तैरता है।","sw.p.rbc":"इस कोशिका ने <b>अपना केंद्रक खो दिया है</b>, ताकि ऑक्सीजन ले जाने वाले लाल पदार्थ (हीमोग्लोबिन) के लिए ज़्यादा जगह बने।","sw.p.leafcell":"इस पादप कोशिका में कोशिका भित्ति और बहुत-से हरे <b>हरितलवक</b> हैं, जो धूप से भोजन बनाते हैं।","sw.p.trachea":"इस कोशिका में <b>पक्ष्माभ</b> नाम के नन्हे हिलते बाल हैं, जो धूल और श्लेष्मा को ऊपर और श्वासनली से बाहर बुहार देते हैं।","sw.row":"{s} mm लंबी पंक्ति में कितनी कोशिकाएँ समाएँगी? पहले, {s} × 1000 = {um} µm। फिर {um} ÷ {L} ≈ <b>{n} कोशिकाएँ</b>।","sw.less":"एक से भी कम: यह कोशिका पंक्ति से लंबी है।","sw.try":"करके देखिए: कोशिका की लंबाई का स्लाइडर छोटा कीजिए और \"पंक्ति में कोशिकाएँ\" पैमाने में ज़्यादा कोशिकाओं को समाते देखिए।",
  "ex.leafcell":"🌿 प्रयोगशाला में पत्ती कोशिका के कोशिकांग",
  "ex.trachea":"🫁 श्वासनली को ढकने वाली पक्ष्माभी कोशिका",
  "leafcell.type":"हरितलवक वाली पादप कोशिका",
  "trachea.type":"पक्ष्माभ वाली जंतु कोशिका",
  "t1.leafcell":"पत्ती (पर्णमध्योतक) कोशिका: भित्ति, झिल्ली, टोनोप्लास्ट से घिरी बड़ी केंद्रीय रसधानी, अनेक हरितलवक, केंद्रिक सहित केंद्रक, अंतर्द्रव्यी जालिका, गॉल्जी काय और सूत्रकणिकाएँ। हर हरितलवक में दोहरी झिल्ली, पीठिका में थाइलेकॉइड के ढेर (ग्रैना), अपना डी.एन.ए. और 70S राइबोसोम होते हैं।",
  "t1.trachea":"श्वासनली की पक्ष्माभी कोशिका: पक्ष्माभ (9 + 2 सूक्ष्मनलिकाएँ) श्लेष्मा और धूल को ऊपर धकेलते हैं; हर पक्ष्माभ तारककेंद्र जैसी आधारी काय (9 त्रिक) से निकलता है। इसमें राइबोसोम-युक्त खुरदरी अंतर्द्रव्यी जालिका, गॉल्जी काय, पाचक एंज़ाइमों से भरे लयनकाय, सूत्रकणिकाएँ और सूक्ष्मनलिकाओं व सूक्ष्मतंतुओं का कोशिका-कंकाल भी है।",
  "t3.leafcell":"अंतःझिल्ली तंत्र: खुरदरी अंतर्द्रव्यी जालिका (राइबोसोम सहित) प्रोटीन बनाती है, चिकनी लिपिड बनाती है; गॉल्जी उन्हें पैक करके भेजता है (सिस सतह से आते, ट्रांस से जाते); लयनकाय जल-अपघटक एंज़ाइमों वाली गॉल्जी पुटिकाएँ हैं; रसधानियाँ रस संचित कर कोशिका को कसा रखती हैं। सूत्रकणिका और लवक इसके भाग नहीं हैं।",
  "t3.trachea":"पूछिए: धूम्रपान करने वाले अधिक खाँसते क्यों हैं? (धुआँ पक्ष्माभों को धीमा या नष्ट करता है, इसलिए श्लेष्मा साफ़ नहीं होता।) जंतु कोशिकाओं में समकोण पर दो तारककेंद्रकों वाला तारककाय होता है; अधिकतर पादप कोशिकाओं में नहीं।",
  "t5":"कोशिका सिद्धांत: श्लाइडेन और श्वान ने कहा कि सभी पौधे और जंतु कोशिकाओं और उनके उत्पादों से बने हैं; विर्चो ने जोड़ा कि हर कोशिका पहले से उपस्थित कोशिका से बनती है (ओम्निस सेल्युला ए सेल्युला)। प्रोकैरियोट (जीवाणु) में झिल्ली-बद्ध केंद्रक या कोशिकांग नहीं होते; यूकैरियोट में होते हैं।",
  "t6":"तरल मोज़ेक मॉडल (सिंगर और निकोल्सन, 1972): झिल्ली अर्ध-तरल लिपिड द्विपरत है जिसमें प्रोटीन हैं, कुछ आर-पार (अंतर्निहित), कुछ सतह पर (परिधीय), जो पार्श्व में खिसकते हैं। पादप भित्ति में प्राथमिक भित्ति, द्वितीयक भित्ति और कोशिकाओं के बीच कैल्शियम पेक्टेट की मध्य पटलिका होती है; जीवद्रव्य तंतु पड़ोसी कोशिकाओं को जोड़ते हैं।",
  "t7":"केंद्रक: छिद्रों वाला दोहरा केंद्रक आवरण, क्रोमैटिन (हिस्टोन प्रोटीनों पर लिपटा डी.एन.ए.) जो विभाजन में गुणसूत्र बनता है, और एक या अधिक केंद्रिक जहाँ राइबोसोमी आर.एन.ए. बनता है। राइबोसोम प्रोकैरियोट में 70S और यूकैरियोट के कोशिकाद्रव्य में 80S होते हैं।",
  "c.chloro":"हरितलवक",
  "c.nucleolus":"केंद्रिक",
  "c.er":"अंतर्द्रव्यी जालिका",
  "c.golgi":"गॉल्जी काय",
  "c.cilia":"पक्ष्माभ",
  "c.centro":"आधारी काय",
  "c.lyso":"लयनकाय",
  "c.cyto2":"कोशिका-कंकाल",
  "q5":"कोशिका का भाग बताइए: {d}",
  "s5a":"काम को कोशिकांग से मिलाइए",
  "od.rer":"राइबोसोम से ढकी झिल्लियाँ जो बाहर भेजे जाने वाले प्रोटीन बनाती हैं",
  "od.ser":"बिना राइबोसोम की नलिकाएँ जो लिपिड और स्टेरॉयड हॉर्मोन बनाती हैं",
  "od.golgi":"चपटी, ढेर लगी थैलियाँ जो प्रोटीन को बदलतीं, पैक करतीं, भेजतीं और ग्लाइकोप्रोटीन बनाती हैं",
  "od.lyso":"अम्लीय जल-अपघटक एंज़ाइमों वाली पुटिकाएँ जो घिसे भागों को पचाती हैं",
  "od.vac":"टोनोप्लास्ट से घिरा रस-भरा स्थान, पादप कोशिका का 90 % तक",
  "od.mito":"क्रिस्टी वाली दोहरी झिल्ली की संरचनाएँ जहाँ वायवीय श्वसन ए.टी.पी. बनाता है",
  "od.chloro":"ग्रैना और पीठिका वाले दोहरी झिल्ली के लवक जो प्रकाश ग्रहण करते हैं",
  "od.ribo":"आर.एन.ए. और प्रोटीन के झिल्ली-रहित कण जहाँ प्रोटीन बनते हैं",
  "od.centro":"समकोण पर नौ त्रिक सूक्ष्मनलिकाओं के दो बेलन जो तर्कु बनाते हैं",
  "od.nucleolus":"केंद्रक के भीतर घना पिंड जहाँ राइबोसोमी आर.एन.ए. बनता है",
  "os.rer":"जालिका पर राइबोसोम → प्रोटीन संश्लेषण",
  "os.ser":"राइबोसोम नहीं → लिपिड संश्लेषण",
  "os.golgi":"सिस सतह ग्रहण करती, ट्रांस भेजती → पैकेजिंग",
  "os.lyso":"अम्लीय पीएच पर सक्रिय जल-अपघटक → अंतःकोशिकीय पाचन",
  "os.vac":"टोनोप्लास्ट, रस, स्फीति",
  "os.mito":"क्रिस्टी, आधात्री, अपना डी.एन.ए. → ऊर्जा घर",
  "os.chloro":"ग्रैना में ढेर लगे थाइलेकॉइड → प्रकाशसंश्लेषण",
  "os.ribo":"70S या 80S, झिल्ली नहीं",
  "os.centro":"9 त्रिकों का पहिया; पक्ष्माभ की आधारी काय बनाता है",
  "os.nucleolus":"झिल्ली से घिरा नहीं; आर.एन.ए. संश्लेषण",
  "on.rer":"खुरदरी अंतर्द्रव्यी जालिका",
  "on.ser":"चिकनी अंतर्द्रव्यी जालिका",
  "on.golgi":"गॉल्जी उपकरण",
  "on.lyso":"लयनकाय",
  "on.vac":"रसधानी",
  "on.mito":"सूत्रकणिका",
  "on.chloro":"हरितलवक",
  "on.ribo":"राइबोसोम",
  "on.centro":"तारककाय (तारककेंद्र)",
  "on.nucleolus":"केंद्रिक",
  "q6":"{x}S राइबोसोम किन दो उपइकाइयों से बनता है, और यह किन कोशिकाओं में मिलता है?",
  "s6a":"S (स्वेडबर्ग इकाई) बताती है कि कण कितनी तेज़ी से बैठता है; यह जुड़ता नहीं",
  "a6.70":"50S + 30S; प्रोकैरियोट (और सूत्रकणिका व हरितलवक के भीतर)",
  "a6.80":"60S + 40S; यूकैरियोट का कोशिकाद्रव्य",
  "q7":"एक पक्ष्माभी कोशिका में {n} पक्ष्माभ हैं। हर पक्ष्माभ में 2 केंद्रीय के चारों ओर 9 द्विक सूक्ष्मनलिकाएँ हैं। सभी पक्ष्माभों में कुल कितनी सूक्ष्मनलिकाएँ हैं?",
  "s7a":"9 द्विक = 18, और 2 केंद्रीय = हर पक्ष्माभ में 20",
  "a7":"{x} सूक्ष्मनलिकाएँ",
  "name":"कोशिका की संरचना और कोशिकांग",
  "fsub":"हर सजीव कोशिकाओं से बना है; पादप, जंतु और जीवाणु कोशिकाओं में कुछ भाग समान हैं और कुछ अलग",
  "idea":"कोशिका जीवन की मूल इकाई है। कोशिका झिल्ली नियंत्रित करती है कि क्या अंदर आए और क्या बाहर जाए, कोशिकाद्रव्य कोशिका को भरता है और केंद्रक में डीएनए रहता है। पादप कोशिकाओं में कोशिका भित्ति और एक बड़ी रिक्तिका भी होती है (हरे भागों में हरितलवक भी); जीवाणुओं में केंद्रक नहीं होता। कोशिकाओं को माइक्रोमीटर में मापते हैं: 1 mm = 1000 µm।",
  "p.L":"कोशिका की लंबाई","p.s":"पंक्ति की लंबाई",
  "ex.onion":"🧅 प्याज़ की झिल्ली की कोशिका","ex.cheek":"👄 गाल की कोशिका","ex.bact":"🦠 जीवाणु और पादप कोशिका","ex.rbc":"🩸 लाल रक्त कणिका",
  "onion.type":"पादप कोशिका, केंद्रक सहित","cheek.type":"जंतु कोशिका, केंद्रक सहित","bact.type":"जीवाणु: केंद्रक नहीं","rbc.type":"जंतु कोशिका जिसका केंद्रक नहीं रहा",
  "v.type":"कोशिका का प्रकार","v.N":"पंक्ति में कोशिकाएँ","v.mm":"कोशिका की लंबाई (mm)",
  "t1.onion":"प्याज़ की झिल्ली: कोशिका भित्ति, कोशिका झिल्ली, कोशिकाद्रव्य, केंद्रक और एक बड़ी रिक्तिका। हरितलवक नहीं: कंद ज़मीन के नीचे, प्रकाश से दूर बढ़ता है।",
  "t1.cheek":"गाल की कोशिका: कोशिका झिल्ली, कोशिकाद्रव्य, केंद्रक और माइटोकॉन्ड्रिया, पर कोशिका भित्ति और बड़ी रिक्तिका नहीं, इसलिए इसका आकार नरम और अनियमित है।",
  "t1.bact":"जीवाणु: कोशिका भित्ति, झिल्ली, कोशिकाद्रव्य, राइबोसोम और डीएनए का एक छल्ला, पर केंद्रक और माइटोकॉन्ड्रिया नहीं। पादप कोशिका लगभग 50 गुना लंबी होती है।",
  "t1.rbc":"लाल रक्त कणिका: हीमोग्लोबिन से भरे कोशिकाद्रव्य के चारों ओर झिल्ली। परिपक्व होते समय इसका केंद्रक निकल जाता है, जिससे ऑक्सीजन ढोने के लिए अधिक जगह मिलती है; इसका दबा हुआ चपटा आकार पतली केशिकाओं में मुड़कर निकल जाता है।",
  "t2":"1 mm = 1000 µm, इसलिए {s} mm = {um} µm, और {um} ÷ {L} ≈ {n} कोशिकाएँ पंक्ति में आती हैं।",
  "t3.onion":"पूछिए: प्याज़ की झिल्ली देखने से पहले आयोडीन या सैफ्रानिन की एक बूँद क्यों डालते हैं?",
  "t3.cheek":"प्रयोगशाला टिप्पणी: गाल की कोशिकाएँ साफ़ चपटी टूथपिक से गाल के अंदर हल्के से खुरचकर ली जाती हैं (हर विद्यार्थी के लिए नई), फिर मेथिलीन ब्लू से रंगी जाती हैं।",
  "t3.bact":"पूछिए: जीवाणु और पादप कोशिका में कौन-से भाग समान हैं, और जीवाणु में कौन-सा भाग नहीं है?",
  "t3.rbc":"खून की एक बूँद में लाखों लाल रक्त कणिकाएँ होती हैं। इनकी गिनती प्रयोगशाला में रक्त जाँच से होती है; परिणाम के बारे में प्रश्न डॉक्टर से पूछें।",
  "t4":"आकार की जाँच: {L} µm = {mm} mm, यानी 2 µm के जीवाणु की लंबाई का लगभग {k} गुना।",
  "und.cm":"{c} सेमी = {v} mm",
  "c.wall":"कोशिका भित्ति","c.mem":"झिल्ली","c.nuc":"केंद्रक","c.vac":"रिक्तिका","c.cyto":"कोशिकाद्रव्य","c.mito":"माइटोकॉन्ड्रिया","c.ribo":"राइबोसोम","c.dna":"डीएनए छल्ला","c.flag":"कशाभिका","c.hb":"हीमोग्लोबिन","c.plant":"पादप कोशिका","c.row":"पंक्ति में कोशिकाएँ",
  "r.n":"{s} mm में {n} कोशिकाएँ","r.L":"एक कोशिका ≈ {L} µm",
  "q1":"बोर्ड पर: {L} µm लंबी कोशिकाएँ {s} mm में एक के बाद एक रखी हैं। पंक्ति में लगभग कितनी कोशिकाएँ हैं?","a1":"लगभग {n} कोशिकाएँ",
  "q2":"गाल की एक कोशिका {L} µm चौड़ी है। मिलीमीटर में यह कितना है?","a2":"{v} mm",
  "q3":"लाल रक्त कणिकाएँ लगभग 7.5 µm चौड़ी होती हैं। {d} mm में लगभग कितनी अगल-बगल आएँगी?","a3":"लगभग {n} कणिकाएँ",
  "q4":"प्याज़ की कोशिका {L} µm लंबी है और एक जीवाणु {b} µm लंबा है। प्याज़ की कोशिका कितने गुना लंबी है?","s4a":"दोनों लंबाइयाँ µm में हैं, इसलिए सीधे भाग दीजिए","a4":"{k} गुना लंबी"
 },
 te:{
  "sw.see.onion":"సూక్ష్మదర్శినిలో మనం ఒక ఉల్లిపొర కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.cheek":"సూక్ష్మదర్శినిలో మనం బుగ్గ లోపలి నుంచి గీకి తీసిన ఒక కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.bact":"సూక్ష్మదర్శినిలో మనం ఒక బ్యాక్టీరియంను (ఒకే కణంతో ఉండే సూక్ష్మజీవి) చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.rbc":"సూక్ష్మదర్శినిలో మనం ఒక ఎర్ర రక్త కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.leafcell":"సూక్ష్మదర్శినిలో మనం పచ్చని ఆకు లోపలి ఒక కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.trachea":"సూక్ష్మదర్శినిలో మనం శ్వాసనాళం లోపలి పొర నుంచి ఒక కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.see.any":"సూక్ష్మదర్శినిలో మనం ఒక కణాన్ని చూస్తాం. దాని పొడవు {L} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.idea":"గోడ ఇటుకలతో కట్టినట్టు, ప్రతి జీవీ <b>కణాలతో</b> నిర్మితమైంది. చాలా కణాలకు పలుచని చర్మం (త్వచం), లోపల జెల్లీ (కణద్రవ్యం), ఒక నియంత్రణ కేంద్రం (<b>కేంద్రకం</b>) ఉంటాయి.","sw.p.onion":"ఈ వృక్ష కణానికి గట్టి కణకవచం, పెద్ద నీటి సంచి (రిక్తిక) కూడా ఉన్నాయి, కానీ ఆకుపచ్చ భాగాలు లేవు: ఉల్లిగడ్డ చీకటిలో పెరుగుతుంది.","sw.p.cheek":"ఈ జంతు కణానికి కణకవచం లేదు, కాబట్టి దాని ఆకారం మెత్తగా, అసమానంగా ఉంటుంది.","sw.p.bact":"బ్యాక్టీరియంకు <b>కేంద్రకం లేదు</b>: దాని డి.ఎన్.ఏ. (కణపు సూచనలు) ఒక ఉంగరంలా తేలుతూ ఉంటుంది.","sw.p.rbc":"ఆక్సిజన్ మోసే ఎర్రని పదార్థానికి (హీమోగ్లోబిన్) ఎక్కువ చోటు కోసం ఈ కణం <b>తన కేంద్రకాన్ని కోల్పోయింది</b>.","sw.p.leafcell":"ఈ వృక్ష కణానికి కణకవచం, ఎన్నో ఆకుపచ్చ <b>హరితరేణువులు</b> ఉన్నాయి; అవి సూర్యకాంతితో ఆహారం తయారు చేస్తాయి.","sw.p.trachea":"ఈ కణానికి <b>శైలికలు</b> అనే చిన్న కదిలే వెంట్రుకలు ఉన్నాయి; అవి ధూళిని, శ్లేష్మాన్ని పైకి, శ్వాసనాళం బయటకు ఊడుస్తాయి.","sw.row":"{s} mm పొడవున్న వరుసలో ఎన్ని పడతాయి? ముందు, {s} × 1000 = {um} µm. తర్వాత {um} ÷ {L} ≈ <b>{n} కణాలు</b>.","sw.less":"ఒకటి కంటే తక్కువ: ఈ కణం వరుస కంటే పొడవైనది.","sw.try":"ప్రయత్నించండి: కణం పొడవు స్లైడర్‌ను తగ్గించి, \"వరుసలో కణాలు\" కొలబద్దలో ఎక్కువ కణాలు ఇమడడం చూడండి.",
  "ex.leafcell":"🌿 ప్రయోగశాలలో ఆకు కణపు కణాంగాలు",
  "ex.trachea":"🫁 శ్వాసనాళాన్ని కప్పే శైలికామయ కణం",
  "leafcell.type":"హరితరేణువులున్న వృక్ష కణం",
  "trachea.type":"శైలికలున్న జంతు కణం",
  "t1.leafcell":"ఆకు (పత్రాంతర) కణం: కణకవచం, త్వచం, టోనోప్లాస్ట్‌తో కూడిన పెద్ద కేంద్ర రిక్తిక, ఎన్నో హరితరేణువులు, కేంద్రకాంశంతో కేంద్రకం, అంతర్జీవ ద్రవ్యజాలం, గాల్జీ సంక్లిష్టాలు, మైటోకాండ్రియా. ప్రతి హరితరేణువుకు రెండు త్వచాలు, అవర్ణికలో థైలకాయిడ్ దొంతరలు (గ్రానా), సొంత డి.ఎన్.ఏ., 70S రైబోజోమ్‌లు ఉంటాయి.",
  "t1.trachea":"శ్వాసనాళపు శైలికామయ కణం: శైలికలు (9 + 2 సూక్ష్మనాళికలు) కొట్టుకుంటూ శ్లేష్మం, ధూళిని పైకి నెడతాయి; ప్రతిదీ సెంట్రియోల్ లాంటి పీఠ దేహం (9 త్రికాలు) నుండి వస్తుంది. దీనిలో రైబోజోమ్‌లున్న గరుకు అంతర్జీవ ద్రవ్యజాలం, గాల్జీ సంక్లిష్టాలు, జీర్ణ ఎంజైమ్‌లున్న లైసోజోమ్‌లు, మైటోకాండ్రియా, సూక్ష్మనాళికలు, సూక్ష్మతంతువుల కణ అస్థిపంజరం కూడా ఉంటాయి.",
  "t3.leafcell":"అంతఃత్వచ వ్యవస్థ: గరుకు అంతర్జీవ ద్రవ్యజాలం (రైబోజోమ్‌లతో) ప్రోటీన్లను, నునుపైనది లిపిడ్లను తయారు చేస్తుంది; గాల్జీ వాటిని ప్యాక్ చేసి పంపుతుంది (సిస్ వైపు లోపలికి, ట్రాన్స్ వైపు బయటికి); లైసోజోమ్‌లు జలవిశ్లేషణ ఎంజైమ్‌ల గాల్జీ పుటికలు; రిక్తికలు రసాన్ని నిల్వ చేసి కణాన్ని బిగువుగా ఉంచుతాయి. మైటోకాండ్రియా, ప్లాస్టిడ్‌లు దీనిలో భాగం కావు.",
  "t3.trachea":"అడగండి: పొగతాగేవారు ఎక్కువగా ఎందుకు దగ్గుతారు? (పొగ శైలికలను నెమ్మదింపజేస్తుంది లేదా చంపుతుంది, కాబట్టి శ్లేష్మం శుభ్రం కాదు.) జంతు కణాల్లో లంబకోణంలో రెండు సెంట్రియోల్‌లున్న సెంట్రోజోమ్ ఉంటుంది; చాలా వృక్ష కణాల్లో ఉండదు.",
  "t5":"కణ సిద్ధాంతం: ష్లీడెన్, ష్వాన్ అన్ని మొక్కలు, జంతువులు కణాలు, వాటి ఉత్పన్నాలతో నిర్మితమైనవని చెప్పారు; ప్రతి కణం ముందే ఉన్న కణం నుండే వస్తుందని (ఓమ్నిస్ సెల్యులా ఎ సెల్యులా) విర్షౌ చేర్చాడు. కేంద్రకపూర్వ జీవులకు (బాక్టీరియా) త్వచ పరివేష్టిత కేంద్రకం, కణాంగాలు ఉండవు; నిజకేంద్రక జీవులకు ఉంటాయి.",
  "t6":"ద్రవ మొజాయిక్ నమూనా (సింగర్, నికల్సన్, 1972): త్వచం అర్ధద్రవ లిపిడ్ ద్విపొర, దానిలో ప్రోటీన్లు, కొన్ని అడ్డంగా (అంతర్గత), కొన్ని ఉపరితలంపై (పరిధీయ), పక్కకు కదులుతాయి. వృక్ష కణకవచంలో ప్రాథమిక కవచం, ద్వితీయ కవచం, కణాల మధ్య కాల్షియం పెక్టేట్ మధ్యస్తరం ఉంటాయి; ప్లాస్మోడెస్మాటా పక్క కణాలను కలుపుతాయి.",
  "t7":"కేంద్రకం: రంధ్రాలున్న రెండు పొరల కేంద్రక త్వచం, హిస్టోన్ ప్రోటీన్లపై చుట్టిన డి.ఎన్.ఏ. అయిన క్రొమాటిన్ (విభజనలో క్రోమోజోములుగా మారుతుంది), రైబోజోమల్ ఆర్.ఎన్.ఏ. తయారయ్యే ఒకటి లేదా ఎక్కువ కేంద్రకాంశాలు. రైబోజోమ్‌లు కేంద్రకపూర్వ జీవుల్లో 70S, నిజకేంద్రక జీవుల కణద్రవ్యంలో 80S.",
  "c.chloro":"హరితరేణువులు",
  "c.nucleolus":"కేంద్రకాంశం",
  "c.er":"అంతర్జీవ ద్రవ్యజాలం",
  "c.golgi":"గాల్జీ",
  "c.cilia":"శైలికలు",
  "c.centro":"పీఠ దేహం",
  "c.lyso":"లైసోజోమ్‌లు",
  "c.cyto2":"కణ అస్థిపంజరం",
  "q5":"కణ భాగం పేరు చెప్పండి: {d}",
  "s5a":"పనిని కణాంగంతో జతపరచండి",
  "od.rer":"ఎగుమతి ప్రోటీన్లను తయారు చేసే రైబోజోమ్‌లతో కప్పిన త్వచాలు",
  "od.ser":"లిపిడ్లు, స్టెరాయిడ్ హార్మోన్లు తయారు చేసే రైబోజోమ్‌లు లేని నాళికలు",
  "od.golgi":"ప్రోటీన్లను మార్చి, ప్యాక్ చేసి పంపే, గ్లైకోప్రోటీన్లు చేసే బల్లపరుపు దొంతర సంచులు",
  "od.lyso":"అరిగిన భాగాలను జీర్ణం చేసే ఆమ్ల జలవిశ్లేషణ ఎంజైమ్‌ల పుటికలు",
  "od.vac":"టోనోప్లాస్ట్‌తో కూడిన రసంతో నిండిన స్థలం, వృక్ష కణంలో 90 % వరకు",
  "od.mito":"వాయుసహిత శ్వాసక్రియ ఏ.టి.పి. తయారు చేసే క్రిస్టేలున్న రెండు త్వచాల దేహాలు",
  "od.chloro":"కాంతిని గ్రహించే గ్రానా, అవర్ణిక ఉన్న రెండు త్వచాల ప్లాస్టిడ్‌లు",
  "od.ribo":"ప్రోటీన్లు తయారయ్యే ఆర్.ఎన్.ఏ., ప్రోటీన్ల త్వచం లేని రేణువులు",
  "od.centro":"కండెను ఏర్పరచే, లంబకోణంలో తొమ్మిది త్రిక సూక్ష్మనాళికల రెండు స్తంభాలు",
  "od.nucleolus":"రైబోజోమల్ ఆర్.ఎన్.ఏ. తయారయ్యే కేంద్రకం లోపలి దట్టమైన దేహం",
  "os.rer":"జాలంపై రైబోజోమ్‌లు → ప్రోటీన్ సంశ్లేషణ",
  "os.ser":"రైబోజోమ్‌లు లేవు → లిపిడ్ సంశ్లేషణ",
  "os.golgi":"సిస్ వైపు స్వీకరిస్తుంది, ట్రాన్స్ వైపు పంపుతుంది → ప్యాకింగ్",
  "os.lyso":"ఆమ్ల పీహెచ్‌లో చురుకైన జలవిశ్లేషకాలు → కణాంతర జీర్ణక్రియ",
  "os.vac":"టోనోప్లాస్ట్, రసం, స్ఫీతత",
  "os.mito":"క్రిస్టే, మాతృక, సొంత డి.ఎన్.ఏ. → శక్తి కేంద్రం",
  "os.chloro":"గ్రానాగా దొంతర థైలకాయిడ్‌లు → కిరణజన్య సంయోగక్రియ",
  "os.ribo":"70S లేదా 80S, త్వచం లేదు",
  "os.centro":"9 త్రికాల చక్రం; శైలికల పీఠ దేహాలు ఏర్పరుస్తుంది",
  "os.nucleolus":"త్వచం లేదు; ఆర్.ఎన్.ఏ. సంశ్లేషణ",
  "on.rer":"గరుకు అంతర్జీవ ద్రవ్యజాలం",
  "on.ser":"నునుపు అంతర్జీవ ద్రవ్యజాలం",
  "on.golgi":"గాల్జీ సంక్లిష్టం",
  "on.lyso":"లైసోజోమ్",
  "on.vac":"రిక్తిక",
  "on.mito":"మైటోకాండ్రియా",
  "on.chloro":"హరితరేణువు",
  "on.ribo":"రైబోజోమ్",
  "on.centro":"సెంట్రోజోమ్ (సెంట్రియోల్‌లు)",
  "on.nucleolus":"కేంద్రకాంశం",
  "q6":"{x}S రైబోజోమ్ ఏ రెండు ఉపప్రమాణాలతో ఏర్పడుతుంది, ఏ కణాల్లో ఉంటుంది?",
  "s6a":"S (స్వెడ్‌బర్గ్ ప్రమాణం) కణం ఎంత వేగంగా అడుగుకు చేరుతుందో కొలుస్తుంది; ఇది కూడదు",
  "a6.70":"50S + 30S; కేంద్రకపూర్వ జీవులు (మైటోకాండ్రియా, హరితరేణువుల లోపల కూడా)",
  "a6.80":"60S + 40S; నిజకేంద్రక జీవుల కణద్రవ్యం",
  "q7":"ఒక శైలికామయ కణానికి {n} శైలికలు ఉన్నాయి. ప్రతి శైలికలో 2 కేంద్ర సూక్ష్మనాళికల చుట్టూ 9 జంట సూక్ష్మనాళికలు ఉంటాయి. అన్ని శైలికల్లో కలిపి ఎన్ని సూక్ష్మనాళికలు?",
  "s7a":"9 జంటలు = 18, ఇంకా 2 కేంద్ర = శైలికకు 20",
  "a7":"{x} సూక్ష్మనాళికలు",
  "name":"కణ నిర్మాణం, కణాంగాలు",
  "fsub":"ప్రతి జీవి కణాలతో నిర్మితమై ఉంటుంది; వృక్ష, జంతు, బ్యాక్టీరియా కణాలలో కొన్ని భాగాలు ఒకేలా, కొన్ని వేరుగా ఉంటాయి",
  "idea":"కణం జీవానికి ప్రాథమిక ప్రమాణం. కణ త్వచం లోపలికి, బయటికి వెళ్లే వాటిని నియంత్రిస్తుంది, కణద్రవ్యం కణాన్ని నింపుతుంది, కేంద్రకంలో డీఎన్ఏ ఉంటుంది. వృక్ష కణాలకు కణ కవచం, ఒక పెద్ద రిక్తిక కూడా ఉంటాయి (ఆకుపచ్చ భాగాలలో హరితరేణువులు కూడా); బ్యాక్టీరియాకు కేంద్రకం ఉండదు. కణాలను మైక్రోమీటర్లలో కొలుస్తాం: 1 mm = 1000 µm.",
  "p.L":"కణం పొడవు","p.s":"వరుస పొడవు",
  "ex.onion":"🧅 ఉల్లిపొర కణం","ex.cheek":"👄 బుగ్గ కణం","ex.bact":"🦠 బ్యాక్టీరియా, వృక్ష కణం పోలిక","ex.rbc":"🩸 ఎర్ర రక్త కణం",
  "onion.type":"వృక్ష కణం, కేంద్రకం ఉంది","cheek.type":"జంతు కణం, కేంద్రకం ఉంది","bact.type":"బ్యాక్టీరియా: కేంద్రకం లేదు","rbc.type":"కేంద్రకం కోల్పోయిన జంతు కణం",
  "v.type":"కణం రకం","v.N":"వరుసలో కణాలు","v.mm":"కణం పొడవు (mm)",
  "t1.onion":"ఉల్లిపొర: కణ కవచం, కణ త్వచం, కణద్రవ్యం, కేంద్రకం, ఒక పెద్ద రిక్తిక. హరితరేణువులు లేవు: గడ్డ నేల లోపల, వెలుతురుకు దూరంగా పెరుగుతుంది.",
  "t1.cheek":"బుగ్గ కణం: కణ త్వచం, కణద్రవ్యం, కేంద్రకం, మైటోకాండ్రియా ఉంటాయి, కానీ కణ కవచం, పెద్ద రిక్తిక ఉండవు, అందుకే దీని ఆకారం మెత్తగా, క్రమరహితంగా ఉంటుంది.",
  "t1.bact":"బ్యాక్టీరియా: కణ కవచం, త్వచం, కణద్రవ్యం, రైబోసోములు, ఒక డీఎన్ఏ వలయం ఉంటాయి, కానీ కేంద్రకం, మైటోకాండ్రియా ఉండవు. వృక్ష కణం దాదాపు 50 రెట్లు పొడవు.",
  "t1.rbc":"ఎర్ర రక్త కణం: హిమోగ్లోబిన్‌తో నిండిన కణద్రవ్యం చుట్టూ త్వచం. పరిపక్వమయ్యేటప్పుడు కేంద్రకాన్ని కోల్పోతుంది, దాంతో ఆక్సిజన్ మోయడానికి ఎక్కువ చోటు ఉంటుంది; నొక్కినట్లుండే పళ్లెం ఆకారం సన్నని రక్తకేశనాళికలలో వంగి వెళ్తుంది.",
  "t2":"1 mm = 1000 µm, కాబట్టి {s} mm = {um} µm, {um} ÷ {L} ≈ {n} కణాలు వరుసలో పడతాయి.",
  "t3.onion":"అడగండి: ఉల్లిపొరను చూసే ముందు అయోడిన్ లేదా శాఫ్రనిన్ చుక్క ఎందుకు వేస్తాం?",
  "t3.cheek":"ప్రయోగశాల గమనిక: శుభ్రమైన చదునైన టూత్‌పిక్‌తో (ప్రతి విద్యార్థికి కొత్తది) బుగ్గ లోపల మెల్లగా గీకి కణాలు సేకరిస్తారు, తర్వాత మిథిలీన్ బ్లూతో రంగు వేస్తారు.",
  "t3.bact":"అడగండి: బ్యాక్టీరియా, వృక్ష కణం రెండింటిలో ఉండే భాగాలు ఏవి? బ్యాక్టీరియాలో లేని భాగం ఏది?",
  "t3.rbc":"ఒక్క రక్తపు చుక్కలో లక్షల ఎర్ర రక్త కణాలు ఉంటాయి. వాటిని లెక్కించడం ప్రయోగశాల రక్త పరీక్ష; ఫలితంపై సందేహాలు వైద్యుడిని అడగాలి.",
  "t4":"పరిమాణం పరిశీలన: {L} µm = {mm} mm, అంటే 2 µm బ్యాక్టీరియా పొడవుకు దాదాపు {k} రెట్లు.",
  "und.cm":"{c} సెం.మీ = {v} mm",
  "c.wall":"కణ కవచం","c.mem":"త్వచం","c.nuc":"కేంద్రకం","c.vac":"రిక్తిక","c.cyto":"కణద్రవ్యం","c.mito":"మైటోకాండ్రియా","c.ribo":"రైబోసోములు","c.dna":"డీఎన్ఏ వలయం","c.flag":"కశాభం","c.hb":"హిమోగ్లోబిన్","c.plant":"వృక్ష కణం","c.row":"వరుసలో కణాలు",
  "r.n":"{s} mm లో {n} కణాలు","r.L":"ఒక కణం ≈ {L} µm",
  "q1":"బోర్డుపై: {L} µm పొడవైన కణాలు {s} mm పొడవునా వరుసగా ఉన్నాయి. వరుసలో దాదాపు ఎన్ని కణాలు ఉన్నాయి?","a1":"దాదాపు {n} కణాలు",
  "q2":"ఒక బుగ్గ కణం {L} µm వెడల్పు. మిల్లీమీటర్లలో అది ఎంత?","a2":"{v} mm",
  "q3":"ఎర్ర రక్త కణాలు దాదాపు 7.5 µm వెడల్పు. {d} mm లో పక్కపక్కనే దాదాపు ఎన్ని పడతాయి?","a3":"దాదాపు {n} కణాలు",
  "q4":"ఉల్లి కణం {L} µm పొడవు, ఒక బ్యాక్టీరియా {b} µm పొడవు. ఉల్లి కణం ఎన్ని రెట్లు పొడవు?","s4a":"రెండు పొడవులూ µm లోనే ఉన్నాయి, కాబట్టి నేరుగా భాగించండి","a4":"{k} రెట్లు పొడవు"
 },
 ta:{
  "sw.see.onion":"நுண்ணோக்கியில் ஒரு வெங்காயத் தோல் செல்லைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.cheek":"நுண்ணோக்கியில் கன்னத்தின் உட்புறத்திலிருந்து சுரண்டி எடுத்த ஒரு செல்லைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.bact":"நுண்ணோக்கியில் ஒரு பாக்டீரியத்தை (ஒரே ஒரு செல்லால் ஆன கிருமி) பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.rbc":"நுண்ணோக்கியில் ஓர் இரத்தச் சிவப்பணுவைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.leafcell":"நுண்ணோக்கியில் பச்சை இலையின் உள்ளே உள்ள ஒரு செல்லைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.trachea":"நுண்ணோக்கியில் மூச்சுக்குழலின் உட்புறப் படலத்திலிருந்து ஒரு செல்லைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.see.any":"நுண்ணோக்கியில் ஒரு செல்லைப் பார்க்கிறோம். அதன் நீளம் {L} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.idea":"சுவர் செங்கற்களால் கட்டப்படுவது போல, ஒவ்வொரு உயிரினமும் <b>செல்களால்</b> ஆனது. பெரும்பாலான செல்களுக்கு ஒரு மெல்லிய தோல் (சவ்வு), உள்ளே ஒரு கூழ் (சைட்டோபிளாசம்), ஒரு கட்டுப்பாட்டு மையம் (<b>உட்கரு</b>) உண்டு.","sw.p.onion":"இந்தத் தாவர செல்லுக்கு உறுதியான செல்சுவரும் பெரிய நீர்ப்பையும் (நுண்குமிழ்) உண்டு, ஆனால் பச்சைப் பகுதிகள் இல்லை: வெங்காயம் இருட்டில் வளர்கிறது.","sw.p.cheek":"இந்த விலங்கு செல்லுக்குச் செல்சுவர் இல்லை, எனவே அதன் வடிவம் மென்மையாகவும் ஒழுங்கற்றதாகவும் உள்ளது.","sw.p.bact":"பாக்டீரியத்துக்கு <b>உட்கரு இல்லை</b>: அதன் டி.என்.ஏ. (செல்லின் அறிவுறுத்தல்கள்) ஒரு வளையமாக மிதக்கிறது.","sw.p.rbc":"ஆக்சிஜனைச் சுமக்கும் சிவப்புப் பொருளுக்கு (ஹீமோகுளோபின்) அதிக இடம் தர, இந்த செல் <b>தன் உட்கருவை இழந்துவிட்டது</b>.","sw.p.leafcell":"இந்தத் தாவர செல்லுக்குச் செல்சுவரும் பல பச்சைப் <b>பசுங்கணிகங்களும்</b> உண்டு; அவை சூரிய ஒளியிலிருந்து உணவு தயாரிக்கின்றன.","sw.p.trachea":"இந்த செல்லில் <b>குறுயிழைகள்</b> எனப்படும் சிறிய அசையும் முடிகள் உள்ளன; அவை தூசியையும் சளியையும் மேலே, மூச்சுக்குழலுக்கு வெளியே தள்ளுகின்றன.","sw.row":"{s} mm நீள வரிசையில் எத்தனை அடங்கும்? முதலில், {s} × 1000 = {um} µm. பிறகு {um} ÷ {L} ≈ <b>{n} செல்கள்</b>.","sw.less":"ஒன்றுக்கும் குறைவு: இந்த செல் வரிசையை விட நீளமானது.","sw.try":"முயன்று பாருங்கள்: செல்லின் நீள நகர்த்தியைக் குறைத்து, \"வரிசையில் செல்கள்\" அளவுகோலில் அதிக செல்கள் அடங்குவதைப் பாருங்கள்.",
  "ex.leafcell":"🌿 ஆய்வகத்தில் இலை செல்லின் நுண்ணுறுப்புகள்",
  "ex.trachea":"🫁 மூச்சுக்குழலை மூடும் குறுயிழை செல்",
  "leafcell.type":"பசுங்கணிகங்கள் உள்ள தாவர செல்",
  "trachea.type":"குறுயிழைகள் உள்ள விலங்கு செல்",
  "t1.leafcell":"இலை (இலையிடைத்திசு) செல்: செல்சுவர், சவ்வு, டோனோபிளாஸ்ட்டால் சூழப்பட்ட பெரிய மைய நுண்குமிழ், பல பசுங்கணிகங்கள், நியூக்ளியோலஸுடன் உட்கரு, அக பிளாஸ்மா வலை, கோல்கை உறுப்புகள், மைட்டோகாண்ட்ரியா. ஒவ்வொரு பசுங்கணிகத்துக்கும் இரட்டைச் சவ்வு, ஸ்ட்ரோமாவில் தைலக்காய்டு அடுக்குகள் (கிரானா), சொந்த டி.என்.ஏ., 70S ரைபோசோம்கள் உண்டு.",
  "t1.trachea":"மூச்சுக்குழலின் குறுயிழை செல்: குறுயிழைகள் (9 + 2 நுண்குழல்கள்) அசைந்து சளியையும் தூசியையும் மேலே தள்ளுகின்றன; ஒவ்வொன்றும் சென்ட்ரியோல் போன்ற அடிப்படை உடலத்திலிருந்து (9 மும்மைகள்) வளர்கிறது. ரைபோசோம்கள் உள்ள சொரசொரப்பான அக பிளாஸ்மா வலை, கோல்கை உறுப்புகள், செரிமான நொதிகள் நிறைந்த லைசோசோம்கள், மைட்டோகாண்ட்ரியா, நுண்குழல்களும் நுண்ணிழைகளுமான செல் சட்டகமும் இதில் உள்ளன.",
  "t3.leafcell":"அகச்சவ்வு அமைப்பு: சொரசொரப்பான அக பிளாஸ்மா வலை (ரைபோசோம்களுடன்) புரதங்களையும், மென்மையானது லிப்பிடுகளையும் உருவாக்குகின்றன; கோல்கை அவற்றைப் பொதிந்து அனுப்புகிறது (சிஸ் பக்கம் உள்ளே, டிரான்ஸ் பக்கம் வெளியே); லைசோசோம்கள் நீராற்பகுப்பு நொதிகளுடைய கோல்கைப் பைகள்; நுண்குமிழ்கள் சாற்றைச் சேமித்து செல்லை விறைப்பாக வைக்கின்றன. மைட்டோகாண்ட்ரியாவும் கணிகங்களும் இதன் பகுதிகள் அல்ல.",
  "t3.trachea":"கேளுங்கள்: புகைப்பவர்கள் ஏன் அதிகம் இருமுகிறார்கள்? (புகை குறுயிழைகளை மெதுவாக்கும் அல்லது கொல்லும், அதனால் சளி அகற்றப்படுவதில்லை.) விலங்கு செல்களில் செங்கோணத்தில் இரண்டு சென்ட்ரியோல்கள் உள்ள சென்ட்ரோசோம் உண்டு; பெரும்பாலான தாவர செல்களில் இல்லை.",
  "t5":"செல் கொள்கை: எல்லாத் தாவரங்களும் விலங்குகளும் செல்களாலும் அவற்றின் விளைபொருள்களாலும் ஆனவை என்று ஷ்லீடன், ஷ்வான் கூறினர்; ஒவ்வொரு செல்லும் முன்பே உள்ள செல்லிலிருந்தே தோன்றுகிறது (ஓம்னிஸ் செல்லுலா எ செல்லுலா) என்று விர்ஷோ சேர்த்தார். புரோகேரியோட்டுகளுக்கு (பாக்டீரியா) சவ்வுசூழ் உட்கருவும் நுண்ணுறுப்புகளும் இல்லை; யூகேரியோட்டுகளுக்கு உண்டு.",
  "t6":"திரவ மொசைக் மாதிரி (சிங்கர், நிக்கல்சன், 1972): சவ்வு அரைத்திரவ லிப்பிடு இரட்டை அடுக்கு, அதில் புரதங்கள், சில குறுக்காக (உள்ளமைந்தவை), சில மேற்பரப்பில் (புறப்பரப்பு), பக்கவாட்டில் நகர்கின்றன. தாவரச் சுவரில் முதன்மைச் சுவர், இரண்டாம் நிலைச் சுவர், செல்களுக்கு இடையே கால்சியம் பெக்டேட் நடு அடுக்கு உண்டு; பிளாஸ்மோடெஸ்மாட்டா அண்டை செல்களை இணைக்கின்றன.",
  "t7":"உட்கரு: துளைகள் உள்ள இரட்டை உட்கரு உறை, ஹிஸ்டோன் புரதங்களில் சுற்றப்பட்ட டி.என்.ஏ. ஆன குரோமாட்டின் (பகுப்பின்போது குரோமோசோம்கள் ஆகிறது), ரைபோசோம் ஆர்.என்.ஏ. உருவாகும் ஒன்று அல்லது பல நியூக்ளியோலஸ்கள். ரைபோசோம்கள் புரோகேரியோட்டுகளில் 70S, யூகேரியோட்டுகளின் சைட்டோபிளாசத்தில் 80S.",
  "c.chloro":"பசுங்கணிகங்கள்",
  "c.nucleolus":"நியூக்ளியோலஸ்",
  "c.er":"அக பிளாஸ்மா வலை",
  "c.golgi":"கோல்கை",
  "c.cilia":"குறுயிழைகள்",
  "c.centro":"அடிப்படை உடலம்",
  "c.lyso":"லைசோசோம்கள்",
  "c.cyto2":"செல் சட்டகம்",
  "q5":"செல்லின் பகுதியைக் கூறுக: {d}",
  "s5a":"பணியை நுண்ணுறுப்புடன் பொருத்துக",
  "od.rer":"ஏற்றுமதிப் புரதங்களை உருவாக்கும் ரைபோசோம்கள் மூடிய சவ்வுகள்",
  "od.ser":"லிப்பிடுகளையும் ஸ்டீராய்டு ஹார்மோன்களையும் உருவாக்கும் ரைபோசோம் இல்லாத குழல்கள்",
  "od.golgi":"புரதங்களை மாற்றி, பொதிந்து அனுப்பி, கிளைக்கோபுரதங்களை உருவாக்கும் தட்டையான அடுக்குப் பைகள்",
  "od.lyso":"தேய்ந்த பகுதிகளைச் செரிக்கும் அமில நீராற்பகுப்பு நொதிகள் உள்ள பைகள்",
  "od.vac":"டோனோபிளாஸ்ட்டால் சூழப்பட்ட சாறு நிறைந்த இடம், தாவர செல்லின் 90 % வரை",
  "od.mito":"காற்றுள்ள சுவாசம் ஏ.டி.பி. உருவாக்கும் கிரிஸ்டேகள் உள்ள இரட்டைச் சவ்வு உடலங்கள்",
  "od.chloro":"ஒளியைப் பிடிக்கும் கிரானா, ஸ்ட்ரோமா உள்ள இரட்டைச் சவ்வுக் கணிகங்கள்",
  "od.ribo":"புரதங்கள் உருவாகும் ஆர்.என்.ஏ., புரதத்தாலான சவ்வில்லாத் துகள்கள்",
  "od.centro":"கதிர்க்கோலை அமைக்கும், செங்கோணத்தில் ஒன்பது மும்மை நுண்குழல்களின் இரண்டு உருளைகள்",
  "od.nucleolus":"ரைபோசோம் ஆர்.என்.ஏ. உருவாகும் உட்கருவின் உள்ளே உள்ள அடர்ந்த உடலம்",
  "os.rer":"வலையில் ரைபோசோம்கள் → புரதச் சேர்க்கை",
  "os.ser":"ரைபோசோம் இல்லை → லிப்பிடு சேர்க்கை",
  "os.golgi":"சிஸ் பக்கம் பெறுகிறது, டிரான்ஸ் அனுப்புகிறது → பொதிதல்",
  "os.lyso":"அமில பிஹெச்சில் இயங்கும் நீராற்பகுப்பிகள் → செல்லுள் செரிமானம்",
  "os.vac":"டோனோபிளாஸ்ட், சாறு, விறைப்பு",
  "os.mito":"கிரிஸ்டே, மேட்ரிக்ஸ், சொந்த டி.என்.ஏ. → ஆற்றல் நிலையம்",
  "os.chloro":"கிரானாவாக அடுக்கிய தைலக்காய்டுகள் → ஒளிச்சேர்க்கை",
  "os.ribo":"70S அல்லது 80S, சவ்வு இல்லை",
  "os.centro":"9 மும்மைகளின் சக்கரம்; குறுயிழைகளின் அடிப்படை உடலங்களை உருவாக்கும்",
  "os.nucleolus":"சவ்வால் சூழப்படவில்லை; ஆர்.என்.ஏ. சேர்க்கை",
  "on.rer":"சொரசொரப்பான அக பிளாஸ்மா வலை",
  "on.ser":"மென்மையான அக பிளாஸ்மா வலை",
  "on.golgi":"கோல்கை உறுப்பு",
  "on.lyso":"லைசோசோம்",
  "on.vac":"நுண்குமிழ்",
  "on.mito":"மைட்டோகாண்ட்ரியா",
  "on.chloro":"பசுங்கணிகம்",
  "on.ribo":"ரைபோசோம்",
  "on.centro":"சென்ட்ரோசோம் (சென்ட்ரியோல்கள்)",
  "on.nucleolus":"நியூக்ளியோலஸ்",
  "q6":"{x}S ரைபோசோம் எந்த இரண்டு துணையலகுகளால் ஆனது, எந்த செல்களில் காணப்படுகிறது?",
  "s6a":"S (ஸ்வெட்பர்க் அலகு) துகள் எவ்வளவு வேகமாகப் படிகிறது என்பதை அளக்கிறது; இது கூட்டப்படுவதில்லை",
  "a6.70":"50S + 30S; புரோகேரியோட்டுகள் (மைட்டோகாண்ட்ரியா, பசுங்கணிகங்களின் உள்ளேயும்)",
  "a6.80":"60S + 40S; யூகேரியோட்டுகளின் சைட்டோபிளாசம்",
  "q7":"ஒரு குறுயிழை செல்லில் {n} குறுயிழைகள் உள்ளன. ஒவ்வொன்றிலும் 2 மைய நுண்குழல்களைச் சுற்றி 9 இரட்டை நுண்குழல்கள் உள்ளன. எல்லாக் குறுயிழைகளிலும் மொத்தம் எத்தனை நுண்குழல்கள்?",
  "s7a":"9 இரட்டைகள் = 18, கூடுதலாக 2 மைய = குறுயிழைக்கு 20",
  "a7":"{x} நுண்குழல்கள்",
  "name":"செல் அமைப்பும் நுண்ணுறுப்புகளும்",
  "fsub":"ஒவ்வொரு உயிரினமும் செல்களால் ஆனது; தாவர, விலங்கு, பாக்டீரியா செல்களில் சில பகுதிகள் ஒன்றாகவும் சில வேறாகவும் உள்ளன",
  "idea":"செல் உயிரின் அடிப்படை அலகு. செல் சவ்வு உள்ளே செல்வதையும் வெளியே வருவதையும் கட்டுப்படுத்துகிறது, சைட்டோபிளாசம் செல்லை நிரப்புகிறது, உட்கருவில் டிஎன்ஏ உள்ளது. தாவர செல்களில் செல் சுவரும் பெரிய நுண்குமிழும் உண்டு (பச்சைப் பகுதிகளில் பசுங்கணிகங்களும்); பாக்டீரியாவுக்கு உட்கரு இல்லை. செல்களை மைக்ரோமீட்டரில் அளக்கிறோம்: 1 mm = 1000 µm.",
  "p.L":"செல்லின் நீளம்","p.s":"வரிசையின் நீளம்",
  "ex.onion":"🧅 வெங்காயத் தோல் செல்","ex.cheek":"👄 கன்னச் செல்","ex.bact":"🦠 பாக்டீரியாவும் தாவர செல்லும்","ex.rbc":"🩸 இரத்தச் சிவப்பணு",
  "onion.type":"தாவர செல், உட்கரு உண்டு","cheek.type":"விலங்கு செல், உட்கரு உண்டு","bact.type":"பாக்டீரியா: உட்கரு இல்லை","rbc.type":"உட்கருவை இழந்த விலங்கு செல்",
  "v.type":"செல்லின் வகை","v.N":"வரிசையில் செல்கள்","v.mm":"செல்லின் நீளம் (mm)",
  "t1.onion":"வெங்காயத் தோல்: செல் சுவர், செல் சவ்வு, சைட்டோபிளாசம், உட்கரு, ஒரு பெரிய நுண்குமிழ். பசுங்கணிகம் இல்லை: குமிழ் மண்ணுக்குள், ஒளியின்றி வளர்கிறது.",
  "t1.cheek":"கன்னச் செல்: செல் சவ்வு, சைட்டோபிளாசம், உட்கரு, மைட்டோகாண்ட்ரியா உண்டு, ஆனால் செல் சுவரும் பெரிய நுண்குமிழும் இல்லை, எனவே அதன் வடிவம் மென்மையாகவும் ஒழுங்கற்றதாகவும் உள்ளது.",
  "t1.bact":"பாக்டீரியா: செல் சுவர், சவ்வு, சைட்டோபிளாசம், ரைபோசோம்கள், ஒரு டிஎன்ஏ வளையம் உண்டு, ஆனால் உட்கருவும் மைட்டோகாண்ட்ரியாவும் இல்லை. தாவர செல் ஏறக்குறைய 50 மடங்கு நீளமானது.",
  "t1.rbc":"இரத்தச் சிவப்பணு: ஹீமோகுளோபின் நிறைந்த சைட்டோபிளாசத்தைச் சுற்றி ஒரு சவ்வு. முதிர்ச்சியடையும்போது உட்கருவை இழக்கிறது, அதனால் ஆக்சிஜனைச் சுமக்க அதிக இடம் கிடைக்கிறது; குழிந்த தட்டு வடிவம் குறுகிய தந்துகிகளில் வளைந்து செல்ல உதவுகிறது.",
  "t2":"1 mm = 1000 µm, எனவே {s} mm = {um} µm, {um} ÷ {L} ≈ {n} செல்கள் வரிசையில் அடங்கும்.",
  "t3.onion":"கேளுங்கள்: வெங்காயத் தோலைப் பார்க்கும் முன் அயோடின் அல்லது சாஃப்ரனின் துளி ஏன் சேர்க்கிறோம்?",
  "t3.cheek":"ஆய்வக் குறிப்பு: சுத்தமான தட்டையான பல் குச்சியால் (ஒவ்வொரு மாணவருக்கும் புதியது) கன்னத்தின் உட்புறத்தை மெதுவாகச் சுரண்டிச் செல்களை எடுத்து, மெத்திலீன் நீலத்தால் சாயமேற்றுகிறோம்.",
  "t3.bact":"கேளுங்கள்: பாக்டீரியாவுக்கும் தாவர செல்லுக்கும் பொதுவான பகுதிகள் எவை? பாக்டீரியாவில் இல்லாத பகுதி எது?",
  "t3.rbc":"ஒரு துளி இரத்தத்தில் லட்சக்கணக்கான சிவப்பணுக்கள் உள்ளன. அவற்றை எண்ணுவது ஆய்வக இரத்தப் பரிசோதனை; முடிவு பற்றிய கேள்விகளை மருத்துவரிடம் கேளுங்கள்.",
  "t4":"அளவுச் சோதனை: {L} µm = {mm} mm, அதாவது 2 µm பாக்டீரியாவின் நீளத்தின் ஏறக்குறைய {k} மடங்கு.",
  "und.cm":"{c} செ.மீ = {v} mm",
  "c.wall":"செல் சுவர்","c.mem":"சவ்வு","c.nuc":"உட்கரு","c.vac":"நுண்குமிழ்","c.cyto":"சைட்டோபிளாசம்","c.mito":"மைட்டோகாண்ட்ரியா","c.ribo":"ரைபோசோம்கள்","c.dna":"டிஎன்ஏ வளையம்","c.flag":"கசையிழை","c.hb":"ஹீமோகுளோபின்","c.plant":"தாவர செல்","c.row":"வரிசையில் செல்கள்",
  "r.n":"{s} mm இல் {n} செல்கள்","r.L":"ஒரு செல் ≈ {L} µm",
  "q1":"பலகையில்: {L} µm நீளமுள்ள செல்கள் {s} mm நீளத்தில் ஒன்றன்பின் ஒன்றாக உள்ளன. வரிசையில் ஏறக்குறைய எத்தனை செல்கள்?","a1":"ஏறக்குறைய {n} செல்கள்",
  "q2":"ஒரு கன்னச் செல் {L} µm அகலம். அது மில்லிமீட்டரில் எவ்வளவு?","a2":"{v} mm",
  "q3":"இரத்தச் சிவப்பணுக்கள் ஏறக்குறைய 7.5 µm அகலம். {d} mm இல் பக்கம் பக்கமாக ஏறக்குறைய எத்தனை அடங்கும்?","a3":"ஏறக்குறைய {n} செல்கள்",
  "q4":"வெங்காய செல் {L} µm நீளம், ஒரு பாக்டீரியா {b} µm நீளம். வெங்காய செல் எத்தனை மடங்கு நீளமானது?","s4a":"இரண்டு நீளங்களும் µm இல் உள்ளன, எனவே நேரடியாக வகுக்கவும்","a4":"{k} மடங்கு நீளம்"
 },
 kn:{
  "sw.see.onion":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಈರುಳ್ಳಿ ಸಿಪ್ಪೆಯ ಒಂದು ಕೋಶವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.cheek":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಕೆನ್ನೆಯ ಒಳಭಾಗದಿಂದ ಕೆರೆದು ತೆಗೆದ ಒಂದು ಕೋಶವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.bact":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ (ಒಂದೇ ಕೋಶದಿಂದಾದ ರೋಗಾಣು) ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.rbc":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಒಂದು ಕೆಂಪು ರಕ್ತಕಣವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.leafcell":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಹಸಿರು ಎಲೆಯೊಳಗಿನ ಒಂದು ಕೋಶವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.trachea":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಶ್ವಾಸನಾಳದ ಒಳಪದರದ ಒಂದು ಕೋಶವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.see.any":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನಾವು ಒಂದು ಕೋಶವನ್ನು ನೋಡುತ್ತೇವೆ. ಅದರ ಉದ್ದ {L} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.idea":"ಗೋಡೆಯನ್ನು ಇಟ್ಟಿಗೆಗಳಿಂದ ಕಟ್ಟುವಂತೆ, ಪ್ರತಿ ಜೀವಿಯೂ <b>ಕೋಶಗಳಿಂದ</b> ಆಗಿದೆ. ಹೆಚ್ಚಿನ ಕೋಶಗಳಿಗೆ ತೆಳು ಚರ್ಮ (ಪೊರೆ), ಒಳಗೆ ಲೋಳೆ (ಕೋಶದ್ರವ್ಯ) ಮತ್ತು ಒಂದು ನಿಯಂತ್ರಣ ಕೇಂದ್ರ (<b>ಕೋಶಕೇಂದ್ರ</b>) ಇರುತ್ತವೆ.","sw.p.onion":"ಈ ಸಸ್ಯಕೋಶಕ್ಕೆ ಗಟ್ಟಿಯಾದ ಕೋಶಭಿತ್ತಿ ಮತ್ತು ದೊಡ್ಡ ನೀರಿನ ಚೀಲ (ರಸದಾನಿ) ಕೂಡ ಇವೆ, ಆದರೆ ಹಸಿರು ಭಾಗಗಳಿಲ್ಲ: ಈರುಳ್ಳಿ ಕತ್ತಲಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ.","sw.p.cheek":"ಈ ಪ್ರಾಣಿಕೋಶಕ್ಕೆ ಕೋಶಭಿತ್ತಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಆಕಾರ ಮೃದು ಮತ್ತು ಅಸಮವಾಗಿದೆ.","sw.p.bact":"ಬ್ಯಾಕ್ಟೀರಿಯಂಗೆ <b>ಕೋಶಕೇಂದ್ರ ಇಲ್ಲ</b>: ಅದರ ಡಿ.ಎನ್.ಎ. (ಕೋಶದ ಸೂಚನೆಗಳು) ಒಂದು ಉಂಗುರದಂತೆ ತೇಲುತ್ತದೆ.","sw.p.rbc":"ಆಮ್ಲಜನಕ ಸಾಗಿಸುವ ಕೆಂಪು ವಸ್ತುವಿಗೆ (ಹಿಮೋಗ್ಲೋಬಿನ್) ಹೆಚ್ಚು ಜಾಗ ಮಾಡಲು ಈ ಕೋಶ <b>ತನ್ನ ಕೋಶಕೇಂದ್ರವನ್ನು ಕಳೆದುಕೊಂಡಿದೆ</b>.","sw.p.leafcell":"ಈ ಸಸ್ಯಕೋಶಕ್ಕೆ ಕೋಶಭಿತ್ತಿ ಮತ್ತು ಅನೇಕ ಹಸಿರು <b>ಹರಿತ್ತಿಲೇಖಗಳು</b> ಇವೆ; ಅವು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ.","sw.p.trachea":"ಈ ಕೋಶಕ್ಕೆ <b>ಸೀಲಿಯಾ</b> ಎಂಬ ಪುಟ್ಟ ಬಡಿಯುವ ಕೂದಲುಗಳಿವೆ; ಅವು ಧೂಳು ಮತ್ತು ಲೋಳೆಯನ್ನು ಮೇಲಕ್ಕೆ, ಶ್ವಾಸನಾಳದಿಂದ ಹೊರಗೆ ಗುಡಿಸುತ್ತವೆ.","sw.row":"{s} mm ಉದ್ದದ ಸಾಲಿನಲ್ಲಿ ಎಷ್ಟು ಹಿಡಿಯುತ್ತವೆ? ಮೊದಲು, {s} × 1000 = {um} µm. ನಂತರ {um} ÷ {L} ≈ <b>{n} ಕೋಶಗಳು</b>.","sw.less":"ಒಂದಕ್ಕಿಂತ ಕಡಿಮೆ: ಈ ಕೋಶ ಸಾಲಿಗಿಂತ ಉದ್ದವಾಗಿದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕೋಶದ ಉದ್ದದ ಸ್ಲೈಡರ್ ಚಿಕ್ಕದು ಮಾಡಿ, \"ಸಾಲಿನಲ್ಲಿ ಕೋಶಗಳು\" ಅಳತೆಪಟ್ಟಿಯಲ್ಲಿ ಹೆಚ್ಚು ಕೋಶಗಳು ಹಿಡಿಯುವುದನ್ನು ನೋಡಿ.",
  "ex.leafcell":"🌿 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಎಲೆ ಕೋಶದ ಕೋಶಾಂಗಗಳು",
  "ex.trachea":"🫁 ಶ್ವಾಸನಾಳವನ್ನು ಆವರಿಸುವ ಸೀಲಿಯಾಯುಕ್ತ ಕೋಶ",
  "leafcell.type":"ಹರಿತ್ತಿಲೇಖಗಳಿರುವ ಸಸ್ಯ ಕೋಶ",
  "trachea.type":"ಸೀಲಿಯಾಗಳಿರುವ ಪ್ರಾಣಿ ಕೋಶ",
  "t1.leafcell":"ಎಲೆ (ಪತ್ರಮಧ್ಯಕ) ಕೋಶ: ಕೋಶಭಿತ್ತಿ, ಪೊರೆ, ಟೋನೋಪ್ಲಾಸ್ಟ್‌ನಿಂದ ಆವೃತವಾದ ದೊಡ್ಡ ಕೇಂದ್ರ ರಸದಾನಿ, ಅನೇಕ ಹರಿತ್ತಿಲೇಖಗಳು, ಕೇಂದ್ರಕಾಣು ಇರುವ ಕೋಶಕೇಂದ್ರ, ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ, ಗಾಲ್ಜಿ ಕಾಯಗಳು ಮತ್ತು ಮೈಟೋಕಾಂಡ್ರಿಯಾ. ಪ್ರತಿ ಹರಿತ್ತಿಲೇಖಕ್ಕೆ ಎರಡು ಪೊರೆಗಳು, ಸ್ಟ್ರೋಮಾದಲ್ಲಿ ಥೈಲಕಾಯ್ಡ್ ರಾಶಿಗಳು (ಗ್ರಾನಾ), ಸ್ವಂತ ಡಿ.ಎನ್.ಎ. ಮತ್ತು 70S ರೈಬೋಸೋಮ್‌ಗಳು ಇವೆ.",
  "t1.trachea":"ಶ್ವಾಸನಾಳದ ಸೀಲಿಯಾಯುಕ್ತ ಕೋಶ: ಸೀಲಿಯಾಗಳು (9 + 2 ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳು) ಬಡಿದು ಲೋಳೆ ಮತ್ತು ಧೂಳನ್ನು ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತವೆ; ಪ್ರತಿಯೊಂದೂ ಸೆಂಟ್ರಿಯೋಲ್‌ನಂತಹ ತಳ ಕಾಯದಿಂದ (9 ತ್ರಿವಳಿ) ಬೆಳೆಯುತ್ತದೆ. ರೈಬೋಸೋಮ್ ಇರುವ ಒರಟು ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ, ಗಾಲ್ಜಿ ಕಾಯಗಳು, ಜೀರ್ಣ ಕಿಣ್ವಗಳ ಲೈಸೋಸೋಮ್‌ಗಳು, ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಮತ್ತು ಸೂಕ್ಷ್ಮನಳಿಕೆ, ಸೂಕ್ಷ್ಮತಂತುಗಳ ಕೋಶಾಸ್ಥಿಪಂಜರವೂ ಇವೆ.",
  "t3.leafcell":"ಅಂತಃಪೊರೆ ವ್ಯವಸ್ಥೆ: ಒರಟು ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ (ರೈಬೋಸೋಮ್ ಸಹಿತ) ಪ್ರೋಟೀನ್, ನಯವಾದದ್ದು ಲಿಪಿಡ್ ತಯಾರಿಸುತ್ತವೆ; ಗಾಲ್ಜಿ ಅವುಗಳನ್ನು ಪ್ಯಾಕ್ ಮಾಡಿ ಕಳುಹಿಸುತ್ತದೆ (ಸಿಸ್ ಮುಖ ಒಳಗೆ, ಟ್ರಾನ್ಸ್ ಮುಖ ಹೊರಗೆ); ಲೈಸೋಸೋಮ್‌ಗಳು ಜಲವಿಭಜಕ ಕಿಣ್ವಗಳ ಗಾಲ್ಜಿ ಕೋಶಕಗಳು; ರಸದಾನಿಗಳು ರಸ ಸಂಗ್ರಹಿಸಿ ಕೋಶವನ್ನು ಬಿಗಿಯಾಗಿಡುತ್ತವೆ. ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಮತ್ತು ಲವಕಗಳು ಇದರ ಭಾಗವಲ್ಲ.",
  "t3.trachea":"ಕೇಳಿ: ಧೂಮಪಾನಿಗಳು ಹೆಚ್ಚು ಕೆಮ್ಮುವುದೇಕೆ? (ಹೊಗೆ ಸೀಲಿಯಾಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ ಅಥವಾ ಕೊಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ ಲೋಳೆ ಸ್ವಚ್ಛವಾಗುವುದಿಲ್ಲ.) ಪ್ರಾಣಿ ಕೋಶಗಳಲ್ಲಿ ಲಂಬಕೋನದಲ್ಲಿ ಎರಡು ಸೆಂಟ್ರಿಯೋಲ್‌ಗಳಿರುವ ಸೆಂಟ್ರೋಸೋಮ್ ಇದೆ; ಹೆಚ್ಚಿನ ಸಸ್ಯ ಕೋಶಗಳಲ್ಲಿ ಇಲ್ಲ.",
  "t5":"ಕೋಶ ಸಿದ್ಧಾಂತ: ಎಲ್ಲಾ ಸಸ್ಯಗಳು ಮತ್ತು ಪ್ರಾಣಿಗಳು ಕೋಶಗಳು ಮತ್ತು ಅವುಗಳ ಉತ್ಪನ್ನಗಳಿಂದ ಆಗಿವೆ ಎಂದು ಶ್ಲೀಡನ್ ಮತ್ತು ಶ್ವಾನ್ ಹೇಳಿದರು; ಪ್ರತಿ ಕೋಶವೂ ಮೊದಲೇ ಇದ್ದ ಕೋಶದಿಂದ ಬರುತ್ತದೆ (ಓಮ್ನಿಸ್ ಸೆಲ್ಯುಲಾ ಎ ಸೆಲ್ಯುಲಾ) ಎಂದು ವಿರ್ಚೋ ಸೇರಿಸಿದರು. ಆದಿಕೋಶಿಗಳಿಗೆ (ಬ್ಯಾಕ್ಟೀರಿಯಾ) ಪೊರೆಯಿಂದ ಆವೃತ ಕೋಶಕೇಂದ್ರ, ಕೋಶಾಂಗಗಳಿಲ್ಲ; ನೈಜಕೋಶಿಗಳಿಗೆ ಇವೆ.",
  "t6":"ದ್ರವ ಮೊಸಾಯಿಕ್ ಮಾದರಿ (ಸಿಂಗರ್ ಮತ್ತು ನಿಕೋಲ್ಸನ್, 1972): ಪೊರೆ ಅರೆದ್ರವ ಲಿಪಿಡ್ ದ್ವಿಪದರ, ಅದರಲ್ಲಿ ಪ್ರೋಟೀನ್‌ಗಳು, ಕೆಲವು ಅಡ್ಡಲಾಗಿ (ಅಂತರ್ಗತ), ಕೆಲವು ಮೇಲ್ಮೈಯಲ್ಲಿ (ಬಾಹ್ಯ), ಪಕ್ಕಕ್ಕೆ ಚಲಿಸುತ್ತವೆ. ಸಸ್ಯ ಭಿತ್ತಿಯಲ್ಲಿ ಪ್ರಾಥಮಿಕ ಭಿತ್ತಿ, ದ್ವಿತೀಯ ಭಿತ್ತಿ ಮತ್ತು ಕೋಶಗಳ ನಡುವೆ ಕ್ಯಾಲ್ಸಿಯಂ ಪೆಕ್ಟೇಟ್‌ನ ಮಧ್ಯಪದರ ಇವೆ; ಪ್ಲಾಸ್ಮೋಡೆಸ್ಮಾಟಾ ನೆರೆಯ ಕೋಶಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ.",
  "t7":"ಕೋಶಕೇಂದ್ರ: ರಂಧ್ರಗಳಿರುವ ಎರಡು ಪದರದ ಕೇಂದ್ರ ಪೊರೆ, ಹಿಸ್ಟೋನ್ ಪ್ರೋಟೀನ್‌ಗಳ ಮೇಲೆ ಸುತ್ತಿದ ಡಿ.ಎನ್.ಎ. ಆದ ಕ್ರೊಮ್ಯಾಟಿನ್ (ವಿಭಜನೆಯಲ್ಲಿ ವರ್ಣತಂತುಗಳಾಗುತ್ತದೆ), ರೈಬೋಸೋಮಲ್ ಆರ್.ಎನ್.ಎ. ತಯಾರಾಗುವ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಕೇಂದ್ರಕಾಣುಗಳು. ರೈಬೋಸೋಮ್‌ಗಳು ಆದಿಕೋಶಿಗಳಲ್ಲಿ 70S, ನೈಜಕೋಶಿಗಳ ಕೋಶದ್ರವ್ಯದಲ್ಲಿ 80S.",
  "c.chloro":"ಹರಿತ್ತಿಲೇಖಗಳು",
  "c.nucleolus":"ಕೇಂದ್ರಕಾಣು",
  "c.er":"ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ",
  "c.golgi":"ಗಾಲ್ಜಿ",
  "c.cilia":"ಸೀಲಿಯಾಗಳು",
  "c.centro":"ತಳ ಕಾಯ",
  "c.lyso":"ಲೈಸೋಸೋಮ್‌ಗಳು",
  "c.cyto2":"ಕೋಶಾಸ್ಥಿಪಂಜರ",
  "q5":"ಕೋಶದ ಭಾಗ ಹೆಸರಿಸಿ: {d}",
  "s5a":"ಕೆಲಸವನ್ನು ಕೋಶಾಂಗದೊಂದಿಗೆ ಹೊಂದಿಸಿ",
  "od.rer":"ರಫ್ತು ಪ್ರೋಟೀನ್ ತಯಾರಿಸುವ ರೈಬೋಸೋಮ್‌ಗಳಿಂದ ಆವೃತ ಪೊರೆಗಳು",
  "od.ser":"ಲಿಪಿಡ್ ಮತ್ತು ಸ್ಟೀರಾಯ್ಡ್ ಹಾರ್ಮೋನ್ ತಯಾರಿಸುವ ರೈಬೋಸೋಮ್ ಇಲ್ಲದ ನಳಿಕೆಗಳು",
  "od.golgi":"ಪ್ರೋಟೀನ್‌ಗಳನ್ನು ಬದಲಿಸಿ, ಪ್ಯಾಕ್ ಮಾಡಿ ಕಳುಹಿಸುವ, ಗ್ಲೈಕೋಪ್ರೋಟೀನ್ ರೂಪಿಸುವ ಚಪ್ಪಟೆ ರಾಶಿ ಚೀಲಗಳು",
  "od.lyso":"ಸವೆದ ಭಾಗಗಳನ್ನು ಜೀರ್ಣಿಸುವ ಆಮ್ಲ ಜಲವಿಭಜಕ ಕಿಣ್ವಗಳ ಕೋಶಕಗಳು",
  "od.vac":"ಟೋನೋಪ್ಲಾಸ್ಟ್‌ನಿಂದ ಆವೃತ ರಸ ತುಂಬಿದ ಸ್ಥಳ, ಸಸ್ಯ ಕೋಶದ 90 % ವರೆಗೆ",
  "od.mito":"ವಾಯುವಿಕ ಉಸಿರಾಟ ಎ.ಟಿ.ಪಿ. ತಯಾರಿಸುವ ಕ್ರಿಸ್ಟೆಗಳಿರುವ ಎರಡು ಪೊರೆಯ ಕಾಯಗಳು",
  "od.chloro":"ಬೆಳಕನ್ನು ಹಿಡಿಯುವ ಗ್ರಾನಾ, ಸ್ಟ್ರೋಮಾ ಇರುವ ಎರಡು ಪೊರೆಯ ಲವಕಗಳು",
  "od.ribo":"ಪ್ರೋಟೀನ್ ನಿರ್ಮಾಣವಾಗುವ ಆರ್.ಎನ್.ಎ. ಮತ್ತು ಪ್ರೋಟೀನ್‌ನ ಪೊರೆರಹಿತ ಕಣಗಳು",
  "od.centro":"ತಕಲಿಯನ್ನು ಸಂಘಟಿಸುವ, ಲಂಬಕೋನದಲ್ಲಿರುವ ಒಂಬತ್ತು ತ್ರಿವಳಿ ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳ ಎರಡು ಸಿಲಿಂಡರ್‌ಗಳು",
  "od.nucleolus":"ರೈಬೋಸೋಮಲ್ ಆರ್.ಎನ್.ಎ. ತಯಾರಾಗುವ ಕೋಶಕೇಂದ್ರದೊಳಗಿನ ದಟ್ಟ ಕಾಯ",
  "os.rer":"ಜಾಲದ ಮೇಲೆ ರೈಬೋಸೋಮ್ → ಪ್ರೋಟೀನ್ ಸಂಶ್ಲೇಷಣೆ",
  "os.ser":"ರೈಬೋಸೋಮ್ ಇಲ್ಲ → ಲಿಪಿಡ್ ಸಂಶ್ಲೇಷಣೆ",
  "os.golgi":"ಸಿಸ್ ಮುಖ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಟ್ರಾನ್ಸ್ ಕಳುಹಿಸುತ್ತದೆ → ಪ್ಯಾಕಿಂಗ್",
  "os.lyso":"ಆಮ್ಲ ಪಿಎಚ್‌ನಲ್ಲಿ ಸಕ್ರಿಯ ಜಲವಿಭಜಕಗಳು → ಕೋಶದೊಳಗಿನ ಜೀರ್ಣಕ್ರಿಯೆ",
  "os.vac":"ಟೋನೋಪ್ಲಾಸ್ಟ್, ರಸ, ಬಿಗಿತ",
  "os.mito":"ಕ್ರಿಸ್ಟೆ, ಮ್ಯಾಟ್ರಿಕ್ಸ್, ಸ್ವಂತ ಡಿ.ಎನ್.ಎ. → ಶಕ್ತಿ ಕೇಂದ್ರ",
  "os.chloro":"ಗ್ರಾನಾವಾಗಿ ರಾಶಿಯಾದ ಥೈಲಕಾಯ್ಡ್‌ಗಳು → ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ",
  "os.ribo":"70S ಅಥವಾ 80S, ಪೊರೆ ಇಲ್ಲ",
  "os.centro":"9 ತ್ರಿವಳಿಗಳ ಚಕ್ರ; ಸೀಲಿಯಾಗಳ ತಳ ಕಾಯ ರೂಪಿಸುತ್ತದೆ",
  "os.nucleolus":"ಪೊರೆಯಿಂದ ಆವೃತವಲ್ಲ; ಆರ್.ಎನ್.ಎ. ಸಂಶ್ಲೇಷಣೆ",
  "on.rer":"ಒರಟು ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ",
  "on.ser":"ನಯವಾದ ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ",
  "on.golgi":"ಗಾಲ್ಜಿ ಸಂಕೀರ್ಣ",
  "on.lyso":"ಲೈಸೋಸೋಮ್",
  "on.vac":"ರಸದಾನಿ",
  "on.mito":"ಮೈಟೋಕಾಂಡ್ರಿಯಾ",
  "on.chloro":"ಹರಿತ್ತಿಲೇಖ",
  "on.ribo":"ರೈಬೋಸೋಮ್",
  "on.centro":"ಸೆಂಟ್ರೋಸೋಮ್ (ಸೆಂಟ್ರಿಯೋಲ್‌ಗಳು)",
  "on.nucleolus":"ಕೇಂದ್ರಕಾಣು",
  "q6":"{x}S ರೈಬೋಸೋಮ್ ಯಾವ ಎರಡು ಉಪಘಟಕಗಳಿಂದ ಆಗಿದೆ, ಯಾವ ಕೋಶಗಳಲ್ಲಿ ಕಂಡುಬರುತ್ತದೆ?",
  "s6a":"S (ಸ್ವೆಡ್‌ಬರ್ಗ್ ಘಟಕ) ಕಣ ಎಷ್ಟು ವೇಗವಾಗಿ ತಳ ಸೇರುತ್ತದೆ ಎಂದು ಅಳೆಯುತ್ತದೆ; ಇದು ಕೂಡುವುದಿಲ್ಲ",
  "a6.70":"50S + 30S; ಆದಿಕೋಶಿಗಳು (ಮೈಟೋಕಾಂಡ್ರಿಯಾ, ಹರಿತ್ತಿಲೇಖಗಳ ಒಳಗೂ)",
  "a6.80":"60S + 40S; ನೈಜಕೋಶಿಗಳ ಕೋಶದ್ರವ್ಯ",
  "q7":"ಒಂದು ಸೀಲಿಯಾಯುಕ್ತ ಕೋಶಕ್ಕೆ {n} ಸೀಲಿಯಾಗಳಿವೆ. ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಕೇಂದ್ರ ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳ ಸುತ್ತ 9 ಜೋಡಿ ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳಿವೆ. ಎಲ್ಲಾ ಸೀಲಿಯಾಗಳಲ್ಲಿ ಒಟ್ಟು ಎಷ್ಟು ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳು?",
  "s7a":"9 ಜೋಡಿ = 18, ಜೊತೆಗೆ 2 ಕೇಂದ್ರ = ಪ್ರತಿ ಸೀಲಿಯಾಗೆ 20",
  "a7":"{x} ಸೂಕ್ಷ್ಮನಳಿಕೆಗಳು",
  "name":"ಜೀವಕೋಶದ ರಚನೆ ಮತ್ತು ಕೋಶಾಂಗಗಳು",
  "fsub":"ಪ್ರತಿ ಜೀವಿಯೂ ಜೀವಕೋಶಗಳಿಂದ ಆಗಿದೆ; ಸಸ್ಯ, ಪ್ರಾಣಿ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಕೋಶಗಳಲ್ಲಿ ಕೆಲವು ಭಾಗಗಳು ಒಂದೇ, ಕೆಲವು ಬೇರೆ",
  "idea":"ಜೀವಕೋಶ ಜೀವದ ಮೂಲ ಘಟಕ. ಕೋಶಪೊರೆ ಒಳಗೆ ಹೋಗುವುದನ್ನೂ ಹೊರಗೆ ಬರುವುದನ್ನೂ ನಿಯಂತ್ರಿಸುತ್ತದೆ, ಕೋಶದ್ರವ್ಯ ಕೋಶವನ್ನು ತುಂಬುತ್ತದೆ, ಕೋಶಕೇಂದ್ರದಲ್ಲಿ ಡಿಎನ್ಎ ಇರುತ್ತದೆ. ಸಸ್ಯಕೋಶಗಳಿಗೆ ಕೋಶಭಿತ್ತಿ ಮತ್ತು ದೊಡ್ಡ ರಸದಾನಿಯೂ ಇವೆ (ಹಸಿರು ಭಾಗಗಳಲ್ಲಿ ಹರಿತ್ತಿಲವಕಗಳೂ); ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಕೋಶಕೇಂದ್ರವಿಲ್ಲ. ಕೋಶಗಳನ್ನು ಮೈಕ್ರೋಮೀಟರ್‌ನಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ: 1 mm = 1000 µm.",
  "p.L":"ಕೋಶದ ಉದ್ದ","p.s":"ಸಾಲಿನ ಉದ್ದ",
  "ex.onion":"🧅 ಈರುಳ್ಳಿ ಸಿಪ್ಪೆಯ ಕೋಶ","ex.cheek":"👄 ಕೆನ್ನೆಯ ಕೋಶ","ex.bact":"🦠 ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಸಸ್ಯಕೋಶ","ex.rbc":"🩸 ಕೆಂಪು ರಕ್ತಕಣ",
  "onion.type":"ಸಸ್ಯಕೋಶ, ಕೋಶಕೇಂದ್ರ ಇದೆ","cheek.type":"ಪ್ರಾಣಿಕೋಶ, ಕೋಶಕೇಂದ್ರ ಇದೆ","bact.type":"ಬ್ಯಾಕ್ಟೀರಿಯಾ: ಕೋಶಕೇಂದ್ರ ಇಲ್ಲ","rbc.type":"ಕೋಶಕೇಂದ್ರ ಕಳೆದುಕೊಂಡ ಪ್ರಾಣಿಕೋಶ",
  "v.type":"ಕೋಶದ ಬಗೆ","v.N":"ಸಾಲಿನಲ್ಲಿ ಕೋಶಗಳು","v.mm":"ಕೋಶದ ಉದ್ದ (mm)",
  "t1.onion":"ಈರುಳ್ಳಿ ಸಿಪ್ಪೆ: ಕೋಶಭಿತ್ತಿ, ಕೋಶಪೊರೆ, ಕೋಶದ್ರವ್ಯ, ಕೋಶಕೇಂದ್ರ ಮತ್ತು ದೊಡ್ಡ ರಸದಾನಿ. ಹರಿತ್ತಿಲವಕಗಳಿಲ್ಲ: ಗಡ್ಡೆ ಮಣ್ಣಿನೊಳಗೆ, ಬೆಳಕಿನಿಂದ ದೂರ ಬೆಳೆಯುತ್ತದೆ.",
  "t1.cheek":"ಕೆನ್ನೆಯ ಕೋಶ: ಕೋಶಪೊರೆ, ಕೋಶದ್ರವ್ಯ, ಕೋಶಕೇಂದ್ರ ಮತ್ತು ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಇವೆ, ಆದರೆ ಕೋಶಭಿತ್ತಿ ಮತ್ತು ದೊಡ್ಡ ರಸದಾನಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಆಕಾರ ಮೃದು ಮತ್ತು ಅನಿಯಮಿತ.",
  "t1.bact":"ಬ್ಯಾಕ್ಟೀರಿಯಾ: ಕೋಶಭಿತ್ತಿ, ಪೊರೆ, ಕೋಶದ್ರವ್ಯ, ರೈಬೋಸೋಮ್‌ಗಳು ಮತ್ತು ಡಿಎನ್ಎ ಉಂಗುರ ಇವೆ, ಆದರೆ ಕೋಶಕೇಂದ್ರ ಮತ್ತು ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಇಲ್ಲ. ಸಸ್ಯಕೋಶ ಸುಮಾರು 50 ಪಟ್ಟು ಉದ್ದ.",
  "t1.rbc":"ಕೆಂಪು ರಕ್ತಕಣ: ಹಿಮೋಗ್ಲೋಬಿನ್ ತುಂಬಿದ ಕೋಶದ್ರವ್ಯದ ಸುತ್ತ ಪೊರೆ. ಪಕ್ವವಾಗುವಾಗ ಕೋಶಕೇಂದ್ರವನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಇದರಿಂದ ಆಮ್ಲಜನಕ ಸಾಗಿಸಲು ಹೆಚ್ಚು ಜಾಗ ಸಿಗುತ್ತದೆ; ತಗ್ಗಿದ ತಟ್ಟೆಯ ಆಕಾರ ಕಿರಿದಾದ ಲೋಮನಾಳಗಳಲ್ಲಿ ಬಾಗಿ ಸಾಗಲು ನೆರವಾಗುತ್ತದೆ.",
  "t2":"1 mm = 1000 µm, ಆದ್ದರಿಂದ {s} mm = {um} µm, ಮತ್ತು {um} ÷ {L} ≈ {n} ಕೋಶಗಳು ಸಾಲಿನಲ್ಲಿ ಹಿಡಿಸುತ್ತವೆ.",
  "t3.onion":"ಕೇಳಿ: ಈರುಳ್ಳಿ ಸಿಪ್ಪೆಯನ್ನು ನೋಡುವ ಮೊದಲು ಅಯೋಡಿನ್ ಅಥವಾ ಸಫ್ರಾನಿನ್ ಹನಿಯನ್ನು ಏಕೆ ಹಾಕುತ್ತೇವೆ?",
  "t3.cheek":"ಪ್ರಯೋಗಾಲಯ ಟಿಪ್ಪಣಿ: ಸ್ವಚ್ಛ ಚಪ್ಪಟೆ ಟೂತ್‌ಪಿಕ್‌ನಿಂದ (ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಹೊಸದು) ಕೆನ್ನೆಯ ಒಳಭಾಗವನ್ನು ನಿಧಾನವಾಗಿ ಕೆರೆದು ಕೋಶಗಳನ್ನು ತೆಗೆದು, ಮಿಥಿಲೀನ್ ನೀಲಿಯಿಂದ ಬಣ್ಣ ಹಾಕುತ್ತೇವೆ.",
  "t3.bact":"ಕೇಳಿ: ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಸಸ್ಯಕೋಶ ಎರಡರಲ್ಲೂ ಇರುವ ಭಾಗಗಳು ಯಾವುವು? ಬ್ಯಾಕ್ಟೀರಿಯಾದಲ್ಲಿ ಇಲ್ಲದ ಭಾಗ ಯಾವುದು?",
  "t3.rbc":"ಒಂದು ಹನಿ ರಕ್ತದಲ್ಲಿ ಲಕ್ಷಾಂತರ ಕೆಂಪು ರಕ್ತಕಣಗಳಿವೆ. ಅವುಗಳ ಎಣಿಕೆ ಪ್ರಯೋಗಾಲಯದ ರಕ್ತ ಪರೀಕ್ಷೆ; ಫಲಿತಾಂಶದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ವೈದ್ಯರಿಗೆ ಕೇಳಿ.",
  "t4":"ಗಾತ್ರದ ಪರಿಶೀಲನೆ: {L} µm = {mm} mm, ಅಂದರೆ 2 µm ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಉದ್ದದ ಸುಮಾರು {k} ಪಟ್ಟು.",
  "und.cm":"{c} ಸೆಂ.ಮೀ = {v} mm",
  "c.wall":"ಕೋಶಭಿತ್ತಿ","c.mem":"ಪೊರೆ","c.nuc":"ಕೋಶಕೇಂದ್ರ","c.vac":"ರಸದಾನಿ","c.cyto":"ಕೋಶದ್ರವ್ಯ","c.mito":"ಮೈಟೋಕಾಂಡ್ರಿಯಾ","c.ribo":"ರೈಬೋಸೋಮ್‌ಗಳು","c.dna":"ಡಿಎನ್ಎ ಉಂಗುರ","c.flag":"ಕಶಾಂಗ","c.hb":"ಹಿಮೋಗ್ಲೋಬಿನ್","c.plant":"ಸಸ್ಯಕೋಶ","c.row":"ಸಾಲಿನಲ್ಲಿ ಕೋಶಗಳು",
  "r.n":"{s} mm ನಲ್ಲಿ {n} ಕೋಶಗಳು","r.L":"ಒಂದು ಕೋಶ ≈ {L} µm",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} µm ಉದ್ದದ ಕೋಶಗಳು {s} mm ಉದ್ದಕ್ಕೂ ಒಂದರ ನಂತರ ಒಂದು ಇವೆ. ಸಾಲಿನಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಕೋಶಗಳಿವೆ?","a1":"ಸುಮಾರು {n} ಕೋಶಗಳು",
  "q2":"ಒಂದು ಕೆನ್ನೆಯ ಕೋಶ {L} µm ಅಗಲ. ಮಿಲಿಮೀಟರ್‌ನಲ್ಲಿ ಅದು ಎಷ್ಟು?","a2":"{v} mm",
  "q3":"ಕೆಂಪು ರಕ್ತಕಣಗಳು ಸುಮಾರು 7.5 µm ಅಗಲ. {d} mm ನಲ್ಲಿ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಹಿಡಿಸುತ್ತವೆ?","a3":"ಸುಮಾರು {n} ಕೋಶಗಳು",
  "q4":"ಈರುಳ್ಳಿ ಕೋಶ {L} µm ಉದ್ದ, ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಾ {b} µm ಉದ್ದ. ಈರುಳ್ಳಿ ಕೋಶ ಎಷ್ಟು ಪಟ್ಟು ಉದ್ದ?","s4a":"ಎರಡೂ ಉದ್ದಗಳು µm ನಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ನೇರವಾಗಿ ಭಾಗಿಸಿ","a4":"{k} ಪಟ್ಟು ಉದ್ದ"
 }
},
kw:{
  en:{law:["golgi","lysosome","centriole","centrosome","endoplasmic reticulum","nucleolus","fluid mosaic","organelle","cell structure","cell wall","cell membrane","plasma membrane","vacuole","cytoplasm","nucleus","plant cell","animal cell","prokaryot","eukaryot"],
    ex:{leafcell:["leaf cell", "golgi", "endoplasmic", "fluid mosaic", "nucleolus", "grana"],trachea:[  "centriole", "centrosome", "lysosome", "basal body"],onion:["onion peel cell","onion cell","onion"],cheek:["cheek cell","cheek"],bact:["bacterium","prokaryot","plant cell"],rbc:["red blood cell","red blood cells","red cell","erythrocyte"]},
    param:{L:["cell"],s:["row"]},
    cb:["golgi","lysosome","centriole","centrosome","endoplasmic reticulum","nucleolus","fluid mosaic","organelle","cell structure","cell wall","cell membrane","plasma membrane","vacuole","cytoplasm","plant cell","animal cell","structure of a cell","parts of a cell"]},
  es:{law:["golgi","lisosoma","centriolo","centrosoma","retículo endoplásmico","nucléolo","mosaico fluido","orgánulo","estructura celular","pared celular","membrana celular","vacuola","citoplasma","núcleo","célula vegetal","célula animal","procariota","eucariota"],
    ex:{leafcell:["célula de hoja", "golgi", "retículo endoplásmico", "mosaico fluido", "nucléolo"],trachea:[  "centriolo", "centrosoma", "lisosoma"],onion:["cebolla"],cheek:["mejilla","célula bucal"],bact:["bacteria frente","procariota","célula vegetal"],rbc:["glóbulo rojo","glóbulos rojos","eritrocito"]},
    param:{L:["célula"],s:["fila"]},
    cb:["golgi","lisosoma","centriolo","centrosoma","retículo endoplásmico","nucléolo","mosaico fluido","orgánulo","estructura celular","pared celular","membrana celular","vacuola","citoplasma","célula vegetal","célula animal","partes de la célula"]},
  hi:{law:["गॉल्जी","लयनकाय","तारककेंद्र","अंतर्द्रव्यी जालिका","केंद्रिक","तरल मोज़ेक","कोशिकांग","कोशिका की संरचना","कोशिका संरचना","कोशिका भित्ति","कोशिका झिल्ली","रिक्तिका","कोशिकाद्रव्य","केंद्रक","केन्द्रक","पादप कोशिका","जंतु कोशिका"],
    ex:{leafcell:["पत्ती कोशिका", "पत्ती की कोशिका", "गॉल्जी", "अंतर्द्रव्यी जालिका", "केंद्रिक", "तरल मोज़ेक"],trachea:[ "तारककेंद्र", "तारककाय", "लयनकाय"],onion:["प्याज़","प्याज"],cheek:["गाल"],bact:["जीवाणु"],rbc:["लाल रक्त कणिका","लाल रक्त कोशिका"]},
    param:{L:["कोशिका की लंबाई"],s:["पंक्ति"]},
    cb:["गॉल्जी","लयनकाय","तारककेंद्र","अंतर्द्रव्यी जालिका","केंद्रिक","तरल मोज़ेक","कोशिकांग","कोशिका की संरचना","कोशिका संरचना","कोशिका भित्ति","कोशिका झिल्ली","रिक्तिका","कोशिकाद्रव्य","पादप कोशिका","जंतु कोशिका"]},
  te:{law:["గాల్జీ","లైసోజోమ్","సెంట్రియోల్","సెంట్రోజోమ్","అంతర్జీవ ద్రవ్యజాల","కేంద్రకాంశ","ద్రవ మొజాయిక్","కణాంగ","కణ నిర్మాణ","కణ కవచ","కణ త్వచ","రిక్తిక","కణద్రవ్య","కేంద్రక","వృక్ష కణ","జంతు కణ"],
    ex:{leafcell:["ఆకు కణ", "గాల్జీ", "అంతర్జీవ ద్రవ్యజాల", "కేంద్రకాంశ", "ద్రవ మొజాయిక్"],trachea:[ "సెంట్రియోల్", "సెంట్రోజోమ్", "లైసోజోమ్"],onion:["ఉల్లి"],cheek:["బుగ్గ"],bact:["బ్యాక్టీరియా","జీవాణువు"],rbc:["ఎర్ర రక్త కణ"]},
    param:{L:["కణం పొడవు"],s:["వరుస"]},
    cb:["గాల్జీ","లైసోజోమ్","సెంట్రియోల్","సెంట్రోజోమ్","అంతర్జీవ ద్రవ్యజాల","కేంద్రకాంశ","ద్రవ మొజాయిక్","కణాంగ","కణ నిర్మాణ","కణ కవచ","కణ త్వచ","రిక్తిక","కణద్రవ్య","వృక్ష కణ","జంతు కణ"]},
  ta:{law:["கோல்கை","லைசோசோம்","சென்ட்ரியோல்","சென்ட்ரோசோம்","அக பிளாஸ்மா வலை","நியூக்ளியோலஸ்","திரவ மொசைக்","நுண்ணுறுப்பு","செல் அமைப்பு","செல் சுவர்","செல் சவ்வு","நுண்குமிழ்","சைட்டோபிளாசம்","உட்கரு","தாவர செல்","விலங்கு செல்"],
    ex:{leafcell:["இலை செல்", "கோல்கை", "அக பிளாஸ்மா வலை", "நியூக்ளியோலஸ்", "திரவ மொசைக்"],trachea:[ "சென்ட்ரியோல்", "சென்ட்ரோசோம்", "லைசோசோம்"],onion:["வெங்காய"],cheek:["கன்ன"],bact:["பாக்டீரியா"],rbc:["சிவப்பணு","சிவப்பு இரத்த அணு"]},
    param:{L:["செல்லின் நீளம்"],s:["வரிசை"]},
    cb:["கோல்கை","லைசோசோம்","சென்ட்ரியோல்","சென்ட்ரோசோம்","அக பிளாஸ்மா வலை","நியூக்ளியோலஸ்","திரவ மொசைக்","நுண்ணுறுப்பு","செல் அமைப்பு","செல் சுவர்","செல் சவ்வு","நுண்குமிழ்","சைட்டோபிளாசம்","தாவர செல்","விலங்கு செல்"]},
  kn:{law:["ಗಾಲ್ಜಿ","ಲೈಸೋಸೋಮ್","ಸೆಂಟ್ರಿಯೋಲ್","ಸೆಂಟ್ರೋಸೋಮ್","ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ","ಕೇಂದ್ರಕಾಣು","ದ್ರವ ಮೊಸಾಯಿಕ್","ಕೋಶಾಂಗ","ಜೀವಕೋಶದ ರಚನೆ","ಕೋಶಭಿತ್ತಿ","ಕೋಶ ಭಿತ್ತಿ","ಕೋಶಪೊರೆ","ರಸದಾನಿ","ಕೋಶದ್ರವ್ಯ","ಕೋಶಕೇಂದ್ರ","ಸಸ್ಯಕೋಶ","ಪ್ರಾಣಿಕೋಶ"],
    ex:{leafcell:["ಎಲೆ ಕೋಶ", "ಗಾಲ್ಜಿ", "ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ", "ಕೇಂದ್ರಕಾಣು", "ದ್ರವ ಮೊಸಾಯಿಕ್"],trachea:[ "ಸೆಂಟ್ರಿಯೋಲ್", "ಸೆಂಟ್ರೋಸೋಮ್", "ಲೈಸೋಸೋಮ್"],onion:["ಈರುಳ್ಳಿ"],cheek:["ಕೆನ್ನೆ"],bact:["ಬ್ಯಾಕ್ಟೀರಿಯಾ"],rbc:["ಕೆಂಪು ರಕ್ತಕಣ","ಕೆಂಪು ರಕ್ತ ಕಣ"]},
    param:{L:["ಕೋಶದ ಉದ್ದ"],s:["ಸಾಲು"]},
    cb:["ಗಾಲ್ಜಿ","ಲೈಸೋಸೋಮ್","ಸೆಂಟ್ರಿಯೋಲ್","ಸೆಂಟ್ರೋಸೋಮ್","ಅಂತರ್ದ್ರವ್ಯ ಜಾಲ","ಕೇಂದ್ರಕಾಣು","ದ್ರವ ಮೊಸಾಯಿಕ್","ಕೋಶಾಂಗ","ಜೀವಕೋಶದ ರಚನೆ","ಕೋಶಭಿತ್ತಿ","ಕೋಶ ಭಿತ್ತಿ","ಕೋಶಪೊರೆ","ರಸದಾನಿ","ಕೋಶದ್ರವ್ಯ","ಸಸ್ಯಕೋಶ","ಪ್ರಾಣಿಕೋಶ"]}
}
});
})(window.TB);
