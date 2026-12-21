// Volcanoes: Magma, Eruption Types & Hazards (viscosity and silica, dissolved gas, volcano shapes, explosivity index, hazard zones and safety)
// — STEM Arcade Teacher Board topic. One file = one topic (English only). Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='volcanoes', tx=TB.tr(ID);
// Magma model (rough, for teaching): temperature T ≈ 1200 − 16 × (SiO₂ − 48) °C (basalt ≈ 1200 °C, rhyolite ≈ 800 °C);
// viscosity log₁₀η ≈ 1.5 + 0.24 × (SiO₂ − 48) Pa·s (basalt ≈ 10–100 Pa·s; rhyolite millions of times stickier).
// Gas: water dissolved in magma (wt %) expands at the surface as an ideal gas: V = nRT/P, n = mass ÷ 18 g/mol; magma density ≈ 2500 kg/m³.
// VEI (Newhall & Self 1982, Smithsonian GVP; via Wikipedia "Volcanic explosivity index"): erupted volume > 10^(VEI+4) m³ for VEI ≥ 2,
// plume height and how often such eruptions happen worldwide. Great Pyramid of Giza ≈ 2.6 million m³.
const TAU=Math.PI*2, RG=8.314, P0=101325, RHO=2500, PYR=2.6e6;
const PLUME=['< 0.1 km','0.1–1 km','1–5 km','3–15 km','> 10 km','> 20 km','> 30 km','> 40 km','> 50 km'], PH=[0.08,0.6,3,9,16,24,32,42,52];
const OFTEN=['f.0','f.1','f.2','f.3','f.4','f.5','f.6','f.7','f.8'];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', pw=e=>'10'+String(e).split('').map(ch=>ch==='-'?'⁻':SUP[+ch]).join('');
// which word does a number belong to? first the words after it (up to the next number, "3% gas"), else the words before it ("silica 58%")
const owner=(raw,n)=>{ const tail=raw.slice(n.at).replace(/^-?[\d.]+/,''), aft=tail.slice(0,(tail.search(/\d/)+1||tail.length+1)-1).slice(0,30), bef=raw.slice(0,n.at).replace(/^[\s\S]*\d/,'').slice(-30);
  for(const seg of [aft,bef]){ const s=SIL.exec(seg), g=GAS.exec(seg); if(s&&g) return seg===aft?(s.index<g.index?'S':'g'):(s.index>g.index?'S':'g'); if(s) return 'S'; if(g) return 'g'; } return null; };
