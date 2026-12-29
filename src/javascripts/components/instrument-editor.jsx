import React,{useLayoutEffect,useRef,useState} from 'react';
import {Icon,PhraseMark} from './ui-icons';
import {drumHit,tracks} from '../patterns';
import {defaultEffect,defaultTracks,effectTypes,synthControls,waveNames} from '../instrument-settings';
import {modes} from '../modes';

const sections=[['parts','Партии'],['synth','Синтез'],['effects','Эффекты']];
const tonalSteps=['I','II','III','IV','V','VI'];
const drumSteps=['Бочка','Хэт','Малый'];

function Slider({id,label,value,min,max,step=1,unit,change}){
  return <div className="editor-level">
    <label htmlFor={id}>{label}</label><output htmlFor={id}>{value}{unit==='%'?'':' '}{unit}</output>
    <input id={id} type="range" min={min} max={max} step={step} value={value}
      style={{'--level-progress':(value-min)/(max-min)*100+'%'}}
      onChange={event=>change(Number(event.target.value))}/>
  </div>;
}

function Parts({row,cells,cell,part,previewStep,onPhrase,changePart,changeStep}){
  return <>
    <div className="editor-phrases" role="group" aria-label="Партии ряда">
      {cells.map((item,col)=><button type="button" key={item.key}
        aria-pressed={col===cell.col} onClick={()=>onPhrase(col)}>
        <PhraseMark pattern={item.pattern}/>Фраза {String(col+1).padStart(2,'0')}
      </button>)}
    </div>
    <fieldset><legend>Шаги фразы</legend>
      <div className="editor-steps">
        {part.steps.map((note,index)=><label key={index} data-note={note>0} data-preview={index===previewStep}>
          <span>{String(index+1).padStart(2,'0')}</span>
          <select value={row===2?drumHit(note):note} aria-label={'Шаг '+(index+1)}
            onChange={event=>changeStep(index,Number(event.target.value))}>
            <option value={0}>—</option>
            {(row===2?drumSteps:tonalSteps).map((label,i)=><option key={label} value={i+1}>{label}</option>)}
          </select>
          <Icon name="down" size={16}/>
        </label>)}
      </div>
    </fieldset>
    <Slider id="part-level" label="Громкость фразы" value={part.level} min={0} max={100} unit="%"
      change={level=>changePart({level})}/>
    {row!==2&&<label className="editor-field">Октава
      <select value={part.octave} onChange={event=>changePart({octave:Number(event.target.value)})}>
        <option value={-1}>Ниже</option><option value={0}>Исходная</option><option value={1}>Выше</option>
      </select>
    </label>}
  </>;
}

