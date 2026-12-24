// Everything the visitor flies through: the city egg in the middle, ten world eggs around it, the 3D wordmark, traffic.
import * as THREE from './three.module.min.js'
import { COMMON } from './glsl.js'
import { Stage } from './stage.js'
import { Egg, metal, R } from './egg.js'
import { loadWorld } from './world.js'
import { Splats } from './splats.js'
export const WORLDS = [
  { id: 'hub-plaza', bin: 'hub', style: 5, tint: '#eef7ff', line: '#ffe2a0', pal: 'dusk' },
  { id: 'private-room', bin: 'room', style: 1, tint: '#e6e9ee', line: '#ffffff', pal: 'morning' },
  { id: 'desert', bin: 'desert', style: 1, tint: '#ffe0c0', line: '#ffcf8a', pal: 'desert' },
  { id: 'city-of-brass', bin: 'brass', style: 0, tint: '#fff0cc', line: '#ffcb55', pal: 'brass' },
  { id: 'dealership', bin: 'dealer', style: 5, tint: '#dfe6ec', line: '#e8f4ff', pal: 'golden' },
  { id: 'fashion-district', bin: 'fashion', style: 1, tint: '#ffdfe6', line: '#fff0f2', pal: 'rose' },
  { id: 'streamer-studio', bin: 'studio', style: 4, tint: '#ffd9d6', line: '#ffb09a', pal: 'stage' },
  { id: 'christmas-snow-globe', bin: 'snow', style: 0, tint: '#eaf6ff', line: '#ffffff', pal: 'snow' },
  { id: 'library', bin: 'library', style: 3, tint: '#d9f2df', line: '#ffdf8a', pal: 'forest' },
  { id: 'museum', bin: 'museum', style: 2, tint: '#dcebf8', line: '#d8f3ff', pal: 'pearl' },
  // the seven that come later: they load only when the ring or their own page shows them
  { id: 'oak-forest', bin: 'forest', style: 3, tint: '#dff2d4', line: '#d8f0a0', pal: 'forest' },
  { id: 'shooting-range', bin: 'range', style: 5, tint: '#d8e8f0', line: '#a8e4ff', pal: 'noon' },
  { id: 'garden', bin: 'garden', style: 1, tint: '#ffe4f0', line: '#ffc4de', pal: 'morning' },
  { id: 'new-years-countdown', bin: 'newyear', style: 4, tint: '#dcdcff', line: '#ffd880', pal: 'party' },
  { id: 'aurora-glass', bin: 'aurora', style: 2, tint: '#d4fff2', line: '#a8ffe6', pal: 'aurora' },
  { id: 'sky-falls', bin: 'falls', style: 0, tint: '#ffeed4', line: '#ffe0a0', pal: 'golden' },
  { id: 'the-atelier', bin: 'atelier', style: 0, tint: '#d4f4ea', line: '#ffcf60', pal: 'brass' },
]
export const FIRST = 10, N = WORLDS.length
const HERO = [[-31, 15, -16, .5], [31, -6, 6, .42], [41, 17, -34, .62], [-47, -4, -40, .66], [-22, -13, 16, .3], [18, 26, -72, .7], [-84, 25, -100, .95], [78, 6, -92, .95], [22, -16, 20, .2], [-12, 30, -90, .6]]
const RING = 64, SC = .62, lerp = (a, b, k) => a + (b - a) * k, ease = (r, dt) => 1 - Math.exp(-r * dt)
export class Universe {
  constructor(canvas, tier) {
    this.tier = tier; this.stage = new Stage(canvas, tier); this.scene = this.stage.scene; this.t = 0; this.pointer = { x: 0, y: 0, sx: 0, sy: 0 }; this.ptrs = 0
    this.want = { pal: 'dusk', focus: -1, d: 68, pitch: .075, yaw: 0, ty: 2.7, open: 0, day: 0, ring: 1, rr: 64, con: 1, word: 1, shift: 0, shiftY: 0, spin: .06, splat: 0, grow: 1.6, fov: 30, ringA: null, labels: 0, bloom: .11 }
    this.cur = { d: 130, pitch: .4, yaw: -1.2, ty: 2.2, rr: 64, con: 1, x: 0, y: 0, z: 0, k: 1, ring: 1, word: 0, shift: 0, shiftY: 0, splat: 0, fov: 30, ringA: 0, bloom: .11 }; this.ringV = 0; this.free = { yaw: 0, pitch: 0 }
  }
  async init(onStep) {
    const marks = await (await fetch(new URL('../data/marks.json', import.meta.url))).json(); onStep?.(.1)
    const toShape = c => { const s = new THREE.Shape(c.o.map(p => new THREE.Vector2(...p))); s.holes = c.h.map(h => new THREE.Path(h.map(p => new THREE.Vector2(...p)))); return s }
    const star = new THREE.ExtrudeGeometry(marks.star.map(toShape), { depth: .22, bevelEnabled: true, bevelThickness: .1, bevelSize: .07, bevelSegments: 4 }).center(); this.starGeo = star
    const u = this.stage.u, hi = this.tier > 1
    this.city = new Egg(u, { style: 0, tint: '#eef8ff', line: '#fff0c4', star, high: hi, name: 'city', sun: true }); this.scene.add(this.city.root)
    const word = new THREE.ExtrudeGeometry(marks.word.map(toShape), { depth: .16, bevelEnabled: true, bevelThickness: .05, bevelSize: .028, bevelSegments: hi ? 4 : 2 }); word.translate(0, 0, -.08); word.computeBoundingBox(); const wb = word.boundingBox; this.wordM = metal(u, '#ffa60a', .10); this.wordM.uniforms.uEmit.value = .44; this.wordM.uniforms.uMidY.value = (wb.min.y + wb.max.y) / 2; this.wordM.uniforms.uPil.value = 1.1 / (wb.max.y - wb.min.y); this.wordM.uniforms.uBev.value = 1; this.word = new THREE.Mesh(word, this.wordM); this.word.frustumCulled = false; this.wordG = new THREE.Group(); this.wordG.add(this.word); this.scene.add(this.wordG)
    this.ring = new THREE.Group(); this.scene.add(this.ring); this.eggs = WORLDS.map((w, i) => { const e = new Egg(u, { ...w, star, high: hi, scale: SC, name: w.id }); const a = i / WORLDS.length * Math.PI * 2; e.base = new THREE.Vector3(Math.sin(a) * RING, 0, Math.cos(a) * RING); e.a = a; e.root.position.copy(e.base); this.ring.add(e.root); e.angle = i; e.s.day = i % 2 ? 1 : .15; return e })
    const dm = this.noShadow = new THREE.WebGLRenderTarget(2, 2, { depthTexture: new THREE.DepthTexture(2, 2, THREE.UnsignedIntType) }); dm.depthTexture.compareFunction = THREE.LessEqualCompare; this.stage.r.setRenderTarget(dm); this.stage.r.clear(); this.stage.r.setRenderTarget(null)
    const w = await loadWorld('city'); onStep?.(.6); this.give(this.city, w); this.plots = w.head.plots; this.buildTraffic(w.head); this.splats = new Splats(u, w, this.tier); this.city.holder.add(this.splats.mesh); onStep?.(1)
  }
  // the egg on the design page: the city's own shell takes the colours and the cut that are picked
  dress(o) { const e = this.city, g = e.glassU, t = this.design = o || null, h = this.plain ||= { tint: g.uTint.value.clone(), line: g.uLine.value.clone(), style: g.uStyle.value, etch: 1, metal: e.gold.uniforms.uCol.value.clone() }; const C = v => new THREE.Color(v); this.goal = t ? { tint: C(t.tint), line: C(t.line), style: t.style, etch: t.etch, metal: C(t.metal) } : h; if (this.goal.style !== g.uStyle.value) this.cut = 0 }
  dressing(dt) { const q = this.goal; if (!q) return; const g = this.city.glassU, k = ease(3.4, dt); g.uTint.value.lerp(q.tint, k); g.uDeep.value += ((this.design ? 5.5 : 1) - g.uDeep.value) * k; g.uLine.value.lerp(q.line, k); this.city.gold.uniforms.uCol.value.lerp(q.metal, k); if (this.cut != null) { this.cut += dt * 2.6; g.uEtch.value = q.etch * Math.abs(1 - Math.min(2, this.cut)); if (this.cut >= 1) g.uStyle.value = q.style; if (this.cut >= 2) this.cut = null } else g.uEtch.value += (q.etch - g.uEtch.value) * k }
  give(e, w) { e.setWorld(w); e.wm.uniforms.uSh.value = this.noShadow.depthTexture; if (this.tier > 1) e.bakeShadow(this.stage.r, e === this.city ? (this.tier > 2 ? 2048 : 1536) : 1024) }
  loadRest() { // near the camera first
    return WORLDS.slice(0, FIRST).reduce((p, w, i) => p.then(() => loadWorld(w.bin)).then(d => { const e = this.eggs[i]; if (e.world) return; this.give(e, d); e.s.grow = 0 }).catch(() => {}), Promise.resolve()) }
  async need(i) { const e = this.eggs[i]; if (e && !e.world) { const d = await loadWorld(WORLDS[i].bin).catch(() => null); if (d && !e.world) { this.give(e, d); e.s.grow = 0 } } }
  buildTraffic(h) {
    const g = new THREE.BufferGeometry(), P = [], N = [], T = [], I = []; const box = (x, y, z, w, hh, d, t, tp = 1) => { const v = [[-1, 0], [1, 0], [1, 1], [-1, 1]]; const f = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0], [0, 1, 0]]; for (const n of f) { const o = P.length / 3; for (const [a, b] of v) { let q; if (n[1]) q = [a * w / 2 * tp, hh, (b * 2 - 1) * -d / 2 * tp]; else { const s = b ? tp : 1; q = n[2] ? [a * n[2] * w / 2 * s, b * hh, n[2] * d / 2 * s] : [n[0] * w / 2 * s, b * hh, -a * n[0] * d / 2 * s] } P.push(x + q[0], y + q[1], z + q[2]); N.push(...n); T.push(t) } I.push(o, o + 1, o + 2, o, o + 2, o + 3) } }
    const loft = (R, na, t) => { const o = P.length / 3, S = (v, e) => Math.sign(v) * Math.abs(v) ** e; for (const [z, w, y0, h] of R) for (let k = 0; k <= na; k++) { const a = (k / na - .5) * Math.PI; P.push(S(Math.sin(a), .55) * w, y0 + h * Math.abs(Math.cos(a)) ** .55, z); N.push(0, 0, 0); T.push(t) } const W = na + 1, u = new THREE.Vector3(), v = new THREE.Vector3(), q = i => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]; for (let r = 0; r < R.length - 1; r++) for (let k = 0; k < na; k++) { const a = o + r * W + k, f = [a, a + W, a + 1, a + 1, a + W, a + W + 1]; I.push(...f); const A = q(a), B = q(a + 1), C = q(a + W), D = q(a + W + 1); u.set(D[0] - A[0], D[1] - A[1], D[2] - A[2]); v.set(C[0] - B[0], C[1] - B[1], C[2] - B[2]); u.cross(v).normalize(); for (const i of [a, a + 1, a + W, a + W + 1]) { N[i * 3] -= u.x; N[i * 3 + 1] -= u.y; N[i * 3 + 2] -= u.z } } }
    loft([[.128, .002, .02, .005], [.126, .040, .012, .022], [.10, .049, .012, .032], [.04, .049, .012, .036], [-.05, .048, .012, .040], [-.10, .050, .012, .041], [-.124, .044, .012, .036], [-.127, .002, .02, .01]], 8, 0); loft([[.055, .036, .044, .002], [.012, .037, .044, .032], [-.04, .036, .046, .035], [-.075, .035, .048, .024], [-.108, .034, .050, .001]], 6, 1); for (const z of [.078, -.076]) for (const sx of [-1, 1]) for (let k = 0; k < 10; k++) { const o = P.length / 3, a = k / 10 * 6.2832, b = (k + 1) / 10 * 6.2832; P.push(sx * .052, .02, z, sx * .052, .02 + Math.sin(a) * .02, z + Math.cos(a) * .02, sx * .052, .02 + Math.sin(b) * .02, z + Math.cos(b) * .02); for (let j = 0; j < 3; j++) { N.push(sx, 0, 0); T.push(1) } sx > 0 ? I.push(o, o + 2, o + 1) : I.push(o, o + 1, o + 2); if (sx > 0) I.push(o, o + 1, o + 2) } box(-.034, .03, .125, .022, .014, .006, 2); box(.034, .03, .125, .022, .014, .006, 2); box(-.036, .034, -.126, .022, .01, .006, 3); box(.036, .034, -.126, .022, .01, .006, 3)
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); g.setIndex(I)
    this.carU = { uDay: { value: 0 } }; const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...this.stage.u, ...this.carU }, vertexShader: `${COMMON}
attribute float aT; varying float vT; varying vec3 vN,vW,vC; void main(){ vT=aT; vC=instanceColor; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `${COMMON}
varying float vT; varying vec3 vN,vW,vC; uniform float uDay; void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vN); vec3 c=vT>.5?vec3(.02):vC; float F=.06+.9*pow(1.-max(0.,dot(n,V)),4.); c=c*mix(vec3(.12),vec3(1.1),uDay)*(.4+.6*max(0.,n.y))+env(reflect(-V,n),.05)*F*(.4+.6*uDay); if(vT>1.5) c=vT>2.5?vec3(4.,.12,.05)*mix(1.4,.5,uDay):vec3(4.,3.6,2.8)*mix(1.6,.4,uDay); gl_FragColor=vec4(c,1.); }` })
    const lanes = h.lanes.map(l => ({ ...l, len: Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]) })), n = this.tier > 1 ? 84 : 44; const im = new THREE.InstancedMesh(g, m, n + 6), cols = ['#d8dde0', '#1b1f24', '#b3221c', '#d99a1c', '#224a7a', '#f4f2ea', '#53606a', '#1e5a46'], c = new THREE.Color(); im.frustumCulled = false; const tot = lanes.reduce((s, l) => s + l.len, 0); this.cars = []; for (let i = 0; i < n; i++) { let q = (i + .5) / n * tot, k = 0; while (q > lanes[k].len) q -= lanes[k++].len; this.cars.push({ l: lanes[k], s: q, v: .5 + k * .37 % .3 }); im.setColorAt(i, c.set(cols[(i * 5) % 8])) }
    for (let i = 0; i < 6; i++) im.setColorAt(n + i, c.set('#eef3f6')); this.rail = h.rail; this.im = im; this.city.holder.add(im)
  }
  moveTraffic(dt) { const M = this._m ||= new THREE.Matrix4(), q = this._q ||= new THREE.Quaternion(), p = this._p ||= new THREE.Vector3(), s = this._s ||= new THREE.Vector3(1, 1, 1), Y = this._y ||= new THREE.Vector3(0, 1, 0); this.cars.forEach((c, i) => { c.s = (c.s + dt * c.v) % c.l.len; const k = c.s / c.l.len, e = Math.min(1, Math.min(k, 1 - k) * 14), a = c.l.a, b = c.l.b; p.set(a[0] + (b[0] - a[0]) * k, c.l.y, a[1] + (b[1] - a[1]) * k); q.setFromAxisAngle(Y, Math.atan2(b[0] - a[0], b[1] - a[1])); s.setScalar(e); this.im.setMatrixAt(i, M.compose(p, q, s)) })
    const r = this.rail; for (let i = 0; i < 6; i++) { const a = -this.t * .09 - i * .031; p.set(Math.cos(a) * r.r, r.y + .0 + r.amp * Math.sin(a * r.f) - .03, Math.sin(a) * r.r); q.setFromAxisAngle(Y, -a + Math.PI); s.set(1.25, 1.7, 1.05); this.im.setMatrixAt(this.cars.length + i, M.compose(p, q, s)) } this.im.instanceMatrix.needsUpdate = true }
  spinTo(i) { const base = -i / N * Math.PI * 2; const c = this.cur.ringA; return base + Math.round((c - base) / (Math.PI * 2)) * Math.PI * 2 }
  front() { let b = 0, m = -2; for (let i = 0; i < N; i++) { const c = Math.cos(this.eggs[i].a + this.cur.ringA); if (c > m) { m = c; b = i } } return b }
  step(dt) {
    const w = this.want, c = this.cur, st = this.stage, cam = st.cam; this.t += dt; st.u.uTime.value = this.t; const asp = cam.aspect, slow = ease(1.9, dt), k3 = ease(3.2, dt); st.setPalette(w.pal, ease(1.5, dt)); this.dressing(dt); st.ink += (st.inkTarget - st.ink) * k3
    if (w.focus >= 0) w.ringA = this.spinTo(w.focus)
    if (w.ringA != null) { c.ringA += (w.ringA - c.ringA) * slow; this.ringV = 0 } else { c.ringA += (this.ringV + .025 * (w.ringAuto ?? 1)) * dt; this.ringV *= Math.exp(-1.6 * dt) }
    const P = this.pointer; P.sx += (P.x - P.sx) * k3; P.sy += (P.y - P.sy) * k3; const fy = w.focus >= 0 ? 0 : 0
    for (const n of ['pitch', 'yaw', 'ring', 'word', 'shift', 'shiftY', 'splat', 'fov', 'ty', 'bloom', 'rr', 'con']) c[n] += ((n === 'splat' && !this.splats?.sorted ? 0 : w[n]) - c[n]) * slow
    if (!w.orbit) { this.free.yaw *= 1 - slow; this.free.pitch *= 1 - slow }
    const tz = w.focus >= 0 || w.center === 'ring' ? c.rr : 0, tk = w.focus >= 0 ? SC : 1; c.z += (tz - c.z) * slow; c.k += (tk - c.k) * slow; const nar = asp < 1 ? Math.pow(1 / asp, w.fit ?? .72) : asp < 1.35 ? 1.12 : 1; c.d += (w.d * nar - c.d) * slow
    const at = w.at || [0, 0]; const near = w.focus >= 0 ? this.eggs[w.focus] : null, turn = near ? near.angle + c.ringA : this.city.angle, big = near ? SC : 1; c.ax = lerp(c.ax ?? 0, at[0], slow); c.az = lerp(c.az ?? 0, at[1], slow); const ca = Math.cos(turn) * big, sa = Math.sin(turn) * big, ox = c.ax * ca + c.az * sa, oz = -c.ax * sa + c.az * ca; const pitch = c.pitch + this.free.pitch + P.sy * .035, yaw = c.yaw + this.free.yaw + P.sx * .06, d = c.d * c.k, ty = c.ty * c.k; cam.position.set(ox + Math.sin(yaw) * Math.cos(pitch) * d, ty + Math.sin(pitch) * d, c.z + oz + Math.cos(yaw) * Math.cos(pitch) * d); if (cam.position.y < -17) cam.position.y = -17; cam.lookAt(ox, ty, c.z + oz); cam.fov = c.fov; st.focus = w.center === 'ring' ? 0 : d; const sx = asp < 1 ? 0 : c.shift, sy = asp < 1 ? (w.shiftYm ?? .0) : c.shiftY; cam.setViewOffset(1000 * asp, 1000, -sx * 1000 * asp, sy * 1000, 1000 * asp, 1000)
    this.ring.rotation.y = c.ringA; this.ring.scale.setScalar(1); const rv = c.ring
    this.eggs.forEach((e, i) => { const f = w.focus === i, a = e.a + c.ringA, near = Math.cos(a); const later = i >= FIRST, h = HERO[i] || [0, 0, 0, 0], cn = c.con, hx = h[0] * Math.min(1, Math.max(.42, asp / 1.7)), cs = Math.cos(c.ringA), sn = Math.sin(c.ringA); const bx = e.base.x * c.rr / RING, bz = e.base.z * c.rr / RING, hz = h[2]; e.wv = lerp(e.wv ?? 0, f ? 0 : (w.wave ?? 7), slow); // hero places are fixed in the sky, so undo the ring's turn
      e.root.position.set(lerp(bx, hx * cs - hz * sn, cn), Math.sin(this.t * .35 + i * 1.7) * 1.1 * (f ? .25 : 1) + lerp(Math.sin(i * 2.4) * e.wv, h[1], cn), lerp(bz, hx * sn + hz * cs, cn)); const s = e.s; s.open += ((f ? w.open : 0) - s.open) * ease(1.7, dt); s.day += ((f ? w.day : w.center === 'ring' ? .5 + .5 * Math.sin(i * 1.9) : .3) - s.day) * slow; s.grow += (1.65 - s.grow) * ease(.9, dt); e.bk = lerp(e.bk ?? 1, w.center === 'ring' ? Math.min(1, Math.max(0, (near + .985) / .12)) : 1, k3); const v = (f ? 1 : rv * e.bk) * (later && !f ? Math.max(0, 1 - cn * 1.6) : 1); e.root.visible = v > .02; const k9 = lerp(SC, h[3], cn) * (.001 + .999 * Math.min(1, v)); e.root.scale.setScalar(k9); e.scale = k9; if (f && w.sway != null) { const g = w.sway + Math.sin(this.t * .16) * (w.hold ? .06 : .35), q = g + Math.round((e.angle - g) / 6.28318) * 6.28318; e.angle += (q - c.ringA - e.angle + Math.round((e.angle + c.ringA - q) / 6.28318) * 6.28318) * slow } else e.angle += dt * (f ? w.spin : .12); if (f) e.angle += this.drag || 0; e.opening = f && w.open > .1; e.tick(dt, this.t, yaw - c.ringA) })
    const e = this.city, s = e.s, f = w.focus < 0; s.open += ((f ? w.open : 0) - s.open) * ease(1.5, dt); s.day += ((f ? w.day : .15) - s.day) * slow; s.grow += (w.grow - s.grow) * ease(1.1, dt); if (w.lock != null) { const q = w.lock + Math.round((e.angle - w.lock) / 6.28318) * 6.28318; e.angle += (q - e.angle) * slow } else e.angle += dt * w.spin + (f ? this.drag || 0 : 0); this.drag = 0; c.away = lerp(c.away ?? 0, w.center === 'ring' ? +!!w.away : f ? 0 : 1, slow); e.root.position.set(c.away * 66, Math.sin(this.t * .5) * .25 * (w.d > 30 ? 1 : 0) + c.away * 17, c.away * -46); e.opening = f && w.open > .1; e.tick(dt, this.t, yaw)
    e.main.visible = c.splat < .985; for (const p of e.parts) p.mesh.visible = c.splat < .3; if (this.im) { this.im.visible = c.splat < .3; this.carU.uDay.value = s.day; this.moveTraffic(dt) } this.splats?.update(c.splat, s.day, cam, e.holder, this, dt)
    const vis = 2 * Math.tan(c.fov * Math.PI / 360) * (68 * nar + 19) * asp, ws = Math.min(7.4, vis * .9 / 10); this.wordG.visible = c.word > .01; this.wordG.position.set(0, asp < 1 ? 13 : 4.6, -19); this.wordG.scale.setScalar(ws * (.6 + .4 * c.word)); this.word.position.y = (1 - c.word) * -7; this.word.rotation.y = P.sx * .1; this.word.rotation.x = -P.sy * .06 + (1 - c.word) * -1.2
    st.finM.uniforms.uBloom.value = c.bloom
  }
  project(x, y, z, egg = this.city) { const v = (this._v ||= new THREE.Vector3()).set(x, y, z); egg.holder.localToWorld(v); const q = v.clone().project(this.stage.cam); return { x: q.x * .5 + .5, y: .5 - q.y * .5, z: q.z, d: v.distanceTo(this.stage.cam.position) } }
  render() { this.stage.render() }
}
export { R }
export const V3 = THREE.Vector3
