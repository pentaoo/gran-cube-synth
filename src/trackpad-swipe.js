// WheelEvent has no portable end-of-gesture event. Consume momentum, including
// direction jitter, until there is a quiet interval between physical gestures.
export function createTrackpadSwipe(onSwipe) {
  let last=-Infinity, started=0, x=0, y=0, used=false;
  return (dx,dy,now)=>{
    if(!dx&&!dy)return;
    if(now-last>220){started=now;x=0;y=0;used=false;}
    last=now;
    if(used)return;
    x+=dx;y+=dy;
    const distance=Math.max(Math.abs(x),Math.abs(y));
    if(distance<42)return;
    used=true;
    const direction=Math.abs(x)>=Math.abs(y)?(x>0?'left':'right'):(y>0?'up':'down');
    const speed=distance/Math.max(16,now-started+16);
    onSwipe(direction,Math.round(450-Math.min(1,speed/3)*130));
  };
}
