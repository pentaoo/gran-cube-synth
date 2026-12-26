import {partSettings} from './patterns.js';
import {stationPattern} from './station-arrangements.js';

// A sticker can move to another instrument or share its glyph with another sticker.
export const patternKey=(mode,cell)=>[mode,cell.row,cell.key].join(':');

export function cellPart(cell,mode,patches,patterns){
  const {row,pattern,key}=cell;
  const id=patternKey(mode,cell);
  return {...partSettings(patterns[id]??stationPattern(mode,row,pattern),patches[id]),key,pattern};
}

export const openingPhrases=[0,0,0];
export const soloMask=solo=>openingPhrases.map((_,row)=>solo!==null&&row!==solo);
export function selectPhrase(phrases,row,col){
  return phrases.map((value,i)=>i===row?col:value);
}

export function rowState(row,score,phrases,frame,manual){
  const col=frame?.phrases[row]??phrases[row];
  const current=frame?.score[row][col]??score[row][col];
  const nextCol=manual?phrases[row]:(frame?.nextPhrases?.[row]??col);
  const next=score[row][nextCol];
  const pending=Boolean(frame)&&(col!==nextCol||current.key!==next.key||
    current.level!==next.level||current.octave!==next.octave||
    current.steps.some((v,i)=>v!==next.steps[i]));
  return {col,current,nextCol,next,pending};
}

export function changes(before,after){
  if(!before||!after||before.mode!==after.mode||after.playback!=='manual')return [];
  return after.phrases.flatMap((col,row)=>{
    const old=before.score[row][before.phrases[row]].steps;
    return after.score[row][col].steps.flatMap((note,i)=>
      note===old[i]?[]:[{row,step:i,note}]);
  });
}
