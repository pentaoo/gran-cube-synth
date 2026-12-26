import {firstStation,modes} from './modes.js';
import {drumHit, stepsPerPhrase} from './patterns.js';
import {createSequencer, automaticTurn, smoothstep} from './composition.js';
import {defaultTracks} from './instrument-settings.js';
import {makeEffectRack, makeReverbImpulse} from './effect-rack.js';
import {makeLiveEffects, loadPerformanceProcessor} from './live-effects.js';

const mixCurveSteps = 16;
const strongHit = velocity => Math.max(0, (velocity-.7)/.3);
// Linear gain below the knee. Leave headroom for coincident FX returns
// and for the first transient before the compressor has responded.
const ceiling = Float32Array.from({length:4097}, (_, i) => {
  const x = (i/2048-1)*1.7;
  return Math.abs(x) <= .63 ? x : Math.sign(x)*(.63+.24*Math.tanh((Math.abs(x)-.63)/.24));
});

// The transport and tile pulses both follow the audio output clock.
function presentationTime(ctx, when) {
  const timestamp = ctx.getOutputTimestamp?.();
  const output = timestamp?.performanceTime > 0
    ? timestamp.performanceTime + (when-timestamp.contextTime)*1000
    : performance.now() + (when-ctx.currentTime)*1000;
  return output + 6; // DynamicsCompressorNode lookahead, in ms
}

