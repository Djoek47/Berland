// Volumetric sea of clouds: real depth, lit by the palette's sun. Marched in a small picture, then laid behind the eggs by the sky pass.
import * as THREE from './three.module.min.js'
import { COMMON } from './glsl.js'
const FSV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'
const NOISE = /* glsl */`precision highp float; varying vec2 vUv; uniform float z;
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float wor(vec3 p,float n){ p*=n; vec3 i=floor(p),f=p-i; float m=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){ vec3 g=vec3(x,y,k),o=h33(mod(i+g,n)+n)*.9+.05; vec3 d=g+o-f; m=min(m,dot(d,d)); } return 1.-sqrt(m); }
float val(vec3 p,float n){ p*=n; vec3 i=floor(p),f=p-i; f=f*f*(3.-2.*f); 
#define H(a) h33(mod(i+a,n)+n*3.).x
 return mix(mix(mix(H(vec3(0,0,0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ vec3 p=vec3(vUv,z); float w=wor(p,4.)*.625+wor(p,8.)*.25+wor(p,16.)*.125, v=val(p,4.)*.53+val(p,8.)*.27+val(p,16.)*.13+val(p,32.)*.07;
 gl_FragColor=vec4(clamp((v-(1.-w)*.55)/(1.-(1.-w)*.55)*1.25,0.,1.), wor(p,8.)*.6+wor(p,16.)*.28+wor(p,32.)*.12, val(p,3.)*.55+val(p,6.)*.28+val(p,12.)*.17, 1.); }`
