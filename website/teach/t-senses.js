// Sense Organs: Taste, Smell, Touch — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='senses', tx=TB.tr(ID);
// Weber's law: the smallest change we notice is a fixed fraction k of what is already there
const ORG={nose:'👅',perfume:'👃',salt:'👅',weight:'✋'};
TB.topic({
id:ID, subj:'bio', ord:46, short:'ΔS = k × S',
hint:[],
// sense / Weber / taste-bud / smell words: beat the nerves topic (sensory neurons) and the ear and eye topics
route:[{kw:'sn',s:8},{kw:'sn2',s:3}],
formula:'ΔS = k × S',
params:{ S:{l:'p.S',u:'',min:1,max:50,step:0.5}, d:{l:'p.d',u:'',min:0,max:20,step:0.5}, k:{l:'p.k',u:'%',min:1,max:80,step:1} },
examples:[
  {id:'nose',set:{S:4,d:1,k:50}},
  {id:'perfume',set:{S:6,d:1,k:25}},
  {id:'salt',set:{S:4,d:1,k:20}},
  {id:'weight',set:{S:10,d:1,k:8}}
],
calc(p){ const J=p.k/100*p.S; return {J,yes:p.d>=J-1e-9&&p.d>0,ratio:J>0?p.d/J:0}; },
vals(p,r,ex){ const u=' '+tx('u.'+ex.id); return [[tx('p.S'),fmt(p.S)+u],[tx('p.d'),fmt(p.d)+u],[tx('p.k'),fmt(p.k)+' %'],[tx('v.J'),fmt(r.J,2)+u],[tx('v.res'),tx(r.yes?'c.diff':'c.same')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), id=ex.id, many=tx('u.'+id), q=v=>fmt(v)+' '+(v===1?S('u1.'+id):many);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={S:q(p.S),d:q(p.d),k:fmt(p.k),s:fmt(p.S),j:fmt(r.J,2)+' '+many,dd:fmt(p.d),J:fmt(r.J,2)};
  out.push(p.d>0?S('add.'+(id==='perfume'&&p.d===1?'perfume1':id),v):S('none.'+id,v));
  out.push(S('org.'+{nose:'tongue',perfume:'nose',salt:'tongue',weight:'skin'}[id])+' '+S('frac',v));
  out.push(S('small',v));
  out.push(p.d<=0?S('same'):r.yes?S('yes',v):S('no',v));
  out.push(S(r.yes?'tryYes':'tryNo'));
  return out; },
talk(p,r,ex){ const u=tx('u.'+ex.id);
  return [tx('t1',{s:fmt(p.S),d:fmt(p.d),k:fmt(p.k),j:fmt(r.J,2),u}),r.yes?tx('t2.yes',{d:fmt(p.d),j:fmt(r.J,2)}):tx('t2.no',{d:fmt(p.d),j:fmt(r.J,2),u}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, u=tx('u.'+id);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='nose'){ c.fillStyle='#fff8e1'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,430,320,100);
    person(c,90,430,1.15,'#5c6bc0'); c.fillStyle='#fff'; c.fillRect(82,322,20,8);
    c.fillStyle='rgba(255,183,77,0.9)'; rr(c,180,300,70,110,10); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; rr(c,180,280,70,130,10); c.stroke();
    const n=clamp(Math.round(p.S+p.d),1,12); for(let k=0;k<n;k++){ c.fillStyle='#ff9800'; c.beginPath(); c.arc(196+(k%4)*13,396-Math.floor(k/4)*12,5,0,7); c.fill(); }
    c.strokeStyle='#b0bec5'; c.lineWidth=4; c.beginPath(); c.moveTo(270,250+10*Math.sin(tt*3)); c.lineTo(230,330); c.stroke(); c.font='26px '+CF; c.textAlign='center'; c.fillText('🤧',150,150); }
  else if(id==='perfume'){ c.fillStyle='#fce4ec'; c.fillRect(10,64,320,466); c.fillStyle='#d7ccc8'; c.fillRect(10,400,320,130);
    [[60,'#ce93d8'],[120,'#90caf9'],[180,'#f48fb1'],[240,'#ffe082']].forEach(([x,col])=>{ c.fillStyle=col; rr(c,x,330,40,70,8); c.fill(); c.fillStyle='#bdbdbd'; c.fillRect(x+14,316,12,16); });
    const n=clamp(Math.round(p.S+p.d),1,14); c.fillStyle='rgba(206,147,216,0.6)'; for(let k=0;k<n;k++){ const f=((tt*0.6+k/n)%1); c.beginPath(); c.arc(140+f*120,312-f*150+Math.sin(k)*14,4+f*6,0,7); c.fill(); }
    c.font='30px '+CF; c.textAlign='center'; c.fillText('☕',280,450); }
  else if(id==='salt'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,400,320,130);
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(170,370,100,34,0,0,7); c.fill(); c.fillStyle='#fbc02d'; c.beginPath(); c.ellipse(170,362,86,24,0,0,7); c.fill();
    c.fillStyle='#eceff1'; rr(c,220,170,46,70,10); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(226,160,34,14);
    c.fillStyle='#fff'; const n=clamp(Math.round((p.S+p.d)*2),2,24); for(let k=0;k<n;k++){ const f=((tt*0.8+k/n)%1); c.fillRect(236+(k%5)*4-f*50,240+f*120,3,3); } }
  else { c.fillStyle='#ede7f6'; c.fillRect(10,64,320,466); c.fillStyle='#b39ddb'; c.fillRect(10,440,320,90);
    const sw=Math.sin(tt*2)*6; person(c,170,440,1.3,'#3949ab');
    const hL=clamp(p.S/50,0,1), hR=clamp((p.S+p.d)/50,0,1);
    c.fillStyle='#455a64'; rr(c,100,300+sw,36,22+30*hL,6); c.fill(); rr(c,204,300-sw,36,22+30*hR,6); c.fill();
    c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(fmt(p.S),118,290+sw,60); c.fillText(fmt(p.S+p.d),222,290-sw,60); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: receptor → nerve → brain; the brain compares before and after
  c.fillStyle=THEME.panel; rr(c,340,64,300,466,14); c.fill();
  c.font='54px '+CF; c.textAlign='center'; c.fillText('🧠',490,170); c.fillText(ORG[id],490,470);
  c.strokeStyle='#ffca28'; c.lineWidth=4; c.beginPath(); c.moveTo(490,420); c.bezierCurveTo(420,350,560,260,490,190); c.stroke();
  const fA=2+Math.log2(1+p.S), fB=2+Math.log2(1+p.S+p.d), bez=f=>{ const m=1-f; return [m*m*m*490+3*m*m*f*420+3*m*f*f*560+f*f*f*490, m*m*m*420+3*m*m*f*350+3*m*f*f*260+f*f*f*190]; };
  [[fA,'#4fc3f7',-12],[fB,'#ff7043',12]].forEach(([fq,col,dx])=>{ const n=Math.round(fq); for(let i=0;i<n;i++){ const f=fin?(i+0.5)/n:((tt*0.4+i/n)%1), q=bez(f); c.fillStyle=col; c.beginPath(); c.arc(q[0]+dx,q[1],4.5,0,7); c.fill(); } });
  label(c,r.yes?tx('c.diff'):tx('c.same'),490,92,r.yes?THEME.good:THEME.force,16);
  label(c,tx('c.rec'),560,440,THEME.muted,12); label(c,tx('c.nerve'),400,300,'#ffca28',12);
  label(c,tx('c.before'),420,510,'#4fc3f7',12); label(c,tx('c.after'),560,510,'#ff7043',12);
  // ---- right: before and after, with the band of changes too small to notice
  readout(c,[`ΔS = k × S = ${fmt(p.k)} % × ${fmt(p.S)}`,`= ${fmt(r.J,2)} ${u}`],652,10);
  const top=Math.max(p.S+Math.max(p.d,r.J),1)*1.15, Y0=150, Y1=440, Y=v=>Y1-(Y1-Y0)*clamp(v/top,0,1);
  c.fillStyle=THEME.panel; rr(c,652,108,300,420,12); c.fill();
  const grow=fin?1:clamp((t%5)/2,0,1);
  c.fillStyle='#4fc3f7'; c.fillRect(700,Y(p.S),70,Y1-Y(p.S));
  c.fillStyle='#ff7043'; c.fillRect(830,Y(p.S+p.d*grow),70,Y1-Y(p.S+p.d*grow));
  c.fillStyle='rgba(255,201,77,0.28)'; c.fillRect(690,Y(p.S+r.J),230,Y(p.S)-Y(p.S+r.J));
  c.strokeStyle=THEME.gold; c.setLineDash([5,4]); c.lineWidth=2; c.beginPath(); c.moveTo(690,Y(p.S+r.J)); c.lineTo(920,Y(p.S+r.J)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(680,Y1); c.lineTo(930,Y1); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center';
  c.fillText(fmt(p.S)+' '+u,735,Y(p.S)-8,120); c.fillText(fmt(p.S+p.d)+' '+u,865,Y(p.S+p.d)-8,120);
  c.fillText(tx('c.before'),735,Y1+18,120); c.fillText(tx('c.after'),865,Y1+18,120);
  label(c,tx('c.jnd',{j:fmt(r.J,2)}),805,Y(p.S+r.J)-16,THEME.gold,12);
  label(c,r.yes?'✓ '+tx('c.diff'):'✗ '+tx('c.same'),805,500,r.yes?THEME.good:THEME.force,14);
},
problems(p,r,ex){ const u=tx('u.'+ex.id);
  const cur={from:true,q:tx('q1',{s:fmt(p.S),d:fmt(p.d),k:fmt(p.k),u}),steps:[tx('s1a',{k:fmt(p.k),s:fmt(p.S),j:fmt(r.J,2),u}),`${fmt(p.d)} ${r.yes?'≥':'<'} ${fmt(r.J,2)}`],ans:tx(r.yes?'a1.yes':'a1.no',{j:fmt(r.J,2),u})};
  const s2=pick([5,10,20]), k2=pick([5,10]), j2=s2*k2/100;
  const q2={q:tx('q2',{s:s2,k:k2}),steps:[tx('s2a'),`${k2} % × ${s2} kg = ${fmt(j2)} kg`],ans:tx('a2',{j:fmt(j2)})};
  const s3=pick([5,10,15]), j3=0.2*s3;
  const q3={q:tx('q3',{s:s3}),steps:[tx('s3a'),`20 % × ${s3} = ${fmt(j3)}`],ans:tx('a3',{j:fmt(j3)})};
  const f4=pick([1,2]), b4=pick([30,40,50]);
  const q4={q:tx('q4',{f:f4,b:b4}),steps:[tx('s4a',{f:f4}),tx('s4b',{b:b4})],ans:tx('a4')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{}; let prev=0, gotS=false;
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=raw.slice(prev,n.at); prev=n.at+String(n.v).length;
    if(a[0]==='%'){ setP('k',n.v); n.kind='used'; return; }
    if(n.kind&&n.kind!=='mass') return;
    const v=n.kind==='mass'?n.v*n.f:n.v, add=x.has(b.slice(-24),K.addw)||x.has(a.split(/[,;]/)[0].slice(0,24),K.addw);
    if(add||gotS) setP('d',v); else { setP('S',v); gotS=true; } n.kind='used'; }); },
tests:[
  ["en","tasting juice with a blocked nose: 4 spoons of mango, add 1 more spoon, Weber fraction 50 %","nose",{"S":4,"d":1,"k":50}],
  ["en","perfume testing at the shop: 6 sprays, add 1 more spray, can the nose tell?","perfume",{"S":6,"d":1}],
  ["en","salt in dal at the school canteen: 4 pinches of salt, add 1 more pinch, taste 20 %","salt",{"S":4,"d":1,"k":20}],
  ["en","sense of touch at the gym: holding 10 kg, add 1 kg more, just noticeable difference 8 %","weight",{"S":10,"d":1,"k":8}],
  ["es","probar zumo con la nariz tapada: 4 cucharadas de mango, añade 1 más, 50 %","nose",{"S":4,"d":1,"k":50}],
  ["es","sentido del tacto con pesas en el gimnasio: 10 kg, añade 1 kg más, 8 %","weight",{"S":10,"d":1,"k":8}],
  ["hi","बंद नाक से स्वाद: 4 चम्मच आम, 1 चम्मच और डालें, 50 %","nose",{"S":4,"d":1,"k":50}],
  ["hi","कैंटीन की दाल में नमक का स्वाद: 4 चुटकी, 1 चुटकी और","salt",{"S":4,"d":1}],
  ["te","ముక్కు మూసుకుపోయి రుచి చూడటం: 4 చెంచాలు, మరో 1 చెంచా, 50 %","nose",{"S":4,"d":1,"k":50}],
  ["te","పరిమళ ద్రవ్యం వాసన దుకాణంలో: 6 స్ప్రేలు, మరో 1","perfume",{"S":6,"d":1}],
  ["ta","உடற்பயிற்சிக் கூடத்தில் தொடு உணர்வு: 10 கிலோ, கூடுதல் 1 கிலோ, 8 %","weight",{"S":10,"d":1,"k":8}],
  ["ta","வாசனை திரவியக் கடையில் மூக்கு உணரும் மணம்: 6 முறை தெளிப்பு, மேலும் 1","perfume",{"S":6,"d":1}],
  ["kn","ಸಾರಿನಲ್ಲಿ ಉಪ್ಪಿನ ರುಚಿ: 4 ಚಿಟಿಕೆ, ಇನ್ನೂ 1 ಚಿಟಿಕೆ, 20 %","salt",{"S":4,"d":1,"k":20}],
  ["kn","ಮೂಗು ಕಟ್ಟಿದಾಗ ರುಚಿ: 4 ಚಮಚ, ಇನ್ನೂ 1 ಚಮಚ","nose",{"S":4,"d":1}]
],
i18n:{
 en:{
  "sw.u1.nose":"spoon","sw.u1.perfume":"spray","sw.u1.salt":"pinch","sw.u1.weight":"kg","sw.add.nose":"With a blocked nose (food tastes flat), you taste a drink with {S} of sugar. Then {d} more is stirred in. Will you notice?","sw.add.perfume1":"At a shop you smell {S} of perfume on a card. Then {d} more is sprayed. Will you notice?","sw.add.perfume":"At a shop you smell {S} of perfume on a card. Then {d} more are sprayed. Will you notice?","sw.add.salt":"The canteen dal has {S} of salt. Then {d} more is added. Will you notice?","sw.add.weight":"At the gym you hold {S}. Then {d} more is added. Will you notice?","sw.none.nose":"With a blocked nose (food tastes flat), you taste a drink with {S} of sugar. Nothing is added yet.","sw.none.perfume":"At a shop you smell {S} of perfume on a card. Nothing is added yet.","sw.none.salt":"The canteen dal has {S} of salt. Nothing is added yet.","sw.none.weight":"At the gym you hold {S}. Nothing is added yet.","sw.org.tongue":"Your tongue sends signals to the brain.","sw.org.nose":"Your nose sends signals to the brain.","sw.org.skin":"Your skin and muscles send signals to the brain.","sw.frac":"The brain notices a change only if it is a big enough <b>fraction</b> (part) of what is already there. Here that part is {k} %.","sw.small":"Smallest change you can notice: {k} % of {s} = {k} ÷ 100 × {s} = <b>{j}</b>.","sw.same":"Nothing was added, so of course it feels <b>the same</b>.","sw.yes":"{dd} is at least {J}, so you <b>notice</b> it: it feels different.","sw.no":"{dd} is less than {J}, so you do <b>not</b> notice it: it feels the same. The more there is to start with, the bigger a change must be.","sw.tryYes":"Try it: raise the starting amount and watch the gold \"must pass this\" line climb until the change is missed.","sw.tryNo":"Try it: raise the \"amount added\" slider until the bar passes the gold \"must pass this\" line.",
  "name":"Sense Organs: Taste, Smell, Touch",
  "fsub":"the smallest change you can notice (ΔS) is a fixed fraction k of the amount already there (S): Weber's law",
  "idea":"Receptors in the tongue, nose and skin turn taste, smell, touch and temperature into nerve signals that the brain reads. The brain notices a change only when it is a big enough fraction of what is already there.",
  "p.S":"starting amount","p.d":"amount added","p.k":"Weber fraction",
  "u.nose":"spoons","u.perfume":"sprays","u.salt":"pinches","u.weight":"kg",
  "ex.nose":"🤧 Tasting with a blocked nose","ex.perfume":"🌸 Testing perfume at a shop","ex.salt":"🧂 Salt in the canteen dal","ex.weight":"🏋️ Feeling weights at the gym",
  "v.J":"smallest change you notice","v.res":"does the brain notice?",
  "t1":"Start {s} {u}, add {d} {u}. With a Weber fraction of {k} %, the smallest change you can notice is {k} % × {s} = {j} {u}.",
  "t2.yes":"{d} ≥ {j}: the change is noticed. The more there is to begin with, the bigger a change must be.",
  "t2.no":"{d} < {j}: the change goes unnoticed. About {j} {u} would have to be added.",
  "t3.nose":"With a blocked nose food tastes flat: the tongue senses only sweet, sour, salty, bitter and umami, and most of a food's flavour comes from smell. With a clear nose the fraction falls to about 20 %.",
  "t3.perfume":"Smell receptors tire (adapt): after a few sniffs a perfume seems weaker. Shops offer coffee beans or fresh air between testers.",
  "t3.salt":"Taste buds on the tongue sense salt. Extra salt is noticed only if it is a big enough part of what is already there: about a fifth.",
  "t3.weight":"Touch and pressure receptors in the skin feel the weight. Fingertips have the most touch receptors, which is why Braille is read with them; the skin also has separate hot and cold receptors.",
  "t4":"Ask: why do you notice one candle lit in a dark room but not in bright daylight? (The same change is a much smaller fraction of the light already there.)",
  "c.set.nose":"Kitchen: blocked nose","c.set.perfume":"Perfume shop","c.set.salt":"School canteen","c.set.weight":"Gym",
  "c.same":"feels the same","c.diff":"feels different","c.rec":"receptors","c.nerve":"nerve","c.before":"before","c.after":"after","c.jnd":"must pass this: +{j}",
  "q1":"On the board: {s} {u} to start, {d} {u} added, Weber fraction {k} %. Will the change be noticed?",
  "s1a":"Smallest change noticed = {k} % × {s} = {j} {u}",
  "a1.yes":"Yes: the change is more than {j} {u}","a1.no":"No: it needs at least {j} {u}",
  "q2":"Holding {s} kg, a person notices a change of about {k} %. What is the smallest extra mass they can feel?",
  "s2a":"Smallest change = Weber fraction × amount held",
  "a2":"{j} kg",
  "q3":"A glass of water has {s} spoons of sugar. Sweetness changes are noticed at about 20 %. How many spoons must be added before it tastes sweeter?",
  "s3a":"Smallest change = 20 % of the sugar already there",
  "a3":"{j} spoons",
  "q4":"Braille dots are 2.5 mm apart. Two touches feel separate only if they are farther apart than the two-point threshold: {f} mm on a fingertip, {b} mm on the back. Where can two dots be felt?",
  "s4a":"Fingertip: 2.5 mm ≥ {f} mm, so two dots",
  "s4b":"Back: 2.5 mm < {b} mm, so they feel like one",
  "a4":"Only on the fingertip"
 },
 es:{
  "sw.u1.nose":"cucharada","sw.u1.perfume":"pulverización","sw.u1.salt":"pizca","sw.u1.weight":"kg","sw.add.nose":"Con la nariz tapada (la comida sabe sosa), pruebas una bebida con {S} de azúcar. Luego se añade más: {d}. ¿Lo notarás?","sw.add.perfume1":"En una tienda hueles {S} de perfume en una tarjeta. Luego se echa más: {d}. ¿Lo notarás?","sw.add.perfume":"En una tienda hueles {S} de perfume en una tarjeta. Luego se echa más: {d}. ¿Lo notarás?","sw.add.salt":"El guiso del comedor tiene {S} de sal. Luego se añade más: {d}. ¿Lo notarás?","sw.add.weight":"En el gimnasio sostienes {S}. Luego se añade más peso: {d}. ¿Lo notarás?","sw.none.nose":"Con la nariz tapada (la comida sabe sosa), pruebas una bebida con {S} de azúcar. Todavía no se añade nada.","sw.none.perfume":"En una tienda hueles {S} de perfume en una tarjeta. Todavía no se añade nada.","sw.none.salt":"El guiso del comedor tiene {S} de sal. Todavía no se añade nada.","sw.none.weight":"En el gimnasio sostienes {S}. Todavía no se añade nada.","sw.org.tongue":"Tu lengua envía señales al cerebro.","sw.org.nose":"Tu nariz envía señales al cerebro.","sw.org.skin":"Tu piel y tus músculos envían señales al cerebro.","sw.frac":"El cerebro solo nota un cambio si es una <b>fracción</b> (parte) suficientemente grande de lo que ya hay. Aquí esa parte es el {k} %.","sw.small":"El cambio más pequeño que puedes notar: {k} % de {s} = {k} ÷ 100 × {s} = <b>{j}</b>.","sw.same":"No se añadió nada, así que claro que se siente <b>igual</b>.","sw.yes":"{dd} es al menos {J}, así que lo <b>notas</b>: se siente distinto.","sw.no":"{dd} es menos que {J}, así que <b>no</b> lo notas: se siente igual. Cuanto más hay al principio, más grande tiene que ser el cambio.","sw.tryYes":"Pruébalo: sube la cantidad inicial y mira cómo la línea dorada \"debe superar esto\" sube hasta que el cambio ya no se nota.","sw.tryNo":"Pruébalo: sube el control \"cantidad añadida\" hasta que la barra pase la línea dorada \"debe superar esto\".",
  "name":"Los órganos de los sentidos: gusto, olfato, tacto",
  "fsub":"el menor cambio que notas (ΔS) es una fracción fija k de la cantidad que ya hay (S): ley de Weber",
  "idea":"Los receptores de la lengua, la nariz y la piel convierten el gusto, el olor, el tacto y la temperatura en señales nerviosas que lee el cerebro. El cerebro nota un cambio solo si es una fracción bastante grande de lo que ya hay.",
  "p.S":"cantidad inicial","p.d":"cantidad añadida","p.k":"fracción de Weber",
  "u.nose":"cucharadas","u.perfume":"pulverizaciones","u.salt":"pizcas","u.weight":"kg",
  "ex.nose":"🤧 Probar con la nariz tapada","ex.perfume":"🌸 Probar perfume en una tienda","ex.salt":"🧂 La sal del guiso del comedor","ex.weight":"🏋️ Sentir las pesas en el gimnasio",
  "v.J":"menor cambio que notas","v.res":"¿lo nota el cerebro?",
  "t1":"Empiezas con {s} {u} y añades {d} {u}. Con una fracción de Weber del {k} %, el menor cambio que puedes notar es {k} % × {s} = {j} {u}.",
  "t2.yes":"{d} ≥ {j}: el cambio se nota. Cuanto más hay al principio, mayor debe ser el cambio.",
  "t2.no":"{d} < {j}: el cambio pasa desapercibido. Habría que añadir unas {j} {u}.",
  "t3.nose":"Con la nariz tapada la comida sabe sosa: la lengua solo percibe dulce, ácido, salado, amargo y umami, y casi todo el sabor de un alimento viene del olfato. Con la nariz despejada la fracción baja a un 20 %.",
  "t3.perfume":"Los receptores del olfato se cansan (se adaptan): tras unas cuantas inspiraciones un perfume parece más débil. Las tiendas ofrecen granos de café o aire fresco entre muestras.",
  "t3.salt":"Las papilas gustativas de la lengua perciben la sal. La sal extra solo se nota si es una parte bastante grande de la que ya hay: más o menos una quinta parte.",
  "t3.weight":"Los receptores de tacto y presión de la piel sienten el peso. Las yemas de los dedos tienen más receptores del tacto, por eso el braille se lee con ellas; la piel también tiene receptores separados de calor y de frío.",
  "t4":"Pregunta: ¿por qué notas una vela encendida en un cuarto oscuro pero no a plena luz del día? (El mismo cambio es una fracción mucho menor de la luz que ya hay).",
  "c.set.nose":"Cocina: nariz tapada","c.set.perfume":"Perfumería","c.set.salt":"Comedor escolar","c.set.weight":"Gimnasio",
  "c.same":"se siente igual","c.diff":"se siente distinto","c.rec":"receptores","c.nerve":"nervio","c.before":"antes","c.after":"después","c.jnd":"debe superar esto: +{j}",
  "q1":"En la pizarra: {s} {u} al principio, se añaden {d} {u}, fracción de Weber {k} %. ¿Se notará el cambio?",
  "s1a":"Menor cambio que se nota = {k} % × {s} = {j} {u}",
  "a1.yes":"Sí: el cambio supera {j} {u}","a1.no":"No: hacen falta al menos {j} {u}",
  "q2":"Una persona que sostiene {s} kg nota un cambio de un {k} %, más o menos. ¿Cuál es la menor masa extra que puede sentir?",
  "s2a":"Menor cambio = fracción de Weber × cantidad sostenida",
  "a2":"{j} kg",
  "q3":"Un vaso de agua tiene {s} cucharadas de azúcar. Los cambios de dulzor se notan a partir de un 20 %. ¿Cuántas cucharadas hay que añadir para que sepa más dulce?",
  "s3a":"Menor cambio = 20 % del azúcar que ya hay",
  "a3":"{j} cucharadas",
  "q4":"Los puntos del braille están a 2.5 mm. Dos toques se sienten separados solo si están más lejos que el umbral de dos puntos: {f} mm en la yema del dedo, {b} mm en la espalda. ¿Dónde se sienten dos puntos?",
  "s4a":"Yema del dedo: 2.5 mm ≥ {f} mm, así que dos puntos",
  "s4b":"Espalda: 2.5 mm < {b} mm, así que se sienten como uno",
  "a4":"Solo en la yema del dedo"
 },
 hi:{
  "sw.u1.nose":"चम्मच","sw.u1.perfume":"फुहार","sw.u1.salt":"चुटकी","sw.u1.weight":"kg","sw.add.nose":"बंद नाक के साथ (खाना फीका लगता है) आप {S} चीनी वाला एक पेय चखते हैं। फिर उसमें {d} और घोली जाती है। क्या आपको पता चलेगा?","sw.add.perfume1":"दुकान पर आप एक कार्ड पर इत्र की {S} सूँघते हैं। फिर {d} और छिड़की जाती है। क्या आपको पता चलेगा?","sw.add.perfume":"दुकान पर आप एक कार्ड पर इत्र की {S} सूँघते हैं। फिर {d} और छिड़की जाती हैं। क्या आपको पता चलेगा?","sw.add.salt":"कैंटीन की दाल में {S} नमक है। फिर {d} और डाला जाता है। क्या आपको पता चलेगा?","sw.add.weight":"व्यायामशाला में आप {S} वज़न उठाए हुए हैं। फिर {d} और जोड़ा जाता है। क्या आपको पता चलेगा?","sw.none.nose":"बंद नाक के साथ (खाना फीका लगता है) आप {S} चीनी वाला एक पेय चखते हैं। अभी कुछ नहीं जोड़ा गया है।","sw.none.perfume":"दुकान पर आप एक कार्ड पर इत्र की {S} सूँघते हैं। अभी कुछ नहीं जोड़ा गया है।","sw.none.salt":"कैंटीन की दाल में {S} नमक है। अभी कुछ नहीं जोड़ा गया है।","sw.none.weight":"व्यायामशाला में आप {S} वज़न उठाए हुए हैं। अभी कुछ नहीं जोड़ा गया है।","sw.org.tongue":"आपकी जीभ मस्तिष्क को संकेत भेजती है।","sw.org.nose":"आपकी नाक मस्तिष्क को संकेत भेजती है।","sw.org.skin":"आपकी त्वचा और मांसपेशियाँ मस्तिष्क को संकेत भेजती हैं।","sw.frac":"मस्तिष्क किसी बदलाव को तभी पहचानता है जब वह पहले से मौजूद मात्रा का काफ़ी बड़ा <b>भाग</b> (हिस्सा) हो। यहाँ वह भाग {k} % है।","sw.small":"सबसे छोटा बदलाव जो आप पहचान सकते हैं: {s} का {k} % = {k} ÷ 100 × {s} = <b>{j}</b>।","sw.same":"कुछ नहीं जोड़ा गया, इसलिए स्वाभाविक है कि यह <b>एक जैसा</b> लगता है।","sw.yes":"{dd} कम से कम {J} है, इसलिए आप इसे <b>पहचान लेते हैं</b>: यह अलग लगता है।","sw.no":"{dd} तो {J} से कम है, इसलिए आप इसे <b>नहीं</b> पहचानते: यह एक जैसा लगता है। शुरुआत में जितना ज़्यादा हो, बदलाव उतना ही बड़ा होना चाहिए।","sw.tryYes":"करके देखिए: शुरुआती मात्रा बढ़ाइए और सुनहरी \"इसे पार करना होगा\" रेखा को तब तक ऊपर चढ़ते देखिए जब तक बदलाव पकड़ में न आए।","sw.tryNo":"करके देखिए: \"जोड़ी गई मात्रा\" स्लाइडर तब तक बढ़ाइए जब तक पट्टी सुनहरी \"इसे पार करना होगा\" रेखा को पार न कर ले।",
  "name":"ज्ञानेंद्रियाँ: स्वाद, गंध, स्पर्श",
  "fsub":"सबसे छोटा बदलाव जो महसूस होता है (ΔS), पहले से मौजूद मात्रा (S) का एक निश्चित भाग k होता है: वेबर का नियम",
  "idea":"जीभ, नाक और त्वचा के ग्राही स्वाद, गंध, स्पर्श और तापमान को तंत्रिका संकेतों में बदलते हैं, जिन्हें मस्तिष्क पढ़ता है। मस्तिष्क बदलाव तभी पहचानता है जब वह पहले से मौजूद मात्रा का काफ़ी बड़ा भाग हो।",
  "p.S":"शुरुआती मात्रा","p.d":"जोड़ी गई मात्रा","p.k":"वेबर भाग",
  "u.nose":"चम्मच","u.perfume":"फुहार","u.salt":"चुटकी","u.weight":"kg",
  "ex.nose":"🤧 बंद नाक से स्वाद","ex.perfume":"🌸 दुकान पर इत्र परखना","ex.salt":"🧂 कैंटीन की दाल में नमक","ex.weight":"🏋️ व्यायामशाला में वज़न महसूस करना",
  "v.J":"सबसे छोटा महसूस होने वाला बदलाव","v.res":"क्या मस्तिष्क पहचानता है?",
  "t1":"शुरुआत {s} {u}, जोड़ा {d} {u}। {k} % वेबर भाग के साथ सबसे छोटा महसूस होने वाला बदलाव {k} % × {s} = {j} {u} है।",
  "t2.yes":"{d} ≥ {j}: बदलाव महसूस होता है। शुरुआत में जितना अधिक हो, बदलाव भी उतना बड़ा होना चाहिए।",
  "t2.no":"{d} < {j}: बदलाव महसूस नहीं होता। लगभग {j} {u} जोड़ना पड़ेगा।",
  "t3.nose":"बंद नाक से खाना फीका लगता है: जीभ केवल मीठा, खट्टा, नमकीन, कड़वा और उमामी पहचानती है, और भोजन का अधिकतर ज़ायका गंध से आता है। नाक खुली हो तो यह भाग लगभग 20 % रह जाता है।",
  "t3.perfume":"गंध के ग्राही थक जाते हैं (अनुकूलन): कुछ बार सूँघने के बाद इत्र हल्का लगने लगता है। दुकानें बीच-बीच में कॉफ़ी के दाने या ताज़ी हवा देती हैं।",
  "t3.salt":"जीभ की स्वाद कलिकाएँ नमक पहचानती हैं। अतिरिक्त नमक तभी महसूस होता है जब वह पहले से मौजूद नमक का काफ़ी बड़ा भाग हो: लगभग पाँचवाँ भाग।",
  "t3.weight":"त्वचा के स्पर्श और दाब ग्राही वज़न महसूस करते हैं। उँगलियों के पोरों में सबसे अधिक स्पर्श ग्राही होते हैं, इसीलिए ब्रेल उनसे पढ़ी जाती है; त्वचा में गर्मी और ठंड के ग्राही भी अलग-अलग होते हैं।",
  "t4":"पूछिए: अँधेरे कमरे में एक मोमबत्ती जलाना क्यों दिखता है पर तेज़ धूप में नहीं? (वही बदलाव पहले से मौजूद रोशनी का बहुत छोटा भाग है।)",
  "c.set.nose":"रसोई: बंद नाक","c.set.perfume":"इत्र की दुकान","c.set.salt":"स्कूल कैंटीन","c.set.weight":"व्यायामशाला",
  "c.same":"एक जैसा लगता है","c.diff":"अलग लगता है","c.rec":"ग्राही","c.nerve":"तंत्रिका","c.before":"पहले","c.after":"बाद में","c.jnd":"इसे पार करना होगा: +{j}",
  "q1":"बोर्ड पर: शुरुआत में {s} {u}, {d} {u} जोड़ा गया, वेबर भाग {k} %। क्या बदलाव महसूस होगा?",
  "s1a":"सबसे छोटा महसूस होने वाला बदलाव = {k} % × {s} = {j} {u}",
  "a1.yes":"हाँ: बदलाव {j} {u} से अधिक है","a1.no":"नहीं: कम से कम {j} {u} चाहिए",
  "q2":"{s} kg पकड़े हुए व्यक्ति को लगभग {k} % का बदलाव महसूस होता है। वह सबसे कम कितना अतिरिक्त द्रव्यमान महसूस कर सकता है?",
  "s2a":"सबसे छोटा बदलाव = वेबर भाग × पकड़ी गई मात्रा",
  "a2":"{j} kg",
  "q3":"एक गिलास पानी में {s} चम्मच चीनी है। मिठास का बदलाव लगभग 20 % पर महसूस होता है। ज़्यादा मीठा लगने के लिए कितने चम्मच और डालने होंगे?",
  "s3a":"सबसे छोटा बदलाव = पहले से मौजूद चीनी का 20 %",
  "a3":"{j} चम्मच",
  "q4":"ब्रेल के बिंदु 2.5 mm दूर होते हैं। दो स्पर्श तभी अलग लगते हैं जब वे द्वि-बिंदु सीमा से अधिक दूर हों: उँगली के पोर पर {f} mm, पीठ पर {b} mm। दो बिंदु कहाँ महसूस होंगे?",
  "s4a":"उँगली का पोर: 2.5 mm ≥ {f} mm, इसलिए दो बिंदु",
  "s4b":"पीठ: 2.5 mm < {b} mm, इसलिए एक जैसे लगते हैं",
  "a4":"केवल उँगली के पोर पर"
 },
 te:{
  "sw.u1.nose":"చెంచా","sw.u1.perfume":"స్ప్రే","sw.u1.salt":"చిటికె","sw.u1.weight":"kg","sw.add.nose":"ముక్కు మూసుకుపోయినప్పుడు (ఆహారం చప్పగా అనిపిస్తుంది) మీరు {S} చక్కెర కలిపిన ఒక పానీయాన్ని రుచి చూస్తారు. తర్వాత అదనంగా కలిపేది: {d}. మీకు తేడా తెలుస్తుందా?","sw.add.perfume1":"దుకాణంలో ఒక కార్డు మీద చల్లిన పరిమళ ద్రవ్యాన్ని మీరు వాసన చూస్తారు: {S}. తర్వాత అదనంగా చల్లేది: {d}. మీకు తేడా తెలుస్తుందా?","sw.add.perfume":"దుకాణంలో ఒక కార్డు మీద చల్లిన పరిమళ ద్రవ్యాన్ని మీరు వాసన చూస్తారు: {S}. తర్వాత అదనంగా చల్లేది: {d}. మీకు తేడా తెలుస్తుందా?","sw.add.salt":"క్యాంటీన్ పప్పులో ఉన్న ఉప్పు: {S}. తర్వాత అదనంగా వేసేది: {d}. మీకు తేడా తెలుస్తుందా?","sw.add.weight":"వ్యాయామశాలలో మీరు పట్టుకున్న బరువు: {S}. తర్వాత అదనంగా చేర్చేది: {d}. మీకు తేడా తెలుస్తుందా?","sw.none.nose":"ముక్కు మూసుకుపోయినప్పుడు (ఆహారం చప్పగా అనిపిస్తుంది) మీరు {S} చక్కెర కలిపిన ఒక పానీయాన్ని రుచి చూస్తారు. ఇంకా ఏమీ కలపలేదు.","sw.none.perfume":"దుకాణంలో ఒక కార్డు మీద చల్లిన పరిమళ ద్రవ్యాన్ని మీరు వాసన చూస్తారు: {S}. ఇంకా ఏమీ కలపలేదు.","sw.none.salt":"క్యాంటీన్ పప్పులో ఉన్న ఉప్పు: {S}. ఇంకా ఏమీ కలపలేదు.","sw.none.weight":"వ్యాయామశాలలో మీరు పట్టుకున్న బరువు: {S}. ఇంకా ఏమీ కలపలేదు.","sw.org.tongue":"మీ నాలుక మెదడుకు సంకేతాలు పంపుతుంది.","sw.org.nose":"మీ ముక్కు మెదడుకు సంకేతాలు పంపుతుంది.","sw.org.skin":"మీ చర్మం, కండరాలు మెదడుకు సంకేతాలు పంపుతాయి.","sw.frac":"ఇప్పటికే ఉన్నదానిలో మార్పు తగినంత పెద్ద <b>భాగం</b> అయితేనే మెదడు దాన్ని గుర్తిస్తుంది. ఇక్కడ ఆ భాగం {k} %.","sw.small":"మీరు గుర్తించగల అతి చిన్న మార్పు: మొత్తం {s}, అందులో {k} % = {k} ÷ 100 × {s} = <b>{j}</b>.","sw.same":"ఏమీ కలపలేదు, కాబట్టి సహజంగానే <b>ఒకేలా</b> అనిపిస్తుంది.","sw.yes":"{dd} అనేది కనీసం {J}, కాబట్టి మీరు దాన్ని <b>గుర్తిస్తారు</b>: తేడా తెలుస్తుంది.","sw.no":"{dd} అనేది కావలసిన {J} పరిమాణం కంటే తక్కువ, కాబట్టి మీరు దాన్ని <b>గుర్తించరు</b>: ఒకేలా అనిపిస్తుంది. మొదట ఎంత ఎక్కువ ఉంటే, మార్పు అంత పెద్దగా ఉండాలి.","sw.tryYes":"ప్రయత్నించండి: మొదటి పరిమాణాన్ని పెంచి, బంగారు రంగు \"ఇది దాటాలి\" గీత పైకి ఎక్కి మార్పు తెలియకుండా పోవడం చూడండి.","sw.tryNo":"ప్రయత్నించండి: పట్టీ బంగారు రంగు \"ఇది దాటాలి\" గీతను దాటే వరకు \"కలిపిన పరిమాణం\" స్లైడర్‌ను పెంచండి.",
  "name":"జ్ఞానేంద్రియాలు: రుచి, వాసన, స్పర్శ",
  "fsub":"మనం గుర్తించగల అతి చిన్న మార్పు (ΔS), ఇప్పటికే ఉన్న పరిమాణం (S) లో ఒక స్థిర భాగం k: వెబర్ నియమం",
  "idea":"నాలుక, ముక్కు, చర్మంలోని గ్రాహకాలు రుచి, వాసన, స్పర్శ, ఉష్ణోగ్రతలను నాడీ సంకేతాలుగా మారుస్తాయి; వాటిని మెదడు చదువుతుంది. ఇప్పటికే ఉన్నదానిలో తగినంత పెద్ద భాగమైతేనే మెదడు మార్పును గుర్తిస్తుంది.",
  "p.S":"మొదటి పరిమాణం","p.d":"కలిపిన పరిమాణం","p.k":"వెబర్ భాగం",
  "u.nose":"చెంచాలు","u.perfume":"స్ప్రేలు","u.salt":"చిటికెలు","u.weight":"kg",
  "ex.nose":"🤧 ముక్కు మూసుకుపోయినప్పుడు రుచి","ex.perfume":"🌸 దుకాణంలో పరిమళ ద్రవ్యం పరీక్ష","ex.salt":"🧂 క్యాంటీన్ పప్పులో ఉప్పు","ex.weight":"🏋️ వ్యాయామశాలలో బరువు తెలియడం",
  "v.J":"గుర్తించగల అతి చిన్న మార్పు","v.res":"మెదడు గుర్తిస్తుందా?",
  "t1":"మొదట {s} {u}, కలిపింది {d} {u}. వెబర్ భాగం {k} % అయితే గుర్తించగల అతి చిన్న మార్పు {k} % × {s} = {j} {u}.",
  "t2.yes":"{d} ≥ {j}: మార్పు తెలుస్తుంది. మొదట ఎంత ఎక్కువ ఉంటే, మార్పు అంత పెద్దదిగా ఉండాలి.",
  "t2.no":"{d} < {j}: మార్పు తెలియదు. సుమారు {j} {u} కలపాలి.",
  "t3.nose":"ముక్కు మూసుకుపోతే ఆహారం చప్పగా అనిపిస్తుంది: నాలుక తీపి, పులుపు, ఉప్పు, చేదు, ఉమామి మాత్రమే గుర్తిస్తుంది, ఆహారపు రుచిలో ఎక్కువ భాగం వాసన నుంచే వస్తుంది. ముక్కు తెరిచి ఉంటే ఈ భాగం సుమారు 20 % కు తగ్గుతుంది.",
  "t3.perfume":"వాసన గ్రాహకాలు అలసిపోతాయి (అనుకూలనం): కొన్నిసార్లు వాసన చూశాక పరిమళం బలహీనంగా అనిపిస్తుంది. దుకాణాలు మధ్యలో కాఫీ గింజలు లేదా తాజా గాలి ఇస్తాయి.",
  "t3.salt":"నాలుకపై ఉన్న రుచి మొగ్గలు ఉప్పును గుర్తిస్తాయి. ఇప్పటికే ఉన్న ఉప్పులో తగినంత పెద్ద భాగమైతేనే అదనపు ఉప్పు తెలుస్తుంది: సుమారు ఐదో వంతు.",
  "t3.weight":"చర్మంలోని స్పర్శ, ఒత్తిడి గ్రాహకాలు బరువును గుర్తిస్తాయి. వేలికొనల్లో స్పర్శ గ్రాహకాలు అత్యధికం, అందుకే బ్రెయిలీని వాటితో చదువుతారు; చర్మంలో వేడి, చల్లదనాలకు వేర్వేరు గ్రాహకాలు కూడా ఉంటాయి.",
  "t4":"అడగండి: చీకటి గదిలో ఒక కొవ్వొత్తి వెలిగిస్తే తెలుస్తుంది కానీ పగటి ఎండలో ఎందుకు తెలియదు? (అదే మార్పు ఇప్పటికే ఉన్న వెలుగులో చాలా చిన్న భాగం.)",
  "c.set.nose":"వంటగది: మూసుకుపోయిన ముక్కు","c.set.perfume":"పరిమళ ద్రవ్యాల దుకాణం","c.set.salt":"బడి క్యాంటీన్","c.set.weight":"వ్యాయామశాల",
  "c.same":"ఒకేలా అనిపిస్తుంది","c.diff":"తేడా తెలుస్తుంది","c.rec":"గ్రాహకాలు","c.nerve":"నాడి","c.before":"ముందు","c.after":"తర్వాత","c.jnd":"ఇది దాటాలి: +{j}",
  "q1":"బోర్డుపై: మొదట {s} {u}, కలిపింది {d} {u}, వెబర్ భాగం {k} %. మార్పు తెలుస్తుందా?",
  "s1a":"గుర్తించగల అతి చిన్న మార్పు = {k} % × {s} = {j} {u}",
  "a1.yes":"అవును: మార్పు {j} {u} కంటే ఎక్కువ","a1.no":"లేదు: కనీసం {j} {u} కావాలి",
  "q2":"{s} kg పట్టుకున్న వ్యక్తి సుమారు {k} % మార్పును గుర్తిస్తారు. వారు గుర్తించగల అతి తక్కువ అదనపు ద్రవ్యరాశి ఎంత?",
  "s2a":"అతి చిన్న మార్పు = వెబర్ భాగం × పట్టుకున్న పరిమాణం",
  "a2":"{j} kg",
  "q3":"ఒక గ్లాసు నీటిలో {s} చెంచాల చక్కెర ఉంది. తీపిలో మార్పు సుమారు 20 % వద్ద తెలుస్తుంది. ఇంకా తీపిగా అనిపించాలంటే ఎన్ని చెంచాలు కలపాలి?",
  "s3a":"అతి చిన్న మార్పు = ఇప్పటికే ఉన్న చక్కెరలో 20 %",
  "a3":"{j} చెంచాలు",
  "q4":"బ్రెయిలీ చుక్కలు 2.5 mm దూరంలో ఉంటాయి. రెండు స్పర్శలు రెండు-బిందు పరిమితి కంటే దూరంగా ఉంటేనే వేర్వేరుగా తెలుస్తాయి: వేలికొనపై {f} mm, వీపుపై {b} mm. రెండు చుక్కలు ఎక్కడ తెలుస్తాయి?",
  "s4a":"వేలికొన: 2.5 mm ≥ {f} mm, కాబట్టి రెండు చుక్కలు",
  "s4b":"వీపు: 2.5 mm < {b} mm, కాబట్టి ఒకటిగా అనిపిస్తాయి",
  "a4":"వేలికొనపై మాత్రమే"
 },
 ta:{
  "sw.u1.nose":"கரண்டி","sw.u1.perfume":"தெளிப்பு","sw.u1.salt":"சிட்டிகை","sw.u1.weight":"kg","sw.add.nose":"மூக்கடைப்புடன் (உணவு சப்பென்று இருக்கும்) நீங்கள் ஒரு பானத்தைச் சுவைக்கிறீர்கள்; அதில் உள்ள சர்க்கரை: {S}. பிறகு கூடுதலாகக் கலக்கப்படுவது: {d}. உங்களுக்கு வேறுபாடு தெரியுமா?","sw.add.perfume1":"கடையில் ஓர் அட்டையில் உள்ள வாசனை திரவியத்தை முகர்கிறீர்கள்: {S}. பிறகு கூடுதலாகத் தெளிக்கப்படுவது: {d}. உங்களுக்கு வேறுபாடு தெரியுமா?","sw.add.perfume":"கடையில் ஓர் அட்டையில் உள்ள வாசனை திரவியத்தை முகர்கிறீர்கள்: {S}. பிறகு கூடுதலாகத் தெளிக்கப்படுவது: {d}. உங்களுக்கு வேறுபாடு தெரியுமா?","sw.add.salt":"சிற்றுண்டிச்சாலைப் பருப்பில் உள்ள உப்பு: {S}. பிறகு கூடுதலாகச் சேர்க்கப்படுவது: {d}. உங்களுக்கு வேறுபாடு தெரியுமா?","sw.add.weight":"உடற்பயிற்சிக் கூடத்தில் நீங்கள் பிடித்திருக்கும் எடை: {S}. பிறகு கூடுதலாகச் சேர்க்கப்படுவது: {d}. உங்களுக்கு வேறுபாடு தெரியுமா?","sw.none.nose":"மூக்கடைப்புடன் (உணவு சப்பென்று இருக்கும்) நீங்கள் ஒரு பானத்தைச் சுவைக்கிறீர்கள்; அதில் உள்ள சர்க்கரை: {S}. இன்னும் எதுவும் சேர்க்கப்படவில்லை.","sw.none.perfume":"கடையில் ஓர் அட்டையில் உள்ள வாசனை திரவியத்தை முகர்கிறீர்கள்: {S}. இன்னும் எதுவும் சேர்க்கப்படவில்லை.","sw.none.salt":"சிற்றுண்டிச்சாலைப் பருப்பில் உள்ள உப்பு: {S}. இன்னும் எதுவும் சேர்க்கப்படவில்லை.","sw.none.weight":"உடற்பயிற்சிக் கூடத்தில் நீங்கள் பிடித்திருக்கும் எடை: {S}. இன்னும் எதுவும் சேர்க்கப்படவில்லை.","sw.org.tongue":"உங்கள் நாக்கு மூளைக்குச் சமிக்ஞைகளை அனுப்புகிறது.","sw.org.nose":"உங்கள் மூக்கு மூளைக்குச் சமிக்ஞைகளை அனுப்புகிறது.","sw.org.skin":"உங்கள் தோலும் தசைகளும் மூளைக்குச் சமிக்ஞைகளை அனுப்புகின்றன.","sw.frac":"ஏற்கெனவே இருப்பதில் போதுமான அளவு பெரிய <b>பங்காக</b> இருந்தால் மட்டுமே மூளை ஒரு மாற்றத்தைக் கவனிக்கிறது. இங்கே அந்தப் பங்கு {k} %.","sw.small":"நீங்கள் உணரக்கூடிய மிகச் சிறிய மாற்றம்: மொத்தம் {s}, அதில் {k} % = {k} ÷ 100 × {s} = <b>{j}</b>.","sw.same":"எதுவும் சேர்க்கப்படவில்லை, எனவே இயல்பாகவே <b>ஒரே மாதிரி</b> உணர்வு.","sw.yes":"{dd} என்பது குறைந்தது {J}, எனவே நீங்கள் அதை <b>உணர்கிறீர்கள்</b>: வேறுபாடு தெரிகிறது.","sw.no":"{dd} என்பது தேவையான {J} அளவை விடக் குறைவு, எனவே நீங்கள் அதை <b>உணர்வதில்லை</b>: ஒரே மாதிரி உணர்வு. தொடக்கத்தில் எவ்வளவு அதிகம் இருக்கிறதோ, மாற்றம் அவ்வளவு பெரிதாக இருக்க வேண்டும்.","sw.tryYes":"முயன்று பாருங்கள்: தொடக்க அளவை உயர்த்தி, தங்க நிற \"இதைத் தாண்ட வேண்டும்\" கோடு மேலே ஏறி மாற்றம் தெரியாமல் போவதைப் பாருங்கள்.","sw.tryNo":"முயன்று பாருங்கள்: பட்டை தங்க நிற \"இதைத் தாண்ட வேண்டும்\" கோட்டைத் தாண்டும் வரை \"சேர்த்த அளவு\" நகர்த்தியை உயர்த்துங்கள்.",
  "name":"புலன் உறுப்புகள்: சுவை, மணம், தொடு உணர்வு",
  "fsub":"நாம் உணரக்கூடிய மிகச் சிறிய மாற்றம் (ΔS), ஏற்கெனவே உள்ள அளவின் (S) ஒரு நிலையான பங்கு k: வெபர் விதி",
  "idea":"நாக்கு, மூக்கு, தோலில் உள்ள ஏற்பிகள் சுவை, மணம், தொடுதல், வெப்பநிலையை நரம்புச் சமிக்ஞைகளாக மாற்றுகின்றன; அவற்றை மூளை படிக்கிறது. ஏற்கெனவே உள்ளதில் போதுமான பெரிய பங்காக இருந்தால் மட்டுமே மூளை மாற்றத்தை உணர்கிறது.",
  "p.S":"தொடக்க அளவு","p.d":"சேர்த்த அளவு","p.k":"வெபர் பங்கு",
  "u.nose":"கரண்டிகள்","u.perfume":"தெளிப்புகள்","u.salt":"சிட்டிகைகள்","u.weight":"kg",
  "ex.nose":"🤧 மூக்கடைப்புடன் சுவைத்தல்","ex.perfume":"🌸 கடையில் வாசனை திரவியம் சோதித்தல்","ex.salt":"🧂 சிற்றுண்டிச்சாலை பருப்பில் உப்பு","ex.weight":"🏋️ உடற்பயிற்சிக் கூடத்தில் எடை உணர்தல்",
  "v.J":"உணரக்கூடிய மிகச் சிறிய மாற்றம்","v.res":"மூளை உணருமா?",
  "t1":"தொடக்கம் {s} {u}, சேர்த்தது {d} {u}. வெபர் பங்கு {k} % என்றால் உணரக்கூடிய மிகச் சிறிய மாற்றம் {k} % × {s} = {j} {u}.",
  "t2.yes":"{d} ≥ {j}: மாற்றம் உணரப்படுகிறது. தொடக்கத்தில் எவ்வளவு அதிகமோ, மாற்றமும் அவ்வளவு பெரிதாக இருக்க வேண்டும்.",
  "t2.no":"{d} < {j}: மாற்றம் உணரப்படவில்லை. சுமார் {j} {u} சேர்க்க வேண்டும்.",
  "t3.nose":"மூக்கடைப்பு இருந்தால் உணவு சப்பென்று இருக்கும்: நாக்கு இனிப்பு, புளிப்பு, உப்பு, கசப்பு, உமாமி மட்டுமே உணர்கிறது; உணவின் சுவையில் பெரும்பகுதி மணத்திலிருந்தே வருகிறது. மூக்கு திறந்திருந்தால் இந்தப் பங்கு சுமார் 20 % ஆகக் குறைகிறது.",
  "t3.perfume":"மண ஏற்பிகள் களைப்படைகின்றன (தகவமைவு): சில முறை முகர்ந்த பின் வாசனை மங்கியதாகத் தோன்றும். கடைகள் இடையில் காபிக் கொட்டைகள் அல்லது புதிய காற்றைத் தருகின்றன.",
  "t3.salt":"நாக்கிலுள்ள சுவை மொட்டுகள் உப்பை உணர்கின்றன. ஏற்கெனவே உள்ள உப்பில் போதுமான பெரிய பங்காக இருந்தால் மட்டுமே கூடுதல் உப்பு தெரியும்: சுமார் ஐந்தில் ஒரு பங்கு.",
  "t3.weight":"தோலிலுள்ள தொடு, அழுத்த ஏற்பிகள் எடையை உணர்கின்றன. விரல் நுனிகளில் தொடு ஏற்பிகள் மிக அதிகம், அதனால்தான் பிரெய்லி அவற்றால் படிக்கப்படுகிறது; தோலில் வெப்பத்துக்கும் குளிருக்கும் தனித்தனி ஏற்பிகளும் உள்ளன.",
  "t4":"கேளுங்கள்: இருட்டு அறையில் ஒரு மெழுகுவர்த்தி ஏற்றினால் தெரிகிறது, ஆனால் பகல் வெயிலில் ஏன் தெரிவதில்லை? (அதே மாற்றம் ஏற்கெனவே உள்ள ஒளியில் மிகச் சிறிய பங்கு.)",
  "c.set.nose":"சமையலறை: மூக்கடைப்பு","c.set.perfume":"வாசனை திரவியக் கடை","c.set.salt":"பள்ளிச் சிற்றுண்டிச்சாலை","c.set.weight":"உடற்பயிற்சிக் கூடம்",
  "c.same":"ஒரே மாதிரி உணர்வு","c.diff":"வேறுபாடு தெரிகிறது","c.rec":"ஏற்பிகள்","c.nerve":"நரம்பு","c.before":"முன்","c.after":"பின்","c.jnd":"இதைத் தாண்ட வேண்டும்: +{j}",
  "q1":"பலகையில்: தொடக்கத்தில் {s} {u}, சேர்த்தது {d} {u}, வெபர் பங்கு {k} %. மாற்றம் உணரப்படுமா?",
  "s1a":"உணரக்கூடிய மிகச் சிறிய மாற்றம் = {k} % × {s} = {j} {u}",
  "a1.yes":"ஆம்: மாற்றம் {j} {u} ஐ விட அதிகம்","a1.no":"இல்லை: குறைந்தது {j} {u} தேவை",
  "q2":"{s} kg பிடித்திருக்கும் ஒருவர் சுமார் {k} % மாற்றத்தை உணர்கிறார். அவர் உணரக்கூடிய மிகக் குறைந்த கூடுதல் நிறை என்ன?",
  "s2a":"மிகச் சிறிய மாற்றம் = வெபர் பங்கு × பிடித்துள்ள அளவு",
  "a2":"{j} kg",
  "q3":"ஒரு டம்ளர் நீரில் {s} கரண்டி சர்க்கரை உள்ளது. இனிப்பு மாற்றம் சுமார் 20 % இல் உணரப்படுகிறது. இன்னும் இனிப்பாகத் தெரிய எத்தனை கரண்டி சேர்க்க வேண்டும்?",
  "s3a":"மிகச் சிறிய மாற்றம் = ஏற்கெனவே உள்ள சர்க்கரையின் 20 %",
  "a3":"{j} கரண்டிகள்",
  "q4":"பிரெய்லி புள்ளிகள் 2.5 mm இடைவெளியில் உள்ளன. இரு தொடுதல்கள் இரு-புள்ளி வரம்பை விட அதிகத் தொலைவில் இருந்தால் மட்டுமே தனித்தனியாகத் தெரியும்: விரல் நுனியில் {f} mm, முதுகில் {b} mm. இரண்டு புள்ளிகள் எங்கே உணரப்படும்?",
  "s4a":"விரல் நுனி: 2.5 mm ≥ {f} mm, எனவே இரண்டு புள்ளிகள்",
  "s4b":"முதுகு: 2.5 mm < {b} mm, எனவே ஒன்றாகத் தெரியும்",
  "a4":"விரல் நுனியில் மட்டும்"
 },
 kn:{
  "sw.u1.nose":"ಚಮಚ","sw.u1.perfume":"ಸಿಂಪಡಣೆ","sw.u1.salt":"ಚಿಟಿಕೆ","sw.u1.weight":"kg","sw.add.nose":"ಮೂಗು ಕಟ್ಟಿದಾಗ (ಆಹಾರ ಸಪ್ಪೆ ಅನಿಸುತ್ತದೆ) ನೀವು ಒಂದು ಪಾನೀಯದ ರುಚಿ ನೋಡುತ್ತೀರಿ; ಅದರಲ್ಲಿರುವ ಸಕ್ಕರೆ: {S}. ನಂತರ ಹೆಚ್ಚುವರಿಯಾಗಿ ಬೆರೆಸುವುದು: {d}. ನಿಮಗೆ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?","sw.add.perfume1":"ಅಂಗಡಿಯಲ್ಲಿ ಒಂದು ಕಾರ್ಡಿನ ಮೇಲಿನ ಸುಗಂಧ ದ್ರವ್ಯವನ್ನು ನೀವು ಮೂಸುತ್ತೀರಿ: {S}. ನಂತರ ಹೆಚ್ಚುವರಿಯಾಗಿ ಸಿಂಪಡಿಸುವುದು: {d}. ನಿಮಗೆ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?","sw.add.perfume":"ಅಂಗಡಿಯಲ್ಲಿ ಒಂದು ಕಾರ್ಡಿನ ಮೇಲಿನ ಸುಗಂಧ ದ್ರವ್ಯವನ್ನು ನೀವು ಮೂಸುತ್ತೀರಿ: {S}. ನಂತರ ಹೆಚ್ಚುವರಿಯಾಗಿ ಸಿಂಪಡಿಸುವುದು: {d}. ನಿಮಗೆ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?","sw.add.salt":"ಕ್ಯಾಂಟೀನ್ ಸಾರಿನಲ್ಲಿರುವ ಉಪ್ಪು: {S}. ನಂತರ ಹೆಚ್ಚುವರಿಯಾಗಿ ಸೇರಿಸುವುದು: {d}. ನಿಮಗೆ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?","sw.add.weight":"ವ್ಯಾಯಾಮಶಾಲೆಯಲ್ಲಿ ನೀವು ಹಿಡಿದಿರುವ ತೂಕ: {S}. ನಂತರ ಹೆಚ್ಚುವರಿಯಾಗಿ ಸೇರಿಸುವುದು: {d}. ನಿಮಗೆ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?","sw.none.nose":"ಮೂಗು ಕಟ್ಟಿದಾಗ (ಆಹಾರ ಸಪ್ಪೆ ಅನಿಸುತ್ತದೆ) ನೀವು ಒಂದು ಪಾನೀಯದ ರುಚಿ ನೋಡುತ್ತೀರಿ; ಅದರಲ್ಲಿರುವ ಸಕ್ಕರೆ: {S}. ಇನ್ನೂ ಏನನ್ನೂ ಸೇರಿಸಿಲ್ಲ.","sw.none.perfume":"ಅಂಗಡಿಯಲ್ಲಿ ಒಂದು ಕಾರ್ಡಿನ ಮೇಲಿನ ಸುಗಂಧ ದ್ರವ್ಯವನ್ನು ನೀವು ಮೂಸುತ್ತೀರಿ: {S}. ಇನ್ನೂ ಏನನ್ನೂ ಸೇರಿಸಿಲ್ಲ.","sw.none.salt":"ಕ್ಯಾಂಟೀನ್ ಸಾರಿನಲ್ಲಿರುವ ಉಪ್ಪು: {S}. ಇನ್ನೂ ಏನನ್ನೂ ಸೇರಿಸಿಲ್ಲ.","sw.none.weight":"ವ್ಯಾಯಾಮಶಾಲೆಯಲ್ಲಿ ನೀವು ಹಿಡಿದಿರುವ ತೂಕ: {S}. ಇನ್ನೂ ಏನನ್ನೂ ಸೇರಿಸಿಲ್ಲ.","sw.org.tongue":"ನಿಮ್ಮ ನಾಲಿಗೆ ಮಿದುಳಿಗೆ ಸಂಕೇತಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ.","sw.org.nose":"ನಿಮ್ಮ ಮೂಗು ಮಿದುಳಿಗೆ ಸಂಕೇತಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ.","sw.org.skin":"ನಿಮ್ಮ ಚರ್ಮ ಮತ್ತು ಸ್ನಾಯುಗಳು ಮಿದುಳಿಗೆ ಸಂಕೇತಗಳನ್ನು ಕಳುಹಿಸುತ್ತವೆ.","sw.frac":"ಈಗಾಗಲೇ ಇರುವುದರಲ್ಲಿ ಬದಲಾವಣೆ ಸಾಕಷ್ಟು ದೊಡ್ಡ <b>ಭಾಗ</b> ಆಗಿದ್ದರೆ ಮಾತ್ರ ಮಿದುಳು ಅದನ್ನು ಗಮನಿಸುತ್ತದೆ. ಇಲ್ಲಿ ಆ ಭಾಗ {k} %.","sw.small":"ನೀವು ಗಮನಿಸಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ: ಒಟ್ಟು {s}, ಅದರಲ್ಲಿ {k} % = {k} ÷ 100 × {s} = <b>{j}</b>.","sw.same":"ಏನನ್ನೂ ಸೇರಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಹಜವಾಗಿಯೇ <b>ಒಂದೇ ರೀತಿ</b> ಅನಿಸುತ್ತದೆ.","sw.yes":"{dd} ಎಂಬುದು ಕನಿಷ್ಠ {J}, ಆದ್ದರಿಂದ ನೀವು ಅದನ್ನು <b>ಗಮನಿಸುತ್ತೀರಿ</b>: ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆ.","sw.no":"{dd} ಎಂಬುದು ಬೇಕಾದ {J} ಪ್ರಮಾಣಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ನೀವು ಅದನ್ನು <b>ಗಮನಿಸುವುದಿಲ್ಲ</b>: ಒಂದೇ ರೀತಿ ಅನಿಸುತ್ತದೆ. ಆರಂಭದಲ್ಲಿ ಎಷ್ಟು ಹೆಚ್ಚು ಇರುತ್ತದೋ, ಬದಲಾವಣೆ ಅಷ್ಟು ದೊಡ್ಡದಾಗಿರಬೇಕು.","sw.tryYes":"ಪ್ರಯತ್ನಿಸಿ: ಆರಂಭದ ಪ್ರಮಾಣವನ್ನು ಏರಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ \"ಇದನ್ನು ದಾಟಬೇಕು\" ಗೆರೆ ಮೇಲೇರಿ ಬದಲಾವಣೆ ಗೊತ್ತಾಗದೆ ಹೋಗುವುದನ್ನು ನೋಡಿ.","sw.tryNo":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿ ಚಿನ್ನದ ಬಣ್ಣದ \"ಇದನ್ನು ದಾಟಬೇಕು\" ಗೆರೆಯನ್ನು ದಾಟುವವರೆಗೆ \"ಸೇರಿಸಿದ ಪ್ರಮಾಣ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಏರಿಸಿ.",
  "name":"ಜ್ಞಾನೇಂದ್ರಿಯಗಳು: ರುಚಿ, ವಾಸನೆ, ಸ್ಪರ್ಶ",
  "fsub":"ನಾವು ಗ್ರಹಿಸಬಲ್ಲ ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ (ΔS), ಈಗಾಗಲೇ ಇರುವ ಪ್ರಮಾಣದ (S) ಒಂದು ಸ್ಥಿರ ಭಾಗ k: ವೆಬರ್ ನಿಯಮ",
  "idea":"ನಾಲಿಗೆ, ಮೂಗು ಮತ್ತು ಚರ್ಮದ ಗ್ರಾಹಕಗಳು ರುಚಿ, ವಾಸನೆ, ಸ್ಪರ್ಶ ಮತ್ತು ತಾಪವನ್ನು ನರ ಸಂಕೇತಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ; ಅವನ್ನು ಮಿದುಳು ಓದುತ್ತದೆ. ಈಗಾಗಲೇ ಇರುವುದರ ಸಾಕಷ್ಟು ದೊಡ್ಡ ಭಾಗವಾದಾಗ ಮಾತ್ರ ಮಿದುಳು ಬದಲಾವಣೆಯನ್ನು ಗುರುತಿಸುತ್ತದೆ.",
  "p.S":"ಆರಂಭದ ಪ್ರಮಾಣ","p.d":"ಸೇರಿಸಿದ ಪ್ರಮಾಣ","p.k":"ವೆಬರ್ ಭಾಗ",
  "u.nose":"ಚಮಚ","u.perfume":"ಸಿಂಪಡಣೆ","u.salt":"ಚಿಟಿಕೆ","u.weight":"kg",
  "ex.nose":"🤧 ಮೂಗು ಕಟ್ಟಿದಾಗ ರುಚಿ","ex.perfume":"🌸 ಅಂಗಡಿಯಲ್ಲಿ ಸುಗಂಧ ದ್ರವ್ಯ ಪರೀಕ್ಷೆ","ex.salt":"🧂 ಕ್ಯಾಂಟೀನ್ ಸಾರಿನಲ್ಲಿ ಉಪ್ಪು","ex.weight":"🏋️ ವ್ಯಾಯಾಮಶಾಲೆಯಲ್ಲಿ ತೂಕ ಅನುಭವ",
  "v.J":"ಗ್ರಹಿಸಬಲ್ಲ ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ","v.res":"ಮಿದುಳು ಗುರುತಿಸುತ್ತದೆಯೇ?",
  "t1":"ಆರಂಭ {s} {u}, ಸೇರಿಸಿದ್ದು {d} {u}. ವೆಬರ್ ಭಾಗ {k} % ಆದರೆ ಗ್ರಹಿಸಬಲ್ಲ ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ {k} % × {s} = {j} {u}.",
  "t2.yes":"{d} ≥ {j}: ಬದಲಾವಣೆ ಗೊತ್ತಾಗುತ್ತದೆ. ಆರಂಭದಲ್ಲಿ ಎಷ್ಟು ಹೆಚ್ಚು ಇರುತ್ತದೋ ಬದಲಾವಣೆಯೂ ಅಷ್ಟು ದೊಡ್ಡದಿರಬೇಕು.",
  "t2.no":"{d} < {j}: ಬದಲಾವಣೆ ಗೊತ್ತಾಗುವುದಿಲ್ಲ. ಸುಮಾರು {j} {u} ಸೇರಿಸಬೇಕು.",
  "t3.nose":"ಮೂಗು ಕಟ್ಟಿದ್ದರೆ ಆಹಾರ ಸಪ್ಪೆ ಎನಿಸುತ್ತದೆ: ನಾಲಿಗೆ ಸಿಹಿ, ಹುಳಿ, ಉಪ್ಪು, ಕಹಿ, ಉಮಾಮಿ ಮಾತ್ರ ಗುರುತಿಸುತ್ತದೆ; ಆಹಾರದ ರುಚಿಯ ಹೆಚ್ಚಿನ ಭಾಗ ವಾಸನೆಯಿಂದಲೇ ಬರುತ್ತದೆ. ಮೂಗು ತೆರೆದಿದ್ದರೆ ಈ ಭಾಗ ಸುಮಾರು 20 % ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ.",
  "t3.perfume":"ವಾಸನೆಯ ಗ್ರಾಹಕಗಳು ದಣಿಯುತ್ತವೆ (ಹೊಂದಾಣಿಕೆ): ಕೆಲವು ಬಾರಿ ಮೂಸಿದ ನಂತರ ಸುಗಂಧ ಮಸುಕಾದಂತೆ ಅನಿಸುತ್ತದೆ. ಅಂಗಡಿಗಳು ನಡುವೆ ಕಾಫಿ ಬೀಜ ಅಥವಾ ತಾಜಾ ಗಾಳಿ ನೀಡುತ್ತವೆ.",
  "t3.salt":"ನಾಲಿಗೆಯ ರುಚಿ ಮೊಗ್ಗುಗಳು ಉಪ್ಪನ್ನು ಗುರುತಿಸುತ್ತವೆ. ಈಗಾಗಲೇ ಇರುವ ಉಪ್ಪಿನ ಸಾಕಷ್ಟು ದೊಡ್ಡ ಭಾಗವಾದರೆ ಮಾತ್ರ ಹೆಚ್ಚುವರಿ ಉಪ್ಪು ಗೊತ್ತಾಗುತ್ತದೆ: ಸುಮಾರು ಐದನೇ ಒಂದು ಭಾಗ.",
  "t3.weight":"ಚರ್ಮದ ಸ್ಪರ್ಶ ಮತ್ತು ಒತ್ತಡ ಗ್ರಾಹಕಗಳು ತೂಕವನ್ನು ಗ್ರಹಿಸುತ್ತವೆ. ಬೆರಳ ತುದಿಗಳಲ್ಲಿ ಸ್ಪರ್ಶ ಗ್ರಾಹಕಗಳು ಅತಿ ಹೆಚ್ಚು, ಹಾಗಾಗಿ ಬ್ರೈಲ್ ಅನ್ನು ಅವುಗಳಿಂದ ಓದುತ್ತಾರೆ; ಚರ್ಮದಲ್ಲಿ ಬಿಸಿ ಮತ್ತು ತಣ್ಣನೆಗೆ ಬೇರೆ ಬೇರೆ ಗ್ರಾಹಕಗಳೂ ಇವೆ.",
  "t4":"ಕೇಳಿ: ಕತ್ತಲ ಕೋಣೆಯಲ್ಲಿ ಒಂದು ಮೋಂಬತ್ತಿ ಹಚ್ಚಿದರೆ ಗೊತ್ತಾಗುತ್ತದೆ, ಆದರೆ ಹಗಲಿನ ಬಿಸಿಲಿನಲ್ಲಿ ಏಕೆ ಗೊತ್ತಾಗುವುದಿಲ್ಲ? (ಅದೇ ಬದಲಾವಣೆ ಈಗಾಗಲೇ ಇರುವ ಬೆಳಕಿನ ಬಹಳ ಚಿಕ್ಕ ಭಾಗ.)",
  "c.set.nose":"ಅಡುಗೆಮನೆ: ಕಟ್ಟಿದ ಮೂಗು","c.set.perfume":"ಸುಗಂಧ ದ್ರವ್ಯ ಅಂಗಡಿ","c.set.salt":"ಶಾಲಾ ಕ್ಯಾಂಟೀನ್","c.set.weight":"ವ್ಯಾಯಾಮಶಾಲೆ",
  "c.same":"ಒಂದೇ ರೀತಿ ಅನಿಸುತ್ತದೆ","c.diff":"ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆ","c.rec":"ಗ್ರಾಹಕಗಳು","c.nerve":"ನರ","c.before":"ಮೊದಲು","c.after":"ನಂತರ","c.jnd":"ಇದನ್ನು ದಾಟಬೇಕು: +{j}",
  "q1":"ಫಲಕದಲ್ಲಿ: ಆರಂಭದಲ್ಲಿ {s} {u}, ಸೇರಿಸಿದ್ದು {d} {u}, ವೆಬರ್ ಭಾಗ {k} %. ಬದಲಾವಣೆ ಗೊತ್ತಾಗುತ್ತದೆಯೇ?",
  "s1a":"ಗ್ರಹಿಸಬಲ್ಲ ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ = {k} % × {s} = {j} {u}",
  "a1.yes":"ಹೌದು: ಬದಲಾವಣೆ {j} {u} ಗಿಂತ ಹೆಚ್ಚು","a1.no":"ಇಲ್ಲ: ಕನಿಷ್ಠ {j} {u} ಬೇಕು",
  "q2":"{s} kg ಹಿಡಿದಿರುವ ವ್ಯಕ್ತಿ ಸುಮಾರು {k} % ಬದಲಾವಣೆಯನ್ನು ಗ್ರಹಿಸುತ್ತಾರೆ. ಅವರು ಗ್ರಹಿಸಬಲ್ಲ ಅತಿ ಕಡಿಮೆ ಹೆಚ್ಚುವರಿ ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು?",
  "s2a":"ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ = ವೆಬರ್ ಭಾಗ × ಹಿಡಿದಿರುವ ಪ್ರಮಾಣ",
  "a2":"{j} kg",
  "q3":"ಒಂದು ಲೋಟ ನೀರಿನಲ್ಲಿ {s} ಚಮಚ ಸಕ್ಕರೆ ಇದೆ. ಸಿಹಿಯ ಬದಲಾವಣೆ ಸುಮಾರು 20 % ನಲ್ಲಿ ಗೊತ್ತಾಗುತ್ತದೆ. ಇನ್ನಷ್ಟು ಸಿಹಿ ಎನಿಸಲು ಎಷ್ಟು ಚಮಚ ಸೇರಿಸಬೇಕು?",
  "s3a":"ಅತಿ ಚಿಕ್ಕ ಬದಲಾವಣೆ = ಈಗಾಗಲೇ ಇರುವ ಸಕ್ಕರೆಯ 20 %",
  "a3":"{j} ಚಮಚ",
  "q4":"ಬ್ರೈಲ್ ಚುಕ್ಕೆಗಳು 2.5 mm ಅಂತರದಲ್ಲಿವೆ. ಎರಡು ಸ್ಪರ್ಶಗಳು ಎರಡು-ಬಿಂದು ಮಿತಿಗಿಂತ ದೂರವಿದ್ದರೆ ಮಾತ್ರ ಬೇರೆ ಬೇರೆ ಎನಿಸುತ್ತವೆ: ಬೆರಳ ತುದಿಯಲ್ಲಿ {f} mm, ಬೆನ್ನಿನಲ್ಲಿ {b} mm. ಎರಡು ಚುಕ್ಕೆಗಳು ಎಲ್ಲಿ ಗೊತ್ತಾಗುತ್ತವೆ?",
  "s4a":"ಬೆರಳ ತುದಿ: 2.5 mm ≥ {f} mm, ಆದ್ದರಿಂದ ಎರಡು ಚುಕ್ಕೆಗಳು",
  "s4b":"ಬೆನ್ನು: 2.5 mm < {b} mm, ಆದ್ದರಿಂದ ಒಂದೇ ಎನಿಸುತ್ತವೆ",
  "a4":"ಬೆರಳ ತುದಿಯಲ್ಲಿ ಮಾತ್ರ"
 }
},
kw:{
  en:{law:["sense organ","sense of taste","sense of smell","sense of touch","taste bud","weber","just noticeable","smell","olfact","braille","touch receptor","taste","blocked nose"],
    ex:{nose:["blocked nose","stuffy nose","flavour","flavor","juice"],perfume:["perfume","scent","fragrance","spray"],salt:["salt","dal","pinch"],weight:["gym","dumbbell","weights","lifting","heavier"]},
    param:{k:["fraction"]},
    sn:["sense organ","sense of taste","sense of smell","sense of touch","taste bud","weber","just noticeable","olfact","braille","touch receptor","blocked nose","perfume testing","testing perfume","perfume shop","sniff"],sn2:["taste","smell","nose"],
    addw:["add","more","extra","another"]},
  es:{law:["órganos de los sentidos","sentido del gusto","sentido del olfato","sentido del tacto","papila","weber","olfato","braille","gusto","tacto","nariz tapada"],
    ex:{nose:["nariz tapada","congestion","sabor","zumo"],perfume:["perfume","fragancia","pulveriza"],salt:["sal","guiso","pizca"],weight:["gimnasio","pesas","levantar","más pesad"]},
    param:{k:["fracción"]},
    sn:["órganos de los sentidos","sentido del gusto","sentido del olfato","sentido del tacto","papila gustativa","weber","olfato","braille","nariz tapada","probar perfume","perfumería"],sn2:["gusto","tacto","nariz"],
    addw:["añad","más","extra","otra","otro"]},
  hi:{law:["ज्ञानेंद्रिय","ज्ञानेन्द्रिय","स्वाद","स्पर्श","स्वाद कलिका","वेबर","ब्रेल","बंद नाक","सूँघ","सूंघ"],
    ex:{nose:["बंद नाक","ज़ायका","जायका","आम का"],perfume:["इत्र","सुगंध","फुहार"],salt:["नमक","दाल","चुटकी"],weight:["व्यायामशाला","जिम","वज़न","वजन","डम्बल"]},
    param:{k:["वेबर भाग"]},
    sn:["ज्ञानेंद्रिय","ज्ञानेन्द्रिय","स्वाद कलिका","वेबर","ब्रेल","बंद नाक","सूँघ","सूंघ","इत्र परख"],sn2:["स्पर्श","स्वाद","नाक"],
    addw:["और","जोड़","अतिरिक्त","डाल"]},
  te:{law:["జ్ఞానేంద్రియ","రుచి","వాసన","స్పర్శ","రుచి మొగ్గ","వెబర్","బ్రెయిలీ","ముక్కు మూసుక"],
    ex:{nose:["ముక్కు మూసుక","జలుబు","రసం"],perfume:["పరిమళ","సెంట్","స్ప్రే"],salt:["ఉప్పు","పప్పు","చిటికె"],weight:["వ్యాయామశాల","జిమ్","బరువు","డంబెల్"]},
    param:{k:["వెబర్ భాగం"]},
    sn:["జ్ఞానేంద్రియ","రుచి మొగ్గ","వెబర్","బ్రెయిలీ","ముక్కు మూసుక"],sn2:["స్పర్శ","వాసన","రుచి","ముక్కు"],
    addw:["మరో","మరొక","అదనం","కలిపి","కలప"]},
  ta:{law:["புலன் உறுப்பு","புலனுறுப்பு","சுவை","மணம்","வாசனை","தொடு உணர்வு","சுவை மொட்டு","வெபர்","பிரெய்லி","மூக்கடைப்பு"],
    ex:{nose:["மூக்கடைப்பு","சளி","பழச்சாறு"],perfume:["வாசனை திரவிய","நறுமண","தெளிப்பு"],salt:["உப்பு","பருப்பு","சிட்டிகை"],weight:["உடற்பயிற்சிக் கூட","ஜிம்","எடை","டம்பெல்"]},
    param:{k:["வெபர் பங்கு"]},
    sn:["புலன் உறுப்பு","புலனுறுப்பு","சுவை மொட்டு","வெபர்","பிரெய்லி","மூக்கடைப்பு","வாசனை திரவியக் கடை"],sn2:["தொடு உணர்வு","மணம்","வாசனை","சுவை","மூக்கு"],
    addw:["கூடுதல்","மேலும்","சேர்","இன்னும்"]},
  kn:{law:["ಜ್ಞಾನೇಂದ್ರಿಯ","ರುಚಿ","ವಾಸನೆ","ಸ್ಪರ್ಶ","ರುಚಿ ಮೊಗ್ಗು","ವೆಬರ್","ಬ್ರೈಲ್","ಮೂಗು ಕಟ್ಟ"],
    ex:{nose:["ಮೂಗು ಕಟ್ಟ","ನೆಗಡಿ","ಹಣ್ಣಿನ ರಸ"],perfume:["ಸುಗಂಧ","ಸೆಂಟ್","ಸಿಂಪಡ"],salt:["ಉಪ್ಪು","ಉಪ್ಪಿನ","ಸಾರು","ಸಾರಿನ","ಚಿಟಿಕೆ"],weight:["ವ್ಯಾಯಾಮಶಾಲೆ","ಜಿಮ್","ತೂಕ","ಡಂಬೆಲ್"]},
    param:{k:["ವೆಬರ್ ಭಾಗ"]},
    sn:["ಜ್ಞಾನೇಂದ್ರಿಯ","ರುಚಿ ಮೊಗ್ಗು","ವೆಬರ್","ಬ್ರೈಲ್","ಮೂಗು ಕಟ್ಟ"],sn2:["ಸ್ಪರ್ಶ","ವಾಸನೆ","ರುಚಿ","ಮೂಗು"],
    addw:["ಇನ್ನೂ","ಹೆಚ್ಚುವರಿ","ಸೇರಿಸ"]}
}
});
})(window.TB);
