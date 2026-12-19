// Video tutorials: one hand-picked YouTube lesson per law (+ an alternate),
// Only these approved videos (and the owner's own lessons in my-videos.js) can ever play — no open YouTube search.
(function(){
  const Y='https://www.youtube.com/';
  const V={
    newton:       ['watch?v=kWMd_OIu7H4','watch?v=kKKM8Y-u7ds',"Newton's laws of motion"],
    fma:          ['watch?v=6r1JT6ZVSdA','watch?v=U5azbhjHEDs',"Newton's second law F=ma"],
    momentum:     ['watch?v=Fp7D5D8Bqjc','watch?v=8HXISImmGuQ','conservation of momentum'],
    gravity:      ['watch?v=IeOC5jMC6zc','watch?v=Bnfcbak_qaQ',"Newton's law of universal gravitation"],
    kepler:       ['watch?v=MZKs-x0RpHE','watch?v=CCsbSq9wlyI',"Kepler's laws of planetary motion"],
    hooke:        ['watch?v=da3HAPOcIlQ','watch?v=gj5I2hRPEKk',"Hooke's law"],
    archimedes:   ['watch?v=vzID7ds600c','watch?v=Qgl_l0H7Qgc',"Archimedes' principle buoyancy"],
    pascal:       ['watch?v=b5SqYuWT4-4','watch?v=nUKUzpRgdbY',"Pascal's principle hydraulic"],
    bernoulli:    ['watch?v=xTAfyc06ZxQ','watch?v=h_3QMtO1wrA',"Bernoulli's principle"],
    gaslaw:       ['watch?v=iaZ96KaQ44c','watch?v=qri9m4YMet8','ideal gas law PV=nRT'],
    thermo:       ['watch?v=X3cuxQEc2gs','watch?v=BF7PnhZvGHM','laws of thermodynamics'],
    coulomb:      ['watch?v=kCp5yYjo9zE',null,"Coulomb's law"],
    charge:       ['watch?v=OSUvXC1pACA','watch?v=-k7YY0d3NtA','conservation of electric charge'],
    ohm:          ['watch?v=_rSHqvjDksg','watch?v=wvHcm84RsFw',"Ohm's law"],
    kirchhoff:    ['watch?v=Q39xQUlTGew','watch?v=GYvDXZvj3Dk',"Kirchhoff's laws"],
    faraday:      ['watch?v=LDOa7UdfcMQ',null,"Faraday's law of induction"],
    lenz:         ['watch?v=jz92oOkJFNA',null,"Lenz's law"],
    reflection:   ['watch?v=iAnCwWKVNA8','watch?v=90KAjp7GRuo','law of reflection'],
    snell:        ['watch?v=KiJi8yqB_Rg',null,"Snell's law refraction"],
    superposition:['watch?v=P3bUFe7fpow','watch?v=5raMmc7BeEY','superposition of waves interference'],
    decay:        ['watch?v=HRwey6cwGHo','watch?v=zXw2cOSBB8E','radioactive decay half-life'],
    eqmotion:     ['watch?v=viicuX8bZDA','watch?v=n4x-3-Dv26Y','equations of motion v=u+at'],
    flotation:    ['watch?v=izkdjtQOBSc','watch?v=sloukL31NM4','law of flotation'],
    energy:       ['watch?v=j70bKaBRPdY','watch?v=eMz6_lY64VM','conservation of energy roller coaster'],
    workenergy:   ['watch?v=K-RtNL8abKk','watch?v=_MR1Dp8-F8w','work energy theorem'],
    vectors:      ['watch?v=2oWwOLPX2MQ','watch?v=J8PXtewpk_A','vector addition river crossing'],
    projectile:   ['watch?v=8NLzuURxFwY','watch?v=tfItlGfPHyo','projectile motion'],
    friction:     ['watch?v=RIBeeW1DSZg','watch?v=-gJKV6K2TC0','laws of friction static kinetic'],
    angmom:       ['watch?v=c6Fhw7OSqIo','watch?v=VmeM0BNnGR0','conservation of angular momentum'],
    stokes:       ['watch?v=gChY7EmYdxk','watch?v=RDf_ULV42YQ',"Stokes' law terminal velocity"],
    zeroth:       ['watch?v=WCkufeNv9ug','watch?v=ihOLT_dJ0ac','zeroth law of thermodynamics'],
    stefan:       ['watch?v=AMwzCDTW82M','watch?v=8Z5Vcppax9k','Stefan Boltzmann law'],
    cooling:      ['watch?v=kVQenk9AH8Q','watch?v=ejEXSjdMpck',"Newton's law of cooling"],
    equipartition:['watch?v=CoijsTFZUOc','watch?v=BEpHkrN86q4','law of equipartition of energy'],
    echo:         ['watch?v=_H1abPcHFwk','watch?v=MixzvrMsCeA','reflection of sound echo'],
    shm:          ['watch?v=1Q15fgz-lUk','watch?v=tudxily5Qu0','simple harmonic motion pendulum'],
    doppler:      ['watch?v=WiTQxNaKAYA','watch?v=XoOjOQRPDJM','Doppler effect sound'],
    tir:          ['watch?v=a20C08qmC_o','watch?v=WGWb2IQdnpo','total internal reflection critical angle'],
    prism:        ['watch?v=0j76CwobZT4','watch?v=X7vPjQC3Dr4','dispersion of light prism'],
    interference: ['watch?v=HngUjqjsFAg',null,"Young's double slit experiment"],
    diffraction:  ['watch?v=eHluEQf7vLY','watch?v=N-R9ffkBCN8',"Huygens principle diffraction"],
    brewster:     ['watch?v=13_T9UZRjvA','watch?v=ZnH2iOURsLM',"Brewster's law polarization"],
    joule:        ['watch?v=T1qfZ2DQZIU','watch?v=YEzuvPcf95c',"Joule's law of heating"],
    fleming:      ['watch?v=6NRMxW_aHPE','watch?v=i8q4DOXK-Qw',"Fleming's left hand right hand rule"],
    gauss:        ['watch?v=owMznEZPNt4','watch?v=iAUarSedP70',"Gauss's law electric flux"],
    wheatstone:   ['watch?v=c-KtekdJJ40','watch?v=jq1elJGLBmo','Wheatstone bridge'],
    potentiometer:['watch?v=V4slQpq0GQ4','watch?v=1JzOl5Mb_nM','potentiometer compare emf'],
    biot:         ['watch?v=zwmUz4lHvZg','watch?v=ozu2IPwWAIk','Biot Savart law circular loop'],
    ampere:       ['watch?v=lLQQjwuqdeg','watch?v=yr0RkoUHgf0',"Ampere's circuital law solenoid"],
    photoelectric:['watch?v=7FETEZdSDQM','watch?v=Z7eGMCXVi9I','photoelectric effect Einstein equation'],
    debroglie:    ['watch?v=caVIh3RZOA4','watch?v=yUUFn5ZRcD0','de Broglie wavelength'],
    bohr:         ['watch?v=sAPEAXQT9_Q','watch?v=PnBmX5eos-o','Bohr model hydrogen spectrum']
  };
  const L={
    en:{safeT:'🎬 Video lessons play inside the app',safeB:'On your school\'s STEM Arcade website the lesson plays right here. In this preview your browser doesn\'t allow it, and we don\'t send students out to YouTube.',pinA:'Parent or teacher: enter the PIN to open this lesson on YouTube',pinBtn:'Open on YouTube',pinBad:'Wrong PIN',safeNote:'Only approved lessons from education channels play here.',w:'Watch tutorial',a:'Another video',m:'More videos',h:'🎬 Learn it on video',n:'Opens YouTube in a new tab',np:'Plays here in the app',op:'Open on YouTube',cl:'Close'},
    es:{w:'Ver tutorial',a:'Otro video',m:'Más videos en español',h:'🎬 Apréndelo en video',n:'Abre YouTube en una pestaña nueva',np:'Se reproduce aquí en la app',op:'Abrir en YouTube',cl:'Cerrar'},
    hi:{w:'ट्यूटोरियल देखें',a:'दूसरा वीडियो',m:'हिन्दी में और वीडियो',h:'🎬 वीडियो से सीखें',n:'YouTube नए टैब में खुलेगा',np:'यहीं ऐप में चलेगा',op:'YouTube पर खोलें',cl:'बंद करें'},
    te:{w:'ట్యుటోరియల్ చూడండి',a:'మరో వీడియో',m:'తెలుగులో మరిన్ని వీడియోలు',h:'🎬 వీడియోలో నేర్చుకోండి',n:'YouTube కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది',np:'ఇక్కడే యాప్‌లో ప్లే అవుతుంది',op:'YouTubeలో తెరవండి',cl:'మూసివేయి'},
    ta:{w:'பயிற்சி வீடியோ',a:'மற்றொரு வீடியோ',m:'தமிழில் மேலும் வீடியோக்கள்',h:'🎬 வீடியோவில் கற்றுக்கொள்',n:'YouTube புதிய தாவலில் திறக்கும்',np:'இங்கேயே ஆப்பில் இயங்கும்',op:'YouTube-இல் திற',cl:'மூடு'},
    gu:{w:'ટ્યુટોરિયલ જુઓ',a:'બીજો વીડિયો',m:'ગુજરાતીમાં વધુ વીડિયો',h:'🎬 વીડિયોથી શીખો',n:'YouTube નવા ટેબમાં ખુલશે',np:'અહીં જ એપમાં ચાલશે',op:'YouTube પર ખોલો',cl:'બંધ કરો'},
    kn:{w:'ಟ್ಯುಟೋರಿಯಲ್ ನೋಡಿ',a:'ಇನ್ನೊಂದು ವೀಡಿಯೊ',m:'ಕನ್ನಡದಲ್ಲಿ ಇನ್ನಷ್ಟು ವೀಡಿಯೊಗಳು',h:'🎬 ವೀಡಿಯೊದಲ್ಲಿ ಕಲಿಯಿರಿ',n:'YouTube ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ',np:'ಇಲ್ಲೇ ಆಪ್‌ನಲ್ಲಿ ಪ್ಲೇ ಆಗುತ್ತದೆ',op:'YouTube ನಲ್ಲಿ ತೆರೆಯಿರಿ',cl:'ಮುಚ್ಚು'},
    ml:{w:'ട്യൂട്ടോറിയൽ കാണുക',a:'മറ്റൊരു വീഡിയോ',m:'മലയാളത്തിൽ കൂടുതൽ വീഡിയോകൾ',h:'🎬 വീഡിയോയിൽ പഠിക്കൂ',n:'YouTube പുതിയ ടാബിൽ തുറക്കും',np:'ഇവിടെ ആപ്പിൽ തന്നെ പ്ലേ ചെയ്യും',op:'YouTube-ൽ തുറക്കുക',cl:'അടയ്ക്കുക'}
  };
  const LNAME={es:'en español',hi:'in Hindi',te:'in Telugu',ta:'in Tamil',gu:'in Gujarati',kn:'in Kannada',ml:'in Malayalam'};
  const t=k=>(L[LANG]||L.en)[k]||L.en[k];
  const a=(href,cls,txt)=>{ const m=/watch\?v=([\w-]{11})/.exec(href); if(!m) return ''; return '<a class="tut-btn '+cls+'" href="#" role="button" data-yt="'+m[1]+'" title="'+t('np')+'">'+txt+'</a>'; };
  const ytId=u=>{ const m=/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/.exec(u||''); return m?m[1]:null; };
  function html(id,compact){
    let v=V[id]; if(!v) return '';
    const mine=ytId((window.MY_VIDEOS||{})[id]); if(mine) v=['watch?v='+mine, v[0], v[2]];
    const q=encodeURIComponent(v[2]+(LNAME[LANG]?' '+LNAME[LANG]:'')+' physics');
    return '<div class="tut"><span class="tut-h">'+t('h')+'</span>'+
      a(Y+v[0],'main','▶ '+t('w'))+
      (compact?'':(v[1]?a(Y+v[1],'alt','▶ '+t('a')):''))+'<span class="tut-safe" title="'+t('safeNote')+'">🛡️</span></div>';
  }
  // the allow-list: curated lessons + the owner's own videos. Nothing else can play.
  const approved=()=>{ const ok=new Set(); Object.values(V).forEach(v=>[v[0],v[1]].forEach(u=>{ const m=u&&/watch\?v=([\w-]{11})/.exec(u); if(m) ok.add(m[1]); })); Object.values(window.MY_VIDEOS||{}).forEach(u=>{ const i=ytId(u); if(i) ok.add(i); }); return ok; };
  window.Tutorials={t,html,has:id=>!!V[id],url:id=>V[id]&&Y+V[id][0],list:V,isApproved:id=>approved().has(id),approvedCount:()=>approved().size};
})();

