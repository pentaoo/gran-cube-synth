import * as T from 'three';
import {phraseMarkPaths} from './phrase-marks';
import {firstStation,modes} from './modes';
import {approach,approachColor} from './scene-motion';

const size = 128;

function canvasTexture(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const texture=new T.CanvasTexture(canvas);
  texture.anisotropy=4;
  return texture;
}

function inkShape(shape){
  return {
    stroke:shape.stroke&&new Path2D(shape.stroke),
    fill:shape.fill&&new Path2D(shape.fill),
  };
}

function print(ctx,mark,ink){
  ctx.save();
  ctx.translate(size/2,size/2);
  ctx.scale(1.16,1.16);
  ctx.translate(-24,-24);
  ctx.strokeStyle=ctx.fillStyle=ink;
  ctx.lineWidth=2.2;
  ctx.lineCap=ctx.lineJoin='round';
  if(mark.stroke)ctx.stroke(mark.stroke);
  if(mark.fill)ctx.fill(mark.fill);
  ctx.restore();
}

function grainMap(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(size,size);
  for(let i=0;i<image.data.length;i+=4){
    const value=Math.sin(i*12.9898)+.5*Math.sin(i*.0229);
    image.data[i]=image.data[i+1]=image.data[i+2]=value<0?0:255;
    image.data[i+3]=Math.abs(value)*42;
  }
  ctx.putImageData(image,0,0);
  return canvas;
}

export function makeCubeFinishes(){
  let target=modes[firstStation].skin;
  const plate=new T.Color(target.plate),ink=new T.Color(target.mark);
  const targetPlate=plate.clone(),targetInk=ink.clone(),targetShell=new T.Color(target.shell);
  const surface={
    roughness:target.roughness,metalness:target.metalness,
    clearcoat:.56*(1-target.roughness),clearcoatRoughness:target.roughness*.7,
    envMapIntensity:.30+target.metalness*.78,
  };
  const shell=new T.MeshPhysicalMaterial({...surface,color:target.shell});
  const grain=grainMap();
  const engravings=[...phraseMarkPaths,{}].map((shape,pattern)=>{
    const mark=inkShape(shape),map=canvasTexture();
    const bumpMap=mark.stroke||mark.fill?canvasTexture():null;
    map.colorSpace=T.SRGBColorSpace;
    if(bumpMap){
      const relief=bumpMap.image.getContext('2d');
      relief.fillStyle='#b9b9b9';relief.fillRect(0,0,size,size);
      print(relief,mark,'#555555');
    }
    return {
      mark,ctx:map.image.getContext('2d'),
      material:new T.MeshPhysicalMaterial({...surface,name:String(pattern),map,bumpMap,bumpScale:.018}),
    };
  });

  let previousPaint='';
  function repaint(){
    const base=plate.getStyle(),mark=ink.getStyle();
    const grainOpacity=Math.round(shell.roughness*100)/100;
    const paint=base+mark+grainOpacity;
    if(paint===previousPaint)return;
    previousPaint=paint;
    for(const entry of engravings){
      const {ctx,material}=entry;
      ctx.fillStyle=base;ctx.fillRect(0,0,size,size);
      ctx.globalAlpha=grainOpacity*.32;ctx.drawImage(grain,0,0);ctx.globalAlpha=1;
      print(ctx,entry.mark,mark);
      material.map.needsUpdate=true;
    }
  }

  return {
    shell,
    plain:engravings.at(-1).material,
    engraving(pattern){return engravings[pattern].material;},
    setSkin(skin){
      target=skin;
      targetPlate.set(skin.plate);targetInk.set(skin.mark);targetShell.set(skin.shell);
    },
    update(amount){
      const changed=!plate.equals(targetPlate)||!ink.equals(targetInk)||!shell.color.equals(targetShell)
        ||shell.roughness!==target.roughness||shell.metalness!==target.metalness;
      if(!changed&&previousPaint)return false;
      const plateMoving=approachColor(plate,targetPlate,amount);
      const inkMoving=approachColor(ink,targetInk,amount);
      const shellMoving=approachColor(shell.color,targetShell,amount);
      for(const field of ['roughness','metalness']){
        shell[field]=approach(shell[field],target[field],amount);
      }
      shell.clearcoat=.56*(1-shell.roughness);
      shell.clearcoatRoughness=shell.roughness*.7;
      shell.envMapIntensity=.30+shell.metalness*.78;
      for(const {material} of engravings){
        for(const field of ['roughness','metalness','clearcoat','clearcoatRoughness','envMapIntensity']){
          material[field]=shell[field];
        }
        material.bumpScale=.009+shell.roughness*.024;
      }
      repaint();
      return plateMoving||inkMoving||shellMoving||shell.roughness!==target.roughness||shell.metalness!==target.metalness;
    },
    dispose(){
      shell.dispose();
      for(const {material} of engravings){
        material.map.dispose();material.bumpMap?.dispose();material.dispose();
      }
    },
  };
}
