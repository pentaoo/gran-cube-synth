import React from 'react';
import {tracks,drumHit} from '../patterns';
import {PhraseMark} from './ui-icons';

export function Voices({rows,highlight,step,solo,onSolo,onEdit,playing,busy}){
  return <section className="voices" aria-label="Голоса и активные фразы">
    {rows.map(({current,col,pending,nextCol,next},row)=>
      <div key={row} className="voice" data-quiet={solo!==null&&solo!==row} data-pending={pending}>
        <button type="button" className="voice-edit" disabled={busy} onClick={()=>onEdit(row)}
          aria-label={tracks[row]+', фраза '+(col+1)+'. Открыть редактор'}>
          <span className="row-title">{tracks[row]} <b>{!pending||col!==nextCol?'0'+(col+1):null}</b>
            {pending ? <span className="waiting" aria-label="Со следующего такта">→ <PhraseMark pattern={next.pattern}/>0{nextCol+1}</span>
              : <PhraseMark pattern={current.pattern}/>}
          </span>
          <span className="sequence" aria-hidden="true">
            {current.steps.map((note,i)=><i key={i} data-change={highlight.some(e=>e.row===row&&e.step===i)} data-on={note>0} data-now={playing&&step===i}
              style={{'--strength':!note?0:row===2?[0,1,.38,.7][drumHit(note)]:.25+note*.115}}/>)}
          </span>
        </button>
        <button type="button" className="solo" aria-pressed={solo===row} title={solo===row?'Все голоса':'Только '+tracks[row].toLowerCase()}
          aria-label={'Соло. '+tracks[row]} onClick={()=>onSolo(solo===row?null:row)}>Соло</button>
      </div>)}
  </section>;
}
