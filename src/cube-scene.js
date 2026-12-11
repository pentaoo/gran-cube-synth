import * as T from 'three';
import { createVectorCube } from './vector-cube';
import { createLitCube } from './lit-cube';
import { facePatterns } from './patterns';
import { stationFaces } from './modes';
import { createTrackpadSwipe } from './trackpad-swipe';
const axes=['x','y','z'];
const unit={x:new T.Vector3(1,0,0),y:new T.Vector3(0,1,0),z:new T.Vector3(0,0,1)};
const half=Math.PI/2;
// Three.js RoundedBoxGeometry material order is +X, -X, +Y, -Y, +Z, -Z.
const stickerSides=[
  {axis:'x', sign:1, face:3, row:p=>1-p.y, col:p=>1-p.z},
  {axis:'x', sign:-1, face:1, row:p=>1-p.y, col:p=>1+p.z},
  {axis:'y', sign:1, face:4, row:p=>1+p.z, col:p=>1+p.x},
  {axis:'y', sign:-1, face:5, row:p=>1-p.z, col:p=>1+p.x},
  {axis:'z', sign:1, face:0, row:p=>1-p.y, col:p=>1+p.x},
  {axis:'z', sign:-1, face:2, row:p=>1-p.y, col:p=>1-p.x},
];
const ease=t=>t*t*(3-2*t);
const identity=new T.Quaternion();
const turnDirections={
  left: ['y',-1], right: ['y',1], up: ['x',1], down: ['x',-1],
};
function settle(t){
  if(t<=.79)return ease(t/.79)*1.037;
  return 1+.037*(1-ease((t-.79)/.21));
}
function snap(t){
  const u=t-1;
  return 1+2.02*u**3+1.02*u**2;
}
// Frame the cube across the shorter dimension of the stage in either orientation.
const shortSideFov=35;
const blockSize=.93;
const initialSpacing=.985;
const pushDuration=190;
const pushAttack=42;
function vectorAxis(v){return axes.reduce((best,axis)=>Math.abs(v[axis])>Math.abs(v[best])?axis:best,'x');}

