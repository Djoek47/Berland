// Loads a baked world and draws it in one material: baked sky, bounce and night light, live sun shadow, windows, shops, water.
import * as THREE from './three.module.min.js'
import { COMMON, PACK } from './glsl.js'
import { unpack } from './unpack.js'
export { PACK }
// Two helpers unpack side by side. Nothing is kept here: a world lives as long as its egg wears it, and a second visit reads it from the browser's own cache.
const hands = [], jobs = new Map(); let seq = 0, alone = typeof Worker === 'undefined'
function hand() {
  if (alone) return null; if (hands.length < 2) try { const w = new Worker(new URL('./unpack.js', import.meta.url), { type: 'module' }); w.busy = 0; w.onmessage = e => { w.ok = true; const { id, d, bad } = e.data, j = jobs.get(id); if (!j) return; jobs.delete(id); w.busy--; d ? j.yes(d) : j.no(Error(bad)) }; w.onerror = e => { e.preventDefault?.(); if (!w.ok) letGo() }; w.postMessage({}); hands.push(w) } catch { letGo(); return null }
  return hands.reduce((a, b) => b.busy < a.busy ? b : a) }
function letGo() { if (alone) return; alone = true; for (const w of hands) w.terminate(); hands.length = 0; for (const [id, j] of jobs) { jobs.delete(id); unpack(j.url).then(j.yes, j.no) } }
export async function loadWorld(name, keep) {
  const url = new URL(`../data/${name}.json?v=${PACK}`, import.meta.url).href, w = hand()
  return dress(name, await (w ? new Promise((yes, no) => { const id = ++seq; jobs.set(id, { yes, no, url }); w.busy++; w.postMessage({ id, url }); if (!w.ok) setTimeout(() => { if (!w.ok) letGo() }, 6000) }) : unpack(url)), keep)
}
function dress(name, { h, pos, nor, uv, day, night, col, idx }, keep) {
  const drop = function () { this.array = null }, B = (a, n, norm) => { const b = new THREE.BufferAttribute(a, n, norm); return keep ? b : b.onUpload(drop) } // once the graphics card has a copy, the page lets go of its own
  const A = { p: B(pos, 3, true), n: B(nor, 2, true), u: B(uv, 2, false), d: B(day, 4, true), g: B(night, 4, true), c: B(col, 4, true), i: B(idx, 1) }
  const make = (s, c) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', A.p); g.setAttribute('aN', A.n); g.setAttribute('aUv', A.u); g.setAttribute('aDay', A.d); g.setAttribute('aNight', A.g); g.setAttribute('aCol', A.c); g.setIndex(A.i); g.setDrawRange(s, c); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4); return g }
  return { name, head: h, geo: make(0, h.st), parts: (h.parts || []).map(p => ({ ...p, geo: make(p.s, p.c) })) }
}
// what every shader shares; vr marks the headset's own copies
export const plain = ({ vr, ...u }) => u, kind = s => s.vr ? { VR: '' } : {}
const VERT = /* glsl */`
${COMMON}
attribute vec2 aN,aUv; attribute vec4 aDay,aNight,aCol; uniform vec3 uMn,uSz; uniform mat4 uShM; uniform mat3 uPartN; uniform mat4 uPart; uniform float uGrow,uMir,uTwo;
varying vec3 vP,vN,vW,vDay,vNight,vC; varying vec2 vUv; varying float vSun,vM,vK; varying vec4 vSh;
void main(){
  vec3 p=uMn+position*uSz; vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); n=normalize(n);
  vM=floor(aCol.a*255.+.5); vK=aNight.a*255.; vUv=aUv/512.;
  if(vM==6.) p.xz+=vec2(sin(uTime*1.3+p.x*2.+p.y*4.),cos(uTime*1.1+p.z*2.3))*.012*smoothstep(.05,.8,p.y);
  p=(uPart*vec4(p,1.)).xyz; n=uPartN*n;
  float d=length(p.xz); float g=smoothstep(d*.075,d*.075+.3,uGrow); float gy=g*(1.+.12*sin(g*3.1416)); if(p.y>.03) p.y=.03+(p.y-.03)*gy;
  vP=p; vC=aCol.rgb*aCol.rgb; vDay=aDay.rgb*aDay.rgb*2.; vNight=aNight.rgb*aNight.rgb*3.; vSun=aDay.a;
  if(uMir>.5) p.y=-p.y; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=n; vSh=uShM*vec4(p+n*uTwo*.075,1.); /* thin sheets step off their own shadow */ gl_Position=projectionMatrix*viewMatrix*w; }`
