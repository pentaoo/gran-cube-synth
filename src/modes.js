export const firstStation = 'boom';

export const stationFaces = ['boom','house','wave','noir','ambient','dub'];

export const modes = {
  boom: {
    name:'Бум-бэп', bpm:89, scale:[0,3,5,7,10,14], swing:.20, generativeGain:1.16,
    lead:{wave:'triangle',cut:2450,attack:.007,tail:1.75,layer:.20,interval:12},
    bass:{wave:'triangle',cut:420,tail:1.28,level:.25},
    keys:{wave:'triangle',attack:.018,tail:5.0,cut:1700,level:.085},
    drums:{kick:[115,45,.18,.57],snare:[1850,180,.135,.28],hat:[6400,.045,.095]},
    echo:[30/89,.24,.22],
    skin:{plate:'#b57a51',mark:'#21130b',shell:'#523523',key:'#ffdfb6',rim:'#e39455',roughness:.32,metalness:.16},
  },
  noir: {
    name:'Джаз-нуар', bpm:112, scale:[0,2,3,7,10,14], swing:.28, generativeGain:1.11,
    lead:{wave:'sine',cut:4200,attack:.009,tail:2.08,layer:.30,interval:19},
    bass:{wave:'triangle',cut:920,tail:1.6,level:.27},
    keys:{wave:'sine',attack:.016,tail:4.7,cut:2750,level:.10},
    drums:{kick:[93,49,.15,.22],snare:[3700,230,.16,.12],hat:[8400,.075,.075]},
    echo:[.27,.12,.12],
    skin:{plate:'#41577b',mark:'#faddac',shell:'#222a3c',key:'#ffe5bd',rim:'#8cacff',roughness:.43,metalness:.34},
  },
  house: {
    name:'Дип-хаус', bpm:123, scale:[0,2,4,7,9,14], swing:.03, generativeGain:.72,
    lead:{wave:'triangle',cut:3000,attack:.006,tail:1.15,layer:.16,interval:12},
    bass:{wave:'sawtooth',cut:310,tail:.84,level:.32},
    keys:{wave:'triangle',attack:.012,tail:1.8,cut:2600,level:.12},
    drums:{kick:[160,48,.23,.69],snare:[3020,202,.175,.22],hat:[7600,.06,.085]},
    echo:[.244,.18,.19],
    skin:{plate:'#3ea58f',mark:'#082b28',shell:'#153b3e',key:'#e2fff7',rim:'#66f6d9',roughness:.25,metalness:.23},
  },
  dub: {
    name:'Даб', bpm:76, scale:[0,3,5,7,10,12], swing:.09, generativeGain:.86,
    lead:{wave:'triangle',cut:2120,attack:.011,tail:1.05,layer:.21,interval:12},
    bass:{wave:'sine',cut:370,tail:3.0,level:.35},
    keys:{wave:'triangle',attack:.012,tail:1.14,cut:1400,level:.10},
    drums:{kick:[120,42,.225,.53],snare:[1650,149,.14,.19],hat:[6100,.07,.07]},
    echo:[.395,.35,.40],
    skin:{plate:'#637c39',mark:'#ffd783',shell:'#293b21',key:'#ffdc8a',rim:'#a4f08c',roughness:.48,metalness:.13},
  },
  ambient: {
    name:'Эмбиент', bpm:68, scale:[0,2,4,7,9,14], swing:0, generativeGain:1.02,
    lead:{wave:'sine',cut:3500,attack:.20,tail:3.5,layer:.21,interval:19},
    bass:{wave:'sine',cut:340,tail:3.1,level:.24},
    keys:{wave:'sine',attack:.46,tail:12.0,cut:1800,level:.088},
    drums:{kick:[70,44,.24,.14],snare:[2600,170,.19,.065],hat:[5900,.13,.057]},
    echo:[.661,.32,.28],
    skin:{plate:'#bec8e4',mark:'#263652',shell:'#7385ac',key:'#faf4ff',rim:'#b4b2f6',roughness:.3,metalness:.06},
  },
  wave: {
    name:'Синтвейв', bpm:106, scale:[0,2,3,7,8,12], swing:0, generativeGain:.87,
    lead:{wave:'sawtooth',cut:1880,attack:.027,tail:2.36,layer:.34,interval:0},
    bass:{wave:'sawtooth',cut:530,tail:.72,level:.28},
    keys:{wave:'triangle',attack:.065,tail:5.7,cut:1700,level:.085},
    drums:{kick:[145,47,.20,.49],snare:[2190,198,.22,.29],hat:[6800,.067,.085]},
    echo:[.425,.23,.23],
    skin:{plate:'#7b5ba1',mark:'#211c38',shell:'#3b254f',key:'#ffd4e9',rim:'#ff75c7',roughness:.26,metalness:.39},
  },
};
