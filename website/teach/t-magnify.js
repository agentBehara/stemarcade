// Microscope Magnification (M = image size ÷ actual size = eyepiece × objective) — STEM Arcade Teacher Board topic. One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='magnify', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const FN=18000;   // field number 18 mm: field of view (µm) ≈ 18000 ÷ objective
const BARS=[0.5,1,2,5,10,20,50,100,200,500,1000,2000];
TB.topic({
id:ID, subj:'bio', ord:21, short:'M = I ÷ A = Mₑ × Mₒ',
hint:[],
route:[{kw:'mb',s:5}],   // eyepiece / objective / µm words
formula:'M = I ÷ A = M<sub>e</sub> × M<sub>o</sub>',
params:{ e:{l:'p.e',u:'×',min:5,max:20,step:1}, o:{l:'p.o',u:'×',min:4,max:100,step:1}, a:{l:'p.a',u:'µm',min:0.5,max:1000,step:0.5} },
examples:[
  {id:'onion',set:{e:10,o:10,a:250}},
  {id:'blood',set:{e:10,o:100,a:7.5}},
  {id:'cheek',set:{e:10,o:40,a:60}},
  {id:'pollen',set:{e:15,o:40,a:30}}
],
calc(p){ const M=p.e*p.o, I=M*p.a/1000, F=FN/p.o; return {M,I,F,n:F/p.a}; },
vals(p,r){ return [[tx('v.M'),fmt(p.e)+' × '+fmt(p.o)+' = '+fmt(r.M)+'×'],[tx('v.I'),fmt(r.I)+' mm'],[tx('v.F'),fmt(r.F)+' µm'],[tx('v.n'),'≈ '+fmt(r.n)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], a=fmt(p.a), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={a,e:fmt(p.e),o:fmt(p.o),M:fmt(r.M),Ia:fmt(r.M*p.a),I:fmt(r.I),F:fmt(r.F),n:fmt(r.n)};
  out.push(S('i.'+(['onion','blood','cheek','pollen'].includes(ex.id)?ex.id:'onion'))+' '+S(p.a<500?'sizeS':'size',v));
  out.push(S('lens'));
  out.push(S('mag',v));
  out.push(S(r.I>=1?'imgE':r.I>=0.2?'imgV':'imgT',v));
  out.push(S(r.n>=1?'fov':'fov0',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{e:fmt(p.e),o:fmt(p.o),M:fmt(r.M)}),tx('t2',{a:fmt(p.a),I:fmt(r.I),M:fmt(r.M)}),tx('t3.'+ex.id),tx('t4',{F:fmt(r.F),n:fmt(r.n)})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- the setting behind the microscope
  if(id==='onion'){ c.fillStyle='#8d6e63'; c.fillRect(0,470,430,70); }
  else if(id==='blood'){ c.fillStyle='rgba(236,239,241,0.25)'; c.fillRect(0,0,430,540); c.fillStyle='#b0bec5'; c.fillRect(0,470,430,70); }
  else if(id==='cheek'){ c.fillStyle='#a1887f'; c.fillRect(0,470,430,70); c.fillStyle='#fff'; c.fillRect(330,440,8,30); c.fillStyle='#4fc3f7'; c.fillRect(326,430,16,12); }
  else { c.fillStyle='#558b2f'; c.fillRect(0,470,430,70); for(let i=0;i<5;i++){ const x=320+i*18, y=400+Math.sin(t+i)*3; c.fillStyle='#fdd835'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(x,y,3,0,7); c.fill(); }
    for(let i=0;i<6;i++){ const f=(t*0.4+i/6)%1; c.fillStyle='rgba(253,216,53,0.8)'; c.beginPath(); c.arc(330+f*80,400-f*120+Math.sin(f*9)*8,2.5,0,7); c.fill(); } }
  // ---- the microscope (left)
  const mx=150, ol=18+Math.log10(p.o)*22;
  c.fillStyle='#37474f'; rr(c,50,450,220,24,8); c.fill();
  c.strokeStyle='#455a64'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(240,452); c.quadraticCurveTo(262,300,206,150); c.stroke(); c.lineCap='butt';
  c.fillStyle='#546e7a'; c.fillRect(70,330,190,14); c.fillStyle='rgba(129,212,250,0.8)'; c.fillRect(100,322,110,8); c.fillStyle='#ad1457'; c.beginPath(); c.arc(mx,326,4,0,7); c.fill();
  c.fillStyle='#ffd54f'; c.beginPath(); c.arc(mx,420,14,0,7); c.fill();
  c.strokeStyle='rgba(255,241,118,0.7)'; c.lineWidth=4; c.setLineDash([8,8]); c.lineDashOffset=-t*30; c.beginPath(); c.moveTo(mx,404); c.lineTo(mx,346); c.moveTo(mx,320); c.lineTo(mx,250-ol); c.stroke(); c.setLineDash([]);
  c.fillStyle='#78909c'; c.fillRect(mx-16,110,32,130); c.fillStyle='#90a4ae'; rr(c,mx-34,234,68,16,6); c.fill();
  c.fillStyle='#b0bec5'; c.fillRect(mx-10,250,20,ol); c.fillStyle='#ffca28'; c.fillRect(mx-10,250+ol-6,20,4);
  c.fillStyle='#263238'; rr(c,mx-20,66,40,46,6); c.fill();
  label(c,tx('c.eye',{e:fmt(p.e)}),mx+40,88,THEME.ink,14,'left'); label(c,tx('c.obj',{o:fmt(p.o)}),mx+40,262+ol/2,THEME.ink,14,'left'); label(c,tx('c.slide'),70,302,THEME.muted,13,'left');
  // ---- the view through the eyepiece (right)
  const cx=660, cy=258, R=200, s=2*R*p.a/r.F;   // apparent size: object ÷ field of view
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.fillStyle=id==='blood'?'#fff3f0':id==='pollen'?'#fffde7':'#f1f8e9'; c.fill(); c.clip();
  const sp=id==='onion'?Math.max(s,8):id==='blood'?Math.max(s*1.3,8):id==='cheek'?Math.max(s*1.7,8):Math.max(s*2.3,8), ox=(t*12)%sp, oy=(t*5)%sp;
  const nx=Math.ceil(2*R/sp)+2, ny=Math.ceil(2*R/(id==='onion'?Math.max(s*0.45,8):sp))+2;
  if(s<4){ c.fillStyle=id==='blood'?'#e57373':id==='pollen'?'#f9a825':'#9ccc65'; for(let i=0;i<nx;i++) for(let j=0;j<ny;j++) c.fillRect(cx-R+i*sp+ox,cy-R+j*sp+oy,Math.max(1.5,s),Math.max(1.5,s)); }
  else if(id==='onion'){ const h=Math.max(s*0.45,8); c.strokeStyle='#7cb342'; c.lineWidth=clamp(s/40,1,4);
    for(let j=0;j<ny&&j<120;j++) for(let i=0;i<nx&&i<120;i++){ const x=cx-R-sp+i*sp+ox+(j%2?sp/2:0), y=cy-R-h+j*h+oy%h; c.strokeRect(x,y,sp,h); if(s>24){ c.fillStyle='#8d6e63'; c.beginPath(); c.arc(x+sp*0.6,y+h/2,Math.min(h*0.18,30),0,7); c.fill(); } } }
  else for(let j=0;j<ny&&j<120;j++) for(let i=0;i<nx&&i<120;i++){ const jx=Math.sin(i*3.1+j*1.7)*sp*0.15, jy=Math.cos(i*2.3+j*2.9)*sp*0.15, x=cx-R-sp+i*sp+ox+jx, y=cy-R-sp+j*sp+oy+jy, rr0=s/2;
    if(x<cx-R-rr0*3||x>cx+R+rr0*3||y<cy-R-rr0*3||y>cy+R+rr0*3) continue;
    if(id==='blood'){ const wbc=(i*7+j*3)%23===0; c.fillStyle=wbc?'#ce93d8':'#e53935'; c.beginPath(); c.arc(x,y,wbc?rr0*1.4:rr0,0,7); c.fill(); c.fillStyle=wbc?'#6a1b9a':'#ef9a9a'; c.beginPath(); c.arc(x,y,rr0*(wbc?0.7:0.4),0,7); c.fill(); }
    else if(id==='cheek'){ c.fillStyle='rgba(144,202,249,0.55)'; c.strokeStyle='#5c6bc0'; c.lineWidth=clamp(s/50,1,3); c.beginPath(); for(let k=0;k<7;k++){ const an=k*0.9+i, rk=rr0*(0.8+0.2*Math.sin(k*2+j)); c.lineTo(x+Math.cos(an)*rk,y+Math.sin(an)*rk); } c.closePath(); c.fill(); c.stroke(); c.fillStyle='#3949ab'; c.beginPath(); c.arc(x,y,rr0*0.16,0,7); c.fill(); }
    else { c.fillStyle='#f9a825'; c.beginPath(); c.arc(x,y,rr0,0,7); c.fill(); if(s>10){ c.strokeStyle='#e65100'; c.lineWidth=clamp(s/30,1,3); c.beginPath(); for(let k=0;k<12;k++){ const an=k*0.5236; c.moveTo(x+Math.cos(an)*rr0,y+Math.sin(an)*rr0); c.lineTo(x+Math.cos(an)*rr0*1.25,y+Math.sin(an)*rr0*1.25); } c.stroke(); } } }
  // scale bar
  let bv=BARS[0]; for(const b of BARS){ if(2*R*b/r.F<=170) bv=b; } const bl=2*R*bv/r.F;
  c.fillStyle='rgba(0,0,0,0.55)'; rr(c,cx-bl/2-12,cy+R-58,bl+24,40,8); c.fill(); c.fillStyle='#fff'; c.fillRect(cx-bl/2,cy+R-30,bl,6);
  c.font='800 14px '+CF; c.textAlign='center'; c.fillText(fmt(bv)+' µm',cx,cy+R-40); c.restore();
  c.strokeStyle=THEME.ink; c.lineWidth=6; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  label(c,tx('c.fov',{F:fmt(r.F)}),cx,cy-R-12,THEME.muted,13);
  readout(c,[`M = ${fmt(p.e)} × ${fmt(p.o)} = ${fmt(r.M)}×`,`${fmt(r.M)} × ${fmt(p.a)} µm = ${fmt(r.I)} mm`],470,474);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{e:fmt(p.e),o:fmt(p.o),a:fmt(p.a)}),steps:[`M = ${fmt(p.e)} × ${fmt(p.o)} = ${fmt(r.M)}×`,`${fmt(r.M)} × ${fmt(p.a)} µm = ${fmt(r.M*p.a)} µm = ${fmt(r.I)} mm`],ans:tx('a1',{M:fmt(r.M),I:fmt(r.I)})};
  const I=pick([20,30,40,50]), a=pick([50,100,200,250]), M=I*1000/a;
  const q2={q:tx('q2',{I,a}),steps:[`${I} mm = ${I*1000} µm`,`${I*1000} ÷ ${a} = ${fmt(M)}×`],ans:tx('a2',{M:fmt(M)})};
  const M3=pick([400,1000]), I3=pick([1,2,3,4]), a3=I3*1000/M3;
  const q3={q:tx('q3',{M:M3,I:I3}),steps:[`${I3} mm = ${I3*1000} µm`,`${I3*1000} ÷ ${M3} = ${fmt(a3)} µm`],ans:tx('a3',{a:fmt(a3)})};
  const L=pick([10,20]), s=pick([50,100]), pp=pick([6,8,12,15]), k=s/L;
  const q4={q:tx('q4',{L,s,p:pp}),steps:[tx('s4a',{s,L,k:fmt(k)}),`${pp} × ${fmt(k)} = ${fmt(pp*k)} µm`],ans:tx('a4',{r:fmt(pp*k)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const raw=x.raw, low=raw.toLowerCase();
  // magnifications: "10x", "40 ×"; which lens is named by the nearest word (eyepiece / objective) before or after the number
  const re=/(\d+(?:\.\d+)?)\s*[x×](?![a-z])/gi; let m; const mags=[];
  while((m=re.exec(raw))) mags.push([m.index,m.index+m[0].length,+m[1]]);
  const near=(s0,s1)=>{ const aft=low.slice(s1).split(/[\d,;:]/)[0], bef=low.slice(0,s0).split(/[\d,;:]/).pop();
    let best=null, bd=1e9; [['e',x.KW.eye],['o',x.KW.obj],['t',x.KW.tot]].forEach(([k,list])=>(list||[]).forEach(w=>{ const i=aft.indexOf(w); if(i>=0&&i<bd){ bd=i; best=k; } const j=bef.lastIndexOf(w); if(j>=0&&bef.length-j-w.length<bd){ bd=bef.length-j-w.length; best=k; } })); return best; };
  let gotE=false;
  mags.forEach(([s0,s1,v])=>{ nums.forEach(n=>{ if(n.at>=s0&&n.at<s1) n.kind='used'; }); const k=near(s0,s1);
    if(k==='e'||(!k&&v<=25&&!gotE)){ setP('e',v); gotE=true; } else if(k==='t'){ setP('o',v/x.p.e,tx('v.M')+' = '+fmt(v)+'×'); } else setP('o',v); });
  nums.forEach(n=>{ if(n.kind==='used') return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14);
    if(/^(µm|μm|um\b|micro)/.test(a)||x.has(a,x.KW.um)){ setP('a',n.v); n.kind='used'; }
    else if(/^mm\b/.test(a)||x.has(a,x.KW.mm)){ setP('a',n.v*1000); n.kind='used'; }
    else if(/^nm\b/.test(a)){ setP('a',n.v/1000); n.kind='used'; } }); },
tests:[
  ["en","onion cells in the school lab: 10x eyepiece, 10x objective, cells 250 µm long","onion",{"e":10,"o":10,"a":250}],
  ["en","blood smear under the microscope with a 100x oil objective and 10x eyepiece: red cells 7.5 µm","blood",{"e":10,"o":100,"a":7.5}],
  ["en","cheek cells, 40x objective, 60 µm, magnification","cheek",{"e":10,"o":40,"a":60}],
  ["en","pollen grain 30 µm seen with a 15x eyepiece and 40x objective","pollen",{"e":15,"o":40,"a":30}],
  ["es","células de cebolla en el laboratorio escolar: ocular 10x y objetivo 10x, células de 250 µm","onion",{"e":10,"o":10,"a":250}],
  ["hi","सूक्ष्मदर्शी से रक्त का स्मीयर: अभिदृश्यक 100x, नेत्रिका 10x, आवर्धन","blood",{"e":10,"o":100,"a":7.5}],
  ["te","సూక్ష్మదర్శినిలో బుగ్గ కణాలు, వస్తు కటకం 40x, ఆవర్ధనం","cheek",{"e":10,"o":40,"a":60}],
  ["ta","நுண்ணோக்கியில் மகரந்தத் துகள், கண்ணருகு வில்லை 15x, பொருளருகு வில்லை 40x, உருப்பெருக்கம்","pollen",{"e":15,"o":40,"a":30}],
  ["kn","ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಈರುಳ್ಳಿ ಕೋಶಗಳು, ನೇತ್ರಕ 10x, ವಸ್ತುಕ 10x, ವರ್ಧನೆ","onion",{"e":10,"o":10,"a":250}]
],
i18n:{
 en:{
  "sw.i.onion":"In the school lab we look at onion skin cells.","sw.i.blood":"In a hospital lab we look at red blood cells.","sw.i.cheek":"At home we look at cells from the inside of a cheek.","sw.i.pollen":"We look at pollen dust from a garden flower.","sw.size":"Each one is {a} µm across (µm = micrometre: a thousandth of a millimetre).","sw.sizeS":"Each one is {a} µm across (µm = micrometre: a thousandth of a millimetre, too small for our eyes to see clearly).","sw.lens":"A microscope has two lenses: the <b>eyepiece</b> near your eye and the <b>objective</b> near the slide. Each one makes things look bigger, and their powers multiply.","sw.mag":"Total <b>magnification</b> = {e} × {o} = <b>{M}×</b>. That means it looks {M} times bigger.","sw.imgE":"Image size: {a} µm × {M} = {Ia} µm. Since 1 mm = 1000 µm, that is <b>{I} mm</b> across, easy to see.","sw.imgV":"Image size: {a} µm × {M} = {Ia} µm. Since 1 mm = 1000 µm, that is <b>{I} mm</b> across, small but visible.","sw.imgT":"Image size: {a} µm × {M} = {Ia} µm. Since 1 mm = 1000 µm, that is <b>{I} mm</b> across, still too small to see well: use a stronger lens.","sw.fov":"The circle you see (the field of view) is about {F} µm wide, so about {n} of them fit across it.","sw.fov0":"The circle you see (the field of view) is only about {F} µm wide, so not even one whole object fits: you see just part of it.","sw.try":"Try it: raise the objective slider and watch the view zoom in: fewer objects, each one bigger.",
  "name":"Microscope Magnification",
  "fsub":"M = total magnification, I = image size, A = actual size (1 mm = 1000 µm); Mₑ = eyepiece, Mₒ = objective",
  "idea":"A light microscope has two lenses: the objective near the slide and the eyepiece near your eye. Their magnifications multiply. The image looks M times bigger than the real object, so the real size is the image size divided by M.",
  "p.e":"eyepiece","p.o":"objective","p.a":"actual size",
  "ex.onion":"🧅 Onion cells in the school lab","ex.blood":"🩸 Blood smear in a hospital lab","ex.cheek":"🔬 Cheek cells with a home microscope","ex.pollen":"🌼 Pollen from a garden flower",
  "v.M":"total magnification","v.I":"image size","v.F":"field of view","v.n":"objects across the view",
  "t1":"Eyepiece {e}× and objective {o}× give a total magnification of {M}×.",
  "t2":"An object {a} µm across looks {I} mm across: image size = {M} × {a} µm.",
  "t3.onion":"Onion peel is one cell thick, so light passes through it; a drop of iodine stain makes the nucleus and the cell wall stand out.",
  "t3.blood":"Red blood cells are only about 7–8 µm across, so labs use the 100× oil objective; lab staff study smears to help doctors find problems such as malaria.",
  "t3.cheek":"Cheek cells are scraped off gently with a clean swab; animal cells have no cell wall, so their outline is irregular.",
  "t3.pollen":"Each plant has its own pollen shape and spikes; scientists can tell which plants were flowering (and when allergy season starts) from pollen.",
  "t4":"The field of view is about {F} µm wide, so about {n} of these fit across it: more magnification means fewer, bigger objects.",
  "c.eye":"eyepiece {e}×","c.obj":"objective {o}×","c.slide":"slide","c.fov":"field of view ≈ {F} µm",
  "q1":"On the board: eyepiece {e}×, objective {o}×, actual size {a} µm. Find the total magnification and the image size.",
  "a1":"M = {M}×; image ≈ {I} mm",
  "q2":"In a drawing a cell is {I} mm long; the real cell is {a} µm long. What is the magnification of the drawing?",
  "a2":"{M}×",
  "q3":"At a magnification of {M}×, the image of a bacterium is {I} mm long. How long is the bacterium really?",
  "a3":"{a} µm",
  "q4":"On a photo a scale bar {L} mm long stands for {s} µm. A pollen grain on the photo is {p} mm wide. How wide is it really?",
  "s4a":"1 mm on the photo = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm"
 },
 es:{
  "sw.i.onion":"En el laboratorio escolar miramos células de la piel de la cebolla.","sw.i.blood":"En el laboratorio de un hospital miramos glóbulos rojos.","sw.i.cheek":"En casa miramos células del interior de la mejilla.","sw.i.pollen":"Miramos el polvo de polen de una flor del jardín.","sw.size":"Cada una mide {a} µm de ancho (µm = micrómetro: la milésima parte de un milímetro).","sw.sizeS":"Cada una mide {a} µm de ancho (µm = micrómetro: la milésima parte de un milímetro, demasiado pequeño para verlo bien a simple vista).","sw.lens":"Un microscopio tiene dos lentes: el <b>ocular</b>, cerca del ojo, y el <b>objetivo</b>, cerca del portaobjetos. Cada uno hace que las cosas se vean más grandes, y sus aumentos se multiplican.","sw.mag":"<b>Aumento</b> total = {e} × {o} = <b>{M}×</b>. Es decir, se ve {M} veces más grande.","sw.imgE":"Tamaño de la imagen: {a} µm × {M} = {Ia} µm. Como 1 mm = 1000 µm, eso son <b>{I} mm</b> de ancho: se ve con facilidad.","sw.imgV":"Tamaño de la imagen: {a} µm × {M} = {Ia} µm. Como 1 mm = 1000 µm, eso son <b>{I} mm</b> de ancho: pequeño pero visible.","sw.imgT":"Tamaño de la imagen: {a} µm × {M} = {Ia} µm. Como 1 mm = 1000 µm, eso son <b>{I} mm</b> de ancho: todavía demasiado pequeño para verlo bien, usa una lente más potente.","sw.fov":"El círculo que ves (el campo de visión) mide unos {F} µm de ancho, así que caben unos {n} a lo ancho.","sw.fov0":"El círculo que ves (el campo de visión) mide solo unos {F} µm de ancho, así que no cabe ni un objeto entero: solo ves una parte.","sw.try":"Pruébalo: sube el control del objetivo y mira cómo se acerca la vista: menos objetos, cada uno más grande.",
  "name":"Aumento del microscopio",
  "fsub":"M = aumento total, I = tamaño de la imagen, A = tamaño real (1 mm = 1000 µm); Mₑ = ocular, Mₒ = objetivo",
  "idea":"Un microscopio óptico tiene dos lentes: el objetivo, cerca de la muestra, y el ocular, cerca del ojo. Sus aumentos se multiplican. La imagen se ve M veces mayor que el objeto real, así que el tamaño real es el tamaño de la imagen dividido entre M.",
  "p.e":"ocular","p.o":"objetivo","p.a":"tamaño real",
  "ex.onion":"🧅 Células de cebolla en el laboratorio escolar","ex.blood":"🩸 Frotis de sangre en el laboratorio del hospital","ex.cheek":"🔬 Células de la mejilla con un microscopio de casa","ex.pollen":"🌼 Polen de una flor del jardín",
  "v.M":"aumento total","v.I":"tamaño de la imagen","v.F":"campo de visión","v.n":"objetos a lo ancho del campo",
  "t1":"Un ocular de {e}× y un objetivo de {o}× dan un aumento total de {M}×.",
  "t2":"Un objeto de {a} µm se ve de {I} mm: tamaño de la imagen = {M} × {a} µm.",
  "t3.onion":"La piel de cebolla tiene una sola capa de células, así que la luz la atraviesa; una gota de yodo hace que se vean el núcleo y la pared celular.",
  "t3.blood":"Los glóbulos rojos miden solo unos 7–8 µm, así que se usa el objetivo de inmersión de 100×; el personal del laboratorio revisa frotis para ayudar a los médicos a detectar problemas como la malaria.",
  "t3.cheek":"Las células de la mejilla se raspan con suavidad con un hisopo limpio; las células animales no tienen pared celular y su contorno es irregular.",
  "t3.pollen":"Cada planta tiene su propia forma de polen y sus espinas; con el polen se sabe qué plantas florecían (y cuándo empieza la temporada de alergias).",
  "t4":"El campo de visión mide unos {F} µm, así que caben unos {n} de estos a lo ancho: más aumento significa menos objetos, pero más grandes.",
  "c.eye":"ocular {e}×","c.obj":"objetivo {o}×","c.slide":"portaobjetos","c.fov":"campo de visión ≈ {F} µm",
  "q1":"En la pizarra: ocular {e}×, objetivo {o}×, tamaño real {a} µm. Halla el aumento total y el tamaño de la imagen.",
  "a1":"M = {M}×; imagen ≈ {I} mm",
  "q2":"En un dibujo una célula mide {I} mm; la célula real mide {a} µm. ¿Qué aumento tiene el dibujo?",
  "a2":"{M}× de aumento",
  "q3":"Con un aumento de {M}×, la imagen de una bacteria mide {I} mm. ¿Cuánto mide en realidad?",
  "a3":"{a} µm en realidad",
  "q4":"En una foto, una barra de escala de {L} mm equivale a {s} µm. Un grano de polen mide {p} mm en la foto. ¿Cuánto mide en realidad?",
  "s4a":"1 mm en la foto = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm de ancho"
 },
 hi:{
  "sw.i.onion":"स्कूल की प्रयोगशाला में हम प्याज की झिल्ली की कोशिकाएँ देखते हैं।","sw.i.blood":"अस्पताल की प्रयोगशाला में हम लाल रक्त कणिकाएँ देखते हैं।","sw.i.cheek":"घर पर हम गाल के अंदर की कोशिकाएँ देखते हैं।","sw.i.pollen":"हम बगीचे के एक फूल के परागकण देखते हैं।","sw.size":"हर एक की चौड़ाई {a} µm है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग)।","sw.sizeS":"हर एक की चौड़ाई {a} µm है (µm = माइक्रोमीटर: मिलीमीटर का हज़ारवाँ भाग, इतना छोटा कि हमारी आँखें साफ़ नहीं देख पातीं)।","sw.lens":"सूक्ष्मदर्शी में दो लेंस होते हैं: आँख के पास <b>नेत्रिका</b> और स्लाइड के पास <b>अभिदृश्यक</b>। हर एक चीज़ों को बड़ा दिखाता है, और उनकी क्षमताएँ आपस में गुणा होती हैं।","sw.mag":"कुल <b>आवर्धन</b> = {e} × {o} = <b>{M}×</b>। यानी चीज़ {M} गुना बड़ी दिखती है।","sw.imgE":"प्रतिबिंब का आकार: {a} µm × {M} = {Ia} µm। चूँकि 1 mm = 1000 µm, यह <b>{I} mm</b> चौड़ा है, आसानी से दिखता है।","sw.imgV":"प्रतिबिंब का आकार: {a} µm × {M} = {Ia} µm। चूँकि 1 mm = 1000 µm, यह <b>{I} mm</b> चौड़ा है, छोटा पर दिखाई देता है।","sw.imgT":"प्रतिबिंब का आकार: {a} µm × {M} = {Ia} µm। चूँकि 1 mm = 1000 µm, यह <b>{I} mm</b> चौड़ा है, अब भी ठीक से देखने के लिए बहुत छोटा: ज़्यादा शक्तिशाली लेंस लगाइए।","sw.fov":"जो गोला आप देखते हैं (दृष्टि क्षेत्र) वह लगभग {F} µm चौड़ा है, इसलिए उसमें आर-पार लगभग {n} वस्तुएँ समाती हैं।","sw.fov0":"जो गोला आप देखते हैं (दृष्टि क्षेत्र) वह केवल लगभग {F} µm चौड़ा है, इसलिए एक भी पूरी वस्तु नहीं समाती: आपको उसका केवल एक भाग दिखता है।","sw.try":"करके देखिए: अभिदृश्यक का स्लाइडर बढ़ाइए और दृश्य को पास आते देखिए: वस्तुएँ कम, पर हर एक बड़ी।",
  "name":"सूक्ष्मदर्शी का आवर्धन",
  "fsub":"M = कुल आवर्धन, I = प्रतिबिंब का आकार, A = वास्तविक आकार (1 mm = 1000 µm); Mₑ = नेत्रिका, Mₒ = अभिदृश्यक",
  "idea":"प्रकाश सूक्ष्मदर्शी में दो लेंस होते हैं: स्लाइड के पास अभिदृश्यक और आँख के पास नेत्रिका। उनके आवर्धन आपस में गुणा होते हैं। प्रतिबिंब वास्तविक वस्तु से M गुना बड़ा दिखता है, इसलिए वास्तविक आकार = प्रतिबिंब का आकार ÷ M।",
  "p.e":"नेत्रिका","p.o":"अभिदृश्यक","p.a":"वास्तविक आकार",
  "ex.onion":"🧅 स्कूल की प्रयोगशाला में प्याज की कोशिकाएँ","ex.blood":"🩸 अस्पताल की प्रयोगशाला में रक्त स्मीयर","ex.cheek":"🔬 घर के सूक्ष्मदर्शी से गाल की कोशिकाएँ","ex.pollen":"🌼 बगीचे के फूल के परागकण",
  "v.M":"कुल आवर्धन","v.I":"प्रतिबिंब का आकार","v.F":"दृष्टि क्षेत्र","v.n":"दृष्टि क्षेत्र में आर-पार वस्तुएँ",
  "t1":"नेत्रिका {e}× और अभिदृश्यक {o}× मिलकर कुल आवर्धन {M}× देते हैं।",
  "t2":"{a} µm की वस्तु {I} mm की दिखती है: प्रतिबिंब का आकार = {M} × {a} µm।",
  "t3.onion":"प्याज की झिल्ली एक कोशिका मोटी होती है, इसलिए प्रकाश उसके पार जाता है; आयोडीन की एक बूँद से केंद्रक और कोशिका भित्ति साफ़ दिखते हैं।",
  "t3.blood":"लाल रक्त कणिकाएँ केवल लगभग 7–8 µm की होती हैं, इसलिए प्रयोगशाला में 100× तेल अभिदृश्यक लगाया जाता है; प्रयोगशाला कर्मचारी स्मीयर देखकर डॉक्टरों को मलेरिया जैसी समस्याएँ पहचानने में मदद करते हैं।",
  "t3.cheek":"गाल की कोशिकाएँ साफ़ फाहे से धीरे से खुरची जाती हैं; जंतु कोशिकाओं में कोशिका भित्ति नहीं होती, इसलिए उनकी रूपरेखा अनियमित होती है।",
  "t3.pollen":"हर पौधे के परागकण का आकार और काँटे अलग होते हैं; परागकणों से वैज्ञानिक जान लेते हैं कि कौन-से पौधे फूल रहे थे (और एलर्जी का मौसम कब शुरू होता है)।",
  "t4":"दृष्टि क्षेत्र लगभग {F} µm चौड़ा है, इसलिए उसमें आर-पार लगभग {n} ऐसी वस्तुएँ आती हैं: अधिक आवर्धन यानी कम पर बड़ी वस्तुएँ।",
  "c.eye":"नेत्रिका {e}×","c.obj":"अभिदृश्यक {o}×","c.slide":"स्लाइड","c.fov":"दृष्टि क्षेत्र ≈ {F} µm",
  "q1":"बोर्ड पर: नेत्रिका {e}×, अभिदृश्यक {o}×, वास्तविक आकार {a} µm। कुल आवर्धन और प्रतिबिंब का आकार ज्ञात कीजिए।",
  "a1":"M = {M}×; प्रतिबिंब ≈ {I} mm",
  "q2":"एक चित्र में कोशिका {I} mm लंबी है; असली कोशिका {a} µm लंबी है। चित्र का आवर्धन कितना है?",
  "a2":"{M}×",
  "q3":"{M}× आवर्धन पर एक जीवाणु का प्रतिबिंब {I} mm लंबा है। जीवाणु वास्तव में कितना लंबा है?",
  "a3":"{a} µm",
  "q4":"एक फ़ोटो पर {L} mm की पैमाना-पट्टी {s} µm दर्शाती है। फ़ोटो पर एक परागकण {p} mm चौड़ा है। वह वास्तव में कितना चौड़ा है?",
  "s4a":"फ़ोटो पर 1 mm = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm"
 },
 te:{
  "sw.i.onion":"బడి ప్రయోగశాలలో మనం ఉల్లిపొర కణాలను చూస్తాం.","sw.i.blood":"ఆసుపత్రి ప్రయోగశాలలో మనం ఎర్ర రక్త కణాలను చూస్తాం.","sw.i.cheek":"ఇంట్లో మనం బుగ్గ లోపలి కణాలను చూస్తాం.","sw.i.pollen":"మనం తోటలోని ఒక పువ్వు పుప్పొడిని చూస్తాం.","sw.size":"ఒక్కొక్కటి వెడల్పు {a} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు).","sw.sizeS":"ఒక్కొక్కటి వెడల్పు {a} µm (µm = మైక్రోమీటర్: మిల్లీమీటర్‌లో వెయ్యో వంతు; మన కళ్లకు స్పష్టంగా కనిపించనంత చిన్నది).","sw.lens":"సూక్ష్మదర్శినిలో రెండు కటకాలు ఉంటాయి: కంటి దగ్గర <b>అక్షి కటకం</b>, స్లైడ్ దగ్గర <b>వస్తు కటకం</b>. ఒక్కొక్కటి వస్తువులను పెద్దగా చూపుతుంది, వాటి శక్తులు గుణించబడతాయి.","sw.mag":"మొత్తం <b>ఆవర్ధనం</b> = {e} × {o} = <b>{M}×</b>. అంటే అది {M} రెట్లు పెద్దగా కనిపిస్తుంది.","sw.imgE":"ప్రతిబింబ పరిమాణం: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm కాబట్టి అది <b>{I} mm</b> వెడల్పు; సులభంగా కనిపిస్తుంది.","sw.imgV":"ప్రతిబింబ పరిమాణం: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm కాబట్టి అది <b>{I} mm</b> వెడల్పు; చిన్నదే కానీ కనిపిస్తుంది.","sw.imgT":"ప్రతిబింబ పరిమాణం: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm కాబట్టి అది <b>{I} mm</b> వెడల్పు; ఇంకా బాగా చూడలేనంత చిన్నది: మరింత శక్తివంతమైన కటకం వాడండి.","sw.fov":"మీకు కనిపించే వృత్తం (దృష్టి క్షేత్రం) దాదాపు {F} µm వెడల్పు, కాబట్టి దానిలో అడ్డంగా దాదాపు {n} వస్తువులు పడతాయి.","sw.fov0":"మీకు కనిపించే వృత్తం (దృష్టి క్షేత్రం) దాదాపు {F} µm వెడల్పు మాత్రమే, కాబట్టి ఒక్క పూర్తి వస్తువు కూడా పట్టదు: దానిలో కొంత భాగమే కనిపిస్తుంది.","sw.try":"ప్రయత్నించండి: వస్తు కటకం స్లైడర్‌ను పెంచి, దృశ్యం దగ్గరవడం చూడండి: వస్తువులు తక్కువ, ఒక్కొక్కటి పెద్దది.",
  "name":"సూక్ష్మదర్శిని ఆవర్ధనం",
  "fsub":"M = మొత్తం ఆవర్ధనం, I = ప్రతిబింబ పరిమాణం, A = వాస్తవ పరిమాణం (1 mm = 1000 µm); Mₑ = అక్షి కటకం, Mₒ = వస్తు కటకం",
  "idea":"కాంతి సూక్ష్మదర్శినిలో రెండు కటకాలు ఉంటాయి: స్లైడ్ దగ్గర వస్తు కటకం, కంటి దగ్గర అక్షి కటకం. వాటి ఆవర్ధనాలు గుణించబడతాయి. ప్రతిబింబం నిజమైన వస్తువు కంటే M రెట్లు పెద్దగా కనిపిస్తుంది, కాబట్టి వాస్తవ పరిమాణం = ప్రతిబింబ పరిమాణం ÷ M.",
  "p.e":"అక్షి కటకం","p.o":"వస్తు కటకం","p.a":"వాస్తవ పరిమాణం",
  "ex.onion":"🧅 బడి ప్రయోగశాలలో ఉల్లి కణాలు","ex.blood":"🩸 ఆసుపత్రి ప్రయోగశాలలో రక్తపు పూత","ex.cheek":"🔬 ఇంటి సూక్ష్మదర్శినితో బుగ్గ కణాలు","ex.pollen":"🌼 తోటలోని పువ్వు పుప్పొడి",
  "v.M":"మొత్తం ఆవర్ధనం","v.I":"ప్రతిబింబ పరిమాణం","v.F":"దృష్టి క్షేత్రం","v.n":"దృష్టి క్షేత్రంలో అడ్డంగా వస్తువులు",
  "t1":"అక్షి కటకం {e}×, వస్తు కటకం {o}× కలిసి మొత్తం ఆవర్ధనం {M}× ఇస్తాయి.",
  "t2":"{a} µm వస్తువు {I} mm గా కనిపిస్తుంది: ప్రతిబింబ పరిమాణం = {M} × {a} µm.",
  "t3.onion":"ఉల్లి పొర ఒకే కణం మందం, కాబట్టి కాంతి దాని గుండా వెళ్తుంది; అయోడిన్ చుక్క వేస్తే కేంద్రకం, కణ కవచం స్పష్టంగా కనిపిస్తాయి.",
  "t3.blood":"ఎర్ర రక్త కణాలు సుమారు 7–8 µm మాత్రమే, కాబట్టి ప్రయోగశాలలో 100× నూనె వస్తు కటకం వాడతారు; మలేరియా వంటి సమస్యలను గుర్తించడానికి ప్రయోగశాల సిబ్బంది రక్తపు పూతలను పరిశీలించి డాక్టర్లకు సాయపడతారు.",
  "t3.cheek":"బుగ్గ కణాలను శుభ్రమైన దూదితో మెల్లగా గీకి తీస్తారు; జంతు కణాలకు కణ కవచం ఉండదు, కాబట్టి వాటి అంచు అక్రమంగా ఉంటుంది.",
  "t3.pollen":"ప్రతి మొక్క పుప్పొడికి సొంత ఆకారం, ముళ్ళు ఉంటాయి; పుప్పొడిని చూసి ఏ మొక్కలు పూస్తున్నాయో (అలర్జీ కాలం ఎప్పుడు మొదలవుతుందో) శాస్త్రవేత్తలు చెప్పగలరు.",
  "t4":"దృష్టి క్షేత్రం సుమారు {F} µm వెడల్పు, కాబట్టి దానిలో అడ్డంగా సుమారు {n} ఇలాంటి వస్తువులు పడతాయి: ఎక్కువ ఆవర్ధనం అంటే తక్కువ, కానీ పెద్ద వస్తువులు.",
  "c.eye":"అక్షి కటకం {e}×","c.obj":"వస్తు కటకం {o}×","c.slide":"స్లైడ్","c.fov":"దృష్టి క్షేత్రం ≈ {F} µm",
  "q1":"బోర్డుపై: అక్షి కటకం {e}×, వస్తు కటకం {o}×, వాస్తవ పరిమాణం {a} µm. మొత్తం ఆవర్ధనం, ప్రతిబింబ పరిమాణం కనుగొనండి.",
  "a1":"M = {M}×; ప్రతిబింబం ≈ {I} mm",
  "q2":"ఒక బొమ్మలో కణం పొడవు {I} mm; నిజమైన కణం పొడవు {a} µm. బొమ్మ ఆవర్ధనం ఎంత?",
  "a2":"{M}×",
  "q3":"{M}× ఆవర్ధనం వద్ద ఒక బ్యాక్టీరియం ప్రతిబింబం పొడవు {I} mm. బ్యాక్టీరియం నిజంగా ఎంత పొడవు?",
  "a3":"{a} µm",
  "q4":"ఒక ఫోటోలో {L} mm పొడవైన స్కేలు పట్టీ {s} µm ను సూచిస్తుంది. ఫోటోలో ఒక పుప్పొడి రేణువు వెడల్పు {p} mm. నిజంగా ఎంత వెడల్పు?",
  "s4a":"ఫోటోలో 1 mm = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm"
 },
 ta:{
  "sw.i.onion":"பள்ளி ஆய்வகத்தில் வெங்காயத் தோல் செல்களைப் பார்க்கிறோம்.","sw.i.blood":"மருத்துவமனை ஆய்வகத்தில் சிவப்பு இரத்த அணுக்களைப் பார்க்கிறோம்.","sw.i.cheek":"வீட்டில் கன்னத்தின் உட்புறச் செல்களைப் பார்க்கிறோம்.","sw.i.pollen":"தோட்டப் பூவின் மகரந்தத் தூளைப் பார்க்கிறோம்.","sw.size":"ஒவ்வொன்றின் அகலம் {a} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.sizeS":"ஒவ்வொன்றின் அகலம் {a} µm (µm = மைக்ரோமீட்டர்: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு; நம் கண்களுக்குத் தெளிவாகத் தெரியாத அளவு சிறியது).","sw.lens":"நுண்ணோக்கியில் இரண்டு வில்லைகள் உள்ளன: கண்ணுக்கு அருகில் <b>கண்ணருகு வில்லை</b>, நழுவத்துக்கு அருகில் <b>பொருளருகு வில்லை</b>. ஒவ்வொன்றும் பொருள்களைப் பெரிதாகக் காட்டுகிறது, அவற்றின் திறன்கள் பெருக்கப்படுகின்றன.","sw.mag":"மொத்த <b>உருப்பெருக்கம்</b> = {e} × {o} = <b>{M}×</b>. அதாவது அது {M} மடங்கு பெரிதாகத் தெரிகிறது.","sw.imgE":"பிம்ப அளவு: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm என்பதால், அகலம் <b>{I} mm</b>; எளிதாகத் தெரியும்.","sw.imgV":"பிம்ப அளவு: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm என்பதால், அகலம் <b>{I} mm</b>; சிறியது, ஆனால் தெரியும்.","sw.imgT":"பிம்ப அளவு: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm என்பதால், அகலம் <b>{I} mm</b>; இன்னும் நன்றாகப் பார்க்க முடியாத அளவு சிறியது: திறன் கூடிய வில்லையைப் பயன்படுத்துங்கள்.","sw.fov":"நீங்கள் பார்க்கும் வட்டம் (பார்வைப் புலம்) சுமார் {F} µm அகலம், எனவே அதன் குறுக்கே சுமார் {n} பொருள்கள் அடங்கும்.","sw.fov0":"நீங்கள் பார்க்கும் வட்டம் (பார்வைப் புலம்) சுமார் {F} µm அகலம் மட்டுமே, எனவே ஒரு முழுப் பொருள் கூட அடங்காது: அதன் ஒரு பகுதி மட்டுமே தெரியும்.","sw.try":"முயன்று பாருங்கள்: பொருளருகு வில்லை நகர்த்தியை உயர்த்தி, காட்சி அருகில் வருவதைப் பாருங்கள்: பொருள்கள் குறைவு, ஒவ்வொன்றும் பெரியது.",
  "name":"நுண்ணோக்கியின் உருப்பெருக்கம்",
  "fsub":"M = மொத்த உருப்பெருக்கம், I = பிம்ப அளவு, A = உண்மையான அளவு (1 mm = 1000 µm); Mₑ = கண்ணருகு வில்லை, Mₒ = பொருளருகு வில்லை",
  "idea":"ஒளி நுண்ணோக்கியில் இரண்டு வில்லைகள் உள்ளன: நழுவத்தின் அருகே பொருளருகு வில்லை, கண்ணின் அருகே கண்ணருகு வில்லை. அவற்றின் உருப்பெருக்கங்கள் பெருக்கப்படுகின்றன. பிம்பம் உண்மைப் பொருளைவிட M மடங்கு பெரிதாகத் தெரிகிறது, எனவே உண்மையான அளவு = பிம்ப அளவு ÷ M.",
  "p.e":"கண்ணருகு வில்லை","p.o":"பொருளருகு வில்லை","p.a":"உண்மையான அளவு",
  "ex.onion":"🧅 பள்ளி ஆய்வகத்தில் வெங்காயச் செல்கள்","ex.blood":"🩸 மருத்துவமனை ஆய்வகத்தில் இரத்தப் பூச்சு","ex.cheek":"🔬 வீட்டு நுண்ணோக்கியில் கன்னச் செல்கள்","ex.pollen":"🌼 தோட்டப் பூவின் மகரந்தம்",
  "v.M":"மொத்த உருப்பெருக்கம்","v.I":"பிம்ப அளவு","v.F":"பார்வைப் புலம்","v.n":"புலத்தின் குறுக்கே பொருள்கள்",
  "t1":"கண்ணருகு வில்லை {e}×, பொருளருகு வில்லை {o}× சேர்ந்து மொத்த உருப்பெருக்கம் {M}× தருகின்றன.",
  "t2":"{a} µm பொருள் {I} mm ஆகத் தெரிகிறது: பிம்ப அளவு = {M} × {a} µm.",
  "t3.onion":"வெங்காயத் தோல் ஒரு செல் தடிமன் மட்டுமே, எனவே ஒளி அதன் வழியே செல்கிறது; ஒரு துளி அயோடின் உட்கருவையும் செல் சுவரையும் தெளிவாக்குகிறது.",
  "t3.blood":"இரத்தச் சிவப்பணுக்கள் சுமார் 7–8 µm மட்டுமே, எனவே ஆய்வகத்தில் 100× எண்ணெய் பொருளருகு வில்லை பயன்படுகிறது; மலேரியா போன்ற சிக்கல்களைக் கண்டறிய ஆய்வகப் பணியாளர்கள் பூச்சுகளைப் பார்த்து மருத்துவர்களுக்கு உதவுகிறார்கள்.",
  "t3.cheek":"கன்னச் செல்கள் சுத்தமான பஞ்சால் மெதுவாகச் சுரண்டி எடுக்கப்படுகின்றன; விலங்குச் செல்களுக்குச் செல் சுவர் இல்லை, எனவே அவற்றின் விளிம்பு ஒழுங்கற்றது.",
  "t3.pollen":"ஒவ்வொரு தாவரத்தின் மகரந்தத்துக்கும் தனி வடிவமும் முட்களும் உண்டு; மகரந்தத்தைக் கொண்டு எந்தத் தாவரங்கள் பூத்தன (ஒவ்வாமைக் காலம் எப்போது தொடங்குகிறது) என்று அறிவியலாளர்கள் அறிகிறார்கள்.",
  "t4":"பார்வைப் புலம் சுமார் {F} µm அகலம், எனவே அதன் குறுக்கே சுமார் {n} இவை அடங்கும்: அதிக உருப்பெருக்கம் என்றால் குறைவான, ஆனால் பெரிய பொருள்கள்.",
  "c.eye":"கண்ணருகு வில்லை {e}×","c.obj":"பொருளருகு வில்லை {o}×","c.slide":"நழுவம்","c.fov":"பார்வைப் புலம் ≈ {F} µm",
  "q1":"பலகையில்: கண்ணருகு வில்லை {e}×, பொருளருகு வில்லை {o}×, உண்மையான அளவு {a} µm. மொத்த உருப்பெருக்கத்தையும் பிம்ப அளவையும் காண்க.",
  "a1":"M = {M}×; பிம்பம் ≈ {I} mm",
  "q2":"ஒரு படத்தில் செல்லின் நீளம் {I} mm; உண்மைச் செல்லின் நீளம் {a} µm. படத்தின் உருப்பெருக்கம் என்ன?",
  "a2":"{M}×",
  "q3":"{M}× உருப்பெருக்கத்தில் ஒரு பாக்டீரியத்தின் பிம்ப நீளம் {I} mm. பாக்டீரியம் உண்மையில் எவ்வளவு நீளம்?",
  "a3":"{a} µm",
  "q4":"ஒரு புகைப்படத்தில் {L} mm நீள அளவுகோல் பட்டை {s} µm ஐக் குறிக்கிறது. படத்தில் ஒரு மகரந்தத் துகள் {p} mm அகலம். அது உண்மையில் எவ்வளவு அகலம்?",
  "s4a":"படத்தில் 1 mm = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm"
 },
 kn:{
  "sw.i.onion":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನಾವು ಈರುಳ್ಳಿ ಸಿಪ್ಪೆಯ ಕೋಶಗಳನ್ನು ನೋಡುತ್ತೇವೆ.","sw.i.blood":"ಆಸ್ಪತ್ರೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನಾವು ಕೆಂಪು ರಕ್ತ ಕಣಗಳನ್ನು ನೋಡುತ್ತೇವೆ.","sw.i.cheek":"ಮನೆಯಲ್ಲಿ ನಾವು ಕೆನ್ನೆಯ ಒಳಭಾಗದ ಕೋಶಗಳನ್ನು ನೋಡುತ್ತೇವೆ.","sw.i.pollen":"ನಾವು ತೋಟದ ಹೂವಿನ ಪರಾಗದ ಪುಡಿಯನ್ನು ನೋಡುತ್ತೇವೆ.","sw.size":"ಪ್ರತಿಯೊಂದರ ಅಗಲ {a} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.sizeS":"ಪ್ರತಿಯೊಂದರ ಅಗಲ {a} µm (µm = ಮೈಕ್ರೋಮೀಟರ್: ಒಂದು ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ; ನಮ್ಮ ಕಣ್ಣಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣದಷ್ಟು ಚಿಕ್ಕದು).","sw.lens":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಎರಡು ಮಸೂರಗಳಿವೆ: ಕಣ್ಣಿನ ಹತ್ತಿರ <b>ನೇತ್ರಕ</b>, ಸ್ಲೈಡ್ ಹತ್ತಿರ <b>ವಸ್ತುಕ</b>. ಪ್ರತಿಯೊಂದೂ ವಸ್ತುಗಳನ್ನು ದೊಡ್ಡದಾಗಿ ತೋರಿಸುತ್ತದೆ, ಅವುಗಳ ಶಕ್ತಿಗಳು ಗುಣಿಸಲ್ಪಡುತ್ತವೆ.","sw.mag":"ಒಟ್ಟು <b>ವರ್ಧನೆ</b> = {e} × {o} = <b>{M}×</b>. ಅಂದರೆ ಅದು {M} ಪಟ್ಟು ದೊಡ್ಡದಾಗಿ ಕಾಣುತ್ತದೆ.","sw.imgE":"ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm ಆದ್ದರಿಂದ ಅಗಲ <b>{I} mm</b>; ಸುಲಭವಾಗಿ ಕಾಣುತ್ತದೆ.","sw.imgV":"ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm ಆದ್ದರಿಂದ ಅಗಲ <b>{I} mm</b>; ಚಿಕ್ಕದು, ಆದರೆ ಕಾಣುತ್ತದೆ.","sw.imgT":"ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ: {a} µm × {M} = {Ia} µm. 1 mm = 1000 µm ಆದ್ದರಿಂದ ಅಗಲ <b>{I} mm</b>; ಇನ್ನೂ ಚೆನ್ನಾಗಿ ನೋಡಲಾಗದಷ್ಟು ಚಿಕ್ಕದು: ಹೆಚ್ಚು ಶಕ್ತಿಯ ಮಸೂರ ಬಳಸಿ.","sw.fov":"ನೀವು ನೋಡುವ ವೃತ್ತ (ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ) ಸುಮಾರು {F} µm ಅಗಲ, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ಅಡ್ಡಲಾಗಿ ಸುಮಾರು {n} ವಸ್ತುಗಳು ಹಿಡಿಯುತ್ತವೆ.","sw.fov0":"ನೀವು ನೋಡುವ ವೃತ್ತ (ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ) ಸುಮಾರು {F} µm ಅಗಲ ಮಾತ್ರ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ವಸ್ತುವೂ ಹಿಡಿಯುವುದಿಲ್ಲ: ಅದರ ಒಂದು ಭಾಗ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವಸ್ತುಕದ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ನೋಟ ಹತ್ತಿರ ಬರುವುದನ್ನು ನೋಡಿ: ವಸ್ತುಗಳು ಕಡಿಮೆ, ಪ್ರತಿಯೊಂದೂ ದೊಡ್ಡದು.",
  "name":"ಸೂಕ್ಷ್ಮದರ್ಶಕದ ವರ್ಧನೆ",
  "fsub":"M = ಒಟ್ಟು ವರ್ಧನೆ, I = ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ, A = ನಿಜವಾದ ಗಾತ್ರ (1 mm = 1000 µm); Mₑ = ನೇತ್ರಕ, Mₒ = ವಸ್ತುಕ",
  "idea":"ಬೆಳಕಿನ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಎರಡು ಮಸೂರಗಳಿವೆ: ಸ್ಲೈಡ್ ಬಳಿ ವಸ್ತುಕ, ಕಣ್ಣಿನ ಬಳಿ ನೇತ್ರಕ. ಅವುಗಳ ವರ್ಧನೆಗಳು ಗುಣಿಸಲ್ಪಡುತ್ತವೆ. ಪ್ರತಿಬಿಂಬ ನಿಜವಾದ ವಸ್ತುವಿಗಿಂತ M ಪಟ್ಟು ದೊಡ್ಡದಾಗಿ ಕಾಣುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿಜವಾದ ಗಾತ್ರ = ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ ÷ M.",
  "p.e":"ನೇತ್ರಕ","p.o":"ವಸ್ತುಕ","p.a":"ನಿಜವಾದ ಗಾತ್ರ",
  "ex.onion":"🧅 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಈರುಳ್ಳಿ ಕೋಶಗಳು","ex.blood":"🩸 ಆಸ್ಪತ್ರೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ರಕ್ತ ಲೇಪನ","ex.cheek":"🔬 ಮನೆಯ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಕೆನ್ನೆಯ ಕೋಶಗಳು","ex.pollen":"🌼 ತೋಟದ ಹೂವಿನ ಪರಾಗ",
  "v.M":"ಒಟ್ಟು ವರ್ಧನೆ","v.I":"ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ","v.F":"ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ","v.n":"ಕ್ಷೇತ್ರದ ಅಡ್ಡಲಾಗಿ ವಸ್ತುಗಳು",
  "t1":"ನೇತ್ರಕ {e}× ಮತ್ತು ವಸ್ತುಕ {o}× ಸೇರಿ ಒಟ್ಟು ವರ್ಧನೆ {M}× ಕೊಡುತ್ತವೆ.",
  "t2":"{a} µm ವಸ್ತು {I} mm ನಷ್ಟು ಕಾಣುತ್ತದೆ: ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ = {M} × {a} µm.",
  "t3.onion":"ಈರುಳ್ಳಿಯ ಸಿಪ್ಪೆ ಒಂದೇ ಕೋಶದಷ್ಟು ದಪ್ಪ, ಆದ್ದರಿಂದ ಬೆಳಕು ಅದರ ಮೂಲಕ ಹಾಯುತ್ತದೆ; ಒಂದು ಹನಿ ಅಯೋಡಿನ್ ಕೋಶಕೇಂದ್ರ ಮತ್ತು ಕೋಶಭಿತ್ತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿಸುತ್ತದೆ.",
  "t3.blood":"ಕೆಂಪು ರಕ್ತ ಕಣಗಳು ಸುಮಾರು 7–8 µm ಮಾತ್ರ, ಆದ್ದರಿಂದ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ 100× ಎಣ್ಣೆ ವಸ್ತುಕ ಬಳಸುತ್ತಾರೆ; ಮಲೇರಿಯಾದಂತಹ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಲು ಪ್ರಯೋಗಾಲಯ ಸಿಬ್ಬಂದಿ ಲೇಪನಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ ವೈದ್ಯರಿಗೆ ನೆರವಾಗುತ್ತಾರೆ.",
  "t3.cheek":"ಕೆನ್ನೆಯ ಕೋಶಗಳನ್ನು ಸ್ವಚ್ಛ ಹತ್ತಿಯಿಂದ ನಿಧಾನವಾಗಿ ಕೆರೆದು ತೆಗೆಯಲಾಗುತ್ತದೆ; ಪ್ರಾಣಿ ಕೋಶಗಳಿಗೆ ಕೋಶಭಿತ್ತಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅವುಗಳ ಅಂಚು ಅನಿಯಮಿತ.",
  "t3.pollen":"ಪ್ರತಿ ಸಸ್ಯದ ಪರಾಗಕ್ಕೆ ತನ್ನದೇ ಆಕಾರ ಮತ್ತು ಮುಳ್ಳುಗಳಿವೆ; ಪರಾಗದಿಂದ ಯಾವ ಸಸ್ಯಗಳು ಹೂ ಬಿಡುತ್ತಿದ್ದವು (ಅಲರ್ಜಿ ಕಾಲ ಯಾವಾಗ ಆರಂಭ) ಎಂದು ವಿಜ್ಞಾನಿಗಳು ತಿಳಿಯುತ್ತಾರೆ.",
  "t4":"ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ ಸುಮಾರು {F} µm ಅಗಲ, ಆದ್ದರಿಂದ ಅದರ ಅಡ್ಡಲಾಗಿ ಸುಮಾರು {n} ಇಂತಹ ವಸ್ತುಗಳು ಹಿಡಿಸುತ್ತವೆ: ಹೆಚ್ಚು ವರ್ಧನೆ ಎಂದರೆ ಕಡಿಮೆ, ಆದರೆ ದೊಡ್ಡ ವಸ್ತುಗಳು.",
  "c.eye":"ನೇತ್ರಕ {e}×","c.obj":"ವಸ್ತುಕ {o}×","c.slide":"ಸ್ಲೈಡ್","c.fov":"ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ ≈ {F} µm",
  "q1":"ಫಲಕದಲ್ಲಿ: ನೇತ್ರಕ {e}×, ವಸ್ತುಕ {o}×, ನಿಜವಾದ ಗಾತ್ರ {a} µm. ಒಟ್ಟು ವರ್ಧನೆ ಮತ್ತು ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"M = {M}×; ಪ್ರತಿಬಿಂಬ ≈ {I} mm",
  "q2":"ಒಂದು ಚಿತ್ರದಲ್ಲಿ ಕೋಶದ ಉದ್ದ {I} mm; ನಿಜವಾದ ಕೋಶದ ಉದ್ದ {a} µm. ಚಿತ್ರದ ವರ್ಧನೆ ಎಷ್ಟು?",
  "a2":"{M}×",
  "q3":"{M}× ವರ್ಧನೆಯಲ್ಲಿ ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂನ ಪ್ರತಿಬಿಂಬದ ಉದ್ದ {I} mm. ಬ್ಯಾಕ್ಟೀರಿಯಂ ನಿಜವಾಗಿ ಎಷ್ಟು ಉದ್ದ?",
  "a3":"{a} µm",
  "q4":"ಒಂದು ಫೋಟೋದಲ್ಲಿ {L} mm ಉದ್ದದ ಅಳತೆ ಪಟ್ಟಿ {s} µm ಅನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಫೋಟೋದಲ್ಲಿ ಒಂದು ಪರಾಗ ಕಣ {p} mm ಅಗಲ. ಅದು ನಿಜವಾಗಿ ಎಷ್ಟು ಅಗಲ?",
  "s4a":"ಫೋಟೋದಲ್ಲಿ 1 mm = {s} ÷ {L} = {k} µm",
  "a4":"{r} µm"
 }
},
kw:{
  en:{law:["magnification","eyepiece","objective lens","microscope","actual size","image size","scale bar","field of view"],
    ex:{onion:["onion","onion peel","school lab"],blood:["blood smear","smear","red cells","blood cells"],cheek:["cheek","cheek cell","toothpick","swab"],pollen:["pollen","pollen grain"]},
    param:{e:["eyepiece"],o:["objective"],a:["size"]},
    mb:["eyepiece","objective","µm","μm","micromet","micron","scale bar","total magnification","field of view"],
    eye:["eyepiece","ocular"],obj:["objective"],tot:["total","magnification"],um:["µm","μm","micro"],mm:["mm"]},
  es:{law:["aumento del microscopio","aumento total","ocular","objetivo","microscopio","tamaño real","barra de escala"],
    ex:{onion:["cebolla","laboratorio escolar"],blood:["frotis","glóbulos"],cheek:["mejilla","hisopo","palillo"],pollen:["polen"]},
    param:{e:["ocular"],o:["objetivo"],a:["tamaño"]},
    mb:["ocular","objetivo","micrómetro","barra de escala","aumento total"],
    eye:["ocular"],obj:["objetivo"],tot:["total","aumento"],um:["micrómetro","micra"],mm:["milímetro"]},
  hi:{law:["आवर्धन","सूक्ष्मदर्शी","नेत्रिका","अभिदृश्यक","वास्तविक आकार","प्रतिबिंब का आकार"],
    ex:{onion:["प्याज"],blood:["स्मीयर","रक्त कणिका"],cheek:["गाल"],pollen:["परागकण","पराग"]},
    param:{e:["नेत्रिका"],o:["अभिदृश्यक"],a:["आकार"]},
    mb:["नेत्रिका","अभिदृश्यक","माइक्रोमीटर"],
    eye:["नेत्रिका"],obj:["अभिदृश्यक"],tot:["कुल"],um:["माइक्रोमीटर"],mm:["मिमी","मिलीमीटर"]},
  te:{law:["ఆవర్ధన","సూక్ష్మదర్శిని","అక్షి కటక","వస్తు కటక","వాస్తవ పరిమాణ","ప్రతిబింబ పరిమాణ"],
    ex:{onion:["ఉల్లి"],blood:["రక్తపు పూత","రక్త కణాలు"],cheek:["బుగ్గ"],pollen:["పుప్పొడి"]},
    param:{e:["అక్షి కటకం"],o:["వస్తు కటకం"],a:["పరిమాణం"]},
    mb:["అక్షి కటక","వస్తు కటక","మైక్రోమీటర్"],
    eye:["అక్షి కటక"],obj:["వస్తు కటక"],tot:["మొత్తం"],um:["మైక్రోమీటర్"],mm:["మి.మీ","మిల్లీమీటర్"]},
  ta:{law:["உருப்பெருக்கம்","நுண்ணோக்கி","கண்ணருகு வில்லை","பொருளருகு வில்லை","உண்மையான அளவு","பிம்ப அளவு"],
    ex:{onion:["வெங்காய"],blood:["இரத்தப் பூச்சு","சிவப்பணு"],cheek:["கன்ன"],pollen:["மகரந்த"]},
    param:{e:["கண்ணருகு"],o:["பொருளருகு"],a:["அளவு"]},
    mb:["கண்ணருகு","பொருளருகு","மைக்ரோமீட்டர்"],
    eye:["கண்ணருகு"],obj:["பொருளருகு"],tot:["மொத்த"],um:["மைக்ரோமீட்டர்"],mm:["மி.மீ","மில்லிமீட்டர்"]},
  kn:{law:["ವರ್ಧನೆ","ಸೂಕ್ಷ್ಮದರ್ಶಕ","ನೇತ್ರಕ","ವಸ್ತುಕ","ನಿಜವಾದ ಗಾತ್ರ","ಪ್ರತಿಬಿಂಬದ ಗಾತ್ರ"],
    ex:{onion:["ಈರುಳ್ಳಿ"],blood:["ರಕ್ತ ಲೇಪನ","ರಕ್ತ ಕಣ"],cheek:["ಕೆನ್ನೆ"],pollen:["ಪರಾಗ"]},
    param:{e:["ನೇತ್ರಕ"],o:["ವಸ್ತುಕ"],a:["ಗಾತ್ರ"]},
    mb:["ನೇತ್ರಕ","ವಸ್ತುಕ","ಮೈಕ್ರೋಮೀಟರ್"],
    eye:["ನೇತ್ರಕ"],obj:["ವಸ್ತುಕ"],tot:["ಒಟ್ಟು"],um:["ಮೈಕ್ರೋಮೀಟರ್"],mm:["ಮಿ.ಮೀ","ಮಿಲಿಮೀಟರ್"]}
}
});
})(window.TB);
