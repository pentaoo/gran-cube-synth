import {Color,SRGBColorSpace} from 'three';
import {finishes,finishDuration} from './block-materials';

function lights(id){
  const {base,edge}=finishes[id];
  // Keep the shell's hue, but give pale and dark materials equally bright reflections.
  const {h,s}=new Color(base).getHSL({},SRGBColorSpace);
  return {fill:new Color().setHSL(h,.5+s*.5,.56,SRGBColorSpace),edge:new Color(edge)};
}

// The far sky is fixed. Only the light reflected from the instrument moves.
function stardust(){
  let seed=53;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  return Array.from({length:405},()=>({
    x:random(),y:random(),size:.56+random()**4*1.1,opacity:.1+random()**2*.51,
  }));
}

function haze(ctx,x,y,rx,ry,color,opacity){
  if(opacity<=0)return;
  ctx.save();
  ctx.globalAlpha=Math.min(1,opacity);
  ctx.translate(x,y);ctx.scale(rx,ry);
  const glow=ctx.createRadialGradient(0,0,0,0,0,1);
  glow.addColorStop(0,color);glow.addColorStop(1,color+'00');
  ctx.fillStyle=glow;ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}

export function createSpace(canvas){
  const sky=canvas.querySelector('.sky').getContext('2d',{alpha:false});
  const light=canvas.querySelector('.reflections, .satellites').getContext('2d');
  const dust=stardust();
  let w,h,unit,cx,cy,horizon,floor,pan=0,tilt=0;
  let genre,previous,target,current,changedAt,dirty=true,lastPulse=false;
  function setGenre(id){
    if(genre===id)return;
    genre=id;
    previous=current;
    target=lights(id);
    changedAt=performance.now();
    dirty=true;
  }
  function resize(host){
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h)return;
    const rect=host.getBoundingClientRect(),origin=canvas.getBoundingClientRect();
    cx=rect.left-origin.left+rect.width*.5;
    cy=rect.top-origin.top+rect.height*.5;
    unit=Math.min(rect.width,rect.height);
    floor=cy+unit*.458;
    horizon=cy+unit*.116;
    // Soft reflections can use a much smaller backing store than the grid.
    for(const ctx of [sky,light]){
      const density=Math.min(devicePixelRatio,ctx===sky?1.25:.63,(ctx===sky?2020:1024)/Math.max(w,h));
      ctx.canvas.width=Math.round(w*density);ctx.canvas.height=Math.round(h*density);
      ctx.setTransform(density,0,0,density,0,0);
    }
    dirty=true;
  }
  function paintSky(edge,fill){
    const distance=h-horizon;
    sky.fillStyle='#060611';sky.fillRect(0,0,w,h);
    haze(sky,cx,cy,Math.max(unit*1.35,w*.66),h*.78,fill,.3);
    haze(sky,cx,horizon,Math.max(unit*1.3,w*.61),h*.48,edge,.31);
    haze(sky,cx-unit*.31,horizon,unit*.98,h*.17,fill,.4);
    haze(sky,cx+unit*.31,horizon,unit*.96,h*.16,edge,.38);
    haze(sky,cx,horizon,Math.max(unit*1.4,w*.56),h*.049,edge,.25);
    haze(sky,cx,horizon,unit*.97,h*.006,'#ffffff',.13);
    const grid=sky.createLinearGradient(0,horizon,0,h);
    grid.addColorStop(0,edge+'00');
    grid.addColorStop(.08,edge+'0c');
    grid.addColorStop(.27,edge+'33');
    grid.addColorStop(1,edge+'03');
    sky.lineWidth=.9;sky.strokeStyle=grid;
    sky.beginPath();
    const extent=Math.ceil(15*w/Math.max(1,unit));
    for(let i=-extent;i<=extent;i++){
      sky.moveTo(cx,horizon);
      sky.lineTo(cx+i*unit*.45,h);
    }
    for(let i=1;i<19;i++){
      const y=horizon+distance*1.85/(i+1);
      sky.moveTo(0,y);sky.lineTo(w,y);
    }
    sky.stroke();
    sky.fillStyle=edge;
    for(const star of dust){
      if(w<650&&star.opacity<.35)continue;
      const x=star.x*w,y=star.y*horizon;
      sky.globalAlpha=star.opacity;
      sky.fillRect(x,y,star.size,star.size);
    }
    sky.globalAlpha=1;
    haze(sky,cx,floor,unit*.62,unit*.116,edge,.42);
    haze(sky,cx,floor,unit*.35,unit*.055,'#060611',.95);
    const rim=sky.createRadialGradient(cx,cy,unit*.34,cx,cy,Math.max(w*.61,h*.66));
    rim.addColorStop(0,'#02020b00');rim.addColorStop(1,'#02020bba');
    sky.fillStyle=rim;sky.fillRect(0,0,w,h);
  }
  function setView(x,y){pan=x;tilt=y;}
  function render(time,pulses,reduced,fx){
    if(!w||!h)return false;
    if(dirty||previous){
      const u=!previous||reduced?1:Math.min(1,Math.max(0,(time-changedAt)/finishDuration));
      const blend=u*u*(3-2*u);
      current=u===1?target:{
        fill:previous.fill.clone().lerp(target.fill,blend),
        edge:previous.edge.clone().lerp(target.edge,blend),
      };
      if(u===1)previous=null;
      paintSky('#'+current.edge.getHexString(),'#'+current.fill.getHexString());
      dirty=false;
    }
    const gain=reduced?.26:1;
    const bass=pulses[1]*gain,drums=pulses[2]*gain;
    const room=fx.room*gain,echo=fx.echo*gain;
    const active=bass+drums+room+echo>0;
    if(lastPulse||active)light.clearRect(0,0,w,h);
    if(active){
      const edge='#'+current.edge.getHexString();
      const x=cx+unit*.044*pan,y=cy+unit*.027*tilt;
      haze(light,x,y,unit*(.66+room*.23),unit*.61,edge,bass*.4+room*.45);
      haze(light,x,floor,unit*.41,unit*.061,edge,drums*.59+bass*.17);
      for(let i=1;i<=3&&echo>0;i++){
        haze(light,x,horizon,unit*(.46+i*.25),unit*.073,edge,echo*.43/i);
      }
    }
    lastPulse=active;
    return Boolean(previous);
  }
  return {setView,setGenre,render,resize};
}
