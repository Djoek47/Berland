// Renderer: sky and cloud sea, then the solid world, then glass that bends what is behind it, then bloom and grade.
import * as THREE from './three.module.min.js'
import { COMMON, PALETTES } from './glsl.js'
import { Clouds } from './clouds.js'
const FSV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'
export const pal = Object.fromEntries(Object.entries(PALETTES).map(([k, p]) => [k, { c: [0, 1, 2, 3, 4, 8 - 1 + 1, 9 - 1 + 1].map((_, i) => new THREE.Color(p[[0, 1, 2, 3, 4, 8, 9][i]])), d: new THREE.Vector3(...p[5]).normalize(), stars: p[6], box: p[7], ink: p[10] }]))
export class Stage {
  constructor(canvas, tier) {
    this.tier = tier; this.hand = tier === 2 && !document.documentElement.classList.contains('hs'); const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false
    const C = () => ({ value: new THREE.Color() }); this.u = { uTop: C(), uMid: C(), uHor: C(), uGnd: C(), uSunC: C(), uSunD: { value: new THREE.Vector3(0, .1, -1) }, uStars: { value: 0 }, uAur: { value: 0 }, uTime: { value: 0 }, uBox: { value: 2 }, uScene: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uLod: { value: 1 } }
    this.cl = { uLit: C(), uShd: C() }; this.ink = 1; this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.cam = new THREE.PerspectiveCamera(30, 1, .1, 900); this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad)
    this.setPalette('dusk', 1); this.buildSky(); this.buildPost()
  }
  setPalette(name, k) { const p = pal[name], u = this.u; ['uTop', 'uMid', 'uHor', 'uGnd', 'uSunC'].forEach((n, i) => u[n].value.lerp(p.c[i], k)); this.cl.uLit.value.lerp(p.c[5], k); this.cl.uShd.value.lerp(p.c[6], k); u.uSunD.value.lerp(p.d, k).normalize(); u.uStars.value += (p.stars - u.uStars.value) * k; u.uBox.value += (p.box - u.uBox.value) * k; u.uAur.value += ((name === 'aurora' ? 1.5 : name === 'night' ? .45 : 0) - u.uAur.value) * k; this.inkTarget = p.ink }
  buildSky() {
    this.skyM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...this.u, uIV: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec3 vD; uniform mat4 uIV; void main(){ vec4 a=uIV*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: `${COMMON}
varying vec3 vD; uniform sampler2D uClouds; uniform vec2 uRes; void main(){ vec3 d=normalize(vD); vec3 c=sky(d.y<.05?normalize(vec3(d.x,.05,d.z)):d,0.); 
 float hz=fbm(vec2(atan(d.x,-d.z)*3.,d.y*14.)+uTime*.008); c+=uSunC*.10*smoothstep(.45,.9,hz)*smoothstep(.0,.12,d.y)*smoothstep(.55,.1,d.y);
 if(uStars>.02&&d.y>0.){ vec2 q=vec2(atan(d.x,-d.z)*160.,asin(d.y)*200.); vec2 id=floor(q); float r=h21(id); vec2 o=h22(id)*.7+.15; float s=smoothstep(.16,.0,length(fract(q)-o))*step(.965,r); c+=s*(.5+.5*sin(uTime*2.+r*90.))*uStars*smoothstep(.05,.4,d.y)*vec3(.9,.95,1.)*1.6; }

 vec2 cu=gl_FragCoord.xy/uRes,ct=1./vec2(textureSize(uClouds,0)); vec4 k=texture2D(uClouds,cu),kb=(texture2D(uClouds,cu+vec2(ct.x,0.))+texture2D(uClouds,cu-vec2(ct.x,0.))+texture2D(uClouds,cu+vec2(0.,ct.y))+texture2D(uClouds,cu-vec2(0.,ct.y)))*.25; k=max(vec4(0.),k+(k-kb)*.9); k.a=min(k.a,1.); c=c*(1.-k.a)+k.rgb; if(uAur>.01) c+=aur(d)*uAur*(1.-k.a*.55);
 gl_FragColor=vec4(c,1.); }` }); this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.skyM); this.sky.frustumCulled = false; this.sky.renderOrder = -10; this.scene.add(this.sky)
    this.clouds = new Clouds(this); this.skyM.uniforms.uClouds = this.clouds.out
  }
  buildPost() {
    const sm = (fs, u) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: fs, uniforms: u, glslVersion: null })
    this.copyM = new THREE.ShaderMaterial({ depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth, vertexShader: FSV, fragmentShader: 'varying vec2 vUv; uniform sampler2D a,d; void main(){ gl_FragColor=vec4(texture2D(a,vUv).rgb,1.); gl_FragDepth=texture2D(d,vUv).r; }', uniforms: { a: { value: null }, d: { value: null } } })
    // the solid world and the glass over it are one drawing. As two, the browser in a headset forgets the first when it starts the second, and the sky and the worlds were black there
    const copy = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.copyM); copy.frustumCulled = false; copy.renderOrder = -100; copy.layers.set(1); this.scene.add(copy)
    this.downM = sm(`varying vec2 vUv; uniform sampler2D a; uniform vec2 t; uniform float first; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec3 s=texture2D(a,vUv+vec2(i,j)*t).rgb; s=min(s,vec3(24.)); float k=(2.-abs(float(i)))*(2.-abs(float(j))); if(first>.5){ float l=max(s.r,max(s.g,s.b)); k*=1./(1.+l); s*=smoothstep(.82,1.9,l); } c+=s*k; w+=k; } gl_FragColor=vec4(c/w,1.); }`, { a: { value: null }, t: { value: new THREE.Vector2() }, first: { value: 0 } })
    this.upM = sm(`varying vec2 vUv; uniform sampler2D a,b; uniform vec2 t; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(b,vUv+vec2(i,j)*t).rgb*(2.-abs(float(i)))*(2.-abs(float(j)))/16.; gl_FragColor=vec4(texture2D(a,vUv).rgb+c*.92,1.); }`, { a: { value: null }, b: { value: null }, t: { value: new THREE.Vector2() } })
    this.finM = sm(`varying vec2 vUv; uniform sampler2D a,b; uniform float uTime,uBloom,uFlash,uExp; uniform vec3 uFlashC,uSunP,uSunC; uniform sampler2D s; 
vec3 aces(vec3 c){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081); return clamp(B*c,0.,1.); }
vec3 oe(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
void main(){ vec2 q=vUv-.5; vec3 c=texture2D(a,vUv).rgb; vec3 bl=texture2D(b,vUv).rgb; c+=bl*uBloom;
 if(uSunP.z>.001){ vec2 w=(uSunP.xy-vUv)*.055; vec2 p=vUv+w*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float r=0.,g=1.; for(int i=0;i<16;i++){ vec3 x=texture2D(s,p).rgb; r+=min(3.,max(x.r,max(x.g,x.b)))*g; g*=.90; p+=w; } c+=uSunC*r*.020*uSunP.z; }
 c*=uExp; c=oe(aces(c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),l+(c-l)*1.06); c*=1.-dot(q,q)*.32; c=mix(c,uFlashC,uFlash); float n=fract(sin(dot(vUv*vec2(1920.,1080.)+uTime,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+n*.012,1.); }`, { a: { value: null }, b: { value: null }, uTime: this.u.uTime, uBloom: { value: .1 }, uExp: { value: 1.25 }, uFlash: { value: 0 }, uFlashC: { value: new THREE.Color(1, 1, 1) }, uSunP: { value: new THREE.Vector3() }, uSunC: this.u.uSunC, s: { value: null } })
    // a macro lens: what is nearer or farther than the subject goes softly out of focus, so the worlds read as real miniatures
    this.dofM = sm(`varying vec2 vUv; uniform sampler2D a,d; uniform vec2 t; uniform float uF,uK,uMax; float lz(float x){ return 90./(900.-x*899.9); } float coc(float z){ return min(uMax,uK*abs(z-uF)/(z*uF)); }
void main(){ float z=lz(texture2D(d,vUv).r),c0=coc(z); vec3 c=texture2D(a,vUv).rgb; float w=1.; float an=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); for(int i=1;i<=22;i++){ float r=sqrt(float(i)/22.)*uMax; an+=2.39996; vec2 q=vUv+vec2(cos(an),sin(an))*r*t; float zs=lz(texture2D(d,q).r),cs=coc(zs); if(zs>z) cs=min(cs,c0*1.6); float k=smoothstep(r-1.,r+1.,cs); vec3 s=min(texture2D(a,q).rgb,vec3(12.)); c+=s*k; w+=k; } gl_FragColor=vec4(c/w,1.); }`, { a: { value: null }, d: { value: null }, t: { value: new THREE.Vector2() }, uF: { value: 30 }, uK: { value: 0 }, uMax: { value: 5 } })
  }
  // Never more pixels than this level of detail can hold: a big screen used to ask for more than a gigabyte here.
  resize(w, h, dpr) {
    this.r.setPixelRatio(1); const most = [0, .9e6, 1.3e6, 2.4e6][this.tier]; dpr = Math.min(dpr, Math.sqrt(most / (w * h))); this.dpr = dpr; const W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (this.W === W && this.H === H && this.was === !!this.soft) return; this.was = !!this.soft; this.W = W; this.H = H; this.r.setSize(W, H, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.u.uRes.value.set(W, H); this.clouds.resize(W, H)
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, ms = this.tier < 2 ? 0 : W * H > (this.tier > 2 ? 2.1e6 : 1e6) || this.soft || this.hand ? 2 : 4; this.A?.depthTexture.dispose(); this.A?.dispose(); this.B?.dispose(); this.D?.dispose(); this.D = this.tier > 2 ? new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: false }) : null; this.m?.forEach(x => x.forEach(y => y.dispose()))
    this.A = new THREE.WebGLRenderTarget(W, H, { ...o, samples: ms, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType), generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.B = new THREE.WebGLRenderTarget(W, H, { ...o, samples: ms, depthBuffer: true }); this.m = []; let a = W, b = H; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.m.push([new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false }), new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false })]) }
  }
  rest() { this.A?.depthTexture.dispose(); this.A?.dispose(); this.B?.dispose(); this.D?.dispose(); this.m?.forEach(x => x.forEach(y => y.dispose())); this.W = 0 }
  end() { this.rest(); this.r.dispose() }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.qs, this.quadCam) }
  render() {
    const r = this.r, c = this.cam; c.updateMatrixWorld(); this.scene.updateMatrixWorld(true); this.skyM.uniforms.uIV.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse); r.info.reset(); this.clouds.render(this.skyM.uniforms.uIV.value)
    c.layers.set(0); r.setRenderTarget(this.A); r.clear(true, true, false); r.render(this.scene, c)
    this.u.uScene.value = this.A.texture; let base = this.A; if (this.D && this.focus) { const q = this.dofM.uniforms; q.a.value = this.A.texture; q.d.value = this.A.depthTexture; q.t.value.set(1 / this.W, 1 / this.H); q.uF.value = this.focus; q.uK.value = .11 * this.H / 2 / Math.tan(c.fov * Math.PI / 360); q.uMax.value = 5.5 * this.H / 720; this.pass(this.dofM, this.D); base = this.D }
    this.copyM.uniforms.a.value = base.texture; this.copyM.uniforms.d.value = this.A.depthTexture; r.setRenderTarget(this.B); c.layers.set(1); r.render(this.scene, c)
    let src = this.B; const d = this.downM.uniforms; for (let i = 0; i < 6; i++) { d.a.value = src.texture; d.t.value.set(1 / src.width, 1 / src.height); d.first.value = i ? 0 : 1; this.pass(this.downM, this.m[i][0]); src = this.m[i][0] }
    let up = this.m[5][0]; const q = this.upM.uniforms; for (let i = 4; i >= 0; i--) { q.a.value = this.m[i][0].texture; q.b.value = up.texture; q.t.value.set(1 / up.width, 1 / up.height); this.pass(this.upM, this.m[i][1]); up = this.m[i][1] }
    const f = this.finM.uniforms; f.a.value = this.B.texture; f.b.value = up.texture; f.s.value = this.m[1][0].texture; const sp = this._sp ||= new THREE.Vector3(), l = c.getWorldDirection(this._sd ||= new THREE.Vector3()).dot(this.u.uSunD.value); sp.copy(this.u.uSunD.value).multiplyScalar(500).add(c.position).project(c); f.uSunP.value.set(sp.x * .5 + .5, sp.y * .5 + .5, this.tier > 1 && l > .3 ? Math.max(0, 1 - Math.max(0, Math.hypot(sp.x, sp.y) - 1) * 1.2) : 0); this.pass(this.finM, null)
  }
}
