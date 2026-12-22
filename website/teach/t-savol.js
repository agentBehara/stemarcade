// Surface Area to Volume Ratio — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='savol', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// A cube of side L cut into k × k × k equal cubes of side a = L/k: volume stays L³, surface becomes 6a²·k³ = 6L²·k, so SA : V = 6 ÷ a.
const COL={elephant:['#9e9e9e','#bdbdbd','#757575','#c8b48a'],baby:['#f8bbd0','#fce4ec','#f48fb1','#b3e5fc'],alveoli:['#ef9a9a','#ffcdd2','#e57373','#d1c4e9'],potato:['#d7b56d','#ecd49a','#b8954a','#a1887f']};
TB.topic({
id:ID, subj:'bio', ord:22, short:'SA : V = 6 ÷ a',
hint:[],
route:[{kw:'sav',s:8}],   // "surface area to volume" / "SA:V" belongs here, not to Volume & Surface Area or Ratio
formula:'SA : V = 6 ÷ a',
params:{ L:{l:'p.L',u:'cm',min:0.5,max:300,step:0.5}, k:{l:'p.k',u:'',min:1,max:6,step:1} },
examples:[
  {id:'elephant',set:{L:300,k:1}},
  {id:'baby',set:{L:25,k:1}},
  {id:'alveoli',set:{L:10,k:6}},
  {id:'potato',set:{L:6,k:3}}
],
calc(p){ const k=Math.round(p.k), n=k*k*k, a=p.L/k, S1=6*p.L*p.L, V=p.L*p.L*p.L, S=S1*k;
  return {k,n,a,S1,V,S,r1:S1/V,r:S/V}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(p.L)+' cm'],[tx('v.n'),fmt(r.n)+' ('+r.k+' × '+r.k+' × '+r.k+')'],[tx('v.a'),fmt(r.a)+' cm'],
  [tx('v.S'),fmt(r.S)+' cm²'],[tx('v.V'),fmt(r.V)+' cm³'],[tx('v.r'),fmt(r.r)+' : 1'],[tx('v.r1'),fmt(r.r1)+' : 1']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], L=fmt(p.L), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={L,S1:fmt(r.S1),V:fmt(r.V),r1:fmt(r.r1),k:r.k,n:fmt(r.n),a:fmt(r.a),S:fmt(r.S),r:fmt(r.r),h:fmt(p.L/2),r2:fmt(2*r.r1)};
  out.push(S('i.'+ex.id,v));
  out.push(S('idea'));
  out.push(S('whole',v));
  out.push(S(r.k>1?'cut':'nocut',v));
  out.push(S('e.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{L:fmt(p.L),S:fmt(r.S1),V:fmt(r.V),r:fmt(r.r1)}),
  r.k>1?tx('t2',{n:fmt(r.n),a:fmt(r.a),S:fmt(r.S),r:fmt(r.r),k:r.k}):tx('t2w',{r:fmt(r.r1),r2:fmt(r.r1*2)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, col=COL[id]||COL.potato, fin=t>=999, ph=fin?1:clamp(((t%7)-1)/2.5,0,1);
  sky(c,W,H); c.fillStyle=col[3]; c.globalAlpha=0.55; c.fillRect(0,430,W,110); c.globalAlpha=1;
  // the cube, drawn in isometric view; it splits into k³ pieces (size on screen grows with L on a log scale)
  const k=r.k, S=clamp(60+42*Math.log10(p.L*2),60,165), s=S/k, g=ph*Math.min(clamp(s*0.35,4,18),S*0.3/Math.max(1,k-1)), T=S+(k-1)*g, cx=290, cy=318;
  const P=(x,y,z)=>[cx+(x-y)*0.866,cy+(x+y)*0.5-z];
  const face=(pts,fill)=>{ c.fillStyle=fill; c.beginPath(); pts.forEach((q,i)=>{ const v=P(q[0],q[1],q[2]); i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]); }); c.closePath(); c.fill(); c.stroke(); };
  if(id==='elephant'){ const fl=fin?0:Math.sin(t*3)*0.25; c.fillStyle='#8d8d8d'; [-1,1].forEach(d=>{ c.save(); c.translate(cx+d*T*0.8,cy-T*0.35); c.rotate(d*fl); c.beginPath(); c.ellipse(d*T*0.28,T*0.1,T*0.32,T*0.45,0,0,7); c.fill(); c.restore(); }); }
  c.font='44px '+CF; c.textAlign='left'; c.textBaseline='alphabetic'; c.fillText({elephant:'🐘',baby:'👶',alveoli:'🫁',potato:'🥔'}[id]||'',24,72);
  c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1;
  for(let sum=0;sum<=3*(k-1);sum++) for(let i=0;i<k;i++) for(let j=0;j<k;j++){ const l=sum-i-j; if(l<0||l>=k) continue;
    const x0=i*(s+g)-T/2, y0=j*(s+g)-T/2, z0=l*(s+g)-T/2+20;
    face([[x0,y0,z0+s],[x0+s,y0,z0+s],[x0+s,y0+s,z0+s],[x0,y0+s,z0+s]],col[1]);
    face([[x0+s,y0,z0],[x0+s,y0+s,z0],[x0+s,y0+s,z0+s],[x0+s,y0,z0+s]],col[0]);
    face([[x0,y0+s,z0],[x0+s,y0+s,z0],[x0+s,y0+s,z0+s],[x0,y0+s,z0+s]],col[2]); }
  // exchange through the surface: heat out (elephant, baby), gases (alveoli), heat in (potato); more dots for a bigger SA : V
  const nd=clamp(Math.round(4+8*Math.log10(1+r.r*10)),4,30), R0=T*0.75+10, inn=id==='potato';
  for(let i=0;i<nd;i++){ const a=i*2.39996, f=((t*0.35+i*0.137)%1), d=R0+(inn?1-f:f)*110, x=cx+Math.cos(a)*d, y=cy-10+Math.sin(a)*d*0.8;
    if(x<20||x>570||y<90||y>520) continue; c.globalAlpha=0.85*(1-Math.abs(f-0.5)); c.fillStyle=id==='alveoli'?(i%2?'#42a5f5':'#ef5350'):inn?'#ff7043':'#ffb300';
    c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } c.globalAlpha=1;
  label(c,tx('c.ex.'+id),290,36,THEME.ink,18);
  label(c,tx('c.out.'+id),290,70,THEME.fric,14);
  label(c,k>1?tx('c.pieces',{n:fmt(r.n),a:fmt(r.a)}):tx('c.one',{a:fmt(r.a)}),290,505,THEME.ink,15);
  readout(c,['SA : V = 6 ÷ a',tx('c.sa',{S:fmt(r.S)}),tx('c.v',{V:fmt(r.V)}),tx('c.r',{r:fmt(r.r)})],600,14);
  // bars: SA : V of the whole cube vs the pieces
  const bx=600, by=200, bw=340, bh=320, base=by+bh-50, top=by+56, mx=Math.max(r.r,r.r1*(k>1?1:2)), hh=v=>(base-top)*v/mx;
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.title'),bx+bw/2,by+24,bw-20);
  const bar=(x,v,cl,lab,grow)=>{ const h=Math.max(3,hh(v)*grow); c.fillStyle=cl; rr(c,x,base-h,90,h,6); c.fill();
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(v)+' : 1',x+45,Math.max(base-h-10,top-8),150);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(lab,x+45,base+22,150); };
  bar(bx+45,r.r1,THEME.vel,tx('c.whole'),1);
  if(k>1) bar(bx+205,r.r,THEME.good,tx('c.cut',{n:fmt(r.n)}),0.2+0.8*ph); else bar(bx+205,r.r1*2,THEME.gold,tx('c.half'),0.5+0.5*ph);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(bx+25,base); c.lineTo(bx+bw-25,base); c.stroke();
},
problems(p,r,ex){
  const cur=r.k>1?{from:true,q:tx('q1',{L:fmt(p.L),n:fmt(r.n),k:r.k}),steps:[tx('s1a',{L:fmt(p.L),k:r.k,a:fmt(r.a)}),`SA = 6 × ${fmt(r.a)}² × ${fmt(r.n)} = ${fmt(r.S)} cm²`,`V = ${fmt(p.L)}³ = ${fmt(r.V)} cm³`,`SA : V = ${fmt(r.S)} ÷ ${fmt(r.V)} = ${fmt(r.r)}`],ans:tx('a1',{r:fmt(r.r)})}
    :{from:true,q:tx('q1w',{L:fmt(p.L)}),steps:[`SA = 6 × ${fmt(p.L)}² = ${fmt(r.S1)} cm²`,`V = ${fmt(p.L)}³ = ${fmt(r.V)} cm³`,`SA : V = ${fmt(r.S1)} ÷ ${fmt(r.V)} = ${fmt(r.r1)}`],ans:tx('a1',{r:fmt(r.r1)})};
  const s2=pick([1,2,3,4,5,6,10]), S2=6*s2*s2, V2=s2*s2*s2;
  const q2={q:tx('q2',{s:s2}),steps:[`SA = 6 × ${s2}² = ${S2} cm²`,`V = ${s2}³ = ${V2} cm³`,`SA : V = ${S2} ÷ ${V2} = ${fmt(S2/V2)}`],ans:tx('a1',{r:fmt(S2/V2)})};
  const L3=pick([4,6,8,12]), k3=pick([2,4]), a3=L3/k3, n3=k3*k3*k3;
  const q3={q:tx('q3',{L:L3,a:fmt(a3)}),steps:[tx('s3a',{L:L3,a:fmt(a3),n:n3}),tx('s3b',{L:L3,S1:6*L3*L3,S2:fmt(6*a3*a3*n3)})],ans:tx('a3',{n:n3,x:k3})};
  const m4=pick([2,3,4]), f4=pick([3,4,5]), c4=m4*f4;
  const q4={q:tx('q4',{m:m4,c:c4}),steps:[tx('s4a',{m:m4,r:fmt(6/m4)}),tx('s4b',{c:c4,r:fmt(6/c4)})],ans:tx('a4',{x:f4})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,22);
  let gotL=false;
  nums.forEach(n=>{ if(n.kind==='length'){ setP('L',n.v*n.f*100); n.kind='used'; gotL=true; } });
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if((K.cmw||[]).some(w=>a.startsWith(w))){ setP('L',n.v); n.kind='used'; gotL=true; return; }
    if((K.mmw||[]).some(w=>a.startsWith(w))){ setP('L',n.v/10); n.kind='used'; gotL=true; return; }
    if(x.has(a,K.piecew)){ const k=Math.round(Math.cbrt(n.v)); setP('k',k,tx('und.k',{n:fmt(n.v),k})); n.kind='used'; } });
  const rest=nums.filter(n=>!n.kind); if(rest.length&&!gotL){ setP('L',rest[0].v); rest[0].kind='used'; } },
