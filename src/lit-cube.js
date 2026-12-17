import {Color, Matrix4, Vector4} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {finishes} from './block-materials';
import {vertex, fragment} from './cube-shaders';
import {createVectorCube} from './vector-cube';

const soundColors=Object.fromEntries(Object.entries(finishes).map(([id,{edge,soundColor}])=>[id,new Color(soundColor??edge)]));

function makeProgram(gl) {
  const program=gl.createProgram();
  const shaders=[[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]].map(([type,source])=>{
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    return shader;
  });
  gl.linkProgram(program);
  shaders.forEach(shader=>gl.deleteShader(shader));
  if(gl.getProgramParameter(program,gl.LINK_STATUS))return program;
  console.warn('Cube shader link:',gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
}

function readFinish(id) {
  const {base,edge,roughness,metal,scatter,glow,grain}=finishes[id];
  return {base:new Color(base),edge:new Color(edge),params:new Vector4(roughness,metal,scatter,glow),grain};
}

export function createLitCube(host,pieces,blockSize,invalidate) {
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl)return null;
  const program=makeProgram(gl);
  if(!program)return null;
  const vao=gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);
  const buffers=[];
  function buffer(data,usage) {
    const created=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,created);
    gl.bufferData(gl.ARRAY_BUFFER,data,usage);
    buffers.push(created);
    return created;
  }
  function attrib(location,size,stride=0,offset=0,divisor=0) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location,size,gl.FLOAT,false,stride,offset);
    gl.vertexAttribDivisor(location,divisor);
  }
  const geometry=new RoundedBoxGeometry(blockSize,blockSize,blockSize,3,.077);
  const {position,normal}=geometry.attributes;
  buffer(position.array,gl.STATIC_DRAW);attrib(0,3);
  buffer(normal.array,gl.STATIC_DRAW);attrib(1,3);
  const vertexCount=position.count;
  geometry.dispose();

  const matrices=new Float32Array(pieces.length*16);
  const modelBuffer=buffer(matrices,gl.DYNAMIC_DRAW);
  for(let col=0;col<4;col++)attrib(2+col,4,64,col*16,1);
  const marks=new Float32Array(pieces.flatMap(({sides})=>[0,2,4,1,3,5].map(i=>sides[i]?.pattern??-1)));
  buffer(marks,gl.STATIC_DRAW);attrib(6,3,24,0,1);attrib(7,3,24,12,1);
  const selected=new Float32Array(pieces.length);
  const selectedBuffer=buffer(selected,gl.DYNAMIC_DRAW);attrib(8,1,0,0,1);
  const radiance=new Float32Array(pieces.length*3);
  const radianceBuffer=buffer(radiance,gl.DYNAMIC_DRAW);attrib(9,3,0,0,1);
  const uniform=Object.fromEntries(['viewProjection','cameraPosition','base','edge','material','grain','blockSize']
    .map(name=>[name,gl.getUniformLocation(program,name)]));
  gl.uniform1f(uniform.blockSize,blockSize);

  const surface=document.createElement('div'),shadow=document.createElement('div');
  surface.className='cube-surface';shadow.className='cube-shadow';
  canvas.className='lit-cube';canvas.setAttribute('aria-hidden','true');
  surface.append(shadow,canvas);host.append(surface);
  const projection=new Matrix4();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const current=readFinish('boom');
  let active,from,target,changedAt=0;
  let fallback,lastSize;
  function onContextLost(){
    if(fallback)return;
    canvas.remove();shadow.remove();
    fallback=createVectorCube(surface,pieces,blockSize);
    if(lastSize)fallback.resize(...lastSize);
    if(active)fallback.setGenre(active);
    invalidate();
  }
  canvas.addEventListener('webglcontextlost',onContextLost);

  return {
    surface,
    resize(camera,height,width){
      lastSize=[camera,height,width];
      if(fallback){fallback.resize(...lastSize);return;}
      const density=Math.min(devicePixelRatio,1.5,2200/Math.max(height,width));
      canvas.width=Math.round(width*density);
      canvas.height=Math.round(height*density);
      gl.viewport(0,0,canvas.width,canvas.height);
    },
    setGenre(id){
      if(id===active)return;
      surface.dataset.material=id;
      if(fallback){active=id;fallback.setGenre(id);return;}
      from=active?{base:current.base.clone(),edge:current.edge.clone(),params:current.params.clone(),grain:current.grain}:null;
      target=readFinish(id);
      active=id;changedAt=performance.now();
    },
    render(scene,model,camera,highlight,time){
      if(fallback){fallback.render(scene,model,camera,highlight);return false;}
      if(gl.isContextLost())return false;
      const progress=!from||reduced.matches?1:Math.min(1,Math.max(0,(time-changedAt)/245));
      const blend=progress*progress*(3-2*progress);
      if(from){
        current.base.lerpColors(from.base,target.base,blend);
        current.edge.lerpColors(from.edge,target.edge,blend);
        current.params.lerpVectors(from.params,target.params,blend);
        current.grain=from.grain+(target.grain-from.grain)*blend;
      }else Object.assign(current,target);
      if(progress===1)from=null;
      scene.updateMatrixWorld(true);
      pieces.forEach(({mesh,shell,glow,glowMode},i)=>{
        shell.matrixWorld.toArray(matrices,i*16);
        selected[i]=highlight?.has(mesh)?1:0;
        const color=soundColors[glowMode];
        radiance[i*3]=glow ? color.r*glow : 0;
        radiance[i*3+1]=glow ? color.g*glow : 0;
        radiance[i*3+2]=glow ? color.b*glow : 0;
      });
      gl.bindBuffer(gl.ARRAY_BUFFER,modelBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,matrices);
      gl.bindBuffer(gl.ARRAY_BUFFER,selectedBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,selected);
      gl.bindBuffer(gl.ARRAY_BUFFER,radianceBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,radiance);
      gl.uniformMatrix4fv(uniform.viewProjection,false,projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements);
      gl.uniform3f(uniform.cameraPosition,camera.position.x,camera.position.y,camera.position.z);
      gl.uniform3f(uniform.base,current.base.r,current.base.g,current.base.b);
      gl.uniform3f(uniform.edge,current.edge.r,current.edge.g,current.edge.b);
      gl.uniform4f(uniform.material,current.params.x,current.params.y,current.params.z,current.params.w);
      gl.uniform1f(uniform.grain,current.grain);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLES,0,vertexCount,pieces.length);
      return progress<1;
    },
    dispose(){
      canvas.removeEventListener('webglcontextlost',onContextLost);
      fallback?.dispose();
      buffers.forEach(item=>gl.deleteBuffer(item));
      gl.deleteVertexArray(vao);gl.deleteProgram(program);
      surface.remove();
    },
  };
}
