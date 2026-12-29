export function approach(value,target,amount,epsilon=.001){
  const next=value+(target-value)*amount;
  return Math.abs(next-target)<epsilon?target:next;
}

// Mirror the time constants of the live rack. These are lighting envelopes,
// not audio meters. The sixteenth-note gate and echoes follow the audio BPM.
export function createLightEffects(){
  const params=['filter','echo','room','repeat','crush','tape'];
  const values=Object.fromEntries(params.map(name=>[name,0]));
  let active=new Set(),depth=0,beat=0,repeatAt=0,tapeAt=0,tapeDuration=1;
  let previous=0;
  function set(pads,level,bpm=89,time=performance.now()){
    beat=60000/bpm;
    if(pads.has('repeat')&&!active.has('repeat'))repeatAt=time;
    if(pads.has('tape')&&!active.has('tape')){
      tapeAt=time;tapeDuration=beat*(.32+level*1.28);
    }
    active=new Set(pads);depth=level;
  }
  function read(time,reduced){
    const elapsed=Math.max(1,Math.min(60,time-previous));
    previous=time;
    let changing=false;
    for(const id of params){
      const target=active.has(id)?depth:0;
      const release=id==='room'?280:id==='echo'?beat*.48:25;
      const amount=1-Math.exp(-elapsed/(target>0?31:release));
      values[id]=approach(values[id],target,amount,.005);
      changing ||= values[id]!==target;
    }
    const brake=Math.min(1,Math.max(0,time-tapeAt)/tapeDuration);
    const phase=beat?(time-repeatAt)/(beat*.25):0;
    const gate=reduced?1:1-(phase-Math.floor(phase));
    return {
      ...values,
      tape:values.tape*brake,
      repeat:values.repeat*gate,
      changing:changing || (!reduced&&values.repeat>0) || (values.tape>0&&brake<1),
    };
  }
  return {set,read};
}
