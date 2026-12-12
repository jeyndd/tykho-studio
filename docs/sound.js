export function setupSound(t) {
  const dialog = document.querySelector('#sound');
  const play = dialog.querySelector('.play');
  const modes = dialog.querySelectorAll('[data-acoustics]');
  const canvas = dialog.querySelector('canvas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let audio, source, analyser, sends, frame, recordings, playing = false, mode = 0;

  // Render a seamless loop from a handful of bell and felt-piano partials.
  function melody(ctx) {
    const beat = .39;
    const sr = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.round(beat * 32 * sr), sr);
    const out = buffer.getChannelData(0);
    const notes = [
      [0,50],[0,69],[1,73],[2,76],[3.5,78],[5,73],
      [8,47],[8,66],[9,69],[10,73],[11,76],[13,71],
      [16,43],[16,71],[17,74],[18,78],[20,81],[21,78],
      [24,45],[24,69],[25,73],[26,76],[28,71],[29,69]
    ];
    for (const [pos, midi] of notes) {
      const f = 440 * 2**((midi-69)/12);
      const start = Math.round(pos * beat * sr);
      const bass = midi < 55;
      const decay = bass ? 3.4 : 6;
      for (let i=0; i<sr*2.2; i++) {
        const s = i/sr;
        const x = 2 * Math.PI * f * s;
        const env = (1 - Math.exp(-420*s)) * Math.exp(-decay*s);
        const tone = Math.sin(x)+.24*Math.sin(x*2.005)+.13*Math.sin(x*3.008)*Math.exp(-6*s);
        out[(start+i)%out.length] += tone * env * (bass ? .14 : .16);
      }
    }
    return buffer;
  }

  // Feed the same dry signal to two stereo rooms. Normalised energy keeps volume moderate.
  function room(ctx, seconds) {
    const impulse = ctx.createBuffer(2, Math.ceil(ctx.sampleRate*seconds), ctx.sampleRate);
    for (let ch=0; ch<2; ch++) {
      const samples = impulse.getChannelData(ch);
      let previous=0, sum=0;
      for (let i=Math.floor(.019*ctx.sampleRate);i<samples.length;i++) {
        previous=.6*previous+.4*(Math.random()*2-1);
        samples[i]=previous*Math.exp(-6.91*i/samples.length);
        sum+=samples[i]**2;
      }
      for(let i=0;i<samples.length;i++) samples[i]/=Math.sqrt(sum);
    }
    const fx = ctx.createConvolver();
    fx.normalize=false;
    fx.buffer=impulse;
    return fx;
  }
  function init() {
    audio = new AudioContext();
    analyser = audio.createAnalyser();
    analyser.fftSize=1024;
    analyser.connect(audio.destination);
    source=audio.createBufferSource();
    source.buffer=melody(audio);
    source.loop=true;
    source.connect(analyser);
    sends = [2.75,.42].map((duration,i)=>{
      const gain = audio.createGain();
      gain.gain.value=i===mode ? [0.74,.14][mode] : 0;
      source.connect(room(audio,duration)).connect(gain).connect(analyser);
      return gain;
    });
    source.start();
  }
  function select(which) {
    if (recordings && which!==mode) {
      const previous=recordings[mode];
      previous.pause();
      recordings[which].currentTime=previous.currentTime;
      if (playing) recordings[which].play().catch(unavailable);
    }
    mode=which;
    modes.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===mode)));
    sends?.forEach((send,i)=>send.gain.setTargetAtTime(i===mode ? [0.74,.14][mode] : 0, audio.currentTime,.025));
    if (!playing || reduce.matches) draw();
  }
  function change(on) {
    playing=on;
    play.classList.toggle('active',playing);
    play.setAttribute('aria-label',playing?t('Пауза','Pause'):t('Відтворити','Play'));
    cancelAnimationFrame(frame);
    draw();
  }
  function stop() {
    change(false);
    recordings?.forEach(track=>track.pause());
    if (audio && audio.state!=='closed') audio.suspend().catch(()=>{});
  }
  function unavailable() {
    stop();
    dialog.querySelector('output').textContent=t('Не вдалося відтворити звук у цьому браузері.', 'Audio playback is unavailable in this browser.');
  }
  play.addEventListener('click',async ()=>{
    if(playing) {stop();return;}
    dialog.querySelector('output').textContent='';
    try {
      if (typeof AudioContext==='function') {
        if(!audio) init();
        await audio.resume();
      } else {
        recordings ??= ['bare','treated'].map(name=>{
          const track=new Audio(new URL('assets/'+name+'.mp3',import.meta.url).href);
          track.loop=true;
          return track;
        });
        await recordings[mode].play();
      }
      if(!dialog.open) {stop();return;}
      change(true);
    } catch { unavailable() }
  });
  modes.forEach(button=>button.addEventListener('click',()=>select(Number(button.dataset.acoustics))));
  dialog.addEventListener('close',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
  window.addEventListener('pagehide',stop);

  const bins = new Uint8Array(512);
  function draw() {
    if (!dialog.open) return;
    const [g,w,h]=contextFor(canvas);
    const count=Math.floor(w/5);
    if(playing) analyser?.getByteFrequencyData(bins);
    g.fillStyle='#f19762';
    for(let i=0; i<count; i++) {
      const x=Math.abs(2*i/count-1);
      const base=(.55+.45*Math.sin(i*5.41)) * Math.exp(-(mode?3:1.2)*x);
      let energy=.5;
      if(playing) energy=analyser?bins[Math.floor(2+x*65)]/255:.4+.28*Math.sin(i+recordings[mode].currentTime*14);
      const length=3+h*Math.min(.95,base*(.25+energy)+energy*.24);
      g.fillRect(i*5,(h-length)/2,2,length);
    }
    if(playing&&!reduce.matches) frame=requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>{if(!playing||reduce.matches)draw()}).observe(canvas);
  const wave=document.querySelector('.wave canvas');
  if (wave) studioWave(wave,reduce);
}

function contextFor(canvas) {
  const dpr=Math.min(devicePixelRatio,2);
  const w=canvas.clientWidth, h=canvas.clientHeight;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)) {
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
  }
  const g=canvas.getContext('2d');
  g.setTransform(dpr,0,0,dpr,0,0);
  g.clearRect(0,0,w,h);
  return [g,w,h];
}

function studioWave(wave,reduce) {
  let x=.43,target=.43,frame;
  function draw() {
    const [g,w,h]=contextFor(wave);
    x+=(target-x)*(reduce.matches?1:.12);
    const n=Math.floor(w/(w<640?5:7));
    for (let i=0;i<n;i++) {
      const u=i/n;
      const base=.18+.7*Math.exp(-((u-x)**2)/.035);
      const length=h*(.04+base*(.55+.45*Math.cos(42*u-12*x))*(.8+.2*Math.cos(16*u)));
      g.fillStyle=Math.abs(u-x)<.022?'#d56a35':'#493526';
      g.fillRect(i*w/n,(h-length)/2,w<640?2:3,length);
    }
    if(Math.abs(target-x)>.0005) frame=requestAnimationFrame(draw);
  }
  function move(to) {target=to;cancelAnimationFrame(frame);draw()}
  wave.addEventListener('pointermove',e=>move(e.offsetX/wave.clientWidth));
  wave.addEventListener('pointerleave',()=>move(.43));
  new ResizeObserver(()=>move(target)).observe(wave);
}
