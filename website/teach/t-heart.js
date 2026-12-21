// Heart & Circulation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='heart', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// one closed loop of blood (double circulation): RV → lungs → LA → LV → body → RA → RV; c = 0 blue (low O₂) … 1 red (rich in O₂)
const LOOP=[[435,340,0],[350,340,0],[350,110,0],[410,110,0],[570,110,1],[630,110,1],[630,250,1],[545,250,1],[545,340,1],[660,340,1],[660,478,1],[580,478,1],[400,478,0],[320,478,0],[320,250,0],[435,250,0],[435,340,0]];
const SEG=[]; let TOT=0; for(let i=0;i<LOOP.length-1;i++){ const a=LOOP[i], b=LOOP[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]); SEG.push([a,b,TOT,L]); TOT+=L; }
const at=s=>{ s=((s%TOT)+TOT)%TOT; for(const [a,b,s0,L] of SEG) if(s<=s0+L){ const f=(s-s0)/L; return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]; } return LOOP[0]; };
const MD=['🫀','📈'], ecg=f=>f<0.16?(f>0.05?8*Math.sin((f-0.05)/0.11*Math.PI):0):f<0.2?0:f<0.215?-6:f<0.235?46*Math.sin((f-0.215)/0.02*Math.PI):f<0.26?-10:f>0.38&&f<0.56?13*Math.sin((f-0.38)/0.18*Math.PI):0;
// cardiac cycle at this rate: atrial systole, ventricular systole, joint diastole (0.1 + 0.3 + 0.4 s at 72 beats/min)
const cyc=hr=>{ const T=60/hr, a=0.1*T/0.8, v=Math.min(0.3*Math.sqrt(T/0.8),0.6*T); return {T,a,v,d:T-a-v}; };
const blood=k=>`rgb(${Math.round(60+170*k)},${Math.round(90-40*k)},${Math.round(220-170*k)})`;
TB.topic({
id:ID, subj:'bio', ord:5, short:'CO = HR × SV',
hint:[],
formula:'CO = HR × SV',
params:{ md:{l:'p.md',choice:MD}, hr:{l:'p.hr',u:'',min:40,max:200,step:1}, sv:{l:'p.sv',u:'mL',min:20,max:150,step:1}, V:{l:'p.V',u:'L',min:1,max:7,step:0.1} },
examples:[
  {id:'rest',set:{md:'🫀',hr:72,sv:70,V:5}},
  {id:'sprint',set:{md:'🫀',hr:180,sv:110,V:5}},
  {id:'athlete',set:{md:'🫀',hr:50,sv:100,V:5.5}},
  {id:'child',set:{md:'🫀',hr:100,sv:35,V:2}}
],
calc(p){ const co=p.hr*p.sv/1000; return {co,day:co*60*24,tc:p.V/co*60,cy:cyc(p.hr),ecgm:p.md===MD[1]}; },
vals(p,r){ return [[tx('p.hr'),fmt(p.hr)],[tx('p.sv'),fmt(p.sv)+' mL'],[tx('v.co'),fmt(r.co,2)+' '+tx('u.lpm')],[tx('v.day'),fmt(r.day,0)+' L'],[tx('p.V'),fmt(p.V)+' L'],[tx('v.tc'),fmt(r.tc,0)+' s'],[tx('v.cyc'),fmt(r.cy.T,2)+' s']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={hr:fmt(p.hr),sv:fmt(p.sv),ml:fmt(p.hr*p.sv),co:fmt(r.co,2),day:fmt(r.day,0),V:fmt(p.V),tc:fmt(r.tc,0)};
  out.push(S(['rest','sprint','athlete','child'].includes(ex.id)?ex.id:'rest',v));
  out.push(S('idea'));
  out.push(S('pump',v));
  out.push(S('trip',v)+(ex.id==='sprint'?' '+S('xsprint'):ex.id==='athlete'?' '+S('xathlete'):ex.id==='child'?' '+S('xchild'):''));
  out.push(S(r.ecgm?'tryE':'try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{sv:fmt(p.sv),hr:fmt(p.hr),co:fmt(r.co,2)}),tx('t2',{v:fmt(p.V),s:fmt(r.tc,0)}),tx('t3.'+ex.id),tx('t4'),tx(r.ecgm?'t5e':'t5',{T:fmt(r.cy.T,2),a:fmt(r.cy.a,2),v:fmt(r.cy.v,2),d:fmt(r.cy.d,2),hr:fmt(p.hr)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const fin=t>=999, id=ex.id, bp=60/p.hr, ph=(t%bp)/bp, beat=t>=999?0:Math.exp(-ph*7);
  // ---- left: where the heart is working
  c.fillStyle=id==='sprint'?'#b5523b':id==='athlete'?'#cfd8dc':id==='child'?'#bcaaa4':'#8d6e63'; c.fillRect(0,470,300,H-470);
  if(id==='rest'){ c.fillStyle='#2e5d3a'; c.fillRect(30,150,240,120); c.strokeStyle='#e8f5e9'; c.lineWidth=2; c.beginPath(); c.moveTo(50,190); c.lineTo(150,190); c.moveTo(50,220); c.lineTo(200,220); c.stroke();
    person(c,150,440,1.1,'#ffcc80'); c.fillStyle='#a1887f'; c.fillRect(70,380,170,14); c.fillRect(85,394,10,76); c.fillRect(215,394,10,76); }
  else if(id==='sprint'){ c.strokeStyle='#fff'; c.lineWidth=2; for(let y=490;y<H;y+=22){ c.beginPath(); c.moveTo(0,y); c.lineTo(300,y); c.stroke(); }
    const run=Math.sin(t*12); c.save(); c.translate(150,470); c.rotate(0.15); person(c,0,0,1.15,'#4fc3f7','push'); c.restore();
    c.strokeStyle=THEME.muted; c.lineWidth=3; for(let i=0;i<4;i++){ const x=40+((t*200+i*60)%120); c.beginPath(); c.moveTo(x,360+i*22); c.lineTo(x+40+run*6,360+i*22); c.stroke(); } }
  else if(id==='athlete'){ c.fillStyle='#263238'; rr(c,40,150,170,110,10); c.fill(); c.strokeStyle='#69f0ae'; c.lineWidth=2; c.beginPath();
    for(let x=0;x<=150;x+=3){ const tau=t-1.5+1.5*x/150, f=((tau/bp)%1+1)%1, y=205-(f<0.06?Math.sin(f/0.06*Math.PI)*40:0); x?c.lineTo(50+x,y):c.moveTo(50,y); } c.stroke();
    person(c,100,470,1.05,'#ffb74d'); person(c,220,470,1.1,'#26a69a'); }
  else { c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(30,250); c.lineTo(150,150); c.lineTo(270,250); c.stroke(); c.strokeRect(50,250,200,220);
    person(c,110,470,1.15,'#90caf9'); person(c,195,470,0.7,'#ffcc80'); }
  const hs=22+14*beat; c.font=`${hs}px ${CF}`; c.textAlign='center'; c.fillStyle='#e53935'; c.fillText('♥',id==='child'?195:id==='athlete'?100:150,id==='child'?385:id==='athlete'?330:285);
  // ---- middle: double circulation
  c.lineCap='round'; c.lineJoin='round'; c.lineWidth=16;
  for(const [a,b] of SEG){ c.strokeStyle=blood((a[2]+b[2])/2); c.globalAlpha=0.35; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); } c.globalAlpha=1;
  c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(450,110,62,44,0,0,7); c.ellipse(530,110,62,44,0,0,7); c.fill();
  c.fillStyle=THEME.panel; rr(c,380,452,240,52,12); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  const vs=1-0.08*beat, ch=[['ra',372,215,106,70,0],['la',488,215,106,70,1],['rv',372,295,106,90*vs,0],['lv',488,295,106,90*vs,1]];
  ch.forEach(([k,x,y,w,h,side])=>{ c.fillStyle=side?'#c62828':'#3949ab'; rr(c,x,y,w,h,14); c.fill(); });
  const per=clamp(r.tc/6,2,15), N=28;
  for(let i=0;i<N;i++){ const q=at(TOT*(t/per+i/N)); c.fillStyle=blood(q[2]); c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.arc(q[0],q[1],5,0,7); c.fill(); c.stroke(); }
  c.font='800 11px '+CF; c.fillStyle='#fff'; c.textAlign='center'; ch.forEach(([k,x,y,w,h])=>{ c.fillText(tx('c.'+k),x+w/2,y+(k[1]==='a'?22:h-12),w-6); });
  label(c,tx('c.lungs'),490,52,THEME.ink,15); label(c,tx('c.body'),490,478,THEME.ink,15);
  // ---- right: pulse trace and the numbers
  label(c,tx('c.hr',{h:fmt(p.hr)}),825,r.ecgm?80:120,THEME.force,18);
  if(r.ecgm){ // ECG trace (P, QRS, T) over one cycle, and the cardiac cycle phases with the two heart sounds
    const cy=r.cy, X0=712, Wd=226, ph2=fin?0.3:(t%cy.T)/cy.T;
    c.fillStyle=THEME.panel; rr(c,700,104,250,150,10); c.fill(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(X0,196); c.lineTo(X0+Wd,196); c.stroke();
    c.strokeStyle=THEME.good; c.lineWidth=2.5; c.beginPath(); for(let x=0;x<=Wd;x+=2){ const y=196-ecg(x/Wd); x?c.lineTo(X0+x,y):c.moveTo(X0,y); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X0+ph2*Wd,196-ecg(ph2),5,0,7); c.fill();
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText('P',X0+0.1*Wd,178); c.fillText('Q\u2060R\u2060S',X0+0.225*Wd,138); c.fillText('T',X0+0.47*Wd,172);
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(tx('c.ecg'),710,240,230);
    const bx=X0, bw=Wd, by=272, seg=[[cy.a,'#7986cb','c.as'],[cy.v,'#e53935','c.vs'],[cy.d,'#26a69a','c.di']]; let x0=bx;
    seg.forEach(([d,col,k],i)=>{ const w=bw*d/cy.T; c.fillStyle=col; c.fillRect(x0,by,w,24); c.fillStyle=col; c.fillRect(712,318+i*24,14,14); c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx(k)+' '+fmt(d,2)+' s',732,326+i*24,212); x0+=w; });
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(bx+ph2*bw,by-6); c.lineTo(bx+ph2*bw,by+30); c.stroke();
    const l1=bx+bw*cy.a/cy.T, l2=bx+bw*(cy.a+cy.v)/cy.T; c.fillStyle=THEME.gold; c.font='800 12px '+CF; c.textAlign='center';
    c.beginPath(); c.arc(l1,by+12,4,0,7); c.arc(l2,by+12,4,0,7); c.fill(); c.textAlign='left'; c.fillText('① '+tx('c.lub'),712,402,232); c.fillText('② '+tx('c.dub'),712,424,232);
    readout(c,[`T = 60 ÷ ${fmt(p.hr)} = ${fmt(cy.T,2)} s`],700,442);
    return; }
  c.fillStyle=THEME.panel; rr(c,705,145,240,100,10); c.fill(); c.strokeStyle=THEME.good; c.lineWidth=2.5; c.beginPath();
  for(let x=0;x<=220;x+=2){ const tau=t-3+3*x/220, f=((tau/bp)%1+1)%1, y=205-(f<0.04?Math.sin(f/0.04*Math.PI)*45:f>0.2&&f<0.3?Math.sin((f-0.2)/0.1*Math.PI)*8:0); x?c.lineTo(715+x,y):c.moveTo(715,y); } c.stroke();
  readout(c,['CO = HR × SV',`${fmt(p.hr)} × ${fmt(p.sv)} mL`,`= ${fmt(r.co,2)} ${tx('u.lpm')}`,tx('c.round',{s:fmt(r.tc,0)})],705,275);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{hr:fmt(p.hr),sv:fmt(p.sv),v:fmt(p.V)}),steps:[tx('s1a',{hr:fmt(p.hr),sv:fmt(p.sv),co:fmt(r.co,2)}),tx('s1b',{v:fmt(p.V),co:fmt(r.co,2),s:fmt(r.tc,0)})],ans:tx('a1',{co:fmt(r.co,2),s:fmt(r.tc,0)})};
  const n=pick([18,19,20,25]), sv=pick([60,70,80]), hr=n*4, co=fmt(hr*sv/1000,2);
  const q2={q:tx('q2',{n,sv}),steps:[tx('s2a',{n,hr}),tx('s2b',{hr,sv,co})],ans:tx('a2',{co})};
  const s3=pick([80,100,125]);
  const q3={q:tx('q3',{sv:s3}),steps:[tx('s3a'),`5000 mL ÷ ${s3} mL = ${fmt(5000/s3)}`],ans:tx('a3',{hr:fmt(5000/s3)})};
  const c4=pick([10,15,20,25]), m=5/c4;
  const q4={q:tx('q4',{co:c4}),steps:[tx('s4a',{co:c4,m:fmt(m,2)}),`${fmt(m,2)} × 60 = ${fmt(m*60)} s`],ans:tx('a4',{s:fmt(m*60)})};
  const h5=pick([60,72,75,80,100,120]), c5=cyc(h5);
  const q5={q:tx('q5',{hr:h5}),steps:[tx('s5a',{hr:h5,T:fmt(c5.T,2)}),tx('s5b',{hr:h5})],ans:tx('a5',{T:fmt(c5.T,2),hr:h5})};
  const k6=pick([0,1,2,3,4]);
  const q6={q:tx('q6',{an:tx('an.'+k6)}),steps:[tx('s6a'),tx('pw.'+k6)],ans:tx('pw.'+k6)};
  const k7=pick([0,1,2]), bp=['118/76','128/84','150/96'][k7];
  const q7={q:tx('q7',{bp}),steps:[tx('s7a'),tx('bp.'+k7,{bp})],ans:tx('bpa.'+k7)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  let hrSet=false; const bare=[];
  nums.forEach(n=>{ if(n.kind==='volume'){ const ml=n.v*n.f; if(ml>=500) setP('V',ml/1000,tx('p.V')+' = '+fmt(ml/1000)+' L'); else setP('sv',ml); n.kind='used'; return; } if(n.kind) return;
    const a=aft(n);
    if(/^(bpm|beats|\/ ?min|per min)/.test(a)||x.has(a.slice(0,16),x.KW.bpm)){ setP('hr',n.v); hrSet=true; n.kind='used'; }
    else if(x.has(a.slice(0,10),x.KW.litre)){ setP('V',n.v,tx('p.V')+' = '+fmt(n.v)+' L'); n.kind='used'; }
    else bare.push(n); });
  if(x.has(q,x.KW.ecgw||[])) setP('md',MD[1],tx('v.mode2'));
  if(!hrSet){ const b=bare.filter(n=>n.v>=40&&n.v<=200); if(b.length===1){ setP('hr',b[0].v); b[0].kind='used'; } } },
tests:[
  ["en","resting student in class: heart rate 72 bpm, stroke volume 70 mL","rest",{"hr":72,"sv":70,"V":5}],
  ["en","sprint race: heart rate 180 beats per minute, stroke volume 110 mL","sprint",{"hr":180,"sv":110,"V":5}],
  ["en","athlete's check-up: resting pulse 50, stroke volume 100 mL, cardiac output","athlete",{"hr":50,"sv":100,"V":5.5}],
  ["en","child's heart: 100 beats/min, 35 mL per beat, 2 litres of blood","child",{"hr":100,"sv":35,"V":2}],
  ["es","corazón en reposo en clase: 72 latidos por minuto, 70 mL por latido","rest",{"hr":72,"sv":70,"V":5}],
  ["hi","दौड़ में धावक का हृदय: 180 धड़कन प्रति मिनट, 110 mL","sprint",{"hr":180,"sv":110,"V":5}],
  ["hi","बच्चे का हृदय 100 धड़कन प्रति मिनट, 35 मिलीलीटर, 2 लीटर रक्त","child",{"hr":100,"sv":35,"V":2}],
  ["te","తరగతిలో విశ్రాంతిగా ఉన్న విద్యార్థి గుండె 72 స్పందనలు, 70 మి.లీ","rest",{"hr":72,"sv":70,"V":5}],
  ["ta","தடகள வீரர் பரிசோதனை: இதயத் துடிப்பு 50, 100 மி.லி, இதய வெளியீடு","athlete",{"hr":50,"sv":100,"V":5.5}],
  ["kn","ಓಟದ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಹೃದಯ ಬಡಿತ 180, 110 ಮಿ.ಲೀ","sprint",{"hr":180,"sv":110,"V":5}],
  ["kn","ಮಗುವಿನ ಹೃದಯ 100 ಬಡಿತ, 35 ಮಿ.ಲೀ, 2 ಲೀಟರ್ ರಕ್ತ","child",{"hr":100,"sv":35,"V":2}],
  ["en","ECG and cardiac cycle of a resting student, 72 bpm","rest",{"md":"📈","hr":72}],
  ["en","lub dub heart sounds of an athlete at a check-up, pulse 50","athlete",{"md":"📈","hr":50}],
  ["es","electrocardiograma y ciclo cardíaco en reposo, 72 latidos por minuto","rest",{"md":"📈","hr":72}],
  ["hi","दौड़ में धावक का हृद् चक्र और विद्युत हृद् लेख, 180 धड़कन प्रति मिनट","sprint",{"md":"📈","hr":180}],
  ["te","విశ్రాంతిగా ఉన్న విద్యార్థి హృదయ చక్రం, 72 స్పందనలు","rest",{"md":"📈","hr":72}],
  ["ta","குழந்தையின் இதயச் சுழற்சி, 100 துடிப்பு","child",{"md":"📈","hr":100}],
  ["kn","ಓಟದ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಹೃದಯ ಚಕ್ರ, ಬಡಿತ 180","sprint",{"md":"📈","hr":180}]
],
i18n:{
 en:{
  "sw.rest":"You sit resting in class. The heart beats {hr} times a minute and pushes out {sv} mL (millilitres) of blood with each beat.","sw.sprint":"You sprint a race. The heart beats {hr} times a minute and pushes out {sv} mL (millilitres) of blood with each beat.","sw.athlete":"An athlete is resting at a check-up. The heart beats {hr} times a minute and pushes out {sv} mL (millilitres) of blood with each beat.","sw.child":"A young child sits resting. The heart beats {hr} times a minute and pushes out {sv} mL (millilitres) of blood with each beat.","sw.idea":"The <b>heart</b> is a muscle with two pumps: the right side sends blood to the lungs for oxygen, the left side sends it round the body.","sw.pump":"Blood pumped each minute: {hr} × {sv} = {ml} mL = <b>{co} L</b> (litres: 1 L = 1000 mL). At this pace a whole day would be about {day} L!","sw.trip":"The body holds {V} L of blood, so one full trip round takes {V} ÷ {co} × 60 ≈ <b>{tc} seconds</b>.","sw.xsprint":"Running muscles need more oxygen, so the heart beats faster and harder.","sw.xathlete":"A trained heart is stronger, so it needs fewer beats.","sw.xchild":"A small heart pushes less per beat, so it beats faster.","sw.tryE":"Try it: switch the view to 🫀 and change the heart rate slider to see the blood loop speed up.","sw.try":"Try it: raise the heart rate slider and watch the red \"beats/min\" label and the blood dots speed up.",
  "p.md":"view","v.cyc":"one cardiac cycle","v.mode2":"view: ECG and cardiac cycle","c.ecg":"ECG: electrical activity of one beat","c.as":"atrial systole","c.vs":"ventricular systole","c.di":"joint diastole","c.lub":"lub: AV valves close","c.dub":"dub: semilunar valves close","t5":"Structure: 4 chambers; the tricuspid (right) and bicuspid or mitral (left) valves sit between atria and ventricles, semilunar valves guard the exits. The SA node (pacemaker) starts each beat: at {hr} beats/min one cycle lasts {T} s.","t5e":"Cardiac cycle of {T} s: atrial systole {a} s → ventricular systole {v} s → joint diastole {d} s. ECG: P = atria excited, QRS = ventricles excited, T = ventricles recover. 'Lub' when the AV valves close, 'dub' when the semilunar valves close.","t6":"Circulation types: open (cockroach: blood flows through body spaces) or closed (earthworm, vertebrates: always in vessels). Fish have single circulation (2-chambered heart); frogs and most reptiles incomplete double; birds and mammals complete double with 4 chambers.","t7":"Regulation: the SA node sets the rhythm; sympathetic nerves and adrenaline speed the heart up, the vagus (parasympathetic) nerve slows it. Disorders: hypertension (140/90 mmHg or more), coronary artery disease, angina (chest pain), heart failure. Chest pain or breathlessness needs a doctor at once.","q5":"A heart beats {hr} times a minute. How long is one cardiac cycle, and how many 'lub-dub' pairs are heard in a minute?","s5a":"One cycle = 60 s ÷ {hr} = {T} s","s5b":"Each cycle gives one lub (AV valves close) and one dub (semilunar valves close) → {hr} pairs","a5":"{T} s; {hr} lub-dub pairs","q6":"What kind of circulation does the {an} have?","s6a":"Ask two questions: does the blood always stay in vessels (closed)? How many times does it pass through the heart in one round?","an.0":"cockroach","an.1":"earthworm","an.2":"fish","an.3":"frog","an.4":"pigeon","pw.0":"open: haemolymph flows through body spaces","pw.1":"closed: the blood stays in vessels","pw.2":"closed, single circulation: 2-chambered heart → gills → body","pw.3":"closed, incomplete double circulation: 3-chambered heart, some mixing","pw.4":"closed, complete double circulation: 4-chambered heart","q7":"A blood-pressure check shows {bp} mmHg. How does it compare with the normal value?","s7a":"Normal ≈ 120/80 mmHg (systolic / diastolic); 140/90 or more is hypertension.","bp.0":"{bp}: both numbers are below 120/80 → normal","bp.1":"{bp}: a little above 120/80 but below 140/90 → check again, less salt, more exercise","bp.2":"{bp}: above 140/90 → hypertension","bpa.0":"normal","bpa.1":"slightly raised: check again","bpa.2":"high (hypertension): see a doctor",
  "name":"Heart & Circulation",
  "fsub":"cardiac output (blood pumped per minute) = heart rate × stroke volume",
  "idea":"The heart is two pumps side by side: the right side sends blood to the lungs, the left side sends it round the body. Faster or stronger beats pump more blood each minute.",
  "p.hr":"heart rate (beats/min)","p.sv":"stroke volume (per beat)","p.V":"blood volume",
  "ex.rest":"🪑 Resting in class","ex.sprint":"🏃 Sprinting a race","ex.athlete":"🩺 Athlete's check-up","ex.child":"🧒 A child's heart",
  "v.co":"cardiac output","v.day":"pumped in a day","v.tc":"time for one round",
  "u.lpm":"L/min",
  "c.lungs":"lungs","c.body":"body","c.ra":"right atrium","c.rv":"right ventricle","c.la":"left atrium","c.lv":"left ventricle","c.hr":"♥ {h} beats/min","c.round":"one round: {s} s",
  "t1":"Each beat pushes out {sv} mL; {hr} beats a minute → {co} L/min.",
  "t2":"All {v} L of blood goes round once in about {s} s.",
  "t3.rest":"Ask: count your pulse for 15 s and multiply by 4. Is it near 72?",
  "t3.sprint":"Muscles need much more oxygen: the heart beats faster AND pushes out more blood per beat.",
  "t3.athlete":"A trained heart is stronger: it pumps the same 5 L/min with fewer beats, so the resting pulse is low.",
  "t3.child":"A child's heart is smaller (less blood per beat), so it beats faster to keep the blood moving.",
  "t4":"Double circulation: blood passes through the heart twice per round — right side → lungs → left side → body.",
  "q1":"On the board: heart rate {hr} beats/min, stroke volume {sv} mL, blood volume {v} L. Find the cardiac output and the time for one round.",
  "s1a":"Cardiac output = {hr} × {sv} mL = {co} L each minute",
  "s1b":"Time for one round = {v} ÷ {co} × 60 = {s} s",
  "a1":"{co} L per minute; one round in {s} s",
  "q2":"A pulse counted for 15 s gives {n} beats. The stroke volume is {sv} mL. What is the cardiac output?",
  "s2a":"Heart rate = {n} × 4 = {hr} beats per minute",
  "s2b":"Cardiac output = {hr} × {sv} mL = {co} L each minute",
  "a2":"{co} L per minute",
  "q3":"An athlete's heart pumps 5 L per minute at rest, with a stroke volume of {sv} mL. What is the resting heart rate?",
  "s3a":"Heart rate = cardiac output ÷ stroke volume",
  "a3":"{hr} beats per minute",
  "q4":"The body has 5 L of blood. During exercise the heart pumps {co} L per minute. How long does the blood take to go round once?",
  "s4a":"Time = 5 L ÷ {co} L per minute = {m} minutes",
  "a4":"{s} s"
 },
 es:{
  "sw.rest":"Estás sentado descansando en clase. El corazón late {hr} veces por minuto y expulsa {sv} mL (mililitros) de sangre en cada latido.","sw.sprint":"Corres una carrera a toda velocidad. El corazón late {hr} veces por minuto y expulsa {sv} mL (mililitros) de sangre en cada latido.","sw.athlete":"Un deportista descansa en una revisión médica. El corazón late {hr} veces por minuto y expulsa {sv} mL (mililitros) de sangre en cada latido.","sw.child":"Un niño pequeño está sentado descansando. El corazón late {hr} veces por minuto y expulsa {sv} mL (mililitros) de sangre en cada latido.","sw.idea":"El <b>corazón</b> es un músculo con dos bombas: el lado derecho envía la sangre a los pulmones para recoger oxígeno y el lado izquierdo la envía por todo el cuerpo.","sw.pump":"Sangre bombeada cada minuto: {hr} × {sv} = {ml} mL = <b>{co} L</b> (litros: 1 L = 1000 mL). A este ritmo, en un día entero serían unos {day} L.","sw.trip":"El cuerpo tiene {V} L de sangre, así que una vuelta completa tarda {V} ÷ {co} × 60 ≈ <b>{tc} segundos</b>.","sw.xsprint":"Los músculos que corren necesitan más oxígeno, así que el corazón late más rápido y con más fuerza.","sw.xathlete":"Un corazón entrenado es más fuerte, así que necesita menos latidos.","sw.xchild":"Un corazón pequeño expulsa menos sangre en cada latido, así que late más rápido.","sw.tryE":"Pruébalo: cambia la vista a 🫀 y mueve el control de frecuencia cardíaca para ver cómo se acelera el circuito de la sangre.","sw.try":"Pruébalo: sube el control de frecuencia cardíaca y mira cómo se aceleran la etiqueta roja de \"latidos/min\" y los puntos de sangre.",
  "p.md":"vista","v.cyc":"un ciclo cardíaco","v.mode2":"vista: ECG y ciclo cardíaco","c.ecg":"ECG: actividad eléctrica de un latido","c.as":"sístole auricular","c.vs":"sístole ventricular","c.di":"diástole general","c.lub":"lub: cierran las válvulas AV","c.dub":"dub: cierran las sigmoideas","t5":"Estructura: 4 cavidades; la válvula tricúspide (derecha) y la bicúspide o mitral (izquierda) separan aurículas y ventrículos; las válvulas sigmoideas cierran las salidas. El nódulo sinusal (marcapasos) inicia cada latido: a {hr} latidos/min un ciclo dura {T} s.","t5e":"Ciclo cardíaco de {T} s: sístole auricular {a} s → sístole ventricular {v} s → diástole general {d} s. ECG: P = excitación de las aurículas, QRS = de los ventrículos, T = recuperación ventricular. 'Lub' al cerrarse las válvulas AV, 'dub' al cerrarse las sigmoideas.","t6":"Tipos de circulación: abierta (cucaracha: la sangre fluye por espacios del cuerpo) o cerrada (lombriz, vertebrados: siempre en vasos). Los peces tienen circulación simple (corazón de 2 cavidades); ranas y la mayoría de reptiles, doble incompleta; aves y mamíferos, doble completa con 4 cavidades.","t7":"Regulación: el nódulo sinusal marca el ritmo; los nervios simpáticos y la adrenalina aceleran el corazón, el nervio vago (parasimpático) lo frena. Trastornos: hipertensión (140/90 mmHg o más), enfermedad coronaria, angina (dolor en el pecho), insuficiencia cardíaca. Dolor de pecho o falta de aire: ver a un médico de inmediato.","q5":"Un corazón late {hr} veces por minuto. ¿Cuánto dura un ciclo cardíaco y cuántos pares 'lub-dub' se oyen en un minuto?","s5a":"Un ciclo = 60 s ÷ {hr} = {T} s","s5b":"Cada ciclo da un lub (cierre de válvulas AV) y un dub (cierre de sigmoideas) → {hr} pares","a5":"{T} s; {hr} pares lub-dub","q6":"¿Qué tipo de circulación tiene {an}?","s6a":"Haz dos preguntas: ¿la sangre siempre va por vasos (cerrada)? ¿Cuántas veces pasa por el corazón en una vuelta?","an.0":"la cucaracha","an.1":"la lombriz","an.2":"el pez","an.3":"la rana","an.4":"la paloma","pw.0":"abierta: la hemolinfa fluye por espacios del cuerpo","pw.1":"cerrada: la sangre va siempre por vasos","pw.2":"cerrada, simple: corazón de 2 cavidades → branquias → cuerpo","pw.3":"cerrada, doble incompleta: corazón de 3 cavidades, algo de mezcla","pw.4":"cerrada, doble completa: corazón de 4 cavidades","q7":"Una toma de tensión arterial da {bp} mmHg. ¿Cómo se compara con el valor normal?","s7a":"Normal ≈ 120/80 mmHg (sistólica / diastólica); 140/90 o más es hipertensión.","bp.0":"{bp}: los dos números están por debajo de 120/80 → normal","bp.1":"{bp}: algo por encima de 120/80 pero bajo 140/90 → volver a medir, menos sal, más ejercicio","bp.2":"{bp}: por encima de 140/90 → hipertensión","bpa.0":"dentro de lo normal","bpa.1":"algo elevada: volver a medir","bpa.2":"alta (hipertensión): consultar a un médico",
  "name":"El corazón y la circulación",
  "fsub":"gasto cardíaco (sangre bombeada por minuto) = frecuencia cardíaca × volumen sistólico",
  "idea":"El corazón son dos bombas juntas: el lado derecho envía la sangre a los pulmones y el izquierdo a todo el cuerpo. Latidos más rápidos o más fuertes bombean más sangre por minuto.",
  "p.hr":"frecuencia cardíaca (latidos/min)","p.sv":"volumen sistólico (por latido)","p.V":"volumen de sangre",
  "ex.rest":"🪑 En reposo en clase","ex.sprint":"🏃 Corriendo una carrera","ex.athlete":"🩺 Revisión de un deportista","ex.child":"🧒 El corazón de un niño",
  "v.co":"gasto cardíaco","v.day":"bombeado en un día","v.tc":"tiempo de una vuelta",
  "u.lpm":"L/minuto",
  "c.lungs":"pulmones","c.body":"cuerpo","c.ra":"aurícula derecha","c.rv":"ventrículo derecho","c.la":"aurícula izquierda","c.lv":"ventrículo izquierdo","c.hr":"♥ {h} latidos/min","c.round":"una vuelta: {s} s",
  "t1":"Cada latido expulsa {sv} mL; {hr} latidos por minuto → {co} L/min.",
  "t2":"Los {v} L de sangre dan una vuelta completa en unos {s} s.",
  "t3.rest":"Pregunta: cuenta tu pulso durante 15 s y multiplícalo por 4. ¿Está cerca de 72?",
  "t3.sprint":"Los músculos necesitan mucho más oxígeno: el corazón late más rápido Y expulsa más sangre en cada latido.",
  "t3.athlete":"Un corazón entrenado es más fuerte: bombea los mismos 5 L/min con menos latidos, por eso su pulso en reposo es bajo.",
  "t3.child":"El corazón de un niño es más pequeño (menos sangre por latido), así que late más rápido para mantener la sangre en movimiento.",
  "t4":"Circulación doble: en cada vuelta la sangre pasa dos veces por el corazón — lado derecho → pulmones → lado izquierdo → cuerpo.",
  "q1":"En la pizarra: frecuencia cardíaca {hr} latidos/min, volumen sistólico {sv} mL, volumen de sangre {v} L. Halla el gasto cardíaco y el tiempo de una vuelta.",
  "s1a":"Gasto cardíaco = {hr} × {sv} mL = {co} L cada minuto",
  "s1b":"Tiempo de una vuelta = {v} ÷ {co} × 60 = {s} s",
  "a1":"{co} L por minuto; una vuelta en {s} s",
  "q2":"Al contar el pulso durante 15 s salen {n} latidos. El volumen sistólico es {sv} mL. ¿Cuál es el gasto cardíaco?",
  "s2a":"Frecuencia cardíaca = {n} × 4 = {hr} latidos por minuto",
  "s2b":"Gasto cardíaco = {hr} × {sv} mL = {co} L cada minuto",
  "a2":"{co} L por minuto",
  "q3":"El corazón de un deportista bombea 5 L por minuto en reposo, con un volumen sistólico de {sv} mL. ¿Cuál es su frecuencia cardíaca en reposo?",
  "s3a":"Frecuencia = gasto cardíaco ÷ volumen sistólico",
  "a3":"{hr} latidos por minuto",
  "q4":"El cuerpo tiene 5 L de sangre. Durante el ejercicio el corazón bombea {co} L por minuto. ¿Cuánto tarda la sangre en dar una vuelta?",
  "s4a":"Tiempo = 5 L ÷ {co} L por minuto = {m} minutos",
  "a4":"{s} s"
 },
 hi:{
  "sw.rest":"आप कक्षा में बैठकर आराम कर रहे हैं। हृदय एक मिनट में {hr} बार धड़कता है और हर धड़कन में {sv} mL (मिलीलीटर) रक्त बाहर धकेलता है।","sw.sprint":"आप दौड़ में पूरी तेज़ी से दौड़ रहे हैं। हृदय एक मिनट में {hr} बार धड़कता है और हर धड़कन में {sv} mL (मिलीलीटर) रक्त बाहर धकेलता है।","sw.athlete":"एक खिलाड़ी स्वास्थ्य जाँच के समय आराम कर रहा है। हृदय एक मिनट में {hr} बार धड़कता है और हर धड़कन में {sv} mL (मिलीलीटर) रक्त बाहर धकेलता है।","sw.child":"एक छोटा बच्चा बैठकर आराम कर रहा है। हृदय एक मिनट में {hr} बार धड़कता है और हर धड़कन में {sv} mL (मिलीलीटर) रक्त बाहर धकेलता है।","sw.idea":"<b>हृदय</b> एक पेशी है जिसमें दो पंप हैं: दायाँ भाग रक्त को ऑक्सीजन लेने के लिए फेफड़ों में भेजता है, बायाँ भाग उसे पूरे शरीर में भेजता है।","sw.pump":"हर मिनट पंप हुआ रक्त: {hr} × {sv} = {ml} mL = <b>{co} L</b> (लीटर: 1 L = 1000 mL)। इसी गति से पूरे दिन में लगभग {day} L हो जाएगा!","sw.trip":"शरीर में {V} L रक्त है, इसलिए एक पूरा चक्कर लगाने में {V} ÷ {co} × 60 ≈ <b>{tc} सेकंड</b> लगते हैं।","sw.xsprint":"दौड़ती पेशियों को ज़्यादा ऑक्सीजन चाहिए, इसलिए हृदय तेज़ और ज़ोर से धड़कता है।","sw.xathlete":"अभ्यास किया हुआ हृदय ज़्यादा मज़बूत होता है, इसलिए उसे कम धड़कनें चाहिए।","sw.xchild":"छोटा हृदय हर धड़कन में कम रक्त धकेलता है, इसलिए वह तेज़ धड़कता है।","sw.tryE":"करके देखिए: दृश्य को 🫀 पर बदलिए और हृदय दर का स्लाइडर बदलकर रक्त का चक्कर तेज़ होते देखिए।","sw.try":"करके देखिए: हृदय दर का स्लाइडर बढ़ाइए और लाल \"धड़कन/मिनट\" लेबल और रक्त के बिंदुओं को तेज़ होते देखिए।",
  "p.md":"दृश्य","v.cyc":"एक हृद् चक्र","v.mode2":"दृश्य: विद्युत हृद् लेख और हृद् चक्र","c.ecg":"विद्युत हृद् लेख: एक धड़कन की विद्युत क्रिया","c.as":"अलिंद प्रकुंचन","c.vs":"निलय प्रकुंचन","c.di":"संयुक्त अनुशिथिलन","c.lub":"लब: अलिंद-निलय कपाट बंद","c.dub":"डब: अर्धचंद्र कपाट बंद","t5":"संरचना: 4 कक्ष; त्रिवलनी (दायाँ) और द्विवलनी या मिट्रल (बायाँ) कपाट अलिंदों और निलयों के बीच हैं, अर्धचंद्र कपाट निकास पर हैं। शिरा-अलिंद पर्व (गति प्रेरक) हर धड़कन शुरू करता है: {hr} धड़कन/मिनट पर एक चक्र {T} s का।","t5e":"{T} s का हृद् चक्र: अलिंद प्रकुंचन {a} s → निलय प्रकुंचन {v} s → संयुक्त अनुशिथिलन {d} s। विद्युत हृद् लेख: P = अलिंद उत्तेजित, Q⁠R⁠S = निलय उत्तेजित, T = निलय सामान्य होते हैं। अलिंद-निलय कपाट बंद होने पर 'लब', अर्धचंद्र कपाट बंद होने पर 'डब'।","t6":"परिसंचरण के प्रकार: खुला (तिलचट्टा: रक्त शरीर के रिक्त स्थानों में बहता है) या बंद (केंचुआ, कशेरुकी: रक्त सदा वाहिकाओं में)। मछली में एकल परिसंचरण (2 कक्षीय हृदय); मेंढक और अधिकतर सरीसृपों में अपूर्ण दोहरा; पक्षियों और स्तनधारियों में 4 कक्षों के साथ पूर्ण दोहरा।","t7":"नियमन: शिरा-अलिंद पर्व लय तय करता है; अनुकंपी तंत्रिकाएँ और एड्रिनेलिन हृदय गति बढ़ाते हैं, वेगस (परानुकंपी) तंत्रिका घटाती है। विकार: उच्च रक्तदाब (140/90 मिमी Hg या अधिक), हृद्-धमनी रोग, हृद्शूल (सीने में दर्द), हृदपात। सीने में दर्द या साँस फूलने पर तुरंत डॉक्टर को दिखाइए।","q5":"एक हृदय मिनट में {hr} बार धड़कता है। एक हृद् चक्र कितने समय का है, और एक मिनट में कितने 'लब-डब' जोड़े सुनाई देते हैं?","s5a":"एक चक्र = 60 s ÷ {hr} = {T} s","s5b":"हर चक्र में एक लब (अलिंद-निलय कपाट बंद) और एक डब (अर्धचंद्र कपाट बंद) → {hr} जोड़े","a5":"{T} s; {hr} लब-डब जोड़े","q6":"{an} में किस प्रकार का परिसंचरण है?","s6a":"दो प्रश्न पूछिए: क्या रक्त सदा वाहिकाओं में रहता है (बंद)? एक चक्कर में वह हृदय से कितनी बार गुज़रता है?","an.0":"तिलचट्टे","an.1":"केंचुए","an.2":"मछली","an.3":"मेंढक","an.4":"कबूतर","pw.0":"खुला: रुधिर लसीका शरीर के रिक्त स्थानों में बहती है","pw.1":"बंद: रक्त सदा वाहिकाओं में रहता है","pw.2":"बंद, एकल परिसंचरण: 2 कक्षीय हृदय → क्लोम → शरीर","pw.3":"बंद, अपूर्ण दोहरा परिसंचरण: 3 कक्षीय हृदय, कुछ मिश्रण","pw.4":"बंद, पूर्ण दोहरा परिसंचरण: 4 कक्षीय हृदय","q7":"रक्तदाब जाँच में {bp} मिमी Hg आता है। यह सामान्य मान से कैसा है?","s7a":"सामान्य ≈ 120/80 मिमी Hg (प्रकुंचन / अनुशिथिलन); 140/90 या अधिक उच्च रक्तदाब है।","bp.0":"{bp}: दोनों संख्याएँ 120/80 से कम → सामान्य","bp.1":"{bp}: 120/80 से थोड़ा अधिक पर 140/90 से कम → फिर जाँचिए, नमक कम, व्यायाम अधिक","bp.2":"{bp}: 140/90 से अधिक → उच्च रक्तदाब","bpa.0":"सामान्य","bpa.1":"थोड़ा बढ़ा हुआ: फिर जाँचिए","bpa.2":"उच्च (उच्च रक्तदाब): डॉक्टर को दिखाइए",
  "name":"हृदय और रक्त परिसंचरण",
  "fsub":"हृद् निकास (प्रति मिनट पंप किया गया रक्त) = हृदय दर × प्रति धड़कन आयतन",
  "idea":"हृदय साथ-साथ लगे दो पंप हैं: दायाँ भाग रक्त को फेफड़ों में भेजता है, बायाँ भाग पूरे शरीर में। तेज़ या ज़ोरदार धड़कनें हर मिनट अधिक रक्त पंप करती हैं।",
  "p.hr":"हृदय दर (धड़कन/मिनट)","p.sv":"प्रति धड़कन आयतन","p.V":"रक्त का आयतन",
  "ex.rest":"🪑 कक्षा में आराम करते हुए","ex.sprint":"🏃 दौड़ में तेज़ दौड़ते हुए","ex.athlete":"🩺 खिलाड़ी की स्वास्थ्य जाँच","ex.child":"🧒 बच्चे का हृदय",
  "v.co":"हृद् निकास","v.day":"एक दिन में पंप","v.tc":"एक चक्कर का समय",
  "u.lpm":"L/मिनट",
  "c.lungs":"फेफड़े","c.body":"शरीर","c.ra":"दायाँ अलिंद","c.rv":"दायाँ निलय","c.la":"बायाँ अलिंद","c.lv":"बायाँ निलय","c.hr":"♥ {h} धड़कन/मिनट","c.round":"एक चक्कर: {s} s",
  "t1":"हर धड़कन {sv} mL रक्त बाहर भेजती है; एक मिनट में {hr} धड़कनें → {co} L/मिनट।",
  "t2":"पूरा {v} L रक्त लगभग {s} s में एक चक्कर लगा लेता है।",
  "t3.rest":"पूछिए: 15 s तक अपनी नब्ज़ गिनिए और 4 से गुणा कीजिए। क्या यह 72 के पास है?",
  "t3.sprint":"मांसपेशियों को बहुत अधिक ऑक्सीजन चाहिए: हृदय तेज़ धड़कता है और हर धड़कन में अधिक रक्त भी भेजता है।",
  "t3.athlete":"प्रशिक्षित हृदय अधिक मज़बूत होता है: वह कम धड़कनों में वही 5 L/मिनट पंप करता है, इसलिए आराम की नब्ज़ कम होती है।",
  "t3.child":"बच्चे का हृदय छोटा होता है (हर धड़कन में कम रक्त), इसलिए रक्त को चलाए रखने के लिए वह तेज़ धड़कता है।",
  "t4":"दोहरा परिसंचरण: हर चक्कर में रक्त हृदय से दो बार गुज़रता है — दायाँ भाग → फेफड़े → बायाँ भाग → शरीर।",
  "q1":"बोर्ड पर: हृदय दर {hr} धड़कन प्रति मिनट, प्रति धड़कन आयतन {sv} mL, रक्त का आयतन {v} L। हृद् निकास और एक चक्कर का समय ज्ञात कीजिए।",
  "s1a":"हृद् निकास = {hr} × {sv} mL = हर मिनट {co} L",
  "s1b":"एक चक्कर का समय = {v} ÷ {co} × 60 = {s} s",
  "a1":"हर मिनट {co} L; एक चक्कर {s} s में",
  "q2":"15 s तक नब्ज़ गिनने पर {n} धड़कनें मिलती हैं। प्रति धड़कन आयतन {sv} mL है। हृद् निकास क्या है?",
  "s2a":"हृदय दर = {n} × 4 = {hr} धड़कन प्रति मिनट",
  "s2b":"हृद् निकास = {hr} × {sv} mL = हर मिनट {co} L",
  "a2":"हर मिनट {co} L",
  "q3":"एक खिलाड़ी का हृदय आराम में हर मिनट 5 L रक्त पंप करता है, और प्रति धड़कन आयतन {sv} mL है। आराम की हृदय दर क्या है?",
  "s3a":"हृदय दर = हृद् निकास ÷ प्रति धड़कन आयतन",
  "a3":"{hr} धड़कन प्रति मिनट",
  "q4":"शरीर में 5 L रक्त है। व्यायाम के समय हृदय हर मिनट {co} L पंप करता है। रक्त को एक चक्कर लगाने में कितना समय लगेगा?",
  "s4a":"समय = 5 L ÷ हर मिनट {co} L = {m} मिनट",
  "a4":"{s} s"
 },
 te:{
  "sw.rest":"మీరు తరగతిలో కూర్చుని విశ్రాంతి తీసుకుంటున్నారు. గుండె నిమిషానికి {hr} సార్లు కొట్టుకుంటుంది, ప్రతి స్పందనకు {sv} mL (మిల్లీలీటర్లు) రక్తాన్ని బయటకు నెడుతుంది.","sw.sprint":"మీరు పరుగు పందెంలో వేగంగా పరిగెడుతున్నారు. గుండె నిమిషానికి {hr} సార్లు కొట్టుకుంటుంది, ప్రతి స్పందనకు {sv} mL (మిల్లీలీటర్లు) రక్తాన్ని బయటకు నెడుతుంది.","sw.athlete":"ఒక క్రీడాకారుడు వైద్య తనిఖీలో విశ్రాంతిగా ఉన్నాడు. గుండె నిమిషానికి {hr} సార్లు కొట్టుకుంటుంది, ప్రతి స్పందనకు {sv} mL (మిల్లీలీటర్లు) రక్తాన్ని బయటకు నెడుతుంది.","sw.child":"ఒక చిన్న పిల్లవాడు కూర్చుని విశ్రాంతి తీసుకుంటున్నాడు. గుండె నిమిషానికి {hr} సార్లు కొట్టుకుంటుంది, ప్రతి స్పందనకు {sv} mL (మిల్లీలీటర్లు) రక్తాన్ని బయటకు నెడుతుంది.","sw.idea":"<b>గుండె</b> రెండు పంపులు ఉన్న ఒక కండరం: కుడి భాగం ఆక్సిజన్ కోసం రక్తాన్ని ఊపిరితిత్తులకు పంపుతుంది, ఎడమ భాగం దాన్ని శరీరమంతా పంపుతుంది.","sw.pump":"ప్రతి నిమిషం పంపే రక్తం: {hr} × {sv} = {ml} mL = <b>{co} L</b> (లీటర్లు: 1 L = 1000 mL). ఇదే వేగంతో ఒక రోజంతా దాదాపు {day} L అవుతుంది!","sw.trip":"శరీరంలో {V} L రక్తం ఉంది, కాబట్టి ఒక పూర్తి చుట్టుకు {V} ÷ {co} × 60 ≈ <b>{tc} సెకన్లు</b> పడుతుంది.","sw.xsprint":"పరిగెత్తే కండరాలకు ఎక్కువ ఆక్సిజన్ కావాలి, అందుకే గుండె వేగంగా, బలంగా కొట్టుకుంటుంది.","sw.xathlete":"శిక్షణ పొందిన గుండె బలంగా ఉంటుంది, అందుకే దానికి తక్కువ స్పందనలు సరిపోతాయి.","sw.xchild":"చిన్న గుండె ప్రతి స్పందనకు తక్కువ రక్తాన్ని నెడుతుంది, అందుకే అది వేగంగా కొట్టుకుంటుంది.","sw.tryE":"ప్రయత్నించండి: దృశ్యాన్ని 🫀 కి మార్చి, హృదయ స్పందన రేటు స్లైడర్‌ను మార్చండి; రక్త ప్రవాహం వేగం పెరగడం చూడండి.","sw.try":"ప్రయత్నించండి: హృదయ స్పందన రేటు స్లైడర్‌ను పెంచి, ఎరుపు \"స్పందనలు/నిమి\" గుర్తు, రక్తపు చుక్కలు వేగం పెంచడం చూడండి.",
  "p.md":"దృశ్యం","v.cyc":"ఒక హృదయ చక్రం","v.mode2":"దృశ్యం: విద్యుత్ హృదయ లేఖ, హృదయ చక్రం","c.ecg":"విద్యుత్ హృదయ లేఖ: ఒక స్పందన విద్యుత్ చర్య","c.as":"కర్ణికా సంకోచం","c.vs":"జఠరికా సంకోచం","c.di":"ఉమ్మడి సడలింపు","c.lub":"లబ్: కర్ణిక-జఠరిక కవాటాలు మూత","c.dub":"డబ్: అర్ధచంద్ర కవాటాలు మూత","t5":"నిర్మాణం: 4 గదులు; కర్ణికలు, జఠరికల మధ్య త్రిదళ (కుడి), ద్విదళ లేదా మిట్రల్ (ఎడమ) కవాటాలు; నిష్క్రమణల వద్ద అర్ధచంద్ర కవాటాలు. సిరాకర్ణిక కణుపు (లయకారకం) ప్రతి స్పందనను మొదలుపెడుతుంది: నిమిషానికి {hr} స్పందనల వద్ద ఒక చక్రం {T} s.","t5e":"{T} s హృదయ చక్రం: కర్ణికా సంకోచం {a} s → జఠరికా సంకోచం {v} s → ఉమ్మడి సడలింపు {d} s. విద్యుత్ హృదయ లేఖ: P = కర్ణికల ఉత్తేజం, Q⁠R⁠S = జఠరికల ఉత్తేజం, T = జఠరికలు కోలుకోవడం. కర్ణిక-జఠరిక కవాటాలు మూసినప్పుడు 'లబ్', అర్ధచంద్ర కవాటాలు మూసినప్పుడు 'డబ్'.","t6":"ప్రసరణ రకాలు: వివృత (బొద్దింక: రక్తం శరీర ఖాళీల్లో ప్రవహిస్తుంది) లేదా సంవృత (వానపాము, సకశేరుకాలు: ఎప్పుడూ నాళాల్లోనే). చేపల్లో ఏక ప్రసరణ (2 గదుల గుండె); కప్పలు, చాలా సరీసృపాల్లో అసంపూర్ణ ద్వంద్వ; పక్షులు, క్షీరదాల్లో 4 గదులతో సంపూర్ణ ద్వంద్వ ప్రసరణ.","t7":"నియంత్రణ: సిరాకర్ణిక కణుపు లయను నిర్ణయిస్తుంది; సహానుభూత నాడులు, అడ్రినలిన్ గుండె వేగాన్ని పెంచుతాయి, వేగస్ (సహానుభూత పర) నాడి తగ్గిస్తుంది. రుగ్మతలు: అధిక రక్తపోటు (140/90 మి.మీ Hg లేదా ఎక్కువ), హృదయ ధమని వ్యాధి, ఆంజైనా (ఛాతీ నొప్పి), హృదయ వైఫల్యం. ఛాతీ నొప్పి లేదా ఆయాసం ఉంటే వెంటనే వైద్యుడిని కలవాలి.","q5":"ఒక గుండె నిమిషానికి {hr} సార్లు కొట్టుకుంటుంది. ఒక హృదయ చక్రం ఎంతసేపు, నిమిషంలో ఎన్ని 'లబ్-డబ్' జతలు వినిపిస్తాయి?","s5a":"ఒక చక్రం = 60 s ÷ {hr} = {T} s","s5b":"ప్రతి చక్రంలో ఒక లబ్ (కర్ణిక-జఠరిక కవాటాలు మూత), ఒక డబ్ (అర్ధచంద్ర కవాటాలు మూత) → {hr} జతలు","a5":"{T} s; {hr} లబ్-డబ్ జతలు","q6":"{an} లో ఏ రకమైన ప్రసరణ ఉంటుంది?","s6a":"రెండు ప్రశ్నలు అడగండి: రక్తం ఎప్పుడూ నాళాల్లోనే ఉంటుందా (సంవృత)? ఒక చుట్టులో అది గుండె గుండా ఎన్నిసార్లు వెళ్తుంది?","an.0":"బొద్దింక","an.1":"వానపాము","an.2":"చేప","an.3":"కప్ప","an.4":"పావురం","pw.0":"వివృత: హీమోలింఫ్ శరీర ఖాళీల్లో ప్రవహిస్తుంది","pw.1":"సంవృత: రక్తం ఎప్పుడూ నాళాల్లోనే","pw.2":"సంవృత, ఏక ప్రసరణ: 2 గదుల గుండె → మొప్పలు → శరీరం","pw.3":"సంవృత, అసంపూర్ణ ద్వంద్వ ప్రసరణ: 3 గదుల గుండె, కొంత కలయిక","pw.4":"సంవృత, సంపూర్ణ ద్వంద్వ ప్రసరణ: 4 గదుల గుండె","q7":"రక్తపోటు పరీక్షలో {bp} మి.మీ Hg వచ్చింది. ఇది సాధారణ విలువతో పోలిస్తే ఎలా ఉంది?","s7a":"సాధారణం ≈ 120/80 మి.మీ Hg (సంకోచ / సడలింపు); 140/90 లేదా ఎక్కువ అధిక రక్తపోటు.","bp.0":"{bp}: రెండు సంఖ్యలూ 120/80 కంటే తక్కువ → సాధారణం","bp.1":"{bp}: 120/80 కంటే కొంచెం ఎక్కువ, 140/90 కంటే తక్కువ → మళ్లీ పరీక్షించండి, ఉప్పు తక్కువ, వ్యాయామం ఎక్కువ","bp.2":"{bp}: 140/90 కంటే ఎక్కువ → అధిక రక్తపోటు","bpa.0":"సాధారణం","bpa.1":"కొంచెం ఎక్కువ: మళ్లీ పరీక్షించండి","bpa.2":"ఎక్కువ (అధిక రక్తపోటు): వైద్యుడిని కలవండి",
  "name":"గుండె, రక్త ప్రసరణ",
  "fsub":"హృదయ నిర్గమం (నిమిషానికి పంపే రక్తం) = హృదయ స్పందన రేటు × ఒక్కో స్పందనకు రక్తం",
  "idea":"గుండె పక్కపక్కన ఉన్న రెండు పంపులు: కుడి భాగం రక్తాన్ని ఊపిరితిత్తులకు, ఎడమ భాగం శరీరమంతటికీ పంపుతుంది. వేగమైన లేదా బలమైన స్పందనలు నిమిషానికి ఎక్కువ రక్తాన్ని పంపుతాయి.",
  "p.hr":"హృదయ స్పందన రేటు (స్పందనలు/నిమి)","p.sv":"ఒక్కో స్పందనకు రక్తం","p.V":"రక్త పరిమాణం",
  "ex.rest":"🪑 తరగతిలో విశ్రాంతి","ex.sprint":"🏃 పరుగు పందెం","ex.athlete":"🩺 క్రీడాకారుని వైద్య తనిఖీ","ex.child":"🧒 పిల్లల గుండె",
  "v.co":"హృదయ నిర్గమం","v.day":"ఒక రోజులో పంపేది","v.tc":"ఒక చుట్టుకు సమయం",
  "u.lpm":"L/నిమి",
  "c.lungs":"ఊపిరితిత్తులు","c.body":"శరీరం","c.ra":"కుడి కర్ణిక","c.rv":"కుడి జఠరిక","c.la":"ఎడమ కర్ణిక","c.lv":"ఎడమ జఠరిక","c.hr":"♥ {h} స్పందనలు/నిమి","c.round":"ఒక చుట్టు: {s} s",
  "t1":"ప్రతి స్పందన {sv} mL రక్తాన్ని బయటకు పంపుతుంది; నిమిషానికి {hr} స్పందనలు → {co} L/నిమి.",
  "t2":"మొత్తం {v} L రక్తం సుమారు {s} s లో ఒక చుట్టు తిరుగుతుంది.",
  "t3.rest":"అడగండి: 15 s పాటు మీ నాడిని లెక్కించి 4 తో గుణించండి. అది 72 కు దగ్గరగా ఉందా?",
  "t3.sprint":"కండరాలకు చాలా ఎక్కువ ఆక్సిజన్ కావాలి: గుండె వేగంగా కొట్టుకుంటుంది, ప్రతి స్పందనకు ఎక్కువ రక్తాన్నీ పంపుతుంది.",
  "t3.athlete":"శిక్షణ పొందిన గుండె బలంగా ఉంటుంది: తక్కువ స్పందనలతోనే అదే 5 L/నిమి పంపుతుంది, అందుకే విశ్రాంతి నాడి తక్కువ.",
  "t3.child":"పిల్లల గుండె చిన్నది (ఒక్కో స్పందనకు తక్కువ రక్తం), కాబట్టి రక్తం కదులుతూ ఉండటానికి వేగంగా కొట్టుకుంటుంది.",
  "t4":"ద్వంద్వ ప్రసరణ: ఒక చుట్టులో రక్తం గుండె గుండా రెండుసార్లు వెళ్తుంది — కుడి భాగం → ఊపిరితిత్తులు → ఎడమ భాగం → శరీరం.",
  "q1":"బోర్డుపై: హృదయ స్పందన రేటు నిమిషానికి {hr}, ఒక్కో స్పందనకు {sv} mL, రక్త పరిమాణం {v} L. హృదయ నిర్గమం, ఒక చుట్టుకు పట్టే సమయం కనుగొనండి.",
  "s1a":"హృదయ నిర్గమం = {hr} × {sv} mL = నిమిషానికి {co} L",
  "s1b":"ఒక చుట్టు సమయం = {v} ÷ {co} × 60 = {s} s",
  "a1":"నిమిషానికి {co} L; ఒక చుట్టు {s} s లో",
  "q2":"15 s పాటు నాడి లెక్కిస్తే {n} స్పందనలు వచ్చాయి. ఒక్కో స్పందనకు రక్తం {sv} mL. హృదయ నిర్గమం ఎంత?",
  "s2a":"హృదయ స్పందన రేటు = {n} × 4 = నిమిషానికి {hr}",
  "s2b":"హృదయ నిర్గమం = {hr} × {sv} mL = నిమిషానికి {co} L",
  "a2":"నిమిషానికి {co} L",
  "q3":"ఒక క్రీడాకారుని గుండె విశ్రాంతిలో నిమిషానికి 5 L పంపుతుంది, ఒక్కో స్పందనకు {sv} mL. విశ్రాంతి హృదయ స్పందన రేటు ఎంత?",
  "s3a":"స్పందన రేటు = హృదయ నిర్గమం ÷ ఒక్కో స్పందనకు రక్తం",
  "a3":"నిమిషానికి {hr} స్పందనలు",
  "q4":"శరీరంలో 5 L రక్తం ఉంది. వ్యాయామం చేసేటప్పుడు గుండె నిమిషానికి {co} L పంపుతుంది. రక్తం ఒక చుట్టు తిరగడానికి ఎంత సమయం పడుతుంది?",
  "s4a":"సమయం = 5 L ÷ నిమిషానికి {co} L = {m} నిమిషాలు",
  "a4":"{s} s"
 },
 ta:{
  "sw.rest":"நீங்கள் வகுப்பில் உட்கார்ந்து ஓய்வெடுக்கிறீர்கள். இதயம் ஒரு நிமிடத்தில் {hr} முறை துடிக்கிறது, ஒவ்வொரு துடிப்பிலும் {sv} mL (மில்லிலிட்டர்) இரத்தத்தை வெளியே தள்ளுகிறது.","sw.sprint":"நீங்கள் ஓட்டப்பந்தயத்தில் வேகமாக ஓடுகிறீர்கள். இதயம் ஒரு நிமிடத்தில் {hr} முறை துடிக்கிறது, ஒவ்வொரு துடிப்பிலும் {sv} mL (மில்லிலிட்டர்) இரத்தத்தை வெளியே தள்ளுகிறது.","sw.athlete":"ஒரு தடகள வீரர் மருத்துவப் பரிசோதனையில் ஓய்வாக இருக்கிறார். இதயம் ஒரு நிமிடத்தில் {hr} முறை துடிக்கிறது, ஒவ்வொரு துடிப்பிலும் {sv} mL (மில்லிலிட்டர்) இரத்தத்தை வெளியே தள்ளுகிறது.","sw.child":"ஒரு சிறு குழந்தை உட்கார்ந்து ஓய்வெடுக்கிறது. இதயம் ஒரு நிமிடத்தில் {hr} முறை துடிக்கிறது, ஒவ்வொரு துடிப்பிலும் {sv} mL (மில்லிலிட்டர்) இரத்தத்தை வெளியே தள்ளுகிறது.","sw.idea":"<b>இதயம்</b> இரண்டு பம்புகள் கொண்ட ஒரு தசை: வலது பக்கம் ஆக்சிஜன் பெற இரத்தத்தை நுரையீரலுக்கு அனுப்புகிறது, இடது பக்கம் அதை உடல் முழுவதும் அனுப்புகிறது.","sw.pump":"ஒவ்வொரு நிமிடமும் உந்தப்படும் இரத்தம்: {hr} × {sv} = {ml} mL = <b>{co} L</b> (லிட்டர்: 1 L = 1000 mL). இதே வேகத்தில் ஒரு முழு நாளில் சுமார் {day} L ஆகும்!","sw.trip":"உடலில் {V} L இரத்தம் உள்ளது, எனவே ஒரு முழுச் சுற்றுக்கு {V} ÷ {co} × 60 ≈ <b>{tc} வினாடிகள்</b> ஆகும்.","sw.xsprint":"ஓடும் தசைகளுக்கு அதிக ஆக்சிஜன் தேவை, எனவே இதயம் வேகமாகவும் வலுவாகவும் துடிக்கிறது.","sw.xathlete":"பயிற்சி பெற்ற இதயம் வலுவானது, எனவே அதற்குக் குறைவான துடிப்புகளே போதும்.","sw.xchild":"சிறிய இதயம் ஒவ்வொரு துடிப்பிலும் குறைவாகத் தள்ளுகிறது, எனவே அது வேகமாகத் துடிக்கிறது.","sw.tryE":"முயன்று பாருங்கள்: காட்சியை 🫀 என மாற்றி, இதயத் துடிப்பு வீத நகர்த்தியை மாற்றுங்கள்; இரத்தச் சுற்று வேகமாவதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: இதயத் துடிப்பு வீத நகர்த்தியை உயர்த்தி, சிவப்பு \"துடிப்பு/நிமி\" குறியும் இரத்தப் புள்ளிகளும் வேகமாவதைப் பாருங்கள்.",
  "p.md":"காட்சி","v.cyc":"ஒரு இதயச் சுழற்சி","v.mode2":"காட்சி: இதய மின் வரைபடம், இதயச் சுழற்சி","c.ecg":"இதய மின் வரைபடம்: ஒரு துடிப்பின் மின் செயல்","c.as":"ஆரிக்கிள் சுருக்கம்","c.vs":"வென்ட்ரிக்கிள் சுருக்கம்","c.di":"பொது விரிவு","c.lub":"லப்: ஆரிக்கிள்-வென்ட்ரிக்கிள் வால்வுகள் மூடல்","c.dub":"டப்: அரைச்சந்திர வால்வுகள் மூடல்","t5":"அமைப்பு: 4 அறைகள்; ஆரிக்கிள்களுக்கும் வென்ட்ரிக்கிள்களுக்கும் இடையே மூவிதழ் (வலது), ஈரிதழ் அல்லது மிட்ரல் (இடது) வால்வுகள்; வெளியேறும் வழிகளில் அரைச்சந்திர வால்வுகள். சைனோ-ஏட்ரியல் கணு (இதய இயக்கி) ஒவ்வொரு துடிப்பையும் தொடங்குகிறது: நிமிடத்துக்கு {hr} துடிப்பில் ஒரு சுழற்சி {T} s.","t5e":"{T} s இதயச் சுழற்சி: ஆரிக்கிள் சுருக்கம் {a} s → வென்ட்ரிக்கிள் சுருக்கம் {v} s → பொது விரிவு {d} s. இதய மின் வரைபடம்: P = ஆரிக்கிள்கள் தூண்டல், Q⁠R⁠S = வென்ட்ரிக்கிள்கள் தூண்டல், T = வென்ட்ரிக்கிள்கள் மீள்தல். ஆரிக்கிள்-வென்ட்ரிக்கிள் வால்வுகள் மூடும்போது 'லப்', அரைச்சந்திர வால்வுகள் மூடும்போது 'டப்'.","t6":"இரத்த ஓட்ட வகைகள்: திறந்த (கரப்பான்: இரத்தம் உடல் இடைவெளிகளில் ஓடுகிறது) அல்லது மூடிய (மண்புழு, முதுகெலும்பிகள்: எப்போதும் குழாய்களில்). மீன்களில் ஒற்றை இரத்த ஓட்டம் (2 அறை இதயம்); தவளைகள், பெரும்பாலான ஊர்வனவற்றில் முழுமையற்ற இரட்டை; பறவைகள், பாலூட்டிகளில் 4 அறைகளுடன் முழுமையான இரட்டை.","t7":"கட்டுப்பாடு: சைனோ-ஏட்ரியல் கணு தாளத்தை அமைக்கிறது; பரிவு நரம்புகளும் அட்ரினலினும் இதயத்தை வேகப்படுத்துகின்றன, வேகஸ் (இணைப்பரிவு) நரம்பு மெதுவாக்குகிறது. கோளாறுகள்: உயர் இரத்த அழுத்தம் (140/90 மி.மீ Hg அல்லது அதிகம்), இதயத் தமனி நோய், ஆஞ்சைனா (நெஞ்சு வலி), இதயச் செயலிழப்பு. நெஞ்சு வலி அல்லது மூச்சுத் திணறல் இருந்தால் உடனே மருத்துவரை அணுகவும்.","q5":"ஓர் இதயம் நிமிடத்துக்கு {hr} முறை துடிக்கிறது. ஒரு இதயச் சுழற்சி எவ்வளவு நேரம், ஒரு நிமிடத்தில் எத்தனை 'லப்-டப்' இணைகள் கேட்கும்?","s5a":"ஒரு சுழற்சி = 60 s ÷ {hr} = {T} s","s5b":"ஒவ்வொரு சுழற்சியிலும் ஒரு லப் (ஆரிக்கிள்-வென்ட்ரிக்கிள் வால்வுகள் மூடல்), ஒரு டப் (அரைச்சந்திர வால்வுகள் மூடல்) → {hr} இணைகள்","a5":"{T} s; {hr} லப்-டப் இணைகள்","q6":"{an} இல் எந்த வகை இரத்த ஓட்டம் உள்ளது?","s6a":"இரண்டு கேள்விகள்: இரத்தம் எப்போதும் குழாய்களிலேயே உள்ளதா (மூடிய)? ஒரு சுற்றில் அது இதயம் வழியே எத்தனை முறை செல்கிறது?","an.0":"கரப்பான்","an.1":"மண்புழு","an.2":"மீன்","an.3":"தவளை","an.4":"புறா","pw.0":"திறந்த: ஹீமோலிம்ஃப் உடல் இடைவெளிகளில் ஓடுகிறது","pw.1":"மூடிய: இரத்தம் எப்போதும் குழாய்களில்","pw.2":"மூடிய, ஒற்றை ஓட்டம்: 2 அறை இதயம் → செவுள்கள் → உடல்","pw.3":"மூடிய, முழுமையற்ற இரட்டை ஓட்டம்: 3 அறை இதயம், சிறிது கலப்பு","pw.4":"மூடிய, முழுமையான இரட்டை ஓட்டம்: 4 அறை இதயம்","q7":"இரத்த அழுத்தப் பரிசோதனையில் {bp} மி.மீ Hg வருகிறது. இயல்பு மதிப்புடன் ஒப்பிட்டால் எப்படி?","s7a":"இயல்பு ≈ 120/80 மி.மீ Hg (சுருக்க / விரிவு); 140/90 அல்லது அதிகம் உயர் இரத்த அழுத்தம்.","bp.0":"{bp}: இரு எண்களும் 120/80 க்குக் கீழ் → இயல்பு","bp.1":"{bp}: 120/80 ஐ விடச் சற்று அதிகம், 140/90 க்குக் கீழ் → மீண்டும் சோதியுங்கள், உப்பு குறைவு, உடற்பயிற்சி அதிகம்","bp.2":"{bp}: 140/90 க்கு மேல் → உயர் இரத்த அழுத்தம்","bpa.0":"இயல்பு","bpa.1":"சற்று அதிகம்: மீண்டும் சோதியுங்கள்","bpa.2":"அதிகம் (உயர் இரத்த அழுத்தம்): மருத்துவரை அணுகவும்",
  "name":"இதயம் மற்றும் இரத்த ஓட்டம்",
  "fsub":"இதய வெளியீடு (நிமிடத்துக்கு உந்தப்படும் இரத்தம்) = இதயத் துடிப்பு வீதம் × ஒரு துடிப்பின் இரத்த அளவு",
  "idea":"இதயம் அருகருகே உள்ள இரண்டு பம்புகள்: வலப்பக்கம் இரத்தத்தை நுரையீரலுக்கும், இடப்பக்கம் உடல் முழுவதற்கும் அனுப்புகிறது. வேகமான அல்லது வலுவான துடிப்புகள் ஒவ்வொரு நிமிடமும் அதிக இரத்தத்தை உந்துகின்றன.",
  "p.hr":"இதயத் துடிப்பு வீதம் (துடிப்பு/நிமி)","p.sv":"ஒரு துடிப்பின் இரத்த அளவு","p.V":"இரத்தத்தின் அளவு",
  "ex.rest":"🪑 வகுப்பில் ஓய்வாக","ex.sprint":"🏃 ஓட்டப்பந்தயம்","ex.athlete":"🩺 தடகள வீரர் மருத்துவப் பரிசோதனை","ex.child":"🧒 குழந்தையின் இதயம்",
  "v.co":"இதய வெளியீடு","v.day":"ஒரு நாளில் உந்தப்படுவது","v.tc":"ஒரு சுற்றுக்கான நேரம்",
  "u.lpm":"L/நிமி",
  "c.lungs":"நுரையீரல்கள்","c.body":"உடல்","c.ra":"வலது ஆரிக்கிள்","c.rv":"வலது வென்ட்ரிக்கிள்","c.la":"இடது ஆரிக்கிள்","c.lv":"இடது வென்ட்ரிக்கிள்","c.hr":"♥ {h} துடிப்பு/நிமி","c.round":"ஒரு சுற்று: {s} s",
  "t1":"ஒவ்வொரு துடிப்பும் {sv} mL இரத்தத்தை வெளியே தள்ளுகிறது; நிமிடத்துக்கு {hr} துடிப்புகள் → {co} L/நிமி.",
  "t2":"மொத்த {v} L இரத்தமும் சுமார் {s} s இல் ஒரு சுற்று வருகிறது.",
  "t3.rest":"கேளுங்கள்: 15 s உங்கள் நாடித் துடிப்பை எண்ணி 4 ஆல் பெருக்குங்கள். அது 72 க்கு அருகில் உள்ளதா?",
  "t3.sprint":"தசைகளுக்கு மிக அதிக ஆக்சிஜன் தேவை: இதயம் வேகமாகத் துடிக்கிறது, ஒவ்வொரு துடிப்பிலும் அதிக இரத்தத்தையும் தள்ளுகிறது.",
  "t3.athlete":"பயிற்சி பெற்ற இதயம் வலுவானது: குறைந்த துடிப்புகளிலேயே அதே 5 L/நிமி உந்துகிறது, எனவே ஓய்வு நாடித் துடிப்பு குறைவு.",
  "t3.child":"குழந்தையின் இதயம் சிறியது (ஒரு துடிப்பில் குறைந்த இரத்தம்), எனவே இரத்தம் ஓடிக்கொண்டிருக்க வேகமாகத் துடிக்கிறது.",
  "t4":"இரட்டை இரத்த ஓட்டம்: ஒரு சுற்றில் இரத்தம் இதயத்தின் வழியே இரண்டு முறை செல்கிறது — வலப்பக்கம் → நுரையீரல் → இடப்பக்கம் → உடல்.",
  "q1":"பலகையில்: இதயத் துடிப்பு வீதம் நிமிடத்துக்கு {hr}, ஒரு துடிப்பின் இரத்த அளவு {sv} mL, இரத்தத்தின் அளவு {v} L. இதய வெளியீட்டையும் ஒரு சுற்றுக்கான நேரத்தையும் காண்க.",
  "s1a":"இதய வெளியீடு = {hr} × {sv} mL = நிமிடத்துக்கு {co} L",
  "s1b":"ஒரு சுற்று நேரம் = {v} ÷ {co} × 60 = {s} s",
  "a1":"நிமிடத்துக்கு {co} L; ஒரு சுற்று {s} s இல்",
  "q2":"15 s நாடித் துடிப்பை எண்ணியபோது {n} துடிப்புகள் கிடைத்தன. ஒரு துடிப்பின் இரத்த அளவு {sv} mL. இதய வெளியீடு என்ன?",
  "s2a":"இதயத் துடிப்பு வீதம் = {n} × 4 = நிமிடத்துக்கு {hr}",
  "s2b":"இதய வெளியீடு = {hr} × {sv} mL = நிமிடத்துக்கு {co} L",
  "a2":"நிமிடத்துக்கு {co} L",
  "q3":"ஒரு தடகள வீரரின் இதயம் ஓய்வில் நிமிடத்துக்கு 5 L உந்துகிறது; ஒரு துடிப்பின் இரத்த அளவு {sv} mL. ஓய்வு இதயத் துடிப்பு வீதம் என்ன?",
  "s3a":"துடிப்பு வீதம் = இதய வெளியீடு ÷ ஒரு துடிப்பின் இரத்த அளவு",
  "a3":"நிமிடத்துக்கு {hr} துடிப்புகள்",
  "q4":"உடலில் 5 L இரத்தம் உள்ளது. உடற்பயிற்சியின்போது இதயம் நிமிடத்துக்கு {co} L உந்துகிறது. இரத்தம் ஒரு சுற்று வர எவ்வளவு நேரம் ஆகும்?",
  "s4a":"நேரம் = 5 L ÷ நிமிடத்துக்கு {co} L = {m} நிமிடம்",
  "a4":"{s} s"
 },
 kn:{
  "sw.rest":"ನೀವು ತರಗತಿಯಲ್ಲಿ ಕುಳಿತು ವಿಶ್ರಾಂತಿ ಪಡೆಯುತ್ತಿದ್ದೀರಿ. ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {hr} ಬಾರಿ ಬಡಿಯುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ {sv} mL (ಮಿಲಿಲೀಟರ್) ರಕ್ತವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ.","sw.sprint":"ನೀವು ಓಟದ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ವೇಗವಾಗಿ ಓಡುತ್ತಿದ್ದೀರಿ. ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {hr} ಬಾರಿ ಬಡಿಯುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ {sv} mL (ಮಿಲಿಲೀಟರ್) ರಕ್ತವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ.","sw.athlete":"ಒಬ್ಬ ಕ್ರೀಡಾಪಟು ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಯಲ್ಲಿ ವಿಶ್ರಾಂತಿಯಲ್ಲಿದ್ದಾರೆ. ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {hr} ಬಾರಿ ಬಡಿಯುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ {sv} mL (ಮಿಲಿಲೀಟರ್) ರಕ್ತವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ.","sw.child":"ಒಂದು ಚಿಕ್ಕ ಮಗು ಕುಳಿತು ವಿಶ್ರಾಂತಿ ಪಡೆಯುತ್ತಿದೆ. ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {hr} ಬಾರಿ ಬಡಿಯುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ {sv} mL (ಮಿಲಿಲೀಟರ್) ರಕ್ತವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ.","sw.idea":"<b>ಹೃದಯ</b> ಎರಡು ಪಂಪುಗಳಿರುವ ಒಂದು ಸ್ನಾಯು: ಬಲ ಭಾಗ ಆಮ್ಲಜನಕಕ್ಕಾಗಿ ರಕ್ತವನ್ನು ಶ್ವಾಸಕೋಶಗಳಿಗೆ ಕಳುಹಿಸುತ್ತದೆ, ಎಡ ಭಾಗ ಅದನ್ನು ಇಡೀ ದೇಹಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ.","sw.pump":"ಪ್ರತಿ ನಿಮಿಷ ಪಂಪ್ ಆಗುವ ರಕ್ತ: {hr} × {sv} = {ml} mL = <b>{co} L</b> (ಲೀಟರ್: 1 L = 1000 mL). ಇದೇ ವೇಗದಲ್ಲಿ ಇಡೀ ದಿನದಲ್ಲಿ ಸುಮಾರು {day} L ಆಗುತ್ತದೆ!","sw.trip":"ದೇಹದಲ್ಲಿ {V} L ರಕ್ತವಿದೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿಗೆ {V} ÷ {co} × 60 ≈ <b>{tc} ಸೆಕೆಂಡುಗಳು</b> ಬೇಕು.","sw.xsprint":"ಓಡುವ ಸ್ನಾಯುಗಳಿಗೆ ಹೆಚ್ಚು ಆಮ್ಲಜನಕ ಬೇಕು, ಆದ್ದರಿಂದ ಹೃದಯ ವೇಗವಾಗಿ ಮತ್ತು ಬಲವಾಗಿ ಬಡಿಯುತ್ತದೆ.","sw.xathlete":"ತರಬೇತಿ ಪಡೆದ ಹೃದಯ ಹೆಚ್ಚು ಬಲವಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಕಡಿಮೆ ಬಡಿತಗಳು ಸಾಕು.","sw.xchild":"ಚಿಕ್ಕ ಹೃದಯ ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ ಕಡಿಮೆ ರಕ್ತ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ವೇಗವಾಗಿ ಬಡಿಯುತ್ತದೆ.","sw.tryE":"ಪ್ರಯತ್ನಿಸಿ: ನೋಟವನ್ನು 🫀 ಗೆ ಬದಲಿಸಿ, ಹೃದಯ ಬಡಿತದ ದರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ; ರಕ್ತದ ಸುತ್ತು ವೇಗವಾಗುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹೃದಯ ಬಡಿತದ ದರದ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಕೆಂಪು \"ಬಡಿತ/ನಿಮಿ\" ಗುರುತು ಮತ್ತು ರಕ್ತದ ಚುಕ್ಕೆಗಳು ವೇಗವಾಗುವುದನ್ನು ನೋಡಿ.",
  "p.md":"ನೋಟ","v.cyc":"ಒಂದು ಹೃದಯ ಚಕ್ರ","v.mode2":"ನೋಟ: ಹೃದಯ ವಿದ್ಯುತ್ ಲೇಖ, ಹೃದಯ ಚಕ್ರ","c.ecg":"ಹೃದಯ ವಿದ್ಯುತ್ ಲೇಖ: ಒಂದು ಬಡಿತದ ವಿದ್ಯುತ್ ಚಟುವಟಿಕೆ","c.as":"ಹೃತ್ಕರ್ಣ ಸಂಕೋಚನ","c.vs":"ಹೃತ್ಕುಕ್ಷಿ ಸಂಕೋಚನ","c.di":"ಜಂಟಿ ವಿಕಸನ","c.lub":"ಲಬ್: ಹೃತ್ಕರ್ಣ-ಹೃತ್ಕುಕ್ಷಿ ಕವಾಟ ಮುಚ್ಚುವುದು","c.dub":"ಡಬ್: ಅರ್ಧಚಂದ್ರ ಕವಾಟ ಮುಚ್ಚುವುದು","t5":"ರಚನೆ: 4 ಕೋಣೆಗಳು; ಹೃತ್ಕರ್ಣ ಮತ್ತು ಹೃತ್ಕುಕ್ಷಿಗಳ ನಡುವೆ ತ್ರಿದಳ (ಬಲ), ದ್ವಿದಳ ಅಥವಾ ಮಿಟ್ರಲ್ (ಎಡ) ಕವಾಟಗಳು; ನಿರ್ಗಮನಗಳಲ್ಲಿ ಅರ್ಧಚಂದ್ರ ಕವಾಟಗಳು. ಸೈನೊ-ಏಟ್ರಿಯಲ್ ಗಂಟು (ಲಯ ನಿಯಂತ್ರಕ) ಪ್ರತಿ ಬಡಿತ ಆರಂಭಿಸುತ್ತದೆ: ನಿಮಿಷಕ್ಕೆ {hr} ಬಡಿತದಲ್ಲಿ ಒಂದು ಚಕ್ರ {T} s.","t5e":"{T} s ಹೃದಯ ಚಕ್ರ: ಹೃತ್ಕರ್ಣ ಸಂಕೋಚನ {a} s → ಹೃತ್ಕುಕ್ಷಿ ಸಂಕೋಚನ {v} s → ಜಂಟಿ ವಿಕಸನ {d} s. ಹೃದಯ ವಿದ್ಯುತ್ ಲೇಖ: P = ಹೃತ್ಕರ್ಣಗಳ ಪ್ರಚೋದನೆ, Q⁠R⁠S = ಹೃತ್ಕುಕ್ಷಿಗಳ ಪ್ರಚೋದನೆ, T = ಹೃತ್ಕುಕ್ಷಿಗಳ ಚೇತರಿಕೆ. ಹೃತ್ಕರ್ಣ-ಹೃತ್ಕುಕ್ಷಿ ಕವಾಟ ಮುಚ್ಚಿದಾಗ 'ಲಬ್', ಅರ್ಧಚಂದ್ರ ಕವಾಟ ಮುಚ್ಚಿದಾಗ 'ಡಬ್'.","t6":"ಪರಿಚಲನೆಯ ಬಗೆಗಳು: ತೆರೆದ (ಜಿರಳೆ: ರಕ್ತ ದೇಹದ ಖಾಲಿ ಜಾಗಗಳಲ್ಲಿ ಹರಿಯುತ್ತದೆ) ಅಥವಾ ಮುಚ್ಚಿದ (ಎರೆಹುಳು, ಕಶೇರುಕಗಳು: ಯಾವಾಗಲೂ ನಾಳಗಳಲ್ಲಿ). ಮೀನುಗಳಲ್ಲಿ ಏಕ ಪರಿಚಲನೆ (2 ಕೋಣೆ ಹೃದಯ); ಕಪ್ಪೆ, ಹೆಚ್ಚಿನ ಸರೀಸೃಪಗಳಲ್ಲಿ ಅಪೂರ್ಣ ದ್ವಿ; ಪಕ್ಷಿ, ಸಸ್ತನಿಗಳಲ್ಲಿ 4 ಕೋಣೆಗಳೊಂದಿಗೆ ಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ.","t7":"ನಿಯಂತ್ರಣ: ಸೈನೊ-ಏಟ್ರಿಯಲ್ ಗಂಟು ಲಯ ನಿರ್ಧರಿಸುತ್ತದೆ; ಅನುವೇದನ ನರಗಳು ಮತ್ತು ಅಡ್ರಿನಲಿನ್ ಹೃದಯ ವೇಗ ಹೆಚ್ಚಿಸುತ್ತವೆ, ವೇಗಸ್ (ಪರಾನುವೇದನ) ನರ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಅಸ್ವಸ್ಥತೆಗಳು: ಅಧಿಕ ರಕ್ತದೊತ್ತಡ (140/90 ಮಿ.ಮೀ Hg ಅಥವಾ ಹೆಚ್ಚು), ಹೃದಯ ಧಮನಿ ರೋಗ, ಆಂಜೈನಾ (ಎದೆನೋವು), ಹೃದಯ ವೈಫಲ್ಯ. ಎದೆನೋವು ಅಥವಾ ಉಸಿರುಗಟ್ಟಿದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","q5":"ಒಂದು ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {hr} ಬಾರಿ ಬಡಿಯುತ್ತದೆ. ಒಂದು ಹೃದಯ ಚಕ್ರ ಎಷ್ಟು ಸಮಯ, ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಎಷ್ಟು 'ಲಬ್-ಡಬ್' ಜೊತೆಗಳು ಕೇಳಿಸುತ್ತವೆ?","s5a":"ಒಂದು ಚಕ್ರ = 60 s ÷ {hr} = {T} s","s5b":"ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಒಂದು ಲಬ್ (ಹೃತ್ಕರ್ಣ-ಹೃತ್ಕುಕ್ಷಿ ಕವಾಟ ಮುಚ್ಚುವುದು), ಒಂದು ಡಬ್ (ಅರ್ಧಚಂದ್ರ ಕವಾಟ ಮುಚ್ಚುವುದು) → {hr} ಜೊತೆಗಳು","a5":"{T} s; {hr} ಲಬ್-ಡಬ್ ಜೊತೆಗಳು","q6":"{an} ಯಲ್ಲಿ ಯಾವ ಬಗೆಯ ಪರಿಚಲನೆ ಇದೆ?","s6a":"ಎರಡು ಪ್ರಶ್ನೆ ಕೇಳಿ: ರಕ್ತ ಯಾವಾಗಲೂ ನಾಳಗಳಲ್ಲೇ ಇರುತ್ತದೆಯೇ (ಮುಚ್ಚಿದ)? ಒಂದು ಸುತ್ತಿನಲ್ಲಿ ಅದು ಹೃದಯದ ಮೂಲಕ ಎಷ್ಟು ಬಾರಿ ಹೋಗುತ್ತದೆ?","an.0":"ಜಿರಳೆ","an.1":"ಎರೆಹುಳು","an.2":"ಮೀನು","an.3":"ಕಪ್ಪೆ","an.4":"ಪಾರಿವಾಳ","pw.0":"ತೆರೆದ: ಹೀಮೋಲಿಂಫ್ ದೇಹದ ಖಾಲಿ ಜಾಗಗಳಲ್ಲಿ ಹರಿಯುತ್ತದೆ","pw.1":"ಮುಚ್ಚಿದ: ರಕ್ತ ಯಾವಾಗಲೂ ನಾಳಗಳಲ್ಲಿ","pw.2":"ಮುಚ್ಚಿದ, ಏಕ ಪರಿಚಲನೆ: 2 ಕೋಣೆ ಹೃದಯ → ಕಿವಿರುಗಳು → ದೇಹ","pw.3":"ಮುಚ್ಚಿದ, ಅಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ: 3 ಕೋಣೆ ಹೃದಯ, ಸ್ವಲ್ಪ ಬೆರೆಯುವಿಕೆ","pw.4":"ಮುಚ್ಚಿದ, ಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ: 4 ಕೋಣೆ ಹೃದಯ","q7":"ರಕ್ತದೊತ್ತಡ ಪರೀಕ್ಷೆಯಲ್ಲಿ {bp} ಮಿ.ಮೀ Hg ಬಂದಿದೆ. ಇದು ಸಾಮಾನ್ಯ ಮೌಲ್ಯಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಹೇಗಿದೆ?","s7a":"ಸಾಮಾನ್ಯ ≈ 120/80 ಮಿ.ಮೀ Hg (ಸಂಕೋಚನ / ವಿಕಸನ); 140/90 ಅಥವಾ ಹೆಚ್ಚು ಅಧಿಕ ರಕ್ತದೊತ್ತಡ.","bp.0":"{bp}: ಎರಡೂ ಸಂಖ್ಯೆಗಳು 120/80 ಕ್ಕಿಂತ ಕಡಿಮೆ → ಸಾಮಾನ್ಯ","bp.1":"{bp}: 120/80 ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು, 140/90 ಕ್ಕಿಂತ ಕಡಿಮೆ → ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ, ಉಪ್ಪು ಕಡಿಮೆ, ವ್ಯಾಯಾಮ ಹೆಚ್ಚು","bp.2":"{bp}: 140/90 ಕ್ಕಿಂತ ಹೆಚ್ಚು → ಅಧಿಕ ರಕ್ತದೊತ್ತಡ","bpa.0":"ಸಾಮಾನ್ಯ","bpa.1":"ಸ್ವಲ್ಪ ಹೆಚ್ಚು: ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ","bpa.2":"ಹೆಚ್ಚು (ಅಧಿಕ ರಕ್ತದೊತ್ತಡ): ವೈದ್ಯರನ್ನು ಕಾಣಿ",
  "name":"ಹೃದಯ ಮತ್ತು ರಕ್ತ ಪರಿಚಲನೆ",
  "fsub":"ಹೃದಯದ ಹೊರಹರಿವು (ನಿಮಿಷಕ್ಕೆ ಪಂಪ್ ಆಗುವ ರಕ್ತ) = ಹೃದಯ ಬಡಿತದ ದರ × ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ",
  "idea":"ಹೃದಯ ಅಕ್ಕಪಕ್ಕದ ಎರಡು ಪಂಪ್‌ಗಳು: ಬಲಭಾಗ ರಕ್ತವನ್ನು ಶ್ವಾಸಕೋಶಗಳಿಗೆ, ಎಡಭಾಗ ಇಡೀ ದೇಹಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ. ವೇಗದ ಅಥವಾ ಬಲವಾದ ಬಡಿತಗಳು ಪ್ರತಿ ನಿಮಿಷ ಹೆಚ್ಚು ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತವೆ.",
  "p.hr":"ಹೃದಯ ಬಡಿತದ ದರ (ಬಡಿತ/ನಿಮಿ)","p.sv":"ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ","p.V":"ರಕ್ತದ ಪ್ರಮಾಣ",
  "ex.rest":"🪑 ತರಗತಿಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ","ex.sprint":"🏃 ಓಟದ ಸ್ಪರ್ಧೆ","ex.athlete":"🩺 ಕ್ರೀಡಾಪಟುವಿನ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ","ex.child":"🧒 ಮಗುವಿನ ಹೃದಯ",
  "v.co":"ಹೃದಯದ ಹೊರಹರಿವು","v.day":"ಒಂದು ದಿನದಲ್ಲಿ ಪಂಪ್","v.tc":"ಒಂದು ಸುತ್ತಿನ ಸಮಯ",
  "u.lpm":"L/ನಿಮಿ",
  "c.lungs":"ಶ್ವಾಸಕೋಶಗಳು","c.body":"ದೇಹ","c.ra":"ಬಲ ಹೃತ್ಕರ್ಣ","c.rv":"ಬಲ ಹೃತ್ಕುಕ್ಷಿ","c.la":"ಎಡ ಹೃತ್ಕರ್ಣ","c.lv":"ಎಡ ಹೃತ್ಕುಕ್ಷಿ","c.hr":"♥ {h} ಬಡಿತ/ನಿಮಿ","c.round":"ಒಂದು ಸುತ್ತು: {s} s",
  "t1":"ಪ್ರತಿ ಬಡಿತ {sv} mL ರಕ್ತವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ; ನಿಮಿಷಕ್ಕೆ {hr} ಬಡಿತಗಳು → {co} L/ನಿಮಿ.",
  "t2":"ಒಟ್ಟು {v} L ರಕ್ತ ಸುಮಾರು {s} s ನಲ್ಲಿ ಒಂದು ಸುತ್ತು ಬರುತ್ತದೆ.",
  "t3.rest":"ಕೇಳಿ: 15 s ನಿಮ್ಮ ನಾಡಿ ಎಣಿಸಿ 4 ರಿಂದ ಗುಣಿಸಿ. ಅದು 72 ರ ಹತ್ತಿರ ಇದೆಯೇ?",
  "t3.sprint":"ಸ್ನಾಯುಗಳಿಗೆ ಬಹಳ ಹೆಚ್ಚು ಆಕ್ಸಿಜನ್ ಬೇಕು: ಹೃದಯ ವೇಗವಾಗಿ ಬಡಿಯುತ್ತದೆ, ಪ್ರತಿ ಬಡಿತದಲ್ಲಿ ಹೆಚ್ಚು ರಕ್ತವನ್ನೂ ತಳ್ಳುತ್ತದೆ.",
  "t3.athlete":"ತರಬೇತಿ ಪಡೆದ ಹೃದಯ ಬಲವಾಗಿರುತ್ತದೆ: ಕಡಿಮೆ ಬಡಿತಗಳಲ್ಲೇ ಅದೇ 5 L/ನಿಮಿ ಪಂಪ್ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಶ್ರಾಂತಿಯ ನಾಡಿ ಕಡಿಮೆ.",
  "t3.child":"ಮಗುವಿನ ಹೃದಯ ಚಿಕ್ಕದು (ಪ್ರತಿ ಬಡಿತಕ್ಕೆ ಕಡಿಮೆ ರಕ್ತ), ಆದ್ದರಿಂದ ರಕ್ತ ಚಲಿಸುತ್ತಿರಲು ವೇಗವಾಗಿ ಬಡಿಯುತ್ತದೆ.",
  "t4":"ದ್ವಿ ಪರಿಚಲನೆ: ಒಂದು ಸುತ್ತಿನಲ್ಲಿ ರಕ್ತ ಹೃದಯದ ಮೂಲಕ ಎರಡು ಬಾರಿ ಹಾದುಹೋಗುತ್ತದೆ — ಬಲಭಾಗ → ಶ್ವಾಸಕೋಶ → ಎಡಭಾಗ → ದೇಹ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಹೃದಯ ಬಡಿತದ ದರ ನಿಮಿಷಕ್ಕೆ {hr}, ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ {sv} mL, ರಕ್ತದ ಪ್ರಮಾಣ {v} L. ಹೃದಯದ ಹೊರಹರಿವು ಮತ್ತು ಒಂದು ಸುತ್ತಿನ ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಹೃದಯದ ಹೊರಹರಿವು = {hr} × {sv} mL = ನಿಮಿಷಕ್ಕೆ {co} L",
  "s1b":"ಒಂದು ಸುತ್ತಿನ ಸಮಯ = {v} ÷ {co} × 60 = {s} s",
  "a1":"ನಿಮಿಷಕ್ಕೆ {co} L; ಒಂದು ಸುತ್ತು {s} s ನಲ್ಲಿ",
  "q2":"15 s ನಾಡಿ ಎಣಿಸಿದಾಗ {n} ಬಡಿತಗಳು ಸಿಕ್ಕವು. ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ {sv} mL. ಹೃದಯದ ಹೊರಹರಿವು ಎಷ್ಟು?",
  "s2a":"ಬಡಿತದ ದರ = {n} × 4 = ನಿಮಿಷಕ್ಕೆ {hr}",
  "s2b":"ಹೃದಯದ ಹೊರಹರಿವು = {hr} × {sv} mL = ನಿಮಿಷಕ್ಕೆ {co} L",
  "a2":"ನಿಮಿಷಕ್ಕೆ {co} L",
  "q3":"ಒಬ್ಬ ಕ್ರೀಡಾಪಟುವಿನ ಹೃದಯ ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ನಿಮಿಷಕ್ಕೆ 5 L ಪಂಪ್ ಮಾಡುತ್ತದೆ; ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ {sv} mL. ವಿಶ್ರಾಂತಿಯ ಹೃದಯ ಬಡಿತದ ದರ ಎಷ್ಟು?",
  "s3a":"ಬಡಿತದ ದರ = ಹೃದಯದ ಹೊರಹರಿವು ÷ ಪ್ರತಿ ಬಡಿತದ ರಕ್ತ",
  "a3":"ನಿಮಿಷಕ್ಕೆ {hr} ಬಡಿತಗಳು",
  "q4":"ದೇಹದಲ್ಲಿ 5 L ರಕ್ತವಿದೆ. ವ್ಯಾಯಾಮದ ವೇಳೆ ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {co} L ಪಂಪ್ ಮಾಡುತ್ತದೆ. ರಕ್ತ ಒಂದು ಸುತ್ತು ಬರಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s4a":"ಸಮಯ = 5 L ÷ ನಿಮಿಷಕ್ಕೆ {co} L = {m} ನಿಮಿಷ",
  "a4":"{s} s"
 }
},
kw:{
  en:{ecgw:["ecg","ekg","electrocardiogram","cardiac cycle","lub","heart sound","systole","diastole"],
    law:["cardiac cycle","electrocardiogram","double circulation","open circulation","hypertension","heart","cardiac","circulation","beat","heart rate","stroke volume","pulse","ventricle","atrium","bpm","blood"],
    ex:{rest:["resting","at rest","sitting","in class","student"],sprint:["sprint","running","race","exercise"],athlete:["athlete","trained","check-up","checkup","doctor","clinic"],child:["child","kid","baby","toddler"]},
    param:{hr:["rate"],sv:["stroke"],V:["blood"]},
    bpm:["bpm","beats","per minute","/min"],litre:["litre","liter"]},
  es:{ecgw:["electrocardiograma","ecg","ciclo cardíaco","ciclo cardiaco","ruidos cardíacos","sístole","diástole"],
    law:["ciclo cardíaco","electrocardiograma","circulación doble","hipertensión","corazón","cardíac","circulación","frecuencia cardíaca","frecuencia cardiaca","volumen sistólico","pulso","latido","ventrículo","aurícula","sangre"],
    ex:{rest:["reposo","en clase","sentado"],sprint:["carrera","corriendo","esprint"],athlete:["deportista","revisión médica","entrenad"],child:["niño","niña","infantil"]},
    param:{hr:["frecuencia"],sv:["sistólico"],V:["sangre"]},
    bpm:["latidos","lpm","por minuto"],litre:["litro"]},
  hi:{ecgw:["विद्युत हृद् लेख","ईसीजी","हृद् चक्र","हृदय चक्र","लब डब","प्रकुंचन"],
    law:["हृद् चक्र","विद्युत हृद् लेख","उच्च रक्तदाब","हृदय","दिल","धड़कन","हृदय दर","नाड़ी","नब्ज़","परिसंचरण","रक्त","निलय","अलिंद"],
    ex:{rest:["आराम","कक्षा","बैठ"],sprint:["दौड़","धावक","स्प्रिंट"],athlete:["खिलाड़ी","एथलीट","जाँच","डॉक्टर"],child:["बच्चे","बच्चा","शिशु"]},
    param:{hr:["हृदय दर"],sv:["प्रति धड़कन"],V:["रक्त"]},
    bpm:["धड़कन","प्रति मिनट","बार"],litre:["लीटर"]},
  te:{ecgw:["విద్యుత్ హృదయ లేఖ","ఈసీజీ","హృదయ చక్రం","లబ్ డబ్","సంకోచం"],
    law:["హృదయ చక్రం","విద్యుత్ హృదయ లేఖ","అధిక రక్తపోటు","గుండె","హృదయ","స్పందన","నాడి","రక్త ప్రసరణ","ద్వంద్వ ప్రసరణ","రక్తం","జఠరిక","కర్ణిక"],
    ex:{rest:["విశ్రాంతి","తరగతి","కూర్చ"],sprint:["పరుగు","పరుగెత్త","స్ప్రింట్"],athlete:["క్రీడాకారు","అథ్లెట్","తనిఖీ","వైద్యు"],child:["పిల్లల","పిల్లవాడు","చిన్నారి","బిడ్డ"]},
    param:{hr:["స్పందన రేటు"],V:["రక్త పరిమాణం"]},
    bpm:["స్పందన","సార్లు","నిమిషానికి"],litre:["లీటర"]},
  ta:{ecgw:["இதய மின் வரைபட","இசிஜி","இதயச் சுழற்சி","லப் டப்"],
    law:["இதயச் சுழற்சி","இதய மின் வரைபட","உயர் இரத்த அழுத்த","இதயம்","இதய","துடிப்பு","நாடி","இரத்த ஓட்டம்","இரட்டை இரத்த","இரத்தம்","வென்ட்ரிக்கிள்","ஆரிக்கிள்"],
    ex:{rest:["ஓய்வு","வகுப்பு","அமர்ந்"],sprint:["ஓட்டப்பந்தய","வேகமாக ஓடு","ஓடும்"],athlete:["தடகள","விளையாட்டு வீர","பரிசோதனை","மருத்துவர்"],child:["குழந்தை","சிறுவ","சிறுமி"]},
    param:{hr:["துடிப்பு வீத"],V:["இரத்தத்தின் அளவு"]},
    bpm:["துடிப்பு","முறை"],litre:["லிட்டர்"]},
  kn:{ecgw:["ಹೃದಯ ವಿದ್ಯುತ್ ಲೇಖ","ಇಸಿಜಿ","ಹೃದಯ ಚಕ್ರ","ಲಬ್ ಡಬ್"],
    law:["ಹೃದಯ ಚಕ್ರ","ಹೃದಯ ವಿದ್ಯುತ್ ಲೇಖ","ಅಧಿಕ ರಕ್ತದೊತ್ತಡ","ಹೃದಯ","ಬಡಿತ","ನಾಡಿ","ರಕ್ತ ಪರಿಚಲನೆ","ದ್ವಿ ಪರಿಚಲನೆ","ರಕ್ತ","ಹೃತ್ಕುಕ್ಷಿ","ಹೃತ್ಕರ್ಣ"],
    ex:{rest:["ವಿಶ್ರಾಂತಿ","ತರಗತಿ","ಕುಳಿತ"],sprint:["ಓಟ","ಓಡು","ಸ್ಪ್ರಿಂಟ್"],athlete:["ಕ್ರೀಡಾಪಟು","ಅಥ್ಲೀಟ್","ತಪಾಸಣೆ","ವೈದ್ಯ"],child:["ಮಗು","ಮಗುವ","ಮಕ್ಕಳ"]},
    param:{hr:["ಬಡಿತದ ದರ"],V:["ರಕ್ತದ ಪ್ರಮಾಣ"]},
    bpm:["ಬಡಿತ","ಬಾರಿ"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
