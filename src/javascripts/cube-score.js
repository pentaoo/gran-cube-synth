import {Quaternion, Vector3} from 'three';
import {facePatterns} from './patterns.js';
import {stationFaces} from './modes.js';

export const unit={x:new Vector3(1,0,0),y:new Vector3(0,1,0),z:new Vector3(0,0,1)};
export const half=Math.PI/2;
export const turnDirections={
  left: ['y',-1], right: ['y',1], up: ['x',-1], down: ['x',1],
};

// Local, fixed sticker order shared with the two renderers: +X, -X, +Y, -Y, +Z, -Z.
export const stickerSides=[
  {axis:'x', sign:1, face:3, row:p=>1-p.y, col:p=>1-p.z},
  {axis:'x', sign:-1, face:1, row:p=>1-p.y, col:p=>1+p.z},
  {axis:'y', sign:1, face:4, row:p=>1+p.z, col:p=>1+p.x},
  {axis:'y', sign:-1, face:5, row:p=>1-p.z, col:p=>1+p.x},
  {axis:'z', sign:1, face:0, row:p=>1-p.y, col:p=>1+p.x},
  {axis:'z', sign:-1, face:2, row:p=>1-p.y, col:p=>1-p.x},
];

export function stickers(grid,index){
  return stickerSides.map(({axis,sign,face,row,col})=>{
    if(grid[axis]!==sign)return null;
    const pattern=facePatterns[face][row(grid)*3+col(grid)];
    return {key:index+':'+axis+sign,pattern};
  });
}

function sideOf(normal){
  return stickerSides.findIndex(({axis,sign})=>normal[axis]===sign);
}

function faceNormal(orientation){
  return unit.z.clone().applyQuaternion(orientation.clone().invert()).round();
}

export function destination(orientation,direction){
  const [axis,sign]=turnDirections[direction];
  const angle=sign*half;
  const end=orientation.clone().premultiply(new Quaternion().setFromAxisAngle(unit[axis],angle)).normalize();
  const mode=stationFaces[stickerSides[sideOf(faceNormal(end))].face];
  return {axis,angle,end,mode};
}

// Convert a gesture in screen coordinates to the cube's own axes, even when
// a whole-cube turn has put the old right face on top or reversed an axis.
export function screenMove(orientation,row,col,direction){
  const [screenAxis,sign]=turnDirections[direction];
  const normal=unit[screenAxis].clone().applyQuaternion(orientation.clone().invert()).round();
  const side=stickerSides[sideOf(normal)];
  return {
    axis:side.axis,
    layer:side.sign*(screenAxis==='x'?col-1:1-row),
    dir:sign*side.sign,
  };
}

export function readFace(pieces,orientation){
  const front=faceNormal(orientation);
  const mode=stationFaces[stickerSides[sideOf(front)].face];
  const cells=Array.from({length:3},()=>Array(3));
  const rows=Array.from({length:3},()=>new Set());
  for(const {mesh,grid,sides} of pieces){
    const position=grid.clone().applyQuaternion(orientation).round();
    if(position.z!==1)continue;
    // Inverse of this cubie's orientation identifies the actual engraving.
    // A row sets the voice. A fixed sticker sets its pattern within that voice.
    const local=front.clone().applyQuaternion(mesh.quaternion.clone().invert()).round();
    const sticker=sides[sideOf(local)];
    const row=1-position.y,col=position.x+1;
    cells[row][col]={...sticker,row,col};
    rows[row].add(mesh);
  }
  return {cells,rows,mode};
}

export function releaseAngle(displacement,elapsed,sign,cancelled=false){
  const distance=Math.abs(displacement);
  if(cancelled || distance<8 || (distance<18 && distance/Math.max(1,elapsed)<=.18))return 0;
  return Math.sign(displacement)*sign*half;
}
