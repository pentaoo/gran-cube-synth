import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { canvasRenderer } from './canvas-renderer';
import { makeCubeFinishes } from './block-materials';
import { makeRowSleeves } from './row-sleeves';
import { facePatterns } from './patterns';
import { firstStation, modes, stationFaces } from './modes';
import { createTrackpadSwipe } from './trackpad-swipe';
import { approach, approachColor } from './scene-motion';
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
// Define the lens across the shorter viewport dimension, including portrait layouts.
const shortSideFov=104;
const orbitRadiusInHalfExtents=2.2;
const blockSize=.93;
const initialSpacing=1.17;
function lamp(scene,colour,power,at) {
  const light=new T.DirectionalLight(colour,power);light.position.set(...at);scene.add(light);return light;
}
function vectorAxis(v){return axes.reduce((best,axis)=>Math.abs(v[axis])>Math.abs(v[best])?axis:best,'x');}

export function createCubeScene(host, callbacks) {
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):canvasRenderer(canvas);
  if(gl){
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.3));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.91;
  }
  const el=renderer.domElement;el.setAttribute('aria-label','Куб из 27 парящих блоков');host.appendChild(el);
  const scene=new T.Scene(),world=new T.Group();scene.add(world);
  let env;
  if(gl){
    const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
    env=pmrem.fromScene(room,.04);scene.environment=env.texture;pmrem.dispose();room.dispose();
  }
  const camera=new T.PerspectiveCamera(shortSideFov,1,.06,80);
  const key=lamp(scene,0xfff4e4,2.35,[-4.5,8,4.5]);key.castShadow=true;
  key.shadow.mapSize.set(512,512);Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:22});
  key.shadow.normalBias=.026;key.shadow.bias=-.0003;
  const rim=lamp(scene,0xcfd9ff,.8,[5,2,-4]);
  scene.add(new T.HemisphereLight(0xfffaf3,0xa8a4ae,.34));
  const shade=document.createElement('canvas');shade.width=shade.height=256;
  const sc=shade.getContext('2d'),grad=sc.createRadialGradient(128,128,2,128,128,124);
  grad.addColorStop(0,'rgba(41,40,56,.32)');grad.addColorStop(.45,'rgba(49,47,58,.17)');grad.addColorStop(1,'rgba(54,55,65,0)');
  sc.fillStyle=grad;sc.fillRect(0,0,256,256);
  const shadowMap=new T.CanvasTexture(shade);
  const shadow=new T.Mesh(new T.PlaneGeometry(5.2,4.15),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}));
  shadow.rotation.x=-half;shadow.position.set(.18,-2.18,.04);scene.add(shadow);

  const geometry=new RoundedBoxGeometry(blockSize,blockSize,blockSize,2,.061);
  const finishes=makeCubeFinishes(), sleeves=makeRowSleeves(scene,blockSize), pieces=[];
  for(let y=1;y>=-1;y--)for(let z=1;z>=-1;z--)for(let x=-1;x<=1;x++){
    const grid=new T.Vector3(x,y,z), index=pieces.length;
    const mesh=new T.Mesh(geometry,stickerSides.map(()=>finishes.shell));
    const sides=stickerSides.map(({axis,sign,face,row,col},materialIndex)=>{
      if(grid[axis]!==sign)return null;
      const pattern=facePatterns[face][row(grid)*3+col(grid)];
      const key=index+':'+axis+sign;
      mesh.material[materialIndex]=finishes.engraving(pattern);
      return {key,pattern};
    });
    mesh.position.copy(grid).multiplyScalar(initialSpacing);
    mesh.userData.block=true;mesh.castShadow=mesh.receiveShadow=true;world.add(mesh);
    pieces.push({mesh,grid,sides});
  }

  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const orientation=identity.clone();
  let flip=null,pendingFlip=null,faceGrid,plates;
  const frontVector=unit.z.clone(), localAxis=new T.Vector3(), inverse=new T.Quaternion();
  const initialSkin=modes[firstStation].skin;
  const lightColor=new T.Color(initialSkin.rim), keyColor=new T.Color(initialSkin.key);
  let spacing=initialSpacing,targetSpacing=initialSpacing,turn=null,drag=null;
  let raf=null,lastFrame=null,shadowDirty=true,disposed=false;
  let focusedRow=null, hoveredRow=null, openedRow=null;
  const history=[],queue=[];
  const rotationStep=new T.Quaternion();
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  const frontPlane=new T.Plane(unit.z.clone()),pointerAtFace=new T.Vector3();
  const stageStyle=host.parentElement.style;
  const center=new T.Vector3(), upper=new T.Vector3(), lower=new T.Vector3();
  let frameWidth=0,frameHeight=0,baseZoom=.94,aimY=0,homeWidth=0,previousSpacing;
  function invalidate(){
    if(!disposed&&!document.hidden&&raf==null)raf=requestAnimationFrame(frame);
  }
  function setHover(row){
    if(hoveredRow===row)return;
    hoveredRow=row;invalidate();
  }
  function cameraPosition(amount){
    const distance=(spacing+blockSize/2)*orbitRadiusInHalfExtents;
    if(Math.abs(spacing-previousSpacing)>.0005||previousSpacing===undefined){
      previousSpacing=spacing;
      const verticalScale=baseZoom/Math.tan(T.MathUtils.degToRad(camera.fov/2));
      const pixels=frameHeight*verticalScale/(2*(distance-spacing-blockSize/2));
      homeWidth=(2*spacing+blockSize)*pixels;
      stageStyle.setProperty('--face-width',homeWidth+'px');
    }
    const focused=openedRow!=null&&!flip&&!turn&&!queue.length;
    const margin=frameWidth<660?22:128;
    const frameTarget=Math.min(752,frameWidth-margin,frameHeight*1.58);
    const zoomTarget=focused?baseZoom*Math.max(1,frameTarget/homeWidth):baseZoom;
    const zoom=approach(camera.zoom,zoomTarget,amount,.002);
    if(zoom!==camera.zoom){
      camera.zoom=zoom;
      camera.updateProjectionMatrix();
    }
    const targetY=focused?(1-openedRow)*spacing:0;
    aimY=approach(aimY,targetY,amount,.002);
    camera.position.set(0,aimY,distance);
    camera.lookAt(0,aimY,0);camera.updateMatrixWorld();
    return zoom!==zoomTarget||aimY!==targetY;
  }
  function projectOpenFaces(){
    if(openedRow==null||!plates||flip||turn)return;
    const inset=blockSize*.469;
    world.updateMatrixWorld(true);
    plates[openedRow].forEach(({mesh},col)=>{
      mesh.getWorldPosition(center);
      center.z+=blockSize/2;
      upper.set(center.x-inset,center.y+inset,center.z).project(camera);
      lower.set(center.x+inset,center.y-inset,center.z).project(camera);
      const projected={
        left:(upper.x+1)*frameWidth/2,top:(1-upper.y)*frameHeight/2,
        width:(lower.x-upper.x)*frameWidth/2,height:(upper.y-lower.y)*frameHeight/2,
      };
      for(const [side,value] of Object.entries(projected)){
        stageStyle.setProperty('--part-'+col+'-'+side,value.toFixed(2)+'px');
      }
    });
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    frameWidth=w;frameHeight=h;previousSpacing=undefined;
    camera.aspect=w/h;
    baseZoom=w<570?.84:.94;
    const halfAngle=T.MathUtils.degToRad(shortSideFov/2);
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(halfAngle)/Math.min(1,camera.aspect)));
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);cameraPosition(1);projectOpenFaces();
    invalidate();
  }
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  function updateScore(){
    paintOpenRow(false);
    inverse.copy(orientation).invert();
    frontVector.copy(unit.z).applyQuaternion(inverse).round();
    const axis=vectorAxis(frontVector);
    const face=stickerSides.find(side=>side.axis===axis && side.sign===frontVector[axis]).face;
    const mode=stationFaces[face];
    faceGrid=Array.from({length:3},()=>Array(3));
    plates=Array.from({length:3},()=>Array(3));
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
      plates[row][col]={mesh:p.mesh,materialIndex,pattern:cell.pattern};
    }
    paintOpenRow(true);
    const skin=modes[mode].skin;
    lightColor.set(skin.rim);keyColor.set(skin.key);finishes.setSkin(skin);
    callbacks.onScore(faceGrid,history.length,mode);
  }
  function paintOpenRow(editing){
    if(openedRow==null||!plates)return;
    for(const {mesh,materialIndex,pattern} of plates[openedRow]){
      mesh.material[materialIndex]=editing?finishes.plain:finishes.engraving(pattern);
    }
  }
  function rotate(direction,duration=530){
    if(turn||flip||drag||queue.length)return;
    const [axis,sign]=turnDirections[direction];
    flip={from:orientation.clone(),axis,angle:(axis==='x'?-sign:sign)*half,start:performance.now(),duration};
    callbacks.onBusy(true);
    invalidate();
  }
  const swipe=createTrackpadSwipe((direction,duration)=>{
    if(turn||drag||queue.length)return;
    // Keep the latest intentional swipe made while the current turn finishes.
    if(flip)pendingFlip={direction,duration};
    else rotate(direction,duration);
  });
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
    return move(axis,layer,sign*localAxis[axis]);
  }
  function begin(move){
    const pivot=new T.Group();world.add(pivot);
    const group=pieces.filter(p=>p.grid[move.axis]===move.layer);
    for(const p of group){p.mesh.position.copy(p.grid).multiplyScalar(spacing);pivot.attach(p.mesh);}
    turn={...move,pivot,group,angle:0,from:0,to:null,start:0,duration:0};
  }
  function land(angle,remember=true){
    turn.from=turn.angle;turn.to=angle;turn.start=performance.now();turn.duration=reduced?45:Math.max(185,Math.abs(angle-turn.angle)*236);
    turn.remember=remember;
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
    if(angle&&t.remember) history.push({axis:t.axis,layer:t.layer,dir:Math.sign(angle)});
    turn=null;
    if(angle)updateScore();
    callbacks.onBusy(queue.length>0);
  }
  function move(axis,layer,dir,remember=true){
    if(flip||turn||drag||queue.length)return false;
    begin({axis,layer});callbacks.onBusy(true);land(dir*half,remember);return true;
  }
  function shuffle(){
    if(flip||turn||drag||queue.length)return;
    let last;
    for(let i=0;i<4;i++){
      const choices=axes.filter(a=>a!==last),axis=choices[Math.floor(Math.random()*choices.length)];
      queue.push({axis,layer:Math.floor(Math.random()*3)-1,dir:Math.random()<.5?1:-1});last=axis;
    }
    callbacks.onBusy(true);
    invalidate();
  }
  function hit(e){
    const rect=el.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
    ray.setFromCamera(pointer,camera);
    // At rest every playable sticker faces the camera on the same plane.
    frontPlane.constant=-(spacing+blockSize/2);
    const point=ray.ray.intersectPlane(frontPlane,pointerAtFace);
    if(!point||Math.abs(point.x)>spacing+blockSize/2+.09)return null;
    const y=point.y;
    const fromMiddle=Math.round(y/spacing);
    if(Math.abs(fromMiddle)>1||Math.abs(y-fromMiddle*spacing)>.55)return null;
    const col=T.MathUtils.clamp(Math.round(point.x/spacing)+1,0,2);
    return faceGrid[1-fromMiddle][col];
  }
  function down(e){
    if(flip||drag||turn||queue.length||e.button!==0)return;
    const cell=hit(e);
    if(!cell)return;
    setHover(cell.row);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cell,moved:false};
    el.setPointerCapture(e.pointerId);
  }
  function onMove(e){
    if(!drag){
      setHover((!flip&&!turn&&!queue.length?hit(e)?.row:null)??null);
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
      begin({axis,layer});callbacks.onBusy(true);host.classList.add('dragging');
    }
    const delta=drag.horizontal?dx:dy;
    turn.angle=T.MathUtils.clamp(delta/(Math.min(el.clientWidth,el.clientHeight)*.29),-1,1)*half*drag.sign;
    turn.pivot.rotation[turn.axis]=turn.angle;
    shadowDirty=true;invalidate();
  }
  function up(e,cancel=false){
    if(!drag||e.pointerId!==drag.id)return;
    const {cell,moved}=drag;
    if(turn)land(cancel||Math.abs(turn.angle)<.14?0:Math.sign(turn.angle)*half);
    drag=null;
    host.classList.remove('dragging');
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    if(!moved&&!cancel)callbacks.onSelect(cell);
  }
  const release=e=>up(e), cancel=e=>up(e,true);
  el.addEventListener('pointerleave',()=>setHover(null));
  el.addEventListener('click',e=>{
    if(openedRow!=null&&!flip&&!turn&&!queue.length&&!hit(e))callbacks.onDismiss?.();
  });
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',onMove);
  el.addEventListener('pointerup',release);el.addEventListener('pointercancel',cancel);el.addEventListener('lostpointercapture',cancel);
  function frame(t){
    raf=null;
    if(disposed||document.hidden){lastFrame=null;return;}
    const dt=lastFrame==null?1/60:Math.min(.06,Math.max(0,(t-lastFrame)/1000));lastFrame=t;
    const smoothing=1-Math.exp(-dt*12);
    const amount=reduced?1:smoothing;
    const nextSpacing=approach(spacing,targetSpacing,amount);
    if(nextSpacing!==spacing){
      spacing=nextSpacing;shadowDirty=true;
      for(const p of pieces)if(p.mesh.parent===world)p.mesh.position.copy(p.grid).multiplyScalar(spacing);
    }
    if(flip){
      shadowDirty=true;
      const u=T.MathUtils.clamp((t-flip.start)/(reduced?60:flip.duration),0,1);
      const angle=flip.angle*(reduced?u:settle(u));
      rotationStep.setFromAxisAngle(unit[flip.axis],angle);
      world.quaternion.copy(flip.from).premultiply(rotationStep);
      if(u===1){
        orientation.copy(world.quaternion).normalize();
        flip=null;updateScore();
        if(pendingFlip){
          const next=pendingFlip;pendingFlip=null;rotate(next.direction,next.duration);
        }else callbacks.onBusy(false);
      }
    }
    const lighting=reduced?1:1-Math.exp(-dt*8);
    const rimMoving=approachColor(rim.color,lightColor,lighting);
    const keyMoving=approachColor(key.color,keyColor,lighting);
    const materialMoving=finishes.update(lighting);
    if(!turn&&queue.length){const m=queue.shift();begin(m);land(m.dir*half);}
    if(turn&&turn.to!==null){
      shadowDirty=true;
      const u=Math.min(1,(t-turn.start)/turn.duration);
      const progress=Math.max(0,u);
      const motion=reduced || !turn.to ? ease(progress) : snap(progress);
      turn.angle=T.MathUtils.lerp(turn.from,turn.to,motion);turn.pivot.rotation[turn.axis]=turn.angle;
      if(u>=1)finish();
    }
    const cameraMoving=cameraPosition(reduced?1:smoothing*.8);
    projectOpenFaces();
    const sleeveMoving=sleeves.update(flip||turn||queue.length||openedRow!=null?null:focusedRow??hoveredRow,
      focusedRow!=null,spacing,amount);
    if(gl&&shadowDirty)renderer.shadowMap.needsUpdate=true;
    renderer.render(scene,camera);
    shadowDirty=false;
    if(flip||turn?.to!=null||queue.length||spacing!==targetSpacing||cameraMoving
      ||sleeveMoving||rimMoving||keyMoving||materialMoving)invalidate();
    else lastFrame=null;
  }
  document.addEventListener('visibilitychange',invalidate);
  updateScore();invalidate();
  return {
    rotate,moveScreen,shuffle,setFocus(row){
      if(focusedRow===row)return;
      focusedRow=row;invalidate();
    },
    setOpenedRow(row){
      if(openedRow===row)return;
      paintOpenRow(false);openedRow=row;paintOpenRow(true);
      projectOpenFaces();invalidate();
    },
    undo(){if(flip||turn||drag||queue.length||!history.length)return;const m=history.pop();move(m.axis,m.layer,-m.dir,false);},
    setSpread(amount){targetSpacing=1.02+amount*.0043;invalidate();},
    dispose(){disposed=true;cancelAnimationFrame(raf);observer.disconnect();document.removeEventListener('visibilitychange',invalidate);host.removeEventListener('wheel',onWheel);el.remove();geometry.dispose();finishes.dispose();sleeves.dispose();shadowMap.dispose();shadow.material.dispose();shadow.geometry.dispose();key.shadow.map?.dispose();env?.dispose();renderer.dispose();}
  };
}
