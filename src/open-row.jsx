import React,{useEffect,useRef,useState} from 'react';
import {drumHit,stepsPerPhrase,tracks} from './patterns';

const melodyLanes=[
  {note:6,label:'VI'},{note:5,label:'V'},{note:4,label:'IV'},
  {note:3,label:'III'},{note:2,label:'II'},{note:1,label:'I'},
];
const drumLanes=[{note:2,label:'Хэт',symbol:'×'},{note:3,label:'Малый',symbol:'+'},{note:1,label:'Бочка',symbol:'○'}];
const left=16, top=12, right=92, bottom=88;
const columnSize=(right-left)/stepsPerPhrase;

function drawLines(rowCount){
  const rowSize=(bottom-top)/rowCount;
  let path='';
  for(let col=0;col<=stepsPerPhrase;col++)path+='M'+(left+col*columnSize)+' '+top+'V'+bottom;
  for(let lane=0;lane<=rowCount;lane++)path+='M'+left+' '+(top+lane*rowSize)+'H'+right;
  return path;
}
const gridPaths={3:drawLines(3),6:drawLines(6)};

function CubieGrid({row,cell,part,playingStep,onStep}){
  const [focus,setFocus]=useState(null);
  const drum=row===2,lanes=drum?drumLanes:melodyLanes;
  const rowSize=(bottom-top)/lanes.length;
  const notes=part.steps.map(note=>drum?drumHit(note):note);
  const bounds=Object.fromEntries(['left','top','width','height'].map(side=>[side,'var(--part-'+cell.col+'-'+side+',0px)']));
  const name=tracks[row]+', блок '+(cell.col+1);
  function toggle(col,lane){
    const value=lanes[lane].note;
    setFocus({col,lane});
    onStep(cell,col,notes[col]===value?0:value);
  }
  function place(event){
    const rect=event.currentTarget.getBoundingClientRect();
    const col=Math.floor(((event.clientX-rect.left)*100/rect.width-left)/columnSize);
    const lane=Math.floor(((event.clientY-rect.top)*100/rect.height-top)/rowSize);
    if(col>=0&&col<stepsPerPhrase&&lane>=0&&lane<lanes.length)toggle(col,lane);
  }
  function handleKey(event){
    const position=focus??{col:0,lane:lanes.length-1};
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if(delta){
      event.preventDefault();
      setFocus({
        col:Math.max(0,Math.min(stepsPerPhrase-1,position.col+delta[0])),
        lane:Math.max(0,Math.min(lanes.length-1,position.lane+delta[1])),
      });
    }else if(event.key==='Enter'||event.code==='Space'){
      event.preventDefault();event.stopPropagation();
      if(!event.repeat)toggle(position.col,position.lane);
    }
  }

  return <article className="open-cubie" style={bounds} aria-label={name}>
    <svg className="cubie-grid" viewBox="0 0 100 100" tabIndex={0} role="group"
      aria-label={name+'. Стрелки выбирают высоту и шаг, Enter ставит или снимает ноту'}
      onClick={place} onKeyDown={handleKey} onFocus={()=>setFocus(value=>value??{col:0,lane:lanes.length-1})}>
      <rect x={left} y={top} width={right-left} height={bottom-top} rx="1.5" className="grid-recess"/>
      {playingStep>=0&&<rect x={left+playingStep*columnSize} y={top} width={columnSize} height={bottom-top} className="grid-playhead"/>}
      <path d={gridPaths[lanes.length]} className="grid-etching"/>
      {lanes.map(({label,symbol},lane)=>(drum||lane===0||lane===lanes.length-1)&&
        <text key={label} x="10" y={top+(lane+.5)*rowSize} className="grid-label" aria-hidden="true">{symbol??label}</text>)}
      {notes.map((note,col)=>{
        if(!note)return null;
        const lane=lanes.findIndex(entry=>entry.note===note);
        return <rect key={col} x={left+col*columnSize+1.5} y={top+(lane+.5)*rowSize-1.6}
          width={columnSize-3} height="3.2" rx="1.6" className={col===playingStep?'grid-note sounding':'grid-note'}/>;
      })}
      {focus&&<rect x={left+focus.col*columnSize+.7} y={top+focus.lane*rowSize+.7} width={columnSize-1.4}
        height={rowSize-1.4} rx="1" className="grid-key-focus"/>}
    </svg>
    {focus&&<span className="visually-hidden" role="status">
      Шаг {focus.col+1}, {lanes[focus.lane].label}, {notes[focus.col]===lanes[focus.lane].note?'поставлено':'пусто'}
    </span>}
  </article>;
}

export function OpenRow({row,cells,parts,skin,cursor,onStep}){
  const panel=useRef(null);
  useEffect(()=>{panel.current.focus({preventScroll:true});},[]);
  return <section className={'open-row r'+row} id="open-row" aria-label={'Сетка ряда «'+tracks[row]+'»'}
    tabIndex={-1} ref={panel} style={{'--cube-ink':skin.mark}}>
    {cells.map((cell,col)=><CubieGrid key={cell.key} row={row} cell={cell} part={parts[col]}
      playingStep={cursor?.col===col?cursor.step:-1} onStep={onStep}/>)}
  </section>;
}
