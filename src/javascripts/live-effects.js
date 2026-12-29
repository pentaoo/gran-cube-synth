const processorURL = new URL('./performance-processor.js?no-inline', import.meta.url);
const digital = ['repeat', 'crush', 'tape'];

function smooth(param, value, time, duration = .018) {
  param.cancelScheduledValues(time);
  param.setTargetAtTime(value, time, duration);
}

export function makeLiveEffects(ctx, source, output, getImpulse) {
  const input = ctx.createGain(), bypass = ctx.createGain(), mix = ctx.createGain();
  const dry = ctx.createGain(), lowpass = ctx.createBiquadFilter(), filtered = ctx.createGain();
  lowpass.frequency.value = 1400;
  lowpass.Q.value = 2;
  filtered.gain.value = 0;
  source.connect(input);
  input.connect(bypass).connect(mix);
  mix.connect(dry).connect(output);
  mix.connect(lowpass).connect(filtered).connect(output);

  let processor, echo, room;
  let previous = new Set();
  const graph = [input, bypass, mix, dry, lowpass, filtered];

  function makeEcho() {
    const send = ctx.createGain(), delay = ctx.createDelay(1), feedback = ctx.createGain();
    const tone = ctx.createBiquadFilter(), wet = ctx.createGain();
    send.gain.value = 0;
    tone.frequency.value = 2600;
    wet.gain.value = .63;
    mix.connect(send).connect(delay).connect(tone);
    tone.connect(feedback).connect(delay);
    tone.connect(wet).connect(output);
    graph.push(send, delay, tone, feedback, wet);
    return {send, delay, feedback};
  }

  function makeRoom() {
    const send = ctx.createGain(), reverb = ctx.createConvolver(), highpass = ctx.createBiquadFilter();
    send.gain.value = 0;
    reverb.buffer = getImpulse();
    highpass.type = 'highpass';
    highpass.frequency.value = 360;
    mix.connect(send).connect(reverb).connect(highpass).connect(output);
    graph.push(send, reverb, highpass);
    return send;
  }

  return {
    addProcessor() {
      processor = new AudioWorkletNode(ctx, 'gran-performance', {outputChannelCount:[2]});
      const processed = ctx.createGain();
      processed.gain.value = 0;
      input.connect(processor).connect(processed).connect(mix);
      graph.push(processor, processed);
      const start = ctx.currentTime + .015;
      smooth(bypass.gain, 0, start);
      smooth(processed.gain, 1, start);
      processor.onprocessorerror = () => {
        smooth(bypass.gain, 1, ctx.currentTime);
        smooth(processed.gain, 0, ctx.currentTime);
      };
    },
    setTempo(bpm) {
      if (echo && previous.has('echo')) smooth(echo.delay.delayTime, 45/bpm, ctx.currentTime, .075);
    },
    update(active, amount, bpm) {
      const now = ctx.currentTime, beat = 60 / bpm;
      const filterMix = active.has('filter') ? Math.sqrt(amount) : 0;
      if (filterMix) smooth(lowpass.frequency, 3900 * .11 ** amount, now, .045);
      smooth(dry.gain, 1 - filterMix, now);
      smooth(filtered.gain, filterMix, now);
      if (active.has('echo')) {
        echo ??= makeEcho();
        if (!previous.has('echo')) echo.delay.delayTime.setValueAtTime(beat * .75, now);
        smooth(echo.feedback.gain, .24 + .44 * amount, now);
      }
      if (echo) smooth(echo.send.gain, active.has('echo') ? .92 * amount : 0, now);
      if (active.has('room')) room ??= makeRoom();
      if (room) smooth(room.gain, active.has('room') ? amount : 0, now);
      if (digital.some(id => active.has(id) || previous.has(id))) {
        processor?.port.postMessage({
          beat,
          repeat:active.has('repeat') ? Math.sqrt(amount) : 0,
          crush:active.has('crush') ? amount : 0,
          tape:active.has('tape') && amount > 0 ? 1 : 0,
          brake:.32 + amount * 1.28,
        });
      }
      previous = new Set(active);
    },
    dispose() {
      source.disconnect(input);
      if (processor) {
        processor.onprocessorerror = null;
        processor.port.postMessage({dispose:true});
      }
      graph.forEach(node => node.disconnect());
    },
  };
}

export async function loadPerformanceProcessor(ctx) {
  await ctx.audioWorklet.addModule(processorURL);
}
