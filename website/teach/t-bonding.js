// Ionic & Covalent Bonding — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='bonding', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.b1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const M=pick([['Na',1,'1'],['Mg',2,'2'],['Al',3,'13']]);
  return {q:tx('gb.bq',{m:M[0]}),steps:[tx('gb.bs1',{m:M[0],g:M[2]}),tx('gb.bs2')],ans:tx('gb.ba',{n:M[1]})}; })()]; }
const WJ='⁠';   // invisible word joiner: keeps "NaCl" from reading as an English word in the language checks
// compounds on the board: formula, ionic?, atom A (metal / central atom), atom B, electrons moved (ionic) or shared pairs, lone pairs on A, melting point °C, polar molecule
const C=[['Na'+WJ+'Cl',1,'Na','Cl',1,0,801,0],['Mg'+WJ+'O',1,'Mg','O',2,0,2852,0],['Ca'+WJ+'Cl₂',1,'Ca','Cl',2,0,772,0],['H₂O',0,'O','H',2,2,0,1],
  ['CH₄',0,'C','H',4,0,-182,0],['CO₂',0,'C','O',4,0,-78,0],['NH₃',0,'N','H',3,1,-78,1],['N₂',0,'N','N',3,1,-210,0],['H'+WJ+'Cl',0,'Cl','H',1,3,-114,1],['HF',0,'F','H',1,3,-84,1]];