function Synthesis({mode,row,settings,changeTrack}){
  const {synth}=settings;
  function change(patch){
    changeTrack(track=>({...track,synth:{...track.synth,...patch}}));
  }
  function reset(){
    changeTrack(track=>({...track,synth:defaultTracks[mode][row].synth}));
  }
  return <>
    <Slider id="track-level" label="Громкость дорожки" value={settings.level??100} min={0} max={100} unit="%"
      change={level=>changeTrack(track=>({...track,level}))}/>
    {row!==2&&<label className="editor-field">Форма волны
      <select value={synth.wave} onChange={event=>change({wave:event.target.value})}>
        {Object.entries(waveNames).map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select>
    </label>}
    {(row===2?synthControls.drums:synthControls.tonal).map(({key,...control})=>
      <Slider key={key} id={'synth-'+key} {...control} value={synth[key]} change={value=>change({[key]:value})}/>)}
    <button className="editor-reset" type="button" onClick={reset}>Сбросить синтез</button>
  </>;
}

function Effects({mode,row,effects,changeTrack}){
  const [picked,setPicked]=useState('');
  function add(type){
    changeTrack(track=>({...track,effects:[...track.effects,defaultEffect(type,mode,row)]}));
  }
  function change(type,patch){
    changeTrack(track=>({...track,effects:track.effects.map(effect=>
      effect.type===type?{...effect,...patch}:effect)}));
  }
  function remove(type){
    changeTrack(track=>({...track,effects:track.effects.filter(effect=>effect.type!==type)}));
  }
  const available=Object.keys(effectTypes).filter(id=>!effects.some(effect=>effect.type===id));
  const next=available.includes(picked)?picked:available[0];
  return <>
    {effects.map(effect=>{
      const {type}=effect,{label,controls}=effectTypes[type];
      return <section className="rack-slot" aria-label={label} key={type}>
        <div className="rack-head"><h3>{label}</h3>
          <button type="button" onClick={()=>remove(type)} aria-label={'Удалить эффект '+label}><Icon name="close" size={16}/></button>
        </div>
        {controls.map(({key,...control})=><Slider key={key} id={type+'-'+key} {...control}
          value={effect[key]} change={value=>change(type,{[key]:value})}/>)}
      </section>;
    })}
    {next&&<div className="rack-add">
      <select aria-label="Выбрать эффект" value={next} onChange={event=>setPicked(event.target.value)}>
        {available.map(id=><option key={id} value={id}>{effectTypes[id].label}</option>)}
      </select>
      <button type="button" onClick={()=>add(next)}><Icon name="plus" size={16}/>Добавить эффект</button>
    </div>}
  </>;
}

function EditorContents({mode,cell,cells,part,settings,onPhrase,changePart,changeStep,changeTrack,
  playing,status,step,preview,previewCursor,close}){
  const [tab,setTab]=useState(0);
  const {row}=cell;
  const previewing=previewCursor?.col===cell.col;
  const inLoop=status.current.key===cell.key&&!status.pending;
  const previewStep=playing?(inLoop?step:-1):(previewing?previewCursor.step:-1);

  const selected=status.nextCol===cell.col;
  const position='Фраза 0'+(status.col+1);
  const queue=status.col===status.nextCol?' · правка со следующего такта':' → 0'+(status.nextCol+1)+' со следующего такта';
  const notice=playing?position+(status.pending?queue:' · сейчас'):'В начале · Фраза 0'+(status.nextCol+1);
  function onTabKey(event){
    const shift={ArrowLeft:sections.length-1,ArrowRight:1}[event.key];
    const next=event.key==='Home'?0:event.key==='End'?sections.length-1
      :shift!=null?(tab+shift)%sections.length:null;
    if(next==null)return;
    event.preventDefault();
    setTab(next);
    event.currentTarget.querySelectorAll('[role=tab]')[next].focus();
  }
  return <article className="editor-workspace">
    <header className="editor-heading">
      <div><p>{modes[mode].name}</p><h2 id="instrument-name">{tracks[row]}</h2></div>
      <button className="editor-close" type="button" autoFocus onClick={close} aria-label="Закрыть редактор"><Icon name="close" size={21}/></button>
    </header>
    <div className="editor-tabs" role="tablist" aria-label="Настройки инструмента" onKeyDown={onTabKey}>
      {sections.map(([id,label],i)=><button type="button" key={id} role="tab" id={'tab-'+id}
        aria-selected={i===tab} aria-controls={'panel-'+id} tabIndex={i===tab?0:-1} onClick={()=>setTab(i)}>
        {label}{id==='effects'&&settings.effects.length>0&&<small aria-hidden="true">{settings.effects.length}</small>}
      </button>)}
    </div>
    <div className="editor-scroll">
      <div className="editor-panel" role="tabpanel" id="panel-parts" aria-labelledby="tab-parts" hidden={tab!==0}>
        <p className="phrase-status" role="status">{notice}</p>
        <Parts row={row} cells={cells} cell={cell} part={part} previewStep={previewStep} onPhrase={onPhrase}
          changePart={changePart} changeStep={changeStep}/>
      </div>
      <div className="editor-panel" role="tabpanel" id="panel-synth" aria-labelledby="tab-synth" hidden={tab!==1}>
        <Synthesis mode={mode} row={row} settings={settings} changeTrack={changeTrack}/>
      </div>
      <div className="editor-panel" role="tabpanel" id="panel-effects" aria-labelledby="tab-effects" hidden={tab!==2}>
        <p className="phrase-status">Только эта дорожка · параллельные посылы</p>
        <Effects mode={mode} row={row} effects={settings.effects} changeTrack={changeTrack}/>
      </div>
    </div>
    <div className="editor-actions">
      {playing?<button className="preview-part" type="button" onClick={preview} disabled={selected}>
        {selected?(status.pending?'Со следующего такта':'Звучит в цикле'):'Включить в цикл'}
      </button>:<button className="preview-part" type="button" data-previewing={previewing} onClick={preview}>
        <Icon name={previewing?'stop':'play'} size={15}/>{previewing?'Остановить фразу':'Прослушать фразу'}
      </button>}
      <button className="editor-done" type="button" onClick={close}>Готово</button>
    </div>
  </article>;
}

export function InstrumentEditor({mode,cell,onClose,...props}){
  const dialog=useRef(null);
  useLayoutEffect(()=>{
    const node=dialog.current;
    node.showModal();
    return ()=>node.close();
  },[]);

  function close(){
    dialog.current.close();
    onClose();
  }
  return <dialog ref={dialog} className="part-editor" aria-labelledby="instrument-name"
    onCancel={event=>{event.preventDefault();close();}}
    onClose={event=>{if(!event.currentTarget.open)onClose();}}
    onClick={event=>{if(event.target===dialog.current)close();}}>
    <EditorContents key={mode+':'+cell.row} mode={mode} cell={cell} {...props} close={close}/>
  </dialog>;
}
