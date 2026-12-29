import {useEffect, useEffectEvent, useRef, useState} from 'react';

export function useCubeScene({onScore, onSelect, onPoint, onError}) {
  const host = useRef(null);
  const backdrop = useRef(null);
  const engine = useRef(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  // Keep one scene and its pointer handlers across score and transport changes.
  const score = useEffectEvent(onScore);
  const select = useEffectEvent(onSelect);
  const point = useEffectEvent(onPoint);
  const report = useEffectEvent(onError);

  useEffect(() => {
    let cancelled = false;
    import('../cube-scene').then(({createCubeScene}) => {
      if (cancelled || !host.current || !backdrop.current) return;
      engine.current = createCubeScene(host.current, backdrop.current, {
        onScore: score, onBusy: setBusy, onSelect: select, onPoint: point,
      });
      setReady(true);
    }).catch(() => {
      if (!cancelled) report('Не удалось открыть сцену. Обновите страницу.');
    });
    return () => {
      cancelled = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  function focus() {
    host.current?.focus({preventScroll: true, focusVisible: false});
  }

  function rotate(direction) {
    engine.current?.rotate(direction);
  }

  function turnLayer({row, col}, direction) {
    engine.current?.moveScreen(row, col, direction);
  }

  return {host, backdrop, engine, ready, busy, focus, rotate, turnLayer};
}
