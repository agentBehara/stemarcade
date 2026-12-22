// Genetic Engineering & GM Crops — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='gmo', tx=TB.tr(ID);
// Cut and paste: a gene of G base pairs is joined into a plasmid (vector) of V bp → recombinant DNA of L = V + G bp.
// A restriction enzyme reads a site of k bases; in DNA with random bases such a site turns up about once every 4^k bases → L ÷ 4^k sites.
const H=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const pw=k=>'4'+String(k).split('').map(d=>SUP[d]||d).join('');
const BACT={insulin:1}, ANIM={cow:1,ada:1};   // host: bacterium, animal/human cell, else a plant cell
TB.topic({
id:ID, subj:'bio', ord:38, short:'L = V + G, n ≈ L ÷ 4ᵏ',
hint:[],
route:[{kw:'gm',s:12}],
formula:'L = V + G,  n ≈ L ÷ 4ᵏ',
params:{ G:{l:'p.G',u:'bp',min:300,max:6000,step:10}, V:{l:'p.V',u:'bp',min:2000,max:12000,step:100}, k:{l:'p.k',u:'',min:4,max:8,step:1} },
examples:[
  {id:'cotton',set:{G:3500,V:10000,k:6}},
  {id:'insulin',set:{G:330,V:4400,k:6}},
  {id:'rice',set:{G:2700,V:9000,k:8}},
  {id:'brinjal',set:{G:1800,V:8000,k:4}},
  {id:'tobacco',set:{G:500,V:10000,k:6}},
  {id:'cow',set:{G:2000,V:7000,k:6}},
  {id:'ada',set:{G:1100,V:8000,k:6}}
],
calc(p){ const G=Math.max(1,+p.G||1), V=Math.max(1,+p.V||1), k=clamp(Math.round(+p.k||6),1,12), L=V+G, P=Math.pow(4,k);
  return {G,V,k,L,P,s:L/P,sV:V/P,f:G/L*100}; },
vals(p,r,ex){ return [[tx('p.G'),fmt(r.G)+' bp'],[tx('p.V'),fmt(r.V)+' bp'],[tx('v.L'),fmt(r.L)+' bp ('+fmt(r.L/1000,2)+' kb)'],[tx('v.f'),fmt(r.f,1)+' %'],
  [tx('v.P'),pw(r.k)+' = '+fmt(r.P)+' bp'],[tx('v.s'),fmt(r.s,2)],[tx('v.sV'),fmt(r.sV,2)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], id=ex.id, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={G:fmt(r.G),V:fmt(r.V),L:fmt(r.L),f:fmt(r.f,1),k:r.k,pw:pw(r.k),P:fmt(r.P),s:fmt(r.s,2)};
  out.push(S('i.'+id)+' '+S('gene',v));
  out.push(S('idea'));
  out.push(S('ring',v));
  out.push(S('cut',v)+' '+S(r.s<1?'few':'many'));
  out.push(S('e.'+id)+(id==='cotton'||id==='rice'||id==='brinjal'?' '+S('debate'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{g:fmt(r.G),v:fmt(r.V),L:fmt(r.L),kb:fmt(r.L/1000,2)}),tx('t2',{k:r.k,P:fmt(r.P),s:fmt(r.s,2)}),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, ph=fin?3.99:(t%10)/2.5, st=Math.floor(ph), f=ph-st;
  sky(c,W,H0);
  // ground strip: cotton field, insulin factory, lunch table, vegetable market
  const gy=470;
  c.fillStyle={cotton:'#558b2f',insulin:'#78909c',rice:'#8d6e63',brinjal:'#a1887f',tobacco:'#689f38',cow:'#9ccc65',ada:'#b0bec5'}[id]; rr(c,20,gy,580,56,10); c.fill();
  for(let i=0;i<9;i++){ const x=50+i*62, y=gy+26;
    if(id==='cotton'){ c.strokeStyle='#33691e'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+18); c.lineTo(x,y-6); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y-10,8,0,7); c.arc(x+7,y-4,6,0,7); c.fill(); }
    else if(id==='insulin'){ if(i%3===0){ c.fillStyle='#cfd8dc'; rr(c,x-14,gy-40,40,80,10); c.fill(); c.strokeStyle='#546e7a'; c.lineWidth=2; c.stroke(); c.fillStyle='rgba(255,193,7,'+(0.4+0.3*Math.sin(t*2+i))+')'; rr(c,x-10,gy-10,32,46,6); c.fill(); } }
    else if(id==='rice'){ if(i%2===0){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(x+10,y-6,22,0,Math.PI); c.fill(); c.fillStyle='#ffc107'; for(let q=0;q<7;q++){ c.beginPath(); c.ellipse(x-4+q*5,y-8+H(q+i)*4,3,1.6,0.4,0,7); c.fill(); } } }
    else if(id==='tobacco'){ c.strokeStyle='#33691e'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+18); c.lineTo(x,y-14); c.stroke(); c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(x-9,y-2,10,5,0.5,0,7); c.ellipse(x+9,y-8,10,5,-0.5,0,7); c.fill(); }
    else if(id==='cow'){ if(i%3===1){ c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(x,y-6,24,13,0,0,7); c.fill(); c.fillStyle='#424242'; c.beginPath(); c.arc(x-6,y-8,5,0,7); c.fill(); c.fillStyle='#fafafa'; c.beginPath(); c.arc(x+24,y-14,8,0,7); c.fill(); c.fillRect(x-16,y+4,4,12); c.fillRect(x+12,y+4,4,12); } }
    else if(id==='ada'){ if(i%3===0){ c.fillStyle='#eceff1'; rr(c,x-20,y-14,52,30,4); c.fill(); c.fillStyle='#ef5350'; c.fillRect(x+2,y-10,8,22); c.fillRect(x-5,y-3,22,8); } }
    else { c.fillStyle='#6d4c41'; rr(c,x-20,y-4,46,24,4); c.fill(); c.fillStyle='#6a1b9a'; c.beginPath(); c.ellipse(x-4,y-8,11,6,-0.3,0,7); c.ellipse(x+12,y-9,11,6,0.3,0,7); c.fill(); c.fillStyle='#43a047'; c.fillRect(x-14,y-12,4,4); } }
  // the plasmid ring: vector (blue) + gene (gold) at the top
  const cx=250, cy=262, R=clamp(85+r.L/12000*75,85,160), ga=clamp(2*Math.PI*r.G/r.L,0.12,5), top=-Math.PI/2;
  c.lineCap='butt'; c.lineWidth=16;
  c.strokeStyle='#42a5f5'; c.beginPath(); if(st===0) c.arc(cx,cy,R,0,2*Math.PI); else c.arc(cx,cy,R,top+ga/2,top+2*Math.PI-ga/2); c.stroke();
  const gOff=st===1?(1-f)*Math.min(110,cy-R-50):0;
  c.strokeStyle='#ffb300';
  if(st>0){ c.beginPath(); c.arc(cx,cy-gOff,R,top-ga/2,top+ga/2); c.stroke(); }
  else { const gl=clamp(r.G/r.L*600,24,200), gx=36+Math.sin(t*2)*6; c.lineWidth=12; c.beginPath(); c.moveTo(gx,96); c.lineTo(gx+gl,96); c.stroke(); c.lineWidth=16; }
  // expected recognition sites by chance (red ticks), at most 60 drawn
  const m=Math.min(60,Math.round(r.s)); c.strokeStyle=THEME.force; c.lineWidth=3;
  for(let i=0;i<m;i++){ const a=top+ga/2+0.08+H(i+3)*(2*Math.PI-ga-0.16); c.beginPath(); c.moveTo(cx+Math.cos(a)*(R-12),cy+Math.sin(a)*(R-12)); c.lineTo(cx+Math.cos(a)*(R+12),cy+Math.sin(a)*(R+12)); c.stroke(); }
  // step 0: scissors (the restriction enzyme) close on the top of the ring
  if(st===0){ const sy=cy-R-40+f*30, o=6+Math.abs(Math.sin(t*8))*8; c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(cx-o,sy-22); c.lineTo(cx+o,sy+8); c.moveTo(cx+o,sy-22); c.lineTo(cx-o,sy+8); c.stroke();
    c.beginPath(); c.arc(cx-o-4,sy-26,6,0,7); c.arc(cx+o+4,sy-26,6,0,7); c.stroke(); }
  // step 2: ligase sparkles at the two joints
  if(st===2){ [top-ga/2,top+ga/2].forEach(a=>{ const x=cx+Math.cos(a)*R, y=cy+Math.sin(a)*R, s=6+5*Math.sin(t*10); c.fillStyle=THEME.gold; c.beginPath(); for(let q=0;q<8;q++){ const rr2=q%2?s*0.4:s; c.lineTo(x+Math.cos(q*Math.PI/4)*rr2*1.6,y+Math.sin(q*Math.PI/4)*rr2*1.6); } c.closePath(); c.fill(); }); }
  // the host cell (bacterium for insulin, a plant cell for crops); step 3: a copy of the ring goes in and the cell makes the product
  const hx=510, hy=330, bac=!!BACT[id], ani=!!ANIM[id];
  c.lineWidth=4; c.strokeStyle=bac?'#8bc34a':'#2e7d32'; c.fillStyle=bac?'rgba(139,195,74,0.25)':'rgba(46,125,50,0.22)';
  if(ani){ c.strokeStyle='#ab47bc'; c.fillStyle='rgba(171,71,188,0.18)'; c.beginPath(); c.arc(hx,hy,62,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(171,71,188,0.45)'; c.beginPath(); c.arc(hx+10,hy-6,20,0,7); c.fill(); }
  else if(bac){ rr(c,hx-75,hy-45,150,90,45); c.fill(); c.stroke(); } else { rr(c,hx-70,hy-60,140,120,10); c.fill(); c.stroke(); }
  if(!bac&&!ani){ c.fillStyle='rgba(76,175,80,0.6)'; for(let q=0;q<5;q++){ c.beginPath(); c.ellipse(hx-45+q*22,hy+38-(q%2)*12,7,4,0.3,0,7); c.fill(); } }
  const inside=st===3, mx=inside?cx+(hx-cx)*Math.min(1,f*2):cx, my=inside?cy+(hy-cy)*Math.min(1,f*2):cy;
  if(inside){ c.lineWidth=4; c.strokeStyle='#42a5f5'; c.beginPath(); c.arc(mx,my,16,0,7); c.stroke(); c.strokeStyle='#ffb300'; c.beginPath(); c.arc(mx,my,16,-2,-1.1); c.stroke(); }
  if(inside&&f>0.5){ c.fillStyle=THEME.gold; for(let q=0;q<6;q++){ const a=q*1.05+t, rr2=34+Math.sin(t*3+q)*4; c.beginPath(); c.arc(hx+Math.cos(a)*rr2,hy+Math.sin(a)*rr2*0.7,4,0,7); c.fill(); } }
  label(c,tx(ani?'c.anim.'+id:bac?'c.bact':'c.plant'),ani?hx-20:hx,hy-(bac?62:78),THEME.ink,13);
  if(inside&&f>0.5) label(c,tx('c.prod.'+id),hx,hy+(bac?64:80),THEME.good,13);
  label(c,tx('c.gene')+' '+fmt(r.G)+' bp',st>0?cx:130,st>0?Math.max(64,cy-R-36-gOff):122,'#ffb300',14);
  label(c,tx('c.vec')+' '+fmt(r.V)+' bp',cx,cy+R+26,'#42a5f5',14);
  label(c,'L = '+fmt(r.L)+' bp',cx,cy,THEME.ink,16);
  label(c,tx('c.ex.'+id),470,30,THEME.ink,16);
  // right: readout, the four steps
  readout(c,['L = V + G = '+fmt(r.L)+' bp',pw(r.k)+' = '+fmt(r.P),tx('c.sites',{s:fmt(r.s,2)})],620,12);
  const bx=615, by=130, bw=335, bh=330;
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  for(let i=0;i<4;i++){ const y=by+44+i*76, on=i===st, done=i<st;
    c.fillStyle=on?THEME.gold:done?THEME.good:THEME.muted; c.beginPath(); c.arc(bx+30,y,15,0,7); c.fill();
    c.fillStyle=THEME.panel; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(done?'✔':String(i+1),bx+30,y+1);
    c.fillStyle=on?THEME.ink:THEME.muted; c.font=(on?'800 ':'700 ')+'15px '+CF; c.textAlign='left'; c.fillText(tx('c.s'+(i+1)),bx+54,y,bw-66); }
  c.textBaseline='alphabetic';
  c.fillStyle=THEME.panel; rr(c,bx,by+bh+12,bw,58,12); c.fill();
  c.fillStyle=THEME.force; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.tick',{s:fmt(r.s,1)}),bx+bw/2,by+bh+46,bw-20);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{g:fmt(r.G),v:fmt(r.V),k:r.k}),steps:[`L = ${fmt(r.V)} + ${fmt(r.G)} = ${fmt(r.L)} bp`,`${pw(r.k)} = ${fmt(r.P)}`,`${fmt(r.L)} ÷ ${fmt(r.P)} ≈ ${fmt(r.s,2)}`],ans:tx('a1',{L:fmt(r.L),s:fmt(r.s,2)})};
  const k2=pick([4,5,6,8]), n2=Math.pow(4,k2);
  const q2={q:tx('q2',{k:k2}),steps:[tx('s2a',{k:k2}),`${pw(k2)} = ${fmt(n2)}`],ans:tx('a2',{n:fmt(n2)})};
  const v3=pick([2.7,4.4,5,8]), g3=pick([0.3,1.2,1.8,3.5]), L3=Math.round((v3+g3)*10)/10;
  const q3={q:tx('q3',{g:fmt(g3),v:fmt(v3)}),steps:[`L = ${fmt(v3)} + ${fmt(g3)} = ${fmt(L3)} kb`,`${fmt(L3)} × 1000 = ${fmt(L3*1000)} bp`],ans:tx('a3',{L:fmt(L3*1000)})};
  const n4=pick([3,5,10,20]), L4=n4*4096;
  const q4={q:tx('q4',{L:fmt(L4)}),steps:[`${pw(6)} = 4,096`,`${fmt(L4)} ÷ 4,096 = ${n4}`,tx('s4b',{n:n4,m:n4+1})],ans:tx('a4',{n:n4,m:n4+1})};
  const m5=pick([4,5,6,8]), n5=pick([3,4,5]), P5=Math.pow(m5,n5);
  const q5={q:tx('q5',{m:m5,n:n5}),steps:[`${m5}^${n5}`,`= ${fmt(P5)}`,tx('s5c',{w:4*n5})],ans:tx('a5',{p:fmt(P5),w:4*n5})};
  const k6=pick([0,1,2,3,4,5]);
  const q6={q:tx('q6',{a:tx('ap.'+k6)}),steps:[tx('s6a'),tx('aw.'+k6)],ans:tx('an.'+k6)};
  return [cur,q2,q3,q4,q5,q6];
},
// k: "6-base site", "site of 6 bases"; G and V: lengths in bp or kb, matched in order to the gene / plasmid words (law phrases such as
// "genetic engineering" are blanked first so their gene stem does not count); one length → the nearest word
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  let s=low; (K.strip||[]).forEach(w=>{ let i; while((i=s.indexOf(w))>=0) s=s.slice(0,i)+' '.repeat(w.length)+s.slice(i+w.length); });
  const pos=l=>{ const a=[]; (l||[]).forEach(w=>{ let i=-1; while((i=s.indexOf(w,i+1))>=0) a.push(i); }); return a.sort((u,v)=>u-v); };
  const gP=pos(K.genew), vP=pos(K.vecw), bp=[];
  nums.forEach(n=>{ if(n.kind) return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').replace(/^[\s-]+/,''), b=low.slice(Math.max(0,n.at-22),n.at);
    if((st(a,K.sitew)||(K.siteb||[]).some(w=>b.includes(w)))&&n.v>=4&&n.v<=8&&Number.isInteger(n.v)){ setP('k',n.v); n.kind='used'; return; }
    const kb=st(a,K.kbw), u=kb||st(a,K.bpw); if(u) bp.push([n,n.v*(kb?1000:1)]); });
  const put=(e,k)=>{ setP(k,e[1]); e[0].kind='used'; };
  if(bp.length>=2&&gP.length&&vP.length){ const gFirst=gP[0]<vP[0]; put(bp[0],gFirst?'G':'V'); put(bp[1],gFirst?'V':'G'); }
  else if(bp.length>=2){ const [A,B]=bp[0][1]>=bp[1][1]?[bp[0],bp[1]]:[bp[1],bp[0]]; put(A,'V'); put(B,'G'); }
  else if(bp.length===1){ const at=bp[0][0].at, d=l=>l.length?Math.min(...l.map(i=>Math.abs(i-at))):1e9, dg=d(gP), dv=d(vP);
    if(dg<1e9||dv<1e9) put(bp[0],dg<=dv?'G':'V'); else if(bp[0][1]<2000) put(bp[0],'G'); } },
tests:[
  ["en","Bt cotton by genetic engineering: a 3500 bp gene put into a 10000 bp plasmid, enzyme with a 6-base site","cotton",{"G":3500,"V":10000,"k":6}],
  ["en","human insulin from bacteria: recombinant plasmid of 4400 bp with a 330 bp insulin gene, 6-base recognition site","insulin",{"G":330,"V":4400,"k":6}],
  ["en","golden rice GM crop: 2.7 kb of genes in a 9 kb vector, restriction enzyme with an 8-base site","rice",{"G":2700,"V":9000,"k":8}],
  ["en","pest-resistant Bt brinjal: gene of 1800 bp, plasmid 8000 bp, a 4-base cutter","brinjal",{"G":1800,"V":8000,"k":4}],
  ["es","insulina humana por ingeniería genética: un gen de 330 bp en un plásmido de 4400 bp","insulin",{"G":330,"V":4400}],
  ["hi","बीटी कपास, आनुवंशिक इंजीनियरिंग: 3500 bp का जीन 10000 bp के प्लाज्मिड में","cotton",{"G":3500,"V":10000}],
  ["te","బంగారు బియ్యం జన్యుమార్పిడి పంట: 2700 bp జన్యువు, 9000 bp ప్లాస్మిడ్","rice",{"G":2700,"V":9000}],
  ["ta","பிடி கத்தரி மரபணு மாற்றப் பயிர்: 1800 bp மரபணு, 8000 bp பிளாஸ்மிட்","brinjal",{"G":1800,"V":8000}],
  ["kn","ಬಿಟಿ ಹತ್ತಿ ಕುಲಾಂತರಿ ಬೆಳೆ: 3500 bp ಜೀನ್, 10000 bp ಪ್ಲಾಸ್ಮಿಡ್","cotton",{"G":3500,"V":10000}],
  ["en","RNA interference in tobacco against the nematode Meloidogyne incognita: a 500 bp gene fragment in a 10000 bp plasmid","tobacco",{"G":500,"V":10000}],
  ["en","transgenic cow Rosie with the human alpha-lactalbumin gene of 2000 bp in a 7000 bp construct","cow",{"G":2000,"V":7000}],
  ["en","gene therapy for ADA deficiency: a 1100 bp ADA gene in an 8000 bp vector put into lymphocytes","ada",{"G":1100,"V":8000}],
  ["es","interferencia por RNA en el tabaco contra el nematodo Meloidogyne: fragmento de 500 bp en un plásmido de 10000 bp","tobacco",{"G":500,"V":10000}],
  ["es","vaca transgénica Rosie con el gen humano de la alfa-lactoalbúmina, 2000 bp en un vector de 7000 bp","cow",{"G":2000,"V":7000}],
  ["es","terapia génica para la deficiencia de ADA: un gen de 1100 bp en un vector de 8000 bp","ada",{"G":1100,"V":8000}],
  ["hi","तंबाकू में सूत्रकृमि के विरुद्ध आरएनए अंतरक्षेप: 500 bp का जीन खंड, 10000 bp का प्लाज्मिड","tobacco",{"G":500,"V":10000}],
  ["hi","पारजीनी गाय रोज़ी: मानव अल्फ़ा-लैक्टएल्ब्यूमिन जीन 2000 bp, 7000 bp वाहक","cow",{"G":2000,"V":7000}],
  ["hi","एडीए की कमी के लिए जीन चिकित्सा: 1100 bp जीन, 8000 bp वाहक","ada",{"G":1100,"V":8000}],
  ["te","పొగాకులో నులిపురుగుకు వ్యతిరేకంగా ఆర్ఎన్ఏ జోక్యం: 500 bp జన్యు భాగం, 10000 bp ప్లాస్మిడ్","tobacco",{"G":500,"V":10000}],
  ["te","జన్యుమార్పిడి ఆవు రోసీ: మానవ ఆల్ఫా-లాక్టాల్బుమిన్ జన్యువు 2000 bp, 7000 bp వాహకం","cow",{"G":2000,"V":7000}],
  ["te","ఏడీఏ లోపానికి జన్యు చికిత్స: 1100 bp జన్యువు, 8000 bp వాహకం","ada",{"G":1100,"V":8000}],
  ["ta","புகையிலையில் நூற்புழுவுக்கு எதிரான ஆர்என்ஏ குறுக்கீடு: 500 bp மரபணுத் துண்டு, 10000 bp பிளாஸ்மிட்","tobacco",{"G":500,"V":10000}],
  ["ta","மரபணு மாற்றப் பசு ரோஸி: மனித ஆல்ஃபா-லாக்டால்புமின் மரபணு 2000 bp, 7000 bp கடத்தி","cow",{"G":2000,"V":7000}],
  ["ta","ஏடிஏ குறைபாட்டுக்கு மரபணு சிகிச்சை: 1100 bp மரபணு, 8000 bp கடத்தி","ada",{"G":1100,"V":8000}],
  ["kn","ತಂಬಾಕಿನಲ್ಲಿ ಜಂತುಹುಳುವಿನ ವಿರುದ್ಧ ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ: 500 bp ಜೀನ್ ತುಣುಕು, 10000 bp ಪ್ಲಾಸ್ಮಿಡ್","tobacco",{"G":500,"V":10000}],
  ["kn","ಕುಲಾಂತರಿ ಹಸು ರೋಸಿ: ಮಾನವ ಆಲ್ಫಾ-ಲ್ಯಾಕ್ಟಾಲ್ಬುಮಿನ್ ಜೀನ್ 2000 bp, 7000 bp ವಾಹಕ","cow",{"G":2000,"V":7000}],
  ["kn","ಎಡಿಎ ಕೊರತೆಗೆ ಜೀನ್ ಚಿಕಿತ್ಸೆ: 1100 bp ಜೀನ್, 8000 bp ವಾಹಕ","ada",{"G":1100,"V":8000}]
],
i18n:{
 en:{
  "sw.i.cotton":"On a cotton farm, bollworm caterpillars eat the crop. Scientists give cotton a gene from a soil bacterium.","sw.i.insulin":"People with diabetes need insulin. Scientists put the human insulin gene into bacteria.","sw.i.rice":"Many children lack vitamin A. Scientists give rice genes to make beta-carotene (the body turns it into vitamin A).","sw.i.brinjal":"A borer insect ruins brinjal (eggplant). Scientists give brinjal a gene from a soil bacterium.","sw.i.tobacco":"Tiny worms (nematodes) attack tobacco roots. Scientists give tobacco genes that block the worm.","sw.i.cow":"Scientists gave a cow a human gene so her milk suits human babies better.","sw.i.ada":"A child lacks one enzyme (ADA) needed for the body's defence system. Doctors add a working gene to the child's blood cells.","sw.gene":"The gene is {G} bp long (bp, base pairs: pairs of DNA letters).","sw.idea":"<b>Genetic engineering</b> moves a useful gene into another living thing. An enzyme \"scissors\" cuts DNA, the gene is pasted into a small ring of carrier DNA (a <b>plasmid</b>), and a \"glue\" enzyme (ligase) joins the ends.","sw.ring":"Ring length: {V} + {G} = <b>{L} bp</b>. The new gene is {G} ÷ {L} = {f} % of it.","sw.cut":"The scissors look for one code {k} letters long. By chance it turns up once in every {pw} = {P} letters, so {L} ÷ {P} ≈ <b>{s}</b> such spots in the ring.","sw.few":"Fewer than 1: good, since engineers want the scissors to cut the plasmid in just one place.","sw.many":"More than 1: the ring could be cut in several places, so engineers would pick a longer code.","sw.e.cotton":"Now the cotton plant makes Bt protein, which harms the caterpillars.","sw.e.insulin":"Now the bacteria make human insulin in big tanks.","sw.e.rice":"Now the rice grain makes beta-carotene and looks golden.","sw.e.brinjal":"Now the brinjal plant makes Bt protein, which harms the borer.","sw.e.tobacco":"Now the roots make RNA that switches off a key worm gene, so the worm cannot live there.","sw.e.cow":"The gene went into a fertilised egg cell; the cow grew up making milk with a human milk protein.","sw.e.ada":"The child's blood cells now make the ADA enzyme. Treatment is by specialists only.","sw.debate":"People still debate GM crops: fewer sprays versus safety and cost worries.","sw.try":"Try it: change the \"recognition site k\" slider and watch the red marks (chance cutting spots) on the ring.",
  "name":"Genetic Engineering & GM Crops",
  "fsub":"V = plasmid (vector) length, G = gene length, L = recombinant DNA length (bp = base pairs); n = expected number of k-base sites (about one in every 4ᵏ bases)",
  "idea":"Genetic engineering moves a useful gene into another living thing. A restriction enzyme cuts DNA at a short recognition site, the gene is pasted into a ring of carrier DNA (a plasmid), DNA ligase joins the ends, and the cell that takes up this recombinant DNA makes the new protein.",
  "p.G":"gene length G","p.V":"plasmid length V","p.k":"recognition site k (bases)",
  "ex.cotton":"🌱 Bt cotton on a farm","ex.insulin":"💉 Insulin made by bacteria","ex.rice":"🍚 Golden rice for lunch","ex.brinjal":"🍆 Pest-resistant brinjal at the market",
  "v.L":"recombinant DNA L","v.f":"share that is the new gene","v.P":"a site appears once in","v.s":"expected sites in L","v.sV":"expected sites in the plasmid",
  "c.ex.cotton":"cotton field","c.ex.insulin":"insulin factory","c.ex.rice":"school lunch","c.ex.brinjal":"vegetable market",
  "c.gene":"gene","c.vec":"plasmid","c.bact":"bacterium","c.plant":"plant cell",
  "c.prod.cotton":"makes Bt protein","c.prod.insulin":"makes insulin","c.prod.rice":"makes beta-carotene","c.prod.brinjal":"makes Bt protein",
  "c.s1":"cut with an enzyme","c.s2":"paste the gene in","c.s3":"join with ligase","c.s4":"put into a cell","c.sites":"sites ≈ {s}","c.tick":"red marks: ≈ {s} sites by chance",
  "t1":"The {g} bp gene is pasted into a {v} bp plasmid, so the recombinant DNA ring is {L} bp ({kb} kb).",
  "t2":"A {k}-base site turns up about once every 4^{k} = {P} bases, so about {s} such sites appear in this ring by chance. Engineers pick an enzyme that cuts the plasmid in only one place.",
  "t3.cotton":"Bt cotton carries a gene from a soil bacterium that makes a protein toxic to bollworm caterpillars. It has been grown in the US since 1996 and in India since 2002. Supporters point to fewer insecticide sprays; critics point to pink bollworm becoming resistant and to seed costs.",
  "t3.insulin":"Since 1982, people with diabetes have used human insulin made by bacteria that carry the human insulin gene. Before that, insulin came from the pancreas of pigs and cattle.",
  "t3.rice":"Golden rice makes beta-carotene, which the body turns into vitamin A. The Philippines approved it for growing in 2021, and a court paused it in 2024. Supporters see a way to fight vitamin A deficiency; critics prefer varied diets and want more study.",
  "t3.brinjal":"Bt brinjal resists the fruit and shoot borer. Farmers in Bangladesh have grown it since 2014; in India its release was put on hold in 2010 for more study. Supporters point to fewer sprays; critics want more long-term data on safety and biodiversity.",
  "t4":"Ask: why is a 6-base site much rarer than a 4-base site? Each extra base makes a chance match 4 times less likely. Move k and watch the red marks.",
  "q1":"On the board: a {g} bp gene is joined into a {v} bp plasmid, and the enzyme reads a {k}-base site. How long is the recombinant DNA, and how many such sites are expected in it by chance?",
  "a1":"L = {L} bp, with about {s} sites",
  "q2":"In DNA with random bases, about how often does a {k}-base recognition site appear?",
  "s2a":"Each base matches with a chance of 1 in 4, so all {k} bases match with a chance of 1 in 4^{k}.",
  "a2":"about once every {n} bases",
  "q3":"A {g} kb gene is pasted into a {v} kb plasmid. How long is the recombinant plasmid in base pairs?",
  "a3":"{L} bp",
  "q4":"A straight DNA molecule of {L} bp is cut by an enzyme that reads a 6-base site. About how many cuts are made, and how many pieces result?",
  "s4b":"A straight piece cut {n} times gives {n} + 1 = {m} pieces.",
  "a4":"about {n} cuts, {m} pieces",
  "ex.tobacco":"🌿 RNAi tobacco vs nematodes","ex.cow":"🐄 Transgenic cow (Rosie)",
  "ex.ada":"🏥 Gene therapy for ADA deficiency","c.ex.tobacco":"tobacco field",
  "c.ex.cow":"dairy farm","c.ex.ada":"hospital ward",
  "c.prod.tobacco":"dsRNA silences the nematode's mRNA","c.prod.cow":"milk with human α-lactalbumin",
  "c.prod.ada":"lymphocytes make the ADA enzyme","c.anim.cow":"fertilised egg cell",
  "c.anim.ada":"the patient's lymphocyte","t3.tobacco":"RNA interference (RNAi): Agrobacterium vectors put nematode-specific genes into tobacco, so the plant makes both sense and anti-sense RNA. Together they form double-stranded RNA that silences the matching mRNA of the nematode Meloidogyne incognita, so the parasite cannot survive in the roots.",
  "t3.cow":"Transgenic animals carry a foreign gene. In 1997 the cow Rosie produced milk with human α-lactalbumin, more balanced for human babies than ordinary cow milk. Transgenic animals are used to study disease, to make biological products and to test the safety of vaccines and chemicals.","t3.ada":"Gene therapy for ADA deficiency (1990): lymphocytes from the patient's blood are grown in culture, a working ADA gene is put in with a retroviral vector, and the cells are returned. These cells do not live forever, so it is repeated; putting the gene into early embryonic cells could be a permanent cure. Treatment is by specialists only.",
  "t5":"Biotechnology in agriculture: the Green Revolution raised food output with improved varieties, fertilisers and pesticides. Tissue culture grows whole plants from an explant on a sterile nutrient medium (totipotency); micropropagation gives thousands of identical plants (somaclones), and meristem culture gives virus-free plants. Somatic hybridisation fuses the protoplasts of two plants, such as tomato and potato (pomato).","t6":"Biotechnology in medicine: human insulin is now made by joining A and B chains produced in E. coli (1983); gene therapy corrects a gene defect; molecular diagnosis (recombinant DNA, PCR, ELISA) detects pathogens early, even at very low numbers.",
  "t7":"Ethics: India's Genetic Engineering Appraisal Committee (GEAC) decides on the validity of GM research and the safety of GM organisms for public use, because changing organisms can have unpredictable effects.","t8":"Biopatents and biopiracy: a patent gives an inventor rights over a product. In 1997 an American company got a patent on basmati-type rice derived from Indian farmers' varieties; using bio-resources and traditional knowledge without authorisation or compensation is biopiracy. India amended its patent law to protect such knowledge.",
  "q5":"Tissue culture: one explant gives {m} shoots in each 4-week subculture. How many plantlets are there after {n} subcultures?","s5c":"{w} weeks in all: one parent plant gives many identical somaclones.",
  "a5":"{p} plantlets in {w} weeks","q6":"Which application of biotechnology is this? {a}",
  "s6a":"Match it to the textbook headings: agriculture, medicine, transgenic animals, ethics and patents.","ap.0":"cry genes from Bacillus thuringiensis make cotton resistant to bollworms",
  "ap.1":"tobacco plants make double-stranded RNA that silences a nematode's mRNA","ap.2":"a working gene is put into a child's lymphocytes to treat an enzyme deficiency",
  "ap.3":"a cow's milk carries a human protein","ap.4":"protoplasts of tomato and potato are fused to make a new plant",
  "ap.5":"a company patents a rice developed from farmers' traditional varieties without their consent","aw.0":"The cry proteins kill insect larvae, so the crop needs less pesticide.",
  "aw.1":"The parasite's gene is silenced, so it cannot survive.","aw.2":"It corrects a gene defect; ADA deficiency was the first case (1990).",
  "aw.3":"The foreign gene is expressed in the animal; Rosie (1997).","aw.4":"Cell walls removed and protoplasts fused: the pomato.",
  "aw.5":"Bio-resources used without authorisation or compensation.","an.0":"Bt crop (agriculture)",
  "an.1":"RNA interference (agriculture)","an.2":"gene therapy (medicine)",
  "an.3":"transgenic animal","an.4":"somatic hybridisation (tissue culture)",
  "an.5":"biopiracy (ethics and patents)"
 },
 es:{
  "sw.i.cotton":"En una granja de algodón, las orugas del algodón se comen el cultivo. Los científicos dan al algodón un gen de una bacteria del suelo.","sw.i.insulin":"Las personas con diabetes necesitan insulina. Los científicos introducen el gen de la insulina humana en bacterias.","sw.i.rice":"A muchos niños les falta vitamina A. Los científicos dan al arroz genes para fabricar betacaroteno (el cuerpo lo convierte en vitamina A).","sw.i.brinjal":"Un insecto barrenador arruina la berenjena. Los científicos dan a la berenjena un gen de una bacteria del suelo.","sw.i.tobacco":"Unos gusanos diminutos (nematodos) atacan las raíces del tabaco. Los científicos dan al tabaco genes que frenan al gusano.","sw.i.cow":"Los científicos dieron a una vaca un gen humano para que su leche fuera más adecuada para los bebés humanos.","sw.i.ada":"A un niño le falta una enzima (ADA) que necesita el sistema de defensa del cuerpo. Los médicos añaden un gen que funciona a las células de su sangre.","sw.gene":"El gen mide {G} bp (bp, pares de bases: parejas de letras del ADN).","sw.idea":"La <b>ingeniería genética</b> lleva un gen útil a otro ser vivo. Una enzima \"tijera\" corta el ADN, el gen se pega en un pequeño anillo de ADN transportador (un <b>plásmido</b>) y una enzima \"pegamento\" (ligasa) une los extremos.","sw.ring":"Longitud del anillo: {V} + {G} = <b>{L} bp</b>. El gen nuevo es {G} ÷ {L} = {f} % del anillo.","sw.cut":"La tijera busca un código de {k} letras. Por azar aparece una vez cada {pw} = {P} letras, así que hay {L} ÷ {P} ≈ <b>{s}</b> de esos puntos en el anillo.","sw.few":"Menos de 1: bien, porque los ingenieros quieren que la tijera corte el plásmido en un solo sitio.","sw.many":"Más de 1: el anillo podría cortarse en varios sitios, así que los ingenieros elegirían un código más largo.","sw.e.cotton":"Ahora la planta de algodón fabrica la proteína Bt, que daña a las orugas.","sw.e.insulin":"Ahora las bacterias fabrican insulina humana en grandes tanques.","sw.e.rice":"Ahora el grano de arroz fabrica betacaroteno y se ve dorado.","sw.e.brinjal":"Ahora la planta de berenjena fabrica la proteína Bt, que daña al barrenador.","sw.e.tobacco":"Ahora las raíces fabrican un ARN que apaga un gen clave del gusano, así que el gusano no puede vivir allí.","sw.e.cow":"El gen se introdujo en un óvulo fecundado; la vaca creció dando leche con una proteína de la leche humana.","sw.e.ada":"Ahora las células de la sangre del niño fabrican la enzima ADA. El tratamiento solo lo hacen especialistas.","sw.debate":"La gente aún debate sobre los cultivos transgénicos: menos fumigaciones frente a dudas de seguridad y de coste.","sw.try":"Pruébalo: cambia el control \"sitio de reconocimiento k\" y mira las marcas rojas (posibles puntos de corte) en el anillo.",
  "name":"Ingeniería genética y cultivos transgénicos",
  "fsub":"V = longitud del plásmido (vector), G = longitud del gen, L = longitud del ADN recombinante (bp = pares de bases); n = número esperado de sitios de k bases (cerca de uno cada 4ᵏ bases)",
  "idea":"La ingeniería genética pasa un gen útil a otro ser vivo. Una enzima de restricción corta el ADN en un sitio de reconocimiento corto, el gen se pega en un anillo de ADN portador (un plásmido), la ADN ligasa une los extremos y la célula que recibe este ADN recombinante fabrica la nueva proteína.",
  "p.G":"longitud del gen G","p.V":"longitud del plásmido V","p.k":"sitio de reconocimiento k (bases)",
  "ex.cotton":"🌱 Algodón Bt en una granja","ex.insulin":"💉 Insulina fabricada por bacterias","ex.rice":"🍚 Arroz dorado en el almuerzo","ex.brinjal":"🍆 Berenjena resistente a plagas en el mercado",
  "v.L":"ADN recombinante L","v.f":"parte que es el gen nuevo","v.P":"un sitio aparece una vez cada","v.s":"sitios esperados en L","v.sV":"sitios esperados en el plásmido",
  "c.ex.cotton":"campo de algodón","c.ex.insulin":"fábrica de insulina","c.ex.rice":"almuerzo escolar","c.ex.brinjal":"mercado de verduras",
  "c.gene":"gen","c.vec":"plásmido","c.bact":"bacteria","c.plant":"célula vegetal",
  "c.prod.cotton":"fabrica proteína Bt","c.prod.insulin":"fabrica insulina","c.prod.rice":"fabrica betacaroteno","c.prod.brinjal":"fabrica proteína Bt",
  "c.s1":"cortar con una enzima","c.s2":"pegar el gen","c.s3":"unir con ligasa","c.s4":"meter en una célula","c.sites":"sitios ≈ {s}","c.tick":"marcas rojas: ≈ {s} sitios al azar",
  "t1":"El gen de {g} bp se pega en un plásmido de {v} bp, así que el anillo de ADN recombinante mide {L} bp ({kb} kb).",
  "t2":"Un sitio de {k} bases aparece cerca de una vez cada 4^{k} = {P} bases, así que en este anillo hay unos {s} sitios así por azar. Se elige una enzima que corte el plásmido en un solo punto.",
  "t3.cotton":"El algodón Bt lleva un gen de una bacteria del suelo que fabrica una proteína tóxica para las orugas del algodón. Se cultiva en EE. UU. desde 1996 y en la India desde 2002. Sus partidarios señalan menos fumigaciones; sus críticos, que el gusano rosado se ha vuelto resistente y el coste de la semilla.",
  "t3.insulin":"Desde 1982, las personas con diabetes usan insulina humana fabricada por bacterias que llevan el gen humano de la insulina. Antes, la insulina se sacaba del páncreas de cerdos y vacas.",
  "t3.rice":"El arroz dorado fabrica betacaroteno, que el cuerpo convierte en vitamina A. Filipinas aprobó su cultivo en 2021 y un tribunal lo detuvo en 2024. Sus partidarios lo ven como una forma de combatir la falta de vitamina A; sus críticos prefieren dietas variadas y piden más estudios.",
  "t3.brinjal":"La berenjena Bt resiste al barrenador del fruto y del brote. Los agricultores de Bangladés la cultivan desde 2014; en la India su liberación se suspendió en 2010 para estudiarla más. Sus partidarios señalan menos fumigaciones; sus críticos piden más datos a largo plazo sobre seguridad y biodiversidad.",
  "t4":"Pregunta: ¿por qué un sitio de 6 bases es mucho más raro que uno de 4? Cada base de más hace 4 veces menos probable una coincidencia al azar. Mueve k y mira las marcas rojas.",
  "q1":"En la pizarra: un gen de {g} bp se une a un plásmido de {v} bp y la enzima lee un sitio de {k} bases. ¿Cuánto mide el ADN recombinante y cuántos sitios así se esperan en él por azar?",
  "a1":"L = {L} bp, con unos {s} sitios",
  "q2":"En un ADN de bases al azar, ¿cada cuánto aparece, de media, un sitio de reconocimiento de {k} bases?",
  "s2a":"Cada base coincide con una probabilidad de 1 entre 4, así que las {k} bases coinciden con una probabilidad de 1 entre 4^{k}.",
  "a2":"cerca de una vez cada {n} bases",
  "q3":"Un gen de {g} kb se pega en un plásmido de {v} kb. ¿Cuánto mide el plásmido recombinante en pares de bases?",
  "a3":"{L} bp",
  "q4":"Una molécula de ADN lineal de {L} bp se corta con una enzima que lee un sitio de 6 bases. ¿Cuántos cortes se hacen, más o menos, y cuántos trozos resultan?",
  "s4b":"Un trozo lineal cortado {n} veces da {n} + 1 = {m} trozos.",
  "a4":"unos {n} cortes, {m} trozos",
  "ex.tobacco":"🌿 Tabaco con RNAi contra nematodos","ex.cow":"🐄 Vaca transgénica (Rosie)",
  "ex.ada":"🏥 Terapia génica para la deficiencia de ADA","c.ex.tobacco":"campo de tabaco",
  "c.ex.cow":"granja lechera","c.ex.ada":"sala de hospital",
  "c.prod.tobacco":"el dsRNA silencia el mRNA del nematodo","c.prod.cow":"leche con α-lactoalbúmina humana",
  "c.prod.ada":"los linfocitos fabrican la enzima ADA","c.anim.cow":"óvulo fecundado",
  "c.anim.ada":"linfocito del paciente","t3.tobacco":"Interferencia por RNA (RNAi): vectores de Agrobacterium introducen genes específicos del nematodo en el tabaco, así que la planta fabrica RNA sentido y antisentido. Juntos forman RNA de doble cadena que silencia el mRNA correspondiente del nematodo Meloidogyne incognita, y el parásito no sobrevive en las raíces.",
  "t3.cow":"Los animales transgénicos llevan un gen extraño. En 1997 la vaca Rosie produjo leche con α-lactoalbúmina humana, más equilibrada para los bebés que la leche de vaca normal. Se usan para estudiar enfermedades, fabricar productos biológicos y probar la seguridad de vacunas y sustancias químicas.","t3.ada":"Terapia génica para la deficiencia de ADA (1990): se cultivan linfocitos de la sangre del paciente, se les introduce un gen ADA que funciona con un vector retrovírico y se devuelven al cuerpo. Estas células no viven para siempre, así que se repite; introducir el gen en células embrionarias tempranas podría ser una cura permanente. Solo la aplican especialistas.",
  "t5":"Biotecnología en la agricultura: la Revolución Verde aumentó la producción de alimentos con variedades mejoradas, fertilizantes y plaguicidas. El cultivo de tejidos obtiene plantas enteras a partir de un explante en un medio nutritivo estéril (totipotencia); la micropropagación da miles de plantas idénticas (somaclones) y el cultivo de meristemos da plantas sin virus. La hibridación somática fusiona protoplastos de dos plantas, como el tomate y la papa (pomato).","t6":"Biotecnología en medicina: la insulina humana se fabrica uniendo cadenas A y B producidas en E. coli (1983); la terapia génica corrige un gen defectuoso; el diagnóstico molecular (DNA recombinante, PCR, ELISA) detecta patógenos pronto, aunque sean muy pocos.",
  "t7":"Ética: en India el Comité de Evaluación de Ingeniería Genética (GEAC) decide sobre la validez de la investigación con organismos modificados y su seguridad para el uso público, porque modificar organismos puede tener efectos imprevistos.","t8":"Biopatentes y biopiratería: una patente da derechos a un inventor sobre un producto. En 1997 una empresa estadounidense patentó un arroz tipo basmati obtenido de variedades de agricultores indios; usar recursos biológicos y saberes tradicionales sin autorización ni compensación es biopiratería. India reformó su ley de patentes para proteger ese saber.",
  "q5":"Cultivo de tejidos: un explante da {m} brotes en cada subcultivo de 4 semanas. ¿Cuántas plántulas hay tras {n} subcultivos?","s5c":"{w} semanas en total: una planta madre da muchos somaclones idénticos.",
  "a5":"{p} plántulas en {w} semanas","q6":"¿Qué aplicación de la biotecnología es esta? {a}",
  "s6a":"Relaciónala con los apartados del libro: agricultura, medicina, animales transgénicos, ética y patentes.","ap.0":"los genes cry de Bacillus thuringiensis hacen al algodón resistente al gusano bellotero",
  "ap.1":"plantas de tabaco fabrican RNA de doble cadena que silencia el mRNA de un nematodo","ap.2":"se introduce un gen que funciona en los linfocitos de un niño para tratar la falta de una enzima",
  "ap.3":"la leche de una vaca lleva una proteína humana","ap.4":"se fusionan protoplastos de tomate y papa para obtener una planta nueva",
  "ap.5":"una empresa patenta un arroz obtenido de variedades tradicionales de agricultores sin su consentimiento","aw.0":"Las proteínas cry matan larvas de insectos, así que el cultivo necesita menos plaguicida.",
  "aw.1":"Se silencia el gen del parásito y no sobrevive.","aw.2":"Corrige un gen defectuoso; la deficiencia de ADA fue el primer caso (1990).",
  "aw.3":"El gen extraño se expresa en el animal; Rosie (1997).","aw.4":"Se quitan las paredes celulares y se fusionan los protoplastos: el pomato.",
  "aw.5":"Recursos biológicos usados sin autorización ni compensación.","an.0":"cultivo Bt (agricultura)",
  "an.1":"interferencia por RNA (agricultura)","an.2":"terapia génica (medicina)",
  "an.3":"animal transgénico","an.4":"hibridación somática (cultivo de tejidos)",
  "an.5":"biopiratería (ética y patentes)"
 },
 hi:{
  "sw.i.cotton":"कपास के एक खेत में बॉलवर्म इल्लियाँ फसल खा जाती हैं। वैज्ञानिक कपास में मिट्टी के एक जीवाणु का जीन डालते हैं।","sw.i.insulin":"मधुमेह वाले लोगों को इंसुलिन चाहिए। वैज्ञानिक मानव इंसुलिन का जीन जीवाणुओं में डालते हैं।","sw.i.rice":"बहुत-से बच्चों में विटामिन A की कमी है। वैज्ञानिक चावल में ऐसे जीन डालते हैं जो बीटा-कैरोटीन बनाते हैं (शरीर इसे विटामिन A में बदल देता है)।","sw.i.brinjal":"एक छेदक कीट बैंगन को खराब कर देता है। वैज्ञानिक बैंगन में मिट्टी के एक जीवाणु का जीन डालते हैं।","sw.i.tobacco":"नन्हे कृमि (सूत्रकृमि) तंबाकू की जड़ों पर हमला करते हैं। वैज्ञानिक तंबाकू में ऐसे जीन डालते हैं जो कृमि को रोकते हैं।","sw.i.cow":"वैज्ञानिकों ने एक गाय में मानव जीन डाला ताकि उसका दूध मानव शिशुओं के लिए ज़्यादा उपयुक्त हो।","sw.i.ada":"एक बच्चे में एक एंजाइम (एडीए) की कमी है, जो शरीर के रक्षा तंत्र के लिए ज़रूरी है। डॉक्टर बच्चे की रक्त कोशिकाओं में एक ठीक काम करने वाला जीन जोड़ते हैं।","sw.gene":"जीन {G} bp लंबा है (bp, क्षारक युग्म: डीएनए के अक्षरों के जोड़े)।","sw.idea":"<b>आनुवंशिक इंजीनियरिंग</b> एक उपयोगी जीन को दूसरे जीव में ले जाती है। एक \"कैंची\" एंजाइम डीएनए काटता है, जीन को वाहक डीएनए के एक छोटे छल्ले (<b>प्लाज्मिड</b>) में चिपकाया जाता है, और एक \"गोंद\" एंजाइम (लाइगेज़) सिरों को जोड़ता है।","sw.ring":"छल्ले की लंबाई: {V} + {G} = <b>{L} bp</b>। नया जीन इसका {G} ÷ {L} = {f} % है।","sw.cut":"कैंची {k} अक्षर लंबा एक कोड ढूँढती है। संयोग से यह हर {pw} = {P} अक्षरों में एक बार आता है, इसलिए छल्ले में {L} ÷ {P} ≈ <b>{s}</b> ऐसे स्थल हैं।","sw.few":"1 से कम: अच्छा है, क्योंकि इंजीनियर चाहते हैं कि कैंची प्लाज्मिड को केवल एक जगह काटे।","sw.many":"1 से ज़्यादा: छल्ला कई जगह कट सकता है, इसलिए इंजीनियर लंबा कोड चुनेंगे।","sw.e.cotton":"अब कपास का पौधा बीटी प्रोटीन बनाता है, जो इल्लियों को नुकसान पहुँचाता है।","sw.e.insulin":"अब जीवाणु बड़े टैंकों में मानव इंसुलिन बनाते हैं।","sw.e.rice":"अब चावल का दाना बीटा-कैरोटीन बनाता है और सुनहरा दिखता है।","sw.e.brinjal":"अब बैंगन का पौधा बीटी प्रोटीन बनाता है, जो छेदक को नुकसान पहुँचाता है।","sw.e.tobacco":"अब जड़ें ऐसा आरएनए बनाती हैं जो कृमि का एक मुख्य जीन बंद कर देता है, इसलिए कृमि वहाँ जीवित नहीं रह पाता।","sw.e.cow":"जीन एक निषेचित अंड कोशिका में डाला गया; गाय बड़ी होकर ऐसा दूध देने लगी जिसमें मानव दूध का एक प्रोटीन है।","sw.e.ada":"अब बच्चे की रक्त कोशिकाएँ एडीए एंजाइम बनाती हैं। यह उपचार केवल विशेषज्ञ करते हैं।","sw.debate":"लोग अब भी संशोधित फसलों पर बहस करते हैं: कम छिड़काव बनाम सुरक्षा और लागत की चिंताएँ।","sw.try":"करके देखिए: \"पहचान स्थल k\" स्लाइडर बदलिए और छल्ले पर लाल निशान (संयोग से कटने वाले स्थल) देखिए।",
  "name":"आनुवंशिक इंजीनियरिंग और संशोधित फसलें",
  "fsub":"V = प्लाज्मिड (वाहक) की लंबाई, G = जीन की लंबाई, L = पुनर्योगज डीएनए की लंबाई (bp = क्षारक युग्म); n = k क्षारकों के अपेक्षित स्थल (लगभग हर 4ᵏ क्षारकों में एक)",
  "idea":"आनुवंशिक इंजीनियरिंग किसी उपयोगी जीन को दूसरे जीव में पहुँचाती है। प्रतिबंधन एंजाइम डीएनए को एक छोटे पहचान स्थल पर काटता है, जीन को वाहक डीएनए के छल्ले (प्लाज्मिड) में चिपकाया जाता है, डीएनए लाइगेज सिरों को जोड़ता है, और जो कोशिका यह पुनर्योगज डीएनए लेती है वह नया प्रोटीन बनाती है।",
  "p.G":"जीन की लंबाई G","p.V":"प्लाज्मिड की लंबाई V","p.k":"पहचान स्थल k (क्षारक)",
  "ex.cotton":"🌱 खेत में बीटी कपास","ex.insulin":"💉 जीवाणुओं से बना इंसुलिन","ex.rice":"🍚 दोपहर के भोजन में सुनहरा चावल","ex.brinjal":"🍆 बाज़ार में कीट-रोधी बैंगन",
  "v.L":"पुनर्योगज डीएनए L","v.f":"नए जीन का हिस्सा","v.P":"एक स्थल इतने में एक बार","v.s":"L में अपेक्षित स्थल","v.sV":"प्लाज्मिड में अपेक्षित स्थल",
  "c.ex.cotton":"कपास का खेत","c.ex.insulin":"इंसुलिन कारखाना","c.ex.rice":"स्कूल का भोजन","c.ex.brinjal":"सब्ज़ी बाज़ार",
  "c.gene":"जीन","c.vec":"प्लाज्मिड","c.bact":"जीवाणु","c.plant":"पादप कोशिका",
  "c.prod.cotton":"बीटी प्रोटीन बनाती है","c.prod.insulin":"इंसुलिन बनाता है","c.prod.rice":"बीटा-कैरोटीन बनाती है","c.prod.brinjal":"बीटी प्रोटीन बनाती है",
  "c.s1":"एंजाइम से काटें","c.s2":"जीन चिपकाएँ","c.s3":"लाइगेज से जोड़ें","c.s4":"कोशिका में डालें","c.sites":"स्थल ≈ {s}","c.tick":"लाल निशान: संयोग से ≈ {s} स्थल",
  "t1":"{g} bp का जीन {v} bp के प्लाज्मिड में चिपकाया गया, इसलिए पुनर्योगज डीएनए का छल्ला {L} bp ({kb} kb) है।",
  "t2":"{k} क्षारकों का स्थल लगभग हर 4^{k} = {P} क्षारकों में एक बार आता है, इसलिए इस छल्ले में संयोग से लगभग {s} ऐसे स्थल हैं। इंजीनियर ऐसा एंजाइम चुनते हैं जो प्लाज्मिड को केवल एक जगह काटे।",
  "t3.cotton":"बीटी कपास में मिट्टी के एक जीवाणु का जीन है जो बॉलवर्म इल्लियों के लिए विषैला प्रोटीन बनाता है। यह अमेरिका में 1996 से और भारत में 2002 से उगाई जा रही है। समर्थक कम कीटनाशक छिड़काव बताते हैं; आलोचक गुलाबी सुंडी में प्रतिरोध और बीज की कीमत बताते हैं।",
  "t3.insulin":"1982 से मधुमेह वाले लोग ऐसे जीवाणुओं से बना मानव इंसुलिन लेते हैं जिनमें मानव इंसुलिन का जीन डाला गया है। पहले इंसुलिन सूअर और गाय के अग्न्याशय से मिलता था।",
  "t3.rice":"सुनहरा चावल बीटा-कैरोटीन बनाता है, जिसे शरीर विटामिन A में बदलता है। फिलीपींस ने 2021 में इसकी खेती को मंज़ूरी दी और 2024 में एक अदालत ने इसे रोक दिया। समर्थक इसे विटामिन A की कमी से लड़ने का तरीका मानते हैं; आलोचक विविध आहार चाहते हैं और अधिक अध्ययन माँगते हैं।",
  "t3.brinjal":"बीटी बैंगन फल और तना छेदक कीट से बचता है। बांग्लादेश के किसान इसे 2014 से उगा रहे हैं; भारत में 2010 में अधिक अध्ययन के लिए इसकी रिहाई रोक दी गई। समर्थक कम छिड़काव बताते हैं; आलोचक सुरक्षा और जैव विविधता पर लंबे समय के आँकड़े चाहते हैं।",
  "t4":"पूछिए: 6 क्षारकों का स्थल 4 क्षारकों वाले से बहुत दुर्लभ क्यों है? हर अतिरिक्त क्षारक संयोग से मिलान को 4 गुना कम संभव बनाता है। k बदलकर लाल निशान देखिए।",
  "q1":"बोर्ड पर: {g} bp का जीन {v} bp के प्लाज्मिड में जोड़ा गया, और एंजाइम {k} क्षारकों का स्थल पढ़ता है। पुनर्योगज डीएनए कितना लंबा है, और उसमें संयोग से कितने ऐसे स्थल अपेक्षित हैं?",
  "a1":"L = {L} bp, लगभग {s} स्थल",
  "q2":"यादृच्छिक क्षारकों वाले डीएनए में {k} क्षारकों का पहचान स्थल औसतन कितनी बार आता है?",
  "s2a":"हर क्षारक 4 में 1 संभावना से मिलता है, इसलिए सभी {k} क्षारक 4^{k} में 1 संभावना से मिलते हैं।",
  "a2":"लगभग हर {n} क्षारकों में एक बार",
  "q3":"{g} kb का जीन {v} kb के प्लाज्मिड में चिपकाया गया। पुनर्योगज प्लाज्मिड क्षारक युग्मों में कितना लंबा है?",
  "a3":"{L} bp",
  "q4":"{L} bp के सीधे डीएनए अणु को 6 क्षारकों का स्थल पढ़ने वाले एंजाइम से काटा जाता है। लगभग कितने कट लगेंगे, और कितने टुकड़े बनेंगे?",
  "s4b":"सीधे टुकड़े को {n} बार काटने पर {n} + 1 = {m} टुकड़े बनते हैं।",
  "a4":"लगभग {n} कट, {m} टुकड़े",
  "ex.tobacco":"🌿 सूत्रकृमि के विरुद्ध आरएनए अंतरक्षेप वाला तंबाकू","ex.cow":"🐄 पारजीनी गाय (रोज़ी)",
  "ex.ada":"🏥 एडीए की कमी के लिए जीन चिकित्सा","c.ex.tobacco":"तंबाकू का खेत",
  "c.ex.cow":"डेयरी फ़ार्म","c.ex.ada":"अस्पताल का वार्ड",
  "c.prod.tobacco":"द्विरज्जुक आरएनए सूत्रकृमि के एमआरएनए को शांत करता है","c.prod.cow":"मानव α-लैक्टएल्ब्यूमिन वाला दूध",
  "c.prod.ada":"लसीकाणु एडीए एंज़ाइम बनाते हैं","c.anim.cow":"निषेचित अंड कोशिका",
  "c.anim.ada":"रोगी का लसीकाणु","t3.tobacco":"आरएनए अंतरक्षेप: एग्रोबैक्टीरियम वाहक सूत्रकृमि-विशिष्ट जीन तंबाकू में डालते हैं, जिससे पौधा अर्थ और प्रतिअर्थ दोनों आरएनए बनाता है। ये मिलकर द्विरज्जुक आरएनए बनाते हैं जो सूत्रकृमि मेलॉयडोगाइनी इन्कॉग्निटा के मेल खाते एमआरएनए को शांत कर देता है, इसलिए परजीवी जड़ों में जीवित नहीं रह पाता।",
  "t3.cow":"पारजीनी जंतुओं में एक बाहरी जीन होता है। 1997 में गाय रोज़ी ने मानव α-लैक्टएल्ब्यूमिन वाला दूध दिया, जो सामान्य गाय के दूध से मानव शिशुओं के लिए अधिक संतुलित है। पारजीनी जंतु रोगों के अध्ययन, जैविक उत्पाद बनाने और टीकों व रसायनों की सुरक्षा जाँचने में काम आते हैं।","t3.ada":"एडीए की कमी के लिए जीन चिकित्सा (1990): रोगी के रक्त के लसीकाणुओं को संवर्धन में उगाकर, पश्चविषाणु वाहक से कार्यशील एडीए जीन डाला जाता है और कोशिकाएँ वापस दी जाती हैं। ये कोशिकाएँ हमेशा जीवित नहीं रहतीं, इसलिए यह दोहराना पड़ता है; आरंभिक भ्रूणीय कोशिकाओं में जीन डालना स्थायी उपचार हो सकता है। उपचार केवल विशेषज्ञ करते हैं।",
  "t5":"कृषि में जैव प्रौद्योगिकी: हरित क्रांति ने उन्नत किस्मों, उर्वरकों और पीड़कनाशियों से खाद्य उत्पादन बढ़ाया। ऊतक संवर्धन में कर्त्तोतक से निर्जीवाणु पोषक माध्यम पर पूरा पौधा उगाया जाता है (पूर्णशक्तता); सूक्ष्मप्रवर्धन से हज़ारों एक जैसे पौधे (कायिक क्लोन) मिलते हैं और विभज्योतक संवर्धन से विषाणु-मुक्त पौधे। कायिक संकरण में दो पौधों के जीवद्रव्यक जोड़े जाते हैं, जैसे टमाटर और आलू (पोमैटो)।","t6":"चिकित्सा में जैव प्रौद्योगिकी: मानव इंसुलिन अब ई. कोलाई में बनी A और B शृंखलाएँ जोड़कर बनता है (1983); जीन चिकित्सा जीन दोष ठीक करती है; आण्विक निदान (पुनर्योगज डीएनए, पीसीआर, एलाइज़ा) रोगजनकों को बहुत कम संख्या में भी जल्दी पहचान लेता है।",
  "t7":"नैतिकता: भारत की आनुवंशिक अभियांत्रिकी अनुमोदन समिति (जीईएसी) आनुवंशिक रूप से संशोधित अनुसंधान की वैधता और ऐसे जीवों की सार्वजनिक उपयोग के लिए सुरक्षा पर निर्णय लेती है, क्योंकि जीवों को बदलने के अप्रत्याशित प्रभाव हो सकते हैं।","t8":"जैवपेटेंट और जैवदस्युता: पेटेंट आविष्कारक को किसी उत्पाद पर अधिकार देता है। 1997 में एक अमेरिकी कंपनी ने भारतीय किसानों की किस्मों से बने बासमती जैसे चावल पर पेटेंट ले लिया; बिना अनुमति या मुआवज़े के जैव संसाधनों और पारंपरिक ज्ञान का उपयोग जैवदस्युता है। भारत ने ऐसे ज्ञान की रक्षा के लिए अपना पेटेंट कानून संशोधित किया।",
  "q5":"ऊतक संवर्धन: एक कर्त्तोतक हर 4 सप्ताह के उपसंवर्धन में {m} प्ररोह देता है। {n} उपसंवर्धनों के बाद कितने पादपक होंगे?","s5c":"कुल {w} सप्ताह: एक जनक पौधे से अनेक एक जैसे कायिक क्लोन।",
  "a5":"{w} सप्ताह में {p} पादपक","q6":"यह जैव प्रौद्योगिकी का कौन सा अनुप्रयोग है? {a}",
  "s6a":"इसे पाठ्यपुस्तक के शीर्षकों से मिलाइए: कृषि, चिकित्सा, पारजीनी जंतु, नैतिकता और पेटेंट।","ap.0":"बैसिलस थुरिंजिएंसिस के क्राई जीन कपास को डोडा कृमि से प्रतिरोधी बनाते हैं",
  "ap.1":"तंबाकू के पौधे द्विरज्जुक आरएनए बनाते हैं जो सूत्रकृमि के एमआरएनए को शांत करता है","ap.2":"एंज़ाइम की कमी के उपचार के लिए एक बच्चे के लसीकाणुओं में कार्यशील जीन डाला जाता है",
  "ap.3":"एक गाय के दूध में मानव प्रोटीन है","ap.4":"टमाटर और आलू के जीवद्रव्यक जोड़कर नया पौधा बनाया जाता है",
  "ap.5":"एक कंपनी किसानों की पारंपरिक किस्मों से बने चावल का उनकी सहमति के बिना पेटेंट लेती है","aw.0":"क्राई प्रोटीन कीट लार्वा को मारते हैं, इसलिए फसल को कम पीड़कनाशी चाहिए।",
  "aw.1":"परजीवी का जीन शांत हो जाता है, इसलिए वह जीवित नहीं रहता।","aw.2":"यह जीन दोष ठीक करता है; एडीए की कमी पहला मामला था (1990)।",
  "aw.3":"बाहरी जीन जंतु में अभिव्यक्त होता है; रोज़ी (1997)।","aw.4":"कोशिका भित्ति हटाकर जीवद्रव्यक जोड़े गए: पोमैटो।",
  "aw.5":"बिना अनुमति या मुआवज़े के जैव संसाधनों का उपयोग।","an.0":"बीटी फसल (कृषि)",
  "an.1":"आरएनए अंतरक्षेप (कृषि)","an.2":"जीन चिकित्सा (चिकित्सा)",
  "an.3":"पारजीनी जंतु","an.4":"कायिक संकरण (ऊतक संवर्धन)",
  "an.5":"जैवदस्युता (नैतिकता और पेटेंट)"
 },
 te:{
  "sw.i.cotton":"ఒక పత్తి పొలంలో కాయతొలుచు పురుగులు పంటను తింటాయి. శాస్త్రవేత్తలు పత్తికి ఒక మట్టి బ్యాక్టీరియా జన్యువును ఇస్తారు.","sw.i.insulin":"మధుమేహం ఉన్నవారికి ఇన్సులిన్ కావాలి. శాస్త్రవేత్తలు మానవ ఇన్సులిన్ జన్యువును బ్యాక్టీరియాలోకి ప్రవేశపెడతారు.","sw.i.rice":"చాలా మంది పిల్లలకు విటమిన్ A లోపం ఉంది. శాస్త్రవేత్తలు బీటా-కెరోటిన్ తయారు చేసే జన్యువులను వరికి ఇస్తారు (శరీరం దాన్ని విటమిన్ A గా మారుస్తుంది).","sw.i.brinjal":"ఒక తొలిచే పురుగు వంకాయను పాడు చేస్తుంది. శాస్త్రవేత్తలు వంకాయకు ఒక మట్టి బ్యాక్టీరియా జన్యువును ఇస్తారు.","sw.i.tobacco":"చిన్న పురుగులు (నులిపురుగులు) పొగాకు వేర్లపై దాడి చేస్తాయి. శాస్త్రవేత్తలు ఆ పురుగును అడ్డుకునే జన్యువులను పొగాకుకు ఇస్తారు.","sw.i.cow":"శాస్త్రవేత్తలు ఒక ఆవుకు మానవ జన్యువును ఇచ్చారు, దాని పాలు మానవ శిశువులకు మరింత సరిపోయేలా.","sw.i.ada":"ఒక పిల్లవాడికి శరీర రక్షణ వ్యవస్థకు అవసరమైన ఒక ఎంజైము (ఏడీఏ) లేదు. వైద్యులు పిల్లవాడి రక్త కణాలకు పని చేసే ఒక జన్యువును చేరుస్తారు.","sw.gene":"జన్యువు పొడవు {G} bp (bp, క్షార జతలు: డీఎన్ఏ అక్షరాల జతలు).","sw.idea":"<b>జన్యు ఇంజనీరింగ్</b> ఒక ఉపయోగకరమైన జన్యువును మరో జీవిలోకి చేరుస్తుంది. ఒక \"కత్తెర\" ఎంజైము డీఎన్ఏను కత్తిరిస్తుంది, జన్యువును వాహక డీఎన్ఏ చిన్న ఉంగరంలో (<b>ప్లాస్మిడ్</b>) అతికిస్తారు, ఒక \"జిగురు\" ఎంజైము (లైగేజ్) చివర్లను కలుపుతుంది.","sw.ring":"ఉంగరం పొడవు: {V} + {G} = <b>{L} bp</b>. కొత్త జన్యువు అందులో {G} ÷ {L} = {f} %.","sw.cut":"కత్తెర {k} అక్షరాల పొడవున్న ఒక సంకేతాన్ని వెతుకుతుంది. యాదృచ్ఛికంగా అది ప్రతి {pw} = {P} అక్షరాలకు ఒకసారి వస్తుంది, కాబట్టి ఉంగరంలో {L} ÷ {P} ≈ <b>{s}</b> అలాంటి స్థానాలు ఉంటాయి.","sw.few":"1 కంటే తక్కువ: మంచిదే, ఎందుకంటే కత్తెర ప్లాస్మిడ్‌ను ఒకే చోట కోయాలని ఇంజనీర్లు కోరుకుంటారు.","sw.many":"1 కంటే ఎక్కువ: ఉంగరం చాలా చోట్ల కోతపడవచ్చు, కాబట్టి ఇంజనీర్లు పొడవైన సంకేతాన్ని ఎంచుకుంటారు.","sw.e.cotton":"ఇప్పుడు పత్తి మొక్క బీటీ ప్రోటీన్ తయారు చేస్తుంది, అది పురుగులకు హాని చేస్తుంది.","sw.e.insulin":"ఇప్పుడు బ్యాక్టీరియా పెద్ద ట్యాంకుల్లో మానవ ఇన్సులిన్ తయారు చేస్తాయి.","sw.e.rice":"ఇప్పుడు బియ్యపు గింజ బీటా-కెరోటిన్ తయారు చేసి బంగారు రంగులో కనిపిస్తుంది.","sw.e.brinjal":"ఇప్పుడు వంకాయ మొక్క బీటీ ప్రోటీన్ తయారు చేస్తుంది, అది తొలిచే పురుగుకు హాని చేస్తుంది.","sw.e.tobacco":"ఇప్పుడు వేర్లు పురుగు యొక్క ఒక ముఖ్య జన్యువును ఆపివేసే ఆర్ఎన్ఏను తయారు చేస్తాయి, కాబట్టి పురుగు అక్కడ బతకలేదు.","sw.e.cow":"ఆ జన్యువును ఫలదీకరణం చెందిన అండ కణంలోకి చేర్చారు; ఆవు పెద్దయ్యాక మానవ పాల ప్రోటీన్ ఉన్న పాలు ఇచ్చింది.","sw.e.ada":"ఇప్పుడు పిల్లవాడి రక్త కణాలు ఏడీఏ ఎంజైమును తయారు చేస్తాయి. ఈ చికిత్సను నిపుణులు మాత్రమే చేస్తారు.","sw.debate":"జన్యుమార్పిడి పంటలపై ప్రజలు ఇంకా చర్చిస్తున్నారు: తక్కువ పిచికారీ ఒకవైపు, భద్రత, ఖర్చు గురించి ఆందోళనలు మరోవైపు.","sw.try":"ప్రయత్నించండి: \"గుర్తింపు స్థానం k\" స్లైడర్‌ను మార్చి, ఉంగరంపై ఎరుపు గుర్తులను (యాదృచ్ఛిక కోత స్థానాలు) చూడండి.",
  "name":"జన్యు ఇంజనీరింగ్, జన్యుమార్పిడి పంటలు",
  "fsub":"V = ప్లాస్మిడ్ (వాహకం) పొడవు, G = జన్యువు పొడవు, L = పునఃసంయోజక డీఎన్ఏ పొడవు (bp = క్షార జతలు); n = k క్షారాల ఆశించిన స్థానాల సంఖ్య (దాదాపు ప్రతి 4ᵏ క్షారాలకు ఒకటి)",
  "idea":"జన్యు ఇంజనీరింగ్ ఉపయోగకరమైన జన్యువును మరో జీవిలోకి చేరుస్తుంది. రెస్ట్రిక్షన్ ఎంజైమ్ డీఎన్ఏను చిన్న గుర్తింపు స్థానం వద్ద కత్తిరిస్తుంది, జన్యువును వాహక డీఎన్ఏ ఉంగరంలో (ప్లాస్మిడ్) అతికిస్తారు, డీఎన్ఏ లైగేజ్ చివర్లను కలుపుతుంది, ఈ పునఃసంయోజక డీఎన్ఏను తీసుకున్న కణం కొత్త ప్రోటీన్ తయారు చేస్తుంది.",
  "p.G":"జన్యువు పొడవు G","p.V":"ప్లాస్మిడ్ పొడవు V","p.k":"గుర్తింపు స్థానం k (క్షారాలు)",
  "ex.cotton":"🌱 పొలంలో బీటీ పత్తి","ex.insulin":"💉 బ్యాక్టీరియా తయారుచేసే ఇన్సులిన్","ex.rice":"🍚 మధ్యాహ్న భోజనంలో బంగారు బియ్యం","ex.brinjal":"🍆 మార్కెట్‌లో పురుగు నిరోధక వంకాయ",
  "v.L":"పునఃసంయోజక డీఎన్ఏ L","v.f":"కొత్త జన్యువు వాటా","v.P":"ఒక స్థానం ఇన్నిటికి ఒకసారి","v.s":"L లో ఆశించిన స్థానాలు","v.sV":"ప్లాస్మిడ్‌లో ఆశించిన స్థానాలు",
  "c.ex.cotton":"పత్తి పొలం","c.ex.insulin":"ఇన్సులిన్ కర్మాగారం","c.ex.rice":"బడి భోజనం","c.ex.brinjal":"కూరగాయల మార్కెట్",
  "c.gene":"జన్యువు","c.vec":"ప్లాస్మిడ్","c.bact":"బ్యాక్టీరియం","c.plant":"మొక్క కణం",
  "c.prod.cotton":"బీటీ ప్రోటీన్ తయారీ","c.prod.insulin":"ఇన్సులిన్ తయారీ","c.prod.rice":"బీటా-కెరోటిన్ తయారీ","c.prod.brinjal":"బీటీ ప్రోటీన్ తయారీ",
  "c.s1":"ఎంజైమ్‌తో కత్తిరించు","c.s2":"జన్యువును అతికించు","c.s3":"లైగేజ్‌తో కలుపు","c.s4":"కణంలోకి పంపు","c.sites":"స్థానాలు ≈ {s}","c.tick":"ఎరుపు గుర్తులు: యాదృచ్ఛికంగా ≈ {s} స్థానాలు",
  "t1":"{g} bp జన్యువును {v} bp ప్లాస్మిడ్‌లో అతికించారు, కాబట్టి పునఃసంయోజక డీఎన్ఏ ఉంగరం {L} bp ({kb} kb).",
  "t2":"{k} క్షారాల స్థానం దాదాపు ప్రతి 4^{k} = {P} క్షారాలకు ఒకసారి వస్తుంది, కాబట్టి ఈ ఉంగరంలో యాదృచ్ఛికంగా దాదాపు {s} అలాంటి స్థానాలు ఉంటాయి. ప్లాస్మిడ్‌ను ఒకే చోట కత్తిరించే ఎంజైమ్‌ను ఎంచుకుంటారు.",
  "t3.cotton":"బీటీ పత్తిలో మట్టి బ్యాక్టీరియా జన్యువు ఉంది; అది కాయతొలుచు పురుగులకు విషమైన ప్రోటీన్ తయారు చేస్తుంది. అమెరికాలో 1996 నుండి, భారతదేశంలో 2002 నుండి దీనిని పండిస్తున్నారు. సమర్థకులు తక్కువ పురుగుమందు పిచికారీని చూపుతారు; విమర్శకులు గులాబీ రంగు పురుగు నిరోధకత పెంచుకోవడాన్ని, విత్తన ధరను చూపుతారు.",
  "t3.insulin":"1982 నుండి మధుమేహం ఉన్నవారు మానవ ఇన్సులిన్ జన్యువు ఉన్న బ్యాక్టీరియా తయారుచేసిన మానవ ఇన్సులిన్ వాడుతున్నారు. అంతకుముందు ఇన్సులిన్ పందులు, పశువుల క్లోమం నుండి వచ్చేది.",
  "t3.rice":"బంగారు బియ్యం బీటా-కెరోటిన్ తయారు చేస్తుంది, శరీరం దానిని విటమిన్ A గా మారుస్తుంది. ఫిలిప్పీన్స్ 2021 లో దాని సాగుకు అనుమతి ఇచ్చింది, 2024 లో ఒక న్యాయస్థానం దానిని నిలిపివేసింది. సమర్థకులు విటమిన్ A లోపంపై పోరాటానికి మార్గంగా చూస్తారు; విమర్శకులు వైవిధ్యమైన ఆహారాన్ని కోరుతూ మరింత అధ్యయనం అడుగుతారు.",
  "t3.brinjal":"బీటీ వంకాయ కాయ, కొమ్మ తొలుచు పురుగును తట్టుకుంటుంది. బంగ్లాదేశ్ రైతులు 2014 నుండి దీనిని పండిస్తున్నారు; భారతదేశంలో 2010 లో మరింత అధ్యయనం కోసం దాని విడుదలను నిలిపివేశారు. సమర్థకులు తక్కువ పిచికారీని చూపుతారు; విమర్శకులు భద్రత, జీవ వైవిధ్యంపై దీర్ఘకాల సమాచారం కోరుతారు.",
  "t4":"అడగండి: 6 క్షారాల స్థానం 4 క్షారాల స్థానం కంటే చాలా అరుదు ఎందుకు? ప్రతి అదనపు క్షారం యాదృచ్ఛిక సరిపోలికను 4 రెట్లు తక్కువ సంభవం చేస్తుంది. k మార్చి ఎరుపు గుర్తులను చూడండి.",
  "q1":"బోర్డుపై: {g} bp జన్యువును {v} bp ప్లాస్మిడ్‌లో కలిపారు, ఎంజైమ్ {k} క్షారాల స్థానాన్ని చదువుతుంది. పునఃసంయోజక డీఎన్ఏ పొడవు ఎంత, దానిలో యాదృచ్ఛికంగా ఎన్ని అలాంటి స్థానాలు ఆశించవచ్చు?",
  "a1":"L = {L} bp, దాదాపు {s} స్థానాలు",
  "q2":"యాదృచ్ఛిక క్షారాలు ఉన్న డీఎన్ఏలో {k} క్షారాల గుర్తింపు స్థానం సగటున ఎంత తరచుగా వస్తుంది?",
  "s2a":"ప్రతి క్షారం 4 లో 1 సంభావ్యతతో సరిపోతుంది, కాబట్టి మొత్తం {k} క్షారాలు 4^{k} లో 1 సంభావ్యతతో సరిపోతాయి.",
  "a2":"దాదాపు ప్రతి {n} క్షారాలకు ఒకసారి",
  "q3":"{g} kb జన్యువును {v} kb ప్లాస్మిడ్‌లో అతికించారు. పునఃసంయోజక ప్లాస్మిడ్ పొడవు క్షార జతలలో ఎంత?",
  "a3":"{L} bp",
  "q4":"{L} bp పొడవైన సరళ డీఎన్ఏ అణువును 6 క్షారాల స్థానం చదివే ఎంజైమ్‌తో కత్తిరిస్తారు. దాదాపు ఎన్ని కోతలు పడతాయి, ఎన్ని ముక్కలు వస్తాయి?",
  "s4b":"సరళ ముక్కను {n} సార్లు కత్తిరిస్తే {n} + 1 = {m} ముక్కలు వస్తాయి.",
  "a4":"దాదాపు {n} కోతలు, {m} ముక్కలు",
  "ex.tobacco":"🌿 నులిపురుగులకు వ్యతిరేకంగా ఆర్ఎన్ఏ జోక్యం పొగాకు","ex.cow":"🐄 జన్యుమార్పిడి ఆవు (రోసీ)",
  "ex.ada":"🏥 ఏడీఏ లోపానికి జన్యు చికిత్స","c.ex.tobacco":"పొగాకు పొలం",
  "c.ex.cow":"పాడి క్షేత్రం","c.ex.ada":"ఆసుపత్రి వార్డు",
  "c.prod.tobacco":"ద్విపోగుల ఆర్ఎన్ఏ నులిపురుగు ఎంఆర్ఎన్ఏను నిశ్శబ్దం చేస్తుంది","c.prod.cow":"మానవ α-లాక్టాల్బుమిన్ ఉన్న పాలు",
  "c.prod.ada":"లింఫోసైట్లు ఏడీఏ ఎంజైమ్ తయారుచేస్తాయి","c.anim.cow":"ఫలదీకరణ అండకణం",
  "c.anim.ada":"రోగి లింఫోసైట్","t3.tobacco":"ఆర్ఎన్ఏ జోక్యం: అగ్రోబ్యాక్టీరియం వాహకాలు నులిపురుగు-నిర్దిష్ట జన్యువులను పొగాకులోకి చేరుస్తాయి, దాంతో మొక్క అర్థ, వ్యతిరేకార్థ ఆర్ఎన్ఏ రెండూ తయారుచేస్తుంది. అవి కలిసి ద్విపోగుల ఆర్ఎన్ఏ అవుతాయి, అది నులిపురుగు మెలాయిడోగైనీ ఇన్‌కాగ్నిటా సరిపోలే ఎంఆర్ఎన్ఏను నిశ్శబ్దం చేస్తుంది, కాబట్టి పరాన్నజీవి వేర్లలో బతకలేదు.",
  "t3.cow":"జన్యుమార్పిడి జంతువులలో ఒక విదేశీ జన్యువు ఉంటుంది. 1997లో రోసీ అనే ఆవు మానవ α-లాక్టాల్బుమిన్ ఉన్న పాలు ఇచ్చింది, ఇవి సాధారణ ఆవు పాల కంటే మానవ శిశువులకు సమతుల్యమైనవి. ఇవి వ్యాధుల అధ్యయనానికి, జీవ ఉత్పత్తుల తయారీకి, టీకాలు, రసాయనాల భద్రత పరీక్షకు ఉపయోగపడతాయి.","t3.ada":"ఏడీఏ లోపానికి జన్యు చికిత్స (1990): రోగి రక్తంలోని లింఫోసైట్లను వర్ధనంలో పెంచి, రిట్రోవైరల్ వాహకంతో పనిచేసే ఏడీఏ జన్యువును చేర్చి, కణాలను తిరిగి ఇస్తారు. ఈ కణాలు శాశ్వతంగా బతకవు కాబట్టి మళ్లీ మళ్లీ చేయాలి; తొలి పిండ కణాలలో జన్యువును చేరిస్తే శాశ్వత నివారణ కావచ్చు. చికిత్స నిపుణులు మాత్రమే చేస్తారు.",
  "t5":"వ్యవసాయంలో జీవసాంకేతికత: హరిత విప్లవం మెరుగైన రకాలు, ఎరువులు, పురుగుమందులతో ఆహార ఉత్పత్తి పెంచింది. కణజాల వర్ధనంలో ఒక ఎక్స్‌ప్లాంట్ నుంచి నిర్జీవాణు పోషక యానకంపై పూర్తి మొక్కను పెంచుతారు (సంపూర్ణ శక్తి); సూక్ష్మ వ్యాప్తి వేలాది ఒకేలాంటి మొక్కలను (సొమాక్లోన్లు), విభాజ్య కణజాల వర్ధనం వైరస్ రహిత మొక్కలను ఇస్తుంది. దేహకణ సంకరణంలో రెండు మొక్కల ప్రోటోప్లాస్ట్‌లను కలుపుతారు, టమాటా, బంగాళదుంప (పొమాటో) వంటివి.","t6":"వైద్యంలో జీవసాంకేతికత: మానవ ఇన్సులిన్‌ను ఇప్పుడు ఈ. కోలైలో తయారైన A, B శృంఖలాలను కలిపి తయారుచేస్తారు (1983); జన్యు చికిత్స జన్యు లోపాన్ని సరిచేస్తుంది; అణు నిర్ధారణ (పునఃసంయోజక డీఎన్ఏ, పీసీఆర్, ఎలీసా) వ్యాధికారకాలను చాలా తక్కువ సంఖ్యలో ఉన్నా త్వరగా గుర్తిస్తుంది.",
  "t7":"నైతికత: జన్యుమార్పిడి పరిశోధన చెల్లుబాటు, అలాంటి జీవులు ప్రజా వినియోగానికి సురక్షితమా అనే విషయాలను భారత జన్యు ఇంజనీరింగ్ మూల్యాంకన కమిటీ (జీఈఏసీ) నిర్ణయిస్తుంది, ఎందుకంటే జీవులను మార్చడం ఊహించని ప్రభావాలు కలిగించవచ్చు.","t8":"జీవ పేటెంట్లు, జీవచౌర్యం: పేటెంట్ ఆవిష్కర్తకు ఒక ఉత్పత్తిపై హక్కులు ఇస్తుంది. 1997లో ఒక అమెరికా కంపెనీ భారత రైతుల రకాల నుంచి వచ్చిన బాస్మతి తరహా బియ్యంపై పేటెంట్ పొందింది; అనుమతి, పరిహారం లేకుండా జీవ వనరులు, సంప్రదాయ జ్ఞానాన్ని వాడటం జీవచౌర్యం. అలాంటి జ్ఞానాన్ని కాపాడటానికి భారతదేశం తన పేటెంట్ చట్టాన్ని సవరించింది.",
  "q5":"కణజాల వర్ధనం: ఒక ఎక్స్‌ప్లాంట్ ప్రతి 4 వారాల ఉపవర్ధనంలో {m} కొమ్మలు ఇస్తుంది. {n} ఉపవర్ధనాల తర్వాత ఎన్ని మొక్కలు ఉంటాయి?","s5c":"మొత్తం {w} వారాలు: ఒక జనక మొక్క నుంచి అనేక ఒకేలాంటి సొమాక్లోన్లు.",
  "a5":"{w} వారాల్లో {p} మొక్కలు","q6":"ఇది జీవసాంకేతికత యొక్క ఏ అనువర్తనం? {a}",
  "s6a":"దీన్ని పాఠ్యపుస్తక శీర్షికలతో జతచేయండి: వ్యవసాయం, వైద్యం, జన్యుమార్పిడి జంతువులు, నైతికత, పేటెంట్లు.","ap.0":"బాసిల్లస్ థురింజియెన్సిస్ క్రై జన్యువులు పత్తిని కాయతొలుచు పురుగుకు నిరోధకంగా చేస్తాయి",
  "ap.1":"పొగాకు మొక్కలు నులిపురుగు ఎంఆర్ఎన్ఏను నిశ్శబ్దం చేసే ద్విపోగుల ఆర్ఎన్ఏ తయారుచేస్తాయి","ap.2":"ఎంజైమ్ లోపం చికిత్సకు పిల్లవాడి లింఫోసైట్లలో పనిచేసే జన్యువును చేరుస్తారు",
  "ap.3":"ఒక ఆవు పాలలో మానవ ప్రోటీన్ ఉంటుంది","ap.4":"టమాటా, బంగాళదుంప ప్రోటోప్లాస్ట్‌లను కలిపి కొత్త మొక్కను తయారుచేస్తారు",
  "ap.5":"రైతుల సంప్రదాయ రకాల నుంచి వచ్చిన బియ్యంపై వారి అనుమతి లేకుండా ఒక కంపెనీ పేటెంట్ తీసుకుంటుంది","aw.0":"క్రై ప్రోటీన్లు కీటక డింభకాలను చంపుతాయి, కాబట్టి పంటకు తక్కువ పురుగుమందు చాలు.",
  "aw.1":"పరాన్నజీవి జన్యువు నిశ్శబ్దమై అది బతకలేదు.","aw.2":"జన్యు లోపాన్ని సరిచేస్తుంది; ఏడీఏ లోపం మొదటి సందర్భం (1990).",
  "aw.3":"విదేశీ జన్యువు జంతువులో వ్యక్తమవుతుంది; రోసీ (1997).","aw.4":"కణకవచాలు తొలగించి ప్రోటోప్లాస్ట్‌లను కలిపారు: పొమాటో.",
  "aw.5":"అనుమతి, పరిహారం లేకుండా జీవ వనరుల వినియోగం.","an.0":"బీటీ పంట (వ్యవసాయం)",
  "an.1":"ఆర్ఎన్ఏ జోక్యం (వ్యవసాయం)","an.2":"జన్యు చికిత్స (వైద్యం)",
  "an.3":"జన్యుమార్పిడి జంతువు","an.4":"దేహకణ సంకరణ (కణజాల వర్ధనం)",
  "an.5":"జీవచౌర్యం (నైతికత, పేటెంట్లు)"
 },
 ta:{
  "sw.i.cotton":"ஒரு பருத்தி வயலில் காய்ப்புழுக்கள் பயிரைத் தின்கின்றன. அறிவியலாளர்கள் பருத்திக்கு ஒரு மண் பாக்டீரியத்தின் மரபணுவைத் தருகிறார்கள்.","sw.i.insulin":"நீரிழிவு உள்ளவர்களுக்கு இன்சுலின் தேவை. அறிவியலாளர்கள் மனித இன்சுலின் மரபணுவைப் பாக்டீரியாவுக்குள் செலுத்துகிறார்கள்.","sw.i.rice":"பல குழந்தைகளுக்கு வைட்டமின் A குறைபாடு உள்ளது. அறிவியலாளர்கள் பீட்டா-கரோட்டினை உருவாக்கும் மரபணுக்களை அரிசிக்குத் தருகிறார்கள் (உடல் அதை வைட்டமின் A ஆக மாற்றுகிறது).","sw.i.brinjal":"ஒரு துளைப்பான் பூச்சி கத்தரியைக் கெடுக்கிறது. அறிவியலாளர்கள் கத்தரிக்கு ஒரு மண் பாக்டீரியத்தின் மரபணுவைத் தருகிறார்கள்.","sw.i.tobacco":"சிறிய புழுக்கள் (நூற்புழுக்கள்) புகையிலை வேர்களைத் தாக்குகின்றன. அறிவியலாளர்கள் அந்தப் புழுவைத் தடுக்கும் மரபணுக்களைப் புகையிலைக்குத் தருகிறார்கள்.","sw.i.cow":"அறிவியலாளர்கள் ஒரு பசுவுக்கு மனித மரபணுவைத் தந்தார்கள்; அதனால் அதன் பால் மனிதக் குழந்தைகளுக்கு மேலும் பொருந்தும்.","sw.i.ada":"ஒரு குழந்தைக்கு உடலின் பாதுகாப்பு மண்டலத்துக்குத் தேவையான ஒரு நொதி (ஏடிஏ) இல்லை. மருத்துவர்கள் குழந்தையின் இரத்த செல்களில் சரியாக வேலை செய்யும் ஒரு மரபணுவைச் சேர்க்கிறார்கள்.","sw.gene":"மரபணுவின் நீளம் {G} bp (bp, கார இணைகள்: டிஎன்ஏ எழுத்துகளின் ஜோடிகள்).","sw.idea":"<b>மரபணுப் பொறியியல்</b> ஒரு பயனுள்ள மரபணுவை வேறொரு உயிரினத்துக்குள் கொண்டு செல்கிறது. ஒரு \"கத்தரிக்கோல்\" நொதி டிஎன்ஏவை வெட்டுகிறது, மரபணு கடத்தி டிஎன்ஏவின் ஒரு சிறு வளையத்தில் (<b>பிளாஸ்மிட்</b>) ஒட்டப்படுகிறது, ஒரு \"பசை\" நொதி (லைகேஸ்) முனைகளை இணைக்கிறது.","sw.ring":"வளைய நீளம்: {V} + {G} = <b>{L} bp</b>. அதில் புதிய மரபணுவின் பங்கு {G} ÷ {L} = {f} %.","sw.cut":"கத்தரிக்கோல் {k} எழுத்து நீளமுள்ள ஒரு குறியீட்டைத் தேடுகிறது. தற்செயலாக அது ஒவ்வொரு {pw} = {P} எழுத்துகளுக்கு ஒருமுறை வருகிறது, எனவே வளையத்தில் {L} ÷ {P} ≈ <b>{s}</b> அத்தகைய இடங்கள் உள்ளன.","sw.few":"1 க்கும் குறைவு: நல்லது, ஏனெனில் கத்தரிக்கோல் பிளாஸ்மிட்டை ஒரே இடத்தில் மட்டும் வெட்ட வேண்டும் என்று பொறியாளர்கள் விரும்புகிறார்கள்.","sw.many":"1 க்கும் அதிகம்: வளையம் பல இடங்களில் வெட்டப்படலாம், எனவே பொறியாளர்கள் நீளமான குறியீட்டைத் தேர்ந்தெடுப்பார்கள்.","sw.e.cotton":"இப்போது பருத்திச் செடி பிடி புரதத்தை உருவாக்குகிறது; அது காய்ப்புழுக்களுக்குத் தீங்கு செய்கிறது.","sw.e.insulin":"இப்போது பாக்டீரியா பெரிய தொட்டிகளில் மனித இன்சுலினை உருவாக்குகின்றன.","sw.e.rice":"இப்போது அரிசி மணி பீட்டா-கரோட்டினை உருவாக்கித் தங்க நிறமாகத் தெரிகிறது.","sw.e.brinjal":"இப்போது கத்தரிச் செடி பிடி புரதத்தை உருவாக்குகிறது; அது துளைப்பானுக்குத் தீங்கு செய்கிறது.","sw.e.tobacco":"இப்போது வேர்கள் புழுவின் ஒரு முக்கிய மரபணுவை நிறுத்தும் ஆர்என்ஏவை உருவாக்குகின்றன, எனவே புழு அங்கே வாழ முடியாது.","sw.e.cow":"அந்த மரபணு கருவுற்ற ஒரு முட்டை செல்லுக்குள் செலுத்தப்பட்டது; பசு வளர்ந்து மனிதப் பால் புரதம் கொண்ட பாலைத் தந்தது.","sw.e.ada":"இப்போது குழந்தையின் இரத்த செல்கள் ஏடிஏ நொதியை உருவாக்குகின்றன. இந்தச் சிகிச்சையை வல்லுநர்கள் மட்டுமே செய்கிறார்கள்.","sw.debate":"மரபணு மாற்றப் பயிர்கள் பற்றி மக்கள் இன்னும் விவாதிக்கிறார்கள்: குறைந்த தெளிப்பு ஒரு பக்கம், பாதுகாப்பு, செலவு பற்றிய கவலைகள் மறு பக்கம்.","sw.try":"முயன்று பாருங்கள்: \"அடையாளத் தளம் k\" நகர்த்தியை மாற்றி, வளையத்தில் உள்ள சிவப்புக் குறிகளை (தற்செயல் வெட்டு இடங்கள்) பாருங்கள்.",
  "name":"மரபணுப் பொறியியல், மரபணு மாற்றப் பயிர்கள்",
  "fsub":"V = பிளாஸ்மிட் (கடத்தி) நீளம், G = மரபணு நீளம், L = மறுசேர்க்கை டிஎன்ஏ நீளம் (bp = கார இணைகள்); n = k காரத் தளங்களின் எதிர்பார்க்கும் எண்ணிக்கை (ஏறக்குறைய ஒவ்வொரு 4ᵏ காரங்களுக்கும் ஒன்று)",
  "idea":"மரபணுப் பொறியியல் பயனுள்ள மரபணுவை வேறொரு உயிரினத்துக்குள் செலுத்துகிறது. கட்டுப்பாட்டு நொதி டிஎன்ஏவை ஒரு சிறிய அடையாளத் தளத்தில் வெட்டுகிறது, மரபணு கடத்தி டிஎன்ஏ வளையத்தில் (பிளாஸ்மிட்) ஒட்டப்படுகிறது, டிஎன்ஏ லைகேஸ் முனைகளை இணைக்கிறது, இந்த மறுசேர்க்கை டிஎன்ஏவைப் பெற்ற செல் புதிய புரதத்தை உருவாக்குகிறது.",
  "p.G":"மரபணு நீளம் G","p.V":"பிளாஸ்மிட் நீளம் V","p.k":"அடையாளத் தளம் k (காரங்கள்)",
  "ex.cotton":"🌱 வயலில் பிடி பருத்தி","ex.insulin":"💉 பாக்டீரியா உருவாக்கும் இன்சுலின்","ex.rice":"🍚 மதிய உணவில் தங்க அரிசி","ex.brinjal":"🍆 சந்தையில் பூச்சி எதிர்ப்புக் கத்தரி",
  "v.L":"மறுசேர்க்கை டிஎன்ஏ L","v.f":"புதிய மரபணுவின் பங்கு","v.P":"ஒரு தளம் இத்தனைக்கு ஒருமுறை","v.s":"L இல் எதிர்பார்க்கும் தளங்கள்","v.sV":"பிளாஸ்மிட்டில் எதிர்பார்க்கும் தளங்கள்",
  "c.ex.cotton":"பருத்தி வயல்","c.ex.insulin":"இன்சுலின் தொழிற்சாலை","c.ex.rice":"பள்ளி மதிய உணவு","c.ex.brinjal":"காய்கறிச் சந்தை",
  "c.gene":"மரபணு","c.vec":"பிளாஸ்மிட்","c.bact":"பாக்டீரியம்","c.plant":"தாவர செல்",
  "c.prod.cotton":"பிடி புரதம் உருவாக்கம்","c.prod.insulin":"இன்சுலின் உருவாக்கம்","c.prod.rice":"பீட்டா-கரோட்டின் உருவாக்கம்","c.prod.brinjal":"பிடி புரதம் உருவாக்கம்",
  "c.s1":"நொதியால் வெட்டு","c.s2":"மரபணுவை ஒட்டு","c.s3":"லைகேஸால் இணை","c.s4":"செல்லுக்குள் செலுத்து","c.sites":"தளங்கள் ≈ {s}","c.tick":"சிவப்புக் குறிகள்: தற்செயலாக ≈ {s} தளங்கள்",
  "t1":"{g} bp மரபணு {v} bp பிளாஸ்மிட்டில் ஒட்டப்படுகிறது, எனவே மறுசேர்க்கை டிஎன்ஏ வளையம் {L} bp ({kb} kb).",
  "t2":"{k} காரங்களின் தளம் ஏறக்குறைய ஒவ்வொரு 4^{k} = {P} காரங்களுக்கும் ஒருமுறை வருகிறது, எனவே இந்த வளையத்தில் தற்செயலாக ஏறக்குறைய {s} அத்தகைய தளங்கள் உள்ளன. பிளாஸ்மிட்டை ஒரே இடத்தில் வெட்டும் நொதியைத் தேர்ந்தெடுக்கிறார்கள்.",
  "t3.cotton":"பிடி பருத்தியில் மண் பாக்டீரியத்தின் மரபணு உள்ளது; அது காய்ப்புழுக்களுக்கு நச்சான புரதத்தை உருவாக்குகிறது. அமெரிக்காவில் 1996 முதலும் இந்தியாவில் 2002 முதலும் பயிரிடப்படுகிறது. ஆதரவாளர்கள் குறைந்த பூச்சிக்கொல்லித் தெளிப்பைக் காட்டுகிறார்கள்; விமர்சகர்கள் இளஞ்சிவப்புக் காய்ப்புழு எதிர்ப்புத் திறன் பெற்றதையும் விதை விலையையும் காட்டுகிறார்கள்.",
  "t3.insulin":"1982 முதல் நீரிழிவு உள்ளவர்கள், மனித இன்சுலின் மரபணு கொண்ட பாக்டீரியா உருவாக்கும் மனித இன்சுலினைப் பயன்படுத்துகிறார்கள். அதற்கு முன் இன்சுலின் பன்றி, மாடுகளின் கணையத்திலிருந்து கிடைத்தது.",
  "t3.rice":"தங்க அரிசி பீட்டா-கரோட்டினை உருவாக்குகிறது; உடல் அதை வைட்டமின் A ஆக மாற்றுகிறது. பிலிப்பைன்ஸ் 2021 இல் அதன் சாகுபடிக்கு ஒப்புதல் அளித்தது, 2024 இல் ஒரு நீதிமன்றம் அதை நிறுத்தி வைத்தது. ஆதரவாளர்கள் வைட்டமின் A குறைபாட்டை எதிர்க்கும் வழியாகப் பார்க்கிறார்கள்; விமர்சகர்கள் பல்வகை உணவை விரும்பி மேலும் ஆய்வு கேட்கிறார்கள்.",
  "t3.brinjal":"பிடி கத்தரி காய், தண்டு துளைப்பானைத் தாங்குகிறது. வங்காளதேச விவசாயிகள் 2014 முதல் இதைப் பயிரிடுகிறார்கள்; இந்தியாவில் 2010 இல் மேலும் ஆய்வுக்காக அதன் வெளியீடு நிறுத்தி வைக்கப்பட்டது. ஆதரவாளர்கள் குறைந்த தெளிப்பைக் காட்டுகிறார்கள்; விமர்சகர்கள் பாதுகாப்பு, பல்லுயிர் பற்றி நீண்டகாலத் தரவு கேட்கிறார்கள்.",
  "t4":"கேளுங்கள்: 6 காரத் தளம் 4 காரத் தளத்தை விட ஏன் மிக அரிது? ஒவ்வொரு கூடுதல் காரமும் தற்செயல் பொருத்தத்தை 4 மடங்கு குறைக்கிறது. k ஐ மாற்றிச் சிவப்புக் குறிகளைப் பாருங்கள்.",
  "q1":"பலகையில்: {g} bp மரபணு {v} bp பிளாஸ்மிட்டில் இணைக்கப்படுகிறது, நொதி {k} காரத் தளத்தைப் படிக்கிறது. மறுசேர்க்கை டிஎன்ஏவின் நீளம் என்ன, அதில் தற்செயலாக எத்தனை அத்தகைய தளங்கள் எதிர்பார்க்கலாம்?",
  "a1":"L = {L} bp, ஏறக்குறைய {s} தளங்கள்",
  "q2":"தற்செயலான காரங்கள் கொண்ட டிஎன்ஏவில் {k} காரங்களின் அடையாளத் தளம் சராசரியாக எவ்வளவு அடிக்கடி வரும்?",
  "s2a":"ஒவ்வொரு காரமும் 4 இல் 1 வாய்ப்புடன் பொருந்துகிறது, எனவே {k} காரங்களும் 4^{k} இல் 1 வாய்ப்புடன் பொருந்துகின்றன.",
  "a2":"ஏறக்குறைய ஒவ்வொரு {n} காரங்களுக்கும் ஒருமுறை",
  "q3":"{g} kb மரபணு {v} kb பிளாஸ்மிட்டில் ஒட்டப்படுகிறது. மறுசேர்க்கை பிளாஸ்மிட்டின் நீளம் கார இணைகளில் என்ன?",
  "a3":"{L} bp",
  "q4":"{L} bp நீளமுள்ள நேரான டிஎன்ஏ மூலக்கூறு 6 காரத் தளத்தைப் படிக்கும் நொதியால் வெட்டப்படுகிறது. ஏறக்குறைய எத்தனை வெட்டுகள், எத்தனை துண்டுகள்?",
  "s4b":"நேரான துண்டை {n} முறை வெட்டினால் {n} + 1 = {m} துண்டுகள் கிடைக்கும்.",
  "a4":"ஏறக்குறைய {n} வெட்டுகள், {m} துண்டுகள்",
  "ex.tobacco":"🌿 நூற்புழுக்களுக்கு எதிரான ஆர்என்ஏ குறுக்கீட்டுப் புகையிலை","ex.cow":"🐄 மரபணு மாற்றப் பசு (ரோஸி)",
  "ex.ada":"🏥 ஏடிஏ குறைபாட்டுக்கு மரபணு சிகிச்சை","c.ex.tobacco":"புகையிலை வயல்",
  "c.ex.cow":"பால் பண்ணை","c.ex.ada":"மருத்துவமனை வார்டு",
  "c.prod.tobacco":"இரட்டை இழை ஆர்என்ஏ நூற்புழுவின் எம்ஆர்என்ஏவை அமைதிப்படுத்துகிறது","c.prod.cow":"மனித α-லாக்டால்புமின் உள்ள பால்",
  "c.prod.ada":"லிம்ஃபோசைட்டுகள் ஏடிஏ நொதியை உருவாக்குகின்றன","c.anim.cow":"கருவுற்ற முட்டை",
  "c.anim.ada":"நோயாளியின் லிம்ஃபோசைட்","t3.tobacco":"ஆர்என்ஏ குறுக்கீடு: அக்ரோபாக்டீரியக் கடத்திகள் நூற்புழு-சார்ந்த மரபணுக்களைப் புகையிலைக்குள் செலுத்துகின்றன; இதனால் தாவரம் பொருள், எதிர்ப்பொருள் ஆர்என்ஏ இரண்டையும் உருவாக்குகிறது. இவை சேர்ந்து இரட்டை இழை ஆர்என்ஏ ஆகி, நூற்புழு மெலாய்டோகைனி இன்காக்னிட்டாவின் பொருந்தும் எம்ஆர்என்ஏவை அமைதிப்படுத்துகின்றன; எனவே ஒட்டுண்ணி வேர்களில் உயிர்வாழ முடியாது.",
  "t3.cow":"மரபணு மாற்ற விலங்குகளில் ஒரு அயல் மரபணு உள்ளது. 1997-இல் ரோஸி என்ற பசு மனித α-லாக்டால்புமின் உள்ள பாலைத் தந்தது; இது சாதாரணப் பசும்பாலை விட மனிதக் குழந்தைகளுக்குச் சமச்சீரானது. இவ்விலங்குகள் நோய் ஆய்வு, உயிரியல் பொருள் உற்பத்தி, தடுப்பூசி மற்றும் வேதிப்பொருள் பாதுகாப்புச் சோதனைக்குப் பயன்படுகின்றன.","t3.ada":"ஏடிஏ குறைபாட்டுக்கு மரபணு சிகிச்சை (1990): நோயாளியின் இரத்த லிம்ஃபோசைட்டுகள் வளர்ப்பில் வளர்க்கப்பட்டு, ரெட்ரோவைரஸ் கடத்தி மூலம் செயல்படும் ஏடிஏ மரபணு செலுத்தப்பட்டு, செல்கள் திரும்ப உடலுக்குத் தரப்படுகின்றன. இச்செல்கள் நிரந்தரமாக வாழாததால் மீண்டும் செய்ய வேண்டும்; தொடக்கக் கருநிலை செல்களில் மரபணுவைச் செலுத்தினால் நிரந்தரத் தீர்வாகலாம். சிகிச்சையை நிபுணர்கள் மட்டுமே செய்கின்றனர்.",
  "t5":"வேளாண்மையில் உயிரித் தொழில்நுட்பம்: பசுமைப் புரட்சி மேம்பட்ட ரகங்கள், உரங்கள், பூச்சிக்கொல்லிகளால் உணவு உற்பத்தியை உயர்த்தியது. திசு வளர்ப்பில் ஒரு தாவரப் பகுதியிலிருந்து நுண்ணுயிரற்ற ஊட்ட ஊடகத்தில் முழுத் தாவரம் வளர்க்கப்படுகிறது (முழுஆற்றல்); நுண்பெருக்கம் ஆயிரக்கணக்கான ஒத்த தாவரங்களை (சோமாக்ளோன்கள்) தருகிறது; ஆக்குத்திசு வளர்ப்பு வைரஸ் இல்லாத் தாவரங்களைத் தருகிறது. உடல் செல் கலப்பில் தக்காளி, உருளைக்கிழங்கு (பொமாட்டோ) போன்ற இரு தாவரங்களின் புரோட்டோபிளாஸ்ட்கள் இணைக்கப்படுகின்றன.","t6":"மருத்துவத்தில் உயிரித் தொழில்நுட்பம்: மனித இன்சுலின் இப்போது ஈ. கோலையில் உருவான A, B சங்கிலிகளை இணைத்து உருவாக்கப்படுகிறது (1983); மரபணு சிகிச்சை மரபணுக் குறைபாட்டைச் சரிசெய்கிறது; மூலக்கூறு நோயறிதல் (மறுசேர்க்கை டிஎன்ஏ, பிசிஆர், எலைசா) மிகக் குறைந்த எண்ணிக்கையிலும் நோய்க்கிருமிகளை முன்கூட்டியே கண்டறிகிறது.",
  "t7":"அறநெறி: மரபணு மாற்ற ஆய்வின் செல்லுபடியையும் அத்தகைய உயிரினங்கள் பொதுப் பயன்பாட்டுக்குப் பாதுகாப்பானவையா என்பதையும் இந்தியாவின் மரபணுப் பொறியியல் மதிப்பீட்டுக் குழு (ஜிஇஏசி) முடிவு செய்கிறது, ஏனெனில் உயிரினங்களை மாற்றுவது எதிர்பாராத விளைவுகளை ஏற்படுத்தலாம்.","t8":"உயிரிக் காப்புரிமையும் உயிரித் திருட்டும்: காப்புரிமை ஒரு கண்டுபிடிப்பாளருக்குப் பொருளின் மீது உரிமை தருகிறது. 1997-இல் ஒரு அமெரிக்க நிறுவனம் இந்திய விவசாயிகளின் ரகங்களிலிருந்து பெற்ற பாஸ்மதி வகை அரிசிக்குக் காப்புரிமை பெற்றது; அனுமதியோ இழப்பீடோ இன்றி உயிரி வளங்களையும் மரபு அறிவையும் பயன்படுத்துவது உயிரித் திருட்டு. இத்தகைய அறிவைக் காக்க இந்தியா தன் காப்புரிமைச் சட்டத்தைத் திருத்தியது.",
  "q5":"திசு வளர்ப்பு: ஒரு தாவரப் பகுதி ஒவ்வொரு 4 வார துணை வளர்ப்பிலும் {m} தளிர்களைத் தருகிறது. {n} துணை வளர்ப்புகளுக்குப் பின் எத்தனை நாற்றுகள்?","s5c":"மொத்தம் {w} வாரங்கள்: ஒரு பெற்றோர் தாவரம் பல ஒத்த சோமாக்ளோன்களைத் தருகிறது.",
  "a5":"{w} வாரங்களில் {p} நாற்றுகள்","q6":"இது உயிரித் தொழில்நுட்பத்தின் எந்தப் பயன்பாடு? {a}",
  "s6a":"பாடநூல் தலைப்புகளுடன் பொருத்துங்கள்: வேளாண்மை, மருத்துவம், மரபணு மாற்ற விலங்குகள், அறநெறி, காப்புரிமை.","ap.0":"பேசில்லஸ் துரிஞ்சியென்சிஸின் கிரை மரபணுக்கள் பருத்தியைக் காய்ப்புழுவுக்கு எதிர்ப்புத்திறன் உடையதாக்குகின்றன",
  "ap.1":"புகையிலைத் தாவரங்கள் நூற்புழுவின் எம்ஆர்என்ஏவை அமைதிப்படுத்தும் இரட்டை இழை ஆர்என்ஏவை உருவாக்குகின்றன","ap.2":"நொதிக் குறைபாட்டைச் சரிசெய்ய ஒரு குழந்தையின் லிம்ஃபோசைட்டுகளில் செயல்படும் மரபணு செலுத்தப்படுகிறது",
  "ap.3":"ஒரு பசுவின் பாலில் மனிதப் புரதம் உள்ளது","ap.4":"தக்காளி, உருளைக்கிழங்கின் புரோட்டோபிளாஸ்ட்கள் இணைக்கப்பட்டுப் புதிய தாவரம் உருவாகிறது",
  "ap.5":"விவசாயிகளின் மரபு ரகங்களிலிருந்து பெற்ற அரிசிக்கு அவர்களின் ஒப்புதலின்றி ஒரு நிறுவனம் காப்புரிமை பெறுகிறது","aw.0":"கிரை புரதங்கள் பூச்சி லார்வாக்களைக் கொல்கின்றன, எனவே பயிருக்குக் குறைந்த பூச்சிக்கொல்லி போதும்.",
  "aw.1":"ஒட்டுண்ணியின் மரபணு அமைதியாகிறது, அதனால் அது உயிர்வாழ முடியாது.","aw.2":"மரபணுக் குறைபாட்டைச் சரிசெய்கிறது; ஏடிஏ குறைபாடு முதல் நிகழ்வு (1990).",
  "aw.3":"அயல் மரபணு விலங்கில் வெளிப்படுகிறது; ரோஸி (1997).","aw.4":"செல் சுவர்களை நீக்கிப் புரோட்டோபிளாஸ்ட்களை இணைத்தல்: பொமாட்டோ.",
  "aw.5":"அனுமதியோ இழப்பீடோ இன்றி உயிரி வளங்களைப் பயன்படுத்துதல்.","an.0":"பிடி பயிர் (வேளாண்மை)",
  "an.1":"ஆர்என்ஏ குறுக்கீடு (வேளாண்மை)","an.2":"மரபணு சிகிச்சை (மருத்துவம்)",
  "an.3":"மரபணு மாற்ற விலங்கு","an.4":"உடல் செல் கலப்பு (திசு வளர்ப்பு)",
  "an.5":"உயிரித் திருட்டு (அறநெறி, காப்புரிமை)"
 },
 kn:{
  "sw.i.cotton":"ಒಂದು ಹತ್ತಿ ಹೊಲದಲ್ಲಿ ಕಾಯಿಕೊರಕ ಹುಳುಗಳು ಬೆಳೆಯನ್ನು ತಿನ್ನುತ್ತವೆ. ವಿಜ್ಞಾನಿಗಳು ಹತ್ತಿಗೆ ಮಣ್ಣಿನ ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಜೀನ್ ಕೊಡುತ್ತಾರೆ.","sw.i.insulin":"ಮಧುಮೇಹ ಇರುವವರಿಗೆ ಇನ್ಸುಲಿನ್ ಬೇಕು. ವಿಜ್ಞಾನಿಗಳು ಮಾನವ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಅನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಸೇರಿಸುತ್ತಾರೆ.","sw.i.rice":"ಅನೇಕ ಮಕ್ಕಳಿಗೆ ವಿಟಮಿನ್ A ಕೊರತೆ ಇದೆ. ವಿಜ್ಞಾನಿಗಳು ಬೀಟಾ-ಕ್ಯಾರೋಟಿನ್ ತಯಾರಿಸುವ ಜೀನ್‌ಗಳನ್ನು ಭತ್ತಕ್ಕೆ ಕೊಡುತ್ತಾರೆ (ದೇಹ ಅದನ್ನು ವಿಟಮಿನ್ A ಆಗಿ ಬದಲಿಸುತ್ತದೆ).","sw.i.brinjal":"ಒಂದು ಕೊರಕ ಕೀಟ ಬದನೆಯನ್ನು ಹಾಳುಮಾಡುತ್ತದೆ. ವಿಜ್ಞಾನಿಗಳು ಬದನೆಗೆ ಮಣ್ಣಿನ ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಜೀನ್ ಕೊಡುತ್ತಾರೆ.","sw.i.tobacco":"ಪುಟ್ಟ ಹುಳುಗಳು (ಜಂತುಹುಳುಗಳು) ತಂಬಾಕಿನ ಬೇರುಗಳ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತವೆ. ವಿಜ್ಞಾನಿಗಳು ಆ ಹುಳುವನ್ನು ತಡೆಯುವ ಜೀನ್‌ಗಳನ್ನು ತಂಬಾಕಿಗೆ ಕೊಡುತ್ತಾರೆ.","sw.i.cow":"ವಿಜ್ಞಾನಿಗಳು ಒಂದು ಹಸುವಿಗೆ ಮಾನವ ಜೀನ್ ಕೊಟ್ಟರು; ಅದರಿಂದ ಅದರ ಹಾಲು ಮಾನವ ಶಿಶುಗಳಿಗೆ ಹೆಚ್ಚು ಸೂಕ್ತವಾಗುತ್ತದೆ.","sw.i.ada":"ಒಂದು ಮಗುವಿಗೆ ದೇಹದ ರಕ್ಷಣಾ ವ್ಯವಸ್ಥೆಗೆ ಬೇಕಾದ ಒಂದು ಕಿಣ್ವ (ಎಡಿಎ) ಇಲ್ಲ. ವೈದ್ಯರು ಮಗುವಿನ ರಕ್ತ ಕೋಶಗಳಿಗೆ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುವ ಒಂದು ಜೀನ್ ಸೇರಿಸುತ್ತಾರೆ.","sw.gene":"ಜೀನ್‌ನ ಉದ್ದ {G} bp (bp, ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು: ಡಿಎನ್‌ಎ ಅಕ್ಷರಗಳ ಜೋಡಿಗಳು).","sw.idea":"<b>ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್</b> ಒಂದು ಉಪಯುಕ್ತ ಜೀನ್ ಅನ್ನು ಇನ್ನೊಂದು ಜೀವಿಗೆ ಸಾಗಿಸುತ್ತದೆ. ಒಂದು \"ಕತ್ತರಿ\" ಕಿಣ್ವ ಡಿಎನ್‌ಎ ಕತ್ತರಿಸುತ್ತದೆ, ಜೀನ್ ಅನ್ನು ವಾಹಕ ಡಿಎನ್‌ಎಯ ಪುಟ್ಟ ಉಂಗುರಕ್ಕೆ (<b>ಪ್ಲಾಸ್ಮಿಡ್</b>) ಅಂಟಿಸಲಾಗುತ್ತದೆ, ಒಂದು \"ಅಂಟು\" ಕಿಣ್ವ (ಲೈಗೇಸ್) ತುದಿಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ.","sw.ring":"ಉಂಗುರದ ಉದ್ದ: {V} + {G} = <b>{L} bp</b>. ಅದರಲ್ಲಿ ಹೊಸ ಜೀನ್‌ನ ಪಾಲು {G} ÷ {L} = {f} %.","sw.cut":"ಕತ್ತರಿ {k} ಅಕ್ಷರ ಉದ್ದದ ಒಂದು ಸಂಕೇತವನ್ನು ಹುಡುಕುತ್ತದೆ. ಆಕಸ್ಮಿಕವಾಗಿ ಅದು ಪ್ರತಿ {pw} = {P} ಅಕ್ಷರಗಳಲ್ಲಿ ಒಮ್ಮೆ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಂಗುರದಲ್ಲಿ {L} ÷ {P} ≈ <b>{s}</b> ಅಂತಹ ತಾಣಗಳಿವೆ.","sw.few":"1 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಒಳ್ಳೆಯದು, ಏಕೆಂದರೆ ಕತ್ತರಿ ಪ್ಲಾಸ್ಮಿಡ್ ಅನ್ನು ಒಂದೇ ಜಾಗದಲ್ಲಿ ಕತ್ತರಿಸಬೇಕೆಂದು ಎಂಜಿನಿಯರ್‌ಗಳು ಬಯಸುತ್ತಾರೆ.","sw.many":"1 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಉಂಗುರ ಹಲವು ಜಾಗಗಳಲ್ಲಿ ಕತ್ತರಿಸಬಹುದು, ಆದ್ದರಿಂದ ಎಂಜಿನಿಯರ್‌ಗಳು ಉದ್ದವಾದ ಸಂಕೇತವನ್ನು ಆರಿಸುತ್ತಾರೆ.","sw.e.cotton":"ಈಗ ಹತ್ತಿ ಸಸ್ಯ ಬಿಟಿ ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತದೆ; ಅದು ಹುಳುಗಳಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ.","sw.e.insulin":"ಈಗ ಬ್ಯಾಕ್ಟೀರಿಯಾ ದೊಡ್ಡ ತೊಟ್ಟಿಗಳಲ್ಲಿ ಮಾನವ ಇನ್ಸುಲಿನ್ ತಯಾರಿಸುತ್ತವೆ.","sw.e.rice":"ಈಗ ಅಕ್ಕಿಯ ಕಾಳು ಬೀಟಾ-ಕ್ಯಾರೋಟಿನ್ ತಯಾರಿಸಿ ಚಿನ್ನದ ಬಣ್ಣದಲ್ಲಿ ಕಾಣುತ್ತದೆ.","sw.e.brinjal":"ಈಗ ಬದನೆ ಸಸ್ಯ ಬಿಟಿ ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತದೆ; ಅದು ಕೊರಕಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತದೆ.","sw.e.tobacco":"ಈಗ ಬೇರುಗಳು ಹುಳುವಿನ ಒಂದು ಮುಖ್ಯ ಜೀನ್ ಅನ್ನು ನಿಲ್ಲಿಸುವ ಆರ್‌ಎನ್‌ಎ ತಯಾರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಹುಳು ಅಲ್ಲಿ ಬದುಕಲಾರದು.","sw.e.cow":"ಆ ಜೀನ್ ಅನ್ನು ನಿಷೇಚಿತ ಅಂಡಕೋಶಕ್ಕೆ ಸೇರಿಸಲಾಯಿತು; ಹಸು ಬೆಳೆದು ಮಾನವ ಹಾಲಿನ ಪ್ರೋಟೀನ್ ಇರುವ ಹಾಲು ಕೊಟ್ಟಿತು.","sw.e.ada":"ಈಗ ಮಗುವಿನ ರಕ್ತ ಕೋಶಗಳು ಎಡಿಎ ಕಿಣ್ವವನ್ನು ತಯಾರಿಸುತ್ತವೆ. ಈ ಚಿಕಿತ್ಸೆಯನ್ನು ತಜ್ಞರು ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ.","sw.debate":"ಕುಲಾಂತರಿ ಬೆಳೆಗಳ ಬಗ್ಗೆ ಜನರು ಇನ್ನೂ ಚರ್ಚಿಸುತ್ತಾರೆ: ಕಡಿಮೆ ಸಿಂಪಡಣೆ ಒಂದು ಕಡೆ, ಸುರಕ್ಷತೆ ಮತ್ತು ವೆಚ್ಚದ ಚಿಂತೆಗಳು ಇನ್ನೊಂದು ಕಡೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಗುರುತಿನ ತಾಣ k\" ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಉಂಗುರದ ಮೇಲಿನ ಕೆಂಪು ಗುರುತುಗಳನ್ನು (ಆಕಸ್ಮಿಕ ಕತ್ತರಿಸುವ ತಾಣಗಳು) ನೋಡಿ.",
  "name":"ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಕುಲಾಂತರಿ ಬೆಳೆಗಳು",
  "fsub":"V = ಪ್ಲಾಸ್ಮಿಡ್ (ವಾಹಕ) ಉದ್ದ, G = ಜೀನ್ ಉದ್ದ, L = ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್‌ಎ ಉದ್ದ (bp = ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು); n = k ಪ್ರತ್ಯಾಮ್ಲಗಳ ನಿರೀಕ್ಷಿತ ತಾಣಗಳ ಸಂಖ್ಯೆ (ಸುಮಾರು ಪ್ರತಿ 4ᵏ ಪ್ರತ್ಯಾಮ್ಲಗಳಿಗೆ ಒಂದು)",
  "idea":"ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್ ಉಪಯುಕ್ತ ಜೀನ್ ಅನ್ನು ಇನ್ನೊಂದು ಜೀವಿಗೆ ಸೇರಿಸುತ್ತದೆ. ನಿರ್ಬಂಧಕ ಕಿಣ್ವ ಡಿಎನ್‌ಎ ಅನ್ನು ಸಣ್ಣ ಗುರುತಿನ ತಾಣದಲ್ಲಿ ಕತ್ತರಿಸುತ್ತದೆ, ಜೀನ್ ಅನ್ನು ವಾಹಕ ಡಿಎನ್‌ಎ ಉಂಗುರದಲ್ಲಿ (ಪ್ಲಾಸ್ಮಿಡ್) ಅಂಟಿಸಲಾಗುತ್ತದೆ, ಡಿಎನ್‌ಎ ಲೈಗೇಸ್ ತುದಿಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ, ಈ ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್‌ಎ ಪಡೆದ ಜೀವಕೋಶ ಹೊಸ ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತದೆ.",
  "p.G":"ಜೀನ್ ಉದ್ದ G","p.V":"ಪ್ಲಾಸ್ಮಿಡ್ ಉದ್ದ V","p.k":"ಗುರುತಿನ ತಾಣ k (ಪ್ರತ್ಯಾಮ್ಲಗಳು)",
  "ex.cotton":"🌱 ಹೊಲದಲ್ಲಿ ಬಿಟಿ ಹತ್ತಿ","ex.insulin":"💉 ಬ್ಯಾಕ್ಟೀರಿಯಾ ತಯಾರಿಸುವ ಇನ್ಸುಲಿನ್","ex.rice":"🍚 ಮಧ್ಯಾಹ್ನದ ಊಟದಲ್ಲಿ ಚಿನ್ನದ ಅಕ್ಕಿ","ex.brinjal":"🍆 ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಕೀಟ ನಿರೋಧಕ ಬದನೆ",
  "v.L":"ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್‌ಎ L","v.f":"ಹೊಸ ಜೀನ್‌ನ ಪಾಲು","v.P":"ಒಂದು ತಾಣ ಇಷ್ಟರಲ್ಲಿ ಒಮ್ಮೆ","v.s":"L ನಲ್ಲಿ ನಿರೀಕ್ಷಿತ ತಾಣಗಳು","v.sV":"ಪ್ಲಾಸ್ಮಿಡ್‌ನಲ್ಲಿ ನಿರೀಕ್ಷಿತ ತಾಣಗಳು",
  "c.ex.cotton":"ಹತ್ತಿ ಹೊಲ","c.ex.insulin":"ಇನ್ಸುಲಿನ್ ಕಾರ್ಖಾನೆ","c.ex.rice":"ಶಾಲೆಯ ಊಟ","c.ex.brinjal":"ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ",
  "c.gene":"ಜೀನ್","c.vec":"ಪ್ಲಾಸ್ಮಿಡ್","c.bact":"ಬ್ಯಾಕ್ಟೀರಿಯಂ","c.plant":"ಸಸ್ಯ ಕೋಶ",
  "c.prod.cotton":"ಬಿಟಿ ಪ್ರೋಟೀನ್ ತಯಾರಿಕೆ","c.prod.insulin":"ಇನ್ಸುಲಿನ್ ತಯಾರಿಕೆ","c.prod.rice":"ಬೀಟಾ-ಕ್ಯಾರೋಟಿನ್ ತಯಾರಿಕೆ","c.prod.brinjal":"ಬಿಟಿ ಪ್ರೋಟೀನ್ ತಯಾರಿಕೆ",
  "c.s1":"ಕಿಣ್ವದಿಂದ ಕತ್ತರಿಸಿ","c.s2":"ಜೀನ್ ಅಂಟಿಸಿ","c.s3":"ಲೈಗೇಸ್‌ನಿಂದ ಜೋಡಿಸಿ","c.s4":"ಕೋಶದೊಳಗೆ ಸೇರಿಸಿ","c.sites":"ತಾಣಗಳು ≈ {s}","c.tick":"ಕೆಂಪು ಗುರುತುಗಳು: ಆಕಸ್ಮಿಕವಾಗಿ ≈ {s} ತಾಣಗಳು",
  "t1":"{g} bp ಜೀನ್ ಅನ್ನು {v} bp ಪ್ಲಾಸ್ಮಿಡ್‌ಗೆ ಅಂಟಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್‌ಎ ಉಂಗುರ {L} bp ({kb} kb).",
  "t2":"{k} ಪ್ರತ್ಯಾಮ್ಲಗಳ ತಾಣ ಸುಮಾರು ಪ್ರತಿ 4^{k} = {P} ಪ್ರತ್ಯಾಮ್ಲಗಳಿಗೆ ಒಮ್ಮೆ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ಉಂಗುರದಲ್ಲಿ ಆಕಸ್ಮಿಕವಾಗಿ ಸುಮಾರು {s} ಅಂತಹ ತಾಣಗಳಿವೆ. ಪ್ಲಾಸ್ಮಿಡ್ ಅನ್ನು ಒಂದೇ ಕಡೆ ಕತ್ತರಿಸುವ ಕಿಣ್ವವನ್ನು ಆರಿಸುತ್ತಾರೆ.",
  "t3.cotton":"ಬಿಟಿ ಹತ್ತಿಯಲ್ಲಿ ಮಣ್ಣಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಜೀನ್ ಇದೆ; ಅದು ಕಾಯಿಕೊರಕ ಹುಳುಗಳಿಗೆ ವಿಷಕಾರಿ ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತದೆ. ಅಮೆರಿಕದಲ್ಲಿ 1996 ರಿಂದ, ಭಾರತದಲ್ಲಿ 2002 ರಿಂದ ಬೆಳೆಯಲಾಗುತ್ತಿದೆ. ಬೆಂಬಲಿಗರು ಕಡಿಮೆ ಕೀಟನಾಶಕ ಸಿಂಪಡಣೆಯನ್ನು ತೋರಿಸುತ್ತಾರೆ; ವಿಮರ್ಶಕರು ಗುಲಾಬಿ ಕಾಯಿಕೊರಕ ನಿರೋಧಕತೆ ಪಡೆದದ್ದನ್ನು ಮತ್ತು ಬೀಜದ ಬೆಲೆಯನ್ನು ತೋರಿಸುತ್ತಾರೆ.",
  "t3.insulin":"1982 ರಿಂದ ಮಧುಮೇಹ ಇರುವವರು ಮಾನವ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಹೊಂದಿದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ತಯಾರಿಸಿದ ಮಾನವ ಇನ್ಸುಲಿನ್ ಬಳಸುತ್ತಿದ್ದಾರೆ. ಅದಕ್ಕೂ ಮೊದಲು ಇನ್ಸುಲಿನ್ ಹಂದಿ ಮತ್ತು ದನಗಳ ಮೇದೋಜೀರಕ ಗ್ರಂಥಿಯಿಂದ ಬರುತ್ತಿತ್ತು.",
  "t3.rice":"ಚಿನ್ನದ ಅಕ್ಕಿ ಬೀಟಾ-ಕ್ಯಾರೋಟಿನ್ ತಯಾರಿಸುತ್ತದೆ; ದೇಹ ಅದನ್ನು ವಿಟಮಿನ್ A ಆಗಿ ಬದಲಾಯಿಸುತ್ತದೆ. ಫಿಲಿಪೈನ್ಸ್ 2021 ರಲ್ಲಿ ಅದರ ಕೃಷಿಗೆ ಅನುಮತಿ ನೀಡಿತು, 2024 ರಲ್ಲಿ ಒಂದು ನ್ಯಾಯಾಲಯ ಅದನ್ನು ತಡೆಹಿಡಿಯಿತು. ಬೆಂಬಲಿಗರು ವಿಟಮಿನ್ A ಕೊರತೆಯ ವಿರುದ್ಧ ಹೋರಾಡುವ ದಾರಿ ಎನ್ನುತ್ತಾರೆ; ವಿಮರ್ಶಕರು ವೈವಿಧ್ಯಮಯ ಆಹಾರ ಬಯಸಿ ಹೆಚ್ಚಿನ ಅಧ್ಯಯನ ಕೇಳುತ್ತಾರೆ.",
  "t3.brinjal":"ಬಿಟಿ ಬದನೆ ಕಾಯಿ ಮತ್ತು ಕುಡಿ ಕೊರಕವನ್ನು ತಡೆಯುತ್ತದೆ. ಬಾಂಗ್ಲಾದೇಶದ ರೈತರು 2014 ರಿಂದ ಇದನ್ನು ಬೆಳೆಯುತ್ತಿದ್ದಾರೆ; ಭಾರತದಲ್ಲಿ 2010 ರಲ್ಲಿ ಹೆಚ್ಚಿನ ಅಧ್ಯಯನಕ್ಕಾಗಿ ಅದರ ಬಿಡುಗಡೆ ತಡೆಹಿಡಿಯಲಾಯಿತು. ಬೆಂಬಲಿಗರು ಕಡಿಮೆ ಸಿಂಪಡಣೆಯನ್ನು ತೋರಿಸುತ್ತಾರೆ; ವಿಮರ್ಶಕರು ಸುರಕ್ಷತೆ ಮತ್ತು ಜೀವ ವೈವಿಧ್ಯದ ಬಗ್ಗೆ ದೀರ್ಘಕಾಲದ ದತ್ತಾಂಶ ಕೇಳುತ್ತಾರೆ.",
  "t4":"ಕೇಳಿ: 6 ಪ್ರತ್ಯಾಮ್ಲಗಳ ತಾಣ 4 ಪ್ರತ್ಯಾಮ್ಲಗಳದಕ್ಕಿಂತ ಏಕೆ ಬಹಳ ಅಪರೂಪ? ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಪ್ರತ್ಯಾಮ್ಲ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆಯನ್ನು 4 ಪಟ್ಟು ಕಡಿಮೆ ಸಂಭವನೀಯ ಮಾಡುತ್ತದೆ. k ಬದಲಿಸಿ ಕೆಂಪು ಗುರುತುಗಳನ್ನು ನೋಡಿ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: {g} bp ಜೀನ್ ಅನ್ನು {v} bp ಪ್ಲಾಸ್ಮಿಡ್‌ಗೆ ಜೋಡಿಸಲಾಗಿದೆ, ಕಿಣ್ವ {k} ಪ್ರತ್ಯಾಮ್ಲಗಳ ತಾಣ ಓದುತ್ತದೆ. ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್‌ಎ ಉದ್ದ ಎಷ್ಟು, ಅದರಲ್ಲಿ ಆಕಸ್ಮಿಕವಾಗಿ ಎಷ್ಟು ಅಂತಹ ತಾಣಗಳು ನಿರೀಕ್ಷಿತ?",
  "a1":"L = {L} bp, ಸುಮಾರು {s} ತಾಣಗಳು",
  "q2":"ಯಾದೃಚ್ಛಿಕ ಪ್ರತ್ಯಾಮ್ಲಗಳ ಡಿಎನ್‌ಎ ಯಲ್ಲಿ {k} ಪ್ರತ್ಯಾಮ್ಲಗಳ ಗುರುತಿನ ತಾಣ ಸರಾಸರಿ ಎಷ್ಟು ಬಾರಿ ಬರುತ್ತದೆ?",
  "s2a":"ಪ್ರತಿ ಪ್ರತ್ಯಾಮ್ಲ 4 ರಲ್ಲಿ 1 ಸಂಭವನೀಯತೆಯಿಂದ ಹೊಂದುತ್ತದೆ, ಆದ್ದರಿಂದ ಎಲ್ಲ {k} ಪ್ರತ್ಯಾಮ್ಲಗಳು 4^{k} ರಲ್ಲಿ 1 ಸಂಭವನೀಯತೆಯಿಂದ ಹೊಂದುತ್ತವೆ.",
  "a2":"ಸುಮಾರು ಪ್ರತಿ {n} ಪ್ರತ್ಯಾಮ್ಲಗಳಿಗೆ ಒಮ್ಮೆ",
  "q3":"{g} kb ಜೀನ್ ಅನ್ನು {v} kb ಪ್ಲಾಸ್ಮಿಡ್‌ಗೆ ಅಂಟಿಸಲಾಗಿದೆ. ಪುನಸ್ಸಂಯೋಜಿತ ಪ್ಲಾಸ್ಮಿಡ್ ಉದ್ದ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳಲ್ಲಿ ಎಷ್ಟು?",
  "a3":"{L} bp",
  "q4":"{L} bp ಉದ್ದದ ನೇರ ಡಿಎನ್‌ಎ ಅಣುವನ್ನು 6 ಪ್ರತ್ಯಾಮ್ಲಗಳ ತಾಣ ಓದುವ ಕಿಣ್ವದಿಂದ ಕತ್ತರಿಸಲಾಗುತ್ತದೆ. ಸುಮಾರು ಎಷ್ಟು ಕತ್ತರಿಕೆಗಳು, ಎಷ್ಟು ತುಂಡುಗಳು?",
  "s4b":"ನೇರ ತುಂಡನ್ನು {n} ಬಾರಿ ಕತ್ತರಿಸಿದರೆ {n} + 1 = {m} ತುಂಡುಗಳು.",
  "a4":"ಸುಮಾರು {n} ಕತ್ತರಿಕೆಗಳು, {m} ತುಂಡುಗಳು",
  "ex.tobacco":"🌿 ಜಂತುಹುಳುಗಳ ವಿರುದ್ಧ ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪದ ತಂಬಾಕು","ex.cow":"🐄 ಕುಲಾಂತರಿ ಹಸು (ರೋಸಿ)",
  "ex.ada":"🏥 ಎಡಿಎ ಕೊರತೆಗೆ ಜೀನ್ ಚಿಕಿತ್ಸೆ","c.ex.tobacco":"ತಂಬಾಕು ಹೊಲ",
  "c.ex.cow":"ಹೈನು ಫಾರ್ಮ್","c.ex.ada":"ಆಸ್ಪತ್ರೆಯ ವಾರ್ಡ್",
  "c.prod.tobacco":"ದ್ವಿಎಳೆ ಆರ್‌ಎನ್‌ಎ ಜಂತುಹುಳುವಿನ ಎಂಆರ್‌ಎನ್‌ಎಯನ್ನು ನಿಶ್ಶಬ್ದಗೊಳಿಸುತ್ತದೆ","c.prod.cow":"ಮಾನವ α-ಲ್ಯಾಕ್ಟಾಲ್ಬುಮಿನ್ ಇರುವ ಹಾಲು",
  "c.prod.ada":"ಲಿಂಫೋಸೈಟ್‌ಗಳು ಎಡಿಎ ಕಿಣ್ವ ಮಾಡುತ್ತವೆ","c.anim.cow":"ಫಲೀಕೃತ ಅಂಡಕೋಶ",
  "c.anim.ada":"ರೋಗಿಯ ಲಿಂಫೋಸೈಟ್","t3.tobacco":"ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ: ಅಗ್ರೋಬ್ಯಾಕ್ಟೀರಿಯಂ ವಾಹಕಗಳು ಜಂತುಹುಳು-ನಿರ್ದಿಷ್ಟ ಜೀನ್‌ಗಳನ್ನು ತಂಬಾಕಿಗೆ ಸೇರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಸಸ್ಯ ಅರ್ಥ ಮತ್ತು ಪ್ರತಿ-ಅರ್ಥ ಆರ್‌ಎನ್‌ಎ ಎರಡನ್ನೂ ಮಾಡುತ್ತದೆ. ಅವು ಸೇರಿ ದ್ವಿಎಳೆ ಆರ್‌ಎನ್‌ಎ ಆಗಿ, ಜಂತುಹುಳು ಮೆಲಾಯ್ಡೋಗೈನಿ ಇನ್‌ಕಾಗ್ನಿಟಾದ ಹೊಂದುವ ಎಂಆರ್‌ಎನ್‌ಎಯನ್ನು ನಿಶ್ಶಬ್ದಗೊಳಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಪರಾವಲಂಬಿ ಬೇರುಗಳಲ್ಲಿ ಬದುಕಲಾರದು.",
  "t3.cow":"ಕುಲಾಂತರಿ ಪ್ರಾಣಿಗಳಲ್ಲಿ ಒಂದು ಹೊರಗಿನ ಜೀನ್ ಇರುತ್ತದೆ. 1997ರಲ್ಲಿ ರೋಸಿ ಎಂಬ ಹಸು ಮಾನವ α-ಲ್ಯಾಕ್ಟಾಲ್ಬುಮಿನ್ ಇರುವ ಹಾಲು ಕೊಟ್ಟಿತು; ಇದು ಸಾಮಾನ್ಯ ಹಸುವಿನ ಹಾಲಿಗಿಂತ ಮಾನವ ಶಿಶುಗಳಿಗೆ ಹೆಚ್ಚು ಸಮತೋಲಿತ. ಇವು ರೋಗ ಅಧ್ಯಯನ, ಜೈವಿಕ ಉತ್ಪನ್ನ ತಯಾರಿಕೆ ಮತ್ತು ಲಸಿಕೆ, ರಾಸಾಯನಿಕಗಳ ಸುರಕ್ಷತೆ ಪರೀಕ್ಷೆಗೆ ಬಳಕೆಯಾಗುತ್ತವೆ.","t3.ada":"ಎಡಿಎ ಕೊರತೆಗೆ ಜೀನ್ ಚಿಕಿತ್ಸೆ (1990): ರೋಗಿಯ ರಕ್ತದ ಲಿಂಫೋಸೈಟ್‌ಗಳನ್ನು ಸಂವರ್ಧನೆಯಲ್ಲಿ ಬೆಳೆಸಿ, ರೆಟ್ರೋವೈರಲ್ ವಾಹಕದಿಂದ ಕಾರ್ಯನಿರತ ಎಡಿಎ ಜೀನ್ ಸೇರಿಸಿ, ಕೋಶಗಳನ್ನು ಮರಳಿ ಕೊಡಲಾಗುತ್ತದೆ. ಈ ಕೋಶಗಳು ಶಾಶ್ವತವಾಗಿ ಬದುಕದ ಕಾರಣ ಪುನರಾವರ್ತಿಸಬೇಕು; ಆರಂಭಿಕ ಭ್ರೂಣ ಕೋಶಗಳಿಗೆ ಜೀನ್ ಸೇರಿಸಿದರೆ ಶಾಶ್ವತ ಪರಿಹಾರವಾಗಬಹುದು. ಚಿಕಿತ್ಸೆಯನ್ನು ತಜ್ಞರು ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ.",
  "t5":"ಕೃಷಿಯಲ್ಲಿ ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ: ಹಸಿರು ಕ್ರಾಂತಿ ಸುಧಾರಿತ ತಳಿಗಳು, ರಸಗೊಬ್ಬರ ಮತ್ತು ಕೀಟನಾಶಕಗಳಿಂದ ಆಹಾರ ಉತ್ಪಾದನೆ ಹೆಚ್ಚಿಸಿತು. ಅಂಗಾಂಶ ಕೃಷಿಯಲ್ಲಿ ಸಸ್ಯದ ಒಂದು ಭಾಗದಿಂದ ನಿರ್ಜಂತುಕ ಪೋಷಕ ಮಾಧ್ಯಮದಲ್ಲಿ ಪೂರ್ಣ ಸಸ್ಯ ಬೆಳೆಸಲಾಗುತ್ತದೆ (ಸರ್ವಶಕ್ತತೆ); ಸೂಕ್ಷ್ಮ ಪ್ರಸರಣ ಸಾವಿರಾರು ಒಂದೇ ತರಹದ ಸಸ್ಯಗಳನ್ನು (ಸೊಮಾಕ್ಲೋನ್) ಕೊಡುತ್ತದೆ, ವರ್ಧನ ಅಂಗಾಂಶ ಕೃಷಿ ವೈರಸ್ ರಹಿತ ಸಸ್ಯಗಳನ್ನು ಕೊಡುತ್ತದೆ. ದೈಹಿಕ ಸಂಕರಣದಲ್ಲಿ ಟೊಮೆಟೊ ಮತ್ತು ಆಲೂಗಡ್ಡೆ (ಪೊಮ್ಯಾಟೊ) ಮುಂತಾದ ಎರಡು ಸಸ್ಯಗಳ ಪ್ರೋಟೋಪ್ಲಾಸ್ಟ್‌ಗಳನ್ನು ಬೆಸೆಯಲಾಗುತ್ತದೆ.","t6":"ವೈದ್ಯಕೀಯದಲ್ಲಿ ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ: ಮಾನವ ಇನ್ಸುಲಿನ್ ಅನ್ನು ಈಗ ಇ. ಕೋಲೈಯಲ್ಲಿ ತಯಾರಾದ A ಮತ್ತು B ಸರಪಳಿಗಳನ್ನು ಜೋಡಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ (1983); ಜೀನ್ ಚಿಕಿತ್ಸೆ ಜೀನ್ ದೋಷ ಸರಿಪಡಿಸುತ್ತದೆ; ಆಣ್ವಿಕ ರೋಗನಿರ್ಣಯ (ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್ಎ, ಪಿಸಿಆರ್, ಎಲೈಸಾ) ರೋಗಕಾರಕಗಳನ್ನು ತುಂಬಾ ಕಡಿಮೆ ಸಂಖ್ಯೆಯಲ್ಲಿದ್ದರೂ ಬೇಗ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ.",
  "t7":"ನೈತಿಕತೆ: ಕುಲಾಂತರಿ ಸಂಶೋಧನೆಯ ಸಿಂಧುತ್ವ ಮತ್ತು ಅಂತಹ ಜೀವಿಗಳು ಸಾರ್ವಜನಿಕ ಬಳಕೆಗೆ ಸುರಕ್ಷಿತವೇ ಎಂಬುದನ್ನು ಭಾರತದ ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್ ಮೌಲ್ಯಮಾಪನ ಸಮಿತಿ (ಜಿಇಎಸಿ) ನಿರ್ಧರಿಸುತ್ತದೆ, ಏಕೆಂದರೆ ಜೀವಿಗಳನ್ನು ಬದಲಿಸುವುದು ಅನಿರೀಕ್ಷಿತ ಪರಿಣಾಮ ಬೀರಬಹುದು.","t8":"ಜೈವಿಕ ಪೇಟೆಂಟ್ ಮತ್ತು ಜೈವಿಕ ಕಳ್ಳತನ: ಪೇಟೆಂಟ್ ಸಂಶೋಧಕನಿಗೆ ಉತ್ಪನ್ನದ ಮೇಲೆ ಹಕ್ಕು ಕೊಡುತ್ತದೆ. 1997ರಲ್ಲಿ ಒಂದು ಅಮೆರಿಕನ್ ಕಂಪನಿ ಭಾರತೀಯ ರೈತರ ತಳಿಗಳಿಂದ ಪಡೆದ ಬಾಸ್ಮತಿ ಮಾದರಿಯ ಅಕ್ಕಿಗೆ ಪೇಟೆಂಟ್ ಪಡೆಯಿತು; ಅನುಮತಿ ಅಥವಾ ಪರಿಹಾರವಿಲ್ಲದೆ ಜೈವಿಕ ಸಂಪನ್ಮೂಲ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಞಾನ ಬಳಸುವುದು ಜೈವಿಕ ಕಳ್ಳತನ. ಅಂತಹ ಜ್ಞಾನ ರಕ್ಷಿಸಲು ಭಾರತ ತನ್ನ ಪೇಟೆಂಟ್ ಕಾನೂನನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿತು.",
  "q5":"ಅಂಗಾಂಶ ಕೃಷಿ: ಒಂದು ಸಸ್ಯಭಾಗ ಪ್ರತಿ 4 ವಾರಗಳ ಉಪಸಂವರ್ಧನೆಯಲ್ಲಿ {m} ಚಿಗುರುಗಳನ್ನು ಕೊಡುತ್ತದೆ. {n} ಉಪಸಂವರ್ಧನೆಗಳ ನಂತರ ಎಷ್ಟು ಸಸಿಗಳು?","s5c":"ಒಟ್ಟು {w} ವಾರಗಳು: ಒಂದು ಪೋಷಕ ಸಸ್ಯದಿಂದ ಅನೇಕ ಒಂದೇ ತರಹದ ಸೊಮಾಕ್ಲೋನ್‌ಗಳು.",
  "a5":"{w} ವಾರಗಳಲ್ಲಿ {p} ಸಸಿಗಳು","q6":"ಇದು ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನದ ಯಾವ ಅನ್ವಯ? {a}",
  "s6a":"ಪಠ್ಯಪುಸ್ತಕದ ಶೀರ್ಷಿಕೆಗಳಿಗೆ ಹೊಂದಿಸಿ: ಕೃಷಿ, ವೈದ್ಯಕೀಯ, ಕುಲಾಂತರಿ ಪ್ರಾಣಿಗಳು, ನೈತಿಕತೆ ಮತ್ತು ಪೇಟೆಂಟ್.","ap.0":"ಬ್ಯಾಸಿಲಸ್ ಥುರಿಂಜಿಯೆನ್ಸಿಸ್‌ನ ಕ್ರೈ ಜೀನ್‌ಗಳು ಹತ್ತಿಯನ್ನು ಕಾಯಿಕೊರಕ ಹುಳುವಿಗೆ ನಿರೋಧಕವಾಗಿಸುತ್ತವೆ",
  "ap.1":"ತಂಬಾಕು ಸಸ್ಯಗಳು ಜಂತುಹುಳುವಿನ ಎಂಆರ್‌ಎನ್‌ಎ ನಿಶ್ಶಬ್ದಗೊಳಿಸುವ ದ್ವಿಎಳೆ ಆರ್‌ಎನ್‌ಎ ಮಾಡುತ್ತವೆ","ap.2":"ಕಿಣ್ವ ಕೊರತೆ ಚಿಕಿತ್ಸೆಗಾಗಿ ಮಗುವಿನ ಲಿಂಫೋಸೈಟ್‌ಗಳಿಗೆ ಕಾರ್ಯನಿರತ ಜೀನ್ ಸೇರಿಸಲಾಗುತ್ತದೆ",
  "ap.3":"ಒಂದು ಹಸುವಿನ ಹಾಲಿನಲ್ಲಿ ಮಾನವ ಪ್ರೋಟೀನ್ ಇದೆ","ap.4":"ಟೊಮೆಟೊ ಮತ್ತು ಆಲೂಗಡ್ಡೆಯ ಪ್ರೋಟೋಪ್ಲಾಸ್ಟ್‌ಗಳನ್ನು ಬೆಸೆದು ಹೊಸ ಸಸ್ಯ ಮಾಡಲಾಗುತ್ತದೆ",
  "ap.5":"ರೈತರ ಸಾಂಪ್ರದಾಯಿಕ ತಳಿಗಳಿಂದ ಪಡೆದ ಅಕ್ಕಿಗೆ ಅವರ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ ಒಂದು ಕಂಪನಿ ಪೇಟೆಂಟ್ ಪಡೆಯುತ್ತದೆ","aw.0":"ಕ್ರೈ ಪ್ರೋಟೀನ್‌ಗಳು ಕೀಟದ ಲಾರ್ವಾಗಳನ್ನು ಕೊಲ್ಲುತ್ತವೆ, ಆದ್ದರಿಂದ ಬೆಳೆಗೆ ಕಡಿಮೆ ಕೀಟನಾಶಕ ಸಾಕು.",
  "aw.1":"ಪರಾವಲಂಬಿಯ ಜೀನ್ ನಿಶ್ಶಬ್ದವಾಗಿ ಅದು ಬದುಕಲಾರದು.","aw.2":"ಜೀನ್ ದೋಷ ಸರಿಪಡಿಸುತ್ತದೆ; ಎಡಿಎ ಕೊರತೆ ಮೊದಲ ಪ್ರಕರಣ (1990).",
  "aw.3":"ಹೊರಗಿನ ಜೀನ್ ಪ್ರಾಣಿಯಲ್ಲಿ ವ್ಯಕ್ತವಾಗುತ್ತದೆ; ರೋಸಿ (1997).","aw.4":"ಕೋಶಭಿತ್ತಿ ತೆಗೆದು ಪ್ರೋಟೋಪ್ಲಾಸ್ಟ್‌ಗಳನ್ನು ಬೆಸೆಯಲಾಗಿದೆ: ಪೊಮ್ಯಾಟೊ.",
  "aw.5":"ಅನುಮತಿ ಅಥವಾ ಪರಿಹಾರವಿಲ್ಲದೆ ಜೈವಿಕ ಸಂಪನ್ಮೂಲ ಬಳಕೆ.","an.0":"ಬಿಟಿ ಬೆಳೆ (ಕೃಷಿ)",
  "an.1":"ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ (ಕೃಷಿ)","an.2":"ಜೀನ್ ಚಿಕಿತ್ಸೆ (ವೈದ್ಯಕೀಯ)",
  "an.3":"ಕುಲಾಂತರಿ ಪ್ರಾಣಿ","an.4":"ದೈಹಿಕ ಸಂಕರಣ (ಅಂಗಾಂಶ ಕೃಷಿ)",
  "an.5":"ಜೈವಿಕ ಕಳ್ಳತನ (ನೈತಿಕತೆ ಮತ್ತು ಪೇಟೆಂಟ್)"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, gm = route-boost words (beat the DNA topic's insulin / genetic-engineering words);
// sitew = after a number: a recognition-site length; siteb = before it; kbw / bpw = length units; genew / vecw = gene vs plasmid words
kw:{
  en:{law:["genetic engineering","genetically modified","gm crop","recombinant dna","plasmid","restriction enzyme","transgenic","rna interference","rnai","meloidogyne","transgenic animal","rosie","gene therapy","ada deficiency","tissue culture","micropropagation","somatic hybrid","pomato","biopiracy","biopatent","green revolution"],
    ex:{cotton:["bt cotton","cotton","bollworm"],insulin:["insulin","diabetes"],rice:["golden rice","vitamin a","beta-carotene"],brinjal:["brinjal","eggplant","aubergine","shoot borer","pest-resistant"],tobacco:["rna interference","rnai","tobacco","meloidogyne","nematode"],cow:["transgenic cow","rosie","lactalbumin","transgenic animal"],ada:["gene therapy","ada deficiency","adenosine deaminase","ada gene"]},
    param:{G:["gene"],V:["plasmid"]},
    gm:["insulin made by bacteria","insulin from bacteria","bacteria make insulin","bacteria that make insulin","genetic engineering","genetically modified","gm crop","gm food","gmo","plasmid","restriction enzyme","recognition site","bt cotton","bt brinjal","golden rice","transgenic","gene transfer","rna interference","rnai","meloidogyne","transgenic animal","rosie","gene therapy","ada deficiency","tissue culture","micropropagation","somatic hybrid","pomato","biopiracy","biopatent","green revolution"],
    sitew:["base site","base recognition","bp site","bp recognition","base cutter","cutter","letter site","bases long site"],siteb:["site of","site length","site is"],
    kbw:["kb","kilobase"],bpw:["bp","base pair","bases","base-pair"],strip:["genetic engineering","genetically","gene transfer"],genew:["gene ","gene,","gene.","genes","insert"],vecw:["plasmid","vector","carrier"]},
  es:{law:["ingeniería genética","transgénico","modificado genéticamente","adn recombinante","plásmido","enzima de restricción","interferencia por rna","animal transgénico","terapia génica","cultivo de tejidos","micropropagación","hibridación somática","biopiratería","biopatente","revolución verde"],
    ex:{cotton:["algodón"],insulin:["insulina","diabetes"],rice:["arroz dorado","vitamina a"],brinjal:["berenjena","barrenador"],tobacco:["interferencia por rna","tabaco","meloidogyne","nematodo"],cow:["vaca transgénica","rosie","lactoalbúmina","animal transgénico"],ada:["terapia génica","deficiencia de ada"]},
    param:{G:["gen"],V:["plásmido"]},
    gm:["ingeniería genética","transgénic","modificado genéticamente","plásmido","enzima de restricción","sitio de reconocimiento","algodón bt","berenjena bt","arroz dorado","interferencia por rna","animal transgénico","terapia génica","cultivo de tejidos","micropropagación","hibridación somática","biopiratería","biopatente","revolución verde"],
    sitew:["bases de sitio","pares de bases de sitio"],siteb:["sitio de","sitio de reconocimiento de"],
    kbw:["kb","kilobase"],bpw:["bp","pares de bases","bases"],strip:["ingeniería genética","genéticamente"],genew:["gen ","gen,","genes","inserto"],vecw:["plásmido","vector"]},
  hi:{law:["आनुवंशिक इंजीनियरिंग","आनुवंशिक अभियांत्रिकी","आनुवंशिक रूप से संशोधित","पुनर्योगज","प्लाज्मिड","प्रतिबंधन एंजाइम","आरएनए अंतरक्षेप","पारजीनी जंतु","जीन चिकित्सा","ऊतक संवर्धन","सूक्ष्मप्रवर्धन","कायिक संकरण","जैवदस्युता","जैवपेटेंट","हरित क्रांति"],
    ex:{cotton:["बीटी कपास","कपास"],insulin:["इंसुलिन","इन्सुलिन","मधुमेह"],rice:["सुनहरा चावल","गोल्डन राइस"],brinjal:["बैंगन"],tobacco:["आरएनए अंतरक्षेप","तंबाकू","सूत्रकृमि"],cow:["पारजीनी गाय","रोज़ी","लैक्टएल्ब्यूमिन","पारजीनी जंतु"],ada:["जीन चिकित्सा","एडीए"]},
    param:{G:["जीन"],V:["प्लाज्मिड"]},
    gm:["आनुवंशिक इंजीनियरिंग","आनुवंशिक अभियांत्रिकी","संशोधित फसल","जीएम फसल","प्लाज्मिड","प्रतिबंधन एंजाइम","बीटी कपास","बीटी बैंगन","सुनहरा चावल","आरएनए अंतरक्षेप","पारजीनी जंतु","जीन चिकित्सा","ऊतक संवर्धन","सूक्ष्मप्रवर्धन","कायिक संकरण","जैवदस्युता","जैवपेटेंट","हरित क्रांति"],
    sitew:["क्षारकों का स्थल","क्षारक का स्थल"],siteb:["स्थल"],
    kbw:["kb","किलो क्षारक"],bpw:["bp","क्षारक युग्म"],strip:["आनुवंशिक"],genew:["जीन"],vecw:["प्लाज्मिड","वाहक"]},
  te:{law:["జన్యు ఇంజనీరింగ్","జన్యుమార్పిడి","పునఃసంయోజక","ప్లాస్మిడ్","రెస్ట్రిక్షన్ ఎంజైమ్","ఆర్ఎన్ఏ జోక్యం","జన్యు చికిత్స","కణజాల వర్ధనం","సూక్ష్మ వ్యాప్తి","దేహకణ సంకరణ","జీవచౌర్యం","జీవ పేటెంట్","హరిత విప్లవం"],
    ex:{cotton:["బీటీ పత్తి","పత్తి"],insulin:["ఇన్సులిన్","మధుమేహ"],rice:["బంగారు బియ్యం","గోల్డెన్ రైస్"],brinjal:["వంకాయ"],tobacco:["ఆర్ఎన్ఏ జోక్యం","పొగాకు","నులిపురుగు"],cow:["జన్యుమార్పిడి ఆవు","రోసీ","లాక్టాల్బుమిన్"],ada:["జన్యు చికిత్స","ఏడీఏ"]},
    param:{G:["జన్యువు"],V:["ప్లాస్మిడ్"]},
    gm:["జన్యు ఇంజనీరింగ్","జన్యుమార్పిడి","ప్లాస్మిడ్","రెస్ట్రిక్షన్ ఎంజైమ్","బీటీ పత్తి","బీటీ వంకాయ","బంగారు బియ్యం","ఆర్ఎన్ఏ జోక్యం","జన్యు చికిత్స","కణజాల వర్ధనం","సూక్ష్మ వ్యాప్తి","దేహకణ సంకరణ","జీవచౌర్యం","జీవ పేటెంట్","హరిత విప్లవం"],
    sitew:["క్షారాల స్థాన"],siteb:["స్థానం"],
    kbw:["kb","కిలో క్షార"],bpw:["bp","క్షార జత"],strip:["జన్యు ఇంజనీరింగ్","జన్యుమార్పిడి"],genew:["జన్యువు"],vecw:["ప్లాస్మిడ్","వాహక"]},
  ta:{law:["மரபணுப் பொறியியல்","மரபணு மாற்ற","மறுசேர்க்கை","பிளாஸ்மிட்","கட்டுப்பாட்டு நொதி","ஆர்என்ஏ குறுக்கீடு","மரபணு சிகிச்சை","திசு வளர்ப்பு","நுண்பெருக்கம்","உடல் செல் கலப்பு","உயிரித் திருட்டு","உயிரிக் காப்புரிமை","பசுமைப் புரட்சி"],
    ex:{cotton:["பிடி பருத்தி","பருத்தி"],insulin:["இன்சுலின்","நீரிழிவு"],rice:["தங்க அரிசி","கோல்டன் ரைஸ்"],brinjal:["கத்தரி"],tobacco:["ஆர்என்ஏ குறுக்கீடு","புகையிலை","நூற்புழு"],cow:["மரபணு மாற்றப் பசு","ரோஸி","லாக்டால்புமின்"],ada:["மரபணு சிகிச்சை","ஏடிஏ"]},
    param:{G:["மரபணு"],V:["பிளாஸ்மிட்"]},
    gm:["மரபணுப் பொறியியல்","மரபணு மாற்ற","பிளாஸ்மிட்","கட்டுப்பாட்டு நொதி","பிடி பருத்தி","பிடி கத்தரி","தங்க அரிசி","ஆர்என்ஏ குறுக்கீடு","மரபணு சிகிச்சை","திசு வளர்ப்பு","நுண்பெருக்கம்","உடல் செல் கலப்பு","உயிரித் திருட்டு","உயிரிக் காப்புரிமை","பசுமைப் புரட்சி"],
    sitew:["காரத் தள","காரங்களின் தள"],siteb:["தளம்"],
    kbw:["kb","கிலோ கார"],bpw:["bp","கார இணை"],strip:["மரபணுப் பொறியியல்","மரபணு மாற்ற"],genew:["மரபணு"],vecw:["பிளாஸ்மிட்","கடத்தி"]},
  kn:{law:["ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್","ಕುಲಾಂತರಿ","ಪುನಸ್ಸಂಯೋಜಿತ","ಪ್ಲಾಸ್ಮಿಡ್","ನಿರ್ಬಂಧಕ ಕಿಣ್ವ","ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ","ಜೀನ್ ಚಿಕಿತ್ಸೆ","ಅಂಗಾಂಶ ಕೃಷಿ","ಸೂಕ್ಷ್ಮ ಪ್ರಸರಣ","ದೈಹಿಕ ಸಂಕರಣ","ಜೈವಿಕ ಕಳ್ಳತನ","ಜೈವಿಕ ಪೇಟೆಂಟ್","ಹಸಿರು ಕ್ರಾಂತಿ"],
    ex:{cotton:["ಬಿಟಿ ಹತ್ತಿ","ಹತ್ತಿ"],insulin:["ಇನ್ಸುಲಿನ್","ಮಧುಮೇಹ"],rice:["ಚಿನ್ನದ ಅಕ್ಕಿ","ಗೋಲ್ಡನ್ ರೈಸ್"],brinjal:["ಬದನೆ"],tobacco:["ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ","ತಂಬಾಕು","ಜಂತುಹುಳು"],cow:["ಕುಲಾಂತರಿ ಹಸು","ರೋಸಿ","ಲ್ಯಾಕ್ಟಾಲ್ಬುಮಿನ್"],ada:["ಜೀನ್ ಚಿಕಿತ್ಸೆ","ಎಡಿಎ"]},
    param:{G:["ಜೀನ್"],V:["ಪ್ಲಾಸ್ಮಿಡ್"]},
    gm:["ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್","ಕುಲಾಂತರಿ","ಪ್ಲಾಸ್ಮಿಡ್","ನಿರ್ಬಂಧಕ ಕಿಣ್ವ","ಬಿಟಿ ಹತ್ತಿ","ಬಿಟಿ ಬದನೆ","ಚಿನ್ನದ ಅಕ್ಕಿ","ಆರ್‌ಎನ್‌ಎ ಹಸ್ತಕ್ಷೇಪ","ಜೀನ್ ಚಿಕಿತ್ಸೆ","ಅಂಗಾಂಶ ಕೃಷಿ","ಸೂಕ್ಷ್ಮ ಪ್ರಸರಣ","ದೈಹಿಕ ಸಂಕರಣ","ಜೈವಿಕ ಕಳ್ಳತನ","ಜೈವಿಕ ಪೇಟೆಂಟ್","ಹಸಿರು ಕ್ರಾಂತಿ"],
    sitew:["ಪ್ರತ್ಯಾಮ್ಲಗಳ ತಾಣ"],siteb:["ತಾಣ"],
    kbw:["kb","ಕಿಲೋ ಪ್ರತ್ಯಾಮ್ಲ"],bpw:["bp","ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿ"],strip:["ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್"],genew:["ಜೀನ್"],vecw:["ಪ್ಲಾಸ್ಮಿಡ್","ವಾಹಕ"]}
}
});
})(window.TB);