const MARCH = /* glsl */`${COMMON}
precision highp sampler3D; varying vec2 vUv; uniform mat4 uIV; uniform sampler3D uN; uniform vec3 uLit,uShd; uniform float uSteps,uF,uTow; uniform vec2 uJ;
float b2(vec2 a){ a=floor(a); return fract(a.x*.5+a.y*a.y*.75); }
const float B=-62.,T=-15.,TB=-24.,TT=74.;
float dens(vec3 p,float fine){ float h=(p.y-B)/(T-B); if(h<=0.||h>=1.) return 0.; vec2 m=p.xz+vec2(uTime*.9,uTime*.25);
 float cov=texture(uN,vec3(m*.00165,.31)).b*.62+texture(uN,vec3(m.yx*.0047+.37,.77)).b*.38; float top=mix(.34,1.,smoothstep(.36,.66,cov));
 float pr=smoothstep(0.,.10,h)*smoothstep(top,top*.40,h); float b=texture(uN,vec3(m.x,p.y*1.15,m.y)*.0095+vec3(0.,uTime*.0006,0.)).r;
 float d=b*1.05-(1.-pr*.92); if(d<=0.) return 0.; if(fine>.0){ float e=texture(uN,vec3(m.x,p.y+uTime*.5,m.y)*.027).g; float e2=texture(uN,vec3(p.y,m.y,m.x)*.083+.2).g; d-=((1.-e)*.40+(1.-e2)*.17)*fine*(1.-d*.8); } return clamp(d*4.2,0.,1.); }
// far off, great towers of cloud rise out of the sea and stand against the sky
float tower(vec3 p,float fine){ vec2 m=p.xz+vec2(uTime*.5,uTime*.14); float r=length(p.xz-cameraPosition.xz), h=(p.y-TB)/(TT-TB); if(h<=0.||h>=1.) return 0.;
 float cov=texture(uN,vec3(m*.00105+.13,.52)).b*.7+texture(uN,vec3(m.yx*.0031,.12)).b*.3; float bright=smoothstep(.45,.75,dot(uShd,vec3(.333))); float top=smoothstep(.47+.055*bright,.68+.04*bright,cov)*smoothstep(150.,330.,r); if(top<.04||h>top) return 0.;
 float pr=smoothstep(top,top*.55,h)*smoothstep(0.,.05,h); float b=texture(uN,vec3(m.x,p.y*.9,m.y)*.0052).r; float d=b*1.1-(1.-pr*.98); if(d<=0.) return 0.;
 if(fine>.0){ float e=texture(uN,vec3(m.x,p.y+uTime*.3,m.y)*.0165).g, e2=texture(uN,vec3(p.y,m.y,m.x)*.047).g; d-=((1.-e)*.42+(1.-e2)*.16)*(1.-d*.7); } return clamp(d*4.,0.,1.); }
void main(){ vec4 a=uIV*vec4((vUv+uJ)*2.-1.,1.,1.); vec3 o=cameraPosition,d=normalize(a.xyz/a.w-o); float t0,t1;
 if(abs(d.y)<1e-4) d.y=-1e-4; float ta=(T-o.y)/d.y,tb=(B-o.y)/d.y; t0=max(0.,min(ta,tb)); t1=min(max(ta,tb),1500.); bool sea=t1>t0;
 float by=b2(gl_FragCoord.xy*.5)*.25+b2(gl_FragCoord.xy); by=fract(by+uF*.61803);
 vec3 S=normalize(uSunD+vec3(0.,.24,0.)); float mu=dot(d,uSunD), ph=.55+.9*pow(max(0.,mu*.5+.5),3.)+1.6*pow(max(0.,mu),14.);
 vec3 hz=sky(normalize(vec3(d.x,.05,d.z)),0.), amb=mix(uShd,sky(vec3(0.,1.,0.),.5),.25); vec3 warm=uLit*mix(vec3(1.),uSunC/max(uSunC.r,max(uSunC.g,uSunC.b)),.5); vec3 C=vec3(0.); float A=1.,t=t0,far=0.; 
 t+=(.9+t*.020)*by; if(sea) for(int i=0;i<96;i++){ if(float(i)>=uSteps||t>t1||A<.015) break; vec3 p=o+d*t; float dt=.9+t*.020; float fn=1.-smoothstep(160.,520.,t); float k=dens(p,fn);
  if(k>.004){ float h=(p.y-B)/(T-B), od=dens(p+S*3.,fn)*3.+dens(p+S*8.,0.)*6.+dens(p+S*18.,0.)*11.+dens(p+S*36.,0.)*16.; 
   float sun=exp(-od*.24)*.95+exp(-od*.045)*.26; float pow_=1.-exp(-k*6.); vec3 L=warm*sun*ph*(.45+.55*pow_)*1.25+uSunC*sun*.25*pow(max(0.,mu),6.)+amb*(.21+.62*h*h);
   float fog=smoothstep(120.,900.,t); L=mix(L,hz,fog*fog*(3.-2.*fog)); float s=exp(-k*dt*.34); C+=A*(1.-s)*L; A*=s; }
  t+=dt*(k>.004?1.:1.6); }
 // the towers: only looked for near the horizon, where they stand
 if(d.y>-.13&&d.y<.42&&uTow>0.&&A>.02){ float u0=150.,u1=760.; if(d.y>0.) u1=min(u1,(TT-o.y)/d.y); else u1=min(u1,(TB-o.y)/d.y); float N=uTow,du=(u1-u0)/N; if(du>0.){ float v=u0+du*by; vec3 CT=vec3(0.); float AT=1.; for(int i=0;i<40;i++){ if(float(i)>=N||AT<.02) break; vec3 p=o+d*v; float k=tower(p,1.);
   if(k>.004){ float h=(p.y-TB)/(TT-TB), od=tower(p+S*7.,1.)*7.+tower(p+S*20.,0.)*14.+tower(p+S*48.,0.)*26.; float sun=exp(-od*.105)*1.05+exp(-od*.02)*.22; vec3 L=warm*sun*ph*(.5+.5*(1.-exp(-k*5.)))*1.2+uSunC*exp(-od*.05)*.30*pow(max(0.,mu),6.)+amb*(.26+.50*h);
    float fog=smoothstep(140.,820.,v); L=mix(L,sky(normalize(vec3(d.x,max(d.y,.05),d.z)),0.),.10+fog*.62); float s=exp(-k*du*.13); CT+=AT*(1.-s)*L; AT*=s; }
   v+=du; } float lift=sea?A:1.; C+=lift*CT; A*=AT; } }
 vec3 deep=mix(mix(uShd*.55,uGnd,.3),hz,smoothstep(60.,700.,t0)); float base=sea?smoothstep(.0,-.02,d.y):0.; C+=A*deep*base; A*=1.-base; C*=1.+.34*smoothstep(.45,.75,dot(uShd,vec3(.333))); gl_FragColor=vec4(C,1.-A); }`
