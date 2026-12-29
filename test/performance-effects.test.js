import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const sampleRate=8000;
let Processor;
vm.runInNewContext(readFileSync(new URL('../src/javascripts/performance-processor.js',import.meta.url),'utf8'),{
  AudioWorkletProcessor:class { port={}; },
  registerProcessor:(_name, Class)=>{Processor=Class;},
  sampleRate,
});

function render(processor, length, left, right=left) {
  const sources=[Float32Array.from({length},left),Float32Array.from({length},right)];
  const output=[new Float32Array(length),new Float32Array(length)];
  processor.process([sources],[output]);
  return output;
}
const settings={beat:.5, repeat:0, tape:0, crush:0, brake:1.2};
const silence=()=>0;

test('repeat holds the last sixteenth across silent input and releases both channels',()=>{
  const processor=new Processor();
  render(processor,4000,()=>.5,()=>-.25);
  processor.update({...settings,repeat:1});
  const [left,right]=render(processor,4000,silence);
  assert.ok(left[3500]>.49 && right[3500]<-.24);
  assert.ok(Math.abs(left[3400]-left[2400]) < .001);
  processor.update(settings);
  const [quiet]=render(processor,1600,silence);
  assert.ok(Math.abs(quiet.at(-1))<.001);
});

test('tape slows to silence and returns to a live stereo feed on release',()=>{
  const processor=new Processor();
  processor.update({...settings,tape:1});
  const [stopped]=render(processor,6000,()=>.35);
  assert.ok(stopped[800]>.25);
  assert.ok(Math.abs(stopped.at(-1))<.001);
  processor.update(settings);
  const [left,right]=render(processor,1600,()=>.35,()=>-.2);
  assert.ok(Math.abs(left.at(-1)-.35)<.001 && Math.abs(right.at(-1)+.2)<.001);
});

test('bitcrush reduces changing input to discrete held samples',()=>{
  const processor=new Processor();
  processor.update({...settings,crush:1});
  const [crushed]=render(processor,4000,(_,i)=>i/4000);
  assert.ok(new Set(crushed.slice(-150)).size < 8);
  processor.update(settings);
  const [dry]=render(processor,1600,(_,i)=>i/1600);
  assert.ok(Math.abs(dry.at(-1)-1599/1600)<.001);
});