/* In-app YouTube player. Uses the standard click-to-play embed in privacy-enhanced mode
   (youtube-nocookie.com); the creator keeps all views and ad revenue. Falls back to a new tab
   where frames of other sites aren't allowed (inside Claude, or when opened as a local file). */
window.VideoPlayer=(()=>{
  let box=null, keep=null, wasMusic=false;
  const native=()=>!!(window.APP&&APP.native);
  const canEmbed=()=>window.__forceEmbed || native() || (/^https?:$/.test(location.protocol) && !/claude|anthropic|claudeusercontent/.test(location.hostname));
  // inside the apps YouTube needs a real web origin, so the video loads through player.html on your website
  const src=id=>native()&&APP.website?APP.website+'/player.html?v='+id:'https://www.youtube-nocookie.com/embed/'+id+'?rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&origin='+encodeURIComponent(location.origin);
  function open(id,href,title){
    if(!Tutorials.isApproved(id)) return;                      // only approved lessons can ever play
    close(); const T=Tutorials.t;
    box=document.createElement('div'); box.className='yt-modal'; box.setAttribute('role','dialog'); box.setAttribute('aria-label',title||'Video');
    box.innerHTML='<div class="yt-card"><div class="yt-bar"><b class="yt-title"></b><span class="yt-safe">🛡️ '+T('safeNote')+'</span><button class="yt-x" aria-label="'+T('cl')+'">✕</button></div>'+
      '<div class="yt-frame"><iframe src="'+src(id)+'" title="YouTube video player" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation" allowfullscreen></iframe></div></div>';
    box.querySelector('.yt-title').textContent=title||'';
    box.addEventListener('click',e=>{ if(e.target===box||e.target.closest('.yt-x')) close(); });
    document.body.appendChild(box);
    wasMusic=!!(window.Music&&Music.playing); if(wasMusic) Music.stop();          // don't play songs over the lesson
    keep=setInterval(()=>{ try{ Timer.keepAlive(); }catch(e){} },20000);          // watching still counts as play time
    box.querySelector('.yt-x').focus();
  }
  function close(){ if(!box) return; box.remove(); box=null; clearInterval(keep); keep=null; if(wasMusic){ wasMusic=false; try{ Music.start(); }catch(e){} } }
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
  // where the browser blocks embedded players (Claude preview, local file): a notice, never a YouTube link for students
  function notice(id,title){ close(); const T=Tutorials.t; if(!Tutorials.isApproved(id)) return;
    box=document.createElement('div'); box.className='yt-modal'; box.setAttribute('role','dialog');
    box.innerHTML='<div class="yt-card yt-note"><div class="yt-bar"><b class="yt-title"></b><button class="yt-x" aria-label="'+T('cl')+'">✕</button></div><div class="yt-nb"><h3>'+T('safeT')+'</h3><p>'+T('safeB')+'</p>'+
      '<details><summary>'+T('pinA')+'</summary><input class="nick-in yt-pin" inputmode="numeric" maxlength="4" placeholder="PIN"> <button class="cbtn p yt-go">'+T('pinBtn')+'</button> <span class="yt-err"></span></details></div></div>';
    box.querySelector('.yt-title').textContent=title||'';
    box.addEventListener('click',e=>{ if(e.target===box||e.target.closest('.yt-x')) close();
      if(e.target.closest('.yt-go')){ const pin=box.querySelector('.yt-pin').value; let ok=false; try{ ok=Timer.checkPin(pin); }catch(_){}
        if(!ok){ box.querySelector('.yt-err').textContent=T('pinBad'); return; } window.open('https://www.youtube.com/watch?v='+id,'_blank','noopener'); close(); } });
    document.body.appendChild(box); box.querySelector('.yt-x').focus(); }
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a[data-yt]'); if(!a) return; e.preventDefault();
    try{ if(Timer.isLocked()) return; }catch(_){}
    let title=''; try{ title=document.getElementById('gTitle').textContent; }catch(_){} if(canEmbed()) open(a.dataset.yt,a.href,title); else notice(a.dataset.yt,title); },true);
  return { open, notice, close, canEmbed, get isOpen(){ return !!box; } };
})();
