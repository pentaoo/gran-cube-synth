import test from 'node:test';
import assert from 'node:assert/strict';
import {createRadio, radioForm} from '../src/radio.js';
import {firstStation, modes, stationFaces} from '../src/modes.js';
import {facePatterns, partSettings} from '../src/patterns.js';
import {stationPattern} from '../src/station-arrangements.js';

const score = Object.fromEntries(stationFaces.map((mode,face) => [mode, [0,1,2].map(row => [0,1,2].map(col =>
  partSettings(Object.freeze([...stationPattern(mode,row,facePatterns[face][row*3+col])]))
))]));
const cycle = (seed, mode = firstStation) => {
  const radio = createRadio(seed);
  return Array.from({length:24}, () => radio.next(score[mode], mode));
};

test('a cycle returns to the main motif and resolves before repeating', () => {
  const radio = createRadio(7);
  const bars = Array.from({length:25}, () => radio.next(score[firstStation], firstStation));
  assert.deepEqual(bars.map(bar => bar.section), [
    ...radioForm.flatMap(({id,bars}) => Array(bars).fill(id)), 'intro',
  ]);
  assert.deepEqual(bars.slice(0,4).map(bar => bar.phrase), [0,1,0,2]);
  assert.equal(bars[24].phrase, bars[0].phrase);
  assert.deepEqual(bars[23].parts.slice(0,2).map(part => part.pitches[0]), [12,0]);
  assert.ok(bars[23].parts.every(part => part.steps.slice(1).every(note => note === 0)));
  assert.ok(bars[23].extras.every(events=>events.length===0));
  const energies = bars.flatMap(bar => bar.energy);
  assert.ok(Math.max(...energies) > .99);
  assert.ok(energies.every((energy, i) => i === 0 || Math.abs(energy-energies[i-1]) < .03));
});

test('the seed changes the variations while leaving the shape and score intact', () => {
  const source = JSON.stringify(score);
  for (const mode of Object.keys(modes)) {
    const first = cycle(946, mode), next = cycle(1247, mode);
    assert.deepEqual(first, cycle(946, mode));
    assert.deepEqual(first.map(bar => bar.section), next.map(bar => bar.section));
    assert.notDeepEqual(first.map(bar => bar.parts), next.map(bar => bar.parts));
    assert.ok(first.every(bar => bar.parts.every(part => part.steps.length === 8)));
    assert.ok(first.every(bar => bar.parts.slice(0,2).every(part =>
      part.steps.every((note, i) => note ? Number.isFinite(part.pitches[i]) : part.pitches[i] === null)
    )));
  }
  assert.equal(JSON.stringify(score), source);
});

test('a new genre and selected motif keep the radio at its current phase', () => {
  const radio = createRadio(19);
  for (let i=0; i<10; i++) radio.next(score[firstStation], firstStation);
  const bar = radio.next(score.ambient, 'ambient', 2, true);
  assert.equal(bar.section, 'develop');
  assert.equal(bar.phrase, 2);
  assert.deepEqual(bar.parts.slice(0,2).map(part => part.pitches.slice(0,2)), [[7,null],[0,null]]);
  assert.ok(bar.extras.slice(0,2).every(events=>events.length===0));
  assert.equal(radio.next(score.ambient, 'ambient').phrase, 0);
});

test('a handoff never adds notes to completely empty patterns or raises zero gain', () => {
  const emptyScore = score.wave.map((row, i) => row.map(part =>
    i === 0 ? {...part, steps:Array(8).fill(0)} : {...part, level:0}
  ));
  const radio = createRadio(119);
  for (let i=0; i<25; i++) {
    const bar = radio.next(emptyScore, 'wave', undefined, true);
    assert.ok(bar.parts[0].steps.every(note => note === 0));
    assert.ok(bar.parts[0].pitches.every(pitch => pitch === null));
    assert.ok(bar.parts.slice(1).every(part => part.level === 0));
    assert.ok(bar.extras.every(events=>events.length===0));
  }
});

test('every station has separate melodies, bass lines and drum grooves', () => {
  for (const row of [0,1,2]) {
    const libraries = stationFaces.map(mode =>
      Array.from({length:6}, (_, i)=>stationPattern(mode,row,i).join('')));
    assert.equal(new Set(libraries.map(parts=>parts.join(','))).size,6);
    assert.ok(libraries.every(parts=>new Set(parts).size===6 && parts.every(part=>part.length===8)));
  }
  const dance = cycle(2480,'house');
  const mainBeat = dance[12].parts[2].steps;
  assert.deepEqual(mainBeat.filter((_,i)=>i%2===0),[1,1,1,1]);
  assert.ok(dance[12].extras.flat().some(({hit})=>hit===3));
  assert.ok(dance[12].extras.flat().some(({pitches})=>pitches?.length===4));
  assert.equal(new Set(stationFaces.map(mode=>modes[mode].bpm)).size,6);
});
