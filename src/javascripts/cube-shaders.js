export const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in mat4 model;
layout(location=6) in vec3 positiveMarks;
layout(location=7) in vec3 negativeMarks;
layout(location=8) in float highlight;
layout(location=9) in vec3 soundGlow;
layout(location=10) in vec4 soundTile;
uniform mat4 viewProjection;
out vec3 localPosition;
out vec3 localNormal;
out vec3 worldPosition;
out vec3 worldNormal;
flat out vec3 frontMarks;
flat out vec3 backMarks;
flat out float selected;
flat out vec3 radiance;
flat out vec4 voice;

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
  voice = soundTile;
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
flat in vec4 voice;
uniform vec4 liveFX; // filter, repeat, crush, tape brake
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

  // Etched, backlit marks. Fade their lamps on the two receding faces.
  float d=engraving(uv*.672,int(mark));
  float width=clamp(fwidth(d)*.75,.004,.042);
  float cut=1.0-smoothstep(-width,width,d);
  float halo=exp(-max(0.0,d)*15.5);
  float bevel=1.0-smoothstep(.76,1.0,max(max(abs(localNormal.x),abs(localNormal.y)),abs(localNormal.z)));
  float inset=max(abs(uv.x),abs(uv.y));
  float rim=smoothstep(.69,.89,inset);
  float variation=grain>0.001 ? surfaceGrain(localPosition) : 0.0;
  float rough=clamp(material.x+variation*grain*.36,.08,1.0);
  float metal=material.y, scatter=material.z, emission=material.w;
  float facing=clamp(dot(n,v),0.0,1.0);
  float fresnel=pow(1.0-facing,3.0);
  float front=smoothstep(.5,.95,n.z);
  float top=max(n.y,0.0);
  float height=worldPosition.y/3.0+.5;
  float lateral=worldPosition.x-worldPosition.z;
  vec3 cool=vec3(.31,.29,1.0);
  vec3 tint=mix(cool,edge,.77);
  vec3 neon=mix(tint,edge,smoothstep(-.5,1.9,lateral));
  vec3 key=normalize(vec3(-.6,1.0,.3));
  float light=max(dot(n,key),0.0);
  float diffuse=.09+.20*light+.35*top+.17*height;
  vec3 col=base*diffuse*(1.0-metal*.46)*(1.0+variation*grain);
  // The bevel meets a dark recessed gasket, wider towards the corners.
  float corner=smoothstep(.51,.89,min(abs(uv.x),abs(uv.y)));
  col*=1.0-.64*rim-.14*corner;
  col+=neon*front*.04*smoothstep(-.62,1.0,uv.y-.43*uv.x);
  // Coloured reflections across individual plates and along the whole shell.
  float shine=smoothstep(-.15,1.75,worldPosition.y-.48*worldPosition.x+.26*worldPosition.z);
  col+=mix(cool,edge,.19)*shine*(.015+.052*front);
  col+=neon*.057*pow(max(0.0,1.0-height),3.0)*front;
  float side=max(0.0,n.x);
  col+=edge*side*pow(max(.0,.5-worldPosition.z/3.),3.0)*.24;
  float slope=.3*(worldPosition.y+.5*worldPosition.z)-r.x*.4;
  float band=smoothstep(.21,.57,slope)*(1.0-smoothstep(.57,.65,slope));
  col+=mix(cool,edge,.57)*band*.063*side;
  col+=neon*scatter*(.017+.15*fresnel+.1*rim);
  col+=mix(cool,edge,.32)*top*(.033+.22*smoothstep(.0,2.3,-lateral));
  col+=neon*front*(.012+.038*height)*smoothstep(-.54,.4,r.y+.16*r.x);
  // A long reflection along the horizon and two soft lights above the instrument.
  float gloss=1.0-rough;
  float strip=exp(-abs(r.y+.13)*mix(6.0,18.0,gloss));
  float box=pow(max(0.0,dot(r,key)),mix(6.0,24.0,gloss));
  float kick=pow(max(0.0,dot(r,normalize(vec3(.1,.9,-.58)))),18.0);
  vec3 spec=mix(vec3(.95,.86,1.0),neon,metal*.42);
  col+=(spec*(box*.91+kick*.71)+tint*strip*.15)*(.42+gloss);
  // Tight glints on the curved lip, plus light from within the seams.
  float glint=exp(-abs(r.y-.79)*12.0)+exp(-abs(r.x+.9)*15.0);
  col+=spec*glint*bevel*.57;
  col+=neon*bevel*(.11+.46*light+.64*fresnel+emission*.79);
  col+=neon*(fresnel*.18+pow(inset,13.0)*.23);
  col+=edge*pow(max(0.0,-n.y),2.0)*.38;
  float groove=exp(-abs(inset-.81)*109.0);
  col+=mix(edge,spec,.48)*groove*.113;
  col*=1.0-.3*exp(-abs(inset-.78)*90.0);
  float seam=max(selected-1.0,0.0);
  if(mark<0.0){
    col*=.037;
    col+=neon*seam*(bevel*.45+groove*1.24);
  }else{
    col+=neon*min(1.0,selected)*(.042+rim*.18+bevel*.35);
    col+=mix(edge,vec3(1.0),.49)*seam*(groove+.48*bevel);
  }
  // Restrict light to the exact engraved side, including while it turns.
  vec3 onset=radiance*smoothstep(.32,.9,dot(localNormal,voice.xyz));
  float response=voice.w<.5 ? 1.7*halo+rim*.33+.09
    : voice.w<1.5 ? .45+rim*.69 : .28+rim*.99+bevel;
  col+=onset*response;
  float lamp=.34+.66*front;
  vec3 symbol=mix(edge,vec3(1.0),.74);
  // Keep the markings legible on the two pale finishes during transitions.
  float pale=smoothstep(.23,.42,dot(base,vec3(.21,.72,.07)));
  col+=neon*halo*lamp*.24*(1.0-pale);
  vec3 ink=mix(col*.55+edge*.36,symbol*1.18,front);
  vec3 darkInk=vec3(.023,.014,.046);
  col=mix(col,mix(ink+onset*.3,darkInk,pale),cut);
  col+=liveFX.y*edge*(bevel*.65+groove);
  col*=1.0-liveFX.x*.5*(1.0-cut)-liveFX.w*.64;
  if(liveFX.z>0.0){
    float grit=surfaceGrain(floor(localPosition*39.0)*.023);
    col*=1.0+grit*liveFX.z*.78;
  }
  col=max(vec3(0.0),col);
  col=col/(.94+.19*col);
  outColor=vec4(pow(clamp(col,0.0,1.0),vec3(.4545)),1.0);
}`;
