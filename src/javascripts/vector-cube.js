import {Matrix4} from 'three';
import {finishes,installPlateArt,paintGenre} from './block-materials';

const svgNS='http://www.w3.org/2000/svg';
const rotations=['rotateY(90deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)','','rotateY(180deg)'];
// Translate between Three's upward-positive camera and the browser's CSS axes.
const cssTransform=([a,b,c,,d,e,f,,g,h,i,,x,y,z],unit,offset=0)=>
  `matrix3d(${a},${-b},${c},0,${-d},${e},${-f},0,${g},${-h},${i},0,${x*unit},${-y*unit},${z*unit+offset},1)`;

function element(tag,className){
  const node=document.createElement(tag);
  node.className=className;
  return node;
}

export function createVectorCube(host,pieces,blockSize){
  const defs=document.createElementNS(svgNS,'svg');
  defs.setAttribute('class','cube-defs');
  installPlateArt(defs);
  const surface=element('div','cube-surface');
  const world=element('div','cube-world');
  const rig=element('div','cube-rig');
  world.append(rig);surface.append(defs,world);host.append(surface);
  const cubies=pieces.map(piece=>{
    const node=element('div','cubie');
    piece.sides.forEach((side,i)=>{
      const face=element('div','cube-face');
      face.style.transform=`${rotations[i]} translateZ(var(--block-half))`;
      if(side){
        const art=document.createElementNS(svgNS,'svg');
        art.setAttribute('viewBox','0 0 100 100');
        art.innerHTML=`<use href="#engraving-${side.pattern}"/><rect class="plate-highlight" x="2" y="2" width="96" height="96" rx="6"/>`;
        face.append(art);
      }else face.classList.add('inner-face');
      node.append(face);
    });
    rig.append(node);
    return {node,piece,last:'',glow:0,glowMode:null};
  });

  // One camera transform for the whole cube, with independent transforms for the blocks.
  const unit=100;
  const transform=new Matrix4(),worldTransform=new Matrix4(),localTransform=new Matrix4();
  let focal=0,cameraStyle='',active;
  surface.style.setProperty('--block-size',blockSize*unit+'px');
  surface.style.setProperty('--block-half',blockSize*unit/2+'px');
  return {
    surface,
    resize(camera,h){
      focal=h*camera.projectionMatrix.elements[5]/2;
      world.style.perspective=focal+'px';
    },
    render(scene,model,camera,highlight,time,fx){
      scene.updateMatrixWorld(true);
      const level=1-.44*fx.filter-.51*fx.tape+.17*fx.repeat;
      const treatment=level===1?'':'brightness('+level.toFixed(2)+')';
      if(surface.style.filter!==treatment)surface.style.filter=treatment;
      transform.multiplyMatrices(camera.matrixWorldInverse,model.matrixWorld);
      const css=cssTransform(transform.elements,unit,focal);
      if(css!==cameraStyle){rig.style.transform=css;cameraStyle=css;}
      worldTransform.copy(model.matrixWorld).invert();
      cubies.forEach(cubie=>{
        const {node,piece:{mesh,shell,push,glow,glowMode}}=cubie;
        const matrix=!push&&mesh.parent===model?mesh.matrix:localTransform.multiplyMatrices(worldTransform,shell.matrixWorld);
        const style=cssTransform(matrix.elements,unit);
        if(cubie.last!==style){node.style.transform=style;cubie.last=style;}
        // Model rotation changes which plates face the overhead light.
        const m=mesh.matrixWorld.elements;
        cubie.piece.sides.forEach((side,i)=>{
          if(!side)return;
          const axis=4*Math.floor(i/2), sign=i%2?-1:1;
          const light=sign*(m[axis+1]-.5*m[axis]);
          const face=node.children[i];
          const tone=light>.5?'top':light<-.25?'side':'front';
          if(face.dataset.tone!==tone)face.dataset.tone=tone;
        });
        const selected=highlight?.has(mesh)??false;
        if(node.hasAttribute('data-highlight')!==selected)node.toggleAttribute('data-highlight',selected);
        if(cubie.glow!==glow){
          if(!cubie.glow||!glow)node.toggleAttribute('data-sounding',glow>0);
          node.style.setProperty('--sound-glow',glow);
          cubie.glow=glow;
        }
        if(glow&&cubie.glowMode!==glowMode){
          const {edge,soundColor}=finishes[glowMode];
          node.style.setProperty('--sound-color',soundColor??edge);
          cubie.glowMode=glowMode;
        }
      });
    },
    setGenre(id){if(id!==active){paintGenre(surface,id);active=id;}},
    dispose(){surface.remove();},
  };
}
