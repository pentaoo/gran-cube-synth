import React from 'react';
import {phraseMarkPaths} from './phrase-marks';

const icons={
  shuffle:'M3 6h3c5 0 6 12 11 12h4m-4-4 4 4-4 4 M3 18h3c2.5 0 4-3.2 5-5 M13 8c1-1.4 2-2 4-2h4m-4-4 4 4-4 4',
  undo:'M9 4 4 9l5 5 M5 9h9a6 6 0 0 1 0 12',
  play:'m8 5 11 7-11 7z',stop:'M6 6h12v12H6z',plus:'M5 12h14 M12 5v14',minus:'M5 12h14',
  close:'m6 6 12 12m0-12L6 18',help:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m-2.5 6a2.5 2.5 0 1 1 4.06 1.95c-1.08.87-1.56 1.04-1.56 2.55m0 3h.01',
  sound:'m3 10 4 0 5-5v14l-5-5H3z M16 8a6 6 0 0 1 0 8',mute:'M5 5l14 14 M3 10h4l5-5v8 M12 16v3l-5-5H3z',
  left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',up:'m6 14 6-6 6 6',down:'m6 10 6 6 6-6'
};
export function Icon({name,size=18}){return <svg width={size} height={size} viewBox="0 0 24 24" fill={['play','stop'].includes(name)?'currentColor':'none'} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;}
export function PhraseMark({pattern}) {
  const {stroke,fill} = phraseMarkPaths[pattern];
  return <svg className="engraving-symbol" viewBox="0 0 48 48" aria-hidden="true">
    {stroke&&<path d={stroke} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>}
    {fill&&<path d={fill} fill="currentColor"/>}
  </svg>;
}
