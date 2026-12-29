import React, {useEffect, useEffectEvent} from 'react';
import {Icon} from './ui-icons';

const directions = {left: 'влево', up: 'вверх', down: 'вниз', right: 'вправо'};

export function Transport({scene, playing, blocked, onToggle}) {
  const toggle = useEffectEvent(onToggle);
  useEffect(() => {
    if (blocked) return;
    function shortcut(event) {
      if (event.code !== 'Space' || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target.closest?.('input,select,textarea,[contenteditable=true],button:not(.play-control)')) return;
      event.preventDefault();
      void toggle();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [blocked]);

  function play() {
    void onToggle();
    scene.focus();
  }
  return <div className="deck" role="group" aria-label="Смена жанра и воспроизведение">
    {['left', 'up', 'play', 'down', 'right'].map(dir => dir === 'play' ?
      <button key={dir} type="button" className="play-control" disabled={!scene.ready} onClick={play}>
        <Icon name={playing ? 'stop' : 'play'} size={24}/>{playing ? 'Стоп' : 'Играть'}
      </button> :
      <button key={dir} type="button" disabled={scene.busy || !scene.ready} aria-label={'Повернуть куб ' + directions[dir]}
        title={'Сменить жанр — повернуть куб ' + directions[dir]} onClick={() => scene.rotate(dir)}>
        <Icon name={'arrow-' + dir} size={25}/>
      </button>)}
  </div>;
}