tests:[
  ["en","elephant ears and the surface area to volume ratio of a 300 cm cube","elephant",{"L":300,"k":1}],
  ["en","surface area to volume ratio: a newborn baby as a 25 cm cube","baby",{"L":25,"k":1}],
  ["en","SA:V of lung alveoli: a 10 cm block split into 216 tiny sacs","alveoli",{"L":10,"k":6}],
  ["en","a 6 cm potato cube cut into 27 pieces cooks faster: surface area to volume","potato",{"L":6,"k":3}],
  ["es","papa de 6 cm cortada en 27 trozos: relación superficie volumen","potato",{"L":6,"k":3}],
  ["es","orejas del elefante: relación superficie volumen de un cubo de 300 cm","elephant",{"L":300}],
  ["hi","हाथी के कान: 300 सेमी घन का पृष्ठीय क्षेत्रफल और आयतन का अनुपात","elephant",{"L":300}],
  ["hi","नवजात शिशु 25 सेमी घन जैसा: पृष्ठीय क्षेत्रफल और आयतन का अनुपात","baby",{"L":25}],
  ["te","బంగాళదుంప 6 సెం.మీ ఘనం 27 ముక్కలు: ఉపరితల వైశాల్యం ఘనపరిమాణం నిష్పత్తి","potato",{"L":6,"k":3}],
  ["ta","பச்சிளம் குழந்தை 25 செ.மீ கனசதுரம்: புறப்பரப்பு கன அளவு விகிதம்","baby",{"L":25}],
  ["kn","ವಾಯುಕೋಶಗಳು: 10 ಸೆಂ.ಮೀ ಘನ 216 ತುಂಡು, ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಘನಫಲ ಅನುಪಾತ","alveoli",{"L":10,"k":6}]
],
i18n:{
 en:{
  "sw.i.elephant":"Think of an elephant's body as one big cube, {L} cm (centimetres) on each side.","sw.i.baby":"Think of a baby's body as a small cube, {L} cm (centimetres) on each side.","sw.i.alveoli":"Think of a piece of lung as a cube {L} cm (centimetres) on each side, split into tiny air sacs.","sw.i.potato":"A cook has a potato cube {L} cm (centimetres) on each side and cuts it up to boil.","sw.idea":"<b>Surface area</b> is the outside skin of a thing (in cm²: squares 1 cm wide). <b>Volume</b> is the space inside (in cm³: cubes 1 cm wide). Heat, food and gases go in and out only through the surface.","sw.whole":"Whole cube: surface 6 × {L} × {L} = {S1} cm², volume {L} × {L} × {L} = {V} cm³. So SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (that much surface for each cm³ inside).","sw.cut":"Cut it into {k} × {k} × {k} = {n} pieces of side {a} cm. The volume stays the same, but the surface grows to {S} cm²: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, {k} times more.","sw.nocut":"It is not cut. A smaller cube has more surface for its size: half the side would give 6 ÷ {h} = {r2} : 1, twice as much.","sw.e.elephant":"A big body has little surface for its size, so it keeps heat in. Big thin ears add surface; flapping them cools the elephant.","sw.e.baby":"A small body has a lot of surface for its size, so a baby loses heat fast. That is why babies are wrapped up warm.","sw.e.alveoli":"Millions of tiny sacs give the lungs a huge surface, so oxygen gets into the blood quickly.","sw.e.potato":"Small pieces have more surface for heat to get in, and the heat reaches the middle sooner, so they cook faster.","sw.try":"Try it: raise the \"pieces along each edge\" slider and watch the \"SA : V\" label grow while the volume stays the same.",
  "name":"Surface Area to Volume Ratio",
  "fsub":"for a cube of side a: surface 6a² ÷ volume a³ = 6 ÷ a (per cm)",
  "idea":"Small things have much more surface for every bit of volume. Cutting a cube into smaller cubes keeps the volume but adds surface, so heat, food and gases pass in and out faster.",
  "p.L":"side of the whole cube L","p.k":"pieces along each edge k",
  "ex.elephant":"🐘 Elephant ears","ex.baby":"👶 A baby keeps warm","ex.alveoli":"🫁 Lung alveoli","ex.potato":"🥔 Cutting potatoes to cook",
  "v.n":"number of pieces","v.a":"side of each piece a","v.S":"total surface area","v.V":"total volume","v.r":"SA : V now","v.r1":"SA : V of the whole cube",
  "c.ex.elephant":"Elephant: big body","c.ex.baby":"Baby: small body","c.ex.alveoli":"Lungs: many tiny sacs","c.ex.potato":"Potato pieces",
  "c.out.elephant":"heat out","c.out.baby":"heat out","c.out.alveoli":"O₂ in · CO₂ out","c.out.potato":"heat in",
  "c.one":"whole cube, side {a} cm","c.half":"side ÷ 2","c.pieces":"{n} pieces, side {a} cm","c.sa":"surface = {S} cm²","c.v":"volume = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (per cm)","c.whole":"whole cube","c.cut":"{n} pieces",
  "t1":"One cube of side {L} cm: surface {S} cm², volume {V} cm³, so SA : V = {r} : 1.",
  "t2":"Cut into {n} pieces of side {a} cm: the volume is the same, but the surface is {S} cm² and SA : V = {r} : 1, {k} times more surface for every cm³.",
  "t2w":"The cube is not cut. Halve its side and SA : V doubles, from {r} : 1 to {r2} : 1.",
  "t3.elephant":"An elephant is huge, so its SA : V is small and it keeps heat in. Its big, thin ears add surface; flapping them cools the blood.",
  "t3.baby":"A baby is small, so its SA : V is bigger than an adult's and it loses heat faster. That is why newborns are wrapped up and kept warm.",
  "t3.alveoli":"The lungs end in hundreds of millions of tiny air sacs (alveoli). Many small sacs give a huge surface, roughly 50–75 m², for oxygen to enter the blood.",
  "t3.potato":"Cut potatoes cook faster: more surface lets heat in, and each piece is thinner, so heat reaches the centre sooner.",
  "t4":"Ask: why are cells so tiny? A cell 0.001 cm across has SA : V = 6000 : 1, so food and oxygen reach every part quickly.",
  "q1":"On the board: a cube of side {L} cm is cut into {n} equal cubes ({k} along each edge). What is the SA : V ratio of the pieces?",
  "q1w":"On the board: a cube of side {L} cm. What is its SA : V ratio?",
  "s1a":"side of each piece a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (per cm)",
  "q2":"A cube has sides of {s} cm. Find its surface area, its volume and its SA : V ratio.",
  "q3":"A potato cube of side {L} cm is cut into small cubes of side {a} cm. How many pieces are there, and how many times bigger is the total surface?",
  "s3a":"pieces = ({L} ÷ {a})³ = {n}",
  "s3b":"surface: 6 × {L}² = {S1} cm² becomes {S2} cm²",
  "a3":"{n} pieces; the surface is {x} times bigger",
  "q4":"A mouse is like a cube of side {m} cm and a cat like a cube of side {c} cm. Which has the bigger SA : V, and how many times bigger?",
  "s4a":"mouse: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"cat: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"the mouse, {x} times bigger (it loses heat faster)",
  "und.k":"{n} pieces → {k} along each edge"
 },
 es:{
  "sw.i.elephant":"Imagina el cuerpo de un elefante como un gran cubo de {L} cm (centímetros) de lado.","sw.i.baby":"Imagina el cuerpo de un bebé como un cubo pequeño de {L} cm (centímetros) de lado.","sw.i.alveoli":"Imagina un trozo de pulmón como un cubo de {L} cm (centímetros) de lado, dividido en diminutos sacos de aire.","sw.i.potato":"Un cocinero tiene un cubo de papa de {L} cm (centímetros) de lado y lo corta para hervirlo.","sw.idea":"La <b>superficie</b> es la piel exterior de una cosa (en cm²: cuadrados de 1 cm de lado). El <b>volumen</b> es el espacio de dentro (en cm³: cubos de 1 cm de lado). El calor, la comida y los gases solo entran y salen por la superficie.","sw.whole":"Cubo entero: superficie 6 × {L} × {L} = {S1} cm², volumen {L} × {L} × {L} = {V} cm³. Así que SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (esa superficie por cada cm³ de dentro).","sw.cut":"Córtalo en {k} × {k} × {k} = {n} trozos de {a} cm de lado. El volumen no cambia, pero la superficie crece hasta {S} cm²: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, {k} veces más.","sw.nocut":"No está cortado. Un cubo más pequeño tiene más superficie para su tamaño: con la mitad de lado daría 6 ÷ {h} = {r2} : 1, el doble.","sw.e.elephant":"Un cuerpo grande tiene poca superficie para su tamaño, así que guarda el calor. Las orejas grandes y finas añaden superficie; al agitarlas, el elefante se refresca.","sw.e.baby":"Un cuerpo pequeño tiene mucha superficie para su tamaño, así que un bebé pierde calor rápido. Por eso a los bebés se les abriga bien.","sw.e.alveoli":"Millones de sacos diminutos dan a los pulmones una superficie enorme, así que el oxígeno pasa rápido a la sangre.","sw.e.potato":"Los trozos pequeños tienen más superficie por donde entra el calor, y el calor llega antes al centro, así que se cocinan más rápido.","sw.try":"Pruébalo: sube el control \"trozos por arista\" y mira cómo crece la etiqueta \"SA : V\" mientras el volumen no cambia.",
  "name":"Relación superficie/volumen",
  "fsub":"para un cubo de lado a: superficie 6a² ÷ volumen a³ = 6 ÷ a (por cm)",
  "idea":"Las cosas pequeñas tienen mucha más superficie por cada trocito de volumen. Cortar un cubo en cubos más pequeños mantiene el volumen pero añade superficie, así que el calor, el alimento y los gases entran y salen más rápido.",
  "p.L":"lado del cubo entero L","p.k":"trozos por arista k",
  "ex.elephant":"🐘 Las orejas del elefante","ex.baby":"👶 Un bebé se abriga","ex.alveoli":"🫁 Alvéolos pulmonares","ex.potato":"🥔 Cortar papas para cocinarlas",
  "v.n":"número de trozos","v.a":"lado de cada trozo a","v.S":"superficie total","v.V":"volumen total","v.r":"SA : V ahora","v.r1":"SA : V del cubo entero",
  "c.ex.elephant":"Elefante: cuerpo grande","c.ex.baby":"Bebé: cuerpo pequeño","c.ex.alveoli":"Pulmones: muchos sacos","c.ex.potato":"Trozos de papa",
  "c.out.elephant":"sale calor","c.out.baby":"sale calor","c.out.alveoli":"entra O₂ · sale CO₂","c.out.potato":"entra calor",
  "c.one":"cubo entero, lado {a} cm","c.half":"lado ÷ 2","c.pieces":"{n} trozos, lado {a} cm","c.sa":"superficie = {S} cm²","c.v":"volumen = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (por cm)","c.whole":"cubo entero","c.cut":"{n} trozos",
  "t1":"Un cubo de lado {L} cm: superficie {S} cm², volumen {V} cm³, así que SA : V = {r} : 1.",
  "t2":"Cortado en {n} trozos de lado {a} cm: el volumen es el mismo, pero la superficie es {S} cm² y SA : V = {r} : 1, {k} veces más superficie por cada cm³.",
  "t2w":"El cubo no está cortado. Si su lado se reduce a la mitad, SA : V se duplica, de {r} : 1 a {r2} : 1.",
  "t3.elephant":"Un elefante es enorme, así que su SA : V es pequeña y conserva el calor. Sus orejas grandes y finas añaden superficie; al agitarlas enfría la sangre.",
  "t3.baby":"Un bebé es pequeño, así que su SA : V es mayor que la de un adulto y pierde calor más rápido. Por eso a los recién nacidos se les abriga.",
  "t3.alveoli":"Los pulmones terminan en cientos de millones de sacos de aire diminutos (alvéolos). Muchos sacos pequeños dan una superficie enorme, unos 50–75 m², para que el oxígeno pase a la sangre.",
  "t3.potato":"Las papas cortadas se cocinan antes: más superficie deja entrar el calor y cada trozo es más delgado, así que el calor llega antes al centro.",
  "t4":"Pregunta: ¿por qué las células son tan pequeñas? Una célula de 0,001 cm tiene SA : V = 6000 : 1, así que el alimento y el oxígeno llegan rápido a todas partes.",
  "q1":"En la pizarra: un cubo de lado {L} cm se corta en {n} cubos iguales ({k} por arista). ¿Cuál es la relación SA : V de los trozos?",
  "q1w":"En la pizarra: un cubo de lado {L} cm. ¿Cuál es su relación SA : V?",
  "s1a":"lado de cada trozo a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (por cm)",
  "q2":"Un cubo tiene lados de {s} cm. Halla su superficie, su volumen y su relación SA : V.",
  "q3":"Un cubo de papa de lado {L} cm se corta en cubitos de lado {a} cm. ¿Cuántos trozos hay y cuántas veces mayor es la superficie total?",
  "s3a":"trozos = ({L} ÷ {a})³ = {n}",
  "s3b":"superficie: 6 × {L}² = {S1} cm² pasa a {S2} cm²",
  "a3":"{n} trozos; la superficie es {x} veces mayor",
  "q4":"Un ratón es como un cubo de {m} cm de lado y un gato como un cubo de {c} cm. ¿Cuál tiene mayor SA : V, y cuántas veces mayor?",
  "s4a":"ratón: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"gato: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"el ratón, {x} veces mayor (pierde calor más rápido)",
  "und.k":"{n} trozos → {k} por arista"
 },
 hi:{
  "sw.i.elephant":"हाथी के शरीर को एक बड़ा घन मानिए, जिसकी हर भुजा {L} cm (सेंटीमीटर) है।","sw.i.baby":"शिशु के शरीर को एक छोटा घन मानिए, जिसकी हर भुजा {L} cm (सेंटीमीटर) है।","sw.i.alveoli":"फेफड़े के एक टुकड़े को एक घन मानिए, जिसकी हर भुजा {L} cm (सेंटीमीटर) है और जो नन्ही वायु थैलियों में बँटा है।","sw.i.potato":"एक रसोइए के पास आलू का एक घन है, जिसकी हर भुजा {L} cm (सेंटीमीटर) है; वह उबालने के लिए उसे काटता है।","sw.idea":"<b>पृष्ठीय क्षेत्रफल</b> किसी चीज़ की बाहरी त्वचा है (cm² में: 1 cm चौड़े वर्ग)। <b>आयतन</b> अंदर की जगह है (cm³ में: 1 cm चौड़े घन)। ऊष्मा, भोजन और गैसें केवल सतह से ही अंदर-बाहर जाती हैं।","sw.whole":"पूरा घन: पृष्ठ 6 × {L} × {L} = {S1} cm², आयतन {L} × {L} × {L} = {V} cm³। इसलिए SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (अंदर के हर cm³ के लिए इतना पृष्ठ)।","sw.cut":"इसे {k} × {k} × {k} = {n} टुकड़ों में काटिए, हर टुकड़े की भुजा {a} cm। आयतन वही रहता है, पर पृष्ठ बढ़कर {S} cm² हो जाता है: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, यानी {k} गुना।","sw.nocut":"इसे काटा नहीं गया है। छोटे घन के पास अपने आकार के हिसाब से ज़्यादा पृष्ठ होता है: आधी भुजा पर 6 ÷ {h} = {r2} : 1, यानी दोगुना।","sw.e.elephant":"बड़े शरीर के पास अपने आकार के हिसाब से कम पृष्ठ होता है, इसलिए वह ऊष्मा अंदर रखता है। बड़े पतले कान पृष्ठ बढ़ाते हैं; उन्हें फड़फड़ाने से हाथी ठंडा होता है।","sw.e.baby":"छोटे शरीर के पास अपने आकार के हिसाब से बहुत पृष्ठ होता है, इसलिए शिशु जल्दी ऊष्मा खोता है। इसीलिए शिशुओं को गर्म कपड़ों में लपेटा जाता है।","sw.e.alveoli":"लाखों नन्ही थैलियाँ फेफड़ों को बहुत बड़ा पृष्ठ देती हैं, इसलिए ऑक्सीजन जल्दी रक्त में पहुँचती है।","sw.e.potato":"छोटे टुकड़ों के पास ऊष्मा अंदर जाने के लिए ज़्यादा पृष्ठ होता है, और ऊष्मा बीच तक जल्दी पहुँचती है, इसलिए वे जल्दी पकते हैं।","sw.try":"करके देखिए: \"हर किनारे पर टुकड़े\" स्लाइडर बढ़ाइए और \"SA : V\" लेबल को बढ़ते देखिए, जबकि आयतन वही रहता है।",
  "name":"पृष्ठीय क्षेत्रफल और आयतन का अनुपात",
  "fsub":"भुजा a वाले घन के लिए: पृष्ठ 6a² ÷ आयतन a³ = 6 ÷ a (प्रति cm)",
  "idea":"छोटी चीज़ों में आयतन के हर हिस्से के लिए कहीं अधिक पृष्ठ होता है। घन को छोटे घनों में काटने से आयतन वही रहता है पर पृष्ठ बढ़ जाता है, इसलिए ऊष्मा, भोजन और गैसें तेज़ी से अंदर-बाहर जाती हैं।",
  "p.L":"पूरे घन की भुजा L","p.k":"हर किनारे पर टुकड़े k",
  "ex.elephant":"🐘 हाथी के कान","ex.baby":"👶 शिशु को गर्म रखना","ex.alveoli":"🫁 फेफड़ों की कूपिकाएँ","ex.potato":"🥔 आलू काटकर पकाना",
  "v.n":"टुकड़ों की संख्या","v.a":"हर टुकड़े की भुजा a","v.S":"कुल पृष्ठीय क्षेत्रफल","v.V":"कुल आयतन","v.r":"अभी SA : V","v.r1":"पूरे घन का SA : V",
  "c.ex.elephant":"हाथी: बड़ा शरीर","c.ex.baby":"शिशु: छोटा शरीर","c.ex.alveoli":"फेफड़े: अनेक छोटी थैलियाँ","c.ex.potato":"आलू के टुकड़े",
  "c.out.elephant":"ऊष्मा बाहर","c.out.baby":"ऊष्मा बाहर","c.out.alveoli":"O₂ अंदर · CO₂ बाहर","c.out.potato":"ऊष्मा अंदर",
  "c.one":"पूरा घन, भुजा {a} cm","c.half":"भुजा ÷ 2","c.pieces":"{n} टुकड़े, भुजा {a} cm","c.sa":"पृष्ठ = {S} cm²","c.v":"आयतन = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (प्रति cm)","c.whole":"पूरा घन","c.cut":"{n} टुकड़े",
  "t1":"भुजा {L} cm का एक घन: पृष्ठ {S} cm², आयतन {V} cm³, इसलिए SA : V = {r} : 1।",
  "t2":"भुजा {a} cm के {n} टुकड़ों में काटा: आयतन वही है, पर पृष्ठ {S} cm² और SA : V = {r} : 1 है, यानी हर cm³ के लिए {k} गुना अधिक पृष्ठ।",
  "t2w":"घन कटा नहीं है। भुजा आधी करें तो SA : V दोगुना हो जाता है, {r} : 1 से {r2} : 1।",
  "t3.elephant":"हाथी बहुत बड़ा है, इसलिए उसका SA : V कम है और वह ऊष्मा रोके रखता है। उसके बड़े, पतले कान पृष्ठ बढ़ाते हैं; उन्हें हिलाने से रक्त ठंडा होता है।",
  "t3.baby":"शिशु छोटा होता है, इसलिए उसका SA : V वयस्क से अधिक है और वह तेज़ी से ऊष्मा खोता है। इसीलिए नवजात को लपेटकर गर्म रखा जाता है।",
  "t3.alveoli":"फेफड़े करोड़ों छोटी वायु-थैलियों (कूपिकाओं) में खत्म होते हैं। अनेक छोटी थैलियाँ लगभग 50–75 m² का विशाल पृष्ठ देती हैं, जिससे ऑक्सीजन रक्त में जाती है।",
  "t3.potato":"कटे आलू जल्दी पकते हैं: अधिक पृष्ठ से ऊष्मा अंदर आती है, और हर टुकड़ा पतला है, इसलिए ऊष्मा बीच तक जल्दी पहुँचती है।",
  "t4":"पूछिए: कोशिकाएँ इतनी छोटी क्यों होती हैं? 0.001 cm की कोशिका का SA : V = 6000 : 1 है, इसलिए भोजन और ऑक्सीजन हर भाग तक जल्दी पहुँचते हैं।",
  "q1":"बोर्ड पर: भुजा {L} cm का घन {n} बराबर घनों में काटा गया (हर किनारे पर {k})। टुकड़ों का SA : V अनुपात क्या है?",
  "q1w":"बोर्ड पर: भुजा {L} cm का एक घन। इसका SA : V अनुपात क्या है?",
  "s1a":"हर टुकड़े की भुजा a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (प्रति cm)",
  "q2":"एक घन की भुजा {s} cm है। इसका पृष्ठीय क्षेत्रफल, आयतन और SA : V अनुपात ज्ञात कीजिए।",
  "q3":"भुजा {L} cm के आलू के घन को भुजा {a} cm के छोटे घनों में काटा गया। कितने टुकड़े बने, और कुल पृष्ठ कितने गुना बढ़ा?",
  "s3a":"टुकड़े = ({L} ÷ {a})³ = {n}",
  "s3b":"पृष्ठ: 6 × {L}² = {S1} cm² से {S2} cm² हो गया",
  "a3":"{n} टुकड़े; पृष्ठ {x} गुना बढ़ा",
  "q4":"एक चूहा भुजा {m} cm के घन जैसा है और एक बिल्ली भुजा {c} cm के घन जैसी। किसका SA : V अधिक है, और कितने गुना?",
  "s4a":"चूहा: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"बिल्ली: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"चूहे का, {x} गुना अधिक (वह तेज़ी से ऊष्मा खोता है)",
  "und.k":"{n} टुकड़े → हर किनारे पर {k}"
 },
 te:{
  "sw.i.elephant":"ఏనుగు శరీరాన్ని ప్రతి భుజం {L} cm (సెంటీమీటర్లు) ఉన్న ఒక పెద్ద ఘనంగా ఊహించండి.","sw.i.baby":"శిశువు శరీరాన్ని ప్రతి భుజం {L} cm (సెంటీమీటర్లు) ఉన్న ఒక చిన్న ఘనంగా ఊహించండి.","sw.i.alveoli":"ఊపిరితిత్తి ముక్కను ప్రతి భుజం {L} cm (సెంటీమీటర్లు) ఉన్న ఘనంగా ఊహించండి; అది చిన్న గాలి సంచులుగా విడిపోయి ఉంది.","sw.i.potato":"ఒక వంటవాడి దగ్గర ప్రతి భుజం {L} cm (సెంటీమీటర్లు) ఉన్న బంగాళదుంప ఘనం ఉంది; ఉడకబెట్టడానికి దాన్ని ముక్కలు చేస్తాడు.","sw.idea":"<b>ఉపరితల వైశాల్యం</b> అంటే ఒక వస్తువు బయటి చర్మం (cm² లో: 1 cm వెడల్పు చతురస్రాలు). <b>ఘనపరిమాణం</b> అంటే లోపలి స్థలం (cm³ లో: 1 cm వెడల్పు ఘనాలు). వేడి, ఆహారం, వాయువులు ఉపరితలం ద్వారానే లోపలికి, బయటకు వెళ్తాయి.","sw.whole":"మొత్తం ఘనం: ఉపరితలం 6 × {L} × {L} = {S1} cm², ఘనపరిమాణం {L} × {L} × {L} = {V} cm³. కాబట్టి SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (లోపలి ప్రతి cm³ కి అంత ఉపరితలం).","sw.cut":"దీన్ని {k} × {k} × {k} = {n} ముక్కలుగా కోయండి; ఒక్కో ముక్క భుజం {a} cm. ఘనపరిమాణం మారదు, కానీ ఉపరితలం {S} cm² కి పెరుగుతుంది: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, అంటే {k} రెట్లు ఎక్కువ.","sw.nocut":"దీన్ని కోయలేదు. చిన్న ఘనానికి దాని పరిమాణంతో పోలిస్తే ఎక్కువ ఉపరితలం ఉంటుంది: సగం భుజంతో 6 ÷ {h} = {r2} : 1, అంటే రెట్టింపు.","sw.e.elephant":"పెద్ద శరీరానికి దాని పరిమాణంతో పోలిస్తే ఉపరితలం తక్కువ, కాబట్టి అది వేడిని లోపలే ఉంచుకుంటుంది. పెద్ద పలుచని చెవులు ఉపరితలాన్ని పెంచుతాయి; వాటిని ఆడించడం ఏనుగును చల్లబరుస్తుంది.","sw.e.baby":"చిన్న శరీరానికి దాని పరిమాణంతో పోలిస్తే ఉపరితలం ఎక్కువ, కాబట్టి శిశువు త్వరగా వేడిని కోల్పోతుంది. అందుకే శిశువులను వెచ్చగా చుట్టి ఉంచుతారు.","sw.e.alveoli":"లక్షలాది చిన్న సంచులు ఊపిరితిత్తులకు చాలా పెద్ద ఉపరితలాన్ని ఇస్తాయి, కాబట్టి ఆక్సిజన్ త్వరగా రక్తంలోకి చేరుతుంది.","sw.e.potato":"చిన్న ముక్కలకు వేడి లోపలికి వెళ్లడానికి ఎక్కువ ఉపరితలం ఉంటుంది, వేడి మధ్యకు త్వరగా చేరుతుంది, కాబట్టి అవి త్వరగా ఉడుకుతాయి.","sw.try":"ప్రయత్నించండి: \"ప్రతి అంచు వెంట ముక్కలు\" స్లైడర్‌ను పెంచి, ఘనపరిమాణం మారకుండానే \"SA : V\" గుర్తు పెరగడం చూడండి.",
  "name":"ఉపరితల వైశాల్యం : ఘనపరిమాణం నిష్పత్తి",
  "fsub":"భుజం a గల ఘనానికి: ఉపరితలం 6a² ÷ ఘనపరిమాణం a³ = 6 ÷ a (ప్రతి cm కి)",
  "idea":"చిన్న వస్తువులకు ప్రతి కొంచెం ఘనపరిమాణానికి చాలా ఎక్కువ ఉపరితలం ఉంటుంది. ఘనాన్ని చిన్న ఘనాలుగా కోస్తే ఘనపరిమాణం మారదు కానీ ఉపరితలం పెరుగుతుంది, కాబట్టి ఉష్ణం, ఆహారం, వాయువులు వేగంగా లోపలికి బయటికి వెళ్తాయి.",
  "p.L":"మొత్తం ఘనం భుజం L","p.k":"ప్రతి అంచు వెంట ముక్కలు k",
  "ex.elephant":"🐘 ఏనుగు చెవులు","ex.baby":"👶 శిశువును వెచ్చగా ఉంచడం","ex.alveoli":"🫁 ఊపిరితిత్తుల వాయుకోశాలు","ex.potato":"🥔 బంగాళదుంపలు కోసి వండడం",
  "v.n":"ముక్కల సంఖ్య","v.a":"ఒక్కో ముక్క భుజం a","v.S":"మొత్తం ఉపరితల వైశాల్యం","v.V":"మొత్తం ఘనపరిమాణం","v.r":"ఇప్పటి SA : V","v.r1":"మొత్తం ఘనం SA : V",
  "c.ex.elephant":"ఏనుగు: పెద్ద శరీరం","c.ex.baby":"శిశువు: చిన్న శరీరం","c.ex.alveoli":"ఊపిరితిత్తులు: చిన్న సంచులు","c.ex.potato":"బంగాళదుంప ముక్కలు",
  "c.out.elephant":"ఉష్ణం బయటికి","c.out.baby":"ఉష్ణం బయటికి","c.out.alveoli":"O₂ లోపలికి · CO₂ బయటికి","c.out.potato":"ఉష్ణం లోపలికి",
  "c.one":"మొత్తం ఘనం, భుజం {a} cm","c.half":"భుజం ÷ 2","c.pieces":"{n} ముక్కలు, భుజం {a} cm","c.sa":"ఉపరితలం = {S} cm²","c.v":"ఘనపరిమాణం = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (ప్రతి cm కి)","c.whole":"మొత్తం ఘనం","c.cut":"{n} ముక్కలు",
  "t1":"భుజం {L} cm గల ఒక ఘనం: ఉపరితలం {S} cm², ఘనపరిమాణం {V} cm³, కాబట్టి SA : V = {r} : 1.",
  "t2":"భుజం {a} cm గల {n} ముక్కలుగా కోస్తే: ఘనపరిమాణం అదే, కానీ ఉపరితలం {S} cm², SA : V = {r} : 1, అంటే ప్రతి cm³ కి {k} రెట్లు ఎక్కువ ఉపరితలం.",
  "t2w":"ఘనాన్ని కోయలేదు. భుజాన్ని సగం చేస్తే SA : V రెట్టింపవుతుంది, {r} : 1 నుండి {r2} : 1 కి.",
  "t3.elephant":"ఏనుగు చాలా పెద్దది, కాబట్టి దాని SA : V తక్కువ, అది ఉష్ణాన్ని నిలుపుకుంటుంది. పెద్ద, పలుచని చెవులు ఉపరితలాన్ని పెంచుతాయి; వాటిని ఊపితే రక్తం చల్లబడుతుంది.",
  "t3.baby":"శిశువు చిన్నది, కాబట్టి దాని SA : V పెద్దవారి కంటే ఎక్కువ, అది వేగంగా ఉష్ణం కోల్పోతుంది. అందుకే నవజాత శిశువులను చుట్టి వెచ్చగా ఉంచుతారు.",
  "t3.alveoli":"ఊపిరితిత్తులు కోట్లాది చిన్న గాలి సంచులతో (వాయుకోశాలు) ముగుస్తాయి. చాలా చిన్న సంచులు సుమారు 50–75 m² ఉపరితలాన్ని ఇస్తాయి, దాని ద్వారా ఆక్సిజన్ రక్తంలోకి వెళ్తుంది.",
  "t3.potato":"కోసిన బంగాళదుంపలు త్వరగా ఉడుకుతాయి: ఎక్కువ ఉపరితలం ఉష్ణాన్ని లోపలికి పంపుతుంది, ప్రతి ముక్క పలుచగా ఉంటుంది కాబట్టి ఉష్ణం త్వరగా మధ్యకు చేరుతుంది.",
  "t4":"అడగండి: కణాలు ఎందుకు ఇంత చిన్నవి? 0.001 cm కణానికి SA : V = 6000 : 1, కాబట్టి ఆహారం, ఆక్సిజన్ ప్రతి భాగానికి త్వరగా చేరతాయి.",
  "q1":"బోర్డుపై: భుజం {L} cm గల ఘనాన్ని {n} సమాన ఘనాలుగా కోశారు (ప్రతి అంచు వెంట {k}). ముక్కల SA : V నిష్పత్తి ఎంత?",
  "q1w":"బోర్డుపై: భుజం {L} cm గల ఒక ఘనం. దాని SA : V నిష్పత్తి ఎంత?",
  "s1a":"ఒక్కో ముక్క భుజం a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (ప్రతి cm కి)",
  "q2":"ఒక ఘనం భుజం {s} cm. దాని ఉపరితల వైశాల్యం, ఘనపరిమాణం, SA : V నిష్పత్తి కనుగొనండి.",
  "q3":"భుజం {L} cm గల బంగాళదుంప ఘనాన్ని భుజం {a} cm గల చిన్న ఘనాలుగా కోశారు. ఎన్ని ముక్కలు, మొత్తం ఉపరితలం ఎన్ని రెట్లు పెరిగింది?",
  "s3a":"ముక్కలు = ({L} ÷ {a})³ = {n}",
  "s3b":"ఉపరితలం: 6 × {L}² = {S1} cm² నుండి {S2} cm² అయింది",
  "a3":"{n} ముక్కలు; ఉపరితలం {x} రెట్లు పెరిగింది",
  "q4":"ఒక ఎలుక భుజం {m} cm ఘనం లాంటిది, ఒక పిల్లి భుజం {c} cm ఘనం లాంటిది. దేని SA : V ఎక్కువ, ఎన్ని రెట్లు?",
  "s4a":"ఎలుక: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"పిల్లి: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"ఎలుకది, {x} రెట్లు ఎక్కువ (అది వేగంగా ఉష్ణం కోల్పోతుంది)",
  "und.k":"{n} ముక్కలు → ప్రతి అంచు వెంట {k}"
 },
 ta:{
  "sw.i.elephant":"யானையின் உடலை ஒவ்வொரு பக்கமும் {L} cm (சென்டிமீட்டர்) கொண்ட ஒரு பெரிய கனசதுரமாக நினைத்துக்கொள்ளுங்கள்.","sw.i.baby":"குழந்தையின் உடலை ஒவ்வொரு பக்கமும் {L} cm (சென்டிமீட்டர்) கொண்ட ஒரு சிறிய கனசதுரமாக நினைத்துக்கொள்ளுங்கள்.","sw.i.alveoli":"நுரையீரலின் ஒரு துண்டை ஒவ்வொரு பக்கமும் {L} cm (சென்டிமீட்டர்) கொண்ட கனசதுரமாக நினைத்துக்கொள்ளுங்கள்; அது சிறிய காற்றுப் பைகளாகப் பிரிந்துள்ளது.","sw.i.potato":"ஒரு சமையல்காரரிடம் ஒவ்வொரு பக்கமும் {L} cm (சென்டிமீட்டர்) கொண்ட உருளைக்கிழங்குக் கனசதுரம் உள்ளது; வேகவைக்க அதை வெட்டுகிறார்.","sw.idea":"<b>புறப்பரப்பு</b> என்பது ஒரு பொருளின் வெளித் தோல் (cm² இல்: 1 cm அகலச் சதுரங்கள்). <b>கன அளவு</b> என்பது உள்ளே உள்ள இடம் (cm³ இல்: 1 cm அகலக் கனசதுரங்கள்). வெப்பம், உணவு, வாயுக்கள் புறப்பரப்பின் வழியாக மட்டுமே உள்ளே வந்து வெளியே செல்கின்றன.","sw.whole":"முழுக் கனசதுரம்: புறப்பரப்பு 6 × {L} × {L} = {S1} cm², கன அளவு {L} × {L} × {L} = {V} cm³. எனவே SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (உள்ளே உள்ள ஒவ்வொரு cm³ க்கும் அவ்வளவு புறப்பரப்பு).","sw.cut":"இதை {k} × {k} × {k} = {n} துண்டுகளாக வெட்டுங்கள்; ஒவ்வொரு துண்டின் பக்கம் {a} cm. கன அளவு மாறாது, ஆனால் புறப்பரப்பு {S} cm² ஆக வளர்கிறது: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, அதாவது {k} மடங்கு அதிகம்.","sw.nocut":"இது வெட்டப்படவில்லை. சிறிய கனசதுரத்துக்குத் தன் அளவுக்கு ஏற்ப அதிகப் புறப்பரப்பு உண்டு: பாதிப் பக்கத்தில் 6 ÷ {h} = {r2} : 1, அதாவது இரு மடங்கு.","sw.e.elephant":"பெரிய உடலுக்குத் தன் அளவுக்கு ஏற்பக் குறைந்த புறப்பரப்பே உள்ளது, எனவே அது வெப்பத்தை உள்ளே வைத்திருக்கிறது. பெரிய மெல்லிய காதுகள் புறப்பரப்பைக் கூட்டுகின்றன; அவற்றை அசைப்பது யானையைக் குளிர்விக்கிறது.","sw.e.baby":"சிறிய உடலுக்குத் தன் அளவுக்கு ஏற்ப அதிகப் புறப்பரப்பு உள்ளது, எனவே குழந்தை விரைவாக வெப்பத்தை இழக்கிறது. அதனால்தான் குழந்தைகளைக் கதகதப்பாகப் போர்த்தி வைக்கிறார்கள்.","sw.e.alveoli":"கோடிக்கணக்கான சிறிய பைகள் நுரையீரல்களுக்கு மிகப் பெரிய புறப்பரப்பைத் தருகின்றன, எனவே ஆக்சிஜன் விரைவாக இரத்தத்தில் சேர்கிறது.","sw.e.potato":"சிறிய துண்டுகளுக்கு வெப்பம் உள்ளே செல்ல அதிகப் புறப்பரப்பு உள்ளது, வெப்பம் நடுப்பகுதியை விரைவில் அடைகிறது, எனவே அவை விரைவாக வேகின்றன.","sw.try":"முயன்று பாருங்கள்: \"ஒவ்வொரு விளிம்பிலும் துண்டுகள்\" நகர்த்தியை உயர்த்தி, கன அளவு மாறாமல் இருக்கும்போதே \"SA : V\" குறி வளர்வதைப் பாருங்கள்.",
  "name":"புறப்பரப்பு : கன அளவு விகிதம்",
  "fsub":"பக்கம் a உள்ள கனசதுரத்துக்கு: புறப்பரப்பு 6a² ÷ கன அளவு a³ = 6 ÷ a (ஒரு cm க்கு)",
  "idea":"சிறிய பொருள்களுக்கு ஒவ்வொரு சிறு கன அளவுக்கும் மிக அதிகப் புறப்பரப்பு உண்டு. கனசதுரத்தைச் சிறிய கனசதுரங்களாக வெட்டினால் கன அளவு மாறாது, ஆனால் புறப்பரப்பு கூடுகிறது; எனவே வெப்பம், உணவு, வாயுக்கள் வேகமாக உள்ளே வெளியே செல்கின்றன.",
  "p.L":"முழுக் கனசதுரத்தின் பக்கம் L","p.k":"ஒவ்வொரு விளிம்பிலும் துண்டுகள் k",
  "ex.elephant":"🐘 யானையின் காதுகள்","ex.baby":"👶 குழந்தையைக் கதகதப்பாக வைத்தல்","ex.alveoli":"🫁 நுரையீரல் காற்றுப் பைகள்","ex.potato":"🥔 உருளைக்கிழங்கை வெட்டிச் சமைத்தல்",
  "v.n":"துண்டுகளின் எண்ணிக்கை","v.a":"ஒவ்வொரு துண்டின் பக்கம் a","v.S":"மொத்தப் புறப்பரப்பு","v.V":"மொத்தக் கன அளவு","v.r":"இப்போதைய SA : V","v.r1":"முழுக் கனசதுரத்தின் SA : V",
  "c.ex.elephant":"யானை: பெரிய உடல்","c.ex.baby":"குழந்தை: சிறிய உடல்","c.ex.alveoli":"நுரையீரல்: பல சிறு பைகள்","c.ex.potato":"உருளைக்கிழங்குத் துண்டுகள்",
  "c.out.elephant":"வெப்பம் வெளியே","c.out.baby":"வெப்பம் வெளியே","c.out.alveoli":"O₂ உள்ளே · CO₂ வெளியே","c.out.potato":"வெப்பம் உள்ளே",
  "c.one":"முழுக் கனசதுரம், பக்கம் {a} cm","c.half":"பக்கம் ÷ 2","c.pieces":"{n} துண்டுகள், பக்கம் {a} cm","c.sa":"புறப்பரப்பு = {S} cm²","c.v":"கன அளவு = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (ஒரு cm க்கு)","c.whole":"முழுக் கனசதுரம்","c.cut":"{n} துண்டுகள்",
  "t1":"பக்கம் {L} cm உள்ள ஒரு கனசதுரம்: புறப்பரப்பு {S} cm², கன அளவு {V} cm³, எனவே SA : V = {r} : 1.",
  "t2":"பக்கம் {a} cm உள்ள {n} துண்டுகளாக வெட்டினால்: கன அளவு அதேதான், ஆனால் புறப்பரப்பு {S} cm², SA : V = {r} : 1, அதாவது ஒவ்வொரு cm³ க்கும் {k} மடங்கு அதிகப் புறப்பரப்பு.",
  "t2w":"கனசதுரம் வெட்டப்படவில்லை. பக்கத்தைப் பாதியாக்கினால் SA : V இரட்டிப்பாகும், {r} : 1 இலிருந்து {r2} : 1 ஆக.",
  "t3.elephant":"யானை மிகப் பெரியது, எனவே அதன் SA : V குறைவு, அது வெப்பத்தைத் தக்கவைக்கிறது. அதன் பெரிய, மெல்லிய காதுகள் புறப்பரப்பைக் கூட்டுகின்றன; அவற்றை அசைத்தால் இரத்தம் குளிர்கிறது.",
  "t3.baby":"குழந்தை சிறியது, எனவே அதன் SA : V பெரியவரை விட அதிகம், அது வேகமாக வெப்பத்தை இழக்கிறது. அதனால்தான் பச்சிளம் குழந்தைகளைப் போர்த்திக் கதகதப்பாக வைக்கிறார்கள்.",
  "t3.alveoli":"நுரையீரல் கோடிக்கணக்கான சிறு காற்றுப் பைகளில் (ஆல்வியோலைகள்) முடிகிறது. பல சிறு பைகள் சுமார் 50–75 m² புறப்பரப்பைத் தருகின்றன; அதன் வழியே ஆக்சிஜன் இரத்தத்தில் சேர்கிறது.",
  "t3.potato":"வெட்டிய உருளைக்கிழங்கு விரைவில் வேகிறது: அதிகப் புறப்பரப்பு வெப்பத்தை உள்ளே விடுகிறது, ஒவ்வொரு துண்டும் மெல்லியது, எனவே வெப்பம் விரைவில் நடுப்பகுதியை அடைகிறது.",
  "t4":"கேளுங்கள்: செல்கள் ஏன் இவ்வளவு சிறியவை? 0.001 cm செல்லின் SA : V = 6000 : 1, எனவே உணவும் ஆக்சிஜனும் ஒவ்வொரு பகுதியையும் விரைவில் அடைகின்றன.",
  "q1":"பலகையில்: பக்கம் {L} cm உள்ள கனசதுரம் {n} சம கனசதுரங்களாக வெட்டப்பட்டது (ஒவ்வொரு விளிம்பிலும் {k}). துண்டுகளின் SA : V விகிதம் என்ன?",
  "q1w":"பலகையில்: பக்கம் {L} cm உள்ள ஒரு கனசதுரம். அதன் SA : V விகிதம் என்ன?",
  "s1a":"ஒவ்வொரு துண்டின் பக்கம் a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (ஒரு cm க்கு)",
  "q2":"ஒரு கனசதுரத்தின் பக்கம் {s} cm. அதன் புறப்பரப்பு, கன அளவு, SA : V விகிதம் காண்க.",
  "q3":"பக்கம் {L} cm உள்ள உருளைக்கிழங்குக் கனசதுரம் பக்கம் {a} cm உள்ள சிறு கனசதுரங்களாக வெட்டப்பட்டது. எத்தனை துண்டுகள், மொத்தப் புறப்பரப்பு எத்தனை மடங்கு பெரியது?",
  "s3a":"துண்டுகள் = ({L} ÷ {a})³ = {n}",
  "s3b":"புறப்பரப்பு: 6 × {L}² = {S1} cm² இலிருந்து {S2} cm² ஆனது",
  "a3":"{n} துண்டுகள்; புறப்பரப்பு {x} மடங்கு பெரியது",
  "q4":"ஓர் எலி பக்கம் {m} cm கனசதுரம் போன்றது, ஒரு பூனை பக்கம் {c} cm கனசதுரம் போன்றது. எதன் SA : V அதிகம், எத்தனை மடங்கு?",
  "s4a":"எலி: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"பூனை: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"எலியின், {x} மடங்கு அதிகம் (அது வேகமாக வெப்பத்தை இழக்கிறது)",
  "und.k":"{n} துண்டுகள் → ஒவ்வொரு விளிம்பிலும் {k}"
 },
 kn:{
  "sw.i.elephant":"ಆನೆಯ ದೇಹವನ್ನು ಪ್ರತಿ ಬಾಹು {L} cm (ಸೆಂಟಿಮೀಟರ್) ಇರುವ ಒಂದು ದೊಡ್ಡ ಘನವೆಂದು ಊಹಿಸಿ.","sw.i.baby":"ಮಗುವಿನ ದೇಹವನ್ನು ಪ್ರತಿ ಬಾಹು {L} cm (ಸೆಂಟಿಮೀಟರ್) ಇರುವ ಒಂದು ಚಿಕ್ಕ ಘನವೆಂದು ಊಹಿಸಿ.","sw.i.alveoli":"ಶ್ವಾಸಕೋಶದ ಒಂದು ತುಂಡನ್ನು ಪ್ರತಿ ಬಾಹು {L} cm (ಸೆಂಟಿಮೀಟರ್) ಇರುವ ಘನವೆಂದು ಊಹಿಸಿ; ಅದು ಪುಟ್ಟ ಗಾಳಿ ಚೀಲಗಳಾಗಿ ವಿಭಜನೆಯಾಗಿದೆ.","sw.i.potato":"ಒಬ್ಬ ಅಡುಗೆಯವರ ಬಳಿ ಪ್ರತಿ ಬಾಹು {L} cm (ಸೆಂಟಿಮೀಟರ್) ಇರುವ ಆಲೂಗಡ್ಡೆಯ ಘನವಿದೆ; ಬೇಯಿಸಲು ಅವರು ಅದನ್ನು ಕತ್ತರಿಸುತ್ತಾರೆ.","sw.idea":"<b>ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ</b> ಎಂದರೆ ಒಂದು ವಸ್ತುವಿನ ಹೊರಗಿನ ಚರ್ಮ (cm² ನಲ್ಲಿ: 1 cm ಅಗಲದ ಚೌಕಗಳು). <b>ಘನಫಲ</b> ಎಂದರೆ ಒಳಗಿನ ಜಾಗ (cm³ ನಲ್ಲಿ: 1 cm ಅಗಲದ ಘನಗಳು). ಶಾಖ, ಆಹಾರ ಮತ್ತು ಅನಿಲಗಳು ಮೇಲ್ಮೈ ಮೂಲಕ ಮಾತ್ರ ಒಳಗೆ ಹೊರಗೆ ಹೋಗುತ್ತವೆ.","sw.whole":"ಇಡೀ ಘನ: ಮೇಲ್ಮೈ 6 × {L} × {L} = {S1} cm², ಘನಫಲ {L} × {L} × {L} = {V} cm³. ಆದ್ದರಿಂದ SA : V = {S1} ÷ {V} = <b>{r1} : 1</b> (ಒಳಗಿನ ಪ್ರತಿ cm³ ಗೆ ಅಷ್ಟು ಮೇಲ್ಮೈ).","sw.cut":"ಇದನ್ನು {k} × {k} × {k} = {n} ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿ; ಪ್ರತಿ ತುಂಡಿನ ಬಾಹು {a} cm. ಘನಫಲ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದರೆ ಮೇಲ್ಮೈ {S} cm² ಗೆ ಬೆಳೆಯುತ್ತದೆ: SA : V = 6 ÷ {a} = <b>{r} : 1</b>, ಅಂದರೆ {k} ಪಟ್ಟು ಹೆಚ್ಚು.","sw.nocut":"ಇದನ್ನು ಕತ್ತರಿಸಿಲ್ಲ. ಚಿಕ್ಕ ಘನಕ್ಕೆ ತನ್ನ ಗಾತ್ರಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಹೆಚ್ಚು ಮೇಲ್ಮೈ ಇರುತ್ತದೆ: ಅರ್ಧ ಬಾಹುವಿನಲ್ಲಿ 6 ÷ {h} = {r2} : 1, ಅಂದರೆ ಎರಡು ಪಟ್ಟು.","sw.e.elephant":"ದೊಡ್ಡ ದೇಹಕ್ಕೆ ತನ್ನ ಗಾತ್ರಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಕಡಿಮೆ ಮೇಲ್ಮೈ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಶಾಖವನ್ನು ಒಳಗೇ ಇಡುತ್ತದೆ. ದೊಡ್ಡ ತೆಳು ಕಿವಿಗಳು ಮೇಲ್ಮೈ ಹೆಚ್ಚಿಸುತ್ತವೆ; ಅವುಗಳನ್ನು ಬೀಸುವುದರಿಂದ ಆನೆ ತಣ್ಣಗಾಗುತ್ತದೆ.","sw.e.baby":"ಚಿಕ್ಕ ದೇಹಕ್ಕೆ ತನ್ನ ಗಾತ್ರಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಹೆಚ್ಚು ಮೇಲ್ಮೈ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಗು ಬೇಗ ಶಾಖ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದಕ್ಕೇ ಮಕ್ಕಳನ್ನು ಬೆಚ್ಚಗೆ ಸುತ್ತಿ ಇಡುತ್ತಾರೆ.","sw.e.alveoli":"ಲಕ್ಷಾಂತರ ಪುಟ್ಟ ಚೀಲಗಳು ಶ್ವಾಸಕೋಶಗಳಿಗೆ ತುಂಬಾ ದೊಡ್ಡ ಮೇಲ್ಮೈ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಆಮ್ಲಜನಕ ಬೇಗ ರಕ್ತ ಸೇರುತ್ತದೆ.","sw.e.potato":"ಚಿಕ್ಕ ತುಂಡುಗಳಿಗೆ ಶಾಖ ಒಳಹೋಗಲು ಹೆಚ್ಚು ಮೇಲ್ಮೈ ಇರುತ್ತದೆ, ಶಾಖ ಮಧ್ಯಭಾಗವನ್ನು ಬೇಗ ತಲುಪುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಬೇಗ ಬೇಯುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ತುಂಡುಗಳು\" ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಘನಫಲ ಬದಲಾಗದೆ ಇರುವಾಗಲೇ \"SA : V\" ಗುರುತು ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ : ಘನಫಲ ಅನುಪಾತ",
  "fsub":"ಬಾಹು a ಇರುವ ಘನಕ್ಕೆ: ಮೇಲ್ಮೈ 6a² ÷ ಘನಫಲ a³ = 6 ÷ a (ಪ್ರತಿ cm ಗೆ)",
  "idea":"ಸಣ್ಣ ವಸ್ತುಗಳಿಗೆ ಘನಫಲದ ಪ್ರತಿ ಸ್ವಲ್ಪ ಭಾಗಕ್ಕೂ ಹೆಚ್ಚು ಮೇಲ್ಮೈ ಇರುತ್ತದೆ. ಘನವನ್ನು ಸಣ್ಣ ಘನಗಳಾಗಿ ಕತ್ತರಿಸಿದರೆ ಘನಫಲ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದರೆ ಮೇಲ್ಮೈ ಹೆಚ್ಚುತ್ತದೆ; ಆದ್ದರಿಂದ ಉಷ್ಣ, ಆಹಾರ, ಅನಿಲಗಳು ವೇಗವಾಗಿ ಒಳಗೆ ಹೊರಗೆ ಸಾಗುತ್ತವೆ.",
  "p.L":"ಇಡೀ ಘನದ ಬಾಹು L","p.k":"ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ತುಂಡುಗಳು k",
  "ex.elephant":"🐘 ಆನೆಯ ಕಿವಿಗಳು","ex.baby":"👶 ಮಗುವನ್ನು ಬೆಚ್ಚಗಿಡುವುದು","ex.alveoli":"🫁 ಶ್ವಾಸಕೋಶದ ವಾಯುಕೋಶಗಳು","ex.potato":"🥔 ಆಲೂಗಡ್ಡೆ ಕತ್ತರಿಸಿ ಬೇಯಿಸುವುದು",
  "v.n":"ತುಂಡುಗಳ ಸಂಖ್ಯೆ","v.a":"ಪ್ರತಿ ತುಂಡಿನ ಬಾಹು a","v.S":"ಒಟ್ಟು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ","v.V":"ಒಟ್ಟು ಘನಫಲ","v.r":"ಈಗಿನ SA : V","v.r1":"ಇಡೀ ಘನದ SA : V",
  "c.ex.elephant":"ಆನೆ: ದೊಡ್ಡ ದೇಹ","c.ex.baby":"ಮಗು: ಸಣ್ಣ ದೇಹ","c.ex.alveoli":"ಶ್ವಾಸಕೋಶ: ಅನೇಕ ಚೀಲಗಳು","c.ex.potato":"ಆಲೂಗಡ್ಡೆ ತುಂಡುಗಳು",
  "c.out.elephant":"ಉಷ್ಣ ಹೊರಗೆ","c.out.baby":"ಉಷ್ಣ ಹೊರಗೆ","c.out.alveoli":"O₂ ಒಳಗೆ · CO₂ ಹೊರಗೆ","c.out.potato":"ಉಷ್ಣ ಒಳಗೆ",
  "c.one":"ಇಡೀ ಘನ, ಬಾಹು {a} cm","c.half":"ಬಾಹು ÷ 2","c.pieces":"{n} ತುಂಡುಗಳು, ಬಾಹು {a} cm","c.sa":"ಮೇಲ್ಮೈ = {S} cm²","c.v":"ಘನಫಲ = {V} cm³","c.r":"SA : V = {r} : 1",
  "c.title":"SA : V (ಪ್ರತಿ cm ಗೆ)","c.whole":"ಇಡೀ ಘನ","c.cut":"{n} ತುಂಡುಗಳು",
  "t1":"ಬಾಹು {L} cm ಇರುವ ಒಂದು ಘನ: ಮೇಲ್ಮೈ {S} cm², ಘನಫಲ {V} cm³, ಆದ್ದರಿಂದ SA : V = {r} : 1.",
  "t2":"ಬಾಹು {a} cm ಇರುವ {n} ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿದರೆ: ಘನಫಲ ಅದೇ, ಆದರೆ ಮೇಲ್ಮೈ {S} cm², SA : V = {r} : 1, ಅಂದರೆ ಪ್ರತಿ cm³ ಗೆ {k} ಪಟ್ಟು ಹೆಚ್ಚು ಮೇಲ್ಮೈ.",
  "t2w":"ಘನವನ್ನು ಕತ್ತರಿಸಿಲ್ಲ. ಬಾಹುವನ್ನು ಅರ್ಧ ಮಾಡಿದರೆ SA : V ದ್ವಿಗುಣವಾಗುತ್ತದೆ, {r} : 1 ರಿಂದ {r2} : 1 ಕ್ಕೆ.",
  "t3.elephant":"ಆನೆ ತುಂಬಾ ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಅದರ SA : V ಕಡಿಮೆ, ಅದು ಉಷ್ಣವನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ. ಅದರ ದೊಡ್ಡ, ತೆಳುವಾದ ಕಿವಿಗಳು ಮೇಲ್ಮೈ ಹೆಚ್ಚಿಸುತ್ತವೆ; ಅವನ್ನು ಬೀಸಿದರೆ ರಕ್ತ ತಣ್ಣಗಾಗುತ್ತದೆ.",
  "t3.baby":"ಮಗು ಸಣ್ಣದು, ಆದ್ದರಿಂದ ಅದರ SA : V ದೊಡ್ಡವರಿಗಿಂತ ಹೆಚ್ಚು, ಅದು ವೇಗವಾಗಿ ಉಷ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದಕ್ಕೇ ನವಜಾತ ಶಿಶುಗಳನ್ನು ಸುತ್ತಿ ಬೆಚ್ಚಗಿಡುತ್ತಾರೆ.",
  "t3.alveoli":"ಶ್ವಾಸಕೋಶಗಳು ಕೋಟ್ಯಂತರ ಸಣ್ಣ ಗಾಳಿ ಚೀಲಗಳಲ್ಲಿ (ವಾಯುಕೋಶಗಳು) ಕೊನೆಗೊಳ್ಳುತ್ತವೆ. ಅನೇಕ ಸಣ್ಣ ಚೀಲಗಳು ಸುಮಾರು 50–75 m² ಮೇಲ್ಮೈ ನೀಡುತ್ತವೆ; ಅದರ ಮೂಲಕ ಆಮ್ಲಜನಕ ರಕ್ತ ಸೇರುತ್ತದೆ.",
  "t3.potato":"ಕತ್ತರಿಸಿದ ಆಲೂಗಡ್ಡೆ ಬೇಗ ಬೇಯುತ್ತದೆ: ಹೆಚ್ಚು ಮೇಲ್ಮೈ ಉಷ್ಣವನ್ನು ಒಳಗೆ ಬಿಡುತ್ತದೆ, ಪ್ರತಿ ತುಂಡು ತೆಳುವಾಗಿರುವುದರಿಂದ ಉಷ್ಣ ಬೇಗ ಮಧ್ಯ ತಲುಪುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಜೀವಕೋಶಗಳು ಏಕೆ ಇಷ್ಟು ಸಣ್ಣವು? 0.001 cm ಜೀವಕೋಶದ SA : V = 6000 : 1, ಆದ್ದರಿಂದ ಆಹಾರ ಮತ್ತು ಆಮ್ಲಜನಕ ಪ್ರತಿ ಭಾಗವನ್ನು ಬೇಗ ತಲುಪುತ್ತವೆ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: ಬಾಹು {L} cm ಇರುವ ಘನವನ್ನು {n} ಸಮ ಘನಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ (ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ {k}). ತುಂಡುಗಳ SA : V ಅನುಪಾತ ಎಷ್ಟು?",
  "q1w":"ಫಲಕದ ಮೇಲೆ: ಬಾಹು {L} cm ಇರುವ ಒಂದು ಘನ. ಅದರ SA : V ಅನುಪಾತ ಎಷ್ಟು?",
  "s1a":"ಪ್ರತಿ ತುಂಡಿನ ಬಾಹು a = {L} ÷ {k} = {a} cm",
  "a1":"SA : V = {r} : 1 (ಪ್ರತಿ cm ಗೆ)",
  "q2":"ಒಂದು ಘನದ ಬಾಹು {s} cm. ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ, ಘನಫಲ ಮತ್ತು SA : V ಅನುಪಾತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಬಾಹು {L} cm ಇರುವ ಆಲೂಗಡ್ಡೆ ಘನವನ್ನು ಬಾಹು {a} cm ಇರುವ ಸಣ್ಣ ಘನಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ. ಎಷ್ಟು ತುಂಡುಗಳು, ಒಟ್ಟು ಮೇಲ್ಮೈ ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದು?",
  "s3a":"ತುಂಡುಗಳು = ({L} ÷ {a})³ = {n}",
  "s3b":"ಮೇಲ್ಮೈ: 6 × {L}² = {S1} cm² ಇಂದ {S2} cm² ಆಯಿತು",
  "a3":"{n} ತುಂಡುಗಳು; ಮೇಲ್ಮೈ {x} ಪಟ್ಟು ದೊಡ್ಡದು",
  "q4":"ಒಂದು ಇಲಿ ಬಾಹು {m} cm ಘನದಂತೆ, ಒಂದು ಬೆಕ್ಕು ಬಾಹು {c} cm ಘನದಂತೆ. ಯಾವುದರ SA : V ಹೆಚ್ಚು, ಎಷ್ಟು ಪಟ್ಟು?",
  "s4a":"ಇಲಿ: SA : V = 6 ÷ {m} = {r} : 1",
  "s4b":"ಬೆಕ್ಕು: SA : V = 6 ÷ {c} = {r} : 1",
  "a4":"ಇಲಿಯದು, {x} ಪಟ್ಟು ಹೆಚ್ಚು (ಅದು ವೇಗವಾಗಿ ಉಷ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ)",
  "und.k":"{n} ತುಂಡುಗಳು → ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ {k}"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, sav = route-boost words;
// cmw / mmw = unit words right after a number; piecew = "pieces" words after a number (27 pieces → 3 along each edge)
kw:{
  en:{law:["surface area to volume","surface-area-to-volume","sa:v","sa : v","sa/v","surface to volume","surface area : volume"],
    ex:{elephant:["elephant","flap its ears"],baby:["baby","newborn","infant"],alveoli:["alveol","air sacs","tiny sacs"],potato:["potato","cook faster","chopped"]},
    param:{L:["side"],k:["pieces"]},
    sav:["surface area to volume","surface-area-to-volume","sa:v","sa : v","sa/v","surface to volume","surface area : volume"],
    cmw:["cm","centimet"],mmw:["mm","millimet"],piecew:["piece","cube","sac","part","bit"]},
  es:{law:["superficie volumen","superficie/volumen","superficie y volumen","relación superficie"],
    ex:{elephant:["elefante","orejas"],baby:["bebé","recién nacido"],alveoli:["alvéolo","alveolo","sacos de aire"],potato:["papa","patata"]},
    param:{L:["lado"],k:["trozos"]},
    sav:["superficie volumen","superficie/volumen","superficie y volumen","relación superficie"],
    cmw:["centímetro"],mmw:["milímetro"],piecew:["trozo","cubo","pedazo","parte","saco"]},
  hi:{law:["आयतन का अनुपात","आयतन अनुपात","पृष्ठ-आयतन","पृष्ठ आयतन"],
    ex:{elephant:["हाथी"],baby:["शिशु","नवजात","बच्चा"],alveoli:["कूपिका","वायु-थैल"],potato:["आलू"]},
    param:{L:["भुजा"],k:["टुकड़े"]},
    sav:["आयतन का अनुपात","आयतन अनुपात","पृष्ठ-आयतन","पृष्ठ आयतन"],
    cmw:["सेमी","सें.मी","सेंटीमीटर"],mmw:["मिमी"],piecew:["टुकड़","घन","थैल"]},
  te:{law:["ఘనపరిమాణం నిష్పత్తి","ఘనపరిమాణ నిష్పత్తి","ఉపరితల ఘనపరిమాణ"],
    ex:{elephant:["ఏనుగు"],baby:["శిశువు","పసిబిడ్డ","నవజాత"],alveoli:["వాయుకోశ","గాలి సంచు"],potato:["బంగాళదుంప","ఆలుగడ్డ"]},
    param:{L:["భుజం"],k:["ముక్కలు"]},
    sav:["ఘనపరిమాణం నిష్పత్తి","ఘనపరిమాణ నిష్పత్తి","ఉపరితల ఘనపరిమాణ"],
    cmw:["సెం.మీ","సెంటీమీటర్"],mmw:["మి.మీ"],piecew:["ముక్క","ఘనా","సంచు"]},
  ta:{law:["கன அளவு விகிதம்","கனஅளவு விகிதம்","புறப்பரப்பு கன அளவு"],
    ex:{elephant:["யானை"],baby:["குழந்தை"],alveoli:["ஆல்வியோல","காற்றுப் பை"],potato:["உருளைக்கிழங்கு"]},
    param:{L:["பக்கம்"],k:["துண்டுகள்"]},
    sav:["கன அளவு விகிதம்","கனஅளவு விகிதம்","புறப்பரப்பு கன அளவு"],
    cmw:["செ.மீ","சென்டிமீட்டர்"],mmw:["மி.மீ"],piecew:["துண்டு","கனசதுர","பை"]},
  kn:{law:["ಘನಫಲ ಅನುಪಾತ","ಮೇಲ್ಮೈ ಘನಫಲ","ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಘನಫಲ"],
    ex:{elephant:["ಆನೆ"],baby:["ಮಗು","ನವಜಾತ","ಶಿಶು"],alveoli:["ವಾಯುಕೋಶ","ಗಾಳಿ ಚೀಲ"],potato:["ಆಲೂಗಡ್ಡೆ"]},
    param:{L:["ಬಾಹು"],k:["ತುಂಡುಗಳು"]},
    sav:["ಘನಫಲ ಅನುಪಾತ","ಮೇಲ್ಮೈ ಘನಫಲ","ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಘನಫಲ"],
    cmw:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"],mmw:["ಮಿ.ಮೀ"],piecew:["ತುಂಡು","ಘನ","ಚೀಲ"]}
}
});
})(window.TB);