export function createCubeScene(host, callbacks) {
  const scene=new T.Scene(),world=new T.Group();scene.add(world);
  const camera=new T.PerspectiveCamera(shortSideFov,1,.06,80);
  const pieces=[],tiles=new Map();
  for(let y=1;y>=-1;y--)for(let z=1;z>=-1;z--)for(let x=-1;x<=1;x++){
    const grid=new T.Vector3(x,y,z), index=pieces.length;
    const mesh=new T.Object3D();
    const sides=stickerSides.map(({axis,sign,face,row,col})=>{
      if(grid[axis]!==sign)return null;
      const pattern=facePatterns[face][row(grid)*3+col(grid)];
      const key=index+':'+axis+sign;
      return {key,pattern};
    });
    mesh.position.copy(grid).multiplyScalar(initialSpacing);
    // Keep the sound offset on the visible shell so layer turns use the exact grid positions.
    const shell=new T.Object3D();
    mesh.add(shell);
    world.add(mesh);
    const piece={mesh,shell,grid,sides,glow:0,push:0};
    pieces.push(piece);
    sides.forEach((side,i)=>{
      if(!side)return;
      const {axis,sign}=stickerSides[i];
      tiles.set(side.key,{piece,normal:unit[axis].clone().multiplyScalar(sign)});
    });
  }

  const renderer=createLitCube(host,pieces,blockSize,invalidate)??createVectorCube(host,pieces,blockSize);
  const el=renderer.surface;
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  const reduced=motionPreference.matches;
  const orientation=identity.clone();
  let flip=null,faceGrid,frontRows;
  const frontVector=unit.z.clone(), localAxis=new T.Vector3(), inverse=new T.Quaternion();
  const spacing=initialSpacing;
  let turn=null,drag=null;
  let raf=null,disposed=false;
  let hoveredRow=null;
  let sounds=[];
  const visits=new Map();
  let lastGenre,visit=0;
  const rotationStep=new T.Quaternion();
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  const extent=spacing+blockSize/2;
  const bounds=new T.Box3(new T.Vector3(-extent,-extent,-extent),new T.Vector3(extent,extent,extent));
  const pointerAtFace=new T.Vector3();
  function invalidate(){
    if(!disposed&&!document.hidden&&raf==null)raf=requestAnimationFrame(frame);
  }
  function setHover(row){
    if(hoveredRow===row)return;
    hoveredRow=row;invalidate();
  }
  function showSound({key,mode,start,attack,length,level,accent,source}){
    const tile=tiles.get(key);
    if(!tile||disposed)return;
    const rise=T.MathUtils.clamp(attack*1000,18,170);
    const fade=T.MathUtils.clamp((length-attack)*850,90,360);
    const end=start+Math.max(rise+fade,accent ? pushDuration : 0);
    const now=performance.now();
    if(end<=now)return;
    sounds=sounds.filter(sound=>sound.end>now);
    sounds.push({...tile,mode,start,end,source,rise,fade,strength:Math.min(.94,.40+level*1.35),accent});
    invalidate();
  }
  function clearSounds(source){
    sounds=sounds.filter(sound=>sound.source!==source);
    invalidate();
  }
  function animateSounds(time){
    for(const piece of pieces){
      piece.glow=0;
      piece.push=0;
    }
    sounds=sounds.filter(sound=>sound.end>time);
    for(const {piece,normal,mode,start,rise,fade,strength,accent} of sounds){
      const age=time-start;
      if(age<0)continue;
      const envelope=age<rise ? ease(age/rise) : Math.max(0,1-(age-rise)/fade)**2;
      const glow=strength*envelope;
      if(glow>piece.glow){
        piece.glow=glow;
        piece.glowMode=mode;
      }
      if(!accent||motionPreference.matches||age>=pushDuration)continue;
      const movement=age<pushAttack ? ease(age/pushAttack) : 1-ease((age-pushAttack)/(pushDuration-pushAttack));
      const push=.098*accent*movement;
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
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    camera.aspect=w/h;
    const halfAngle=T.MathUtils.degToRad(shortSideFov/2);
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(halfAngle)/Math.min(1,camera.aspect)));
    camera.position.set(3.05,2.1,7.6);
    camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    renderer.resize(camera,h,w);invalidate();
  }
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  function updateScore(){
    inverse.copy(orientation).invert();
    frontVector.copy(unit.z).applyQuaternion(inverse).round();
    const axis=vectorAxis(frontVector);
    const face=stickerSides.find(side=>side.axis===axis && side.sign===frontVector[axis]).face;
    const mode=stationFaces[face];
    faceGrid=Array.from({length:3},()=>Array(3));
    frontRows=Array.from({length:3},()=>new Set());
    for(const p of pieces){
      const position=p.grid.clone().applyQuaternion(orientation).round();
      if(position.z!==1)continue;
      const localFront=frontVector.clone().applyQuaternion(p.mesh.quaternion.clone().invert()).round();
      const side=vectorAxis(localFront);
      const materialIndex=axes.indexOf(side)*2+(localFront[side]<0?1:0);
      const sticker=p.sides[materialIndex];
      const row=1-position.y,col=position.x+1;
      const cell={...sticker,row,col};
      faceGrid[row][col]=cell;
      frontRows[row].add(p.mesh);

    }
    if(lastGenre!==mode){visits.set(mode,++visit);lastGenre=mode;}
    applyLook(mode);
    callbacks.onScore(faceGrid,mode);
  }
  function applyLook(mode){
    renderer.setGenre(mode);
  }
  function destination(direction){
    const [axis,sign]=turnDirections[direction];
    const angle=(axis==='x'?-sign:sign)*half;
    const end=orientation.clone().premultiply(new T.Quaternion().setFromAxisAngle(unit[axis],angle));
    const front=unit.z.clone().applyQuaternion(end.clone().invert()).round();
    const side=vectorAxis(front);
    const mode=stationFaces[stickerSides.find(s=>s.axis===side&&s.sign===front[side]).face];
    return {axis,angle,end,mode};
  }
  function finishFlip(){
    orientation.copy(flip.end).normalize();
    world.quaternion.copy(orientation);
    flip=null;updateScore();callbacks.onBusy(false);
  }
  function rotate(direction,duration=480){
    if(turn||flip||drag)return false;
    flip={...destination(direction),from:orientation.clone(),start:performance.now(),duration,lookChanged:false};
    setHover(null);callbacks.onBusy(true);
    if(document.hidden)finishFlip();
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
    const [screenAxis,sign]=turnDirections[direction];
    localAxis.copy(unit[screenAxis]).applyQuaternion(inverse).round();
    const axis=vectorAxis(localAxis);
    const layer=localAxis[axis]*(screenAxis==='x'?col-1:1-row);
    return move(axis,layer,(screenAxis==='x'?-sign:sign)*localAxis[axis]);
  }
  function begin(move){
    const pivot=new T.Group();world.add(pivot);
    const group=pieces.filter(p=>p.grid[move.axis]===move.layer);
    for(const p of group){p.mesh.position.copy(p.grid).multiplyScalar(spacing);pivot.attach(p.mesh);}
    turn={...move,pivot,group,angle:0,from:0,to:null,start:0,duration:0};
  }
  function land(angle){
    turn.from=turn.angle;turn.to=angle;turn.start=performance.now();turn.duration=reduced?45:Math.max(185,Math.abs(angle-turn.angle)*236);

    invalidate();
  }
  function finish(){
    const t=turn, angle=t.to;t.pivot.rotation[t.axis]=angle;t.pivot.updateMatrixWorld(true);
    for(const p of t.group){
      world.attach(p.mesh);
      p.grid.applyAxisAngle(unit[t.axis],angle).round();
      p.mesh.quaternion.normalize();p.mesh.position.copy(p.grid).multiplyScalar(spacing);
    }
    world.remove(t.pivot);

    turn=null;
    if(angle)updateScore();
    callbacks.onBusy(false);
  }
  function move(axis,layer,dir){
    if(flip||turn||drag)return false;
    begin({axis,layer});callbacks.onBusy(true);land(dir*half);
    if(document.hidden)finish();
    return true;
  }
  function perform(kind){
    if(turn||drag||flip)return false;
    if(kind==='genre'){
      // Prefer adjacent faces that have been heard least recently.
      const options=Object.keys(turnDirections).map(dir=>({dir,age:visits.get(destination(dir).mode)??0}));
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
    const point=ray.ray.intersectBox(bounds,pointerAtFace);
    if(!point)return null;
    const col=1+Math.round(point.x/spacing),row=1-Math.round(point.y/spacing);
    return faceGrid[row]?.[col];
  }
  function down(e){
    if(flip||drag||turn||e.button!==0)return;
    const cell=hit(e);
    if(!cell)return;
    setHover(cell.row);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cell,moved:false,started:e.timeStamp};
    el.setPointerCapture(e.pointerId);
  }
  function onMove(e){
    if(!drag){
      setHover((!flip&&!turn?hit(e)?.row:null)??null);
      el.style.cursor=hoveredRow==null?'default':'grab';
      return;
    }
    if(drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)<6&&!drag.moved)return;
    drag.moved=true;
    if(!turn){
      drag.horizontal=Math.abs(dx)>=Math.abs(dy);
      const screenAxis=drag.horizontal?'y':'x';
      localAxis.copy(unit[screenAxis]).applyQuaternion(inverse).round();
      const axis=vectorAxis(localAxis);
      drag.sign=localAxis[axis];
      const layer=drag.sign*(drag.horizontal?1-drag.cell.row:drag.cell.col-1);
      begin({axis,layer});
      turn.highlight=new Set(turn.group.map(piece=>piece.mesh));
      callbacks.onBusy(true);host.classList.add('dragging');
    }
    const delta=drag.horizontal?dx:dy;
    turn.angle=T.MathUtils.clamp(delta/(Math.min(el.clientWidth,el.clientHeight)*.29),-1,1)*half*drag.sign;
    turn.pivot.rotation[turn.axis]=turn.angle;
    invalidate();
  }
  function up(e,cancel=false){
    if(!drag||e.pointerId!==drag.id)return;
    const {cell,moved}=drag;
    if(!cancel&&!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6)onMove(e);
    if(turn){
      const delta=drag.horizontal?e.clientX-drag.x:e.clientY-drag.y;
      const speed=Math.abs(delta)/Math.max(1,e.timeStamp-drag.started);
      const commit=Math.abs(delta)>=18||(Math.abs(delta)>=8&&speed>.18);
      land(!cancel&&commit?Math.sign(delta)*drag.sign*half:0);
    }
    const tapped=!drag.moved;
    drag=null;
    host.classList.remove('dragging');
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    if(tapped&&!cancel)callbacks.onSelect(cell);
  }
  const release=e=>up(e), cancel=e=>up(e,true);
  el.addEventListener('pointerleave',()=>setHover(null));
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',onMove);
  el.addEventListener('pointerup',release);el.addEventListener('pointercancel',cancel);el.addEventListener('lostpointercapture',cancel);
  function frame(t){
    raf=null;
    if(disposed||document.hidden)return;
    if(flip){
      const u=T.MathUtils.clamp((t-flip.start)/(reduced?60:flip.duration),0,1);
      const angle=flip.angle*(reduced?u:settle(u));
      rotationStep.setFromAxisAngle(unit[flip.axis],angle);
      world.quaternion.copy(flip.from).premultiply(rotationStep);
      if(!flip.lookChanged&&u>.43){applyLook(flip.mode);flip.lookChanged=true;}
      if(u===1)finishFlip();
    }
    if(turn&&turn.to!==null){
      const u=Math.min(1,(t-turn.start)/turn.duration);
      const progress=Math.max(0,u);
      const motion=reduced || !turn.to ? ease(progress) : snap(progress);
      turn.angle=T.MathUtils.lerp(turn.from,turn.to,motion);turn.pivot.rotation[turn.axis]=turn.angle;
      if(u>=1)finish();
    }
    const highlight=turn?.highlight??(!flip&&!turn?frontRows[hoveredRow]:null);
    animateSounds(t);
    const relighting=renderer.render(scene,world,camera,highlight,t);
    if(flip||turn?.to!=null||relighting||sounds.length)invalidate();
  }
  function visibility(){
    if(!document.hidden){invalidate();return;}
    cancelAnimationFrame(raf);raf=null;
    if(drag)up({pointerId:drag.id},true);
    if(flip)finishFlip();
    if(turn&&turn.to!=null)finish();
    setHover(null);
  }
  document.addEventListener('visibilitychange',visibility);
  updateScore();invalidate();
  return {
    rotate,moveScreen,perform,showSound,clearSounds,
    dispose(){
      disposed=true;cancelAnimationFrame(raf);observer.disconnect();
      document.removeEventListener('visibilitychange',visibility);host.removeEventListener('wheel',onWheel);
      renderer.dispose();
    }
  };
}
