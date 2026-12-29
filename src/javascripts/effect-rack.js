const ramp=(param,value,time)=>{
  param.cancelScheduledValues(time);
  param.setTargetAtTime(value,time,.035);
};

const curve=Float32Array.from({length:1025},(_,i)=>Math.tanh(2*(i/512-1))/Math.tanh(2));

export function makeReverbImpulse(ctx){
  const frames=Math.floor(ctx.sampleRate*1.65),buffer=ctx.createBuffer(2,frames,ctx.sampleRate);
  for(let channel=0;channel<2;channel++){
    const data=buffer.getChannelData(channel),first=Math.floor(ctx.sampleRate*(.017+channel*.007));
    for(let i=first;i<frames;i++){
      const progress=(i-first)/(frames-first);
      data[i]=(Math.random()*2-1)*(1-progress)**3.4*Math.min(1,progress*120);
    }
  }
  return buffer;
}

export function makeEffectRack(ctx,output,getImpulse,darkDelay){
  const input=ctx.createGain(),effects=new Map();
  let initialized=false;
  // All sends tap the same dry signal. The order of the editor slots has
  // no effect on the other sends and no return leaks into a different track.
  input.connect(output);

  function release(graph){
    clearTimeout(graph.cleanup);
    input.disconnect(graph.send);
    graph.nodes.forEach(node=>node.disconnect());
  }

  function effect(type){
    const send=ctx.createGain(),wet=ctx.createGain();
    send.gain.value=0;wet.gain.value=0;
    input.connect(send);
    let params,nodes;
    if(type==='delay'){
      const delay=ctx.createDelay(1),tone=ctx.createBiquadFilter(),feedback=ctx.createGain(),pan=ctx.createStereoPanner();
      tone.frequency.value=darkDelay?1750:2800;pan.pan.value=.38;
      send.connect(delay).connect(tone);
      tone.connect(feedback).connect(delay);
      tone.connect(wet).connect(pan).connect(output);
      params={time:delay.delayTime,feedback:feedback.gain};
      nodes=[delay,tone,feedback,pan];
    }else if(type==='reverb'){
      const convolver=ctx.createConvolver(),tone=ctx.createBiquadFilter(),highpass=ctx.createBiquadFilter();
      highpass.type='highpass';
      highpass.frequency.value=360;
      convolver.buffer=getImpulse();
      send.connect(highpass).connect(convolver).connect(tone).connect(wet).connect(output);
      params={tone:tone.frequency};
      nodes=[highpass,convolver,tone];
    }else{
      const boost=ctx.createGain(),shaper=ctx.createWaveShaper(),compensation=ctx.createGain();
      shaper.curve=curve;shaper.oversample='2x';
      send.connect(boost).connect(shaper).connect(compensation).connect(wet).connect(output);
      params={drive:boost.gain,compensation:compensation.gain};
      nodes=[boost,shaper,compensation];
    }
    const created={send,wet,params,nodes:[send,wet,...nodes]};
    effects.set(type,created);
    return created;
  }

  return {
    input,
    update(settings,time){
      for(const [type,graph] of effects){
        if(!graph.cleanup&&!settings.some(effect=>effect.type===type)){
          ramp(graph.send.gain,0,time);ramp(graph.wet.gain,0,time);
          graph.cleanup=setTimeout(()=>{
            effects.delete(type);
            release(graph);
          },260);
        }
      }
      for(const config of settings){
        const {type}=config;
        const existing=effects.get(type);
        const graph=existing??effect(type);
        clearTimeout(graph.cleanup);
        graph.cleanup=null;
        const {send,wet,params}=graph;
        const setParam=(param,value)=>{
          if(existing)ramp(param,value,time);
          else param.value=value;
        };
        if(initialized){
          ramp(send.gain,config.wet>0?1:0,time);
          ramp(wet.gain,config.wet/100,time);
        }else{
          send.gain.value=config.wet>0?1:0;
          wet.gain.value=config.wet/100;
        }
        if(type==='delay'){
          setParam(params.time,config.time/1000);
          setParam(params.feedback,config.feedback/100);
        }else if(type==='reverb'){
          setParam(params.tone,config.tone);
        }else{
          const boost=1+config.drive*.07;
          setParam(params.drive,boost);
          setParam(params.compensation,.72/Math.sqrt(boost));
        }
      }
      initialized=true;
    },
    dispose(){
      effects.forEach(release);
      effects.clear();
      input.disconnect();
    },
  };
}