// dipole moment μ (D, gas phase), bond length (pm) of a diatomic, and whether its molecules can hydrogen-bond (H on N, O or F)
const DM=[9.0,null,null,1.85,0,0,1.47,0,1.03,1.82], BL=[236,null,null,null,null,null,null,110,127,92], HB=[0,0,0,1,0,0,1,0,0,1];
const pci=i=>BL[i]&&DM[i]?DM[i]/(4.8*BL[i]/100)*100:null;
const F=C.map(c=>c[0]), IONS=['Na⁺ + Cl⁻','Mg²⁺ + O²⁻','Ca²⁺ + 2Cl⁻'];
const EN={H:2.20,C:2.55,N:3.04,O:3.44,F:3.98,Na:0.93,Mg:1.31,Cl:3.16,K:0.82,Ca:1.00,Li:0.98,Al:1.61,Br:2.96,I:2.66};
const VAL={Na:1,Mg:2,Ca:2,Cl:7,O:6,H:1,C:4,N:5};
// covalent layouts: terminal atoms [symbol, angle°, bond order], lone pairs on the centre (angles°), lone pairs on each terminal atom
const LAY={8:[[['H',180,1]],[0,90,270],0],9:[[['H',180,1]],[0,90,270],0],3:[[['H',140,1],['H',40,1]],[230,310],0],4:[[['H',0,1],['H',90,1],['H',180,1],['H',270,1]],[],0],5:[[['O',0,2],['O',180,2]],[],2],6:[[['H',180,1],['H',0,1],['H',90,1]],[270],0],7:[[['N',0,3]],[180],1]};
const kind=d=>d>1.7?'i':d>=0.4?'p':'n';
const name=i=>tx('nms').split('|')[i]||F[i];
TB.topic({
id:ID, subj:'chem', ord:10,
hint:[],
route:[{re:'\\b(ionic|covalent|bond|bonds|bonding|dot[- ]and[- ]cross|octet|lone pairs?|shared pairs?)\\b', kw:'bw', s:4},{re:'percentage ionic|ionic character|dipole moment of (hcl|hf|h2o|nh3|hydrogen|water|ammonia)|hydrogen chloride|cloruro de hidrógeno|carácter iónico|हाइड्रोजन क्लोराइड|హైడ్రోజన్ క్లోరైడ్|ஹைட்ரஜன் குளோரைடு|ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್', s:4}],
formula:'M → M⁺ + e⁻  ·  A• + ×B → A•×B',
params:{ cmp:{l:'p.cmp',choice:F} },
examples:[
  {id:'salt',set:{cmp:F[0]}},
  {id:'water',set:{cmp:'H₂O'}},
  {id:'gas',set:{cmp:'CH₄'}},
  {id:'soda',set:{cmp:'CO₂'}},
  {id:'ice',set:{cmp:'H₂O'}},
  {id:'hcl',set:{cmp:'H'+WJ+'Cl'}}
],
calc(p){ const i=Math.max(0,F.indexOf(p.cmp)), c=C[i], d=Math.abs(EN[c[2]]-EN[c[3]]); return {i,c,d,k:c[1]?'i':(d>=0.4?'p':'n')}; },
vals(p,r){ const c=r.c, v=[[tx('v.cmp'),name(r.i)+' ('+c[0]+')'],[tx('v.type'),tx('ty.'+r.k)],[tx('v.den'),'|'+fmt(EN[c[2]],2)+' − '+fmt(EN[c[3]],2)+'| = '+fmt(r.d,2)]];
  if(c[1]) v.push([tx('v.tr'),c[4]+' e⁻ → '+IONS[r.i]]); else v.push([tx('v.sh'),String(c[4])],[tx('v.lp',{A:c[2]}),String(c[5])]);
  v.push([tx('v.mp'),c[6]+' °C'],[tx('v.cond'),tx(c[1]?'cd.i':'cd.c')]);
  v.push([tx('v.dm'),DM[r.i]==null?'—':fmt(DM[r.i],2)+' D'+(pci(r.i)?' · '+fmt(pci(r.i),0)+' % '+tx('v.pi'):'')],[tx('v.hb'),tx(HB[r.i]?'hb.y':'hb.n')]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const c=r.c, S=(k,v)=>tx('sw.'+k,v), el=x=>['Na','Mg','Ca','Cl','O','H','C','N','F'].includes(x)?S('el_'+x):x, A=el(c[2]), B=el(c[3]), d=fmt(r.d,2), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); element names are keys too ("sw.el_Na" …).
  const v={A:A.replace(/^./,x=>x.toUpperCase()),a:A,b:B,n:c[4],ions:IONS[r.i]};
  out.push(S('ex_'+(['salt','water','gas','soda','ice','hcl'].includes(ex.id)?ex.id:'salt'))+' '+S('board',{f:c[0],n:name(r.i)}));
  out.push(S('idea'));
  out.push(S((c[1]?'ionic':c[2]===c[3]?'same':'cov')+(c[4]>1?'N':'1'),v));
  out.push(S('pull',{a:A,b:B,ea:fmt(EN[c[2]],2),eb:fmt(EN[c[3]],2),d})+' '+S('k_'+r.k)+(r.k==='p'&&!c[1]&&!c[7]?' '+S('even'):''));
  out.push(ex.id==='ice'&&HB[r.i]?S('ice'):S(c[1]?'meltIon':HB[r.i]?'meltHB':'meltWeak',{mp:c[6]}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const c=r.c;
  return [c[1]?tx('t1i',{f:c[0],A:c[2],ea:fmt(EN[c[2]],2),n:c[4],B:c[3],eb:fmt(EN[c[3]],2),ions:IONS[r.i]}):tx('t1c',{f:c[0],n:c[4],l:c[5],A:c[2]}),
    tx('t2',{d:fmt(r.d,2),k:tx('k.'+r.k)})+(c[1]?'':' '+tx(c[7]?(r.i>=8?'mol.d':'mol.p'):'mol.n')),tx('t3',{mp:c[6]}),tx('t4.'+ex.id),
    DM[r.i]==null?tx('t5x',{f:c[0]}):pci(r.i)?tx('t5d',{f:c[0],m:fmt(DM[r.i],2),d:BL[r.i],pc:fmt(pci(r.i),0)}):tx(DM[r.i]>0?'t5p':'t5z',{f:c[0],m:fmt(DM[r.i],2)}),
    tx(HB[r.i]?'t6y':'t6n',{f:c[0],A:c[2]})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const cp=r.c, ph=t>=999?5.9:t%6, ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
  const dot=(x,y)=>{ c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); };
  const cross=(x,y)=>{ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(x-5,y-5); c.lineTo(x+5,y+5); c.moveTo(x+5,y-5); c.lineTo(x-5,y+5); c.stroke(); };
  const shell=(x,y,R,col,a)=>{ c.globalAlpha=a; c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.globalAlpha=1; };
  const sym=(s,x,y,col)=>{ c.fillStyle=col||THEME.ink; c.font='800 24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y); c.textBaseline='alphabetic'; };
  // the everyday object (top left)
  if(ex.id==='salt'){ c.fillStyle='#eceff1'; rr(c,40,40,46,70,10); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(40,34,46,12); c.fillStyle='#fff'; for(let k=0;k<6;k++) c.fillRect(52+(k%3)*8,120+((t*40+k*9)%30),4,4); }
  else if(ex.id==='water'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(40,40); c.lineTo(48,120); c.lineTo(92,120); c.lineTo(100,40); c.stroke(); c.fillStyle='rgba(57,160,255,0.6)'; c.fillRect(45,70+3*Math.sin(t*2),50,48-3*Math.sin(t*2)); }
  else if(ex.id==='gas'){ c.fillStyle='#616161'; c.fillRect(30,110,90,10); for(let k=0;k<5;k++){ const h=22+8*Math.sin(t*9+k*1.7); c.fillStyle='#42a5f5'; c.beginPath(); c.moveTo(40+k*17,110); c.quadraticCurveTo(46+k*17,110-h,52+k*17,110); c.fill(); } }
  else if(ex.id==='ice'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(40,40); c.lineTo(48,120); c.lineTo(92,120); c.lineTo(100,40); c.stroke(); c.fillStyle='rgba(57,160,255,0.5)'; c.fillRect(45,64,50,54);
    const by=56+3*Math.sin(t*2); c.fillStyle='rgba(225,245,255,0.95)'; rr(c,54,by,30,24,5); c.fill(); c.strokeStyle='#90caf9'; c.lineWidth=1.5; c.stroke(); }
  else if(ex.id==='hcl'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(50,124); c.lineTo(50,52); c.quadraticCurveTo(50,40,62,40); c.lineTo(80,40); c.quadraticCurveTo(92,40,92,52); c.lineTo(92,124); c.closePath(); c.stroke();
    c.fillStyle='rgba(200,230,140,0.35)'; c.fillRect(52,54,38,68); for(let k=0;k<5;k++){ const u=(t*0.4+k/5)%1; c.fillStyle='rgba(180,220,120,'+(0.8-0.6*u)+')'; c.beginPath(); c.arc(60+(k*7)%26,118-u*60,3,0,7); c.fill(); } }
  else { c.fillStyle='rgba(120,200,120,0.5)'; rr(c,50,40,40,84,10); c.fill(); c.fillStyle='#c62828'; c.fillRect(58,30,24,12); c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<6;k++){ const y=118-((t*50+k*15)%74); c.beginPath(); c.arc(60+(k%3)*10,y,3,0,7); c.fill(); } }
  if(cp[1]){
    // ionic: electrons (×) move from the metal to the non-metal, then the ions attract
    const s=ease((ph-1.5)/2), done=ph>=3.5, mx=190, my=300, R=72, nB=r.i===2?2:1, B=nB===2?[[440,205],[440,395]]:[[440,300]], nv=VAL[cp[2]], vb=VAL[cp[3]];
    const slot=j=>((j>>1)*90+((j&1)?14:-14)-90)*RAD;
    shell(mx,my,R,THEME.gold,done?0.25:1); sym(cp[2],mx,my,THEME.gold);
    B.forEach(([x,y])=>{ shell(x,y,R,THEME.vel,1); sym(cp[3],x,y,THEME.vel); for(let j=0;j<vb;j++){ const a=slot(j); dot(x+Math.cos(a)*R,y+Math.sin(a)*R); } });
    for(let k=0;k<nv;k++){ const a0=Math.PI+(k-(nv-1)/2)*0.5, sx=mx+Math.cos(a0+Math.PI)*R, sy=my+Math.sin(a0+Math.PI)*R, tb=B[nB===2?k:0], j=vb+(nB===2?0:k), at=slot(j);
      const tx2=tb[0]+Math.cos(at)*R, ty2=tb[1]+Math.sin(at)*R; cross(sx+(tx2-sx)*s,sy+(ty2-sy)*s-70*Math.sin(Math.PI*s)); }
    if(done){ const q=[ '+','2+','2+'][r.i], qb=['−','2−','−'][r.i];
      const br=(x,y,ch,col)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(x-R-8,y-R); c.lineTo(x-R-16,y-R); c.lineTo(x-R-16,y+R); c.lineTo(x-R-8,y+R); c.moveTo(x+R+8,y-R); c.lineTo(x+R+16,y-R); c.lineTo(x+R+16,y+R); c.lineTo(x+R+8,y+R); c.stroke(); label(c,ch,x+R+22,y-R,col,18); };
      br(mx,my,q,THEME.gold); B.forEach(([x,y])=>br(x,y,qb,THEME.vel));
      const pull=4*Math.sin(t*4); B.forEach(([x,y])=>{ arrow(c,mx+R+30+pull,my+(y-my)*0.3,x-R-30-pull,y-(y-my)*0.3,THEME.force,null,3); });
      label(c,tx('c.attr'),315,B.length===2?300:250,THEME.force,14); }
    label(c,tx('c.tr',{n:cp[4]}),315,470,THEME.gold,16);
  } else {
    // covalent: atoms come together and share pairs (one • from the centre atom, one × from the other atom)
    const L=LAY[r.i], cx=r.i===7?250:310, cy=300, Rc=62, app=ease(ph/2);
    L[0].forEach(([s2,deg,ord])=>{ const Rt=s2==='H'?40:58, d=Rc+Rt-32+130*(1-app), a=deg*RAD, x=cx+Math.cos(a)*d, y=cy+Math.sin(a)*d;
      shell(x,y,Rt,THEME.gold,0.9); sym(s2,x,y,THEME.gold);
      for(let k=0;k<L[2];k++){ const b=a+(L[2]===1?0:(k?0.9:-0.9)); const lx=x+Math.cos(b)*Rt, ly=y+Math.sin(b)*Rt, nx=-Math.sin(b)*7, ny=Math.cos(b)*7; cross(lx+nx,ly+ny); cross(lx-nx,ly-ny); } });
    shell(cx,cy,Rc,THEME.vel,0.9); sym(cp[2],cx,cy,THEME.vel);
    L[0].forEach(([s2,deg,ord])=>{ const Rt=s2==='H'?40:58, d=Rc+Rt-32+130*(1-app), a=deg*RAD, m=(Rc+(d-Rt))/2+2*Math.sin(t*3), px=-Math.sin(a), py=Math.cos(a);
      for(let k=0;k<ord;k++){ const o=(k-(ord-1)/2)*16, x=cx+Math.cos(a)*m+px*o, y=cy+Math.sin(a)*m+py*o; dot(x-Math.cos(a)*6,y-Math.sin(a)*6); cross(x+Math.cos(a)*6,y+Math.sin(a)*6); } });
    L[1].forEach(deg=>{ const a=deg*RAD, x=cx+Math.cos(a)*Rc, y=cy+Math.sin(a)*Rc, nx=-Math.sin(a)*7, ny=Math.cos(a)*7; dot(x+nx,y+ny); dot(x-nx,y-ny); });
    if(cp[7]&&app>0.99){ label(c,'δ−',cx,cy-Rc-26,THEME.force,15); L[0].forEach(([s2,deg])=>{ const a=deg*RAD, d=Rc+44-34+44+20; label(c,'δ+',cx+Math.cos(a)*d,cy+Math.sin(a)*d,THEME.good,14); }); }
    if(HB[r.i]&&app>0.99){ L[0].forEach(([s2,deg])=>{ if(s2!=='H') return; const a=deg*RAD, nx=cx+Math.cos(a)*(Rc+140), ny=cy+Math.sin(a)*(Rc+140); if(ny>445) return;
        c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([6,6]); c.lineDashOffset=-t*20; c.beginPath(); c.moveTo(cx+Math.cos(a)*(Rc+88),cy+Math.sin(a)*(Rc+88)); c.lineTo(nx-Math.cos(a)*20,ny-Math.sin(a)*20); c.stroke(); c.setLineDash([]); c.lineDashOffset=0;
        c.globalAlpha=0.55; c.fillStyle=THEME.panel; c.beginPath(); c.arc(nx,ny,20,0,7); c.fill(); c.globalAlpha=1; sym(cp[2],nx,ny,THEME.vel); });
      label(c,tx('c.hb'),cx-200,cy-110,THEME.good,14); }
    label(c,tx('c.sh',{n:cp[4],l:cp[5]}),315,470,THEME.vel,16);
  }
  label(c,cp[0]+' · '+name(r.i),315,510,THEME.ink,17);
  // properties panel
  const px=600, pw=340; c.fillStyle=THEME.panel; rr(c,px-8,28,pw+14,410,12); c.fill();
  label(c,tx('ty.'+r.k),px+pw/2,58,r.k==='i'?THEME.force:r.k==='p'?THEME.gold:THEME.good,18);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.den'),px+6,112,pw-118);
  const X=d=>px+10+(pw-20)*clamp(d/3.3,0,1), sy=128, e=ease(ph/1.5);
  [[0,0.4,'rgba(61,220,151,0.7)'],[0.4,1.7,'rgba(255,201,77,0.7)'],[1.7,3.3,'rgba(255,95,168,0.7)']].forEach(([a,b,col])=>{ c.fillStyle=col; c.fillRect(X(a),sy,X(b)-X(a),14); });
  label(c,tx('c.np'),X(0.2)+20,sy+34,THEME.good,12); label(c,tx('c.pc'),X(1.05),sy+56,THEME.gold,12); label(c,tx('c.io'),X(2.5),sy+34,THEME.force,12);
  const mxk=X(r.d*e); c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(mxk,sy-2); c.lineTo(mxk-8,sy-14); c.lineTo(mxk+8,sy-14); c.closePath(); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='right'; c.fillText('ΔEN = '+fmt(r.d,2),px+pw-6,112);
  // melting point on a −273…3000 °C line
  c.textAlign='left'; c.font='800 14px '+CF; c.fillText(tx('c.mp'),px+6,232,pw-12);
  const M=v=>px+10+(pw-20)*clamp((v+273)/3273,0,1); c.fillStyle=THEME.grid; c.fillRect(M(-273),244,M(3000)-M(-273),12);
  const g=c.createLinearGradient(M(-273),0,M(3000),0); g.addColorStop(0,'#64b5f6'); g.addColorStop(1,'#ff7043'); c.fillStyle=g; c.fillRect(M(-273),244,(M(cp[6])-M(-273))*e,12);
  label(c,cp[6]+' °C',clamp(M(cp[6]),px+40,px+pw-40),276,THEME.fric,15);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left';
  c.fillText((cp[1]?'⚡ ':'✗ ')+tx(cp[1]?'cd.i':'cd.c'),px+6,330,pw-12);
  c.fillText(cp[1]?IONS[r.i]:tx('mol.'+(cp[7]?(r.i>=8?'d':'p'):'n')),px+6,362,pw-12);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText('• '+tx('c.dot',{A:cp[1]?cp[3]:cp[2]})+'   × '+tx('c.cross',{B:cp[1]?cp[2]:cp[3]}),px+6,410,pw-12);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r){ const cp=r.c;
  const cur={from:true,q:tx('q1',{f:cp[0],nm:name(r.i)}),steps:[tx('s1a',{A:cp[2],ea:fmt(EN[cp[2]],2),B:cp[3],eb:fmt(EN[cp[3]],2),d:fmt(r.d,2)}),
    cp[1]?tx('s1i',{A:cp[2],n:cp[4],ions:IONS[r.i]}):tx('s1c',{n:cp[4],l:cp[5],A:cp[2]})],ans:cp[1]?tx('a.i',{n:cp[4]}):tx('a.c',{n:cp[4],l:cp[5],A:cp[2]})};
  const I2=pick([['Na'+WJ+'F','Na',1,1,'Na⁺ + F⁻'],['K'+WJ+'Cl','K',1,1,'K⁺ + Cl⁻'],['Mg'+WJ+'Cl₂','Mg',2,2,'Mg²⁺ + 2Cl⁻'],['Ca'+WJ+'O','Ca',2,2,'Ca²⁺ + O²⁻'],['Li₂O','Li',1,1,'2Li⁺ + O²⁻'],['Al'+WJ+'F₃','Al',13,3,'Al³⁺ + 3F⁻']]);
  const q2={q:tx('q2',{f:I2[0],M:I2[1]}),steps:[tx('s2a',{M:I2[1],g:I2[2],v:I2[3]}),tx('s2b',{ions:I2[4]})],ans:`${I2[3]} e⁻ · ${I2[4]}`};
  const C3=pick([['H₂O','O',6,2,2,2],['NH₃','N',5,3,3,1],['CH₄','C',4,4,4,0],['H'+WJ+'Cl','Cl',7,1,1,3],['CO₂','C',4,4,4,0],['N₂','N',5,3,3,1],['H₂S','S',6,2,2,2]]);
  const q3={q:tx('q3',{f:C3[0],X:C3[1]}),steps:[tx('s3a',{X:C3[1],v:C3[2],need:C3[3]}),tx('s3b',{s:C3[4],le:C3[2]-C3[4],l:C3[5]})],ans:tx('a3',{s:C3[4],l:C3[5]})};
  const P4=pick([['Na','Cl'],['H','Cl'],['C','H'],['H','O'],['K','F'],['Mg','O'],['N','H'],['Cl','Cl'],['O','O']]), d4=Math.abs(EN[P4[0]]-EN[P4[1]]);
  const q4={q:tx('q4',{A:P4[0],ea:fmt(EN[P4[0]],2),B:P4[1],eb:fmt(EN[P4[1]],2)}),steps:[`ΔEN = |${fmt(EN[P4[0]],2)} − ${fmt(EN[P4[1]],2)}| = ${fmt(d4,2)}`,tx('s4b')],ans:tx('k.'+kind(d4))};
  // percentage ionic character from the dipole moment: % = μ ÷ (4.8 × d in Å) × 100
  const [f5,m5,d5]=pick([['H'+WJ+'Cl',1.03,127],['H'+WJ+'Br',0.79,141],['HI',0.38,161],['HF',1.82,92]]), p5=m5/(4.8*d5/100)*100;
  const q5={q:tx('q5',{f:f5,m:fmt(m5,2),d:d5}),steps:[tx('s5a',{d:d5,A:fmt(d5/100,2),i:fmt(4.8*d5/100,2)}),`% = ${fmt(m5,2)} ÷ ${fmt(4.8*d5/100,2)} × 100 = ${fmt(p5,1)} %`],ans:`≈ ${fmt(p5,0)} %`};
  // hydrogen bonding and boiling points
  const sw6=pr=>rint(0,1)?[pr[2],pr[3],pr[0],pr[1]]:pr;
  const [a6,ta6,b6,tb6]=sw6(pick([['H₂O',100,'H₂S',-60],['HF',20,'H'+WJ+'Cl',-85],['NH₃',-33,'PH₃',-88],['C₂H₅'+WJ+'OH',78,'CH₃'+WJ+'O'+WJ+'CH₃',-24]]));
  const hi6=ta6>tb6?a6:b6, lo6=hi6===a6?b6:a6;
  const q6={q:tx('q6',{A:a6,B:b6}),steps:[tx('s6a',{H:hi6,L:lo6}),tx('s6b')],ans:tx('a6',{H:hi6,t:Math.max(ta6,tb6),L:lo6,u:Math.min(ta6,tb6)})};
  // net dipole: symmetric shapes cancel
  const [z7,p7,m7]=pick([['CO₂','H₂O',1.85],['BF₃','NH₃',1.47],['C'+WJ+'Cl₄','CH'+WJ+'Cl₃',1.04],['CH₄','CH₃'+WJ+'Cl',1.87]]);
  const q7={q:tx('q7',{A:z7,B:p7}),steps:[tx('s7a',{A:z7}),tx('s7b',{B:p7,m:fmt(m7,2)})],ans:tx('a7',{A:z7,B:p7,m:fmt(m7,2)})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const S=[['hcl',8],['hf',9],['cacl2',2],['mgo',1],['nh3',6],['co2',5],['ch4',4],['n2',7],['nacl',0],['h2o',3]].find(([g])=>x.has(q,KW[g]));
  if(S) setP('cmp',F[S[1]],tx('p.cmp')+': '+name(S[1])+' ('+F[S[1]]+')'); },
tests:[
  ["en","ionic bonding in table salt, NaCl","salt",{"cmp":"Na⁠Cl"}],
  ["en","covalent bonds in water H2O","water",{"cmp":"H₂O"}],
  ["en","methane in cooking gas: dot and cross diagram","gas",{"cmp":"CH₄"}],
  ["en","CO2 in fizzy drinks: double covalent bonds","soda",{"cmp":"CO₂"}],
  ["en","ionic bond in magnesium oxide","soda",{"cmp":"Mg⁠O"}],
  ["es","enlace iónico en la sal de mesa","salt",{"cmp":"Na⁠Cl"}],
  ["es","enlace covalente en el agua","water",{"cmp":"H₂O"}],
  ["hi","साधारण नमक में आयनिक आबंध","salt",{"cmp":"Na⁠Cl"}],
  ["hi","पानी में सहसंयोजी आबंध","water",{"cmp":"H₂O"}],
  ["te","మీథేన్ లో సమయోజనీయ బంధం","gas",{"cmp":"CH₄"}],
  ["te","ఉప్పులో అయానిక బంధం","salt",{"cmp":"Na⁠Cl"}],
  ["ta","நீரில் சகப்பிணைப்பு","water",{"cmp":"H₂O"}],
  ["ta","குளிர்பானத்தில் கார்பன் டை ஆக்சைடு பிணைப்பு","soda",{"cmp":"CO₂"}],
  ["kn","ಅಡುಗೆ ಉಪ್ಪಿನಲ್ಲಿ ಅಯಾನಿಕ ಬಂಧ","salt",{"cmp":"Na⁠Cl"}],
  ["kn","ಮೀಥೇನ್‌ನಲ್ಲಿ ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ","gas",{"cmp":"CH₄"}],
  ["en","hydrogen bonding in ice: why ice floats on water","ice",{"cmp":"H₂O"}],
  ["en","hydrogen bonding between HF molecules","ice",{"cmp":"HF"}],
  ["en","dipole moment of hydrogen chloride and its percentage ionic character","hcl",{"cmp":"H⁠Cl"}],
  ["es","enlaces de hidrógeno en el hielo: por qué flota","ice",{"cmp":"H₂O"}],
  ["es","momento dipolar del cloruro de hidrógeno","hcl",{"cmp":"H⁠Cl"}],
  ["hi","बर्फ में हाइड्रोजन आबंध","ice",{"cmp":"H₂O"}],
  ["hi","हाइड्रोजन क्लोराइड का द्विध्रुव आघूर्ण","hcl",{"cmp":"H⁠Cl"}],
  ["te","మంచులో హైడ్రోజన్ బంధాలు","ice",{"cmp":"H₂O"}],
  ["te","హైడ్రోజన్ క్లోరైడ్ ద్విధ్రువ భ్రామకం","hcl",{"cmp":"H⁠Cl"}],
  ["ta","பனிக்கட்டியில் ஹைட்ரஜன் பிணைப்பு","ice",{"cmp":"H₂O"}],
  ["ta","ஹைட்ரஜன் குளோரைடு இருமுனை திருப்புத்திறன்","hcl",{"cmp":"H⁠Cl"}],
  ["kn","ಮಂಜುಗಡ್ಡೆಯಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಬಂಧ","ice",{"cmp":"H₂O"}],
  ["kn","ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ","hcl",{"cmp":"H⁠Cl"}]
],
i18n:{
 en:{
   "sw.ex_salt":"Table salt sits on the kitchen table.","sw.ex_water":"Think of a glass of water.","sw.ex_gas":"Cooking gas burns in the stove.","sw.ex_soda":"A fizzy drink is full of gas bubbles.","sw.ex_ice":"Ice cubes float in a cold drink.","sw.ex_hcl":"Hydrogen chloride is a gas used in the lab.","sw.board":"On the board: {f}, {n}.","sw.el_Na":"sodium","sw.el_Mg":"magnesium","sw.el_Ca":"calcium","sw.el_Cl":"chlorine","sw.el_O":"oxygen","sw.el_H":"hydrogen","sw.el_C":"carbon","sw.el_N":"nitrogen","sw.el_F":"fluorine","sw.idea":"Atoms join (<b>bond</b>) to get a full outer layer of electrons: 8, or 2 for hydrogen. They can <b>give</b> electrons away, or <b>share</b> them.","sw.ionic1":"{A} is a metal and {b} a non-metal, so {a} <b>gives</b> {n} electron to {b}. Both become charged atoms (ions), {ions}, which stick together like magnets: an <b>ionic bond</b>.","sw.ionicN":"{A} is a metal and {b} a non-metal, so {a} <b>gives</b> {n} electrons to {b}. Both become charged atoms (ions), {ions}, which stick together like magnets: an <b>ionic bond</b>.","sw.same1":"Both atoms are {a}, a non-metal, so they <b>share</b> electrons: {n} shared pair. This is a <b>covalent bond</b>.","sw.sameN":"Both atoms are {a}, a non-metal, so they <b>share</b> electrons: {n} shared pairs. This is a <b>covalent bond</b>.","sw.cov1":"{A} and {b} are both non-metals, so they <b>share</b> electrons: {n} shared pair. This is a <b>covalent bond</b>.","sw.covN":"{A} and {b} are both non-metals, so they <b>share</b> electrons: {n} shared pairs. This is a <b>covalent bond</b>.","sw.pull":"How hard each atom pulls on electrons: {a} {ea}, {b} {eb}. The difference is {d}.","sw.k_i":"Above 1.7, one atom takes the electrons completely: ionic.","sw.k_p":"Between 0.4 and 1.7, they share unevenly, like an unfair tug-of-war: <b>polar</b>.","sw.k_n":"Below 0.4, they share fairly: non-polar.","sw.even":"But the molecule is evenly shaped, so the pulls cancel out overall.","sw.ice":"Water molecules also stick to each other by <b>hydrogen bonds</b>. In ice these hold the molecules in an open cage, so ice is lighter than water and floats.","sw.meltIon":"It melts at {mp} °C: each ion pulls hard on all its neighbours, so it is very hard to melt.","sw.meltHB":"It melts at {mp} °C: its molecules stick together by hydrogen bonds, so it melts higher than similar small molecules.","sw.meltWeak":"It melts at {mp} °C: its molecules hardly pull on each other, so it melts easily.","sw.try":"Try it: pick another compound and watch whether the electrons jump across (ionic) or are shared (covalent).",
  "gb.b1":"Metallic bonding: metal atoms release their outer electrons into a shared 'sea'; the positive ions sit in a lattice held by that sea. Free electrons carry current and let layers slide, so metals conduct, shine and bend, while ionic crystals shatter.",
  "gb.bq":"How many electrons does each {m} atom give to the 'sea of electrons', and why does a {m} wire bend instead of shattering?",
  "gb.bs1":"{m} is in group {g}: count its outer (valence) electrons",
  "gb.bs2":"The cations can slide past each other while the electron sea keeps holding them",
  "gb.ba":"{n} electron(s) per atom; layers slide without breaking the bond",
  "mol.d":"The molecule is polar: the shared pair is pulled to one end.",
  "ex.ice":"🧊 Ice floats: hydrogen bonds in water",
  "ex.hcl":"🧪 Hydrogen chloride: a polar bond (dipole moment)",
  "t4.ice":"In ice every water molecule is held by four hydrogen bonds in an open, cage-like network, so ice is less dense than water and floats: lakes freeze from the top and fish survive below.",
  "t4.hcl":"In H–Cl the shared pair sits nearer chlorine (δ−), leaving hydrogen δ+. The measured dipole moment, 1.03 D, shows the bond is only about 17 % ionic: a polar covalent bond.",
  "v.dm":"dipole moment μ",
  "v.pi":"ionic",
  "v.hb":"hydrogen bonding",
  "hb.y":"yes",
  "hb.n":"no",
  "c.hb":"hydrogen bonds",
  "t5x":"{f} is an ionic lattice, not separate molecules, so it has no single molecular dipole moment: each ion carries a full charge.",
  "t5d":"Dipole moment μ = charge × distance: {f} has μ = {m} D and bond length {d} pm. A fully ionic bond would give 4.8 D for every Å, so this bond is about {pc} % ionic (percentage ionic character).",
  "t5p":"{f} has a dipole moment μ = {m} D: because of its shape, its bond dipoles do not cancel.",
  "t5z":"{f}: μ = {m} D. Its bonds may be polar, but the symmetric shape makes the bond dipoles cancel.",
  "t6y":"Hydrogen bonding: in {f}, H is joined to small, very electronegative {A}, so each δ+ H is attracted to a lone pair on a neighbouring molecule. These H-bonds (about 10–40 kJ/mol) raise the boiling point and make ice an open, light solid.",
  "t6n":"No hydrogen bonding in {f}: an H-bond needs H joined to N, O or F. Only weaker van der Waals forces act between its molecules (ionic solids have ionic attraction instead).",
  "q5":"{f} has a dipole moment of {m} D and a bond length of {d} pm. What is its percentage ionic character? (one electron charge across 1 Å gives 4.8 D)",
  "s5a":"If fully ionic: μ = 4.8 × {A} Å ({d} pm) = {i} D",
  "q6":"Which has the higher boiling point, {A} or {B}, and why?",
  "s6a":"{H} can form hydrogen bonds (H joined to N, O or F); {L} cannot",
  "s6b":"Extra energy is needed to break the hydrogen bonds, so the boiling point is higher",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"Which of {A} and {B} has a zero dipole moment, and why?",
  "s7a":"{A} is symmetric: its equal bond dipoles point in opposite directions and cancel",
  "s7b":"{B} is not symmetric (a lone pair or a different atom), so its dipoles add: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ given · e⁻ shared",
  "name":"Ionic & Covalent Bonding",
  "fsub":"ionic: a metal gives electrons to a non-metal · covalent: non-metals share electron pairs · ΔEN = electronegativity difference",
  "idea":"Atoms bond to reach a full outer shell (8 electrons; 2 for hydrogen). A metal and a non-metal transfer electrons and form ions held together by attraction; two non-metals share pairs of electrons.",
  "p.cmp":"compound",
  "ex.salt":"🧂 Table salt","ex.water":"💧 Water","ex.gas":"🔥 Methane in cooking gas","ex.soda":"🥤 CO₂ in fizzy drinks",
  "nms":"table salt (sodium chloride)|magnesium oxide|calcium chloride|water|methane (cooking gas)|carbon dioxide|ammonia|nitrogen gas|hydrogen chloride|hydrogen fluoride",
  "v.cmp":"compound","v.type":"bond type","v.den":"electronegativity difference ΔEN","v.tr":"electrons transferred","v.sh":"shared pairs","v.lp":"lone pairs on {A}","v.mp":"melting point","v.cond":"electricity",
  "ty.i":"ionic bond","ty.p":"covalent bond (polar)","ty.n":"covalent bond (non-polar)","k.i":"ionic","k.p":"polar covalent","k.n":"non-polar covalent",
  "cd.i":"conducts when molten or dissolved","cd.c":"does not conduct (no ions)",
  "mol.p":"The molecule is polar overall (bent shape).","mol.n":"The molecule is non-polar overall (symmetric shape).",
  "t1i":"{f}: {A} (a metal, EN {ea}) gives {n} e⁻ to {B} (a non-metal, EN {eb}). Both get full outer shells and become ions: {ions}.",
  "t1c":"{f}: the atoms are non-metals, so they share electrons: shared pairs {n}, lone pairs on {A} {l}. Each atom reaches a full outer shell (H: 2, the others: 8).",
  "t2":"ΔEN = {d}: {k}.",
  "t3":"Ask: why does salt melt at 801 °C but methane at −182 °C? (In salt every ion pulls on its neighbours in a giant lattice; methane molecules attract each other only weakly.) On the board: {mp} °C.",
  "t4.salt":"A salt crystal is a lattice of Na⁺ and Cl⁻ ions. Solid salt does not conduct, but salt water does because the ions can move (a teacher demo with a low-voltage cell and a bulb).",
  "t4.water":"Water is a bent, polar molecule: O is slightly negative (δ−) and the H atoms slightly positive (δ+). That is why water dissolves salt and sugar so well.",
  "t4.gas":"Methane (piped natural gas) has four C–H covalent bonds; LPG cylinders hold propane and butane, which are covalent too. Burning breaks these bonds and makes CO₂ and H₂O.",
  "t4.soda":"CO₂ has two C=O double bonds. Under pressure it dissolves in fizzy drinks; when the bottle is opened the pressure drops and bubbles escape.",
  "c.den":"ΔEN (electronegativity difference)","c.np":"non-polar","c.pc":"polar covalent","c.io":"ionic","c.mp":"melting point","c.attr":"attraction",
  "c.tr":"{n} e⁻ transferred","c.sh":"shared pairs: {n} · lone pairs: {l}","c.dot":"electron of {A}","c.cross":"electron of {B}",
  "q1":"On the board: {f}, {nm}. Is the bonding ionic or covalent, and how many electrons are transferred or shared?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} is a metal and gives {n} e⁻ to the non-metal: ionic bond, ions {ions}.",
  "s1c":"Both are non-metals and share electrons: shared pairs {n}, lone pairs on {A} {l}.",
  "a.i":"ionic; {n} e⁻ transferred","a.c":"covalent; shared pairs: {n}, lone pairs on {A}: {l}",
  "q2":"In {f}, how many electrons does each {M} atom lose, and which ions form?",
  "s2a":"{M} is in group {g}; outer electrons: {v}.","s2b":"It gives them to the non-metal and gets a full shell: {ions}",
  "q3":"In {f}, how many shared pairs and lone pairs does {X} have?",
  "s3a":"{X} has {v} outer electrons and needs {need} more to reach 8.","s3b":"It forms {s} shared pairs; its other {le} electrons stay as {l} lone pairs.",
  "a3":"shared pairs: {s}, lone pairs: {l}",
  "q4":"Electronegativity: {A} = {ea}, {B} = {eb}. Is the {A}–{B} bond ionic, polar covalent or non-polar covalent?",
  "s4b":"Rough guide: ΔEN below 0.4 non-polar, 0.4 to 1.7 polar covalent, above 1.7 ionic."
 },
 es:{
   "sw.ex_salt":"La sal de mesa está en la mesa de la cocina.","sw.ex_water":"Piensa en un vaso de agua.","sw.ex_gas":"El gas de cocina arde en la estufa.","sw.ex_soda":"Un refresco con gas está lleno de burbujas.","sw.ex_ice":"Los cubitos de hielo flotan en una bebida fría.","sw.ex_hcl":"El cloruro de hidrógeno es un gas que se usa en el laboratorio.","sw.board":"En la pizarra: {f}, {n}.","sw.el_Na":"sodio","sw.el_Mg":"magnesio","sw.el_Ca":"calcio","sw.el_Cl":"cloro","sw.el_O":"oxígeno","sw.el_H":"hidrógeno","sw.el_C":"carbono","sw.el_N":"nitrógeno","sw.el_F":"flúor","sw.idea":"Los átomos se unen (<b>enlace</b>) para tener completa su capa exterior de electrones: 8, o 2 en el hidrógeno. Pueden <b>dar</b> electrones o <b>compartirlos</b>.","sw.ionic1":"{A} es un metal y {b} un no metal, así que el {a} <b>da</b> {n} electrón al {b}. Los dos se vuelven átomos con carga (iones), {ions}, que se pegan como imanes: un <b>enlace iónico</b>.","sw.ionicN":"{A} es un metal y {b} un no metal, así que el {a} <b>da</b> {n} electrones al {b}. Los dos se vuelven átomos con carga (iones), {ions}, que se pegan como imanes: un <b>enlace iónico</b>.","sw.same1":"Los dos átomos son de {a}, un no metal, así que <b>comparten</b> electrones: {n} par compartido. Es un <b>enlace covalente</b>.","sw.sameN":"Los dos átomos son de {a}, un no metal, así que <b>comparten</b> electrones: {n} pares compartidos. Es un <b>enlace covalente</b>.","sw.cov1":"{A} y {b} son no metales, así que <b>comparten</b> electrones: {n} par compartido. Es un <b>enlace covalente</b>.","sw.covN":"{A} y {b} son no metales, así que <b>comparten</b> electrones: {n} pares compartidos. Es un <b>enlace covalente</b>.","sw.pull":"Cuánto tira cada átomo de los electrones: {a} {ea}, {b} {eb}. La diferencia es {d}.","sw.k_i":"Por encima de 1.7, un átomo se queda con los electrones del todo: iónico.","sw.k_p":"Entre 0.4 y 1.7, comparten de forma desigual, como una cuerda tirada con ventaja: <b>polar</b>.","sw.k_n":"Por debajo de 0.4, comparten por igual: apolar.","sw.even":"Pero la molécula tiene una forma pareja, así que los tirones se anulan en total.","sw.ice":"Las moléculas de agua también se pegan entre sí con <b>puentes de hidrógeno</b>. En el hielo forman una jaula abierta, así que el hielo es más ligero que el agua y flota.","sw.meltIon":"Se funde a {mp} °C: cada ion tira con fuerza de todos sus vecinos, así que cuesta mucho fundirlo.","sw.meltHB":"Se funde a {mp} °C: sus moléculas se pegan con puentes de hidrógeno, así que se funde a más temperatura que otras moléculas pequeñas parecidas.","sw.meltWeak":"Se funde a {mp} °C: sus moléculas apenas tiran unas de otras, así que se funde con facilidad.","sw.try":"Pruébalo: elige otro compuesto y mira si los electrones saltan de un átomo a otro (iónico) o se comparten (covalente).",
  "gb.b1":"Enlace metálico: los átomos metálicos ceden sus electrones externos a un «mar» compartido; los iones positivos forman una red unida por ese mar. Los electrones libres conducen la corriente y dejan que las capas se deslicen: los metales conducen, brillan y se doblan, mientras que los cristales iónicos se rompen.",
  "gb.bq":"¿Cuántos electrones aporta cada átomo de {m} al «mar de electrones» y por qué un alambre de {m} se dobla en vez de romperse?",
  "gb.bs1":"{m} está en el grupo {g}: cuenta sus electrones externos (de valencia)",
  "gb.bs2":"Los cationes pueden deslizarse unos sobre otros mientras el mar de electrones los sigue uniendo",
  "gb.ba":"{n} electrón(es) por átomo; las capas se deslizan sin romper el enlace",
  "mol.d":"La molécula es polar: el par compartido se desplaza hacia un extremo.",
  "ex.ice":"🧊 El hielo flota: enlaces de hidrógeno en el agua",
  "ex.hcl":"🧪 Cloruro de hidrógeno: un enlace polar (momento dipolar)",
  "t4.ice":"En el hielo cada molécula de agua está unida por cuatro enlaces de hidrógeno en una red abierta, como una jaula; por eso el hielo es menos denso que el agua y flota: los lagos se congelan por arriba y los peces sobreviven debajo.",
  "t4.hcl":"En H–Cl el par compartido está más cerca del cloro (δ−) y el hidrógeno queda δ+. El momento dipolar medido, 1,03 D, muestra que el enlace es solo un 17 % iónico: un enlace covalente polar.",
  "v.dm":"momento dipolar μ",
  "v.pi":"iónico",
  "v.hb":"enlace de hidrógeno",
  "hb.y":"sí",
  "hb.n":"no hay",
  "c.hb":"enlaces de hidrógeno",
  "t5x":"{f} es una red iónica, no moléculas separadas, así que no tiene un único momento dipolar molecular: cada ion lleva una carga completa.",
  "t5d":"Momento dipolar μ = carga × distancia: {f} tiene μ = {m} D y longitud de enlace {d} pm. Un enlace totalmente iónico daría 4,8 D por cada Å, así que este enlace es iónico en un {pc} % (porcentaje de carácter iónico).",
  "t5p":"{f} tiene momento dipolar μ = {m} D: por su forma, los dipolos de enlace no se anulan.",
  "t5z":"{f}: μ = {m} D. Sus enlaces pueden ser polares, pero la forma simétrica hace que los dipolos se anulen.",
  "t6y":"Enlace de hidrógeno: en {f} el H está unido al {A}, pequeño y muy electronegativo, así que cada H δ+ es atraído por un par libre de una molécula vecina. Estos enlaces (unos 10–40 kJ/mol) elevan el punto de ebullición y hacen del hielo un sólido abierto y ligero.",
  "t6n":"En {f} no hay enlaces de hidrógeno: hace falta H unido a N, O o F. Entre sus moléculas solo actúan fuerzas de van der Waals, más débiles (los sólidos iónicos tienen atracción iónica).",
  "q5":"El {f} tiene un momento dipolar de {m} D y una longitud de enlace de {d} pm. ¿Cuál es su porcentaje de carácter iónico? (la carga de un electrón a 1 Å da 4,8 D)",
  "s5a":"Si fuera totalmente iónico: μ = 4,8 × {A} Å ({d} pm) = {i} D",
  "q6":"¿Cuál tiene mayor punto de ebullición, {A} o {B}, y por qué?",
  "s6a":"{H} puede formar enlaces de hidrógeno (H unido a N, O o F); {L} no",
  "s6b":"Hace falta energía extra para romper los enlaces de hidrógeno, así que hierve a mayor temperatura",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"¿Cuál de {A} y {B} tiene momento dipolar cero, y por qué?",
  "s7a":"{A} es simétrica: sus dipolos de enlace iguales apuntan en sentidos opuestos y se anulan",
  "s7b":"{B} no es simétrica (un par libre o un átomo distinto), así que sus dipolos se suman: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ cedidos · e⁻ compartidos",
  "name":"Enlace iónico y covalente",
  "fsub":"iónico: un metal cede electrones a un no metal · covalente: los no metales comparten pares de electrones · ΔEN = diferencia de electronegatividad",
  "idea":"Los átomos se enlazan para completar su capa externa (8 electrones; 2 en el hidrógeno). Un metal y un no metal transfieren electrones y forman iones que se atraen; dos no metales comparten pares de electrones.",
  "p.cmp":"compuesto",
  "ex.salt":"🧂 Sal de mesa","ex.water":"💧 Agua","ex.gas":"🔥 Metano del gas de cocina","ex.soda":"🥤 CO₂ en refrescos con gas",
  "nms":"sal de mesa (cloruro de sodio)|óxido de magnesio|cloruro de calcio|agua|metano (gas de cocina)|dióxido de carbono|amoníaco|nitrógeno gaseoso|cloruro de hidrógeno|fluoruro de hidrógeno",
  "v.cmp":"compuesto","v.type":"tipo de enlace","v.den":"diferencia de electronegatividad ΔEN","v.tr":"electrones transferidos","v.sh":"pares compartidos","v.lp":"pares libres en {A}","v.mp":"punto de fusión","v.cond":"electricidad",
  "ty.i":"enlace iónico","ty.p":"enlace covalente (polar)","ty.n":"enlace covalente (no polar)","k.i":"iónico","k.p":"covalente polar","k.n":"covalente no polar",
  "cd.i":"conduce fundido o disuelto","cd.c":"no conduce (no hay iones)",
  "mol.p":"La molécula es polar en conjunto (forma angular).","mol.n":"La molécula es no polar en conjunto (forma simétrica).",
  "t1i":"{f}: {A} (metal, EN {ea}) cede {n} e⁻ a {B} (no metal, EN {eb}). Ambos completan su capa externa y se vuelven iones: {ions}.",
  "t1c":"{f}: los átomos son no metales, así que comparten electrones: pares compartidos {n}, pares libres en {A} {l}. Cada átomo completa su capa externa (H: 2, los demás: 8).",
  "t2":"ΔEN = {d}: {k}.",
  "t3":"Pregunta: ¿por qué la sal se funde a 801 °C y el metano a −182 °C? (En la sal cada ion atrae a sus vecinos en una red gigante; las moléculas de metano se atraen muy poco.) En la pizarra: {mp} °C.",
  "t4.salt":"Un cristal de sal es una red de iones Na⁺ y Cl⁻. La sal sólida no conduce, pero el agua salada sí, porque los iones se pueden mover (demostración del docente con una pila de bajo voltaje y un foco).",
  "t4.water":"El agua es una molécula angular y polar: el O es algo negativo (δ−) y los H algo positivos (δ+). Por eso el agua disuelve tan bien la sal y el azúcar.",
  "t4.gas":"El metano (gas natural por tubería) tiene cuatro enlaces covalentes C–H; los cilindros de gas LP contienen propano y butano, también covalentes. Al quemarse se rompen estos enlaces y se forman CO₂ y H₂O.",
  "t4.soda":"El CO₂ tiene dos enlaces dobles C=O. Bajo presión se disuelve en los refrescos; al abrir la botella baja la presión y escapan las burbujas.",
  "c.den":"ΔEN (diferencia de electronegatividad)","c.np":"no polar","c.pc":"covalente polar","c.io":"iónico","c.mp":"punto de fusión","c.attr":"atracción",
  "c.tr":"{n} e⁻ transferidos","c.sh":"pares compartidos: {n} · pares libres: {l}","c.dot":"electrón de {A}","c.cross":"electrón de {B}",
  "q1":"En la pizarra: {f}, {nm}. ¿El enlace es iónico o covalente, y cuántos electrones se transfieren o se comparten?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} es un metal y cede {n} e⁻ al no metal: enlace iónico, iones {ions}.",
  "s1c":"Ambos son no metales y comparten electrones: pares compartidos {n}, pares libres en {A} {l}.",
  "a.i":"iónico; {n} e⁻ transferidos","a.c":"covalente; pares compartidos: {n}, pares libres en {A}: {l}",
  "q2":"En {f}, ¿cuántos electrones pierde cada átomo de {M} y qué iones se forman?",
  "s2a":"{M} está en el grupo {g}; electrones externos: {v}.","s2b":"Los cede al no metal y completa su capa: {ions}",
  "q3":"En {f}, ¿cuántos pares compartidos y pares libres tiene {X}?",
  "s3a":"{X} tiene {v} electrones externos y le faltan {need} para llegar a 8.","s3b":"Forma {s} pares compartidos; sus otros {le} electrones quedan como {l} pares libres.",
  "a3":"pares compartidos: {s}, pares libres: {l}",
  "q4":"Electronegatividad: {A} = {ea}, {B} = {eb}. ¿El enlace {A}–{B} es iónico, covalente polar o covalente no polar?",
  "s4b":"Guía aproximada: ΔEN menor que 0.4 no polar, de 0.4 a 1.7 covalente polar, mayor que 1.7 iónico."
 },
 hi:{
   "sw.ex_salt":"साधारण नमक रसोई की मेज़ पर रखा है।","sw.ex_water":"एक गिलास पानी के बारे में सोचो।","sw.ex_gas":"खाना पकाने की गैस चूल्हे में जलती है।","sw.ex_soda":"सोडा वाला पेय गैस के बुलबुलों से भरा है।","sw.ex_ice":"बर्फ़ के टुकड़े ठंडे पेय में तैरते हैं।","sw.ex_hcl":"हाइड्रोजन क्लोराइड प्रयोगशाला में उपयोग होने वाली गैस है।","sw.board":"बोर्ड पर: {f}, {n}।","sw.el_Na":"सोडियम","sw.el_Mg":"मैग्नीशियम","sw.el_Ca":"कैल्शियम","sw.el_Cl":"क्लोरीन","sw.el_O":"ऑक्सीजन","sw.el_H":"हाइड्रोजन","sw.el_C":"कार्बन","sw.el_N":"नाइट्रोजन","sw.el_F":"फ्लोरीन","sw.idea":"परमाणु इलेक्ट्रॉनों की पूरी बाहरी परत पाने के लिए जुड़ते हैं (<b>बंध</b>): 8, या हाइड्रोजन के लिए 2। वे इलेक्ट्रॉन <b>दे</b> सकते हैं, या <b>साझा</b> कर सकते हैं।","sw.ionic1":"{A} धातु है और {b} अधातु, इसलिए {a} {n} इलेक्ट्रॉन {b} को <b>देता</b> है। दोनों आवेशित परमाणु (आयन) बन जाते हैं, {ions}, जो चुंबकों की तरह चिपक जाते हैं: <b>आयनिक बंध</b>।","sw.ionicN":"{A} धातु है और {b} अधातु, इसलिए {a} {n} इलेक्ट्रॉन {b} को <b>देता</b> है। दोनों आवेशित परमाणु (आयन) बन जाते हैं, {ions}, जो चुंबकों की तरह चिपक जाते हैं: <b>आयनिक बंध</b>।","sw.same1":"दोनों परमाणु {a} के हैं, जो अधातु है, इसलिए वे इलेक्ट्रॉन <b>साझा</b> करते हैं: {n} साझा युग्म। यह <b>सहसंयोजी बंध</b> है।","sw.sameN":"दोनों परमाणु {a} के हैं, जो अधातु है, इसलिए वे इलेक्ट्रॉन <b>साझा</b> करते हैं: {n} साझा युग्म। यह <b>सहसंयोजी बंध</b> है।","sw.cov1":"{A} और {b} दोनों अधातु हैं, इसलिए वे इलेक्ट्रॉन <b>साझा</b> करते हैं: {n} साझा युग्म। यह <b>सहसंयोजी बंध</b> है।","sw.covN":"{A} और {b} दोनों अधातु हैं, इसलिए वे इलेक्ट्रॉन <b>साझा</b> करते हैं: {n} साझा युग्म। यह <b>सहसंयोजी बंध</b> है।","sw.pull":"हर परमाणु इलेक्ट्रॉनों को कितनी ज़ोर से खींचता है: {a} {ea}, {b} {eb}। अंतर {d} है।","sw.k_i":"1.7 से ऊपर, एक परमाणु इलेक्ट्रॉन पूरी तरह ले लेता है: आयनिक।","sw.k_p":"0.4 और 1.7 के बीच, वे असमान रूप से साझा करते हैं, जैसे अनुचित रस्साकशी: <b>ध्रुवीय</b>।","sw.k_n":"0.4 से नीचे, वे बराबर साझा करते हैं: अध्रुवीय।","sw.even":"पर अणु का आकार संतुलित है, इसलिए कुल मिलाकर खिंचाव एक-दूसरे को रद्द कर देते हैं।","sw.ice":"पानी के अणु <b>हाइड्रोजन बंधों</b> से एक-दूसरे से चिपकते भी हैं। बर्फ़ में ये अणुओं को एक खुले पिंजरे में रखते हैं, इसलिए बर्फ़ पानी से हल्की है और तैरती है।","sw.meltIon":"यह {mp} °C पर पिघलता है: हर आयन अपने सभी पड़ोसियों को ज़ोर से खींचता है, इसलिए इसे पिघलाना बहुत कठिन है।","sw.meltHB":"यह {mp} °C पर पिघलता है: इसके अणु हाइड्रोजन बंधों से चिपकते हैं, इसलिए यह मिलते-जुलते छोटे अणुओं से ऊँचे तापमान पर पिघलता है।","sw.meltWeak":"यह {mp} °C पर पिघलता है: इसके अणु एक-दूसरे को मुश्किल से खींचते हैं, इसलिए यह आसानी से पिघलता है।","sw.try":"करके देखो: दूसरा यौगिक चुनो और देखो कि इलेक्ट्रॉन एक से दूसरे पर कूदते हैं (आयनिक) या साझा होते हैं (सहसंयोजी)।",
  "gb.b1":"धात्विक आबंधन: धातु परमाणु अपने बाहरी इलेक्ट्रॉन एक साझा 'सागर' में छोड़ देते हैं; धनायन जालक में रहते हैं जिसे यह सागर बाँधे रखता है। मुक्त इलेक्ट्रॉन धारा ले जाते हैं और परतों को खिसकने देते हैं, इसलिए धातुएँ चालक, चमकीली और आघातवर्धनीय होती हैं, जबकि आयनिक क्रिस्टल टूट जाते हैं।",
  "gb.bq":"{m} का हर परमाणु 'इलेक्ट्रॉन सागर' को कितने इलेक्ट्रॉन देता है, और {m} का तार टूटने के बजाय मुड़ता क्यों है?",
  "gb.bs1":"{m} समूह {g} में है: इसके बाहरी (संयोजकता) इलेक्ट्रॉन गिनिए",
  "gb.bs2":"धनायन एक-दूसरे पर खिसक सकते हैं जबकि इलेक्ट्रॉन सागर उन्हें बाँधे रखता है",
  "gb.ba":"प्रति परमाणु {n} इलेक्ट्रॉन; परतें आबंध तोड़े बिना खिसकती हैं",
  "mol.d":"अणु ध्रुवीय है: साझा युग्म एक सिरे की ओर खिंचा है।",
  "ex.ice":"🧊 बर्फ तैरती है: जल में हाइड्रोजन आबंध",
  "ex.hcl":"🧪 हाइड्रोजन क्लोराइड: ध्रुवीय आबंध (द्विध्रुव आघूर्ण)",
  "t4.ice":"बर्फ में हर जल अणु चार हाइड्रोजन आबंधों से एक खुले, पिंजरे जैसे जाल में बँधा होता है, इसलिए बर्फ जल से कम घनी होती है और तैरती है: झीलें ऊपर से जमती हैं और नीचे मछलियाँ जीवित रहती हैं।",
  "t4.hcl":"H–Cl में साझा युग्म क्लोरीन (δ−) के पास रहता है और हाइड्रोजन δ+ बनता है। मापा गया द्विध्रुव आघूर्ण, 1.03 D, बताता है कि आबंध केवल लगभग 17 % आयनिक है: ध्रुवीय सहसंयोजी आबंध।",
  "v.dm":"द्विध्रुव आघूर्ण μ",
  "v.pi":"आयनिक",
  "v.hb":"हाइड्रोजन आबंधन",
  "hb.y":"हाँ",
  "hb.n":"नहीं",
  "c.hb":"हाइड्रोजन आबंध",
  "t5x":"{f} एक आयनिक जालक है, अलग-अलग अणु नहीं, इसलिए इसका कोई एक आण्विक द्विध्रुव आघूर्ण नहीं: हर आयन पर पूरा आवेश है।",
  "t5d":"द्विध्रुव आघूर्ण μ = आवेश × दूरी: {f} का μ = {m} D और आबंध लंबाई {d} pm है। पूर्ण आयनिक आबंध हर Å पर 4.8 D देता, इसलिए यह आबंध लगभग {pc} % आयनिक है (प्रतिशत आयनिक लक्षण)।",
  "t5p":"{f} का द्विध्रुव आघूर्ण μ = {m} D है: अपनी आकृति के कारण इसके आबंध द्विध्रुव एक-दूसरे को निरस्त नहीं करते।",
  "t5z":"{f}: μ = {m} D। इसके आबंध ध्रुवीय हो सकते हैं, पर सममित आकृति के कारण आबंध द्विध्रुव एक-दूसरे को निरस्त कर देते हैं।",
  "t6y":"हाइड्रोजन आबंधन: {f} में H छोटे और अत्यधिक विद्युत ऋणात्मक {A} से जुड़ा है, इसलिए हर δ+ H पड़ोसी अणु के एकाकी युग्म की ओर आकर्षित होता है। ये H-आबंध (लगभग 10–40 kJ/मोल) क्वथनांक बढ़ाते हैं और बर्फ को खुला, हल्का ठोस बनाते हैं।",
  "t6n":"{f} में हाइड्रोजन आबंधन नहीं: इसके लिए H का N, O या F से जुड़ा होना ज़रूरी है। इसके अणुओं के बीच केवल दुर्बल वांडरवाल्स बल हैं (आयनिक ठोसों में आयनिक आकर्षण होता है)।",
  "q5":"{f} का द्विध्रुव आघूर्ण {m} D और आबंध लंबाई {d} pm है। इसका प्रतिशत आयनिक लक्षण कितना है? (1 Å पर एक इलेक्ट्रॉन आवेश = 4.8 D)",
  "s5a":"यदि पूर्ण आयनिक होता: μ = 4.8 × {A} Å ({d} pm) = {i} D",
  "q6":"{A} और {B} में किसका क्वथनांक अधिक है, और क्यों?",
  "s6a":"{H} हाइड्रोजन आबंध बना सकता है (H, N, O या F से जुड़ा); {L} नहीं",
  "s6b":"हाइड्रोजन आबंध तोड़ने के लिए अतिरिक्त ऊर्जा चाहिए, इसलिए क्वथनांक अधिक है",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"{A} और {B} में किसका द्विध्रुव आघूर्ण शून्य है, और क्यों?",
  "s7a":"{A} सममित है: इसके बराबर आबंध द्विध्रुव विपरीत दिशाओं में हैं और निरस्त हो जाते हैं",
  "s7b":"{B} सममित नहीं (एकाकी युग्म या भिन्न परमाणु), इसलिए द्विध्रुव जुड़ते हैं: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ देना · e⁻ साझा करना",
  "name":"आयनिक और सहसंयोजी आबंध",
  "fsub":"आयनिक: धातु अधातु को इलेक्ट्रॉन देती है · सहसंयोजी: अधातुएँ इलेक्ट्रॉन युग्म साझा करती हैं · ΔEN = विद्युत ऋणात्मकता का अंतर",
  "idea":"परमाणु अपना बाहरी कोश पूरा करने (8 इलेक्ट्रॉन; हाइड्रोजन के लिए 2) के लिए आबंध बनाते हैं। धातु और अधातु इलेक्ट्रॉन का स्थानांतरण करके आयन बनाते हैं जो आकर्षण से जुड़े रहते हैं; दो अधातुएँ इलेक्ट्रॉन युग्म साझा करती हैं।",
  "p.cmp":"यौगिक",
  "ex.salt":"🧂 साधारण नमक","ex.water":"💧 जल","ex.gas":"🔥 रसोई गैस में मेथेन","ex.soda":"🥤 ठंडे पेय में CO₂",
  "nms":"साधारण नमक (सोडियम क्लोराइड)|मैग्नीशियम ऑक्साइड|कैल्सियम क्लोराइड|जल|मेथेन (रसोई गैस)|कार्बन डाइऑक्साइड|अमोनिया|नाइट्रोजन गैस|हाइड्रोजन क्लोराइड|हाइड्रोजन फ्लुओराइड",
  "v.cmp":"यौगिक","v.type":"आबंध का प्रकार","v.den":"विद्युत ऋणात्मकता का अंतर ΔEN","v.tr":"स्थानांतरित इलेक्ट्रॉन","v.sh":"साझा युग्म","v.lp":"{A} पर एकाकी युग्म","v.mp":"गलनांक","v.cond":"विद्युत चालन",
  "ty.i":"आयनिक आबंध","ty.p":"सहसंयोजी आबंध (ध्रुवीय)","ty.n":"सहसंयोजी आबंध (अध्रुवीय)","k.i":"आयनिक","k.p":"ध्रुवीय सहसंयोजी","k.n":"अध्रुवीय सहसंयोजी",
  "cd.i":"पिघलने या घुलने पर चालन करता है","cd.c":"चालन नहीं करता (आयन नहीं)",
  "mol.p":"पूरा अणु ध्रुवीय है (मुड़ी आकृति)।","mol.n":"पूरा अणु अध्रुवीय है (सममित आकृति)।",
  "t1i":"{f}: {A} (धातु, EN {ea}) {B} (अधातु, EN {eb}) को {n} e⁻ देता है। दोनों के बाहरी कोश पूरे हो जाते हैं और वे आयन बनते हैं: {ions}।",
  "t1c":"{f}: परमाणु अधातु हैं, इसलिए वे इलेक्ट्रॉन साझा करते हैं: {n} साझा युग्म, {A} पर {l} एकाकी युग्म। हर परमाणु का बाहरी कोश पूरा होता है (H: 2, बाकी: 8)।",
  "t2":"ΔEN = {d}: {k}।",
  "t3":"पूछिए: नमक 801 °C पर पिघलता है पर मेथेन −182 °C पर, क्यों? (नमक में हर आयन विशाल जालक में अपने पड़ोसियों को खींचता है; मेथेन के अणु एक-दूसरे को बहुत कम आकर्षित करते हैं।) बोर्ड पर: {mp} °C।",
  "t4.salt":"नमक का क्रिस्टल Na⁺ और Cl⁻ आयनों का जालक है। ठोस नमक चालन नहीं करता, पर नमक का पानी करता है क्योंकि आयन चल सकते हैं (कम वोल्टता वाले सेल और बल्ब से शिक्षक प्रदर्शन)।",
  "t4.water":"जल का अणु मुड़ा हुआ और ध्रुवीय है: O थोड़ा ऋणात्मक (δ−) और H परमाणु थोड़े धनात्मक (δ+) हैं। इसीलिए जल नमक और चीनी को इतनी अच्छी तरह घोलता है।",
  "t4.gas":"मेथेन (पाइप वाली प्राकृतिक गैस) में चार C–H सहसंयोजी आबंध हैं; एलपीजी सिलेंडर में प्रोपेन और ब्यूटेन होते हैं, जो भी सहसंयोजी हैं। जलने पर ये आबंध टूटते हैं और CO₂ व H₂O बनते हैं।",
  "t4.soda":"CO₂ में दो C=O द्विआबंध हैं। दाब में यह ठंडे पेय में घुल जाती है; बोतल खोलने पर दाब घटता है और बुलबुले निकलते हैं।",
  "c.den":"ΔEN (विद्युत ऋणात्मकता का अंतर)","c.np":"अध्रुवीय","c.pc":"ध्रुवीय सहसंयोजी","c.io":"आयनिक","c.mp":"गलनांक","c.attr":"आकर्षण",
  "c.tr":"{n} e⁻ स्थानांतरित","c.sh":"{n} साझा युग्म · {l} एकाकी युग्म","c.dot":"{A} का इलेक्ट्रॉन","c.cross":"{B} का इलेक्ट्रॉन",
  "q1":"बोर्ड पर: {f}, {nm}। आबंध आयनिक है या सहसंयोजी, और कितने इलेक्ट्रॉन स्थानांतरित या साझा होते हैं?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} धातु है और अधातु को {n} e⁻ देता है: आयनिक आबंध, आयन {ions}।",
  "s1c":"दोनों अधातु हैं और इलेक्ट्रॉन साझा करते हैं: {n} साझा युग्म, {A} पर {l} एकाकी युग्म।",
  "a.i":"आयनिक; {n} e⁻ स्थानांतरित","a.c":"सहसंयोजी; {n} साझा युग्म, {A} पर {l} एकाकी युग्म",
  "q2":"{f} में {M} का हर परमाणु कितने इलेक्ट्रॉन खोता है, और कौन-से आयन बनते हैं?",
  "s2a":"{M} समूह {g} में है; बाहरी इलेक्ट्रॉन: {v}।","s2b":"वह इन्हें अधातु को देकर पूरा कोश पाता है: {ions}",
  "q3":"{f} में {X} के कितने साझा युग्म और कितने एकाकी युग्म हैं?",
  "s3a":"{X} के {v} बाहरी इलेक्ट्रॉन हैं और 8 तक पहुँचने के लिए {need} और चाहिए।","s3b":"वह {s} साझा युग्म बनाता है; उसके बाकी {le} इलेक्ट्रॉन {l} एकाकी युग्म के रूप में रहते हैं।",
  "a3":"साझा युग्म: {s}, एकाकी युग्म: {l}",
  "q4":"विद्युत ऋणात्मकता: {A} = {ea}, {B} = {eb}। {A}–{B} आबंध आयनिक है, ध्रुवीय सहसंयोजी या अध्रुवीय सहसंयोजी?",
  "s4b":"मोटा नियम: ΔEN 0.4 से कम अध्रुवीय, 0.4 से 1.7 ध्रुवीय सहसंयोजी, 1.7 से अधिक आयनिक।"
 },
 te:{
   "sw.ex_salt":"సాధారణ ఉప్పు వంటింటి బల్లపై ఉంది.","sw.ex_water":"ఒక గ్లాసు నీటి గురించి ఆలోచించు.","sw.ex_gas":"వంట గ్యాస్ పొయ్యిలో మండుతుంది.","sw.ex_soda":"సోడా పానీయం గ్యాస్ బుడగలతో నిండి ఉంటుంది.","sw.ex_ice":"మంచు ముక్కలు చల్లని పానీయంలో తేలుతాయి.","sw.ex_hcl":"హైడ్రోజన్ క్లోరైడ్ ప్రయోగశాలలో వాడే వాయువు.","sw.board":"బోర్డుపై: {f}, {n}.","sw.el_Na":"సోడియం","sw.el_Mg":"మెగ్నీషియం","sw.el_Ca":"కాల్షియం","sw.el_Cl":"క్లోరిన్","sw.el_O":"ఆక్సిజన్","sw.el_H":"హైడ్రోజన్","sw.el_C":"కార్బన్","sw.el_N":"నైట్రోజన్","sw.el_F":"ఫ్లోరిన్","sw.idea":"ఎలక్ట్రాన్‌ల బయటి పొర నిండటానికి పరమాణువులు కలుస్తాయి (<b>బంధం</b>): 8, హైడ్రోజన్‌కు 2. అవి ఎలక్ట్రాన్‌లను <b>ఇవ్వవచ్చు</b>, లేదా <b>పంచుకోవచ్చు</b>.","sw.ionic1":"{A} లోహం, {b} అలోహం, కాబట్టి {a} {n} ఎలక్ట్రాన్‌ను {b} కు <b>ఇస్తుంది</b>. రెండూ ఆవేశం ఉన్న పరమాణువులు (అయాన్‌లు) అవుతాయి, {ions}, ఇవి అయస్కాంతాల్లా అతుక్కుంటాయి: <b>అయానిక బంధం</b>.","sw.ionicN":"{A} లోహం, {b} అలోహం, కాబట్టి {a} {n} ఎలక్ట్రాన్‌లను {b} కు <b>ఇస్తుంది</b>. రెండూ ఆవేశం ఉన్న పరమాణువులు (అయాన్‌లు) అవుతాయి, {ions}, ఇవి అయస్కాంతాల్లా అతుక్కుంటాయి: <b>అయానిక బంధం</b>.","sw.same1":"రెండు పరమాణువులూ {a}, ఇది అలోహం, కాబట్టి అవి ఎలక్ట్రాన్‌లను <b>పంచుకుంటాయి</b>: {n} పంచుకున్న జత. ఇది <b>సమయోజనీయ బంధం</b>.","sw.sameN":"రెండు పరమాణువులూ {a}, ఇది అలోహం, కాబట్టి అవి ఎలక్ట్రాన్‌లను <b>పంచుకుంటాయి</b>: {n} పంచుకున్న జతలు. ఇది <b>సమయోజనీయ బంధం</b>.","sw.cov1":"{A}, {b} రెండూ అలోహాలు, కాబట్టి అవి ఎలక్ట్రాన్‌లను <b>పంచుకుంటాయి</b>: {n} పంచుకున్న జత. ఇది <b>సమయోజనీయ బంధం</b>.","sw.covN":"{A}, {b} రెండూ అలోహాలు, కాబట్టి అవి ఎలక్ట్రాన్‌లను <b>పంచుకుంటాయి</b>: {n} పంచుకున్న జతలు. ఇది <b>సమయోజనీయ బంధం</b>.","sw.pull":"ప్రతి పరమాణువు ఎలక్ట్రాన్‌లను ఎంత బలంగా లాగుతుంది: {a} {ea}, {b} {eb}. తేడా {d}.","sw.k_i":"1.7 కంటే ఎక్కువైతే, ఒక పరమాణువు ఎలక్ట్రాన్‌లను పూర్తిగా తీసుకుంటుంది: అయానిక.","sw.k_p":"0.4, 1.7 మధ్య అయితే, అవి అసమానంగా పంచుకుంటాయి, అన్యాయమైన తాడు లాగుడు ఆటలా: <b>ధ్రువ</b>.","sw.k_n":"0.4 కంటే తక్కువైతే, అవి సమానంగా పంచుకుంటాయి: ధ్రువం కాని.","sw.even":"కానీ అణువు ఆకారం సమతుల్యంగా ఉంది, కాబట్టి మొత్తంగా లాగుడులు ఒకదాన్నొకటి రద్దు చేసుకుంటాయి.","sw.ice":"నీటి అణువులు <b>హైడ్రోజన్ బంధాలతో</b> ఒకదానికొకటి అతుక్కుంటాయి కూడా. మంచులో ఇవి అణువులను ఒక ఖాళీ పంజరంలా పట్టి ఉంచుతాయి, కాబట్టి మంచు నీటి కంటే తేలికగా ఉండి తేలుతుంది.","sw.meltIon":"ఇది {mp} °C వద్ద కరుగుతుంది: ప్రతి అయాన్ తన పొరుగువాటన్నిటినీ బలంగా లాగుతుంది, కాబట్టి దీన్ని కరిగించడం చాలా కష్టం.","sw.meltHB":"ఇది {mp} °C వద్ద కరుగుతుంది: దీని అణువులు హైడ్రోజన్ బంధాలతో అతుక్కుంటాయి, కాబట్టి ఇలాంటి చిన్న అణువుల కంటే ఎక్కువ ఉష్ణోగ్రత వద్ద కరుగుతుంది.","sw.meltWeak":"ఇది {mp} °C వద్ద కరుగుతుంది: దీని అణువులు ఒకదాన్నొకటి దాదాపు లాగవు, కాబట్టి ఇది సులభంగా కరుగుతుంది.","sw.try":"ప్రయత్నించు: వేరే సమ్మేళనాన్ని ఎంచుకుని, ఎలక్ట్రాన్‌లు ఒకదాని నుంచి ఇంకోదానికి దూకుతాయా (అయానిక) లేక పంచుకోబడతాయా (సమయోజనీయ) చూడు.",
  "gb.b1":"లోహ బంధం: లోహ పరమాణువులు తమ బాహ్య ఎలక్ట్రాన్లను ఉమ్మడి 'సముద్రం'లోకి వదులుతాయి; ధన అయాన్లు ఆ సముద్రం పట్టుకున్న జాలకంలో ఉంటాయి. స్వేచ్ఛా ఎలక్ట్రాన్లు విద్యుత్‌ను మోసి పొరలు జారేలా చేస్తాయి, కాబట్టి లోహాలు వాహకాలు, మెరుస్తాయి, వంగుతాయి; అయానిక స్ఫటికాలు పగులుతాయి.",
  "gb.bq":"{m} ప్రతి పరమాణువు 'ఎలక్ట్రాన్ సముద్రానికి' ఎన్ని ఎలక్ట్రాన్లు ఇస్తుంది, {m} తీగ పగలకుండా ఎందుకు వంగుతుంది?",
  "gb.bs1":"{m} గ్రూపు {g} లో ఉంది: దాని బాహ్య (వేలన్సీ) ఎలక్ట్రాన్లు లెక్కించండి",
  "gb.bs2":"ఎలక్ట్రాన్ సముద్రం పట్టుకుని ఉండగానే కాటయాన్లు ఒకదానిపై ఒకటి జారగలవు",
  "gb.ba":"పరమాణువుకు {n} ఎలక్ట్రాన్(లు); బంధం తెగకుండా పొరలు జారుతాయి",
  "mol.d":"అణువు ధ్రువమైనది: పంచుకున్న జంట ఒక చివరకు లాగబడింది.",
  "ex.ice":"🧊 మంచు తేలుతుంది: నీటిలో హైడ్రోజన్ బంధాలు",
  "ex.hcl":"🧪 హైడ్రోజన్ క్లోరైడ్: ధ్రువ బంధం (ద్విధ్రువ భ్రామకం)",
  "t4.ice":"మంచులో ప్రతి నీటి అణువు నాలుగు హైడ్రోజన్ బంధాలతో ఒక ఖాళీ, పంజరం లాంటి జాలంలో పట్టి ఉంటుంది; అందుకే మంచు నీటి కంటే తక్కువ సాంద్రత కలిగి తేలుతుంది: సరస్సులు పైనుంచి గడ్డకడతాయి, కింద చేపలు బతుకుతాయి.",
  "t4.hcl":"H–Cl లో పంచుకున్న జంట క్లోరిన్ (δ−) దగ్గర ఉంటుంది, హైడ్రోజన్ δ+ అవుతుంది. కొలిచిన ద్విధ్రువ భ్రామకం 1.03 D, బంధం సుమారు 17 % మాత్రమే అయానికమని చూపుతుంది: ధ్రువ సమయోజనీయ బంధం.",
  "v.dm":"ద్విధ్రువ భ్రామకం μ",
  "v.pi":"అయానిక",
  "v.hb":"హైడ్రోజన్ బంధం",
  "hb.y":"ఉంది",
  "hb.n":"లేదు",
  "c.hb":"హైడ్రోజన్ బంధాలు",
  "t5x":"{f} అయానిక జాలకం, వేర్వేరు అణువులు కాదు, కాబట్టి దానికి ఒకే అణు ద్విధ్రువ భ్రామకం ఉండదు: ప్రతి అయాన్‌పై పూర్తి ఆవేశం ఉంటుంది.",
  "t5d":"ద్విధ్రువ భ్రామకం μ = ఆవేశం × దూరం: {f} కు μ = {m} D, బంధ దైర్ఘ్యం {d} pm. పూర్తి అయానిక బంధం ప్రతి Å కు 4.8 D ఇస్తుంది, కాబట్టి ఈ బంధం సుమారు {pc} % అయానికం (అయానిక స్వభావ శాతం).",
  "t5p":"{f} ద్విధ్రువ భ్రామకం μ = {m} D: దాని ఆకృతి వల్ల బంధ ద్విధ్రువాలు రద్దు కావు.",
  "t5z":"{f}: μ = {m} D. దాని బంధాలు ధ్రువమైనా, సౌష్ఠవ ఆకృతి వల్ల బంధ ద్విధ్రువాలు రద్దవుతాయి.",
  "t6y":"హైడ్రోజన్ బంధం: {f} లో H చిన్నదైన, అధిక విద్యుత్ రుణాత్మకత గల {A} తో కలిసి ఉంది, కాబట్టి ప్రతి δ+ H పక్క అణువులోని ఒంటరి జంట వైపు ఆకర్షితమవుతుంది. ఈ H-బంధాలు (సుమారు 10–40 kJ/మోల్) బాష్పీభవన స్థానాన్ని పెంచుతాయి, మంచును ఖాళీలున్న తేలికైన ఘనంగా చేస్తాయి.",
  "t6n":"{f} లో హైడ్రోజన్ బంధం లేదు: దానికి H, N, O లేదా F తో కలిసి ఉండాలి. దాని అణువుల మధ్య బలహీనమైన వాండర్ వాల్స్ బలాలు మాత్రమే ఉంటాయి (అయానిక ఘనాలలో అయానిక ఆకర్షణ ఉంటుంది).",
  "q5":"{f} ద్విధ్రువ భ్రామకం {m} D, బంధ దైర్ఘ్యం {d} pm. దాని అయానిక స్వభావ శాతం ఎంత? (1 Å దూరంలో ఒక ఎలక్ట్రాన్ ఆవేశం = 4.8 D)",
  "s5a":"పూర్తి అయానికమైతే: μ = 4.8 × {A} Å ({d} pm) = {i} D",
  "q6":"{A}, {B} లలో దేని బాష్పీభవన స్థానం ఎక్కువ, ఎందుకు?",
  "s6a":"{H} హైడ్రోజన్ బంధాలు ఏర్పరచగలదు (H, N, O లేదా F తో కలిసి ఉంది); {L} ఏర్పరచలేదు",
  "s6b":"హైడ్రోజన్ బంధాలను తెంచడానికి అదనపు శక్తి కావాలి, కాబట్టి బాష్పీభవన స్థానం ఎక్కువ",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"{A}, {B} లలో దేని ద్విధ్రువ భ్రామకం సున్నా, ఎందుకు?",
  "s7a":"{A} సౌష్ఠవమైనది: దాని సమాన బంధ ద్విధ్రువాలు వ్యతిరేక దిశలలో ఉండి రద్దవుతాయి",
  "s7b":"{B} సౌష్ఠవం కాదు (ఒంటరి జంట లేదా వేరే పరమాణువు), కాబట్టి ద్విధ్రువాలు కలుస్తాయి: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ ఇవ్వడం · e⁻ పంచుకోవడం",
  "name":"అయానిక, సమయోజనీయ బంధాలు",
  "fsub":"అయానిక: లోహం అలోహానికి ఎలక్ట్రాన్‌లను ఇస్తుంది · సమయోజనీయ: అలోహాలు ఎలక్ట్రాన్ జంటలను పంచుకుంటాయి · ΔEN = రుణ విద్యుదాత్మకత భేదం",
  "idea":"పరమాణువులు బాహ్య కక్ష్యను నింపుకోవడానికి (8 ఎలక్ట్రాన్‌లు; హైడ్రోజన్‌కు 2) బంధాలు ఏర్పరుస్తాయి. లోహం, అలోహం ఎలక్ట్రాన్‌లను బదిలీ చేసి ఆకర్షణతో కలిసి ఉండే అయాన్‌లుగా మారతాయి; రెండు అలోహాలు ఎలక్ట్రాన్ జంటలను పంచుకుంటాయి.",
  "p.cmp":"సమ్మేళనం",
  "ex.salt":"🧂 సాధారణ ఉప్పు","ex.water":"💧 నీరు","ex.gas":"🔥 వంట గ్యాస్‌లో మీథేన్","ex.soda":"🥤 శీతల పానీయాలలో CO₂",
  "nms":"సాధారణ ఉప్పు (సోడియం క్లోరైడ్)|మెగ్నీషియం ఆక్సైడ్|కాల్షియం క్లోరైడ్|నీరు|మీథేన్ (వంట గ్యాస్)|కార్బన్ డయాక్సైడ్|అమ్మోనియా|నైట్రోజన్ వాయువు|హైడ్రోజన్ క్లోరైడ్|హైడ్రోజన్ ఫ్లోరైడ్",
  "v.cmp":"సమ్మేళనం","v.type":"బంధ రకం","v.den":"రుణ విద్యుదాత్మకత భేదం ΔEN","v.tr":"బదిలీ అయిన ఎలక్ట్రాన్‌లు","v.sh":"పంచుకున్న జంటలు","v.lp":"{A} పై ఒంటరి జంటలు","v.mp":"ద్రవీభవన స్థానం","v.cond":"విద్యుత్ వాహకత",
  "ty.i":"అయానిక బంధం","ty.p":"సమయోజనీయ బంధం (ధ్రువ)","ty.n":"సమయోజనీయ బంధం (అధ్రువ)","k.i":"అయానిక","k.p":"ధ్రువ సమయోజనీయ","k.n":"అధ్రువ సమయోజనీయ",
  "cd.i":"కరిగినప్పుడు లేదా ద్రావణంలో వాహకం","cd.c":"వాహకం కాదు (అయాన్‌లు లేవు)",
  "mol.p":"మొత్తం అణువు ధ్రువ స్వభావం కలది (వంగిన ఆకారం).","mol.n":"మొత్తం అణువు అధ్రువం (సౌష్ఠవ ఆకారం).",
  "t1i":"{f}: {A} (లోహం, EN {ea}) {B} (అలోహం, EN {eb}) కు {n} e⁻ ఇస్తుంది. రెండింటి బాహ్య కక్ష్యలు నిండి అయాన్‌లుగా మారతాయి: {ions}.",
  "t1c":"{f}: పరమాణువులు అలోహాలు, కాబట్టి ఎలక్ట్రాన్‌లను పంచుకుంటాయి: {n} పంచుకున్న జంటలు, {A} పై {l} ఒంటరి జంటలు. ప్రతి పరమాణువు బాహ్య కక్ష్య నిండుతుంది (H: 2, మిగతావి: 8).",
  "t2":"ΔEN = {d}: {k}.",
  "t3":"అడగండి: ఉప్పు 801 °C వద్ద కరుగుతుంది కానీ మీథేన్ −182 °C వద్ద, ఎందుకు? (ఉప్పులో ప్రతి అయాన్ పెద్ద జాలకంలో పక్కవాటిని లాగుతుంది; మీథేన్ అణువులు ఒకదానినొకటి చాలా తక్కువగా ఆకర్షిస్తాయి.) బోర్డుపై: {mp} °C.",
  "t4.salt":"ఉప్పు స్ఫటికం Na⁺, Cl⁻ అయాన్‌ల జాలకం. ఘన ఉప్పు విద్యుత్‌ను ప్రసరింపజేయదు, కానీ ఉప్పు నీరు చేస్తుంది, ఎందుకంటే అయాన్‌లు కదలగలవు (తక్కువ వోల్టేజి ఘటం, బల్బుతో ఉపాధ్యాయ ప్రదర్శన).",
  "t4.water":"నీటి అణువు వంగిన, ధ్రువ అణువు: O కొద్దిగా రుణాత్మకం (δ−), H పరమాణువులు కొద్దిగా ధనాత్మకం (δ+). అందుకే నీరు ఉప్పు, చక్కెరలను బాగా కరిగిస్తుంది.",
  "t4.gas":"మీథేన్ (పైపు ద్వారా వచ్చే సహజ వాయువు) లో నాలుగు C–H సమయోజనీయ బంధాలు ఉంటాయి; ఎల్‌పీజీ సిలిండర్‌లలో ప్రొపేన్, బ్యూటేన్ ఉంటాయి, అవి కూడా సమయోజనీయమే. మండినప్పుడు ఈ బంధాలు తెగి CO₂, H₂O ఏర్పడతాయి.",
  "t4.soda":"CO₂ లో రెండు C=O ద్విబంధాలు ఉంటాయి. పీడనంలో అది శీతల పానీయాలలో కరుగుతుంది; సీసా తెరిస్తే పీడనం తగ్గి బుడగలు బయటకు వస్తాయి.",
  "c.den":"ΔEN (రుణ విద్యుదాత్మకత భేదం)","c.np":"అధ్రువ","c.pc":"ధ్రువ సమయోజనీయ","c.io":"అయానిక","c.mp":"ద్రవీభవన స్థానం","c.attr":"ఆకర్షణ",
  "c.tr":"{n} e⁻ బదిలీ","c.sh":"{n} పంచుకున్న జంటలు · {l} ఒంటరి జంటలు","c.dot":"{A} ఎలక్ట్రాన్","c.cross":"{B} ఎలక్ట్రాన్",
  "q1":"బోర్డుపై: {f}, {nm}. బంధం అయానికమా, సమయోజనీయమా? ఎన్ని ఎలక్ట్రాన్‌లు బదిలీ అవుతాయి లేదా పంచుకోబడతాయి?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} లోహం, అది అలోహానికి {n} e⁻ ఇస్తుంది: అయానిక బంధం, అయాన్‌లు {ions}.",
  "s1c":"రెండూ అలోహాలు, ఎలక్ట్రాన్‌లను పంచుకుంటాయి: {n} పంచుకున్న జంటలు, {A} పై {l} ఒంటరి జంటలు.",
  "a.i":"అయానిక; {n} e⁻ బదిలీ","a.c":"సమయోజనీయ; {n} పంచుకున్న జంటలు, {A} పై {l} ఒంటరి జంటలు",
  "q2":"{f} లో ప్రతి {M} పరమాణువు ఎన్ని ఎలక్ట్రాన్‌లను కోల్పోతుంది, ఏ అయాన్‌లు ఏర్పడతాయి?",
  "s2a":"{M} గ్రూపు {g} లో ఉంది; బాహ్య ఎలక్ట్రాన్‌లు: {v}.","s2b":"అది వాటిని అలోహానికి ఇచ్చి నిండిన కక్ష్య పొందుతుంది: {ions}",
  "q3":"{f} లో {X} కు ఎన్ని పంచుకున్న జంటలు, ఎన్ని ఒంటరి జంటలు ఉన్నాయి?",
  "s3a":"{X} కు {v} బాహ్య ఎలక్ట్రాన్‌లు ఉన్నాయి, 8 చేరడానికి ఇంకా {need} కావాలి.","s3b":"అది {s} పంచుకున్న జంటలు ఏర్పరుస్తుంది; మిగిలిన {le} ఎలక్ట్రాన్‌లు {l} ఒంటరి జంటలుగా ఉంటాయి.",
  "a3":"పంచుకున్న జంటలు: {s}, ఒంటరి జంటలు: {l}",
  "q4":"రుణ విద్యుదాత్మకత: {A} = {ea}, {B} = {eb}. {A}–{B} బంధం అయానికమా, ధ్రువ సమయోజనీయమా, అధ్రువ సమయోజనీయమా?",
  "s4b":"సుమారు నియమం: ΔEN 0.4 కంటే తక్కువ అధ్రువం, 0.4 నుండి 1.7 ధ్రువ సమయోజనీయం, 1.7 కంటే ఎక్కువ అయానికం."
 },
 ta:{
   "sw.ex_salt":"சமையல் உப்பு சமையலறை மேசையில் உள்ளது.","sw.ex_water":"ஒரு குவளை நீரை நினைத்துப் பார்.","sw.ex_gas":"சமையல் எரிவாயு அடுப்பில் எரிகிறது.","sw.ex_soda":"சோடா பானம் வாயுக் குமிழ்களால் நிறைந்துள்ளது.","sw.ex_ice":"பனிக்கட்டிகள் குளிர்பானத்தில் மிதக்கின்றன.","sw.ex_hcl":"ஹைட்ரஜன் குளோரைடு ஆய்வகத்தில் பயன்படும் வாயு.","sw.board":"பலகையில்: {f}, {n}.","sw.el_Na":"சோடியம்","sw.el_Mg":"மெக்னீசியம்","sw.el_Ca":"கால்சியம்","sw.el_Cl":"குளோரின்","sw.el_O":"ஆக்சிஜன்","sw.el_H":"ஹைட்ரஜன்","sw.el_C":"கார்பன்","sw.el_N":"நைட்ரஜன்","sw.el_F":"ஃபுளூரின்","sw.idea":"எலக்ட்ரான்களின் வெளி அடுக்கு நிரம்ப அணுக்கள் இணைகின்றன (<b>பிணைப்பு</b>): 8, ஹைட்ரஜனுக்கு 2. அவை எலக்ட்ரான்களைக் <b>கொடுக்கலாம்</b>, அல்லது <b>பகிரலாம்</b>.","sw.ionic1":"{A} ஒரு உலோகம், {b} ஒரு அலோகம், எனவே {a} {n} எலக்ட்ரானை {b} க்குக் <b>கொடுக்கிறது</b>. இரண்டும் மின்னூட்டம் பெற்ற அணுக்கள் (அயனிகள்) ஆகின்றன, {ions}, இவை காந்தங்கள் போல ஒட்டிக்கொள்கின்றன: <b>அயனிப் பிணைப்பு</b>.","sw.ionicN":"{A} ஒரு உலோகம், {b} ஒரு அலோகம், எனவே {a} {n} எலக்ட்ரான்களை {b} க்குக் <b>கொடுக்கிறது</b>. இரண்டும் மின்னூட்டம் பெற்ற அணுக்கள் (அயனிகள்) ஆகின்றன, {ions}, இவை காந்தங்கள் போல ஒட்டிக்கொள்கின்றன: <b>அயனிப் பிணைப்பு</b>.","sw.same1":"இரண்டு அணுக்களும் {a}, இது ஒரு அலோகம், எனவே அவை எலக்ட்ரான்களைப் <b>பகிர்கின்றன</b>: {n} பகிர்ந்த இணை. இது <b>சகப்பிணைப்பு</b>.","sw.sameN":"இரண்டு அணுக்களும் {a}, இது ஒரு அலோகம், எனவே அவை எலக்ட்ரான்களைப் <b>பகிர்கின்றன</b>: {n} பகிர்ந்த இணைகள். இது <b>சகப்பிணைப்பு</b>.","sw.cov1":"{A}, {b} இரண்டும் அலோகங்கள், எனவே அவை எலக்ட்ரான்களைப் <b>பகிர்கின்றன</b>: {n} பகிர்ந்த இணை. இது <b>சகப்பிணைப்பு</b>.","sw.covN":"{A}, {b} இரண்டும் அலோகங்கள், எனவே அவை எலக்ட்ரான்களைப் <b>பகிர்கின்றன</b>: {n} பகிர்ந்த இணைகள். இது <b>சகப்பிணைப்பு</b>.","sw.pull":"ஒவ்வொரு அணுவும் எலக்ட்ரான்களை எவ்வளவு வலுவாக இழுக்கிறது: {a} {ea}, {b} {eb}. வேறுபாடு {d}.","sw.k_i":"1.7 க்கு மேல், ஒரு அணு எலக்ட்ரான்களை முழுமையாக எடுத்துக்கொள்கிறது: அயனி.","sw.k_p":"0.4 க்கும் 1.7 க்கும் இடையில், அவை சமமில்லாமல் பகிர்கின்றன, நியாயமற்ற கயிறு இழுப்புப் போட்டி போல: <b>முனைவுள்ள</b>.","sw.k_n":"0.4 க்குக் கீழ், அவை சமமாகப் பகிர்கின்றன: முனைவற்ற.","sw.even":"ஆனால் மூலக்கூறு சமச்சீரான வடிவம் கொண்டது, எனவே மொத்தத்தில் இழுப்புகள் ஒன்றையொன்று நீக்கிவிடுகின்றன.","sw.ice":"நீர் மூலக்கூறுகள் <b>ஹைட்ரஜன் பிணைப்புகளால்</b> ஒன்றோடொன்று ஒட்டிக்கொள்கின்றன. பனிக்கட்டியில் இவை மூலக்கூறுகளை ஒரு திறந்த கூண்டு போலப் பிடித்து வைக்கின்றன, எனவே பனிக்கட்டி நீரை விட லேசானது, மிதக்கிறது.","sw.meltIon":"இது {mp} °C இல் உருகுகிறது: ஒவ்வொரு அயனியும் தன் அண்டை அயனிகள் அனைத்தையும் வலுவாக இழுக்கிறது, எனவே இதை உருக்குவது மிகக் கடினம்.","sw.meltHB":"இது {mp} °C இல் உருகுகிறது: இதன் மூலக்கூறுகள் ஹைட்ரஜன் பிணைப்புகளால் ஒட்டிக்கொள்கின்றன, எனவே இது போன்ற சிறிய மூலக்கூறுகளை விட அதிக வெப்பநிலையில் உருகுகிறது.","sw.meltWeak":"இது {mp} °C இல் உருகுகிறது: இதன் மூலக்கூறுகள் ஒன்றையொன்று அரிதாகவே இழுக்கின்றன, எனவே இது எளிதில் உருகுகிறது.","sw.try":"செய்து பார்: வேறு சேர்மத்தைத் தேர்ந்தெடுத்து, எலக்ட்ரான்கள் தாவுகின்றனவா (அயனி) அல்லது பகிரப்படுகின்றனவா (சகப்பிணைப்பு) என்று பார்.",
  "gb.b1":"உலோகப் பிணைப்பு: உலோக அணுக்கள் தம் வெளி எலக்ட்ரான்களை ஒரு பொதுக் 'கடலில்' விடுகின்றன; நேர்அயனிகள் அந்தக் கடல் பிடித்துள்ள படிகத்தில் அமர்கின்றன. கட்டற்ற எலக்ட்ரான்கள் மின்னோட்டத்தைச் சுமந்து அடுக்குகள் நழுவ விடுகின்றன, எனவே உலோகங்கள் கடத்துகின்றன, பளபளக்கின்றன, வளைகின்றன; அயனிப் படிகங்கள் உடைகின்றன.",
  "gb.bq":"{m} இன் ஒவ்வொரு அணுவும் 'எலக்ட்ரான் கடலுக்கு' எத்தனை எலக்ட்ரான்களைத் தருகிறது, {m} கம்பி உடையாமல் ஏன் வளைகிறது?",
  "gb.bs1":"{m} தொகுதி {g} இல் உள்ளது: அதன் வெளி (இணைதிறன்) எலக்ட்ரான்களை எண்ணுக",
  "gb.bs2":"எலக்ட்ரான் கடல் பிடித்திருக்கும்போதே நேர்அயனிகள் ஒன்றின் மேல் ஒன்று நழுவலாம்",
  "gb.ba":"அணுவுக்கு {n} எலக்ட்ரான்(கள்); பிணைப்பு உடையாமல் அடுக்குகள் நழுவுகின்றன",
  "mol.d":"மூலக்கூறு முனைவுள்ளது: பகிரப்பட்ட இணை ஒரு முனைக்கு இழுக்கப்படுகிறது.",
  "ex.ice":"🧊 பனிக்கட்டி மிதக்கிறது: நீரில் ஹைட்ரஜன் பிணைப்புகள்",
  "ex.hcl":"🧪 ஹைட்ரஜன் குளோரைடு: முனைவுப் பிணைப்பு (இருமுனை திருப்புத்திறன்)",
  "t4.ice":"பனிக்கட்டியில் ஒவ்வொரு நீர் மூலக்கூறும் நான்கு ஹைட்ரஜன் பிணைப்புகளால் திறந்த, கூண்டு போன்ற வலையில் பிடிக்கப்படுகிறது; எனவே பனிக்கட்டி நீரைவிட அடர்த்தி குறைந்து மிதக்கிறது: ஏரிகள் மேலிருந்து உறைகின்றன, கீழே மீன்கள் உயிர்வாழ்கின்றன.",
  "t4.hcl":"H–Cl இல் பகிரப்பட்ட இணை குளோரினுக்கு (δ−) அருகில் உள்ளது, ஹைட்ரஜன் δ+ ஆகிறது. அளந்த இருமுனை திருப்புத்திறன் 1.03 D, பிணைப்பு சுமார் 17 % மட்டுமே அயனித் தன்மையுடையது எனக் காட்டுகிறது: முனைவுள்ள சகப்பிணைப்பு.",
  "v.dm":"இருமுனை திருப்புத்திறன் μ",
  "v.pi":"அயனி",
  "v.hb":"ஹைட்ரஜன் பிணைப்பு",
  "hb.y":"உண்டு",
  "hb.n":"இல்லை",
  "c.hb":"ஹைட்ரஜன் பிணைப்புகள்",
  "t5x":"{f} ஓர் அயனிப் படிகக் கூடு, தனித்தனி மூலக்கூறுகள் அல்ல; எனவே அதற்கு ஒற்றை மூலக்கூறு இருமுனை திருப்புத்திறன் இல்லை: ஒவ்வோர் அயனிக்கும் முழு மின்னூட்டம் உண்டு.",
  "t5d":"இருமுனை திருப்புத்திறன் μ = மின்னூட்டம் × தொலைவு: {f} க்கு μ = {m} D, பிணைப்பு நீளம் {d} pm. முழு அயனிப் பிணைப்பு ஒவ்வொரு Å க்கும் 4.8 D தரும்; எனவே இந்தப் பிணைப்பு சுமார் {pc} % அயனித் தன்மையுடையது.",
  "t5p":"{f} இன் இருமுனை திருப்புத்திறன் μ = {m} D: அதன் வடிவம் காரணமாகப் பிணைப்பு இருமுனைகள் ஒன்றையொன்று நீக்குவதில்லை.",
  "t5z":"{f}: μ = {m} D. அதன் பிணைப்புகள் முனைவுள்ளவையாக இருக்கலாம், ஆனால் சமச்சீர் வடிவத்தால் பிணைப்பு இருமுனைகள் ஒன்றையொன்று நீக்குகின்றன.",
  "t6y":"ஹைட்ரஜன் பிணைப்பு: {f} இல் H சிறிய, மிக அதிக எலக்ட்ரான் கவர்திறன் கொண்ட {A} உடன் இணைந்துள்ளது; எனவே ஒவ்வொரு δ+ H உம் அருகிலுள்ள மூலக்கூறின் தனித்த இணையால் ஈர்க்கப்படுகிறது. இந்த H-பிணைப்புகள் (சுமார் 10–40 kJ/மோல்) கொதிநிலையை உயர்த்தி, பனிக்கட்டியைத் திறந்த, இலேசான திண்மமாக்குகின்றன.",
  "t6n":"{f} இல் ஹைட்ரஜன் பிணைப்பு இல்லை: அதற்கு H, N, O அல்லது F உடன் இணைந்திருக்க வேண்டும். அதன் மூலக்கூறுகளிடையே வலிமை குறைந்த வாண்டர் வால்ஸ் விசைகள் மட்டுமே உள்ளன (அயனித் திண்மங்களில் அயனி ஈர்ப்பு உண்டு).",
  "q5":"{f} இன் இருமுனை திருப்புத்திறன் {m} D, பிணைப்பு நீளம் {d} pm. அதன் அயனித் தன்மை சதவீதம் என்ன? (1 Å தொலைவில் ஓர் எலக்ட்ரான் மின்னூட்டம் = 4.8 D)",
  "s5a":"முழு அயனியாக இருந்தால்: μ = 4.8 × {A} Å ({d} pm) = {i} D",
  "q6":"{A}, {B} இல் எதன் கொதிநிலை அதிகம், ஏன்?",
  "s6a":"{H} ஹைட்ரஜன் பிணைப்புகளை உருவாக்கும் (H, N, O அல்லது F உடன் இணைந்தது); {L} உருவாக்காது",
  "s6b":"ஹைட்ரஜன் பிணைப்புகளை உடைக்கக் கூடுதல் ஆற்றல் தேவை, எனவே கொதிநிலை அதிகம்",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"{A}, {B} இல் எதன் இருமுனை திருப்புத்திறன் சுழி, ஏன்?",
  "s7a":"{A} சமச்சீரானது: அதன் சம பிணைப்பு இருமுனைகள் எதிர்த் திசைகளில் இருந்து ஒன்றையொன்று நீக்குகின்றன",
  "s7b":"{B} சமச்சீரற்றது (தனித்த இணை அல்லது வேறு அணு), எனவே இருமுனைகள் கூடுகின்றன: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ தருதல் · e⁻ பகிர்தல்",
  "name":"அயனிப் பிணைப்பும் சகப்பிணைப்பும்",
  "fsub":"அயனி: உலோகம் அலோகத்திற்கு எலக்ட்ரான்களைத் தருகிறது · சகப்பிணைப்பு: அலோகங்கள் எலக்ட்ரான் இணைகளைப் பகிர்கின்றன · ΔEN = எலக்ட்ரான் கவர்தன்மை வேறுபாடு",
  "idea":"அணுக்கள் வெளிக்கூட்டை நிரப்ப (8 எலக்ட்ரான்கள்; ஹைட்ரஜனுக்கு 2) பிணைப்பை உருவாக்குகின்றன. உலோகமும் அலோகமும் எலக்ட்ரான்களைப் பரிமாற்றி, ஈர்ப்பால் இணைந்த அயனிகளாகின்றன; இரண்டு அலோகங்கள் எலக்ட்ரான் இணைகளைப் பகிர்கின்றன.",
  "p.cmp":"சேர்மம்",
  "ex.salt":"🧂 சமையல் உப்பு","ex.water":"💧 நீர்","ex.gas":"🔥 சமையல் எரிவாயுவில் மீத்தேன்","ex.soda":"🥤 குளிர்பானங்களில் CO₂",
  "nms":"சமையல் உப்பு (சோடியம் குளோரைடு)|மெக்னீசியம் ஆக்சைடு|கால்சியம் குளோரைடு|நீர்|மீத்தேன் (சமையல் எரிவாயு)|கார்பன் டை ஆக்சைடு|அம்மோனியா|நைட்ரஜன் வாயு|ஹைட்ரஜன் குளோரைடு|ஹைட்ரஜன் ஃபுளூரைடு",
  "v.cmp":"சேர்மம்","v.type":"பிணைப்பு வகை","v.den":"எலக்ட்ரான் கவர்தன்மை வேறுபாடு ΔEN","v.tr":"பரிமாறிய எலக்ட்ரான்கள்","v.sh":"பகிரப்பட்ட இணைகள்","v.lp":"{A} மீது தனித்த இணைகள்","v.mp":"உருகுநிலை","v.cond":"மின் கடத்தல்",
  "ty.i":"அயனிப் பிணைப்பு","ty.p":"சகப்பிணைப்பு (முனைவுள்ள)","ty.n":"சகப்பிணைப்பு (முனைவற்ற)","k.i":"அயனி","k.p":"முனைவுள்ள சகப்பிணைப்பு","k.n":"முனைவற்ற சகப்பிணைப்பு",
  "cd.i":"உருகிய அல்லது கரைந்த நிலையில் கடத்தும்","cd.c":"கடத்தாது (அயனிகள் இல்லை)",
  "mol.p":"மொத்த மூலக்கூறு முனைவுள்ளது (வளைந்த வடிவம்).","mol.n":"மொத்த மூலக்கூறு முனைவற்றது (சமச்சீர் வடிவம்).",
  "t1i":"{f}: {A} (உலோகம், EN {ea}) {B} (அலோகம், EN {eb}) க்கு {n} e⁻ தருகிறது. இரண்டின் வெளிக்கூடுகளும் நிரம்பி அயனிகளாகின்றன: {ions}.",
  "t1c":"{f}: அணுக்கள் அலோகங்கள், எனவே எலக்ட்ரான்களைப் பகிர்கின்றன: {n} பகிரப்பட்ட இணைகள், {A} மீது {l} தனித்த இணைகள். ஒவ்வொரு அணுவின் வெளிக்கூடும் நிரம்புகிறது (H: 2, மற்றவை: 8).",
  "t2":"ΔEN = {d}: {k}.",
  "t3":"கேளுங்கள்: உப்பு 801 °C இல் உருகுகிறது, மீத்தேன் −182 °C இல், ஏன்? (உப்பில் ஒவ்வொரு அயனியும் பெரிய படிகக்கூட்டில் அண்டை அயனிகளை இழுக்கிறது; மீத்தேன் மூலக்கூறுகள் ஒன்றையொன்று மிகக் குறைவாக ஈர்க்கின்றன.) பலகையில்: {mp} °C.",
  "t4.salt":"உப்புப் படிகம் Na⁺, Cl⁻ அயனிகளின் படிகக்கூடு. திட உப்பு மின்சாரத்தைக் கடத்தாது, ஆனால் உப்பு நீர் கடத்தும், ஏனெனில் அயனிகள் நகர முடியும் (குறைந்த மின்னழுத்த மின்கலம், விளக்குடன் ஆசிரியர் செய்துகாட்டல்).",
  "t4.water":"நீர் வளைந்த, முனைவுள்ள மூலக்கூறு: O சற்று எதிர்மின் (δ−), H அணுக்கள் சற்று நேர்மின் (δ+). அதனால்தான் நீர் உப்பையும் சர்க்கரையையும் நன்றாகக் கரைக்கிறது.",
  "t4.gas":"மீத்தேனில் (குழாய் இயற்கை எரிவாயு) நான்கு C–H சகப்பிணைப்புகள் உள்ளன; எல்பிஜி சிலிண்டர்களில் புரொப்பேன், பியூட்டேன் உள்ளன, அவையும் சகப்பிணைப்புச் சேர்மங்களே. எரியும்போது இப்பிணைப்புகள் உடைந்து CO₂, H₂O உருவாகின்றன.",
  "t4.soda":"CO₂ இல் இரண்டு C=O இரட்டைப் பிணைப்புகள் உள்ளன. அழுத்தத்தில் அது குளிர்பானங்களில் கரைகிறது; பாட்டிலைத் திறந்தால் அழுத்தம் குறைந்து குமிழ்கள் வெளியேறுகின்றன.",
  "c.den":"ΔEN (எலக்ட்ரான் கவர்தன்மை வேறுபாடு)","c.np":"முனைவற்ற","c.pc":"முனைவுள்ள","c.io":"அயனி","c.mp":"உருகுநிலை","c.attr":"ஈர்ப்பு",
  "c.tr":"{n} e⁻ பரிமாற்றம்","c.sh":"{n} பகிரப்பட்ட இணைகள் · {l} தனித்த இணைகள்","c.dot":"{A} இன் எலக்ட்ரான்","c.cross":"{B} இன் எலக்ட்ரான்",
  "q1":"பலகையில்: {f}, {nm}. பிணைப்பு அயனியா சகப்பிணைப்பா? எத்தனை எலக்ட்ரான்கள் பரிமாறப்படுகின்றன அல்லது பகிரப்படுகின்றன?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} உலோகம், அது அலோகத்திற்கு {n} e⁻ தருகிறது: அயனிப் பிணைப்பு, அயனிகள் {ions}.",
  "s1c":"இரண்டும் அலோகங்கள், எலக்ட்ரான்களைப் பகிர்கின்றன: {n} பகிரப்பட்ட இணைகள், {A} மீது {l} தனித்த இணைகள்.",
  "a.i":"அயனி; {n} e⁻ பரிமாற்றம்","a.c":"சகப்பிணைப்பு; {n} பகிரப்பட்ட இணைகள், {A} மீது {l} தனித்த இணைகள்",
  "q2":"{f} இல் ஒவ்வொரு {M} அணுவும் எத்தனை எலக்ட்ரான்களை இழக்கிறது, எந்த அயனிகள் உருவாகின்றன?",
  "s2a":"{M} தொகுதி {g} இல் உள்ளது; வெளி எலக்ட்ரான்கள்: {v}.","s2b":"அவற்றை அலோகத்திற்குத் தந்து நிரம்பிய கூட்டைப் பெறுகிறது: {ions}",
  "q3":"{f} இல் {X} க்கு எத்தனை பகிரப்பட்ட இணைகள், எத்தனை தனித்த இணைகள் உள்ளன?",
  "s3a":"{X} க்கு {v} வெளி எலக்ட்ரான்கள் உள்ளன, 8 ஐ அடைய இன்னும் {need} தேவை.","s3b":"அது {s} பகிரப்பட்ட இணைகளை உருவாக்குகிறது; மீதி {le} எலக்ட்ரான்கள் {l} தனித்த இணைகளாக இருக்கும்.",
  "a3":"பகிரப்பட்ட இணைகள்: {s}, தனித்த இணைகள்: {l}",
  "q4":"எலக்ட்ரான் கவர்தன்மை: {A} = {ea}, {B} = {eb}. {A}–{B} பிணைப்பு அயனியா, முனைவுள்ள சகப்பிணைப்பா, முனைவற்ற சகப்பிணைப்பா?",
  "s4b":"தோராய விதி: ΔEN 0.4 க்குக் குறைவு முனைவற்றது, 0.4 முதல் 1.7 முனைவுள்ள சகப்பிணைப்பு, 1.7 க்கு மேல் அயனி."
 },
 kn:{
   "sw.ex_salt":"ಅಡುಗೆ ಉಪ್ಪು ಅಡುಗೆಮನೆಯ ಮೇಜಿನ ಮೇಲಿದೆ.","sw.ex_water":"ಒಂದು ಲೋಟ ನೀರಿನ ಬಗ್ಗೆ ಯೋಚಿಸು.","sw.ex_gas":"ಅಡುಗೆ ಅನಿಲ ಒಲೆಯಲ್ಲಿ ಉರಿಯುತ್ತದೆ.","sw.ex_soda":"ಸೋಡಾ ಪಾನೀಯ ಅನಿಲದ ಗುಳ್ಳೆಗಳಿಂದ ತುಂಬಿದೆ.","sw.ex_ice":"ಮಂಜುಗಡ್ಡೆಯ ತುಂಡುಗಳು ತಣ್ಣನೆಯ ಪಾನೀಯದಲ್ಲಿ ತೇಲುತ್ತವೆ.","sw.ex_hcl":"ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬಳಸುವ ಅನಿಲ.","sw.board":"ಫಲಕದಲ್ಲಿ: {f}, {n}.","sw.el_Na":"ಸೋಡಿಯಂ","sw.el_Mg":"ಮೆಗ್ನೀಸಿಯಂ","sw.el_Ca":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.el_Cl":"ಕ್ಲೋರಿನ್","sw.el_O":"ಆಕ್ಸಿಜನ್","sw.el_H":"ಹೈಡ್ರೋಜನ್","sw.el_C":"ಇಂಗಾಲ","sw.el_N":"ನೈಟ್ರೋಜನ್","sw.el_F":"ಫ್ಲೋರಿನ್","sw.idea":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಹೊರ ಪದರ ತುಂಬಲು ಪರಮಾಣುಗಳು ಸೇರುತ್ತವೆ (<b>ಬಂಧ</b>): 8, ಹೈಡ್ರೋಜನ್‌ಗೆ 2. ಅವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು <b>ಕೊಡಬಹುದು</b>, ಅಥವಾ <b>ಹಂಚಿಕೊಳ್ಳಬಹುದು</b>.","sw.ionic1":"{A} ಲೋಹ, {b} ಅಲೋಹ, ಆದ್ದರಿಂದ {a} {n} ಎಲೆಕ್ಟ್ರಾನನ್ನು {b} ಗೆ <b>ಕೊಡುತ್ತದೆ</b>. ಎರಡೂ ಆವೇಶವಿರುವ ಪರಮಾಣುಗಳು (ಅಯಾನುಗಳು) ಆಗುತ್ತವೆ, {ions}, ಇವು ಆಯಸ್ಕಾಂತಗಳಂತೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ: <b>ಅಯಾನಿಕ ಬಂಧ</b>.","sw.ionicN":"{A} ಲೋಹ, {b} ಅಲೋಹ, ಆದ್ದರಿಂದ {a} {n} ಎಲೆಕ್ಟ್ರಾನ್ಗಳನ್ನು {b} ಗೆ <b>ಕೊಡುತ್ತದೆ</b>. ಎರಡೂ ಆವೇಶವಿರುವ ಪರಮಾಣುಗಳು (ಅಯಾನುಗಳು) ಆಗುತ್ತವೆ, {ions}, ಇವು ಆಯಸ್ಕಾಂತಗಳಂತೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ: <b>ಅಯಾನಿಕ ಬಂಧ</b>.","sw.same1":"ಎರಡೂ ಪರಮಾಣುಗಳು {a}, ಇದು ಅಲೋಹ, ಆದ್ದರಿಂದ ಅವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು <b>ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ</b>: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿ. ಇದು <b>ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ</b>.","sw.sameN":"ಎರಡೂ ಪರಮಾಣುಗಳು {a}, ಇದು ಅಲೋಹ, ಆದ್ದರಿಂದ ಅವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು <b>ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ</b>: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು. ಇದು <b>ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ</b>.","sw.cov1":"{A} ಮತ್ತು {b} ಎರಡೂ ಅಲೋಹಗಳು, ಆದ್ದರಿಂದ ಅವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು <b>ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ</b>: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿ. ಇದು <b>ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ</b>.","sw.covN":"{A} ಮತ್ತು {b} ಎರಡೂ ಅಲೋಹಗಳು, ಆದ್ದರಿಂದ ಅವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು <b>ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ</b>: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು. ಇದು <b>ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ</b>.","sw.pull":"ಪ್ರತಿ ಪರಮಾಣು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ: {a} {ea}, {b} {eb}. ವ್ಯತ್ಯಾಸ {d}.","sw.k_i":"1.7 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ, ಒಂದು ಪರಮಾಣು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಪೂರ್ತಿಯಾಗಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಅಯಾನಿಕ.","sw.k_p":"0.4 ಮತ್ತು 1.7 ರ ನಡುವೆ, ಅವು ಅಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ, ಅನ್ಯಾಯದ ಹಗ್ಗಜಗ್ಗಾಟದಂತೆ: <b>ಧ್ರುವೀಯ</b>.","sw.k_n":"0.4 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ, ಅವು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: ಅಧ್ರುವೀಯ.","sw.even":"ಆದರೆ ಅಣುವಿನ ಆಕಾರ ಸಮತೋಲನದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಒಟ್ಟಾರೆ ಎಳೆತಗಳು ಒಂದನ್ನೊಂದು ರದ್ದುಮಾಡುತ್ತವೆ.","sw.ice":"ನೀರಿನ ಅಣುಗಳು <b>ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಿಂದ</b> ಒಂದಕ್ಕೊಂದು ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ ಕೂಡ. ಮಂಜುಗಡ್ಡೆಯಲ್ಲಿ ಇವು ಅಣುಗಳನ್ನು ತೆರೆದ ಪಂಜರದಂತೆ ಹಿಡಿದಿಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಂಜುಗಡ್ಡೆ ನೀರಿಗಿಂತ ಹಗುರವಾಗಿ ತೇಲುತ್ತದೆ.","sw.meltIon":"ಇದು {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ: ಪ್ರತಿ ಅಯಾನು ತನ್ನ ಎಲ್ಲಾ ನೆರೆಯವನ್ನು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದನ್ನು ಕರಗಿಸುವುದು ತುಂಬಾ ಕಷ್ಟ.","sw.meltHB":"ಇದು {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ: ಇದರ ಅಣುಗಳು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಿಂದ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದೇ ರೀತಿಯ ಸಣ್ಣ ಅಣುಗಳಿಗಿಂತ ಹೆಚ್ಚಿನ ತಾಪಮಾನದಲ್ಲಿ ಕರಗುತ್ತದೆ.","sw.meltWeak":"ಇದು {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ: ಇದರ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ಅಷ್ಟಾಗಿ ಎಳೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಸುಲಭವಾಗಿ ಕರಗುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಸಂಯುಕ್ತವನ್ನು ಆರಿಸಿ, ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದರಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹಾರುತ್ತವೆಯೇ (ಅಯಾನಿಕ) ಅಥವಾ ಹಂಚಲ್ಪಡುತ್ತವೆಯೇ (ಸಹವೇಲೆನ್ಸೀಯ) ಎಂದು ನೋಡು.",
  "gb.b1":"ಲೋಹೀಯ ಬಂಧ: ಲೋಹ ಪರಮಾಣುಗಳು ತಮ್ಮ ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಂಚಿಕೊಂಡ 'ಸಾಗರ'ಕ್ಕೆ ಬಿಡುತ್ತವೆ; ಧನಅಯಾನುಗಳು ಆ ಸಾಗರ ಹಿಡಿದ ಜಾಲಕದಲ್ಲಿರುತ್ತವೆ. ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವಿದ್ಯುತ್ ಹೊರುತ್ತವೆ, ಪದರಗಳು ಜಾರಲು ಬಿಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಲೋಹಗಳು ವಾಹಕ, ಹೊಳಪು, ಬಾಗುವಂತಹವು, ಅಯಾನಿಕ ಸ್ಫಟಿಕಗಳು ಒಡೆಯುತ್ತವೆ.",
  "gb.bq":"{m} ನ ಪ್ರತಿ ಪರಮಾಣು 'ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗರ'ಕ್ಕೆ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನ್ ನೀಡುತ್ತದೆ, {m} ತಂತಿ ಒಡೆಯದೆ ಏಕೆ ಬಾಗುತ್ತದೆ?",
  "gb.bs1":"{m} ಗುಂಪು {g} ರಲ್ಲಿದೆ: ಅದರ ಹೊರ (ವೇಲೆನ್ಸಿ) ಇಲೆಕ್ಟ್ರಾನ್ ಎಣಿಸಿ",
  "gb.bs2":"ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗರ ಹಿಡಿದಿರುವಾಗಲೇ ಧನಅಯಾನುಗಳು ಒಂದರ ಮೇಲೊಂದು ಜಾರಬಲ್ಲವು",
  "gb.ba":"ಪರಮಾಣುವಿಗೆ {n} ಇಲೆಕ್ಟ್ರಾನ್; ಬಂಧ ಮುರಿಯದೆ ಪದರಗಳು ಜಾರುತ್ತವೆ",
  "mol.d":"ಅಣು ಧ್ರುವೀಯ: ಹಂಚಿಕೊಂಡ ಜೋಡಿ ಒಂದು ತುದಿಗೆ ಎಳೆಯಲ್ಪಟ್ಟಿದೆ.",
  "ex.ice":"🧊 ಮಂಜುಗಡ್ಡೆ ತೇಲುತ್ತದೆ: ನೀರಿನಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು",
  "ex.hcl":"🧪 ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್: ಧ್ರುವೀಯ ಬಂಧ (ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ)",
  "t4.ice":"ಮಂಜುಗಡ್ಡೆಯಲ್ಲಿ ಪ್ರತಿ ನೀರಿನ ಅಣು ನಾಲ್ಕು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಿಂದ ತೆರೆದ, ಪಂಜರದಂತಹ ಜಾಲದಲ್ಲಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ; ಆದ್ದರಿಂದ ಮಂಜುಗಡ್ಡೆ ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರವಾಗಿ ತೇಲುತ್ತದೆ: ಸರೋವರಗಳು ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತವೆ, ಕೆಳಗೆ ಮೀನುಗಳು ಬದುಕುತ್ತವೆ.",
  "t4.hcl":"H–Cl ನಲ್ಲಿ ಹಂಚಿಕೊಂಡ ಜೋಡಿ ಕ್ಲೋರಿನ್ (δ−) ಹತ್ತಿರ ಇರುತ್ತದೆ, ಹೈಡ್ರೋಜನ್ δ+ ಆಗುತ್ತದೆ. ಅಳೆದ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ 1.03 D, ಬಂಧ ಸುಮಾರು 17 % ಮಾತ್ರ ಅಯಾನಿಕ ಎಂದು ತೋರಿಸುತ್ತದೆ: ಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ.",
  "v.dm":"ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ μ",
  "v.pi":"ಅಯಾನಿಕ",
  "v.hb":"ಹೈಡ್ರೋಜನ್ ಬಂಧ",
  "hb.y":"ಇದೆ",
  "hb.n":"ಇಲ್ಲ",
  "c.hb":"ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು",
  "t5x":"{f} ಅಯಾನಿಕ ಜಾಲಕ, ಪ್ರತ್ಯೇಕ ಅಣುಗಳಲ್ಲ; ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಒಂದೇ ಅಣು ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ ಇಲ್ಲ: ಪ್ರತಿ ಅಯಾನಿಗೂ ಪೂರ್ಣ ಆವೇಶವಿದೆ.",
  "t5d":"ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ μ = ಆವೇಶ × ದೂರ: {f} ಗೆ μ = {m} D, ಬಂಧದ ಉದ್ದ {d} pm. ಪೂರ್ಣ ಅಯಾನಿಕ ಬಂಧ ಪ್ರತಿ Å ಗೆ 4.8 D ಕೊಡುತ್ತಿತ್ತು; ಆದ್ದರಿಂದ ಈ ಬಂಧ ಸುಮಾರು {pc} % ಅಯಾನಿಕ (ಶೇಕಡಾ ಅಯಾನಿಕ ಲಕ್ಷಣ).",
  "t5p":"{f} ನ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ μ = {m} D: ಅದರ ಆಕಾರದಿಂದ ಬಂಧ ದ್ವಿಧ್ರುವಗಳು ರದ್ದಾಗುವುದಿಲ್ಲ.",
  "t5z":"{f}: μ = {m} D. ಅದರ ಬಂಧಗಳು ಧ್ರುವೀಯವಾಗಿರಬಹುದು, ಆದರೆ ಸಮಮಿತಿಯ ಆಕಾರದಿಂದ ಬಂಧ ದ್ವಿಧ್ರುವಗಳು ರದ್ದಾಗುತ್ತವೆ.",
  "t6y":"ಹೈಡ್ರೋಜನ್ ಬಂಧ: {f} ನಲ್ಲಿ H ಚಿಕ್ಕದಾದ, ಹೆಚ್ಚು ವಿದ್ಯುದೃಣೀಯ {A} ಗೆ ಸೇರಿದೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ δ+ H ಪಕ್ಕದ ಅಣುವಿನ ಏಕಾಂಗಿ ಜೋಡಿಯತ್ತ ಆಕರ್ಷಿತವಾಗುತ್ತದೆ. ಈ H-ಬಂಧಗಳು (ಸುಮಾರು 10–40 kJ/ಮೋಲ್) ಕುದಿಬಿಂದುವನ್ನು ಏರಿಸುತ್ತವೆ ಮತ್ತು ಮಂಜುಗಡ್ಡೆಯನ್ನು ತೆರೆದ, ಹಗುರ ಘನವಾಗಿಸುತ್ತವೆ.",
  "t6n":"{f} ನಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಇಲ್ಲ: ಅದಕ್ಕೆ H, N, O ಅಥವಾ F ಗೆ ಸೇರಿರಬೇಕು. ಅದರ ಅಣುಗಳ ನಡುವೆ ದುರ್ಬಲ ವ್ಯಾನ್ ಡರ್ ವಾಲ್ಸ್ ಬಲಗಳು ಮಾತ್ರ ಇವೆ (ಅಯಾನಿಕ ಘನಗಳಲ್ಲಿ ಅಯಾನಿಕ ಆಕರ್ಷಣೆ ಇರುತ್ತದೆ).",
  "q5":"{f} ನ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ {m} D, ಬಂಧದ ಉದ್ದ {d} pm. ಅದರ ಶೇಕಡಾ ಅಯಾನಿಕ ಲಕ್ಷಣ ಎಷ್ಟು? (1 Å ದೂರದಲ್ಲಿ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಆವೇಶ = 4.8 D)",
  "s5a":"ಪೂರ್ಣ ಅಯಾನಿಕವಾಗಿದ್ದರೆ: μ = 4.8 × {A} Å ({d} pm) = {i} D",
  "q6":"{A} ಮತ್ತು {B} ಯಲ್ಲಿ ಯಾವುದರ ಕುದಿಬಿಂದು ಹೆಚ್ಚು, ಏಕೆ?",
  "s6a":"{H} ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳನ್ನು ಮಾಡಬಲ್ಲದು (H, N, O ಅಥವಾ F ಗೆ ಸೇರಿದೆ); {L} ಮಾಡಲಾರದು",
  "s6b":"ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳನ್ನು ಮುರಿಯಲು ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ಬೇಕು, ಆದ್ದರಿಂದ ಕುದಿಬಿಂದು ಹೆಚ್ಚು",
  "a6":"{H} ({t} °C) > {L} ({u} °C)",
  "q7":"{A} ಮತ್ತು {B} ಯಲ್ಲಿ ಯಾವುದರ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ ಶೂನ್ಯ, ಏಕೆ?",
  "s7a":"{A} ಸಮಮಿತೀಯ: ಅದರ ಸಮಾನ ಬಂಧ ದ್ವಿಧ್ರುವಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿದ್ದು ರದ್ದಾಗುತ್ತವೆ",
  "s7b":"{B} ಸಮಮಿತೀಯವಲ್ಲ (ಏಕಾಂಗಿ ಜೋಡಿ ಅಥವಾ ಬೇರೆ ಪರಮಾಣು), ಆದ್ದರಿಂದ ದ್ವಿಧ್ರುವಗಳು ಕೂಡುತ್ತವೆ: μ = {m} D",
  "a7":"{A}: μ = 0 · {B}: μ = {m} D",
  "short":"e⁻ ನೀಡುವುದು · e⁻ ಹಂಚಿಕೊಳ್ಳುವುದು",
  "name":"ಅಯಾನಿಕ ಮತ್ತು ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ",
  "fsub":"ಅಯಾನಿಕ: ಲೋಹ ಅಲೋಹಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನ್ ನೀಡುತ್ತದೆ · ಸಹವೇಲೆನ್ಸೀಯ: ಅಲೋಹಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ · ΔEN = ವಿದ್ಯುದೃಣತೆಯ ವ್ಯತ್ಯಾಸ",
  "idea":"ಪರಮಾಣುಗಳು ಹೊರ ಕವಚವನ್ನು ತುಂಬಲು (8 ಎಲೆಕ್ಟ್ರಾನ್; ಹೈಡ್ರೋಜನ್‌ಗೆ 2) ಬಂಧ ರಚಿಸುತ್ತವೆ. ಲೋಹ ಮತ್ತು ಅಲೋಹ ಎಲೆಕ್ಟ್ರಾನ್ ವರ್ಗಾಯಿಸಿ, ಆಕರ್ಷಣೆಯಿಂದ ಹಿಡಿದಿರುವ ಅಯಾನುಗಳಾಗುತ್ತವೆ; ಎರಡು ಅಲೋಹಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.",
  "p.cmp":"ಸಂಯುಕ್ತ",
  "ex.salt":"🧂 ಅಡುಗೆ ಉಪ್ಪು","ex.water":"💧 ನೀರು","ex.gas":"🔥 ಅಡುಗೆ ಅನಿಲದಲ್ಲಿ ಮೀಥೇನ್","ex.soda":"🥤 ತಂಪು ಪಾನೀಯಗಳಲ್ಲಿ CO₂",
  "nms":"ಅಡುಗೆ ಉಪ್ಪು (ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್)|ಮೆಗ್ನೀಸಿಯಂ ಆಕ್ಸೈಡ್|ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್|ನೀರು|ಮೀಥೇನ್ (ಅಡುಗೆ ಅನಿಲ)|ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್|ಅಮೋನಿಯಾ|ಸಾರಜನಕ ಅನಿಲ|ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್|ಹೈಡ್ರೋಜನ್ ಫ್ಲೋರೈಡ್",
  "v.cmp":"ಸಂಯುಕ್ತ","v.type":"ಬಂಧದ ವಿಧ","v.den":"ವಿದ್ಯುದೃಣತೆಯ ವ್ಯತ್ಯಾಸ ΔEN","v.tr":"ವರ್ಗಾಯಿಸಿದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.sh":"ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು","v.lp":"{A} ಮೇಲಿನ ಏಕಾಂಗಿ ಜೋಡಿಗಳು","v.mp":"ದ್ರವನ ಬಿಂದು","v.cond":"ವಿದ್ಯುತ್ ವಹನ",
  "ty.i":"ಅಯಾನಿಕ ಬಂಧ","ty.p":"ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ (ಧ್ರುವೀಯ)","ty.n":"ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧ (ಅಧ್ರುವೀಯ)","k.i":"ಅಯಾನಿಕ","k.p":"ಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯ","k.n":"ಅಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯ",
  "cd.i":"ಕರಗಿದಾಗ ಅಥವಾ ದ್ರಾವಣದಲ್ಲಿ ವಹಿಸುತ್ತದೆ","cd.c":"ವಹಿಸುವುದಿಲ್ಲ (ಅಯಾನುಗಳಿಲ್ಲ)",
  "mol.p":"ಒಟ್ಟು ಅಣು ಧ್ರುವೀಯ (ಬಾಗಿದ ಆಕಾರ).","mol.n":"ಒಟ್ಟು ಅಣು ಅಧ್ರುವೀಯ (ಸಮಮಿತ ಆಕಾರ).",
  "t1i":"{f}: {A} (ಲೋಹ, EN {ea}) {B} (ಅಲೋಹ, EN {eb}) ಗೆ {n} e⁻ ನೀಡುತ್ತದೆ. ಎರಡರ ಹೊರ ಕವಚಗಳು ತುಂಬಿ ಅಯಾನುಗಳಾಗುತ್ತವೆ: {ions}.",
  "t1c":"{f}: ಪರಮಾಣುಗಳು ಅಲೋಹಗಳು, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು, {A} ಮೇಲೆ {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳು. ಪ್ರತಿ ಪರಮಾಣುವಿನ ಹೊರ ಕವಚ ತುಂಬುತ್ತದೆ (H: 2, ಉಳಿದವು: 8).",
  "t2":"ΔEN = {d}: {k}.",
  "t3":"ಕೇಳಿ: ಉಪ್ಪು 801 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ ಆದರೆ ಮೀಥೇನ್ −182 °C ನಲ್ಲಿ, ಏಕೆ? (ಉಪ್ಪಿನಲ್ಲಿ ಪ್ರತಿ ಅಯಾನು ದೊಡ್ಡ ಜಾಲಕದಲ್ಲಿ ನೆರೆಯವನ್ನು ಸೆಳೆಯುತ್ತದೆ; ಮೀಥೇನ್ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ಬಹಳ ಕಡಿಮೆ ಆಕರ್ಷಿಸುತ್ತವೆ.) ಬೋರ್ಡ್‌ನಲ್ಲಿ: {mp} °C.",
  "t4.salt":"ಉಪ್ಪಿನ ಹರಳು Na⁺ ಮತ್ತು Cl⁻ ಅಯಾನುಗಳ ಜಾಲಕ. ಘನ ಉಪ್ಪು ವಿದ್ಯುತ್ ವಹಿಸುವುದಿಲ್ಲ, ಆದರೆ ಉಪ್ಪು ನೀರು ವಹಿಸುತ್ತದೆ, ಏಕೆಂದರೆ ಅಯಾನುಗಳು ಚಲಿಸಬಲ್ಲವು (ಕಡಿಮೆ ವೋಲ್ಟೇಜ್ ಕೋಶ ಮತ್ತು ಬಲ್ಬ್‌ನೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ).",
  "t4.water":"ನೀರಿನ ಅಣು ಬಾಗಿದ, ಧ್ರುವೀಯ ಅಣು: O ಸ್ವಲ್ಪ ಋಣ (δ−), H ಪರಮಾಣುಗಳು ಸ್ವಲ್ಪ ಧನ (δ+). ಅದಕ್ಕೇ ನೀರು ಉಪ್ಪು ಮತ್ತು ಸಕ್ಕರೆಯನ್ನು ಚೆನ್ನಾಗಿ ಕರಗಿಸುತ್ತದೆ.",
  "t4.gas":"ಮೀಥೇನ್ (ಕೊಳವೆಯ ನೈಸರ್ಗಿಕ ಅನಿಲ) ನಲ್ಲಿ ನಾಲ್ಕು C–H ಸಹವೇಲೆನ್ಸೀಯ ಬಂಧಗಳಿವೆ; ಎಲ್‌ಪಿಜಿ ಸಿಲಿಂಡರ್‌ಗಳಲ್ಲಿ ಪ್ರೊಪೇನ್ ಮತ್ತು ಬ್ಯೂಟೇನ್ ಇರುತ್ತವೆ, ಅವೂ ಸಹವೇಲೆನ್ಸೀಯ. ಉರಿಯುವಾಗ ಈ ಬಂಧಗಳು ಮುರಿದು CO₂ ಮತ್ತು H₂O ಉಂಟಾಗುತ್ತವೆ.",
  "t4.soda":"CO₂ ನಲ್ಲಿ ಎರಡು C=O ದ್ವಿಬಂಧಗಳಿವೆ. ಒತ್ತಡದಲ್ಲಿ ಅದು ತಂಪು ಪಾನೀಯಗಳಲ್ಲಿ ಕರಗುತ್ತದೆ; ಬಾಟಲಿ ತೆರೆದಾಗ ಒತ್ತಡ ಇಳಿದು ಗುಳ್ಳೆಗಳು ಹೊರಬರುತ್ತವೆ.",
  "c.den":"ΔEN (ವಿದ್ಯುದೃಣತೆಯ ವ್ಯತ್ಯಾಸ)","c.np":"ಅಧ್ರುವೀಯ","c.pc":"ಧ್ರುವೀಯ","c.io":"ಅಯಾನಿಕ","c.mp":"ದ್ರವನ ಬಿಂದು","c.attr":"ಆಕರ್ಷಣೆ",
  "c.tr":"{n} e⁻ ವರ್ಗಾವಣೆ","c.sh":"{n} ಹಂಚಿಕೊಂಡ ಜೋಡಿ · {l} ಏಕಾಂಗಿ ಜೋಡಿ","c.dot":"{A} ಎಲೆಕ್ಟ್ರಾನ್","c.cross":"{B} ಎಲೆಕ್ಟ್ರಾನ್",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f}, {nm}. ಬಂಧ ಅಯಾನಿಕವೇ ಸಹವೇಲೆನ್ಸೀಯವೇ? ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವರ್ಗಾವಣೆ ಅಥವಾ ಹಂಚಿಕೆಯಾಗುತ್ತವೆ?",
  "s1a":"EN: {A} = {ea}, {B} = {eb}; ΔEN = {d}",
  "s1i":"{A} ಲೋಹ, ಅದು ಅಲೋಹಕ್ಕೆ {n} e⁻ ನೀಡುತ್ತದೆ: ಅಯಾನಿಕ ಬಂಧ, ಅಯಾನುಗಳು {ions}.",
  "s1c":"ಎರಡೂ ಅಲೋಹಗಳು, ಎಲೆಕ್ಟ್ರಾನ್ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು, {A} ಮೇಲೆ {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳು.",
  "a.i":"ಅಯಾನಿಕ; {n} e⁻ ವರ್ಗಾವಣೆ","a.c":"ಸಹವೇಲೆನ್ಸೀಯ; {n} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು, {A} ಮೇಲೆ {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳು",
  "q2":"{f} ನಲ್ಲಿ ಪ್ರತಿ {M} ಪರಮಾಣು ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಯಾವ ಅಯಾನುಗಳು ಉಂಟಾಗುತ್ತವೆ?",
  "s2a":"{M} ಗುಂಪು {g} ರಲ್ಲಿದೆ; ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {v}.","s2b":"ಅವನ್ನು ಅಲೋಹಕ್ಕೆ ನೀಡಿ ತುಂಬಿದ ಕವಚ ಪಡೆಯುತ್ತದೆ: {ions}",
  "q3":"{f} ನಲ್ಲಿ {X} ಗೆ ಎಷ್ಟು ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು ಮತ್ತು ಏಕಾಂಗಿ ಜೋಡಿಗಳಿವೆ?",
  "s3a":"{X} ಗೆ {v} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ, 8 ತಲುಪಲು ಇನ್ನೂ {need} ಬೇಕು.","s3b":"ಅದು {s} ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳನ್ನು ರಚಿಸುತ್ತದೆ; ಉಳಿದ {le} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳಾಗಿ ಉಳಿಯುತ್ತವೆ.",
  "a3":"ಹಂಚಿಕೊಂಡ ಜೋಡಿಗಳು: {s}, ಏಕಾಂಗಿ ಜೋಡಿಗಳು: {l}",
  "q4":"ವಿದ್ಯುದೃಣತೆ: {A} = {ea}, {B} = {eb}. {A}–{B} ಬಂಧ ಅಯಾನಿಕವೇ, ಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯವೇ, ಅಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯವೇ?",
  "s4b":"ಸ್ಥೂಲ ನಿಯಮ: ΔEN 0.4 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಧ್ರುವೀಯ, 0.4 ರಿಂದ 1.7 ಧ್ರುವೀಯ ಸಹವೇಲೆನ್ಸೀಯ, 1.7 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಯಾನಿಕ."
 }
},
kw:{
  en:{law:["ionic","covalent","bonding","chemical bond","dot and cross","dot-and-cross","electron transfer","shared pair","lone pair","octet","valence electron"],
    hcl:["hydrogen chloride","hcl","h-cl"],hf:["hydrogen fluoride"," hf ","hydrofluoric"],
    ex:{ice:[" ice","hydrogen bond","h-bond","ice floats"],hcl:["hydrogen chloride","dipole moment","ionic character","percentage ionic"],salt:["table salt","salt","sodium chloride","nacl"],water:["water","h2o"],gas:["methane","ch4","cooking gas"],soda:["carbon dioxide","co2","fizzy","soft drink","cold drink","soda drink"]},
    bw:["bond"],
    nacl:["salt","sodium chloride","nacl"],mgo:["magnesium oxide","mgo"],cacl2:["calcium chloride","cacl2","cacl₂"],h2o:["water","h2o","h₂o"],ch4:["methane","ch4","ch₄"],co2:["carbon dioxide","co2","co₂","fizzy"],nh3:["ammonia","nh3","nh₃"],n2:["nitrogen gas","n2 ","n₂"]},
  es:{law:["iónico","ionico","covalente","enlace químico","par compartido","par libre","octeto","electrones de valencia"],
    hcl:["cloruro de hidrógeno","hcl"],hf:["fluoruro de hidrógeno"," hf "],
    ex:{ice:["hielo","enlace de hidrógeno","enlaces de hidrógeno","puente de hidrógeno"],hcl:["cloruro de hidrógeno","momento dipolar","carácter iónico"],salt:["sal de mesa","cloruro de sodio"," sal "],water:["agua"],gas:["metano","gas de cocina"],soda:["dióxido de carbono","refresco","bebida gaseosa","con gas"]},
    bw:["enlace"],
    nacl:["sal de mesa","cloruro de sodio"," sal "],mgo:["óxido de magnesio"],cacl2:["cloruro de calcio"],h2o:["agua"],ch4:["metano"],co2:["dióxido de carbono","refresco"],nh3:["amoníaco","amoniaco"],n2:["nitrógeno"]},
  hi:{law:["आयनिक","सहसंयोजी","सहसंयोजक","आबंध","रासायनिक बंध","एकाकी युग्म","साझा युग्म","अष्टक","संयोजकता इलेक्ट्रॉन"],
    hcl:["हाइड्रोजन क्लोराइड"],hf:["हाइड्रोजन फ्लुओराइड","हाइड्रोजन फ्लोराइड"],
    ex:{ice:["बर्फ","हाइड्रोजन आबंध","हाइड्रोजन बंध"],hcl:["हाइड्रोजन क्लोराइड","द्विध्रुव आघूर्ण","आयनिक लक्षण"],salt:["साधारण नमक","नमक","सोडियम क्लोराइड"],water:["पानी","जल"],gas:["मेथेन","मीथेन","रसोई गैस"],soda:["कार्बन डाइऑक्साइड","ठंडे पेय","सोडा पेय","कोल्ड ड्रिंक"]},
    bw:["बंध"],
    nacl:["नमक","सोडियम क्लोराइड"],mgo:["मैग्नीशियम ऑक्साइड"],cacl2:["कैल्सियम क्लोराइड"],h2o:["पानी","जल"],ch4:["मेथेन","मीथेन"],co2:["कार्बन डाइऑक्साइड"],nh3:["अमोनिया"],n2:["नाइट्रोजन"]},
  te:{law:["అయానిక","సమయోజనీయ","రసాయన బంధం","ఒంటరి జంట","అష్టకం","వేలన్సీ ఎలక్ట్రాన్"],
    hcl:["హైడ్రోజన్ క్లోరైడ్"],hf:["హైడ్రోజన్ ఫ్లోరైడ్"],
    ex:{ice:["మంచు","హైడ్రోజన్ బంధ"],hcl:["హైడ్రోజన్ క్లోరైడ్","ద్విధ్రువ భ్రామక","అయానిక స్వభావ"],salt:["సాధారణ ఉప్పు","ఉప్పు","సోడియం క్లోరైడ్"],water:["నీరు","నీటి"],gas:["మీథేన్","వంట గ్యాస్"],soda:["కార్బన్ డయాక్సైడ్","శీతల పానీయ","సోడా"]},
    bw:["బంధం","బంధాలు"],
    nacl:["ఉప్పు","సోడియం క్లోరైడ్"],mgo:["మెగ్నీషియం ఆక్సైడ్"],cacl2:["కాల్షియం క్లోరైడ్"],h2o:["నీరు","నీటి"],ch4:["మీథేన్"],co2:["కార్బన్ డయాక్సైడ్"],nh3:["అమ్మోనియా"],n2:["నైట్రోజన్"]},
  ta:{law:["அயனிப் பிணைப்பு","சகப்பிணைப்பு","சகப் பிணைப்பு","வேதிப் பிணைப்பு","தனித்த இணை","எண்ம விதி","இணைதிறன் எலக்ட்ரான்"],
    hcl:["ஹைட்ரஜன் குளோரைடு"],hf:["ஹைட்ரஜன் ஃபுளூரைடு","ஹைட்ரஜன் புளூரைடு"],
    ex:{ice:["பனிக்கட்டி","ஹைட்ரஜன் பிணைப்பு"],hcl:["ஹைட்ரஜன் குளோரைடு","இருமுனை திருப்புத்திறன்","அயனித் தன்மை"],salt:["சமையல் உப்பு","உப்பு","சோடியம் குளோரைடு"],water:["நீர்","தண்ணீர்"],gas:["மீத்தேன்","சமையல் எரிவாயு"],soda:["கார்பன் டை ஆக்சைடு","குளிர்பான","சோடா"]},
    bw:["பிணைப்பு"],
    nacl:["உப்பு","சோடியம் குளோரைடு"],mgo:["மெக்னீசியம் ஆக்சைடு"],cacl2:["கால்சியம் குளோரைடு"],h2o:["நீர்","தண்ணீர்"],ch4:["மீத்தேன்"],co2:["கார்பன் டை ஆக்சைடு"],nh3:["அம்மோனியா"],n2:["நைட்ரஜன்"]},
  kn:{law:["ಅಯಾನಿಕ","ಸಹವೇಲೆನ್ಸೀಯ","ಸಹವೇಲೆನ್ಸಿಯ","ರಾಸಾಯನಿಕ ಬಂಧ","ಏಕಾಂಗಿ ಜೋಡಿ","ಅಷ್ಟಕ","ವೇಲೆನ್ಸಿ ಎಲೆಕ್ಟ್ರಾನ್"],
    hcl:["ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್"],hf:["ಹೈಡ್ರೋಜನ್ ಫ್ಲೋರೈಡ್"],
    ex:{ice:["ಮಂಜುಗಡ್ಡೆ","ಹೈಡ್ರೋಜನ್ ಬಂಧ"],hcl:["ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್","ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ","ಅಯಾನಿಕ ಲಕ್ಷಣ"],salt:["ಅಡುಗೆ ಉಪ್ಪು","ಉಪ್ಪ","ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"],water:["ನೀರು","ನೀರಿನ"],gas:["ಮೀಥೇನ್","ಅಡುಗೆ ಅನಿಲ"],soda:["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","ತಂಪು ಪಾನೀಯ","ಸೋಡಾ"]},
    bw:["ಬಂಧ"],
    nacl:["ಉಪ್ಪ","ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"],mgo:["ಮೆಗ್ನೀಸಿಯಂ ಆಕ್ಸೈಡ್"],cacl2:["ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್"],h2o:["ನೀರು","ನೀರಿನ"],ch4:["ಮೀಥೇನ್"],co2:["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"],nh3:["ಅಮೋನಿಯಾ"],n2:["ಸಾರಜನಕ","ನೈಟ್ರೋಜನ್"]}
}
});
})(window.TB);
