// Shared shader code: sky and studio light, noise. One analytic environment feeds glass, gold, water and windows.
// The number changes whenever the packed files do. Without it a browser could go on using yesterday's egg under today's name.
export const PACK = '20261231'
export const COMMON = /* glsl */`
precision highp float;
uniform vec3 uTop,uMid,uHor,uGnd,uSunC,uSunD; uniform float uStars,uTime,uBox,uAur;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
#ifdef VR
#define sky skyA
#define env envA
#endif
vec3 sky(vec3 d,float r){ // r = roughness
  float y=d.y; float w=.05+r*.5; float s=max(0.,dot(d,uSunD)); float s2=max(0.,dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(uSunD.x,0.,uSunD.z)+1e-5)));
  vec3 hor=mix(mix(uHor,uMid,.42),uHor*1.18,s2*s2);
  vec3 c=mix(hor,uMid,smoothstep(0.,.17+r*.3,y)); c=mix(c,uTop,smoothstep(.08,.55,y));
  c=mix(c,uGnd,smoothstep(w,-w,y+.02));
  c+=uSunC*(pow(s,mix(900.,6.,sqrt(r)))*mix(9.,.4,sqrt(r))+pow(s,40.)*.35+pow(s,6.)*.20);
  return c; }
float strip(float x,float c,float w,float e){return smoothstep(w+e,w-e,abs(x-c));}
vec3 studio(vec3 d,float r){ // long soft boxes, only seen in reflections
  float e=.012+r*.6, a=atan(d.x,-d.z), y=d.y; float s=0.;
  float g=smoothstep(-.55,.75,y);
  s+=strip(a,.98,.075,e)*smoothstep(-.55-e,-.25,y)*smoothstep(.90+e,.60,y)*(.35+g);
  s+=strip(a,-1.18,.030,e)*smoothstep(-.7-e,-.3,y)*smoothstep(.88+e,.55,y)*(.3+g);
  s+=strip(a,-1.31,.012,e)*smoothstep(-.7-e,-.3,y)*smoothstep(.88+e,.55,y)*.6;
  s+=strip(abs(a),2.55,.10,e)*smoothstep(-.3,.0,y)*smoothstep(.8,.5,y)*.4;
  return vec3(1.,.985,.95)*s*uBox/(1.+r*2.5); }
vec3 aur(vec3 d){ // northern lights: three curtains that sway above the horizon
  if(d.y<.01) return vec3(0.); float a=atan(d.x,-d.z); vec3 c=vec3(0.);
  for(int i=0;i<3;i++){ float k=float(i),q=a+k*1.7; float h=.075+.075*k+.035*sin(q*2.6+uTime*.07+k*2.)+.03*sin(q*6.1-uTime*.11)+.02*vn(vec2(q*9.,uTime*.12+k)); float y=d.y-h;
    float v=smoothstep(-.012,.012,y)*exp(-max(0.,y)*(9.5-k*1.6)); float ray=.30+.70*vn(vec2(q*46.+vn(vec2(q*5.,uTime*.2))*5.,uTime*.35+k*9.)); float gate=smoothstep(.22,.62,vn(vec2(q*1.5+k*4.,uTime*.045+k)));
    c+=mix(vec3(.10,1.,.55),vec3(.55,.28,1.),smoothstep(.0,.26,y))*v*ray*gate*(1.15-k*.22); }
  return c; }
vec3 env(vec3 d,float r){vec3 c=sky(d,r)+studio(d,r); if(uAur>.01) c+=aur(d)*uAur*.8; return c;}
#ifdef VR
// In the headset every pixel is drawn twice, seventy times a second. So the same sky is painted once on a small cube, and everything that shines looks it up there; and each shader develops its own picture, since nothing comes after it.
#undef sky
#undef env
uniform samplerCube uEnv;
vec3 env(vec3 d,float r){ return textureLod(uEnv,d,1.15*log2(1.+r*42.)).rgb; }
vec3 sky(vec3 d,float r){ return env(d,r); }
vec3 grade(vec3 c){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*(c*1.25); c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081); c=clamp(B*c,0.,1.); c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); return max(vec3(0.),l+(c-l)*1.06); }
#endif
vec3 coat(vec3 rf,vec3 N,vec3 V,float nv,float day){ vec3 film=.5+.5*cos(6.2832*(vec3(1.,.82,.66)*1.5*nv+vec3(0.,.1,.22))); return env(rf,.018)*(.055+.945*pow(1.-nv,5.))*mix(vec3(1.),film*1.7,.38)*1.25*day+uSunC*pow(1.-nv,3.)*.40*max(0.,dot(N,uSunD)*.6+.4)*day; }
vec3 through(vec3 c,vec3 V){ return c*uSunC*(pow(max(0.,dot(-V,uSunD)),5.)*1.1); }
vec3 deep(vec3 c){ return max(vec3(0.),mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.22)); }
`
export const PALETTES = {
  // top, mid, horizon, ground, sun colour, sun direction, stars, studio light, cloud lit, cloud shade, ink (1 = light text)
  dusk:   ['#0b2c55','#3f7fa0','#ff9d5c','#2c5568','#ff8a3a',[-.50,.055,-.86],.35,2.4,'#ffc79a','#38667f',1],
  morning:['#1560b4','#5fb5ea','#ffeed6','#86b7cc','#ffdf9c',[-.45,.34,-.72],0,2.0,'#fffdf6','#a6d8f6',0],
  noon:   ['#2583d3','#8fd0f2','#eefaff','#a3cfe2','#fff0cf',[.4,.55,-.6],0,1.8,'#ffffff','#b4def7',0],
  golden: ['#2b5872','#c79264','#ffd58c','#7a6a58','#ffb04d',[.62,.16,-.76],0,2.1,'#ffe3b4','#b98a68',1],
  night:  ['#02070f','#0a2233','#1d5160','#05141d','#9fd0ff',[.5,.45,-.74],1,1.5,'#3c6d80','#0b2430',1],
  desert: ['#1f5a78','#dba070','#ffe0a6','#a07350','#ffbe66',[-.6,.2,-.77],0,2.,'#ffe7c4','#c99770',1],
  brass:  ['#12342f','#5f7a56','#f3c46a','#33483c','#ffc054',[.6,.14,-.78],.3,2.2,'#ffdf9d','#5d6d4c',1],
  rose:   ['#5b2f52','#d9839a','#ffd9cf','#9a6076','#ffc0a8',[-.5,.2,-.84],.1,2.1,'#fff0ea','#cd8ba0',1],
  snow:   ['#06162c','#1c4468','#8fc4dc','#163049','#cfe6ff',[.4,.4,-.82],.9,1.8,'#cfe4f1','#2f5a7c',1],
  forest: ['#07231f','#1d5448','#c7dca0','#123a32','#ffe9a8',[.5,.22,-.83],.2,1.9,'#dcebc4','#2b6155',1],
  pearl:  ['#9fc3d6','#dcebf0','#ffffff','#d5e2e6','#fff3dc',[-.4,.42,-.8],0,1.6,'#ffffff','#bfe0f2',0],
  aurora: ['#020a1a','#0a3340','#2f9a8c','#0a2430','#9fffe0',[.35,.42,-.84],1,1.7,'#79c9c0','#123c4c',1],
  party:  ['#050618','#1b1f55','#8a4a86','#141736','#ffc27a',[-.3,.10,-.95],1,1.9,'#a985c8','#23265c',1],
  stage:  ['#0d0a1c','#40204a','#ff5c4a','#1c1026','#ff7a4d',[0.,.06,-1.],.5,2.1,'#ff9b80','#3a1f42',1],
}
