import {firstStation,modes} from './modes.js';
import {drumHit, phraseCount, stepsPerPhrase} from './patterns.js';
import {createComposition, genreBars, smoothstep} from './composition.js';
import {defaultTracks} from './instrument-settings.js';
import {makeEffectRack, makeReverbImpulse} from './effect-rack.js';
import {makeLiveEffects, loadPerformanceProcessor} from './live-effects.js';

const mixCurveSteps = 16;
const strongHit = velocity => Math.max(0, (velocity-.7)/.3);

export class Instrument {
  constructor() {
    const ctx = this.ctx = new AudioContext();
    this.master = ctx.createGain();
    this.master.gain.value = .54;
    this.master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
    this.program = ctx.createGain();
    this.program.connect(this.master);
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
    const rack = makeLiveEffects(this.ctx, this.program, this.master,
      () => this.reverbImpulse ??= makeReverbImpulse(this.ctx));
    this.program.disconnect(this.master);
    this.liveEffects = rack;
    try {
      this.performanceModule ??= loadPerformanceProcessor(this.ctx);
      await this.performanceModule;
      if (this.liveEffects !== rack) return false;
      rack.addProcessor();
      return true;
    } catch {
      this.performanceModule = null;
      return false;
    }
  }

  closeLiveEffects() {
    if (!this.liveEffects) return;
    this.liveEffects.dispose();
    this.liveEffects = null;
    this.program.connect(this.master);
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
    const getImpulse=()=>this.reverbImpulse??=makeReverbImpulse(ctx);
    const racks=outputs.map(output=>makeEffectRack(ctx,output,getImpulse,mode==='dub'));
    const mix = {
      mode, trim, outputs, racks, inputs:racks.map(rack=>rack.input), monitor, onSound,
      sources:new Set(), from:level, to:level, start:0, end:0,
    };
    this.applyTracks(mix,tracks);
    this.mixes.add(mix);
    return mix;
  }

