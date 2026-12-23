// Organic Structure Determination: infrared bands, ¹³C and ¹H NMR (chemical shift, integration, n + 1 splitting), mass spectrum
// fragments, chromatography (Rf and retention time) — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='orgspectra', tx=TB.tr(ID);
const PPM='pp\u2060m', MIN='mi\u2060n', J='\u2060', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
const MODES=['ν̃ (cm⁻¹)','¹³C δ','¹H δ · n + 1','m/z','R_f · t_R'], MK=['ir','c13','h1','ms','chr'];
// IR bands (AQA data sheet style): lo, hi (cm⁻¹), bond, key
const BANDS=[[3230,3550,'O–H','oh'],[2500,3000,'O–H','oha'],[3300,3500,'N–H','nh'],[2850,3300,'C–H','ch'],[1680,1750,'C=O','co'],[1620,1680,'C=C','cc'],[1000,1300,'C–O','c_o']];
// compounds: formula, M, IR bands present (key, depth), ¹³C shifts, ¹H [δ, H count, neighbouring H], mass peaks [m/z, %], fragment labels, boiling point (°C)
const CMP=[
  {k:'eth',f:'CH₃CH₂OH',M:46,ir:[['oh',0.75],['ch',0.45],['c_o',0.55]],c13:[[58,'C–O'],[18,'CH₃']],h1:[[1.2,3,2],[3.7,2,3],[2.6,1,0]],ms:[[46,25],[45,35],[31,100],[29,25],[15,10]],fr:{31:'CH₂OH⁺',29:'C₂H₅⁺',45:'C₂H₅O⁺',15:'CH₃⁺'},bp:78},
  {k:'acid',f:'CH₃COOH',M:60,ir:[['oha',0.7],['co',0.85],['c_o',0.5]],c13:[[178,'C=O'],[21,'CH₃']],h1:[[2.1,3,0],[11.5,1,0]],ms:[[60,70],[45,90],[43,100],[15,20]],fr:{45:'COOH⁺',43:'CH₃CO⁺',15:'CH₃⁺'},bp:118},
  {k:'ket',f:'CH₃COCH₃',M:58,ir:[['co',0.85],['ch',0.4]],c13:[[206,'C=O'],[30,'CH₃']],h1:[[2.2,6,0]],ms:[[58,30],[43,100],[15,15]],fr:{43:'CH₃CO⁺',15:'CH₃⁺'},bp:56},
  {k:'ald',f:'CH₃CH₂CHO',M:58,ir:[['co',0.85],['ch',0.5]],c13:[[203,'C=O'],[37,'CH₂'],[6,'CH₃']],h1:[[1.1,3,2],[2.5,2,4],[9.8,1,2]],ms:[[58,60],[57,30],[29,100],[28,40]],fr:{57:'C₂H₅CO⁺',29:'CHO⁺ / C₂H₅⁺',28:'C₂H₄⁺'},bp:49},
  {k:'est',f:'CH₃COOCH₂CH₃',M:88,ir:[['co',0.85],['c_o',0.7],['ch',0.4]],c13:[[171,'C=O'],[60,'O–CH₂'],[21,'CH₃–C=O'],[14,'CH₃']],h1:[[2.0,3,0],[4.1,2,3],[1.3,3,2]],ms:[[88,15],[73,10],[43,100],[29,20]],fr:{73:'CH₃COO⁺',43:'CH₃CO⁺',29:'C₂H₅⁺'},bp:77},
  {k:'amn',f:'CH₃CH₂NH₂',M:45,ir:[['nh',0.55],['ch',0.45]],c13:[[37,'C–N'],[19,'CH₃']],h1:[[1.1,3,2],[2.7,2,3],[1.3,2,0]],ms:[[45,40],[44,30],[30,100],[15,10]],fr:{30:'CH₂NH₂⁺',44:'C₂H₆N⁺',15:'CH₃⁺'},bp:17}];
const CN=CMP.map(c=>F(c.f)), SPL=['s','d','t','q','qn'];
const bandAt=(c,k)=>c.ir.map(([b])=>BANDS.find(B=>B[3]===b)).filter(B=>k>=B[0]&&k<=B[1]);
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m], ci=Math.max(0,CN.indexOf(p.cmp)), C=CMP[ci];
  const k=clamp(+p.k||1700,500,4000), hit=bandAt(C,k), fp=k<1500;
  const df=clamp(+p.df||8,1,12), ds=clamp(+p.ds||4,0.1,12), dsc=Math.min(ds,df), Rf=dsc/df, tR=1+C.bp/20;
  const base=C.ms.reduce((a,b)=>b[1]>a[1]?b:a);
  const H=C.h1.reduce((a,b)=>a+b[1],0);
  return {m,md,ci,C,k,hit,fp,df,ds:dsc,Rf,tR,base,H}; }
