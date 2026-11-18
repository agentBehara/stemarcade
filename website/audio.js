/* STEM Arcade — synthesized jazz-funk band (drums + electric piano + bass + saxophone) and game SFX.
   Everything is generated live with the Web Audio API — no audio files needed. */
window.Music = (() => {
  let ctx=null, master, musicBus, sfxBus, revSend, comp, timer=null, playing=false, nextT=0, step=0, bar=0, noiseBuf, phrase=[];
  const BPM=92, EIGHTH=60/BPM/2, SWING=0.62;
  const mtof = m => 440*Math.pow(2,(m-69)/12);
  // ii–V–I–vi turnaround in C (rich jazz voicings)
  const CHORDS=[
    {root:38, keys:[53,57,60,64], tones:[62,65,69,72,74,77]},   // Dm9
    {root:43, keys:[53,57,59,64], tones:[62,65,67,71,74,79]},   // G13
    {root:36, keys:[52,55,59,62], tones:[60,64,67,71,72,76]},   // Cmaj9
    {root:45, keys:[55,58,61,64], tones:[61,64,67,69,73,76]},   // A7(b9)
  ];
  const SCALE=[62,64,65,67,69,71,72,74,76,77,79];

  function init(){
    if(ctx) return true;
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return false;
    ctx=new AC();
    comp=ctx.createDynamicsCompressor(); comp.threshold.value=-16; comp.ratio.value=3; comp.attack.value=0.01; comp.release.value=0.2;
    master=ctx.createGain(); master.gain.value=0.75; master.connect(comp); comp.connect(ctx.destination);
    musicBus=ctx.createGain(); musicBus.gain.value=0.5; musicBus.connect(master);
    sfxBus=ctx.createGain(); sfxBus.gain.value=0.7; sfxBus.connect(master);
    // room reverb
    const len=ctx.sampleRate*2.2, ir=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3); }
    const conv=ctx.createConvolver(); conv.buffer=ir; revSend=ctx.createGain(); revSend.gain.value=0.22; revSend.connect(conv); conv.connect(master);
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate); const nd=noiseBuf.getChannelData(0); for(let i=0;i<nd.length;i++) nd[i]=Math.random()*2-1;
    return true;
  }
  const out=(node,dry,wet=0)=>{ node.connect(dry); if(wet){ const g=ctx.createGain(); g.gain.value=wet; node.connect(g); g.connect(revSend); } };
  function noise(t,dur){ const s=ctx.createBufferSource(); s.buffer=noiseBuf; s.start(t,Math.random()*0.5,dur+0.05); return s; }

  /* ---------- DRUMS ---------- */
  function kick(t,v=1){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(130,t); o.frequency.exponentialRampToValueAtTime(42,t+0.12);
    g.gain.setValueAtTime(0.9*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.35); o.connect(g); out(g,musicBus); o.start(t); o.stop(t+0.4);
    const c=noise(t,0.02), cg=ctx.createGain(), hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=1500; cg.gain.setValueAtTime(0.15*v,t); cg.gain.exponentialRampToValueAtTime(0.001,t+0.02); c.connect(hp); hp.connect(cg); out(cg,musicBus); }
  function snare(t,v=1){ const n=noise(t,0.2), bp=ctx.createBiquadFilter(), g=ctx.createGain(); bp.type='bandpass'; bp.frequency.value=2200; bp.Q.value=0.7;
    g.gain.setValueAtTime(0.42*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.18); n.connect(bp); bp.connect(g); out(g,musicBus,0.35);
    const o=ctx.createOscillator(), og=ctx.createGain(); o.type='triangle'; o.frequency.setValueAtTime(220,t); o.frequency.exponentialRampToValueAtTime(160,t+0.08);
    og.gain.setValueAtTime(0.28*v,t); og.gain.exponentialRampToValueAtTime(0.001,t+0.1); o.connect(og); out(og,musicBus); o.start(t); o.stop(t+0.12); }
  function ghost(t){ snare(t,0.22); }
  function hat(t,open=false,v=1){ const n=noise(t,open?0.35:0.06), hp=ctx.createBiquadFilter(), g=ctx.createGain(); hp.type='highpass'; hp.frequency.value=7500;
    g.gain.setValueAtTime((open?0.13:0.09)*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+(open?0.32:0.05)); n.connect(hp); hp.connect(g); out(g,musicBus,0.1); }
  function ride(t,v=1){ const n=noise(t,0.5), bp=ctx.createBiquadFilter(), g=ctx.createGain(); bp.type='bandpass'; bp.frequency.value=5200; bp.Q.value=2.5;
    g.gain.setValueAtTime(0.07*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.45); n.connect(bp); bp.connect(g); out(g,musicBus,0.2); }

  /* ---------- ELECTRIC PIANO (Rhodes-style keyboard) ---------- */
  function epiano(t,notes,dur,v=1){
    notes.forEach((m,i)=>{
      const f=mtof(m), g=ctx.createGain(), lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2600;
      const car=ctx.createOscillator(), mod=ctx.createOscillator(), mg=ctx.createGain();
      car.type='sine'; mod.type='sine'; car.frequency.value=f*(1+(i%2?0.0015:-0.0015)); mod.frequency.value=f*1;
      mg.gain.setValueAtTime(f*1.6,t); mg.gain.exponentialRampToValueAtTime(f*0.15,t+0.35); // bell "tine" that mellows
      mod.connect(mg); mg.connect(car.frequency);
      const tine=ctx.createOscillator(), tg=ctx.createGain(); tine.type='sine'; tine.frequency.value=f*4; tg.gain.setValueAtTime(0.025*v,t); tg.gain.exponentialRampToValueAtTime(0.0005,t+0.25);
      tine.connect(tg); tg.connect(lp);
      const st=t+i*0.012; // slight strum
      g.gain.setValueAtTime(0.0001,st); g.gain.linearRampToValueAtTime(0.085*v,st+0.008); g.gain.exponentialRampToValueAtTime(0.03*v,st+0.5); g.gain.exponentialRampToValueAtTime(0.0008,st+dur+0.25);
      car.connect(g); g.connect(lp); out(lp,musicBus,0.3);
      // gentle tremolo
      const trem=ctx.createOscillator(), tgn=ctx.createGain(); trem.frequency.value=4.5; tgn.gain.value=0.012*v; trem.connect(tgn); tgn.connect(g.gain);
      [car,mod,tine,trem].forEach(o=>{ o.start(st); o.stop(st+dur+0.35); });
    });
  }

  /* ---------- UPRIGHT-STYLE BASS ---------- */
  function bass(t,m,dur){ const o=ctx.createOscillator(), o2=ctx.createOscillator(), g=ctx.createGain(), lp=ctx.createBiquadFilter();
    o.type='triangle'; o2.type='sine'; o.frequency.value=mtof(m); o2.frequency.value=mtof(m)*2; lp.type='lowpass'; lp.frequency.setValueAtTime(900,t); lp.frequency.exponentialRampToValueAtTime(320,t+0.25);
    const g2=ctx.createGain(); g2.gain.value=0.25; o2.connect(g2); g2.connect(lp);
    g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.42,t+0.012); g.gain.exponentialRampToValueAtTime(0.12,t+0.18); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    o.connect(lp); lp.connect(g); out(g,musicBus); [o,o2].forEach(x=>{ x.start(t); x.stop(t+dur+0.05); }); }

  /* ---------- SAXOPHONE ---------- */
  function sax(t,m,dur,v=1,dest){
    const f=mtof(m), o1=ctx.createOscillator(), o2=ctx.createOscillator(), mix=ctx.createGain(), g=ctx.createGain();
    o1.type='sawtooth'; o2.type='square'; o1.frequency.setValueAtTime(f*0.94,t); o1.frequency.exponentialRampToValueAtTime(f,t+0.06); // little scoop up into the note
    o2.frequency.setValueAtTime(f*0.94,t); o2.frequency.exponentialRampToValueAtTime(f*1.003,t+0.06);
    const g2=ctx.createGain(); g2.gain.value=0.35; o2.connect(g2); g2.connect(mix); o1.connect(mix);
    // vibrato that blooms on longer notes
    const lfo=ctx.createOscillator(), lg=ctx.createGain(); lfo.frequency.value=5.2; lg.gain.setValueAtTime(0,t); lg.gain.linearRampToValueAtTime(dur>0.3?f*0.012:f*0.004,t+Math.min(0.35,dur));
    lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
    // body: formant filters give the reedy "honk"
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.setValueAtTime(1300,t); lp.frequency.linearRampToValueAtTime(2600*v,t+0.08); lp.Q.value=1.5;
    const f1=ctx.createBiquadFilter(); f1.type='peaking'; f1.frequency.value=650; f1.gain.value=7; f1.Q.value=1.2;
    const f2=ctx.createBiquadFilter(); f2.type='peaking'; f2.frequency.value=1600; f2.gain.value=5; f2.Q.value=2;
    mix.connect(lp); lp.connect(f1); f1.connect(f2); f2.connect(g);
    // breath noise
    const b=noise(t,dur), bp=ctx.createBiquadFilter(), bg=ctx.createGain(); bp.type='bandpass'; bp.frequency.value=2400; bp.Q.value=1; bg.gain.setValueAtTime(0.018*v,t); bg.gain.exponentialRampToValueAtTime(0.002,t+dur);
    b.connect(bp); bp.connect(bg); bg.connect(g);
    const pk=0.11*v; g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(pk,t+0.05); g.gain.linearRampToValueAtTime(pk*0.8,t+Math.max(0.06,dur*0.6)); g.gain.exponentialRampToValueAtTime(0.0005,t+dur+0.08);
    out(g,dest||musicBus,0.32); [o1,o2,lfo].forEach(x=>{ x.start(t); x.stop(t+dur+0.12); });
  }

  /* ---------- composition ---------- */
  function makePhrase(){ // 4 bars × 8 eighths of sax line; musical rests so it breathes
    const p=[]; let cur=SCALE[3+Math.floor(Math.random()*4)];
    for(let b=0;b<4;b++){
      const ch=CHORDS[b]; let i=0;
      const rest = b===1||b===3 ? 3+Math.floor(Math.random()*3) : 0;
      while(i<8){
        if(i>=8-rest){ i++; continue; }
        if(Math.random()<0.22 && i>0){ i++; continue; }
        const len=Math.random()<0.55?1:(Math.random()<0.6?2:3);
        if(i%2===0 && Math.random()<0.7){ cur=ch.tones.reduce((a,c)=>Math.abs(c-cur)<Math.abs(a-cur)?c:a); }
        else { const idx=SCALE.indexOf(SCALE.reduce((a,c)=>Math.abs(c-cur)<Math.abs(a-cur)?c:a)); cur=SCALE[Math.max(0,Math.min(SCALE.length-1,idx+(Math.random()<0.5?-1:1)*(Math.random()<0.8?1:2)))]; }
        p.push({bar:b,e:i,m:cur,len:Math.min(len,8-i)}); i+=len;
      }
    }
    return p;
  }
  const eighthTime=(barStart,e)=>barStart+Math.floor(e/2)*2*EIGHTH+(e%2?2*EIGHTH*SWING:0);

  function scheduleBar(t0,b){
    const ch=CHORDS[b%4], cyc=Math.floor(b/4);
    // drums — swung pocket with ghost notes
    for(let e=0;e<8;e++){ const t=eighthTime(t0,e);
      if(e===0||(e===5&&b%2===1)||(e===3&&b%4===3)) kick(t,e===0?1:0.7);
      if(e===2||e===6) snare(t);
      if((e===3||e===7) && Math.random()<0.45) ghost(t);
      if(cyc%2===0) hat(t,e===7&&b%4===3,e%2?0.7:1); else ride(t,e%2?0.6:1);
    }
    // keys — comping
    epiano(t0,ch.keys,EIGHTH*2.6,0.9);
    epiano(eighthTime(t0,3),ch.keys,EIGHTH*0.9,0.6);
    if(b%2) epiano(eighthTime(t0,6),ch.keys.map(n=>n+(n===ch.keys[3]?2:0)),EIGHTH*1.4,0.55);
    // bass — walking quarters
    const r=ch.root, nextR=CHORDS[(b+1)%4].root, walk=[r, r+7, r+12, nextR+(nextR>r?-1:1)];
    walk.forEach((m,q)=>bass(t0+q*2*EIGHTH,m,2*EIGHTH*0.95));
    // sax — plays a new improvised phrase every other 4-bar cycle
    if(b%4===0 && cyc%2===1) phrase=makePhrase();
    if(cyc%2===1) phrase.filter(n=>n.bar===b%4).forEach(n=>{ const st=eighthTime(t0,n.e), en=eighthTime(t0,n.e+n.len)||t0+8*EIGHTH; sax(st,n.m,Math.max(0.12,(en-st)*0.92)); });
  }
  function tick(){ while(nextT<ctx.currentTime+0.25){ scheduleBar(nextT,bar); bar++; nextT+=8*EIGHTH; } }

  /* ---------- song tracks (Suno) + built-in synth jazz ---------- */
  const TRACKS={ groove:['music/buant-groove.mp3'], focus:['music/focus-flow.mp3'], best:['music/you-the-best.mp3'], genius:['music/youre-genius.mp3'], solve:['music/you-can-solve-it.mp3'], mix:['music/buant-groove.mp3','music/focus-flow.mp3','music/you-the-best.mp3','music/youre-genius.mp3','music/you-can-solve-it.mp3'] };
  let track='groove', el=null, idx=0; try{ track=localStorage.getItem('pa_track')||'groove'; }catch(e){} if(!(track in TRACKS)) track='groove';
  function playFile(){ const list=TRACKS[track]; if(!el){ el=new Audio(); el.preload='none'; el.volume=0.42; el.addEventListener('ended',()=>{ const l=TRACKS[track]; if(!l||!playing) return; idx=(idx+1)%l.length; el.src=l[idx]; el.play().catch(()=>{}); }); }
    el.loop=list.length===1; idx=idx%list.length; if(!el.src.endsWith(list[idx])) el.src=list[idx]; el.play().catch(()=>{}); }
  function start(){ if(!init()) return; if(ctx.state==='suspended') ctx.resume(); if(playing) return; playing=true;
    if(TRACKS[track]){ playFile(); return; }
    bar=0; nextT=ctx.currentTime+0.1; tick(); timer=setInterval(tick,60); }
  function stop(){ playing=false; clearInterval(timer); timer=null; if(el) el.pause(); }
  function setTrack(t){ if(!(t in TRACKS)) return; const was=playing; stop(); track=t; idx=0; try{ localStorage.setItem('pa_track',t); }catch(e){} if(el){ el.removeAttribute('src'); el.load(); } if(was) start(); }

  /* ---------- SFX ---------- */
  function sfx(type){
    if(!ctx || ctx.state!=='running') return; const t=ctx.currentTime+0.01;
    if(type==='win'){ [60,64,67,72,76].forEach((m,i)=>epianoTo(t+i*0.09,[m],0.6,1.2)); sax(t+0.45,79,0.7,1.1,sfxBus); sax(t+0.45,72,0.7,0.7,sfxBus); kickTo(t+0.45); }
    else if(type==='good'){ [67,72].forEach((m,i)=>epianoTo(t+i*0.08,[m],0.35,1)); }
    else if(type==='fail'){ sax(t,62,0.18,0.9,sfxBus); sax(t+0.2,61,0.18,0.9,sfxBus); sax(t+0.4,60,0.45,0.9,sfxBus); }
    else if(type==='click'){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=900; g.gain.setValueAtTime(0.06,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.05); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t+0.06); }
  }
  function epianoTo(t,n,d,v){ const keep=musicBus; musicBus=sfxBus; epiano(t,n,d,v); musicBus=keep; }
  function kickTo(t){ const keep=musicBus; musicBus=sfxBus; kick(t,0.8); musicBus=keep; }

  return { start, stop, sfx, setTrack, get track(){ return track; }, unlock(){ if(init() && ctx.state==='suspended') ctx.resume(); }, get playing(){ return playing; } };
})();
