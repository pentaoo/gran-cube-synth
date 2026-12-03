import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createCubeScene} from './cube-scene';
import {Instrument} from './music';
import {firstStation,modes,stationFaces} from './modes';
import {radioForm} from './radio';
import {tracks,partSettings,initialScore,drumHit,stepMarks} from './patterns';
import {stationPattern} from './station-arrangements';
import {Icon,PhraseMark} from './ui-icons';
import {InstrumentEditor} from './instrument-editor';
import {OpenRow} from './open-row';
import {defaultEffect,defaultTracks} from './instrument-settings';
import './style.css';

function ScoreGlyph({part, row, step}) {
  const noteNames=row===2?['пауза','бочка','хэт','малый барабан']:['пауза','I','II','III','IV','V','VI'];
  const description=part.steps.map(n=>noteNames[row===2?drumHit(n):n]).join(', ');
  return <svg className="part-glyph" viewBox="0 0 96 18" role="img" aria-label={tracks[row]+'. '+description}
    data-steps={part.steps.join(',')}>
    <path d="M4 14.6H92" fill="none" stroke="currentColor" opacity=".2"/>
    {step>=0&&<rect className="step-cursor" x={step*12+1} y="1" width="10" height="16" rx="3"/>}
    {stepMarks(part.steps).map(({x,y,note},i)=><rect key={i} x={96*x-2} y={18*y-2}
      width="4" height="4" rx="1" fill="currentColor" opacity={note?1:.22}/>)}
  </svg>;
}
const fmt=i=>String(i+1).padStart(2,'0');
const directions={up:'Вверх',left:'Влево',right:'Вправо',down:'Вниз'};
const playbackLabels={radio:'Радио',manual:'Партитура'};
const sectionLabels=Object.fromEntries(radioForm.map(({id,label})=>[id,label]));
const stationDescription={
  boom:'Хип-хоп с ломаным битом',noir:'Свинг и контрабас',house:'Ровная бочка и клавишные',
  dub:'Глубокий бас и эхо',ambient:'Медленные аккорды',wave:'Октавный бас и синтезаторы',
};
const patternKey=(mode,row,pattern)=>mode+':'+row+':'+pattern;

function cellPart(cell,mode,patches,patterns){
  const {row,pattern,key}=cell;
  const steps=patterns[patternKey(mode,row,pattern)]??stationPattern(mode,row,pattern);
  return partSettings(steps,patches[key]);
}

