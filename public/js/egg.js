// An egg: a lower bowl that carries a world, an upper lid that opens. From the first frame it wears its own design, flattened into a small picture (img/skin);
// the modelled shell and lid take over when the visitor comes close, and leave again when they move on.
import * as THREE from './three.module.min.js'
import { COMMON } from './glsl.js'
import { worldMaterial, plain, kind } from './world.js'
// Outline measured on the user's own Blender egg (radius at 49 heights, bottom to top; height is 2.664 radii, widest at 39.6 %).
const PROFILE = [0, .3837, .494, .5805, .6502, .7099, .7624, .807, .8484, .8803, .9067, .9315, .95, .966, .9784, .9868, .9936, .9982, .9995, 1, .9993, .9966, .9916, .9857, .9784, .97, .9591, .9482, .9341, .9194, .9034, .8843, .8638, .8429, .8217, .7979, .7746, .7486, .7187, .6882, .6558, .6225, .5821, .5365, .4891, .4294, .3678, .2828, 0]
export const R = 10.9, HB = 11.5, HT = 17.54
// The squares of the radii run almost straight at both ends, so they are smoothed and joined with a curve: no facets in the reflections.
let SQ = PROFILE.map(v => v * v); for (let t = 0; t < 4; t++) SQ = SQ.map((v, i) => i && i < 48 ? (SQ[i - 1] + 2 * v + SQ[i + 1]) / 4 : v)
const sq = i => i < 0 ? -SQ[-i] : i > 48 ? -SQ[96 - i] : SQ[i]
const square = y => { const q = Math.min(48, Math.max(0, (y + HB) / (HB + HT) * 48)), i = Math.min(47, Math.floor(q)), k = q - i, a = sq(i - 1), b = sq(i), c = sq(i + 1), d = sq(i + 2); return R * R * (b + .5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a)))) }
export const radius = y => Math.sqrt(Math.max(0, square(y)))
const slope = y => { const e = .35, a = Math.max(-HB, y - e), b = Math.min(HT, y + e); return (square(b) - square(a)) / (b - a) / 2 } // r times dr/dy
export function shell(y0, y1, seg, rows) {
  const p = [], n = [], idx = []; for (let j = 0; j <= rows; j++) { const k = j / rows, y = y0 < 0 ? y0 * Math.cos(k * Math.PI / 2) : y1 * Math.sin(k * Math.PI / 2); const r = radius(y), dr = slope(y); for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; p.push(Math.sin(a) * r, y, Math.cos(a) * r); const l = r < .02 ? 0 : 1, N = l ? new THREE.Vector3(Math.sin(a) * r, -dr, Math.cos(a) * r).normalize() : new THREE.Vector3(0, Math.sign(y), 0); n.push(N.x, N.y, N.z) } }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const q = j * (seg + 1) + i; idx.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(idx); return g
}
const GV = /* glsl */`varying vec3 vO,vN,vW,vNw; varying vec4 vC; uniform mat3 uEN; void main(){ vO=position; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normal); vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }`
const GF = /* glsl */`
${COMMON}
uniform sampler2D uScene,uSkin; uniform vec2 uRes; uniform vec3 uTint,uLine,uE[2],uCol; uniform float uDeep,uGlass,uEtch,uAlpha,uDay,uLod,uIn,uSk,uFill,uRe; uniform mat4 uInv; uniform mat4 uMod;
varying vec3 vO,vN,vW,vNw; varying vec4 vC;
layout(location=0) out highp vec4 oC;
#define PI 3.14159265
float ln(float d,float w){ float f=fwidth(d)+1e-5; return smoothstep(w+f,w-f*.2,abs(d))*min(1.,w*2.2/f+.12); }
// the lid of The Ever Mall: a gold net of overlapping circles between ribs, on clear glass
float net(vec3 o){ float a=atan(o.x,o.z)/6.28318, y=o.y>0.?atan(o.y/1.61,length(o.xz))*7.4:atan(-o.y/1.055,length(o.xz))*7.; vec2 q=vec2(a*36.,y*.62); float d=9.; for(int j=0;j<2;j++){ vec2 f=fract(q+.5*float(j))-.5; for(int k=-1;k<=1;k++)for(int i=-1;i<=1;i++) d=min(d,abs(length(f-vec2(i,k))-.5)); }
 float r=max(.4,length(o.xz)); float w=ln(d*r*.1745,.020), rb=abs(fract(a*12.+.5)-.5)*6.28318*r/12.; return max(w*.75,ln(rb,.055)); }
// the egg's own design, read from its picture: colour in rgb, gold lines in the last number
vec4 skin(vec3 o,vec2 off){ float r=length(o.xz), y=abs(o.y), q=atan(y/(o.y>0.?17.72:11.5),r/10.93)/1.5708; vec2 uv=vec2(atan(o.x,o.z)/6.28318+.5,o.y<0.?.4*(1.-q):.4+.6*q)+off; vec2 dx=dFdx(uv),dy=dFdy(uv); dx.x-=floor(dx.x+.5); dy.x-=floor(dy.x+.5); return textureGrad(uSkin,uv,dx,dy); }
vec4 skin(vec3 o){ return skin(o,vec2(0.)); }
float gd(vec4 k){ return clamp((1.-k.a)/.75,0.,1.); }
float hit(vec3 o,vec3 d,float H){ vec3 k=vec3(1./10.9,1./H,1./10.9); o*=k; vec3 q=d*k; float A=dot(q,q),B=dot(o,q),C=dot(o,o)-1.; float D=B*B-A*C; return D<0.?-1.:(-B+sqrt(D))/A; }
void main(){
  vec3 V=normalize(cameraPosition-vW), Nw=normalize(vNw); bool back=!gl_FrontFacing; if(back) Nw=-Nw;
  if(uGlass<.5){ // solid enamel below, stained glass above, lit like the modelled shell
    bool up=vO.y>0.; vec4 k=skin(vO); vec3 c=k.rgb*k.rgb; float g=clamp((1.-k.a)/.75,0.,1.); if(uRe>.5){ float l=dot(k.rgb,vec3(.34,.44,.22)); c=mix(uTint*uTint*(.16+1.5*l*l),uLine*uLine,smoothstep(.86,.97,l)*.8)*(up?1.:.62); g=clamp(g*uEtch,0.,1.); } c=mix(uE[up?0:1],c,uSk); g*=uSk;
    vec3 N=Nw; { float px=length(fwidth(vO))*8.; float near=1.-smoothstep(.35,1.6,px); if(near>.01&&!back){ vec3 T=normalize(vec3(vO.z,0.,-vO.x)+1e-5),Bt=cross(vN,T); if(Bt.y<0.) Bt=-Bt; mat3 M=mat3(uMod); T=normalize(M*T); Bt=normalize(M*Bt); vec2 e=vec2(1./768.,1./576.)*1.4; float h0=gd(k),hx=gd(skin(vO,vec2(e.x,0.))),hy=gd(skin(vO,vec2(0.,e.y))); vec2 wv=vec2(vn(vO.xy*1.7+vO.z)-.5,vn(vO.zy*1.9+vO.x+7.)-.5)*.055*(1.-g); N=normalize(N+(T*((h0-hx)*.75+wv.x)+Bt*((h0-hy)*.75+wv.y))*near*uSk); } }
    vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay,nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.);
    vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; if(!up) li=li*1.45+.16; c=deep(c); vec3 col=c*li*day+coat(rf,N,V,nv,day)+pow(max(0.,dot(rf,kl)),160.)*2.2*day;
    
#ifndef VR
    if(up){ float T=(back?.34:mix(.80,.36,uDay))*mix(.30,1.,uFill); vec3 sc=textureLod(uScene,vC.xy/vC.w*.5+.5-normalize((viewMatrix*vec4(N,0.)).xyz).xy*.012,1.1*uLod).rgb; col=mix(col,sc*(c*1.15+.06)+c*env(-V,.5)*(back?.5:.08)*day+through(c,V)+coat(rf,N,V,nv,day)*.8,T); col+=c*vec3(1.,.62,.26)*.34*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); }
#endif
    vec3 au=env(rf,.08)*1.15*mix(uCol*vec3(1.,.97,.75),vec3(1.),F*.6)*(.30+.80*day)+uCol*vec3(1.,.87,.58)*(.05+.34*df*day)+vec3(1.,.80,.45)*pow(max(0.,dot(rf,kl)),50.)*1.8*day; col=mix(col,au,g);
#ifdef VR
    col=grade(col);
#endif
    oC=vec4(col*(back?uAlpha:1.),uAlpha); return; }
  vec3 N=Nw; vec2 e=vec2(0.,net(vO));
  float nv=max(.001,dot(N,V)),nvg=max(.001,dot(Nw,V)); float F=.04+.96*pow(1.-nv,5.);
  vec2 uv=vC.xy/vC.w*.5+.5; vec3 vn3=normalize((viewMatrix*vec4(N,0.)).xyz); float edge=pow(1.-nvg,2.6);
  if(back){ // far wall, only its shine
    vec3 rf=env(reflect(-V,N),.03)*F*.5; vec3 au=env(reflect(-V,N),.2)*vec3(.9,.62,.24)*(.3+.6*uDay)+vec3(.10,.065,.02); oC=vec4(mix(rf,au,e.y*.8)*uAlpha,e.y*.8*uAlpha);
#ifdef VR
 oC.rgb=grade(oC.rgb/max(oC.a,.01))*oC.a;
#endif
 return; }
#ifdef VR
  { vec3 g=reflect(-V,N),gk=normalize(vec3(-.45,.62,.64)); vec3 gl=env(g,.012)*F*1.2+uTint*env(-V,.6)*edge*.5; float a=clamp(.05+edge*.35+F*.9,0.,1.); vec3 au=env(g,.14)*vec3(1.,.70,.28)*(.35+.75*uDay)+vec3(1.,.62,.20)*(.07+.30*max(0.,dot(N,gk))*uDay)+vec3(1.,.8,.45)*pow(max(0.,dot(g,gk)),40.)*1.5*uDay;
   vec4 k=skin(vO); float f=(1.-uFill)*uSk*k.a; gl=mix(gl/a,k.rgb*k.rgb*(sky(N,.8)*.7+.35),f); a=mix(a,1.,f); oC=vec4(grade(mix(gl,au,e.y)),max(a,e.y)*uAlpha); return; }
#else
  float dist=clamp(38./length(cameraPosition-vW),.12,2.); vec2 off=-vn3.xy*(.012+.20*edge)*dist*vec2(uRes.y/uRes.x,1.); float lod=uLod*edge*2.2;
  vec3 sc; float ca=.07+.16*edge; sc.r=textureLod(uScene,uv+off*(1.-ca),lod).r; sc.g=textureLod(uScene,uv+off,lod).g; sc.b=textureLod(uScene,uv+off*(1.+ca),lod).b;
  // light bouncing on the inner wall
  vec3 lo=(uInv*vec4(vW,1.)).xyz, ldn=normalize((uInv*vec4(-V,0.)).xyz); vec3 rd=normalize(refract(ldn,normalize(vN),.9)+1e-5); float t=hit(lo,rd,(lo.y+rd.y*9.)>0.?17.54:11.5); vec3 inner=vec3(0.);
  if(t>0.){ vec3 bp=lo+rd*t; vec3 bn=-normalize(bp/vec3(118.8,bp.y>0.?307.7:132.3,118.8)); float fb=.05+.95*pow(1.-max(0.,dot(-rd,bn)),4.); vec3 w=normalize((uMod*vec4(reflect(rd,bn),0.)).xyz); inner=env(w,.06)*fb*.55; }
  float th=1./(nvg*.9+.1)-1.; vec3 tr=exp(-(1.-uTint)*(.10+th*.42)*uDeep); 
  vec3 film=.5+.5*cos(6.2831*(vec3(1.,.82,.66)*(1.35*nvg+.12*vO.y*.12)+vec3(0.,.08,.2))); 
  vec3 rfl=env(reflect(-V,N),.012); vec3 col=sc*tr*(1.-F*.85)+inner*tr*uIn+rfl*F*1.15*mix(vec3(1.),film*1.5,.16)+studio(reflect(-V,N),.0)*.20;
  col+=uTint*env(-V,.6)*edge*.32; if(uFill<.99){ vec4 k=skin(vO); col=mix(col,k.rgb*k.rgb*(.25+.9*uDay)+k.rgb*k.rgb*vec3(1.,.7,.4)*.5*(1.-uDay),k.a*uSk*(1.-uFill)*.6); }
  float ed=smoothstep(.16,.0,nvg); col=mix(col,env(refract(-V,N,.7),.1)*uTint*.8+rfl*.35,ed*.55);
  vec3 grf=reflect(-V,N),gk=normalize(vec3(-.45,.62,.64)); col=mix(col,env(grf,.14)*vec3(1.,.70,.28)*(.35+.75*uDay)+vec3(1.,.62,.20)*(.07+.30*max(0.,dot(N,gk))*uDay)+vec3(1.,.8,.45)*pow(max(0.,dot(grf,gk)),40.)*1.5*uDay,e.y);
  oC=vec4(col,uAlpha);
#endif
 }`