const FRAG = /* glsl */`
${COMMON}
precision highp sampler2DShadow;
uniform sampler2DShadow uSh; uniform float uShOn,uDay,uFog,uSeed,uMir,uTwo; uniform vec3 uSunL; uniform mat3 uNM; uniform vec3 uSunCol,uAmb; uniform float uUnit; uniform float uPick; uniform vec4 uPickR;
varying vec3 vP,vN,vW,vDay,vNight,vC; varying vec2 vUv; varying float vSun,vM,vK; varying vec4 vSh;
layout(location=0) out highp vec4 oC;
// filtered window mask: 1 inside the pane
vec2 pane(vec2 uv,vec2 cell,vec2 gap){ vec2 f=fwidth(uv/cell)+1e-5,q=uv/cell; vec2 a=fract(q),e=gap*.5; vec2 m=clamp((a-e)/f+.5,0.,1.)*clamp((1.-e-a)/f+.5,0.,1.); vec2 avg=1.-gap; return mix(m,avg,smoothstep(.35,1.1,f)); }
vec3 room(vec2 uv,vec2 cell,vec3 vd,vec3 n,float deep,float seed,out float lamp){ // looks into a box behind the glass
  vec3 t=normalize(cross(vec3(0,1,0),n)); vec3 d=vec3(dot(vd,t),vd.y,-dot(vd,n)); d.z=max(d.z,.05); vec2 id=floor(uv/cell); vec2 p=fract(uv/cell)*cell; vec3 o=vec3(p,0.); vec3 inv=1./d;
  float tx=((d.x>0.?cell.x:0.)-o.x)*inv.x, ty=((d.y>0.?cell.y:0.)-o.y)*inv.y, tz=deep*inv.z; float m=min(min(tx,ty),tz); vec3 h=o+d*m; float r=h21(id+seed);
  vec3 wall=mix(vec3(.62,.5,.38),vec3(.75,.74,.7),h11(r*91.)); if(h11(r*17.)>.8) wall=vec3(.42,.2,.13); vec3 c; float fall=exp(-h.z*1.6);
  if(m==ty) c=d.y>0.? vec3(.9)*(.5+2.2*smoothstep(.05,.02,abs(abs(h.x-cell.x*.5)-cell.x*.2))) : vec3(.44,.3,.19)*(.7+.3*step(.5,fract(h.x*14.)));
  else if(m==tz){ c=wall; vec2 g=fract(vec2(h.x/cell.x*3.,h.y/cell.y*4.)); float sh=step(.12,g.y)*step(.1,g.x); vec3 pc=.5+.5*cos(6.28*(h21(floor(vec2(h.x/cell.x*3.,h.y/cell.y*4.))+r*40.)+vec3(0.,.33,.67))); c=mix(c,mix(vec3(.9,.8,.62),pc,.45),sh*.75); }
  else { c=wall*.8; float s=step(.6,fract(h.z*9.))*step(.15,h.y/cell.y); c*=1.-.35*s; }
  // a plinth with something on it
  float zq=deep*.45,tq=zq*inv.z; vec3 q=o+d*tq; if(tq<m){ float w=abs(q.x-cell.x*(.3+.4*r)); if(q.y<cell.y*.42&&w<cell.x*.12) c=vec3(.95,.86,.7)*(.5+q.y/cell.y); else if(q.y<cell.y*.78&&w<cell.x*.075*(1.+.4*sin(q.y*60.))) c=.35+.45*cos(6.28*(r*3.+vec3(0.,.33,.67))); }
  lamp=fall; return c*(.55+.9*fall); }
float shadow(){ vec3 s=vSh.xyz/vSh.w*.5+.5; if(uShOn<.5||s.x<0.||s.x>1.||s.y<0.||s.y>1.) return vSun;
#ifdef VR
  return texture(uSh,vec3(s.xy,s.z-.0014));
#endif
  float a=0.; vec2 t=1./vec2(textureSize(uSh,0)); float r=h21(gl_FragCoord.xy)*6.28; mat2 R=mat2(cos(r),sin(r),-sin(r),cos(r));
  a+=texture(uSh,vec3(s.xy+R*vec2(1.3,.4)*t,s.z-.0012)); a+=texture(uSh,vec3(s.xy+R*vec2(-.5,1.4)*t,s.z-.0012)); a+=texture(uSh,vec3(s.xy+R*vec2(-1.2,-.7)*t,s.z-.0012)); a+=texture(uSh,vec3(s.xy+R*vec2(.6,-1.3)*t,s.z-.0012)); return a*.25; }
void main(){
  int m=int(vM+.5); vec3 n=normalize(vN); if(uTwo>.5&&gl_FrontFacing==(uMir>.5)) n=-n; vec3 wn=normalize(uNM*n), V=normalize(cameraPosition-vW)*vec3(1.,uMir>.5?-1.:1.,1.), ld=transpose(uNM)*(-V); ld=normalize(ld);
  vec3 alb=vC, emit=vec3(0.), refl=vec3(0.); float spec=0., rough=.5, metal=0.; float nite=1.-uDay;
  if(m==1){ float style=floor(vK+.5); vec2 cell,gap; vec3 glassC=vec3(.16,.23,.27);
    if(style<.5){cell=vec2(.115,.19);gap=vec2(.1,.13);} else if(style<1.5){cell=vec2(.17,.2);gap=vec2(.42,.42);} else if(style<2.5){cell=vec2(.6,.2);gap=vec2(.02,.42);} else if(style<3.5){cell=vec2(.09,.4);gap=vec2(.34,.1);} else {cell=vec2(.235,.2);gap=vec2(.34,.36);}
    vec2 w=pane(vUv,cell,gap); float pn=w.x*w.y; vec2 id=floor(vUv/cell); float far=smoothstep(.25,1.,max(fwidth(vUv.x)/cell.x,fwidth(vUv.y)/cell.y)); float r=h21(id+floor(vP.xz*.7)*3.1+uSeed); float lit=mix(step(.60,r),.34,far);
    float lp; vec3 rm=far>.95?vec3(.6,.45,.3):room(vUv,cell,ld,n,.22,uSeed+3.,lp); vec3 warm=mix(vec3(1.,.52,.2),vec3(1.,.76,.48),h11(r*7.)); if(r>.965) warm=vec3(.5,.8,1.);
    float F=.06+.94*pow(1.-max(0.,dot(V,wn)),5.); vec3 rd=reflect(-V,wn); float wob=(h21(id*1.7)-.5)*.05; rd=normalize(rd+vec3(wob,wob*.6,-wob)*(1.-far)); refl+=env(rd,.03)*mix(.32,1.,F)*pn*(.25+.75*uDay)*(style<.5?1.25:.8);
    emit+=rm*warm*lit*pn*mix(.05,1.9,nite); alb=mix(vC,glassC*.35,pn); }
  else if(m==7){ vec2 cell=vec2(.42,.33); vec2 w=pane(vUv+vec2(.0,.0),vec2(.42,.33),vec2(.07,.16)); vec2 w2=pane(vUv,vec2(.14,.33),vec2(.06,0.)); float pn=w.x*w.y*mix(1.,w2.x,.7); float lp; vec3 rm=room(vUv,cell,ld,n,.55,floor(vK+.5)+uSeed,lp); float F=.05+.95*pow(1.-max(0.,dot(V,wn)),5.);
    emit+=rm*vec3(1.,.79,.54)*pn*mix(.62,2.3,nite); refl+=env(reflect(-V,wn),.02)*mix(.12,1.,F)*pn*(.3+.7*uDay); alb=mix(vC*.7,vec3(.02),pn); }
  else if(m==14){ float F=.05+.95*pow(1.-max(0.,dot(V,wn)),5.); refl+=env(reflect(-V,wn),.05)*mix(.16,1.,F)*(.3+.7*uDay); emit+=vec3(1.,.66,.30)*(.75+.5*h21(floor(vP.xz*3.)+floor(vP.y*5.)))*mix(.06,2.7,nite); } // windows that read as words
  else if(m==2){ float F=.08+.92*pow(1.-max(0.,dot(V,wn)),4.); refl+=env(reflect(-V,wn),.02)*(.35+F); alb=vC*.25; }
  else if(m==3){ metal=1.; rough=vK/255.*.8+.12; }
  else if(m==4){ vec2 q=vP.xz*3.; float t=uTime*.35; vec2 g=vec2(vn(q+t)-vn(q+vec2(.12,0.)+t)+.5*(vn(q*2.7-t*1.4)-vn(q*2.7+vec2(.12,0.)-t*1.4)),vn(q+t)-vn(q+vec2(0.,.12)+t)+.5*(vn(q*2.7-t*1.4)-vn(q*2.7+vec2(0.,.12)-t*1.4))); vec3 wn2=normalize(wn+uNM*vec3(g.x,0.,g.y)*.55); float F=.03+.97*pow(1.-max(0.,dot(V,wn2)),5.); refl+=env(reflect(-V,wn2),.03)*F*1.1; alb=vC*(.7+.3*vn(vP.xz*2.)); float gl=max(0.,dot(reflect(-V,wn2),uNM*uSunL)); refl+=vec3(1.,.86,.62)*(pow(gl,260.)*9.+pow(gl,24.)*.35)*uDay; }
  else if(m==5){ emit+=vC*vK/16.*mix(.55,1.35,nite); alb=vC*.4; }
  else if(m==6){ vec3 an=abs(n); an/=an.x+an.y+an.z; vec3 q=vP*62.; vec3 q2=vP*19.; 
#ifdef VR
    float nr=1.-smoothstep(3.,14.,length(cameraPosition-vW)/uUnit); if(nr<.02){ alb*=(.72+.6*vn(q2.xz+3.))*mix(1.,1.,nr); } else {
#else
    float nr=1.-smoothstep(6.,40.,length(cameraPosition-vW)); {
#endif
    float h=vn(q.yz)*an.x+vn(q.zx)*an.y+vn(q.xy)*an.z, h2=vn(q2.yz+3.)*an.x+vn(q2.zx+3.)*an.y+vn(q2.xy+3.)*an.z; alb*=(.72+.6*h2)*mix(1.,.62+.76*h,nr); n=normalize(n+(vec3(vn(q.xy+9.),vn(q.yz+5.),vn(q.zx+2.))-.5)*.75*nr); }
    float tr=vn(vP.xz*1.7+4.), bk=pow(max(0.,dot(-V,uNM*uSunL)),3.); alb*=mix(vec3(.80,.92,.86),vec3(1.34,1.16,.72),tr)*(1.+.35*max(0.,n.y)); emit+=vC*vec3(1.25,1.15,.35)*(bk*1.1+.10)*uDay*clamp(dot(vDay,vec3(.6)),0.,1.); }
  else if(m==8){ float dl; if(vK<.5){ dl=min(abs(-vUv.y+3.451),abs(-vUv.y-3.511)); } else dl=min(min(abs(vUv.x+3.158),abs(vUv.x-3.27)),abs(vUv.x-2.86)); float along=vK<.5?vUv.x:vUv.y; float a=fwidth(dl); float ln=smoothstep(.012+a,.012,dl)*step(.45,fract(along*2.2)); float ed=smoothstep(.01+a,.01,abs(dl-.36)); alb*=.75+.35*vn(vUv*14.); alb=mix(alb,vec3(.85,.72,.4),max(ln,ed*.6)*step(0.,.5)); rough=.35; float F=.03+.6*pow(1.-max(0.,dot(V,wn)),5.); refl+=env(reflect(-V,wn),.4)*F*.5; }
  else if(m==13){ vec2 c=vK<.5?vec2(.16):vec2(.055,.028); vec2 q=vUv/c; if(vK>.5) q.x+=.5*mod(floor(q.y),2.); vec2 f=fwidth(q),a=abs(fract(q)-.5); float ln=max(smoothstep(.5-.06-f.x,.5,a.x),smoothstep(.5-.06-f.y,.5,a.y))*(1.-smoothstep(.3,1.,max(f.x,f.y))); alb*=(.86+.28*h21(floor(q)))*(1.-.35*ln); }
  else if(m==9){ float q=vn(vP.xz*9.)*.6+vn(vP.xz*31.)*.4, pt=vn(vP.xz*.9+7.), bl=vn(vP.xz*vec2(120.,150.)); float nr=1.-smoothstep(8.,34.,length(cameraPosition-vW)); alb*=(.7+.6*q)*mix(1.,.62+.76*bl,nr)*mix(vec3(.82,.95,.80),vec3(1.22,1.10,.78),pt); }
  else if(m==10){ alb*=.82+.36*vn(vP.xz*6.+vP.y*7.); }
  else if(m==11){ float rp=sin((vP.x*.8+vP.z+vn(vP.xz*1.4)*1.6)*24.); float f=fwidth(vP.x)*24.; alb*=1.+.07*rp*(1.-smoothstep(.5,2.,f)); }
  else if(m==12){ alb*=.96+.06*vn(vP.xz*30.); refl+=vec3(1.)*pow(h21(floor(vP.xz*140.)),180.)*2.*uDay; }
  if(m==0||m==12||m==10){ vec3 aw=abs(n); float wl=1.-aw.y, g1=vn(vec2(vP.x+vP.z,vP.y)*vec2(7.,2.2))*wl+vn(vP.xz*3.)*(1.-wl), g2=vn(vec2(vP.x*1.3-vP.z,vP.y*.6)*26.); alb*=mix(1.,.80+.26*g1+.16*g2,.85); alb*=mix(1.,.80,wl*(1.-smoothstep(.02,.45,vP.y))*step(-.05,vP.y)); }
  float nl=dot(n,uSunL), sh=nl>0.?shadow():0.; if(m==6) nl=nl*.65+.35;
  vec3 dayL=vDay*uAmb+uSunCol*max(0.,nl)*sh, niL=vNight*1.35+uMid*.13*(.4+.6*max(0.,n.y))+uSunC*.05*max(0.,nl)*vSun+uHor*.30*pow(max(0.,1.-abs(n.y)),2.)*max(0.,dot(wn,normalize(vec3(uSunD.x,0.,uSunD.z))))+step(n.y,-.05)*step(vP.y,-.1)*(uHor*.22+uMid*.12);
  alb*=1.-.20*smoothstep(.45,.95,dot(alb,vec3(.3,.6,.1)))*uDay; // white stone keeps its shape in full sun
  vec3 L=mix(niL,dayL,uDay);
  vec3 col;
  if(metal>.5){ vec3 rf=reflect(-V,wn); float ao=clamp(dot(vDay,vec3(.4))+.25,0.,1.); vec3 f0=vC; col=(env(rf,rough)*mix(f0,vec3(1.),pow(1.-max(0.,dot(V,wn)),5.)))*ao*(.35+.65*uDay+.3*nite)+f0*L*.35+f0*vNight*nite; }
  else col=alb*L+emit+refl*mix(1.,clamp(dot(vDay,vec3(.5))+.2,0.,1.),.8);
#ifndef VR
  if(metal<.5&&m!=4&&m!=1&&m!=7&&m!=5){ float F=.03+.5*pow(1.-max(0.,dot(V,wn)),5.); col+=env(reflect(-V,wn),.62)*F*clamp(dot(vDay,vec3(.55)),0.,1.)*(.25+.75*uDay)*.8; }
#endif
  if(uPick>0.){ vec2 q=abs(vP.xz-uPickR.xy)-uPickR.zw; float d=max(q.x,q.y); float k=smoothstep(.02,-.01,d)*step(.02,vP.y)*uPick; col=mix(col,col*.55+vec3(1.,.62,.08)*(1.1+.35*sin(uTime*3.)),k*.75); }
  if(uMir>.5) col=col*vec3(.30,.33,.37)+vec3(.002,.004,.008);
  
#ifdef VR
  float dist=length(cameraPosition-vW)/uUnit;
#else
  float dist=length(cameraPosition-vW);
#endif
  col=mix(col,mix(uHor,uMid,.35),(1.-exp(-dist*uFog))*.6);
#ifdef VR
  col=grade(col);
#endif
  oC=vec4(col,1.); }`
export const worldShared = { uniforms: null }
export function worldMaterial(shared) {
  return new THREE.ShaderMaterial({ defines: kind(shared), glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG.replace('precision highp sampler2DShadow;', 'precision highp sampler2DShadow;'),
    uniforms: { ...plain(shared), uMn: { value: new THREE.Vector3() }, uSz: { value: new THREE.Vector3(1, 1, 1) }, uShM: { value: new THREE.Matrix4() }, uSh: { value: null }, uShOn: { value: 0 }, uDay: { value: 1 }, uFog: { value: .0012 }, uSeed: { value: 0 }, uGrow: { value: 1.5 }, uSunL: { value: new THREE.Vector3(.55, .72, .42).normalize() }, uNM: { value: new THREE.Matrix3() }, uSunCol: { value: new THREE.Color(2.2, 1.76, 1.22) }, uAmb: { value: new THREE.Color(.58, .67, .82) }, uPart: { value: new THREE.Matrix4() }, uPartN: { value: new THREE.Matrix3() }, uPick: { value: 0 }, uUnit: { value: 1 }, uMir: { value: 0 }, uTwo: { value: 0 }, uPickR: { value: new THREE.Vector4() } } })
}
