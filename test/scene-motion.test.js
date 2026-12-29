import test from 'node:test';
import assert from 'node:assert/strict';
import {createLightEffects} from '../src/javascripts/scene-motion.js';

test('held effects follow their depth independently and release to a motionless scene',()=>{
  const lights=createLightEffects();
  lights.set(new Set(['filter','echo']),.7,120,0);
  for(let t=0;t<300;t+=16)lights.read(t,false);
  const both=lights.read(300,false);
  assert.equal(both.filter,.7);
  assert.equal(both.echo,.7);
  lights.set(new Set(['echo']),.38,120,300);
  for(let t=316;t<620;t+=16)lights.read(t,false);
  const one=lights.read(620,false);
  assert.equal(one.filter,0);
  assert.equal(one.echo,.38);
  lights.set(new Set(),.38,120,620);
  const tail=lights.read(636,false);
  assert.ok(tail.echo>0&&tail.echo<.38);
  for(let t=652;t<=2800;t+=16)lights.read(t,false);
  assert.deepEqual(lights.read(2801,false),{
    filter:0,echo:0,room:0,repeat:0,crush:0,tape:0,changing:false,
  });
});

test('repeat light uses the sixteenth note and respects reduced motion',()=>{
  const lights=createLightEffects();
  lights.set(new Set(['repeat']),1,120,0);
  for(let t=0;t<500;t+=16)lights.read(t,false);
  const attack=lights.read(500,false),release=lights.read(623,false);
  assert.equal(attack.repeat,1);
  assert.ok(release.repeat<.02);
  assert.equal(lights.read(625,false).repeat,1);
  const reduced=lights.read(748,true);
  assert.equal(reduced.repeat,1);
  assert.equal(reduced.changing,false);
});