const MF = /* glsl */`
${COMMON}
uniform vec3 uCol; uniform float uRough,uEmit,uBev,uMidY,uPil,uWipe; varying vec3 vO,vN,vW,vNw; varying vec4 vC; layout(location=0) out highp vec4 oC;
void main(){ float lead=uWipe-vO.x-vO.y*.35; if(uBev>.5&&lead<0.) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); if(!gl_FrontFacing)N=-N; if(uBev>.5) N=normalize(N+vec3((vn(vO.xy*1.1+3.)-.5)*.22,(vO.y-uMidY)*uPil+(vn(vO.xy*1.4)-.5)*.16,0.)*step(.9,abs(vN.z))); vec3 r=reflect(-V,N); float F=pow(1.-max(0.,dot(N,V)),5.); vec3 e=env(r,uRough); e=mix(vec3(dot(e,vec3(.45,.45,.1)))*vec3(1.06,1.,.9),e,.25); e*=.55+.75*smoothstep(-.5,.6,r.y); vec3 c=e*mix(uCol,vec3(1.),F)*1.15; c+=uCol*.10; float bev=smoothstep(.97,.55,abs(vN.z)); c=mix(c,c*vec3(1.25,.30,.07)+vec3(.55,.05,.0)*uEmit,bev*uBev); c+=uCol*uEmit; if(uBev>.5){ float g=fract(uTime*.05)*36.-18.-vO.x-vO.y*.9; c+=vec3(1.7,1.05,.28)*exp(-g*g*1.6)*.8+vec3(4.,2.9,1.3)*exp(-lead*3.2); }
#ifdef VR
 c=grade(c);
#endif
 oC=vec4(c,1.); }`
