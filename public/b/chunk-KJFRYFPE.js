/* three.js r180, MIT licence, (c) 2010-2025 three.js authors; edge-adaptive upscaling after AMD FidelityFX FSR 1, MIT licence: see THIRD_PARTY.md */
import{a as Fn,b as Mt,c as Pl}from"./chunk-R4O4RBPV.js";import{a as Xd}from"./chunk-SZ63UDCK.js";var Ll=0,ga=1,Dl=2;var Vo=1,Ul=2,pi=3,Ut=0,ct=1,dt=2,ai=0,Pi=1,Nn=2,va=3,xa=4,mr=5,Li=100,Il=101,Fl=102,Nl=103,Ol=104,Wo=200,gr=201,Bl=202,zl=203,vr=204,Ti=205,Hl=206,kl=207,Xo=208,Gl=209,Vl=210,Wl=211,Xl=212,ql=213,Yl=214,qo=0,kr=1,Yo=2,Xi=3,Ko=4,Zo=5,Jo=6,jo=7,$o=0,Kl=1,Zl=2,Kt=0,Jl=1,jl=2,$l=3,Ql=4,ec=5,tc=6,ic=7;var _a=300,mi=301,bi=302,On=303,Bn=304,qi=306,Di=1e3,gi=1001,zn=1002,wt=1003,rc=1004;var Hn=1005;var st=1006,Qo=1007;var kt=1008;var At=1009,es=1010,ts=1011,Ui=1012,Yi=1013,Rt=1014,St=1015,Zt=1016,Gr=1017,Vr=1018,Ii=1020,is=35902,rs=35899,ns=1021,os=1022,vt=1023,Fi=1026,Ni=1027,Ki=1028,Wr=1029,ss=1030,Xr=1031;var qr=1033,Yr=33776,Kr=33777,Zr=33778,Jr=33779,kn=35840,Gn=35841,Vn=35842,Wn=35843,Xn=36196,qn=37492,Yn=37496,Kn=37808,Zn=37809,Jn=37810,jn=37811,$n=37812,Qn=37813,eo=37814,to=37815,io=37816,ro=37817,no=37818,oo=37819,so=37820,ao=37821,lo=36492,co=36494,uo=36495,ho=36283,fo=36284,po=36285,mo=36286;var nc=3200,oc=3201;var sc=0,ac=1,li="",Gt="srgb",ti="srgb-linear",xr="linear",tt="srgb";var _r=7680;var ya=519,lc=512,cc=513,uc=514,Zi=515,hc=516,fc=517,dc=518,pc=519,Ma=35044,mc=35048;var Ft="300 es",Vt=2e3,yr=2001;var Jt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let o=0,s=n.length;o<s;o++)n[o].call(this,e);e.target=null}}};var Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var as=Math.PI/180,go=180/Math.PI;function ci(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[r&255]+Nt[r>>8&255]+Nt[r>>16&255]+Nt[r>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function He(r,e,t){return Math.max(e,Math.min(t,r))}function gc(r,e){return(r%e+e)%e}function ls(r,e,t){return(1-t)*r+t*e}function jr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Wt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var K=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*n+e.x,this.y=o*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Xt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,o,s,a){let c=i[n+0],l=i[n+1],u=i[n+2],h=i[n+3],f=o[s+0],p=o[s+1],g=o[s+2],_=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*_,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let R=Math.sqrt(S),w=Math.atan2(R,d*T);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let v=a*T;if(c=c*m+f*v,l=l*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,o,s){let a=i[n],c=i[n+1],l=i[n+2],u=i[n+3],h=o[s],f=o[s+1],p=o[s+2],g=o[s+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(n/2),h=a(o/2),f=c(i/2),p=c(n/2),g=c(o/2);switch(s){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-l)*p,this._z=(s-n)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(o+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(o-l)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(s-n)/p,this._x=(o+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*a+n*l-o*c,this._y=n*u+s*c+o*a-i*l,this._z=o*u+s*l+i*c-n*a,this._w=s*u-i*a-n*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+n*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=n,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=s*h+this._w*f,this._x=i*h+this._x*f,this._y=n*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var A=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*n,this.y=o[1]*t+o[4]*i+o[7]*n,this.z=o[2]*t+o[5]*i+o[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*n+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*n+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*n+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*n-a*i),u=2*(a*t-o*n),h=2*(o*i-s*t);return this.x=t+c*l+s*h-a*u,this.y=i+c*u+a*l-o*h,this.z=n+c*h+o*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n,this.y=o[1]*t+o[5]*i+o[9]*n,this.z=o[2]*t+o[6]*i+o[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=n*c-o*a,this.y=o*s-i*c,this.z=i*a-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new A,vc=new Xt;var Le=class r{constructor(e,t,i,n,o,s,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,c,l)}set(e,t,i,n,o,s,a,c,l){let u=this.elements;return u[0]=e,u[1]=n,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],_=n[0],m=n[3],d=n[6],T=n[1],S=n[4],v=n[7],R=n[2],w=n[5],C=n[8];return o[0]=s*_+a*T+c*R,o[3]=s*m+a*S+c*w,o[6]=s*d+a*v+c*C,o[1]=l*_+u*T+h*R,o[4]=l*m+u*S+h*w,o[7]=l*d+u*v+h*C,o[2]=f*_+p*T+g*R,o[5]=f*m+p*S+g*w,o[8]=f*d+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-i*o*u+i*a*c+n*o*l-n*s*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*s-a*l,f=a*c-u*o,p=l*o-s*c,g=t*h+i*f+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(n*l-u*i)*_,e[2]=(a*i-n*s)*_,e[3]=f*_,e[4]=(u*t-n*c)*_,e[5]=(n*o-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(s*t-i*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-n*l,n*c,-n*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Le;function cs(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ji(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _c(){let r=Ji("canvas");return r.style.display="block",r}var xc={};function ji(r){r in xc||(xc[r]=!0,console.warn(r))}function yc(r,e,t){return new Promise(function(i,n){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Mc=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let r={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(n,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===tt&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===tt&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===li?xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,s){return n.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,o){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,o)},toWorkingColorSpace:function(n,o){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ti]:{primaries:e,whitePoint:i,transfer:xr,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}var je=qd();function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var $r,us=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$r===void 0&&($r=Ji("canvas")),$r.width=e.width,$r.height=e.height;let n=$r.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=$r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),o=n.data;for(let s=0;s<o.length;s++)o[s]=vi(o[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Yd=0,$i=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?o.push(Ta(n[s].image)):o.push(Ta(n[s]))}else o=Ta(n);i.url=o}return t||(e.images[this.uuid]=i),i}};function Ta(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?us.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,ba=new A,pt=class r extends Jt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=gi,n=gi,o=st,s=kt,a=vt,c=At,l=r.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ci(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case zn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case zn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pt.DEFAULT_IMAGE=null;pt.DEFAULT_MAPPING=_a;pt.DEFAULT_ANISOTROPY=1;var rt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,o,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(p+1)/2,R=(d+1)/2,w=(u+f)/4,C=(h+_)/4,D=(g+m)/4;return S>v&&S>R?S<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(S),n=w/i,o=C/i):v>R?v<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(v),i=w/n,o=D/n):R<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(R),i=C/o,n=D/o),this.set(i,n,o,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-_)/T,this.z=(f-u)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var hs=class extends Jt{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let n={width:e,height:t,depth:i.depth},o=new pt(n);this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nt=class extends hs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Sr=class extends pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends nt{constructor(e=1,t=1,i=1,n={}){super(e,t,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Qr(null,e,t,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}};var ui=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,xi):xi.fromBufferAttribute(o,s),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fs.copy(i.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}let n=e.children;for(let o=0,s=n.length;o<s;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),ds.subVectors(this.max,xo),en.subVectors(e.a,xo),tn.subVectors(e.b,xo),rn.subVectors(e.c,xo),Qi.subVectors(tn,en),er.subVectors(rn,tn),Er.subVectors(en,rn);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Er.z,Er.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Er.z,0,-Er.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Er.y,Er.x,0];return!wa(t,en,tn,rn,ds)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,en,tn,rn,ds))?!1:(ps.crossVectors(Qi,er),t=[ps.x,ps.y,ps.z],wa(t,en,tn,rn,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new A,new A,new A,new A,new A,new A,new A,new A],xi=new A,fs=new ui,en=new A,tn=new A,rn=new A,Qi=new A,er=new A,Er=new A,xo=new A,ds=new A,ps=new A,Tr=new A;function wa(r,e,t,i,n){for(let o=0,s=r.length-3;o<=s;o+=3){Tr.fromArray(r,o);let a=n.x*Math.abs(Tr.x)+n.y*Math.abs(Tr.y)+n.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=i.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Zd=new ui,_o=new A,Aa=new A,jt=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zd.setFromPoints(e).getCenter(i);let n=0;for(let o=0,s=e.length;o<s;o++)n=Math.max(n,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(_o,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(Aa)),this.expandByPoint(_o.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Bi=new A,Ra=new A,ms=new A,tr=new A,Ca=new A,gs=new A,Pa=new A,yo=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ra.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(Ra);let o=e.distanceTo(t)*.5,s=-this.direction.dot(ms),a=tr.dot(this.direction),c=-tr.dot(ms),l=tr.lengthSq(),u=Math.abs(1-s*s),h,f,p,g;if(u>0)if(h=s*c-a,f=s*a-c,g=o*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,p=h*(h+s*f+2*a)+f*(s*h+f+2*c)+l}else f=o,h=Math.max(0,-(s*f+a)),p=-h*h+f*(f+2*c)+l;else f=-o,h=Math.max(0,-(s*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-s*o+a)),f=h>0?-o:Math.min(Math.max(-o,-c),o),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+l):(h=Math.max(0,-(s*o+a)),f=h>0?o:Math.min(Math.max(-o,-c),o),p=-h*h+f*(f+2*c)+l);else f=s>0?-o:o,h=Math.max(0,-(s*f+a)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Ra).addScaledVector(ms,f),p}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),n=Bi.dot(Bi)-i*i,o=e.radius*e.radius;if(n>o)return null;let s=Math.sqrt(o-n),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,o,s,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,n=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,n=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||o>n||((o>i||isNaN(i))&&(i=o),(s<n||isNaN(n))&&(n=s),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,n,o){Ca.subVectors(t,e),gs.subVectors(i,e),Pa.crossVectors(Ca,gs);let s=this.direction.dot(Pa),a;if(s>0){if(n)return null;a=1}else if(s<0)a=-1,s=-s;else return null;tr.subVectors(this.origin,e);let c=a*this.direction.dot(gs.crossVectors(tr,gs));if(c<0)return null;let l=a*this.direction.dot(Ca.cross(tr));if(l<0||c+l>s)return null;let u=-a*tr.dot(Pa);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ue=class r{constructor(e,t,i,n,o,s,a,c,l,u,h,f,p,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,c,l,u,h,f,p,g,_,m)}set(e,t,i,n,o,s,a,c,l,u,h,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=n,d[1]=o,d[5]=s,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/nn.setFromMatrixColumn(e,0).length(),o=1/nn.setFromMatrixColumn(e,1).length(),s=1/nn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let f=s*u,p=s*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-p,t[8]=s*l,t[1]=s*h,t[5]=s*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=s*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-s*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*u,t[9]=_-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let f=s*u,p=s*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+p,t[1]=h,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=s*c,p=s*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=s*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,jd)}lookAt(e,t,i){let n=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ir.crossVectors(i,ii),ir.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ir.crossVectors(i,ii)),ir.normalize(),vs.crossVectors(ii,ir),n[0]=ir.x,n[4]=vs.x,n[8]=ii.x,n[1]=ir.y,n[5]=vs.y,n[9]=ii.y,n[2]=ir.z,n[6]=vs.z,n[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],T=i[3],S=i[7],v=i[11],R=i[15],w=n[0],C=n[4],D=n[8],M=n[12],y=n[1],P=n[5],F=n[9],z=n[13],k=n[2],W=n[6],U=n[10],Y=n[14],H=n[3],ue=n[7],pe=n[11],_e=n[15];return o[0]=s*w+a*y+c*k+l*H,o[4]=s*C+a*P+c*W+l*ue,o[8]=s*D+a*F+c*U+l*pe,o[12]=s*M+a*z+c*Y+l*_e,o[1]=u*w+h*y+f*k+p*H,o[5]=u*C+h*P+f*W+p*ue,o[9]=u*D+h*F+f*U+p*pe,o[13]=u*M+h*z+f*Y+p*_e,o[2]=g*w+_*y+m*k+d*H,o[6]=g*C+_*P+m*W+d*ue,o[10]=g*D+_*F+m*U+d*pe,o[14]=g*M+_*z+m*Y+d*_e,o[3]=T*w+S*y+v*k+R*H,o[7]=T*C+S*P+v*W+R*ue,o[11]=T*D+S*F+v*U+R*pe,o[15]=T*M+S*z+v*Y+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+o*c*h-n*l*h-o*a*f+i*l*f+n*a*p-i*c*p)+_*(+t*c*p-t*l*f+o*s*f-n*s*p+n*l*u-o*c*u)+m*(+t*l*h-t*a*p-o*s*h+i*s*p+o*a*u-i*l*u)+d*(-n*a*u-t*c*h+t*a*f+n*s*h-i*s*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],T=h*m*l-_*f*l+_*c*p-a*m*p-h*c*d+a*f*d,S=g*f*l-u*m*l-g*c*p+s*m*p+u*c*d-s*f*d,v=u*_*l-g*h*l+g*a*p-s*_*p-u*a*d+s*h*d,R=g*h*c-u*_*c-g*a*f+s*_*f+u*a*m-s*h*m,w=t*T+i*S+n*v+o*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=T*C,e[1]=(_*f*o-h*m*o-_*n*p+i*m*p+h*n*d-i*f*d)*C,e[2]=(a*m*o-_*c*o+_*n*l-i*m*l-a*n*d+i*c*d)*C,e[3]=(h*c*o-a*f*o-h*n*l+i*f*l+a*n*p-i*c*p)*C,e[4]=S*C,e[5]=(u*m*o-g*f*o+g*n*p-t*m*p-u*n*d+t*f*d)*C,e[6]=(g*c*o-s*m*o-g*n*l+t*m*l+s*n*d-t*c*d)*C,e[7]=(s*f*o-u*c*o+u*n*l-t*f*l-s*n*p+t*c*p)*C,e[8]=v*C,e[9]=(g*h*o-u*_*o-g*i*p+t*_*p+u*i*d-t*h*d)*C,e[10]=(s*_*o-g*a*o+g*i*l-t*_*l-s*i*d+t*a*d)*C,e[11]=(u*a*o-s*h*o-u*i*l+t*h*l+s*i*p-t*a*p)*C,e[12]=R*C,e[13]=(u*_*n-g*h*n+g*i*f-t*_*f-u*i*m+t*h*m)*C,e[14]=(g*a*n-s*_*n-g*i*c+t*_*c+s*i*m-t*a*m)*C,e[15]=(s*h*n-u*a*n+u*i*c-t*h*c-s*i*f+t*a*f)*C,this}scale(e){let t=this.elements,i=e.x,n=e.y,o=e.z;return t[0]*=i,t[4]*=n,t[8]*=o,t[1]*=i,t[5]*=n,t[9]*=o,t[2]*=i,t[6]*=n,t[10]*=o,t[3]*=i,t[7]*=n,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,u=o*a;return this.set(l*s+i,l*a-n*c,l*c+n*a,0,l*a+n*c,u*a+i,u*c-n*s,0,l*c-n*a,u*c+n*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,o,s){return this.set(1,i,o,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,u=s+s,h=a+a,f=o*l,p=o*u,g=o*h,_=s*u,m=s*h,d=a*h,T=c*l,S=c*u,v=c*h,R=i.x,w=i.y,C=i.z;return n[0]=(1-(_+d))*R,n[1]=(p+v)*R,n[2]=(g-S)*R,n[3]=0,n[4]=(p-v)*w,n[5]=(1-(f+d))*w,n[6]=(m+T)*w,n[7]=0,n[8]=(g+S)*C,n[9]=(m-T)*C,n[10]=(1-(f+_))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,o=nn.set(n[0],n[1],n[2]).length(),s=nn.set(n[4],n[5],n[6]).length(),a=nn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(o=-o),e.x=n[12],e.y=n[13],e.z=n[14],_i.copy(this);let l=1/o,u=1/s,h=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,n,o,s,a=Vt,c=!1){let l=this.elements,u=2*o/(t-e),h=2*o/(i-n),f=(t+e)/(t-e),p=(i+n)/(i-n),g,_;if(c)g=o/(s-o),_=s*o/(s-o);else if(a===Vt)g=-(s+o)/(s-o),_=-2*s*o/(s-o);else if(a===yr)g=-s/(s-o),_=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,o,s,a=Vt,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-n),f=-(t+e)/(t-e),p=-(i+n)/(i-n),g,_;if(c)g=1/(s-o),_=s/(s-o);else if(a===Vt)g=-2/(s-o),_=-(s+o)/(s-o);else if(a===yr)g=-1/(s-o),_=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},nn=new A,_i=new Ue,Jd=new A(0,0,0),jd=new A(1,1,1),ir=new A,vs=new A,ii=new A;var Ec=new Ue,Tc=new Xt,qt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,o=n[0],s=n[4],a=n[8],c=n[1],l=n[5],u=n[9],h=n[2],f=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-He(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var on=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var $d=0,bc=new A,sn=new Xt,zi=new Ue,xs=new A,Mo=new A,Qd=new A,ep=new Xt,wc=new A(1,0,0),Ac=new A(0,1,0),Rc=new A(0,0,1),Cc={type:"added"},tp={type:"removed"},an={type:"childadded",child:null},La={type:"childremoved",child:null},It=class r extends Jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new qt,i=new Xt,n=new A(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Le}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new on,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xs.copy(e):xs.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Mo,xs,this.up):zi.lookAt(xs,Mo,this.up),this.quaternion.setFromRotationMatrix(zi),n&&(zi.extractRotation(n.matrixWorld),sn.setFromRotationMatrix(zi),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),an.child=e,this.dispatchEvent(an),an.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];o(e.shapes,h)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));n.material=a}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(o(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};It.DEFAULT_UP=new A(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new A,Hi=new A,Da=new A,ki=new A,ln=new A,cn=new A,Pc=new A,Ua=new A,Ia=new A,Fa=new A,Na=new rt,Oa=new rt,Ba=new rt,rr=class r{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),yi.subVectors(e,t),n.cross(yi);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,i,n,o){yi.subVectors(n,t),Hi.subVectors(i,t),Da.subVectors(e,t);let s=yi.dot(yi),a=yi.dot(Hi),c=yi.dot(Da),l=Hi.dot(Hi),u=Hi.dot(Da),h=s*l-a*a;if(h===0)return o.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(s*u-a*c)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,n,o,s,a,c){return this.getBarycoord(e,t,i,n,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ki.x),c.addScaledVector(s,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,i,n,o,s){return Na.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Na.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Na,o.x),s.addScaledVector(Oa,o.y),s.addScaledVector(Ba,o.z),s}static isFrontFacing(e,t,i,n){return yi.subVectors(i,t),Hi.subVectors(e,t),yi.cross(Hi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),yi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,o){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,o)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,o=this.c,s,a;ln.subVectors(n,i),cn.subVectors(o,i),Ua.subVectors(e,i);let c=ln.dot(Ua),l=cn.dot(Ua);if(c<=0&&l<=0)return t.copy(i);Ia.subVectors(e,n);let u=ln.dot(Ia),h=cn.dot(Ia);if(u>=0&&h<=u)return t.copy(n);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(ln,s);Fa.subVectors(e,o);let p=ln.dot(Fa),g=cn.dot(Fa);if(g>=0&&p<=g)return t.copy(o);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(cn,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Pc.subVectors(o,n),a=(h-u)/(h-u+(p-g)),t.copy(n).addScaledVector(Pc,a);let d=1/(m+_+f);return s=_*d,a=f*d,t.copy(i).addScaledVector(ln,s).addScaledVector(cn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},_s={h:0,s:0,l:0};function za(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=gc(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=za(s,o,e+1/3),this.g=za(s,o,e),this.b=za(s,o,e-1/3)}return je.colorSpaceToWorking(this,n),this}setStyle(e,t=Gt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Lc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return je.workingToColorSpace(Ot.copy(this),e),Math.round(He(Ot.r*255,0,255))*65536+Math.round(He(Ot.g*255,0,255))*256+Math.round(He(Ot.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ot.copy(this),t);let i=Ot.r,n=Ot.g,o=Ot.b,s=Math.max(i,n,o),a=Math.min(i,n,o),c,l,u=(a+s)/2;if(a===s)c=0,l=0;else{let h=s-a;switch(l=u<=.5?h/(s+a):h/(2-s-a),s){case i:c=(n-o)/h+(n<o?6:0);break;case n:c=(o-i)/h+2;break;case o:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Gt){je.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,i=Ot.g,n=Ot.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(_s);let i=ls(nr.h,_s.h,t),n=ls(nr.s,_s.s,t),o=ls(nr.l,_s.l,t);return this.setHSL(i,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*n,this.g=o[1]*t+o[4]*i+o[7]*n,this.b=o[2]*t+o[5]*i+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new De;De.NAMES=Lc;var ip=0,wi=class extends Jt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Pi,this.side=Ut,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=Ti,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(i.blending=this.blending),this.side!==Ut&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ti&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ya&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(t){let o=n(e.textures),s=n(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var un=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new A,ys=new K,rp=0,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ma,this.updateRanges=[],this.gpuType=St,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXY(t,ys.x,ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,o){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),n=Wt(n,this.array),o=Wt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}};var hn=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fn=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ce=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}};var np=0,hi=new Ue,Ha=new It,dn=new A,ri=new ui,So=new ui,Dt=new A,Xe=class r extends Jt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cs(e)?fn:hn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Le().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dn).negate(),this.translate(dn.x,dn.y,dn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,o=e.length;n<o;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let o=t[i];ri.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(ri.min,So.min),ri.expandByPoint(Dt),Dt.addVectors(ri.max,So.max),ri.expandByPoint(Dt)):(ri.expandByPoint(So.min),ri.expandByPoint(So.max))}ri.getCenter(i);let n=0;for(let o=0,s=e.count;o<s;o++)Dt.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(Dt));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dt.fromBufferAttribute(a,l),c&&(dn.fromBufferAttribute(e,l),Dt.add(dn)),n=Math.max(n,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new A,c[D]=new A;let l=new A,u=new A,h=new A,f=new K,p=new K,g=new K,_=new A,m=new A;function d(D,M,y){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),f.fromBufferAttribute(o,D),p.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[D].add(_),a[M].add(_),a[y].add(_),c[D].add(m),c[M].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,M=T.length;D<M;++D){let y=T[D],P=y.start,F=y.count;for(let z=P,k=P+F;z<k;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new A,v=new A,R=new A,w=new A;function C(D){R.fromBufferAttribute(n,D),w.copy(R);let M=a[D];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(w,M);let P=v.dot(c[D])<0?-1:1;s.setXYZW(D,S.x,S.y,S.z,P)}for(let D=0,M=T.length;D<M;++D){let y=T[D],P=y.start,F=y.count;for(let z=P,k=P+F;z<k;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new A,o=new A,s=new A,a=new A,c=new A,l=new A,u=new A,h=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),u.subVectors(s,o),h.subVectors(n,o),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)n.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,o),h.subVectors(n,o),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new Ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(n[c]=u,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let u=n[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],h=o[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new Ue,br=new yo,Ms=new jt,Uc=new A,Ss=new A,Es=new A,Ts=new A,ka=new A,bs=new A,Ic=new A,ws=new A,Ke=class extends It{constructor(e=new Xe,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(o&&a){bs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],h=o[c];u!==0&&(ka.fromBufferAttribute(h,e),s?bs.addScaledVector(ka,u):bs.addScaledVector(ka.sub(t),u))}t.add(bs)}return t}raycast(e,t){let i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(o),br.copy(e.ray).recast(e.near),!(Ms.containsPoint(br.origin)===!1&&(br.intersectSphere(Ms,Uc)===null||br.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Dc.copy(o).invert(),br.copy(e.ray).applyMatrix4(Dc),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let n,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=s[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,R=S;v<R;v+=3){let w=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);n=As(this,d,e,i,l,u,h,w,C,D),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);n=As(this,s,e,i,l,u,h,T,S,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=s[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,R=S;v<R;v+=3){let w=v,C=v+1,D=v+2;n=As(this,d,e,i,l,u,h,w,C,D),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=m,S=m+1,v=m+2;n=As(this,s,e,i,l,u,h,T,S,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function op(r,e,t,i,n,o,s,a){let c;if(e.side===ct?c=i.intersectTriangle(s,o,n,!0,a):c=i.intersectTriangle(n,o,s,e.side===Ut,a),c===null)return null;ws.copy(a),ws.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ws);return l<t.near||l>t.far?null:{distance:l,point:ws.clone(),object:r}}function As(r,e,t,i,n,o,s,a,c,l){r.getVertexPosition(a,Ss),r.getVertexPosition(c,Es),r.getVertexPosition(l,Ts);let u=op(r,e,t,i,Ss,Es,Ts,Ic);if(u){let h=new A;rr.getBarycoord(Ic,Ss,Es,Ts,h),n&&(u.uv=rr.getInterpolatedAttribute(n,a,c,l,h,new K)),o&&(u.uv1=rr.getInterpolatedAttribute(o,a,c,l,h,new K)),s&&(u.normal=rr.getInterpolatedAttribute(s,a,c,l,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};rr.getNormal(Ss,Es,Ts,f.normal),u.face=f,u.barycoord=h}return u}var or=class r extends Xe{constructor(e=1,t=1,i=1,n=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:o,depthSegments:s};let a=this;n=Math.floor(n),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,o,4),g("x","y","z",-1,-1,e,t,-i,n,o,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(h,2));function g(_,m,d,T,S,v,R,w,C,D,M){let y=v/C,P=R/D,F=v/2,z=R/2,k=w/2,W=C+1,U=D+1,Y=0,H=0,ue=new A;for(let pe=0;pe<U;pe++){let _e=pe*P-z;for(let Oe=0;Oe<W;Oe++){let We=Oe*y-F;ue[_]=We*T,ue[m]=_e*S,ue[d]=k,l.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[d]=w>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Oe/C),h.push(1-pe/D),Y+=1}}for(let pe=0;pe<D;pe++)for(let _e=0;_e<C;_e++){let Oe=f+_e+W*pe,We=f+_e+W*(pe+1),Qe=f+(_e+1)+W*(pe+1),Je=f+(_e+1)+W*pe;c.push(Oe,We,Je),c.push(We,Qe,Je),H+=6}a.addGroup(p,H,M),p+=H,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Bt(r){let e={};for(let t=0;t<r.length;t++){let i=Gi(r[t]);for(let n in i)e[n]=i[n]}return e}function Fc(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Rs(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Nc={clone:Gi,merge:Bt};var Oc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Bc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Ze=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oc,this.fragmentShader=Bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Fc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var pn=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var sr=new A,zc=new K,Hc=new K,bt=class extends pn{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,zc,Hc),t.subVectors(Hc,zc)}setViewOffset(e,t,i,n,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,o=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mn=-90,gn=1,Cs=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bt(mn,gn,e,t);n.layers=this.layers,this.add(n);let o=new bt(mn,gn,e,t);o.layers=this.layers,this.add(o);let s=new bt(mn,gn,e,t);s.layers=this.layers,this.add(s);let a=new bt(mn,gn,e,t);a.layers=this.layers,this.add(a);let c=new bt(mn,gn,e,t);c.layers=this.layers,this.add(c);let l=new bt(mn,gn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,o,s,a,c]=t;for(let l of t)this.remove(l);if(e===Vt)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,o),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,a),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var vn=class extends pt{constructor(e=[],t=mi,i,n,o,s,a,c,l,u){super(e,t,i,n,o,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Eo=class extends nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new vn(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new or(5,5,5),o=new Ze({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ct,blending:ai});o.uniforms.tEquirect.value=t;let s=new Ke(n,o),a=t.minFilter;return t.minFilter===kt&&(t.minFilter=st),new Cs(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(o)}};var Et=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}};var sp={type:"move"},xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,o=null,s=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&o!==null&&(n=o),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ai=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vi=class extends pt{constructor(e=null,t=1,i=1,n,o,s,a,c,l=wt,u=wt,h,f){super(null,s,a,c,l,u,n,o,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ct{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var _n=new Ue,kc=new Ue,Ps=[],Gc=new ui,ap=new Ue,To=new Ke,bo=new jt,wo=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),Gc.copy(e.boundingBox).applyMatrix4(_n),this.boundingBox.union(Gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),bo.copy(e.boundingSphere).applyMatrix4(_n),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,_n),kc.multiplyMatrices(i,_n),To.matrixWorld=kc,To.raycast(e,Ps);for(let s=0,a=Ps.length;s<a;s++){let c=Ps[s];c.instanceId=o,c.object=this,t.push(c)}Ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(n*this.count),n,this.count,Ki,St));let o=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let a=this.geometry.morphTargetsRelative?1:1-s,c=n*e;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ga=new A,lp=new A,cp=new Le,Mi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ga.subVectors(i,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ga),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cp.getNormalMatrix(e),n=this.coplanarPoint(Ga).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var wr=new jt,up=new K(.5,.5),Ls=new A,yn=class{constructor(e=new Mi,t=new Mi,i=new Mi,n=new Mi,o=new Mi,s=new Mi){this.planes=[e,t,i,n,o,s]}set(e,t,i,n,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vt,i=!1){let n=this.planes,o=e.elements,s=o[0],a=o[1],c=o[2],l=o[3],u=o[4],h=o[5],f=o[6],p=o[7],g=o[8],_=o[9],m=o[10],d=o[11],T=o[12],S=o[13],v=o[14],R=o[15];if(n[0].setComponents(l-s,p-u,d-g,R-T).normalize(),n[1].setComponents(l+s,p+u,d+g,R+T).normalize(),n[2].setComponents(l+a,p+h,d+_,R+S).normalize(),n[3].setComponents(l-a,p-h,d-_,R-S).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(l-c,p-f,d-m,R-v).normalize();else if(n[4].setComponents(l-c,p-f,d-m,R-v).normalize(),t===Vt)n[5].setComponents(l+c,p+f,d+m,R+v).normalize();else if(t===yr)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=up.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ls.x=n.normal.x>0?e.max.x:e.min.x,Ls.y=n.normal.y>0?e.max.y:e.min.y,Ls.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Va=class extends pt{constructor(e,t,i,n,o,s,a,c,l){super(e,t,i,n,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends pt{constructor(e,t,i=Rt,n,o,s,a=wt,c=wt,l,u=Fi,h=1){if(u!==Fi&&u!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,n,o,s,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Mn=class extends pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vc=class r extends Xe{constructor(e=1,t=1,i=4,n=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),o=Math.max(1,Math.floor(o));let s=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+o,_=n+1,m=new A,d=new A;for(let T=0;T<=g;T++){let S=0,v=0,R=0,w=0;if(T<=i){let M=T/i,y=M*Math.PI/2;v=-u-e*Math.cos(y),R=e*Math.sin(y),w=-e*Math.cos(y),S=M*h}else if(T<=i+o){let M=(T-i)/o;v=-u+M*t,R=e,w=0,S=h+M*f}else{let M=(T-i-o)/i,y=M*Math.PI/2;v=u+e*Math.sin(y),R=e*Math.cos(y),w=e*Math.sin(y),S=h+f+M*h}let C=Math.max(0,Math.min(1,S/p)),D=0;T===0?D=.5/n:T===g&&(D=-.5/n);for(let M=0;M<=n;M++){let y=M/n,P=y*Math.PI*2,F=Math.sin(P),z=Math.cos(P);d.x=-R*z,d.y=v,d.z=R*F,a.push(d.x,d.y,d.z),m.set(-R*z,w,R*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+D,C)}if(T>0){let M=(T-1)*_;for(let y=0;y<n;y++){let P=M+y,F=M+y+1,z=T*_+y,k=T*_+y+1;s.push(P,F,z),s.push(F,k,z)}}}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ds=class r extends Xe{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let o=[],s=[],a=[],c=[],l=new A,u=new K;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Us=class r extends Xe{constructor(e=1,t=1,i=1,n=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),o=Math.floor(o);let u=[],h=[],f=[],p=[],g=0,_=[],m=i/2,d=0;T(),s===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2));function T(){let v=new A,R=new A,w=0,C=(t-e)/i;for(let D=0;D<=o;D++){let M=[],y=D/o,P=y*(t-e)+e;for(let F=0;F<=n;F++){let z=F/n,k=z*c+a,W=Math.sin(k),U=Math.cos(k);R.x=P*W,R.y=-y*i+m,R.z=P*U,h.push(R.x,R.y,R.z),v.set(W,C,U).normalize(),f.push(v.x,v.y,v.z),p.push(z,1-y),M.push(g++)}_.push(M)}for(let D=0;D<n;D++)for(let M=0;M<o;M++){let y=_[M][D],P=_[M+1][D],F=_[M+1][D+1],z=_[M][D+1];(e>0||M!==0)&&(u.push(y,P,z),w+=3),(t>0||M!==o-1)&&(u.push(P,F,z),w+=3)}l.addGroup(d,w,0),d+=w}function S(v){let R=g,w=new K,C=new A,D=0,M=v===!0?e:t,y=v===!0?1:-1;for(let F=1;F<=n;F++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let P=g;for(let F=0;F<=n;F++){let k=F/n*c+a,W=Math.cos(k),U=Math.sin(k);C.x=M*U,C.y=m*y,C.z=M*W,h.push(C.x,C.y,C.z),f.push(0,y,0),w.x=W*.5+.5,w.y=U*.5*y+.5,p.push(w.x,w.y),g++}for(let F=0;F<n;F++){let z=R+F,k=P+F;v===!0?u.push(k,k+1,z):u.push(k+1,k,z),D+=3}l.addGroup(d,D,v===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cr={};Xd(cr,{ArcCurve:()=>Is,CatmullRomCurve3:()=>Ns,CubicBezierCurve:()=>Sn,CubicBezierCurve3:()=>Os,EllipseCurve:()=>lr,LineCurve:()=>En,LineCurve3:()=>Bs,QuadraticBezierCurve:()=>Tn,QuadraticBezierCurve3:()=>bn,SplineCurve:()=>wn});var yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(n),t.push(o),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-s,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===s)return n/(o-1);let u=i[n],f=i[n+1]-u,p=(s-u)/f;return(n+p)/(o-1)}getTangent(e,t){let n=e-1e-4,o=e+1e-4;n<0&&(n=0),o>1&&(o=1);let s=this.getPoint(n),a=this.getPoint(o),c=t||(s.isVector2?new K:new A);return c.copy(a).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,n=[],o=[],s=[],a=new A,c=new Ue;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new A)}o[0]=new A,s[0]=new A;let l=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],a),s[0].crossVectors(n[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),s[p]=s[p-1].clone(),a.crossVectors(n[p-1],n[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(He(n[p-1].dot(n[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,g))}s[p].crossVectors(n[p],o[p])}if(t===!0){let p=Math.acos(He(o[0].dot(o[e]),-1,1));p/=e,n[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(c.makeRotationAxis(n[g],p*g)),s[g].crossVectors(n[g],o[g])}return{tangents:n,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};var lr=class extends yt{constructor(e=0,t=0,i=1,n=1,o=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new K){let i=t,n=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=n;for(;o>n;)o-=n;o<Number.EPSILON&&(s?o=0:o=n),this.aClockwise===!0&&!s&&(o===n?o=-n:o=o-n);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Is=class extends lr{constructor(e,t,i,n,o,s){super(e,t,i,i,n,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Ya(){let r=0,e=0,t=0,i=0;function n(o,s,a,c){r=o,e=a,t=-3*o+3*s-2*a-c,i=2*o-2*s+a+c}return{initCatmullRom:function(o,s,a,c,l){n(s,a,l*(a-o),l*(c-s))},initNonuniformCatmullRom:function(o,s,a,c,l,u,h){let f=(s-o)/l-(a-o)/(l+u)+(a-s)/u,p=(a-s)/u-(c-s)/(u+h)+(c-a)/h;f*=u,p*=u,n(s,a,f,p)},calc:function(o){let s=o*o,a=s*o;return r+e*o+t*s+i*a}}}var Fs=new A,Wa=new Ya,Xa=new Ya,qa=new Ya,Ns=class extends yt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,o=n.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=n[(a-1)%o]:(Fs.subVectors(n[0],n[1]).add(n[0]),l=Fs);let h=n[a%o],f=n[(a+1)%o];if(this.closed||a+2<o?u=n[(a+2)%o]:(Fs.subVectors(n[o-1],n[o-2]).add(n[o-1]),u=Fs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Wa.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),Xa.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),qa.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Xa.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),qa.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Wa.calc(c),Xa.calc(c),qa.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ka(r,e,t,i,n){let o=(i-e)*.5,s=(n-t)*.5,a=r*r,c=r*a;return(2*t-2*i+o+s)*c+(-3*t+3*i-2*o-s)*a+o*r+t}function hp(r,e){let t=1-r;return t*t*e}function fp(r,e){return 2*(1-r)*r*e}function dp(r,e){return r*r*e}function Ar(r,e,t,i){return hp(r,e)+fp(r,t)+dp(r,i)}function pp(r,e){let t=1-r;return t*t*t*e}function mp(r,e){let t=1-r;return 3*t*t*r*e}function gp(r,e){return 3*(1-r)*r*r*e}function vp(r,e){return r*r*r*e}function Rr(r,e,t,i,n){return pp(r,e)+mp(r,t)+gp(r,i)+vp(r,n)}var Sn=class extends yt{constructor(e=new K,t=new K,i=new K,n=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new K){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Rr(e,n.x,o.x,s.x,a.x),Rr(e,n.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Os=class extends yt{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Rr(e,n.x,o.x,s.x,a.x),Rr(e,n.y,o.y,s.y,a.y),Rr(e,n.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var En=class extends yt{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Bs=class extends yt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Tn=class extends yt{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(Ar(e,n.x,o.x,s.x),Ar(e,n.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var bn=class extends yt{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(Ar(e,n.x,o.x,s.x),Ar(e,n.y,o.y,s.y),Ar(e,n.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var wn=class extends yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let i=t,n=this.points,o=(n.length-1)*e,s=Math.floor(o),a=o-s,c=n[s===0?s:s-1],l=n[s],u=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(Ka(a,c.x,l.x,u.x,h.x),Ka(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}};var zs=class extends yt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cr[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),o=0;for(;o<n.length;){if(n[o]>=i){let s=n[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,o=this.curves;n<o.length;n++){let s=o[n],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new cr[n.type]().fromJSON(n))}return this}};var ur=class extends zs{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new En(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let o=new Tn(this.currentPoint.clone(),new K(e,t),new K(i,n));return this.curves.push(o),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,o,s){let a=new Sn(this.currentPoint.clone(),new K(e,t),new K(i,n),new K(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,o,s){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,n,o,s),this}absarc(e,t,i,n,o,s){return this.absellipse(e,t,i,i,n,o,s),this}ellipse(e,t,i,n,o,s,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,n,o,s,a,c),this}absellipse(e,t,i,n,o,s,a,c){let l=new lr(e,t,i,n,o,s,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Cr=class extends ur{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ur().fromJSON(n))}return this}};function ja(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,o=Xc(r,0,n,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,c,l;if(i&&(o=Sp(r,e,o,t)),r.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<n;f+=t){let p=r[f],g=r[f+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ro(o,s,t,a,c,l,0),s}function Xc(r,e,t,i,n){let o;if(n===Up(r,e,t,i)>0)for(let s=e;s<t;s+=i)o=Wc(s/i|0,r[s],r[s+1],o);else for(let s=t-i;s>=e;s-=i)o=Wc(s/i|0,r[s],r[s+1],o);return o&&An(o,o.next)&&(Po(o),o=o.next),o}function Pr(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(An(t,t.next)||xt(t.prev,t,t.next)===0)){if(Po(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ro(r,e,t,i,n,o,s){if(!r)return;!s&&o&&Ap(r,i,n,o);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(o?_p(r,i,n,o):xp(r)){e.push(c.i,r.i,l.i),Po(r),r=l.next,a=l.next;continue}if(r=l,r===a){s?s===1?(r=yp(Pr(r),e),Ro(r,e,t,i,n,o,2)):s===2&&Mp(r,e,t,i,n,o):Ro(Pr(r),e,t,i,n,o,1);break}}}function xp(r){let e=r.prev,t=r,i=r.next;if(xt(e,t,i)>=0)return!1;let n=e.x,o=t.x,s=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(n,o,s),h=Math.min(a,c,l),f=Math.max(n,o,s),p=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Ao(n,a,o,c,s,l,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _p(r,e,t,i){let n=r.prev,o=r,s=r.next;if(xt(n,o,s)>=0)return!1;let a=n.x,c=o.x,l=s.x,u=n.y,h=o.y,f=s.y,p=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),d=Za(p,g,e,t,i),T=Za(_,m,e,t,i),S=r.prevZ,v=r.nextZ;for(;S&&S.z>=d&&v&&v.z<=T;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==n&&S!==s&&Ao(a,u,c,h,l,f,S.x,S.y)&&xt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==s&&Ao(a,u,c,h,l,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==n&&S!==s&&Ao(a,u,c,h,l,f,S.x,S.y)&&xt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=T;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==n&&v!==s&&Ao(a,u,c,h,l,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function yp(r,e){let t=r;do{let i=t.prev,n=t.next.next;!An(i,n)&&Yc(i,t,t.next,n)&&Co(i,n)&&Co(n,i)&&(e.push(i.i,t.i,n.i),Po(t),Po(t.next),t=r=n),t=t.next}while(t!==r);return Pr(t)}function Mp(r,e,t,i,n,o){let s=r;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Pp(s,a)){let c=Kc(s,a);s=Pr(s,s.next),c=Pr(c,c.next),Ro(s,e,t,i,n,o,0),Ro(c,e,t,i,n,o,0);return}a=a.next}s=s.next}while(s!==r)}function Sp(r,e,t,i){let n=[];for(let o=0,s=e.length;o<s;o++){let a=e[o]*i,c=o<s-1?e[o+1]*i:r.length,l=Xc(r,a,c,i,!1);l===l.next&&(l.steiner=!0),n.push(Cp(l))}n.sort(Ep);for(let o=0;o<n.length;o++)t=Tp(n[o],t);return t}function Ep(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function Tp(r,e){let t=bp(r,e);if(!t)return e;let i=Kc(t,r);return Pr(i,i.next),Pr(t,t.next)}function bp(r,e){let t=e,i=r.x,n=r.y,o=-1/0,s;if(An(r,t))return t;do{if(An(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let h=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>o&&(o=h,s=t.x<t.next.x?t:t.next,h===i))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&qc(n<l?i:o,n,c,l,n<l?o:i,n,t.x,t.y)){let h=Math.abs(n-t.y)/(i-t.x);Co(t,r)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&wp(s,t)))&&(s=t,u=h)}t=t.next}while(t!==a);return s}function wp(r,e){return xt(r.prev,r,e.prev)<0&&xt(e.next,r,r.next)<0}function Ap(r,e,t,i){let n=r;do n.z===0&&(n.z=Za(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Rp(n)}function Rp(r){let e,t=1;do{let i=r,n;r=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let l=0;l<t&&(a++,s=s.nextZ,!!s);l++);let c=t;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(n=i,i=i.nextZ,a--):(n=s,s=s.nextZ,c--),o?o.nextZ=n:r=n,n.prevZ=o,o=n;i=s}o.nextZ=null,t*=2}while(e>1);return r}function Za(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Cp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function qc(r,e,t,i,n,o,s,a){return(n-s)*(e-a)>=(r-s)*(o-a)&&(r-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(n-s)*(i-a)}function Ao(r,e,t,i,n,o,s,a){return!(r===s&&e===a)&&qc(r,e,t,i,n,o,s,a)}function Pp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Lp(r,e)&&(Co(r,e)&&Co(e,r)&&Dp(r,e)&&(xt(r.prev,r,e.prev)||xt(r,e.prev,e))||An(r,e)&&xt(r.prev,r,r.next)>0&&xt(e.prev,e,e.next)>0)}function xt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function An(r,e){return r.x===e.x&&r.y===e.y}function Yc(r,e,t,i){let n=ks(xt(r,e,t)),o=ks(xt(r,e,i)),s=ks(xt(t,i,r)),a=ks(xt(t,i,e));return!!(n!==o&&s!==a||n===0&&Hs(r,t,e)||o===0&&Hs(r,i,e)||s===0&&Hs(t,r,i)||a===0&&Hs(t,e,i))}function Hs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ks(r){return r>0?1:r<0?-1:0}function Lp(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Yc(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Co(r,e){return xt(r.prev,r,r.next)<0?xt(r,e,r.next)>=0&&xt(r,r.prev,e)>=0:xt(r,e,r.prev)<0||xt(r,r.next,e)<0}function Dp(r,e){let t=r,i=!1,n=(r.x+e.x)/2,o=(r.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&n<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Kc(r,e){let t=Ja(r.i,r.x,r.y),i=Ja(e.i,e.x,e.y),n=r.next,o=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Wc(r,e,t,i){let n=Ja(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Po(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ja(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(r,e,t,i){let n=0;for(let o=e,s=t-i;o<t;o+=i)n+=(r[s]-r[o])*(r[o+1]+r[s+1]),s=o;return n}var Gs=class{static triangulate(e,t,i=2){return ja(e,t,i)}};var Lr=class r{static area(e){let t=e.length,i=0;for(let n=t-1,o=0;o<t;n=o++)i+=e[n].x*e[o].y-e[o].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],o=[];Zc(e),Jc(i,e);let s=e.length;t.forEach(Zc);for(let c=0;c<t.length;c++)n.push(s),s+=t[c].length,Jc(i,t[c]);let a=Gs.triangulate(i,n);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};function Zc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Jc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Vs=class r extends Xe{constructor(e=new Cr([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];s(l)}this.setAttribute("position",new Ce(n,3)),this.setAttribute("uv",new Ce(o,2)),this.computeVertexNormals();function s(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Ip,S,v=!1,R,w,C,D;d&&(S=d.getSpacedPoints(u),v=!0,f=!1,R=d.computeFrenetFrames(u,!1),w=new A,C=new A,D=new A),f||(m=0,p=0,g=0,_=0);let M=a.extractPoints(l),y=M.shape,P=M.holes;if(!Lr.isClockWise(y)){y=y.reverse();for(let Q=0,$=P.length;Q<$;Q++){let j=P[Q];Lr.isClockWise(j)&&(P[Q]=j.reverse())}}function z(Q){let j=10000000000000001e-36,Z=Q[0];for(let le=1;le<=Q.length;le++){let re=le%Q.length,he=Q[re],Ge=he.x-Z.x,ke=he.y-Z.y,b=Ge*Ge+ke*ke,x=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(Z.x),Math.abs(Z.y)),B=j*x*x;if(b<=B){Q.splice(re,1),le--;continue}Z=he}}z(y),P.forEach(z);let k=P.length,W=y;for(let Q=0;Q<k;Q++){let $=P[Q];y=y.concat($)}function U(Q,$,j){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector($,j)}let Y=y.length;function H(Q,$,j){let Z,le,re,he=Q.x-$.x,Ge=Q.y-$.y,ke=j.x-Q.x,b=j.y-Q.y,x=he*he+Ge*Ge,B=he*b-Ge*ke;if(Math.abs(B)>Number.EPSILON){let X=Math.sqrt(x),ie=Math.sqrt(ke*ke+b*b),q=$.x-Ge/X,Ae=$.y+he/X,ce=j.x-b/ie,Te=j.y+ke/ie,be=((ce-q)*b-(Te-Ae)*ke)/(he*b-Ge*ke);Z=q+he*be-Q.x,le=Ae+Ge*be-Q.y;let ne=Z*Z+le*le;if(ne<=2)return new K(Z,le);re=Math.sqrt(ne/2)}else{let X=!1;he>Number.EPSILON?ke>Number.EPSILON&&(X=!0):he<-Number.EPSILON?ke<-Number.EPSILON&&(X=!0):Math.sign(Ge)===Math.sign(b)&&(X=!0),X?(Z=-Ge,le=he,re=Math.sqrt(x)):(Z=he,le=Ge,re=Math.sqrt(x/2))}return new K(Z/re,le/re)}let ue=[];for(let Q=0,$=W.length,j=$-1,Z=Q+1;Q<$;Q++,j++,Z++)j===$&&(j=0),Z===$&&(Z=0),ue[Q]=H(W[Q],W[j],W[Z]);let pe=[],_e,Oe=ue.concat();for(let Q=0,$=k;Q<$;Q++){let j=P[Q];_e=[];for(let Z=0,le=j.length,re=le-1,he=Z+1;Z<le;Z++,re++,he++)re===le&&(re=0),he===le&&(he=0),_e[Z]=H(j[Z],j[re],j[he]);pe.push(_e),Oe=Oe.concat(_e)}let We;if(m===0)We=Lr.triangulateShape(W,P);else{let Q=[],$=[];for(let j=0;j<m;j++){let Z=j/m,le=p*Math.cos(Z*Math.PI/2),re=g*Math.sin(Z*Math.PI/2)+_;for(let he=0,Ge=W.length;he<Ge;he++){let ke=U(W[he],ue[he],re);Re(ke.x,ke.y,-le),Z===0&&Q.push(ke)}for(let he=0,Ge=k;he<Ge;he++){let ke=P[he];_e=pe[he];let b=[];for(let x=0,B=ke.length;x<B;x++){let X=U(ke[x],_e[x],re);Re(X.x,X.y,-le),Z===0&&b.push(X)}Z===0&&$.push(b)}}We=Lr.triangulateShape(Q,$)}let Qe=We.length,Je=g+_;for(let Q=0;Q<Y;Q++){let $=f?U(y[Q],Oe[Q],Je):y[Q];v?(C.copy(R.normals[0]).multiplyScalar($.x),w.copy(R.binormals[0]).multiplyScalar($.y),D.copy(S[0]).add(C).add(w),Re(D.x,D.y,D.z)):Re($.x,$.y,0)}for(let Q=1;Q<=u;Q++)for(let $=0;$<Y;$++){let j=f?U(y[$],Oe[$],Je):y[$];v?(C.copy(R.normals[Q]).multiplyScalar(j.x),w.copy(R.binormals[Q]).multiplyScalar(j.y),D.copy(S[Q]).add(C).add(w),Re(D.x,D.y,D.z)):Re(j.x,j.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){let $=Q/m,j=p*Math.cos($*Math.PI/2),Z=g*Math.sin($*Math.PI/2)+_;for(let le=0,re=W.length;le<re;le++){let he=U(W[le],ue[le],Z);Re(he.x,he.y,h+j)}for(let le=0,re=P.length;le<re;le++){let he=P[le];_e=pe[le];for(let Ge=0,ke=he.length;Ge<ke;Ge++){let b=U(he[Ge],_e[Ge],Z);v?Re(b.x,b.y+S[u-1].y,S[u-1].x+j):Re(b.x,b.y,h+j)}}}J(),te();function J(){let Q=n.length/3;if(f){let $=0,j=Y*$;for(let Z=0;Z<Qe;Z++){let le=We[Z];Me(le[2]+j,le[1]+j,le[0]+j)}$=u+m*2,j=Y*$;for(let Z=0;Z<Qe;Z++){let le=We[Z];Me(le[0]+j,le[1]+j,le[2]+j)}}else{for(let $=0;$<Qe;$++){let j=We[$];Me(j[2],j[1],j[0])}for(let $=0;$<Qe;$++){let j=We[$];Me(j[0]+Y*u,j[1]+Y*u,j[2]+Y*u)}}i.addGroup(Q,n.length/3-Q,0)}function te(){let Q=n.length/3,$=0;xe(W,$),$+=W.length;for(let j=0,Z=P.length;j<Z;j++){let le=P[j];xe(le,$),$+=le.length}i.addGroup(Q,n.length/3-Q,1)}function xe(Q,$){let j=Q.length;for(;--j>=0;){let Z=j,le=j-1;le<0&&(le=Q.length-1);for(let re=0,he=u+m*2;re<he;re++){let Ge=Y*re,ke=Y*(re+1),b=$+Z+Ge,x=$+le+Ge,B=$+le+ke,X=$+Z+ke;$e(b,x,B,X)}}}function Re(Q,$,j){c.push(Q),c.push($),c.push(j)}function Me(Q,$,j){at(Q),at($),at(j);let Z=n.length/3,le=T.generateTopUV(i,n,Z-3,Z-2,Z-1);L(le[0]),L(le[1]),L(le[2])}function $e(Q,$,j,Z){at(Q),at($),at(Z),at($),at(j),at(Z);let le=n.length/3,re=T.generateSideWallUV(i,n,le-6,le-3,le-2,le-1);L(re[0]),L(re[1]),L(re[3]),L(re[1]),L(re[2]),L(re[3])}function at(Q){n.push(c[Q*3+0]),n.push(c[Q*3+1]),n.push(c[Q*3+2])}function L(Q){o.push(Q.x),o.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fp(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new cr[n.type]().fromJSON(n)),new r(i,e.options)}},Ip={generateTopUV:function(r,e,t,i,n){let o=e[t*3],s=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[n*3],u=e[n*3+1];return[new K(o,s),new K(a,c),new K(l,u)]},generateSideWallUV:function(r,e,t,i,n,o){let s=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[o*3],m=e[o*3+1],d=e[o*3+2];return Math.abs(a-u)<Math.abs(s-l)?[new K(s,1-c),new K(l,1-h),new K(f,1-g),new K(_,1-d)]:[new K(a,1-c),new K(u,1-h),new K(p,1-g),new K(m,1-d)]}};function Fp(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let o=r[i];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jc=class r extends Xe{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=He(n,0,Math.PI*2);let o=[],s=[],a=[],c=[],l=[],u=1/t,h=new A,f=new K,p=new A,g=new A,_=new A,m=0,d=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,d=e[T+1].y-e[T].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[T+1].x-e[T].x,d=e[T+1].y-e[T].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let T=0;T<=t;T++){let S=i+T*u*n,v=Math.sin(S),R=Math.cos(S);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*R,s.push(h.x,h.y,h.z),f.x=T/t,f.y=w/(e.length-1),a.push(f.x,f.y);let C=c[3*w+0]*v,D=c[3*w+1],M=c[3*w+0]*R;l.push(C,D,M)}}for(let T=0;T<t;T++)for(let S=0;S<e.length-1;S++){let v=S+T*e.length,R=v,w=v+e.length,C=v+e.length+1,D=v+1;o.push(R,w,D),o.push(C,D,w)}this.setIndex(o),this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var $t=class r extends Xe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(n),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){let T=d*f-s;for(let S=0;S<l;S++){let v=S*h-o;g.push(v,-T,0),_.push(0,0,1),m.push(S/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let S=T+l*d,v=T+l*(d+1),R=T+1+l*(d+1),w=T+1+l*d;p.push(S,v,w),p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lo=class r extends Xe{constructor(e=1,t=32,i=16,n=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+a,Math.PI),l=0,u=[],h=new A,f=new A,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){let T=[],S=d/i,v=0;d===0&&s===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let w=R/t;h.x=-e*Math.cos(n+w*o)*Math.sin(s+S*a),h.y=e*Math.cos(s+S*a),h.z=e*Math.sin(n+w*o)*Math.sin(s+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-S),T.push(l++)}u.push(T)}for(let d=0;d<i;d++)for(let T=0;T<t;T++){let S=u[d][T+1],v=u[d][T],R=u[d+1][T],w=u[d+1][T+1];(d!==0||s>0)&&p.push(S,v,w),(d!==i-1||c<Math.PI)&&p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $c=class r extends Xe{constructor(e=1,t=.4,i=12,n=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:o},i=Math.floor(i),n=Math.floor(n);let s=[],a=[],c=[],l=[],u=new A,h=new A,f=new A;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){let _=g/n*o,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){let _=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,d=(n+1)*(p-1)+g,T=(n+1)*p+g;s.push(_,m,T),s.push(m,d,T)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qc=class r extends Xe{constructor(e=new bn(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new A,c=new A,l=new K,u=new A,h=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2));function _(){for(let S=0;S<t;S++)m(S);m(o===!1?t:0),T(),d()}function m(S){u=e.getPointAt(S/t,u);let v=s.normals[S],R=s.binormals[S];for(let w=0;w<=n;w++){let C=w/n*Math.PI*2,D=Math.sin(C),M=-Math.cos(C);c.x=M*v.x+D*R.x,c.y=M*v.y+D*R.y,c.z=M*v.z+D*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=t;S++)for(let v=1;v<=n;v++){let R=(n+1)*(S-1)+(v-1),w=(n+1)*S+(v-1),C=(n+1)*S+v,D=(n+1)*(S-1)+v;g.push(R,w,D),g.push(w,C,D)}}function T(){for(let S=0;S<=t;S++)for(let v=0;v<=n;v++)l.x=S/t,l.y=v/n,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new cr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ws=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Xs=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var qs={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};var $a=class{constructor(e,t,i){let n=this,o=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,o===!1&&n.onStart!==void 0&&n.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,n.onProgress!==void 0&&n.onProgress(u,s,a),s===a&&(o=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eu=new $a;var Dr=class{constructor(e){this.manager=e!==void 0?e:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,o){i.load(e,n,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rn=new WeakMap,Ys=class extends Dr{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=qs.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0);else{let h=Rn.get(s);h===void 0&&(h=[],Rn.set(s,h)),h.push({onLoad:t,onError:n})}return s}let a=Ji("img");function c(){u(),t&&t(this);let h=Rn.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Rn.delete(this),o.manager.itemEnd(e)}function l(h){u(),n&&n(h),qs.remove(`image:${e}`);let f=Rn.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(h)}Rn.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qs.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}};var Do=class extends Dr{constructor(e){super(e)}load(e,t,i,n){let o=new pt,s=new Ys(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,n),o}};var Wi=class extends pn{constructor(e=-1,t=1,i=1,n=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=i-e,s=i+e,a=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Uo=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ks=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Qa(r,e,t,i){let n=Np(i);switch(t){case ns:return r*e;case Ki:return r*e/n.components*n.byteLength;case Wr:return r*e/n.components*n.byteLength;case ss:return r*e*2/n.components*n.byteLength;case Xr:return r*e*2/n.components*n.byteLength;case os:return r*e*3/n.components*n.byteLength;case vt:return r*e*4/n.components*n.byteLength;case qr:return r*e*4/n.components*n.byteLength;case Yr:case Kr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gn:case Wn:return Math.max(r,16)*Math.max(e,8)/4;case kn:case Vn:return Math.max(r,8)*Math.max(e,8)/2;case Xn:case qn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Yn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Kn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zn:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Jn:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case jn:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case $n:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qn:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case oo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case so:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ao:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case lo:case co:case uo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ho:case fo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case po:case mo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(r){switch(r){case At:case es:return{byteLength:1,components:1};case Ui:case ts:case Zt:return{byteLength:2,components:1};case Gr:case Vr:return{byteLength:2,components:4};case Rt:case Yi:case St:return{byteLength:4,components:1};case is:case rs:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zs(){let r=null,e=!1,t=null,i=null;function n(o,s){t(o,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function tu(r){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(r.bindBuffer(l,a),h.length===0)r.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let _=h[p];r.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:o,update:s}}var iu=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var ru=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var nu=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var ou=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var su=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var au=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var lu=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var cu=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var uu=`
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;

	}

#endif
`;var hu=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var fu=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var du=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var pu=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var mu=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var gu=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var vu=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;var xu=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var _u=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var yu=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Mu=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var Su=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Eu=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var Tu=`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif

#ifdef USE_BATCHING_COLOR

	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );

	vColor.xyz *= batchingColor.xyz;

#endif
`;var bu=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var wu=`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0; // #25071

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		uv.x += filterInt * 3.0 * cubeUV_minTileSize;

		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );

		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;

		#ifdef texture2DGradEXT

			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb; // disable anisotropic filtering

		#else

			return texture2D( envMap, uv ).rgb;

		#endif

	}

	// These defines must match with PMREMGenerator

	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= cubeUV_r1 ) {

			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;

		} else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		} else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		} else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`;var Au=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`;var Ru=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Cu=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Pu=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Lu=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Du=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Uu=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Iu=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`;var Fu=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var Nu=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var Ou=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var Bu=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var zu=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Hu=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var ku=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Gu=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Vu=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var Wu=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Xu=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var qu=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Yu=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`;var Ku=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

#endif
`;var Zu=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Ju=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var ju=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var $u=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Qu=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.roughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var eh=`

struct PhysicalMaterial {

	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );

		return saturate(v);

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF". The analysis can be found
// in the Sheen section of https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );

}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;

	return fab;

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

	#endif

	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

	#endif

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );

	#else

		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );

	#endif

	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var th=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var ih=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var rh=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var nh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var oh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var sh=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var ah=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var lh=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var ch=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var uh=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var hh=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var fh=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var dh=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var ph=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var mh=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var gh=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var vh=`
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;var xh=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var _h=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var yh=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var Mh=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Sh=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Eh=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var Th=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var bh=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var wh=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Ah=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var Rh=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Ch=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Ph=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps orthographic depth in [ 0, 1 ] to viewZ
	return depth * ( near - far ) - near;
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps perspective depth in [ 0, 1 ] to viewZ
	return ( near * far ) / ( ( far - near ) * depth - far );
}
`;var Lh=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Dh=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Uh=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Ih=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var Fh=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Nh=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Oh=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;var Bh=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var zh=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var Hh=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var kh=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Gh=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var Vh=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Wh=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var Xh=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var qh=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Yh=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Kh=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Zh=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var Jh=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var jh=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var $h=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var Qh=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var ef=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var tf=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,rf=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var nf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,of=`

#ifdef ENVMAP_TYPE_CUBE

	uniform samplerCube envMap;

#elif defined( ENVMAP_TYPE_CUBE_UV )

	uniform sampler2D envMap;

#endif

uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	#ifdef ENVMAP_TYPE_CUBE

		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );

	#else

		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var sf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,af=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var lf=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,cf=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var uf=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,hf=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`;var ff=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,df=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var pf=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,mf=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var gf=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,vf=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var xf=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,_f=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var yf=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,Mf=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Sf=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,Ef=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var Tf=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,bf=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var wf=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,Af=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN

		// Sheen energy compensation approximation calculation can be found at the end of
		// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Rf=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Cf=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Pf=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,Lf=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Df=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Uf=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var If=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,Ff=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var qe={alphahash_fragment:iu,alphahash_pars_fragment:ru,alphamap_fragment:nu,alphamap_pars_fragment:ou,alphatest_fragment:su,alphatest_pars_fragment:au,aomap_fragment:lu,aomap_pars_fragment:cu,batching_pars_vertex:uu,batching_vertex:hu,begin_vertex:fu,beginnormal_vertex:du,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:xu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:yu,color_fragment:Mu,color_pars_fragment:Su,color_pars_vertex:Eu,color_vertex:Tu,common:bu,cube_uv_reflection_fragment:wu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Ru,displacementmap_vertex:Cu,emissivemap_fragment:Pu,emissivemap_pars_fragment:Lu,colorspace_fragment:Du,colorspace_pars_fragment:Uu,envmap_fragment:Iu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:Nu,envmap_pars_vertex:Ou,envmap_physical_pars_fragment:Ku,envmap_vertex:Bu,fog_vertex:zu,fog_pars_vertex:Hu,fog_fragment:ku,fog_pars_fragment:Gu,gradientmap_pars_fragment:Vu,lightmap_pars_fragment:Wu,lights_lambert_fragment:Xu,lights_lambert_pars_fragment:qu,lights_pars_begin:Yu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ju,lights_phong_fragment:ju,lights_phong_pars_fragment:$u,lights_physical_fragment:Qu,lights_physical_pars_fragment:eh,lights_fragment_begin:th,lights_fragment_maps:ih,lights_fragment_end:rh,logdepthbuf_fragment:nh,logdepthbuf_pars_fragment:oh,logdepthbuf_pars_vertex:sh,logdepthbuf_vertex:ah,map_fragment:lh,map_pars_fragment:ch,map_particle_fragment:uh,map_particle_pars_fragment:hh,metalnessmap_fragment:fh,metalnessmap_pars_fragment:dh,morphinstance_vertex:ph,morphcolor_vertex:mh,morphnormal_vertex:gh,morphtarget_pars_vertex:vh,morphtarget_vertex:xh,normal_fragment_begin:_h,normal_fragment_maps:yh,normal_pars_fragment:Mh,normal_pars_vertex:Sh,normal_vertex:Eh,normalmap_pars_fragment:Th,clearcoat_normal_fragment_begin:bh,clearcoat_normal_fragment_maps:wh,clearcoat_pars_fragment:Ah,iridescence_pars_fragment:Rh,opaque_fragment:Ch,packing:Ph,premultiplied_alpha_fragment:Lh,project_vertex:Dh,dithering_fragment:Uh,dithering_pars_fragment:Ih,roughnessmap_fragment:Fh,roughnessmap_pars_fragment:Nh,shadowmap_pars_fragment:Oh,shadowmap_pars_vertex:Bh,shadowmap_vertex:zh,shadowmask_pars_fragment:Hh,skinbase_vertex:kh,skinning_pars_vertex:Gh,skinning_vertex:Vh,skinnormal_vertex:Wh,specularmap_fragment:Xh,specularmap_pars_fragment:qh,tonemapping_fragment:Yh,tonemapping_pars_fragment:Kh,transmission_fragment:Zh,transmission_pars_fragment:Jh,uv_pars_fragment:jh,uv_pars_vertex:$h,uv_vertex:Qh,worldpos_vertex:ef,background_vert:tf,background_frag:rf,backgroundCube_vert:nf,backgroundCube_frag:of,cube_vert:sf,cube_frag:af,depth_vert:lf,depth_frag:cf,distanceRGBA_vert:uf,distanceRGBA_frag:hf,equirect_vert:ff,equirect_frag:df,linedashed_vert:pf,linedashed_frag:mf,meshbasic_vert:gf,meshbasic_frag:vf,meshlambert_vert:xf,meshlambert_frag:_f,meshmatcap_vert:yf,meshmatcap_frag:Mf,meshnormal_vert:Sf,meshnormal_frag:Ef,meshphong_vert:Tf,meshphong_frag:bf,meshphysical_vert:wf,meshphysical_frag:Af,meshtoon_vert:Rf,meshtoon_frag:Cf,points_vert:Pf,points_frag:Lf,shadow_vert:Df,shadow_frag:Uf,sprite_vert:If,sprite_frag:Ff};var de={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}};var fi={basic:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new De(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Bt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Bt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new De(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Bt([de.points,de.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Bt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Bt([de.common,de.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Bt([de.sprite,de.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Bt([de.common,de.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Bt([de.lights,de.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};fi.physical={uniforms:Bt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Js={r:0,b:0,g:0},Ur=new qt,em=new Ue;function Nf(r,e,t,i,n,o,s){let a=new De(0),c=o===!0?0:1,l,u,h=null,f=0,p=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1,R=g(S);R===null?d(a,c):R&&R.isColor&&(d(R,1),v=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===qi)?(u===void 0&&(u=new Ke(new or(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Gi(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Ur.copy(v.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(Ur)),u.material.toneMapped=je.getTransfer(R.colorSpace)!==tt,(h!==R||f!==R.version||p!==r.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,p=r.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ke(new $t(2,2),new Ze({name:"BackgroundMaterial",uniforms:Gi(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=je.getTransfer(R.colorSpace)!==tt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||p!==r.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,p=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,v){S.getRGB(Js,Rs(r)),i.buffers.color.setClear(Js.r,Js.g,Js.b,v,s)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:_,addToRenderList:m,dispose:T}}function Of(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),o=n,s=!1;function a(y,P,F,z,k){let W=!1,U=h(z,F,P);o!==U&&(o=U,l(o.object)),W=p(y,z,F,k),W&&g(y,z,F,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,v(y,P,F,z),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return r.createVertexArray()}function l(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,P,F){let z=F.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let W=k[P.id];W===void 0&&(W={},k[P.id]=W);let U=W[z];return U===void 0&&(U=f(c()),W[z]=U),U}function f(y){let P=[],F=[],z=[];for(let k=0;k<t;k++)P[k]=0,F[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,P,F,z){let k=o.attributes,W=P.attributes,U=0,Y=F.getAttributes();for(let H in Y)if(Y[H].location>=0){let pe=k[H],_e=W[H];if(_e===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;U++}return o.attributesNum!==U||o.index!==z}function g(y,P,F,z){let k={},W=P.attributes,U=0,Y=F.getAttributes();for(let H in Y)if(Y[H].location>=0){let pe=W[H];pe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor));let _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),k[H]=_e,U++}o.attributes=k,o.attributesNum=U,o.index=z}function _(){let y=o.newAttributes;for(let P=0,F=y.length;P<F;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){let F=o.newAttributes,z=o.enabledAttributes,k=o.attributeDivisors;F[y]=1,z[y]===0&&(r.enableVertexAttribArray(y),z[y]=1),k[y]!==P&&(r.vertexAttribDivisor(y,P),k[y]=P)}function T(){let y=o.newAttributes,P=o.enabledAttributes;for(let F=0,z=P.length;F<z;F++)P[F]!==y[F]&&(r.disableVertexAttribArray(F),P[F]=0)}function S(y,P,F,z,k,W,U){U===!0?r.vertexAttribIPointer(y,P,F,k,W):r.vertexAttribPointer(y,P,F,z,k,W)}function v(y,P,F,z){_();let k=z.attributes,W=F.getAttributes(),U=P.defaultAttributeValues;for(let Y in W){let H=W[Y];if(H.location>=0){let ue=k[Y];if(ue===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ue!==void 0){let pe=ue.normalized,_e=ue.itemSize,Oe=e.get(ue);if(Oe===void 0)continue;let We=Oe.buffer,Qe=Oe.type,Je=Oe.bytesPerElement,J=Qe===r.INT||Qe===r.UNSIGNED_INT||ue.gpuType===Yi;if(ue.isInterleavedBufferAttribute){let te=ue.data,xe=te.stride,Re=ue.offset;if(te.isInstancedInterleavedBuffer){for(let Me=0;Me<H.locationSize;Me++)d(H.location+Me,te.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<H.locationSize;Me++)m(H.location+Me);r.bindBuffer(r.ARRAY_BUFFER,We);for(let Me=0;Me<H.locationSize;Me++)S(H.location+Me,_e/H.locationSize,Qe,pe,xe*Je,(Re+_e/H.locationSize*Me)*Je,J)}else{if(ue.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)d(H.location+te,ue.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<H.locationSize;te++)m(H.location+te);r.bindBuffer(r.ARRAY_BUFFER,We);for(let te=0;te<H.locationSize;te++)S(H.location+te,_e/H.locationSize,Qe,pe,_e*Je,_e/H.locationSize*te*Je,J)}}else if(U!==void 0){let pe=U[Y];if(pe!==void 0)switch(pe.length){case 2:r.vertexAttrib2fv(H.location,pe);break;case 3:r.vertexAttrib3fv(H.location,pe);break;case 4:r.vertexAttrib4fv(H.location,pe);break;default:r.vertexAttrib1fv(H.location,pe)}}}}T()}function R(){D();for(let y in i){let P=i[y];for(let F in P){let z=P[F];for(let k in z)u(z[k].object),delete z[k];delete P[F]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let F in P){let z=P[F];for(let k in z)u(z[k].object),delete z[k];delete P[F]}delete i[y.id]}function C(y){for(let P in i){let F=i[P];if(F[y.id]===void 0)continue;let z=F[y.id];for(let k in z)u(z[k].object),delete z[k];delete F[y.id]}}function D(){M(),s=!0,o!==n&&(o=n,l(o.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Bf(r,e,t){let i;function n(l){i=l}function o(l,u){r.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,h){h!==0&&(r.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=n,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zf(r,e,t,i){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){return!(C!==vt&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==At&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==St&&!D)}function c(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Hf(r){let e=this,t=null,i=0,n=!1,o=!1,s=new Mi,a=new Le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||n;return n=f,i=h.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=r.get(h);if(!n||g===null||g.length===0||o&&!m)o?u(null):l();else{let T=o?0:i,S=T*4,v=d.clippingState||null;c.value=v,v=u(g,f,S,p);for(let R=0;R!==S;++R)v[R]=t[R];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,v=p;S!==_;++S,v+=4)s.copy(h[S]).applyMatrix4(T,a),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function kf(r){let e=new WeakMap;function t(s,a){return a===On?s.mapping=mi:a===Bn&&(s.mapping=bi),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===On||a===Bn)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new Eo(c.height);return l.fromEquirectangularTexture(r,s),e.set(s,l),s.addEventListener("dispose",n),t(l.texture,s.mapping)}else return null}}return s}function n(s){let a=s.target;a.removeEventListener("dispose",n);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Pn=4,Gf=[.125,.215,.35,.446,.526,.582],Fr=20,tl=new Wi,Vf=new De,il=null,rl=0,nl=0,ol=!1,Ir=(1+Math.sqrt(5))/2,Cn=1/Ir,Wf=[new A(-Ir,Cn,0),new A(Ir,Cn,0),new A(-Cn,0,Ir),new A(Cn,0,Ir),new A(0,Ir,-Cn),new A(0,Ir,Cn),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],tm=new A,Io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,o={}){let{size:s=256,position:a=tm}=o;il=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,rl,nl),this._renderer.xr.enabled=ol,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mi||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),il=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:st,minFilter:st,generateMipmaps:!1,type:Zt,format:vt,colorSpace:ti,depthBuffer:!1},n=Xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(o)),this._blurMaterial=rm(o,e,t)}return n}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,i,n,o){let c=new bt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Vf),h.toneMapping=Kt,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null));let _=new un({name:"PMREM.Background",side:ct,depthWrite:!1,depthTest:!1}),m=new Ke(new or,_),d=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,d=!0):(_.color.copy(Vf),d=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[S],o.y,o.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[S],o.z)):(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[S]));let R=this._cubeSize;js(n,v*R,S>2?R:0,R,R),h.setRenderTarget(n),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===mi||e.mapping===bi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let o=n?this._cubemapMaterial:this._equirectMaterial,s=new Ke(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;js(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,tl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Wf[(n-o-1)%Wf.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,n,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",o),this._halfBlur(s,e,i,i,n,"longitudinal",o)}_halfBlur(e,t,i,n,o,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ke(this._lodPlanes[n],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Fr-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):Fr;m>Fr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);let d=[],T=0;for(let C=0;C<Fr;++C){let D=C/_,M=Math.exp(-D*D/2);d.push(M),C===0?T+=M:C<m&&(T+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let v=this._sizeLods[n],R=3*v*(n>S-Pn?n-S+Pn:0),w=4*(this._cubeSize-v);js(t,R,w,3*v,2*v),c.setRenderTarget(t),c.render(h,tl)}};function im(r){let e=[],t=[],i=[],n=r,o=r-Pn+1+Gf.length;for(let s=0;s<o;s++){let a=Math.pow(2,n);t.push(a);let c=1/a;s>r-Pn?c=Gf[s-r+Pn-1]:s===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,T=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let w=0;w<p;w++){let C=w%3*2/3-1,D=w>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];T.set(M,_*g*w),S.set(f,m*g*w);let y=[w,w,w,w,w,w];v.set(y,d*g*w)}let R=new Xe;R.setAttribute("position",new Ct(T,_)),R.setAttribute("uv",new Ct(S,m)),R.setAttribute("faceIndex",new Ct(v,d)),e.push(R),n>Pn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xf(r,e,t){let i=new nt(r,e,t);return i.texture.mapping=qi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function rm(r,e,t){let i=new Float32Array(Fr),n=new A(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function qf(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Yf(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kf(r){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===On||c===Bn,u=c===mi||c===bi;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Io(r)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&n(p)?(t===null&&(t=new Io(r)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function n(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Zf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&ji("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Jf(r,e,t,i){let n={},o=new WeakMap;function s(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete n[f.id];let p=o.get(f);p&&(e.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return n[f.id]===!0||(f.addEventListener("dispose",s),n[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],r.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let S=0,v=T.length;S<v;S+=3){let R=T[S+0],w=T[S+1],C=T[S+2];f.push(R,w,w,C,C,R)}}else if(g!==void 0){let T=g.array;_=g.version;for(let S=0,v=T.length/3-1;S<v;S+=3){let R=S+0,w=S+1,C=S+2;f.push(R,w,w,C,C,R)}}else return;let m=new(cs(f)?fn:hn)(f,1);m.version=_;let d=o.get(h);d&&e.remove(d),o.set(h,m)}function u(h){let f=o.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function jf(r,e,t){let i;function n(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function c(f,p){r.drawElements(i,p,o,f*s),t.update(p,i,1)}function l(f,p,g){g!==0&&(r.drawElementsInstanced(i,p,o,f*s,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/s,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,_,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*_[T];t.update(d,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $f(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=a*(o/3);break;case r.LINES:t.lines+=a*(o/2);break;case r.LINE_STRIP:t.lines+=a*(o-1);break;case r.LINE_LOOP:t.lines+=a*o;break;case r.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Qf(r,e,t){let i=new WeakMap,n=new rt;function o(s,a,c){let l=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*R*4*h),C=new Sr(w,v,R,h);C.type=St,C.needsUpdate=!0;let D=S*4;for(let y=0;y<h;y++){let P=m[y],F=d[y],z=T[y],k=v*R*4*y;for(let W=0;W<P.count;W++){let U=W*D;p===!0&&(n.fromBufferAttribute(P,W),w[k+U+0]=n.x,w[k+U+1]=n.y,w[k+U+2]=n.z,w[k+U+3]=0),g===!0&&(n.fromBufferAttribute(F,W),w[k+U+4]=n.x,w[k+U+5]=n.y,w[k+U+6]=n.z,w[k+U+7]=0),_===!0&&(n.fromBufferAttribute(z,W),w[k+U+8]=n.x,w[k+U+9]=n.y,w[k+U+10]=n.z,w[k+U+11]=z.itemSize===4?n.w:1)}}f={count:h,texture:C,size:new K(v,R)},i.set(a,f),a.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:o}}function ed(r,e,t,i){let n=new WeakMap;function o(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(n.get(h)!==l&&(e.update(h),n.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return h}function s(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}var ld=new pt,td=new ni(1,1),cd=new Sr,ud=new Qr,hd=new vn,id=[],rd=[],nd=new Float32Array(16),od=new Float32Array(9),sd=new Float32Array(4);function Ln(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,o=id[n];if(o===void 0&&(o=new Float32Array(n),id[n]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,r[s].toArray(o,a)}return o}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Lt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function $s(r,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function nm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function om(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),Lt(t,e)}}function sm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),Lt(t,e)}}function am(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),Lt(t,e)}}function lm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;sd.set(i),r.uniformMatrix2fv(this.addr,!1,sd),Lt(t,i)}}function cm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;od.set(i),r.uniformMatrix3fv(this.addr,!1,od),Lt(t,i)}}function um(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;nd.set(i),r.uniformMatrix4fv(this.addr,!1,nd),Lt(t,i)}}function hm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function fm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),Lt(t,e)}}function dm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),Lt(t,e)}}function pm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),Lt(t,e)}}function mm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function gm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),Lt(t,e)}}function vm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),Lt(t,e)}}function xm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),Lt(t,e)}}function _m(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let o;this.type===r.SAMPLER_2D_SHADOW?(td.compareFunction=Zi,o=td):o=ld,t.setTexture2D(e||o,n)}function ym(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ud,n)}function Mm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||hd,n)}function Sm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||cd,n)}function Em(r){switch(r){case 5126:return nm;case 35664:return om;case 35665:return sm;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return um;case 5124:case 35670:return hm;case 35667:case 35671:return fm;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Tm(r,e){r.uniform1fv(this.addr,e)}function bm(r,e){let t=Ln(e,this.size,2);r.uniform2fv(this.addr,t)}function wm(r,e){let t=Ln(e,this.size,3);r.uniform3fv(this.addr,t)}function Am(r,e){let t=Ln(e,this.size,4);r.uniform4fv(this.addr,t)}function Rm(r,e){let t=Ln(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Cm(r,e){let t=Ln(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Pm(r,e){let t=Ln(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Lm(r,e){r.uniform1iv(this.addr,e)}function Dm(r,e){r.uniform2iv(this.addr,e)}function Um(r,e){r.uniform3iv(this.addr,e)}function Im(r,e){r.uniform4iv(this.addr,e)}function Fm(r,e){r.uniform1uiv(this.addr,e)}function Nm(r,e){r.uniform2uiv(this.addr,e)}function Om(r,e){r.uniform3uiv(this.addr,e)}function Bm(r,e){r.uniform4uiv(this.addr,e)}function zm(r,e,t){let i=this.cache,n=e.length,o=$s(t,n);Pt(i,o)||(r.uniform1iv(this.addr,o),Lt(i,o));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||ld,o[s])}function Hm(r,e,t){let i=this.cache,n=e.length,o=$s(t,n);Pt(i,o)||(r.uniform1iv(this.addr,o),Lt(i,o));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||ud,o[s])}function km(r,e,t){let i=this.cache,n=e.length,o=$s(t,n);Pt(i,o)||(r.uniform1iv(this.addr,o),Lt(i,o));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||hd,o[s])}function Gm(r,e,t){let i=this.cache,n=e.length,o=$s(t,n);Pt(i,o)||(r.uniform1iv(this.addr,o),Lt(i,o));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||cd,o[s])}function Vm(r){switch(r){case 5126:return Tm;case 35664:return bm;case 35665:return wm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Im;case 5125:return Fm;case 36294:return Nm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Gm}}var ll=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}},cl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vm(t.type)}},ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let o=0,s=n.length;o!==s;++o){let a=n[o];a.setValue(e,t[a.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function ad(r,e){r.seq.push(e),r.map[e.id]=e}function Wm(r,e,t){let i=r.name,n=i.length;for(al.lastIndex=0;;){let o=al.exec(i),s=al.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===n){ad(t,l===void 0?new ll(a,r,e):new cl(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new ul(a),ad(t,h)),t=h}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),s=e.getUniformLocation(t,o.name);Wm(o,s,this)}}setValue(e,t,i,n){let o=this.map[t];o!==void 0&&o.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let o=0,s=t.length;o!==s;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,o=e.length;n!==o;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function hl(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Xm=37297,qm=0;function Ym(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=n;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var fd=new Le;function Km(r){je._getMatrix(fd,je.workingColorSpace,r);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(r)){case xr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function dd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),o=(r.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Ym(r.getShaderSource(e),a)}else return o}function Zm(r,e){let t=Km(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jm(r,e){let t;switch(e){case Jl:t="Linear";break;case jl:t="Reinhard";break;case $l:t="Cineon";break;case Ql:t="ACESFilmic";break;case tc:t="AgX";break;case ic:t="Neutral";break;case ec:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qs=new A;function jm(){je.getLuminanceCoefficients(Qs);let r=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Qm(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eg(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let o=r.getActiveAttrib(e,n),s=o.name,a=1;o.type===r.FLOAT_MAT2&&(a=2),o.type===r.FLOAT_MAT3&&(a=3),o.type===r.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:r.getAttribLocation(e,s),locationSize:a}}return t}function Fo(r){return r!==""}function pd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(r){return r.replace(tg,rg)}var ig=new Map;function rg(r,e){let t=qe[e];if(t===void 0){let i=ig.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fl(t)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(r){return r.replace(ng,og)}function og(r,e,t,i){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function vd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sg(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Vo?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function ag(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case mi:case bi:e="ENVMAP_TYPE_CUBE";break;case qi:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lg(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===bi&&(e="ENVMAP_MODE_REFRACTION"),e}function cg(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case $o:e="ENVMAP_BLENDING_MULTIPLY";break;case Kl:e="ENVMAP_BLENDING_MIX";break;case Zl:e="ENVMAP_BLENDING_ADD";break}return e}function ug(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xd(r,e,t,i){let n=r.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,c=sg(t),l=ag(t),u=lg(t),h=cg(t),f=ug(t),p=$m(t),g=Qm(o),_=n.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),d.length>0&&(d+=`
`)):(m=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),d=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kt?"#define TONE_MAPPING":"",t.toneMapping!==Kt?qe.tonemapping_pars_fragment:"",t.toneMapping!==Kt?Jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Zm("linearToOutputTexel",t.outputColorSpace),jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),s=fl(s),s=pd(s,t),s=md(s,t),a=fl(a),a=pd(a,t),a=md(a,t),s=gd(s),a=gd(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ft?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ft?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+s,v=T+d+a,R=hl(n,n.VERTEX_SHADER,S),w=hl(n,n.FRAGMENT_SHADER,v);n.attachShader(_,R),n.attachShader(_,w),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function C(P){if(r.debug.checkShaderErrors){let F=n.getProgramInfoLog(_)||"",z=n.getShaderInfoLog(R)||"",k=n.getShaderInfoLog(w)||"",W=F.trim(),U=z.trim(),Y=k.trim(),H=!0,ue=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,_,R,w);else{let pe=dd(n,R,"vertex"),_e=dd(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+pe+`
`+_e)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(U===""||Y==="")&&(ue=!1);ue&&(P.diagnostics={runnable:H,programLog:W,vertexShader:{log:U,prefix:m},fragmentShader:{log:Y,prefix:d}})}n.deleteShader(R),n.deleteShader(w),D=new hr(n,_),M=eg(n,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(_,Xm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}var hg=0,ea=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dl(e),t.set(e,i)),i}},dl=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function _d(r,e,t,i,n,o,s){let a=new on,c=new ea,l=new Set,u=[],h=n.logarithmicDepthBuffer,f=n.vertexTextures,p=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,F,z){let k=F.fog,W=z.geometry,U=M.isMeshStandardMaterial?F.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),H=Y&&Y.mapping===qi?Y.image.height:null,ue=g[M.type];M.precision!==null&&(p=n.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=pe!==void 0?pe.length:0,Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let We,Qe,Je,J;if(ue){let ot=fi[ue];We=ot.vertexShader,Qe=ot.fragmentShader}else We=M.vertexShader,Qe=M.fragmentShader,c.update(M),Je=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);let te=r.getRenderTarget(),xe=r.state.buffers.depth.getReversed(),Re=z.isInstancedMesh===!0,Me=z.isBatchedMesh===!0,$e=!!M.map,at=!!M.matcap,L=!!Y,Q=!!M.aoMap,$=!!M.lightMap,j=!!M.bumpMap,Z=!!M.normalMap,le=!!M.displacementMap,re=!!M.emissiveMap,he=!!M.metalnessMap,Ge=!!M.roughnessMap,ke=M.anisotropy>0,b=M.clearcoat>0,x=M.dispersion>0,B=M.iridescence>0,X=M.sheen>0,ie=M.transmission>0,q=ke&&!!M.anisotropyMap,Ae=b&&!!M.clearcoatMap,ce=b&&!!M.clearcoatNormalMap,Te=b&&!!M.clearcoatRoughnessMap,be=B&&!!M.iridescenceMap,ne=B&&!!M.iridescenceThicknessMap,ve=X&&!!M.sheenColorMap,Be=X&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,me=!!M.specularColorMap,Ye=!!M.specularIntensityMap,I=ie&&!!M.transmissionMap,ae=ie&&!!M.thicknessMap,fe=!!M.gradientMap,Se=!!M.alphaMap,oe=M.alphaTest>0,ee=!!M.alphaHash,we=!!M.extensions,Ve=Kt;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ve=r.toneMapping);let ht={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:Qe,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Me,batchingColor:Me&&z._colorsTexture!==null,instancing:Re,instancingColor:Re&&z.instanceColor!==null,instancingMorph:Re&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?r.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ti,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:at,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:H,aoMap:Q,lightMap:$,bumpMap:j,normalMap:Z,displacementMap:f&&le,emissiveMap:re,normalMapObjectSpace:Z&&M.normalMapType===ac,normalMapTangentSpace:Z&&M.normalMapType===sc,metalnessMap:he,roughnessMap:Ge,anisotropy:ke,anisotropyMap:q,clearcoat:b,clearcoatMap:Ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Te,dispersion:x,iridescence:B,iridescenceMap:be,iridescenceThicknessMap:ne,sheen:X,sheenColorMap:ve,sheenRoughnessMap:Be,specularMap:Pe,specularColorMap:me,specularIntensityMap:Ye,transmission:ie,transmissionMap:I,thicknessMap:ae,gradientMap:fe,opaque:M.transparent===!1&&M.blending===Pi&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:oe,alphaHash:ee,combine:M.combine,mapUv:$e&&_(M.map.channel),aoMapUv:Q&&_(M.aoMap.channel),lightMapUv:$&&_(M.lightMap.channel),bumpMapUv:j&&_(M.bumpMap.channel),normalMapUv:Z&&_(M.normalMap.channel),displacementMapUv:le&&_(M.displacementMap.channel),emissiveMapUv:re&&_(M.emissiveMap.channel),metalnessMapUv:he&&_(M.metalnessMap.channel),roughnessMapUv:Ge&&_(M.roughnessMap.channel),anisotropyMapUv:q&&_(M.anisotropyMap.channel),clearcoatMapUv:Ae&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:Pe&&_(M.specularMap.channel),specularColorMapUv:me&&_(M.specularColorMap.channel),specularIntensityMapUv:Ye&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:ae&&_(M.thicknessMap.channel),alphaMapUv:Se&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Z||ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&($e||Se),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ve,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dt,flipSided:M.side===ct,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(T(y,M),S(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=g[M.type],P;if(y){let F=fi[y];P=Nc.clone(F.uniforms)}else P=M.uniforms;return P}function R(M,y){let P;for(let F=0,z=u.length;F<z;F++){let k=u[F];if(k.cacheKey===y){P=k,++P.usedTimes;break}}return P===void 0&&(P=new xd(r,y,M,o),u.push(P)),P}function w(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:D}}function yd(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function i(s){r.delete(s)}function n(s,a,c){r.get(s)[a]=c}function o(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:o}}function fg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Md(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Sd(){let r=[],e=0,t=[],i=[],n=[];function o(){e=0,t.length=0,i.length=0,n.length=0}function s(h,f,p,g,_,m){let d=r[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},r[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function a(h,f,p,g,_,m){let d=s(h,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?n.push(d):t.push(d)}function c(h,f,p,g,_,m){let d=s(h,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?n.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||fg),i.length>1&&i.sort(f||Md),n.length>1&&n.sort(f||Md)}function u(){for(let h=e,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:o,push:a,unshift:c,finish:u,sort:l}}function Ed(){let r=new WeakMap;function e(i,n){let o=r.get(i),s;return o===void 0?(s=new Sd,r.set(i,[s])):n>=o.length?(s=new Sd,o.push(s)):s=o[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function dg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new De};break;case"SpotLight":t={position:new A,direction:new A,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new A,halfWidth:new A,halfHeight:new A};break}return r[e.id]=t,t}}}function pg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var mg=0;function gg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Td(r){let e=new dg,t=pg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let n=new A,o=new Ue,s=new Ue;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,T=0,S=0,v=0,R=0,w=0,C=0;l.sort(gg);for(let M=0,y=l.length;M<y;M++){let P=l[M],F=P.color,z=P.intensity,k=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],z);C++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=U,p++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(F).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[_]=U;let Y=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,Y.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[_]=Y.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=W,v++}_++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(F).multiplyScalar(z),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=U,m++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=U,g++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(z),U.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[d]=U,d++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=C,i.version=mg++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let S=l[d];if(S.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),h++}else if(S.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),s.identity(),o.copy(S.matrixWorld),o.premultiply(m),s.extractRotation(o),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(S.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function bd(r){let e=new Td(r),t=[],i=[];function n(u){l.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:s}}function wd(r){let e=new WeakMap;function t(n,o=0){let s=e.get(n),a;return s===void 0?(a=new bd(r),e.set(n,[a])):o>=s.length?(a=new bd(r),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ad=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Rd=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`;function Cd(r,e,t){let i=new yn,n=new K,o=new K,s=new rt,a=new Ws({depthPacking:oc}),c=new Xs,l={},u=t.maxTextureSize,h={[Ut]:ct,[ct]:Ut,[dt]:dt},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Ad,fragmentShader:Rd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let d=this.type;this.render=function(w,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(ai),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=d!==pi&&this.type===pi,k=d===pi&&this.type!==pi;for(let W=0,U=w.length;W<U;W++){let Y=w[W],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let ue=H.getFrameExtents();if(n.multiply(ue),o.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(o.x=Math.floor(u/ue.x),n.x=o.x*ue.x,H.mapSize.x=o.x),n.y>u&&(o.y=Math.floor(u/ue.y),n.y=o.y*ue.y,H.mapSize.y=o.y)),H.map===null||z===!0||k===!0){let _e=this.type!==pi?{minFilter:wt,magFilter:wt}:{};H.map!==null&&H.map.dispose(),H.map=new nt(n.x,n.y,_e),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let pe=H.getViewportCount();for(let _e=0;_e<pe;_e++){let Oe=H.getViewport(_e);s.set(o.x*Oe.x,o.y*Oe.y,o.x*Oe.z,o.y*Oe.w),F.viewport(s),H.updateMatrices(Y,_e),i=H.getFrustum(),v(C,D,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===pi&&T(H,D),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,P)};function T(w,C){let D=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new nt(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(C,null,D,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(C,null,D,p,_,null)}function S(w,C,D,M){let y=null,P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?c:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=y.uuid,z=C.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let W=k[z];W===void 0&&(W=y.clone(),k[z]=W,C.addEventListener("dispose",R)),y=W}if(y.visible=C.visible,y.wireframe=C.wireframe,M===pi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=r.properties.get(y);F.light=D}return y}function v(w,C,D,M,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===pi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let z=e.update(w),k=w.material;if(Array.isArray(k)){let W=z.groups;for(let U=0,Y=W.length;U<Y;U++){let H=W[U],ue=k[H.materialIndex];if(ue&&ue.visible){let pe=S(w,ue,M,y);w.onBeforeShadow(r,w,C,D,z,pe,H),r.renderBufferDirect(D,null,z,pe,w,H),w.onAfterShadow(r,w,C,D,z,pe,H)}}}else if(k.visible){let W=S(w,k,M,y);w.onBeforeShadow(r,w,C,D,z,W,null),r.renderBufferDirect(D,null,z,W,w,null),w.onAfterShadow(r,w,C,D,z,W,null)}}let F=w.children;for(let z=0,k=F.length;z<k;z++)v(F[z],C,D,M,y)}function R(w){w.target.removeEventListener("dispose",R);for(let D in l){let M=l[D],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var xg={[qo]:kr,[Yo]:Jo,[Ko]:jo,[Xi]:Zo,[kr]:qo,[Jo]:Yo,[jo]:Ko,[Zo]:Xi};function Pd(r,e){function t(){let I=!1,ae=new rt,fe=null,Se=new rt(0,0,0,0);return{setMask:function(oe){fe!==oe&&!I&&(r.colorMask(oe,oe,oe,oe),fe=oe)},setLocked:function(oe){I=oe},setClear:function(oe,ee,we,Ve,ht){ht===!0&&(oe*=Ve,ee*=Ve,we*=Ve),ae.set(oe,ee,we,Ve),Se.equals(ae)===!1&&(r.clearColor(oe,ee,we,Ve),Se.copy(ae))},reset:function(){I=!1,fe=null,Se.set(-1,0,0,0)}}}function i(){let I=!1,ae=!1,fe=null,Se=null,oe=null;return{setReversed:function(ee){if(ae!==ee){let we=e.get("EXT_clip_control");ee?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;let Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(ee){ee?te(r.DEPTH_TEST):xe(r.DEPTH_TEST)},setMask:function(ee){fe!==ee&&!I&&(r.depthMask(ee),fe=ee)},setFunc:function(ee){if(ae&&(ee=xg[ee]),Se!==ee){switch(ee){case qo:r.depthFunc(r.NEVER);break;case kr:r.depthFunc(r.ALWAYS);break;case Yo:r.depthFunc(r.LESS);break;case Xi:r.depthFunc(r.LEQUAL);break;case Ko:r.depthFunc(r.EQUAL);break;case Zo:r.depthFunc(r.GEQUAL);break;case Jo:r.depthFunc(r.GREATER);break;case jo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Se=ee}},setLocked:function(ee){I=ee},setClear:function(ee){oe!==ee&&(ae&&(ee=1-ee),r.clearDepth(ee),oe=ee)},reset:function(){I=!1,fe=null,Se=null,oe=null,ae=!1}}}function n(){let I=!1,ae=null,fe=null,Se=null,oe=null,ee=null,we=null,Ve=null,ht=null;return{setTest:function(ot){I||(ot?te(r.STENCIL_TEST):xe(r.STENCIL_TEST))},setMask:function(ot){ae!==ot&&!I&&(r.stencilMask(ot),ae=ot)},setFunc:function(ot,Ci,Ei){(fe!==ot||Se!==Ci||oe!==Ei)&&(r.stencilFunc(ot,Ci,Ei),fe=ot,Se=Ci,oe=Ei)},setOp:function(ot,Ci,Ei){(ee!==ot||we!==Ci||Ve!==Ei)&&(r.stencilOp(ot,Ci,Ei),ee=ot,we=Ci,Ve=Ei)},setLocked:function(ot){I=ot},setClear:function(ot){ht!==ot&&(r.clearStencil(ot),ht=ot)},reset:function(){I=!1,ae=null,fe=null,Se=null,oe=null,ee=null,we=null,Ve=null,ht=null}}}let o=new t,s=new i,a=new n,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,S=null,v=null,R=null,w=null,C=new De(0,0,0),D=0,M=!1,y=null,P=null,F=null,z=null,k=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=Y>=2);let ue=null,pe={},_e=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),We=new rt().fromArray(_e),Qe=new rt().fromArray(Oe);function Je(I,ae,fe,Se){let oe=new Uint8Array(4),ee=r.createTexture();r.bindTexture(I,ee),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let we=0;we<fe;we++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,Se,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage2D(ae+we,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe);return ee}let J={};J[r.TEXTURE_2D]=Je(r.TEXTURE_2D,r.TEXTURE_2D,1),J[r.TEXTURE_CUBE_MAP]=Je(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[r.TEXTURE_2D_ARRAY]=Je(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),J[r.TEXTURE_3D]=Je(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),te(r.DEPTH_TEST),s.setFunc(Xi),j(!1),Z(ga),te(r.CULL_FACE),Q(ai);function te(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function xe(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function Re(I,ae){return h[I]!==ae?(r.bindFramebuffer(I,ae),h[I]=ae,I===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ae),I===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ae),!0):!1}function Me(I,ae){let fe=p,Se=!1;if(I){fe=f.get(ae),fe===void 0&&(fe=[],f.set(ae,fe));let oe=I.textures;if(fe.length!==oe.length||fe[0]!==r.COLOR_ATTACHMENT0){for(let ee=0,we=oe.length;ee<we;ee++)fe[ee]=r.COLOR_ATTACHMENT0+ee;fe.length=oe.length,Se=!0}}else fe[0]!==r.BACK&&(fe[0]=r.BACK,Se=!0);Se&&r.drawBuffers(fe)}function $e(I){return g!==I?(r.useProgram(I),g=I,!0):!1}let at={[Li]:r.FUNC_ADD,[Il]:r.FUNC_SUBTRACT,[Fl]:r.FUNC_REVERSE_SUBTRACT};at[Nl]=r.MIN,at[Ol]=r.MAX;let L={[Wo]:r.ZERO,[gr]:r.ONE,[Bl]:r.SRC_COLOR,[vr]:r.SRC_ALPHA,[Vl]:r.SRC_ALPHA_SATURATE,[Xo]:r.DST_COLOR,[Hl]:r.DST_ALPHA,[zl]:r.ONE_MINUS_SRC_COLOR,[Ti]:r.ONE_MINUS_SRC_ALPHA,[Gl]:r.ONE_MINUS_DST_COLOR,[kl]:r.ONE_MINUS_DST_ALPHA,[Wl]:r.CONSTANT_COLOR,[Xl]:r.ONE_MINUS_CONSTANT_COLOR,[ql]:r.CONSTANT_ALPHA,[Yl]:r.ONE_MINUS_CONSTANT_ALPHA};function Q(I,ae,fe,Se,oe,ee,we,Ve,ht,ot){if(I===ai){_===!0&&(xe(r.BLEND),_=!1);return}if(_===!1&&(te(r.BLEND),_=!0),I!==mr){if(I!==m||ot!==M){if((d!==Li||v!==Li)&&(r.blendEquation(r.FUNC_ADD),d=Li,v=Li),ot)switch(I){case Pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nn:r.blendFunc(r.ONE,r.ONE);break;case va:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xa:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case va:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,S=null,R=null,w=null,C.set(0,0,0),D=0,m=I,M=ot}return}oe=oe||ae,ee=ee||fe,we=we||Se,(ae!==d||oe!==v)&&(r.blendEquationSeparate(at[ae],at[oe]),d=ae,v=oe),(fe!==T||Se!==S||ee!==R||we!==w)&&(r.blendFuncSeparate(L[fe],L[Se],L[ee],L[we]),T=fe,S=Se,R=ee,w=we),(Ve.equals(C)===!1||ht!==D)&&(r.blendColor(Ve.r,Ve.g,Ve.b,ht),C.copy(Ve),D=ht),m=I,M=!1}function $(I,ae){I.side===dt?xe(r.CULL_FACE):te(r.CULL_FACE);let fe=I.side===ct;ae&&(fe=!fe),j(fe),I.blending===Pi&&I.transparent===!1?Q(ai):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let Se=I.stencilWrite;a.setTest(Se),Se&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?te(r.SAMPLE_ALPHA_TO_COVERAGE):xe(r.SAMPLE_ALPHA_TO_COVERAGE)}function j(I){y!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),y=I)}function Z(I){I!==Ll?(te(r.CULL_FACE),I!==P&&(I===ga?r.cullFace(r.BACK):I===Dl?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xe(r.CULL_FACE),P=I}function le(I){I!==F&&(U&&r.lineWidth(I),F=I)}function re(I,ae,fe){I?(te(r.POLYGON_OFFSET_FILL),(z!==ae||k!==fe)&&(r.polygonOffset(ae,fe),z=ae,k=fe)):xe(r.POLYGON_OFFSET_FILL)}function he(I){I?te(r.SCISSOR_TEST):xe(r.SCISSOR_TEST)}function Ge(I){I===void 0&&(I=r.TEXTURE0+W-1),ue!==I&&(r.activeTexture(I),ue=I)}function ke(I,ae,fe){fe===void 0&&(ue===null?fe=r.TEXTURE0+W-1:fe=ue);let Se=pe[fe];Se===void 0&&(Se={type:void 0,texture:void 0},pe[fe]=Se),(Se.type!==I||Se.texture!==ae)&&(ue!==fe&&(r.activeTexture(fe),ue=fe),r.bindTexture(I,ae||J[I]),Se.type=I,Se.texture=ae)}function b(){let I=pe[ue];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function x(){try{r.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{r.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{r.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{r.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{r.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{r.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{r.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{r.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(I){We.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),We.copy(I))}function Be(I){Qe.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Qe.copy(I))}function Pe(I,ae){let fe=l.get(ae);fe===void 0&&(fe=new WeakMap,l.set(ae,fe));let Se=fe.get(I);Se===void 0&&(Se=r.getUniformBlockIndex(ae,I.name),fe.set(I,Se))}function me(I,ae){let Se=l.get(ae).get(I);c.get(ae)!==Se&&(r.uniformBlockBinding(ae,Se,I.__bindingPointIndex),c.set(ae,Se))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ue=null,pe={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,S=null,v=null,R=null,w=null,C=new De(0,0,0),D=0,M=!1,y=null,P=null,F=null,z=null,k=null,We.set(0,0,r.canvas.width,r.canvas.height),Qe.set(0,0,r.canvas.width,r.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:te,disable:xe,bindFramebuffer:Re,drawBuffers:Me,useProgram:$e,setBlending:Q,setMaterial:$,setFlipSided:j,setCullFace:Z,setLineWidth:le,setPolygonOffset:re,setScissorTest:he,activeTexture:Ge,bindTexture:ke,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:be,texImage3D:ne,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:ce,texStorage3D:Te,texSubImage2D:X,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:Ae,scissor:ve,viewport:Be,reset:Ye}}function Ld(r,e,t,i,n,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return p?new OffscreenCanvas(b,x):Ji("canvas")}function _(b,x,B){let X=1,ie=ke(b);if((ie.width>B||ie.height>B)&&(X=B/Math.max(ie.width,ie.height)),X<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let q=Math.floor(X*ie.width),Ae=Math.floor(X*ie.height);h===void 0&&(h=g(q,Ae));let ce=x?g(q,Ae):h;return ce.width=q,ce.height=Ae,ce.getContext("2d").drawImage(b,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+Ae+")."),ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){r.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(b,x,B,X,ie=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=x;if(x===r.RED&&(B===r.FLOAT&&(q=r.R32F),B===r.HALF_FLOAT&&(q=r.R16F),B===r.UNSIGNED_BYTE&&(q=r.R8)),x===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.R8UI),B===r.UNSIGNED_SHORT&&(q=r.R16UI),B===r.UNSIGNED_INT&&(q=r.R32UI),B===r.BYTE&&(q=r.R8I),B===r.SHORT&&(q=r.R16I),B===r.INT&&(q=r.R32I)),x===r.RG&&(B===r.FLOAT&&(q=r.RG32F),B===r.HALF_FLOAT&&(q=r.RG16F),B===r.UNSIGNED_BYTE&&(q=r.RG8)),x===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RG8UI),B===r.UNSIGNED_SHORT&&(q=r.RG16UI),B===r.UNSIGNED_INT&&(q=r.RG32UI),B===r.BYTE&&(q=r.RG8I),B===r.SHORT&&(q=r.RG16I),B===r.INT&&(q=r.RG32I)),x===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGB8UI),B===r.UNSIGNED_SHORT&&(q=r.RGB16UI),B===r.UNSIGNED_INT&&(q=r.RGB32UI),B===r.BYTE&&(q=r.RGB8I),B===r.SHORT&&(q=r.RGB16I),B===r.INT&&(q=r.RGB32I)),x===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),B===r.UNSIGNED_INT&&(q=r.RGBA32UI),B===r.BYTE&&(q=r.RGBA8I),B===r.SHORT&&(q=r.RGBA16I),B===r.INT&&(q=r.RGBA32I)),x===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),x===r.RGBA){let Ae=ie?xr:je.getTransfer(X);B===r.FLOAT&&(q=r.RGBA32F),B===r.HALF_FLOAT&&(q=r.RGBA16F),B===r.UNSIGNED_BYTE&&(q=Ae===tt?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(b,x){let B;return b?x===null||x===Rt||x===Ii?B=r.DEPTH24_STENCIL8:x===St?B=r.DEPTH32F_STENCIL8:x===Ui&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Rt||x===Ii?B=r.DEPTH_COMPONENT24:x===St?B=r.DEPTH_COMPONENT32F:x===Ui&&(B=r.DEPTH_COMPONENT16),B}function R(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==wt&&b.minFilter!==st?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){let x=b.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&u.delete(x)}function C(b){let x=b.target;x.removeEventListener("dispose",C),y(x)}function D(b){let x=i.get(b);if(x.__webglInit===void 0)return;let B=b.source,X=f.get(B);if(X){let ie=X[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(b),Object.keys(X).length===0&&f.delete(B)}i.remove(b)}function M(b){let x=i.get(b);r.deleteTexture(x.__webglTexture);let B=b.source,X=f.get(B);delete X[x.__cacheKey],s.memory.textures--}function y(b){let x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let ie=0;ie<x.__webglFramebuffer[X].length;ie++)r.deleteFramebuffer(x.__webglFramebuffer[X][ie]);else r.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)r.deleteFramebuffer(x.__webglFramebuffer[X]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=b.textures;for(let X=0,ie=B.length;X<ie;X++){let q=i.get(B[X]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),s.memory.textures--),i.remove(B[X])}i.remove(b)}let P=0;function F(){P=0}function z(){let b=P;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),P+=1,b}function k(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function W(b,x){let B=i.get(b);if(b.isVideoTexture&&he(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let X=b.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,b,x);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+x)}function U(b,x){let B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){J(B,b,x);return}t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+x)}function Y(b,x){let B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){J(B,b,x);return}t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+x)}function H(b,x){let B=i.get(b);if(b.version>0&&B.__version!==b.version){te(B,b,x);return}t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+x)}let ue={[Di]:r.REPEAT,[gi]:r.CLAMP_TO_EDGE,[zn]:r.MIRRORED_REPEAT},pe={[wt]:r.NEAREST,[rc]:r.NEAREST_MIPMAP_NEAREST,[Hn]:r.NEAREST_MIPMAP_LINEAR,[st]:r.LINEAR,[Qo]:r.LINEAR_MIPMAP_NEAREST,[kt]:r.LINEAR_MIPMAP_LINEAR},_e={[lc]:r.NEVER,[pc]:r.ALWAYS,[cc]:r.LESS,[Zi]:r.LEQUAL,[uc]:r.EQUAL,[dc]:r.GEQUAL,[hc]:r.GREATER,[fc]:r.NOTEQUAL};function Oe(b,x){if(x.type===St&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===st||x.magFilter===Qo||x.magFilter===Hn||x.magFilter===kt||x.minFilter===st||x.minFilter===Qo||x.minFilter===Hn||x.minFilter===kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,ue[x.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,ue[x.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,ue[x.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,pe[x.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,pe[x.minFilter]),x.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===wt||x.minFilter!==Hn&&x.minFilter!==kt||x.type===St&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function We(b,x){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",w));let X=x.source,ie=f.get(X);ie===void 0&&(ie={},f.set(X,ie));let q=k(x);if(q!==b.__cacheKey){ie[q]===void 0&&(ie[q]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ie[q].usedTimes++;let Ae=ie[b.__cacheKey];Ae!==void 0&&(ie[b.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(x)),b.__cacheKey=q,b.__webglTexture=ie[q].texture}return B}function Qe(b,x,B){return Math.floor(Math.floor(b/B)/x)}function Je(b,x,B,X){let q=b.updateRanges;if(q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,B,X,x.data);else{q.sort((ne,ve)=>ne.start-ve.start);let Ae=0;for(let ne=1;ne<q.length;ne++){let ve=q[Ae],Be=q[ne],Pe=ve.start+ve.count,me=Qe(Be.start,x.width,4),Ye=Qe(ve.start,x.width,4);Be.start<=Pe+1&&me===Ye&&Qe(Be.start+Be.count-1,x.width,4)===me?ve.count=Math.max(ve.count,Be.start+Be.count-ve.start):(++Ae,q[Ae]=Be)}q.length=Ae+1;let ce=r.getParameter(r.UNPACK_ROW_LENGTH),Te=r.getParameter(r.UNPACK_SKIP_PIXELS),be=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let ne=0,ve=q.length;ne<ve;ne++){let Be=q[ne],Pe=Math.floor(Be.start/4),me=Math.ceil(Be.count/4),Ye=Pe%x.width,I=Math.floor(Pe/x.width),ae=me,fe=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,I),t.texSubImage2D(r.TEXTURE_2D,0,Ye,I,ae,fe,B,X,x.data)}b.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ce),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Te),r.pixelStorei(r.UNPACK_SKIP_ROWS,be)}}function J(b,x,B){let X=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=r.TEXTURE_3D);let ie=We(b,x),q=x.source;t.bindTexture(X,b.__webglTexture,r.TEXTURE0+B);let Ae=i.get(q);if(q.version!==Ae.__version||ie===!0){t.activeTexture(r.TEXTURE0+B);let ce=je.getPrimaries(je.workingColorSpace),Te=x.colorSpace===li?null:je.getPrimaries(x.colorSpace),be=x.colorSpace===li||ce===Te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ne=_(x.image,!1,n.maxTextureSize);ne=Ge(x,ne);let ve=o.convert(x.format,x.colorSpace),Be=o.convert(x.type),Pe=S(x.internalFormat,ve,Be,x.colorSpace,x.isVideoTexture);Oe(X,x);let me,Ye=x.mipmaps,I=x.isVideoTexture!==!0,ae=Ae.__version===void 0||ie===!0,fe=q.dataReady,Se=R(x,ne);if(x.isDepthTexture)Pe=v(x.format===Ni,x.type),ae&&(I?t.texStorage2D(r.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(r.TEXTURE_2D,0,Pe,ne.width,ne.height,0,ve,Be,null));else if(x.isDataTexture)if(Ye.length>0){I&&ae&&t.texStorage2D(r.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let oe=0,ee=Ye.length;oe<ee;oe++)me=Ye[oe],I?fe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Be,me.data):t.texImage2D(r.TEXTURE_2D,oe,Pe,me.width,me.height,0,ve,Be,me.data);x.generateMipmaps=!1}else I?(ae&&t.texStorage2D(r.TEXTURE_2D,Se,Pe,ne.width,ne.height),fe&&Je(x,ne,ve,Be)):t.texImage2D(r.TEXTURE_2D,0,Pe,ne.width,ne.height,0,ve,Be,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){I&&ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,Pe,Ye[0].width,Ye[0].height,ne.depth);for(let oe=0,ee=Ye.length;oe<ee;oe++)if(me=Ye[oe],x.format!==vt)if(ve!==null)if(I){if(fe)if(x.layerUpdates.size>0){let we=Qa(me.width,me.height,x.format,x.type);for(let Ve of x.layerUpdates){let ht=me.data.subarray(Ve*we/me.data.BYTES_PER_ELEMENT,(Ve+1)*we/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,Ve,me.width,me.height,1,ve,ht)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ne.depth,ve,me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,Pe,me.width,me.height,ne.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?fe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ne.depth,ve,Be,me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,Pe,me.width,me.height,ne.depth,0,ve,Be,me.data)}else{I&&ae&&t.texStorage2D(r.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let oe=0,ee=Ye.length;oe<ee;oe++)me=Ye[oe],x.format!==vt?ve!==null?I?fe&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?fe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Be,me.data):t.texImage2D(r.TEXTURE_2D,oe,Pe,me.width,me.height,0,ve,Be,me.data)}else if(x.isDataArrayTexture)if(I){if(ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,Pe,ne.width,ne.height,ne.depth),fe)if(x.layerUpdates.size>0){let oe=Qa(ne.width,ne.height,x.format,x.type);for(let ee of x.layerUpdates){let we=ne.data.subarray(ee*oe/ne.data.BYTES_PER_ELEMENT,(ee+1)*oe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,ve,Be,we)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Be,ne.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,ve,Be,ne.data);else if(x.isData3DTexture)I?(ae&&t.texStorage3D(r.TEXTURE_3D,Se,Pe,ne.width,ne.height,ne.depth),fe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Be,ne.data)):t.texImage3D(r.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,ve,Be,ne.data);else if(x.isFramebufferTexture){if(ae)if(I)t.texStorage2D(r.TEXTURE_2D,Se,Pe,ne.width,ne.height);else{let oe=ne.width,ee=ne.height;for(let we=0;we<Se;we++)t.texImage2D(r.TEXTURE_2D,we,Pe,oe,ee,0,ve,Be,null),oe>>=1,ee>>=1}}else if(Ye.length>0){if(I&&ae){let oe=ke(Ye[0]);t.texStorage2D(r.TEXTURE_2D,Se,Pe,oe.width,oe.height)}for(let oe=0,ee=Ye.length;oe<ee;oe++)me=Ye[oe],I?fe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,ve,Be,me):t.texImage2D(r.TEXTURE_2D,oe,Pe,ve,Be,me);x.generateMipmaps=!1}else if(I){if(ae){let oe=ke(ne);t.texStorage2D(r.TEXTURE_2D,Se,Pe,oe.width,oe.height)}fe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,Be,ne)}else t.texImage2D(r.TEXTURE_2D,0,Pe,ve,Be,ne);m(x)&&d(X),Ae.__version=q.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function te(b,x,B){if(x.image.length!==6)return;let X=We(b,x),ie=x.source;t.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+B);let q=i.get(ie);if(ie.version!==q.__version||X===!0){t.activeTexture(r.TEXTURE0+B);let Ae=je.getPrimaries(je.workingColorSpace),ce=x.colorSpace===li?null:je.getPrimaries(x.colorSpace),Te=x.colorSpace===li||Ae===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let be=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!be&&!ne?ve[ee]=_(x.image[ee],!0,n.maxCubemapSize):ve[ee]=ne?x.image[ee].image:x.image[ee],ve[ee]=Ge(x,ve[ee]);let Be=ve[0],Pe=o.convert(x.format,x.colorSpace),me=o.convert(x.type),Ye=S(x.internalFormat,Pe,me,x.colorSpace),I=x.isVideoTexture!==!0,ae=q.__version===void 0||X===!0,fe=ie.dataReady,Se=R(x,Be);Oe(r.TEXTURE_CUBE_MAP,x);let oe;if(be){I&&ae&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Se,Ye,Be.width,Be.height);for(let ee=0;ee<6;ee++){oe=ve[ee].mipmaps;for(let we=0;we<oe.length;we++){let Ve=oe[we];x.format!==vt?Pe!==null?I?fe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Pe,Ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Pe,me,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ye,Ve.width,Ve.height,0,Pe,me,Ve.data)}}}else{if(oe=x.mipmaps,I&&ae){oe.length>0&&Se++;let ee=ke(ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Se,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){I?fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Pe,me,ve[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,ve[ee].width,ve[ee].height,0,Pe,me,ve[ee].data);for(let we=0;we<oe.length;we++){let ht=oe[we].image[ee].image;I?fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,ht.width,ht.height,Pe,me,ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ye,ht.width,ht.height,0,Pe,me,ht.data)}}else{I?fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,me,ve[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Pe,me,ve[ee]);for(let we=0;we<oe.length;we++){let Ve=oe[we];I?fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,Pe,me,Ve.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ye,Pe,me,Ve.image[ee])}}}m(x)&&d(r.TEXTURE_CUBE_MAP),q.__version=ie.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function xe(b,x,B,X,ie,q){let Ae=o.convert(B.format,B.colorSpace),ce=o.convert(B.type),Te=S(B.internalFormat,Ae,ce,B.colorSpace),be=i.get(x),ne=i.get(B);if(ne.__renderTarget=x,!be.__hasExternalTextures){let ve=Math.max(1,x.width>>q),Be=Math.max(1,x.height>>q);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,q,Te,ve,Be,x.depth,0,Ae,ce,null):t.texImage2D(ie,q,Te,ve,Be,0,Ae,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),re(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,X,ie,ne.__webglTexture,0,le(x)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,X,ie,ne.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(b,x,B){if(r.bindRenderbuffer(r.RENDERBUFFER,b),x.depthBuffer){let X=x.depthTexture,ie=X&&X.isDepthTexture?X.type:null,q=v(x.stencilBuffer,ie),Ae=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=le(x);re(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,q,x.width,x.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,q,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,q,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,b)}else{let X=x.textures;for(let ie=0;ie<X.length;ie++){let q=X[ie],Ae=o.convert(q.format,q.colorSpace),ce=o.convert(q.type),Te=S(q.internalFormat,Ae,ce,q.colorSpace),be=le(x);B&&re(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,be,Te,x.width,x.height):re(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,be,Te,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,Te,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Me(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let ie=X.__webglTexture,q=le(x);if(x.depthTexture.format===Fi)re(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0);else if(x.depthTexture.format===Ni)re(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function $e(b){let x=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let X=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",ie)};X.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=X}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let X=b.texture.mipmaps;X&&X.length>0?Me(x.__webglFramebuffer[0],b):Me(x.__webglFramebuffer,b)}else if(B){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=r.createRenderbuffer(),Re(x.__webglDepthbuffer[X],b,!1);else{let ie=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,q)}}else{let X=b.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Re(x.__webglDepthbuffer,b,!1);else{let ie=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,q)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function at(b,x,B){let X=i.get(b);x!==void 0&&xe(X.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&$e(b)}function L(b){let x=b.texture,B=i.get(b),X=i.get(x);b.addEventListener("dispose",C);let ie=b.textures,q=b.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(X.__webglTexture===void 0&&(X.__webglTexture=r.createTexture()),X.__version=x.version,s.memory.textures++),q){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let Te=0;Te<x.mipmaps.length;Te++)B.__webglFramebuffer[ce][Te]=r.createFramebuffer()}else B.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)B.__webglFramebuffer[ce]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let ce=0,Te=ie.length;ce<Te;ce++){let be=i.get(ie[ce]);be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture(),s.memory.textures++)}if(b.samples>0&&re(b)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){let Te=ie[ce];B.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);let be=o.convert(Te.format,Te.colorSpace),ne=o.convert(Te.type),ve=S(Te.internalFormat,be,ne,Te.colorSpace,b.isXRRenderTarget===!0),Be=le(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,ve,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Re(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),Oe(r.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)xe(B.__webglFramebuffer[ce][Te],b,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te);else xe(B.__webglFramebuffer[ce],b,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ce=0,Te=ie.length;ce<Te;ce++){let be=ie[ce],ne=i.get(be),ve=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ve=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ve,ne.__webglTexture),Oe(ve,be),xe(B.__webglFramebuffer,b,be,r.COLOR_ATTACHMENT0+ce,ve,0),m(be)&&d(ve)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ce=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,X.__webglTexture),Oe(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)xe(B.__webglFramebuffer[Te],b,x,r.COLOR_ATTACHMENT0,ce,Te);else xe(B.__webglFramebuffer,b,x,r.COLOR_ATTACHMENT0,ce,0);m(x)&&d(ce),t.unbindTexture()}b.depthBuffer&&$e(b)}function Q(b){let x=b.textures;for(let B=0,X=x.length;B<X;B++){let ie=x[B];if(m(ie)){let q=T(b),Ae=i.get(ie).__webglTexture;t.bindTexture(q,Ae),d(q),t.unbindTexture()}}}let $=[],j=[];function Z(b){if(b.samples>0){if(re(b)===!1){let x=b.textures,B=b.width,X=b.height,ie=r.COLOR_BUFFER_BIT,q=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=i.get(b),ce=x.length>1;if(ce)for(let be=0;be<x.length;be++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Te=b.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<x.length;be++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ne=i.get(x[be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ne,0)}r.blitFramebuffer(0,0,B,X,0,0,B,X,ie,r.NEAREST),c===!0&&($.length=0,j.length=0,$.push(r.COLOR_ATTACHMENT0+be),b.depthBuffer&&b.resolveDepthBuffer===!1&&($.push(q),j.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,j)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<x.length;be++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ne=i.get(x[be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,ne,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let x=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function le(b){return Math.min(n.maxSamples,b.samples)}function re(b){let x=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function he(b){let x=s.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Ge(b,x){let B=b.colorSpace,X=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==ti&&B!==li&&(je.getTransfer(B)===tt?(X!==vt||ie!==At)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function ke(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=at,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=re}function Dd(r,e){function t(i,n=li){let o,s=je.getTransfer(n);if(i===At)return r.UNSIGNED_BYTE;if(i===Gr)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Vr)return r.UNSIGNED_SHORT_5_5_5_1;if(i===is)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===rs)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===es)return r.BYTE;if(i===ts)return r.SHORT;if(i===Ui)return r.UNSIGNED_SHORT;if(i===Yi)return r.INT;if(i===Rt)return r.UNSIGNED_INT;if(i===St)return r.FLOAT;if(i===Zt)return r.HALF_FLOAT;if(i===ns)return r.ALPHA;if(i===os)return r.RGB;if(i===vt)return r.RGBA;if(i===Fi)return r.DEPTH_COMPONENT;if(i===Ni)return r.DEPTH_STENCIL;if(i===Ki)return r.RED;if(i===Wr)return r.RED_INTEGER;if(i===ss)return r.RG;if(i===Xr)return r.RG_INTEGER;if(i===qr)return r.RGBA_INTEGER;if(i===Yr||i===Kr||i===Zr||i===Jr)if(s===tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kn||i===Gn||i===Vn||i===Wn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===kn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vn)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xn||i===qn||i===Yn)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Xn||i===qn)return s===tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Yn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kn||i===Zn||i===Jn||i===jn||i===$n||i===Qn||i===eo||i===to||i===io||i===ro||i===no||i===oo||i===so||i===ao)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Kn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$n)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qn)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===to)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ro)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===no)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===so)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ao)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===co||i===uo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===lo)return s===tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ho||i===fo||i===po||i===mo)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===ho)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ii?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ta=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ze({vertexShader:_g,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ia=class extends Jt{constructor(e,t){super();let i=this,n=null,o=1,s=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new ta,d={},T=t.getContextAttributes(),S=null,v=null,R=[],w=[],C=new K,D=null,M=new bt;M.viewport=new rt;let y=new bt;y.viewport=new rt;let P=[M,y],F=new Ks,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=R[J];return te===void 0&&(te=new xn,R[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=R[J];return te===void 0&&(te=new xn,R[J]=te),te.getGripSpace()},this.getHand=function(J){let te=R[J];return te===void 0&&(te=new xn,R[J]=te),te.getHandSpace()};function W(J){let te=w.indexOf(J.inputSource);if(te===-1)return;let xe=R[te];xe!==void 0&&(xe.update(J.inputSource,J.frame,l||s),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",Y);for(let J=0;J<R.length;J++){let te=w[J];te!==null&&(w[J]=null,R[J].disconnect(te))}z=null,k=null,m.reset();for(let J in d)delete d[J];e.setRenderTarget(S),p=null,f=null,h=null,n=null,v=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",U),n.addEventListener("inputsourceschange",Y),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Re=null,Me=null;T.depth&&(Me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=T.stencil?Ni:Fi,Re=T.stencil?Ii:Rt);let $e={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:o};h=this.getBinding(),f=h.createProjectionLayer($e),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new nt(f.textureWidth,f.textureHeight,{format:vt,type:At,depthTexture:new ni(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(n,t,xe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new nt(p.framebufferWidth,p.framebufferHeight,{format:vt,type:At,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(a),Je.setContext(n),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let te=0;te<J.removed.length;te++){let xe=J.removed[te],Re=w.indexOf(xe);Re>=0&&(w[Re]=null,R[Re].disconnect(xe))}for(let te=0;te<J.added.length;te++){let xe=J.added[te],Re=w.indexOf(xe);if(Re===-1){for(let $e=0;$e<R.length;$e++)if($e>=w.length){w.push(xe),Re=$e;break}else if(w[$e]===null){w[$e]=xe,Re=$e;break}if(Re===-1)break}let Me=R[Re];Me&&Me.connect(xe)}}let H=new A,ue=new A;function pe(J,te,xe){H.setFromMatrixPosition(te.matrixWorld),ue.setFromMatrixPosition(xe.matrixWorld);let Re=H.distanceTo(ue),Me=te.projectionMatrix.elements,$e=xe.projectionMatrix.elements,at=Me[14]/(Me[10]-1),L=Me[14]/(Me[10]+1),Q=(Me[9]+1)/Me[5],$=(Me[9]-1)/Me[5],j=(Me[8]-1)/Me[0],Z=($e[8]+1)/$e[0],le=at*j,re=at*Z,he=Re/(-j+Z),Ge=he*-j;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ge),J.translateZ(he),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Me[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ke=at+he,b=L+he,x=le-Ge,B=re+(Re-Ge),X=Q*L/b*ke,ie=$*L/b*ke;J.projectionMatrix.makePerspective(x,B,X,ie,ke,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function _e(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let te=J.near,xe=J.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),F.near=y.near=M.near=te,F.far=y.far=M.far=xe,(z!==F.near||k!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,k=F.far),F.layers.mask=J.layers.mask|6,M.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;let Re=J.parent,Me=F.cameras;_e(F,Re);for(let $e=0;$e<Me.length;$e++)_e(Me[$e],Re);Me.length===2?pe(F,M,y):F.projectionMatrix.copy(M.projectionMatrix),Oe(J,F,Re)};function Oe(J,te,xe){xe===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=go*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return d[J]};let We=null;function Qe(J,te){if(u=te.getViewerPose(l||s),g=te,u!==null){let xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Re=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let L=0;L<xe.length;L++){let Q=xe[L],$=null;if(p!==null)$=p.getViewport(Q);else{let Z=h.getViewSubImage(f,Q);$=Z.viewport,L===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let j=P[L];j===void 0&&(j=new bt,j.layers.enable(L),j.viewport=new rt,P[L]=j),j.matrix.fromArray(Q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),L===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(j)}let Me=n.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let L=h.getDepthInformation(xe[0]);L&&L.isValid&&L.texture&&m.init(L,n.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<xe.length;L++){let Q=xe[L].camera;if(Q){let $=d[Q];$||($=new Mn,d[Q]=$);let j=h.getCameraImage(Q);$.sourceTexture=j}}}}for(let xe=0;xe<R.length;xe++){let Re=w[xe],Me=R[xe];Re!==null&&Me!==void 0&&Me.update(Re,te,l||s)}We&&We(J,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Je=new Zs;Je.setAnimationLoop(Qe),this.setAnimationLoop=function(J){We=J},this.dispose=function(){}}};var Nr=new qt,Mg=new Ue;function Ud(r,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Rs(r)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,T,S,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),h(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d)):d.isMeshStandardMaterial?(o(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),_(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,T,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ct&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ct&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,Nr.copy(v),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Nr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ct&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Id(r,e,t,i){let n={},o={},s=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let v=S.program;i.uniformBlockBinding(T,v)}function l(T,S){let v=n[T.id];v===void 0&&(g(T),v=u(T),n[T.id]=v,T.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(T,R);let w=e.render.frame;o[T.id]!==w&&(f(T),o[T.id]=w)}function u(T){let S=h();T.__bindingPointIndex=S;let v=r.createBuffer(),R=T.__size,w=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function h(){for(let T=0;T<a;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=n[T.id],v=T.uniforms,R=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let w=0,C=v.length;w<C;w++){let D=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=D.length;M<y;M++){let P=D[M];if(p(P,w,M,R)===!0){let F=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],k=0;for(let W=0;W<z.length;W++){let U=z[W],Y=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,F+k,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(T,S,v,R){let w=T.value,C=S+"_"+v;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let D=R[C];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return R[C]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(T){let S=T.uniforms,v=0,R=16;for(let C=0,D=S.length;C<D;C++){let M=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=M.length;y<P;y++){let F=M[y],z=Array.isArray(F.value)?F.value:[F.value];for(let k=0,W=z.length;k<W;k++){let U=z[k],Y=_(U),H=v%R,ue=H%Y.boundary,pe=H+ue;v+=ue,pe!==0&&R-pe<Y.storage&&(v+=R-pe),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=Y.storage}}}let w=v%R;return w>0&&(v+=R-w),T.__size=v,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let v=s.indexOf(S.__bindingPointIndex);s.splice(v,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete o[S.id]}function d(){for(let T in n)r.deleteBuffer(n[T]);s=[],n={},o={}}return{bind:c,update:l,dispose:d}}var No=class{constructor(e={}){let{canvas:t=_c(),context:i=null,depth:n=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=Gt;let w=0,C=0,D=null,M=-1,y=null,P=new rt,F=new rt,z=null,k=new De(0),W=0,U=t.width,Y=t.height,H=1,ue=null,pe=null,_e=new rt(0,0,U,Y),Oe=new rt(0,0,U,Y),We=!1,Qe=new yn,Je=!1,J=!1,te=new Ue,xe=new A,Re=new rt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function at(){return D===null?H:1}let L=i;function Q(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:n,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",oe,!1),L===null){let N="webgl2";if(L=Q(N,E),L===null)throw Q(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $,j,Z,le,re,he,Ge,ke,b,x,B,X,ie,q,Ae,ce,Te,be,ne,ve,Be,Pe,me,Ye;function I(){$=new Zf(L),$.init(),Pe=new Dd(L,$),j=new zf(L,$,e,Pe),Z=new Pd(L,$),j.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),le=new $f(L),re=new yd,he=new Ld(L,$,Z,re,j,Pe,le),Ge=new kf(v),ke=new Kf(v),b=new tu(L),me=new Of(L,b),x=new Jf(L,b,le,me),B=new ed(L,x,b,le),ne=new Qf(L,j,he),ce=new Hf(re),X=new _d(v,Ge,ke,$,j,me,ce),ie=new Ud(v,re),q=new Ed,Ae=new wd($),be=new Nf(v,Ge,ke,Z,B,p,c),Te=new Cd(v,B,j),Ye=new Id(L,le,j,Z),ve=new Bf(L,$,le),Be=new jf(L,$,le),le.programs=X.programs,v.capabilities=j,v.extensions=$,v.properties=re,v.renderLists=q,v.shadowMap=Te,v.state=Z,v.info=le}I();let ae=new ia(v,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=$.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=$.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(U,Y,!1))},this.getSize=function(E){return E.set(U,Y)},this.setSize=function(E,N,G=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,Y=N,t.width=Math.floor(E*H),t.height=Math.floor(N*H),G===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(U*H,Y*H).floor()},this.setDrawingBufferSize=function(E,N,G){U=E,Y=N,H=G,t.width=Math.floor(E*G),t.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,N,G,V){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,N,G,V),Z.viewport(P.copy(_e).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Oe)},this.setScissor=function(E,N,G,V){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,N,G,V),Z.scissor(F.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){Z.setScissorTest(We=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,G=!0){let V=0;if(E){let O=!1;if(D!==null){let se=D.texture.format;O=se===qr||se===Xr||se===Wr}if(O){let se=D.texture.type,ge=se===At||se===Rt||se===Ui||se===Ii||se===Gr||se===Vr,Ee=be.getClearColor(),ye=be.getClearAlpha(),Ne=Ee.r,ze=Ee.g,Ie=Ee.b;ge?(g[0]=Ne,g[1]=ze,g[2]=Ie,g[3]=ye,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ne,_[1]=ze,_[2]=Ie,_[3]=ye,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),be.dispose(),q.dispose(),Ae.dispose(),re.dispose(),Ge.dispose(),ke.dispose(),B.dispose(),me.dispose(),Ye.dispose(),X.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ei),ae.removeEventListener("sessionend",Tl),dr.stop()};function fe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=le.autoReset,N=Te.enabled,G=Te.autoUpdate,V=Te.needsUpdate,O=Te.type;I(),le.autoReset=E,Te.enabled=N,Te.autoUpdate=G,Te.needsUpdate=V,Te.type=O}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let N=E.target;N.removeEventListener("dispose",ee),we(N)}function we(E){Ve(E),re.remove(E)}function Ve(E){let N=re.get(E).programs;N!==void 0&&(N.forEach(function(G){X.releaseProgram(G)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,V,O,se){N===null&&(N=Me);let ge=O.isMesh&&O.matrixWorld.determinant()<0,Ee=zd(E,N,G,V,O);Z.setMaterial(V,ge);let ye=G.index,Ne=1;if(V.wireframe===!0){if(ye=x.getWireframeAttribute(G),ye===void 0)return;Ne=2}let ze=G.drawRange,Ie=G.attributes.position,et=ze.start*Ne,lt=(ze.start+ze.count)*Ne;se!==null&&(et=Math.max(et,se.start*Ne),lt=Math.min(lt,(se.start+se.count)*Ne)),ye!==null?(et=Math.max(et,0),lt=Math.min(lt,ye.count)):Ie!=null&&(et=Math.max(et,0),lt=Math.min(lt,Ie.count));let _t=lt-et;if(_t<0||_t===1/0)return;me.setup(O,V,Ee,G,ye);let ft,ut=ve;if(ye!==null&&(ft=b.get(ye),ut=Be,ut.setIndex(ft)),O.isMesh)V.wireframe===!0?(Z.setLineWidth(V.wireframeLinewidth*at()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(O.isLine){let Fe=V.linewidth;Fe===void 0&&(Fe=1),Z.setLineWidth(Fe*at()),O.isLineSegments?ut.setMode(L.LINES):O.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else O.isPoints?ut.setMode(L.POINTS):O.isSprite&&ut.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Fe=O._multiDrawStarts,mt=O._multiDrawCounts,it=O._multiDrawCount,Qt=ye?b.get(ye).bytesPerElement:1,Hr=re.get(V).currentProgram.getUniforms();for(let ei=0;ei<it;ei++)Hr.setValue(L,"_gl_DrawID",ei),ut.render(Fe[ei]/Qt,mt[ei])}else if(O.isInstancedMesh)ut.renderInstances(et,_t,O.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,mt=Math.min(G.instanceCount,Fe);ut.renderInstances(et,_t,mt)}else ut.render(et,_t)};function ht(E,N,G){E.transparent===!0&&E.side===dt&&E.forceSinglePass===!1?(E.side=ct,E.needsUpdate=!0,Go(E,N,G),E.side=Ut,E.needsUpdate=!0,Go(E,N,G),E.side=dt):Go(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),d=Ae.get(G),d.init(N),S.push(d),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let V=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let se=O.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){let Ee=se[ge];ht(Ee,G,O),V.add(Ee)}else ht(se,G,O),V.add(se)}),d=S.pop(),V},this.compileAsync=function(E,N,G=null){let V=this.compile(E,N,G);return new Promise(O=>{function se(){if(V.forEach(function(ge){re.get(ge).currentProgram.isReady()&&V.delete(ge)}),V.size===0){O(E);return}setTimeout(se,10)}$.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ot=null;function Ci(E){ot&&ot(E)}function Ei(){dr.stop()}function Tl(){dr.start()}let dr=new Zs;dr.setAnimationLoop(Ci),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(E){ot=E,ae.setAnimationLoop(E),E===null?dr.stop():dr.start()},ae.addEventListener("sessionstart",Ei),ae.addEventListener("sessionend",Tl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,D),d=Ae.get(E,S.length),d.init(N),S.push(d),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Qe.setFromProjectionMatrix(te,Vt,N.reversedDepth),J=this.localClippingEnabled,Je=ce.init(this.clippingPlanes,J),m=q.get(E,T.length),m.init(),T.push(m),ae.enabled===!0&&ae.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&pa(se,N,-1/0,v.sortObjects)}pa(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,pe),$e=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,$e&&be.addToRenderList(m,E),this.info.render.frame++,Je===!0&&ce.beginShadows();let G=d.state.shadowsArray;Te.render(G,E,N),Je===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,O=m.transmissive;if(d.setupLights(),N.isArrayCamera){let se=N.cameras;if(O.length>0)for(let ge=0,Ee=se.length;ge<Ee;ge++){let ye=se[ge];wl(V,O,E,ye)}$e&&be.render(E);for(let ge=0,Ee=se.length;ge<Ee;ge++){let ye=se[ge];bl(m,E,ye,ye.viewport)}}else O.length>0&&wl(V,O,E,N),$e&&be.render(E),bl(m,E,N);D!==null&&C===0&&(he.updateMultisampleRenderTarget(D),he.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,N),me.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],Je===!0&&ce.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function pa(E,N,G,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Qe.intersectsSprite(E)){V&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);let ge=B.update(E),Ee=E.material;Ee.visible&&m.push(E,ge,Ee,G,Re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Qe.intersectsObject(E))){let ge=B.update(E),Ee=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Re.copy(ge.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Ee)){let ye=ge.groups;for(let Ne=0,ze=ye.length;Ne<ze;Ne++){let Ie=ye[Ne],et=Ee[Ie.materialIndex];et&&et.visible&&m.push(E,ge,et,G,Re.z,Ie)}}else Ee.visible&&m.push(E,ge,Ee,G,Re.z,null)}}let se=E.children;for(let ge=0,Ee=se.length;ge<Ee;ge++)pa(se[ge],N,G,V)}function bl(E,N,G,V){let O=E.opaque,se=E.transmissive,ge=E.transparent;d.setupLightsView(G),Je===!0&&ce.setGlobalState(v.clippingPlanes,G),V&&Z.viewport(P.copy(V)),O.length>0&&ko(O,N,G),se.length>0&&ko(se,N,G),ge.length>0&&ko(ge,N,G),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function wl(E,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new nt(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Zt:At,minFilter:kt,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let se=d.state.transmissionRenderTarget[V.id],ge=V.viewport||P;se.setSize(ge.z*v.transmissionResolutionScale,ge.w*v.transmissionResolutionScale);let Ee=v.getRenderTarget(),ye=v.getActiveCubeFace(),Ne=v.getActiveMipmapLevel();v.setRenderTarget(se),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),$e&&be.render(G);let ze=v.toneMapping;v.toneMapping=Kt;let Ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),Je===!0&&ce.setGlobalState(v.clippingPlanes,V),ko(E,G,V),he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se),$.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let lt=0,_t=N.length;lt<_t;lt++){let ft=N[lt],ut=ft.object,Fe=ft.geometry,mt=ft.material,it=ft.group;if(mt.side===dt&&ut.layers.test(V.layers)){let Qt=mt.side;mt.side=ct,mt.needsUpdate=!0,Al(ut,G,V,Fe,mt,it),mt.side=Qt,mt.needsUpdate=!0,et=!0}}et===!0&&(he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se))}v.setRenderTarget(Ee,ye,Ne),v.setClearColor(k,W),Ie!==void 0&&(V.viewport=Ie),v.toneMapping=ze}function ko(E,N,G){let V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,se=E.length;O<se;O++){let ge=E[O],Ee=ge.object,ye=ge.geometry,Ne=ge.group,ze=ge.material;ze.allowOverride===!0&&V!==null&&(ze=V),Ee.layers.test(G.layers)&&Al(Ee,N,G,ye,ze,Ne)}}function Al(E,N,G,V,O,se){E.onBeforeRender(v,N,G,V,O,se),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,N,G,V,E,se),O.transparent===!0&&O.side===dt&&O.forceSinglePass===!1?(O.side=ct,O.needsUpdate=!0,v.renderBufferDirect(G,N,V,O,E,se),O.side=Ut,O.needsUpdate=!0,v.renderBufferDirect(G,N,V,O,E,se),O.side=dt):v.renderBufferDirect(G,N,V,O,E,se),E.onAfterRender(v,N,G,V,O,se)}function Go(E,N,G){N.isScene!==!0&&(N=Me);let V=re.get(E),O=d.state.lights,se=d.state.shadowsArray,ge=O.state.version,Ee=X.getParameters(E,O.state,se,N,G),ye=X.getProgramCacheKey(Ee),Ne=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?ke:Ge).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",ee),Ne=new Map,V.programs=Ne);let ze=Ne.get(ye);if(ze!==void 0){if(V.currentProgram===ze&&V.lightsStateVersion===ge)return Cl(E,Ee),ze}else Ee.uniforms=X.getUniforms(E),E.onBeforeCompile(Ee,v),ze=X.acquireProgram(Ee,ye),Ne.set(ye,ze),V.uniforms=Ee.uniforms;let Ie=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Cl(E,Ee),V.needsLights=kd(E),V.lightsStateVersion=ge,V.needsLights&&(Ie.ambientLightColor.value=O.state.ambient,Ie.lightProbe.value=O.state.probe,Ie.directionalLights.value=O.state.directional,Ie.directionalLightShadows.value=O.state.directionalShadow,Ie.spotLights.value=O.state.spot,Ie.spotLightShadows.value=O.state.spotShadow,Ie.rectAreaLights.value=O.state.rectArea,Ie.ltc_1.value=O.state.rectAreaLTC1,Ie.ltc_2.value=O.state.rectAreaLTC2,Ie.pointLights.value=O.state.point,Ie.pointLightShadows.value=O.state.pointShadow,Ie.hemisphereLights.value=O.state.hemi,Ie.directionalShadowMap.value=O.state.directionalShadowMap,Ie.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ie.spotShadowMap.value=O.state.spotShadowMap,Ie.spotLightMatrix.value=O.state.spotLightMatrix,Ie.spotLightMap.value=O.state.spotLightMap,Ie.pointShadowMap.value=O.state.pointShadowMap,Ie.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=ze,V.uniformsList=null,ze}function Rl(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Cl(E,N){let G=re.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function zd(E,N,G,V,O){N.isScene!==!0&&(N=Me),he.resetTextureUnits();let se=N.fog,ge=V.isMeshStandardMaterial?N.environment:null,Ee=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ti,ye=(V.isMeshStandardMaterial?ke:Ge).get(V.envMap||ge),Ne=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,lt=!!G.morphAttributes.color,_t=Kt;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_t=v.toneMapping);let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=ft!==void 0?ft.length:0,Fe=re.get(V),mt=d.state.lights;if(Je===!0&&(J===!0||E!==y)){let Ht=E===y&&V.id===M;ce.setState(V,E,Ht)}let it=!1;V.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==mt.state.version||Fe.outputColorSpace!==Ee||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==ye||V.fog===!0&&Fe.fog!==se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ce.numPlanes||Fe.numIntersection!==ce.numIntersection)||Fe.vertexAlphas!==Ne||Fe.vertexTangents!==ze||Fe.morphTargets!==Ie||Fe.morphNormals!==et||Fe.morphColors!==lt||Fe.toneMapping!==_t||Fe.morphTargetsCount!==ut)&&(it=!0):(it=!0,Fe.__version=V.version);let Qt=Fe.currentProgram;it===!0&&(Qt=Go(V,N,O));let Hr=!1,ei=!1,In=!1,gt=Qt.getUniforms(),oi=Fe.uniforms;if(Z.useProgram(Qt.program)&&(Hr=!0,ei=!0,In=!0),V.id!==M&&(M=V.id,ei=!0),Hr||y!==E){Z.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(L,"projectionMatrix",E.projectionMatrix),gt.setValue(L,"viewMatrix",E.matrixWorldInverse);let Yt=gt.map.cameraPosition;Yt!==void 0&&Yt.setValue(L,xe.setFromMatrixPosition(E.matrixWorld)),j.logarithmicDepthBuffer&&gt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ei=!0,In=!0)}if(O.isSkinnedMesh){gt.setOptional(L,O,"bindMatrix"),gt.setOptional(L,O,"bindMatrixInverse");let Ht=O.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),gt.setValue(L,"boneTexture",Ht.boneTexture,he))}O.isBatchedMesh&&(gt.setOptional(L,O,"batchingTexture"),gt.setValue(L,"batchingTexture",O._matricesTexture,he),gt.setOptional(L,O,"batchingIdTexture"),gt.setValue(L,"batchingIdTexture",O._indirectTexture,he),gt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&gt.setValue(L,"batchingColorTexture",O._colorsTexture,he));let si=G.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ne.update(O,G,Qt),(ei||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,gt.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(oi.envMap.value=ye,oi.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(oi.envMapIntensity.value=N.environmentIntensity),ei&&(gt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Hd(oi,In),se&&V.fog===!0&&ie.refreshFogUniforms(oi,se),ie.refreshMaterialUniforms(oi,V,H,Y,d.state.transmissionRenderTarget[E.id]),hr.upload(L,Rl(Fe),oi,he)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hr.upload(L,Rl(Fe),oi,he),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(L,"center",O.center),gt.setValue(L,"modelViewMatrix",O.modelViewMatrix),gt.setValue(L,"normalMatrix",O.normalMatrix),gt.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ht=V.uniformsGroups;for(let Yt=0,ma=Ht.length;Yt<ma;Yt++){let pr=Ht[Yt];Ye.update(pr,Qt),Ye.bind(pr,Qt)}}return Qt}function Hd(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,N,G){let V=re.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),re.get(E.texture).__webglTexture=N,re.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let G=re.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Gd=L.createFramebuffer();this.setRenderTarget=function(E,N=0,G=0){D=E,w=N,C=G;let V=!0,O=null,se=!1,ge=!1;if(E){let ye=re.get(E);if(ye.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(ye.__webglFramebuffer===void 0)he.setupRenderTarget(E);else if(ye.__hasExternalTextures)he.rebindTextures(E,re.get(E.texture).__webglTexture,re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(ye.__boundDepthTexture!==Ie){if(Ie!==null&&re.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);let ze=re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?O=ze[N][G]:O=ze[N],se=!0):E.samples>0&&he.useMultisampledRTT(E)===!1?O=re.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[G]:O=ze,P.copy(E.viewport),F.copy(E.scissor),z=E.scissorTest}else P.copy(_e).multiplyScalar(H).floor(),F.copy(Oe).multiplyScalar(H).floor(),z=We;if(G!==0&&(O=Gd),Z.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&Z.drawBuffers(E,O),Z.viewport(P),Z.scissor(F),Z.setScissorTest(z),se){let ye=re.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,G)}else if(ge){let ye=N;for(let Ne=0;Ne<E.textures.length;Ne++){let ze=re.get(E.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,ze.__webglTexture,G,ye)}}else if(E!==null&&G!==0){let ye=re.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(E,N,G,V,O,se,ge,Ee=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(ye=ye[ge]),ye){Z.bindFramebuffer(L.FRAMEBUFFER,ye);try{let Ne=E.textures[Ee],ze=Ne.format,Ie=Ne.type;if(!j.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&G>=0&&G<=E.height-O&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),L.readPixels(N,G,V,O,Pe.convert(ze),Pe.convert(Ie),se))}finally{let Ne=D!==null?re.get(D).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,V,O,se,ge,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(ye=ye[ge]),ye)if(N>=0&&N<=E.width-V&&G>=0&&G<=E.height-O){Z.bindFramebuffer(L.FRAMEBUFFER,ye);let Ne=E.textures[Ee],ze=Ne.format,Ie=Ne.type;if(!j.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),L.readPixels(N,G,V,O,Pe.convert(ze),Pe.convert(Ie),0);let lt=D!==null?re.get(D).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,lt);let _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yc(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(et),L.deleteSync(_t),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,G=0){let V=Math.pow(2,-G),O=Math.floor(E.image.width*V),se=Math.floor(E.image.height*V),ge=N!==null?N.x:0,Ee=N!==null?N.y:0;he.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ge,Ee,O,se),Z.unbindTexture()};let Vd=L.createFramebuffer(),Wd=L.createFramebuffer();this.copyTextureToTexture=function(E,N,G=null,V=null,O=0,se=null){se===null&&(O!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=O,O=0):se=0);let ge,Ee,ye,Ne,ze,Ie,et,lt,_t,ft=E.isCompressedTexture?E.mipmaps[se]:E.image;if(G!==null)ge=G.max.x-G.min.x,Ee=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,ze=G.min.y,Ie=G.isBox3?G.min.z:0;else{let si=Math.pow(2,-O);ge=Math.floor(ft.width*si),Ee=Math.floor(ft.height*si),E.isDataArrayTexture?ye=ft.depth:E.isData3DTexture?ye=Math.floor(ft.depth*si):ye=1,Ne=0,ze=0,Ie=0}V!==null?(et=V.x,lt=V.y,_t=V.z):(et=0,lt=0,_t=0);let ut=Pe.convert(N.format),Fe=Pe.convert(N.type),mt;N.isData3DTexture?(he.setTexture3D(N,0),mt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(he.setTexture2DArray(N,0),mt=L.TEXTURE_2D_ARRAY):(he.setTexture2D(N,0),mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let it=L.getParameter(L.UNPACK_ROW_LENGTH),Qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Hr=L.getParameter(L.UNPACK_SKIP_PIXELS),ei=L.getParameter(L.UNPACK_SKIP_ROWS),In=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);let gt=E.isDataArrayTexture||E.isData3DTexture,oi=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let si=re.get(E),Ht=re.get(N),Yt=re.get(si.__renderTarget),ma=re.get(Ht.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let pr=0;pr<ye;pr++)gt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(E).__webglTexture,O,Ie+pr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(N).__webglTexture,se,_t+pr)),L.blitFramebuffer(Ne,ze,ge,Ee,et,lt,ge,Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||re.has(E)){let si=re.get(E),Ht=re.get(N);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Vd),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wd);for(let Yt=0;Yt<ye;Yt++)gt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,si.__webglTexture,O,Ie+Yt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,si.__webglTexture,O),oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,se,_t+Yt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ht.__webglTexture,se),O!==0?L.blitFramebuffer(Ne,ze,ge,Ee,et,lt,ge,Ee,L.COLOR_BUFFER_BIT,L.NEAREST):oi?L.copyTexSubImage3D(mt,se,et,lt,_t+Yt,Ne,ze,ge,Ee):L.copyTexSubImage2D(mt,se,et,lt,Ne,ze,ge,Ee);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else oi?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(mt,se,et,lt,_t,ge,Ee,ye,ut,Fe,ft.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(mt,se,et,lt,_t,ge,Ee,ye,ut,ft.data):L.texSubImage3D(mt,se,et,lt,_t,ge,Ee,ye,ut,Fe,ft):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,et,lt,ge,Ee,ut,Fe,ft.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,et,lt,ft.width,ft.height,ut,ft.data):L.texSubImage2D(L.TEXTURE_2D,se,et,lt,ge,Ee,ut,Fe,ft);L.pixelStorei(L.UNPACK_ROW_LENGTH,it),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,ei),L.pixelStorei(L.UNPACK_SKIP_IMAGES,In),se===0&&N.generateMipmaps&&L.generateMipmap(mt),Z.unbindTexture()},this.initRenderTarget=function(E){re.get(E).__webglFramebuffer===void 0&&he.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?he.setTextureCube(E,0):E.isData3DTexture?he.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?he.setTexture2DArray(E,0):he.setTexture2D(E,0),Z.unbindTexture()},this.resetState=function(){w=0,C=0,D=null,Z.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var pl="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Sg=`precision highp float; varying vec2 vUv; uniform float z;
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float wor(vec3 p,float n){ p*=n; vec3 i=floor(p),f=p-i; float m=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){ vec3 g=vec3(x,y,k),o=h33(mod(i+g,n)+n)*.9+.05; vec3 d=g+o-f; m=min(m,dot(d,d)); } return 1.-sqrt(m); }
float val(vec3 p,float n){ p*=n; vec3 i=floor(p),f=p-i; f=f*f*(3.-2.*f); 
#define H(a) h33(mod(i+a,n)+n*3.).x
 return mix(mix(mix(H(vec3(0,0,0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ vec3 p=vec3(vUv,z); float w=wor(p,4.)*.625+wor(p,8.)*.25+wor(p,16.)*.125, v=val(p,4.)*.53+val(p,8.)*.27+val(p,16.)*.13+val(p,32.)*.07;
 gl_FragColor=vec4(clamp((v-(1.-w)*.55)/(1.-(1.-w)*.55)*1.25,0.,1.), wor(p,8.)*.6+wor(p,16.)*.28+wor(p,32.)*.12, val(p,3.)*.55+val(p,6.)*.28+val(p,12.)*.17, 1.); }`,Eg=`${Mt}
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
 vec3 deep=mix(mix(uShd*.55,uGnd,.3),hz,smoothstep(60.,700.,t0)); float base=sea?smoothstep(.0,-.02,d.y):0.; C+=A*deep*base; A*=1.-base; C*=1.+.34*smoothstep(.45,.75,dot(uShd,vec3(.333))); gl_FragColor=vec4(C,1.-A); }`,Tg=`precision highp float; varying vec2 vUv; uniform sampler2D a,b; uniform mat4 uIV,uPV; uniform float k;
void main(){ vec2 t=1./vec2(textureSize(a,0)); vec4 c=texture2D(a,vUv),lo=c,hi=c,m=c*2.; for(int i=0;i<8;i++){ vec2 o=i<4?vec2(i==0?-1:i==1?1:0,i==2?-1:i==3?1:0):vec2(i%2==0?-1:1,i<6?-1:1); vec4 s=texture2D(a,vUv+o*t); lo=min(lo,s); hi=max(hi,s); m+=s*(i<4?1.:.5); } m*=.125;
 vec4 q=uIV*vec4(vUv*2.-1.,1.,1.); vec3 d=normalize(q.xyz/q.w-cameraPosition); float l=d.y<-.004?min(900.,(-26.-cameraPosition.y)/d.y):900.; vec4 w=uPV*vec4(cameraPosition+d*max(l,1.),1.); vec2 u=w.xy/w.w*.5+.5; float in_=step(0.,w.w)*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.); vec4 h=clamp(texture2D(b,u),lo,hi); gl_FragColor=mix(m,mix(h,c,k),in_*step(k,.99)); }`,ra=class{constructor(e){this.st=e;let t=e.r,i=e.tier>1&&!e.hand?96:64,n=this.noise=new vo(i,i,i,{depthBuffer:!1,minFilter:st,magFilter:st});n.texture.wrapS=n.texture.wrapT=n.texture.wrapR=Di;let o=new Ze({depthTest:!1,depthWrite:!1,vertexShader:pl,fragmentShader:Sg,uniforms:{z:{value:0}}}),s=new Ke(new $t(2,2),o),a=new Ai;s.frustumCulled=!1,a.add(s);for(let l=0;l<i;l++)o.uniforms.z.value=(l+.5)/i,t.setRenderTarget(n,l),t.render(a,e.quadCam);t.setRenderTarget(null),o.dispose(),this.mat=new Ze({depthTest:!1,depthWrite:!1,vertexShader:pl,fragmentShader:Eg,uniforms:{...e.u,...e.cl,uIV:{value:new Ue},uN:{value:n.texture},uSteps:{value:e.hand?46:[0,40,56,84][e.tier]||56},uTow:{value:[0,12,18,26][e.tier]||20},uF:{value:0},uJ:{value:new K}}}),s.material=this.mat,this.scene=a;let c=()=>new nt(4,4,{type:Zt,depthBuffer:!1,minFilter:st,magFilter:st});this.raw=c(),this.h=[c(),c()],this.out={value:null},this.n=0,this.fresh=!0,this.pv=new Ue,this.keep=new Ze({depthTest:!1,depthWrite:!1,vertexShader:pl,fragmentShader:Tg,uniforms:{a:{value:null},b:{value:null},uIV:this.mat.uniforms.uIV,uPV:{value:new Ue},k:{value:1}}})}resize(e,t){let i=Math.min(.75,Math.sqrt((this.st.hand?8e4:[0,45e3,13e4,3e5][this.st.tier])/(e*t)));for(let n of[this.raw,...this.h])n.setSize(Math.max(4,Math.round(e*i)),Math.max(4,Math.round(t*i)));this.fresh=!0}render(e){let{st:t,mat:i,keep:n,scene:o,raw:s,h:a}=this,c=o.children[0],l=t.cam,u=this.cp||=new A(1e9,0,0),h=this.cq||=new Xt;if(u.distanceTo(l.position)<.02&&Math.abs(h.dot(l.quaternion))>1-2e-8&&this.cf===l.fov&&!this.fresh&&(this.skip=!this.skip))return;this.skip=!1,u.copy(l.position),h.copy(l.quaternion),this.cf=l.fov;let p=++this.n,g=i.uniforms;g.uIV.value.copy(e),g.uF.value=p%32,g.uJ.value.set((p*.7549%1-.5)/s.width,(p*.5698%1-.5)/s.height),l.layers.set(0),c.material=i,t.r.setRenderTarget(s),t.r.render(o,l);let _=a[p%2],m=a[(p+1)%2];n.uniforms.a.value=s.texture,n.uniforms.b.value=_.texture,n.uniforms.uPV.value.copy(this.pv),n.uniforms.k.value=this.fresh?1:.1,this.fresh=!1,c.material=n,t.r.setRenderTarget(m),t.r.render(o,l),this.out.value=m.texture,this.pv.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)}};var na="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",bg=Object.fromEntries(Object.entries(Pl).map(([r,e])=>[r,{c:[0,1,2,3,4,8,9].map((t,i)=>new De(e[[0,1,2,3,4,8,9][i]])),d:new A(...e[5]).normalize(),stars:e[6],box:e[7],ink:e[10]}])),oa=class{constructor(e,t){this.tier=t,this.hand=t===2&&!document.documentElement.classList.contains("hs");let i=this.r=new No({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});i.autoClear=!1,i.outputColorSpace=ti,i.toneMapping=Kt,i.info.autoReset=!1;let n=i.getContext();this.wide=0;try{"drawingBufferColorSpace"in n&&matchMedia("(color-gamut:p3)").matches&&(n.drawingBufferColorSpace="display-p3",this.wide=n.drawingBufferColorSpace==="display-p3"?1:0)}catch{}let o=()=>({value:new De});this.u={uTop:o(),uMid:o(),uHor:o(),uGnd:o(),uSunC:o(),uSunD:{value:new A(0,.1,-1)},uStars:{value:0},uAur:{value:0},uTime:{value:0},uBox:{value:2},uScene:{value:null},uRes:{value:new K(1,1)},uLod:{value:1}},this.cl={uLit:o(),uShd:o()},this.ink=1,this.scene=new Ai,this.scene.matrixWorldAutoUpdate=!1,this.cam=new bt(30,1,.1,900),this.quadCam=new Wi(-1,1,1,-1,0,1),this.quad=new Ke(new $t(2,2)),this.quad.frustumCulled=!1,this.qs=new Ai,this.qs.add(this.quad),this.setPalette("dusk",1),this.buildSky(),this.buildPost()}setPalette(e,t){let i=bg[e],n=this.u;["uTop","uMid","uHor","uGnd","uSunC"].forEach((o,s)=>n[o].value.lerp(i.c[s],t)),this.cl.uLit.value.lerp(i.c[5],t),this.cl.uShd.value.lerp(i.c[6],t),n.uSunD.value.lerp(i.d,t).normalize(),n.uStars.value+=(i.stars-n.uStars.value)*t,n.uBox.value+=(i.box-n.uBox.value)*t,n.uAur.value+=((e==="aurora"?1.5:e==="night"?.45:0)-n.uAur.value)*t,this.inkTarget=i.ink}buildSky(){this.skyM=new Ze({depthTest:!1,depthWrite:!1,uniforms:{...this.u,uIV:{value:new Ue}},vertexShader:"varying vec3 vD; uniform mat4 uIV; void main(){ vec4 a=uIV*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${Mt}
varying vec3 vD; uniform sampler2D uClouds; uniform vec2 uRes; void main(){ vec3 d=normalize(vD); vec3 c=sky(d.y<.05?normalize(vec3(d.x,.05,d.z)):d,0.); 
 float hz=fbm(vec2(atan(d.x,-d.z)*3.,d.y*14.)+uTime*.008); c+=uSunC*.10*smoothstep(.45,.9,hz)*smoothstep(.0,.12,d.y)*smoothstep(.55,.1,d.y);
 if(uStars>.02&&d.y>0.){ vec2 q=vec2(atan(d.x,-d.z)*160.,asin(d.y)*200.); vec2 id=floor(q); float r=h21(id); vec2 o=h22(id)*.7+.15; float s=smoothstep(.16,.0,length(fract(q)-o))*step(.965,r); c+=s*(.5+.5*sin(uTime*2.+r*90.))*uStars*smoothstep(.05,.4,d.y)*vec3(.9,.95,1.)*1.6; }

 vec2 cu=gl_FragCoord.xy/uRes,ct=1./vec2(textureSize(uClouds,0)); vec4 k=texture2D(uClouds,cu),kb=(texture2D(uClouds,cu+vec2(ct.x,0.))+texture2D(uClouds,cu-vec2(ct.x,0.))+texture2D(uClouds,cu+vec2(0.,ct.y))+texture2D(uClouds,cu-vec2(0.,ct.y)))*.25; k=max(vec4(0.),k+(k-kb)*.9); k.a=min(k.a,1.); c=c*(1.-k.a)+k.rgb; if(uAur>.01) c+=aur(d)*uAur*(1.-k.a*.55);
 gl_FragColor=vec4(c,1.); }`}),this.sky=new Ke(new $t(2,2),this.skyM),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky),this.clouds=new ra(this),this.skyM.uniforms.uClouds=this.clouds.out}buildPost(){let e=(i,n)=>new Ze({depthTest:!1,depthWrite:!1,vertexShader:na,fragmentShader:i,uniforms:n,glslVersion:null});this.copyM=new Ze({depthTest:!0,depthWrite:!0,depthFunc:kr,vertexShader:na,fragmentShader:"varying vec2 vUv; uniform sampler2D a,d,o; uniform vec2 t; uniform float k; void main(){ float z=texture2D(d,vUv).r; vec3 c=texture2D(a,vUv).rgb; if(k>0.&&z<1.){ float s=0.,w=0.,z0=1./(900.-z*899.9); for(int i=0;i<4;i++)for(int j=0;j<4;j++){ vec2 q=vUv+(vec2(i,j)-1.5)*t; float e=max(0.,1.-abs(1./(900.-texture2D(d,q).r*899.9)/z0-1.)*24.)+.001; s+=texture2D(o,q).r*e; w+=e; } s=s/w; float l=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(1.),mix(vec3(s*s,s*s,s*s*.92+s*.08),vec3(1.),smoothstep(1.2,3.,l)),k); } gl_FragColor=vec4(c,1.); gl_FragDepth=z; }",uniforms:{a:{value:null},d:{value:null},o:{value:null},t:{value:new K},k:{value:0}}});let t=new Ke(new $t(2,2),this.copyM);t.frustumCulled=!1,t.renderOrder=-100,t.layers.set(1),this.scene.add(t),this.downM=e("varying vec2 vUv; uniform sampler2D a; uniform vec2 t; uniform float first; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec3 s=texture2D(a,vUv+vec2(i,j)*t).rgb; s=min(s,vec3(24.)); float k=(2.-abs(float(i)))*(2.-abs(float(j))); if(first>.5){ float l=max(s.r,max(s.g,s.b)); k*=1./(1.+l); s*=smoothstep(.82,1.9,l); } c+=s*k; w+=k; } gl_FragColor=vec4(c/w,1.); }",{a:{value:null},t:{value:new K},first:{value:0}}),this.upM=e("varying vec2 vUv; uniform sampler2D a,b; uniform vec2 t; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(b,vUv+vec2(i,j)*t).rgb*(2.-abs(float(i)))*(2.-abs(float(j)))/16.; gl_FragColor=vec4(texture2D(a,vUv).rgb+c*.92,1.); }",{a:{value:null},b:{value:null},t:{value:new K}}),this.finM=e(`varying vec2 vUv; uniform sampler2D a,b; uniform float uTime,uBloom,uFlash,uExp,uWide,uGr; uniform vec3 uFlashC,uSunP,uSunC; uniform sampler2D s; 
vec3 aces(vec3 c){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081); return clamp(B*c,0.,1.); }
vec3 oe(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
void main(){ vec2 q=vUv-.5; vec3 c=texture2D(a,vUv).rgb; vec3 bl=texture2D(b,vUv).rgb; c+=bl*uBloom;
 if(uSunP.z>.001){ vec2 w=(uSunP.xy-vUv)*.055; vec2 p=vUv+w*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float r=0.,g=1.; for(int i=0;i<16;i++){ vec3 x=texture2D(s,p).rgb; r+=min(3.,max(x.r,max(x.g,x.b)))*g; g*=.90; p+=w; } c+=uSunC*r*.020*uSunP.z; }
 c*=uExp; c=aces(c); if(uWide>.5){ c=mat3(.8225,.0332,.0171,.1774,.9669,.0724,0.,0.,.9108)*c; float y=dot(c,vec3(.229,.692,.079)); float sa=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)); c=max(vec3(0.),y+(c-y)*(1.+.16*smoothstep(.08,.5,sa))); } c=oe(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),l+(c-l)*1.06); c*=1.-dot(q,q)*.32; c=mix(c,uFlashC,uFlash); float n=fract(sin(dot(vUv*vec2(1920.,1080.)+uTime,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+n*.012*uGr,1.); }`,{a:{value:null},b:{value:null},uTime:this.u.uTime,uBloom:{value:.1},uExp:{value:1.25},uWide:{value:this.wide},uGr:{value:1},uFlash:{value:0},uFlashC:{value:new De(1,1,1)},uSunP:{value:new A},uSunC:this.u.uSunC,s:{value:null}}),this.upsM=new Ze({depthTest:!1,depthWrite:!1,glslVersion:Ft,vertexShader:na.replace("varying","out"),fragmentShader:`precision highp float; in vec2 vUv; uniform sampler2D a; uniform float uTime; out vec4 oC;
float lm(vec3 c){ return c.g+.5*(c.r+c.b); }
void st(inout vec2 dir,inout float len,float w,float A,float B,float C,float D,float E){ float dx=D-B,lx=max(abs(D-C),abs(C-B)); lx=clamp(abs(dx)/max(lx,1e-5),0.,1.); float dy=E-A,ly=max(abs(E-C),abs(C-A)); ly=clamp(abs(dy)/max(ly,1e-5),0.,1.); dir+=vec2(dx,dy)*w; len+=(lx*lx+ly*ly)*w; }
void tap(inout vec4 s,vec2 o,vec2 dir,vec2 l2,float lob,float clp,vec3 c){ vec2 v=vec2(dot(o,dir),dot(o,vec2(-dir.y,dir.x)))*l2; float d=min(dot(v,v),clp),b=.4*d-1.,q=lob*d-1.; b*=b; q*=q; b=1.5625*b-.5625; s+=vec4(c,1.)*(b*q); }
#define T(x,y) texelFetch(a,clamp(ip+ivec2(x,y),ivec2(0),mx),0).rgb
void main(){ ivec2 sz=textureSize(a,0),mx=sz-1; vec2 pp=vUv*vec2(sz)-.5,fp=floor(pp); pp-=fp; ivec2 ip=ivec2(fp);
 vec3 b=T(0,-1),c=T(1,-1),e=T(-1,0),f=T(0,0),g=T(1,0),h=T(2,0),i=T(-1,1),j=T(0,1),k=T(1,1),l=T(2,1),n=T(0,2),o=T(1,2);
 float bL=lm(b),cL=lm(c),eL=lm(e),fL=lm(f),gL=lm(g),hL=lm(h),iL=lm(i),jL=lm(j),kL=lm(k),lL=lm(l),nL=lm(n),oL=lm(o); vec2 dir=vec2(0.); float len=0.;
 st(dir,len,(1.-pp.x)*(1.-pp.y),bL,eL,fL,gL,jL); st(dir,len,pp.x*(1.-pp.y),cL,fL,gL,hL,kL); st(dir,len,(1.-pp.x)*pp.y,fL,iL,jL,kL,nL); st(dir,len,pp.x*pp.y,gL,jL,kL,lL,oL);
 float r=dot(dir,dir); dir=r<3.05e-5?vec2(1.,0.):dir*inversesqrt(r); len*=.5; len*=len; float s=1./max(abs(dir.x),abs(dir.y)); vec2 l2=vec2(1.+(s-1.)*len,1.-.5*len); float lob=.5-.29*len,clp=1./lob; vec4 S=vec4(0.);
 tap(S,vec2(0,-1)-pp,dir,l2,lob,clp,b); tap(S,vec2(1,-1)-pp,dir,l2,lob,clp,c); tap(S,vec2(-1,1)-pp,dir,l2,lob,clp,i); tap(S,vec2(0,1)-pp,dir,l2,lob,clp,j); tap(S,-pp,dir,l2,lob,clp,f); tap(S,vec2(-1,0)-pp,dir,l2,lob,clp,e); tap(S,vec2(1,1)-pp,dir,l2,lob,clp,k); tap(S,vec2(2,1)-pp,dir,l2,lob,clp,l); tap(S,vec2(2,0)-pp,dir,l2,lob,clp,h); tap(S,vec2(1,0)-pp,dir,l2,lob,clp,g); tap(S,vec2(1,2)-pp,dir,l2,lob,clp,o); tap(S,vec2(0,2)-pp,dir,l2,lob,clp,n);
 vec3 lo=min(min(f,g),min(j,k)),hi=max(max(f,g),max(j,k)),col=clamp(S.rgb/S.a,lo,hi); float gr=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; oC=vec4(col+gr*.012,1.); }`,uniforms:{a:{value:null},uTime:this.u.uTime}}),this.aoM=new Ze({depthTest:!1,depthWrite:!1,vertexShader:na,fragmentShader:`precision highp float; varying vec2 vUv; uniform sampler2D d; uniform vec2 t; uniform vec2 uP; uniform float uR; uniform vec2 uC;
float lz(vec2 u){ return 90./(900.-texture2D(d,u).r*899.9); } vec3 vp(vec2 u,float z){ return vec3(((u*2.-1.)+uC)*uP*z,-z); }
void main(){ float z=lz(vUv); if(z>400.){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv,z); vec2 ex=vec2(t.x,0.),ey=vec2(0.,t.y); vec3 r=vp(vUv+ex,lz(vUv+ex))-p,l=p-vp(vUv-ex,lz(vUv-ex)),u=vp(vUv+ey,lz(vUv+ey))-p,b=p-vp(vUv-ey,lz(vUv-ey)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=uR, sr=min(.12,R/(z*uP.y*2.)), an=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.; if(sr<t.y*1.5){ gl_FragColor=vec4(1.); return; }
 for(int i=0;i<14;i++){ float f=(float(i)+.5)/14.; an+=2.39996; vec2 q=vUv+vec2(cos(an)*uP.y/uP.x,sin(an))*sr*f; float zq=lz(q); vec3 v=vp(q,zq)-p; float vv=dot(v,v),vn=dot(v,n); float w=max(0.,1.-vv/(R*R)); o+=w*w*max(0.,vn-.012*z*.12)/(sqrt(vv)+.02); }
 gl_FragColor=vec4(clamp(1.-o*.6,0.,1.),0.,0.,1.); }`,uniforms:{d:{value:null},t:{value:new K},uP:{value:new K},uC:{value:new K},uR:{value:.5}}}),this.dofM=e(`varying vec2 vUv; uniform sampler2D a,d; uniform vec2 t; uniform float uF,uK,uMax; float lz(float x){ return 90./(900.-x*899.9); } float coc(float z){ return min(uMax,uK*abs(z-uF)/(z*uF)); }
void main(){ float z=lz(texture2D(d,vUv).r),c0=coc(z); vec3 c=texture2D(a,vUv).rgb; float w=1.; float an=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); for(int i=1;i<=22;i++){ float r=sqrt(float(i)/22.)*uMax; an+=2.39996; vec2 q=vUv+vec2(cos(an),sin(an))*r*t; float zs=lz(texture2D(d,q).r),cs=coc(zs); if(zs>z) cs=min(cs,c0*1.6); float k=smoothstep(r-1.,r+1.,cs); vec3 s=min(texture2D(a,q).rgb,vec3(12.)); c+=s*k; w+=k; } gl_FragColor=vec4(c/w,1.); }`,{a:{value:null},d:{value:null},t:{value:new K},uF:{value:30},uK:{value:0},uMax:{value:5}})}resize(e,t,i){this.r.setPixelRatio(1);let n=Math.max(1,window.devicePixelRatio||1),o=[0,9e5,13e5,24e5][this.tier];i=Math.min(i,Math.sqrt(o/(e*t))),this.dpr=i;let s=Math.max(2,Math.round(e*i)),a=Math.max(2,Math.round(t*i)),c=Math.min(n,Math.sqrt([0,0,this.soft?15e5:26e5,this.soft?3e6:52e5][this.tier]/(e*t)),i*2),l=c>i*1.1,u=l?Math.round(e*c):s,h=l?Math.round(t*c):a;if(this.W===s&&this.H===a&&this.OW===u&&this.was===!!this.soft)return;this.OW=u,this.was=!!this.soft,this.W=s,this.H=a,this.r.setSize(u,h,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.u.uRes.value.set(s,a),this.clouds.resize(s,a);let f={type:Zt,minFilter:st,magFilter:st},p=this.tier<2?0:s*a>(this.tier>2?21e5:1e6)||this.soft||this.hand?2:4;this.A?.depthTexture.dispose(),this.A?.dispose(),this.B?.dispose(),this.D?.dispose(),this.L?.dispose(),this.o?.dispose(),this.L=l?new nt(s,a,{depthBuffer:!1,minFilter:st,magFilter:st}):null,this.o=this.tier>2&&!this.soft?new nt(Math.ceil(s/2),Math.ceil(a/2),{format:Ki,depthBuffer:!1,minFilter:st,magFilter:st}):null,this.D=this.tier>2?new nt(s,a,{...f,depthBuffer:!1}):null,this.m?.forEach(m=>m.forEach(d=>d.dispose())),this.A=new nt(s,a,{...f,samples:p,depthTexture:new ni(s,a,Rt),generateMipmaps:!0,minFilter:kt}),this.B=new nt(s,a,{...f,samples:p,depthBuffer:!0}),this.m=[];let g=s,_=a;for(let m=0;m<6;m++)g=Math.max(2,g>>1),_=Math.max(2,_>>1),this.m.push([new nt(g,_,{...f,depthBuffer:!1}),new nt(g,_,{...f,depthBuffer:!1})])}rest(){this.A?.depthTexture.dispose(),this.A?.dispose(),this.B?.dispose(),this.D?.dispose(),this.L?.dispose(),this.o?.dispose(),this.m?.forEach(e=>e.forEach(t=>t.dispose())),this.W=0}end(){this.rest(),this.r.dispose()}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.quadCam)}render(){let e=this.r,t=this.cam;t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0),this.skyM.uniforms.uIV.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),e.info.reset(),this.clouds.render(this.skyM.uniforms.uIV.value),t.layers.set(0),e.setRenderTarget(this.A),e.clear(!0,!0,!1),e.render(this.scene,t),this.u.uScene.value=this.A.texture;let i=this.A;if(this.D&&this.focus){let f=this.dofM.uniforms;f.a.value=this.A.texture,f.d.value=this.A.depthTexture,f.t.value.set(1/this.W,1/this.H),f.uF.value=this.focus,f.uK.value=.11*this.H/2/Math.tan(t.fov*Math.PI/360),f.uMax.value=5.5*this.H/720,this.pass(this.dofM,this.D),i=this.D}let n=this.copyM.uniforms;if(n.k.value=0,this.o&&this.shade!==0){let f=this.aoM.uniforms,p=t.projectionMatrix.elements;f.d.value=this.A.depthTexture,f.t.value.set(1/this.o.width,1/this.o.height),f.uP.value.set(1/p[0],1/p[5]),f.uC.value.set(p[8],p[9]),f.uR.value=Math.max(.35,Math.min(1.6,(this.focus||60)*.03)),this.pass(this.aoM,this.o),n.o.value=this.o.texture,n.t.value.set(1/this.o.width,1/this.o.height),n.k.value=.92}this.copyM.uniforms.a.value=i.texture,this.copyM.uniforms.d.value=this.A.depthTexture,e.setRenderTarget(this.B),t.layers.set(1),e.render(this.scene,t);let o=this.B,s=this.downM.uniforms;for(let f=0;f<6;f++)s.a.value=o.texture,s.t.value.set(1/o.width,1/o.height),s.first.value=f?0:1,this.pass(this.downM,this.m[f][0]),o=this.m[f][0];let a=this.m[5][0],c=this.upM.uniforms;for(let f=4;f>=0;f--)c.a.value=this.m[f][0].texture,c.b.value=a.texture,c.t.value.set(1/a.width,1/a.height),this.pass(this.upM,this.m[f][1]),a=this.m[f][1];let l=this.finM.uniforms;l.a.value=this.B.texture,l.b.value=a.texture,l.s.value=this.m[1][0].texture;let u=this._sp||=new A,h=t.getWorldDirection(this._sd||=new A).dot(this.u.uSunD.value);u.copy(this.u.uSunD.value).multiplyScalar(500).add(t.position).project(t),l.uSunP.value.set(u.x*.5+.5,u.y*.5+.5,this.tier>1&&h>.3?Math.max(0,1-Math.max(0,Math.hypot(u.x,u.y)-1)*1.2):0),l.uGr.value=this.L?0:1,this.pass(this.finM,this.L),this.L&&(this.upsM.uniforms.a.value=this.L.texture,this.pass(this.upsM,null))}};async function sa(r){let e=await fetch(r);if(!e.ok)throw Error(r+" "+e.status);let t=await e.json();e=null;let i=0,n=t.map((h,f)=>{let p=atob(h);t[f]=null;let g=new Uint8Array(p.length);for(let _=0;_<p.length;_++)g[_]=p.charCodeAt(_);return i+=g.length,g});t=null;let o;if(n[0][0]===31&&n[0][1]===139)o=await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();else{let h=new Uint8Array(i),f=0;for(let p of n)h.set(p,f),f+=p.length;o=h.buffer}let s=new DataView(o).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,s))),c=new Uint8Array(o),l=4+s,u=(h,f,p,g)=>{let _=h.BYTES_PER_ELEMENT*(h===Uint8Array?p:1),m=f*p*h.BYTES_PER_ELEMENT,d=new Uint8Array(m),T=m/_;for(let v=0;v<_;v++)for(let R=0,w=l+v*T;R<T;R++)d[R*_+v]=c[w+R];l+=m;let S=new h(d.buffer);if(g)for(let v=g;v<S.length;v++)S[v]+=S[v-g];return S};return{h:a,pos:u(Uint16Array,a.n,3,3),nor:u(Int16Array,a.n,2,2),uv:u(Int16Array,a.n,2,2),day:u(Uint8Array,a.n,4),night:u(Uint8Array,a.n,4),col:u(Uint8Array,a.n,4),idx:u(a.wide?Uint32Array:Uint16Array,a.i,1,1)}}typeof window>"u"&&typeof self<"u"&&(self.onmessage=async r=>{let{id:e,url:t}=r.data;if(!e)return self.postMessage({hi:1});try{let i=await sa(t);self.postMessage({id:e,d:i},[i.pos,i.nor,i.uv,i.day,i.night,i.col,i.idx].map(n=>n.buffer))}catch(i){self.postMessage({id:e,bad:String(i)})}});var Oo=[],Bo=new Map,wg=0,ml=typeof Worker>"u";function Ag(){if(ml)return null;if(Oo.length<2)try{let r=new Worker(new URL("./unpack.js",import.meta.url),{type:"module"});r.busy=0,r.onmessage=e=>{r.ok=!0;let{id:t,d:i,bad:n}=e.data,o=Bo.get(t);o&&(Bo.delete(t),r.busy--,i?o.yes(i):o.no(Error(n)))},r.onerror=e=>{e.preventDefault?.(),r.ok||gl()},r.postMessage({}),Oo.push(r)}catch{return gl(),null}return Oo.reduce((r,e)=>e.busy<r.busy?e:r)}function gl(){if(!ml){ml=!0;for(let r of Oo)r.terminate();Oo.length=0;for(let[r,e]of Bo)Bo.delete(r),sa(e.url).then(e.yes,e.no)}}async function vl(r,e){let t=new URL(`../data/${r}.json?v=${Fn}`,import.meta.url).href,i=Ag();return Rg(r,await(i?new Promise((n,o)=>{let s=++wg;Bo.set(s,{yes:n,no:o,url:t}),i.busy++,i.postMessage({id:s,url:t}),i.ok||setTimeout(()=>{i.ok||gl()},6e3)}):sa(t)),e)}function Rg(r,{h:e,pos:t,nor:i,uv:n,day:o,night:s,col:a,idx:c},l){let u=function(){this.array=null},h=(g,_,m)=>{let d=new Ct(g,_,m);return l?d:d.onUpload(u)},f={p:h(t,3,!0),n:h(i,2,!0),u:h(n,2,!1),d:h(o,4,!0),g:h(s,4,!0),c:h(a,4,!0),i:h(c,1)},p=(g,_)=>{let m=new Xe;return m.setAttribute("position",f.p),m.setAttribute("aN",f.n),m.setAttribute("aUv",f.u),m.setAttribute("aDay",f.d),m.setAttribute("aNight",f.g),m.setAttribute("aCol",f.c),m.setIndex(f.i),m.setDrawRange(g,_),m.boundingSphere=new jt(new A,1e4),m};return{name:r,head:e,geo:p(0,e.st),parts:(e.parts||[]).map(g=>({...g,geo:p(g.s,g.c)}))}}var Or=({vr:r,...e})=>e,Br=r=>r.vr?{VR:""}:{},Cg=`
${Mt}
attribute vec2 aN,aUv; attribute vec4 aDay,aNight,aCol; uniform vec3 uMn,uSz; uniform mat4 uShM; uniform mat3 uPartN; uniform mat4 uPart; uniform float uGrow,uMir,uTwo;
varying vec3 vP,vN,vW,vDay,vNight,vC; varying vec2 vUv; varying float vSun,vM,vK; varying vec4 vSh;
void main(){
  vec3 p=uMn+position*uSz; vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); n=normalize(n);
  vM=floor(aCol.a*255.+.5); vK=aNight.a*255.; vUv=aUv/512.;
  if(vM==6.) p.xz+=vec2(sin(uTime*1.3+p.x*2.+p.y*4.),cos(uTime*1.1+p.z*2.3))*.012*smoothstep(.05,.8,p.y);
  p=(uPart*vec4(p,1.)).xyz; n=uPartN*n;
  float d=length(p.xz); float g=smoothstep(d*.075,d*.075+.3,uGrow); float gy=g*(1.+.12*sin(g*3.1416)); if(p.y>.03) p.y=.03+(p.y-.03)*gy;
  vP=p; vC=aCol.rgb*aCol.rgb; vDay=aDay.rgb*aDay.rgb*2.; vNight=aNight.rgb*aNight.rgb*3.; vSun=aDay.a;
  if(uMir>.5) p.y=-p.y; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=n; vSh=uShM*vec4(p+n*uTwo*.075,1.); /* thin sheets step off their own shadow */ gl_Position=projectionMatrix*viewMatrix*w; }`,Pg=`
${Mt}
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
  oC=vec4(col,1.); }`;function aa(r){return new Ze({defines:Br(r),glslVersion:Ft,vertexShader:Cg,fragmentShader:Pg.replace("precision highp sampler2DShadow;","precision highp sampler2DShadow;"),uniforms:{...Or(r),uMn:{value:new A},uSz:{value:new A(1,1,1)},uShM:{value:new Ue},uSh:{value:null},uShOn:{value:0},uDay:{value:1},uFog:{value:.0012},uSeed:{value:0},uGrow:{value:1.5},uSunL:{value:new A(.55,.72,.42).normalize()},uNM:{value:new Le},uSunCol:{value:new De(2.2,1.76,1.22)},uAmb:{value:new De(.58,.67,.82)},uPart:{value:new Ue},uPartN:{value:new Le},uPick:{value:0},uUnit:{value:1},uMir:{value:0},uTwo:{value:0},uPickR:{value:new rt}}})}var Lg=[0,.3837,.494,.5805,.6502,.7099,.7624,.807,.8484,.8803,.9067,.9315,.95,.966,.9784,.9868,.9936,.9982,.9995,1,.9993,.9966,.9916,.9857,.9784,.97,.9591,.9482,.9341,.9194,.9034,.8843,.8638,.8429,.8217,.7979,.7746,.7486,.7187,.6882,.6558,.6225,.5821,.5365,.4891,.4294,.3678,.2828,0],fr=10.9,zo=11.5,ua=17.54,zr=Lg.map(r=>r*r);for(let r=0;r<4;r++)zr=zr.map((e,t)=>t&&t<48?(zr[t-1]+2*e+zr[t+1])/4:e);var la=r=>r<0?-zr[-r]:r>48?-zr[96-r]:zr[r],_l=r=>{let e=Math.min(48,Math.max(0,(r+zo)/(zo+ua)*48)),t=Math.min(47,Math.floor(e)),i=e-t,n=la(t-1),o=la(t),s=la(t+1),a=la(t+2);return fr*fr*(o+.5*i*(s-n+i*(2*n-5*o+4*s-a+i*(3*(o-s)+a-n))))},Dg=r=>Math.sqrt(Math.max(0,_l(r))),Ug=r=>{let t=Math.max(-zo,r-.35),i=Math.min(ua,r+.35);return(_l(i)-_l(t))/(i-t)/2};function Fd(r,e,t,i){let n=[],o=[],s=[];for(let c=0;c<=i;c++){let l=c/i,u=r<0?r*Math.cos(l*Math.PI/2):e*Math.sin(l*Math.PI/2),h=Dg(u),f=Ug(u);for(let p=0;p<=t;p++){let g=p/t*Math.PI*2;n.push(Math.sin(g)*h,u,Math.cos(g)*h);let _=h<.02?0:1,m=_?new A(Math.sin(g)*h,-f,Math.cos(g)*h).normalize():new A(0,Math.sign(u),0);o.push(m.x,m.y,m.z)}}for(let c=0;c<i;c++)for(let l=0;l<t;l++){let u=c*(t+1)+l;s.push(u,u+1,u+t+1,u+1,u+t+2,u+t+1)}let a=new Xe;return a.setAttribute("position",new Ce(n,3)),a.setAttribute("normal",new Ce(o,3)),a.setIndex(s),a}var Od="varying vec3 vO,vN,vW,vNw; varying vec4 vC; uniform mat3 uEN; void main(){ vO=position; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normal); vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }",Ig=`
${Mt}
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
 }`,Fg=`
${Mt}
uniform vec3 uCol; uniform float uRough,uEmit,uBev,uMidY,uPil,uWipe; varying vec3 vO,vN,vW,vNw; varying vec4 vC; layout(location=0) out highp vec4 oC;
void main(){ float lead=uWipe-vO.x-vO.y*.35; if(uBev>.5&&lead<0.) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); if(!gl_FrontFacing)N=-N; if(uBev>.5) N=normalize(N+vec3((vn(vO.xy*1.1+3.)-.5)*.22,(vO.y-uMidY)*uPil+(vn(vO.xy*1.4)-.5)*.16,0.)*step(.9,abs(vN.z))); vec3 r=reflect(-V,N); float F=pow(1.-max(0.,dot(N,V)),5.); vec3 e=env(r,uRough); e=mix(vec3(dot(e,vec3(.45,.45,.1)))*vec3(1.06,1.,.9),e,.25); e*=.55+.75*smoothstep(-.5,.6,r.y); vec3 c=e*mix(uCol,vec3(1.),F)*1.15; c+=uCol*.10; float bev=smoothstep(.97,.55,abs(vN.z)); c=mix(c,c*vec3(1.25,.30,.07)+vec3(.55,.05,.0)*uEmit,bev*uBev); c+=uCol*uEmit; if(uBev>.5){ float g=fract(uTime*.05)*36.-18.-vO.x-vO.y*.9; c+=vec3(1.7,1.05,.28)*exp(-g*g*1.6)*.8+vec3(4.,2.9,1.3)*exp(-lead*3.2); }
#ifdef VR
 c=grade(c);
#endif
 oC=vec4(c,1.); }`;function Ml(r,e="#ffd58c",t=.16){return new Ze({defines:Br(r),glslVersion:Ft,vertexShader:Od,fragmentShader:Fg,side:dt,uniforms:{...Or(r),uCol:{value:new De(e)},uRough:{value:t},uEmit:{value:.03},uBev:{value:0},uMidY:{value:0},uPil:{value:0},uWipe:{value:99}}})}var ca=[];function xl(r){if(r=+r,ca[r])return ca[r];let e=[72,128,44][r],t=[32,56,18][r],i=r>1,n=(s,a=i?44:180)=>{let c=[],l=[],u=[];for(let f=0;f<s.length;f++){let p=s[f],g=s[(f+1)%s.length],_=g[1]-p[1],m=-(g[0]-p[0]),d=Math.hypot(_,m),T=c.length/3;for(let S=0;S<=a;S++){let v=S/a*Math.PI*2,R=Math.sin(v),w=Math.cos(v);for(let C of[p,g])c.push(R*C[0],C[1],w*C[0]),l.push(R*_/d,m/d,w*_/d)}for(let S=0;S<a;S++){let v=T+S*2;u.push(v,v+2,v+1,v+1,v+2,v+3)}}let h=new Xe;return h.setAttribute("position",new Ce(c,3)),h.setAttribute("normal",new Ce(l,3)),h.setIndex(u),h},o=(s,a,c,l,u=i?5:10)=>[...Array(u)].map((h,f)=>{let p=-f/u*Math.PI*2;return[s+Math.cos(p)*c,a+Math.sin(p)*l]});return ca[r]={bowl:Fd(-zo,0,e,t),lid:Fd(0,ua,e,t),ringB:n(o(fr-.02,-.17,.2,.17)),ringL:n(o(fr-.02,.17,.17,.15)),bead:new Lo(.1,10,8),knob:new Lo(1,i?10:32,i?7:20),hinge:new Us(.34,.34,2.4,i?8:24).rotateZ(Math.PI/2)},ca[r]}var Nd=r=>r?r.reduce((e,t)=>[e[0]+t[0]*t[3],e[1]+t[1]*t[3],e[2]+t[2]*t[3]],[0,0,0]):null,Ng=[.6,.52,.33],Og=[.1,.22,.12],Bg,yl=new Vi(new Uint8Array([128,128,128,255]),1,1);yl.needsUpdate=!0;var Un=class{constructor(e,{glass:t=!1,tint:i="#eaf6ff",line:n="#fff1cc",scale:o=1,high:s=!0,name:a,lid:c,bowl:l,lift:u=0}){this.name=a,this.high=+s,this.root=new Et,this.root.scale.setScalar(o),this.spinner=new Et,this.root.add(this.spinner),this.shell=new Et,this.root.add(this.shell),this.shellA=0,this.s={open:0,day:0,grow:1.6,alpha:1,fill:0,sk:0},this.scale=o,this.shared=e,this.drag=0,this.angle=0,this.parts=[],this.lift=u,this.real=[];let h=xl(s),f=new De("#ffd58c");this.glassU={uTint:{value:new De(i)},uLine:{value:new De(n)},uCol:{value:f},uGlass:{value:t?1:0},uEtch:{value:1},uDeep:{value:1},uAlpha:{value:1},uDay:{value:0},uIn:{value:1},uSkin:{value:yl},uSk:{value:0},uFill:{value:0},uRe:{value:0},uE:{value:[Nd(c)||Ng,Nd(l)||Og].map(d=>new A(...d))}};let p=d=>new Ze({defines:Br(e),glslVersion:Ft,vertexShader:Od,fragmentShader:Ig,side:d,transparent:!0,depthWrite:!t,premultipliedAlpha:!0,blending:mr,blendSrc:d===ct?gr:vr,blendDst:Ti,uniforms:{...Or(e),...this.glassU,uInv:{value:new Ue},uMod:{value:new Ue}}});this.glass=[],this.lid=new Et,this.lid.position.set(0,0,-fr);let g=this.lidIn=new Et;g.position.z=fr,this.lid.add(g),this.shell.add(this.lid);let _=(d,T)=>{for(let S of[ct,Ut]){let v=new Ke(d,p(S));e.vr||v.layers.set(1),v.renderOrder=S===ct?0:1,v.frustumCulled=!1,v.onBeforeRender=()=>{v.material.uniforms.uMod.value.copy(v.matrixWorld),v.material.uniforms.uInv.value.copy(v.matrixWorld).invert(),v.material.uniformsNeedUpdate=!0},T.add(v),this.glass.push(v)}};_(h.bowl,this.shell),_(h.lid,g),this.gold=Ml(e),this.gold.uniforms.uCol.value=f,this.goldMeshes=[];let m=(d,T,S=0,v=0,R=0,w=1)=>{let C=new Ke(d,this.gold);return C.position.set(S,v,R),C.scale.setScalar(w),C.frustumCulled=!1,T.add(C),this.goldMeshes.push(C),C};if(m(h.ringB,this.shell),m(h.ringL,g),m(h.knob,g,0,ua+.12,0,.36),m(h.knob,this.shell,0,-zo-.16,0,.38),!u)for(let d of[-1.6,1.6])m(h.hinge,this.shell,d,0,-fr-.16)}far(e){if(e===!!this.isFar)return;this.isFar=e;let t=xl(this.high),i=xl(2);for(let n of[...this.glass,...this.goldMeshes])for(let o in t)if(n.geometry===(e?t:i)[o]){n.geometry=(e?i:t)[o];break}}setSkin(e){this.glassU.uSkin.value=e}setWorld(e){this.world=e;let t=this.wm=aa(this.shared);t.uniforms.uMn.value.fromArray(e.head.mn),t.uniforms.uSz.value.fromArray(e.head.sz),t.uniforms.uSeed.value=(this.name||"x").length*1.37,(e.head.mir||e.head.two)&&(t.side=dt,t.uniforms.uTwo.value=1),this.holder=new Et,this.holder.position.y=-.12,this.spinner.add(this.holder);let i=new Le,n=new Ue,o=new Le,s=(a,c)=>{let l=new Ke(a,t);return l.frustumCulled=!1,l.onBeforeRender=()=>{i.setFromMatrix4(l.matrixWorld),t.uniforms.uNM.value.copy(i).multiplyScalar(1/(this.scale*(this.root.parent?.scale.x||1))),t.uniforms.uUnit.value=this.scale,t.uniforms.uPart.value.copy(c?c.m:n),c?t.uniforms.uPartN.value.setFromMatrix4(c.m):t.uniforms.uPartN.value.copy(o),t.uniformsNeedUpdate=!0},this.holder.add(l),l};if(e.head.mir){let a=new Ke(new Ds(5.76,72).rotateX(-Math.PI/2),new Ze({defines:Br(this.shared),glslVersion:Ft,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{...Or(this.shared),uDay:t.uniforms.uDay},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${Mt}
varying vec3 vW; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW); vec2 q=vW.xz*2.2; float t=uTime*.25; vec2 g=vec2(vn(q+t)-vn(q+vec2(.15,0.)+t),vn(q-t+7.)-vn(q+vec2(0.,.15)-t+7.)); vec3 n=normalize(vec3(g.x*.10,1.,g.y*.10)); float F=.03+.97*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.05)*F*(.25+.75*uDay)*.8,.16+F*.5);
#ifdef VR
 oC.rgb=grade(oC.rgb/max(oC.a,.01))*oC.a;
#endif
 }`}));a.position.y=.012,a.frustumCulled=!1,this.holder.add(a);let c=new Xe;for(let u in e.geo.attributes)c.setAttribute(u,e.geo.attributes[u]);c.setIndex(e.geo.index),c.setDrawRange(0,e.head.mir),c.boundingSphere=e.geo.boundingSphere;let l=t.clone();for(let u in t.uniforms)l.uniforms[u]=u==="uPart"||u==="uPartN"||u==="uMir"?l.uniforms[u]:t.uniforms[u];l.uniforms.uMir.value=1,l.uniforms.uPart={value:n},l.uniforms.uPartN={value:o},this.mirror=new Ke(c,l),this.mirror.frustumCulled=!1,this.holder.add(this.mirror)}if(e.head.pane){let a=new Xe;for(let l of["position","aN","aCol"])a.setAttribute(l,e.geo.attributes[l]);a.setIndex(e.geo.index),a.setDrawRange(e.head.pane.s,e.head.pane.c),a.boundingSphere=e.geo.boundingSphere;let c=new Ke(a,new Ze({defines:Br(this.shared),glslVersion:Ft,side:dt,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{...Or(this.shared),uDay:t.uniforms.uDay,uGrow:t.uniforms.uGrow,uMn:t.uniforms.uMn,uSz:t.uniforms.uSz},vertexShader:`${Mt}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; uniform float uGrow; varying vec3 vW,vNw,vC; void main(){ vec3 p=uMn+position*uSz; float d=length(p.xz),g=smoothstep(d*.075,d*.075+.3,uGrow); if(p.y>.03) p.y=.03+(p.y-.03)*g*(1.+.12*sin(g*3.1416)); vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vC=aCol.rgb*aCol.rgb; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Mt}
varying vec3 vW,vNw,vC; uniform float uDay; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vNw); if(dot(n,V)<0.) n=-n; float F=.04+.96*pow(1.-max(0.,dot(V,n)),5.); oC=vec4(env(reflect(-V,n),.04)*F*(.3+.7*uDay)+vC*.07*(.25+.75*uDay),.09+F*.5);
#ifdef VR
 oC.rgb=grade(oC.rgb/max(oC.a,.01))*oC.a;
#endif
 }`}));c.frustumCulled=!1,c.renderOrder=2,this.holder.add(c)}this.main=s(e.geo),this.parts=e.parts.map(a=>{let c={...a,m:new Ue,ax:new A(...a.axis)};return c.mesh=s(a.geo,c),c})}clear(){this.world&&(this.spinner.remove(this.holder),this.holder.traverse(e=>e.isMesh&&e.geometry.dispose()),this.sh?.depthTexture.dispose(),this.sh?.dispose(),this.sh=this.world=this.holder=this.main=this.mirror=this.wm=null,this.parts=[])}clearShell(){for(let e of this.real)e.parent.remove(e),e.geometry.dispose();this.real.length&&this.show(!0),this.real=[]}show(e){this.shown=e;for(let t of this.glass)t.visible=e;for(let t of this.goldMeshes)t.visible=e}shellMaterials(e,t){let i=`${Mt}
attribute vec2 aN; attribute vec4 aCol; uniform vec3 uMn,uSz; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; void main(){ vec3 n=vec3(aN.x,1.-abs(aN.x)-abs(aN.y),aN.y); if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.); vO=uMn+position*uSz; vC=aCol.rgb*aCol.rgb; vec4 q=modelMatrix*vec4(vO,1.); vW=q.xyz; vNw=normalize(mat3(modelMatrix)*normalize(n)); vP4=projectionMatrix*viewMatrix*q; gl_Position=vP4; }`,n={...Or(this.shared),uMn:{value:e},uSz:{value:t},uDay:this.glassU.uDay,uAlpha:this.glassU.uAlpha},o=(s,a)=>new Ze({glslVersion:Ft,side:dt,defines:Br(this.shared),uniforms:{...n,uUp:{value:s}},vertexShader:i,fragmentShader:`${Mt}
uniform sampler2D uScene; uniform float uDay,uUp,uLod; varying vec3 vW,vNw,vC,vO; varying vec4 vP4; layout(location=0) out highp vec4 oC;
void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); bool back=dot(N,V)<0.; if(back) N=-N; N=normalize(N+(vec3(vn(vO.xy*2.3+vO.z),vn(vO.yz*2.1+5.),vn(vO.zx*2.2+9.))-.5)*${a?".10":".05"}); vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay,nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.);
 ${a?`vec3 c=env(rf,.08)*1.15*mix(vec3(1.,.69,.26),vec3(1.),F*.6)*(.30+.80*day)+vec3(1.,.62,.20)*(.05+.34*df*day)+vec3(1.,.80,.45)*pow(max(0.,dot(rf,kl)),50.)*1.8*day; if(uUp>.5) c+=vec3(1.,.55,.16)*.12*(1.-uDay)*exp(-max(0.,vO.y)*.14);
#ifdef VR
 c=grade(c);
#endif
 oC=vec4(c,1.);`:`vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; if(uUp<.5) li=li*1.45+.16; vec3 cc=deep(vC); vec3 col=cc*li*day+coat(rf,N,V,nv,day)+pow(max(0.,dot(rf,kl)),160.)*2.2*day; 
#ifndef VR
 if(uUp>.5){ float T=back?.34:mix(.80,.36,uDay); vec3 sc=textureLod(uScene,vP4.xy/vP4.w*.5+.5-normalize((viewMatrix*vec4(N,0.)).xyz).xy*.012,1.1*uLod).rgb; col=mix(col,sc*(cc*1.15+.06)+cc*env(-V,.5)*(back?.5:.08)*day+through(cc,V)+coat(rf,N,V,nv,day)*.8,T); col+=cc*vec3(1.,.62,.26)*.34*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); }
#else
 col=grade(col);
#endif
 oC=vec4(col,1.);`} }`});return this.shared.vr?[this.stained(n,i),o(1,!0),o(0,!1),o(0,!0)]:[o(1,!1),o(1,!0),o(0,!1),o(0,!0)]}stained(e,t){let i=(n,o)=>new Ze({defines:{VR:""},glslVersion:Ft,side:dt,transparent:!0,depthWrite:!1,blending:mr,uniforms:e,vertexShader:t,...n,fragmentShader:`${Mt}
uniform float uDay; varying vec3 vW,vNw,vC,vO; layout(location=0) out highp vec4 oC; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vNw); bool back=dot(N,V)<0.; if(back) N=-N; float nv=max(.001,dot(N,V)),F=.045+.955*pow(1.-nv,5.); ${o} }`});return[i({blendSrc:Xo,blendDst:Wo},"float m=max(vC.r,max(vC.g,vC.b)); vec3 t=mix(vC,vC/max(m,.05),.45)*1.05+.05; t=mix(t,t*.55,1.-nv); oC=vec4(pow(clamp(t,0.,1.),vec3(.42)),1.);"),i({blendSrc:gr,blendDst:Ti},"vec3 rf=reflect(-V,N),kl=normalize(vec3(-.45,.62,.64)); float df=max(0.,dot(N,kl)),day=.20+.80*uDay; vec3 li=sky(N,.8)*.60+(uSunC*.35+vec3(.72,.66,.56))*df*1.15; float body=back?.22:mix(.30,.42,uDay); vec3 c=vC*li*day*body+env(rf,.03)*(F+.03)*1.2*day*(back?.4:1.)+pow(max(0.,dot(rf,kl)),110.)*1.5*day; c+=vC*vec3(1.,.62,.26)*.42*(1.-uDay)*(1.-.55*smoothstep(0.,15.,vO.y)); c=grade(c); oC=vec4(c,clamp(body*.8+F*.5,0.,1.));")]}setShell(e){if(this.real.length)return;this.show(!1),this.worn=e.name;let t=this.shellMaterials(new A(...e.head.mn),new A(...e.head.sz));for(let i of e.head.cut){let n=new Xe;for(let a of["position","aN","aCol"])n.setAttribute(a,e.geo.attributes[a]);n.setIndex(e.geo.index),n.setDrawRange(i.s,i.c),n.boundingSphere=e.geo.boundingSphere;let o=i.name.startsWith("lid"),s=[t[(o?0:2)+i.name.endsWith("Gold")]].flat();s.forEach((a,c)=>{let l=new Ke(n,a);this.shared.vr||l.layers.set(1),l.renderOrder=c+(s.length>1?3:0),l.frustumCulled=!1,(o?this.lidIn:this.shell).add(l),this.real.push(l)})}}bakeShadow(e,t){let i=this.world;if(!i||this.sh)return;let n=this.sh=new nt(t,t,{depthTexture:new ni(t,t,Rt)});n.depthTexture.compareFunction=Zi,n.depthTexture.magFilter=n.depthTexture.minFilter=st;let o=new Wi(-10.6,10.6,10.6,-10.6,1,60),s=new A(.55,.72,.42).normalize();o.position.copy(s).multiplyScalar(30).add(new A(0,1.4,0)),o.lookAt(0,1.4,0),o.updateMatrixWorld();let a=Bg||=new Ze({side:dt,uniforms:{uMn:{value:null},uSz:{value:null}},vertexShader:"uniform vec3 uMn,uSz; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(uMn+position*uSz,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),c=new Ai,l=new Ke(i.geo,a);a.uniforms.uMn.value=this.wm.uniforms.uMn.value,a.uniforms.uSz.value=this.wm.uniforms.uSz.value,l.frustumCulled=!1,c.add(l);let u=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(c,o),e.setRenderTarget(u),this.wm.uniforms.uShM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),this.wm.uniforms.uSh.value=n.depthTexture,this.wm.uniforms.uShOn.value=1}tick(e,t,i=0){let n=this.s,o=n.open*n.open*(3-2*n.open);if(this.spinner.rotation.y=this.angle,this.lid.rotation.x=this.lift?0:-o*2.4,this.lid.position.y=this.lift,n.open>.015||this.opening){let l=i+Math.round((this.shellA-i)/6.28318)*6.28318;this.shellA+=(l-this.shellA)*(1-Math.exp(-e*2.6))}else this.shellA+=e*.07;if(this.shell.rotation.y=this.shellA,this.shown!==!1){let l=n.open>.004||n.alpha<.99||this.glassU.uGlass.value>.5;for(let u of this.glass)u.material.side===ct&&(u.visible=l)}let s=1-Math.exp(-e*3);n.fill+=((this.world?1:0)-n.fill)*s,n.sk+=((this.glassU.uSkin.value===yl||this.next?0:1)-n.sk)*(1-Math.exp(-e*6));let a=this.glassU;a.uDay.value=n.day,a.uAlpha.value=n.alpha,a.uFill.value=n.fill,a.uSk.value=n.sk;let c=this.wm?.uniforms;c&&(c.uDay.value=n.day,c.uGrow.value=n.grow);for(let l of this.parts)l.kind==="spin"?l.m.makeTranslation(...l.pivot).multiply(new Ue().makeRotationAxis(l.ax,t*l.speed)).multiply(new Ue().makeTranslation(-l.pivot[0],-l.pivot[1],-l.pivot[2])):l.kind==="bob"&&l.m.makeTranslation(0,Math.sin(t*l.speed+l.pivot[0])*l.axis[1],0)}};var Sl=1024,ha=class{constructor(e,t,i){this.n=i>2?23e4:i>1?15e4:6e4,this.shared=e,this.world=t,this.mesh=new Et,this.ready=!1,this.vis=0,this.hit=new A(0,-99,0)}build(){if(this.busy)return;this.busy=!0;let{head:e,geo:t,pos:i}=this.world,n=this.n,o=t.attributes,s={build:1,n,st:e.st,mn:e.mn,sz:e.sz,pos:o.position.array,col:o.aCol.array,day:o.aDay.array,night:o.aNight.array,idx:t.index.array},a=l=>{this.alive=!0,l.o?(this.attr.array.set(l.o),this.attr.needsUpdate=!0,this.sorting=!1,this.sorted=!0):this.make(l)},c=()=>{this.alive||this.wk?.local||(this.wk={local:!0,postMessage:l=>import("./splat-worker.js").then(u=>setTimeout(()=>u.handle(l,a),0))},this.wk.postMessage(s))};try{let l=this.wk=new Worker(new URL("./splat-worker.js",import.meta.url),{type:"module"});l.onmessage=u=>a(u.data),l.onerror=u=>{u.preventDefault?.(),c()},l.postMessage(s)}catch{c()}}make({c0:e,c1:t,c2:i,c3:n,H:o}){let s=(h,f,p)=>{let g=new Vi(h,Sl,o,p,f);return g.internalFormat=f===St?"RGBA32F":"RGBA8",g.needsUpdate=!0,g},a=new Uo;a.setAttribute("position",new Ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);let c=new Uint32Array(this.n);for(let h=0;h<this.n;h++)c[h]=h;this.attr=new ar(c,1),this.attr.gpuType=Yi,this.attr.setUsage(mc),a.setAttribute("aI",this.attr),a.instanceCount=this.n,this.mu={t0:{value:s(e,St,vt)},t1:{value:s(t,St,vt)},t2:{value:s(i,At,vt)},t3:{value:s(n,At,vt)},uK:{value:0},uDay:{value:0},uHit:{value:this.hit},uVP:{value:new K}};let l=new Ze({glslVersion:Ft,side:dt,transparent:!0,depthWrite:!1,depthTest:!0,blending:mr,blendSrc:gr,blendDst:Ti,uniforms:{...this.shared,...this.mu},vertexShader:`${Mt}
precision highp sampler2D; in uint aI; uniform sampler2D t0,t1,t2,t3; uniform float uK,uDay; uniform vec3 uHit; uniform vec2 uVP; out vec2 vQ; out vec4 vCol;
void main(){ ivec2 id=ivec2(int(aI)%${Sl},int(aI)/${Sl}); vec4 a=texelFetch(t0,id,0),b=texelFetch(t1,id,0),c=texelFetch(t2,id,0),e=texelFetch(t3,id,0); vec3 p=a.xyz,n=normalize(b.xyz+1e-5); float r=b.w;
 // scatter: the city lifts off into a slow galaxy and settles again
 float k=clamp(uK*1.55-.55*r-length(p.xz)*.012,0.,1.); k=k*k*(3.-2.*k); float an=atan(p.z,p.x)+(1.2+r*2.)*k*1.4+uTime*(.05+.10*r)*k; float rad=mix(length(p.xz),2.4+pow(r,.6)*17.+sin(r*57.)*1.4,k); vec3 g=vec3(cos(an)*rad,(p.y*.35+sin(an*2.+r*9.+uTime*.3)*1.5*r+(fract(r*37.)-.5)*(5.5-3.5*r)+2.2),sin(an)*rad); vec3 q=mix(p,g,k); q.y+=sin(k*3.14159)*(2.+5.*fract(r*13.));
 vec3 dh=q-uHit; float hd=length(dh); float push=exp(-hd*hd*.42); q+=normalize(dh+vec3(0.,.4,0.))*push*1.7; q+=.05*push*sin(uTime*9.+r*60.);
 vec4 cv=modelViewMatrix*vec4(q,1.); vec4 cp=projectionMatrix*cv; if(cv.z>-.2){gl_Position=vec4(0.,0.,2.,1.);return;}
 vec3 u=normalize(abs(n.y)<.9?cross(vec3(0.,1.,0.),n):vec3(1.,0.,0.)),v=cross(n,u); float s=a.w*(1.+k*(.25+1.2*step(.985,r))+push*.6)*smoothstep(0.,.06,uK+.03); float th=mix(.12,1.,max(k,push)); mat3 M=mat3(modelViewMatrix)*mat3(u*s,v*s,n*s*th);
 float fx=projectionMatrix[0][0]*uVP.x*.5,fy=projectionMatrix[1][1]*uVP.y*.5; mat3x2 J=mat3x2(fx/-cv.z,0.,0.,fy/-cv.z,fx*cv.x/(cv.z*cv.z),fy*cv.y/(cv.z*cv.z)); mat3x2 T=J*M; float A=dot(vec3(T[0].x,T[1].x,T[2].x),vec3(T[0].x,T[1].x,T[2].x))+.35,D=dot(vec3(T[0].y,T[1].y,T[2].y),vec3(T[0].y,T[1].y,T[2].y))+.35,B=dot(vec3(T[0].x,T[1].x,T[2].x),vec3(T[0].y,T[1].y,T[2].y));
 float mid=.5*(A+D),rd=length(vec2(.5*(A-D),B)),l1=mid+rd,l2=max(mid-rd,.1); vec2 dv=abs(B)<1e-5?(A>D?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(B,l1-A)); vec2 e1=min(sqrt(l1)*2.2,400.)*dv,e2=min(sqrt(l2)*2.2,400.)*vec2(dv.y,-dv.x);
 vQ=position.xy*2.2; gl_Position=vec4(cp.xy/cp.w+(position.x*e1+position.y*e2)/uVP*2.,cp.z/cp.w,1.);
 vec3 dc=c.rgb*c.rgb*3.,nc=e.rgb*e.rgb*3.; vec3 col=mix(nc,dc,uDay); vec3 tint=mix(vec3(1.,.72,.34),vec3(.45,.85,1.),fract(r*7.)); col=mix(col,col*.8+tint*(.10+1.6*step(.97,fract(r*91.))),k*.75); col+=vec3(1.,.55,.15)*push*1.3; vCol=vec4(col,c.a*mix(1.,.72,k)*smoothstep(0.,.10,uK+.02)); }`,fragmentShader:"precision highp float; in vec2 vQ; in vec4 vCol; layout(location=0) out highp vec4 o; void main(){ float d=dot(vQ,vQ); if(d>4.84) discard; float a=exp(-.5*d)*vCol.a; if(a<.004) discard; o=vec4(vCol.rgb*a,a); }"});l.defaultAttributeValues={};let u=new Ke(a,l);u.frustumCulled=!1,u.renderOrder=5,this.mesh.add(u),this.ready=!0}update(e,t,i,n,o,s){if((e>.001||o.want.splat>0)&&this.build(),this.mesh.visible=e>.012&&!!this.sorted,!this.ready||this.sorted&&!this.mesh.visible)return;let a=this.mu;a.uK.value=Math.max(0,(e-.12)/.88),a.uDay.value=t,a.uVP.value.set(o.stage.W,o.stage.H);let c=o.touch,l=this._i||=new Ue;l.copy(n.matrixWorld).invert();let u=this._t||=new A;c?(u.copy(c).applyMatrix4(l),this.hit.lerp(u,1-Math.exp(-7*s))):this.hit.y-=s*14;let h=this._d||=new A;i.getWorldDirection(h).transformDirection(l);let f=this._l;!this.sorting&&(!f||f.dot(h)<.9995)&&(this._l=h.clone(),this.sorting=!0,this.wk.postMessage({d:[h.x,h.y,h.z]}))}};var Si=[{id:"hub-plaza",bin:"hub",full:!0,shell:"hubshell",pal:"dusk",lid:[[.937,.89,.796,.46],[.938,.769,.487,.31],[.941,.564,.13,.23]],bowl:[[.723,.687,.614,.44],[.793,.753,.674,.42],[.764,.477,.132,.14]]},{id:"private-room",bin:"room",full:!0,shell:"roomshell",pal:"morning",lid:[[.027,.076,.351,.56],[.096,.253,.704,.33],[.605,.761,.926,.1]],bowl:[[.014,.025,.093,.67],[.618,.435,.173,.17],[.703,.496,.197,.16]]},{id:"desert",heavy:!0,bin:"desert",full:!0,shell:"desertshell",pal:"desert",lid:[[.839,.409,.067,.42],[.847,.767,.624,.31],[.498,.161,.036,.27]],bowl:[[.714,.208,.036,.53],[.852,.52,.207,.26],[.397,.093,.027,.21]]},{id:"city-of-brass",bin:"brass",full:!0,shell:"brassshell",pal:"brass",lid:[[.379,.025,.025,.42],[.667,.084,.041,.31],[.872,.555,.157,.27]],bowl:[[.104,.073,.046,.45],[.156,.108,.069,.28],[.646,.411,.116,.27]]},{id:"dealership",heavy:!0,bin:"dealer",full:!0,shell:"dealershell",pal:"golden",lid:[[.685,.018,.018,.5],[.311,.006,.01,.33],[.924,.887,.849,.17]],bowl:[[.097,.102,.112,.67],[.224,.236,.258,.17],[.639,.016,.016,.17]]},{id:"fashion-district",heavy:!0,bin:"fashion",full:!0,shell:"fashionshell",pal:"rose",lid:[[.926,.697,.559,.86],[.825,.248,.287,.08],[.763,.23,.265,.06]],bowl:[[.395,.02,.075,.37],[.323,.016,.061,.34],[.772,.433,.262,.29]]},{id:"streamer-studio",bin:"studio",full:!0,shell:"studioshell",pal:"stage",lid:[[.21,.067,.518,.9],[.815,.815,.962,.06],[.692,.692,.822,.04]],bowl:[[.02,.018,.033,.8],[.587,.379,.137,.1],[.415,.097,.917,.1]]},{id:"christmas-snow-globe",bin:"snow",full:!0,shell:"snowshell",pal:"snow",lid:[[.822,.9,.949,.52],[.562,.019,.06,.26],[.506,.016,.053,.22]],bowl:[[.83,.849,.885,.48],[.612,.02,.065,.28],[.52,.017,.055,.24]]},{id:"library",bin:"library",shell:"libshell",pal:"golden"},{id:"museum",bin:"museum",full:!0,shell:"museumshell",pal:"pearl",lid:[[.875,.856,.837,.57],[.027,.085,.403,.3],[.338,.503,.774,.13]],bowl:[[.864,.844,.825,.78],[.027,.086,.409,.15],[.871,.599,.241,.07]]},{id:"oak-forest",heavy:!0,bin:"forest",full:!0,shell:"forestshell",pal:"forest",lid:[[.35,.604,.096,.49],[.069,.27,.059,.38],[.825,.64,.149,.13]],bowl:[[.056,.154,.049,.45],[.131,.243,.07,.42],[.694,.536,.125,.13]]},{id:"shooting-range",bin:"range",full:!0,shell:"rangeshell",pal:"noon",lid:[[.155,.165,.201,.51],[.03,.166,.753,.25],[.025,.141,.644,.24]],bowl:[[.068,.076,.099,.5],[.165,.184,.239,.49],[.808,.597,.245,.01]]},{id:"garden",bin:"garden",full:!0,shell:"gardenshell",pal:"morning",lid:[[.284,.606,.425,.46],[.873,.406,.484,.29],[.938,.849,.829,.25]],bowl:[[.517,.681,.585,.44],[.406,.587,.494,.32],[.61,.766,.663,.24]]},{id:"new-years-countdown",bin:"newyear",full:!0,shell:"newyearshell",pal:"party",lid:[[.017,.035,.183,.4],[.021,.042,.214,.39],[.029,.054,.262,.21]],bowl:[[.019,.031,.097,.41],[.014,.023,.073,.34],[.873,.608,.208,.25]]},{id:"aurora-glass",bin:"aurora",full:!0,shell:"aurorashell",pal:"aurora",lid:[[.197,.416,.814,.44],[.518,.39,.956,.36],[.078,.478,.548,.2]],bowl:[[.455,.663,.734,.4],[.575,.743,.855,.37],[.651,.84,.966,.24]]},{id:"sky-falls",bin:"falls",full:!0,shell:"fallsshell",pal:"golden",lid:[[.097,.503,.598,.59],[.441,.952,.885,.31],[1,1,1,.1]],bowl:[[.196,.552,.493,.46],[.164,.464,.414,.35],[.496,.862,.751,.19]]},{id:"the-atelier",bin:"atelier",full:!0,shell:"ateliershell",pal:"brass",lid:[[.164,.069,.509,.77],[.727,.018,.089,.12],[.952,.593,.101,.11]],bowl:[[.228,.042,.44,.45],[.025,.086,.458,.44],[.825,.562,.193,.11]]},{id:"ever-mall",heavy:!0,bin:"evermall",glass:!0,full:!0,lift:1.59,tint:"#e2fbf8",line:"#ffe2a0",pal:"dusk"}],zt=Si.length,El=[[0,0,0,1],[31,-6,6,.42],[22,-16,20,.2],[-47,-4,-40,.66],[-22,-13,16,.3],[18,26,-72,.7],[-84,25,-100,.95],[78,6,-92,.95],[41,17,-34,.62],[-12,30,-90,.6],[-31,15,-16,.5]],Ho=26,fa=64,da=.62,di=(r,e,t)=>r+(e-r)*t,Ri=(r,e)=>1-Math.exp(-r*e),zg={1:{light:2,shell:0,full:0,skin:3},2:{light:3,shell:2,full:1,skin:4},3:{light:4,shell:4,full:1,skin:6}},Bd=class{constructor(e,t){this.tier=t,this.stage=new oa(e,t),this.scene=this.stage.scene,this.t=0,this.pointer={x:0,y:0,sx:0,sy:0},this.ptrs=0,this.want={pal:"dusk",focus:-1,d:68,pitch:.075,yaw:0,ty:2.7,open:0,day:0,ring:1,rr:64,con:1,word:1,shift:0,shiftY:0,spin:.06,splat:0,grow:1.6,fov:30,ringA:null,labels:0,bloom:.11},this.cur={d:130,pitch:.4,yaw:-1.2,ty:2.2,rr:64,con:1,x:0,y:0,z:0,k:1,ring:1,word:0,shift:0,shiftY:0,splat:0,fov:30,ringA:0,bloom:.11},this.ringV=0,this.free={yaw:0,pitch:0},this.have=new Map,this.busy=new Map,this.bad=new Map,this.pics=new Map,this.next=[],this.clock=0,this.dwell=0;let i=navigator.connection;this.thrifty=!!i&&(i.saveData||/2g|3g/.test(i.effectiveType||""))}async init(e,t){let i=await(await fetch(new URL("../data/marks.json?v="+Fn,import.meta.url))).json();e?.(.3);let n=l=>{let u=new Cr(l.o.map(h=>new K(...h)));return u.holes=l.h.map(h=>new ur(h.map(f=>new K(...f)))),u},o=this.stage.u,s=this.tier>1;if(t){let l=new Vs(i.word.map(n),{depth:.16,bevelEnabled:!0,bevelThickness:.05,bevelSize:.028,bevelSegments:s?4:2});l.translate(0,0,-.08),l.computeBoundingBox();let u=l.boundingBox,h=Ml(o,"#ffa60a",.1),f=h.uniforms;f.uEmit.value=.44,f.uMidY.value=(u.min.y+u.max.y)/2,f.uPil.value=1.1/(u.max.y-u.min.y),f.uBev.value=1,f.uWipe.value=u.min.x-2;let p=new Ke(l,h);p.frustumCulled=!1,p.renderOrder=-1,p.layers.set(1),this.name={mesh:p,x0:u.min.x-1,x1:u.max.x+1,w:u.max.x-u.min.x,t:-1,out:-1},this.scene.add(p),Object.assign(this.cur,{d:80,yaw:-.22,pitch:.13,ty:2.6})}this.ring=new Et,this.scene.add(this.ring),this.eggs=Si.map((l,u)=>{let h=new Un(o,{...l,high:s,scale:da,name:l.id}),f=u/Si.length*Math.PI*2;return h.base=new A(Math.sin(f)*fa,0,Math.cos(f)*fa),h.a=f,h.root.position.copy(h.base),this.ring.add(h.root),h.angle=u,h.s.day=u%2?1:.15,h}),this.city=new Un(o,{high:!1,name:"city"}),this.city.show(!1),this.maker=new Un(o,{high:s,name:"maker"}),this.maker.glassU.uRe.value=1,this.maker.s.open=0;for(let l of[this.city,this.maker])l.root.visible=!1,l.k=0,this.scene.add(l.root);this.warm=new Et,this.warm.visible=!1,this.scene.add(this.warm);let a=l=>{let u=aa(o);return u.side=l,u};for(let l of[a(Ut),a(dt),...s?this.city.shellMaterials(new A,new A(1,1,1)):[]])this.warm.add(new Ke(new $t,l));let c=this.noShadow=new nt(2,2,{depthTexture:new ni(2,2,Rt)});c.depthTexture.compareFunction=Zi,this.stage.r.setRenderTarget(c),this.stage.r.clear(),this.stage.r.setRenderTarget(null),e?.(.6)}async ready(){let e=this.want,t=e.mid==="maker"?-1:e.focus>=0?e.focus:e.center==="ring"?this.front():-1,i=n=>new Promise(o=>setTimeout(o,n));await Promise.race([Promise.all([t>=0?this.skin(Si[t].id).catch(()=>{}).then(()=>{let n=t+":light";!this.have.has(n)&&!this.busy.has(n)&&this.fetch(n)}):0,this.stage.r.compileAsync(this.scene,this.stage.cam).catch(()=>{})]),i(4e3)])}skin(e){let t=this.pics.get(e);return t||(t=new Promise((i,n)=>new Do().load(new URL(`../img/skin/${e}.webp?v=${Fn}`,import.meta.url).href,o=>{o.wrapS=Di,o.anisotropy=this.tier>1?4:1,o.minFilter=kt,o.premultiplyAlpha=!1,i(o)},void 0,n)),t.catch(()=>this.pics.delete(e)),this.pics.set(e,t)),t}dress(e){let t=this.maker,i=t.glassU;if(!e){this.goal=null;return}let n=s=>new De(s),o=!this.goal;this.goal={tint:n(e.tint),line:n(e.line),etch:e.etch,metal:n(e.metal),skin:e.skin},o&&(i.uTint.value.copy(this.goal.tint),i.uLine.value.copy(this.goal.line),i.uEtch.value=e.etch,i.uCol.value.copy(this.goal.metal)),t.wear!==e.skin&&(t.wear=e.skin,this.skin(e.skin).then(s=>{t.wear===e.skin&&(t.next=s,t.cut=0)}).catch(()=>{t.wear===e.skin&&(t.wear=null)}))}dressing(e){let t=this.goal,i=this.maker;if(!t)return;let n=i.glassU,o=Ri(3.4,e);n.uTint.value.lerp(t.tint,o),n.uLine.value.lerp(t.line,o),n.uCol.value.lerp(t.metal,o),n.uEtch.value+=(t.etch-n.uEtch.value)*o;let[s,a]=n.uE.value;s.set(n.uTint.value.r**2,n.uTint.value.g**2,n.uTint.value.b**2),a.copy(s).multiplyScalar(.62),i.next&&i.s.sk<.05&&(i.setSkin(i.next),i.next=null)}plan(){let e=this.want,t=this.tier,i=[],n=(a,c)=>i.push((a%zt+zt)%zt+":"+c),o=e.focus;e.mid==="city"&&i.push("city");let s=o;if(e.center==="ring"&&(s=e.ringA!=null?this.target():this.front(),e.ringA==null&&Math.abs(this.ringV)>.7&&(s=-1)),s>=0&&(n(s,"skin"),n(s,"light"),t>1&&Si[s].shell&&n(s,"shell"),t>1&&e.fine&&Si[s].full&&this.dwell>1.2&&!this.thrifty&&t>2&&n(s,"full")),e.center==="ring"){let a=s<0?this.front():s;for(let c of[1,-1,2,-2,3,-3,4,-4])n(a+c,"small");if(s>=0&&this.dwell>.5)for(let c of t>2?[1,-1]:[1])n(s+c,"light"),t>1&&Si[(s+c+zt)%zt].shell&&n(s+c,"shell")}if(e.ring>.02)for(let a=0;a<zt;a++)(e.con<.5||e.gates||a<El.length)&&n(a,"small");if(s>=0&&this.dwell>1.5)for(let a of this.next)a!==s&&a>=0&&(n(a,"skin"),n(a,"light"),t>1&&Si[a].shell&&n(a,"shell"));return i}target(){return(Math.round(-this.want.ringA/(Math.PI*2)*zt)%zt+zt)%zt}load(e){this.dwell+=e;let t=this.want,i=t.focus+(t.mid||"")+(t.center||"")+(t.ringA==null?"":this.target());if(i!==this.key&&(this.key=i,this.dwell=0),(this.clock-=e)>0)return;this.clock=.12;let n=this.list=this.plan(),o=this.t;for(let a of n)this.have.has(a)&&(this.have.get(a).at=o);for(let a of n){if(this.busy.size>=3)break;this.have.has(a)||this.busy.has(a)||a.endsWith(":light")&&this.eggs[parseInt(a)].world||(this.bad.get(a)?.at??-1)>o||this.fetch(a)}let s=zg[this.tier];for(let a of["light","shell","full","skin"]){let c=[...this.have].filter(([u])=>u.endsWith(":"+a)).sort((u,h)=>u[1].at-h[1].at),l=c.length-s[a];for(let[u]of c){if(l<=0)break;let h=this.eggs[+u.split(":")[0]];n.includes(u)||h.s.open>.05&&a!=="skin"||(this.drop(u),l--)}}this.have.has("city")&&!n.includes("city")&&o-this.have.get("city").at>20&&this.drop("city")}fetch(e){let[t,i]=e.split(":"),n=+t,o=Si[n],s=e==="city"?!1:n===0&&i==="light";this.busy.set(e,1),(e==="city"?vl("city"):i==="skin"?this.skin(o.id):i==="small"?this.skin(o.id+"-s"):vl(i==="light"?o.bin:i==="full"?o.bin+"-full":o.shell,s)).then(c=>{this.busy.delete(e),this.bad.delete(e),!((i==="light"||i==="shell"||i==="full")&&!this.plan().includes(e))&&this.queue(e,c)}).catch(()=>{this.busy.delete(e);let c=this.bad.get(e)?.n||0;this.bad.set(e,{n:c+1,at:this.t+[2,5,12,30][Math.min(3,c)]})})}queue(e,t){(this.todo||=[]).push([e,t])}put(){let e=this.todo?.shift();if(!e)return;let[t,i]=e;if(this.have.has(t)||t.endsWith(":light")&&this.eggs[parseInt(t)].world)return;if(this.have.set(t,{at:this.t,d:i}),t==="city"){this.give(this.city,i),this.city.s.grow=0,this.plots=i.head.plots,this.buildTraffic(i.head),this.onCity?.();return}let[n,o]=t.split(":"),s=+n,a=this.eggs[s];o==="light"?(this.give(a,i),a.s.grow=0,s===0&&this.points(i)):o==="full"?(a.clear(),this.give(a,i),this.have.delete(n+":light")):o==="shell"?a.setShell(i):this.wear(s)}wear(e){let t=this.eggs[e],i=this.have.get(e+":skin")||this.have.get(e+":small");i&&t.setSkin(i.d)}drop(e){let[t,i]=e.split(":"),n=this.have.get(e);if(this.have.delete(e),e==="city"){this.city.clear(),this.im?.geometry.dispose(),this.im=null;return}let o=this.eggs[+t];i==="shell"?o.clearShell():i==="skin"?(this.wear(+t),n.d.dispose(),this.pics.delete(Si[+t].id)):o.clear()}give(e,t){e.setWorld(t),e.wm.uniforms.uSh.value=this.noShadow.depthTexture,this.tier>1&&e.bakeShadow(this.stage.r,1024)}points(e){if(this.splats)return;this.splats=new ha(this.stage.u,e,this.tier);let t=this.dust=new Et;t.position.y=-.12,t.add(this.splats.mesh),this.eggs[0].spinner.add(t)}buildTraffic(e){let t=new Xe,i=[],n=[],o=[],s=[],a=(m,d,T,S,v,R,w,C=1)=>{let D=[[-1,0],[1,0],[1,1],[-1,1]],M=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0]];for(let y of M){let P=i.length/3;for(let[F,z]of D){let k;if(y[1])k=[F*S/2*C,v,(z*2-1)*-R/2*C];else{let W=z?C:1;k=y[2]?[F*y[2]*S/2*W,z*v,y[2]*R/2*W]:[y[0]*S/2*W,z*v,-F*y[0]*R/2*W]}i.push(m+k[0],d+k[1],T+k[2]),n.push(...y),o.push(w)}s.push(P,P+1,P+2,P,P+2,P+3)}},c=(m,d,T)=>{let S=i.length/3,v=(M,y)=>Math.sign(M)*Math.abs(M)**y;for(let[M,y,P,F]of m)for(let z=0;z<=d;z++){let k=(z/d-.5)*Math.PI;i.push(v(Math.sin(k),.55)*y,P+F*Math.abs(Math.cos(k))**.55,M),n.push(0,0,0),o.push(T)}let R=d+1,w=new A,C=new A,D=M=>[i[M*3],i[M*3+1],i[M*3+2]];for(let M=0;M<m.length-1;M++)for(let y=0;y<d;y++){let P=S+M*R+y,F=[P,P+R,P+1,P+1,P+R,P+R+1];s.push(...F);let z=D(P),k=D(P+1),W=D(P+R),U=D(P+R+1);w.set(U[0]-z[0],U[1]-z[1],U[2]-z[2]),C.set(W[0]-k[0],W[1]-k[1],W[2]-k[2]),w.cross(C).normalize();for(let Y of[P,P+1,P+R,P+R+1])n[Y*3]-=w.x,n[Y*3+1]-=w.y,n[Y*3+2]-=w.z}};c([[.128,.002,.02,.005],[.126,.04,.012,.022],[.1,.049,.012,.032],[.04,.049,.012,.036],[-.05,.048,.012,.04],[-.1,.05,.012,.041],[-.124,.044,.012,.036],[-.127,.002,.02,.01]],8,0),c([[.055,.036,.044,.002],[.012,.037,.044,.032],[-.04,.036,.046,.035],[-.075,.035,.048,.024],[-.108,.034,.05,.001]],6,1);for(let m of[.078,-.076])for(let d of[-1,1])for(let T=0;T<10;T++){let S=i.length/3,v=T/10*6.2832,R=(T+1)/10*6.2832;i.push(d*.052,.02,m,d*.052,.02+Math.sin(v)*.02,m+Math.cos(v)*.02,d*.052,.02+Math.sin(R)*.02,m+Math.cos(R)*.02);for(let w=0;w<3;w++)n.push(d,0,0),o.push(1);d>0?s.push(S,S+2,S+1):s.push(S,S+1,S+2),d>0&&s.push(S,S+1,S+2)}a(-.034,.03,.125,.022,.014,.006,2),a(.034,.03,.125,.022,.014,.006,2),a(-.036,.034,-.126,.022,.01,.006,3),a(.036,.034,-.126,.022,.01,.006,3),t.setAttribute("position",new Ce(i,3)),t.setAttribute("normal",new Ce(n,3)),t.setAttribute("aT",new Ce(o,1)),t.setIndex(s),this.carU={uDay:{value:0}};let l=new Ze({side:dt,uniforms:{...this.stage.u,...this.carU},vertexShader:`${Mt}
attribute float aT; varying float vT; varying vec3 vN,vW,vC; void main(){ vT=aT; vC=instanceColor; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Mt}
varying float vT; varying vec3 vN,vW,vC; uniform float uDay; void main(){ vec3 V=normalize(cameraPosition-vW),n=normalize(vN); vec3 c=vT>.5?vec3(.02):vC; float F=.06+.9*pow(1.-max(0.,dot(n,V)),4.); c=c*mix(vec3(.12),vec3(1.1),uDay)*(.4+.6*max(0.,n.y))+env(reflect(-V,n),.05)*F*(.4+.6*uDay); if(vT>1.5) c=vT>2.5?vec3(4.,.12,.05)*mix(1.4,.5,uDay):vec3(4.,3.6,2.8)*mix(1.6,.4,uDay); gl_FragColor=vec4(c,1.); }`}),u=e.lanes.map(m=>({...m,len:Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1])})),h=this.tier>1?84:44,f=new wo(t,l,h+6),p=["#d8dde0","#1b1f24","#b3221c","#d99a1c","#224a7a","#f4f2ea","#53606a","#1e5a46"],g=new De;f.frustumCulled=!1;let _=u.reduce((m,d)=>m+d.len,0);this.cars=[];for(let m=0;m<h;m++){let d=(m+.5)/h*_,T=0;for(;d>u[T].len;)d-=u[T++].len;this.cars.push({l:u[T],s:d,v:.5+T*.37%.3}),f.setColorAt(m,g.set(p[m*5%8]))}for(let m=0;m<6;m++)f.setColorAt(h+m,g.set("#eef3f6"));this.rail=e.rail,this.im=f,this.city.holder.add(f),f.onRemove=()=>f.dispose()}moveTraffic(e){let t=this._m||=new Ue,i=this._q||=new Xt,n=this._p||=new A,o=this._s||=new A(1,1,1),s=this._y||=new A(0,1,0);this.cars.forEach((c,l)=>{c.s=(c.s+e*c.v)%c.l.len;let u=c.s/c.l.len,h=Math.min(1,Math.min(u,1-u)*14),f=c.l.a,p=c.l.b;n.set(f[0]+(p[0]-f[0])*u,c.l.y,f[1]+(p[1]-f[1])*u),i.setFromAxisAngle(s,Math.atan2(p[0]-f[0],p[1]-f[1])),o.setScalar(h),this.im.setMatrixAt(l,t.compose(n,i,o))});let a=this.rail;for(let c=0;c<6;c++){let l=-this.t*.09-c*.031;n.set(Math.cos(l)*a.r,a.y+0+a.amp*Math.sin(l*a.f)-.03,Math.sin(l)*a.r),i.setFromAxisAngle(s,-l+Math.PI),o.set(1.25,1.7,1.05),this.im.setMatrixAt(this.cars.length+c,t.compose(n,i,o))}this.im.instanceMatrix.needsUpdate=!0}spinTo(e,t=this.cur.ringA){let i=-e/zt*Math.PI*2;return i+Math.round((t-i)/(Math.PI*2))*Math.PI*2}front(){let e=0,t=-2;for(let i=0;i<zt;i++){let n=Math.cos(this.eggs[i].a+this.cur.ringA);n>t&&(t=n,e=i)}return e}gates(e,t){if(!this.links){let o=[],s=[],a=[],c=[],l=[],u=new A,h=new A,f=new A(0,1,0),p=new De,g=(m,d,T,S,v,R)=>{let w=o.length/3;for(let C=0;C<=d;C++){m(C/d,u),m(C/d+.01,h);let D=h.clone().sub(u).normalize(),M=D.clone().cross(f).normalize(),y=M.clone().cross(D);for(let P=0;P<T;P++){let F=P/T*6.2832;o.push(u.x+(M.x*Math.cos(F)+y.x*Math.sin(F))*S,u.y+(M.y*Math.cos(F)+y.y*Math.sin(F))*S,u.z+(M.z*Math.cos(F)+y.z*Math.sin(F))*S),s.push(R??C/d),a.push(p.r,p.g,p.b),c.push(v)}}for(let C=0;C<d;C++)for(let D=0;D<T;D++){let M=w+C*T+D,y=w+C*T+(D+1)%T;l.push(M,y,M+T,y,y+T,M+T)}};for(let m=1;m<zt;m++){let d=(m-1)/(zt-1)*Math.PI*2,T=Math.sin(d),S=Math.cos(d),v=Si[m],R=v.lid;if(R){let C=R.reduce((M,y)=>Math.max(...y.slice(0,3))-Math.min(...y.slice(0,3))>Math.max(...M.slice(0,3))-Math.min(...M.slice(0,3))?y:M);p.setRGB(C[0],C[1],C[2]);let D=Math.max(p.r,p.g,p.b,.01);p.multiplyScalar(1/D).lerp(new De(1,.82,.5),.25)}else p.set("#bff4ff");g((C,D)=>{let M=11.6+(Ho-11.6)*C;D.set(T*M,.2+5*Math.sin(Math.PI*Math.min(1,C))*(1-.25*C),S*M)},30,5,.09,m);let w=2.9;g((C,D)=>{let M=C*6.2832;D.set(T*(Ho-3)+S*Math.cos(M)*w,.3+Math.sin(M)*w,S*(Ho-3)-T*Math.cos(M)*w)},44,5,.11,m,1)}let _=new Xe;_.setAttribute("position",new Ce(o,3)),_.setAttribute("aT",new Ce(s,1)),_.setAttribute("aC",new Ce(a,3)),_.setAttribute("aK",new Ce(c,1)),_.setIndex(l),this.linkU={uK:{value:0},uPick:{value:0},uTime:this.stage.u.uTime},this.links=new Ke(_,new Ze({transparent:!0,depthWrite:!1,blending:Nn,uniforms:this.linkU,vertexShader:"attribute float aT,aK; attribute vec3 aC; uniform float uPick; varying float vT,vS; varying vec3 vC; void main(){ vT=aT; vC=aC; vS=uPick<.5?1.:(abs(aK-uPick)<.5?2.2:.3); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uK,uTime; varying float vT,vS; varying vec3 vC; void main(){ float p=vT>.999?.9:.3+1.5*pow(.5+.5*sin(vT*22.-uTime*3.2),6.); gl_FragColor=vec4(vC*p*1.5*vS*uK,1.); }"})),this.links.frustumCulled=!1,this.scene.add(this.links)}let i=this.gateA||0,n=this.want.pick;if(n){let o=-(n-1)/(zt-1)*Math.PI*2+(this.want.yaw||0);this.gateA=i+(o+Math.round((i-o)/6.28318)*6.28318-i)*Ri(2.2,e)}else this.gateA=i+e*(this.want.spin?.035:0);this.links.visible=!0,this.links.rotation.y=this.gateA,this.linkU.uK.value=t*t,this.linkU.uPick.value=this.want.pick||0}gate(e){let t=(this._g||=new A).copy(this.eggs[e].root.position);this.ring.localToWorld(t),t.y-=3.4;let i=t.distanceTo(this.stage.cam.position);return t.project(this.stage.cam),{x:t.x*.5+.5,y:.5-t.y*.5,d:i,r:2.9/(i*2*Math.tan(this.stage.cam.fov*Math.PI/360))}}behind(e,t,i,n){let o=this.ring.localToWorld((this._b||=new A).copy(e.root.position));o.y+=3*t;let s=this.stage.cam,a=o.distanceTo(s.position),c=15*t/(a*2*Math.tan(s.fov*Math.PI/360));if(o.project(s),o.z>1)return!1;let l=o.x*.5+.5,u=.5-o.y*.5;if(n<1.2)return u+c>.66&&u-c<.95;let h=Math.max(0,Math.abs(l-(i>0?.21:.79))-.19)*n,f=Math.max(0,Math.abs(u-.52)-.2);return Math.hypot(h,f)<c*(e.mk<.5?1.12:1)}begin(){this.name&&this.name.t<0&&(this.name.t=0)}nameStep(e,t,i,n){let o=this.name;if(!o)return;let s=g=>(g=Math.min(1,Math.max(0,g)),g*g*(3-2*g)),a=this.eggs[0],c=!(t.home&&t.word>.5)||t.open>.5;o.t>=0&&(o.t+=e);let l=a.world&&(this.tier<2||a.real.length);o.out<0&&(c||o.t>1.7&&l||o.t>7)&&(o.out=0),o.out>=0&&(o.out+=e*(c?2.5:1));let u=s((o.out-.3)/.85),h=68*n+19,f=2*Math.tan(this.cur.fov*Math.PI/360)*h*i,p=Math.min(f*(i<1?.47:.5),52)/o.w;o.mesh.visible=o.t>=0,o.mesh.material.uniforms.uWipe.value=o.x0+(o.x1+1.5-o.x0)*s(o.t/1.15)+(o.t>1.1?(o.t-1.1)*9:0),o.mesh.scale.setScalar(p*(1-.8*u)),o.mesh.position.set(0,(i<1?6.5:5.2)-2.4*u,-19),o.mesh.rotation.set(-this.pointer.sy*.05,this.pointer.sx*.08,0),this.rise=s(o.out/1.15),o.out>1.2&&(this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.name=null,this.rise=1)}ride(e,t,i,n){let o=this.cur,s=this.vel||={},a=s[e]||0,c=(o[e]??0)-t,l=a+i*c,u=Math.exp(-i*n);o[e]=t+(c+l*n)*u,s[e]=(a-i*l*n)*u}step(e){this.load(e),this.put();let t=this.want,i=this.cur,n=this.stage,o=n.cam;this.t+=e,n.u.uTime.value=this.t;let s=o.aspect,a=Ri(1.9,e),c=Ri(3.2,e);n.setPalette(t.pal,Ri(1.5,e)),this.dressing(e),n.ink+=(n.inkTarget-n.ink)*c,t.focus>=0&&(t.ringA=this.spinTo(t.focus)),t.ringA!=null?(this.ride("ringA",t.ringA,3.6,e),this.ringV=0):(this.vel&&(this.vel.ringA=this.ringV),i.ringA+=(this.ringV+.025*(t.ringAuto??1))*e,this.ringV*=Math.exp(-1.6*e));let l=this.pointer;l.sx+=(l.x-l.sx)*c,l.sy+=(l.y-l.sy)*c;let u=t.focus===0&&t.home,h=t.mid==="maker"?this.maker:this.city;i.gates=(i.gates||0)+((t.gates||0)-(i.gates||0))*a,i.gates>.01?this.gates(e,i.gates):this.links&&(this.links.visible=!1);for(let U of["pitch","yaw","ring","shift","shiftY","splat","fov","ty","bloom","rr","con"]){let Y=U==="splat"&&(!this.splats?.sorted||!this.eggs[0].world)?0:t[U];U==="splat"||U==="con"||U==="ring"||U==="bloom"?i[U]+=(Y-i[U])*a:this.ride(U,Y,3.6,e)}t.orbit||(this.free.yaw*=1-a,this.free.pitch*=1-a);let f=!u&&t.focus>=0||t.center==="ring"?i.rr:0,p=!u&&t.focus>=0?da:1;this.ride("z",f,3.6,e),this.ride("k",p,3.6,e);let g=s<1?Math.pow(1/s,t.fit??.72):s<1.35?1.12:1;this.ride("d",t.d*g,3.6,e);let _=t.at||[0,0],m=t.focus>=0?this.eggs[t.focus]:null,d=m?m.angle+i.ringA:h.angle,T=m&&!u?da:1;this.ride("ax",_[0],3.6,e),this.ride("az",_[1],3.6,e);let S=Math.cos(d)*T,v=Math.sin(d)*T,R=i.ax*S+i.az*v,w=-i.ax*v+i.az*S,C=i.pitch+this.free.pitch+l.sy*.035,D=i.yaw+this.free.yaw+l.sx*.06,M=i.d*i.k,y=i.ty*i.k;o.position.set(R+Math.sin(D)*Math.cos(C)*M,y+Math.sin(C)*M,i.z+w+Math.cos(D)*Math.cos(C)*M),o.position.y<-17&&(o.position.y=-17),o.lookAt(R,y,i.z+w),o.fov=i.fov,n.focus=t.center==="ring"?0:M;let P=s<1?0:i.shift,F=s<1?t.shiftYm??0:i.shiftY;o.setViewOffset(1e3*s,1e3,-P*1e3*s,F*1e3,1e3*s,1e3),this.lead=t.center==="ring"&&t.ringA!=null&&Math.abs(i.ringA-t.ringA)<.07?this.target():-1,this.nameStep(this.wall??e,t,s,g);let z=this.rise??1;this.ring.rotation.y=i.ringA,this.ring.scale.setScalar(1);let k=i.ring,W=!t.center&&!t.gates&&Math.abs(t.shift)>.1&&!t.word?Math.sign(t.shift):0;this.eggs.forEach((U,Y)=>{let H=t.focus===Y,ue=U.a+i.ringA,pe=Math.cos(ue),_e=Y>=El.length,Oe=El[Y]||[0,0,0,0],We=i.con,Qe=Y===0,Je=Qe?0:i.gates,J=(Y-1)/(zt-1)*Math.PI*2+(this.gateA||0),te=.2*(1+.4*(U.pk=di(U.pk||0,t.gates&&t.pick===Y?1:0,c))),xe=di(Oe[0]*Math.min(1,Math.max(.42,s/1.7)),Math.sin(J)*Ho,Je),Re=Math.cos(i.ringA),Me=Math.sin(i.ringA),$e=U.base.x*i.rr/fa,at=U.base.z*i.rr/fa,L=di(Oe[2],Math.cos(J)*Ho,Je);U.wv=di(U.wv??0,H?0:t.wave??7,a),U.root.position.set(di($e,xe*Re-L*Me,We),Math.sin(this.t*.35+Y*1.7)*1.1*(H||Qe?.25:1-.85*Je)+di(Math.sin(Y*2.4)*U.wv*(t.center==="ring"?1-.92*Math.max(0,pe)**4:1),di(Oe[1],.3,Je),We),di(at,xe*Me+L*Re,We));let Q=U.s,$=H||t.center==="ring"&&Y===this.lead;Q.open+=(($&&U.world&&U.s.grow>.02?H?t.open:1:0)-Q.open)*Ri($?1.7:2.6,e),Q.open<.002&&(Q.open=0),Q.day+=((H?t.day:$?1:t.center==="ring"?.5+.5*Math.sin(Y*1.9):.3)-Q.day)*a,Q.grow+=(1.65-Q.grow)*Ri(.9,e),U.bk=di(U.bk??1,t.center==="ring"?Math.min(1,Math.max(0,(pe+.985)/.12)):1,c),U.mk=di(U.mk??1,Qe&&t.mid||!H&&!Qe&&W&&this.behind(U,Oe[3],W,s)?0:1,c*.9);let j=(H||Qe&&t.con>.5?1:k*U.bk)*(_e&&!H?Math.max(Je,1-We*1.6):1)*U.mk*(Qe?Math.max(z,1-We):1);Qe&&z<1&&(U.root.position.y-=(1-z)*16*We),U.root.visible=j>.02;let Z=di(da,di(Oe[3],te,Je),We)*(.001+.999*Math.min(1,j));if(U.root.scale.setScalar(Z),U.scale=Z,H&&t.sway!=null){let le=t.sway+Math.sin(this.t*.16)*(t.hold?.06:.35),re=le+Math.round((U.angle-le)/6.28318)*6.28318;U.angle+=(re-i.ringA-U.angle+Math.round((U.angle+i.ringA-re)/6.28318)*6.28318)*a}else U.angle+=e*(H?t.spin:.12);if(H&&(U.angle+=this.drag||0),U.opening=$&&(H?t.open:1)>.1,U.root.visible){let le=this.ring.localToWorld((this._f||=new A).copy(U.root.position)).distanceTo(o.position);U.far(!H&&Z*40<le*(U.isFar?1:.92)*.5),U.tick(e,this.t,D-i.ringA)}});for(let U of[this.city,this.maker]){let Y=!!t.mid&&U===h,H=U.s;if(U.k+=((Y&&(U===this.maker||U.world)?1:0)-U.k)*Ri(2.6,e),U.root.visible=U.k>.01,!!U.root.visible){if(U.root.scale.setScalar(U.k),H.open+=((Y?t.open:0)-H.open)*Ri(1.5,e),H.day+=((Y?t.day:.15)-H.day)*a,H.grow+=(t.grow-H.grow)*Ri(1.1,e),t.lock!=null&&Y){let ue=t.lock+Math.round((U.angle-t.lock)/6.28318)*6.28318;U.angle+=(ue-U.angle)*a}else U.angle+=e*t.spin+(Y&&this.drag||0);U.root.position.y=Math.sin(this.t*.5)*.25*(t.d>30?1:0),U.opening=Y&&t.open>.1,U.tick(e,this.t,D)}}if(this.drag=0,this.im&&this.city.root.visible&&(this.carU.uDay.value=this.city.s.day,this.moveTraffic(e)),this.splats){let U=this.eggs[0];if(U.main){U.main.visible=i.splat<.985;for(let Y of U.parts)Y.mesh.visible=i.splat<.3}this.splats.update(i.splat,U.s.day,o,this.dust,this,e)}n.finM.uniforms.uBloom.value=i.bloom}project(e,t,i,n=this.city){if(!n.holder)return{x:-9,y:-9,z:0,d:1};let o=(this._v||=new A).set(e,t,i);n.holder.localToWorld(o);let s=o.clone().project(this.stage.cam);return{x:s.x*.5+.5,y:.5-s.y*.5,z:s.z,d:o.distanceTo(this.stage.cam.position)}}render(){this.stage.render()}rest(){for(let e of[...this.have.keys()])e.endsWith(":small")||this.drop(e);this.todo=[],this.stage.rest()}end(){this.stage.end()}};var ER=A;export{Ut as a,ct as b,dt as c,mr as d,gr as e,Ti as f,Xi as g,Kt as h,Di as i,st as j,kt as k,Zt as l,li as m,ti as n,mc as o,Ft as p,K as q,Xt as r,A as s,rt as t,nt as u,Sr as v,yo as w,Ue as x,qt as y,De as z,Ct as A,Ce as B,Xe as C,Ke as D,Ze as E,bt as F,Eo as G,Et as H,Ai as I,Vi as J,ar as K,wo as L,Va as M,Vc as N,Ds as O,Us as P,Ns as Q,jc as R,$t as S,Lo as T,$c as U,Qc as V,Do as W,Wi as X,Uo as Y,No as Z,bg as _,vl as $,Or as aa,aa as ba,fr as ca,zo as da,ua as ea,Dg as fa,Fd as ga,Ml as ha,Un as ia,Si as ja,zt as ka,Bd as la,ER as ma};
