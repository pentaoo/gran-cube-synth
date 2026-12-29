import React from 'react';
import {modes} from '../modes';
import {stepsPerPhrase, tracks} from '../patterns';
import {Icon} from './ui-icons';

export function StageLabel({mode, displayMode, frame}) {
  return <div className="stage-label" role="status" aria-atomic="true">
    <h1>{modes[displayMode].name}</h1>
    <span className="bpm">
      <span className="meter" aria-hidden="true">
        {Array.from({length: stepsPerPhrase}, (_, n) => <i key={n} data-hit={frame?.step === n}/>)}
      </span>
      {frame?.bpm ?? modes[displayMode].bpm} BPM
      {displayMode !== mode && <span>→ {modes[mode].name}</span>}
    </span>
  </div>;
}

function describeChanges(rows, highlight) {
  const pending = rows.flatMap(({pending}, i) => pending ? [tracks[i]] : []);
  if (pending.length) return pending.join(' · ') + ' со следующего такта';
  if (!highlight.length) return '';
  if (highlight.every(event => event.row === 2 && event.note === 1)) {
    const label = highlight.length === 1 ? 'Бочка на шаге ' : 'Бочка на шагах ';
    return label + highlight.map(event => event.step + 1).join(' и ');
  }
  const changed = new Set(highlight.map(event => tracks[event.row]));
  return [...changed].join(' · ') + ' · новый рисунок';
}

export function CubeGuide({rows, highlight, showChanges}) {
  const feedback = showChanges && describeChanges(rows, highlight);
  return <p className="cube-guide" id="cube-guide">
    {feedback ? <strong className="change-note" role="status">{feedback}</strong> : <>
      <span><Icon name="drag" size={18}/>Тяните плитку, чтобы повернуть слой</span>
      <span><Icon name="tap" size={18}/>Нажмите на плитку для правки</span>
    </>}
  </p>;
}