export function metal(shared, color = '#ffd58c', rough = .16) { return new THREE.ShaderMaterial({ defines: kind(shared), glslVersion: THREE.GLSL3, vertexShader: GV, fragmentShader: MF, side: THREE.DoubleSide, uniforms: { ...plain(shared), uCol: { value: new THREE.Color(color) }, uRough: { value: rough }, uEmit: { value: .03 }, uBev: { value: 0 }, uMidY: { value: 0 }, uPil: { value: 0 }, uWipe: { value: 99 } } }) }
const geos = []
export function geometry(q) { // 0 and 1 for an egg up close, 2 for one far off
  q = +q; if (geos[q]) return geos[q]; const seg = [72, 128, 44][q], rows = [32, 56, 18][q], far = q > 1
  const rib = (pr, n = far ? 44 : 180) => { const p = [], N = [], I = []; for (let k = 0; k < pr.length; k++) { const a = pr[k], b = pr[(k + 1) % pr.length]; const nx = b[1] - a[1], ny = -(b[0] - a[0]), l = Math.hypot(nx, ny), o = p.length / 3; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, s = Math.sin(t), c = Math.cos(t); for (const v of [a, b]) { p.push(s * v[0], v[1], c * v[0]); N.push(s * nx / l, ny / l, c * nx / l) } } for (let i = 0; i < n; i++) { const z = o + i * 2; I.push(z, z + 2, z + 1, z + 1, z + 2, z + 3) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g }
  const circ = (r, y, w, h, m = far ? 5 : 10) => [...Array(m)].map((_, i) => { const a = -i / m * Math.PI * 2; return [r + Math.cos(a) * w, y + Math.sin(a) * h] })
  geos[q] = { bowl: shell(-HB, 0, seg, rows), lid: shell(0, HT, seg, rows), ringB: rib(circ(R - .02, -.17, .2, .17)), ringL: rib(circ(R - .02, .17, .17, .15)), bead: new THREE.SphereGeometry(.1, 10, 8), knob: new THREE.SphereGeometry(1, far ? 10 : 32, far ? 7 : 20), hinge: new THREE.CylinderGeometry(.34, .34, 2.4, far ? 8 : 24).rotateZ(Math.PI / 2) }
  return geos[q]
}
const average = l => l ? l.reduce((v, c) => [v[0] + c[0] * c[3], v[1] + c[1] * c[3], v[2] + c[2] * c[3]], [0, 0, 0]) : null, IVORY = [.60, .52, .33], PINE = [.10, .22, .12]
let inkM
const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); blank.needsUpdate = true
export class Egg {
  constructor(shared, { glass = false, tint = '#eaf6ff', line = '#fff1cc', scale = 1, high = true, name, lid, bowl, lift = 0 }) {
    this.name = name; this.high = +high; this.root = new THREE.Group(); this.root.scale.setScalar(scale); this.spinner = new THREE.Group(); this.root.add(this.spinner); this.shell = new THREE.Group(); this.root.add(this.shell); this.shellA = 0; this.s = { open: 0, day: 0, grow: 1.6, alpha: 1, fill: 0, sk: 0 }; this.scale = scale; this.shared = shared; this.drag = 0; this.angle = 0; this.parts = []; this.lift = lift; this.real = [] // lift: a lid that floats above the shell and never turns
    const g = geometry(high), gold = new THREE.Color('#ffd58c'); this.glassU = { uTint: { value: new THREE.Color(tint) }, uLine: { value: new THREE.Color(line) }, uCol: { value: gold }, uGlass: { value: glass ? 1 : 0 }, uEtch: { value: 1 }, uDeep: { value: 1 }, uAlpha: { value: 1 }, uDay: { value: 0 }, uIn: { value: 1 }, uSkin: { value: blank }, uSk: { value: 0 }, uFill: { value: 0 }, uRe: { value: 0 }, uE: { value: [average(lid) || IVORY, average(bowl) || PINE].map(c => new THREE.Vector3(...c)) } }
    const mk = side => new THREE.ShaderMaterial({ defines: kind(shared), glslVersion: THREE.GLSL3, vertexShader: GV, fragmentShader: GF, side, transparent: true, depthWrite: !glass, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: side === THREE.BackSide ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...plain(shared), ...this.glassU, uInv: { value: new THREE.Matrix4() }, uMod: { value: new THREE.Matrix4() } } })
    this.glass = []; this.lid = new THREE.Group(); this.lid.position.set(0, 0, -R); const lidIn = this.lidIn = new THREE.Group(); lidIn.position.z = R; this.lid.add(lidIn); this.shell.add(this.lid)
    const add = (geo, parent) => { for (const side of [THREE.BackSide, THREE.FrontSide]) { const m = new THREE.Mesh(geo, mk(side)); if (!shared.vr) m.layers.set(1); m.renderOrder = side === THREE.BackSide ? 0 : 1; m.frustumCulled = false; m.onBeforeRender = () => { m.material.uniforms.uMod.value.copy(m.matrixWorld); m.material.uniforms.uInv.value.copy(m.matrixWorld).invert(); m.material.uniformsNeedUpdate = true }; parent.add(m); this.glass.push(m) } }
    add(g.bowl, this.shell); add(g.lid, lidIn)
    this.gold = metal(shared); this.gold.uniforms.uCol.value = gold; this.goldMeshes = []; const gm = (geo, parent, x = 0, y = 0, z = 0, s = 1) => { const m = new THREE.Mesh(geo, this.gold); m.position.set(x, y, z); m.scale.setScalar(s); m.frustumCulled = false; parent.add(m); this.goldMeshes.push(m); return m }
    gm(g.ringB, this.shell); gm(g.ringL, lidIn); gm(g.knob, lidIn, 0, HT + .12, 0, .36); gm(g.knob, this.shell, 0, -HB - .16, 0, .38); if (!lift) for (const x of [-1.6, 1.6]) gm(g.hinge, this.shell, x, 0, -R - .16)
  }
  far(on) { if (on === !!this.isFar) return; this.isFar = on; const a = geometry(this.high), b = geometry(2); for (const m of [...this.glass, ...this.goldMeshes]) for (const k in a) if (m.geometry === (on ? a : b)[k]) { m.geometry = (on ? b : a)[k]; break } }
  setSkin(tex) { this.glassU.uSkin.value = tex } // this egg's own picture, never another's: the caller looks it up by the egg's name
  setWorld(w) { // attach baked world
    this.world = w; const m = this.wm = worldMaterial(this.shared); m.uniforms.uMn.value.fromArray(w.head.mn); m.uniforms.uSz.value.fromArray(w.head.sz); m.uniforms.uSeed.value = (this.name || 'x').length * 1.37; if (w.head.mir || w.head.two) { m.side = THREE.DoubleSide; m.uniforms.uTwo.value = 1 } this.holder = new THREE.Group(); this.holder.position.y = -.12; this.spinner.add(this.holder)
    const nm = new THREE.Matrix3(), I4 = new THREE.Matrix4(), I3 = new THREE.Matrix3(); const mesh = (geo, part) => { const q = new THREE.Mesh(geo, m); q.frustumCulled = false; q.onBeforeRender = () => { nm.setFromMatrix4(q.matrixWorld); m.uniforms.uNM.value.copy(nm).multiplyScalar(1 / (this.scale * (this.root.parent?.scale.x || 1))); m.uniforms.uUnit.value = this.scale; m.uniforms.uPart.value.copy(part ? part.m : I4); part ? m.uniforms.uPartN.value.setFromMatrix4(part.m) : m.uniforms.uPartN.value.copy(I3); m.uniformsNeedUpdate = true }; this.holder.add(q); return q }
    if (w.head.mir) { // the ink lake: the building once more, upside down, under a thin skin that catches the sky
      const s = new THREE.Mesh(new THREE.CircleGeometry(5.76, 72).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ defines: kind(this.shared), glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { ...plain(this.shared), uDay: m.uniforms.uDay }, vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `${COMMON}
varying vec3 vW; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW); vec2 q=vW.xz*2.2; float t=uTime*.25; vec2 g=vec2(vn(q+t)-vn(q+vec2(.15,0.)+t),vn(q-t+7.)-vn(q+vec2(0.,.15)-t+7.)); vec3 n=normalize(vec3(g.x*.10,1.,g.y*.10)); float F=.03+.97*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.05)*F*(.25+.75*uDay)*.8,.16+F*.5);
#ifdef VR
 oC.rgb=grade(oC.rgb/max(oC.a,.01))*oC.a;
#endif
 }` })); s.position.y = .012; s.frustumCulled = false; this.holder.add(s)
      const g2 = new THREE.BufferGeometry(); for (const k in w.geo.attributes) g2.setAttribute(k, w.geo.attributes[k]); g2.setIndex(w.geo.index); g2.setDrawRange(0, w.head.mir); g2.boundingSphere = w.geo.boundingSphere; const m2 = m.clone(); for (const k in m.uniforms) m2.uniforms[k] = k === 'uPart' || k === 'uPartN' || k === 'uMir' ? m2.uniforms[k] : m.uniforms[k]; m2.uniforms.uMir.value = 1; m2.uniforms.uPart = { value: I4 }; m2.uniforms.uPartN = { value: I3 }; this.mirror = new THREE.Mesh(g2, m2); this.mirror.frustumCulled = false; this.holder.add(this.mirror) }
    if (w.head.pane) { // clear glass inside the world: a thin skin that catches the sky
      const g = new THREE.BufferGeometry(); for (const k of ['position', 'aN', 'aCol']) g.setAttribute(k, w.geo.attributes[k]); g.setIndex(w.geo.index); g.setDrawRange(w.head.pane.s, w.head.pane.c); g.boundingSphere = w.geo.boundingSphere
      const s = new THREE.Mesh(g, new THREE.ShaderMaterial({ defines: kind(this.shared), glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { ...plain(this.shared), uDay: m.uniforms.uDay, uGrow: m.uniforms.uGrow, uMn: m.uniforms.uMn, uSz: m.uniforms.uSz }, vertexShader: `${COMMON}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; uniform float uGrow; varying vec3 vW,vNw,vC; void main(){ vec3 p=uMn+position*uSz; float d=length(p.xz),g=smoothstep(d*.075,d*.075+.3,uGrow); if(p.y>.03) p.y=.03+(p.y-.03)*g*(1.+.12*sin(g*3.1416)); vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vC=aCol.rgb*aCol.rgb; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `${COMMON}
varying vec3 vW,vNw,vC; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vNw); if(dot(n,V)<0.) n=-n; float F=.04+.96*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.04)*F*(.3+.7*uDay)+vC*.07*(.25+.75*uDay),.09+F*.5);
#ifdef VR
 oC.rgb=grade(oC.rgb/max(oC.a,.01))*oC.a;
#endif
 }` })); s.frustumCulled = false; s.renderOrder = 2; this.holder.add(s) }
    this.main = mesh(w.geo); this.parts = w.parts.map(p => { const o = { ...p, m: new THREE.Matrix4(), ax: new THREE.Vector3(...p.axis) }; o.mesh = mesh(p.geo, o); return o })
  }
  clear() { // the world goes, and gives its memory back
    if (!this.world) return; this.spinner.remove(this.holder); this.holder.traverse(o => o.isMesh && o.geometry.dispose()); this.sh?.depthTexture.dispose(); this.sh?.dispose(); this.sh = this.world = this.holder = this.main = this.mirror = this.wm = null; this.parts = [] }
  clearShell() { for (const m of this.real) { m.parent.remove(m); m.geometry.dispose() } if (this.real.length) this.show(true); this.real = [] }
  show(drawn) { this.shown = drawn; for (const m of this.glass) m.visible = drawn; for (const m of this.goldMeshes) m.visible = drawn }
  shellMaterials(mn, sz) { // [lid, lid gold, bowl, bowl gold]
    const vs = `${COMMON}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; void main(){ vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vO=uMn+position*uSz; vC=aCol.rgb*aCol.rgb; vec4 q=modelMatrix*vec4(vO,1.); vW=q.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); vP4=projectionMatrix*viewMatrix*q; gl_Position=vP4; }`
    const un = { ...plain(this.shared), uMn: { value: mn }, uSz: { value: sz }, uDay: this.glassU.uDay, uAlpha: this.glassU.uAlpha }
    const one = (up, gold) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, defines: kind(this.shared), uniforms: { ...un, uUp: { value: up } }, vertexShader: vs, fragmentShader: `${COMMON}
