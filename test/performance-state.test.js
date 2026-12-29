import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initialScore} from '../src/javascripts/patterns.js';
import {selectPhrase,patternKey,cellPart,rowState,soloMask} from '../src/javascripts/performance-state.js';

const first=initialScore[2][0];
const build=(bank={})=>initialScore.map(row=>row.map(cell=>cellPart(cell,'boom',{},bank)));
test('Only the edited sticker changes, even when a glyph repeats',()=>{
  const bank={[patternKey('boom',first)]:[1,0,3,0,0,3,3,0]};
  assert.equal(cellPart(first,'boom',{},bank).steps[5],3);
  assert.equal(cellPart({...first,key:'another'},'boom',{},bank).steps[5],0);
  assert.notEqual(patternKey('boom',first),patternKey('boom',{...first,row:0}));
  assert.notEqual(patternKey('boom',first),patternKey('dub',first));
});
test('The cursor holds until the audio clock reaches the new bar',()=>{
  const score=build(), frame={score,phrases:[0,0,0]};
  const phrases=selectPhrase(frame.phrases,2,1);
  assert.deepEqual(phrases,[0,0,1]);
  assert.equal(rowState(0,score,phrases,frame,true).pending,false);
  assert.equal(rowState(2,score,phrases,frame,true).pending,true);
  assert.equal(rowState(2,score,phrases,{score,phrases},true).pending,false);
  const edit=build({[patternKey('boom',first)]:[1,0,3,0,0,3,3,0]});
  assert.equal(rowState(2,edit,frame.phrases,frame,true).pending,true);
  assert.equal(rowState(2,edit,frame.phrases,null,true).pending,false);
});
test('Solo is mutually exclusive and releases all three lanes',()=>{
  assert.deepEqual(soloMask(0),[false,true,true]);
  assert.deepEqual(soloMask(2),[true,true,false]);
  assert.deepEqual(soloMask(null),[false,false,false]);
});

import {changes} from '../src/javascripts/performance-state.js';
test('A single bottom turn adds two kicks, the next unchanged bar has no new events',()=>{
  const before={mode:'boom',score:build(),phrases:[0,0,0],playback:'manual'};
  const after={...before,score:build()};
  after.score[2][0]=cellPart({...first,pattern:4},'boom',{},{});
  assert.deepEqual(changes(before,after),[{row:2,step:3,note:1},{row:2,step:7,note:1}]);
  assert.deepEqual(changes(after,after),[]);
});