// each frame shoots its rays from a slightly different spot; this keeps the earlier ones, moved to where the cloud tops are now
const KEEP = /* glsl */`precision highp float; varying vec2 vUv; uniform sampler2D a,b; uniform mat4 uIV,uPV; uniform float k;
void main(){ vec2 t=1./vec2(textureSize(a,0)); vec4 c=texture2D(a,vUv),lo=c,hi=c,m=c*2.; for(int i=0;i<8;i++){ vec2 o=i<4?vec2(i==0?-1:i==1?1:0,i==2?-1:i==3?1:0):vec2(i%2==0?-1:1,i<6?-1:1); vec4 s=texture2D(a,vUv+o*t); lo=min(lo,s); hi=max(hi,s); m+=s*(i<4?1.:.5); } m*=.125;
 vec4 q=uIV*vec4(vUv*2.-1.,1.,1.); vec3 d=normalize(q.xyz/q.w-cameraPosition); float l=d.y<-.004?min(900.,(-26.-cameraPosition.y)/d.y):900.; vec4 w=uPV*vec4(cameraPosition+d*max(l,1.),1.); vec2 u=w.xy/w.w*.5+.5; float in_=step(0.,w.w)*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.); vec4 h=clamp(texture2D(b,u),lo,hi); gl_FragColor=mix(m,mix(h,c,k),in_*step(k,.99)); }`
export class Clouds {
  constructor(st) {
    this.st = st; const r = st.r, n = st.tier > 1 && !st.hand ? 96 : 64, t = this.noise = new THREE.WebGL3DRenderTarget(n, n, n, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); t.texture.wrapS = t.texture.wrapT = t.texture.wrapR = THREE.RepeatWrapping
    const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: NOISE, uniforms: { z: { value: 0 } } }), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), sc = new THREE.Scene(); q.frustumCulled = false; sc.add(q); for (let i = 0; i < n; i++) { m.uniforms.z.value = (i + .5) / n; r.setRenderTarget(t, i); r.render(sc, st.quadCam) } r.setRenderTarget(null); m.dispose()
    this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: MARCH, uniforms: { ...st.u, ...st.cl, uIV: { value: new THREE.Matrix4() }, uN: { value: t.texture }, uSteps: { value: st.hand ? 46 : [0, 40, 56, 84][st.tier] || 56 }, uTow: { value: [0, 12, 18, 26][st.tier] || 20 }, uF: { value: 0 }, uJ: { value: new THREE.Vector2() } } }); q.material = this.mat; this.scene = sc
    const rt = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.raw = rt(); this.h = [rt(), rt()]; this.out = { value: null }; this.n = 0; this.fresh = true; this.pv = new THREE.Matrix4()
    this.keep = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: KEEP, uniforms: { a: { value: null }, b: { value: null }, uIV: this.mat.uniforms.uIV, uPV: { value: new THREE.Matrix4() }, k: { value: 1 } } })
  }
  resize(W, H) { const k = Math.min(.75, Math.sqrt((this.st.hand ? 8e4 : [0, 45e3, 13e4, 30e4][this.st.tier]) / (W * H))); for (const t of [this.raw, ...this.h]) t.setSize(Math.max(4, Math.round(W * k)), Math.max(4, Math.round(H * k))); this.fresh = true }
  render(iv) {
    const { st, mat, keep, scene, raw, h } = this, q = scene.children[0], c = st.cam; const p = this.cp ||= new THREE.Vector3(1e9, 0, 0), r = this.cq ||= new THREE.Quaternion(), rest = p.distanceTo(c.position) < .02 && Math.abs(r.dot(c.quaternion)) > 1 - 2e-8 && this.cf === c.fov
    if (rest && !this.fresh && (this.skip = !this.skip)) return; this.skip = false; p.copy(c.position); r.copy(c.quaternion); this.cf = c.fov // while the view stands still, every other picture keeps the clouds of the one before
    const n = ++this.n, u = mat.uniforms; u.uIV.value.copy(iv); u.uF.value = n % 32; u.uJ.value.set((n * .7549 % 1 - .5) / raw.width, (n * .5698 % 1 - .5) / raw.height); c.layers.set(0)
    q.material = mat; st.r.setRenderTarget(raw); st.r.render(scene, c); const from = h[n % 2], to = h[(n + 1) % 2]; keep.uniforms.a.value = raw.texture; keep.uniforms.b.value = from.texture; keep.uniforms.uPV.value.copy(this.pv); keep.uniforms.k.value = this.fresh ? 1 : .1; this.fresh = false
    q.material = keep; st.r.setRenderTarget(to); st.r.render(scene, c); this.out.value = to.texture; this.pv.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)
  }
}
