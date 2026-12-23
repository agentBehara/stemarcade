// Biomolecules: Carbohydrates, Proteins, Fats — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='biomolecules', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.w1'),tx('gb.w2')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return []; }
// energy factors used on food labels: carbohydrate 17 kJ/g (4 kcal/g), protein 17 kJ/g (4 kcal/g), fat 37 kJ/g (9 kcal/g)
const en=(c,p,f)=>17*c+17*p+37*f, kc=(c,p,f)=>4*c+4*p+9*f;
const num=v=>isFinite(+v)?Math.max(0,+v):0;
const COL={c:'#ffb74d',p:'#e57373',f:'#ffd54f'};
// ---- deepening D3 (NCERT 12 Ch 10): glucose, fructose and the glycosidic link; protein structure levels; nucleic acids (DNA, RNA);
//      vitamins and deficiency diseases (general education); hormones. New examples: orange (vitamins), table sugar (sucrose), green peas (nucleic acids) ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
const XL=(k,i)=>String(tx(k)).split('|')[i]||'';
const XEX={orange:1,sugar:1,peas:1,build:1};
const XV=[['A',1],['B₁',0],['B₁₂',0],['C',0],['D',1],['K',1]];   // vitamin, fat-soluble?
const XP={A:'T',T:'A',G:'C',C:'G'}, XS=['ATGCGT','TTAGCA','GCATAC','CGTTAG','AGCTTA','TACGGA'];
function xLeft(c,r,t,ex,g){
  if(ex.id==='orange'){ c.fillStyle='#fb8c00'; c.beginPath(); c.arc(151,210,80,0,7); c.fill(); c.strokeStyle='#ffe0b2'; c.lineWidth=3;
    for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(151,210); c.lineTo(151+66*Math.cos(k*0.785+0.2),210+66*Math.sin(k*0.785+0.2)); c.stroke(); }
    c.fillStyle='#43a047'; c.beginPath(); c.ellipse(170,124,22,9,-0.5,0,7); c.fill();
    for(let k=0;k<4;k++){ const s=(t*0.4+k/4)%1; c.fillStyle='rgba(255,213,79,'+(1-s)+')'; c.font='900 18px '+CF; c.fillText('C',90+k*40,120-s*60); }
    label(c,tx('c.orange'),151,350,THEME.ink,15); }
  else if(ex.id==='sugar'){ c.fillStyle='#eceff1'; rr(c,86,190,120,96,14); c.fill(); c.strokeStyle='#eceff1'; c.lineWidth=8; c.beginPath(); c.arc(212,236,22,-1.3,1.3); c.stroke();
    c.fillStyle='#a1662f'; rr(c,96,200,100,24,8); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(70,288,160,8);
    const y=t>=999?205:60+((t*70)%140); c.fillStyle='#fafafa'; c.strokeStyle='#b0bec5'; c.lineWidth=2; c.fillRect(140,y-14,22,22); c.strokeRect(140,y-14,22,22);
    label(c,tx('c.tea'),151,350,THEME.ink,15); }
  else if(ex.id==='build'){ c.fillStyle='rgba(255,183,77,0.85)'; rr(c,70,170,64,120,10); c.fill(); c.fillStyle='rgba(255,255,255,0.35)'; c.fillRect(78,180,8,100);
    c.font='72px '+CF; c.fillText('💪',200,200+6*Math.sin(t*2)); c.font='900 15px '+CF; c.fillStyle=THEME.ink; c.fillText('C₆H₁₂O₆',102,150);
    label(c,tx('c.run'),151,350,THEME.ink,15); }
  else { c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(151,215,110,44,-0.15,0,7); c.fill(); c.fillStyle='#558b2f'; c.beginPath(); c.ellipse(151,205,100,30,-0.15,0,Math.PI); c.fill();
    for(let k=0;k<5;k++){ c.fillStyle='#aed581'; c.beginPath(); c.arc(75+k*38,218-k*5+3*Math.sin(t*3+k),15,0,7); c.fill(); }
    label(c,tx('c.pea'),151,350,THEME.ink,15); }
}
function xMid(c,r,t,ex,g){
  if(ex.id==='orange'){ label(c,tx('c.vit'),510,36,THEME.ink,15); const hi=t>=999?3:Math.floor(t*0.8)%6;
    XV.forEach(([v,fs],i)=>{ const y=84+i*48; if(i===hi){ c.fillStyle='rgba(255,193,7,0.22)'; rr(c,312,y-21,396,42,10); c.fill(); }
      c.fillStyle=fs?'#ffb300':'#4fc3f7'; c.beginPath(); c.arc(340,y,18,0,7); c.fill(); c.fillStyle='#263238'; c.font='900 13px '+CF; c.textAlign='center'; c.fillText(v,340,y+1,34);
      c.textAlign='left'; c.fillStyle=THEME.ink; c.font='700 15px '+CF; c.fillText(XL('vd',i),368,y+1,220);
      c.textAlign='right'; c.fillStyle=fs?'#ffb300':THEME.vel; c.font='800 13px '+CF; c.fillText(tx(fs?'c.fs':'c.ws'),700,y+1,110); c.textAlign='center'; });
    label(c,tx('c.doc'),510,372,THEME.muted,13); }
  else if(ex.id==='sugar'){ label(c,tx('c.suc'),510,36,THEME.ink,15); const d=(1-g)*60;
    const ring=(x,y,n,R,col)=>{ c.fillStyle=col; c.beginPath(); for(let a=0;a<n;a++) c.lineTo(x+R*Math.cos(a*2*Math.PI/n-Math.PI/2),y+R*Math.sin(a*2*Math.PI/n-Math.PI/2)); c.closePath(); c.fill();
      c.fillStyle='#d32f2f'; c.font='800 15px '+CF; c.fillText('O',x+R*Math.cos(-Math.PI/2),y+R*Math.sin(-Math.PI/2)+1); };
    ring(415-d,180,6,58,'#ffb74d'); ring(605+d,180,5,52,'#ffd54f');
    if(g>0.9){ c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(465,200); c.lineTo(510,214); c.lineTo(556,200); c.stroke(); c.fillStyle='#d32f2f'; c.beginPath(); c.arc(510,214,12,0,7); c.fill(); c.fillStyle='#fff'; c.font='800 13px '+CF; c.fillText('O',510,215); }
    if(t<999){ const s=(t%8)/3; if(s<1.4){ c.globalAlpha=clamp(1.4-s,0,1); label(c,'H₂O ↑',510,150-40*clamp(s,0,1),THEME.vel,15); c.globalAlpha=1; } }
    label(c,tx('c.glc'),415,262,'#ef6c00',14); label(c,tx('c.fru'),605,262,'#f9a825',14); label(c,tx('c.gly'),510,300,THEME.gold,15); label(c,'C₁₂H₂₂O₁₁',510,340,THEME.ink,18); }
  else if(ex.id==='build'){ label(c,tx('c.path'),510,36,THEME.ink,15); const st=t>=999?4:Math.floor(t*0.8)%5;
    const box=(y,txt,sub,i,col)=>{ c.globalAlpha=i<=st?1:0.35; c.fillStyle=col; rr(c,330,y-24,250,48,10); c.fill(); c.fillStyle='#263238'; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(txt,455,y-8,236); c.font='700 13px '+CF; c.fillText(sub,455,y+12,236); c.globalAlpha=1; };
    box(84,tx('c.b1'),'C₆H₁₂O₆',0,'#ffcc80'); box(158,tx('c.b2'),'2 C₃H₄O₃',1,'#ffe082'); box(232,tx('c.b4'),'C₃H₇NO₂',2,'#ef9a9a');
    c.globalAlpha=st>=2?1:0.35; c.fillStyle='#90caf9'; rr(c,598,170,108,48,10); c.fill(); c.fillStyle='#263238'; c.font='800 13px '+CF; c.fillText(tx('c.b3'),652,186,100); c.fillText('NH₄⁺',652,206); c.globalAlpha=1;
    [[108,134],[182,208]].forEach(([a,b],i)=>{ if(i<st) TB.arrow(c,455,a,455,b,THEME.ink,'',3); }); if(st>=2) TB.arrow(c,598,206,582,222,THEME.ink,'',3);
    const n=st>=3?8:0; for(let k=0;k<n;k++){ const x=360+k*27, y=300+6*Math.sin(k*1.2+t*2); c.fillStyle=['#e57373','#ba68c8','#64b5f6','#81c784'][k%4]; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); if(k){ c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(x-17,y); c.lineTo(x-10,y); c.stroke(); } }
    if(st>=3) label(c,tx('c.b5'),455,332,THEME.ink,14); if(st>=4) label(c,tx('c.b6'),510,368,THEME.gold,13);
    for(let k=0;k<3;k++){ const s=t>=999?1:((t*0.5+k/3)%1); c.fillStyle='#424242'; c.beginPath(); c.arc(320,90+s*200,5,0,7); c.fill(); } }
  else { label(c,tx('c.dna'),510,36,THEME.ink,15); const top=XS[0], col={A:'#e57373',T:'#64b5f6',G:'#81c784',C:'#ffd54f',U:'#ba68c8'};
    for(let k=0;k<12;k++){ const b=top[k%6], x=336+k*31, ph=k*0.55+t*1.5, cs=Math.cos(ph), y1=130-40*cs, y2=130+40*cs;
      c.strokeStyle=col[b]; c.lineWidth=5; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,130); c.stroke(); c.strokeStyle=col[XP[b]]; c.beginPath(); c.moveTo(x,130); c.lineTo(x,y2); c.stroke();
      c.fillStyle='#546e7a'; c.beginPath(); c.arc(x,y1,5,0,7); c.arc(x,y2,5,0,7); c.fill();
      if(Math.abs(cs)>0.6){ c.font='800 12px '+CF; c.fillStyle=THEME.ink; c.fillText(b,x,y1-(cs>0?12:-12)); c.fillText(XP[b],x,y2+(cs>0?12:-12)); } }
    label(c,tx('c.rna'),510,232,THEME.ink,15); const sh=t>=999?12:Math.floor(t*3)%13;
    for(let k=0;k<12;k++){ const b=XP[top[k%6]]==='T'?'U':XP[top[k%6]], x=336+k*31; c.globalAlpha=k<sh?1:0.25; c.fillStyle=col[b]; rr(c,x-12,262,24,30,6); c.fill(); c.fillStyle='#263238'; c.font='800 13px '+CF; c.fillText(b,x,278); c.globalAlpha=1; }
    c.strokeStyle='#546e7a'; c.lineWidth=3; c.beginPath(); c.moveTo(322,300); c.lineTo(698,300); c.stroke();
    label(c,tx('c.pair'),510,340,THEME.gold,14); }
}
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3'),tx('x4'),tx('x5')]; }
function xProb(p,r,ex){
  const vi=pick([0,1,2,3,4,5]), V=XV[vi], d=XL('vd',vi), s=tx(V[1]?'c.fs':'c.ws');
  const q5={q:tx('q5',{v:V[0]}),steps:[tx('s5a',{v:V[0],s}),tx('s5b',{v:V[0],d})],ans:tx('a5',{d,s})};
  const S=pick(XS), dn=S.split('').map(b=>XP[b]), rn=dn.map(b=>b==='T'?'U':b);
  const q6={q:tx('q6',{s:S.split('').join('–')}),steps:[tx('s6a',{d:dn.join('–')}),tx('s6b',{r:rn.join('–')})],ans:tx('a6',{d:dn.join('–'),r:rn.join('–')})};
  const m=pick([17.1,34.2,68.4,171]), n=m/342;
  const q7={q:tx('q7',{m}),steps:['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆',tx('s7b',{m,n:fmt(n)}),tx('s7c',{n:fmt(n),g:fmt(n*180)})],ans:tx('a7',{g:fmt(n*180)})};
  const P=pick([[0,[21,30]],[1,[141,146,141,146]],[2,[153]]]), aa=P[1].reduce((a,b)=>a+b,0), pb=aa-P[1].length;
  const q8={q:tx('q8',{p:XL('pl',P[0]),k:P[1].length,a:aa}),steps:[`${P[1].map(x=>'('+x+' − 1)').join(' + ')} = ${pb}`,tx('s8.'+P[0])],ans:tx('a8',{b:pb})};
  return [q5,q6,q7,q8];
}
const XI={
 en:{
  "gb.w1":"Water's properties come from its polarity and hydrogen bonds: cohesion (water pulls up a plant's xylem and gives surface tension), adhesion (it climbs narrow tubes), high specific heat (lakes and bodies change temperature slowly), and it dissolves polar and ionic substances.",
  "gb.w2":"Building and breaking polymers: dehydration synthesis (condensation) joins monomers and releases one water per bond (amino acids → protein, glucose → starch); hydrolysis adds water to split the bonds again, as in digestion.",
  "ex.orange":"🍊 Vitamins in an orange (market)","ex.sugar":"🍬 Table sugar = glucose + fructose","ex.peas":"🫛 DNA and RNA in green peas (farm)",
  "ex.build":"💪 From sugar to muscle protein (sport)","c.run":"juice after a match","c.path":"sugar atoms rebuilt","c.b1":"glucose","c.b2":"pyruvate (3 C)","c.b3":"+ nitrogen","c.b4":"alanine, an amino acid","c.b5":"amino acids → protein","c.b6":"also → fats, ribose for DNA","t4.build":"The C, H and O atoms of sugar are not only burned for energy: cells break glucose (C₆) into smaller carbon pieces such as pyruvate (C₃) and acetyl groups, add nitrogen (plants take it from nitrate or ammonium in the soil; we get it from protein in food) to make amino acids, and join amino acids into proteins. The same carbon pieces also build fatty acids and the ribose sugar of DNA and RNA.",
  "t4.orange":"Vitamins are needed in tiny amounts and give no energy. Fat-soluble A, D, E, K are stored in body fat; water-soluble B and C are not stored, so they must come from food regularly. Lack of a vitamin causes a deficiency disease (vitamin C: scurvy, D: rickets). This is general science: anyone worried about their health should see a doctor, not self-medicate.",
  "t4.sugar":"Table sugar is sucrose, a disaccharide: α-glucose and β-fructose joined by a glycosidic link (C1 of glucose to C2 of fructose) with loss of one water molecule. Both reducing ends are used up, so sucrose does not reduce Tollens' or Fehling's reagent; boiling with acid splits it into glucose + fructose (invert sugar).",
  "t4.peas":"Every cell of a pea contains nucleic acids, the molecules Mendel's pea genes are made of. DNA (deoxyribose sugar, bases A, G, C, T) is a double helix that stores genes; RNA (ribose sugar, U in place of T) is usually single-stranded and helps build proteins.",
  "x1":"Carbohydrates: monosaccharides (glucose, fructose), oligosaccharides (sucrose, maltose, lactose: 2–10 units) and polysaccharides (starch, cellulose, glycogen). Glucose C₆H₁₂O₆ is an aldohexose (–CHO at C1) that closes into a six-membered ring; fructose is a ketohexose (C=O at C2) that forms a five-membered ring. Units join by glycosidic (C–O–C) links.",
  "x2":"Proteins are chains of α-amino acids joined by peptide bonds (–CO–NH–). Primary structure: the order of amino acids. Secondary: α-helix or β-pleated sheet held by hydrogen bonds. Tertiary: the whole chain folds (fibrous or globular). Quaternary: several chains packed together, as in haemoglobin. Heat or acid destroys the folding but not the peptide bonds: denaturation (a boiled egg, curdling milk).",
  "x3":"Nucleic acids are chains of nucleotides: sugar + phosphate + base. DNA has 2-deoxyribose and the bases A, G, C, T; two strands coil into a double helix with A pairing with T and G with C. RNA has ribose and U instead of T, and is usually single-stranded. DNA stores and copies hereditary information; RNA (m-, t-, r-) carries it out by making proteins.",
  "x4":"Hormones are chemical messengers made by glands and carried in the blood. Some are proteins or peptides (insulin controls blood glucose), some are amino-acid derivatives (thyroxine, adrenaline) and some are steroids (oestrogen, testosterone). Vitamins, by contrast, must come from food: A, D, E, K are fat-soluble, B and C water-soluble.",
  "c.orange":"orange: vitamin C","c.tea":"sugar in tea","c.pea":"pea pod","c.vit":"vitamin → deficiency","c.fs":"fat-soluble","c.ws":"water-soluble","c.doc":"general science · health worries → see a doctor",
  "c.suc":"sucrose = glucose + fructose","c.glc":"α-glucose","c.fru":"β-fructose","c.gly":"glycosidic link C–O–C",
  "c.dna":"DNA double helix: A–T, G–C","c.rna":"RNA copy: one strand, U for T","c.pair":"A–T (U) · G–C",
  "vd":"night blindness|beriberi|pernicious anaemia|scurvy|rickets|slow blood clotting",
  "pl":"Insulin|Haemoglobin|Myoglobin",
  "q5":"Which deficiency disease is linked to a lack of vitamin {v}, and is the vitamin fat- or water-soluble?",
  "s5a":"Vitamin {v} is {s}.",
  "s5b":"A long lack of vitamin {v} leads to {d}.",
  "a5":"{d} ({s})",
  "q6":"One DNA strand reads {s}. Write the complementary DNA strand, and the RNA copied from the given strand.",
  "s6a":"Pair A with T and G with C: {d}",
  "s6b":"RNA is also complementary but uses U in place of T: {r}",
  "a6":"DNA: {d}; RNA: {r}",
  "q7":"{m} g of sucrose is boiled with dilute acid (hydrolysis of the glycosidic link). What mass of glucose forms?",
  "s7b":"n = {m} ÷ 342 = {n} mol of sucrose",
  "s7c":"Each sucrose gives one glucose: {n} mol × 180 g/mol = {g} g",
  "a7":"{g} g of glucose (and the same mass of fructose)",
  "q8":"{p} has {k} polypeptide chain(s) with {a} amino acids in total. How many peptide bonds does it contain?",
  "s8.0":"Each chain of n amino acids has n − 1 peptide bonds. Insulin's two chains are also joined by S–S bridges; it controls blood glucose.",
  "s8.1":"Four chains packed together: this is quaternary structure. Each chain folds around an iron-containing haem group that carries O₂.",
  "s8.2":"One chain folded into a compact globular shape (tertiary structure); it stores O₂ in muscle.",
  "a8":"{b} peptide bonds"
 },
 es:{
  "gb.w1":"Las propiedades del agua vienen de su polaridad y sus puentes de hidrógeno: cohesión (sube por el xilema de la planta y da tensión superficial), adhesión (trepa por tubos finos), calor específico alto (lagos y cuerpos cambian de temperatura despacio) y disuelve sustancias polares e iónicas.",
  "gb.w2":"Formar y romper polímeros: la síntesis por deshidratación (condensación) une monómeros y libera una molécula de agua por enlace (aminoácidos → proteína, glucosa → almidón); la hidrólisis añade agua para romper los enlaces, como en la digestión.",
  "ex.orange":"🍊 Vitaminas en una naranja (mercado)","ex.sugar":"🍬 Azúcar de mesa = glucosa + fructosa","ex.peas":"🫛 ADN y ARN en guisantes (granja)",
  "ex.build":"💪 Del azúcar a la proteína muscular (deporte)","c.run":"jugo tras el partido","c.path":"átomos del azúcar reconstruidos","c.b1":"glucosa","c.b2":"piruvato (3 C)","c.b3":"+ nitrógeno","c.b4":"alanina, un aminoácido","c.b5":"aminoácidos → proteína","c.b6":"también → grasas, ribosa del ADN","t4.build":"Los átomos de C, H y O del azúcar no solo se queman para obtener energía: las células parten la glucosa (C₆) en piezas de carbono más pequeñas, como el piruvato (C₃) y los grupos acetilo, añaden nitrógeno (las plantas lo toman del nitrato o amonio del suelo; nosotros, de las proteínas de los alimentos) para formar aminoácidos, y unen los aminoácidos en proteínas. Las mismas piezas de carbono forman también ácidos grasos y la ribosa del ADN y el ARN.",
  "t4.orange":"Las vitaminas se necesitan en cantidades muy pequeñas y no dan energía. Las liposolubles A, D, E, K se guardan en la grasa del cuerpo; las hidrosolubles B y C no se guardan, así que deben venir de la comida con regularidad. La falta de una vitamina causa una enfermedad carencial (vitamina C: escorbuto, D: raquitismo). Es ciencia general: quien tenga dudas sobre su salud debe consultar a un médico, no automedicarse.",
  "t4.sugar":"El azúcar de mesa es sacarosa, un disacárido: α-glucosa y β-fructosa unidas por un enlace glucosídico (C1 de la glucosa con C2 de la fructosa) perdiendo una molécula de agua. Se usan ambos extremos reductores, así que la sacarosa no reduce el reactivo de Tollens ni el de Fehling; al hervirla con ácido se divide en glucosa + fructosa (azúcar invertido).",
  "t4.peas":"Cada célula de un guisante contiene ácidos nucleicos, las moléculas de las que están hechos los genes de los guisantes de Mendel. El ADN (azúcar desoxirribosa, bases A, G, C, T) es una doble hélice que guarda los genes; el ARN (azúcar ribosa, U en lugar de T) suele tener una sola hebra y ayuda a fabricar proteínas.",
  "x1":"Carbohidratos: monosacáridos (glucosa, fructosa), oligosacáridos (sacarosa, maltosa, lactosa: 2–10 unidades) y polisacáridos (almidón, celulosa, glucógeno). La glucosa C₆H₁₂O₆ es una aldohexosa (–CHO en C1) que se cierra en un anillo de seis átomos; la fructosa es una cetohexosa (C=O en C2) que forma un anillo de cinco. Las unidades se unen por enlaces glucosídicos (C–O–C).",
  "x2":"Las proteínas son cadenas de α-aminoácidos unidos por enlaces peptídicos (–CO–NH–). Estructura primaria: el orden de los aminoácidos. Secundaria: hélice α u hoja β plegada, sostenidas por puentes de hidrógeno. Terciaria: toda la cadena se pliega (fibrosa o globular). Cuaternaria: varias cadenas juntas, como en la hemoglobina. El calor o el ácido destruyen el plegado pero no los enlaces peptídicos: desnaturalización (huevo cocido, leche cortada).",
  "x3":"Los ácidos nucleicos son cadenas de nucleótidos: azúcar + fosfato + base. El ADN tiene 2-desoxirribosa y las bases A, G, C, T; dos hebras forman una doble hélice con A unida a T y G a C. El ARN tiene ribosa y U en lugar de T, y suele ser de una hebra. El ADN guarda y copia la información hereditaria; el ARN (m, t, r) la ejecuta fabricando proteínas.",
  "x4":"Las hormonas son mensajeros químicos fabricados por glándulas y llevados por la sangre. Algunas son proteínas o péptidos (la insulina controla la glucosa en sangre), otras derivan de aminoácidos (tiroxina, adrenalina) y otras son esteroides (estrógeno, testosterona). Las vitaminas, en cambio, deben venir de la comida: A, D, E, K son liposolubles; B y C, hidrosolubles.",
  "c.orange":"naranja: vitamina C","c.tea":"azúcar en el té","c.pea":"vaina de guisantes","c.vit":"vitamina → carencia","c.fs":"liposoluble","c.ws":"hidrosoluble","c.doc":"ciencia general · dudas de salud → al médico",
  "c.suc":"sacarosa = glucosa + fructosa","c.glc":"α-glucosa","c.fru":"β-fructosa","c.gly":"enlace glucosídico C–O–C",
  "c.dna":"doble hélice de ADN: A–T, G–C","c.rna":"copia de ARN: una hebra, U por T","c.pair":"A–T (U) · G–C",
  "vd":"ceguera nocturna|beriberi|anemia perniciosa|escorbuto|raquitismo|coagulación lenta",
  "pl":"La insulina|La hemoglobina|La mioglobina",
  "q5":"¿Qué enfermedad carencial se relaciona con la falta de vitamina {v}, y es liposoluble o hidrosoluble?",
  "s5a":"La vitamina {v} es {s}.",
  "s5b":"Una falta prolongada de vitamina {v} causa {d}.",
  "a5":"{d} ({s})",
  "q6":"Una hebra de ADN dice {s}. Escribe la hebra de ADN complementaria y el ARN copiado de la hebra dada.",
  "s6a":"Une A con T y G con C: {d}",
  "s6b":"El ARN también es complementario, pero usa U en lugar de T: {r}",
  "a6":"ADN: {d}; ARN: {r}",
  "q7":"Se hierven {m} g de sacarosa con ácido diluido (hidrólisis del enlace glucosídico). ¿Qué masa de glucosa se forma?",
  "s7b":"n = {m} ÷ 342 = {n} mol de sacarosa",
  "s7c":"Cada sacarosa da una glucosa: {n} mol × 180 g/mol = {g} g",
  "a7":"{g} g de glucosa (y la misma masa de fructosa)",
  "q8":"{p} tiene {k} cadena(s) polipeptídica(s) con {a} aminoácidos en total. ¿Cuántos enlaces peptídicos contiene?",
  "s8.0":"Cada cadena de n aminoácidos tiene n − 1 enlaces peptídicos. Las dos cadenas de la insulina también se unen por puentes S–S; controla la glucosa en sangre.",
  "s8.1":"Cuatro cadenas empaquetadas: es estructura cuaternaria. Cada cadena se pliega alrededor de un grupo hemo con hierro que lleva O₂.",
  "s8.2":"Una sola cadena plegada en forma globular compacta (estructura terciaria); guarda O₂ en el músculo.",
  "a8":"{b} enlaces peptídicos"
 },
 hi:{
  "gb.w1":"पानी के गुण उसकी ध्रुवता और हाइड्रोजन आबंधों से आते हैं: संसंजन (पौधे के जाइलम में पानी ऊपर खिंचता है, पृष्ठ तनाव), आसंजन (पतली नलियों में चढ़ना), उच्च विशिष्ट ऊष्मा (झीलें और शरीर धीरे गरम-ठंडे होते हैं), और यह ध्रुवीय व आयनिक पदार्थ घोलता है।",
  "gb.w2":"बहुलक बनाना और तोड़ना: निर्जलीकरण संश्लेषण (संघनन) एकलकों को जोड़ता है और हर आबंध पर एक पानी का अणु छोड़ता है (अमीनो अम्ल → प्रोटीन, ग्लूकोज़ → मंड); जल-अपघटन पानी जोड़कर आबंध फिर तोड़ता है, जैसे पाचन में।",
  "ex.orange":"🍊 संतरे में विटामिन (बाज़ार)","ex.sugar":"🍬 चीनी = ग्लूकोज़ + फ्रक्टोज़","ex.peas":"🫛 हरी मटर में डीएनए और आरएनए (खेत)",
  "ex.build":"💪 शर्करा से पेशी प्रोटीन तक (खेल)","c.run":"मैच के बाद रस","c.path":"शर्करा के परमाणु नए अणुओं में","c.b1":"ग्लूकोज़","c.b2":"पाइरुवेट (3 C)","c.b3":"+ नाइट्रोजन","c.b4":"ऐलानीन, एक अमीनो अम्ल","c.b5":"अमीनो अम्ल → प्रोटीन","c.b6":"और → वसा, डीएनए की राइबोस","t4.build":"शर्करा के C, H और O परमाणु केवल ऊर्जा के लिए नहीं जलते: कोशिकाएँ ग्लूकोज़ (C₆) को पाइरुवेट (C₃) और ऐसीटिल समूह जैसे छोटे कार्बन टुकड़ों में तोड़ती हैं, उनमें नाइट्रोजन जोड़ती हैं (पौधे मिट्टी के नाइट्रेट या अमोनियम से लेते हैं; हम भोजन के प्रोटीन से) जिससे अमीनो अम्ल बनते हैं, और अमीनो अम्लों को जोड़कर प्रोटीन बनाती हैं। यही कार्बन टुकड़े वसा अम्ल और डीएनए व आरएनए की राइबोस शर्करा भी बनाते हैं।",
  "t4.orange":"विटामिन बहुत कम मात्रा में चाहिए और ऊर्जा नहीं देते। वसा-विलेय A, D, E, K शरीर की वसा में जमा रहते हैं; जल-विलेय B और C जमा नहीं होते, इसलिए भोजन से नियमित मिलने चाहिए। किसी विटामिन की कमी से हीनताजन्य रोग होता है (विटामिन C: स्कर्वी, D: रिकेट्स)। यह सामान्य विज्ञान है: स्वास्थ्य की चिंता हो तो स्वयं दवा न लें, डॉक्टर से मिलें।",
  "t4.sugar":"चीनी सुक्रोस है, एक डाइसैकेराइड: α-ग्लूकोज़ और β-फ्रक्टोज़ एक जल अणु खोकर ग्लाइकोसाइडी बंधन (ग्लूकोज़ का C1 और फ्रक्टोज़ का C2) से जुड़े हैं। दोनों अपचायी सिरे उपयोग हो जाते हैं, इसलिए सुक्रोस टॉलेन या फेहलिंग अभिकर्मक को अपचित नहीं करता; अम्ल के साथ उबालने पर यह ग्लूकोज़ + फ्रक्टोज़ (प्रतीप शर्करा) में टूटता है।",
  "t4.peas":"मटर की हर कोशिका में न्यूक्लिक अम्ल होते हैं, जिनसे मेंडल की मटर के जीन बने हैं। डीएनए (डीऑक्सीराइबोस शर्करा, क्षारक A, G, C, T) द्विकुंडली है जो जीन संचित करता है; आरएनए (राइबोस शर्करा, T की जगह U) प्रायः एकल रज्जुक होता है और प्रोटीन बनाने में मदद करता है।",
  "x1":"कार्बोहाइड्रेट: मोनोसैकेराइड (ग्लूकोज़, फ्रक्टोज़), ओलिगोसैकेराइड (सुक्रोस, माल्टोस, लैक्टोस: 2–10 इकाइयाँ) और पॉलीसैकेराइड (स्टार्च, सेलुलोस, ग्लाइकोजन)। ग्लूकोज़ C₆H₁₂O₆ ऐल्डोहेक्सोस है (C1 पर –CHO) जो छह-सदस्यीय वलय बनाता है; फ्रक्टोज़ कीटोहेक्सोस है (C2 पर C=O) जो पाँच-सदस्यीय वलय बनाता है। इकाइयाँ ग्लाइकोसाइडी (C–O–C) बंधन से जुड़ती हैं।",
  "x2":"प्रोटीन α-अमीनो अम्लों की शृंखलाएँ हैं जो पेप्टाइड आबंध (–CO–NH–) से जुड़ी हैं। प्राथमिक संरचना: अमीनो अम्लों का क्रम। द्वितीयक: हाइड्रोजन आबंधों से टिकी α-कुंडली या β-प्लीटेड शीट। तृतीयक: पूरी शृंखला का मुड़ना (रेशेदार या गोलिकाकार)। चतुष्क: कई शृंखलाएँ साथ, जैसे हीमोग्लोबिन में। ऊष्मा या अम्ल मुड़ाव नष्ट करते हैं पर पेप्टाइड आबंध नहीं: विकृतीकरण (उबला अंडा, फटा दूध)।",
  "x3":"न्यूक्लिक अम्ल न्यूक्लियोटाइड की शृंखलाएँ हैं: शर्करा + फ़ॉस्फ़ेट + क्षारक। डीएनए में 2-डीऑक्सीराइबोस और क्षारक A, G, C, T होते हैं; दो रज्जुक द्विकुंडली बनाते हैं जिसमें A का युग्म T से और G का C से। आरएनए में राइबोस और T की जगह U होता है, और यह प्रायः एकल रज्जुक है। डीएनए आनुवंशिक सूचना संचित व प्रतिलिपित करता है; आरएनए (m, t, r) प्रोटीन बनाकर उसे लागू करता है।",
  "x4":"हॉर्मोन ग्रंथियों द्वारा बने रासायनिक संदेशवाहक हैं जो रक्त में बहते हैं। कुछ प्रोटीन या पेप्टाइड हैं (इंसुलिन रक्त ग्लूकोज़ नियंत्रित करता है), कुछ अमीनो अम्ल व्युत्पन्न (थायरॉक्सिन, एड्रीनलिन) और कुछ स्टेरॉयड (एस्ट्रोजन, टेस्टोस्टेरोन)। विटामिन भोजन से ही मिलने चाहिए: A, D, E, K वसा-विलेय, B और C जल-विलेय।",
  "c.orange":"संतरा: विटामिन C","c.tea":"चाय में चीनी","c.pea":"मटर की फली","c.vit":"विटामिन → कमी का रोग","c.fs":"वसा-विलेय","c.ws":"जल-विलेय","c.doc":"सामान्य विज्ञान · स्वास्थ्य चिंता → डॉक्टर",
  "c.suc":"सुक्रोस = ग्लूकोज़ + फ्रक्टोज़","c.glc":"α-ग्लूकोज़","c.fru":"β-फ्रक्टोज़","c.gly":"ग्लाइकोसाइडी बंधन C–O–C",
  "c.dna":"डीएनए द्विकुंडली: A–T, G–C","c.rna":"आरएनए प्रति: एक रज्जुक, T की जगह U","c.pair":"A–T (U) · G–C",
  "vd":"रतौंधी|बेरी-बेरी|प्रणाशी रक्ताल्पता|स्कर्वी|रिकेट्स|रक्त का देर से जमना",
  "pl":"इंसुलिन|हीमोग्लोबिन|मायोग्लोबिन",
  "q5":"विटामिन {v} की कमी से कौन-सा रोग जुड़ा है, और यह विटामिन वसा-विलेय है या जल-विलेय?",
  "s5a":"विटामिन {v} {s} है।",
  "s5b":"विटामिन {v} की लंबी कमी से {d} होता है।",
  "a5":"{d} ({s})",
  "q6":"डीएनए का एक रज्जुक {s} है। पूरक डीएनए रज्जुक और दिए रज्जुक से प्रतिलिपित आरएनए लिखिए।",
  "s6a":"A का युग्म T से, G का C से: {d}",
  "s6b":"आरएनए भी पूरक होता है पर T की जगह U: {r}",
  "a6":"डीएनए: {d}; आरएनए: {r}",
  "q7":"{m} g सुक्रोस को तनु अम्ल के साथ उबाला जाता है (ग्लाइकोसाइडी बंधन का जल-अपघटन)। कितना ग्लूकोज़ बनता है?",
  "s7b":"n = {m} ÷ 342 = {n} मोल सुक्रोस",
  "s7c":"हर सुक्रोस से एक ग्लूकोज़: {n} मोल × 180 ग्राम/मोल = {g} g",
  "a7":"{g} g ग्लूकोज़ (और उतना ही फ्रक्टोज़)",
  "q8":"{p} में {k} पॉलिपेप्टाइड शृंखला(एँ) हैं और कुल {a} अमीनो अम्ल। इसमें कितने पेप्टाइड आबंध हैं?",
  "s8.0":"n अमीनो अम्लों की हर शृंखला में n − 1 पेप्टाइड आबंध। इंसुलिन की दोनों शृंखलाएँ S–S सेतुओं से भी जुड़ी हैं; यह रक्त ग्लूकोज़ नियंत्रित करता है।",
  "s8.1":"चार शृंखलाएँ साथ जुड़ी: यह चतुष्क संरचना है। हर शृंखला लौह-युक्त हीम समूह के चारों ओर मुड़ी है जो O₂ ले जाता है।",
  "s8.2":"एक ही शृंखला सघन गोलिकाकार आकार में मुड़ी (तृतीयक संरचना); यह पेशी में O₂ संचित करता है।",
  "a8":"{b} पेप्टाइड आबंध"
 },
 te:{
  "gb.w1":"నీటి లక్షణాలు దాని ధ్రువత, హైడ్రోజన్ బంధాల వల్ల వస్తాయి: సంసంజనం (మొక్క దారువులో నీరు పైకి లాగబడుతుంది, తలతన్యత), అసంజనం (సన్నని గొట్టాల్లో ఎక్కడం), అధిక విశిష్టోష్ణం (సరస్సులు, శరీరాలు నెమ్మదిగా ఉష్ణోగ్రత మారుస్తాయి), ధ్రువ, అయానిక పదార్థాలను కరిగిస్తుంది.",
  "gb.w2":"పాలిమర్లను కట్టడం, విడదీయడం: నిర్జలీకరణ సంశ్లేషణ (సంఘననం) మోనోమర్లను కలిపి ప్రతి బంధానికి ఒక నీటి అణువును విడుదల చేస్తుంది (అమైనో ఆమ్లాలు → ప్రోటీన్, గ్లూకోజ్ → పిండిపదార్థం); జలవిశ్లేషణ నీటిని చేర్చి బంధాలను మళ్ళీ తెంపుతుంది, జీర్ణక్రియలో లాగా.",
  "ex.orange":"🍊 నారింజలో విటమిన్‌లు (మార్కెట్)","ex.sugar":"🍬 చక్కెర = గ్లూకోజ్ + ఫ్రక్టోజ్","ex.peas":"🫛 పచ్చి బఠానీలలో డీఎన్‌ఏ, ఆర్‌ఎన్‌ఏ (పొలం)",
  "ex.build":"💪 చక్కెర నుండి కండర ప్రోటీన్ వరకు (క్రీడ)","c.run":"ఆట తర్వాత రసం","c.path":"చక్కెర పరమాణువులు కొత్త అణువులుగా","c.b1":"గ్లూకోజ్","c.b2":"పైరువేట్ (3 C)","c.b3":"+ నైట్రోజన్","c.b4":"అలనీన్, ఒక అమైనో ఆమ్లం","c.b5":"అమైనో ఆమ్లాలు → ప్రోటీన్","c.b6":"ఇంకా → కొవ్వులు, డీఎన్ఏ రైబోజ్","t4.build":"చక్కెరలోని C, H, O పరమాణువులు శక్తి కోసం మాత్రమే మండవు: కణాలు గ్లూకోజ్‌ను (C₆) పైరువేట్ (C₃), ఎసిటైల్ సమూహాల వంటి చిన్న కార్బన్ ముక్కలుగా విడగొట్టి, నైట్రోజన్ కలిపి (మొక్కలు నేలలోని నైట్రేట్ లేదా అమ్మోనియం నుండి తీసుకుంటాయి; మనం ఆహార ప్రోటీన్ నుండి) అమైనో ఆమ్లాలు తయారు చేస్తాయి, అమైనో ఆమ్లాలను కలిపి ప్రోటీన్లు చేస్తాయి. అవే కార్బన్ ముక్కలు కొవ్వు ఆమ్లాలను, డీఎన్ఏ, ఆర్ఎన్ఏల రైబోజ్ చక్కెరను కూడా నిర్మిస్తాయి.",
  "t4.orange":"విటమిన్‌లు చాలా కొద్ది మొత్తంలో అవసరం, శక్తిని ఇవ్వవు. కొవ్వులో కరిగే A, D, E, K శరీర కొవ్వులో నిల్వ ఉంటాయి; నీటిలో కరిగే B, C నిల్వ ఉండవు, కాబట్టి ఆహారం నుండి క్రమం తప్పక రావాలి. ఒక విటమిన్ లోపం లోపవ్యాధిని కలిగిస్తుంది (విటమిన్ C: స్కర్వీ, D: రికెట్స్). ఇది సాధారణ విజ్ఞానం: ఆరోగ్యంపై ఆందోళన ఉంటే సొంతంగా మందులు వాడకుండా వైద్యుడిని సంప్రదించండి.",
  "t4.sugar":"చక్కెర సుక్రోజ్, ఒక డైశాకరైడ్: α-గ్లూకోజ్, β-ఫ్రక్టోజ్ ఒక నీటి అణువును కోల్పోయి గ్లైకోసైడిక్ బంధంతో (గ్లూకోజ్ C1 – ఫ్రక్టోజ్ C2) కలుస్తాయి. రెండు క్షయకరణ కొనలూ వాడబడతాయి, కాబట్టి సుక్రోజ్ టోలెన్స్, ఫెహ్లింగ్ కారకాలను క్షయకరించదు; ఆమ్లంతో మరిగిస్తే గ్లూకోజ్ + ఫ్రక్టోజ్ (విలోమ చక్కెర) గా విడిపోతుంది.",
  "t4.peas":"బఠానీ ప్రతి కణంలో కేంద్రకామ్లాలు ఉంటాయి — మెండెల్ బఠానీ జన్యువులు వీటితోనే తయారయ్యాయి. డీఎన్‌ఏ (డీఆక్సీరైబోజ్ చక్కెర, క్షారాలు A, G, C, T) జన్యువులను నిల్వచేసే ద్వికుండలి; ఆర్‌ఎన్‌ఏ (రైబోజ్ చక్కెర, T బదులు U) సాధారణంగా ఒకే పోగు, ప్రోటీన్‌ల తయారీకి సాయపడుతుంది.",
  "x1":"కార్బోహైడ్రేట్‌లు: మోనోశాకరైడ్‌లు (గ్లూకోజ్, ఫ్రక్టోజ్), ఒలిగోశాకరైడ్‌లు (సుక్రోజ్, మాల్టోజ్, లాక్టోజ్: 2–10 యూనిట్లు), పాలీశాకరైడ్‌లు (పిండిపదార్థం, సెల్యులోజ్, గ్లైకోజెన్). గ్లూకోజ్ C₆H₁₂O₆ ఆల్డోహెక్సోజ్ (C1 వద్ద –CHO), ఆరు-సభ్యుల వలయంగా మూసుకుంటుంది; ఫ్రక్టోజ్ కీటోహెక్సోజ్ (C2 వద్ద C=O), ఐదు-సభ్యుల వలయం ఏర్పరుస్తుంది. యూనిట్లు గ్లైకోసైడిక్ (C–O–C) బంధాలతో కలుస్తాయి.",
  "x2":"ప్రోటీన్‌లు పెప్టైడ్ బంధాలతో (–CO–NH–) కలిసిన α-అమైనో ఆమ్లాల గొలుసులు. ప్రాథమిక నిర్మాణం: అమైనో ఆమ్లాల క్రమం. ద్వితీయ: హైడ్రోజన్ బంధాలతో నిలిచే α-కుండలి లేదా β-ముడతల పలక. తృతీయ: మొత్తం గొలుసు ముడుచుకోవడం (పీచు లేదా గోళాకార). చతుర్థ: అనేక గొలుసులు కలిసి, హీమోగ్లోబిన్‌లో లాగా. వేడి లేదా ఆమ్లం ముడతను నాశనం చేస్తాయి కానీ పెప్టైడ్ బంధాలను కాదు: స్వభావ వికృతి (ఉడికిన గుడ్డు, విరిగిన పాలు).",
  "x3":"కేంద్రకామ్లాలు న్యూక్లియోటైడ్‌ల గొలుసులు: చక్కెర + ఫాస్ఫేట్ + క్షారం. డీఎన్‌ఏ లో 2-డీఆక్సీరైబోజ్, క్షారాలు A, G, C, T; రెండు పోగులు ద్వికుండలిగా చుట్టుకుంటాయి, A తో T, G తో C జతకడతాయి. ఆర్‌ఎన్‌ఏ లో రైబోజ్, T బదులు U, సాధారణంగా ఒకే పోగు. డీఎన్‌ఏ వంశపారంపర్య సమాచారాన్ని నిల్వచేసి నకలు చేస్తుంది; ఆర్‌ఎన్‌ఏ (m, t, r) ప్రోటీన్‌లను తయారుచేసి దాన్ని అమలు చేస్తుంది.",
  "x4":"హార్మోన్‌లు గ్రంథులు తయారుచేసి రక్తం ద్వారా తీసుకెళ్లే రసాయన దూతలు. కొన్ని ప్రోటీన్‌లు లేదా పెప్టైడ్‌లు (ఇన్సులిన్ రక్త గ్లూకోజ్‌ను నియంత్రిస్తుంది), కొన్ని అమైనో ఆమ్ల ఉత్పన్నాలు (థైరాక్సిన్, అడ్రినలిన్), కొన్ని స్టెరాయిడ్‌లు (ఈస్ట్రోజెన్, టెస్టోస్టిరాన్). విటమిన్‌లు మాత్రం ఆహారం నుండే రావాలి: A, D, E, K కొవ్వులో కరిగేవి, B, C నీటిలో కరిగేవి.",
  "c.orange":"నారింజ: విటమిన్ C","c.tea":"టీలో చక్కెర","c.pea":"బఠానీ కాయ","c.vit":"విటమిన్ → లోపవ్యాధి","c.fs":"కొవ్వులో కరిగే","c.ws":"నీటిలో కరిగే","c.doc":"సాధారణ విజ్ఞానం · ఆరోగ్య సందేహం → వైద్యుడు",
  "c.suc":"సుక్రోజ్ = గ్లూకోజ్ + ఫ్రక్టోజ్","c.glc":"α-గ్లూకోజ్","c.fru":"β-ఫ్రక్టోజ్","c.gly":"గ్లైకోసైడిక్ బంధం C–O–C",
  "c.dna":"డీఎన్‌ఏ ద్వికుండలి: A–T, G–C","c.rna":"ఆర్‌ఎన్‌ఏ నకలు: ఒకే పోగు, T బదులు U","c.pair":"A–T (U) · G–C",
  "vd":"రేచీకటి|బెరిబెరి|పెర్నీషియస్ రక్తహీనత|స్కర్వీ|రికెట్స్|రక్తం ఆలస్యంగా గడ్డకట్టడం",
  "pl":"ఇన్సులిన్|హీమోగ్లోబిన్|మయోగ్లోబిన్",
  "q5":"విటమిన్ {v} లోపంతో ఏ వ్యాధి సంబంధం కలిగి ఉంది, ఆ విటమిన్ కొవ్వులో కరిగేదా నీటిలో కరిగేదా?",
  "s5a":"విటమిన్ {v} {s} విటమిన్.",
  "s5b":"విటమిన్ {v} దీర్ఘకాల లోపం {d} కు దారితీస్తుంది.",
  "a5":"{d} ({s})",
  "q6":"ఒక డీఎన్‌ఏ పోగు {s}. పూరక డీఎన్‌ఏ పోగును, ఇచ్చిన పోగు నుండి నకలైన ఆర్‌ఎన్‌ఏ ను రాయండి.",
  "s6a":"A తో T, G తో C జత: {d}",
  "s6b":"ఆర్‌ఎన్‌ఏ కూడా పూరకమే, కానీ T బదులు U: {r}",
  "a6":"డీఎన్‌ఏ: {d}; ఆర్‌ఎన్‌ఏ: {r}",
  "q7":"{m} g సుక్రోజ్‌ను విలీన ఆమ్లంతో మరిగిస్తారు (గ్లైకోసైడిక్ బంధ జలవిశ్లేషణ). ఎంత గ్లూకోజ్ ఏర్పడుతుంది?",
  "s7b":"n = {m} ÷ 342 = {n} మోల్ సుక్రోజ్",
  "s7c":"ప్రతి సుక్రోజ్ ఒక గ్లూకోజ్ ఇస్తుంది: {n} మోల్ × 180 గ్రా/మోల్ = {g} g",
  "a7":"{g} g గ్లూకోజ్ (అంతే ద్రవ్యరాశి ఫ్రక్టోజ్ కూడా)",
  "q8":"{p} లో {k} పాలీపెప్టైడ్ గొలుసు(లు), మొత్తం {a} అమైనో ఆమ్లాలు ఉన్నాయి. ఎన్ని పెప్టైడ్ బంధాలు ఉంటాయి?",
  "s8.0":"n అమైనో ఆమ్లాల ప్రతి గొలుసులో n − 1 పెప్టైడ్ బంధాలు. ఇన్సులిన్ రెండు గొలుసులు S–S వంతెనలతో కూడా కలిసి ఉంటాయి; ఇది రక్త గ్లూకోజ్‌ను నియంత్రిస్తుంది.",
  "s8.1":"నాలుగు గొలుసులు కలిసి ఉన్నాయి: ఇది చతుర్థ నిర్మాణం. ప్రతి గొలుసు O₂ ను మోసే ఇనుము గల హీమ్ సమూహం చుట్టూ ముడుచుకుంటుంది.",
  "s8.2":"ఒకే గొలుసు దట్టమైన గోళాకారంలో ముడుచుకుంది (తృతీయ నిర్మాణం); ఇది కండరంలో O₂ ను నిల్వచేస్తుంది.",
  "a8":"{b} పెప్టైడ్ బంధాలు"
 },
 ta:{
  "gb.w1":"நீரின் பண்புகள் அதன் முனைவிலிருந்தும் ஹைட்ரஜன் பிணைப்புகளிலிருந்தும் வருகின்றன: ஒட்டிணைவு (தாவரச் சைலத்தில் நீர் மேலே இழுக்கப்படுகிறது, பரப்பு இழுவிசை), ஒட்டுதல் (மெல்லிய குழாய்களில் ஏறுதல்), அதிக தன்வெப்ப ஏற்புத்திறன் (ஏரிகளும் உடலும் மெதுவாக வெப்பநிலை மாறுகின்றன), முனைவுள்ள, அயனிப் பொருள்களைக் கரைக்கிறது.",
  "gb.w2":"பலபடிகளை உருவாக்குதலும் உடைத்தலும்: நீர்நீக்கத் தொகுப்பு (குறுக்கம்) ஒற்றைப்படிகளை இணைத்து ஒவ்வொரு பிணைப்புக்கும் ஒரு நீர் மூலக்கூறை வெளியிடுகிறது (அமினோ அமிலங்கள் → புரதம், குளுக்கோஸ் → ஸ்டார்ச்); நீராற்பகுப்பு நீரைச் சேர்த்துப் பிணைப்புகளை உடைக்கிறது, செரித்தலில் போல.",
  "ex.orange":"🍊 ஆரஞ்சில் வைட்டமின்கள் (சந்தை)","ex.sugar":"🍬 சர்க்கரை = குளுக்கோஸ் + ஃப்ரக்டோஸ்","ex.peas":"🫛 பச்சைப் பட்டாணியில் டிஎன்ஏ, ஆர்என்ஏ (பண்ணை)",
  "ex.build":"💪 சர்க்கரையிலிருந்து தசைப் புரதம் வரை (விளையாட்டு)","c.run":"ஆட்டத்துக்குப் பின் பழச்சாறு","c.path":"சர்க்கரை அணுக்கள் புதிய மூலக்கூறுகளாக","c.b1":"குளுக்கோஸ்","c.b2":"பைருவேட் (3 C)","c.b3":"+ நைட்ரஜன்","c.b4":"அலனின், ஓர் அமினோ அமிலம்","c.b5":"அமினோ அமிலங்கள் → புரதம்","c.b6":"மேலும் → கொழுப்பு, டிஎன்ஏ ரைபோஸ்","t4.build":"சர்க்கரையின் C, H, O அணுக்கள் ஆற்றலுக்காக மட்டும் எரிவதில்லை: செல்கள் குளுக்கோஸை (C₆) பைருவேட் (C₃), அசிட்டைல் தொகுதி போன்ற சிறிய கார்பன் துண்டுகளாக உடைத்து, நைட்ரஜனைச் சேர்த்து (தாவரங்கள் மண்ணின் நைட்ரேட் அல்லது அம்மோனியத்திலிருந்து பெறுகின்றன; நாம் உணவுப் புரதத்திலிருந்து) அமினோ அமிலங்களை உருவாக்கி, அமினோ அமிலங்களை இணைத்துப் புரதங்களை உருவாக்குகின்றன. அதே கார்பன் துண்டுகள் கொழுப்பு அமிலங்களையும் டிஎன்ஏ, ஆர்என்ஏவின் ரைபோஸ் சர்க்கரையையும் உருவாக்குகின்றன.",
  "t4.orange":"வைட்டமின்கள் மிகச் சிறிய அளவில் தேவை, ஆற்றல் தருவதில்லை. கொழுப்பில் கரையும் A, D, E, K உடல் கொழுப்பில் சேமிக்கப்படுகின்றன; நீரில் கரையும் B, C சேமிக்கப்படுவதில்லை, எனவே உணவிலிருந்து தொடர்ந்து கிடைக்க வேண்டும். ஒரு வைட்டமின் குறைபாடு குறைபாட்டு நோயை உண்டாக்கும் (வைட்டமின் C: ஸ்கர்வி, D: ரிக்கெட்ஸ்). இது பொது அறிவியல்: உடல்நலக் கவலை இருந்தால் சுயமாக மருந்து எடுக்காமல் மருத்துவரை அணுகுங்கள்.",
  "t4.sugar":"சர்க்கரை என்பது சுக்ரோஸ், ஓர் இரட்டைச் சர்க்கரை: α-குளுக்கோஸ், β-ஃப்ரக்டோஸ் ஒரு நீர் மூலக்கூறை இழந்து கிளைக்கோசைடு பிணைப்பால் (குளுக்கோஸ் C1 – ஃப்ரக்டோஸ் C2) இணைகின்றன. இரண்டு ஒடுக்கும் முனைகளும் பயன்படுவதால் சுக்ரோஸ் டாலன்ஸ், ஃபெலிங் வினைப்பொருள்களை ஒடுக்குவதில்லை; அமிலத்துடன் கொதிக்கவைத்தால் குளுக்கோஸ் + ஃப்ரக்டோஸ் (தலைகீழ் சர்க்கரை) ஆகப் பிரிகிறது.",
  "t4.peas":"பட்டாணியின் ஒவ்வொரு செல்லிலும் நியூக்ளிக் அமிலங்கள் உள்ளன — மெண்டலின் பட்டாணி ஜீன்கள் இவற்றால் ஆனவை. டிஎன்ஏ (டிஆக்சிரைபோஸ் சர்க்கரை, காரங்கள் A, G, C, T) ஜீன்களைச் சேமிக்கும் இரட்டைச் சுருள்; ஆர்என்ஏ (ரைபோஸ் சர்க்கரை, T க்குப் பதில் U) பொதுவாக ஒற்றை இழை, புரதங்கள் உருவாக உதவுகிறது.",
  "x1":"கார்போஹைட்ரேட்டுகள்: ஒற்றைச் சர்க்கரைகள் (குளுக்கோஸ், ஃப்ரக்டோஸ்), சில சர்க்கரைகள் (சுக்ரோஸ், மால்டோஸ், லாக்டோஸ்: 2–10 அலகுகள்), பல்சர்க்கரைகள் (மாவுச்சத்து, செல்லுலோஸ், கிளைக்கோஜன்). குளுக்கோஸ் C₆H₁₂O₆ ஒரு ஆல்டோஹெக்சோஸ் (C1 இல் –CHO), ஆறு உறுப்பு வளையமாக மூடுகிறது; ஃப்ரக்டோஸ் ஒரு கீட்டோஹெக்சோஸ் (C2 இல் C=O), ஐந்து உறுப்பு வளையம் உருவாக்குகிறது. அலகுகள் கிளைக்கோசைடு (C–O–C) பிணைப்புகளால் இணைகின்றன.",
  "x2":"புரதங்கள் பெப்டைடு பிணைப்புகளால் (–CO–NH–) இணைந்த α-அமினோ அமிலச் சங்கிலிகள். முதல்நிலை அமைப்பு: அமினோ அமிலங்களின் வரிசை. இரண்டாம்நிலை: ஹைட்ரஜன் பிணைப்புகளால் நிலைக்கும் α-சுருள் அல்லது β-மடிப்புத் தாள். மூன்றாம்நிலை: முழுச் சங்கிலியும் மடிதல் (நார் அல்லது கோள வடிவம்). நான்காம்நிலை: பல சங்கிலிகள் சேர்ந்து, ஹீமோகுளோபினில் போல. வெப்பம் அல்லது அமிலம் மடிப்பை அழிக்கிறது, பெப்டைடு பிணைப்புகளை அல்ல: இயல்பிழப்பு (வேகவைத்த முட்டை, திரிந்த பால்).",
  "x3":"நியூக்ளிக் அமிலங்கள் நியூக்ளியோடைடுகளின் சங்கிலிகள்: சர்க்கரை + பாஸ்பேட் + காரம். டிஎன்ஏ வில் 2-டிஆக்சிரைபோஸ், காரங்கள் A, G, C, T; இரண்டு இழைகள் இரட்டைச் சுருளாகச் சுற்றுகின்றன, A–T, G–C இணைகின்றன. ஆர்என்ஏ வில் ரைபோஸ், T க்குப் பதில் U, பொதுவாக ஒற்றை இழை. டிஎன்ஏ மரபுத் தகவலைச் சேமித்து நகலெடுக்கிறது; ஆர்என்ஏ (m, t, r) புரதங்களை உருவாக்கி அதைச் செயல்படுத்துகிறது.",
  "x4":"ஹார்மோன்கள் சுரப்பிகள் உருவாக்கி இரத்தத்தில் கொண்டுசெல்லப்படும் வேதித் தூதர்கள். சில புரதங்கள் அல்லது பெப்டைடுகள் (இன்சுலின் இரத்தக் குளுக்கோஸைக் கட்டுப்படுத்துகிறது), சில அமினோ அமில வழிப்பொருள்கள் (தைராக்சின், அட்ரினலின்), சில ஸ்டீராய்டுகள் (ஈஸ்ட்ரோஜன், டெஸ்டோஸ்டிரோன்). வைட்டமின்கள் உணவிலிருந்தே வர வேண்டும்: A, D, E, K கொழுப்பில் கரைபவை, B, C நீரில் கரைபவை.",
  "c.orange":"ஆரஞ்சு: வைட்டமின் C","c.tea":"தேநீரில் சர்க்கரை","c.pea":"பட்டாணிக் காய்","c.vit":"வைட்டமின் → குறைபாட்டு நோய்","c.fs":"கொழுப்பில் கரையும்","c.ws":"நீரில் கரையும்","c.doc":"பொது அறிவியல் · உடல்நலக் கவலை → மருத்துவர்",
  "c.suc":"சுக்ரோஸ் = குளுக்கோஸ் + ஃப்ரக்டோஸ்","c.glc":"α-குளுக்கோஸ்","c.fru":"β-ஃப்ரக்டோஸ்","c.gly":"கிளைக்கோசைடு பிணைப்பு C–O–C",
  "c.dna":"டிஎன்ஏ இரட்டைச் சுருள்: A–T, G–C","c.rna":"ஆர்என்ஏ நகல்: ஒற்றை இழை, T க்குப் பதில் U","c.pair":"A–T (U) · G–C",
  "vd":"மாலைக்கண் நோய்|பெரிபெரி|பெர்னிஷியஸ் இரத்தசோகை|ஸ்கர்வி|ரிக்கெட்ஸ்|இரத்தம் உறைவது தாமதம்",
  "pl":"இன்சுலின்|ஹீமோகுளோபின்|மையோகுளோபின்",
  "q5":"வைட்டமின் {v} குறைபாட்டுடன் தொடர்புடைய நோய் எது, அந்த வைட்டமின் கொழுப்பில் கரையுமா நீரில் கரையுமா?",
  "s5a":"வைட்டமின் {v} {s} வைட்டமின்.",
  "s5b":"வைட்டமின் {v} நீண்ட காலம் குறைந்தால் {d} ஏற்படுகிறது.",
  "a5":"{d} ({s})",
  "q6":"ஒரு டிஎன்ஏ இழை {s}. நிரப்பு டிஎன்ஏ இழையையும், கொடுத்த இழையிலிருந்து நகலான ஆர்என்ஏ வையும் எழுதுக.",
  "s6a":"A–T, G–C இணைகள்: {d}",
  "s6b":"ஆர்என்ஏ வும் நிரப்புதான், ஆனால் T க்குப் பதில் U: {r}",
  "a6":"டிஎன்ஏ: {d}; ஆர்என்ஏ: {r}",
  "q7":"{m} g சுக்ரோஸ் நீர்த்த அமிலத்துடன் கொதிக்கவைக்கப்படுகிறது (கிளைக்கோசைடு பிணைப்பின் நீராற்பகுப்பு). எவ்வளவு குளுக்கோஸ் உருவாகும்?",
  "s7b":"n = {m} ÷ 342 = {n} மோல் சுக்ரோஸ்",
  "s7c":"ஒவ்வொரு சுக்ரோஸும் ஒரு குளுக்கோஸ் தரும்: {n} மோல் × 180 கி/மோல் = {g} g",
  "a7":"{g} g குளுக்கோஸ் (அதே நிறை ஃப்ரக்டோஸும்)",
  "q8":"{p} இல் {k} பாலிபெப்டைடு சங்கிலி(கள்), மொத்தம் {a} அமினோ அமிலங்கள் உள்ளன. எத்தனை பெப்டைடு பிணைப்புகள் உள்ளன?",
  "s8.0":"n அமினோ அமிலங்கள் உள்ள ஒவ்வொரு சங்கிலியிலும் n − 1 பெப்டைடு பிணைப்புகள். இன்சுலினின் இரண்டு சங்கிலிகளும் S–S பாலங்களாலும் இணைந்துள்ளன; இது இரத்தக் குளுக்கோஸைக் கட்டுப்படுத்துகிறது.",
  "s8.1":"நான்கு சங்கிலிகள் சேர்ந்துள்ளன: இது நான்காம்நிலை அமைப்பு. ஒவ்வொரு சங்கிலியும் O₂ ஐ எடுத்துச்செல்லும் இரும்புள்ள ஹீம் தொகுதியைச் சுற்றி மடிகிறது.",
  "s8.2":"ஒரே சங்கிலி அடர்த்தியான கோள வடிவில் மடிந்துள்ளது (மூன்றாம்நிலை அமைப்பு); இது தசையில் O₂ ஐச் சேமிக்கிறது.",
  "a8":"{b} பெப்டைடு பிணைப்புகள்"
 },
 kn:{
  "gb.w1":"ನೀರಿನ ಗುಣಗಳು ಅದರ ಧ್ರುವೀಯತೆ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಿಂದ ಬರುತ್ತವೆ: ಸಂಸಕ್ತಿ (ಸಸ್ಯದ ದಾರುವಿನಲ್ಲಿ ನೀರು ಮೇಲೆ ಎಳೆಯಲ್ಪಡುತ್ತದೆ, ಮೇಲ್ಮೈ ಒತ್ತಡ), ಅಂಟಿಕೆ (ಕಿರಿದಾದ ಕೊಳವೆಗಳಲ್ಲಿ ಏರುವುದು), ಹೆಚ್ಚಿನ ವಿಶಿಷ್ಟೋಷ್ಣ (ಕೆರೆಗಳು, ದೇಹಗಳು ನಿಧಾನವಾಗಿ ತಾಪ ಬದಲಿಸುತ್ತವೆ), ಧ್ರುವೀಯ ಮತ್ತು ಅಯಾನಿಕ ವಸ್ತುಗಳನ್ನು ಕರಗಿಸುತ್ತದೆ.",
  "gb.w2":"ಬಹುಅಣುಗಳನ್ನು ಕಟ್ಟುವುದು, ಒಡೆಯುವುದು: ನಿರ್ಜಲೀಕರಣ ಸಂಶ್ಲೇಷಣೆ (ಸಾಂದ್ರೀಕರಣ) ಏಕಾಣುಗಳನ್ನು ಜೋಡಿಸಿ ಪ್ರತಿ ಬಂಧಕ್ಕೆ ಒಂದು ನೀರಿನ ಅಣು ಬಿಡುತ್ತದೆ (ಅಮೈನೋ ಆಮ್ಲಗಳು → ಪ್ರೋಟೀನ್, ಗ್ಲೂಕೋಸ್ → ಪಿಷ್ಟ); ಜಲವಿಭಜನೆ ನೀರು ಸೇರಿಸಿ ಬಂಧಗಳನ್ನು ಮತ್ತೆ ಮುರಿಯುತ್ತದೆ, ಜೀರ್ಣಕ್ರಿಯೆಯಂತೆ.",
  "ex.orange":"🍊 ಕಿತ್ತಳೆಯಲ್ಲಿ ಜೀವಸತ್ವಗಳು (ಮಾರುಕಟ್ಟೆ)","ex.sugar":"🍬 ಸಕ್ಕರೆ = ಗ್ಲೂಕೋಸ್ + ಫ್ರಕ್ಟೋಸ್","ex.peas":"🫛 ಹಸಿರು ಬಟಾಣಿಯಲ್ಲಿ ಡಿಎನ್‌ಎ, ಆರ್‌ಎನ್‌ಎ (ಹೊಲ)",
  "ex.build":"💪 ಸಕ್ಕರೆಯಿಂದ ಸ್ನಾಯು ಪ್ರೋಟೀನ್‌ವರೆಗೆ (ಕ್ರೀಡೆ)","c.run":"ಆಟದ ನಂತರ ರಸ","c.path":"ಸಕ್ಕರೆಯ ಪರಮಾಣುಗಳು ಹೊಸ ಅಣುಗಳಾಗಿ","c.b1":"ಗ್ಲೂಕೋಸ್","c.b2":"ಪೈರುವೇಟ್ (3 C)","c.b3":"+ ನೈಟ್ರೋಜನ್","c.b4":"ಅಲನೀನ್, ಒಂದು ಅಮೈನೋ ಆಮ್ಲ","c.b5":"ಅಮೈನೋ ಆಮ್ಲಗಳು → ಪ್ರೋಟೀನ್","c.b6":"ಮತ್ತು → ಕೊಬ್ಬು, ಡಿಎನ್‌ಎ ರೈಬೋಸ್","t4.build":"ಸಕ್ಕರೆಯ C, H, O ಪರಮಾಣುಗಳು ಶಕ್ತಿಗಾಗಿ ಮಾತ್ರ ಉರಿಯುವುದಿಲ್ಲ: ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ (C₆) ಅನ್ನು ಪೈರುವೇಟ್ (C₃), ಅಸಿಟೈಲ್ ಗುಂಪುಗಳಂತಹ ಸಣ್ಣ ಕಾರ್ಬನ್ ತುಂಡುಗಳಾಗಿ ಒಡೆದು, ನೈಟ್ರೋಜನ್ ಸೇರಿಸಿ (ಸಸ್ಯಗಳು ಮಣ್ಣಿನ ನೈಟ್ರೇಟ್ ಅಥವಾ ಅಮೋನಿಯಂನಿಂದ ಪಡೆಯುತ್ತವೆ; ನಾವು ಆಹಾರದ ಪ್ರೋಟೀನ್‌ನಿಂದ) ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಮಾಡಿ, ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಜೋಡಿಸಿ ಪ್ರೋಟೀನ್ ಮಾಡುತ್ತವೆ. ಅದೇ ಕಾರ್ಬನ್ ತುಂಡುಗಳು ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳನ್ನೂ ಡಿಎನ್‌ಎ ಮತ್ತು ಆರ್‌ಎನ್‌ಎಯ ರೈಬೋಸ್ ಸಕ್ಕರೆಯನ್ನೂ ನಿರ್ಮಿಸುತ್ತವೆ.",
  "t4.orange":"ಜೀವಸತ್ವಗಳು ಬಹಳ ಸ್ವಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ಬೇಕು, ಶಕ್ತಿ ನೀಡುವುದಿಲ್ಲ. ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುವ A, D, E, K ದೇಹದ ಕೊಬ್ಬಿನಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತವೆ; ನೀರಿನಲ್ಲಿ ಕರಗುವ B, C ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಆಹಾರದಿಂದ ನಿಯಮಿತವಾಗಿ ಬರಬೇಕು. ಜೀವಸತ್ವದ ಕೊರತೆ ಕೊರತೆ ರೋಗ ಉಂಟುಮಾಡುತ್ತದೆ (ಜೀವಸತ್ವ C: ಸ್ಕರ್ವಿ, D: ರಿಕೆಟ್ಸ್). ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ: ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಚಿಂತೆ ಇದ್ದರೆ ಸ್ವಯಂ ಔಷಧ ಮಾಡದೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.sugar":"ಸಕ್ಕರೆ ಎಂದರೆ ಸುಕ್ರೋಸ್, ಒಂದು ಡೈಸ್ಯಾಕರೈಡ್: α-ಗ್ಲೂಕೋಸ್ ಮತ್ತು β-ಫ್ರಕ್ಟೋಸ್ ಒಂದು ನೀರಿನ ಅಣು ಕಳೆದುಕೊಂಡು ಗ್ಲೈಕೋಸೈಡಿಕ್ ಬಂಧದಿಂದ (ಗ್ಲೂಕೋಸ್ C1 – ಫ್ರಕ್ಟೋಸ್ C2) ಸೇರಿವೆ. ಎರಡೂ ಅಪಕರ್ಷಕ ತುದಿಗಳು ಬಳಕೆಯಾಗುವುದರಿಂದ ಸುಕ್ರೋಸ್ ಟಾಲೆನ್ಸ್, ಫೆಹ್ಲಿಂಗ್ ಕಾರಕಗಳನ್ನು ಅಪಕರ್ಷಿಸುವುದಿಲ್ಲ; ಆಮ್ಲದೊಂದಿಗೆ ಕುದಿಸಿದರೆ ಗ್ಲೂಕೋಸ್ + ಫ್ರಕ್ಟೋಸ್ (ವಿಲೋಮ ಸಕ್ಕರೆ) ಆಗಿ ಒಡೆಯುತ್ತದೆ.",
  "t4.peas":"ಬಟಾಣಿಯ ಪ್ರತಿ ಕೋಶದಲ್ಲೂ ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲಗಳಿವೆ — ಮೆಂಡೆಲ್‌ನ ಬಟಾಣಿ ಜೀನ್‌ಗಳು ಇವುಗಳಿಂದಲೇ ಆಗಿವೆ. ಡಿಎನ್‌ಎ (ಡಿಆಕ್ಸಿರೈಬೋಸ್ ಸಕ್ಕರೆ, ಪ್ರತ್ಯಾಮ್ಲಗಳು A, G, C, T) ಜೀನ್‌ಗಳನ್ನು ಸಂಗ್ರಹಿಸುವ ದ್ವಿಸುರುಳಿ; ಆರ್‌ಎನ್‌ಎ (ರೈಬೋಸ್ ಸಕ್ಕರೆ, T ಬದಲು U) ಸಾಮಾನ್ಯವಾಗಿ ಏಕ ಎಳೆ, ಪ್ರೋಟೀನ್ ತಯಾರಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "x1":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ಗಳು: ಏಕಸಕ್ಕರೆಗಳು (ಗ್ಲೂಕೋಸ್, ಫ್ರಕ್ಟೋಸ್), ಅಲ್ಪಸಕ್ಕರೆಗಳು (ಸುಕ್ರೋಸ್, ಮಾಲ್ಟೋಸ್, ಲ್ಯಾಕ್ಟೋಸ್: 2–10 ಘಟಕಗಳು), ಬಹುಸಕ್ಕರೆಗಳು (ಪಿಷ್ಟ, ಸೆಲ್ಯುಲೋಸ್, ಗ್ಲೈಕೋಜನ್). ಗ್ಲೂಕೋಸ್ C₆H₁₂O₆ ಆಲ್ಡೋಹೆಕ್ಸೋಸ್ (C1 ನಲ್ಲಿ –CHO), ಆರು-ಸದಸ್ಯ ಉಂಗುರವಾಗಿ ಮುಚ್ಚುತ್ತದೆ; ಫ್ರಕ್ಟೋಸ್ ಕೀಟೋಹೆಕ್ಸೋಸ್ (C2 ನಲ್ಲಿ C=O), ಐದು-ಸದಸ್ಯ ಉಂಗುರ ರೂಪಿಸುತ್ತದೆ. ಘಟಕಗಳು ಗ್ಲೈಕೋಸೈಡಿಕ್ (C–O–C) ಬಂಧಗಳಿಂದ ಸೇರುತ್ತವೆ.",
  "x2":"ಪ್ರೋಟೀನ್‌ಗಳು ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳಿಂದ (–CO–NH–) ಸೇರಿದ α-ಅಮೈನೋ ಆಮ್ಲಗಳ ಸರಪಳಿಗಳು. ಪ್ರಾಥಮಿಕ ರಚನೆ: ಅಮೈನೋ ಆಮ್ಲಗಳ ಕ್ರಮ. ದ್ವಿತೀಯ: ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಿಂದ ನಿಲ್ಲುವ α-ಸುರುಳಿ ಅಥವಾ β-ಮಡಿಕೆ ಹಾಳೆ. ತೃತೀಯ: ಇಡೀ ಸರಪಳಿ ಮಡಿಚಿಕೊಳ್ಳುವುದು (ನಾರಿನ ಅಥವಾ ಗೋಳಾಕಾರ). ಚತುರ್ಥ: ಹಲವು ಸರಪಳಿಗಳು ಒಟ್ಟಿಗೆ, ಹಿಮೋಗ್ಲೋಬಿನ್‌ನಲ್ಲಿರುವಂತೆ. ಶಾಖ ಅಥವಾ ಆಮ್ಲ ಮಡಿಕೆಯನ್ನು ನಾಶಮಾಡುತ್ತವೆ, ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳನ್ನಲ್ಲ: ಸ್ವಭಾವನಾಶ (ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ, ಒಡೆದ ಹಾಲು).",
  "x3":"ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲಗಳು ನ್ಯೂಕ್ಲಿಯೋಟೈಡ್‌ಗಳ ಸರಪಳಿಗಳು: ಸಕ್ಕರೆ + ಫಾಸ್ಫೇಟ್ + ಪ್ರತ್ಯಾಮ್ಲ. ಡಿಎನ್‌ಎ ಯಲ್ಲಿ 2-ಡಿಆಕ್ಸಿರೈಬೋಸ್, ಪ್ರತ್ಯಾಮ್ಲಗಳು A, G, C, T; ಎರಡು ಎಳೆಗಳು ದ್ವಿಸುರುಳಿಯಾಗಿ ಸುತ್ತುತ್ತವೆ, A–T, G–C ಜೋಡಿಯಾಗುತ್ತವೆ. ಆರ್‌ಎನ್‌ಎ ಯಲ್ಲಿ ರೈಬೋಸ್, T ಬದಲು U, ಸಾಮಾನ್ಯವಾಗಿ ಏಕ ಎಳೆ. ಡಿಎನ್‌ಎ ಆನುವಂಶಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ ನಕಲಿಸುತ್ತದೆ; ಆರ್‌ಎನ್‌ಎ (m, t, r) ಪ್ರೋಟೀನ್ ತಯಾರಿಸಿ ಅದನ್ನು ಜಾರಿಗೊಳಿಸುತ್ತದೆ.",
  "x4":"ಹಾರ್ಮೋನುಗಳು ಗ್ರಂಥಿಗಳು ತಯಾರಿಸಿ ರಕ್ತದಲ್ಲಿ ಸಾಗುವ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳು. ಕೆಲವು ಪ್ರೋಟೀನ್ ಅಥವಾ ಪೆಪ್ಟೈಡ್‌ಗಳು (ಇನ್ಸುಲಿನ್ ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ), ಕೆಲವು ಅಮೈನೋ ಆಮ್ಲ ಉತ್ಪನ್ನಗಳು (ಥೈರಾಕ್ಸಿನ್, ಅಡ್ರಿನಲಿನ್), ಕೆಲವು ಸ್ಟೀರಾಯ್ಡ್‌ಗಳು (ಈಸ್ಟ್ರೋಜನ್, ಟೆಸ್ಟೋಸ್ಟಿರೋನ್). ಜೀವಸತ್ವಗಳು ಆಹಾರದಿಂದಲೇ ಬರಬೇಕು: A, D, E, K ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುವವು, B, C ನೀರಿನಲ್ಲಿ ಕರಗುವವು.",
  "c.orange":"ಕಿತ್ತಳೆ: ಜೀವಸತ್ವ C","c.tea":"ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ","c.pea":"ಬಟಾಣಿ ಕಾಯಿ","c.vit":"ಜೀವಸತ್ವ → ಕೊರತೆ ರೋಗ","c.fs":"ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುವ","c.ws":"ನೀರಿನಲ್ಲಿ ಕರಗುವ","c.doc":"ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ · ಆರೋಗ್ಯ ಚಿಂತೆ → ವೈದ್ಯರು",
  "c.suc":"ಸುಕ್ರೋಸ್ = ಗ್ಲೂಕೋಸ್ + ಫ್ರಕ್ಟೋಸ್","c.glc":"α-ಗ್ಲೂಕೋಸ್","c.fru":"β-ಫ್ರಕ್ಟೋಸ್","c.gly":"ಗ್ಲೈಕೋಸೈಡಿಕ್ ಬಂಧ C–O–C",
  "c.dna":"ಡಿಎನ್‌ಎ ದ್ವಿಸುರುಳಿ: A–T, G–C","c.rna":"ಆರ್‌ಎನ್‌ಎ ನಕಲು: ಏಕ ಎಳೆ, T ಬದಲು U","c.pair":"A–T (U) · G–C",
  "vd":"ಇರುಳುಗುರುಡು|ಬೆರಿಬೆರಿ|ಪರ್ನಿಶಿಯಸ್ ರಕ್ತಹೀನತೆ|ಸ್ಕರ್ವಿ|ರಿಕೆಟ್ಸ್|ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವುದು ತಡ",
  "pl":"ಇನ್ಸುಲಿನ್|ಹಿಮೋಗ್ಲೋಬಿನ್|ಮಯೋಗ್ಲೋಬಿನ್",
  "q5":"ಜೀವಸತ್ವ {v} ಕೊರತೆಗೆ ಸಂಬಂಧಿಸಿದ ರೋಗ ಯಾವುದು, ಆ ಜೀವಸತ್ವ ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುವುದೇ ನೀರಿನಲ್ಲಿ ಕರಗುವುದೇ?",
  "s5a":"ಜೀವಸತ್ವ {v} {s} ಜೀವಸತ್ವ.",
  "s5b":"ಜೀವಸತ್ವ {v} ದೀರ್ಘಕಾಲ ಕೊರತೆಯಾದರೆ {d} ಉಂಟಾಗುತ್ತದೆ.",
  "a5":"{d} ({s})",
  "q6":"ಒಂದು ಡಿಎನ್‌ಎ ಎಳೆ {s}. ಪೂರಕ ಡಿಎನ್‌ಎ ಎಳೆ ಮತ್ತು ಕೊಟ್ಟ ಎಳೆಯಿಂದ ನಕಲಾದ ಆರ್‌ಎನ್‌ಎ ಬರೆಯಿರಿ.",
  "s6a":"A–T, G–C ಜೋಡಿ: {d}",
  "s6b":"ಆರ್‌ಎನ್‌ಎ ಕೂಡ ಪೂರಕ, ಆದರೆ T ಬದಲು U: {r}",
  "a6":"ಡಿಎನ್‌ಎ: {d}; ಆರ್‌ಎನ್‌ಎ: {r}",
  "q7":"{m} g ಸುಕ್ರೋಸ್ ಅನ್ನು ಸಾರರಹಿತ ಆಮ್ಲದೊಂದಿಗೆ ಕುದಿಸಲಾಗುತ್ತದೆ (ಗ್ಲೈಕೋಸೈಡಿಕ್ ಬಂಧದ ಜಲವಿಭಜನೆ). ಎಷ್ಟು ಗ್ಲೂಕೋಸ್ ಉಂಟಾಗುತ್ತದೆ?",
  "s7b":"n = {m} ÷ 342 = {n} ಮೋಲ್ ಸುಕ್ರೋಸ್",
  "s7c":"ಪ್ರತಿ ಸುಕ್ರೋಸ್ ಒಂದು ಗ್ಲೂಕೋಸ್ ನೀಡುತ್ತದೆ: {n} ಮೋಲ್ × 180 ಗ್ರಾಂ/ಮೋಲ್ = {g} g",
  "a7":"{g} g ಗ್ಲೂಕೋಸ್ (ಅಷ್ಟೇ ರಾಶಿಯ ಫ್ರಕ್ಟೋಸ್ ಕೂಡ)",
  "q8":"{p} ನಲ್ಲಿ {k} ಪಾಲಿಪೆಪ್ಟೈಡ್ ಸರಪಳಿ(ಗಳು), ಒಟ್ಟು {a} ಅಮೈನೋ ಆಮ್ಲಗಳಿವೆ. ಎಷ್ಟು ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳಿವೆ?",
  "s8.0":"n ಅಮೈನೋ ಆಮ್ಲಗಳ ಪ್ರತಿ ಸರಪಳಿಯಲ್ಲಿ n − 1 ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು. ಇನ್ಸುಲಿನ್‌ನ ಎರಡು ಸರಪಳಿಗಳು S–S ಸೇತುವೆಗಳಿಂದಲೂ ಸೇರಿವೆ; ಇದು ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ.",
  "s8.1":"ನಾಲ್ಕು ಸರಪಳಿಗಳು ಒಟ್ಟಿಗೆ: ಇದು ಚತುರ್ಥ ರಚನೆ. ಪ್ರತಿ ಸರಪಳಿ O₂ ಒಯ್ಯುವ ಕಬ್ಬಿಣಯುಕ್ತ ಹೀಮ್ ಗುಂಪಿನ ಸುತ್ತ ಮಡಿಚಿಕೊಂಡಿದೆ.",
  "s8.2":"ಒಂದೇ ಸರಪಳಿ ದಟ್ಟ ಗೋಳಾಕಾರದಲ್ಲಿ ಮಡಿಚಿದೆ (ತೃತೀಯ ರಚನೆ); ಇದು ಸ್ನಾಯುವಿನಲ್ಲಿ O₂ ಸಂಗ್ರಹಿಸುತ್ತದೆ.",
  "a8":"{b} ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು"
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:53, short:"E = 17·C + 17·P + 37·F",
hint:["mass"],
route:[{re:'glycosid|glucos[ií]dic|disacchar|disac[aá]rid|nucleic acid|[aá]cidos? nucleic|nucleotide|nucle[oó]tido|scurvy|escorbuto|rickets|raquitismo|night blindness|ceguera nocturna|deficiency disease|biomolec|macronutri|food label|nutrition (label|facts)|\\bkcal\\b|kilocal|fatty acids?|glycerol|triglycerid|starch test|biuret|peptide bond|biomolécul|etiqueta nutricional|información nutricional|ácidos? graso|glicerol|enlace peptídico|prueba del almidón', kw:'bm', s:10}],   // beats digestion and enzymes (starch, iodine)
formula:'E = 17 × C + 17 × P + 37 × F  (kJ)',
params:{ c:{l:'p.c',u:'g',min:0,max:200,step:0.5}, p:{l:'p.p',u:'g',min:0,max:100,step:0.5}, f:{l:'p.f',u:'g',min:0,max:100,step:0.5} },
examples:[
  {id:'label',set:{c:68,p:7,f:20}},
  {id:'egg',set:{c:0.5,p:6.5,f:5}},
  {id:'starch',set:{c:17,p:2,f:0}},
  {id:'oil',set:{c:0,p:0,f:14}},
  {id:'orange',set:{c:12,p:0.9,f:0.1}},
  {id:'sugar',set:{c:10,p:0,f:0}},
  {id:'peas',set:{c:14.5,p:5.4,f:0.4}},
  {id:'build',set:{c:30,p:10,f:2}}
],
calc(p){ const c=num(p.c), pr=num(p.p), f=num(p.f), E=en(c,pr,f), K=kc(c,pr,f), s=x=>E>0?x/E*100:0;
  return {c,pr,f,E,K,sc:s(17*c),sp:s(17*pr),sf:s(37*f)}; },
vals(p,r,ex){ return [[tx('v.e'),fmt(r.E)+' kJ'],[tx('v.k'),tx('u.kcal',{k:fmt(r.K)})],[tx('v.sc'),fmt(r.sc,1)+' %'],[tx('v.sp'),fmt(r.sp,1)+' %'],[tx('v.sf'),fmt(r.sf,1)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const c=fmt(r.c), pr=fmt(r.pr), f=fmt(r.f), out=[], S=(k,v)=>tx('sw.'+k,v), v={c,pr,f};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+ex.id,v));
  out.push(S('idea'));
  if(r.E<=0) out.push(S('none'));
  else { out.push(S('sum',{c,pr,f,E:fmt(r.E),K:fmt(r.K)}));
    out.push(r.f<=0?S('noFat'):r.sf>=99.95?S('allFat'):S('fatPart',{s:fmt(r.sf,1)})); }
  if(['orange','sugar','peas','build','egg','starch'].includes(ex.id)) out.push(S('x_'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{c:fmt(r.c),p:fmt(r.pr),f:fmt(r.f),e:fmt(r.E),k:fmt(r.K)}),r.E>0?tx('t2',{s:fmt(r.sf,1)}):tx('t2z'),tx('t3'),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,420,370,14); c.fill(); rr(c,734,16,210,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting
  if(XEX[ex.id]) xLeft(c,r,t,ex,g);
  else if(ex.id==='label'){ c.fillStyle='#8d6e63'; rr(c,56,70,190,250,10); c.fill(); c.fillStyle='#fff8e1'; rr(c,72,110,158,170,6); c.fill();
    [[r.c,COL.c],[r.pr,COL.p],[r.f,COL.f]].forEach(([v,col],i)=>{ const y=140+i*48, w=clamp(v/100,0,1)*100*g; c.fillStyle='#e0e0e0'; c.fillRect(84,y,100,20); c.fillStyle=col; c.fillRect(84,y,w,20);
      c.fillStyle='#3e2723'; c.font='800 14px '+CF; c.fillText(fmt(v)+' g',208,y+10,44); });
    for(let k=0;k<3;k++){ c.fillStyle='#d7a86e'; c.beginPath(); c.arc(90+k*60,92,14,0,7); c.fill(); } label(c,tx('c.label'),151,350,THEME.ink,15); }
  else if(ex.id==='egg'){ c.fillStyle='#455a64'; c.fillRect(50,290,200,14); for(let k=0;k<4;k++){ c.fillStyle='rgba(255,112,67,'+(0.5+0.4*Math.sin(t*6+k))+')'; c.beginPath(); c.moveTo(80+k*40,290); c.lineTo(92+k*40,265-6*Math.sin(t*5+k)); c.lineTo(104+k*40,290); c.fill(); }
    c.fillStyle='#37474f'; c.beginPath(); c.ellipse(151,240,100,26,0,0,7); c.fill(); c.fillRect(246,232,40,10);
    const w=g; c.fillStyle='rgba('+Math.round(220+35*w)+','+Math.round(230+25*w)+','+Math.round(220+35*w)+','+(0.35+0.6*w)+')'; c.beginPath(); c.ellipse(151,234,70,18,0,0,7); c.fill();
    c.fillStyle='#ffb300'; c.beginPath(); c.arc(156,230,15,0,7); c.fill(); label(c,tx('c.egg'),151,350,THEME.ink,15); }
  else if(ex.id==='starch'){ c.fillStyle='#fff3c4'; c.beginPath(); c.ellipse(151,250,90,40,0,0,7); c.fill(); c.strokeStyle='#c8a95a'; c.lineWidth=4; c.stroke();
    c.fillStyle='#8d6e63'; c.fillRect(144,60,14,70); c.fillStyle='#a1887f'; c.beginPath(); c.arc(151,58,14,0,7); c.fill();
    const s=(t%3)/3, dy=t>=999?1:s; c.fillStyle='#a0522d'; if(dy<0.6){ c.beginPath(); c.arc(151,140+dy/0.6*100,7,0,7); c.fill(); }
    const dark=clamp(r.sc/100,0,1)*(r.c>0?1:0)*(t>=999?1:clamp((s-0.6)/0.3,0,1)); c.fillStyle='rgba(161,82,45,0.85)'; c.beginPath(); c.ellipse(151,250,30,14,0,0,7); c.fill();
    c.fillStyle='rgba(26,35,126,'+(0.95*dark)+')'; c.beginPath(); c.ellipse(151,250,30,14,0,0,7); c.fill(); label(c,tx(r.c>0?'c.blue':'c.brown'),151,310,r.c>0?THEME.vel:THEME.fric,14); label(c,tx('c.lab'),151,350,THEME.ink,15); }
  else { c.fillStyle='#ffe082'; c.globalAlpha=0.9; rr(c,60,90,50,150,10); c.fill(); c.globalAlpha=1; c.fillStyle='#ffb300'; c.fillRect(60,170,50,70); c.fillStyle='#795548'; c.fillRect(72,72,26,20);
    c.fillStyle='#424242'; c.beginPath(); c.arc(190,250,70,0,Math.PI); c.fill(); c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(190,252,62,12,0,0,7); c.fill();
    for(let k=0;k<8;k++){ const s=((t*0.8+k/8)%1); c.strokeStyle='rgba(255,255,255,'+(0.8*(1-s))+')'; c.lineWidth=2; c.beginPath(); c.arc(140+k*14,250-s*14,3+3*s,0,7); c.stroke(); }
    c.fillStyle='#ef6c00'; c.fillRect(120,322,140,10); label(c,tx('c.oil'),151,350,THEME.ink,15); }
  if(XEX[ex.id]) xMid(c,r,t,ex,g); else {
  // the building blocks: glucose → starch, amino acids → protein chain, glycerol + 3 fatty acids → fat
  label(c,tx('c.blocks'),510,36,THEME.ink,15);
  const nC=Math.round(clamp(r.c/6,0,12)), nP=Math.round(clamp(r.pr/4,0,12)), nF=Math.round(clamp(r.f/8,0,5));
  label(c,tx('c.carb'),510,72,COL.c,14);
  for(let k=0;k<nC;k++){ const join=g, x=330+k*(30+12*(1-join))+((t*7+k*11)%5)*(1-join), y=118; c.fillStyle=COL.c; c.beginPath(); for(let a=0;a<6;a++) c.lineTo(x+13*Math.cos(a*1.047),y+13*Math.sin(a*1.047)); c.fill(); if(k&&join>0.95){ c.strokeStyle=COL.c; c.lineWidth=3; c.beginPath(); c.moveTo(x-17,y); c.lineTo(x-13,y); c.stroke(); } }
  if(!nC) label(c,'0',510,118,THEME.muted,14);
  label(c,tx('c.prot'),510,160,COL.p,14);
  const pc=['#e57373','#ba68c8','#64b5f6','#81c784','#f06292','#4db6ac'];
  for(let k=0;k<nP;k++){ const amp=ex.id==='egg'?14*(1-g)+3:14, x=330+k*31, y=208+amp*Math.sin(k*1.3+t*2); if(k){ const y0=208+amp*Math.sin((k-1)*1.3+t*2); c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(x-31,y0); c.lineTo(x,y); c.stroke(); }
    c.fillStyle=pc[k%6]; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); }
  if(!nP) label(c,'0',510,208,THEME.muted,14);
  label(c,tx('c.fat'),510,256,COL.f,14);
  for(let k=0;k<nF;k++){ const x=328+k*76, y=290; c.fillStyle='#a1887f'; c.fillRect(x,y,10,58); c.strokeStyle=COL.f; c.lineWidth=4;
    for(let j=0;j<3;j++){ c.beginPath(); for(let s=0;s<6;s++) c.lineTo(x+12+s*9,y+8+j*20+(s%2?5:-1)+Math.sin(t*3+k+j)*1.5*(1-g)); c.stroke(); } }
  if(!nF) label(c,'0',510,316,THEME.muted,14);
  }
  // energy bar (kJ), stacked by source
  label(c,tx('c.energy'),839,36,THEME.ink,15);
  const top=70, bot=330, Hh=(bot-top)*clamp(r.E/2000,0,1)*g; let y=bot;
  [[r.sf,COL.f],[r.sp,COL.p],[r.sc,COL.c]].forEach(([s,col])=>{ const h=Hh*s/100; c.fillStyle=col; c.fillRect(800,y-h,78,h); y-=h; });
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(800,top,78,bot-top);
  label(c,fmt(r.E)+' kJ',839,362,THEME.gold,16);
  // cards
  const cards=[[tx('v.e'),fmt(r.E)+' kJ',THEME.ink],[tx('v.sc'),fmt(r.sc,1)+' %',COL.c],[tx('v.sp'),fmt(r.sp,1)+' %',COL.p],[tx('v.sf'),fmt(r.sf,1)+' %',COL.f]];
  cards.forEach(([a,b,col],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i?col:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{c:fmt(r.c),p:fmt(r.pr),f:fmt(r.f)}),
    steps:['E = 17 × C + 17 × P + 37 × F',`E = 17 × ${fmt(r.c)} + 17 × ${fmt(r.pr)} + 37 × ${fmt(r.f)} = ${fmt(r.E)} kJ`,tx('s1c',{c:fmt(r.c),p:fmt(r.pr),f:fmt(r.f),k:fmt(r.K)})],
    ans:tx('a1',{e:fmt(r.E),k:fmt(r.K)})};
  const A=pick([[30,5,10],[20,10,5],[50,8,2],[10,20,10],[40,4,6]]), EA=en(...A);
  const q2={q:tx('q2',{c:A[0],p:A[1],f:A[2]}),steps:['E = 17 × C + 17 × P + 37 × F',`17 × ${A[0]} + 17 × ${A[1]} + 37 × ${A[2]} = ${EA} kJ`],ans:EA+' kJ'};
  const B=pick([[10,5,10],[25,5,5],[5,10,15],[60,6,4]]), EB=en(...B), FB=37*B[2]/EB*100;
  const q3={q:tx('q3',{c:B[0],p:B[1],f:B[2]}),steps:[`E = 17 × ${B[0]} + 17 × ${B[1]} + 37 × ${B[2]} = ${EB} kJ`,`37 × ${B[2]} ÷ ${EB} × 100 = ${fmt(FB,1)} %`],ans:fmt(FB,1)+' %'};
  const N=pick([10,25,51,100,150]), kind=pick(['p','s']), b=N-1;
  const q4={q:tx('q4'+kind,{n:N}),steps:[tx('s4a',{n:N,b}),tx('s4b',{b})],ans:tx('a4',{b})};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW, low=x.raw.toLowerCase(), pos=[], gw=KW.gram||[];
  [['c',KW.cw],['p',KW.pw],['f',KW.fw]].forEach(([k,l])=>(l||[]).forEach(w=>{ let i=low.indexOf(w); while(i>=0){ if(!/[a-záéíóúñ]/.test(low[i-1]||'')) pos.push([i,k,w.length]); i=low.indexOf(w,i+1); } }));
  // the words after a number, without its unit and "of"/"de"
  const aft=n=>{ let a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''); const g=gw.find(w=>a.startsWith(w)); if(g) a=a.slice(g.length).replace(/^[^\s,;:.]*\s*/,''); else a=a.replace(/^(g|grams?|gramos?)\b\s*/,''); return a.replace(/^(of|de)\s+/,''); };
  const ms=nums.filter(n=>n.kind==='mass'||(!n.kind&&gw.some(w=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').startsWith(w)))); if(!ms.length||!pos.length) return;
  const fw=[...(KW.cw||[]),...(KW.pw||[]),...(KW.fw||[])], wordAfter=fw.some(w=>aft(ms[0]).startsWith(w)); let k0=0;
  ms.forEach(n=>{ let best=null, bd=1e9; pos.forEach(([i,k,L])=>{ const d=wordAfter?i-n.at:n.at-(i+L); if(d>=0&&d<bd){ bd=d; best=k; } });
    const k=best||['c','p','f'][Math.min(2,k0++)]; if(n.kind==='mass') setP(k,n.v*n.f*1000); else { setP(k,n.v); n.kind='used'; } }); },
tests:[
  ["en","biscuit packet food label: 68 g carbohydrate, 7 g protein, 20 g fat","label",{"c":68,"p":7,"f":20}],
  ["en","one boiled egg has 6.5 g protein, 5 g fat and 0.5 g carbohydrate","egg",{"c":0.5,"p":6.5,"f":5}],
  ["en","starch test on a potato slice: 17 g carbohydrate, 2 g protein","starch",{"c":17,"p":2,"f":0}],
  ["en","a tablespoon of cooking oil: 14 g of fat","oil",{"c":0,"p":0,"f":14}],
  ["es","etiqueta nutricional de galletas: 68 g de carbohidratos, 7 g de proteína, 20 g de grasa","label",{"c":68,"p":7,"f":20}],
  ["es","una cucharada de aceite de cocina: 14 g de grasa, sin carbohidratos ni proteínas","oil",{"c":0,"p":0,"f":14}],
  ["hi","उबला अंडा: प्रोटीन 6.5 ग्राम, वसा 5 ग्राम, कार्बोहाइड्रेट 0.5 ग्राम","egg",{"c":0.5,"p":6.5,"f":5}],
  ["hi","खाना पकाने का तेल, एक चम्मच: वसा 14 ग्राम","oil",{"c":0,"p":0,"f":14}],
  ["te","బిస్కెట్ ప్యాకెట్ పోషకాహార లేబుల్: కార్బోహైడ్రేట్ 68 గ్రాములు, ప్రోటీన్ 7 గ్రాములు, కొవ్వు 20 గ్రాములు","label",{"c":68,"p":7,"f":20}],
  ["te","బంగాళదుంప ముక్కపై పిండిపదార్థ పరీక్ష: కార్బోహైడ్రేట్ 17 గ్రాములు, ప్రోటీన్ 2 గ్రాములు","starch",{"c":17,"p":2,"f":0}],
  ["ta","வேகவைத்த முட்டை: புரதம் 6.5 கிராம், கொழுப்பு 5 கிராம், கார்போஹைட்ரேட் 0.5 கிராம்","egg",{"c":0.5,"p":6.5,"f":5}],
  ["ta","சமையல் எண்ணெய் ஒரு கரண்டி: கொழுப்பு 14 கிராம்","oil",{"c":0,"p":0,"f":14}],
  ["kn","ಆಲೂಗಡ್ಡೆ ತುಂಡಿನ ಮೇಲೆ ಪಿಷ್ಟ ಪರೀಕ್ಷೆ: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 17 ಗ್ರಾಂ, ಪ್ರೋಟೀನ್ 2 ಗ್ರಾಂ","starch",{"c":17,"p":2,"f":0}],
  ["kn","ಬಿಸ್ಕತ್ ಪೊಟ್ಟಣದ ಪೋಷಕಾಂಶ ಲೇಬಲ್: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 68 ಗ್ರಾಂ, ಪ್ರೋಟೀನ್ 7 ಗ್ರಾಂ, ಕೊಬ್ಬು 20 ಗ್ರಾಂ","label",{"c":68,"p":7,"f":20}],
  ["en","an orange has vitamin C against scurvy: 12 g carbohydrate, 0.9 g protein","orange",{"c":12,"p":0.9,"f":0.1}],
  ["en","glycosidic link: sucrose is glucose + fructose, 10 g of sugar cubes","sugar",{"c":10,"p":0,"f":0}],
  ["en","nucleic acids DNA and RNA in green peas: 14.5 g carbohydrate, 5.4 g protein","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["es","una naranja tiene vitamina C contra el escorbuto: 12 g de carbohidratos","orange",{"c":12,"p":0.9,"f":0.1}],
  ["es","enlace glucosídico: la sacarosa es glucosa y fructosa, 10 g","sugar",{"c":10,"p":0,"f":0}],
  ["es","ácidos nucleicos en guisantes verdes: 5.4 g de proteína","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["hi","संतरे में विटामिन C, स्कर्वी से बचाव: कार्बोहाइड्रेट 12 ग्राम","orange",{"c":12,"p":0.9,"f":0.1}],
  ["hi","ग्लाइकोसाइडी बंधन: सुक्रोस में ग्लूकोज़ और फ्रक्टोज़, 10 ग्राम","sugar",{"c":10,"p":0,"f":0}],
  ["hi","हरी मटर में न्यूक्लिक अम्ल: प्रोटीन 5.4 ग्राम","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["te","నారింజలో విటమిన్ C, స్కర్వీ నివారణ: కార్బోహైడ్రేట్ 12 గ్రాములు","orange",{"c":12,"p":0.9,"f":0.1}],
  ["te","గ్లైకోసైడిక్ బంధం: సుక్రోజ్‌లో గ్లూకోజ్, ఫ్రక్టోజ్ 10 గ్రాములు","sugar",{"c":10,"p":0,"f":0}],
  ["te","పచ్చి బఠానీలలో కేంద్రకామ్లాలు: ప్రోటీన్ 5.4 గ్రాములు","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["ta","ஆரஞ்சில் வைட்டமின் C, ஸ்கர்வி தடுப்பு: கார்போஹைட்ரேட் 12 கிராம்","orange",{"c":12,"p":0.9,"f":0.1}],
  ["ta","கிளைக்கோசைடு பிணைப்பு: சுக்ரோஸில் குளுக்கோஸ், ஃப்ரக்டோஸ் 10 கிராம்","sugar",{"c":10,"p":0,"f":0}],
  ["ta","பச்சைப் பட்டாணியில் நியூக்ளிக் அமிலங்கள்: புரதம் 5.4 கிராம்","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["kn","ಕಿತ್ತಳೆಯಲ್ಲಿ ಜೀವಸತ್ವ C, ಸ್ಕರ್ವಿ ತಡೆ: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 12 ಗ್ರಾಂ","orange",{"c":12,"p":0.9,"f":0.1}],
  ["kn","ಗ್ಲೈಕೋಸೈಡಿಕ್ ಬಂಧ: ಸುಕ್ರೋಸ್‌ನಲ್ಲಿ ಗ್ಲೂಕೋಸ್, ಫ್ರಕ್ಟೋಸ್ 10 ಗ್ರಾಂ","sugar",{"c":10,"p":0,"f":0}],
  ["kn","ಹಸಿರು ಬಟಾಣಿಯಲ್ಲಿ ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲಗಳು: ಪ್ರೋಟೀನ್ 5.4 ಗ್ರಾಂ","peas",{"c":14.5,"p":5.4,"f":0.4}],
  ["en","how sugar atoms are rebuilt into amino acids and muscle protein: snack of 30 g carbohydrate, 10 g protein, 2 g fat","build",{"c":30,"p":10,"f":2}],
  ["es","del azúcar a los aminoácidos y la proteína muscular: 30 g de carbohidratos, 10 g de proteína, 2 g de grasa","build",{"c":30,"p":10,"f":2}],
  ["hi","शर्करा से अमीनो अम्ल और पेशी प्रोटीन: कार्बोहाइड्रेट 30 ग्राम, प्रोटीन 10 ग्राम, वसा 2 ग्राम","build",{"c":30,"p":10,"f":2}],
  ["te","చక్కెర నుండి అమైనో ఆమ్లాలు, కండర ప్రోటీన్: కార్బోహైడ్రేట్ 30 గ్రాములు, ప్రోటీన్ 10 గ్రాములు, కొవ్వు 2 గ్రాములు","build",{"c":30,"p":10,"f":2}],
  ["ta","சர்க்கரையிலிருந்து அமினோ அமிலங்கள், தசைப் புரதம்: கார்போஹைட்ரேட் 30 கிராம், புரதம் 10 கிராம், கொழுப்பு 2 கிராம்","build",{"c":30,"p":10,"f":2}],
  ["kn","ಸಕ್ಕರೆಯಿಂದ ಅಮೈನೋ ಆಮ್ಲಗಳು, ಸ್ನಾಯು ಪ್ರೋಟೀನ್: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 30 ಗ್ರಾಂ, ಪ್ರೋಟೀನ್ 10 ಗ್ರಾಂ, ಕೊಬ್ಬು 2 ಗ್ರಾಂ","build",{"c":30,"p":10,"f":2}]
],
i18n:addX({
 en:{
   "sw.ex_label":"A biscuit label lists what 100 g of biscuits hold: {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_egg":"One egg holds about {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_starch":"A portion of potato (tested for starch in the lab) holds {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_oil":"A spoonful of cooking oil holds {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_orange":"An orange holds {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_sugar":"The sugar stirred into a cup of tea holds {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_peas":"A portion of green peas holds {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.ex_build":"A drink and snack after a match hold {c} g (grams) of carbohydrate, {pr} g of protein and {f} g of fat.","sw.idea":"Food is built from a few kinds of big molecules: <b>carbohydrates</b> (sugars and starch), <b>proteins</b> and <b>fats</b>. Your body breaks them down for energy. One gram of carbohydrate or protein gives 17 kJ (kilojoules: units of energy); one gram of fat gives 37 kJ.","sw.none":"There is no carbohydrate, protein or fat, so <b>no energy</b>. Water, vitamins and minerals are needed, but give no energy.","sw.sum":"Add it up: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, about {K} kcal (the \"calories\" on food labels).","sw.noFat":"There is no fat here, so all the energy comes from carbohydrate and protein.","sw.allFat":"All of this energy comes from fat.","sw.fatPart":"Fat gives {s}% of that energy. Gram for gram, fat holds more than twice as much energy as the others.","sw.x_orange":"Vitamins (like vitamin C in oranges) are needed only in tiny amounts and give no energy. Health worries: see a doctor.","sw.x_sugar":"Table sugar is two small sugars, glucose and fructose, joined together.","sw.x_peas":"Every pea cell also holds DNA, the molecule genes are made of; it is not counted as food energy.","sw.x_build":"The body can also rebuild sugar atoms into amino acids, the blocks of muscle protein.","sw.x_egg":"Cooking makes the egg's protein chains unfold and tangle, so the white turns solid.","sw.x_starch":"In the lab, brown iodine turns blue-black when starch is there (never taste lab samples).","sw.try":"Try it: drag the fat slider up and watch the yellow part of the energy bar grow faster than the others.",
  "x5":"Chemical analysis of living tissue (grind it in trichloroacetic acid): the acid-soluble pool holds small primary metabolites (sugars, amino acids, nucleotides, fatty acids) used in normal metabolism; plants also make secondary metabolites such as alkaloids (morphine), pigments (carotenoids), essential oils, rubber, gums and drugs (curcumin, vinblastine). Of the 20 amino acids, essential ones must come from food; in water an amino acid exists as a zwitterion (–NH₃⁺ and –COO⁻). Lipids: fatty acids are saturated (no C=C, solid fats) or unsaturated (oils); glycerol + 3 fatty acids = triglyceride; phospholipids (lecithin) build cell membranes.",
  "name":"Biomolecules: Carbohydrates, Proteins, Fats",
  "fsub":"energy in food: 17 kJ per gram of carbohydrate (C) or protein (P), 37 kJ per gram of fat (F)",
  "idea":"Food is built from a few kinds of big molecules. Carbohydrates such as starch are chains of glucose units, proteins are chains of amino acids, and fats are glycerol joined to three fatty acids. The body breaks them down for energy and building material; a gram of fat stores more than twice the energy of a gram of carbohydrate or protein.",
  "p.c":"carbohydrate","p.p":"protein","p.f":"fat",
  "ex.label":"🏷️ Food label on a biscuit packet","ex.egg":"🍳 Cooking an egg","ex.starch":"🧪 Starch test with iodine (lab)","ex.oil":"🫗 Cooking oil at a food stall",
  "v.e":"energy","v.k":"energy in kcal","v.sc":"from carbohydrate","v.sp":"from protein","v.sf":"from fat",
  "u.kcal":"{k} kcal",
  "t1":"{c} g carbohydrate × 17 + {p} g protein × 17 + {f} g fat × 37 = {e} kJ (about {k} kcal).",
  "t2":"Fat gives {s} % of this energy: each gram of fat holds 37 kJ, more than twice the 17 kJ of a gram of carbohydrate or protein.",
  "t2z":"No carbohydrate, protein or fat: no energy. Water, vitamins and minerals are needed by the body but give no energy.",
  "t3":"Ask: which small building blocks make starch, proteins and fats? (Glucose units; amino acids; glycerol + 3 fatty acids.) Each link forms by losing one water molecule.",
  "t4.label":"Labels list carbohydrate, protein and fat per 100 g so different foods can be compared fairly. This is general science, not a diet plan: needs differ from person to person.",
  "t4.egg":"Heat makes the folded protein chains in egg white unfold and tangle together (denaturing): the clear liquid turns white and solid, and it does not turn back on cooling.",
  "t4.starch":"Brown iodine solution turns blue-black when starch is present. In the school lab, test a potato slice or rice with a teacher; never taste lab samples.",
  "t4.oil":"Oils and fats are triglycerides: glycerol + 3 fatty acids. Oils are liquid at room temperature because bends (C=C) in their chains stop them packing tightly.",
  "c.label":"nutrition label","c.egg":"egg white turns white","c.blue":"blue-black: starch!","c.brown":"stays brown: no starch","c.lab":"iodine on potato","c.oil":"frying in oil",
  "c.blocks":"building blocks","c.carb":"glucose → starch","c.prot":"amino acids → protein","c.fat":"glycerol + 3 fatty acids","c.energy":"energy (kJ)",
  "q1":"On the board: {c} g carbohydrate, {p} g protein and {f} g fat. How much energy is that in kJ and in kcal?",
  "s1c":"kcal: 4 × {c} + 4 × {p} + 9 × {f} = {k} kcal",
  "a1":"{e} kJ (about {k} kcal)",
  "q2":"A snack has {c} g carbohydrate, {p} g protein and {f} g fat. How much energy does it give, in kJ?",
  "q3":"A food has {c} g carbohydrate, {p} g protein and {f} g fat. What percentage of its energy comes from fat?",
  "q4p":"A protein chain has {n} amino acids. How many peptide bonds join them, and how many water molecules were released?",
  "q4s":"A starch chain has {n} glucose units. How many links join them, and how many water molecules were released?",
  "s4a":"A chain of {n} units has one link between each neighbour: {n} − 1 = {b}",
  "s4b":"Each link forms by removing one water molecule: {b} H₂O",
  "a4":"{b} links and {b} water molecules"
 },
 es:{
   "sw.ex_label":"La etiqueta de unas galletas dice lo que tienen 100 g de galletas: {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_egg":"Un huevo tiene unos {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_starch":"Una porción de papa (probada en el laboratorio para ver si tiene almidón) tiene {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_oil":"Una cucharada de aceite de cocina tiene {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_orange":"Una naranja tiene {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_sugar":"El azúcar que se echa en una taza de té tiene {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_peas":"Una porción de guisantes tiene {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.ex_build":"Una bebida y un tentempié después de un partido tienen {c} g (gramos) de carbohidrato, {pr} g de proteína y {f} g de grasa.","sw.idea":"Los alimentos están hechos de unos pocos tipos de moléculas grandes: <b>carbohidratos</b> (azúcares y almidón), <b>proteínas</b> y <b>grasas</b>. Tu cuerpo las descompone para obtener energía. Un gramo de carbohidrato o de proteína da 17 kJ (kilojulios: unidades de energía); un gramo de grasa da 37 kJ.","sw.none":"No hay carbohidrato, proteína ni grasa, así que <b>no hay energía</b>. El agua, las vitaminas y los minerales son necesarios, pero no dan energía.","sw.sum":"Súmalo: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, unas {K} kcal (las \"calorías\" de las etiquetas).","sw.noFat":"Aquí no hay grasa, así que toda la energía viene del carbohidrato y la proteína.","sw.allFat":"Toda esta energía viene de la grasa.","sw.fatPart":"La grasa da el {s}% de esa energía. Gramo por gramo, la grasa guarda más del doble de energía que los demás.","sw.x_orange":"Las vitaminas (como la vitamina C de las naranjas) se necesitan solo en cantidades muy pequeñas y no dan energía. Si te preocupa tu salud: ve al médico.","sw.x_sugar":"El azúcar de mesa son dos azúcares pequeños, glucosa y fructosa, unidos.","sw.x_peas":"Cada célula del guisante también tiene ADN, la molécula de la que están hechos los genes; no se cuenta como energía de los alimentos.","sw.x_build":"El cuerpo también puede reorganizar los átomos del azúcar en aminoácidos, las piezas de la proteína del músculo.","sw.x_egg":"Al cocinar, las cadenas de proteína del huevo se despliegan y se enredan, y la clara se vuelve sólida.","sw.x_starch":"En el laboratorio, el yodo marrón se vuelve negro azulado cuando hay almidón (nunca pruebes las muestras del laboratorio).","sw.try":"Pruébalo: sube el control de grasa y mira cómo la parte amarilla de la barra de energía crece más rápido que las otras.",
  "x5":"Análisis químico del tejido vivo (molido en ácido tricloroacético): la fracción soluble en ácido contiene metabolitos primarios pequeños (azúcares, aminoácidos, nucleótidos, ácidos grasos) del metabolismo normal; las plantas también hacen metabolitos secundarios como alcaloides (morfina), pigmentos (carotenoides), aceites esenciales, caucho, gomas y fármacos (curcumina, vinblastina). De los 20 aminoácidos, los esenciales deben venir de la comida; en agua un aminoácido existe como zwitterión (–NH₃⁺ y –COO⁻). Lípidos: los ácidos grasos son saturados (sin C=C, grasas sólidas) o insaturados (aceites); glicerol + 3 ácidos grasos = triglicérido; los fosfolípidos (lecitina) forman las membranas celulares.",
  "name":"Biomoléculas: carbohidratos, proteínas y grasas",
  "fsub":"energía de los alimentos: 17 kJ por gramo de carbohidrato (C) o proteína (P), 37 kJ por gramo de grasa (F)",
  "idea":"Los alimentos están hechos de pocas clases de moléculas grandes. Los carbohidratos como el almidón son cadenas de glucosa, las proteínas son cadenas de aminoácidos y las grasas son glicerol unido a tres ácidos grasos. El cuerpo las rompe para obtener energía y material; un gramo de grasa guarda más del doble de energía que uno de carbohidrato o de proteína.",
  "p.c":"carbohidrato","p.p":"proteína","p.f":"grasa",
  "ex.label":"🏷️ Etiqueta de un paquete de galletas","ex.egg":"🍳 Cocinar un huevo","ex.starch":"🧪 Prueba del almidón con yodo (laboratorio)","ex.oil":"🫗 Aceite de cocina en un puesto de comida",
  "v.e":"energía","v.k":"energía en kcal","v.sc":"de carbohidratos","v.sp":"de proteínas","v.sf":"de grasas",
  "u.kcal":"{k} kcal",
  "t1":"{c} g de carbohidrato × 17 + {p} g de proteína × 17 + {f} g de grasa × 37 = {e} kJ (unas {k} kcal).",
  "t2":"La grasa aporta el {s} % de esta energía: cada gramo de grasa tiene 37 kJ, más del doble que los 17 kJ de un gramo de carbohidrato o proteína.",
  "t2z":"Sin carbohidratos, proteínas ni grasas no hay energía. El agua, las vitaminas y los minerales son necesarios pero no dan energía.",
  "t3":"Pregunta: ¿qué piezas pequeñas forman el almidón, las proteínas y las grasas? (Glucosa; aminoácidos; glicerol + 3 ácidos grasos.) Cada enlace se forma perdiendo una molécula de agua.",
  "t4.label":"Las etiquetas indican carbohidratos, proteínas y grasas por 100 g para comparar alimentos con justicia. Es ciencia general, no un plan de dieta: cada persona necesita algo distinto.",
  "t4.egg":"El calor hace que las cadenas de proteína plegadas de la clara se desplieguen y se enreden (desnaturalización): el líquido transparente se vuelve blanco y sólido, y no vuelve atrás al enfriarse.",
  "t4.starch":"La disolución de yodo, marrón, se vuelve azul oscuro si hay almidón. En el laboratorio escolar, prueba una rodaja de papa o arroz con el profesor; nunca pruebes las muestras.",
  "t4.oil":"Aceites y grasas son triglicéridos: glicerol + 3 ácidos grasos. Los aceites son líquidos a temperatura ambiente porque los dobleces (C=C) de sus cadenas no las dejan apretarse.",
  "c.label":"etiqueta nutricional","c.egg":"la clara se vuelve blanca","c.blue":"azul oscuro: ¡almidón!","c.brown":"sigue marrón: sin almidón","c.lab":"yodo sobre papa","c.oil":"freír en aceite",
  "c.blocks":"piezas básicas","c.carb":"glucosa → almidón","c.prot":"aminoácidos → proteína","c.fat":"glicerol + 3 ácidos grasos","c.energy":"energía (kJ)",
  "q1":"En la pizarra: {c} g de carbohidrato, {p} g de proteína y {f} g de grasa. ¿Cuánta energía es en kJ y en kcal?",
  "s1c":"En kcal: 4 × {c} + 4 × {p} + 9 × {f} = {k} kcal",
  "a1":"{e} kJ (unas {k} kcal)",
  "q2":"Un tentempié tiene {c} g de carbohidrato, {p} g de proteína y {f} g de grasa. ¿Cuánta energía da, en kJ?",
  "q3":"Un alimento tiene {c} g de carbohidrato, {p} g de proteína y {f} g de grasa. ¿Qué porcentaje de su energía viene de la grasa?",
  "q4p":"Una cadena de proteína tiene {n} aminoácidos. ¿Cuántos enlaces peptídicos los unen y cuántas moléculas de agua se liberaron?",
  "q4s":"Una cadena de almidón tiene {n} unidades de glucosa. ¿Cuántos enlaces las unen y cuántas moléculas de agua se liberaron?",
  "s4a":"Una cadena de {n} unidades tiene un enlace entre cada par vecino: {n} − 1 = {b}",
  "s4b":"Cada enlace se forma quitando una molécula de agua: {b} H₂O",
  "a4":"{b} enlaces y {b} moléculas de agua"
 },
 hi:{
   "sw.ex_label":"बिस्कुट के लेबल पर लिखा है कि 100 g बिस्कुट में क्या है: {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा।","sw.ex_egg":"एक अंडे में लगभग {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा होती है।","sw.ex_starch":"आलू के एक हिस्से (प्रयोगशाला में मंड के लिए जाँचा गया) में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.ex_oil":"खाना पकाने के तेल के एक चम्मच में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.ex_orange":"एक संतरे में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.ex_sugar":"चाय के एक कप में घोली गई चीनी में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.ex_peas":"हरी मटर के एक हिस्से में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.ex_build":"मैच के बाद के एक पेय और नाश्ते में {c} g (ग्राम) कार्बोहाइड्रेट, {pr} g प्रोटीन और {f} g वसा है।","sw.idea":"भोजन कुछ प्रकार के बड़े अणुओं से बना है: <b>कार्बोहाइड्रेट</b> (शर्करा और मंड), <b>प्रोटीन</b> और <b>वसा</b>। तुम्हारा शरीर ऊर्जा के लिए इन्हें तोड़ता है। एक ग्राम कार्बोहाइड्रेट या प्रोटीन 17 kJ (किलोजूल: ऊर्जा की इकाई) देता है; एक ग्राम वसा 37 kJ देती है।","sw.none":"इसमें कोई कार्बोहाइड्रेट, प्रोटीन या वसा नहीं है, इसलिए <b>कोई ऊर्जा नहीं</b>। पानी, विटामिन और खनिज ज़रूरी हैं, पर ऊर्जा नहीं देते।","sw.sum":"जोड़ो: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, लगभग {K} kcal (भोजन के लेबल पर लिखी \"कैलोरी\")।","sw.noFat":"यहाँ कोई वसा नहीं है, इसलिए सारी ऊर्जा कार्बोहाइड्रेट और प्रोटीन से आती है।","sw.allFat":"यह सारी ऊर्जा वसा से आती है।","sw.fatPart":"उस ऊर्जा का {s}% वसा देती है। ग्राम के बदले ग्राम, वसा में बाकी दोनों से दुगुनी से भी ज़्यादा ऊर्जा होती है।","sw.x_orange":"विटामिन (जैसे संतरे में विटामिन C) बहुत थोड़ी मात्रा में चाहिए और ऊर्जा नहीं देते। स्वास्थ्य की चिंता हो तो डॉक्टर को दिखाओ।","sw.x_sugar":"मेज़ की चीनी दो छोटी शर्कराओं, ग्लूकोज़ और फ्रक्टोज़, के जुड़ने से बनी है।","sw.x_peas":"मटर की हर कोशिका में DNA भी है, वह अणु जिससे जीन बने हैं; इसे भोजन की ऊर्जा में नहीं गिना जाता।","sw.x_build":"शरीर शर्करा के परमाणुओं को अमीनो अम्लों में भी बदल सकता है, जो मांसपेशी प्रोटीन की ईंटें हैं।","sw.x_egg":"पकाने से अंडे की प्रोटीन शृंखलाएँ खुलकर उलझ जाती हैं, इसलिए सफ़ेदी ठोस हो जाती है।","sw.x_starch":"प्रयोगशाला में मंड होने पर भूरा आयोडीन नीला-काला हो जाता है (प्रयोगशाला के नमूने कभी न चखो)।","sw.try":"करके देखो: वसा का स्लाइडर ऊपर खींचो और देखो कि ऊर्जा पट्टी का पीला भाग बाकी से तेज़ी से बढ़ता है।",
  "x5":"जीवित ऊतक का रासायनिक विश्लेषण (ट्राइक्लोरोऐसीटिक अम्ल में पीसकर): अम्ल-विलेय भाग में छोटे प्राथमिक उपापचयज (शर्करा, ऐमीनो अम्ल, न्यूक्लियोटाइड, वसा अम्ल) होते हैं जो सामान्य उपापचय में काम आते हैं; पौधे द्वितीयक उपापचयज भी बनाते हैं, जैसे ऐल्कलॉइड (मॉर्फीन), वर्णक (कैरोटिनॉइड), सगंध तेल, रबर, गोंद और औषधियाँ (करक्यूमिन, विनब्लास्टिन)। 20 ऐमीनो अम्लों में अनिवार्य ऐमीनो अम्ल भोजन से ही मिलने चाहिए; जल में ऐमीनो अम्ल ज़्विटर आयन (–NH₃⁺ और –C⁠O⁠O⁻) के रूप में रहता है। लिपिड: वसा अम्ल संतृप्त (C=C नहीं, ठोस वसा) या असंतृप्त (तेल) होते हैं; ग्लिसरॉल + 3 वसा अम्ल = ट्राइग्लिसराइड; फॉस्फोलिपिड (लेसिथिन) कोशिका झिल्ली बनाते हैं।",
  "name":"जैव अणु: कार्बोहाइड्रेट, प्रोटीन, वसा",
  "fsub":"भोजन में ऊर्जा: कार्बोहाइड्रेट (C) या प्रोटीन (P) के प्रति ग्राम 17 kJ, वसा (F) के प्रति ग्राम 37 kJ",
  "idea":"भोजन कुछ प्रकार के बड़े अणुओं से बना है। स्टार्च जैसे कार्बोहाइड्रेट ग्लूकोज़ इकाइयों की शृंखलाएँ हैं, प्रोटीन अमीनो अम्लों की शृंखलाएँ हैं, और वसा में ग्लिसरॉल तीन वसा अम्लों से जुड़ा होता है। शरीर इन्हें ऊर्जा और निर्माण के लिए तोड़ता है; एक ग्राम वसा में एक ग्राम कार्बोहाइड्रेट या प्रोटीन से दोगुनी से अधिक ऊर्जा होती है।",
  "p.c":"कार्बोहाइड्रेट","p.p":"प्रोटीन","p.f":"वसा",
  "ex.label":"🏷️ बिस्कुट के पैकेट पर पोषण लेबल","ex.egg":"🍳 अंडा पकाना","ex.starch":"🧪 आयोडीन से स्टार्च परीक्षण (प्रयोगशाला)","ex.oil":"🫗 ठेले पर खाना पकाने का तेल",
  "v.e":"ऊर्जा","v.k":"किलो कैलोरी में ऊर्जा","v.sc":"कार्बोहाइड्रेट से","v.sp":"प्रोटीन से","v.sf":"वसा से",
  "u.kcal":"{k} किलो कैलोरी",
  "t1":"{c} g कार्बोहाइड्रेट × 17 + {p} g प्रोटीन × 17 + {f} g वसा × 37 = {e} kJ (लगभग {k} किलो कैलोरी)।",
  "t2":"इस ऊर्जा का {s} % वसा से आता है: एक ग्राम वसा में 37 kJ है, जो एक ग्राम कार्बोहाइड्रेट या प्रोटीन के 17 kJ से दोगुने से अधिक है।",
  "t2z":"कार्बोहाइड्रेट, प्रोटीन या वसा नहीं: ऊर्जा नहीं। जल, विटामिन और खनिज शरीर के लिए ज़रूरी हैं पर ऊर्जा नहीं देते।",
  "t3":"पूछिए: स्टार्च, प्रोटीन और वसा किन छोटी इकाइयों से बनते हैं? (ग्लूकोज़; अमीनो अम्ल; ग्लिसरॉल + 3 वसा अम्ल।) हर जोड़ एक जल अणु निकलने से बनता है।",
  "t4.label":"लेबल पर प्रति 100 g कार्बोहाइड्रेट, प्रोटीन और वसा लिखे होते हैं ताकि खाद्य पदार्थों की सही तुलना हो सके। यह सामान्य विज्ञान है, आहार योजना नहीं: हर व्यक्ति की ज़रूरत अलग होती है।",
  "t4.egg":"गर्मी से अंडे की सफ़ेदी की मुड़ी हुई प्रोटीन शृंखलाएँ खुलकर आपस में उलझ जाती हैं (विकृतीकरण): पारदर्शी द्रव सफ़ेद और ठोस हो जाता है, और ठंडा होने पर वापस नहीं बदलता।",
  "t4.starch":"भूरा आयोडीन विलयन स्टार्च होने पर नीला-काला हो जाता है। विद्यालय की प्रयोगशाला में शिक्षक के साथ आलू या चावल का परीक्षण कीजिए; प्रयोगशाला के नमूने कभी न चखें।",
  "t4.oil":"तेल और वसा ट्राइग्लिसराइड हैं: ग्लिसरॉल + 3 वसा अम्ल। तेल कमरे के ताप पर द्रव होते हैं क्योंकि उनकी शृंखलाओं के मोड़ (C=C) उन्हें कसकर जमने नहीं देते।",
  "c.label":"पोषण लेबल","c.egg":"सफ़ेदी सफ़ेद होती है","c.blue":"नीला-काला: स्टार्च!","c.brown":"भूरा ही: स्टार्च नहीं","c.lab":"आलू पर आयोडीन","c.oil":"तेल में तलना",
  "c.blocks":"निर्माण इकाइयाँ","c.carb":"ग्लूकोज़ → स्टार्च","c.prot":"अमीनो अम्ल → प्रोटीन","c.fat":"ग्लिसरॉल + 3 वसा अम्ल","c.energy":"ऊर्जा (kJ)",
  "q1":"बोर्ड पर: {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा। यह kJ और किलो कैलोरी में कितनी ऊर्जा है?",
  "s1c":"किलो कैलोरी: 4 × {c} + 4 × {p} + 9 × {f} = {k}",
  "a1":"{e} kJ (लगभग {k} किलो कैलोरी)",
  "q2":"एक नाश्ते में {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा है। यह kJ में कितनी ऊर्जा देता है?",
  "q3":"एक भोजन में {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा है। इसकी ऊर्जा का कितना प्रतिशत वसा से आता है?",
  "q4p":"एक प्रोटीन शृंखला में {n} अमीनो अम्ल हैं। इन्हें कितने पेप्टाइड आबंध जोड़ते हैं, और कितने जल अणु निकले?",
  "q4s":"एक स्टार्च शृंखला में {n} ग्लूकोज़ इकाइयाँ हैं। इन्हें कितने जोड़ जोड़ते हैं, और कितने जल अणु निकले?",
  "s4a":"{n} इकाइयों की शृंखला में हर दो पड़ोसियों के बीच एक जोड़: {n} − 1 = {b}",
  "s4b":"हर जोड़ एक जल अणु हटने से बनता है: {b} H₂O",
  "a4":"{b} जोड़ और {b} जल अणु"
 },
 te:{
   "sw.ex_label":"బిస్కెట్ లేబుల్ 100 g బిస్కెట్లలో ఏముందో చెబుతుంది: {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు.","sw.ex_egg":"ఒక గుడ్డులో సుమారు {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉంటాయి.","sw.ex_starch":"ఒక వంతు బంగాళాదుంపలో (ప్రయోగశాలలో పిండిపదార్థం కోసం పరీక్షించినది) {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.ex_oil":"ఒక చెంచా వంట నూనెలో {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.ex_orange":"ఒక నారింజలో {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.ex_sugar":"ఒక కప్పు టీలో కలిపిన చక్కెరలో {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.ex_peas":"ఒక వంతు పచ్చి బఠానీల్లో {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.ex_build":"ఆట తర్వాత ఒక పానీయం, చిరుతిండిలో {c} g (గ్రాములు) కార్బోహైడ్రేట్, {pr} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి.","sw.idea":"ఆహారం కొన్ని రకాల పెద్ద అణువులతో తయారవుతుంది: <b>కార్బోహైడ్రేట్‌లు</b> (చక్కెరలు, పిండిపదార్థం), <b>ప్రోటీన్‌లు</b>, <b>కొవ్వులు</b>. శక్తి కోసం నీ శరీరం వీటిని విడగొడుతుంది. ఒక గ్రాము కార్బోహైడ్రేట్ లేదా ప్రోటీన్ 17 kJ (కిలోజౌల్స్: శక్తి ప్రమాణాలు) ఇస్తుంది; ఒక గ్రాము కొవ్వు 37 kJ ఇస్తుంది.","sw.none":"కార్బోహైడ్రేట్, ప్రోటీన్, కొవ్వు ఏవీ లేవు, కాబట్టి <b>శక్తి లేదు</b>. నీరు, విటమిన్‌లు, ఖనిజాలు అవసరమే, కానీ శక్తిని ఇవ్వవు.","sw.sum":"కలుపు: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, సుమారు {K} kcal (ఆహార లేబుళ్లపై ఉండే \"కేలరీలు\").","sw.noFat":"ఇక్కడ కొవ్వు లేదు, కాబట్టి శక్తి అంతా కార్బోహైడ్రేట్, ప్రోటీన్ నుంచే వస్తుంది.","sw.allFat":"ఈ శక్తి అంతా కొవ్వు నుంచే వస్తుంది.","sw.fatPart":"ఆ శక్తిలో {s}% కొవ్వు ఇస్తుంది. గ్రాముకు గ్రాము చూస్తే, కొవ్వులో మిగతావాటి కంటే రెండింతల కంటే ఎక్కువ శక్తి ఉంటుంది.","sw.x_orange":"విటమిన్‌లు (నారింజలోని విటమిన్ C లాంటివి) చాలా కొద్దిగా మాత్రమే అవసరం, శక్తిని ఇవ్వవు. ఆరోగ్యం గురించి చింత ఉంటే వైద్యుడిని కలువు.","sw.x_sugar":"మామూలు చక్కెర రెండు చిన్న చక్కెరలు, గ్లూకోజ్, ఫ్రక్టోజ్ కలిసి ఏర్పడింది.","sw.x_peas":"ప్రతి బఠానీ కణంలో DNA కూడా ఉంటుంది, జన్యువులు దానితోనే తయారవుతాయి; దాన్ని ఆహార శక్తిగా లెక్కించరు.","sw.x_build":"శరీరం చక్కెర పరమాణువులను అమైనో ఆమ్లాలుగా కూడా మార్చగలదు; అవి కండర ప్రోటీన్ ఇటుకలు.","sw.x_egg":"వండినప్పుడు గుడ్డులోని ప్రోటీన్ గొలుసులు విప్పుకొని చిక్కుపడతాయి, కాబట్టి తెల్లసొన గట్టిగా మారుతుంది.","sw.x_starch":"ప్రయోగశాలలో పిండిపదార్థం ఉంటే గోధుమ రంగు అయోడిన్ నీలి-నలుపుగా మారుతుంది (ప్రయోగశాల నమూనాలను ఎప్పుడూ రుచి చూడకు).","sw.try":"ప్రయత్నించు: కొవ్వు స్లైడర్‌ను పైకి లాగి, శక్తి పట్టీలో పసుపు భాగం మిగతావాటి కంటే వేగంగా పెరగడం చూడు.",
  "x5":"జీవ కణజాలపు రసాయన విశ్లేషణ (ట్రైక్లోరో ఎసిటిక్ ఆమ్లంలో నూరి): ఆమ్లంలో కరిగే భాగంలో చిన్న ప్రాథమిక జీవక్రియోత్పన్నాలు (చక్కెరలు, అమైనో ఆమ్లాలు, న్యూక్లియోటైడ్‌లు, కొవ్వు ఆమ్లాలు) ఉంటాయి; మొక్కలు ద్వితీయ జీవక్రియోత్పన్నాలు కూడా తయారు చేస్తాయి: ఆల్కలాయిడ్‌లు (మార్ఫిన్), వర్ణద్రవ్యాలు (కెరోటినాయిడ్‌లు), సుగంధ తైలాలు, రబ్బరు, జిగురులు, ఔషధాలు (కర్క్యుమిన్, విన్‌బ్లాస్టిన్). 20 అమైనో ఆమ్లాల్లో ఆవశ్యక అమైనో ఆమ్లాలు ఆహారం నుండే రావాలి; నీటిలో అమైనో ఆమ్లం జ్విట్టర్ అయాన్‌గా (–NH₃⁺, –C⁠O⁠O⁻) ఉంటుంది. లిపిడ్‌లు: కొవ్వు ఆమ్లాలు సంతృప్త (C=C లేదు, ఘన కొవ్వులు) లేదా అసంతృప్త (నూనెలు); గ్లిసరాల్ + 3 కొవ్వు ఆమ్లాలు = ట్రైగ్లిసరైడ్; ఫాస్ఫోలిపిడ్‌లు (లెసిథిన్) కణత్వచాలను నిర్మిస్తాయి.",
  "name":"జీవ అణువులు: కార్బోహైడ్రేట్లు, ప్రోటీన్లు, కొవ్వులు",
  "fsub":"ఆహారంలో శక్తి: కార్బోహైడ్రేట్ (C) లేదా ప్రోటీన్ (P) గ్రాముకు 17 kJ, కొవ్వు (F) గ్రాముకు 37 kJ",
  "idea":"ఆహారం కొన్ని రకాల పెద్ద అణువులతో తయారవుతుంది. పిండిపదార్థం వంటి కార్బోహైడ్రేట్లు గ్లూకోజ్ యూనిట్ల గొలుసులు, ప్రోటీన్లు అమైనో ఆమ్లాల గొలుసులు, కొవ్వులు మూడు కొవ్వు ఆమ్లాలకు కలిసిన గ్లిసరాల్. శరీరం వీటిని శక్తి కోసం, నిర్మాణం కోసం విడగొడుతుంది; ఒక గ్రాము కొవ్వులో ఒక గ్రాము కార్బోహైడ్రేట్ లేదా ప్రోటీన్ కంటే రెట్టింపు కన్నా ఎక్కువ శక్తి ఉంటుంది.",
  "p.c":"కార్బోహైడ్రేట్","p.p":"ప్రోటీన్","p.f":"కొవ్వు",
  "ex.label":"🏷️ బిస్కెట్ ప్యాకెట్‌పై పోషకాహార లేబుల్","ex.egg":"🍳 గుడ్డు వండడం","ex.starch":"🧪 అయోడిన్‌తో పిండిపదార్థ పరీక్ష (ప్రయోగశాల)","ex.oil":"🫗 తోపుడు బండిపై వంట నూనె",
  "v.e":"శక్తి","v.k":"కిలో కేలరీలలో శక్తి","v.sc":"కార్బోహైడ్రేట్ నుండి","v.sp":"ప్రోటీన్ నుండి","v.sf":"కొవ్వు నుండి",
  "u.kcal":"{k} కిలో కేలరీలు",
  "t1":"{c} g కార్బోహైడ్రేట్ × 17 + {p} g ప్రోటీన్ × 17 + {f} g కొవ్వు × 37 = {e} kJ (సుమారు {k} కిలో కేలరీలు).",
  "t2":"ఈ శక్తిలో {s} % కొవ్వు నుండి వస్తుంది: ఒక గ్రాము కొవ్వులో 37 kJ, ఒక గ్రాము కార్బోహైడ్రేట్ లేదా ప్రోటీన్ 17 kJ కంటే రెట్టింపు కన్నా ఎక్కువ.",
  "t2z":"కార్బోహైడ్రేట్, ప్రోటీన్, కొవ్వు లేవు: శక్తి లేదు. నీరు, విటమిన్లు, ఖనిజాలు శరీరానికి అవసరం కానీ శక్తిని ఇవ్వవు.",
  "t3":"అడగండి: పిండిపదార్థం, ప్రోటీన్లు, కొవ్వులు ఏ చిన్న యూనిట్లతో తయారవుతాయి? (గ్లూకోజ్; అమైనో ఆమ్లాలు; గ్లిసరాల్ + 3 కొవ్వు ఆమ్లాలు.) ప్రతి బంధం ఒక నీటి అణువు విడిపోవడంతో ఏర్పడుతుంది.",
  "t4.label":"వేర్వేరు ఆహారాలను సరిగ్గా పోల్చడానికి లేబుల్‌పై 100 g కు కార్బోహైడ్రేట్, ప్రోటీన్, కొవ్వు రాస్తారు. ఇది సాధారణ విజ్ఞానం, ఆహార ప్రణాళిక కాదు: ఒక్కొక్కరి అవసరం వేరు.",
  "t4.egg":"వేడికి గుడ్డు తెల్లసొనలోని ముడుచుకున్న ప్రోటీన్ గొలుసులు విప్పుకుని చిక్కుపడతాయి (స్వభావ వికృతి): పారదర్శక ద్రవం తెల్లగా, గట్టిగా మారుతుంది, చల్లారినా వెనక్కి మారదు.",
  "t4.starch":"గోధుమ రంగు అయోడిన్ ద్రావణం పిండిపదార్థం ఉంటే నీలి-నలుపుగా మారుతుంది. పాఠశాల ప్రయోగశాలలో ఉపాధ్యాయుడితో బంగాళదుంప లేదా అన్నం పరీక్షించండి; ప్రయోగశాల నమూనాలను ఎప్పుడూ రుచి చూడకండి.",
  "t4.oil":"నూనెలు, కొవ్వులు ట్రైగ్లిసరైడ్లు: గ్లిసరాల్ + 3 కొవ్వు ఆమ్లాలు. వాటి గొలుసుల్లోని వంపులు (C=C) గట్టిగా పేర్చుకోనివ్వవు, అందుకే నూనెలు గది ఉష్ణోగ్రత వద్ద ద్రవాలు.",
  "c.label":"పోషకాహార లేబుల్","c.egg":"తెల్లసొన తెల్లబడుతుంది","c.blue":"నీలి-నలుపు: పిండిపదార్థం!","c.brown":"గోధుమ రంగే: పిండిపదార్థం లేదు","c.lab":"బంగాళదుంపపై అయోడిన్","c.oil":"నూనెలో వేయించడం",
  "c.blocks":"నిర్మాణ యూనిట్లు","c.carb":"గ్లూకోజ్ → పిండిపదార్థం","c.prot":"అమైనో ఆమ్లాలు → ప్రోటీన్","c.fat":"గ్లిసరాల్ + 3 కొవ్వు ఆమ్లాలు","c.energy":"శక్తి (kJ)",
  "q1":"బోర్డుపై: {c} g కార్బోహైడ్రేట్, {p} g ప్రోటీన్, {f} g కొవ్వు. ఇది kJ లో, కిలో కేలరీలలో ఎంత శక్తి?",
  "s1c":"కిలో కేలరీలు: 4 × {c} + 4 × {p} + 9 × {f} = {k}",
  "a1":"{e} kJ (సుమారు {k} కిలో కేలరీలు)",
  "q2":"ఒక చిరుతిండిలో {c} g కార్బోహైడ్రేట్, {p} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి. అది kJ లో ఎంత శక్తి ఇస్తుంది?",
  "q3":"ఒక ఆహారంలో {c} g కార్బోహైడ్రేట్, {p} g ప్రోటీన్, {f} g కొవ్వు ఉన్నాయి. దాని శక్తిలో ఎంత శాతం కొవ్వు నుండి వస్తుంది?",
  "q4p":"ఒక ప్రోటీన్ గొలుసులో {n} అమైనో ఆమ్లాలు ఉన్నాయి. వాటిని ఎన్ని పెప్టైడ్ బంధాలు కలుపుతాయి, ఎన్ని నీటి అణువులు విడుదలయ్యాయి?",
  "q4s":"ఒక పిండిపదార్థ గొలుసులో {n} గ్లూకోజ్ యూనిట్లు ఉన్నాయి. వాటిని ఎన్ని బంధాలు కలుపుతాయి, ఎన్ని నీటి అణువులు విడుదలయ్యాయి?",
  "s4a":"{n} యూనిట్ల గొలుసులో ప్రతి రెండు పొరుగుల మధ్య ఒక బంధం: {n} − 1 = {b}",
  "s4b":"ప్రతి బంధం ఒక నీటి అణువు తొలగడంతో ఏర్పడుతుంది: {b} H₂O",
  "a4":"{b} బంధాలు, {b} నీటి అణువులు"
 },
 ta:{
   "sw.ex_label":"பிஸ்கட் லேபிள் 100 g பிஸ்கட்டில் என்ன உள்ளது என்று சொல்கிறது: {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு.","sw.ex_egg":"ஒரு முட்டையில் சுமார் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_starch":"ஒரு பங்கு உருளைக்கிழங்கில் (ஆய்வகத்தில் மாவுச்சத்துக்குச் சோதித்தது) {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_oil":"ஒரு கரண்டி சமையல் எண்ணெயில் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_orange":"ஒரு ஆரஞ்சில் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_sugar":"ஒரு கோப்பை தேநீரில் கலக்கிய சர்க்கரையில் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_peas":"ஒரு பங்கு பச்சைப் பட்டாணியில் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.ex_build":"போட்டிக்குப் பிறகு ஒரு பானம், சிற்றுண்டியில் {c} g (கிராம்) கார்போஹைட்ரேட், {pr} g புரதம், {f} g கொழுப்பு உள்ளன.","sw.idea":"உணவு சில வகைப் பெரிய மூலக்கூறுகளால் ஆனது: <b>கார்போஹைட்ரேட்டுகள்</b> (சர்க்கரைகள், மாவுச்சத்து), <b>புரதங்கள்</b>, <b>கொழுப்புகள்</b>. ஆற்றலுக்காக உன் உடல் இவற்றை உடைக்கிறது. ஒரு கிராம் கார்போஹைட்ரேட் அல்லது புரதம் 17 kJ (கிலோஜூல்: ஆற்றல் அலகுகள்) தரும்; ஒரு கிராம் கொழுப்பு 37 kJ தரும்.","sw.none":"கார்போஹைட்ரேட், புரதம், கொழுப்பு எதுவும் இல்லை, எனவே <b>ஆற்றல் இல்லை</b>. நீர், வைட்டமின்கள், தாதுக்கள் தேவை, ஆனால் ஆற்றல் தருவதில்லை.","sw.sum":"கூட்டு: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, சுமார் {K} kcal (உணவு லேபிள்களில் உள்ள \"கலோரிகள்\").","sw.noFat":"இங்கே கொழுப்பு இல்லை, எனவே எல்லா ஆற்றலும் கார்போஹைட்ரேட், புரதத்திலிருந்தே வருகிறது.","sw.allFat":"இந்த ஆற்றல் முழுவதும் கொழுப்பிலிருந்தே வருகிறது.","sw.fatPart":"அந்த ஆற்றலில் {s}% கொழுப்பு தருகிறது. கிராமுக்குக் கிராம், கொழுப்பில் மற்றவற்றை விட இரு மடங்குக்கும் மேல் ஆற்றல் உள்ளது.","sw.x_orange":"வைட்டமின்கள் (ஆரஞ்சில் உள்ள வைட்டமின் C போல) மிகச் சிறிய அளவில் மட்டுமே தேவை, ஆற்றல் தருவதில்லை. உடல்நலக் கவலை இருந்தால் மருத்துவரைப் பார்.","sw.x_sugar":"சாதாரணச் சர்க்கரை இரண்டு சிறிய சர்க்கரைகள், குளுக்கோஸ், ஃப்ரக்டோஸ் இணைந்தது.","sw.x_peas":"ஒவ்வொரு பட்டாணி செல்லிலும் DNA உள்ளது, மரபணுக்கள் அந்த மூலக்கூறால் ஆனவை; அது உணவு ஆற்றலாகக் கணக்கிடப்படுவதில்லை.","sw.x_build":"உடல் சர்க்கரை அணுக்களை அமினோ அமிலங்களாகவும் மாற்றி அமைக்க முடியும்; அவை தசைப் புரதத்தின் கட்டுமானத் துண்டுகள்.","sw.x_egg":"சமைக்கும்போது முட்டையின் புரதச் சங்கிலிகள் விரிந்து சிக்கிக்கொள்கின்றன, எனவே வெள்ளைக்கரு திடமாகிறது.","sw.x_starch":"ஆய்வகத்தில் மாவுச்சத்து இருந்தால் பழுப்பு அயோடின் நீலம் கலந்த கருப்பாக மாறுகிறது (ஆய்வக மாதிரிகளை ஒருபோதும் சுவைக்காதே).","sw.try":"செய்து பார்: கொழுப்பு நகர்த்தியை மேலே இழுத்து, ஆற்றல் பட்டையின் மஞ்சள் பகுதி மற்றவற்றை விட வேகமாக வளர்வதைப் பார்.",
  "x5":"உயிர்த்திசுவின் வேதிப் பகுப்பாய்வு (டிரைகுளோரோ அசிட்டிக் அமிலத்தில் அரைத்து): அமிலத்தில் கரையும் பகுதியில் சிறிய முதல்நிலை வளர்சிதைப் பொருள்கள் (சர்க்கரைகள், அமினோ அமிலங்கள், நியூக்ளியோடைடுகள், கொழுப்பு அமிலங்கள்) உள்ளன; தாவரங்கள் இரண்டாம்நிலை வளர்சிதைப் பொருள்களையும் உருவாக்குகின்றன: ஆல்கலாய்டுகள் (மார்ஃபின்), நிறமிகள் (கரோட்டினாய்டுகள்), நறுமண எண்ணெய்கள், ரப்பர், பிசின்கள், மருந்துகள் (குர்குமின், வின்பிளாஸ்டின்). 20 அமினோ அமிலங்களில் இன்றியமையா அமினோ அமிலங்கள் உணவிலிருந்தே கிடைக்க வேண்டும்; நீரில் அமினோ அமிலம் இருமுனை அயனியாக (–NH₃⁺, –C⁠O⁠O⁻) உள்ளது. லிப்பிடுகள்: கொழுப்பு அமிலங்கள் நிறைவுற்றவை (C=C இல்லை, திடக் கொழுப்பு) அல்லது நிறைவுறாதவை (எண்ணெய்); கிளிசரால் + 3 கொழுப்பு அமிலங்கள் = டிரைகிளிசரைடு; பாஸ்போலிப்பிடுகள் (லெசித்தின்) செல் சவ்வுகளை அமைக்கின்றன.",
  "name":"உயிர் மூலக்கூறுகள்: கார்போஹைட்ரேட், புரதம், கொழுப்பு",
  "fsub":"உணவில் ஆற்றல்: கார்போஹைட்ரேட் (C) அல்லது புரதம் (P) ஒரு கிராமுக்கு 17 kJ, கொழுப்பு (F) ஒரு கிராமுக்கு 37 kJ",
  "idea":"உணவு சில வகைப் பெரிய மூலக்கூறுகளால் ஆனது. மாவுச்சத்து போன்ற கார்போஹைட்ரேட்டுகள் குளுக்கோஸ் அலகுகளின் சங்கிலிகள், புரதங்கள் அமினோ அமிலங்களின் சங்கிலிகள், கொழுப்புகள் மூன்று கொழுப்பு அமிலங்களுடன் இணைந்த கிளிசரால். உடல் இவற்றை ஆற்றலுக்கும் கட்டமைப்புக்கும் உடைக்கிறது; ஒரு கிராம் கொழுப்பில் ஒரு கிராம் கார்போஹைட்ரேட் அல்லது புரதத்தை விட இரு மடங்குக்கு மேல் ஆற்றல் உள்ளது.",
  "p.c":"கார்போஹைட்ரேட்","p.p":"புரதம்","p.f":"கொழுப்பு",
  "ex.label":"🏷️ பிஸ்கட் பொட்டல ஊட்டச்சத்து சீட்டு","ex.egg":"🍳 முட்டை சமைத்தல்","ex.starch":"🧪 அயோடினால் மாவுச்சத்து சோதனை (ஆய்வகம்)","ex.oil":"🫗 உணவுக் கடையில் சமையல் எண்ணெய்",
  "v.e":"ஆற்றல்","v.k":"கிலோ கலோரியில் ஆற்றல்","v.sc":"கார்போஹைட்ரேட்டிலிருந்து","v.sp":"புரதத்திலிருந்து","v.sf":"கொழுப்பிலிருந்து",
  "u.kcal":"{k} கிலோ கலோரி",
  "t1":"{c} g கார்போஹைட்ரேட் × 17 + {p} g புரதம் × 17 + {f} g கொழுப்பு × 37 = {e} kJ (சுமார் {k} கிலோ கலோரி).",
  "t2":"இந்த ஆற்றலில் {s} % கொழுப்பிலிருந்து வருகிறது: ஒரு கிராம் கொழுப்பில் 37 kJ, ஒரு கிராம் கார்போஹைட்ரேட் அல்லது புரதத்தின் 17 kJ ஐ விட இரு மடங்குக்கு மேல்.",
  "t2z":"கார்போஹைட்ரேட், புரதம், கொழுப்பு இல்லை: ஆற்றல் இல்லை. நீர், வைட்டமின்கள், தாதுக்கள் உடலுக்குத் தேவை, ஆனால் ஆற்றல் தருவதில்லை.",
  "t3":"கேளுங்கள்: மாவுச்சத்து, புரதம், கொழுப்பு எந்தச் சிறிய அலகுகளால் ஆனவை? (குளுக்கோஸ்; அமினோ அமிலங்கள்; கிளிசரால் + 3 கொழுப்பு அமிலங்கள்.) ஒவ்வொரு இணைப்பும் ஒரு நீர் மூலக்கூறு வெளியேறுவதால் உருவாகிறது.",
  "t4.label":"வெவ்வேறு உணவுகளைச் சரியாக ஒப்பிட, சீட்டில் 100 g க்கு கார்போஹைட்ரேட், புரதம், கொழுப்பு குறிக்கப்படுகின்றன. இது பொது அறிவியல், உணவுத் திட்டம் அல்ல: ஒவ்வொருவரின் தேவையும் வேறு.",
  "t4.egg":"வெப்பத்தால் முட்டை வெள்ளைக்கருவில் மடிந்த புரதச் சங்கிலிகள் விரிந்து சிக்கிக்கொள்கின்றன (இயல்பிழத்தல்): தெளிந்த திரவம் வெண்மையாகவும் திடமாகவும் மாறுகிறது, குளிர்ந்தாலும் திரும்ப மாறாது.",
  "t4.starch":"பழுப்பு அயோடின் கரைசல் மாவுச்சத்து இருந்தால் நீலக் கருப்பாக மாறும். பள்ளி ஆய்வகத்தில் ஆசிரியருடன் உருளைக்கிழங்கு அல்லது சோற்றைச் சோதியுங்கள்; ஆய்வக மாதிரிகளை ஒருபோதும் சுவைக்காதீர்கள்.",
  "t4.oil":"எண்ணெய்களும் கொழுப்புகளும் டிரைகிளிசரைடுகள்: கிளிசரால் + 3 கொழுப்பு அமிலங்கள். சங்கிலிகளில் உள்ள வளைவுகள் (C=C) இறுக்கமாக அடுக்க விடாததால் எண்ணெய்கள் அறை வெப்பநிலையில் திரவமாக உள்ளன.",
  "c.label":"ஊட்டச்சத்து சீட்டு","c.egg":"வெள்ளைக்கரு வெண்மையாகிறது","c.blue":"நீலக் கருப்பு: மாவுச்சத்து!","c.brown":"பழுப்பே: மாவுச்சத்து இல்லை","c.lab":"உருளையில் அயோடின்","c.oil":"எண்ணெயில் பொரித்தல்",
  "c.blocks":"கட்டுமான அலகுகள்","c.carb":"குளுக்கோஸ் → மாவுச்சத்து","c.prot":"அமினோ அமிலங்கள் → புரதம்","c.fat":"கிளிசரால் + 3 கொழுப்பு அமிலங்கள்","c.energy":"ஆற்றல் (kJ)",
  "q1":"பலகையில்: {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு. இது kJ இலும் கிலோ கலோரியிலும் எவ்வளவு ஆற்றல்?",
  "s1c":"கிலோ கலோரி: 4 × {c} + 4 × {p} + 9 × {f} = {k}",
  "a1":"{e} kJ (சுமார் {k} கிலோ கலோரி)",
  "q2":"ஒரு சிற்றுண்டியில் {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு உள்ளன. அது kJ இல் எவ்வளவு ஆற்றல் தரும்?",
  "q3":"ஒரு உணவில் {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு உள்ளன. அதன் ஆற்றலில் எத்தனை சதவீதம் கொழுப்பிலிருந்து வருகிறது?",
  "q4p":"ஒரு புரதச் சங்கிலியில் {n} அமினோ அமிலங்கள் உள்ளன. அவற்றை எத்தனை பெப்டைடு பிணைப்புகள் இணைக்கின்றன, எத்தனை நீர் மூலக்கூறுகள் வெளியேறின?",
  "q4s":"ஒரு மாவுச்சத்துச் சங்கிலியில் {n} குளுக்கோஸ் அலகுகள் உள்ளன. அவற்றை எத்தனை இணைப்புகள் இணைக்கின்றன, எத்தனை நீர் மூலக்கூறுகள் வெளியேறின?",
  "s4a":"{n} அலகுச் சங்கிலியில் அடுத்தடுத்த இரண்டுக்கு இடையே ஒரு இணைப்பு: {n} − 1 = {b}",
  "s4b":"ஒவ்வொரு இணைப்பும் ஒரு நீர் மூலக்கூறு நீங்குவதால் உருவாகிறது: {b} H₂O",
  "a4":"{b} இணைப்புகள், {b} நீர் மூலக்கூறுகள்"
 },
 kn:{
   "sw.ex_label":"ಬಿಸ್ಕತ್ ಲೇಬಲ್ 100 g ಬಿಸ್ಕತ್‌ನಲ್ಲಿ ಏನಿದೆ ಎಂದು ಹೇಳುತ್ತದೆ: {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು.","sw.ex_egg":"ಒಂದು ಮೊಟ್ಟೆಯಲ್ಲಿ ಸುಮಾರು {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇರುತ್ತವೆ.","sw.ex_starch":"ಒಂದು ಪಾಲು ಆಲೂಗಡ್ಡೆಯಲ್ಲಿ (ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಪಿಷ್ಟಕ್ಕಾಗಿ ಪರೀಕ್ಷಿಸಿದ್ದು) {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.ex_oil":"ಒಂದು ಚಮಚ ಅಡುಗೆ ಎಣ್ಣೆಯಲ್ಲಿ {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.ex_orange":"ಒಂದು ಕಿತ್ತಳೆಯಲ್ಲಿ {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.ex_sugar":"ಒಂದು ಕಪ್ ಚಹಾದಲ್ಲಿ ಬೆರೆಸಿದ ಸಕ್ಕರೆಯಲ್ಲಿ {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.ex_peas":"ಒಂದು ಪಾಲು ಹಸಿರು ಬಟಾಣಿಯಲ್ಲಿ {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.ex_build":"ಪಂದ್ಯದ ನಂತರದ ಒಂದು ಪಾನೀಯ ಮತ್ತು ತಿಂಡಿಯಲ್ಲಿ {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {pr} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ.","sw.idea":"ಆಹಾರ ಕೆಲವು ಬಗೆಯ ದೊಡ್ಡ ಅಣುಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ: <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ಗಳು</b> (ಸಕ್ಕರೆಗಳು ಮತ್ತು ಪಿಷ್ಟ), <b>ಪ್ರೋಟೀನ್‌ಗಳು</b> ಮತ್ತು <b>ಕೊಬ್ಬುಗಳು</b>. ಶಕ್ತಿಗಾಗಿ ನಿನ್ನ ದೇಹ ಇವನ್ನು ಒಡೆಯುತ್ತದೆ. ಒಂದು ಗ್ರಾಂ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಅಥವಾ ಪ್ರೋಟೀನ್ 17 kJ (ಕಿಲೋಜೂಲ್: ಶಕ್ತಿಯ ಮಾನಗಳು) ಕೊಡುತ್ತದೆ; ಒಂದು ಗ್ರಾಂ ಕೊಬ್ಬು 37 kJ ಕೊಡುತ್ತದೆ.","sw.none":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು ಯಾವುದೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಶಕ್ತಿ ಇಲ್ಲ</b>. ನೀರು, ವಿಟಮಿನ್‌ಗಳು, ಖನಿಜಗಳು ಬೇಕು, ಆದರೆ ಶಕ್ತಿ ಕೊಡುವುದಿಲ್ಲ.","sw.sum":"ಕೂಡಿಸು: {c} × 17 + {pr} × 17 + {f} × 37 = <b>{E} kJ</b>, ಸುಮಾರು {K} kcal (ಆಹಾರ ಲೇಬಲ್‌ಗಳ ಮೇಲಿನ \"ಕ್ಯಾಲೊರಿಗಳು\").","sw.noFat":"ಇಲ್ಲಿ ಕೊಬ್ಬು ಇಲ್ಲ, ಆದ್ದರಿಂದ ಎಲ್ಲಾ ಶಕ್ತಿ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಮತ್ತು ಪ್ರೋಟೀನ್‌ನಿಂದಲೇ ಬರುತ್ತದೆ.","sw.allFat":"ಈ ಶಕ್ತಿಯೆಲ್ಲಾ ಕೊಬ್ಬಿನಿಂದಲೇ ಬರುತ್ತದೆ.","sw.fatPart":"ಆ ಶಕ್ತಿಯ {s}% ಕೊಬ್ಬು ಕೊಡುತ್ತದೆ. ಗ್ರಾಂಗೆ ಗ್ರಾಂ, ಕೊಬ್ಬಿನಲ್ಲಿ ಉಳಿದವುಗಳಿಗಿಂತ ಎರಡು ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚು ಶಕ್ತಿ ಇದೆ.","sw.x_orange":"ವಿಟಮಿನ್‌ಗಳು (ಕಿತ್ತಳೆಯ ವಿಟಮಿನ್ C ಯಂತೆ) ತುಂಬಾ ಸ್ವಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ಮಾತ್ರ ಬೇಕು, ಶಕ್ತಿ ಕೊಡುವುದಿಲ್ಲ. ಆರೋಗ್ಯದ ಚಿಂತೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.x_sugar":"ಸಾಮಾನ್ಯ ಸಕ್ಕರೆ ಎರಡು ಸಣ್ಣ ಸಕ್ಕರೆಗಳು, ಗ್ಲೂಕೋಸ್ ಮತ್ತು ಫ್ರಕ್ಟೋಸ್, ಸೇರಿ ಆದದ್ದು.","sw.x_peas":"ಪ್ರತಿ ಬಟಾಣಿ ಕೋಶದಲ್ಲೂ DNA ಇದೆ, ಜೀನ್‌ಗಳು ಅದೇ ಅಣುವಿನಿಂದ ಆಗಿವೆ; ಅದನ್ನು ಆಹಾರ ಶಕ್ತಿಯಾಗಿ ಎಣಿಸುವುದಿಲ್ಲ.","sw.x_build":"ದೇಹ ಸಕ್ಕರೆಯ ಪರಮಾಣುಗಳನ್ನು ಅಮೈನೊ ಆಮ್ಲಗಳಾಗಿಯೂ ಮರುರೂಪಿಸಬಹುದು; ಅವು ಸ್ನಾಯು ಪ್ರೋಟೀನ್‌ನ ಇಟ್ಟಿಗೆಗಳು.","sw.x_egg":"ಬೇಯಿಸಿದಾಗ ಮೊಟ್ಟೆಯ ಪ್ರೋಟೀನ್ ಸರಪಳಿಗಳು ಬಿಚ್ಚಿಕೊಂಡು ಗೋಜಲಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಿಳಿಭಾಗ ಗಟ್ಟಿಯಾಗುತ್ತದೆ.","sw.x_starch":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಪಿಷ್ಟ ಇದ್ದಾಗ ಕಂದು ಅಯೋಡಿನ್ ನೀಲಿ-ಕಪ್ಪಾಗುತ್ತದೆ (ಪ್ರಯೋಗಾಲಯದ ಮಾದರಿಗಳನ್ನು ಎಂದಿಗೂ ರುಚಿ ನೋಡಬೇಡ).","sw.try":"ಮಾಡಿ ನೋಡು: ಕೊಬ್ಬಿನ ಸ್ಲೈಡರ್ ಅನ್ನು ಮೇಲೆ ಎಳೆದು, ಶಕ್ತಿ ಪಟ್ಟಿಯ ಹಳದಿ ಭಾಗ ಉಳಿದವುಗಳಿಗಿಂತ ವೇಗವಾಗಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "x5":"ಜೀವಂತ ಅಂಗಾಂಶದ ರಾಸಾಯನಿಕ ವಿಶ್ಲೇಷಣೆ (ಟ್ರೈಕ್ಲೋರೋ ಅಸಿಟಿಕ್ ಆಮ್ಲದಲ್ಲಿ ಅರೆದು): ಆಮ್ಲದಲ್ಲಿ ಕರಗುವ ಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಪ್ರಾಥಮಿಕ ಚಯಾಪಚಯ ಉತ್ಪನ್ನಗಳು (ಸಕ್ಕರೆಗಳು, ಅಮೈನೋ ಆಮ್ಲಗಳು, ನ್ಯೂಕ್ಲಿಯೋಟೈಡ್‌ಗಳು, ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು) ಇವೆ; ಸಸ್ಯಗಳು ದ್ವಿತೀಯ ಚಯಾಪಚಯ ಉತ್ಪನ್ನಗಳನ್ನೂ ಮಾಡುತ್ತವೆ: ಆಲ್ಕಲಾಯ್ಡ್‌ಗಳು (ಮಾರ್ಫಿನ್), ವರ್ಣದ್ರವ್ಯಗಳು (ಕ್ಯಾರೊಟಿನಾಯ್ಡ್‌ಗಳು), ಸುಗಂಧ ತೈಲಗಳು, ರಬ್ಬರ್, ಅಂಟುಗಳು, ಔಷಧಗಳು (ಕರ್ಕ್ಯುಮಿನ್, ವಿನ್‌ಬ್ಲಾಸ್ಟಿನ್). 20 ಅಮೈನೋ ಆಮ್ಲಗಳಲ್ಲಿ ಅಗತ್ಯ ಅಮೈನೋ ಆಮ್ಲಗಳು ಆಹಾರದಿಂದಲೇ ಬರಬೇಕು; ನೀರಿನಲ್ಲಿ ಅಮೈನೋ ಆಮ್ಲ ದ್ವಿಧ್ರುವ ಅಯಾನ್ ಆಗಿ (–NH₃⁺, –C⁠O⁠O⁻) ಇರುತ್ತದೆ. ಲಿಪಿಡ್‌ಗಳು: ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು ಪರ್ಯಾಪ್ತ (C=C ಇಲ್ಲ, ಘನ ಕೊಬ್ಬು) ಅಥವಾ ಅಪರ್ಯಾಪ್ತ (ಎಣ್ಣೆ); ಗ್ಲಿಸರಾಲ್ + 3 ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು = ಟ್ರೈಗ್ಲಿಸರೈಡ್; ಫಾಸ್ಫೋಲಿಪಿಡ್‌ಗಳು (ಲೆಸಿಥಿನ್) ಕೋಶಪೊರೆಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತವೆ.",
  "name":"ಜೈವಿಕ ಅಣುಗಳು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು",
  "fsub":"ಆಹಾರದಲ್ಲಿ ಶಕ್ತಿ: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ (C) ಅಥವಾ ಪ್ರೋಟೀನ್ (P) ಪ್ರತಿ ಗ್ರಾಂಗೆ 17 kJ, ಕೊಬ್ಬು (F) ಪ್ರತಿ ಗ್ರಾಂಗೆ 37 kJ",
  "idea":"ಆಹಾರ ಕೆಲವು ಬಗೆಯ ದೊಡ್ಡ ಅಣುಗಳಿಂದ ಆಗಿದೆ. ಪಿಷ್ಟದಂತಹ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ಗಳು ಗ್ಲೂಕೋಸ್ ಘಟಕಗಳ ಸರಪಳಿಗಳು, ಪ್ರೋಟೀನ್‌ಗಳು ಅಮೈನೋ ಆಮ್ಲಗಳ ಸರಪಳಿಗಳು, ಕೊಬ್ಬುಗಳು ಮೂರು ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳಿಗೆ ಸೇರಿದ ಗ್ಲಿಸರಾಲ್. ದೇಹ ಇವುಗಳನ್ನು ಶಕ್ತಿಗೆ ಮತ್ತು ನಿರ್ಮಾಣಕ್ಕೆ ಒಡೆಯುತ್ತದೆ; ಒಂದು ಗ್ರಾಂ ಕೊಬ್ಬಿನಲ್ಲಿ ಒಂದು ಗ್ರಾಂ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಅಥವಾ ಪ್ರೋಟೀನ್‌ಗಿಂತ ಎರಡು ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚು ಶಕ್ತಿ ಇದೆ.",
  "p.c":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","p.p":"ಪ್ರೋಟೀನ್","p.f":"ಕೊಬ್ಬು",
  "ex.label":"🏷️ ಬಿಸ್ಕತ್ ಪೊಟ್ಟಣದ ಪೋಷಕಾಂಶ ಚೀಟಿ","ex.egg":"🍳 ಮೊಟ್ಟೆ ಬೇಯಿಸುವುದು","ex.starch":"🧪 ಅಯೋಡಿನ್‌ನಿಂದ ಪಿಷ್ಟ ಪರೀಕ್ಷೆ (ಪ್ರಯೋಗಾಲಯ)","ex.oil":"🫗 ತಿಂಡಿ ಅಂಗಡಿಯಲ್ಲಿ ಅಡುಗೆ ಎಣ್ಣೆ",
  "v.e":"ಶಕ್ತಿ","v.k":"ಕಿಲೋ ಕ್ಯಾಲೊರಿಯಲ್ಲಿ ಶಕ್ತಿ","v.sc":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ನಿಂದ","v.sp":"ಪ್ರೋಟೀನ್‌ನಿಂದ","v.sf":"ಕೊಬ್ಬಿನಿಂದ",
  "u.kcal":"{k} ಕಿಲೋ ಕ್ಯಾಲೊರಿ",
  "t1":"{c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ × 17 + {p} g ಪ್ರೋಟೀನ್ × 17 + {f} g ಕೊಬ್ಬು × 37 = {e} kJ (ಸುಮಾರು {k} ಕಿಲೋ ಕ್ಯಾಲೊರಿ).",
  "t2":"ಈ ಶಕ್ತಿಯ {s} % ಕೊಬ್ಬಿನಿಂದ ಬರುತ್ತದೆ: ಒಂದು ಗ್ರಾಂ ಕೊಬ್ಬಿನಲ್ಲಿ 37 kJ, ಒಂದು ಗ್ರಾಂ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಅಥವಾ ಪ್ರೋಟೀನ್‌ನ 17 kJ ಗಿಂತ ಎರಡು ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚು.",
  "t2z":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು ಇಲ್ಲ: ಶಕ್ತಿ ಇಲ್ಲ. ನೀರು, ಜೀವಸತ್ವಗಳು, ಖನಿಜಗಳು ದೇಹಕ್ಕೆ ಬೇಕು, ಆದರೆ ಶಕ್ತಿ ಕೊಡುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಪಿಷ್ಟ, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು ಯಾವ ಸಣ್ಣ ಘಟಕಗಳಿಂದ ಆಗಿವೆ? (ಗ್ಲೂಕೋಸ್; ಅಮೈನೋ ಆಮ್ಲಗಳು; ಗ್ಲಿಸರಾಲ್ + 3 ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು.) ಪ್ರತಿ ಜೋಡಣೆ ಒಂದು ನೀರಿನ ಅಣು ಹೊರಬರುವುದರಿಂದ ಆಗುತ್ತದೆ.",
  "t4.label":"ಬೇರೆ ಬೇರೆ ಆಹಾರಗಳನ್ನು ಸರಿಯಾಗಿ ಹೋಲಿಸಲು ಚೀಟಿಯಲ್ಲಿ 100 g ಗೆ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು ಬರೆಯಲಾಗುತ್ತದೆ. ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ, ಆಹಾರ ಯೋಜನೆಯಲ್ಲ: ಪ್ರತಿಯೊಬ್ಬರ ಅಗತ್ಯ ಬೇರೆ.",
  "t4.egg":"ಶಾಖದಿಂದ ಮೊಟ್ಟೆಯ ಬಿಳಿಭಾಗದ ಮಡಚಿದ ಪ್ರೋಟೀನ್ ಸರಪಳಿಗಳು ಬಿಚ್ಚಿಕೊಂಡು ಸಿಕ್ಕಿಕೊಳ್ಳುತ್ತವೆ (ಸ್ವಭಾವ ನಾಶ): ಪಾರದರ್ಶಕ ದ್ರವ ಬಿಳಿಯಾಗಿ ಗಟ್ಟಿಯಾಗುತ್ತದೆ, ತಣ್ಣಗಾದರೂ ಹಿಂದಿನಂತಾಗುವುದಿಲ್ಲ.",
  "t4.starch":"ಕಂದು ಅಯೋಡಿನ್ ದ್ರಾವಣ ಪಿಷ್ಟ ಇದ್ದರೆ ನೀಲಿ-ಕಪ್ಪಾಗುತ್ತದೆ. ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಶಿಕ್ಷಕರೊಂದಿಗೆ ಆಲೂಗಡ್ಡೆ ಅಥವಾ ಅನ್ನವನ್ನು ಪರೀಕ್ಷಿಸಿ; ಪ್ರಯೋಗಾಲಯದ ಮಾದರಿಗಳನ್ನು ಎಂದೂ ರುಚಿ ನೋಡಬೇಡಿ.",
  "t4.oil":"ಎಣ್ಣೆ ಮತ್ತು ಕೊಬ್ಬುಗಳು ಟ್ರೈಗ್ಲಿಸರೈಡ್‌ಗಳು: ಗ್ಲಿಸರಾಲ್ + 3 ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು. ಸರಪಳಿಗಳ ಬಾಗುಗಳು (C=C) ಬಿಗಿಯಾಗಿ ಜೋಡಣೆಯಾಗಲು ಬಿಡದ ಕಾರಣ ಎಣ್ಣೆಗಳು ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ದ್ರವ.",
  "c.label":"ಪೋಷಕಾಂಶ ಚೀಟಿ","c.egg":"ಬಿಳಿಭಾಗ ಬಿಳಿಯಾಗುತ್ತದೆ","c.blue":"ನೀಲಿ-ಕಪ್ಪು: ಪಿಷ್ಟ!","c.brown":"ಕಂದು: ಪಿಷ್ಟ ಇಲ್ಲ","c.lab":"ಆಲೂಗಡ್ಡೆಯ ಮೇಲೆ ಅಯೋಡಿನ್","c.oil":"ಎಣ್ಣೆಯಲ್ಲಿ ಕರಿಯುವುದು",
  "c.blocks":"ನಿರ್ಮಾಣ ಘಟಕಗಳು","c.carb":"ಗ್ಲೂಕೋಸ್ → ಪಿಷ್ಟ","c.prot":"ಅಮೈನೋ ಆಮ್ಲಗಳು → ಪ್ರೋಟೀನ್","c.fat":"ಗ್ಲಿಸರಾಲ್ + 3 ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು","c.energy":"ಶಕ್ತಿ (kJ)",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು. ಇದು kJ ಮತ್ತು ಕಿಲೋ ಕ್ಯಾಲೊರಿಯಲ್ಲಿ ಎಷ್ಟು ಶಕ್ತಿ?",
  "s1c":"ಕಿಲೋ ಕ್ಯಾಲೊರಿ: 4 × {c} + 4 × {p} + 9 × {f} = {k}",
  "a1":"{e} kJ (ಸುಮಾರು {k} ಕಿಲೋ ಕ್ಯಾಲೊರಿ)",
  "q2":"ಒಂದು ತಿಂಡಿಯಲ್ಲಿ {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇದೆ. ಅದು kJ ನಲ್ಲಿ ಎಷ್ಟು ಶಕ್ತಿ ಕೊಡುತ್ತದೆ?",
  "q3":"ಒಂದು ಆಹಾರದಲ್ಲಿ {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇದೆ. ಅದರ ಶಕ್ತಿಯ ಎಷ್ಟು ಶೇಕಡಾ ಕೊಬ್ಬಿನಿಂದ ಬರುತ್ತದೆ?",
  "q4p":"ಒಂದು ಪ್ರೋಟೀನ್ ಸರಪಳಿಯಲ್ಲಿ {n} ಅಮೈನೋ ಆಮ್ಲಗಳಿವೆ. ಅವುಗಳನ್ನು ಎಷ್ಟು ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು ಜೋಡಿಸುತ್ತವೆ, ಎಷ್ಟು ನೀರಿನ ಅಣುಗಳು ಹೊರಬಂದವು?",
  "q4s":"ಒಂದು ಪಿಷ್ಟ ಸರಪಳಿಯಲ್ಲಿ {n} ಗ್ಲೂಕೋಸ್ ಘಟಕಗಳಿವೆ. ಅವುಗಳನ್ನು ಎಷ್ಟು ಜೋಡಣೆಗಳು ಜೋಡಿಸುತ್ತವೆ, ಎಷ್ಟು ನೀರಿನ ಅಣುಗಳು ಹೊರಬಂದವು?",
  "s4a":"{n} ಘಟಕಗಳ ಸರಪಳಿಯಲ್ಲಿ ಪ್ರತಿ ಎರಡು ನೆರೆಯವುಗಳ ನಡುವೆ ಒಂದು ಜೋಡಣೆ: {n} − 1 = {b}",
  "s4b":"ಪ್ರತಿ ಜೋಡಣೆ ಒಂದು ನೀರಿನ ಅಣು ತೆಗೆಯುವುದರಿಂದ ಆಗುತ್ತದೆ: {b} H₂O",
  "a4":"{b} ಜೋಡಣೆಗಳು, {b} ನೀರಿನ ಅಣುಗಳು"
 }
}),
kw:{
  en:{law:["biomolecule","carbohydrate","protein","fats","nutrients","macronutrient","amino acid","fatty acid","glycerol","food energy","kilojoule"],
    ex:{label:["food label","nutrition label","nutrition facts","biscuit","packet","per 100 g"],egg:["egg","omelette","egg white"],starch:["starch test","iodine test","potato","blue-black","blue black"],oil:["cooking oil","oil","ghee","frying","tablespoon"],orange:["orange","vitamin c","vitamins","scurvy","rickets","night blindness","deficiency disease"],sugar:["glycosidic","disaccharide","glucose and fructose","glucose + fructose","invert sugar","sugar cubes"],peas:["nucleic acid","nucleotide","green peas","deoxyribose","ribose"],build:["sugar into amino acids","sugar to amino acids","into amino acids","build proteins","muscle protein","carbon skeleton"]},
    param:{c:["carbohydrate"],p:["protein"],f:["fat"]},bm:["biomolecule","macronutrient","food label","fatty acid","sugar into amino acids","sugar to amino acids","sugar atoms"],
    cw:["carbohydrate","carbs","starch","sugar"],gram:["gram"],pw:["protein"],fw:["fat","oil"]},
  es:{law:["biomolécula","carbohidrato","proteína","grasas","nutrientes","aminoácido","ácido graso","glicerol","energía de los alimentos"],
    ex:{label:["etiqueta nutricional","información nutricional","galleta","paquete"],egg:["huevo","tortilla","clara"],starch:["prueba del almidón","prueba de yodo","papa","patata","azul oscuro"],oil:["aceite de cocina","aceite","freír","cucharada"],orange:["naranja","vitamina c","vitaminas","escorbuto","raquitismo","ceguera nocturna"],sugar:["glucosídico","disacárido","glucosa y fructosa","azúcar invertido","terrones de azúcar"],peas:["ácidos nucleicos","ácido nucleico","nucleótido","guisante","desoxirribosa"],build:["azúcar en aminoácidos","del azúcar a los aminoácidos","proteína muscular","esqueleto de carbono"]},
    param:{c:["carbohidrato"],p:["proteína"],f:["grasa"]},bm:["biomolécula","etiqueta nutricional","ácido graso","azúcar a los aminoácidos","azúcar en aminoácidos"],
    cw:["carbohidrato","almidón","azúcar"],gram:["gramo"],pw:["proteína"],fw:["grasa","aceite"]},
  hi:{law:["जैव अणु","कार्बोहाइड्रेट","प्रोटीन","वसा","पोषक तत्व","अमीनो अम्ल","वसा अम्ल","ग्लिसरॉल"],
    ex:{label:["पोषण लेबल","लेबल","बिस्कुट","पैकेट"],egg:["अंडा","अंडे","आमलेट"],starch:["स्टार्च परीक्षण","आयोडीन परीक्षण","आलू","नीला-काला"],oil:["खाना पकाने का तेल","तेल","घी","तलना","चम्मच"],orange:["संतरा","संतरे","विटामिन","स्कर्वी","रतौंधी","रिकेट्स"],sugar:["ग्लाइकोसाइडी","डाइसैकेराइड","ग्लूकोज़ और फ्रक्टोज़","सुक्रोस"],peas:["न्यूक्लिक अम्ल","न्यूक्लियोटाइड","मटर","डीऑक्सीराइबोस"],build:["शर्करा से अमीनो अम्ल","अमीनो अम्ल बनते","पेशी प्रोटीन","कार्बन ढाँचा"]},
    param:{c:["कार्बोहाइड्रेट"],p:["प्रोटीन"],f:["वसा"]},bm:["जैव अणु","पोषण लेबल","वसा अम्ल","ग्लाइकोसाइडी","न्यूक्लिक अम्ल","स्कर्वी","रतौंधी","शर्करा से अमीनो अम्ल"],
    cw:["कार्बोहाइड्रेट","स्टार्च","शर्करा"],gram:["ग्राम"],pw:["प्रोटीन"],fw:["वसा","तेल"]},
  te:{law:["జీవ అణువ","కార్బోహైడ్రేట్","ప్రోటీన్","కొవ్వుల","పోషకాల","అమైనో ఆమ్ల","కొవ్వు ఆమ్ల","గ్లిసరాల్"],
    ex:{label:["పోషకాహార లేబుల్","లేబుల్","బిస్కెట్","ప్యాకెట్"],egg:["గుడ్డు","ఆమ్లెట్","తెల్లసొన"],starch:["పిండిపదార్థ పరీక్ష","అయోడిన్ పరీక్ష","బంగాళదుంప","నీలి-నలుపు"],oil:["వంట నూనె","నూనె","నెయ్యి","వేయించ","చెంచా"],orange:["నారింజ","విటమిన్","స్కర్వీ","రేచీకటి","రికెట్స్"],sugar:["గ్లైకోసైడిక్","డైశాకరైడ్","గ్లూకోజ్, ఫ్రక్టోజ్","సుక్రోజ్"],peas:["కేంద్రకామ్ల","న్యూక్లియోటైడ్","బఠానీ","డీఆక్సీరైబోజ్"],build:["చక్కెర నుండి అమైనో ఆమ్ల","అమైనో ఆమ్లాలుగా","కండర ప్రోటీన్","కార్బన్ అస్థిపంజర"]},
    param:{c:["కార్బోహైడ్రేట్"],p:["ప్రోటీన్"],f:["కొవ్వు"]},bm:["జీవ అణువ","పోషకాహార లేబుల్","కొవ్వు ఆమ్ల","గ్లైకోసైడిక్","కేంద్రకామ్ల","స్కర్వీ","రేచీకటి","చక్కెర నుండి అమైనో ఆమ్ల"],
    cw:["కార్బోహైడ్రేట్","పిండిపదార్థ","చక్కెర"],gram:["గ్రా"],pw:["ప్రోటీన్"],fw:["కొవ్వు","నూనె"]},
  ta:{law:["உயிர் மூலக்கூறு","கார்போஹைட்ரேட்","புரதம்","கொழுப்புகள்","ஊட்டச்சத்து","அமினோ அமில","கொழுப்பு அமில","கிளிசரால்"],
    ex:{label:["ஊட்டச்சத்து சீட்டு","சீட்டு","பிஸ்கட்","பொட்டல"],egg:["முட்டை","ஆம்லெட்","வெள்ளைக்கரு"],starch:["மாவுச்சத்து சோதனை","அயோடின் சோதனை","உருளைக்கிழங்கு","நீலக் கருப்பு"],oil:["சமையல் எண்ணெய்","எண்ணெய்","நெய்","பொரி","கரண்டி"],orange:["ஆரஞ்சு","ஆரஞ்சில்","வைட்டமின்","ஸ்கர்வி","மாலைக்கண்","ரிக்கெட்ஸ்"],sugar:["கிளைக்கோசைடு","இரட்டைச் சர்க்கரை","குளுக்கோஸ், ஃப்ரக்டோஸ்","சுக்ரோஸ்"],peas:["நியூக்ளிக் அமில","நியூக்ளியோடைடு","பட்டாணி","டிஆக்சிரைபோஸ்"],build:["சர்க்கரையிலிருந்து அமினோ அமில","அமினோ அமிலங்களாக","தசைப் புரத","கார்பன் கூடு"]},
    param:{c:["கார்போஹைட்ரேட்"],p:["புரத"],f:["கொழுப்பு"]},bm:["உயிர் மூலக்கூறு","ஊட்டச்சத்து சீட்டு","கொழுப்பு அமில","கிளைக்கோசைடு","நியூக்ளிக் அமில","ஸ்கர்வி","மாலைக்கண்","சர்க்கரையிலிருந்து அமினோ அமில"],
    cw:["கார்போஹைட்ரேட்","மாவுச்சத்து","சர்க்கரை"],gram:["கிராம்","கி."],pw:["புரத"],fw:["கொழுப்பு","எண்ணெய்"]},
  kn:{law:["ಜೈವಿಕ ಅಣು","ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","ಪ್ರೋಟೀನ್","ಕೊಬ್ಬುಗಳು","ಪೋಷಕಾಂಶ","ಅಮೈನೋ ಆಮ್ಲ","ಕೊಬ್ಬಿನ ಆಮ್ಲ","ಗ್ಲಿಸರಾಲ್"],
    ex:{label:["ಪೋಷಕಾಂಶ ಚೀಟಿ","ಪೋಷಕಾಂಶ ಲೇಬಲ್","ಲೇಬಲ್","ಬಿಸ್ಕತ್","ಪೊಟ್ಟಣ"],egg:["ಮೊಟ್ಟೆ","ಆಮ್ಲೆಟ್","ಬಿಳಿಭಾಗ"],starch:["ಪಿಷ್ಟ ಪರೀಕ್ಷೆ","ಅಯೋಡಿನ್ ಪರೀಕ್ಷೆ","ಆಲೂಗಡ್ಡೆ","ನೀಲಿ-ಕಪ್ಪು"],oil:["ಅಡುಗೆ ಎಣ್ಣೆ","ಎಣ್ಣೆ","ತುಪ್ಪ","ಕರಿಯ","ಚಮಚ"],orange:["ಕಿತ್ತಳೆ","ಜೀವಸತ್ವ","ಸ್ಕರ್ವಿ","ಇರುಳುಗುರುಡು","ರಿಕೆಟ್ಸ್"],sugar:["ಗ್ಲೈಕೋಸೈಡಿಕ್","ಡೈಸ್ಯಾಕರೈಡ್","ಗ್ಲೂಕೋಸ್, ಫ್ರಕ್ಟೋಸ್","ಸುಕ್ರೋಸ್"],peas:["ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲ","ನ್ಯೂಕ್ಲಿಯೋಟೈಡ್","ಬಟಾಣಿ","ಡಿಆಕ್ಸಿರೈಬೋಸ್"],build:["ಸಕ್ಕರೆಯಿಂದ ಅಮೈನೋ ಆಮ್ಲ","ಅಮೈನೋ ಆಮ್ಲಗಳಾಗಿ","ಸ್ನಾಯು ಪ್ರೋಟೀನ್","ಕಾರ್ಬನ್ ಅಸ್ಥಿಪಂಜರ"]},
    param:{c:["ಕಾರ್ಬೋಹೈಡ್ರೇಟ್"],p:["ಪ್ರೋಟೀನ್"],f:["ಕೊಬ್ಬು"]},bm:["ಜೈವಿಕ ಅಣು","ಪೋಷಕಾಂಶ","ಕೊಬ್ಬಿನ ಆಮ್ಲ","ಗ್ಲೈಕೋಸೈಡಿಕ್","ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲ","ಸ್ಕರ್ವಿ","ಇರುಳುಗುರುಡು","ಸಕ್ಕರೆಯಿಂದ ಅಮೈನೋ ಆಮ್ಲ"],
    cw:["ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","ಪಿಷ್ಟ","ಸಕ್ಕರೆ"],gram:["ಗ್ರಾಂ"],pw:["ಪ್ರೋಟೀನ್"],fw:["ಕೊಬ್ಬು","ಎಣ್ಣೆ"]}
}
});
})(window.TB);
