import {modes} from './modes.js';
import {drumHit, phraseCount, stepsPerPhrase} from './patterns.js';
import {stationArrangements} from './station-arrangements.js';

export const compositionForm = [
  {id:'intro', label:'Вступление', bars:4, energy:.45, weights:[5,5,2,0]},
  {id:'develop', label:'Развитие', bars:8, energy:.78, weights:[4,2,5,2]},
  {id:'peak', label:'Кульминация', bars:4, energy:1, weights:[3,0,3,7]},
  {id:'bridge', label:'Бридж', bars:4, energy:.56, weights:[4,6,3,0]},
  {id:'outro', label:'Завершение', bars:4, energy:.32, weights:[6,5,1,0]},
];

// End each unlocked genre on a four-bar boundary near one minute.
export const genreBars = tempo => 4*Math.round(tempo/16);
const motifOrder = [0,1,0,2];

// Take a snapshot on each downbeat. A manual edit replaces only the phrase
// in its own row. Neither the sequencer nor the animation advances that row.
export function createSequencer(seed) {
  let composition, lastMode, bar = 0;
  return state => {
    const {mode, score, tempo} = state;
    const changed = lastMode != null && mode !== lastMode;
    const automatic = !state.locked && state.playback === 'generative';
    let phrases = state.phrases ?? score.map(() => state.phrase ?? 0);
    let arrangement;
    if (automatic) {
      const restart = !composition || changed;
      if (restart) {
        composition = createComposition(seed, genreBars(tempo));
        bar = 0;
      }
      arrangement = composition.next(score, mode, restart ? phrases[0] : undefined, changed);
      phrases = score.map(() => arrangement.phrase);
    } else {
      if (changed || composition) bar = 0;
      composition = null;
    }
    bar++;
    lastMode = mode;
    return {
      ...arrangement, score, mode, phrases, phrase:phrases[0], bar,
      nextPhrases:automatic ? score.map(() => composition.nextPhrase()) : phrases,
      parts:arrangement?.parts ?? score.map((row, i) => row[phrases[i]]),
      playback:automatic ? 'generative' : 'manual',
    };
  };
}

export function automaticTurn(state, bar, step) {
  if (state.locked || state.score !== bar.score || state.playback !== 'generative' || bar.playback !== 'generative'
      || state.mode !== bar.mode || step !== 6 || bar.bar % 4) return null;
  return bar.bar >= genreBars(state.tempo) ? 'genre' : 'layer';
}

export const smoothstep = value => value * value * (3 - 2 * value);

function randomSource(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2**32;
  };
}

function weightedChoice(weights, random) {
  let draw = random() * weights.reduce((sum, weight) => sum + weight, 0);
  return weights.findIndex(weight => (draw -= weight) < 0);
}

function nearestChordTone(pitch, chord) {
  const tones = chord.flatMap(tone => [tone-12,tone,tone+12]);
  return tones.reduce((nearest, tone) =>
    Math.abs(tone-pitch) < Math.abs(nearest-pitch) ? tone : nearest);
}

function phrasePart(part, row, {section, variant, cadence, pivot, scale, chord, nextChord}) {
  const source = part.steps.find(Boolean);
  if (!source) return row === 2 ? part : {...part, pitches:part.steps.map(()=>null)};

  let steps = part.steps.map((note, step) => {
    if (cadence) return step === 0 && row !== 2 ? source : 0;
    if (pivot && step < 2) return step === 0 ? (row === 2 ? 1 : source) : 0;
    if (row === 2) {
      if (section === 'outro' && step > 4) return 0;
      if (section === 'bridge' && step % 2 && drumHit(note) === 2) return 0;
      return note;
    }
    if (row === 1) return section === 'outro' && step % 2 ? 0 : note;
    if (variant === 1 && (step === 3 || step === 7)) return 0;
    if (variant === 2 && step === 7) return part.steps[0] || source;
    if (variant === 3 && !note && (step === 3 || step === 7)) return part.steps[step-1] || source;
    return note;
  });
  if (row === 2) return {...part, steps};
  if (!steps.some(Boolean)) steps = part.steps;

  const [root, ...voicing] = chord;
  const third = voicing.find(tone => [3,4].includes((tone-root+24)%12)) ?? root+3;
  const bassSteps = [root,root+7,root+12,root+(third-root+24)%12,nextChord[0]-1,root-5];
  const pitches = steps.map((note, step) => {
    if (!note) return null;
    if (cadence) return row === 0 ? 12 : 0;
    if (pivot && step === 0) return row === 0 ? 7 : 0;
    if (row === 1) return bassSteps[note-1];
    const pitch = scale[note-1];
    const chordTone = nearestChordTone(pitch, chord);
    return step % 2 === 0 && Math.abs(chordTone-pitch) <= 2 ? chordTone : pitch;
  });
  return {...part, steps, pitches};
}

