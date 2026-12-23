// Cell Communication: Signals, Receptors, Transduction Cascades & Feedback — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='signalling', tx=TB.tr(ID);
const MODES=['🤝','📍','📡'], MK=['contact','local','long'], FAULT=['✓','✗','⚠'], FK=['ok','blocked','stuck'];
const KD=10, NR=1000;   // receptor Kd (nM) and receptors per cell
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), fi=Math.max(0,FAULT.indexOf(p.f)), L=clamp(+p.L||0,0,1000), s=clamp(Math.round(+p.s||1),1,5), a=clamp(Math.round(+p.a||10),2,100);
  let fr=L/(KD+L); if(FK[fi]==='blocked') fr=0; if(FK[fi]==='stuck') fr=1;
  const bound=Math.round(fr*NR), out=bound*Math.pow(a,s);
  return {m,mode:MK[m],fi,fault:FK[fi],L,s,a,fr,bound,out,gain:Math.pow(a,s)}; }
const big=x=>x>=1e6?fmt(x/1e6,1)+' × 10⁶':fmt(x,0);
TB.topic({
id:ID, subj:'bio', ord:71, short:"signal → receptor → cascade → response",
hint:[],
route:[{re:'cell signal+ing|cell communication|signal transduction|second messenger|transduction|paracrine|autocrine|juxtacrine|apoptosis|se[nñ]alizaci[oó]n celular|segundo mensajero', s:10},{kw:'sgx', s:10}],
formula:'signal + receptor → relay proteins → second messenger (×amplification each step) → response',
params:{ m:{l:'p.m',choice:MODES}, f:{l:'p.f',choice:FAULT}, L:{l:'p.L',u:'nM',min:0,max:1000,step:0.1}, s:{l:'p.s',u:'',min:1,max:5,step:1}, a:{l:'p.a',u:'×',min:2,max:100,step:1} },
examples:[
  {id:'adrenaline',set:{m:'📡',f:'✓',L:10,s:3,a:10}},
  {id:'insulin',set:{m:'📡',f:'✓',L:2,s:2,a:20}},
  {id:'synapse',set:{m:'📍',f:'✓',L:100,s:1,a:10}},
  {id:'tcell',set:{m:'🤝',f:'✓',L:50,s:2,a:10}},
  {id:'cancer',set:{m:'📍',f:'⚠',L:0,s:3,a:10}}
],
calc,
vals(p,r,ex){ return [[tx('p.m'),tx('mode.'+r.mode)],[tx('p.f'),tx('f.'+r.fault)],[tx('p.L'),fmt(r.L)+' nM'],[tx('v.bound'),r.bound+' / '+NR],[tx('v.gain'),'× '+big(r.gain)],[tx('v.out'),big(r.out)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], L=fmt(r.L), S=(k,v)=>tx('sw.'+k,v), how=S({contact:'hContact',local:'hLocal',long:'hLong'}[r.mode]);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=['adrenaline','insulin','synapse','tcell','cancer'].includes(ex.id)?S('st_'+ex.id):'';
  out.push(st+' '+S(r.L===0?'none':'travel',{how,L}));
  out.push(S('idea'));
  out.push(S(r.fault==='blocked'?'blocked':r.fault==='stuck'?'stuck':r.bound===0?'zero':'frac',{L,pc:fmt(r.fr*100,0),b:fmt(r.bound)}));
  const chain=r.s===1?`${r.a}`:Array(r.s).fill(r.a).join(' × ')+' = '+big(r.gain);
  out.push(r.bound===0?S('noResp'):S(r.s>1?'relayN':'relay1',{s:r.s,a:r.a,chain})+' '+S('made',{b:fmt(r.bound),g:big(r.gain),eq:r.out>=1e6&&Math.abs(r.out/1e5-Math.round(r.out/1e5))>1e-9?'≈':'=',o:big(r.out)}));
  out.push(S(r.fault==='stuck'?'endStuck':r.fault==='blocked'?'endBlocked':ex.id==='insulin'?'endInsulin':'endOff'));
  out.push(S(r.fault==='ok'?'tryOk':'tryFix'));
  return out; },
talk(p,r,ex){ return [tx('t1',{L:fmt(r.L),b:r.bound,pc:fmt(r.fr*100,0)}),tx('t2',{s:r.s,a:r.a,g:big(r.gain),o:big(r.out)}),tx('ty.'+r.mode),tx('fa.'+r.fault),tx('t5'),tx('x.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const loop=t>=999?0.99:(t%4)/4;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  // target cell, receptor in the membrane
  c.fillStyle='rgba(255,183,77,0.14)'; rr(c,40,150,552,272,30); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=6; c.beginPath(); c.moveTo(40,150); c.lineTo(592,150); c.stroke();
  const rx=316, col=r.fault==='blocked'?THEME.muted:r.fault==='stuck'?THEME.force:THEME.good; c.fillStyle=col; rr(c,rx-22,108,44,74,10); c.fill(); c.fillStyle=THEME.panel; c.fillRect(rx-8,100,16,22);
  label(c,tx('c.rec'),rx+90,124,col,13);
  // signal molecules (number follows L)
  const nL=Math.round(clamp(Math.log10(1+r.L)/3,0,1)*18); for(let i=0;i<nL;i++){ const x=60+((i*61+t*30)%520), y=40+((i*29+t*12)%60); c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  if(r.fr>0){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(rx,104,8,0,7); c.fill(); }
  label(c,tx('c.sig'),110,34,THEME.gold,13);
  // cascade: each level has a × more active molecules
  for(let k=0;k<r.s;k++){ const y=210+k*40, n=Math.min(Math.round(Math.pow(r.a,k+1)),24), on=r.fr>0&&loop>(k+1)/(r.s+1);
    for(let j=0;j<n;j++){ c.fillStyle=on?THEME.vel:THEME.grid; c.beginPath(); c.arc(rx-(n-1)*11+j*22,y,7,0,7); c.fill(); }
    label(c,'× '+r.a,560,y,THEME.muted,12); }
  label(c,tx('c.resp')+': '+big(r.out),rx,404,r.fr>0?THEME.good:THEME.muted,15);
  // right: how far the signal travels
  label(c,tx('mode.'+r.mode),788,36,THEME.gold,15);
  const cellR=(x,y,cc)=>{ c.fillStyle=cc; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); };
  if(r.mode==='contact'){ cellR(748,200,'#7986cb'); cellR(806,200,'#ffb74d'); label(c,'🤝',777,150,THEME.ink,16); }
  else if(r.mode==='local'){ cellR(700,200,'#7986cb'); cellR(860,200,'#ffb74d'); for(let i=0;i<8;i++){ const q=(loop+i/8)%1; c.fillStyle=THEME.gold; c.beginPath(); c.arc(730+q*100,200+Math.sin(i*2)*20,4,0,7); c.fill(); } }
  else { cellR(690,110,'#7986cb'); cellR(880,320,'#ffb74d'); c.strokeStyle='#e53935'; c.lineWidth=14; c.beginPath(); c.moveTo(700,150); c.bezierCurveTo(760,330,800,120,860,290); c.stroke(); const q=loop; c.fillStyle=THEME.gold; c.beginPath(); c.arc(700+q*160,150+q*140,6,0,7); c.fill(); label(c,tx('c.blood'),788,380,THEME.ink,13); }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(r.bound+' × '+r.a+(r.s>1?sup(r.s):'')+' = '+big(r.out)+' · '+tx('f.'+r.fault),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(r.L),s:r.s,a:r.a}),steps:['f = L ÷ (K + L) = '+fmt(r.L)+' ÷ ('+KD+' + '+fmt(r.L)+') = '+fmt(r.L/(KD+r.L),3)+(r.fault!=='ok'?' → '+tx('f.'+r.fault):''),tx('s1b',{b:r.bound}),r.bound+' × '+r.a+sup(r.s)+' = '+big(r.out)],ans:big(r.out)};
  const a2=pick([10,20,100]), s2=pick([2,3,4]), g2=Math.pow(a2,s2);
  const q2={q:tx('q2',{a:a2,s:s2}),steps:[Array(s2).fill(a2).join(' × '),a2+sup(s2)+' = '+big(g2)],ans:'× '+big(g2)};
  const k3=pick(['contact','local','long']);
  const q3={q:tx('q3.'+k3),steps:[tx('s3a'),tx('ty.'+k3)],ans:tx('mode.'+k3)};
  const L4=pick([5,10,30,90]);
  const q4={q:tx('q4',{L:L4}),steps:['f = L ÷ (K + L)','f = '+L4+' ÷ (10 + '+L4+') = '+fmt(L4/(10+L4),3)],ans:fmt(100*L4/(10+L4),0)+' %'};
  const k5=pick(['neg','pos']);
  const q5={q:tx('q5.'+k5),steps:[tx('s5a'),tx('fa.ok')],ans:tx('a5.'+k5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=['contact','local','long'].findIndex(k=>has(q,KW['m'+k])); if(md>=0) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  if(has(q,KW.fstuck)) setP('f','⚠',tx('p.f')+' = '+tx('f.stuck')); else if(has(q,KW.fblock)) setP('f','✗',tx('p.f')+' = '+tx('f.blocked'));
  nums.forEach(n=>{ const rest=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(!n.kind&&/^nm\b/.test(rest)){ n.kind='used'; setP('L',n.v); }
    else if(!n.kind&&has(rest.slice(0,14),KW.steps)){ n.kind='used'; setP('s',n.v); } }); },
tests:[
  ["en","adrenaline signal transduction: receptor, cAMP second messenger, 3 steps","adrenaline",{"m":"📡","s":3}],
  ["en","insulin signal transduction: it binds its receptor on a muscle cell, 2 nM","insulin",{"m":"📡","L":2}],
  ["en","cell communication by local signalling: neurotransmitter at a synapse","synapse",{"m":"📍"}],
  ["en","T cell touches an antigen-presenting cell: direct contact signalling","tcell",{"m":"🤝"}],
  ["en","cancer: receptor stuck on, signal pathway always active","cancer",{"f":"⚠"}],
  ["es","adrenalina: transducción de señales y segundo mensajero","adrenaline",{"m":"📡"}],
  ["es","receptor mutado siempre activo en el cáncer","cancer",{"f":"⚠"}],
  ["hi","एड्रिनलिन संकेत पारक्रमण: ग्राही और द्वितीय संदेशवाहक","adrenaline",{"m":"📡"}],
  ["hi","इंसुलिन संकेत पारक्रमण: पेशी कोशिका का ग्राही","insulin",{"m":"📡"}],
  ["te","అడ్రినలిన్ సంకేత ప్రసారం: గ్రాహకం, రెండో సందేశవాహకం","adrenaline",{"m":"📡"}],
  ["te","సినాప్స్ వద్ద నాడీ ప్రసారకం: స్థానిక సంకేతం","synapse",{"m":"📍"}],
  ["ta","அட்ரினலின் சமிக்ஞைக் கடத்தல்: ஏற்பி, இரண்டாம் தூதுவர்","adrenaline",{"m":"📡"}],
  ["ta","டி செல் நேரடித் தொடர்பு சமிக்ஞை","tcell",{"m":"🤝"}],
  ["kn","ಅಡ್ರಿನಲಿನ್ ಸಂಕೇತ ವರ್ಗಾವಣೆ: ಗ್ರಾಹಕ, ಎರಡನೇ ಸಂದೇಶವಾಹಕ","adrenaline",{"m":"📡"}],
  ["kn","ಕ್ಯಾನ್ಸರ್: ಗ್ರಾಹಕ ಸದಾ ಸಕ್ರಿಯ","cancer",{"f":"⚠"}]
],
i18n:{
 en:{
   "sw.hContact":"by direct touch between cells","sw.hLocal":"a short way to nearby cells","sw.hLong":"through the blood (as a hormone)","sw.st_adrenaline":"Before a race, adrenaline reaches liver cells.","sw.st_insulin":"After a meal, insulin from the pancreas reaches muscle cells.","sw.st_synapse":"At a synapse (the tiny gap between two nerve cells), a messenger is released.","sw.st_tcell":"A T cell (an immune cell) touches another cell to check it.","sw.st_cancer":"Inside a cancer cell, a growth signal path is faulty.","sw.none":"Here signals travel {how}, but right now there is none (0 nM).","sw.travel":"Here the signal travels {how}, at {L} nM (nanomolar: a tiny amount).","sw.idea":"Cells talk with <b>signals</b>. A signal fits a <b>receptor</b> (a lock on the cell) like a key. Relay proteins inside pass the message on and make it bigger at every step, then the cell responds.","sw.blocked":"The receptor is <b>blocked</b>: no receptors switch on (0 of 1000), however much signal arrives.","sw.stuck":"The receptor is <b>stuck on</b>: all 1000 receptors act switched on, even with no signal.","sw.zero":"With {L} nM, almost no signal is there: <b>0</b> of the 1000 receptors switch on.","sw.frac":"At {L} nM, about {pc} % of the 1000 receptors catch a signal: <b>{b}</b> switch on.","sw.noResp":"With nothing switched on, the relay has nothing to pass on: <b>no response</b>.","sw.relayN":"Each of the {s} relay steps multiplies by {a}: {chain}.","sw.relay1":"The single relay step multiplies by {a}.","sw.made":"So {b} × {g} {eq} <b>{o}</b> molecules are made.","sw.endStuck":"A receptor stuck on keeps saying \"divide\": faults like this are found in many cancers. Doctors study and treat these.","sw.endBlocked":"Many medicines work by blocking receptors like this; doctors decide when to use them.","sw.endInsulin":"This is general biology; for health questions, see a doctor.","sw.endOff":"Then the signal is switched off, so the cell can listen again.","sw.tryOk":"Try it: set the receptor to ✗ (blocked) and watch the \"response\" number at the bottom drop to 0.","sw.tryFix":"Try it: set the receptor to ✓ and drag the signal slider to watch the \"response\" number follow it.",
  "short":"signal → receptor → cascade → response",
  "name":"Cell Communication & Signal Transduction",
  "fsub":"a signal binds a receptor; relay proteins pass it on and multiply it; a response follows; feedback switches it off",
  "idea":"Cells talk by direct contact, by local signals that diffuse to neighbours, and by long-distance hormones carried in the blood. A signal molecule (ligand) binds a specific receptor; inside, a chain of relay proteins and second messengers such as cAMP passes the message on, multiplying it at each step, until the cell responds. Negative feedback switches the pathway off; a faulty receptor that is always on can drive uncontrolled division, and damaged cells can trigger their own death (apoptosis).",
  "p.m":"how far the signal travels","p.f":"receptor","p.L":"signal concentration","p.s":"cascade steps","p.a":"amplification per step",
  "mode.contact":"direct contact","mode.local":"local signalling","mode.long":"long-distance (hormone)",
  "f.ok":"works normally","f.blocked":"blocked (no response)","f.stuck":"stuck on (always active)",
  "ex.adrenaline":"🏃 Adrenaline before a race (sport)","ex.insulin":"🍽️ Insulin after a meal","ex.synapse":"🧠 Nerve signal at a synapse","ex.tcell":"🛡️ T cell meets an infected cell (hospital)","ex.cancer":"⚠️ A receptor stuck on (cancer biology)",
  "v.bound":"receptors with signal","v.gain":"amplification","v.out":"molecules made",
  "t1":"At {L} nM of signal, about {pc} % of receptors are bound: {b} of 1000.",
  "t2":"Each of {s} relay steps multiplies the message {a} times, so the gain is {g}: about {o} molecules carry the response.",
  "ty.contact":"Direct contact: molecules on one cell's surface touch receptors on the next, as when immune cells check each other.",
  "ty.local":"Local signalling: the signal diffuses a short way to nearby cells, as neurotransmitters cross a synapse or growth factors reach neighbours.",
  "ty.long":"Long-distance signalling: hormones travel in the blood and act only on cells that have the right receptor.",
  "fa.ok":"Negative feedback: the response removes the cause (adrenaline raises blood glucose, then its release falls), so the signal stops.",
  "fa.blocked":"A blocked receptor gives no response however much signal arrives: many medicines work this way (receptor blockers).",
  "fa.stuck":"A receptor stuck on sends the 'divide' message with no signal at all; mutations like this are found in many cancers.",
  "t5":"Ask: why can one adrenaline molecule outside a liver cell release millions of glucose molecules inside? (Amplification at each step.)",
  "x.adrenaline":"Adrenaline binds receptors on liver and muscle cells; cAMP inside switches on enzymes that release glucose for running.",
  "x.insulin":"Insulin from the pancreas tells muscle and liver cells to take up glucose. This is general biology; for health questions, see a doctor.",
  "x.synapse":"Neurotransmitters cross a gap of about 20 nm to the next neuron in less than a millisecond.",
  "x.tcell":"A T cell must touch an infected cell's surface markers before it acts: contact signalling keeps it from attacking healthy cells.",
  "x.cancer":"Cells that are badly damaged normally trigger apoptosis (programmed cell death); cancer cells often switch this off. General education only.",
  "c.rec":"receptor","c.sig":"signal molecules","c.resp":"response","c.blood":"blood vessel",
  "q1":"On the board: signal at {L} nM (receptor K = 10 nM, 1000 receptors), {s} relay steps, each × {a}. How many molecules carry the response?",
  "s1b":"bound receptors ≈ {b}",
  "q2":"A cascade has {s} steps, each activating {a} molecules for every one it receives. What is the total amplification?",
  "q3.contact":"An immune cell recognises a marker on another cell's surface by touching it. Which type of signalling is this?",
  "q3.local":"A nerve cell releases a chemical that crosses a tiny gap to the next cell. Which type of signalling is this?",
  "q3.long":"The pancreas releases insulin into the blood, and it acts on cells all over the body. Which type of signalling is this?",
  "s3a":"How far does the signal travel, and how?",
  "q4":"A receptor has K = 10 nM. What fraction of receptors is bound at {L} nM of signal? (f = L ÷ (K + L))",
  "q5.neg":"After a meal, insulin lowers blood glucose, and then less insulin is released. What kind of feedback is this?",
  "q5.pos":"During birth, contractions cause oxytocin release, which causes stronger contractions. What kind of feedback is this?",
  "s5a":"Does the response reduce or increase the original stimulus?",
  "a5.neg":"negative feedback (it keeps conditions steady)","a5.pos":"positive feedback (it builds up until an end point)"
 },
 es:{
   "sw.hContact":"por contacto directo entre células","sw.hLocal":"un trecho corto hasta células cercanas","sw.hLong":"por la sangre (como hormona)","sw.st_adrenaline":"Antes de una carrera, la adrenalina llega a las células del hígado.","sw.st_insulin":"Después de comer, la insulina del páncreas llega a las células musculares.","sw.st_synapse":"En una sinapsis (el pequeño hueco entre dos neuronas), se libera un mensajero.","sw.st_tcell":"Un linfocito T (una célula del sistema inmunitario) toca otra célula para revisarla.","sw.st_cancer":"Dentro de una célula cancerosa, una vía de señales de crecimiento está averiada.","sw.none":"Aquí las señales viajan {how}, pero ahora mismo no hay ninguna (0 nM).","sw.travel":"Aquí la señal viaja {how}, a {L} nM (nanomolar: una cantidad diminuta).","sw.idea":"Las células se hablan con <b>señales</b>. Una señal encaja en un <b>receptor</b> (una cerradura en la célula) como una llave. Proteínas de relevo dentro pasan el mensaje y lo agrandan en cada paso, y luego la célula responde.","sw.blocked":"El receptor está <b>bloqueado</b>: ningún receptor se activa (0 de 1000), por mucha señal que llegue.","sw.stuck":"El receptor está <b>atascado en encendido</b>: los 1000 receptores actúan como activados, incluso sin señal.","sw.zero":"Con {L} nM casi no hay señal: se activan <b>0</b> de los 1000 receptores.","sw.frac":"A {L} nM, cerca del {pc} % de los 1000 receptores atrapa una señal: se activan <b>{b}</b>.","sw.noResp":"Sin nada activado, el relevo no tiene nada que pasar: <b>no hay respuesta</b>.","sw.relayN":"Cada uno de los {s} pasos de relevo multiplica por {a}: {chain}.","sw.relay1":"El único paso de relevo multiplica por {a}.","sw.made":"Así que se fabrican {b} × {g} {eq} <b>{o}</b> moléculas.","sw.endStuck":"Un receptor atascado en encendido sigue diciendo \"divídete\": fallos así aparecen en muchos cánceres. Los médicos los estudian y los tratan.","sw.endBlocked":"Muchos medicamentos funcionan bloqueando receptores así; los médicos deciden cuándo usarlos.","sw.endInsulin":"Esto es biología general; para preguntas de salud, consulta a un médico.","sw.endOff":"Luego la señal se apaga, para que la célula pueda escuchar de nuevo.","sw.tryOk":"Pruébalo: pon el receptor en ✗ (bloqueado) y mira cómo el número \"respuesta\" de abajo baja a 0.","sw.tryFix":"Pruébalo: pon el receptor en ✓ y arrastra el control de la señal para ver cómo el número \"respuesta\" lo sigue.",
  "short":"señal → receptor → cascada → respuesta",
  "name":"Comunicación celular y transducción de señales",
  "fsub":"una señal se une a un receptor; proteínas de relevo la transmiten y la multiplican; sigue una respuesta; la retroalimentación la apaga",
  "idea":"Las células se comunican por contacto directo, por señales locales que difunden a sus vecinas y por hormonas que viajan lejos en la sangre. Una molécula señal (ligando) se une a un receptor específico; dentro, una cadena de proteínas de relevo y segundos mensajeros como el AMPc transmite el mensaje y lo multiplica en cada paso, hasta que la célula responde. La retroalimentación negativa apaga la vía; un receptor defectuoso siempre activo puede causar división descontrolada, y las células dañadas pueden activar su propia muerte (apoptosis).",
  "p.m":"alcance de la señal","p.f":"receptor","p.L":"concentración de la señal","p.s":"pasos de la cascada","p.a":"amplificación por paso",
  "mode.contact":"contacto directo","mode.local":"señalización local","mode.long":"a distancia (hormona)",
  "f.ok":"funciona normalmente","f.blocked":"bloqueado (sin respuesta)","f.stuck":"siempre activo",
  "ex.adrenaline":"🏃 Adrenalina antes de una carrera (deporte)","ex.insulin":"🍽️ Insulina después de comer","ex.synapse":"🧠 Señal nerviosa en una sinapsis","ex.tcell":"🛡️ Un linfocito T encuentra una célula infectada (hospital)","ex.cancer":"⚠️ Un receptor siempre activo (biología del cáncer)",
  "v.bound":"receptores con señal","v.gain":"amplificación","v.out":"moléculas producidas",
  "t1":"Con {L} nM de señal, cerca del {pc} % de los receptores están ocupados: {b} de 1000.",
  "t2":"Cada uno de los {s} pasos de relevo multiplica el mensaje {a} veces, así que la ganancia es {g}: unas {o} moléculas llevan la respuesta.",
  "ty.contact":"Contacto directo: moléculas de la superficie de una célula tocan receptores de la vecina, como cuando las células inmunitarias se revisan.",
  "ty.local":"Señalización local: la señal difunde poco a células cercanas, como los neurotransmisores en una sinapsis o los factores de crecimiento.",
  "ty.long":"Señalización a distancia: las hormonas viajan por la sangre y solo actúan en células con el receptor adecuado.",
  "fa.ok":"Retroalimentación negativa: la respuesta elimina la causa (la adrenalina sube la glucosa y luego se libera menos), así que la señal se detiene.",
  "fa.blocked":"Un receptor bloqueado no responde por mucha señal que llegue: muchos medicamentos actúan así (bloqueadores de receptores).",
  "fa.stuck":"Un receptor siempre activo envía la orden de dividirse sin señal; mutaciones así aparecen en muchos cánceres.",
  "t5":"Pregunta: ¿cómo puede una molécula de adrenalina fuera de una célula del hígado liberar millones de moléculas de glucosa dentro? (Amplificación en cada paso.)",
  "x.adrenaline":"La adrenalina se une a receptores de células del hígado y del músculo; el AMPc activa enzimas que liberan glucosa para correr.",
  "x.insulin":"La insulina del páncreas indica a músculo e hígado que capten glucosa. Es biología general; para dudas de salud, consulta a un médico.",
  "x.synapse":"Los neurotransmisores cruzan un espacio de unos 20 nm hasta la neurona siguiente en menos de un milisegundo.",
  "x.tcell":"Un linfocito T debe tocar los marcadores de una célula infectada antes de actuar: el contacto evita que ataque células sanas.",
  "x.cancer":"Las células muy dañadas suelen activar la apoptosis (muerte celular programada); las cancerosas a menudo la desactivan. Solo educación general.",
  "c.rec":"receptor","c.sig":"moléculas señal","c.resp":"respuesta","c.blood":"vaso sanguíneo",
  "q1":"En la pizarra: señal a {L} nM (K del receptor = 10 nM, 1000 receptores), {s} pasos de relevo, cada uno × {a}. ¿Cuántas moléculas llevan la respuesta?",
  "s1b":"receptores ocupados ≈ {b}",
  "q2":"Una cascada tiene {s} pasos y cada uno activa {a} moléculas por cada una que recibe. ¿Cuál es la amplificación total?",
  "q3.contact":"Una célula inmunitaria reconoce un marcador en la superficie de otra célula al tocarla. ¿Qué tipo de señalización es?",
  "q3.local":"Una neurona libera una sustancia que cruza un espacio diminuto hasta la célula siguiente. ¿Qué tipo de señalización es?",
  "q3.long":"El páncreas libera insulina a la sangre y actúa en células de todo el cuerpo. ¿Qué tipo de señalización es?",
  "s3a":"¿Qué distancia recorre la señal y cómo?",
  "q4":"Un receptor tiene K = 10 nM. ¿Qué fracción de receptores está ocupada con {L} nM de señal? (f = L ÷ (K + L))",
  "q5.neg":"Tras comer, la insulina baja la glucosa en sangre y luego se libera menos insulina. ¿Qué tipo de retroalimentación es?",
  "q5.pos":"En el parto, las contracciones liberan oxitocina, que causa contracciones más fuertes. ¿Qué tipo de retroalimentación es?",
  "s5a":"¿La respuesta reduce o aumenta el estímulo original?",
  "a5.neg":"retroalimentación negativa (mantiene las condiciones estables)","a5.pos":"retroalimentación positiva (crece hasta un punto final)"
 },
 hi:{
   "sw.hContact":"कोशिकाओं के सीधे स्पर्श से","sw.hLocal":"थोड़ी दूरी पर पास की कोशिकाओं तक","sw.hLong":"रक्त के ज़रिए (हॉर्मोन के रूप में)","sw.st_adrenaline":"दौड़ से पहले एड्रेनालिन यकृत की कोशिकाओं तक पहुँचता है।","sw.st_insulin":"भोजन के बाद अग्न्याशय से इंसुलिन मांसपेशी कोशिकाओं तक पहुँचता है।","sw.st_synapse":"सिनैप्स (दो तंत्रिका कोशिकाओं के बीच की नन्ही खाली जगह) पर एक संदेशवाहक छोड़ा जाता है।","sw.st_tcell":"एक T कोशिका (प्रतिरक्षा कोशिका) दूसरी कोशिका को जाँचने के लिए छूती है।","sw.st_cancer":"कैंसर कोशिका के अंदर वृद्धि-संकेत का एक रास्ता खराब है।","sw.none":"यहाँ संकेत {how} जाते हैं, पर अभी कोई नहीं है (0 nM)।","sw.travel":"यहाँ संकेत {how} जाता है, {L} nM (नैनोमोलर: बहुत थोड़ी मात्रा) पर।","sw.idea":"कोशिकाएँ <b>संकेतों</b> से बात करती हैं। संकेत <b>ग्राही</b> (कोशिका पर लगा ताला) में चाबी की तरह फ़िट होता है। अंदर के रिले प्रोटीन संदेश आगे बढ़ाते हैं और हर कदम पर उसे बड़ा करते हैं, फिर कोशिका प्रतिक्रिया करती है।","sw.blocked":"ग्राही <b>अवरुद्ध</b> है: कोई ग्राही चालू नहीं होता (1000 में से 0), चाहे कितना भी संकेत आए।","sw.stuck":"ग्राही <b>चालू पर अटका</b> है: सभी 1000 ग्राही चालू जैसे काम करते हैं, बिना संकेत के भी।","sw.zero":"{L} nM पर लगभग कोई संकेत नहीं है: 1000 में से <b>0</b> ग्राही चालू होते हैं।","sw.frac":"{L} nM पर 1000 ग्राहियों में से लगभग {pc} % संकेत पकड़ते हैं: <b>{b}</b> चालू होते हैं।","sw.noResp":"कुछ भी चालू न होने से रिले के पास आगे देने को कुछ नहीं: <b>कोई अनुक्रिया नहीं</b>।","sw.relayN":"{s} रिले कदमों में से हर एक {a} से गुणा करता है: {chain}।","sw.relay1":"अकेला रिले कदम {a} से गुणा करता है।","sw.made":"तो {b} × {g} {eq} <b>{o}</b> अणु बनते हैं।","sw.endStuck":"चालू पर अटका ग्राही \"विभाजित हो\" कहता रहता है: ऐसी खराबियाँ कई कैंसरों में मिलती हैं। डॉक्टर इनका अध्ययन और इलाज करते हैं।","sw.endBlocked":"कई दवाइयाँ ऐसे ग्राहियों को रोककर काम करती हैं; उन्हें कब लेना है, यह डॉक्टर तय करते हैं।","sw.endInsulin":"यह सामान्य जीवविज्ञान है; स्वास्थ्य के सवालों के लिए डॉक्टर से मिलो।","sw.endOff":"फिर संकेत बंद कर दिया जाता है, ताकि कोशिका दोबारा सुन सके।","sw.tryOk":"करके देखो: ग्राही को ✗ (अवरुद्ध) पर रखो और नीचे \"अनुक्रिया\" संख्या को 0 होता देखो।","sw.tryFix":"करके देखो: ग्राही को ✓ पर रखो और संकेत स्लाइडर खींचकर \"अनुक्रिया\" संख्या को उसके साथ चलता देखो।",
  "short":"संकेत → ग्राही → शृंखला → अनुक्रिया",
  "name":"कोशिका संचार और संकेत पारक्रमण",
  "fsub":"संकेत ग्राही से जुड़ता है; रिले प्रोटीन उसे आगे बढ़ाते और गुणा करते हैं; फिर अनुक्रिया होती है; पुनर्भरण उसे बंद करता है",
  "idea":"कोशिकाएँ सीधे संपर्क से, पड़ोसी कोशिकाओं तक फैलने वाले स्थानीय संकेतों से, और रक्त में दूर तक जाने वाले हार्मोन से बात करती हैं। संकेत अणु (लिगैंड) एक विशिष्ट ग्राही से जुड़ता है; भीतर रिले प्रोटीनों और चक्रीय एडेनोसिन मोनोफॉस्फेट जैसे द्वितीय संदेशवाहकों की शृंखला संदेश आगे बढ़ाती है और हर चरण पर उसे गुणा करती है, जब तक कोशिका अनुक्रिया न करे। ऋणात्मक पुनर्भरण मार्ग बंद करता है; हमेशा चालू रहने वाला दोषपूर्ण ग्राही अनियंत्रित विभाजन करा सकता है, और क्षतिग्रस्त कोशिकाएँ अपनी मृत्यु (एपोप्टोसिस) शुरू कर सकती हैं।",
  "p.m":"संकेत कितनी दूर जाता है","p.f":"ग्राही","p.L":"संकेत की सांद्रता","p.s":"शृंखला के चरण","p.a":"हर चरण पर प्रवर्धन",
  "mode.contact":"सीधा संपर्क","mode.local":"स्थानीय संकेतन","mode.long":"दूरस्थ (हार्मोन)",
  "f.ok":"सामान्य रूप से काम करता है","f.blocked":"अवरुद्ध (कोई अनुक्रिया नहीं)","f.stuck":"हमेशा चालू",
  "ex.adrenaline":"🏃 दौड़ से पहले एड्रिनलिन (खेल)","ex.insulin":"🍽️ भोजन के बाद इंसुलिन","ex.synapse":"🧠 सिनैप्स पर तंत्रिका संकेत","ex.tcell":"🛡️ टी कोशिका संक्रमित कोशिका से मिलती है (अस्पताल)","ex.cancer":"⚠️ हमेशा चालू ग्राही (कैंसर जीवविज्ञान)",
  "v.bound":"संकेत से जुड़े ग्राही","v.gain":"प्रवर्धन","v.out":"बने अणु",
  "t1":"{L} nM संकेत पर लगभग {pc} % ग्राही जुड़े हैं: 1000 में से {b}।",
  "t2":"{s} रिले चरणों में से हर एक संदेश को {a} गुना करता है, इसलिए कुल लाभ {g} है: लगभग {o} अणु अनुक्रिया ले जाते हैं।",
  "ty.contact":"सीधा संपर्क: एक कोशिका की सतह के अणु अगली कोशिका के ग्राहियों को छूते हैं, जैसे प्रतिरक्षा कोशिकाएँ एक-दूसरे को जाँचती हैं।",
  "ty.local":"स्थानीय संकेतन: संकेत थोड़ी दूर पास की कोशिकाओं तक फैलता है, जैसे सिनैप्स पार करते तंत्रिका संचारी।",
  "ty.long":"दूरस्थ संकेतन: हार्मोन रक्त में चलते हैं और केवल सही ग्राही वाली कोशिकाओं पर असर करते हैं।",
  "fa.ok":"ऋणात्मक पुनर्भरण: अनुक्रिया कारण को हटा देती है (एड्रिनलिन रक्त ग्लूकोज़ बढ़ाता है, फिर उसका स्राव घटता है), इसलिए संकेत रुक जाता है।",
  "fa.blocked":"अवरुद्ध ग्राही कितना भी संकेत आए, अनुक्रिया नहीं देता: कई दवाएँ इसी तरह काम करती हैं (ग्राही अवरोधक)।",
  "fa.stuck":"हमेशा चालू ग्राही बिना संकेत के भी 'विभाजित हो' का संदेश भेजता है; ऐसे उत्परिवर्तन कई कैंसरों में मिलते हैं।",
  "t5":"पूछिए: यकृत कोशिका के बाहर एक एड्रिनलिन अणु भीतर लाखों ग्लूकोज़ अणु कैसे मुक्त कर सकता है? (हर चरण पर प्रवर्धन।)",
  "x.adrenaline":"एड्रिनलिन यकृत और पेशी कोशिकाओं के ग्राहियों से जुड़ता है; भीतर का द्वितीय संदेशवाहक एंज़ाइम चालू करता है जो दौड़ने के लिए ग्लूकोज़ छोड़ते हैं।",
  "x.insulin":"अग्न्याशय का इंसुलिन पेशी और यकृत कोशिकाओं को ग्लूकोज़ लेने को कहता है। यह सामान्य जीवविज्ञान है; स्वास्थ्य प्रश्नों के लिए डॉक्टर से मिलें।",
  "x.synapse":"तंत्रिका संचारी लगभग 20 nm का अंतराल एक मिलीसेकंड से कम में पार करके अगले न्यूरॉन तक पहुँचते हैं।",
  "x.tcell":"टी कोशिका कार्य करने से पहले संक्रमित कोशिका के सतही चिह्न छूती है: संपर्क संकेतन उसे स्वस्थ कोशिकाओं पर हमला करने से रोकता है।",
  "x.cancer":"बहुत क्षतिग्रस्त कोशिकाएँ सामान्यतः एपोप्टोसिस (क्रमादेशित कोशिका मृत्यु) शुरू करती हैं; कैंसर कोशिकाएँ अक्सर इसे बंद कर देती हैं। केवल सामान्य शिक्षा।",
  "c.rec":"ग्राही","c.sig":"संकेत अणु","c.resp":"अनुक्रिया","c.blood":"रक्त वाहिका",
  "q1":"बोर्ड पर: संकेत {L} nM (ग्राही K = 10 nM, 1000 ग्राही), {s} रिले चरण, हर एक × {a}। कितने अणु अनुक्रिया ले जाते हैं?",
  "s1b":"जुड़े ग्राही ≈ {b}",
  "q2":"एक शृंखला में {s} चरण हैं, हर चरण मिले हर अणु के बदले {a} अणु सक्रिय करता है। कुल प्रवर्धन कितना है?",
  "q3.contact":"एक प्रतिरक्षा कोशिका दूसरी कोशिका की सतह के चिह्न को छूकर पहचानती है। यह किस प्रकार का संकेतन है?",
  "q3.local":"एक तंत्रिका कोशिका ऐसा रसायन छोड़ती है जो छोटा अंतराल पार कर अगली कोशिका तक जाता है। यह किस प्रकार का संकेतन है?",
  "q3.long":"अग्न्याशय रक्त में इंसुलिन छोड़ता है, जो पूरे शरीर की कोशिकाओं पर असर करता है। यह किस प्रकार का संकेतन है?",
  "s3a":"संकेत कितनी दूर और कैसे जाता है?",
  "q4":"एक ग्राही का K = 10 nM है। {L} nM संकेत पर कितना भाग ग्राही जुड़ा होगा? (f = L ÷ (K + L))",
  "q5.neg":"भोजन के बाद इंसुलिन रक्त ग्लूकोज़ घटाता है, फिर कम इंसुलिन निकलता है। यह किस प्रकार का पुनर्भरण है?",
  "q5.pos":"प्रसव में संकुचन ऑक्सीटोसिन छुड़वाते हैं, जो और तेज़ संकुचन कराता है। यह किस प्रकार का पुनर्भरण है?",
  "s5a":"क्या अनुक्रिया मूल उद्दीपन को घटाती है या बढ़ाती है?",
  "a5.neg":"ऋणात्मक पुनर्भरण (स्थिति स्थिर रखता है)","a5.pos":"धनात्मक पुनर्भरण (अंतिम बिंदु तक बढ़ता है)"
 },
 te:{
   "sw.hContact":"కణాల మధ్య నేరుగా తాకడం ద్వారా","sw.hLocal":"కొద్ది దూరం దగ్గరి కణాలకు","sw.hLong":"రక్తం ద్వారా (హార్మోన్‌గా)","sw.st_adrenaline":"పరుగు పందెం ముందు అడ్రినలిన్ కాలేయ కణాలను చేరుతుంది.","sw.st_insulin":"భోజనం తర్వాత క్లోమం నుంచి ఇన్సులిన్ కండర కణాలను చేరుతుంది.","sw.st_synapse":"సినాప్స్ (రెండు నాడీ కణాల మధ్య చిన్న ఖాళీ) వద్ద ఒక సందేశవాహకం విడుదలవుతుంది.","sw.st_tcell":"ఒక T కణం (రోగనిరోధక కణం) మరో కణాన్ని పరీక్షించడానికి తాకుతుంది.","sw.st_cancer":"క్యాన్సర్ కణం లోపల ఒక పెరుగుదల సంకేత మార్గం లోపభూయిష్టంగా ఉంది.","sw.none":"ఇక్కడ సంకేతాలు {how} ప్రయాణిస్తాయి, కానీ ఇప్పుడు ఏదీ లేదు (0 nM).","sw.travel":"ఇక్కడ సంకేతం {how} ప్రయాణిస్తుంది, {L} nM (నానోమోలార్: చాలా చిన్న పరిమాణం) వద్ద.","sw.idea":"కణాలు <b>సంకేతాలతో</b> మాట్లాడుకుంటాయి. సంకేతం <b>గ్రాహకం</b> (కణంపై తాళం) లో తాళంచెవిలా సరిపోతుంది. లోపలి రిలే ప్రోటీన్లు సందేశాన్ని ముందుకు పంపి ప్రతి మెట్టులో పెద్దది చేస్తాయి, తర్వాత కణం ప్రతిస్పందిస్తుంది.","sw.blocked":"గ్రాహకం <b>అడ్డుకోబడింది</b>: ఏ గ్రాహకమూ ఆన్ కాదు (1000 లో 0), ఎంత సంకేతం వచ్చినా.","sw.stuck":"గ్రాహకం <b>ఆన్‌లోనే ఇరుక్కుంది</b>: మొత్తం 1000 గ్రాహకాలు సంకేతం లేకపోయినా ఆన్‌లో ఉన్నట్టే పనిచేస్తాయి.","sw.zero":"{L} nM వద్ద దాదాపు సంకేతం లేదు: 1000 గ్రాహకాల్లో <b>0</b> ఆన్ అవుతాయి.","sw.frac":"{L} nM వద్ద 1000 గ్రాహకాల్లో సుమారు {pc} % సంకేతాన్ని పట్టుకుంటాయి: <b>{b}</b> ఆన్ అవుతాయి.","sw.noResp":"ఏదీ ఆన్ కాకపోవడంతో రిలేకు అందించడానికి ఏమీ లేదు: <b>ప్రతిస్పందన లేదు</b>.","sw.relayN":"{s} రిలే మెట్లలో ప్రతిదీ {a} తో గుణిస్తుంది: {chain}.","sw.relay1":"ఒకే రిలే మెట్టు {a} తో గుణిస్తుంది.","sw.made":"కాబట్టి {b} × {g} {eq} <b>{o}</b> అణువులు తయారవుతాయి.","sw.endStuck":"ఆన్‌లో ఇరుక్కున్న గ్రాహకం \"విభజించు\" అని చెబుతూనే ఉంటుంది: ఇలాంటి లోపాలు చాలా క్యాన్సర్లలో కనిపిస్తాయి. వైద్యులు వీటిని అధ్యయనం చేసి చికిత్స చేస్తారు.","sw.endBlocked":"చాలా మందులు ఇలాంటి గ్రాహకాలను అడ్డుకోవడం ద్వారా పనిచేస్తాయి; వాటిని ఎప్పుడు వాడాలో వైద్యులు నిర్ణయిస్తారు.","sw.endInsulin":"ఇది సాధారణ జీవశాస్త్రం; ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించు.","sw.endOff":"తర్వాత సంకేతం ఆపివేయబడుతుంది, కాబట్టి కణం మళ్లీ వినగలదు.","sw.tryOk":"ప్రయత్నించు: గ్రాహకాన్ని ✗ (అడ్డుకోబడింది) కి పెట్టు, కింద \"ప్రతిస్పందన\" సంఖ్య 0 కి పడిపోవడం చూడు.","sw.tryFix":"ప్రయత్నించు: గ్రాహకాన్ని ✓ కి పెట్టి, సంకేత స్లైడర్‌ను లాగు, \"ప్రతిస్పందన\" సంఖ్య దాన్ని అనుసరించడం చూడు.",
  "short":"సంకేతం → గ్రాహకం → గొలుసు → ప్రతిస్పందన",
  "name":"కణ సమాచార ప్రసారం, సంకేత ప్రసార మార్గం",
  "fsub":"సంకేతం గ్రాహకానికి అతుకుతుంది; రిలే ప్రోటీన్లు దాన్ని ముందుకు పంపి గుణిస్తాయి; ప్రతిస్పందన వస్తుంది; పునర్భరణం దాన్ని ఆపుతుంది",
  "idea":"కణాలు నేరుగా తాకడం ద్వారా, పక్క కణాలకు వ్యాపించే స్థానిక సంకేతాల ద్వారా, రక్తంలో దూరం ప్రయాణించే హార్మోన్ల ద్వారా మాట్లాడుకుంటాయి. సంకేత అణువు ఒక నిర్దిష్ట గ్రాహకానికి అతుకుతుంది; లోపల రిలే ప్రోటీన్లు, రెండో సందేశవాహకాల గొలుసు సందేశాన్ని ముందుకు పంపి ప్రతి దశలో గుణిస్తుంది, చివరకు కణం ప్రతిస్పందిస్తుంది. రుణాత్మక పునర్భరణం మార్గాన్ని ఆపుతుంది; ఎప్పుడూ పనిచేసే లోపభూయిష్ట గ్రాహకం అదుపులేని విభజనకు దారితీయవచ్చు, దెబ్బతిన్న కణాలు తమ మరణాన్ని (అపోప్టోసిస్) ప్రారంభించగలవు.",
  "p.m":"సంకేతం ఎంత దూరం వెళ్తుంది","p.f":"గ్రాహకం","p.L":"సంకేత గాఢత","p.s":"గొలుసు దశలు","p.a":"ప్రతి దశ వర్ధనం",
  "mode.contact":"నేరు స్పర్శ","mode.local":"స్థానిక సంకేతం","mode.long":"దూర సంకేతం (హార్మోన్)",
  "f.ok":"సాధారణంగా పనిచేస్తుంది","f.blocked":"అడ్డుకోబడింది (ప్రతిస్పందన లేదు)","f.stuck":"ఎప్పుడూ పనిచేస్తుంది",
  "ex.adrenaline":"🏃 పరుగుకు ముందు అడ్రినలిన్ (క్రీడ)","ex.insulin":"🍽️ భోజనం తర్వాత ఇన్సులిన్","ex.synapse":"🧠 సినాప్స్ వద్ద నాడీ సంకేతం","ex.tcell":"🛡️ టి కణం సోకిన కణాన్ని కలుస్తుంది (ఆసుపత్రి)","ex.cancer":"⚠️ ఎప్పుడూ పనిచేసే గ్రాహకం (క్యాన్సర్ జీవశాస్త్రం)",
  "v.bound":"సంకేతంతో గ్రాహకాలు","v.gain":"వర్ధనం","v.out":"తయారైన అణువులు",
  "t1":"{L} nM సంకేతం వద్ద సుమారు {pc} % గ్రాహకాలు అతుక్కున్నాయి: 1000 లో {b}.",
  "t2":"{s} రిలే దశల్లో ప్రతిదీ సందేశాన్ని {a} రెట్లు గుణిస్తుంది, కాబట్టి లాభం {g}: సుమారు {o} అణువులు ప్రతిస్పందనను మోస్తాయి.",
  "ty.contact":"నేరు స్పర్శ: ఒక కణ ఉపరితలంపై అణువులు పక్క కణ గ్రాహకాలను తాకుతాయి, రోగనిరోధక కణాలు ఒకదాన్నొకటి తనిఖీ చేసినట్లు.",
  "ty.local":"స్థానిక సంకేతం: సంకేతం కొద్ది దూరం పక్క కణాలకు వ్యాపిస్తుంది, సినాప్స్‌ను దాటే నాడీ ప్రసారకాల్లా.",
  "ty.long":"దూర సంకేతం: హార్మోన్లు రక్తంలో ప్రయాణించి సరైన గ్రాహకం ఉన్న కణాలపైనే పనిచేస్తాయి.",
  "fa.ok":"రుణాత్మక పునర్భరణం: ప్రతిస్పందన కారణాన్ని తొలగిస్తుంది (అడ్రినలిన్ రక్త గ్లూకోజ్ పెంచుతుంది, తర్వాత దాని విడుదల తగ్గుతుంది), కాబట్టి సంకేతం ఆగుతుంది.",
  "fa.blocked":"అడ్డుకున్న గ్రాహకం ఎంత సంకేతం వచ్చినా స్పందించదు: చాలా మందులు ఇలా పనిచేస్తాయి (గ్రాహక నిరోధకాలు).",
  "fa.stuck":"ఎప్పుడూ పనిచేసే గ్రాహకం సంకేతం లేకుండానే 'విభజించు' సందేశం పంపుతుంది; ఇలాంటి ఉత్పరివర్తనలు చాలా క్యాన్సర్లలో కనిపిస్తాయి.",
  "t5":"అడగండి: కాలేయ కణం బయట ఒక అడ్రినలిన్ అణువు లోపల లక్షలాది గ్లూకోజ్ అణువులను ఎలా విడుదల చేయగలదు? (ప్రతి దశలో వర్ధనం.)",
  "x.adrenaline":"అడ్రినలిన్ కాలేయ, కండర కణాల గ్రాహకాలకు అతుకుతుంది; లోపలి రెండో సందేశవాహకం పరుగుకు గ్లూకోజ్ విడుదల చేసే ఎంజైమ్‌లను మేల్కొలుపుతుంది.",
  "x.insulin":"క్లోమం నుండి ఇన్సులిన్ కండర, కాలేయ కణాలకు గ్లూకోజ్ తీసుకోమని చెబుతుంది. ఇది సాధారణ జీవశాస్త్రం; ఆరోగ్య ప్రశ్నలకు వైద్యుడిని కలవండి.",
  "x.synapse":"నాడీ ప్రసారకాలు సుమారు 20 nm ఖాళీని ఒక మిల్లీసెకను కంటే తక్కువలో దాటి తర్వాతి న్యూరాన్‌ను చేరుతాయి.",
  "x.tcell":"టి కణం పనిచేసే ముందు సోకిన కణ ఉపరితల గుర్తులను తాకాలి: స్పర్శ సంకేతం ఆరోగ్యకర కణాలపై దాడిని నివారిస్తుంది.",
  "x.cancer":"బాగా దెబ్బతిన్న కణాలు సాధారణంగా అపోప్టోసిస్ (ప్రణాళికాబద్ధ కణ మరణం) ప్రారంభిస్తాయి; క్యాన్సర్ కణాలు తరచూ దాన్ని ఆపేస్తాయి. సాధారణ విద్య మాత్రమే.",
  "c.rec":"గ్రాహకం","c.sig":"సంకేత అణువులు","c.resp":"ప్రతిస్పందన","c.blood":"రక్తనాళం",
  "q1":"బోర్డుపై: సంకేతం {L} nM (గ్రాహక K = 10 nM, 1000 గ్రాహకాలు), {s} రిలే దశలు, ఒక్కొక్కటి × {a}. ఎన్ని అణువులు ప్రతిస్పందనను మోస్తాయి?",
  "s1b":"అతుక్కున్న గ్రాహకాలు ≈ {b}",
  "q2":"ఒక గొలుసులో {s} దశలు, ప్రతి దశ తనకు వచ్చిన ఒక్కో అణువుకు {a} అణువులను మేల్కొలుపుతుంది. మొత్తం వర్ధనం ఎంత?",
  "q3.contact":"ఒక రోగనిరోధక కణం మరో కణ ఉపరితల గుర్తును తాకి గుర్తిస్తుంది. ఇది ఏ రకమైన సంకేతం?",
  "q3.local":"ఒక నాడీ కణం విడుదల చేసిన రసాయనం చిన్న ఖాళీని దాటి తర్వాతి కణానికి వెళ్తుంది. ఇది ఏ రకమైన సంకేతం?",
  "q3.long":"క్లోమం ఇన్సులిన్‌ను రక్తంలోకి విడుదల చేస్తుంది, అది శరీరమంతటా కణాలపై పనిచేస్తుంది. ఇది ఏ రకమైన సంకేతం?",
  "s3a":"సంకేతం ఎంత దూరం, ఎలా ప్రయాణిస్తుంది?",
  "q4":"ఒక గ్రాహకానికి K = 10 nM. {L} nM సంకేతం వద్ద ఎంత భాగం గ్రాహకాలు అతుక్కుంటాయి? (f = L ÷ (K + L))",
  "q5.neg":"భోజనం తర్వాత ఇన్సులిన్ రక్త గ్లూకోజ్ తగ్గిస్తుంది, తర్వాత తక్కువ ఇన్సులిన్ విడుదలవుతుంది. ఇది ఏ రకమైన పునర్భరణం?",
  "q5.pos":"ప్రసవంలో సంకోచాలు ఆక్సిటోసిన్ విడుదల చేయిస్తాయి, అది మరింత బలమైన సంకోచాలు కలిగిస్తుంది. ఇది ఏ రకమైన పునర్భరణం?",
  "s5a":"ప్రతిస్పందన అసలు ఉద్దీపనను తగ్గిస్తుందా, పెంచుతుందా?",
  "a5.neg":"రుణాత్మక పునర్భరణం (స్థితిని స్థిరంగా ఉంచుతుంది)","a5.pos":"ధనాత్మక పునర్భరణం (ముగింపు వరకు పెరుగుతుంది)"
 },
 ta:{
   "sw.hContact":"செல்களுக்கு இடையே நேரடித் தொடுதல் மூலம்","sw.hLocal":"அருகிலுள்ள செல்களுக்குச் சிறு தொலைவு","sw.hLong":"இரத்தம் வழியாக (ஹார்மோனாக)","sw.st_adrenaline":"ஓட்டப்பந்தயத்துக்கு முன் அட்ரினலின் கல்லீரல் செல்களை அடைகிறது.","sw.st_insulin":"உணவுக்குப் பின் கணையத்திலிருந்து இன்சுலின் தசைச் செல்களை அடைகிறது.","sw.st_synapse":"ஒரு நரம்பிணைப்பில் (இரண்டு நரம்புச் செல்களுக்கு இடையிலான சிறு இடைவெளி) ஒரு தூதுப்பொருள் வெளியிடப்படுகிறது.","sw.st_tcell":"ஒரு T செல் (நோய் எதிர்ப்புச் செல்) இன்னொரு செல்லைச் சோதிக்கத் தொடுகிறது.","sw.st_cancer":"புற்றுநோய்ச் செல்லுக்குள் ஒரு வளர்ச்சிச் சமிக்ஞைப் பாதை பழுதாக உள்ளது.","sw.none":"இங்கே சமிக்ஞைகள் {how} பயணிக்கின்றன, ஆனால் இப்போது எதுவும் இல்லை (0 nM).","sw.travel":"இங்கே சமிக்ஞை {how} பயணிக்கிறது, {L} nM (நானோமோலார்: மிகச் சிறு அளவு) இல்.","sw.idea":"செல்கள் <b>சமிக்ஞைகள்</b> மூலம் பேசுகின்றன. ஒரு சமிக்ஞை <b>ஏற்பியில்</b> (செல்லின் மீதுள்ள பூட்டு) சாவி போலப் பொருந்துகிறது. உள்ளே உள்ள அஞ்சல் புரதங்கள் செய்தியைக் கடத்தி ஒவ்வொரு படியிலும் பெரிதாக்குகின்றன, பிறகு செல் பதிலளிக்கிறது.","sw.blocked":"ஏற்பி <b>அடைக்கப்பட்டுள்ளது</b>: எந்த ஏற்பியும் இயங்கவில்லை (1000 இல் 0), எவ்வளவு சமிக்ஞை வந்தாலும்.","sw.stuck":"ஏற்பி <b>இயக்கத்திலேயே சிக்கியுள்ளது</b>: சமிக்ஞை இல்லாவிட்டாலும் 1000 ஏற்பிகளும் இயங்குவது போலச் செயல்படுகின்றன.","sw.zero":"{L} nM இல் ஏறக்குறையச் சமிக்ஞை இல்லை: 1000 ஏற்பிகளில் <b>0</b> இயங்குகின்றன.","sw.frac":"{L} nM இல் 1000 ஏற்பிகளில் சுமார் {pc} % சமிக்ஞையைப் பிடிக்கின்றன: <b>{b}</b> இயங்குகின்றன.","sw.noResp":"எதுவும் இயங்காததால் அஞ்சலுக்குக் கடத்த எதுவும் இல்லை: <b>பதில் இல்லை</b>.","sw.relayN":"{s} அஞ்சல் படிகளில் ஒவ்வொன்றும் {a} ஆல் பெருக்குகிறது: {chain}.","sw.relay1":"ஒரே அஞ்சல் படி {a} ஆல் பெருக்குகிறது.","sw.made":"எனவே {b} × {g} {eq} <b>{o}</b> மூலக்கூறுகள் உருவாகின்றன.","sw.endStuck":"இயக்கத்தில் சிக்கிய ஏற்பி \"பிரி\" என்று சொல்லிக்கொண்டே இருக்கிறது: இத்தகைய பழுதுகள் பல புற்றுநோய்களில் காணப்படுகின்றன. மருத்துவர்கள் இவற்றை ஆய்ந்து சிகிச்சை அளிக்கின்றனர்.","sw.endBlocked":"பல மருந்துகள் இத்தகைய ஏற்பிகளை அடைப்பதன் மூலம் செயல்படுகின்றன; அவற்றை எப்போது பயன்படுத்துவது என மருத்துவர்கள் முடிவு செய்கின்றனர்.","sw.endInsulin":"இது பொது உயிரியல்; உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகு.","sw.endOff":"பிறகு சமிக்ஞை அணைக்கப்படுகிறது, எனவே செல் மீண்டும் கேட்க முடியும்.","sw.tryOk":"செய்து பார்: ஏற்பியை ✗ (அடைப்பு) ஆக வைத்து, கீழே \"பதில்\" எண் 0 ஆகக் குறைவதைப் பார்.","sw.tryFix":"செய்து பார்: ஏற்பியை ✓ ஆக வைத்து, சமிக்ஞை நகர்த்தியை இழுத்து, \"பதில்\" எண் அதைப் பின்தொடர்வதைப் பார்.",
  "short":"சமிக்ஞை → ஏற்பி → சங்கிலி → பதில்",
  "name":"செல் தொடர்பும் சமிக்ஞைக் கடத்தலும்",
  "fsub":"சமிக்ஞை ஏற்பியுடன் இணைகிறது; இடைநிலைப் புரதங்கள் அதை முன்னே அனுப்பிப் பெருக்குகின்றன; பதில் வருகிறது; பின்னூட்டம் அதை நிறுத்துகிறது",
  "idea":"செல்கள் நேரடித் தொடர்பு, அருகிலுள்ள செல்களுக்குப் பரவும் உள்ளூர் சமிக்ஞைகள், இரத்தத்தில் தொலைவு செல்லும் ஹார்மோன்கள் மூலம் பேசுகின்றன. சமிக்ஞை மூலக்கூறு ஒரு குறிப்பிட்ட ஏற்பியுடன் இணைகிறது; உள்ளே இடைநிலைப் புரதங்களும் இரண்டாம் தூதுவர்களும் கொண்ட சங்கிலி செய்தியை முன்னே அனுப்பி ஒவ்வொரு படியிலும் பெருக்குகிறது, இறுதியில் செல் பதில் அளிக்கிறது. எதிர்மறைப் பின்னூட்டம் பாதையை நிறுத்துகிறது; எப்போதும் இயங்கும் குறைபாடுள்ள ஏற்பி கட்டுப்பாடற்ற பிரிவை ஏற்படுத்தலாம்; சேதமடைந்த செல்கள் தம் இறப்பை (அப்போப்டோசிஸ்) தொடங்கலாம்.",
  "p.m":"சமிக்ஞை செல்லும் தூரம்","p.f":"ஏற்பி","p.L":"சமிக்ஞைச் செறிவு","p.s":"சங்கிலிப் படிகள்","p.a":"ஒவ்வொரு படியிலும் பெருக்கம்",
  "mode.contact":"நேரடித் தொடர்பு","mode.local":"உள்ளூர் சமிக்ஞை","mode.long":"தொலைதூரச் சமிக்ஞை (ஹார்மோன்)",
  "f.ok":"இயல்பாக இயங்குகிறது","f.blocked":"தடுக்கப்பட்டது (பதில் இல்லை)","f.stuck":"எப்போதும் இயங்குகிறது",
  "ex.adrenaline":"🏃 ஓட்டத்துக்கு முன் அட்ரினலின் (விளையாட்டு)","ex.insulin":"🍽️ உணவுக்குப் பின் இன்சுலின்","ex.synapse":"🧠 நரம்பிணைப்பில் நரம்புச் சமிக்ஞை","ex.tcell":"🛡️ டி செல் தொற்றிய செல்லைச் சந்திக்கிறது (மருத்துவமனை)","ex.cancer":"⚠️ எப்போதும் இயங்கும் ஏற்பி (புற்றுநோய் உயிரியல்)",
  "v.bound":"சமிக்ஞையுடன் ஏற்பிகள்","v.gain":"பெருக்கம்","v.out":"உருவான மூலக்கூறுகள்",
  "t1":"{L} nM சமிக்ஞையில் சுமார் {pc} % ஏற்பிகள் இணைந்துள்ளன: 1000 இல் {b}.",
  "t2":"{s} இடைநிலைப் படிகளில் ஒவ்வொன்றும் செய்தியை {a} மடங்கு பெருக்குகிறது, எனவே மொத்தப் பெருக்கம் {g}: சுமார் {o} மூலக்கூறுகள் பதிலைச் சுமக்கின்றன.",
  "ty.contact":"நேரடித் தொடர்பு: ஒரு செல்லின் பரப்பிலுள்ள மூலக்கூறுகள் அடுத்த செல்லின் ஏற்பிகளைத் தொடுகின்றன, நோய்த்தடைச் செல்கள் ஒன்றையொன்று சோதிப்பது போல.",
  "ty.local":"உள்ளூர் சமிக்ஞை: சமிக்ஞை சிறிது தூரம் அருகிலுள்ள செல்களுக்குப் பரவுகிறது, நரம்பிணைப்பைக் கடக்கும் நரம்புக் கடத்திகள் போல.",
  "ty.long":"தொலைதூரச் சமிக்ஞை: ஹார்மோன்கள் இரத்தத்தில் பயணித்து சரியான ஏற்பி உள்ள செல்களில் மட்டும் செயல்படுகின்றன.",
  "fa.ok":"எதிர்மறைப் பின்னூட்டம்: பதில் காரணத்தை நீக்குகிறது (அட்ரினலின் இரத்த குளுக்கோஸை உயர்த்துகிறது, பின் அதன் சுரப்பு குறைகிறது), எனவே சமிக்ஞை நிற்கிறது.",
  "fa.blocked":"தடுக்கப்பட்ட ஏற்பி எவ்வளவு சமிக்ஞை வந்தாலும் பதில் தராது: பல மருந்துகள் இப்படிச் செயல்படுகின்றன (ஏற்பித் தடுப்பான்கள்).",
  "fa.stuck":"எப்போதும் இயங்கும் ஏற்பி சமிக்ஞை இல்லாமலே 'பிரி' என்ற செய்தியை அனுப்புகிறது; இத்தகைய திடீர் மாற்றங்கள் பல புற்றுநோய்களில் காணப்படுகின்றன.",
  "t5":"கேளுங்கள்: கல்லீரல் செல்லுக்கு வெளியே ஒரு அட்ரினலின் மூலக்கூறு உள்ளே லட்சக்கணக்கான குளுக்கோஸ் மூலக்கூறுகளை எப்படி விடுவிக்கிறது? (ஒவ்வொரு படியிலும் பெருக்கம்.)",
  "x.adrenaline":"அட்ரினலின் கல்லீரல், தசை செல்களின் ஏற்பிகளுடன் இணைகிறது; உள்ளே இரண்டாம் தூதுவர் ஓடுவதற்கு குளுக்கோஸ் விடுவிக்கும் நொதிகளை இயக்குகிறது.",
  "x.insulin":"கணையத்தின் இன்சுலின் தசை, கல்லீரல் செல்களை குளுக்கோஸ் எடுக்கச் சொல்கிறது. இது பொது உயிரியல்; உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகவும்.",
  "x.synapse":"நரம்புக் கடத்திகள் சுமார் 20 nm இடைவெளியை ஒரு மில்லிவினாடிக்குள் கடந்து அடுத்த நியூரானை அடைகின்றன.",
  "x.tcell":"டி செல் செயல்படும் முன் தொற்றிய செல்லின் பரப்புக் குறிகளைத் தொட வேண்டும்: தொடர்புச் சமிக்ஞை ஆரோக்கிய செல்களைத் தாக்காமல் காக்கிறது.",
  "x.cancer":"மிகவும் சேதமடைந்த செல்கள் பொதுவாக அப்போப்டோசிஸைத் (திட்டமிட்ட செல் இறப்பு) தொடங்குகின்றன; புற்றுநோய் செல்கள் பெரும்பாலும் அதை அணைக்கின்றன. பொதுக் கல்வி மட்டும்.",
  "c.rec":"ஏற்பி","c.sig":"சமிக்ஞை மூலக்கூறுகள்","c.resp":"பதில்","c.blood":"இரத்தக் குழாய்",
  "q1":"பலகையில்: சமிக்ஞை {L} nM (ஏற்பி K = 10 nM, 1000 ஏற்பிகள்), {s} இடைநிலைப் படிகள், ஒவ்வொன்றும் × {a}. எத்தனை மூலக்கூறுகள் பதிலைச் சுமக்கின்றன?",
  "s1b":"இணைந்த ஏற்பிகள் ≈ {b}",
  "q2":"ஒரு சங்கிலியில் {s} படிகள், ஒவ்வொரு படியும் பெறும் ஒவ்வொரு மூலக்கூறுக்கும் {a} மூலக்கூறுகளை இயக்குகிறது. மொத்தப் பெருக்கம் என்ன?",
  "q3.contact":"ஒரு நோய்த்தடைச் செல் மற்றொரு செல்லின் பரப்புக் குறியைத் தொட்டு அறிகிறது. இது எந்த வகைச் சமிக்ஞை?",
  "q3.local":"ஒரு நரம்பு செல் வெளியிடும் வேதிப்பொருள் சிறு இடைவெளியைக் கடந்து அடுத்த செல்லுக்குச் செல்கிறது. இது எந்த வகைச் சமிக்ஞை?",
  "q3.long":"கணையம் இன்சுலினை இரத்தத்தில் வெளியிடுகிறது, அது உடல் முழுவதும் செல்களில் செயல்படுகிறது. இது எந்த வகைச் சமிக்ஞை?",
  "s3a":"சமிக்ஞை எவ்வளவு தூரம், எப்படிச் செல்கிறது?",
  "q4":"ஒரு ஏற்பியின் K = 10 nM. {L} nM சமிக்ஞையில் எந்தப் பகுதி ஏற்பிகள் இணைந்திருக்கும்? (f = L ÷ (K + L))",
  "q5.neg":"உணவுக்குப் பின் இன்சுலின் இரத்த குளுக்கோஸைக் குறைக்கிறது, பின் குறைந்த இன்சுலின் சுரக்கிறது. இது எந்த வகைப் பின்னூட்டம்?",
  "q5.pos":"பிரசவத்தில் சுருக்கங்கள் ஆக்சிடோசினை வெளியிடச் செய்கின்றன, அது வலுவான சுருக்கங்களை உண்டாக்குகிறது. இது எந்த வகைப் பின்னூட்டம்?",
  "s5a":"பதில் தொடக்கத் தூண்டலைக் குறைக்கிறதா, கூட்டுகிறதா?",
  "a5.neg":"எதிர்மறைப் பின்னூட்டம் (நிலையை நிலைப்படுத்துகிறது)","a5.pos":"நேர்மறைப் பின்னூட்டம் (முடிவுப் புள்ளி வரை வளர்கிறது)"
 },
 kn:{
   "sw.hContact":"ಜೀವಕೋಶಗಳ ನಡುವಿನ ನೇರ ಸ್ಪರ್ಶದ ಮೂಲಕ","sw.hLocal":"ಹತ್ತಿರದ ಜೀವಕೋಶಗಳಿಗೆ ಸ್ವಲ್ಪ ದೂರ","sw.hLong":"ರಕ್ತದ ಮೂಲಕ (ಹಾರ್ಮೋನಾಗಿ)","sw.st_adrenaline":"ಓಟದ ಮೊದಲು ಅಡ್ರಿನಲಿನ್ ಯಕೃತ್ತಿನ ಜೀವಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ.","sw.st_insulin":"ಊಟದ ನಂತರ ಮೇದೋಜೀರಕದಿಂದ ಇನ್ಸುಲಿನ್ ಸ್ನಾಯು ಜೀವಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ.","sw.st_synapse":"ಸಿನಾಪ್ಸ್‌ನಲ್ಲಿ (ಎರಡು ನರಕೋಶಗಳ ನಡುವಿನ ಚಿಕ್ಕ ಅಂತರ) ಒಂದು ಸಂದೇಶವಾಹಕ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.","sw.st_tcell":"ಒಂದು T ಜೀವಕೋಶ (ರೋಗನಿರೋಧಕ ಕೋಶ) ಇನ್ನೊಂದು ಕೋಶವನ್ನು ಪರೀಕ್ಷಿಸಲು ಸ್ಪರ್ಶಿಸುತ್ತದೆ.","sw.st_cancer":"ಕ್ಯಾನ್ಸರ್ ಕೋಶದೊಳಗೆ ಒಂದು ಬೆಳವಣಿಗೆ ಸಂಕೇತ ಮಾರ್ಗ ದೋಷಪೂರಿತವಾಗಿದೆ.","sw.none":"ಇಲ್ಲಿ ಸಂಕೇತಗಳು {how} ಸಾಗುತ್ತವೆ, ಆದರೆ ಈಗ ಯಾವುದೂ ಇಲ್ಲ (0 nM).","sw.travel":"ಇಲ್ಲಿ ಸಂಕೇತ {how} ಸಾಗುತ್ತದೆ, {L} nM (ನ್ಯಾನೊಮೋಲಾರ್: ತುಂಬಾ ಸ್ವಲ್ಪ ಪ್ರಮಾಣ) ನಲ್ಲಿ.","sw.idea":"ಜೀವಕೋಶಗಳು <b>ಸಂಕೇತಗಳಿಂದ</b> ಮಾತಾಡುತ್ತವೆ. ಸಂಕೇತ <b>ಗ್ರಾಹಕ</b> (ಕೋಶದ ಮೇಲಿನ ಬೀಗ) ದಲ್ಲಿ ಬೀಗದ ಕೈಯಂತೆ ಹೊಂದುತ್ತದೆ. ಒಳಗಿನ ರಿಲೇ ಪ್ರೋಟೀನುಗಳು ಸಂದೇಶವನ್ನು ಮುಂದೆ ಕಳುಹಿಸಿ ಪ್ರತಿ ಹಂತದಲ್ಲೂ ದೊಡ್ಡದು ಮಾಡುತ್ತವೆ, ನಂತರ ಕೋಶ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ.","sw.blocked":"ಗ್ರಾಹಕ <b>ತಡೆಯಲ್ಪಟ್ಟಿದೆ</b>: ಯಾವ ಗ್ರಾಹಕವೂ ಆನ್ ಆಗುವುದಿಲ್ಲ (1000 ರಲ್ಲಿ 0), ಎಷ್ಟೇ ಸಂಕೇತ ಬಂದರೂ.","sw.stuck":"ಗ್ರಾಹಕ <b>ಆನ್‌ನಲ್ಲೇ ಸಿಕ್ಕಿಕೊಂಡಿದೆ</b>: ಸಂಕೇತ ಇಲ್ಲದಿದ್ದರೂ ಎಲ್ಲ 1000 ಗ್ರಾಹಕಗಳು ಆನ್ ಆದಂತೆ ವರ್ತಿಸುತ್ತವೆ.","sw.zero":"{L} nM ನಲ್ಲಿ ಬಹುತೇಕ ಸಂಕೇತ ಇಲ್ಲ: 1000 ಗ್ರಾಹಕಗಳಲ್ಲಿ <b>0</b> ಆನ್ ಆಗುತ್ತವೆ.","sw.frac":"{L} nM ನಲ್ಲಿ 1000 ಗ್ರಾಹಕಗಳಲ್ಲಿ ಸುಮಾರು {pc} % ಸಂಕೇತ ಹಿಡಿಯುತ್ತವೆ: <b>{b}</b> ಆನ್ ಆಗುತ್ತವೆ.","sw.noResp":"ಏನೂ ಆನ್ ಆಗದ್ದರಿಂದ ರಿಲೇಗೆ ಮುಂದೆ ಕಳುಹಿಸಲು ಏನೂ ಇಲ್ಲ: <b>ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ</b>.","sw.relayN":"{s} ರಿಲೇ ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {a} ಯಿಂದ ಗುಣಿಸುತ್ತದೆ: {chain}.","sw.relay1":"ಒಂದೇ ರಿಲೇ ಹಂತ {a} ಯಿಂದ ಗುಣಿಸುತ್ತದೆ.","sw.made":"ಆದ್ದರಿಂದ {b} × {g} {eq} <b>{o}</b> ಅಣುಗಳು ತಯಾರಾಗುತ್ತವೆ.","sw.endStuck":"ಆನ್‌ನಲ್ಲೇ ಸಿಕ್ಕಿಕೊಂಡ ಗ್ರಾಹಕ \"ವಿಭಜಿಸು\" ಎನ್ನುತ್ತಲೇ ಇರುತ್ತದೆ: ಇಂತಹ ದೋಷಗಳು ಹಲವು ಕ್ಯಾನ್ಸರ್‌ಗಳಲ್ಲಿ ಕಂಡುಬರುತ್ತವೆ. ವೈದ್ಯರು ಇವುಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ.","sw.endBlocked":"ಹಲವು ಔಷಧಿಗಳು ಇಂತಹ ಗ್ರಾಹಕಗಳನ್ನು ತಡೆಯುವ ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಅವನ್ನು ಯಾವಾಗ ಬಳಸಬೇಕು ಎಂದು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.","sw.endInsulin":"ಇದು ಸಾಮಾನ್ಯ ಜೀವಶಾಸ್ತ್ರ; ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗು.","sw.endOff":"ನಂತರ ಸಂಕೇತವನ್ನು ಆರಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋಶ ಮತ್ತೆ ಕೇಳಬಲ್ಲದು.","sw.tryOk":"ಮಾಡಿ ನೋಡು: ಗ್ರಾಹಕವನ್ನು ✗ (ತಡೆ) ಗೆ ಇಡು, ಕೆಳಗಿನ \"ಪ್ರತಿಕ್ರಿಯೆ\" ಸಂಖ್ಯೆ 0 ಗೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.","sw.tryFix":"ಮಾಡಿ ನೋಡು: ಗ್ರಾಹಕವನ್ನು ✓ ಗೆ ಇಡು, ಸಂಕೇತ ಸ್ಲೈಡರ್ ಎಳೆದು \"ಪ್ರತಿಕ್ರಿಯೆ\" ಸಂಖ್ಯೆ ಅದನ್ನು ಹಿಂಬಾಲಿಸುವುದನ್ನು ನೋಡು.",
  "short":"ಸಂಕೇತ → ಗ್ರಾಹಕ → ಸರಪಳಿ → ಪ್ರತಿಕ್ರಿಯೆ",
  "name":"ಜೀವಕೋಶ ಸಂವಹನ ಮತ್ತು ಸಂಕೇತ ವರ್ಗಾವಣೆ",
  "fsub":"ಸಂಕೇತ ಗ್ರಾಹಕಕ್ಕೆ ಅಂಟುತ್ತದೆ; ರಿಲೇ ಪ್ರೋಟೀನ್‌ಗಳು ಅದನ್ನು ಮುಂದೆ ಕಳುಹಿಸಿ ಗುಣಿಸುತ್ತವೆ; ಪ್ರತಿಕ್ರಿಯೆ ಬರುತ್ತದೆ; ಹಿಮ್ಮಾಹಿತಿ ಅದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ",
  "idea":"ಜೀವಕೋಶಗಳು ನೇರ ಸ್ಪರ್ಶದಿಂದ, ನೆರೆಯ ಕೋಶಗಳಿಗೆ ಹರಡುವ ಸ್ಥಳೀಯ ಸಂಕೇತಗಳಿಂದ ಮತ್ತು ರಕ್ತದಲ್ಲಿ ದೂರ ಸಾಗುವ ಹಾರ್ಮೋನುಗಳಿಂದ ಮಾತನಾಡುತ್ತವೆ. ಸಂಕೇತ ಅಣು ಒಂದು ನಿರ್ದಿಷ್ಟ ಗ್ರಾಹಕಕ್ಕೆ ಅಂಟುತ್ತದೆ; ಒಳಗೆ ರಿಲೇ ಪ್ರೋಟೀನ್‌ಗಳು ಮತ್ತು ಎರಡನೇ ಸಂದೇಶವಾಹಕಗಳ ಸರಪಳಿ ಸಂದೇಶವನ್ನು ಮುಂದೆ ಸಾಗಿಸಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಗುಣಿಸುತ್ತದೆ, ಕೊನೆಗೆ ಕೋಶ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ. ಋಣ ಹಿಮ್ಮಾಹಿತಿ ಮಾರ್ಗವನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ; ಸದಾ ಸಕ್ರಿಯ ದೋಷಪೂರಿತ ಗ್ರಾಹಕ ಅನಿಯಂತ್ರಿತ ವಿಭಜನೆಗೆ ಕಾರಣವಾಗಬಹುದು; ಹಾನಿಗೊಳಗಾದ ಕೋಶಗಳು ತಮ್ಮ ಸಾವನ್ನು (ಅಪೊಪ್ಟೋಸಿಸ್) ಆರಂಭಿಸಬಹುದು.",
  "p.m":"ಸಂಕೇತ ಸಾಗುವ ದೂರ","p.f":"ಗ್ರಾಹಕ","p.L":"ಸಂಕೇತ ಸಾಂದ್ರತೆ","p.s":"ಸರಪಳಿ ಹಂತಗಳು","p.a":"ಪ್ರತಿ ಹಂತದ ವರ್ಧನೆ",
  "mode.contact":"ನೇರ ಸ್ಪರ್ಶ","mode.local":"ಸ್ಥಳೀಯ ಸಂಕೇತ","mode.long":"ದೂರ ಸಂಕೇತ (ಹಾರ್ಮೋನ್)",
  "f.ok":"ಸಾಮಾನ್ಯವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ","f.blocked":"ತಡೆಯಲಾಗಿದೆ (ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ)","f.stuck":"ಸದಾ ಸಕ್ರಿಯ",
  "ex.adrenaline":"🏃 ಓಟಕ್ಕೆ ಮುನ್ನ ಅಡ್ರಿನಲಿನ್ (ಕ್ರೀಡೆ)","ex.insulin":"🍽️ ಊಟದ ನಂತರ ಇನ್ಸುಲಿನ್","ex.synapse":"🧠 ನರಸಂಧಿಯಲ್ಲಿ ನರ ಸಂಕೇತ","ex.tcell":"🛡️ ಟಿ ಕೋಶ ಸೋಂಕಿತ ಕೋಶವನ್ನು ಭೇಟಿಯಾಗುತ್ತದೆ (ಆಸ್ಪತ್ರೆ)","ex.cancer":"⚠️ ಸದಾ ಸಕ್ರಿಯ ಗ್ರಾಹಕ (ಕ್ಯಾನ್ಸರ್ ಜೀವಶಾಸ್ತ್ರ)",
  "v.bound":"ಸಂಕೇತ ಅಂಟಿದ ಗ್ರಾಹಕಗಳು","v.gain":"ವರ್ಧನೆ","v.out":"ತಯಾರಾದ ಅಣುಗಳು",
  "t1":"{L} nM ಸಂಕೇತದಲ್ಲಿ ಸುಮಾರು {pc} % ಗ್ರಾಹಕಗಳು ಅಂಟಿವೆ: 1000 ರಲ್ಲಿ {b}.",
  "t2":"{s} ರಿಲೇ ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಸಂದೇಶವನ್ನು {a} ಪಟ್ಟು ಗುಣಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಟ್ಟು ಲಾಭ {g}: ಸುಮಾರು {o} ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯೆ ಹೊರುತ್ತವೆ.",
  "ty.contact":"ನೇರ ಸ್ಪರ್ಶ: ಒಂದು ಕೋಶದ ಮೇಲ್ಮೈ ಅಣುಗಳು ಪಕ್ಕದ ಕೋಶದ ಗ್ರಾಹಕಗಳನ್ನು ಮುಟ್ಟುತ್ತವೆ, ರೋಗನಿರೋಧಕ ಕೋಶಗಳು ಪರಸ್ಪರ ಪರಿಶೀಲಿಸುವಂತೆ.",
  "ty.local":"ಸ್ಥಳೀಯ ಸಂಕೇತ: ಸಂಕೇತ ಸ್ವಲ್ಪ ದೂರ ಹತ್ತಿರದ ಕೋಶಗಳಿಗೆ ಹರಡುತ್ತದೆ, ನರಸಂಧಿಯನ್ನು ದಾಟುವ ನರಪ್ರೇಷಕಗಳಂತೆ.",
  "ty.long":"ದೂರ ಸಂಕೇತ: ಹಾರ್ಮೋನುಗಳು ರಕ್ತದಲ್ಲಿ ಸಾಗಿ ಸರಿಯಾದ ಗ್ರಾಹಕವಿರುವ ಕೋಶಗಳ ಮೇಲೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "fa.ok":"ಋಣ ಹಿಮ್ಮಾಹಿತಿ: ಪ್ರತಿಕ್ರಿಯೆ ಕಾರಣವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ (ಅಡ್ರಿನಲಿನ್ ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ಏರಿಸುತ್ತದೆ, ನಂತರ ಅದರ ಸ್ರಾವ ಇಳಿಯುತ್ತದೆ), ಆದ್ದರಿಂದ ಸಂಕೇತ ನಿಲ್ಲುತ್ತದೆ.",
  "fa.blocked":"ತಡೆದ ಗ್ರಾಹಕ ಎಷ್ಟೇ ಸಂಕೇತ ಬಂದರೂ ಪ್ರತಿಕ್ರಿಯಿಸದು: ಅನೇಕ ಔಷಧಿಗಳು ಹೀಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ (ಗ್ರಾಹಕ ತಡೆಗಳು).",
  "fa.stuck":"ಸದಾ ಸಕ್ರಿಯ ಗ್ರಾಹಕ ಸಂಕೇತವಿಲ್ಲದೆಯೇ 'ವಿಭಜಿಸು' ಸಂದೇಶ ಕಳುಹಿಸುತ್ತದೆ; ಇಂತಹ ಉತ್ಪರಿವರ್ತನೆಗಳು ಅನೇಕ ಕ್ಯಾನ್ಸರ್‌ಗಳಲ್ಲಿ ಕಂಡುಬರುತ್ತವೆ.",
  "t5":"ಕೇಳಿ: ಯಕೃತ್ ಕೋಶದ ಹೊರಗಿನ ಒಂದು ಅಡ್ರಿನಲಿನ್ ಅಣು ಒಳಗೆ ಲಕ್ಷಾಂತರ ಗ್ಲೂಕೋಸ್ ಅಣುಗಳನ್ನು ಹೇಗೆ ಬಿಡುಗಡೆ ಮಾಡಬಲ್ಲದು? (ಪ್ರತಿ ಹಂತದಲ್ಲಿ ವರ್ಧನೆ.)",
  "x.adrenaline":"ಅಡ್ರಿನಲಿನ್ ಯಕೃತ್ ಮತ್ತು ಸ್ನಾಯು ಕೋಶಗಳ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟುತ್ತದೆ; ಒಳಗಿನ ಎರಡನೇ ಸಂದೇಶವಾಹಕ ಓಟಕ್ಕೆ ಗ್ಲೂಕೋಸ್ ಬಿಡುಗಡೆ ಮಾಡುವ ಕಿಣ್ವಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತದೆ.",
  "x.insulin":"ಮೇದೋಜೀರಕಾಂಗದ ಇನ್ಸುಲಿನ್ ಸ್ನಾಯು ಮತ್ತು ಯಕೃತ್ ಕೋಶಗಳಿಗೆ ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಳ್ಳಲು ಹೇಳುತ್ತದೆ. ಇದು ಸಾಮಾನ್ಯ ಜೀವಶಾಸ್ತ್ರ; ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "x.synapse":"ನರಪ್ರೇಷಕಗಳು ಸುಮಾರು 20 nm ಅಂತರವನ್ನು ಒಂದು ಮಿಲಿಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆಯಲ್ಲಿ ದಾಟಿ ಮುಂದಿನ ನರಕೋಶ ತಲುಪುತ್ತವೆ.",
  "x.tcell":"ಟಿ ಕೋಶ ಕಾರ್ಯ ಮಾಡುವ ಮೊದಲು ಸೋಂಕಿತ ಕೋಶದ ಮೇಲ್ಮೈ ಗುರುತುಗಳನ್ನು ಮುಟ್ಟಬೇಕು: ಸ್ಪರ್ಶ ಸಂಕೇತ ಆರೋಗ್ಯಕರ ಕೋಶಗಳ ಮೇಲಿನ ದಾಳಿಯನ್ನು ತಡೆಯುತ್ತದೆ.",
  "x.cancer":"ತೀವ್ರ ಹಾನಿಗೊಳಗಾದ ಕೋಶಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಅಪೊಪ್ಟೋಸಿಸ್ (ಯೋಜಿತ ಕೋಶ ಮರಣ) ಆರಂಭಿಸುತ್ತವೆ; ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳು ಅದನ್ನು ಆಗಾಗ ಆರಿಸುತ್ತವೆ. ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ಮಾತ್ರ.",
  "c.rec":"ಗ್ರಾಹಕ","c.sig":"ಸಂಕೇತ ಅಣುಗಳು","c.resp":"ಪ್ರತಿಕ್ರಿಯೆ","c.blood":"ರಕ್ತನಾಳ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸಂಕೇತ {L} nM (ಗ್ರಾಹಕ K = 10 nM, 1000 ಗ್ರಾಹಕಗಳು), {s} ರಿಲೇ ಹಂತಗಳು, ಪ್ರತಿಯೊಂದೂ × {a}. ಎಷ್ಟು ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯೆ ಹೊರುತ್ತವೆ?",
  "s1b":"ಅಂಟಿದ ಗ್ರಾಹಕಗಳು ≈ {b}",
  "q2":"ಒಂದು ಸರಪಳಿಯಲ್ಲಿ {s} ಹಂತಗಳು, ಪ್ರತಿ ಹಂತ ತನಗೆ ಬಂದ ಪ್ರತಿ ಅಣುವಿಗೆ {a} ಅಣುಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ. ಒಟ್ಟು ವರ್ಧನೆ ಎಷ್ಟು?",
  "q3.contact":"ಒಂದು ರೋಗನಿರೋಧಕ ಕೋಶ ಇನ್ನೊಂದು ಕೋಶದ ಮೇಲ್ಮೈ ಗುರುತನ್ನು ಮುಟ್ಟಿ ಗುರುತಿಸುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಂಕೇತ?",
  "q3.local":"ಒಂದು ನರಕೋಶ ಬಿಡುಗಡೆ ಮಾಡಿದ ರಾಸಾಯನಿಕ ಸಣ್ಣ ಅಂತರ ದಾಟಿ ಮುಂದಿನ ಕೋಶಕ್ಕೆ ಹೋಗುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಂಕೇತ?",
  "q3.long":"ಮೇದೋಜೀರಕಾಂಗ ಇನ್ಸುಲಿನ್ ಅನ್ನು ರಕ್ತಕ್ಕೆ ಬಿಡುತ್ತದೆ, ಅದು ದೇಹದೆಲ್ಲೆಡೆಯ ಕೋಶಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಂಕೇತ?",
  "s3a":"ಸಂಕೇತ ಎಷ್ಟು ದೂರ, ಹೇಗೆ ಸಾಗುತ್ತದೆ?",
  "q4":"ಒಂದು ಗ್ರಾಹಕದ K = 10 nM. {L} nM ಸಂಕೇತದಲ್ಲಿ ಎಷ್ಟು ಭಾಗ ಗ್ರಾಹಕಗಳು ಅಂಟಿರುತ್ತವೆ? (f = L ÷ (K + L))",
  "q5.neg":"ಊಟದ ನಂತರ ಇನ್ಸುಲಿನ್ ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ಇಳಿಸುತ್ತದೆ, ನಂತರ ಕಡಿಮೆ ಇನ್ಸುಲಿನ್ ಸ್ರವಿಸುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಹಿಮ್ಮಾಹಿತಿ?",
  "q5.pos":"ಹೆರಿಗೆಯಲ್ಲಿ ಸಂಕೋಚನಗಳು ಆಕ್ಸಿಟೋಸಿನ್ ಬಿಡುಗಡೆ ಮಾಡಿಸುತ್ತವೆ, ಅದು ಇನ್ನಷ್ಟು ಬಲವಾದ ಸಂಕೋಚನ ಉಂಟುಮಾಡುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಹಿಮ್ಮಾಹಿತಿ?",
  "s5a":"ಪ್ರತಿಕ್ರಿಯೆ ಮೂಲ ಪ್ರಚೋದನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆಯೇ, ಹೆಚ್ಚಿಸುತ್ತದೆಯೇ?",
  "a5.neg":"ಋಣ ಹಿಮ್ಮಾಹಿತಿ (ಸ್ಥಿತಿಯನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ)","a5.pos":"ಧನ ಹಿಮ್ಮಾಹಿತಿ (ಅಂತ್ಯಬಿಂದುವಿನವರೆಗೆ ಬೆಳೆಯುತ್ತದೆ)"
 }
},
kw:{
  en:{law:["cell signalling","cell signaling","cell communication","signal transduction","second messenger","camp","receptor","transduction","paracrine","apoptosis","feedback loop"],
    ex:{adrenaline:["adrenaline","epinephrine","fight or flight"],insulin:["insulin"],synapse:["synapse","neurotransmitter"],tcell:["t cell","antigen-presenting","direct contact"],cancer:["cancer","stuck on","always active","uncontrolled"]},
    sgx:["signal transduction","second messenger","cell signalling","cell signaling","cell communication"],
    mcontact:["direct contact","touch"],mlocal:["synapse","local signal","paracrine"],mlong:["hormone","adrenaline","insulin","long-distance","bloodstream"],
    fstuck:["stuck on","always active","always on"],fblock:["blocked","blocker"],steps:["step","relay"]},
  es:{law:["señalización celular","comunicación celular","transducción de señales","segundo mensajero","receptor","apoptosis"],
    ex:{adrenaline:["adrenalina"],insulin:["insulina"],synapse:["sinapsis","neurotransmisor"],tcell:["linfocito t","contacto directo"],cancer:["cáncer","siempre activo"]},
    sgx:["transducción de señales","segundo mensajero","señalización celular"],
    mcontact:["contacto directo"],mlocal:["sinapsis","señal local"],mlong:["hormona","adrenalina","insulina"],
    fstuck:["siempre activo"],fblock:["bloquead"],steps:["paso"]},
  hi:{law:["कोशिका संचार","संकेत पारक्रमण","द्वितीय संदेशवाहक","ग्राही","एपोप्टोसिस"],
    ex:{adrenaline:["एड्रिनलिन","एड्रेनालाईन"],insulin:["इंसुलिन"],synapse:["सिनैप्स","तंत्रिका संचारी"],tcell:["टी कोशिका","सीधा संपर्क"],cancer:["कैंसर","हमेशा चालू"]},
    sgx:["संकेत पारक्रमण","द्वितीय संदेशवाहक","कोशिका संचार"],
    mcontact:["सीधा संपर्क"],mlocal:["सिनैप्स","स्थानीय संकेत"],mlong:["हार्मोन","एड्रिनलिन","इंसुलिन"],
    fstuck:["हमेशा चालू"],fblock:["अवरुद्ध"],steps:["चरण"]},
  te:{law:["కణ సమాచార","సంకేత ప్రసార","రెండో సందేశవాహక","గ్రాహక","అపోప్టోసిస్"],
    ex:{adrenaline:["అడ్రినలిన్"],insulin:["ఇన్సులిన్"],synapse:["సినాప్స్","నాడీ ప్రసారక"],tcell:["టి కణ","నేరు స్పర్శ"],cancer:["క్యాన్సర్","ఎప్పుడూ పనిచేసే"]},
    sgx:["సంకేత ప్రసార","రెండో సందేశవాహక","కణ సమాచార"],
    mcontact:["నేరు స్పర్శ"],mlocal:["సినాప్స్","స్థానిక సంకేత"],mlong:["హార్మోన్","అడ్రినలిన్","ఇన్సులిన్"],
    fstuck:["ఎప్పుడూ పనిచేసే"],fblock:["అడ్డుకున్న"],steps:["దశ"]},
  ta:{law:["செல் தொடர்பு","சமிக்ஞைக் கடத்தல்","இரண்டாம் தூதுவர்","ஏற்பி","அப்போப்டோசிஸ்"],
    ex:{adrenaline:["அட்ரினலின்"],insulin:["இன்சுலின்"],synapse:["நரம்பிணைப்பு","நரம்புக் கடத்தி"],tcell:["டி செல்","நேரடித் தொடர்பு"],cancer:["புற்றுநோய்","எப்போதும் இயங்கும்"]},
    sgx:["சமிக்ஞைக் கடத்தல்","இரண்டாம் தூதுவர்","செல் தொடர்பு"],
    mcontact:["நேரடித் தொடர்பு"],mlocal:["நரம்பிணைப்பு","உள்ளூர் சமிக்ஞை"],mlong:["ஹார்மோன்","அட்ரினலின்","இன்சுலின்"],
    fstuck:["எப்போதும் இயங்கும்"],fblock:["தடுக்கப்பட்ட"],steps:["படி"]},
  kn:{law:["ಜೀವಕೋಶ ಸಂವಹನ","ಸಂಕೇತ ವರ್ಗಾವಣೆ","ಎರಡನೇ ಸಂದೇಶವಾಹಕ","ಗ್ರಾಹಕ","ಅಪೊಪ್ಟೋಸಿಸ್"],
    ex:{adrenaline:["ಅಡ್ರಿನಲಿನ್"],insulin:["ಇನ್ಸುಲಿನ್"],synapse:["ನರಸಂಧಿ","ನರಪ್ರೇಷಕ"],tcell:["ಟಿ ಕೋಶ","ನೇರ ಸ್ಪರ್ಶ"],cancer:["ಕ್ಯಾನ್ಸರ್","ಸದಾ ಸಕ್ರಿಯ"]},
    sgx:["ಸಂಕೇತ ವರ್ಗಾವಣೆ","ಎರಡನೇ ಸಂದೇಶವಾಹಕ","ಜೀವಕೋಶ ಸಂವಹನ"],
    mcontact:["ನೇರ ಸ್ಪರ್ಶ"],mlocal:["ನರಸಂಧಿ","ಸ್ಥಳೀಯ ಸಂಕೇತ"],mlong:["ಹಾರ್ಮೋನ್","ಅಡ್ರಿನಲಿನ್","ಇನ್ಸುಲಿನ್"],
    fstuck:["ಸದಾ ಸಕ್ರಿಯ"],fblock:["ತಡೆದ"],steps:["ಹಂತ"]}
}
});
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}; function sup(n){ return String(n).split('').map(c=>SUP[c]||c).join(''); }
})(window.TB);
