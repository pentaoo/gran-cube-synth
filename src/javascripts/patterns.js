export const tracks = ['Мелодия','Бас','Барабаны'];
export const stepsPerPhrase = 8;
export const phraseCount = 3;

// Start with a mix. Shifting the same layout through all six IDs gives
// each pattern nine physical stickers across the whole cube.
const patternCount = 6;
const faceLayout = [0,1,2, 1,2,0, 3,4,5];
export const facePatterns = Array.from({length:patternCount}, (_,face) =>
  faceLayout.map(pattern=>(pattern+face)%patternCount)
);

export const initialScore = facePatterns[0].reduce((rows, pattern, index) => {
  const row = Math.floor(index / phraseCount);
  (rows[row] ??= []).push({row, col:index%phraseCount, key:'initial-'+index, pattern});
  return rows;
}, []);

export function partSettings(steps, patch) {
  return {
    level: patch?.level ?? 100,
    octave: patch?.octave ?? 0,
    steps,
  };
}

export function drumHit(note) {
  return note ? (note - 1) % 3 + 1 : 0;
}

// Coordinates of the detailed note miniature in the transport.
export function stepMarks(steps) {
  return steps.map((note, index) => ({
    x: (index + .5) / stepsPerPhrase,
    y: note ? .75 - (note - 1) * .1 : .81,
    note,
  }));
}
