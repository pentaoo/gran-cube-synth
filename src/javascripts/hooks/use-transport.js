import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {Instrument} from '../music.js';
import {changes, soloMask} from '../performance-state.js';

function advance({frame, change}, beat) {
  if (beat.step === 0) {
    const events = changes(frame, beat);
    if (events.length || beat.mode !== frame?.mode || beat.playback !== 'manual') {
      change = {events, bar: beat.bar, mode: beat.mode};
    }
  }
  return {mode: beat.mode, frame: beat, change};
}

export function useTransport({engine, read, mode, tracks, onError}) {
  const audio = useRef(null);
  const request = useRef(null);
  const [position, setPosition] = useState(null);
  const [preview, setPreview] = useState(null);
  const [solo, setSolo] = useState(null);
  const muted = useRef(soloMask(null));

  useLayoutEffect(() => () => {
    request.current = null;
    audio.current?.dispose();
    audio.current = null;
  }, []);

  useEffect(() => {
    audio.current?.updateTracks(mode, tracks);
  }, [mode, tracks]);

  function listen(row) {
    muted.current = soloMask(row);
    audio.current?.mute(muted.current);
    setSolo(row);
  }

  // Playback and preview share one context. Only the gesture that still
  // owns it after resume() may start a mix or publish a cursor.
  async function wake(token) {
    request.current = token;
    const instrument = audio.current ??= new Instrument();
    await instrument.wake();
    if (request.current !== token) {
      if (!request.current && audio.current === instrument) instrument.suspendIfIdle();
      return null;
    }
    instrument.mute(muted.current);
    return instrument;
  }

  function stopPreview() {
    if (request.current?.source === 'preview') request.current = null;
    audio.current?.stopPreview();
    engine.current?.clearSounds('preview');
    setPreview(null);
  }

  function stop() {
    request.current = null;
    audio.current?.stop();
    engine.current?.clearSounds('playback');
    engine.current?.clearSounds('preview');
    setPosition(null);
    setPreview(null);
  }

  async function toggle() {
    if (request.current?.source === 'playback') {
      stop();
      return;
    }
    stopPreview();
    onError('');
    const token = {source: 'playback'};
    try {
      const instrument = await wake(token);
      if (!instrument || request.current !== token) return;
      setPosition({mode: read().mode, frame: null, change: null});
      instrument.start(read, beat => {
        if (request.current === token) setPosition(previous => advance(previous, beat));
      }, kind => {
        if (request.current === token) engine.current?.perform(kind);
      }, sound => {
        if (request.current === token) engine.current?.showSound(sound);
      });
    } catch {
      if (request.current !== token) return;
      stop();
      onError('Браузеру не удалось включить звук.');
    }
  }

  async function audition(row, col) {
    if (request.current?.source === 'playback') return;
    const same = request.current?.col === col;
    stopPreview();
    if (same) return;

    const token = {source: 'preview', col};
    const {score, tempo, mode, tracks} = read();
    setPreview({col, step: -1});
    try {
      const instrument = await wake(token);
      if (!instrument || request.current !== token) return;
      instrument.preview(row, score[row][col], tempo, mode, tracks, step => {
        if (request.current !== token) return;
        if (step < 0) request.current = null;
        setPreview(step < 0 ? null : {col, step});
      }, sound => {
        if (request.current === token) engine.current?.showSound(sound);
      });
    } catch {
      if (request.current !== token) return;
      stopPreview();
      onError('Не удалось воспроизвести фрагмент.');
    }
  }

  const {frame, change} = position ?? {};
  const highlight = frame && change?.mode === frame.mode && frame.bar - change.bar < 2 ? change.events : [];
  return {
    audio, playing: position !== null, displayMode: position?.mode ?? mode, frame, highlight,
    toggle, stop, preview, audition, stopPreview, solo, listen,
  };
}