const I18N={
 en:{
   "sw.st.breath":"A police breath tester shines infrared light through a driver's breath to check for alcohol.","sw.st.nail":"A lab checks what is in nail-polish remover.","sw.st.fruity":"A lab studies the chemical that gives a pear its fruity smell.","sw.st.forensic":"A forensic lab tests an unknown liquid found at a scene.","sw.st.leaf":"In a school lab, the colours of a leaf are separated on a strip of coated plastic (a {tlc} plate).","sw.st.sport":"An anti-doping lab tests an athlete's sample.","sw.show0":"The board shows the <b>{m}</b>.","sw.show":"The board shows the <b>{m}</b> of {cn} ({f}).","sw.and":"and","sw.ir.idea":"Infrared is invisible \"heat light\". Each kind of bond between atoms soaks up its own kind of infrared, given as a wavenumber in cm⁻¹ (waves per centimetre).","sw.ir.hit":"At {k} cm⁻¹ the <b>{b}</b> bond soaks up light, so the line dips down.","sw.ir.no":"At {k} cm⁻¹ no bond in {cn} soaks up light, so the line stays high.","sw.ir.dips":"{cu} has dips for: {l}.","sw.ir.fp":"Below 1500 is the \"fingerprint\" zone, different for every compound.","sw.ir.breath":"A deeper C–H dip means more alcohol.","sw.ir.try":"Try it: move the wavenumber slider onto a dip and see which bond it names.","sw.c.idea":"Carbon {nmr} scans the carbon atoms with a strong magnet. Each <b>different kind</b> of carbon gives one peak; carbons in identical spots share a peak.","sw.c.some":"{cu} has {nc} carbons but only {n} kinds (some sit in identical spots), so <b>{n} peaks</b>.","sw.c.all":"{cu} has {nc} carbons, all different, so <b>{n} peaks</b>.","sw.c.pos":"They sit at {l} {pj} ({pr}: the position on the scale). Carbons joined to oxygen sit further along, at bigger numbers.","sw.c.try":"Try it: pick another compound and count its peaks.","sw.h.idea":"Hydrogen {nmr} scans the hydrogen atoms. Each kind of hydrogen gives a peak; a <b>bigger</b> peak means more hydrogens; a peak <b>splits</b> into (neighbour hydrogens + 1) lines.","sw.h.pk":"{cu} gives {n} peaks: {l}.","sw.h.pk1":"{cu} gives {n} peak: {l}.","sw.h.it":"at {a} {pj}, {h} H, {nb} neighbours → {ln} lines","sw.h.it0":"at {a} {pj}, {h} H, {nb} neighbours → {ln} line","sw.h.size":"Sizes compare as {l}, the same as the hydrogen counts.","sw.h.try":"Try it: pick another compound and see how the peaks split.","sw.m.idea":"A mass spectrometer breaks molecules into pieces and weighs them. m/z is the mass of each piece; the tallest bar is the most common piece.","sw.m.last":"The last peak, at m/z = <b>{M}</b>, is the whole molecule, so {cn} has mass {M}.","sw.m.top":"The tallest peak, at m/z = {b}, is the piece {f}: {M} − {b} = {d} broke off.","sw.m.try":"Try it: pick propanone, then propanal: both weigh 58, but their pieces differ.","sw.t.idea":"In chromatography a liquid (the solvent) creeps up a strip and carries each substance its own distance. Rf = spot distance ÷ solvent distance.","sw.t.over":"A spot can never pass the solvent, so {ds} cm is impossible here: the board stops it at the front, {df} cm. Rf = <b>1</b>.","sw.t.rf":"The spot moved {ds} cm and the solvent {df} cm: {ds} ÷ {df} = <b>{rf}</b>.","sw.t.hi":"Near 1: it travels almost with the solvent.","sw.t.lo":"Small: it sticks to the strip.","sw.t.mid":"It travels part of the way.","sw.t.gc":"In gas chromatography (a long heated tube) {cn} comes out after {t} minutes; each substance has its own time.","sw.t.try":"Try it: move the spot distance slider and watch the spot and the Rf change.",
  "name":"Organic Structure Determination: IR, NMR, Mass Spectra & Chromatography",
  "fsub":"IR: bonds absorb at set wavenumbers (O–H 3230–3550, broad 2500–3000 in acids, C=O 1680–1750, C–O 1000–1300 cm⁻¹); ¹³C NMR: one peak per carbon environment; ¹H NMR: shift δ (ppm from TMS), peak area ∝ number of H, n neighbouring H split a peak into n + 1; mass spectrum: M⁺ gives Mr, fragments give pieces; chromatography: Rf = distance moved by spot ÷ distance moved by solvent",
  "idea":"Chemists identify an unknown organic compound by combining evidence. Infrared shows which bonds (functional groups) are present. Mass spectrometry gives the molecular mass and pieces of the molecule. ¹³C NMR counts carbon environments and ¹H NMR shows hydrogen environments, how many H are in each, and how many H sit next door. Chromatography separates mixtures and compares them with standards.",
  "p.md":"what to show","p.cmp":"compound","p.k":"wavenumber ν̃","p.ds":"spot distance","p.df":"solvent front distance",
  "ex.breath":"🚗 Breathalyser: IR detects ethanol","ex.nail":"💅 Nail-polish remover: ¹³C NMR of propanone","ex.fruity":"🍐 Fruity ester: ¹H NMR splitting","ex.forensic":"🕵️ Forensic lab: mass spectrum of an unknown","ex.leaf":"🌿 Leaf pigments on a TLC plate","ex.sport":"🏅 Drug testing in sport: gas chromatography",
  "mode.ir":"infrared spectrum","mode.c13":"¹³C NMR","mode.h1":"¹H NMR","mode.ms":"mass spectrum","mode.chr":"chromatography",
  "cmp.eth":"ethanol","cmp.acid":"ethanoic acid","cmp.ket":"propanone","cmp.ald":"propanal","cmp.est":"ethyl ethanoate","cmp.amn":"ethylamine",
  "b.oh":"alcohol","b.oha":"carboxylic acid","b.nh":"amine","b.ch":"alkyl","b.co":"carbonyl","b.cc":"alkene","b.c_o":"alcohol, ester, acid",
  "spl.s":"singlet","spl.d":"doublet","spl.t":"triplet","spl.q":"quartet","spl.qn":"quintet",
  "v.bond":"bond absorbing here","v.none":"no strong band here","v.fp":"fingerprint region (below 1500 cm⁻¹)","v.npk":"number of peaks","v.shifts":"chemical shifts δ","v.ratio":"integration ratio","v.Mp":"molecular ion M⁺","v.base":"base peak","v.Rf":"Rf value","v.tR":"retention time",
  "ir1":"At {k} cm⁻¹: {b}. {c} shows bands for {list}.","ir2":"Each bond vibrates at its own frequency and absorbs that infrared. Below 1500 cm⁻¹ the fingerprint region is unique to each compound; matching it to a database identifies the compound.",
  "c131":"{c} has {n} carbon environments, so {n} peaks: {list} ppm.","c132":"Carbons next to oxygen or in C=O are deshielded and appear at larger δ (C=O around 160–220 ppm); TMS at δ = 0 is the reference.",
  "h11":"{c} gives {n} peaks: {list}. The areas are in the ratio {ratio}.","h12":"n + 1 rule: a peak is split by the H atoms on the next carbon; 2 neighbours give a triplet, 3 give a quartet. O–H and N–H peaks are usually singlets. Solvents such as CDCl₃ contain no ¹H.",
  "ms1":"The molecular ion M⁺ at m/z = {M} gives the relative molecular mass. The tallest (base) peak at m/z = {b} is {f}.","ms2":"Fragments break off at weak bonds; a peak at M − 15 means a lost CH₃, M − 29 a lost C₂H₅ or CHO.",
  "chr1":"The spot moved {ds} cm while the solvent moved {df} cm: Rf = {rf}. In gas chromatography {c} comes out after {tr} min.","chr2":"Rf depends on how strongly a substance sticks to the stationary phase compared with how well it dissolves in the mobile phase. Same Rf (or retention time) with the same conditions suggests the same substance.",
  "ask.ir":"Ask: how would the spectrum change if ethanol were oxidised to ethanoic acid?",
  "ask.c13":"Ask: why does propanone give only two ¹³C peaks although it has three carbons?",
  "ask.h1":"Ask: what splitting would the CH₂ next to a CH₃ group show, and why?",
  "ask.ms":"Ask: two compounds both have M⁺ = 58. How could the fragments tell propanone from propanal?",
  "ask.chr":"Ask: why must the baseline be drawn in pencil and stay above the solvent level?",
  "x.breath":"Roadside breathalysers measure how much infrared is absorbed by C–H bonds in ethanol in the breath; more absorption means more alcohol.",
  "x.nail":"Propanone is the solvent in most nail-polish removers. Its symmetry gives just two ¹³C peaks: the C=O near 206 ppm and both CH₃ groups at 30 ppm.",
  "x.fruity":"Esters give fruits their smells. In ethyl ethanoate the O–CH₂ quartet and the CH₃ triplet show an ethyl group; the CH₃ next to C=O is a singlet.",
  "x.forensic":"Forensic scientists run unknown residues through gas chromatography and mass spectrometry (GC-MS) and match the fragments with a library.",
  "x.leaf":"Thin-layer chromatography splits leaf extract into coloured pigments (carotene runs furthest, chlorophylls less) in a school lab.",
  "x.sport":"Anti-doping labs use gas chromatography: each substance leaves the column at its own retention time, and mass spectrometry confirms it.",
  "safe":"Classroom note: spectra here are simplified teaching versions; real samples are run by trained staff in a lab.",
  "q1ir":"On the board: in the infrared spectrum of {c}, is there an absorption at {k} cm⁻¹? Which bond causes it?",
  "q1c13":"On the board: how many peaks are in the ¹³C NMR spectrum of {c}, and roughly where?",
  "q1h1":"On the board: describe the ¹H NMR spectrum of {c}: number of peaks, integration ratio and splitting of each.",
  "q1ms":"On the board: the mass spectrum of {c} has peaks at m/z {list}. Give the molecular mass and identify the base peak fragment.",
  "q1chr":"On the board: a spot moves {ds} cm on a TLC plate while the solvent front moves {df} cm. Find the Rf value.",
  "q2.acid":"An IR spectrum has a very broad band at 2500–3000 cm⁻¹ and a sharp band at 1710 cm⁻¹. Which functional group is present?",
  "q2.alc":"An IR spectrum has a broad band at 3230–3550 cm⁻¹, a band at 1050 cm⁻¹ and no band near 1700 cm⁻¹. Which functional group is present?",
  "q2.carb":"An IR spectrum has a strong band at 1715 cm⁻¹ and no band above 3000 cm⁻¹ except C–H. Which kind of compound could it be?",
  "q3":"A ¹H NMR peak comes from H atoms with {n} H atoms on the neighbouring carbon(s). How is it split?",
  "q4.p2ol":"How many peaks does the ¹³C NMR spectrum of propan-2-ol, CH₃CH(OH)CH₃, show?",
  "q4.p1ol":"How many peaks does the ¹³C NMR spectrum of propan-1-ol, CH₃CH₂CH₂OH, show?",
  "q4.but":"How many peaks does the ¹³C NMR spectrum of butane, CH₃CH₂CH₂CH₃, show?",
  "q4.bz":"How many peaks does the ¹³C NMR spectrum of benzene, C₆H₆, show?",
  "q5":"A compound has M⁺ at m/z = {M} and a large peak at m/z = {f}. What mass has been lost, and which group could it be?",
  "q6":"On a chromatogram the solvent front is {df} cm from the baseline and a spot is {ds} cm from it. Find the Rf value.",
  "s.n1":"n neighbouring H → n + 1 lines","s.sym":"count the different carbon environments (symmetry)","s.lost":"M − fragment = mass lost",
  "a.acid":"carboxylic acid (O–H + C=O)","a.alc":"alcohol (O–H, C–O)","a.carb":"aldehyde or ketone (C=O)",
  "c.T":"transmittance %","c.wn":"wavenumber / cm⁻¹","c.fp":"fingerprint","c.ppm":"δ / ppm","c.tms":"TMS","c.mz":"m/z","c.ab":"abundance %","c.base":"baseline","c.front":"solvent front","c.gc":"gas chromatogram","c.min":"time / min",
  "c.sir":"bonds absorb infrared at their own wavenumbers","c.sc13":"one ¹³C peak for each carbon environment","c.sh1":"shift, area and n + 1 splitting reveal the hydrogens","c.sms":"M⁺ gives the molecular mass; fragments give the pieces","c.schr":"Rf = spot distance ÷ solvent distance"
 },
 es:{
   "sw.st.breath":"Un alcoholímetro de la policía hace pasar luz infrarroja por el aliento de un conductor para detectar alcohol.","sw.st.nail":"Un laboratorio comprueba qué contiene el quitaesmalte.","sw.st.fruity":"Un laboratorio estudia la sustancia que da a la pera su olor afrutado.","sw.st.forensic":"Un laboratorio forense analiza un líquido desconocido hallado en una escena.","sw.st.leaf":"En el laboratorio escolar, los colores de una hoja se separan en una tira de plástico recubierto (una placa de cromatografía en capa fina).","sw.st.sport":"Un laboratorio antidopaje analiza la muestra de un deportista.","sw.show0":"La pizarra muestra la <b>{m}</b>.","sw.show":"La pizarra muestra: <b>{m}</b> de {cn} ({f}).","sw.and":"y","sw.ir.idea":"El infrarrojo es \"luz de calor\" invisible. Cada tipo de enlace entre átomos absorbe su propio tipo de infrarrojo, dado como número de onda en cm⁻¹ (ondas por centímetro).","sw.ir.hit":"A {k} cm⁻¹ el enlace <b>{b}</b> absorbe luz, así que la línea baja.","sw.ir.no":"A {k} cm⁻¹ ningún enlace de {cn} absorbe luz, así que la línea sigue arriba.","sw.ir.dips":"{cu} tiene bajadas para: {l}.","sw.ir.fp":"Por debajo de 1500 está la zona de \"huella dactilar\", distinta para cada compuesto.","sw.ir.breath":"Una bajada C–H más honda significa más alcohol.","sw.ir.try":"Pruébalo: lleva el control de número de onda sobre una bajada y mira qué enlace nombra.","sw.c.idea":"La RMN de carbono explora los átomos de carbono con un imán fuerte. Cada <b>tipo distinto</b> de carbono da un pico; los carbonos en posiciones idénticas comparten pico.","sw.c.some":"{cu} tiene {nc} carbonos pero solo {n} tipos (algunos están en posiciones idénticas), así que hay <b>{n} picos</b>.","sw.c.all":"{cu} tiene {nc} carbonos, todos distintos, así que hay <b>{n} picos</b>.","sw.c.pos":"Están en {l} {pj} ({pr}: la posición en la escala). Los carbonos unidos a oxígeno quedan más adelante, en números mayores.","sw.c.try":"Pruébalo: elige otro compuesto y cuenta sus picos.","sw.h.idea":"La RMN de hidrógeno explora los átomos de hidrógeno. Cada tipo de hidrógeno da un pico; un pico <b>más grande</b> significa más hidrógenos; un pico se <b>divide</b> en (hidrógenos vecinos + 1) líneas.","sw.h.pk":"{cu} da {n} picos: {l}.","sw.h.pk1":"{cu} da {n} pico: {l}.","sw.h.it":"en {a} {pj}, {h} H, {nb} vecinos → {ln} líneas","sw.h.it0":"en {a} {pj}, {h} H, {nb} vecinos → {ln} línea","sw.h.size":"Los tamaños se comparan como {l}, igual que el número de hidrógenos.","sw.h.try":"Pruébalo: elige otro compuesto y mira cómo se dividen los picos.","sw.m.idea":"Un espectrómetro de masas rompe las moléculas en trozos y los pesa. m/z es la masa de cada trozo; la barra más alta es el trozo más común.","sw.m.last":"El último pico, en m/z = <b>{M}</b>, es la molécula entera, así que {cn} tiene masa {M}.","sw.m.top":"El pico más alto, en m/z = {b}, es el trozo {f}: se desprendieron {M} − {b} = {d}.","sw.m.try":"Pruébalo: elige propanona y luego propanal: ambos pesan 58, pero sus trozos son distintos.","sw.t.idea":"En la cromatografía un líquido (el disolvente) sube por una tira y lleva cada sustancia a su propia distancia. Rf = distancia de la mancha ÷ distancia del disolvente.","sw.t.over":"Una mancha nunca puede pasar al disolvente, así que {ds} cm es imposible aquí: la pizarra la detiene en el frente, a {df} cm. Rf = <b>1</b>.","sw.t.rf":"La mancha avanzó {ds} cm y el disolvente {df} cm: {ds} ÷ {df} = <b>{rf}</b>.","sw.t.hi":"Cerca de 1: viaja casi junto con el disolvente.","sw.t.lo":"Pequeño: se pega a la tira.","sw.t.mid":"Recorre parte del camino.","sw.t.gc":"En la cromatografía de gases (un tubo largo calentado), {cn} sale a los {t} minutos; cada sustancia tiene su propio tiempo.","sw.t.try":"Pruébalo: mueve el control de distancia de la mancha y mira cómo cambian la mancha y el Rf.",
  "name":"Determinación de estructuras orgánicas: IR, RMN, espectros de masas y cromatografía",
  "fsub":"IR: los enlaces absorben a números de onda fijos (O–H 3230–3550, ancho 2500–3000 en ácidos, C=O 1680–1750, C–O 1000–1300 cm⁻¹); RMN de ¹³C: un pico por entorno de carbono; RMN de ¹H: desplazamiento δ (ppm desde TMS), área ∝ número de H, n H vecinos dividen la señal en n + 1; espectro de masas: M⁺ da la Mr y los fragmentos dan las piezas; cromatografía: Rf = distancia de la mancha ÷ distancia del disolvente",
  "idea":"Los químicos identifican un compuesto orgánico desconocido combinando pruebas. El infrarrojo muestra qué enlaces (grupos funcionales) hay. La espectrometría de masas da la masa molecular y trozos de la molécula. La RMN de ¹³C cuenta los entornos de carbono y la de ¹H muestra los entornos de hidrógeno, cuántos H hay en cada uno y cuántos H tiene al lado. La cromatografía separa mezclas y las compara con patrones.",
  "p.md":"qué mostrar","p.cmp":"compuesto","p.k":"número de onda ν̃","p.ds":"distancia de la mancha","p.df":"distancia del frente del disolvente",
  "ex.breath":"🚗 Alcoholímetro: el IR detecta etanol","ex.nail":"💅 Quitaesmalte: RMN de ¹³C de la propanona","ex.fruity":"🍐 Éster afrutado: desdoblamiento en RMN de ¹H","ex.forensic":"🕵️ Laboratorio forense: espectro de masas de una incógnita","ex.leaf":"🌿 Pigmentos de hoja en una placa de capa fina","ex.sport":"🏅 Control antidopaje: cromatografía de gases",
  "mode.ir":"espectro infrarrojo","mode.c13":"RMN de ¹³C","mode.h1":"RMN de ¹H","mode.ms":"espectro de masas","mode.chr":"cromatografía",
  "cmp.eth":"etanol","cmp.acid":"ácido etanoico","cmp.ket":"propanona","cmp.ald":"propanal (aldehído)","cmp.est":"etanoato de etilo","cmp.amn":"etilamina",
  "b.oh":"alcohol","b.oha":"ácido carboxílico","b.nh":"amina","b.ch":"alquilo","b.co":"carbonilo","b.cc":"alqueno","b.c_o":"alcohol, éster, ácido",
  "spl.s":"singlete","spl.d":"doblete","spl.t":"triplete","spl.q":"cuadruplete","spl.qn":"quintuplete",
  "v.bond":"enlace que absorbe aquí","v.none":"sin banda fuerte aquí","v.fp":"región de la huella dactilar (bajo 1500 cm⁻¹)","v.npk":"número de picos","v.shifts":"desplazamientos δ","v.ratio":"relación de integración","v.Mp":"ion molecular M⁺","v.base":"pico base","v.Rf":"valor de Rf","v.tR":"tiempo de retención",
  "ir1":"A {k} cm⁻¹: {b}. {c} muestra bandas de {list}.","ir2":"Cada enlace vibra con su propia frecuencia y absorbe ese infrarrojo. Por debajo de 1500 cm⁻¹ la huella dactilar es única de cada compuesto; compararla con una base de datos lo identifica.",
  "c131":"{c} tiene {n} entornos de carbono, así que {n} picos: {list} ppm.","c132":"Los carbonos unidos a oxígeno o en C=O están desapantallados y aparecen a mayor δ (C=O hacia 160–220 ppm); el TMS en δ = 0 es la referencia.",
  "h11":"{c} da {n} picos: {list}. Las áreas están en la relación {ratio}.","h12":"Regla n + 1: un pico se divide por los H del carbono vecino; 2 vecinos dan un triplete y 3 un cuadruplete. Los picos de O–H y N–H suelen ser singletes. Disolventes como el CDCl₃ no tienen ¹H.",
  "ms1":"El ion molecular M⁺ en m/z = {M} da la masa molecular relativa. El pico más alto (pico base) en m/z = {b} es {f}.","ms2":"Los fragmentos se rompen por enlaces débiles; un pico en M − 15 indica que se perdió un CH₃, y M − 29 un C₂H₅ o un CHO.",
  "chr1":"La mancha avanzó {ds} cm mientras el disolvente avanzó {df} cm: Rf = {rf}. En cromatografía de gases el {c} sale a los {tr} min.","chr2":"El Rf depende de cuánto se adhiere la sustancia a la fase estacionaria frente a cuánto se disuelve en la fase móvil. Mismo Rf (o tiempo de retención) en las mismas condiciones sugiere la misma sustancia.",
  "ask.ir":"Pregunta: ¿cómo cambiaría el espectro si el etanol se oxidara a ácido etanoico?",
  "ask.c13":"Pregunta: ¿por qué la propanona da solo dos picos de ¹³C si tiene tres carbonos?",
  "ask.h1":"Pregunta: ¿qué desdoblamiento mostraría un CH₂ unido a un CH₃ y por qué?",
  "ask.ms":"Pregunta: dos compuestos tienen M⁺ = 58. ¿Cómo distinguirían los fragmentos la propanona del propanal?",
  "ask.chr":"Pregunta: ¿por qué la línea de base se traza a lápiz y queda por encima del nivel del disolvente?",
  "x.breath":"Los alcoholímetros de carretera miden cuánto infrarrojo absorben los enlaces C–H del etanol del aliento; más absorción significa más alcohol.",
  "x.nail":"La propanona es el disolvente de casi todos los quitaesmaltes. Por su simetría da solo dos picos de ¹³C: el C=O hacia 206 ppm y los dos CH₃ en 30 ppm.",
  "x.fruity":"Los ésteres dan su olor a las frutas. En el etanoato de etilo el cuadruplete del O–CH₂ y el triplete del CH₃ revelan un grupo etilo; el CH₃ junto al C=O es un singlete.",
  "x.forensic":"Los científicos forenses pasan los restos desconocidos por cromatografía de gases y espectrometría de masas (GC-MS) y comparan los fragmentos con una biblioteca.",
  "x.leaf":"La cromatografía en capa fina separa el extracto de hoja en pigmentos de colores (el caroteno sube más, las clorofilas menos) en un laboratorio escolar.",
  "x.sport":"Los laboratorios antidopaje usan cromatografía de gases: cada sustancia sale de la columna a su propio tiempo de retención y la espectrometría de masas lo confirma.",
  "safe":"Nota de aula: los espectros son versiones simplificadas para enseñar; las muestras reales las analiza personal formado en un laboratorio.",
  "q1ir":"En la pizarra: en el espectro IR del {c}, ¿hay absorción a {k} cm⁻¹? ¿Qué enlace la produce?",
  "q1c13":"En la pizarra: ¿cuántos picos tiene el espectro de RMN de ¹³C del {c} y aproximadamente dónde?",
  "q1h1":"En la pizarra: describe el espectro de RMN de ¹H del {c}: número de picos, relación de integración y desdoblamiento de cada uno.",
  "q1ms":"En la pizarra: el espectro de masas del {c} tiene picos en m/z {list}. Da la masa molecular e identifica el fragmento del pico base.",
  "q1chr":"En la pizarra: una mancha avanza {ds} cm en una placa de capa fina mientras el frente del disolvente avanza {df} cm. Halla el Rf.",
  "q2.acid":"Un espectro IR tiene una banda muy ancha a 2500–3000 cm⁻¹ y una banda aguda a 1710 cm⁻¹. ¿Qué grupo funcional hay?",
  "q2.alc":"Un espectro IR tiene una banda ancha a 3230–3550 cm⁻¹, una banda a 1050 cm⁻¹ y ninguna cerca de 1700 cm⁻¹. ¿Qué grupo funcional hay?",
  "q2.carb":"Un espectro IR tiene una banda fuerte a 1715 cm⁻¹ y ninguna por encima de 3000 cm⁻¹ salvo C–H. ¿Qué tipo de compuesto podría ser?",
  "q3":"Un pico de RMN de ¹H procede de H que tienen {n} H en el carbono o carbonos vecinos. ¿Cómo se desdobla?",
  "q4.p2ol":"¿Cuántos picos muestra el espectro de RMN de ¹³C del propan-2-ol, CH₃CH(OH)CH₃?",
  "q4.p1ol":"¿Cuántos picos muestra el espectro de RMN de ¹³C del propan-1-ol, CH₃CH₂CH₂OH?",
  "q4.but":"¿Cuántos picos muestra el espectro de RMN de ¹³C del butano, CH₃CH₂CH₂CH₃?",
  "q4.bz":"¿Cuántos picos muestra el espectro de RMN de ¹³C del benceno, C₆H₆?",
  "q5":"Un compuesto tiene M⁺ en m/z = {M} y un pico grande en m/z = {f}. ¿Qué masa se ha perdido y qué grupo podría ser?",
  "q6":"En un cromatograma el frente del disolvente está a {df} cm de la línea de base y una mancha a {ds} cm. Halla el Rf.",
  "s.n1":"n H vecinos → n + 1 líneas","s.sym":"cuenta los entornos de carbono distintos (simetría)","s.lost":"M − fragmento = masa perdida",
  "a.acid":"ácido carboxílico (O–H + C=O)","a.alc":"alcohol (O–H, C–O)","a.carb":"aldehído o cetona (C=O)",
  "c.T":"transmitancia %","c.wn":"número de onda / cm⁻¹","c.fp":"huella dactilar","c.ppm":"δ / ppm","c.tms":"TMS","c.mz":"m/z","c.ab":"abundancia %","c.base":"línea de base","c.front":"frente del disolvente","c.gc":"cromatograma de gases","c.min":"tiempo / min",
  "c.sir":"los enlaces absorben infrarrojo a su propio número de onda","c.sc13":"un pico de ¹³C por cada entorno de carbono","c.sh1":"desplazamiento, área y regla n + 1 revelan los hidrógenos","c.sms":"M⁺ da la masa molecular; los fragmentos, las piezas","c.schr":"Rf = distancia de la mancha ÷ distancia del disolvente"
 },
 hi:{
   "sw.st.breath":"पुलिस का साँस परीक्षक ड्राइवर की साँस से अवरक्त प्रकाश गुज़ारकर ऐल्कोहॉल जाँचता है।","sw.st.nail":"एक प्रयोगशाला जाँचती है कि नेल-पॉलिश रिमूवर में क्या है।","sw.st.fruity":"एक प्रयोगशाला उस रसायन का अध्ययन करती है जो नाशपाती को फल जैसी गंध देता है।","sw.st.forensic":"एक फ़ोरेंसिक प्रयोगशाला घटनास्थल पर मिले एक अनजान द्रव की जाँच करती है।","sw.st.leaf":"स्कूल की प्रयोगशाला में पत्ती के रंग परत चढ़ी प्लास्टिक की पट्टी (पतली परत वर्णलेखन प्लेट) पर अलग किए जाते हैं।","sw.st.sport":"एक डोपिंग-रोधी प्रयोगशाला एक खिलाड़ी के नमूने की जाँच करती है।","sw.show0":"बोर्ड <b>{m}</b> दिखाता है।","sw.show":"बोर्ड {cn} ({f}) का <b>{m}</b> दिखाता है।","sw.and":"और","sw.ir.idea":"अवरक्त अदृश्य \"ऊष्मा प्रकाश\" है। परमाणुओं के बीच हर तरह का आबंध अपनी तरह का अवरक्त सोखता है, जिसे cm⁻¹ (प्रति सेंटीमीटर तरंगें) में तरंग-संख्या के रूप में लिखते हैं।","sw.ir.hit":"{k} cm⁻¹ पर <b>{b}</b> आबंध प्रकाश सोखता है, इसलिए रेखा नीचे झुकती है।","sw.ir.no":"{k} cm⁻¹ पर {cn} का कोई आबंध प्रकाश नहीं सोखता, इसलिए रेखा ऊपर रहती है।","sw.ir.dips":"{cu} में इनके लिए गड्ढे हैं: {l}।","sw.ir.fp":"1500 से नीचे \"अंगुलि-छाप\" क्षेत्र है, जो हर यौगिक के लिए अलग है।","sw.ir.breath":"C–H का गहरा गड्ढा मतलब अधिक ऐल्कोहॉल।","sw.ir.try":"करके देखिए: तरंग-संख्या स्लाइडर को किसी गड्ढे पर ले जाइए और देखिए वह किस आबंध का नाम बताता है।","sw.c.idea":"कार्बन एनएमआर तेज़ चुंबक से कार्बन परमाणुओं को जाँचता है। हर <b>अलग तरह</b> का कार्बन एक शिखर देता है; एक जैसी जगहों वाले कार्बन एक शिखर बाँटते हैं।","sw.c.some":"{cu} में {nc} कार्बन हैं पर केवल {n} तरह के (कुछ एक जैसी जगहों पर हैं), इसलिए <b>{n} शिखर</b>।","sw.c.all":"{cu} में {nc} कार्बन हैं, सभी अलग, इसलिए <b>{n} शिखर</b>।","sw.c.pos":"वे {l} {pj} पर हैं ({pr}: पैमाने पर स्थिति)। ऑक्सीजन से जुड़े कार्बन आगे, बड़ी संख्याओं पर होते हैं।","sw.c.try":"करके देखिए: कोई दूसरा यौगिक चुनिए और उसके शिखर गिनिए।","sw.h.idea":"हाइड्रोजन एनएमआर हाइड्रोजन परमाणुओं को जाँचता है। हर तरह का हाइड्रोजन एक शिखर देता है; <b>बड़ा</b> शिखर मतलब अधिक हाइड्रोजन; एक शिखर (पड़ोसी हाइड्रोजन + 1) रेखाओं में <b>बँटता</b> है।","sw.h.pk":"{cu} {n} शिखर देता है: {l}।","sw.h.pk1":"{cu} {n} शिखर देता है: {l}।","sw.h.it":"{a} {pj} पर, {h} H, {nb} पड़ोसी → {ln} रेखाएँ","sw.h.it0":"{a} {pj} पर, {h} H, {nb} पड़ोसी → {ln} रेखा","sw.h.size":"आकारों का अनुपात {l} है, ठीक हाइड्रोजन की गिनती जैसा।","sw.h.try":"करके देखिए: कोई दूसरा यौगिक चुनिए और देखिए शिखर कैसे बँटते हैं।","sw.m.idea":"द्रव्यमान स्पेक्ट्रोमीटर अणुओं को टुकड़ों में तोड़कर तौलता है। m/z हर टुकड़े का द्रव्यमान है; सबसे ऊँची पट्टी सबसे आम टुकड़ा है।","sw.m.last":"आख़िरी शिखर, m/z = <b>{M}</b> पर, पूरा अणु है, इसलिए {cn} का द्रव्यमान {M} है।","sw.m.top":"सबसे ऊँचा शिखर, m/z = {b} पर, टुकड़ा {f} है: {M} − {b} = {d} टूटकर अलग हुआ।","sw.m.try":"करके देखिए: प्रोपेनोन चुनिए, फिर प्रोपेनैल: दोनों का भार 58 है, पर उनके टुकड़े अलग हैं।","sw.t.idea":"वर्णलेखन में एक द्रव (विलायक) पट्टी पर ऊपर चढ़ता है और हर पदार्थ को उसकी अपनी दूरी तक ले जाता है। Rf = धब्बे की दूरी ÷ विलायक की दूरी।","sw.t.over":"धब्बा कभी विलायक से आगे नहीं जा सकता, इसलिए {ds} cm यहाँ असंभव है: बोर्ड उसे सीमा पर, {df} cm पर रोक देता है। Rf = <b>1</b>।","sw.t.rf":"धब्बा {ds} cm और विलायक {df} cm चला: {ds} ÷ {df} = <b>{rf}</b>।","sw.t.hi":"1 के पास: यह लगभग विलायक के साथ चलता है।","sw.t.lo":"छोटा: यह पट्टी से चिपकता है।","sw.t.mid":"यह कुछ दूरी तक चलता है।","sw.t.gc":"गैस वर्णलेखन (एक लंबी गर्म नली) में {cn} {t} मिनट बाद निकलता है; हर पदार्थ का अपना समय होता है।","sw.t.try":"करके देखिए: धब्बे की दूरी का स्लाइडर खिसकाइए और धब्बे व Rf को बदलते देखिए।",
  "name":"कार्बनिक संरचना निर्धारण: अवरक्त, एनएमआर, द्रव्यमान स्पेक्ट्रम और वर्णलेखन",
  "fsub":"अवरक्त: आबंध निश्चित तरंग संख्याओं पर अवशोषित करते हैं (O–H 3230–3550, अम्लों में चौड़ा 2500–3000, C=O 1680–1750, C–O 1000–1300 cm⁻¹); ¹³C एनएमआर: हर कार्बन परिवेश का एक शिखर; ¹H एनएमआर: विस्थापन δ (टी-एम-एस से ppm), शिखर क्षेत्र ∝ H की संख्या, n पड़ोसी H शिखर को n + 1 में विभाजित करते हैं; द्रव्यमान स्पेक्ट्रम: M⁺ से आण्विक द्रव्यमान, खंडों से टुकड़े; वर्णलेखन: Rf = धब्बे की दूरी ÷ विलायक की दूरी",
  "idea":"रसायनज्ञ अज्ञात कार्बनिक यौगिक को कई प्रमाण जोड़कर पहचानते हैं। अवरक्त बताता है कि कौन-से आबंध (क्रियात्मक समूह) हैं। द्रव्यमान स्पेक्ट्रोमिति आण्विक द्रव्यमान और अणु के टुकड़े देती है। ¹³C एनएमआर कार्बन परिवेश गिनता है और ¹H एनएमआर हाइड्रोजन परिवेश, हर परिवेश में H की संख्या और पड़ोस के H बताता है। वर्णलेखन मिश्रणों को अलग कर मानकों से तुलना करता है।",
  "p.md":"क्या दिखाएँ","p.cmp":"यौगिक","p.k":"तरंग संख्या ν̃","p.ds":"धब्बे की दूरी","p.df":"विलायक अग्र की दूरी",
  "ex.breath":"🚗 श्वास विश्लेषक: अवरक्त से एथेनॉल की पहचान","ex.nail":"💅 नेल-पॉलिश रिमूवर: प्रोपेनोन का ¹³C एनएमआर","ex.fruity":"🍐 फल जैसी सुगंध वाला एस्टर: ¹H एनएमआर विभाजन","ex.forensic":"🕵️ न्यायिक प्रयोगशाला: अज्ञात का द्रव्यमान स्पेक्ट्रम","ex.leaf":"🌿 पतली परत प्लेट पर पत्ती के वर्णक","ex.sport":"🏅 खेलों में मादक पदार्थ जाँच: गैस वर्णलेखन",
  "mode.ir":"अवरक्त स्पेक्ट्रम","mode.c13":"¹³C एनएमआर","mode.h1":"¹H एनएमआर","mode.ms":"द्रव्यमान स्पेक्ट्रम","mode.chr":"वर्णलेखन",
  "cmp.eth":"एथेनॉल","cmp.acid":"एथेनोइक अम्ल","cmp.ket":"प्रोपेनोन","cmp.ald":"प्रोपेनैल","cmp.est":"एथिल एथेनोएट","cmp.amn":"एथिलऐमीन",
  "b.oh":"ऐल्कोहॉल","b.oha":"कार्बोक्सिलिक अम्ल","b.nh":"ऐमीन","b.ch":"ऐल्किल","b.co":"कार्बोनिल","b.cc":"ऐल्कीन","b.c_o":"ऐल्कोहॉल, एस्टर, अम्ल",
  "spl.s":"एकक","spl.d":"द्विक","spl.t":"त्रिक","spl.q":"चतुष्क","spl.qn":"पंचक",
  "v.bond":"यहाँ अवशोषित आबंध","v.none":"यहाँ कोई प्रबल पट्टी नहीं","v.fp":"अंगुलिछाप क्षेत्र (1500 cm⁻¹ से नीचे)","v.npk":"शिखरों की संख्या","v.shifts":"रासायनिक विस्थापन δ","v.ratio":"समाकलन अनुपात","v.Mp":"आण्विक आयन M⁺","v.base":"आधार शिखर","v.Rf":"Rf मान","v.tR":"धारण समय",
  "ir1":"{k} cm⁻¹ पर: {b}। {c} में पट्टियाँ: {list}।","ir2":"हर आबंध अपनी आवृत्ति पर कंपन करता है और वही अवरक्त सोखता है। 1500 cm⁻¹ से नीचे अंगुलिछाप क्षेत्र हर यौगिक का अनूठा है; डेटाबेस से मिलाकर यौगिक पहचाना जाता है।",
  "c131":"{c} में {n} कार्बन परिवेश हैं, इसलिए {n} शिखर: {list} ppm।","c132":"ऑक्सीजन से जुड़े या C=O वाले कार्बन विपरिरक्षित होकर अधिक δ पर आते हैं (C=O लगभग 160–220 ppm); δ = 0 पर टी-एम-एस संदर्भ है।",
  "h11":"{c} से {n} शिखर: {list}। क्षेत्रफल अनुपात {ratio}।","h12":"n + 1 नियम: शिखर अगले कार्बन के H से विभाजित होता है; 2 पड़ोसी त्रिक, 3 पड़ोसी चतुष्क देते हैं। O–H और N–H शिखर प्रायः एकक होते हैं। CDCl₃ जैसे विलायकों में ¹H नहीं होता।",
  "ms1":"m/z = {M} पर आण्विक आयन M⁺ आपेक्षिक आण्विक द्रव्यमान देता है। सबसे ऊँचा (आधार) शिखर m/z = {b} पर {f} है।","ms2":"खंड दुर्बल आबंधों पर टूटते हैं; M − 15 पर शिखर का अर्थ CH₃ का निकलना, M − 29 का अर्थ C₂H₅ या CHO का निकलना।",
  "chr1":"धब्बा {ds} cm चला जबकि विलायक {df} cm: Rf = {rf}। गैस वर्णलेखन में {c} {tr} मिनट बाद निकलता है।","chr2":"Rf इस पर निर्भर है कि पदार्थ स्थिर प्रावस्था से कितना चिपकता है और गतिशील प्रावस्था में कितना घुलता है। समान दशाओं में समान Rf (या धारण समय) समान पदार्थ का संकेत है।",
  "ask.ir":"पूछिए: यदि एथेनॉल का ऑक्सीकरण एथेनोइक अम्ल में हो, तो स्पेक्ट्रम कैसे बदलेगा?",
  "ask.c13":"पूछिए: प्रोपेनोन में तीन कार्बन होने पर भी केवल दो ¹³C शिखर क्यों हैं?",
  "ask.h1":"पूछिए: CH₃ के पास वाला CH₂ कैसा विभाजन दिखाएगा, और क्यों?",
  "ask.ms":"पूछिए: दो यौगिकों का M⁺ = 58 है। खंड प्रोपेनोन और प्रोपेनैल को कैसे अलग करेंगे?",
  "ask.chr":"पूछिए: आधार रेखा पेंसिल से क्यों खींची जाती है और विलायक स्तर से ऊपर क्यों रहती है?",
  "x.breath":"सड़क पर श्वास विश्लेषक मापते हैं कि साँस के एथेनॉल के C–H आबंध कितना अवरक्त सोखते हैं; अधिक अवशोषण यानी अधिक ऐल्कोहॉल।",
  "x.nail":"प्रोपेनोन अधिकांश नेल-पॉलिश रिमूवर का विलायक है। सममिति के कारण केवल दो ¹³C शिखर: C=O लगभग 206 ppm और दोनों CH₃ 30 ppm पर।",
  "x.fruity":"एस्टर फलों को सुगंध देते हैं। एथिल एथेनोएट में O–CH₂ का चतुष्क और CH₃ का त्रिक एथिल समूह दिखाते हैं; C=O के पास का CH₃ एकक है।",
  "x.forensic":"न्यायिक वैज्ञानिक अज्ञात अवशेषों को गैस वर्णलेखन और द्रव्यमान स्पेक्ट्रोमिति से चलाकर खंडों को पुस्तकालय से मिलाते हैं।",
  "x.leaf":"पतली परत वर्णलेखन विद्यालय प्रयोगशाला में पत्ती के सार को रंगीन वर्णकों में अलग करता है (कैरोटीन सबसे दूर, पर्णहरित कम)।",
  "x.sport":"डोपिंग-रोधी प्रयोगशालाएँ गैस वर्णलेखन उपयोग करती हैं: हर पदार्थ स्तंभ से अपने धारण समय पर निकलता है और द्रव्यमान स्पेक्ट्रोमिति पुष्टि करती है।",
  "safe":"कक्षा टिप्पणी: यहाँ के स्पेक्ट्रम शिक्षण हेतु सरल रूप हैं; वास्तविक नमूने प्रशिक्षित कर्मी प्रयोगशाला में चलाते हैं।",
  "q1ir":"बोर्ड पर: {c} के अवरक्त स्पेक्ट्रम में क्या {k} cm⁻¹ पर अवशोषण है? कौन-सा आबंध इसका कारण है?",
  "q1c13":"बोर्ड पर: {c} के ¹³C एनएमआर स्पेक्ट्रम में कितने शिखर हैं, और लगभग कहाँ?",
  "q1h1":"बोर्ड पर: {c} के ¹H एनएमआर स्पेक्ट्रम का वर्णन कीजिए: शिखरों की संख्या, समाकलन अनुपात और हर एक का विभाजन।",
  "q1ms":"बोर्ड पर: {c} के द्रव्यमान स्पेक्ट्रम में m/z {list} पर शिखर हैं। आण्विक द्रव्यमान बताइए और आधार शिखर का खंड पहचानिए।",
  "q1chr":"बोर्ड पर: पतली परत प्लेट पर धब्बा {ds} cm चलता है जबकि विलायक अग्र {df} cm। Rf मान ज्ञात कीजिए।",
  "q2.acid":"एक अवरक्त स्पेक्ट्रम में 2500–3000 cm⁻¹ पर बहुत चौड़ी पट्टी और 1710 cm⁻¹ पर तीखी पट्टी है। कौन-सा क्रियात्मक समूह है?",
  "q2.alc":"एक अवरक्त स्पेक्ट्रम में 3230–3550 cm⁻¹ पर चौड़ी पट्टी, 1050 cm⁻¹ पर पट्टी और 1700 cm⁻¹ के पास कोई पट्टी नहीं है। कौन-सा क्रियात्मक समूह है?",
  "q2.carb":"एक अवरक्त स्पेक्ट्रम में 1715 cm⁻¹ पर प्रबल पट्टी है और C–H के सिवा 3000 cm⁻¹ से ऊपर कुछ नहीं। यह किस प्रकार का यौगिक हो सकता है?",
  "q3":"एक ¹H एनएमआर शिखर उन H से है जिनके पड़ोसी कार्बन पर {n} H हैं। यह कैसे विभाजित होगा?",
  "q4.p2ol":"प्रोपेन-2-ऑल, CH₃CH(OH)CH₃, के ¹³C एनएमआर स्पेक्ट्रम में कितने शिखर हैं?",
  "q4.p1ol":"प्रोपेन-1-ऑल, CH₃CH₂CH₂OH, के ¹³C एनएमआर स्पेक्ट्रम में कितने शिखर हैं?",
  "q4.but":"ब्यूटेन, CH₃CH₂CH₂CH₃, के ¹³C एनएमआर स्पेक्ट्रम में कितने शिखर हैं?",
  "q4.bz":"बेंज़ीन, C₆H₆, के ¹³C एनएमआर स्पेक्ट्रम में कितने शिखर हैं?",
  "q5":"एक यौगिक का M⁺ m/z = {M} पर और बड़ा शिखर m/z = {f} पर है। कितना द्रव्यमान निकला, और वह कौन-सा समूह हो सकता है?",
  "q6":"एक वर्णलेख पर विलायक अग्र आधार रेखा से {df} cm और एक धब्बा {ds} cm पर है। Rf मान ज्ञात कीजिए।",
  "s.n1":"n पड़ोसी H → n + 1 रेखाएँ","s.sym":"भिन्न कार्बन परिवेश गिनिए (सममिति)","s.lost":"M − खंड = निकला द्रव्यमान",
  "a.acid":"कार्बोक्सिलिक अम्ल (O–H + C=O)","a.alc":"ऐल्कोहॉल (O–H, C–O)","a.carb":"ऐल्डिहाइड या कीटोन (C=O)",
  "c.T":"पारगम्यता %","c.wn":"तरंग संख्या / cm⁻¹","c.fp":"अंगुलिछाप","c.ppm":"δ / ppm","c.tms":"टी-एम-एस","c.mz":"m/z","c.ab":"बहुलता %","c.base":"आधार रेखा","c.front":"विलायक अग्र","c.gc":"गैस वर्णलेख","c.min":"समय / मिनट",
  "c.sir":"आबंध अपनी तरंग संख्या पर अवरक्त सोखते हैं","c.sc13":"हर कार्बन परिवेश का एक ¹³C शिखर","c.sh1":"विस्थापन, क्षेत्रफल और n + 1 विभाजन हाइड्रोजन बताते हैं","c.sms":"M⁺ से आण्विक द्रव्यमान; खंडों से टुकड़े","c.schr":"Rf = धब्बे की दूरी ÷ विलायक की दूरी"
 },
 te:{
   "sw.st.breath":"పోలీసు శ్వాస పరీక్షకం డ్రైవర్ శ్వాస గుండా పరారుణ కాంతిని పంపి ఆల్కహాల్ ఉందో చూస్తుంది.","sw.st.nail":"నెయిల్-పాలిష్ రిమూవర్‌లో ఏముందో ఒక ప్రయోగశాల పరీక్షిస్తుంది.","sw.st.fruity":"బేరి పండుకు పండు వాసన ఇచ్చే రసాయనాన్ని ఒక ప్రయోగశాల అధ్యయనం చేస్తుంది.","sw.st.forensic":"ఒక ఫోరెన్సిక్ ప్రయోగశాల ఘటనా స్థలంలో దొరికిన తెలియని ద్రవాన్ని పరీక్షిస్తుంది.","sw.st.leaf":"పాఠశాల ప్రయోగశాలలో ఆకు రంగులను పూత పూసిన ప్లాస్టిక్ పట్టీపై (పలుచని పొర వర్ణలేఖన పలక) వేరు చేస్తారు.","sw.st.sport":"ఒక డోపింగ్ నిరోధక ప్రయోగశాల ఒక క్రీడాకారుడి నమూనాను పరీక్షిస్తుంది.","sw.show0":"బోర్డు <b>{m}</b> చూపిస్తుంది.","sw.show":"బోర్డు చూపేది: {cn} ({f}) యొక్క <b>{m}</b>.","sw.and":"మరియు","sw.ir.idea":"పరారుణం కనిపించని \"ఉష్ణ కాంతి\". పరమాణువుల మధ్య ప్రతి రకమైన బంధం తనదైన పరారుణాన్ని పీల్చుకుంటుంది; దీన్ని cm⁻¹ (ప్రతి సెంటీమీటరుకు తరంగాలు) లో తరంగ సంఖ్యగా ఇస్తారు.","sw.ir.hit":"{k} cm⁻¹ వద్ద <b>{b}</b> బంధం కాంతిని పీల్చుకుంటుంది, కాబట్టి రేఖ కిందకి దిగుతుంది.","sw.ir.no":"{k} cm⁻¹ వద్ద {cn} లోని ఏ బంధమూ కాంతిని పీల్చుకోదు, కాబట్టి రేఖ పైనే ఉంటుంది.","sw.ir.dips":"{cu} కి వీటి కోసం గుంటలు ఉన్నాయి: {l}.","sw.ir.fp":"1500 కింద \"వేలిముద్ర\" మండలం ఉంటుంది, ఇది ప్రతి సమ్మేళనానికీ వేరుగా ఉంటుంది.","sw.ir.breath":"లోతైన C–H గుంట అంటే ఎక్కువ ఆల్కహాల్.","sw.ir.try":"ప్రయత్నించండి: తరంగ సంఖ్య స్లైడర్‌ను ఒక గుంటపైకి జరిపి, అది ఏ బంధం పేరు చెబుతుందో చూడండి.","sw.c.idea":"కార్బన్ ఎన్‌ఎంఆర్ బలమైన అయస్కాంతంతో కార్బన్ పరమాణువులను పరిశీలిస్తుంది. ప్రతి <b>వేరే రకం</b> కార్బన్ ఒక శిఖరం ఇస్తుంది; ఒకేలాంటి స్థానాల్లోని కార్బన్‌లు ఒక శిఖరాన్ని పంచుకుంటాయి.","sw.c.some":"{cu} లో కార్బన్‌లు {nc}, కానీ రకాలు {n} మాత్రమే (కొన్ని ఒకేలాంటి స్థానాల్లో ఉన్నాయి), కాబట్టి <b>శిఖరాలు {n}</b>.","sw.c.all":"{cu} లో కార్బన్‌లు {nc}, అన్నీ వేరు, కాబట్టి <b>శిఖరాలు {n}</b>.","sw.c.pos":"అవి {l} {pj} వద్ద ఉన్నాయి ({pr}: స్కేలుపై స్థానం). ఆక్సిజన్‌కు అతికిన కార్బన్‌లు ఇంకా ముందు, పెద్ద సంఖ్యల వద్ద ఉంటాయి.","sw.c.try":"ప్రయత్నించండి: వేరే సమ్మేళనం ఎంచుకుని దాని శిఖరాలు లెక్కించండి.","sw.h.idea":"హైడ్రోజన్ ఎన్‌ఎంఆర్ హైడ్రోజన్ పరమాణువులను పరిశీలిస్తుంది. ప్రతి రకమైన హైడ్రోజన్ ఒక శిఖరం ఇస్తుంది; <b>పెద్ద</b> శిఖరం అంటే ఎక్కువ హైడ్రోజన్‌లు; ఒక శిఖరం (పొరుగు హైడ్రోజన్‌లు + 1) గీతలుగా <b>చీలుతుంది</b>.","sw.h.pk":"{cu} ఇచ్చే శిఖరాలు {n}: {l}.","sw.h.pk1":"{cu} ఇచ్చే శిఖరం {n}: {l}.","sw.h.it":"{a} {pj} వద్ద, {h} H, పొరుగువి {nb} → గీతలు {ln}","sw.h.it0":"{a} {pj} వద్ద, {h} H, పొరుగువి {nb} → గీత {ln}","sw.h.size":"పరిమాణాల నిష్పత్తి {l}, హైడ్రోజన్‌ల లెక్కలాగే.","sw.h.try":"ప్రయత్నించండి: వేరే సమ్మేళనం ఎంచుకుని శిఖరాలు ఎలా చీలుతాయో చూడండి.","sw.m.idea":"ద్రవ్యరాశి వర్ణపటమాపకం అణువులను ముక్కలుగా విరిచి తూకం వేస్తుంది. m/z ప్రతి ముక్క ద్రవ్యరాశి; అతి ఎత్తైన కడ్డీ అతి సాధారణ ముక్క.","sw.m.last":"చివరి శిఖరం, m/z = <b>{M}</b> వద్ద, మొత్తం అణువు, కాబట్టి {cn} ద్రవ్యరాశి {M}.","sw.m.top":"అతి ఎత్తైన శిఖరం, m/z = {b} వద్ద, ముక్క {f}: {M} − {b} = {d} విడిపోయింది.","sw.m.try":"ప్రయత్నించండి: ప్రొపనోన్, తర్వాత ప్రొపనాల్ ఎంచుకోండి: రెండూ 58 బరువు, కానీ వాటి ముక్కలు వేరు.","sw.t.idea":"వర్ణలేఖనంలో ఒక ద్రవం (ద్రావణి) పట్టీపై పైకి పాకి, ప్రతి పదార్థాన్ని దాని సొంత దూరం తీసుకెళ్తుంది. Rf = మచ్చ దూరం ÷ ద్రావణి దూరం.","sw.t.over":"మచ్చ ఎప్పుడూ ద్రావణిని దాటలేదు, కాబట్టి {ds} cm ఇక్కడ అసాధ్యం: బోర్డు దాన్ని అంచు వద్ద, {df} cm వద్ద ఆపుతుంది. Rf = <b>1</b>.","sw.t.rf":"మచ్చ {ds} cm, ద్రావణి {df} cm కదిలాయి: {ds} ÷ {df} = <b>{rf}</b>.","sw.t.hi":"1 కి దగ్గర: ఇది దాదాపు ద్రావణితో పాటే ప్రయాణిస్తుంది.","sw.t.lo":"చిన్నది: ఇది పట్టీకి అంటుకుంటుంది.","sw.t.mid":"ఇది కొంత దూరం ప్రయాణిస్తుంది.","sw.t.gc":"వాయు వర్ణలేఖనంలో (పొడవైన వేడి గొట్టం) {cn} {t} నిమిషాల తర్వాత బయటకు వస్తుంది; ప్రతి పదార్థానికీ సొంత సమయం ఉంటుంది.","sw.t.try":"ప్రయత్నించండి: మచ్చ దూరం స్లైడర్ జరిపి, మచ్చ, Rf మారడం చూడండి.",
  "name":"కర్బన నిర్మాణ నిర్ధారణ: పరారుణ, ఎన్‌ఎంఆర్, ద్రవ్యరాశి వర్ణపటం, వర్ణలేఖనం",
  "fsub":"పరారుణ: బంధాలు నిర్దిష్ట తరంగ సంఖ్యల వద్ద శోషిస్తాయి (O–H 3230–3550, ఆమ్లాల్లో వెడల్పు 2500–3000, C=O 1680–1750, C–O 1000–1300 cm⁻¹); ¹³C ఎన్‌ఎంఆర్: ప్రతి కార్బన్ పరిసరానికి ఒక శిఖరం; ¹H ఎన్‌ఎంఆర్: విస్థాపనం δ (టీఎంఎస్ నుండి ppm), శిఖర వైశాల్యం ∝ H సంఖ్య, n పొరుగు H శిఖరాన్ని n + 1 గా చీలుస్తాయి; ద్రవ్యరాశి వర్ణపటం: M⁺ అణుభారం, ఖండాలు ముక్కలు; వర్ణలేఖనం: Rf = మచ్చ దూరం ÷ ద్రావణి దూరం",
  "idea":"రసాయన శాస్త్రవేత్తలు తెలియని కర్బన సమ్మేళనాన్ని అనేక సాక్ష్యాలు కలిపి గుర్తిస్తారు. పరారుణం ఏ బంధాలు (ప్రమేయ సమూహాలు) ఉన్నాయో చూపుతుంది. ద్రవ్యరాశి వర్ణపటమితి అణుభారాన్ని, అణువు ముక్కలను ఇస్తుంది. ¹³C ఎన్‌ఎంఆర్ కార్బన్ పరిసరాలను లెక్కిస్తుంది; ¹H ఎన్‌ఎంఆర్ హైడ్రోజన్ పరిసరాలు, ప్రతి దానిలో ఎన్ని H, పక్కన ఎన్ని H ఉన్నాయో చూపుతుంది. వర్ణలేఖనం మిశ్రమాలను వేరు చేసి ప్రమాణాలతో పోలుస్తుంది.",
  "p.md":"ఏమి చూపాలి","p.cmp":"సమ్మేళనం","p.k":"తరంగ సంఖ్య ν̃","p.ds":"మచ్చ దూరం","p.df":"ద్రావణి అగ్ర దూరం",
  "ex.breath":"🚗 శ్వాస విశ్లేషకం: పరారుణం ఇథనాల్‌ను గుర్తిస్తుంది","ex.nail":"💅 నెయిల్ పాలిష్ రిమూవర్: ప్రొపనోన్ ¹³C ఎన్‌ఎంఆర్","ex.fruity":"🍐 పండు వాసన ఎస్టర్: ¹H ఎన్‌ఎంఆర్ చీలిక","ex.forensic":"🕵️ ఫోరెన్సిక్ ప్రయోగశాల: తెలియని దాని ద్రవ్యరాశి వర్ణపటం","ex.leaf":"🌿 పలుచని పొర పలకపై ఆకు వర్ణద్రవ్యాలు","ex.sport":"🏅 క్రీడల్లో మాదక పరీక్ష: వాయు వర్ణలేఖనం",
  "mode.ir":"పరారుణ వర్ణపటం","mode.c13":"¹³C ఎన్‌ఎంఆర్","mode.h1":"¹H ఎన్‌ఎంఆర్","mode.ms":"ద్రవ్యరాశి వర్ణపటం","mode.chr":"వర్ణలేఖనం",
  "cmp.eth":"ఇథనాల్","cmp.acid":"ఇథనోయిక్ ఆమ్లం","cmp.ket":"ప్రొపనోన్","cmp.ald":"ప్రొపనాల్","cmp.est":"ఇథైల్ ఇథనోయేట్","cmp.amn":"ఇథైల్ ఎమీన్",
  "b.oh":"ఆల్కహాల్","b.oha":"కార్బాక్సిలిక్ ఆమ్లం","b.nh":"ఎమీన్","b.ch":"ఆల్కైల్","b.co":"కార్బొనైల్","b.cc":"ఆల్కీన్","b.c_o":"ఆల్కహాల్, ఎస్టర్, ఆమ్లం",
  "spl.s":"ఏకకం","spl.d":"ద్వికం","spl.t":"త్రికం","spl.q":"చతుష్కం","spl.qn":"పంచకం",
  "v.bond":"ఇక్కడ శోషించే బంధం","v.none":"ఇక్కడ బలమైన పట్టీ లేదు","v.fp":"వేలిముద్ర ప్రాంతం (1500 cm⁻¹ కంటే తక్కువ)","v.npk":"శిఖరాల సంఖ్య","v.shifts":"రసాయన విస్థాపనాలు δ","v.ratio":"సమాకలన నిష్పత్తి","v.Mp":"అణు అయాన్ M⁺","v.base":"ఆధార శిఖరం","v.Rf":"Rf విలువ","v.tR":"నిలుపుదల కాలం",
  "ir1":"{k} cm⁻¹ వద్ద: {b}. {c} లో పట్టీలు: {list}.","ir2":"ప్రతి బంధం తన పౌనఃపున్యంతో కంపించి ఆ పరారుణాన్ని శోషిస్తుంది. 1500 cm⁻¹ కంటే తక్కువ వేలిముద్ర ప్రాంతం ప్రతి సమ్మేళనానికి ప్రత్యేకం; దత్తాంశ సంచయంతో పోల్చి గుర్తిస్తారు.",
  "c131":"{c} లో {n} కార్బన్ పరిసరాలు, కాబట్టి {n} శిఖరాలు: {list} ppm.","c132":"ఆక్సిజన్‌కు దగ్గరి లేదా C=O కార్బన్‌లు కవచం తగ్గి ఎక్కువ δ వద్ద వస్తాయి (C=O సుమారు 160–220 ppm); δ = 0 వద్ద టీఎంఎస్ ప్రమాణం.",
  "h11":"{c} {n} శిఖరాలు ఇస్తుంది: {list}. వైశాల్యాల నిష్పత్తి {ratio}.","h12":"n + 1 నియమం: పక్క కార్బన్ పై H లతో శిఖరం చీలుతుంది; 2 పొరుగులు త్రికం, 3 చతుష్కం. O–H, N–H శిఖరాలు సాధారణంగా ఏకకాలు. CDCl₃ వంటి ద్రావణుల్లో ¹H ఉండదు.",
  "ms1":"m/z = {M} వద్ద అణు అయాన్ M⁺ సాపేక్ష అణుభారాన్ని ఇస్తుంది. అత్యధిక (ఆధార) శిఖరం m/z = {b} వద్ద {f}.","ms2":"ఖండాలు బలహీన బంధాల వద్ద విడిపోతాయి; M − 15 శిఖరం అంటే CH₃ పోయింది, M − 29 అంటే C₂H₅ లేదా CHO పోయింది.",
  "chr1":"మచ్చ {ds} cm, ద్రావణి {df} cm కదిలాయి: Rf = {rf}. వాయు వర్ణలేఖనంలో {c} {tr} నిమిషాల తర్వాత బయటకు వస్తుంది.","chr2":"పదార్థం స్థిర ప్రావస్థకు ఎంత అంటుకుంటుంది, చర ప్రావస్థలో ఎంత కరుగుతుంది అనే దానిపై Rf ఆధారపడుతుంది. ఒకే పరిస్థితుల్లో ఒకే Rf (లేదా నిలుపుదల కాలం) ఒకే పదార్థాన్ని సూచిస్తుంది.",
  "ask.ir":"అడగండి: ఇథనాల్ ఇథనోయిక్ ఆమ్లంగా ఆక్సీకరణం చెందితే వర్ణపటం ఎలా మారుతుంది?",
  "ask.c13":"అడగండి: ప్రొపనోన్‌కు మూడు కార్బన్‌లు ఉన్నా రెండు ¹³C శిఖరాలే ఎందుకు?",
  "ask.h1":"అడగండి: CH₃ పక్కన ఉన్న CH₂ ఎలాంటి చీలిక చూపుతుంది, ఎందుకు?",
  "ask.ms":"అడగండి: రెండు సమ్మేళనాలకు M⁺ = 58. ఖండాలు ప్రొపనోన్‌ను ప్రొపనాల్ నుండి ఎలా వేరు చేస్తాయి?",
  "ask.chr":"అడగండి: ఆధార రేఖను పెన్సిల్‌తో ఎందుకు గీస్తారు, ద్రావణి మట్టం పైన ఎందుకు ఉండాలి?",
  "x.breath":"రోడ్డు పక్క శ్వాస విశ్లేషకాలు శ్వాసలోని ఇథనాల్ C–H బంధాలు ఎంత పరారుణాన్ని శోషిస్తాయో కొలుస్తాయి; ఎక్కువ శోషణ అంటే ఎక్కువ ఆల్కహాల్.",
  "x.nail":"చాలా నెయిల్ పాలిష్ రిమూవర్లలో ద్రావణి ప్రొపనోన్. సౌష్టవం వల్ల రెండే ¹³C శిఖరాలు: C=O సుమారు 206 ppm, రెండు CH₃ 30 ppm.",
  "x.fruity":"ఎస్టర్లు పండ్లకు వాసన ఇస్తాయి. ఇథైల్ ఇథనోయేట్‌లో O–CH₂ చతుష్కం, CH₃ త్రికం ఇథైల్ సమూహాన్ని చూపుతాయి; C=O పక్కన CH₃ ఏకకం.",
  "x.forensic":"ఫోరెన్సిక్ శాస్త్రవేత్తలు తెలియని అవశేషాలను వాయు వర్ణలేఖనం, ద్రవ్యరాశి వర్ణపటమితి ద్వారా పంపి ఖండాలను గ్రంథాలయంతో పోలుస్తారు.",
  "x.leaf":"పలుచని పొర వర్ణలేఖనం పాఠశాల ప్రయోగశాలలో ఆకు సారాన్ని రంగుల వర్ణద్రవ్యాలుగా వేరు చేస్తుంది (కెరోటిన్ ఎక్కువ దూరం, పత్రహరితాలు తక్కువ).",
  "x.sport":"డోపింగ్ నిరోధక ప్రయోగశాలలు వాయు వర్ణలేఖనం వాడతాయి: ప్రతి పదార్థం స్తంభం నుండి తన నిలుపుదల కాలంలో బయటకు వస్తుంది, ద్రవ్యరాశి వర్ణపటమితి నిర్ధారిస్తుంది.",
  "safe":"తరగతి గమనిక: ఇక్కడి వర్ణపటాలు బోధన కోసం సరళీకృత రూపాలు; నిజ నమూనాలను శిక్షణ పొందిన సిబ్బంది ప్రయోగశాలలో పరీక్షిస్తారు.",
  "q1ir":"బోర్డుపై: {c} పరారుణ వర్ణపటంలో {k} cm⁻¹ వద్ద శోషణ ఉందా? దానికి ఏ బంధం కారణం?",
  "q1c13":"బోర్డుపై: {c} ¹³C ఎన్‌ఎంఆర్ వర్ణపటంలో ఎన్ని శిఖరాలు, సుమారు ఎక్కడ?",
  "q1h1":"బోర్డుపై: {c} ¹H ఎన్‌ఎంఆర్ వర్ణపటాన్ని వివరించండి: శిఖరాల సంఖ్య, సమాకలన నిష్పత్తి, ప్రతి దాని చీలిక.",
  "q1ms":"బోర్డుపై: {c} ద్రవ్యరాశి వర్ణపటంలో m/z {list} వద్ద శిఖరాలు ఉన్నాయి. అణుభారం చెప్పి ఆధార శిఖర ఖండాన్ని గుర్తించండి.",
  "q1chr":"బోర్డుపై: పలుచని పొర పలకపై మచ్చ {ds} cm, ద్రావణి అగ్రం {df} cm కదిలాయి. Rf విలువ కనుగొనండి.",
  "q2.acid":"ఒక పరారుణ వర్ణపటంలో 2500–3000 cm⁻¹ వద్ద చాలా వెడల్పైన పట్టీ, 1710 cm⁻¹ వద్ద పదునైన పట్టీ ఉన్నాయి. ఏ ప్రమేయ సమూహం ఉంది?",
  "q2.alc":"ఒక పరారుణ వర్ణపటంలో 3230–3550 cm⁻¹ వద్ద వెడల్పైన పట్టీ, 1050 cm⁻¹ వద్ద పట్టీ, 1700 cm⁻¹ దగ్గర ఏ పట్టీ లేదు. ఏ ప్రమేయ సమూహం ఉంది?",
  "q2.carb":"ఒక పరారుణ వర్ణపటంలో 1715 cm⁻¹ వద్ద బలమైన పట్టీ ఉంది, C–H తప్ప 3000 cm⁻¹ పైన ఏదీ లేదు. ఇది ఏ రకమైన సమ్మేళనం కావచ్చు?",
  "q3":"ఒక ¹H ఎన్‌ఎంఆర్ శిఖరం పొరుగు కార్బన్‌పై {n} H గల H ల నుండి వచ్చింది. ఇది ఎలా చీలుతుంది?",
  "q4.p2ol":"ప్రొపాన్-2-ఆల్, CH₃CH(OH)CH₃, ¹³C ఎన్‌ఎంఆర్ వర్ణపటంలో ఎన్ని శిఖరాలు?",
  "q4.p1ol":"ప్రొపాన్-1-ఆల్, CH₃CH₂CH₂OH, ¹³C ఎన్‌ఎంఆర్ వర్ణపటంలో ఎన్ని శిఖరాలు?",
  "q4.but":"బ్యూటేన్, CH₃CH₂CH₂CH₃, ¹³C ఎన్‌ఎంఆర్ వర్ణపటంలో ఎన్ని శిఖరాలు?",
  "q4.bz":"బెంజీన్, C₆H₆, ¹³C ఎన్‌ఎంఆర్ వర్ణపటంలో ఎన్ని శిఖరాలు?",
  "q5":"ఒక సమ్మేళనానికి M⁺ m/z = {M} వద్ద, పెద్ద శిఖరం m/z = {f} వద్ద ఉంది. ఎంత ద్రవ్యరాశి పోయింది, అది ఏ సమూహం కావచ్చు?",
  "q6":"ఒక వర్ణలేఖనంపై ద్రావణి అగ్రం ఆధార రేఖ నుండి {df} cm, ఒక మచ్చ {ds} cm వద్ద ఉంది. Rf విలువ కనుగొనండి.",
  "s.n1":"n పొరుగు H → n + 1 రేఖలు","s.sym":"వేర్వేరు కార్బన్ పరిసరాలు లెక్కించండి (సౌష్టవం)","s.lost":"M − ఖండం = పోయిన ద్రవ్యరాశి",
  "a.acid":"కార్బాక్సిలిక్ ఆమ్లం (O–H + C=O)","a.alc":"ఆల్కహాల్ (O–H, C–O)","a.carb":"ఆల్డిహైడ్ లేదా కీటోన్ (C=O)",
  "c.T":"ప్రసారణ %","c.wn":"తరంగ సంఖ్య / cm⁻¹","c.fp":"వేలిముద్ర","c.ppm":"δ / ppm","c.tms":"టీఎంఎస్","c.mz":"m/z","c.ab":"సమృద్ధి %","c.base":"ఆధార రేఖ","c.front":"ద్రావణి అగ్రం","c.gc":"వాయు వర్ణలేఖనం","c.min":"కాలం / నిమిషం",
  "c.sir":"బంధాలు తమ తరంగ సంఖ్య వద్ద పరారుణాన్ని శోషిస్తాయి","c.sc13":"ప్రతి కార్బన్ పరిసరానికి ఒక ¹³C శిఖరం","c.sh1":"విస్థాపనం, వైశాల్యం, n + 1 చీలిక హైడ్రోజన్‌లను తెలుపుతాయి","c.sms":"M⁺ అణుభారం; ఖండాలు ముక్కలు","c.schr":"Rf = మచ్చ దూరం ÷ ద్రావణి దూరం"
 },
 ta:{
   "sw.st.breath":"காவல்துறையின் மூச்சுச் சோதனைக் கருவி ஓட்டுநரின் மூச்சு வழியே அகச்சிவப்பு ஒளியைச் செலுத்தி ஆல்கஹாலைச் சோதிக்கிறது.","sw.st.nail":"நகப்பூச்சு நீக்கியில் என்ன உள்ளது என்று ஒரு ஆய்வகம் சோதிக்கிறது.","sw.st.fruity":"பேரிக்காய்க்குப் பழ வாசனை தரும் வேதிப்பொருளை ஒரு ஆய்வகம் ஆராய்கிறது.","sw.st.forensic":"ஒரு தடயவியல் ஆய்வகம் நிகழ்விடத்தில் கிடைத்த அறியாத திரவத்தைச் சோதிக்கிறது.","sw.st.leaf":"பள்ளி ஆய்வகத்தில் ஒரு இலையின் நிறங்கள் பூச்சுள்ள நெகிழிப் பட்டையில் (மெல்லடுக்கு வண்ணப்பிரிகைத் தட்டு) பிரிக்கப்படுகின்றன.","sw.st.sport":"ஊக்கமருந்து எதிர்ப்பு ஆய்வகம் ஒரு விளையாட்டு வீரரின் மாதிரியைச் சோதிக்கிறது.","sw.show0":"பலகை <b>{m}</b> காட்டுகிறது.","sw.show":"பலகை காட்டுவது: {cn} ({f}) பொருளின் <b>{m}</b>.","sw.and":"மற்றும்","sw.ir.idea":"அகச்சிவப்பு என்பது கண்ணுக்குத் தெரியாத \"வெப்ப ஒளி\". அணுக்களுக்கிடையே உள்ள ஒவ்வொரு வகைப் பிணைப்பும் தனக்கே உரிய அகச்சிவப்பை உறிஞ்சுகிறது; இது cm⁻¹ (ஒரு சென்டிமீட்டருக்கு அலைகள்) அலகில் அலை எண்ணாகத் தரப்படுகிறது.","sw.ir.hit":"{k} cm⁻¹ அளவில் <b>{b}</b> பிணைப்பு ஒளியை உறிஞ்சுகிறது, எனவே கோடு கீழே இறங்குகிறது.","sw.ir.no":"{k} cm⁻¹ அளவில் {cn} பொருளின் எந்தப் பிணைப்பும் ஒளியை உறிஞ்சுவதில்லை, எனவே கோடு உயரத்திலேயே இருக்கிறது.","sw.ir.dips":"{cu} பொருளுக்கு இவற்றுக்கான பள்ளங்கள் உள்ளன: {l}.","sw.ir.fp":"1500-க்குக் கீழே \"கைரேகை\" மண்டலம் உள்ளது, இது ஒவ்வொரு சேர்மத்துக்கும் வேறுபட்டது.","sw.ir.breath":"ஆழமான C–H பள்ளம் என்றால் அதிக ஆல்கஹால்.","sw.ir.try":"செய்து பாருங்கள்: அலை எண் நழுவியை ஒரு பள்ளத்தின் மீது நகர்த்தி, அது எந்தப் பிணைப்பைக் குறிக்கிறது என்று பாருங்கள்.","sw.c.idea":"கார்பன் என்எம்ஆர் வலுவான காந்தத்தால் கார்பன் அணுக்களை ஆராய்கிறது. ஒவ்வொரு <b>வேறுபட்ட வகை</b> கார்பனும் ஒரு உச்சம் தருகிறது; ஒரே மாதிரியான இடங்களிலுள்ள கார்பன்கள் ஒரு உச்சத்தைப் பகிர்கின்றன.","sw.c.some":"{cu} பொருளில் கார்பன்கள் {nc}, ஆனால் வகைகள் {n} மட்டுமே (சில ஒரே மாதிரி இடங்களில் உள்ளன), எனவே <b>உச்சங்கள் {n}</b>.","sw.c.all":"{cu} பொருளில் கார்பன்கள் {nc}, அனைத்தும் வேறுபட்டவை, எனவே <b>உச்சங்கள் {n}</b>.","sw.c.pos":"அவை {l} {pj} அளவில் உள்ளன ({pr}: அளவுகோலில் இடம்). ஆக்சிஜனுடன் இணைந்த கார்பன்கள் இன்னும் தள்ளி, பெரிய எண்களில் இருக்கின்றன.","sw.c.try":"செய்து பாருங்கள்: வேறொரு சேர்மத்தைத் தேர்ந்தெடுத்து அதன் உச்சங்களை எண்ணுங்கள்.","sw.h.idea":"ஹைட்ரஜன் என்எம்ஆர் ஹைட்ரஜன் அணுக்களை ஆராய்கிறது. ஒவ்வொரு வகை ஹைட்ரஜனும் ஒரு உச்சம் தருகிறது; <b>பெரிய</b> உச்சம் என்றால் அதிக ஹைட்ரஜன்கள்; ஒரு உச்சம் (அண்டை ஹைட்ரஜன்கள் + 1) கோடுகளாகப் <b>பிரிகிறது</b>.","sw.h.pk":"{cu} தரும் உச்சங்கள் {n}: {l}.","sw.h.pk1":"{cu} தரும் உச்சம் {n}: {l}.","sw.h.it":"{a} {pj} அளவில், {h} H, அண்டையவை {nb} → கோடுகள் {ln}","sw.h.it0":"{a} {pj} அளவில், {h} H, அண்டையவை {nb} → கோடு {ln}","sw.h.size":"அளவுகளின் விகிதம் {l}, ஹைட்ரஜன் எண்ணிக்கையைப் போலவே.","sw.h.try":"செய்து பாருங்கள்: வேறொரு சேர்மத்தைத் தேர்ந்தெடுத்து உச்சங்கள் எப்படிப் பிரிகின்றன என்று பாருங்கள்.","sw.m.idea":"நிறை நிறமாலைமானி மூலக்கூறுகளைத் துண்டுகளாக உடைத்து எடை போடுகிறது. m/z என்பது ஒவ்வொரு துண்டின் நிறை; மிக உயரமான பட்டை மிகப் பொதுவான துண்டு.","sw.m.last":"கடைசி உச்சம், m/z = <b>{M}</b> அளவில், முழு மூலக்கூறு, எனவே {cn} பொருளின் நிறை {M}.","sw.m.top":"மிக உயர்ந்த உச்சம், m/z = {b} அளவில், துண்டு {f}: {M} − {b} = {d} உடைந்து பிரிந்தது.","sw.m.try":"செய்து பாருங்கள்: புரொப்பனோன், பின் புரொப்பனால் தேர்ந்தெடுங்கள்: இரண்டும் 58 எடை, ஆனால் அவற்றின் துண்டுகள் வேறுபடுகின்றன.","sw.t.idea":"வண்ணப்பிரிகையில் ஒரு திரவம் (கரைப்பான்) பட்டையில் மேலே ஊர்ந்து, ஒவ்வொரு பொருளையும் அதன் சொந்தத் தூரம் கொண்டு செல்கிறது. Rf = புள்ளித் தூரம் ÷ கரைப்பான் தூரம்.","sw.t.over":"புள்ளி ஒருபோதும் கரைப்பானைத் தாண்ட முடியாது, எனவே {ds} cm இங்கு இயலாது: பலகை அதை முன்முனையில், {df} cm அளவில் நிறுத்துகிறது. Rf = <b>1</b>.","sw.t.rf":"புள்ளி {ds} cm, கரைப்பான் {df} cm நகர்ந்தன: {ds} ÷ {df} = <b>{rf}</b>.","sw.t.hi":"1-க்கு அருகில்: இது ஏறக்குறையக் கரைப்பானுடனேயே பயணிக்கிறது.","sw.t.lo":"சிறியது: இது பட்டையில் ஒட்டிக்கொள்கிறது.","sw.t.mid":"இது பாதி வழி வரை பயணிக்கிறது.","sw.t.gc":"வாயு வண்ணப்பிரிகையில் (நீண்ட சூடான குழாய்) {cn} {t} நிமிடங்களுக்குப் பின் வெளிவருகிறது; ஒவ்வொரு பொருளுக்கும் தனி நேரம் உண்டு.","sw.t.try":"செய்து பாருங்கள்: புள்ளித் தூர நழுவியை நகர்த்தி, புள்ளியும் Rf-உம் மாறுவதைப் பாருங்கள்.",
  "name":"கரிம அமைப்புக் கண்டறிதல்: அகச்சிவப்பு, என்எம்ஆர், நிறை நிறமாலை, வண்ணப்பிரிகை",
  "fsub":"அகச்சிவப்பு: பிணைப்புகள் குறிப்பிட்ட அலை எண்களில் உறிஞ்சும் (O–H 3230–3550, அமிலங்களில் அகலமான 2500–3000, C=O 1680–1750, C–O 1000–1300 cm⁻¹); ¹³C என்எம்ஆர்: ஒவ்வொரு கார்பன் சூழலுக்கும் ஒரு உச்சம்; ¹H என்எம்ஆர்: பெயர்ச்சி δ (டிஎம்எஸ் இலிருந்து ppm), உச்சப் பரப்பு ∝ H எண்ணிக்கை, n அண்டை H உச்சத்தை n + 1 ஆகப் பிரிக்கும்; நிறை நிறமாலை: M⁺ மூலக்கூறு நிறை, துண்டுகள் பகுதிகள்; வண்ணப்பிரிகை: Rf = புள்ளி தூரம் ÷ கரைப்பான் தூரம்",
  "idea":"வேதியியலாளர்கள் தெரியாத கரிமச் சேர்மத்தைப் பல சான்றுகளைச் சேர்த்து அடையாளம் காண்கின்றனர். அகச்சிவப்பு எந்தப் பிணைப்புகள் (வினைச்செயல் தொகுதிகள்) உள்ளன எனக் காட்டுகிறது. நிறை நிறமாலைமானி மூலக்கூறு நிறையையும் துண்டுகளையும் தருகிறது. ¹³C என்எம்ஆர் கார்பன் சூழல்களை எண்ணுகிறது; ¹H என்எம்ஆர் ஹைட்ரஜன் சூழல்கள், ஒவ்வொன்றிலும் எத்தனை H, அருகில் எத்தனை H எனக் காட்டுகிறது. வண்ணப்பிரிகை கலவைகளைப் பிரித்துத் திட்டப் பொருள்களுடன் ஒப்பிடுகிறது.",
  "p.md":"எதைக் காட்ட","p.cmp":"சேர்மம்","p.k":"அலை எண் ν̃","p.ds":"புள்ளி தூரம்","p.df":"கரைப்பான் முன்முனை தூரம்",
  "ex.breath":"🚗 மூச்சுப் பகுப்பான்: அகச்சிவப்பு எத்தனாலைக் கண்டறிகிறது","ex.nail":"💅 நகப்பூச்சு நீக்கி: புரொப்பனோன் ¹³C என்எம்ஆர்","ex.fruity":"🍐 பழ மணம் எஸ்டர்: ¹H என்எம்ஆர் பிளவு","ex.forensic":"🕵️ தடயவியல் ஆய்வகம்: தெரியாததன் நிறை நிறமாலை","ex.leaf":"🌿 மெல்லடுக்குத் தட்டில் இலை நிறமிகள்","ex.sport":"🏅 விளையாட்டில் ஊக்கமருந்து சோதனை: வாயு வண்ணப்பிரிகை",
  "mode.ir":"அகச்சிவப்பு நிறமாலை","mode.c13":"¹³C என்எம்ஆர்","mode.h1":"¹H என்எம்ஆர்","mode.ms":"நிறை நிறமாலை","mode.chr":"வண்ணப்பிரிகை",
  "cmp.eth":"எத்தனால்","cmp.acid":"எத்தனாயிக் அமிலம்","cmp.ket":"புரொப்பனோன்","cmp.ald":"புரொப்பனால்","cmp.est":"எத்தில் எத்தனோயேட்","cmp.amn":"எத்தில் அமீன்",
  "b.oh":"ஆல்கஹால்","b.oha":"கார்பாக்சிலிக் அமிலம்","b.nh":"அமீன்","b.ch":"ஆல்க்கைல்","b.co":"கார்போனைல்","b.cc":"ஆல்க்கீன்","b.c_o":"ஆல்கஹால், எஸ்டர், அமிலம்",
  "spl.s":"ஒற்றை","spl.d":"இரட்டை","spl.t":"மும்மை","spl.q":"நான்மை","spl.qn":"ஐம்மை",
  "v.bond":"இங்கு உறிஞ்சும் பிணைப்பு","v.none":"இங்கு வலிய பட்டை இல்லை","v.fp":"கைரேகைப் பகுதி (1500 cm⁻¹ க்குக் கீழ்)","v.npk":"உச்சங்களின் எண்ணிக்கை","v.shifts":"வேதிப் பெயர்ச்சிகள் δ","v.ratio":"தொகைக்கெழு விகிதம்","v.Mp":"மூலக்கூறு அயனி M⁺","v.base":"அடிப்படை உச்சம்","v.Rf":"Rf மதிப்பு","v.tR":"தக்கவைப்பு நேரம்",
  "ir1":"{k} cm⁻¹ இல்: {b}. {c} இல் பட்டைகள்: {list}.","ir2":"ஒவ்வொரு பிணைப்பும் தன் அதிர்வெண்ணில் அதிர்ந்து அந்த அகச்சிவப்பை உறிஞ்சுகிறது. 1500 cm⁻¹ க்குக் கீழ் கைரேகைப் பகுதி ஒவ்வொரு சேர்மத்துக்கும் தனித்துவமானது; தரவுத்தளத்துடன் ஒப்பிட்டு அடையாளம் காணலாம்.",
  "c131":"{c} இல் {n} கார்பன் சூழல்கள்; எனவே {n} உச்சங்கள்: {list} ppm.","c132":"ஆக்சிஜன் அருகிலோ C=O இலோ உள்ள கார்பன்கள் மறைப்பு குறைந்து அதிக δ இல் தோன்றும் (C=O சுமார் 160–220 ppm); δ = 0 இல் டிஎம்எஸ் மேற்கோள்.",
  "h11":"{c} {n} உச்சங்கள் தரும்: {list}. பரப்பு விகிதம் {ratio}.","h12":"n + 1 விதி: அடுத்த கார்பனிலுள்ள H களால் உச்சம் பிரியும்; 2 அண்டை மும்மை, 3 அண்டை நான்மை. O–H, N–H உச்சங்கள் பொதுவாக ஒற்றை. CDCl₃ போன்ற கரைப்பான்களில் ¹H இல்லை.",
  "ms1":"m/z = {M} இல் மூலக்கூறு அயனி M⁺ ஒப்பு மூலக்கூறு நிறையைத் தருகிறது. மிக உயர்ந்த (அடிப்படை) உச்சம் m/z = {b} இல் {f}.","ms2":"துண்டுகள் வலிமை குறைந்த பிணைப்புகளில் உடைகின்றன; M − 15 உச்சம் CH₃ இழப்பு, M − 29 என்றால் C₂H₅ அல்லது CHO இழப்பு.",
  "chr1":"புள்ளி {ds} cm, கரைப்பான் {df} cm நகர்ந்தன: Rf = {rf}. வாயு வண்ணப்பிரிகையில் {c} {tr} நிமிடத்தில் வெளிவருகிறது.","chr2":"பொருள் நிலைத்த நிலைமையுடன் எவ்வளவு ஒட்டுகிறது, இயங்கு நிலைமையில் எவ்வளவு கரைகிறது என்பதைப் பொறுத்தது Rf. ஒரே நிலைகளில் ஒரே Rf (அல்லது தக்கவைப்பு நேரம்) ஒரே பொருளைக் குறிக்கும்.",
  "ask.ir":"கேளுங்கள்: எத்தனால் எத்தனாயிக் அமிலமாக ஆக்சிஜனேற்றம் அடைந்தால் நிறமாலை எப்படி மாறும்?",
  "ask.c13":"கேளுங்கள்: புரொப்பனோனில் மூன்று கார்பன்கள் இருந்தும் இரண்டு ¹³C உச்சங்களே ஏன்?",
  "ask.h1":"கேளுங்கள்: CH₃ க்கு அருகிலுள்ள CH₂ எத்தகைய பிளவைக் காட்டும், ஏன்?",
  "ask.ms":"கேளுங்கள்: இரண்டு சேர்மங்களுக்கும் M⁺ = 58. துண்டுகள் புரொப்பனோனையும் புரொப்பனாலையும் எப்படிப் பிரித்தறியும்?",
  "ask.chr":"கேளுங்கள்: அடிக்கோடு ஏன் பென்சிலால் வரையப்படுகிறது, ஏன் கரைப்பான் மட்டத்துக்கு மேல் இருக்க வேண்டும்?",
  "x.breath":"சாலையோர மூச்சுப் பகுப்பான்கள் மூச்சிலுள்ள எத்தனாலின் C–H பிணைப்புகள் எவ்வளவு அகச்சிவப்பை உறிஞ்சுகின்றன என அளக்கின்றன; அதிக உறிஞ்சல் என்றால் அதிக ஆல்கஹால்.",
  "x.nail":"பெரும்பாலான நகப்பூச்சு நீக்கிகளின் கரைப்பான் புரொப்பனோன். சமச்சீரால் இரண்டு ¹³C உச்சங்களே: C=O சுமார் 206 ppm, இரண்டு CH₃ உம் 30 ppm.",
  "x.fruity":"எஸ்டர்கள் பழங்களுக்கு மணம் தருகின்றன. எத்தில் எத்தனோயேட்டில் O–CH₂ நான்மையும் CH₃ மும்மையும் எத்தில் தொகுதியைக் காட்டுகின்றன; C=O அருகிலுள்ள CH₃ ஒற்றை.",
  "x.forensic":"தடயவியல் அறிஞர்கள் தெரியாத எச்சங்களை வாயு வண்ணப்பிரிகை, நிறை நிறமாலைமானி வழியே செலுத்தித் துண்டுகளை நூலகத்துடன் ஒப்பிடுகின்றனர்.",
  "x.leaf":"மெல்லடுக்கு வண்ணப்பிரிகை பள்ளி ஆய்வகத்தில் இலைச் சாற்றை வண்ண நிறமிகளாகப் பிரிக்கிறது (கரோட்டீன் அதிகத் தூரம், பச்சையங்கள் குறைவு).",
  "x.sport":"ஊக்கமருந்து எதிர்ப்பு ஆய்வகங்கள் வாயு வண்ணப்பிரிகையைப் பயன்படுத்துகின்றன: ஒவ்வொரு பொருளும் தன் தக்கவைப்பு நேரத்தில் வெளிவருகிறது, நிறை நிறமாலைமானி உறுதிப்படுத்துகிறது.",
  "safe":"வகுப்புக் குறிப்பு: இங்குள்ள நிறமாலைகள் கற்பித்தலுக்கான எளிய வடிவங்கள்; உண்மை மாதிரிகளைப் பயிற்சி பெற்றோர் ஆய்வகத்தில் சோதிக்கின்றனர்.",
  "q1ir":"பலகையில்: {c} இன் அகச்சிவப்பு நிறமாலையில் {k} cm⁻¹ இல் உறிஞ்சல் உள்ளதா? எந்தப் பிணைப்பு காரணம்?",
  "q1c13":"பலகையில்: {c} இன் ¹³C என்எம்ஆர் நிறமாலையில் எத்தனை உச்சங்கள், தோராயமாக எங்கே?",
  "q1h1":"பலகையில்: {c} இன் ¹H என்எம்ஆர் நிறமாலையை விவரிக்க: உச்சங்களின் எண்ணிக்கை, தொகைக்கெழு விகிதம், ஒவ்வொன்றின் பிளவு.",
  "q1ms":"பலகையில்: {c} இன் நிறை நிறமாலையில் m/z {list} இல் உச்சங்கள். மூலக்கூறு நிறையைக் கூறி அடிப்படை உச்சத் துண்டை அடையாளம் காண்க.",
  "q1chr":"பலகையில்: மெல்லடுக்குத் தட்டில் புள்ளி {ds} cm, கரைப்பான் முன்முனை {df} cm நகர்கின்றன. Rf மதிப்பைக் காண்க.",
  "q2.acid":"ஓர் அகச்சிவப்பு நிறமாலையில் 2500–3000 cm⁻¹ இல் மிக அகலமான பட்டையும் 1710 cm⁻¹ இல் கூர்மையான பட்டையும் உள்ளன. எந்த வினைச்செயல் தொகுதி?",
  "q2.alc":"ஓர் அகச்சிவப்பு நிறமாலையில் 3230–3550 cm⁻¹ இல் அகலமான பட்டை, 1050 cm⁻¹ இல் பட்டை, 1700 cm⁻¹ அருகில் பட்டை இல்லை. எந்த வினைச்செயல் தொகுதி?",
  "q2.carb":"ஓர் அகச்சிவப்பு நிறமாலையில் 1715 cm⁻¹ இல் வலிய பட்டை உள்ளது, C–H தவிர 3000 cm⁻¹ க்கு மேல் எதுவும் இல்லை. இது எவ்வகைச் சேர்மமாக இருக்கலாம்?",
  "q3":"ஒரு ¹H என்எம்ஆர் உச்சம் அண்டைக் கார்பனில் {n} H உள்ள H களிலிருந்து வருகிறது. அது எப்படிப் பிரியும்?",
  "q4.p2ol":"புரொப்பேன்-2-ஆல், CH₃CH(OH)CH₃, ¹³C என்எம்ஆர் நிறமாலையில் எத்தனை உச்சங்கள்?",
  "q4.p1ol":"புரொப்பேன்-1-ஆல், CH₃CH₂CH₂OH, ¹³C என்எம்ஆர் நிறமாலையில் எத்தனை உச்சங்கள்?",
  "q4.but":"பியூட்டேன், CH₃CH₂CH₂CH₃, ¹³C என்எம்ஆர் நிறமாலையில் எத்தனை உச்சங்கள்?",
  "q4.bz":"பென்சீன், C₆H₆, ¹³C என்எம்ஆர் நிறமாலையில் எத்தனை உச்சங்கள்?",
  "q5":"ஒரு சேர்மத்தின் M⁺ m/z = {M} இல், பெரிய உச்சம் m/z = {f} இல். எவ்வளவு நிறை இழக்கப்பட்டது, அது எந்தத் தொகுதியாக இருக்கலாம்?",
  "q6":"ஒரு வண்ணப்பிரிகைப் படத்தில் கரைப்பான் முன்முனை அடிக்கோட்டிலிருந்து {df} cm, ஒரு புள்ளி {ds} cm. Rf மதிப்பைக் காண்க.",
  "s.n1":"n அண்டை H → n + 1 கோடுகள்","s.sym":"வேறுபட்ட கார்பன் சூழல்களை எண்ணுக (சமச்சீர்)","s.lost":"M − துண்டு = இழந்த நிறை",
  "a.acid":"கார்பாக்சிலிக் அமிலம் (O–H + C=O)","a.alc":"ஆல்கஹால் (O–H, C–O)","a.carb":"ஆல்டிஹைடு அல்லது கீட்டோன் (C=O)",
  "c.T":"ஊடுருவல் %","c.wn":"அலை எண் / cm⁻¹","c.fp":"கைரேகை","c.ppm":"δ / ppm","c.tms":"டிஎம்எஸ்","c.mz":"m/z","c.ab":"மிகுதி %","c.base":"அடிக்கோடு","c.front":"கரைப்பான் முன்முனை","c.gc":"வாயு வண்ணப்பிரிகைப் படம்","c.min":"நேரம் / நிமிடம்",
  "c.sir":"பிணைப்புகள் தம் அலை எண்ணில் அகச்சிவப்பை உறிஞ்சுகின்றன","c.sc13":"ஒவ்வொரு கார்பன் சூழலுக்கும் ஒரு ¹³C உச்சம்","c.sh1":"பெயர்ச்சி, பரப்பு, n + 1 பிளவு ஹைட்ரஜன்களைக் காட்டுகின்றன","c.sms":"M⁺ மூலக்கூறு நிறை; துண்டுகள் பகுதிகள்","c.schr":"Rf = புள்ளி தூரம் ÷ கரைப்பான் தூரம்"
 },
 kn:{
   "sw.st.breath":"ಪೊಲೀಸರ ಉಸಿರು ಪರೀಕ್ಷಕ ಚಾಲಕನ ಉಸಿರಿನ ಮೂಲಕ ಅವಗೆಂಪು ಬೆಳಕು ಹಾಯಿಸಿ ಆಲ್ಕೋಹಾಲ್ ಪರೀಕ್ಷಿಸುತ್ತದೆ.","sw.st.nail":"ನೇಲ್-ಪಾಲಿಶ್ ರಿಮೂವರ್‌ನಲ್ಲಿ ಏನಿದೆ ಎಂದು ಒಂದು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷಿಸುತ್ತದೆ.","sw.st.fruity":"ಪೇರಳೆ ಹಣ್ಣಿಗೆ ಹಣ್ಣಿನ ವಾಸನೆ ಕೊಡುವ ರಾಸಾಯನಿಕವನ್ನು ಒಂದು ಪ್ರಯೋಗಾಲಯ ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ.","sw.st.forensic":"ಒಂದು ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ ಘಟನಾ ಸ್ಥಳದಲ್ಲಿ ಸಿಕ್ಕ ಅಪರಿಚಿತ ದ್ರವವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.","sw.st.leaf":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಎಲೆಯ ಬಣ್ಣಗಳನ್ನು ಲೇಪಿತ ಪ್ಲಾಸ್ಟಿಕ್ ಪಟ್ಟಿಯ ಮೇಲೆ (ತೆಳು ಪದರ ವರ್ಣರೇಖನ ಫಲಕ) ಬೇರ್ಪಡಿಸಲಾಗುತ್ತದೆ.","sw.st.sport":"ಉದ್ದೀಪನ ಮದ್ದು ವಿರೋಧಿ ಪ್ರಯೋಗಾಲಯ ಒಬ್ಬ ಕ್ರೀಡಾಪಟುವಿನ ಮಾದರಿಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.","sw.show0":"ಫಲಕ <b>{m}</b> ತೋರಿಸುತ್ತದೆ.","sw.show":"ಫಲಕ ತೋರಿಸುವುದು: {cn} ({f}) ದ <b>{m}</b>.","sw.and":"ಮತ್ತು","sw.ir.idea":"ಅವಗೆಂಪು ಕಣ್ಣಿಗೆ ಕಾಣದ \"ಶಾಖ ಬೆಳಕು\". ಪರಮಾಣುಗಳ ನಡುವಿನ ಪ್ರತಿ ಬಗೆಯ ಬಂಧ ತನ್ನದೇ ಬಗೆಯ ಅವಗೆಂಪನ್ನು ಹೀರುತ್ತದೆ; ಇದನ್ನು cm⁻¹ (ಪ್ರತಿ ಸೆಂಟಿಮೀಟರ್‌ಗೆ ಅಲೆಗಳು) ನಲ್ಲಿ ತರಂಗ ಸಂಖ್ಯೆಯಾಗಿ ಕೊಡಲಾಗುತ್ತದೆ.","sw.ir.hit":"{k} cm⁻¹ ನಲ್ಲಿ <b>{b}</b> ಬಂಧ ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ ರೇಖೆ ಕೆಳಗೆ ಇಳಿಯುತ್ತದೆ.","sw.ir.no":"{k} cm⁻¹ ನಲ್ಲಿ {cn} ದ ಯಾವ ಬಂಧವೂ ಬೆಳಕನ್ನು ಹೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ರೇಖೆ ಮೇಲೆಯೇ ಇರುತ್ತದೆ.","sw.ir.dips":"{cu} ಗೆ ಇವುಗಳಿಗಾಗಿ ಗುಂಡಿಗಳಿವೆ: {l}.","sw.ir.fp":"1500 ಕ್ಕಿಂತ ಕೆಳಗೆ \"ಬೆರಳಚ್ಚು\" ವಲಯವಿದೆ, ಇದು ಪ್ರತಿ ಸಂಯುಕ್ತಕ್ಕೂ ಬೇರೆ.","sw.ir.breath":"ಆಳವಾದ C–H ಗುಂಡಿ ಎಂದರೆ ಹೆಚ್ಚು ಆಲ್ಕೋಹಾಲ್.","sw.ir.try":"ಮಾಡಿ ನೋಡಿ: ತರಂಗ ಸಂಖ್ಯೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಒಂದು ಗುಂಡಿಯ ಮೇಲೆ ಸರಿಸಿ, ಅದು ಯಾವ ಬಂಧವನ್ನು ಹೆಸರಿಸುತ್ತದೆ ಎಂದು ನೋಡಿ.","sw.c.idea":"ಕಾರ್ಬನ್ ಎನ್‌ಎಂಆರ್ ಬಲವಾದ ಕಾಂತದಿಂದ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಪ್ರತಿ <b>ಬೇರೆ ಬಗೆಯ</b> ಕಾರ್ಬನ್ ಒಂದು ಶಿಖರ ಕೊಡುತ್ತದೆ; ಒಂದೇ ರೀತಿಯ ಸ್ಥಾನಗಳಲ್ಲಿರುವ ಕಾರ್ಬನ್‌ಗಳು ಒಂದು ಶಿಖರವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.","sw.c.some":"{cu} ನಲ್ಲಿ ಕಾರ್ಬನ್‌ಗಳು {nc}, ಆದರೆ ಬಗೆಗಳು {n} ಮಾತ್ರ (ಕೆಲವು ಒಂದೇ ರೀತಿಯ ಸ್ಥಾನಗಳಲ್ಲಿವೆ), ಆದ್ದರಿಂದ <b>ಶಿಖರಗಳು {n}</b>.","sw.c.all":"{cu} ನಲ್ಲಿ ಕಾರ್ಬನ್‌ಗಳು {nc}, ಎಲ್ಲವೂ ಬೇರೆ, ಆದ್ದರಿಂದ <b>ಶಿಖರಗಳು {n}</b>.","sw.c.pos":"ಅವು {l} {pj} ನಲ್ಲಿವೆ ({pr}: ಮಾಪಕದ ಮೇಲಿನ ಸ್ಥಾನ). ಆಕ್ಸಿಜನ್‌ಗೆ ಜೋಡಿಸಿದ ಕಾರ್ಬನ್‌ಗಳು ಇನ್ನೂ ಮುಂದೆ, ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಇರುತ್ತವೆ.","sw.c.try":"ಮಾಡಿ ನೋಡಿ: ಬೇರೊಂದು ಸಂಯುಕ್ತ ಆರಿಸಿ ಅದರ ಶಿಖರಗಳನ್ನು ಎಣಿಸಿ.","sw.h.idea":"ಹೈಡ್ರೋಜನ್ ಎನ್‌ಎಂಆರ್ ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಪ್ರತಿ ಬಗೆಯ ಹೈಡ್ರೋಜನ್ ಒಂದು ಶಿಖರ ಕೊಡುತ್ತದೆ; <b>ದೊಡ್ಡ</b> ಶಿಖರ ಎಂದರೆ ಹೆಚ್ಚು ಹೈಡ್ರೋಜನ್‌ಗಳು; ಒಂದು ಶಿಖರ (ನೆರೆಯ ಹೈಡ್ರೋಜನ್‌ಗಳು + 1) ಗೆರೆಗಳಾಗಿ <b>ಒಡೆಯುತ್ತದೆ</b>.","sw.h.pk":"{cu} ಕೊಡುವ ಶಿಖರಗಳು {n}: {l}.","sw.h.pk1":"{cu} ಕೊಡುವ ಶಿಖರ {n}: {l}.","sw.h.it":"{a} {pj} ನಲ್ಲಿ, {h} H, ನೆರೆಯವು {nb} → ಗೆರೆಗಳು {ln}","sw.h.it0":"{a} {pj} ನಲ್ಲಿ, {h} H, ನೆರೆಯವು {nb} → ಗೆರೆ {ln}","sw.h.size":"ಗಾತ್ರಗಳ ಅನುಪಾತ {l}, ಹೈಡ್ರೋಜನ್ ಎಣಿಕೆಯಂತೆಯೇ.","sw.h.try":"ಮಾಡಿ ನೋಡಿ: ಬೇರೊಂದು ಸಂಯುಕ್ತ ಆರಿಸಿ ಶಿಖರಗಳು ಹೇಗೆ ಒಡೆಯುತ್ತವೆ ಎಂದು ನೋಡಿ.","sw.m.idea":"ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪಕ ಅಣುಗಳನ್ನು ತುಂಡುಗಳಾಗಿ ಒಡೆದು ತೂಗುತ್ತದೆ. m/z ಪ್ರತಿ ತುಂಡಿನ ದ್ರವ್ಯರಾಶಿ; ಅತಿ ಎತ್ತರದ ಕಂಬಿ ಅತಿ ಸಾಮಾನ್ಯ ತುಂಡು.","sw.m.last":"ಕೊನೆಯ ಶಿಖರ, m/z = <b>{M}</b> ನಲ್ಲಿ, ಇಡೀ ಅಣು, ಆದ್ದರಿಂದ {cn} ದ ದ್ರವ್ಯರಾಶಿ {M}.","sw.m.top":"ಅತಿ ಎತ್ತರದ ಶಿಖರ, m/z = {b} ನಲ್ಲಿ, ತುಂಡು {f}: {M} − {b} = {d} ಒಡೆದು ಬೇರಾಯಿತು.","sw.m.try":"ಮಾಡಿ ನೋಡಿ: ಪ್ರೊಪನೋನ್, ನಂತರ ಪ್ರೊಪನಾಲ್ ಆರಿಸಿ: ಎರಡರ ತೂಕವೂ 58, ಆದರೆ ಅವುಗಳ ತುಂಡುಗಳು ಬೇರೆ.","sw.t.idea":"ವರ್ಣರೇಖನದಲ್ಲಿ ಒಂದು ದ್ರವ (ದ್ರಾವಕ) ಪಟ್ಟಿಯ ಮೇಲೆ ಏರುತ್ತಾ ಪ್ರತಿ ಪದಾರ್ಥವನ್ನು ಅದರದೇ ದೂರಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ. Rf = ಚುಕ್ಕೆಯ ದೂರ ÷ ದ್ರಾವಕದ ದೂರ.","sw.t.over":"ಚುಕ್ಕೆ ಎಂದೂ ದ್ರಾವಕವನ್ನು ದಾಟಲಾರದು, ಆದ್ದರಿಂದ {ds} cm ಇಲ್ಲಿ ಅಸಾಧ್ಯ: ಫಲಕ ಅದನ್ನು ಮುಂಚೂಣಿಯಲ್ಲಿ, {df} cm ನಲ್ಲಿ ನಿಲ್ಲಿಸುತ್ತದೆ. Rf = <b>1</b>.","sw.t.rf":"ಚುಕ್ಕೆ {ds} cm ಮತ್ತು ದ್ರಾವಕ {df} cm ಚಲಿಸಿದವು: {ds} ÷ {df} = <b>{rf}</b>.","sw.t.hi":"1 ರ ಹತ್ತಿರ: ಇದು ಬಹುತೇಕ ದ್ರಾವಕದ ಜೊತೆಯೇ ಸಾಗುತ್ತದೆ.","sw.t.lo":"ಚಿಕ್ಕದು: ಇದು ಪಟ್ಟಿಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತದೆ.","sw.t.mid":"ಇದು ಸ್ವಲ್ಪ ದೂರ ಸಾಗುತ್ತದೆ.","sw.t.gc":"ಅನಿಲ ವರ್ಣರೇಖನದಲ್ಲಿ (ಉದ್ದದ ಬಿಸಿ ಕೊಳವೆ) {cn} {t} ನಿಮಿಷಗಳ ನಂತರ ಹೊರಬರುತ್ತದೆ; ಪ್ರತಿ ಪದಾರ್ಥಕ್ಕೂ ತನ್ನದೇ ಸಮಯ.","sw.t.try":"ಮಾಡಿ ನೋಡಿ: ಚುಕ್ಕೆಯ ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚುಕ್ಕೆ ಮತ್ತು Rf ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಾವಯವ ರಚನೆ ನಿರ್ಧಾರ: ಅವಗೆಂಪು, ಎನ್‌ಎಂಆರ್, ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ ಮತ್ತು ವರ್ಣರೇಖನ",
  "fsub":"ಅವಗೆಂಪು: ಬಂಧಗಳು ನಿಗದಿತ ತರಂಗ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಹೀರುತ್ತವೆ (O–H 3230–3550, ಆಮ್ಲಗಳಲ್ಲಿ ಅಗಲ 2500–3000, C=O 1680–1750, C–O 1000–1300 cm⁻¹); ¹³C ಎನ್‌ಎಂಆರ್: ಪ್ರತಿ ಕಾರ್ಬನ್ ಪರಿಸರಕ್ಕೆ ಒಂದು ಶಿಖರ; ¹H ಎನ್‌ಎಂಆರ್: ಸ್ಥಾನಾಂತರ δ (ಟಿಎಂಎಸ್‌ನಿಂದ ppm), ಶಿಖರ ವಿಸ್ತೀರ್ಣ ∝ H ಸಂಖ್ಯೆ, n ನೆರೆಯ H ಶಿಖರವನ್ನು n + 1 ಆಗಿ ಒಡೆಯುತ್ತವೆ; ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ: M⁺ ಅಣುರಾಶಿ, ತುಣುಕುಗಳು ಭಾಗಗಳು; ವರ್ಣರೇಖನ: Rf = ಚುಕ್ಕೆ ದೂರ ÷ ದ್ರಾವಕ ದೂರ",
  "idea":"ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಅಪರಿಚಿತ ಸಾವಯವ ಸಂಯುಕ್ತವನ್ನು ಹಲವು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸೇರಿಸಿ ಗುರುತಿಸುತ್ತಾರೆ. ಅವಗೆಂಪು ಯಾವ ಬಂಧಗಳು (ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪುಗಳು) ಇವೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪನ ಅಣುರಾಶಿ ಮತ್ತು ಅಣುವಿನ ತುಣುಕುಗಳನ್ನು ಕೊಡುತ್ತದೆ. ¹³C ಎನ್‌ಎಂಆರ್ ಕಾರ್ಬನ್ ಪರಿಸರಗಳನ್ನು ಎಣಿಸುತ್ತದೆ; ¹H ಎನ್‌ಎಂಆರ್ ಹೈಡ್ರೋಜನ್ ಪರಿಸರಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಎಷ್ಟು H, ಪಕ್ಕದಲ್ಲಿ ಎಷ್ಟು H ಎಂದು ತೋರಿಸುತ್ತದೆ. ವರ್ಣರೇಖನ ಮಿಶ್ರಣಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ ಮಾನಕಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.cmp":"ಸಂಯುಕ್ತ","p.k":"ತರಂಗ ಸಂಖ್ಯೆ ν̃","p.ds":"ಚುಕ್ಕೆ ದೂರ","p.df":"ದ್ರಾವಕ ಮುಂಚೂಣಿ ದೂರ",
  "ex.breath":"🚗 ಉಸಿರು ವಿಶ್ಲೇಷಕ: ಅವಗೆಂಪು ಎಥನಾಲ್ ಪತ್ತೆ","ex.nail":"💅 ಉಗುರು ಬಣ್ಣ ತೆಗೆಯುವ ದ್ರವ: ಪ್ರೊಪನೋನ್ ¹³C ಎನ್‌ಎಂಆರ್","ex.fruity":"🍐 ಹಣ್ಣಿನ ವಾಸನೆಯ ಎಸ್ಟರ್: ¹H ಎನ್‌ಎಂಆರ್ ವಿಭಜನೆ","ex.forensic":"🕵️ ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ: ಅಪರಿಚಿತದ ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ex.leaf":"🌿 ತೆಳು ಪದರ ಫಲಕದ ಮೇಲೆ ಎಲೆ ವರ್ಣದ್ರವ್ಯಗಳು","ex.sport":"🏅 ಕ್ರೀಡೆಯಲ್ಲಿ ಉದ್ದೀಪನ ಮದ್ದು ಪರೀಕ್ಷೆ: ಅನಿಲ ವರ್ಣರೇಖನ",
  "mode.ir":"ಅವಗೆಂಪು ರೋಹಿತ","mode.c13":"¹³C ಎನ್‌ಎಂಆರ್","mode.h1":"¹H ಎನ್‌ಎಂಆರ್","mode.ms":"ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","mode.chr":"ವರ್ಣರೇಖನ",
  "cmp.eth":"ಎಥನಾಲ್","cmp.acid":"ಎಥನೋಯಿಕ್ ಆಮ್ಲ","cmp.ket":"ಪ್ರೊಪನೋನ್","cmp.ald":"ಪ್ರೊಪನಾಲ್","cmp.est":"ಈಥೈಲ್ ಎಥನೋಯೇಟ್","cmp.amn":"ಈಥೈಲ್ ಅಮೀನ್",
  "b.oh":"ಆಲ್ಕೋಹಾಲ್","b.oha":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ","b.nh":"ಅಮೀನ್","b.ch":"ಆಲ್ಕೈಲ್","b.co":"ಕಾರ್ಬೊನೈಲ್","b.cc":"ಆಲ್ಕೀನ್","b.c_o":"ಆಲ್ಕೋಹಾಲ್, ಎಸ್ಟರ್, ಆಮ್ಲ",
  "spl.s":"ಏಕಕ","spl.d":"ದ್ವಿಕ","spl.t":"ತ್ರಿಕ","spl.q":"ಚತುಷ್ಕ","spl.qn":"ಪಂಚಕ",
  "v.bond":"ಇಲ್ಲಿ ಹೀರುವ ಬಂಧ","v.none":"ಇಲ್ಲಿ ಪ್ರಬಲ ಪಟ್ಟಿ ಇಲ್ಲ","v.fp":"ಬೆರಳಚ್ಚು ಪ್ರದೇಶ (1500 cm⁻¹ ಕೆಳಗೆ)","v.npk":"ಶಿಖರಗಳ ಸಂಖ್ಯೆ","v.shifts":"ರಾಸಾಯನಿಕ ಸ್ಥಾನಾಂತರ δ","v.ratio":"ಸಮಾಕಲನ ಅನುಪಾತ","v.Mp":"ಅಣು ಅಯಾನ್ M⁺","v.base":"ಆಧಾರ ಶಿಖರ","v.Rf":"Rf ಮೌಲ್ಯ","v.tR":"ಧಾರಣ ಸಮಯ",
  "ir1":"{k} cm⁻¹ ನಲ್ಲಿ: {b}. {c} ನಲ್ಲಿ ಪಟ್ಟಿಗಳು: {list}.","ir2":"ಪ್ರತಿ ಬಂಧ ತನ್ನ ಆವೃತ್ತಿಯಲ್ಲಿ ಕಂಪಿಸಿ ಆ ಅವಗೆಂಪನ್ನು ಹೀರುತ್ತದೆ. 1500 cm⁻¹ ಕೆಳಗಿನ ಬೆರಳಚ್ಚು ಪ್ರದೇಶ ಪ್ರತಿ ಸಂಯುಕ್ತಕ್ಕೂ ವಿಶಿಷ್ಟ; ದತ್ತಸಂಚಯದೊಂದಿಗೆ ಹೋಲಿಸಿ ಗುರುತಿಸಲಾಗುತ್ತದೆ.",
  "c131":"{c} ನಲ್ಲಿ {n} ಕಾರ್ಬನ್ ಪರಿಸರಗಳು; ಆದ್ದರಿಂದ {n} ಶಿಖರಗಳು: {list} ppm.","c132":"ಆಕ್ಸಿಜನ್ ಪಕ್ಕದ ಅಥವಾ C=O ಕಾರ್ಬನ್‌ಗಳು ಕವಚ ಕಳೆದು ಹೆಚ್ಚು δ ನಲ್ಲಿ ಕಾಣುತ್ತವೆ (C=O ಸುಮಾರು 160–220 ppm); δ = 0 ನಲ್ಲಿ ಟಿಎಂಎಸ್ ಮಾನಕ.",
  "h11":"{c} {n} ಶಿಖರಗಳನ್ನು ಕೊಡುತ್ತದೆ: {list}. ವಿಸ್ತೀರ್ಣ ಅನುಪಾತ {ratio}.","h12":"n + 1 ನಿಯಮ: ಪಕ್ಕದ ಕಾರ್ಬನ್‌ನ H ಗಳಿಂದ ಶಿಖರ ಒಡೆಯುತ್ತದೆ; 2 ನೆರೆಯವು ತ್ರಿಕ, 3 ಚತುಷ್ಕ. O–H, N–H ಶಿಖರಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಏಕಕ. CDCl₃ ನಂತಹ ದ್ರಾವಕಗಳಲ್ಲಿ ¹H ಇಲ್ಲ.",
  "ms1":"m/z = {M} ನಲ್ಲಿ ಅಣು ಅಯಾನ್ M⁺ ಸಾಪೇಕ್ಷ ಅಣುರಾಶಿಯನ್ನು ಕೊಡುತ್ತದೆ. ಅತಿ ಎತ್ತರದ (ಆಧಾರ) ಶಿಖರ m/z = {b} ನಲ್ಲಿ {f}.","ms2":"ತುಣುಕುಗಳು ದುರ್ಬಲ ಬಂಧಗಳಲ್ಲಿ ಮುರಿಯುತ್ತವೆ; M − 15 ಶಿಖರ ಎಂದರೆ CH₃ ಕಳೆದುಹೋಗಿದೆ, M − 29 ಎಂದರೆ C₂H₅ ಅಥವಾ CHO.",
  "chr1":"ಚುಕ್ಕೆ {ds} cm, ದ್ರಾವಕ {df} cm ಚಲಿಸಿದವು: Rf = {rf}. ಅನಿಲ ವರ್ಣರೇಖನದಲ್ಲಿ {c} {tr} ನಿಮಿಷದ ನಂತರ ಹೊರಬರುತ್ತದೆ.","chr2":"ವಸ್ತು ಸ್ಥಿರ ಪ್ರಾವಸ್ಥೆಗೆ ಎಷ್ಟು ಅಂಟುತ್ತದೆ, ಚಲ ಪ್ರಾವಸ್ಥೆಯಲ್ಲಿ ಎಷ್ಟು ಕರಗುತ್ತದೆ ಎಂಬುದರ ಮೇಲೆ Rf ಅವಲಂಬಿತ. ಒಂದೇ ಸ್ಥಿತಿಯಲ್ಲಿ ಒಂದೇ Rf (ಅಥವಾ ಧಾರಣ ಸಮಯ) ಒಂದೇ ವಸ್ತುವನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
  "ask.ir":"ಕೇಳಿ: ಎಥನಾಲ್ ಎಥನೋಯಿಕ್ ಆಮ್ಲವಾಗಿ ಉತ್ಕರ್ಷಣಗೊಂಡರೆ ರೋಹಿತ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?",
  "ask.c13":"ಕೇಳಿ: ಪ್ರೊಪನೋನ್‌ನಲ್ಲಿ ಮೂರು ಕಾರ್ಬನ್ ಇದ್ದರೂ ಎರಡೇ ¹³C ಶಿಖರಗಳು ಏಕೆ?",
  "ask.h1":"ಕೇಳಿ: CH₃ ಪಕ್ಕದ CH₂ ಯಾವ ವಿಭಜನೆ ತೋರಿಸುತ್ತದೆ, ಏಕೆ?",
  "ask.ms":"ಕೇಳಿ: ಎರಡು ಸಂಯುಕ್ತಗಳಿಗೂ M⁺ = 58. ತುಣುಕುಗಳು ಪ್ರೊಪನೋನ್ ಮತ್ತು ಪ್ರೊಪನಾಲ್ ಅನ್ನು ಹೇಗೆ ಬೇರ್ಪಡಿಸುತ್ತವೆ?",
  "ask.chr":"ಕೇಳಿ: ಆಧಾರ ರೇಖೆಯನ್ನು ಪೆನ್ಸಿಲ್‌ನಲ್ಲಿ ಏಕೆ ಎಳೆಯುತ್ತಾರೆ, ದ್ರಾವಕ ಮಟ್ಟದ ಮೇಲೆ ಏಕೆ ಇರಬೇಕು?",
  "x.breath":"ರಸ್ತೆಬದಿಯ ಉಸಿರು ವಿಶ್ಲೇಷಕಗಳು ಉಸಿರಿನ ಎಥನಾಲ್‌ನ C–H ಬಂಧಗಳು ಎಷ್ಟು ಅವಗೆಂಪು ಹೀರುತ್ತವೆ ಎಂದು ಅಳೆಯುತ್ತವೆ; ಹೆಚ್ಚು ಹೀರಿಕೆ ಎಂದರೆ ಹೆಚ್ಚು ಆಲ್ಕೋಹಾಲ್.",
  "x.nail":"ಹೆಚ್ಚಿನ ಉಗುರು ಬಣ್ಣ ತೆಗೆಯುವ ದ್ರವಗಳ ದ್ರಾವಕ ಪ್ರೊಪನೋನ್. ಸಮಮಿತಿಯಿಂದ ಎರಡೇ ¹³C ಶಿಖರಗಳು: C=O ಸುಮಾರು 206 ppm, ಎರಡೂ CH₃ 30 ppm.",
  "x.fruity":"ಎಸ್ಟರ್‌ಗಳು ಹಣ್ಣುಗಳಿಗೆ ವಾಸನೆ ಕೊಡುತ್ತವೆ. ಈಥೈಲ್ ಎಥನೋಯೇಟ್‌ನಲ್ಲಿ O–CH₂ ಚತುಷ್ಕ ಮತ್ತು CH₃ ತ್ರಿಕ ಈಥೈಲ್ ಗುಂಪನ್ನು ತೋರಿಸುತ್ತವೆ; C=O ಪಕ್ಕದ CH₃ ಏಕಕ.",
  "x.forensic":"ವಿಧಿವಿಜ್ಞಾನಿಗಳು ಅಪರಿಚಿತ ಶೇಷಗಳನ್ನು ಅನಿಲ ವರ್ಣರೇಖನ ಮತ್ತು ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪನದ ಮೂಲಕ ಹಾಯಿಸಿ ತುಣುಕುಗಳನ್ನು ಗ್ರಂಥಾಲಯದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತಾರೆ.",
  "x.leaf":"ತೆಳು ಪದರ ವರ್ಣರೇಖನ ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಎಲೆಯ ಸಾರವನ್ನು ಬಣ್ಣದ ವರ್ಣದ್ರವ್ಯಗಳಾಗಿ ಬೇರ್ಪಡಿಸುತ್ತದೆ (ಕ್ಯಾರೋಟಿನ್ ಹೆಚ್ಚು ದೂರ, ಪತ್ರಹರಿತಗಳು ಕಡಿಮೆ).",
  "x.sport":"ಉದ್ದೀಪನ ಮದ್ದು ನಿಗ್ರಹ ಪ್ರಯೋಗಾಲಯಗಳು ಅನಿಲ ವರ್ಣರೇಖನ ಬಳಸುತ್ತವೆ: ಪ್ರತಿ ವಸ್ತು ತನ್ನ ಧಾರಣ ಸಮಯದಲ್ಲಿ ಸ್ತಂಭದಿಂದ ಹೊರಬರುತ್ತದೆ, ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪನ ದೃಢಪಡಿಸುತ್ತದೆ.",
  "safe":"ತರಗತಿ ಟಿಪ್ಪಣಿ: ಇಲ್ಲಿನ ರೋಹಿತಗಳು ಬೋಧನೆಗಾಗಿ ಸರಳ ರೂಪಗಳು; ನಿಜ ಮಾದರಿಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "q1ir":"ಫಲಕದಲ್ಲಿ: {c} ನ ಅವಗೆಂಪು ರೋಹಿತದಲ್ಲಿ {k} cm⁻¹ ನಲ್ಲಿ ಹೀರಿಕೆ ಇದೆಯೇ? ಯಾವ ಬಂಧ ಕಾರಣ?",
  "q1c13":"ಫಲಕದಲ್ಲಿ: {c} ನ ¹³C ಎನ್‌ಎಂಆರ್ ರೋಹಿತದಲ್ಲಿ ಎಷ್ಟು ಶಿಖರಗಳು, ಸುಮಾರು ಎಲ್ಲಿ?",
  "q1h1":"ಫಲಕದಲ್ಲಿ: {c} ನ ¹H ಎನ್‌ಎಂಆರ್ ರೋಹಿತ ವಿವರಿಸಿ: ಶಿಖರಗಳ ಸಂಖ್ಯೆ, ಸಮಾಕಲನ ಅನುಪಾತ, ಪ್ರತಿಯೊಂದರ ವಿಭಜನೆ.",
  "q1ms":"ಫಲಕದಲ್ಲಿ: {c} ನ ದ್ರವ್ಯರಾಶಿ ರೋಹಿತದಲ್ಲಿ m/z {list} ನಲ್ಲಿ ಶಿಖರಗಳಿವೆ. ಅಣುರಾಶಿ ಹೇಳಿ ಆಧಾರ ಶಿಖರದ ತುಣುಕು ಗುರುತಿಸಿ.",
  "q1chr":"ಫಲಕದಲ್ಲಿ: ತೆಳು ಪದರ ಫಲಕದಲ್ಲಿ ಚುಕ್ಕೆ {ds} cm, ದ್ರಾವಕ ಮುಂಚೂಣಿ {df} cm ಚಲಿಸುತ್ತವೆ. Rf ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2.acid":"ಒಂದು ಅವಗೆಂಪು ರೋಹಿತದಲ್ಲಿ 2500–3000 cm⁻¹ ನಲ್ಲಿ ಬಹಳ ಅಗಲ ಪಟ್ಟಿ ಮತ್ತು 1710 cm⁻¹ ನಲ್ಲಿ ಚೂಪಾದ ಪಟ್ಟಿ ಇವೆ. ಯಾವ ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು?",
  "q2.alc":"ಒಂದು ಅವಗೆಂಪು ರೋಹಿತದಲ್ಲಿ 3230–3550 cm⁻¹ ನಲ್ಲಿ ಅಗಲ ಪಟ್ಟಿ, 1050 cm⁻¹ ನಲ್ಲಿ ಪಟ್ಟಿ, 1700 cm⁻¹ ಬಳಿ ಪಟ್ಟಿ ಇಲ್ಲ. ಯಾವ ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು?",
  "q2.carb":"ಒಂದು ಅವಗೆಂಪು ರೋಹಿತದಲ್ಲಿ 1715 cm⁻¹ ನಲ್ಲಿ ಪ್ರಬಲ ಪಟ್ಟಿ ಇದೆ, C–H ಬಿಟ್ಟು 3000 cm⁻¹ ಮೇಲೆ ಏನೂ ಇಲ್ಲ. ಇದು ಯಾವ ಬಗೆಯ ಸಂಯುಕ್ತ ಆಗಿರಬಹುದು?",
  "q3":"ಒಂದು ¹H ಎನ್‌ಎಂಆರ್ ಶಿಖರ ನೆರೆಯ ಕಾರ್ಬನ್‌ನಲ್ಲಿ {n} H ಇರುವ H ಗಳಿಂದ ಬಂದಿದೆ. ಅದು ಹೇಗೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ?",
  "q4.p2ol":"ಪ್ರೊಪೇನ್-2-ಆಲ್, CH₃CH(OH)CH₃, ¹³C ಎನ್‌ಎಂಆರ್ ರೋಹಿತದಲ್ಲಿ ಎಷ್ಟು ಶಿಖರಗಳು?",
  "q4.p1ol":"ಪ್ರೊಪೇನ್-1-ಆಲ್, CH₃CH₂CH₂OH, ¹³C ಎನ್‌ಎಂಆರ್ ರೋಹಿತದಲ್ಲಿ ಎಷ್ಟು ಶಿಖರಗಳು?",
  "q4.but":"ಬ್ಯೂಟೇನ್, CH₃CH₂CH₂CH₃, ¹³C ಎನ್‌ಎಂಆರ್ ರೋಹಿತದಲ್ಲಿ ಎಷ್ಟು ಶಿಖರಗಳು?",
  "q4.bz":"ಬೆಂಜೀನ್, C₆H₆, ¹³C ಎನ್‌ಎಂಆರ್ ರೋಹಿತದಲ್ಲಿ ಎಷ್ಟು ಶಿಖರಗಳು?",
  "q5":"ಒಂದು ಸಂಯುಕ್ತದ M⁺ m/z = {M} ನಲ್ಲಿ, ದೊಡ್ಡ ಶಿಖರ m/z = {f} ನಲ್ಲಿ. ಎಷ್ಟು ದ್ರವ್ಯರಾಶಿ ಕಳೆದುಹೋಯಿತು, ಅದು ಯಾವ ಗುಂಪು ಆಗಿರಬಹುದು?",
  "q6":"ಒಂದು ವರ್ಣರೇಖನದಲ್ಲಿ ದ್ರಾವಕ ಮುಂಚೂಣಿ ಆಧಾರ ರೇಖೆಯಿಂದ {df} cm, ಒಂದು ಚುಕ್ಕೆ {ds} cm ದೂರದಲ್ಲಿದೆ. Rf ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.n1":"n ನೆರೆಯ H → n + 1 ರೇಖೆಗಳು","s.sym":"ಭಿನ್ನ ಕಾರ್ಬನ್ ಪರಿಸರಗಳನ್ನು ಎಣಿಸಿ (ಸಮಮಿತಿ)","s.lost":"M − ತುಣುಕು = ಕಳೆದ ದ್ರವ್ಯರಾಶಿ",
  "a.acid":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ (O–H + C=O)","a.alc":"ಆಲ್ಕೋಹಾಲ್ (O–H, C–O)","a.carb":"ಆಲ್ಡಿಹೈಡ್ ಅಥವಾ ಕೀಟೋನ್ (C=O)",
  "c.T":"ಪ್ರಸರಣ %","c.wn":"ತರಂಗ ಸಂಖ್ಯೆ / cm⁻¹","c.fp":"ಬೆರಳಚ್ಚು","c.ppm":"δ / ppm","c.tms":"ಟಿಎಂಎಸ್","c.mz":"m/z","c.ab":"ಸಮೃದ್ಧಿ %","c.base":"ಆಧಾರ ರೇಖೆ","c.front":"ದ್ರಾವಕ ಮುಂಚೂಣಿ","c.gc":"ಅನಿಲ ವರ್ಣರೇಖನ","c.min":"ಸಮಯ / ನಿಮಿಷ",
  "c.sir":"ಬಂಧಗಳು ತಮ್ಮ ತರಂಗ ಸಂಖ್ಯೆಯಲ್ಲಿ ಅವಗೆಂಪು ಹೀರುತ್ತವೆ","c.sc13":"ಪ್ರತಿ ಕಾರ್ಬನ್ ಪರಿಸರಕ್ಕೆ ಒಂದು ¹³C ಶಿಖರ","c.sh1":"ಸ್ಥಾನಾಂತರ, ವಿಸ್ತೀರ್ಣ, n + 1 ವಿಭಜನೆ ಹೈಡ್ರೋಜನ್ ತಿಳಿಸುತ್ತವೆ","c.sms":"M⁺ ಅಣುರಾಶಿ; ತುಣುಕುಗಳು ಭಾಗಗಳು","c.schr":"Rf = ಚುಕ್ಕೆ ದೂರ ÷ ದ್ರಾವಕ ದೂರ"
 }
};
Object.values(I18N).forEach(t=>Object.keys(t).forEach(k=>{ t[k]=F(t[k]).replace(/ppm/g,PPM); }));
TB.topic({
id:ID, subj:'chem', ord:55.5, short:"¹H: δ · ∫ · n + 1",
hint:[],
route:[{re:'infrared spectr|ir spectr|wavenumber|fingerprint region|nmr|chemical shift|n ?\\+ ?1 rule|splitting pattern|integration ratio|molecular ion|base peak|fragment(ation)? (pattern|ion)|retention time|rf value|thin[- ]layer chromatograph|gas chromatograph|espectro (ir|infrarrojo)|rmn|desplazamiento qu[ií]mico|ion molecular|pico base|tiempo de retenci|valor de rf|capa fina|cromatograf[ií]a de gases', s:16},{kw:'osx', s:16}],
formula:'R<sub>f</sub> = d₁ ÷ d₂ · n H → n + 1 · M⁺ → M<sub>r</sub>',
params:{ md:{l:'p.md',choice:MODES}, cmp:{l:'p.cmp',choice:CN}, k:{l:'p.k',u:'cm⁻¹',min:500,max:4000,step:10}, ds:{l:'p.ds',u:'cm',min:0.1,max:12,step:0.1}, df:{l:'p.df',u:'cm',min:1,max:12,step:0.1} },
examples:[
  {id:'breath',set:{md:MODES[0],cmp:CN[0],k:2950,ds:4,df:8}},
  {id:'nail',set:{md:MODES[1],cmp:CN[2],k:1715,ds:4,df:8}},
  {id:'fruity',set:{md:MODES[2],cmp:CN[4],k:1740,ds:4,df:8}},
  {id:'forensic',set:{md:MODES[3],cmp:CN[3],k:1730,ds:4,df:8}},
  {id:'leaf',set:{md:MODES[4],cmp:CN[0],k:1700,ds:7.6,df:8}},
  {id:'sport',set:{md:MODES[4],cmp:CN[5],k:1700,ds:2.4,df:8}}
],
calc,
vals(p,r,ex){ const C=r.C, v=[[tx('p.md'),tx('mode.'+r.md)],[tx('p.cmp'),tx('cmp.'+C.k)+' '+F(C.f)]];
  if(r.md==='ir') v.push([tx('p.k'),fmt(r.k)+' cm⁻¹'],[tx('v.bond'),r.hit.length?r.hit.map(B=>B[2]+' ('+tx('b.'+B[3])+')').join(', '):tx('v.none')]),r.fp&&v.push([tx('v.fp'),'✓']);
  else if(r.md==='c13') v.push([tx('v.npk'),String(C.c13.length)],[tx('v.shifts'),C.c13.map(a=>a[0]).join(', ')+' '+PPM]);
  else if(r.md==='h1') v.push([tx('v.npk'),String(C.h1.length)],[tx('v.shifts'),C.h1.map(a=>a[0]).join(', ')+' '+PPM],[tx('v.ratio'),C.h1.map(a=>a[1]).join(' : ')]);
  else if(r.md==='ms') v.push([tx('v.Mp'),'m/z = '+C.M],[tx('v.base'),'m/z = '+r.base[0]+' ('+F(C.fr[r.base[0]]||'')+')']);
  else v.push([tx('v.Rf'),fmt(r.Rf,2)],[tx('v.tR'),fmt(r.tR,2)+' '+MIN]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const C=r.C, cn=tx('cmp.'+C.k), out=[], md=r.md, home={breath:'ir',nail:'c13',fruity:'h1',forensic:'ms',leaf:'chr',sport:'chr'}[ex.id], S=(k,v)=>tx('sw.'+k,Object.assign({nmr:'NMR',tlc:'TLC',pj:PPM,pr:'ppm'},v||{})), CN=cn.charAt(0).toUpperCase()+cn.slice(1);
  const st=home?S('st.'+ex.id):'';
  out.push((md===home?st+' ':'')+(md==='chr'&&ex.id==='leaf'?S('show0',{m:tx('mode.'+md)}):S('show',{m:tx('mode.'+md),cn,f:F(C.f)})));
  if(md==='ir'){ out.push(S('ir.idea'));
    out.push(r.hit.length?S('ir.hit',{k:fmt(r.k),b:r.hit.map(B=>B[2]).join(' '+S('and')+' ')}):S('ir.no',{k:fmt(r.k),cn}));
    out.push(S('ir.dips',{cu:CN,l:C.ir.map(([b])=>{ const B=BANDS.find(x=>x[3]===b); return B[2]+' ('+B[0]+'–'+B[1]+')'; }).join(', ')})+(r.fp?' '+S('ir.fp'):'')+(ex.id==='breath'?' '+S('ir.breath'):''));
    out.push(S('ir.try')); }
  else if(md==='c13'){ const nc={eth:2,acid:2,ket:3,ald:3,est:4,amn:2}[C.k], n=C.c13.length;
    out.push(S('c.idea'));
    out.push(S(nc>n?'c.some':'c.all',{cu:CN,nc,n}));
    out.push(S('c.pos',{l:C.c13.map(a=>a[0]).join(', ')}));
    out.push(S('c.try')); }
  else if(md==='h1'){
    out.push(S('h.idea'));
    out.push(S(C.h1.length>1?'h.pk':'h.pk1',{cu:CN,n:C.h1.length,l:C.h1.map(a=>S(a[2]?'h.it':'h.it0',{a:a[0],h:a[1],nb:a[2],ln:a[2]+1})).join('; ')}));
    out.push(S('h.size',{l:C.h1.map(a=>a[1]).join(' : ')}));
    out.push(S('h.try')); }
  else if(md==='ms'){ const f=C.fr[r.base[0]]||'';
    out.push(S('m.idea'));
    out.push(S('m.last',{M:C.M,cn}));
    out.push(S('m.top',{b:r.base[0],f:F(f),M:C.M,d:C.M-r.base[0]}));
    out.push(S('m.try')); }
  else { out.push(S('t.idea'));
    if(p.ds>p.df) out.push(S('t.over',{ds:fmt(p.ds),df:fmt(r.df)}));
    else out.push(S('t.rf',{ds:fmt(r.ds),df:fmt(r.df),rf:fmt(r.Rf,2)})+' '+S(r.Rf>0.7?'t.hi':r.Rf<0.3?'t.lo':'t.mid'));
    if(ex.id!=='leaf') out.push(S('t.gc',{cn,t:fmt(r.tR,2)}));
    out.push(S('t.try')); }
  return out; },
talk(p,r,ex){ const C=r.C, cn=tx('cmp.'+C.k);
  const o={k:fmt(r.k),b:r.hit.length?r.hit.map(B=>B[2]+' ('+tx('b.'+B[3])+')').join(', '):tx('v.none'),c:cn,n:0,list:'',ratio:'',M:C.M,f:F(C.fr[r.base[0]]||''),ds:fmt(r.ds),df:fmt(r.df),rf:fmt(r.Rf,2),tr:fmt(r.tR,2)};
  if(r.md==='ir') o.list=C.ir.map(([b])=>{ const B=BANDS.find(x=>x[3]===b); return B[2]+' '+B[0]+'–'+B[1]; }).join(', ');
  if(r.md==='c13'){ o.n=C.c13.length; o.list=C.c13.map(a=>a[0]).join(', '); }
  if(r.md==='h1'){ o.n=C.h1.length; o.list=C.h1.map(a=>a[0]+' ('+a[1]+'H, '+tx('spl.'+SPL[Math.min(a[2],4)])+')').join(', '); o.ratio=C.h1.map(a=>a[1]).join(' : '); }
  o.b=r.md==='ms'?r.base[0]:o.b;
  const m=r.md; return [tx(m+'1',o),tx(m+'2'),tx('ask.'+m),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, C=r.C, done=t>=999, u=done?1:clamp((t%5)/3,0,1), ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15); label(c,tx('cmp.'+C.k)+'  '+F(C.f),788,74,ink,13);
  const axes=(gx,gy,gw,gh)=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke(); };
  if(m==='ir'){
    const gx=60, gy=380, gw=530, gh=300, X=k=>gx+gw*(4000-k)/3500, Y=T=>gy-gh*T/100;
    c.fillStyle='rgba(255,213,79,0.10)'; c.fillRect(X(1500),gy-gh,X(500)-X(1500),gh); label(c,tx('c.fp'),(X(1500)+X(500))/2,gy-gh+14,THEME.muted,11);
    axes(gx,gy,gw,gh); [4000,3000,2000,1500,1000,500].forEach(k=>label(c,String(k),X(k),gy+16,THEME.muted,11)); label(c,tx('c.wn'),gx+gw/2,gy+40,ink,12); label(c,tx('c.T'),gx+40,gy-gh-14,ink,12);
    const T=k=>{ let a=0; C.ir.forEach(([b,d])=>{ const B=BANDS.find(x=>x[3]===b), mid=(B[0]+B[1])/2, w=(B[1]-B[0])/(b==='oh'||b==='oha'?1.6:3.2); a+=d*Math.exp(-Math.pow((k-mid)/w,2)); }); a+=0.12*Math.abs(Math.sin(k/37))*(k<1500?1:0.2); return clamp(100-a*100,2,100); };
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); const kEnd=4000-3500*u; for(let k=4000;k>=Math.max(500,kEnd);k-=5){ if(k===4000) c.moveTo(X(k),Y(T(k))); else c.lineTo(X(k),Y(T(k))); } c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(r.k),gy); c.lineTo(X(r.k),gy-gh); c.stroke(); c.setLineDash([]);
    label(c,fmt(r.k)+' cm⁻¹',clamp(X(r.k),100,560),gy-gh-14,THEME.force,12);
    C.ir.forEach(([b],i)=>{ const B=BANDS.find(x=>x[3]===b), mid=(B[0]+B[1])/2; label(c,B[2],X(mid),Y(T(mid))+22,THEME.vel,12); });
    BANDS.forEach((B,i)=>{ const on=C.ir.some(([b])=>b===B[3]); label(c,B[2]+'  '+B[0]+'–'+B[1],788,112+i*40,on?THEME.good:THEME.muted,12); });
  } else if(m==='c13'||m==='h1'){
    const gx=50, gy=380, gw=540, gh=250, max=m==='c13'?220:12, X=d=>gx+gw*(max-d)/max;
    axes(gx,gy,gw,gh); (m==='c13'?[200,150,100,50,0]:[12,10,8,6,4,2,0]).forEach(d=>label(c,String(d),X(d),gy+16,THEME.muted,11)); label(c,tx('c.ppm'),gx+gw/2,gy+40,ink,12);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),gy); c.lineTo(X(0),gy-30); c.stroke(); label(c,tx('c.tms'),X(0)-6,gy-44,THEME.muted,11);
    if(m==='c13') C.c13.forEach(([d,lab],i)=>{ const h=(gh-40)*(done?1:clamp(u*1.5-i*0.15,0,1)); c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(X(d),gy); c.lineTo(X(d),gy-h); c.stroke(); label(c,d+' · '+F(lab),clamp(X(d),110,560),gy-gh+i*26,THEME.gold,12); });
    else { const Hmax=Math.max(...C.h1.map(a=>a[1]));
      C.h1.forEach(([d,nH,nb],i)=>{ const lines=Math.min(nb,4)+1, coef=[1,4,6,4,1].slice(0,lines), binom=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]][lines-1], bm=Math.max(...binom), hh=(gh-60)*nH/Hmax*(done?1:clamp(u*1.5-i*0.15,0,1));
        binom.forEach((b,j)=>{ const x=X(d)+(j-(lines-1)/2)*7; c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-hh*b/bm); c.stroke(); });
        label(c,d+' · '+nH+'H',clamp(X(d),110,560),gy-gh+i*26,THEME.gold,12); });
      C.h1.forEach(([d,nH,nb],i)=>label(c,d+' '+PPM+' · '+nH+'H · '+tx('spl.'+SPL[Math.min(nb,4)]),788,120+i*44,ink,12));
      label(c,tx('v.ratio')+' '+C.h1.map(a=>a[1]).join(' : '),788,330,THEME.good,12); }
    if(m==='c13') C.c13.forEach(([d,lab],i)=>label(c,d+' '+PPM+' · '+F(lab),788,120+i*44,ink,13));
  } else if(m==='ms'){
    const gx=60, gy=380, gw=520, gh=290, mx=Math.ceil((C.M+12)/10)*10, X=z=>gx+gw*z/mx, Y=a=>gy-gh*a/100;
    axes(gx,gy,gw,gh); for(let z=0;z<=mx;z+=10) label(c,String(z),X(z),gy+16,THEME.muted,11); label(c,tx('c.mz'),gx+gw/2,gy+40,ink,12); label(c,tx('c.ab'),gx+40,gy-gh-14,ink,12);
    C.ms.forEach(([z,a],i)=>{ const h=done?1:clamp(u*1.6-i*0.12,0,1), base=z===r.base[0], mi=z===C.M; c.fillStyle=base?THEME.force:mi?THEME.good:THEME.gold; c.fillRect(X(z)-4,Y(a*h),8,gy-Y(a*h));
      label(c,String(z),X(z),Y(a*h)-14,base?THEME.force:mi?THEME.good:ink,12); });
    label(c,'M⁺ = '+C.M,X(C.M),Math.max(Y(C.ms.find(a=>a[0]===C.M)[1])-44,gy-gh),THEME.good,12);
    Object.keys(C.fr).sort((a,b)=>b-a).forEach((z,i)=>label(c,z+' → '+F(C.fr[z]),788,120+i*40,+z===r.base[0]?THEME.force:ink,12));
    label(c,'M⁺ = '+C.M+' → Mr = '+C.M,788,330,THEME.good,13);
  } else {
    // TLC plate: solvent rises, spots travel Rf of the way; gas chromatogram on the right
    const px=130, py=60, pw=200, ph=340, base=py+ph-40, top=py+30, full=(base-top), sc=full/12;
    c.fillStyle='#f5f5f5'; c.fillRect(px,py,pw,ph); c.fillStyle='rgba(79,195,247,0.35)'; c.fillRect(px-20,py+ph-24,pw+40,24);
    const fr=done?1:clamp(u,0,1), frontY=base-r.df*sc*fr; c.fillStyle='rgba(79,195,247,0.18)'; c.fillRect(px,frontY,pw,base-frontY+16);
    c.strokeStyle='#757575'; c.lineWidth=1.5; c.beginPath(); c.moveTo(px,base); c.lineTo(px+pw,base); c.stroke(); label(c,tx('c.base'),px+pw+60,base,ink,11);
    c.strokeStyle=THEME.vel; c.setLineDash([5,4]); c.beginPath(); c.moveTo(px,frontY); c.lineTo(px+pw,frontY); c.stroke(); c.setLineDash([]); label(c,tx('c.front'),px+pw+60,frontY,THEME.vel,11);
    const spots=ex.id==='leaf'?[['#ffb300',0.95],['#2e7d32',0.55],['#9ccc65',0.42],['#8d6e63',0.2]]:[['#ab47bc',r.Rf]];
    if(ex.id==='leaf') spots[0][1]=r.Rf;
    spots.forEach(([col,rf],i)=>{ const y=base-rf*r.df*sc*fr; c.fillStyle=col; c.beginPath(); c.ellipse(px+pw/2+(ex.id==='leaf'?0:0),y,14,9,0,0,7); c.fill(); });
    label(c,'Rf = '+fmt(r.ds)+' ÷ '+fmt(r.df)+' = '+fmt(r.Rf,2),470,120,THEME.gold,14);
    // GC trace
    const gx=660, gy=380, gw=260, gh=220, X=tm=>gx+gw*tm/8, Y=a=>gy-gh*a; axes(gx,gy,gw,gh); label(c,tx('c.gc'),788,110,ink,12); label(c,tx('c.min'),788,gy+30,THEME.muted,11);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); for(let tm=0;tm<=8;tm+=0.02){ let a=0; CMP.forEach((cc,j)=>{ const tr=1+cc.bp/20; a+=(cc===C?0.9:0.35)*Math.exp(-Math.pow((tm-tr)/0.08,2)); }); const y=Y(clamp(a,0,1)); if(tm===0) c.moveTo(X(tm),y); else c.lineTo(X(tm),y); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.tR),Y(0.9),6,0,7); c.fill(); label(c,'t_R = '+fmt(r.tR,2),clamp(X(r.tR),700,890),Y(0.9)-18,THEME.force,12);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, C=r.C, cn=tx('cmp.'+C.k)+' ('+F(C.f)+')', cur={from:true};
  if(m==='ir'){ cur.q=tx('q1ir',{c:cn,k:fmt(r.k)}); cur.steps=[BANDS.filter(B=>r.k>=B[0]&&r.k<=B[1]).map(B=>B[2]+' '+B[0]+'–'+B[1]).join(' · ')||'—',C.ir.map(([b])=>BANDS.find(x=>x[3]===b)[2]).join(', ')]; cur.ans=r.hit.length?r.hit.map(B=>B[2]+' ('+tx('b.'+B[3])+')').join(', '):tx('v.none'); }
  else if(m==='c13'){ cur.q=tx('q1c13',{c:cn}); cur.steps=[tx('s.sym'),C.c13.map(a=>F(a[1])+' ≈ '+a[0]+' '+PPM).join(' · ')]; cur.ans=C.c13.length+' · '+C.c13.map(a=>a[0]).join(', ')+' '+PPM; }
  else if(m==='h1'){ cur.q=tx('q1h1',{c:cn}); cur.steps=[tx('s.n1'),...C.h1.map(a=>a[0]+' '+PPM+': '+a[1]+'H, n = '+a[2]+' → '+tx('spl.'+SPL[Math.min(a[2],4)]))]; cur.ans=C.h1.length+' · '+C.h1.map(a=>a[1]).join(' : '); }
  else if(m==='ms'){ cur.q=tx('q1ms',{c:cn,list:C.ms.map(a=>a[0]).join(', ')}); cur.steps=['M⁺ = '+C.M+' → Mr = '+C.M,r.base[0]+' = '+F(C.fr[r.base[0]]||'')]; cur.ans='Mr = '+C.M+'; '+F(C.fr[r.base[0]]||''); }
  else { cur.q=tx('q1chr',{ds:fmt(r.ds),df:fmt(r.df)}); cur.steps=['Rf = '+fmt(r.ds)+' ÷ '+fmt(r.df),'= '+fmt(r.Rf,2)]; cur.ans='Rf = '+fmt(r.Rf,2); }
  const k2=pick(['acid','alc','carb']);
  const q2={q:tx('q2.'+k2),steps:[k2==='acid'?'O–H 2500–3000 + C=O 1680–1750':k2==='alc'?'O–H 3230–3550 + C–O 1000–1300':'C=O 1680–1750',tx('a.'+k2)],ans:tx('a.'+k2)};
  const n3=pick([0,1,2,3,4]);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s.n1'),n3+' + 1 = '+(n3+1)],ans:tx('spl.'+SPL[n3])};
  const [k4,a4]=pick([['p2ol',2],['p1ol',3],['but',2],['bz',1]]);
  const q4={q:tx('q4.'+k4),steps:[tx('s.sym'),String(a4)],ans:String(a4)};
  const [M5,f5,g5]=pick([[58,43,'CH₃'],[46,31,'CH₃'],[88,59,'C₂H₅'],[74,45,'C₂H₅'],[60,45,'CH₃']]);
  const q5={q:tx('q5',{M:M5,f:f5}),steps:[tx('s.lost'),M5+' − '+f5+' = '+(M5-f5)],ans:(M5-f5)+' → '+F(g5)};
  const [df6,ds6]=pick([[8,2],[10,6.5],[9,3.6],[12,9],[7.5,5]]);
  const q6={q:tx('q6',{df:df6,ds:ds6}),steps:['Rf = '+ds6+' ÷ '+df6,'= '+fmt(ds6/df6,2)],ans:'Rf = '+fmt(ds6/df6,2)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['chr','ms','c13','h1','ir'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const ci=CMP.findIndex(cc=>has(q,KW['c'+cc.k])); if(ci>=0) setP('cmp',CN[ci],tx('p.cmp')+' = '+tx('cmp.'+CMP[ci].k));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm; if((mm=/(\d{3,4})\s*(cm⁻¹|cm-1|\/cm)/.exec(q))){ setP('k',+mm[1]); used(mm); }
  const cms=[]; const re=/(\d+(?:\.\d+)?)\s*cm(?!⁻|-1)/g; while((mm=re.exec(q))){ cms.push(+mm[1]); used(mm); }
  if(cms.length>=2){ setP('ds',Math.min(cms[0],cms[1])); setP('df',Math.max(cms[0],cms[1])); } },
tests:[
  ["en","breathalyser: infrared spectrum of ethanol at 2950 cm⁻¹, which bond absorbs?","breath",{"md":"ν̃ (cm⁻¹)","k":2950}],
  ["en","nail polish remover: carbon-13 nmr of propanone, how many peaks?","nail",{"md":"¹³C δ"}],
  ["en","fruity ester: proton nmr splitting pattern of ethyl ethanoate, n + 1 rule","fruity",{"md":"¹H δ · n + 1"}],
  ["en","forensic lab: molecular ion and base peak in the mass spectrum of propanal","forensic",{"md":"m/z"}],
  ["en","thin-layer chromatography of leaf pigments: spot 7.6 cm, solvent front 8 cm, rf value","leaf",{"md":"R_f · t_R","ds":7.6,"df":8}],
  ["en","drug testing in sport: gas chromatography retention time","sport",{"md":"R_f · t_R"}],
  ["es","alcoholímetro: espectro infrarrojo del etanol a 2950 cm⁻¹","breath",{"k":2950}],
  ["es","quitaesmalte: rmn de carbono 13 de la propanona","nail",{"md":"¹³C δ"}],
  ["hi","श्वास विश्लेषक: एथेनॉल का अवरक्त स्पेक्ट्रम","breath",{"md":"ν̃ (cm⁻¹)"}],
  ["hi","एथिल एथेनोएट का प्रोटॉन एनएमआर विभाजन, n + 1 नियम","fruity",{"md":"¹H δ · n + 1"}],
  ["te","ఫోరెన్సిక్ ప్రయోగశాల: ప్రొపనాల్ ద్రవ్యరాశి వర్ణపటం, ఆధార శిఖరం","forensic",{"md":"m/z"}],
  ["te","పలుచని పొర వర్ణలేఖనం: ఆకు వర్ణద్రవ్యాలు Rf విలువ","leaf",{"md":"R_f · t_R"}],
  ["ta","நகப்பூச்சு நீக்கி: புரொப்பனோன் கார்பன்-13 என்எம்ஆர்","nail",{"md":"¹³C δ"}],
  ["ta","விளையாட்டில் ஊக்கமருந்து சோதனை: வாயு வண்ணப்பிரிகை தக்கவைப்பு நேரம்","sport",{"md":"R_f · t_R"}],
  ["kn","ಉಸಿರು ವಿಶ್ಲೇಷಕ: ಎಥನಾಲ್ ಅವಗೆಂಪು ರೋಹಿತ","breath",{"md":"ν̃ (cm⁻¹)"}],
  ["kn","ಈಥೈಲ್ ಎಥನೋಯೇಟ್ ಪ್ರೋಟಾನ್ ಎನ್‌ಎಂಆರ್ ವಿಭಜನೆ","fruity",{"md":"¹H δ · n + 1"}]
],
i18n:I18N,
kw:{
  en:{law:["infrared spectrum","ir spectrum","wavenumber","fingerprint region","nmr","chemical shift","n + 1 rule","splitting pattern","integration ratio","molecular ion","base peak","fragment","retention time","rf value","thin-layer chromatography","gas chromatography","structure determination"],
    ex:{breath:["breathalyser","breathalyzer","breath test"],nail:["nail polish","nail-polish","remover"],fruity:["fruity ester","fruity","ethyl ethanoate"],forensic:["forensic","unknown compound"],leaf:["leaf pigment","thin-layer","tlc"],sport:["drug testing","anti-doping","doping test"]},
    osx:["infrared spectrum","ir spectrum","nmr","chemical shift","splitting pattern","n + 1 rule","molecular ion","base peak","retention time","rf value","thin-layer chromatography","gas chromatography","fingerprint region","wavenumber"],
    mir:["infrared","ir spectrum","wavenumber","cm⁻¹","bond absorbs"],mc13:["carbon-13","13c","¹³c","carbon 13"],mh1:["proton nmr","1h nmr","¹h","splitting","n + 1"],mms:["mass spectrum","molecular ion","base peak","fragment"],mchr:["chromatograph","rf value","retention","tlc"],
    ceth:["ethanol"],cacid:["ethanoic acid","acetic acid"],cket:["propanone","acetone"],cald:["propanal"],cest:["ethyl ethanoate","ethyl acetate"],camn:["ethylamine"]},
  es:{law:["espectro infrarrojo","número de onda","huella dactilar","rmn","desplazamiento químico","regla n + 1","desdoblamiento","ion molecular","pico base","tiempo de retención","valor de rf","capa fina","cromatografía de gases"],
    ex:{breath:["alcoholímetro","aliento"],nail:["quitaesmalte"],fruity:["afrutado","éster afrutado","etanoato de etilo"],forensic:["forense","desconocido"],leaf:["pigmentos de hoja","capa fina"],sport:["antidopaje","control de dopaje"]},
    osx:["espectro infrarrojo","rmn","desplazamiento químico","ion molecular","pico base","tiempo de retención","valor de rf","capa fina","cromatografía de gases"],
    mir:["infrarrojo","número de onda"],mc13:["carbono 13","¹³c"],mh1:["rmn de protón","¹h","desdoblamiento"],mms:["espectro de masas","ion molecular","pico base"],mchr:["cromatograf","valor de rf","retención"],
    ceth:["etanol"],cacid:["ácido etanoico","ácido acético"],cket:["propanona","acetona"],cald:["propanal"],cest:["etanoato de etilo","acetato de etilo"],camn:["etilamina"]},
  hi:{law:["अवरक्त स्पेक्ट्रम","तरंग संख्या","अंगुलिछाप क्षेत्र","एनएमआर","रासायनिक विस्थापन","विभाजन","आण्विक आयन","आधार शिखर","धारण समय","पतली परत वर्णलेखन","गैस वर्णलेखन"],
    ex:{breath:["श्वास विश्लेषक"],nail:["नेल-पॉलिश","रिमूवर"],fruity:["एस्टर","एथिल एथेनोएट"],forensic:["न्यायिक"],leaf:["पत्ती के वर्णक","पतली परत"],sport:["मादक पदार्थ जाँच","डोपिंग"]},
    osx:["अवरक्त स्पेक्ट्रम","एनएमआर","रासायनिक विस्थापन","आण्विक आयन","आधार शिखर","धारण समय","पतली परत वर्णलेखन","गैस वर्णलेखन"],
    mir:["अवरक्त"],mc13:["कार्बन-13","¹³c"],mh1:["प्रोटॉन एनएमआर","विभाजन"],mms:["द्रव्यमान स्पेक्ट्रम","आण्विक आयन","आधार शिखर"],mchr:["वर्णलेखन","धारण समय"],
    ceth:["एथेनॉल"],cacid:["एथेनोइक अम्ल"],cket:["प्रोपेनोन"],cald:["प्रोपेनैल"],cest:["एथिल एथेनोएट"],camn:["एथिलऐमीन"]},
  te:{law:["పరారుణ వర్ణపట","తరంగ సంఖ్య","వేలిముద్ర ప్రాంతం","ఎన్‌ఎంఆర్","రసాయన విస్థాపన","చీలిక","అణు అయాన్","ఆధార శిఖర","నిలుపుదల కాలం","పలుచని పొర వర్ణలేఖన","వాయు వర్ణలేఖన"],
    ex:{breath:["శ్వాస విశ్లేషక"],nail:["నెయిల్ పాలిష్","రిమూవర్"],fruity:["ఎస్టర్","ఇథైల్ ఇథనోయేట్"],forensic:["ఫోరెన్సిక్"],leaf:["ఆకు వర్ణద్రవ్య","పలుచని పొర"],sport:["మాదక పరీక్ష","డోపింగ్"]},
    osx:["పరారుణ వర్ణపట","ఎన్‌ఎంఆర్","రసాయన విస్థాపన","అణు అయాన్","ఆధార శిఖర","నిలుపుదల కాలం","పలుచని పొర వర్ణలేఖన","వాయు వర్ణలేఖన","ద్రవ్యరాశి వర్ణపటం"],
    mir:["పరారుణ"],mc13:["కార్బన్-13","¹³c"],mh1:["ప్రోటాన్ ఎన్‌ఎంఆర్","చీలిక"],mms:["ద్రవ్యరాశి వర్ణపటం","అణు అయాన్","ఆధార శిఖర"],mchr:["వర్ణలేఖన","నిలుపుదల"],
    ceth:["ఇథనాల్"],cacid:["ఇథనోయిక్ ఆమ్ల"],cket:["ప్రొపనోన్"],cald:["ప్రొపనాల్"],cest:["ఇథైల్ ఇథనోయేట్"],camn:["ఇథైల్ ఎమీన్"]},
  ta:{law:["அகச்சிவப்பு நிறமாலை","அலை எண்","கைரேகைப் பகுதி","என்எம்ஆர்","வேதிப் பெயர்ச்சி","பிளவு","மூலக்கூறு அயனி","அடிப்படை உச்சம்","தக்கவைப்பு நேரம்","மெல்லடுக்கு வண்ணப்பிரிகை","வாயு வண்ணப்பிரிகை"],
    ex:{breath:["மூச்சுப் பகுப்பான்"],nail:["நகப்பூச்சு நீக்கி"],fruity:["எஸ்டர்","எத்தில் எத்தனோயேட்"],forensic:["தடயவியல்"],leaf:["இலை நிறமி","மெல்லடுக்கு"],sport:["ஊக்கமருந்து சோதனை"]},
    osx:["அகச்சிவப்பு நிறமாலை","என்எம்ஆர்","வேதிப் பெயர்ச்சி","மூலக்கூறு அயனி","அடிப்படை உச்சம்","தக்கவைப்பு நேரம்","மெல்லடுக்கு வண்ணப்பிரிகை","வாயு வண்ணப்பிரிகை","நிறை நிறமாலை"],
    mir:["அகச்சிவப்பு"],mc13:["கார்பன்-13","¹³c"],mh1:["புரோட்டான் என்எம்ஆர்","பிளவு"],mms:["நிறை நிறமாலை","மூலக்கூறு அயனி","அடிப்படை உச்சம்"],mchr:["வண்ணப்பிரிகை","தக்கவைப்பு"],
    ceth:["எத்தனால்"],cacid:["எத்தனாயிக் அமில"],cket:["புரொப்பனோன்"],cald:["புரொப்பனால்"],cest:["எத்தில் எத்தனோயேட்"],camn:["எத்தில் அமீன்"]},
  kn:{law:["ಅವಗೆಂಪು ರೋಹಿತ","ತರಂಗ ಸಂಖ್ಯೆ","ಬೆರಳಚ್ಚು ಪ್ರದೇಶ","ಎನ್‌ಎಂಆರ್","ರಾಸಾಯನಿಕ ಸ್ಥಾನಾಂತರ","ಎನ್‌ಎಂಆರ್ ವಿಭಜನೆ","ಅಣು ಅಯಾನ್","ಆಧಾರ ಶಿಖರ","ಧಾರಣ ಸಮಯ","ತೆಳು ಪದರ ವರ್ಣರೇಖನ","ಅನಿಲ ವರ್ಣರೇಖನ"],
    ex:{breath:["ಉಸಿರು ವಿಶ್ಲೇಷಕ"],nail:["ಉಗುರು ಬಣ್ಣ"],fruity:["ಎಸ್ಟರ್","ಈಥೈಲ್ ಎಥನೋಯೇಟ್"],forensic:["ವಿಧಿವಿಜ್ಞಾನ"],leaf:["ಎಲೆ ವರ್ಣದ್ರವ್ಯ","ತೆಳು ಪದರ"],sport:["ಉದ್ದೀಪನ ಮದ್ದು"]},
    osx:["ಅವಗೆಂಪು ರೋಹಿತ","ಎನ್‌ಎಂಆರ್","ರಾಸಾಯನಿಕ ಸ್ಥಾನಾಂತರ","ಅಣು ಅಯಾನ್","ಆಧಾರ ಶಿಖರ","ಧಾರಣ ಸಮಯ","ತೆಳು ಪದರ ವರ್ಣರೇಖನ","ಅನಿಲ ವರ್ಣರೇಖನ"],
    mir:["ಅವಗೆಂಪು"],mc13:["ಕಾರ್ಬನ್-13","¹³c"],mh1:["ಪ್ರೋಟಾನ್ ಎನ್‌ಎಂಆರ್","ವಿಭಜನೆ"],mms:["ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ಅಣು ಅಯಾನ್","ಆಧಾರ ಶಿಖರ"],mchr:["ವರ್ಣರೇಖನ","ಧಾರಣ"],
    ceth:["ಎಥನಾಲ್"],cacid:["ಎಥನೋಯಿಕ್ ಆಮ್ಲ"],cket:["ಪ್ರೊಪನೋನ್"],cald:["ಪ್ರೊಪನಾಲ್"],cest:["ಈಥೈಲ್ ಎಥನೋಯೇಟ್"],camn:["ಈಥೈಲ್ ಅಮೀನ್"]}
}
});
})(window.TB);
