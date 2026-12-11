export const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in mat4 model;
layout(location=6) in vec3 positiveMarks;
layout(location=7) in vec3 negativeMarks;
layout(location=8) in float highlight;
layout(location=9) in vec3 soundGlow;
uniform mat4 viewProjection;
out vec3 localPosition;
out vec3 localNormal;
out vec3 worldPosition;
out vec3 worldNormal;
flat out vec3 frontMarks;
flat out vec3 backMarks;
flat out float selected;
flat out vec3 radiance;

void main() {
  vec4 point = model * vec4(position,1.0);
  localPosition = position;
  localNormal = normal;
  worldPosition = point.xyz;
  worldNormal = mat3(model) * normal;
  frontMarks = positiveMarks;
  backMarks = negativeMarks;
  selected = highlight;
  radiance = soundGlow;
  gl_Position = viewProjection * point;
}`;

export const fragment = `#version 300 es
precision highp float;
in vec3 localPosition;
in vec3 localNormal;
in vec3 worldPosition;
in vec3 worldNormal;
flat in vec3 frontMarks;
flat in vec3 backMarks;
flat in float selected;
flat in vec3 radiance;
uniform vec3 cameraPosition;
uniform vec3 base;
uniform vec3 edge;
uniform vec4 material; // roughness, metallic, subsurface and emission
uniform float grain;
uniform float blockSize;
out vec4 outColor;

float ring(vec2 p,float radius) { return abs(length(p)-radius)-.016; }

float engraving(vec2 p,int mark) {
  if (mark<0) return 1.0;
  if (mark==0) return min(ring(p,.20),length(p)-.035);
  if (mark==1) return abs((abs(p.x)+abs(p.y)-.206)*.7071)-.016;
  if (mark==2) {
    vec2 a=abs(p);
    return min(length(vec2(max(0.0,a.x-.137),a.y)),length(vec2(a.x,max(0.0,a.y-.137))))-.016;
  }
  if (mark==3) return min(ring(p,.20),ring(p,.082));
  if (mark==4) {
    vec2 a=abs(p);
    return min(length(a-vec2(.119,0.0)),length(a-vec2(0.0,.119)))-.033;
  }
  vec2 q=abs(p)-vec2(.154);
  float square=length(max(q,0.0))+min(max(q.x,q.y),0.0);
  return min(abs(square)-.016,length(p)-.037);
}

float surfaceGrain(vec3 p) {
  // Subpixel structure only modulates surface roughness and absorption.
  vec3 cells=floor(p*192.0);
  return fract(sin(dot(cells,vec3(19.17,71.51,43.72)))*4375.271)-.5;
}

void main() {
  vec3 n=normalize(worldNormal);
  vec3 v=normalize(cameraPosition-worldPosition);
  vec3 r=reflect(-v,n);
  vec3 p=localPosition*2.0/blockSize;
  vec3 s=abs(p);
  vec3 marks=mix(backMarks,frontMarks,step(vec3(0.0),p));
  vec2 uv;
  float mark;
  if(s.x>s.y && s.x>s.z) {uv=p.yz;mark=marks.x;}
  else if(s.y>s.z) {uv=p.xz;mark=marks.y;}
  else {uv=p.xy;mark=marks.z;}

  float d=engraving(uv,int(mark));
  float width=max(fwidth(d),.004);
  float cut=1.0-smoothstep(-width,width,d);
  float cutEdge=(1.0-smoothstep(-width,width,engraving(uv+vec2(-.011,.010),int(mark))))-cut;
  float facet=max(max(abs(localNormal.x),abs(localNormal.y)),abs(localNormal.z));
  float bevel=1.0-smoothstep(.78,.997,facet);
  float variation=grain>0.001 ? surfaceGrain(localPosition) : 0.0;
  float rough=clamp(material.x+variation*grain*.36,.08,1.0);
  float metal=material.y, scatter=material.z, emission=material.w;
  vec3 key=normalize(vec3(-.68,.93,1.0)), fill=normalize(vec3(.94,.33,-.83));
  float facing=max(dot(n,v),0.0);
  float light=max(dot(n,key),0.0)*.62+max(dot(n,fill),0.0)*.27;
  float sky=.26+.22*max(0.0,n.y)+.07*max(0.0,-n.y);
  vec3 diffuse=base*(sky+light)*(1.0-metal*.55);
  diffuse*=1.0+variation*grain*.52;
  if(mark<0.0) diffuse*=.73;
  // Two studio softboxes, with narrower reflected lobes on polished surfaces.
  float gloss=1.0-rough;
  float broad=pow(max(0.0,dot(r,key)),mix(5.0,65.0,gloss));
  float rear=pow(max(0.0,dot(r,fill)),mix(4.0,39.0,gloss));
  float strip=exp(-abs(r.x+.19)*mix(4.0,20.0,gloss))*smoothstep(-.16,.85,r.y);
  float fresnel=pow(1.0-facing,4.0);
  vec3 specColor=mix(vec3(.17),base,metal);
  vec3 col=diffuse+specColor*(broad*1.6+rear*.82+strip*gloss*1.35);
  float glaze=pow(gloss,4.0)*(1.0-metal)*(1.0-emission);
  float panel=(1.0-smoothstep(.018,.075,abs(r.x+.42+r.y*.12)))
    *smoothstep(-.63,-.43,r.y)*(1.0-smoothstep(-.06,.08,r.y));
  col+=vec3(.69,.86,.83)*panel*glaze*.55;
  col+=edge*scatter*(.14+.48*bevel+.25*fresnel)*(sky+light);
  col+=mix(vec3(.48),edge,metal*.58)*fresnel*(.11+gloss*.11);
  // Light lives on the rounded rim, with a cooler hue on the receding sides.
  vec3 neon=mix(edge,vec3(.11,.40,1.0),smoothstep(.0,.84,n.x)*.84);
  col+=neon*emission*(bevel*1.17+fresnel*.14);
  float innerRim=smoothstep(.71,.99,max(abs(uv.x),abs(uv.y)));
  col+=radiance*(innerRim*.64+bevel*.76+.024);
  col=mix(col,col*.53+vec3(.008),cut);
  col+=vec3(cutEdge*.052);
  col+=mix(vec3(.27,.40,.55),neon,emission) * selected * (cut*.12+bevel*.07);
  // Gentle highlight roll-off keeps pale material distinct from the white stage.
  col=max(vec3(0.0),col);
  col=col/(.89+.19*col);
  outColor=vec4(pow(clamp(col,0.0,1.0),vec3(.4545)),1.0);
}`;
