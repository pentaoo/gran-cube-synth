import test from 'node:test';
import assert from 'node:assert/strict';
import {automaticTurn, createSequencer, genreBars} from '../src/javascripts/composition.js';
import {defaultTracks} from '../src/javascripts/instrument-settings.js';
import {modes, stationFaces} from '../src/javascripts/modes.js';
import {Instrument} from '../src/javascripts/music.js';
import {facePatterns, partSettings} from '../src/javascripts/patterns.js';
import {stationPattern} from '../src/javascripts/station-arrangements.js';

function state(mode = 'boom') {
  const face = facePatterns[stationFaces.indexOf(mode)];
  const score = [0,1,2].map(row => [0,1,2].map(col =>
    partSettings(stationPattern(mode,row,face[3*row+col]))));
  return {mode, score, tempo:modes[mode].bpm, playback:'generative', locked:false, phrases:[0,0,0]};
}

test('locking any automatic bar preserves independent row choices until another edit', () => {
  const next = createSequencer(71);
  const live = state();
  const first = next(live);
  const second = next(live);
  assert.deepEqual(second.phrases, first.nextPhrases);
  live.locked = true;
  live.phrases = [1,1,2];
  const locked = next(live);
  assert.deepEqual(locked.parts, [live.score[0][1],live.score[1][1],live.score[2][2]]);
  const edited = {...locked.parts[2], steps:[1,0,3,0,1,3,3,0]};
  live.score = [live.score[0],live.score[1],[...live.score[2].slice(0,2),edited]];
  assert.notEqual(locked.parts[2], edited);
  for (let bar=0; bar<40; bar++) {
    const now = next(live);
    assert.equal(now.playback, 'manual');
    assert.equal(now.parts[2], edited);
    assert.deepEqual(now.parts.slice(0,2), locked.parts.slice(0,2));
    assert.equal(automaticTurn(live,now,6), null);
  }
});

test('automatic motion yields to a new score, a lock, or a pending genre change', () => {
  for (const mode of stationFaces) {
    const next = createSequencer(71);
    const live = state(mode);
    const bars = genreBars(live.tempo);
    for (let n=1; n<=bars; n++) {
      const bar = next(live);
      const expected = n===bars ? 'genre' : n%4===0 ? 'layer' : null;
      assert.equal(automaticTurn(live,bar,6), expected);
      assert.equal(automaticTurn(live,bar,7), null);
      assert.equal(automaticTurn({...live, locked:true},bar,6), null);
      assert.equal(automaticTurn({...live, mode:'other'},bar,6), null);
      assert.equal(automaticTurn({...live, score:[...live.score]},bar,6), null);
    }
  }
});

// A small connection graph catches routing regressions without browser globals.
function graph() {
  const nodes = [];
  const param = () => ({
    value:1, cancelScheduledValues(){},
    setTargetAtTime(value){ this.value=value; },
    setValueAtTime(value){ this.value=value; },
  });
  function node() {
    const output = {
      connections:new Set(), gain:param(), frequency:param(), Q:param(), pan:param(), delayTime:param(),
      connect(to){ this.connections.add(to); return to; },
      disconnect(to){ if(to)this.connections.delete(to); else this.connections.clear(); },
    };
    nodes.push(output);
    return output;
  }
  const ctx = {
    currentTime:0, sampleRate:8000, destination:node(), close(){},
    createBuffer:(_,length)=>({getChannelData:()=>new Float32Array(length)}),
    createGain:node, createDynamicsCompressor:node, createWaveShaper:node,
    createDelay:node, createBiquadFilter:node, createStereoPanner:node, createConvolver:node,
  };
  return {nodes, ctx};
}

test('the three strips keep separate sends, levels and solo gates and release all rack nodes', () => {
  const {ctx,nodes} = graph();
  const synth = new Instrument(ctx);
  const start = nodes.length;
  const mix = synth.createMix('boom');
  assert.deepEqual(mix.inputs.map(input=>input.connections.size), [2,1,3]);
  for (let i=0; i<3; i++) {
    assert.ok(mix.inputs[i].connections.has(mix.levels[i]));
    assert.deepEqual([...mix.levels[i].connections],[mix.outputs[i]]);
    assert.deepEqual([...mix.outputs[i].connections],[synth.lanes[i]]);
  }
  synth.mute([true,true,false]);
  assert.deepEqual(synth.lanes.map(lane=>lane.gain.value),[0,0,1]);
  const [lead,bass,drums] = defaultTracks.boom;
  synth.updateTracks('boom',[lead,bass,{...drums,level:43,effects:[]}]);
  assert.deepEqual(mix.levels.map(node=>node.gain.value), [1,1,.43]);
  assert.equal([...mix.inputs[0].connections][1].gain.value,1);
  assert.ok([...mix.inputs[2].connections].slice(1).every(node=>node.gain.value===0));
  synth.release(mix);
  assert.ok(nodes.slice(start).every(node=>node.connections.size===0));
  synth.dispose();
});

test('unavailable worklet leaves the analog FX path usable and closing restores a single direct path', async () => {
  const {ctx,nodes} = graph();
  const synth = new Instrument(ctx);
  const start = nodes.length;
  assert.equal(await synth.openLiveEffects(),false);
  synth.updateLiveEffects(new Set(['echo','filter','room']),.7);
  synth.updateLiveEffects(new Set(),0);
  synth.closeLiveEffects();
  assert.equal(synth.direct.gain.value,1);
  synth.dispose();
  assert.deepEqual([...synth.program.connections],[synth.direct]);
  assert.ok(nodes.slice(start).every(node=>node.connections.size===0));
  assert.equal(synth.retiringEffects.size,0);
});

test('closing the panel while the worklet loads cannot reconnect a stale graph', async () => {
  const {ctx} = graph();
  const {promise,resolve} = Promise.withResolvers();
  ctx.audioWorklet = {addModule:()=>promise};
  const synth = new Instrument(ctx);
  const pending = synth.openLiveEffects();
  synth.closeLiveEffects();
  resolve();
  assert.equal(await pending,false);
  assert.equal(synth.liveEffects,null);
  synth.dispose();
  assert.deepEqual([...synth.program.connections],[synth.direct]);
});