export class Instrument {
  constructor(ctx = new AudioContext()) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = .54;
    this.output = ctx.createWaveShaper();
    this.output.curve = ceiling;
    this.master.connect(ctx.createDynamicsCompressor()).connect(this.output).connect(ctx.destination);
    this.program = ctx.createGain();
    this.direct = ctx.createGain();
    this.program.connect(this.direct).connect(this.master);
    this.retiringEffects = new Map();
    this.noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate*.45), ctx.sampleRate);
    const samples = this.noise.getChannelData(0);
    for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
    this.lanes = Array.from({length:3}, () => {
      const gain = ctx.createGain();
      gain.connect(this.program);
      return gain;
    });
    this.currentBpm = modes[firstStation].bpm;
    this.timer = null;
    this.frames = new Set();
    this.mixes = new Set();
  }

  async openLiveEffects() {
    this.closeLiveEffects();
    const out = this.ctx.createGain();
    out.gain.value = 0;
    out.connect(this.master);
    const rack = makeLiveEffects(this.ctx, this.program, out,
      () => this.reverbImpulse ??= makeReverbImpulse(this.ctx));
    rack.out = out;
    this.liveEffects = rack;
    this.mixLiveEffects(rack, 1);
    const module = this.performanceModule ??= loadPerformanceProcessor(this.ctx);
    try {
      await module;
      if (this.liveEffects !== rack) return false;
      rack.addProcessor();
      return true;
    } catch {
      if (this.performanceModule === module) this.performanceModule = null;
      return false;
    }
  }

  mixLiveEffects(rack, level) {
    const now = this.ctx.currentTime;
    this.direct.gain.setTargetAtTime(1-level, now, .012);
    rack.out.gain.setTargetAtTime(level, now, .012);
  }

  closeLiveEffects() {
    const rack = this.liveEffects;
    if (!rack) return;
    this.mixLiveEffects(rack, 0);
    this.retiringEffects.set(rack, setTimeout(() => this.releaseLiveEffects(rack), 110));
    this.liveEffects = null;
  }

  releaseLiveEffects(rack) {
    clearTimeout(this.retiringEffects.get(rack));
    this.retiringEffects.delete(rack);
    rack.dispose();
    rack.out.disconnect();
  }

  updateLiveEffects(active, amount) {
    this.liveEffects?.update(active, amount, this.currentBpm);
  }

  async wake() {
    clearTimeout(this.idleTimer);
    await this.ctx.resume();
  }

  suspendIfIdle() {
    clearTimeout(this.idleTimer);
    if(this.timer!=null||this.mixes.size)return;
    this.idleTimer=setTimeout(()=>{
      if(this.timer==null&&!this.mixes.size&&this.ctx.state==='running'){
        void this.ctx.suspend().catch(()=>{});
      }
    },250);
  }

  mute(muted) {
    this.muted = muted;
    this.lanes.forEach((lane, i) => lane.gain.setTargetAtTime(muted[i] ? 0 : 1, this.ctx.currentTime, .015));
  }

  createMix(mode, {level = 1, playback = 'manual', tracks = defaultTracks[mode], monitor = false, onSound} = {}) {
    const ctx = this.ctx, preset = modes[mode];
    const trim = playback === 'generative' ? preset.generativeGain : 1;
    const outputs = this.lanes.map(lane => {
      const gain = ctx.createGain();
      gain.gain.value = level*trim;
      gain.connect(monitor?this.master:lane);
      return gain;
    });
    const levels = outputs.map(output => {
      const gain = ctx.createGain();
      gain.connect(output);
      return gain;
    });
    const getImpulse=()=>this.reverbImpulse??=makeReverbImpulse(ctx);
    const racks=levels.map(level=>makeEffectRack(ctx,level,getImpulse,mode==='dub'));
    const mix = {
      mode, trim, outputs, levels, racks, inputs:racks.map(rack=>rack.input), monitor, onSound,
      sources:new Set(), from:level, to:level, start:0, end:0,
    };
    this.applyTracks(mix,tracks);
    this.mixes.add(mix);
    return mix;
  }

  applyTracks(mix,tracks) {
    if(mix.tracks===tracks)return;
    mix.racks.forEach((rack,row)=>{
      const gain = mix.levels[row].gain;
      const value = (tracks[row].level ?? 100)/100;
      if (!mix.tracks) gain.value = value;
      else if (mix.tracks[row].level !== tracks[row].level) {
        gain.setTargetAtTime(value, this.ctx.currentTime, .015);
      }
      if(mix.tracks?.[row].effects!==tracks[row].effects){
        rack.update(tracks[row].effects,this.ctx.currentTime);
      }
    });
    mix.tracks=tracks;
  }

  updateTracks(mode,tracks) {
    this.mixes.forEach(mix=>{
      if(mix.mode===mode)this.applyTracks(mix,tracks);
    });
  }

  fade(mix, to, start, duration) {
    const position = mix.start === mix.end ? 1 : Math.max(0, Math.min(1, (start-mix.start)/(mix.end-mix.start)));
    const from = mix.from + (mix.to-mix.from)*smoothstep(position);
    for (const {gain} of mix.outputs) {
      gain.cancelScheduledValues(start);
      gain.setValueAtTime(from*mix.trim, start);
      for (let i=1; i<=mixCurveSteps; i++) {
        const progress = i/mixCurveSteps;
        gain.linearRampToValueAtTime((from+(to-from)*smoothstep(progress))*mix.trim, start+duration*progress);
      }
    }
    Object.assign(mix, {from, to, start, end:start+duration});
  }

  retire(mix, when) {
    clearTimeout(mix.cleanup);
    mix.cleanup = setTimeout(() => this.release(mix), Math.max(0, when-this.ctx.currentTime)*1000+40);
  }

  release(mix) {
    if (!this.mixes.delete(mix)) return;
    clearTimeout(mix.cleanup);
    mix.previewFrames?.forEach(clearTimeout);
    mix.sources.forEach(source => source.stop());
    mix.racks.forEach(rack=>rack.dispose());
    mix.levels.forEach(level=>level.disconnect());
    mix.outputs.forEach(output=>output.disconnect());
    if (this.previewMix === mix) this.previewMix = null;
    this.suspendIfIdle();
  }

  voice(mix, row, t, {attack, length, level, pan = 0, hold = 0, accent = 0, kick = false}, build) {
    const ctx = this.ctx, env = ctx.createGain(), sources = [], nodes = [env];
    const tone = (type, hz, output = env) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = hz;
      oscillator.connect(output);
      sources.push(oscillator);
      return oscillator;
    };
    const noise = output => {
      const source = ctx.createBufferSource();
      source.buffer = this.noise;
      source.connect(output);
      sources.push(source);
    };
    const filter = (type, hz, q = .7, output = env) => {
      const node = ctx.createBiquadFilter();
      node.type = type;
      node.frequency.value = Math.min(hz,ctx.sampleRate*.48);
      node.Q.value = q;
      node.connect(output);
      nodes.push(node);
      return node;
    };
    const gain = (value, output = env) => {
      const node = ctx.createGain();
      node.gain.value = value;
      node.connect(output);
      nodes.push(node);
      return node;
    };
    build({tone, noise, filter, gain, env});
    env.gain.setValueAtTime(.0001, t);
    const peak = Math.max(.0002, level);
    env.gain.exponentialRampToValueAtTime(peak, t+attack);
    if (hold) env.gain.linearRampToValueAtTime(peak*.42, t+hold);
    env.gain.exponentialRampToValueAtTime(.0001, t+length);
    if (pan) {
      const position = ctx.createStereoPanner();
      position.pan.value = pan;
      env.connect(position).connect(mix.inputs[row]);
      nodes.push(position);
    } else env.connect(mix.inputs[row]);
    let active = sources.length;
    for (const source of sources) {
      mix.sources.add(source);
      source.onended = () => {
        source.disconnect();
        mix.sources.delete(source);
        if (--active === 0) nodes.forEach(node => node.disconnect());
      };
      source.start(t);
      source.stop(t+length+.012);
    }

    const key = mix.parts?.[row]?.key;
    if (mix.onSound && key && mix.tracks[row].level !== 0 && (mix.monitor || !this.muted?.[row])) {
      const start = presentationTime(ctx, t);
      mix.onSound({key, row, mode:mix.mode, start, attack, length, level, accent, kick,
        source:mix.monitor ? 'preview' : 'playback'});
    }
  }

  drum(mix, hit, t, velocity) {
    const {kick, snare, hat} = modes[mix.mode].drums;
    const {pitch,brightness,decay}=mix.tracks[2].synth;
    const pitchRatio=2**(pitch/12),color=brightness/100,tail=decay/100;
    if (hit === 1) {
      const [startHz, endHz, length, level] = kick;
      this.voice(mix, 2, t, {attack:.004, length:length*tail, level:level*velocity, accent:strongHit(velocity), kick:true}, ({tone}) => {
        const oscillator = tone('sine', startHz*pitchRatio);
        oscillator.frequency.setValueAtTime(startHz*pitchRatio, t);
        oscillator.frequency.exponentialRampToValueAtTime(endHz*pitchRatio, t+Math.min(.115,length*tail*.62));
      });
    } else if (hit === 3 || hit === 5) {
      const [noiseHz, bodyHz, length, level] = snare, rim = hit === 5;
      this.voice(mix, 2, t, {
        attack:.002, length:(rim ? .063 : length)*tail, level:(rim ? level*.63 : level)*velocity,
        hold:!rim && mix.mode === 'wave' ? .12*tail : 0, pan:rim ? .30 : .22, accent:0,
      }, ({tone, noise, filter, gain}) => {
        noise(filter(rim ? 'bandpass' : 'highpass', noiseHz*color, rim ? 4 : .8));
        tone('triangle', bodyHz*(rim ? 2.7 : 1)*pitchRatio, gain(rim ? .29 : .17));
      });
    } else {
      const [hz, length, level] = hat, ride = hit === 6, open = hit === 4;
      this.voice(mix, 2, t, {
        attack:.003, length:(ride ? .23 : open ? .16 : length)*tail, level:level*velocity*(ride || open ? 1.15 : 1),
        pan:ride ? .38 : .29,
      }, ({noise, filter}) => noise(filter(ride ? 'bandpass' : 'highpass', hz*color, ride ? 2.25 : .72)));
    }
  }

  note(mix, row, step, t, duration, part, energy = null, cadence = false) {
    const n = part.steps[step];
    if (!n || !part.level) return;

    const preset = modes[mix.mode];
    const dynamics = energy == null ? 1 : [.66+.32*energy, .61+.33*energy, .65+.33*energy][row];
    const accent = energy == null || step % 2 === 0 ? 1 : .88;
    const velocity = part.level/100 * dynamics * accent;
    if (row === 2) {
      this.drum(mix, drumHit(n), t, velocity);
      return;
    }

    const semitone = part.pitches?.[step] ?? preset.scale[n-1];
    const hz = (row === 0 ? 261.626 : 65.406)*2**((semitone+part.octave*12)/12);
    const {wave,cutoff,attack:attackMs,decay}=mix.tracks[row].synth;
    const attack=attackMs/1000;
    if (row === 1) {
      const {tail,level} = preset.bass;
      const length=Math.max(attack+.05,duration*(cadence?3.1:tail)*decay/100);
      this.voice(mix, row, t, {attack,length,level:level*velocity,accent:step%2===0 ? strongHit(velocity)*.68 : 0},
        ({tone, filter, gain}) => {
          tone(wave, hz, filter('lowpass', cutoff));
          if (wave === 'sawtooth') tone('sine', hz, gain(.44));
        });
      return;
    }

    const {tail,layer,interval} = preset.lead;
    const length = Math.max(attack+.06, duration*(cadence ? 3.8 : tail)*decay/100);
    const color = cutoff * (energy == null ? 1 : .62+.38*energy);
    const level = wave === 'sawtooth' ? .17 : .21;
    this.voice(mix, row, t, {attack,length,level:level*velocity,pan:-.32}, ({tone, filter, gain}) => {
      const cutoff = filter('lowpass', color, mix.mode === 'boom' ? 1.15 : .7);
      cutoff.frequency.setTargetAtTime(color*.48, t+Math.min(.12,attack), .115);
      tone(wave, hz, cutoff);
      tone(interval ? 'sine' : wave, hz*2**(interval/12), gain(layer, cutoff)).detune.value = interval ? 3 : 8;
    });
  }

  chord(mix, event, t, duration, step) {
    const {wave, attack, tail, cut, level} = modes[mix.mode].keys;
    const {cutoff,decay}=mix.tracks[0].synth;
    const length = Math.max(attack+.12, duration*tail*decay/100);
    const color=cut*Math.sqrt(cutoff/modes[mix.mode].lead.cut);
    this.voice(mix, 0, t, {attack,length,level:level*event.velocity,pan:step%2 ? .26 : -.18},
      ({tone, filter, gain}) => {
        const bus = gain(.67, filter('lowpass', color));
        event.pitches.forEach((note,i) => {
          const oscillator = tone(wave, 130.813*2**(note/12), bus);
          oscillator.detune.value = i%2 ? 2.6 : -2.6;
        });
      });
  }

  preview(row, settings, tempo, mode, tracks, onStep, onSound) {
    if (this.timer != null) return;
    this.stopPreview();
    const mix = this.previewMix = this.createMix(mode,{tracks,monitor:true,onSound});
    mix.parts = {[row]:settings};
    const duration = 30/tempo, start = this.ctx.currentTime+.012;
    mix.previewFrames=new Set();
    settings.steps.forEach((_,step)=>{
      const at=start+step*duration;
      this.note(mix,row,step,at,duration,settings);
      if(onStep)this.queueFrame(step,at,onStep,mix.previewFrames);
    });
    if(onStep)this.queueFrame(-1,start+stepsPerPhrase*duration,onStep,mix.previewFrames);
    this.retire(mix, start+(stepsPerPhrase+8)*duration+2.6);
  }

  stopPreview() {
    if (!this.previewMix) return;
    this.endMix(this.previewMix);
    this.previewMix = null;
  }

  endMix(mix) {
    const now = this.ctx.currentTime;
    mix.previewFrames?.forEach(clearTimeout);
    mix.previewFrames?.clear();
    this.fade(mix, 0, now, .025);
    this.retire(mix, now+.025);
  }

  start(read, onFrame, perform, onSound) {
    this.stop();
    this.currentBpm = read().tempo;
    let when = this.ctx.currentTime+.045;
    const nextBar = createSequencer();
    let step = 0, bar;
    const advanceBar = (state, time) => {
      const {mode, tempo, tracks} = state;
      const arranged = nextBar(state);
      const {playback, parts} = arranged;
      const previous = bar;
      const genreChanged = previous && previous.mode !== mode;
      const playbackChanged = previous && previous.playback !== playback;
      const duration = 30/tempo, swing = modes[mode].swing ?? 0;
      const fromDuration = previous?.duration ?? duration;
      let mix = previous?.mix;
      if (!previous) mix = this.createMix(mode, {playback,tracks,onSound});
      if (genreChanged || playbackChanged) {
        const generativeTransition = genreChanged && playback === 'generative' && previous.playback === 'generative';
        const fadeTime = fromDuration*(generativeTransition ? 2 : .48);
        mix = this.createMix(mode, {level:0,playback,tracks,onSound});
        this.fade(previous.mix, 0, time, fadeTime);
        // Preserve the first kick on manual changes while the old tails fade.
        this.fade(mix, 1, time, generativeTransition ? fadeTime : .008);
        this.retire(previous.mix, time+fadeTime);
        if (generativeTransition && !arranged.cadence) {
          // A common C/G pickup lets the old timbre give way to the new one on the same beat.
          arranged.parts.slice(0,2).forEach((part, row) => {
            if (!previous.parts[row].steps.some(Boolean)) return;
            this.note(previous.mix, row, 0, time, fromDuration, {
              ...part, octave:previous.parts[row].octave, level:Math.min(part.level, previous.parts[row].level),
            }, arranged.energy[0]);
          });
        }
      }

      mix.parts = parts;
      return {
        ...arranged, mix, duration, fromDuration, swing,
        fromSwing:previous?.swing ?? swing,
      };
    };

    const display = frame => {
      if (this.currentBpm !== frame.bpm) this.liveEffects?.setTempo(frame.bpm);
      this.currentBpm = frame.bpm;
      onFrame?.(frame);
    };
    const schedule = () => {
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime, hidden = document.hidden;
      // Recover the clock after a stall without releasing a burst of overdue notes.
      if (when < now) when = now+.018;
      // In the foreground leave the upcoming phrase open to edits as long as possible.
      while (when < now + (hidden ? 1.15 : step === 0 ? .036 : .085)) {
        if (step === 0) bar = advanceBar(read(), when);
        const eased = smoothstep(step/(stepsPerPhrase-1));
        const duration = bar.fromDuration + (bar.duration-bar.fromDuration)*eased;
        const swing = bar.fromSwing + (bar.swing-bar.fromSwing)*eased;
        const time = when + duration*swing*(step%2);
        bar.parts.forEach((part, row) => this.note(bar.mix, row, step, time, duration, part, bar.energy?.[step], bar.cadence));
        bar.extras?.[step].forEach(event => {
          const offset = event.offset*duration*(step%2 ? 1-swing : 1+swing);
          if (event.hit) this.drum(bar.mix, event.hit, time+offset, event.velocity);
          else this.chord(bar.mix, event, time+offset, duration, step);
        });
        const {score, mode, phrases, nextPhrases, phrase, section, playback} = bar;
        this.queueFrame({
          step, score, mode, phrases, nextPhrases, phrase, section, playback,
          bar:bar.bar, bpm:Math.round(30/duration),
        }, time, display);
        // Only turn if the current score still belongs to this automatic bar.
        const turn = automaticTurn(read(), bar, step);
        if (turn) perform?.(turn);
        when += duration;
        step = (step+1)%stepsPerPhrase;
      }
    };
    const tick = () => {
      schedule();
      this.timer = setTimeout(tick,document.hidden?250:Math.max(12,(when-this.ctx.currentTime-.07)*1000));
    };
    this.onVisibility = () => {
      clearTimeout(this.timer);
      tick();
    };
    document.addEventListener('visibilitychange', this.onVisibility);
    tick();
  }

  queueFrame(frame, time, onFrame, pending=this.frames) {
    const scheduleFrame = () => {
      const id = setTimeout(() => {
        pending.delete(id);
        if (this.ctx.currentTime+.008 < time) scheduleFrame();
        else onFrame(frame);
      }, Math.max(this.ctx.state === 'running' ? 6 : 200, presentationTime(this.ctx,time)-performance.now()));
      pending.add(id);
    };
    scheduleFrame();
  }

  stop() {
    this.closeLiveEffects();
    clearTimeout(this.timer);
    this.timer = null;
    if (this.onVisibility) document.removeEventListener('visibilitychange', this.onVisibility);
    this.onVisibility = null;
    this.frames.forEach(clearTimeout);
    this.frames.clear();
    this.mixes.forEach(mix => this.endMix(mix));
    this.previewMix = null;
    this.suspendIfIdle();
  }

  dispose() {
    this.stop();
    this.retiringEffects.forEach((timer, rack) => this.releaseLiveEffects(rack));
    this.mixes.forEach(mix => this.release(mix));
    clearTimeout(this.idleTimer);
    void this.ctx.close();
  }
}
