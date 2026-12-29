import React, {useEffect, useState} from 'react';
import {finishes, finishDuration} from '../javascripts/block-materials';
import {rowState} from '../javascripts/performance-state';
import {useScore} from '../javascripts/hooks/use-score';
import {useCubeScene} from '../javascripts/hooks/use-cube-scene';
import {useTransport} from '../javascripts/hooks/use-transport';
import {SynthHeader} from '../javascripts/components/synth-header';
import {FxPanel} from '../javascripts/components/fx-panel';
import {StageLabel, CubeGuide} from '../javascripts/components/performance-display';
import {CubeStage} from '../javascripts/components/cube-stage';
import {Voices} from '../javascripts/components/voices';
import {Transport} from '../javascripts/components/transport';

const InstrumentEditor = React.lazy(() => import('../javascripts/components/instrument-editor')
  .then(module => ({default: module.InstrumentEditor})));

const startingCell = {row: 2, col: 0};

export function SynthPage() {
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(startingCell);
  const [editing, setEditing] = useState(false);
  const [fxOpen, setFxOpen] = useState(false);
  const [session, setSession] = useState(0);
  const [{grid, mode, score, tracks, locked, phrases}, actions] = useScore();
  const scene = useCubeScene({
    onScore: actions.setFace, onPoint: select, onSelect: editCell, onError: setError,
  });
  const {engine, ready} = scene;
  const transport = useTransport({engine, read: actions.read, mode, tracks, onError: setError});
  const {playing, frame, displayMode} = transport;
  const rows = score.map((_, i) => rowState(i, score, phrases, frame, locked));
  const highlight = locked ? transport.highlight : [];
  const {row, col} = selected;
  const cell = grid[row][col];

  useEffect(() => {
    engine.current?.setSounding(displayMode);
  }, [engine, ready, displayMode]);

  function select({row, col}) {
    setSelected({row, col});
  }

  function editCell(cell) {
    actions.pin(frame);
    setFxOpen(false);
    select(cell);
    setEditing(true);
  }

  function editRow(row) {
    editCell(grid[row][locked ? rows[row].nextCol : rows[row].col]);
  }

  function choosePhrase(col) {
    transport.stopPreview();
    setSelected({row, col});
    actions.choosePhrase({row, col});
  }

  function closeEditor() {
    transport.stopPreview();
    setEditing(false);
    scene.focus();
  }

  function reset() {
    transport.stop();
    transport.listen(null);
    actions.reset();
    setFxOpen(false);
    setSession(value => value + 1);
    setEditing(false);
    setSelected(startingCell);
    setError('');
    engine.current?.reset();
    scene.focus();
  }

  return <main className="viewport" data-playing={playing}
    style={{'--rim': finishes[displayMode].edge, '--finish-duration': finishDuration + 'ms'}}>
    <div ref={scene.backdrop} className="space" aria-hidden="true">
      <canvas className="sky"/>
      <canvas className="satellites"/>
    </div>
    <SynthHeader locked={locked} onToggleMode={() => actions.toggleMode(frame)} onReset={reset} onError={setError}>
      <FxPanel key={session} engine={engine} audio={transport.audio} playing={playing}
        blocked={editing} open={fxOpen} onOpen={setFxOpen}/>
    </SynthHeader>
    <StageLabel mode={mode} displayMode={displayMode} frame={frame}/>
    <CubeStage scene={scene} selected={selected} onEdit={editCell} onEditRow={editRow}
      error={error} onDismiss={() => setError('')}/>
    <Voices rows={rows} highlight={highlight} step={frame?.step} playing={playing}
      solo={transport.solo} onSolo={transport.listen} onEdit={editRow} busy={scene.busy || !ready}/>
    <Transport scene={scene} playing={playing} blocked={editing} onToggle={transport.toggle}/>
    <CubeGuide rows={rows} highlight={highlight} showChanges={playing && locked && displayMode === mode}/>
    {editing && <React.Suspense fallback={null}>
      <InstrumentEditor mode={mode} cell={cell} cells={grid[row]} part={score[row][col]} settings={tracks[row]}
        status={rows[row]} playing={playing} step={frame?.step} previewCursor={transport.preview}
        onPhrase={choosePhrase} onClose={closeEditor}
        preview={() => playing ? actions.choosePhrase(cell) : transport.audition(row, col)}
        changePart={patch => actions.changePart(cell, patch)}
        changeStep={(index, note) => actions.changeStep(cell, index, note)}
        changeTrack={change => actions.changeTrack(row, change)}/>
    </React.Suspense>}
  </main>;
}