const SIL=/silica|sio2|sio₂|felsic|mafic/, GAS=/gas|water|h2o|volatile|steam/;
function cone(c,cx,gy,hgt,slope,col){ const half=clamp(hgt/Math.tan(slope*Math.PI/180),60,430); c.fillStyle=col; c.beginPath(); c.moveTo(cx-half,gy); c.lineTo(cx-18,gy-hgt); c.lineTo(cx+18,gy-hgt); c.lineTo(cx+half,gy); c.closePath(); c.fill(); return half; }
TB.topic({
id:ID, subj:'earth', ord:11, enOnly:true, short:'SiO₂ ↑ → η ↑ · V ≈ 10^(VEI+4) m³',
hint:[],
route:[{kw:'vo',re:'\\bvei\\s*\\d',s:12}],
formula:'more SiO<sub>2</sub> → stickier magma (η ↑) → gas trapped → explosive;   V<sub>gas</sub> = nRT ÷ P',
params:{ S:{l:'p.S',u:'%',min:45,max:75,step:1}, g:{l:'p.g',u:'%',min:0.2,max:6,step:0.1}, vei:{l:'p.vei',u:'',min:0,max:8,step:1} },
examples:[
  {id:'magma',set:{S:60,g:3,vei:2}},
  {id:'types',set:{S:50,g:1.5,vei:1}},
  {id:'vei',set:{S:70,g:5,vei:5}},
  {id:'hazards',set:{S:62,g:4,vei:4}}
],
calc(p){ const S=clamp(+p.S||50,40,80), g=clamp(+p.g||0,0,10), vei=clamp(Math.round(+p.vei||0),0,8), T=1200-16*(S-48), le=1.5+0.24*(S-48);
  const n=g*10/18, Vg=n*RG*(T+273)/P0, ratio=Vg*RHO, Vmin=vei>=2?10**(vei+4):vei===1?1e4:0;
  const style=le<3?(g<2?'haw':'strom'):le<6?(g<3?'strom':'vulc'):(g<2?'dome':'plin');
  return {S,g,vei,T,le,eta:10**le,n,Vg,ratio,Vmin,style,pyr:Vmin/PYR,slope:clamp(4+(S-45)*0.9,3,33),shape:S<53?'shield':'comp'}; },
vals(p,r,ex){ return [[tx('p.S'),fmt(r.S)+' %'],[tx('v.T'),fmt(r.T)+' °C'],[tx('v.eta'),'≈ '+pw(Math.round(r.le))+' Pa·s'],[tx('p.g'),fmt(r.g,1)+' %'],[tx('v.ratio'),'× '+fmt(r.ratio)],
  [tx('v.style'),tx('st.'+r.style)],[tx('p.vei'),fmt(r.vei)],[tx('v.V'),r.vei?'> '+pw(Math.log10(r.Vmin))+' m³':'< 10⁴ m³'],[tx('v.plume'),PLUME[r.vei]],[tx('v.often'),tx(OFTEN[r.vei])]]; },
simple(p,r,ex){ const S=fmt(r.S), g=fmt(r.g,1), x=fmt(r.ratio), st=tx('st.'+r.style), id=ex.id, out=[];
  const sticky=r.le<3?'runny, like warm syrup':r.le<6?'thick, like peanut butter':'very stiff, like cold tar';
  const vol=r.vei===0?'less than 10,000 m³':r.Vmin<PYR?`more than ${fmt(r.Vmin)} m³`:`more than ${fmt(r.Vmin)} m³, about ${fmt(r.pyr,r.pyr<10?1:0)} Great Pyramids`;
  out.push({magma:`Deep under a volcano sits <b>magma</b> (melted rock). This magma is ${S} % silica (a glassy mineral) and holds ${g} % dissolved water gas.`,
    types:`A volcano's magma is ${S} % silica (a glassy mineral) with ${g} % dissolved gas. What shape and eruption will it make?`,
    vei:`A volcano erupts with an <b>explosivity index</b> (VEI) of ${fmt(r.vei)}, on a scale from 0 (gentle) to 8 (huge).`,
    hazards:`A village sits near a volcano whose magma is ${S} % silica with ${g} % gas. The eruption is VEI ${fmt(r.vei)} (explosivity, 0 to 8).`}[id]);
  out.push(id==='vei'?`Each VEI step means about <b>10 times more</b> material thrown out, and a taller ash column.`
    :`More silica makes magma <b>stickier</b>. In runny magma gas bubbles escape gently; in sticky magma gas is trapped, pressure builds, and it <b>explodes</b>, like shaking a soda bottle.`);
  if(id==='vei') out.push(`It throws out ${vol}. The ash column rises ${PLUME[r.vei].replace('< ','less than ').replace('> ','more than ')}. How often this size happens worldwide: ${tx(OFTEN[r.vei])}.`);
  else out.push(`At ${S} % silica the magma is about ${fmt(r.T)} °C and ${sticky}. At the surface its gas swells to about <b>${x} times</b> the magma's volume.`);
  out.push(id==='types'?`So expect: <b>${st}</b>, building a ${tx('sh.'+r.shape)}.`:id==='vei'?(r.vei>=4?`Ash above about 10 km reaches airliner height, so flights are <b>re-routed</b>: ash can melt inside jet engines.`:r.vei===3?`Ash this size can reach airliner height (about 10 km), so pilots are warned.`:`This ash stays below airliner cruising height (about 10 km).`)
    :id==='hazards'?`Expect: <b>${st}</b>. Safety: know the hazard map, leave at once when told, keep away from river valleys (mudflows), and wear a mask in falling ash.`
    :`So expect: <b>${st}</b>.`);
  out.push(`Try it: ${id==='vei'?'raise the VEI slider and watch the ash column grow':'move the silica slider from 45 to 75 and watch the eruption style change'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{S:fmt(r.S),T:fmt(r.T),e:pw(Math.round(r.le)),g:fmt(r.g,1),x:fmt(r.ratio),st:tx('st.'+r.style),v:fmt(r.vei),pl:PLUME[r.vei]}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?2:t, RO=[], hot=clamp((r.S-45)/30,0,1), mcol=`rgb(${230-40*hot|0},${90+120*hot|0},${40+120*hot|0})`;
  if(id==='magma'){
    sky(c,W,H,THEME.sky2,THEME.sky); c.fillStyle='#6d4c41'; c.fillRect(0,0,420,540); c.fillStyle=mcol; rr(c,130,40,160,470,18); c.fill();
    // gas bubbles: many for gassy magma; they rise fast and escape in runny magma, crawl and get stuck in sticky magma
    const nb=clamp(Math.round(r.g*5),1,30), sp=clamp(260/(1+r.le*r.le),3,120), Hc=440;
    for(let i=0;i<nb;i++){ const ph=(i*0.618)%1, y=500-((ph*Hc+(fin?0.5*Hc:T*sp))%Hc), x=150+((i*53)%120)+6*Math.sin(T*2+i), rad=3+(1-(y-40)/Hc)*clamp(r.g,1,6)*1.4;
      c.fillStyle='rgba(255,255,255,0.75)'; c.beginPath(); c.arc(x,y,rad,0,TAU); c.fill(); }
    label(c,tx('c.chamber'),210,520,THEME.ink,12); label(c,tx('c.bub'),210,22,THEME.ink,12);
    const pres=clamp(r.g/6*(r.le/8),0,1); c.fillStyle=THEME.panel; rr(c,320,60,80,240,10); c.fill(); c.fillStyle=pres>0.5?THEME.force:THEME.good; c.fillRect(340,280-200*pres*(fin?1:0.85+0.15*Math.sin(T*3)),40,200*pres*(fin?1:0.85+0.15*Math.sin(T*3)));
    c.strokeStyle=THEME.ink; c.strokeRect(340,80,40,200); label(c,tx('c.press'),360,320,THEME.ink,12);
    // viscosity ladder (log scale, Pa·s)
    c.fillStyle=THEME.panel; rr(c,450,140,490,380,14); c.fill(); const Y=le=>500-(le+3)/12*340;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(520,Y(-3)); c.lineTo(520,Y(9)); c.stroke(); c.font='800 13px '+CF; c.textAlign='left';
    [[-3,'c.water'],[1,'c.honey'],[2.4,'c.pb'],[8.4,'c.pitch']].forEach(([le,k])=>{ const y=Y(le); c.fillStyle=THEME.muted; c.fillRect(512,y-1,16,2); c.fillText(tx(k),540,y+4,170); });
    for(let e=-3;e<=9;e+=3){ c.fillStyle=THEME.muted; c.textAlign='right'; c.fillText(pw(e).replace('10⁰','1'),505,Y(e)+4); } c.textAlign='left';
    const ym=Y(r.le); c.fillStyle=mcol; c.beginPath(); c.arc(520,ym,10,0,TAU); c.fill(); arrow(c,770,ym,535,ym,THEME.force,null,3); label(c,tx('c.this',{e:pw(Math.round(r.le))}),840,ym,THEME.force,12);
    label(c,tx('c.vis'),695,160,THEME.ink,13);
    RO.push(tx('p.S')+': '+fmt(r.S)+' %, '+fmt(r.T)+' °C',tx('v.eta')+': ≈ '+pw(Math.round(r.le))+' Pa·s',tx('v.ratio')+': × '+fmt(r.ratio));
  } else if(id==='types'){
    sky(c,W,H,THEME.sky2,THEME.sky); const gy=470, cx=330; c.fillStyle='#7cb342'; c.fillRect(0,gy,W,70);
    const hgt=clamp(Math.tan(r.slope*Math.PI/180)*360,40,300), half=cone(c,cx,gy,hgt,r.slope,r.shape==='shield'?'#5d4037':'#8d6e63');
    if(r.shape!=='shield'){ c.fillStyle='rgba(0,0,0,0.12)'; for(let k=1;k<4;k++){ const yy=gy-hgt*k/4; c.fillRect(cx-half*(1-k/4),yy,2*half*(1-k/4),4); } }
    const top=gy-hgt, st=r.style;
    if(st==='haw'){ for(let i=0;i<14;i++){ const ph=((fin?0.4:T*0.9)+i/14)%1, x=cx+(i%2?1:-1)*ph*40*((i%5)/5+0.4), y=top-Math.sin(ph*Math.PI)*60*clamp(r.g/2,0.5,2); c.fillStyle='#ff7043'; c.beginPath(); c.arc(x,y,4,0,TAU); c.fill(); }
      const L=clamp((fin?1:((T*0.15)%1))*half,10,half); c.strokeStyle='#ff5722'; c.lineWidth=8; c.beginPath(); c.moveTo(cx+10,top+4); c.lineTo(cx+10+L,top+4+L*hgt/half); c.stroke(); }
    else if(st==='strom'){ for(let i=0;i<10;i++){ const ph=((fin?0.5:T*0.7)+i/10)%1, ang=-Math.PI/2+(i-4.5)*0.18; c.fillStyle='#ff7043'; c.beginPath(); c.arc(cx+Math.cos(ang)*ph*150,top+Math.sin(ang)*ph*150+ph*ph*120,5,0,TAU); c.fill(); } }
    else if(st==='dome'){ const k=fin?1:0.6+0.4*Math.abs(Math.sin(T*0.4)); c.fillStyle='#4e342e'; c.beginPath(); c.ellipse(cx,top,30*k,22*k,0,Math.PI,TAU); c.fill(); c.strokeStyle='#ff7043'; c.lineWidth=2; c.stroke(); }
    else { const colH=(st==='plin'?260:120)*(fin?1:0.6+0.4*((T*0.3)%1)); for(let i=0;i<12;i++){ const f=i/12, y=top-f*colH, w=12+f*(st==='plin'?120:50); c.fillStyle=`rgba(90,90,90,${0.75-f*0.4})`; c.beginPath(); c.arc(cx+Math.sin(T+i)*6,y,w*0.6,0,TAU); c.fill(); } }
    label(c,tx('sh.'+r.shape),cx,gy+30,THEME.ink,13); label(c,tx('st.'+r.style),cx,clamp(top-90,60,420),THEME.force,13); label(c,tx('c.slope',{a:fmt(r.slope,0)}),cx+half*0.6,gy-20,THEME.ink,12);
    c.fillStyle=THEME.panel; rr(c,660,140,288,250,12); c.fill(); c.font='800 13px '+CF; c.textAlign='left';
    ['k1','k2','k3','k4','k5'].forEach((k,i)=>{ c.fillStyle=('st.'+r.style)===('st.'+['haw','strom','vulc','plin','dome'][i])?THEME.force:THEME.ink; c.fillText(tx('c.'+k),674,172+i*30,266); });
    c.fillStyle=THEME.muted; c.fillText(tx('c.rule'),674,330,266); c.fillText(tx('c.rule2'),674,356,266);
    RO.push(tx('p.S')+': '+fmt(r.S)+' %',tx('p.g')+': '+fmt(r.g,1)+' %',tx('v.style')+': '+tx('st.'+r.style));
  } else if(id==='vei'){
    sky(c,W,H,'#5c8ec2','#cfe8ff'); const gy=500, kmY=8.6, cx=200; c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(60,gy); c.lineTo(185,gy-60); c.lineTo(215,gy-60); c.lineTo(340,gy); c.fill(); c.fillStyle='#689f38'; c.fillRect(0,gy,W,40);
    // height axis (km)
    c.strokeStyle=THEME.ink; c.lineWidth=1; c.font='800 12px '+CF; c.textAlign='right'; for(let k=0;k<=50;k+=10){ const y=gy-k*kmY; c.fillStyle=THEME.ink; c.fillText(k+' km',44,y+4); c.globalAlpha=0.2; c.beginPath(); c.moveTo(48,y); c.lineTo(620,y); c.stroke(); c.globalAlpha=1; }
    const top=PH[r.vei]*kmY, grow=fin?1:clamp(((T*0.25)%1.2),0.05,1), colH=top*grow;
    for(let i=0;i<16;i++){ const f=i/15, y=gy-60-f*Math.max(colH-60,0), w=10+f*(20+r.vei*14); c.fillStyle=`rgba(80,80,80,${0.8-f*0.35})`; c.beginPath(); c.arc(cx+Math.sin(T*1.5+i)*5,y,w*0.6,0,TAU); c.fill(); }
    if(r.vei>=4&&grow>0.8){ c.fillStyle='rgba(80,80,80,0.4)'; c.beginPath(); c.ellipse(cx+80+r.vei*12,gy-colH,60+r.vei*16,16,0,0,TAU); c.fill(); }
    // airliner at cruise height (≈ 11 km): flies on, or turns away if ash reaches it
    const yc=gy-11*kmY, blocked=PH[r.vei]*grow>=10, ph=fin?0.7:(T*0.12)%1, px=620-ph*480, turn=blocked&&px<380;
    const ax=turn?380+(380-px)*0.2:px, ay=turn?yc-(380-px)*0.5:yc; c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(ax-18,ay); c.lineTo(ax+18,ay-4); c.lineTo(ax+18,ay+4); c.closePath(); c.fill(); c.fillRect(ax-2,ay-10,6,20);
    label(c,blocked?tx('c.reroute'):tx('c.cruise'),clamp(ax,120,560),ay-26,blocked?THEME.force:THEME.ink,12);
    // volume panel: how many Great Pyramids of ash and rock
    c.fillStyle=THEME.panel; rr(c,652,150,296,330,12); c.fill(); c.font='800 13px '+CF; c.textAlign='left';
    for(let v=0;v<=8;v++){ const y=460-v*34; c.fillStyle=v===r.vei?THEME.force:THEME.ink; c.fillText('VEI '+v+'  '+PLUME[v],666,y,130); c.fillStyle=v===r.vei?THEME.force:THEME.muted; c.fillText(tx(OFTEN[v]),800,y,140); }
    RO.push(tx('p.vei')+': '+fmt(r.vei)+' · '+tx('v.plume')+' '+PLUME[r.vei],tx('v.V')+': '+(r.vei?'> '+pw(Math.log10(r.Vmin))+' m³':'< 10⁴ m³'),tx('v.pyr')+': '+(r.vei?'> '+fmt(r.pyr):'< 0.01'));
  } else { // hazards
    sky(c,W,H,'#90caf9','#e3f2fd'); const gy=400, cx=200, hgt=clamp(Math.tan(r.slope*Math.PI/180)*260,50,250);
    c.fillStyle='#8bc34a'; c.fillRect(0,gy,W,140); c.fillStyle='#4fc3f7'; c.beginPath(); c.moveTo(260,gy+30); c.quadraticCurveTo(500,gy+70,960,gy+50); c.lineTo(960,gy+80); c.quadraticCurveTo(500,gy+100,260,gy+50); c.fill();
    const half=cone(c,cx,gy,hgt,r.slope,'#795548'), top=gy-hgt, ph=fin?1:((T*0.2)%1), reach=clamp(40+r.vei*45,40,420);
    // ash cloud drifting downwind
    if(r.vei>=1){ for(let i=0;i<10;i++){ const f=i/10, x=cx+f*reach*1.6*ph+20, y=top-30-r.vei*12+Math.sin(i+T)*6; c.fillStyle='rgba(90,90,90,0.45)'; c.beginPath(); c.arc(x,y,14+r.vei*3,0,TAU); c.fill(); } }
    // pyroclastic flow (hot cloud) on the slope, lava flow for runny magma, lahar (mudflow) down the river
    if(r.style==='plin'||r.style==='vulc'||r.style==='dome'){ const L=reach*0.6*ph; c.fillStyle='rgba(120,100,90,0.8)'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(cx+half*0.3+L*i/6,gy-10-hgt*0.3*(1-i/6),12+i*2,0,TAU); c.fill(); } }
    else { const L=clamp(half*1.4*ph,10,half*1.4); c.strokeStyle='#ff5722'; c.lineWidth=7; c.beginPath(); c.moveTo(cx,top+4); c.lineTo(cx+L*0.7,top+4+L*0.7*hgt/half); c.stroke(); }
    const lah=260+clamp(r.vei/8,0.1,1)*600*ph; c.fillStyle='#795548'; c.beginPath(); c.ellipse(lah,gy+55,40,10,0,0,TAU); c.fill(); label(c,tx('c.lahar'),clamp(lah,300,600),gy+95,THEME.ink,12);
    // farm village on the river and a safe hill
    [700,750].forEach(x=>{ c.fillStyle='#ffcc80'; c.fillRect(x-16,gy-26,32,26); c.fillStyle='#c62828'; c.beginPath(); c.moveTo(x-20,gy-26); c.lineTo(x,gy-44); c.lineTo(x+20,gy-26); c.fill(); });
    label(c,tx('c.village'),725,gy-62,THEME.ink,12); c.fillStyle='#558b2f'; c.beginPath(); c.ellipse(880,gy,90,70,0,Math.PI,TAU); c.fill(); person(c,860,gy-66,0.45,'#263238'); person(c,885,gy-64,0.45,'#263238');
    label(c,tx('c.safe'),880,gy-110,THEME.good,12); arrow(c,770,gy-10,830,gy-50,THEME.good,null,4);
    const fl=r.style==='plin'||r.style==='vulc'||r.style==='dome'; label(c,tx(fl?'c.pyro':'c.lava'),clamp(cx+half*0.5,120,520),gy-hgt*0.45,fl?THEME.force:THEME.fric,12);
    if(r.vei>=1) label(c,tx('c.ash'),clamp(cx+reach*0.8,140,500),clamp(top-r.vei*12+10,150,380),THEME.ink,12);
    RO.push(tx('p.vei')+': '+fmt(r.vei)+' · '+tx('st.'+r.style),tx('c.ro1'),tx('c.ro2'),tx('c.ro3'));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const Tk=fmt(r.T+273);
  const cur={from:true,q:tx('q1',{S:fmt(r.S),g:fmt(r.g,1)}),steps:[`T ≈ 1200 − 16 × (${fmt(r.S)} − 48) = ${fmt(r.T)} °C = ${Tk} K`,tx('s1b',{g:fmt(r.g,1),m:fmt(r.g*10,0),n:fmt(r.n,2)}),
    `V = nRT ÷ P = ${fmt(r.n,2)} × 8.314 × ${Tk} ÷ 101 325 = ${fmt(r.Vg,3)} m³`,tx('s1d',{V:fmt(r.Vg,3),x:fmt(r.ratio)})],ans:tx('a1',{T:fmt(r.T),x:fmt(r.ratio)})};
  const v2=pick([3,4,5,6]), V2=10**(v2+4); const q2={q:tx('q2',{v:v2}),steps:[tx('s2a',{v:v2,V:pw(v2+4)}),`${pw(v2+4)} ÷ 2.6 × 10⁶ ≈ ${fmt(V2/PYR)}`],ans:tx('a2',{V:pw(v2+4),n:fmt(V2/PYR)})};
  const g3=pick([1,2,4,6]), T3=pick([800,1000,1200]), n3=g3*10/18, V3=n3*RG*(T3+273)/P0;
  const q3={q:tx('q3',{g:g3,T:T3}),steps:[`n = ${g3*10} g ÷ 18 g/mol = ${fmt(n3,2)} mol`,`V = ${fmt(n3,2)} × 8.314 × ${T3+273} ÷ 101 325 = ${fmt(V3,3)} m³`,tx('s3c',{x:fmt(V3*RHO)})],ans:tx('a3',{V:fmt(V3*1000,0),x:fmt(V3*RHO)})};
  const D=pick([15,20,30,45]), v4=pick([20,30,60]); const q4={q:tx('q4',{D,v:v4}),steps:[`t = ${D} km ÷ ${v4} km/h = ${fmt(D/v4,2)} h`,`${fmt(D/v4,2)} × 60 = ${fmt(D/v4*60,0)} min`,tx('s4c')],ans:tx('a4',{m:fmt(D/v4*60,0)})};
  return [cur,q2,q3,q4];
},
// "60% silica" → SiO₂; "4% gas" / "4% water" → dissolved gas; "VEI 5" → explosivity index
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const b=raw.slice(0,n.at);
    if(/\bvei\s*(of\s*)?[-=]?\s*$/.test(b)){ setP('vei',n.v); n.kind='used'; return; }
    const o=owner(raw,n); if(o){ setP(o,n.v); n.kind='used'; } }); },
tests:[
  ["en","sticky or runny magma in the magma chamber: silica 58% and 3% dissolved gas","magma",{"S":58,"g":3}],
  ["en","shield volcano vs composite volcano: basalt with 49% silica","types",{"S":49}],
  ["en","volcanic explosivity index VEI 6: how high does the ash column reach for planes?","vei",{"vei":6}],
  ["en","volcano hazard map: lahar and pyroclastic flow near a farm village, VEI 3","hazards",{"vei":3}],
  ["en","now double the vei","hazards",{"vei":6}],
  ["en","cinder cone and stratovolcano eruption types with 70% silica and 5% water","types",{"S":70,"g":5}]
],
i18n:{
 en:{
  "name":"Volcanoes: Magma, Eruption Types & Hazards",
  "fsub":"SiO<sub>2</sub> = silica in the magma (%), η = viscosity (how sticky), dissolved gas (% water by mass) expands as V = nRT ÷ P at the surface; VEI = volcanic explosivity index, erupted volume > 10^(VEI+4) m³ from VEI 2",
  "idea":"A volcano is an opening where magma (molten rock with dissolved gas) reaches the surface. Two things decide how it erupts: how sticky the magma is and how much gas it holds. Runny, low-silica basalt lets gas bubble out gently, so lava flows and fountains build wide shield volcanoes. Sticky, silica-rich magma traps the gas until it bursts, blasting out ash and pumice and building steep composite volcanoes. The explosivity index (VEI) grows by 10 times in erupted volume per step.",
  "p.S":"silica (SiO₂) in magma","p.g":"dissolved gas (water)","p.vei":"explosivity index (VEI)",
  "ex.magma":"🍯 Magma: sticky or runny? (kitchen test)","ex.types":"🌋 Volcano shapes & eruption types","ex.vei":"✈️ Explosivity, ash columns & flights","ex.hazards":"🏡 Hazard map & staying safe near a village",
  "v.T":"magma temperature","v.eta":"viscosity (rough)","v.ratio":"gas expands to (× magma volume)","v.style":"likely eruption style","v.V":"erupted volume","v.plume":"ash column","v.often":"how often worldwide","v.pyr":"Great Pyramids of material",
  "st.haw":"Hawaiian: lava fountains & flows","st.strom":"Strombolian: bursts of lava","st.vulc":"Vulcanian: ash blasts","st.plin":"Plinian: huge ash column","st.dome":"lava dome grows",
  "sh.shield":"shield volcano (gentle slopes)","sh.comp":"composite volcano (steep, layered)",
  "f.0":"all the time","f.1":"about daily","f.2":"every 2 weeks","f.3":"every 3 months","f.4":"every 18 months","f.5":"about every 12 years","f.6":"every 50–100 years","f.7":"every 500–1000 years","f.8":"rarer than 1 in 50 000 years",
  "t1":"Magma with {S}% silica is about {T} °C with a viscosity near {e} Pa·s. Its {g}% dissolved water would expand to about {x} times the magma's volume at the surface, so expect: {st}. A VEI {v} eruption sends ash about {pl} high.",
  "t2.magma":"Why silica matters: silica links into chains and networks in the melt, so silica-rich magma is cooler and far stickier. Gas bubbles cannot rise and escape; pressure builds until the magma shatters into ash. In runny basalt the bubbles simply rise and pop.",
  "t3.magma":"Ask: shake a bottle of soda and open it, then try the same with thick honey with bubbles in it. Which releases its gas gently, and which would 'explode' if the gas could not escape?",
  "t4.magma":"Silica sorts magmas: basalt (about 50%) like at Kīlauea in Hawaii and the Deccan Traps in India; andesite (about 60%) like in the Andes; rhyolite (about 70%+) like at Yellowstone. See The Rock Cycle for the rocks they cool into.",
  "t2.types":"Shape follows the magma: runny basalt flows far before it cools, building broad shield volcanoes with slopes of a few degrees (Mauna Loa). Sticky magma and ash pile up near the vent in layers, building steep composite volcanoes (Mount Fuji). Small cinder cones are heaps of lava bits thrown from one vent.",
  "t3.types":"Ask: on the slider, which silica gives a gentle shield and which a steep cone? Why would a volcano change its eruption style if it lost much of its gas?",
  "t4.types":"Most volcanoes sit at plate boundaries (the Pacific Ring of Fire) or over hotspots like Hawaii and Iceland. India's only active volcano is Barren Island in the Andaman Sea. See Plate Tectonics.",
  "t2.vei":"The VEI counts erupted volume: each step is about 10 times more material, and the ash column rises higher. Columns above about 10 km reach airliner cruising height, so flights are re-routed: volcanic ash can melt inside jet engines.",
  "t3.vei":"Ask: if VEI 4 eruptions happen about every 18 months but VEI 6 only every 50–100 years, why do scientists still plan for the big ones?",
  "t4.vei":"Real examples: Kīlauea's lava flows are VEI 0–1; Eyjafjallajökull (Iceland, 2010) was VEI 4 and closed much of Europe's airspace; Mount St. Helens (USA, 1980) was VEI 5; Pinatubo (Philippines, 1991) was VEI 6 and cooled Earth by about 0.5 °C for a year.",
  "t2.hazards":"Hazards spread differently: lava flows are slow and usually walkable away from; pyroclastic flows are hot clouds of gas and ash racing downhill, so the only protection is to leave before they start; lahars are mudflows that rush down river valleys; ash falls far downwind.",
  "t3.hazards":"Ask: the village is downstream on the river. Why is a nearby hill safer than staying in the valley during a lahar warning?",
  "t4.hazards":"What to do: know the local hazard map, follow official evacuation orders right away, move to high ground away from river valleys, cover your nose and mouth with a mask in ash fall, and clear heavy ash from roofs. Volcano observatories watch earthquakes, gas and ground swelling to give warnings.",
  "q1":"On the board: magma with {S}% silica holds {g}% dissolved water. Estimate its temperature and how many times its own volume the water vapour fills at the surface (1 kg of magma, magma density 2500 kg/m³).",
  "s1b":"water in 1 kg of magma = {g}% = {m} g; n = {m} ÷ 18 = {n} mol","s1d":"1 kg of magma fills 1 ÷ 2500 = 0.0004 m³, so {V} ÷ 0.0004 = {x}","a1":"about {T} °C; the gas fills about {x} times the magma's volume",
  "q2":"An eruption has VEI {v}. What is its smallest erupted volume, and how many Great Pyramids of Giza (2.6 million m³ each) would that fill?",
  "s2a":"VEI {v} → volume > 10^({v}+4) = {V} m³","a2":"> {V} m³, about {n} pyramids",
  "q3":"1 kg of magma at {T} °C holds {g}% water. What volume does the water vapour fill at the surface (P = 101 325 Pa)?",
  "s3c":"compared with 0.0004 m³ of magma: about {x} times bigger","a3":"about {V} litres ({x} × the magma)",
  "q4":"A lahar starts on a volcano and races down a river valley at {v} km/h. A farm village is {D} km downstream. How many minutes does the village have to reach high ground?",
  "s4c":"so the village must move to high ground at the first warning","a4":"about {m} min",
  "c.chamber":"magma chamber","c.bub":"gas bubbles","c.press":"gas pressure","c.water":"water","c.honey":"honey","c.pb":"peanut butter","c.pitch":"pitch (tar)","c.this":"this magma ≈ {e} Pa·s","c.vis":"viscosity (Pa·s)",
  "c.slope":"slope ≈ {a}°","c.k1":"Hawaiian: lava fountains","c.k2":"Strombolian: lava bursts","c.k3":"Vulcanian: ash blasts","c.k4":"Plinian: ash column","c.k5":"lava dome","c.rule":"more silica → stickier","c.rule2":"more gas → more explosive",
  "c.cruise":"airliner at 11 km","c.reroute":"ash at 11 km: flight re-routed",
  "c.lahar":"lahar (mudflow)","c.village":"farm village","c.safe":"high ground","c.pyro":"pyroclastic flow","c.lava":"lava flow","c.ash":"ash fall downwind",
  "c.ro1":"follow evacuation orders","c.ro2":"go uphill, away from valleys","c.ro3":"mask on in ash fall"
 }
},
kw:{
  en:{law:["volcano","volcanoes","volcanic","eruption","erupt","magma","lava","silica","viscosity","shield volcano","composite volcano","stratovolcano","cinder cone","pyroclastic","lahar","explosivity","ash column","volcanic ash","hotspot"],
    ex:{magma:["magma viscosity","viscosity of magma","viscous magma","sticky","runny","silica","magma chamber","dissolved gas"],types:["shield volcano","composite volcano","stratovolcano","cinder cone","eruption type","types of eruption","types of volcano","hawaiian","strombolian","plinian","volcano shape"],
      vei:["explosivity","ash column","ash cloud","eruption column","volcanic plume","flights"],hazards:["hazard map","lahar","pyroclastic","evacuat","farm village","mudflow","volcano safety"]},
    param:{S:["silica"],g:["gas"],vei:["vei"]},
    vo:["volcanoes","types of volcano","volcano types","shield volcano","composite volcano","stratovolcano","cinder cone","explosivity","magma viscosity","viscosity of magma","silica","pyroclastic","lahar","eruption type","types of eruption","plinian","strombolian","ash column","volcanic ash","volcano hazard"]}
}
});
})(window.TB);
