import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Instrument} from './music';
import {firstStation,modes} from './modes';
import {partSettings,initialScore} from './patterns';
import {stationPattern} from './station-arrangements';
import {Icon} from './ui-icons';
import {FxPanel} from './fx-panel';
import {defaultEffect,defaultTracks} from './instrument-settings';
import './style.css';

const InstrumentEditor=React.lazy(()=>import('./instrument-editor').then(m=>({default:m.InstrumentEditor})));

const directions={left:'влево',up:'вверх',down:'вниз',right:'вправо'};
const muted=[false,false,false];

const patternKey=(mode,row,pattern)=>mode+':'+row+':'+pattern;

function cellPart(cell,mode,patches,patterns){
  const {row,pattern,key}=cell;
  const steps=patterns[patternKey(mode,row,pattern)]??stationPattern(mode,row,pattern);
  return {...partSettings(steps,patches[key]),key};
}

function App(){
  const [score,setScore]=useState(initialScore),[busy,setBusy]=useState(false);
  const [mode,setMode]=useState(firstStation);
  const [playing,setPlaying]=useState(false),[sounding,setSounding]=useState(firstStation);
  const [fxOpen,setFxOpen]=useState(false);
  const [locked,setLocked]=useState(false),[error,setError]=useState('');
  const [selected,setSelected]=useState({row:0,col:0}),[rendererReady,setRendererReady]=useState(false);
  const [editingRow,setEditingRow]=useState(null),[previewCursor,setPreviewCursor]=useState(null);
  const [parts,setParts]=useState({}),[patternBank,setPatternBank]=useState({});
  const [instrumentEdits,setInstrumentEdits]=useState({});
  const host=useRef(null),engine=useRef(null),audio=useRef(null),editor=useRef(null);
  const live=useRef({}),running=useRef(false),intent=useRef(0),previewIntent=useRef(0);
  const rowRef=useRef(null),previewColumn=useRef(null);
  const tempo=modes[mode].bpm;
  const arrangements=useMemo(()=>score.map(row=>row.map(cell=>cellPart(cell,mode,parts,patternBank))),[score,mode,parts,patternBank]);
  const trackSettings=instrumentEdits[mode]??defaultTracks[mode];
  const edited=editingRow==null?null:score[editingRow][selected.col];
  const editedPart=edited&&arrangements[edited.row][edited.col];
  const displayMode=playing?sounding:mode;
  live.current={score:arrangements,tempo,muted,phrase:0,mode,playback:'generative',tracks:trackSettings,locked,parts,patternBank,instrumentEdits};
  useEffect(()=>{
    let cancelled=false;
    import('./cube-scene').then(({createCubeScene})=>{
      if(cancelled)return;
      engine.current=createCubeScene(host.current,{
        onScore:(grid,id)=>{
          const state=live.current;
          Object.assign(state,{mode:id,tempo:modes[id].bpm,tracks:state.instrumentEdits[id]??defaultTracks[id],
            score:grid.map(row=>row.map(cell=>cellPart(cell,id,state.parts,state.patternBank)))});
          setScore(grid);setMode(id);
        },
        onBusy:setBusy,onSelect:editCell,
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
      running.current=false;audio.current?.stop();engine.current?.clearSounds('playback');setPlaying(false);return;
    }
    running.current=true;
    try{
      const inst=await readyAudio();if(intent.current!==token)return;
      setSounding(live.current.mode);
      inst.start(()=>live.current,frame=>setSounding(frame.mode),kind=>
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
    engine.current?.clearSounds('preview');
    setPreviewCursor(null);
  }
  async function audition(col){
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
    host.current?.focus({preventScroll:true});
  }
  useEffect(()=>{
    const shortcut=e=>{
      if(rowRef.current!=null||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('button,input,select'))return;
      if(e.code==='Space'){e.preventDefault();void toggle();}
    };
    window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
  },[]);
  return <main className="viewport">
    <div className="deck">
      <button type="button" className="play-control" disabled={!rendererReady} onClick={toggle}>
        <Icon name={playing?'pause':'play'} size={18}/>{playing?'Пауза':'Играть'}</button>
      <div className="genre-controls" role="group" aria-labelledby="genre-controls-label">
        <span id="genre-controls-label">Сменить жанр</span>
        <div className="face-controls">{Object.entries(directions).map(([dir,label])=>
          <button key={dir} type="button" disabled={busy||!rendererReady} aria-label={'Повернуть куб '+label}
            title={'Повернуть '+label} onClick={()=>engine.current?.rotate(dir)}><Icon name={dir} size={20}/></button>)}</div>
      </div>
    </div>
    <header className="station">
      <div className="stage-label" role="status" aria-atomic="true">
        <h1>{modes[displayMode].name}</h1>
        <span className="bpm">{modes[displayMode].bpm} <small>BPM</small></span>
      </div>
      <button type="button" className="genre-auto" role="switch" aria-label="Автосмена жанра"
        aria-checked={!locked} onClick={()=>setLocked(v=>!v)}>
        <span>Автосмена</span><span className="genre-auto-state" aria-hidden="true">{locked?'Выкл.':'Вкл.'}</span>
      </button>
    </header>
    <div className="cube-stage">
      <div ref={host} className="scene" tabIndex="0" role="group" aria-describedby="cube-guide"
        aria-label="Музыкальный куб. Стрелки меняют жанр, Shift со стрелкой поворачивает слой. Клавиши от 1 до 3 открывают настройки мелодии, баса и барабанов."
        onKeyDown={e=>{
          if(e.repeat||busy)return;
          if(/^[1-3]$/.test(e.key)){editCell(score[Number(e.key)-1][selected.col]);return;}
          if(e.key==='Enter'){e.preventDefault();editCell(score[selected.row][selected.col]);return;}
          const direction={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];
          if(!direction)return;
          e.preventDefault();
          if(e.shiftKey)engine.current?.moveScreen(selected.row,selected.col,direction);
          else engine.current?.rotate(direction);
        }}/>
      <p className="cube-guide" id="cube-guide">
        <span>Потяните плитку, чтобы повернуть слой.</span>{' '}
        <span>Нажмите, чтобы открыть партию.</span>
      </p>
      {!rendererReady&&!error&&<div className="loading">Собираем куб…</div>}
      {error&&<div className="error" role="alert">{error}<button onClick={()=>setError('')} aria-label="Закрыть"><Icon name="close"/></button></div>}
    </div>
    <FxPanel audio={audio} playing={playing} blocked={editingRow!=null} open={fxOpen} onOpen={setFxOpen}/>
    {edited&&<React.Suspense fallback={null}><InstrumentEditor dialog={editor} mode={mode} station={modes[mode].name} cells={score[editingRow]} cell={edited}
      part={editedPart} settings={trackSettings[editingRow]} onPhrase={chooseEditorPhrase}
      changePart={changes=>changePart(edited,changes)} changeStep={(index,note)=>changeStep(edited,index,note)}
      preview={()=>audition(selected.col)} previewing={previewCursor?.col===selected.col}
      previewStep={previewCursor?.col===selected.col ? previewCursor.step : -1} onClose={closeInspector}
      changeSynth={changes=>editInstrument(track=>({...track,synth:{...track.synth,...changes}}))}
      resetSynth={()=>editInstrument(track=>({...track,synth:defaultTracks[mode][editingRow].synth}))}
      addEffect={type=>editInstrument(track=>({...track,effects:[...track.effects,defaultEffect(type,mode,editingRow)]}))}
      changeEffect={(type,changes)=>editInstrument(track=>({...track,
        effects:track.effects.map(effect=>effect.type===type?{...effect,...changes}:effect)}))}
      removeEffect={type=>editInstrument(track=>({...track,effects:track.effects.filter(effect=>effect.type!==type)}))}/></React.Suspense>}
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
