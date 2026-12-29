import {modes} from './modes.js';

export const waveNames={
  sine:'Синус',triangle:'Треугольник',sawtooth:'Пила',square:'Меандр',
};

export const synthControls={
  tonal:[
    {key:'cutoff',label:'Срез фильтра',min:100,max:9000,step:10,unit:'Гц'},
    {key:'attack',label:'Атака',min:2,max:450,step:1,unit:'мс'},
    {key:'decay',label:'Затухание',min:35,max:220,step:1,unit:'%'},
  ],
  drums:[
    {key:'pitch',label:'Высота',min:-12,max:12,step:1,unit:'пт'},
    {key:'brightness',label:'Яркость',min:30,max:145,step:1,unit:'%'},
    {key:'decay',label:'Затухание',min:35,max:200,step:1,unit:'%'},
  ],
};

const wet={key:'wet',label:'Доля эффекта',min:0,max:60,step:1,unit:'%'};
export const effectTypes={
  delay:{label:'Дилей',controls:[
    wet,
    {key:'time',label:'Задержка',min:75,max:850,step:1,unit:'мс'},
    {key:'feedback',label:'Повторы',min:0,max:66,step:1,unit:'%'},
  ]},
  reverb:{label:'Реверберация',controls:[
    wet,
    {key:'tone',label:'Яркость хвоста',min:650,max:7200,step:10,unit:'Гц'},
  ]},
  drive:{label:'Сатурация',controls:[
    wet,
    {key:'drive',label:'Насыщенность',min:0,max:100,step:1,unit:'%'},
  ]},
};

export function defaultEffect(type,mode,row){
  if(type==='delay'){
    const [time,wet,feedback]=modes[mode].echo;
    if(row===0)return {type,time:Math.round(time*1000),wet:Math.round(wet*100),feedback:Math.round(feedback*100)};
    return {type,time:Math.round(30/modes[mode].bpm*1000),wet:22,feedback:30};
  }
  if(type==='reverb')return {type,wet:26,tone:3200};
  return {type,wet:35,drive:52};
}

export const defaultTracks=Object.fromEntries(Object.entries(modes).map(([mode,preset])=>[mode,[
  {
    level:100,
    synth:{wave:preset.lead.wave,cutoff:preset.lead.cut,attack:Math.round(preset.lead.attack*1000),decay:100},
    effects:[defaultEffect('delay',mode,0)],
  },
  {level:100,synth:{wave:preset.bass.wave,cutoff:preset.bass.cut,attack:8,decay:100},effects:[]},
  {
    level:100,
    synth:{pitch:0,brightness:100,decay:100},
    effects:[
      {type:'drive',wet:24,drive:23},
      {type:'reverb',wet:mode==='dub'?24:16,tone:3650},
    ],
  },
]]));
