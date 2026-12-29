import React, {useEffect, useState} from 'react';
import {Icon} from './ui-icons';

function Fullscreen({onError}) {
  const [full, setFull] = useState(Boolean(document.fullscreenElement));
  useEffect(() => {
    const update = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  if (!document.fullscreenEnabled) return null;

  const label = full ? 'Выйти из полноэкранного режима' : 'На весь экран';
  async function toggle() {
    try {
      if (full) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      onError('Не удалось переключить полноэкранный режим.');
    }
  }
  return <button className="fullscreen" type="button" aria-label={label} title={label} onClick={toggle}>
    <Icon name={full ? 'contract' : 'expand'} size={20}/>
  </button>;
}

function Restore({onReset}) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const cancel = event => {
      if (event.code !== 'Escape' || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (!event.target.closest?.('dialog,input,select,textarea,[contenteditable=true]')) setArmed(false);
    };
    const timeout = setTimeout(() => setArmed(false), 3500);
    window.addEventListener('keydown', cancel);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('keydown', cancel);
    };
  }, [armed]);

  function reset() {
    setArmed(!armed);
    if (armed) onReset();
  }
  return <button type="button" className="restore" aria-label={armed ? 'Подтвердить сброс' : 'Сбросить исполнение'}
    title="Вернуть стартовый куб и настройки" onClick={reset}>
    <Icon name="undo" size={17}/>{armed ? 'Сбросить?' : 'Сначала'}
  </button>;
}

export function SynthHeader({locked, onToggleMode, onReset, onError, children}) {
  return <header className="masthead">
    <div className="identity">
      <strong>Грань</strong>
      <Restore onReset={onReset}/>
    </div>
    <div className="tools">
      <button type="button" className="genre-auto" role="switch" aria-label="Автоматическое развитие и смена жанра"
        title={locked ? 'Включить развитие фраз, слоёв и жанров' : 'Зафиксировать текущие фразы'} aria-checked={!locked}
        onClick={onToggleMode}>
        {locked ? 'Вручную' : 'Автоигра'}<span className="genre-auto-state" aria-hidden="true"/>
      </button>
      {children}
      <Fullscreen onError={onError}/>
    </div>
  </header>;
}
