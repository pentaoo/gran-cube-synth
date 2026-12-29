class PerformanceProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.history = [new Float32Array(sampleRate * 2), new Float32Array(sampleRate * 2)];
    this.loop = [new Float32Array(sampleRate / 2), new Float32Array(sampleRate / 2)];
    this.write = 0;
    this.loopLength = this.loopPhase = 0;
    this.tapeHead = this.tapeAge = 0;
    this.repeatMix = this.tapeMix = this.crushMix = 0;
    this.repeat = this.tape = this.crush = 0;
    this.hold = this.left = this.right = 0;
    this.brakeSamples = sampleRate * .6;
    this.port.onmessage = ({data}) => {
      if (data.dispose) {
        this.disposed = true;
        this.port.close();
      } else {
        this.update(data);
      }
    };
  }

  update({repeat, tape, crush, beat, brake}) {
    const length = this.history[0].length;
    if (repeat && !this.repeat) {
      this.loopLength = Math.min(this.loop[0].length, Math.round(beat * sampleRate / 4));
      for (let channel = 0; channel < 2; channel++) {
        const start = (length + this.write - this.loopLength) % length;
        const end = start + this.loopLength;
        this.loop[channel].set(this.history[channel].subarray(start, end));
        if (end > length) this.loop[channel].set(this.history[channel].subarray(0, end - length), length - start);
      }
      this.loopPhase = 0;
    }
    if (tape && !this.tape) {
      this.tapeHead = this.write;
      this.tapeAge = 0;
      this.brakeSamples = sampleRate * beat * brake;
    }
    this.repeat = repeat;
    this.tape = tape;
    this.crush = crush;
  }

  process(inputs, outputs) {
    if (this.disposed) return false;
    const [input] = inputs;
    const [[outLeft, outRight]] = outputs;
    const sourceLeft = input[0], sourceRight = input[1] ?? sourceLeft;
    const [leftHistory, rightHistory] = this.history;
    const [leftLoop, rightLoop] = this.loop;
    const length = leftHistory.length;
    const smoothing = 1 - Math.exp(-1 / (sampleRate * .008));
    const edge = sampleRate * .003;
    const steps = 2 ** (11 - 8 * this.crush);
    const crushTarget = Math.min(1, this.crush * 3);
    const holdSamples = 1 + Math.round(13 * this.crush);
    for (let i = 0; i < outLeft.length; i++) {
      let left = leftHistory[this.write] = sourceLeft?.[i] ?? 0;
      let right = rightHistory[this.write] = sourceRight?.[i] ?? 0;
      this.repeatMix += (this.repeat - this.repeatMix) * smoothing;
      this.tapeMix += (this.tape - this.tapeMix) * smoothing;
      this.crushMix += (crushTarget - this.crushMix) * smoothing;
      if (this.repeatMix > .0001 && this.loopLength) {
        const phase = this.loopPhase;
        const fade = Math.min(1, phase / edge, (this.loopLength - phase) / edge);
        left += (leftLoop[phase] * fade - left) * this.repeatMix;
        right += (rightLoop[phase] * fade - right) * this.repeatMix;
        this.loopPhase = (phase + 1) % this.loopLength;
      }
      if (this.tapeMix > .0001) {
        const progress = Math.min(1, this.tapeAge++ / this.brakeSamples);
        const speed = (1 - progress) ** 2;
        const index = Math.floor(this.tapeHead), next = (index + 1) % length, fraction = this.tapeHead - index;
        const gain = Math.min(1, speed * 7);
        const tapeLeft = (leftHistory[index] + (leftHistory[next] - leftHistory[index]) * fraction) * gain;
        const tapeRight = (rightHistory[index] + (rightHistory[next] - rightHistory[index]) * fraction) * gain;
        left += (tapeLeft - left) * this.tapeMix;
        right += (tapeRight - right) * this.tapeMix;
        this.tapeHead = (this.tapeHead + speed) % length;
      }
      if (this.crushMix > .0001) {
        if (this.hold-- <= 0) {
          this.left = Math.round(left * steps) / steps;
          this.right = Math.round(right * steps) / steps;
          this.hold = holdSamples - 1;
        }
        left += (this.left - left) * this.crushMix;
        right += (this.right - right) * this.crushMix;
      }
      outLeft[i] = left;
      outRight[i] = right;
      this.write = (this.write + 1) % length;
    }
    return true;
  }
}

registerProcessor('gran-performance', PerformanceProcessor);
