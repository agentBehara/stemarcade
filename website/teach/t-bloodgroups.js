// Blood Groups & Transfusion (ABO, Rh) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. General education only. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='bloodgroups', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=['O−','O+','A−','A+','B−','B+','AB−','AB+'];
const abo=g=>g.slice(0,-1), pos=g=>g.endsWith('+');
const ags=g=>{ const a=abo(g), s=[]; if(a.includes('A')) s.push('A'); if(a.includes('B')) s.push('B'); if(pos(g)) s.push('D'); return s; };   // antigens on the red cells (D = Rh)
const abs=g=>['A','B','D'].filter(x=>!ags(g).includes(x));   // antibodies in the plasma (an Rh− person can make anti-D)
const ok=(d,r)=>ags(d).every(x=>ags(r).includes(x));
const AL={A:['A','O'],B:['B','O'],AB:['A','B'],O:['O']};   // alleles a parent of that group may carry
const kidsABO=(a,b)=>{ const s=new Set(); AL[a].forEach(x=>AL[b].forEach(y=>{ const k=[x,y].sort().join(''); s.add(k==='AA'||k==='AO'?'A':k==='BB'||k==='BO'?'B':k==='AB'?'AB':'O'); })); return ['A','B','AB','O'].filter(x=>s.has(x)); };
const COL={A:'#42a5f5',B:'#ffa726',D:'#66bb6a'};
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const agT=a=>a.length?a.map(x=>x==='D'?'D (Rh)':x).join(', '):tx('none');
const abT=b=>b.length?b.map(x=>tx('c.anti',{x})).join(', '):tx('none');
const kidsT=r=>r.kids.join(', ')+' · '+tx(r.rh?'rh.both':'rh.neg');
TB.topic({
id:ID, subj:'bio', ord:19, short:'A · B · AB · O · Rh±',
hint:[],
route:[{kw:'bg',s:5}],   // blood group / donor / transfusion words
formula:'O → O, A, B, AB · A → A, AB · B → B, AB · AB → AB',
params:{ d:{l:'p.d',choice:G}, r:{l:'p.r',choice:G} },
examples:[
  {id:'camp',set:{d:'B+',r:'AB+'}},
  {id:'emergency',set:{d:'A+',r:'A−'}},
  {id:'family',set:{d:'A+',r:'B+'}},
  {id:'universal',set:{d:'O−',r:'B−'}}
],
calc(p){ const a=ags(p.d), b=abs(p.r), bad=a.filter(x=>!ags(p.r).includes(x));
  return {a,b,bad,ok:!bad.length,from:G.filter(g=>ok(g,p.r)),kids:kidsABO(abo(p.d),abo(p.r)),rh:pos(p.d)||pos(p.r)}; },
vals(p,r){ return [[tx('p.d'),p.d],[tx('p.r'),p.r],[tx('v.ag'),agT(r.a)],[tx('v.ab'),abT(r.b)],[tx('v.ok'),r.ok?tx('yes'):tx('no',{b:agT(r.bad)})],[tx('v.from'),r.from.join(', ')],[tx('v.kids'),kidsT(r)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], fam=ex.id==='family', S=(k,v)=>tx('sw.'+k,v), v={d:p.d,r:p.r};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); groups and lists are filled in with {placeholders}.
  out.push(S(fam?'family':['camp','emergency','universal'].includes(ex.id)?ex.id:'camp',v));
  out.push(S('idea'));
  out.push(S('has',{d:p.d,a:agT(r.a),r:p.r,b:abT(r.b)}));
  out.push(r.ok?S(r.a.length?'okHas':'okNone'):S('bad',{x:agT(r.bad)}));
  out.push(fam?S('kids',{k:kidsT(r)}):S('from',{r:p.r,list:r.from.join(', ')})+(ex.id==='universal'?' '+S('uni'):''));
  out.push(S(!r.ok?'tryO':p.d!=='O−'?'tryRecO':p.r!=='AB+'?'tryAB':'tryOther'));
  return out; },
talk(p,r,ex){ return [tx('t1',{d:p.d,ag:agT(r.a),r:p.r,ab:abT(r.b)}),r.ok?tx('t2.yes',{d:p.d,r:p.r}):tx('t2.no',{b:agT(r.bad),d:p.d,r:p.r}),tx('t3.'+ex.id),tx('t4',{d:p.d,r:p.r,kids:kidsT(r)}),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, di=G.indexOf(p.d), ri=G.indexOf(p.r);
  // ---- right: the compatibility grid (rows = donor, columns = receiver)
  const gx=540, gy=100, cs=44;
  c.fillStyle=THEME.panel; rr(c,gx-66,gy-84,cs*8+86,cs*8+98,14); c.fill();
  label(c,tx('c.recv'),gx+cs*4,gy-62,THEME.muted,13); label(c,tx('c.donor'),gx-30,gy-34,THEME.muted,12,'left');
  c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle';
  G.forEach((g,j)=>{ c.fillStyle=j===ri?THEME.gold:THEME.ink; c.fillText(g,gx+cs*j+cs/2,gy-14); c.fillStyle=j===di?THEME.gold:THEME.ink; c.fillText(g,gx-26,gy+cs*j+cs/2); });
  const scan=Math.floor((t*2)%8);
  for(let i=0;i<8;i++) for(let j=0;j<8;j++){ const x=gx+cs*j, y=gy+cs*i, k=ok(G[i],G[j]);
    c.fillStyle=k?'rgba(61,220,151,0.32)':'rgba(255,95,168,0.10)'; if(i===di||j===ri) c.fillStyle=k?'rgba(61,220,151,0.55)':'rgba(255,95,168,0.25)'; c.fillRect(x+1,y+1,cs-2,cs-2);
    if(i===di&&j===scan){ c.fillStyle='rgba(255,201,77,0.35)'; c.fillRect(x+1,y+1,cs-2,cs-2); }
    c.fillStyle=k?THEME.good:THEME.muted; c.font='800 16px '+CF; c.fillText(k?'✓':'·',x+cs/2,y+cs/2+1); }
  c.strokeStyle=THEME.gold; c.lineWidth=3+1.5*Math.sin(t*4); c.strokeRect(gx+cs*ri+2,gy+cs*di+2,cs-4,cs-4);
  c.textBaseline='alphabetic';
  // ---- left: the setting
  if(id==='family'){
    const kid=r.kids[Math.floor(t)%r.kids.length];
    [[110,p.d,'c.mother','#ec407a'],[340,p.r,'c.father','#5c6bc0']].forEach(([x,g,k,col])=>{ person(c,x,300,2.2,col); label(c,tx(k)+' · '+g,x,330,THEME.ink,16); });
    person(c,225,420,1.4,'#26a69a'); label(c,tx('c.child')+' · '+kid,225,446,THEME.gold,16);
    label(c,tx('c.kids')+' '+kidsT(r),225,496,THEME.ink,15);
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(110,350); c.lineTo(110,370); c.lineTo(340,370); c.lineTo(340,350); c.moveTo(225,370); c.lineTo(225,300); c.stroke();
    return; }
  if(id==='camp'){ c.fillStyle='#e53935'; rr(c,30,30,250,42,10); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(56,38); c.quadraticCurveTo(70,58,56,64); c.quadraticCurveTo(42,58,56,38); c.fill();
    for(let i=0;i<3;i++) person(c,320+i*36,150,0.8,THEME.muted); }
  else if(id==='emergency'){ c.fillStyle='#b0bec5'; c.fillRect(30,110,200,16); c.fillRect(36,126,8,30); c.fillRect(216,126,8,30); c.fillStyle='#eceff1'; rr(c,30,96,60,16,6); c.fill();
    c.fillStyle='#263238'; rr(c,300,30,130,80,8); c.fill(); c.strokeStyle='#69f0ae'; c.lineWidth=2; c.beginPath(); for(let x=0;x<=120;x+=4){ const ph=(x/120*2+t)%1, y=ph>0.45&&ph<0.5?-26:ph>0.5&&ph<0.55?14:0; x?c.lineTo(305+x,70+y):c.moveTo(305,70+y); } c.stroke(); }
  else { ['A+','B−','AB+','O+'].forEach((g,i)=>{ const x=200+i*60, y=60; c.fillStyle='#c62828'; c.beginPath(); c.moveTo(x,y-18); c.quadraticCurveTo(x+16,y+4,x,y+12); c.quadraticCurveTo(x-16,y+4,x,y-18); c.fill(); label(c,g,x,y+30,THEME.ink,12); });
    for(let i=0;i<4;i++){ const f=(t*0.6+i/4)%1; c.fillStyle=THEME.good; c.beginPath(); c.arc(110+f*(200+i*60-120),70,4,0,7); c.fill(); } }
  // donor bag and tube
  const bx=id==='universal'?60:40, by=id==='camp'?96:30;
  c.fillStyle='rgba(198,40,40,0.85)'; rr(c,bx,by,56,74,10); c.fill(); label(c,p.d,bx+28,by+38,'#ffffff',16);
  const cx=240, cy=330, R=128;
  c.strokeStyle='#c62828'; c.lineWidth=4; c.beginPath(); c.moveTo(bx+28,by+74); c.quadraticCurveTo(bx+28,cy-R+20,cx-R*0.7,cy-R*0.7); c.stroke();
  // magnified blood: donor red cells + receiver antibodies
  const k=r.ok?0:(t>=999?1:clamp((t%6)/3,0,1));
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.fillStyle='rgba(255,224,178,0.55)'; c.fill(); c.clip();
  const clu=i=>[cx-18+(i%3)*18,cy-18+Math.floor(i/3)*18];
  for(let i=0;i<9;i++){ const fx=cx-R+((hs(i)*2*R+t*30)%(2*R)), fy=cy-R*0.7+hs(i+20)*R*1.4, [qx,qy]=clu(i), x=fx+(qx-fx)*k, y=fy+(qy-fy)*k;
    c.fillStyle='#d32f2f'; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.fillStyle='#b71c1c'; c.beginPath(); c.arc(x,y,6,0,7); c.fill();
    r.a.forEach((a,j)=>{ const an=j*2.1+i, ax=x+Math.cos(an)*16, ay=y+Math.sin(an)*16; c.fillStyle=COL[a]; c.beginPath();
      if(a==='A'){ c.moveTo(ax,ay-6); c.lineTo(ax+6,ay+5); c.lineTo(ax-6,ay+5); } else if(a==='B') c.rect(ax-5,ay-5,10,10); else { c.moveTo(ax,ay-6); c.lineTo(ax+6,ay); c.lineTo(ax,ay+6); c.lineTo(ax-6,ay); } c.fill(); }); }
  r.b.forEach((a,j)=>{ for(let i=0;i<4;i++){ const n=j*4+i, fx=cx-R*0.8+hs(n+40)*R*1.6+Math.sin(t+n)*8, fy=cy-R*0.8+hs(n+60)*R*1.6+Math.cos(t*1.2+n)*8;
      const hit=r.bad.includes(a), [qx,qy]=clu(n%9), x=hit?fx+(qx+12-fx)*k:fx, y=hit?fy+(qy+12-fy)*k:fy;
      c.strokeStyle=COL[a]; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+9); c.lineTo(x,y); c.lineTo(x-6,y-8); c.moveTo(x,y); c.lineTo(x+6,y-8); c.stroke(); } });
  c.restore(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  label(c,r.ok?tx('c.free'):tx('c.clump'),cx,cy+R+22,r.ok?THEME.good:THEME.force,16);
  // legend
  c.font='800 14px '+CF; c.textAlign='left'; c.textBaseline='middle';
  ['A','B','D'].forEach((a,i)=>{ const x=40+i*70, y=514; c.fillStyle=COL[a]; c.beginPath(); if(a==='A'){ c.moveTo(x,y-7); c.lineTo(x+7,y+6); c.lineTo(x-7,y+6); } else if(a==='B') c.rect(x-6,y-6,12,12); else { c.moveTo(x,y-7); c.lineTo(x+7,y); c.lineTo(x,y+7); c.lineTo(x-7,y); } c.fill(); c.fillStyle=THEME.ink; c.fillText(a==='D'?'D (Rh)':a,x+12,y); });
  c.textBaseline='alphabetic';
  readout(c,[`${p.d} → ${p.r}: ${r.ok?'✓':'✗ '+agT(r.bad)}`],600,470);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{d:p.d,r:p.r}),steps:[tx('s1a',{d:p.d,ag:agT(r.a)}),tx('s1b',{r:p.r,ab:abT(r.b)}),r.ok?tx('s1c.yes'):tx('s1c.no',{b:agT(r.bad)})],ans:tx(r.ok?'a1.yes':'a1.no')};
  const R2=pick(G), from=G.filter(g=>ok(g,R2));
  const q2={q:tx('q2',{r:R2}),steps:[tx('s2a',{r:R2,ab:abT(abs(R2))}),tx('s2b')],ans:tx('a2',{list:from.join(', ')})};
  const [p1,p2]=pick([['O','AB'],['A','B'],['O','O'],['AB','AB'],['A','O'],['B','AB'],['A','AB']]), kk=kidsABO(p1,p2);
  const gl=g=>g==='A'?'AA / AO':g==='B'?'BB / BO':g==='AB'?'AB':'OO', comb=[]; AL[p1].forEach(x=>AL[p2].forEach(y=>{ const s=[x,y].sort().join(''); if(!comb.includes(s)) comb.push(s); }));
  const q3={q:tx('q3',{p1,p2}),steps:[tx('s3a',{p1,g1:gl(p1),p2,g2:gl(p2)}),tx('s3b',{list:comb.join(', ')})],ans:tx('a3',{kids:kk.join(', ')})};
  const n=pick([200,300,400,500]), pc=pick([5,6,8,10]), k=n*pc/100;
  const q4={q:tx('q4',{n,p:pc}),steps:[`${n} × ${pc} ÷ 100 = ${k}`,tx('s4b')],ans:tx('a4',{k})};
  const n5=pick([40,80,100,120,200,400]);
  const q5={q:tx('q5',{n:n5}),steps:[tx('s5a'),`${n5} ÷ 4 = ${n5/4} · ${n5} ÷ 2 = ${n5/2}`],ans:tx('a5',{a:n5/4,b:n5/2})};
  const k6=pick([3,4,5,6,8]), h6=k6*(k6-1)/2;
  const q6={q:tx('q6',{k:k6}),steps:[tx('s6a',{k:k6,h:h6}),`${k6} + ${h6} = ${k6+h6}`],ans:tx('a6',{g:k6+h6})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const found=[], raw=x.raw, S='(\\+|−|-|–|\\s?(?:positive|negative|positivo|negativo|pos|neg|पॉजिटिव|पॉज़िटिव|नेगेटिव|పాజిటివ్|నెగటివ్|பாசிட்டிவ்|நெகட்டிவ்|ಪಾಸಿಟಿವ್|ನೆಗೆಟಿವ್))';
  const re=new RegExp('(^|[^\\p{L}\\d])(ab|a|b|o)\\s?'+S+'(?![\\p{L}\\d])','giu'); let m;
  while((m=re.exec(raw))){ const sg=/^(\+|\s?pos|\s?पॉ|\s?పా|\s?பா|\s?ಪಾ)/i.test(m[3])||/positiv|पॉज|పాజ|பாசி|ಪಾಸಿ/i.test(m[3]); found.push([m.index+m[1].length,m[2].toUpperCase()+(sg?'+':'−')]); }
  const re2=/(^|[^\p{L}\d])(AB|A|B|O)(?![\p{L}\d+−–-])/gu;
  while((m=re2.exec(raw))){ const at=m.index+m[1].length; if(found.some(f=>Math.abs(f[0]-at)<2)) continue;
    if(m[2].length===1&&m[2]!=='O'&&/^\s*$|[.!?]\s*$/.test(raw.slice(0,at))) continue;   // "A blood donation camp …": the article, not a group
    found.push([at,m[2]+'+']); }
  found.sort((a,b)=>a[0]-b[0]);
  if(found[0]) setP('d',found[0][1]); if(found[1]) setP('r',found[1][1]);
  if(!found.length&&x.has(q,x.KW.udon)) setP('d','O−'); if(found.length<2&&x.has(q,x.KW.urec)) setP('r','AB+'); },
tests:[
  ["en","B+ donor gives blood to an AB+ patient at a blood donation camp","camp",{"d":"B+","r":"AB+"}],
  ["en","hospital emergency: can A+ blood go to an A- patient? blood transfusion","emergency",{"d":"A+","r":"A−"}],
  ["en","parents with blood groups A+ and B+: which blood group can the child have?","family",{"d":"A+","r":"B+"}],
  ["en","universal donor O- blood for a B negative patient","universal",{"d":"O−","r":"B−"}],
  ["es","campaña de donación de sangre: donante B+ para un paciente AB+","camp",{"d":"B+","r":"AB+"}],
  ["hi","रक्तदान शिविर: B+ दाता, AB+ मरीज़, रक्त समूह","camp",{"d":"B+","r":"AB+"}],
  ["te","అత్యవసర విభాగంలో A+ రక్తాన్ని A- రోగికి ఎక్కించవచ్చా? రక్త వర్గం","emergency",{"d":"A+","r":"A−"}],
  ["ta","பெற்றோர் இரத்த வகை A+ மற்றும் B+: குழந்தைக்கு எந்த இரத்த வகை?","family",{"d":"A+","r":"B+"}],
  ["kn","ಸಾರ್ವತ್ರಿಕ ದಾನಿ O- ರಕ್ತ B- ರೋಗಿಗೆ, ರಕ್ತದ ಗುಂಪು","universal",{"d":"O−","r":"B−"}]
],
i18n:{
 en:{
   "sw.family":"A parent with blood group {d} and a parent with {r} ask: what could our children's groups be, and could one give blood to the other?","sw.camp":"At a blood donation camp, a donor with blood group <b>{d}</b> could give to a receiver with group <b>{r}</b>.","sw.emergency":"In a hospital emergency, a donor with blood group <b>{d}</b> could give to a receiver with group <b>{r}</b>.","sw.universal":"Anywhere in the world, a donor with blood group <b>{d}</b> could give to a receiver with group <b>{r}</b>.","sw.idea":"Red blood cells carry markers (<b>antigens</b>): A, B, both (AB) or none (O). \"+\" (Rh positive) means a D marker too. The liquid part of blood has <b>antibodies</b> that attack markers your own cells do not have.","sw.has":"Donor {d} has markers: {a}. Receiver {r} has antibodies: {b}.","sw.okHas":"Every donor marker is already on the receiver's own cells, so nothing is attacked: <b>safe</b> ✓ (the lab still double-checks).","sw.okNone":"The donor cells have no markers, so nothing is attacked: <b>safe</b> ✓ (the lab still double-checks).","sw.bad":"Marker {x} meets the receiver's antibodies: the cells <b>clump</b> together, so this is <b>not safe</b> ✗.","sw.kids":"Each parent passes on one gene (A, B or O), so their children could be: <b>{k}</b>.","sw.from":"Receiver {r} can safely take from: {list}.","sw.uni":"O− has no markers at all, so it can go to anyone: the universal donor.","sw.tryO":"Try it: change the donor to O− and watch the cells stay free.","sw.tryRecO":"Try it: change the receiver to O− and watch the cells clump.","sw.tryAB":"Try it: change the donor to AB+ and watch the cells clump.","sw.tryOther":"Try it: pick other groups for donor and receiver and watch for clumping.",
  "t5":"Multiple alleles and co-dominance: the ABO gene (I) has three alleles, Iᴬ, Iᴮ and i — 6 genotypes but only 4 blood groups. Iᴬ and Iᴮ are co-dominant: in IᴬIᴮ both sugars are made, so the person is AB. Both are dominant over i, so only ii gives group O.",
  "t6":"Other deviations from Mendel: incomplete dominance — in the snapdragon (dog flower) red RR × white rr gives pink Rr; the F2 is 1 red : 2 pink : 1 white, so phenotype ratio = genotype ratio. Pleiotropy — one gene, many effects: in phenylketonuria one faulty enzyme gene affects the brain, hair and skin.",
  "q5":"Two pink snapdragons (Rr, incomplete dominance) are crossed and give {n} F2 plants. How many are red, pink and white?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 red : 2 pink : 1 white",
  "a5":"{a} red, {b} pink, {a} white",
  "q6":"A gene has {k} different alleles (multiple alleles, like the ABO gene with 3). How many different genotypes can a diploid person have?",
  "s6a":"Homozygous (same allele twice): {k}. Heterozygous (two different alleles): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} genotypes",
  "name":"Blood Groups & Transfusion",
  "fsub":"red cells carry antigens (A, B, D = Rh); a donor's antigens must already be on the receiver's own cells, or the receiver's antibodies clump them",
  "idea":"Your ABO group tells which antigens (A, B, both or none) sit on your red cells; Rh+ means the D antigen is there too. Plasma carries antibodies against the antigens you lack. In a transfusion, donor cells with a 'foreign' antigen are attacked and clump together.",
  "p.d":"donor","p.r":"receiver",
  "ex.camp":"🩸 Blood donation camp","ex.emergency":"🚑 Hospital emergency","ex.family":"👪 Parents and child","ex.universal":"🌍 Universal donor",
  "v.ag":"donor antigens","v.ab":"receiver antibodies","v.ok":"safe to give?","v.from":"receiver can take","v.kids":"children could be",
  "none":"none","yes":"yes ✓","no":"no ✗ ({b} clash)","c.anti":"anti-{x}","rh.both":"Rh + or −","rh.neg":"Rh −",
  "t1":"Donor {d} has {ag} on its red cells; receiver {r} has {ab} in the plasma.",
  "t2.yes":"No antigen meets its own antibody, so the cells stay free: {d} → {r} is compatible (the lab still cross-matches).",
  "t2.no":"{b} on the donor cells meets the receiver's antibodies: the cells clump (agglutination), so {d} must not be given to {r}.",
  "t3.camp":"One donation (about 350–450 mL) can help up to three patients once it is separated into red cells, plasma and platelets. Camp staff check who is able to donate.",
  "t3.emergency":"Even in an emergency the hospital checks the group and cross-matches before a transfusion; if there is no time, O− red cells are used.",
  "t3.family":"Ask: how can two parents with group A have a child with group O?",
  "t3.universal":"O− cells have no A, B or D antigens, so they can go to anyone: O− is the universal donor. AB+ people can receive from all groups: the universal receiver.",
  "t4":"If {d} and {r} were parents, their children could be {kids}: each parent passes on one allele (A, B or O), and A and B are both dominant over O.",
  "c.donor":"donor ↓","c.recv":"receiver →","c.clump":"clumping!","c.free":"cells flow freely","c.kids":"children:","c.mother":"mother","c.father":"father","c.child":"child",
  "q1":"On the board: can a person with group {d} give blood to a person with group {r}?",
  "s1a":"Donor {d}: antigens {ag}","s1b":"Receiver {r}: antibodies {ab}",
  "s1c.yes":"No donor antigen meets a matching antibody","s1c.no":"{b} meets its antibody: clumping",
  "a1.yes":"Yes, compatible","a1.no":"No, not compatible",
  "q2":"A patient with group {r} needs red cells. Which groups can donate?",
  "s2a":"Receiver {r} has antibodies {ab}","s2b":"The donor must not carry those antigens","a2":"{list}",
  "q3":"One parent has group {p1} and the other has group {p2}. Which ABO groups can their children have?",
  "s3a":"Possible alleles: {p1} = {g1}; {p2} = {g2}","s3b":"One allele from each parent: {list}","a3":"{kids}",
  "q4":"At a donation camp {n} people give blood and {p} % of them are O−. How many units can be given to a patient of any group?",
  "s4b":"O− cells carry no A, B or D antigens, so every receiver accepts them","a4":"{k} units"
 },
 es:{
   "sw.family":"Un padre con grupo sanguíneo {d} y otro con {r} se preguntan: ¿qué grupos podrían tener nuestros hijos, y podría uno dar sangre al otro?","sw.camp":"En una campaña de donación de sangre, un donante con grupo <b>{d}</b> podría dar sangre a un receptor con grupo <b>{r}</b>.","sw.emergency":"En una urgencia de hospital, un donante con grupo <b>{d}</b> podría dar sangre a un receptor con grupo <b>{r}</b>.","sw.universal":"En cualquier lugar del mundo, un donante con grupo <b>{d}</b> podría dar sangre a un receptor con grupo <b>{r}</b>.","sw.idea":"Los glóbulos rojos llevan marcas (<b>antígenos</b>): A, B, las dos (AB) o ninguna (O). \"+\" (Rh positivo) significa que también hay una marca D. La parte líquida de la sangre tiene <b>anticuerpos</b> que atacan las marcas que tus propias células no tienen.","sw.has":"El donante {d} tiene marcas: {a}. El receptor {r} tiene anticuerpos: {b}.","sw.okHas":"Cada marca del donante ya está en las células del propio receptor, así que nada es atacado: <b>seguro</b> ✓ (el laboratorio igual lo vuelve a comprobar).","sw.okNone":"Las células del donante no tienen marcas, así que nada es atacado: <b>seguro</b> ✓ (el laboratorio igual lo vuelve a comprobar).","sw.bad":"La marca {x} se encuentra con los anticuerpos del receptor: las células se <b>aglutinan</b>, así que esto <b>no es seguro</b> ✗.","sw.kids":"Cada padre pasa un gen (A, B u O), así que sus hijos podrían ser: <b>{k}</b>.","sw.from":"El receptor {r} puede recibir sin peligro de: {list}.","sw.uni":"O− no tiene ninguna marca, así que puede ir a cualquiera: el donante universal.","sw.tryO":"Pruébalo: cambia el donante a O− y mira cómo las células quedan sueltas.","sw.tryRecO":"Pruébalo: cambia el receptor a O− y mira cómo se aglutinan las células.","sw.tryAB":"Pruébalo: cambia el donante a AB+ y mira cómo se aglutinan las células.","sw.tryOther":"Pruébalo: elige otros grupos para el donante y el receptor y fíjate si se aglutinan.",
  "t5":"Alelos múltiples y codominancia: el gen ABO (I) tiene tres alelos, Iᴬ, Iᴮ e i: 6 genotipos pero solo 4 grupos sanguíneos. Iᴬ e Iᴮ son codominantes: en IᴬIᴮ se fabrican los dos azúcares, así que la persona es AB. Ambos dominan sobre i, así que solo ii da el grupo O.",
  "t6":"Otras desviaciones de Mendel: dominancia incompleta — en la boca de dragón, rojo RR × blanco rr da rosa Rr; la F2 es 1 roja : 2 rosas : 1 blanca, así que la proporción de fenotipos = la de genotipos. Pleiotropía — un gen, muchos efectos: en la fenilcetonuria un solo gen de una enzima defectuosa afecta al cerebro, el pelo y la piel.",
  "q5":"Se cruzan dos bocas de dragón rosas (Rr, dominancia incompleta) y dan {n} plantas F2. ¿Cuántas son rojas, rosas y blancas?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 roja : 2 rosas : 1 blanca",
  "a5":"{a} rojas, {b} rosas, {a} blancas",
  "q6":"Un gen tiene {k} alelos distintos (alelos múltiples, como el gen ABO con 3). ¿Cuántos genotipos distintos puede tener una persona diploide?",
  "s6a":"Homocigotos (el mismo alelo dos veces): {k}. Heterocigotos (dos alelos distintos): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} genotipos",
  "name":"Grupos sanguíneos y transfusión",
  "fsub":"los glóbulos rojos llevan antígenos (A, B, D = Rh); los antígenos del donante deben estar ya en las células del receptor, o sus anticuerpos los aglutinan",
  "idea":"Tu grupo ABO indica qué antígenos (A, B, ambos o ninguno) hay en tus glóbulos rojos; Rh+ significa que también está el antígeno D. El plasma lleva anticuerpos contra los antígenos que no tienes. En una transfusión, las células del donante con un antígeno 'extraño' son atacadas y se aglutinan.",
  "p.d":"donante","p.r":"receptor",
  "ex.camp":"🩸 Campaña de donación de sangre","ex.emergency":"🚑 Urgencias del hospital","ex.family":"👪 Padres e hijo","ex.universal":"🌍 Donante universal",
  "v.ag":"antígenos del donante","v.ab":"anticuerpos del receptor","v.ok":"¿se puede dar?","v.from":"el receptor puede recibir de","v.kids":"los hijos podrían ser",
  "none":"ninguno","yes":"sí ✓","no":"no ✗ (choca {b})","c.anti":"anti-{x}","rh.both":"Rh + o −","rh.neg":"Rh −",
  "t1":"El donante {d} lleva {ag} en sus glóbulos rojos; el receptor {r} tiene {ab} en el plasma.",
  "t2.yes":"Ningún antígeno encuentra su anticuerpo, así que las células quedan sueltas: {d} → {r} es compatible (el laboratorio igualmente hace la prueba cruzada).",
  "t2.no":"{b} de las células del donante encuentra los anticuerpos del receptor: las células se aglutinan, así que no se debe dar {d} a {r}.",
  "t3.camp":"Una donación (unos 350–450 mL) puede ayudar hasta a tres pacientes al separarla en glóbulos rojos, plasma y plaquetas. El personal de la campaña comprueba quién puede donar.",
  "t3.emergency":"Incluso en urgencias el hospital comprueba el grupo y hace la prueba cruzada antes de transfundir; si no hay tiempo, se usan glóbulos rojos O−.",
  "t3.family":"Pregunta: ¿cómo pueden dos padres del grupo A tener un hijo del grupo O?",
  "t3.universal":"Las células O− no tienen antígenos A, B ni D, así que sirven para cualquiera: O− es el donante universal. Las personas AB+ pueden recibir de todos los grupos: el receptor universal.",
  "t4":"Si {d} y {r} fueran padres, sus hijos podrían ser {kids}: cada progenitor pasa un alelo (A, B u O), y A y B dominan sobre O.",
  "c.donor":"donante ↓","c.recv":"receptor →","c.clump":"¡se aglutinan!","c.free":"células sueltas","c.kids":"hijos:","c.mother":"madre","c.father":"padre","c.child":"hijo",
  "q1":"En la pizarra: ¿puede una persona del grupo {d} dar sangre a una persona del grupo {r}?",
  "s1a":"Donante {d}: antígenos {ag}","s1b":"Receptor {r}: anticuerpos {ab}",
  "s1c.yes":"Ningún antígeno del donante encuentra su anticuerpo","s1c.no":"{b} encuentra su anticuerpo: aglutinación",
  "a1.yes":"Sí, son compatibles","a1.no":"No, no son compatibles",
  "q2":"Un paciente del grupo {r} necesita glóbulos rojos. ¿Qué grupos pueden donar?",
  "s2a":"El receptor {r} tiene anticuerpos {ab}","s2b":"El donante no debe llevar esos antígenos","a2":"{list}",
  "q3":"Un progenitor es del grupo {p1} y el otro del grupo {p2}. ¿Qué grupos ABO pueden tener sus hijos?",
  "s3a":"Alelos posibles: {p1} = {g1}; {p2} = {g2}","s3b":"Un alelo de cada progenitor: {list}","a3":"{kids}",
  "q4":"En una campaña donan sangre {n} personas y el {p} % son O−. ¿Cuántas unidades se pueden dar a un paciente de cualquier grupo?",
  "s4b":"Las células O− no tienen antígenos A, B ni D, así que cualquier receptor las acepta","a4":"{k} unidades"
 },
 hi:{
   "sw.family":"रक्त समूह {d} वाले एक माता-पिता और {r} वाले दूसरे पूछते हैं: हमारे बच्चों के समूह क्या हो सकते हैं, और क्या एक दूसरे को रक्त दे सकता है?","sw.camp":"रक्तदान शिविर में रक्त समूह <b>{d}</b> वाला दाता समूह <b>{r}</b> वाले ग्राही को रक्त दे सकता है।","sw.emergency":"अस्पताल की आपात स्थिति में रक्त समूह <b>{d}</b> वाला दाता समूह <b>{r}</b> वाले ग्राही को रक्त दे सकता है।","sw.universal":"दुनिया में कहीं भी, रक्त समूह <b>{d}</b> वाला दाता समूह <b>{r}</b> वाले ग्राही को रक्त दे सकता है।","sw.idea":"लाल रक्त कणिकाओं पर चिह्न (<b>प्रतिजन</b>) होते हैं: A, B, दोनों (AB) या कोई नहीं (O)। \"+\" (Rh धनात्मक) का अर्थ है D चिह्न भी है। रक्त के तरल भाग में <b>प्रतिरक्षी</b> होती हैं, जो उन चिह्नों पर हमला करती हैं जो तुम्हारी अपनी कोशिकाओं पर नहीं हैं।","sw.has":"दाता {d} के चिह्न: {a}। ग्राही {r} की प्रतिरक्षी: {b}।","sw.okHas":"दाता का हर चिह्न ग्राही की अपनी कोशिकाओं पर पहले से है, इसलिए किसी पर हमला नहीं होता: <b>सुरक्षित</b> ✓ (प्रयोगशाला फिर भी दोबारा जाँचती है)।","sw.okNone":"दाता की कोशिकाओं पर कोई चिह्न नहीं है, इसलिए किसी पर हमला नहीं होता: <b>सुरक्षित</b> ✓ (प्रयोगशाला फिर भी दोबारा जाँचती है)।","sw.bad":"चिह्न {x} ग्राही की प्रतिरक्षी से मिलता है: कोशिकाएँ <b>गुच्छों में जम</b> जाती हैं, इसलिए यह <b>सुरक्षित नहीं</b> है ✗।","sw.kids":"हर माता-पिता एक जीन (A, B या O) आगे देते हैं, इसलिए उनके बच्चे हो सकते हैं: <b>{k}</b>।","sw.from":"ग्राही {r} सुरक्षित रूप से इनसे ले सकता है: {list}।","sw.uni":"O− पर कोई चिह्न नहीं है, इसलिए यह किसी को भी दिया जा सकता है: सर्वदाता।","sw.tryO":"करके देखो: दाता को O− कर दो और देखो कि कोशिकाएँ अलग-अलग रहती हैं।","sw.tryRecO":"करके देखो: ग्राही को O− कर दो और देखो कि कोशिकाएँ गुच्छों में जमती हैं।","sw.tryAB":"करके देखो: दाता को AB+ कर दो और देखो कि कोशिकाएँ गुच्छों में जमती हैं।","sw.tryOther":"करके देखो: दाता और ग्राही के लिए दूसरे समूह चुनो और देखो कि कोशिकाएँ जमती हैं या नहीं।",
  "t5":"बहुविकल्पी (बहु-युग्मविकल्पी) और सहप्रभाविता: एबीओ जीन (I) के तीन युग्मविकल्पी हैं, Iᴬ, Iᴮ और i — 6 जीनप्ररूप पर केवल 4 रक्त समूह। Iᴬ और Iᴮ सहप्रभावी हैं: IᴬIᴮ में दोनों शर्कराएँ बनती हैं, इसलिए व्यक्ति AB होता है। दोनों i पर प्रभावी हैं, इसलिए केवल ii से समूह O बनता है।",
  "t6":"मेंडल से अन्य विचलन: अपूर्ण प्रभाविता — श्वानपुष्प (स्नैपड्रैगन) में लाल RR × सफ़ेद rr से गुलाबी Rr; F2 में 1 लाल : 2 गुलाबी : 1 सफ़ेद, यानी लक्षणप्ररूप अनुपात = जीनप्ररूप अनुपात। बहुप्रभाविता — एक जीन, अनेक प्रभाव: फ़ीनाइलकीटोनूरिया में एक दोषपूर्ण एंज़ाइम जीन मस्तिष्क, बालों और त्वचा पर असर डालता है।",
  "q5":"दो गुलाबी श्वानपुष्पों (Rr, अपूर्ण प्रभाविता) का संकरण कराने पर {n} F2 पौधे मिलते हैं। कितने लाल, गुलाबी और सफ़ेद होंगे?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 लाल : 2 गुलाबी : 1 सफ़ेद",
  "a5":"{a} लाल, {b} गुलाबी, {a} सफ़ेद",
  "q6":"एक जीन के {k} अलग युग्मविकल्पी हैं (बहु-युग्मविकल्पी, जैसे एबीओ जीन के 3)। एक द्विगुणित व्यक्ति के कितने अलग जीनप्ररूप हो सकते हैं?",
  "s6a":"समयुग्मजी (एक ही युग्मविकल्पी दो बार): {k}। विषमयुग्मजी (दो अलग युग्मविकल्पी): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} जीनप्ररूप",
  "name":"रक्त समूह और रक्ताधान",
  "fsub":"लाल रक्त कणिकाओं पर प्रतिजन (A, B, D = Rh) होते हैं; दाता के प्रतिजन ग्राही की अपनी कोशिकाओं पर पहले से होने चाहिए, नहीं तो ग्राही की प्रतिरक्षी उन्हें गुच्छों में जमा देती हैं",
  "idea":"आपका A, B, O रक्त समूह बताता है कि आपकी लाल रक्त कणिकाओं पर कौन-से प्रतिजन (A, B, दोनों या कोई नहीं) हैं; Rh+ का अर्थ है कि D प्रतिजन भी है। प्लाज़्मा में उन प्रतिजनों के विरुद्ध प्रतिरक्षी होती हैं जो आपके पास नहीं हैं। रक्ताधान में 'बाहरी' प्रतिजन वाली दाता कोशिकाओं पर हमला होता है और वे गुच्छों में जम जाती हैं।",
  "p.d":"दाता","p.r":"ग्राही",
  "ex.camp":"🩸 रक्तदान शिविर","ex.emergency":"🚑 अस्पताल में आपातकाल","ex.family":"👪 माता-पिता और बच्चा","ex.universal":"🌍 सर्वदाता",
  "v.ag":"दाता के प्रतिजन","v.ab":"ग्राही की प्रतिरक्षी","v.ok":"क्या देना सुरक्षित है?","v.from":"ग्राही ले सकता है","v.kids":"बच्चे हो सकते हैं",
  "none":"कोई नहीं","yes":"हाँ ✓","no":"नहीं ✗ ({b} का टकराव)","c.anti":"प्रति-{x}","rh.both":"Rh + या −","rh.neg":"Rh −",
  "t1":"दाता {d} की लाल रक्त कणिकाओं पर {ag} हैं; ग्राही {r} के प्लाज़्मा में {ab} हैं।",
  "t2.yes":"कोई प्रतिजन अपनी प्रतिरक्षी से नहीं मिलता, इसलिए कोशिकाएँ अलग-अलग रहती हैं: {d} → {r} संगत है (प्रयोगशाला फिर भी क्रॉस-मैच करती है)।",
  "t2.no":"दाता कोशिकाओं पर {b} ग्राही की प्रतिरक्षी से मिलता है: कोशिकाएँ गुच्छों में जम जाती हैं (समूहन), इसलिए {d} का रक्त {r} को नहीं देना चाहिए।",
  "t3.camp":"एक बार का रक्तदान (लगभग 350–450 mL) लाल कणिकाओं, प्लाज़्मा और प्लेटलेट्स में अलग करके तीन मरीज़ों तक की मदद कर सकता है। शिविर के कर्मचारी जाँचते हैं कि कौन रक्तदान कर सकता है।",
  "t3.emergency":"आपातकाल में भी अस्पताल रक्ताधान से पहले समूह जाँचता है और क्रॉस-मैच करता है; समय न हो तो O− लाल कणिकाएँ दी जाती हैं।",
  "t3.family":"पूछिए: A समूह वाले दो माता-पिता का बच्चा O समूह का कैसे हो सकता है?",
  "t3.universal":"O− कोशिकाओं पर A, B या D प्रतिजन नहीं होते, इसलिए वे किसी को भी दी जा सकती हैं: O− सर्वदाता है। AB+ वाले सभी समूहों से ले सकते हैं: सर्वग्राही।",
  "t4":"यदि {d} और {r} माता-पिता हों, तो बच्चे {kids} हो सकते हैं: हर माता-पिता एक युग्मविकल्पी (A, B या O) देता है, और A तथा B दोनों O पर प्रभावी हैं।",
  "c.donor":"दाता ↓","c.recv":"ग्राही →","c.clump":"गुच्छे बने!","c.free":"कोशिकाएँ अलग-अलग","c.kids":"बच्चे:","c.mother":"माँ","c.father":"पिता","c.child":"बच्चा",
  "q1":"बोर्ड पर: क्या {d} समूह वाला व्यक्ति {r} समूह वाले व्यक्ति को रक्त दे सकता है?",
  "s1a":"दाता {d}: प्रतिजन {ag}","s1b":"ग्राही {r}: प्रतिरक्षी {ab}",
  "s1c.yes":"कोई दाता प्रतिजन अपनी प्रतिरक्षी से नहीं मिलता","s1c.no":"{b} अपनी प्रतिरक्षी से मिलता है: गुच्छे बनते हैं",
  "a1.yes":"हाँ, संगत","a1.no":"नहीं, असंगत",
  "q2":"{r} समूह वाले मरीज़ को लाल रक्त कणिकाएँ चाहिए। कौन-से समूह दान कर सकते हैं?",
  "s2a":"ग्राही {r} में प्रतिरक्षी {ab} हैं","s2b":"दाता पर वे प्रतिजन नहीं होने चाहिए","a2":"{list}",
  "q3":"एक माता-पिता का समूह {p1} है और दूसरे का {p2}। उनके बच्चों के कौन-से समूह (A, B, AB, O) हो सकते हैं?",
  "s3a":"संभव युग्मविकल्पी: {p1} = {g1}; {p2} = {g2}","s3b":"हर माता-पिता से एक युग्मविकल्पी: {list}","a3":"{kids}",
  "q4":"एक रक्तदान शिविर में {n} लोग रक्त देते हैं और उनमें से {p} % O− हैं। किसी भी समूह के मरीज़ को कितनी इकाइयाँ दी जा सकती हैं?",
  "s4b":"O− कोशिकाओं पर A, B या D प्रतिजन नहीं होते, इसलिए हर ग्राही उन्हें स्वीकार करता है","a4":"{k} इकाइयाँ"
 },
 te:{
   "sw.family":"రక్త వర్గం {d} ఉన్న ఒక తల్లి/తండ్రి, {r} ఉన్న మరొకరు అడుగుతారు: మా పిల్లల వర్గాలు ఏమి కావచ్చు, ఒకరు మరొకరికి రక్తం ఇవ్వగలరా?","sw.camp":"రక్తదాన శిబిరంలో రక్త వర్గం <b>{d}</b> ఉన్న దాత వర్గం <b>{r}</b> ఉన్న గ్రహీతకు రక్తం ఇవ్వవచ్చు.","sw.emergency":"ఆసుపత్రి అత్యవసర పరిస్థితిలో రక్త వర్గం <b>{d}</b> ఉన్న దాత వర్గం <b>{r}</b> ఉన్న గ్రహీతకు రక్తం ఇవ్వవచ్చు.","sw.universal":"ప్రపంచంలో ఎక్కడైనా రక్త వర్గం <b>{d}</b> ఉన్న దాత వర్గం <b>{r}</b> ఉన్న గ్రహీతకు రక్తం ఇవ్వవచ్చు.","sw.idea":"ఎర్ర రక్త కణాలపై గుర్తులు (<b>ప్రతిజనకాలు</b>) ఉంటాయి: A, B, రెండూ (AB) లేదా ఏదీ లేదు (O). \"+\" (Rh పాజిటివ్) అంటే D గుర్తు కూడా ఉంది. రక్తంలోని ద్రవ భాగంలో <b>ప్రతిరక్షకాలు</b> ఉంటాయి; నీ సొంత కణాలపై లేని గుర్తులపై అవి దాడి చేస్తాయి.","sw.has":"దాత {d} గుర్తులు: {a}. గ్రహీత {r} ప్రతిరక్షకాలు: {b}.","sw.okHas":"దాత ప్రతి గుర్తూ గ్రహీత సొంత కణాలపై ముందే ఉంది, కాబట్టి దేనిపైనా దాడి జరగదు: <b>సురక్షితం</b> ✓ (ప్రయోగశాల అయినా మళ్లీ సరిచూస్తుంది).","sw.okNone":"దాత కణాలపై గుర్తులేవీ లేవు, కాబట్టి దేనిపైనా దాడి జరగదు: <b>సురక్షితం</b> ✓ (ప్రయోగశాల అయినా మళ్లీ సరిచూస్తుంది).","sw.bad":"గుర్తు {x} గ్రహీత ప్రతిరక్షకాలను ఎదుర్కొంటుంది: కణాలు <b>గుంపులుగా అతుక్కుంటాయి</b>, కాబట్టి ఇది <b>సురక్షితం కాదు</b> ✗.","sw.kids":"ప్రతి తల్లి/తండ్రి ఒక జన్యువును (A, B లేదా O) అందిస్తారు, కాబట్టి వారి పిల్లలు ఇలా ఉండవచ్చు: <b>{k}</b>.","sw.from":"గ్రహీత {r} సురక్షితంగా వీరి నుంచి తీసుకోవచ్చు: {list}.","sw.uni":"O− పై ఏ గుర్తూ లేదు, కాబట్టి ఇది ఎవరికైనా ఇవ్వవచ్చు: విశ్వదాత.","sw.tryO":"ప్రయత్నించు: దాతను O− గా మార్చి, కణాలు విడివిడిగా ఉండటం చూడు.","sw.tryRecO":"ప్రయత్నించు: గ్రహీతను O− గా మార్చి, కణాలు గుంపులుగా అతుక్కోవడం చూడు.","sw.tryAB":"ప్రయత్నించు: దాతను AB+ గా మార్చి, కణాలు గుంపులుగా అతుక్కోవడం చూడు.","sw.tryOther":"ప్రయత్నించు: దాతకు, గ్రహీతకు వేరే వర్గాలు ఎంచుకుని కణాలు అతుక్కుంటాయేమో చూడు.",
  "t5":"బహుళ యుగ్మ వికల్పాలు, సహబహిర్గతత: ఏబీఓ జన్యువు (I)కి మూడు యుగ్మ వికల్పాలు, Iᴬ, Iᴮ, i — 6 జన్యురూపాలు కానీ 4 రక్త వర్గాలే. Iᴬ, Iᴮ సహబహిర్గతాలు: IᴬIᴮ లో రెండు చక్కెరలూ తయారవుతాయి, కాబట్టి వ్యక్తి AB. రెండూ i పై బహిర్గతాలు, కాబట్టి ii మాత్రమే O వర్గం ఇస్తుంది.",
  "t6":"మెండల్ నుండి ఇతర విచలనాలు: అసంపూర్ణ బహిర్గతత — కుక్కపూవు (స్నాప్‌డ్రాగన్)లో ఎరుపు RR × తెలుపు rr = గులాబీ Rr; F2 లో 1 ఎరుపు : 2 గులాబీ : 1 తెలుపు, అంటే దృశ్యరూప నిష్పత్తి = జన్యురూప నిష్పత్తి. బహుళ ప్రభావం — ఒక జన్యువు, అనేక ప్రభావాలు: ఫినైల్‌కీటోనూరియాలో ఒక లోపభూయిష్ట ఎంజైమ్ జన్యువు మెదడు, వెంట్రుకలు, చర్మంపై ప్రభావం చూపుతుంది.",
  "q5":"రెండు గులాబీ కుక్కపూవు మొక్కలను (Rr, అసంపూర్ణ బహిర్గతత) సంకరణం చేస్తే {n} F2 మొక్కలు వచ్చాయి. ఎన్ని ఎరుపు, గులాబీ, తెలుపు?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 ఎరుపు : 2 గులాబీ : 1 తెలుపు",
  "a5":"{a} ఎరుపు, {b} గులాబీ, {a} తెలుపు",
  "q6":"ఒక జన్యువుకు {k} వేర్వేరు యుగ్మ వికల్పాలు ఉన్నాయి (బహుళ యుగ్మ వికల్పాలు, ఏబీఓ జన్యువుకు 3 లాగా). ద్వయస్థితిక వ్యక్తికి ఎన్ని వేర్వేరు జన్యురూపాలు ఉండవచ్చు?",
  "s6a":"సమయుగ్మజాలు (ఒకే వికల్పం రెండుసార్లు): {k}. విషమయుగ్మజాలు (రెండు వేర్వేరు వికల్పాలు): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} జన్యురూపాలు",
  "name":"రక్త వర్గాలు, రక్తమార్పిడి",
  "fsub":"ఎర్ర రక్త కణాలపై ప్రతిజనకాలు (A, B, D = Rh) ఉంటాయి; దాత ప్రతిజనకాలు గ్రహీత సొంత కణాలపై ముందే ఉండాలి, లేకపోతే గ్రహీత ప్రతిరక్షకాలు వాటిని గుంపులుగా అతుకుతాయి",
  "idea":"మీ A, B, O రక్త వర్గం మీ ఎర్ర రక్త కణాలపై ఏ ప్రతిజనకాలు (A, B, రెండూ లేదా ఏదీ కాదు) ఉన్నాయో చెబుతుంది; Rh+ అంటే D ప్రతిజనకం కూడా ఉంది. మీకు లేని ప్రతిజనకాలకు వ్యతిరేకంగా ప్లాస్మాలో ప్రతిరక్షకాలు ఉంటాయి. రక్తమార్పిడిలో 'పరాయి' ప్రతిజనకం ఉన్న దాత కణాలపై దాడి జరిగి అవి గుంపులుగా అతుక్కుంటాయి.",
  "p.d":"దాత","p.r":"గ్రహీత",
  "ex.camp":"🩸 రక్తదాన శిబిరం","ex.emergency":"🚑 ఆసుపత్రి అత్యవసర విభాగం","ex.family":"👪 తల్లిదండ్రులు, బిడ్డ","ex.universal":"🌍 విశ్వదాత",
  "v.ag":"దాత ప్రతిజనకాలు","v.ab":"గ్రహీత ప్రతిరక్షకాలు","v.ok":"ఇవ్వడం సురక్షితమా?","v.from":"గ్రహీత తీసుకోగలిగేవి","v.kids":"పిల్లలు కావచ్చు",
  "none":"ఏదీ లేదు","yes":"అవును ✓","no":"కాదు ✗ ({b} ఘర్షణ)","c.anti":"ప్రతి-{x}","rh.both":"Rh + లేదా −","rh.neg":"Rh −",
  "t1":"దాత {d} ఎర్ర రక్త కణాలపై {ag} ఉన్నాయి; గ్రహీత {r} ప్లాస్మాలో {ab} ఉన్నాయి.",
  "t2.yes":"ఏ ప్రతిజనకమూ దాని ప్రతిరక్షకాన్ని కలవదు, కాబట్టి కణాలు విడివిడిగా ఉంటాయి: {d} → {r} సరిపోతుంది (అయినా ప్రయోగశాల క్రాస్-మ్యాచ్ చేస్తుంది).",
  "t2.no":"దాత కణాలపై {b} గ్రహీత ప్రతిరక్షకాలను కలుస్తుంది: కణాలు గుంపులుగా అతుక్కుంటాయి (సమూహనం), కాబట్టి {d} రక్తాన్ని {r} కి ఇవ్వకూడదు.",
  "t3.camp":"ఒక్కసారి చేసే రక్తదానం (సుమారు 350–450 mL) ఎర్ర కణాలు, ప్లాస్మా, ప్లేట్‌లెట్లుగా విడదీస్తే ముగ్గురు రోగుల వరకు సాయపడుతుంది. ఎవరు రక్తదానం చేయవచ్చో శిబిరం సిబ్బంది పరీక్షిస్తారు.",
  "t3.emergency":"అత్యవసరంలోనూ ఆసుపత్రి రక్తమార్పిడికి ముందు వర్గాన్ని పరీక్షించి క్రాస్-మ్యాచ్ చేస్తుంది; సమయం లేకపోతే O− ఎర్ర కణాలు ఇస్తారు.",
  "t3.family":"అడగండి: A వర్గం ఉన్న ఇద్దరు తల్లిదండ్రులకు O వర్గం బిడ్డ ఎలా పుట్టవచ్చు?",
  "t3.universal":"O− కణాలపై A, B, D ప్రతిజనకాలు ఉండవు, కాబట్టి వాటిని ఎవరికైనా ఇవ్వవచ్చు: O− విశ్వదాత. AB+ వారు అన్ని వర్గాల నుండి తీసుకోగలరు: విశ్వగ్రహీత.",
  "t4":"{d}, {r} తల్లిదండ్రులైతే పిల్లలు {kids} కావచ్చు: ప్రతి తల్లి/తండ్రి ఒక యుగ్మ వికల్పం (A, B లేదా O) ఇస్తారు; A, B రెండూ O పై బహిర్గతం.",
  "c.donor":"దాత ↓","c.recv":"గ్రహీత →","c.clump":"గుంపులు!","c.free":"కణాలు విడివిడిగా","c.kids":"పిల్లలు:","c.mother":"తల్లి","c.father":"తండ్రి","c.child":"బిడ్డ",
  "q1":"బోర్డుపై: {d} వర్గం ఉన్న వ్యక్తి {r} వర్గం ఉన్న వ్యక్తికి రక్తం ఇవ్వగలరా?",
  "s1a":"దాత {d}: ప్రతిజనకాలు {ag}","s1b":"గ్రహీత {r}: ప్రతిరక్షకాలు {ab}",
  "s1c.yes":"ఏ దాత ప్రతిజనకమూ సరిపోయే ప్రతిరక్షకాన్ని కలవదు","s1c.no":"{b} తన ప్రతిరక్షకాన్ని కలుస్తుంది: గుంపులు ఏర్పడతాయి",
  "a1.yes":"అవును, సరిపోతుంది","a1.no":"లేదు, సరిపోదు",
  "q2":"{r} వర్గం ఉన్న రోగికి ఎర్ర రక్త కణాలు కావాలి. ఏ వర్గాలవారు దానం చేయగలరు?",
  "s2a":"గ్రహీత {r} లో ప్రతిరక్షకాలు {ab} ఉన్నాయి","s2b":"దాతపై ఆ ప్రతిజనకాలు ఉండకూడదు","a2":"{list}",
  "q3":"ఒక తల్లి/తండ్రి వర్గం {p1}, మరొకరిది {p2}. వారి పిల్లలకు ఏ వర్గాలు (A, B, AB, O) రావచ్చు?",
  "s3a":"సాధ్యమైన యుగ్మ వికల్పాలు: {p1} = {g1}; {p2} = {g2}","s3b":"ప్రతి తల్లి/తండ్రి నుండి ఒకటి: {list}","a3":"{kids}",
  "q4":"ఒక రక్తదాన శిబిరంలో {n} మంది రక్తం ఇచ్చారు, వారిలో {p} % O−. ఏ వర్గం రోగికైనా ఇవ్వగలిగే యూనిట్లు ఎన్ని?",
  "s4b":"O− కణాలపై A, B, D ప్రతిజనకాలు ఉండవు, కాబట్టి ప్రతి గ్రహీత వాటిని స్వీకరిస్తారు","a4":"{k} యూనిట్లు"
 },
 ta:{
   "sw.family":"இரத்த வகை {d} உள்ள ஒரு பெற்றோரும் {r} உள்ள மற்றொருவரும் கேட்கிறார்கள்: எங்கள் குழந்தைகளின் வகைகள் என்னவாக இருக்கலாம், ஒருவர் மற்றவருக்கு இரத்தம் தர முடியுமா?","sw.camp":"இரத்த தான முகாமில், இரத்த வகை <b>{d}</b> உள்ள கொடையாளர் வகை <b>{r}</b> உள்ள பெறுநருக்குத் தரலாம்.","sw.emergency":"மருத்துவமனை அவசர நிலையில், இரத்த வகை <b>{d}</b> உள்ள கொடையாளர் வகை <b>{r}</b> உள்ள பெறுநருக்குத் தரலாம்.","sw.universal":"உலகில் எங்கும், இரத்த வகை <b>{d}</b> உள்ள கொடையாளர் வகை <b>{r}</b> உள்ள பெறுநருக்குத் தரலாம்.","sw.idea":"சிவப்பணுக்களில் அடையாளங்கள் (<b>தூண்டிகள்</b>) உள்ளன: A, B, இரண்டும் (AB) அல்லது எதுவும் இல்லை (O). \"+\" (Rh நேர்மறை) என்றால் D அடையாளமும் உள்ளது. இரத்தத்தின் திரவப் பகுதியில் <b>எதிர்ப்பொருள்கள்</b> உள்ளன; உன் சொந்த செல்களில் இல்லாத அடையாளங்களை அவை தாக்குகின்றன.","sw.has":"கொடையாளர் {d} இன் அடையாளங்கள்: {a}. பெறுநர் {r} இன் எதிர்ப்பொருள்கள்: {b}.","sw.okHas":"கொடையாளரின் ஒவ்வொரு அடையாளமும் பெறுநரின் சொந்த செல்களில் ஏற்கெனவே உள்ளது, எனவே எதுவும் தாக்கப்படாது: <b>பாதுகாப்பானது</b> ✓ (ஆய்வகம் இருந்தாலும் மீண்டும் சரிபார்க்கும்).","sw.okNone":"கொடையாளரின் செல்களில் அடையாளம் எதுவும் இல்லை, எனவே எதுவும் தாக்கப்படாது: <b>பாதுகாப்பானது</b> ✓ (ஆய்வகம் இருந்தாலும் மீண்டும் சரிபார்க்கும்).","sw.bad":"அடையாளம் {x} பெறுநரின் எதிர்ப்பொருள்களைச் சந்திக்கிறது: செல்கள் <b>திரள்கின்றன</b>, எனவே இது <b>பாதுகாப்பற்றது</b> ✗.","sw.kids":"ஒவ்வொரு பெற்றோரும் ஒரு மரபணுவை (A, B அல்லது O) கடத்துகிறார்கள், எனவே அவர்களின் குழந்தைகள் இப்படி இருக்கலாம்: <b>{k}</b>.","sw.from":"பெறுநர் {r} பாதுகாப்பாக இவர்களிடமிருந்து பெறலாம்: {list}.","sw.uni":"O− இல் எந்த அடையாளமும் இல்லை, எனவே இதை யாருக்கும் தரலாம்: பொதுக் கொடையாளர்.","sw.tryO":"செய்து பார்: கொடையாளரை O− ஆக மாற்றி, செல்கள் தனித்தனியாக இருப்பதைப் பார்.","sw.tryRecO":"செய்து பார்: பெறுநரை O− ஆக மாற்றி, செல்கள் திரள்வதைப் பார்.","sw.tryAB":"செய்து பார்: கொடையாளரை AB+ ஆக மாற்றி, செல்கள் திரள்வதைப் பார்.","sw.tryOther":"செய்து பார்: கொடையாளருக்கும் பெறுநருக்கும் வேறு வகைகளைத் தேர்ந்தெடுத்து, செல்கள் திரள்கின்றனவா என்று பார்.",
  "t5":"பல்கூட்டு அல்லீல்களும் இணை ஓங்குதன்மையும்: ஏபிஓ மரபணுவுக்கு (I) மூன்று அல்லீல்கள், Iᴬ, Iᴮ, i — 6 மரபணு வகையங்கள் ஆனால் 4 இரத்த வகைகள் மட்டுமே. Iᴬ, Iᴮ இணை ஓங்குதன்மை கொண்டவை: IᴬIᴮ இல் இரண்டு சர்க்கரைகளும் உருவாகின்றன, எனவே அவர் AB. இரண்டும் i மீது ஓங்கியவை, எனவே ii மட்டுமே O வகை தரும்.",
  "t6":"மெண்டலிலிருந்து பிற விலகல்கள்: முழுமையற்ற ஓங்குதன்மை — அந்திமந்தாரை போன்ற ஸ்நாப்டிராகனில் சிவப்பு RR × வெள்ளை rr = இளஞ்சிவப்பு Rr; F2 இல் 1 சிவப்பு : 2 இளஞ்சிவப்பு : 1 வெள்ளை, அதாவது புறத்தோற்ற விகிதம் = மரபணு வகைய விகிதம். பல்விளைவு — ஒரு மரபணு, பல விளைவுகள்: ஃபீனைல்கீட்டோனூரியாவில் ஒரு குறைபாடுள்ள நொதி மரபணு மூளை, முடி, தோல் மூன்றையும் பாதிக்கிறது.",
  "q5":"இரண்டு இளஞ்சிவப்பு ஸ்நாப்டிராகன் தாவரங்களை (Rr, முழுமையற்ற ஓங்குதன்மை) கலப்பு செய்தால் {n} F2 தாவரங்கள் கிடைக்கின்றன. எத்தனை சிவப்பு, இளஞ்சிவப்பு, வெள்ளை?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 சிவப்பு : 2 இளஞ்சிவப்பு : 1 வெள்ளை",
  "a5":"{a} சிவப்பு, {b} இளஞ்சிவப்பு, {a} வெள்ளை",
  "q6":"ஒரு மரபணுவுக்கு {k} வெவ்வேறு அல்லீல்கள் உள்ளன (பல்கூட்டு அல்லீல்கள், ஏபிஓ மரபணுவின் 3 போல). இருமடிய மனிதருக்கு எத்தனை வெவ்வேறு மரபணு வகையங்கள் இருக்கலாம்?",
  "s6a":"ஒத்த இணை (அதே அல்லீல் இருமுறை): {k}. மாறுபட்ட இணை (இரண்டு வெவ்வேறு அல்லீல்கள்): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} மரபணு வகையங்கள்",
  "name":"இரத்த வகைகளும் இரத்தம் செலுத்துதலும்",
  "fsub":"சிவப்பணுக்களில் தூண்டிகள் (A, B, D = Rh) உள்ளன; கொடையாளரின் தூண்டிகள் பெறுநரின் சொந்த செல்களில் ஏற்கெனவே இருக்க வேண்டும், இல்லையெனில் பெறுநரின் எதிர்ப்பொருள்கள் அவற்றைத் திரளச் செய்யும்",
  "idea":"உங்கள் A, B, O இரத்த வகை, உங்கள் சிவப்பணுக்களில் எந்தத் தூண்டிகள் (A, B, இரண்டும் அல்லது எதுவும் இல்லை) உள்ளன என்று சொல்கிறது; Rh+ என்றால் D தூண்டியும் உண்டு. உங்களிடம் இல்லாத தூண்டிகளுக்கு எதிரான எதிர்ப்பொருள்கள் பிளாஸ்மாவில் உள்ளன. இரத்தம் செலுத்தும்போது 'அயல்' தூண்டி கொண்ட கொடையாளர் செல்கள் தாக்கப்பட்டுத் திரள்கின்றன.",
  "p.d":"கொடையாளர்","p.r":"பெறுநர்",
  "ex.camp":"🩸 இரத்ததான முகாம்","ex.emergency":"🚑 மருத்துவமனை அவசரப் பிரிவு","ex.family":"👪 பெற்றோரும் குழந்தையும்","ex.universal":"🌍 பொதுக் கொடையாளர்",
  "v.ag":"கொடையாளர் தூண்டிகள்","v.ab":"பெறுநர் எதிர்ப்பொருள்கள்","v.ok":"கொடுப்பது பாதுகாப்பானதா?","v.from":"பெறுநர் பெறக்கூடியவை","v.kids":"குழந்தைகளின் வகை",
  "none":"எதுவும் இல்லை","yes":"ஆம் ✓","no":"இல்லை ✗ ({b} மோதல்)","c.anti":"எதிர்-{x}","rh.both":"Rh + அல்லது −","rh.neg":"Rh −",
  "t1":"கொடையாளர் {d} இன் சிவப்பணுக்களில் {ag} உள்ளன; பெறுநர் {r} இன் பிளாஸ்மாவில் {ab} உள்ளன.",
  "t2.yes":"எந்தத் தூண்டியும் தனக்குரிய எதிர்ப்பொருளைச் சந்திப்பதில்லை, எனவே செல்கள் தனித்தனியாக இருக்கின்றன: {d} → {r} பொருந்தும் (ஆய்வகம் இருந்தாலும் குறுக்குப் பொருத்தம் செய்யும்).",
  "t2.no":"கொடையாளர் செல்களில் உள்ள {b} பெறுநரின் எதிர்ப்பொருள்களைச் சந்திக்கிறது: செல்கள் திரள்கின்றன, எனவே {d} இரத்தத்தை {r} க்குக் கொடுக்கக் கூடாது.",
  "t3.camp":"ஒருமுறை இரத்ததானம் (சுமார் 350–450 mL) சிவப்பணுக்கள், பிளாஸ்மா, தட்டணுக்களாகப் பிரிக்கப்பட்டு மூன்று நோயாளிகள் வரை உதவும். யார் தானம் செய்யலாம் என்று முகாம் பணியாளர்கள் சோதிக்கிறார்கள்.",
  "t3.emergency":"அவசரத்திலும் மருத்துவமனை இரத்தம் செலுத்தும் முன் வகையைச் சோதித்துக் குறுக்குப் பொருத்தம் செய்கிறது; நேரமில்லாவிட்டால் O− சிவப்பணுக்கள் தரப்படுகின்றன.",
  "t3.family":"கேளுங்கள்: A வகை கொண்ட இரு பெற்றோருக்கு O வகைக் குழந்தை எப்படிப் பிறக்கலாம்?",
  "t3.universal":"O− செல்களில் A, B, D தூண்டிகள் இல்லை, எனவே அவற்றை யாருக்கும் தரலாம்: O− பொதுக் கொடையாளர். AB+ உள்ளவர்கள் எல்லா வகைகளிடமிருந்தும் பெறலாம்: பொதுப் பெறுநர்.",
  "t4":"{d}, {r} பெற்றோர் என்றால் குழந்தைகள் {kids} ஆக இருக்கலாம்: ஒவ்வொரு பெற்றோரும் ஓர் அல்லீலை (A, B அல்லது O) தருகிறார்; A, B இரண்டும் O மீது ஓங்கு தன்மை கொண்டவை.",
  "c.donor":"கொடையாளர் ↓","c.recv":"பெறுநர் →","c.clump":"திரள்கின்றன!","c.free":"செல்கள் தனித்தனி","c.kids":"குழந்தைகள்:","c.mother":"தாய்","c.father":"தந்தை","c.child":"குழந்தை",
  "q1":"பலகையில்: {d} வகை கொண்டவர் {r} வகை கொண்டவருக்கு இரத்தம் கொடுக்க முடியுமா?",
  "s1a":"கொடையாளர் {d}: தூண்டிகள் {ag}","s1b":"பெறுநர் {r}: எதிர்ப்பொருள்கள் {ab}",
  "s1c.yes":"கொடையாளரின் எந்தத் தூண்டியும் பொருந்தும் எதிர்ப்பொருளைச் சந்திக்கவில்லை","s1c.no":"{b} தன் எதிர்ப்பொருளைச் சந்திக்கிறது: திரளுதல்",
  "a1.yes":"ஆம், பொருந்தும்","a1.no":"இல்லை, பொருந்தாது",
  "q2":"{r} வகை நோயாளிக்குச் சிவப்பணுக்கள் தேவை. எந்த வகையினர் தானம் செய்யலாம்?",
  "s2a":"பெறுநர் {r} இடம் எதிர்ப்பொருள்கள் {ab} உள்ளன","s2b":"கொடையாளரிடம் அந்தத் தூண்டிகள் இருக்கக் கூடாது","a2":"{list}",
  "q3":"ஒரு பெற்றோரின் வகை {p1}, மற்றவரின் வகை {p2}. அவர்களின் குழந்தைகளுக்கு எந்த வகைகள் (A, B, AB, O) வரலாம்?",
  "s3a":"சாத்தியமான அல்லீல்கள்: {p1} = {g1}; {p2} = {g2}","s3b":"ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒன்று: {list}","a3":"{kids}",
  "q4":"ஓர் இரத்ததான முகாமில் {n} பேர் இரத்தம் தருகிறார்கள்; அவர்களில் {p} % O−. எந்த வகை நோயாளிக்கும் தரக்கூடிய அலகுகள் எத்தனை?",
  "s4b":"O− செல்களில் A, B, D தூண்டிகள் இல்லை, எனவே ஒவ்வொரு பெறுநரும் அவற்றை ஏற்கிறார்","a4":"{k} அலகுகள்"
 },
 kn:{
   "sw.family":"ರಕ್ತದ ಗುಂಪು {d} ಇರುವ ಒಬ್ಬ ಪೋಷಕರು ಮತ್ತು {r} ಇರುವ ಇನ್ನೊಬ್ಬರು ಕೇಳುತ್ತಾರೆ: ನಮ್ಮ ಮಕ್ಕಳ ಗುಂಪುಗಳು ಯಾವುವಾಗಬಹುದು, ಒಬ್ಬರು ಇನ್ನೊಬ್ಬರಿಗೆ ರಕ್ತ ಕೊಡಬಹುದೇ?","sw.camp":"ರಕ್ತದಾನ ಶಿಬಿರದಲ್ಲಿ ರಕ್ತದ ಗುಂಪು <b>{d}</b> ಇರುವ ದಾನಿ ಗುಂಪು <b>{r}</b> ಇರುವ ಸ್ವೀಕರಿಸುವವರಿಗೆ ಕೊಡಬಹುದು.","sw.emergency":"ಆಸ್ಪತ್ರೆಯ ತುರ್ತು ಸ್ಥಿತಿಯಲ್ಲಿ ರಕ್ತದ ಗುಂಪು <b>{d}</b> ಇರುವ ದಾನಿ ಗುಂಪು <b>{r}</b> ಇರುವ ಸ್ವೀಕರಿಸುವವರಿಗೆ ಕೊಡಬಹುದು.","sw.universal":"ಜಗತ್ತಿನ ಎಲ್ಲಿಯಾದರೂ ರಕ್ತದ ಗುಂಪು <b>{d}</b> ಇರುವ ದಾನಿ ಗುಂಪು <b>{r}</b> ಇರುವ ಸ್ವೀಕರಿಸುವವರಿಗೆ ಕೊಡಬಹುದು.","sw.idea":"ಕೆಂಪು ರಕ್ತ ಕಣಗಳ ಮೇಲೆ ಗುರುತುಗಳು (<b>ಪ್ರತಿಜನಕಗಳು</b>) ಇರುತ್ತವೆ: A, B, ಎರಡೂ (AB) ಅಥವಾ ಯಾವುದೂ ಇಲ್ಲ (O). \"+\" (Rh ಧನಾತ್ಮಕ) ಎಂದರೆ D ಗುರುತೂ ಇದೆ. ರಕ್ತದ ದ್ರವ ಭಾಗದಲ್ಲಿ <b>ಪ್ರತಿಕಾಯಗಳು</b> ಇರುತ್ತವೆ; ನಿನ್ನ ಸ್ವಂತ ಕಣಗಳಲ್ಲಿ ಇಲ್ಲದ ಗುರುತುಗಳ ಮೇಲೆ ಅವು ದಾಳಿ ಮಾಡುತ್ತವೆ.","sw.has":"ದಾನಿ {d} ಯ ಗುರುತುಗಳು: {a}. ಸ್ವೀಕರಿಸುವವರು {r} ಅವರ ಪ್ರತಿಕಾಯಗಳು: {b}.","sw.okHas":"ದಾನಿಯ ಪ್ರತಿ ಗುರುತೂ ಸ್ವೀಕರಿಸುವವರ ಸ್ವಂತ ಕಣಗಳಲ್ಲಿ ಮೊದಲೇ ಇದೆ, ಆದ್ದರಿಂದ ಯಾವುದರ ಮೇಲೂ ದಾಳಿ ಇಲ್ಲ: <b>ಸುರಕ್ಷಿತ</b> ✓ (ಪ್ರಯೋಗಾಲಯ ಆದರೂ ಮತ್ತೆ ಪರಿಶೀಲಿಸುತ್ತದೆ).","sw.okNone":"ದಾನಿಯ ಕಣಗಳಲ್ಲಿ ಯಾವ ಗುರುತೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಯಾವುದರ ಮೇಲೂ ದಾಳಿ ಇಲ್ಲ: <b>ಸುರಕ್ಷಿತ</b> ✓ (ಪ್ರಯೋಗಾಲಯ ಆದರೂ ಮತ್ತೆ ಪರಿಶೀಲಿಸುತ್ತದೆ).","sw.bad":"ಗುರುತು {x} ಸ್ವೀಕರಿಸುವವರ ಪ್ರತಿಕಾಯಗಳನ್ನು ಎದುರಿಸುತ್ತದೆ: ಕಣಗಳು <b>ಗುಂಪುಗೂಡುತ್ತವೆ</b>, ಆದ್ದರಿಂದ ಇದು <b>ಸುರಕ್ಷಿತವಲ್ಲ</b> ✗.","sw.kids":"ಪ್ರತಿ ಪೋಷಕರೂ ಒಂದು ಜೀನ್ (A, B ಅಥವಾ O) ಅನ್ನು ಕೊಡುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಅವರ ಮಕ್ಕಳು ಹೀಗಿರಬಹುದು: <b>{k}</b>.","sw.from":"ಸ್ವೀಕರಿಸುವವರು {r} ಸುರಕ್ಷಿತವಾಗಿ ಇವರಿಂದ ಪಡೆಯಬಹುದು: {list}.","sw.uni":"O− ಮೇಲೆ ಯಾವ ಗುರುತೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಇದನ್ನು ಯಾರಿಗೂ ಕೊಡಬಹುದು: ಸಾರ್ವತ್ರಿಕ ದಾನಿ.","sw.tryO":"ಮಾಡಿ ನೋಡು: ದಾನಿಯನ್ನು O− ಗೆ ಬದಲಿಸಿ, ಕಣಗಳು ಬಿಡಿಬಿಡಿಯಾಗಿ ಉಳಿಯುವುದನ್ನು ನೋಡು.","sw.tryRecO":"ಮಾಡಿ ನೋಡು: ಸ್ವೀಕರಿಸುವವರನ್ನು O− ಗೆ ಬದಲಿಸಿ, ಕಣಗಳು ಗುಂಪುಗೂಡುವುದನ್ನು ನೋಡು.","sw.tryAB":"ಮಾಡಿ ನೋಡು: ದಾನಿಯನ್ನು AB+ ಗೆ ಬದಲಿಸಿ, ಕಣಗಳು ಗುಂಪುಗೂಡುವುದನ್ನು ನೋಡು.","sw.tryOther":"ಮಾಡಿ ನೋಡು: ದಾನಿ ಮತ್ತು ಸ್ವೀಕರಿಸುವವರಿಗೆ ಬೇರೆ ಗುಂಪುಗಳನ್ನು ಆರಿಸಿ, ಕಣಗಳು ಗುಂಪುಗೂಡುತ್ತವೆಯೇ ಎಂದು ನೋಡು.",
  "t5":"ಬಹು ಅಲೀಲ್‌ಗಳು ಮತ್ತು ಸಹಪ್ರಾಬಲ್ಯ: ಎಬಿಒ ಜೀನ್ (I) ಗೆ ಮೂರು ಅಲೀಲ್‌ಗಳು, Iᴬ, Iᴮ ಮತ್ತು i — 6 ಜೀನ್‌ರೂಪಗಳು ಆದರೆ 4 ರಕ್ತ ಗುಂಪುಗಳು ಮಾತ್ರ. Iᴬ, Iᴮ ಸಹಪ್ರಬಲ: IᴬIᴮ ಯಲ್ಲಿ ಎರಡೂ ಸಕ್ಕರೆಗಳು ತಯಾರಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ವ್ಯಕ್ತಿ AB. ಎರಡೂ i ಮೇಲೆ ಪ್ರಬಲ, ಆದ್ದರಿಂದ ii ಮಾತ್ರ O ಗುಂಪು ಕೊಡುತ್ತದೆ.",
  "t6":"ಮೆಂಡಲ್‌ನಿಂದ ಇತರ ವಿಚಲನೆಗಳು: ಅಪೂರ್ಣ ಪ್ರಾಬಲ್ಯ — ನಾಯಿಹೂವು (ಸ್ನ್ಯಾಪ್‌ಡ್ರ್ಯಾಗನ್)ನಲ್ಲಿ ಕೆಂಪು RR × ಬಿಳಿ rr = ಗುಲಾಬಿ Rr; F2 ನಲ್ಲಿ 1 ಕೆಂಪು : 2 ಗುಲಾಬಿ : 1 ಬಿಳಿ, ಅಂದರೆ ಲಕ್ಷಣರೂಪ ಅನುಪಾತ = ಜೀನ್‌ರೂಪ ಅನುಪಾತ. ಬಹುಪರಿಣಾಮ — ಒಂದು ಜೀನ್, ಹಲವು ಪರಿಣಾಮಗಳು: ಫಿನೈಲ್‌ಕೀಟೋನೂರಿಯಾದಲ್ಲಿ ಒಂದು ದೋಷಯುಕ್ತ ಕಿಣ್ವ ಜೀನ್ ಮೆದುಳು, ಕೂದಲು, ಚರ್ಮದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ.",
  "q5":"ಎರಡು ಗುಲಾಬಿ ನಾಯಿಹೂ ಸಸ್ಯಗಳನ್ನು (Rr, ಅಪೂರ್ಣ ಪ್ರಾಬಲ್ಯ) ಸಂಕರಿಸಿದಾಗ {n} F2 ಸಸ್ಯಗಳು ಬಂದವು. ಎಷ್ಟು ಕೆಂಪು, ಗುಲಾಬಿ, ಬಿಳಿ?",
  "s5a":"Rr × Rr → 1 RR : 2 Rr : 1 rr = 1 ಕೆಂಪು : 2 ಗುಲಾಬಿ : 1 ಬಿಳಿ",
  "a5":"{a} ಕೆಂಪು, {b} ಗುಲಾಬಿ, {a} ಬಿಳಿ",
  "q6":"ಒಂದು ಜೀನ್‌ಗೆ {k} ಬೇರೆ ಬೇರೆ ಅಲೀಲ್‌ಗಳಿವೆ (ಬಹು ಅಲೀಲ್‌ಗಳು, ಎಬಿಒ ಜೀನ್‌ನ 3 ರಂತೆ). ದ್ವಿಗುಣಿತ ವ್ಯಕ್ತಿಗೆ ಎಷ್ಟು ಬೇರೆ ಜೀನ್‌ರೂಪಗಳು ಇರಬಹುದು?",
  "s6a":"ಸಮಯುಗ್ಮಜ (ಅದೇ ಅಲೀಲ್ ಎರಡು ಬಾರಿ): {k}. ವಿಷಮಯುಗ್ಮಜ (ಎರಡು ಬೇರೆ ಅಲೀಲ್‌ಗಳು): {k} × ({k} − 1) ÷ 2 = {h}",
  "a6":"{g} ಜೀನ್‌ರೂಪಗಳು",
  "name":"ರಕ್ತದ ಗುಂಪುಗಳು ಮತ್ತು ರಕ್ತ ಪೂರಣ",
  "fsub":"ಕೆಂಪು ರಕ್ತ ಕಣಗಳ ಮೇಲೆ ಪ್ರತಿಜನಕಗಳು (A, B, D = Rh) ಇರುತ್ತವೆ; ದಾನಿಯ ಪ್ರತಿಜನಕಗಳು ಸ್ವೀಕರಿಸುವವರ ಸ್ವಂತ ಕಣಗಳಲ್ಲಿ ಮೊದಲೇ ಇರಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ಸ್ವೀಕರಿಸುವವರ ಪ್ರತಿಕಾಯಗಳು ಅವನ್ನು ಗುಂಪುಗೂಡಿಸುತ್ತವೆ",
  "idea":"ನಿಮ್ಮ A, B, O ರಕ್ತದ ಗುಂಪು ನಿಮ್ಮ ಕೆಂಪು ರಕ್ತ ಕಣಗಳ ಮೇಲೆ ಯಾವ ಪ್ರತಿಜನಕಗಳು (A, B, ಎರಡೂ ಅಥವಾ ಯಾವುದೂ ಇಲ್ಲ) ಇವೆ ಎಂದು ಹೇಳುತ್ತದೆ; Rh+ ಎಂದರೆ D ಪ್ರತಿಜನಕವೂ ಇದೆ. ನಿಮ್ಮಲ್ಲಿ ಇಲ್ಲದ ಪ್ರತಿಜನಕಗಳ ವಿರುದ್ಧ ಪ್ರತಿಕಾಯಗಳು ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ಇರುತ್ತವೆ. ರಕ್ತ ಪೂರಣದಲ್ಲಿ 'ಹೊರಗಿನ' ಪ್ರತಿಜನಕವಿರುವ ದಾನಿ ಕಣಗಳ ಮೇಲೆ ದಾಳಿಯಾಗಿ ಅವು ಗುಂಪುಗೂಡುತ್ತವೆ.",
  "p.d":"ದಾನಿ","p.r":"ಸ್ವೀಕರಿಸುವವರು",
  "ex.camp":"🩸 ರಕ್ತದಾನ ಶಿಬಿರ","ex.emergency":"🚑 ಆಸ್ಪತ್ರೆಯ ತುರ್ತು ವಿಭಾಗ","ex.family":"👪 ಪೋಷಕರು ಮತ್ತು ಮಗು","ex.universal":"🌍 ಸಾರ್ವತ್ರಿಕ ದಾನಿ",
  "v.ag":"ದಾನಿಯ ಪ್ರತಿಜನಕಗಳು","v.ab":"ಸ್ವೀಕರಿಸುವವರ ಪ್ರತಿಕಾಯಗಳು","v.ok":"ಕೊಡುವುದು ಸುರಕ್ಷಿತವೇ?","v.from":"ಸ್ವೀಕರಿಸುವವರು ಪಡೆಯಬಹುದಾದವು","v.kids":"ಮಕ್ಕಳ ಗುಂಪು ಆಗಬಹುದಾದವು",
  "none":"ಯಾವುದೂ ಇಲ್ಲ","yes":"ಹೌದು ✓","no":"ಇಲ್ಲ ✗ ({b} ಘರ್ಷಣೆ)","c.anti":"ಪ್ರತಿ-{x}","rh.both":"Rh + ಅಥವಾ −","rh.neg":"Rh −",
  "t1":"ದಾನಿ {d} ಯ ಕೆಂಪು ರಕ್ತ ಕಣಗಳ ಮೇಲೆ {ag} ಇವೆ; ಸ್ವೀಕರಿಸುವವರು {r} ಅವರ ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ {ab} ಇವೆ.",
  "t2.yes":"ಯಾವ ಪ್ರತಿಜನಕವೂ ತನ್ನ ಪ್ರತಿಕಾಯವನ್ನು ಸಂಧಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಣಗಳು ಬಿಡಿಬಿಡಿಯಾಗಿರುತ್ತವೆ: {d} → {r} ಹೊಂದುತ್ತದೆ (ಆದರೂ ಪ್ರಯೋಗಾಲಯ ಅಡ್ಡ ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷೆ ಮಾಡುತ್ತದೆ).",
  "t2.no":"ದಾನಿ ಕಣಗಳ ಮೇಲಿನ {b} ಸ್ವೀಕರಿಸುವವರ ಪ್ರತಿಕಾಯಗಳನ್ನು ಸಂಧಿಸುತ್ತದೆ: ಕಣಗಳು ಗುಂಪುಗೂಡುತ್ತವೆ, ಆದ್ದರಿಂದ {d} ರಕ್ತವನ್ನು {r} ಗೆ ಕೊಡಬಾರದು.",
  "t3.camp":"ಒಂದು ಬಾರಿಯ ರಕ್ತದಾನ (ಸುಮಾರು 350–450 mL) ಕೆಂಪು ಕಣಗಳು, ಪ್ಲಾಸ್ಮಾ, ಕಿರುತಟ್ಟೆಗಳಾಗಿ ಬೇರ್ಪಡಿಸಿದರೆ ಮೂವರು ರೋಗಿಗಳವರೆಗೆ ನೆರವಾಗುತ್ತದೆ. ಯಾರು ರಕ್ತದಾನ ಮಾಡಬಹುದು ಎಂದು ಶಿಬಿರದ ಸಿಬ್ಬಂದಿ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t3.emergency":"ತುರ್ತು ಸಂದರ್ಭದಲ್ಲೂ ಆಸ್ಪತ್ರೆ ರಕ್ತ ಪೂರಣದ ಮೊದಲು ಗುಂಪನ್ನು ಪರೀಕ್ಷಿಸಿ ಅಡ್ಡ ಹೊಂದಾಣಿಕೆ ಮಾಡುತ್ತದೆ; ಸಮಯವಿಲ್ಲದಿದ್ದರೆ O− ಕೆಂಪು ಕಣಗಳನ್ನು ಕೊಡಲಾಗುತ್ತದೆ.",
  "t3.family":"ಕೇಳಿ: A ಗುಂಪಿನ ಇಬ್ಬರು ಪೋಷಕರಿಗೆ O ಗುಂಪಿನ ಮಗು ಹೇಗೆ ಹುಟ್ಟಬಹುದು?",
  "t3.universal":"O− ಕಣಗಳ ಮೇಲೆ A, B, D ಪ್ರತಿಜನಕಗಳು ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅವನ್ನು ಯಾರಿಗಾದರೂ ಕೊಡಬಹುದು: O− ಸಾರ್ವತ್ರಿಕ ದಾನಿ. AB+ ಇರುವವರು ಎಲ್ಲ ಗುಂಪುಗಳಿಂದ ಪಡೆಯಬಹುದು: ಸಾರ್ವತ್ರಿಕ ಸ್ವೀಕರಿಸುವವರು.",
  "t4":"{d} ಮತ್ತು {r} ಪೋಷಕರಾದರೆ ಮಕ್ಕಳು {kids} ಆಗಬಹುದು: ಪ್ರತಿ ಪೋಷಕರೂ ಒಂದು ಆಲೀಲ್ (A, B ಅಥವಾ O) ಕೊಡುತ್ತಾರೆ; A ಮತ್ತು B ಎರಡೂ O ಮೇಲೆ ಪ್ರಬಲ.",
  "c.donor":"ದಾನಿ ↓","c.recv":"ಸ್ವೀಕರಿಸುವವರು →","c.clump":"ಗುಂಪುಗೂಡಿವೆ!","c.free":"ಕಣಗಳು ಬಿಡಿಬಿಡಿ","c.kids":"ಮಕ್ಕಳು:","c.mother":"ತಾಯಿ","c.father":"ತಂದೆ","c.child":"ಮಗು",
  "q1":"ಫಲಕದಲ್ಲಿ: {d} ಗುಂಪಿನ ವ್ಯಕ್ತಿ {r} ಗುಂಪಿನ ವ್ಯಕ್ತಿಗೆ ರಕ್ತ ಕೊಡಬಹುದೇ?",
  "s1a":"ದಾನಿ {d}: ಪ್ರತಿಜನಕಗಳು {ag}","s1b":"ಸ್ವೀಕರಿಸುವವರು {r}: ಪ್ರತಿಕಾಯಗಳು {ab}",
  "s1c.yes":"ದಾನಿಯ ಯಾವ ಪ್ರತಿಜನಕವೂ ಹೊಂದುವ ಪ್ರತಿಕಾಯವನ್ನು ಸಂಧಿಸುವುದಿಲ್ಲ","s1c.no":"{b} ತನ್ನ ಪ್ರತಿಕಾಯವನ್ನು ಸಂಧಿಸುತ್ತದೆ: ಗುಂಪುಗೂಡುವಿಕೆ",
  "a1.yes":"ಹೌದು, ಹೊಂದುತ್ತದೆ","a1.no":"ಇಲ್ಲ, ಹೊಂದುವುದಿಲ್ಲ",
  "q2":"{r} ಗುಂಪಿನ ರೋಗಿಗೆ ಕೆಂಪು ರಕ್ತ ಕಣಗಳು ಬೇಕು. ಯಾವ ಗುಂಪಿನವರು ದಾನ ಮಾಡಬಹುದು?",
  "s2a":"ಸ್ವೀಕರಿಸುವವರು {r} ಅವರಲ್ಲಿ ಪ್ರತಿಕಾಯಗಳು {ab} ಇವೆ","s2b":"ದಾನಿಯಲ್ಲಿ ಆ ಪ್ರತಿಜನಕಗಳು ಇರಬಾರದು","a2":"{list}",
  "q3":"ಒಬ್ಬ ಪೋಷಕರ ಗುಂಪು {p1}, ಇನ್ನೊಬ್ಬರದು {p2}. ಅವರ ಮಕ್ಕಳಿಗೆ ಯಾವ ಗುಂಪುಗಳು (A, B, AB, O) ಬರಬಹುದು?",
  "s3a":"ಸಾಧ್ಯವಿರುವ ಆಲೀಲ್‌ಗಳು: {p1} = {g1}; {p2} = {g2}","s3b":"ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದು: {list}","a3":"{kids}",
  "q4":"ಒಂದು ರಕ್ತದಾನ ಶಿಬಿರದಲ್ಲಿ {n} ಜನರು ರಕ್ತ ಕೊಡುತ್ತಾರೆ; ಅವರಲ್ಲಿ {p} % O−. ಯಾವುದೇ ಗುಂಪಿನ ರೋಗಿಗೆ ಕೊಡಬಹುದಾದ ಘಟಕಗಳು ಎಷ್ಟು?",
  "s4b":"O− ಕಣಗಳ ಮೇಲೆ A, B, D ಪ್ರತಿಜನಕಗಳು ಇಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಸ್ವೀಕರಿಸುವವರೂ ಅವನ್ನು ಒಪ್ಪುತ್ತಾರೆ","a4":"{k} ಘಟಕಗಳು"
 }
},
kw:{
  en:{law:["blood group","blood type","blood transfusion","transfusion","blood donation","donor","rh factor","antigen","agglutin","universal donor","universal recipient"],
    ex:{camp:["donation camp","blood camp","blood drive","camp"],emergency:["emergency","accident","casualty"],family:["parents","child","children","baby"],universal:["universal donor","universal recipient","universal receiver","universal"]},
    bg:["blood group","blood type","transfusion","blood donation","donor","rh factor","universal donor","universal recipient"],udon:["universal donor"],urec:["universal recipient","universal receiver"]},
  es:{law:["grupo sanguíneo","grupos sanguíneos","tipo de sangre","transfusión","donación de sangre","donante","factor rh","antígeno","aglutin"],
    ex:{camp:["campaña de donación","colecta de sangre","campaña"],emergency:["urgencias","emergencia","accidente"],family:["padres","hijo","hija","bebé"],universal:["donante universal","receptor universal","universal"]},
    bg:["grupo sanguíneo","grupos sanguíneos","tipo de sangre","transfusión","donación de sangre","donante"],udon:["donante universal"],urec:["receptor universal"]},
  hi:{law:["रक्त समूह","ब्लड ग्रुप","रक्ताधान","रक्त आधान","दाता","रक्तदान","आरएच","प्रतिजन"],
    ex:{camp:["रक्तदान शिविर","शिविर"],emergency:["आपातकाल","आपातकालीन","दुर्घटना"],family:["माता-पिता","माता पिता","बच्चे","बच्चा","संतान"],universal:["सर्वदाता","सर्वग्राही","सार्वत्रिक"]},
    bg:["रक्त समूह","ब्लड ग्रुप","रक्ताधान","रक्त आधान","दाता","रक्तदान"],udon:["सर्वदाता"],urec:["सर्वग्राही"]},
  te:{law:["రక్త వర్గ","బ్లడ్ గ్రూప్","రక్తమార్పిడి","రక్త మార్పిడి","దాత","రక్తదాన","ప్రతిజనక"],
    ex:{camp:["శిబిర"],emergency:["అత్యవసర","ప్రమాద"],family:["తల్లిదండ్రు","పిల్లల","బిడ్డ"],universal:["విశ్వదాత","విశ్వగ్రహీత","సార్వత్రిక"]},
    bg:["రక్త వర్గ","బ్లడ్ గ్రూప్","రక్తమార్పిడి","రక్త మార్పిడి","దాత","రక్తదాన"],udon:["విశ్వదాత"],urec:["విశ్వగ్రహీత"]},
  ta:{law:["இரத்த வகை","இரத்த பிரிவு","இரத்ததான","இரத்தம் செலுத்து","கொடையாளர்","கொடையாளி"],
    ex:{camp:["முகாம்"],emergency:["அவசர","விபத்து"],family:["பெற்றோர்","குழந்தை"],universal:["பொதுக் கொடையாளர்","பொதுப் பெறுநர்"]},
    bg:["இரத்த வகை","இரத்த பிரிவு","இரத்ததான","இரத்தம் செலுத்து","கொடையாளர்","கொடையாளி"],udon:["பொதுக் கொடையாளர்"],urec:["பொதுப் பெறுநர்"]},
  kn:{law:["ರಕ್ತದ ಗುಂಪು","ರಕ್ತ ಗುಂಪು","ಬ್ಲಡ್ ಗ್ರೂಪ್","ರಕ್ತ ಪೂರಣ","ರಕ್ತದಾನ","ದಾನಿ","ಪ್ರತಿಜನಕ"],
    ex:{camp:["ಶಿಬಿರ"],emergency:["ತುರ್ತು","ಅಪಘಾತ"],family:["ಪೋಷಕರು","ತಂದೆತಾಯಿ","ಮಗು","ಮಕ್ಕಳ"],universal:["ಸಾರ್ವತ್ರಿಕ ದಾನಿ","ಸಾರ್ವತ್ರಿಕ"]},
    bg:["ರಕ್ತದ ಗುಂಪು","ರಕ್ತ ಗುಂಪು","ಬ್ಲಡ್ ಗ್ರೂಪ್","ರಕ್ತ ಪೂರಣ","ರಕ್ತದಾನ","ದಾನಿ"],udon:["ಸಾರ್ವತ್ರಿಕ ದಾನಿ"],urec:["ಸಾರ್ವತ್ರಿಕ ಸ್ವೀಕರಿಸುವ"]}
}
});
})(window.TB);