uniform sampler2D uScene; uniform float uDay,uUp,uLod; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; layout(location=0) out highp vec4 oC;
void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); bool back=dot(N,V)<0.; if(back) N=-N; N=normalize(N+(vec3(vn(vO.xy*2.3+vO.z),vn(vO.yz*2.1+5.),vn(vO.zx*2.2+9.))-.5)*${gold ? '.10' : '.05'}); vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay,nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.);
 ${gold ? `vec3 c=env(rf,.08)*1.15*mix(vec3(1.,.69,.26),vec3(1.),F*.6)*(.30+.80*day)+vec3(1.,.62,.20)*(.05+.34*df*day)+vec3(1.,.80,.45)*pow(max(0.,dot(rf,kl)),50.)*1.8*day; if(uUp>.5) c+=vec3(1.,.55,.16)*.12*(1.-uDay)*exp(-max(0.,vO.y)*.14);
#ifdef VR
 c=grade(c);
#endif
 oC=vec4(c,1.);`
        : `vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; if(uUp<.5) li=li*1.45+.16; vec3 cc=deep(vC); vec3 col=cc*li*day+coat(rf,N,V,nv,day)+pow(max(0.,dot(rf,kl)),160.)*2.2*day; 
#ifndef VR
 if(uUp>.5){ float T=back?.34:mix(.80,.36,uDay); vec3 sc=textureLod(uScene,vP4.xy/vP4.w*.5+.5-normalize((viewMatrix*vec4(N,0.)).xyz).xy*.012,1.1*uLod).rgb; col=mix(col,sc*(cc*1.15+.06)+cc*env(-V,.5)*(back?.5:.08)*day+through(cc,V)+coat(rf,N,V,nv,day)*.8,T); col+=cc*vec3(1.,.62,.26)*.34*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); }
#else
 col=grade(col);
#endif
 oC=vec4(col,1.);`} }` })
    return this.shared.vr ? [this.stained(un, vs), one(1, true), one(0, false), one(0, true)] : [one(1, false), one(1, true), one(0, false), one(0, true)] }
  // In the headset the lid is real stained glass: one pass colours the light that comes through, whatever is behind it, and one adds the shine. Neither needs sorting.
  stained(un, vs) {
    const one = (o, body) => new THREE.ShaderMaterial({ defines: { VR: '' }, glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, uniforms: un, vertexShader: vs, ...o, fragmentShader: `${COMMON}
