import {useRef, useState} from 'react';
import {firstStation, modes} from '../modes.js';
import {initialScore} from '../patterns.js';
import {cellPart, openingPhrases, patternKey, selectPhrase} from '../performance-state.js';
import {defaultTracks} from '../instrument-settings.js';
import {stationPattern} from '../station-arrangements.js';

function arrange({grid, mode, parts, patterns}) {
  return grid.map(row => row.map(cell => cellPart(cell, mode, parts, patterns)));
}

function initialState() {
  const state = {
    grid: initialScore, mode: firstStation, tempo: modes[firstStation].bpm,
    tracks: defaultTracks[firstStation], parts: {}, patterns: {}, instruments: {},
    locked: true, playback: 'manual', phrases: openingPhrases,
  };
  return {...state, score: arrange(state)};
}

export function useScore() {
  const [state, setState] = useState(initialState);
  const latest = useRef(state);
  const read = () => latest.current;

  // A turn can finish just before a downbeat. Publish the same immutable
  // snapshot to the sequencer immediately and to React for its next render.
  function publish(next) {
    latest.current = next;
    setState(next);
  }

  function update(patch) {
    const next = {...read(), ...patch};
    // Automatic turns compare the score by identity. Keep it through mode
    // switches between manual and generative playback and track edits.
    if (patch.grid || patch.parts || patch.patterns) next.score = arrange(next);
    publish(next);
  }

  function setFace(grid, mode) {
    update({grid, mode, tempo: modes[mode].bpm, tracks: read().instruments[mode] ?? defaultTracks[mode]});
  }

  function pin(frame) {
    const {locked, phrases} = read();
    if (!locked) update({locked: true, playback: 'manual', phrases: frame?.phrases ?? phrases});
  }

  function toggleMode(frame) {
    if (read().locked) update({locked: false, playback: 'generative'});
    else pin(frame);
  }

  function choosePhrase({row, col}, edits = {}) {
    update({...edits, phrases: selectPhrase(read().phrases, row, col)});
  }

  function changePart(cell, patch) {
    const {mode, parts} = read();
    const key = patternKey(mode, cell);
    choosePhrase(cell, {parts: {...parts, [key]: {...parts[key], ...patch}}});
  }

  function changeStep(cell, index, note) {
    const {mode, patterns} = read();
    const key = patternKey(mode, cell);
    const source = patterns[key] ?? stationPattern(mode, cell.row, cell.pattern);
    choosePhrase(cell, {patterns: {...patterns, [key]: source.map((step, i) => i === index ? note : step)}});
  }

  function changeTrack(row, change) {
    const {mode, tracks, instruments} = read();
    const next = tracks.map((track, i) => i === row ? change(track) : track);
    update({tracks: next, instruments: {...instruments, [mode]: next}});
  }

  function reset() {
    publish(initialState());
  }

  return [state, {read, setFace, pin, toggleMode, choosePhrase, changePart, changeStep, changeTrack, reset}];
}
