import * as T from 'three';
import {approach} from './scene-motion';

const height=1.105, depth=.96, colors=['#c9ee9a','#9dd6ff','#ffd07b'];

function roundedRect(path,width,height,radius){
  const x=width/2,y=height/2,r=radius;
  path.moveTo(-x+r,-y);
  path.lineTo(x-r,-y);path.quadraticCurveTo(x,-y,x,-y+r);
  path.lineTo(x,y-r);path.quadraticCurveTo(x,y,x-r,y);
  path.lineTo(-x+r,y);path.quadraticCurveTo(-x,y,-x,y-r);
  path.lineTo(-x,-y+r);path.quadraticCurveTo(-x,-y,-x+r,-y);
  return path;
}

export function makeRowSleeves(scene,blockSize){
  const width=2*1.17+blockSize+.18;
  const shape=roundedRect(new T.Shape(),width,height,.16);
  shape.holes.push(roundedRect(new T.Path(),width-.095,height-.095,.114));
  const geometry=new T.ExtrudeGeometry(shape,{
    depth,curveSegments:5,bevelEnabled:true,bevelSize:.014,bevelThickness:.016,bevelSegments:2,
  });
  const rows=colors.map((color,row)=>{
    const rim=new T.MeshBasicMaterial({color,toneMapped:false,transparent:true,opacity:0,depthWrite:false});
    const facets=new T.MeshPhysicalMaterial({
      color,emissive:color,emissiveIntensity:.23,roughness:.27,metalness:.18,
      clearcoat:.65,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,
    });
    const mesh=new T.Mesh(geometry,[rim,facets]);
    mesh.name='Instrument row '+row;
    mesh.userData.sleeve={width,height,depth};
    mesh.renderOrder=2;
    mesh.visible=false;
    scene.add(mesh);
    return mesh;
  });

  return {
    update(active,selected,spacing,amount){
      let moving=false;
      for(const [row,mesh] of rows.entries()){
        const [rim,facets]=mesh.material;
        const goal=row===active?(selected?.94:.83):0;
        rim.opacity=approach(rim.opacity,goal,amount);
        facets.opacity=rim.opacity*.48;
        mesh.visible=rim.opacity>.012;
        mesh.position.set(0,(1-row)*spacing,spacing-depth/2);
        mesh.scale.x=(2*spacing+blockSize+.18)/width;
        moving ||= rim.opacity!==goal;
      }
      return moving;
    },
    dispose(){
      geometry.dispose();
      rows.forEach(mesh=>mesh.material.forEach(material=>material.dispose()));
    },
  };
}
