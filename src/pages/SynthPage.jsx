import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Instrument} from '../javascripts/music';
import {firstStation,modes} from '../javascripts/modes';
import {finishes,finishDuration} from '../javascripts/block-materials';
import {Voices} from '../javascripts/components/voices';
import {changes,cellPart,patternKey,openingPhrases,rowState,soloMask,selectPhrase} from '../javascripts/performance-state';
import {tracks,initialScore} from '../javascripts/patterns';
import {stationPattern} from '../javascripts/station-arrangements';
import {Icon} from '../javascripts/components/ui-icons';
import {FxPanel} from '../javascripts/components/fx-panel';
import {defaultEffect,defaultTracks} from '../javascripts/instrument-settings';

const InstrumentEditor=React.lazy(()=>import('../javascripts/components/instrument-editor').then(m=>({default:m.InstrumentEditor})));

const directions={left:'влево',up:'вверх',down:'вниз',right:'вправо'};


function Fullscreen({onError}){
  const [full,setFull]=useState(Boolean(document.fullscreenElement));
  useEffect(()=>{
    const update=()=>setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange',update);
    return ()=>document.removeEventListener('fullscreenchange',update);
  },[]);
  if(!document.fullscreenEnabled)return null;
  const label=full?'Выйти из полноэкранного режима':'На весь экран';
  async function toggle(){
    try{
      if(full)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch{
      onError('Не удалось переключить полноэкранный режим.');
    }
  }
  return <button className="fullscreen" type="button" aria-label={label} title={label} onClick={toggle}>
    <Icon name={full?'contract':'expand'} size={20}/>
  </button>;
}

export function SynthPage(){
  const [score,setScore]=useState(initialScore),[busy,setBusy]=useState(false);
  const [mode,setMode]=useState(firstStation);
  const [playing,setPlaying]=useState(false),[sounding,setSounding]=useState(firstStation);
  const [fxOpen,setFxOpen]=useState(false);
  const [change,setChange]=useState(null);
  const [phrases,setPhrases]=useState(openingPhrases),[frame,setFrame]=useState(null);
  const [solo,setSolo]=useState(null),[resetArmed,armReset]=useState(false),[session,setSession]=useState(0);
  const muted=useMemo(()=>soloMask(solo),[solo]);
  const [locked,setLocked]=useState(true),[error,setError]=useState('');
  const [selected,setSelected]=useState({row:2,col:0}),[rendererReady,setRendererReady]=useState(false);
  const [editingRow,setEditingRow]=useState(null),[previewCursor,setPreviewCursor]=useState(null);
  const [parts,setParts]=useState({}),[patternBank,setPatternBank]=useState({});
  const [instrumentEdits,setInstrumentEdits]=useState({});
  const host=useRef(null),backdrop=useRef(null),engine=useRef(null),audio=useRef(null),editor=useRef(null);
  const live=useRef({}),running=useRef(false),intent=useRef(0),previewIntent=useRef(0);
  const rowRef=useRef(null),previewColumn=useRef(null);
  const tempo=modes[mode].bpm;
  const arrangements=useMemo(()=>score.map(row=>row.map(cell=>cellPart(cell,mode,parts,patternBank))),[score,mode,parts,patternBank]);
  const trackSettings=instrumentEdits[mode]??defaultTracks[mode];
  const edited=editingRow==null?null:score[editingRow][selected.col];
  const editedPart=edited&&arrangements[edited.row][edited.col];
  const displayMode=playing?sounding:mode;
  const rows=arrangements.map((_,i)=>rowState(i,arrangements,phrases,frame,locked));
  const status=edited&&rows[edited.row];
  const highlight=locked&&frame&&change?.mode===frame.mode&&frame.bar-change.bar<2?change.events:[];
  const pending=rows.flatMap(({pending},i)=>pending?[tracks[i]]:[]);
  const changedRows=[...new Set(highlight.map(e=>tracks[e.row]))];
  const addedKick=highlight.length>0&&highlight.every(e=>e.row===2&&e.note===1);
  const feedback=playing&&locked&&displayMode===mode&&(
    pending.length ? pending.join(' · ')+' со следующего такта'
      : addedKick ? (highlight.length===1?'Бочка на шаге ':'Бочка на шагах ')+highlight.map(e=>e.step+1).join(' и ')
      : highlight.length ? changedRows.join(' · ')+' · новый рисунок' : '');

  live.current={score:arrangements,tempo,muted,phrases,mode,playback:locked?'manual':'generative',
    tracks:trackSettings,locked,parts,patternBank,instrumentEdits,frame};
  useEffect(()=>{engine.current?.setSounding?.(displayMode);},[displayMode,rendererReady]);
  useEffect(()=>{
    if(!resetArmed)return;
    const t=setTimeout(()=>armReset(false),3500);
    return ()=>clearTimeout(t);
  },[resetArmed]);
  function pin(row,col){
    const state=live.current;
    const active=state.locked?state.phrases:(state.frame?.phrases??state.phrases);
    const next=row==null?active:selectPhrase(active,row,col);
    Object.assign(state,{locked:true,playback:'manual',phrases:next});
    setLocked(true);setPhrases(next);
  }
  function listen(row){
    const mask=soloMask(row);
    live.current.muted=mask;audio.current?.mute(mask);setSolo(row);
  }
  function reset(){
    if(!resetArmed){armReset(true);return;}
    ++intent.current;running.current=false;audio.current?.stop();stopAudition();
    setFxOpen(false);setPlaying(false);setFrame(null);setSounding(firstStation);
    setLocked(true);setPhrases(openingPhrases);listen(null);
    setParts({});setPatternBank({});setInstrumentEdits({});setError('');
    setSelected({row:2,col:0});engine.current?.reset?.();setSession(v=>v+1);
    armReset(false);host.current?.focus({preventScroll:true,focusVisible:false});
  }
  useEffect(()=>{
    let cancelled=false;
    import('../javascripts/cube-scene').then(({createCubeScene})=>{
      if(cancelled)return;
      engine.current=createCubeScene(host.current,backdrop.current,{
        onScore:(grid,id)=>{
          const state=live.current;
          Object.assign(state,{mode:id,tempo:modes[id].bpm,tracks:state.instrumentEdits[id]??defaultTracks[id],
            score:grid.map(row=>row.map(cell=>cellPart(cell,id,state.parts,state.patternBank)))});
          setScore(grid);setMode(id);
        },
        onBusy:setBusy,onSelect:editCell,onPoint:({row,col})=>setSelected({row,col}),
      });
      setRendererReady(true);
    }).catch(()=>setError('Не удалось открыть сцену. Обновите страницу.'));
    return ()=>{cancelled=true;engine.current?.dispose();audio.current?.dispose();};
  },[]);
  useEffect(()=>{audio.current?.updateTracks(mode,trackSettings);},[mode,trackSettings]);
  async function readyAudio(){
    audio.current??=new Instrument();await audio.current.wake();audio.current.mute(live.current.muted);return audio.current;
  }
  function showSound(sound){engine.current?.showSound(sound);}
  async function toggle(){
    const token=++intent.current;
    stopAudition();
    if(running.current){
      running.current=false;setFrame(null);audio.current?.stop();engine.current?.clearSounds('playback');setPlaying(false);return;
    }
    running.current=true;setChange(null);setError('');
    try{
      const inst=await readyAudio();if(intent.current!==token)return;
      setSounding(live.current.mode);
      inst.start(()=>live.current,beat=>{
        if(intent.current!==token)return;
        if(beat.step===0){
          const events=changes(live.current.frame,beat);
          if(events.length||beat.mode!==live.current.frame?.mode||beat.playback!=='manual')
            setChange({events,bar:beat.bar,mode:beat.mode});
        }
        setFrame(beat);setSounding(beat.mode);
      },kind=>
        rowRef.current==null && engine.current?.perform(kind),showSound);
      setPlaying(true);
    }catch{
      if(intent.current!==token)return;
      audio.current?.stop();running.current=false;setPlaying(false);
      engine.current?.clearSounds('playback');
      setError('Браузеру не удалось включить звук.');
    }
  }
  function editCell(cell){
    if(rowRef.current!==cell.row)stopAudition();
    if(!live.current.locked)pin();
    setFxOpen(false);
    rowRef.current=cell.row;
    setSelected({row:cell.row,col:cell.col});
    setEditingRow(cell.row);
  }
  function chooseEditorPhrase(col){
    stopAudition();
    setSelected({row:editingRow,col});
    pin(editingRow,col);
  }
  function changePart(cell,changes){
    setSelected({row:cell.row,col:cell.col});
    pin(cell.row,cell.col);
    const key=patternKey(mode,cell);
    setParts(current=>({...current,[key]:{...current[key],...changes}}));
  }
  function changeStep(cell,index,note){
    setSelected({row:cell.row,col:cell.col});
    pin(cell.row,cell.col);
    const key=patternKey(mode,cell);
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
    engine.current?.clearSounds('preview');
    setPreviewCursor(null);
  }
  async function audition(col){
    if(running.current){pin(editingRow,col);return;}
    if(previewColumn.current===col){
      stopAudition();
      return;
    }
    stopAudition();
    const token=previewIntent.current;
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
      },showSound);
    }catch{
      if(previewIntent.current===token){
        stopAudition();
        setError('Не удалось воспроизвести фрагмент.');
      }
    }
  }
  function closeInspector(){
    rowRef.current=null;
    stopAudition();
    setEditingRow(null);
    host.current?.focus({preventScroll:true,focusVisible:false});
  }
  useEffect(()=>{
    const shortcut=e=>{
      if(rowRef.current!=null||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,select,textarea,[contenteditable=true]'))return;
      if(e.code==='Escape')armReset(false);
      if(e.code==='Space'&&e.target.closest?.('.play-control'))e.preventDefault();
      if(e.code==='Space'&&e.target.closest?.('button:not(.play-control)'))return;
      if(e.code==='Space'){e.preventDefault();void toggle();}
    };
    window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
  },[]);
  return <main className="viewport" data-playing={playing}
    style={{'--rim':finishes[displayMode].edge,'--finish-duration':finishDuration+'ms'}}>
    <div ref={backdrop} className="space" aria-hidden="true">
      <canvas className="sky"/>
      <canvas className="satellites"/>
    </div>
    <header className="masthead">
      <div className="identity">
        <strong>Грань</strong>
        <button type="button" className="restore" aria-label={resetArmed?'Подтвердить сброс':'Сбросить исполнение'} title="Вернуть стартовый куб и настройки" onClick={reset}>
          <Icon name="undo" size={17}/>{resetArmed?'Сбросить?':'Сначала'}
        </button>
      </div>
      <div className="tools">
        <button type="button" className="genre-auto" role="switch" aria-label="Автоматическое развитие и смена жанра"
          title={locked?'Включить развитие фраз, слоёв и жанров':'Зафиксировать текущие фразы'} aria-checked={!locked}
          onClick={()=>{if(locked)setLocked(false);else pin();}}>
          {locked?'Вручную':'Автоигра'}<span className="genre-auto-state" aria-hidden="true"/>
        </button>
        <FxPanel key={session} engine={engine} audio={audio} playing={playing} blocked={editingRow!=null} open={fxOpen} onOpen={setFxOpen}/>
        <Fullscreen onError={setError}/>
      </div>
    </header>
    <div className="stage-label" role="status" aria-atomic="true">
      <h1>{modes[displayMode].name}</h1>
      <span className="bpm">
        <span className="meter" aria-hidden="true">{Array.from({length:8},(_,n)=><i key={n} data-hit={frame?.step===n}/>)}</span>
        {frame?.bpm??modes[displayMode].bpm} BPM
        {displayMode!==mode&&<span>→ {modes[mode].name}</span>}
      </span>
    </div>
    <div className="cube-stage">
      <div ref={host} className="scene" tabIndex="0" role="group" aria-describedby="cube-guide"
        aria-label="Музыкальный куб. Стрелки меняют жанр, Shift со стрелкой поворачивает слой. Клавиши от 1 до 3 открывают настройки мелодии, баса и барабанов."
        onKeyDown={e=>{
          if(e.repeat||busy||!rendererReady||e.metaKey||e.ctrlKey||e.altKey)return;
          if(/^[1-3]$/.test(e.key)){const row=Number(e.key)-1;editCell(score[row][locked?rows[row].nextCol:rows[row].col]);return;}
          if(e.key==='Enter'){e.preventDefault();editCell(score[selected.row][selected.col]);return;}
          const direction={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];
          if(!direction)return;
          e.preventDefault();
          if(e.shiftKey)engine.current?.moveScreen(selected.row,selected.col,direction);
          else engine.current?.rotate(direction);
        }}/>
      {!rendererReady&&!error&&<div className="loading">Собираем куб…</div>}
      {error&&<div className="error" role="alert">{error}<button onClick={()=>setError('')} aria-label="Закрыть"><Icon name="close"/></button></div>}
    </div>
    <Voices rows={rows} highlight={highlight} step={frame?.step} playing={playing} solo={solo} onSolo={listen}
      onEdit={i=>editCell(score[i][locked?rows[i].nextCol:rows[i].col])} busy={busy||!rendererReady}/>
    <div className="deck" role="group" aria-label="Смена жанра и воспроизведение">
      {['left','up','play','down','right'].map(dir=>dir==='play'?
        <button key={dir} type="button" className="play-control" disabled={!rendererReady} onClick={()=>{void toggle();host.current?.focus({preventScroll:true,focusVisible:false});}}>
          <Icon name={playing?'stop':'play'} size={24}/>{playing?'Стоп':'Играть'}
        </button>:
        <button key={dir} type="button" disabled={busy||!rendererReady} aria-label={'Повернуть куб '+directions[dir]}
          title={'Сменить жанр — повернуть куб '+directions[dir]} onClick={()=>engine.current?.rotate(dir)}>
          <Icon name={'arrow-'+dir} size={25}/>
        </button>)}
    </div>
    <p className="cube-guide" id="cube-guide">
      {feedback?<strong className="change-note" role="status">{feedback}</strong>:<>
      <span><Icon name="drag" size={18}/>Тяните плитку, чтобы повернуть слой</span>
      <span><Icon name="tap" size={18}/>Нажмите на плитку для правки</span></>}
    </p>
    {edited&&<React.Suspense fallback={null}><InstrumentEditor dialog={editor} mode={mode} station={modes[mode].name} cells={score[editingRow]} cell={edited}
      part={editedPart} settings={trackSettings[editingRow]} onPhrase={chooseEditorPhrase}
      changePart={changes=>changePart(edited,changes)} changeStep={(index,note)=>changeStep(edited,index,note)}
      preview={()=>audition(selected.col)} previewing={previewCursor?.col===selected.col}
      volume={trackSettings[editingRow].level??100} setVolume={level=>editInstrument(track=>({...track,level}))}
      playing={playing} status={status}
      previewStep={playing?(status.current.key===edited.key&&!status.pending?frame?.step:-1):previewCursor?.col===selected.col?previewCursor.step:-1} onClose={closeInspector}
      changeSynth={changes=>editInstrument(track=>({...track,synth:{...track.synth,...changes}}))}
      resetSynth={()=>editInstrument(track=>({...track,synth:defaultTracks[mode][editingRow].synth}))}
      addEffect={type=>editInstrument(track=>({...track,effects:[...track.effects,defaultEffect(type,mode,editingRow)]}))}
      changeEffect={(type,changes)=>editInstrument(track=>({...track,
        effects:track.effects.map(effect=>effect.type===type?{...effect,...changes}:effect)}))}
      removeEffect={type=>editInstrument(track=>({...track,effects:track.effects.filter(effect=>effect.type!==type)}))}/></React.Suspense>}
  </main>;
}
