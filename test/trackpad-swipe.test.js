import test from 'node:test';
import assert from 'node:assert/strict';
import { createTrackpadSwipe } from '../src/trackpad-swipe.js';

function gesture(){
  const turns=[];
  const swipe=createTrackpadSwipe((direction,duration)=>turns.push({direction,duration}));
  return {turns,swipe};
}

test('small deltas accumulate, but a long inertial tail makes only one turn',()=>{
  const {turns,swipe}=gesture();
  [12,20,28,24,18,12,8,5,3,2,1,.5,.2].forEach((dx,i)=>swipe(dx,0,i*20));
  assert.deepEqual(turns.map(t=>t.direction),['left']);
});

test('a fresh push during inertia is accepted without waiting for silence',()=>{
  const {turns,swipe}=gesture();
  [30,30,25,18,12,6,2,1,18,30,20,10,5,2].forEach((dx,i)=>swipe(dx,0,i*20));
  assert.deepEqual(turns.map(t=>t.direction),['left','left']);
});

test('a quick reverse swipe is accepted while the first turn is animating',()=>{
  const {turns,swipe}=gesture();
  swipe(50,0,0);swipe(-20,0,30);swipe(-30,0,50);
  assert.deepEqual(turns.map(t=>t.direction),['left','right']);
});

test('separate swipes work after a short pause and long idle',()=>{
  const {turns,swipe}=gesture();
  swipe(50,0,0);swipe(50,0,150);swipe(50,0,2000);
  assert.equal(turns.length,3);
});

test('diagonal movement uses its dominant axis in all four directions',()=>{
  const {turns,swipe}=gesture();
  swipe(60,12,0);swipe(-60,12,200);swipe(12,60,400);swipe(12,-60,600);
  assert.deepEqual(turns.map(t=>t.direction),['left','right','up','down']);
});

test('small axis changes during a diagonal swipe do not create extra turns',()=>{
  const {turns,swipe}=gesture();
  swipe(50,49,0);swipe(45,46,16);swipe(42,41,32);swipe(38,39,48);
  assert.deepEqual(turns.map(t=>t.direction),['left']);
});

test('fast swipes accelerate the turn while tiny movement stays below threshold',()=>{
  const slow=gesture(),fast=gesture();
  for(let i=0;i<6;i++)slow.swipe(8,0,i*30);
  fast.swipe(24,0,0);fast.swipe(24,0,10);
  assert.ok(fast.turns[0].duration<slow.turns[0].duration);
  assert.ok(fast.turns[0].duration>=150);
  const tiny=gesture();tiny.swipe(2,1,0);tiny.swipe(3,-1,20);
  assert.equal(tiny.turns.length,0);
});