function accompaniment(station, parts, chord, section, energy, {cadence, pivot, fill, answer}) {
  const [lead,, drums] = parts;
  const leadLevel = lead.steps.some(Boolean) ? lead.level/100 : 0;
  const drumLevel = drums.steps.some(Boolean) ? drums.level/100 : 0;
  const soft = section === 'outro' || section === 'bridge';
  return Array.from({length:stepsPerPhrase}, (_, step) => {
    const events = [];
    if (cadence || (pivot && step < 2)) return events;
    for (const subdivision of [0,1]) {
      const index = step*2+subdivision, offset = subdivision/2;
      const comp = Number((answer?station.answer:station.comp)[index]);
      if (leadLevel && comp && (!soft || comp >= 7) && (section!=='intro' || comp>=7 || answer)) {
        events.push({offset, pitches:chord.slice(1), velocity:leadLevel*comp/9*(.67+.33*energy[step])});
      }
      const extraHit = fill ? Number(station.fill[index]) : 0;
      const hit = extraHit || Number(station.percussion[index]);
      const allowed = !soft || (step < 4 && subdivision === 0);
      if (drumLevel && hit && allowed && (offset || drumHit(drums.steps[step]) !== hit)) {
        events.push({offset, hit, velocity:drumLevel*(extraHit ? .70 : .78)*(.65+.35*energy[step])});
      }
    }
    return events;
  });
}

export function createComposition(seed = Math.floor(Math.random() * 2**32), cycleLength = 24) {
  const random = randomSource(seed);
  const lengths=cycleLength<20?[2,cycleLength-12,4,2,4]:[4,cycleLength-16,4,4,4];
  let bar = 0, cycleBar = 0, anchor = 0, origin = 0, routeIndex = -1;
  let lastVariant = -1;
  const nextPhrase = () => (anchor + motifOrder[(bar-origin) % motifOrder.length]) % phraseCount;

  return {
    nextPhrase,
    next(score, mode, requestedPhrase, genreChanged = false) {
      if (requestedPhrase != null) {
        anchor = requestedPhrase;
        origin = bar;
      }
      const station = stationArrangements[mode];
      if (cycleBar === 0) {
        routeIndex = weightedChoice(station.routes.map((_, index) => index === routeIndex ? 0 : 1), random);
      }

      let sectionIndex = 0, sectionBar = cycleBar;
      while (sectionBar >= lengths[sectionIndex]) {
        sectionBar -= lengths[sectionIndex];
        sectionIndex++;
      }
      const section = compositionForm[sectionIndex];
      const localBar = sectionBar % motifOrder.length;
      const phrase = nextPhrase();
      const cadence = cycleBar === cycleLength-1;
      const stable = localBar === 0 || cadence;
      const variant = stable ? 0 : weightedChoice(
        section.weights.map((weight, i) => i === lastVariant ? 0 : weight), random);
      lastVariant = variant;

      const progression = station[section.id] ?? station.routes[routeIndex];
      const chord = station.chords[progression[localBar]];
      const nextChord = station.chords[progression[(localBar+1) % progression.length]];
      const previous = compositionForm[(sectionIndex + compositionForm.length - 1) % compositionForm.length];
      const energy = Array.from({length:stepsPerPhrase}, (_, step) => {
        const progress = (sectionBar + step/stepsPerPhrase) / lengths[sectionIndex];
        return previous.energy + (section.energy-previous.energy)*smoothstep(progress);
      });
      const pivot = genreChanged && !cadence;
      const parts = score.map((row, i) => phrasePart(row[phrase], i, {
        section:section.id, variant, cadence, pivot, chord, nextChord, scale:modes[mode].scale,
      }));
      const extras = accompaniment(station, parts, chord, section.id, energy, {
        cadence, pivot, answer:localBar%2===1, fill:localBar === 3 && section.id !== 'intro' && section.id !== 'outro',
      });

      bar++;
      cycleBar = (cycleBar+1) % cycleLength;
      return {parts, extras, phrase, section:section.id, energy, cadence};
    },
  };
}
