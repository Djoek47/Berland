// 3D Gaussian splats: every point is a small stretched, coloured gaussian, sorted back to front and blended.
// The cloud is sampled from our own city model (surface-aligned gaussians), not trained from a camera capture. load() takes a captured .splat file too.
import * as THREE from './three.module.min.js'
import { COMMON } from './glsl.js'
const W = 1024
export class Splats {
  constructor(shared, world, tier) { this.n = tier > 2 ? 230000 : tier > 1 ? 150000 : 60000; this.shared = shared; this.world = world; this.mesh = new THREE.Group(); this.ready = false; this.vis = 0; this.hit = new THREE.Vector3(0, -99, 0) }
  build() {
    if (this.busy) return; this.busy = true; const { head: h, geo, pos } = this.world, n = this.n
    const a = geo.attributes, job = { build: 1, n, st: h.st, mn: h.mn, sz: h.sz, pos: a.position.array, col: a.aCol.array, day: a.aDay.array, night: a.aNight.array, idx: geo.index.array }
    const got = d => { this.alive = true; if (d.o) { this.attr.array.set(d.o); this.attr.needsUpdate = true; this.sorting = false; this.sorted = true } else this.make(d) }
    const local = () => { if (this.alive || this.wk?.local) return; this.wk = { local: true, postMessage: d => import('./splat-worker.js').then(m => setTimeout(() => m.handle(d, got), 0)) }; this.wk.postMessage(job) }
    try { const wk = this.wk = new Worker(new URL('./splat-worker.js', import.meta.url), { type: 'module' }); wk.onmessage = e => got(e.data); wk.onerror = e => { e.preventDefault?.(); local() }; wk.postMessage(job) } catch { local() }
  }
  make({ c0, c1, c2, c3, H }) {
    const tex = (d, t, i) => { const x = new THREE.DataTexture(d, W, H, i, t); x.internalFormat = t === THREE.FloatType ? 'RGBA32F' : 'RGBA8'; x.needsUpdate = true; return x }, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const arr = new Uint32Array(this.n); for (let i = 0; i < this.n; i++) arr[i] = i; this.attr = new THREE.InstancedBufferAttribute(arr, 1); this.attr.gpuType = THREE.IntType; this.attr.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aI', this.attr); g.instanceCount = this.n
    this.mu = { t0: { value: tex(c0, THREE.FloatType, THREE.RGBAFormat) }, t1: { value: tex(c1, THREE.FloatType, THREE.RGBAFormat) }, t2: { value: tex(c2, THREE.UnsignedByteType, THREE.RGBAFormat) }, t3: { value: tex(c3, THREE.UnsignedByteType, THREE.RGBAFormat) }, uK: { value: 0 }, uDay: { value: 0 }, uHit: { value: this.hit }, uVP: { value: new THREE.Vector2() } }
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, depthTest: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...this.shared, ...this.mu }, vertexShader: `${COMMON}
precision highp sampler2D; in uint aI; uniform sampler2D t0,t1,t2,t3; uniform float uK,uDay; uniform vec3 uHit; uniform vec2 uVP; out vec2 vQ; out vec4 vCol;
void main(){ ivec2 id=ivec2(int(aI)%${W},int(aI)/${W}); vec4 a=texelFetch(t0,id,0),b=texelFetch(t1,id,0),c=texelFetch(t2,id,0),e=texelFetch(t3,id,0); vec3 p=a.xyz,n=normalize(b.xyz+1e-5); float r=b.w;
 // scatter: the city lifts off into a slow galaxy and settles again
 float k=clamp(uK*1.55-.55*r-length(p.xz)*.012,0.,1.); k=k*k*(3.-2.*k); float an=atan(p.z,p.x)+(1.2+r*2.)*k*1.4+uTime*(.05+.10*r)*k; float rad=mix(length(p.xz),2.4+pow(r,.6)*17.+sin(r*57.)*1.4,k); vec3 g=vec3(cos(an)*rad,(p.y*.35+sin(an*2.+r*9.+uTime*.3)*1.5*r+(fract(r*37.)-.5)*(5.5-3.5*r)+2.2),sin(an)*rad); vec3 q=mix(p,g,k); q.y+=sin(k*3.14159)*(2.+5.*fract(r*13.));
 vec3 dh=q-uHit; float hd=length(dh); float push=exp(-hd*hd*.42); q+=normalize(dh+vec3(0.,.4,0.))*push*1.7; q+=.05*push*sin(uTime*9.+r*60.);
 vec4 cv=modelViewMatrix*vec4(q,1.); vec4 cp=projectionMatrix*cv; if(cv.z>-.2){gl_Position=vec4(0.,0.,2.,1.);return;}
 vec3 u=normalize(abs(n.y)<.9?cross(vec3(0.,1.,0.),n):vec3(1.,0.,0.)),v=cross(n,u); float s=a.w*(1.+k*(.25+1.2*step(.985,r))+push*.6)*smoothstep(0.,.06,uK+.03); float th=mix(.12,1.,max(k,push)); mat3 M=mat3(modelViewMatrix)*mat3(u*s,v*s,n*s*th);
 float fx=projectionMatrix[0][0]*uVP.x*.5,fy=projectionMatrix[1][1]*uVP.y*.5; mat3x2 J=mat3x2(fx/-cv.z,0.,0.,fy/-cv.z,fx*cv.x/(cv.z*cv.z),fy*cv.y/(cv.z*cv.z)); mat3x2 T=J*M; float A=dot(vec3(T[0].x,T[1].x,T[2].x),vec3(T[0].x,T[1].x,T[2].x))+.35,D=dot(vec3(T[0].y,T[1].y,T[2].y),vec3(T[0].y,T[1].y,T[2].y))+.35,B=dot(vec3(T[0].x,T[1].x,T[2].x),vec3(T[0].y,T[1].y,T[2].y));
 float mid=.5*(A+D),rd=length(vec2(.5*(A-D),B)),l1=mid+rd,l2=max(mid-rd,.1); vec2 dv=abs(B)<1e-5?(A>D?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(B,l1-A)); vec2 e1=min(sqrt(l1)*2.2,400.)*dv,e2=min(sqrt(l2)*2.2,400.)*vec2(dv.y,-dv.x);
 vQ=position.xy*2.2; gl_Position=vec4(cp.xy/cp.w+(position.x*e1+position.y*e2)/uVP*2.,cp.z/cp.w,1.);
 vec3 dc=c.rgb*c.rgb*3.,nc=e.rgb*e.rgb*3.; vec3 col=mix(nc,dc,uDay); vec3 tint=mix(vec3(1.,.72,.34),vec3(.45,.85,1.),fract(r*7.)); col=mix(col,col*.8+tint*(.10+1.6*step(.97,fract(r*91.))),k*.75); col+=vec3(1.,.55,.15)*push*1.3; vCol=vec4(col,c.a*mix(1.,.72,k)*smoothstep(0.,.10,uK+.02)); }`, fragmentShader: `precision highp float; in vec2 vQ; in vec4 vCol; layout(location=0) out highp vec4 o; void main(){ float d=dot(vQ,vQ); if(d>4.84) discard; float a=exp(-.5*d)*vCol.a; if(a<.004) discard; o=vec4(vCol.rgb*a,a); }` })
    m.defaultAttributeValues = {}; const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 5; this.mesh.add(me); this.ready = true
  }
  update(k, day, cam, holder, uni, dt) {
    if (k > .001 || uni.want.splat > 0) this.build(); this.mesh.visible = k > .012 && !!this.sorted; if (!this.ready || this.sorted && !this.mesh.visible) return
    const u = this.mu; u.uK.value = Math.max(0, (k - .12) / .88); u.uDay.value = day; u.uVP.value.set(uni.stage.W, uni.stage.H)
    const ray = uni.touch, inv = this._i ||= new THREE.Matrix4(); inv.copy(holder.matrixWorld).invert(); const t = this._t ||= new THREE.Vector3(); if (ray) { t.copy(ray).applyMatrix4(inv); this.hit.lerp(t, 1 - Math.exp(-7 * dt)) } else this.hit.y -= dt * 14
    const d = this._d ||= new THREE.Vector3(); cam.getWorldDirection(d).transformDirection(inv); const l = this._l; if (!this.sorting && (!l || l.dot(d) < .9995)) { this._l = d.clone(); this.sorting = true; this.wk.postMessage({ d: [d.x, d.y, d.z] }) }
  }
}
