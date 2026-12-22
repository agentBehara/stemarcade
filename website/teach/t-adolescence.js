// Adolescence: Growing Up Healthy — STEM Arcade Teacher Board topic (NCERT Class 7–8 level, general health education). One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,person,pick,rint}=TB;
const ID='adolescence', tx=TB.tr(ID);
// NCERT table: % of full height reached at each age (average values; every person differs)
const PB={9:75,10:78,11:81,12:84,13:88,14:92,15:95,16:98,17:99,18:100}, PG={9:81,10:84,11:88,12:91,13:95,14:98,15:99,16:99.5,17:100,18:100};
// schematic average heights (cm) for the chart
const HG=[133,138,144,151,156,159,161,162,163,163,163], HB=[133,138,143,149,156,163,169,173,175,176,177];
const MY=['ex','pim','cry','eat','tall'];
const age=p=>clamp(Math.round(p.age),9,18);
TB.topic({
id:ID, subj:'bio', ord:5, short:'H = h ÷ % × 100',
hint:[],
route:[{kw:'ad',s:14}],
formula:'full height ≈ present height ÷ (% of full height) × 100',
params:{ age:{l:'p.age',u:'',min:9,max:18,step:1}, h:{l:'p.h',u:'cm',min:110,max:185,step:1}, sleep:{l:'p.sleep',u:'h',min:5,max:11,step:0.5} },
examples:[
  {id:'check',set:{age:12,h:148,sleep:9}},
  {id:'hygiene',set:{age:13,h:155,sleep:8}},
  {id:'food',set:{age:14,h:160,sleep:9}},
  {id:'sport',set:{age:15,h:165,sleep:7}},
  {id:'myths',set:{age:12,h:146,sleep:9}}
],
calc(p){ const a=age(p), pb=PB[a], pg=PG[a]; return {a,pb,pg,fb:p.h/pb*100,fg:p.h/pg*100,sl:p.sleep<8?'low':p.sleep>10?'hi':'ok'}; },
vals(p,r){ return [[tx('p.age'),fmt(r.a)],[tx('v.pb'),fmt(r.pb)+' % → '+fmt(r.fb,0)+' cm'],[tx('v.pg'),fmt(r.pg)+' % → '+fmt(r.fg,0)+' cm'],[tx('p.sleep'),fmt(p.sleep)+' h']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], id=['check','hygiene','food','sport','myths'].includes(ex.id)?ex.id:'check', h=fmt(p.h), a=fmt(r.a), s=fmt(p.sleep);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const who=S((r.a===11||r.a===18)?'whoAn':'whoA',{a}), sl=r.sl==='low'?'Low':r.sl==='hi'?'Hi':'Ok';
  out.push(S('i.'+id,{who,h,s}));
  out.push(S('idea'));
  out.push(r.pb>=100&&r.pg>=100?S('full',{a,h})
    :S('guess',{a,h,pb:fmt(r.pb),pg:fmt(r.pg),fb:fmt(r.fb,0),fg:fmt(r.fg,0)}));
  out.push(id==='sport'?S('sport'+sl,{s}):S('t.'+id));
  out.push(id!=='sport'?S('sleep'+sl,{s}):S('worry'));
  out.push(S('try.'+id));
  return out; },
talk(p,r,ex){ return [tx('t1',{a:fmt(r.a),pb:fmt(r.pb),pg:fmt(r.pg),h:fmt(p.h),fb:fmt(r.fb,0),fg:fmt(r.fg,0)}),tx('t2.'+r.sl,{s:fmt(p.sleep)}),tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=ex.id; sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: measuring wall (2 px per cm)
  c.fillStyle=THEME.panel; rr(c,10,10,250,520,14); c.fill();
  const y0=500, cm=y=>y0-y*2.05; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(60,y0); c.lineTo(60,cm(190)); c.stroke();
  c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; for(let k=0;k<=180;k+=20){ c.fillText(String(k),54,cm(k)+4); c.beginPath(); c.moveTo(56,cm(k)); c.lineTo(64,cm(k)); c.stroke(); }
  const grow=fin?1:clamp((t%6)/1.5,0.85,1), hh=p.h*grow; person(c,120,y0,hh*2.05/101,'#ffb74d');
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(66,cm(p.h)); c.lineTo(160,cm(p.h)); c.stroke();
  c.setLineDash([6,5]); [[r.fb,THEME.vel],[r.fg,THEME.force]].forEach(([v,col])=>{ c.strokeStyle=col; c.beginPath(); c.moveTo(66,cm(Math.min(v,195))); c.lineTo(250,cm(Math.min(v,195))); c.stroke(); }); c.setLineDash([]);
  label(c,fmt(p.h)+' cm',205,cm(p.h)+16,THEME.gold,13);
  label(c,'♂ '+fmt(r.fb,0),205,Math.max(28,cm(Math.min(r.fb,195))-12),THEME.vel,12); label(c,'♀ '+fmt(r.fg,0),130,Math.max(28,cm(Math.min(r.fg,195))-12),THEME.force,12);
  // ---- middle: average height by age (schematic)
  c.fillStyle=THEME.panel; rr(c,270,10,350,520,14); c.fill(); label(c,tx('c.chart'),445,34,THEME.ink,14);
  const X=a=>310+(a-9)*29, Y=v=>440-(v-125)*6; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(310,Y(182)); c.lineTo(310,440); c.lineTo(600,440); c.stroke();
  c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; for(let a=9;a<=19;a+=2) c.fillText(String(a),X(a),456); c.textAlign='right'; for(let v=130;v<=180;v+=10) c.fillText(String(v),304,Y(v)+4);
  c.textAlign='center'; c.fillText(tx('c.age'),455,474,280);
  const n=fin?11:clamp(Math.floor(t*3)%16,2,11);
  [[HB,THEME.vel],[HG,THEME.force]].forEach(([A,col])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); A.slice(0,n).forEach((v,i)=>i?c.lineTo(X(9+i),Y(v)):c.moveTo(X(9),Y(v))); c.stroke(); });
  c.fillStyle='rgba(255,95,168,0.12)'; c.fillRect(X(10),Y(182),X(13)-X(10),440-Y(182)); c.fillStyle='rgba(57,208,255,0.12)'; c.fillRect(X(12),Y(182),X(15)-X(12),440-Y(182));
  label(c,'♀ '+tx('c.spg'),X(11.5),Y(182)+14,THEME.force,11); label(c,'♂ '+tx('c.spb'),X(13.5),Y(182)+40,THEME.vel,11);
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.a),Y(182)); c.lineTo(X(r.a),440); c.stroke();
  label(c,tx('c.avg'),445,500,THEME.muted,11);
  // ---- right: the example
  c.fillStyle=THEME.panel; rr(c,630,10,320,520,14); c.fill(); label(c,tx('c.'+id),790,34,THEME.gold,14);
  c.textAlign='left';
  if(id==='check'){ for(let a=9;a<=18;a++){ const y=66+(a-9)*44, on=a===r.a; if(on){ c.fillStyle='rgba(255,201,77,0.2)'; rr(c,640,y-6,300,40,8); c.fill(); }
      c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(String(a),648,y+18);
      c.fillStyle=THEME.vel; c.fillRect(680,y,1.2*PB[a]*(fin?1:on?0.6+0.4*Math.abs(Math.sin(t*2)):1),12); c.fillStyle=THEME.force; c.fillRect(680,y+16,1.2*PG[a],12);
      c.font='700 11px '+CF; c.fillStyle=THEME.ink; c.fillText(PB[a]+' %',806,y+11); c.fillText(PG[a]+' %',806,y+27); } label(c,'♂ / ♀ '+tx('c.pct'),790,512,THEME.muted,11); }
  else if(id==='hygiene'){ const L=['h1','h2','h3','h4','h5','h6'], ic=['🚿','🪥','🧼','👕','🩹','🗑️'], k=fin?6:Math.floor(t*1.5)%8;
    L.forEach((s,i)=>{ const y=70+i*70; c.fillStyle='rgba(128,128,128,0.10)'; rr(c,642,y,296,58,10); c.fill(); c.font='28px '+CF; c.textAlign='center'; c.fillText(ic[i],672,y+40);
      c.font='700 13px '+CF; c.textAlign='left'; c.fillStyle=THEME.ink; c.fillText(tx('c.'+s),696,y+34,206); if(i<k){ c.fillStyle=THEME.good; c.font='800 20px '+CF; c.fillText('✔',912,y+36); } }); }
  else if(id==='food'){ const F=[['🥬','fe'],['🥛','ca'],['🥚','pr'],['🍊','vc']]; F.forEach(([e,k],i)=>{ const y=70+i*100, b=fin?0:Math.sin(t*2+i)*4; c.font='44px '+CF; c.textAlign='center'; c.fillText(e,680,y+52+b);
      c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(tx('n.'+k),716,y+30,220); c.fillStyle=THEME.muted; c.font='600 12px '+CF; c.fillText(tx('n.'+k+'f'),716,y+52,220); c.fillText(tx('n.'+k+'w'),716,y+72,220); }); }
  else if(id==='sport'){ const cx=790, cy=170, R=90, f=clamp(p.sleep/24,0,1); c.fillStyle='rgba(128,128,128,0.15)'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
    c.fillStyle=r.sl==='ok'?THEME.good:THEME.fric; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+f*2*Math.PI*(fin?1:clamp((t%5)/2,0.1,1))); c.closePath(); c.fill();
    c.font='30px '+CF; c.textAlign='center'; c.fillText('😴',cx,cy+10); label(c,tx('c.sleep',{s:fmt(p.sleep)}),cx,cy+R+22,r.sl==='ok'?THEME.good:THEME.fric,14);
    person(c,700,470,0.8,'#4db6ac'); person(c,760,470,0.8,'#7986cb'); person(c,880,470,0.85,'#ffb74d');
    c.fillStyle='#fff'; rr(c,800,360,130,40,10); c.fill(); c.fillStyle='#222'; c.font='800 14px '+CF; c.fillText(tx('c.no'),865,386,120); label(c,tx('c.exer'),790,500,THEME.vel,12); }
  else { const k=fin?0:Math.floor(t/2.2)%MY.length, flip=fin?1:clamp(((t%2.2)-0.6)/0.6,0,1);
    MY.forEach((m,i)=>{ const y=66+i*92, on=i===k; c.fillStyle=on?'rgba(255,201,77,0.18)':'rgba(128,128,128,0.08)'; rr(c,642,y,296,82,10); c.fill();
      c.textAlign='left'; c.font='700 12px '+CF; c.fillStyle=THEME.force; c.fillText('✘ '+tx('m.'+m),652,y+24,280);
      if(!on||flip>0.5){ c.fillStyle=THEME.good; c.fillText('✔ '+tx('f.'+m),652,y+48,280); c.fillStyle=THEME.good; c.font='600 11px '+CF; c.fillText(tx('f2.'+m),652,y+68,280); } }); }
},
problems(p,r){
  const cur={from:true,q:tx('q1',{a:fmt(r.a),h:fmt(p.h)}),steps:[tx('s1a',{pb:fmt(r.pb),pg:fmt(r.pg)}),`${fmt(p.h)} ÷ ${fmt(r.pb)} × 100 ≈ ${fmt(r.fb,0)} cm; ${fmt(p.h)} ÷ ${fmt(r.pg)} × 100 ≈ ${fmt(r.fg,0)} cm`],ans:tx('a1',{fb:fmt(r.fb,0),fg:fmt(r.fg,0)})};
  const a2=pick([10,11,12,13]), girl=pick([true,false]), pc=girl?PG[a2]:PB[a2], h2=rint(130,155);
  const q2={q:tx(girl?'q2g':'q2b',{a:a2,h:h2,p:pc}),steps:[tx('s2a'),`${h2} ÷ ${pc} × 100 ≈ ${fmt(h2/pc*100,0)} cm`],ans:fmt(h2/pc*100,0)+' cm'};
  const need=pick([1000,1200,1300]);
  const q3={q:tx('q3',{n:need}),steps:[`${need} ÷ 240 ≈ ${fmt(need/240,1)}`,tx('s3b',{k:Math.ceil(need/240)})],ans:tx('a3',{k:Math.ceil(need/240)})};
  const b=pick([9,10,11]), w=pick([5,6,7]), hs=12-b+w;
  const q4={q:tx('q4',{b,w}),steps:[tx('s4a',{b,x:12-b}),tx('s4b',{x:12-b,w,h:hs})],ans:tx(hs<8?'a4n':'a4y',{h:hs})};
  const m=pick(MY);
  const q5={q:tx('q5',{m:tx('m.'+m)}),steps:[tx('s5'),tx('f.'+m)],ans:tx('a5',{f:tx('f2.'+m)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().split(/[,;]/)[0].slice(0,14);
    if(/^cm/.test(a)||x.has(a,x.KW.cmw)){ setP('h',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.yr)){ setP('age',n.v,tx('p.age')+' = '+fmt(clamp(Math.round(n.v),9,18))); n.kind='used'; }
    else if(/^h\b|^hours?/.test(a)||x.has(a,x.KW.hr)){ setP('sleep',n.v); n.kind='used'; } }); },
tests:[
  ["en","school health check: 12 years old, 148 cm, growth spurt in adolescence","check",{"age":12,"h":148,"sleep":9}],
  ["en","personal hygiene in adolescence: 13 years, daily bath and clean clothes","hygiene",{"age":13,"h":155,"sleep":8}],
  ["en","nutrition in adolescence: iron and calcium for a 14 years old","food",{"age":14,"h":160,"sleep":9}],
  ["en","adolescence: peer pressure, saying no, sleeps 7 hours","sport",{"age":15,"h":165,"sleep":7}],
  ["en","adolescence myths and facts about puberty","myths",{"age":12,"h":146,"sleep":9}],
  ["es","adolescencia: revisión de salud escolar, 11 años, 140 cm, estirón","check",{"age":11,"h":140,"sleep":9}],
  ["es","higiene personal en la adolescencia","hygiene",{"age":13,"h":155,"sleep":8}],
  ["hi","किशोरावस्था: विद्यालय स्वास्थ्य जाँच, 13 वर्ष, 150 cm","check",{"age":13,"h":150,"sleep":9}],
  ["hi","किशोरावस्था में पोषण: लोहा और कैल्शियम","food",{"age":14,"h":160,"sleep":9}],
  ["te","కౌమారదశలో వ్యక్తిగత పరిశుభ్రత","hygiene",{"age":13,"h":155,"sleep":8}],
  ["te","కౌమారదశ అపోహలు, వాస్తవాలు","myths",{"age":12,"h":146,"sleep":9}],
  ["ta","வளரிளம் பருவம்: பள்ளி உடல்நலச் சோதனை, 12 வயது, 145 cm","check",{"age":12,"h":145,"sleep":9}],
  ["ta","வளரிளம் பருவத்தில் சக நண்பர் அழுத்தம், தூக்கம் 7 மணி","sport",{"age":15,"h":165,"sleep":7}],
  ["kn","ಹದಿಹರೆಯದಲ್ಲಿ ಪೋಷಣೆ: ಕಬ್ಬಿಣ, ಕ್ಯಾಲ್ಸಿಯಂ","food",{"age":14,"h":160,"sleep":9}],
  ["kn","ಹದಿಹರೆಯ: ಮಿಥ್ಯೆಗಳು ಮತ್ತು ಸತ್ಯಗಳು","myths",{"age":12,"h":146,"sleep":9}]
],
i18n:{
 en:{
  "sw.whoA":"a {a}-year-old","sw.whoAn":"an {a}-year-old","sw.i.check":"At the school health check, {who} stands at the measuring wall: {h} cm (centimetres) tall.","sw.i.hygiene":"At home, {who} who is {h} cm (centimetres) tall notices more sweat and pimples.","sw.i.food":"In the canteen, {who} who is {h} cm (centimetres) tall picks lunch for a growing body.","sw.i.sport":"On the sports field, {who} who is {h} cm (centimetres) tall sleeps {s} h (hours) a night.","sw.i.myths":"In class, {who} who is {h} cm (centimetres) tall hears many rumours about growing up.","sw.idea":"<b>Adolescence</b> (about 10 to 19 years) is growing-up time. <b>Hormones</b> (chemical messengers in the blood) start a growth spurt: a fast jump in height.","sw.full":"At {a}, most people have reached 100 % of their full height, so {h} cm is about their full height. Growth is almost finished.","sw.guess":"At {a}, an average boy has reached {pb} % of full height and a girl {pg} %. Full height ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (boy) or {h} ÷ {pg} × 100 = <b>{fg} cm</b> (girl). This is only a guess: everyone grows at their own pace.","sw.t.check":"Girls usually have their spurt earlier (about 10 to 13) than boys (about 12 to 15), so friends of the same age can differ a lot.","sw.t.hygiene":"Sweat and oil glands work harder now: bathe daily, brush twice a day and wear clean clothes.","sw.t.food":"Iron (green leaves, dal), calcium (milk, ragi) and protein (dal, eggs, beans) build blood, bones and muscles.","sw.t.myths":"Check ideas with your science book, a teacher, a parent or a doctor, not rumours or social media.","sw.sportLow":"{s} h of sleep is <b>too little</b>: teens need about 8 to 10 h. Play about an hour a day, and say no to tobacco, alcohol and drugs.","sw.sportHi":"{s} h of sleep is more than usual: teens need about 8 to 10 h. Play about an hour a day, and say no to tobacco, alcohol and drugs.","sw.sportOk":"{s} h of sleep is <b>just right</b>: teens need about 8 to 10 h. Play about an hour a day, and say no to tobacco, alcohol and drugs.","sw.sleepLow":"Sleep: {s} h a night is too little; teens need about 8 to 10 h. Worried about your growth or body changes? Talk to a parent or doctor.","sw.sleepHi":"Sleep: {s} h a night is more than usual; teens need about 8 to 10 h. Worried about your growth or body changes? Talk to a parent or doctor.","sw.sleepOk":"Sleep: {s} h a night is right; teens need about 8 to 10 h. Worried about your growth or body changes? Talk to a parent or doctor.","sw.worry":"Worried about your growth or body changes? Talk to a parent or doctor.","sw.try.check":"Try it: move the age slider and watch the gold line on the chart and the highlighted row of % bars.","sw.try.sport":"Try it: move the sleep slider: the sleep circle turns green between 8 and 10 h.","sw.try.hygiene":"Try it: change the present height slider and watch the dashed ♂ and ♀ lines on the measuring wall.","sw.try.food":"Try it: change the present height slider and watch the dashed ♂ and ♀ lines on the measuring wall.","sw.try.myths":"Try it: change the present height slider and watch the dashed ♂ and ♀ lines on the measuring wall.",
  "name":"Adolescence: Growing Up Healthy","fsub":"growth spurt, hormones, hygiene, nutrition, sleep and facts, not myths",
  "idea":"Adolescence (about 10 to 19 years) is the time when the body and mind grow up. Hormones bring a growth spurt and body changes at puberty. Everyone changes at their own pace; good hygiene, food, sleep and someone to talk to help.",
  "p.age":"age (years)","p.h":"present height","p.sleep":"sleep per night",
  "ex.check":"📏 School health check: the growth spurt","ex.hygiene":"🚿 Home: personal hygiene","ex.food":"🥗 Canteen: food for growing bodies","ex.sport":"⚽ Sports field: sleep, exercise, saying no","ex.myths":"💬 Classroom: myths and facts",
  "v.pb":"boy: % of full height","v.pg":"girl: % of full height",
  "t1":"At {a} years, a boy has on average reached {pb} % and a girl {pg} % of full height. At {h} cm now, full height ≈ {fb} cm (boy) or {fg} cm (girl). These are averages only.",
  "t2.ok":"Sleep: {s} h a night is right; teenagers need about 8 to 10 hours for growth, memory and mood.",
  "t2.low":"Sleep: {s} h a night is too little; teenagers need about 8 to 10 hours. Screens off an hour before bed helps.",
  "t2.hi":"Sleep: {s} h a night is more than usual; if you always feel tired, talk to a parent or doctor.",
  "t3.check":"Ask: why can two friends of the same age have very different heights? (Growth spurts come at different times.)",
  "t3.hygiene":"Ask: why do we sweat more in adolescence, and how can we stay fresh?",
  "t3.food":"Ask: why do adolescents need more iron, calcium and protein than younger children?",
  "t3.sport":"Ask: a friend offers you tobacco or a drink. How can you say no and still stay friends?",
  "t3.myths":"Ask: where did you hear this idea? How can you check if it is a fact or a myth?",
  "t4.check":"Girls usually have their growth spurt earlier (about 10 to 13) than boys (about 12 to 15). Both end up growing to their full height.",
  "t4.hygiene":"Bathe daily, wash hands, wear clean clothes and brush twice a day. During periods, use clean pads or cloth, change them every 4 to 6 hours, and dispose of them wrapped in paper.",
  "t4.food":"Iron (green leaves, jaggery, dal, meat), calcium (milk, curd, ragi) and protein (dal, eggs, fish, beans) build blood, bones and muscles. Avoid filling up on junk food.",
  "t4.sport":"About an hour of active play a day keeps the body and mind strong. Drugs, tobacco and alcohol harm the growing brain: say no, and tell a trusted adult.",
  "t4.myths":"Trust facts from your science book, a teacher, a parent or a doctor rather than rumours or social media.",
  "t5":"Puberty starts when the pituitary gland signals the testes (in boys) and ovaries (in girls) to make hormones, testosterone and oestrogen. These hormones bring the body changes.",
  "t6":"Common changes: a growth spurt, the voice changes (the Adam's apple grows in boys), sweat and oil glands become more active (pimples), and new hair grows. In girls, periods (menstruation) begin.",
  "t7":"Feeling shy, confused or moody is normal. Talk to a parent, teacher, school counsellor or doctor. In India, adolescent-friendly health clinics (RKSK) give free help.",
  "c.chart":"average height (cm)","c.age":"age (years)","c.spg":"spurt","c.spb":"spurt","c.avg":"averages: each person differs",
  "c.check":"% of full height by age","c.pct":"% of full height",
  "c.hygiene":"daily hygiene","c.h1":"bath every day","c.h2":"brush twice a day","c.h3":"wash hands often","c.h4":"clean clothes daily","c.h5":"periods: change pads every 4–6 h","c.h6":"wrap and bin used pads",
  "c.food":"food for growing up","n.fe":"iron: healthy blood","n.fef":"green leaves, jaggery, dal","n.few":"prevents anaemia (tiredness)","n.ca":"calcium: strong bones","n.caf":"milk, curd, ragi","n.caw":"bones grow fastest now",
  "n.pr":"protein: muscles and growth","n.prf":"dal, eggs, fish, beans","n.prw":"in every meal","n.vc":"vitamin C: helps take up iron","n.vcf":"amla, guava, oranges","n.vcw":"eat with iron-rich food",
  "c.sport":"sleep, exercise, saying no","c.sleep":"{s} h of sleep","c.no":"No, thanks!","c.exer":"1 hour of play a day",
  "c.myths":"myth ✘ or fact ✔",
  "m.ex":"Girls should not play or exercise during periods.","f.ex":"Fact: gentle exercise is fine and can ease cramps.","f2.ex":"Rest if you feel unwell.",
  "m.pim":"Pimples come only from a dirty face.","f.pim":"Fact: hormones make oil glands more active.","f2.pim":"Wash gently; do not squeeze them.",
  "m.cry":"Boys should not cry or share worries.","f.cry":"Fact: everyone has feelings; talking helps.","f2.cry":"Talk to a trusted adult.",
  "m.eat":"Eating less helps you grow better.","f.eat":"Fact: growing bodies need more good food.","f2.eat":"Do not skip meals.",
  "m.tall":"Shorter friends are not growing properly.","f.tall":"Fact: growth spurts come at different ages.","f2.tall":"See a doctor only if worried.",
  "q1":"On the board: a {a}-year-old is {h} cm tall. Use the table of % of full height to estimate the full height if this is a boy, and if this is a girl.",
  "s1a":"At this age: boys {pb} %, girls {pg} % of full height","a1":"about {fb} cm (boy) or {fg} cm (girl)",
  "q2g":"A {a}-year-old girl is {h} cm tall. At this age girls have reached about {p} % of full height. Estimate her full height.",
  "q2b":"A {a}-year-old boy is {h} cm tall. At this age boys have reached about {p} % of full height. Estimate his full height.",
  "s2a":"full height = present height ÷ % × 100",
  "q3":"A glass of milk (200 mL) gives about 240 mg of calcium. If a teenager needs about {n} mg a day, how many glasses would give it? (Curd, ragi and greens also count.)",
  "s3b":"Round up: {k} glasses","a3":"about {k} glasses (or milk plus other calcium foods)",
  "q4":"Riya sleeps from {b} pm to {w} am. How many hours is that? Is it enough for a teenager (8 to 10 hours)?",
  "s4a":"From {b} pm to midnight: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} hours: enough","a4n":"{h} hours: not enough; sleep earlier",
  "q5":"Myth or fact? '{m}'","s5":"Check with science: this is a myth","a5":"Myth. {f} If unsure, talk to a parent, teacher or doctor."
 },
 es:{
  "sw.whoA":"alguien de {a} años","sw.whoAn":"alguien de {a} años","sw.i.check":"En la revisión médica del colegio, {who} se pone junto a la pared de medir: mide {h} cm (centímetros).","sw.i.hygiene":"En casa, {who} que mide {h} cm (centímetros) nota más sudor y más granos.","sw.i.food":"En el comedor, {who} que mide {h} cm (centímetros) elige la comida para un cuerpo que crece.","sw.i.sport":"En el campo de deportes, {who} que mide {h} cm (centímetros) duerme {s} h (horas) cada noche.","sw.i.myths":"En clase, {who} que mide {h} cm (centímetros) oye muchos rumores sobre crecer.","sw.idea":"La <b>adolescencia</b> (de unos 10 a 19 años) es la etapa de hacerse mayor. Las <b>hormonas</b> (mensajeros químicos de la sangre) ponen en marcha el estirón: un salto rápido de estatura.","sw.full":"A los {a} años, casi todos han llegado al 100 % de su estatura final, así que {h} cm es más o menos su estatura final. El crecimiento casi ha terminado.","sw.guess":"A los {a} años, un chico medio ha llegado al {pb} % de su estatura final y una chica al {pg} %. Estatura final ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (chico) o {h} ÷ {pg} × 100 = <b>{fg} cm</b> (chica). Es solo una estimación: cada uno crece a su ritmo.","sw.t.check":"Las chicas suelen dar el estirón antes (hacia los 10 a 13) que los chicos (hacia los 12 a 15), así que amigos de la misma edad pueden ser muy distintos.","sw.t.hygiene":"Ahora las glándulas del sudor y de la grasa trabajan más: báñate cada día, lávate los dientes dos veces al día y usa ropa limpia.","sw.t.food":"El hierro (hojas verdes, dal), el calcio (leche, ragi) y las proteínas (dal, huevos, legumbres) forman la sangre, los huesos y los músculos.","sw.t.myths":"Comprueba las ideas con tu libro de ciencias, un docente, tu familia o un médico, no con rumores ni redes sociales.","sw.sportLow":"{s} h de sueño es <b>demasiado poco</b>: los adolescentes necesitan unas 8 a 10 h. Haz ejercicio una hora al día y di no al tabaco, al alcohol y a las drogas.","sw.sportHi":"{s} h de sueño es más de lo normal: los adolescentes necesitan unas 8 a 10 h. Haz ejercicio una hora al día y di no al tabaco, al alcohol y a las drogas.","sw.sportOk":"{s} h de sueño es <b>lo justo</b>: los adolescentes necesitan unas 8 a 10 h. Haz ejercicio una hora al día y di no al tabaco, al alcohol y a las drogas.","sw.sleepLow":"Sueño: {s} h por noche es demasiado poco; los adolescentes necesitan unas 8 a 10 h. ¿Te preocupa tu crecimiento o los cambios de tu cuerpo? Habla con tu familia o con un médico.","sw.sleepHi":"Sueño: {s} h por noche es más de lo normal; los adolescentes necesitan unas 8 a 10 h. ¿Te preocupa tu crecimiento o los cambios de tu cuerpo? Habla con tu familia o con un médico.","sw.sleepOk":"Sueño: {s} h por noche está bien; los adolescentes necesitan unas 8 a 10 h. ¿Te preocupa tu crecimiento o los cambios de tu cuerpo? Habla con tu familia o con un médico.","sw.worry":"¿Te preocupa tu crecimiento o los cambios de tu cuerpo? Habla con tu familia o con un médico.","sw.try.check":"Pruébalo: mueve el control de la edad y mira la línea dorada de la gráfica y la fila resaltada de barras de %.","sw.try.sport":"Pruébalo: mueve el control del sueño: el círculo del sueño se pone verde entre 8 y 10 h.","sw.try.hygiene":"Pruébalo: cambia el control de la estatura actual y mira las líneas discontinuas ♂ y ♀ en la pared de medir.","sw.try.food":"Pruébalo: cambia el control de la estatura actual y mira las líneas discontinuas ♂ y ♀ en la pared de medir.","sw.try.myths":"Pruébalo: cambia el control de la estatura actual y mira las líneas discontinuas ♂ y ♀ en la pared de medir.",
  "name":"Adolescencia: crecer con salud","fsub":"estirón, hormonas, higiene, alimentación, sueño y datos, no mitos",
  "idea":"La adolescencia (de unos 10 a 19 años) es la etapa en que el cuerpo y la mente maduran. En la pubertad, las hormonas traen un estirón y cambios en el cuerpo. Cada persona cambia a su propio ritmo; ayudan la higiene, la buena comida, el sueño y tener con quién hablar.",
  "p.age":"edad (años)","p.h":"estatura actual","p.sleep":"sueño por noche",
  "ex.check":"📏 Revisión escolar: el estirón","ex.hygiene":"🚿 Casa: higiene personal","ex.food":"🥗 Comedor: comida para crecer","ex.sport":"⚽ Cancha: sueño, ejercicio y decir no","ex.myths":"💬 Aula: mitos y datos",
  "v.pb":"chico: % de la estatura final","v.pg":"chica: % de la estatura final",
  "t1":"A los {a} años, un chico ha alcanzado en promedio el {pb} % y una chica el {pg} % de su estatura final. Con {h} cm ahora, estatura final ≈ {fb} cm (chico) o {fg} cm (chica). Son solo promedios.",
  "t2.ok":"Sueño: {s} h por noche está bien; los adolescentes necesitan de 8 a 10 horas para crecer, recordar y estar de buen ánimo.",
  "t2.low":"Sueño: {s} h por noche es muy poco; los adolescentes necesitan de 8 a 10 horas. Apagar pantallas una hora antes ayuda.",
  "t2.hi":"Sueño: {s} h por noche es más de lo normal; si siempre te sientes cansado, habla con tu familia o un médico.",
  "t3.check":"Pregunta: ¿por qué dos amigos de la misma edad pueden tener estaturas muy distintas? (El estirón llega en momentos distintos).",
  "t3.hygiene":"Pregunta: ¿por qué sudamos más en la adolescencia y cómo podemos mantenernos frescos?",
  "t3.food":"Pregunta: ¿por qué los adolescentes necesitan más hierro, calcio y proteína que los niños pequeños?",
  "t3.sport":"Pregunta: un amigo te ofrece tabaco o alcohol. ¿Cómo dices que no y sigues siendo su amigo?",
  "t3.myths":"Pregunta: ¿dónde oíste esa idea? ¿Cómo compruebas si es un dato o un mito?",
  "t4.check":"Las chicas suelen dar el estirón antes (unos 10 a 13 años) que los chicos (unos 12 a 15). Ambos llegan a su estatura final.",
  "t4.hygiene":"Báñate cada día, lávate las manos, usa ropa limpia y cepíllate dos veces al día. Durante la menstruación, usa toallas limpias, cámbialas cada 4 a 6 horas y deséchalas envueltas en papel.",
  "t4.food":"El hierro (hojas verdes, panela, legumbres, carne), el calcio (leche, yogur, ragi) y la proteína (legumbres, huevos, pescado, frijoles) forman sangre, huesos y músculos. Evita llenarte de comida chatarra.",
  "t4.sport":"Una hora de juego activo al día mantiene fuertes el cuerpo y la mente. Las drogas, el tabaco y el alcohol dañan el cerebro en crecimiento: di que no y cuéntaselo a un adulto de confianza.",
  "t4.myths":"Confía en los datos de tu libro de ciencias, un docente, tu familia o un médico, no en rumores ni redes sociales.",
  "t5":"La pubertad empieza cuando la hipófisis indica a los testículos (en los chicos) y a los ovarios (en las chicas) que produzcan hormonas: testosterona y estrógeno. Estas hormonas traen los cambios del cuerpo.",
  "t6":"Cambios comunes: un estirón, la voz cambia (en los chicos crece la nuez), las glándulas del sudor y de la grasa se activan (granos) y aparece vello nuevo. En las chicas empieza la menstruación.",
  "t7":"Sentir timidez, confusión o cambios de ánimo es normal. Habla con tu familia, un docente, el orientador escolar o un médico.",
  "c.chart":"estatura media (cm)","c.age":"edad (años)","c.spg":"estirón","c.spb":"estirón","c.avg":"promedios: cada persona es distinta",
  "c.check":"% de la estatura final por edad","c.pct":"% de la estatura final",
  "c.hygiene":"higiene diaria","c.h1":"baño cada día","c.h2":"cepillado dos veces al día","c.h3":"lavarse las manos a menudo","c.h4":"ropa limpia cada día","c.h5":"regla: cambiar la toalla cada 4–6 h","c.h6":"envolver y tirar las toallas usadas",
  "c.food":"comida para crecer","n.fe":"hierro: sangre sana","n.fef":"hojas verdes, panela, legumbres","n.few":"previene la anemia (cansancio)","n.ca":"calcio: huesos fuertes","n.caf":"leche, yogur, ragi","n.caw":"los huesos crecen más rápido ahora",
  "n.pr":"proteína: músculos y crecimiento","n.prf":"legumbres, huevos, pescado, frijoles","n.prw":"en cada comida","n.vc":"vitamina C: ayuda a absorber hierro","n.vcf":"amla, guayaba, naranjas","n.vcw":"con alimentos ricos en hierro",
  "c.sport":"sueño, ejercicio, decir no","c.sleep":"{s} h de sueño","c.no":"¡No, gracias!","c.exer":"1 hora de juego al día",
  "c.myths":"mito ✘ o dato ✔",
  "m.ex":"Las chicas no deben jugar ni hacer ejercicio con la regla.","f.ex":"Dato: el ejercicio suave está bien y alivia cólicos.","f2.ex":"Descansa si te sientes mal.",
  "m.pim":"Los granos salen solo por tener la cara sucia.","f.pim":"Dato: las hormonas activan las glándulas de grasa.","f2.pim":"Lava con suavidad; no los aprietes.",
  "m.cry":"Los chicos no deben llorar ni contar sus preocupaciones.","f.cry":"Dato: todos tenemos sentimientos; hablar ayuda.","f2.cry":"Habla con un adulto de confianza.",
  "m.eat":"Comer menos ayuda a crecer mejor.","f.eat":"Dato: un cuerpo que crece necesita más comida sana.","f2.eat":"No te saltes comidas.",
  "m.tall":"Los amigos más bajos no crecen bien.","f.tall":"Dato: el estirón llega a edades distintas.","f2.tall":"Ve al médico solo si te preocupa.",
  "q1":"En la pizarra: una persona de {a} años mide {h} cm. Usa la tabla de % de la estatura final para estimarla si es chico y si es chica.",
  "s1a":"A esta edad: chicos {pb} %, chicas {pg} % de la estatura final","a1":"unos {fb} cm (chico) o {fg} cm (chica)",
  "q2g":"Una chica de {a} años mide {h} cm. A esa edad las chicas han alcanzado cerca del {p} % de su estatura final. Estima su estatura final.",
  "q2b":"Un chico de {a} años mide {h} cm. A esa edad los chicos han alcanzado cerca del {p} % de su estatura final. Estima su estatura final.",
  "s2a":"estatura final = estatura actual ÷ % × 100",
  "q3":"Un vaso de leche (200 mL) da unos 240 mg de calcio. Si un adolescente necesita unos {n} mg al día, ¿cuántos vasos lo darían? (El yogur, el ragi y las verduras también cuentan).",
  "s3b":"Redondea hacia arriba: {k} vasos","a3":"unos {k} vasos (o leche más otros alimentos con calcio)",
  "q4":"Riya duerme de las {b} p. m. a las {w} a. m. ¿Cuántas horas son? ¿Es suficiente para una adolescente (8 a 10 horas)?",
  "s4a":"De las {b} p. m. a medianoche: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} horas: suficiente","a4n":"{h} horas: no basta; acuéstate antes",
  "q5":"¿Mito o dato? «{m}»","s5":"Comprueba con la ciencia: es un mito","a5":"Mito. {f} Si dudas, habla con tu familia, un docente o un médico."
 },
 hi:{
  "sw.whoA":"{a} साल का एक किशोर","sw.whoAn":"{a} साल का एक किशोर","sw.i.check":"स्कूल की स्वास्थ्य जाँच में {who} नापने वाली दीवार के पास खड़ा है: लंबाई {h} cm (सेंटीमीटर)।","sw.i.hygiene":"घर पर {h} cm (सेंटीमीटर) लंबा {who} ज़्यादा पसीना और मुहाँसे देखता है।","sw.i.food":"कैंटीन में {h} cm (सेंटीमीटर) लंबा {who} बढ़ते शरीर के लिए दोपहर का भोजन चुनता है।","sw.i.sport":"खेल के मैदान में {h} cm (सेंटीमीटर) लंबा {who} रात में {s} h (घंटे) सोता है।","sw.i.myths":"कक्षा में {h} cm (सेंटीमीटर) लंबा {who} बड़े होने के बारे में कई अफ़वाहें सुनता है।","sw.idea":"<b>किशोरावस्था</b> (लगभग 10 से 19 वर्ष) बड़े होने का समय है। <b>हॉर्मोन</b> (रक्त में रासायनिक संदेशवाहक) तीव्र वृद्धि शुरू करते हैं: लंबाई में तेज़ उछाल।","sw.full":"{a} साल पर ज़्यादातर लोग अपनी पूरी लंबाई के 100 % तक पहुँच चुके होते हैं, इसलिए {h} cm लगभग पूरी लंबाई है। बढ़ना लगभग पूरा हो चुका है।","sw.guess":"{a} साल पर औसत लड़का पूरी लंबाई के {pb} % तक और लड़की {pg} % तक पहुँच चुकी होती है। पूरी लंबाई ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (लड़का) या {h} ÷ {pg} × 100 = <b>{fg} cm</b> (लड़की)। यह बस एक अनुमान है: हर कोई अपनी गति से बढ़ता है।","sw.t.check":"लड़कियों की तीव्र वृद्धि अक्सर लड़कों (लगभग 12 से 15) से पहले (लगभग 10 से 13) होती है, इसलिए एक ही उम्र के दोस्तों में बहुत अंतर हो सकता है।","sw.t.hygiene":"अब पसीने और तेल की ग्रंथियाँ ज़्यादा काम करती हैं: रोज़ नहाइए, दिन में दो बार ब्रश कीजिए और साफ़ कपड़े पहनिए।","sw.t.food":"आयरन (हरी पत्तियाँ, दाल), कैल्सियम (दूध, रागी) और प्रोटीन (दाल, अंडे, राजमा-चना) खून, हड्डियाँ और मांसपेशियाँ बनाते हैं।","sw.t.myths":"बातों को अपनी विज्ञान की किताब, शिक्षक, माता-पिता या डॉक्टर से जाँचिए, अफ़वाहों या सोशल मीडिया से नहीं।","sw.sportLow":"{s} h की नींद <b>बहुत कम</b> है: किशोरों को लगभग 8 से 10 h चाहिए। रोज़ लगभग एक घंटा खेलिए, और तंबाकू, शराब और नशीले पदार्थों को ना कहिए।","sw.sportHi":"{s} h की नींद सामान्य से ज़्यादा है: किशोरों को लगभग 8 से 10 h चाहिए। रोज़ लगभग एक घंटा खेलिए, और तंबाकू, शराब और नशीले पदार्थों को ना कहिए।","sw.sportOk":"{s} h की नींद <b>बिल्कुल ठीक</b> है: किशोरों को लगभग 8 से 10 h चाहिए। रोज़ लगभग एक घंटा खेलिए, और तंबाकू, शराब और नशीले पदार्थों को ना कहिए।","sw.sleepLow":"नींद: रात में {s} h बहुत कम है; किशोरों को लगभग 8 से 10 h चाहिए। अपनी वृद्धि या शरीर के बदलावों को लेकर चिंता है? माता-पिता या डॉक्टर से बात कीजिए।","sw.sleepHi":"नींद: रात में {s} h सामान्य से ज़्यादा है; किशोरों को लगभग 8 से 10 h चाहिए। अपनी वृद्धि या शरीर के बदलावों को लेकर चिंता है? माता-पिता या डॉक्टर से बात कीजिए।","sw.sleepOk":"नींद: रात में {s} h ठीक है; किशोरों को लगभग 8 से 10 h चाहिए। अपनी वृद्धि या शरीर के बदलावों को लेकर चिंता है? माता-पिता या डॉक्टर से बात कीजिए।","sw.worry":"अपनी वृद्धि या शरीर के बदलावों को लेकर चिंता है? माता-पिता या डॉक्टर से बात कीजिए।","sw.try.check":"करके देखिए: उम्र वाला स्लाइडर खिसकाइए और चार्ट पर सुनहरी रेखा और % पट्टियों की चमकती पंक्ति देखिए।","sw.try.sport":"करके देखिए: नींद वाला स्लाइडर खिसकाइए: 8 से 10 h के बीच नींद का घेरा हरा हो जाता है।","sw.try.hygiene":"करके देखिए: अभी की लंबाई वाला स्लाइडर बदलिए और नापने वाली दीवार पर टूटी ♂ और ♀ रेखाएँ देखिए।","sw.try.food":"करके देखिए: अभी की लंबाई वाला स्लाइडर बदलिए और नापने वाली दीवार पर टूटी ♂ और ♀ रेखाएँ देखिए।","sw.try.myths":"करके देखिए: अभी की लंबाई वाला स्लाइडर बदलिए और नापने वाली दीवार पर टूटी ♂ और ♀ रेखाएँ देखिए।",
  "name":"किशोरावस्था: स्वस्थ होकर बड़े होना","fsub":"तीव्र वृद्धि, हॉर्मोन, स्वच्छता, पोषण, नींद, और मिथक नहीं तथ्य",
  "idea":"किशोरावस्था (लगभग 10 से 19 वर्ष) वह समय है जब शरीर और मन परिपक्व होते हैं। यौवनारंभ पर हॉर्मोन तीव्र वृद्धि और शारीरिक बदलाव लाते हैं। हर व्यक्ति अपनी गति से बदलता है; अच्छी स्वच्छता, भोजन, नींद और बात करने के लिए कोई भरोसेमंद व्यक्ति मदद करते हैं।",
  "p.age":"आयु (वर्ष)","p.h":"वर्तमान लंबाई","p.sleep":"प्रति रात नींद",
  "ex.check":"📏 विद्यालय स्वास्थ्य जाँच: तीव्र वृद्धि","ex.hygiene":"🚿 घर: व्यक्तिगत स्वच्छता","ex.food":"🥗 कैंटीन: बढ़ते शरीर का भोजन","ex.sport":"⚽ खेल का मैदान: नींद, व्यायाम, मना करना","ex.myths":"💬 कक्षा: मिथक और तथ्य",
  "v.pb":"लड़का: पूर्ण लंबाई का %","v.pg":"लड़की: पूर्ण लंबाई का %",
  "t1":"{a} वर्ष की आयु में लड़के औसतन पूर्ण लंबाई का {pb} % और लड़कियाँ {pg} % पा लेते हैं। अभी {h} cm है, तो पूर्ण लंबाई ≈ {fb} cm (लड़का) या {fg} cm (लड़की)। ये केवल औसत हैं।",
  "t2.ok":"नींद: रात में {s} h ठीक है; किशोरों को वृद्धि, याददाश्त और अच्छे मन के लिए लगभग 8 से 10 घंटे चाहिए।",
  "t2.low":"नींद: रात में {s} h बहुत कम है; किशोरों को लगभग 8 से 10 घंटे चाहिए। सोने से एक घंटा पहले स्क्रीन बंद करना मदद करता है।",
  "t2.hi":"नींद: रात में {s} h सामान्य से अधिक है; अगर हमेशा थकान रहे तो माता-पिता या डॉक्टर से बात करो।",
  "t3.check":"पूछिए: एक ही आयु के दो दोस्तों की लंबाई बहुत अलग क्यों हो सकती है? (तीव्र वृद्धि अलग-अलग समय आती है।)",
  "t3.hygiene":"पूछिए: किशोरावस्था में पसीना अधिक क्यों आता है, और हम ताज़ा कैसे रहें?",
  "t3.food":"पूछिए: किशोरों को छोटे बच्चों से अधिक लोहा, कैल्शियम और प्रोटीन क्यों चाहिए?",
  "t3.sport":"पूछिए: कोई दोस्त तंबाकू या शराब देता है। कैसे मना करोगे और फिर भी दोस्त बने रहोगे?",
  "t3.myths":"पूछिए: यह बात तुमने कहाँ सुनी? कैसे जाँचोगे कि यह तथ्य है या मिथक?",
  "t4.check":"लड़कियों में तीव्र वृद्धि प्रायः पहले (लगभग 10 से 13 वर्ष) और लड़कों में बाद में (लगभग 12 से 15 वर्ष) होती है। दोनों अपनी पूर्ण लंबाई तक पहुँचते हैं।",
  "t4.hygiene":"रोज़ नहाओ, हाथ धोओ, साफ़ कपड़े पहनो और दिन में दो बार ब्रश करो। मासिक धर्म (ऋतुस्राव) के समय साफ़ पैड या कपड़ा इस्तेमाल करो, हर 4 से 6 घंटे में बदलो और कागज़ में लपेटकर फेंको।",
  "t4.food":"लोहा (हरी पत्तियाँ, गुड़, दाल, मांस), कैल्शियम (दूध, दही, रागी) और प्रोटीन (दाल, अंडा, मछली, राजमा) रक्त, हड्डियाँ और मांसपेशियाँ बनाते हैं। जंक फ़ूड से पेट मत भरो।",
  "t4.sport":"रोज़ लगभग एक घंटा सक्रिय खेल शरीर और मन को मज़बूत रखता है। नशीले पदार्थ, तंबाकू और शराब बढ़ते मस्तिष्क को हानि पहुँचाते हैं: मना करो और किसी भरोसेमंद बड़े को बताओ।",
  "t4.myths":"अफ़वाहों या सोशल मीडिया के बजाय विज्ञान की किताब, शिक्षक, माता-पिता या डॉक्टर के तथ्यों पर भरोसा करो।",
  "t5":"यौवनारंभ तब शुरू होता है जब पीयूष ग्रंथि वृषण (लड़कों में) और अंडाशय (लड़कियों में) को हॉर्मोन बनाने का संकेत देती है: टेस्टोस्टेरॉन और एस्ट्रोजन। ये हॉर्मोन शारीरिक बदलाव लाते हैं।",
  "t6":"सामान्य बदलाव: तीव्र वृद्धि, आवाज़ बदलना (लड़कों में कंठमणि उभरना), पसीने और तेल ग्रंथियों का अधिक सक्रिय होना (मुँहासे), और नए बाल आना। लड़कियों में मासिक धर्म शुरू होता है।",
  "t7":"शर्म, उलझन या मनोदशा बदलना सामान्य है। माता-पिता, शिक्षक, विद्यालय परामर्शदाता या डॉक्टर से बात करो। भारत में किशोर-अनुकूल स्वास्थ्य क्लिनिक (राष्ट्रीय किशोर स्वास्थ्य कार्यक्रम) मुफ़्त मदद देते हैं।",
  "c.chart":"औसत लंबाई (cm)","c.age":"आयु (वर्ष)","c.spg":"तीव्र वृद्धि","c.spb":"तीव्र वृद्धि","c.avg":"औसत: हर व्यक्ति अलग है",
  "c.check":"आयु के अनुसार पूर्ण लंबाई का %","c.pct":"पूर्ण लंबाई का %",
  "c.hygiene":"रोज़ की स्वच्छता","c.h1":"रोज़ स्नान","c.h2":"दिन में दो बार ब्रश","c.h3":"बार-बार हाथ धोना","c.h4":"रोज़ साफ़ कपड़े","c.h5":"मासिक धर्म: हर 4–6 h पैड बदलें","c.h6":"इस्तेमाल पैड लपेटकर फेंकें",
  "c.food":"बढ़ने के लिए भोजन","n.fe":"लोहा: स्वस्थ रक्त","n.fef":"हरी पत्तियाँ, गुड़, दाल","n.few":"रक्ताल्पता (थकान) से बचाव","n.ca":"कैल्शियम: मज़बूत हड्डियाँ","n.caf":"दूध, दही, रागी","n.caw":"अभी हड्डियाँ सबसे तेज़ बढ़ती हैं",
  "n.pr":"प्रोटीन: मांसपेशियाँ और वृद्धि","n.prf":"दाल, अंडा, मछली, राजमा","n.prw":"हर भोजन में","n.vc":"विटामिन C: लोहा सोखने में मदद","n.vcf":"आँवला, अमरूद, संतरा","n.vcw":"लोहे वाले भोजन के साथ",
  "c.sport":"नींद, व्यायाम, मना करना","c.sleep":"{s} h नींद","c.no":"नहीं, धन्यवाद!","c.exer":"रोज़ 1 घंटा खेल",
  "c.myths":"मिथक ✘ या तथ्य ✔",
  "m.ex":"मासिक धर्म में लड़कियों को खेलना या व्यायाम नहीं करना चाहिए।","f.ex":"तथ्य: हल्का व्यायाम ठीक है और ऐंठन कम करता है।","f2.ex":"तबीयत ठीक न हो तो आराम करो।",
  "m.pim":"मुँहासे केवल गंदे चेहरे से होते हैं।","f.pim":"तथ्य: हॉर्मोन तेल ग्रंथियों को सक्रिय करते हैं।","f2.pim":"हल्के से धोओ; दबाओ मत।",
  "m.cry":"लड़कों को रोना या चिंता बताना नहीं चाहिए।","f.cry":"तथ्य: सबकी भावनाएँ होती हैं; बात करने से मदद मिलती है।","f2.cry":"किसी भरोसेमंद बड़े से बात करो।",
  "m.eat":"कम खाने से अच्छी वृद्धि होती है।","f.eat":"तथ्य: बढ़ते शरीर को अधिक अच्छा भोजन चाहिए।","f2.eat":"भोजन मत छोड़ो।",
  "m.tall":"छोटे कद के दोस्त ठीक से नहीं बढ़ रहे।","f.tall":"तथ्य: तीव्र वृद्धि अलग-अलग आयु में आती है।","f2.tall":"चिंता हो तभी डॉक्टर को दिखाओ।",
  "q1":"बोर्ड पर: {a} वर्ष का/की किशोर {h} cm लंबा/लंबी है। पूर्ण लंबाई के % की तालिका से अनुमान लगाओ: अगर लड़का हो और अगर लड़की हो।",
  "s1a":"इस आयु में: लड़के {pb} %, लड़कियाँ {pg} % पूर्ण लंबाई","a1":"लगभग {fb} cm (लड़का) या {fg} cm (लड़की)",
  "q2g":"{a} वर्ष की एक लड़की {h} cm लंबी है। इस आयु में लड़कियाँ पूर्ण लंबाई का लगभग {p} % पा लेती हैं। उसकी पूर्ण लंबाई का अनुमान लगाओ।",
  "q2b":"{a} वर्ष का एक लड़का {h} cm लंबा है। इस आयु में लड़के पूर्ण लंबाई का लगभग {p} % पा लेते हैं। उसकी पूर्ण लंबाई का अनुमान लगाओ।",
  "s2a":"पूर्ण लंबाई = वर्तमान लंबाई ÷ % × 100",
  "q3":"एक गिलास दूध (200 mL) से लगभग 240 mg कैल्शियम मिलता है। अगर किशोर को रोज़ लगभग {n} mg चाहिए, तो कितने गिलास से मिलेगा? (दही, रागी और साग भी गिने जाते हैं।)",
  "s3b":"ऊपर की ओर पूर्णांक: {k} गिलास","a3":"लगभग {k} गिलास (या दूध के साथ अन्य कैल्शियम वाले भोजन)",
  "q4":"रिया रात {b} बजे से सुबह {w} बजे तक सोती है। यह कितने घंटे हुए? क्या किशोर के लिए पर्याप्त है (8 से 10 घंटे)?",
  "s4a":"रात {b} बजे से आधी रात तक: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} घंटे: पर्याप्त","a4n":"{h} घंटे: पर्याप्त नहीं; जल्दी सोओ",
  "q5":"मिथक या तथ्य? '{m}'","s5":"विज्ञान से जाँचो: यह मिथक है","a5":"मिथक। {f} संदेह हो तो माता-पिता, शिक्षक या डॉक्टर से बात करो।"
 },
 te:{
  "sw.whoA":"{a} ఏళ్ల ఒక విద్యార్థి","sw.whoAn":"{a} ఏళ్ల ఒక విద్యార్థి","sw.i.check":"బడి ఆరోగ్య పరీక్షలో {who} కొలిచే గోడ దగ్గర నిలబడ్డారు: ఎత్తు {h} cm (సెంటీమీటర్లు).","sw.i.hygiene":"ఇంట్లో {h} cm (సెంటీమీటర్లు) ఎత్తున్న {who} ఎక్కువ చెమట, మొటిమలు గమనిస్తారు.","sw.i.food":"క్యాంటీన్‌లో {h} cm (సెంటీమీటర్లు) ఎత్తున్న {who} పెరుగుతున్న శరీరానికి మధ్యాహ్న భోజనం ఎంచుకుంటారు.","sw.i.sport":"ఆట మైదానంలో {h} cm (సెంటీమీటర్లు) ఎత్తున్న {who} రాత్రికి {s} h (గంటలు) నిద్రపోతారు.","sw.i.myths":"తరగతిలో {h} cm (సెంటీమీటర్లు) ఎత్తున్న {who} ఎదగడం గురించి చాలా పుకార్లు వింటారు.","sw.idea":"<b>కౌమారదశ</b> (సుమారు 10 నుంచి 19 సంవత్సరాలు) ఎదిగే సమయం. <b>హార్మోన్లు</b> (రక్తంలోని రసాయన సందేశవాహకాలు) వేగమైన పెరుగుదలను మొదలుపెడతాయి: ఎత్తులో వేగమైన ఎగుడు.","sw.full":"{a} ఏళ్లకు చాలామంది తమ పూర్తి ఎత్తులో 100 % చేరుకుంటారు, కాబట్టి {h} cm దాదాపు వారి పూర్తి ఎత్తు. పెరుగుదల దాదాపు పూర్తయింది.","sw.guess":"{a} ఏళ్లకు సగటు అబ్బాయి పూర్తి ఎత్తులో {pb} %, అమ్మాయి {pg} % చేరుకుంటారు. పూర్తి ఎత్తు ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (అబ్బాయి) లేదా {h} ÷ {pg} × 100 = <b>{fg} cm</b> (అమ్మాయి). ఇది అంచనా మాత్రమే: ప్రతి ఒక్కరూ తమ సొంత వేగంతో పెరుగుతారు.","sw.t.check":"అమ్మాయిలకు సాధారణంగా వేగమైన పెరుగుదల అబ్బాయిల (సుమారు 12 నుంచి 15) కంటే ముందే (సుమారు 10 నుంచి 13) వస్తుంది, కాబట్టి ఒకే వయసు స్నేహితుల మధ్య చాలా తేడా ఉండవచ్చు.","sw.t.hygiene":"ఇప్పుడు చెమట, నూనె గ్రంథులు ఎక్కువగా పనిచేస్తాయి: రోజూ స్నానం చేయండి, రోజుకు రెండుసార్లు పళ్లు తోమండి, శుభ్రమైన బట్టలు వేసుకోండి.","sw.t.food":"ఇనుము (ఆకుకూరలు, పప్పు), కాల్షియం (పాలు, రాగి), మాంసకృత్తులు (పప్పు, గుడ్లు, గింజలు) రక్తం, ఎముకలు, కండరాలను నిర్మిస్తాయి.","sw.t.myths":"విషయాలను మీ సైన్స్ పుస్తకం, ఉపాధ్యాయులు, తల్లిదండ్రులు లేదా డాక్టర్‌తో సరిచూసుకోండి, పుకార్లు లేదా సోషల్ మీడియాతో కాదు.","sw.sportLow":"{s} h నిద్ర <b>చాలా తక్కువ</b>: కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. రోజుకు సుమారు ఒక గంట ఆడండి, పొగాకు, మద్యం, మత్తుమందులకు వద్దు అనండి.","sw.sportHi":"{s} h నిద్ర సాధారణం కంటే ఎక్కువ: కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. రోజుకు సుమారు ఒక గంట ఆడండి, పొగాకు, మద్యం, మత్తుమందులకు వద్దు అనండి.","sw.sportOk":"{s} h నిద్ర <b>సరిగ్గా సరిపోతుంది</b>: కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. రోజుకు సుమారు ఒక గంట ఆడండి, పొగాకు, మద్యం, మత్తుమందులకు వద్దు అనండి.","sw.sleepLow":"నిద్ర: రాత్రికి {s} h చాలా తక్కువ; కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. మీ పెరుగుదల లేదా శరీర మార్పుల గురించి ఆందోళనగా ఉందా? తల్లిదండ్రులతో లేదా డాక్టర్‌తో మాట్లాడండి.","sw.sleepHi":"నిద్ర: రాత్రికి {s} h సాధారణం కంటే ఎక్కువ; కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. మీ పెరుగుదల లేదా శరీర మార్పుల గురించి ఆందోళనగా ఉందా? తల్లిదండ్రులతో లేదా డాక్టర్‌తో మాట్లాడండి.","sw.sleepOk":"నిద్ర: రాత్రికి {s} h సరిపోతుంది; కౌమారులకు సుమారు 8 నుంచి 10 h కావాలి. మీ పెరుగుదల లేదా శరీర మార్పుల గురించి ఆందోళనగా ఉందా? తల్లిదండ్రులతో లేదా డాక్టర్‌తో మాట్లాడండి.","sw.worry":"మీ పెరుగుదల లేదా శరీర మార్పుల గురించి ఆందోళనగా ఉందా? తల్లిదండ్రులతో లేదా డాక్టర్‌తో మాట్లాడండి.","sw.try.check":"ప్రయత్నించండి: వయసు స్లైడర్‌ను కదిలించి చార్ట్‌పై బంగారు రేఖను, వెలిగే % పట్టీల వరుసను చూడండి.","sw.try.sport":"ప్రయత్నించండి: నిద్ర స్లైడర్‌ను కదిలించండి: 8 నుంచి 10 h మధ్య నిద్ర వృత్తం ఆకుపచ్చగా మారుతుంది.","sw.try.hygiene":"ప్రయత్నించండి: ప్రస్తుత ఎత్తు స్లైడర్‌ను మార్చి కొలిచే గోడపై గీతల ♂, ♀ రేఖలను చూడండి.","sw.try.food":"ప్రయత్నించండి: ప్రస్తుత ఎత్తు స్లైడర్‌ను మార్చి కొలిచే గోడపై గీతల ♂, ♀ రేఖలను చూడండి.","sw.try.myths":"ప్రయత్నించండి: ప్రస్తుత ఎత్తు స్లైడర్‌ను మార్చి కొలిచే గోడపై గీతల ♂, ♀ రేఖలను చూడండి.",
  "name":"కౌమారదశ: ఆరోగ్యంగా ఎదగడం","fsub":"వేగమైన పెరుగుదల, హార్మోన్లు, పరిశుభ్రత, పోషణ, నిద్ర, అపోహలు కాదు వాస్తవాలు",
  "idea":"కౌమారదశ (సుమారు 10 నుంచి 19 సంవత్సరాలు) శరీరం, మనసు పరిపక్వత చెందే సమయం. యుక్తవయస్సు ప్రారంభంలో హార్మోన్లు వేగమైన పెరుగుదల, శరీర మార్పులు తెస్తాయి. ప్రతి ఒక్కరూ తమ వేగంతో మారుతారు; మంచి పరిశుభ్రత, ఆహారం, నిద్ర, మాట్లాడటానికి నమ్మకమైన వ్యక్తి సహాయపడతారు.",
  "p.age":"వయస్సు (సంవత్సరాలు)","p.h":"ప్రస్తుత ఎత్తు","p.sleep":"రాత్రి నిద్ర",
  "ex.check":"📏 బడి ఆరోగ్య పరీక్ష: వేగమైన పెరుగుదల","ex.hygiene":"🚿 ఇల్లు: వ్యక్తిగత పరిశుభ్రత","ex.food":"🥗 క్యాంటీన్: ఎదిగే శరీరానికి ఆహారం","ex.sport":"⚽ ఆటస్థలం: నిద్ర, వ్యాయామం, వద్దనడం","ex.myths":"💬 తరగతి: అపోహలు, వాస్తవాలు",
  "v.pb":"అబ్బాయి: పూర్తి ఎత్తులో %","v.pg":"అమ్మాయి: పూర్తి ఎత్తులో %",
  "t1":"{a} సంవత్సరాల వయస్సులో అబ్బాయిలు సగటున పూర్తి ఎత్తులో {pb} %, అమ్మాయిలు {pg} % చేరుకుంటారు. ఇప్పుడు {h} cm అయితే పూర్తి ఎత్తు ≈ {fb} cm (అబ్బాయి) లేదా {fg} cm (అమ్మాయి). ఇవి సగటులు మాత్రమే.",
  "t2.ok":"నిద్ర: రాత్రికి {s} h సరైనది; పెరుగుదల, జ్ఞాపకశక్తి, మంచి మూడ్ కోసం కౌమారులకు సుమారు 8 నుంచి 10 గంటలు కావాలి.",
  "t2.low":"నిద్ర: రాత్రికి {s} h చాలా తక్కువ; కౌమారులకు సుమారు 8 నుంచి 10 గంటలు కావాలి. పడుకునే గంట ముందు తెరలు ఆపేయడం సహాయపడుతుంది.",
  "t2.hi":"నిద్ర: రాత్రికి {s} h సాధారణం కంటే ఎక్కువ; ఎప్పుడూ అలసటగా ఉంటే తల్లిదండ్రులతో లేదా వైద్యుడితో మాట్లాడండి.",
  "t3.check":"అడగండి: ఒకే వయస్సు ఇద్దరు స్నేహితుల ఎత్తు ఎందుకు చాలా వేరుగా ఉండవచ్చు? (వేగమైన పెరుగుదల వేర్వేరు సమయాల్లో వస్తుంది.)",
  "t3.hygiene":"అడగండి: కౌమారదశలో చెమట ఎందుకు ఎక్కువ? తాజాగా ఎలా ఉండాలి?",
  "t3.food":"అడగండి: చిన్న పిల్లల కంటే కౌమారులకు ఇనుము, కాల్షియం, మాంసకృత్తులు ఎక్కువ ఎందుకు కావాలి?",
  "t3.sport":"అడగండి: ఒక స్నేహితుడు పొగాకు లేదా మద్యం ఇస్తే ఎలా వద్దని చెప్పి, స్నేహాన్ని కాపాడుకుంటారు?",
  "t3.myths":"అడగండి: ఈ మాట ఎక్కడ విన్నారు? అది వాస్తవమో అపోహో ఎలా తెలుసుకుంటారు?",
  "t4.check":"అమ్మాయిల్లో వేగమైన పెరుగుదల సాధారణంగా ముందు (సుమారు 10 నుంచి 13), అబ్బాయిల్లో తర్వాత (సుమారు 12 నుంచి 15) వస్తుంది. ఇద్దరూ తమ పూర్తి ఎత్తుకు చేరుకుంటారు.",
  "t4.hygiene":"రోజూ స్నానం చేయండి, చేతులు కడగండి, శుభ్రమైన బట్టలు వేసుకోండి, రోజుకు రెండుసార్లు పళ్లు తోమండి. ఋతుస్రావ సమయంలో శుభ్రమైన ప్యాడ్ లేదా బట్ట వాడండి, 4 నుంచి 6 గంటలకు మార్చండి, కాగితంలో చుట్టి పారవేయండి.",
  "t4.food":"ఇనుము (ఆకుకూరలు, బెల్లం, పప్పు, మాంసం), కాల్షియం (పాలు, పెరుగు, రాగి), మాంసకృత్తులు (పప్పు, గుడ్లు, చేపలు, చిక్కుళ్లు) రక్తం, ఎముకలు, కండరాలను నిర్మిస్తాయి. జంక్ ఫుడ్‌తో కడుపు నింపకండి.",
  "t4.sport":"రోజుకు సుమారు గంట చురుకైన ఆట శరీరాన్ని, మనసును బలంగా ఉంచుతుంది. మాదకద్రవ్యాలు, పొగాకు, మద్యం ఎదిగే మెదడుకు హాని చేస్తాయి: వద్దని చెప్పి, నమ్మకమైన పెద్దవారికి చెప్పండి.",
  "t4.myths":"పుకార్లు, సామాజిక మాధ్యమాల కంటే సైన్స్ పుస్తకం, ఉపాధ్యాయులు, తల్లిదండ్రులు, వైద్యులు చెప్పే వాస్తవాలను నమ్మండి.",
  "t5":"పీయూష గ్రంథి ముష్కాలకు (అబ్బాయిల్లో), అండాశయాలకు (అమ్మాయిల్లో) హార్మోన్లు తయారుచేయమని సంకేతం ఇచ్చినప్పుడు యుక్తవయస్సు మొదలవుతుంది: టెస్టోస్టిరాన్, ఈస్ట్రోజన్. ఈ హార్మోన్లు శరీర మార్పులు తెస్తాయి.",
  "t6":"సాధారణ మార్పులు: వేగమైన పెరుగుదల, గొంతు మారడం (అబ్బాయిల్లో కంఠమణి పెరగడం), చెమట, నూనె గ్రంథులు చురుకవడం (మొటిమలు), కొత్త వెంట్రుకలు రావడం. అమ్మాయిల్లో ఋతుస్రావం మొదలవుతుంది.",
  "t7":"సిగ్గు, గందరగోళం, మూడ్ మారడం సహజం. తల్లిదండ్రులు, ఉపాధ్యాయులు, బడి కౌన్సెలర్ లేదా వైద్యుడితో మాట్లాడండి. భారతదేశంలో కౌమార స్నేహపూర్వక ఆరోగ్య కేంద్రాలు (రాష్ట్రీయ కిశోర్ స్వాస్థ్య కార్యక్రమం) ఉచితంగా సహాయం చేస్తాయి.",
  "c.chart":"సగటు ఎత్తు (cm)","c.age":"వయస్సు (సంవత్సరాలు)","c.spg":"వేగ పెరుగుదల","c.spb":"వేగ పెరుగుదల","c.avg":"సగటులు: ప్రతి ఒక్కరూ వేరు",
  "c.check":"వయస్సు వారీగా పూర్తి ఎత్తులో %","c.pct":"పూర్తి ఎత్తులో %",
  "c.hygiene":"రోజువారీ పరిశుభ్రత","c.h1":"రోజూ స్నానం","c.h2":"రోజుకు రెండుసార్లు బ్రష్","c.h3":"తరచుగా చేతులు కడగడం","c.h4":"రోజూ శుభ్రమైన బట్టలు","c.h5":"ఋతుస్రావం: 4–6 h కి ప్యాడ్ మార్చండి","c.h6":"వాడిన ప్యాడ్‌లు చుట్టి పారవేయండి",
  "c.food":"ఎదగడానికి ఆహారం","n.fe":"ఇనుము: ఆరోగ్యమైన రక్తం","n.fef":"ఆకుకూరలు, బెల్లం, పప్పు","n.few":"రక్తహీనత (అలసట) నివారణ","n.ca":"కాల్షియం: బలమైన ఎముకలు","n.caf":"పాలు, పెరుగు, రాగి","n.caw":"ఇప్పుడు ఎముకలు వేగంగా పెరుగుతాయి",
  "n.pr":"మాంసకృత్తులు: కండరాలు, పెరుగుదల","n.prf":"పప్పు, గుడ్లు, చేపలు, చిక్కుళ్లు","n.prw":"ప్రతి భోజనంలో","n.vc":"విటమిన్ C: ఇనుము గ్రహణకు సహాయం","n.vcf":"ఉసిరి, జామ, నారింజ","n.vcw":"ఇనుము ఉన్న ఆహారంతో",
  "c.sport":"నిద్ర, వ్యాయామం, వద్దనడం","c.sleep":"{s} h నిద్ర","c.no":"వద్దు, ధన్యవాదాలు!","c.exer":"రోజుకు 1 గంట ఆట",
  "c.myths":"అపోహ ✘ లేదా వాస్తవం ✔",
  "m.ex":"ఋతుస్రావంలో అమ్మాయిలు ఆడకూడదు, వ్యాయామం చేయకూడదు.","f.ex":"వాస్తవం: తేలికపాటి వ్యాయామం మంచిదే, నొప్పి తగ్గిస్తుంది.","f2.ex":"ఒంట్లో బాగోలేకపోతే విశ్రాంతి తీసుకోండి.",
  "m.pim":"మొటిమలు మురికి ముఖం వల్ల మాత్రమే వస్తాయి.","f.pim":"వాస్తవం: హార్మోన్లు నూనె గ్రంథులను చురుకుగా చేస్తాయి.","f2.pim":"మెల్లగా కడగండి; నొక్కకండి.",
  "m.cry":"అబ్బాయిలు ఏడవకూడదు, బాధలు చెప్పకూడదు.","f.cry":"వాస్తవం: అందరికీ భావాలు ఉంటాయి; మాట్లాడితే సహాయం.","f2.cry":"నమ్మకమైన పెద్దవారితో మాట్లాడండి.",
  "m.eat":"తక్కువ తింటే బాగా పెరుగుతారు.","f.eat":"వాస్తవం: ఎదిగే శరీరానికి ఎక్కువ మంచి ఆహారం కావాలి.","f2.eat":"భోజనం మానకండి.",
  "m.tall":"పొట్టి స్నేహితులు సరిగా పెరగడం లేదు.","f.tall":"వాస్తవం: వేగమైన పెరుగుదల వేర్వేరు వయస్సుల్లో వస్తుంది.","f2.tall":"ఆందోళన ఉంటేనే వైద్యుడిని కలవండి.",
  "q1":"బోర్డుపై: {a} సంవత్సరాల కౌమారుల ఎత్తు {h} cm. పూర్తి ఎత్తు % పట్టికతో అంచనా వేయండి: అబ్బాయి అయితే, అమ్మాయి అయితే.",
  "s1a":"ఈ వయస్సులో: అబ్బాయిలు {pb} %, అమ్మాయిలు {pg} % పూర్తి ఎత్తు","a1":"సుమారు {fb} cm (అబ్బాయి) లేదా {fg} cm (అమ్మాయి)",
  "q2g":"{a} సంవత్సరాల అమ్మాయి ఎత్తు {h} cm. ఈ వయస్సులో అమ్మాయిలు పూర్తి ఎత్తులో సుమారు {p} % చేరుకుంటారు. ఆమె పూర్తి ఎత్తు అంచనా వేయండి.",
  "q2b":"{a} సంవత్సరాల అబ్బాయి ఎత్తు {h} cm. ఈ వయస్సులో అబ్బాయిలు పూర్తి ఎత్తులో సుమారు {p} % చేరుకుంటారు. అతని పూర్తి ఎత్తు అంచనా వేయండి.",
  "s2a":"పూర్తి ఎత్తు = ప్రస్తుత ఎత్తు ÷ % × 100",
  "q3":"ఒక గ్లాసు పాలు (200 mL) సుమారు 240 mg కాల్షియం ఇస్తాయి. కౌమారుడికి రోజుకు సుమారు {n} mg కావాలంటే ఎన్ని గ్లాసులు కావాలి? (పెరుగు, రాగి, ఆకుకూరలు కూడా లెక్కలోకి వస్తాయి.)",
  "s3b":"పైకి పూర్ణాంకం: {k} గ్లాసులు","a3":"సుమారు {k} గ్లాసులు (లేదా పాలు, ఇతర కాల్షియం ఆహారాలు)",
  "q4":"రియా రాత్రి {b} గంటల నుంచి ఉదయం {w} గంటల వరకు నిద్రపోతుంది. ఎన్ని గంటలు? కౌమారులకు సరిపోతుందా (8 నుంచి 10 గంటలు)?",
  "s4a":"రాత్రి {b} నుంచి అర్ధరాత్రి వరకు: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} గంటలు: సరిపోతుంది","a4n":"{h} గంటలు: సరిపోదు; త్వరగా పడుకోండి",
  "q5":"అపోహా వాస్తవమా? '{m}'","s5":"సైన్స్‌తో పరిశీలించండి: ఇది అపోహ","a5":"అపోహ. {f} సందేహం ఉంటే తల్లిదండ్రులు, ఉపాధ్యాయులు లేదా వైద్యుడితో మాట్లాడండి."
 },
 ta:{
  "sw.whoA":"{a} வயதுடைய ஒருவர்","sw.whoAn":"{a} வயதுடைய ஒருவர்","sw.i.check":"பள்ளி உடல்நலச் சோதனையில் {who} அளவிடும் சுவரின் அருகே நிற்கிறார்: உயரம் {h} cm (சென்டிமீட்டர்).","sw.i.hygiene":"வீட்டில் {h} cm (சென்டிமீட்டர்) உயரமுள்ள {who} அதிக வியர்வையையும் பருக்களையும் கவனிக்கிறார்.","sw.i.food":"உணவகத்தில் {h} cm (சென்டிமீட்டர்) உயரமுள்ள {who} வளரும் உடலுக்கு மதிய உணவைத் தேர்ந்தெடுக்கிறார்.","sw.i.sport":"விளையாட்டுத் திடலில் {h} cm (சென்டிமீட்டர்) உயரமுள்ள {who} இரவில் {s} h (மணி) தூங்குகிறார்.","sw.i.myths":"வகுப்பில் {h} cm (சென்டிமீட்டர்) உயரமுள்ள {who} வளர்வது பற்றிப் பல வதந்திகளைக் கேட்கிறார்.","sw.idea":"<b>வளரிளம் பருவம்</b> (சுமார் 10 முதல் 19 வயது) வளரும் காலம். <b>ஹார்மோன்கள்</b> (இரத்தத்திலுள்ள வேதித் தூதுவர்கள்) வேக வளர்ச்சியைத் தொடங்குகின்றன: உயரத்தில் வேகமான தாவல்.","sw.full":"{a} வயதில் பெரும்பாலானோர் தங்கள் முழு உயரத்தில் 100 % ஐ அடைந்துவிடுகிறார்கள், எனவே {h} cm ஏறக்குறைய அவர்களின் முழு உயரம். வளர்ச்சி கிட்டத்தட்ட முடிந்துவிட்டது.","sw.guess":"{a} வயதில் சராசரி சிறுவன் முழு உயரத்தில் {pb} % உம் சிறுமி {pg} % உம் அடைந்திருப்பார்கள். முழு உயரம் ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (சிறுவன்) அல்லது {h} ÷ {pg} × 100 = <b>{fg} cm</b> (சிறுமி). இது ஒரு மதிப்பீடு மட்டுமே: ஒவ்வொருவரும் தம் வேகத்தில் வளர்கிறார்கள்.","sw.t.check":"சிறுமிகளுக்கு வேக வளர்ச்சி பொதுவாகச் சிறுவர்களை (சுமார் 12 முதல் 15) விட முன்பே (சுமார் 10 முதல் 13) வருகிறது, எனவே ஒரே வயது நண்பர்களிடையே பெரிய வேறுபாடு இருக்கலாம்.","sw.t.hygiene":"இப்போது வியர்வை, எண்ணெய்ச் சுரப்பிகள் அதிகம் வேலை செய்கின்றன: தினமும் குளியுங்கள், நாளுக்கு இருமுறை பல் துலக்குங்கள், சுத்தமான உடை அணியுங்கள்.","sw.t.food":"இரும்பு (கீரைகள், பருப்பு), கால்சியம் (பால், கேழ்வரகு), புரதம் (பருப்பு, முட்டை, பயறு) இரத்தம், எலும்பு, தசைகளை உருவாக்குகின்றன.","sw.t.myths":"கருத்துகளை உங்கள் அறிவியல் புத்தகம், ஆசிரியர், பெற்றோர் அல்லது மருத்துவரிடம் சரிபாருங்கள், வதந்திகள் அல்லது சமூக ஊடகங்களிடம் அல்ல.","sw.sportLow":"{s} h தூக்கம் <b>மிகக் குறைவு</b>: வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. நாளுக்குச் சுமார் ஒரு மணி நேரம் விளையாடுங்கள், புகையிலை, மது, போதைப்பொருளுக்கு வேண்டாம் என்று சொல்லுங்கள்.","sw.sportHi":"{s} h தூக்கம் வழக்கத்தை விட அதிகம்: வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. நாளுக்குச் சுமார் ஒரு மணி நேரம் விளையாடுங்கள், புகையிலை, மது, போதைப்பொருளுக்கு வேண்டாம் என்று சொல்லுங்கள்.","sw.sportOk":"{s} h தூக்கம் <b>சரியான அளவு</b>: வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. நாளுக்குச் சுமார் ஒரு மணி நேரம் விளையாடுங்கள், புகையிலை, மது, போதைப்பொருளுக்கு வேண்டாம் என்று சொல்லுங்கள்.","sw.sleepLow":"தூக்கம்: இரவில் {s} h மிகக் குறைவு; வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. உங்கள் வளர்ச்சி அல்லது உடல் மாற்றங்கள் பற்றிக் கவலையா? பெற்றோரிடம் அல்லது மருத்துவரிடம் பேசுங்கள்.","sw.sleepHi":"தூக்கம்: இரவில் {s} h வழக்கத்தை விட அதிகம்; வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. உங்கள் வளர்ச்சி அல்லது உடல் மாற்றங்கள் பற்றிக் கவலையா? பெற்றோரிடம் அல்லது மருத்துவரிடம் பேசுங்கள்.","sw.sleepOk":"தூக்கம்: இரவில் {s} h சரியானது; வளரிளம் பருவத்தினருக்குச் சுமார் 8 முதல் 10 h தேவை. உங்கள் வளர்ச்சி அல்லது உடல் மாற்றங்கள் பற்றிக் கவலையா? பெற்றோரிடம் அல்லது மருத்துவரிடம் பேசுங்கள்.","sw.worry":"உங்கள் வளர்ச்சி அல்லது உடல் மாற்றங்கள் பற்றிக் கவலையா? பெற்றோரிடம் அல்லது மருத்துவரிடம் பேசுங்கள்.","sw.try.check":"முயன்று பாருங்கள்: வயது நகர்த்தியை நகர்த்தி, வரைபடத்தில் தங்கக் கோட்டையும் ஒளிரும் % பட்டை வரிசையையும் பாருங்கள்.","sw.try.sport":"முயன்று பாருங்கள்: தூக்க நகர்த்தியை நகர்த்துங்கள்: 8 முதல் 10 h க்கு இடையில் தூக்க வட்டம் பச்சையாகிறது.","sw.try.hygiene":"முயன்று பாருங்கள்: தற்போதைய உயர நகர்த்தியை மாற்றி, அளவிடும் சுவரில் புள்ளிக்கோடு ♂, ♀ கோடுகளைப் பாருங்கள்.","sw.try.food":"முயன்று பாருங்கள்: தற்போதைய உயர நகர்த்தியை மாற்றி, அளவிடும் சுவரில் புள்ளிக்கோடு ♂, ♀ கோடுகளைப் பாருங்கள்.","sw.try.myths":"முயன்று பாருங்கள்: தற்போதைய உயர நகர்த்தியை மாற்றி, அளவிடும் சுவரில் புள்ளிக்கோடு ♂, ♀ கோடுகளைப் பாருங்கள்.",
  "name":"வளரிளம் பருவம்: நலமாக வளர்தல்","fsub":"வேக வளர்ச்சி, ஹார்மோன்கள், சுகாதாரம், ஊட்டம், தூக்கம், கட்டுக்கதை அல்ல உண்மை",
  "idea":"வளரிளம் பருவம் (சுமார் 10 முதல் 19 வயது) உடலும் மனமும் முதிர்ச்சி அடையும் காலம். பருவமடைதலில் ஹார்மோன்கள் வேக வளர்ச்சியும் உடல் மாற்றங்களும் கொண்டுவருகின்றன. ஒவ்வொருவரும் தம் வேகத்தில் மாறுகிறார்கள்; நல்ல சுகாதாரம், உணவு, தூக்கம், பேச நம்பிக்கையான ஒருவர் உதவுவர்.",
  "p.age":"வயது (ஆண்டுகள்)","p.h":"தற்போதைய உயரம்","p.sleep":"இரவுத் தூக்கம்",
  "ex.check":"📏 பள்ளி உடல்நலச் சோதனை: வேக வளர்ச்சி","ex.hygiene":"🚿 வீடு: தனிநபர் சுகாதாரம்","ex.food":"🥗 உணவகம்: வளரும் உடலுக்கான உணவு","ex.sport":"⚽ விளையாட்டுத் திடல்: தூக்கம், உடற்பயிற்சி, மறுத்தல்","ex.myths":"💬 வகுப்பறை: கட்டுக்கதைகளும் உண்மைகளும்",
  "v.pb":"சிறுவன்: முழு உயரத்தின் %","v.pg":"சிறுமி: முழு உயரத்தின் %",
  "t1":"{a} வயதில் சிறுவர்கள் சராசரியாக முழு உயரத்தின் {pb} %, சிறுமிகள் {pg} % அடைகிறார்கள். இப்போது {h} cm என்றால் முழு உயரம் ≈ {fb} cm (சிறுவன்) அல்லது {fg} cm (சிறுமி). இவை சராசரிகள் மட்டுமே.",
  "t2.ok":"தூக்கம்: இரவில் {s} h சரி; வளர்ச்சி, நினைவு, நல்ல மனநிலைக்கு வளரிளம் பருவத்தினருக்கு சுமார் 8 முதல் 10 மணிநேரம் தேவை.",
  "t2.low":"தூக்கம்: இரவில் {s} h மிகக் குறைவு; வளரிளம் பருவத்தினருக்கு சுமார் 8 முதல் 10 மணிநேரம் தேவை. தூங்கும் ஒரு மணிநேரம் முன் திரைகளை அணைப்பது உதவும்.",
  "t2.hi":"தூக்கம்: இரவில் {s} h வழக்கத்தை விட அதிகம்; எப்போதும் சோர்வாக இருந்தால் பெற்றோரிடமோ மருத்துவரிடமோ பேசுங்கள்.",
  "t3.check":"கேளுங்கள்: ஒரே வயதுள்ள இரு நண்பர்களின் உயரம் ஏன் மிக வேறாக இருக்கலாம்? (வேக வளர்ச்சி வெவ்வேறு நேரங்களில் வருகிறது.)",
  "t3.hygiene":"கேளுங்கள்: வளரிளம் பருவத்தில் ஏன் அதிகம் வியர்க்கிறது? புத்துணர்வாக எப்படி இருப்பது?",
  "t3.food":"கேளுங்கள்: சிறு குழந்தைகளை விட வளரிளம் பருவத்தினருக்கு ஏன் அதிக இரும்பு, கால்சியம், புரதம் தேவை?",
  "t3.sport":"கேளுங்கள்: ஒரு நண்பர் புகையிலை அல்லது மது தந்தால் எப்படி மறுத்து, நட்பையும் காப்பீர்கள்?",
  "t3.myths":"கேளுங்கள்: இந்தக் கருத்தை எங்கே கேட்டீர்கள்? அது உண்மையா கட்டுக்கதையா என்று எப்படிச் சரிபார்ப்பீர்கள்?",
  "t4.check":"சிறுமிகளுக்கு வேக வளர்ச்சி பொதுவாக முன்னதாக (சுமார் 10 முதல் 13), சிறுவர்களுக்குப் பின்னர் (சுமார் 12 முதல் 15) வருகிறது. இருவரும் தம் முழு உயரத்தை அடைகிறார்கள்.",
  "t4.hygiene":"தினமும் குளியுங்கள், கைகளைக் கழுவுங்கள், சுத்தமான ஆடை அணியுங்கள், நாளுக்கு இருமுறை பல் துலக்குங்கள். மாதவிடாயின்போது சுத்தமான நாப்கின் அல்லது துணியைப் பயன்படுத்தி 4 முதல் 6 மணிநேரத்துக்கு ஒருமுறை மாற்றி, காகிதத்தில் சுற்றி அப்புறப்படுத்துங்கள்.",
  "t4.food":"இரும்பு (கீரைகள், வெல்லம், பருப்பு, இறைச்சி), கால்சியம் (பால், தயிர், கேழ்வரகு), புரதம் (பருப்பு, முட்டை, மீன், பயறு) இரத்தம், எலும்பு, தசைகளை உருவாக்குகின்றன. நொறுக்குத் தீனியால் வயிற்றை நிரப்பாதீர்கள்.",
  "t4.sport":"நாளுக்குச் சுமார் ஒரு மணிநேரச் சுறுசுறுப்பான விளையாட்டு உடலையும் மனதையும் வலுவாக்கும். போதைப் பொருள், புகையிலை, மது வளரும் மூளைக்குத் தீங்கு: மறுத்து, நம்பிக்கையான பெரியவரிடம் சொல்லுங்கள்.",
  "t4.myths":"வதந்திகள், சமூக ஊடகங்களை விட அறிவியல் புத்தகம், ஆசிரியர், பெற்றோர், மருத்துவர் தரும் உண்மைகளை நம்புங்கள்.",
  "t5":"பிட்யூட்டரி சுரப்பி விந்தகங்களுக்கு (சிறுவர்களில்), அண்டகங்களுக்கு (சிறுமிகளில்) ஹார்மோன்களை உருவாக்கக் குறிப்பு தரும்போது பருவமடைதல் தொடங்குகிறது: டெஸ்டோஸ்டிரோன், ஈஸ்ட்ரோஜன். இந்த ஹார்மோன்கள் உடல் மாற்றங்களைக் கொண்டுவருகின்றன.",
  "t6":"பொதுவான மாற்றங்கள்: வேக வளர்ச்சி, குரல் மாற்றம் (சிறுவர்களில் குரல்வளை முனை பெரிதாதல்), வியர்வை, எண்ணெய்ச் சுரப்பிகள் சுறுசுறுப்பாதல் (பருக்கள்), புதிய முடி வளர்தல். சிறுமிகளில் மாதவிடாய் தொடங்குகிறது.",
  "t7":"கூச்சம், குழப்பம், மனநிலை மாறுதல் இயல்பானவை. பெற்றோர், ஆசிரியர், பள்ளி ஆலோசகர் அல்லது மருத்துவரிடம் பேசுங்கள். இந்தியாவில் வளரிளம் பருவ நட்பு நல மையங்கள் (ராஷ்ட்ரீய கிஷோர் ஸ்வாஸ்த்ய கார்யக்ரம்) இலவசமாக உதவுகின்றன.",
  "c.chart":"சராசரி உயரம் (cm)","c.age":"வயது (ஆண்டுகள்)","c.spg":"வேக வளர்ச்சி","c.spb":"வேக வளர்ச்சி","c.avg":"சராசரிகள்: ஒவ்வொருவரும் வேறு",
  "c.check":"வயதுப்படி முழு உயரத்தின் %","c.pct":"முழு உயரத்தின் %",
  "c.hygiene":"தினசரி சுகாதாரம்","c.h1":"தினமும் குளியல்","c.h2":"நாளுக்கு இருமுறை பல் துலக்கல்","c.h3":"அடிக்கடி கை கழுவுதல்","c.h4":"தினமும் சுத்தமான ஆடை","c.h5":"மாதவிடாய்: 4–6 h க்கு நாப்கின் மாற்றம்","c.h6":"பயன்படுத்திய நாப்கினைச் சுற்றி எறியுங்கள்",
  "c.food":"வளர்வதற்கான உணவு","n.fe":"இரும்பு: நலமான இரத்தம்","n.fef":"கீரைகள், வெல்லம், பருப்பு","n.few":"இரத்தசோகை (சோர்வு) தடுப்பு","n.ca":"கால்சியம்: வலுவான எலும்புகள்","n.caf":"பால், தயிர், கேழ்வரகு","n.caw":"இப்போது எலும்புகள் வேகமாக வளரும்",
  "n.pr":"புரதம்: தசைகளும் வளர்ச்சியும்","n.prf":"பருப்பு, முட்டை, மீன், பயறு","n.prw":"ஒவ்வொரு வேளையும்","n.vc":"வைட்டமின் C: இரும்பை உறிஞ்ச உதவும்","n.vcf":"நெல்லிக்காய், கொய்யா, ஆரஞ்சு","n.vcw":"இரும்புச்சத்து உணவுடன்",
  "c.sport":"தூக்கம், உடற்பயிற்சி, மறுத்தல்","c.sleep":"{s} h தூக்கம்","c.no":"வேண்டாம், நன்றி!","c.exer":"நாளுக்கு 1 மணிநேர விளையாட்டு",
  "c.myths":"கட்டுக்கதை ✘ அல்லது உண்மை ✔",
  "m.ex":"மாதவிடாயின்போது சிறுமிகள் விளையாடவோ உடற்பயிற்சி செய்யவோ கூடாது.","f.ex":"உண்மை: மென்மையான உடற்பயிற்சி நல்லது, வலியைக் குறைக்கும்.","f2.ex":"உடல்நலம் சரியில்லையெனில் ஓய்வெடுங்கள்.",
  "m.pim":"பருக்கள் அழுக்கு முகத்தால் மட்டுமே வருகின்றன.","f.pim":"உண்மை: ஹார்மோன்கள் எண்ணெய்ச் சுரப்பிகளைத் தூண்டுகின்றன.","f2.pim":"மென்மையாகக் கழுவுங்கள்; அழுத்தாதீர்கள்.",
  "m.cry":"சிறுவர்கள் அழக்கூடாது, கவலைகளைச் சொல்லக்கூடாது.","f.cry":"உண்மை: எல்லோருக்கும் உணர்வுகள் உண்டு; பேசுவது உதவும்.","f2.cry":"நம்பிக்கையான பெரியவரிடம் பேசுங்கள்.",
  "m.eat":"குறைவாக உண்டால் நன்றாக வளரலாம்.","f.eat":"உண்மை: வளரும் உடலுக்கு அதிக நல்ல உணவு தேவை.","f2.eat":"உணவைத் தவிர்க்காதீர்கள்.",
  "m.tall":"உயரம் குறைந்த நண்பர்கள் சரியாக வளரவில்லை.","f.tall":"உண்மை: வேக வளர்ச்சி வெவ்வேறு வயதில் வருகிறது.","f2.tall":"கவலை இருந்தால் மட்டும் மருத்துவரைப் பாருங்கள்.",
  "q1":"பலகையில்: {a} வயதுள்ள ஒருவரின் உயரம் {h} cm. முழு உயரத்தின் % அட்டவணையைப் பயன்படுத்தி மதிப்பிடுங்கள்: சிறுவன் என்றால், சிறுமி என்றால்.",
  "s1a":"இந்த வயதில்: சிறுவர்கள் {pb} %, சிறுமிகள் {pg} % முழு உயரம்","a1":"சுமார் {fb} cm (சிறுவன்) அல்லது {fg} cm (சிறுமி)",
  "q2g":"{a} வயதுச் சிறுமியின் உயரம் {h} cm. இந்த வயதில் சிறுமிகள் முழு உயரத்தின் சுமார் {p} % அடைகிறார்கள். அவளுடைய முழு உயரத்தை மதிப்பிடுங்கள்.",
  "q2b":"{a} வயதுச் சிறுவனின் உயரம் {h} cm. இந்த வயதில் சிறுவர்கள் முழு உயரத்தின் சுமார் {p} % அடைகிறார்கள். அவனுடைய முழு உயரத்தை மதிப்பிடுங்கள்.",
  "s2a":"முழு உயரம் = தற்போதைய உயரம் ÷ % × 100",
  "q3":"ஒரு குவளை பால் (200 mL) சுமார் 240 mg கால்சியம் தரும். ஒரு வளரிளம் பருவத்தினருக்கு நாளுக்குச் சுமார் {n} mg தேவை என்றால் எத்தனை குவளை? (தயிர், கேழ்வரகு, கீரையும் கணக்கில்.)",
  "s3b":"மேல்நோக்கி முழுமையாக்கு: {k} குவளைகள்","a3":"சுமார் {k} குவளைகள் (அல்லது பாலுடன் பிற கால்சியம் உணவுகள்)",
  "q4":"ரியா இரவு {b} மணி முதல் காலை {w} மணி வரை தூங்குகிறாள். எத்தனை மணிநேரம்? வளரிளம் பருவத்துக்குப் போதுமா (8 முதல் 10 மணிநேரம்)?",
  "s4a":"இரவு {b} மணி முதல் நள்ளிரவு வரை: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} மணிநேரம்: போதுமானது","a4n":"{h} மணிநேரம்: போதாது; முன்னதாகத் தூங்குங்கள்",
  "q5":"கட்டுக்கதையா உண்மையா? '{m}'","s5":"அறிவியலுடன் சரிபாருங்கள்: இது கட்டுக்கதை","a5":"கட்டுக்கதை. {f} சந்தேகம் இருந்தால் பெற்றோர், ஆசிரியர் அல்லது மருத்துவரிடம் பேசுங்கள்."
 },
 kn:{
  "sw.whoA":"{a} ವರ್ಷದ ಒಬ್ಬ ಹದಿಹರೆಯದವರು","sw.whoAn":"{a} ವರ್ಷದ ಒಬ್ಬ ಹದಿಹರೆಯದವರು","sw.i.check":"ಶಾಲೆಯ ಆರೋಗ್ಯ ತಪಾಸಣೆಯಲ್ಲಿ {who} ಅಳೆಯುವ ಗೋಡೆಯ ಬಳಿ ನಿಂತಿದ್ದಾರೆ: ಎತ್ತರ {h} cm (ಸೆಂಟಿಮೀಟರ್).","sw.i.hygiene":"ಮನೆಯಲ್ಲಿ {h} cm (ಸೆಂಟಿಮೀಟರ್) ಎತ್ತರದ {who} ಹೆಚ್ಚು ಬೆವರು ಮತ್ತು ಮೊಡವೆಗಳನ್ನು ಗಮನಿಸುತ್ತಾರೆ.","sw.i.food":"ಕ್ಯಾಂಟೀನ್‌ನಲ್ಲಿ {h} cm (ಸೆಂಟಿಮೀಟರ್) ಎತ್ತರದ {who} ಬೆಳೆಯುವ ದೇಹಕ್ಕೆ ಮಧ್ಯಾಹ್ನದ ಊಟ ಆರಿಸುತ್ತಾರೆ.","sw.i.sport":"ಆಟದ ಮೈದಾನದಲ್ಲಿ {h} cm (ಸೆಂಟಿಮೀಟರ್) ಎತ್ತರದ {who} ರಾತ್ರಿ {s} h (ಗಂಟೆ) ನಿದ್ರಿಸುತ್ತಾರೆ.","sw.i.myths":"ತರಗತಿಯಲ್ಲಿ {h} cm (ಸೆಂಟಿಮೀಟರ್) ಎತ್ತರದ {who} ಬೆಳೆಯುವುದರ ಬಗ್ಗೆ ಅನೇಕ ಗಾಳಿಸುದ್ದಿಗಳನ್ನು ಕೇಳುತ್ತಾರೆ.","sw.idea":"<b>ಹದಿಹರೆಯ</b> (ಸುಮಾರು 10 ರಿಂದ 19 ವರ್ಷ) ಬೆಳೆಯುವ ಸಮಯ. <b>ಹಾರ್ಮೋನುಗಳು</b> (ರಕ್ತದಲ್ಲಿನ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳು) ವೇಗದ ಬೆಳವಣಿಗೆಯನ್ನು ಆರಂಭಿಸುತ್ತವೆ: ಎತ್ತರದಲ್ಲಿ ವೇಗದ ಜಿಗಿತ.","sw.full":"{a} ವರ್ಷಕ್ಕೆ ಹೆಚ್ಚಿನವರು ತಮ್ಮ ಪೂರ್ಣ ಎತ್ತರದ 100 % ತಲುಪಿರುತ್ತಾರೆ, ಆದ್ದರಿಂದ {h} cm ಸುಮಾರು ಅವರ ಪೂರ್ಣ ಎತ್ತರ. ಬೆಳವಣಿಗೆ ಬಹುತೇಕ ಮುಗಿದಿದೆ.","sw.guess":"{a} ವರ್ಷಕ್ಕೆ ಸರಾಸರಿ ಹುಡುಗ ಪೂರ್ಣ ಎತ್ತರದ {pb} % ಮತ್ತು ಹುಡುಗಿ {pg} % ತಲುಪಿರುತ್ತಾರೆ. ಪೂರ್ಣ ಎತ್ತರ ≈ {h} ÷ {pb} × 100 = <b>{fb} cm</b> (ಹುಡುಗ) ಅಥವಾ {h} ÷ {pg} × 100 = <b>{fg} cm</b> (ಹುಡುಗಿ). ಇದು ಕೇವಲ ಅಂದಾಜು: ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮದೇ ವೇಗದಲ್ಲಿ ಬೆಳೆಯುತ್ತಾರೆ.","sw.t.check":"ಹುಡುಗಿಯರಿಗೆ ವೇಗದ ಬೆಳವಣಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಹುಡುಗರಿಗಿಂತ (ಸುಮಾರು 12 ರಿಂದ 15) ಮೊದಲೇ (ಸುಮಾರು 10 ರಿಂದ 13) ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ವಯಸ್ಸಿನ ಗೆಳೆಯರಲ್ಲಿ ತುಂಬಾ ವ್ಯತ್ಯಾಸ ಇರಬಹುದು.","sw.t.hygiene":"ಈಗ ಬೆವರು ಮತ್ತು ಎಣ್ಣೆ ಗ್ರಂಥಿಗಳು ಹೆಚ್ಚು ಕೆಲಸ ಮಾಡುತ್ತವೆ: ಪ್ರತಿದಿನ ಸ್ನಾನ ಮಾಡಿ, ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಹಲ್ಲುಜ್ಜಿ, ಶುದ್ಧ ಬಟ್ಟೆ ಧರಿಸಿ.","sw.t.food":"ಕಬ್ಬಿಣ (ಸೊಪ್ಪು, ಬೇಳೆ), ಕ್ಯಾಲ್ಸಿಯಂ (ಹಾಲು, ರಾಗಿ) ಮತ್ತು ಪ್ರೋಟೀನ್ (ಬೇಳೆ, ಮೊಟ್ಟೆ, ಕಾಳುಗಳು) ರಕ್ತ, ಮೂಳೆ ಮತ್ತು ಸ್ನಾಯುಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ.","sw.t.myths":"ವಿಷಯಗಳನ್ನು ನಿಮ್ಮ ವಿಜ್ಞಾನ ಪುಸ್ತಕ, ಶಿಕ್ಷಕರು, ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ, ಗಾಳಿಸುದ್ದಿ ಅಥವಾ ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮದೊಂದಿಗೆ ಅಲ್ಲ.","sw.sportLow":"{s} h ನಿದ್ರೆ <b>ತುಂಬಾ ಕಡಿಮೆ</b>: ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ದಿನಕ್ಕೆ ಸುಮಾರು ಒಂದು ಗಂಟೆ ಆಡಿ, ತಂಬಾಕು, ಮದ್ಯ ಮತ್ತು ಮಾದಕ ವಸ್ತುಗಳಿಗೆ ಬೇಡ ಎನ್ನಿ.","sw.sportHi":"{s} h ನಿದ್ರೆ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು: ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ದಿನಕ್ಕೆ ಸುಮಾರು ಒಂದು ಗಂಟೆ ಆಡಿ, ತಂಬಾಕು, ಮದ್ಯ ಮತ್ತು ಮಾದಕ ವಸ್ತುಗಳಿಗೆ ಬೇಡ ಎನ್ನಿ.","sw.sportOk":"{s} h ನಿದ್ರೆ <b>ಸರಿಯಾದ ಪ್ರಮಾಣ</b>: ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ದಿನಕ್ಕೆ ಸುಮಾರು ಒಂದು ಗಂಟೆ ಆಡಿ, ತಂಬಾಕು, ಮದ್ಯ ಮತ್ತು ಮಾದಕ ವಸ್ತುಗಳಿಗೆ ಬೇಡ ಎನ್ನಿ.","sw.sleepLow":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ತುಂಬಾ ಕಡಿಮೆ; ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ನಿಮ್ಮ ಬೆಳವಣಿಗೆ ಅಥವಾ ದೇಹದ ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ಚಿಂತೆಯೇ? ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.","sw.sleepHi":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು; ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ನಿಮ್ಮ ಬೆಳವಣಿಗೆ ಅಥವಾ ದೇಹದ ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ಚಿಂತೆಯೇ? ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.","sw.sleepOk":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ಸರಿಯಾಗಿದೆ; ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 h ಬೇಕು. ನಿಮ್ಮ ಬೆಳವಣಿಗೆ ಅಥವಾ ದೇಹದ ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ಚಿಂತೆಯೇ? ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.","sw.worry":"ನಿಮ್ಮ ಬೆಳವಣಿಗೆ ಅಥವಾ ದೇಹದ ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ಚಿಂತೆಯೇ? ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.","sw.try.check":"ಪ್ರಯತ್ನಿಸಿ: ವಯಸ್ಸಿನ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚಾರ್ಟ್‌ನಲ್ಲಿ ಚಿನ್ನದ ರೇಖೆ ಮತ್ತು ಬೆಳಗುವ % ಪಟ್ಟಿಗಳ ಸಾಲನ್ನು ನೋಡಿ.","sw.try.sport":"ಪ್ರಯತ್ನಿಸಿ: ನಿದ್ರೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ: 8 ರಿಂದ 10 h ನಡುವೆ ನಿದ್ರೆಯ ವೃತ್ತ ಹಸಿರಾಗುತ್ತದೆ.","sw.try.hygiene":"ಪ್ರಯತ್ನಿಸಿ: ಈಗಿನ ಎತ್ತರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಅಳೆಯುವ ಗೋಡೆಯ ಮೇಲೆ ಚುಕ್ಕೆ ♂ ಮತ್ತು ♀ ರೇಖೆಗಳನ್ನು ನೋಡಿ.","sw.try.food":"ಪ್ರಯತ್ನಿಸಿ: ಈಗಿನ ಎತ್ತರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಅಳೆಯುವ ಗೋಡೆಯ ಮೇಲೆ ಚುಕ್ಕೆ ♂ ಮತ್ತು ♀ ರೇಖೆಗಳನ್ನು ನೋಡಿ.","sw.try.myths":"ಪ್ರಯತ್ನಿಸಿ: ಈಗಿನ ಎತ್ತರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಅಳೆಯುವ ಗೋಡೆಯ ಮೇಲೆ ಚುಕ್ಕೆ ♂ ಮತ್ತು ♀ ರೇಖೆಗಳನ್ನು ನೋಡಿ.",
  "name":"ಹದಿಹರೆಯ: ಆರೋಗ್ಯವಾಗಿ ಬೆಳೆಯುವುದು","fsub":"ವೇಗದ ಬೆಳವಣಿಗೆ, ಹಾರ್ಮೋನುಗಳು, ನೈರ್ಮಲ್ಯ, ಪೋಷಣೆ, ನಿದ್ರೆ, ಮಿಥ್ಯೆಗಳಲ್ಲ ಸತ್ಯಗಳು",
  "idea":"ಹದಿಹರೆಯ (ಸುಮಾರು 10 ರಿಂದ 19 ವರ್ಷ) ದೇಹ ಮತ್ತು ಮನಸ್ಸು ಪಕ್ವವಾಗುವ ಸಮಯ. ಪ್ರೌಢಾವಸ್ಥೆಯಲ್ಲಿ ಹಾರ್ಮೋನುಗಳು ವೇಗದ ಬೆಳವಣಿಗೆ ಮತ್ತು ದೇಹದ ಬದಲಾವಣೆಗಳನ್ನು ತರುತ್ತವೆ. ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮದೇ ವೇಗದಲ್ಲಿ ಬದಲಾಗುತ್ತಾರೆ; ಒಳ್ಳೆಯ ನೈರ್ಮಲ್ಯ, ಆಹಾರ, ನಿದ್ರೆ ಮತ್ತು ಮಾತನಾಡಲು ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ.",
  "p.age":"ವಯಸ್ಸು (ವರ್ಷ)","p.h":"ಈಗಿನ ಎತ್ತರ","p.sleep":"ರಾತ್ರಿ ನಿದ್ರೆ",
  "ex.check":"📏 ಶಾಲಾ ಆರೋಗ್ಯ ತಪಾಸಣೆ: ವೇಗದ ಬೆಳವಣಿಗೆ","ex.hygiene":"🚿 ಮನೆ: ವೈಯಕ್ತಿಕ ನೈರ್ಮಲ್ಯ","ex.food":"🥗 ಕ್ಯಾಂಟೀನ್: ಬೆಳೆಯುವ ದೇಹಕ್ಕೆ ಆಹಾರ","ex.sport":"⚽ ಆಟದ ಮೈದಾನ: ನಿದ್ರೆ, ವ್ಯಾಯಾಮ, ಬೇಡ ಎನ್ನುವುದು","ex.myths":"💬 ತರಗತಿ: ಮಿಥ್ಯೆಗಳು ಮತ್ತು ಸತ್ಯಗಳು",
  "v.pb":"ಹುಡುಗ: ಪೂರ್ಣ ಎತ್ತರದ %","v.pg":"ಹುಡುಗಿ: ಪೂರ್ಣ ಎತ್ತರದ %",
  "t1":"{a} ವರ್ಷದಲ್ಲಿ ಹುಡುಗರು ಸರಾಸರಿ ಪೂರ್ಣ ಎತ್ತರದ {pb} %, ಹುಡುಗಿಯರು {pg} % ತಲುಪುತ್ತಾರೆ. ಈಗ {h} cm ಆದರೆ ಪೂರ್ಣ ಎತ್ತರ ≈ {fb} cm (ಹುಡುಗ) ಅಥವಾ {fg} cm (ಹುಡುಗಿ). ಇವು ಸರಾಸರಿಗಳು ಮಾತ್ರ.",
  "t2.ok":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ಸರಿ; ಬೆಳವಣಿಗೆ, ನೆನಪು, ಒಳ್ಳೆಯ ಮನಸ್ಥಿತಿಗೆ ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 ಗಂಟೆ ಬೇಕು.",
  "t2.low":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ತುಂಬಾ ಕಡಿಮೆ; ಹದಿಹರೆಯದವರಿಗೆ ಸುಮಾರು 8 ರಿಂದ 10 ಗಂಟೆ ಬೇಕು. ಮಲಗುವ ಒಂದು ಗಂಟೆ ಮೊದಲು ಪರದೆ ಆರಿಸುವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t2.hi":"ನಿದ್ರೆ: ರಾತ್ರಿ {s} h ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು; ಯಾವಾಗಲೂ ಆಯಾಸವಾಗಿದ್ದರೆ ಪೋಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
  "t3.check":"ಕೇಳಿ: ಒಂದೇ ವಯಸ್ಸಿನ ಇಬ್ಬರು ಸ್ನೇಹಿತರ ಎತ್ತರ ಏಕೆ ತುಂಬಾ ಬೇರೆಯಾಗಿರಬಹುದು? (ವೇಗದ ಬೆಳವಣಿಗೆ ಬೇರೆ ಬೇರೆ ಸಮಯದಲ್ಲಿ ಬರುತ್ತದೆ.)",
  "t3.hygiene":"ಕೇಳಿ: ಹದಿಹರೆಯದಲ್ಲಿ ಬೆವರು ಏಕೆ ಹೆಚ್ಚು? ತಾಜಾವಾಗಿ ಹೇಗೆ ಇರುವುದು?",
  "t3.food":"ಕೇಳಿ: ಚಿಕ್ಕ ಮಕ್ಕಳಿಗಿಂತ ಹದಿಹರೆಯದವರಿಗೆ ಕಬ್ಬಿಣ, ಕ್ಯಾಲ್ಸಿಯಂ, ಪ್ರೋಟೀನ್ ಏಕೆ ಹೆಚ್ಚು ಬೇಕು?",
  "t3.sport":"ಕೇಳಿ: ಸ್ನೇಹಿತನೊಬ್ಬ ತಂಬಾಕು ಅಥವಾ ಮದ್ಯ ಕೊಟ್ಟರೆ, ಹೇಗೆ ಬೇಡ ಎಂದು ಹೇಳಿ ಸ್ನೇಹವನ್ನೂ ಉಳಿಸಿಕೊಳ್ಳುತ್ತೀರಿ?",
  "t3.myths":"ಕೇಳಿ: ಈ ಮಾತನ್ನು ಎಲ್ಲಿ ಕೇಳಿದಿರಿ? ಅದು ಸತ್ಯವೋ ಮಿಥ್ಯೆಯೋ ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ?",
  "t4.check":"ಹುಡುಗಿಯರಲ್ಲಿ ವೇಗದ ಬೆಳವಣಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಮೊದಲು (ಸುಮಾರು 10 ರಿಂದ 13), ಹುಡುಗರಲ್ಲಿ ನಂತರ (ಸುಮಾರು 12 ರಿಂದ 15) ಬರುತ್ತದೆ. ಇಬ್ಬರೂ ತಮ್ಮ ಪೂರ್ಣ ಎತ್ತರ ತಲುಪುತ್ತಾರೆ.",
  "t4.hygiene":"ಪ್ರತಿದಿನ ಸ್ನಾನ ಮಾಡಿ, ಕೈ ತೊಳೆಯಿರಿ, ಸ್ವಚ್ಛ ಬಟ್ಟೆ ಧರಿಸಿ, ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಹಲ್ಲುಜ್ಜಿ. ಋತುಸ್ರಾವದ ಸಮಯದಲ್ಲಿ ಸ್ವಚ್ಛ ಪ್ಯಾಡ್ ಅಥವಾ ಬಟ್ಟೆ ಬಳಸಿ, 4 ರಿಂದ 6 ಗಂಟೆಗೊಮ್ಮೆ ಬದಲಿಸಿ, ಕಾಗದದಲ್ಲಿ ಸುತ್ತಿ ವಿಲೇವಾರಿ ಮಾಡಿ.",
  "t4.food":"ಕಬ್ಬಿಣ (ಸೊಪ್ಪು, ಬೆಲ್ಲ, ಬೇಳೆ, ಮಾಂಸ), ಕ್ಯಾಲ್ಸಿಯಂ (ಹಾಲು, ಮೊಸರು, ರಾಗಿ), ಪ್ರೋಟೀನ್ (ಬೇಳೆ, ಮೊಟ್ಟೆ, ಮೀನು, ಕಾಳು) ರಕ್ತ, ಮೂಳೆ, ಸ್ನಾಯುಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತವೆ. ಜಂಕ್ ಫುಡ್‌ನಿಂದ ಹೊಟ್ಟೆ ತುಂಬಿಸಬೇಡಿ.",
  "t4.sport":"ದಿನಕ್ಕೆ ಸುಮಾರು ಒಂದು ಗಂಟೆ ಚುರುಕಾದ ಆಟ ದೇಹ ಮತ್ತು ಮನಸ್ಸನ್ನು ಬಲವಾಗಿಡುತ್ತದೆ. ಮಾದಕ ವಸ್ತು, ತಂಬಾಕು, ಮದ್ಯ ಬೆಳೆಯುವ ಮಿದುಳಿಗೆ ಹಾನಿ: ಬೇಡ ಎನ್ನಿ, ನಂಬಿಕೆಯ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.",
  "t4.myths":"ವದಂತಿಗಳು, ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮಗಳಿಗಿಂತ ವಿಜ್ಞಾನ ಪುಸ್ತಕ, ಶಿಕ್ಷಕರು, ಪೋಷಕರು, ವೈದ್ಯರು ಹೇಳುವ ಸತ್ಯಗಳನ್ನು ನಂಬಿ.",
  "t5":"ಪಿಟ್ಯುಟರಿ ಗ್ರಂಥಿ ವೃಷಣಗಳಿಗೆ (ಹುಡುಗರಲ್ಲಿ) ಮತ್ತು ಅಂಡಾಶಯಗಳಿಗೆ (ಹುಡುಗಿಯರಲ್ಲಿ) ಹಾರ್ಮೋನು ತಯಾರಿಸಲು ಸಂಕೇತ ನೀಡಿದಾಗ ಪ್ರೌಢಾವಸ್ಥೆ ಆರಂಭವಾಗುತ್ತದೆ: ಟೆಸ್ಟೋಸ್ಟಿರಾನ್ ಮತ್ತು ಈಸ್ಟ್ರೋಜನ್. ಈ ಹಾರ್ಮೋನುಗಳು ದೇಹದ ಬದಲಾವಣೆ ತರುತ್ತವೆ.",
  "t6":"ಸಾಮಾನ್ಯ ಬದಲಾವಣೆಗಳು: ವೇಗದ ಬೆಳವಣಿಗೆ, ಧ್ವನಿ ಬದಲಾವಣೆ (ಹುಡುಗರಲ್ಲಿ ಧ್ವನಿಪೆಟ್ಟಿಗೆಯ ಉಬ್ಬು ಬೆಳೆಯುವುದು), ಬೆವರು ಮತ್ತು ಎಣ್ಣೆ ಗ್ರಂಥಿಗಳು ಚುರುಕಾಗುವುದು (ಮೊಡವೆ), ಹೊಸ ಕೂದಲು ಬೆಳೆಯುವುದು. ಹುಡುಗಿಯರಲ್ಲಿ ಋತುಸ್ರಾವ ಆರಂಭವಾಗುತ್ತದೆ.",
  "t7":"ನಾಚಿಕೆ, ಗೊಂದಲ, ಮನಸ್ಥಿತಿ ಬದಲಾಗುವುದು ಸಹಜ. ಪೋಷಕರು, ಶಿಕ್ಷಕರು, ಶಾಲಾ ಸಲಹೆಗಾರರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ. ಭಾರತದಲ್ಲಿ ಹದಿಹರೆಯ ಸ್ನೇಹಿ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು (ರಾಷ್ಟ್ರೀಯ ಕಿಶೋರ ಸ್ವಾಸ್ಥ್ಯ ಕಾರ್ಯಕ್ರಮ) ಉಚಿತ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "c.chart":"ಸರಾಸರಿ ಎತ್ತರ (cm)","c.age":"ವಯಸ್ಸು (ವರ್ಷ)","c.spg":"ವೇಗದ ಬೆಳವಣಿಗೆ","c.spb":"ವೇಗದ ಬೆಳವಣಿಗೆ","c.avg":"ಸರಾಸರಿಗಳು: ಪ್ರತಿಯೊಬ್ಬರೂ ಬೇರೆ",
  "c.check":"ವಯಸ್ಸಿನ ಪ್ರಕಾರ ಪೂರ್ಣ ಎತ್ತರದ %","c.pct":"ಪೂರ್ಣ ಎತ್ತರದ %",
  "c.hygiene":"ದಿನನಿತ್ಯದ ನೈರ್ಮಲ್ಯ","c.h1":"ಪ್ರತಿದಿನ ಸ್ನಾನ","c.h2":"ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಹಲ್ಲುಜ್ಜುವುದು","c.h3":"ಆಗಾಗ ಕೈ ತೊಳೆಯುವುದು","c.h4":"ಪ್ರತಿದಿನ ಸ್ವಚ್ಛ ಬಟ್ಟೆ","c.h5":"ಋತುಸ್ರಾವ: 4–6 h ಗೊಮ್ಮೆ ಪ್ಯಾಡ್ ಬದಲಿಸಿ","c.h6":"ಬಳಸಿದ ಪ್ಯಾಡ್ ಸುತ್ತಿ ಎಸೆಯಿರಿ",
  "c.food":"ಬೆಳೆಯಲು ಆಹಾರ","n.fe":"ಕಬ್ಬಿಣ: ಆರೋಗ್ಯಕರ ರಕ್ತ","n.fef":"ಸೊಪ್ಪು, ಬೆಲ್ಲ, ಬೇಳೆ","n.few":"ರಕ್ತಹೀನತೆ (ಆಯಾಸ) ತಡೆ","n.ca":"ಕ್ಯಾಲ್ಸಿಯಂ: ಬಲವಾದ ಮೂಳೆ","n.caf":"ಹಾಲು, ಮೊಸರು, ರಾಗಿ","n.caw":"ಈಗ ಮೂಳೆಗಳು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ",
  "n.pr":"ಪ್ರೋಟೀನ್: ಸ್ನಾಯು ಮತ್ತು ಬೆಳವಣಿಗೆ","n.prf":"ಬೇಳೆ, ಮೊಟ್ಟೆ, ಮೀನು, ಕಾಳು","n.prw":"ಪ್ರತಿ ಊಟದಲ್ಲಿ","n.vc":"ಜೀವಸತ್ವ C: ಕಬ್ಬಿಣ ಹೀರಲು ಸಹಾಯ","n.vcf":"ನೆಲ್ಲಿಕಾಯಿ, ಸೀಬೆ, ಕಿತ್ತಳೆ","n.vcw":"ಕಬ್ಬಿಣದ ಆಹಾರದೊಂದಿಗೆ",
  "c.sport":"ನಿದ್ರೆ, ವ್ಯಾಯಾಮ, ಬೇಡ ಎನ್ನುವುದು","c.sleep":"{s} h ನಿದ್ರೆ","c.no":"ಬೇಡ, ಧನ್ಯವಾದ!","c.exer":"ದಿನಕ್ಕೆ 1 ಗಂಟೆ ಆಟ",
  "c.myths":"ಮಿಥ್ಯೆ ✘ ಅಥವಾ ಸತ್ಯ ✔",
  "m.ex":"ಋತುಸ್ರಾವದಲ್ಲಿ ಹುಡುಗಿಯರು ಆಡಬಾರದು, ವ್ಯಾಯಾಮ ಮಾಡಬಾರದು.","f.ex":"ಸತ್ಯ: ಹಗುರ ವ್ಯಾಯಾಮ ಸರಿ, ನೋವು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.","f2.ex":"ಆರೋಗ್ಯ ಸರಿಯಿಲ್ಲದಿದ್ದರೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.",
  "m.pim":"ಮೊಡವೆ ಕೊಳಕು ಮುಖದಿಂದ ಮಾತ್ರ ಬರುತ್ತದೆ.","f.pim":"ಸತ್ಯ: ಹಾರ್ಮೋನುಗಳು ಎಣ್ಣೆ ಗ್ರಂಥಿಗಳನ್ನು ಚುರುಕಾಗಿಸುತ್ತವೆ.","f2.pim":"ಮೃದುವಾಗಿ ತೊಳೆಯಿರಿ; ಒತ್ತಬೇಡಿ.",
  "m.cry":"ಹುಡುಗರು ಅಳಬಾರದು, ಚಿಂತೆ ಹಂಚಿಕೊಳ್ಳಬಾರದು.","f.cry":"ಸತ್ಯ: ಎಲ್ಲರಿಗೂ ಭಾವನೆಗಳಿವೆ; ಮಾತನಾಡುವುದು ಸಹಾಯಕ.","f2.cry":"ನಂಬಿಕೆಯ ಹಿರಿಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
  "m.eat":"ಕಡಿಮೆ ತಿಂದರೆ ಚೆನ್ನಾಗಿ ಬೆಳೆಯುತ್ತೀರಿ.","f.eat":"ಸತ್ಯ: ಬೆಳೆಯುವ ದೇಹಕ್ಕೆ ಹೆಚ್ಚು ಒಳ್ಳೆಯ ಆಹಾರ ಬೇಕು.","f2.eat":"ಊಟ ಬಿಡಬೇಡಿ.",
  "m.tall":"ಕುಳ್ಳ ಸ್ನೇಹಿತರು ಸರಿಯಾಗಿ ಬೆಳೆಯುತ್ತಿಲ್ಲ.","f.tall":"ಸತ್ಯ: ವೇಗದ ಬೆಳವಣಿಗೆ ಬೇರೆ ಬೇರೆ ವಯಸ್ಸಿನಲ್ಲಿ ಬರುತ್ತದೆ.","f2.tall":"ಚಿಂತೆ ಇದ್ದರೆ ಮಾತ್ರ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} ವರ್ಷದ ಒಬ್ಬರ ಎತ್ತರ {h} cm. ಪೂರ್ಣ ಎತ್ತರದ % ಕೋಷ್ಟಕ ಬಳಸಿ ಅಂದಾಜು ಮಾಡಿ: ಹುಡುಗನಾದರೆ, ಹುಡುಗಿಯಾದರೆ.",
  "s1a":"ಈ ವಯಸ್ಸಿನಲ್ಲಿ: ಹುಡುಗರು {pb} %, ಹುಡುಗಿಯರು {pg} % ಪೂರ್ಣ ಎತ್ತರ","a1":"ಸುಮಾರು {fb} cm (ಹುಡುಗ) ಅಥವಾ {fg} cm (ಹುಡುಗಿ)",
  "q2g":"{a} ವರ್ಷದ ಹುಡುಗಿಯ ಎತ್ತರ {h} cm. ಈ ವಯಸ್ಸಿನಲ್ಲಿ ಹುಡುಗಿಯರು ಪೂರ್ಣ ಎತ್ತರದ ಸುಮಾರು {p} % ತಲುಪುತ್ತಾರೆ. ಅವಳ ಪೂರ್ಣ ಎತ್ತರ ಅಂದಾಜಿಸಿ.",
  "q2b":"{a} ವರ್ಷದ ಹುಡುಗನ ಎತ್ತರ {h} cm. ಈ ವಯಸ್ಸಿನಲ್ಲಿ ಹುಡುಗರು ಪೂರ್ಣ ಎತ್ತರದ ಸುಮಾರು {p} % ತಲುಪುತ್ತಾರೆ. ಅವನ ಪೂರ್ಣ ಎತ್ತರ ಅಂದಾಜಿಸಿ.",
  "s2a":"ಪೂರ್ಣ ಎತ್ತರ = ಈಗಿನ ಎತ್ತರ ÷ % × 100",
  "q3":"ಒಂದು ಲೋಟ ಹಾಲು (200 mL) ಸುಮಾರು 240 mg ಕ್ಯಾಲ್ಸಿಯಂ ಕೊಡುತ್ತದೆ. ಹದಿಹರೆಯದವರಿಗೆ ದಿನಕ್ಕೆ ಸುಮಾರು {n} mg ಬೇಕಾದರೆ ಎಷ್ಟು ಲೋಟ? (ಮೊಸರು, ರಾಗಿ, ಸೊಪ್ಪು ಕೂಡ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತವೆ.)",
  "s3b":"ಮೇಲಕ್ಕೆ ಪೂರ್ಣಾಂಕ: {k} ಲೋಟ","a3":"ಸುಮಾರು {k} ಲೋಟ (ಅಥವಾ ಹಾಲು ಮತ್ತು ಇತರ ಕ್ಯಾಲ್ಸಿಯಂ ಆಹಾರ)",
  "q4":"ರಿಯಾ ರಾತ್ರಿ {b} ಗಂಟೆಯಿಂದ ಬೆಳಿಗ್ಗೆ {w} ಗಂಟೆಯವರೆಗೆ ಮಲಗುತ್ತಾಳೆ. ಎಷ್ಟು ಗಂಟೆ? ಹದಿಹರೆಯದವರಿಗೆ ಸಾಕೇ (8 ರಿಂದ 10 ಗಂಟೆ)?",
  "s4a":"ರಾತ್ರಿ {b} ರಿಂದ ಮಧ್ಯರಾತ್ರಿವರೆಗೆ: {x} h","s4b":"{x} h + {w} h = {h} h",
  "a4y":"{h} ಗಂಟೆ: ಸಾಕು","a4n":"{h} ಗಂಟೆ: ಸಾಲದು; ಬೇಗ ಮಲಗಿ",
  "q5":"ಮಿಥ್ಯೆಯೇ ಸತ್ಯವೇ? '{m}'","s5":"ವಿಜ್ಞಾನದೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ: ಇದು ಮಿಥ್ಯೆ","a5":"ಮಿಥ್ಯೆ. {f} ಸಂದೇಹವಿದ್ದರೆ ಪೋಷಕರು, ಶಿಕ್ಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ."
 }
},
kw:{
  en:{law:["adolescence","adolescent","puberty","growth spurt","teenager","teen years","menstrual hygiene","personal hygiene"],
    ad:["adolescen","puberty","growth spurt","teenager"],
    ex:{check:["health check","growth spurt","full height"],hygiene:["hygiene","bath"],food:["nutrition in adolescence","iron and calcium","food for"],sport:["peer pressure","saying no","sleep"],myths:["myth","fact"]},
    yr:["year","yr"],cmw:["cm"],hr:["hour","hrs"],param:{age:["age"],h:["height"],sleep:["sleep"]}},
  es:{law:["adolescencia","adolescente","pubertad","estirón","higiene personal","higiene menstrual"],
    ad:["adolescen","pubertad","estirón"],
    ex:{check:["revisión de salud","estirón","estatura final"],hygiene:["higiene"],food:["alimentación en la adolescencia","hierro y calcio"],sport:["presión de grupo","decir no","dormir"],myths:["mito"]},
    yr:["año"],cmw:["cm"],hr:["hora"],param:{age:["edad"],h:["estatura"],sleep:["sueño"]}},
  hi:{law:["किशोरावस्था","किशोर","यौवनारंभ","तीव्र वृद्धि","व्यक्तिगत स्वच्छता","मासिक धर्म स्वच्छता"],
    ad:["किशोरावस्था","यौवनारंभ","किशोर"],
    ex:{check:["स्वास्थ्य जाँच","तीव्र वृद्धि","पूर्ण लंबाई"],hygiene:["स्वच्छता"],food:["पोषण","लोहा","कैल्शियम"],sport:["दबाव","मना करना","नींद"],myths:["मिथक","तथ्य"]},
    yr:["वर्ष","साल"],cmw:["सेमी"],hr:["घंटे"],param:{age:["आयु"],h:["लंबाई"],sleep:["नींद"]}},
  te:{law:["కౌమారదశ","కౌమార","యుక్తవయస్సు","వ్యక్తిగత పరిశుభ్రత","ఋతుస్రావ పరిశుభ్రత"],
    ad:["కౌమార","యుక్తవయస్సు"],
    ex:{check:["ఆరోగ్య పరీక్ష","వేగమైన పెరుగుదల","పూర్తి ఎత్తు"],hygiene:["పరిశుభ్రత"],food:["పోషణ","ఇనుము","కాల్షియం"],sport:["ఒత్తిడి","వద్దని","నిద్ర"],myths:["అపోహ","వాస్తవ"]},
    yr:["సంవత్సర","ఏళ్ల"],cmw:["సెం.మీ"],hr:["గంట"],param:{age:["వయస్సు"],h:["ఎత్తు"],sleep:["నిద్ర"]}},
  ta:{law:["வளரிளம் பருவ","பருவமடைதல்","வேக வளர்ச்சி","தனிநபர் சுகாதாரம்","மாதவிடாய் சுகாதாரம்"],
    ad:["வளரிளம்","பருவமடைதல்"],
    ex:{check:["உடல்நலச் சோதனை","வேக வளர்ச்சி","முழு உயரம்"],hygiene:["சுகாதாரம்"],food:["ஊட்டம்","இரும்பு","கால்சியம்"],sport:["அழுத்தம்","மறுத்தல்","தூக்கம்"],myths:["கட்டுக்கதை","உண்மை"]},
    yr:["வயது","ஆண்டு"],cmw:["செ.மீ"],hr:["மணி"],param:{age:["வயது"],h:["உயரம்"],sleep:["தூக்கம்"]}},
  kn:{law:["ಹದಿಹರೆಯ","ಪ್ರೌಢಾವಸ್ಥೆ","ವೇಗದ ಬೆಳವಣಿಗೆ","ವೈಯಕ್ತಿಕ ನೈರ್ಮಲ್ಯ","ಋತುಸ್ರಾವ ನೈರ್ಮಲ್ಯ"],
    ad:["ಹದಿಹರೆಯ","ಪ್ರೌಢಾವಸ್ಥೆ"],
    ex:{check:["ಆರೋಗ್ಯ ತಪಾಸಣೆ","ವೇಗದ ಬೆಳವಣಿಗೆ","ಪೂರ್ಣ ಎತ್ತರ"],hygiene:["ನೈರ್ಮಲ್ಯ"],food:["ಪೋಷಣೆ","ಕಬ್ಬಿಣ","ಕ್ಯಾಲ್ಸಿಯಂ"],sport:["ಒತ್ತಡ","ಬೇಡ ಎನ್ನು","ನಿದ್ರೆ"],myths:["ಮಿಥ್ಯೆ","ಸತ್ಯ"]},
    yr:["ವರ್ಷ"],cmw:["ಸೆಂ.ಮೀ"],hr:["ಗಂಟೆ"],param:{age:["ವಯಸ್ಸು"],h:["ಎತ್ತರ"],sleep:["ನಿದ್ರೆ"]}}
}
});
})(window.TB);
