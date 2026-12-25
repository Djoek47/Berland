// The glass egg: a lower bowl that carries a world, an upper lid that opens. To use the final Blender egg, replace shell() with its geometry.
import * as THREE from './three.module.min.js'
import { COMMON } from './glsl.js'
import { worldMaterial } from './world.js'
// Outline measured on the user's own Blender egg (radius at 49 heights, bottom to top; height is 2.664 radii, widest at 39.6 %).
const PROFILE = [0, .3837, .494, .5805, .6502, .7099, .7624, .807, .8484, .8803, .9067, .9315, .95, .966, .9784, .9868, .9936, .9982, .9995, 1, .9993, .9966, .9916, .9857, .9784, .97, .9591, .9482, .9341, .9194, .9034, .8843, .8638, .8429, .8217, .7979, .7746, .7486, .7187, .6882, .6558, .6225, .5821, .5365, .4891, .4294, .3678, .2828, 0]
export const R = 10.9, HB = 11.5, HT = 17.54
// The squares of the radii run almost straight at both ends, so they are smoothed and joined with a curve: no facets in the reflections.
let SQ = PROFILE.map(v => v * v); for (let t = 0; t < 4; t++) SQ = SQ.map((v, i) => i && i < 48 ? (SQ[i - 1] + 2 * v + SQ[i + 1]) / 4 : v)
const sq = i => i < 0 ? -SQ[-i] : i > 48 ? -SQ[96 - i] : SQ[i]
const square = y => { const q = Math.min(48, Math.max(0, (y + HB) / (HB + HT) * 48)), i = Math.min(47, Math.floor(q)), k = q - i, a = sq(i - 1), b = sq(i), c = sq(i + 1), d = sq(i + 2); return R * R * (b + .5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a)))) }
export const radius = y => Math.sqrt(Math.max(0, square(y)))
const slope = y => { const e = .35, a = Math.max(-HB, y - e), b = Math.min(HT, y + e); return (square(b) - square(a)) / (b - a) / 2 } // r times dr/dy
function shell(y0, y1, seg, rows) {
  const p = [], n = [], idx = []; for (let j = 0; j <= rows; j++) { const k = j / rows, y = y0 < 0 ? y0 * Math.cos(k * Math.PI / 2) : y1 * Math.sin(k * Math.PI / 2); const r = radius(y), dr = slope(y); for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; p.push(Math.sin(a) * r, y, Math.cos(a) * r); const l = r < .02 ? 0 : 1, N = l ? new THREE.Vector3(Math.sin(a) * r, -dr, Math.cos(a) * r).normalize() : new THREE.Vector3(0, Math.sign(y), 0); n.push(N.x, N.y, N.z) } }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const q = j * (seg + 1) + i; idx.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(idx); return g
}
const GV = /* glsl */`varying vec3 vO,vN,vW,vNw; varying vec4 vC; uniform mat3 uEN; void main(){ vO=position; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normal); vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }`
const GF = /* glsl */`
${COMMON}
uniform sampler2D uScene; uniform vec2 uRes; uniform vec3 uTint,uLine,uE[6]; uniform vec4 uW; uniform float uDeep,uStyle,uEtch,uAlpha,uDay,uLod,uIn,uRel; uniform mat4 uInv; uniform mat4 uMod;
varying vec3 vO,vN,vW,vNw; varying vec4 vC;
layout(location=0) out highp vec4 oC;
#define PI 3.14159265
float ln(float d,float w){ float f=fwidth(d)+1e-5; return smoothstep(w+f,w-f*.2,abs(d))*min(1.,w*2.2/f+.12); }
// engraving height and drawn lines: x = relief, y = line
// The engraving of the user's Blender egg: distance to a lattice of points in the egg's bounding box, cut into rings, with seams where two cells meet.
vec2 rings(vec3 o,vec3 K,float F,float warp,float wid){ vec3 q=vec3(o.x/21.8+.5,(o.y+11.5)/29.04,o.z/21.8+.5); if(warp>0.) q+=warp*(vec3(vn(o.xy*.23+3.),vn(o.yz*.23+7.),vn(o.zx*.23))-.5);
  vec3 p=q*K, f=p-floor(p+.5); float d=length(f/K*max(K.x,K.z)); float h=abs(fract(d*F)-.5); vec2 r; r.y=ln(.5-h,wid*F); r.x=smoothstep(0.,.5,h)*.12;
  vec3 e=abs(abs(f)-.5)/K*22.; float sm=min(min(e.x,e.y*1.33),e.z); float seam=ln(sm,.018); r.y=max(r.y*.8,seam*.9); r.x+=smoothstep(.0,.25,sm)*.10; return r; }
vec2 etch(vec3 o){
  float a=atan(o.x,o.z), y=o.y; vec2 r=vec2(0.); float s=uStyle;
  if(s<.5) r=rings(o,vec3(1.),17.,0.,.0011);                 // the file as sent: arcs around the corners, seams at the equator and meridians
  else if(s<1.5) r=rings(o,vec3(1.),15.,.35,.0012);            // the same arcs, pushed by noise
  else if(s<2.5){ vec2 q=vec2(a*2.6,y*.23); float f=fbm(q+fbm(q*1.3)*1.2)*8.; r.x=sin(f*6.283)*.22; r.y=ln(.5-abs(fract(f)-.5),.011); } // flowing lines
  else if(s<3.5) r=rings(o,vec3(3.,4.,3.),4.5,0.,.004);       // roundels
  else if(s<4.5){ vec2 g=vec2(a/(2.*PI)*20.,y*.40); vec2 id=floor(g),f=fract(g); float m1=9.,m2=9.; vec2 c=vec2(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 b=vec2(i,j); vec2 ii=id+b; ii.x=mod(ii.x,20.); vec2 q=b+h22(ii)-f; float d=dot(q,q); if(d<m1){m2=m1;m1=d;c=ii;}else if(d<m2)m2=d; } r.y=ln(sqrt(m2)-sqrt(m1),.012); r.x=(h21(c)*2.-1.)*(dot(f-.5,h22(c)-.5))*1.6; }
  else r=rings(o,vec3(1.,2.,1.),13.,0.,.0014);                // doubled arcs
  r.y*=smoothstep(.0,.35,abs(y)-.25); return r; }
// enamel: rows of tiles laid like words, in gold cells. Gives the tile's own number, its colour and the distance to the gold line.
vec3 tile(vec3 o,out vec3 c,out float ln1){ bool up=o.y>0.; float r=max(.05,length(o.xz)); float q=atan(abs(o.y)/(up?1.61:1.055),r)/1.5708, n=up?34.:23., v=q*n, row=floor(v); float rc=cos((row+.5)/n*1.5708)*10.9; float m=max(5.,floor(6.2832*rc/(1.05+.5*h11(row*3.7)))); float x=(atan(o.x,o.z)/6.28318+.5)*m, i=floor(x), f=x-i; float s=row*17.+(up?500.:0.);
  float j0=(h21(vec2(mod(i,m),s))-.5)*.72, j1=(h21(vec2(mod(i+1.,m),s))-.5)*.72; if(f<j0){ i-=1.; j1=j0; j0=(h21(vec2(mod(i,m),s))-.5)*.72; f+=1.; } else if(f>1.+j1){ i+=1.; j0=j1; j1=(h21(vec2(mod(i+1.,m),s))-.5)*.72; f-=1.; }
  float wx=6.2832*r/m, wy=(up?15.6:17.4)/n, dx=min(f-j0,1.+j1-f)*wx, dy=min(fract(v),1.-fract(v))*wy; float d=min(dx,dy), px=fwidth(o.x)+fwidth(o.y)+fwidth(o.z); ln1=smoothstep(.040+px*.6,.020,d)*min(1.,.075/px+.15); float k=h21(vec2(mod(i,m)+3.,s+9.)), k2=h21(vec2(mod(i,m)*1.7,s+2.));
  c=(up?(k<uW.x?uE[0]:k<uW.y?uE[1]:uE[2]):(k<uW.z?uE[3]:k<uW.w?uE[4]:uE[5]))*(.78+.44*k2);
  return vec3(k2-.5,h21(vec2(i,s+5.))-.5,k); }
float hit(vec3 o,vec3 d,float H){ vec3 k=vec3(1./10.9,1./H,1./10.9); o*=k; vec3 q=d*k; float A=dot(q,q),B=dot(o,q),C=dot(o,o)-1.; float D=B*B-A*C; return D<0.?-1.:(-B+sqrt(D))/A; }
void main(){
  vec3 V=normalize(cameraPosition-vW), Nw=normalize(vNw); bool back=!gl_FrontFacing; if(back) Nw=-Nw;
  if(uStyle>5.5){ // solid enamel below, stained glass above
    vec3 c; float g; vec3 t=tile(vO,c,g); vec3 oN=normalize(vN),a1=normalize(vec3(vO.z,0.,-vO.x)+1e-5),a2=normalize(cross(a1,oN)); vec3 N=normalize(mat3(uMod)*normalize(oN+(a1*t.x+a2*t.y)*.17)); if(back)N=-N; float nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.); bool up=vO.y>0.;
    vec3 kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.22+.78*uDay; vec3 li=sky(N,.8)*.62+(uSunC*.35+vec3(.65,.6,.52))*df*1.05; vec3 rf=reflect(-V,N); vec3 col=c*li*day+env(rf,.05)*(F+.05)*1.15*day+pow(max(0.,dot(rf,kl)),90.)*1.6*day;
    float T=up?(back?.38:mix(.62,.34,uDay)):0.; if(T>0.){ vec2 uv=vC.xy/vC.w*.5+.5; vec3 vn3=normalize((viewMatrix*vec4(N,0.)).xyz); vec3 sc=textureLod(uScene,uv-vn3.xy*.018,1.2*uLod).rgb; col=mix(col,sc*(c*1.35+.10)+c*env(-V,.5)*(back?.55:.10)*day,T); col+=c*vec3(1.,.72,.38)*.20*(1.-uDay)*(1.-.6*smoothstep(0.,15.,vO.y)); }
    vec3 au=env(rf,.16)*vec3(1.,.72,.32)*(.35+.65*day)+vec3(.30,.18,.05)*(df*day+.12); float a=atan(vO.x,vO.z)/6.28318*8.; col=mix(col,au,g); oC=vec4(col*(back?uAlpha:1.),uAlpha); return; }
  vec3 oN=normalize(vN), t1=normalize(vec3(vO.z,0.,-vO.x)+1e-5), t2=normalize(cross(t1,oN)); vec2 e=etch(vO)*uEtch; vec3 N=Nw;
  if(uRel>.5){ const float ep=.06; vec2 g=vec2(etch(vO+t1*ep).x,etch(vO+t2*ep).x)*uEtch-e.x; float px=length(fwidth(vO)); g*=smoothstep(.30,.05,px)/ep*.10; vec3 on=normalize(oN-t1*g.x-t2*g.y); N=normalize(mat3(uMod)*on); if(back)N=-N; }
  float nv=max(.001,dot(N,V)),nvg=max(.001,dot(Nw,V)); float F=.04+.96*pow(1.-nv,5.);
  vec2 uv=vC.xy/vC.w*.5+.5; vec3 vn3=normalize((viewMatrix*vec4(N,0.)).xyz); float edge=pow(1.-nvg,2.6);
  if(back){ // far wall, only its shine
    vec3 rf=env(reflect(-V,N),.03)*F*.5+uLine*e.y*(.18+.25*(1.-uDay)); oC=vec4(rf*uAlpha,e.y*.12*uAlpha); return; }
  float dist=clamp(38./length(cameraPosition-vW),.12,2.); vec2 off=-vn3.xy*(.012+.20*edge)*dist*vec2(uRes.y/uRes.x,1.); float lod=uLod*(edge*2.2+e.y*2.5);
  vec3 sc; float ca=.07+.16*edge; sc.r=textureLod(uScene,uv+off*(1.-ca),lod).r; sc.g=textureLod(uScene,uv+off,lod).g; sc.b=textureLod(uScene,uv+off*(1.+ca),lod).b;
  // light bouncing on the inner wall
  vec3 lo=(uInv*vec4(vW,1.)).xyz, ldn=normalize((uInv*vec4(-V,0.)).xyz); vec3 rd=normalize(refract(ldn,normalize(vN),.9)+1e-5); float t=hit(lo,rd,(lo.y+rd.y*9.)>0.?17.54:11.5); vec3 inner=vec3(0.);
  if(t>0.){ vec3 bp=lo+rd*t; vec3 bn=-normalize(bp/vec3(118.8,bp.y>0.?307.7:132.3,118.8)); float fb=.05+.95*pow(1.-max(0.,dot(-rd,bn)),4.); vec3 w=normalize((uMod*vec4(reflect(rd,bn),0.)).xyz); inner=env(w,.06)*fb*.55; }
  float th=1./(nvg*.9+.1)-1.; vec3 tr=exp(-(1.-uTint)*(.10+th*.42)*uDeep); 
  vec3 film=.5+.5*cos(6.2831*(vec3(1.,.82,.66)*(1.35*nvg+.12*vO.y*.12)+vec3(0.,.08,.2))); 
  vec3 rfl=env(reflect(-V,N),.012); vec3 col=sc*tr*(1.-F*.85)+inner*tr*uIn+rfl*F*1.15*mix(vec3(1.),film*1.5,.16)+studio(reflect(-V,N),.0)*.20;
  col+=uTint*env(-V,.6)*edge*.32; col+=uLine*e.y*(.16+.5*pow(max(0.,dot(reflect(-V,N),uSunD)),2.)+.22*(1.-uDay));
  float ed=smoothstep(.16,.0,nvg); col=mix(col,env(refract(-V,N,.7),.1)*uTint*.8+rfl*.35,ed*.55);
  oC=vec4(col,uAlpha); }`.replace(/R0/g, '10.9')
