import React from 'react';
import {phraseMarkPaths} from '../phrase-marks';

const icons={
  fx:'M3 8v8m4.5-12v16M12 6v12m4.5-15v18M21 9v6',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  contract:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
  'arrow-left':'M20 12H4m7-7-7 7 7 7',
  'arrow-right':'M4 12h16m-7-7 7 7-7 7',
  'arrow-up':'M12 20V4m-7 7 7-7 7 7',
  'arrow-down':'M12 4v16m-7-7 7 7 7-7',
  drag:'M3 12h18m-4-4 4 4-4 4M7 8l-4 4 4 4M12 3v18m-3-15 3-3 3 3M9 18l3 3 3-3',
  tap:'M8 10a5 5 0 1 1 9-3M6 14l3.5 2V7a1.5 1.5 0 0 1 3 0v6-2.2l5.6 1.4a2 2 0 0 1 1.5 2.2l-.6 4.2A2.8 2.8 0 0 1 16.2 21h-5.6a3 3 0 0 1-2.2-1l-4-4a1.4 1.4 0 0 1 1.6-2Z',
  filter:'M3 7h8c3 0 3 10 7 10h3 M3 11h6',
  echo:'M4 5v14m5-12v10m5-8v6m5-5v4',
  room:'M3 18V8l9-4 9 4v10 M6 18v-6l6-3 6 3v6 M9 18v-3h6v3',
  repeat:'M6 7h12l-3-3m3 3-3 3 M18 17H6l3 3m-3-3 3-3 M12 9v6',
  crush:'M3 15h4V8h5v8h5v-6h4',
  tape:'M3 6h18v12H3z M9 12a.6.6 0 1 0-1.2 0 .6.6 0 1 0 1.2 0m7.2 0a.6.6 0 1 0-1.2 0 .6.6 0 1 0 1.2 0 M9 12h6',

  pause:'M8 5v14 M16 5v14',lock:'M6 10h12v10H6z M9 10V7a3 3 0 0 1 6 0v3',
  unlock:'M6 10h12v10H6z M9 10V7a3 3 0 0 1 5.8-1',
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
