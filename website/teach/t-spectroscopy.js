// Spectroscopy: PES, Mass Spectra, Beer–Lambert & Which Light Does What — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='spectroscopy', tx=TB.tr(ID);
const MODES=['⚡ e⁻','m/z','A = εbc','hν'], RADS=['📡 λ ≈ 12 cm','🔥 λ ≈ 10 µm','🌈 λ ≈ 500 nm','☀️ λ ≈ 250 nm'], RLAM=[0.12,10e-6,500e-9,250e-9], RK=['mw','ir','vis','uv'];
const EL=['H','He','Li','B','C','N','O','Ne','Na','Mg','Cl','Ar','K','Ca'];
// photoelectron spectra: Z and binding energy of each subshell in MJ/mol (1s, 2s, 2p, 3s, 3p, 4s), standard textbook values
const PES={H:[1,[1.31]],He:[2,[2.37]],Li:[3,[6.26,0.52]],B:[5,[19.3,1.36,0.8]],C:[6,[28.6,1.72,1.09]],N:[7,[39.6,2.45,1.4]],O:[8,[52.6,3.04,1.31]],Ne:[10,[84,4.68,2.08]],
  Na:[11,[104,6.84,3.67,0.5]],Mg:[12,[126,9.07,5.31,0.74]],Cl:[17,[273,26.8,20.2,2.44,1.25]],Ar:[18,[309,31.5,24.1,2.82,1.52]],K:[19,[347,37.1,29.1,3.93,2.38,0.42]],Ca:[20,[390,42.7,34,4.65,2.9,0.59]]};
