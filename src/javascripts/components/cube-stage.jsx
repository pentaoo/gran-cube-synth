import React from 'react';
import {Icon} from './ui-icons';

const directions = {ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down'};

export function CubeStage({scene, selected, onEdit, onEditRow, error, onDismiss}) {
  const {host, ready, busy} = scene;

  function onKeyDown(event) {
    if (event.repeat || busy || !ready || event.metaKey || event.ctrlKey || event.altKey) return;
    if (/^[1-3]$/.test(event.key)) {
      onEditRow(Number(event.key) - 1);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      onEdit(selected);
      return;
    }
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    if (event.shiftKey) scene.turnLayer(selected, direction);
    else scene.rotate(direction);
  }

  return <div className="cube-stage">
    <div ref={host} className="scene" tabIndex="0" role="group" aria-describedby="cube-guide"
      aria-label="Музыкальный куб. Стрелки меняют жанр, Shift со стрелкой поворачивает слой. Клавиши от 1 до 3 открывают настройки мелодии, баса и барабанов."
      onKeyDown={onKeyDown}/>
    {!ready && !error && <div className="loading">Собираем куб…</div>}
    {error && <div className="error" role="alert">{error}<button onClick={onDismiss} aria-label="Закрыть"><Icon name="close"/></button></div>}
  </div>;
}