function App(){
  const [score,setScore]=useState(initialScore),[moves,setMoves]=useState(0),[busy,setBusy]=useState(false);
  const [mode,setMode]=useState(firstStation),[manualTempo,setManualTempo]=useState(null);
  const [playback,setPlayback]=useState('radio');
  const [muted,setMuted]=useState([false,false,false]),[playing,setPlaying]=useState(false);
  const [phrase,setPhrase]=useState(0),[playhead,setPlayhead]=useState(null),[error,setError]=useState('');
  const [selected,setSelected]=useState({row:0,col:0}),[rendererReady,setRendererReady]=useState(false);
  const [editingRow,setEditingRow]=useState(null);
  const [inspecting,setInspecting]=useState(false),[previewCursor,setPreviewCursor]=useState(null);
  const [parts,setParts]=useState({}),[patternBank,setPatternBank]=useState({});
  const [instrumentEdits,setInstrumentEdits]=useState({});
  const host=useRef(null),engine=useRef(null),audio=useRef(null),guide=useRef(null),editor=useRef(null);
  const live=useRef({}),running=useRef(false),intent=useRef(0),previewIntent=useRef(0);
  const rowRef=useRef(null),previewColumn=useRef(null);
  const tempo=manualTempo??modes[mode].bpm;
  const arrangements=useMemo(()=>score.map(row=>row.map(cell=>cellPart(cell,mode,parts,patternBank))),[score,mode,parts,patternBank]);
  const trackSettings=instrumentEdits[mode]??defaultTracks[mode];
  const step=playhead?.score===arrangements ? playhead.step : -1;
  const edited=editingRow==null?null:score[editingRow][selected.col];
  const editedPart=edited&&arrangements[edited.row][edited.col];
  const inline=editingRow!=null&&!inspecting;
  const rowCursor=step<0||muted[editingRow]?null:{col:playhead.phrase,step};
  const onAir=playhead?.mode??mode, section=sectionLabels[playhead?.section];
  const next=playhead && (onAir!==mode || playhead.playback!==playback);
  const stationLabel=modes[onAir].name+(section?' · '+section:'');
  const nextLabel=onAir!==mode?modes[mode].name:playbackLabels[playback];
  live.current={score:arrangements,tempo,muted,phrase,mode,playback,tracks:trackSettings};
  useEffect(()=>{if(inspecting&&!editor.current.open)editor.current.showModal();},[inspecting]);
  useLayoutEffect(()=>{
    engine.current?.setFocus(editingRow);
    engine.current?.setOpenedRow(inline?editingRow:null);
  },[editingRow,inline]);
  useEffect(()=>{
    try{
      const cube=createCubeScene(host.current,{
        onScore:(s,n,nextMode)=>{setScore(s);setMoves(n);setMode(nextMode);},
        onBusy:value=>{
          setBusy(value);
          if(value&&rowRef.current!=null)foldRow(false);
        },
        onSelect:editCell,
        onDismiss:()=>foldRow(false),
      });
      engine.current=cube;cube.setSpread(38);setRendererReady(true);
    }catch(e){console.error(e);setError('Не удалось открыть 3D-сцену. Попробуйте обновить страницу.');}
    return ()=>{engine.current?.dispose();audio.current?.dispose();};
  },[]);
  useEffect(()=>{audio.current?.mute(muted);},[muted]);
  useEffect(()=>{audio.current?.updateTracks(mode,trackSettings);},[mode,trackSettings]);
  async function readyAudio(){
    audio.current??=new Instrument();await audio.current.wake();audio.current.mute(live.current.muted);return audio.current;
  }
  async function toggle(){
    const token=++intent.current;
    stopAudition();
    if(running.current){running.current=false;audio.current?.stop();setPlaying(false);setPlayhead(null);return;}
    running.current=true;
    try{
      const inst=await readyAudio();if(intent.current!==token)return;
      inst.start(()=>live.current,frame=>{setPhrase(frame.phrase);setPlayhead(frame);});setPlaying(true);
    }catch{
      if(intent.current!==token)return;
      audio.current?.stop();running.current=false;setPlaying(false);setPlayhead(null);
      setError('Браузеру не удалось включить звук.');
    }
  }
  function changeTempo(value){setManualTempo(Math.max(50,Math.min(180,value)));}
  function mute(i){setMuted(old=>old.map((v,k)=>i===k?!v:v));}
  function choosePhrase(i){if(audio.current?.timer)audio.current.jump(i);else setPhrase(i);}
  function editCell(cell){
    if(rowRef.current!==cell.row)stopAudition();
    rowRef.current=cell.row;
    setSelected({row:cell.row,col:cell.col});
    setEditingRow(cell.row);
  }
  function chooseEditorPhrase(col){
    stopAudition();
    setSelected({row:editingRow,col});
  }
  function changePart(cell,changes){
    setSelected({row:cell.row,col:cell.col});
    setParts(current=>({...current,[cell.key]:{...current[cell.key],...changes}}));
  }
  function changeStep(cell,index,note){
    setSelected({row:cell.row,col:cell.col});
    const key=patternKey(mode,cell.row,cell.pattern);
    setPatternBank(current=>{
      const source=current[key]??stationPattern(mode,cell.row,cell.pattern);
      return {...current,[key]:source.map((step,i)=>i===index?note:step)};
    });
  }
  function editInstrument(change){
    setInstrumentEdits(current=>{
      const settings=current[mode]??defaultTracks[mode];
      return {...current,[mode]:settings.map((track,row)=>row===editingRow?change(track):track)};
    });
  }
  function stopAudition(){
    previewIntent.current++;
    previewColumn.current=null;
    audio.current?.stopPreview();
    setPreviewCursor(null);
  }
  async function audition(col){
    if(previewColumn.current===col){
      stopAudition();
      return;
    }
    audio.current?.stopPreview();
    const token=++previewIntent.current;
    const row=editingRow,part=arrangements[row][col];
    previewColumn.current=col;
    setPreviewCursor({col,step:-1});
    setSelected({row,col});
    try{
      const inst=await readyAudio();
      if(previewIntent.current!==token||rowRef.current!==row)return;
      inst.preview(row,part,tempo,mode,trackSettings,nextStep=>{
        if(previewIntent.current!==token)return;
        if(nextStep<0)previewColumn.current=null;
        setPreviewCursor(nextStep<0?null:{col,step:nextStep});
      });
    }catch{
      if(previewIntent.current===token){
        stopAudition();
        setError('Не удалось воспроизвести фрагмент.');
      }
    }
  }
  function closeInspector(){
    stopAudition();
    setInspecting(false);
  }
  function foldRow(restoreFocus=true){
    rowRef.current=null;
    stopAudition();
    setEditingRow(null);
    if(restoreFocus)host.current?.focus({preventScroll:true});
  }
  useEffect(()=>{
    const shortcut=e=>{
      if(guide.current?.open||editor.current?.open||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
      if(e.key==='Escape'&&rowRef.current!=null){e.preventDefault();foldRow();return;}
      if(['INPUT','BUTTON','SELECT'].includes(e.target.tagName))return;
      if(e.code==='Space'){e.preventDefault();void toggle();}
      if(/^[1-3]$/.test(e.key))choosePhrase(Number(e.key)-1);
      if(e.code==='KeyZ')engine.current?.undo();
      if(e.key==='?')guide.current?.showModal();
    };
    window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
  },[]);
  return <main data-mode={mode} data-editing={inspecting} data-unfolded={inline}>
    <section className="studio" aria-label="Куб и партитура" data-turning={busy}>
      <section className="viewport" aria-label="Интерактивная 3D-сцена">
        <div className="rooms" aria-hidden="true">{stationFaces.map(station=>
          <div className={'room room--'+station} key={station} data-active={mode===station}/>
        )}</div>
        <div className="stage-label">
          <h1>{modes[mode].name}</h1>
          <p>{stationDescription[mode]}</p>
          {!inline&&!inspecting&&<span className="stage-hint">Нажмите на ряд, чтобы раскрыть фразы</span>}
        </div>
        <div ref={host} className="scene" tabIndex="0" role="group" aria-label="Куб. Стрелки или свайп меняют грань, Shift и стрелка поворачивают слой, Enter раскрывает фразы ряда" onKeyDown={e=>{
          const direction={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];
          if(e.key==='Enter'){e.preventDefault();editCell(score[selected.row][selected.col]);}
          if(!direction)return;
          e.preventDefault();
          if(e.shiftKey)engine.current?.moveScreen(selected.row,selected.col,direction);
          else engine.current?.rotate(direction);
        }}/>
        {inline&&<OpenRow key={editingRow} row={editingRow} cells={score[editingRow]} parts={arrangements[editingRow]}
          skin={modes[mode].skin} cursor={rowCursor} onStep={changeStep}/>}
        <div className="face-controls" aria-label="Поворот всего куба">{Object.entries(directions).map(([dir,label])=><button
          key={dir} className={'face-arrow '+dir} type="button" aria-label={'Повернуть куб '+label.toLowerCase()} title={label}
          aria-disabled={busy||!rendererReady} onClick={()=>engine.current?.rotate(dir)}><Icon name={dir} size={22}/></button>)}</div>
        {!rendererReady&&!error&&<div className="loading">Собираем куб…</div>}
        <div className="scene-bottom">
        <div className="edits"><button className="icon-action" onClick={()=>guide.current.showModal()} aria-label="Как играть" title="Как играть"><Icon name="help" size={16}/></button>
          <button className="icon-action" disabled={busy||moves===0} onClick={()=>engine.current?.undo()} aria-label="Отменить поворот" title="Отменить поворот · Z"><Icon name="undo" size={16}/></button>
          <button disabled={busy} onClick={()=>engine.current?.shuffle()} aria-label="Перемешать" title="Перемешать"><Icon name="shuffle" size={16}/><span>Перемешать</span></button></div></div>
      </section>
    </section>
    <footer>
      <div className="transport">
        <div className="transport-controls">
          <button className={'start '+(playing?'playing':'')} onClick={toggle}><Icon name={playing?'stop':'play'} size={18}/>{playing?'Стоп':'Играть'}</button>
          <div className="tempo"><button className="tempo-auto" aria-pressed={manualTempo==null} aria-label="Авто — темп станции"
            title="Темп станции. Кнопки − и + задают свой темп." onClick={()=>setManualTempo(manualTempo==null?tempo:null)}>Авто</button>
            <div><button aria-label="Уменьшить темп" disabled={tempo<=50} onClick={()=>changeTempo(tempo-1)}><Icon name="minus" size={13}/></button><output>{tempo}<small> BPM</small></output><button aria-label="Увеличить темп" disabled={tempo>=180} onClick={()=>changeTempo(tempo+1)}><Icon name="plus" size={13}/></button></div></div>
        </div>
        <div className="tuning">
          <div className="playback-options" role="group" aria-label="Режим воспроизведения">
            {Object.entries(playbackLabels).map(([id,label])=><button type="button" key={id}
              aria-pressed={id===playback} onClick={()=>setPlayback(id)}>{label}</button>)}
          </div>
          <div className="station" role="status" data-on-air={playing}>
            <span className="station-dot" aria-hidden="true"/>
            <span>{stationLabel}{next&&<span className="station-next"> → {nextLabel}</span>}</span>
          </div>
        </div>
      </div>
      <div className="sequence" aria-label="Партитура видимой грани">
        <div className="track-labels">{tracks.map((name,row)=><div key={name} className={'track-controls r'+row+(muted[row]?' muted':'')}>
          <button type="button" className="track" aria-label={(inline&&editingRow===row?'Синтез и эффекты: ':'Настроить: ')+name}
            title={inline&&editingRow===row?'Синтез и эффекты':'Открыть сетку на кубиках'}
            aria-expanded={editingRow===row} aria-controls={inline&&editingRow===row?'open-row':undefined}
            onClick={()=>{
              if(editingRow===row){stopAudition();setInspecting(true);}
              else editCell(score[row][phrase]);
            }}><i/>{name}</button>
          <button type="button" className="track-mute" aria-pressed={muted[row]}
            aria-label={(muted[row]?'Включить: ':'Заглушить: ')+name} onClick={()=>mute(row)}>
            <Icon name={muted[row]?'mute':'sound'} size={12}/>
          </button>
        </div>)}</div>
        {!inline&&[0,1,2].map(col=><button key={col} aria-pressed={col===phrase} aria-label={(playing?'Выбрать фразу ':'Начать с фразы ')+(col+1)}
          className={'phrase '+(col===phrase?'active':'')} onClick={()=>choosePhrase(col)}>
          <span className="ph-name"><i/>Фраза {fmt(col)}</span>
          <span className="mini-score">{tracks.map((track,row)=><span key={track} className={'r'+row+(muted[row]?' muted':'')}
            data-sticker={score[row][col].key}>
            <PhraseMark pattern={score[row][col].pattern}/>
            <ScoreGlyph row={row} part={arrangements[row][col]} step={col===phrase?step:-1}/>
          </span>)}</span>
        </button>)}
      </div>
    </footer>
    {error&&<div className="error" role="alert">{error}<button onClick={()=>setError('')} aria-label="Закрыть"><Icon name="close"/></button></div>}
    <InstrumentEditor dialog={editor} mode={mode} station={modes[mode].name} cells={score[editingRow]} cell={inspecting?edited:null}
      part={editedPart} settings={trackSettings[editingRow]} onPhrase={chooseEditorPhrase}
      changePart={changes=>changePart(edited,changes)} changeStep={(index,note)=>changeStep(edited,index,note)}
      preview={()=>audition(selected.col)} previewing={previewCursor?.col===selected.col} onClose={closeInspector}
      changeSynth={changes=>editInstrument(track=>({...track,synth:{...track.synth,...changes}}))}
      resetSynth={()=>editInstrument(track=>({...track,synth:defaultTracks[mode][editingRow].synth}))}
      addEffect={type=>editInstrument(track=>({...track,effects:[...track.effects,defaultEffect(type,mode,editingRow)]}))}
      changeEffect={(type,changes)=>editInstrument(track=>({...track,
        effects:track.effects.map(effect=>effect.type===type?{...effect,...changes}:effect)}))}
      removeEffect={type=>editInstrument(track=>({...track,effects:track.effects.filter(effect=>effect.type!==type)}))}/>
    <dialog ref={guide} onClick={e=>{if(e.target===guide.current)guide.current.close();}} aria-labelledby="guide">
      <article><div className="guide-title"><h2 id="guide">Как играть</h2><button onClick={()=>guide.current.close()} aria-label="Закрыть"><Icon name="close"/></button></div>
      <p>В режиме «Радио» куб развивает мотивы передней грани, добавляет аккорды и второй слой ударных. В режиме «Партитура» три фразы звучат по очереди так, как вы их записали.</p>
      <p>Поворот и выбор фразы вступают в силу на границе такта. С включённым «Авто» темп следует за жанром. Выбранная фраза становится главным мотивом эфира.</p>
      <dl><dt>Сменить грань</dt><dd>Проведите двумя пальцами по тачпаду над кубом или нажмите стрелку вокруг куба. У каждой станции свои мелодии, бас, ритм и оформление.</dd>
      <dt>Повернуть слой</dt><dd>Проведите по блоку горизонтально или вертикально. Ряд или столбец повернётся на четверть оборота.</dd>
      <dt>Поставить ноту или удар</dt><dd>Нажмите на кубик. Столбец сетки задаёт шаг, строка задаёт высоту или ударный инструмент. Повторное нажатие снимает ноту. Для синтеза и эффектов нажмите название открытой дорожки под кубом. Нажмите мимо куба, чтобы отдалить камеру.</dd>
      <dt>Клавиатура</dt><dd>Пробел запускает музыку, 1–3 выбирают фразу, Z отменяет поворот слоя. В фокусе на кубе стрелки меняют грань, Shift со стрелкой поворачивает слой, Enter раскрывает фразы, Esc сворачивает ряд.</dd></dl></article>
    </dialog>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
