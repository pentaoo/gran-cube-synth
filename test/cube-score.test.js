import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Object3D, Quaternion, Vector3} from 'three';
import {destination, half, readFace, releaseAngle, screenMove, stickers, unit} from '../src/javascripts/cube-score.js';
import {facePatterns} from '../src/javascripts/patterns.js';
import {stationPattern} from '../src/javascripts/station-arrangements.js';

function cube(){
  const pieces=[];
  for(let y=1;y>=-1;y--)for(let z=1;z>=-1;z--)for(let x=-1;x<=1;x++){
    const grid=new Vector3(x,y,z);
    pieces.push({grid,mesh:new Object3D(),sides:stickers(grid,pieces.length)});
  }
  let orientation=new Quaternion();
  return {
    front:()=>readFace(pieces,orientation),
    rotate(direction){orientation=destination(orientation,direction).end;},
    move(row,col,direction){
      const {axis,layer,dir}=screenMove(orientation,row,col,direction);
      const q=new Quaternion().setFromAxisAngle(unit[axis],dir*half);
      for(const p of pieces.filter(p=>p.grid[axis]===layer)){
        p.grid.applyQuaternion(q).round();
        p.mesh.quaternion.premultiply(q).normalize();
      }
    }
  };
}

test('54 physical engravings map onto six sets of voices and eight-step phrases',()=>{
  const c=cube(),keys=new Set();
  function check(mode,face){
    const f=c.front();
    assert.equal(f.mode,mode);
    f.cells.flat().forEach(({row,col,pattern,key},i)=>{
      assert.equal(3*row+col,i);
      assert.equal(pattern,facePatterns[face][i]);
      assert.equal(stationPattern(mode,row,pattern).length,8);
      assert.ok(!keys.has(key));keys.add(key);
    });
  }
  check('boom',0);
  c.rotate('right');check('house',1);
  c.rotate('right');check('wave',2);
  c.rotate('right');check('noir',3);
  c.rotate('right');c.rotate('down');check('ambient',4);
  c.rotate('up');c.rotate('up');check('dub',5);
  assert.equal(keys.size,54);
});

test('the bottom layer alone changes the drum rhythm and the inverse restores it',()=>{
  const c=cube(),start=c.front();
  c.move(2,0,'right');
  const after=c.front();
  assert.equal(after.mode,'boom');
  assert.deepEqual(after.cells.slice(0,2),start.cells.slice(0,2));
  const beats=f=>stationPattern('boom',2,f.cells[2][0].pattern).join('');
  assert.equal(beats(start),'10300030');
  assert.equal(beats(after),'10310031');
  c.move(2,0,'left');
  assert.deepEqual(c.front().cells,start.cells);
});

test('screen axes stay aligned after mixed turns and four quarter turns restore every sticker',()=>{
  const c=cube();
  for(const turn of ['down','left','left','up','right','down','up','up','right']){
    c.rotate(turn);
    for(const direction of ['up','right','down','left']){
      for(let i=0;i<3;i++){
        const before=c.front();
        for(let n=0;n<4;n++){
          c.move(i,i,direction);
          const {cells,mode}=c.front();
          assert.equal(mode,before.mode);
          assert.equal(new Set(cells.flat().map(cell=>cell.key)).size,9);
          for(const cell of cells.flat()){
            if((direction==='left'||direction==='right'?cell.row:cell.col)!==i){
              assert.deepEqual(cell,before.cells[cell.row][cell.col]);
            }
          }
        }
        assert.deepEqual(c.front().cells,before.cells);
        c.move(i,i,direction);
      }
    }
  }
});

test('release uses the final direction and ignores cancellation, jitter and a drag back to centre',()=>{
  assert.equal(releaseAngle(68,250,1,true),0);
  assert.equal(releaseAngle(7,1,1),0);
  assert.equal(releaseAngle(0,900,-1),0);
  assert.equal(releaseAngle(-28,480,1),-half);
  assert.equal(releaseAngle(-14,40,-1),half);
});
