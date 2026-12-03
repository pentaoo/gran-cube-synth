import { Vector3 } from 'three';

function roundedFace(ctx,points) {
  const radius=.042;
  ctx.beginPath();
  for(let i=0;i<4;i++){
    const prev=points[(i+3)%4],corner=points[i],next=points[(i+1)%4];
    const x=corner[0]+radius*(prev[0]-corner[0]),y=corner[1]+radius*(prev[1]-corner[1]);
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    ctx.quadraticCurveTo(corner[0],corner[1],corner[0]+radius*(next[0]-corner[0]),corner[1]+radius*(next[1]-corner[1]));
  }
  ctx.closePath();
}

// Canvas2D has affine transforms, so project a small grid on each printed face.
function drawPrint(ctx,image,points) {
  const [a,b,,d]=points;
  function at(u,v){
    const wa=(1-u-v)*a[3],wb=u*b[3],wd=v*d[3],depth=wa+wb+wd;
    return [(wa*a[0]+wb*b[0]+wd*d[0])/depth,(wa*a[1]+wb*b[1]+wd*d[1])/depth];
  }
  const grid=Array.from({length:3},(_,y)=>[0,.5,1].map(x=>at(x,y/2)));
  const size=image.width/2;
  for(let y=0;y<2;y++)for(let x=0;x<2;x++){
    const tl=grid[y][x],tr=grid[y][x+1],bl=grid[y+1][x],br=grid[y+1][x+1];
    for(const second of [false,true]){
      const o=second?br:tl,along=second?bl:tr,down=second?tr:bl;
      ctx.save();ctx.beginPath();ctx.moveTo(...o);ctx.lineTo(...along);ctx.lineTo(...down);ctx.closePath();ctx.clip();
      ctx.transform(along[0]-o[0],along[1]-o[1],down[0]-o[0],down[1]-o[1],o[0],o[1]);
      if(second){ctx.translate(1,1);ctx.scale(-1,-1);}
      ctx.drawImage(image,x*size,y*size,size,size,0,0,1,1);ctx.restore();
    }
  }
}

// Uses the same camera, meshes and slice transforms on devices without WebGL 2.
export function canvasRenderer(canvas) {
  const ctx=canvas.getContext('2d'),sun=new Vector3(-.4,1,.65).normalize();
  const bounds=.465;
  const faces=[
    [[1,0,0],[0,0,-1],[0,1,0]], [[-1,0,0],[0,0,1],[0,1,0]],
    [[0,1,0],[1,0,0],[0,0,-1]], [[0,-1,0],[1,0,0],[0,0,1]],
    [[0,0,1],[1,0,0],[0,1,0]], [[0,0,-1],[-1,0,0],[0,1,0]]
  ].map(face=>face.map(v=>new Vector3(...v)));
  let w,h,dpr;
  function point(world,camera){
    world.applyMatrix4(camera.matrixWorldInverse);
    const depth=-world.z;
    const p=world.applyMatrix4(camera.projectionMatrix);
    return [(p.x+1)*w/2,(1-p.y)*h/2,p.z,depth];
  }
  return {
    domElement:canvas,
    setSize(width,height){w=width;h=height;dpr=Math.min(1.3,devicePixelRatio);canvas.width=w*dpr;canvas.height=h*dpr;},
    render(scene,camera){
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      scene.updateMatrixWorld(true);
      const shadow=point(new Vector3(.12,-2.25,0),camera);
      ctx.save();ctx.translate(shadow[0],shadow[1]);ctx.scale(h*.32,h*.065);
      const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#33352f3d');g.addColorStop(1,'#33352f00');
      ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
      const polygons=[],sleeves=[];
      scene.traverse(mesh=>{
        if(mesh.userData.sleeve&&mesh.visible){
          const {width,height,depth}=mesh.userData.sleeve;
          const rect=z=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>
            point(new Vector3(x*width/2,y*height/2,z).applyMatrix4(mesh.matrixWorld),camera));
          sleeves.push({front:rect(depth),back:rect(0),material:mesh.material[0]});
        }
        if(!mesh.userData.block)return;
        faces.forEach(([normal,u,v],i)=>{
          const center=normal.clone().multiplyScalar(bounds);
          const mid=center.clone().applyMatrix4(mesh.matrixWorld);
          const n=normal.clone().transformDirection(mesh.matrixWorld);
          if(n.dot(camera.position.clone().sub(mid))<=0)return;
          const pts=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>point(center.clone().addScaledVector(u,x*bounds).addScaledVector(v,y*bounds).applyMatrix4(mesh.matrixWorld),camera));
          polygons.push({pts,z:point(mid,camera)[2],mat:mesh.material[i],shade:Math.max(0, .26-.24*n.dot(sun))});
        });
      });
      for(const {front,back,material} of sleeves){
        ctx.save();
        ctx.fillStyle=material.color.getStyle();ctx.strokeStyle=ctx.fillStyle;
        ctx.globalAlpha=material.opacity*.34;ctx.lineWidth=2;
        roundedFace(ctx,back);ctx.stroke();
        for(let i=0;i<4;i++){
          const next=(i+1)%4;
          roundedFace(ctx,[front[i],front[next],back[next],back[i]]);ctx.fill();
        }
        ctx.restore();
      }
      polygons.sort((a,b)=>b.z-a.z);
      for(const {pts,mat,shade} of polygons){
        ctx.save();roundedFace(ctx,pts);ctx.clip();ctx.fillStyle='#'+mat.color.getHexString();ctx.fill();
        if(mat.map)drawPrint(ctx,mat.map.image,pts);
        roundedFace(ctx,pts);ctx.fillStyle='rgba(30,36,44,'+shade+')';ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.32)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
      }
      for(const {front,material} of sleeves){
        ctx.save();ctx.globalAlpha=material.opacity;
        ctx.strokeStyle=material.color.getStyle();ctx.lineWidth=Math.max(2,Math.min(w,h)*.006);
        roundedFace(ctx,front);ctx.stroke();ctx.restore();
      }
    },
    dispose(){}
  };
}