const MF = /* glsl */`
${COMMON}
uniform vec3 uCol; uniform float uRough,uEmit,uBev,uMidY,uPil; varying vec3 vO,vN,vW,vNw; varying vec4 vC; layout(location=0) out highp vec4 oC;
void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); if(!gl_FrontFacing)N=-N; if(uBev>.5) N=normalize(N+vec3((vn(vO.xy*1.1+3.)-.5)*.22,(vO.y-uMidY)*uPil+(vn(vO.xy*1.4)-.5)*.16,0.)*step(.9,abs(vN.z))); vec3 r=reflect(-V,N); float F=pow(1.-max(0.,dot(N,V)),5.); vec3 e=env(r,uRough); e=mix(vec3(dot(e,vec3(.45,.45,.1)))*vec3(1.06,1.,.9),e,.25); e*=.55+.75*smoothstep(-.5,.6,r.y); vec3 c=e*mix(uCol,vec3(1.),F)*1.15; c+=uCol*.10; float bev=smoothstep(.97,.55,abs(vN.z)); c=mix(c,c*vec3(1.25,.30,.07)+vec3(.55,.05,.0)*uEmit,bev*uBev); c+=uCol*uEmit; if(uBev>.5){ float g=fract(uTime*.05)*36.-18.-vO.x-vO.y*.9; c+=vec3(1.7,1.05,.28)*exp(-g*g*1.6)*.8; } oC=vec4(c,1.); }`
export function metal(shared, color = '#ffd58c', rough = .16) { return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: GV, fragmentShader: MF, side: THREE.DoubleSide, uniforms: { ...shared, uCol: { value: new THREE.Color(color) }, uRough: { value: rough }, uEmit: { value: .03 }, uBev: { value: 0 }, uMidY: { value: 0 }, uPil: { value: 0 } } }) }
let geos
function geometry(q) {
  if (geos) return geos; const seg = q ? 128 : 72, rows = q ? 56 : 32
  const rib = (pr, n = 180) => { const p = [], N = [], I = []; for (let k = 0; k < pr.length; k++) { const a = pr[k], b = pr[(k + 1) % pr.length]; const nx = b[1] - a[1], ny = -(b[0] - a[0]), l = Math.hypot(nx, ny), o = p.length / 3; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, s = Math.sin(t), c = Math.cos(t); for (const v of [a, b]) { p.push(s * v[0], v[1], c * v[0]); N.push(s * nx / l, ny / l, c * nx / l) } } for (let i = 0; i < n; i++) { const z = o + i * 2; I.push(z, z + 2, z + 1, z + 1, z + 2, z + 3) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g }
  const circ = (r, y, w, h, m = 10) => [...Array(m)].map((_, i) => { const a = -i / m * Math.PI * 2; return [r + Math.cos(a) * w, y + Math.sin(a) * h] })
  geos = { bowl: shell(-HB, 0, seg, rows), lid: shell(0, HT, seg, rows), ringB: rib(circ(R - .02, -.17, .2, .17)), ringL: rib(circ(R - .02, .17, .17, .15)), bead: new THREE.SphereGeometry(.1, 10, 8), knob: new THREE.SphereGeometry(1, 32, 20), hinge: new THREE.CylinderGeometry(.34, .34, 2.4, 24).rotateZ(Math.PI / 2) }
  return geos
}
const SUNF = `${COMMON}
varying vec3 vO,vN,vW,vNw; varying vec4 vC; uniform float uUp; layout(location=0) out highp vec4 oC; float n3(vec3 p){ return (vn(p.xy)+vn(p.yz+17.)+vn(p.zx+31.))/3.; }
void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vNw); vec3 p=normalize(vO)*4.; float t=uTime*.12; float a=n3(p*1.2+t)*.5+n3(p*3.1-t*1.4)*.3+n3(p*8.+t*2.)*.2; float hot=smoothstep(.38,.66,a); float nv=max(0.,dot(n,V)); vec3 c=mix(vec3(1.9,.42,.04),vec3(4.6,2.5,.72),hot); c*=.55+.75*pow(nv,.6); oC=vec4(c*uUp,1.); }`
// the three enamel colours that cover most of the lid and of the bowl, each with its share (linear red, green, blue, share)
const LID = [[.71, .60, .425, .74], [.79, .50, .15, .17], [.02, .36, .19, .09]], BOWL = [[.019, .19, .12, .80], [.68, .43, .125, .13], [.72, .62, .44, .07]]
const tiles = (lid = LID, bowl = BOWL) => ({ uE: { value: [...lid, ...bowl].map(c => new THREE.Vector3(c[0], c[1], c[2])) }, uW: { value: new THREE.Vector4(lid[0][3], lid[0][3] + lid[1][3], bowl[0][3], bowl[0][3] + bowl[1][3]) } })
export class Egg {
  constructor(shared, { enamel, style = 0, tint = '#eaf6ff', line = '#fff1cc', scale = 1, star, high = true, name, sun: o_sun, lid, bowl, lift = 0 }) {
    this.name = name; this.root = new THREE.Group(); this.root.scale.setScalar(scale); this.spinner = new THREE.Group(); this.root.add(this.spinner); this.shell = new THREE.Group(); this.root.add(this.shell); this.shellA = 0; this.s = { open: 0, day: 0, grow: 1.6, alpha: 1 }; this.scale = scale; this.shared = shared; this.enamel = enamel; this.drag = 0; this.angle = 0; this.parts = []; this.lift = lift // lift: a lid that floats above the shell and never turns
    const g = geometry(high); this.glassU = { uTint: { value: new THREE.Color(tint) }, uLine: { value: new THREE.Color(line) }, uStyle: { value: style }, uEtch: { value: 1 }, uDeep: { value: 1 }, uAlpha: { value: 1 }, uDay: { value: 0 }, uIn: { value: 1 }, uRel: { value: high ? 1 : 0 }, ...tiles(lid, bowl) }
    const mk = side => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: GV, fragmentShader: GF, side, transparent: true, depthWrite: !!enamel, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: side === THREE.BackSide ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...shared, ...this.glassU, uInv: { value: new THREE.Matrix4() }, uMod: { value: new THREE.Matrix4() } } })
    this.glass = []; this.lid = new THREE.Group(); this.lid.position.set(0, 0, -R); const lidIn = new THREE.Group(); lidIn.position.z = R; this.lid.add(lidIn); this.shell.add(this.lid)
    const add = (geo, parent) => { for (const side of [THREE.BackSide, THREE.FrontSide]) { const m = new THREE.Mesh(geo, mk(side)); m.layers.set(1); m.renderOrder = side === THREE.BackSide ? 0 : 1; m.frustumCulled = false; m.onBeforeRender = () => { m.material.uniforms.uMod.value.copy(m.matrixWorld); m.material.uniforms.uInv.value.copy(m.matrixWorld).invert(); m.material.uniformsNeedUpdate = true }; parent.add(m); this.glass.push(m) } }
    add(g.bowl, this.shell); add(g.lid, lidIn)
    this.gold = metal(shared); this.goldMeshes = []; const gm = (geo, parent, x = 0, y = 0, z = 0, s = 1) => { const m = new THREE.Mesh(geo, this.gold); m.position.set(x, y, z); m.scale.setScalar(s); m.frustumCulled = false; parent.add(m); this.goldMeshes.push(m); return m }
    gm(g.ringB, this.shell); gm(g.ringL, lidIn); if (!lift) gm(g.hinge, this.shell, 0, 0, -R - .12)
    const beads = new THREE.InstancedMesh(g.bead, new THREE.MeshBasicMaterial(), 0); beads.dispose()
    if (o_sun) { this.sun = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: GV, fragmentShader: SUNF, uniforms: { ...shared, uUp: { value: 1 } } })); this.sun.scale.setScalar(1.75); this.sun.frustumCulled = false; this.root.add(this.sun) }
    if (enamel) { // eight gold ribs and a gold ball at each end
      const rib = (y0, y1, parent) => { const all = []; for (let k = 0; k < 8; k++) { const a = (k + .5) / 8 * Math.PI * 2, P = []; for (let i = 0; i <= 26; i++) { const q = i / 26, y = y0 < 0 ? y0 * Math.cos(q * Math.PI / 2) : y1 * Math.sin(q * Math.PI / 2), r = radius(y) + .015; P.push(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r)) } gm(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), high ? 60 : 36, .075, 6), parent) } }; rib(-HB, 0, this.shell); rib(0, HT, lidIn); gm(g.knob, lidIn, 0, HT + .12, 0, .36); gm(g.knob, this.shell, 0, -HB - .16, 0, .38); for (const x of [-1.6, 1.6]) gm(g.hinge, this.shell, x, 0, -R - .16) }
    else if (star) { const st = new THREE.Mesh(star, this.gold); st.scale.setScalar(1.15); st.position.y = HT + 1.35; lidIn.add(st); this.star = st; gm(g.knob, lidIn, 0, HT + .02, 0, .34); gm(g.knob, this.shell, 0, -HB - .1, 0, .5) }
  }
  setWorld(w, renderer) { // attach baked world
    this.world = w; const m = this.wm = worldMaterial(this.shared); m.uniforms.uMn.value.fromArray(w.head.mn); m.uniforms.uSz.value.fromArray(w.head.sz); m.uniforms.uSeed.value = (this.name || 'x').length * 1.37; if (w.head.mir || w.head.two) { m.side = THREE.DoubleSide; m.uniforms.uTwo.value = 1 } this.holder = new THREE.Group(); this.holder.position.y = -.12; this.spinner.add(this.holder)
    const nm = new THREE.Matrix3(), I4 = new THREE.Matrix4(), I3 = new THREE.Matrix3(); const mesh = (geo, part) => { const q = new THREE.Mesh(geo, m); q.frustumCulled = false; q.onBeforeRender = () => { nm.setFromMatrix4(q.matrixWorld); m.uniforms.uNM.value.copy(nm).multiplyScalar(1 / (this.scale * (this.root.parent?.scale.x || 1))); m.uniforms.uPart.value.copy(part ? part.m : I4); part ? m.uniforms.uPartN.value.setFromMatrix4(part.m) : m.uniforms.uPartN.value.copy(I3); m.uniformsNeedUpdate = true }; this.holder.add(q); return q }
    if (w.head.mir) { // the ink lake: the building once more, upside down, under a thin skin that catches the sky
      const s = new THREE.Mesh(new THREE.CircleGeometry(5.76, 72).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { ...this.shared, uDay: m.uniforms.uDay }, vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `${COMMON}
varying vec3 vW; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW); vec2 q=vW.xz*2.2; float t=uTime*.25; vec2 g=vec2(vn(q+t)-vn(q+vec2(.15,0.)+t),vn(q-t+7.)-vn(q+vec2(0.,.15)-t+7.)); vec3 n=normalize(vec3(g.x*.10,1.,g.y*.10)); float F=.03+.97*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.05)*F*(.25+.75*uDay)*.8,.16+F*.5); }` })); s.position.y = .012; s.frustumCulled = false; this.holder.add(s)
      const g2 = new THREE.BufferGeometry(); for (const k in w.geo.attributes) g2.setAttribute(k, w.geo.attributes[k]); g2.setIndex(w.geo.index); g2.setDrawRange(0, w.head.mir); g2.boundingSphere = w.geo.boundingSphere; const m2 = m.clone(); for (const k in m.uniforms) m2.uniforms[k] = k === 'uPart' || k === 'uPartN' || k === 'uMir' ? m2.uniforms[k] : m.uniforms[k]; m2.uniforms.uMir.value = 1; m2.uniforms.uPart = { value: I4 }; m2.uniforms.uPartN = { value: I3 }; this.mirror = new THREE.Mesh(g2, m2); this.mirror.frustumCulled = false; this.holder.add(this.mirror) }
    if (w.head.pane) { // clear glass inside the world: a thin skin that catches the sky
      const g = new THREE.BufferGeometry(); for (const k of ['position', 'aN', 'aCol']) g.setAttribute(k, w.geo.attributes[k]); g.setIndex(w.geo.index); g.setDrawRange(w.head.pane.s, w.head.pane.c)
      const s = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { ...this.shared, uDay: m.uniforms.uDay, uGrow: m.uniforms.uGrow, uMn: m.uniforms.uMn, uSz: m.uniforms.uSz }, vertexShader: `${COMMON}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; uniform float uGrow; varying vec3 vW,vNw,vC; void main(){ vec3 p=uMn+position*uSz; float d=length(p.xz),g=smoothstep(d*.075,d*.075+.3,uGrow); if(p.y>.03) p.y=.03+(p.y-.03)*g*(1.+.12*sin(g*3.1416)); vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vC=aCol.rgb*aCol.rgb; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `${COMMON}
varying vec3 vW,vNw,vC; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vNw); if(dot(n,V)<0.) n=-n; float F=.04+.96*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.04)*F*(.3+.7*uDay)+vC*.07*(.25+.75*uDay),.09+F*.5); }` })); s.frustumCulled = false; s.renderOrder = 2; this.holder.add(s) }
    this.main = mesh(w.geo); this.parts = w.parts.map(p => { const o = { ...p, m: new THREE.Matrix4(), ax: new THREE.Vector3(...p.axis) }; o.mesh = mesh(p.geo, o); return o })
  }
  clear() { // makes room for the finer copy of the same world
    this.spinner.remove(this.holder); this.holder.traverse(o => o.isMesh && (o.geometry.dispose(), o.material.dispose())); this.sh?.dispose(); this.sh = null; this.world = null; this.parts = [] }
  setShell(w) { // the modelled shell and lid take the place of the drawn ones
    if (this.real) return; this.real = true; const lidIn = this.lid.children[0], T = { value: new THREE.Matrix4() }; for (const m of this.glass) m.visible = false; for (const m of this.goldMeshes) m.visible = false
    const vs = `${COMMON}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; void main(){ vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vO=uMn+position*uSz; vC=aCol.rgb*aCol.rgb; vec4 q=modelMatrix*vec4(vO,1.); vW=q.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); vP4=projectionMatrix*viewMatrix*q; gl_Position=vP4; }`
    const un = { ...this.shared, uMn: { value: new THREE.Vector3(...w.head.mn) }, uSz: { value: new THREE.Vector3(...w.head.sz) }, uDay: this.glassU.uDay, uAlpha: this.glassU.uAlpha }
    for (const c of w.head.cut) { const g = new THREE.BufferGeometry(); for (const k of ['position', 'aN', 'aCol']) g.setAttribute(k, w.geo.attributes[k]); g.setIndex(w.geo.index); g.setDrawRange(c.s, c.c); const up = c.name.startsWith('lid'), gold = c.name.endsWith('Gold')
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...un, uUp: { value: up ? 1 : 0 } }, vertexShader: vs, fragmentShader: `${COMMON}
uniform sampler2D uScene; uniform float uDay,uUp,uLod; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; layout(location=0) out highp vec4 oC;
void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); bool back=dot(N,V)<0.; if(back) N=-N; vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay,nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.);
 ${gold ? `vec3 c=env(rf,.12)*mix(vec3(1.,.69,.26),vec3(1.),F*.6)*(.30+.80*day)+vec3(1.,.62,.20)*(.05+.34*df*day)+vec3(1.,.80,.45)*pow(max(0.,dot(rf,kl)),50.)*1.8*day; if(uUp>.5) c+=vec3(1.,.55,.16)*.12*(1.-uDay)*exp(-max(0.,vO.y)*.14); oC=vec4(c,1.);`
        : `vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; if(uUp<.5) li=li*1.45+.16; vec3 col=vC*li*day+env(rf,.05)*(F+.04)*1.1*day+pow(max(0.,dot(rf,kl)),110.)*1.5*day; if(uUp>.5){ float T=back?.34:mix(.80,.36,uDay); vec3 sc=textureLod(uScene,vP4.xy/vP4.w*.5+.5-normalize((viewMatrix*vec4(N,0.)).xyz).xy*.012,1.1*uLod).rgb; col=mix(col,sc*(vC*1.15+.06)+vC*env(-V,.5)*(back?.5:.08)*day,T); col+=vC*vec3(1.,.62,.26)*.34*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); } oC=vec4(col,1.);`} }` })); m.layers.set(1); m.frustumCulled = false; (up ? lidIn : this.shell).add(m) } }
  bakeShadow(renderer, size) {
    const w = this.world; if (!w || this.sh) return; const rt = this.sh = new THREE.WebGLRenderTarget(size, size, { depthTexture: new THREE.DepthTexture(size, size, THREE.UnsignedIntType) }); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.magFilter = rt.depthTexture.minFilter = THREE.LinearFilter
    const cam = new THREE.OrthographicCamera(-10.6, 10.6, 10.6, -10.6, 1, 60), d = new THREE.Vector3(.55, .72, .42).normalize(); cam.position.copy(d).multiplyScalar(30).add(new THREE.Vector3(0, 1.4, 0)); cam.lookAt(0, 1.4, 0); cam.updateMatrixWorld()
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uMn: this.wm.uniforms.uMn, uSz: this.wm.uniforms.uSz }, vertexShader: 'uniform vec3 uMn,uSz; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(uMn+position*uSz,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' }), sc = new THREE.Scene(), me = new THREE.Mesh(w.geo, mat); me.frustumCulled = false; sc.add(me); const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(old)
    this.wm.uniforms.uShM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.wm.uniforms.uSh.value = rt.depthTexture; this.wm.uniforms.uShOn.value = 1
  }
  tick(dt, t, yaw = 0) {
    const s = this.s, e = s.open * s.open * (3 - 2 * s.open); this.spinner.rotation.y = this.angle; this.lid.rotation.x = this.lift ? 0 : -e * (this.enamel ? 2.4 : 2.25); this.lid.position.y = this.lift || (this.enamel ? 0 : e * .5)
    if (s.open > .015 || this.opening) { const q = yaw + Math.round((this.shellA - yaw) / 6.28318) * 6.28318; this.shellA += (q - this.shellA) * (1 - Math.exp(-dt * 2.6)) } else this.shellA += dt * .07; this.shell.rotation.y = this.shellA
    this.glassU.uDay.value = s.day; this.glassU.uAlpha.value = s.alpha; const u = this.wm?.uniforms; if (u) { u.uDay.value = s.day; u.uGrow.value = s.grow }
    if (this.star) this.star.rotation.y = t * .6
    if (this.sun) { this.sun.position.set(Math.sin(t * .21) * .5, 11.2 + Math.sin(t * .4) * .25 + e * 30, Math.cos(t * .17) * .4 - e * 34); this.sun.visible = s.open < .97 && s.sun !== 0 }
    for (const p of this.parts) { if (p.kind === 'spin') { p.m.makeTranslation(...p.pivot).multiply(new THREE.Matrix4().makeRotationAxis(p.ax, t * p.speed)).multiply(new THREE.Matrix4().makeTranslation(-p.pivot[0], -p.pivot[1], -p.pivot[2])) } else if (p.kind === 'bob') p.m.makeTranslation(0, Math.sin(t * p.speed + p.pivot[0]) * p.axis[1], 0) }
  }
}