uniform float uDay; varying vec3 vW,vNw,vC,vO; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); bool back=dot(N,V)<0.; if(back) N=-N; float nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.); ${body} }` })
    return [one({ blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor }, 'float m=max(vC.r,max(vC.g,vC.b)); vec3 t=mix(vC,vC/max(m,.05),.45)*1.05+.05; t=mix(t,t*.55,1.-nv); oC=vec4(pow(clamp(t,0.,1.),vec3(.42)),1.);'),
      one({ blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }, `vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay; vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; float body=back?.22:mix(.30,.42,uDay); vec3 c=vC*li*day*body+env(rf,.03)*(F+.03)*1.2*day*(back?.4:1.)+pow(max(0.,dot(rf,kl)),110.)*1.5*day; c+=vC*vec3(1.,.62,.26)*.42*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); c=grade(c); oC=vec4(c,clamp(body*.8+F*.5,0.,1.));`)] }
  setShell(w) { // the modelled shell and lid take the place of the flattened picture
    if (this.real.length) return; this.show(false); this.worn = w.name; const M = this.shellMaterials(new THREE.Vector3(...w.head.mn), new THREE.Vector3(...w.head.sz))
    for (const c of w.head.cut) { const g = new THREE.BufferGeometry(); for (const k of ['position', 'aN', 'aCol']) g.setAttribute(k, w.geo.attributes[k]); g.setIndex(w.geo.index); g.setDrawRange(c.s, c.c); g.boundingSphere = w.geo.boundingSphere; const up = c.name.startsWith('lid'), mats = [M[(up ? 0 : 2) + c.name.endsWith('Gold')]].flat(); mats.forEach((mt, i) => { const m = new THREE.Mesh(g, mt); if (!this.shared.vr) m.layers.set(1); m.renderOrder = i + (mats.length > 1 ? 3 : 0); m.frustumCulled = false; (up ? this.lidIn : this.shell).add(m); this.real.push(m) }) } }
  bakeShadow(renderer, size) {
    const w = this.world; if (!w || this.sh) return; const rt = this.sh = new THREE.WebGLRenderTarget(size, size, { depthTexture: new THREE.DepthTexture(size, size, THREE.UnsignedIntType) }); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.magFilter = rt.depthTexture.minFilter = THREE.LinearFilter
    const cam = new THREE.OrthographicCamera(-10.6, 10.6, 10.6, -10.6, 1, 60), d = new THREE.Vector3(.55, .72, .42).normalize(); cam.position.copy(d).multiplyScalar(30).add(new THREE.Vector3(0, 1.4, 0)); cam.lookAt(0, 1.4, 0); cam.updateMatrixWorld()
    const mat = inkM ||= new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uMn: { value: null }, uSz: { value: null } }, vertexShader: 'uniform vec3 uMn,uSz; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(uMn+position*uSz,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' }), sc = new THREE.Scene(), me = new THREE.Mesh(w.geo, mat); mat.uniforms.uMn.value = this.wm.uniforms.uMn.value; mat.uniforms.uSz.value = this.wm.uniforms.uSz.value; me.frustumCulled = false; sc.add(me); const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(old)
    this.wm.uniforms.uShM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.wm.uniforms.uSh.value = rt.depthTexture; this.wm.uniforms.uShOn.value = 1
  }
  tick(dt, t, yaw = 0) {
    const s = this.s, e = s.open * s.open * (3 - 2 * s.open); this.spinner.rotation.y = this.angle; this.lid.rotation.x = this.lift ? 0 : -e * 2.4; this.lid.position.y = this.lift
    if (s.open > .015 || this.opening) { const q = yaw + Math.round((this.shellA - yaw) / 6.28318) * 6.28318; this.shellA += (q - this.shellA) * (1 - Math.exp(-dt * 2.6)) } else this.shellA += dt * .07; this.shell.rotation.y = this.shellA
    if (this.shown !== false) { const back = s.open > .004 || s.alpha < .99 || this.glassU.uGlass.value > .5; for (const m of this.glass) if (m.material.side === THREE.BackSide) m.visible = back } // the far wall of a closed egg is always hidden by the near one
    const k = 1 - Math.exp(-dt * 3); s.fill += ((this.world ? 1 : 0) - s.fill) * k; s.sk += ((this.glassU.uSkin.value === blank || this.next ? 0 : 1) - s.sk) * (1 - Math.exp(-dt * 6)); const G = this.glassU; G.uDay.value = s.day; G.uAlpha.value = s.alpha; G.uFill.value = s.fill; G.uSk.value = s.sk; const u = this.wm?.uniforms; if (u) { u.uDay.value = s.day; u.uGrow.value = s.grow }
    for (const p of this.parts) { if (p.kind === 'spin') { p.m.makeTranslation(...p.pivot).multiply(new THREE.Matrix4().makeRotationAxis(p.ax, t * p.speed)).multiply(new THREE.Matrix4().makeTranslation(-p.pivot[0], -p.pivot[1], -p.pivot[2])) } else if (p.kind === 'bob') p.m.makeTranslation(0, Math.sin(t * p.speed + p.pivot[0]) * p.axis[1], 0) }
  }
}