  applyTracks(mix,tracks) {
    if(mix.tracks===tracks)return;
    mix.racks.forEach((rack,row)=>{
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
    mix.outputs.forEach(output=>output.disconnect());
    if (this.previewMix === mix) this.previewMix = null;
    this.suspendIfIdle();
  }

  voice(mix, row, t, {attack, length, level, pan = 0, hold = 0, accent = 0}, build) {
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
    if (mix.onSound && key && (mix.monitor || !this.muted?.[row])) {
      // Map the scheduled audio onset to the same clock used by requestAnimationFrame.
      const output = ctx.getOutputTimestamp?.();
      const start = output?.performanceTime > 0
        ? output.performanceTime + (t-output.contextTime)*1000
        : performance.now() + (t-ctx.currentTime)*1000;
      mix.onSound({key, mode:mix.mode, start, attack, length, level, accent,
        source:mix.monitor ? 'preview' : 'playback'});
    }
  }

  drum(mix, hit, t, velocity) {
    const {kick, snare, hat} = modes[mix.mode].drums;
    const {pitch,brightness,decay}=mix.tracks[2].synth;
    const pitchRatio=2**(pitch/12),color=brightness/100,tail=decay/100;
    if (hit === 1) {
      const [startHz, endHz, length, level] = kick;
      this.voice(mix, 2, t, {attack:.004, length:length*tail, level:level*velocity, accent:strongHit(velocity)}, ({tone}) => {
        const oscillator = tone('sine', startHz*pitchRatio);
        oscillator.frequency.setValueAtTime(startHz*pitchRatio, t);
        oscillator.frequency.exponentialRampToValueAtTime(endHz*pitchRatio, t+Math.min(.115,length*tail*.62));
      });
    } else if (hit === 3 || hit === 5) {
      const [noiseHz, bodyHz, length, level] = snare, rim = hit === 5;
      this.voice(mix, 2, t, {
        attack:.002, length:(rim ? .063 : length)*tail, level:(rim ? level*.63 : level)*velocity,
        hold:!rim && mix.mode === 'wave' ? .12*tail : 0, pan:rim ? -.19 : 0, accent:rim ? 0 : strongHit(velocity)*.8,
      }, ({tone, noise, filter, gain}) => {
        noise(filter(rim ? 'bandpass' : 'highpass', noiseHz*color, rim ? 4 : .8));
        tone('triangle', bodyHz*(rim ? 2.7 : 1)*pitchRatio, gain(rim ? .29 : .17));
      });
    } else {
      const [hz, length, level] = hat, ride = hit === 6, open = hit === 4;
      this.voice(mix, 2, t, {
        attack:.003, length:(ride ? .23 : open ? .16 : length)*tail, level:level*velocity*(ride || open ? 1.15 : 1),
        pan:ride ? .28 : -.23,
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
    this.voice(mix, row, t, {attack,length,level:level*velocity,pan:-.10}, ({tone, filter, gain}) => {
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
    let step = 0, bar, composition, barsOnFace=0, lastDisplay;
    const advanceBar = (state, time) => {
      const {score, mode, tempo, playback, tracks} = state;
      this.currentBpm = tempo;
      const previous = bar;
      const genreChanged = previous && previous.mode !== mode;
      const playbackChanged = previous && previous.playback !== playback;
      const requested = this.requestedPhrase;
      this.requestedPhrase = null;
      let phrase = requested ?? (previous ? (previous.phrase+1)%phraseCount : state.phrase);
      let arranged;
      if (playback === 'generative') {
        if (!composition || genreChanged) {
          composition = createComposition(undefined,genreBars(tempo));
          barsOnFace=0;
          arranged = composition.next(score, mode, phrase, genreChanged);
        } else {
          arranged = composition.next(score, mode, requested, genreChanged);
        }
        phrase = arranged.phrase;
        barsOnFace++;
      } else {
        composition = null;
      }

      const duration = 30/tempo, swing = modes[mode].swing ?? 0;
      const fromDuration = previous?.duration ?? duration;
      let mix = previous?.mix;
      if (!previous) mix = this.createMix(mode, {playback,tracks,onSound});
      if (genreChanged || playbackChanged) {
        const generativeTransition = genreChanged && playback === 'generative' && previous.playback === 'generative';
        const fadeTime = fromDuration*(generativeTransition ? 2 : .48);
        mix = this.createMix(mode, {level:0,playback,tracks,onSound});
        this.fade(previous.mix, 0, time, fadeTime);
        this.fade(mix, 1, time, fadeTime);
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

      const parts = arranged?.parts ?? score.map(row => row[phrase]);
      mix.parts = parts;
      return {
        score, mode, playback, phrase, mix, duration, fromDuration, swing,
        fromSwing:previous?.swing ?? swing,
        parts,
        section:arranged?.section, energy:arranged?.energy, cadence:arranged?.cadence, extras:arranged?.extras,
      };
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
        // Start one mechanical motion two eighth notes before the next downbeat.
        if(perform && step===6 && barsOnFace%4===0){
          const changeGenre=!read().locked && barsOnFace>=genreBars(modes[bar.mode].bpm);
          perform(changeGenre?'genre':'layer');
        }
        if (step===0 && lastDisplay!==bar.mode) {
          lastDisplay=bar.mode;
          this.queueFrame({
            step, score:bar.score, mode:bar.mode, phrase:bar.phrase, section:bar.section, playback:bar.playback,
          }, time, onFrame);
        }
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
      }, Math.max(this.ctx.state === 'running' ? 16 : 200, (time-this.ctx.currentTime)*1000));
      pending.add(id);
    };
    scheduleFrame();
  }

  jump(phrase) { this.requestedPhrase = phrase; }

  stop() {
    this.closeLiveEffects();
    clearTimeout(this.timer);
    this.timer = null;
    if (this.onVisibility) document.removeEventListener('visibilitychange', this.onVisibility);
    this.onVisibility = null;
    this.requestedPhrase = null;
    this.frames.forEach(clearTimeout);
    this.frames.clear();
    this.mixes.forEach(mix => this.endMix(mix));
    this.previewMix = null;
    this.suspendIfIdle();
  }

  dispose() {
    this.stop();
    this.mixes.forEach(mix => this.release(mix));
    clearTimeout(this.idleTimer);
    void this.ctx.close();
  }
}
