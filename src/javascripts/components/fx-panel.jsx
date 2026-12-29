import React,{useEffect,useRef,useState} from 'react';
import {Icon} from './ui-icons';

const pads = [
  {id:'filter', name:'Фильтр', key:'Q', description:'Прибирает верх, оставляя бас и тёплый гул.'},
  {id:'echo', name:'Эхо', key:'W', description:'Пускает затухающие повторы в темпе.'},
  {id:'room', name:'Зал', key:'E', description:'Оставляет объёмный хвост вокруг звука.'},
  {id:'repeat', name:'Дробь', key:'A', description:'Зацикливает последнюю шестнадцатую.', digital:true},
  {id:'crush', name:'Биткраш', key:'S', description:'Добавляет зерно и цифровой хруст.', digital:true},
  {id:'tape', name:'Лента', key:'D', description:'Замедляет звук до остановки, как ленту.', digital:true},
];
const activation = new Set(['Space','Enter','NumpadEnter']);

export function FxPanel({engine, audio, playing, blocked, open, onOpen}) {
  const [amount, setAmount] = useState(70);
  const depth = useRef(.7);
  const [active, setActive] = useState(() => new Set());
  const [ready, setReady] = useState('idle');
  const held = useRef(new Map());
  const pulse = useRef(null);
  const tab = useRef(null);
  const dock = useRef(null);
  const armed = open && playing && !blocked;

  function publish() {
    const next = new Set(held.current.values());
    setActive(next);
    audio.current?.updateLiveEffects(next, depth.current);
    engine.current?.setEffects?.(next,depth.current,audio.current?.currentBpm);
  }
  function press(id, origin) {
    held.current.set(origin, id);
    publish();
  }
  function release(origin) {
    if (held.current.delete(origin)) publish();
  }
  function clear() {
    clearTimeout(pulse.current);
    if (!held.current.size) return;
    held.current.clear();
    publish();
  }
  function setOpen(value) {
    if (!value) {
      clear();
      tab.current?.focus({preventScroll:true});
    }
    onOpen(value);
  }

  useEffect(() => {
    if (!armed) return;
    const instrument = audio.current;
    let cancelled = false;
    setReady('loading');
    void instrument.openLiveEffects().then(available => {
      if (!cancelled) setReady(available ? 'ready' : 'error');
    }).catch(() => {
      if (!cancelled) setReady('error');
    });
    return () => {
      cancelled = true;
      clear();
      instrument.closeLiveEffects();
      setReady('idle');
    };
  }, [armed, audio]);

  useEffect(() => {
    if (!open) return;
    const keyDown = event => {
      if (event.code === 'Escape' && !blocked) {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (!armed || event.repeat || event.metaKey || event.ctrlKey || event.altKey
        || event.target.closest?.('input, textarea, select, [contenteditable=true]')) return;
      const pad = pads.find(pad => 'Key' + pad.key === event.code);
      if (!pad || (pad.digital && ready !== 'ready')) return;
      event.preventDefault();
      press(pad.id, event.code);
    };
    const keyUp = event => release(event.code);
    const outside = event => {
      if(!blocked && !dock.current?.contains(event.target) && !event.target.closest?.('button')) {
        clear();
        onOpen(false);
      }
    };
    const visibility = () => { if (document.hidden) clear(); };
    document.addEventListener('pointerdown', outside);
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('keyup', keyUp);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [open, armed, blocked, ready, onOpen]);

  const selected = pads.findLast(pad => active.has(pad.id));
  const help = selected?.description ?? (!playing ? 'Запустите музыку, чтобы включить эффекты.'
    : ready === 'error' ? 'Цифровые эффекты недоступны в этом браузере.' : 'Удерживайте пэд, чтобы применить эффект.');
  return <aside ref={dock} className="fx-dock" aria-label="Звуковые эффекты">
    <button type="button" ref={tab} className="fx-tab" aria-expanded={open} aria-controls="fx-depth fx-panel"
      aria-label={open?'Свернуть эффекты':'Открыть эффекты'} onClick={()=>setOpen(!open)}>
      <Icon name="fx" size={18}/><span>FX</span>
    </button>
    <div className="fx-popover" hidden={!open}>
      <div className="fx-amount" id="fx-depth">
        <label htmlFor="fx-amount">Весь микс · глубина</label>
        <input id="fx-amount" type="range" min="0" max="100" value={amount}
          onChange={event=>{
            const value=Number(event.target.value);
            depth.current = value/100;
            setAmount(value);
            publish();
          }}/>
        <output htmlFor="fx-amount">{amount}%</output>
      </div>
      <div className="fx-body" id="fx-panel">
        <p className="fx-help">{help}</p>
        <div className="fx-pads">
          {pads.map(pad=><button type="button" key={pad.id} className="fx-pad"
            aria-pressed={active.has(pad.id)} aria-keyshortcuts={pad.key} aria-description={pad.description}
            title={pad.description} disabled={!armed || (pad.digital && ready !== 'ready')}
            onPointerDown={event=>{
              if (event.currentTarget.disabled || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              press(pad.id, event.pointerId);
            }}
            onPointerUp={event=>release(event.pointerId)}
            onPointerCancel={event=>release(event.pointerId)}
            onLostPointerCapture={event=>release(event.pointerId)}
            onKeyDown={event=>{
              if (!activation.has(event.code)) return;
              event.preventDefault();
              if (!event.repeat) press(pad.id, event.code);
            }}
            onKeyUp={event=>{
              if (!activation.has(event.code)) return;
              event.preventDefault();
              release(event.code);
            }}
            onBlur={()=>activation.forEach(release)}
            onClick={event=>{
              // Assistive activation can dispatch a click without a key or pointer event.
              if (event.detail !== 0) return;
              clearTimeout(pulse.current);
              press(pad.id, 'pulse');
              pulse.current = setTimeout(()=>release('pulse'), 650);
            }}>
            <Icon name={pad.id} size={20}/><kbd aria-hidden="true">{pad.key}</kbd><span>{pad.name}</span>
          </button>)}
        </div>
      </div>
    </div>
  </aside>;
}