const SUB=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2]];
// isotopes: [mass in u, abundance %]
const ISO={H:[[1.008,99.99],[2.014,0.01]],He:[[4.003,100]],Li:[[6.015,7.59],[7.016,92.41]],B:[[10.013,19.9],[11.009,80.1]],C:[[12,98.93],[13.003,1.07]],N:[[14.003,99.64],[15,0.36]],
  O:[[15.995,99.76],[16.999,0.04],[17.999,0.2]],Ne:[[19.992,90.48],[20.994,0.27],[21.991,9.25]],Na:[[22.99,100]],Mg:[[23.985,78.99],[24.986,10],[25.983,11.01]],
  Cl:[[34.969,75.76],[36.966,24.24]],Ar:[[35.968,0.34],[37.963,0.06],[39.962,99.6]],K:[[38.964,93.26],[39.964,0.01],[40.962,6.73]],Ca:[[39.963,96.94],[41.959,0.65],[42.959,0.14],[43.955,2.09],[47.953,0.19]]};
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'}, sup=s=>String(s).split('').map(ch=>SUP[ch]||ch).join('');
const sci=(x,d=2)=>{ if(!isFinite(x)||x===0) return fmt(x); const e=Math.floor(Math.log10(Math.abs(x))), m=x/Math.pow(10,e); return (e>=-2&&e<=4)?fmt(x,e<0?3:d):fmt(m,d)+' × 10'+sup(e); };
const H=6.626e-34, C0=2.998e8, NA=6.022e23;
const lamTxt=l=>l>=1e-2?fmt(l*100,0)+' cm':l>=1e-6?fmt(l*1e6,0)+' µm':fmt(l*1e9,0)+' nm';
function calc(p){
  const m=Math.max(0,MODES.indexOf(p.m)), el=PES[p.el]?p.el:'Na', Z=PES[el][0], E=PES[el][1];
  let left=Z; const peaks=[]; for(let i=0;i<E.length&&left>0;i++){ const n=Math.min(SUB[i][1],left); left-=n; peaks.push({s:SUB[i][0],n,E:E[i]}); }
  const iso=ISO[el], tot=iso.reduce((a,x)=>a+x[1],0), avg=iso.reduce((a,x)=>a+x[0]*x[1],0)/tot, top=iso.reduce((a,x)=>x[1]>a[1]?x:a,iso[0]);
  const eps=clamp(+p.eps||1,1,200000), b=clamp(+p.b||1,0.01,20), cu=clamp(+p.c||0,0,1e6), A=eps*b*cu*1e-6, T=100*Math.pow(10,-A);
  const ri=Math.max(0,RADS.indexOf(p.rad)), lam=RLAM[ri], Ep=H*C0/lam, kj=Ep*NA/1000, ev=Ep/1.602e-19;
  return {m,mode:['pes','ms','bl','em'][m],el,Z,peaks,iso,tot,avg,top,eps,b,cu,A,T,ri,rk:RK[ri],lam,Ep,kj,ev,cfg:peaks.map(k=>k.s+sup(k.n)).join(' ')};
}
const kjTxt=kj=>kj<0.01?fmt(kj*1000,2)+' J/'+tx('mol'):fmt(kj,1)+' kJ/'+tx('mol');
const isoTxt=r=>r.iso.map(x=>sup(Math.round(x[0]))+r.el+' '+fmt(x[1],2)+' %').join(', ');
TB.topic({
id:ID, subj:'chem', ord:70, short:"A = εbc · m/z · hν",
hint:[],
route:[{re:'photoelectron|\\bpes\\b|mass spectr|espectr[oó]metr|espectro de masas|beer|lambert|absorbance|absorbancia|colorimet|spectrophotomet|espectrofot|spectroscop|espectroscop|m/z', s:10},{kw:'spx', s:10}],
formula:'A = ε·b·c &nbsp;·&nbsp; A<sub>r</sub> = Σ(m × %) ÷ 100 &nbsp;·&nbsp; E = hc ÷ λ',
params:{ m:{l:'p.m',choice:MODES}, el:{l:'p.el',choice:EL}, rad:{l:'p.rad',choice:RADS},
  eps:{l:'p.eps',u:'M⁻¹ cm⁻¹',min:10,max:100000,step:1}, b:{l:'p.b',u:'cm',min:0.1,max:10,step:0.1}, c:{l:'p.c',u:'µM',min:0.1,max:50000,step:0.1} },
examples:[
  {id:'pes',set:{m:'⚡ e⁻',el:'Na',rad:RADS[3],eps:27000,b:1,c:20}},
  {id:'mass',set:{m:'m/z',el:'Mg',rad:RADS[3],eps:27000,b:1,c:20}},
  {id:'dye',set:{m:'A = εbc',el:'C',rad:RADS[2],eps:27000,b:1,c:20}},
  {id:'sun',set:{m:'hν',el:'O',rad:RADS[3],eps:27000,b:1,c:20}}
],
calc,
vals(p,r,ex){ const u=' MJ/'+tx('mol');
  if(r.mode==='pes') return [[tx('p.el'),r.el+' (Z = '+r.Z+')'],[tx('v.cfg'),r.cfg],[tx('v.core'),fmt(r.peaks[0].E)+u],[tx('v.val'),fmt(r.peaks[r.peaks.length-1].E)+u],[tx('v.npk'),String(r.peaks.length)]];
  if(r.mode==='ms') return [[tx('p.el'),r.el],[tx('v.iso'),isoTxt(r)],[tx('v.avg'),fmt(r.avg,2)+' u']];
  if(r.mode==='bl') return [['ε',fmt(r.eps,0)+' M⁻¹ cm⁻¹'],['b',fmt(r.b,1)+' cm'],['c',fmt(r.cu)+' µM'],[tx('v.A'),fmt(r.A,3)],[tx('v.T'),fmt(r.T,1)+' %']];
  return [['λ',lamTxt(r.lam)],[tx('v.E'),sci(r.Ep)+' J'],[tx('v.Emol'),kjTxt(r.kj)],[tx('v.does'),tx('do.'+r.rk)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], md=r.mode, home={pes:'pes',mass:'ms',dye:'bl',sun:'em'}[ex.id], at=md===home, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, symbols and formulas are filled in with {placeholders}.
  if(md==='pes'){ const v=r.peaks[r.peaks.length-1], w={el:r.el,Z:r.Z,n:r.peaks.length,cfg:r.cfg,E0:fmt(r.peaks[0].E),s:v.s,E:fmt(v.E)};
    out.push(S((at?'pes1a':'pes1')+(r.Z>1?'N':'1'),w));
    out.push(S('pes2'));
    out.push(S(r.peaks.length>1?'pes3N':'pes31',w));
    out.push(S(r.peaks.length>1?'pes4':'pes4one',w));
    out.push(S('pesTry')); }
  else if(md==='ms'){ const w={el:r.el,n:r.iso.length,iso:isoTxt(r),avg:fmt(r.avg,2),top:r.iso.length>1?sup(Math.round(r.top[0]))+r.el:''};
    out.push((at?S('msAt')+' ':'')+S('ms1',w));
    out.push(S('ms2'));
    out.push(S(r.iso.length>1?'ms3':'ms3one',w));
    out.push(S(r.iso.length>1?'ms4':'ms4one',w));
    out.push(S('msTry')); }
  else if(md==='bl'){ const A3=fmt(r.A,3), w={eps:fmt(r.eps,0),b:fmt(r.b,1),cu:fmt(r.cu),res:A3==='0'?'≈ <b>0</b>':'= <b>'+A3+'</b>',T:fmt(r.T,1)};
    out.push((at?S('blAt')+' ':'')+S('bl1',w));
    out.push(S('bl2'));
    out.push(S('bl3',w));
    out.push(S(r.A>1.5?(r.T<0.05?'blHiNone':'blHiSome'):r.T>99.5?'blAll':'blPart',w));
    out.push(S('blTry')); }
  else { const w={rad:tx('rad.'+r.rk),lam:lamTxt(r.lam),E:r.kj<0.01?S('eJ',{x:fmt(r.kj*1000,2)}):S('ekJ',{x:fmt(r.kj,1)})};
    out.push((at?S('emAt')+' ':'')+S('em1',w));
    out.push(S('em2'));
    out.push(S('em3'+r.rk,w));
    out.push(S(r.rk==='uv'?'em4uv':r.rk==='mw'?'em4mw':r.rk==='ir'?'em4ir':'em4vis'));
    out.push(S('emTry')); }
  return out; },
talk(p,r,ex){ const u=' MJ/'+tx('mol');
  if(r.mode==='pes'){ const v=r.peaks[r.peaks.length-1]; return [tx('pes1',{el:r.el,z:r.Z,cfg:r.cfg,n:r.peaks.length}),tx('pes2',{e1:fmt(r.peaks[0].E)+u,s:v.s,ev:fmt(v.E)+u}),tx('pes3'),tx('pes4')]; }
  if(r.mode==='ms') return [tx('ms1',{el:r.el,list:isoTxt(r)}),tx('ms2',{avg:fmt(r.avg,2),top:sup(Math.round(r.top[0]))+r.el}),tx('ms3',{el:r.el}),tx('ms4')];
  if(r.mode==='bl') return [tx('bl1',{eps:fmt(r.eps,0),b:fmt(r.b,1),c:fmt(r.cu),A:fmt(r.A,3)}),tx('bl2',{T:fmt(r.T,1)}),tx('bl3'),tx(r.A>1.5?'bl4hi':'bl4')];
  return [tx('em1',{rad:tx('rad.'+r.rk),lam:lamTxt(r.lam),E:sci(r.Ep),kj:sci(r.kj)}),tx('em2.'+r.rk),tx('em3'),tx('em4')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%7)/3,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  const axes=(xl,yl)=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(70,60); c.lineTo(70,370); c.lineTo(590,370); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(xl,330,402,500);
    c.save(); c.translate(36,215); c.rotate(-Math.PI/2); c.fillText(yl,0,-8,300); c.restore(); };
  c.textBaseline='middle';
  const sum=r.mode==='pes'?r.el+': '+r.cfg+'  ·  '+r.peaks[r.peaks.length-1].s+' = '+fmt(r.peaks[r.peaks.length-1].E)+' MJ/'+tx('mol'):r.mode==='ms'?'Aᵣ = Σ(m × %) ÷ 100 = '+fmt(r.avg,2)+' u':r.mode==='bl'?'A = ε·b·c = '+fmt(r.A,3)+'  ·  T = 10⁻ᴬ = '+fmt(r.T,1)+' %':'E = hc ÷ λ = '+sci(r.Ep)+' J  ·  '+kjTxt(r.kj);
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.textAlign='center'; c.fillText(sum,480,487,900);
  c.textBaseline='middle';
  if(r.mode==='pes'){
    const Es=r.peaks.map(k=>k.E), hi=Math.log10(Math.max(...Es)*1.6), lo=Math.log10(Math.min(...Es)*0.6), X=E=>90+(hi-Math.log10(E))/(hi-lo)*480;
    axes(tx('c.bind'),tx('c.count'));
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [1000,100,10,1,0.1].forEach(v=>{ const lv=Math.log10(v); if(lv<=hi&&lv>=lo) c.fillText(fmt(v),X(v),384); });
    r.peaks.forEach((k,i)=>{ const x=X(k.E), h=(k.n/6)*250*clamp(gg*r.peaks.length-i,0,1); c.fillStyle=i===r.peaks.length-1?THEME.good:THEME.vel; c.beginPath(); c.moveTo(x-16,370); c.quadraticCurveTo(x,370-2*h,x+16,370); c.fill();
      label(c,k.s+' ('+k.n+')',x,Math.max(64,370-h-18),THEME.ink,14); label(c,fmt(k.E),x,352,THEME.gold,12); });
    // atom with shells; a photon knocks out an electron
    const ax=788, ay=200, ph=t>=999?0.8:(t%3)/3; c.fillStyle='#ef5350'; c.beginPath(); c.arc(ax,ay,14,0,7); c.fill();
    const shells=[...new Set(r.peaks.map(k=>k.s[0]))]; shells.forEach((n,i)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(ax,ay,32+i*28,0,7); c.stroke(); });
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let k=0;k<=40;k++){ const x=650+k*(ax-690)/40*Math.min(1,ph*2), y=90+Math.sin(k*0.9)*6+k*(ay-110)/40*Math.min(1,ph*2); if(k) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
    if(ph>0.5){ const q=(ph-0.5)*2; c.fillStyle=THEME.vel; c.beginPath(); c.arc(ax+32+q*100,ay-q*120,7,0,7); c.fill(); }
    label(c,'hν → e⁻',ax,60,THEME.gold,15); label(c,r.el+': '+r.cfg,ax,330,THEME.ink,15); label(c,tx('c.pes'),ax,400,THEME.muted,14);
  } else if(r.mode==='ms'){
    const ms=r.iso.map(x=>x[0]), m0=Math.floor(Math.min(...ms))-1, m1=Math.ceil(Math.max(...ms))+1, X=m=>90+(m-m0)/Math.max(1,m1-m0)*480, mx=Math.max(...r.iso.map(x=>x[1]));
    axes('m/z',tx('c.abund'));
    for(let m=m0;m<=m1;m++){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(String(m),X(m),384); }
    r.iso.forEach(([m,f])=>{ const h=Math.max(2,f/mx*260*gg); c.fillStyle=THEME.vel; c.fillRect(X(m)-9,370-h,18,h); label(c,fmt(f,2)+' %',X(m),Math.max(70,370-h-16),THEME.ink,13); });
    const xa=X(r.avg); c.strokeStyle=THEME.gold; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(xa,90); c.lineTo(xa,370); c.stroke(); c.setLineDash([]); label(c,'Aᵣ = '+fmt(r.avg,2),xa,80,THEME.gold,14);
    // mass spectrometer: ions bent by a magnet, light ones bend more
    c.fillStyle='#90a4ae'; rr(c,650,240,40,40,6); c.fill(); c.fillStyle='rgba(120,144,156,0.35)'; c.beginPath(); c.arc(790,260,90,Math.PI,1.5*Math.PI); c.lineTo(790,260); c.closePath(); c.fill();
    c.fillStyle='#455a64'; c.fillRect(780,130,90,14);
    r.iso.forEach(([m],i)=>{ const R=80+(m-ms[0])*6/Math.max(1,ms.length), q=((t*0.6)+i*0.3)%1, a=Math.PI+q*Math.PI/2; c.fillStyle=i?THEME.force:THEME.vel; c.beginPath(); c.arc(790+Math.cos(a)*R,260+Math.sin(a)*R,6,0,7); c.fill(); });
    label(c,tx('c.ion'),670,300,THEME.ink,13); label(c,'🧲 B',760,330,THEME.ink,14); label(c,tx('c.det'),826,110,THEME.ink,13); label(c,tx('c.'+ex.id+'x'),788,400,THEME.muted,14);
  } else if(r.mode==='bl'){
    const cm=Math.max(r.cu*2,10), X=v=>90+v/cm*480, Amax=Math.max(r.eps*r.b*cm*1.05e-6,0.05), Y=a=>370-clamp(a/Amax,0,1.05)*280;
    axes('c (µM)','A'); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(cm*gg),Y(r.eps*r.b*cm*gg*1e-6)); c.stroke();
    for(let k=1;k<=4;k++){ const cc=cm*k/5; c.fillStyle=THEME.muted; c.beginPath(); c.arc(X(cc),Y(r.eps*r.b*cc*1e-6),5,0,7); c.fill(); }
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.cu),Y(r.A),9,0,7); c.fill(); label(c,'A = '+fmt(r.A,3),X(r.cu),Math.max(70,Y(r.A)-24),THEME.gold,15);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [0,0.5,1].forEach(f=>c.fillText(fmt(cm*f),X(cm*f),384));
    // colorimeter: lamp → cuvette → detector
    const ly=210, tint=clamp(r.A/2,0,0.9); c.fillStyle='#fff59d'; c.beginPath(); c.arc(660,ly,16,0,7); c.fill();
    c.fillStyle=ex.id==='dye'?`rgba(255,193,7,${0.15+tint})`:`rgba(66,165,245,${0.15+tint})`; c.fillRect(760,ly-50,44,100); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(760,ly-50,44,100);
    c.fillStyle='#546e7a'; rr(c,880,ly-26,40,52,6); c.fill();
    for(let k=0;k<6;k++){ const x=680+((t*120+k*40)%200), al=x<760?1:Math.max(0.05,r.T/100); c.globalAlpha=al; c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,ly,5,0,7); c.fill(); } c.globalAlpha=1;
    label(c,'b = '+fmt(r.b,1)+' cm',782,ly+76,THEME.ink,14); label(c,'T = '+fmt(r.T,1)+' %',900,ly-50,THEME.good,14); label(c,tx('c.'+ex.id+'x'),788,400,THEME.muted,14);
  } else {
    // spectrum band, long waves on the left
    const regs=[['mw','#8d6e63'],['ir','#e53935'],['vis',null],['uv','#7e57c2']]; c.textAlign='center';
    regs.forEach(([k,col],i)=>{ const x=80+i*128; if(col){ c.fillStyle=col; c.fillRect(x,90,124,60); } else { const gr=c.createLinearGradient(x,0,x+124,0); ['#e53935','#ff9800','#ffeb3b','#4caf50','#2196f3','#7b1fa2'].forEach((cc,j)=>gr.addColorStop(j/5,cc)); c.fillStyle=gr; c.fillRect(x,90,124,60); }
      if(i===r.ri){ c.strokeStyle=THEME.gold; c.lineWidth=5; c.strokeRect(x-3,87,130,66); } label(c,tx('rad.'+k),x+62,174,i===r.ri?THEME.gold:THEME.muted,13); });
    label(c,tx('c.long'),130,64,THEME.muted,13); label(c,tx('c.high'),520,64,THEME.muted,13);
    const bars=[0.12,10e-6,500e-9,250e-9].map(l=>Math.log10(H*C0/l*NA/1000)); bars.forEach((v,i)=>{ const h=clamp((v+4)/7,0.03,1)*150; c.fillStyle=i===r.ri?THEME.gold:THEME.muted; c.fillRect(110+i*128,370-h*gg,64,h*gg); });
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.fillText(tx('c.Elog'),330,402,500);
    label(c,kjTxt(r.kj),142+r.ri*128,Math.max(204,370-clamp((bars[r.ri]+4)/7,0.03,1)*150*gg-18),THEME.gold,14);
    // the molecule: rotate (microwave), vibrate (IR), electron jumps (visible, UV)
    const mx=788, my=210;
    if(r.ri===0){ const a=t*2; c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx+Math.cos(a)*40,my+Math.sin(a)*40); c.moveTo(mx,my); c.lineTo(mx+Math.cos(a+1.82)*40,my+Math.sin(a+1.82)*40); c.stroke();
      c.fillStyle='#ef5350'; c.beginPath(); c.arc(mx,my,18,0,7); c.fill(); c.fillStyle='#eceff1'; [a,a+1.82].forEach(b=>{ c.beginPath(); c.arc(mx+Math.cos(b)*40,my+Math.sin(b)*40,11,0,7); c.fill(); });
      c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(mx,my,62,a,a+1.5); c.stroke(); }
    else if(r.ri===1){ const s=Math.sin(t*9)*10; c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(mx-50-s,my); c.lineTo(mx+50+s,my); c.stroke(); c.fillStyle='#424242'; c.beginPath(); c.arc(mx,my,16,0,7); c.fill(); c.fillStyle='#ef5350'; [-1,1].forEach(d=>{ c.beginPath(); c.arc(mx+d*(50+s),my,14,0,7); c.fill(); }); }
    else { const up=(t%2)<1; c.strokeStyle=THEME.muted; c.lineWidth=3; [[my+60,'n = 1'],[my-40,'n = 2']].forEach(([y,s])=>{ c.beginPath(); c.moveTo(mx-80,y); c.lineTo(mx+80,y); c.stroke(); label(c,s,mx+110,y,THEME.muted,12); });
      c.fillStyle=THEME.vel; c.beginPath(); c.arc(mx,up?my+60:my-40,9,0,7); c.fill(); }
    label(c,tx('do.'+r.rk),mx,320,THEME.ink,15); label(c,tx('c.'+ex.id+'x'),mx,400,THEME.muted,14);
  }
},
problems(p,r,ex){
  const u='MJ/'+tx('mol'); let cur;
  if(r.mode==='pes'){ const v=r.peaks[r.peaks.length-1]; cur={from:true,q:tx('q1pes',{el:r.el,list:r.peaks.map(k=>fmt(k.E)).join(', '),u}),steps:[tx('s1pa',{list:r.peaks.map(k=>k.s+': '+k.n).join(', ')}),tx('s1pb',{n:r.Z}),tx('s1pc',{s:v.s,e:fmt(v.E)+' '+u})],ans:r.cfg}; }
  else if(r.mode==='ms') cur={from:true,q:tx('q1ms',{el:r.el,list:isoTxt(r)}),steps:['Aᵣ = Σ(m × %) ÷ '+fmt(r.tot,2),r.iso.map(x=>fmt(x[0],3)+' × '+fmt(x[1],2)).join(' + ')+' = '+fmt(r.avg*r.tot,1),'Aᵣ = '+fmt(r.avg*r.tot,1)+' ÷ '+fmt(r.tot,2)],ans:fmt(r.avg,2)+' u'};
  else if(r.mode==='bl') cur={from:true,q:tx('q1bl',{eps:fmt(r.eps,0),b:fmt(r.b,1),c:fmt(r.cu)}),steps:['A = ε·b·c = '+fmt(r.eps,0)+' × '+fmt(r.b,1)+' × '+sci(r.cu*1e-6,3)+' M','A = '+fmt(r.A,3),'T = 10⁻ᴬ = '+fmt(r.T/100,4)],ans:'A = '+fmt(r.A,3)+', T = '+fmt(r.T,1)+' %'};
  else cur={from:true,q:tx('q1em',{rad:tx('rad.'+r.rk),lam:lamTxt(r.lam)}),steps:['E = hc ÷ λ = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) ÷ '+sci(r.lam,3)+' m','E = '+sci(r.Ep)+' J','E × Nₐ = '+sci(r.Ep)+' × 6.022 × 10²³ = '+sci(r.kj)+' kJ'],ans:tx('a1em',{E:sci(r.Ep),kj:kjTxt(r.kj)})};
  const [m1,m2]=pick([[10,11],[35,37],[63,65],[79,81],[6,7]]), f1=pick([20,25,40,60,75,80]), avg2=(m1*f1+m2*(100-f1))/100;
  const q2={q:tx('q2',{m1,f1,m2,f2:100-f1}),steps:['Aᵣ = ('+m1+' × '+f1+' + '+m2+' × '+(100-f1)+') ÷ 100','Aᵣ = '+fmt(m1*f1+m2*(100-f1),0)+' ÷ 100'],ans:fmt(avg2,2)+' u'};
  const e3=pick([12000,15000,25000,40000]), b3=pick([1,2]), A3=pick([0.3,0.45,0.6,0.9]), c3=A3/(e3*b3)*1e6;
  const q3={q:tx('q3',{e:e3,b:b3,A:A3}),steps:['c = A ÷ (ε·b)',`c = ${A3} ÷ (${e3} × ${b3}) = ${sci(c3*1e-6,3)} M`],ans:fmt(c3,1)+' µM'};
  const n4=rint(1,6), names=['B','C','N','O','F','Ne'];
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a'),tx('s4b',{n:n4,z:4+n4})],ans:names[n4-1]+' (Z = '+(4+n4)+')'};
  const l5=pick([250,400,500,700]), E5=H*C0/(l5*1e-9);
  const q5={q:tx('q5',{l:l5}),steps:['E = hc ÷ λ = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) ÷ ('+l5+' × 10⁻⁹)','E = '+sci(E5)+' J',tx('s5b',{kj:fmt(E5*NA/1000,0)})],ans:tx('a1em',{E:sci(E5),kj:kjTxt(E5*NA/1000)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  // element: a symbol written with its capital (Na, Cl …) or a name in any language
  let el=null; const sm=x.raw.match(/(?:^|[^A-Za-z°])(He|Li|Ne|Na|Mg|Cl|Ar|Ca|[HBCNOK])(?![A-Za-z])/); if(sm&&EL.includes(sm[1])) el=sm[1];
  EL.forEach(s=>{ if(!el&&has(q,KW['e'+s])) el=s; }); if(el) setP('el',el);
  const md=has(q,KW.mpes)?0:has(q,KW.mms)?1:has(q,KW.mbl)?2:has(q,KW.mem)?3:-1; if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode'+md));
  const ep=q.match(/(?:ε|epsilon|absortividad|absorptivity)\D{0,12}?(\d+(?:\.\d+)?)/); if(ep){ setP('eps',+ep[1]); nums.forEach(n=>{ if(!n.kind&&n.v===+ep[1]) n.kind='used'; }); }
  nums.forEach(n=>{ if(n.kind!=='length') return; const u=n.u;
    if(u==='cm'&&(x.p.m===MODES[2]||md===2)){ setP('b',n.v); }
    else if(/^(µm|um|μm)$/.test(u)&&(x.p.m===MODES[2]||md===2)){ setP('c',n.v,'c = '+fmt(n.v)+' µM'); }
    else { const l=n.v*n.f, i=l>1e-3?0:l>800e-9?1:l>380e-9?2:3; setP('rad',RADS[i],'λ = '+fmt(n.v)+' '+u+' → '+tx('rad.'+RK[i])); if(md<0) setP('m',MODES[3],tx('p.m')+' = '+tx('mode3')); } });
  if(md===1||x.p.m===MODES[1]) nums.forEach(n=>{ if(!n.kind) n.kind='used'; });
  const R=['mw','ir','vis','uv'].findIndex(k=>has(q,KW['r'+k])); if(R>=0&&!nums.some(n=>n.kind==='length'&&!/^(cm|µm|um|μm)$/.test(n.u))) setP('rad',RADS[R],tx('rad.'+RK[R])); },
tests:[
  ["en","photoelectron spectrum of sodium","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["en","PES peaks of argon: which subshells","pes",{"m":"⚡ e⁻","el":"Ar"}],
  ["en","mass spectrum of magnesium isotopes","mass",{"m":"m/z","el":"Mg"}],
  ["en","mass spectrum of chlorine 35 and 37, average atomic mass","mass",{"m":"m/z","el":"Cl"}],
  ["en","colorimeter: sports drink dye, absorbance with epsilon 27000, path 1 cm","dye",{"m":"A = εbc","eps":27000,"b":1}],
  ["en","Beer-Lambert law absorbance of a blue dye, ε = 12000","dye",{"m":"A = εbc","eps":12000}],
  ["en","sunscreen absorbs ultraviolet light that can break bonds","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}],
  ["en","which molecular transition does infrared light cause","sun",{"m":"hν","rad":"🔥 λ ≈ 10 µm"}],
  ["es","espectro fotoelectrónico del sodio","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["es","espectro de masas del cloro, masa atómica promedio","mass",{"m":"m/z","el":"Cl"}],
  ["es","colorímetro: absorbancia del colorante de una bebida deportiva","dye",{"m":"A = εbc"}],
  ["es","protector solar: la luz ultravioleta rompe enlaces","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}],
  ["hi","सोडियम का प्रकाशइलेक्ट्रॉन स्पेक्ट्रम","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["hi","मैग्नीशियम का द्रव्यमान स्पेक्ट्रम और समस्थानिक","mass",{"m":"m/z","el":"Mg"}],
  ["hi","वर्णमापी से खेल पेय के रंजक का अवशोषणांक","dye",{"m":"A = εbc"}],
  ["hi","सनस्क्रीन पराबैंगनी प्रकाश को रोकता है","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}],
  ["te","సోడియం ఫోటోఎలక్ట్రాన్ వర్ణపటం","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["te","క్లోరిన్ ద్రవ్యరాశి వర్ణపటం, ఐసోటోపులు","mass",{"m":"m/z","el":"Cl"}],
  ["te","వర్ణమాపకంతో క్రీడా పానీయం రంగు శోషణ","dye",{"m":"A = εbc"}],
  ["te","సన్‌స్క్రీన్ అతినీలలోహిత కాంతిని ఆపుతుంది","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}],
  ["ta","சோடியத்தின் ஒளிமின்னணு நிறமாலை","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["ta","மெக்னீசியத்தின் நிறை நிறமாலை, ஐசோடோப்புகள்","mass",{"m":"m/z","el":"Mg"}],
  ["ta","நிறமானியில் விளையாட்டு பானச் சாயத்தின் உறிஞ்சுகை","dye",{"m":"A = εbc"}],
  ["ta","சன்ஸ்கிரீன் புற ஊதா ஒளியைத் தடுக்கிறது","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}],
  ["kn","ಸೋಡಿಯಂನ ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತ","pes",{"m":"⚡ e⁻","el":"Na"}],
  ["kn","ಕ್ಲೋರಿನ್‌ನ ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ ಮತ್ತು ಸಮಸ್ಥಾನಿಗಳು","mass",{"m":"m/z","el":"Cl"}],
  ["kn","ವರ್ಣಮಾಪಕದಲ್ಲಿ ಕ್ರೀಡಾ ಪಾನೀಯದ ಬಣ್ಣದ ಹೀರುವಿಕೆ","dye",{"m":"A = εbc"}],
  ["kn","ಸನ್‌ಸ್ಕ್ರೀನ್ ಅತಿನೇರಳೆ ಬೆಳಕನ್ನು ತಡೆಯುತ್ತದೆ","sun",{"m":"hν","rad":"☀️ λ ≈ 250 nm"}]
],
i18n:{
 en:{
   "sw.pes11":"Strong light knocks electrons out of {el} atoms ({Z} electron each). Each peak shows how hard one group of electrons is held.","sw.pes1N":"Strong light knocks electrons out of {el} atoms ({Z} electrons each). Each peak shows how hard one group of electrons is held.","sw.pes1a1":"In a research lab, strong light knocks electrons out of {el} atoms ({Z} electron each). Each peak shows how hard one group of electrons is held.","sw.pes1aN":"In a research lab, strong light knocks electrons out of {el} atoms ({Z} electrons each). Each peak shows how hard one group of electrons is held.","sw.pes2":"Electrons sit in groups (<b>subshells</b>) at different distances from the centre. Inner ones are held tightly and need far more energy to pull out.","sw.pes31":"{el} gives {n} peak: {cfg} (the small number is how many electrons; a taller peak means more).","sw.pes3N":"{el} gives {n} peaks: {cfg} (the small number is how many electrons; a taller peak means more).","sw.pes4":"The inner 1s needs {E0} MJ/mol (megajoules per mole: energy for a big batch of atoms); the outer {s} only {E} MJ/mol, so it is the <b>easiest to remove</b>.","sw.pes4one":"Its only peak, 1s, needs {E0} MJ/mol (megajoules per mole: energy for a big batch of atoms).","sw.pesTry":"Try it: pick an element with more electrons and watch the 1s peak move to higher energy.","sw.msAt":"A space probe carries a mass spectrometer.","sw.ms1":"It weighs the atoms of {el} one by one and sorts them by mass.","sw.ms2":"Atoms of one element can have different masses: these are <b>isotopes</b> (same element, extra neutrons). Each peak is one isotope; its height shows how common it is.","sw.ms3":"{el} has {n} isotopes: {iso}.","sw.ms3one":"{el} has just one natural isotope: {iso}.","sw.ms4":"Average mass = (each mass × its %) added up ÷ 100 = <b>{avg} u</b> (u: atomic mass unit), close to the most common one, {top}.","sw.ms4one":"So its average mass is simply <b>{avg} u</b> (u: atomic mass unit).","sw.msTry":"Try it: pick Cl and see two peaks give an average of about 35.5.","sw.blAt":"A colorimeter shines light through a sports drink to measure its dye.","sw.bl1":"Here: strength of the dye {eps}, path {b} cm, amount {cu} µM (millionths of a mole per litre).","sw.bl2":"The more dye the light passes through, the more light is soaked up. <b>Absorbance</b> counts this: strength × path × amount.","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}.","sw.blHiNone":"That is above 1.5: almost no light gets through, so the reading is unreliable. Dilute the drink with water and measure again.","sw.blHiSome":"That is above 1.5: only {T} % of the light gets through, so the reading is unreliable. Dilute the drink with water and measure again.","sw.blAll":"Almost all the light gets through: there is too little dye to measure well.","sw.blPart":"{T} % of the light gets through. Double the amount of dye and the absorbance doubles.","sw.blTry":"Try it: move the concentration slider and watch the beam fade as it leaves the cup.","sw.emAt":"Sunscreen protects skin from sunlight.","sw.em1":"The board shows {rad} light with a wavelength of {lam} (the length of one wave).","sw.em2":"Light comes in tiny packets called <b>photons</b>. The shorter the wave, the more energy each packet carries.","sw.eJ":"{x} J (joules)","sw.ekJ":"{x} kJ (kilojoules)","sw.em3mw":"A mole (a huge fixed number) of these photons carries {E} of energy: enough to make molecules spin.","sw.em3ir":"A mole (a huge fixed number) of these photons carries {E} of energy: enough to make bonds vibrate (stretch and bend).","sw.em3vis":"A mole (a huge fixed number) of these photons carries {E} of energy: enough to make electrons jump to a higher level.","sw.em3uv":"A mole (a huge fixed number) of these photons carries {E} of energy: enough to make electrons jump up, and even break bonds.","sw.em4uv":"UV can break bonds, which is why it burns skin and why sunscreen blocks it.","sw.em4mw":"That is how a microwave oven warms food: it spins water molecules.","sw.em4ir":"That is the warmth you feel from the sun or a heater.","sw.em4vis":"The colour that is soaked up is missing, so we see the other colours.","sw.emTry":"Try it: pick each kind of light from microwave to UV and watch the energy bar grow.",
  "name":"Spectroscopy: PES, Mass Spectra & Beer–Lambert Law",
  "fsub":"PES: peaks = subshells · mass spectrum: peaks = isotopes · A = εbc (c in mol/L) · E = hc ÷ λ",
  "idea":"Spectroscopy reads matter with light or with charged particles. A photoelectron spectrum shows how hard each subshell holds its electrons; a mass spectrum shows the isotopes of an element; absorbance grows in step with concentration (Beer–Lambert law); and each kind of light does its own job: microwaves turn molecules, infrared makes bonds vibrate, visible and UV light lift electrons.",
  "p.m":"spectrum type","p.el":"element","p.rad":"radiation","p.eps":"molar absorptivity ε","p.b":"path length b","p.c":"concentration c",
  "mode0":"photoelectron spectrum","mode1":"mass spectrum","mode2":"absorbance (Beer–Lambert)","mode3":"which light does what",
  "ex.pes":"🔬 Photoelectron spectrum (research lab)","ex.mass":"🛰️ Mass spectrum on a space probe","ex.dye":"🥤 Colorimeter: sports-drink dye","ex.sun":"🧴 Sunscreen: what UV, IR and microwaves do",
  "mol":"mol",
  "v.cfg":"configuration from the peaks","v.core":"1s peak (core)","v.val":"valence peak","v.npk":"number of peaks","v.iso":"isotopes","v.avg":"average atomic mass Aᵣ","v.A":"absorbance A","v.T":"light transmitted T","v.E":"energy of one photon","v.Emol":"energy per mole of photons","v.does":"what it does",
  "rad.mw":"microwave","rad.ir":"infrared","rad.vis":"visible","rad.uv":"ultraviolet",
  "do.mw":"molecules rotate","do.ir":"bonds vibrate","do.vis":"electrons jump up","do.uv":"electrons jump up, bonds may break",
  "pes1":"{el} (Z = {z}) gives {n} peaks: {cfg}. Each peak is one subshell, and its height is the number of electrons in it.",
  "pes2":"The 1s peak at {e1} is the core: those electrons sit closest to the nucleus. The {s} peak at {ev} is the valence shell, the easiest to remove.",
  "pes3":"Ask: why does the 1s peak move to higher energy from one element to the next? (One more proton pulls the same shell harder.)",
  "pes4":"In PES, X-ray or UV photons knock electrons out; binding energy = photon energy − kinetic energy of the electron. 2p peaks sit a little below 2s peaks: s electrons get closer to the nucleus.",
  "ms1":"{el}: {list}. Each peak is one isotope, placed at its mass (m/z for ions with charge 1+).",
  "ms2":"Average atomic mass = Σ(mass × abundance) ÷ 100 = {avg} u, closest to the most common isotope, {top}.",
  "ms3":"Ask: why is the mass of {el} in the periodic table not a whole number? (It is a weighted average of its isotopes.)",
  "ms4":"A mass spectrometer turns atoms into ions, speeds them up, then a magnetic field bends light ions more than heavy ones, so each mass lands on the detector separately.",
  "bl1":"A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ mol/L) = {A}.",
  "bl2":"Only {T} % of the light gets through (T = 10⁻ᴬ). Absorbance is proportional to concentration: double c and A doubles.",
  "bl3":"Ask: why do we first measure standards of known concentration and draw a calibration line?",
  "bl4":"A colorimeter uses the colour of light that the sample absorbs most (the complementary colour), so the reading is most sensitive.",
  "bl4hi":"A is above about 1.5: very little light reaches the detector and the reading is unreliable. Dilute the sample and measure again.",
  "em1":"{rad}: λ = {lam}, so one photon carries E = hc ÷ λ = {E} J, which is {kj} kJ per mole of photons.",
  "em2.mw":"Microwave photons have just enough energy to make polar molecules such as water rotate faster: the food warms up.",
  "em2.ir":"Infrared photons make bonds vibrate (stretch and bend). An IR spectrum shows which bonds a molecule has.",
  "em2.vis":"Visible photons lift electrons to a higher energy level. The colour that is absorbed is missing, so we see the complementary colour.",
  "em2.uv":"UV photons lift electrons and can even break bonds: that is why UV damages skin and fades dyes.",
  "em3":"Ask: why can UV light break bonds when microwaves cannot, even in a strong oven? (Energy per photon, not total power, decides.)",
  "em4":"Shorter wavelength → higher frequency → more energy per photon: microwave < infrared < visible < ultraviolet.",
  "c.bind":"binding energy (MJ/mol, log scale) ← higher","c.count":"electrons (peak height)","c.pes":"photon in, electron out","c.abund":"abundance (%)","c.ion":"ions","c.det":"detector",
  "c.long":"long waves, low energy","c.high":"short waves, high energy","c.Elog":"energy per mole of photons (log scale)",
  "c.pesx":"research lab","c.massx":"space probe","c.dyex":"colorimeter","c.sunx":"beach: sunscreen",
  "q1pes":"On the board: the photoelectron spectrum of {el} has peaks at {list} {u}. Which subshells are these, how many electrons are in each, and which peak is the valence shell?",
  "s1pa":"Peaks from left (highest energy) to right: {list}",
  "s1pb":"Total electrons = {n} = atomic number",
  "s1pc":"Valence peak = lowest energy: {s} at {e}",
  "q1ms":"On the board: {el} has isotopes {list}. Find its average atomic mass.",
  "q1bl":"On the board: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM. Find the absorbance A and the fraction of light transmitted.",
  "q1em":"On the board: {rad} radiation, λ = {lam}. Find the energy of one photon and of one mole of photons.",
  "a1em":"{E} J per photon; {kj}",
  "q2":"A mass spectrum shows two peaks: m/z = {m1} ({f1} %) and m/z = {m2} ({f2} %). What is the average atomic mass?",
  "q3":"A dye has ε = {e} M⁻¹ cm⁻¹. In a {b} cm cuvette a sample reads A = {A}. What is its concentration in µM?",
  "q4":"A photoelectron spectrum has three peaks with electron counts 2 : 2 : {n}. Which element is it?",
  "s4a":"Three peaks → 1s, 2s, 2p",
  "s4b":"Electrons = 2 + 2 + {n} = {z} = atomic number",
  "q5":"Light of wavelength {l} nm hits a molecule. Find the energy of one photon, and per mole of photons.",
  "s5b":"Per mole: × 6.022 × 10²³ = {kj} kJ"
 },
 es:{
   "sw.pes11":"Una luz fuerte arranca electrones de átomos de {el} ({Z} electrón cada uno). Cada pico muestra con qué fuerza se sujeta un grupo de electrones.","sw.pes1N":"Una luz fuerte arranca electrones de átomos de {el} ({Z} electrones cada uno). Cada pico muestra con qué fuerza se sujeta un grupo de electrones.","sw.pes1a1":"En un laboratorio de investigación, una luz fuerte arranca electrones de átomos de {el} ({Z} electrón cada uno). Cada pico muestra con qué fuerza se sujeta un grupo de electrones.","sw.pes1aN":"En un laboratorio de investigación, una luz fuerte arranca electrones de átomos de {el} ({Z} electrones cada uno). Cada pico muestra con qué fuerza se sujeta un grupo de electrones.","sw.pes2":"Los electrones están en grupos (<b>subniveles</b>) a distintas distancias del centro. Los interiores están muy sujetos y necesitan mucha más energía para sacarlos.","sw.pes31":"{el} da {n} pico: {cfg} (el número pequeño es cuántos electrones hay; un pico más alto significa más).","sw.pes3N":"{el} da {n} picos: {cfg} (el número pequeño es cuántos electrones hay; un pico más alto significa más).","sw.pes4":"El 1s interior necesita {E0} MJ/mol (megajulios por mol: energía para un gran lote de átomos); el {s} exterior solo {E} MJ/mol, así que es el <b>más fácil de quitar</b>.","sw.pes4one":"Su único pico, 1s, necesita {E0} MJ/mol (megajulios por mol: energía para un gran lote de átomos).","sw.pesTry":"Pruébalo: elige un elemento con más electrones y mira cómo el pico 1s se mueve a más energía.","sw.msAt":"Una sonda espacial lleva un espectrómetro de masas.","sw.ms1":"Pesa los átomos de {el} uno a uno y los ordena por masa.","sw.ms2":"Los átomos de un elemento pueden tener masas distintas: son los <b>isótopos</b> (mismo elemento, neutrones de más). Cada pico es un isótopo; su altura muestra lo común que es.","sw.ms3":"{el} tiene {n} isótopos: {iso}.","sw.ms3one":"{el} tiene un solo isótopo natural: {iso}.","sw.ms4":"Masa media = (cada masa × su %) sumado ÷ 100 = <b>{avg} u</b> (u: unidad de masa atómica), cerca del más común, {top}.","sw.ms4one":"Así que su masa media es simplemente <b>{avg} u</b> (u: unidad de masa atómica).","sw.msTry":"Pruébalo: elige Cl y mira cómo dos picos dan una media de unos 35.5.","sw.blAt":"Un colorímetro hace pasar luz por una bebida deportiva para medir su colorante.","sw.bl1":"Aquí: fuerza del colorante {eps}, recorrido {b} cm, cantidad {cu} µM (millonésimas de mol por litro).","sw.bl2":"Cuanto más colorante atraviesa la luz, más luz se absorbe. La <b>absorbancia</b> lo cuenta: fuerza × recorrido × cantidad.","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}.","sw.blHiNone":"Eso es más de 1.5: casi no pasa luz, así que la lectura no es fiable. Diluye la bebida con agua y vuelve a medir.","sw.blHiSome":"Eso es más de 1.5: solo pasa el {T} % de la luz, así que la lectura no es fiable. Diluye la bebida con agua y vuelve a medir.","sw.blAll":"Casi toda la luz pasa: hay muy poco colorante para medirlo bien.","sw.blPart":"Pasa el {T} % de la luz. Duplica la cantidad de colorante y la absorbancia se duplica.","sw.blTry":"Pruébalo: mueve el control de concentración y mira cómo el haz se apaga al salir del vaso.","sw.emAt":"El protector solar protege la piel de la luz del sol.","sw.em1":"El tablero muestra luz {rad} con una longitud de onda de {lam} (lo que mide una onda).","sw.em2":"La luz viene en paquetitos llamados <b>fotones</b>. Cuanto más corta es la onda, más energía lleva cada paquete.","sw.eJ":"{x} J (julios)","sw.ekJ":"{x} kJ (kilojulios)","sw.em3mw":"Un mol (un número fijo enorme) de estos fotones lleva {E} de energía: suficiente para hacer girar moléculas.","sw.em3ir":"Un mol (un número fijo enorme) de estos fotones lleva {E} de energía: suficiente para hacer vibrar los enlaces (estirarse y doblarse).","sw.em3vis":"Un mol (un número fijo enorme) de estos fotones lleva {E} de energía: suficiente para hacer que los electrones salten a un nivel más alto.","sw.em3uv":"Un mol (un número fijo enorme) de estos fotones lleva {E} de energía: suficiente para hacer que los electrones salten e incluso romper enlaces.","sw.em4uv":"Los UV pueden romper enlaces; por eso queman la piel y por eso el protector solar los bloquea.","sw.em4mw":"Así calienta la comida un horno de microondas: hace girar las moléculas de agua.","sw.em4ir":"Es el calor que sientes del sol o de una estufa.","sw.em4vis":"El color que se absorbe falta, así que vemos los demás colores.","sw.emTry":"Pruébalo: elige cada tipo de luz, de microondas a UV, y mira cómo crece la barra de energía.",
  "name":"Espectroscopia: PES, espectros de masas y ley de Beer–Lambert",
  "fsub":"PES: picos = subniveles · espectro de masas: picos = isótopos · A = εbc (c en mol/L) · E = hc ÷ λ",
  "idea":"La espectroscopia estudia la materia con luz o con partículas cargadas. Un espectro fotoelectrónico muestra con qué fuerza cada subnivel retiene sus electrones; un espectro de masas muestra los isótopos de un elemento; la absorbancia crece en proporción a la concentración (ley de Beer–Lambert); y cada tipo de luz hace su trabajo: las microondas hacen girar las moléculas, el infrarrojo hace vibrar los enlaces, la luz visible y la UV suben electrones.",
  "p.m":"tipo de espectro","p.el":"elemento","p.rad":"radiación","p.eps":"absortividad molar ε","p.b":"longitud de paso b","p.c":"concentración c",
  "mode0":"espectro fotoelectrónico","mode1":"espectro de masas","mode2":"absorbancia (Beer–Lambert)","mode3":"qué hace cada luz",
  "ex.pes":"🔬 Espectro fotoelectrónico (laboratorio)","ex.mass":"🛰️ Espectro de masas en una sonda espacial","ex.dye":"🥤 Colorímetro: colorante de bebida","ex.sun":"🧴 Protector solar: qué hacen la UV, el IR y las microondas",
  "mol":"mol",
  "v.cfg":"configuración según los picos","v.core":"pico 1s (interno)","v.val":"pico de valencia","v.npk":"número de picos","v.iso":"isótopos","v.avg":"masa atómica promedio Aᵣ","v.A":"absorbancia A","v.T":"luz transmitida T","v.E":"energía de un fotón","v.Emol":"energía por mol de fotones","v.does":"qué hace",
  "rad.mw":"microondas","rad.ir":"infrarrojo","rad.vis":"visible","rad.uv":"ultravioleta",
  "do.mw":"las moléculas giran","do.ir":"los enlaces vibran","do.vis":"los electrones suben","do.uv":"los electrones suben; enlaces pueden romperse",
  "pes1":"{el} (Z = {z}) da {n} picos: {cfg}. Cada pico es un subnivel y su altura es el número de electrones que contiene.",
  "pes2":"El pico 1s a {e1} es el núcleo interno: esos electrones están más cerca del núcleo. El pico {s} a {ev} es la capa de valencia, la más fácil de arrancar.",
  "pes3":"Pregunta: ¿por qué el pico 1s se desplaza a más energía de un elemento al siguiente? (Un protón más atrae más fuerte la misma capa.)",
  "pes4":"En PES, fotones de rayos X o UV arrancan electrones; energía de enlace = energía del fotón − energía cinética del electrón. Los picos 2p quedan algo por debajo de los 2s: los electrones s se acercan más al núcleo.",
  "ms1":"{el}: {list}. Cada pico es un isótopo, colocado en su masa (m/z para iones de carga 1+).",
  "ms2":"Masa atómica promedio = Σ(masa × abundancia) ÷ 100 = {avg} u, más cerca del isótopo más común, {top}.",
  "ms3":"Pregunta: ¿por qué la masa de {el} en la tabla periódica no es un número entero? (Es un promedio ponderado de sus isótopos.)",
  "ms4":"Un espectrómetro de masas convierte los átomos en iones, los acelera y un campo magnético curva más los iones ligeros que los pesados: cada masa llega por separado al detector.",
  "bl1":"Absorbancia: A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ mol por litro) = {A}.",
  "bl2":"Solo pasa el {T} % de la luz (T = 10⁻ᴬ). La absorbancia es proporcional a la concentración: si c se duplica, A se duplica.",
  "bl3":"Pregunta: ¿por qué medimos primero patrones de concentración conocida y trazamos una recta de calibración?",
  "bl4":"Un colorímetro usa el color de luz que la muestra absorbe más (el color complementario), para que la lectura sea más sensible.",
  "bl4hi":"A supera aproximadamente 1.5: llega muy poca luz al detector y la lectura no es fiable. Diluye la muestra y vuelve a medir.",
  "em1":"{rad}: λ = {lam}, así que un fotón lleva E = hc ÷ λ = {E} J, es decir {kj} kJ por mol de fotones.",
  "em2.mw":"Los fotones de microondas tienen la energía justa para hacer girar más rápido moléculas polares como el agua: la comida se calienta.",
  "em2.ir":"Los fotones infrarrojos hacen vibrar los enlaces (estirarse y doblarse). Un espectro IR muestra qué enlaces tiene una molécula.",
  "em2.vis":"Los fotones visibles suben electrones a un nivel de energía mayor. El color absorbido falta, así que vemos el color complementario.",
  "em2.uv":"Los fotones UV suben electrones y hasta pueden romper enlaces: por eso la luz UV daña la piel y destiñe los colorantes.",
  "em3":"Pregunta: ¿por qué la luz UV puede romper enlaces y las microondas no, ni en un horno potente? (Decide la energía por fotón, no la potencia total.)",
  "em4":"Menor longitud de onda → mayor frecuencia → más energía por fotón: microondas < infrarrojo < visible < ultravioleta.",
  "c.bind":"energía de enlace (MJ/mol, escala log) ← mayor","c.count":"electrones (altura del pico)","c.pes":"entra un fotón, sale un electrón","c.abund":"abundancia (%)","c.ion":"iones","c.det":"detector",
  "c.long":"ondas largas, poca energía","c.high":"ondas cortas, mucha energía","c.Elog":"energía por mol de fotones (escala log)",
  "c.pesx":"laboratorio","c.massx":"sonda espacial","c.dyex":"colorímetro","c.sunx":"playa: protector solar",
  "q1pes":"En la pizarra: el espectro fotoelectrónico de {el} tiene picos en {list} {u}. ¿Qué subniveles son, cuántos electrones tiene cada uno y cuál es el pico de valencia?",
  "s1pa":"Picos de izquierda (más energía) a derecha: {list}",
  "s1pb":"Electrones totales = {n} = número atómico",
  "s1pc":"Pico de valencia = el de menor energía: {s} a {e}",
  "q1ms":"En la pizarra: {el} tiene los isótopos {list}. Halla su masa atómica promedio.",
  "q1bl":"En la pizarra: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM. Halla la absorbancia A y la fracción de luz transmitida.",
  "q1em":"En la pizarra: radiación de {rad}, λ = {lam}. Halla la energía de un fotón y la de un mol de fotones.",
  "a1em":"{E} J por fotón; {kj}",
  "q2":"Un espectro de masas muestra dos picos: m/z = {m1} ({f1} %) y m/z = {m2} ({f2} %). ¿Cuál es la masa atómica promedio?",
  "q3":"Un colorante tiene ε = {e} M⁻¹ cm⁻¹. En una cubeta de {b} cm una muestra marca A = {A}. ¿Cuál es su concentración en µM?",
  "q4":"Un espectro fotoelectrónico tiene tres picos con electrones en proporción 2 : 2 : {n}. ¿Qué elemento es?",
  "s4a":"Tres picos → 1s, 2s, 2p",
  "s4b":"Electrones = 2 + 2 + {n} = {z} = número atómico",
  "q5":"Luz de {l} nm de longitud de onda llega a una molécula. Halla la energía de un fotón y por mol de fotones.",
  "s5b":"Por mol: × 6.022 × 10²³ = {kj} kJ"
 },
 hi:{
   "sw.pes11":"तेज़ प्रकाश {el} परमाणुओं (हर एक में {Z} इलेक्ट्रॉन) से इलेक्ट्रॉन बाहर निकालता है। हर शिखर दिखाता है कि इलेक्ट्रॉनों का एक समूह कितनी मज़बूती से पकड़ा गया है।","sw.pes1N":"तेज़ प्रकाश {el} परमाणुओं (हर एक में {Z} इलेक्ट्रॉन) से इलेक्ट्रॉन बाहर निकालता है। हर शिखर दिखाता है कि इलेक्ट्रॉनों का एक समूह कितनी मज़बूती से पकड़ा गया है।","sw.pes1a1":"एक शोध प्रयोगशाला में तेज़ प्रकाश {el} परमाणुओं (हर एक में {Z} इलेक्ट्रॉन) से इलेक्ट्रॉन बाहर निकालता है। हर शिखर दिखाता है कि इलेक्ट्रॉनों का एक समूह कितनी मज़बूती से पकड़ा गया है।","sw.pes1aN":"एक शोध प्रयोगशाला में तेज़ प्रकाश {el} परमाणुओं (हर एक में {Z} इलेक्ट्रॉन) से इलेक्ट्रॉन बाहर निकालता है। हर शिखर दिखाता है कि इलेक्ट्रॉनों का एक समूह कितनी मज़बूती से पकड़ा गया है।","sw.pes2":"इलेक्ट्रॉन केंद्र से अलग-अलग दूरी पर समूहों (<b>उपकोशों</b>) में रहते हैं। अंदर वाले कसकर पकड़े होते हैं और उन्हें निकालने में कहीं ज़्यादा ऊर्जा लगती है।","sw.pes31":"{el} से {n} शिखर मिलते हैं: {cfg} (छोटी संख्या बताती है कितने इलेक्ट्रॉन; ऊँचा शिखर मतलब ज़्यादा)।","sw.pes3N":"{el} से {n} शिखर मिलते हैं: {cfg} (छोटी संख्या बताती है कितने इलेक्ट्रॉन; ऊँचा शिखर मतलब ज़्यादा)।","sw.pes4":"अंदर के 1s को {E0} MJ/mol (मेगाजूल प्रति मोल: परमाणुओं के बड़े झुंड के लिए ऊर्जा) चाहिए; बाहरी {s} को केवल {E} MJ/mol, इसलिए उसे <b>निकालना सबसे आसान</b> है।","sw.pes4one":"इसके अकेले शिखर, 1s, को {E0} MJ/mol (मेगाजूल प्रति मोल: परमाणुओं के बड़े झुंड के लिए ऊर्जा) चाहिए।","sw.pesTry":"करके देखो: ज़्यादा इलेक्ट्रॉन वाला तत्व चुनो और 1s शिखर को ऊँची ऊर्जा की ओर खिसकता देखो।","sw.msAt":"एक अंतरिक्ष यान द्रव्यमान स्पेक्ट्रोमीटर ले जाता है।","sw.ms1":"यह {el} के परमाणुओं को एक-एक करके तौलता है और द्रव्यमान से छाँटता है।","sw.ms2":"एक तत्व के परमाणुओं के द्रव्यमान अलग हो सकते हैं: ये <b>समस्थानिक</b> हैं (वही तत्व, अतिरिक्त न्यूट्रॉन)। हर शिखर एक समस्थानिक है; उसकी ऊँचाई बताती है कि वह कितना आम है।","sw.ms3":"{el} के {n} समस्थानिक हैं: {iso}।","sw.ms3one":"{el} का केवल एक प्राकृतिक समस्थानिक है: {iso}।","sw.ms4":"औसत द्रव्यमान = (हर द्रव्यमान × उसका %) का योग ÷ 100 = <b>{avg} u</b> (u: परमाणु द्रव्यमान इकाई), सबसे आम वाले {top} के पास।","sw.ms4one":"तो इसका औसत द्रव्यमान बस <b>{avg} u</b> है (u: परमाणु द्रव्यमान इकाई)।","sw.msTry":"करके देखो: Cl चुनो और देखो कि दो शिखर लगभग 35.5 का औसत देते हैं।","sw.blAt":"एक वर्णमापी खेल-पेय में से प्रकाश भेजकर उसका रंग नापता है।","sw.bl1":"यहाँ: रंग की शक्ति {eps}, पथ {b} cm, मात्रा {cu} µM (प्रति लीटर मोल का दस-लाखवाँ भाग)।","sw.bl2":"प्रकाश जितने ज़्यादा रंग से गुज़रता है, उतना ज़्यादा प्रकाश सोख लिया जाता है। <b>अवशोषकता</b> इसे गिनती है: शक्ति × पथ × मात्रा।","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}।","sw.blHiNone":"यह 1.5 से ऊपर है: लगभग कोई प्रकाश पार नहीं होता, इसलिए पढ़ाई भरोसेमंद नहीं। पेय में पानी मिलाकर पतला करो और फिर नापो।","sw.blHiSome":"यह 1.5 से ऊपर है: केवल {T} % प्रकाश पार होता है, इसलिए पढ़ाई भरोसेमंद नहीं। पेय में पानी मिलाकर पतला करो और फिर नापो।","sw.blAll":"लगभग सारा प्रकाश पार हो जाता है: ठीक से नापने के लिए रंग बहुत कम है।","sw.blPart":"{T} % प्रकाश पार होता है। रंग की मात्रा दोगुनी करो तो अवशोषकता दोगुनी हो जाती है।","sw.blTry":"करके देखो: सांद्रता स्लाइडर हिलाओ और कप से निकलती किरण को फीका होता देखो।","sw.emAt":"सनस्क्रीन त्वचा को धूप से बचाता है।","sw.em1":"बोर्ड {rad} प्रकाश दिखाता है जिसकी तरंगदैर्ध्य {lam} है (एक तरंग की लंबाई)।","sw.em2":"प्रकाश नन्हे पैकेटों में आता है जिन्हें <b>फ़ोटॉन</b> कहते हैं। तरंग जितनी छोटी, हर पैकेट में उतनी ज़्यादा ऊर्जा।","sw.eJ":"{x} J (जूल)","sw.ekJ":"{x} kJ (किलोजूल)","sw.em3mw":"इन फ़ोटॉनों का एक मोल (एक बहुत बड़ी तय संख्या) {E} ऊर्जा ले जाता है: इतनी कि अणु घूमने लगें।","sw.em3ir":"इन फ़ोटॉनों का एक मोल (एक बहुत बड़ी तय संख्या) {E} ऊर्जा ले जाता है: इतनी कि बंधन कंपन करें (खिंचें और मुड़ें)।","sw.em3vis":"इन फ़ोटॉनों का एक मोल (एक बहुत बड़ी तय संख्या) {E} ऊर्जा ले जाता है: इतनी कि इलेक्ट्रॉन ऊँचे स्तर पर कूद जाएँ।","sw.em3uv":"इन फ़ोटॉनों का एक मोल (एक बहुत बड़ी तय संख्या) {E} ऊर्जा ले जाता है: इतनी कि इलेक्ट्रॉन ऊपर कूदें, और बंधन भी टूट जाएँ।","sw.em4uv":"पराबैंगनी प्रकाश बंधन तोड़ सकता है, इसीलिए वह त्वचा जलाता है और सनस्क्रीन उसे रोकता है।","sw.em4mw":"इसी तरह माइक्रोवेव ओवन खाना गरम करता है: वह पानी के अणुओं को घुमाता है।","sw.em4ir":"यही वह गर्मी है जो तुम्हें सूरज या हीटर से महसूस होती है।","sw.em4vis":"जो रंग सोख लिया जाता है वह गायब होता है, इसलिए हम बाकी रंग देखते हैं।","sw.emTry":"करके देखो: माइक्रोवेव से पराबैंगनी तक हर तरह का प्रकाश चुनो और ऊर्जा की पट्टी बढ़ती देखो।",
  "name":"स्पेक्ट्रमिकी: प्रकाशइलेक्ट्रॉन स्पेक्ट्रम, द्रव्यमान स्पेक्ट्रम और बियर–लैम्बर्ट नियम",
  "fsub":"प्रकाशइलेक्ट्रॉन स्पेक्ट्रम: शिखर = उपकोश · द्रव्यमान स्पेक्ट्रम: शिखर = समस्थानिक · A = εbc (c मोल/लीटर में) · E = hc ÷ λ",
  "idea":"स्पेक्ट्रमिकी प्रकाश या आवेशित कणों से पदार्थ को पढ़ती है। प्रकाशइलेक्ट्रॉन स्पेक्ट्रम बताता है कि हर उपकोश अपने इलेक्ट्रॉनों को कितनी मज़बूती से पकड़ता है; द्रव्यमान स्पेक्ट्रम किसी तत्व के समस्थानिक दिखाता है; अवशोषणांक सांद्रता के अनुपात में बढ़ता है (बियर–लैम्बर्ट नियम); और हर प्रकार का प्रकाश अपना काम करता है: सूक्ष्मतरंगें अणुओं को घुमाती हैं, अवरक्त आबंधों को कंपित करता है, दृश्य और पराबैंगनी प्रकाश इलेक्ट्रॉनों को ऊपर उठाते हैं।",
  "p.m":"स्पेक्ट्रम का प्रकार","p.el":"तत्व","p.rad":"विकिरण","p.eps":"मोलर अवशोषकता ε","p.b":"पथ की लंबाई b","p.c":"सांद्रता c",
  "mode0":"प्रकाशइलेक्ट्रॉन स्पेक्ट्रम","mode1":"द्रव्यमान स्पेक्ट्रम","mode2":"अवशोषणांक (बियर–लैम्बर्ट)","mode3":"कौन-सा प्रकाश क्या करता है",
  "ex.pes":"🔬 प्रकाशइलेक्ट्रॉन स्पेक्ट्रम (शोध प्रयोगशाला)","ex.mass":"🛰️ अंतरिक्ष यान में द्रव्यमान स्पेक्ट्रम","ex.dye":"🥤 वर्णमापी: खेल पेय का रंजक","ex.sun":"🧴 सनस्क्रीन: पराबैंगनी, अवरक्त और सूक्ष्मतरंगें क्या करती हैं",
  "mol":"मोल",
  "v.cfg":"शिखरों से विन्यास","v.core":"1s शिखर (भीतरी)","v.val":"संयोजकता शिखर","v.npk":"शिखरों की संख्या","v.iso":"समस्थानिक","v.avg":"औसत परमाणु द्रव्यमान Aᵣ","v.A":"अवशोषणांक A","v.T":"पार हुआ प्रकाश T","v.E":"एक फ़ोटॉन की ऊर्जा","v.Emol":"एक मोल फ़ोटॉनों की ऊर्जा","v.does":"क्या करता है",
  "rad.mw":"सूक्ष्मतरंग","rad.ir":"अवरक्त","rad.vis":"दृश्य","rad.uv":"पराबैंगनी",
  "do.mw":"अणु घूमते हैं","do.ir":"आबंध कंपन करते हैं","do.vis":"इलेक्ट्रॉन ऊपर कूदते हैं","do.uv":"इलेक्ट्रॉन ऊपर कूदते हैं, आबंध टूट सकते हैं",
  "pes1":"{el} (Z = {z}) के {n} शिखर हैं: {cfg}। हर शिखर एक उपकोश है, और उसकी ऊँचाई उसमें इलेक्ट्रॉनों की संख्या है।",
  "pes2":"{e1} पर 1s शिखर भीतरी कोश है: ये इलेक्ट्रॉन नाभिक के सबसे पास हैं। {ev} पर {s} शिखर संयोजकता कोश है, जिसे निकालना सबसे आसान है।",
  "pes3":"पूछिए: एक तत्व से अगले तत्व में 1s शिखर अधिक ऊर्जा की ओर क्यों खिसकता है? (एक और प्रोटॉन उसी कोश को अधिक ज़ोर से खींचता है।)",
  "pes4":"इस विधि में एक्स-किरण या पराबैंगनी फ़ोटॉन इलेक्ट्रॉन बाहर निकालते हैं; बंधन ऊर्जा = फ़ोटॉन ऊर्जा − इलेक्ट्रॉन की गतिज ऊर्जा। 2p शिखर 2s से थोड़ा नीचे होते हैं: s इलेक्ट्रॉन नाभिक के अधिक पास पहुँचते हैं।",
  "ms1":"{el}: {list}। हर शिखर एक समस्थानिक है, जो अपने द्रव्यमान (1+ आवेश वाले आयनों के लिए m/z) पर बनता है।",
  "ms2":"औसत परमाणु द्रव्यमान = Σ(द्रव्यमान × प्रचुरता) ÷ 100 = {avg} u, जो सबसे आम समस्थानिक {top} के सबसे पास है।",
  "ms3":"पूछिए: आवर्त सारणी में {el} का द्रव्यमान पूर्ण संख्या क्यों नहीं है? (यह उसके समस्थानिकों का भारित औसत है।)",
  "ms4":"द्रव्यमान स्पेक्ट्रोमीटर परमाणुओं को आयन बनाकर तेज़ करता है, फिर चुंबकीय क्षेत्र हल्के आयनों को भारी आयनों से अधिक मोड़ता है, इसलिए हर द्रव्यमान संसूचक पर अलग पहुँचता है।",
  "bl1":"A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ मोल/लीटर) = {A}।",
  "bl2":"केवल {T} % प्रकाश पार होता है (T = 10⁻ᴬ)। अवशोषणांक सांद्रता के समानुपाती है: c दोगुनी तो A दोगुना।",
  "bl3":"पूछिए: हम पहले ज्ञात सांद्रता वाले मानक विलयन मापकर अंशांकन रेखा क्यों बनाते हैं?",
  "bl4":"वर्णमापी उस रंग का प्रकाश लेता है जिसे नमूना सबसे अधिक अवशोषित करता है (पूरक रंग), ताकि माप सबसे संवेदनशील हो।",
  "bl4hi":"A लगभग 1.5 से अधिक है: संसूचक तक बहुत कम प्रकाश पहुँचता है और माप भरोसेमंद नहीं। नमूने को तनु करके फिर मापिए।",
  "em1":"{rad}: λ = {lam}, इसलिए एक फ़ोटॉन की ऊर्जा E = hc ÷ λ = {E} J, यानी प्रति मोल फ़ोटॉन {kj} kJ।",
  "em2.mw":"सूक्ष्मतरंग फ़ोटॉनों में इतनी ही ऊर्जा होती है कि पानी जैसे ध्रुवीय अणु तेज़ घूमें: भोजन गर्म हो जाता है।",
  "em2.ir":"अवरक्त फ़ोटॉन आबंधों को कंपित करते हैं (खिंचना और मुड़ना)। अवरक्त स्पेक्ट्रम बताता है कि अणु में कौन-से आबंध हैं।",
  "em2.vis":"दृश्य फ़ोटॉन इलेक्ट्रॉनों को ऊँचे ऊर्जा स्तर पर उठाते हैं। अवशोषित रंग गायब हो जाता है, इसलिए हमें पूरक रंग दिखता है।",
  "em2.uv":"पराबैंगनी फ़ोटॉन इलेक्ट्रॉनों को उठाते हैं और आबंध भी तोड़ सकते हैं: इसीलिए पराबैंगनी प्रकाश त्वचा को नुकसान पहुँचाता है और रंग फीके करता है।",
  "em3":"पूछिए: पराबैंगनी प्रकाश आबंध तोड़ सकता है पर तेज़ ओवन की सूक्ष्मतरंगें नहीं, क्यों? (प्रति फ़ोटॉन ऊर्जा निर्णय करती है, कुल शक्ति नहीं।)",
  "em4":"छोटी तरंगदैर्घ्य → अधिक आवृत्ति → प्रति फ़ोटॉन अधिक ऊर्जा: सूक्ष्मतरंग < अवरक्त < दृश्य < पराबैंगनी।",
  "c.bind":"बंधन ऊर्जा (MJ/मोल, लघुगणकीय) ← अधिक","c.count":"इलेक्ट्रॉन (शिखर ऊँचाई)","c.pes":"फ़ोटॉन अंदर, इलेक्ट्रॉन बाहर","c.abund":"प्रचुरता (%)","c.ion":"आयन","c.det":"संसूचक",
  "c.long":"लंबी तरंगें, कम ऊर्जा","c.high":"छोटी तरंगें, अधिक ऊर्जा","c.Elog":"प्रति मोल फ़ोटॉन ऊर्जा (लघुगणकीय)",
  "c.pesx":"शोध प्रयोगशाला","c.massx":"अंतरिक्ष यान","c.dyex":"वर्णमापी","c.sunx":"समुद्र तट: सनस्क्रीन",
  "q1pes":"बोर्ड पर: {el} के प्रकाशइलेक्ट्रॉन स्पेक्ट्रम में {list} {u} पर शिखर हैं। ये कौन-से उपकोश हैं, हर एक में कितने इलेक्ट्रॉन हैं, और संयोजकता शिखर कौन-सा है?",
  "s1pa":"बाएँ (अधिक ऊर्जा) से दाएँ शिखर: {list}",
  "s1pb":"कुल इलेक्ट्रॉन = {n} = परमाणु क्रमांक",
  "s1pc":"संयोजकता शिखर = सबसे कम ऊर्जा: {s}, {e} पर",
  "q1ms":"बोर्ड पर: {el} के समस्थानिक {list} हैं। इसका औसत परमाणु द्रव्यमान ज्ञात कीजिए।",
  "q1bl":"बोर्ड पर: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM। अवशोषणांक A और पार हुए प्रकाश का अंश ज्ञात कीजिए।",
  "q1em":"बोर्ड पर: {rad} विकिरण, λ = {lam}। एक फ़ोटॉन की और एक मोल फ़ोटॉनों की ऊर्जा ज्ञात कीजिए।",
  "a1em":"प्रति फ़ोटॉन {E} J; {kj}",
  "q2":"एक द्रव्यमान स्पेक्ट्रम में दो शिखर हैं: m/z = {m1} ({f1} %) और m/z = {m2} ({f2} %)। औसत परमाणु द्रव्यमान क्या है?",
  "q3":"एक रंजक का ε = {e} M⁻¹ cm⁻¹ है। {b} cm की क्यूवेट में एक नमूने का A = {A} आता है। उसकी सांद्रता µM में कितनी है?",
  "q4":"एक प्रकाशइलेक्ट्रॉन स्पेक्ट्रम में तीन शिखर हैं, इलेक्ट्रॉन 2 : 2 : {n}। यह कौन-सा तत्व है?",
  "s4a":"तीन शिखर → 1s, 2s, 2p",
  "s4b":"इलेक्ट्रॉन = 2 + 2 + {n} = {z} = परमाणु क्रमांक",
  "q5":"{l} nm तरंगदैर्घ्य का प्रकाश एक अणु पर पड़ता है। एक फ़ोटॉन की ऊर्जा और प्रति मोल फ़ोटॉन ऊर्जा ज्ञात कीजिए।",
  "s5b":"प्रति मोल: × 6.022 × 10²³ = {kj} kJ"
 },
 te:{
   "sw.pes11":"బలమైన కాంతి {el} పరమాణువుల (ఒక్కోదానిలో {Z} ఎలక్ట్రాన్లు) నుంచి ఎలక్ట్రాన్లను బయటకు నెడుతుంది. ప్రతి శిఖరం ఒక ఎలక్ట్రాన్ సమూహం ఎంత గట్టిగా పట్టుకోబడిందో చూపిస్తుంది.","sw.pes1N":"బలమైన కాంతి {el} పరమాణువుల (ఒక్కోదానిలో {Z} ఎలక్ట్రాన్లు) నుంచి ఎలక్ట్రాన్లను బయటకు నెడుతుంది. ప్రతి శిఖరం ఒక ఎలక్ట్రాన్ సమూహం ఎంత గట్టిగా పట్టుకోబడిందో చూపిస్తుంది.","sw.pes1a1":"ఒక పరిశోధన ప్రయోగశాలలో బలమైన కాంతి {el} పరమాణువుల (ఒక్కోదానిలో {Z} ఎలక్ట్రాన్లు) నుంచి ఎలక్ట్రాన్లను బయటకు నెడుతుంది. ప్రతి శిఖరం ఒక ఎలక్ట్రాన్ సమూహం ఎంత గట్టిగా పట్టుకోబడిందో చూపిస్తుంది.","sw.pes1aN":"ఒక పరిశోధన ప్రయోగశాలలో బలమైన కాంతి {el} పరమాణువుల (ఒక్కోదానిలో {Z} ఎలక్ట్రాన్లు) నుంచి ఎలక్ట్రాన్లను బయటకు నెడుతుంది. ప్రతి శిఖరం ఒక ఎలక్ట్రాన్ సమూహం ఎంత గట్టిగా పట్టుకోబడిందో చూపిస్తుంది.","sw.pes2":"ఎలక్ట్రాన్లు కేంద్రం నుంచి వేర్వేరు దూరాల్లో సమూహాలుగా (<b>ఉపకక్ష్యలు</b>) ఉంటాయి. లోపలివి గట్టిగా పట్టుకోబడి ఉంటాయి, వాటిని బయటకు లాగడానికి చాలా ఎక్కువ శక్తి కావాలి.","sw.pes31":"{el} {n} శిఖరాలను ఇస్తుంది: {cfg} (చిన్న సంఖ్య ఎన్ని ఎలక్ట్రాన్లో చెబుతుంది; ఎత్తైన శిఖరం అంటే ఎక్కువ).","sw.pes3N":"{el} {n} శిఖరాలను ఇస్తుంది: {cfg} (చిన్న సంఖ్య ఎన్ని ఎలక్ట్రాన్లో చెబుతుంది; ఎత్తైన శిఖరం అంటే ఎక్కువ).","sw.pes4":"లోపలి 1s కు {E0} MJ/mol (మోల్‌కు మెగాజౌల్స్: పరమాణువుల పెద్ద గుంపుకు శక్తి) కావాలి; బయటి {s} కు కేవలం {E} MJ/mol, కాబట్టి దాన్ని <b>తీయడం అత్యంత సులభం</b>.","sw.pes4one":"దాని ఏకైక శిఖరం, 1s, కు {E0} MJ/mol (మోల్‌కు మెగాజౌల్స్: పరమాణువుల పెద్ద గుంపుకు శక్తి) కావాలి.","sw.pesTry":"ప్రయత్నించు: ఎక్కువ ఎలక్ట్రాన్లున్న మూలకాన్ని ఎంచుకుని, 1s శిఖరం ఎక్కువ శక్తి వైపు జరగడం చూడు.","sw.msAt":"ఒక అంతరిక్ష నౌక ద్రవ్యరాశి వర్ణపటమాపకాన్ని తీసుకెళ్తుంది.","sw.ms1":"అది {el} పరమాణువులను ఒక్కొక్కటిగా తూచి ద్రవ్యరాశి ప్రకారం విడదీస్తుంది.","sw.ms2":"ఒక మూలకం పరమాణువులకు వేర్వేరు ద్రవ్యరాశులు ఉండవచ్చు: ఇవే <b>సమస్థానీయాలు</b> (అదే మూలకం, అదనపు న్యూట్రాన్లు). ప్రతి శిఖరం ఒక సమస్థానీయం; దాని ఎత్తు అది ఎంత సాధారణమో చూపిస్తుంది.","sw.ms3":"{el} కు {n} సమస్థానీయాలు ఉన్నాయి: {iso}.","sw.ms3one":"{el} కు ఒకే ఒక సహజ సమస్థానీయం ఉంది: {iso}.","sw.ms4":"సగటు ద్రవ్యరాశి = (ప్రతి ద్రవ్యరాశి × దాని %) మొత్తం ÷ 100 = <b>{avg} u</b> (u: పరమాణు ద్రవ్యరాశి ప్రమాణం), అత్యంత సాధారణమైన {top} కి దగ్గరగా.","sw.ms4one":"కాబట్టి దాని సగటు ద్రవ్యరాశి కేవలం <b>{avg} u</b> (u: పరమాణు ద్రవ్యరాశి ప్రమాణం).","sw.msTry":"ప్రయత్నించు: Cl ఎంచుకుని, రెండు శిఖరాలు సుమారు 35.5 సగటు ఇవ్వడం చూడు.","sw.blAt":"ఒక వర్ణమాపకం క్రీడా పానీయం గుండా కాంతిని పంపి దాని రంగును కొలుస్తుంది.","sw.bl1":"ఇక్కడ: రంగు బలం {eps}, మార్గం {b} cm, పరిమాణం {cu} µM (లీటరుకు మోల్‌లో పది లక్షల వంతు).","sw.bl2":"కాంతి ఎంత ఎక్కువ రంగు గుండా వెళ్తే, అంత ఎక్కువ కాంతి పీల్చుకోబడుతుంది. <b>శోషణాంకం</b> దీన్ని లెక్కిస్తుంది: బలం × మార్గం × పరిమాణం.","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}.","sw.blHiNone":"ఇది 1.5 పైన: దాదాపు కాంతి ఏదీ దాటదు, కాబట్టి రీడింగ్ నమ్మదగినది కాదు. పానీయాన్ని నీటితో పలుచన చేసి మళ్లీ కొలువు.","sw.blHiSome":"ఇది 1.5 పైన: కేవలం {T} % కాంతి దాటుతుంది, కాబట్టి రీడింగ్ నమ్మదగినది కాదు. పానీయాన్ని నీటితో పలుచన చేసి మళ్లీ కొలువు.","sw.blAll":"దాదాపు కాంతి అంతా దాటుతుంది: బాగా కొలవడానికి రంగు చాలా తక్కువ.","sw.blPart":"{T} % కాంతి దాటుతుంది. రంగు పరిమాణాన్ని రెట్టింపు చేస్తే శోషణాంకం రెట్టింపవుతుంది.","sw.blTry":"ప్రయత్నించు: గాఢత స్లైడర్‌ను జరుపు, కప్పు నుంచి బయటకు వచ్చే కిరణం మసకబారడం చూడు.","sw.emAt":"సన్‌స్క్రీన్ చర్మాన్ని సూర్యకాంతి నుంచి కాపాడుతుంది.","sw.em1":"బోర్డు {rad} కాంతిని చూపిస్తుంది, దాని తరంగదైర్ఘ్యం {lam} (ఒక తరంగం పొడవు).","sw.em2":"కాంతి <b>ఫోటాన్లు</b> అనే చిన్న పొట్లాలుగా వస్తుంది. తరంగం ఎంత పొట్టిదైతే ప్రతి పొట్లంలో అంత ఎక్కువ శక్తి.","sw.eJ":"{x} J (జౌల్స్)","sw.ekJ":"{x} kJ (కిలోజౌల్స్)","sw.em3mw":"ఈ ఫోటాన్ల ఒక మోల్ (ఒక భారీ స్థిర సంఖ్య) {E} శక్తిని మోస్తుంది: అణువులను తిప్పడానికి సరిపోతుంది.","sw.em3ir":"ఈ ఫోటాన్ల ఒక మోల్ (ఒక భారీ స్థిర సంఖ్య) {E} శక్తిని మోస్తుంది: బంధాలను కంపింపజేయడానికి (సాగడం, వంగడం) సరిపోతుంది.","sw.em3vis":"ఈ ఫోటాన్ల ఒక మోల్ (ఒక భారీ స్థిర సంఖ్య) {E} శక్తిని మోస్తుంది: ఎలక్ట్రాన్లను పై స్థాయికి దూకించడానికి సరిపోతుంది.","sw.em3uv":"ఈ ఫోటాన్ల ఒక మోల్ (ఒక భారీ స్థిర సంఖ్య) {E} శక్తిని మోస్తుంది: ఎలక్ట్రాన్లను పైకి దూకించడానికి, బంధాలను కూడా తెంచడానికి సరిపోతుంది.","sw.em4uv":"అతినీలలోహిత కాంతి బంధాలను తెంచగలదు, అందుకే అది చర్మాన్ని కాలుస్తుంది, సన్‌స్క్రీన్ దాన్ని అడ్డుకుంటుంది.","sw.em4mw":"మైక్రోవేవ్ ఓవెన్ ఆహారాన్ని ఇలాగే వేడి చేస్తుంది: అది నీటి అణువులను తిప్పుతుంది.","sw.em4ir":"సూర్యుడి నుంచి లేదా హీటర్ నుంచి నీకు అనిపించే వెచ్చదనం ఇదే.","sw.em4vis":"పీల్చుకోబడిన రంగు కనిపించదు, కాబట్టి మనం మిగతా రంగులను చూస్తాం.","sw.emTry":"ప్రయత్నించు: మైక్రోవేవ్ నుంచి అతినీలలోహితం వరకు ప్రతి రకం కాంతిని ఎంచుకుని, శక్తి పట్టీ పెరగడం చూడు.",
  "name":"వర్ణపటమితి: ఫోటోఎలక్ట్రాన్ వర్ణపటం, ద్రవ్యరాశి వర్ణపటం, బీర్–లాంబర్ట్ నియమం",
  "fsub":"ఫోటోఎలక్ట్రాన్ వర్ణపటం: శిఖరాలు = ఉపకక్ష్యలు · ద్రవ్యరాశి వర్ణపటం: శిఖరాలు = ఐసోటోపులు · A = εbc (c మోల్/లీటరు) · E = hc ÷ λ",
  "idea":"వర్ణపటమితి కాంతితో లేదా ఆవేశ కణాలతో పదార్థాన్ని చదువుతుంది. ఫోటోఎలక్ట్రాన్ వర్ణపటం ప్రతి ఉపకక్ష్య తన ఎలక్ట్రాన్లను ఎంత గట్టిగా పట్టుకుంటుందో చూపుతుంది; ద్రవ్యరాశి వర్ణపటం ఒక మూలకం ఐసోటోపులను చూపుతుంది; శోషణ గాఢతకు అనులోమంగా పెరుగుతుంది (బీర్–లాంబర్ట్ నియమం); ప్రతి రకం కాంతి తన పని చేస్తుంది: సూక్ష్మ తరంగాలు అణువులను తిప్పుతాయి, పరారుణం బంధాలను కంపింపజేస్తుంది, దృగ్గోచర, అతినీలలోహిత కాంతి ఎలక్ట్రాన్లను పైకి లేపుతాయి.",
  "p.m":"వర్ణపటం రకం","p.el":"మూలకం","p.rad":"వికిరణం","p.eps":"మోలార్ శోషకత ε","p.b":"పథం పొడవు b","p.c":"గాఢత c",
  "mode0":"ఫోటోఎలక్ట్రాన్ వర్ణపటం","mode1":"ద్రవ్యరాశి వర్ణపటం","mode2":"శోషణ (బీర్–లాంబర్ట్)","mode3":"ఏ కాంతి ఏం చేస్తుంది",
  "ex.pes":"🔬 ఫోటోఎలక్ట్రాన్ వర్ణపటం (పరిశోధనశాల)","ex.mass":"🛰️ అంతరిక్ష నౌకలో ద్రవ్యరాశి వర్ణపటం","ex.dye":"🥤 వర్ణమాపకం: క్రీడా పానీయం రంగు","ex.sun":"🧴 సన్‌స్క్రీన్: అతినీలలోహిత, పరారుణ, సూక్ష్మ తరంగాలు ఏం చేస్తాయి",
  "mol":"మోల్",
  "v.cfg":"శిఖరాల నుండి విన్యాసం","v.core":"1s శిఖరం (లోపలి)","v.val":"వేలన్సీ శిఖరం","v.npk":"శిఖరాల సంఖ్య","v.iso":"ఐసోటోపులు","v.avg":"సగటు పరమాణు ద్రవ్యరాశి Aᵣ","v.A":"శోషణ A","v.T":"వెళ్ళిన కాంతి T","v.E":"ఒక ఫోటాన్ శక్తి","v.Emol":"ఒక మోల్ ఫోటాన్ల శక్తి","v.does":"ఏం చేస్తుంది",
  "rad.mw":"సూక్ష్మ తరంగాలు","rad.ir":"పరారుణ","rad.vis":"దృగ్గోచర","rad.uv":"అతినీలలోహిత",
  "do.mw":"అణువులు తిరుగుతాయి","do.ir":"బంధాలు కంపిస్తాయి","do.vis":"ఎలక్ట్రాన్లు పైకి దూకుతాయి","do.uv":"ఎలక్ట్రాన్లు పైకి దూకుతాయి, బంధాలు తెగవచ్చు",
  "pes1":"{el} (Z = {z}) కు {n} శిఖరాలు: {cfg}. ప్రతి శిఖరం ఒక ఉపకక్ష్య, దాని ఎత్తు అందులోని ఎలక్ట్రాన్ల సంఖ్య.",
  "pes2":"{e1} వద్ద 1s శిఖరం లోపలి కక్ష్య: ఆ ఎలక్ట్రాన్లు కేంద్రకానికి అతి దగ్గరగా ఉంటాయి. {ev} వద్ద {s} శిఖరం వేలన్సీ కక్ష్య, దాన్ని తీయడం అతి సులభం.",
  "pes3":"అడగండి: ఒక మూలకం నుండి తర్వాతి దానికి 1s శిఖరం ఎక్కువ శక్తి వైపు ఎందుకు జరుగుతుంది? (ఇంకో ప్రోటాన్ అదే కక్ష్యను గట్టిగా లాగుతుంది.)",
  "pes4":"ఈ పద్ధతిలో ఎక్స్-కిరణ లేదా అతినీలలోహిత ఫోటాన్లు ఎలక్ట్రాన్లను బయటకు నెడతాయి; బంధన శక్తి = ఫోటాన్ శక్తి − ఎలక్ట్రాన్ గతిజ శక్తి. 2p శిఖరాలు 2s కంటే కొంచెం దిగువ: s ఎలక్ట్రాన్లు కేంద్రకానికి దగ్గరగా వెళ్తాయి.",
  "ms1":"{el}: {list}. ప్రతి శిఖరం ఒక ఐసోటోప్, దాని ద్రవ్యరాశి వద్ద (1+ ఆవేశ అయాన్లకు m/z).",
  "ms2":"సగటు పరమాణు ద్రవ్యరాశి = Σ(ద్రవ్యరాశి × లభ్యత) ÷ 100 = {avg} u, అతి సాధారణ ఐసోటోప్ {top} కు దగ్గరగా.",
  "ms3":"అడగండి: ఆవర్తన పట్టికలో {el} ద్రవ్యరాశి పూర్ణ సంఖ్య ఎందుకు కాదు? (అది దాని ఐసోటోపుల భారిత సగటు.)",
  "ms4":"ద్రవ్యరాశి వర్ణపటమాపకం పరమాణువులను అయాన్లుగా మార్చి వేగం పెంచుతుంది; అయస్కాంత క్షేత్రం తేలికైన అయాన్లను బరువైన వాటికంటే ఎక్కువ వంచుతుంది, కాబట్టి ప్రతి ద్రవ్యరాశి గుర్తింపు పరికరాన్ని విడిగా చేరుతుంది.",
  "bl1":"A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ మోల్/లీటరు) = {A}.",
  "bl2":"కాంతిలో {T} % మాత్రమే దాటుతుంది (T = 10⁻ᴬ). శోషణ గాఢతకు అనులోమానుపాతం: c రెట్టింపైతే A రెట్టింపు.",
  "bl3":"అడగండి: మనం ముందుగా తెలిసిన గాఢత గల ప్రమాణ ద్రావణాలను కొలిచి అంశాంకన రేఖ ఎందుకు గీస్తాం?",
  "bl4":"వర్ణమాపకం నమూనా ఎక్కువగా శోషించే రంగు కాంతిని (పూరక రంగు) వాడుతుంది, అందువల్ల కొలత అత్యంత సున్నితంగా ఉంటుంది.",
  "bl4hi":"A సుమారు 1.5 కంటే ఎక్కువ: గుర్తింపు పరికరానికి చాలా తక్కువ కాంతి చేరుతుంది, కొలత నమ్మదగినది కాదు. నమూనాను విలీనం చేసి మళ్ళీ కొలవండి.",
  "em1":"{rad}: λ = {lam}, కాబట్టి ఒక ఫోటాన్ శక్తి E = hc ÷ λ = {E} J, అంటే ఒక మోల్ ఫోటాన్లకు {kj} kJ.",
  "em2.mw":"సూక్ష్మ తరంగ ఫోటాన్లకు నీటి వంటి ధ్రువ అణువులను వేగంగా తిప్పేంత శక్తి మాత్రమే ఉంటుంది: ఆహారం వేడెక్కుతుంది.",
  "em2.ir":"పరారుణ ఫోటాన్లు బంధాలను కంపింపజేస్తాయి (సాగడం, వంగడం). పరారుణ వర్ణపటం అణువులో ఏ బంధాలు ఉన్నాయో చూపుతుంది.",
  "em2.vis":"దృగ్గోచర ఫోటాన్లు ఎలక్ట్రాన్లను పై శక్తి స్థాయికి లేపుతాయి. శోషించిన రంగు లేకపోవడంతో పూరక రంగు కనిపిస్తుంది.",
  "em2.uv":"అతినీలలోహిత ఫోటాన్లు ఎలక్ట్రాన్లను లేపి బంధాలను కూడా తెంపగలవు: అందుకే అవి చర్మానికి హాని చేసి రంగులను వెలిసిపోయేలా చేస్తాయి.",
  "em3":"అడగండి: అతినీలలోహిత కాంతి బంధాలను తెంపగలదు కానీ శక్తివంతమైన ఓవెన్‌లోని సూక్ష్మ తరంగాలు ఎందుకు తెంపలేవు? (ప్రతి ఫోటాన్ శక్తి నిర్ణయిస్తుంది, మొత్తం సామర్థ్యం కాదు.)",
  "em4":"తక్కువ తరంగదైర్ఘ్యం → ఎక్కువ పౌనఃపున్యం → ఫోటాన్‌కు ఎక్కువ శక్తి: సూక్ష్మ తరంగాలు < పరారుణ < దృగ్గోచర < అతినీలలోహిత.",
  "c.bind":"బంధన శక్తి (MJ/మోల్, సంవర్గమాన) ← ఎక్కువ","c.count":"ఎలక్ట్రాన్లు (శిఖరం ఎత్తు)","c.pes":"ఫోటాన్ లోపలికి, ఎలక్ట్రాన్ బయటకు","c.abund":"లభ్యత (%)","c.ion":"అయాన్లు","c.det":"గుర్తింపు పరికరం",
  "c.long":"పొడవైన తరంగాలు, తక్కువ శక్తి","c.high":"పొట్టి తరంగాలు, ఎక్కువ శక్తి","c.Elog":"మోల్ ఫోటాన్ల శక్తి (సంవర్గమాన)",
  "c.pesx":"పరిశోధనశాల","c.massx":"అంతరిక్ష నౌక","c.dyex":"వర్ణమాపకం","c.sunx":"సముద్ర తీరం: సన్‌స్క్రీన్",
  "q1pes":"బోర్డుపై: {el} ఫోటోఎలక్ట్రాన్ వర్ణపటంలో {list} {u} వద్ద శిఖరాలు ఉన్నాయి. ఇవి ఏ ఉపకక్ష్యలు, ఒక్కోదానిలో ఎన్ని ఎలక్ట్రాన్లు, వేలన్సీ శిఖరం ఏది?",
  "s1pa":"ఎడమ (ఎక్కువ శక్తి) నుండి కుడికి శిఖరాలు: {list}",
  "s1pb":"మొత్తం ఎలక్ట్రాన్లు = {n} = పరమాణు సంఖ్య",
  "s1pc":"వేలన్సీ శిఖరం = అతి తక్కువ శక్తి: {s}, {e} వద్ద",
  "q1ms":"బోర్డుపై: {el} ఐసోటోపులు {list}. దాని సగటు పరమాణు ద్రవ్యరాశి కనుగొనండి.",
  "q1bl":"బోర్డుపై: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM. శోషణ A, దాటిన కాంతి భాగం కనుగొనండి.",
  "q1em":"బోర్డుపై: {rad} వికిరణం, λ = {lam}. ఒక ఫోటాన్ శక్తి, ఒక మోల్ ఫోటాన్ల శక్తి కనుగొనండి.",
  "a1em":"ఒక్కో ఫోటాన్‌కు {E} J; {kj}",
  "q2":"ఒక ద్రవ్యరాశి వర్ణపటంలో రెండు శిఖరాలు: m/z = {m1} ({f1} %), m/z = {m2} ({f2} %). సగటు పరమాణు ద్రవ్యరాశి ఎంత?",
  "q3":"ఒక రంగు పదార్థానికి ε = {e} M⁻¹ cm⁻¹. {b} cm క్యువెట్‌లో నమూనా A = {A} చూపింది. దాని గాఢత µM లో ఎంత?",
  "q4":"ఒక ఫోటోఎలక్ట్రాన్ వర్ణపటంలో మూడు శిఖరాలు, ఎలక్ట్రాన్లు 2 : 2 : {n}. ఇది ఏ మూలకం?",
  "s4a":"మూడు శిఖరాలు → 1s, 2s, 2p",
  "s4b":"ఎలక్ట్రాన్లు = 2 + 2 + {n} = {z} = పరమాణు సంఖ్య",
  "q5":"{l} nm తరంగదైర్ఘ్యం గల కాంతి ఒక అణువుపై పడుతుంది. ఒక ఫోటాన్ శక్తి, మోల్ ఫోటాన్ల శక్తి కనుగొనండి.",
  "s5b":"ఒక మోల్‌కు: × 6.022 × 10²³ = {kj} kJ"
 },
 ta:{
   "sw.pes11":"வலுவான ஒளி {el} அணுக்களிலிருந்து (ஒவ்வொன்றிலும் {Z} எலக்ட்ரான்கள்) எலக்ட்ரான்களை வெளியே தள்ளுகிறது. ஒவ்வொரு உச்சியும் ஓர் எலக்ட்ரான் குழு எவ்வளவு இறுக்கமாகப் பிடிக்கப்பட்டுள்ளது எனக் காட்டுகிறது.","sw.pes1N":"வலுவான ஒளி {el} அணுக்களிலிருந்து (ஒவ்வொன்றிலும் {Z} எலக்ட்ரான்கள்) எலக்ட்ரான்களை வெளியே தள்ளுகிறது. ஒவ்வொரு உச்சியும் ஓர் எலக்ட்ரான் குழு எவ்வளவு இறுக்கமாகப் பிடிக்கப்பட்டுள்ளது எனக் காட்டுகிறது.","sw.pes1a1":"ஓர் ஆராய்ச்சி ஆய்வகத்தில் வலுவான ஒளி {el} அணுக்களிலிருந்து (ஒவ்வொன்றிலும் {Z} எலக்ட்ரான்கள்) எலக்ட்ரான்களை வெளியே தள்ளுகிறது. ஒவ்வொரு உச்சியும் ஓர் எலக்ட்ரான் குழு எவ்வளவு இறுக்கமாகப் பிடிக்கப்பட்டுள்ளது எனக் காட்டுகிறது.","sw.pes1aN":"ஓர் ஆராய்ச்சி ஆய்வகத்தில் வலுவான ஒளி {el} அணுக்களிலிருந்து (ஒவ்வொன்றிலும் {Z} எலக்ட்ரான்கள்) எலக்ட்ரான்களை வெளியே தள்ளுகிறது. ஒவ்வொரு உச்சியும் ஓர் எலக்ட்ரான் குழு எவ்வளவு இறுக்கமாகப் பிடிக்கப்பட்டுள்ளது எனக் காட்டுகிறது.","sw.pes2":"எலக்ட்ரான்கள் மையத்திலிருந்து வெவ்வேறு தொலைவுகளில் குழுக்களாக (<b>துணைக்கூடுகள்</b>) உள்ளன. உள்ளே உள்ளவை இறுக்கமாகப் பிடிக்கப்பட்டுள்ளன, அவற்றை வெளியே இழுக்க மிக அதிக ஆற்றல் தேவை.","sw.pes31":"{el} {n} உச்சிகளைத் தருகிறது: {cfg} (சிறிய எண் எத்தனை எலக்ட்ரான்கள் என்பது; உயரமான உச்சி என்றால் அதிகம்).","sw.pes3N":"{el} {n} உச்சிகளைத் தருகிறது: {cfg} (சிறிய எண் எத்தனை எலக்ட்ரான்கள் என்பது; உயரமான உச்சி என்றால் அதிகம்).","sw.pes4":"உள்ளே உள்ள 1s க்கு {E0} MJ/mol (மோலுக்கு மெகாஜூல்: அணுக்களின் பெரிய தொகுப்புக்கான ஆற்றல்) தேவை; வெளியே உள்ள {s} க்கு வெறும் {E} MJ/mol, எனவே அதை <b>அகற்றுவது மிக எளிது</b>.","sw.pes4one":"அதன் ஒரே உச்சியான 1s க்கு {E0} MJ/mol (மோலுக்கு மெகாஜூல்: அணுக்களின் பெரிய தொகுப்புக்கான ஆற்றல்) தேவை.","sw.pesTry":"செய்து பார்: அதிக எலக்ட்ரான்கள் உள்ள தனிமத்தைத் தேர்ந்தெடுத்து, 1s உச்சி அதிக ஆற்றலை நோக்கி நகர்வதைப் பார்.","sw.msAt":"ஒரு விண்கலம் நிறை நிறமாலைமானியை எடுத்துச் செல்கிறது.","sw.ms1":"அது {el} அணுக்களை ஒவ்வொன்றாக எடைபோட்டு நிறைப்படி பிரிக்கிறது.","sw.ms2":"ஒரு தனிமத்தின் அணுக்களுக்கு வெவ்வேறு நிறைகள் இருக்கலாம்: இவை <b>ஐசோடோப்புகள்</b> (அதே தனிமம், கூடுதல் நியூட்ரான்கள்). ஒவ்வொரு உச்சியும் ஓர் ஐசோடோப்பு; அதன் உயரம் அது எவ்வளவு பொதுவானது எனக் காட்டுகிறது.","sw.ms3":"{el} க்கு {n} ஐசோடோப்புகள் உள்ளன: {iso}.","sw.ms3one":"{el} க்கு ஒரே ஓர் இயற்கை ஐசோடோப்பு உள்ளது: {iso}.","sw.ms4":"சராசரி நிறை = (ஒவ்வொரு நிறை × அதன் %) கூட்டுத்தொகை ÷ 100 = <b>{avg} u</b> (u: அணு நிறை அலகு), மிகப் பொதுவான {top} க்கு அருகில்.","sw.ms4one":"எனவே அதன் சராசரி நிறை வெறுமனே <b>{avg} u</b> (u: அணு நிறை அலகு).","sw.msTry":"செய்து பார்: Cl ஐத் தேர்ந்தெடுத்து, இரண்டு உச்சிகள் சுமார் 35.5 சராசரி தருவதைப் பார்.","sw.blAt":"ஒரு நிறமானி விளையாட்டுப் பானத்தின் வழியே ஒளியைச் செலுத்தி அதன் சாயத்தை அளக்கிறது.","sw.bl1":"இங்கே: சாயத்தின் வலிமை {eps}, பாதை {b} cm, அளவு {cu} µM (லிட்டருக்கு மோலின் பத்து லட்சத்தில் ஒரு பங்கு).","sw.bl2":"ஒளி எவ்வளவு அதிகச் சாயத்தின் வழியே செல்கிறதோ, அவ்வளவு அதிக ஒளி உறிஞ்சப்படுகிறது. <b>உறிஞ்சுதிறன்</b> இதை எண்ணுகிறது: வலிமை × பாதை × அளவு.","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}.","sw.blHiNone":"இது 1.5 க்கு மேல்: ஏறக்குறைய ஒளி எதுவும் கடக்கவில்லை, எனவே அளவீடு நம்பகமானதல்ல. பானத்தை நீரால் நீர்த்து மீண்டும் அள.","sw.blHiSome":"இது 1.5 க்கு மேல்: வெறும் {T} % ஒளி மட்டுமே கடக்கிறது, எனவே அளவீடு நம்பகமானதல்ல. பானத்தை நீரால் நீர்த்து மீண்டும் அள.","sw.blAll":"ஏறக்குறைய எல்லா ஒளியும் கடக்கிறது: நன்றாக அளக்கச் சாயம் மிகக் குறைவு.","sw.blPart":"{T} % ஒளி கடக்கிறது. சாயத்தின் அளவை இரு மடங்காக்கினால் உறிஞ்சுதிறன் இரு மடங்காகிறது.","sw.blTry":"செய்து பார்: செறிவு நகர்த்தியை நகர்த்தி, கோப்பையிலிருந்து வெளியேறும் கற்றை மங்குவதைப் பார்.","sw.emAt":"சூரியக் காப்புக் களிம்பு தோலைச் சூரிய ஒளியிலிருந்து காக்கிறது.","sw.em1":"பலகை காட்டும் ஒளி: {rad}; அலைநீளம் {lam} (ஓர் அலையின் நீளம்).","sw.em2":"ஒளி <b>ஃபோட்டான்கள்</b> எனப்படும் சிறு பொட்டலங்களாக வருகிறது. அலை எவ்வளவு குட்டையோ, ஒவ்வொரு பொட்டலமும் அவ்வளவு அதிக ஆற்றல் சுமக்கிறது.","sw.eJ":"{x} J (ஜூல்)","sw.ekJ":"{x} kJ (கிலோஜூல்)","sw.em3mw":"இந்த ஃபோட்டான்களின் ஒரு மோல் (ஒரு மாபெரும் நிலையான எண்) {E} ஆற்றலைச் சுமக்கிறது: மூலக்கூறுகளைச் சுழற்றப் போதுமானது.","sw.em3ir":"இந்த ஃபோட்டான்களின் ஒரு மோல் (ஒரு மாபெரும் நிலையான எண்) {E} ஆற்றலைச் சுமக்கிறது: பிணைப்புகளை அதிரச் செய்யப் (நீள, வளைய) போதுமானது.","sw.em3vis":"இந்த ஃபோட்டான்களின் ஒரு மோல் (ஒரு மாபெரும் நிலையான எண்) {E} ஆற்றலைச் சுமக்கிறது: எலக்ட்ரான்களை உயர்ந்த நிலைக்குத் தாவச் செய்யப் போதுமானது.","sw.em3uv":"இந்த ஃபோட்டான்களின் ஒரு மோல் (ஒரு மாபெரும் நிலையான எண்) {E} ஆற்றலைச் சுமக்கிறது: எலக்ட்ரான்களைத் தாவச் செய்யவும், பிணைப்புகளை உடைக்கவும் கூடப் போதுமானது.","sw.em4uv":"புற ஊதா ஒளி பிணைப்புகளை உடைக்கும், அதனால்தான் அது தோலைச் சுடுகிறது, சூரியக் காப்புக் களிம்பு அதைத் தடுக்கிறது.","sw.em4mw":"நுண்ணலை அடுப்பு உணவை இப்படித்தான் சூடாக்குகிறது: அது நீர் மூலக்கூறுகளைச் சுழற்றுகிறது.","sw.em4ir":"சூரியனிடமிருந்தோ ஹீட்டரிடமிருந்தோ நீ உணரும் வெப்பம் இதுவே.","sw.em4vis":"உறிஞ்சப்பட்ட நிறம் காணாமல் போகிறது, எனவே மற்ற நிறங்களைக் காண்கிறோம்.","sw.emTry":"செய்து பார்: நுண்ணலை முதல் புற ஊதா வரை ஒவ்வொரு வகை ஒளியையும் தேர்ந்தெடுத்து, ஆற்றல் பட்டை வளர்வதைப் பார்.",
  "name":"நிறமாலையியல்: ஒளிமின்னணு நிறமாலை, நிறை நிறமாலை, பியர்–லாம்பர்ட் விதி",
  "fsub":"ஒளிமின்னணு நிறமாலை: உச்சிகள் = துணைக்கூடுகள் · நிறை நிறமாலை: உச்சிகள் = ஐசோடோப்புகள் · A = εbc (c மோல்/லிட்டர்) · E = hc ÷ λ",
  "idea":"நிறமாலையியல் ஒளி அல்லது மின்னூட்டத் துகள்களைக் கொண்டு பொருளைப் படிக்கிறது. ஒளிமின்னணு நிறமாலை ஒவ்வொரு துணைக்கூடும் தன் எலக்ட்ரான்களை எவ்வளவு இறுக்கமாகப் பிடிக்கிறது என்று காட்டுகிறது; நிறை நிறமாலை ஒரு தனிமத்தின் ஐசோடோப்புகளைக் காட்டுகிறது; உறிஞ்சுகை செறிவுக்கு நேர்விகிதத்தில் உயர்கிறது (பியர்–லாம்பர்ட் விதி); ஒவ்வொரு ஒளியும் தன் வேலையைச் செய்கிறது: நுண்ணலைகள் மூலக்கூறுகளைச் சுழற்றுகின்றன, அகச்சிவப்பு பிணைப்புகளை அதிரச் செய்கிறது, கண்ணுறு ஒளியும் புற ஊதாவும் எலக்ட்ரான்களை மேலே உயர்த்துகின்றன.",
  "p.m":"நிறமாலை வகை","p.el":"தனிமம்","p.rad":"கதிர்வீச்சு","p.eps":"மோலார் உறிஞ்சுதிறன் ε","p.b":"பாதை நீளம் b","p.c":"செறிவு c",
  "mode0":"ஒளிமின்னணு நிறமாலை","mode1":"நிறை நிறமாலை","mode2":"உறிஞ்சுகை (பியர்–லாம்பர்ட்)","mode3":"எந்த ஒளி என்ன செய்கிறது",
  "ex.pes":"🔬 ஒளிமின்னணு நிறமாலை (ஆய்வகம்)","ex.mass":"🛰️ விண்கலத்தில் நிறை நிறமாலை","ex.dye":"🥤 நிறமானி: விளையாட்டு பானச் சாயம்","ex.sun":"🧴 சன்ஸ்கிரீன்: புற ஊதா, அகச்சிவப்பு, நுண்ணலை என்ன செய்கின்றன",
  "mol":"மோல்",
  "v.cfg":"உச்சிகளிலிருந்து அமைப்பு","v.core":"1s உச்சி (உட்கூடு)","v.val":"இணைதிறன் உச்சி","v.npk":"உச்சிகளின் எண்ணிக்கை","v.iso":"ஐசோடோப்புகள்","v.avg":"சராசரி அணு நிறை Aᵣ","v.A":"உறிஞ்சுகை A","v.T":"கடந்த ஒளி T","v.E":"ஒரு ஃபோட்டானின் ஆற்றல்","v.Emol":"ஒரு மோல் ஃபோட்டான்களின் ஆற்றல்","v.does":"என்ன செய்கிறது",
  "rad.mw":"நுண்ணலை","rad.ir":"அகச்சிவப்பு","rad.vis":"கண்ணுறு ஒளி","rad.uv":"புற ஊதா",
  "do.mw":"மூலக்கூறுகள் சுழல்கின்றன","do.ir":"பிணைப்புகள் அதிர்கின்றன","do.vis":"எலக்ட்ரான்கள் மேலே தாவுகின்றன","do.uv":"எலக்ட்ரான்கள் தாவுகின்றன, பிணைப்புகள் உடையலாம்",
  "pes1":"{el} (Z = {z}) க்கு {n} உச்சிகள்: {cfg}. ஒவ்வொரு உச்சியும் ஒரு துணைக்கூடு; அதன் உயரம் அதிலுள்ள எலக்ட்ரான்களின் எண்ணிக்கை.",
  "pes2":"{e1} இல் உள்ள 1s உச்சி உட்கூடு: அந்த எலக்ட்ரான்கள் உட்கருவுக்கு மிக அருகில் உள்ளன. {ev} இல் உள்ள {s} உச்சி இணைதிறன் கூடு, அதை நீக்குவது மிக எளிது.",
  "pes3":"கேளுங்கள்: ஒரு தனிமத்திலிருந்து அடுத்ததற்கு 1s உச்சி ஏன் அதிக ஆற்றல் பக்கம் நகர்கிறது? (இன்னொரு புரோட்டான் அதே கூட்டை வலுவாக இழுக்கிறது.)",
  "pes4":"இம்முறையில் எக்ஸ்-கதிர் அல்லது புற ஊதா ஃபோட்டான்கள் எலக்ட்ரான்களை வெளியேற்றுகின்றன; பிணைப்பு ஆற்றல் = ஃபோட்டான் ஆற்றல் − எலக்ட்ரானின் இயக்க ஆற்றல். 2p உச்சிகள் 2s ஐ விடச் சற்றுக் கீழே: s எலக்ட்ரான்கள் உட்கருவுக்கு அருகில் செல்கின்றன.",
  "ms1":"{el}: {list}. ஒவ்வொரு உச்சியும் ஒரு ஐசோடோப்பு, அதன் நிறையில் அமைகிறது (1+ மின்னூட்ட அயனிகளுக்கு m/z).",
  "ms2":"சராசரி அணு நிறை = Σ(நிறை × செழுமை) ÷ 100 = {avg} u, மிகப் பொதுவான ஐசோடோப்பான {top} க்கு அருகில்.",
  "ms3":"கேளுங்கள்: தனிம வரிசை அட்டவணையில் {el} இன் நிறை ஏன் முழு எண் அல்ல? (அது அதன் ஐசோடோப்புகளின் எடையிட்ட சராசரி.)",
  "ms4":"நிறை நிறமாலைமானி அணுக்களை அயனிகளாக்கி வேகப்படுத்துகிறது; காந்தப் புலம் இலேசான அயனிகளைக் கனமானவற்றை விட அதிகமாக வளைக்கிறது, எனவே ஒவ்வொரு நிறையும் உணரியைத் தனியாக அடைகிறது.",
  "bl1":"A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ மோல்/லிட்டர்) = {A}.",
  "bl2":"ஒளியில் {T} % மட்டுமே கடக்கிறது (T = 10⁻ᴬ). உறிஞ்சுகை செறிவுக்கு நேர்விகிதம்: c இரட்டித்தால் A இரட்டிக்கும்.",
  "bl3":"கேளுங்கள்: முதலில் அறிந்த செறிவுள்ள தரக் கரைசல்களை அளந்து அளவீட்டுக் கோடு ஏன் வரைகிறோம்?",
  "bl4":"நிறமானி மாதிரி அதிகம் உறிஞ்சும் நிற ஒளியை (நிரப்பு நிறம்) பயன்படுத்துகிறது, அதனால் அளவீடு மிக நுட்பமாகிறது.",
  "bl4hi":"A சுமார் 1.5 ஐ விட அதிகம்: உணரிக்கு மிகக் குறைந்த ஒளியே சேர்கிறது, அளவீடு நம்பகமில்லை. மாதிரியை நீர்த்து மீண்டும் அளவிடுங்கள்.",
  "em1":"{rad}: λ = {lam}, எனவே ஒரு ஃபோட்டானின் ஆற்றல் E = hc ÷ λ = {E} J, அதாவது ஒரு மோல் ஃபோட்டான்களுக்கு {kj} kJ.",
  "em2.mw":"நுண்ணலை ஃபோட்டான்களுக்கு நீர் போன்ற முனைவு மூலக்கூறுகளை வேகமாகச் சுழற்றும் அளவு ஆற்றல் மட்டுமே உள்ளது: உணவு சூடாகிறது.",
  "em2.ir":"அகச்சிவப்பு ஃபோட்டான்கள் பிணைப்புகளை அதிரச் செய்கின்றன (நீள்தல், வளைதல்). அகச்சிவப்பு நிறமாலை மூலக்கூறில் எந்தப் பிணைப்புகள் உள்ளன எனக் காட்டுகிறது.",
  "em2.vis":"கண்ணுறு ஃபோட்டான்கள் எலக்ட்ரான்களை உயர் ஆற்றல் மட்டத்திற்கு உயர்த்துகின்றன. உறிஞ்சப்பட்ட நிறம் இல்லாததால் நிரப்பு நிறம் தெரிகிறது.",
  "em2.uv":"புற ஊதா ஃபோட்டான்கள் எலக்ட்ரான்களை உயர்த்துவதோடு பிணைப்புகளையும் உடைக்கலாம்: அதனால்தான் அவை தோலைப் பாதித்து நிறங்களை மங்கச் செய்கின்றன.",
  "em3":"கேளுங்கள்: புற ஊதா ஒளி பிணைப்புகளை உடைக்க முடியும், ஆனால் வலுவான அடுப்பின் நுண்ணலைகளால் ஏன் முடியாது? (ஒரு ஃபோட்டானின் ஆற்றலே தீர்மானிக்கிறது, மொத்தத் திறன் அல்ல.)",
  "em4":"குறைந்த அலைநீளம் → அதிக அதிர்வெண் → ஒரு ஃபோட்டானுக்கு அதிக ஆற்றல்: நுண்ணலை < அகச்சிவப்பு < கண்ணுறு ஒளி < புற ஊதா.",
  "c.bind":"பிணைப்பு ஆற்றல் (MJ/மோல், மடக்கை) ← அதிகம்","c.count":"எலக்ட்ரான்கள் (உச்சி உயரம்)","c.pes":"ஃபோட்டான் உள்ளே, எலக்ட்ரான் வெளியே","c.abund":"செழுமை (%)","c.ion":"அயனிகள்","c.det":"உணரி",
  "c.long":"நீண்ட அலைகள், குறைந்த ஆற்றல்","c.high":"குறுகிய அலைகள், அதிக ஆற்றல்","c.Elog":"மோல் ஃபோட்டான் ஆற்றல் (மடக்கை)",
  "c.pesx":"ஆய்வகம்","c.massx":"விண்கலம்","c.dyex":"நிறமானி","c.sunx":"கடற்கரை: சன்ஸ்கிரீன்",
  "q1pes":"பலகையில்: {el} இன் ஒளிமின்னணு நிறமாலையில் {list} {u} இல் உச்சிகள் உள்ளன. இவை எந்தத் துணைக்கூடுகள், ஒவ்வொன்றிலும் எத்தனை எலக்ட்ரான்கள், இணைதிறன் உச்சி எது?",
  "s1pa":"இடமிருந்து (அதிக ஆற்றல்) வலமாக உச்சிகள்: {list}",
  "s1pb":"மொத்த எலக்ட்ரான்கள் = {n} = அணு எண்",
  "s1pc":"இணைதிறன் உச்சி = மிகக் குறைந்த ஆற்றல்: {s}, {e} இல்",
  "q1ms":"பலகையில்: {el} இன் ஐசோடோப்புகள் {list}. அதன் சராசரி அணு நிறையைக் காண்க.",
  "q1bl":"பலகையில்: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM. உறிஞ்சுகை A மற்றும் கடந்த ஒளியின் பின்னம் காண்க.",
  "q1em":"பலகையில்: {rad} கதிர்வீச்சு, λ = {lam}. ஒரு ஃபோட்டானின் ஆற்றலையும் ஒரு மோல் ஃபோட்டான்களின் ஆற்றலையும் காண்க.",
  "a1em":"ஒரு ஃபோட்டானுக்கு {E} J; {kj}",
  "q2":"ஒரு நிறை நிறமாலையில் இரண்டு உச்சிகள்: m/z = {m1} ({f1} %), m/z = {m2} ({f2} %). சராசரி அணு நிறை என்ன?",
  "q3":"ஒரு சாயத்தின் ε = {e} M⁻¹ cm⁻¹. {b} cm குவெட்டில் ஒரு மாதிரி A = {A} காட்டுகிறது. அதன் செறிவு µM இல் எவ்வளவு?",
  "q4":"ஒரு ஒளிமின்னணு நிறமாலையில் மூன்று உச்சிகள், எலக்ட்ரான்கள் 2 : 2 : {n}. இது எந்தத் தனிமம்?",
  "s4a":"மூன்று உச்சிகள் → 1s, 2s, 2p",
  "s4b":"எலக்ட்ரான்கள் = 2 + 2 + {n} = {z} = அணு எண்",
  "q5":"{l} nm அலைநீள ஒளி ஒரு மூலக்கூறின் மீது படுகிறது. ஒரு ஃபோட்டானின் ஆற்றலையும் ஒரு மோலுக்கான ஆற்றலையும் காண்க.",
  "s5b":"ஒரு மோலுக்கு: × 6.022 × 10²³ = {kj} kJ"
 },
 kn:{
   "sw.pes11":"ಬಲವಾದ ಬೆಳಕು {el} ಪರಮಾಣುಗಳಿಂದ (ಪ್ರತಿಯೊಂದರಲ್ಲಿ {Z} ಇಲೆಕ್ಟ್ರಾನುಗಳು) ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಹೊರಹಾಕುತ್ತದೆ. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಗುಂಪು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.pes1N":"ಬಲವಾದ ಬೆಳಕು {el} ಪರಮಾಣುಗಳಿಂದ (ಪ್ರತಿಯೊಂದರಲ್ಲಿ {Z} ಇಲೆಕ್ಟ್ರಾನುಗಳು) ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಹೊರಹಾಕುತ್ತದೆ. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಗುಂಪು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.pes1a1":"ಒಂದು ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬಲವಾದ ಬೆಳಕು {el} ಪರಮಾಣುಗಳಿಂದ (ಪ್ರತಿಯೊಂದರಲ್ಲಿ {Z} ಇಲೆಕ್ಟ್ರಾನುಗಳು) ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಹೊರಹಾಕುತ್ತದೆ. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಗುಂಪು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.pes1aN":"ಒಂದು ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬಲವಾದ ಬೆಳಕು {el} ಪರಮಾಣುಗಳಿಂದ (ಪ್ರತಿಯೊಂದರಲ್ಲಿ {Z} ಇಲೆಕ್ಟ್ರಾನುಗಳು) ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಹೊರಹಾಕುತ್ತದೆ. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಗುಂಪು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.pes2":"ಇಲೆಕ್ಟ್ರಾನುಗಳು ಕೇಂದ್ರದಿಂದ ಬೇರೆ ಬೇರೆ ದೂರಗಳಲ್ಲಿ ಗುಂಪುಗಳಾಗಿ (<b>ಉಪಕವಚಗಳು</b>) ಇರುತ್ತವೆ. ಒಳಗಿನವು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿವೆ, ಅವನ್ನು ಹೊರತೆಗೆಯಲು ಬಹಳ ಹೆಚ್ಚು ಶಕ್ತಿ ಬೇಕು.","sw.pes31":"{el} {n} ಶಿಖರಗಳನ್ನು ಕೊಡುತ್ತದೆ: {cfg} (ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನುಗಳು ಎಂಬುದು; ಎತ್ತರದ ಶಿಖರ ಎಂದರೆ ಹೆಚ್ಚು).","sw.pes3N":"{el} {n} ಶಿಖರಗಳನ್ನು ಕೊಡುತ್ತದೆ: {cfg} (ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನುಗಳು ಎಂಬುದು; ಎತ್ತರದ ಶಿಖರ ಎಂದರೆ ಹೆಚ್ಚು).","sw.pes4":"ಒಳಗಿನ 1s ಗೆ {E0} MJ/mol (ಮೋಲ್‌ಗೆ ಮೆಗಾಜೂಲ್: ಪರಮಾಣುಗಳ ದೊಡ್ಡ ಗುಂಪಿಗೆ ಶಕ್ತಿ) ಬೇಕು; ಹೊರಗಿನ {s} ಗೆ ಕೇವಲ {E} MJ/mol, ಆದ್ದರಿಂದ ಅದನ್ನು <b>ತೆಗೆಯುವುದು ಅತಿ ಸುಲಭ</b>.","sw.pes4one":"ಅದರ ಏಕೈಕ ಶಿಖರ, 1s, ಗೆ {E0} MJ/mol (ಮೋಲ್‌ಗೆ ಮೆಗಾಜೂಲ್: ಪರಮಾಣುಗಳ ದೊಡ್ಡ ಗುಂಪಿಗೆ ಶಕ್ತಿ) ಬೇಕು.","sw.pesTry":"ಮಾಡಿ ನೋಡು: ಹೆಚ್ಚು ಇಲೆಕ್ಟ್ರಾನುಗಳಿರುವ ಧಾತುವನ್ನು ಆರಿಸಿ, 1s ಶಿಖರ ಹೆಚ್ಚು ಶಕ್ತಿಯ ಕಡೆ ಸರಿಯುವುದನ್ನು ನೋಡು.","sw.msAt":"ಒಂದು ಅಂತರಿಕ್ಷ ನೌಕೆ ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪಕವನ್ನು ಒಯ್ಯುತ್ತದೆ.","sw.ms1":"ಅದು {el} ಪರಮಾಣುಗಳನ್ನು ಒಂದೊಂದಾಗಿ ತೂಗಿ ದ್ರವ್ಯರಾಶಿಯ ಪ್ರಕಾರ ವಿಂಗಡಿಸುತ್ತದೆ.","sw.ms2":"ಒಂದು ಧಾತುವಿನ ಪರಮಾಣುಗಳಿಗೆ ಬೇರೆ ಬೇರೆ ದ್ರವ್ಯರಾಶಿಗಳಿರಬಹುದು: ಇವು <b>ಸಮಸ್ಥಾನಿಗಳು</b> (ಅದೇ ಧಾತು, ಹೆಚ್ಚುವರಿ ನ್ಯೂಟ್ರಾನುಗಳು). ಪ್ರತಿ ಶಿಖರ ಒಂದು ಸಮಸ್ಥಾನಿ; ಅದರ ಎತ್ತರ ಅದು ಎಷ್ಟು ಸಾಮಾನ್ಯ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.ms3":"{el} ಗೆ {n} ಸಮಸ್ಥಾನಿಗಳಿವೆ: {iso}.","sw.ms3one":"{el} ಗೆ ಒಂದೇ ಒಂದು ನೈಸರ್ಗಿಕ ಸಮಸ್ಥಾನಿ ಇದೆ: {iso}.","sw.ms4":"ಸರಾಸರಿ ದ್ರವ್ಯರಾಶಿ = (ಪ್ರತಿ ದ್ರವ್ಯರಾಶಿ × ಅದರ %) ಮೊತ್ತ ÷ 100 = <b>{avg} u</b> (u: ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ ಏಕಮಾನ), ಅತಿ ಸಾಮಾನ್ಯವಾದ {top} ಗೆ ಹತ್ತಿರ.","sw.ms4one":"ಆದ್ದರಿಂದ ಅದರ ಸರಾಸರಿ ದ್ರವ್ಯರಾಶಿ ಕೇವಲ <b>{avg} u</b> (u: ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ ಏಕಮಾನ).","sw.msTry":"ಮಾಡಿ ನೋಡು: Cl ಆರಿಸಿ, ಎರಡು ಶಿಖರಗಳು ಸುಮಾರು 35.5 ಸರಾಸರಿ ಕೊಡುವುದನ್ನು ನೋಡು.","sw.blAt":"ಒಂದು ವರ್ಣಮಾಪಕ ಕ್ರೀಡಾ ಪಾನೀಯದ ಮೂಲಕ ಬೆಳಕು ಹಾಯಿಸಿ ಅದರ ಬಣ್ಣವನ್ನು ಅಳೆಯುತ್ತದೆ.","sw.bl1":"ಇಲ್ಲಿ: ಬಣ್ಣದ ಶಕ್ತಿ {eps}, ಹಾದಿ {b} cm, ಪ್ರಮಾಣ {cu} µM (ಲೀಟರ್‌ಗೆ ಮೋಲ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ).","sw.bl2":"ಬೆಳಕು ಎಷ್ಟು ಹೆಚ್ಚು ಬಣ್ಣದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೋ ಅಷ್ಟು ಹೆಚ್ಚು ಬೆಳಕು ಹೀರಲ್ಪಡುತ್ತದೆ. <b>ಹೀರಿಕೆ</b> ಇದನ್ನು ಎಣಿಸುತ್ತದೆ: ಶಕ್ತಿ × ಹಾದಿ × ಪ್ರಮಾಣ.","sw.bl3":"{eps} × {b} × {cu} ÷ 1,000,000 {res}.","sw.blHiNone":"ಇದು 1.5 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಬಹುತೇಕ ಬೆಳಕು ದಾಟುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಓದುವಿಕೆ ನಂಬಲರ್ಹವಲ್ಲ. ಪಾನೀಯವನ್ನು ನೀರಿನಿಂದ ತೆಳುಗೊಳಿಸಿ ಮತ್ತೆ ಅಳೆ.","sw.blHiSome":"ಇದು 1.5 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಕೇವಲ {T} % ಬೆಳಕು ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಓದುವಿಕೆ ನಂಬಲರ್ಹವಲ್ಲ. ಪಾನೀಯವನ್ನು ನೀರಿನಿಂದ ತೆಳುಗೊಳಿಸಿ ಮತ್ತೆ ಅಳೆ.","sw.blAll":"ಬಹುತೇಕ ಎಲ್ಲ ಬೆಳಕು ದಾಟುತ್ತದೆ: ಚೆನ್ನಾಗಿ ಅಳೆಯಲು ಬಣ್ಣ ತುಂಬಾ ಕಡಿಮೆ.","sw.blPart":"{T} % ಬೆಳಕು ದಾಟುತ್ತದೆ. ಬಣ್ಣದ ಪ್ರಮಾಣ ಎರಡು ಪಟ್ಟು ಮಾಡಿದರೆ ಹೀರಿಕೆ ಎರಡು ಪಟ್ಟಾಗುತ್ತದೆ.","sw.blTry":"ಮಾಡಿ ನೋಡು: ಸಾಂದ್ರತೆ ಸ್ಲೈಡರ್ ಸರಿಸು, ಕಪ್‌ನಿಂದ ಹೊರಬರುವ ಕಿರಣ ಮಸುಕಾಗುವುದನ್ನು ನೋಡು.","sw.emAt":"ಸನ್‌ಸ್ಕ್ರೀನ್ ಚರ್ಮವನ್ನು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ರಕ್ಷಿಸುತ್ತದೆ.","sw.em1":"ಫಲಕ ತೋರಿಸುವ ಬೆಳಕು: {rad}; ತರಂಗದೂರ {lam} (ಒಂದು ತರಂಗದ ಉದ್ದ).","sw.em2":"ಬೆಳಕು <b>ಫೋಟಾನುಗಳು</b> ಎಂಬ ಚಿಕ್ಕ ಪೊಟ್ಟಣಗಳಾಗಿ ಬರುತ್ತದೆ. ತರಂಗ ಎಷ್ಟು ಗಿಡ್ಡವೋ ಪ್ರತಿ ಪೊಟ್ಟಣ ಅಷ್ಟು ಹೆಚ್ಚು ಶಕ್ತಿ ಒಯ್ಯುತ್ತದೆ.","sw.eJ":"{x} J (ಜೂಲ್)","sw.ekJ":"{x} kJ (ಕಿಲೋಜೂಲ್)","sw.em3mw":"ಈ ಫೋಟಾನುಗಳ ಒಂದು ಮೋಲ್ (ಒಂದು ಬೃಹತ್ ಸ್ಥಿರ ಸಂಖ್ಯೆ) {E} ಶಕ್ತಿಯನ್ನು ಒಯ್ಯುತ್ತದೆ: ಅಣುಗಳನ್ನು ತಿರುಗಿಸಲು ಸಾಕು.","sw.em3ir":"ಈ ಫೋಟಾನುಗಳ ಒಂದು ಮೋಲ್ (ಒಂದು ಬೃಹತ್ ಸ್ಥಿರ ಸಂಖ್ಯೆ) {E} ಶಕ್ತಿಯನ್ನು ಒಯ್ಯುತ್ತದೆ: ಬಂಧಗಳನ್ನು ಕಂಪಿಸಲು (ಹಿಗ್ಗಲು, ಬಾಗಲು) ಸಾಕು.","sw.em3vis":"ಈ ಫೋಟಾನುಗಳ ಒಂದು ಮೋಲ್ (ಒಂದು ಬೃಹತ್ ಸ್ಥಿರ ಸಂಖ್ಯೆ) {E} ಶಕ್ತಿಯನ್ನು ಒಯ್ಯುತ್ತದೆ: ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಮೇಲಿನ ಮಟ್ಟಕ್ಕೆ ಜಿಗಿಸಲು ಸಾಕು.","sw.em3uv":"ಈ ಫೋಟಾನುಗಳ ಒಂದು ಮೋಲ್ (ಒಂದು ಬೃಹತ್ ಸ್ಥಿರ ಸಂಖ್ಯೆ) {E} ಶಕ್ತಿಯನ್ನು ಒಯ್ಯುತ್ತದೆ: ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಜಿಗಿಸಲು, ಬಂಧಗಳನ್ನು ಮುರಿಯಲು ಕೂಡ ಸಾಕು.","sw.em4uv":"ಅತಿನೇರಳೆ ಬೆಳಕು ಬಂಧಗಳನ್ನು ಮುರಿಯಬಲ್ಲದು, ಅದಕ್ಕೇ ಅದು ಚರ್ಮವನ್ನು ಸುಡುತ್ತದೆ ಮತ್ತು ಸನ್‌ಸ್ಕ್ರೀನ್ ಅದನ್ನು ತಡೆಯುತ್ತದೆ.","sw.em4mw":"ಮೈಕ್ರೋವೇವ್ ಒಲೆ ಆಹಾರವನ್ನು ಹೀಗೆಯೇ ಬಿಸಿ ಮಾಡುತ್ತದೆ: ಅದು ನೀರಿನ ಅಣುಗಳನ್ನು ತಿರುಗಿಸುತ್ತದೆ.","sw.em4ir":"ಸೂರ್ಯನಿಂದ ಅಥವಾ ಹೀಟರ್‌ನಿಂದ ನಿನಗೆ ಅನಿಸುವ ಬೆಚ್ಚನೆ ಇದೇ.","sw.em4vis":"ಹೀರಲ್ಪಟ್ಟ ಬಣ್ಣ ಕಾಣೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ನಾವು ಉಳಿದ ಬಣ್ಣಗಳನ್ನು ನೋಡುತ್ತೇವೆ.","sw.emTry":"ಮಾಡಿ ನೋಡು: ಮೈಕ್ರೋವೇವ್‌ನಿಂದ ಅತಿನೇರಳೆವರೆಗೆ ಪ್ರತಿ ಬಗೆಯ ಬೆಳಕನ್ನು ಆರಿಸಿ, ಶಕ್ತಿಯ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ರೋಹಿತಶಾಸ್ತ್ರ: ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತ, ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ, ಬಿಯರ್–ಲ್ಯಾಂಬರ್ಟ್ ನಿಯಮ",
  "fsub":"ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತ: ಶಿಖರಗಳು = ಉಪಕವಚಗಳು · ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ: ಶಿಖರಗಳು = ಸಮಸ್ಥಾನಿಗಳು · A = εbc (c ಮೋಲ್/ಲೀಟರ್) · E = hc ÷ λ",
  "idea":"ರೋಹಿತಶಾಸ್ತ್ರವು ಬೆಳಕು ಅಥವಾ ಆವೇಶಿತ ಕಣಗಳಿಂದ ದ್ರವ್ಯವನ್ನು ಓದುತ್ತದೆ. ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತವು ಪ್ರತಿ ಉಪಕವಚ ತನ್ನ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿದಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ; ದ್ರವ್ಯರಾಶಿ ರೋಹಿತವು ಧಾತುವಿನ ಸಮಸ್ಥಾನಿಗಳನ್ನು ತೋರಿಸುತ್ತದೆ; ಹೀರುವಿಕೆ ಸಾಂದ್ರತೆಗೆ ಅನುಪಾತವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ (ಬಿಯರ್–ಲ್ಯಾಂಬರ್ಟ್ ನಿಯಮ); ಪ್ರತಿ ಬಗೆಯ ಬೆಳಕು ತನ್ನ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಸೂಕ್ಷ್ಮತರಂಗಗಳು ಅಣುಗಳನ್ನು ತಿರುಗಿಸುತ್ತವೆ, ಅವಗೆಂಪು ಬಂಧಗಳನ್ನು ಕಂಪಿಸುತ್ತದೆ, ಗೋಚರ ಮತ್ತು ಅತಿನೇರಳೆ ಬೆಳಕು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಮೇಲೆತ್ತುತ್ತವೆ.",
  "p.m":"ರೋಹಿತದ ಬಗೆ","p.el":"ಧಾತು","p.rad":"ವಿಕಿರಣ","p.eps":"ಮೋಲಾರ್ ಹೀರುವಿಕೆ ಗುಣಾಂಕ ε","p.b":"ಪಥದ ಉದ್ದ b","p.c":"ಸಾಂದ್ರತೆ c",
  "mode0":"ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತ","mode1":"ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","mode2":"ಹೀರುವಿಕೆ (ಬಿಯರ್–ಲ್ಯಾಂಬರ್ಟ್)","mode3":"ಯಾವ ಬೆಳಕು ಏನು ಮಾಡುತ್ತದೆ",
  "ex.pes":"🔬 ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತ (ಸಂಶೋಧನಾಲಯ)","ex.mass":"🛰️ ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಯಲ್ಲಿ ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ex.dye":"🥤 ವರ್ಣಮಾಪಕ: ಕ್ರೀಡಾ ಪಾನೀಯದ ಬಣ್ಣ","ex.sun":"🧴 ಸನ್‌ಸ್ಕ್ರೀನ್: ಅತಿನೇರಳೆ, ಅವಗೆಂಪು, ಸೂಕ್ಷ್ಮತರಂಗ ಏನು ಮಾಡುತ್ತವೆ",
  "mol":"ಮೋಲ್",
  "v.cfg":"ಶಿಖರಗಳಿಂದ ವಿನ್ಯಾಸ","v.core":"1s ಶಿಖರ (ಒಳಗಿನ)","v.val":"ವೇಲೆನ್ಸಿ ಶಿಖರ","v.npk":"ಶಿಖರಗಳ ಸಂಖ್ಯೆ","v.iso":"ಸಮಸ್ಥಾನಿಗಳು","v.avg":"ಸರಾಸರಿ ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ Aᵣ","v.A":"ಹೀರುವಿಕೆ A","v.T":"ಹಾದುಹೋದ ಬೆಳಕು T","v.E":"ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ","v.Emol":"ಒಂದು ಮೋಲ್ ಫೋಟಾನ್‌ಗಳ ಶಕ್ತಿ","v.does":"ಏನು ಮಾಡುತ್ತದೆ",
  "rad.mw":"ಸೂಕ್ಷ್ಮತರಂಗ","rad.ir":"ಅವಗೆಂಪು","rad.vis":"ಗೋಚರ ಬೆಳಕು","rad.uv":"ಅತಿನೇರಳೆ",
  "do.mw":"ಅಣುಗಳು ತಿರುಗುತ್ತವೆ","do.ir":"ಬಂಧಗಳು ಕಂಪಿಸುತ್ತವೆ","do.vis":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮೇಲೆ ಜಿಗಿಯುತ್ತವೆ","do.uv":"ಇಲೆಕ್ಟ್ರಾನ್ ಜಿಗಿತ, ಬಂಧ ಮುರಿಯಬಹುದು",
  "pes1":"{el} (Z = {z}) ಗೆ {n} ಶಿಖರಗಳು: {cfg}. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಉಪಕವಚ; ಅದರ ಎತ್ತರ ಅದರಲ್ಲಿನ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ.",
  "pes2":"{e1} ನಲ್ಲಿರುವ 1s ಶಿಖರ ಒಳಗಿನ ಕವಚ: ಆ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬೀಜಕೇಂದ್ರಕ್ಕೆ ಅತಿ ಹತ್ತಿರ. {ev} ನಲ್ಲಿರುವ {s} ಶಿಖರ ವೇಲೆನ್ಸಿ ಕವಚ, ಅದನ್ನು ತೆಗೆಯುವುದು ಅತಿ ಸುಲಭ.",
  "pes3":"ಕೇಳಿ: ಒಂದು ಧಾತುವಿನಿಂದ ಮುಂದಿನದಕ್ಕೆ 1s ಶಿಖರ ಹೆಚ್ಚು ಶಕ್ತಿಯ ಕಡೆಗೆ ಏಕೆ ಸರಿಯುತ್ತದೆ? (ಇನ್ನೊಂದು ಪ್ರೋಟಾನ್ ಅದೇ ಕವಚವನ್ನು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ.)",
  "pes4":"ಈ ವಿಧಾನದಲ್ಲಿ ಕ್ಷ-ಕಿರಣ ಅಥವಾ ಅತಿನೇರಳೆ ಫೋಟಾನ್‌ಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹೊರಹಾಕುತ್ತವೆ; ಬಂಧನ ಶಕ್ತಿ = ಫೋಟಾನ್ ಶಕ್ತಿ − ಇಲೆಕ್ಟ್ರಾನ್‌ನ ಚಲನ ಶಕ್ತಿ. 2p ಶಿಖರಗಳು 2s ಗಿಂತ ಸ್ವಲ್ಪ ಕೆಳಗೆ: s ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬೀಜಕೇಂದ್ರಕ್ಕೆ ಹತ್ತಿರ ಹೋಗುತ್ತವೆ.",
  "ms1":"{el}: {list}. ಪ್ರತಿ ಶಿಖರ ಒಂದು ಸಮಸ್ಥಾನಿ, ಅದರ ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ ಮೂಡುತ್ತದೆ (1+ ಆವೇಶದ ಅಯಾನುಗಳಿಗೆ m/z).",
  "ms2":"ಸರಾಸರಿ ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ = Σ(ದ್ರವ್ಯರಾಶಿ × ಸಮೃದ್ಧಿ) ÷ 100 = {avg} u, ಅತಿ ಸಾಮಾನ್ಯ ಸಮಸ್ಥಾನಿ {top} ಗೆ ಹತ್ತಿರ.",
  "ms3":"ಕೇಳಿ: ಆವರ್ತಕೋಷ್ಟಕದಲ್ಲಿ {el} ನ ದ್ರವ್ಯರಾಶಿ ಪೂರ್ಣಾಂಕ ಏಕೆ ಅಲ್ಲ? (ಅದು ಅದರ ಸಮಸ್ಥಾನಿಗಳ ತೂಕಿತ ಸರಾಸರಿ.)",
  "ms4":"ದ್ರವ್ಯರಾಶಿ ರೋಹಿತಮಾಪಕವು ಪರಮಾಣುಗಳನ್ನು ಅಯಾನುಗಳಾಗಿಸಿ ವೇಗಗೊಳಿಸುತ್ತದೆ; ಕಾಂತಕ್ಷೇತ್ರವು ಹಗುರ ಅಯಾನುಗಳನ್ನು ಭಾರದವುಗಳಿಗಿಂತ ಹೆಚ್ಚು ಬಾಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ದ್ರವ್ಯರಾಶಿ ಸಂವೇದಕವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತಲುಪುತ್ತದೆ.",
  "bl1":"A = ε·b·c = {eps} × {b} × {c} µM (× 10⁻⁶ ಮೋಲ್/ಲೀಟರ್) = {A}.",
  "bl2":"ಬೆಳಕಿನ {T} % ಮಾತ್ರ ಹಾದುಹೋಗುತ್ತದೆ (T = 10⁻ᴬ). ಹೀರುವಿಕೆ ಸಾಂದ್ರತೆಗೆ ನೇರ ಅನುಪಾತ: c ದ್ವಿಗುಣವಾದರೆ A ದ್ವಿಗುಣ.",
  "bl3":"ಕೇಳಿ: ಮೊದಲು ತಿಳಿದ ಸಾಂದ್ರತೆಯ ಮಾನಕ ದ್ರಾವಣಗಳನ್ನು ಅಳೆದು ಮಾಪನಾಂಕ ರೇಖೆಯನ್ನು ಏಕೆ ಎಳೆಯುತ್ತೇವೆ?",
  "bl4":"ವರ್ಣಮಾಪಕವು ಮಾದರಿ ಅತಿ ಹೆಚ್ಚು ಹೀರುವ ಬಣ್ಣದ ಬೆಳಕನ್ನು (ಪೂರಕ ಬಣ್ಣ) ಬಳಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಳತೆ ಅತ್ಯಂತ ಸೂಕ್ಷ್ಮ.",
  "bl4hi":"A ಸುಮಾರು 1.5 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಸಂವೇದಕಕ್ಕೆ ತುಂಬಾ ಕಡಿಮೆ ಬೆಳಕು ತಲುಪುತ್ತದೆ, ಅಳತೆ ನಂಬಲರ್ಹವಲ್ಲ. ಮಾದರಿಯನ್ನು ದುರ್ಬಲಗೊಳಿಸಿ ಮತ್ತೆ ಅಳೆಯಿರಿ.",
  "em1":"{rad}: λ = {lam}, ಆದ್ದರಿಂದ ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ E = hc ÷ λ = {E} J, ಅಂದರೆ ಒಂದು ಮೋಲ್ ಫೋಟಾನ್‌ಗಳಿಗೆ {kj} kJ.",
  "em2.mw":"ಸೂಕ್ಷ್ಮತರಂಗ ಫೋಟಾನ್‌ಗಳಿಗೆ ನೀರಿನಂತಹ ಧ್ರುವೀಯ ಅಣುಗಳನ್ನು ವೇಗವಾಗಿ ತಿರುಗಿಸುವಷ್ಟು ಶಕ್ತಿ ಮಾತ್ರ ಇದೆ: ಆಹಾರ ಬಿಸಿಯಾಗುತ್ತದೆ.",
  "em2.ir":"ಅವಗೆಂಪು ಫೋಟಾನ್‌ಗಳು ಬಂಧಗಳನ್ನು ಕಂಪಿಸುತ್ತವೆ (ಹಿಗ್ಗುವುದು, ಬಾಗುವುದು). ಅವಗೆಂಪು ರೋಹಿತವು ಅಣುವಿನಲ್ಲಿ ಯಾವ ಬಂಧಗಳಿವೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.",
  "em2.vis":"ಗೋಚರ ಫೋಟಾನ್‌ಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಮೇಲಿನ ಶಕ್ತಿಮಟ್ಟಕ್ಕೆ ಎತ್ತುತ್ತವೆ. ಹೀರಿದ ಬಣ್ಣ ಕಾಣೆಯಾಗುವುದರಿಂದ ಪೂರಕ ಬಣ್ಣ ಕಾಣುತ್ತದೆ.",
  "em2.uv":"ಅತಿನೇರಳೆ ಫೋಟಾನ್‌ಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎತ್ತುವುದಲ್ಲದೆ ಬಂಧಗಳನ್ನೂ ಮುರಿಯಬಹುದು: ಆದ್ದರಿಂದಲೇ ಅವು ಚರ್ಮಕ್ಕೆ ಹಾನಿ ಮಾಡಿ ಬಣ್ಣಗಳನ್ನು ಮಸುಕಾಗಿಸುತ್ತವೆ.",
  "em3":"ಕೇಳಿ: ಅತಿನೇರಳೆ ಬೆಳಕು ಬಂಧಗಳನ್ನು ಮುರಿಯಬಲ್ಲದು, ಆದರೆ ಶಕ್ತಿಶಾಲಿ ಒಲೆಯ ಸೂಕ್ಷ್ಮತರಂಗಗಳು ಏಕೆ ಮುರಿಯಲಾರವು? (ಪ್ರತಿ ಫೋಟಾನ್‌ನ ಶಕ್ತಿ ನಿರ್ಧರಿಸುತ್ತದೆ, ಒಟ್ಟು ಸಾಮರ್ಥ್ಯವಲ್ಲ.)",
  "em4":"ಕಡಿಮೆ ತರಂಗಾಂತರ → ಹೆಚ್ಚು ಆವೃತ್ತಿ → ಪ್ರತಿ ಫೋಟಾನ್‌ಗೆ ಹೆಚ್ಚು ಶಕ್ತಿ: ಸೂಕ್ಷ್ಮತರಂಗ < ಅವಗೆಂಪು < ಗೋಚರ < ಅತಿನೇರಳೆ.",
  "c.bind":"ಬಂಧನ ಶಕ್ತಿ (MJ/ಮೋಲ್, ಲಘುಗಣಕ) ← ಹೆಚ್ಚು","c.count":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು (ಶಿಖರದ ಎತ್ತರ)","c.pes":"ಫೋಟಾನ್ ಒಳಗೆ, ಇಲೆಕ್ಟ್ರಾನ್ ಹೊರಗೆ","c.abund":"ಸಮೃದ್ಧಿ (%)","c.ion":"ಅಯಾನುಗಳು","c.det":"ಸಂವೇದಕ",
  "c.long":"ಉದ್ದ ತರಂಗಗಳು, ಕಡಿಮೆ ಶಕ್ತಿ","c.high":"ಚಿಕ್ಕ ತರಂಗಗಳು, ಹೆಚ್ಚು ಶಕ್ತಿ","c.Elog":"ಮೋಲ್ ಫೋಟಾನ್ ಶಕ್ತಿ (ಲಘುಗಣಕ)",
  "c.pesx":"ಸಂಶೋಧನಾಲಯ","c.massx":"ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ","c.dyex":"ವರ್ಣಮಾಪಕ","c.sunx":"ಕಡಲತೀರ: ಸನ್‌ಸ್ಕ್ರೀನ್",
  "q1pes":"ಫಲಕದಲ್ಲಿ: {el} ನ ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತದಲ್ಲಿ {list} {u} ನಲ್ಲಿ ಶಿಖರಗಳಿವೆ. ಇವು ಯಾವ ಉಪಕವಚಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ವೇಲೆನ್ಸಿ ಶಿಖರ ಯಾವುದು?",
  "s1pa":"ಎಡದಿಂದ (ಹೆಚ್ಚು ಶಕ್ತಿ) ಬಲಕ್ಕೆ ಶಿಖರಗಳು: {list}",
  "s1pb":"ಒಟ್ಟು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು = {n} = ಪರಮಾಣು ಸಂಖ್ಯೆ",
  "s1pc":"ವೇಲೆನ್ಸಿ ಶಿಖರ = ಅತಿ ಕಡಿಮೆ ಶಕ್ತಿ: {s}, {e} ನಲ್ಲಿ",
  "q1ms":"ಫಲಕದಲ್ಲಿ: {el} ನ ಸಮಸ್ಥಾನಿಗಳು {list}. ಅದರ ಸರಾಸರಿ ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1bl":"ಫಲಕದಲ್ಲಿ: ε = {eps} M⁻¹ cm⁻¹, b = {b} cm, c = {c} µM. ಹೀರುವಿಕೆ A ಮತ್ತು ಹಾದುಹೋದ ಬೆಳಕಿನ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1em":"ಫಲಕದಲ್ಲಿ: {rad} ವಿಕಿರಣ, λ = {lam}. ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ ಮತ್ತು ಒಂದು ಮೋಲ್ ಫೋಟಾನ್‌ಗಳ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1em":"ಪ್ರತಿ ಫೋಟಾನ್‌ಗೆ {E} J; {kj}",
  "q2":"ಒಂದು ದ್ರವ್ಯರಾಶಿ ರೋಹಿತದಲ್ಲಿ ಎರಡು ಶಿಖರಗಳು: m/z = {m1} ({f1} %), m/z = {m2} ({f2} %). ಸರಾಸರಿ ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಬಣ್ಣಕಾರಕದ ε = {e} M⁻¹ cm⁻¹. {b} cm ಕ್ಯುವೆಟ್‌ನಲ್ಲಿ ಮಾದರಿ A = {A} ತೋರಿಸುತ್ತದೆ. ಅದರ ಸಾಂದ್ರತೆ µM ನಲ್ಲಿ ಎಷ್ಟು?",
  "q4":"ಒಂದು ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್ ರೋಹಿತದಲ್ಲಿ ಮೂರು ಶಿಖರಗಳು, ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು 2 : 2 : {n}. ಇದು ಯಾವ ಧಾತು?",
  "s4a":"ಮೂರು ಶಿಖರಗಳು → 1s, 2s, 2p",
  "s4b":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು = 2 + 2 + {n} = {z} = ಪರಮಾಣು ಸಂಖ್ಯೆ",
  "q5":"{l} nm ತರಂಗಾಂತರದ ಬೆಳಕು ಒಂದು ಅಣುವಿನ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ ಮತ್ತು ಮೋಲ್‌ಗೆ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5b":"ಮೋಲ್‌ಗೆ: × 6.022 × 10²³ = {kj} kJ"
 }
},
kw:{
  en:{law:["spectroscopy","spectrum","spectra","photoelectron","mass spectrum","mass spectrometer","beer-lambert","beer lambert","absorbance","colorimeter","spectrophotometer","molar absorptivity","transmittance"],
    ex:{pes:["photoelectron"," pes ","subshell peak","research lab"],mass:["mass spectrum","mass spectrometer","average atomic mass","space probe","rover"],dye:["colorimeter","absorbance","beer","dye","sports drink","calibration"],sun:["sunscreen","ultraviolet","infrared","molecular transition","which light","beach"]},
    spx:["photoelectron spectr","mass spectr","absorbance","colorimeter","beer-lambert","beer lambert","molecular transition","sunscreen"],
    mpes:["photoelectron"," pes "],mms:["mass spectr"],mbl:["absorbance","beer","colorimet","spectrophotomet"],mem:["microwave","infrared","ultraviolet","transition"],
    rmw:["microwave"],rir:["infrared"," ir "],rvis:["visible"],ruv:["ultraviolet"," uv "],
    eH:["hydrogen"],eHe:["helium"],eLi:["lithium"],eB:["boron"],eC:["carbon"],eN:["nitrogen"],eO:["oxygen"],eNe:["neon"],eNa:["sodium"],eMg:["magnesium"],eCl:["chlorine"],eAr:["argon"],eK:["potassium"],eCa:["calcium"]},
  es:{law:["espectroscop","espectro","fotoelectr","espectro de masas","espectrómetro","beer","absorbancia","colorímetro","espectrofotómetro","absortividad"],
    ex:{pes:["fotoelectr","laboratorio de investigación"],mass:["espectro de masas","espectrómetro de masas","masa atómica promedio","sonda espacial"],dye:["colorímetro","absorbancia","colorante","bebida deportiva","calibración"],sun:["protector solar","ultraviolet","infrarroj","transición molecular","qué luz","playa"]},
    spx:["espectro fotoelectr","espectro de masas","absorbancia","colorímetro","transición molecular","protector solar"],
    mpes:["fotoelectr"],mms:["espectro de masas"],mbl:["absorbancia","colorímetro","beer"],mem:["microondas","infrarroj","ultraviolet"],
    rmw:["microondas"],rir:["infrarroj"],rvis:["luz visible"],ruv:["ultraviolet"],
    eH:["hidrógeno"],eHe:["helio"],eLi:["litio"],eB:["boro"],eC:["carbono"],eN:["nitrógeno"],eO:["oxígeno"],eNe:["neón"],eNa:["sodio"],eMg:["magnesio"],eCl:["cloro"],eAr:["argón"],eK:["potasio"],eCa:["calcio"]},
  hi:{law:["स्पेक्ट्रमिकी","स्पेक्ट्रम","प्रकाशइलेक्ट्रॉन","द्रव्यमान स्पेक्ट्रम","अवशोषणांक","वर्णमापी","बियर"],
    ex:{pes:["प्रकाशइलेक्ट्रॉन"],mass:["द्रव्यमान स्पेक्ट्रम","औसत परमाणु द्रव्यमान"],dye:["वर्णमापी","अवशोषणांक","रंजक","खेल पेय"],sun:["सनस्क्रीन","पराबैंगनी","अवरक्त"]},
    spx:["प्रकाशइलेक्ट्रॉन","द्रव्यमान स्पेक्ट्रम","अवशोषणांक","वर्णमापी","सनस्क्रीन"],
    mpes:["प्रकाशइलेक्ट्रॉन"],mms:["द्रव्यमान स्पेक्ट्रम"],mbl:["अवशोषणांक","वर्णमापी"],mem:["माइक्रोवेव","सूक्ष्मतरंग","अवरक्त","पराबैंगनी"],
    rmw:["माइक्रोवेव","सूक्ष्मतरंग"],rir:["अवरक्त"],rvis:["दृश्य प्रकाश"],ruv:["पराबैंगनी"],
    eH:["हाइड्रोजन"],eHe:["हीलियम"],eLi:["लीथियम"],eB:["बोरॉन"],eC:["कार्बन"],eN:["नाइट्रोजन"],eO:["ऑक्सीजन"],eNe:["नियॉन"],eNa:["सोडियम"],eMg:["मैग्नीशियम"],eCl:["क्लोरीन"],eAr:["आर्गन"],eK:["पोटैशियम"],eCa:["कैल्शियम"]},
  te:{law:["వర్ణపటమితి","వర్ణపటం","ఫోటోఎలక్ట్రాన్","ద్రవ్యరాశి వర్ణపట","శోషణ","వర్ణమాపక","బీర్"],
    ex:{pes:["ఫోటోఎలక్ట్రాన్"],mass:["ద్రవ్యరాశి వర్ణపట","సగటు పరమాణు ద్రవ్యరాశి"],dye:["వర్ణమాపక","శోషణ","క్రీడా పానీయ"],sun:["సన్‌స్క్రీన్","అతినీలలోహిత","పరారుణ"]},
    spx:["ఫోటోఎలక్ట్రాన్","ద్రవ్యరాశి వర్ణపట","వర్ణమాపక","సన్‌స్క్రీన్"],
    mpes:["ఫోటోఎలక్ట్రాన్"],mms:["ద్రవ్యరాశి వర్ణపట"],mbl:["శోషణ","వర్ణమాపక"],mem:["మైక్రోవేవ్","సూక్ష్మ తరంగ","పరారుణ","అతినీలలోహిత"],
    rmw:["మైక్రోవేవ్","సూక్ష్మ తరంగ"],rir:["పరారుణ"],rvis:["దృగ్గోచర"],ruv:["అతినీలలోహిత"],
    eH:["హైడ్రోజన్"],eHe:["హీలియం"],eLi:["లిథియం"],eB:["బోరాన్"],eC:["కార్బన్"],eN:["నైట్రోజన్"],eO:["ఆక్సిజన్"],eNe:["నియాన్"],eNa:["సోడియం"],eMg:["మెగ్నీషియం"],eCl:["క్లోరిన్"],eAr:["ఆర్గాన్"],eK:["పొటాషియం"],eCa:["కాల్షియం"]},
  ta:{law:["நிறமாலையியல்","நிறமாலை","ஒளிமின்னணு","நிறை நிறமாலை","உறிஞ்சுகை","நிறமானி","பியர்"],
    ex:{pes:["ஒளிமின்னணு"],mass:["நிறை நிறமாலை","சராசரி அணு நிறை"],dye:["நிறமானி","உறிஞ்சுகை","சாய","விளையாட்டு பான"],sun:["சன்ஸ்கிரீன்","புற ஊதா","அகச்சிவப்பு"]},
    spx:["ஒளிமின்னணு நிறமாலை","நிறை நிறமாலை","உறிஞ்சுகை","நிறமானி","சன்ஸ்கிரீன்"],
    mpes:["ஒளிமின்னணு"],mms:["நிறை நிறமாலை"],mbl:["உறிஞ்சுகை","நிறமானி"],mem:["நுண்ணலை","அகச்சிவப்பு","புற ஊதா"],
    rmw:["நுண்ணலை"],rir:["அகச்சிவப்பு"],rvis:["கண்ணுறு"],ruv:["புற ஊதா"],
    eH:["ஹைட்ரஜன்"],eHe:["ஹீலியம்"],eLi:["லித்தியம்"],eB:["போரான்"],eC:["கார்பன்"],eN:["நைட்ரஜன்"],eO:["ஆக்சிஜன்"],eNe:["நியான்"],eNa:["சோடிய"],eMg:["மெக்னீசிய"],eCl:["குளோரின்"],eAr:["ஆர்கான்"],eK:["பொட்டாசிய"],eCa:["கால்சிய"]},
  kn:{law:["ರೋಹಿತಶಾಸ್ತ್ರ","ರೋಹಿತ","ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್","ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ಹೀರುವಿಕೆ","ವರ್ಣಮಾಪಕ","ಬಿಯರ್"],
    ex:{pes:["ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್"],mass:["ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ಸರಾಸರಿ ಪರಮಾಣು ದ್ರವ್ಯರಾಶಿ"],dye:["ವರ್ಣಮಾಪಕ","ಹೀರುವಿಕೆ","ಕ್ರೀಡಾ ಪಾನೀಯ"],sun:["ಸನ್‌ಸ್ಕ್ರೀನ್","ಅತಿನೇರಳೆ","ಅವಗೆಂಪು"]},
    spx:["ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್","ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ","ವರ್ಣಮಾಪಕ","ಸನ್‌ಸ್ಕ್ರೀನ್"],
    mpes:["ದ್ಯುತಿ ಇಲೆಕ್ಟ್ರಾನ್"],mms:["ದ್ರವ್ಯರಾಶಿ ರೋಹಿತ"],mbl:["ಹೀರುವಿಕೆ","ವರ್ಣಮಾಪಕ"],mem:["ಮೈಕ್ರೋವೇವ್","ಸೂಕ್ಷ್ಮತರಂಗ","ಅವಗೆಂಪು","ಅತಿನೇರಳೆ"],
    rmw:["ಮೈಕ್ರೋವೇವ್","ಸೂಕ್ಷ್ಮತರಂಗ"],rir:["ಅವಗೆಂಪು"],rvis:["ಗೋಚರ ಬೆಳಕು"],ruv:["ಅತಿನೇರಳೆ"],
    eH:["ಹೈಡ್ರೋಜನ್"],eHe:["ಹೀಲಿಯಂ"],eLi:["ಲೀಥಿಯಂ"],eB:["ಬೋರಾನ್"],eC:["ಕಾರ್ಬನ್"],eN:["ನೈಟ್ರೋಜನ್"],eO:["ಆಕ್ಸಿಜನ್"],eNe:["ನಿಯಾನ್"],eNa:["ಸೋಡಿಯಂ"],eMg:["ಮೆಗ್ನೀಸಿಯಂ"],eCl:["ಕ್ಲೋರಿನ್"],eAr:["ಆರ್ಗಾನ್"],eK:["ಪೊಟ್ಯಾಸಿಯಂ"],eCa:["ಕ್ಯಾಲ್ಸಿಯಂ"]}
}
});
})(window.TB);
