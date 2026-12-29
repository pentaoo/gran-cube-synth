import * as T from 'three';
import { createVectorCube } from './vector-cube';
import { createLitCube } from './lit-cube';
import { createTrackpadSwipe } from './trackpad-swipe';
import { createSpace } from './space';
import { approach,createLightEffects } from './scene-motion';
import { unit,half,stickers,stickerSides,screenMove,readFace,releaseAngle,destination,turnDirections } from './cube-score';
const ease=t=>t*t*(3-2*t);
function settle(t){
  if(t<=.79)return ease(t/.79)*1.037;
  return 1+.037*(1-ease((t-.79)/.21));
}
function snap(t){
  const u=t-1;
  return 1+2.02*u**3+1.02*u**2;
}
// Frame the cube across the shorter dimension of the stage in either orientation.
const shortSideFov=42;
const blockSize=.93;
const initialSpacing=.985;
const pushDuration=190;
const pushAttack=42;

export function createCubeScene(host, backdrop, callbacks) {
  const scene=new T.Scene(),world=new T.Group();scene.add(world);
  const camera=new T.PerspectiveCamera(shortSideFov,1,.06,80);
  const pieces=[],tiles=new Map();
  for(let y=1;y>=-1;y--)for(let z=1;z>=-1;z--)for(let x=-1;x<=1;x++){
    const grid=new T.Vector3(x,y,z), index=pieces.length;
    const mesh=new T.Object3D();
    const sides=stickers(grid,index);
    mesh.position.copy(grid).multiplyScalar(initialSpacing);
    // Keep the sound offset on the visible shell so layer turns use the exact grid positions.
    const shell=new T.Object3D();
    mesh.add(shell);
    world.add(mesh);
    const piece={mesh,shell,grid,sides,home:grid.clone(),glow:0,push:0};
    pieces.push(piece);
    sides.forEach((side,i)=>{
      if(!side)return;
      const {axis,sign}=stickerSides[i];
      tiles.set(side.key,{piece,normal:unit[axis].clone().multiplyScalar(sign)});
    });
  }

  const renderer=createLitCube(host,pieces,blockSize,invalidate)??createVectorCube(host,pieces,blockSize);
  const space=createSpace(backdrop);
  const el=renderer.surface;
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  let reduced=motionPreference.matches;
  const target=new T.Vector2(),view=new T.Vector2();
  let lastFrame=0,lastHover=null;
  const orientation=new T.Quaternion();
  let frontal=false;
  let flip=null,faceGrid,frontRows;
  let effects=createLightEffects();
  const spacing=initialSpacing;
  let turn=null,drag=null,tap=null;
  let raf=null,disposed=false;
  let hovered=null;
  let sounds=[];
  const pulses=new Float32Array(3);
  const visits=new Map();
  let lastGenre,visit=0;
  const rotationStep=new T.Quaternion();
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  const bounds=new T.Box3();
  const halfSize=new T.Vector3().setScalar(blockSize);
  const centre=new T.Vector3(),pointerAtFace=new T.Vector3(),localPoint=new T.Vector3();
  function invalidate(){
    if(!disposed&&!document.hidden&&raf==null)raf=requestAnimationFrame(frame);
  }
  function setHover(cell){
    if(hovered===cell)return;
    hovered=cell;
    el.style.cursor=!cell?'default':cell.direction?'pointer':'grab';
    invalidate();
  }
  function showSound({key,row,mode,start,attack,length,level,accent,kick,source}){
    const tile=tiles.get(key);
    if(!tile||disposed)return;
    const rise=T.MathUtils.clamp(attack*1000,22,170);
    const fade=T.MathUtils.clamp((length-attack)*850,row===2?120:225,row===1?480:320);
    const end=start+Math.max(rise+fade,kick?pushDuration:0);
    const now=performance.now();
    if(end<=now)return;
    sounds=sounds.filter(sound=>sound.end>now);
    sounds.push({...tile,row,mode,start,end,source,rise,fade,kick,
      strength:Math.min(.99,.46+level*1.48),accent});
    invalidate();
  }
  function clearSounds(source){
    sounds=sounds.filter(sound=>sound.source!==source);
    invalidate();
  }
  function animateSounds(time){
    pulses.fill(0);
    for(const piece of pieces){
      piece.glow=0;
      piece.push=0;
    }
    sounds=sounds.filter(sound=>sound.end>time);
    for(const {piece,row,normal,mode,start,rise,fade,strength,accent,kick} of sounds){
      const age=time-start;
      if(age<0)continue;
      const envelope=age<rise ? ease(age/rise) : Math.max(0,1-(age-rise)/fade)**2;
      const glow=strength*envelope;
      pulses[row]=Math.max(pulses[row],glow);
      if(glow>piece.glow){
        piece.glow=glow;
        piece.glowMode=mode;
        piece.glowNormal=normal;
        piece.glowRow=row;
      }
      if(!kick||!accent||reduced||age>=pushDuration)continue;
      const movement=age<pushAttack ? ease(age/pushAttack) : 1-ease((age-pushAttack)/(pushDuration-pushAttack));
      const push=.126*accent*movement;
      if(push>piece.push){
        piece.push=push;
        piece.pushNormal=normal;
      }
    }
    for(const {shell,push,pushNormal} of pieces){
      if(push)shell.position.copy(pushNormal).multiplyScalar(push);
      else if(shell.position.lengthSq())shell.position.set(0,0,0);
    }
  }
  // Orbit the camera, keeping the musical orientation and layer axes fixed.
  // The same world matrix drives both renderers and the picking ray.
  function positionCamera(){
    const pitch=frontal?0:.394-view.y*.115, yaw=frontal?0:.473+view.x*.145;
    const distance=frontal?6.22:7.02+.41*Math.min(0,view.y)**2;
    camera.position.setFromSphericalCoords(distance,half-pitch,yaw);
    camera.lookAt(0,0,0);
    if(!frontal){
      camera.translateX(-.115);
      camera.translateY(-.232);
    }
    camera.updateMatrixWorld();
    space.setView(view.x,view.y);
  }
  function setFrontal(value){
    if(drag)return;
    frontal=Boolean(value);
    view.set(0,0);target.set(0,0);
    lastHover=null;setHover(null);
    positionCamera();invalidate();
  }
  function cameraShortcut(e){
    if(e.code==='KeyF'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
      e.preventDefault();
      setFrontal(!frontal);
    }
  }
  host.addEventListener('keydown',cameraShortcut);
  function aim(e){
    if(frontal||reduced||e.pointerType==='touch'||drag||document.querySelector('dialog[open]'))return;
    target.set(e.clientX/window.innerWidth*2-1,e.clientY/window.innerHeight*2-1).clampScalar(-1,1);
    invalidate();
  }
  function center(){
    lastHover=null;
    if(drag)return;
    target.set(0,0);
    setHover(null);
    invalidate();
  }
  function motionChange(){
    reduced=motionPreference.matches;
    center();
  }
  function abortPointer(){
    tap=null;
    if(drag)up({pointerId:drag.id},true);
    center();
  }
  window.addEventListener('pointermove',aim,{passive:true});
  window.addEventListener('blur',abortPointer);
  document.documentElement.addEventListener('pointerleave',center);
  motionPreference.addEventListener('change',motionChange);

  function resize(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    if(drag)abortPointer();
    camera.aspect=w/h;
    const halfAngle=T.MathUtils.degToRad(shortSideFov/2);
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(halfAngle)/Math.min(1,camera.aspect)));
    camera.updateProjectionMatrix();
    space.resize(host);
    positionCamera();
    renderer.resize(camera,h,w);invalidate();
  }
  const observer=new ResizeObserver(resize);observer.observe(host);observer.observe(backdrop);resize();
  function updateScore(){
    const {cells,rows,mode}=readFace(pieces,orientation);
    faceGrid=cells;frontRows=rows;
    if(lastGenre==null)setSounding(mode);
    if(lastGenre!==mode){visits.set(mode,++visit);lastGenre=mode;}
    callbacks.onScore(faceGrid,mode);
  }
  // A turn can be queued for the next bar. Change light with the audible
  // preset, not when the geometry first passes its halfway point.
  function setSounding(mode){
    renderer.setGenre(mode);
    space.setGenre(mode);
    invalidate();
  }
  function finishFlip(){
    orientation.copy(flip.end).normalize();
    world.quaternion.copy(orientation);
    flip=null;updateScore();callbacks.onBusy(false);
  }
  function rotate(direction,duration=295){
    if(turn||flip||drag)return false;
    flip={...destination(orientation,direction),from:orientation.clone(),start:performance.now(),duration:Math.min(295,duration)};
    setHover(null);callbacks.onBusy(true);
    if(document.hidden||reduced){finishFlip();invalidate();}
    else invalidate();
    return true;
  }
  const swipe=createTrackpadSwipe((direction,duration)=>rotate(direction,duration));
  function onWheel(e){
    if(e.ctrlKey||e.metaKey)return;
    if(!e.deltaX&&!e.deltaY)return;
    e.preventDefault();
    const scale=e.deltaMode===1?16:e.deltaMode===2?host.clientHeight:1;
    swipe(e.deltaX*scale,e.deltaY*scale,performance.now());
  }
  host.addEventListener('wheel',onWheel,{passive:false});
  function moveScreen(row,col,direction){
    const {axis,layer,dir}=screenMove(orientation,row,col,direction);
    return move(axis,layer,dir);
  }
  function begin(move){
    const pivot=new T.Group();world.add(pivot);
    const group=pieces.filter(p=>p.grid[move.axis]===move.layer);
    for(const p of group){p.mesh.position.copy(p.grid).multiplyScalar(spacing);pivot.attach(p.mesh);}
    turn={...move,pivot,group,angle:0,from:0,to:null,start:0,duration:0,
      highlight:new Set(group.map(piece=>piece.mesh))};
    setHover(null);
  }
  function land(angle){
    turn.from=turn.angle;turn.to=angle;turn.start=performance.now();
    turn.duration=Math.max(136,Math.abs(angle-turn.angle)*160);
    if(reduced||document.hidden)finish();
    invalidate();
  }
  function openSeam(){
    // Move neighbouring slices apart while the selected slice is in motion.
    // Their signed lattice coordinates never change during the gesture.
    const {axis,layer,angle}=turn;
    const amount=reduced?0:Math.max(0,Math.sin(Math.abs(angle)*2));
    const gap=.069*amount;
    for(const p of pieces){
      const offset=layer===0 ? p.grid[axis] : p.grid[axis]===layer ? layer : 0;
      p.mesh.position[axis]=p.grid[axis]*spacing+offset*gap;
      p.seam=p.grid[axis]===layer?amount:0;
    }
  }
  function finish(){
    const t=turn, angle=t.to;t.pivot.rotation[t.axis]=angle;t.pivot.updateMatrixWorld(true);
    for(const p of t.group){
      world.attach(p.mesh);
      p.grid.applyAxisAngle(unit[t.axis],angle).round();
      p.mesh.quaternion.normalize();p.mesh.position.copy(p.grid).multiplyScalar(spacing);
    }
    for(const p of pieces){p.mesh.position.copy(p.grid).multiplyScalar(spacing);p.seam=0;}
    world.remove(t.pivot);

    turn=null;
    if(angle)updateScore();
    callbacks.onBusy(false);
  }
  function move(axis,layer,dir){
    if(flip||turn||drag)return false;
    begin({axis,layer});callbacks.onBusy(true);land(dir*half);
    return true;
  }
  function perform(kind){
    if(turn||drag||flip)return false;
    if(kind==='genre'){
      // Prefer adjacent faces that have been heard least recently.
      const options=Object.keys(turnDirections).map(dir=>({dir,age:visits.get(destination(orientation,dir).mode)??0}));
      const oldest=Math.min(...options.map(o=>o.age));
      const choices=options.filter(o=>o.age===oldest);
      return rotate(choices[Math.floor(Math.random()*choices.length)].dir,420);
    }
    const row=Math.floor(Math.random()*3),col=Math.floor(Math.random()*3);
    const dirs=Object.keys(turnDirections);
    return moveScreen(row,col,dirs[Math.floor(Math.random()*dirs.length)]);
  }
  function hit(e){
    const rect=el.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
    ray.setFromCamera(pointer,camera);
    // Pick the nearest actual block, including its kick offset. The old
    // single bounding box mapped the entire top and side to front-row cells.
    let best=Infinity,cell=null;
    for(const p of pieces){
      centre.setFromMatrixPosition(p.shell.matrixWorld);
      bounds.setFromCenterAndSize(centre,halfSize);
      const point=ray.ray.intersectBox(bounds,pointerAtFace);
      if(!point)continue;
      const distance=ray.ray.origin.distanceToSquared(point);
      if(distance>=best)continue;
      best=distance;
      localPoint.copy(point).sub(centre);
      const {x,y,z}=localPoint;
      const col=1+Math.round(centre.x/spacing),row=1-Math.round(centre.y/spacing);
      if(z>Math.max(Math.abs(x),Math.abs(y))){
        cell=faceGrid[row]?.[col];
      }else{
        cell={direction:y>x?'down':'left',row,col};
      }
    }
    return cell;
  }
  function down(e){
    tap=null;
    if(flip||drag||turn||e.button!==0)return;
    const cell=hit(e);
    if(!cell)return;
    target.copy(view);
    lastHover=null;
    setHover(cell);
    if(!cell.direction)callbacks.onPoint?.(cell);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cell,moved:false,started:e.timeStamp};
    el.setPointerCapture(e.pointerId);
  }
  function onMove(e){
    if(!drag){
      if(e.pointerType==='touch')return;
      lastHover={clientX:e.clientX,clientY:e.clientY};
      setHover(!flip&&!turn?hit(e):null);
      return;
    }
    if(drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)<6&&!drag.moved)return;
    drag.moved=true;
    if(!turn){
      drag.horizontal=Math.abs(dx)>=Math.abs(dy);
      const {axis,layer,dir}=screenMove(orientation,drag.cell.row,drag.cell.col,drag.horizontal?'right':'down');
      drag.sign=dir;
      begin({axis,layer});
      callbacks.onBusy(true);host.classList.add('dragging');
    }
    const delta=drag.horizontal?dx:dy;
    turn.angle=reduced?0:T.MathUtils.clamp(delta/(Math.min(el.clientWidth,el.clientHeight)*.29),-1,1)*half*drag.sign;
    turn.pivot.rotation[turn.axis]=turn.angle;
    invalidate();
  }
  function up(e,cancel=false){
    if(!drag||e.pointerId!==drag.id)return;
    const {cell,moved}=drag;
    if(!cancel&&!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6)onMove(e);
    if(turn){
      const delta=drag.horizontal?e.clientX-drag.x:e.clientY-drag.y;
      land(releaseAngle(delta,e.timeStamp-drag.started,drag.sign,cancel));
    }
    const tapped=!drag.moved;
    drag=null;
    host.classList.remove('dragging');
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    setHover(null);
    if(tapped&&!cancel)tap=cell;
  }
  // Show a modal on click, not pointerup. A touch synthesises a subsequent
  // click that would otherwise hit the newly mounted dialog's backdrop.
  function select(){
    const cell=tap;
    tap=null;
    if(!cell||drag||turn||flip)return;
    if(cell.direction)rotate(cell.direction);
    else callbacks.onSelect(cell);
  }
  const release=e=>up(e), cancel=e=>up(e,true);
  el.addEventListener('click',select);
  el.addEventListener('pointerleave',()=>{lastHover=null;setHover(null);});
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',onMove);
  el.addEventListener('pointerup',release);el.addEventListener('pointercancel',cancel);el.addEventListener('lostpointercapture',cancel);
  function frame(t){
    raf=null;
    if(disposed||document.hidden)return;
    if(!view.equals(target)){
      const amount=reduced?1:1-Math.exp(-Math.min(32,t-lastFrame)/115);
      view.set(approach(view.x,target.x,amount),approach(view.y,target.y,amount));
      positionCamera();
      if(lastHover&&!flip&&!turn){
        setHover(hit(lastHover));
      }
    }
    lastFrame=t;
    if(flip){
      const u=T.MathUtils.clamp((t-flip.start)/(reduced?60:flip.duration),0,1);
      const angle=flip.angle*(reduced?u:settle(u));
      rotationStep.setFromAxisAngle(unit[flip.axis],angle);
      world.quaternion.copy(flip.from).premultiply(rotationStep);
      if(u===1)finishFlip();
    }
    if(turn&&turn.to!==null){
      const u=Math.min(1,(t-turn.start)/turn.duration);
      const progress=Math.max(0,u);
      const motion=reduced || !turn.to ? ease(progress) : snap(progress);
      turn.angle=T.MathUtils.lerp(turn.from,turn.to,motion);turn.pivot.rotation[turn.axis]=turn.angle;
      if(u>=1)finish();
    }
    if(turn)openSeam();
    const highlight=turn?.highlight??(!flip&&!turn&&!hovered?.direction?frontRows[hovered?.row]:null);
    animateSounds(t);
    const fx=effects.read(t,reduced);
    const tinting=space.render(t,pulses,reduced,fx);
    const relighting=renderer.render(scene,world,camera,highlight,t,fx);
    if(!view.equals(target)||flip||turn?.to!=null||relighting||tinting||sounds.length||fx.changing)invalidate();
  }
  function visibility(){
    if(!document.hidden){invalidate();return;}
    cancelAnimationFrame(raf);raf=null;
    if(drag)up({pointerId:drag.id},true);
    if(flip)finishFlip();
    if(turn&&turn.to!=null)finish();
    setHover(null);
  }
  function reset(){
    abortPointer();
    if(turn)world.remove(turn.pivot);
    turn=null;flip=null;orientation.identity();world.quaternion.identity();
    for(const p of pieces){
      if(p.mesh.parent!==world)world.add(p.mesh);
      p.grid.copy(p.home);p.mesh.position.copy(p.grid).multiplyScalar(spacing);
      p.mesh.quaternion.identity();p.shell.position.set(0,0,0);p.seam=0;
    }
    sounds=[];effects=createLightEffects();visits.clear();visit=0;lastGenre=null;
    setFrontal(false);updateScore();callbacks.onBusy(false);invalidate();
  }
  document.addEventListener('visibilitychange',visibility);
  updateScore();invalidate();
  return {
    rotate,moveScreen,perform,showSound,clearSounds,setSounding,reset,setFrontal,
    setEffects(active,depth,bpm){effects.set(active,depth,bpm);invalidate();},
    dispose(){
      disposed=true;cancelAnimationFrame(raf);observer.disconnect();
      window.removeEventListener('pointermove',aim);
      window.removeEventListener('blur',abortPointer);
      document.documentElement.removeEventListener('pointerleave',center);
      motionPreference.removeEventListener('change',motionChange);
      document.removeEventListener('visibilitychange',visibility);host.removeEventListener('wheel',onWheel);
      host.removeEventListener('keydown',cameraShortcut);
      renderer.dispose();
    }
  };
}
