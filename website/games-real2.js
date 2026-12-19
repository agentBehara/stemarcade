/* ================= REAL WORLD ARCADE · worlds 3, 13, 5 and 1 ================= */
(() => {
const opt = list => ({ id:'o', label:'Your choice', options:list, value:0 });
const num = (max, step) => ({ id:'v', label:'answer', min:0, max:max || 100, step:step || 1, value:0, dec:2 });

/* ================= WORLD 3 · Medical Devices ================= */
const W3 = { world:'Medical Devices', video:['https://www.youtube.com/watch?v=BPJiCXGrEW0', null, 'how MRI works'] };
RW('mri', 'w-med', '🧲', 'MRI: the Magnet That Listens', 'Magnetism, Resonance & Radio Frequency', 'H', Object.assign({}, W3, {
  learned:'Hydrogen nuclei in the water of your body act like tiny magnets. In a strong field they line up; a radio pulse at exactly their <b>resonant (Larmor) frequency</b> tips them over, and as they relax they send back radio signals that a computer turns into a picture. No X-rays are used. The frequency is proportional to the field: about 42.58 MHz per tesla for hydrogen.',
  formula:'f = 42.58 MHz/T × B      Earth\'s field ≈ 0.00005 T      clinical MRI 1.5 T or 3 T',
  uses:[['Hospitals','MRI shows brain, ligaments and tumours that X-rays miss.'],['Sports medicine','Torn knee ligaments are diagnosed with MRI.'],['Research','Functional MRI watches the brain think.']],
  careers:'Radiographer, medical physicist, biomedical engineer, neurologist.', trick:'Right frequency, right atom — resonance is a lock and key.',
  hint:'Multiply the field in tesla by 42.58 to get MHz. The magnet is always on — anything iron becomes a missile.' }), [
  { t:'How strong?', m:'A clinical MRI magnet is <b>1.5 T</b>; Earth\'s field is about <b>0.00005 T</b>. How many times stronger is the MRI?', ctl:{ v:{ label:'times stronger', min:0, max:60000, step:1000, value:0 } }, ans:30000, why:'1.5 ÷ 0.00005 = 30,000 times.' },
  { t:'Tune the radio', m:'At <b>1.5 T</b>, what radio frequency makes hydrogen resonate (MHz)?', ctl:{ v:{ label:'frequency (MHz)', min:0, max:200, step:0.01, value:0 } }, ans:63.87, tol:0.05, why:'42.58 × 1.5 = 63.87 MHz — in the radio band.' },
  { t:'Stronger scanner', m:'A research scanner runs at <b>3 T</b>. What frequency now (MHz)?', ctl:{ v:{ label:'frequency (MHz)', min:0, max:200, step:0.01, value:0 } }, ans:127.74, tol:0.05, why:'Double the field, double the frequency: 127.74 MHz.' },
  { t:'Safety check', m:'The magnet is <b>always on</b>. Which item must <b>never</b> enter the scanner room?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'A steel oxygen cylinder would fly into the magnet at deadly speed. Plastic, paper and cotton are safe.' } ],
  [opt(['Plastic water cup', 'Steel oxygen cylinder', 'Paper chart', 'Cotton gown']), num(60000, 0.01)]);

RW('ecg', 'w-med', '💓', 'Heartbeat Code', 'Reading an ECG: Rate, Rhythm & Intervals', 'M', Object.assign({}, W3, {
  learned:'Each heartbeat starts with an electrical wave that sensors on the skin can record — the <b>ECG</b> (or EKG). The tall spikes (R waves) mark each beat, so the time between them gives the heart rate. A resting adult is normally <b>60–100 bpm</b>.',
  formula:'heart rate (bpm) = 60 ÷ time between beats (s)      bpm = beats in 6 s × 10',
  uses:[['Emergency care','Paramedics read ECGs in the ambulance to spot heart attacks.'],['Smartwatches','Watches use the same idea to warn about irregular rhythms.'],['Fitness','Heart-rate zones guide training.']],
  careers:'Cardiologist, paramedic, nurse, biomedical engineer.', trick:'Sixty divided by the gap — that is the beat.',
  hint:'bpm = 60 ÷ gap in seconds. Resting normal is 60–100.' }), [
  { t:'Normal strip', m:'The spikes are <b>0.8 s</b> apart. Heart rate?', ctl:{ v:{ label:'bpm', min:0, max:200, step:1, value:0 } }, ans:75, why:'60 ÷ 0.8 = 75 bpm.',
    draw:(ctx, p, s) => ECG(ctx, s, 0.8) },
  { t:'Fast strip', m:'Now the spikes are <b>0.5 s</b> apart. Heart rate?', ctl:{ v:{ label:'bpm', min:0, max:200, step:1, value:0 } }, ans:120, why:'60 ÷ 0.5 = 120 bpm.', draw:(ctx, p, s) => ECG(ctx, s, 0.5) },
  { t:'Decide', m:'The patient is resting with <b>120 bpm</b>. What is it?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'Above 100 at rest is too fast (tachycardia) — tell the doctor.', draw:(ctx, p, s) => ECG(ctx, s, 0.5) },
  { t:'Six-second strip', m:'A 6-second strip shows <b>8 beats</b>. Estimate the heart rate.', ctl:{ v:{ label:'bpm', min:0, max:200, step:1, value:0 } }, ans:80, why:'8 × 10 = 80 bpm.', draw:(ctx, p, s) => ECG(ctx, s, 0.75) } ],
  [opt(['Normal', 'Too fast', 'Too slow']), num(200)]);
function ECG(ctx, s, gap){ ctx.fillStyle = '#0b2a1a'; ctx.fillRect(60, 80, 840, 320); ctx.strokeStyle = 'rgba(126,217,87,.15)'; for (let x = 60; x < 900; x += 28) { ctx.beginPath(); ctx.moveTo(x, 80); ctx.lineTo(x, 400); ctx.stroke(); }
  ctx.strokeStyle = '#7ed957'; ctx.lineWidth = 3; ctx.beginPath(); const pxs = 140; for (let x = 0; x <= 840; x += 2) { const t = x / pxs + s.t * 0.5, ph = (t % gap) / gap; let y = 0; if (ph > 0.1 && ph < 0.14) y = -20; if (ph > 0.2 && ph < 0.23) y = 15; if (ph > 0.23 && ph < 0.27) y = -130; if (ph > 0.27 && ph < 0.3) y = 30; if (ph > 0.45 && ph < 0.55) y = -25 * Math.sin((ph - 0.45) / 0.1 * Math.PI); x ? ctx.lineTo(60 + x, 260 + y) : ctx.moveTo(60, 260 + y); } ctx.stroke();
  U.text(ctx, '1 big square = 0.2 s', 880, 425, { align:'right', size:13, color:'#5b6378' }); }

RW('bp', 'w-med', '🩺', 'Pressure Check', 'Blood Pressure: Units & Categories', 'E', Object.assign({}, W3, {
  learned:'Blood pressure is written <b>systolic / diastolic</b> in mmHg: the peak pressure when the heart beats over the resting pressure between beats. 1 mmHg ≈ 133.3 Pa. US guidelines: normal below 120/80; elevated 120–129 with diastolic under 80; high stage 1 is 130–139 or 80–89; stage 2 is 140+ or 90+.',
  formula:'1 mmHg ≈ 133.3 Pa      mean arterial pressure ≈ diastolic + (systolic − diastolic) ÷ 3',
  uses:[['Clinics & pharmacies','The cheapest life-saving test in medicine.'],['Home monitors','Digital cuffs sense pressure waves in the artery.'],['ICU','Doctors watch mean arterial pressure to keep organs supplied.']],
  careers:'Doctor, nurse, pharmacist, public-health worker.', trick:'Top is the beat, bottom is the rest.',
  hint:'Multiply mmHg by 133.3 for pascals. Use the higher category of the two numbers.' }), [
  { t:'In pascals', m:'Convert a systolic pressure of <b>120 mmHg</b> to <b>kPa</b>.', ctl:{ v:{ label:'kPa', min:0, max:30, step:0.1, value:0 } }, ans:16, tol:0.05, why:'120 × 133.3 = 15,996 Pa ≈ 16.0 kPa — about one-sixth of atmospheric pressure.' },
  { t:'Classify 135/85', m:'A reading is <b>135/85 mmHg</b>. Which category?', ctl:{ o:{ value:0 } }, ok:p => p.o === 2, why:'130–139 or 80–89 → high blood pressure stage 1.' },
  { t:'Classify 125/78', m:'A reading is <b>125/78 mmHg</b>. Which category?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'Systolic 120–129 with diastolic under 80 → elevated.' },
  { t:'Mean pressure', m:'For <b>120/80</b>, estimate the mean arterial pressure (mmHg).', ctl:{ v:{ label:'MAP (mmHg)', min:0, max:150, step:0.1, value:0 } }, ans:80 + 40 / 3, tol:0.1, why:'80 + (120 − 80) ÷ 3 ≈ 93.3 mmHg.' } ],
  [opt(['Normal', 'Elevated', 'High — stage 1', 'High — stage 2']), num(150, 0.1)]);

RW('eyepower', 'w-med', '👓', 'Eye Power', 'Lenses, Focal Length & Dioptres', 'M', Object.assign({}, W3, {
  learned:'A lens\'s <b>power</b> in dioptres is 1 ÷ focal length in metres. Short-sighted eyes focus in front of the retina and need a <b>diverging</b> (negative) lens; long-sighted eyes need a <b>converging</b> (positive) lens. Thin lenses placed together add their powers.',
  formula:'P = 1 ÷ f (metres)      P(total) = P₁ + P₂      short sight → negative lens · long sight → positive lens',
  uses:[['Opticians','Every glasses prescription is written in dioptres.'],['Eye-test machines','Autorefractors measure the eye\'s power automatically.'],['Cameras & phones','Phone camera modules stack several lenses.']],
  careers:'Optometrist, ophthalmologist, optical engineer.', trick:'Power is one over focal length — the sign tells you which way it bends.',
  hint:'Power = 1 ÷ f in metres. Negative = diverging. Add powers for lenses in contact.' }), [
  { t:'Short-sight lens', m:'A lens has focal length <b>−0.5 m</b>. What is its power (D)?', ctl:{ v:{ label:'power (D)', min:-5, max:5, step:0.25, value:0 } }, ans:-2, why:'1 ÷ (−0.5) = −2.0 D.' },
  { t:'Reading glasses', m:'A reading lens has focal length <b>+0.4 m</b>. Power?', ctl:{ v:{ label:'power (D)', min:-5, max:5, step:0.25, value:0 } }, ans:2.5, why:'1 ÷ 0.4 = +2.5 D.' },
  { t:'Which lens?', m:'An eye focuses distant objects <b>in front of</b> the retina (short sight). Which lens fixes it?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'A diverging lens spreads the light so it focuses further back, on the retina.' },
  { t:'Stacked lenses', m:'A <b>+2.0 D</b> lens and a <b>−0.5 D</b> lens are placed together. Total power?', ctl:{ v:{ label:'power (D)', min:-5, max:5, step:0.25, value:0 } }, ans:1.5, why:'2.0 + (−0.5) = +1.5 D.' } ],
  [opt(['Converging (+)', 'Diverging (−)']), { id:'v', label:'power', min:-5, max:5, step:0.25, value:0, dec:2 }]);

RW('pacemaker', 'w-med', '🦿', 'Pacemakers & Prosthetics', 'Timing, Batteries, Sensor Thresholds & Levers', 'X', Object.assign({}, W3, {
  learned:'A pacemaker watches the heart and fires a tiny pulse if the next natural beat is late: at a set rate of N bpm it waits 60 ÷ N seconds. Its battery lasts years because it draws only microamps. Prosthetic legs and hands use sensors with a <b>threshold</b>: high enough to ignore noise, low enough to catch a real step. Knees are levers carrying body weight.',
  formula:'interval = 60 ÷ rate      battery life = capacity ÷ current      torque = force × lever arm',
  uses:[['Cardiology','Over a million pacemakers are fitted every year.'],['Prosthetics','Microprocessor knees adjust 50 times a second as you walk.'],['Orthopaedics','Knee replacements are designed from joint forces and friction.']],
  careers:'Biomedical engineer, prosthetist, cardiac technician, rehabilitation specialist.', trick:'Sense, decide, act — in under a second, every second.',
  hint:'Interval = 60 ÷ bpm. Hours = Ah ÷ A; years = hours ÷ 8,760. Threshold must sit between noise and signal.' }), [
  { t:'Set the timer', m:'A pacemaker is set to <b>50 bpm</b>. How long does it wait for a natural beat before firing (s)?', ctl:{ v:{ label:'seconds', min:0, max:3, step:0.05, value:0 } }, ans:1.2, tol:0.01, why:'60 ÷ 50 = 1.2 s.' },
  { t:'Battery life', m:'It draws <b>10 µA</b> from a <b>1 Ah</b> battery. How many <b>years</b> will it last?', ctl:{ v:{ label:'years', min:0, max:30, step:0.1, value:0 } }, ans:1 / 10e-6 / 8760, tol:0.1, why:'1 ÷ 0.00001 = 100,000 h ÷ 8,760 ≈ 11.4 years.' },
  { t:'Foot sensor threshold', m:'A prosthetic foot sensor sees noise up to <b>0.2 V</b> and real steps at <b>0.8 V</b>. Set a threshold that ignores noise but catches every step.', ctl:{ v:{ label:'threshold (V)', min:0, max:1, step:0.05, value:0 } }, ok:p => p.v > 0.2 && p.v < 0.8, why:'Anything between 0.2 and 0.8 V works; engineers pick the middle for margin.' },
  { t:'Knee load', m:'Body weight of <b>700 N</b> acts <b>0.05 m</b> from the knee joint\'s pivot. What torque must the joint handle (N·m)?', ctl:{ v:{ label:'torque (N·m)', min:0, max:100, step:0.5, value:0 } }, ans:35, why:'700 × 0.05 = 35 N·m — on every one of millions of steps a year.' } ], [num(100, 0.05)]);

/* ================= WORLD 13 · Sound, Light & Screens ================= */
const W13 = { world:'Sound, Light & Screens', video:['https://www.youtube.com/watch?v=DyhUgcfutZs', null, 'how lasers work'], read:[['How Dolby Atmos works (Bose)', 'https://www.bose.com/stories/how-does-dolby-atmos-work']] };
RW('audio', 'w-sound', '🎵', 'Audio Simulator', 'Frequency, Wavelength, Sampling & Aliasing', 'M', Object.assign({}, W13, {
  learned:'Pitch is frequency and loudness is amplitude. One wave lasts T = 1 ÷ f, and in air (343 m/s) its wavelength is λ = v ÷ f. Digital audio <b>samples</b> the wave; to capture a frequency you must sample at more than <b>twice</b> it (the Nyquist rate). Sample too slowly and a high note <b>aliases</b> into a false lower one.',
  formula:'T = 1 ÷ f      λ = v ÷ f (v = 343 m/s)      sample rate > 2 × highest frequency      alias = |f − sample rate|',
  uses:[['Music & podcasts','CD audio samples at 44,100 Hz to capture up to 20 kHz hearing.'],['Phones & video calls','Voice is sampled at 8–16 kHz.'],['Medical ultrasound','Uses the same wave maths at much higher frequencies.']],
  careers:'Audio engineer, music producer, acoustic engineer, DSP engineer.', trick:'Sample twice as fast as the highest note — or it lies to you.',
  hint:'T = 1/f (×1000 for ms). λ = 343 ÷ f. Nyquist: double the top frequency. Alias = sample rate − f (when f is between half and full sample rate).' }), [
  { t:'Middle A period', m:'Middle A is <b>440 Hz</b>. How long is one wave in <b>milliseconds</b>?', ctl:{ v:{ label:'ms', min:0, max:5, step:0.01, value:0 } }, ans:1000 / 440, tol:0.01, why:'1 ÷ 440 = 0.00227 s = 2.27 ms.' },
  { t:'Wavelength', m:'What is the wavelength of 440 Hz in air (m)?', ctl:{ v:{ label:'metres', min:0, max:3, step:0.01, value:0 } }, ans:343 / 440, tol:0.01, why:'343 ÷ 440 ≈ 0.78 m.' },
  { t:'Sample fast enough', m:'To record a <b>15,000 Hz</b> cymbal faithfully, the sample rate must be more than what (Hz)?', ctl:{ v:{ label:'Hz', min:0, max:60000, step:1000, value:0 } }, ans:30000, why:'Nyquist: 2 × 15,000 = 30,000 Hz.' },
  { t:'Aliasing', m:'You sample that 15,000 Hz tone at only <b>20,000 Hz</b>. What false pitch do you hear (Hz)?', ctl:{ v:{ label:'Hz', min:0, max:20000, step:500, value:0 } }, ans:5000, why:'20,000 − 15,000 = 5,000 Hz — a completely wrong note.' } ], [num(60000, 0.01)]);

RW('laser', 'w-sound', '🔴', 'Laser Lab', 'Coherent Light, Wavelength & Laser Ranging', 'H', Object.assign({}, W13, {
  learned:'Laser light is one wavelength, with all waves in step (<b>coherent</b>) and tightly beamed, so it stays narrow over long distances. Shorter wavelengths focus to smaller spots — why blue-violet Blu-ray lasers (405 nm) pack more data than red DVD lasers (650 nm). Timing a laser echo measures distance: d = c × t ÷ 2.',
  formula:'d = c × t ÷ 2 (c = 3 × 10⁸ m/s)      spot size ∝ wavelength',
  uses:[['Surgery & eyes','Laser eye surgery reshapes the cornea to micrometres.'],['Measuring','Builders\' laser measures and lidar time echoes.'],['Space','Lasers bounced off mirrors on the Moon measure its distance to centimetres.']],
  careers:'Optical engineer, laser technician, photonics researcher, surgeon.', trick:'Same colour, same step, same direction — that\'s a laser.',
  hint:'Distance = 300,000,000 × time ÷ 2. Compare wavelengths by dividing.' }), [
  { t:'Range finder', m:'A laser pulse returns from a reflector after <b>2 microseconds</b>. How far away is it (m)?', ctl:{ v:{ label:'metres', min:0, max:1000, step:10, value:0 } }, ans:300, why:'3 × 10⁸ × 2 × 10⁻⁶ ÷ 2 = 300 m.' },
  { t:'Blu-ray vs DVD', m:'DVD lasers are <b>650 nm</b>; Blu-ray lasers <b>405 nm</b>. How many times shorter is the Blu-ray wavelength?', ctl:{ v:{ label:'times', min:0, max:3, step:0.01, value:0 } }, ans:650 / 405, tol:0.01, why:'650 ÷ 405 ≈ 1.60 — a smaller spot, so more data on each disc.' },
  { t:'Laser to the Moon', m:'A laser pulse to the Moon\'s mirrors returns after <b>2.56 s</b>. How far is the Moon (km)?', ctl:{ v:{ label:'km', min:0, max:500000, step:1000, value:0 } }, ans:384000, tol:500, why:'300,000 km/s × 2.56 ÷ 2 = 384,000 km.' } ], [num(500000, 0.01)]);

RW('monitor', 'w-sound', '🖥️', 'Monitor Maze', 'Pixels, Subpixels & Refresh Rate', 'E', Object.assign({}, W13, {
  learned:'A screen is a grid of pixels; each pixel has red, green and blue <b>subpixels</b> that mix to make any colour. Resolution counts pixels. <b>Refresh rate</b> is how many times a second the picture is redrawn, so each frame lasts 1 ÷ rate.',
  formula:'pixels = width × height      subpixels = 3 × pixels      frame time = 1 ÷ refresh rate',
  uses:[['Gaming','144 Hz monitors make fast motion smoother.'],['Video editing','Editors need 4K resolution and accurate colour.'],['Phones','Phone screens pack over 400 pixels per inch.']],
  careers:'Display engineer, game developer, video editor, UX designer.', trick:'Count the dots, then count the redraws.',
  hint:'Multiply width × height. Frame time in ms = 1000 ÷ Hz.' }), [
  { t:'Full HD', m:'A <b>1920 × 1080</b> monitor has how many <b>million</b> pixels?', ctl:{ v:{ label:'million pixels', min:0, max:10, step:0.01, value:0 } }, ans:2.07, tol:0.01, why:'1920 × 1080 = 2,073,600 ≈ 2.07 million.' },
  { t:'Tiny lights', m:'Each pixel has 3 subpixels. How many <b>million</b> subpixels?', ctl:{ v:{ label:'million', min:0, max:30, step:0.01, value:0 } }, ans:6.22, tol:0.01, why:'3 × 2,073,600 ≈ 6.22 million tiny lights.' },
  { t:'60 Hz', m:'At <b>60 Hz</b>, how long does each frame last (ms)?', ctl:{ v:{ label:'ms', min:0, max:40, step:0.1, value:0 } }, ans:1000 / 60, tol:0.05, why:'1000 ÷ 60 ≈ 16.7 ms.' },
  { t:'144 Hz', m:'At <b>144 Hz</b>, frame time (ms)?', ctl:{ v:{ label:'ms', min:0, max:40, step:0.1, value:0 } }, ans:1000 / 144, tol:0.05, why:'1000 ÷ 144 ≈ 6.9 ms — why fast games feel smoother.' } ], [num(40, 0.01)]);

RW('surround', 'w-sound', '🔊', 'Surround Sound Stage', 'Sound Delay, Channels & the Inverse-Square Law', 'H', Object.assign({}, W13, {
  learned:'Sound travels at about <b>343 m/s</b>, so a speaker further away is heard later: delay = distance ÷ 343. Home theatres add delays so all speakers arrive together. <b>5.1</b> means 5 main speakers + 1 subwoofer; Dolby Atmos places sounds as objects in 3D, including overhead. Sound intensity falls with the <b>square</b> of distance.',
  formula:'delay = d ÷ 343      intensity ∝ 1 ÷ d²      channels: 5.1 = 6, 7.1 = 8',
  uses:[['Cinemas & homes','Receivers measure each speaker\'s distance and set delays automatically.'],['Concerts','Delay towers in big venues are timed to the main stage.'],['Games & VR','3D audio fools the brain about where sounds come from.']],
  careers:'Audio engineer, acoustic consultant, cinema sound designer, game audio programmer.', trick:'Distance makes delay — 343 metres is one second.',
  hint:'Delay in ms = distance ÷ 343 × 1000. Double the distance → a quarter of the intensity.' }), [
  { t:'Rear speaker delay', m:'A rear speaker is <b>3.43 m</b> from the listener. How late does its sound arrive (ms)?', ctl:{ v:{ label:'ms', min:0, max:50, step:0.5, value:0 } }, ans:10, why:'3.43 ÷ 343 = 0.01 s = 10 ms.' },
  { t:'Count the channels', m:'How many speakers (including the subwoofer) does a <b>7.1</b> system have?', ctl:{ v:{ label:'speakers', min:0, max:12, step:1, value:0 } }, ans:8, why:'7 main + 1 subwoofer = 8.' },
  { t:'Back of the hall', m:'A speaker is <b>6.86 m</b> away. Delay (ms)?', ctl:{ v:{ label:'ms', min:0, max:50, step:0.5, value:0 } }, ans:20, why:'6.86 ÷ 343 = 20 ms.' },
  { t:'Twice as far', m:'You move twice as far from a speaker. What fraction of the sound intensity reaches you?', ctl:{ v:{ label:'fraction', min:0, max:1, step:0.05, value:0 } }, ans:0.25, tol:0.001, why:'Inverse square: (1/2)² = 1/4.' } ], [num(50, 0.05)]);

RW('voicesync', 'w-sound', '🎙️', 'Voice Sync Studio', 'Tempo, Samples & Pitch Correction', 'X', Object.assign({}, W13, {
  learned:'A song\'s tempo in beats per minute sets the beat spacing: 60 ÷ BPM seconds. Studios record at e.g. 48,000 samples per second, so a timing error becomes a number of samples to shift. Each musical <b>semitone</b> multiplies frequency by 2^(1/12) ≈ 1.0595, which is how pitch correction tunes a flat note.',
  formula:'beat = 60 ÷ BPM      samples = rate × time      f(up one semitone) = f × 2^(1/12)',
  uses:[['Music production','Producers line vocals up to the beat grid and tune notes.'],['Film dubbing','Dubbed dialogue is shifted to match lips.'],['Voice apps','Karaoke and voice assistants build speech from pitch and timing.']],
  careers:'Music producer, dubbing engineer, speech-technology engineer, podcast editor.', trick:'Sixty divided by BPM is the beat — shift the samples until the voice lands on it.',
  hint:'Beat = 60 ÷ BPM. Samples = 48,000 × seconds. Drift = percent × duration.' }), [
  { t:'Beat spacing', m:'A song runs at <b>120 BPM</b>. How many seconds between beats?', ctl:{ v:{ label:'seconds', min:0, max:2, step:0.05, value:0 } }, ans:0.5, tol:0.001, why:'60 ÷ 120 = 0.5 s.' },
  { t:'Late vocal', m:'The vocal starts <b>0.12 s</b> late at <b>48,000</b> samples/s. How many samples must it shift?', ctl:{ v:{ label:'samples', min:0, max:12000, step:10, value:0 } }, ans:5760, why:'48,000 × 0.12 = 5,760 samples.' },
  { t:'Tempo drift', m:'A singer drifts <b>2%</b> slow over a <b>30 s</b> chorus. How many seconds late is she by the end?', ctl:{ v:{ label:'seconds', min:0, max:2, step:0.05, value:0 } }, ans:0.6, tol:0.001, why:'2% of 30 s = 0.6 s.' },
  { t:'Flat note', m:'A note is sung at <b>415.3 Hz</b> but should be one semitone higher. What frequency should it be (Hz)?', ctl:{ v:{ label:'Hz', min:300, max:500, step:0.5, value:300 } }, ans:415.3 * Math.pow(2, 1 / 12), tol:0.5, why:'415.3 × 1.0595 ≈ 440 Hz — the note A.' } ], [num(12000, 0.05)]);

/* ================= WORLD 5 · Aerospace & Rockets ================= */
const W5 = { world:'Aerospace & Rockets', video:['https://www.youtube.com/shorts/62ES8qJTYpE', null, 'how a rocket lands itself'] };
RW('orbit', 'w-space', '🛰️', 'Falling Around the Earth', 'Orbits, Gravity with Height & Orbital Speed', 'H', Object.assign({}, W5, {
  learned:'An astronaut floats not because gravity is gone — at 400 km it is still about 90% as strong — but because the station is in <b>free fall</b>, moving sideways so fast it keeps missing the Earth. Orbital speed is v = √(GM ÷ r); gravity weakens with the square of distance from Earth\'s centre.',
  formula:'v = 2πr ÷ T      v = √(GM ÷ r), GM = 3.986 × 10¹⁴ m³/s²      g(h) = g × (R ÷ (R + h))², R = 6,371 km',
  uses:[['Satellites & GPS','Every satellite\'s height sets its speed and period.'],['Space stations','The ISS orbits about every 93 minutes.'],['Space junk','Debris at 7–8 km/s is why collisions are so dangerous.']],
  careers:'Astronaut, orbital engineer, satellite operator, astrophysicist.', trick:'Orbit is falling — and missing, forever.',
  hint:'Add 400 km to Earth\'s radius. Speed = circumference ÷ period. g shrinks with (R ÷ r)².' }), [
  { t:'Station speed', m:'The ISS circles at radius <b>6,771 km</b> every <b>93 minutes</b>. What is its speed (km/s)?', ctl:{ v:{ label:'km/s', min:0, max:12, step:0.01, value:0 } }, ans:2 * Math.PI * 6771 / (93 * 60), tol:0.05, why:'2π × 6,771 ÷ 5,580 s ≈ 7.62 km/s.' },
  { t:'Gravity up there', m:'What is <b>g</b> at 400 km altitude? (g = 9.8 at the surface, R = 6,371 km)', ctl:{ v:{ label:'g (m/s²)', min:0, max:10, step:0.01, value:0 } }, ans:9.8 * Math.pow(6371 / 6771, 2), tol:0.05, why:'9.8 × (6,371 ÷ 6,771)² ≈ 8.68 m/s² — about 89% of the surface value.' },
  { t:'Orbit formula', m:'Use v = √(GM ÷ r) with GM = 3.986 × 10¹⁴ and r = 6.771 × 10⁶ m. Orbital speed (km/s)?', ctl:{ v:{ label:'km/s', min:0, max:12, step:0.01, value:0 } }, ans:Math.sqrt(3.986e14 / 6.771e6) / 1000, tol:0.05, why:'√(5.887 × 10⁷) ≈ 7,673 m/s ≈ 7.67 km/s — matches the measured speed.' } ], [num(12, 0.01)]);

RW('lifesupport', 'w-space', '👩‍🚀', 'Breathe in a Tin Can', 'Life-Support Budgets & Electrolysis', 'M', Object.assign({}, W5, {
  learned:'Each astronaut uses about <b>0.8 kg of oxygen</b> and makes about <b>1 kg of CO₂</b> a day. Without recycling, every breath must be launched from Earth. Stations split water by <b>electrolysis</b> (2H₂O → 2H₂ + O₂) to make oxygen, and recycle most of their water.',
  formula:'O₂ needed = people × days × 0.8 kg      2H₂O → 2H₂ + O₂ (36 g water → 32 g O₂)      resupply = need × (1 − recycled share)',
  uses:[['Space stations','The ISS recycles about 98% of its water.'],['Submarines','Subs make oxygen by electrolysis to stay under for months.'],['Hospitals & buildings','Air quality systems use the same CO₂ budgeting.']],
  careers:'Life-support engineer, flight surgeon, chemical engineer, astronaut.', trick:'Budget every breath — recycling is not a bonus, it is the mission.',
  hint:'Multiply people × days × rate. 36 g of water gives 32 g of oxygen.' }), [
  { t:'Oxygen budget', m:'A crew of <b>4</b> on a <b>30-day</b> mission. How much oxygen (kg) without recycling?', ctl:{ v:{ label:'kg', min:0, max:200, step:1, value:0 } }, ans:96, why:'4 × 30 × 0.8 = 96 kg.' },
  { t:'CO₂ to remove', m:'How much CO₂ (kg) does that crew breathe out?', ctl:{ v:{ label:'kg', min:0, max:200, step:1, value:0 } }, ans:120, why:'4 × 30 × 1 = 120 kg — scrubbers must remove all of it.' },
  { t:'Turn on the recycler', m:'A recycler supplies <b>75%</b> of the oxygen. How much must still be launched (kg)?', ctl:{ v:{ label:'kg', min:0, max:200, step:1, value:0 } }, ans:24, why:'25% of 96 = 24 kg.' },
  { t:'Split water', m:'How many kg of oxygen does electrolysis make from <b>9 kg</b> of water?', ctl:{ v:{ label:'kg', min:0, max:20, step:0.5, value:0 } }, ans:8, why:'Water is 32/36 oxygen by mass: 9 × 32 ÷ 36 = 8 kg.' } ], [num(200, 0.5)]);

RW('rocketeq', 'w-space', '🚀', 'The Rocket Equation', 'Tsiolkovsky\'s Equation & Staging', 'X', Object.assign({}, W5, {
  learned:'A rocket\'s change in speed is Δv = vₑ × ln(m₀ ÷ m_f): exhaust speed times the natural log of the mass ratio (full ÷ empty). Because of the log, each extra bit of Δv needs exponentially more fuel — rockets are mostly fuel tank. <b>Staging</b> drops empty tanks so later stages don\'t carry dead weight; stage Δv values add up.',
  formula:'Δv = vₑ · ln(m₀ ÷ m_f)      mass ratio = e^(Δv ÷ vₑ)      total Δv = Δv₁ + Δv₂ + …',
  uses:[['Launch vehicles','Every rocket is designed around this equation.'],['Mission planning','Moon and Mars missions add up Δv for every leg.'],['Satellites','Station-keeping fuel decides a satellite\'s lifetime.']],
  careers:'Propulsion engineer, mission designer, aerospace engineer.', trick:'Fuel to lift fuel to lift fuel — drop the empty tank.',
  hint:'90% propellant means the empty rocket is 10% of the full one: ratio 10. Δv = 3 × ln(ratio) km/s.' }), [
  { t:'Mass ratio', m:'A rocket is <b>90% propellant</b> by mass at lift-off. What is its mass ratio m₀ ÷ m_f?', ctl:{ v:{ label:'ratio', min:0, max:30, step:0.5, value:0 } }, ans:10, why:'Full = 100%, empty = 10% → ratio 10.' },
  { t:'Speed gained', m:'With exhaust speed <b>3 km/s</b> and mass ratio <b>10</b>, what Δv does it gain (km/s)?', ctl:{ v:{ label:'km/s', min:0, max:15, step:0.05, value:0 } }, ans:3 * Math.log(10), tol:0.05, why:'3 × ln 10 ≈ 6.91 km/s.' },
  { t:'Reach orbit', m:'Orbit needs about <b>9.4 km/s</b> (with losses). What single-stage mass ratio is needed at vₑ = 3 km/s?', ctl:{ v:{ label:'ratio', min:0, max:30, step:0.5, value:0 } }, ans:Math.exp(9.4 / 3), tol:0.4, why:'e^(9.4 ÷ 3) ≈ 22.9 — 96% fuel, too much for one stage.' },
  { t:'Two stages', m:'Two stages each have mass ratio <b>4.79</b> (vₑ = 3 km/s). Total Δv (km/s)?', ctl:{ v:{ label:'km/s', min:0, max:15, step:0.05, value:0 } }, ans:6 * Math.log(4.79), tol:0.05, why:'2 × 3 × ln 4.79 ≈ 9.4 km/s — staging reaches orbit with easy ratios.' } ], [num(30, 0.05)]);

RW('landing', 'w-space', '🛬', 'Land It Again', 'Fuel Reserves & the Landing Burn', 'H', Object.assign({}, W5, {
  learned:'A reusable booster keeps back fuel to slow down and land upright, trading some payload for a rocket that flies again. The final "suicide burn" starts at exactly the height where braking brings it to zero speed at zero altitude: h = v² ÷ (2a).',
  formula:'reserve = % × propellant      lost payload % = (old − new) ÷ old × 100      h = v² ÷ 2a      t = v ÷ a',
  uses:[['Reusable rockets','Boosters now land and refly dozens of times, cutting launch costs.'],['Lunar landers','The same burn maths lands probes on the Moon.'],['Drones & aircraft','Landing algorithms all solve "reach zero speed at zero height".']],
  careers:'Guidance engineer, propulsion engineer, flight-software engineer.', trick:'Zero speed at zero height — not a metre early, not a metre late.',
  hint:'Reserve = percentage × propellant. Burn height = v² ÷ (2 × deceleration). Burn time = v ÷ a.' }), [
  { t:'Landing reserve', m:'A booster carries <b>400 t</b> of propellant and saves <b>10%</b> for landing. How many tonnes?', ctl:{ v:{ label:'tonnes', min:0, max:100, step:1, value:0 } }, ans:40, why:'10% of 400 = 40 t.' },
  { t:'Payload cost', m:'Expendable, the rocket lifts <b>22,800 kg</b>; reusable, <b>17,400 kg</b>. What percent of payload is given up?', ctl:{ v:{ label:'%', min:0, max:50, step:0.1, value:0 } }, ans:(22800 - 17400) / 22800 * 100, tol:0.1, why:'5,400 ÷ 22,800 ≈ 23.7% — worth it to keep the booster.' },
  { t:'Start the burn', m:'The booster falls at <b>250 m/s</b> and its engine can brake at <b>25 m/s²</b>. At what height must the burn start (m)?', ctl:{ v:{ label:'height (m)', min:0, max:3000, step:10, value:0 } }, ans:1250, why:'250² ÷ (2 × 25) = 1,250 m.' },
  { t:'Burn time', m:'How long does that landing burn last (s)?', ctl:{ v:{ label:'seconds', min:0, max:30, step:0.5, value:0 } }, ans:10, why:'250 ÷ 25 = 10 s.' } ], [num(3000, 0.1)]);

/* ================= WORLD 1 · Data Centres ================= */
const W1 = { world:'Data Centres', video:['https://www.youtube.com/watch?v=g9lgEoqOKWQ', null, 'how data centers work'], read:[['How data centers work (MEP Academy)', 'https://mepacademy.com/how-data-centers-work-power-cooling-and-infrastructure-explained/']] };
RW('coolrace', 'w-dc', '❄️', 'Keep It Cool', 'Heat from Electricity & Cooling Capacity', 'M', Object.assign({}, W1, {
  learned:'Every watt a server uses ends up as heat: Q = P × t. To hold the hall at a steady temperature, chillers must remove heat at the same rate the servers make it. Heating water takes Q = m × c × ΔT with c = 4.2 kJ/(kg·°C).',
  formula:'Q = P × t      net heating = server load − cooling      Q = m·c·ΔT (water c = 4.2 kJ/kg·°C)',
  uses:[['Cloud & AI','AI training halls draw tens of megawatts — all of it becomes heat.'],['Your phone','A phone warms up for exactly the same reason.'],['District heating','Some cities pipe data-centre heat into homes.']],
  careers:'Data-centre technician, HVAC engineer, facilities engineer, cloud infrastructure engineer.', trick:'Every watt in becomes a watt of heat out — cooling is just heat, moved.',
  hint:'kW × seconds = kJ. Net heating = load − cooling. Water mass = Q ÷ (4.2 × ΔT).' }), [
  { t:'One hour of heat', m:'A server hall draws <b>500 kW</b> for <b>1 hour</b>. How much heat does it make (MJ)?', ctl:{ v:{ label:'MJ', min:0, max:4000, step:10, value:0 } }, ans:1800, why:'500 kW × 3,600 s = 1,800,000 kJ = 1,800 MJ.' },
  { t:'Undersized chillers', m:'The chillers remove only <b>400 kW</b>. At what rate does the hall gain heat (kW)?', ctl:{ v:{ label:'kW', min:0, max:500, step:10, value:0 } }, ans:100, why:'500 − 400 = 100 kW of extra heat — the alarm will trip.' },
  { t:'Boil the bath', m:'That 1,800 MJ could heat how many kg (≈ litres) of water from 20 °C to 100 °C?', ctl:{ v:{ label:'litres', min:0, max:10000, step:10, value:0 } }, ans:1800000 / (4.2 * 80), tol:10, why:'1,800,000 ÷ (4.2 × 80) ≈ 5,357 litres.' },
  { t:'Size the cooling', m:'To hold the hall at exactly <b>22 °C</b>, how much cooling is needed (kW)?', ctl:{ v:{ label:'kW', min:0, max:1000, step:10, value:0 } }, ans:500, why:'Cooling must equal the 500 kW load — heat in = heat out.' } ], [num(10000, 0.1)]);

RW('powerchain', 'w-dc', '🔌', 'Power Chain', 'Electric Power, Efficiency & Losses', 'E', Object.assign({}, W1, {
  learned:'Power reaches a server through transformers and a UPS (uninterruptible power supply), losing a little at each step. Chain efficiency is the product of each step\'s efficiency; the grid must supply load ÷ efficiency, and the difference becomes heat. Power is P = V × I.',
  formula:'P = V × I      grid power = load ÷ (η₁ × η₂)      loss = grid power − load',
  uses:[['Data centres','A few % saved in a big hall equals a small town\'s electricity.'],['Electric cars','Chargers and motors are judged by efficiency.'],['Phone chargers','The warm charger is the lost energy.']],
  careers:'Electrical engineer, power-systems engineer, energy manager.', trick:'Multiply the efficiencies, divide the load — what is lost comes back as heat.',
  hint:'Divide the load by each efficiency in turn. Current = power ÷ voltage.' }), [
  { t:'Grid supply', m:'A rack needs <b>10 kW</b>. The UPS is <b>95%</b> efficient and the transformer <b>98%</b>. How much must the grid supply (kW)?', ctl:{ v:{ label:'kW', min:0, max:15, step:0.01, value:0 } }, ans:10 / 0.95 / 0.98, tol:0.01, why:'10 ÷ 0.95 ÷ 0.98 ≈ 10.74 kW.' },
  { t:'Where did it go?', m:'How many kW are lost as heat on the way?', ctl:{ v:{ label:'kW', min:0, max:5, step:0.01, value:0 } }, ans:10 / 0.95 / 0.98 - 10, tol:0.01, why:'10.74 − 10 = 0.74 kW, warming the electrical room.' },
  { t:'Current draw', m:'The 10 kW rack runs at <b>230 V</b>. What current flows (A)?', ctl:{ v:{ label:'amps', min:0, max:100, step:0.1, value:0 } }, ans:10000 / 230, tol:0.1, why:'I = P ÷ V = 10,000 ÷ 230 ≈ 43.5 A.' },
  { t:'Chain efficiency', m:'What is the overall efficiency of UPS (95%) and transformer (98%) together (%)?', ctl:{ v:{ label:'%', min:0, max:100, step:0.1, value:0 } }, ans:93.1, tol:0.05, why:'0.95 × 0.98 = 0.931 → 93.1%.' } ], [num(100, 0.01)]);

RW('parallel', 'w-dc', '🔋', 'Parallel Never Fails', 'Redundancy, Probability & Uptime', 'H', Object.assign({}, W1, {
  learned:'Independent backups in parallel all fail together only if every one fails: P = pⁿ. "Five nines" (99.999%) uptime allows only about 5 minutes of downtime a year. Parallel circuits work the same way: one broken branch doesn\'t stop the others, and parallel resistors combine to a smaller total.',
  formula:'P(all fail) = pⁿ      downtime = (1 − uptime) × 525,600 min/yr      1/R = 1/R₁ + 1/R₂',
  uses:[['Hospitals & data centres','Backup generators and UPS units are installed in parallel.'],['Aircraft','Planes have multiple engines and redundant computers.'],['The internet','Traffic reroutes around a cut cable.']],
  careers:'Reliability engineer, systems engineer, network architect.', trick:'Parallel multiplies the small numbers — two maybes make an almost-never.',
  hint:'Multiply the failure chances. Downtime = (1 − uptime) × minutes in a year. Equal parallel resistors: R ÷ n.' }), [
  { t:'Two generators', m:'Each generator fails <b>5%</b> of the time in an outage. Two in parallel — chance both fail (%)?', ctl:{ v:{ label:'%', min:0, max:5, step:0.01, value:0 } }, ans:0.25, tol:0.001, why:'0.05 × 0.05 = 0.0025 = 0.25% — twenty times safer.' },
  { t:'Three generators', m:'Three in parallel — chance all fail (%)?', ctl:{ v:{ label:'%', min:0, max:1, step:0.0005, value:0 } }, ans:0.0125, tol:0.0003, why:'0.05³ = 0.000125 = 0.0125%.' },
  { t:'Five nines', m:'"Five nines" means <b>99.999%</b> uptime. How many minutes of downtime per year is that?', ctl:{ v:{ label:'minutes', min:0, max:60, step:0.01, value:0 } }, ans:5.256, tol:0.01, why:'0.00001 × 525,600 ≈ 5.26 minutes a year.' },
  { t:'Parallel circuit', m:'Two <b>20 Ω</b> heaters are wired in parallel. What is the total resistance (Ω)?', ctl:{ v:{ label:'Ω', min:0, max:40, step:0.5, value:0 } }, ans:10, why:'1/R = 1/20 + 1/20 → R = 10 Ω. If one fails, the other still works.' } ], [num(60, 0.0005)]);

RW('voltwatch', 'w-dc', '⚡', 'Voltage Watch', 'Voltage Bands, Ohm\'s Law & Early Warnings', 'M', Object.assign({}, W1, {
  learned:'Supplies must stay inside a safe band, such as 230 V ± 5%. Monitors watch the <b>trend</b>: a voltage creeping up while current rises at the same load means resistance has fallen — a fault is developing. Ohm\'s law (V = IR) turns the readings into resistance.',
  formula:'band = nominal × (1 ± tolerance)      R = V ÷ I      alarm if V outside band',
  uses:[['Data centres','Power monitoring raises alarms minutes before a breaker trips.'],['Grids','Utilities hold voltage within legal limits at every home.'],['Electric cars','Battery systems watch every cell\'s voltage.']],
  careers:'Controls engineer, instrumentation technician, site-reliability engineer.', trick:'Watch the trend, not just the number.',
  hint:'5% of 230 = 11.5. R = V ÷ I. Outside the band → alarm.' }), [
  { t:'Safe band', m:'A supply should hold <b>230 V ± 5%</b>. What is the upper limit (V)?', ctl:{ v:{ label:'volts', min:200, max:260, step:0.5, value:200 } }, ans:241.5, why:'230 × 1.05 = 241.5 V.' },
  { t:'Healthy resistance', m:'At 230 V the load draws <b>10 A</b>. Its resistance (Ω)?', ctl:{ v:{ label:'Ω', min:0, max:50, step:0.1, value:0 } }, ans:23, why:'230 ÷ 10 = 23 Ω.' },
  { t:'Drifting', m:'Later the sensor reads <b>245 V</b> and <b>12 A</b>. Resistance now (Ω)?', ctl:{ v:{ label:'Ω', min:0, max:50, step:0.1, value:0 } }, ans:245 / 12, tol:0.1, why:'245 ÷ 12 ≈ 20.4 Ω — resistance has fallen: a fault is developing.' },
  { t:'Raise the alarm?', m:'245 V against a 241.5 V limit. What do you do?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'It is outside the band and trending up — alarm now, fix it before the breaker trips.' } ],
  [opt(['Ignore — still close to 230 V', 'Raise the alarm']), num(260, 0.1)]);
})();

/* ---- motion layers: drawn over each game's shared scene panel (panel coordinates 500 × 270), time from ANIM_NOW ---- */
(() => {
  const K = 1.62, OX = (W - 500 * K) / 2, OY = 72, TAU = Math.PI * 2;
  const fOf = (def, r, s) => { const c0 = r.ctl && Object.keys(r.ctl)[0], d0 = (def.controls || []).find(x => x.id === c0) || {}, rc = (r.ctl || {})[c0] || {}; let f = 0.5;
    if (c0 && s.p[c0] != null) { if (d0.options) f = d0.options.length > 1 ? s.p[c0] / (d0.options.length - 1) : 0; else { const mn = rc.min != null ? rc.min : (d0.min || 0), mx = rc.max != null ? rc.max : d0.max; f = mx > mn ? (s.p[c0] - mn) / (mx - mn) : 0.5; } }
    return Math.max(0, Math.min(1, f)); };
  const layer = (id, fn) => { const def = MA._defs.find(d => d.meta.id === id); if (!def) return;
    def.rounds.forEach((r, ri) => { if (r.draw) return; r.draw = (ctx, p, s) => { MA.scene(ctx, s, def, r); if (!(window.GAME_SCENES || {})[id]) return;
      ctx.save(); ctx.translate(OX, OY); ctx.scale(K, K); ctx.beginPath(); U.rr(ctx, 0, 0, 500, 270, 14); ctx.clip();
      try { fn(ctx, ANIM_NOW(), fOf(def, r, s), ri); } catch (e) {} ctx.restore(); ctx.setLineDash([]); ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt'; }; }); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
  const hump = u => Math.sin(Math.PI * Math.max(0, Math.min(1, u)));

  // an artery: blood cells surge forward with every heartbeat (72 beats a minute)
  layer('bp', (c, t) => { const y = 256; c.strokeStyle = 'rgba(255,107,154,.55)'; c.lineWidth = 2;
    const wall = sgn => { c.beginPath(); for (let x = 20; x <= 340; x += 10) { const bulge = 2 * Math.max(0, Math.sin(TAU * 1.2 * t - x / 40)); const yy = y + sgn * (7 + bulge); x > 20 ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }; wall(-1); wall(1);
    const pos = 28 * t + 4 * Math.sin(TAU * 1.2 * t) / (TAU * 1.2) * 6; for (let k = 0; k < 8; k++) { const x = 20 + ((k * 40 + pos) % 320 + 320) % 320; c.fillStyle = 'rgba(220,50,70,.9)'; c.beginPath(); c.ellipse(x, y + ((k % 3) - 1) * 2.5, 4.5, 3, 0, 0, 7); c.fill(); } });
  // light travels along each ray: through the lens, to the focus, and on
  layer('eyepower', (c, t, f) => { const fx = 280 + f * 170;
    for (let i = -2; i <= 2; i++) { const P = [[20, 135 + i * 38], [180, 135 + i * 38], [fx, 135], [fx + 60, 135 - i * 14]], seg = [], L = [0];
      for (let j = 1; j < 4; j++) { seg.push(Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1])); L.push(L[j - 1] + seg[j - 1]); }
      for (let k = 0; k < 2; k++) { let q = ((k / 2 + t * 0.3) % 1) * L[3], j = 0; while (j < 2 && q > seg[j]) { q -= seg[j]; j++; } const u = q / seg[j];
        dot(c, P[j][0] + (P[j + 1][0] - P[j][0]) * u, P[j][1] + (P[j + 1][1] - P[j][1]) * u, 3.5, 'rgba(255,240,180,.95)'); } } });
  // the mains supply alternates: a sine wave scrolls under the meter
  layer('voltwatch', (c, t) => { c.strokeStyle = 'rgba(76,201,240,.8)'; c.lineWidth = 2; c.beginPath(); for (let x = 20; x <= 480; x += 4) { const y = 256 + 7 * Math.sin(x / 22 - t * 2.4); x > 20 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });
})();
