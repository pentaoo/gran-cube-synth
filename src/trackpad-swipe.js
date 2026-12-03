// Wheel events have no portable gesture boundary. Recognize a new push after
// a pause, a direction change, or a fresh burst over the fading inertia.
export function createTrackpadSwipe(onSwipe) {
  let last=-Infinity, started=0, x=0, y=0, peak=0, previous=0;
  let used=false, slowing=false, direction=null;
  return function swipe(dx,dy,now){
    const magnitude=Math.max(Math.abs(dx),Math.abs(dy));
    if(!magnitude)return;
    const nextDirection=Math.abs(dx)>=Math.abs(dy)
      ?(dx>0?'left':'right'):(dy>0?'up':'down');
    const gap=now-last;
    const sameAxis=['left','right'].includes(nextDirection)===['left','right'].includes(direction);
    const changed=used&&nextDirection!==direction&&magnitude>=6
      &&(sameAxis||Math.min(Math.abs(dx),Math.abs(dy))<magnitude*.65);
    const renewed=used&&slowing&&magnitude>=6&&magnitude>previous*1.6&&magnitude-previous>3;
    if(gap>140||changed||renewed){
      x=0;y=0;peak=0;used=false;slowing=false;started=now;
      direction=nextDirection;
    }
    if(used&&now-started>80&&magnitude<peak*.65)slowing=true;
    peak=Math.max(peak,magnitude);previous=magnitude;last=now;
    if(used)return;
    x+=dx;y+=dy;
    const distance=Math.max(Math.abs(x),Math.abs(y));
    if(distance<48)return;
    used=true;
    direction=Math.abs(x)>=Math.abs(y)?(x>0?'left':'right'):(y>0?'up':'down');
    const velocity=distance/Math.max(16,now-started+16);
    const duration=Math.round(Math.max(150,530/(1+velocity*.55)));
    onSwipe(direction,duration);
  };
}
